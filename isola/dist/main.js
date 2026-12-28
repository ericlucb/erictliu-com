import{a as wi,b as mc,c as q1}from"./chunk-PSR74KBX.js";import{b as P1}from"./chunk-VV2F5MY5.js";import{a as vi,b as uc,c as C1,d as dc,e as H1,f as Uo,g as _n,h as W1,i as N1,j as F1,k as O1}from"./chunk-7Q4UKQSM.js";import{a as na,b as ja,c as w1,d as b1,e as S1,f as M1,g as E1,j as _1,l as L1,m as D1}from"./chunk-HDCE73Q4.js";import{$ as yc,D as fu,E as uu,F as du,H as mu,J as pu,L as hu,N as zi,O as vu,P as xu,Q as gu,R as yu,S as wu,T as bu,U as Su,V as Mu,X as ia,Y as Eu,Z as gc,_ as ki,a as tr,aa as _u,b as ra,ba as zu,c as aa,ca as Ti,d as gi,da as ku,ea as Ai,f as yi,g as Si,h as Tn,i as hc,j as eu,k as vc,l as Mi,m as Ei,n as tu,o as ou,p as nu,q as ru,r as au,s as xc,t as su,u as iu,v as cu,w as _i,z as lu}from"./chunk-LECROBVV.js";import{b as Jn,c as er}from"./chunk-74I3YQ3O.js";import{a as Ge,b as fo,c as ea}from"./chunk-HRRAS5X5.js";import{a as Lo}from"./chunk-ALRS6A5L.js";import{a as Jt,d as ta}from"./chunk-7FTY4YFJ.js";import{A as Y1,B as sa,C as Z1,D as Q1,F as J1,a as m1,c as p1,d as z1,e as k1,f as ot,g as T1,h as A1,i as xi,j as R1,k as B1,l as yo,n as I1,o as G1,p as bi,q as U1,r as V1,s as $1,t as j1,u as K1,v as or,w as zn,x as X1,y as kn,z as pc}from"./chunk-PNH2M7NO.js";import{a as Io,b as pi}from"./chunk-KFDHCNLK.js";import{a as g1,b as fc,c as Go,d as At,e as y1,f as an}from"./chunk-PVU2XWG3.js";import{a as oa,b as yr,c as h1,d as hi,e as v1,f as x1}from"./chunk-LNWIJK54.js";import{A as ai,Aa as Yf,B as si,Ba as $e,C as Vf,Ca as Oe,D as $f,Da as _e,E as Zn,F as Zr,Fa as Zf,Ga as pt,Gb as c1,H as jf,Ha as li,Hb as l1,Ia as Qf,Ja as jt,Ka as qo,Kb as f1,Ma as Jf,Mb as u1,Na as fi,Oa as ui,Pa as Mn,Pb as d1,Qa as e1,Ra as t1,Rb as Ae,Sa as En,Ta as o1,Ua as $a,X as ii,Ya as Qn,Z as rn,_a as n1,ab as r1,bb as a1,c as Pf,ca as ci,da as lc,e as Nf,fa as Ro,fb as s1,g as Ze,ga as ke,ha as Kf,i as Ff,k as Of,ka as yt,kb as di,la as Qr,m as qf,na as Tt,o as If,oa as $,ob as mi,pa as Qe,pb as i1,qa as Oo,r as Gf,ra as Xf,s as Uf,sa as ze,t as ri,ua as Jr,v as Yr,va as Ie,xa as wt,y as nn,ya as Va,za as ge}from"./chunk-HVZF5DDO.js";import"./chunk-WOT6VMZA.js";var ca=[7,17];function Tu(e,t,n=!0){let o=e.geometry,r=o.attributes._flower_root,a=o.index;if(!r||!a)return null;let s=[],c=[],m=new Map,p=o.attributes.position,h=new $;for(let E=0;E<a.count;E+=3){let M=a.getX(E),y=Math.floor(r.getX(M)/12)*128+Math.floor(r.getZ(M)/12),g=m.get(y);g||(g={box:new Qe,indices:[],ordinal:[],far:[],starts:[]},m.set(y,g));let S=t?.get(M);if(S){for(let w=0;w<S.length;w+=3)c.push(E),g.starts.push(E);g.far.push(...S),s.push(...S)}g.ordinal.push(E);for(let w=E;w<E+3;w++){let _=a.getX(w);g.box.expandByPoint(h.fromBufferAttribute(p,_)),g.indices.push(_)}}if(m.size<2)return null;let i=s.length?Uint32Array.from(c):null;i&&o.setIndex(new ge(new a.array.constructor(s),1));let d=e.matrixWorld.getMaxScaleOnAxis(),f=[];for(let[E,M]of m){let y=new Oe;for(let[z,b]of Object.entries(o.attributes))y.setAttribute(z,b);let g=M.indices.length,S=new a.array.constructor(g+M.far.length);S.set(M.indices),S.set(M.far,g),y.setIndex(new ge(S,1)),y.setDrawRange(0,g),y.boundingBox=M.box,y.boundingSphere=M.box.getBoundingSphere(new Oo);let w=M.box.clone().applyMatrix4(e.matrixWorld).getSize(h);y.boundingSphere.radius=(w.length()*.5+.52)/d;let _=new _e(y,e.material);_.name=e.name+"_field_"+E,_.position.copy(e.position),_.quaternion.copy(e.quaternion),_.scale.copy(e.scale),_.updateMatrix(),_.matrixAutoUpdate=!1,_.customDepthMaterial=e.customDepthMaterial,_.castShadow=e.castShadow,_.receiveShadow=e.receiveShadow,_.renderOrder=e.renderOrder,_.userData=e.userData,e.parent.add(_);let l=M.box.clone().applyMatrix4(e.matrixWorld);f.push({mesh:_,ordinal:Uint32Array.from(M.ordinal),offset:g,region:l,far:M.starts.length?Uint32Array.from(M.starts):null,small:!1})}o.boundingSphere||o.computeBoundingSphere();let u=o.boundingSphere.clone().applyMatrix4(e.matrixWorld);function x(E,M){let y=0,g=E.length;for(;y<g;){let S=y+g>>>1;E[S]<M?y=S+1:g=S}return y*3}function v(E){let M=n?o.drawRange.count:1/0,y=E.position.distanceTo(u.center)>u.radius+21;e.visible=y,y&&i&&o.setDrawRange(0,x(i,M));for(let g of f){let{mesh:S,ordinal:w,offset:_,region:l,far:z}=g;if(y){g.small=!!z,S.visible=!1;continue}let b=z?l.distanceToPoint(E.position):0;if(n&&z&&b>ca[0]&&b<ca[1]){let T=z[Math.min(z.length-1,Math.floor(z.length*(b-ca[0])/(ca[1]-ca[0])))],B=x(w,T),W=x(z,T);g.small=!1,S.geometry.setDrawRange(B,_-B+W),S.visible=!0;continue}g.small=z&&b>(n?ca[1]-.01:g.small?15:19);let k=x(g.small?z:w,M);S.geometry.setDrawRange(g.small?_:0,k),S.visible=k!==0}}return{meshes:f.map(E=>E.mesh),update:v}}var Ka=2*Math.PI,{sin:Vo,cos:la}=Math,wr=e=>e-Math.floor(e),fa=e=>Math.min(1,Math.max(0,e));function Qv(e){let t=atob(e),n=new Uint8Array(t.length);for(let a=0;a<t.length;a++)n[a]=t.charCodeAt(a);let o=new Float32Array(n.buffer),r=[];for(let a=0;a<o.length;a+=8)r.push({x:o[a],y:o[a+1],z:o[a+2],n:o[a+3],dx:o[a+4],h:o[a+5],dz:o[a+6],yellow:o[a+7]<0?void 0:o[a+7]>0});return r}var Au=.165;function Jv(e,t){let{x:n,z:o}=e,r=t(n,o);if(!(r<Au))return e;let a=Math.hypot(10-n,-1-o),s=(10-n)/a,c=(-1-o)/a;for(let m=0;m<30;m++){n+=.12*s,o+=.12*c;let p=t(n,o);if(p>=Au)return{...e,x:n+.25*s,z:o+.25*c,y:e.y+(t(n+.25*s,o+.25*c)??p)-r}}return e}async function Ru(e,t,n=null){let o=e.geometry;if(!o.userData.plants)return!1;let r=new Map,a=Qv(o.userData.plants),s=new $,c=e.matrixWorld.clone().invert(),m=a.length*86,p=new Float32Array(m*3),h=new Float32Array(m*3),i=new Uint16Array(m*2),d=new Uint16Array(m),f=new Uint8Array(m),u=new Uint8Array(m),x=new Uint8Array(m),v=new Uint32Array(a.length*3*80),E=0,M=0,y=0;function g(w,_,l){v[M++]=w,v[M++]=_,v[M++]=l}for(let w of a){let te=function(he,Ce,Ne,lt,Ye,mt,St,Mt){let qe=E++;return s.set(he,Ce,Ne).applyMatrix4(c),p[qe*3]=s.x,p[qe*3+1]=s.y,p[qe*3+2]=s.z,h[qe*3]=l,h[qe*3+1]=z,h[qe*3+2]=b,i[2*qe]=Math.round(65535*fa(mt)),i[2*qe+1]=Math.round(65535*fa(St)),d[qe]=Math.round(65535*fa(lt)),f[qe]=Ye,x[qe]=J,u[qe]=Math.round(255*fa(Mt/1.5)),qe},j=function(he,Ce,Ne,lt,Ye){let mt=te(he,Ce,Ne,lt,0,0,Ye,.74);te(he,Ce,Ne,lt,0,1,Ye,1.08),q>=0&&(g(q,q+1,mt),g(mt,q+1,mt+1)),(Ye===0||Ye===.61||Ye===.95||Ye===1)&&P.push(mt),q=mt},K=function(he,Ce,Ne,lt,Ye,mt,St,Mt){let qe=la(he),ft=Vo(he),Qt=Ce*qe-Ne*ft,zt=Ce*ft+Ne*qe,Bt=Qt*de+lt*pe;return te(oe+X*(D*Bt-H*zt),se+X*(lt*de-Qt*pe),ee+X*(H*Bt+D*zt),1,Ye,mt,St,Mt)},_=n?Jv(w,n):w;y&&!(y%32)&&await t(),y++;let{x:l,y:z,z:b}=_,k=wr(Vo(21.92*l+43.17*b)*31415.926),T=wr(k*23.47),B=wr(k*137.16),W=wr(k*317.13)*Ka,D=la(W),H=Vo(W),R=Vo(1.13*l+.62*b)*Vo(.84*b-.45*l),A=k<.1+.15*Math.max(0,R)?3:k>.96+.1*Math.min(0,R)?4:_.yellow??T>.5?2:1,L=A===4,C=A===2,N=A===3,V=_.n&&_.h/_.n>.13&&_.h/_.n<.65,Q=.62*(V?_.h/_.n:.32+.1*T)*(.96+.28*(B-.42)+.068*R+(L?.19:C?-.04:N?-.08:0)),X=(.046+.018*T)*fa(Q*3.8+.14)*(L?.66:N?.77:C?.87:1),J=Math.round(255*fa(Q*2.45)),re=V?Math.min(.76,.57*Q/Math.max(.001,Math.hypot(_.dx,_.dz)/_.n)):0,ae=V?_.dx*re/_.n:.07*D,ne=V?_.dz*re/_.n:.07*H,Z=(L?.07:.022)+.012*T,oe=l+ae+D*Z,se=z+Q,ee=b+ne+H*Z,G=E,F=[],P=[];r.set(G,F);let q=-1;for(let he of[0,.32,.61,.82]){let Ce=he*he,Ne=he*(1.16-.16*he),lt=L?.028*Ce:Z*Ce,Ye=l+ae*Ne+D*lt,mt=z+he*Q,St=b+ne*Ne+H*lt;if(j(Ye,mt,St,Ce,he),he===0||he>.7)continue;let Mt=W+(he<.5?2.56:-.42)+B*.8,qe=la(Mt),ft=Vo(Mt),Qt=(he<.5?.096:.072)*(.71+.49*T),zt=(O,Y,fe,me)=>te(Ye+(qe*O-ft*Y)*Qt,mt+fe*Qt,St+(ft*O+qe*Y)*Qt,Ce,6,.5+Y*1.98,O,me),Bt=zt(0,0,0,.67),Ct=zt(.51,-.24,.37,.87),Ao=zt(.52,0,.31,1.18),on=zt(.55,.22,.4,.74),I=zt(1,0,.73+B*.19,1.21);F.push(Bt,Ct,I,Bt,I,on),g(Bt,Ct,Ao),g(Bt,Ao,on),g(Ct,I,Ao),g(Ao,I,on)}L&&(j(oe-.073*D,se+.002,ee-.073*H,.86,.91),j(oe-.046*D,se+.026,ee-.046*H,.96,.95),j(oe-.022*D,se+.014,ee-.022*H,.995,.98)),j(oe,se,ee,1,1);for(let he=1;he<P.length;he++){let Ce=P[he-1],Ne=P[he];F.push(Ce,Ce+1,Ne,Ne,Ce+1,Ne+1)}let ce=L?1.85+.28*T:.108+.5*wr(k*52.1),de=la(ce),pe=Vo(ce),ie=K(0,0,0,-.145,7,.5,0,.68),ue=E;for(let he=0;he<5;he++)K(he*Ka/5,.306,0,.066,7,he/4,1,.89+.19*Vo(he*3+W));for(let he=0;he<5;he++)g(ie,ue+he,ue+(he+1)%5);let ye=L||C||N?5:8,ve=L?1.25:C?.71:N?.28:.31+.12*B,Te=K(0,0,0,0,A,.5,0,.73),Me=[];for(let he=0;he<ye;he++){let Ce=k*Ka+Ka*he/ye,Ne=.91+.167*wr(k*27+9.13*he),lt=(N?.335:L?.548:C?.5:.271)*Ne,Ye=ve*(.77+.47*wr(he*4.31+17*k)),mt=.99+.161*la(Ce+W-.45)+.103*Vo(he*71.3+k),St=(Ct,Ao,on,I)=>K(Ce,Ct*Ne,Ao*lt,on,A,.5+.5*Ao,Ct,I*mt),Mt=St(.43,-.89,.39*Ye,.85),qe=St(.45,.91,.42*Ye,.98),ft=St(.748,-1,.8*Ye+.09,1.12),Qt=St(.787,.98,.82*Ye+.073,.96),zt=St(.96,-.491,Ye+.032,1.18),Bt=St(1,.4,.906*Ye,1.02);if(Me.push(ft,Bt),C||L){let Ct=St(.591,0,.34*Ye,.81);g(Te,Mt,Ct),g(Te,Ct,qe),g(Mt,ft,Ct),g(ft,zt,Ct),g(Ct,zt,Bt),g(Ct,Bt,Qt),g(Ct,Qt,qe)}else g(Te,Mt,qe),g(Mt,ft,zt),g(Mt,zt,qe),g(qe,zt,Bt),g(qe,Bt,Qt)}for(let he=0;he<Me.length;he++)F.push(Te,Me[he],Me[(he+1)%Me.length]);let Be=K(0,0,0,0,5,.5,.5,.48),De=K(0,0,0,L?.53:C?.302:.244,5,.5,.5,1.19),We=E,st=L?5:C?6:8,it=L?.107:C?.163:.193+.022*T,tt=L?.344:C?.192:.122;for(let he=0;he<st;he++){let Ce=Ka*he/st;K(Ce,it,0,tt+.025*(he%2),5,.5+.5*la(Ce),.5+.5*Vo(Ce),.89+.137*Vo(Ce))}for(let he=0;he<st;he++){let Ce=We+he,Ne=We+(he+1)%st;g(De,Ce,Ne),g(Be,Ne,Ce)}}if(E>m||M>v.length)throw Error("Flower field exceeded its bounds");let S=(w,_,l,z=!1)=>o.setAttribute(w,new ge(_.subarray(0,E*l),l,z));return S("position",p,3),S("_flower_root",h,3),S("uv",i,2,!0),S("_flower_flex",d,1,!0),S("flowerForm",f,1),S("flowerWind",x,1,!0),S("flowerTone",u,1,!0),o.deleteAttribute("normal"),o.setIndex(new ge(E<=65535?Uint16Array.from(v.subarray(0,M)):v.subarray(0,M),1)),o.computeBoundingBox(),o.computeBoundingSphere(),r}var Lu=`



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
`;var{sin:sn,cos:ua,abs:e3,PI:Du}=Math,Xa={x:1.466,y:2.511,z:-8.026,pitch:.36},wc={x:[3.966,5.366],old:(e,t,n)=>(e>3.92&&e<4.01||e>5.32&&e<5.41)&&t>.64&&t<.87&&n>-8.09&&n<-7.8};function Bu(){let e=ea({lod:!0}),t=5260085,n=8743241;function o(s,c,m,p,h,i,d,f=0){let u=[];for(let v of[-1,1])for(let E of[-1,1])for(let M of[-1,1]){let y=E*h*.5,g=M*i*.5;u.push(Ge(s+v*p*.5,c+y*ua(f)-g*sn(f),m+g*ua(f)+y*sn(f)))}function x(v,E,M,y,g){let S=e.point(u[v],d,g),w=e.point(u[E],d,g);e.face(S,w,e.point(u[M],d,g),e.point(u[y],d,g))}x(0,2,4,6,1),x(1,5,3,7,.68),x(0,1,2,3,.61),x(4,6,5,7,.84),x(2,3,6,7,1.23),x(0,4,1,5,.45)}let r=[8685940,8292471,8555900,7898229,8884603];for(let s of[4.6655,-1.6345])for(let c of[-1,1]){let m=s+c*.857,p=2.815+.011*sn(6*m);for(let h=0;h<5;h++){let i=h*13+m,d=m+(h-2)*.099,f=p+.009*ua(i*4),u=1.277+.012*sn(i*7);o(d,f+u*.5,-7.854,.097,u,.061,r[(h+(c===1?2:0))%5]);for(let x=0;x<7;x++){let v=d+.043*sn(7*x+i),E=f+(x%2?1.276:0),M=(x%2?-1:1)*(.062+.057*sn(3*x+i)),y=-7.8856,g=e.point(Ge(v-.008,E,y),11442037),S=e.point(Ge(v+.006,E,y),11836280);e.face(g,S,e.point(Ge(v+.003,E+M,y),9011560))}}for(let h of[.19,1.071]){let i=p+h;o(m,i,-7.901,.5,.079,.039,7633766),o(m,i+.038,-7.926,.5,.009,.009,10921346),o(m-c*.117,i,-7.926,.31,.028,.011,t),e.tube(Ge(m-c*.267,i-.038,-7.92),Ge(m-c*.267,i+.038,-7.92),.014,.014,t,7);for(let d of[0,.19])e.blob(m-c*d,i,-7.935,.01,.01,.005,10059869,0,4)}}let a=Xa.x;for(let s of[-1,1]){let c=a+.643*s;o(c,2.33,-7.837,.063,.394,.081,6902584),o(c,2.449,-8.046,.058,.062,.47,8020550,-Xa.pitch),o(c,2.321,-8.036,.064,.063,.428,n,.56)}for(let s=0;s<10;s++){let c=a+(s-4.5)*.165,m=.011*ua(s*1.35)-.016*sn(s*Du/9);o(c,Xa.y+m*.4,Xa.z,.163,.044,.598+.016*sn(s*3),[8744275,9599835,9008734][s%3],-Xa.pitch)}o(a,2.373,-8.289,1.683,.079,.054,7757896),o(a,2.417,-8.302,1.695,.019,.058,10127725);for(let s of wc.x){o(s,.706,-7.806,.062,.3,.052,6046258),o(s,.836,-7.964,.056,.04,.3,6703670);let c=7,m=.021,p=[];for(let h=0;h<=c;h++){let i=h/c*Du/2,d=.232,f=.594+d*sn(i),u=-7.826-.25*(1-ua(i)),x=Ge(0,.25*sn(i),d*ua(i)).normalize(),v=.019+.007*e3(2*h/c-1);p.push([-1,1].map(E=>[-1,1].map(M=>Ge(s+M*m,f+E*v*x.y,u+E*v*x.z))))}for(let h=0;h<c;h++){let[i,d]=[p[h],p[h+1]],f=6440757,u=.62+.4*h/c,x=(v,E,M,y,g)=>e.face(e.point(v,f,g),e.point(E,f,g),e.point(M,f,g),e.point(y,f,g));x(i[0][0],i[0][1],d[0][0],d[0][1],1.25-u*.5),x(i[1][1],i[1][0],d[1][1],d[1][0],u),x(i[0][1],i[1][1],d[0][1],d[1][1],.88),x(i[1][0],i[0][0],d[1][0],d[0][0],.88)}}return e.finish("Weathered shutters and rain board")}var Ri=1e-4,An=48;function Cu(e,t,n=[]){let o=new Int16Array(e*4);for(let s=0;s<e;s++)o[s*4+3]=1;let r=new Int8Array(e).fill(-1),a=new Uint32Array(e);return t.forEach(({ids:s},c)=>s.forEach((m,p)=>{r[m]=c,a[m]=p})),t.forEach(({ids:s,at:c},m)=>{let p=s.map(c),h=0,i=0;for(let[w,_]of p)h=Math.max(h,w),i=Math.max(i,_);let d=new Float32Array(An).fill(-1),f=new Float32Array(An).fill(9),u=new Float32Array(An).fill(-9),x=(w,_)=>Math.min(An-1,Math.max(0,Math.floor(w/_*An))),v=(w,_)=>{let l=x(w,h),z=x(_,i);d[l]=Math.max(d[l],_),f[z]=Math.min(f[z],w),u[z]=Math.max(u[z],w)};for(let[w,_]of p)v(w,_);for(let w=0;w<n.length;w++){let _=n[w],l=n[w%3===2?w-2:w+1];if(_>l||r[_]!==m||r[l]!==m)continue;let[z,b]=p[a[_]],[k,T]=p[a[l]],B=Math.ceil(2*An*Math.max(Math.abs(k-z)/h,Math.abs(T-b)/i));for(let W=1;W<B;W++)v(z+(k-z)*W/B,b+(T-b)*W/B)}let E=w=>w.map((_,l)=>{let z=[w[l-1],_,w[l+1]].filter(b=>b!==void 0&&Math.abs(b-_)<.03);return z.reduce((b,k)=>b+k,0)/z.length}),M=E(d),y=E(f),g=E(u),S=(w,_,l)=>{let z=Math.min(An-1,Math.max(0,_/l*An-.5)),b=Math.floor(z),k=Math.min(An-1,b+1);return Math.abs(w[b]-w[k])>.05?w[x(_,l)]:w[b]+(w[k]-w[b])*(z-b)};p.forEach(([w,_],l)=>{let z=Math.max(0,Math.min(S(M,w,h)-_,w-S(y,_,i),S(g,_,i)-w)),b=s[l]*4;o[b]=w/Ri,o[b+1]=_/Ri,o[b+2]=z/Ri,o[b+3]=m+2})}),o}var t3=`
float wHash(vec2 p) { p = fract(p * vec2(.1031, .1030)); p += dot(p, p.yx + 33.33); return fract((p.x + p.y) * p.x); }
float wNoise(vec2 p) { vec2 i = floor(p), u = fract(p); u = u * u * (3. - 2. * u); return mix(mix(wHash(i), wHash(i + vec2(1., 0.)), u.x), mix(wHash(i + vec2(0., 1.)), wHash(i + 1.), u.x), u.y); }
float wBand(float v, float at, float half_, float px) { return clamp((half_ - abs(v - at)) / max(px, .0002) + .5, 0., 1.) * min(1., 2. * half_ / max(px, .0002)); }
${p1}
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
`;function Hu(e){let t=e.onBeforeCompile,n=e.customProgramCacheKey?.bind(e);return e.onBeforeCompile=(o,r)=>{t?.call(e,o,r),o.vertexShader=`attribute vec4 aCloth; varying highp vec4 vCloth;
`+o.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vCloth = vec4(aCloth.w < 1.5 ? (modelMatrix * vec4(position, 1.)).xyz : aCloth.xyz * ${Ri}, aCloth.w);
 if (dot(transformedNormal, transformedNormal) < 1e-8) transformedNormal = vec3(0., 1., 0.);
 if (aCloth.w < 1.5 && vCloth.y < 1.17) { transformed.y -= .12 / length(modelMatrix[1].xyz); vCloth.y -= .12; }`),o.fragmentShader=`varying highp vec4 vCloth;
`+t3+o.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
 diffuseColor.rgb = washed(vCloth);`)},e.customProgramCacheKey=()=>(n?n():"")+"-washing-posts",e}var{sin:br,cos:da,PI:Fu,min:Sr,max:pa,abs:ma,hypot:Wu,asin:o3,floor:n3}=Math,bc=Fu*2,Sc=(e,t,n)=>{let o=Sr(1,pa(0,(n-e)/(t-e)));return o*o*(3-2*o)},It={mid:[11.5311,-7.7061],along:[.97815,.20791],across:[.20791,-.97815],off:.002,r:.0056,end:2.655},r3=[3.275,3.23,3.1825,3.1527,3.132,3.11,3.084,3.0591,3.0472,3.0364,3.025,3.0235,3.0233,3.027,3.0358,3.044,3.064,3.083,3.1056,3.132,3.166,3.219,3.277],Li=e=>{let t=Sr(21.9999,pa(0,(e+2.75)/.25)),n=n3(t),o=t-n,r=p=>r3[Sr(22,pa(0,p))],[a,s,c,m]=[r(n-1),r(n),r(n+1),r(n+2)];return s+.5*o*(c-a+o*(2*a-5*s+4*c-m+o*(3*(s-c)+m-a)))},Mc=[[-2.43,.05,.03],[-2.076,-.07,-.02],[-1.765,.04,.05],[-1.256,-.09,.02],[-.844,.06,-.04],[-.378,-.03,.03],[-.187,.08,.02],[.529,-.05,-.04],[.859,.03,.04],[1.162,-.08,-.02],[1.467,.07,.03],[2.023,.02,-.05],[2.212,-.06,.03]],Rn={head:.046,crotch:.0066,foot:-.07,r:.0086,nip:.0032},a3=(e,t,n)=>{let o=e-It.mid[0],r=n-It.mid[1],a=o*It.along[0]+r*It.along[1];return[a,o*It.across[0]+r*It.across[1]-It.off,t-Li(a)]},Di=(e,t,n)=>[It.mid[0]+e*It.along[0]+(t+It.off)*It.across[0],n+Li(e),It.mid[1]+e*It.along[1]+(t+It.off)*It.across[1]];function Ou(e,t){let n=e.attributes.position,o=n.count,r=new Uint8Array(o),a=[];for(let s=0;s<o;s++){let[c,m,p]=a3(n.getX(s),n.getY(s),n.getZ(s));if(ma(c)>2.6||p<-.2||p>.075||ma(m)>.11)continue;let h=Mc[0];for(let v of Mc)ma(v[0]-c)<ma(h[0]-c)&&(h=v);let i=ma(c-h[0]),d=t(s),f=c>2.262||c<-2.475,u=(!d||f)&&Wu(m,p)<(f?.024:.0175),x=!d&&i<.034&&p>.004;if(u||x){r[s]=1;let v=Sr(1,.0028/pa(1e-4,Wu(m,p))),E=i<(f?.3:.17)?h[0]+Math.sign(c-h[0])*Sr(i,.016):c;n.setXYZ(s,...Di(E,m*v,p*v))}else{let v=(1-Sc(.013,.062,i))*(1-Sc(-.08,-.165,p));if(v>0){let E=pa(-Rn.nip,Sr(Rn.nip,m*.16));n.setXYZ(s,...Di(c,m+(E-m)*v,p))}}!d&&i<(ma(c)>2.45?.07:.3)&&a.push(s)}return n.needsUpdate=!0,{strays:a,gone:r,thin:s=>{let c=s.array,m=[];for(let p=0;p<c.length;p+=3)r[c[p]]&&r[c[p+1]]&&r[c[p+2]]||m.push(c[p],c[p+1],c[p+2]);return new ge(new c.constructor(m),1)}}}var Pu=0,Nu=1,s3=2,i3=3;function c3(){let e=ta(),t=Rn.r,n=s=>{let c=s?14:6;Mc.forEach(([h,i,d],f)=>{e.id=f;let u=1+.05*br(f*5.1),x=da(i),v=br(i),E=da(d),M=br(d);e.shift=([S,w,_])=>{let l=S*x-_*v,z=S*v+_*x;return Di(h+l,w*E-z*M,w*M+z*E+Li(h)-Li(h+l))};let y=Rn.head*u,g=s?[[y,1e-4],[y-6e-4,.004],[y-.0024,.0073],[y-.0054,.0094],[y-.0086,.0098],[y-.0118,.0088],[y-.0142,.007],[y-.0162,.0064],[y-.0184,.0067],[y-.022,.008],[.019,t],[.015,t],[Rn.crotch,t]]:[[y,1e-4],[y-.004,.0088],[y-.01,.0096],[y-.016,.0064],[Rn.crotch,t]];e.net(g.length-1,c,(S,w,_,l)=>{let[z,b]=g[l],k=S*bc;e.put([b*da(k),b*br(k),z],S,z,Pu)}),s&&e.net(3,c,(S,w,_,l)=>{let z=S*bc,b=t+[2e-4,.001,.001,2e-4][l];e.put([b*da(z),b*br(z),[.0108,.011,.0182,.0184][l]],S,l/3,s3)});for(let S of[-1,1]){let w=s?[0,.1,.3,.55,.78,.92,.975,1]:[0,.5,1],_=(l,z)=>{let b=Rn.crotch+(Rn.foot*u-Rn.crotch)*l,k=t*(1-.1*l)*(l>.9?Math.sqrt(pa(.1,1-((l-.9)/.108)**2)):1),T=.004+.003*Sc(.55,1,l),B=o3(Sr(.94,.003/k)),W=B+(Fu-2*B)*z;return[k*da(W),S*(T+k*br(W)-.003),b]};e.net(w.length-1,s?10:4,(l,z,b,k)=>e.put(_(w[k],l),.5+S*(.05+.4*l),_(w[k],l)[2],Pu)),e.net(w.length-1,1,(l,z,b,k)=>e.put(_(w[k],l),l,_(w[k],l)[2],Nu)),s&&e.net(1,10,(l,z)=>{let b=_(1,l),k=_(1,.5);e.put(z?[0,(b[1]+k[1])/2,b[2]-8e-4]:b,l,z,Nu)})}}),e.shift=h=>h,e.id=20;let m=s?150:40,p=s?9:4;e.net(m,p,(h,i)=>{let d=It.end*(2*i-1),f=h*bc;e.put(Di(d,It.r*da(f),It.r*br(f)),h,d,i3)})};n(!0);let o=e.index.length;n(!1);let r=e.mesh("","",null,"","").geometry,a=r.index.array;return{geometry:r,near:new ge(a.slice(0,o),1),far:new ge(a.slice(o),1)}}var l3=`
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
`;function qu(e){let{geometry:t,near:n,far:o}=c3(),r=new wt({side:Ze,fog:!0});t.setIndex(n),t.computeBoundingSphere(),r.name="line-pegs",e(r);let a=r.onBeforeCompile,s=r.customProgramCacheKey.bind(r);r.onBeforeCompile=(m,p)=>{a.call(r,m,p),m.vertexShader=`attribute vec3 made; attribute float own; varying vec4 vPeg; varying vec3 vPegAt;
`+m.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vPeg = vec4(made, own); vPegAt = position;`),m.fragmentShader=`varying vec4 vPeg; varying vec3 vPegAt;
`+l3+m.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
 diffuseColor.rgb = linePegs(vPegAt, vPeg);`)},r.customProgramCacheKey=()=>s()+"|line-pegs";let c=new _e(t,r);return c.name="The line and its pegs",c.castShadow=!0,c.receiveShadow=!1,c.userData.keepPainted=!0,c.userData.lod={near:n,far:o,on:"near"},c}var Bi=.5,nr=8;function f3(e,t,n){let[o,r,a]=t,s=Array.from({length:Math.ceil((n-r)/Bi)},()=>[]);for(let i=0;i<e.count;i++){let d=e.getY(i);if(d<=r||d>=n)continue;let f=e.getX(i),u=e.getZ(i);Math.hypot(f-o,u-a)<4&&s[Math.floor((d-r)/Bi)]?.push(f,u)}let c=[],m=o,p=a,h=1;return s.forEach((i,d)=>{for(let f=0;f<4;f++){let u=[];for(let E=0;E<i.length;E+=2)Math.hypot(i[E]-m,i[E+1]-p)<h*1.45+.08&&u.push(i[E],i[E+1]);if(u.length<16)return;let x=E=>{let M=u.filter((y,g)=>g%2===E).sort((y,g)=>y-g);return(M[Math.floor(M.length*.03)]+M[Math.floor(M.length*.97)])/2};m=x(0),p=x(1);let v=[];for(let E=0;E<u.length;E+=2)v.push(Math.hypot(u[E]-m,u[E+1]-p));h=v.sort((E,M)=>E-M)[v.length>>1]}c.push([m,r+(d+.5)*Bi,p,h])}),c}function Iu(e,t,n){let o=f3(e,t,n);if(o.length<4)return null;let[r,a]=[o[0],o[o.length-1]];o.unshift([r[0],r[1]-1,r[2],r[3]*1.15]),o.push([a[0],a[1]+Bi,a[2],a[3]*.8]);let s=[],c=[];return o.forEach(([m,p,h,i],d)=>{for(let f=0;f<nr;f++){let u=f/nr*Math.PI*2;if(s.push(m+i*Math.cos(u),p,h+i*Math.sin(u)),!d)continue;let x=(d-1)*nr+f,v=(d-1)*nr+(f+1)%nr;c.push(x,x+nr,v,v,x+nr,v+nr)}}),Uu("Trunk shade",s,c)}function Gu({garments:e,rest:t}){if(!e.length)return null;let n=[],o=[],r=new Set;for(let{patch:p,binding:h}of e){let{nx:i,ny:d}=p,f=n.length/3,u=new Set;for(let{id:x,keys:v,blend:E}of h)r.add(x),E>.3&&u.add(v[0]);n.push(...p.rest);for(let x=0;x<d-1;x++)for(let v=0;v<i-1;v++){let E=x*i+v;u.has(E)&&o.push(f+E,f+E+i,f+E+1,f+E+1,f+E+i,f+E+i+1)}}let a=t.length/3,s=[[],[]],c=1/0,m=-1/0;for(let p=0;p<a;p++)c=Math.min(c,t[p*3]),m=Math.max(m,t[p*3]);for(let p=0;p<a;p++){let h=t[p*3];!r.has(p)&&(h-c<.16||m-h<.16)&&s[h-c<.16?0:1].push(p)}for(let p of s){if(p.length<8)continue;let h=M=>{let y=p.map(g=>t[g*3+M]).sort((g,S)=>g-S);return[y[Math.floor(y.length*.05)],y[Math.floor(y.length*.95)],y[0],y[y.length-1]]},[i,d]=h(0),[,,f,u]=h(1),[x,v]=h(2),E=n.length/3;for(let M of[f,u])n.push(i,M,x,d,M,x,d,M,v,i,M,v);for(let M=0;M<4;M++){let y=(M+1)%4;o.push(E+M,E+M+4,E+y,E+y,E+M+4,E+y+4)}o.push(E+4,E+7,E+5,E+5,E+7,E+6)}return Uu("Laundry shade",n,o)}function Uu(e,t,n){let o=new Oe;o.setAttribute("position",new $e(t,3)),o.setIndex(n);let r=new _e(o,new wt({colorWrite:!1,depthWrite:!1,side:Ze}));return r.name=e,r.castShadow=!0,r.userData.shadowStatic=!0,r}function Vu(e){return e.max.z-e.min.z>3?-1:e.max.z-e.min.z>e.max.x-e.min.x?3:e.max.y+e.min.y>4.9?1:e.min.z<-3.52?2:0}var $u=`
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
`;var ju=`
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
`;var Gt={value:null},u3=`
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
}`;function Ku(e,t){Gt.value=yr(e,u3,t,"wall",null).paint(!0,t>512?8:2).texture}var Xu=`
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
`;var rr=`
float hwHash(vec2 p){ p=fract(p*vec2(123.34,456.21)); p+=dot(p,p+45.32); return fract(p.x*p.y); }
float hwNoise(vec2 p){ vec2 i=floor(p), f=fract(p); f=f*f*(3.-2.*f);
  return mix(mix(hwHash(i),hwHash(i+vec2(1.,0.)),f.x),mix(hwHash(i+vec2(0.,1.)),hwHash(i+vec2(1.)),f.x),f.y); }
float hwFbm(vec2 p){ return .55*hwNoise(p)+.30*hwNoise(p*2.07+vec2(7.1,3.3))+.15*hwNoise(p*4.13+vec2(1.7,9.2)); }
`,Mr=16,so={rect:{value:Array.from({length:Mr},()=>new yt(0,0,-1,-1))},no:{value:new Float32Array(Mr)},span:{value:Array.from({length:4},()=>new ke(0,0))},kind:{value:new Float32Array(Mr)},n:0},Ya=[];function Yu(e,t=!1,n=-3.52,o=1.47){if(so.n>=Mr)return;let r=e.max.x-e.min.x,a=e.max.z-e.min.z,s={rect:null,wall:0,kind:t?1:0,no:so.n++};a<r?(s.rect=[e.min.x,e.min.y,e.max.x,e.max.y],s.wall=e.min.z>n?0:1):(s.rect=[-e.max.z,e.min.y,-e.min.z,e.max.y],s.wall=e.min.x<o?2:3),Ya.push(s),Ya.sort((c,m)=>c.wall-m.wall||c.no-m.no),Ya.forEach((c,m)=>{so.rect.value[m].fromArray(c.rect),so.kind.value[m]=c.kind,so.no.value[m]=c.no}),so.span.value.forEach((c,m)=>c.set(Ya.filter(p=>p.wall<m).length,Ya.filter(p=>p.wall<=m).length))}var Zu=`uniform vec4 uHwOpen[${Mr}]; uniform vec2 uHwOpenSpan[4]; uniform float uHwOpenNo[${Mr}], uHwOpenKind[${Mr}];
`,Qu=`{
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
}`,Ju=`{

  float tile=1.-smoothstep(.25,.80,length(fwidth(vec2((u+5.246)/.2685,vRoofLocal.y/.377))));
  #ifdef USE_MAP
  vec3 baseTile=sampledDiffuseColor.rgb*diffuse;
  outgoingLight*=mix(vec3(1.),softPic(map,vMapUv,5.).rgb*diffuse/max(baseTile,vec3(.018)),1.-.25*tile);
  #endif
}`,ed=`{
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
}`,td=`{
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
}`;var Za={sun:{value:null},live:{value:0}},d3="vec3(.765,0.,.644)",ha=ja.front,od=.744,Et=e=>{let t=String(+e.toFixed(4)),n=/\./.test(t)?t:t+".";return e<0?`(${n})`:n},nd={day:[-.86,-1.42],low:[1.15,-.52]},$o={rafter:-6.91+(Go[0].x[0]+Go[0].x[1])/2,bay:.558,half:.043,under:4.218,out:.25,tiles:4.4,lip:.255},Ec=`

float thrown(vec2 p, vec4 r, float a, float b, vec2 lean){
  if(a>=b) return -1.;
  vec2 u=(p-r.xy)/lean, v=(p-r.zw)/lean, lo=min(u,v), hi=max(u,v); return (min(min(hi.x,hi.y),b)-max(max(lo.x,lo.y),a))*min(abs(lean.x),abs(lean.y)); }

float leafShade(vec2 p, float size, vec2 heart, vec2 r){ vec2 q=p/size, c=floor(q); float in_=-1.;
  for(int j=-1;j<=1;j++) for(int i=-1;i<=1;i++){ vec2 o=c+vec2(float(i),float(j)); float a=hwHash(o+3.7), b=hwHash(o+19.1); vec2 e=((o+.5)*size-heart)/r; if(b>1.45*(1.-dot(e,e))) continue;
    vec2 d=q-o-.5-.7*(vec2(hwHash(o+41.),hwHash(o+67.))-.5); float w=a*6.283, s=sin(w), k=cos(w); d=vec2(d.x*k+d.y*s,d.y*k-d.x*s)/mix(.75,1.15,b); float half_=.34*(1.-d.x*d.x/.52)*(1.+.35*d.x); in_=max(in_,min(half_-abs(d.y),.72-abs(d.x))); }
  return in_*size; }

float lampShade(vec2 p, vec2 lean, float soft){
  vec2 top=vec2(${Et(ha.x)},${Et(ha.y+.457)}), tip=top+lean*${Et(ha.z-od)}, q=p-vec2(${Et(ha.x)},${Et(ha.y)})-lean*${Et(ha.z-od)}; if(max(abs(q.x-.10*sign(top.x-tip.x)),abs(q.y-.37))>.47) return 0.;
  float x=abs(q.x), y=q.y, w=y<.0?mix(.028,.087,smoothstep(-.052,-.004,y)):y<.237?.074+.123*y:y<.317?mix(.134,.043,pow((y-.237)/.080,.62)):y<.340?.030:mix(.054,.007,clamp((y-.340)/.034,0.,1.));
  float in_=min(w-x,min(y+.052,.376-y)), bars=min(min(w-.012-x,abs(x-.5*w)-.0045),min(min(y-.006,.226-y),abs(y-.165)-.0045));
  float s=smoothstep(-soft,soft,in_)*(1.-.58*smoothstep(-soft,soft,bars)*step(.0,y)*step(y,.237));
  vec2 d=tip-top; float rod=min(length(p-top-d*clamp(dot(p-top,d)/dot(d,d),0.,1.))-.0085,max(abs(p.x-tip.x)-.0050,max(p.y-tip.y,tip.y-.090-p.y))); return max(s,smoothstep(soft,-soft,rod)); }

float castShade(vec2 p, float z, float px, float low){
  vec2 lean=mix(vec2(${nd.day.map(Et)}),vec2(${nd.low.map(Et)}),low); float down=-lean.y;

  p+=.009*(vec2(hwNoise(p*vec2(2.1,3.3)+3.),hwNoise(p*vec2(3.7,1.9)+17.))-.5)+.004*(vec2(hwNoise(p*vec2(13.,11.)+5.),hwNoise(p*vec2(9.,17.)+31.))-.5);
  p+=lean*z; float past=z+.004+.026*smoothstep(.0,.02,z);
  float in_=past>${Et($o.lip)}?-1.:p.y-(${Et($o.tiles)}-${Et($o.lip)}*down)+.020*abs(sin((p.x-lean.x*${Et($o.lip)})*14.6));
  float t=(${Et($o.under)}-p.y)/down; if(t>past&&t<${Et($o.out)}+.02){ float x=(p.x-lean.x*t-${Et($o.rafter)})/${Et($o.bay)}; in_=max(in_,min(${Et($o.half)}-abs(fract(x+.5)-.5)*${Et($o.bay)},(${Et($o.out)}-t)*down)); }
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
`;function va(e,t=.744,n="1."){let o=e.onBeforeCompile,r=e.customProgramCacheKey.bind(e);return e.onBeforeCompile=(a,s)=>{o.call(e,a,s),Object.assign(a.uniforms,{uCastSun:Za.sun,uCastLive:Za.live,uCastLow:Jn,uCastNone:er,...a.uniforms.uHwOpen?{}:{uHwOpen:so.rect,uHwOpenSpan:so.span,uHwOpenKind:so.kind}}),a.vertexShader=`varying vec3 vCastAt;
`+a.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vCastAt=position;`),a.fragmentShader=`varying vec3 vCastAt; uniform vec3 uCastSun; uniform float uCastLive, uCastLow, uCastNone; uniform vec4 uHwOpen[16]; uniform vec2 uHwOpenSpan[4]; uniform float uHwOpenKind[16];
`+(/float hwNoise/.test(a.fragmentShader)?"":rr)+Ec+a.fragmentShader.replace("#include <opaque_fragment>",`
      { vec3 way_=normalize(cross(dFdx(vCastAt),dFdy(vCastAt))); if(vCastAt.z>${Et(t)}-.30&&abs(way_.z)>.35){ float px_=max(length(dFdx(vCastAt)),length(dFdy(vCastAt))), sun_=smoothstep(.10,.62,dot(${d3},normalize(mix(vec3(.840,.242,.485),uCastSun,uCastLive))))*(1.-uCastNone)*${n};
        if(sun_>.02) outgoingLight*=castTone(castShade(vCastAt.xy,vCastAt.z-${Et(t)},px_,uCastLow)*sun_,vCastAt.y); } }
      #include <opaque_fragment>`)},e.customProgramCacheKey=()=>r()+"-cast",e}var wo=`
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
`;var Qa={tile:{value:null},on:{value:0}},m3=`
const vec2 N = vec2(11., 4.), SIZE = vec2(1.05, 2.1);

float ropes(vec2 uv, vec2 n, float seed) {
  vec2 q = uv * n, c = floor(q), S = n / SIZE, near = vec2(0.); float d = 9., m = 9.;
  for (int j = -1; j <= 1; j++) for (int i = -1; i <= 1; i++) { vec2 o = c + vec2(float(i), float(j)); vec4 h = h4(mod(o, n) + seed); vec2 r = o + .5 + (h.xy - .5) * vec2(.72, .95) - q; float l = dot(r, r); if (l < d) { d = l; near = r; } }
  for (int j = -2; j <= 2; j++) for (int i = -2; i <= 2; i++) { vec2 o = c + vec2(float(i), float(j)); vec4 h = h4(mod(o, n) + seed); vec2 r = o + .5 + (h.xy - .5) * vec2(.72, .95) - q, a = r - near; if (dot(a, a) < .0001) continue; vec2 g = a * S; float l = length(g), e = dot(.5 * (r + near), a) / l; m = min(m, e + .07 * (1. - smoothstep(.62, .94, abs(g.x) / l))); }
  return m;
}

float coat(float was, vec2 w, vec2 n, float seed, float much, float fibre) {
  vec2 q = w * n, c = floor(q); float tone = was, top = -1.;
  for (int j = -1; j <= 1; j++) for (int i = -1; i <= 1; i++) {
    vec2 o = c + vec2(float(i), float(j)); vec4 h = h4(mod(o, n) + seed), k = h4(mod(o, n) + seed + 53.); if (h.z > much || k.w < top) continue;
    vec2 r = (q - o - .5 - (h.xy - .5) * vec2(.8, .9)) / n * SIZE; r.x += (k.x - .5) * .16 * r.y; float along = abs(r.y) / (SIZE.y / n.y * mix(.46, .72, k.y)), wide = SIZE.x / n.x * mix(.34, .66, k.z) * (1. - pow(min(along, 1.), 2.6));
    float in_ = min(wide - abs(r.x), .2 * (1. - along)) + (r.x > 0. ? .0100 : .0025) * fibre; if (along > 1. || in_ < -.0012) continue;
    tone = mix(tone, h.w, smoothstep(-.0012, .0012, in_)); top = k.w; }
  return tone;
}
vec4 paint(vec2 uv) {
  #define R(p, a, b, s) (n1((p) * vec2(a, b), vec2(a, b), s) - .5)

  vec2 w = uv + vec2(.115, .0) * R(uv, 2., 3., 301.) + vec2(.052, .012) * R(uv, 5., 8., 307.) + vec2(.0100, .0) * R(uv, 17., 22., 311.);
  float hair = R(w, 128., 9., 331.), fibre = 1.2 * R(w, 53., 13., 333.) + .8 * hair;
  float tone = coat(coat(coat(.5, w, vec2(7., 3.), 401., 1.1, fibre), w, vec2(13., 5.), 433., .72, fibre), w, vec2(23., 9.), 467., .40, fibre);

  float press = smoothstep(-.22, .24, R(uv, 6., 7., 317.) + .5 * R(uv, 13., 17., 319.)), big = ropes(w, N, 341.), cleft = 1. - smoothstep(-.0015, .0020, big + .0040 * fibre - mix(-.010, .0125, press));
  float slim = (1. - smoothstep(-.0012, .0016, ropes(w + vec2(.004, 0.) * hair, vec2(27., 7.), 353.) + .0030 * fibre + .0060 - .0120 * smoothstep(.02, .24, R(uv, 9., 6., 321.))));

  float lip = smoothstep(.030, .004, big) * press;
  return vec4(tone, coat(.5, w + vec2(.31, .17), vec2(37., 13.), 499., .55, fibre), max(cleft, .55 * slim), lip);
}
`;async function rd(e,t){let n=yr(e,m3,t,"bark");await e.compileAsync(n.scene,n.camera),Qa.tile.value=n.paint(!0,t<1024?2:8).texture,Qa.on.value=1}var ad=`
uniform sampler2D uBarkTile; uniform float uBarkOn; float barkSun = 0.;
vec4 barkRead(vec2 at, vec2 gx, vec2 gy) { return textureGrad(uBarkTile, at, gx, gy); }
vec4 barkSkin(vec3 p, vec3 px, vec3 py, vec3 n, vec3 sun, float facing, float seen, float own, float away) {
  float bend = max(p.y - 4.55, 0.); bend = bend * bend / (bend + .55); vec2 d = p.xz - (own > .5 ? vec2(36., 0.) : vec2(29.366 + .1173 * p.y + .5557 * bend, -3.074 - .0151 * p.y + .1805 * bend));
  float r = max(length(d), .02), low = own > .5 ? 0. : 1. - smoothstep(1.5, 2.5, p.y), turns = own > .5 ? 1. : 2.; vec2 R = d / r, T = vec2(-R.y, R.x), scale = vec2(turns / (6.2831853 * r), 1. / 2.1);
  vec2 at = vec2(turns * atan(d.y, d.x) / 6.2831853 + .035 * p.y, (p.y - low * (r - .36)) / 2.1), gx = scale * vec2(dot(T, px.xz), px.y - low * dot(R, px.xz)), gy = scale * vec2(dot(T, py.xz), py.y - low * dot(R, py.xz));
  bool lite = uShLite > .5; float out_ = low * (lite ? smoothstep(.49, .55, r) : smoothstep(.50, .57, r));
  vec4 s = out_ < 1. ? barkRead(at, gx, gy) : vec4(.5);
  if (out_ > 0.) {
    float flank = lite ? smoothstep(.54, .60, abs(dot(n.xz, T))) * smoothstep(.74, .80, r) : smoothstep(.42, .72, abs(dot(n.xz, T))) * smoothstep(.62, .92, r);
    vec4 a = flank < 1. ? barkRead(at * vec2(2., .7) + vec2(.37, .11), gx * vec2(2., .7), gy * vec2(2., .7)) : vec4(.5);
    if (flank > 0.) a = mix(a, barkRead(vec2(p.y / 1.05, -r / 2.1) + .53, vec2(px.y / 1.05, -dot(R, px.xz) / 2.1), vec2(py.y / 1.05, -dot(R, py.xz) / 2.1)), flank);
    s = mix(s, a, out_); }

  float lie = facing + .62 * (s.r - .5) + .14 * (s.g - .5), soft = clamp(fwidth(facing), .004, .14), in_ = smoothstep(.46 - soft, .46 + soft, lie) * smoothstep(.34, .62, seen + .16 * (s.r - .5)), high = in_ * smoothstep(1.12 - soft, 1.12 + soft, lie + .25 * s.a);
  float tone = clamp(s.r + .40 * (s.g - .5), 0., 1.);
  vec3 shade = mix(mix(vec3(.150, .100, .112), vec3(.300, .222, .200), smoothstep(.0, .55, tone)), vec3(.440, .372, .356), smoothstep(.55, 1., tone));
  vec3 light = mix(mix(vec3(.210, .108, .056), vec3(.345, .198, .096), smoothstep(.0, .5, tone)), vec3(.460, .292, .150), smoothstep(.5, 1., tone)); light = mix(light, vec3(.565, .392, .218), high);
  shade += vec3(.004, .040, -.010) * (1. - smoothstep(1.2, 2.6, p.y)) * (1. - own);
  vec3 c = mix(shade, light, in_); float deep = s.b;
  c = mix(c, mix(vec3(.090, .058, .072), vec3(.150, .076, .052), in_), .86 * deep); barkSun = in_ * (1. - .75 * deep);
  return vec4(c, deep);
}
`;var Ja={tile:{value:null},on:{value:0}},p3=`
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
`,h3=`
vec4 at(ivec2 p) { ivec2 n = textureSize(uFrom, 0); return texelFetch(uFrom, (p + n) % n, 0); }
float up(ivec2 p) { vec4 a = at(p); return (a.r + a.g / 255.) * 5.; }
vec4 paint(vec2 uv) {
  ivec2 p = ivec2(gl_FragCoord.xy), i = ivec2(2, 0); float m = 4. * 3. / float(textureSize(uFrom, 0).x); vec4 a = at(p);
  return vec4(clamp(.5 + .5 * .008 * vec2(up(p + i) - up(p - i), up(p + i.yx) - up(p - i.yx)) / m, 0., 1.), a.b, a.a);
}
`;async function sd(e,t){let n=yr(e,p3,t,"coat-height");await e.compileAsync(n.scene,n.camera);let o=n.paint(!1),r=yr(e,h3,t,"trowel",o.texture);await e.compileAsync(r.scene,r.camera),Ja.tile.value=r.paint().texture,o.dispose(),Ja.on.value=1}function id(e,t,n=0){let o=new Int32Array(t*t),r=o.length,a=0,s=0,c=0;for(;c<r;){for(;s<24;)a|=(e[n++]|0)<<24-s,s+=8;let m=a>>>28,p=c+16<r?c+16:r;for(a<<=4,s-=4;c<p;c++){let h=0,i;for(;s<24;)a|=(e[n++]|0)<<24-s,s+=8;for(;(i=Math.clz32(~a))>=s;)for(h+=s,a=s=0;s<24;)a|=(e[n++]|0)<<24-s,s+=8;for(h+=i,a=a<<i<<1,s-=i+1;s<24;)a|=(e[n++]|0)<<24-s,s+=8;let d=m?h<<m|a>>>32-m:h;a<<=m,s-=m;let f=c%t;o[c]=(d&1?-(d+1>>1):d>>1)+(c<t?f?o[c-1]:0:f?o[c-1]+o[c-t]-o[c-t-1]:o[c-t])}}return o}function cd(e){let t=new DataView(e).getUint32(0,!0),n=JSON.parse(new TextDecoder().decode(new Uint8Array(e,4,t)).trimEnd()),o=new Uint8Array(e,4+t),r=id(o,n.island.N),a=id(o,n.ground.N,n.island.bytes),s=({N:c,x0:m,z0:p,cw:h,ch:i},d)=>{let f=new Float32Array(r.length);for(let u=0;u<f.length;u++)f[u]=(r[u]+(d?d[u]:0))/n.scale;return{N:c,x0:m,z0:p,cw:h,ch:i,h:f}};return{island:s(n.island),ground:s(n.ground,a),profile:n.profile}}function ld(e){let t=e?.polygon;if(!Array.isArray(t)||t.length<3||t.length>32||!t.every(n=>Array.isArray(n)&&n.length===2&&n.every(Number.isFinite))||!Array.isArray(e.center)||e.center.length!==2||!e.center.every(Number.isFinite))throw new Error("Invalid boat waterline");if(!v3(e.center,t)||t.some(n=>Math.hypot(n[0]-e.center[0],n[1]-e.center[1])>2))throw new Error("Boat waterline exceeds shader bounds or has invalid winding");return e}function v3(e,t){return t.every((n,o)=>{let r=t[(o+1)%t.length];return(r[0]-n[0])*(e[1]-n[1])-(r[1]-n[1])*(e[0]-n[0])>=-1e-7})}var fd=`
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
`;var Ln=.02,xa=9.8,ud=new $(.84,.24,.485).normalize(),x3=`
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
  }`,g3=`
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
  }`,dd=`
  float h3(vec3 p) { p = fract(p * .1031); p += dot(p, p.zyx + 31.32); return fract((p.x + p.y) * p.z); }
  float vn3(vec3 p) { vec3 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f);
    return mix(mix(mix(h3(i), h3(i + vec3(1, 0, 0)), f.x), mix(h3(i + vec3(0, 1, 0)), h3(i + vec3(1, 1, 0)), f.x), f.y),
               mix(mix(h3(i + vec3(0, 0, 1)), h3(i + vec3(1, 0, 1)), f.x), mix(h3(i + vec3(0, 1, 1)), h3(i + vec3(1, 1, 1)), f.x), f.y), f.z); }
  float fbm3(vec3 p) { return .55 * vn3(p) + .30 * vn3(p * 2.03 + 7.1) + .15 * vn3(p * 4.11 + 3.3); }`,y3=`
  uniform float uAge, uR0, uR1, uH, uSeed;
  varying vec3 vW, vN; varying vec3 vC;
  void main() {
    float a = atan(position.z, position.x), v = position.y + .5;
    float rise = 1. - pow(1. - min(uAge / .26, 1.), 2.4), fall = smoothstep(.30, 1., uAge);
    float r = mix(uR0, uR1, .75 * rise + .25 * uAge) + v * v * uR1 * (.62 + .14 * sin(a * 3. + uSeed * 3.)) * (.5 + .5 * rise + .5 * fall);
    vec3 p = vec3(cos(a) * r, v * uH * rise * (1. - .72 * fall), sin(a) * r);
    vC = vec3(cos(a), v, sin(a)); vN = normalize(vec3(cos(a), .35 + .5 * v, sin(a)));
    vec4 w = modelMatrix * vec4(p, 1.); vW = w.xyz;
    gl_Position = projectionMatrix * viewMatrix * w;
  }`,w3=`
  uniform float uAge, uSeed, uOpacity; uniform vec3 uSun, uC;
  varying vec3 vW, vN; varying vec3 vC;
  ${dd}
  void main() {

    float a = atan(vC.z, vC.x), x = a * 1.27324 + .34 * sin(a * 2. + uSeed * 6.) + .55 * (h3(vec3(uSeed * 7., 2., 9.)) - .5) * vC.y, id = mod(floor(x), 8.), f = fract(x) - .5, own = h3(vec3(id * 3.1 + 1.7, uSeed * 23., 4.)), tall = smoothstep(.25, .95, own);
    f += .22 * (own - .5) + (own - .5) * .5 * vC.y; float px = fwidth(vC.y) + 1e-4, web = .26 + .13 * vn3(vec3(cos(a) * 1.7, sin(a) * 1.7, uSeed * 31.)) + .05 * vn3(vec3(cos(a) * 6., sin(a) * 6., uSeed * 11.)), thread = pow(max(0., 1. - abs(f) * (2.4 + 2. * uAge)), 2.6), hump = tall * thread;
    float top = web + .34 * hump, in_ = top - vC.y;
    float n = fbm3(vec3((vW.x - uC.x) * 13., (vW.y - uC.y) * 4. - uAge * 1.4, (vW.z - uC.z) * 13.) + uSeed * 17.), gone = 1.05 * smoothstep(.22, .78, uAge);
    float run = vn3(vec3(cos(a) * 9., sin(a) * 9., vC.y * 1.6 - uAge * 2. + uSeed * 13.)), stroke = smoothstep(.46, .54, run + .30 - .52 * vC.y / max(top, .1));
    float a_ = smoothstep(0., 1.3 * px, in_) * smoothstep(gone - .05, gone + .05, n + .30 * vC.y + .16), lip = max(stroke, (1. - smoothstep(.014, .022 + px, in_)) * smoothstep(.40, .52, run + .3 * hump));
    a_ *= smoothstep(-px, px, vC.y - .11 * smoothstep(.40, .75, vn3(vec3(cos(a) * 4., sin(a) * 4., uSeed * 7. + uAge * 2.)))) * mix(.22, .84, lip) * uOpacity;
    vec3 N = normalize(vN) * (gl_FrontFacing ? 1. : -1.); float lit = smoothstep(-.02, .10, dot(N, uSun) + .3 * (n - .5));
    vec3 c = mix(mix(vec3(.25, .43, .52), vec3(.50, .68, .70), lit), mix(vec3(.62, .73, .83), vec3(1., .95, .84), lit), lip);
    gl_FragColor = vec4(c * c, a_);
    #include <colorspace_fragment>
  }`,b3=`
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
  }`,S3=`
  varying vec2 vQ; varying float vA;
  void main() {
    float d = length(vec2(vQ.x, vQ.y * .9));
    float a = (1. - smoothstep(.55, 1., d)) * vA * .9;
    if (a < .03) discard;
    gl_FragColor = vec4(mix(vec3(.20,.38,.48), vec3(.92,.84,.66), step(-.05, vQ.y + .5 * vQ.x)), a);
    #include <colorspace_fragment>
  }`,M3=`
  uniform float uAge, uOpacity, uDay; varying vec2 vUv;
  void main() { float d = length(vUv - .5) * 2.; float a = (1. - smoothstep(.2, 1., d)) * uOpacity * uDay * (1. - uAge) * min(1., uAge * 8.);
    if (a < .01) discard; gl_FragColor = vec4(.93, .95, .97, a);
    #include <colorspace_fragment>
  }`,E3=`
  varying vec3 vW; varying vec2 vQ;
  void main() { vQ = position.xz * 2.; vec4 w = modelMatrix * vec4(position, 1.); vW = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }`,_3=`
  uniform float uAge, uSeed, uOpacity; uniform vec3 uC;
  varying vec3 vW; varying vec2 vQ;
  ${dd}
  void main() {
    float r = length(vQ);
    vec2 q = (vW.xz - uC.xz);
    float n = fbm3(vec3(q * 7., uSeed * 9. + uAge * .6));
    float lace = vn3(vec3(q * 34., uSeed * 5.));
    float way = mix(.10, .74, sqrt(min(1., uAge * 1.6))), ring = abs(r - way) / mix(.42, .26, uAge);
    float thr = mix(.26, .92, uAge) + .42 * ring * ring;
    float a = smoothstep(thr, thr + .12, n + .16 * (lace - .5)) * smoothstep(.40, .56, lace + .16 * (1. - uAge)) * (1. - smoothstep(.86, 1., r)) * (1. - .6 * smoothstep(.25, 1., uAge)) * uOpacity;
    if (a < .02) discard;
    gl_FragColor = vec4(mix(vec3(.23,.43,.50),vec3(.82,.78,.66),smoothstep(.44,.60,lace)), a * .42);
    #include <colorspace_fragment>
  }`;function md({scene:e,camera:t,rand:n=Math.random}){let o=(F,P)=>F+(P-F)*n(),r=0,a=[0,1,2].map(()=>{let F={uPhase:{value:0},uAmp:{value:.05},uFlex:{value:0},uSun:{value:ud},uSea:{value:Ln},uWet:{value:1}},P=new _e(new Oe,new pt({uniforms:F,vertexShader:x3,fragmentShader:g3,side:Ze,fog:!1}));return P.visible=!1,P.frustumCulled=!1,e.add(P),{mesh:P,u:F,leap:null}}),s=a[0].mesh,c=!1;function m(F){for(let P of a)P.mesh.geometry=F;c=!0}let p=new i1(1,1,1,48,8,!0),h=Array.from({length:6},()=>{let F={uAge:{value:0},uR0:{value:.1},uR1:{value:.3},uH:{value:.3},uSeed:{value:0},uOpacity:{value:1},uSun:{value:ud},uC:{value:new $}},P=new _e(p,new pt({uniforms:F,vertexShader:y3,fragmentShader:w3,transparent:!0,depthWrite:!1,side:Ze,fog:!1}));return P.visible=!1,P.frustumCulled=!1,e.add(P),{mesh:P,u:F,t0:-1e9,life:1}}),i=new mi(.5,40).rotateX(-Math.PI/2),d=Array.from({length:6},()=>{let F={uAge:{value:0},uSeed:{value:0},uOpacity:{value:1},uC:{value:new $}},P=new _e(i,new pt({uniforms:F,vertexShader:E3,fragmentShader:_3,transparent:!0,depthWrite:!1,fog:!1}));return P.visible=!1,P.frustumCulled=!1,P.renderOrder=-1,e.add(P),{mesh:P,u:F,t0:-1e9,life:1,r:.5}}),f=new qo(1,1),u={value:1},x=Array.from({length:8},()=>{let F={uAge:{value:0},uOpacity:{value:.2},uDay:u},P=new _e(f,new pt({uniforms:F,vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }",fragmentShader:M3,transparent:!0,depthWrite:!1,fog:!1}));return P.visible=!1,P.frustumCulled=!1,e.add(P),{mesh:P,u:F,t0:-1e9,life:1.3,p:new $,size:.4}}),v=160,E=new Oe,M=new Float32Array(v*12),y=[];for(let F=0;F<v;F++){M.set([-1,-1,0,1,-1,0,1,1,0,-1,1,0],F*12);let P=F*4;y.push(P,P+1,P+2,P,P+2,P+3)}E.setAttribute("position",new ge(M,3)),E.setIndex(y),E.userData.dynamic=!0;let g=new ge(new Float32Array(v*12),3),S=new ge(new Float32Array(v*12),3),w=new ge(new Float32Array(v*4).fill(-1e9),1),_=new ge(new Float32Array(v*4),1);E.setAttribute("aP0",g),E.setAttribute("aV0",S),E.setAttribute("aT0",w),E.setAttribute("aSize",_);let l={uT:{value:0},uPx:{value:.001},uSea:{value:Ln}},z=new _e(E,new pt({uniforms:l,vertexShader:b3,fragmentShader:S3,transparent:!0,depthWrite:!1,side:Ze,fog:!1}));z.frustumCulled=!1,z.visible=!1,e.add(z);let b=0,k=-1;function T(F,P,q,j=r){let ce=b;b=(b+1)%v;for(let de=ce*4;de<ce*4+4;de++)g.setXYZ(de,F.x,F.y,F.z),S.setXYZ(de,P.x,P.y,P.z),w.setX(de,j),_.setX(de,q);g.needsUpdate=S.needsUpdate=w.needsUpdate=_.needsUpdate=!0,k=Math.max(k,j+1.7)}let B=null,W=0,D=[-1e9,-1e9,-1e9,-1e9];function H(F){B=F}let R=F=>F.reduce((P,q)=>r-q.t0>q.life?q:r-P.t0>r-q.t0?P:q,F[0]),A=new $,L=new $;function C(F,P,q,j,ce=0){let de=q?1+.6*ce:.45,pe=q?.85:.5,K=R(h);K.t0=r,K.life=pe,K.mesh.position.set(F,Ln-.01,P),K.mesh.visible=!0,K.u.uR0.value=q?.08:.04,K.u.uR1.value=q?.15*de:.08,K.u.uH.value=q?o(.29,.38)*de:o(.17,.24),K.u.uSeed.value=n(),K.u.uC.value.set(F,Ln,P);let ie=R(d);ie.t0=r+(q?.13:.07),ie.life=q?3.2:2,ie.r=q?.55*de:.3,ie.mesh.position.set(F,Ln+.004,P),ie.u.uSeed.value=n(),ie.u.uC.value.set(F,Ln,P);let ue=Math.round(q?o(22,34)*Math.min(de,1.4):o(8,12)),ye=K.u.uR1.value;for(let ve=0;ve<ue;ve++){let Te=o(0,Math.PI*2),Me=o(55,80)*Math.PI/180,Be=q?o(1.5,3):o(1.1,2.2);A.set(F+Math.cos(Te)*ye*.8,Ln+o(.02,.12),P+Math.sin(Te)*ye*.8),L.set(Math.cos(Te)*Math.cos(Me)*Be+j.x*.15,Math.sin(Me)*Be,Math.sin(Te)*Math.cos(Me)*Be+j.z*.15),T(A,L,o(.015,.03),r+(q?.06:0)+o(0,.05))}if(q){let ve=R(x);ve.t0=r,ve.life=o(.7,1),ve.size=o(.35,.5)*de,ve.p.set(F,Ln+o(.1,.2),P),ve.u.uOpacity.value=o(.03,.05)}if(B){let ve=W;W=(W+1)%4,B[ve].set(F,P,0,q?1:.6),D[ve]=r}}let N=new Tt,V=new Tt,U=new ze,Q=new $(0,1,0),X=new $(0,0,1),J=new $,re=new $,ae=new $;function ne(F,P,q=o(0,Math.PI*2)){let j=c&&a.find(De=>!De.leap);if(!j)return!1;let ce=o(.5,.66),de=o(.4,.75),pe=.55*ce,K=de+pe,ie=Math.sqrt(2*K/xa),ue=2*ie,ye=xa*ie,ve=o(1.7,2.6),Te=ve/ue,Me=(ye-Math.sqrt(ye*ye-2*xa*pe))/xa,Be=n()<.55?o(.6,1):o(0,.3);return j.leap={t0:r,L:ce,dur:ue,vy:ye,vh:Te,dir:new $(Math.cos(q),0,Math.sin(q)),x0:F,z0:P,depth:pe,tOut:Me,tIn:ue-Me,roll:(n()<.5?-1:1)*(.15+.75*Be),slap:Be,kick:n()<.5?-1:1,phase:o(0,6.28),crossed:0},j.mesh.scale.setScalar(ce),j.mesh.visible=!0,!0}let Z=[];function oe(F){if(!c)return!1;let P=r,q=o(0,Math.PI*2),j=null;for(let ce of F){let de=ce===j;j=ce,de||(q=o(0,Math.PI*2)),Z.push({at:P,x:ce.x+(de?o(-1.6,1.6):0),z:ce.z+(de?o(-1.6,1.6):0),a:q+o(-.5,.5)}),P+=de?o(.25,1.1):o(.4,2.2)}return!0}function se(F,P,q){return q.set(F.x0+F.dir.x*F.vh*P,Ln-F.depth+F.vy*P-.5*xa*P*P,F.z0+F.dir.z*F.vh*P)}function ee(F,P){let q=F.leap,j=r-q.t0,ce=F.u;if(j>q.dur+.25){F.leap=null,F.mesh.visible=!1;return}se(q,j,F.mesh.position);let de=Math.max(0,j-.05);re.set(q.dir.x*q.vh,q.vy-xa*de,q.dir.z*q.vh),U.lookAt(re,J,Q),N.setFromRotationMatrix(U);let pe=Math.min(1,Math.max(0,(j-q.tOut)/Math.max(q.tIn-q.tOut,.01)));N.multiply(V.setFromAxisAngle(X,q.roll*(pe*pe*(3-2*pe)))),F.mesh.quaternion.copy(N);let K=j-q.tOut,ie=j<q.tOut?1:Math.exp(-Math.max(0,K)/.12);q.phase+=P*(j<q.tOut?8:5)*6.2832,ce.uPhase.value=q.phase,ce.uAmp.value=.1*ie+.012,ce.uFlex.value=q.kick*.5*(.15*te(.55,.95,pe)-.1*Math.exp(-Math.max(0,K)/.1)*(j>q.tOut?1:0)),K>0&&K<.22&&n()<Math.min(1,P*50)&&(F.mesh.localToWorld(ae.set(0,0,-.42)),T(ae,re.clone().multiplyScalar(.5).add(L.set(o(-.4,.4),o(-.2,.5),o(-.4,.4))),o(.025,.045))),q.crossed===0&&j>=q.tOut&&(q.crossed=1,se(q,q.tOut,A),C(A.x,A.z,!1,re)),q.crossed===1&&j>=q.tIn&&(q.crossed=2,se(q,q.tIn,A),C(A.x,A.z,!0,re,q.slap))}function te(F,P,q){let j=Math.min(1,Math.max(0,(q-F)/(P-F)));return j*j*(3-2*j)}function G(F){r+=F;for(let P=Z.length-1;P>=0;P--)if(r>=Z[P].at){let q=Z.splice(P,1)[0];ne(q.x,q.z,q.a)}for(let P of a)P.leap&&ee(P,F);for(let P of h){let q=(r-P.t0)/P.life;P.mesh.visible=q>=0&&q<=1,P.mesh.visible&&(P.u.uAge.value=q)}for(let P of d){let q=(r-P.t0)/P.life;P.mesh.visible=q>=0&&q<=1,P.mesh.visible&&(P.u.uAge.value=q,P.mesh.scale.setScalar(2*P.r*(.45+.55*(1-Math.pow(1-Math.min(1,q*3),2)))))}for(let P of x){let q=(r-P.t0)/P.life;P.mesh.visible=q>=0&&q<=1,P.mesh.visible&&(P.u.uAge.value=q,P.mesh.position.copy(P.p).y+=.12*q*P.life,P.mesh.quaternion.copy(t.quaternion),P.mesh.scale.setScalar(P.size*(.7+.6*q)))}if(z.visible=r<k,l.uT.value=r,z.visible&&(l.uPx.value=2*Math.tan(t.fov*Math.PI/360)/(globalThis.innerHeight||720)),B)for(let P=0;P<4;P++){let q=r-D[P];q>4.5?B[P].w=0:B[P].z=q}}return{fish:s,fishes:a.map(F=>F.mesh),setBody:m,setRipples:H,setDay(F){u.value=F},start:ne,school:oe,update:G,splash:C,parts:{crowns:h,foams:d,mists:x,drops:z},get active(){return Z.length>0||a.some(F=>F.leap)},get ready(){return c}}}var{sin:ga,cos:es,PI:ya,min:Er,max:_r,hypot:z3,abs:vd}=Math,_c=2*ya,k3=(e,t,n)=>e+(t-e)*n,T3=.4,A3=.02,R3=1.15,L3=new ze;var eo=6,wa=7,pd=[.9,1.02,1.08,1.04,.92,.66],D3=.088,hd={full:[0,3,1,4,0,2,5,eo,eo,eo,eo,eo,wa,wa],light:[0,3,1,4,2,eo,eo,eo,wa,wa]},B3=[[0,.045],[.25,.25],[.5,.435],[.75,.58],[.91,.64],[.985,.61],[.99,.52],[.955,.4],[.915,.27],[.87,.135],[.815,.02],[.755,-.045],[.5,-.05],[.25,-.035],[0,-.03]],C3=[[0,.02],[.25,.065],[.5,.065],[.67,.02],[.755,-.09],[.768,-.23],[.725,-.375],[.635,-.5],[.505,-.59],[.355,-.62],[.215,-.575],[.105,-.45],[.045,-.29],[0,-.11]],H3=(e,t)=>{let n=e.length-1,o=Er(n-1e-6,_r(0,t*n)),r=Math.floor(o),a=o-r,s=c=>e[_r(0,Er(n,c))];return[0,1].map(c=>{let m=s(r-1)[c],p=s(r)[c],h=s(r+1)[c],i=s(r+2)[c];return .5*(2*p+(h-m)*a+(2*m-5*p+4*h-i)*a*a+(3*p-m-3*h+i)*a*a*a)})};function W3(e,t,n){let o=H3(t?C3:B3,n),r=(c,m)=>_r(0,1-vd(n-c)/m),a=_r(0,Er(1,(o[0]-.35)/.3)),s=1;return e===1&&(s+=t?.13*r(.5,.09):.1*r(.34,.07)-.05*r(.46,.12)),e>=2&&e<=4&&(s+=a*(t?.022*es(n*_c*11)+(e===2?0:.1*r(.5,.06)):.016*es(n*_c*14)+.055*r(.41,.05)-.045*r(.56,.1))),e===5&&(s-=t?.05:.03*r(.4,.2)),[o[0]*s,o[1]*s]}function P3(e){let t={pos:[],nor:[],part:[],ink:[],index:[]},n={pos:[],nor:[],part:[],ink:[],index:[]},o=(s,c,m,p,h)=>(s.pos.push(...c),s.nor.push(...m),s.part.push(...p),s.ink.push(...h),s.pos.length/3-1);e.forEach((s,c)=>{let m=c*7%10/10,p=(i,d)=>i.forEach(([f,u,x,v,E],M)=>{let y=i[_r(0,M-1)],g=i[Er(i.length-1,M+1)],S=-(g[1]-y[1])/(vd(g[0]-y[0])+1e-6);for(let w=0;w<d;w++){let _=w/d*_c,l=z3(1,S),z=o(t,[u*es(_),v+x*ga(_),f],[es(_)/l,ga(_)/l,S/l],[c,0,m,s],E);if(M){let b=z-d,k=z-w+(w+1)%d;t.index.push(b,k-d,z,k-d,k,z)}}}),h=(i,d,f)=>i.forEach((u,x)=>{let v=o(t,[u[0]-d,u[1],u[2]],[0,1,0],[c,0,m,s],f);o(t,[u[0]+d,u[1]+d,u[2]],[0,1,0],[c,0,m,s],f),x&&t.index.push(v-2,v-1,v,v-1,v+1,v)});if(s<6){let i=D3*pd[s],d=[[.3,.28,.24],[.22,.2,.1],[.05,.036,.03],[.105,.042,.022],[.15,.075,.03],[.15,.165,.26]][s],f=d.map(x=>x*.42),u=pd[s];p([[-.03,3e-4,3e-4,0,f],[-.0285,.0026,.0024,0,f],[-.024,.0033,.003,0,f],[-.0205,.0024,.0024,0,f],[-.016,.0044,.0044,4e-4,d],[-.008,.0054,.0052,6e-4,d],[-.001,.004,.004,0,d],[.004,.0032,.0031,0,f],[.014,.0036,.0034,-4e-4,f],[.026,.0026,.0025,-.0012,f],[.035,4e-4,4e-4,-.002,f]].map(([x,v,E,M,y])=>[x*u,v*u,E*u,M*u,y]),8);for(let x of[-1,1]){h([[x*.0014,.002,-.0275],[x*.007,.006,-.0385],[x*.012,.0085,-.048]].map(v=>v.map(E=>E*u)),42e-5*u,[.1,.075,.055]),h([[x*.0118,.0084,-.0476],[x*.013,.009,-.05]].map(v=>v.map(E=>E*u)),.0011*u,[.16,.1,.05]);for(let v of[-.016,-.009,-.003])h([[x*.003,-.003,v],[x*.009,-.004,v-.003],[x*.012,-.013,v-.001]].map(E=>E.map(M=>M*u)),4e-4*u,[.08,.06,.045])}for(let x of[-1,1])for(let v of[1,0]){let M=[.34,.72,1],y=v?5e-4:-.0085,g=o(t,[x*.0028*u,.0016,y*u],[0,1,0],[c,x*(1+v),0,s],[0,0,0]),S=M.map(w=>Array.from({length:27},(_,l)=>{let[z,b]=W3(s,v,l/26).map(T=>T*w),k=.055*ga(Er(1,z)*ya)+(v?0:.01);return o(t,[x*(.0028*u+z*i),.0016+k*i,y*u-b*i],[-x*.16*es(Er(1,z)*ya),1,0],[c,x*(1+v),w,s],[z,b,l/26])}));for(let w=0;w<26;w++){t.index.push(g,S[0][w],S[0][w+1]);for(let _ of[0,1])t.index.push(S[_][w],S[_+1][w],S[_][w+1],S[_][w+1],S[_+1][w],S[_+1][w+1])}}}else if(s===eo){let i=[.016,.014,.013],d=[.62,.37,.03],f=[.72,.68,.58];p([[-.018,3e-4,3e-4,-.001,i],[-.0172,.0034,.0032,-.001,i],[-.0135,.0043,.0042,-6e-4,i],[-.0112,.004,.004,0,d],[-.0085,.0068,.0066,8e-4,d],[-.0062,.0077,.0075,.001,i],[-.001,.0076,.0074,8e-4,i],[.0015,.0066,.0064,4e-4,d],[.004,.008,.0076,2e-4,d],[.0058,.0085,.0081,0,i],[.011,.0084,.0079,-8e-4,i],[.0128,.0078,.0074,-.0012,f],[.0168,.0052,.005,-.0024,f],[.019,4e-4,4e-4,-.0032,f]],10);for(let u of[-1,1]){h([[u*.0012,.0016,-.0168],[u*.0036,.0052,-.0205],[u*.0052,.0034,-.0238]],45e-5,i),[-.008,-.004,.001].forEach((x,v)=>h([[u*.0045,-.004,x],[u*.0085,-.0075,x+.001+.002*v],[u*.0075,-.0125,x+.003+.003*v]],v===2?.0013:7e-4,v===2?[.42,.22,.02]:i));for(let x of[0,1])r(c,u,x,x?.0125:.0185,x?.0052:.0068,[u*.0052,.0062,x?-.001:-.004],s,.28)}}else{let i=[.1,.3,.06],d=[.02,.2,.52],f=[.012,.022,.03],u=[.03,.16,.12],x=[[-.033,4e-4,4e-4,0,u],[-.032,.0048,.0036,0,u],[-.0285,.0062,.0046,0,u],[-.025,.005,.004,0,u],[-.0238,.0022,.0022,0,f],[-.0215,.0046,.0048,2e-4,i],[-.014,.0062,.0068,8e-4,i],[-.007,.0052,.0056,4e-4,i],[-.003,.0034,.0034,0,f]];for(let v=0;v<=18;v++){let E=v/18;x.push([E*.078,k3(.0032,.0021,E**.6)*(1+.22*_r(0,E-.8)*5),.0024,-.0016*ga(E*ya*.9)-.004*E*E,v%2?d:v%4?[.016,.11,.3]:f])}x.push([.08,3e-4,3e-4,-.004,f]),p(x,8);for(let v of[-1,1]){h([[v*.001,-.004,.078],[v*.0026,-.0042,.0865]],9e-4,f);for(let E of[0,1])r(c,v,E,.064,E?.0185:.015,[v*.003,.0062,E?-.005:-.015],s,E?-.1:.1)}}});function r(s,c,m,p,h,i,d,f){let u=d===eo?7:12,x=-1;for(let v=0;v<=u;v++){let E=v/u,M=h*(d===eo?ga(ya*(.08+.88*E))**.7:Er(1,.22+3.2*E)**.7*(1-_r(0,(E-.72)/.28)**2.2)**.5*(m?1-.25*E:.78+.22*E)),y=-f*p*E,g=[.38,-.62].map(S=>o(n,[i[0]+c*E*p,i[1]+.04*p*ga(E*ya),i[2]+y-S*M],[0,1,0],[s,c*(1+m),E,d],[E*p,S*M,S>0?0:1]));x>=0&&n.index.push(x,x+1,g[0],x+1,g[1],g[0]),x=g[0]}}let a=s=>{let c=new Oe;for(let[m,p,h]of[["position",3,s.pos],["normal",3,s.nor],["part",4,s.part],["ink",3,s.ink]])c.setAttribute(m,new $e(h,p));return c.setIndex(s.index),c.boundingSphere=new Oo(new $,1e4),c};return{solid:a(t),clear:a(n)}}var N3=e=>`attribute vec4 part; attribute vec3 ink; uniform vec4 flyAt[${e}], flyHow[${e}]; uniform float flyClock, flyAll; varying vec4 vPart; varying vec3 vInk, vFace, vAt;
vec3 about(vec3 v, vec3 lean, float yaw) { float s = sin(lean.x), c = cos(lean.x); v = vec3(c * v.x - s * v.y, s * v.x + c * v.y, v.z); s = sin(lean.y); c = cos(lean.y); v = vec3(v.x, c * v.y - s * v.z, s * v.y + c * v.z); s = sin(yaw); c = cos(yaw); return vec3(c * v.x + s * v.z, v.y, c * v.z - s * v.x); }
void main() {
  int k = int(part.x + .5); vec4 a = flyAt[k], h = flyHow[k]; h.w *= flyAll; vec3 p = position, n = normal; vPart = part; vInk = ink;
  if (part.y != 0.) {
    float side = sign(part.y), hind = abs(part.y) - 1., up = h.z * (1. - .07 * hind), x = abs(p.x), root = .003, back = 0.;
    if (part.w > 5.5) { float bee = step(part.w, 6.5); up = mix(.10, .16 + mix(.34, .75, bee) * sin(flyClock * mix(47., 131., bee) + part.x * 2. + hind * mix(1.4, .4, bee)), h.z); back = bee * (1. - h.z) * 1.05; }
    float out_ = x - root, s = sin(back), c = cos(back), y0 = p.y, z = p.z; p.x = c * out_; p.z = z + s * out_; float t = sin(up), u = cos(up); x = p.x; p = vec3(side * (root + x * u - (y0 - .0016) * t), .0016 + x * t + (y0 - .0016) * u, p.z); x = abs(n.x) * sign(n.x * side); n = vec3(side * (x * u - n.y * t), x * t + n.y * u, n.z);
  }
  p = about(p * h.w, h.xyz, a.w) + a.xyz; vFace = about(n, h.xyz, a.w); vAt = p; vec4 e = viewMatrix * vec4(p, 1.); gl_Position = h.w < .01 ? vec4(2., 2., 2., 1.) : projectionMatrix * e;
}`,xd=`const vec3 SUN = vec3(.840, .242, .485);

vec3 daylight(vec3 n, float thin) { float d = dot(n, SUN), lit = max(smoothstep(-.02, .13, d), .74 * thin * smoothstep(.02, .20, -d)); return mix(vec3(.47, .52, .70), vec3(1.25, 1.12, .91), lit) * (.93 + .07 * n.y); }`,F3=`float wpSpot(vec2 q, vec2 at, vec2 r, float px) { float d = length((q - at) / r); return 1. - smoothstep(1. - px / r.x, 1. + px / r.x, d); }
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
}`,O3=`varying vec4 vPart; varying vec3 vInk, vFace, vAt; ${xd}
${F3}
void main() { vec3 n = normalize(vFace), look = normalize(cameraPosition - vAt), c; vec3 wide = fwidth(vInk); float thin = 0.;
  if (part_wing(vPart.y)) { float back = step(dot(n, look), 0.); c = wingPaint(vPart.w, vInk.xy, vPart.z, vInk.z, abs(vPart.y) - 1., back, max(wide.x, wide.y)); if (back > .5) n = -n; thin = vPart.w < 1.5 ? .85 : .40; }
  else { c = vInk; float nap = pow(1. - max(dot(n, look), 0.), 2.); c += (c * .8 + .012) * nap; if (vPart.w > 6.5) c += vec3(.05, .09, .10) * pow(max(dot(n, normalize(look + SUN)), 0.), 24.) * 4.; }
  gl_FragColor = vec4(c * daylight(n, thin), 1.);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`.replace("part_wing(vPart.y)","abs(vPart.y) > .5"),q3=`varying vec4 vPart; varying vec3 vInk, vFace, vAt; ${xd}
void main() { vec3 n = normalize(vFace), look = normalize(cameraPosition - vAt); if (dot(n, look) < 0.) n = -n; float px = max(fwidth(vInk.x), fwidth(vInk.y)), t = vPart.z, bee = step(vPart.w, 6.5), x = vInk.x, y = vInk.y, hold = 1. - smoothstep(.0006, .0016, px);
  float lead = 1. - smoothstep(.03, .07, vInk.z), trail = smoothstep(.96, .99, vInk.z), rib = 1. - smoothstep(.00022, .00045 + px, abs(y - .0012 - .10 * x * (1. - bee))), rib2 = 1. - smoothstep(.0002, .0004 + px, abs(y + .0022 + .06 * x)), cell = 0.; vec2 g = vec2(x / .0031 + .5 * mod(floor(y / .0023), 2.), y / .0023), f = abs(fract(g) - .5); cell = smoothstep(.40, .47, max(f.x, f.y)) * hold * (1. - bee);
  float vein = clamp(max(max(lead, trail * .5), max(max(rib, rib2) * .8, cell * .55)), 0., 1.), mark = (1. - bee) * step(.80, t) * step(t, .875) * step(vInk.z, .24); vec3 film = mix(vec3(.60, .66, .62), vec3(.78, .60, .28), (1. - bee) * (.35 + .4 * t)), c = mix(film, vec3(.045, .036, .028), max(vein, mark)); float shine = pow(max(dot(n, normalize(look + SUN)), 0.), 22.) + .25 * pow(1. - max(dot(n, look), 0.), 3.);
  float a = clamp(mix(.16, .17, bee) + vein * mix(.50, .22, bee) + mark * .7 + shine * .55, 0., .92); gl_FragColor = vec4(c * daylight(n, .8) + shine * vec3(.9, .85, .7), a);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`;function gd({scene:e,phone:t=!1}){let n=t?hd.light:hd.full,o=n.length,r=Array.from({length:o},()=>new yt),a=Array.from({length:o},()=>new yt),s={value:0},c={value:1},{solid:m,clear:p}=P3(n),h={flyAt:{value:r},flyHow:{value:a},flyClock:s,flyAll:c},i=(S,w,_)=>{let l=new _e(S,new pt({uniforms:h,vertexShader:N3(o),fragmentShader:w,side:Ze,fog:!1,..._}));return l.frustumCulled=!1,l.visible=!1,l.matrixAutoUpdate=!1,e.add(l),l},d=i(m,O3,{}),f=i(p,q3,{transparent:!0,depthWrite:!1});d.name="insects",f.name="insect_wings",f.renderOrder=3;let u=S=>n.flatMap((w,_)=>(S==="butterfly"?w<6:w===S)?[_]:[]);function x(S,w,_,l,z,b,k,T,B=1){r[S].set(w,_,l,z),a[S].set(b,k,T,B)}let v=new ze,E=new jt,M=new Oo,y=S=>(M.radius=T3,M.center.set(S.x,S.y,S.z),E.intersectsSphere(M)?!0:(M.center.y=2*A3-S.y,E.intersectsSphere(M)));function g(S){let w=!1,_=!1;if(c.value>0){S.updateWorldMatrix(!0,!1);let l=v.copy(S.projectionMatrix).elements;for(let z of[0,5,8,9])l[z]/=R3;E.setFromProjectionMatrix(v.multiply(L3.copy(S.matrixWorld).invert()));for(let z=0;z<o&&!(w&&_);z++)a[z].w>0&&!(w&&n[z]<eo)&&y(r[z])&&(w=!0,_||=n[z]>=eo)}d.visible=w,f.visible=_}return{mesh:d,wings:f,roll:n,of:u,pose:x,at:r,how:a,clock:s,all:c,held:!1,away:S=>{a[S].w=0},look:g,show(){let S=c.value>0;d.visible=S&&a.some(w=>w.w>0),f.visible=S&&n.some((w,_)=>w>=eo&&a[_].w>0)}}}var{sin:bo,cos:ar,PI:kc,min:I3,max:G3,abs:Tc,hypot:yd,sqrt:bd}=Math,ba=2*kc,U3=(e,t,n)=>e+(t-e)*n,Ci=[36,52],cn=.02,Ac=[{at:[-14.6,-14.2],r:1.5,pads:7},{at:[23.2,20.6],r:1.3,pads:5}],V3=[[10.75,15.08,2.5],[-8.9,-18.1,2.4]],$3=(e,t)=>{let n=e-ot.centre[0],o=t-ot.centre[1];return Tc(n*ot.axis[0]+o*ot.axis[1])<5.5&&Tc(o*ot.axis[0]-n*ot.axis[1])<2.4},wd=[-.72,-.17];function Sd(e){let t=5190,n=()=>(t=Math.imul(t,1664525)+1013904223>>>0)/4294967296,o=[];for(let r of Ac){let a=[];for(let s=0;s<9e3&&a.length<r.pads;s++){let c=n()*ba,m=r.r*bd(n()),p=r.at[0]+ar(c)*m*1.25,h=r.at[1]+bo(c)*m,i=n()*ba,d=n(),f=e(p,h);if(f==null||f<wd[0]||f>wd[1]||V3.some(([x,v,E])=>yd(p-x,h-v)<E)||$3(p,h))continue;let u=.085+.085*d**1.3;a.some(x=>yd(x[0]-p,x[2]-h)<.98*(x[3]+u))||a.push([p,f,h,u,i,d])}o.push(...a)}return{pads:o}}function Md(e,{level:t,time:n},o=!1){let r=Sd(e).pads,a=[],s=[],c=[],m=[],p=o?16:22,h=(x,v,E)=>(a.push(...x),s.push(v[0],v[1]),c.push(...E),a.length/3-1);for(let[x,,v,E,M,y]of r){let g=y>.82?.02:.004,S=[0,.5,.86,1],w=a.length/3;S.forEach((_,l)=>{for(let z=0;z<=p;z++){let b=M+.2+(ba-.4)*z/p,k=1+.03*bo(b*5+y*30)+.02*bo(b*9),T=E*_*(l?k:0),B=l?1:0;h([x+ar(b)*T*B,cn+.007+g*_**4*(1+.5*bo(b*3+y*9))+.0025*_*_*bo(b*4+y*20),v+bo(b)*T*B],[x,v],[y*.9,(b-M)/ba,_])}});for(let _=0;_<S.length-1;_++)for(let l=0;l<p;l++){let z=w+_*(p+1)+l;_&&m.push(z,z+1,z+p+1),m.push(z+1,z+p+2,z+p+1)}}let i=r.filter((x,v)=>v%4===1&&x[5]<.8);i.forEach(([x,,v,E,M,y],g)=>{let S=M+3,w=x+ar(S)*E*1.05,_=v+bo(S)*E*1.05,l=.07+.02*(y*7.3%1),z=g%4===3?.55:1;if([[5,1,.16,.024,1],[7,.94,.42,.021,2],[6,.74,.78,.017,2],[5,.5,1.12,.012,2]].forEach(([k,T,B,W,D],H)=>{for(let R=0;R<k;R++){let A=M+(R+H*.37)/k*ba,L=l*T,C=U3(1.35,B,z),N=ar(A),V=bo(A),U=a.length/3;for(let Q=0;Q<=3;Q++)for(let X=-1;X<=1;X++){let J=Q/3,re=W/.024*.3*l*bo(kc*I3(1,.12+J*.8))**.8*(Q===3?.1:1)*X,ae=L*bo(C)*J+L*.22*J*J-L*.16*(1-Tc(X))*bo(kc*J);h([w+N*(L*ar(C)*J+.006)-V*re,cn+.012+.004*H+ae,_+V*(L*ar(C)*J+.006)+N*re],[x,v],[D+y*.9,X,J])}for(let Q=0;Q<3;Q++)for(let X=0;X<2;X++){let J=U+Q*3+X;m.push(J,J+1,J+3,J+1,J+4,J+3)}}}),z===1)for(let k=0;k<14;k++){let T=k*2.4,B=.004+.016*bd(k/14),W=ar(T),D=bo(T),H=cn+.03+.014*(1-k/20),R=a.length/3;h([w+W*B*.5-D*.002,cn+.018,_+D*B*.5+W*.002],[x,v],[3,0,0]),h([w+W*B*.5+D*.002,cn+.018,_+D*B*.5-W*.002],[x,v],[3,0,0]),h([w+W*B*1.3,H,_+D*B*1.3],[x,v],[3,0,1]),m.push(R,R+1,R+2)}});let d=new Oe;d.setAttribute("position",new $e(a,3)),d.setAttribute("floats",new $e(s,2)),d.setAttribute("made",new $e(c,3)),d.setIndex(m),d.computeVertexNormals();{let x=d.attributes.normal;for(let v=0;v<x.count;v++)x.getY(v)<0&&x.setXYZ(v,-x.getX(v),-x.getY(v),-x.getZ(v))}let f=new wt({side:Ze});f.name="water_lilies",f.customProgramCacheKey=()=>"water-lilies",f.onBeforeCompile=x=>{Object.assign(x.uniforms,{lilyLevel:t,lilyTime:n}),x.vertexShader=`attribute vec2 floats; attribute vec3 made; uniform float lilyLevel, lilyTime; varying vec3 vLily;
`+x.vertexShader.replace("#include <begin_vertex>",`vec3 transformed = position; vLily = made;
      { vec2 arm = position.xz - floats; float a = lilyTime * .62 + floats.x * 1.9 + floats.y * 1.3; transformed.y += lilyLevel - ${cn.toFixed(3)} + .0016 * sin(a * 1.7) + dot(arm, vec2(sin(a), cos(a * .83))) * .018; transformed.xz += .012 * vec2(sin(a * .57), cos(a * .43)); transformed = mix(transformed, vec3(floats.x, ${(cn-.05).toFixed(3)}, floats.y), smoothstep(${Ci[0].toFixed(1)}, ${Ci[1].toFixed(1)}, distance(cameraPosition.xz, floats))); }`),x.fragmentShader=`varying vec3 vLily;
`+x.fragmentShader.replace("#include <color_fragment>",j3)};let u=new _e(d,f);return u.name="water_lilies",u.userData.pads=r.length,u.userData.flowers=i.length,d.computeBoundingSphere(),u}var zc={toward:[-.866,-.5],run:1.02};function Ed(e,{level:t},n=!1){let o=n?9:14,r=[],a=[],s=[];for(let[h,,i,d,f]of Sd(e).pads){let u=G3(.03,cn-e(h,i)),x=u*zc.run;for(let[v,E,M,y,g,S]of[[-.012,-.008,1.02,1.2,0,.34],[zc.toward[0]*x,zc.toward[1]*x,.84,1.1+.35*u,u/1.33,.52*Math.exp(-u*.9)]]){let w=r.length/3,_=h+v,l=i+E,z=(b,k,T)=>{r.push(_+ar(k)*d*b,cn+.0035,l+bo(k)*d*b),a.push(g,T)};z(0,0,S);for(let[b,k]of[[M*.82,S],[M*y,0]])for(let T=0;T<o;T++)z(b,f+T/o*ba,k);for(let b=0;b<o;b++){let k=w+1+b,T=w+1+(b+1)%o;s.push(w,T,k,k,T,k+o,T,T+o,k+o)}}}let c=new Oe;c.setAttribute("position",new $e(r,3)),c.setAttribute("shade",new $e(a,2)),c.setIndex(s),c.computeBoundingSphere();let m=new pt({uniforms:{lilyLevel:t},transparent:!0,depthWrite:!1,fog:!1,side:Ze,vertexShader:`attribute vec2 shade; uniform float lilyLevel; varying float vShade; void main() { vec3 p = position; p.y += lilyLevel - ${cn.toFixed(3)}; float far = distance(cameraPosition.xz, p.xz); vShade = shade.y * (1. - smoothstep(${(Ci[0]*.7).toFixed(1)}, ${Ci[0].toFixed(1)}, far)); p.xz += (cameraPosition.xz - p.xz) * shade.x / (shade.x + max(.05, cameraPosition.y - p.y)); gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.); }`,fragmentShader:`varying float vShade; void main() { gl_FragColor = vec4(.010, .034, .040, vShade);
      #include <colorspace_fragment>
    }`}),p=new _e(c,m);return p.name="lily_shade",p.renderOrder=2,p}var j3=`
{ float kind = floor(vLily.x + .0001), id = (vLily.x - kind) / .9; vec3 c;
  if (kind < .5) { float k = vLily.z, a = vLily.y * 6.28318, foot = fwidth(vLily.z), near = 1. - smoothstep(.05, .20, foot); float vein = abs(fract(vLily.y * 17. + .5) - .5) * 2.; vein = smoothstep(.16 + .10 * k, .02, vein) * smoothstep(.05, .3, k); float web = smoothstep(.30, .0, abs(fract(k * 7. + .25 * sin(a * 17.)) - .5)) * .3 * smoothstep(.2, .6, k);
    c = mix(vec3(.062, .170, .040), vec3(.185, .330, .070), fract(id * 7.31)); c = mix(c, vec3(.340, .390, .090), .55 * step(.86, fract(id * 13.7))); c *= .84 + .22 * k + .10 * sin(a * 3. + id * 20.); c = mix(c, c * 1.55 + .015, vein * .62 * near + web * near * .4); c = mix(c, vec3(.300, .110, .045), .70 * smoothstep(.90, 1., k + .03 * sin(a * 6. + id * 40.))); c = mix(c, vec3(.330, .245, .070), .6 * smoothstep(.55, .9, sin(a * 2. + id * 31.) * sin(k * 5. + id * 17.)));
    if (!gl_FrontFacing) c = mix(c, vec3(.260, .090, .060), .0); }
  else if (kind < 1.5) { c = mix(vec3(.360, .420, .190), vec3(.880, .760, .700), smoothstep(.05, .7, vLily.z)); }
  else if (kind < 2.5) { c = mix(vec3(.860, .610, .520), vec3(.960, .930, .850), smoothstep(.0, .55, vLily.z)); c *= .93 + .07 * sin(vLily.y * 14.) * (1. - smoothstep(.1, .4, fwidth(vLily.y))); c *= mix(.72, 1.06, smoothstep(.0, .5, vLily.z)); }
  else c = mix(vec3(.760, .370, .030), vec3(.980, .720, .110), vLily.z);
  diffuseColor.rgb = c; }
`;function Rc(e,t,n,o,r){let a=t*n-e*o,s=e*n+t*o-r,c=.5+.5*Math.sin(.4*s+1.35*Math.sin(.19*a+.6*Math.sin(.05*s))+.8*Math.sin(.083*a-.021*r+1.7));return c*c*(1.5-.5*c)}function Lc(e,t,n,o,r,a){let s=Rc(t,n,o,r,a*1.7),c=.5+1.15*s,m=.95*s-.12,p=c*Math.sin(m),h=c*Math.cos(m),i=e[0],d=e[1];return e[0]=i*h-d*p,e[1]=i*p+d*h,e}var ts=.02,Sa={c:new $(31.3,11.5,-3.2),r:3.4,y0:8.5,y1:14.5};function _d(e){let t=e>>>0;return()=>{t=t+1831565813>>>0;let n=t;return n=Math.imul(n^n>>>15,n|1),n^=n+Math.imul(n^n>>>7,n|61),((n^n>>>14)>>>0)/4294967296}}var Ut=(e,t,n)=>{let o=Math.min(1,Math.max(0,(n-e)/(t-e)));return o*o*(3-2*o)};function K3(e,t={},{side:n=Ze,blending:o=Ff}={}){return new pt({uniforms:{uColor:{value:new Ie},uColor2:{value:new Ie},uAlpha:{value:1},uT:{value:0},...t},vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`uniform vec3 uColor, uColor2; uniform float uAlpha, uT; varying vec2 vUv;
      void main(){ vec2 p = vUv; float aa = fwidth(p.x) + fwidth(p.y); vec4 o = vec4(0.); ${e}
        o.a *= uAlpha; if (o.a < 0.02) discard; gl_FragColor = o;
        #include <colorspace_fragment>
      }`,transparent:!0,depthWrite:!1,side:n,blending:o,fog:!1})}function zd({scene:e,camera:t,groundY:n,still:o=!1,lightTier:r=!1,wind:a=null,seed:s=Math.random()*1e9|0}){let c=_d(s),m=(I,O)=>I+(O-I)*c(),p=0,h=new $,i=new $;function d(I,O,Y=.7){t.getWorldDirection(h),h.y=0,h.lengthSq()<1e-6&&h.set(0,0,-1),h.normalize();let fe=Math.atan2(h.x,h.z)+(c()-.5)*Y,me=m(I,O);return new $(t.position.x+Math.sin(fe)*me,0,t.position.z+Math.cos(fe)*me)}let f=gd({scene:e,phone:r}),u=f.of("butterfly").map(I=>({id:I,ph:c()*10,pos:new $,vel:new $,goal:null,rest:0,h:.85,yaw:c()*6.28,perch:null,sat:0,stay:0,open:1,shown:!1,beat:c()*6.28,pace:[26,21,23,21,25,31][f.roll[I]],lift:0,nod:0,bank:0,up:0,glide:0,calm:m(1,4),kick:0,next:0,sink:0})),x={x:0,z:0,c:0};function v(I,O){let Y=a?.();return x.c=Y?Rc(I,O,Y.x,Y.y,Y.z):0,x.x=Y?Y.x*(.08+.42*x.c):0,x.z=Y?Y.y*(.08+.42*x.c):0,x}function E(I,O,Y){let fe=f.roll[I.id],me=fe===1||fe>1&&fe<5;I.calm-=O,me&&I.calm<0&&Y<.6&&(I.glide=m(.3,.8),I.calm=m(1.6,5)+I.glide),I.glide=Math.max(0,I.glide-O),I.glide||(I.beat+=O*I.pace*(.82+.45*Y+.1*Math.sin(p*1.3+I.ph)));let Ee=Math.sin(I.beat+.55*Math.sin(I.beat)),He=I.glide>0,Pe=He?.34+.05*Math.sin(p*9+I.ph)+.1*x.c:.6+.7*Ee;return I.open+=(Pe-I.open)*(He?Math.min(1,O*14):Math.min(1,O*60)),I.sink+=((He?1:0)-I.sink)*Math.min(1,O*5),I.lift=He?0:-.013*Math.sin(I.beat+.55*Math.sin(I.beat)-.5),I.nod=He?-.05:.09*Math.cos(I.beat),Ee}let M=[],y={x0:-14,x1:38,z0:-20,z1:18},g=()=>!1;function S(I,O,Y){for(let fe=0;fe<30;fe++){let me=I?new $(I.x+m(-Y,Y),0,I.z+m(-Y,Y)):new $(m(y.x0,y.x1),0,m(y.z0,y.z1));if(!(I&&Math.hypot(me.x-I.x,me.z-I.z)<O)&&n(me.x,me.z)>.25&&!g(me.x,me.z))return me}return null}let w=!1,_=!1,l=m(15,35);function z(I){let O=u[0],Y=I?new $(I.x,0,I.z):S(d(5,8,.3),0,1.5);return Y?(O.pos.set(Y.x,n(Y.x,Y.z)+O.h,Y.z),O.goal=S(Y,1,3),_=!0,!0):!1}let b=(I,O)=>(I[0]-O[0])**2+(I[1]-O[1])**2+(I[2]-O[2])**2;function k(I,O){let Y=M.filter(fe=>fe[3]>1&&!u.some(me=>me!==I&&me.perch&&b(me.perch,fe)<.06));return Y.length?(I.perch=O||Y[Math.floor(c()*Y.length)],I.sat=0,I.stay=m(9,26),!0):!1}let T=[0,1,0],B={lean:0,pitch:0};function W([I,O,Y],fe){let me=Math.cos(fe),Ee=Math.sin(fe);return B.lean=-Math.asin(Math.max(-1,Math.min(1,me*I-Ee*Y))),B.pitch=Math.atan2(Ee*I+me*Y,O),B}function D(I,O,Y,fe){let me=I.perch,Ee=me[4]?.n||T,He=me[0]+.013*Ee[0],Pe=me[1]+.013*Ee[1],gt=me[2]+.013*Ee[2],qt=i.set(He-I.pos.x,0,gt-I.pos.z),bt=qt.length(),kt=0,go=0,Fo=0;if(v(I.pos.x,I.pos.z),I.sat){I.sat+=O,I.pos.lerp(i.set(He,Pe,gt),Math.min(1,O*5)),Fo=1,I.sat>I.shift&&(I.turn=I.yaw+m(-1.1,1.1),I.shift=I.sat+m(2.5,7)),H(I,I.turn??I.yaw,O*1.6);let ao=.16+1.3*Ut(-.1,.75,Math.sin(Y*.55)+.35*Math.sin(Y*1.9))*(1-.75*Ut(.55,.95,x.c));I.open+=(ao-I.open)*Math.min(1,O*3.2),(I.sat>I.stay||t.position.distanceToSquared(I.pos)<.12)&&(I.perch=null,I.rest=0,I.goal=S(I.pos,2,6)||S()||I.goal,I.vel.set(0,0,.6),I.lift=I.nod=0,I.beat=1.2,I.up=.9)}else{let ao=Math.min(1.1,.22+bt*.9),Ua=Math.atan2(qt.z,qt.x)+Math.min(1,bt)*(.8*Math.sin(Y*.9)+.5*Math.sin(Y*2.3));I.vel.lerp(i.set(Math.cos(Ua)*ao,0,Math.sin(Ua)*ao),Math.min(1,O*4)),bt<.25?(I.pos.x+=(He-I.pos.x)*Math.min(1,O*3.5),I.pos.z+=(gt-I.pos.z)*Math.min(1,O*3.5)):(I.pos.addScaledVector(I.vel,O),I.pos.x+=.5*x.x*O,I.pos.z+=.5*x.z*O);let ni=Pe+Math.min(.7,bt*.6)+.06*Math.sin(Y*3.1)*Math.min(1,bt);I.pos.y+=(ni-I.pos.y)*Math.min(1,O*3),I.vel.lengthSq()>1e-4&&bt>.12&&H(I,Math.atan2(-I.vel.x,-I.vel.z),O*7),I.glide=0,I.calm=Math.max(I.calm,.5),E(I,O,.5);let gr=Math.min(1,bt*6);kt=I.lift*gr,go=I.nod*gr+.22*(1-gr),Fo=1-Ut(.02,.25,bt+Math.abs(Pe-I.pos.y)),bt<.02&&Math.abs(Pe-I.pos.y)<.02&&(I.sat=.001,I.turn=I.yaw,I.shift=m(2,5))}let Sn=Ut(.12,0,Math.hypot(He-I.pos.x,gt-I.pos.z)+Math.abs(Pe-I.pos.y)),xr=W(Ee,I.yaw);f.sit?.(I.id,I.perch&&me[4]?.root?me[4]:null,Fo),f.pose(I.id,I.pos.x,I.pos.y+kt,I.pos.z,I.yaw,Sn*xr.lean+.03*Math.sin(Y*1.3),Sn*xr.pitch+(1-Sn)*(.1+go),I.open,fe)}let H=(I,O,Y)=>{I.yaw+=Math.atan2(Math.sin(O-I.yaw),Math.cos(O-I.yaw))*Math.min(1,Y)},R=f.of(eo).map(I=>({id:I,from:null,to:null,t0:0,fly:1,hold:1,ph:c()*9,yaw:0}));function A(I){let O=I.to||M[Math.floor(c()*M.length)],Y=null;for(let fe=0;fe<14;fe++){let me=M[Math.floor(c()*M.length)],Ee=b(me,O);Ee>.004&&!R.some(He=>He.to===me)&&(!Y||Ee<b(Y,O)&&c()<.85)&&(Y=me)}I.from=O,I.to=Y||O,I.t0=p,I.fly=.7+Math.sqrt(b(I.from,I.to))/.85,I.hold=m(1.2,5)}function L(I){if(!M.length||o&&!C){for(let O of R)f.away(O.id);return}for(let O of R){let Y=O.to&&p-O.t0>O.fly&&(t.position.x-O.to[0])**2+(t.position.y-O.to[1])**2+(t.position.z-O.to[2])**2<.16;(!O.to||Y||p-O.t0>O.fly+O.hold)&&A(O);let fe=O.from,me=O.to,Ee=Math.min(1,(p-O.t0)/O.fly),He=Ut(0,.86,Ee),Pe=Ut(0,.22,Ee)*(1-Ut(.8,1,Ee)),gt=p*1.7+O.ph,qt=me[0]-fe[0],bt=me[2]-fe[2],kt=Ee>=1,go=Math.max(0,p-O.t0-O.fly),Fo=fe[4]?.n||T,Sn=me[4]?.n||T;!kt&&Ee>.04&&Ee<.8&&qt*qt+bt*bt>1e-4&&H(O,Math.atan2(-qt,-bt)+.35*Math.sin(gt*2.1),I*7);let xr=kt?1.1*Math.sin(go*.9+O.ph)*Ut(0,1.2,go):0,ao=kt?1:Ut(.86,1,Ee),Ua=W(kt||ao?Sn:Fo,O.yaw+xr),ni=kt?1:Math.max(ao,1-Ut(0,.1,Ee)),gr=[0,1,2].map(cc=>Fo[cc]+(Sn[cc]-Fo[cc])*He),ic=.0115+.1*Pe;v(O.to[0],O.to[2]);let Hf=Pe*.05,Xv=fe[0]+qt*He+gr[0]*ic+Hf*Math.sin(gt*3.1)+Pe*.1*x.x*x.c,Yv=fe[1]+(me[1]-fe[1])*He+gr[1]*ic+Pe*(.03+.035*Math.sin(gt*2.3)),Zv=fe[2]+bt*He+gr[2]*ic+Hf*Math.cos(gt*2.7)+Pe*.1*x.z*x.c,Wf=Ee<.5?fe:me;f.sit?.(O.id,Wf[4]?.root?Wf[4]:null,Ee<.5?1-Ut(0,.22,Ee):Ut(.75,1,Ee)),f.pose(O.id,Xv,Yv,Zv,O.yaw+xr,ni*Ua.lean+Pe*.16*Math.sin(gt*3.1+.8),ni*Ua.pitch+(kt?.2+.1*Math.sin(go*5.2)*Ut(-.2,.5,Math.sin(go*1.3)):-.12*Pe),kt?Ut(.22,0,go):1)}}let C=!1,N=new $;function V(I){if(w||(w=!0,u.forEach(O=>{let Y=S();Y&&(O.pos.set(Y.x,n(Y.x,Y.z)+.85,Y.z),O.goal=S(Y,2,8))})),o&&!_){u.forEach(O=>f.away(O.id));return}if(!o&&p>=l){let O=u[Math.floor(c()*u.length)],Y=S(d(4,9,.5),0,1.5);Y&&(O.goal=Y),l=p+m(30,70)}u.forEach((O,Y)=>{if(!O.goal)return;let fe=p+O.ph,me=O.perch,Ee=!o||O===u[0]||O.stay>1e5?1:0;if(me){D(O,I,fe,Ee);return}v(O.pos.x,O.pos.z),f.sit?.(O.id,null);let He=i.set(O.goal.x-O.pos.x,0,O.goal.z-O.pos.z),Pe=He.length();if(Pe<.6&&(O.rest+=I,O.rest>m(.5,3))){if(M.length&&c()<.3&&k(O))return;O.goal=c()<.75?S(O.pos,2,7)||O.goal:S()||O.goal,O.rest=0}(O.next-=I)<0&&(O.next=m(.25,1.3),O.kick=m(-1,1),O.up=m(-.1,.28));let gt=Math.atan2(He.z,He.x)+.8*Math.sin(fe*.9)+.5*Math.sin(fe*2.3+Y)+O.kick,qt=(Pe<.6?.35:1.1)*(.75+.35*Math.sin(fe*3.1));if(O.vel.lerp(N.set(Math.cos(gt)*qt+x.x,0,Math.sin(gt)*qt+x.z),Math.min(1,I*3.6)),g(O.pos.x,O.pos.z)){let ao=S();ao&&(O.pos.set(ao.x,n(ao.x,ao.z)+O.h,ao.z),O.goal=S(ao,2,8)||ao)}else g(O.pos.x+O.vel.x*I,O.pos.z+O.vel.z*I)?(O.vel.multiplyScalar(-.6),O.goal=S(O.pos,2,7)||S()||O.goal):O.pos.addScaledVector(O.vel,I);g(O.goal.x,O.goal.z)&&(O.goal=S(O.pos,2,7)||S()||O.goal);let bt=n(O.pos.x,O.pos.z);!(bt>.1)&&O.goal&&(O.goal=S(O.pos,0,4)||S());let go=Math.max(bt,.02)+O.h+.26*Math.sin(fe*.8+Y)+(O.up||0)-.22*O.sink,Fo=go-O.pos.y;E(O,I,Ut(-.15,.45,Fo)),O.pos.y+=Fo*Math.min(1,I*(O.glide?1.6:3.4));let Sn=O.yaw;O.vel.lengthSq()>.001&&H(O,Math.atan2(-(O.vel.x-x.x),-(O.vel.z-x.z)),I*9);let xr=Math.max(-.6,Math.min(.6,Math.atan2(Math.sin(O.yaw-Sn),Math.cos(O.yaw-Sn))/Math.max(I,.004)*.16));O.bank=(O.bank||0)+(xr-(O.bank||0))*Math.min(1,I*7),f.pose(O.id,O.pos.x,O.pos.y+O.lift,O.pos.z,O.yaw,O.bank+.06*Math.sin(fe*1.7),.12+O.nod+.25*Math.max(-.4,Math.min(.6,Fo)),O.open,Ee)})}let U=f.of(wa).map(I=>({id:I,pos:new $,yaw:0,from:new $,to:new $,t0:0,hold:0})),Q=null,X=m(8,18);function J(){t.getWorldDirection(h);let I=Ac.filter(({at:[O,Y]})=>{let fe=O-t.position.x,me=Y-t.position.z,Ee=Math.hypot(fe,me);return Ee>2&&Ee<24&&(fe*h.x+me*h.z)/Ee>.3});if(I.length){let{at:[O,Y]}=I[Math.floor(c()*I.length)];return new $(O,ts,Y)}for(let O=0;O<24;O++){let Y=d(3,16,1.1),fe=n(Y.x,Y.z);if(fe>-.25&&fe<.18)return Y.y=Math.max(fe,ts),Y}return null}function re(I){let O=I||J();if(!O)return!1;let Y=c()<.6?1:2;return Q={t0:p,dur:m(26,48),c:O,n:Y},U.forEach((fe,me)=>{let Ee=m(0,6.283);fe.to.set(O.x+m(-1,1),O.y+m(.9,1.4),O.z+m(-1,1)),fe.from.set(fe.to.x+7*Math.cos(Ee),fe.to.y+1.2,fe.to.z+7*Math.sin(Ee)),fe.t0=p,fe.dur=1.3,fe.hold=m(.6,2),fe.pos.copy(fe.from),fe.yaw=Math.atan2(fe.from.x-fe.to.x,fe.from.z-fe.to.z),fe.look=0,me>=Y&&f.away(fe.id)}),!0}let ae=0;function ne(){let I=Math.min(.1,Math.max(0,p-ae));if(ae=p,!Q){!o&&p>=X&&!re()&&(X=p+10);return}let O=p-Q.t0;if(O>Q.dur){Q=null,U.forEach(Y=>f.away(Y.id)),X=p+m(14,40);return}U.forEach((Y,fe)=>{if(fe>=Q.n)return;let me=(p-Y.t0)/Y.dur;if(me>=1&&p-Y.t0>Y.dur+Y.hold){Y.from.copy(Y.pos);let kt=Q.c;Y.to.set(kt.x+m(-2.2,2.2),0,kt.z+m(-2.2,2.2)),Y.to.y=Math.max(n(Y.to.x,Y.to.z),ts)+m(.85,1.5),O>Q.dur-2&&(Y.to.y+=6),Y.t0=p,Y.dur=.24+.1*Y.to.distanceTo(Y.from),Y.hold=c()<.3?m(.12,.4):m(.7,2.6),Y.look=m(-1.1,1.1)}let Ee=1-Math.pow(1-Math.min(1,me),2.4),He=Ut(1,1.6,me);Y.pos.lerpVectors(Y.from,Y.to,Ee),v(Y.pos.x,Y.pos.z);let Pe=p*(1.3+.23*fe)+fe*2.1;Y.pos.x+=He*(.1*x.x+.05*Math.sin(Pe)),Y.pos.z+=He*(.1*x.z+.05*Math.sin(Pe*.81+1)),Y.pos.y+=He*(.035*Math.sin(Pe*1.37)+.008*Math.sin(p*11+fe));let gt=Y.to.x-Y.from.x,qt=Y.to.z-Y.from.z;if(gt*gt+qt*qt>1e-6){let kt=Math.atan2(-gt,-qt)+(me>1.35?Y.look:0);Y.yaw+=Math.atan2(Math.sin(kt-Y.yaw),Math.cos(kt-Y.yaw))*(1-Math.exp(-I*(me>1?5:14)))}let bt=me>0&&me<1.2?Math.sin(me/1.2*6.283):0;f.pose(Y.id,Y.pos.x,Y.pos.y,Y.pos.z,Y.yaw,.12*Math.sin(p*2.1+fe)*He,-.3*bt,1,Math.max(0,Math.min(1,O/.25,(Q.dur-O)/.8)))})}let Z=md({scene:e,camera:t,rand:c}),oe=m(4,7),se=new jt,ee=new ze,te=new $(10,ts+.4,0),G=(I,O)=>{let Y=n(I,O);return Y===0||Y<-.2},F=[0,1,2,3,4,5,6,7].map(I=>[7*Math.cos(I*Math.PI/4),7*Math.sin(I*Math.PI/4)]),P=[10.75,15.08],q=I=>G(I.x,I.z)&&Math.hypot(I.x-P[0],I.z-P[1])>20&&F.every(([O,Y])=>n(I.x+O,I.z+Y)<.05),j=I=>[0,1,2,3,4,5,6,7].some(O=>{let Y=O*Math.PI/4;return[11,16,21].some(fe=>n(I.x+Math.cos(Y)*fe,I.z+Math.sin(Y)*fe)>.05)});function ce(){for(let I=0;I<80;I++){let O=new $(m(-40,62),ts+.4,m(-38,48)),Y=O.distanceTo(t.position);if(se.containsPoint(O)&&Y>8&&Y<te.distanceTo(t.position)+4&&q(O)&&j(O))return O}for(let I=0;I<24;I++){let O=d(12,40,.8);if(q(O))return O}return null}function de(I){t.updateMatrixWorld(),ee.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),se.setFromProjectionMatrix(ee);let O=I||ce();if(!O)return!1;let Y=c()<.35?1:c()<.55?2:3,fe=[O];for(let me=1;me<Y;me++)fe.push(c()<.45?fe[me-1]:ce()||fe[me-1]);return Z.school(fe)}let pe=!1;function K(I){if(pe=I,I)for(let O of[...Z.fishes,...Object.values(Z.parts).flat().map(Y=>Y.mesh)])O&&(O.visible=!1)}function ie(I){pe||(Z.update(I),!Z.active&&!o&&p>=oe&&(oe=p+(de()?m(12,22):2)))}let ue=`
    vec2 q = (p - .5) * 2.; float saw = abs(fract(q.y * 7. + abs(q.x) * 1.5) - .5), rib = q.x - .10 * sin(q.y * 2.2), lit = step(0., rib);
    float d = abs(rib) / (.60 * (1. - q.y * q.y) * (1. - .25 * q.y) + .07 * saw + .001), stem = step(q.y, -.80) * (1. - smoothstep(.03, .03 + 2. * aa, abs(rib)));
    o.a = max((1. - smoothstep(1. - aa * 4., 1. + aa * 4., d)) * step(-.90, q.y), stem);
    float fine = 1. - smoothstep(.02, .10, aa), vein = max(1. - smoothstep(.02, .06, abs(rib)), .5 * (1. - smoothstep(.03, .10, abs(fract(q.y * 3.5 - abs(rib) * 1.6) - .5)))) * fine;
    float dry = step(1.15, d + .55 * sin(q.y * 9. + rib * 5.) * .5 + .4 * q.y);
    o.rgb = uColor * mix(vec3(.62, .66, .74), vec3(1.22, 1.16, .98), lit); o.rgb = mix(o.rgb, o.rgb * vec3(1.25, .72, .45), .8 * dry); o.rgb = mix(o.rgb, uColor * 1.5, .55 * vein);`,ye=Array.from({length:5},()=>{let I=K3(ue),O=new _e(new qo(.13,.21),I);return O.visible=!1,e.add(O),{l:O,m:I,st:null}}),ve=m(60,180);function Te(I){let O=ye.find(Ee=>!Ee.st);if(!O)return;let Y=m(0,Math.PI*2),fe=Sa.r*Math.sqrt(c()),me=I||new $(Sa.c.x+Math.cos(Y)*fe,m(Sa.y0,Sa.y1),Sa.c.z+Math.sin(Y)*fe);O.st={t0:p,p0:me.clone(),fall:m(.55,.85),sway:m(.25,.5),per:m(1.3,2.2),ph:m(0,6),a:m(0,6.283),turn:m(-1.1,1.1),tilt:m(.7,1.15),drift:new ke(m(-.1,.12),m(-.12,.12)),gone:new ke,landed:-1,lie:new Tt},O.m.uniforms.uColor.value.set(c()<.6?"#7d9a3c":c()<.5?"#b7a640":"#a7863a"),O.l.visible=!0,O.l.position.copy(me)}let Me=0,Be=new $,De=new $(0,1,0),We=new Tt,st=new Tt().setFromAxisAngle(new $(1,0,0),-Math.PI/2);function it(){let I=Math.min(.1,Math.max(0,p-Me));Me=p,!o&&p>=ve&&(t.position.distanceTo(Sa.c)<70&&Te(),ve=p+m(120,300)),ye.forEach(O=>{let Y=O.st;if(!Y)return;let fe=p-Y.t0;if(Y.landed<0){let me=Y.p0.y-Y.fall*fe;v(O.l.position.x,O.l.position.z),Y.gone.x+=(Y.drift.x+1.5*x.x)*I,Y.gone.y+=(Y.drift.y+1.5*x.z)*I;let Ee=fe*6.283/Y.per+Y.ph,He=Math.sin(Ee),Pe=Ut(0,.8,fe),gt=Math.cos(Y.a+.25*fe*Y.turn),qt=Math.sin(Y.a+.25*fe*Y.turn),bt=Y.p0.x+Y.gone.x+Y.sway*Pe*He*gt,kt=Y.p0.z+Y.gone.y+Y.sway*Pe*He*qt,go=n(bt,kt)+.03;me+=.45*Y.sway*Pe*He*He,O.l.position.set(bt,Math.max(me,go),kt),O.l.quaternion.setFromAxisAngle(Be.set(-qt,0,gt),Y.tilt*Pe*(He+.18*Math.sin(Ee*2.7))).multiply(We.setFromAxisAngle(De,Y.ph+Y.turn*fe+.5*He)).multiply(st),me<=go&&(Y.landed=p,Y.lie.setFromAxisAngle(Be,m(-.25,.25)).multiply(We).multiply(st))}else{let me=(p-Y.landed)/6;O.l.quaternion.slerp(Y.lie,1-Math.exp(-I*9)),O.m.uniforms.uAlpha.value=1-Ut(.5,1,me),me>1&&(O.st=null,O.l.visible=!1,O.m.uniforms.uAlpha.value=1)}})}let tt=null,he=null,Ce=null,Ne=!1,lt=!1,Ye=m(6,12),mt={get flying(){return Ne},get gulls(){return tt},day(I){tt?.day(I)},lit(I){mt.by=I,tt?.lit(I)},by:null},St=()=>{he||=Lo(()=>import("./island-gulls-PJ33ZUCV.js"),"the gulls").then(({createIslandGulls:I})=>{tt=I({scene:e,camera:t,phone:r,rand:c,...Ce}),tt.lit(mt.by)}).catch(I=>console.warn("the gulls did not load; none fly",I))};function Mt(){if(!(!Ce||o&&!lt)){if(!tt){(lt||p>Ye-4)&&St();return}!Ne&&tt.ready&&(lt||p>=Ye)&&(lt=!1,Ne=!0,tt.start(p)),Ne&&(tt.update(p)||(Ne=!1,Ye=p+m(25,50)))}}for(let I of[f.mesh,f.wings])I.userData.soon=!0;function qe(I){Z.setRipples(I)}let ft=null,Qt=!1;function zt(){let I=t.position,O=(!o||Qt)&&!pe&&I.x>6&&I.x<39&&I.y<9&&Math.abs(I.z)<18;if(!ft&&O){let Y=_d(361),fe=[];for(let Ee=0;Ee<(r?44:92);Ee++){let He=12+17*Y(),Pe=15*Y()-8,gt=n(He,Pe);gt>.2&&fe.push(He,gt+.33,Pe)}if(!fe.length)return;let me=new Oe;me.setAttribute("position",new $e(fe,3)),me.computeBoundingSphere(),me.boundingSphere.radius+=2.5,ft=new s1(me,new pt({uniforms:{seconds:{value:p},gust:{value:new $(.92,.39,0)}},transparent:!0,depthWrite:!1,vertexShader:`uniform float seconds; uniform vec3 gust; varying float light;
          void main(){
            float k=position.x*23.+position.z*12.;
            float age=fract(k+seconds*(.065+.014*sin(k)));
            vec3 pos=position+vec3(gust.x*age*1.76+.19*sin(seconds+k), age*1.12+.11*sin(seconds*1.6+k),gust.y*age*1.76);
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
          }`})),ft.name="meadow_seeds",e.add(ft)}if(ft){ft.visible=O;let Y=ft.material.uniforms,fe=a?.();Y.seconds.value=p,fe&&Y.gust.value.copy(fe)}}function Bt(I){f.held||(f.clock.value=p%512,V(I),L(I),ne(),f.show())}function Ct(I){o||(p+=I),zt(),Bt(I),ie(o?0:I),it(),Mt()}function Ao(I,O){I==="seeds"?(Qt=!0,zt()):I==="butterflies"?z(O&&new $(...O)):I==="bees"?C=!0:I==="settle"?u.forEach((Y,fe)=>{let me=M.filter(Ee=>Ee[3]>1).at((fe*5+3)%11);me&&(_=!0,Y.goal=new $(me[0],me[1],me[2]),Y.pos.set(me[0],me[1]+.012,me[2]),Y.yaw=fe*2.1,k(Y,me),Y.sat=.001,Y.stay=1e6,Y.pos.y=me[1])}):I==="dragonflies"?re(O&&new $(...O)):I==="fish"?de(O&&new $(...O)):I==="leaf"?Te(O&&new $(...O)):I==="flock"&&(lt=!0,Mt())}function on(I){p+=I,zt(),Bt(I),ie(I),it(),Mt()}return{update:Ct,show:Ao,step:on,setRipples:qe,setQuiet:K,overPost(I){Ce=I},setKeepOut(I){g=I},setPerches(I){M=I},insects:f,get t(){return p},leap:Z,parts:{flies:u,darters:U,bees:R,fish:Z.fish,leaves:ye,flock:mt}}}var kd=`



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
`;function Hi(e,t){let[n,o]=t.transition,r=Math.max(0,Math.min(1,(e-n)/(o-n)));return e*(1-t.reduction*r*r*(3-2*r))}function X3(e,t,n){let o=n.originalGround,r=Math.max(0,Math.min(o.N-1,(e-o.x0)/o.cw-.5)),a=Math.max(0,Math.min(o.N-1,(t-o.z0)/o.ch-.5)),s=Math.min(o.N-2,Math.floor(r)),c=Math.min(o.N-2,Math.floor(a)),m=r-s,p=a-c,h=o.h[c*o.N+s],i=o.h[c*o.N+s+1],d=o.h[(c+1)*o.N+s],f=o.h[(c+1)*o.N+s+1];return(h+(i-h)*m)*(1-p)+(d+(f-d)*m)*p}function Td(e,t,n){if(e.userData.terrainProfile===n.version){console.info("terrain: baked profile "+n.version);return}e.updateMatrixWorld(!0);for(let[a,s]of Object.entries(n.offsets)){let c=e.getObjectByName(a);if(!c)throw Error("Missing grounded landmark: "+a);let m=new t.Vector3(0,s,0);if(c.parent){let p=c.parent.matrixWorld.clone().invert();m.applyMatrix3(new t.Matrix3().setFromMatrix4(p))}c.position.add(m)}e.updateMatrixWorld(!0);let o=e.getObjectByName("WEB_island");if(!o)throw Error("Missing island");let r=new t.Vector3;o.traverse(a=>{if(!a.isMesh)return;let s=a.material.name==="WEB_island_mat",c=a.matrixWorld.clone().invert(),m=a.geometry.attributes.position;for(let p=0;p<m.count;p++){if(r.fromBufferAttribute(m,p).applyMatrix4(a.matrixWorld),s)r.y=Hi(r.y,n);else{let h=X3(r.x,r.z,n);r.y+=Hi(h,n)-h}r.applyMatrix4(c),m.setXYZ(p,r.x,r.y,r.z)}m.needsUpdate=!0,s&&a.geometry.computeVertexNormals(),a.geometry.computeBoundingBox(),a.geometry.computeBoundingSphere()}),e.userData.terrainProfile=n.version}function Ad(){let e=document.createElement("canvas");e.width=e.height=1152;let t=e.getContext("2d");t.scale(1.5,1.5);let n=366,o=()=>(n=Math.imul(n,1664525)+1013904223>>>0)/4294967296;function r(c,m,p,h,i,d){t.beginPath(),t.moveTo(c,m),t.lineTo(p,h),t.lineWidth=i,t.strokeStyle=d,t.stroke()}function a(c,m,p,h,i){let d=Math.hypot(p-c,h-m),f=(o()-.5)*i*.79;t.save(),t.translate(c,m),t.rotate(Math.atan2(h-m,p-c));let u=v=>f*4*v*(1-v),x=47+o()*24;for(let v of[-1,1]){let E=v<0?1.21:.85,M=i*(.84+.26*o()),y=w=>M*Math.pow(Math.sin(Math.PI*Math.pow(w,.86)),.74)*(1.14-.28*w);t.beginPath(),t.moveTo(0,0);for(let w=1;w<=20;w++){let _=w/20;t.lineTo(_*d,u(_)+v*y(_)*(w%2?.95+o()*.05:1))}t.quadraticCurveTo(d*.5,f*2,-1,0);let g=t.createLinearGradient(0,0,d,0),S=(w,_,l)=>"rgb("+x*E*w+","+x*E*_+","+x*E*l+")";g.addColorStop(0,S(1.34,1.96,1.05)),g.addColorStop(.56,S(1.9,2.36,1.09)),g.addColorStop(1,S(2.55,2.78,1.23)),t.fillStyle=g,t.fill(),t.save(),t.clip();for(let w=0;w<17;w++){let _=o()*.8,l=v*i*o()*.8;r(_*d,u(_)+l,(_+.25)*d,u(_+.25)+l+v*i*.4,.8+o()*5,w%3?"rgba(43,76,58,.18)":"rgba(231,217,96,.4)")}for(let w=1;w<5;w++){let _=w*.15;t.beginPath(),t.moveTo(_*d,u(_)),t.quadraticCurveTo((_+.073)*d,u(_)+v*y(_)*.65,(_+.26)*d,u(_+.26)+v*y(_+.26)),t.lineWidth=.93,t.strokeStyle=v>0?"#9cb85699":"#e1df8899",t.stroke()}t.restore()}t.beginPath(),t.moveTo(-1,0),t.quadraticCurveTo(d*.5,f*2,d*.88,u(.88)),t.strokeStyle="#c6ca6b",t.lineWidth=1.65,t.stroke(),t.restore()}for(let c=0;c<16;c++){t.save(),t.translate(c%4*192,Math.floor(c/4)*192);let m=(o()-.5)*29,p=c%3===0?2:3,h=i=>96+m*Math.sin((186-i)*.018);for(let i=186;i>83;i-=4)r(h(i),i,h(i-4),i-4,2.9,"#826533");for(let i=0;i<p;i++)for(let d of i%2?[1,-1]:[-1,1]){let f=i/(p-1),u=166-66*f-o()*12,x=(1-.24*f)*(.86+.22*o());a(h(u),u,96+d*84*x,u-(18+26*o()+24*f)*x,(17+7*o())*(1-.16*f))}a(h(88),88,70+o()*52,6+o()*12,17+o()*7),t.restore()}let s=new di(e);return s.anisotropy=2,s.flipY=!1,s.colorSpace=rn,s.userData.bled=!0,s}var io=512,Y3={oak:{ground:"92,79,70",tones:["52,42,36","72,60,52","92,79,70","116,101,89","134,117,103","106,95,92","120,95,72"],knots:[[104,98,15],[432,268,12],[72,384,10]],cracks:[[330,44,300],[390,118,190],[250,168,250],[110,282,240],[330,414,260]]},timber:{ground:"165,140,101",tones:["138,117,83","153,130,93","165,140,101","173,147,107","157,136,99","180,153,112","146,127,92"],knots:[],cracks:[],worn:46,bare:["212,168,121","198,156,112","224,184,138","118,96,68"]}},Z3=[[150,150,330,7,15,.3],[560,90,250,2,4.5,.42],[1700,40,170,.6,1.5,.55]],Rd=e=>e-io*Math.round(e/io);function Q3(e,t){let{ground:n,tones:o,knots:r,cracks:a,worn:s=0,bare:c}=Y3[t],m=756,p=()=>(m=Math.imul(m,1664525)+1013904223>>>0)/4294967296,h=(f,u)=>f+(u-f)*p(),i=(f,u)=>{let x=u;for(let[v,E,M]of r){let y=Rd(f-v)/(M*3.4),g=Rd(u-E);x+=Math.sign(g||1)*M*1.05*Math.exp(-y*y)*Math.exp(-Math.abs(g)/(M*1.7))}return x},d=(f,u,x)=>{for(let v of[-io,0,io])for(let E of[-io,0,io])if(!(f.every(([M,y])=>M+v<-20||y+E<-20)||f.every(([M])=>M+v>io+20)||f.every(([,M])=>M+E>io+20))){e.beginPath(),f.forEach(([M,y],g)=>e.lineTo(M+v,y+E-u(g)/2));for(let M=f.length-1;M>=0;M--)e.lineTo(f[M][0]+v,f[M][1]+E+u(M)/2*x);e.fill()}};e.fillStyle=`rgb(${n})`,e.fillRect(0,0,io,io);for(let[f,u,x,v,E,M]of Z3)for(let y=0;y<f;y++){let g=p()*io,S=p()*io,w=h(u,x),_=h(v,E),l=(p()-.5)*5,z=9;e.fillStyle=`rgba(${o[Math.floor(p()*o.length)]},${(M*h(.55,1)).toFixed(2)})`,d(Array.from({length:z+1},(b,k)=>{let T=g+(k/z-.5)*w;return[T,i(T,S+l*(k/z-.5))]}),b=>_*Math.sin(Math.PI*(.06+.88*b/z))**.6,1)}for(let f=0;f<s;f++){let u=p()*io,x=p()*io,v=h(40,120),E=h(3,14);for(let M=0;M<26;M++){let y=p()+p()-1,g=p()+p()-1,S=h(10,62)*(1-.5*Math.abs(g)),w=h(.5,1.7),_=u+y*v,l=x+g*E;e.fillStyle=`rgba(${c[Math.floor(p()*c.length)]},${h(.35,.8).toFixed(2)})`,d(Array.from({length:6},(z,b)=>[_+(b/5-.5)*S,l+(p()-.5)*.7]),z=>w*Math.sin(Math.PI*(.08+.84*z/5)),1)}}for(let[f,u,x]of r)for(let v=5;v>0;v--)e.fillStyle=v>1?"rgba(52,41,35,.26)":"rgba(38,30,26,.6)",e.beginPath(),e.ellipse(f+v*.4,u,x*v*.22,x*v*.135,.06,0,7),e.fill();e.fillStyle="rgba(34,27,24,.86)";for(let[f,u,x]of a){let v=0,E=26,M=Array.from({length:E+1},(g,S)=>{let w=f+(S/E-.5)*x;return p()<.34&&(v+=(p()-.5)*3.4),[w,i(w,u+v+(S/E-.5)*9)]}),y=M.map((g,S)=>Math.max(.35,Math.sin(Math.PI*S/E)*h(.8,2.5)));d(M,g=>y[g],1)}}var Dc={};function Ld(e){if(Dc[e])return Dc[e];let t=document.createElement("canvas");t.width=t.height=io,Q3(t.getContext("2d"),e);let n=Dc[e]=new di(t);return n.name="painted "+e,n.wrapS=n.wrapT=Uf,n.colorSpace=rn,n}var Bc={full:-.095,phone:-.14},Dd=`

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
`;var Dn=e=>{let t=String(+e.toFixed(4));return t.includes(".")?t:t+"."},os={from:.1,leaves:.78,light:.7,first:.18},J3=[27,2.9,0],e5=[[-.37,.78,.5],[-1.12,.98,.48],[-.72,.78,.44]].map(([e,t,n])=>[Math.cos(t)*Math.cos(e),Math.sin(t),Math.cos(t)*Math.sin(e),n]),Bd=`float inUnder(){ float hem=8.1-cameraPosition.y; return smoothstep(.10,.21,hem/length(vec3(cameraPosition.x-30.2,hem,cameraPosition.z+3.))); }
`,Cd=Bd+`
float leafUnder(vec3 at,float seed){
  float steep=smoothstep(${Dn(os.from)},${Dn(os.leaves)},normalize(at-cameraPosition).y)*inUnder(); if(steep<=0.) return 1.;
  float fine=1.-.30*(1.-smoothstep(7.5,8.9,at.y)); vec3 d=at-vec3(${J3.map(Dn).join(",")});
${e5.map(([e,t,n,o])=>`  { vec3 h=cross(d,vec3(${[e,t,n].map(Dn).join(",")})); fine*=smoothstep(${Dn(o)},${Dn(o+.1)},length(h)+.12*(seed-.5)); }`).join(`
`)}
  return mix(1.,fine,steep);
}
`,Hd=Bd+`
vec3 crownUnder(vec3 col,float value,float up,float thin,float shell,float clump,float sky,float stroke,float r1,float r2){
  float in_=inUnder(), steep=smoothstep(${Dn(os.from)},${Dn(os.light)},up)*in_;
  float through_=clamp(.46*thin+.26*shell+.20*clump+.20*sky+.62*(stroke-.5)+.30*(r2-.5)-.02,0.,1.);
  vec3 lit=mix(vec3(.020,.036,.010),vec3(.078,.122,.024),smoothstep(.08,.42,through_)); lit=mix(lit,vec3(.205,.272,.044),smoothstep(.42,.86,through_))*(.82+.36*r1);
  col=mix(col,max(col,lit),mix(${Dn(os.first)}*in_,1.,steep)*(1.-smoothstep(.30,.70,value)));
  return mix(col,vec3(.236,.335,.052)*(.74+.52*r2),.88*steep*smoothstep(.42,.80,value));
}
`;var Cc={_broot:0,_bmeta:3,_sroot:6,_smeta:9,_leaf_pivot:12,_leaf_axis:15,_leaf_seed:18},Hc=new Map,ns=(e,t)=>!!(e.attributes[t]||e.userData.treeRows&&t in Cc);function Wd(e,t){let n=e.attributes[t],o=e.userData.treeRows;if(n)return n;if(!o||!(t in Cc))return null;let r=Cc[t],{rows:a,ids:s}=o,c=(m,p)=>a[s.getX(m)*20+r+p];return{count:s.count,getX:m=>c(m,0),getY:m=>c(m,1),getZ:m=>c(m,2)}}function Pd(e,t,n){if(Hc.get(t)?.rows!==n){let r=Math.ceil(n.length/4/1024),a=new Float32Array(1024*r*4);a.set(n);let s=new Qn(a,1024,r,Zr,$f);s.magFilter=s.minFilter=Yr,s.needsUpdate=!0,Hc.set(t,{rows:n,uniforms:{uTreeTab:{value:s},uTreeTabW:{value:1024}}})}e.userData.treeTable=t,e.userData.treeRows={rows:n,ids:e.attributes._tree_id}}var Wc=e=>e.userData.treeRows?Hc.get(e.userData.treeTable).uniforms:null;var Vt=[29.507,1.114,-3.097],Nd=6.75,Pc=[.96,.94,.87],Nc=e=>{let t=Math.min(1,Math.max(0,(e-5.2)/1.6));return 1-.62*t*t*(3-2*t)},t5=[["position",Uint16Array,4,8],["normal",Int8Array,4,4]];function Fd(e,t){let n=new DataView(t).getUint32(0,!0),o=JSON.parse(new TextDecoder().decode(new Uint8Array(t,4,n))),r=([i,d])=>new Uint8Array(t,4+n+i,d),a={count:o.count,levels:[]};t5.forEach(([i,d,,f],u)=>{let x=new Uint8Array(o.count*f);e.decodeVertexBuffer(x,o.count,f,r(o.streams[u])),a[i]=new d(x.buffer)});for(let i of o.levels){let d=new Uint8Array(i[2]*2);e.decodeIndexBuffer(d,i[2],2,r(i)),a.levels.push({index:new Uint16Array(d.buffer),error:i[3]})}let[s,c]=o.box,m=a.position,p=new Float32Array(o.count*3),h=new Float32Array(o.count);for(let i=0;i<o.count;i++){for(let d=0;d<3;d++)p[i*3+d]=s[d]+m[i*4+d]/65535*c[d];h[i]=m[i*4+3]/65535}return{...a,position:p,sky:h}}function Od(e,t,n){let o=new Oe,r=new Float32Array(t.count*2),a=new Uint8Array(t.count*4);for(let h=0;h<t.count;h++){let[i,d,f]=[t.position[h*3],t.position[h*3+1],t.position[h*3+2]],u=.095*(d-1.1)+.85*Math.max(0,d-5);r[h*2]=.62*(i-u)-.74*(f-.12*Math.max(0,d-5)),r[h*2+1]=.16*d;for(let x=0;x<3;x++)a[h*4+x]=Math.min(255,Math.round(Pc[x]*Nc(d)*(.42+.62*t.sky[h])*255));a[h*4+3]=255}o.setAttribute("position",new ge(t.position,3)),o.setAttribute("normal",new ge(t.normal,4,!0)),o.setAttribute("uv",new ge(r,2)),o.setAttribute("color",new ge(a,4,!0)),o.setAttribute("_tree_id",new ge(new Float32Array(t.count),1));let[s,c,m]=t.levels.map(h=>new ge(h.index,1));o.setIndex(n?c:s),o.computeBoundingSphere(),o.boundingSphere.radius+=1;let p=new _e(o,e.material);return p.name="The foot of the tree",p.customDepthMaterial=e.customDepthMaterial,p.castShadow=p.receiveShadow=!0,Object.assign(p.userData,{treeBark:!0,keepPainted:!0,lod:{near:n?c:s,far:m,on:"near"}}),p}var{sin:rs,cos:Ni,min:Oi,max:as,abs:qc,hypot:Ic,PI:qd,exp:o5,log:Mw,floor:Wi,round:Gc}=Math,qi=(e,t=0,n=1)=>Oi(n,as(t,e)),Ma=(e,t,n)=>e+(t-e)*n,Fc=1/2048,Oc=[8,12],Id=[.4,.6],n5=e=>()=>{e=e+1831565813|0;let t=Math.imul(e^e>>>15,1|e);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296},ss=(e,t)=>[e[1]*t[2]-e[2]*t[1],e[2]*t[0]-e[0]*t[2],e[0]*t[1]-e[1]*t[0]],Fi=(e,t)=>e[0]*t[0]+e[1]*t[1]+e[2]*t[2],ln=e=>{let t=Ic(e[0],e[1],e[2])||1;return[e[0]/t,e[1]/t,e[2]/t]};function Ud(e,t){let n=new DataView(t).getUint32(0,!0),o=JSON.parse(new TextDecoder().decode(new Uint8Array(t,4,n))),r=new Uint8Array(o.points*8),a=new Uint8Array(o.chains*8);e.decodeVertexBuffer(r,o.points,8,new Uint8Array(t,4+n,o.a)),e.decodeVertexBuffer(a,o.chains,8,new Uint8Array(t,4+n+o.a,o.b));let s=new Int16Array(r.buffer),c=new Uint16Array(a.buffer),m=[],p=0;for(let h=0;h<o.chains;h++){let i=[];for(let d=0;d<c[h*4];d++,p++)i.push([s[p*4]*Fc+Vt[0]+1.5,s[p*4+1]*Fc+Vt[1]+9,s[p*4+2]*Fc+Vt[2],.001*o5(s[p*4+3]/4096)]);m.push({P:i,row:c[h*4+1],leafy:c[h*4+2]===1,lobe:c[h*4+3]})}return{lobes:o.lobes,rows:o.rows,chains:m}}var Pi=ln([.84,.242,.485]);function r5(e,t,n,o){let r=n5(n*7919+17),a=e.P,s=a.length,c=a[s-1],m=Oc[0]+Wi(r()*(Oc[1]-Oc[0]+1)),p=ln([(c[0]-t[0])/t[3]**2,(c[1]-t[1])/t[4]**2,(c[2]-t[2])/t[5]**2]),h=r()*6.28;for(let i=0;i<m;i++){let d=i===m-1,f=d?1:Ma(.3,1,(i+.3+.5*r())/m),u=Oi(f*(s-1),s-1.001),x=Wi(u),v=a[x],E=a[x+1],M=[0,1,2].map(T=>Ma(v[T],E[T],u-x)),y=ln([E[0]-v[0],E[1]-v[1],E[2]-v[2]]),g=ln(ss(y,qc(y[1])<.9?[0,1,0]:[1,0,0])),S=ss(g,y),w=h+i*2.39996,_=d?.15:Ma(1.15,.7,f),l=ln([0,1,2].map(T=>y[T]*.9+(g[T]*Ni(w)+S[T]*rs(w))*_+p[T]*.55+(T===1?-.22:0)+(r()-.5)*.25)),z=[0,1,2].map(T=>p[T]*.62+Pi[T]*.3+(T===1?.62:0)+(r()-.5)*.85),b=Fi(z,l),k=ln(z.map((T,B)=>T-l[B]*b));o({at:M,axis:l,normal:k,long:Ma(Id[0],Id[1],r())*(d?1.08:1),cell:Wi(r()*16),seed:r(),bend:Ma(.1,.42,r()),fold:Ma(.1,.34,r()),out:p})}}var a5=.58,Gd=ln([Pi[0],Pi[1]+.75,Pi[2]]),s5=(e,t)=>{let n=9;for(let o of t)n=Oi(n,Ic((e[0]-o[0])/o[3],(e[1]-o[1])/o[4],(e[2]-o[2])/o[5]));return qi((.9-n)/.34)},i5=(e,t,n)=>{let o=[(e[0]-t[0])/t[3],(e[1]-t[1])/t[4],(e[2]-t[2])/t[5]],r=n?[0,1,2].map(a=>(e[a]-n[a])/a5):[0,0,0];return qi(Fi(o,Gd)*.52+Fi(r,Gd)*.86,-1,1)},c5=ln([-.7,.7,-.1]),l5=(e,t)=>qi(Fi([0,1,2].map(n=>(e[n]-t[n])/t[n+3]),c5),-1,1),f5=(e,t)=>Gc((t*.5+.5)*255)*4+e,u5=[[0,14,13],[2,1,12],[4,3,11],[6,5,10],[7,8,9]],d5=[0,1,2,2,1,3,2,3,4,4,3,5,4,5,6,7,6,8,8,6,5,8,5,9,9,5,10,10,5,3,10,3,11,11,3,1,11,1,12,13,12,14,14,12,1,14,1,0];function m5({chains:e,lobes:t,rows:n},o=1){let r=[];e.forEach((f,u)=>{f.leafy&&r5(f,t[f.lobe],u,x=>{x.seed<=o&&r.push({...x,row:f.row,lobe:t[f.lobe]})})});let a=new Map;for(let f of r){let u=a.get(f.row)||[0,0,0,0];for(let x=0;x<3;x++)u[x]+=f.at[x];u[3]++,a.set(f.row,u)}for(let f of a.values())for(let u=0;u<3;u++)f[u]/=f[3];let s=r.length,c=new Float32Array(s*45),m=new Int8Array(s*60),p=new Uint16Array(s*30),h=new Uint16Array(s*15),i=new Uint32Array(s*48),d=new Float32Array((n.length+s)*20);return n.forEach((f,u)=>d.set(f,u*20)),r.forEach((f,u)=>{let{at:x,axis:v,normal:E,long:M,cell:y,bend:g,fold:S}=f,w=ss(v,E),_=n.length+u,l=_*20;d.set(n[f.row],l),d.set(x,l+12),d.set(v,l+15),d[l+18]=f.seed;{let T=s5(x,t);d[l+19]=f5(as(-1,i5(x,f.lobe,a.get(f.row))-.95*T),as(-1,l5(x,f.lobe)-.55*T))}let z=M*.46,b=y%4/4,k=Wi(y/4)/4;for(let T=0;T<5;T++){let B=T/4,W=g*B,D=Ni(W),H=rs(W),R=z*(1-.12*B);for(let A=0;A<3;A++){let L=u*15+u5[T][A],C=A-1,N=qc(C)*S;for(let V=0;V<3;V++)c[L*3+V]=x[V]+M*B*(v[V]*D-E[V]*H*.55)+w[V]*C*R*Ni(S)+E[V]*N*R*.8,m[L*4+V]=Gc(qi((E[V]*D+v[V]*H)*.92-w[V]*C*S,-1,1)*127);p[L*2]=(b+.004+.121*A)*65535,p[L*2+1]=(k+.246-.242*B)*65535,h[L]=_}}for(let T=0;T<48;T++)i[u*48+T]=u*15+d5[T]}),{n:s,position:c,normal:m,uv:p,id:h,index:i,table:d}}function p5({chains:e},t=!1){let n=[],o=[],r=[],a=[],s=[],c=[],m=[],p=[],h=0;for(let i of e){let d=i.P[0][3],f=t?d>.1?9:d>.045?6:d>.016?4:3:d>.1?14:d>.045?9:d>.016?6:3,u=t&&i.leafy?[i.P[0],i.P.at(-1)]:i.P,x=u.length,v=null,E=0;for(let M=0;M<x;M++){let y=u[as(0,M-1)],g=u[Oi(x-1,M+1)],S=ln([g[0]-y[0],g[1]-y[1],g[2]-y[2]]);v||(v=qc(S[1])<.9?[0,1,0]:[1,0,0]);let w=ln(ss(S,v)),_=ss(w,S);v=_,M&&(E+=Ic(u[M][0]-u[M-1][0],u[M][1]-u[M-1][1],u[M][2]-u[M-1][2]));for(let l=0;l<=f;l++){let z=l/f*2*qd,b=Ni(z),k=rs(z),T=u[M][3]*(d>.045?1+.07*rs(3*z+E*1.7)+.05*rs(5*z-E*2.3):1);for(let B=0;B<3;B++){let W=w[B]*b+_[B]*k;n.push(u[M][B]+W*T),o.push(Gc(W*127))}o.push(0),r.push(l/f*2*qd*as(.05,d)*.97,E*.16),a.push(i.row),s.push(u[M][3]),c.push(36+b*d,9.6+E*1.05+i.row*1.3,k*d)}if(M)for(let l=0;l<f;l++){let z=h+(M-1)*(f+1)+l,b=z+f+1,k=[z,z+1,b,b,z+1,b+1];m.push(...k),d>.02&&p.push(...k)}}h+=x*(f+1)}return{position:Float32Array.from(n),normal:Int8Array.from(o),uv:Float32Array.from(r),id:Uint16Array.from(a),girth:Float32Array.from(s),grain:Float32Array.from(c),near:Uint32Array.from(m),far:Uint32Array.from(p)}}function Vd(e,{keep:t,phone:n}){let o=m5(e,t),r=p5(e,n),a=new Oe,s=new Oe,c=(m,p,h,i,d=!1)=>m.setAttribute(p,new ge(h,i,d));c(a,"position",r.position,3),c(a,"normal",r.normal,4,!0),c(a,"uv",r.uv,2),c(a,"_tree_id",r.id,1),c(a,"_girth",r.girth,1),c(a,"color",Uint8Array.from({length:r.girth.length*4},(m,p)=>p%4===3?255:Pc[p%4]*255*Nc(r.position[(p>>2)*3+1])),4,!0),c(a,"_grain",r.grain,3),a.setIndex(new ge(r.near,1)),c(s,"position",o.position,3),c(s,"normal",o.normal,4,!0),c(s,"uv",o.uv,2,!0),c(s,"_tree_id",o.id,1),s.setIndex(new ge(o.index,1));for(let m of[a,s])Pd(m,"crown",o.table),m.computeBoundingBox(),m.computeBoundingSphere();return{wood:a,leaf:s,far:new ge(r.far,1),box:new Qe(new $(...Vt)).union(a.boundingBox).union(s.boundingBox),sprays:o.n}}var{sin:ht,cos:un,PI:ls,min:fs,max:Ui,abs:h5,exp:Vi,hypot:v5}=Math,zr=ls*2,Uc=(e,t,n)=>e+(t-e)*n,Gi=(e,t,n)=>{let o=fs(1,Ui(0,(n-e)/(t-e)));return o*o*(3-2*o)},Vc=e=>e-zr*Math.round(e/zr),$d=0,jd=1,Ii=2,is=8,cs=9,$c=10,Bo=Uo.log.len/2,x5=[[-1.02,.07,.4],[.1,.026,.26],[.92,.04,.34],[-2.12,.05,.36]],Ea={x:-.21,long:.22,wide:.56},Do={x:-.43,a:.98,r:.044,out:.036},g5=(e,t)=>Vi(-(((e-Ea.x)/Ea.long)**4)-(t/Ea.wide)**4);function fn(e,t){t=Vc(t);let n=Ui(0,e),o=fs(Bo-e,Bo+e),r=Ui(0,-un(t)),a=g5(e,t),s=Uo.log.r+.01*n+.055*n*n+.026*r*r-.01*Gi(-.35,-.72,e);for(let[m,p,h]of x5)s+=p*Gi(.2,.76,e)**1.35*Vi(-((Vc(t-m)/h)**2));s+=.011*un(t-.8)*(1-2.1*(e/Bo)**2),s+=(1-a)*(.0048*ht(3*t+1.3+e*2.1)+.0036*ht(5*t-e*3.4)+.0042*ht(11*t+1.8*ht(e*5.1+t)+e*2.3)*(.55+.45*ht(e*6.3+t*3)))-.0065*a;let c=v5((e-Do.x)*.9,Vc(t-Do.a)*Uo.log.r)/.1;return s+=.03*Vi(-c*c),s-.009*Gi(.022,0,o)}var y5=[[-.345,-1.02,.15,.46,.026],[-.455,-1.6,.12,.36,.021],[-.25,-1.62,.095,.34,.019],[-.69,1.05,.034,.52,.017],[-.685,-1.4,.036,.55,.018],[-.515,1.62,.105,.3,.021],[-.35,1.8,.08,.22,.015],[.638,-.42,.078,.5,.024],[.628,-1.35,.082,.4,.021]];function Kd(e,t,n){let o=n?38:8,r=n?64:16;e.id=0,e.net(o,r,(a,s)=>{let c=2*s-1,m=Bo*(n?Math.sign(c)*(1-(1-h5(c))**1.25):c),p=ls-a*zr;e.put(t(m,p,fn(m,p)),m,p,$d)});for(let a of[-1,1])e.id=a<0?0:1,e.net(n?3:1,n?64:16,(s,c)=>{let m=s*zr*a-ls,p=fn(a*Bo,m)*c;e.put(t(a*(Bo+.003*(1-c*c)),m,p),c,m,jd)});{let a=n?16:6,s=fn(Do.x,Do.a)-.04,c=new $(...t(Do.x,Do.a,s)),m=new $(...t(Do.x-.03,Do.a-.1,s+.1)).sub(c).normalize(),p=.04+Do.out;e.id=2,e.turned(c.toArray(),m.toArray(),[[0,.062],[.03,.056],[.046,.05],[.06,.047],[p-.005,Do.r],[p,Do.r-.004]],$d,a,d=>1+.05*ht(3*d+1)+.03*ht(5*d)),e.id=3;let[h,i]=w5(m);e.net(n?2:1,a,(d,f)=>{let u=d*zr,x=(Do.r-.004)*f*(1+.05*ht(3*u+1)+.03*ht(5*u)),v=c.clone().addScaledVector(m,p+.002*(1-f)).addScaledVector(h,un(u)*x).addScaledVector(i,ht(u)*x);e.put(v.toArray(),f,u,jd+.5)})}n&&y5.forEach(([a,s,c,m,p],h)=>{e.id=h;let i=5,d=20,f=v=>1+.13*ht(3*v+h*2.1)+.09*ht(5*v+h)+.05*ht(8*v+h*1.7),u=(v,E)=>{let M=E*f(v),y=Ui(-Bo+.004,fs(Bo-.004,a+c*M*un(v))),g=s+m*M*ht(v),S=p*(1-E**2.4)*(.8+.12*ht(y*61+h)+.12*ht(g*15+y*23))-.004*E**4;return[y,g,S]};e.net(i,d,(v,E)=>{let[M,y,g]=u(-v*zr,E);e.put(t(M,y,fn(M,y)+g),1-E,Jt(h*7.7+v*d),Ii)});let x=Math.round(20+200*c);for(let v=0;v<x;v++){let E=(v+.6*Jt(v+h*31))/x*zr,M=.72+.26*Jt(v*3.1+h),[y,g,S]=u(E,M),w=fn(y,g)+S,_=.013+.014*Jt(v*5.3+h*3),l=.0034+.0022*Jt(v*9.1),z=new $(...t(y,g,w-.002)),b=new $(...t(y,g,w+.01)).sub(z).normalize(),k=new $(...t(y+.012*un(E),g+.05*ht(E),w)).sub(z).normalize(),T=b.clone().cross(k).normalize(),B=z.clone().addScaledVector(k,_*.78).addScaledVector(b,_*.55);B.y-=_*.3;let W=e.count;e.put(z.clone().addScaledVector(T,l).toArray(),.3,Jt(v),Ii+.5),e.put(z.clone().addScaledVector(T,-l).toArray(),.3,Jt(v),Ii+.5),e.put(B.toArray(),.95,Jt(v),Ii+.5),e.index.push(W,W+1,W+2)}})}var w5=e=>{let t=new $(0,0,1).addScaledVector(e,-e.z).normalize();return[t,new $().crossVectors(e,t)]};function Xd(e,t,n){for(let r=0;r<7;r++){let a=-.55+2.7*(r/6)+.2*(Jt(r)-.5),s=.13+.08*Jt(r*3+1),c=.15+.07*Jt(r*5+2),m=[un(a),ht(a)],p=10,h=d=>{let f=t[0]+m[0]*s*d,u=t[1]+m[1]*s*d;return new $(f,n(t[0],t[1])-.01+c*(1.62*d-1.02*d*d),u)};e.id=r;let i=new $(-m[1],0,m[0]);for(let d of[-1,1])for(let f=1;f<=p;f++){let u=.1+.88*f/p,x=h(u),v=h(fs(1,u+.085)).sub(x),E=.056*ht(ls*fs(1,.18+.82*u))**.7+.004,M=e.count,y=x.clone().addScaledVector(i,d*E).addScaledVector(v,.9);y.y-=E*.3;let g=.5+.5*Jt(f+r*11);e.put(x.toArray(),u,g*.55,cs),e.put(x.clone().add(v).toArray(),u,g*.7,cs),e.put(y.toArray(),u,g,cs),d<0?e.index.push(M,M+1,M+2):e.index.push(M+1,M,M+2)}}}function Yd(e,t,n){t.forEach(([o,r,a,s,c,m],p)=>{for(let h=0;h<m;h++){let i=w=>Jt(p*17.3+h*5.9+w),d=o+.05*(i(1)-.5),f=r+.05*(i(2)-.5),u=Math.atan2(s,a)+2.3*(i(3)-.5),x=c*1.3*(.5+.62*i(4)),v=x*(.22+.55*i(5)),E=.0044+.0034*i(6),M=u+1.57+.8*(i(7)-.5),y=n(d,f)-.008,g=e.count,S=(w,_,l,z)=>e.put([d+un(u)*v*w+un(M)*E*l*z,y+x*_,f+ht(u)*v*w+ht(M)*E*l*z],_,i(8),$c);e.id=p+h;for(let[w,_,l]of[[0,0,1],[.19,.5,1.05],[.62,.84,.72]])for(let z of[-1,1])S(w,_,l,z);S(1,1-.12*i(9),0,1),e.index.push(g,g+1,g+2,g+1,g+3,g+2,g+2,g+3,g+4,g+3,g+5,g+4,g+4,g+5,g+6)}})}function Zd(e,t,n){let o=new $(-ht(t.rod.az),0,un(t.rod.az)),r=n?8:4;t.rests.forEach((a,s)=>{let c=new $(a.f,a.g+a.h,a.r),m=s?[-.055,.035]:[-.02,.03],p=a.h+.1,h=s?1:1.25,i=n?s?9:5:2,d=Array.from({length:i+1},(u,x)=>{let v=x/i,E=1-v,M=ht(ls*v)*p*.03;return[c.x+m[0]*E+M*ht(v*6+s*2),c.y-.01-p*E,c.z+m[1]*E+M*un(v*5+s)]}),f=u=>1+(n?.16*Vi(-(((u-.46)/.05)**2))+.22*Gi(.86,1,u):0);e.id=10+s,e.cord(d,u=>Uc(.0148,.0112,u)*f(u),is,r);for(let[u,x,v]of[[-1,s?.105:.058,1],[1,s?.072:.074,1.12]]){let E=[[0,-.024],[.011,-.014],[.0205,.004],[.026,.4*x],[.03+.012*x*8,x]].map(([g,S])=>{let w=c.clone().addScaledVector(o,u*g*v*h);return w.y+=S,w.toArray()});e.id=12+s*2+(u>0?1:0),e.cord(n?E:[E[0],E[2],E[4]],g=>Uc(.0104,.0064,g),is,r);let M=new $(...E[4]),y=M.clone().sub(new $(...E[3])).normalize();n&&e.turned(M.toArray(),y.toArray(),[[-5e-4,.0066],[.0012,.005],[.0016,1e-4]],is+.5,r)}if(s&&n){let x=new $(...d[5]);e.id=17,e.cord([x.toArray(),[x.x-.012,x.y+.013,x.z-.016],[x.x-.02,x.y+.03,x.z-.025]],v=>Uc(.0075,.005,v),is,6),e.turned([x.x-.02,x.y+.03,x.z-.025],[-.3,.85,-.4],[[-5e-4,.0052],[.001,.004],[.0013,1e-4]],is+.5,6)}})}var Qd=`

float cwCut(float edge, float x, float px, float grain) { float w = .025 + px * grain; return smoothstep(edge - w, edge + w, x); }

float cwBark(vec2 q) {
  float broad = abs(cwNoise(q * vec2(5.2, 33.) + 9.) - .5) * 2., fine = abs(cwNoise(q * vec2(15., 71.) + 31.) - .5) * 2.;
  return .70 * smoothstep(.03, .40, broad) + .30 * smoothstep(0., .40, fine); }
vec3 cwOak(vec2 q, vec2 sun, float px, float near) {
  float slow = cwNoise(q * vec2(3.1, 5.) + 3.), dab = cwNoise(q * vec2(9., 54.) + 17.); vec2 w = q + vec2(0., .022 * (slow - .5));

  float torn = cwNoise(q * vec2(46., 260.) + 7.) - .5, chip = cwNoise(q * vec2(120., 640.)) - .5; w += near * vec2(.010 * torn, .0022 * chip);
  float h = cwBark(w), soft = 4. * px, rise = h - cwBark(w + sun * .0080), hn = h + (.26 * torn + .10 * chip) * near;
  float cleft = mix(1. - smoothstep(.12 - soft, .56 + soft, h), 1. - .30 * cwCut(.24, hn, px, 60.) - .70 * cwCut(.40, hn, px, 60.), near);
  float back = mix(smoothstep(.50, .96, h), .45 * cwCut(.66, hn, px, 60.) + .55 * cwCut(.90, hn, px, 60.), near); rise = mix(rise, .42 * cwCut(.16, rise + .22 * torn, px, 90.) - .34 * cwCut(.16, -rise + .22 * torn, px, 90.), near);
  dab = mix(dab, cwCut(.56, dab + .30 * torn, px, 60.), near);
  vec3 c = mix(vec3(.150, .098, .068), vec3(.268, .192, .130), back); c *= mix(vec3(.88, .95, 1.10), vec3(1.10, 1.02, .90), smoothstep(.25, .75, slow)) * (.86 + .28 * dab);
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

      float rub = 1. - smoothstep(.12, 1.25, pow(dx * dx + da * da, 1.5) + .75 * (ragged - .5) + .35 * (cwBark(q) - .8)), grain = cwNoise(q * vec2(4., 88.) + vec2(0., near * .5 * cwNoise(q * vec2(14., 9.)))); { float hair = cwNoise(q * vec2(7., 420.)); grain = mix(grain, .16 + .34 * cwCut(.40, grain, px, 90.) + .30 * cwCut(.62, grain, px, 90.) - .30 * cwCut(.72, hair, px, 420.), near); rub = mix(rub, cwCut(.45, rub + .5 * (cwNoise(q * vec2(30., 240.)) - .5), px, 60.), near); } vec3 wood = mix(vec3(.330, .208, .116), vec3(.560, .395, .228), .25 + mix(.45, .62, near) * grain + .35 * smoothstep(.55, 1., n.y)); c = mix(c, wood, rub * .86);

      float beside = min(abs(x + .100), abs(x - .522)); c *= 1. - .34 * (1. - smoothstep(0., .030, beside)) * smoothstep(-.75, -.35, n.y);
      c *= 1. - .35 * smoothstep(${(Bo-.012).toFixed(3)}, ${Bo.toFixed(3)}, abs(x));
    }
  } else if (kind < 1.5) {
    bool stub = part > .25; float R = stub ? .034 : .262, rr = m.x, a = m.y; vec2 w = rr * R * vec2(sin(a), cos(a)), q = w - vec2(.10, .07) * R * (1. - rr); float r = length(q) / R, t = atan(q.y, q.x), many = stub ? 5. : 15.;
    float wave = r + .020 * sin(3. * t + 1.) * r + .030 * (cwNoise(w * 13. / R * .262) - .5), turns = wave * many + .7 * cwNoise(vec2(wave * 9., 1.));
    c = mix(vec3(.390, .232, .112), vec3(.660, .480, .280), smoothstep(.08, .84, r)); float line = .5 + .5 * sin(6.2832 * turns), wt = fwidth(turns);
    float drawn = cwCut(.66 + .22 * (cwNoise(vec2(t * 5., floor(turns) * 3.)) - .5), line, wt, 2.2); c *= 1. - .27 * mix(line * line, drawn, near) * (1. - smoothstep(.30, .95, wt));
    c *= 1. - .13 * near * cwCut(.70, cwNoise(vec2(t * 34. + 3., r * 5.)), px / max(r * R, .01), 34.);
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
`;var{sin:sr,cos:jc,tan:b5,max:Yc,min:Kc,abs:Xc,hypot:S5,atan2:M5}=Math,E5=(e,t,n)=>{let o=Kc(1,Yc(0,(n-e)/(t-e)));return o*o*(3-2*o)},to={from:-.103,wide:.62,down:.255,turn:1.42,half:2.07},Jd=(e,t)=>{let n=0;for(let o of[-.034,0,.034])for(let r of[-.15,0,.15])n=Yc(n,fn(e+o,t+r)-.1*Xc(o)-.012*Xc(r));return n};function Zc(e,t,n){let o=(n-.5)*2*to.half+.03*jc(t*9),r=Xc(o),a=Math.sign(o),s=to.from+to.wide*t+.012*sr(n*5.2+t*3)*(1-.4*t),c=Kc(t,1-t)<.004||Kc(n,1-n)<.004?-.0055:0,m=t*6.2832,p=a>0?1.1:3.4,h=E5(.75,1.95,r),i=(.0022+.0165*h)*(.62*sr(m*3.35+p+.7*sr(m*1.3+p))+.38*sr(m*6.2+p*2+1.1*n)),d=.0046*sr(m*1.6+o*2.1)*sr(m*.9-o*1.7+1),f=.0105+.0125*h+i+d+c,u,x;if(r<=to.turn){let v=Jd(s,o)+f;u=v*sr(o),x=v*jc(o)}else{let v=Jd(s,a*to.turn),E=(r-to.turn)*to.down;u=a*v*sr(to.turn)+a*f*(1+.5*h)+a*.05*E*E,x=v*jc(to.turn)-E;let M=M5(u,x),y=fn(s,M)+.005+Yc(0,f*.5),g=S5(u,x);g<y&&(u*=y/g,x>0&&(x*=y/g))}return Ge(u,x+e.axisY+s*b5(e.pitch),s)}var{sin:uo,cos:jo}=Math,us=-.23,em=11102266,kr=13933150,_5=6109732,Bn=14265176,z5=7027234;function tm(e,t,n,o){let r=t.yaw+.27,a=t.f+.012,s=t.r-.095,c=n(a,s),m=(u,x,v)=>{let E=u*jo(r)-v*uo(r),M=u*uo(r)+v*jo(r);return Ge(a+E,c+x+E*Math.tan(t.tiltF)+M*Math.tan(t.tiltR),s+M)},p=(u,x)=>{let v=e.mark().vertex;x();for(let E=v;E<e.mark().vertex;E++)o[E]=[-1,u]},h=0;function i(u,x,v,E,M,y,g,{tilt:S=0,coat:w=null,far:_=!0}={}){let l=[],z=[E,M,y],b=z.indexOf(Math.max(E,M,y));w===null&&h++;for(let k of[-.5,.5])for(let T of[-.5,.5])for(let B of[-.5,.5])l.push(m(u+k*E*jo(S)-T*M*uo(S),x+T*M*jo(S)+k*E*uo(S),v+B*y));for(let[k,T,B,W,D]of[[0,1,2,3,.86],[6,7,4,5,1],[0,2,4,6,.9],[1,5,3,7,1.03],[2,3,6,7,1.12],[4,5,0,1,.66]])e.face(...[k,T,B,W].map(H=>{let R=e.point(l[H],g,D),A=[H&4?.5:-.5,H&2?.5:-.5,H&1?.5:-.5].map((L,C)=>L*z[C]);return o[R]=w===null?[A[b]-20-h*.37%5,A[0]+A[1]+A[2]-A[b]+h*.119]:[-1,w],R}),_)}let d=(u,x)=>[.176-uo(us)*u+jo(us)*x,.216+jo(us)*u+uo(us)*x],f=(u,x,v,E,M,y,g,S)=>i(...d(u,x),v,M,E,y,g,{tilt:us,...S});i(0,.012,0,.3,.02,.508,_5),i(0,.15,0,.284,.01,.49,8015665);for(let u of[-1,1]){for(let x=0;x<2;x++)i(.151*u,.054+x*.1075,0,.02,.1055,.506,[10247989,em][x]);i(0,.1075,.256*u,.29,.213,.02,10641976),i(.151*u,.2195,0,.027,.011,.536,kr),i(0,.2195,.2565*u,.276,.011,.024,kr);for(let x of[-1,1])for(let v=0;v<6;v++){let E=.0205+v*.0352;v%2?i(.1555*x,E,.2565*u,.0125,.0335,.0205,8145963,{far:!1}):i(.151*x,E,.261*u,.0208,.0335,.0125,8868911,{far:!1})}for(let x of[-1,1])p(2,()=>{i(.147*x,.0195,.2675*u,.034,.037,.003,Bn,{coat:2,far:!1}),i(.1625*x,.0195,.252*u,.003,.037,.034,Bn,{coat:2,far:!1})});i(.1625,.196,.165*u,.003,.036,.052,Bn,{coat:2,far:!1}),p(2,()=>e.tube(m(.1665,.2205,.165*u-.028),m(.1665,.2205,.165*u+.028),.0062,.0062,Bn,8))}f(.15,0,0,.262,.014,.492,em);for(let u of[-1,1]){f(.15,0,.2555*u,.3,.03,.025,kr);for(let x of[.014,.286])f(x,.0165,.2505*u,.034,.003,.039,Bn,{coat:2,far:!1})}f(.0115,0,0,.023,.03,.488,kr),f(.2885,0,0,.023,.03,.488,kr),p(3,()=>e.grid(12,6,(u,x)=>{let v=-u*fo,E=(x-.5)*.172,M=.0105+.03*uo(Math.PI*x)**.55,y=.0062+.003*uo(Math.PI*x)**2,[g,S]=d(.158+1.5*y*jo(v),M+y*uo(v));e.point(m(g,S,E),z5,.92+.22*uo(v))}));for(let u of[-1,1])f(.158,.01,.086*u,.03,.006,.024,Bn,{coat:2,far:!1});i(-.163,.186,0,.004,.046,.04,Bn,{coat:2}),p(2,()=>{e.tube(m(-.166,.176,0),m(-.173,.176,0),.0072,.006,Bn,8)}),f(.3,-.006,0,.026,.004,.034,Bn,{coat:2,far:!1}),i(-.012,.186,.018,.276,.062,.01,kr),i(-.02,.18,.136,.01,.05,.226,kr);for(let[u,x,v,E]of[[-.058,-.158,6261384,12946e3],[.058,-.09,11030586,12946e3]]){let M=e.mark().vertex;e.grid(9,14,(y,g,S,w)=>{let[_,l]=[[1e-4,.156],[.054,.156],[.055,.164],[.047,.1652],[.044,.214],[.047,.2428],[.055,.244],[.054,.253],[.011,.254],[1e-4,.25]][w],z=-y*fo;e.point(m(u+_*jo(z),l,x+_*uo(z)),w===3||w===4||w===5?v:w===9?3810327:E,.94+.1*jo(z))}),e.tube(m(u+.046,.18,x),m(u+.066,.16,x+.012),.0012,.0012,15326392,4,!1)}[[-.085,12863791],[-.05,14721087],[.062,12863791]].forEach(([u,x],v)=>{let E=v===2?.03:.034,M=v===2?1.12:.92,y=[[.004,0,9398850],[.0045,.05,9398850],[.0062,.0525,16181448],[.013,.062,16181448],[.0215,.08,16181448],[.0238,.0992,16181448],[.0238,.0998,x],[.0205,.12,x],[.011,.134,x],[.0036,.138,5913128],[.003,.172,5913128],[1e-4,.173,5913128]],g=e.mark().vertex;e.grid(y.length-1,10,(S,w,_,l)=>{let[z,b,k]=y[l],T=-S*fo;e.point(m(u+M*z*jo(T),.158+.0238*M+M*z*uo(T),E+M*b+.012),k,.96+.06*uo(T))});for(let S=g;S<e.mark().vertex;S++)o[S]=[-1,3]}),f(.17,-.009,.02,.105,.0035,.26,13217400,{coat:0,far:!1}),[[-.08,.185,11550764,15852221],[-.032,.15,4147765,14197322],[.02,.192,14260794,8079918],[.07,.152,4160902,15852221],[.118,.188,7155776,14271386]].forEach(([u,x,v,E],M)=>{let y=(g,S,w)=>{let[_,l]=d(x+g,-.0112-S);return m(_,l,u+w)};e.tube(y(-.017,.004,0),y(.016,.006,.002),.0032,.006,v,5,!1);for(let g=0;g<5;g++){let S=-.9+g*.45,w=e.point(y(.01,.004,0),E,.82);e.point(y(.012-.036*jo(S),.013+.005*(g%2),.038*uo(S)),E,1.12),e.point(y(.002,.006,.012*(g<2?-1:1)),E,.95),e.face(w,w+1,w+2,void 0,!1)}})}var k5=`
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
`,rt={f:-1.21,r:-.865,halfF:.568,halfR:.824},T5={hat:[-1.435,-.37,.215],mug:[-.94,-.3,.075],kettle:[-1.405,-.89,.135],book:[-1.065,-.625,.105]},A5=[[-1.72,-.63,-1.22,-.6,.019,.034],[-1.2,-.12,-.72,-.52,.018,.036],[-1.66,-1.3,-1.46,-1.66,.02,.038],[-1.62,-.1,-1.17,-.33,.013,.032],[-.8,-.62,-.68,-1.02,.014,.03],[-1.7,-.8,-1.6,-1.22,.012,.034]],Qc=.235,Tr=.0135;function nm(e,t,n,o){let r=ea({lod:!0}),{sin:a,cos:s,hypot:c,min:m,max:p,exp:h,PI:i}=Math,d=[],f=(te,G,F,P)=>{let q=r.grid(te,G,F,P);return d.push([q,te,G]),q},u=(te,G)=>t(e.x+te,e.z+G),{hat:x,mug:v,kettle:E,book:M}=T5,y=(te,G,F)=>{let P=m(1,p(0,(F-te)/(G-te)));return P*P*(3-2*P)},g=[n.kit.f+.012,n.kit.r-.095],S=n.kit.yaw+.27,w=(te,G)=>{let F=0;for(let[de,pe,K]of[x,v,E,M])F=p(F,1-y(K,K+.1,c(te-de,G-pe)));let P=te-g[0],q=G-g[1],j=P*s(S)+q*a(S),ce=q*s(S)-P*a(S);return p(F,1-y(0,.09,c(p(0,Math.abs(j)-.165),p(0,Math.abs(ce)-.27))))},_=(te,G)=>{let F=1-w(te,G),P=m(rt.halfF-Math.abs(te-rt.f),rt.halfR-Math.abs(G-rt.r)),q=.0205+.0022*a(11*te+7*G)+.0016*a(17*G-9*te);for(let[j,ce,de,pe,K,ie]of A5){let ue=de-j,ye=pe-ce,ve=c(ue,ye),Te=((te-j)*ue+(G-ce)*ye)/(ve*ve),Me=((te-j)*ye-(G-ce)*ue)/ve+.018*a(Te*5+j*9);Te>-.15&&Te<1.15&&(q+=F*K*h(-Me*Me/(ie*ie*(Me>0?.6:1.5)))*a(i*m(1,p(0,(Te+.15)/1.3)))**.8)}return u(te,G)+q-.0095*(1-y(0,.055,P))};function l(te,G){let F=rt.f+rt.halfF*(2*G-1)+.03*(2*te-1)+.014*a(te*13+G*4),P=rt.r+rt.halfR*(2*te-1)-.03*(2*G-1)+.012*a(17*G+te*3),q=0,j=(Qc-2*rt.halfF*(1-G)-2*rt.halfR*(1-te))/Math.SQRT2;if(j>0){let ce=m(i,j/Tr),de=Tr*a(ce)-p(0,j-i*Tr),pe=j-de;q=Tr*(1-s(ce))+.006*y(i*Tr,.11,j),F-=pe/Math.SQRT2,P-=pe/Math.SQRT2}return Ge(F,_(F,P)+q,P)}let z=[],b=(te,G)=>{let F=r.mark().vertex;G();for(let P=F;P<r.mark().vertex;P++)z[P]=[-1,te]};r.grid(28,40,(te,G)=>{z[r.point(l(te,G),16048049,.97+.03*a(9*te+G*7))]=[te,G]});for(let te of[0,1])for(let G=0;G<49;G++){let F=(G+.5)/49,P=.026+.007*a(G*17);r.grid(2,1,(q,j)=>{let ce=l(F+(q-.5)*.0085*(1-.45*j)+.004*a(G*5)*j,te+(2*te-1)*P*j);ce.y-=.007*j,r.point(ce,G%3?14796439:12878945,1-.23*j)})}let k=[0,.012],T=[0,.007];for(let te=1;te<30;te++)k.push(.012+.976*te/30);k.push(.988,1);for(let te=1;te<28;te++)T.push(.007+.986*te/28);T.push(.993,1),r.grid(T.length-1,k.length-1,(te,G,F,P)=>{let q=Zc(n.log,k[F],T[P]);z[r.point(q,16777215,1)]=[k[F]-3,T[P]]});for(let te of[0,1])for(let G=0;G<31;G++){let F=Zc(n.log,.012+.976*(G+.5)/31,te),P=te?1:-1;r.grid(1,2,(q,j)=>{let ce=F.clone(),de=q*fo;ce.x+=P*(.003+.006*j*a(G*7))+.0062*(1-.25*j)*s(de),ce.y+=.004-j*(.05+.008*a(G*5)),ce.z+=.0072*(1-.25*j)*a(de)+.008*a(G*3)*j,r.point(ce,G%4?15521448:6263440,1.04-.2*j)})}let[B,W]=x,D=_(B,W),H=(u(B+.18,W)-u(B-.18,W))/.36,R=(u(B,W+.18)-u(B,W-.18))/.36;function A(te,G,F){let P=G*s(te),q=G*1.065*a(te);return Ge(B+P,D+F+P*H+q*R,W+q)}f(16,40,(te,G,F,P)=>{let q=fo*te,j=.233*G*(1+.029*a(3*q)+.016*s(5*q)),ce=.01+G*G*(.022+.019*a(2*q+.6)+.017*a(q*3));r.point(A(q,j,ce),P===16?13080658:15779444,(P%2?.92:1)*(.88+.06*a(11*q)+.13*G)*(1-.24*y(.8,.52,G)*y(.44,.52,G))),z[r.mark().vertex-1]=[.233*G-9,1.2*te]});let L=[[.119,.01],[.12,.028],[.116,.062],[.116,.062],[.113,.09],[.106,.119],[.096,.138],[.073,.148],[.048,.145],[.022,.133],[0,.129]],C=0;f(L.length-1,36,(te,G,F,P)=>{let[q,j]=L[P],ce=-fo*te;!F&&P&&(C+=c(q-L[P-1][0],j-L[P-1][1]));let de=r.point(A(ce,q*(1+.027*a(3*ce)),j+.003*s(2*ce)),P===1||P===2?9913399:15251816,.89+.085*a(ce*19)+.08*s(ce*5)+.1*G);P>2&&(z[de]=[C-8.7,1.2*te])});for(let te of[-1,1])r.grid(7,2,(G,F)=>{let P=2.53+te*F*.42;r.point(A(P,.117+.021*(G-.5)+.062*F,.061-.017*F+.009*a(5*F)),11227201,.9+.17*a(F*4))});let[N,V]=v,U=_(N,V)-.002,Q=[[1e-4,.001],[.046,0],[.0525,.005],[.0565,.03],[.06,.106],[.0625,.11],[.0625,.114],[.0605,.1165],[.0575,.1155],[.056,.11],[.0545,.093],[.052,.091],[1e-4,.091]];b(1,()=>{f(Q.length-1,28,(te,G,F,P)=>{let[q,j]=Q[P],ce=-fo*te;r.point(Ge(N+q*s(ce),U+j,V+q*a(ce)),P>=11?9061660:P>=5&&P<=8?3431268:16773072,P<9?.96+.08*s(ce)+.04*a(ce):P<11?.7:.78+.16*s(ce))}),f(12,8,(te,G)=>{let F=G*3.5-.18,P=-te*fo,q=.034+.0075*s(P);r.point(Ge(N+.0075*1.45*a(P),U+.058+q*s(F),V+.054+q*a(F)),16771013,.94+.08*s(P))})}),L5(r,M,_,z),P1(r,n,z),tm(r,n.kit,_,z),b(1,()=>D5(r,f,E[0],_(E[0],E[1])-.002,E[1]));let X=r.finish("Tea on the fishing bank"),J=X.geometry.attributes.normal,re=new $,ae=new $;for(let[te,G,F]of d)for(let P=0;P<=G;P++){let q=te+P*(F+1),j=q+F;re.fromBufferAttribute(J,q).add(ae.fromBufferAttribute(J,j)).normalize(),J.setXYZ(q,re.x,re.y,re.z),J.setXYZ(j,re.x,re.y,re.z)}X.position.set(e.x,0,e.z),X.castShadow=!0;let ne=new Float32Array(X.geometry.attributes.position.count*2).fill(-1);z.forEach((te,G)=>ne.set(te,2*G)),X.geometry.setAttribute("blanket",new ge(ne,2));let Z=X.material;o(Z);let oe=Z.onBeforeCompile,se=Z.customProgramCacheKey.bind(Z),ee=(te,G,F)=>`near_=max(near_,1.-smoothstep(0.,${F.toFixed(3)},length(vBankAt-vec2(${te[0].toFixed(3)},${te[1].toFixed(3)}))-${G.toFixed(3)}));`;return Z.onBeforeCompile=(te,G)=>{oe.call(Z,te,G),te.vertexShader=`attribute vec2 blanket; varying vec2 vBlanket, vBankAt; varying vec3 vBankN, vBankEye;
`+te.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vBlanket=blanket; vBankAt=position.xz; vBankN=normal; vBankEye=cameraPosition-(modelMatrix*vec4(position,1.)).xyz;`),te.fragmentShader=`varying vec2 vBlanket, vBankAt; varying vec3 vBankN, vBankEye;
`+k5+R5+te.fragmentShader.replace("#include <color_fragment>",`
      #include <color_fragment>
      vec2 thread=vBlanket*vec2(8.,5.5);
      float blur=max(.016,length(fwidth(thread))*.37);
      if(vBlanket.x>=0.){
        vec2 k=abs(fract(thread)-.5), in_=min(vBlanket,1.-vBlanket)*vec2(${(2*rt.halfR).toFixed(3)},${(2*rt.halfF).toFixed(3)});
        vec2 band=1.-smoothstep(.155-blur,.155+blur,k);
        vec2 pin=1.-smoothstep(.014,.014+blur,abs(k-.253));
        vec3 dye=vec3(.85,.324,.248);
        vec3 weave=mix(vec3(1.),dye,.87*band.x)*mix(vec3(1.),dye,.87*band.y);
        weave*=1.-.43*max(pin.x,pin.y);
        diffuseColor.rgb*=mix(weave,vec3(.85,.60,.54),smoothstep(.09,.42,blur));

        vec2 from_=vec2(1.-vBlanket.y,1.-vBlanket.x)*vec2(${(2*rt.halfF).toFixed(3)},${(2*rt.halfR).toFixed(3)}); float crease=${Qc.toFixed(3)}-from_.x-from_.y;
        float lining=smoothstep(${(Tr*1.6*Math.SQRT2).toFixed(4)},${(Tr*2.1*Math.SQRT2).toFixed(4)},crease);
        diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.80,.52,.33)*(.94+.10*slub(vBlanket*vec2(30.,21.))),lining*.86);
        diffuseColor.rgb*=1.-.50*step(crease,0.)*(1.-smoothstep(0.,.045,max(0.,max(from_.x,from_.y)-${(Qc-.012).toFixed(3)})));
        diffuseColor.rgb*=yarn(vBlanket*vec2(1.14,1.65),260.,.16);

        float hem=min(in_.x,in_.y), px=max(length(fwidth(vBlanket*vec2(1.65,1.14))),.0004);
        diffuseColor.rgb*=1.-.22*(1.-smoothstep(.0,.0012+px,abs(hem-.021)))*(1.-smoothstep(.002,.008,px)); diffuseColor.rgb*=mix(1.07,1.,smoothstep(.018,.021+px,hem));

        float near_=0.; ${ee(x,.205,.085)} ${ee(v,.05,.05)} ${ee(E,.1,.085)}
        { vec2 q=vBankAt-vec2(${g.map(F=>F.toFixed(3)).join(",")}); q=vec2((${s(S).toFixed(4)})*q.x+(${a(S).toFixed(4)})*q.y,(${s(S).toFixed(4)})*q.y-(${a(S).toFixed(4)})*q.x); near_=max(near_,1.-smoothstep(0.,.085,length(max(abs(q)-vec2(.158,.262),0.)))); }
        { vec2 q=vBankAt-vec2(${M[0].toFixed(3)},${M[1].toFixed(3)}); q=vec2((${s(_a).toFixed(4)})*q.x+(${a(_a).toFixed(4)})*q.y,(${s(_a).toFixed(4)})*q.y-(${a(_a).toFixed(4)})*q.x); near_=max(near_,.8*(1.-smoothstep(0.,.030,length(max(abs(q)-vec2(.075,.100),0.))))); }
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
      }`)},Z.customProgramCacheKey=()=>se()+"-blanket",X}var om=(2*to.half-2*to.turn)*to.down+2*to.turn*.262,R5=`

float cut(float edge,float x,float px,float grain){ float w=.022+px*grain; return smoothstep(edge-w,edge+w,x); }

vec3 boxWood(vec3 base,vec2 m,float px){
  float broad=slub(vec2(m.x*5.,m.y*46.)), dab=slub(vec2(m.x*13.+7.,m.y*105.)), hair=slub(vec2(m.x*24.+3.,m.y*420.))*(1.-smoothstep(.0008,.0030,px));

  float near_=1.-smoothstep(.0014,.0045,px); hair*=1.-near_*.4;
  float b_=.52*(cut(-.10,broad+.30*hair,px,90.)+cut(.10,broad+.30*hair,px,90.)-1.)*.62, d_=.30*(cut(.10,dab+.25*hair,px,210.)-.35)*.8;
  vec3 c=base*(1.+mix(.52*broad+.30*dab,b_+d_,near_)+.26*hair); broad=mix(broad,.30*cut(.10,broad+.30*hair,px,90.),near_); return mix(c,c*vec3(1.20,1.06,.80),smoothstep(0.,.38,broad)*.8); }

vec3 throwWool(vec2 at,vec3 n,vec3 eye){
  vec2 m=at*vec2(${to.wide.toFixed(2)},${om.toFixed(3)}), px=max(fwidth(m),vec2(.0003)); float end=min(m.y,${om.toFixed(3)}-m.y)+.0022*slub(vec2(m.x*60.,3.)), side_=min(m.x,${to.wide.toFixed(2)}-m.x);
  float e=px.y+.0012, s=px.x+.0012;
  float wash=clamp(.5+.9*slub(vec2(m.x*23.,m.y*4.))+.7*slub(vec2(m.x*5.,m.y*31.)+9.),0.,1.), pw=max(px.x,px.y), nearW=1.-smoothstep(.0014,.0045,pw);

  { float w_=wash+.34*slub(m*vec2(190.,30.))+.30*slub(m*vec2(30.,190.)+5.); wash=mix(wash,.14+.36*cut(.36,w_,pw,60.)+.36*cut(.68,w_,pw,60.),nearW); }
  vec3 teal=mix(vec3(.055,.196,.222),vec3(.108,.300,.318),wash), cream=vec3(.86,.72,.46), ochre=vec3(.72,.36,.078), c=teal;
  c=mix(c,cream,smoothstep(.0215-s,.0215+s,side_)*(1.-smoothstep(.0365-s,.0365+s,side_)));
  c=mix(c,cream,max(smoothstep(.050-e,.050+e,end)*(1.-smoothstep(.074-e,.074+e,end)),smoothstep(.083-e,.083+e,end)*(1.-smoothstep(.089-e,.089+e,end))));
  c=mix(c,ochre,smoothstep(.104-e,.104+e,end)*(1.-smoothstep(.129-e,.129+e,end)));
  c*=yarn(m,190.,.26); if(dot(n,eye)<0.)n=-n; float turned=1.-max(0.,dot(n,eye));
  c*=mix(vec3(.60,.70,.86),vec3(1.12,1.06,.98),smoothstep(-.45,.85,n.y+.35*n.x))*(1.+.46*n.z); return c+vec3(.060,.082,.076)*turned*turned; }

vec3 bankGloss(vec3 c,vec3 n,vec3 eye,float kind){
  if(dot(n,eye)<0.)n=-n; float h=max(0.,dot(n,normalize(eye+vec3(.840,.242,.485)))), edge=pow(1.-max(0.,dot(n,eye)),3.), up=.5+.5*n.y;
  if(kind<1.5)return c*mix(vec3(.74,.78,.90),vec3(1.05,1.02,.97),smoothstep(.12,.85,up+.25*n.x))+vec3(1.,.93,.78)*(.17*smoothstep(.966,.971,h)+.30*smoothstep(.988,.991,h))-c*vec3(.20,.15,.07)*(1.-smoothstep(.40,.43,up+.42*dot(n,vec3(.840,.0,.485))))+vec3(.10,.15,.18)*edge;
  if(kind<2.5)return c*mix(vec3(.42,.34,.30),vec3(1.34,1.26,1.08),smoothstep(.25,.95,up+.30*n.x))+vec3(1.,.82,.48)*.75*smoothstep(.90,.985,h);
  return c*mix(.74,1.06,up)+vec3(.95,.72,.50)*.20*smoothstep(.86,.985,h); }
`,_a=.62;function L5(e,[t,n],o,r){let{sin:a,cos:s}=Math,c=s(_a),m=a(_a),p=(d,f,u)=>{let x=t+d*c-u*m,v=n+d*m+u*c;return Ge(x,o(t,n)+f,v)},h=(d,f)=>{let u=Math.abs(d);return[.08*d*(1-.03*u),f+.034*(1-u**1.7)-.004*u]},i=e.mark().vertex;e.grid(1,12,(d,f)=>{let[u,x]=h(2*d-1,.01);e.point(p(u,x,(f-.5)*.205),Math.abs(d-.5)<.07?5200950:6714431,.98+.1*(1-Math.abs(2*d-1)))});for(let d of[-1,1])e.grid(1,12,(f,u)=>{let[x,v]=h(d*(2*f-1),.01-.0032*u);e.point(p(x,v,d*.1025),5003312,.85)}),e.grid(1,12,(f,u)=>{let[x,v]=h(.94*d*(2*f-1),.0068-.0062*u);e.point(p(x,Math.max(8e-4,v-.012*u*(1-(2*f-1)**2)),d*.0985),15917757,1-.22*u)}),e.grid(1,1,(f,u)=>{let x=d*(.36+.3*f),[v,E]=h(x,.0106);e.point(p(v,E,d*(u-.5)*.12),14267754,1)});for(let d=i;d<e.mark().vertex;d++)r[d]=[-1,0];e.grid(5,1,(d,f)=>e.point(p(.01+(d-.5)*.007+.02*f*f,.014*(1-f)+.002,.1+.055*f),11026479,1.05-.2*f))}function D5(e,t,n,o,r){let{sin:a,cos:s}=Math,c=15785138,m=3693920,p=7619623,h=[[1e-4,.002,m],[.09,0,m],[.112,.006,m],[.117,.011,m],[.1185,.0125,c],[.133,.04,c],[.139,.074,c],[.139,.107,c],[.1345,.142,c],[.124,.172,c],[.108,.191,c],[.099,.1965,c],[.1025,.2,m],[.1035,.205,m],[.1005,.21,m],[.0985,.2112,c],[.062,.229,c],[.03,.2345,c],[0,.235,c]];t(h.length-1,32,(i,d,f,u)=>{let[x,v,E]=h[u],M=-i*fo;e.point(Ge(n+x*s(M),o+v,r+x*a(M)),E,.97+.06*s(M)+.03*a(2*M))}),e.tube(Ge(n,o+.228,r),Ge(n,o+.256,r),.015,.019,p),e.blob(n,o+.261,r,.035,.015,.035,p),t(12,12,(i,d)=>{let f=i*fo,u=.052-.032*d+.006*d**12;e.point(Ge(n-.091-.144*d+.69*u*a(f),o+.073+.13*d-.021*a(fo*d)+.73*u*a(f),r+u*s(f)),d>.95?m:c,.98+.04*a(f))}),e.tube(Ge(n-.235,o+.203,r),Ge(n-.237,o+.205,r),.019,.019,3944484),t(28,8,(i,d)=>{let f=Math.PI*d,u=-fo*i,x=d>.33&&d<.67,v=x?.0155:.0055;e.point(Ge(n+s(u)*v,o+.15+(.209+v*a(u))*a(f),r+(.132+v*a(u))*s(f)),x?p:m,.95+.12*a(u))});for(let i of[-1,1])e.tube(Ge(n,o+.15,r+i*.131),Ge(n,o+.15,r+i*.143),.0115,.0095,m,8,!1)}var{sin:Ht,cos:oo,PI:Co,min:ji,max:ol,abs:Jc}=Math,dn=Co*2,ir=(e,t,n)=>new $(e,t,n),Ki=(e,t,n)=>e+(t-e)*n,$i=3,el=4,B5=5,rm=6,tl=7,nl={r:.24,rim:.375,lid:.05,stakes:28,rows:29},cr=e=>{let t=e/nl.rim;return Ki(.176,.214,t)+.064*Ht(Co*ji(1,t**.8))**.9-.006};function C5(e){let t=[],n=(m,p)=>{let h=0;for(let i=1.2;i<2.2;i+=.1)h=ol(h,fn(m,p*i)*Ht(i));return p*h};for(let[m,p,h,i]of[[-.66,1,.11,8],[-.36,1,.085,6],[-.17,1,.065,5],[.3,1,.05,5],[.57,1,.075,6],[.7,1,.12,8],[-.66,-1,.16,9],[-.5,-1,.11,6],[-.27,-1,.15,9],[-.12,-1,.1,5],[.53,-1,.13,7],[.66,-1,.17,9]])t.push([n(m,p),m,p,.5*(Jt(m*9)-.5),h,i]);for(let[m,p]of[[-.15,.13],[.02,.09],[.15,.12]])t.push([m,Bo+.03,.2,1,p,6]);let{f:o,r,halfF:a,halfR:s}=rt,c=.022;for(let[m,p,h]of[[-.93,0,.13],[-.6,0,.1],[-.12,0,.14],[.33,0,.1],[.72,0,.13],[-.8,1,.12],[-.15,1,.1],[.45,1,.13],[-.7,2,.1],[-.05,2,.12],[.55,2,.09]])t.push(p===0?[o-a-c,r+m*s,1,.2,h,7]:p===1?[o+m*a,r-s-c,.2,1,h,7]:[o+m*a,r+s+c,.1,-1,h,6]);for(let[m,p]of[[.4,.13],[1,.09],[-.6,.12],[-1.5,.14],[-2.4,.11]])t.push([e.creel.f+.205*oo(m),e.creel.r+.205*Ht(m),oo(m),Ht(m),p,7]);return t}function H5(e,t=()=>e.creel.y){let n=ta(),o=e.log.pitch,r=ir(0,Ht(o),oo(o)),a=ir(0,oo(o),-Ht(o)),s=ir(0,e.log.axisY,0),c=(w,_,l)=>{let z=s.clone().addScaledVector(r,w).addScaledVector(a,l*oo(_));return z.x+=l*Ht(_),[z.x,z.y,z.z]},m=e.creel,p=ir(oo(m.yaw),Math.tan(m.tiltF),Ht(m.yaw)).normalize(),h=ir(-Ht(m.yaw),Math.tan(m.tiltR),oo(m.yaw)).normalize(),i=h.clone().cross(p).normalize(),d=p.clone().cross(i).normalize(),f=d.clone().cross(i),u=(w,_,l)=>{let z=ir(m.f,m.y,m.r).addScaledVector(d,_*oo(w)).addScaledVector(i,l).addScaledVector(f,_*Ht(w));return[z.x,z.y,z.z]},x=Math.atan2(-f.x*.85-f.z*-.3,-d.x*.85-d.z*-.3),v=w=>{Kd(n,c,w),w&&(Xd(n,[.265,-.61],t),Yd(n,C5(e),t)),Zd(n,e,w);let{rim:_,stakes:l,rows:z}=nl;n.id=0,n.net(w?6:3,w?28:12,(k,T)=>{let B=Ki(.004,_,T);n.put(u(-k*dn,cr(B)-.0085,B),k,T,w?B5:$i+.5)});let b=k=>_+.01+nl.lid*(1-(k/.222)**2);if(!w)n.net(3,12,(k,T)=>{let B=.226*(1-T);n.put(u(-k*dn,B,b(B)),k,T,$i+.5)});else{let k=(_-.016)/z,T=2,B=2,W=(R,A,L,C,N,V)=>{n.id=R,n.net(T,C,(U,Q)=>{let X=U*dn,J=oo(Co*(l*U+R)),re=(Q-.5)*Co,[ae,ne,Z,oe]=L,se=V*J;n.put(u(-X,ae(ne)+(Z?se+.0052*oo(re):N*Ht(re)*.5),ne+(Z?Ht(re)*N*.56:0)+(Z?0:se+.005*oo(re))),U*ae(ne)*dn,Q,$i+.49*(.5+.5*J))})};for(let R=0;R<z;R++)W(R,0,[cr,.01+k*(R+.5),1,0],l*B,k,.0042);for(let R=0;R<l;R++){let A=-R/l*dn;n.id=R,n.cord(Array.from({length:6},(L,C)=>{let N=.004+(_-.004)*C/5;return u(A,cr(N),N)}),.004,el,4)}for(let[R,A,L,C]of[[cr(_)-.001,_+.001,.0068,15],[.224,_+.014,.0056,14]])for(let N=0;N<3;N++)n.id=40+N,n.cord(Array.from({length:57},(V,U)=>{let Q=U/56*dn,X=Q*C+N*dn/3;return u(-Q,R+L*.72*oo(X),A+L*.72*Ht(X))}),L*.78,el,3);for(let R=0;R<12;R++){let A=.216-R*.0172;n.id=60+R,n.net(2,l*B,(L,C)=>{let N=L*dn,V=oo(Co*(l*L+R)),U=(C-.5)*Co,Q=ol(.002,A+Ht(U)*.0098);n.put(u(N,Q,b(A)+.0034*V*ji(1,A/.06)+.0046*oo(U)+(A-Q)*.3),L*A*dn,C,$i+.49*(.5+.5*V))})}for(let R=0;R<2;R++)n.id=80+R,n.cord(Array.from({length:33},(A,L)=>{let C=L/32,N=.01+.056*Ht(Co*C)**.62,V=(C-.5)*.17,U=C*26+R*Co,Q=x+Co/2,X=.0052*oo(U),J=b(Jc(V))-.008+N+.0052*Ht(U);return u(Q+Math.atan2(X,V),Math.hypot(V,X),J)}),.0052,el,5);let D=(R,A,L,C)=>{n.id=C;let N=R.length-1,V=0,U=R.map(Q=>ir(...Q));n.net(N,5,(Q,X,J,re)=>{let ae=U[ji(N,re+1)].clone().sub(U[ol(0,re-1)]).normalize(),ne=ir(m.f,m.y+.2,m.r),Z=U[re].clone().sub(ne);Z.addScaledVector(ae,-Z.dot(ae)).normalize();let oe=ae.clone().cross(Z);!J&&re&&(V+=U[re].distanceTo(U[re-1]));let[se,ee]=[[-1,-.0014],[-1,.0012],[-.55,.0022],[.55,.0022],[1,.0012],[1,-.0014]][J],te=U[re].clone().addScaledVector(oe,se*A).addScaledVector(Z,ee);n.put([te.x,te.y,te.z],V,se,L)})},H=[];for(let R=0;R<=26;R++){let A=Ki(-.222,.222,R/26);H.push(u(A<0?x+Co:x,Jc(A),b(Jc(A))+.0105))}for(let R of[-.017,0,.02,.045,.073,.099,.121]){let A=_-R;H.push(u(x,cr(ji(A,_))+(R<.005?.015:.0118)+(R>.11?.003:0),A))}D(H,.0135,rm,0);{let R=_-.063,A=cr(R)+.015,L=.0205/A,C=[[-L,-.0125],[L,-.0125],[L,.0125],[-L,.0125],[-L,-.0125]];n.id=0,n.cord(C.map(([N,V])=>u(x+N,A,R+V)),.0021,tl,6),n.cord([[-L*.1,.0125],[0,0],[L*.05,-.014]].map(([N,V])=>u(x+N,A+.0022,R+V)),.0014,tl,5)}D(Array.from({length:41},(R,A)=>{let L=A/40,C=x+Ki(-1.62,1.5,L),N=_-.017-.225*Ht(Co*L)**.75-.018*L;return u(C,cr(N)+.011+.006*Ht(Co*L),N)}),.0125,rm,1);for(let[R,A]of[[x-1.62,_-.017],[x+1.5,_-.035]])n.id=1,n.cord(Array.from({length:17},(L,C)=>{let N=C/16*dn;return u(R+oo(N)*.0165/.22,cr(A)+.0125,A+Ht(N)*.0165)}),.0023,tl,6)}};v(!0);let E=n.index.length;v(!1);let M=n.mesh("","",null,"","").geometry,y=M.attributes.made,g=M.attributes.normal;for(let w=0;w<y.count;w++)y.getZ(w)>=cs&&g.setXYZ(w,.46,.8,.39);let S=M.index.array;return{geometry:M,near:new ge(S.slice(0,E),1),far:new ge(S.slice(E),1)}}var W5=` if (made.z > ${$c-.5}) { float up_ = made.x * made.x, at_ = position.x * 2.1 + position.z * 1.3; transformed.xz += up_ * (vec2(.016, .010) * sin(uTuftTime * 1.3 - at_) + vec2(.006, -.005) * sin(uTuftTime * 4.1 + at_ * 5. + made.y * 6.28)); }
`;function am(e,t,n,o,r={value:0}){let{geometry:a,near:s,far:c}=H5(t,o),m=new wt({side:Ze,fog:!0});a.setIndex(s),m.name="log-and-creel",n(m);let p=m.onBeforeCompile,h=m.customProgramCacheKey.bind(m);m.onBeforeCompile=(d,f)=>{p.call(m,d,f),d.uniforms.uTuftTime=r,d.vertexShader=`uniform float uTuftTime; attribute vec3 made; attribute float own; varying vec4 vCamp; varying vec3 vCampAt, vCampN;
`+d.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
`+W5+" vCamp = vec4(made, own); vCampAt = position; vCampN = normal;"),d.fragmentShader=`varying vec4 vCamp; varying vec3 vCampAt, vCampN;
`+P5+d.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
 diffuseColor.rgb = campWood(vCampAt, normalize(vCampN + vec3(0., .0001, 0.)), vCamp);`)},m.customProgramCacheKey=()=>h()+"|log-and-creel";let i=new _e(a,m);return i.name="The log and the creel",i.position.set(e.x,0,e.z),i.castShadow=!0,i.receiveShadow=!1,i.userData.lod={near:s,far:c,on:"near"},i}var P5=`
float cwHash(vec2 p) { vec3 q = fract(p.xyx * .1031); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y) * q.z); }
float cwNoise(vec2 p) { vec2 i = floor(p), u = fract(p); u = u * u * (3. - 2. * u); return mix(mix(cwHash(i), cwHash(i + vec2(1., 0.)), u.x), mix(cwHash(i + vec2(0., 1.)), cwHash(i + 1.), u.x), u.y); }
${Qd}vec3 campWood(vec3 p, vec3 n, vec4 m) {
  float kind = floor(m.z + .001), part = m.z - kind, id = floor(m.w + .5), px = max(length(fwidth(p)), .00005), near = 1. - smoothstep(.0022, .0100, px); vec3 c;
  if (kind < 2.5 || kind > 7.5) return cwLog(p, n, m, kind, part, id, px, near);
  if (kind < 3.5) {
    if (part > .495) { float row = floor(p.y * 80.); return vec3(.330, .195, .085) * (.72 + .30 * cwHash(vec2(row, 1.))); }
    float front = part / .49, tone = cwHash(vec2(id, 3.)), along = m.x, fibre = cwNoise(vec2(along * 22. + id * 7., m.y * 9.)), fine = cwNoise(vec2(along * 90. + id, m.y * 26.)); bool stained = (id > 5.5 && id < 8.5) || (id > 21.5 && id < 24.5) || (id > 65.5 && id < 67.5);
    fibre = mix(fibre, cwCut(.50, fibre, px, 200.), near * .8); c = mix(vec3(.400, .235, .095), vec3(.590, .390, .180), tone * .6 + fibre * .4); if (stained) c = mix(vec3(.175, .080, .034), vec3(.270, .130, .055), tone * .5 + fibre * .5); c *= .90 + .20 * fine * near; float round_ = 1. - pow(abs(m.y * 2. - 1.), 2.6);
    front = mix(smoothstep(.06, .62, front), .46 * cwCut(.13, front + .10 * (fine - .5), px, 40.) + .54 * cwCut(.36, front + .16 * (fibre - .5), px, 40.), near); return c * mix(vec3(.34, .32, .38), vec3(1.06), front) * mix(.40, 1., mix(.72, round_, near)); }
  if (kind < 4.5) { float fibre = cwNoise(vec2(m.y * 40. + id * 5., m.x * 6.)); return mix(vec3(.300, .165, .066), vec3(.500, .315, .140), fibre * .6 + .4 * cwHash(vec2(id, 8.))) * (id > 39.5 ? 1. : .62); }
  if (kind < 5.5) return vec3(.050, .028, .014);
  if (kind < 6.5) { float e = abs(m.y), stitch = smoothstep(.10, .0, abs(e - .70) - .045) * step(.35, fract(m.x * 130.)); c = vec3(.210, .092, .036) * (.74 + .34 * cwNoise(p.xz * 260. + p.y * 190.) + .20 * cwNoise(vec2(m.x * 30., m.y * 3.))); c *= 1. - .40 * smoothstep(.86, 1., e); if (id < .5) for (int k = 0; k < 4; k++) c *= 1. - .85 * (1. - smoothstep(.0016, .0016 + px, length(vec2(m.x - .545 - .020 * float(k), m.y * .0135)))); return mix(c, vec3(.560, .420, .230), stitch * near * .8); }
  return mix(vec3(.330, .200, .060), vec3(.950, .700, .300), pow(clamp(dot(n, normalize(vec3(.84, .52, .30))) * .5 + .5, 0., 1.), 3.));
}
`;var N5=e=>.8*Math.min(1,5/Math.max(e,.1)),Ue={x:42.45,z:-12.6},mn={x0:Ue.x-4.5,x1:Ue.x+9.5,z0:Ue.z-12,z1:Ue.z+12},Xi=Uo.log.len/2,Kt={f:.42,r:.32,w:.28},za={f:2.6,r:.15,w:.45},ds=e=>`vec2(${e.f.toFixed(3)}, ${e.r.toFixed(3)})`,F5=`
float stationSeg(vec2 q, vec2 a, vec2 b) { vec2 ab = b - a; return length(q - a - ab * clamp(dot(q - a, ab) / dot(ab, ab), 0.0, 1.0)); }
vec4 stationDist(vec2 p) {
  vec2 q = p - vec2(${Ue.x.toFixed(3)}, ${Ue.z.toFixed(3)});



  if (dot(q,q) > 100.0) return vec4(1.0);
  float dLog = stationSeg(q, vec2(0.0, ${(-Xi).toFixed(3)}), vec2(0.0, ${Xi.toFixed(3)})) - ${(Uo.log.r+.04).toFixed(3)};
  float dCreel = length(q - ${ds(_n.creel)}), dKit = length(q - ${ds(_n.kit)});
  float dPath = stationSeg(q, vec2(${Kt.f}, 0.0), vec2(${za.f}, ${za.r})) - ${za.w};
  vec2 rug = abs(q - ${ds(rt)}) - vec2(${rt.halfF}, ${rt.halfR});
  float dRug = max(rug.x,rug.y) - .05;
  float dWalk = stationSeg(q, vec2(-2.55,.32), vec2(-.08,.58)) - .24;
  float dCamp = min(min(dLog - 0.75, dPath), min(dCreel - 0.6, dKit - 0.8));
  dCamp = min(dCamp, min(dRug-.23, dWalk));
  return vec4(dLog, stationSeg(q, vec2(${Kt.f}, ${-Kt.r}), vec2(${Kt.f}, ${Kt.r})) - ${Kt.w},
              min(dRug,min(dCreel - ${(Uo.creel.w/2+.02).toFixed(3)}, dKit - ${(Uo.kit.d/2+.02).toFixed(3)})), dCamp);
}
float stationTakes(vec2 p, float j) { vec4 d = stationDist(p); return (d.x < 0.0 || d.z < 0.0 || d.y < 0.2 * (j - 0.75)) ? 1.0 : 0.0; }
float stationTakesFlower(vec2 p, float j) { vec4 d = stationDist(p); return (stationTakes(p, j) > 0.5 || d.w < 0.35 * j) ? 1.0 : 0.0; }
float stationTread(vec2 p, float j) { vec4 d = stationDist(p); return mix(0.26 + 0.20 * j, 1.0, smoothstep(-0.1, 0.5, d.w + 0.2 * (j - 0.5))); }
`,Ar=(e,t,n,o,r,a)=>{let s=r-n,c=a-o,m=Math.max(0,Math.min(1,((e-n)*s+(t-o)*c)/(s*s+c*c)));return Math.hypot(e-n-s*m,t-o-c*m)};function Yi(e,t){let n=e-Ue.x,o=t-Ue.z,r=Ar(n,o,0,-Xi,0,Xi)-Uo.log.r-.04,a=Math.hypot(n-_n.creel.f,o-_n.creel.r),s=Math.hypot(n-_n.kit.f,o-_n.kit.r),c=Math.max(Math.abs(n-rt.f)-rt.halfF,Math.abs(o-rt.r)-rt.halfR),m=Ar(n,o,Kt.f,-Kt.r,Kt.f,Kt.r)-Kt.w;return{things:Math.min(r,a-Uo.creel.w/2-.02,c),feet:m,edge:Math.min(r-.75,Ar(n,o,Kt.f,0,za.f,za.r)-za.w,a-.6,s-.8,c-.28,Ar(n,o,-2.55,.32,-.08,.58)-.24)}}function O5(e,t){let n=Ar(e,t,Kt.f,-Kt.r,Kt.f,Kt.r)-Kt.w,o=Ar(e,t,-.21,.55,2.3,-.09)-.18,r=Ar(e,t,-2.8,.25,-.23,.63)-.12;return .65*(1-Math.max(0,Math.min(1,(Math.min(n,o,r)+.08)/.5)))}var q5="if (r1 > keep) transformed.xyz = vec3(0.0, -1.0e4, 0.0);",sm="float seed=fract(sin(dot(rootXZ,vec2(12.9898,78.233)))*43758.5453);",im="// STATION_ROOT_SCALE";function cm({scene:e,light:t,water:n=.02,time:o={value:0}}){let r=(S,w,_)=>new $(Ue.x+S,w,Ue.z+_),a=[],c=Math.ceil((mn.x1-mn.x0)/.5),m=Math.ceil((mn.z1-mn.z0)/.5),p=Array.from({length:c*m},()=>[]),h=(S,w)=>[Math.floor((S-mn.x0)/.5),Math.floor((w-mn.z0)/.5)];function i(S){let w=S.geometry.attributes.position,_=S.geometry.index;if(!w)return;S.updateWorldMatrix(!0,!1);let l=[new $,new $,new $],z=_?_.count:w.count;for(let b=0;b<z;b+=3){for(let C=0;C<3;C++)l[C].fromBufferAttribute(w,_?_.getX(b+C):b+C).applyMatrix4(S.matrixWorld);let k=Math.min(l[0].x,l[1].x,l[2].x),T=Math.max(l[0].x,l[1].x,l[2].x),B=Math.min(l[0].z,l[1].z,l[2].z),W=Math.max(l[0].z,l[1].z,l[2].z);if(T<mn.x0||k>mn.x1||W<mn.z0||B>mn.z1)continue;let D=a.length;a.push(l.map(C=>[C.x,C.y,C.z]));let[H,R]=h(k,B),[A,L]=h(T,W);for(let C=Math.max(0,H);C<=Math.min(c-1,A);C++)for(let N=Math.max(0,R);N<=Math.min(m-1,L);N++)p[N*c+C].push(D)}}function d(S,w,_=!1){let[l,z]=h(S,w);if(l<0||z<0||l>=c||z>=m)return _?n:null;let b=-1/0,k=1/0,T=n;for(let B of p[z*c+l]){let[W,D,H]=a[B],R=(D[2]-H[2])*(W[0]-H[0])+(H[0]-D[0])*(W[2]-H[2]);if(Math.abs(R)>1e-12){let A=((D[2]-H[2])*(S-H[0])+(H[0]-D[0])*(w-H[2]))/R,L=((H[2]-W[2])*(S-H[0])+(W[0]-H[0])*(w-H[2]))/R,C=1-A-L;A>=-1e-6&&L>=-1e-6&&C>=-1e-6&&(b=Math.max(b,A*W[1]+L*D[1]+C*H[1]))}if(_)for(let A of a[B]){let L=(A[0]-S)**2+(A[2]-w)**2;L<k&&(k=L,T=A[1])}}return b>-1/0?b:_?T:null}let f=(S,w)=>d(S,w,!0),u=(S,w=16777215)=>{let _=new wt({map:S,color:w,side:Ze,fog:!0});return t(_),_},x=(S,w)=>{let _=[],l=[],z=[],b=[],k=new $,T=new Kf;for(let H of w)H.updateMatrixWorld(!0),H.traverse(R=>{if(!R.isMesh)return;let{position:A,normal:L,color:C}=R.geometry.attributes,N=_.length/3,V=R.material.color;T.getNormalMatrix(R.matrixWorld);for(let U=0;U<A.count;U++)_.push(...k.fromBufferAttribute(A,U).applyMatrix4(R.matrixWorld)),l.push(...k.fromBufferAttribute(L,U).applyMatrix3(T).normalize()),z.push(V.r*(C?C.getX(U):1),V.g*(C?C.getY(U):1),V.b*(C?C.getZ(U):1));for(let U of R.geometry.index.array)b.push(N+U);R.geometry.dispose()});let B=new Oe;B.setIndex(b),B.setAttribute("position",new $e(_,3)),B.setAttribute("normal",new $e(l,3)),B.setAttribute("color",new $e(z,3));let W=u(null);W.vertexColors=!0;let D=new _e(B,W);return D.name=S,D},v=new Mn;v.name="fishing_station";async function E(){if(!a.length)return console.warn("station: no turf sampled round the seat"),null;let S=W1((R,A)=>f(Ue.x+R,Ue.z+A),n);v.add(g.seat=am(Ue,S,t,(R,A)=>f(Ue.x+R,Ue.z+A),o));let w=O1(g.finish);w.draw((R,A)=>{let L=S.rod.at(R);return A.set(Ue.x+L.f,L.y,Ue.z+L.r)});let _=[[.1,.03],...N1.map(R=>[R,F1(R)+.004])].map(([R,A])=>{let L=S.rod.at(R);return r(L.f,L.y-A,L.r)}),l=new a1(new Oe().setFromPoints([..._,...S.line.pts.map(R=>r(R.f,R.y,R.r))]),new r1({color:15920868,transparent:!0,opacity:.8,fog:!0})),z=r(S.line.pts[0].f,S.line.pts[0].y,S.line.pts[0].r),b=new $;l.onBeforeRender=(R,A,L)=>{l.material.opacity=N5(b.setFromMatrixPosition(L.matrixWorld).distanceTo(z))};let k=new _e(H1(12),new wt({color:16777215})),T=S.line.pts[1];k.scale.setScalar(dc),k.position.copy(r(T.f,T.y-C1*dc,T.r));let B=w.group.children[0];w.group.remove(B);let W=x("rod_fittings",[w.group,k]);for(let R of[B,W])R.castShadow=!0;B.frustumCulled=!0,v.add(B,W,l),g.resting=[B,W,l];let D=[],H=[];for(let R of a){let A=R.map(L=>O5(L[0]-Ue.x,L[2]-Ue.z));if(!(Math.max(...A)<.01&&!R.some(L=>Math.abs(L[0]-Ue.x)<2.2&&Math.abs(L[2]-Ue.z)<2.1)))for(let L=0;L<3;L++)D.push(R[L][0],R[L][1]+.012,R[L][2]),H.push(A[L])}if(D.length){let R=new Oe;R.setAttribute("position",new $e(D,3)),R.setAttribute("aWorn",new $e(H,1)),R.computeVertexNormals();let A=new wt({color:13162854,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2,fog:!0});t(A);let L=A.onBeforeCompile,C=A.customProgramCacheKey.bind(A);A.onBeforeCompile=(V,U)=>{L.call(A,V,U),V.vertexShader=`attribute float aWorn; varying float vWorn, vWornUp; varying vec2 vWornXZ;
`+V.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vWorn = aWorn; vWornXZ = position.xz; vWornUp = position.y;`),V.fragmentShader=`varying float vWorn, vWornUp; varying vec2 vWornXZ;
float wornN(vec2 p){ vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f); float a = fract(sin(dot(i, vec2(127.1, 311.7))) * 43758.5), b = fract(sin(dot(i + vec2(1.0, 0.0), vec2(127.1, 311.7))) * 43758.5), c = fract(sin(dot(i + vec2(0.0, 1.0), vec2(127.1, 311.7))) * 43758.5), d = fract(sin(dot(i + 1.0, vec2(127.1, 311.7))) * 43758.5); return mix(mix(a, b, f.x), mix(c, d, f.x), f.y); }
`+V.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
            float wn = 0.6 * wornN(vWornXZ * 7.0) + 0.4 * wornN(vWornXZ * 19.0);
            vec2 q = vWornXZ - vec2(${Ue.x},${Ue.z});
            float fringe = 1.-smoothstep(1.14,2.04,length(q*vec2(.84,1.08))+.36*(wn-.5));
            float tread = smoothstep(0.,.52,vWorn-.55*(wn-.5));
            diffuseColor.a *= max(.39*fringe,.49*tread);
            diffuseColor.rgb *= mix(vec3(.65,1.,1.16),vec3(1.1,1.04,.84),tread);
            diffuseColor.rgb *= 0.9 + 0.2 * wn;

            float timber = length(vec2(q.x,max(0.,abs(q.y)-.59)));
            vec2 matEdge = max(abs(q-${ds(rt)}) - vec2(${rt.halfF},${rt.halfR}),0.);
            float contact = max(1.-smoothstep(.08,.37,timber),1.-smoothstep(.16,.36,length(q-${ds(_n.creel)})));
            contact = max(contact,.62*(1.-smoothstep(0.,.096,length(matEdge))));
            diffuseColor.rgb = mix(diffuseColor.rgb,vec3(.121,.211,.052),contact);
            diffuseColor.a = max(diffuseColor.a,.65*contact) * smoothstep(.09,.19,vWornUp);      // (not on the sand, nor out under the water: a green haze had lain there, V785)`)},A.customProgramCacheKey=()=>C()+"|worn";let N=new _e(R,A);N.renderOrder=1,v.add(N)}return g.picnic=nm(Ue,f,S,t),v.add(g.picnic),e.add(v),g.picnic.updateWorldMatrix(!0,!1),g.layout=S,console.info(`station: seat ${S.seat.y.toFixed(2)} m (${(S.seat.y-f(Ue.x,Ue.z)).toFixed(2)} over the turf), log pitched ${(S.log.pitch*57.3).toFixed(1)} deg, net at ${(S.net.up*57.3).toFixed(0)} deg, rod ${(S.rod.pitch*57.3).toFixed(0)} deg, ${a.length} turf triangles`),S}function M(S,w=()=>null){let _=0,l=(b,k)=>{if(!b||b.userData.station)return;b.userData.station=!0;let T=b.onBeforeCompile,B=b.customProgramCacheKey.bind(b);b.onBeforeCompile=(W,D)=>{T.call(b,W,D);for(let[H,R]of k){if(!W.vertexShader.includes(H)){console.warn("station: meadow anchor missing in",b.name||b.type,H);continue}W.vertexShader=W.vertexShader.replace(H,H+R)}W.vertexShader=F5+W.vertexShader,k[0][0]===im&&W.fragmentShader?.includes("vEntryRest")&&(W.fragmentShader=W.fragmentShader.replace("#include <opaque_fragment>",`
            vec2 bankOffset = vEntryRest - vec2(${Ue.x}, ${Ue.z});
            float bankLight = 1.-smoothstep(1.6,5.6,dot(bankOffset,bankOffset));
            outgoingLight += vec3(.117,.166,.027)*bankLight*(1.-smoothstep(.06,.42,outgoingLight.g));
            #include <opaque_fragment>`))},b.customProgramCacheKey=()=>B()+"|station",b.needsUpdate=!0,_++},z=" if (stationTakesFlower(rootXZ, fract(seed * 3.7)) > 0.5) transformed.xyz = vec3(0.0, -1.0e4, 0.0);";return S.traverse(b=>{if(!b.isMesh)return;let k=b.material?.name||"";if(/blade/i.test(k))for(let T of[b.material,w(b.material)])l(T,[[im,`
#ifdef HAS_PHASE
 transformed *= stationTread(_root3.xz, fract(_phase * 13.7));
#else
 transformed *= stationTread(_root3.xz, 0.5);
#endif
`],[q5," if (stationTakes(_root, fract(r1 * 7.31)) > 0.5) transformed.xyz = vec3(0.0, -1.0e4, 0.0);"]]);/petal/i.test(k)&&(l(b.material,[[sm,z]]),l(b.customDepthMaterial,[[sm,z]]))}),_}let g={finish:{material:S=>new wt({...S,fog:!0}),light:t},sampleGround:i,build:E,clearMeadow:M,ground:f,turfAt:d,group:v,layout:null,resting:[],SEAT:Ue,footprint:{...Ue,rug:rt,creel:_n.creel}};return g}var lm=`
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
`;var{sin:fm,cos:rl,tan:I5,abs:G5,min:Zi,max:U5}=Math,vt=(e,t,n)=>new $(e,t,n),ka=.3176,Qi=[[.0149,.0735],[.1634,.0662],[.3711,.1197]].map(([e,t])=>({y:-.1575,z:e,w:t,t:.0605,l:1.0776})),um=[{y:.673,z:-.39,w:.1425,t:.04},{y:.362,z:-.289,w:.1375,t:.039},{y:.106,z:-.208,w:.098,t:.0375}].map((e,t)=>({...e,l:1.063-.004*t})),Cn={x:.8797,w:.065,t:.0665,z0:-.237,y:[-.296,.8125]},lr={x:.858,w:.051,y:-.2602,t:.0423,z:[-.15,.47]},Wt={x:.8925,w:.057,t:.0605,top:-.226,foot:-.839,z:[[-.0075,-.373],[.313,.373]],from:-.3},Hn={x:.8945,w:.0355,y:-.6145,t:.0585,z:[-.135,.44]},V5=90,$5=tr;function dm(e=vt(1,1,1),t=!1,n=()=>Wt.foot){let{piece:o,bolt:r,mesh:a}=ra(e,t,V5),s=vt(1,0,0),c=vt(0,rl(ka),-fm(ka));Qi.forEach((i,d)=>o(1+d,vt(-i.l+.004*d,i.y,i.z),vt(i.l-.003*d,i.y,i.z),vt(0,0,1),i.w,i.t,{r:.014,rows:26,dark:(f,u,x,v)=>{let E=v>.3?d<2:v<-.3?d>0:!1,M=(u+i.t)/(2*i.t);return(E?1-.72*Zi(1,M*1.8):1)*(u>0?.72:1)}})),um.forEach((i,d)=>o(4+d,vt(-i.l,i.y,i.z),vt(i.l,i.y,i.z),c,i.w,i.t,{r:.014,rows:d?26:46,dark:(f,u,x,v)=>v<-.3&&d<2?.62:v>.3&&d>0?.8:1}));for(let i of[-1,1]){let d=I5(ka),f=u=>vt(i*Cn.x,u,Cn.z0-d*1.013*u);o(i>0?7:8,f(Cn.y[0]),f(Cn.y[1]),s,Cn.w,Cn.t,{rows:14,r:.013,dark:(u,x,v,E,M)=>((Cn.y[0]+Cn.y[1])/2+v*rl(ka)<-.1?.72:1)*(M<-.3||M>.3?1:.94)}),o(i>0?9:10,vt(i*lr.x,lr.y,lr.z[0]),vt(i*lr.x,lr.y,lr.z[1]),s,lr.w,lr.t,{rows:8,dark:()=>.62}),Wt.z.forEach(([u,x],v)=>{let E=S=>vt(i*Wt.x,S,u+x*(Wt.from-S)),M=()=>{let S=Wt.foot;for(let w=0;w<4;w++)S=U5(Wt.foot-.6,Zi(Wt.foot,n(i*Wt.x,u+x*(Wt.from-S))-.05));return S},y=M(),g=E(Wt.top).distanceTo(E(y))/2;o(11+v*2+(i>0?0:1),E(Wt.top),E(y),s,Wt.w,Wt.t,{rows:8,r:.013,dark:(S,w,_)=>.66+.34*Zi(1,(_+g)/.1)})}),o(i>0?15:16,vt(i*Hn.x,Hn.y,Hn.z[0]),vt(i*Hn.x,Hn.y,Hn.z[1]),s,Hn.w,Hn.t,{rows:7,r:.01,caps:[0,0],dark:(u,x,v)=>.7+.3*Zi(1,(.2875-G5(v)-.055)/.05)})}let m=0,p=vt(0,fm(ka),rl(ka));for(let i of[-1,1]){for(let[d,f]of[[0,[0]],[1,[0]],[2,[-.048,.046]]])for(let u of f)r(vt(i*(.872+.006*$5(m)),Qi[d].y+Qi[d].t-4e-4,Qi[d].z+u),vt(0,1,0),m++);um.forEach((d,f)=>{for(let u of f<2?[-.055,.055]:[0])r(vt(i*Cn.x,d.y,d.z).addScaledVector(c,u).addScaledVector(p,d.t-4e-4),p,m++)});for(let d of[-.288])for(let[f,u]of Wt.z)r(vt(i*(Wt.x+Wt.w-4e-4),d,f+u*(Wt.from-d)),vt(i,0,0),m++);for(let d of[-.119,.426])r(vt(i*(Wt.x+Wt.w-4e-4),Hn.y,d),vt(i,0,0),m++)}let h=a();return h.computeBoundingSphere(),h.boundingBox=new Qe(vt(-1.081,-.841,-.567),vt(1.08,.839,.564)).applyMatrix4(new ze().makeScale(1/e.x,1/e.y,1/e.z)),h}var mm=aa+`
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
`;function pm(e,t,n,o,r){e.onBeforeCompile=a=>{Object.assign(a.uniforms,{uBenchSun:t,uBenchLive:r,uShMatrix:n.matrix,uShMap:n.map,uShSize:n.size,uShOn:n.on,uShLite:n.lite}),a.vertexShader=`uniform mat4 uShMatrix; uniform vec3 uBenchSun; uniform float uBenchLive; attribute vec4 oak, oakHalf; varying vec3 vBenchNormal; varying vec4 vShCoord, vOak, vOakHalf;
`+a.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
      vBenchNormal=inverseTransformDirection(normalize(normalMatrix*normal),viewMatrix);
      vOak=oak; vOakHalf=oakHalf;
      vec3 benchWorld=(modelMatrix*vec4(position,1.)).xyz;

      float skim=1.-clamp(dot(vBenchNormal,normalize(mix(vec3(.840,.242,.485),uBenchSun,uBenchLive))),0.,1.);
      vShCoord=uShMatrix*vec4(benchWorld+vBenchNormal*mix(.015,.055,skim),1.);`),a.fragmentShader=`uniform vec3 uBenchSun; uniform float uBenchLive; varying vec3 vBenchNormal; varying vec4 vOak, vOakHalf;
`+mm+o+a.fragmentShader.replace("#include <opaque_fragment>",`
      vec3 key=normalize(mix(vec3(.840,.242,.485),uBenchSun,uBenchLive));
      float facing=sceneFacing(vBenchNormal,key);
      shFaces=facing; float visibility=mix(1.,meadowShadow(),uBenchLive);
      float sunlight=facing*visibility;
      vec3 wood=benchOak(vOak,vOakHalf,vBenchNormal,smoothstep(.08,.78,sunlight));

      vec3 around=mix(vec3(.88,.96,.70),vec3(1.38,1.56,1.80),smoothstep(-.6,1.,vBenchNormal.y));
      outgoingLight=wood*mix(.60*around,vec3(1.48),pow(sunlight,1.12))*sceneShadowContrast(sunlight);
      outgoingLight=mix(outgoingLight,vec3(.46,.315,.175)*mix(.50,1.12,max(sunlight,.55*visibility)),.72*benchEdge(vOak,vOakHalf));
      #include <opaque_fragment>`)},e.customProgramCacheKey=()=>"bench-oak-laid"}var{abs:Rr,sin:Ta,cos:hm,pow:vm,max:ms}=Math;function xm(e){let t=0;for(let n=0;n<e.count;n++){if(Rr(e.getY(n))>.002)continue;let o=e.getX(n),r=e.getZ(n),a=At.x[o<0?0:1],s=At.z[r<0?0:1];Rr(o-a)>.17||Rr(r-s)>.13||(e.setX(n,a+(o<0?.082:-.082)),e.setZ(n,s+(r<0?.082:-.082)),t++)}return t&&(e.needsUpdate=!0),t}function gm(e,t,n){let s=[],c=[],m=[];function p(u,x,v,E,M){let y=u*e*.5,g=x*n*.5,S=Rr(y),w=Rr(g),_=.082,l=ms(0,S-e*.5+_),z=ms(0,w-n*.5+_),b=1-_/ms(_,Math.sqrt(l*l+z*z)),k=Math.exp(-10*(y-.034)*(y-.034)),T=vm(ms(0,x),6),B=(V,U)=>ms(0,1-Rr(y-V)/U),W=T*(.023*B(-.49,.094)+.012*B(-.254,.042)+.027*B(.49,.061)+.009*B(.394,.092)),D=.0029*Ta(17*y+7*g)+.002*Ta(4*y-22*g+.7),H=vm(Rr(u),6),R=t*.5-E+D-.007*k-.003*T-W*M,A=.0023*hm(32*y+3*g)+.003*Ta(12*y+7*g),L=y-u*(v+l*b)-u*H*(.006+.008*hm(14*g)+.002*Ta(19*g+R*74)),C=g-x*(v+z*b)-T*(.006+.01*k+A+W*M*.69);s.push(L,R,C);let N=(.94+.027*Ta(16*y+3*x)+.034*Ta(3*y-8*g)+k*.106)*(1-.27*W/.024)*(1+.092*M);return c.push(.52*N,.437*N,.32*N),s.length/3-1}for(let u=0;u<=16;u++)for(let x=0;x<=36;x++){let v=p(2*x/36-1,2*u/16-1,.034,0,0);!x||!u||(x===1&&u===1||x===36&&u===16?m.push(v-37-1,v-1,v,v-37-1,v,v-37):m.push(v-37-1,v-1,v-37,v-37,v-1,v))}let h=[];for(let u=0;u<36;u++)h.push(u);for(let u=0;u<16;u++)h.push(u*37+36);for(let u=36;u>0;u--)h.push(592+u);for(let u=16;u>0;u--)h.push(u*37);let i=h;for(let[u,x,v]of[[.012,.004,.42],[.003,.013,.94],[0,.029,.81],[-.003,.071,.17],[-.014,.153,0],[-.014,t,0]]){let E=h.map(M=>p(2*(M%37)/36-1,2*Math.floor(M/37)/16-1,u,x,v));for(let M=0;M<E.length;M++){let y=(M+1)%E.length;m.push(i[M],i[y],E[M],i[y],E[y],E[M])}i=E}let d=p(0,0,0,t,0);for(let u=0;u<i.length;u++)m.push(i[u],i[(u+1)%i.length],d);let f=new Oe;return f.setAttribute("position",new $e(s,3)),f.setAttribute("color",new $e(c,3)),f.setIndex(m),f.computeVertexNormals(),f}function ym(e){let t=e.onBeforeCompile,n=e.customProgramCacheKey.bind(e);e.map=null,e.vertexColors=!0,e.color.set(16777215),e.onBeforeCompile=o=>{t(o),o.uniforms.uGardenBrush=Io(),o.vertexShader=`varying vec3 vStone;
`+o.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vStone=position;`),o.uniforms.uWoodTile=Gt,o.fragmentShader=wo+`varying vec3 vStone;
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
      `)},e.customProgramCacheKey=()=>n()+"-limestone"}var wm=`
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
}`;var j5=`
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
}`,K5=`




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
}`;function Ji(e,t,n,o,r,a=null,s=!1){e.onBeforeCompile=c=>{Object.assign(c.uniforms,{uGardenSun:t,uGardenLive:r,uShMatrix:n.matrix,uShMap:n.map,uShSize:n.size,uShOn:n.on,uShLite:n.lite}),s&&(c.uniforms.uTimber=gi(),c.vertexShader=`varying vec3 vPlank;
`+c.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vPlank=position;`),c.fragmentShader=`uniform mat4 modelMatrix;
`+na+yi+wm+K5+j5+`varying vec3 vPlank;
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
        }`)),s&&(c.uniforms.uGardenBrush=Io()),a&&(c.uniforms.uSillFlowerDetail={value:a},c.vertexShader=`varying vec2 vSillUv; varying float vSillHeight;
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
      ${s?"if(vPlank.z< -7.)outgoingLight+=diffuseColor.rgb*porchLight(vPlank,vGardenNormal*mat3(modelMatrix),1./gl_FragCoord.w)*1.7;":""}
      ${a?`

      vec3 detail=texture2D(uSillFlowerDetail,vSillUv).rgb;
      float value=max(detail.r,max(detail.g,detail.b));
      float pigmentDetail=.36+.86*smoothstep(.015,.72,value);
      float foliage=smoothstep(1.14,1.19,vSillHeight);
      outgoingLight*=mix(.96,pigmentDetail,foliage);`:""}
      #include <opaque_fragment>`)},e.customProgramCacheKey=()=>"garden-paint-v647-"+!!a+"-"+s}var{cos:X5,sin:e0,PI:Y5}=Math,Z5=1.09;function bm(){let e=ea({lod:!0}),t=[],n=new Ie,o=new Ie,r=Ge(0,0,0),a=(d,f,u)=>n.set(d).lerp(o.set(f),u),s=[{vertex:0,near:0,far:0}],c=0,m=0;function p(d,f,u=1,x=0,v=0,E=0,M=0){let y=e.point(r.set(d.x+c,d.y-m,d.z),f,u);return t.push(Math.round(127*x),Math.round(127*v),E,Math.round(125*e0(M*19.3))),y}e.grid(3,24,(d,f)=>{p(Ge(3.71+1.91*d,Z5+.007*e0(Y5*f)+.0035*e0(41*d+4*f)+.003*X5(29*f+23*d),-8.178+.332*f),a(4140828,5915949,Math.min(1,f*1.55)),.62+.17*e0(31*d+6*f),2*d-1,f,-85,0)},[3,3]);for(let[d,f]of[[mc,0],[5.838,.043]])s.push(e.mark()),c=d-mc,m=f,q1(e,p,a);let h=e.finish("The boxes under the windows");return h.geometry.setAttribute("floret",new Yf(new Int8Array(t),4,!0)),Q5(h,s,e.mark()),h}function Q5(e,t,n){let o=e.geometry,r=o.attributes.position,a=Ge(0,0,0),s=Ge(0,0,0),{near:c,far:m}=e.userData.lod,p=new ze,h=new jt;for(let u=0;u<t.length;u++){let x=t[u],v=(t[u+1]??n).vertex;x.box=new Qe;for(let E=x.vertex;E<v;E++)x.box.expandByPoint(a.fromBufferAttribute(r,E));x.box.expandByScalar(.1),x.wide=x.box.clone().expandByScalar(.15)}let i=!1,d=!1,f=null;e.onBeforeRender=(u,x,v)=>{if(o.drawRange.start||o.drawRange.count!==1/0||v.isArrayCamera||o.index!==c&&o.index!==m)return;s.setFromMatrixPosition(v.matrixWorld);let E=o.index===c?"near":"far";E==="near"&&t.every(_=>_.box.getCenter(a).applyMatrix4(e.matrixWorld).distanceToSquared(s)>36)&&(E="far",o.setIndex(m),d=!0),p.multiplyMatrices(v.projectionMatrix,v.matrixWorldInverse).multiply(e.matrixWorld),h.setFromProjectionMatrix(p);let M=0,y=t.length;f||=wi(new ze);let g=!e.userData.seenThrough?.()&&f.from(a.copy(s).applyMatrix4(p.copy(e.matrixWorld).invert())),S=_=>!h.intersectsBox(_.box)||g&&f.self.hides(_.wide);for(;M<y&&S(t[M]);)M++;for(;y>M+1&&S(t[y-1]);)y--;if(!M&&y===t.length)return;let w=(t[M]??n)[E];o.setDrawRange(w,(t[y]??n)[E]-w),i=!0},e.onAfterRender=()=>{d&&o.setIndex(c),i&&o.setDrawRange(0,1/0),d=i=!1}}function Sm(e){let t=e.onBeforeCompile,n=e.customProgramCacheKey.bind(e);e.onBeforeCompile=o=>{t(o),o.uniforms.uGardenBrush=Io(),o.uniforms.uWoodTile=Gt,o.vertexShader=`attribute vec4 floret; varying vec4 vFloret;
`+o.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vFloret=floret;`),o.fragmentShader=pi+wo+`varying vec4 vFloret;
`+o.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>

    diffuseColor.rgb=clamp(diffuseColor.rgb,0.,1.5);
    if(vFloret.z<-.1){
      if(vFloret.z>-.5){
        diffuseColor.rgb=woodPaint(diffuseColor.rgb,vFloret.xy,vFloret.w,0.,max(length(dFdx(vFloret.xy)),length(dFdy(vFloret.xy))));
      }else{
        vec4 wash=texture2D(uGardenBrush,vFloret.xy*vec2(2.056,1.29));
        diffuseColor.rgb*=.58+.91*wash.r+.51*wash.g+.41*wash.b;
      }
    }`)},e.customProgramCacheKey=()=>n()+"-window-box"}var Mm=yo.has("house");function Em(e,t,n,o,r,a,s=!1){let c=m=>new t.Color(...m.map(p=>p/255)).convertSRGBToLinear();e.onBeforeCompile=m=>{Object.assign(m.uniforms,{uTrowelTile:Ja.tile,uTrowelOn:Ja.on,uChimneySun:n,uChimneyLive:a,uChimneyLit:{value:c(s?[103,106,98]:Mm?[152,120,92]:[169,155,128])},uChimneyShade:{value:c(s?[43,47,43]:Mm?[54,41,26]:[49,54,45])},uChimneyMedian:{value:c(s?[147,151,149]:[197,177,151])},uShMatrix:o.matrix,uShMap:o.map,uShSize:o.size,uShOn:o.on,uShLite:o.lite}),m.vertexShader=`uniform mat4 uShMatrix; varying vec4 vShCoord; varying vec3 vChimneyNormal; varying vec3 vChimneyLocal;
`+m.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
   vec3 world=(modelMatrix*vec4(position,1.)).xyz;
   vChimneyLocal=position;
   vChimneyNormal=inverseTransformDirection(normalize(normalMatrix*normal),viewMatrix);
   vShCoord=uShMatrix*vec4(world+vChimneyNormal*.055,1.);`),m.fragmentShader=`uniform vec3 uChimneySun,uChimneyLit,uChimneyShade,uChimneyMedian; uniform float uChimneyLive; varying vec3 vChimneyNormal; varying vec3 vChimneyLocal;
`+rr+(s?"":D1)+r+m.fragmentShader.replace("#include <opaque_fragment>",`
   vec3 n=normalize(vChimneyNormal);
   vec3 key=normalize(mix(vec3(.840,.242,.485),uChimneySun,uChimneyLive));
   float facing=smoothstep(-.025,.72,dot(n,key));
   shFaces=facing; float visibility=mix(1.,meadowShadow(),uChimneyLive);
   vec3 pigment=mix(vec3(1.),clamp(diffuseColor.rgb/uChimneyMedian,vec3(.48),vec3(1.48)),${s?".94":".22"});
   outgoingLight=mix(mix(uChimneyShade,uChimneyLit,.09),uChimneyLit,facing*visibility)*pigment*sceneShadowContrast(facing*visibility);

   outgoingLight*=mix(vec3(1.),vec3(1.75,2.0,2.65)*(.90+.16*n.y),smoothstep(.25,.8,dot(n.xz,vec2(-.765,-.644)))*(1.-facing*visibility)*uChimneyLive);
   ${s?"":td+`
   outgoingLight*=stackLime(vChimneyLocal,n,key,facing*visibility,1./gl_FragCoord.w);`}
   #include <opaque_fragment>`)},e.customProgramCacheKey=()=>"laid-chimney-"+s}var _m=`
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
`;var t0=4,o0=[128,64],J5=.68,{min:ps,max:al}=Math;function ex(){let[e,t]=o0,n=e*t0,o=new Uint8Array(n*t*2),r=977,a=()=>(r=Math.imul(r,1664525)+1013904223>>>0)/4294967296;for(let s=0;s<t0;s++){let c=new Float32Array(e*t),m=new Float32Array(e*t),p=26,h=Array.from({length:p},(i,d)=>{let f=(d+.5)/p-.5;return{order:a(),x:.5+.54*f+.05*(a()-.5),h:(1-1.5*f*f)*(.48+.47*a()),lean:.32*f+.14*(a()-.5),w:.01+.007*a(),g:a()}}).sort((i,d)=>i.order-d.order);for(let i of h)for(let d=0;d<t;d++){let f=(d+.5)/t,u=f/i.h;if(u>=1)break;let x=(i.x+i.lean*u*u)*e,v=i.w*e*(1-u**2.2)*(.7+.3*ps(1,u*4)),E=ps(1,al(0,(.06+.84*u)*(.72+.5*i.g)*(.35+.65*i.h/.9)));for(let M=al(0,Math.floor(x-v-1));M<=ps(e-1,Math.ceil(x+v+1));M++){let y=ps(1,al(0,v+.5-Math.abs(M+.5-x)))*ps(1,.15+5*u),g=d*e+M;c[g]=c[g]*(1-y)+E*y,m[g]+=(1-m[g])*y}}for(let i=0;i<t;i++)for(let d=0;d<e;d++){let f=(i*n+s*e+d)*2;o[f]=Math.round(255*c[i*e+d]),o[f+1]=Math.round(255*m[i*e+d])}}return o}var sl=null;function Tm(){if(sl)return sl;let e=new Qn(ex(),o0[0]*t0,o0[1],jf,si);return e.wrapS=e.wrapT=ri,e.magFilter=nn,e.minFilter=ai,e.generateMipmaps=!0,e.needsUpdate=!0,e.name="sward",sl={value:e}}var il=.37,zm=.145,km=.56,cl=2,Am=`
uniform sampler2D uSward;
vec2 swardBend(vec2 a){ return .36*abs(fract(a.yx*vec2(.71,.83)+vec2(.2,.7))-.5); }

vec3 sward(vec2 p,vec3 n,vec3 eye,float crest){
  vec2 dx=dFdx(p),dy=dFdy(p); float px=length(abs(dx)+abs(dy)),come=smoothstep(.005,.016,px)*(1.-smoothstep(.24,.62,px));
  if(come<.01)return vec3(1.);
  float far=max(length(eye.xz),.01); vec2 to=eye.xz/far, side=vec2(-to.y,to.x);
  float rate=max(eye.y/far+dot(n.xz,to)/max(n.y,.3),.035), reach=min(${zm.toFixed(3)}/rate,${(il*cl).toFixed(3)});

  vec2 q=mat2(.891,.454,-.454,.891)*p, tq=mat2(.891,.454,-.454,.891)*to, sq=vec2(-tq.y,tq.x);
  float lod=max(0.,log2(length(vec2(dot(dx,side),dot(dy,side)))*${(o0[0]/km).toFixed(1)})+.2), lit=0.,left=1.,sway=2.4*crest,over=smoothstep(.10,.32,rate),tone=.28-.24*over;
  for(int k=${cl-1};k>=0;k--){
    vec2 a=q+tq*((float(k)+.5)*${(1/cl).toFixed(4)}*reach),c=floor((a+swardBend(a))*${(1/il).toFixed(5)});
    vec3 h=fract(sin(dot(c,vec2(12.71,31.17)))*vec3(43758.55,22578.15,19642.35));
    vec2 v=(c+.5+(h.xy-.5)*.80)*${il.toFixed(3)}; v-=swardBend(v)+q; float up=dot(v,tq)*rate, size=.70+.55*h.z, y=up/(${zm.toFixed(3)}*size), x=(dot(v,sq)+.020*y*y*sway)/(${km.toFixed(3)}*size);
    if(up<=0.||y>=1.||abs(x)>=.5)continue;
    vec2 s=textureLod(uSward,vec2((floor(h.x*3.99)+.5+(h.y>.5?x:-x)*.97)*${(1/t0).toFixed(4)},y),min(lod,5.)).rg*smoothstep(1.,.8,y);
    lit+=left*(s.y*.54+.80*s.x)*(1.+tone*(h.y-.5)); left*=1.-s.y; if(left<.03)break;
  }
  float v=mix((lit+left*.54)*${(1/J5).toFixed(4)},1.,.66*over);
  return mix(vec3(1.),v*mix(vec3(.93,1.,1.12),vec3(1.05,1.01,.92),smoothstep(.72,1.35,v))*(1.+crest*vec3(.40,.34,.19)),come);
}
`,Rm=`
uniform vec3 uGustDir; uniform float uWindMean; varying float vCrest;
float meadowCrest(vec2 at){
  float along=dot(at,uGustDir.xy),over=dot(at,vec2(-uGustDir.y,uGustDir.x)),run=along-uGustDir.z;
  float crest=.5+.5*sin(.400*run+1.35*sin(.19*over+.6*sin(.05*run))+.8*sin(.083*over-.021*uGustDir.z+1.7));
  return crest*crest*(1.5-.5*crest)*smoothstep(.3,1.2,uWindMean);
}
`;var So={half:55,near:200,far:700},Lm={tan:.012,max:.5},n0=e=>e.toFixed(4),hs="vec2 shadeWander(vec2 p){return .30*vec2(sin(p.x*1.7+1.9*sin(p.y*.83)),sin(p.y*1.9+1.7*sin(p.x*.71+2.)));}",Bm=`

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
 float shK=4096./uShSize.x,texM=${n0(2*So.half)}/uShSize.x,rFar=${n0(Lm.max)}/texM;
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


  float w=mix(dmin,dz/n,.25)*${n0(So.far-So.near)}*${n0(Lm.tan)}/texM;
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
`,co=or+pi+`
uniform sampler2D uShMap;
uniform vec2 uShSize;
uniform float uShOn;
uniform float uShLite;
varying vec4 vShCoord;
${Bm}vec3 sceneShadeTint(float lit){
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
`,tx=`
float mossHash(vec3 p) { p = fract(p * .1031); p += dot(p, p.zyx + 31.32); return fract((p.x + p.y) * p.z); }
float mossNoise(vec3 p) { vec3 i = floor(p), u = fract(p); u = u * u * (3. - 2. * u);
  return mix(mix(mix(mossHash(i), mossHash(i + vec3(1., 0., 0.)), u.x), mix(mossHash(i + vec3(0., 1., 0.)), mossHash(i + vec3(1., 1., 0.)), u.x), u.y),
    mix(mix(mossHash(i + vec3(0., 0., 1.)), mossHash(i + vec3(1., 0., 1.)), u.x), mix(mossHash(i + vec3(0., 1., 1.)), mossHash(i + 1.), u.x), u.y), u.z); }
vec4 barkMoss(vec3 p, vec3 n, float shade, float low, float foot, float grain) {
  float patches = mossNoise(p * vec3(3.1, 1.7, 3.1)), up = smoothstep(-.10, .75, n.y); if (.55 * patches + .42 * low + .20 * up * low + .40 * (shade - .56) < .70) return vec4(0.);
  float lobes = mossNoise(p * vec3(13., 9., 13.) + 7.), torn = mossNoise(p * vec3(47., 30., 47.)), soft = max(.012, 1.6 * foot), fine = 1. - smoothstep(.004, .014, foot);
  float bed = .55 * patches + .42 * low + .20 * up * low + .40 * (shade - .56) + .20 * (lobes - .5) + .12 * fine * (torn - .5) + .10 * (grain - .5), on = smoothstep(.84 - soft, .84 + soft, bed);
  float crown = smoothstep(.0, .5, n.y) * .30 + .55 * lobes + .46 * fine * (torn - .5) + .9 * (bed - .84);
  float dab = mossNoise(p * vec3(31., 19., 31.) + 3.), tip = fine * smoothstep(.62 - soft, .62 + soft, dab + .30 * (torn - .5));
  vec3 deep = mix(vec3(.052, .078, .024), vec3(.036, .064, .028), tip), lit = mix(vec3(.106, .143, .034), vec3(.158, .196, .046), tip);
  return vec4(mix(deep, lit, smoothstep(.46 - soft, .46 + soft, crown)), on);
}

vec4 barkSod(vec3 p, float high, float grain, float foot) {
  float soft = max(.03, 5. * foot), torn = mossNoise(p * vec3(15., 5., 15.)), nap = mix(.5, mossNoise(p * vec3(52., 13., 52.)), 1. - smoothstep(.006, .016, foot));
  float edge = high + .34 * (torn - .5) + .30 * (nap - .5) + .12 * (grain - .5) - .10;
  return vec4(mix(vec3(.060, .104, .028), vec3(.128, .186, .042), smoothstep(.5 - soft, .5 + soft, .55 * nap + .45 * torn + .5 * (.8 - high))), smoothstep(.5 - 2. * soft, .5 + 2. * soft, edge));
}
`,ox=`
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
`,Dm="vec3(.97815,0.,.20791)",vs=`
#ifdef SHADE_AT_POINTS
${or}
uniform sampler2D uShMap; uniform vec2 uShSize; uniform float uShOn, uShLite; varying float vShade;
${Bm}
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
`;function Mo(e,t,n,o,{wind:r=!1,turf:a=!1,glass:s=!1,roof:c=!1,bark:m=!1,soft:p=!1,stiff:h=!1,skim:i=!1,trim:d=!1,returns:f=!1,leafy:u=!1,low:x=!1,houseCentre:v=null,bank:E=null,ground:M=null,sward:y=!1,breeze:g=null}={}){let S=!!e.userData.glints,w=e.onBeforeCompile,_=e.customProgramCacheKey.bind(e);e.onBeforeCompile=l=>{w(l),(a||m||d)&&(l.uniforms.uGardenBrush=Io()),c&&(l.uniforms.uLimeTile=oa.lime),l.vertexShader=l.vertexShader.replace("#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )","#if 1"),Object.assign(l.uniforms,{uSceneSun:t,uSceneLive:o,uShMatrix:n.matrix,uShMap:n.map,uShSize:n.size,uShOn:n.on,uShLite:n.lite}),d&&(l.uniforms.uHouseCentre={value:v},l.uniforms.uTimber=gi()),a&&M&&Object.assign(l.uniforms,M.uniforms),y&&=!!(a&&M&&E&&g),y&&(l.uniforms.uSward=Tm(),l.uniforms.uGustDir=g.gust,l.uniforms.uWindMean=g.spd),a&&M&&E&&Object.assign(l.uniforms,{uSea:E.level,uBankTime:E.time});let z=i&&E;z&&Object.assign(l.uniforms,{uSkimSea:E.level,uSkimTime:E.time});let b=a&&M&&!r;l.vertexShader=(y?Rm:"")+(b?`uniform vec4 uHomeFrame; uniform vec2 uHomeHalf, uTreeFoot;
`+hs+`
`:"")+`varying vec2 vSceneGround; varying vec3 vSceneNormal; varying vec3 vSceneWorld;
`+(c?`varying vec3 vRoofLocal, vSlopeNormal;
`:"")+(r?"":`uniform mat4 uShMatrix; varying vec4 vShCoord;
`)+l.vertexShader.replace("#include <project_vertex>",`${c?"vRoofLocal=position; vSlopeNormal=inverseTransformDirection(normalize(normalMatrix*vec3(0.,1.,position.z>-3.52?.886:-.886)),viewMatrix);":""}
   vSceneWorld=(modelMatrix*vec4(transformed,1.)).xyz;
   vSceneGround=vSceneWorld.xz;${y?" vCrest=meadowCrest(vSceneGround);":""}
   vSceneNormal=inverseTransformDirection(normalize(transformedNormal),viewMatrix);
   ${r?"":`vShCoord=uShMatrix*vec4((modelMatrix*vec4(transformed,1.)).xyz+vSceneNormal*${c?".012":i?"mix(.025,.062,1.-clamp(dot(vSceneNormal,uSceneSun),0.,1.))":".025"}${h?"+uSceneSun*.9":""},1.);`}
   ${b?`{
     vec2 d=vSceneGround-uHomeFrame.xy, out_=max(abs(vec2(dot(d,uHomeFrame.zw),dot(d,vec2(-uHomeFrame.w,uHomeFrame.z))))-uHomeHalf,0.);
     vec2 w=shadeWander(vSceneGround)*smoothstep(.9,2.4,length(out_))*smoothstep(1.,3.,distance(vSceneGround,uTreeFoot));
     vShCoord+=uShMatrix*vec4(w.x,0.,w.y,0.); }`:""}
   #include <project_vertex>`),(h||i)&&(l.vertexShader=`uniform vec3 uSceneSun;
`+l.vertexShader),m&&(l.vertexShader=`varying vec3 vWoodRest;
`+l.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
#ifndef WOOD_REST
#define WOOD_REST position
#endif
 vWoodRest=WOOD_REST;`),l.fragmentShader=`varying vec3 vWoodRest;
`+tx+ox+ad+l.fragmentShader,l.uniforms.uBarkTile=Qa.tile,l.uniforms.uBarkOn=Qa.on);let k=a&&M?`uniform mat4 uShMatrix;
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
`:"",B=`
   vec3 sceneKey=normalize(mix(vec3(.840,.242,.485),uSceneSun,uSceneLive));
   ${m?`{ vec3 skin=normalize(vSceneNormal),look=normalize(vSceneWorld-cameraPosition); if(dot(skin,look)>0.)skin=-skin;
     shFaces=max(sceneFacing(vSceneNormal,sceneKey),smoothstep(-.42,.12,dot(skin,sceneKey))*max(0.,dot(look,sceneKey))); }`:""}
   ${a||m||u||S?"":`shFaces=${c?"max(sceneFacing(vSlopeNormal,sceneKey),sceneFacing(vSceneNormal,sceneKey))":"sceneFacing(vSceneNormal,sceneKey)"};`}
   ${c?"shNear=1.;":""}
   float sceneVisibility=mix(1.,${a&&M?"apronShadow(vSceneGround)":i?"timberShadow()":m||h?"meadowShadowFast()":"meadowShadow()"},uSceneLive);
   ${a?"outgoingLight=sceneMeadowPigment(outgoingLight,vSceneGround);":""}
   ${y?"outgoingLight*=sward(vSceneGround,normalize(vSceneNormal),cameraPosition-vSceneWorld,vCrest);":""}
   ${a&&M?"earthSun=mix(1.,sceneVisibility,uSceneLive);outgoingLight=gardenContact(groundDirt(turfDepth(groundPaint(outgoingLight,vSceneGround),vSceneGround,dot(footTraffic(vSceneGround),vec2(.69,.31)),length(fwidth(vSceneGround))),vSceneGround,length(fwidth(vSceneGround))),vSceneGround);":""}
   ${a&&M&&E?"outgoingLight=paintBank(outgoingLight,vSceneWorld,length(fwidth(vSceneGround)));":""}
   ${m?`{ float f=sceneFacing(vSceneNormal,sceneKey)*sceneVisibility;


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
        if(hand>0.){ vec4 hewn=barkSkin(p,px_,py_,normalize(vSceneNormal),sceneKey,sceneFacing(vSceneNormal,sceneKey),sceneVisibility,own,away_); bark=mix(bark,hewn.rgb,hand); deep=hewn.a*hand; f=mix(f,barkSun,hand); }
        outgoingLight=mix(outgoingLight,mix(bark*vec3(1.10,1.06,1.)*mix(vec3(1.),glaze,.80*(1.-hand)),vec3(.178,.158,.063),foot*.30*(1.-hand)),laid); }
      if(intimate>.0) {
        float scale=1.-smoothstep(.005,.046,length(fwidth(p)));

        vec3 cut=p-vec3(29.70,5.36,-3.06), up=vec3(-.3600,.9253,.1200); float end=dot(cut,up);
        if(abs(end)<.30&&dot(cut,cut)<.16) {
          float ring=length(cut-end*up)+.012*(wood.r-.5), cap=smoothstep(.30,.62,dot(normalize(vSceneNormal),up))*(1.-smoothstep(.25,.32,ring))*smoothstep(-.24,-.16,end);
          float fibre=mossNoise(p*vec3(62.,9.,62.)); vec3 heart=mix(vec3(.300,.190,.112),vec3(.560,.395,.235),fibre)*(1.+.13*sin(250.*ring)*scale)*mix(1.,.66,smoothstep(.13,.24,ring));
          outgoingLight=mix(outgoingLight,heart,cap*intimate*.88);
        }
      }
      if(beside>0.){ float grain=mix(.5,mossNoise(barkWay(p)*vec3(47.,5.5,47.)+19.),1.-smoothstep(.008,.022,length(fwidth(p)))); vec4 cushion=barkMoss(p,normalize(vSceneNormal),1.-smoothstep(-.35,.45,dot(normalize(vSceneNormal),sceneKey)),1.-smoothstep(1.35,2.5,vSceneWorld.y),length(fwidth(p)),grain);

        float under=dot(outgoingLight,vec3(.3,.6,.1));
        outgoingLight=mix(outgoingLight,cushion.rgb*(.62+2.3*min(under,.30)),cushion.a*beside*.96);
        #ifdef USE_COLOR_ALPHA

        float sod=vSceneWorld.y<2.2?1.-vColor.a:0.;
        if(sod>.02){ vec4 turf_=barkSod(p,sod,grain,length(fwidth(p))); outgoingLight*=1.-.38*beside*turf_.a*(1.-smoothstep(.5,.6,turf_.a)); outgoingLight=mix(outgoingLight,turf_.rgb*(.55+2.2*min(dot(outgoingLight,vec3(.3,.6,.1)),.30)),smoothstep(.5,1.,turf_.a)*beside); }
        #endif
      }
      outgoingLight *= mix(1.,(.46+.80*f)*sceneShadowContrast(f),uSceneLive);

      vec3 look=normalize(vSceneWorld-cameraPosition), skin=normalize(vSceneNormal); if(dot(skin,look)>0.)skin=-skin;
      float graze=1.-min(1.,-dot(skin,look)), against=max(0.,dot(look,sceneKey));
      float rim=smoothstep(.58,1.,graze)*smoothstep(-.42,.12,dot(skin,sceneKey))*against*against*mix(.6,1.,sceneVisibility)*(1.-smoothstep(14.,38.,distance(cameraPosition,vSceneWorld)));
      outgoingLight+=rim*(.30+1.2*splitBark.g)*vec3(.74,.37,.10); }`:p?`{ float f=sceneFacing(vSceneNormal,sceneKey)*sceneVisibility;
      outgoingLight *= mix(1.,(.80+.28*f)*mix(.86,1.,smoothstep(0.,.85,f)),uSceneLive);

      vec3 look=vSceneWorld-cameraPosition, toEye=vSceneNormal/max(length(vSceneNormal),1e-4);
      if(dot(toEye,look)>0.)toEye=-toEye;

      float dyed=vCloth.w<2.5||vCloth.w>5.5&&vCloth.w<6.5?1.:0., turn=dot(toEye,${Dm})*sign(dot(sceneKey,${Dm}))*step(1.5,vCloth.w);
      outgoingLight*=mix(vec3(1.),vec3(1.)+turn*mix(vec3(.11,.10,.08),vec3(.20,.27,.30),dyed),uSceneLive);
      float through=smoothstep(.02,.62,-dot(toEye,sceneKey))*step(1.5,vCloth.w)*(1.-.42*(1.-smoothstep(.017,.026,vCloth.z)));
      outgoingLight*=mix(vec3(1.),mix(vec3(1.),vec3(2.05,1.90,1.62),through),uSceneLive); }`:u?`{
      float up=sceneFacing(vSceneNormal,sceneKey);${x?" up=mix(sceneFacing(vec3(0.,1.,0.),sceneKey),up,mix(.25,1.,sceneVisibility));":""}
      vec3 sunlit=sceneSurfaceLight(up,1.)*sceneShadeTint(up);
      vec3 sunk=sceneTurfLight(sceneVisibility)*sceneTurfTint(sceneVisibility)/(sceneTurfLight(1.)*sceneTurfTint(1.));

      float against=max(0.,dot(normalize(vSceneWorld-cameraPosition),sceneKey));
      float through=against*against*against*sceneVisibility;
      outgoingLight*=mix(vec3(1.),sunlit*mix(vec3(1.),sunk,.86)*(1.+through*vec3(.46,.42,.22))${x?"*mix(vec3(1.08,.99,.93),vec3(1.),sceneVisibility)":""},uSceneLive); }`:`outgoingLight *= mix(1.,${a?"sceneTurfLight(sceneVisibility)":"sceneSurfaceLight(sceneFacing(vSceneNormal,sceneKey),sceneVisibility)"},uSceneLive);
      outgoingLight *= mix(vec3(1.),${a?"sceneTurfTint(sceneVisibility)":"sceneShadeTint(sceneFacing(vSceneNormal,sceneKey)*sceneVisibility)"},uSceneLive);
      ${a&&M?"outgoingLight*=mix(vec3(1.),vec3(1.24,.965,.78),earthLaid*(1.-earthSun));      // (V781: earth in shade goes umber; by the grass's own cool tint it was wet cement)":""}`}
   ${f?"{ vec3 en_=normalize(vSceneNormal); float along_=dot(vSceneWorld.xz-vec2(0.,-1.),vec2(.644,-.765)), end_=max(smoothstep(.6,.8,abs(dot(en_,vec3(.644,0.,-.765)))),.75*smoothstep(.5,.9,-en_.y)*smoothstep(6.30,6.44,abs(along_-1.466))); outgoingLight*=mix(vec3(1.),vec3(.45,.42,.45),end_*(1.-smoothstep(.05,.45,sceneFacing(vSceneNormal,sceneKey)*sceneVisibility))*uSceneLive); }":""}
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
    ${yo.has("house")?Ju:""}

    ${ed}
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
   ${z?"outgoingLight=waterLight(outgoingLight,vSceneWorld,normalize(vSceneNormal),sceneKey,smoothstep(-17.2,-18.6,vSceneWorld.z));":""}
  `,W=s?"vec2 q = vGlassUv;":"#include <opaque_fragment>";l.fragmentShader=(y?`#define TURF_THIN 1.
varying float vCrest;
`:"")+"uniform vec3 uSceneSun; uniform float uSceneLive; varying vec2 vSceneGround; varying vec3 vSceneNormal; varying vec3 vSceneWorld;"+(d?yi+" uniform vec3 uHouseCentre;":"")+(c?" varying vec3 vRoofLocal, vSlopeNormal;"+Si+rr+hi+v1:"")+`
`+co+(a&&M?zn:"")+(a&&M&&E?R1:"")+(y?Am:"")+(z?_m:"")+k+T+l.fragmentShader.replace(W,B+W)},e.customProgramCacheKey=()=>_()+"-scene-light-v713b-"+(c?"hw-":"")+(h?"stiff-":"")+(i?"skim-":"")+(u?"leafy-":"")+(x?"low-":"")+(S?"glints-":"")+(y?"sward-":"")+(f?"returns-":"")+[r,a,s,c,m,p,d,!!M,!!(a&&M&&E)].join("-"),e.needsUpdate=!0}function Cm(e,t=""){return/home|tree|bench|clothes/.test(e)||/^WEB_HM_(home|bench|clothes|shore)_/.test(t)||/^WEB_Illustrated(Bark|Leaf)/.test(t)||/^WEB_petal_/.test(t)}var r0=`float sceneTurfHill(vec2 q){ return .5+.5*sin(2.3*q.x+1.7*sin(1.1*q.y+.6*q.x))*sin(2.6*q.y-1.4*sin(.9*q.x-.7*q.y)); }
`,Hm=co.slice(co.indexOf("vec3 sceneTurfTint("),co.indexOf("float sceneFacing("));function Wm(e,t,n,o,r){let a=[],s=[],c=[],m=[],p=[-1,1],h=2477,i=()=>(h=Math.imul(h,1664525)+1013904223>>>0)/4294967296;function d(f,u){let x=z1(f,u),v=Z1(f,u);if(x>.46||i()+.92*x>1.13*v-.28||sa(f,u,n,o)<.63)return;let E=e(f-.18,u)-e(f+.18,u),M=e(f,u-.18)-e(f,u+.18),y=Math.atan2(M,E),g=y+.8*(i()-.5),S=Math.cos(y),w=Math.sin(y),_=.62+.25*v+.36*i(),l=new Ie(6260064),z=new Ie(13752944).lerp(new Ie(10009956),i());for(let b=0;b<4;b++){let k=g+(b-1.5)*.69+.46*(i()-.5),T=Math.cos(k),B=Math.sin(k),W=(i()-.5)*.11,D=.34+.16*i(),H=f-S*D-w*W,R=u-w*D+S*W,A=e(H,R),L=A-.017;if(!(A>.062))continue;let C=_*(.094+.097*i()),N=_*(.154+.184*i()),V=_*(.0042+.0034*i()),U=(.95+.2*i())*C,Q=Math.min(.57,Math.sqrt(2.2*U)),X=z.clone().multiplyScalar(.85+.32*i()),J=l.clone().lerp(X,.26),re=l.clone().lerp(X,.61),ae=a.length/3,ne=b%2?.6:-.6,Z=(oe,se,ee,te,G)=>{let F=ee+ne*oe*(1-G)*.28;a.push(H+T*oe-B*F,L+se+ne*ee,R+B*oe+T*F);let P=ee<0?.89:1.06;s.push(te.r*P,te.g*P,te.b),c.push(H,L,R,G*Q)};for(let oe of p)Z(0,0,oe*V*.12,l,0);for(let oe of p)Z(.23*N,.41*C,oe*V*.89,J,.33);for(let oe of p)Z(.56*N,.755*C,oe*V*.53,re,.66);Z(N,U,0,X,1);for(let oe=ae;oe<ae+4;oe+=2)m.push(oe,oe+2,oe+1,oe+1,oe+2,oe+3);m.push(ae+4,ae+6,ae+5)}}if(r){let{N:f,x0:u,z0:x,cw:v,ch:E,h:M}=r,y=.0225;for(let g=0;g<f-1;g++)for(let S=0;S<f-1;S++){let w=S+f*g,_=M[w],l=M[w+1],z=M[w+f],b=u+(S+.5)*v,k=x+(g+.5)*E;_<y!=l<y&&d(b+v*(y-_)/(l-_),k),_<y!=z<y&&d(b,k+E*(y-_)/(z-_))}}return xs(a,s,c,m,t,"path_grass")}function xs(e,t,n,o,r,a,s=null){let c=new Oe;c.setAttribute("position",new $e(e,3)),c.setAttribute("color",new $e(t,3)),c.setAttribute("baseAndT",new $e(n,4)),c.setIndex(o);let m=new Float32Array(e.length);for(let i=1;i<m.length;i+=3)m[i]=1;c.setAttribute("normal",new ge(m,3));let p=new wt({side:Ze,vertexColors:!0});p.customProgramCacheKey=()=>s?"verge-near-"+s:"verge",p.onBeforeCompile=i=>{i.fragmentShader&&(i.fragmentShader=i.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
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
${s?`      transformed.xz=mix(transformed.xz,base.xz,smoothstep(${s[0].toFixed(1)},${s[1].toFixed(1)},distance(cameraPosition,base)));`:""}

    `)};let h=new _e(c,p);return h.name=a,h}var{sin:Wn,cos:Lr,PI:Fm,hypot:nx,sqrt:rx}=Math,ll=2*Fm,Pm=[9,17],Nm=[6,18],ax=[[0,.16,1,-.08,.24],[0,.27,-1,-.08,.22],[0,.4,1,-.1,.32],[0,.43,1,.02,.2],[0,.6,-1,-.1,.3],[0,.73,1,-.08,.26],[0,.84,-1,-.06,.24],[1,.16,-1,.02,.22],[1,.36,1,.02,.26],[1,.4,1,.04,.16],[1,.62,-1,.02,.24],[1,.8,1,.02,.22]];function sx([e,t,n,o]){let r=e?j1:$1,a=Math.min(r.length-2,Math.floor(t*(r.length-1))),s=r[a],c=r[a+1],m=nx(c[0]-s[0],c[1]-s[1])||1,p=n*(I1(t*18,e)*.92+.2+o);return[s[0]-(c[1]-s[1])/m*p,s[1]+(c[0]-s[0])/m*p]}var fl=[[0,0],[.4,.34],[.47,.7],[.25,.98],[0,.84],[-.25,.98],[-.47,.7],[-.4,.34]];function Om(e,t,n=()=>!1,o=!1){let r=764,a=()=>{r=r+1831565813|0;let u=Math.imul(r^r>>>15,1|r);return u=u+Math.imul(u^u>>>7,61|u)^u,((u^u>>>14)>>>0)/4294967296},s=[],c=[],m=[],p=[],h=(u,x,v,E,M,y)=>(s.push(u,x,v),c.push(...E),m.push(...M,y),s.length/3-1),i=0,d=0;for(let u of ax){let[x,v]=sx(u),E=u[4],M=Math.round(E*E*(o?520:1050));for(let y=0;y<M;y++){let g=rx((y+.5)/M),S=y*2.39996+.5*a(),w=1+.22*Wn(3*S+x)+.12*Wn(5*S+v),_=x+E*g*w*Lr(S)*1.2,l=v+E*g*w*Wn(S),z=e(_,l);if(z==null||z<.1||n(_,l,.06))continue;let b=g<.8&&a()<.035,k=(b?.12:.02+.058*(1-g*g))*(.8+.4*a()),T=[_,z,l],B=a()*ll,W=.86+.28*a(),D=a()<.1?1:0,H=.035*Lr(B),R=.035*Wn(B),A=_+H,L=z+k,C=l+R,N=h(_-.0022*Wn(B),z-.01,l+.0022*Lr(B),[.05,.11,.035],T,0),V=h(_+.0022*Wn(B),z-.01,l-.0022*Lr(B),[.05,.11,.035],T,0),U=h(A,L,C,[.17,.3,.09],T,.5);if(p.push(N,V,U),b){d++;let oe=.0125,se=3,ee=7,te=s.length/3;for(let G=0;G<=se;G++)for(let F=0;F<ee;F++){let P=G/se*Fm*.92,q=F/ee*ll+G*.45,j=oe*Wn(P+.06)*(1+.2*((F+G)%2)),ce=G/se;h(A+j*Lr(q),L+oe*(1-Lr(P))-.004,C+j*Wn(q),[.52+.28*ce,.42+.32*ce,.36+.26*ce],T,.5)}for(let G=0;G<se;G++)for(let F=0;F<ee;F++){let P=te+G*ee+F,q=te+G*ee+(F+1)%ee;p.push(P,q,P+ee,q,q+ee,P+ee)}continue}i++;let Q=(.036+.017*a())*(1-.18*g),X=.1+.22*a(),J=bi(_,l),re=(oe,se,ee)=>[oe*W*(.4+.34*J),se*W*(.58+.3*J),ee*W*(.95+.1*J)],ae=re(.145,.265,.06),ne=re(.262+.05*D,.425,.1-.02*D),Z=re(.34,.49,.19);for(let oe=0;oe<3;oe++){let se=B+oe/3*ll+.12*(a()-.5),ee=Lr(se),te=Wn(se),G=(q,j,ce,de)=>h(A+Q*(ee*j-te*q),L+Q*ce,C+Q*(te*j+ee*q),de,T,.5),F=s.length/3,P=G(0,.52,X*.52-.1,Z);for(let[q,j]of fl)G(q,j,X*j+.22*Math.abs(q)-.16*j*j,j<.05?ae:ne);for(let q=0;q<fl.length;q++)p.push(P,F+1+q,F+1+(q+1)%fl.length)}}}let f=xs(s,c,m,p,t,"path_clover",o?Nm:Pm);return f.userData.within=(o?Nm:Pm)[1],f.userData.leaves=i,f.userData.heads=d,f}var fr={x:-7.86,z:-19.78,half:[.622,2.778]};function ix(e,t){let n=e-fr.x,o=t-fr.z;return Math.hypot(dl(0,Nn(.849*n+.529*o)-fr.half[0]),dl(0,Nn(.529*n-.849*o)-fr.half[1]))}function cx(e,t,n){let o=ix(e,t),r=Pn(1,dl(0,(n-.036)/.014));if(o<.01||o>.72||!r)return 0;for(let[a,s]of K1)if((e-a)**2+(t-s)**2<.52**2)return 0;return r*(.8+.2*Pn(1,o/.45))}var{min:Pn,max:dl,abs:Nn,sin:Ko,cos:pn,sqrt:a0,PI:s0}=Math,lx=.62;function ul(e,t){return Nn(e-kn.x)<kn.w/2+.2&&t>0||Nn(e-1.466)<1.16&&t<-7?0:t>0&&Pn(Nn(e+1.921),Nn(e-5.838))<.62?.55:1}var fx=[new Ie(9075524),new Ie(15519882)],i0=[new Ie(2050616),new Ie(4160076)],ux=[new Ie(2906680),new Ie(7117388)],dx=[new Ie(3959354),new Ie(10927458)],Dr=(e,t,n)=>{let o=bi(e,t);return n<.25+.62*(1-o)?n<.55*(1-o)?i0:ux:dx},mx=[28,44];function gs(e,t,n=t){let o=[],r=[],a=[],s=[],c=()=>(e=Math.imul(e,1664525)+1013904223>>>0)/4294967296;function m(h,i,d,f,u,x,v,E,[M,y],g,S=!1){let w=o.length/3,_=-u,l=f,z=.86+.28*c(),b=(B,W)=>{let D=E*B*B,H=v*W*(B<.01?.45:1),R=M.clone().lerp(y,S?Pn(1,B*1.7):B**1.2);o.push(h+f*D+_*H,i+x*B*(1-.13*B*E/x),d+u*D+l*H);let A=z*(W<0?.9:1.05)*(.78+.22*Pn(1,B*2.4));r.push(R.r*A,R.g*A,R.b*A),a.push(h,i,d,B*g)},k=S?t?[[0,1],[.36,1],[.76,.66]]:[[0,1],[.2,.84],[.42,1],[.66,.86],[.86,.46]]:n?[[0,1],[.4,1],[.74,.6]]:[[0,1],[.22,.92],[.44,1],[.66,.78],[.84,.44]];for(let[B,W]of k)b(B,-W),b(B,W);b(1,0);let T=w+k.length*2-2;for(let B=w;B<T;B+=2)s.push(B,B+2,B+1,B+1,B+2,B+3);s.push(T,T+2,T+1)}return{rand:c,blade:m,sown:(h,i,d=t?mx:null)=>{let f=xs(o,r,a,s,h,i,d),u=f.geometry.index;return f.userData.lod={near:u,far:new ge(new u.array.constructor(0),1),on:"near"},f}}}function qm(e,t,n,o=!1,r=!1,a=[]){let s=new ze().fromArray(n).invert(),c=new $,m=new $,{rand:p,blade:h,sown:i}=gs(4127,o,!0),{x:[d,f],z:[u,x]}=At,v=(y,g,S,w,_,l,z,b,k=!0)=>{c.set(y,0,g).applyMatrix4(s);let T=e(c.x,c.z),B=T+pc(c.x,T,c.z,n)-.03;m.set(S,0,w).transformDirection(s),h(c.x,B,c.z,m.x,m.z,_,l*(o?1.25:1),_*z,b??Dr(c.x,c.z,p()),Pn(.42,a0(_)*.62),k)};for(let[y,g,S,w,_,l,z]of[[d,x,1,0,0,1,f-d],[d,u,1,0,0,-1,f-d],[d,u,0,1,-1,0,x-u],[f,u,0,1,1,0,x-u]]){let b=(T,B)=>[y+S*T+_*B,g+w*T+l*B],k=T=>.5+.3*Ko(T*2.3+y*3+g)+.2*Ko(T*5.9+g*2);for(let T=-.04;T<z+.04;T+=(o?.05:.03)*(.5+p())){let[B,W]=b(T,.005+.1*p()),D=ul(B,W),H=(p()-.5)*2.5,R=k(T);D&&v(B,W,_*pn(H)+S*Ko(H),l*pn(H)+w*Ko(H),.07+.115*R*R*(.4+p())+.035*p(),.01+.008*p(),.45+.6*p(),p()<.72?i0:null)}for(let T=.3*p();T<z;T+=.3+1.05*p()*p()+.25*p()){let[B,W]=b(T,.03+.1*p()),D=ul(B,W),H=p()*p(),R=3+Math.round(5*H+1.5*p()),A=(.18+.24*H)*(.55+.45*D),L=p()<.12,C=(p()-.5)*.9;if(D)for(let N=0;N<R;N++){let V=(N+.5)/R-.5,U=C+V*s0*.8+(p()-.5)*.3,Q=L&&N===1,X=A*(1-.9*V*V)*(.78+.4*p())*(Q?1.3:1),J=.1*V*(1+H);v(B+S*J,W+w*J,_*pn(U)+S*Ko(U),l*pn(U)+w*Ko(U),X,Q?.0032:.0085+.0065*p(),Q?.22:.42+.8*Nn(V)+.25*p(),Q?fx:null,!Q)}}for(let T=0,B=Math.round(z*(o?9:14));T<B;T++){let W=-.5+(z+1)*p(),D=.12+lx*p(),[H,R]=b(W,D),A=2*s0*p(),L=p();!ul(H,R)||l>0&&Nn(H-kn.x)<kn.w/2+.4+.5*D||l<0&&Nn(H-1.466)<1.3||v(H,R,pn(A),Ko(A),(.13+.15*L)*(.7+.55*D),.0075+.006*L,.4+.6*p(),null)}}let E=5167,M=()=>(E=Math.imul(E,1664525)+1013904223>>>0)/4294967296;if(o)for(let y=0;y<110;y++){let g=y%2?1:-1,S=y%10<2,w=S?.78+.46*M():.955+.36*M(),_=1.466+g*w,l=u-.012-(S?.045:.72)*M(),z=M()*(S?.3:1.1),b=M();c.set(_,0,l).applyMatrix4(s);let k=e(c.x,c.z),T=k+pc(c.x,k,c.z,n)-.03,B=.1+.1*b;m.set(g*pn(z),0,-Math.abs(Ko(z))).transformDirection(s),h(c.x,T,c.z,m.x,m.z,B,(.0065+.005*b)*1.45,B*(.35+.55*M()),Dr(c.x,c.z,M()),Pn(.42,a0(B)*.62),!0)}if(r)for(let y=0,g=o?1700:2500;y<g;y++){let S=(2*p()-1)*(fr.half[0]+.8),w=(2*p()-1)*(fr.half[1]+.8),_=fr.x+.849*S+.529*w,l=fr.z+.529*S-.849*w,z=2*s0*p(),b=p(),k=p(),T=p(),B=e(_,l),W=cx(_,l,B);if(!W)continue;let D=W*(.1+.13*k);h(_,B-.012,l,pn(z),Ko(z),D,(.0058+.005*k)*(o?1.3:1),D*(.4+.6*T),Dr(_,l,b),Pn(.42,a0(D)*.62),!0)}for(let[y,,g]of a)for(let S=0,w=o?20:28;S<w;S++){let _=2*s0*(S+p())/w,l=.08+.115*p()*p(),z=y+l*pn(_),b=g+l*Ko(_),k=(.07+.12*p())*(1.1-1.6*(l-.08))*(.88+.24*pn(_-3.6)),T=p();h(z,e(z,b)-.03,b,pn(_+.5*(p()-.5)),Ko(_+.5*(p()-.5)),k,(.0062+.0056*p())*(o?1.25:1),k*(.36+.6*p()),Dr(z,b,T),Pn(.42,a0(k)*.62),!0)}return i(t,"wall_grass")}var{hypot:ys,min:Br,max:ws,sqrt:Im}=Math,Gm=[.866,.5],px=[12,20],hx=[new Ie(8747584),new Ie(14206592)];function vx(e,t,n,o=.045){let r=[],a=new Float32Array(e.length/3).fill(NaN),s=m=>{if(a[m]!==a[m]){let p=e[m*3+1];a[m]=p>Vt[1]+1.2?9:p-(n(e[m*3],e[m*3+2])??p-9)}return a[m]},c=0;for(let m=0;m<t.length;m+=3){let p=[t[m],t[m+1],t[m+2]],h=p.map(s);if(Br(...h)>.012||ws(...h)<.012)continue;let i=[];for(let S=0;S<3;S++){let w=p[S],_=p[(S+1)%3],l=h[S]-.012,z=h[(S+1)%3]-.012;if(l<0==z<0)continue;let b=l/(l-z);i.push([0,1,2].map(k=>e[w*3+k]+b*(e[_*3+k]-e[w*3+k])))}if(i.length<2)continue;let[d,f,u]=p.map(S=>[e[S*3],e[S*3+1],e[S*3+2]]),x=f.map((S,w)=>S-d[w]),v=u.map((S,w)=>S-d[w]),E=x[1]*v[2]-x[2]*v[1],M=x[0]*v[1]-x[1]*v[0],y=ys(E,M);if(y<1e-9)continue;E/=y,M/=y;let g=ys(i[1][0]-i[0][0],i[1][2]-i[0][2]);for(c+=g;c>=o;c-=o){let S=g?Br(1,ws(0,1-c/g)):0;r.push([i[0][0]+S*(i[1][0]-i[0][0]),i[0][2]+S*(i[1][2]-i[0][2]),E,M])}}return r}function Um(e,t,n,o=!1){let{rand:r,blade:a,sown:s}=gs(8271,o),c=vx(e.geometry.attributes.position.array,e.geometry.index.array,t,o?.085:.044);for(let[p,h,i,d]of c){let f=ys(p-Vt[0],h-Vt[2]),u=Br(1,ws(0,(f-.75)/.8)),x=i*Gm[0]+d*Gm[1],v=1+(r()<.45+.55*u?1:0)+(r()<.55*u?1:0);if(!(r()<.26*(1-u)))for(let E=0;E<v;E++){let M=.004+.05*r()*r(),y=.05*(r()-.5),g=p+i*M-d*y,S=h+d*M+i*y,w=t(g,S);if(w==null)continue;let _=r()<.16+.34*u?-1:1,l=(r()-.5)*1.5,z=ys(_,l),b=(i*_-d*l)/z,k=(d*_+i*l)/z,T=(.06+.075*r()+.05*u*r())*(_<0?.85:1),B=(.006+.0048*r())*(o?1.3:1);a(g,w-.012,S,b,k,T,B,T*(.4+.55*r()),r()<.015?hx:x+.5*(r()-.5)>.05?Dr(g,S,.62*r()):i0,Br(.3,Im(T)*.5),!0)}}for(let p=0,h=o?44:120;p<h;p++){let i=6.2832*r(),d=.55+1.42*r()**.7,f=Vt[0]+d*Math.cos(i),u=Vt[2]+d*Math.sin(i),x=3+(r()*3|0),v=6.2832*r(),E=r();for(let M=0;M<x;M++){let y=v+(M/x-.5)*2.4+.3*r(),g=f+.035*Math.cos(y),S=u+.035*Math.sin(y),w=t(g,S),_=(.075+.085*E)*(.75+.5*r());w!=null&&a(g,w-.012,S,Math.cos(y),Math.sin(y),_,(.007+.005*r())*(o?1.3:1),_*(.45+.5*r()),Dr(g,S,.75*r()),Br(.3,Im(_)*.5),!0)}}let m=s(n,"root_grass",px);return m.userData.points=c.length,m}function Vm(e,t){let n=e.geometry.attributes.position,o=e.geometry.attributes.color;for(let r=0;r<n.count;r++){let a=n.getY(r);if(a>Vt[1]+.9)continue;let s=t(n.getX(r),n.getZ(r));if(s==null)continue;let c=Br(1,ws(0,(ys(n.getX(r)-Vt[0],n.getZ(r)-Vt[2])-.5)/.6));o.setW(r,Br(1,ws(0,(a-s)/(.13+.07*c))))}o.needsUpdate=!0}var jm=e=>[[7314e3,11586674],[6525512,9680990]].map(([t,n])=>[new Ie(t).multiplyScalar(1+.5*e),new Ie(n).multiplyScalar(1+.7*e)]),xx=jm(.42),gx=jm(.06),{min:$m,max:ml,sin:yx,cos:wx,sqrt:bx,PI:Sx}=Math,Aa={f:[-3.1,3.2],r:[-3.2,2.6]};function Mx(e,t,n){let{things:o,feet:r,edge:a}=Yi(e,t),s=$m(1,ml(0,(n-.07)/.1));return o<.015||a>.16||!s?0:s*(.66+.34*$m(1,ml(0,(a+.3)/.55)))*(r<0?.55:1)}function Km(e,t,n=!1){let{rand:o,blade:r,sown:a}=gs(7841,!0),s=n?8200:14500;for(let c=0;c<s;c++){let m=Ue.x+Aa.f[0]+(Aa.f[1]-Aa.f[0])*o(),p=Ue.z+Aa.r[0]+(Aa.r[1]-Aa.r[0])*o(),h=2*Sx*o(),i=o(),d=o(),f=o(),u=o(),x=e(m,p),v=x==null?0:Mx(m,p,x);if(!v||u>1.1-4*ml(0,Yi(m,p).edge))continue;let E=v*(.065+.065*d);r(m,x-.006,p,wx(h),yx(h),E,(.0064+.005*d)*(n?1.4:1),E*(.36+.6*f),(Yi(m,p).edge<-.24+.16*u?xx:gx)[i>.45?0:1],.3*bx(E),!0)}return a(t,"camp_grass")}var Xm=`


float sideDabs(vec2 p, float px) {
  vec2 at = (p - vec2(5.35, 1.95)) / vec2(1.75, 1.70); at = vec2(at.x + .30 * at.y, at.y); float heap = exp(-dot(at, at));
  float way = .5 * (hwNoise(p * .9 + vec2(0., 4.)) - .5), cloud = .62 * hwNoise(vec2(p.x * .62 + way, p.y * .95 - way)) + .38 * hwNoise(vec2(p.x * 1.7 + 9., p.y * 2.3 + way));
  return (.032 + .37 * heap) * (.35 + 1.3 * cloud) * smoothstep(.10, .45, p.y);
}
`;var Ex=yo.has("house"),Ym={front:4.24,rear:4.28};function Zm(e,t,n,o,r,a,s){let c=p=>new t.Color(...p.map(h=>h/255)).convertSRGBToLinear(),m={uPlasterCenter:{value:new t.Vector3(...n.center)},uPlasterLit:{value:c(n.lit_srgb)},uFrontLit:{value:c(n.front_lit_srgb||n.lit_srgb)},uPlasterShade:{value:c(n.shade_srgb)},uRearShade:{value:c(n.rear_shade_srgb)},uPlasterMedian:{value:c(n.source_median_srgb)},uWearBounds:{value:new t.Vector4(...n.weathered_corners)},uSideTextureStrength:{value:n.side_texture_strength??.22},uGablePaint:{value:e.name.startsWith("WEB_HM_home_plaster_38")?1:0},uGableMedian:{value:c([127,128,110])},uPlasterSun:o,uPlasterLive:s,uWallSun:Jn,uNoSun:er,uLimeTile:oa.lime,uWallTile:Gt,uShMatrix:r.matrix,uShMap:r.map,uShSize:r.size,uShOn:r.on,uShLite:r.lite,uHwOpen:so.rect,uHwOpenSpan:so.span,uHwOpenNo:so.no,uHwOpenKind:so.kind};Za.sun=o,Za.live=s,e.onBeforeCompile=p=>{Object.assign(p.uniforms,m),p.vertexShader=`uniform mat4 uShMatrix; uniform vec4 uWearBounds; varying float vQuietSide; uniform vec3 uPlasterCenter; varying vec4 vShCoord;
      varying vec3 vPlasterWorld; varying vec3 vPlasterNormal; varying vec3 vPlasterLocal; varying float vWallAxis;
`+p.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
      vPlasterWorld=(modelMatrix*vec4(position,1.0)).xyz;
      vPlasterLocal=vec3(position.x,-position.z,position.y);





      vWallAxis=abs(normal.x)>abs(normal.z) ? 1. : 0.;
      vQuietSide=(abs(normal.x)>.75 && position.x<uWearBounds.x+.10) ? 1. : 0.;
      vec3 wallNormal=abs(normal.x)>abs(normal.z) ? vec3(sign(normal.x),0.,0.) : vec3(0.,0.,sign(normal.z));
      if(abs(normal.y)>.9) wallNormal=vec3(0.,sign(normal.y),0.);
      vPlasterNormal=inverseTransformDirection(normalize(normalMatrix*wallNormal),viewMatrix);
      vec3 radial=vec3(vPlasterWorld.x-uPlasterCenter.x,0.,vPlasterWorld.z-uPlasterCenter.z);
      if(dot(vPlasterNormal,radial)<0.)vPlasterNormal=-vPlasterNormal;
      vShCoord=uShMatrix*vec4(vPlasterWorld,1.0);   // (the house's bend is added after this, web/src/main.js)`),p.fragmentShader=p.fragmentShader.replace("#include <map_fragment>",`
      #ifdef USE_MAP


      vec4 paint=plasterPaint(map,vMapUv); float run=max(uGablePaint,step(.5,vWallAxis));
      if(run>0.) paint.rgb=mix(paint.rgb,mix(softPic(map,vMapUv,6.+2.5*uGablePaint).rgb,paint.rgb,.20),run);
      diffuseColor*=paint;
      #endif`),p.fragmentShader=`
      vec4 plasterPaint(sampler2D pigmentMap,vec2 uv){


        return texture2D(pigmentMap,uv);
      }
      uniform mat4 uShMatrix; vec4 plasterSh;
      uniform vec3 uPlasterCenter,uFrontLit,uPlasterLit,uPlasterShade,uRearShade,uPlasterMedian,uPlasterSun;
      uniform float uPlasterLive,uSideTextureStrength,uGablePaint,uWallSun; uniform vec3 uGableMedian; uniform float uNoSun; varying float vQuietSide; uniform vec4 uWearBounds; varying vec3 vPlasterWorld,vPlasterNormal,vPlasterLocal; varying float vWallAxis;
`+Si+hi+rr+Zu+na+Xm+Xu+Ec+a.replaceAll("vShCoord.xyz/vShCoord.w","plasterSh.xyz/plasterSh.w")+p.fragmentShader.replace("#include <opaque_fragment>",`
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
      ${Qu}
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
      ${Ex?`{




        float zb=vPlasterLocal.z, fw=max(.021,fwidth(zb));
        float eaveEdge=mix(mix(${Ym.rear},${Ym.front},front),4.16,smoothstep(.055,.14,fw));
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
      #include <opaque_fragment>`)},e.customProgramCacheKey=()=>"limewash-relief"}var _x={z:.958,top:4.55},zx={z:.99,top:4.538};function Qm({v:e,tri:t,grain:n}){let o=Go[0],r=(o.x[0]+o.x[1])/2,a=9794382,s=7096885,c=(d,f,u,x,v)=>{t(d,f,u,v),t(d,u,x,v)};function m(d,f,u,x,v,E,M,y,g,S,w=!1){let _=b=>[[-1,-1],[1,-1],[1,1],[-1,1]].map(([k,T])=>{let B=k*v/2,W=T*E/2,D=d(f+B,u+W,x+b);return D.uv=w?[W+u,B+f+b,.8]:[B+f,W+u+b,.8],D}),l=_(0),z=_(M);n(b=>b.uv),c(...z,y),c(...l.slice().reverse(),g);for(let b=0;b<4;b++){let k=(b+1)%4;c(l[b],l[k],z[k],z[b],b===2?S:g)}n(null)}function p(d,f){let u=-6.91+.558*f,x=4.218,v=.683*f,E=(l,z=0)=>{let b=.043-z;return[d(u-b,x+z,l),d(u+b,x+z,l),d(u+b,x+.144,l),d(u-b,x+.144,l)]},M=E(.01),y=E(.244),g=E(.25,.005);for(let l of[0,1,3]){let z=(l+1)%4;n(b=>[b.z+v,(l?b.y:b.x)+.59*v,.8]),c(M[l],M[z],y[z],y[l],s),c(y[l],y[z],g[z],g[l],a)}let S=.33*Math.sin(f*2.64);n(l=>{let z=l.x-r-u,b=z/.038+S;return[v+1.6*z,.37*v+.87*(l.y-x)-.016*b*b,.9]});let w=g[0],_=g[3];for(let l=1;l<=4;l++){let z=g[0].clone().lerp(g[1],l/4),b=g[3].clone().lerp(g[2],l/4);c(w,z,b,_,a),w=z,_=b}n(null)}function h(){let d=(f,u,x)=>e(r+f,u,o.hinge[1]+x);for(let f=0;f<23;f++)p(d,f);i(e,_x)}function i(d,{z:f,top:u}){let x=-5.355,v=0;for(;x<8.285;){let E=Math.min(.36+.13*(.5+.5*Math.sin(v*2.39)),8.285-x),M=u+.006*Math.sin(v*1.73),y=.004*Math.sin(v*3.1+.6);m(d,x+E/2,(M+u-.08)/2,f-.03+y,E+.001,M-u+.08,.03,[10324588,10982517,9732452][v%3],8219731,11574396),x+=E,v++}m(d,1.465,u-.041,f-.1,13.2,.16,.012,3023128,3023128,3023128)}return{porch:h,rear:()=>i((d,f,u)=>e(2.93-d,f,-7.025-u),zx)}}function Jm(e){for(let t=0;t<e.count;t++){let n=e.getZ(t),o=e.getY(t),r=Math.min(5.36-.8167*n,11.108+.8167*n)-.085;o>r&&o>4.3&&e.setY(t,r)}}var Fn={y:[4.25,4.48],z:[-8.11,-7.76],x:[-4.89,7.82]},Ra={v:.508,height:.056,run:.42};function e2(e){let{position:t,uv:n}=e.attributes,o=e.index,r=new Set,a=new Set;for(let c=0;c<o.count;c+=3){let m=[o.getX(c),o.getX(c+1),o.getX(c+2)],p=m.every(h=>(t.getX(h)<-4.95||t.getX(h)>7.87)&&t.getY(h)>4.3&&n.getY(h)>.74&&n.getY(h)<.775);m.forEach(h=>(p?r:a).add(h))}let s=0;for(let c of r)if(!a.has(c)){let m=t.getX(c),p=t.getY(c),h=t.getZ(c),i=p+.8167*Math.abs(h+3.5125)-8.057,d=Math.min(1,Math.max(0,m<0?-4.98-m:m-7.91)/.4);n.setXY(c,h*Ra.run,Ra.v+Ra.height*Math.min(1,Math.max(0,d>.9?.5+i*3.2:d*.5))),s++}return{count:s,shared:r.size-s}}function t2(e){let{position:t,uv:n}=e.attributes,o=e.index,r=d=>{let f=t.getX(d),u=t.getY(d),x=t.getZ(d);return(f<Fn.x[0]||f>Fn.x[1])&&u>Fn.y[0]&&u<Fn.y[1]&&x>Fn.z[0]&&x<Fn.z[1]},a=d=>t.getX(d)>7.89&&t.getY(d)>.004&&t.getY(d)<.09&&t.getZ(d)>-5.85&&t.getZ(d)<-4.57,s=d=>t.getX(d)>7.88&&t.getX(d)<7.915&&t.getZ(d)>.705&&t.getZ(d)<.74&&t.getY(d)>3.9&&t.getY(d)<4.74,c=new Set,m=new Set,p=0,h=0;for(let d=0;d<o.count;d+=3){let f=[o.getX(d),o.getX(d+1),o.getX(d+2)];if(f.every(a)){for(let x=1;x<3;x++)o.setX(d+x,f[0]);p++}if(f.every(s)){for(let x=1;x<3;x++)o.setX(d+x,f[0]);h++}let u=f.every(r)?c:m;f.forEach(x=>u.add(x))}let i=0;for(let d of c)if(!m.has(d)){let f=t.getX(d),u=t.getY(d),x=t.getZ(d);n.setXY(d,(f+x)*Ra.run,Ra.v+Ra.height*(u-Fn.y[0])/(Fn.y[1]-Fn.y[0])),i++}return{count:i,shared:c.size-i,planks:p,ribbons:h}}function o2(e,t,n,o=[],r=!1){let a=(M,y,g)=>new e.Vector3(M,y,g),s=[],c=[],m=[],p=null;function h(M,y,g,S){let w=new e.Color(S);for(let _ of[M,y,g])s.push(_.x,_.y,_.z),c.push(w.r,w.g,w.b),p?m.push(...p(_)):m.push(0,0,0)}function i(M,y,g,S){let w=y.clone().sub(M).normalize(),_=w.clone().cross(Math.abs(w.z)<.9?a(0,0,1):a(0,1,0)).normalize(),l=w.clone().cross(_),z=b=>_.clone().multiplyScalar(g*Math.cos(b*Math.PI/3)).addScaledVector(l,g*Math.sin(b*Math.PI/3));for(let b=0;b<6;b++){let k=z(b),T=z(b+1),B=M.clone().add(k),W=y.clone().add(k),D=M.clone().add(T),H=y.clone().add(T);h(B,D,W,S),h(D,H,W,S),h(y,W,H,S)}}function d(M){let y=new e.BufferGeometry;y.setAttribute("position",new e.Float32BufferAttribute(s,3)),y.setAttribute("color",new e.Float32BufferAttribute(c,3)),y.computeVertexNormals(),y.computeBoundingBox(),y.computeBoundingSphere();let g=new e.MeshBasicMaterial({vertexColors:!0,side:e.DoubleSide});y.setAttribute("mill",new e.Float32BufferAttribute(m,3)),g.customProgramCacheKey=()=>"painted-sills",g.onBeforeCompile=w=>{w.uniforms.uWoodTile=Gt,w.vertexShader=`attribute vec3 mill; varying vec3 vMill;
`+w.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vMill=mill;`),w.fragmentShader=wo+`varying vec3 vMill;
`+w.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
        diffuseColor.rgb=mix(diffuseColor.rgb,woodPaint(diffuseColor.rgb*vec3(1.55,1.46,1.26),vMill.xy,0.,.55,max(length(dFdx(vMill)),length(dFdy(vMill)))),vMill.z);`)},t(g),va(g);let S=new e.Mesh(y,g);return S.name=M,S.userData.doorHardware=!1,S.userData.houseWarp=!0,S.userData.keepPainted=!0,S.receiveShadow=!0,n.add(S),S}let f=M=>{let y=M.geometry.boundingBox;return y.max.x-y.min.x<y.max.z-y.min.z?"gable":y.min.z>-3.52?"front":"rear"},u=0;function x(M,y,g,{door:S,pair:w,wall:_,underEave:l,sunk:z=0}){let b=y/2,k=g/2,T=S?.092:.066,B=[4601385,11045210,7760717,11835493,5589042];function W(A,L,C,N,V,U,Q,X=B){let J=V/2,re=Math.min(.011,J*.42),ae=[[-J,U],[-J,Q-re],[-J+re,Q],[J-re,Q],[J,Q-re],[J,U]],ne=++u*.381;function Z(ee){return ae.map(([te,G])=>{let F=A?M(L+te,C+ee,G):M(L+ee,C+te,G);return F.boardUV=[ee+ne,te+G*.46+ne*.37,1],F})}let oe=Z((A?-1:1)*N/2),se=Z((A?1:-1)*N/2);p=ee=>ee.boardUV;for(let ee=0;ee<5;ee++)h(oe[ee],oe[ee+1],se[ee],X[ee]),h(se[ee],oe[ee+1],se[ee+1],X[ee]),ee>0&&ee<5&&(h(oe[0],oe[ee],oe[ee+1],6047541),h(se[0],se[ee],se[ee+1],7559744));p=null}let D=[3615524,7821113,5325358,8874305,4272676],H=b+(S?.006:-.025),R=2*(H+T);for(let A of[-1,1]){let L=A*(H+T/2);W(!0,L,0,g,T,-.028,.053-z),W(!0,A*(H+.008),0,g,.016,.049,.067,D);for(let C of[k-.072,.082-k])i(M(L,C,.05),M(L,C,.058),.007,5193004)}if(l)_==="front"?(W(!1,0,k+.028,R,.056,-.026,.065),u+=2,W(!1,0,k+.064,R+.056,.022,.008,.094,D)):(u+=3,W(!1,0,k+.069,R+.104,.022,.008,.118,D));else{if(W(!1,0,k+.031,R,.062,-.026,.064),W(!1,0,k+.069,R+.044,.018,-.019,.077,D),W(!1,0,k+.095,R+.106,.034,-.025,S?.16:.108),w&&W(!0,0,0,g,.082,-.012,.063),S||w)return;W(!1,0,k+.117,R+.119,.013,.008,.116,D)}for(let A of[-k*.685,k*.67]){let L=H-.011;i(M(L,A-.042,.071),M(L,A+.042,.071),.012,5784622),i(M(L,A+.028,.071),M(L,A+.043,.071),.013,12095838)}if(_==="front"){W(!1,0,-k-.026,R,.055,-.026,.053);return}W(!1,0,-k-.063,R-.071,.072,-.032,.054,D),W(!1,0,-k-.015,R+.102,.049,-.036,.157),W(!1,0,-k-.047,R+.067,.017,.021,.135,D);for(let A of[-1,1]){let L=A*(b-.053),C=[[-.055,.04],[-.055,.13],[-.082,.13],[-.11,.084],[-.178,.061],[-.178,-.016]],N=Q=>C.map(([X,J])=>M(L+Q*.025,X-k,J)),V=N(-1),U=N(1);for(let Q=1;Q<V.length;Q++)h(V[Q-1],U[Q-1],V[Q],5323305),h(U[Q],U[Q-1],V[Q],6769974),Q>1&&(h(V[0],V[Q-1],V[Q],5654063),h(U[0],U[Q-1],U[Q],8480330))}}let v=Qm({v:a,tri:h,grain:M=>{p=M}}),E={};for(let M of[...o].sort((y,g)=>f(y).localeCompare(f(g)))){let B=function(D,H,R,A,L){let C=R*.5,N=[[-A,-.003],[-A,L-.005],[-A*.65,L],[A*.65,L],[A,L-.005],[A,-.003]],V=N.map(([X,J])=>D?T(H+X,-C,J):T(-C,H+X,J)),U=N.map(([X,J])=>D?T(H+X,C,J):T(C,H+X,J)),Q=D?[5850677,11963478,8875340,7689017,4732968]:[4732968,6900789,9466704,13609586,9598543];for(let X=0;X<5;X++)h(V[X],V[X+1],U[X],Q[X]),h(U[X],V[X+1],U[X+1],Q[X])},y=f(M),g=E[y]??={start:s.length/3,count:0};if(!g.count&&r&&y!=="gable"){y==="front"?v.porch():v.rear();let D=Go[y==="front"?0:1];x((H,R,A)=>a((D.x[0]+D.x[1])/2+D.side*H,(D.y[0]+D.y[1])/2+R,D.hinge[1]+D.side*A),D.x[1]-D.x[0],D.y[1]-D.y[0],{door:!0,sunk:y==="rear"?.035:0})}let S=M.geometry.boundingBox,w=S.getCenter(a()),_=S.getSize(a()),l=_.z>_.x,z=l?a(Math.sign(w.x-1.47),0,0):a(0,0,Math.sign(w.z+3.52)),b=a(0,1,0).cross(z),k=Math.max(_.x,_.z),T=(D,H,R)=>w.clone().addScaledVector(b,D).addScaledVector(z,R).setY(w.y+H);i(T(-.038,.005,.036),T(.022,.005,.036),.009,6705206),i(T(.018,.005,.036),T(.03,.028,.04),.01,11962696),B(!0,0,.94*_.y,.016*k,.026),B(!1,0,.91*k,.009*_.y,.02);for(let D of[-1,1])B(!0,D*.452*k,.94*_.y,.012*k,.022),B(!1,D*.462*_.y,.92*k,.008*_.y,.023);y==="rear"&&w.y<2.4&&w.x>3?w.x<4.666&&x((D,H,R)=>T(D-k*.5,H,R),2*k,_.y,{pair:!0}):x(T,k,_.y,{wall:y,underEave:!l&&w.y>2.4}),g.count=s.length/3-g.start}s.length&&(d("window_beads").userData.sashRanges=E)}var{sin:Xo,cos:Cr,PI:hn,min:La,max:c0,hypot:n2}=Math,pl=2*hn,s2=100,i2=200,kx={wood:0,arris:1,end:2,iron:3,pane:4,turned:5,brass:6,dark:7,lamp:8,copper:9,sill:10},Ve=kx,hl={front:{planks:[.212,.222,.236,.216,.206],straps:[.232,1.285],ledge:.062,light:{a:.546,y:1.056,w:.104,tall:0},hand:[.962,.8],ring:!0,pale:[.59,.388,.184],deep:[.328,.178,.068]},rear:{planks:[.214,.226,.22,.232,.208],straps:[.268,1.622],ledge:.066,light:{a:.55,y:1.332,w:.118,tall:.15},hand:[.968,.985],ring:!1,pale:[.455,.228,.094],deep:[.232,.098,.038]}},c2=e=>[e.x[1]-e.x[0],e.y[1]-e.y[0]];function l2(e,t){let[n,o]=c2(t),r=(p,h,i)=>[t.x[0]+p,t.y[0]+h,t.hinge[1]+t.side*i],a=[],s=e.count;e.shift=p=>{let h=r(...p);return a.push(h),h};function c(p,h){let i=e.index.length,d=r(...p);h();let f=0;for(let u=i;u<e.index.length;u+=3){let[x,v,E]=[0,1,2].map(M=>a[e.index[u+M]-s].map((y,g)=>y-d[g]));f+=x[0]*(v[1]*E[2]-v[2]*E[1])+x[1]*(v[2]*E[0]-v[0]*E[2])+x[2]*(v[0]*E[1]-v[1]*E[0])}if(f<0)for(let u=i;u<e.index.length;u+=3){let x=e.index[u+1];e.index[u+1]=e.index[u+2],e.index[u+2]=x}}function m(p,[h,i],d,f,{r:u=.005,id:x=1,kind:v=Ve.wood,edges:E=[v,v],rows:M=4,dip:y=0,ends:g=!0}={}){let S=(d[0]+d[1])/2,w=(d[1]-d[0])/2,_=(h+i)/2,l=(W,D)=>y&&D>S?y*c0(0,1-((W-_)/(.4*(i-h)))**2)**2:0,z=(W,D,H)=>{let R=D-l(W,D);return p==="y"?[D,W,H]:[W,R,H]},b=u>0,k=b?[[[d[0]+u,f[1]],[d[1]-u,f[1]],v],[[d[1]-u,f[1]],[d[1],f[1]-u],Ve.arris],[[d[1],f[1]-u],[d[1],f[0]+u],E[1]],[[d[1],f[0]+u],[d[1]-u,f[0]],Ve.arris],[[d[1]-u,f[0]],[d[0]+u,f[0]],v],[[d[0]+u,f[0]],[d[0],f[0]+u],Ve.arris],[[d[0],f[0]+u],[d[0],f[1]-u],E[0]],[[d[0],f[1]-u],[d[0]+u,f[1]],Ve.arris]]:[[[d[0],f[1]],[d[1],f[1]],v],[[d[1],f[1]],[d[1],f[0]],E[1]],[[d[1],f[0]],[d[0],f[0]],v],[[d[0],f[0]],[d[0],f[1]],E[0]]],T=([W,D])=>[La(d[1]-u,c0(d[0]+u,W)),La(f[1]-u,c0(f[0]+u,D))],B=b?[[h,h+u,1,0],[h+u,i-u,M],[i-u,i,1,1]]:[[h,i,M]];e.id=x,c(z(_,S,(f[0]+f[1])/2),()=>{for(let[W,D,H]of k)for(let[R,A,L,C]of B)e.net(L,1,(N,V)=>{let U=[W[0]+(D[0]-W[0])*N,W[1]+(D[1]-W[1])*N],Q=R+(A-R)*V;(C===0&&V===0||C===1&&V===1)&&(U=T(U)),e.put(z(Q,...U),Q-_,U[0]-S,C===void 0?H:Ve.arris)});if(g)for(let W of[h,i])e.net(1,1,(D,H)=>e.put(z(W,d[0]+u+D*2*(w-u),f[0]+u+H*(f[1]-f[0]-2*u)),D*2*w,H*(f[1]-f[0]),Ve.end));if(g){let W=e.index.length;for(let D=W-6;D<W;D+=3){let H=e.index[D+1];e.index[D+1]=e.index[D+2],e.index[D+2]=H}}})}return{W:n,H:o,at:r,solid:c,stock:m}}function r2(e,t,n){let{a:o,y:r,w:a,tall:s}=e,c=a+n;if(!s)return Array.from({length:t+1},(h,i)=>[o+c*Cr(i/t*pl),r+c*Xo(i/t*pl)]);let m=Array.from({length:t-5},(h,i)=>[o+c*Cr(i/(t-6)*hn),r+.04+c*Xo(i/(t-6)*hn)]),p=r-s-n;return[...m,m.at(-1),[o-c,p],[o-c,p],[o+c,p],[o+c,p],m[0]]}function Tx(e,t,n){let o=hl[t.id],{W:r,H:a,solid:s,stock:c}=l2(e,t),m=-fc,p=0;o.planks.forEach((v,E)=>{let M=E===o.planks.length-1,y=M?r:p+v,g=.0011*Xo(E*2.4+1);c("y",[.004,a],[p,y],[m-g,g],{r:n?.0058:0,id:E+1,edges:[E?Ve.dark:Ve.wood,M?Ve.wood:Ve.dark],rows:4}),p=y});for(let[v,E]of o.straps.entries()){c("a",[.046,r-.046],[E-o.ledge,E+o.ledge],[m-.03,m+.001],{r:n?.009:0,id:8+v,rows:4});let M=[[0,.01806],[.012,.02494],[.04,.02451],[.08,.02107],[.128,.01591],[.162,.01075],[.172,.00903],[.18,.01161],[.1888,.01935],[.1984,.02451],[.2088,.02236],[.2192,.01419],[.2288,.005332],[.2336,688e-6]],y=n?M:M.filter((g,S)=>[0,1,4,6,9,11,13].includes(S));if(e.id=20+v,s([.11,E,-.002],()=>{for(let g=0;g<(n?4:1);g++)e.net(y.length-1,1,(S,w,_,l)=>{let[z,b]=y[l],k=La(.0042,b*.45),T=.0062-.0016*z/.23,B=n?[[-b,-.002],[-b+k,T],[0,T+(z>.176?.0036:.0012)],[b-k,T],[b,-.002]][g+_]:[_?b:-b,.005];e.put([z,E+B[0],B[1]],z,B[0],Ve.iron)})}),s([0,E,0],()=>e.turned([0,E,0],[0,1,0],n?[[-.071,0],[-.065,.0105],[-.057,.007],[-.055,.0128],[-.019,.0128],[-.019,.0116],[.019,.0116],[.019,.0128],[.055,.0128],[.057,.007],[.065,.0105],[.071,0]]:[[-.066,0],[-.066,.012],[.066,.012],[.066,0]],Ve.iron,n?8:5)),n)for(let g of[.046,.118])s([g,E,.004],()=>e.turned([g,E,.004],[0,0,1],[[0,.0088],[.0048,.007],[.007,0]],Ve.iron,7));if(n)for(let g=0;g<5;g++){let S=.105+g*(r-.21)/4;s([S,E,m-.029],()=>e.turned([S,E,m-.029],[0,0,-1],[[0,.008],[.0046,0]],Ve.iron,6))}}let{light:h}=o,i=n?h.tall?30:28:14;for(let[v,E]of[[.001,1],[m-.001,-1]]){e.id=30+E;let M=n?[[0,0],[0,.0175],[.005,.0228],[.0115,.0232],[.0185,.0155],[.026,.0133],[.0315,0]]:[[0,0],[.004,.022],[.022,.02],[.0315,0]],y=0,g=M.map(([l])=>r2(h,i,l));s([h.a,h.y,v],()=>e.net(M.length-1,g[0].length-1,(l,z,b,k)=>{b||(y=k?y+n2(M[k][0]-M[k-1][0],M[k][1]-M[k-1][1]):0),e.put([...g[k][b],v+E*M[k][1]],l*(h.tall?1.05:.75),y,Ve.turned)}));let S=r2(h,i,.001),w=v+E*.003;s([h.a,h.y,v-E*.02],()=>{let l=e.put([h.a,h.y,w],0,0,Ve.pane),z=S.map(([b,k])=>e.put([b,k,w],b-h.a,k-h.y,Ve.pane));for(let b=1;b<z.length;b++)e.index.push(l,z[b-1],z[b])});let _=(l,z,b)=>c(l,z,[b-.0055,b+.0055],E>0?[w-.002,w+.0105]:[w-.0105,w+.002],{r:n?.003:0,id:40,kind:Ve.turned,rows:1,ends:!1});h.tall?(_("y",[h.y-h.tall,h.y+.04+h.w],h.a),_("a",[h.a-h.w,h.a+h.w],h.y+.012)):(_("y",[h.y-h.w,h.y+h.w],h.a),_("a",[h.a-h.w,h.a+h.w],h.y))}let[d,f]=o.hand;for(let[v,E]of[[.001,1],[m-.001,-1]]){e.id=50;let M=(y,g)=>1+(g<.45?(o.ring?.115:.05)*Cr((o.ring?4:6)*y):0);if(s([d,f,v],()=>e.turned([d,f,v],[0,0,E],n?[[0,.046],[.0034,.046],[.0062,.041],[.008,.029],[.0145,.0212],[.0205,.0195]]:[[0,.046],[.006,.04],[.0205,.019]],Ve.iron,n?20:8,M)),n){let y=f-.118;s([d,y,v],()=>e.turned([d,y,v],[0,0,E],[[0,.026],[.0028,.025],[.004,.021],[.0044,0]],Ve.iron,18,g=>1/n2(Cr(g)/.62,Xo(g)/1.25)*1)),s([d,y,v],()=>e.turned([d,y+.006,v+E*.0046],[0,0,E],[[0,.0058],[2e-4,0]],Ve.dark,10)),s([d,y,v],()=>e.net(1,1,(g,S)=>e.put([d+(g-.5)*(.004+.004*(1-S)),y-.013+S*.018,v+E*.0048],0,0,Ve.dark)))}if(e.id=50+s2,s([d,f,v+E*.019],()=>e.turned([d,f,v+E*.019],[0,0,E],n?[[0,.0165],[.006,.0165],[.0085,.0145],[.0165,.0162],[.0245,.013],[.028,0]]:[[0,.016],[.026,.012],[.028,0]],Ve.iron,n?12:6)),o.ring){let g=n?20:10,S=Array.from({length:g+1},(w,_)=>{let l=_/g*pl+hn/2;return[d+.046*Cr(l),f-.046+.006+.046*Xo(l),v+E*(.03-.012*(1-Xo(l)))]});s([d,f-.046,v+E*.03],()=>e.cord(S,w=>.0056+.0026*Xo(hn*w)**4,Ve.iron,n?6:4,null,[0,0,1]))}else{let y=n?15:6,g=Array.from({length:y+1},(S,w)=>{let _=w/y,l=c0(0,_-.8)/.2;return[d-.15*La(_/.8,1)-.013*Xo(l*hn*.9),f+.01*Xo(_*hn)-.005*_-.016*(1-Cr(l*hn*.9)),v+E*(.034+.01*Xo(La(1,_*2.2)*hn/2))]});s([d-.07,f,v+E*.04],()=>e.cord(g,S=>S<.001||S>.999?4e-4:.0118-.0052*S+.0022*Xo(hn*La(1,S/.8))**2,Ve.iron,n?8:5,S=>1+.16*Cr(2*S),[0,0,1]))}}let u=m-.003,x=f+.064;if(c("a",[r-.315,r-.031],[x-.0085,x+.0085],[u-.0085,u],{r:n?.0022:0,id:60+i2,kind:Ve.iron,rows:2}),e.id=61,n){s([r-.315,x,m],()=>e.turned([r-.305,x,m],[0,0,-1],[[0,.017],[.0125,.017],[.0155,.013],[.0165,0]],Ve.iron,12));let v=r-.165;s([v,x+.012,m-.008],()=>e.cord([[v,x-.024,m+.002],[v,x-.024,m-.012],[v,x-.016,m-.0185],[v,x+.032,m-.0185],[v,x+.04,m-.012],[v,x+.04,m+.002]],.0048,Ve.iron,6,null,[1,0,0]))}}function Ax(e,t,n){let o=hl[t.id],{W:r,solid:a,stock:s}=l2(e,t),c=-fc,m=o.hand[1]+.064;s("a",[-.055,r+.055],[-.052,-.0015],[-.118,t.side>0?.03:.034],{r:n?.008:.004,id:70,kind:Ve.sill,rows:n?16:6,dip:n?.0085:.006}),n&&(e.id=71,s("y",[m-.038,m+.034],[r-.0275,r-.024],[c-.036,c-.004],{r:.001,id:71,kind:Ve.iron,rows:1}),s("y",[m-.02,m-.009],[r-.04,r-.026],[c-.03,c-.003],{r:.002,id:71,kind:Ve.iron,rows:1}),a([r-.038,m,c-.016],()=>e.cord([[r-.036,m-.014,c-.016],[r-.043,m-.008,c-.016],[r-.046,m+.006,c-.016]],h=>.0045-.0015*h,Ve.iron,5,null,[0,0,1])));let p=ja[t.id];e.shift=h=>h,w1(e,p,t.side,n)}function f2(e,t,n){let o=ta();t(o,e,!0);let r=o.index.length;t(o,e,!1);let a=o.geometry(),s=a.index.array,c=new ge(s.slice(0,r),1),m=new ge(s.slice(r),1);return a.setIndex(c),a.computeBoundingBox(),a.computeBoundingSphere(),{geometry:a,lod:{near:c,far:null,on:"near",fine:[{error:n,index:m}]}}}var Rx=e=>f2(e,Tx,.006),Lx=e=>f2(e,Ax,.006),Dx=`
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
${b1}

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

`;function a2(e,t,n,o){let r=hl[e.id],[a,s]=c2(e),c=ja[e.id],m=(f,u,x,v)=>({value:new yt(f,u,x,v)}),p=new wt({name:n?"door "+e.id+" still":e.paint}),h={uDoorAt:m(e.x[0],e.y[0],e.hinge[1],e.side),uDoorSize:{value:new ke(a,s)},uDoorLight:m(r.light.a,r.light.y,r.light.w,r.light.tall),uDoorHand:m(...r.hand,r.ring?1:0,r.ledge),uDoorStraps:{value:new ke(...r.straps)},uDoorPale:{value:new $(...r.pale)},uDoorDeep:{value:new $(...r.deep)},uDoorLamp:{value:new $(c.x,c.y,c.z)},uDoorMoves:o};p.onBeforeCompile=f=>{Object.assign(f.uniforms,h,{uWoodTile:Gt}),f.vertexShader=`attribute vec3 made; attribute float own; uniform vec4 uDoorAt; uniform vec2 uDoorSize; uniform vec4 uDoorHand; uniform vec3 uDoorMoves; varying vec4 vDoor; varying vec3 vDoorP, vDoorN, vDoorEye;
vec3 drTurn(vec3 v,float a){ float s=sin(a),c=cos(a); return vec3(c*v.x-s*v.y,s*v.x+c*v.y,v.z); }
`+f.vertexShader.replace("#include <beginnormal_vertex>",`#include <beginnormal_vertex>
      float drPart=own<50.?0.:own<${s2}.?0.:own<${i2}.?1.:2.;
      float drAngle=drPart<.5?0.:drPart<1.5?uDoorMoves.y*(uDoorHand.z>.5?-.95:.50):uDoorMoves.y*.20;
      if(drPart>.5)objectNormal=drTurn(objectNormal,drAngle);`).replace("#include <begin_vertex>",`#include <begin_vertex>
      vDoorP=vec3(position.xy-uDoorAt.xy,(position.z-uDoorAt.z)*uDoorAt.w);
      if(drPart>.5){ vec2 c=uDoorAt.xy+(drPart<1.5?uDoorHand.xy:vec2(uDoorSize.x-.305,uDoorHand.y+.064)); transformed=vec3(c,0.)+drTurn(transformed-vec3(c,0.),drAngle); }
      vDoor=vec4(made,own-drPart*100.); vDoorN=objectNormal;
      vDoorEye=(cameraPosition-(modelMatrix*vec4(transformed,1.)).xyz)*mat3(modelMatrix);`),f.fragmentShader=na+wo+Dx+f.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
      float drShine,drLit; vec3 drN=normalize(vDoorN+vec3(0.,0.,1e-5)); drN.z*=uDoorAt.w; vec3 drE=normalize(vDoorEye); drE.z*=uDoorAt.w;
      diffuseColor.rgb=doorPaint(vDoorP,vDoor,drN,drE,length(fwidth(vDoorP)),drShine,drLit);`)},p.customProgramCacheKey=()=>"the doors",t(p);let i=p.onBeforeCompile,d=p.customProgramCacheKey.bind(p);return p.onBeforeCompile=(f,u)=>{i(f,u),f.fragmentShader=f.fragmentShader.replace("#include <opaque_fragment>",`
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
      #include <opaque_fragment>`)},p.customProgramCacheKey=()=>d()+"-doors",va(p,.744,"(1.-smoothstep(.02,.20,uDoorMoves.x))"),p}function u2(e,t,n,o){let r={value:new $},a=Rx(t),s=Lx(t);e.geometry.dispose(),e.geometry=a.geometry,e.material=a2(t,n,!1,r);let c=new _e(s.geometry,a2(t,n,!0,r));c.name="IQ_door_"+t.id;for(let[m,p]of[[e,a.lod],[c,s.lod]])Object.assign(m.userData,{lod:p,houseWarp:!0,keepPainted:!0,basic:m.material,doorMoves:r.value,doorHardware:m!==e}),m.receiveShadow=!0;return e.userData.beside=c,o.add(c),[e,c]}var{sin:bs,cos:l0,PI:vl,max:d2,sqrt:Bx}=Math,Ss=2*vl;function p2(e){let t=[],n=e()*Ss,o=(a,s,c)=>{let m=Bx(1-s*s);t.push([m*l0(a),s,m*bs(a),c])};o(n,.93+.06*e(),.7+.14*e());let r=6+Math.floor(e()*2.99);for(let a=0;a<r;a++)o(n+(a+.7*(e()-.5))/r*Ss,-.04+.3*e(),.76+.22*e());for(let a=0;a<4;a++)o(n+.6+(a+.8*(e()-.5))/4*Ss,.46+.26*e(),.78+.13*e());for(let a=0;a<5;a++)o(e()*Ss,.05+.8*e(),.9+.06*e());return t}function Cx(e,t,n,o,r=9){let a=0,s=0,c=0;for(let[m,p,h,i]of e){let d=d2(0,(m*t+p*n+h*o)/i);a+=d**r,d>s?(c=s,s=d):d>c&&(c=d)}return[a**(-1/r),d2(0,1-(s-c)/s/.1)]}var m2=-.42;function h2(e,t,n,o,r,a){let s=(p,h,i)=>{let d=l0(h)*l0(p),f=bs(h),u=l0(h)*bs(p),[x,v]=Cx(e,d,f,u),E=1+.012*bs(9*d+5*f+e[0][3]*40)*bs(7*u-8*f+e[1][3]*50);r(d*x*E,f*x*E,u*x*E,v,i)};for(let p=0;p<n;p++)for(let h=0;h<t;h++)s((h+p%2*.5)/t*Ss,m2+(vl/2-m2)*p/n,p);s(0,vl/2,n);for(let p=0;p+1<n;p++)for(let h=0;h<t;h++){let i=(h+1)%t,d=o+p*t;p%2?a.push(d+h,d+t+h,d+t+i,d+h,d+t+i,d+i):a.push(d+h,d+t+h,d+i,d+i,d+t+h,d+t+i)}let c=o+(n-1)*t,m=o+n*t;for(let p=0;p<t;p++)a.push(c+p,m,c+(p+1)%t)}var v2=`

vec3 cragDabs(vec3 q) {
  vec3 base = floor(q - .5); float d1 = 9., d2 = 9., h1 = 0., h2 = 0.;
  for (int k = 0; k < 8; k++) { vec3 c = base + vec3(float(k & 1), float((k >> 1) & 1), float(k >> 2)); float h = wsHash(c), g = wsHash(c.zxy + 7.7); vec3 to = q - c - .5 - .62 * (vec3(h, g, fract(h * 7.13 + g * 3.7)) - .5); float d = dot(to, to);
    if (d < d1) { d2 = d1; h2 = h1; d1 = d; h1 = h; } else if (d < d2) { d2 = d; h2 = h; } }
  return vec3(h1, h2, sqrt(d2) - sqrt(d1));
}

float cragPick(vec2 two, float over, float k) { return mix(fract(two.x * k), fract(two.y * k), over); }
float cragSome(vec2 two, float over, float k, float t) { return mix(step(t, fract(two.x * k)), step(t, fract(two.y * k)), over); }
vec3 cragPaint(vec3 p, vec3 n, vec3 m, float dry, float foot) {
  float small = 1. - smoothstep(.050, .068, m.y), id = m.x * 91., px = max(length(fwidth(p)), .00005), near = 1. - smoothstep(.004, .014, px), close = 1. - smoothstep(.0010, .0034, px); vec3 q = p + id;
  float cloud = wsNoise(q * vec3(6.5, 9., 6.5)), hair = close > 0. ? wsNoise(q * vec3(90., 430., 90.)) - .5 : 0.;

  float kind = fract(m.x * 7.31); kind = mix(kind, kind < .74 ? .20 : .90, small);
  vec3 body = (kind < .48 ? vec3(.700, .625, .500) : kind < .78 ? vec3(.665, .645, .585) : vec3(.700, .560, .470)) * (.92 + .16 * fract(m.x * 5.3)); body = mix(body, vec3(.780, .690, .550), .55 * small);

  float size = m.y * mix(.27, .52, small) + .003, held = 1. - smoothstep(.22, .60, px / size); vec3 dab = vec3(.5, .5, 1.);
  if (held > 0.) dab = cragDabs((q + .16 * size * (vec3(wsNoise(q / size * 2.7), wsNoise(q / size * 2.3 + 9.), cloud) - .5)) / (size * vec3(1.25, .80, 1.25)));
  float over = .5 * (1. - smoothstep(0., 1.4 * px / size, dab.z)), h = mix(.5, mix(dab.x, dab.y, over), held);

  float fsize = size * .36, fheld = 1. - smoothstep(.20, .50, px / fsize); vec3 fdab = vec3(.5, .5, 1.); if (fheld > 0.) fdab = cragDabs((q + .22 * fsize * (wsNoise(q / fsize * 1.9) - .5)) / (fsize * vec3(1.5, .66, 1.5)) + 19.);
  float fover = .5 * (1. - smoothstep(0., 1.4 * px / fsize, fdab.z)), fh = mix(.5, mix(fdab.x, fdab.y, fover), fheld), some = cragSome(dab.xy, over, 17.3, .42);

  float sun = dot(n, vec3(.840, .242, .485)) + .46 * max(n.y, 0.), L = sun + .62 * (h - .5) + .22 * (cloud - .5) + .20 * small + .34 * (fh - .5) * some, w = .035 + 1.6 * (1. - held) * .2;
  float lit = smoothstep(.27 - w, .27 + w, L), high = smoothstep(.74 - w, .74 + w, L), low = 1. - smoothstep(-.12 - w, -.12 + w, L);
  vec3 c = body * mix(mix(vec3(.860, .835, .855), vec3(.960, .930, .930), small), vec3(1.08), lit); c *= mix(vec3(1.), vec3(.860, .860, .895), low * (1. - .5 * small)); c *= mix(vec3(1.), vec3(1.200, 1.170, 1.080), high);
  c *= 1. + held * (.17 - .06 * small) * (cragPick(dab.xy, over, 5.7) - .5);
  c *= 1. + fheld * (.10 + .16 * some) * (cragPick(fdab.xy, fover, 7.9) - .5); c = mix(c, c * mix(vec3(.90, .96, 1.10), vec3(1.10, 1.0, .88), cragSome(fdab.xy, fover, 5.3, .5)), .75 * fheld * cragSome(fdab.xy, fover, 11.9, .62));
  c *= 1. + .20 * hair * close;

  float along = dot(q, normalize(vec3(sin(id * 2.3), .55, cos(id * 3.1)))) - id * .37 + .030 * (cloud - .5) + .012 * (wsNoise(q * 31.) - .5), vein_ = abs(mod(along, .19) - .095), wide = .0030 * smoothstep(.32, .52, wsNoise(q * 14. + 3.)), has = fract(m.x * 11.7);
  float vein = near * (1. - small) * (1. - smoothstep(wide, wide + .0006 + .7 * px, vein_)) * step(.0004, wide); c = mix(c, mix(vec3(.560, .560, .600), vec3(.880, .820, .700), lit), .80 * vein * step(.66, has)); c *= 1. - .48 * vein * step(has, .30);

  float worn_ = near * smoothstep(.62 - w, .62 + w, m.z + .7 * (cragPick(dab.xy, over, 3.3) - .5)) * smoothstep(-.1, .2, n.y); c = mix(c, mix(vec3(.500, .500, .550), vec3(.930, .840, .690), lit), .42 * worn_);

  float moss = step(.62, fract(m.x * 3.7)) * (1. - small) * smoothstep(.55, .65 + .2 * (1. - held), .24 * cragPick(dab.xy, over, 13.7) + .30 * cragPick(fdab.xy, fover, 13.7) + .50 * wsNoise(q * 11.) - 1.2 * foot + .16) * smoothstep(.03, .05, dry); c = mix(c, mix(vec3(.150, .190, .070), vec3(.340, .370, .120), lit) * (.72 + .56 * cragPick(fdab.xy, fover, 4.1)), .88 * moss);

  float crust = near * (1. - small) * smoothstep(.04, .06, dry) * smoothstep(.76, .84, .55 * cragPick(fdab.xy, fover, 23.1) + .60 * wsNoise(q * 15. + 40.)); c = mix(c, mix(vec3(.560, .580, .450), vec3(.690, .500, .220), step(.62, wsNoise(q * 7. + 5.))) * mix(.80, 1.12, lit), .62 * crust * fheld);

  float k = .0006 + .7 * px, edge = dry - .012 * (cloud - .5) - .006 * (wsNoise(q * 30.) - .5), wet = 1. - smoothstep(.013 - k, .013 + k, edge); c *= 1. + .13 * (1. - wet) * (1. - smoothstep(.020 - k, .020 + k, edge)) * near;
  c = mix(c, c * mix(vec3(.66, .68, .70), vec3(.90, .90, .88), small), wet);
  float ring = .0030 * smoothstep(.46, .66, wsNoise(vec3(q.xz * 17., id))); c = mix(c, vec3(.860, .855, .800), .80 * near * step(.0004, ring) * (1. - smoothstep(ring, ring + k, abs(dry - .003))));

  c += vec3(.030, .042, .044) * (1. - lit) * (1. - smoothstep(.0, .12, dry));

  return c * mix(.55, 1., smoothstep(-.002, mix(.016, .20 * m.y, small) + px, foot + .008 * (cloud - .5) * (1. - small)));
}
`;var{sin:xl,cos:gl,PI:Hx,hypot:Ms,abs:yl}=Math,Da=2*Hx,mo=[10,-1],Ba={near:620,far:1e3,last:88,big:96},g2=[[10.75,15.08,3.3],[-8.9,-18.1,2.6]],x2=9;function Wx(e,t){if(g2.some(([r,a,s])=>Ms(e-r,t-a)<s))return 0;let n=e-ot.centre[0],o=t-ot.centre[1];return yl(n*ot.axis[0]+o*ot.axis[1])<3.4&&yl(o*ot.axis[0]-n*ot.axis[1])<.95?0:1}function y2(e,t,n=()=>!1,o=!1,r=null){let a=7610,s=()=>{a=a+1831565813|0;let l=Math.imul(a^a>>>15,1|a);return l=l+Math.imul(l^l>>>7,61|l)^l,((l^l>>>14)>>>0)/4294967296},c=[],m=[],p=[],h=[],i=[],d=[],f=(l,z)=>{let b=e(l,z);return b??null},u=0,x=0;function v(l,z,b,k,T=.72,B=!1,W=!1){let D=f(l,z),H=s()*.3,R=.62+.28*s(),A=.56+.34*s(),L=(u*.618034+.21)%1,C=p2(s);if(D===null||D<t-.34||D>t+.3||n(l,z,b)||!W&&!Wx(l,z)||d.some(([ae,ne,Z])=>Ms(l-ae,z-ne)<T*(b+Z)))return!1;if(d.push([l,z,b]),B)return u++,!0;let N=b>.115,V=b>.06,U=N?o?26:34:V?o?12:22:o?8:12,Q=N?o?8:13:V?o?5:8:o?3:5,X=gl(k),J=xl(k),re=c.length/3;return h2(C,U,Q,re,(ae,ne,Z,oe)=>{let se=b*ae,ee=b*R*Z,te=l+X*se-J*ee,G=z+J*se+X*ee,F=D-(W?.3:.24)*b+b*A*(ne+H*ae*.5);c.push(te,F,G),m.push(b),p.push(L,oe),h.push(F-(f(te,G)??D))},i),u++,N&&x++,!0}let E=l=>{let z=gl(l),b=xl(l),k=12,T=12;for(;T<60;){let B=f(mo[0]+z*T,mo[1]+b*T);if(B===null||B<t)break;k=T,T+=.4}if(T>=60)return null;for(let B=0;B<9;B++){let W=(k+T)/2,D=f(mo[0]+z*W,mo[1]+b*W);D!==null&&D>=t?k=W:T=W}return[mo[0]+z*k,mo[1]+b*k]},M=r?[-1,1].map(l=>Math.atan2(r.z+l*3.1-mo[1],r.x+1.4-mo[0])):[],y=l=>M.slice(0,2).some(z=>yl(Math.atan2(xl(l-z),gl(l-z)))<.26);for(let l=0;l<x2;l++){let z=(l+.5+.62*(s()-.5))/x2*Da;(!r||!y(z))&&M.push(z)}for(let l of M){let z=E(l),b=E(l+.015);if(!z||!b)continue;let k=Ms(b[0]-z[0],b[1]-z[1])||1,T=[(b[0]-z[0])/k,(b[1]-z[1])/k],B=[T[1],-T[0]],W=Math.atan2(T[1],T[0]),D=(A,L)=>[z[0]+T[0]*A+B[0]*L,z[1]+T[1]*A+B[1]*L],H=.135+.055*s(),R=s()<.5?-1:1;if(v(...D(0,.1+.22*s()),H,W+.8*(s()-.5))){v(...D(R*H*(1.1+.3*s()),.04+.22*s()),H*(.62+.22*s()),W+1.4*(s()-.5)),v(...D(-R*H*(1.05+.4*s()),.2+.22*s()),H*(.4+.2*s()),s()*Da),s()<.75&&v(...D(R*H*(1.9+.8*s()),.1+.4*s()),H*(.38+.22*s()),s()*Da),s()<.6&&v(...D(-R*H*(2.6+1.6*s()),.28+.5*s()),H*(.45+.25*s()),s()*Da);for(let A=0;A<8;A++){let L=(s()+s()+s()-1.5)*1.5;v(...D(L,.02+.6*s()),.022+.042*s()*s()+.012*s(),s()*Da,.9,o&&A%2>0)}}}let g=(l,z)=>d.filter(([b,k])=>Ms(l-b,z-k)<4),S=(l,z)=>g(l,z).length<13&&g(l,z).every(([b,k])=>g(b,k).length<14);for(let[l,z]of g2){let b=Math.atan2(z-mo[1],l-mo[0]);for(let k=0;k<6;k++){let T=k%3?1:-1,B=T*(.75+1.7*s()*s()),W=E(b+B/20),D=.026+.03*s(),H=-.16+.46*s(),R=s()*Da;if(W){let A=Ms(W[0]-mo[0],W[1]-mo[1]),L=W[0]+(W[0]-mo[0])/A*H,C=W[1]+(W[1]-mo[1])/A*H;S(L,C)&&v(L,C,D,R,1.1,o&&k%2>0,!0)}}}let w=new Oe;for(let[l,z,b]of[["position",c,3],["girth",m,1],["worn",p,2],["foot",h,1]])w.setAttribute(l,new $e(z,b));w.setIndex(i),w.computeVertexNormals();let _=new _e(w,new wt);return _.name="shore_stones",_.userData.stones=u,_.userData.boulders=x,_.userData.lain=d,Px(_.material,t),_}function Px(e,t){e.customProgramCacheKey=()=>"crag-dabs",e.onBeforeCompile=n=>{n.vertexShader=`attribute float girth, foot; attribute vec2 worn; varying vec4 vCrag; varying vec3 vCragAt, vCragN;
`+n.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
      vCrag = vec4(worn.x, girth, worn.y, foot); vCragAt = position; vCragN = normal;
      { float away = distance(position, cameraPosition), last = mix(${(Ba.far/Ba.last).toFixed(2)}, ${(Ba.far/Ba.big).toFixed(2)}, smoothstep(.10, .20, girth)); transformed.y -= (girth * 1.1 + .03) * smoothstep(${Ba.near}., ${Ba.far}., away * max(1. / girth, last)); }`),n.fragmentShader=`varying vec4 vCrag; varying vec3 vCragAt, vCragN;
`+X1+v2+n.fragmentShader.replace("#include <color_fragment>",`
      diffuseColor.rgb = cragPaint(vCragAt, normalize(mix(normalize(vCragN), normalize(cross(dFdx(vCragAt), dFdy(vCragAt))), .62)), vCrag.xyz, vCragAt.y - (${t.toFixed(4)}), vCrag.w);`)}}function Es(e){let t=Object.entries(e.attributes),n=e.attributes.position?.count||0;if(e.index||n<6||e.groups.length||Object.keys(e.morphAttributes).length||t.some(([,p])=>p.isInterleavedBufferAttribute||p.isInstancedBufferAttribute||p.isGLBufferAttribute||!p.array||p.count!==n))return e;let o=t.map(([,p])=>({bytes:new Uint8Array(p.array.buffer,p.array.byteOffset,p.array.byteLength),size:p.itemSize*p.array.BYTES_PER_ELEMENT})),r=new Int32Array(2**Math.ceil(Math.log2(n*2))).fill(-1),a=r.length-1,s=new(n>65535?Uint32Array:Uint16Array)(n),c=[],m=(p,h)=>{for(let{bytes:i,size:d}of o)for(let f=0,u=p*d,x=h*d;f<d;f++)if(i[u+f]!==i[x+f])return!1;return!0};for(let p=0;p<n;p++){let h=2166136261;for(let{bytes:d,size:f}of o)for(let u=p*f,x=u+f;u<x;u++)h=Math.imul(h^d[u],16777619);let i=(h^h>>>15)&a;for(;r[i]>=0&&!m(p,c[r[i]]);)i=i+1&a;r[i]<0&&(r[i]=c.length,c.push(p)),s[p]=r[i]}if(c.length>n*.9)return e;for(let[p,h]of t){let i=new h.array.constructor(c.length*h.itemSize);c.forEach((d,f)=>i.set(h.array.subarray(d*h.itemSize,(d+1)*h.itemSize),f*h.itemSize)),e.setAttribute(p,new ge(i,h.itemSize,h.normalized))}return e.setIndex(new ge(s,1)),e}function wl(e,t){let n=new Oe;for(let[o,r]of Object.entries(e.attributes)){let a=r.itemSize,s=new r.array.constructor(t.length*3*a);t.forEach((c,m)=>s.set(r.array.subarray(c*a,(c+3)*a),m*3*a)),n.setAttribute(o,new ge(s,a,r.normalized))}return n}function w2(e,t,n,o){let r=new _e(t,n);r.name=o,r.castShadow=e.castShadow,r.receiveShadow=e.receiveShadow,r.userData={...e.userData},r.position.copy(e.position),r.quaternion.copy(e.quaternion),r.scale.copy(e.scale),e.parent.add(r)}function b2({planks:e,house:t,slab:n,light:o,rear:r}){e.updateWorldMatrix(!0,!1);let a=t.matrixWorld.clone().invert().multiply(e.matrixWorld),s=new $;c(),r&&m(),Es(e.geometry);function c(){let p=e.geometry.index?e.geometry.toNonIndexed():e.geometry.clone(),h=p.attributes.position,i=[],d=-1e9,f=1e9;for(let E=0;E<h.count;E+=3){if([0,1,2].every(g=>(s.fromBufferAttribute(h,E+g).applyMatrix4(a),wc.old(s.x,s.y,s.z))))continue;let M=0,y=0;for(let g=0;g<3;g++)s.fromBufferAttribute(h,E+g).applyMatrix4(a),M+=s.x/3,y+=s.z/3;if(!(M>1.3&&M<3.16&&y>.62&&y<1.56)){i.push(E);continue}for(let g=0;g<3;g++)s.fromBufferAttribute(h,E+g).applyMatrix4(e.matrixWorld),d=Math.max(d,s.y),f=Math.min(f,s.y)}if(d<=-1e8)return;e.geometry.dispose(),e.geometry=wl(p,i),f-=.23;let u=d-f,x=gm(n.w,u,n.d);x.applyMatrix4(new ze().makeBasis(n.x,new $(0,1,0),n.z).setPosition(n.at.x,f+u/2,n.at.z)),x.applyMatrix4(e.matrixWorld.clone().invert());let v=e.material.clone();o(v),ym(v),w2(e,x,v,"IQ_door_step_stone")}function m(){let p=e.geometry.index?e.geometry.toNonIndexed():e.geometry,h=p.attributes.position,i=[],d=[];for(let v=0;v<h.count;v+=3){let E=0,M=0,y=0,g=1e9;for(let w=0;w<3;w++)s.fromBufferAttribute(h,v+w).applyMatrix4(a),E+=s.x/3,M+=s.y/3,y+=s.z/3,g=Math.min(g,s.y);(E>r.x[0]-.08&&E<r.x[1]+.08&&y>r.hinge[1]-.105&&y<r.hinge[1]+.035&&g>r.y[0]-.025&&M>r.y[0]+.01?d:i).push(v)}if(!d.length)return;let f=wl(p,i),u=wl(p,d);for(let v of[f,u])v.computeBoundingSphere(),v.computeBoundingBox();p!==e.geometry&&p.dispose(),e.geometry.dispose(),e.geometry=f;let x=e.material.clone();x.onBeforeCompile=e.material.onBeforeCompile,x.customProgramCacheKey=e.material.customProgramCacheKey,x.color.multiply(new Ie(...r.tint)),x.name=e.material.name+"_frame",w2(e,u,x,"IQ_rear_door_frame"),Es(u)}}function S2(e,t){let n=e.index,o=e.attributes.position;if(!n)return 0;let r=new Map,a=[],s=new Int32Array(o.count);for(let y=0;y<o.count;y++){let g=[o.getX(y),o.getY(y),o.getZ(y)],S=g.map(w=>Math.round(w*1e4)).join();r.has(S)||(r.set(S,a.length),a.push(g)),s[y]=r.get(S)}let c=a.length,m=(y,g)=>y<g?y*c+g:g*c+y,p=new Map;for(let y=0;y<n.count;y+=3)for(let g=0;g<3;g++){let S=s[n.getX(y+g)],w=s[n.getX(y+(g+1)%3)];S!==w&&p.set(m(S,w),(p.get(m(S,w))||0)+1)}let h=[...p].filter(([,y])=>y===1).map(([y])=>[Math.floor(y/c),y%c]),i=[...new Set(h.flat())],d=new Map;for(let[y,g]of h){let S=a[y],w=a[g].map((z,b)=>z-S[b]),_=Math.hypot(...w);if(_<2*.004)continue;let l=[];for(let z of i){let b=[a[z][0]-S[0],a[z][1]-S[1],a[z][2]-S[2]],k=(b[0]*w[0]+b[1]*w[1]+b[2]*w[2])/_/_;k*_<.004||(1-k)*_<.004||Math.hypot(b[0]-k*w[0],b[1]-k*w[1],b[2]-k*w[2])<.001&&l.push(z)}l.length&&d.set(m(y,g),l)}if(!d.size)return 0;let f=[],u=[...s],x=[],v=y=>a[u[y]],E=y=>{for(let g=0;g<3;g++){let S=y[g],w=y[(g+1)%3],_=y[(g+2)%3],l=v(S),z=v(w),b=d.get(m(u[S],u[w]))||d.get(y.cut?.[g]);if(!b)continue;let k=z.map((N,V)=>N-l[V]),T=k[0]**2+k[1]**2+k[2]**2,B=N=>((a[N][0]-l[0])*k[0]+(a[N][1]-l[1])*k[1]+(a[N][2]-l[2])*k[2])/T,W=b.map(N=>[B(N),N]).filter(([N])=>N>1e-4&&N<1-1e-4).sort((N,V)=>N[0]-V[0]);if(!W.length)continue;let[D,H]=W[W.length>>1],R=o.count+f.length,A=y.cut?.[g]??m(u[S],u[w]);f.push([S,w,D]),u.push(H);let L=[S,R,_],C=[R,w,_];L.cut=[A,void 0,y.cut?.[(g+2)%3]],C.cut=[A,y.cut?.[(g+1)%3],void 0],E(L),E(C);return}x.push(y[0],y[1],y[2])};for(let y=0;y<n.count;y+=3)E([n.getX(y),n.getX(y+1),n.getX(y+2)]);let M=o.count+f.length;for(let[y,g]of Object.entries(e.attributes)){let S=g.itemSize,w=new t(new g.array.constructor(M*S),S,g.normalized);for(let _=0;_<o.count;_++)for(let l=0;l<S;l++)w.setComponent(_,l,g.getComponent(_,l));f.forEach(([_,l,z],b)=>{let k=o.count+b;for(let T=0;T<S;T++)w.setComponent(k,T,y==="position"?a[u[k]][T]:w.getComponent(_,T)*(1-z)+w.getComponent(l,T)*z)}),e.setAttribute(y,w)}return e.setIndex(new t(new(M>65535?Uint32Array:Uint16Array)(x),1)),f.length}function M2(e){let t=e.index,n=e.attributes.position;if(!t)return 0;let o=new Map,r=Int32Array.from({length:n.count},(h,i)=>i),a=h=>{for(;r[h]!==h;)h=r[h]=r[r[h]];return h};for(let h=0;h<n.count;h++){let i=[n.getX(h),n.getY(h),n.getZ(h)].map(d=>Math.round(d*1e3)).join();o.has(i)?r[a(h)]=a(o.get(i)):o.set(i,h)}for(let h=0;h<t.count;h+=3){let i=a(t.getX(h));r[a(t.getX(h+1))]=i,r[a(t.getX(h+2))]=i}let s=new Map;for(let h=0;h<t.count;h+=3){let i=a(t.getX(h)),d=s.get(i)||s.set(i,{n:0,lo:[1e9,1e9,1e9],hi:[-1e9,-1e9,-1e9]}).get(i);d.n++;for(let f=0;f<3;f++){let u=t.getX(h+f);[n.getX(u),n.getY(u),n.getZ(u)].forEach((x,v)=>{d.lo[v]=Math.min(d.lo[v],x),d.hi[v]=Math.max(d.hi[v],x)})}}let c=h=>{let i=s.get(h),[d,f,u]=i.hi.map((x,v)=>x-i.lo[v]);return i.n<=24&&d<.4&&u<.4&&d>.1&&u>.1&&f>4},m=[];for(let h=0;h<t.count;h+=3)c(a(t.getX(h)))||m.push(t.getX(h),t.getX(h+1),t.getX(h+2));let p=(t.count-m.length)/3;return p&&e.setIndex(new t.constructor(new t.array.constructor(m),1)),p}var E2={waterLevel:.02,polygon:[[-7.987894694399442,-22.549935341269553],[-7.9771248615490435,-22.70002537855673],[-7.956132778892359,-22.841797932956577],[-7.9154523742137695,-22.997999377431473],[-7.867172068752532,-23.131831141397704],[-7.828849046631001,-23.2164294842829],[-7.75160247476648,-23.35458339250706],[-7.641948295944461,-23.51343848504676],[-7.514208167223112,-23.64982440836896],[-7.336780399498208,-23.79168626844341],[-7.107035874805265,-23.949429633356683],[-7.078409245022858,-23.94180337429376],[-6.99611732992006,-23.680307416175722],[-6.972159842021256,-23.593489317509714],[-6.940715121485183,-23.44358450252468],[-6.92589407647665,-23.26455149443727],[-6.929736836264584,-23.168526754231056],[-6.942886506066648,-23.032273676371776],[-6.973367385879903,-22.868357359752338],[-7.001719549127445,-22.77114103295838],[-7.043137963754038,-22.65590984496234],[-7.0871245666938485,-22.557976906402487],[-7.173073877334716,-22.406881644748765],[-7.240863331073182,-22.306325083134613],[-7.3325329328049635,-22.195155241179748],[-7.388805444456387,-22.138347527698798],[-7.519572131189774,-22.02806122001669],[-7.8229065805350695,-21.796120778863962],[-7.845394800355291,-21.80435338801289],[-7.94134316677993,-22.177827766216243],[-7.9742718719461765,-22.335138472207138],[-7.987497899897865,-22.462030493944205]],center:[-7.456798273348511,-22.890403912711033]};var bl={center:[-1.7501424551010132,3.8930039405822754,-4.386573791503906],lit_srgb:[231,212,193],shade_srgb:[65,69,61],source_median_srgb:[241,236,227],changed_foot_faces:[0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31,32,33,34,35,36,37,38,39,40,41,42,43,44,45,46,47,48,49,50,51,52,53,54,55,56,57,58,59,60,61,62,63,64,65,66,67,68,69,70,71,72,73,74,75,76,77,78,79,80,81,82,83,84,85,86,87,88,89,90,91,92,93,94,95,96,97,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,114,115,116,117,118,119,120,121,122,123,124,125,126,127,128,129,130,131,132,133,134,135,136,137,138,139,140,141,142,143,144,145,146,147,148,149,150,151,152,153,154,155,156,157,158,159,160,161,162,163,164,165,166,167,168,169,2908,2909,2910,2911,2912,2913,2914,2915,2916,2917,2918,2919,2920,2921,2922,2923,2924,2925,2926,2927,2928,2929,2930,2931,2932,2933,2934,2935,2936,2937,2938,2939,2940,4063,4067,4068,4072,4073,4077,4223,4224,4225,4226,4227,4229,4230,4231,4234,4235,4236,4414,4415,19439,19440,19441],weathered_corners:[-4.984452296074341,-.7439188854702072,7.915547703925659,7.7821],texture_source:"reference/textures/facade/whole-house-oil-v171.png",rear_shade_srgb:[124,119,103],front_lit_srgb:[222,190,165],side_texture_strength:.22};var f0={materials:{WEB_HM_home_window_4:{reflection:.94,blur:1},WEB_HM_home_window_18:{reflection:1.02,blur:.92},WEB_HM_home_window_19:{reflection:.52,blur:1.25,interior:0},WEB_HM_home_window_20:{reflection:1.05,blur:.8,interior:0,frontDaylight:1,frontGlazing:1,sideCurtains:0},WEB_HM_home_window_21:{reflection:1.05,blur:.8,interior:0,frontDaylight:1,frontGlazing:1,sideCurtains:0},WEB_HM_home_window_22:{reflection:1.05,blur:.8,interior:0,roomVariation:.045,blindOpening:0,frontDaylight:1,frontGlazing:1,sideCurtains:0},WEB_HM_home_window_23:{reflection:1.05,blur:.8,interior:0,roomVariation:.045,blindOpening:0,frontDaylight:1,frontGlazing:1,sideCurtains:0},WEB_HM_home_window_24:{reflection:1.05,blur:1,frontGlazing:1,frontDaylight:0,interior:0,blindOpening:0,sideCurtains:0,roomVariation:0,lift:.6},WEB_HM_home_window_25:{reflection:.84,blur:1.45},WEB_HM_home_window_32:{reflection:1.05,blur:.8,interior:0,roomVariation:.045,blindOpening:0,frontDaylight:1,frontGlazing:1,sideCurtains:0},WEB_HM_home_window_33:{reflection:1.05,blur:.8,interior:0,roomVariation:.045,blindOpening:0,frontDaylight:1,frontGlazing:1,sideCurtains:0},WEB_HM_home_window_34:{reflection:1.05,blur:.8,interior:0,roomVariation:.045,blindOpening:0,frontDaylight:1,frontGlazing:1,sideCurtains:0},WEB_HM_home_window_35:{reflection:1.05,blur:.8,interior:.94,roomVariation:-.025,blindOpening:0,frontDaylight:1,frontGlazing:1,sideCurtains:1},WEB_HM_home_window_36:{reflection:1.05,blur:.8,interior:.94,roomVariation:.045,blindOpening:0,frontDaylight:1,frontGlazing:1,sideCurtains:1}},views:{original:{label:"Front upper left \u2014 closed curtains",eye:[1.3976149559020996,5.089506149291992,2.7602779865264893],target:[-.7384145855903625,5.089506149291992,.9640572667121887],fov:50},gathered:{label:"Front upper middle \u2014 closed curtains",eye:[4.105578891932964,5.188506126403809,-.45997825264930725],target:[1.969549410045147,5.188506126403809,-2.256199389696121],fov:50},closed:{label:"Front upper right \u2014 closed curtains",eye:[6.437035083770752,5.152506351470947,-3.2324986457824707],target:[4.3010053634643555,5.152506351470947,-5.028719902038574],fov:50},cafe:{label:"Front lower left \u2014 parted curtains",eye:[1.4343006610870361,3.1015024185180664,2.7166526317596436],target:[-.7017291188240051,3.1015024185180664,.9204317927360535],fov:50},swept:{label:"Front lower right \u2014 parted curtains",eye:[6.428346157073975,3.058502435684204,-3.2221665382385254],target:[4.292316436767578,3.058502435684204,-5.018387317657471],fov:50},roller:{label:"Rear upper left \u2014 roller",eye:[-8.710698127746582,5.148006439208984,-7.430671691894531],target:[-6.3545379638671875,5.148006439208984,-5.449339389801025],fov:50},roman:{label:"Rear upper right \u2014 roman",eye:[-5.94320011138916,5.148006439208984,-10.721724510192871],target:[-3.587040424346924,5.148006439208984,-8.740392684936523],fov:50},privacy:{label:"Small side window \u2014 privacy",eye:[-5.303554058074951,5.439507007598877,3.4764301776885986],target:[-4.0807085037231445,5.439507007598877,2.022246837615967],fov:50},attic:{label:"Attic window \u2014 centered",eye:[4.003900057220459,7.463011093139649,-11.229307524108886],target:[2.372250324630737,7.463011093139649,-9.288982740783691],fov:50}}};var Hr={points:[[-5.089419841766357,-7.194624722003937],[-5.43648081715508,-7.290950428933904],[-5.748990816535627,-7.428363466648519],[-6.038466831910721,-7.593168058219567],[-6.316425855283091,-7.771668426718831],[-6.558851281868285,-8.02407998877454],[-6.7608025342595734,-8.366365001993307],[-6.978364302466784,-8.68938999367238],[-7.22227557895765,-8.97978026500778]],width:.48,door_shift_local_x:-.7634999960743412,moved_vertices:1336};var le={about:"The Blender names the viewer depends on, by the role each plays. main.js reads them as M.* and carries no name of its own; tests/world-manifest.test.mjs checks every entry against web/island_world.glb, so a rename in Blender fails a test instead of the look.",nodes:{island:"WEB_island",meadow:"WEB_meadow",meadowTable:"WEB_meadow_table",house:"WEB_HM_home",tree:"WEB_HM_tree_og",water:"WEB_water"},materials:{housePaintRetint:"WEB_HM_home_paint_8",houseRearDoor:"WEB_HM_home_paint_9",houseRoofBoards:"WEB_HM_home_paint_0",houseRoofEdgeTrim:"WEB_HM_home_paint_39",houseEavesFront:"WEB_HM_home_paint_26",houseSillFlowers:"WEB_HM_home_garden_37",doorStep:"WEB_HM_home_garden_27",chimneyFlue:"WEB_HM_home_paint_17",pier:"WEB_HM_shore_paint_1",boat:"WEB_HM_shore_paint_0",rope:"WEB_HM_shore_paint_2",ground:"WEB_island_mat",roofPaint1:"WEB_HM_home_paint_1",roofPaint2:"WEB_HM_home_paint_2"},pictures:{oak:"aged-oak",timber:"oil_EaveTimber"},prefixes:{housePart:"WEB_HM_home_",houseWindow:"WEB_HM_home_window_",housePlaster:"WEB_HM_home_plaster_",houseGarden:"WEB_HM_home_garden_",houseFlashing:"WEB_HM_home_flashing_",houseChimney:"WEB_HM_home_chimney_"},substrings:{house:"home",bench:"HM_bench",clothes:"clothes",bark:"IllustratedBark",leaf:"IllustratedLeaf",oil:"_Oil",petal:"petal"},optional:{about:"roles a world file may lack, the viewer handling both: the shipped crown's leaf cards leave the core with blender/scripts/remove_old_crown.py (V288; the grown tree's atlas is then web/tree-leaf-atlas.*)",substrings:["leaf"]}};var u0=new URLSearchParams(location.search).has("embed")&&window.parent!==window,_2=[],z2=e=>{_2.push(e)},Pt=e=>{for(let t of _2)t(e);u0&&window.parent.postMessage({isola:"v1",...e},location.origin)},Gx={opening:!1};function k2(e,t,n){return new Promise(o=>{let r=null,a=!1,s=()=>{clearTimeout(c),removeEventListener("message",m),o(r)},c=setTimeout(()=>{a||s()},2500);function m(p){p.origin!==location.origin||!p.data||(p.data.isola==="ack"?(a=!0,Gx.opening=!!p.data.opening):p.data.isola==="go"&&(p.data.world instanceof Blob&&(r=p.data.world),s()))}addEventListener("message",m),Pt({type:"hello",glb:e,build:t,bytes:n})})}function T2(e){let t=e.geometry,{position:n,uv:o}=t.attributes;if(o?.count!==288||n.count!==o.count)return null;let r=Array.from({length:32},()=>new $),a=new Uint8Array(32),s=new $,c=new ge(new Float32Array(o.count*3),3);for(let u=0;u<o.count;u++){let x=Math.round(31*o.getX(u));if(x<0||x>31)return null;o.getY(u)<.99&&(r[x].add(s.fromBufferAttribute(n,u).applyMatrix4(e.matrixWorld)),a[x]++)}if(a.some(u=>u!==8))return null;let m=new $(.006,0,.06),p=new Float32Array(32),h=new $,i=0,d=0,f=0;for(let u=0;u<r.length;u++){let x=Math.max(0,(u-2)/29),v=4*x*(1-x);r[u].multiplyScalar(1/a[u]).addScaledVector(m,Ro.smoothstep(x,.9,1)),u&&(s.subVectors(r[u],r[u-1]),p[u]=p[u-1]+s.length(),s.normalize(),h.addScaledVector(s,x-d),i+=s.y*(v-f)),d=x,f=v}if(Math.abs(i)<.01)return null;for(let u=0;u<o.count;u++){let x=Math.round(31*o.getX(u));c.setXYZ(u,Math.max(0,(x-2)/29),p[x],o.getY(u))}return t.setAttribute("cord",c),{eye:r[2],sag:h.divideScalar(i),tie:m}}var A2=`
  vLay=cord;
  float t=cord.x;
  vec3 shift=cross(spin,uEye-uBoatC)+vec3(0.,uBoatHeave,0.);
  if(t==0.) rB+=cross(spin,rB)+vec3(0.,uBoatHeave,0.);
  else {
    rB+=shift*(1.-t)+uTie*smoothstep(.9,1.,t);
    rB.y+=4.*t*(1.-t)*dot(uSag,shift);
  }
`,R2=`
  {
    float lay=vLay.y*30.-3.*vLay.z, k=fwidth(lay), st=abs(fract(lay)-.5)*2., w=max(.03,1.2*k), far_=smoothstep(.22,.60,k);
    float wrap=1.-smoothstep(.018,.048,min(vLay.x,1.-vLay.x)), fine=1.-smoothstep(.09,.4,fwidth(vLay.y)*88.);
    float yarn=.5+.25*sin(vLay.y*611.+vLay.z*37.)+.25*sin(vLay.y*283.-vLay.z*61.);
    vec3 cord_=mix(vec3(.215,.132,.064),vec3(.370,.250,.135),.8*smoothstep(.52-w,.52+w,st+.10*(yarn-.5)))*(.90+.20*mix(.5,yarn,fine));
    cord_=mix(cord_,vec3(.052,.031,.022),.9*(1.-smoothstep(.10,.10+w,st)));
    outgoingLight=mix(cord_,vec3(.225,.143,.074),far_);
    outgoingLight*=1.-wrap*(.32+.27*fine*sin(6.2831853*88.*vLay.y));
  }
`;var L2="textureGrad(uWoodTile,at,clamp(dFdx(g),-px,px)*s,clamp(dFdy(g),-px,px)*s)";if(!wo.includes(L2))throw new Error("shore-wood: the read in wood-brush.js has changed");var d0=wo.replace(L2,()=>"textureLod(uWoodTile,at,log2(max(1.,px*.76*float(textureSize(uWoodTile,0).x))))");var{sin:Wr,cos:m0,PI:_s,abs:Ho,min:Rt,max:ut,hypot:zs,floor:Ml,sign:Ux}=Math,Je=(e,t,n)=>new $(e,t,n),D2={c:[-7.45679827,-22.89040391],axis:[.3278029,-.94474613]},Vx=1,$x=2,B2=3,jx=4,C2=5,Kx=6,H2=7,W2=8,P2=9,N2=10,Xx=11,Yx=[[[.026,-.117],[.125,-.1072],[.226,-.106],[.32,-.1045],[.402,-.074],[.464,-.012],[.4985,.1]],[[.026,-.117],[.123,-.1065],[.221,-.105],[.313,-.1015],[.3925,-.071],[.4535,-.011],[.4862,.1016]],[[.026,-.113],[.1175,-.102],[.21,-.099],[.2965,-.0905],[.3695,-.0555],[.424,.0035],[.458,.1075]],[[.025,-.1025],[.1075,-.09],[.192,-.0855],[.269,-.07],[.332,-.031],[.378,.0255],[.412,.118]],[[.025,-.087],[.0955,-.0715],[.1675,-.0595],[.231,-.034],[.2785,.0105],[.311,.067],[.346,.136]],[[.028,-.06],[.0775,-.0365],[.127,-.01],[.163,.027],[.19,.0675],[.214,.11],[.25,.1635]]],Zx={1:[[.985,-.054],[1.046,-.024],[1.098,.016],[1.143,.064],[1.18,.118],[1.211,.18],[1.238,.262]],"-1":[[-1,-.054],[-1.062,-.026],[-1.114,.008],[-1.16,.05],[-1.202,.098],[-1.236,.15],[-1.274,.215]]},Ca=e=>e<=0?0:e>=12?13:e+.5,Qx=[-1,...Array.from({length:11},(e,t)=>(t-5)*.19),1],F2=(e,t,n,o,r)=>t+.5*r*(n-e+r*(2*e-5*t+4*n-o+r*(3*(t-n)+o-e))),Ts=(e,t)=>{if(e<0){let o=Ts(0,t),r=Ts(1,t);return o.map((a,s)=>2*a-r[s])}if(e>12){let o=Ts(12,t),r=Ts(11,t);return o.map((a,s)=>2*a-r[s])}if(e===0||e===12){let o=Zx[e?1:-1][t];return[o[0],.0175,o[1]]}let n=Yx[Ho(e-6)][t];return[Qx[e],n[0],n[1]]},Jx=Array.from({length:7},(e,t)=>Array.from({length:15},(n,o)=>Ts(o-1,t))),Yo=(e,t)=>{let n=Rt(12.99999,ut(0,t*13)),o=Rt(11,ut(0,n<1.5?0:Ml(n-.5))),r=Ca(o),a=Ca(o+1),s=a-r,c=(n-r)/s,m=Jx[e],p=(h,i)=>{let d=h?Ca(h)-Ca(h-1):1.5,f=h<12?Ca(h+1)-Ca(h):1.5,u=(m[h+1][i]-m[h][i])/d,x=(m[h+2][i]-m[h+1][i])/f;return(u*f+x*d)/(d+f)};return[0,1,2].map(h=>{let i=m[o+1][h],d=m[o+2][h],f=p(o,h)*s,u=p(o+1,h)*s,x=c*c,v=x*c;return(2*v-3*x+1)*i+(v-2*x+c)*f+(3*x-2*v)*d+(v-x)*u})},eg=(e,t)=>e<0?Yo(0,t).map((n,o)=>2*n-Yo(1,t)[o]):e>6?Yo(6,t).map((n,o)=>2*n-Yo(5,t)[o]):Yo(e,t),qn=(e,t)=>{let n=Rt(5,Ml(t)),o=t-n,r=[-1,0,1,2].map(a=>eg(n+a,e));return[0,1,2].map(a=>F2(r[0][a],r[1][a],r[2][a],r[3][a],o))},As=(e,t)=>{let o=qn(ut(0,e-.004),t),r=qn(Rt(1,e+.004),t),a=qn(e,ut(0,t-.05)),s=qn(e,Rt(6,t+.05)),c=Je(r[0]-o[0],r[2]-o[2],r[1]-o[1]);return Je(s[0]-a[0],s[2]-a[2],s[1]-a[1]).cross(c).normalize().multiplyScalar(-1)},Sl=e=>{let t=0,n=1;for(let o=0;o<24;o++){let r=(t+n)/2;Yo(4,r)[0]<e?t=r:n=r}return(t+n)/2},Pr=.027,p0=(e,t,n=Pr)=>{let o=qn(e,t),r=As(e,t);return Je(o[0]-r.x*n,o[2]-r.y*n,ut(.004,o[1]-r.z*n))},ks=e=>{let t=0,n=1;for(let o=0;o<24;o++){let r=(t+n)/2;Yo(6,r)[0]<e?t=r:n=r}return Yo(6,(t+n)/2)},Lt={x:.48,w:.05,y:.058,t:.0175},O2=[[-.84,.055,.87,.15],[-.8,-.118,.89,-.07]],q2=Lt.y+Lt.t+.018;function I2(e=!1){let{put:t,index:n,mesh:o}=ra(Je(1,1,1),e,900),[r,a]=D2.c,[s,c]=D2.axis,m=(M,y)=>y?Je(M.x*s-M.z*c,M.y,M.x*c+M.z*s):Je(r+M.x*s-M.z*c,.02+M.y,a+M.x*c+M.z*s),p=(M,y,g,S,w)=>w?n.push(M,g,y,M,S,g):n.push(M,y,g,M,g,S),h=(M,y)=>M*20+y,i=(M,y,g=0)=>{let S=ut(0,Rt(1,(ks(ut(-1.2,Rt(1.2,M)))[2]-y)/.2)),w=y<Lt.y-.01?.3*ut(0,1-ut(0,Ho(Ho(M)-Lt.x)-Lt.w)/.07):0,_=.26*ut(0,Rt(1,(Ho(M)-.8)/.25));return ut(.25,1-.38*S-w-_*(.4+.6*S))},d=e?26:46,f=.0062;for(let M of[1,-1])for(let y=0;y<6;y++)for(let g of[0,1]){let S=e?[0,.5,1]:[0,.33,.67,1],w=[],_=g?[...S.map(l=>[l,-Pr-f*.8*(1-l),0]),[1,-Pr-f*.8,1]]:[[0,-.001,1],[0,f-.0014,1],...S.map(l=>[l+(l?0:.02),f*(1-l),0])];for(let[l,z,b]of _){let k=[];for(let T=0;T<=d;T++){let B=T/d,W=B,D=Rt(6,y+l),H=qn(W,D),R=As(W,D),A=Rt(1,Rt(W,1-W)*14),L=g?z:z*A,C=Je(H[0]+R.x*L,H[2]+R.y*L,ut(g?.003:0,H[1]+R.z*L)),N=Je(0,1,0).addScaledVector(R,-R.y).normalize(),V=g?b?N.clone():R.clone().multiplyScalar(-1):b?N.clone().multiplyScalar(-1).addScaledVector(R,.35):R.clone();V.normalize(),C.z*=M,V.z*=M;let U=H[0],Q=(l-.5)*2,X=zs(...Yo(y+1,W).map((J,re)=>J-Yo(y,W)[re]))/2;k.push(t(m(C),m(V,1),[U,Q*X,b?1:0,h(g?$x:Vx,y+(M<0?6:0))],[X,1,1.2,g?i(U,H[2])*(b?.62:1):b?.5:1]))}w.push(k)}for(let l=0;l+1<w.length;l++){if(!g&&l===1)continue;let z=g&&l===w.length-2?M>0:M>0!=!!g;for(let b=0;b<d;b++)p(w[l][b],w[l+1][b],w[l+1][b+1],w[l][b+1],z)}}function u(M,y,g,S,w,{r:_=.004,caps:l=[1,1],shade:z=()=>1,h:b=null}={}){let k=e?1:2,T=4*(k+1),B=[],W=[];for(let C=0;C<=y;C++)W.push(g(C/y));let D=0,H=W.map(([C,N],V)=>{let U=W[ut(0,V-1)][0],Q=W[Rt(y,V+1)][0],X=Q.clone().sub(U).normalize(),J=N.clone().addScaledVector(X,-N.dot(X)).normalize();return[C,X,J,X.clone().cross(J)]}),R=W.reduce((C,N,V)=>C+(V?N[0].distanceTo(W[V-1][0]):0),0),A=(C,N)=>{let[V,U,Q,X]=H[C],[J,re]=b?b(C/y):[S,w],ae=[],ne=Rt(_,J*.8,re*.8),Z=N?ne*.45:0;for(let oe=0;oe<4;oe++)for(let se=0;se<=k;se++){let ee=(oe+se/k)*_s/2,te=[1,-1,-1,1][oe],G=[1,1,-1,-1][oe],F=m0(ee),P=Wr(ee),q=te*(J-ne-Z)+F*ne,j=G*(re-ne-Z)+P*ne,ce=V.clone().addScaledVector(Q,q).addScaledVector(X,j),de=Q.clone().multiplyScalar(F).addScaledVector(X,P).addScaledVector(U,N*.8).normalize();ae.push(t(m(ce),m(de,1),[D-R/2,q,j,M],[J,re,R/2,z(ce,de)]))}return ae},L=Rt(.0035,R/y*.3);for(let C=0;C<=y;C++)if(C&&(D+=W[C][0].distanceTo(W[C-1][0])),C===0&&l[0])B.push(A(0,-1)),H[0][0]=H[0][0].clone().addScaledVector(H[0][1],L),B.push(A(0,0));else if(C===y&&l[1]){let N=H[y][0].clone();H[y][0]=N.clone().addScaledVector(H[y][1],-L),B.push(A(y,0)),H[y][0]=N,B.push(A(y,1))}else B.push(A(C,0));for(let C=0;C+1<B.length;C++)for(let N=0;N<T;N++)p(B[C][N],B[C][(N+1)%T],B[C+1][(N+1)%T],B[C+1][N]);for(let C of[0,1])if(l[C]){let N=B[C?B.length-1:0],[V,U]=H[C?y:0],Q=U.clone().multiplyScalar(C?1:-1),X=t(m(V),m(Q,1),[(C?1:-1)*R/2,0,0,M],[S,w,R/2,z(V,Q)]);for(let J=0;J<T;J++)C?n.push(X,N[J],N[(J+1)%T]):n.push(X,N[(J+1)%T],N[J])}}let x=Je(0,0,1),v=Je(0,1,0);{let M=[[-1.293,.292],[-1.288,.24],[-1.27,.18],[-1.236,.092],[-1.18,.008],[-1.1,-.048],[-1,-.084],[-.86,-.112],[-.66,-.138],[-.44,-.158],[-.22,-.172],[0,-.178],[.22,-.172],[.44,-.158],[.66,-.138],[.84,-.114],[.96,-.092],[1.052,-.052],[1.128,.012],[1.194,.102],[1.24,.19],[1.272,.27],[1.29,.335],[1.3,.392]],y=M.length-1,g=_=>{let l=Rt(y-1e-6,_*y),z=Ml(l),b=l-z,k=B=>M[ut(0,Rt(y,B))];return[0,1].map(B=>F2(k(z-1)[B],k(z)[B],k(z+1)[B],k(z+2)[B],b))},S=_=>.026+.012*ut(0,Rt(1,(Ho(_)-.8)/.3)),w=_=>{let l=g(ut(0,_-.01)),z=g(Rt(1,_+.01)),b=zs(z[0]-l[0],z[1]-l[1]);return[-(z[1]-l[1])/b,(z[0]-l[0])/b]};u(h(H2,0),e?40:70,_=>{let l=g(_),z=w(_),b=S(l[0]);return[Je(l[0]+z[0]*b,l[1]+z[1]*b,0),x]},.0175,.03,{r:.006,h:_=>[.0175+.002*ut(0,Ho(_-.5)*2-.93)/.07,S(g(_)[0])]});for(let _ of[1,-1])u(h(H2,_>0?1:2),9,l=>{let z=_>0?1:0,b=l*5.9+.05,k=qn(z,b);return[Je(k[0]-_*(.04-.006*l),k[2]+.012*(1-l),0),x]},.023,.016,{r:.004,shade:l=>i(l.x,l.y)})}[-.855,-.665,-.475,-.285,-.095,.095,.285,.475,.665,.855].forEach((M,y)=>{let g=Sl(M);u(h(B2,y),e?18:30,S=>{let w=S*2-1,_=Ho(w)*5.88,l=p0(g,_,Pr+.0085);if(_<.9){let z=p0(g,.9,Pr+.0085);l.y=ut(l.y,z.y)}return l.z*=Ux(w)||1,Ho(w)<.02&&(l.z=0),[l,Je(1,0,0)]},.0115,.0062,{r:.003,caps:[0,0],shade:S=>i(S.x,S.y)})}),[[0,.83],[.106,.7],[-.106,.69],[.212,.47],[-.212,.48]].forEach(([M,y],g)=>{let S=w=>-.0585+.078*w*w+.002*Wr(g*2.1);u(h(jx,g),e?6:12,w=>{let _=(w*2-1)*y;return[Je(_+.008*Wr(g*3),S(_),M*(1-.1*(_/y)**2)),x]},.048,.0065,{r:.0035,shade:(w,_)=>i(w.x,w.y+.03)*(_.y<-.3?.5:1)*(1-.22*ut(0,(Ho(w.z)-.2)/.06))})});for(let M of[1,-1])u(h(B2,M>0?10:11),e?10:18,y=>{let g=(y*2-1)*.74,S=Sl(g),w=3,_=6;for(let z=0;z<18;z++){let b=(w+_)/2;qn(S,b)[2]<.029?w=b:_=b}let l=p0(S,w,Pr+.021);return l.y=.029,l.z*=M,[l,v]},.0125,.0065,{r:.003,shade:y=>i(y.x,y.y)});for(let M of[1,-1]){let y=Sl(M*Lt.x),g=4,S=6;for(let _=0;_<18;_++){let l=(g+S)/2;qn(y,l)[2]<Lt.y?g=l:S=l}let w=p0(y,g,Pr+.004).z;u(h(W2,M>0?1:0),12,_=>[Je(M*Lt.x,Lt.y+.003*m0((_-.5)*_s),(_*2-1)*w),Je(1,0,0)],Lt.w,Lt.t,{r:.006,shade:(_,l)=>(l.y<-.3?.42:1)*(1-.34*ut(0,(Ho(_.z)-.28)/.13))});for(let _ of[1,-1]){let l=ks(M*Lt.x);u(h(W2,2+(M>0?2:0)+(_>0?1:0)),6,z=>{let b=z*_s/2,k=l[2]-Lt.y-.012;return[Je(M*Lt.x,Lt.y+Lt.t+.004+k*(1-m0(b))*.92,_*(w-.004-.07*(1-Wr(b))+.01*z)),Je(1,0,0)]},.0095,.009,{r:.003,h:z=>[.0095,.007+.009*Wr(z*_s)],shade:()=>.86})}}for(let M of[1,-1]){let y=(g,S,w)=>{let _=g,l=Yo(6,_),z=As(_,5.9),b=zs(z.x,z.z)||1,k=Je(z.x/b,0,z.z/b);return Je(l[0]+k.x*S,l[2]+w,ut(.012,l[1]+k.z*S)*M)};u(h(C2,M>0?0:1),e?30:54,g=>{let S=As(g,5.9),w=zs(S.x,S.z)||1;return[y(g,-.0145,.0275),Je(S.x/w,.12,M*S.z/w)]},.0295,.0265,{r:.007,shade:(g,S)=>{let w=S.z*M<-.3;return S.y<-.4?.5:w?.74:1}}),u(h(Kx,M>0?0:1),e?30:54,g=>{let S=As(g,5.8),w=zs(S.x,S.z)||1;return[y(g,.0065,-.0165),Je(0,1,0).addScaledVector(Je(S.x/w,0,M*S.z/w),-.12)]},.0125,.0085,{r:.006,shade:(g,S)=>S.y<-.4?.72:1})}for(let[M,y,g]of[[1,.945,1.225],[-1,.93,1.262]]){let S=e?5:9,w=e?4:8,_=b=>ut(.003,ks(M*b)[1]-.03),l=(b,k)=>ks(M*b)[2]+.03+.008*(1-k*k),z=[];for(let b=0;b<=S;b++){let k=y+(g-y)*b/S,T=[];for(let B=0;B<=w;B++){let W=B/w*2-1,D=b===0?.035*(1-W*W):.035*(1-W*W)*(1-b/S)**2;T.push(t(m(Je(M*(k+D),l(k,W),W*_(k))),m(Je(0,1,.06*W).normalize(),1),[M*(k+D),W*_(k),0,h(P2,M>0?0:1)],[_(k),1,1.3,1-.3*ut(0,Ho(W)-.72)/.28]))}z.push(T)}for(let b=0;b<S;b++)for(let k=0;k<w;k++)p(z[b][k],z[b][k+1],z[b+1][k+1],z[b+1][k],M<0);u(h(P2,M>0?2:3),e?6:12,b=>{let k=b*2-1;return[Je(M*(y+.035*(1-k*k)),l(y,k)-.01,k*(_(y)+.006)),v]},.0125,.007,{r:.004,shade:(b,k)=>k.y<-.3?.5:.95})}for(let M of[1,-1]){let g=ks(.15),S=g[2]+.054,w=M*(g[1]-.016);u(h(C2,M>0?2:3),4,l=>[Je(.15+(l-.5)*.17,S+.0045,w),x],.023,.0085,{r:.005});let _=l=>{let z=(l-.5)*1.36*_s;return Je(.15+.024*Wr(z)*(1+.1*Ho(l-.5)*2),S+.052-.03*m0(z),w)};u(h(N2,0),e?9:16,l=>[_(l),x],.0052,.0046,{r:.0044}),u(h(N2,1),2,l=>[Je(.15,S+.008+.016*l,w),x],.0064,.0064,{r:.006})}return O2.forEach(([M,y,g,S],w)=>u(h(Xx,w),e?9:22,_=>[Je(M+(g-M)*_,q2+.002*Wr(_*3.1),y+(S-y)*_),x],.015,.015,{r:.0145,shade:(_,l)=>l.y<-.5?.55:1,h:_=>{let l=ut(0,Rt(1,(_-.7)/.13)),z=l*l*(3-2*l),b=ut(0,(_-.965)/.035);return[(.0125+.0025*Rt(1,_/.08))*(1-z)+.05*z*(1-.22*b*b),.015*(1-z)+.0052*z]}})),o()}var On=e=>{let t=String(+e.toFixed(5));return e<0?"("+(/\./.test(t)?t:t+".")+")":/\./.test(t)?t:t+"."},tg=[.17,-.92],G2=d0+`
uniform float uBoatLow, uBoatNone;
float halfBreadth(float x){ float q=max(0.,1.-x*x/1.5876); return .4985*pow(q,.8); }

float shadeInBoat(vec3 at,float kind){
  vec2 lean=vec2(${tg.map(On)}), wave=.0050*(vec2(bnNoise(at.xz*17.),bnNoise(at.zx*15.+7.))-.5)+.0024*(vec2(bnNoise(at.xz*61.+3.),bnNoise(at.zx*57.+11.))-.5), p=at.xz+wave; float in_=-1.;
  float top=.150+.070*at.x*at.x, up=top-at.y; if(up>.012&&kind!=1.&&kind!=5.&&kind!=9.){ vec2 q=p-lean*up; in_=max(in_,q.y-(halfBreadth(q.x)-.046)); }
  up=${On(Lt.y+Lt.t)}-at.y; if(up>.030&&kind!=1.){ vec2 q=p-lean*up; in_=max(in_,min(${On(Lt.w)}-abs(abs(q.x)-${On(Lt.x)}),halfBreadth(q.x)-abs(q.y))); }
  up=.150+.110*at.x*at.x-at.y; if(up>.030&&kind!=1.&&kind!=5.&&kind!=9.){ vec2 q=p-lean*up; float w=q.y/max(.05,halfBreadth(q.x)); in_=max(in_,abs(q.x)-.935-.035*(1.-w*w)); }
  up=${On(q2)}-at.y; if(up>.006&&kind!=11.&&kind!=1.){ vec2 q=p-lean*up;
    ${O2.map(([e,t,n,o])=>`{ float f=(q.x-(${On(e)}))/${On(n-e)}; if(f>.0&&f<1.) in_=max(in_,mix(.0135,.049,smoothstep(.70,.83,f))-abs(q.y-(${On(t)})-(${On(o-t)})*f)); }`).join(`
    `)} }
  return in_;
}
vec3 boatPaint(vec4 o,vec4 h,vec4 hull,vec3 way){
  float code=floor(o.w+.5),kind=floor(code/20.),n=code-kind*20.,px=max(length(dFdx(o.xyz)),length(dFdy(o.xyz))),near=1.-smoothstep(.0010,.0050,px),fine=1.-smoothstep(.0025,.0090,px);
  float s=o.y+o.z*1.31, soft=max(.0007,.6*px);
  bool skin_=kind==1.||kind==2.;
  float ex=h.x-abs(o.y),ez=skin_||kind==9.&&n<1.5?1.:h.y-abs(o.z),edge=skin_?h.x+o.y:min(max(ex,ez),1.);

  float slow=bnNoise(vec2(o.x*2.7+code*7.3,code*.37+s*3.)), rag=bnNoise(vec2(o.x*31.+code*3.,s*60.));
  if(kind==10.){ float rust=smoothstep(.52,.60,bnNoise(o.xy*160.+code)),rubbed=smoothstep(.50,.62,o.y/max(h.x,.001)+.3*(rag-.5)); return mix(mix(vec3(.100,.092,.088),vec3(.150,.074,.036),rust*.7),vec3(.330,.316,.290),.65*rubbed*near)*mix(.5,1.,h.w); }

  vec3 c; float bare=0., ply=1.;
  if(kind==1.){ c=vec3(.800,.690,.440); bare=.12; }
  else if(kind==2.) c=mix(vec3(.330,.176,.078),vec3(.268,.142,.070),step(.5,fract(n*.5+.2)));
  else if(kind==3.) c=vec3(.440,.250,.112);
  else if(kind==4.) c=mix(vec3(.500,.322,.168),vec3(.430,.270,.146),fract(n*.618+.2));
  else if(kind==5.) c=vec3(.600,.385,.165);
  else if(kind==6.) c=vec3(.420,.150,.034);
  else if(kind==7.) c=vec3(.360,.158,.040);
  else if(kind==8.) c=vec3(.430,.212,.080);
  else if(kind==9.){ c=vec3(.740,.650,.430); bare=.12; ply=n<1.5?.55:.8; }
  else { c=vec3(.640,.420,.190); float along=o.x/max(h.z,.01)*.5+.5, collar=step(.345,along)*step(along,.415), blade=smoothstep(.798,.800,along+.008*(rag-.5)); c=mix(c,vec3(.230,.108,.052),collar); c=mix(c,vec3(.760,.660,.430),blade); bare=.34*blade; ply=1.-.6*collar;
    c*=1.-.42*(1.-smoothstep(.0006,.0014+px,abs(abs(along-.38)-.035)*2.*h.z))*fine; }
  vec3 flat_=c; c=mix(c,woodPaint(c,vec2(o.x*(kind==1.?.8:1.15),s*(kind==1.?.9:1.35)),code*.413,bare,px*1.2),ply);
  if(!skin_||kind==2.) c*=1.+.20*(bnNoise(vec2(o.x*9.+code,s*430.))-.5)*near;

  float hard=smoothstep(.0,.0032+.0030*rag+.7*px,max(0.,skin_?edge:min(ex,1.)>.9?ez:edge)), rubbed=(1.-hard)*smoothstep(.40,.46,slow)*(kind==11.?0.:1.);
  if(!skin_) c=mix(c,(kind==4.?vec3(.700,.520,.320):kind==11.?c*1.3:vec3(.800,.580,.310)),rubbed*(kind==5.||kind==8.?.72:.50)*fine);
  if(kind==4.){ float tread=(1.-smoothstep(.12,.40,abs(o.x)+.10*(slow-.5)))*step(.5,way.y); c=mix(c,vec3(.560,.440,.300),.55*tread*smoothstep(.40,.46,bnNoise(vec2(o.x*5.+code,s*46.))+.10*(rag-.5))); }
  if(kind==8.){ float sat=exp(-5.*o.x*o.x); c=mix(c,vec3(.620,.400,.215),.42*sat*smoothstep(.42,.48,bnNoise(vec2(o.x*4.+code,s*40.)))); }
  if(kind==5.){
    float silver=smoothstep(.55,.60,bnNoise(vec2(o.x*2.9+code*2.,s*19.))+.12*(rag-.5)); c=mix(c,vec3(.600,.490,.335),.42*silver);
    if(n<1.5&&o.z>0.){ float cut=abs(abs(o.x+.04)-.41+o.y*1.6)/1.89; c*=1.-.55*(1.-smoothstep(.0006,.0014+px*.7,cut))*fine;
      vec2 q=vec2((fract(o.x/.19+.5)-.5)*.19,o.y); float d=length(q); c=mix(c,vec3(.360,.185,.066),(1.-smoothstep(.0052,.0056+px*.6,d))*.75*fine); c*=1.-.40*near*(1.-smoothstep(0.,.0011,abs(d-.0057)))*step(-.2,q.y/.0057); }
  }
  if(kind==9.&&n<1.5){ float seam=abs(fract(o.y/.052+.5)-.5)*.052; c*=mix(.93,1.05,fract(floor(o.y/.052+.5)*.618+.3)); c*=1.-.62*(1.-smoothstep(.0010,.0018+px*.6,seam)); }

  if(skin_){
    float bay=abs(fract(o.x/.19)-.5)*.19,d=length(vec2(bay,edge-.010)),on=step(abs(o.x),.93)*(1.-step(.5,o.z));
    c=mix(c,kind==1.?vec3(.470,.330,.190):vec3(.480,.230,.095),on*(1.-smoothstep(.0030,.0036+px*.6,d))*near*.8); c*=1.-.30*on*near*(1.-smoothstep(.0,.0014,abs(d-.0040)))*step(edge-.010,.001);
    float under=h.x-o.y, band=(kind==1.?.0065:.0045)+.0045*slow+.0020*(rag-.5);
    if(kind==1.) c=mix(c,c*vec3(.50,.45,.50),(1.-smoothstep(band-soft,band+soft,under))*(1.-.55*smoothstep(.004,.012,px)));
    else c*=1.-.46*(1.-smoothstep(band-soft,band+soft,edge))*(1.-.5*smoothstep(.004,.012,px));
    c=mix(c,flat_*(kind==1.?vec3(1.20,1.22,1.28):vec3(1.7,1.62,1.5)),(1.-smoothstep(.0014-.5*soft,.0024+soft,kind==1.?edge:under))*(1.-step(.5,o.z))*.62*fine*smoothstep(.30,.36,slow));
  }

  float lit=1.;
  if(kind==1.||kind==6.||kind==7.){ float face=dot(way,normalize(vec3(-.17,.55,.92)))+.10*(bnNoise(vec2(o.x*6.+code,s*24.))-.5)+.05*(rag-.5), w=max(.012,1.5*fwidth(face)); lit=smoothstep(.10-w,.10+w,face); }

  else { vec3 at=vec3(hull.x,hull.w,hull.y); float in_=shadeInBoat(at,kind); lit=1.-smoothstep(-soft,soft,in_); float turn=dot(way,normalize(vec3(-.17,.75,.92))); lit*=smoothstep(-.02,.06,turn+.05*(rag-.5)); }
  float day=(1.-uBoatNone)*(1.-.7*uBoatLow)*(1.-.70*smoothstep(.008,.034,px));
  c*=mix(vec3(1.),mix(kind==1.?vec3(.640,.660,.800):vec3(.500,.455,.560),kind==1.?vec3(1.03,1.01,.98):vec3(1.20,1.14,1.02),lit),day);

  if(kind==2.||kind==3.||kind==4.){ float mark=hull.w+.030+.016*(slow-.5)+.006*(rag-.5); c*=mix(vec3(1.),vec3(.76,.74,.72),1.-smoothstep(-soft,soft,mark+.012)); }
  if(kind==1.){

    float hh=hull.z+.0040*(slow-.5)+.0030*(rag-.5)+.002*sin(28.*hull.x+17.*hull.y), k=soft+.0010;
    c*=mix(vec3(1.),vec3(.76,.77,.74),1.-smoothstep(.036-k,.036+k,hh+.018*(bnNoise(vec2(o.x*11.,3.))-.5)));
    c=mix(c,vec3(.250,.262,.130)*(.8+.5*rag),.62*(1.-smoothstep(.017-k,.017+k,hh))*smoothstep(.0,.02,.02+px));
    c*=mix(vec3(1.),vec3(.42,.44,.46),1.-smoothstep(.0085-k,.0085+k+.5*px,hh)); c+=vec3(.150,.170,.165)*near*(1.-smoothstep(.0008,.0016,abs(hh-.0105)))*smoothstep(.45,.52,slow);
    float keel=1.-smoothstep(-.047,-.041,hull.w); c=mix(c,vec3(.290,.092,.012),keel);
    float run=smoothstep(.80,.84,bnNoise(vec2(o.x*74.+1.6*slow,1.7+hull.w*4.)))*smoothstep(.015,.085,hull.w); c*=1.-.15*run*vec3(.5,.8,1.)*fine;
  }
  return c*mix(.62,1.,smoothstep(.2,1.,h.w));
}
`;var nt={c:{value:new $(0,.02,0)},axis:{value:new ke(1,0)},level:{value:.02},heave:{value:0},roll:{value:0},pitch:{value:0},ready:!1};function U2(e,t={value:.02}){nt.level=t,e.then(n=>{nt.c.value.set(n.center[0],.02,n.center[1]);let o=0,r=[1,0];for(let a of n.polygon)for(let s of n.polygon){let c=s[0]-a[0],m=s[1]-a[1],p=c*c+m*m;p>o&&(o=p,r=[c,m])}nt.axis.value.set(r[0],r[1]).normalize(),nt.ready=!0}).catch(()=>{})}var Ha=e=>2*Math.PI/e;function V2(e,t=nt.level.value){nt.heave.value=t-.02+.02*Math.sin(e*Ha(4.3))+.008*Math.sin(e*Ha(3.1)+1.3),nt.roll.value=.021*Math.sin(e*Ha(4.7)+.7)+.009*Math.sin(e*Ha(3.3)),nt.pitch.value=.012*Math.sin(e*Ha(3.9)+2)+.005*Math.sin(e*Ha(5)+.4)}function $2(e,t,n){t.updateWorldMatrix(!0,!1);let o=n&&T2(t),r={value:t.matrixWorld.clone().invert()},a=e.onBeforeCompile;e.onBeforeCompile=s=>{a&&a.call(e,s),Object.assign(s.uniforms,{uBoatC:nt.c,uBoatAxis:nt.axis,uBoatHeave:nt.heave,uBoatRoll:nt.roll,uBoatPitch:nt.pitch,uBoatInv:r}),o&&Object.assign(s.uniforms,{uEye:{value:o.eye},uSag:{value:o.sag},uTie:{value:o.tie}}),n||Object.assign(s.uniforms,{uBoatSea:nt.level,uWoodTile:Gt,uBoatLow:Jn,uBoatNone:er});let c=o?"varying vec3 vLay;":n?"":"varying vec4 vHull, vOak, vOakHalf; varying vec3 vPlank;";s.vertexShader=c+(o?"attribute vec3 cord; uniform vec3 uEye,uSag,uTie;":n?"":"attribute vec4 oak, oakHalf; uniform float uBoatSea;")+`uniform vec3 uBoatC; uniform vec2 uBoatAxis; uniform float uBoatHeave, uBoatRoll, uBoatPitch; uniform mat4 uBoatInv;
`+s.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
      {
        vec3 wpB = (modelMatrix * vec4(transformed, 1.0)).xyz;
        vec3 rB = wpB - uBoatC;
        vec2 across=vec2(-uBoatAxis.y,uBoatAxis.x);
        vec3 spin=vec3(uBoatRoll*uBoatAxis+uBoatPitch*across,0.).xzy;
        ${o?A2:n?`
          rB+=(cross(spin,rB)+vec3(0.,uBoatHeave,0.))*(1.-smoothstep(.9,2.4,length(rB.xz)));`:`
          vHull.xy=vec2(dot(rB.xz,uBoatAxis),dot(rB.xz,across));
          vHull.w=rB.y; vOak=oak; vOakHalf=oakHalf;
          { vec3 nB=mat3(modelMatrix)*normal; vPlank=vec3(dot(nB.xz,uBoatAxis),nB.y,dot(nB.xz,across)); }
          rB+=cross(spin,rB)+vec3(0.,uBoatHeave,0.);
          vHull.z=rB.y+uBoatC.y-uBoatSea;
          transformedNormal+=cross(mat3(viewMatrix)*spin,transformedNormal);`}
        transformed = (uBoatInv * vec4(rB + uBoatC, 1.0)).xyz;
      }`),s.fragmentShader=c+(n?"":aa+G2)+s.fragmentShader.replace("#include <opaque_fragment>",(o?R2:n?"":"outgoingLight=boatPaint(vOak,vOakHalf,vHull,normalize(vPlank));")+`
#include <opaque_fragment>`)},e.customProgramCacheKey=()=>"boat-worn-"+(o?"mooring":n?"rope":"hull-brushed")}var{sin:In,cos:h0,PI:og,abs:v0,min:ng,max:rg}=Math,vn=(e,t,n)=>new $(e,t,n),El=og*2,po={s:[-2.735,2.7],t:.446,top:.342,thick:.058},xn={t:.335,w:.083,y:[.118,.283]},no={t:.372,w:.078,y:[.34,.418]},gn={r:.086,top:.876,foot:-1.25},yn={r:.097,top:.868,tie:.735},_l={s:.092,t:.052,foot:-1.15},Eo={s:.128,w:.04,y:[.04,.116],t:.7},ur={s:-2.894,w:.146,t:.392,top:.186},K2=200,zl=150,kl=100,ag=()=>{let e=[],[t,n]=po.s,o=29,r=t,a=Array.from({length:o},(m,p)=>.15+.062*tr(p+3)),s=Array.from({length:o-1},(m,p)=>.007+.01*tr(p+71)),c=(n-t-s.reduce((m,p)=>m+p,0))/a.reduce((m,p)=>m+p,0);return a.forEach((m,p)=>{e.push({s:r+m*c/2,w:m*c/2,k:p}),r+=m*c+(s[p]||0)}),e};function X2(e=!1){let{piece:t,bolt:n,put:o,index:r,mesh:a}=ra(vn(1,1,1),e,K2),[s,c]=ot.centre,[m,p]=ot.axis,h=vn(m,0,p),i=vn(-p,0,m),d=vn(0,1,0),f=(y,g,S)=>vn(s+m*y-p*g,S,c+p*y+m*g),u=1;for(let y of[-1,1])t(u++,f(po.s[0]+.035,y*xn.t,(xn.y[0]+xn.y[1])/2),f(po.s[1]-.04,y*xn.t,(xn.y[0]+xn.y[1])/2),d,(xn.y[1]-xn.y[0])/2,xn.w,{rows:14,r:.012,dark:(g,S)=>g>.02?.62:S*y>0?.8:.92});u=10;for(let{s:y,w:g,k:S}of ag()){let w=z=>tr(S*7+z)-.5,_=po.top-po.thick/2+.004*w(1),l=po.t;t(u++,f(y+.006*w(2),-l+.02*w(3),_+.003*w(4)),f(y-.006*w(2),l+.02*w(5),_-.003*w(4)),h,g,po.thick/2,{rows:9,r:.009,dark:(z,b,k,T)=>v0(k)>l-.014?.5:(v0(T)>.5?.5:1)*(b>0?.55:1)})}u=50;for(let y of[-1,1]){let g=y<0?.42:-.36,S=(no.y[0]+no.y[1])/2;for(let[w,_]of[[po.s[0]-.012,g-.004],[g+.004,po.s[1]+.012]]){let l=tr(u*3)-.5;t(u++,f(w,y*no.t+.006*l,S),f(_,y*no.t-.006*l,S+.003*l),i,no.w,(no.y[1]-no.y[0])/2,{rows:16,r:.013,dark:(b,k)=>k>.01?.66:1});let z=Math.round((_-w)/.85);for(let b=0;b<z;b++)n(f(w+(_-w)*(b+.5)/z+.05*(tr(u*5+b)-.5),y*no.t,no.y[1]-6e-4),d,u*9+b-450)}}u=60;for(let y of[-1,1])for(let g of[-1,1])t(u++,f(y*ot.end[0],g*ot.end[1],_l.foot),f(y*ot.end[0],g*ot.end[1],xn.y[0]+.004),h,_l.s,_l.t,{rows:6,r:.012,dark:(S,w,_)=>_>.52?.62:1});for(let y of[-1,1])t(u++,f(y*Eo.s,-Eo.t-.012*y,(Eo.y[0]+Eo.y[1])/2),f(y*Eo.s,Eo.t-.01*y,(Eo.y[0]+Eo.y[1])/2),h,Eo.w,(Eo.y[1]-Eo.y[0])/2,{rows:9,r:.01,dark:(g,S,w)=>v0(w)<.44?.52:1});let x=60;for(let y of[-1,1])for(let g of[-1,1])n(f(y*(Eo.s+Eo.w-4e-4),g*ot.middle,.078),h.clone().multiplyScalar(y),x++);u=66,t(u++,f(po.s[0]+.023,-.417,.112),f(po.s[0]+.023,.417,.112),d,.171,.02,{rows:4,r:.006,dark:y=>y>.15?.5:y<-.02?.7:.88}),t(u++,f(ur.s,-ur.t,ur.top-.12),f(ur.s-.008,ur.t-.012,ur.top-.124),h,ur.w,.12,{rows:4,r:.017,wear:1.4,dark:(y,g)=>y>ur.w-.03?.56:g>.02?.74:1}),u=kl;let v=[[.01,-.006],[-.008,.01]];[-1,1].forEach((y,g)=>t(u++,f(0,y*ot.middle,gn.foot),f(v[g][0],y*ot.middle+v[g][1],gn.top-.02*g),h,gn.r,gn.r,{round:!0,taper:.045,rows:14,r:.014,dark:(S,w,_)=>{let l=(gn.foot+gn.top)/2+_;return l<.42&&l>.1&&w*y<0?.74:1}}));let[E,M]=ot.mooring;t(u++,f(E,M,gn.foot),f(E-.004,M+.006,yn.top),h,yn.r,yn.r,{round:!0,taper:.03,rows:14,r:.016,dark:(y,g,S)=>{let w=(gn.foot+yn.top)/2+S;return v0(w-yn.tie+.03)<.075?.66:1}});{let g=e?40:76,S=e?5:8,w=yn.r*.985+.0135*.82,_=2.62,l=Math.atan2(.48-M,2.645-E),z=[],b=0,k=null,T=null;for(let D=0;D<=g;D++){let H=D/g,R=l-H*_*El,A=vn(E+h0(R)*(w+.004*In(H*40)),M+In(R)*(w+.004*In(H*40)),yn.tie-.003-H*_*.0135*1.92+.004*In(R*2+1));z.push(A)}{let D=z[g],H=l-_*El,R=vn(h0(H),In(H),0),A=vn(In(H),-h0(H),0);for(let L=1;L<=10;L++){let C=L/10;z.push(D.clone().addScaledVector(R,.016*In(C*2.4)).addScaledVector(A,.04*In(C*1.6)).add(vn(0,0,-.19*C*(.45+.55*C))))}}let B=[];z.forEach((D,H)=>{let R=f(D.x,D.y,D.z),A=z[ng(H+1,z.length-1)],L=z[rg(H-1,0)],C=f(A.x,A.y,A.z).sub(f(L.x,L.y,L.z)).normalize(),N=vn(0,0,0);T=(T||d.clone()).addScaledVector(C,-(T||d).dot(C)).normalize(),N.crossVectors(C,T),k&&(b+=R.distanceTo(k)),k=R;let V=H===z.length-1,U=H>z.length-3?1.22:1;for(let Q=0;Q<S;Q++){let X=Q/S*El,J=T.clone().multiplyScalar(h0(X)).addScaledVector(N,In(X));B.push(o(R.clone().addScaledVector(J,.0135*(V?.55:U)),J,[b,X,0,zl],[.0135,.0135,1,H<g?.86:1]))}});for(let D=0;D+1<z.length;D++)for(let H=0;H<S;H++){let R=B[D*S+H],A=B[D*S+(H+1)%S],L=B[(D+1)*S+H],C=B[(D+1)*S+(H+1)%S];r.push(R,A,L,A,C,L)}let W=(z.length-1)*S;for(let D=1;D+1<S;D++)r.push(B[W],B[W+D+1],B[W+D])}return a()}var j2=[.04,-.92],sg=d0+`
uniform float uPierLow, uPierNone;

float shadeOnBoards(vec2 q,float y){
  const vec2 lean=vec2(${j2[0]},${j2[1].toFixed(3)}); q+=.007*(vec2(bnNoise(q*13.),bnNoise(q.yx*11.+5.))-.5)+.003*(vec2(bnNoise(q*47.),bnNoise(q.yx*43.+5.))-.5);
  float up=${no.y[1].toFixed(3)}-y,in_=-1.; if(up>.010) in_=min(q.y-(${(no.t-no.w).toFixed(4)}+lean.y*up),${(no.t-no.w).toFixed(4)}-q.y);

  vec2 a=q-vec2(0.,${ot.middle}); float t=clamp(dot(a,lean)/dot(lean,lean),0.,max(0.,${(gn.top-.02).toFixed(3)}-y)); if(q.y<${ot.middle}) in_=max(in_,${gn.r}-length(a-lean*t));
  a=q-vec2(${ot.mooring}); t=clamp(dot(a,lean)/dot(lean,lean),0.,max(0.,${yn.top.toFixed(3)}-y)); if(q.y<${ot.mooring[1]}) in_=max(in_,${yn.r}+.012*step(abs(t-${(yn.tie-po.top-.03).toFixed(3)}),.05)-length(a-lean*t));
  return in_;
}
vec3 pierWood(vec4 o,vec4 h,vec3 n,vec3 at,float sea){
  float id=floor(o.w+.5),px=max(length(dFdx(o.xyz)),length(dFdy(o.xyz))),near=1.-smoothstep(.0012,.0060,px),fine=1.-smoothstep(.0025,.0090,px),soft=max(.0008,.6*px),shade=mix(.42,1.,smoothstep(.2,1.,h.w));
  if(id>${K2-.5}){
    float a=o.z,rust=smoothstep(.52,.58,bnNoise(vec2(cos(a),sin(a))*o.y*150.+id*7.)),rim=smoothstep(.0190,.0200,o.y)*(1.-smoothstep(.0205,.0225,o.y));
    vec3 c=mix(vec3(.088,.070,.054),vec3(.104,.062,.036),rust)*(1.30-.40*smoothstep(.0,.020,o.y)); c=mix(c,vec3(.300,.215,.150),.6*near*smoothstep(.80,.86,dot(normalize(n),normalize(vec3(.62,.64,.45))))*step(o.y,.0180)); return c*(1.-.66*rim);
  }
  if(id>${zl-.5}&&id<${zl+.5}){
    float lay=(o.x*150.+o.y*3.)/6.2832,k=fwidth(lay),st=abs(fract(lay)-.5)*2.,far=smoothstep(.22,.60,k),w=max(.03,1.2*k),yarn=bnNoise(vec2(lay*9.+o.y*4.,o.y*7.-o.x*60.));
    float cleft=1.-smoothstep(.10,.10+w,st), back=smoothstep(.52-w,.52+w,st+.13*(yarn-.5)); vec3 c=vec3(.215,.132,.064)*(.84+.32*yarn); c=mix(c,vec3(.370,.250,.135)*(.88+.26*yarn),back*.8); c=mix(c,vec3(.052,.031,.022),cleft*.9);
    return mix(c,vec3(.225,.143,.074),far)*shade;
  }
  bool round_=id>${kl-.5}&&id<${kl+9.5}, plank=id>9.5&&id<49.5, kerb=id>49.5&&id<59.5;
  vec2 own=vec2(bnHash(vec2(id,3.7)),bnHash(vec2(id*1.7,9.1)));
  float endd=h.z-abs(o.x),end=1.-smoothstep(.0004,.0014,endd),turnA=atan(o.z,o.y);
  float arris=round_?endd:min(max(h.x-abs(o.y),h.y-abs(o.z)),max(endd,min(h.x-abs(o.y),h.y-abs(o.z))));

  float s=round_?(abs(turnA)+.42*sin(turnA))*h.x+id*.7:o.y+o.z*1.37+id*.37;
  float slow=bnNoise(vec2(o.x*1.9+id*5.,s*9.)),rag=bnNoise(vec2(o.x*23.+id,s*70.)),coarse=bnNoise(vec2(o.x*2.3+id*5.,s*31.));

  vec3 tan_=vec3(.440,.300,.166),silver=vec3(.385,.345,.275),c=mix(tan_,silver,clamp(.10+.72*own.y+(kerb?-.12:0.),0.,1.))*(plank?.66+.50*own.x:round_?.86+.12*own.x:.80+.26*own.x);
  if(end<.99) c=mix(c,woodPaint(c,vec2(o.x*(round_?.9:1.),s*(round_?1.2:1.25)),own.x*7.+id*.31,0.,px*1.15),.86);
  c*=1.+near*.20*(bnNoise(vec2(o.x*7.5,s*240.))-.5)*(1.-end);

  float late=round_?1.-smoothstep(.27,.43,.75*bnNoise(vec2(o.x*2.1+id,s*30.))+.25*bnNoise(vec2(o.x*4.3,s*71.+id))):0.; c*=1.-.16*late*(1.-end)*fine;
  float vein=s*41.+1.6*bnNoise(vec2(o.x*1.9+id,s*6.)), line=abs(fract(vein)-.5), here=step(.55,bnHash(vec2(floor(vein),id)))*smoothstep(.38,.44,bnNoise(vec2(o.x*3.1+floor(vein)*3.7,id))); if(!round_) c*=1.-.34*here*(1.-end)*(1.-smoothstep(.035,.035+max(.05,41.*px),line))*fine;

  float lane=s*27.+.5*bnNoise(vec2(o.x*2.9,id)),cell=floor(lane),has=bnHash(vec2(cell,id+.5)),mid=(bnHash(vec2(cell+7.,id))-.5)*1.7*h.z,reach=.05+.30*bnHash(vec2(cell,id+2.)),gone=smoothstep(reach,reach*.35,abs(o.x-mid));
  float slit=abs(fract(lane)-.5-.2*(has-.8))/27.,w=.0019*gone; c*=1.-.70*step(.80,has)*(1.-end)*gone*(1.-smoothstep(w,w+.0004+px*.7,slit))/(1.+px*140.);


  float split=1.-smoothstep(.0012,.0036,px);
  if(end>.01){ vec2 heart=round_?h.xy*(own-.5)*.35:h.xy*vec2((own.x-.5)*2.,own.y>.5?1.4+own.x:-1.4-own.x),q=o.yz-heart-.010*vec2(bnNoise(o.yz*21.+id)-.5,bnNoise(o.zy*19.+id+4.)-.5);
    float r=length(q),space=.0095+.0045*own.y,turn=r/space+1.9*bnNoise(vec2(r*38.,id*3.))+.5*bnNoise(o.yz*26.+id),wt=max(.06,1.2*fwidth(turn)),ring=smoothstep(.62-wt,.62+wt,fract(turn))*(1.-smoothstep(.93,1.,fract(turn))); ring=mix(ring,.3,smoothstep(.25,.6,fwidth(turn)));
    vec3 e=mix(tan_,silver,.55+.3*own.y)*(plank?.70:round_?1.02:.92)*(1.-.30*ring*smoothstep(.22,.50,bnNoise(o.yz*vec2(31.,37.)+id*2.)))*(.90+.22*bnNoise(o.yz*vec2(90.,110.)+id));
    float a=atan(q.y,q.x); for(int k=0;k<(round_?6:2);k++){ float f=float(k),b=6.2832*bnHash(vec2(f,id+1.)),off=abs(mod(a-b+3.1416+.05*(bnNoise(vec2(r*46.,f+id))-.5),6.2832)-3.1416)*r,open_=(round_?.0026:.0014)*smoothstep(.0,.06,r)*bnNoise(vec2(r*30.,f*3.+id)); e*=1.-(round_?.72:.52*split)*(1.-smoothstep(open_,open_+.0005+px*.7,off))*step(.30,bnNoise(vec2(r*15.,f*9.+id))); }
    c=mix(c,e,end); }

  if(!round_){ vec2 kc=vec2(floor(o.x*1.7+id*3.3),0.),kd=vec2(o.x-(kc.x+.5-id*3.3+.5*(bnHash(kc+id)-.5))/1.7,o.y-(bnHash(kc+id+4.)-.5)*1.5*h.x); float kr=length(kd*vec2(.72,1.))*(1.+.16*(rag-.5)),big=.008+.010*bnHash(kc+id+9.),has2=step(.66,bnHash(kc+id+2.))*(1.-end)*step(abs(o.z),h.y+.01)*step(h.y-.012,abs(o.z));
    c=mix(c,vec3(.170,.096,.050)*(.8+.5*step(.5,fract(kr*330.))*near),has2*(1.-smoothstep(big-soft,big+soft,kr))*.72); c*=1.-.26*has2*step(big,kr)*(1.-smoothstep(big*1.5-soft,big*1.5+soft,kr)); }

  if(!round_){ float wide=.0030+.0085*slow, found=bnNoise(vec2(o.x*3.1+id,o.y*6.+o.z*5.+id)); c=mix(c,mix(vec3(.620,.470,.290),vec3(.560,.500,.390),own.y),(1.-smoothstep(wide-soft,wide+soft,arris))*smoothstep(.34,.40,found)*(kerb?.80:.58)*(1.-.6*end)*step(-.2,n.y)); }
  else c=mix(c,silver*1.22,(1.-smoothstep(.010,.012+soft,endd+.008*(rag-.5)))*(1.-end)*.55);

  if(plank){ vec2 nl=vec2(abs(o.x)-.262-.010*(own.x-.5),abs(o.y)-.56*h.x); float d=length(nl),up=step(.5,n.y),tear=(1.-smoothstep(.0030,.0034+soft,abs(nl.y+.001*(rag-.5))+.045*abs(nl.x)))*smoothstep(.0,.004,abs(nl.x)); c*=1.-up*vec3(.18,.34,.44)*tear*fine;
    c=mix(c,vec3(.074,.060,.054),up*(1.-smoothstep(.0044,.0048+px*.6,d))); c=mix(c,vec3(.330,.290,.250),up*near*(1.-smoothstep(.0010,.0016,length(nl*sign(vec2(o.x,o.y))+vec2(.0012,-.0014))))); }

  vec2 q=pierFrame(at.xz-pierCentre); float day=(1.-uPierNone)*(1.-.75*uPierLow)*(1.-.75*smoothstep(.008,.034,px));
  float face=dot(normalize(n),normalize(vec3(.66,.60,.42)))+(round_?.16:.06)*(slow-.5)+.05*(rag-.5),fw=max(.012,1.5*fwidth(face)),lit=smoothstep(.16-fw,.16+fw,face); if(round_) lit=.45*lit+.55*smoothstep(.52-fw,.52+fw,face);
  if(at.y<${(po.top+.012).toFixed(3)}&&at.y>${(po.top-.02).toFixed(3)}||kerb){ float in_=shadeOnBoards(q,at.y); lit*=1.-smoothstep(-soft,soft,in_); }
  c*=mix(vec3(1.),mix(vec3(.560,.545,.690),vec3(1.12,1.08,.99),lit),day);
  if(plank) c*=1.-.55*step(.5,n.y)*(1.-smoothstep(.006-soft,.006+soft,${(no.t-no.w).toFixed(4)}-abs(q.y)+.006*(slow-.5)));


  float low=(round_?smoothstep(.46,.20,at.y):smoothstep(.30,.10,at.y))+.35*(1.-h.w)+.25*smoothstep(.2,.9,-n.z),moss=smoothstep(.70,.72+soft*3.,bnNoise(vec2(o.x*5.,s*37.)+id)*.50+rag*.22+.42*low)*step(n.y,.35)*(1.-end);
  c=mix(c,vec3(.150,.168,.056)*(.75+.5*rag),moss*.50*fine);

  float soak=at.y-sea+.040*(coarse-.5)+.012*(rag-.5),tall=round_?.135:.082,k=soft+.0015,wet=1.-smoothstep(tall-k,tall+k,soak);
  c=mix(c,silver*1.24,.55*(1.-smoothstep(tall+.013-k,tall+.013+k,soak))*(1.-wet)*smoothstep(.36,.42,slow));
  c=mix(c,c*vec3(.50,.52,.53),wet); float weed=1.-smoothstep(tall*.46-k,tall*.46+k,soak+.050*(bnNoise(vec2(s*24.,id))-.5)); c=mix(c,mix(vec3(.085,.105,.048),vec3(.165,.190,.066),smoothstep(.50,.56,rag)),weed*.78);
  c=mix(c,vec3(.200,.225,.215),near*(1.-smoothstep(.0012,.0030,abs(at.y-sea-.010-.004*(coarse-.5))))*smoothstep(.40,.46,slow)*.7);
  return c*shade;
}
`;function Y2(e,t){let n=e.onBeforeCompile;e.onBeforeCompile=o=>{n.call(e,o),Object.assign(o.uniforms,{uPierSea:t,uWoodTile:Gt,uPierLow:Jn,uPierNone:er}),o.vertexShader=`attribute vec4 oak, oakHalf; varying vec4 vOak, vOakHalf;
`+o.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vOak=oak; vOakHalf=oakHalf;`),o.fragmentShader=`uniform float uPierSea; varying vec4 vOak, vOakHalf;
`+T1+aa+sg+o.fragmentShader.replace("#include <opaque_fragment>",`outgoingLight=pierWood(vOak,vOakHalf,vSceneNormal,vSceneWorld,uPierSea);
#include <opaque_fragment>`)},e.customProgramCacheKey=()=>"pier-brushed"}function Z2(e,t){let{geometry:n}=e,{position:o,normal:r}=n.attributes;e.updateWorldMatrix(!0,!1);let a=e.matrixWorld.elements;if(Math.abs(a[1])+Math.abs(a[9])+Math.abs(a[4])+Math.abs(a[6])>.001||a[5]<=0)return;let s=1.538,c=.31,m=s+c,p=0;for(let h=0;h<o.count;h++){let i=o.getY(h)*a[5]+a[13];if(i>m||i<s-.002)continue;let d=o.getX(h)*a[0]+o.getZ(h)*a[8]+a[12],f=o.getX(h)*a[2]+o.getZ(h)*a[10]+a[14],u=s-t(d,f)+.045;if(!(u<=0||u>.61)){if(o.setY(h,o.getY(h)-u*(m-i)/(c*a[5])),r){let x=r.getX(h),v=r.getY(h)/(1+u/c),E=r.getZ(h),M=1/Math.max(1e-4,Math.sqrt(x*x+v*v+E*E));r.setXYZ(h,x*M,v*M,E*M)}p++}}return p&&(o.needsUpdate=!0,r&&(r.needsUpdate=!0),n.boundingBox=null,n.computeBoundingSphere()),p}function Q2(e,t,n,o,r,a){let s=e.position,c=e._root3q,m=o.elements,p=s.array,h=c.array;if(!(p instanceof Int16Array&&s.normalized&&h instanceof Int16Array))return()=>null;let i=s.isInterleavedBufferAttribute?s.data.stride:s.itemSize,d=s.offset||0,f=n.x/32767,u=n.y/32767,x=n.z/32767,v=m[0]/32767,E=m[5]/32767,M=m[10]/32767,y=r<=2.04?[2.04]:[1,4,8];function g(S,w,_,l,z,b,k){for(let T=S;T<w;T++){let B=t[T],W=t[T+1];if(B===W)continue;let D=h[B*4+3]*(8/32767);if(!D)continue;let H=m[12]+h[B*4]*v,R=m[13]+h[B*4+1]*E,A=m[14]+h[B*4+2]*M,L=(h[4*B]+32768>>11)*32+(h[4*B+2]+32768>>11),C=_[L];if(!C){C=new Float64Array(2+y.length*4);for(let ae=0;ae<C.length;ae+=2)C[ae]=1/0,C[ae+1]=-1/0;_[L]=C,C.number=l.push(C)-1}k[T-S]=C.number,z[0]=Math.min(z[0],H),z[2]=Math.min(z[2],A),b[0]=Math.max(b[0],H),b[2]=Math.max(b[2],A);let N=0,V=0,U=0,Q=0,X=0,J=0;for(let ae=B*i+d,ne=W*i+d;ae<ne;ae+=i){let Z=p[ae],oe=p[ae+2];N=Math.min(N,Z),V=Math.max(V,Z),U=Math.min(U,oe),Q=Math.max(Q,oe);let se=p[ae+1];X=Math.min(X,se),J=Math.max(J,se)}let re=u*Math.min(1,D);C[0]=Math.min(C[0],R+X*re),C[1]=Math.max(C[1],R+J*re);for(let ae=0;ae<y.length;ae++){let ne=Math.min(D,y[ae]),Z=2+ae*4;C[Z]=Math.min(C[Z],H+N*f*ne),C[Z+1]=Math.max(C[Z+1],H+V*f*ne),C[Z+2]=Math.min(C[Z+2],A+U*x*ne),C[Z+3]=Math.max(C[Z+3],A+Q*x*ne)}}}return(S,w)=>{let _=[],l=y.map(()=>[]),z=[1/0,0,1/0],b=[-1/0,0,-1/0],k=new Uint16Array(w-S);g(S,w,[],_,z,b,k);for(let T of _)for(let B=0;B<y.length;B++){let W=new Qe,D=2+B*4;W.min.set(T[D]-.39,T[0]-.19,T[D+2]-.39),W.max.set(T[D+1]+.39,T[1]+.02,T[D+3]+.39),l[B].push(W)}return{min:z,max:b,groups:l,knobs:a,tileOf:k}}}var J2={path_shale:.08,path_grass:.07,rod_fittings:.08},Rs=[],Wa=new Oo;function ep(e){return Rs.length=0,e.traverse(t=>{t.isMesh&&(J2[t.name]||t.userData.within)&&Rs.push(t)}),Rs}function Tl(e,t,n){let o=e.geometry;return o.boundingSphere||o.computeBoundingSphere(),Wa.copy(o.boundingSphere).applyMatrix4(e.matrixWorld),e.userData.within?Math.hypot(Wa.center.x-t.x,Wa.center.z-t.z)-Wa.radius>e.userData.within:Wa.center.distanceTo(t)-Wa.radius>J2[e.name]*n}function tp(e,t,n,o=()=>null,r=()=>[],a=null,s=()=>null,c=()=>null){let m=new ze,p=new jt,h=[],i=new ze,d=new jt,f=new $,u=new ke,x=0,v=[];function E(l,z,b,k){let T=v[x-1]||={at:new ze().makeScale(0,0,0),look:null,block:null,bank:null,n:0};return z&&T.look&&T.at.equals(l)&&T.block===b&&T.bank===k&&(!b||b.solid)||(T.n++,T.at.copy(l),T.look=z,T.block=b,T.bank=k),T.n}let M=_i(new ze);function y(){for(;h.length;)h.pop().isolaOccluded=!1}function g(l,z=!1){if(a)for(let b of a.bodies)b.mesh.isolaRanges=!z&&l>0&&b.shown?.[l-1]||null;for(let b of t)b.mesh.isolaRanges=l>0&&b.runs?.[l-1]?.live?b.runs[l-1]:null}let S=e.onBeforeRender,w=e.onAfterShadows,_=e.onAfterRender;return e.onBeforeRender=function(l,z,b){S.apply(this,arguments),x++;let k=n.bladeView!==!1&&!n.lodRangeOff&&b.isPerspectiveCamera&&!b.isArrayCamera;k&&p.setFromProjectionMatrix(m.multiplyMatrices(b.projectionMatrix,b.matrixWorldInverse));let T=k&&n.houseHides!==!1?o(b):null,B=k&&n.bankHides!==!1?c(b):null,W=B?T?{hides:A=>B.hides(A)||T.hides(A)}:B:T,D=k&&a?s(b):null,H=E(m,k,T,B);for(let A of t){let{mesh:L,c:C,width:N}=A;if(!C.cells)continue;let V=(A.runs||=[])[x-1]||={starts:new Int32Array(C.cells.first.length),counts:new Int32Array(C.cells.first.length),count:0,live:!1};if(V.live=!n.lodRangeOff,!V.live||!L.visible||L.isolaOccluded)continue;let U=C.cells.groups[N];(V.sight!==H||V.boxes!==U||V.culled!==L.frustumCulled||!su(V.pass,A.pass))&&(iu(A,U,k&&L.frustumCulled?p:null,L.frustumCulled?W:null,V),V.sight=H,V.boxes=U,V.culled=L.frustumCulled,V.pass=A.pass),!V.count&&k&&L.frustumCulled&&(L.isolaOccluded=!0,h.push(L))}let R=null;if(a)for(let A of a.bodies){let{mesh:L}=A,C=A.shown||=[];k&&A.frame&&A.frame!==R&&(R=A.frame,d.setFromProjectionMatrix(i.copy(A.frame).invert().premultiply(m)),l?.getDrawingBufferSize&&n.roomLevels!==!1?(f.setFromMatrixPosition(b.matrixWorld).applyMatrix4(A.frame),f.grain=lu.px/(.5*b.projectionMatrix.elements[5]*l.getDrawingBufferSize(u).y)):f.grain=0),k&&L.userData.early&&L.visible&&L.onBeforeRender(l,z,b);let N=k&&n.bodyRuns!==!1&&L.visible&&!L.isolaOccluded?a.pass(A,x-1,A.frame?d:p,A.indoors?D:A.house&&T?.solid?n.houseSelf===!1?null:T.self||null:T,A.frame?f:null,D||T&&!T.solid?0:H):null;C[x-1]=N,N&&!N.count&&(L.isolaOccluded=!0,h.push(L))}if(k&&Rs.length&&l?.getDrawingBufferSize&&n.faint!==!1){f.setFromMatrixPosition(b.matrixWorld);let A=.5*Math.abs(b.projectionMatrix.elements[5])*(l.getRenderTarget()?.height||l.getDrawingBufferSize(u).y);for(let L of Rs)L.visible&&!L.isolaOccluded&&Tl(L,f,A)&&(L.isolaOccluded=!0,h.push(L))}if(T?.solid)for(let{mesh:A,drift:L}of r())A.visible&&!A.isolaOccluded&&A.geometry.boundingBox&&T.hides(M.local(A,L))&&(A.isolaOccluded=!0,h.push(A));g(x,!0)},e.onAfterShadows=function(){y(),g(x),w&&w.apply(this,arguments)},e.onAfterRender=function(){_&&_.apply(this,arguments),x=Math.max(0,x-1),g(x)},()=>{y(),x=0,g(0)}}var ig=e=>e!==0&&(e&1)===0,op=(e,t)=>e?t?Math.max(2,e&-2):e|1:0,np=(e,t,n)=>(e===4||e===6)&&t.length===(e-2)*3&&n.startsWith(t.join()+",");function rp(e,t,n,o,r,a){if(e.getY(t+n-1)===e.getY(t)&&e.getX(t+n-1)===e.getX(t))return 0;let s=o+Math.min(e.getY(t),e.getY(t+1))*a.y-r;if(!(s>.05&&s<.8))return 0;for(let c=t;c<t+2;c++)e.setY(c,e.getY(c)-(s+.02)/a.y);return s}function ap(e,t,n,o,r){let a=1/0,s=-1/0;for(let m=t;m<t+n;m++){let p=e.getY(m);p<a&&(a=p),p>s&&(s=p)}let c=o+a*r;return c>.03&&c<1&&(s-a)*r>.02?c+.02:0}function sp(e,t,n,o,r){if(!(o>.05&&o<1))return 0;let a=1/0,s=-1/0;for(let c=t;c<t+n;c++){let m=e.getY(c);m<a&&(a=m),m>s&&(s=m)}if(o+a*r>.06||(s-a)*r<.02)return 0;for(let c=t;c<t+n;c++)e.setY(c,e.getY(c)+o/r);return o}function ip(e,t,n){let o=r=>Math.max(-32767,Math.min(32767,Math.round(r)));for(let r=0;r<t.length;r++){let a=3*(t[r]+n[r]-2),s=a+3,c=a-6,m=a-3,p=0,h=0;for(let d=0;d<3;d++){let f=e[a+d]+e[s+d]-e[c+d]-e[m+d],u=e[s+d]-e[a+d];p+=f*f/4,h+=u*u}let i=Math.min(.8,.9*Math.sqrt(h)/Math.max(1,Math.sqrt(p)));for(let d=0;d<3;d++){let f=(e[a+d]+e[s+d])/2,u=f+i*(f-(e[c+d]+e[m+d])/2),x=.03*(e[s+d]-e[a+d]);e[a+d]=o(u-x),e[s+d]=o(u+x)}}}var cg=.27,lg=.23,Al=.22;function cp(e,t,n,o){let r=0,a=[0,0,0,0];for(let s=n;s<o;){if(!ig(t[s*4+3])){s++;continue}let c=s*3;s+=8;let m=0,p=0,h=!1,i=0,d=0,f=0,u=0,x=0,v=0;for(let S=0;S<4;S++){let w=c+S*6,_=e[w+3]-e[w],l=e[w+4]-e[w+1],z=e[w+5]-e[w+2],b=(e[w]+e[w+3])/2,k=(e[w+1]+e[w+4])/2,T=(e[w+2]+e[w+5])/2;a[S]=Math.sqrt(_*_+l*l+z*z),a[S]>p&&(p=a[S]),S&&(m+=Math.sqrt((b-u)**2+(k-x)**2+(T-v)**2),_*i+l*d+z*f<0&&(h=!0)),i=_,d=l,f=z,u=b,x=k,v=T}if(!m||!h&&p<=cg*m&&a[3]<=Al*1.6*p)continue;r++;let E=Math.min(1,lg*m/p),M=0,y=0,g=0;for(let S=0;S<4;S++){let w=c+S*6,_=(e[w+3]-e[w])*M+(e[w+4]-e[w+1])*y+(e[w+5]-e[w+2])*g<0?-1:1,l=_*.5*E*(S===3&&a[3]>Al*p?Al*p/a[3]:1);for(let z=0;z<3;z++){let b=(e[w+z]+e[w+z+3])/2,k=l*(e[w+z+3]-e[w+z]);e[w+z]=Math.round(b-k),e[w+z+3]=Math.round(b+k)}M=e[w+3]-e[w],y=e[w+4]-e[w+1],g=e[w+5]-e[w+2]}}return r}async function lp(e,t,n,o){let r=new Uint32Array(e.count+1),a=new Uint16Array(e.count),s=0;for(let c=0;c<e.count;c++){c&&!(c&16383)&&await o();let m=e.getX(c);r[c+1]=r[c]+m,a[c]=Math.round(t.getX(c)*65535),(!n||a[c]<32768||a[c]===65535)&&(s+=m)}return{fileStart:r,bph:a,capacity:s}}async function fp(e,t,n,o,r=!1){let a=e.position,s=e.color,c=e._height4;if(Object.keys(e).length!==3||!a?.normalized||!s?.normalized||!c?.normalized||a.itemSize!==3||s.itemSize!==3||c.itemSize!==4||a.data?.stride!==4||s.data?.stride!==4||a.offset||s.offset||c.isInterleavedBufferAttribute||a.count!==s.count||a.count!==c.count||!(a.array instanceof Int16Array&&s.array instanceof Uint8Array&&c.array instanceof Uint8Array))return null;let m=a.array,p=s.array,h=c.array,i=t.length-1,d=t[i],f=r||d===a.count,u=f?m:new Int16Array(3*d),x=f?p:new Uint8Array(4*d);function v(E,M){let y=3*t[E],g=4*t[E];for(let S=E;S<M;S++){let w=4*t[S+1];for(let _=4*n[S];g<w;_+=4)u[y++]=m[_],u[y++]=m[_+1],u[y++]=m[_+2],x[g++]=p[_],x[g++]=p[_+1],x[g++]=p[_+2],x[g++]=h[_]}}for(let E=0;E<i;E+=8192)E&&await o(),v(E,Math.min(E+8192,i));return{position:new ge(u.subarray(0,3*d),3,!0),paint(E,M,y){let g=new o1(x.subarray(4*M,4*y),4);E.setAttribute("color",new $a(g,3,0,!0)),E.setAttribute("_height4",new $a(g,1,3,!0))}}}var fg=2.823529411764706,ug=2,dg=130,Rl=e=>(e=Math.imul(e^e>>>15,739982445),e=Math.imul(e^e>>>12,695872825),((e^e>>>15)>>>0)/4294967296);function up(e,t,n=0,o=65536){let{nb:r,cnt:a,pat:s,root:c,phase:m,pos:p,hf:h,col:i}=e,d=new Uint32Array(r+1),f=new Map,u=new Map;for(let S=0;S<r;S++)d[S+1]=d[S]+a[S];let x=S=>s[S]*16+a[S],v=(S,w)=>(S+512)*1024+w+512,E=S=>[c[S*3]*1,c[S*3+2]*.68];for(let S=0;S<r;S++)if(m[S]<t){let[w,_]=E(S),l=v(Math.floor(w/256),Math.floor(_/256)),z=f.get(l);z||f.set(l,z=[]),z.push(S),z=u.get(x(S)),z||u.set(x(S),z=[]),z.push(S)}let M=new Float32Array(r);for(let S=0;S<r;S++)if(m[S]<t){let w=255;for(let _=d[S];_<d[S+1];_++)w=Math.min(w,h[_*4]);M[S]=w*fg}let y=(S,w,_)=>{let l=c[S*3+1]*.033,z=Math.floor(w/256),b=Math.floor(_/256),k=0,T=0;for(let B=z-1;B<=z+1;B++)for(let W=b-1;W<=b+1;W++)for(let D of f.get(v(B,W))||[]){if(M[D]>600)continue;let H=c[D*3]*1-w,R=c[D*3+2]*.68-_,A=1/(H*H+R*R+900);k+=A*(c[D*3+1]*.033-M[D]),T+=A}return T?l-k/T:0},g=0;for(let S=0;S<r;S++){if(m[S]<t||m[S]>=o)continue;let[w,_]=E(S),l=Rl(n+S),z=Rl(n+S+1540483477),b=l*6.283185307179586,k=380+380*z,T=w+k*Math.cos(b),B=_+k*Math.sin(b),W=x(S),D=-1,H=1/0,R=Math.floor(T/256),A=Math.floor(B/256),L=y(S,w,_);if(L>dg)continue;for(let J=0;J<=3&&(J-1)*256<H;J++)for(let re=R-J;re<=R+J;re++)for(let ae=A-J;ae<=A+J;ae++)if(Math.max(Math.abs(re-R),Math.abs(ae-A))===J)for(let ne of f.get(v(re,ae))||[]){if(x(ne)!==W)continue;let Z=Math.hypot(c[ne*3]*1-T,c[ne*3+2]*.68-B)+ug*Math.abs(M[ne]-L);Z<H&&(H=Z,D=ne)}if(D<0){let J=u.get(W);if(!J)continue;D=J[Math.floor(z*J.length)]}let C=(Rl(n+S+461845907)-.5)*.9,N=Math.cos(C),V=Math.sin(C),U=d[S]*4,Q=d[D]*4,X=a[S]*4;for(let J=0;J<X;J+=4){let re=p[Q+J],ae=p[Q+J+2];p[U+J]=Math.round(N*re+V*ae),p[U+J+1]=p[Q+J+1],p[U+J+2]=Math.round(N*ae-V*re),h[U+J]=h[Q+J],i[U+J]=i[Q+J],i[U+J+1]=i[Q+J+1],i[U+J+2]=i[Q+J+2]}g++}return g}var Cl="ISOLA_meadow_codec",mg=843271497,Dl=11,x0=1<<Dl,dp=1<<23,g0=64,Bl=g0+88,pg=0,hg=1,vg=11,xg=12,gg=13,yg=14,wg=24,vp=32,xp=vp+128,gp=xp+64,yp=gp+48,mp=yp+8;var pp=e=>e>>>1^-(e&1),bg=255/720,wp=8192,M0=32768,Sg=e=>{let t=Math.imul(e^e>>>16^1013904242,73244475);return t=Math.imul(t^t>>>15,739982445),t^=t>>>14,(t>>>8)%65535};function y0(e,t,n){e[t]=n-.5,e[t+1]=n+.5}function b0(e,t,n,o){return Math.round((n-(e[t]+e[t+1])*.5)*o)}function w0(e,t,n,o,r){let a=b0(e,t,n,r),s=n-.5-a*o,c=n+.5-a*o,m=s>e[t]?s:e[t],p=c<e[t+1]?c:e[t+1];return m<p?(e[t]=m,e[t+1]=p,!0):(e[t]=s,e[t+1]=c,!1)}var Mg=(e,t)=>e>>t&1&&e>>t+1===0;function Ll(e,t,n,o,r,a,s){let c=new Float64Array(2),m=!1;for(let p=0;p<n;p++){if(Mg(s,p))continue;if(!m){y0(c,0,e[(t+p)*4+o]),m=!0;continue}let h=e[(t+p)*4+o],i=b0(c,0,h,a),d=Math.round(i*r+c[0]),f=Math.round(i*r+c[1]);if(h!==d&&(h!==f||f===d)||!w0(c,0,h,r,a))return 0}return 1}function Eg(e,t,n){let o=255;for(let a=0;a<n;a++)e[(t+a)*4]<o&&(o=e[(t+a)*4]);let r=0;for(let a=0;a<n;a++)e[(t+a)*4]===o&&(r|=1<<a);return r}function _g(e,t,n,o){let{nb:r,cnt:a,pat:s,root:c}=n,m=0,p=0,h=0;for(let d=0;d<r;d++){if(o.upTo&&n.phase[d]>=o.upTo)continue;let f=a[d]=e.res(pg,8,a[d]);s[d]=e.res(hg+(f<9?f:9),0,s[d]),m=c[d*3]=e.res(vg,m,c[d*3]),p=c[d*3+1]=e.res(xg,p,c[d*3+1]),h=c[d*3+2]=e.res(gg,h,c[d*3+2])}let i=new Uint32Array(r+1);for(let d=0;d<r;d++)i[d+1]=i[d]+a[d];hp(e,n,o,i,!0),t&&hp(t,n,o,i,!1)}function hp(e,t,n,o,r){let{nb:a,cnt:s,pat:c,phase:m,pos:p,hf:h,col:i}=t,d=e.enc,f=n.w,u=n.cw,x=n.cs,v=[n.step[0],n.step[2],n.step[1]],E=v.map(b=>1/b),M=new Float64Array(24),y=new Float64Array(32),g=new Float64Array(6),S=new Float64Array(3),w=[];for(let b of Object.keys(f)){let k=new Float64Array(256);f[b].forEach((T,B)=>{T&&T.forEach((W,D)=>W.forEach((H,R)=>{k[(B*4+D)*8+R]=H}))}),w[b]=k}let _=128,l=128,z=128;for(let b=0;b<a;b++){if(m[b]<wp!==r)continue;let k=o[b],T=s[b],B=c[b],W=B===0&&T===8?0:1,D=w[B],H=u[B],R=e.res(yg+(T<9?T:9),3,d?Eg(h,k,T):0),A=e.res(wg+W,5,d?Ll(p,k,T,0,v[0],E[0],R)|Ll(p,k,T,1,v[1],E[1],R)<<1|Ll(p,k,T,2,v[2],E[2],R)<<2:0),L=0,C=0,N=0,V=!1;for(let X=0;X<T;X++){let J=(k+X)*4,re=R>>X&1,ae=re&&R>>X+1===0,ne=vp+(W*8+(X<7?X:7))*8;if(ae)p[J]=e.res(ne+6,-L,p[J]),p[J+2]=e.res(ne+6,-N,p[J+2]),p[J+1]=e.res(ne+6,-C,p[J+1]);else{if(X===0)S[0]=0,S[1]=0,S[2]=0;else if(D){let ee=M[0],te=M[1],G=M[2],F=X*32;for(let P=1;P<X;P++){let q=y[P*4],j=y[P*4+1],ce=y[P*4+2],de=D[F+P-1],pe=D[F+8+P-1];ee+=de*q-pe*ce,G+=de*ce+pe*q,te+=D[F+16+P-1]*j+D[F+24+P-1]*y[P*4+3]}S[0]=ee,S[1]=te,S[2]=G}else S[0]=M[(X-1)*3],S[1]=M[(X-1)*3+1],S[2]=M[(X-1)*3+2];for(let ee=0;ee<3;ee++){let te=J+ee;if(V&&A>>ee&1){let G=v[ee],F=e.res(ne+3+ee,b0(g,ee*2,S[ee],E[ee]),d?b0(g,ee*2,p[te],E[ee]):0),P=F*G+g[ee*2],q=F*G+g[ee*2+1],j=Math.round(P),ce=Math.round(q);if(j===ce)p[te]=j;else{let de=(j+.5-P)/(q-P),pe=de<0?0:de>=1?7:Math.floor(de*8);p[te]=j+e.res(yp+pe,0,p[te]-j)}}else p[te]=e.res(ne+ee,Math.round(S[ee]),p[te])}}let Z=p[J],oe=p[J+1],se=p[J+2];if(M[X*3]=Z,M[X*3+1]=oe,M[X*3+2]=se,X){let ee=Z-M[0],te=se-M[2];y[X*4]=ee,y[X*4+1]=oe-M[1],y[X*4+2]=te,y[X*4+3]=Math.sqrt(ee*ee+te*te)}re&&(L+=Z,C+=oe,N+=se),!ae&&(V?(A&1&&w0(g,0,Z,v[0],E[0]),A&2&&w0(g,2,oe,v[1],E[1]),A&4&&w0(g,4,se,v[2],E[2])):(y0(g,0,Z),y0(g,2,oe),y0(g,4,se),V=!0))}let U=-1;for(let X=0;X<T;X++){let J=(k+X)*4,re=R>>X&1,ae=xp+(W*8+(X<7?X:7))*4,ne;if(re&&U>=0)ne=e.res(ae,U,h[J]);else{let Z=-1,oe=-1;for(let ee=X-1;ee>=0;ee--){let te=h[(k+ee)*4];if(te>0&&te<255){Z=ee;break}oe<0&&(oe=ee)}let se=Z>=0?1:2;if(Z<0&&(Z=oe),Z>=0){let ee=Math.round(h[(k+Z)*4]+bg*(M[X*3+1]-M[Z*3+1]));ee=ee<0?0:ee>255?255:ee,ne=e.res(ae+se,ee,h[J])}else ne=e.res(ae+3,0,h[J])}h[J]=ne,re&&U<0&&(U=ne)}let Q=k*4;for(let X=0;X<T;X++){let J=(k+X)*4,re=W*8+(X<7?X:7),ae=gp+re*3,ne=H&&H[X],Z,oe,se;if(X===0)Z=l,oe=_,se=z;else if(ne){let q=i[Q],j=i[Q+1],ce=i[Q+2],de=ne[0],pe=ne[1],K=ne[2];oe=q+de[X-1],Z=j+pe[X-1],se=ce+K[X-1];for(let ie=1;ie<X;ie++){let ue=Q+ie*4;oe+=de[ie-1]*(i[ue]-q),Z+=pe[ie-1]*(i[ue+1]-j),se+=K[ie-1]*(i[ue+2]-ce)}}else oe=i[J-4],Z=i[J-3],se=i[J-2];let ee=e.res(ae+1,Math.round(Z),i[J+1]),te=ee-Z,G=x[re],F=e.res(ae,Math.round(oe+G[0]*te),i[J]),P=e.res(ae+2,Math.round(se+G[1]*te),i[J+2]);i[J]=F,i[J+1]=ee,i[J+2]=P,X===0&&(_=F,l=ee,z=P)}}}function bp(e){let t=0,n=()=>{let s=0,c=0,m;do m=e[t++],s+=(m&127)*2**c,c+=7;while(m&128);return s},o=new Uint32Array(mp*Bl),r=new Uint8Array(mp*x0),a=n();for(let s=0;s<a;s++){let c=n(),m=n(),p=0,h=0;for(let i=0;i<m;i++){p+=n();let d=n();o[c*Bl+p]=d|h<<16,r.fill(p,c*x0+h,c*x0+h+d),h+=d}}return{fc:o,lut:r}}var S0=class{constructor(t,n,o){this.enc=!1,this.fc=t.fc,this.lut=t.lut,this.buf=n,this.p=4,this.x=(n[0]|n[1]<<8|n[2]<<16|n[3]<<24)>>>0,this.bits=o,this.bp=0,this.acc=0,this.nacc=0}raw(t){for(;this.nacc<t;)this.acc|=(this.bits[this.bp++]|0)<<this.nacc,this.nacc+=8;let n=this.acc&(1<<t)-1;return this.acc>>>=t,this.nacc-=t,n}res(t,n){let o=this.x,r=o&x0-1,a=this.lut[t<<Dl|r],s=this.fc[t*Bl+a];if(o=(s&65535)*(o>>>Dl)+r-(s>>>16),o<dp){let p=this.buf;do o=(o<<8|p[this.p++])>>>0;while(o<dp)}if(this.x=o,a<g0)return n+pp(a);let c=a-g0,m=c>>2;return n+pp(((4|c&3)<<m|this.raw(m))+g0-4)}};function Sp(e){let t=e instanceof Uint8Array?e:new Uint8Array(e),n=new DataView(t.buffer,t.byteOffset,t.byteLength);if(n.getUint32(0,!0)!==mg)throw new Error("meadow codec: not a packed meadow (or an older one)");let o=n.getUint32(4,!0),r=JSON.parse(new TextDecoder().decode(t.subarray(8,8+o)));return r.body=8+o,r}function zg(e,t){return{nb:e,nv:t,cnt:new Uint8Array(e),pat:new Uint8Array(e),root:new Int16Array(e*3),phase:new Uint16Array(e),pos:new Int16Array(t*4),hf:new Uint8Array(t*4),col:new Uint8Array(t*4)}}function Mp(e,t,n,o,r,a=!1){let s=zg(n.nb,n.nv);for(let c=0;c<n.nb;c++)s.phase[c]=Sg(n.b0+c);return _g(new S0(e,o.rans,o.bits),r?new S0(e,r.rans,r.bits):null,s,t),a&&!r&&up(s,wp,n.b0,a===!0?65536:a),kg(s)}var Ep={position:[4,2,"v"],height:[4,1,"v"],color:[4,1,"v"],root:[4,2,"b"],phase:[2,2,"b"],count:[4,1,"b"],pattern:[4,1,"b"]};function kg(e){let{nb:t}=e,n=new Int16Array(t*4),o=new Uint16Array(t*2),r=new Uint8Array(t*4),a=new Uint8Array(t*4);for(let s=0;s<t;s++)n[s*4]=e.root[s*3],n[s*4+1]=e.root[s*3+1],n[s*4+2]=e.root[s*3+2],o[s*2]=e.phase[s],r[s*4]=e.cnt[s],a[s*4]=e.pat[s];return{position:e.pos.buffer,height:e.hf.buffer,color:e.col.buffer,root:n.buffer,phase:o.buffer,count:r.buffer,pattern:a.buffer}}function Hl(e,t,n,o){let r=t instanceof Uint8Array?t:new Uint8Array(t),a=e.body+e.tablesLength+o.a,s={rans:r.subarray(a,a+o.aRans),bits:r.subarray(a+o.aRans,a+o.aRans+o.aBits)},c=null;if(n){let m=n instanceof Uint8Array?n:new Uint8Array(n);c={rans:m.subarray(o.b,o.b+o.bRans),bits:m.subarray(o.b+o.bRans,o.b+o.bRans+o.bBits)}}return{a:s,b:c}}function Wl(e,t){return(t instanceof Uint8Array?t:new Uint8Array(t)).subarray(e.body,e.body+e.tablesLength)}async function _p({o:e,mat:t,name:n,table:o,meshes:r,homeInverse:a,groundY:s,ground:c,footprint:m,half:p,maxWidth:h,knobs:i,rootQuant:d,windify:f,breathe:u,expanded:x}){let v=e.geometry,E=o.geometry||o.children[0]?.geometry,M=v.userData||{};Pt({type:"stage",stage:"expanding"});let y=M.patterns||[],g={root:E.attributes.position,col:E.attributes.color||null,ph:E.attributes._phase,cnt:E.attributes._count,pat:E.attributes._pattern},S=!!v.attributes.color,w=g.root.count,_=v.attributes.position.count,l=performance.now();o.updateWorldMatrix(!0,!1);let z=(o.geometry?o:o.children[0]).matrixWorld,b=new $,k=Uint16Array.from({length:w},(K,ie)=>g.pat.getX(ie)),T=y.map(K=>K.join()===Ei),B=y.map(K=>K.length/3),W=y.map(K=>K.join()===Ei?tu:K),D=Q1(v,e.scale,a,c,m),H=p,{fileStart:R,bph:A,capacity:L}=await lp(g.cnt,g.ph,H,u),C=new Int16Array(L*4),N=S?null:new Uint8Array(L*3),V=new Uint16Array(L),U=0,Q=y.map(K=>np(Math.max(...K)+1,K,Ei)),X=[],J=[],re=new Uint32Array(w+1),ae=new Float32Array(w*3);for(let K=0;K<w;K++){(K&16383)===0&&K&&await u({type:"stage",stage:"expanding",frac:.6*K/w});let ie=Math.round(g.root.getX(K)*32767),ue=Math.round(g.root.getY(K)*32767),ye=Math.round(g.root.getZ(K)*32767);b.set(ie,ue,ye).divideScalar(32767).applyMatrix4(z),ae[K*3]=b.x,ae[K*3+1]=b.y,ae[K*3+2]=b.z;let ve=R[K+1]-R[K],Te=A[K];if(re[K]=U,A[K]=Te===65535?0:Te,H&&A[K]>=M0)continue;let Me=D(b.x,b.y,b.z,R[K],ve,A[K]/65535),Be=Me?ve:H?0:ve&1;if(!Be)continue;let De=Me?Y1(b.x,b.y,b.z,a,s,v.attributes.position,R[K],e.scale):0;Me&&!Q[k[K]]&&(De-=ap(v.attributes.position,R[K],ve,b.y+De-s(b.x,b.z),e.scale.y)),Me&&Q[k[K]]&&(X.push(U),J.push(ve),rp(v.attributes.position,R[K],ve,b.y,s(b.x,b.z),e.scale)),Me&&(De-=sp(v.attributes.position,R[K],ve,b.y+De-s(b.x,b.z),e.scale.y));let We=ue+Math.round(De*(32767/z.elements[5])),st=op(Me,ve===8&&T[k[K]]);for(let it=0;it<Be;it++){let tt=(U+it)*4;C[tt]=ie,C[tt+1]=We,C[tt+2]=ye,C[tt+3]=st,V[U+it]=Te}if(N){let it=Math.round(g.col.getX(K)*255),tt=Math.round(g.col.getY(K)*255),he=Math.round(g.col.getZ(K)*255);for(let Ce=0;Ce<Be;Ce++)N[(U+Ce)*3]=it,N[(U+Ce)*3+1]=tt,N[(U+Ce)*3+2]=he}U+=Be}re[w]=U,R[w]!==_&&console.warn("meadow repack: vertex count mismatch",R[w],_);let ne=K=>re[K+1]>re[K]&&C[re[K]*4+3]!==0;{let K=new $,ie=new Tt,ue=new $;z.decompose(K,ie,ue),Math.abs(ie.w)<.9999&&console.warn("meadow repack: the table node is rotated; roots will be off"),d.c.value.copy(K),d.h.value.copy(ue)}v.attributes._height&&!v.attributes._height4&&(v.setAttribute("_height4",v.attributes._height),v.deleteAttribute("_height"));let Z={},oe=K=>{let ie=K.isInterleavedBufferAttribute?K.data.array:K.array,ue=K.itemSize,ye=K.isInterleavedBufferAttribute?K.data.stride:ue,ve=K.isInterleavedBufferAttribute?K.offset:0,Te=new ie.constructor(U*ue);for(let Me=0;Me<w;Me++){let Be=re[Me+1]-re[Me];if(!Be)continue;let De=re[Me]*ue,We=R[Me]*ye+ve;for(let st=0;st<Be;st++,De+=ue,We+=ye)for(let it=0;it<ue;it++)Te[De+it]=ie[We+it]}return new ge(Te,ue,K.normalized)},se=await fp(v.attributes,re,R,u,!H);if(se){Z.position=se.position,ip(se.position.array,X,J);for(let K=0;K<w;K+=32768)cp(se.position.array,C,re[K],re[Math.min(w,K+32768)]),await u()}else for(let[K,ie]of Object.entries(v.attributes))Z[K]=U<_?oe(ie):ie;H&&await u(),Z._root3q=new ge(C.subarray(0,U*4),4,!0),Z._phase=new ge(V.subarray(0,U),1,!0),N&&(Z.color=new ge(N.subarray(0,U*3),3,!0));let ee=(K,ie,ue)=>K.isInterleavedBufferAttribute?new $a(K.data,K.itemSize,K.offset+ie*K.data.stride,K.normalized):new ge(K.array.subarray(ie*K.itemSize,ue*K.itemSize),K.itemSize,K.normalized),te=E.userData||{},G=Q2(Z,re,e.scale,z,h,i),F=te.bladeChunks&&te.bladeChunks.length?te.bladeChunks:[{bladeStart:0,bladeCount:w}],P=(K,ie)=>b.set(K[ie],K[ie+1],K[ie+2]).divideScalar(32767).applyMatrix4(z).toArray().map(Math.fround),q=(K,ie,ue)=>{if(!K.runs)return j(ie,ue);let ye=Math.ceil(K.bladeCount/4),ve=K.runs.slice(Math.floor((ie-K.bladeStart)/ye),Math.ceil((ue-K.bladeStart)/ye)),Te=ve.map(Be=>P(Be,0)),Me=ve.map(Be=>P(Be,3));return{min:[0,1,2].map(Be=>Math.min(...Te.map(De=>De[Be]))),max:[0,1,2].map(Be=>Math.max(...Me.map(De=>De[Be])))}};function j(K,ie){let ue=1/0,ye=1/0,ve=1/0,Te=-1/0,Me=-1/0,Be=-1/0;for(let De=K*3;De<ie*3;De+=3){let We=ae[De],st=ae[De+1],it=ae[De+2];ue=Math.min(ue,We),ye=Math.min(ye,st),ve=Math.min(ve,it),Te=Math.max(Te,We),Me=Math.max(Me,st),Be=Math.max(Be,it)}return{min:[ue,ye,ve],max:[Te,Me,Be]}}let ce=[];for(let K=0;K<F.length;K++){let ie=F[K],ue=ie.bladeStart+ie.bladeCount,{min:ye,max:ve}=q(ie,ie.bladeStart,ue),Te=ie.max?[0,1,2].map(We=>Math.max(ie.max[We]-ve[We],ye[We]-ie.min[We],0)):[1,1,1],Me=Math.ceil(ie.bladeCount/4),Be=H?re:R,De=ie.bladeStart;for(;De<ue;){let We=De,st=0;for(;We<ue&&We-De<Me;){let O=Be[We+1]-Be[We];if(st+O>65535)break;st+=O,We++}We===De&&(We=De+1);let it=1048576,tt=G(De,We),{tileOf:he}=tt,Ce=new Float64Array(We-De),Ne=0,lt=0,Ye=0;for(let O=De;O<We;O++)ne(O)&&(Ce[Ne++]=(he[O-De]*65536+A[O])*it+(O-De),lt+=B[k[O]]||0,Ye+=W[k[O]]?.length||0);Ce.subarray(0,Ne).sort();let mt=new Uint16Array(lt*3+Ye),St=new Float32Array(Ne),Mt=new Uint32Array(Ne),qe=new Uint32Array(Ne),ft=lt*3,Qt=re[De],zt=re[We],Bt=0,Ct=0,Ao=ft;tt.first=new Uint32Array(tt.groups[0].length+1).fill(Ne),delete tt.tileOf;for(let O=0;O<Ne;O++){let Y=De+Ce[O]%it,fe=A[Y];for(;Ct<=he[Y-De];)tt.first[Ct++]=O;let me=y[k[Y]],Ee=re[Y]-Qt;for(let Pe=0;Pe<me.length;Pe++)mt[Bt++]=Ee+me[Pe];St[O]=Math.fround(fe/65535),Mt[O]=Bt;let He=W[k[Y]];for(let Pe=0;Pe<He.length;Pe++)mt[Ao++]=Ee+He[Pe];qe[O]=Ao}let{min:on,max:I}=q(ie,De,We);for(let O=0;O<3;O++)on[O]-=Te[O],I[O]+=Te[O];ce.push({vA:Qt,vB:zt,index:mt,min:on,max:I,lodR1:St,lodEnd:Mt,slimEnd:qe,whole:ft,cells:tt}),De=We}await u({type:"stage",stage:"expanding",frac:.6+.4*(K+1)/F.length})}o.removeFromParent(),E.dispose(),x(),console.info(`meadow repack: ${w} blades, ${U+" of "+_+(H?" verts (phone: half the blades)":" verts")}, ${y.length} patterns, ${ce.length} sub-chunks (uint16) expanded in ${(performance.now()-l).toFixed(0)} ms`),e.updateWorldMatrix(!0,!1);let de=new $;e.matrixWorld.decompose(new $,new Tt,de),t.vertexColors=!0,t.needsUpdate=!0,f(t,"blade",!0,de.toArray(),!0,!0,!0);let pe=[];ce.forEach((K,ie)=>{let ue=new Oe;for(let[Te,Me]of Object.entries(Z))ue.setAttribute(Te,ee(Me,K.vA,K.vB));se&&se.paint(ue,K.vA,K.vB),ue.setIndex(new ge(K.index,1)),K.index=null;let ye=new Qe;ye.min.set(...K.min).divide(e.scale),ye.max.set(...K.max).divide(e.scale),ue.boundingBox=ye,ue.boundingSphere=ye.getBoundingSphere(new Oo),ue.userData=v.userData;let ve;ie===0?(ve=e,e.geometry=ue):(ve=new _e(ue,e.material),ve.name=e.name+"_c"+ie,ve.userData=e.userData,ve.castShadow=e.castShadow,ve.receiveShadow=e.receiveShadow,e.parent.add(ve),ve.position.copy(e.position),ve.quaternion.copy(e.quaternion),ve.scale.copy(e.scale),r.push(ve)),pe.push(ve),Tn.push({mesh:ve,c:K})}),v.dispose(),console.info(`blades: ${pe.length} frustum-culled sub-chunks`),e.userData.keepPainted=!0,e.userData.shadowRole={material:n,cast:!1,receive:!0,response:"meadow"}}var Ls=-3.52,zp=.812,E0=.28,Tg=.015,{abs:Ag,floor:kp,max:Rg,min:Tp,round:Ap}=Math;function Lg(e){let t=At.x[0]+.12,n=At.x[1]-.12,o=Tp(Ls-At.z[0],At.z[1]-Ls)-.12,r=Ap((n-t)/E0),a=Ap((o-.06)/E0),s=new $,c=[],m=[],p=[0,1].map(()=>new Float32Array((r+1)*(a+1)).fill(1/0));for(let[h,i]of e)for(let d=0;d<h.count;d++){s.fromBufferAttribute(h,d).applyMatrix4(i);let f=Ag(s.z-Ls),u=kp((s.x-t)/E0),x=kp((f-.06)/E0),v=s.y+zp*f,E=p[s.z>Ls?1:0];for(let M of[u,u+1])for(let y of[x,x+1])M>=0&&M<=r&&y>=0&&y<=a&&(E[y*(r+1)+M]=Tp(E[y*(r+1)+M],v))}return p.forEach((h,i)=>{let d=c.length/3,f=0;for(let u of h)u<1/0&&(f=Rg(f,u));if(f)for(let u=0;u<=a;u++)for(let x=0;x<=r;x++){let v=h[u*(r+1)+x],E=.06+(o-.06)*u/a;if(c.push(t+(n-t)*x/r,(v<1/0?v:f-.25)-zp*E-Tg,Ls+(i?E:-E)),x&&u){let M=d+u*(r+1)+x;m.push(M,M-1,M-r-1,M-1,M-r-2,M-r-1)}}}),{pos:c,index:m}}function Rp(e,t,n){let o=new ze().copy(n.matrixWorld).invert(),r=[];e.traverse(p=>{let h=p.material?.name,i=p.isMesh&&p.geometry.attributes.position;i&&(h===t.materials.roofPaint1||h===t.materials.roofPaint2)&&(i.array||i.data?.array)&&(p.updateWorldMatrix(!0,!1),r.push([i,o.clone().multiply(p.matrixWorld)]))});let{pos:a,index:s}=Lg(r);if(!s.length)return null;let c=new Oe;c.setAttribute("position",new $e(a,3)),c.setAttribute("normal",new $e(a.map((p,h)=>h%3===1?1:0),3)),c.setIndex(s);let m=new _e(c,new wt({color:3809557,side:Ze}));return m.name="The boards under the tiles",m.userData.houseWarp=m.userData.keepPainted=!0,n.add(m),m}var Dg=({planes:e},{min:t,max:n})=>!!e&&e.every(({normal:{x:o,y:r,z:a},constant:s})=>o*(o>0?t.x:n.x)+r*(r>0?t.y:n.y)+a*(a>0?t.z:n.z)+s>=1e-6),Pl=128,Cp=2400,Lp=2;function Bg(e,t=Cp){let n=e.geometry,o=n?.attributes.position,r=e.material;return!!(e.isMesh&&!e.isSkinnedMesh&&!e.isInstancedMesh&&!e.isBatchedMesh&&!n.isInstancedBufferGeometry&&e.frustumCulled&&!Array.isArray(r)&&!n.groups.length&&!n.morphAttributes.position&&!n.userData.dynamic&&!e.userData.dynamic&&o&&!o.isGLBufferAttribute&&(o.isInterleavedBufferAttribute?o.data.array:o.array)&&(!n.index||n.index.array)&&(n.index?n.index.count:o.count)>=t*3)}var Cg=new ze;function Dp(e,t,n,o=e.geometry.attributes.position,r=null){let a=(r?Cg.multiplyMatrices(r,e.matrixWorld):e.matrixWorld).elements,s=t?t.length:o.count,c=o.isInterleavedBufferAttribute?o.data.array:o.array,m=o.isInterleavedBufferAttribute?o.data.stride:o.itemSize,p=o.offset||0,h=o.normalized?c instanceof Int16Array?1/32767:c instanceof Uint16Array?1/65535:c instanceof Int8Array?1/127:1/255:1,i=[];for(let d=0;d<s;d+=Pl*3){let f=new Qe,{min:u,max:x}=f;for(let v=d,E=Math.min(s,d+Pl*3);v<E;v++){let M=(t?t[v]:v)*m+p,y=c[M]*h,g=c[M+1]*h,S=c[M+2]*h,w=a[0]*y+a[4]*g+a[8]*S+a[12],_=a[1]*y+a[5]*g+a[9]*S+a[13],l=a[2]*y+a[6]*g+a[10]*S+a[14];w<u.x&&(u.x=w),w>x.x&&(x.x=w),_<u.y&&(u.y=_),_>x.y&&(x.y=_),l<u.z&&(u.z=l),l>x.z&&(x.z=l)}i.push(f.expandByScalar(n))}return i}function Hp(){let e=[],t=new WeakSet,n=[],o={};function r(i,d=.02,f=!1){if(t.has(i)||!Bg(i,f||i.userData.houseWarp?1:Cp))return null;t.add(i),i.updateWorldMatrix(!0,!1);let u=i.geometry,x=new Map,v=i.matrixWorld.clone(),E=f?.isMatrix4?n.find(y=>y.equals(f))||n[n.push(f.clone())-1]:null;for(let y of new Set([u.index,i.userData.lod?.near,i.userData.lod?.far,...(i.userData.lod?.fine||[]).map(g=>g.index)])){if(y===void 0||y&&!y.array)continue;let g=Dp(i,y?y.array:null,d,void 0,E),S=new Qe;for(let w of g)S.union(w),E&&(w.room=!0,w.slack=Math.max(0,d-.02));x.set(y||o,{boxes:g,all:S,bytes:y?y.array.BYTES_PER_ELEMENT:1,count:y?y.count:u.attributes.position.count})}let M={mesh:i,g:u,at:v,levels:x,runs:[],stray:d,indoors:!!f,frame:E,house:!!i.userData.houseWarp,own:i.onBeforeRender!==Jr.prototype.onBeforeRender&&!i.userData.early,most:Math.max(...[...x.values()].map(y=>y.boxes.length))};return e.push(M),M}function a(i,d=null){let f=e.find(E=>E.mesh===i),u=i.userData.lod,x=i.geometry.attributes.position;if(!f||!u||!f.at.equals(i.matrixWorld))return;let v=d?{array:d,itemSize:3,count:d.length/3}:x;if(v.isInterleavedBufferAttribute?v.data.array:v.array){for(let E of[u.near,u.far,...(u.fine||[]).map(M=>M.index)])if(E?.array&&!f.levels.has(E)){let M=Dp(i,E.array,f.stray,v,f.frame),y=new Qe;for(let g of M)y.union(g),f.frame&&(g.room=!0,g.slack=Math.max(0,f.stray-.02));f.levels.set(E,{boxes:M,all:y,bytes:E.array.BYTES_PER_ELEMENT,count:E.count}),M.length>f.most&&(f.most=M.length,f.runs.length=0)}}}function s(i,d,{whole:f,ranges:u,boxes:x,levels:v},E){let M=e.find(S=>S.mesh===i);if(!M||!M.frame||M.own||!M.levels.has(i.geometry.index))return!1;let y=[],g=new Qe;for(let S=0;S<x.length;S+=6){let w=new Qe;w.min.fromArray(x,S),w.max.fromArray(x,S+3),w.expandByScalar(M.stray),w.room=!0,w.slack=Math.max(0,M.stray-.02),y.push(w),g.union(w)}return M.levels.set(d,{boxes:y,all:g,bytes:d.array.BYTES_PER_ELEMENT,count:f,ranges:u,levels:v,errors:E}),y.length>M.most&&(M.most=y.length,M.runs.length=0),i.geometry.setIndex(d),i.geometry.setDrawRange(0,f),!0}let c={starts:new Int32Array(1),counts:new Int32Array(1),count:0,drawn:0};function m(i,d,f,u,x=null,v=0){let{mesh:E,g:M,at:y}=i,g=E.geometry===M?i.levels.get(M.index||o):null;if(!g||!E.frustumCulled||!y.equals(E.matrixWorld))return null;let{count:S}=g,w=i.runs[d]||={starts:new Int32Array(i.most),counts:new Int32Array(i.most),count:0,drawn:0},_=Math.max(0,M.drawRange.start),l=Math.min(S,_+M.drawRange.count),z=x?x.grain:0;return v&&w.sight===v&&w.level===g&&w.block===u&&w.grain===z&&w.from===_&&w.upto===l?w.said:(w.sight=v,w.level=g,w.block=u,w.grain=z,w.from=_,w.upto=l,w.said=p(i,g,w,f,u,x,_,l))}function p(i,d,f,u,x,v,E,M){let{boxes:y,bytes:g}=d;if(f.count=f.drawn=0,!u.intersectsBox(d.all))return f;let S=Dg(u,d.all);if(x?.apart?.(d.all)&&(x=null),i.own)return y.some(b=>(S||u.intersectsBox(b))&&!(x&&x.hides(b)))?null:c;if(d.ranges){let{ranges:b,levels:k,errors:T}=d,B=0,W=-1;for(let D=0;D<y.length;D++){let H=y[D];if(!(S||u.intersectsBox(H))||x&&x.hides(H))continue;let R=0;if(v){let C=Math.max(H.min.x-v.x,0,v.x-H.max.x),N=Math.max(H.min.y-v.y,0,v.y-H.max.y),V=Math.max(H.min.z-v.z,0,v.z-H.max.z),U=Math.sqrt(C*C+N*N+V*V)*v.grain;for(;R<T.length&&T[R]<=U;)R++}let A=b[(D*k+R)*2],L=b[(D*k+R)*2+1];L&&(A===W?f.counts[B-1]+=L:(f.starts[B]=A*g,f.counts[B++]=L),W=A+L,f.drawn+=L)}return f.count=B,f}let w=Pl*3,_=0,l=-Lp-2,z=0;for(let b=Math.floor(E/w),k=Math.min(y.length,Math.ceil(M/w));b<k;b++){if(!(S||u.intersectsBox(y[b]))||x&&x.hides(y[b]))continue;let T=Math.max(E,b*w),B=Math.min(M,(b+1)*w);_&&b-l<=Lp+1?f.counts[_-1]+=B-z:(f.starts[_]=T*g,f.counts[_++]=B-T),l=b,z=B}f.count=_;for(let b=0;b<_;b++)f.drawn+=f.counts[b];return f}return{add:r,boxesNow:i=>e.find(f=>f.mesh===i&&!f.frame)?.levels.get(i.geometry.index||o)?.boxes||null,has:i=>e.some(d=>d.mesh===i),levelsOf:a,graded:s,pass:m,bodies:e}}var Bp={path_shale:.3,"The log store":.05,"The garden tools":.05,"The boat gear":.05,path_grass:1,wall_grass:1,front_border:1};function Nr(e,t){if(!e.isMesh)return 0;if(e.name.startsWith("seedheads_")||e.name.startsWith("reedbed_"))return 1;if(Bp[e.name])return Bp[e.name];let n=e.material?.name||"";return e.userData.houseWarp?.22:n===t.materials.pier||n==="WEB_island_mat"?.15:e.name.includes(t.substrings.bench)?.06:0}var{abs:_0,atan2:z0,ceil:Wp,cos:Nl,floor:Ds,max:Bs,min:Hg,PI:Fl,sin:Ol,sqrt:Pp}=Math,k0=(e,t)=>Pp(e*e+t*t),_o=300,Pa=.5,Wg=84,dr=Wp(Wg/Pa),Pg=.06,Ng=.1,ql=.06,Fg=0;function Np(e,t=.02){let{N:n,x0:o,z0:r,cw:a,ch:s,h:c}=e,m=new Float32Array(_o*dr),p=new Float32Array(_o),h=NaN,i=0,d=0,f=0,u=2*Fl/_o,x=0,v=!0,E=0,M=new Float64Array(n*n).fill(-9);for(let b=0;b<n-1;b++)for(let k=0;k<n-1;k++){let T=b*n+k;M[T]=Hg(c[T],c[T+1],c[T+n],c[T+n+1])}let y=new Float64Array(dr),g=new Float64Array(dr),S=new Int32Array(_o);function w(b){S[b]=E;let k=n-1,T=t+Pg,B=Nl(f+b*u),W=Ol(f+b*u),D=-1/0,H=v,R=0;for(let A=0,L=b*dr;A<dr;A++,L++){let C=y[A],N=Ds((h+B*C-o)/a-.5),V=Ds((d+W*C-r)/s-.5),U=N<0||V<0||N>=k||V>=k?-9:M[V*n+N];if(U<T)D=-1/0,H=!1;else{let Q=(U-Ng-i)/g[A];Q>D&&(D=Q),H&&(R=g[A])}m[L]=D}p[b]=R}function _(b){if(!(b.y<t-.2))return!1;if(_0(b.x-h)+_0(b.y-i)+_0(b.z-d)<ql)return!0;h=b.x,i=b.y,d=b.z,E=++Fg;let k=o+n*a,T=r+n*s;if(x=Ds(k0(Bs(o-h,0,h-k),Bs(r-d,0,d-T))/Pa)*Pa,v=x<4,f=-Fl,u=2*Fl/_o,!v){let B=z0((r+T)/2-d,(o+k)/2-h),W=Nl(B),D=Ol(B),H=0;for(let R of[o-h,k-h])for(let A of[r-d,T-d])H=Bs(H,_0(z0(W*A-D*R,W*R+D*A)));f=B-H,u=2*H/(_o-1)}for(let B=0;B<dr;B++)y[B]=x+(B+.5)*Pa,g[B]=x+(B+1)*Pa;return!0}function l(b){return b.bank>>1!==E&&(b.bank=E*2+(z(b)?1:0)),(b.bank&1)===1}function z({min:b,max:k}){let T=Bs(b.x-h,0,h-k.x),B=Bs(b.z-d,0,d-k.z),W=k0(T,B)-ql,D=Ds((W-x)/Pa)-2;if(D<0||D>=dr)return!1;let H=(b.x+k.x)/2-h,R=(b.z+k.z)/2-d,A=z0(R,H),L=k0(k.x-b.x,k.z-b.z)/2,C=k0(H,R);if(C<2*L)return!1;let N=L/Pp(C*C-L*L),V=C+L,U=(k.y-i+ql)/W,Q=v?A-f:z0(Ol(A-f-u*_o/2),Nl(A-f-u*_o/2))+u*_o/2,X=Ds((Q-N)/u)-1,J=Wp((Q+N)/u)+1;if(!v&&(X<0||J>=_o))return!1;for(let re=X;re<=J;re++){let ae=(re%_o+_o)%_o;if(S[ae]!==E&&w(ae),!(m[ae*dr+D]>U)||p[ae]&&V>p[ae]-1)return!1}return!0}return{from:_,hides:l}}var Fp=[0,1,2,2,1,3,2,3,4,4,3,5,4,5,6,7,6,8,8,6,5,8,5,9,9,5,10,10,5,3,10,3,11,11,3,1,11,1,12,13,12,14,14,12,1,14,1,0],Og=[7,6,9,9,6,10,6,4,10,10,4,11,4,2,11,11,2,12,2,0,12,12,0,13],qg=[7,4,9,9,4,11,4,0,11,11,0,13],T0=[Fp,Og,qg];function Op(e,t){let n=0,o=e.length*16;for(;n<o;){let r=n+o>>1;e[r>>4]>t?o=r:n=r+1}return n*3}function qp(e,t,n){let o=e.index.array,r=o.length/48;if(!r||r>65536||!Number.isInteger(r))return null;let a=new Uint32Array(r),s=new Float32Array(r);for(let d=0;d<r;d++){let f=d*48,u=o[f];for(let v=1;v<48;v++)if(o[f+v]!==u+Fp[v])return null;let x=Math.min(4095,Math.max(0,t(u)*4096|0));a[d]=x<<16|d}a.sort();for(let d=0;d<r;d++)s[d]=t(o[(a[d]&65535)*48]);let c=Op(s,n),m=c/48,p=[],h=0;for(let d of T0)p.push(h),h+=m*d.length;let i=new o.constructor(h);for(let d=0;d<m;d++){let f=o[(a[d]&65535)*48];T0.forEach((u,x)=>{for(let v=0;v<u.length;v++)i[p[x]+d*u.length+v]=f+u[v]})}return e.setIndex(new e.index.constructor(i,1)),{split:c,seeds:s,at:p}}function Il(e,{split:t,seeds:n,at:o},r,a,s){let c=Op(n,r)/48,m=s?2:Math.min(2,Math.floor(a)),p=T0[m].length,h=m<2&&c*48===t?Math.floor(c*(a-m)):0;e.setDrawRange(o[m]+h*p,(c-h)*p+(h?h*T0[m+1].length:0))}function Ip(e,t){let n=e.index.array,o=n.length/3,r=new Float32Array(o);for(let h=0;h<o;h++)r[h]=t(n[h*3]);let a=4096,s=new Uint32Array(a+1),c=h=>Math.min(a-1,Math.max(0,h*a|0));for(let h=0;h<o;h++)s[c(r[h])+1]++;for(let h=0;h<a;h++)s[h+1]+=s[h];let m=new(e.attributes.position.count>65535?Uint32Array:Uint16Array)(n.length),p=new Float32Array(o);for(let h=0;h<o;h++){let i=s[c(r[h])]++;m[i*3]=n[h*3],m[i*3+1]=n[h*3+1],m[i*3+2]=n[h*3+2],p[i]=r[h]}return e.setIndex(new ge(m,1)),p}var Gp=(e,t)=>{let n=0,o=e.length;for(;n<o;){let r=n+o>>1;e[r]>t?o=r:n=r+1}return n*3},Na=(e,t,n)=>{let o=Math.min(Math.max((n-e)/(t-e),0),1);return o*o*(3-2*o)};function Up({keep:e=.76,mirrorKeep:t=.76,scale:n=1,mirrorScale:o=1,far:r=null}){let a={uLeafKeep:{value:e},uLeafScale:{value:n}},s=null,c=null,m=e,p=n,h=null,i=0;function d(x,v,E=!1){let M=x.geometry.index.count;if(h=E?qp(x.geometry,v,e):null,c=h?null:Ip(x.geometry,v),s=x,f(m,p),h){let y=null,g=x.geometry;x.onBeforeShadow=()=>{y={...g.drawRange},Il(g,h,m,1,!0)},x.onAfterShadow=()=>{y&&g.setDrawRange(y.start,y.count),y=null}}console.info(`leaf cards: ${M/3} triangles sorted by seed; the main pass draws ${(x.geometry.drawRange.count/M*100).toFixed(0)} %`)}function f(x,v,E=!1){a.uLeafKeep.value=x,a.uLeafScale.value=v,h?Il(s.geometry,h,x,i,E):s&&s.geometry.setDrawRange(0,Gp(c,x))}function u(x,v=0){if(i=r?Na(10,17,x)+Na(18,30,x):Na(Math.max(10,.017*v),Math.max(18,.034*v),x)+Na(Math.max(28,.049*v),Math.max(52,.096*v),x),r){let E=Na(r.from,r.to,x);m=e+(r.keep-e)*E,p=Math.min(Math.sqrt(.76/m),n)}return m}return{uniforms:a,attach:d,update:u,main:()=>f(m,p),mirror:()=>f(Math.min(t,m*(t/e)),r?p:o,!0),keep:e}}function Vp({near:e=1,far:t=.3,from:n=40,to:o=90}){let r=[];function a(c,m){let p=Ip(c.geometry,m);c.geometry.computeBoundingSphere(),r.push({o:c,seeds:p})}function s(c){for(let{o:m,seeds:p}of r){let h=m.geometry.boundingSphere.center.clone().applyMatrix4(m.matrixWorld),i=Math.hypot(c.position.x-h.x,c.position.z-h.z)-m.geometry.boundingSphere.radius*m.getWorldScale(new $).x;m.geometry.setDrawRange(0,Gp(p,e+(t-e)*Na(n,o,i)))}}return{attach:a,update:s}}var $p=!1;function Gn(e){$p||($p=!0,Pt({type:"error",message:e}));let t=document.getElementById("loading");t||(t=document.createElement("div"),t.id="loading",document.body.appendChild(t)),t.style.opacity=1,t.classList.add("failed"),t.textContent=e+" ";let n=document.createElement("button");n.textContent="Try again",n.style.font="inherit",n.style.marginLeft="8px",n.addEventListener("click",()=>location.reload()),t.appendChild(n)}function jp(){let e=document.getElementById("loading");return!!e&&e.isConnected&&e.style.opacity!=="0"}function Kp(e){addEventListener("error",()=>{jp()&&Gn("The island could not load.")}),addEventListener("unhandledrejection",()=>{jp()&&Gn("The island could not load.")}),e.domElement.addEventListener("webglcontextlost",t=>{t.preventDefault(),Gn("The graphics context was lost.")}),e.domElement.addEventListener("webglcontextrestored",()=>{location.reload()})}function Xp(e,t=6e3){let n=document.createElement("div");n.textContent=e,Object.assign(n.style,{position:"fixed",left:"50%",bottom:"18px",transform:"translateX(-50%)",color:"#efe9dc",font:"12px ui-monospace, Menlo, monospace",opacity:"0.85",pointerEvents:"none",textShadow:"0 1px 3px rgba(20,20,40,.7)",transition:"opacity .6s"}),document.body.appendChild(n),setTimeout(()=>{n.style.opacity="0",setTimeout(()=>n.remove(),700)},t)}function Yp(e,{phone:t,still:n,off:o,plain:r,ktx2Code:a,withTextures:s,decodeWorkers:c,room:m,letGo:p}){let h=t?1972332:1909572,i,d=!1;e.prefetch=()=>{if(d||n||!window.caches||document.hidden||navigator.connection?.saveData)return;d=!0;let f=_u(t);t&&a().catch(()=>{}),i=caches.open("isola-world").then(async u=>{if(await u.match(f))return null;let x=await fetch(f,{priority:"low"});if(!x.ok)return null;let v=0,M=await(x.body&&typeof TransformStream=="function"?new Response(x.body.pipeThrough(new TransformStream({transform(y,g){v+=y.byteLength,e.state==="loading"&&(e.progress=Math.max(e.progress||0,.55*Math.min(v/h,1))),g.enqueue(y)}}))):x).blob();return M.size!==h?null:(u.put(f,new Response(M)).catch(()=>{}),M)}).catch(()=>null),i.then(()=>setTimeout(()=>{i=null},15e3))},e.load=async()=>{if(e.state!=="idle"||o)return;e.state="loading",e.t0=performance.now();let f=e.T={};e.progress=0;let u=i;i=null;let x,v=r;try{x=c();let E=import("./interior-3OBXVRFR.js");E.catch(()=>{}),t&&(v=await s());let{loadInterior:M}=await E;await M({...m(),approaching:u,loader:v,phone:t,marks:f,onProgress:y=>{e.T===f&&e.state==="loading"&&(e.progress=Math.max(e.progress,y))}}),e.state="ready",window.INTERIOR_READY=!0,console.info(`house: in ${Math.round(performance.now()-e.t0)} ms`),e.pending&&(an().show("100%",null),window.HOUSE_WALK.enter())}catch(E){e.state="failed",an().hide(),console.error("the house failed to load",E)}finally{e.pending&&(e.pending=!1,p()),x?.(),v!==r&&v.ktx2Loader.dispose()}}}var A0=8;function Zp({groundY:e,every:t=.2,radius:n=.7,fade:o=1.5}){let r=Array.from({length:A0},()=>new yt(0,0,-1e4,0)),a={uPart:{value:r},uPartNow:{value:0},uPartOn:{value:1},uPartBox:{value:new yt(1,1,-1,-1)}},s=-1e9,c=NaN,m=NaN,p=()=>{for(let i of r)i.set(0,0,-1e4,0);s=-1e9};function h(i,d){if(a.uPartNow.value=d,Math.hypot(i.x-c,i.z-m)>2.5&&p(),c=i.x,m=i.z,i.y-e(i.x,i.z)>2.6)r[0].w=0;else{if(d-s>t&&r[0].w>0&&Math.hypot(i.x-r[1].x,i.z-r[1].y)>.05){for(let u=A0-1;u>1;u--)r[u].copy(r[u-1]);r[1].set(i.x,i.z,d,1),s=d}r[0].set(i.x,i.z,d,1)}let f=a.uPartBox.value;f.set(1e9,1e9,-1e9,-1e9);for(let u of r)u.w>0&&d-u.z<o&&(f.x=Math.min(f.x,u.x-n),f.y=Math.min(f.y,u.y-n),f.z=Math.max(f.z,u.x+n),f.w=Math.max(f.w,u.y+n))}return{uniforms:a,update:h,clear:p,on:a.uPartOn}}var R0=(e=.7,t=1.5)=>`
uniform vec4 uPart[${A0}]; uniform float uPartNow, uPartOn; uniform vec4 uPartBox;
vec2 partPush(vec2 xz) {
  if (uPartOn < .5 || any(lessThan(xz, uPartBox.xy)) || any(greaterThan(xz, uPartBox.zw))) return vec2(0.);
  vec2 push = vec2(0.); float best = 0.;
  for (int i = 0; i < ${A0-1}; i++) {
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
`;var Qp=3,$t=1,Ul={desk:2.2,phone:3.1},Ug=(e,t="desk")=>Math.pow(Ul[t]/Math.max(e,Ul[t]),1.45),Gl=26,Vg={desk:[[2.4,7],[3.8,6],[6,5],[9,4],[13,4],[18,3],[26,3]],phone:[[3,5],[4.4,4],[5.8,4],[7.6,3],[10.5,3],[16,2]]},Jp={desk:800,phone:600},$g=e=>Vg[e].map(([t,n],o,r)=>{let a=o?r[o-1][0]:0;return{to:t,pairs:n,from:a,blades:Math.ceil(Jp[e]*Ug(a,e))}});function eh(e,t,n,o=320){let r=new Uint16Array(o*o*4),a=Va.toHalfFloat;for(let c=0,m=0;c<o;c++)for(let p=0;p<o;p++){let h=e.x+(p+.5)/o*e.z,i=e.y+(c+.5)/o*e.w,d=t(h,i);r[m++]=a(d),r[m++]=a(d>-.06?Math.max(-.5,Math.min(1,n(h,i))):-.5);let[f,u]=G1(h,i);r[m++]=a(f),r[m++]=a(u)}let s=new Qn(r,o,o,Zr,Zn);return s.magFilter=s.minFilter=nn,s.generateMipmaps=!1,s.needsUpdate=!0,s.name="turf-map",s}var jg=`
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

  // blades in five stand loose, and the rest belong to one of the square's ${Gl} tufts, which lie anywhere, over its edge too: a few broad and full, most small.
  ivec2 plot=ivec2(aSquare.xy); vec3 h=lots(ivec3(n,plot)), g=lots(ivec3(n,plot)+ivec3(0,911,377));
  int whose=int(g.x*g.x*${Gl}.); vec3 tuft=lots(ivec3(whose,plot)+ivec3(5003,0,0)), t2=lots(ivec3(whose,plot)+ivec3(7001,0,0));
  vec2 heart=aSquare.xy+fract(aSquare.z*1.37+(float(whose)+1.)*vec2(.7548776662,.5698402910))+.34*(t2.xy-.5), from; float wide=mix(.135,.040,sqrt(float(whose)/${Gl}.))*(.6+.8*t2.z), turn=6.2831853*g.y;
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
`,Kg=`
varying vec3 vC; varying vec2 vEdge; varying float vAcross;
void main(){

  float w=max(fwidth(vAcross),1e-4), fold=smoothstep(-w,w,vAcross-.08), rim=smoothstep(-w,w,vAcross-.58);
  gl_FragColor=vec4(vC*(1.-.13*vEdge.y*(1.-fold)+.42*vEdge.x*rim),1.);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}
`,Xg=[],L0=[],Yg=(e,t)=>e.d<t.d?-1:e.d>t.d?1:0;function Zg(e,t,n,o,r){for(let a=0;a<e.length;a++){let{normal:s,constant:c}=e[a];if(!(s.x*(t+(s.x>0?$t+.35:-.35))+s.y*(s.y>0?r+.35:o)+s.z*(n+(s.z>0?$t+.35:-.35))+c>0))return!1}return!0}function Qg(e,t){let n=e.image.width,o=e.image.data,r=Va.fromHalfFloat,a=f=>Math.floor((t.x+(f+.5)/n*t.z)/$t),s=f=>Math.floor((t.y+(f+.5)/n*t.w)/$t),c=a(0),m=s(0),p=a(n-1)-c+1,h=s(n-1)-m+1,i=new Float64Array(p*h).fill(1/0),d=new Float64Array(p*h).fill(-1/0);for(let f=0;f<n;f++)for(let u=0;u<n;u++){let x=(f*n+u)*4,v=r(o[x]);if(r(o[x+1])<=0||v<.05)continue;let E=(a(u)-c)*h+s(f)-m;i[E]=Math.min(i[E],v),d[E]=Math.max(d[E],v)}return{a:c,c:m,w:p,h,low:i,high:d}}function Jg(e,t,n,o,r){let{a,c:s,w:c,h:m,low:p,high:h}=o,i=n.at(-1).to,d=0,f=Math.max(a,Math.floor((e.x-i)/$t)),u=Math.min(a+c-1,Math.floor((e.x+i)/$t)),x=Math.max(s,Math.floor((e.z-i)/$t)),v=Math.min(s+m-1,Math.floor((e.z+i)/$t));for(let E=f;E<=u;E++)for(let M=x;M<=v;M++){let y=E*$t,g=M*$t,S=Math.max(y-e.x,0,e.x-y-$t),w=Math.max(g-e.z,0,e.z-g-$t);if(S*S+w*w>i*i*1.0001)continue;let _=(E-a)*m+M-s,l=p[_],z=h[_];if(z<l)continue;let b=Math.max(l-e.y,0,e.y-z),k=Math.sqrt(S*S+b*b+w*w);if(k>=i||t&&!Zg(t,y,g,l,z))continue;let T=Xg[d]||={x:.5,z:.5,d:.5,level:0},B=0;for(;B<n.length&&!(k<n[B].to);)B++;T.x=y,T.z=g,T.d=k,T.level=B,L0[d++]=T}L0.length=d,L0.sort(Yg);for(let E=0;E<d;E++)r(L0[E]);return d}function th(e,t,n,o){t.uTurf.value=n;let r=$g(e),a=new Mn,s=new ze,c=new jt,m=new ke;a.name="fine_turf";let p=new pt({side:Ze,defines:{SHADE_AT_POINTS:1,...e==="phone"?{EASED:1}:{}},vertexShader:or+zn+xi+R0()+vs+Hm+r0+jg,fragmentShader:Kg,uniforms:{...t,uMost:{value:Jp[e]},uReach:{value:r.at(-1).to},uFull:{value:Ul[e]},uPx:{value:.001}}});p.name="fine turf";let h=Qg(n,o),i=(M,y)=>(Math.round(M/$t)-h.a)*h.h+Math.round(y/$t)-h.c,d=r.map((M,y)=>{let g=new u1,S=r[y+1],w=e==="phone"?M.to+100*M.pairs+(S&&S.pairs<M.pairs?1e3*S.pairs:0):0,_=e==="phone"?1:{3:1.14,4:1.03}[M.pairs]||1,l=[],z=[],b=Math.ceil(Math.PI*((M.to/$t+1.5)**2-Math.max(0,M.from/$t-1)**2));for(let B=0;B<M.pairs;B++){let W=e==="phone"?B/(M.pairs-1):1-(1-B/(M.pairs-1))**1.3;l.push(W,-_,w,W,_,w),B&&(z.push(B*2-2,B*2-1,B*2),B<M.pairs-1&&z.push(B*2-1,B*2+1,B*2))}g.setAttribute("position",new $e(l,3)),g.setIndex(z);let k=new n1(new Float32Array(b*4),4,!1,M.blades);k.setUsage(ci),g.setAttribute("aSquare",k),g.instanceCount=0;let T=new _e(g,p);return T.name="fine_turf",T.frustumCulled=T.castShadow=T.matrixAutoUpdate=!1,T.raycast=()=>{},T.renderOrder=-1,T.layers.set(Qp),a.add(T),{m:T,g,squares:k,most:b,count:0,blades:M.blades}}),f=()=>{for(let M of d)M.m.visible=M.count>0,M.g.instanceCount=M.count*M.blades,M.count&&(M.squares.clearUpdateRanges(),M.squares.addUpdateRange(0,M.count*4),M.squares.needsUpdate=!0)},u=({x:M,z:y,level:g})=>{let S=d[g];if(S.count>=S.most)return;let w=Math.sin(M*12.9898+y*78.233)*43758.5453,_=S.squares.array,l=S.count++*4;_[l]=M,_[l+1]=y,_[l+2]=w-Math.floor(w),_[l+3]=S.blades},x=new Map,v=(M,y)=>{let g=i(M,y),S=x.get(g);return S||x.set(g,S=new Qe(new $(M-.35,h.low[g]-.05,y-.35),new $(M+$t+.35,h.high[g]+.5,y+$t+.35))),S},E={group:a,levels:r,material:p,on:!0,squares:0,update(M,y){if(a.visible=E.on&&M.position.y<24,!!a.visible){M.layers.enable(Qp),M.updateMatrixWorld(),c.setFromProjectionMatrix(s.multiplyMatrices(M.projectionMatrix,M.matrixWorldInverse)),y.getDrawingBufferSize(m),p.uniforms.uPx.value=2/(M.projectionMatrix.elements[5]*m.y);for(let g of d)g.count=0;E.squares=Jg(M.position,c.planes,r,h,u),f()}},cut(M){if(!(!M||!a.visible)){E.squares=0;for(let y of d){let g=y.squares.array,S=0;for(let w=0;w<y.count;w++){let _=w*4;M.hides(v(g[_],g[_+1]))||(S!==w&&g.copyWithin(S*4,_,_+4),S++)}y.count=S,E.squares+=S}f()}}};return E}function e4(e){let t={},n=[];for(let[o,[r,a,s]]of Object.entries(Ep)){let c=r*a,m=s==="b",p=new Uint8Array((m?e.nb:e.nv)*c);n.push({name:o,dst:p,stride:c,blade:m}),t[o]=p.buffer}return{views:t,put(o,r){let a=e.segments[o];for(let{name:s,dst:c,stride:m,blade:p}of n)c.set(new Uint8Array(r[s]),(p?a.b0:a.v0)*m)}}}var oh=e=>e&&{rans:e.rans.slice(),bits:e.bits.slice()};async function t4(e,t,{workerUrl:n,workers:o=4,twins:r=!1}={}){let a=Sp(e),s=a.segments,c=Math.min(s.length,o),m=e4(a),p=async()=>{let i=bp(Wl(a,e));for(let[d,f]of s.entries()){await new Promise(v=>setTimeout(v,0));let{a:u,b:x}=Hl(a,e,t,f);m.put(d,Mp(i,a.params,f,u,x,r))}return{header:a,views:m.views}};if(!n||c<1||typeof Worker>"u")return p();let h=[];try{await new Promise((i,d)=>{let f=0,u=0,x=v=>{if(f>=s.length)return;let E=f++,{a:M,b:y}=Hl(a,e,t,s[E]),g={i:E,seg:s[E],params:a.params,twins:r,a:oh(M),b:oh(y)};v.tables||(g.tables=Wl(a,e).slice(),v.tables=!0),v.postMessage(g,[g.a.rans.buffer,g.a.bits.buffer,...g.b?[g.b.rans.buffer,g.b.bits.buffer]:[],...g.tables?[g.tables.buffer]:[]])};for(let v=0;v<c;v++){let E=new Worker(n,{type:"module"});E.onmessage=({data:M})=>{if(M.error){d(new Error("meadow worker: "+M.error));return}try{m.put(M.i,M.views)}catch(y){d(y);return}++u===s.length?i():x(E)},E.onerror=M=>d(M.error||new Error("meadow worker: "+(M.message||"failed to start"))),h.push(E),x(E)}})}catch(i){return console.warn("meadow: decoding on the main thread ("+i.message+")"),p()}finally{for(let i of h)i.terminate()}return{header:a,views:m.views}}var D0=class{constructor(t,n){this.name=Cl,this.parser=t,this.opts=n,this.decoded=null,this.ms=0}loadBufferView(t){let n=this.parser.json.bufferViews[t].extensions?.[Cl];return n?(this.decoded||(this.decoded=this.parser.getDependency("buffer",n.buffer).then(o=>{let r=performance.now();return t4(o,this.opts.rest,this.opts).then(a=>(this.ms=performance.now()-r,a))})),this.decoded.then(o=>o.views[n.stream])):null}};var mr=e=>+(e/1048576).toFixed(1),B0="isola-visit";function nh(e){let t=e.isInterleavedBufferAttribute?e.data:e;return t.array?t.array.BYTES_PER_ELEMENT:t.userData&&t.userData.bpe||(e.normalized?2:4)}function o4(e){let t=new Set,n=0,o={};return e.traverse(r=>{if(!r.isMesh||!r.geometry)return;let a=r.geometry,s=0;for(let m of Object.values(a.attributes)){let p=m.isInterleavedBufferAttribute?m.data:m;t.has(p)||(t.add(p),s+=(m.isInterleavedBufferAttribute?p.stride*p.count:m.count*m.itemSize)*nh(m))}a.index&&!t.has(a.index)&&(t.add(a.index),s+=a.index.count*nh(a.index)),n+=s;let c=r.name.replace(/_c\d+(_c\d+)?$/,"")||r.material&&r.material.name||"?";o[c]=(o[c]||0)+s}),{bytes:n,by:o}}function n4(e,t=[]){let n=new Set,o=0,r=[],a=s=>{if(!s||!s.isTexture||s.isRenderTargetTexture||n.has(s)||!s.image)return;n.add(s);let c=s.image,m=c.width||0,p=c.height||0;if(!m||!p)return;let h=m*p*(s.isCompressedTexture?1:4)*(s.generateMipmaps||s.isCompressedTexture&&s.mipmaps&&s.mipmaps.length>1?4/3:1);o+=h,r.push({name:s.name||(c.src||"").split("/").pop().replace(/\?.*$/,"")||"unnamed",w:m,h:p,mb:mr(h)})};e.traverse(s=>{let c=s.material?[].concat(s.material):[];for(let m of c){for(let p of["map","alphaMap","emissiveMap","normalMap","roughnessMap"])a(m[p]);if(m.uniforms)for(let p of Object.values(m.uniforms))a(p&&p.value)}});for(let s of t)a(s);return r.sort((s,c)=>c.mb-s.mb),{bytes:o,list:r}}function rh(e){let{renderer:t,scene:n}=e,o=[],r=!1,a=null;try{let h=localStorage.getItem(B0);(h==="loading"||h==="ready")&&(a="died while "+h),localStorage.setItem(B0,"loading")}catch{}addEventListener("pagehide",()=>{try{localStorage.setItem(B0,"left")}catch{}});let s=null,c=-1e9,m=(h=!0)=>{let i=performance.now();(h||!s||i-c>1e4)&&(s={geo:o4(n),tex:n4(n,e.extraTextures||[])},c=i);let{geo:d,tex:f}=s,u=(e.targets?e.targets():[]).map(w=>({...w,mb:mr(w.w*w.h*w.bpp)})),x=+u.reduce((w,_)=>w+_.mb,0).toFixed(1),v=o.slice().sort((w,_)=>w-_),E=v.length?{median:+v[v.length>>1].toFixed(1),p90:+v[Math.floor(v.length*.9)].toFixed(1),n:v.length}:null,M=performance.memory?mr(performance.memory.usedJSHeapSize):null,y=e.load?e.load():{},g=w=>y[w]===void 0?null:Math.round(y[w]-y.t0),S=t.domElement;return{build:e.build,ua:navigator.userAgent,tier:e.tier?e.tier():null,dpr:+t.getPixelRatio().toFixed(2),canvas:[S.width,S.height],css:[innerWidth,innerHeight],geometryMB:mr(d.bytes),geometryBy:Object.fromEntries(Object.entries(d.by).sort((w,_)=>_[1]-w[1]).slice(0,12).map(([w,_])=>[w,mr(_)])),texturesMB:mr(f.bytes),textures:f.list.slice(0,12),targetsMB:x,targets:u,totalMB:+(mr(d.bytes)+mr(f.bytes)+x+(M||0)).toFixed(0),heapMB:M,frame:E,programs:(t.info.programs||[]).length,load:{fetched:g("fetched"),parsed:g("parsed"),meadow:g("meadow"),visited:g("visited"),ready:g("ready"),meadowFetched:g("meadowFetched"),meadowReady:g("meadowReady")},ready:r,lastVisit:a}};window.STATS=()=>m(!0);let p=null;if(e.overlay){p=document.createElement("pre"),p.id="stats",p.style.cssText="position:fixed;left:calc(8px + env(safe-area-inset-left,0px));top:calc(8px + env(safe-area-inset-top,0px));z-index:50;margin:0;padding:6px 8px;font:11px/1.35 ui-monospace,Menlo,monospace;color:#f4efe3;background:rgba(20,22,36,.62);border-radius:6px;pointer-events:none;white-space:pre;",document.body.appendChild(p);let h=()=>{let i=m(!1),d=i.tier||{};p.textContent=[`${i.build}  ${d.memory?"phone tier":"desktop tier"}${d.touch?" touch":""}  dpr ${i.dpr}  ${i.canvas[0]}x${i.canvas[1]}`,`gpu  geo ${i.geometryMB} + tex ${i.texturesMB} + targets ${i.targetsMB}${i.heapMB!=null?" + heap "+i.heapMB:""} = ${i.totalMB} MB`,`frame ${i.frame?i.frame.median+" ms (p90 "+i.frame.p90+")":"-"}  programs ${i.programs}${d.applied&&d.applied.length?"  ladder "+JSON.stringify(d.applied):""}`,`load  fetch ${i.load.fetched}  parse ${i.load.parsed}  build ${i.load.visited}  ready ${i.load.ready} ms  meadow ${i.load.meadowReady} ms`,i.lastVisit?`last visit: ${i.lastVisit}`:""].filter(Boolean).join(`
`)};setInterval(h,1e3),setTimeout(h,100)}return{frame(h){h>0&&h<500&&(o.push(h),o.length>240&&o.shift())},ready(){r=!0;try{localStorage.setItem(B0,"ready")}catch{}},snapshot:m}}var r4=.7,ah=.7,sh=1.3,a4=1.5,Vl=.25,s4=[2,3];function ih({camera:e,grid:t,eye:n=1.8,pad:o=r4}){let r={grid:t,boxes:[],lines:[],trunk:null,eye:n,pad:o,room:1,close:!1,hold:!1};function a(u){let v=u.geometry.attributes.position;u.updateWorldMatrix(!0,!1);let E=new $,M=new Qe().setFromObject(u),y={N:112,x0:M.min.x,z0:M.min.z,cw:(M.max.x-M.min.x)/112,ch:(M.max.z-M.min.z)/112,h:new Float32Array(12544).fill(-1e9)};for(let g=0;g<v.count;g++){E.fromBufferAttribute(v,g).applyMatrix4(u.matrixWorld);let S=Math.min(111,Math.max(0,Math.floor((E.x-y.x0)/y.cw))),_=Math.min(111,Math.max(0,Math.floor((E.z-y.z0)/y.ch)))*112+S;E.y>y.h[_]&&(y.h[_]=E.y)}for(let g=0;g<6;g++){let S=y.h.slice();for(let w=0;w<112;w++)for(let _=0;_<112;_++){let l=w*112+_;if(S[l]>-1e8)continue;let z=-1e9;for(let[b,k]of[[1,0],[-1,0],[0,1],[0,-1]]){let T=_+b,B=w+k;if(T<0||B<0||T>=112||B>=112)continue;let W=S[B*112+T];W>z&&(z=W)}z>-1e8&&(y.h[l]=z)}}for(let g=0;g<12544;g++)y.h[g]<-1e8&&(y.h[g]=0);r.grid=y}function s(u,x){let v=r.grid;if(!v)return 0;let E=(u-v.x0)/v.cw-.5,M=(x-v.z0)/v.ch-.5;if(E<-1||M<-1||E>v.N||M>v.N)return 0;let y=Math.min(v.N-2,Math.max(0,Math.floor(E))),g=Math.min(v.N-2,Math.max(0,Math.floor(M))),S=Math.min(1,Math.max(0,E-y)),w=Math.min(1,Math.max(0,M-g)),_=v.h,l=v.N,z=_[g*l+y]*(1-S)+_[g*l+y+1]*S,b=_[(g+1)*l+y]*(1-S)+_[(g+1)*l+y+1]*S;return z*(1-w)+b*w}let c=new $,m=new $;function p(u,x,v){u.updateWorldMatrix(!0,!1),u.geometry.computeBoundingBox();let E=new $;u.matrixWorld.decompose(new $,new Tt,E);let M=u.geometry.boundingBox.clone();M.min.x-=x/E.x,M.max.x+=x/E.x,M.min.y-=x/E.y,M.max.y+=x/E.y,M.min.z-=x/E.z,M.max.z+=x/E.z,r.boxes.push({mat:u.matrixWorld.clone(),inv:u.matrixWorld.clone().invert(),bb:M,tag:v})}function h(u,x){u.updateWorldMatrix(!0,!1);let v=u.geometry.attributes.position,E=new $,M=[],y=0,g=0,S=-1e9;for(let W=0;W<v.count;W+=Math.max(1,Math.floor(v.count/2e3)))E.fromBufferAttribute(v,W).applyMatrix4(u.matrixWorld),M.push([E.x,E.z]),y+=E.x,g+=E.z,S=Math.max(S,E.y);y/=M.length,g/=M.length;let w=0,_=0,l=0;for(let[W,D]of M)w+=(W-y)**2,_+=(W-y)*(D-g),l+=(D-g)**2;let z=.5*Math.atan2(2*_,w-l),b=Math.cos(z),k=Math.sin(z),T=1e9,B=-1e9;for(let[W,D]of M){let H=(W-y)*b+(D-g)*k;T=Math.min(T,H),B=Math.max(B,H)}r.lines.push({ax:y+b*T,az:g+k*T,bx:y+b*B,bz:g+k*B,r:x,top:S+x})}function i(u,x){let v=u.dot(x);v<0&&u.addScaledVector(x,-v)}function d(u){let x=1e9;for(let E of r.boxes)x=Math.min(x,E.bb.clampPoint(c.copy(u).applyMatrix4(E.inv),c).applyMatrix4(E.mat).distanceTo(u));for(let E of r.lines){let M=E.bx-E.ax,y=E.bz-E.az,g=Math.min(1,Math.max(0,((u.x-E.ax)*M+(u.z-E.az)*y)/(M*M+y*y||1)));x=Math.min(x,Math.hypot(Math.max(0,Math.hypot(u.x-E.ax-g*M,u.z-E.az-g*y)-E.r),Math.max(0,u.y-E.top)))}let v=r.trunk;return v&&(x=Math.min(x,Math.hypot(Math.max(0,Math.hypot(u.x-v.x,u.z-v.z)-v.r),Math.max(0,u.y-v.top)))),x}function f(u,x=!1){let v=e.position;if(!x)for(let S of r.boxes){if(c.copy(v).applyMatrix4(S.inv),!S.bb.containsPoint(c))continue;let w=[c.x-S.bb.min.x,S.bb.max.x-c.x,1/0,S.bb.max.y-c.y,c.z-S.bb.min.z,S.bb.max.z-c.z],_=0;for(let l=1;l<6;l++)w[l]<w[_]&&(_=l);_===0?c.x=S.bb.min.x:_===1?c.x=S.bb.max.x:_===3?c.y=S.bb.max.y:_===4?c.z=S.bb.min.z:c.z=S.bb.max.z,v.copy(c.applyMatrix4(S.mat)),u&&(m.set(_===0?-1:_===1?1:0,_===3?1:0,_===4?-1:_===5?1:0).transformDirection(S.mat),i(u,m))}for(let S of r.lines){if(v.y>S.top)continue;let w=S.bx-S.ax,_=S.bz-S.az,l=w*w+_*_||1,z=Math.min(1,Math.max(0,((v.x-S.ax)*w+(v.z-S.az)*_)/l)),b=v.x-(S.ax+z*w),k=v.z-(S.az+z*_),T=Math.hypot(b,k);if(T<S.r){let B=S.r/Math.max(T,1e-4);v.x=S.ax+z*w+b*B,v.z=S.az+z*_+k*B,u&&T>1e-4&&i(u,m.set(b/T,0,k/T))}}let E=r.trunk;if(E&&v.y<E.top){let S=v.x-E.x,w=v.z-E.z,_=Math.hypot(S,w);if(_<E.r){let l=E.r/Math.max(_,1e-4);v.x=E.x+S*l,v.z=E.z+w*l,u&&_>1e-4&&i(u,m.set(S/_,0,w/_))}}if(x)return;let M=d(v);r.close=M<s4[r.close?1:0];let y=r.close?Math.min(e.near,Vl):r.was&&!r.hold?a4:e.near;r.was=r.close,y!==e.near&&(e.near=y,e.updateProjectionMatrix());let g=Math.max(1.2,s(v.x,v.z)+r.eye);v.y<g&&(v.y=g,u&&u.y<0&&(u.y=0))}return{COLLIDE:r,solid:d,groundY:s,registerBox:p,registerLine:h,buildGroundGrid:a,collideCamera:f}}function ch({camera:e,controls:t,canvas:n,hud:o,stickEl:r,collideCamera:a,fov0:s,touchFirst:c,onHeroKey:m,groundY:p=null,locked:h=()=>!1}){let i=o,d=0,f={on:!0,vel:new $,yaw:0,pitch:0,roll:0,lookX:0,lookY:0,drag:!1,lastX:0,lastY:0,fov0:s,push:{f:0,r:0}};function u(){let R=new $;e.getWorldDirection(R),f.pitch=Math.asin(Ro.clamp(R.y,-1,1)),f.yaw=Math.atan2(-R.x,-R.z),f.roll=0,f.vel.set(0,0,0),f.lookX=f.lookY=0}let x={f:0,r:0},v=!1;function E(){document.body.classList.contains("touch")||(document.body.classList.add("touch"),v=!0,i.setAttribute("aria-label","Drag to look around. Use the stick to move."))}let M=R=>{R.pointerId===f.dragId&&(f.drag=!1,document.body.classList.remove("dragging"))};n.addEventListener("pointerdown",R=>{if(!(h()||!f.on||R.button>1)&&(R.pointerType==="touch"&&E(),!f.drag)){f.drag=!0,f.dragId=R.pointerId,f.lastX=R.clientX,f.lastY=R.clientY,document.body.classList.add("dragging");try{n.setPointerCapture(R.pointerId)}catch{}}}),addEventListener("pointermove",R=>{if(h()||!f.on||!f.drag||R.pointerId!==f.dragId)return;let A=R.pointerType==="touch"?.003:.0016,L=C=>Math.max(-150,Math.min(150,C));f.lookX-=L(R.clientX-f.lastX)*A,f.lookY-=L(R.clientY-f.lastY)*A,f.lastX=R.clientX,f.lastY=R.clientY}),addEventListener("pointerup",M),addEventListener("pointercancel",M),n.addEventListener("lostpointercapture",M),n.addEventListener("contextmenu",R=>{R.preventDefault(),f.drag&&M({pointerId:f.dragId})});let y=r.querySelector(".knob"),g={id:-1,cx:0,cy:0,R:40};function S(R){let A=R.clientX-g.cx,L=R.clientY-g.cy,C=Math.hypot(A,L),N=Math.min(C/g.R,1),V=C>0?A/C:0,U=C>0?L/C:0,Q=N<.12?0:(N-.12)/.88;x.r=V*Q,x.f=-U*Q,y.style.transform=`translate(${(V*N*g.R).toFixed(1)}px, ${(U*N*g.R).toFixed(1)}px)`}function w(R){R&&R.pointerId!==g.id||(g.id=-1,x.f=x.r=0,r.classList.remove("live"),y.style.transform="")}r.addEventListener("pointerdown",R=>{if(h()||g.id>=0)return;E();let A=r.getBoundingClientRect();g.cx=A.left+A.width/2,g.cy=A.top+A.height/2,g.id=R.pointerId,r.classList.add("live");try{r.setPointerCapture(R.pointerId)}catch{}S(R),R.preventDefault()}),r.addEventListener("pointermove",R=>{R.pointerId===g.id&&S(R)}),r.addEventListener("pointerup",w),r.addEventListener("pointercancel",w),r.addEventListener("lostpointercapture",w),c&&E();function _(R){if(h())return;let L=R>0&&Math.abs(f.lookX)+Math.abs(f.lookY)<1e-7&&!H()?1:1-Math.exp(-R*14),C=f.lookX*L,N=f.lookY*L;f.lookX-=C,f.lookY-=N,f.yaw+=C,f.pitch=Ro.clamp(f.pitch+N,-1.25,1.25);let V=f.yaw,U=f.pitch,Q=Math.cos(U);f.push.f=(b.w?1:0)-(b.s?1:0)+x.f,f.push.r=(b.d?1:0)-(b.a?1:0)+x.r;let X=f.ground,J=X&&X.update(e.position,R),re=!!(J&&J.walk),ae=re?T.set(-Math.sin(V),0,-Math.cos(V)):T.set(-Math.sin(V)*Q,Math.sin(U),-Math.cos(V)*Q),ne=B.set(Math.cos(V),0,-Math.sin(V)),Z=W.set(0,0,0);b.w&&Z.add(ae),b.s&&Z.sub(ae),b.d&&Z.add(ne),b.a&&Z.sub(ne),(x.f||x.r)&&Z.addScaledVector(ae,x.f).addScaledVector(ne,x.r);let oe=Z.lengthSq()>0,se=p?p(e.position.x,e.position.z):0,ee=se>.15?1-Math.min(1,Math.max(0,(e.position.y-se-6)/14)):0,te=J?J.speed:18,G=te+(Math.min(te,9)-te)*ee;if(oe){let P=Z.length();Z.multiplyScalar(G*Math.min(P,1)/P)}let F=oe?4:6;if(oe&&(d+=R,d>=.65&&i.classList.add("used")),f.vel.lerp(Z,1-Math.exp(-R*F)),!oe&&f.vel.lengthSq()<1e-4&&f.vel.set(0,0,0),e.position.addScaledVector(f.vel,R),re)X.constrain(e.position,f.vel,R);else{e.position.y<1.2&&(e.position.y=1.2,f.vel.y<0&&(f.vel.y=0));let P=e.position.x-14.5,q=e.position.z,j=Math.hypot(P,q);j>300&&(e.position.x=14.5+P*300/j,e.position.z=q*300/j)}f.roll=0,e.rotation.set(U,V,0,"YXZ"),X?.guiding||a(f.vel,re),t.target.copy(e.position).addScaledVector(ae,60)}let l=new Set(["w","a","s","d"]);function z(R){return R instanceof Element&&!!R.closest('input, select, textarea, [contenteditable="true"]')}addEventListener("keydown",R=>{if(h()||R.repeat||R.isComposing||R.metaKey||R.ctrlKey||R.altKey||z(R.target))return;let A=R.key.toLowerCase();if(A==="h"){f.ground?.guiding||m();return}l.has(A)&&(b[A]=!0,i.querySelector(`[data-key="${A}"]`).classList.add("held"),R.preventDefault())}),addEventListener("keyup",R=>{let A=R.key.toLowerCase();l.has(A)&&(b[A]=!1,i.querySelector(`[data-key="${A}"]`).classList.remove("held"))});let b={w:!1,a:!1,s:!1,d:!1};function k(){for(let R in b)b[R]=!1;i.querySelectorAll(".held").forEach(R=>R.classList.remove("held")),f.drag=!1,document.body.classList.remove("dragging"),f.lookX=f.lookY=0,f.vel.set(0,0,0),w()}addEventListener("blur",k),addEventListener("focusin",R=>{z(R.target)&&k()}),addEventListener("visibilitychange",()=>{document.hidden&&k()});let T=new $,B=new $,W=new $;function D(R){if(h()||!(b.w||b.a||b.s||b.d)||(e.getWorldDirection(T),T.y=0,T.lengthSq()<1e-6))return;T.normalize(),B.set(-T.z,0,T.x);let A=Math.max(t.getDistance(),8)*.2*R;W.set(0,0,0),b.w&&W.addScaledVector(T,A),b.s&&W.addScaledVector(T,-A),b.d&&W.addScaledVector(B,A),b.a&&W.addScaledVector(B,-A),e.position.add(W),t.target.add(W);let L=t.target.x-14.5,C=t.target.z,N=Math.hypot(L,C);if(N>260){let V=260/N,U=new $(L*(V-1),0,C*(V-1));t.target.add(U),e.position.add(U)}}function H(){return b.w||b.a||b.s||b.d||!!(x.f||x.r)||f.drag||f.vel.lengthSq()>1e-4||Math.abs(f.lookX)+Math.abs(f.lookY)>1e-4}return{FLY:f,MOVE:x,KEYS:b,syncFromCamera:u,fly:_,walk:D,releaseMovement:k,enableTouch:E,active:H,get touchActive(){return v}}}function lh({renderer:e,q:t,touchFirst:n,dev:o,knobs:r,mirrorTarget:a,onDprChange:s,light:c=!1,hooks:m={}}){let p=n||t.get("tier")==="phone"||c;p&&(r.shadow=2048),o&&t.get("shadow")&&(r.shadow=+t.get("shadow"));let h=D=>Math.min(D,c?1:p?1.5:2),i=h(devicePixelRatio),d=()=>t.get("dpr")?Math.max(.5,Math.min(+t.get("dpr")||i,i)):i,f=d(),u=p?2e6:42e5,x=D=>{let H=innerWidth*innerHeight*D*D;return H>u?D*Math.sqrt(u/H):D},v={on:!t.has("capture")&&t.get("tier")!=="full"&&!t.get("dpr"),readyAt:0,t0:performance.now(),dts:[],span:0,period:1/0,late:0,calm:0,lastDown:0,lastStepUp:0,step:0,applied:[],undo:[],ups:[],ladder:p?[{dpr:1.25},{dpr:1},{kuwHalf:!0},{shadow:1024},{shadowHold:!0}]:[{dpr:1.5},{dpr:1.25},{mirror:256},{shadow:2048},{shadow:1024},{mirrorHalf:!0},{samples:0},{bladeNear:.5},{dpr:1}]},E=1/0;function M(){e.setDrawingBufferSize(innerWidth,innerHeight,x(f)),s()}function y(D){f=D,M()}let g,S=!1;function w(){clearTimeout(g),S=!1,g=setTimeout(()=>{S=innerWidth>0&&innerHeight>0},100)}function _(){return S?(S=!1,M(),!0):!1}function l(){typeof matchMedia=="function"&&matchMedia(`(resolution: ${devicePixelRatio}dppx)`).addEventListener("change",()=>{i=h(devicePixelRatio),f=Math.min(d(),E),w(),l()},{once:!0})}l();function z(D){let H=[];if(D.dpr!==void 0){if(D.dpr>=f)return null;let R=E;E=D.dpr,y(Math.min(f,E)),H.push(()=>{E=R,y(Math.min(d(),E))})}if(D.mirror){let R=a();if(!R)return null;let A=R.width;R.setSize(D.mirror,D.mirror),H.push(()=>R.setSize(A,A))}if(D.shadow){let R=r.shadow;r.shadow=Math.min(r.shadow||4096,D.shadow),H.push(()=>{r.shadow=R})}if(D.mirrorHalf){let R=r.mirrorHalf;r.mirrorHalf=!0,H.push(()=>{r.mirrorHalf=R})}if(D.shadowHold){let R=r.shadowHold;r.shadowHold=!0,H.push(()=>{r.shadowHold=R})}if(D.kuwHalf&&m.kuwHalf){let R=m.kuwHalf(!0);H.push(()=>m.kuwHalf(R))}if(D.samples!==void 0&&m.samples){let R=m.samples(D.samples);H.push(()=>m.samples(R))}if(D.bladeNear!==void 0&&m.bladeNear){let R=m.bladeNear(D.bladeNear);H.push(()=>m.bladeNear(R))}return v.applied.push(D),console.info("tier: "+JSON.stringify(D)+" (late frames)"),()=>{for(let R of H)R();v.applied.splice(v.applied.lastIndexOf(D),1),console.info("tier: back from "+JSON.stringify(D))}}let b=2e3,k=1e4;function T(D){return D.sort((H,R)=>H-R),D[Math.floor(D.length*.1)]}if(v.on&&typeof requestAnimationFrame=="function"){let D=[],H=0,R=performance.now(),A=L=>{let C=L-R;R=L,C>0&&C<200&&(D.push(C),H+=C),H>=b&&D.length>=30&&(v.period=Math.min(v.period,T(D)),D.length=0,H=0),!v.readyAt&&performance.now()-v.t0<6e4&&requestAnimationFrame(A)};requestAnimationFrame(L=>{R=L,requestAnimationFrame(A)})}function B(D,H,R=20){if(D>=200||(v.dts.push(D),v.span+=D,v.span<b||v.dts.length<30))return;let A=v.dts;v.dts=[],v.span=0,v.period=Math.min(v.period,T(A));let L=Math.max(1.5*v.period,R),C=0;for(let V of A)V>L&&C++;if(v.late=C/A.length,v.late>.2){if(v.calm=0,H-v.lastDown<4e3&&v.lastStepUp<v.lastDown)return;for(;v.step<v.ladder.length;){let V=v.step++,U=z(v.ladder[V]);if(U){v.undo.push({i:V,undo:U}),v.lastDown=H;break}}return}v.calm=v.late<.02?v.calm+b:0;let N=v.undo[v.undo.length-1];v.calm<k||!N||(v.ups[N.i]||0)>=2||(v.undo.pop(),N.undo(),v.step=N.i,v.ups[N.i]=(v.ups[N.i]||0)+1,v.calm=0,v.lastStepUp=H)}return{memory:p,light:c,TIER:v,get dpr(){return f},fitDpr:x,applyDpr:y,tierApply:z,tierStep:B,wholeLadder:()=>{for(let D of v.ladder)z(D);v.step=v.ladder.length},requestResize:w,resizeForFrame:_,get resizePending(){return S}}}function $l(e,t){let n=e.capabilities.getMaxAnisotropy();e.capabilities.getMaxAnisotropy=()=>Math.min(t,n)}function fh(e){let n=new Uint8Array(131072),o=30263;function r(i,d){let f=new Float32Array(i*d);for(let u=0;u<f.length;u++)o=Math.imul(o,1664525)+1013904223>>>0,f[u]=o/4294967296-.5;return(u,x)=>{let v=u*i/256,E=x*d/256,M=Math.floor(v),y=Math.floor(E),g=v-M,S=E-y,w=_=>f[_*i+M]*(1-g)+f[_*i+(M+1)%i]*g;return w(y)*(1-S)+w((y+1)%d)*S}}let a=r(256,256),s=r(108,132),c=r(36,95),m=r(21,18),p=i=>Math.min(255,Math.max(0,Math.round(127.5+255*i)));for(let i=0;i<256;i++)for(let d=0;d<256;d++){let f=2*(i*256+d),u=c(d,i);n[f]=p(.54*a(d,i)+.67*s(d,i)+.38*u),n[f+1]=p(1.08*m(d,i)+.46*u)}let h=new e.DataTexture(n,256,256,e.RGFormat);return h.wrapS=h.wrapT=e.RepeatWrapping,h.minFilter=h.magFilter=e.LinearFilter,h.needsUpdate=!0,h}var jl=8,Kl=12,i4=2;function c4(e,t,n=0,o=0,r=t){return e?Math.min(t,Math.ceil(t*(1-e/Kl))+1+Math.ceil((n*1.3+o/4)*r)):t}var Xl=(e,t=0)=>e+i4+2+t;function uh(e,t){let n=!!e.createQuery,o=e.ANY_SAMPLES_PASSED,r=new pt({name:"skyline",depthTest:!1,depthWrite:!1,colorWrite:!1,uniforms:t,vertexShader:"void main(){ gl_Position = vec4(position.xy, 0.0, 1.0); }",fragmentShader:`precision highp float; uniform sampler2D tDepth; uniform float uNear, uFar;
      void main(){ float dz = texelFetch(tDepth, ivec2(gl_FragCoord.xy), 0).r; if (uNear*uFar/(uFar-dz*(uFar-uNear)) >= 2100.) discard; gl_FragColor = vec4(1.0); }`}),a=new En,s=[],c=new ze,m=new ze,p=new $,h=new $,i=new Tt,d=new Tt,f=new $,u=0,x=0,v=!1,E=!1,M=new ze,y=new ze;for(let g=0;n&&g<jl;g++){let S=new _e(new qo(2,2/Kl).translate(0,1-(2*g+1)/Kl,0),r);S.frustumCulled=!1,S.renderOrder=g,S.onBeforeRender=()=>{e.beginQuery(o,s[g]||=e.createQuery())},S.onAfterRender=()=>e.endQuery(o),a.add(S)}return{scene:a,get clear(){return u},line(g,S){if(!n)return S;if(v&&e.getQueryParameter(s[jl-1],e.QUERY_RESULT_AVAILABLE)){for(v=!1,u=0;!E&&u<jl&&!e.getQueryParameter(s[u],e.QUERY_RESULT);)u++;c.copy(M),m.copy(y),x=u?4:20}if(!u)return S;c.decompose(p,i,f),g.matrixWorld.decompose(h,d,f);let w=i.angleTo(d),_=p.distanceTo(h),l=.5*S*Math.abs(g.projectionMatrix.elements[5]);return w>.2||_>2||!m.equals(g.projectionMatrix)?(u=0,E=v,x=Math.min(x,4),S):c4(u,S,w,_,l)},ask(g){return!n||v||e.isContextLost()||x-- >0?!1:(v=!0,E=!1,M.copy(g.matrixWorld),y.copy(g.projectionMatrix),!0)}}}function dh({renderer:e,samples:t,halfKuwahara:n=!1}){let o=new Qr(2,2,{minFilter:nn,magFilter:nn,colorSpace:rn,samples:t});o.depthTexture=new fi(2,2),o.depthTexture.type=Vf;let r=new En,a=new Jf(-1,1,1,-1,0,1),s=new pt({defines:{FAST:1,CEL:0},uniforms:{tPaper:{value:fh(Ae)},tDiffuse:{value:o.texture},tDepth:{value:o.depthTexture},tBox:{value:null},uRes:{value:new ke(2,2)},uRadius:{value:4},uGrain:{value:.04},uMix:{value:.12},uEdge:{value:.35},uSat:{value:1.1},uCel:{value:0},uSepia:{value:.1},uTime:{value:0},uNear:{value:.5},uFar:{value:6e3}},vertexShader:`varying vec2 vUv;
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
      }`});r.add(new _e(new qo(2,2),s));let c=new pt({defines:{FAST:0,CEL:0},uniforms:s.uniforms,vertexShader:s.vertexShader,fragmentShader:s.fragmentShader}),m=new En;m.add(new _e(new qo(2,2),c));let p=uh(e.getContext(),{tDepth:s.uniforms.tDepth,uNear:s.uniforms.uNear,uFar:s.uniforms.uFar}),h=0;function i(C,N,V){let U=e.autoClear;C.scissorTest=!1,e.setRenderTarget(C),e.clear(),C.scissor.set(0,0,C.width,Math.min(V,C.height)),C.scissorTest=!0,e.setRenderTarget(C),e.autoClear=!1,e.render(N,a),e.autoClear=U,C.scissorTest=!1}let d=n,f,u;function x(){let C=d?nn:Yr,N={type:Zn,minFilter:C,magFilter:C,depthBuffer:!1,generateMipmaps:!1};f?.dispose(),u?.dispose(),f=new Qr(2,2,{...N,minFilter:Yr,magFilter:Yr}),u=new Qr(2,2,N)}x();let v=new pt({glslVersion:lc,uniforms:{tA:{value:null},uStep:{value:new ke}},vertexShader:`varying vec2 vUv;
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
      }`}),E=new pt({glslVersion:lc,uniforms:{tA:{value:null},uStep:{value:new ke}},vertexShader:v.vertexShader,fragmentShader:`precision highp float;
      varying vec2 vUv;
      uniform sampler2D tA; uniform vec2 uStep;
      layout(location = 0) out vec4 oBox;
      void main(){
        vec4 row[5], sum = vec4(0.);
        for (int i = 0; i < 5; i++){ row[i] = texture2D(tA, vUv + float(i - 2) * uStep); sum += row[i]; }
        vec3 mean = sum.rgb * .2; float a = sum.a;
        for (int i = 0; i < 5; i++){ vec3 d = row[i].rgb - mean; a += dot(d, d); }
        oBox = vec4(mean, a * .2);
      }`}),M=new En,y=new En;M.add(new _e(new qo(2,2),v)),y.add(new _e(new qo(2,2),E));let g=(()=>{let C=e.getContext();return!!(C.getExtension("EXT_color_buffer_float")||C.getExtension("EXT_color_buffer_half_float"))})();g||console.warn("post: no float colour buffers - Kuwahara keeps the 100-tap loop");function S(){let C=e.getPixelRatio(),N=Math.floor(innerWidth*C),V=Math.floor(innerHeight*C);o.setSize(N,V);let U=d?.5:1;f.setSize(Math.ceil(N*U),Math.ceil(V*U)),u.setSize(f.width,f.height),s.uniforms.tDepth.value=o.depthTexture,s.uniforms.uRes.value.set(N,V)}S();let w=null,_=C=>{w=C},l=null,z=C=>{l=C},b=[],k=C=>{b.push(C)};function T(C,N,V){B(C,N,V),l?.(o,N);for(let U of b)U(o,N)}function B(C,N,V){s.uniforms.uNear.value=N.near,s.uniforms.uFar.value=N.far,e.setRenderTarget(o),e.render(C,N);let U=w?w(o,N):o.texture;s.uniforms.tDiffuse.value=U;let Q=g&&!V.kuwLoop&&s.uniforms.uRadius.value===4&&s.uniforms.uMix.value>.001,X=s.uniforms.uCel.value>.001?1:0,J=Q&&!d&&!X&&V.skyline!==!1,re=J?p.line(N,o.height):o.height,ae=h===2?re:o.height,ne=ae<o.height;if(T.line=ae/o.height,Q){let te=v.uniforms;te.tA.value=U,te.uStep.value.set(1/o.width,0),ne?i(f,M,Xl(ae,3)):(e.setRenderTarget(f),e.render(M,a)),E.uniforms.tA.value=f.texture,E.uniforms.uStep.value.set(0,1/f.height),ne?i(u,y,Xl(ae)):(e.setRenderTarget(u),e.render(y,a)),s.uniforms.tBox.value=u.texture}let Z=s.defines;(Z.FAST!==+Q||Z.CEL!==X)&&(Z.FAST=+Q,Z.CEL=X,s.needsUpdate=!0),e.setRenderTarget(null),re<o.height&&!h&&(h=1,e.compileAsync(m,a).then(()=>{h=2},()=>{}));let oe=J&&p.ask(N);if(!ne&&!oe)return e.render(r,a);let se=e.autoClear,ee=e.getPixelRatio();e.clear(),e.autoClear=!1,oe&&e.render(p.scene,a),ne&&(e.setScissorTest(!0),e.setScissor(0,0,o.width,(ae+.5)/ee)),e.render(r,a),ne&&(e.setScissor(0,(ae+.5)/ee,o.width,o.height),e.render(m,a),e.setScissorTest(!1)),e.autoClear=se}async function W(C,N,V=null,U=[]){let Q=e.getRenderTarget(),X=C.fog;try{e.setRenderTarget(o);let J=V?e.compileAsync(D(V),N,C):e.compileAsync(C,N),re=null;try{C.fog=null,re=U.length&&e.compileAsync(D(U),N,C)}finally{C.fog=X}let ae=g&&Promise.all([M,y].map(Z=>e.compileAsync(Z,a)));e.setRenderTarget(null),s.defines.FAST=+g;let ne=e.compileAsync(r,a);await Promise.all([J,re,ae,ne])}finally{e.setRenderTarget(Q)}}let D=C=>({traverse:N=>C.forEach(N),traverseVisible(){}});function H(C,N,V){let U=e.getRenderTarget();try{e.setRenderTarget(o),e.compile(D([C]),V,N)}finally{e.setRenderTarget(U)}}function R(C){o.samples!==C&&(o.samples=C,o.dispose())}function A(C){d!==!!C&&(d=!!C,x(),S())}return{material:s,skyline:p,resize:S,render:T,setDay:_,setOver:z,addOver:k,prepare:W,prepareOne:H,targets:()=>[{name:"painterly "+o.samples+"x",w:o.width,h:o.height,bpp:8*(o.samples+1)},{name:"kuwahara",w:f.width,h:f.height,bpp:16}],setSamples:R,setKuwaharaHalf:A,get kuwaharaHalf(){return d},get samples(){return o.samples},get target(){return o}}}function C0(e,t,n){let o=Math.max(0,Math.min(1,(n-e)/(t-e)));return o*o*(3-2*o)}function mh(e,t){let n=e?.uniforms?.uGroundBox?.value;if(!n)return 0;let o=Math.max(n.x-t.x,0,t.x-n.x-n.z),r=Math.max(n.y-t.z,0,t.z-n.y-n.w),a=Math.hypot(o,r);return a<=8?1:1-C0(8,32,a)*(1-C0(.06,.16,(t.y-.02)/a))}function ph(e,t,n,o){let r=e?.tex?.image,a=e?.uniforms?.uGroundBox?.value;if(!r?.data||!a||t.y>10||t.y<.5)return n;let{width:s,height:c,data:m}=r,p=(t.x-a.x)*s/a.z-1,h=(t.z-a.y)*c/a.w-1;if(!(p>=-.5&&h>=-.5&&p<s-1&&h<c-1))return n;let i=Math.max(0,p),d=Math.max(0,h),f=Math.floor(i),u=Math.floor(d),x=i-f,v=d-u,E=4*(f+u*s)+3,M=E+4*s,y=m[E]+(m[E+4]-m[E])*x,g=m[M]+(m[M+4]-m[M])*x,S=8-(y+(g-y)*v)*(16/255),w=C0(2.9,6.3,S)*(1-C0(5.5,10,t.y));return n+(Math.min(o?.085:.13,n)-n)*w}var Cs=class e extends _e{constructor(t,n={}){super(t),this.isReflector=!0,this.type="Reflector",this.camera=new li;let o=this,r=n.color!==void 0?new Ie(n.color):new Ie(8355711),a=n.textureWidth||512,s=n.textureHeight||512,c=n.clipBias||0,m=n.shader||e.ReflectorShader,p=n.multisample!==void 0?n.multisample:4,h=new Qf,i=new $,d=new $,f=new $,u=new ze,x=new $(0,0,-1),v=new yt,E=new $,M=new $,y=new yt,g=new ze,S=new ze,w=this.camera,_=new Qr(a,s,{samples:p,type:Zn}),l=new ze;this.projectionInverse=l,n.soft&&(_.texture.generateMipmaps=!0,_.texture.minFilter=ai,_.depthTexture=new fi(a,s));let z=new pt({name:m.name!==void 0?m.name:"unspecified",uniforms:Zf.clone(m.uniforms),fragmentShader:m.fragmentShader,vertexShader:m.vertexShader});z.uniforms.tDiffuse.value=_.texture,z.uniforms.color.value=r,z.uniforms.textureMatrix.value=g,this.material=z,this.onBeforeRender=function(b,k,T){if(o.holdAll&&!o.holdDirection||(d.setFromMatrixPosition(o.matrixWorld),f.setFromMatrixPosition(T.matrixWorld),u.extractRotation(o.matrixWorld),i.set(0,0,1),i.applyMatrix4(u),E.subVectors(d,f),E.dot(i)>0))return;if(E.reflect(i).negate(),E.add(d),u.extractRotation(T.matrixWorld),x.set(0,0,-1),x.applyMatrix4(u),x.add(f),M.subVectors(d,x),M.reflect(i).negate(),M.add(d),w.position.copy(E),o.holdAll){w.updateMatrixWorld(),g.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),g.multiply(S),g.multiply(w.matrixWorldInverse),g.multiply(o.matrixWorld);return}if(w.up.set(0,1,0),w.up.applyMatrix4(u),w.up.reflect(i),w.lookAt(M),w.far=T.far,w.updateMatrixWorld(),w.projectionMatrix.copy(T.projectionMatrix),w.projectionMatrix.elements[8]*=-1,o.margin>1){let A=w.projectionMatrix.elements,L=o.margin;A[0]/=L,A[5]/=L,A[8]/=L,A[9]/=L}{let A=w.projectionMatrix.elements,L=A[14]/(A[10]-1),C=6e4;A[10]=-(C+L)/(C-L),A[14]=-2*C*L/(C-L)}S.copy(w.projectionMatrix),g.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),g.multiply(w.projectionMatrix),g.multiply(w.matrixWorldInverse),g.multiply(o.matrixWorld),h.setFromNormalAndCoplanarPoint(i,d),h.applyMatrix4(w.matrixWorldInverse),v.set(h.normal.x,h.normal.y,h.normal.z,h.constant);let B=w.projectionMatrix;if(y.x=(Math.sign(v.x)+B.elements[8])/B.elements[0],y.y=(Math.sign(v.y)+B.elements[9])/B.elements[5],y.z=-1,y.w=(1+B.elements[10])/B.elements[14],v.multiplyScalar(2/v.dot(y)),B.elements[2]=v.x,B.elements[6]=v.y,B.elements[10]=v.z+1-c,B.elements[14]=v.w,o.holdTexture)return;l.copy(B).invert(),o.visible=!1;let W=b.getRenderTarget(),D=b.xr.enabled,H=b.shadowMap.autoUpdate;b.xr.enabled=!1,b.shadowMap.autoUpdate=!1,b.setRenderTarget(_),b.state.buffers.depth.setMask(!0),b.autoClear===!1&&b.clear(),b.render(k,w),b.xr.enabled=D,b.shadowMap.autoUpdate=H,b.setRenderTarget(W);let R=T.viewport;R!==void 0&&b.state.viewport(R),o.visible=!0},this.getRenderTarget=function(){return _},this.dispose=function(){_.dispose(),o.material.dispose()}}};Cs.ReflectorShader={name:"ReflectorShader",uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null}},vertexShader:`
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

		}`};function hh(e){let t=null,n=!1,o=!1,r=!1,a=0,s=e.ANY_SAMPLES_PASSED_CONSERVATIVE;return{update(c){return c||(o=r=!1,a=0),t&&!n&&e.getQueryParameter(t,e.QUERY_RESULT_AVAILABLE)&&(r=o&&!e.getQueryParameter(t,e.QUERY_RESULT),e.deleteQuery(t),t=null),r},begin(c){t||c<a||!e.createQuery||e.isContextLost()||(t=e.createQuery(),t&&(o=n=!0,e.beginQuery(s,t),a=c+(r?75:240)))},end(){n&&(e.endQuery(s),n=!1)}}}function vh(e,t,n,o,r=!1){return e&&n>=0&&n<(t?330:r?125:o?63:32)}var ho={every:8,at:[-15.4,-11.9],out:[-.765,-.644],near:7.2,wider:.28,comes:7,goes:2.6,up:.0085,down:.0035},{floor:l4,min:Yl,max:Zl,sin:f4}=Math,Hs=(e,t,n)=>(n=Yl(1,Zl(0,(n-e)/(t-e))),n*n*(3-2*n)),u4=e=>.8+.2*f4(e*2.399),d4=.32,xh=.3;function m4(e){let t=e/ho.every-d4,n=l4(t),o=t-n,r=u4(n);return{rise:(ho.up*r+ho.down)*Hs(0,xh,o)*(1-Hs(xh,1,o))-ho.down*1,shine:r*Hs(.03,.22,o)*(1-Hs(.34,.86,o))}}function gh(e){let t=0,n=null;return{want:0,get strength(){return t},tick(o){let r=n===null?0:Yl(.1,Zl(0,o-n));if(n=o,t=this.want?Yl(1,t+r/ho.comes):Zl(0,t-r/ho.goes),!t)return e.x&&e.set(0,0,0,0),0;let a=Hs(0,1,t),{rise:s,shine:c}=m4(o);return e.set(a,o/ho.every,c,0),a*s}}}var Fr=e=>{let t=String(e);return t.includes(".")?t:t+"."},yh=`uniform vec4 uSwell;

      vec3 swellAt(vec2 w,float coast,float px){
        vec2 q=w-vec2(${ho.at.map(Fr)}), o=vec2(${ho.out.map(Fr)}); float off=dot(q,o), along=dot(q,vec2(-o.y,o.x));
        off+=(2.6*sin(along*.041+.9)+1.1*sin(along*.113+1.7+uTime*.03))*smoothstep(4.,40.,off); off=max(mix(coast,off,smoothstep(2.,7.6,coast)),0.);
        float beat=uSwell.y+log(1.+off*${Fr(ho.wider)}/${Fr(ho.near)})/${Fr(ho.wider)}, id=floor(beat), f=fract(beat), wide=${Fr(ho.near)}+${Fr(ho.wider)}*off;
        float k=uSwell.x*(.80+.20*sin(id*2.399))*(.62+.76*vnoise(vec2(along/(wide*2.6)+id*5.3,id*3.1)))*smoothstep(5.,16.,wide/px)*(1.-smoothstep(260.,620.,off));
        float soft=.034+1.5*px/wide, brow=smoothstep(.49-soft,.49+soft,f+.030*(vnoise(vec2(along/(wide*.30)+id*3.7,2.+uTime*.06))-.5)), light=brow*(.30+.70*(1.-smoothstep(.49,.60,f)))*(1.-smoothstep(.52,.97,f)), dash=vnoise(vec2(along/(wide*.85)-uTime*.05+id*9.7,f*5.+id*2.3));
        return vec3(k*sin(6.2831853*f),k*light*(.45+.85*smoothstep(.30,.74,dash)),k*smoothstep(.12,.46,f)*(1.-brow));
      }
`;function wh({renderer:e,camera:t,scene:n,memoryTier:o,time:r,shadow:a,boatWaterline:s,sun:c,dev:m=[],ground:p=null,mirror:{MIRROR:h,MIRROR_KEEP:i,LOD:d,knobs:f,applyBladeLod:u,skip:x=[],leaf:v=null,holdFrame:E=null,lods:M=null}}){let y=new Cs(new mi(2620,72),{clipBias:0,textureWidth:512,textureHeight:512,color:16777215,soft:!0,multisample:o&&!(typeof location<"u"&&/[?&]mmsaa=4/.test(location.search))?0:4});y.margin=o?1.12:1;{let R=e.getContext();!R.getExtension("EXT_color_buffer_float")&&!R.getExtension("EXT_color_buffer_half_float")&&(y.getRenderTarget().texture.type=si)}y.rotation.x=-Math.PI/2,y.position.set(14.5,.02,0);let g=y.material;g.uniforms.uSwell={value:new yt};let S=y.userData.swell=gh(g.uniforms.uSwell.value);g.uniforms.uTime=r,g.uniforms.uAway={value:0},Object.assign(g.uniforms,{uShMatrix:a.matrix,uShMap:a.map,uShSize:a.size,uShOn:a.on,uShLite:a.lite}),g.uniforms.uBoatPointCount={value:0},g.uniforms.uBoatPlanes={value:Array.from({length:32},()=>new $)},g.uniforms.uBoatCenter={value:new ke},s.then(R=>{p4(R).forEach((A,L)=>g.uniforms.uBoatPlanes.value[L].set(...A)),g.uniforms.uBoatCenter.value.set(...R.center),g.uniforms.uBoatPointCount.value=R.polygon.length}).catch(R=>console.error(R));let w=y.getRenderTarget();y.userData.mirror={width:512,setSize(R){this.width=R,this.shape()},shape(){let R=o?Math.sqrt(Ro.clamp(t.aspect,.4,2.5)):1,A=4*Math.round(this.width*R/4),L=4*Math.round(this.width/R/4);(A!==w.width||L!==w.height)&&w.setSize(A,L)}};let _=hh(e.getContext()),l=-1/0;Object.assign(g.uniforms,{tMirrorDepth:{value:w.depthTexture},uMirrorProjInv:{value:y.projectionInverse},uMirrorRad:{value:new ke(1,1)},uMirrorSize:{value:new ke(w.width,w.height)},uSoft:{value:new ke(.008,1)}}),g.uniforms.uSun=c;let z=Array.from({length:6},()=>new yt(0,0,0,0));g.uniforms.uRip={value:z},g.uniforms.uGlitter={value:new yt(.1,1.05,.14,.78)},Object.assign(g.uniforms,{uBoatAxis:nt.axis,uBoatHeave:nt.heave,uBoatRoll:nt.roll,uBoatPitch:nt.pitch}),g.uniforms.uCamF={value:new ke(0,-1)},g.uniforms.uVfov={value:Ro.degToRad(t.fov)},g.uniforms.uCamPitch={value:0},p&&Object.assign(g.uniforms,p.uniforms,{uBedTile:oa.bed}),o&&(g.defines=Object.assign(g.defines||{},{CHEAP_WATER:""}));for(let R of m)g.defines=Object.assign(g.defines||{},{["WDEV_"+R.toUpperCase()]:""});y.updateMatrixWorld(!0),g.uniforms.uSeaWorldInverse={value:y.matrixWorld.clone().invert()},g.polygonOffset=!1,p&&(g.blending=Of,g.blendSrcAlpha=qf,g.blendDstAlpha=If),g.vertexShader=`
    uniform mat4 uShMatrix; varying vec4 vShCoord;
    varying vec4 vWaterShadow;
    ${p?"uniform vec4 uGroundBox; uniform vec2 uShSize;":""}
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
      ${p?`



      vec2 halfGrid=.5*uGroundBox.zw, mid=uGroundBox.xy+halfGrid;
      vec2 centre=(uShMatrix*vec4(mid.x,15.,mid.y,1.)).xy;
      vec2 radius=abs(uShMatrix[0].xy)*halfGrid.x+abs(uShMatrix[2].xy)*halfGrid.y+abs(uShMatrix[1].xy)*17.;
      radius+=vec2(1.52/${(2*So.half).toFixed(1)})+1.1/max(vec2(1.),uShSize);
      vWaterShadow=vec4(max(vec2(0.),centre-radius),min(vec2(1.),centre+radius));`:"vWaterShadow=vec4(0.,0.,1.,1.);"}
      gl_Position = projectionMatrix * viewMatrix * wp;
    }`,g.fragmentShader=`
    ${co}
    ${p?`#define WATER_GROUND
`+zn+x1:""}
    ${fd}
    ${A1}
    uniform sampler2D tDiffuse;
    uniform sampler2D tMirrorDepth;
    uniform mat4 uShMatrix;
    ${hs}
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
    ${yh}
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
          const float BOX = ${(2*So.half).toFixed(1)};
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
    }`;{let R=y.onBeforeRender,A=new jt,L=new ze,C=[];y.drawMirror=function(...V){if(f.noMirror)return;let U=f.mirrorHoldMode!=="texture";y.holdAll=k&&U,y.holdDirection=f.mirrorHoldMode==="direction",y.holdTexture=k&&!U,k||y.userData.mirror.shape();let Q=()=>{R.apply(this,V);let ae=y.camera.projectionMatrix.elements;g.uniforms.uMirrorRad.value.set(ae[0]/2,ae[5]/2),g.uniforms.uMirrorSize.value.set(w.width,w.height)};if(k){(!y.holdAll||y.holdDirection)&&Q();return}T.copy(t.matrixWorld),B.copy(t.projectionMatrix),l=performance.now(),M&&M.mirror(),h.value=1;let X=a.lite.value;X&&f.mirrorPlain!==!1&&(a.lite.value=2);let J=i.value;f.mirrorKeep===void 0&&(i.value=ph(p,t.position,J,o));let re=f.mirrorKeep===void 0?mh(p,t.position):0;u(t,i.value,d.value>=.5,f.lodRangeOff,!0,re),v&&v.mirror();for(let ae of x)C.push(ae.visible),ae.visible=!1;try{Q()}finally{h.value=0,a.lite.value=X,i.value=J;for(let ae=x.length-1;ae>=0;ae--)x[ae].visible=C.pop();v&&v.main(),M&&M.main(),u(t,1,d.value>=.5,f.lodRangeOff)}};let N=n.onAfterShadows;n.onAfterShadows=function(V,U,Q){N&&N.apply(this,arguments),!(Q!==t||!y.visible)&&(L.multiplyMatrices(Q.projectionMatrix,Q.matrixWorldInverse),A.setFromProjectionMatrix(L),(!y.frustumCulled||A.intersectsObject(y))&&y.drawMirror(V,U,Q))},y.onBeforeRender=function(V,U,Q){Q===t&&_.begin(performance.now())},y.onAfterRender=function(V,U,Q){Q===t&&_.end()}}y.renderOrder=1,n.add(y);let b=new $,k=!1,T=new ze,B=new ze,W=()=>f.mirrorHold!==void 0&&f.mirrorHold!==null?!!f.mirrorHold:(f.mirrorHalf!==void 0?f.mirrorHalf:o)&&!f.mirrorEveryFrame&&!!(E?E():(D++&1)===1),D=0;function H(R,A,L=!1,C=null){let N=C?Math.hypot(R.position.x-C.x,R.position.z-C.z):1/0,V=L?0:Ro.smoothstep(N,3.2,6.4);A.value=y.position.y=.02+V*(k1(g.uniforms.uTime.value)-.02)+S.tick(g.uniforms.uTime.value),y.updateMatrixWorld(),g.uniforms.uSeaWorldInverse.value.copy(y.matrixWorld).invert(),R.updateWorldMatrix(!0,!1);let U=T.equals(R.matrixWorld)&&B.equals(R.projectionMatrix),Q=_.update(U),X=performance.now()-l;f.mirrorHold!=null||f.mirrorEveryFrame||f.mirrorHalf===!1?k=W()&&(f.mirrorHold!=null||U):k=vh(U,Q,X,o,W()),!(k&&f.mirrorHoldMode!=="texture")&&(R.getWorldDirection(b),y.material.uniforms.uCamPitch.value=Math.min(Math.max(-b.y,0),1),y.material.uniforms.uVfov.value=Ro.degToRad(R.fov),b.y=0,b.lengthSq()>1e-6&&(b.normalize(),y.material.uniforms.uCamF.value.set(b.x,b.z)))}return{mesh:y,updateCamera:H,ripples:z,swell:S}}function p4({polygon:e,center:t}){return e.map(([n,o],r)=>{let[a,s]=e[(r+1)%e.length],c=Math.hypot(a-n,s-o);if(!c)return[0,0,1];let m=(s-o)/c,p=(n-a)/c;return[m,p,m*(n-t[0])+p*(o-t[1])]})}var H0=.008333333333333333,Ql=e=>{let t=Math.sin(e*127.1+37.7)*43758.5453;return t-Math.floor(t)};function bh(e,t,n,o){return{d:[0,0],v:[0,0],a:[0,0],w:2*Math.PI*e,damping:t,drag:n,stiffening:o}}function Mh(){return{remainder:0,trunk:bh(.29,.38,.45,1.8),branches:Array.from({length:6},(e,t)=>bh(.53+.3*Ql(t),.3+.12*Ql(t+9),.95+.35*Ql(t+3),2.2))}}function Sh(e,t,n,o){let r=Math.hypot(...t),a=e.drag*r/(1+r*r/36),s=e.w*e.w*(1+e.stiffening*(e.d[0]**2+e.d[1]**2));for(let c=0;c<2;c++)e.a[c]=a*t[c]-s*e.d[c]-2*e.damping*e.w*e.v[c]-.24*(n?.[c]||0),e.v[c]+=e.a[c]*o,e.d[c]+=e.v[c]*o}function Eh(e,t,n,o){if(!(!Number.isFinite(t)||t<=0))for(e.remainder+=Math.min(t,.1);e.remainder+1e-10>=H0;)Sh(e.trunk,n,null,H0),e.branches.forEach((r,a)=>Sh(r,o[a],e.trunk.a,H0)),e.remainder-=H0}var Ws={centers:[[28.627,9.169,-3.422],[29.807,11.739,-3.172],[30.407,10.414,-3.072],[32.167,10.289,-3.572],[31.942,8.319,-2.247],[33.517,13.904,-2.997]],radii:[[2.115,1.411,1.964],[2.037,1.334,1.479],[1.698,1.601,3.128],[1.271,1.77,2.013],[2.313,.917,1.503],[1.833,1.882,1.164]],right:[1,0,0],depth:[0,0,1]};function _h({wind:e,collide:t}){let n={base:3,height:17,cx:24,cz:3,tmp:new ke,bbox:null,dynamics:Mh(),uTrunk:{value:new ke},uBranch:{value:Array.from({length:6},()=>new ke)},uBase:{value:3},uHeight:{value:17},uFlutter:{value:0},uCentre:{value:new ke},uWidth:{value:12},init(m){this.bbox?this.bbox.union(m):this.bbox=m.clone(),m=this.bbox,this.base=m.min.y,this.height=m.max.y-m.min.y,this.cx=(m.min.x+m.max.x)/2,this.cz=(m.min.z+m.max.z)/2,this.uBase.value=this.base,this.uHeight.value=this.height,this.uCentre.value.set(this.cx,this.cz),this.uWidth.value=Math.max(m.max.x-m.min.x,m.max.z-m.min.z),t.trunk&&(t.trunk.top=this.base+.55*this.height)},step(m){let p=e();p.at(this.cx,this.base+this.height*.78,this.cz,this.tmp);let h=this.tmp.toArray();this.uFlutter.value=this.tmp.length();let i=Array.from({length:6},(d,f)=>{let u=f*2.39996323;return p.at(this.cx+Math.cos(u)*this.uWidth.value*.3,this.base+this.height*(.42+f*.095),this.cz+Math.sin(u)*this.uWidth.value*.3,this.tmp),this.tmp.toArray()});Eh(this.dynamics,m,h,i),this.uTrunk.value.fromArray(this.dynamics.trunk.d),this.uBranch.value.forEach((d,f)=>d.fromArray(this.dynamics.branches[f].d))}},o={centers:{value:Ws.centers.map(m=>new $(m[0],m[1],m[2]))},radii:{value:Ws.radii.map(m=>new $(...m))},right:{value:new $(...Ws.right)},depth:{value:new $(...Ws.depth)}},r=`#include <map_fragment>
    float leafChroma = max(diffuseColor.r,max(diffuseColor.g,diffuseColor.b))
                     - min(diffuseColor.r,min(diffuseColor.g,diffuseColor.b));
    diffuseColor.a *= smoothstep(.026,.050,leafChroma);



    float leafFoot = fwidth(vMapUv.x) * 1254.0;
    diffuseColor.a *= clamp(1.0 + 0.6 * log2(max(leafFoot, 1.0)), 1.0, 3.0);`;function a(m){if(m&&m.isCompressedTexture){m.userData.bled=!0;return}if(!m||!m.image||m.userData.bled)return;let p=performance.now(),h=m.image.width,i=m.image.height,d=document.createElement("canvas");d.width=h,d.height=i;let f=d.getContext("2d",{willReadFrequently:!0});f.drawImage(m.image,0,0);let u=f.getImageData(0,0,h,i),x=u.data,v=h*i,E=new Float32Array(v),M=0,y=0,g=0,S=0;for(let b=0;b<v;b++){let k=x[b*4],T=x[b*4+1],B=x[b*4+2],W=(Math.max(k,T,B)-Math.min(k,T,B))/255,D=Math.min(Math.max((W-.05)/.07,0),1),H=D*D*(3-2*D);E[b]=H,H>.95&&(M+=k,y+=T,g+=B,S++)}let w=M/Math.max(S,1),_=y/Math.max(S,1),l=g/Math.max(S,1),z=228;for(let b=0;b<v;b++){let k=E[b],T=b*4;if(k<.5)x[T]=w,x[T+1]=_,x[T+2]=l;else if(k<1)for(let B=0;B<3;B++)x[T+B]=Math.min(255,Math.max(0,(x[T+B]-(1-k)*z)/k));x[T+3]=Math.round(k*255)}f.putImageData(u,0,0),m.image=d,m.needsUpdate=!0,m.userData.bled=!0,console.info(`leaf atlas: ${S} leaf texels of ${v}, backdrop -> (${w|0},${_|0},${l|0}), ${(performance.now()-p).toFixed(0)} ms`)}return{Tree:n,TREE_VOLUME:o,LEAF_CUTOUT:r,BARK_DECL:`attribute float _girth; attribute vec3 _grain; varying float vGirth;
#define WOOD_REST (_girth > 0. ? _grain : position)
`,bleedLeafAtlas:a,BARK_GIRTH:`
 vGirth = _girth > 0. ? _girth : 1.;
`}}function zh({scene:e,oilSun:t,plasterLive:n,visibleSunOn:o,shadow:r,knobs:a}){let s=new Mn,c={base:new $(-.84,-.242,-.485).normalize(),light:null,t:.5};{let d=new f1("#ffedd2",.55);d.castShadow=!0,d.shadow.mapSize.set(4096,4096);let f=d.shadow.camera;f.left=-So.half,f.right=So.half,f.top=So.half,f.bottom=-So.half,f.near=So.near,f.far=So.far,d.shadow.bias=-8e-5,d.shadow.normalBias=.055;let u=new Jr;u.position.set(8,2,0),s.add(u),d.target=u,s.add(d),s.add(new l1("#f4f2e8","#aeb492",.45)),c.light=d,m(.5)}function m(d){c.t=d;let f=(d-.5)*Math.PI*.85,u=c.base.clone().applyAxisAngle(new $(0,1,0),f);t.value.copy(u).negate(),c.light.position.copy(u.multiplyScalar(-420)).add(c.light.target.position)}function p(d){n.value=d?1:0,o.value=d?1:0,d?e.add(s):e.remove(s)}function h(){if(!c.light)return;let d=a.shadow||4096;if(d!==c.light.shadow.mapSize.x){c.light.shadow.mapSize.set(d,d),c.light.shadow.map&&(c.light.shadow.map.dispose(),c.light.shadow.map=null);let f=4096/d;c.light.shadow.bias=-8e-5*f,c.light.shadow.normalBias=.055*f}}function i(){c.light&&(c.light.shadow.map&&(r.map.value=c.light.shadow.map.texture,r.matrix.value.copy(c.light.shadow.matrix),r.size.value.copy(c.light.shadow.mapSize)),r.on.value=s.parent===e&&c.light.shadow.map?r.strength??1:0)}return{SUN:c,sunRig:s,placeSun:m,setLiveLight:p,updateShadowMapSize:h,updateShadowUniforms:i}}var v4=18/36;function W0(e){return 2*Math.atan(v4/Math.min(Math.max(e,1),2.4))*180/Math.PI}console.assert(Math.abs(W0(2.4)-23.5366)<.001,"heroFov(2.4) must be the hero lens, 36 mm on 36 mm at 2.4:1");var kh=-.135;function x4(e){let t=Math.min(Math.max((e-2.4)/1.1555555555555554,0),1),n=Math.min(Math.max((e-1)/.6,0),1);return(kh+t*(-.2068-kh))*n}var g4=.122;function Th({canvas:e}){let t=new li(W0(innerWidth/innerHeight),innerWidth/innerHeight,1.5,6e3),n={shift:g4,hold:1};function o(){t.setViewOffset(innerWidth,innerHeight,x4(innerWidth/innerHeight)*innerWidth*n.hold,-n.shift*innerHeight*n.hold,innerWidth,innerHeight)}o();let r=new $(3,4.45,120),a=new $(8,4.45,0);t.position.copy(r);let s=null,c=null,m={target:a.clone(),update(){s?.update()},getDistance:()=>t.position.distanceTo(m.target)};e.style.touchAction="none";let p=()=>c||=import("./OrbitControls-AWVGPPT2.js").then(({OrbitControls:M})=>{let y=new M(t,e);y.target=m.target,y.enableDamping=!0,y.dampingFactor=.06,y.minDistance=6,y.maxDistance=320,y.maxPolarAngle=Math.PI*.495,y.enabled=!h.on,s=y}),h=null,i=()=>{};function d(M){h=M.FLY,i=()=>M.syncFromCamera()}function f(M,y,g,S,w,_){return t.position.set(M,y,g),t.lookAt(S,w,_),i(),{eye:t.position.toArray(),yaw:h.yaw,pitch:h.pitch}}function u(M){if(h.on=M==="fly",h.on)m.update(),i(),s&&(s.enabled=!1);else{let g=new $;t.getWorldDirection(g),m.target.copy(t.position).addScaledVector(g,60),t.rotation.z=0,t.fov=h.fov0,o(),s?(s.enabled=!0,s.update()):p().catch(S=>{c=null,console.error("the orbit camera did not load",S)})}let y=document.getElementById("c-cam");y&&y.value!==M&&(y.value=M)}function x(){s&&(s.enabled=!1),t.position.copy(r),m.target.copy(a),t.up.set(0,1,0),t.lookAt(a),t.rotation.z=0,t.aspect=innerWidth/innerHeight,t.fov=h.fov0=W0(t.aspect),o(),t.updateProjectionMatrix(),h.on=!0,i();let M=document.getElementById("c-cam");M&&(M.value="fly")}let v=1.33;function E(){x(),t.position.lerpVectors(a,r,v),m.target.copy(a)}return{camera:t,controls:m,heroFov:W0,HORIZON:n,applyHorizon:o,HERO_POS:r,HERO_TARGET:a,DEFAULT_PULLBACK:v,LOOKAT:f,setCamMode:u,restoreHero:x,restoreDefault:E,bindFly:d}}var lo=.008333333333333333,y4=lo*lo,Jl=Math.exp(-1.1*lo),w4=28,Ps=class{constructor({nx:t,ny:n,positions:o,pins:r}){this.nx=t,this.ny=n,this.rest=Float64Array.from(o),this.x=Float64Array.from(o),this.previous=Float64Array.from(o),this.velocity=new Float64Array(o.length),this.inv=new Float64Array(o.length/3).fill(1);for(let p of r)this.inv[p]=0;this.pins=r;let a=[];this.accumulator=0,this.time=0;let s=(p,h,i)=>{let d=Math.hypot(...[0,1,2].map(f=>o[p*3+f]-o[h*3+f]));a.push({a:p,b:h,length:d,compliance:i})};for(let p=0;p<n;p++)for(let h=0;h<t;h++){let i=p*t+h;h+1<t&&s(i,i+1,1e-8),p+1<n&&s(i,i+t,1e-8),h+1<t&&p+1<n&&(s(i,i+t+1,5e-8),s(i+1,i+t,5e-8)),h+2<t&&s(i,i+2,2e-4),p+2<n&&s(i,i+2*t,2e-4)}let c=a.filter(p=>this.inv[p.a]+this.inv[p.b]>0),m=c.length;this.ends=new Int32Array(m*2),this.length=new Float64Array(m),this.alpha=new Float64Array(m),this.lambda=new Float64Array(m),this.share=new Float64Array(m),this.give=new Float64Array(m*2),c.forEach((p,h)=>{this.give[h*2]=this.inv[p.a],this.give[h*2+1]=this.inv[p.b],this.ends[h*2]=p.a*3,this.ends[h*2+1]=p.b*3,this.length[h]=p.length,this.alpha[h]=p.compliance/y4,this.share[h]=1/(this.inv[p.a]+this.inv[p.b]+this.alpha[h])}),this.taut=a.filter(p=>p.compliance<1e-6),this.tetherPin=new Int32Array(this.inv.length),this.tetherLength=new Float64Array(this.inv.length);for(let p=0;p<this.inv.length;p++){let h=r[0],i=1/0;for(let d of r){let f=Math.hypot(...[0,1,2].map(u=>o[p*3+u]-o[d*3+u]));f<i&&(i=f,h=d)}this.tetherPin[p]=h*3,this.tetherLength[p]=i*1.015}}step(t,n,o=-1/0){for(this.accumulator=Math.min(this.accumulator+Math.max(0,Math.min(t,.1)),.1);this.accumulator+1e-10>=lo;)this.substep(n,o),this.accumulator-=lo}substep(t,n){let{x:o,previous:r,velocity:a,inv:s,rest:c,nx:m,ny:p}=this,h=s.length;r.set(o),this.time+=lo;let i=this.time*2.6,d=this.time*4.3,f=this.time*7.1;for(let _=0,l=0,z=0;_<h;_++,++z===m&&(z=0,l++)){let b=_*3;if(!s[_]){o[b]=c[b],o[b+1]=c[b+1],o[b+2]=c[b+2],a[b]=a[b+1]=a[b+2]=0;continue}let k=z>0?b-3:b,T=z+1<m?b+3:b,B=l>0?b-3*m:b,W=l+1<p?b+3*m:b,D=r[T]-r[k],H=r[T+1]-r[k+1],R=r[T+2]-r[k+2],A=r[W]-r[B],L=r[W+1]-r[B+1],C=r[W+2]-r[B+2],N=H*C-R*L,V=R*A-D*C,U=D*L-H*A,Q=Math.sqrt(N*N+V*V+U*U)||1;N/=Q,V/=Q,U/=Q;let X=t(r[b],r[b+1],r[b+2]),J=X[0],re=X[1],ae=J-a[b],ne=-a[b+1],Z=re-a[b+2],oe=ae*N+ne*V+Z*U,se=Math.sqrt(J*J+re*re),ee=Math.max(0,Math.min(1,(3.5-se)/1.5)),te=1+3*ee*ee*(3-2*ee),G=c[b]*.72+c[b+2]*.61,F=ee*Math.min(1.3,se*1.35)*(.95*Math.sin(i+G+c[b+1]*.65)+.28*Math.sin(d+G*1.7-c[b+1]*1.2)+.95*(l/p)*(l/p)*Math.sin(f-G*9+l*.8)),P=oe+F,q=Math.max(-28,Math.min(28,1.05*te*P*Math.abs(P))),j=(.06+.18*Math.min(10,Math.sqrt(ae*ae+ne*ne+Z*Z)))*(1+.4*ee);a[b]=(a[b]+(q*N+j*(ae-oe*N))*lo)*Jl,a[b+1]=(a[b+1]+(q*V+j*(ne-oe*V)-9.81)*lo)*Jl,a[b+2]=(a[b+2]+(q*U+j*(Z-oe*U))*lo)*Jl,o[b]+=a[b]*lo,o[b+1]+=a[b+1]*lo,o[b+2]+=a[b+2]*lo}let{ends:u,give:x,length:v,alpha:E,lambda:M,share:y,tetherPin:g,tetherLength:S}=this,w=v.length;M.fill(0);for(let _=0;_<w4;_++){for(let l=0;l<w;l++){let z=u[l*2],b=u[l*2+1],k=o[b]-o[z],T=o[b+1]-o[z+1],B=o[b+2]-o[z+2],W=Math.sqrt(k*k+T*T+B*B)||1e-9,D=(v[l]-W-E[l]*M[l])*y[l];M[l]+=D;let H=D/W,R=x[l*2]*H,A=x[l*2+1]*H;o[z]-=R*k,o[z+1]-=R*T,o[z+2]-=R*B,o[b]+=A*k,o[b+1]+=A*T,o[b+2]+=A*B}for(let l=0;l<h;l++)if(s[l]){let z=l*3,b=g[l],k=S[l],T=o[z]-c[b],B=o[z+1]-c[b+1],W=o[z+2]-c[b+2],D=T*T+B*B+W*W;if(D>k*k){let H=k/Math.sqrt(D);o[z]=c[b]+T*H,o[z+1]=c[b+1]+B*H,o[z+2]=c[b+2]+W*H}o[z+1]<n&&(o[z+1]=n)}}for(let _=0;_<h;_++)if(s[_]){let l=_*3;a[l]=(o[l]-r[l])/lo,a[l+1]=(o[l+1]-r[l+1])/lo,a[l+2]=(o[l+2]-r[l+2])/lo}}maxStretch(){return Math.max(...this.taut.map(t=>Math.hypot(...[0,1,2].map(n=>this.x[t.a*3+n]-this.x[t.b*3+n]))/t.length))}};function Ah(e){return e.updateWorldMatrix(!0,!1),e.geometry.applyMatrix4(e.matrixWorld),b4(e)}function b4(e){return(e.parent?e.parent.matrixWorld.clone().invert():new ze).decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),new Qe().setFromObject(e)}function Rh(e,t){let n=new Map,o=[],r=new Float64Array(e.length);for(let a=0;a<t.length;a+=3){let[s,c,m]=[t[a]*3,t[a+1]*3,t[a+2]*3],p=(i,d,f)=>e[i+f]-e[d+f],h=[0,1,2].map(i=>{let d=(i+1)%3,f=(i+2)%3;return p(m,c,d)*p(s,c,f)-p(m,c,f)*p(s,c,d)});for(let i of[s,c,m])for(let d=0;d<3;d++)r[i+d]+=h[d]}for(let a=0;a<r.length;a+=3){let s=1/(Math.hypot(r[a],r[a+1],r[a+2])||1);r[a]*=s,r[a+1]*=s,r[a+2]*=s}for(let a=0;a<e.length/3;a++){let s=Math.round(e[a*3]*2e4)+","+Math.round(e[a*3+1]*2e4)+","+Math.round(e[a*3+2]*2e4),c=n.get(s);if(!c){n.set(s,[[a]]);continue}let m=c.find(([p])=>r[p*3]*r[a*3]+r[p*3+1]*r[a*3+1]+r[p*3+2]*r[a*3+2]>.15);m?m.push(a):c.push([a])}for(let a of n.values())for(let s of a)s.length>1&&o.push(s.length,...s);return Int32Array.from(o)}function Lh(e,t){for(let n=0;n<t.length;n+=t[n]+1){let o=0,r=0,a=0,s=n+1+t[n];for(let m=n+1;m<s;m++){let p=t[m]*3;o+=e[p],r+=e[p+1],a+=e[p+2]}let c=1/(Math.sqrt(o*o+r*r+a*a)||1);o*=c,r*=c,a*=c;for(let m=n+1;m<s;m++){let p=t[m]*3;e[p]=o,e[p+1]=r,e[p+2]=a}}}function S4(e){return e.garments.map(({patch:t,binding:n})=>{let o=new Int32Array(n.length),r=new Int32Array(4*o.length),a=new Float64Array(r.length),s=new Float64Array(o.length);for(let c=0;c<o.length;c++){let m=n[c];o[c]=m.id,s[c]=m.blend,r.set(m.keys,c*4),a.set(m.weights,c*4)}return{nx:t.nx,ny:t.ny,positions:Array.from(t.rest),pins:Array.from(t.pins),ids:o,keys:r,weights:a,blend:s}})}var M4=1/30;function Dh(e,t,n=null){return{garments:[],mesh:null,worker:null,workerReady:!1,inFlight:!1,pendingDt:0,affected:null,buffer:null,cfg:null,lastMaxStretch:1,from:null,to:null,alpha:1,blendDt:0,lastResultAt:0,init(o){let r=this.bind(o);for(;!r.next().done;);},async prepare(o,r){let a=this.bind(o),s=performance.now();for(;!a.next().done;)performance.now()-s<4||(await r(),s=performance.now())},*bind(o){let r=o.geometry,a=r.attributes.position,s=Float32Array.from(a.array),c=a.count;o.updateWorldMatrix(!0,!1);for(let D=0;D<c;D++)s[D*3+1]=-a.getZ(D),s[D*3+2]=a.getY(D);let m=o.matrixWorld.clone().multiply(new e.Matrix4().makeRotationX(-Math.PI/2)),p=new e.Vector3(1,0,0).transformDirection(m),h=new e.Vector3(p.z,0,-p.x),i=D=>.208+.12*D*D,d=new Uint8Array(c),f=Int32Array.from({length:c},(D,H)=>H),u=D=>{for(;f[D]!==D;)f[D]=f[f[D]],D=f[D];return D},x=(D,H)=>{d[D]&&d[H]&&(f[u(D)]=u(H))},v=new Map;for(let D=0;D<c;D++){D%2048||(yield);let H=s[D*3],R=s[D*3+2];if(d[D]=Math.abs(H)<.858&&R<i(H)-.012,!d[D])continue;let A=H>.704?1:0,L=Math.round(H*1e4),C=Math.round(s[D*3+1]*1e4),N=Math.round(R*1e4),V=Math.abs(L)<5e4&&Math.abs(C)<5e4&&Math.abs(N)<5e4?(((L+5e4)*100001+(C+5e4))*100001+(N+5e4))*2+A:`${L},${C},${N},${A}`;v.has(V)?x(D,v.get(V)):v.set(V,D)}let E=r.index?.array||Uint32Array.from({length:c},(D,H)=>H);for(let D=0;D<E.length;D+=3)for(let H=0;H<3;H++){!H&&!(D%6144)&&(yield);let R=E[D+H],A=E[D+(H+1)%3];s[R*3]>.704==s[A*3]>.704&&x(R,A)}let M=new Map;for(let D=0;D<c;D++){if(D%4096||(yield),!d[D])continue;let H=u(D);M.has(H)||M.set(H,[]),M.get(H).push(D)}let y=[...M.values()].filter(D=>D.length>150),g=.004,S=.003,w=new Map,_=new Uint8Array(c),l=(D,H,R)=>Math.abs(D)<5e4&&Math.abs(H)<5e4&&Math.abs(R)<5e4?((D+5e4)*100001+(H+5e4))*100001+(R+5e4):`${D},${H},${R}`,z=0;for(let D=0;D<y.length;D++)for(let H of y[D]){z++%1024||(yield),_[H]=1;let R=l(Math.floor(s[H*3]/g),Math.floor(s[H*3+1]/g),Math.floor(s[H*3+2]/g));w.has(R)||w.set(R,[]),w.get(R).push({id:H,garment:D})}for(let D=0;D<c;D++)if(d[D]&&!_[D]){z++%384||(yield);let H=s[D*3],R=s[D*3+1],A=s[D*3+2],L=Math.floor(H/g),C=Math.floor(R/g),N=Math.floor(A/g),V=-1,U=S*S;for(let Q=-1;Q<=1;Q++)for(let X=-1;X<=1;X++)for(let J=-1;J<=1;J++)for(let re of w.get(l(L+Q,C+X,N+J))||[]){let ae=re.id*3,ne=H-s[ae],Z=R-s[ae+1],oe=A-s[ae+2],se=ne*ne+Z*Z+oe*oe;se<U&&(U=se,V=re.garment)}V>=0&&y[V].push(D)}yield,Ah(o),r.computeBoundingSphere(),o.boundingSphere=r.boundingSphere.clone(),o.boundingSphere.radius+=3,o.frustumCulled=!0;let b=new Int8Array(c).fill(-1);y.forEach((D,H)=>{for(let R of D)b[R]=H});let k=this.line=Ou(r,D=>b[D]>=0);r.index&&r.setIndex(k.thin(r.index)),this.position=r.attributes.position,this.normal=r.attributes.normal,this.rest=Float32Array.from(this.position.array),this.restNormal=Float32Array.from(this.normal.array),this.garments=[];let T=[];for(let D of y){let H=1/0,R=-1/0,A=1/0;for(let re of D)H=Math.min(H,s[re*3]),R=Math.max(R,s[re*3]),A=Math.min(A,s[re*3+2]);let L=m.getMaxScaleOnAxis(),C=(R-H)*L,N=Math.max(5,Math.ceil(C/.09)+1),V=Math.max(5,Math.ceil((i((H+R)/2)-A)*L/.09)+1),U=[],Q=new e.Vector3;for(let re=0;re<V;re++)for(let ae=0;ae<N;ae++){let ne=H+(R-H)*ae/(N-1),Z=re/(V-1);Q.set(ne,0,i(ne)+(A-i(ne))*Z).applyMatrix4(m),U.push(...Q.toArray())}let X=new Ps({nx:N,ny:V,positions:U,pins:[0,N-1]}),J=[];for(let re of D){z++%1024||(yield);let ae=s[re*3],ne=s[re*3+2],Z=Math.max(0,Math.min(N-1.00001,(ae-H)/(R-H)*(N-1))),oe=Math.max(0,Math.min(V-1.00001,(i(ae)-ne)/(i(ae)-A)*(V-1))),se=Math.floor(Z),ee=Math.floor(oe),te=Z-se,G=oe-ee,F=[ee*N+se,ee*N+se+1,(ee+1)*N+se,(ee+1)*N+se+1],P=[(1-te)*(1-G),te*(1-G),(1-te)*G,te*G],q=(i(ae)-ne)*L,j=Math.min(1,Math.max(0,(q-.03)/.09));J.push({id:re,keys:F,weights:P,blend:j})}this.garments.push({patch:X,binding:J,normal:h}),T.push({ids:D,w:(R-H)*L,x:(H+R)/2,at:re=>[(s[re*3]-H)*L,(i(s[re*3])-s[re*3+2])*L]})}yield;let B=Cu(c,T.sort((D,H)=>D.x-H.x),r.index?.array),W=T.map(D=>{let H=Math.ceil(D.w*100)+1,R=new Float64Array(H),A=new Uint16Array(H);for(let L of D.ids)if(B[L*4+1]<900){let N=Math.min(H-1,Math.floor(B[L*4]/100));R[N]+=B[L*4+2],A[N]++}return L=>{let C=L*100-.5,N=Math.floor(C),V=U=>{for(let Q=0;Q<9;Q++)for(let X of[U-Q,U+Q])if(X>=0&&X<H&&A[X])return R[X]/A[X];return 0};return V(N)+(V(N+1)-V(N))*(C-N)}});for(let D of k.strays){let H=-1,R=null,A=.1;T.forEach((L,C)=>{let N=L.at(D),V=Math.max(-N[0],N[0]-L.w,0);(V<A||V===A&&H>=0&&L.w<T[H].w)&&(A=V,H=C,R=[Math.min(L.w,Math.max(0,N[0])),Math.max(0,N[1])])}),H>=0&&(B[D*4]=R[0]*1e4,B[D*4+1]=R[1]*1e4,B[D*4+2]=W[H](R[0]),B[D*4+3]=H+2)}r.setAttribute("aCloth",new e.BufferAttribute(B,4)),this.mesh=o,console.info("cloth rig:",this.garments.length,"connected textiles;",this.garments.reduce((D,H)=>D+H.binding.length,0),"bound vertices"),n&&typeof Worker<"u"&&this.startWorker(n)},startWorker(o){let r;try{r=new Worker(o.url,{type:"module"})}catch(h){console.warn("cloth worker unavailable, solving on the main thread",h);return}let a=this.mesh.geometry,s=a.index?Int32Array.from(a.index.array):Int32Array.from({length:this.position.count},(h,i)=>i);r.onmessage=h=>{let i=h.data;if(i.type==="ready"){this.affected=i.affected,this.normal.array.set(i.normals),this.normal.needsUpdate=!0,this.workerReady=!0;return}if(i.type==="result"){let d=new Float32Array(i.data),f=d.length,u=this.from;if(!this.to)this.from=d.slice();else if(this.alpha===1)this.from=this.to;else{let E=this.from,M=this.to,y=this.alpha;for(let g=0;g<f;g++)E[g]+=(M[g]-E[g])*y;u=M}let x=performance.now(),v=this.lastResultAt?(x-this.lastResultAt)/1e3:0;this.lastResultAt=x,this.to=d,this.alpha=0,this.blendDt=Math.max(i.dt||0,Math.min(v,.25),.001),this.buffer=u?u.buffer:null,this.inFlight=!1,this.lastMaxStretch=i.maxStretch}},r.onerror=h=>{console.warn("cloth worker failed, solving on the main thread",h.message||h),this.worker=null,this.workerReady=!1,this.inFlight=!1};let c=Float32Array.from(this.rest),m=S4(this),p=[s.buffer,c.buffer];for(let h of m)p.push(h.keys.buffer,h.weights.buffer,h.blend.buffer,h.ids.buffer);r.postMessage({type:"init",rest:c,index:s,garments:m,dir:o.dir,top:o.top},p),this.worker=r,this.cfg=o},step(o){if(!this.mesh)return;if(this.worker){this.pendingDt=Math.min(this.pendingDt+o,M4);let s=!!this.seen&&!this.seen();if(this.workerReady&&!this.inFlight&&!(s&&this.ran>8)){let[c,m]=this.cfg.state(),p=this.buffer;this.buffer=null,this.worker.postMessage({type:"step",dt:this.pendingDt,U:c,adv:m,buffer:p},p?[p]:[]),this.ran=(this.ran||0)+this.pendingDt,this.pendingDt=0,this.inFlight=!0}if(this.to&&this.alpha<1){if(this.alpha=Math.min(1,this.alpha+o/this.blendDt),s)return;let c=this.from,m=this.to,p=this.alpha,h=this.position.array,i=this.normal.array,d=this.affected;for(let f=0;f<d.length;f++){let u=d[f]*3,x=f*6;h[u]=c[x]+(m[x]-c[x])*p,h[u+1]=c[x+1]+(m[x+1]-c[x+1])*p,h[u+2]=c[x+2]+(m[x+2]-c[x+2])*p;let v=c[x+3]+(m[x+3]-c[x+3])*p,E=c[x+4]+(m[x+4]-c[x+4])*p,M=c[x+5]+(m[x+5]-c[x+5])*p,y=Math.sqrt(v*v+E*E+M*M)||1;i[u]=v/y,i[u+1]=E/y,i[u+2]=M/y}this.position.needsUpdate=!0,this.normal.needsUpdate=!0}return}let r=this.position.array,a=this.normal.array;for(let{patch:s,binding:c}of this.garments){s.step(o,t);for(let{id:m,keys:p,weights:h,blend:i}of c)for(let d=0;d<3;d++){let f=0;for(let u=0;u<4;u++)f+=(s.x[p[u]*3+d]-s.rest[p[u]*3+d])*h[u];r[m*3+d]=this.rest[m*3+d]+f*i,a[m*3+d]=this.restNormal[m*3+d]}}this.position.needsUpdate=!0,this.mesh.geometry.computeVertexNormals(),Lh(this.normal.array,this.joined||=Rh(this.rest,this.mesh.geometry.index.array))}}}function Bh({islandTop:e,clothWorkerUrl:t,syncCloth:n,field:o=[160,80]}){let r={t:{value:0},on:!0,spd:{value:1.8},gust:{value:new $(.9207,.3903,0)}},a=e;function s(g,S){let w=Math.sin(g*127.1+S*311.7)*43758.5453;return w-Math.floor(w)}let c=new Float64Array(256*6).fill(NaN);function m(g,S,w){c[g]=S,c[g+1]=w,c[g+2]=s(S,w),c[g+3]=s(S+1,w),c[g+4]=s(S,w+1),c[g+5]=s(S+1,w+1)}function p(g,S){let w=((S&15)*16+(g&15))*6;return(c[w]!==g||c[w+1]!==S)&&m(w,g,S),w+2}function h(g,S){let w=Math.floor(g),_=Math.floor(S),l=g-w,z=S-_;l=l*l*(3-2*l),z=z*z*(3-2*z);let b=p(w,_),k=c[b],T=c[b+1],B=c[b+2],W=c[b+3];return(k*(1-l)+T*l)*(1-z)+(B*(1-l)+W*l)*z}let i=new Float64Array(8),d=(g,S)=>{i[g]=c[S],i[g+1]=c[S+1],i[g+2]=c[S+2],i[g+3]=c[S+3]},f=Va.toHalfFloat;function u(){let g=0,S=0;for(;g===0;)g=Math.random();for(;S===0;)S=Math.random();return Math.sqrt(-2*Math.log(g))*Math.cos(2*Math.PI*S)}let x={x:NaN,y:NaN,z:NaN},v={dir:new ke(.92,.39).normalize(),mean:1.8,U:1.8,adv:0,step(g){let w=.42*Math.sqrt(Math.max(this.mean,.3)/3);this.U+=.18*(this.mean-this.U)*g+w*Math.sqrt(g)*u(),this.U=Math.max(0,Math.min(this.U,this.mean*1.6+.5)),this.adv+=this.U*.85*g,r.spd.value=this.U,r.gust.value.set(this.dir.x,this.dir.y,this.adv*1.7)},at(g,S,w,_){return x.x=g,x.y=S,x.z=w,this.atPoint(x,_)},atPoint({x:g,y:S,z:w},_){let l=this.dir,z=g*l.x+w*l.y-this.adv,b=-g*l.y+w*l.x,k=h(z*.04,b*.1),T=h(z*.17+7.3,b*.24-3.1),B=.45+1*k+.35*(T-.5),W=.55+.45*Math.min(Math.max((S-a+.4)/5,0),1),D=this.U*B*W,H=(T-.5)*.45,R=Math.cos(H),A=Math.sin(H);return _.x=D*(l.x*R-l.y*A),_.y=D*(l.x*A+l.y*R),_}},E={W:o[0],H:o[1],box:null,tex:null,d:null,v:null,w0:null,uMin:{value:new ke},uSize:{value:new ke(1,1)},uTex:{value:null},uLean:{value:10},uFlut:{value:.03},init(g){this.box=g;let S=this.W*this.H;this.d=new Float32Array(S*2),this.v=new Float32Array(S*2),this.w0=new Float32Array(S);for(let w=0;w<this.H;w++)for(let _=0;_<this.W;_++)this.w0[w*this.W+_]=2*Math.PI*(1.15+.09*(h(_*.11,w*.13)-.5));this.data=new Uint16Array(S*4),this.tex=new Qn(this.data,this.W,this.H,Zr,Zn),this.tex.minFilter=this.tex.magFilter=nn,this.tex.wrapS=this.tex.wrapT=ri,this.tex.needsUpdate=!0,this.uTex.value=this.tex,this.uMin.value.set(g.min.x,g.min.z),this.uSize.value.set(g.max.x-g.min.x,g.max.z-g.min.z)},step(g){if(!this.box)return;let{W:S,H:w,d:_,v:l,w0:z,data:b}=this,k=this.uSize.value.x/S,T=this.uSize.value.y/w,B=this.uMin.value.x,W=this.uMin.value.y,D=.38,H=.7,R=.16,A=3,L=v.dir.x,C=v.dir.y,N=v.adv,V=v.U,U=.55+.45*Math.min(Math.max((a+.4-a+.4)/5,0),1),Q=.35,X=(1-Q)*1.05*v.mean*v.mean*U*U,J=H*X*L,re=H*X*C,ae=H*Q,ne=NaN,Z=NaN,oe=NaN,se=NaN;for(let ee=0;ee<w;ee++){let te=W+(ee+.5)*T,G=te*C,F=te*L;for(let P=0;P<S;P++){let q=ee*S+P,j=q*2,ce=B+(P+.5)*k,de=ce*L+G-N,pe=-ce*C+F,K=de*.04,ie=pe*.1,ue=Math.floor(K),ye=Math.floor(ie);K-=ue,ie-=ye,K=K*K*(3-2*K),ie=ie*ie*(3-2*ie),(ue!==ne||ye!==Z)&&(ne=ue,Z=ye,d(0,p(ue,ye)));let ve=(i[0]*(1-K)+i[1]*K)*(1-ie)+(i[2]*(1-K)+i[3]*K)*ie;K=de*.17+7.3,ie=pe*.24-3.1,ue=Math.floor(K),ye=Math.floor(ie),K-=ue,ie-=ye,K=K*K*(3-2*K),ie=ie*ie*(3-2*ie),(ue!==oe||ye!==se)&&(oe=ue,se=ye,d(4,p(ue,ye)));let Te=(i[4]*(1-K)+i[5]*K)*(1-ie)+(i[6]*(1-K)+i[7]*K)*ie,Me=V*(.45+1*ve+.35*(Te-.5))*U,Be=(Te-.5)*.45,De=Math.cos(Be),We=Math.sin(Be),st=Me*(L*De-C*We),it=Me*(L*We+C*De),tt=Math.sqrt(st*st+it*it),he=z[q],Ce=P>0?j-2:j,Ne=P<S-1?j+2:j,lt=ee>0?j-2*S:j,Ye=ee<w-1?j+2*S:j,mt=_[Ce]+_[Ne]+_[lt]+_[Ye]-4*_[j],St=_[Ce+1]+_[Ne+1]+_[lt+1]+_[Ye+1]-4*_[j+1],Mt=J+ae*tt*st-he*he*_[j]-2*D*he*l[j]+A*mt,qe=re+ae*tt*it-he*he*_[j+1]-2*D*he*l[j+1]+A*St;l[j]+=Mt*g,l[j+1]+=qe*g,_[j]+=l[j]*g,_[j+1]+=l[j+1]*g;let ft=Math.sqrt(_[j]*_[j]+_[j+1]*_[j+1]);ft>R&&(_[j]*=R/ft,_[j+1]*=R/ft),b[q*4]=f(_[j]),b[q*4+1]=f(_[j+1]),b[q*4+2]=f(tt)}}this.tex.needsUpdate=!0}},M=new ke,y=Dh(Ae,(g,S,w)=>(v.at(g,S,w,M),Lc([M.x,M.y],g,w,v.dir.x,v.dir.y,v.adv)),n?null:{url:t,dir:v.dir.toArray(),top:a,state:()=>[v.U,v.adv]});return{WIND:r,Wind:v,Grass:E,Cloth:y}}function Ch({onReport:e,onEnd:t}){let n=document.getElementById("loading"),o=n&&n.querySelector(".fill"),r=n&&n.querySelector(".pct"),a=-1,s=0,c=0,m=0,p="loading",h=f=>{if(!Number.isFinite(f))return;s=Math.max(s,Math.min(1,f));let u=s===1?100:Math.min(99,Math.round(s*100));u!==a&&(a=u,n?.report?.(u),o&&(o.style.transform="scaleX("+u/100+")"),r&&(r.textContent=u+"%"),n&&n.setAttribute("aria-valuenow",String(u)))},i=f=>{Number.isFinite(f)&&(c=Math.max(c,f),h(c))},d=f=>{clearInterval(m),m=setInterval(()=>{if(s>=f-5e-4){clearInterval(m);return}h(Math.max(c,s+(f-s)*.08))},120)};return h(.02),e(f=>{if(f.type==="progress"&&f.total)i(.02+.43*Math.min(1,f.loaded/f.total));else if(f.type==="stage"){let u={decoding:[.45,.6],building:[.6,.76],expanding:[.78,.803],warming:[.76,.99]}[f.stage];u&&typeof f.frac=="number"?(clearInterval(m),i(u[0]+(u[1]-u[0])*Math.min(1,f.frac))):u&&(i(u[0]),d(f.stage==="warming"?.855:u[1]))}else f.type==="ready"&&(clearInterval(m),i(1))}),addEventListener("message",f=>{f.origin!==location.origin||f.source!==window.parent||!f.data||p==="done"||f.data.isola==="progress"&&typeof f.data.f=="number"&&i(Math.min(.99,f.data.f))}),{ready(){p!=="done"&&(p="done",clearInterval(m),t())},get state(){return p}}}var Hh=e=>(e=Math.min(1,Math.max(0,e)),e*e*(3-2*e)),ef=e=>Math.atan2(Math.sin(e),Math.cos(e)),E4=1.9;function Wh({camera:e,canvas:t,FLY:n,moving:o,groundY:r,trunk:a,onChange:s,enabled:c,lens:m=()=>{}}){let p={up:1.2,ahead:.1,lean:.46,dip:.2,nod:.09,wide:{fov:48,pitch:-.035},tall:{fov:64,pitch:-.02},open:40.2,near:.12,down:-1.15,high:.75},h=(G=innerWidth/innerHeight)=>{let F=Hh((G-.5)/1.1),P=p.tall,q=p.wide,j=P.fov+(q.fov-P.fov)*F,ce=2*Math.atan(Math.tan(p.open*Math.PI/180)/G)*180/Math.PI;return{fov:Math.min(j,Math.max(32,ce)),pitch:P.pitch+(q.pitch-P.pitch)*F}},i=0,d=null,f=()=>d?d.lens(innerWidth/innerHeight):h(),u=G=>{G===i&&!G||(i=G,m(G,f().fov,p.near))},x=null,v=[],E="free",M=null,y=new d1,g=new ke;function S(G){G.updateWorldMatrix(!0,!1);let F=G.geometry;F.boundingBox||F.computeBoundingBox();let P=F.boundingBox.clone(),q=F.attributes.position,j=-1/0,ce=new $,de=(P.max.x-P.min.x)*.2,pe=(P.min.z+P.max.z)/2;if(q&&q.array)for(let ye=0;ye<q.count;ye++)ce.fromBufferAttribute(q,ye),Math.abs(ce.x)<de&&ce.z>pe&&ce.y>j&&(j=ce.y);Number.isFinite(j)||(j=P.min.y+(P.max.y-P.min.y)*.4);let K=G.matrixWorld.clone(),ie=new $(0,j,pe+(P.max.z-pe)*.15).applyMatrix4(K),ue=new $().setFromMatrixColumn(K,2);ue.y=0,ue.normalize(),x={mat:K,inv:K.clone().invert(),bb:P,seat:ie,fwd:ue}}function w(G,F=0){G.updateWorldMatrix(!0,!1);let P=G.geometry;P.boundingBox||P.computeBoundingBox();let q=P.boundingBox.clone();F&&q.expandByScalar(-F),v.push({inv:G.matrixWorld.clone().invert(),bb:q})}let _=new $,l=new $,z=new Qe,b=new Xf,k=new $;function T(G,F,P,q,j){if(_.copy(P.origin).applyMatrix4(G),l.copy(P.direction).transformDirection(G),z.copy(F),q){let ce=new $().setFromMatrixColumn(j,0).length(),de=new $().setFromMatrixColumn(j,1).length(),pe=new $().setFromMatrixColumn(j,2).length();z.min.x-=q/ce,z.max.x+=q/ce,z.min.y-=q/de,z.max.y+=q/de,z.min.z-=q/pe,z.max.z+=q/pe}return b.set(_,l),b.intersectBox(z,k)?k.applyMatrix4(G.clone().invert()).distanceTo(P.origin):1/0}function B(G,F,P){if(!x||!c())return!1;let q=t.getBoundingClientRect();g.set((G-q.left)/q.width*2-1,-((F-q.top)/q.height)*2+1),e.updateMatrixWorld(),y.setFromCamera(g,e);let j=y.ray,ce=x.seat.distanceTo(j.origin),de=q.height/2/Math.tan(e.fov*Math.PI/360),pe=Math.max(.05,(P?14:4)*ce/de),K=T(x.inv,x.bb,j,pe,x.mat);if(!Number.isFinite(K))return!1;for(let ie of v)if(T(ie.inv,ie.bb,j,0,null)<K-.3)return!1;if(a()){let ie=a(),ue=j.origin.x-ie.x,ye=j.origin.z-ie.z,ve=j.direction.x,Te=j.direction.z,Me=ve*ve+Te*Te,Be=2*(ue*ve+ye*Te),De=ue*ue+ye*ye-.6*.6,We=Be*Be-4*Me*De;if(Me>1e-9&&We>0){let st=(-Be-Math.sqrt(We))/(2*Me);if(st>0&&st<K-.3&&j.origin.y+j.direction.y*st<ie.top)return!1}}return!0}let W=(G,F,P,q=new $)=>q.set(x.seat.x+x.fwd.x*P-x.fwd.z*G,x.seat.y+F,x.seat.z+x.fwd.z*P+x.fwd.x*G),D=()=>Math.atan2(-x.fwd.x,-x.fwd.z);function H(G,F,P=new $){W(0,p.up+Math.sin(F)*p.nod,p.ahead,P);let q=p.lean+p.dip*Hh((-F-.15)/.75);return P.x+=Math.sin(G)*q,P.z+=Math.cos(G)*q,P}let R=()=>{let G=D(),{pitch:F}=h();return{pos:H(G,F),yaw:G,pitch:F}};function A(){let G=new $;x.mat.decompose(new $,new Tt,G);let F=x.seat.clone().applyMatrix4(x.inv),P=W(0,0,(x.bb.max.z-F.z)*G.z+E4+.35),q=a();if(q){let j=P.x-q.x,ce=P.z-q.z,de=Math.hypot(j,ce);if(de<q.r+.2){let pe=(q.r+.2)/Math.max(de,.001);P.x=q.x+j*pe,P.z=q.z+ce*pe}}return P.y=Math.max(1.2,r(P.x,P.z)+1.8),{pos:P,yaw:n.yaw,pitch:Math.max(-.1,Math.min(.2,n.pitch))}}let L=G=>(G=Math.pow(G,.85),G*G*G*(G*(6*G-15)+10));function C(G){let F=0;for(let pe=1;pe<G.length;pe++)F+=Math.hypot(G[pe].x-G[pe-1].x,G[pe].z-G[pe-1].z);let P=Math.min(600,Math.max(8,Math.ceil(F/.08))),q=F/P,j=[G[0]],ce=1,de=0;for(let pe=1;pe<P;pe++){let K=G[ce-1],ie=G[ce],ue=Math.hypot(ie.x-K.x,ie.z-K.z);for(;pe*q-de>ue&&ce<G.length-1;)de+=ue,ce++,K=ie,ie=G[ce],ue=Math.hypot(ie.x-K.x,ie.z-K.z);let ye=(pe*q-de)/(ue||1);j.push({x:K.x+(ie.x-K.x)*ye,z:K.z+(ie.z-K.z)*ye})}if(j.push(G.at(-1)),G.length>2)for(let pe=Math.ceil(2*(.4/q)**2)+6;pe--;){let K=j[0];for(let ie=1;ie<P;ie++){let ue=j[ie];j[ie]={x:ue.x*.5+(K.x+j[ie+1].x)*.25,z:ue.z*.5+(K.z+j[ie+1].z)*.25},K=ue}}return{p:j,L:F}}let N=.8,V=new $;function U(G,F,P,q,j=ef(F.yaw-n.yaw)){let ce=(q==="seated"?n.vel:V).clone().setY(0).clampLength(0,3);V.set(0,0,0),M={lens:i,T:P,from:{y:e.position.y,yaw:n.yaw,pitch:n.pitch},turn:j,end:F,way:P?C([{x:e.position.x,z:e.position.z},...G,{x:F.pos.x,z:F.pos.z}]):null,coast:ce,t:0,next:q}}function Q(G){let F=G.x-x.seat.x,P=G.z-x.seat.z,q=x.fwd,j=-F*q.z+P*q.x,ce=F*q.x+P*q.z,de=a(),pe=j<0?-1:1,K=[];if(ce<.9&&!(Math.abs(j)<1.2&&ce>.2)){if(de){let ie=W(pe*2.1,0,-.3),ue=ie.x-G.x,ye=ie.z-G.z,ve=Math.min(1,Math.max(0,((de.x-G.x)*ue+(de.z-G.z)*ye)/(ue*ue+ye*ye||1)));Math.hypot(G.x+ue*ve-de.x,G.z+ye*ve-de.z)<1.1&&(pe=-pe)}(Math.abs(j)<1.6||ce<-.6)&&K.push(W(pe*2.15,0,-.3)),K.push(W(pe*1.35,0,.95))}else ce>1.1&&K.push(W(Math.max(-.5,Math.min(.5,j)),0,.9));return{list:K,way:pe}}function X(){let{list:G,way:F}=Q(e.position),P=R(),q=ef(P.yaw-n.yaw);Math.abs(q)>2.6&&q*F>0&&(q-=F*2*Math.PI);let j=0,ce=e.position;for(let de of[...G,P.pos])j+=Math.hypot(de.x-ce.x,de.z-ce.z),ce=de;U(G,P,Math.min(7.2,Math.max(2.9,1.6+.85*Math.pow(j,.62),2.2+.75*Math.abs(q))),"seated",q)}function J(G,F=null){if(!(!(x||F)||E==="in"||E==="seated")){if(d=F,E="in",s(!0),d){let P=d.pose(innerWidth/innerHeight),q=ef(P.yaw-n.yaw);U([],P,G?0:d.lasts(e.position.distanceTo(P.pos),Math.abs(q)),"seated",q),G&&ae(0);return}G?(U([],R(),0,"seated"),ae(0)):X()}}function re(){if(E!=="seated"&&E!=="in")return;if(d){U([],d.out(n),d.up,"free"),E="out",s(!1);return}let G=E==="seated"||e.position.distanceTo(x.seat)<1.6,F=A(),P=G?[]:Q(e.position).list;U(P,F,G?1.7:2.2,"free"),E="out",s(!1)}function ae(G){if(E!=="free"){if((E==="seated"||E==="in")&&o()&&re(),n.vel.set(0,0,0),M){let F=M;F.t=Math.min(F.T,F.t+G);let P=F.T>0?F.t/F.T:1,q=L(P),{from:j,end:ce}=F;if(P<1){let{p:de}=F.way,pe=F.t<N?F.t*(1-F.t/N)**3:0,K=q*(de.length-1),ie=Math.min(de.length-2,Math.floor(K)),ue=K-ie;V.copy(e.position),e.position.set(de[ie].x+(de[ie+1].x-de[ie].x)*ue+F.coast.x*pe,j.y+(ce.pos.y-j.y)*q,de[ie].z+(de[ie+1].z-de[ie].z)*ue+F.coast.z*pe),G>0&&V.subVectors(e.position,V).divideScalar(G),n.yaw=j.yaw+F.turn*q,n.pitch=j.pitch+(ce.pitch-j.pitch)*q}else e.position.copy(ce.pos),n.yaw=j.yaw+F.turn,n.pitch=ce.pitch,V.set(0,0,0);n.lookX=n.lookY=0,u(F.lens+((F.next==="seated"?1:0)-F.lens)*q),e.rotation.set(n.pitch,n.yaw,0,"YXZ"),F.t>=F.T&&(E=F.next,M=null,d&&(E==="free"?d=null:d.settle()));return}E==="seated"&&(u(1),d?d.keep(n,G,e.position):(n.pitch=Math.max(p.down,Math.min(p.high,n.pitch)),H(n.yaw,n.pitch,e.position)),e.rotation.set(n.pitch,n.yaw,0,"YXZ"))}}let ne=null,Z=null,oe=0,se=0,ee=!1;t.addEventListener("pointerdown",G=>{G.isPrimary&&G.button===0&&(Z={id:G.pointerId,x:G.clientX,y:G.clientY,t:performance.now()})}),addEventListener("pointerup",G=>{let F=Z;if(Z=null,!F||G.pointerId!==F.id)return;let P=G.pointerType!=="mouse",q=P?12:6;Math.hypot(G.clientX-F.x,G.clientY-F.y)>q||performance.now()-F.t>600||(E==="free"&&B(G.clientX,G.clientY,P)?J(!1):E==="free"&&ne&&(g.set(G.clientX/innerWidth*2-1,1-G.clientY/innerHeight*2),e.updateMatrixWorld(),y.setFromCamera(g,e),ne.hit(y.ray)&&J(!1,ne)))}),t.addEventListener("pointermove",G=>{if(G.pointerType!=="mouse"||G.buttons){ee&&te(!1);return}let F=G.clientX,P=G.clientY,q=()=>{oe=performance.now(),te(E==="free"&&B(F,P,!1))};clearTimeout(se),performance.now()-oe>60?q():se=setTimeout(q,60)}),t.addEventListener("pointerleave",()=>te(!1));function te(G){G!==ee&&(ee=G,document.body.classList.toggle("over-bench",G))}return{addBench:S,addOccluder:w,get offer(){return ne},set offer(G){ne=G},tick:ae,sit:J,stand:re,pose:R,headAt:H,holds:()=>E!=="free",release(){E!=="free"&&(E="free",M=null,u(0),s(!1),d=null)},refit(){i&&m(i,f().fov,p.near)},lens:h,get state(){return E},get place(){return d},ready:()=>!!x&&c(),far:G=>x?Math.hypot(G.x-x.seat.x,G.z-x.seat.z):1/0,get info(){return x&&{seat:x.seat.toArray(),fwd:x.fwd.toArray(),ground:r(x.seat.x,x.seat.z)}},LOOK:p}}function Ph(e,t){let n=e.matrixWorld.clone().invert(),o=new ze,r=_i(n),a=new jt,s=new Qe,c=new $,m=new $,p=[],h=new WeakMap;function i(v){if(!v.isPerspectiveCamera||v.isArrayCamera||!e.visible)return 0;v.updateWorldMatrix(!0,!1),o.multiplyMatrices(n,v.matrixWorld),c.setFromMatrixPosition(o);let E=c.z>t.z[1]?1:c.z<t.z[0]?-1:0;if(!E||c.y<.2||c.y>3.2)return 0;let M=t.z[E>0?1:0];if(Math.abs(c.z-M)>5)return 0;o.multiply(v.projectionMatrixInverse);for(let y=0;y<4;y++)if(m.set(y&1?1:-1,y&2?1:-1,-1).applyMatrix4(o),(m.z-M)*E<.1||(m.sub(c),m.z*E>=0)||(m.multiplyScalar((M-.4*E-c.z)/m.z).add(c),!(m.x>t.x[0]+.6&&m.x<t.x[1]-.6&&m.y>-.35&&m.y<3.3)))return 0;return E}function d(v){v?.visible&&(v.visible=!1,p.push(v))}function f(v,E){if(!v.visible||v.castShadow||!v.geometry.boundingBox)return;let M=h.get(v);M||(v.updateWorldMatrix(!0,!1),M=v.geometry.boundingBox.clone().applyMatrix4(o.multiplyMatrices(n,v.matrixWorld)),h.set(v,M)),(E>0?M.max.z<t.z[1]-1.5:M.min.z>t.z[0]+1.5)&&d(v)}function u(v,E,M,y,g){let S=i(v);if(S){if(d(E),g){o.multiplyMatrices(v.projectionMatrix,v.matrixWorldInverse).multiply(e.matrixWorld),a.setFromProjectionMatrix(o);let w=t.z[S>0?1:0],_=(l,z)=>{!l.visible||!l.geometry.boundingBox||(s.copy(r.local(l,z)),S>0?s.min.z=Math.max(s.min.z,w-.45):s.max.z=Math.min(s.max.z,w+.45),(s.isEmpty()||!a.intersectsBox(s))&&r.omit(l))};for(let{mesh:l,drift:z}of g)_(l,z);for(let l of M)_(l.mesh,1.05);for(let l of y)for(let z of l.meshes)_(z,1.05);return}for(let w of M)f(w.mesh,S);for(let w of y)for(let _ of w.meshes)f(_,S)}}function x(){for(r.end();p.length;)p.pop().visible=!0}return{covered:i,begin:u,end:x}}var _4="6.0.21",z4="geforce 320m.geforce 8600.geforce 8600m gt.geforce 8800 gs.geforce 8800 gt.geforce 9400.geforce 9400m g.geforce 9400m.geforce 9600m gt.geforce 9600m.geforce fx go5200.geforce gt 120.geforce gt 130.geforce gt 330m.geforce gtx 285.swiftshader.intel g41.intel g45.intel gma 4500mhd.intel gma x3100.intel hd 3000.intel q45.legacy.mali-2.mali-3.mali-4.quadro fx 1500.quadro fx 4.quadro fx 5.radeon hd 2400.radeon hd 2600.radeon hd 4670.radeon hd 4850.radeon hd 4870.radeon hd 5670.radeon hd 5750.radeon hd 6290.radeon hd 6300.radeon hd 6310.radeon hd 6320.radeon hd 6490m.radeon hd 6630m.radeon hd 6750m.radeon hd 6770m.radeon hd 6970m.sgx 543.sgx543".split(".");function Nh(e){return e=e.toLowerCase().replace(/.*angle ?\((.+)\)(?: on vulkan [0-9.]+)?$/i,"$1").replace(/\s(\d{1,2}gb|direct3d.+$)|\(r\)| \([^)]+\)$/g,"").replace(/(?:vulkan|opengl) \d+\.\d+(?:\.\d+)?(?: \((.*)\))?/,"$1"),e}var Gh=typeof window>"u";function k4(e,t){if(!t)return;let n=/(?:iPhone|CPU) OS (\d+)[._ ;)]/.exec(e),o=/Version\/(\d+)/.exec(e),r=n?parseInt(n[1],10):void 0,a=o?parseInt(o[1],10):void 0;return r!==void 0&&a!==void 0?r>=7&&a>r?a:r:r??a}var Un=(()=>{if(Gh)return;let{userAgent:e,platform:t,maxTouchPoints:n}=window.navigator,o=/(iphone|ipod|ipad)/i.test(e),r=t==="iPad"||t==="MacIntel"&&n>0,a=/android/i.test(e),s=k4(e,o||r);return{isIpad:r,isMobile:a||o||r,isSafari12:/Version\/12.+Safari/.test(e),isFirefox:/Firefox/.test(e),iOSVersion:s}})(),Fh=34962;function T4(e,t,n){if(!n)return[t];let o="801621810",r="8016218135",a="80162181161",s=Un?.isIpad?[["a7",a,12],["a8",r,15],["a8x",r,15],["a9",r,15],["a9x",r,15],["a10",r,15],["a10x",r,15],["a12",o,15],["a12x",o,15],["a12z",o,15],["a14",o,15],["a15",o,15],["a16",o,15],["a17 pro",o,15],["m1",o,15],["m2",o,15],["m3",o,15],["m4",o,15],["m5",o,15]]:[["a7",a,12],["a8",r,12],["a9",r,15],["a10",r,15],["a11",o,15],["a12",o,15],["a13",o,15],["a14",o,15],["a15",o,15],["a16",o,15],["a17 pro",o,15],["a18",o,15],["a18 pro",o,15],["a19",o,15],["a19 pro",o,15]];if(!(Un?.iOSVersion!==void 0&&Un.iOSVersion>=14)){let c=D4(e);if(c==="80162181255")s=s.filter(([,,m])=>m>=14);else{let m=s.filter(([,p])=>p===c);m.length&&(s=m)}}return s=L4(s,Un?.iOSVersion,!!Un?.isIpad),s.map(([c])=>`apple ${c} gpu`)}var A4=[{minIOS:13,iphone:9,ipad:8},{minIOS:16,iphone:10,ipad:9},{minIOS:17,iphone:12,ipad:10},{minIOS:26,iphone:13,ipad:12}];function R4(e,t){let n=A4.findLast(o=>e>=o.minIOS);return n?t?n.ipad:n.iphone:0}function L4(e,t,n){if(!t)return e;let o=R4(t,n);return o?e.filter(([r])=>{if(r.startsWith("m"))return!0;let a=/^a(\d+)/.exec(r);return a?parseInt(a[1],10)>=o:!0}):e}function D4(e){let t=e.createShader(35633),n=e.createShader(35632),o=e.createProgram();if(!(n&&t&&o))return;e.shaderSource(t,`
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
  `),e.compileShader(t),e.compileShader(n),e.attachShader(o,t),e.attachShader(o,n),e.linkProgram(o),e.detachShader(o,t),e.detachShader(o,n),e.deleteShader(t),e.deleteShader(n),e.useProgram(o);let r=e.createBuffer();e.bindBuffer(Fh,r),e.bufferData(Fh,new Float32Array([-1,-1,0,3,-1,0,-1,3,0]),35044);let a=e.getAttribLocation(o,"aPosition");e.vertexAttribPointer(a,3,5126,!1,0,0),e.enableVertexAttribArray(a),e.clearColor(1,1,1,1),e.clear(16384),e.viewport(0,0,1,1),e.drawArrays(4,0,3);let s=new Uint8Array(4);return e.readPixels(0,0,1,1,6408,5121,s),e.deleteProgram(o),e.deleteBuffer(r),s.join("")}function B4(e,t,n){return t==="apple gpu"?T4(e,t,n):[t]}function Ns(e){"@babel/helpers - typeof";return Ns=typeof Symbol=="function"&&typeof Symbol.iterator=="symbol"?function(t){return typeof t}:function(t){return t&&typeof Symbol=="function"&&t.constructor===Symbol&&t!==Symbol.prototype?"symbol":typeof t},Ns(e)}function C4(e,t){if(Ns(e)!="object"||!e)return e;var n=e[Symbol.toPrimitive];if(n!==void 0){var o=n.call(e,t||"default");if(Ns(o)!="object")return o;throw TypeError("@@toPrimitive must return a primitive value.")}return(t==="string"?String:Number)(e)}function H4(e){var t=C4(e,"string");return Ns(t)=="symbol"?t:t+""}function W4(e,t,n){return(t=H4(t))in e?Object.defineProperty(e,t,{value:n,enumerable:!0,configurable:!0,writable:!0}):e[t]=n,e}var Oh=class extends Error{constructor(...e){super(...e),W4(this,"name","OutdatedBenchmarksError")}};function P4(e){return e=e.replace(/\([^)]+\)/,""),(e.match(/\d+/)||e.match(/(\W|^)([A-Za-z]{1,3})(\W|$)/g))?.join("").replace(/\W|amd/g,"")??""}var tf=[],qh=[];function N4(e,t){if(e===t)return 0;let n=e;e.length>t.length&&(e=t,t=n);let o=e.length,r=t.length;for(;o>0&&e.charCodeAt(o-1)===t.charCodeAt(r-1);)o--,r--;let a=0;for(;a<o&&e.charCodeAt(a)===t.charCodeAt(a);)a++;if(o-=a,r-=a,o===0)return r;let s,c=0,m,p,h=0,i=0;for(;h<o;)qh[h]=e.charCodeAt(a+h),tf[h]=++h;for(;i<r;)for(s=t.charCodeAt(a+i),m=i++,c=i,h=0;h<o;h++)p=s===qh[h]?m:m+1,m=tf[h],c=tf[h]=m>c?p>c?c+1:p:p>m?m+1:p;return c}function F4(e){return e.split(/[.,()[\]/\s]/g).sort().filter((t,n,o)=>n===0||t!==o[n-1]).join(" ")}function O4(e,t=!1){let n={alpha:!1,antialias:!1,depth:!1,failIfMajorPerformanceCaveat:t,powerPreference:"high-performance",stencil:!1};return e&&delete n.powerPreference,window.document.createElement("canvas").getContext("webgl",n)??void 0}function q4(e){return e!=null}var Uh=async({mobileTiers:e=[0,15,30,60],desktopTiers:t=[0,15,30,60],override:n={},glContext:o,failIfMajorPerformanceCaveat:r=!1,benchmarksURL:a=`https://unpkg.com/@pmndrs/detect-gpu@${_4}/dist/benchmarks`}={})=>{let s={},c=!1;if(Gh)return{tier:0,type:"SSR"};let{isIpad:m=!!Un?.isIpad,isMobile:p=!!Un?.isMobile,screenSize:h=window.screen,loadBenchmarks:i=async w=>{let[_,...l]=await fetch(`${a}/${w}`).then(z=>z.json());if(parseInt(_.split(".")[0],10)<4)throw new Oh("Detect GPU benchmark data is out of date. Please update to version 4x");return l}}=n,{renderer:d}=n,f=w=>{let _=p?["adreno","apple","mali-t","mali","nvidia","powervr","samsung"]:["intel","apple","amd","radeon","nvidia","geforce","adreno"];for(let l of _)if(w.includes(l))return l};async function u(w){let _=f(w);if(!_)return;let l=`${p?"m":"d"}-${_}${m?"-ipad":""}.json`,z=s[l]=s[l]??i(l),b;try{b=await z}catch(U){if(U instanceof Oh)throw U;c=!0;return}let k=P4(w),T=b.filter(([,U])=>U===k);T.length||(T=b.filter(([U])=>U.includes(w)));let B=T.length;if(B===0)return;let W=F4(w),[D,,,,H]=B>1?T.map(U=>[U,N4(W,U[2])]).sort(([,U],[,Q])=>U-Q)[0][0]:T[0],R=Number.MAX_VALUE,A,{devicePixelRatio:L}=window,C=h.width*L*h.height*L;for(let U of H){let[Q,X]=U,J=Q*X,re=Math.abs(C-J);re<R&&(R=re,A=U)}if(!A)return;let[,,N,V]=A;return[R,N,D,V]}let x=(w,_,l,z,b)=>({device:b,fps:z,gpu:l,isMobile:p,tier:w,type:_}),v,E="";if(d)d=Nh(d),v=[d];else{let w=o||O4(Un?.isSafari12,r);if(!w)return x(0,"WEBGL_UNSUPPORTED");let _=Un?.isFirefox?null:w.getExtension("WEBGL_debug_renderer_info");if(d=_?w.getParameter(_.UNMASKED_RENDERER_WEBGL):w.getParameter(w.RENDERER),!d)return x(1,"FALLBACK");E=d,d=Nh(d),v=B4(w,d,p)}if(!p&&d==="apple gpu")return x(Ih(60,t),"BENCHMARK","apple m-series",60);let M=(await Promise.all(v.map(u))).filter(q4).sort(([w=Number.MAX_VALUE,_],[l=Number.MAX_VALUE,z])=>w===l?_-z:w-l);if(!M.length){let w=d.replace(/,/g,""),_=z4.find(l=>w.includes(l));return _?x(0,"BLOCKLISTED",_):c?x(1,"BENCHMARK_FETCH_FAILED",`${d} (${E})`):x(1,"FALLBACK",`${d} (${E})`)}let[,y,g,S]=M[0];return y===-1?x(0,"BLOCKLISTED",g,y,S):x(Ih(y,p?e:t),"BENCHMARK",g,y,S)};function Ih(e,t){for(let n=t.length-1;n>=0;n--)if(e>=t[n])return n;return 0}var Vh=[.003,.006],of=6e3;function $h({camera:e,size:t=512,share:n=.05,knobs:o={}}){let r=[],a=[],s=new $,c=new $;function m(i,d=0){i.geometry.boundingSphere||i.geometry.computeBoundingSphere(),r.some(f=>f.o===i)||r.push({o:i,least:d})}function p(){if(o.lakeLevels===!1)return;let i=.5*t*Math.abs(e.projectionMatrix.elements[5])/n;for(let{o:d,least:f}of r){let u=d.geometry,x=u.index,v=u.boundingSphere;d.getWorldScale(c);let E=s.copy(v.center).applyMatrix4(d.matrixWorld).distanceTo(e.position)-v.radius*Math.max(c.x,c.y,c.z),M=x;for(let{error:y,index:g}of d.userData.lod?.fine||[])g.count<M.count&&(y<=f||E>y*i)&&(M=g);M!==x&&(a.push(d,x),u.setIndex(M))}}function h(){for(;a.length;){let i=a.pop();a.pop().geometry.setIndex(i)}}return{add:m,mirror:p,main:h,list:r}}var nf=5e4,jh=e=>e.isInterleavedBufferAttribute?e.data:e,rf=e=>{let t=e.getWorldScale(new $);return Math.max(t.x,t.y,t.z)||1};function Kh(e,t){let n=new Set;for(let r of t){for(let a of Object.values(r.geometry.attributes))n.add(jh(a));r.geometry.index&&n.add(r.geometry.index)}let o=[];return e.traverse(r=>{r.isMesh&&r.geometry&&Object.values(r.geometry.attributes).some(a=>n.has(jh(a)))&&o.push(r)}),o}function Xh(e,t,{workerUrl:n,ratio:o=.2,error:r=.03,far:a=null,farOnly:s=[],keep:c=new Set}){return new Promise((m,p)=>{let h;try{h=new Worker(n,{type:"module"})}catch(v){p(v);return}let i=[],d=performance.now(),f=0,u=(v,E,M,y)=>{let g=v.geometry,S=g.index,w=g.attributes.position;if(!S||!S.array||!w||g.groups.length)return;let _=w.count,l=new Float32Array(_*3);for(let b=0;b<_;b++)l[b*3]=w.getX(b),l[b*3+1]=w.getY(b),l[b*3+2]=w.getZ(b);let z=new Uint32Array(S.array);i.push({id:f,o:v,level:E,before:z.length/3,n:_}),h.postMessage({id:f++,index:z,positions:l,target:Math.max(3,Math.floor(z.length*M/3)*3),error:y/rf(v),lock:E==="near"},[z.buffer,l.buffer])};for(let v of e)u(v,"near",v.userData.lightenRatio||o,v.userData.lightenError||r),a&&u(v,"far",a.ratio,a.error);if(a)for(let v of s)u(v,"far",a.ratio,a.error);if(!i.length){h.terminate(),m([]);return}let x=new Map;h.onerror=v=>{h.terminate(),p(v.error||new Error(v.message))},h.onmessage=({data:{id:v,index:E}})=>{if(x.set(v,E),x.size<i.length)return;h.terminate();for(let g of t)g.geometry.dispose();let M=new Map;for(let g of i){let S=x.get(g.id),w=new ge(g.n<=65536?new Uint16Array(S):S,1),_=g.o.userData.lod||(g.o.userData.lod={near:g.o.geometry.index,far:null,on:"near"});g.level==="near"?(g.o.geometry.setIndex(w),_.near=w):_.far=w;let l=M.get(g.o)||M.set(g.o,[g.o.name,g.before,g.before,g.before]).get(g.o);l[g.level==="near"?2:3]=S.length/3}for(let g of t)c.has(g.geometry)||ia(g,new Set);let y=[...M.values()];y.forEach(g=>g.push(Math.round(performance.now()-d))),m(y)}})}function P0(e){return e.filter(t=>t.geometry.index&&t.geometry.index.array&&t.geometry.attributes.position&&!t.geometry.groups.length).map(t=>{let n=t.geometry.attributes.position,o=n.count,r=new Float32Array(o*3);for(let a=0;a<o;a++)r[a*3]=n.getX(a),r[a*3+1]=n.getY(a),r[a*3+2]=n.getZ(a);return{o:t,positions:r,index:new Uint32Array(t.geometry.index.array),n:o,scale:rf(t)}})}function Yh(e,{workerUrl:t,ratio:n=.04,error:o=.4,fine:r=null,later:a=s=>s()}){return new Promise((s,c)=>{let m;try{m=new Worker(t,{type:"module"})}catch(f){c(f);return}let p=performance.now(),h=new Map,i=[];for(let f of e)if(f.before=f.index.length/3,n&&i.push({j:f,ratio:n,error:o}),r)for(let u of r.errors)i.push({j:f,ratio:0,error:u,fine:!0});let d=i.length;if(!d){m.terminate(),s([]);return}m.onerror=f=>{m.terminate(),c(f.error||new Error(f.message))},m.onmessage=({data:{id:f,index:u}})=>{let{j:x,error:v,fine:E}=i[f],M=new ge(x.n<=65536?new Uint16Array(u):u,1),y=h.get(x)||h.set(x,[x.o.name,x.before,0]).get(x),g=x.o.userData.lod||(x.o.userData.lod={near:x.o.geometry.index,far:null,on:"near"});if(E?((y.fine||={})[v]=u.length/3,u.length<g.near.count/2&&((g.fine||=[]).push({error:v,index:M}),g.fine.sort((S,w)=>S.error-w.error))):(g.far=M,y[2]=u.length/3),--d===0){if(m.terminate(),r)for(let{o:w}of e){let{near:_,fine:l}=w.userData.lod;l&&a(()=>cf(w,r.moving.includes(w)?l.at(-1).index:_))}let S=[...h.values()];S.forEach(w=>w.push(Math.round(performance.now()-p))),s(S)}},i.forEach(({j:f,ratio:u,error:x},v)=>{let E=i[v+1]?.j!==f,M=E?f.index:f.index.slice(),y=E?f.positions:f.positions.slice();m.postMessage({id:v,index:M,positions:y,target:Math.max(3,Math.floor(f.before*u)*3),error:x/f.scale,lock:!1},[M.buffer,y.buffer]),E&&(f.index=f.positions=null)})})}var I4=e=>{let t=e.getWorldScale(new $),n=Math.max(t.x,t.y,t.z);return n/Math.min(t.x,t.y,t.z)<1.01?null:t.toArray().map(o=>o/n)};function af(e){return e.filter(t=>(t.userData.lod?.near||t.geometry.index)?.array&&t.geometry.attributes.position&&!t.geometry.groups.length).map(t=>{let n=t.geometry,o=n.attributes.position.count,r=a=>{let s=new Float32Array(o*a.itemSize);for(let c=0,m=0;c<o;c++)for(let p=0;p<a.itemSize;p++)s[m++]=a.getComponent(c,p);return s};return{o:t,n:o,index:new Uint32Array((t.userData.lod?.near||n.index).array),positions:r(n.attributes.position),scale:rf(t),stretch:I4(t),attributes:Object.keys(n.attributes).filter(a=>a!=="position"&&!/^(_tree_id|_height|_phase|aDye|aCloth)$/.test(a)).map(a=>({name:a,size:n.attributes[a].itemSize,array:r(n.attributes[a])}))}})}function Fs(e,t=3e3,n=()=>!1){let o=new Map,r=[];e.traverse(s=>{s.isMesh&&o.set(s.geometry,(o.get(s.geometry)||0)+1)});let a=s=>{for(;s;s=s.parent)if(s.userData.graded)return!0;return!1};return e.traverse(s=>{let c=s.geometry;!s.isMesh||!s.frustumCulled||/grass/.test(s.name)||s.isSkinnedMesh||s.isInstancedMesh||s.isBatchedMesh||c.isInstancedBufferGeometry||Array.isArray(s.material)||!c.index||(s.userData.lod?.near||c.index).count<t*3||c.groups.length||c.morphAttributes.position||c.drawRange.start||c.drawRange.count!==1/0||s.onBeforeRender!==Jr.prototype.onBeforeRender||o.get(c)>1||c.userData.dynamic||s.userData.dynamic||s.userData.lod?.fine||Object.values(c.attributes).some(m=>m.isInstancedBufferAttribute||m.usage===ci)||a(s)||n(s)||r.push(s)}),r}function sf(e,{workerUrl:t,errors:n=[.003,.006,.01,.02],each:o=()=>{}}){return new Promise((r,a)=>{if(!e.length){r([]);return}let s;try{s=new Worker(t,{type:"module"})}catch(i){a(i);return}let c=[],m=performance.now(),p=0,h=()=>{let{o:i,index:d,positions:f,attributes:u,scale:x,stretch:v}=e[p];s.postMessage({mesh:{index:d,positions:f,attributes:u,scale:x,stretch:v,errors:n,keep:i.userData.keepThin??.5}})};s.onerror=i=>{s.terminate(),a(i.error||new Error(i.message))},s.onmessage=({data:i})=>{let d=e[p],f=d.o.userData.lod||={near:d.o.geometry.index,far:null,on:"near"},u=f.near.count,x=[d.o.name,d.index.length/3,u/3];i.forEach((v,E)=>{v.length>u/1.5||(u=v.length,x.push(u/3),(f.fine||=[]).push({error:n[E],index:new ge(d.n<=65536?new Uint16Array(v):v,1)}))}),c.push(x),o(d),d.index=d.positions=d.attributes=null,++p<e.length?h():(s.terminate(),c.ms=Math.round(performance.now()-m),r(c))},h()})}function cf(e,t){let n=null;e.userData.castIndex=t,e.onBeforeShadow=()=>{n=e.geometry.index,e.geometry.setIndex(t)},e.onAfterShadow=()=>{n&&e.geometry.setIndex(n),n=null}}function Zh(e=!1){let t=[],n=new Float64Array(16);return{add:o=>{t.push(o)},get waiting(){return t.length},look({matrixWorld:{elements:o}}){let r=0;for(let a=0;a<16;a++)r=Math.max(r,Math.abs(o[a]-n[a])),n[a]=o[a];if(e||r>.002)for(;t.length;)t.shift()()}}}function Or({at:e=80,back:t=65}){let n=[],o=new $,r=new $;function a(d){d.geometry.boundingSphere||d.geometry.computeBoundingSphere(),n.push(d)}let s=!1;function c(d){s=!1;for(let f of n){let u=f.userData.lod;if(!u||!u.far)continue;o.copy(f.geometry.boundingSphere.center).applyMatrix4(f.matrixWorld),f.getWorldScale(r);let x=o.distanceTo(d.position)-f.geometry.boundingSphere.radius*Math.max(r.x,r.y,r.z);u.on==="near"&&x>e?(f.geometry.setIndex(u.far),u.on="far",s=!0):u.on==="far"&&x<t&&(f.geometry.setIndex(u.near),u.on="near",s=!0)}}function m(d){return c(d),s}function p(){for(let d of n){let f=d.userData.lod;f&&f.far&&f.on==="near"&&d.geometry.setIndex(f.far)}}function h(){for(let d of n){let f=d.userData.lod;if(f&&f.far&&f.on==="near"){let u=f.drawn||f.near;d.geometry.index!==u&&d.geometry.setIndex(u)}}}function i(d,f,u=1/3){for(let x of n){let v=x.userData.lod;if(!v.fine)continue;o.copy(x.geometry.boundingSphere.center).applyMatrix4(x.matrixWorld),x.getWorldScale(r);let E=o.distanceTo(d.position)-x.geometry.boundingSphere.radius*Math.max(r.x,r.y,r.z),M=v.on==="far"?v.far:v.near;for(let{error:y,index:g}of v.fine)g.count<M.count&&E>(v.drawn===g?.9:1)*y*f/u&&(M=g);v.drawn=M,x.geometry.index!==M&&x.geometry.setIndex(M)}}return{add:a,update:m,meshes:n,mirror:p,main:h,eye:i}}var Yn=typeof WebAssembly=="object"&&uc.supported,Qo=Yn?uc:(await import("./meshopt_decoder_reference.module-4HGMMLP2.js")).MeshoptDecoder;Yn||console.warn("WebAssembly is unavailable here: the world decodes in plain JS (slower)");var zo="v883",mv="v797",pv,G4=new Promise(e=>{pv=e}),Fe=new URLSearchParams(location.search).has("dev");Fe&&document.body.classList.add("dev");var hv=Promise.resolve(E2).then(ld),Le=new URLSearchParams(location.search),No=matchMedia("(hover: none) and (pointer: coarse)").matches,Ke={lodOff:!1,lodRangeOff:!1,mirrorKeep:void 0,kuwLoop:!1,shadow:0,noMirror:!1,mirrorEveryFrame:!1,shadowEveryFrame:void 0,shadowHold:!1,mirrorHold:void 0,mirrorHoldMode:"direction",shadowCache:!0};window.KNOBS=Ke;Ke.slim=ou;var Se=(()=>{try{return new e1({powerPreference:No?"high-performance":"default",antialias:Le.has("aa"),preserveDrawingBuffer:Le.has("capture")})}catch(e){throw Gn("This browser could not start WebGL 2 for the island."),e}})();Se.debug.checkShaderErrors=Fe;var{WORLD_URL:vv,GLB_URL:xv,GLB_ABS:hf,GLB_BYTES:Qh,halfMeadow:U4,MEADOW_URL:V4,MEADOW_ABS:$4,MEADOW_SOURCE:ec,MEADOW_REST_URL:j4,MEADOW_REST_ABS:gv}=zu(Le,Fe,No&&Yn);window.WORLD_URL=vv;var vf=()=>import("./ktx2-loader-PES62OID.js"),xf=/island_world_phone/.test(xv)?vf():null;xf?.catch(()=>{});No&&$l(Se,4);h1(Se,{size:No?512:1024});Ku(Se,No?512:1024);var ti=Ch({onReport:z2,onEnd:()=>{Jo.readyAt||(Jo.readyAt=performance.now()),setTimeout(()=>document.body.classList.add("ready"),u0?1800:300)}}),K4=performance.now(),yv=(async()=>{let e=u0?await k2(hf,zo,Qh):null;return Ti({url:xv,abs:hf,blob:e,size:Qh,cache:!vv&&!Fe&&!e?"background":!1},(t,n)=>Pt({type:"progress",loaded:t,total:n}))})().catch(e=>(console.error("island_world.glb failed to load",e),Gn("The island could not load."),null));Kp(Se);Se.shadowMap.enabled=!0;Se.shadowMap.type=Pf;var jn=!No&&!Le.get("tier")&&!Le.has("capture")?await Uh({glContext:Se.getContext(),benchmarksURL:"./gpu-benchmarks"}).catch(()=>null):null,zf=!!(jn&&jn.type==="BENCHMARK"&&jn.tier<=1),X4=zf||!Yn;Yn||console.info("no WebAssembly (the JavaScript optimizer is blocked here): the light tier");jn&&console.info(`gpu: ${jn.gpu||"?"} rank ${jn.tier} (${jn.type})${jn.fps?" (~"+jn.fps+" fps in the table)":""}${zf?" - the light tier":""}`);var wv=!1,tn=lh({renderer:Se,q:Le,touchFirst:No,dev:Fe,knobs:Ke,mirrorTarget:()=>Po&&Po.userData.mirror,onDprChange:()=>{wv&&Zt.resize()},light:X4,hooks:{samples:e=>{let t=Zt.samples;return Zt.setSamples(e),t},kuwHalf:e=>{let t=Zt.kuwaharaHalf;return Zt.setKuwaharaHalf(e),t},bladeNear:e=>{let t=Js.value;return Js.value=e,Mi({near:e,far:rc.value,from:Kr.value.x,to:Kr.value.y,feet:ac.value}),t}}}),we=tn.memory,Jo=tn.TIER;we&&$l(Se,4);window.TIER=Jo;window.applyDpr=tn.applyDpr;Object.assign(Se.domElement.style,{display:"block",width:"100%",height:"100%",objectFit:"cover"});Se.setDrawingBufferSize(innerWidth,innerHeight,tn.fitDpr(tn.dpr));addEventListener("resize",tn.requestResize);Se.toneMapping=Gf;Se.outputColorSpace=rn;document.getElementById("app").appendChild(Se.domElement);var be=new En;Le.has("noorder")||mu(Ae,Se,be);var gf=null,Nt=Hp(),bv=e=>{let t=window.HOUSE_WALK;return t?.ajar?t.windows?.glass(e)||null:Xs?.from(e.position)?Xs:null},Y4=tp(be,Tn,Ke,bv,()=>bf,Nt,e=>Ke.storeys!==!1&&window.HOUSE_WALK?.ajar&&window.HOUSE_WALK.storeys?.from(e)||null,e=>gf?.from(e.position)?gf:null);be.background=new Ie("#8b95ab");be.fog=new t1("#98a0b2",900,3400);var Sv={value:null},oi={value:new $(.84,.242,.485).normalize()},kf={value:1},vr=await(window.GRIDS_FETCH||fetch("./world-grids.bin?v="+zo)).then(async e=>{if(!e.ok)throw new Error("world-grids.bin "+e.status);return cd(await e.arrayBuffer())}).catch(e=>{throw Gn("The island could not load."),e});gf=Np(vr.island);var Ia={...vr.profile,originalGround:vr.ground},ro=U1?V1(vr.island,.02,{trunk:Vt}):null,Mv=Ia.offsets[le.nodes.house],Xe={state:"idle",pending:!1,door:null,load:()=>{}},Dt={value:1};for(let e of Object.values(f0.views))for(let t of["eye","target"])e[t][1]+=Mv;var jr=[],tc={value:new c1().load("./interior-warm.webp?v="+mv)};we&&(tc.value.userData.halved=!0);jr.push(tc.value);tc.value.colorSpace=rn;var Xr=Le.has("capture")||matchMedia("(prefers-reduced-motion: reduce)").matches,Z4=!we&&(!Xr||Fe||Le.has("capture")),To=_1({scene:be,build:mv,phone:we&&!(Fe&&Le.get("phonesky")==="0"),visibleSun:oi,visibleSunOn:kf,billow:Z4,still:Xr,halve:e=>{we?ki(e,1024):Fe&&Le.get("sky")==="half"&&ki(e,1024)}});jr.push(To.panoTex);To.billowTex&&jr.push(To.billowTex);Sv.value=To.panoTex;window.SKY=To;var Ev=Th({canvas:Se.domElement}),{camera:xe,controls:Tf,heroFov:_v,HORIZON:Af,applyHorizon:oc,LOOKAT:Rf,setCamMode:zv,restoreHero:Lf,restoreDefault:kv}=Ev,Df=e=>(...t)=>(ct.release(),e(...t));window.LOOKAT=Df(Rf);window.restoreHero=Df(Lf);window.restoreDefault=Df(kv);var{COLLIDE:Wo,groundY:xt,registerBox:Jh,registerLine:Q4,buildGroundGrid:J4,collideCamera:Tv}=ih({camera:xe,grid:vr.island}),X0=Zp({groundY:xt});window.COLLIDE=Wo;window.groundY=xt;var en=ch({camera:xe,controls:Tf,groundY:xt,locked:()=>Xe.pending,canvas:Se.domElement,hud:document.getElementById("hud"),stickEl:document.getElementById("stick"),collideCamera:(e,t)=>{ct.holds()||Tv(e,t)},fov0:_v(innerWidth/innerHeight),touchFirst:No,onHeroKey:()=>{ct.release(),Lf()}});Ev.bindFly(en);var{FLY:xo,MOVE:yf,fly:Av,walk:Rv}=en;await new Promise(e=>setTimeout(e,0));var ko=zd({scene:be,camera:xe,groundY:xt,still:Xr,lightTier:we,wind:()=>Ot.gust.value});window.LIFE=ko;await new Promise(e=>setTimeout(e,0));var Lv=[],Y0=null,lf=(e,...t)=>{Y0?Y0[e](...t):Lv.push([e,t])},ey=()=>Lo(()=>import("./songbird-KDR32POK.js"),"the goldfinch").then(async({createSongbird:e})=>{let t=e({scene:be,camera:xe,groundY:xt,obstacles:Wo,still:Le.has("capture"),calm:Xr&&!Le.has("capture"),sunward:oi,visitor:()=>({seated:ct.state==="seated"&&!ct.place||_t?.seated,indoors:!!window.HOUSE_WALK?.walking,free:ti.state==="done"}),hour:()=>Xn?.dark?1:0});for(let[n,o]of Lv)t[n](...o);t.root.visible=t.shade.visible=!1;for(let n of[t.root,t.shade])await Se.compileAsync(n,xe,be);window.SONGBIRD=Y0=t}).catch(e=>console.warn("the goldfinch did not come",e));window.MOVE=yf;var ct=Wh({camera:xe,canvas:Se.domElement,FLY:xo,groundY:xt,trunk:()=>Wo.trunk,moving:()=>en.KEYS.w||en.KEYS.a||en.KEYS.s||en.KEYS.d||!!(yf.f||yf.r),enabled:()=>ti.state==="done"&&xo.on&&!Xe.pending,lens:(e,t,n)=>{Af.hold=1-e;{let o=window.HOUSE_WALK?.within?.08:Wo.close?Vl:1.5;xe.near=o+(n-o)*Math.min(1,e*2.4)}xe.fov=xo.fov0+(t-xo.fov0)*e,oc()},onChange:e=>{document.body.classList.toggle("seated",e),ct.place?(ct.place.dim(e),oy()):ty(e)}});Fe&&(window.OPENING=ti,window.SEAT=ct);var Xn=null,ev=null;function ty(e){if(Xn)return Xn.sit(e);!e||!Kn||(ev||=Lo(()=>import("./hours-MXC5CJYS.js"),"the hours").then(({createHours:t})=>{let n=[];return be.traverse(o=>{o.material?.name?.startsWith(le.prefixes.houseWindow)&&o.geometry.attributes.position.count===4&&n.push(o)}),t({renderer:Se,scene:be,camera:xe,sky:To,sea:Po,sun:$r,oilSun:dt,shadow:je,post:Zt,seat:ct,groundY:xt,panes:n,home:be.getObjectByName(le.nodes.house),house:()=>window.HOUSE_WALK,warpAt:yo.has("warp")?o=>Nv(o,js):null,life:ko,phone:we,still:Xr})}).then(t=>{Xn=t,Fe&&(window.HOURS=t),t.sit(!ct.place&&(ct.state==="in"||ct.state==="seated"))}).catch(t=>{ev=null,console.warn("the hours did not load",t)}))}var Z0=null,tv=null;function oy(){let e=ct.place;Kn&&(tv||=Lo(()=>import("./loft-sights-R5CABITK.js"),"the loft's sights").then(({createLoftSights:t})=>{Z0=t({renderer:Se,scene:be,camera:xe,sea:Po,post:Zt,groundY:xt,still:Xr,pose:e.pose(innerWidth/innerHeight),hour:()=>Xn?.turn??0,sails:()=>((Xn?.on?Xn.U.uDrift.value:0)+To.shift.value)*2*Math.PI,swell:To.grown,plate:To.panoTex}),Fe&&(window.LOFTDAY=Z0)}).catch(t=>{tv=null,console.warn("the loft's sights did not load",t)}))}var ff=null,ov=!1,uf=null,nv=!1;function ny(){let e=window.HOUSE_WALK?.foot>2.6;e&&!nv&&(nv=!0,Lo(()=>import("./loft-seat-5ER4TNFI.js"),"the seat in the loft").then(o=>{uf=o.loftSeat({walk:window.HOUSE_WALK,still:Xr,free:()=>ti.state==="done"&&!Xe.pending,taken:()=>!!_t?.busy||an().asks}),Fe&&(window.LOFTSEAT=uf)}).catch(o=>console.warn("no cushions to sit on",o)));let t=ct.place||(e?uf:null),n=(t||ct).far(xe.position);if(ff)return ff.near(n,t);ov||!(t||n<16&&ct.ready())||(ov=!0,Lo(()=>import("./bench-prompt-XFBJIW7L.js"),"the words by the bench").then(({createBenchPrompt:o})=>{ff=o({seat:ct,touch:No,taken:()=>!!_t?.busy||!!window.HOUSE_WALK?.walking||an().asks||!!document.querySelector(".seat-chip.on")})}).catch(o=>console.warn("no words by the bench",o)))}var Us=null,Ur=null,Os=[],Ks=[],Xt=[ko.insects.mesh,ko.insects.wings],wf,bf=[],Xs=null,N0=null,pr=Or({at:38,back:32}),V0=Or({at:54,back:51}),Vs=Or(we?{at:45,back:40}:{at:90,back:80}),wn=we&&Yn&&!Le.has("fulldetail")?[]:null,ry=we&&Yn&&!Le.has("fulldetail"),Vr=!we&&Yn&&!(Fe&&Le.get("mirrorlod")==="0")?[]:null,F0=Vr?$h({camera:xe,knobs:Ke}):null,rv=[.003,.01],Dv=Vr?Or({at:1/0,back:-1/0}):null,nc=we&&!Le.has("fullmeadow"),vo=[],Po=null,Kn=null,Bv=Hi(2.45,Ia),{WIND:Ot,Wind:Qs,Grass:Ft,Cloth:et}=Bh({islandTop:Bv,clothWorkerUrl:new URL("./cloth-worker.js?v="+zo,import.meta.url).href,syncCloth:Le.has("syncCloth"),field:we?[96,48]:[160,80]}),{Tree:Yt,TREE_VOLUME:O0,LEAF_CUTOUT:av,BARK_DECL:ay,BARK_GIRTH:sy,bleedLeafAtlas:iy}=_h({wind:()=>Qs,collide:Wo}),cy=fetch("./crown.bin?v="+zo).then(e=>e.ok?e.arrayBuffer():null).catch(()=>null),ly=fetch("./tree-foot.bin?v="+zo).then(e=>e.ok?e.arrayBuffer():null).catch(()=>null),fy={value:new Ie(.269,.1863,.1262)},sv=null,bn=null,Ga=Up(we?{keep:.4,mirrorKeep:.3,scale:Math.sqrt(.76/.4),mirrorScale:Math.sqrt(.76/.4),far:{keep:.3,from:30,to:90}}:{keep:1,mirrorKeep:.76,scale:1.1,mirrorScale:1.1}),rc={value:we?.06:.25},Kr={value:new ke(we?6:5,we?60:38)},Js={value:we?.2:1},Cv={value:we?2.04:1e3},ac={value:we?.26:0};Mi({near:Js.value,far:rc.value,from:Kr.value.x,to:Kr.value.y,feet:ac.value});var sc=eu[we?"phone":"desk"],Hv={value:new ke(...sc.bare)},Wv={value:new yt(...sc.kin)},uy={value:new ke(...sc.rise)};vc(sc.bare);Fe&&(window.NEARGRASS={BARE:Hv,KIN:Wv,setBare:vc,near:e=>{Js.value=e,Mi({near:e,far:rc.value,from:Kr.value.x,to:Kr.value.y,feet:ac.value})}});var $0=we?Vp({near:.6,far:.3,from:40,to:90}):null,Vn=we?Or({at:80,back:65}):null,j0=we?Or({at:1/0,back:-1/0}):null,qs=null,$s=Zh(Le.has("capture"));window.CROWN=bn;var hr={level:{value:.02}};U2(hv,hr.level);var js=new Qe,dt=oi,je={map:{value:null},matrix:{value:new ze},size:{value:new ke(2048,2048)},on:{value:0},lite:{value:we&&!Le.has("fulldetail")&&!(Fe&&Le.get("shlite")==="0")?1:0}},Pv={value:0},Q0={value:1},Bf={value:we?.35:.25},Sf={c:{value:new $},h:{value:new $(1,1,1)}},Oa=null,Zo={c:{value:new yt(0,0,1,0)},half:{value:new ke(0,0)},hc:{value:new yt(0,0,1,0)},hh:{value:new ke(0,0)}};function Nv(e,t){let n=[.6436,-.7654],o=[-.7654,-.6436],r=e.x+1.75,a=e.z+4.387,s=r*n[0]+a*n[1],c=r*o[0]+a*o[1],m=t.max.y-t.min.y,p=Math.min(1,Math.max(0,(e.y-t.min.y)/m)),h=(y,g,S)=>{let w=Math.min(1,Math.max(0,(S-y)/(g-y)));return w*w*(3-2*w)},i=s/6.87,d=c/4.63,f=y=>Math.min(1.2,Math.max(-1.2,y)),u=-.16*(1-i*i)*h(.45,1,p)+.045*Math.sin(i*5.1+1.3)*h(.4,.62,p),x=.055*p*(.6+.4*Math.sin(i*2.3+.7))*f(d),v=.04*p*(.6+.4*Math.sin(d*2.9+2.1))*f(i),E=o[0]*x+n[0]*v+.018*Math.sin(e.y*1.7+s*.9)*p,M=o[1]*x+n[1]*v+.018*Math.sin(e.y*1.3+c*1.1)*p;return new $(E,u,M)}var dy={value:Hr.points.slice(0,-1).map((e,t)=>new yt(...e,...Hr.points[t+1]))},my=`
  varying vec2 vEntryRest;
  varying float vBladeH;

  uniform mat4 uShMatrix;
  varying vec4 vShCoord;
  ${hs}
  ${r0}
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
  const float ISLAND_TOP = ${Bv.toFixed(2)};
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
`,iv=`varying float vBladeSide, vBladeNear, vBladeAlong, vGust; varying vec3 vBladeW, vDeep;
`,py=`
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
  #endif`,hy=we?`
  vDeep=mix(mix(vec3(1.26,1.27,1.24),vec3(.99,1.01,.95),clamp(vBladeH,0.,1.)),vec3(.90,.92,.93),smoothstep(45.,110.,length(cameraPosition.xz-vEntryRest)))*mix(mix(vec3(.46,.76,1.02),vec3(.94,1.10,1.10),turfMass(vEntryRest,.10)),vec3(1.),smoothstep(58.,86.,length(cameraPosition.xz-vEntryRest)));`:`
  { float off_=length(cameraPosition.xz-vEntryRest), near_=1.-smoothstep(16.,40.,off_), here_=1.-smoothstep(58.,86.,off_); vDeep=vec3(.90,.92,.93);
  if(near_>0.){ vec2 q=vEntryRest; float hill=turfMass(q,.10), open_=smoothstep(.02,mix(.92,.56,hill),clamp(vBladeH,0.,1.));
    vDeep=mix(vDeep,mix(mix(vec3(.38,.51,.58),vec3(.94,.97,.97),smoothstep(.22,.46,(cameraPosition.y-1.)/max(off_,1.))),mix(vec3(.96,.98,.97),vec3(1.04,1.06,1.03),hill),open_)*mix(.93,1.30,smoothstep(4.,27.,off_)),near_); }
  if(here_>0.)vDeep*=mix(vec3(1.),mix(vec3(.46,.76,1.02),vec3(.94,1.10,1.10),turfMass(vEntryRest,.10)),here_); }`,vy="diffuseColor.rgb *= 1. + vGust * vec3(.62, .52, .30) * (.30 + .70 * smoothstep(.10, .80, vBladeH));";function qr(e,t,n=!1,o=[1,1,1],r=!1,a=!1,s=!1,c=null){let[m,p,h]=o.map(i=>i.toFixed(4));e.onBeforeCompile=i=>{(t==="blade"||t==="tree")&&(i.uniforms.uGardenBrush=Io()),i.uniforms.uWt=Ot.t,t==="blade"&&(i.uniforms.uWindMean=Ot.spd,i.uniforms.uGustDir=Ot.gust,i.vertexShader=`uniform float uWindMean; uniform vec3 uGustDir;
`+i.vertexShader),t==="tree"&&c&&Object.assign(i.uniforms,c),i.uniforms.uMirror=Pv,i.uniforms.uLod=Q0,i.uniforms.uLodFar=rc,i.uniforms.uLodNear=Js,i.uniforms.uLodFeet=ac,i.uniforms.uLodRamp=Kr,i.uniforms.uWidenMax=Cv,i.uniforms.uBare=Hv,i.uniforms.uKin=Wv,i.uniforms.uRise=uy,i.uniforms.uMirrorKeep=Bf,i.uniforms.uMirrorScale=nu,i.uniforms.uStepC=Zo.c,i.uniforms.uStepHalf=Zo.half,i.uniforms.uHouseC=Zo.hc,i.uniforms.uHouseHalf=Zo.hh,ro&&(t==="blade"||t==="petal")&&(Object.assign(i.uniforms,ro.uniforms),i.vertexShader=or+zn+(t==="blade"?xi:"")+i.vertexShader,i.fragmentShader=or+zn+i.fragmentShader),t==="tree"&&(i.vertexShader=i.vertexShader.replace("#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )","#if 1")),t==="tree"&&n&&(i.vertexShader=lm+i.vertexShader.replace("#include <beginnormal_vertex>",`#include <beginnormal_vertex>
 objectNormal=leafMotion()*objectNormal;`)),t==="tree"&&(i.vertexShader=kd+i.vertexShader.replace("#include <defaultnormal_vertex>",`objectNormal=trunkRotation(treeAnchor(${n?"_leaf_pivot":"position"}).y)*boughRotation()*shootRotation()*objectNormal;
#include <defaultnormal_vertex>`)),t==="blade"&&n&&(i.vertexShader=`#define HAS_HEIGHT
attribute float _height;
`+i.vertexShader),t==="petal"&&n&&(i.vertexShader=`#define HAS_FLOWER_FLEX
attribute float _flower_flex;
`+i.vertexShader),t==="petal"&&a&&(i.fragmentShader=`varying float vFlowerForm, vFlowerTone; varying vec2 vFlowerUV;
`+i.fragmentShader.replace("#include <map_fragment>",""),i.vertexShader=`attribute float flowerForm, flowerWind, flowerTone; varying float vFlowerForm, vFlowerTone; varying vec2 vFlowerUV;
`+i.vertexShader,i.vertexShader=`#define HAS_FLOWER_ROOT
attribute vec3 _flower_root;
`+i.vertexShader),t==="cut"&&(i.vertexShader=Ur.CUT_VERT+i.vertexShader,i.fragmentShader=Ur.CUT_FRAG+Ur.CUT_GLSL+i.fragmentShader.replace("#include <map_fragment>","")),t==="blade"&&r&&(i.vertexShader=`#define HAS_PHASE
attribute float _phase;
`+i.vertexShader),t==="blade"&&a&&s?(i.vertexShader=`#define HAS_ROOT
#define ROOT_REL
attribute vec4 _root3q;
uniform vec3 uRootC, uRootH;
#define _root3 (uRootC + uRootH * _root3q.xyz)
#define _root (_root3.xz)
`+i.vertexShader,i.uniforms.uRootC=Sf.c,i.uniforms.uRootH=Sf.h,i.vertexShader=i.vertexShader.replace("attribute float _height;",`attribute vec4 _height4;
#define _height (_height4.x)`)):t==="blade"&&a&&(i.vertexShader=`#define HAS_ROOT
attribute vec2 _root;
`+i.vertexShader),i.uniforms.uGrassLean=Ft.uLean,i.uniforms.uGrassFlut=Ft.uFlut,i.uniforms.uGrassTex=Ft.uTex,i.uniforms.uGrassMin=Ft.uMin,i.uniforms.uGrassSize=Ft.uSize,i.uniforms.uTrunk=Yt.uTrunk,i.uniforms.uBranch=Yt.uBranch,t==="tree"&&(i.uniforms.uGustDir=Ot.gust),i.uniforms.uTreeBase=Yt.uBase,i.uniforms.uTreeH=Yt.uHeight,i.uniforms.uFlutter=Yt.uFlutter,i.uniforms.uTreeC=Yt.uCentre,i.uniforms.uTreeW=Yt.uWidth,i.uniforms.uLeafScale=Ga.uniforms.uLeafScale,i.uniforms.uShMatrix=je.matrix,i.uniforms.uShMap=je.map,i.uniforms.uShSize=je.size,i.uniforms.uShOn=je.on,i.uniforms.uShLite=je.lite,(t==="blade"||t==="petal"||t==="cut")&&(Object.assign(i.uniforms,X0.uniforms),i.vertexShader=`#define HAS_PART
`+R0()+i.vertexShader),t==="blade"&&(i.uniforms.uBladeSun=dt,i.vertexShader=`#ifndef BLADE_FAR
#define BLADE_NEAR
#endif
`+iv+vs+i.vertexShader,i.fragmentShader=iv+`uniform vec3 uBladeSun;
#ifdef SHADE_AT_POINTS
varying float vShade;
#endif
`+i.fragmentShader),t!=="tree"&&(i.uniforms.uRearEntry=dy,i.uniforms.uRearEntryBounds={value:new yt(Math.min(...Hr.points.map(d=>d[0]))-.6,Math.min(...Hr.points.map(d=>d[1]))-.6,Math.max(...Hr.points.map(d=>d[0]))+.6,Math.max(...Hr.points.map(d=>d[1]))+.6)},i.vertexShader=`uniform vec4 uRearEntry[8];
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
        ${t==="petal"&&ro?`
        #ifdef LOOK_GROUND
        vec2 rootDelta=vEntryRest-uTreeFoot;
        if(dot(rootDelta,rootDelta)<2.62) discard;
        if(groundMask(vEntryRest).r>.004 && footTraffic(vEntryRest).g>.128) discard;
        #endif
        #ifdef LOOK_LAWN


        if(fract(sin(dot(floor(vEntryRest*8.),vec2(12.99,78.23)))*43758.55) < .64*smoothstep(45.,110.,length(cameraPosition.xz-vEntryRest))) discard;
        #endif
        `:""}
        ${t==="cut"?Ur.CUT_PAINT:""}
        ${t==="petal"?`${Lu}



        diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.44,.40,.23),.68*smoothstep(42.,110.,length(cameraPosition.xz-vEntryRest)));`:""}
        #include <alphatest_fragment>`),i.fragmentShader=co+i.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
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
         ${py}
         diffuseColor.rgb*=vDeep;
         ${vy}
         `:""} ${t==="cut"?"":`{
#ifdef SHADE_AT_POINTS
 float msh = vShade;
#else
 float msh = meadowShadow();
#endif
 diffuseColor.rgb *= sceneTurfLight(msh) * sceneTurfTint(msh); ${t==="blade"?"diffuseColor.rgb = sceneTurfSoft(diffuseColor.rgb);":""} }`}`)),i.vertexShader=my+i.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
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

        vBladeAlong=length(transformed*vec3(${m}, ${p}, ${h}))*(1.+.78*(1.-hem));
        #endif
        #ifdef LOOK_GROUND
        transformed.y += footSink / ${p};
        #endif
        transformed += _root3 / vec3(${m}, ${p}, ${h});
        #endif
        vec3 wpos = (modelMatrix * vec4(transformed, 1.0)).xyz;
        vEntryRest = wpos.xz;
        ${t==="tree"?`vec3 anchor=treeAnchor(${n?"_leaf_pivot":"wpos"});
             ${n?"transformed.xyz = _leaf_pivot + 1.06 * uLeafScale * (leafMotion()*(wpos-_leaf_pivot));":""}
             transformed.xyz=moveTrunk(moveBranch(transformed.xyz),anchor);`:`vec4 fld = texture2D(uGrassTex, (wpos.xz - uGrassMin) / uGrassSize);
             vec2 lean = fld.rg;
             float spd = fld.b;





             ${t==="cut"?Ur.cutSway(m,p,h):t==="petal"?`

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
                   transformed+=right*(sign(uv.x-.5)*halfWidth)/vec3(${m},${p},${h});
                 }
                 dspW+=vec2(cos(seed*6.28),sin(seed*6.28))*.017;


                 float curve = 4.*flex*(1.-flex);
                 dspW *= flex;
                 dspW += vec2(cos(seed*6.28),sin(seed*6.28))*(.009+.013*variation)*curve;
                 #ifdef HAS_FLOWER_ROOT
                 dspW*=flowerWind;
                 #endif
                 #endif
                 transformed.y -= 0.6 * dot(dspW,dspW) / ${p};
                 vec2 dsp = dspW / vec2(${m}, ${h});`:`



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
                 transformed.y-=hf*.72*.78*compressed/${p};
                 hf*=1.-.78*compressed;

                 vec2 homeDelta=wpos.xz-vec2(-1.75014,-4.38657);
                 vec2 homeLocal=vec2(dot(homeDelta,vec2(.6436,-.7654)),dot(homeDelta,vec2(-.7654,-.6436)));
                 vec2 outside=max(abs(homeLocal)-vec2(6.45,4.26),vec2(0.));
                 float foundation=1.-smoothstep(.25,2.4,length(outside));
                 transformed.y-=hf*.72*.43*foundation/${p};
                 hf*=1.-.43*foundation;
                 #endif
                 vBladeH = hf;
                 ${t==="blade"?hy:""}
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
                   keep = mix(1.0, mix(uLodFeet, keep, smoothstep(${hc[0].toFixed(1)}, ${hc[1].toFixed(1)}, lodDist)), uLod);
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
                 transformed.x += fromRoot.x / ${m};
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
                 transformed.y -= (hgt - sqrt(max(hgt * hgt - dot(dspW, dspW), 0.0))) / ${p};
                 vec2 dsp = dspW / vec2(${m}, ${h});`}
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
      }`)},(t==="blade"||t==="petal"&&a)&&(e.alphaToCoverage=!0),e.needsUpdate=!0}var ei=Math.min(2,Math.max(1,Math.floor((navigator.hardwareConcurrency||4)/4)));Qo.useWorkers?.(ei);var Mf=1,xy=()=>{Mf++===0&&Qo.useWorkers?.(ei);let e=!0;return()=>{e&&--Mf===0&&Qo.useWorkers?.(0),e=!1}},Fv=new MessageChannel,Ov=[];Fv.port1.onmessage=()=>Ov.shift()();var $n=()=>new Promise(e=>{Ov.push(e),Fv.port2.postMessage(0)}),Ef=0,Is=async e=>{performance.now()-Ef<4||(e&&Pt(e),await $n(),Ef=performance.now())},Re={t0:K4,tiles:0};if(Fe){let e=(t,n,o)=>{let r=t[n];r&&(t[n]=function(...a){let s=performance.now();Re[o+"First"]||(Re[o+"First"]=s),Re[o+"N"]=(Re[o+"N"]||0)+1;let c=r.apply(this,a);return c&&c.then?c.then(m=>(Re[o+"Last"]=performance.now(),m)):c})};e(Qo,"decodeGltfBufferAsync","meshopt"),e(window,"createImageBitmap","bitmap")}var J0=new vi().setMeshoptDecoder(Qo),Ys=xf?new(await xf).KTX2Loader().setWorkerLimit(ei).setTranscoderPath(new URL("./basis/",location.href).href).detectSupport(Se):null;Ys&&(J0.setKTX2Loader(Ys),Ys.init());var at=Le.get("fish")!=="0"?cm({scene:be,time:Ot.t,light:e=>Mo(e,dt,je,Dt)}):null;at&&Xt.push(at.group);var _t=null,K0=await yv;yv=null;Pt({type:"stage",stage:"decoding"});Re.fetched=performance.now();var gy=Fe&&Le.has("meadowrest")&&!ec&&!nc,qv=nc&&!ec?U4():{url:V4,abs:$4},Iv=()=>Promise.all([Ti({...qv,cache:"background"},()=>{}),gy?Ti({url:j4,abs:gv,cache:"background"},()=>{}):null]);async function cv([e,t],n){Re.meadowFetched=performance.now();let o={rest:t,twins:t?0:nc?M0:65536,workerUrl:new URL("./meadow-worker.js?v="+zo,import.meta.url).href,workers:n},r=ec?J0:new vi().register(a=>o.plugin=new D0(a,o));try{let a=await r.parseAsync(e,"./");return o.plugin&&(Re.meadowDecode=Math.round(o.plugin.ms)),Re.meadowParsed=performance.now(),a}finally{o.rest=null}}var q0,qa=K0&&Iv();qa&&qa.catch(()=>{});K0&&J0.parse(K0,"./",async e=>{K0=null,Re.parsed=performance.now(),!ec&&typeof Worker<"u"&&navigator.hardwareConcurrency>=4&&(navigator.deviceMemory||4)>=4&&!Le.has("interior")&&!navigator.connection?.saveData&&(q0=qa.then(l=>cv(l,1)),q0.catch(()=>{}),qa=null),await G4,Pt({type:"stage",stage:"building",frac:0}),await $n();let t=e.scene;e=null,Td(t,Ae,Ia);let n=t.getObjectByName(le.nodes.house);n?.updateWorldMatrix(!0,!1);let o=n?.matrixWorld.clone().invert().elements,r={},a=new Map;{let l=[];t.traverse(z=>{z.isMesh&&z.userData.lodOf!==void 0&&l.push(z)});for(let z of l){let b=a.get(z.userData.lodOf)||{};z.userData.error?(b.fine||=[]).push({error:z.userData.error,index:z.geometry.index}):b[z.userData.lodLevel]=z.geometry.index,a.set(z.userData.lodOf,b),z.removeFromParent()}l.length&&console.info(`phone levels: ${a.size} meshes baked in the file - no simplifier`)}let s=l=>{let z=l;for(;z.parent;)z=z.parent;return z},c=async l=>{if(!l.isMesh)return;let z=l.geometry.userData&&l.geometry.userData.quant;if(z&&!l.geometry.userData.dequantized){l.geometry.userData.dequantized=!0;let ne=performance.now();for(let[se,ee]of Object.entries(z)){let te=performance.now(),G=se==="POSITION"?"position":se==="TEXCOORD_0"?"uv":se.startsWith("TEXCOORD_")?"uv"+se.slice(9):se.toLowerCase(),F=l.geometry.attributes[G];if(!F)continue;let P=F.isInterleavedBufferAttribute?F.data.array:F.array;if(!(P instanceof Int16Array))continue;let q=F.itemSize,j=F.count,ce=new Float32Array(j*q),de=F.isInterleavedBufferAttribute?F.data.stride:q,pe=F.isInterleavedBufferAttribute?F.offset:0,K=ee.c,ie=ee.h.map(ue=>ue/32767);for(let ue=0;ue<j;ue+=16384){ue&&await Is();let ye=Math.min(j,ue+16384);for(let ve=ue,Te=pe+ue*de;ve<ye;ve++,Te+=de)for(let Me=0;Me<q;Me++){let Be=P[Te+Me];ce[ve*q+Me]=K[Me]+ie[Me]*(Be<-32767?-32767:Be)}}l.geometry.setAttribute(G,new ge(ce,q)),Fe&&(Re.dequantDetail=Re.dequantDetail||[]).push([l.name,se,+(performance.now()-te).toFixed(1),F.isInterleavedBufferAttribute?"IL":"BA"])}let Z=l.material?.name;if(Z===le.materials.houseRoofBoards&&xm(l.geometry.attributes.position),Z===le.materials.houseRoofBoards&&(t2(l.geometry),e2(l.geometry)),(Z===le.materials.houseRoofBoards||Z===le.materials.houseRoofEdgeTrim||Z?.startsWith(le.prefixes.housePlaster))&&Jm(l.geometry.attributes.position),Z?.startsWith(le.prefixes.housePlaster)){let se=M2(l.geometry);Fe&&se&&(Re.posts=se),S2(l.geometry,ge)}let oe=performance.now();l.geometry.boundingBox=null,l.geometry.boundingSphere=null,l.geometry.attributes._tree_id||l.geometry.computeBoundingSphere(),Fe&&(Re.dequant=Re.dequant||[]).push([l.name,Math.round(performance.now()-ne),"sphere",Math.round(performance.now()-oe)])}if(l.material?.name?.endsWith(le.substrings.oil)){if(!bn){l.visible=!1;return}l.geometry=l.material.name.includes(le.substrings.leaf)?bn.leaf:bn.wood;for(let ne=l;ne&&ne!==t;ne=ne.parent)ne.position.set(0,0,0),ne.quaternion.identity(),ne.scale.set(1,1,1),ne.updateMatrix();l.updateWorldMatrix(!0,!1)}if(l.name.includes(le.substrings.clothes)){let ne=l.geometry.attributes.normal;if(ne&&!(ne.array instanceof Float32Array)){let Z=new Float32Array(ne.count*3);for(let oe=0;oe<ne.count;oe++)for(let se=0;se<3;se++)Z[oe*3+se]=ne.getComponent(oe,se);l.geometry.setAttribute("normal",new ge(Z,3))}}if(l.name.includes(le.substrings.bench)){l.position.set(26.8,l.position.y,-2.3),l.updateWorldMatrix(!0,!1),l.geometry.dispose();let ne=l.matrixWorld.elements,Z=l.scale;l.geometry=dm(Z,we,(oe,se)=>xt(ne[0]*oe/Z.x+ne[8]*se/Z.z+ne[12],ne[2]*oe/Z.x+ne[10]*se/Z.z+ne[14])-ne[13])}l.name.includes(le.substrings.clothes)&&Z2(l,xt),l.material?.name===le.materials.pier&&(l.geometry.dispose(),l.geometry=X2(we)),l.material?.name===le.materials.boat&&(l.geometry.dispose(),l.geometry=I2(we));let b=l.material,k=b&&(b.emissiveMap||b.map)||null;k&&(k.colorSpace=rn,l.userData.uniformPlaster=!!b?.name?.startsWith(le.prefixes.housePlaster),b?.name?.startsWith(le.prefixes.housePart)&&(k.anisotropy=Math.min(8,Se.capabilities.getMaxAnisotropy()))),yo.has("warp")&&b?.name?.startsWith(le.prefixes.housePart)&&(l.userData.houseWarp=!0,l.updateWorldMatrix(!0,!1),l.geometry.boundingBox||l.geometry.computeBoundingBox(),js.union(l.geometry.boundingBox.clone().applyMatrix4(l.matrixWorld))),l.geometry.attributes.color_1&&(l.geometry.setAttribute("color",l.geometry.attributes.color_1),l.geometry.deleteAttribute("color_1"));let T=!!l.geometry.attributes.color,B=!!b?.name?.includes(le.substrings.bark),W=!!b?.name?.includes(le.substrings.leaf),D=!!b?.name?.endsWith(le.substrings.oil)&&(B||W);D&&W&&(k=Ad());let H=Object.keys(le.pictures).find(ne=>k?.name===le.pictures[ne]);H&&(k=Ld(H),k.anisotropy=Math.min(8,Se.capabilities.getMaxAnisotropy()));let R=W,A=!R&&b&&b.name&&b.name.includes(le.substrings.petal);if(l.name===le.nodes.water){Kn=wh({renderer:Se,camera:xe,scene:be,memoryTier:we,time:Ot.t,shadow:je,boatWaterline:hv,sun:dt,dev:Fe&&Le.get("wdev")?Le.get("wdev").split(","):[],ground:ro,mirror:{MIRROR:Pv,MIRROR_KEEP:Bf,LOD:Q0,knobs:Ke,applyBladeLod:xc,skip:vo,leaf:Ga,holdFrame:()=>(_f&1)===1,lods:Vn||F0}}),Po=Kn.mesh,ko.setRipples(Kn.ripples),l.visible=!1,l.userData.replaced=!0;return}let L=new wt({map:k,vertexColors:R||B?T:T&&!k,side:Ze,fog:!0});L.name=b?.name||"",b?.name===le.materials.pier&&Y2(L,hr.level),b?.userData.tint&&L.color.setRGB(...b.userData.tint);let C=b?.name===le.materials.housePaintRetint||b?.name===le.materials.houseRearDoor;if((C||b?.name?.startsWith(le.prefixes.houseWindow)&&l.geometry.attributes.position.count===4)&&(l.geometry.boundingBox||l.geometry.computeBoundingBox(),Yu(l.geometry.boundingBox,C)),(b?.name===le.materials.boat||b?.name===le.materials.rope)&&$2(L,l,b.name===le.materials.rope),b?.name===le.materials.rope&&vo.push(l),!k&&!T&&b&&L.color.copy(b.emissive&&b.emissive.getHex()?b.emissive:b.color),(A||R)&&(l.renderOrder=1),R&&(l.userData.treeCards=!0),B&&(l.userData.treeBark=!0),R&&(L.alphaTest=.5,L.transparent=!1,k||console.warn("tree cards: no atlas texture in the GLB")),b?.name?.startsWith(le.prefixes.houseWindow)){l.geometry.boundingBox||l.geometry.computeBoundingBox();let ne=Vu(l.geometry.boundingBox);l.geometry.attributes.position.count>4&&(L.polygonOffset=!0,L.polygonOffsetFactor=1,L.polygonOffsetUnits=0,l.renderOrder=.5),L.onBeforeCompile=Z=>{Z.uniforms.uWindowSky=Sv,Z.uniforms.uSkyShift=To.shift,Z.uniforms.uSkyNear=To.near,Z.uniforms.uVisibleSun=oi,Z.uniforms.uVisibleSunOn=kf;let oe=f0.materials[b.name]||{reflection:1,blur:1};Z.uniforms.uGlazing={value:new ke(oe.reflection,oe.blur)},Z.uniforms.uRoomPaint=tc,Z.uniforms.uWoodTile=Gt,Z.uniforms.uDrape={value:ne},Z.uniforms.uRoomSettings={value:new ke(oe.interior||0,oe.roomVariation||0)},Z.uniforms.uBlindOpening={value:oe.blindOpening||0},Z.uniforms.uFrontDaylight={value:oe.frontDaylight||0},Z.uniforms.uRoomSun=dt,Z.uniforms.uFrontGlazing={value:oe.frontGlazing||0},Z.uniforms.uSideCurtains={value:oe.sideCurtains||0},Z.uniforms.uGlazingLift={value:oe.lift||0},Z.vertexShader=`varying vec3 vGlassWorld; varying vec3 vGlassNormal; varying vec2 vGlassUv;
`+Z.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
          vGlassWorld = (modelMatrix * vec4(position, 1.0)).xyz;
          vGlassNormal = inverseTransformDirection(normalize(normalMatrix * normal), viewMatrix);
          vGlassUv = uv;`),Z.fragmentShader=S1+M1+E1+ju+wo+`float wcNoise(vec2 p){ vec2 i=floor(p), f=fract(p); f=f*f*(3.-2.*f); float a=fract(sin(dot(i,vec2(12.9898,78.233)))*43758.5453), b=fract(sin(dot(i+vec2(1.,0.),vec2(12.9898,78.233)))*43758.5453), c=fract(sin(dot(i+vec2(0.,1.),vec2(12.9898,78.233)))*43758.5453), d=fract(sin(dot(i+vec2(1.,1.),vec2(12.9898,78.233)))*43758.5453); return mix(mix(a,b,f.x),mix(c,d,f.x),f.y); }
uniform sampler2D uWindowSky,uRoomPaint; uniform vec2 uGlazing,uRoomSettings; uniform float uDrape,uBlindOpening,uFrontDaylight,uFrontGlazing,uSideCurtains,uGlazingLift; uniform vec3 uRoomSun; varying vec3 vGlassWorld; varying vec3 vGlassNormal; varying vec2 vGlassUv;
`+Z.fragmentShader.replace("#include <opaque_fragment>",`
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
          ${yo.has("house")?`{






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
            ${$u}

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
            float detail=(1.-smoothstep(.011,.05,max(fwidth(q.x),fwidth(q.y))));
            float lip=1.-smoothstep(.003,.012,abs(edge-.014));
            float bar=1.-smoothstep(.004,.064,top);
            glassC*=1.-detail*(.29*bar+.22*(1.-smoothstep(.0,.032,edge)));
            glassC+=detail*lip*(.065+.22*refl)*mix(vec3(.82,.85,.94),sky,.31);
            float bead=1.-smoothstep(.001,.008,abs(edge+.009));
            outgoingLight*=1.-detail*.34*(1.-smoothstep(.002,.013,abs(edge)));
            outgoingLight+=vec3(.13,.098,.054)*bead*detail*(.62+.38*fold);
            {
              vec2 g_=vec2(q.x*.85,q.y*1.15); float level_=max(step(q.y,.056),step(.937,q.y)); level_=max(level_,step(abs(q.y-.507),.03)); outgoingLight=mix(woodPaint(vec3(.150,.092,.048),mix(g_.yx,g_,level_),floor(wid*7.)+level_,0.,length(vec2(dFdx(g_.x),dFdy(g_.y))))*(.62+.62*max(0.,facing)),outgoingLight,px*py); }
            outgoingLight=mix(outgoingLight,glassC,px*py); }`:""}
          #include <opaque_fragment>`)},L.customProgramCacheKey=()=>"painted-window-glass-v368d",va(L)}l.userData.uniformPlaster&&Zm(L,Ae,bl,dt,je,co,Dt);let N=!!b?.name?.startsWith(le.prefixes.houseChimney),V=!!b?.name?.startsWith(le.prefixes.houseFlashing);N&&(l.geometry.dispose(),l.geometry=L1(we)),(N||V)&&Em(L,Ae,dt,je,co,Dt,V);let U=l.name.includes(le.substrings.bench);U&&pm(L,dt,je,co,Dt);let Q=!!b?.name?.startsWith(le.prefixes.houseGarden);if(Q&&Ji(L,dt,je,co,Dt,null,b.name===le.materials.doorStep),b?.name?.startsWith(le.materials.houseSillFlowers)&&(l.visible=!1,l.userData.replaced=!0),l.material=L,l.userData.basic=L,l.userData.oilTree=D,l.userData.keepPainted=Q||U||N||V||l.userData.uniformPlaster||T&&!k||A||!D&&(B||W),Os.push(l),Cm(l.name,b?.name)){if(l.castShadow=!(we&&(B||l.name.includes(le.substrings.clothes))),l.receiveShadow=!0,we&&(B||l.name.includes(le.substrings.clothes))&&vo.push(l),we&&B&&(l.userData.lightenRatio=.1,l.userData.lightenError=.06),we&&l.name.includes(le.substrings.clothes)&&(l.userData.lightenRatio=.3),l.name.includes(le.substrings.house)?(Jh(l,Wo.pad,"house"),ct.addOccluder(l)):l.name.includes(le.substrings.bench)&&Jh(l,Wo.pad),l.name.includes(le.substrings.bench)){let ne=new $(1,0,0).transformDirection(l.matrixWorld),Z=new $(0,0,1).transformDirection(l.matrixWorld),oe=l.geometry.boundingBox.getCenter(new $).applyMatrix4(l.matrixWorld),se=l.geometry.attributes.position,ee=new $,te=-1e9;for(let F=0;F<se.count;F++)te=Math.max(te,ee.fromBufferAttribute(se,F).applyMatrix4(l.matrixWorld).y);let G=new Map;for(let F=0;F<se.count;F++){if(ee.fromBufferAttribute(se,F).applyMatrix4(l.matrixWorld),ee.y<te-.12)continue;let P=ee.clone().sub(oe).dot(ne),q=Math.round(P/.05),j=G.get(q);(!j||ee.y>j.y)&&G.set(q,{a:q*.05,y:ee.y,f:ee.clone().sub(oe).dot(Z)})}lf("setPerch",{c:oe,along:ne,front:Z,bins:[...G.values()].sort((F,P)=>F.a-P.a)})}else l.name.includes(le.substrings.clothes)&&Q4(l,ah);l.name.includes(le.substrings.bench)&&ct.addBench(l)}else l.receiveShadow=!0;if(D&&W&&(l.receiveShadow=!0),l.name===le.nodes.meadow||l.parent?.name===le.nodes.meadow){let ne=s(l).getObjectByName(le.nodes.meadowTable);if(!(ne&&(ne.geometry||ne.children[0]?.geometry))){console.warn("meadow repack: no WEB_meadow_table");return}return _p({o:l,mat:L,name:b?.name,table:ne,meshes:Os,homeInverse:o,groundY:xt,ground:ro,footprint:at?.footprint,half:nc,maxWidth:Cv.value,knobs:Ke,rootQuant:Sf,windify:qr,breathe:Is,expanded:()=>{Re.meadow=performance.now()}})}if(l.name===le.nodes.meadowTable||l.parent?.name===le.nodes.meadowTable){l.visible=!1;return}if(A){l.updateWorldMatrix(!0,!1);let ne=new $;l.matrixWorld.decompose(new $,new Tt,ne);let Z=await Ru(l,Is,vr.island?xt:null);if(Z){if(L.map=null,L.transparent=!1,qr(L,"petal",!0,ne.toArray(),!1,!0),$0){let se=l.geometry.attributes._flower_root;$0.attach(l,ee=>{let te=Math.sin(se.getX(ee)*12.9898+se.getZ(ee)*78.233)*43758.5453;return te-Math.floor(te)})}l.castShadow=!1;let oe=Tu(l,Z,!!$0);oe&&(Ks.push(oe),Os.push(...oe.meshes)),we&&vo.push(l,...oe?.meshes||[])}else L.alphaTest=.5,L.forceSinglePass=!0}else if(l.parent&&l.parent.name===le.nodes.island&&k&&!A){if(ro){let ne=J1(l,o,vr.island,hr.level.value);Mo(ne.material,dt,je,Dt,{leafy:!0,low:!0}),be.add(ne),Xt.push(ne)}at&&at.sampleGround(l),Wo.grid||setTimeout(()=>{Wo.grid||J4(l)},1500)}else if(l.name===le.nodes.tree||B){Yt.init(bn.box),Wo.trunk={x:Vt[0]+.2,z:Vt[2]+.03,r:sh,top:Yt.base+.55*Yt.height};let ne=Wc(l.geometry);qr(L,"tree",!1,[1,1,1],!1,!1,!1,ne);let Z=new ui({depthPacking:ii,side:Ze});qr(Z,"tree",!1,[1,1,1],!1,!1,!1,ne),Z.customProgramCacheKey=()=>"wood-depth-v755";{let oe=L.onBeforeCompile;L.onBeforeCompile=se=>{oe(se),se.uniforms.uBarkFlat=fy,se.vertexShader=ay+se.vertexShader.replace("#include <project_vertex>",sy+"#include <project_vertex>"),se.fragmentShader=`#define HAS_GIRTH
uniform vec3 uBarkFlat; varying float vGirth;
`+se.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
 diffuseColor.rgb = mix(uBarkFlat, diffuseColor.rgb, smoothstep(0.012, 0.035, vGirth));`)}}l.customDepthMaterial=Z}else if(R){let ne=Wc(l.geometry);qr(L,"tree",ns(l.geometry,"_leaf_pivot"),[1,1,1],!1,!1,!1,ne),D&&W&&iy(k);let Z=L.onBeforeCompile;if(L.onBeforeCompile=oe=>{if(Z&&Z(oe),D){oe.uniforms.uOilSun=dt,oe.uniforms.uOilLive=Dt,oe.uniforms.uCanopyC=O0.centers,oe.uniforms.uCanopyR=O0.radii,oe.uniforms.uCanopyRight=O0.right,oe.uniforms.uCanopyDepth=O0.depth;let se=`uniform vec3 uCanopyC[6]; uniform vec3 uCanopyR[6];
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
            `,ee=we?`#define SHADE_AT_POINTS
varying vec3 vCanopy;
`:"",te=`uniform vec3 uOilSun; uniform float uOilLive;
`+(ee&&ee+se+vs),G=ns(l.geometry,"_leaf_seed");oe.vertexShader=te+`varying vec3 vOilNormal, vLeafRest; varying vec3 vOilPosition; varying float vSunSide; varying float vLeafSeed, vClump, vSkyward, vCrest;
`+Cd+oe.vertexShader.replace("1.06 * uLeafScale *",()=>`1.06 * uLeafScale * leafUnder(_leaf_pivot, ${G?"_leaf_seed":".5"}) *`).replace("#include <defaultnormal_vertex>",`#include <defaultnormal_vertex>
 vOilNormal = inverseTransformDirection(normalize(transformedNormal), viewMatrix);`).replace("#include <project_vertex>",`vLeafRest=position;
             vOilPosition = (modelMatrix * vec4(transformed,1.0)).xyz;




             vSunSide = dot(normalize(${ns(l.geometry,"_leaf_pivot")?"_leaf_pivot":"vOilPosition"} - vec3(uTreeC.x, uTreeBase + 0.72 * uTreeH, uTreeC.y)), normalize(normalize(mix(vec3(.840,.242,.485),uOilSun,uOilLive)) + vec3(0.0, 0.8, 0.0)));
             vLeafSeed = ${G?"_leaf_seed":"0.5"};
             { float both=treeRow(4).w, step_=floor((both+2.)*.25); vClump=both-4.*step_; vSkyward=step_/127.5-1.; }
             vCrest = treeGust(_leaf_pivot,0.);
             ${ee&&`{ vec3 sunDir=normalize(mix(vec3(.840,.242,.485),uOilSun,uOilLive)), through=normalize(vOilPosition-cameraPosition);
               vCanopy=vec3(0.,dot(through,sunDir)>.2||through.y>-.2?crownThin(vOilPosition,through):0.,0.); vShade=1.;
               if(distance(vOilPosition,cameraPosition)<80.){ vCanopy.x=pow(canopyTransmission(vOilPosition,sunDir),.7); vCanopy.z=canopySkin(vOilPosition); vShade=pointShadeFast(vShCoord.xyz/vShCoord.w); }
             }`}
             #include <project_vertex>`),oe.fragmentShader=co+(ee&&ee+`varying float vShade;
`||se)+Dd+Hd+`const float NEAR_LEVEL=${(we?Bc.phone:Bc.full).toFixed(3)}; uniform vec3 uOilSun; uniform float uOilLive; varying vec3 vOilNormal, vLeafRest; varying vec3 vOilPosition; varying float vSunSide; varying float vLeafSeed, vClump, vSkyward, vCrest;
            `+oe.fragmentShader.replace("#include <map_fragment>",av).replace("#include <opaque_fragment>",`
              vec3 sunDir=normalize(mix(vec3(.840,.242,.485),uOilSun,uOilLive));
              vec3 leafKey=normalize(sunDir+vec3(0.,.6,0.));

              float plate=smoothstep(30.,75.,length(cameraPosition-vOilPosition));
              vec3 through=normalize(vOilPosition-cameraPosition);
              float against=smoothstep(.30,.88,dot(through,sunDir));
              bool counts=plate<1.||against>0.;



              ${ee?"float shell=vCanopy.x;":"float shell=1.; if(counts)shell=pow(canopyTransmission(vOilPosition,sunDir),.7);"}
              float r1=fract(vLeafSeed*13.37), r2=fract(vLeafSeed*47.11+.31);
              float group=smoothstep(14.,56.,length(cameraPosition-vOilPosition)), nearLeaf=1.-group;
              float own=1.; ${ee?"own=vShade;":"if(counts)own=meadowShadowFast();"}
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
                if(through.y>-.2) col=crownUnder(col,value,through.y,${ee?"vCanopy.y":"crownThin(vOilPosition,through)"},shell,vClump,vSkyward,paint.r,r1,r2);
                col*=1.+nearLeaf*(.17*(r2-.5)+.24*(paint.g-.5));

                col=mix(col,mix(vec3(.030,.052,.010),vec3(.345,.372,.044),smoothstep(.25,.85,value))*(.80+.36*r2),under*smoothstep(.10,.50,value)*.45);

                float skin=${ee?"vCanopy.z":"canopySkin(vOilPosition)"}, shaded=1.-smoothstep(.30,.75,value);
                col+=nearLeaf*shaded*skin*skyFace*skyFace*(.3+1.4*r1)*vec3(.003,.007,.004);
              }

              col+=group*(1.-smoothstep(.30,.75,value))*vec3(.005,.014,.010);

              if(vCrest>0.){
                float shown=smoothstep(.02,.34,dot(col,vec3(.2126,.7152,.0722)));
                col=mix(col,mix(vec3(.082,.142,.076),vec3(.400,.470,.215),shown),.62*vCrest*smoothstep(.55,.92,fract(vLeafSeed*61.7))*(1.-.45*plate));
                col*=1.+.24*vCrest*shown;
              }


              if(against>0.){
                float thin=${ee?"vCanopy.y":"crownThin(vOilPosition,through)"};
                thin=clamp(smoothstep(-.10,1.02,thin)+.30*(spray-.5)+.42*(paint.r-.5)+.30*(r2-.5)+.36*vClump,0.,1.);
                vec3 glow=mix(vec3(.040,.098,.030),vec3(.125,.205,.034),smoothstep(.12,.56,thin)); glow=mix(glow,vec3(.262,.345,.046),smoothstep(.50,.98,thin))*(.58+.36*r1+.50*skyFace);
                col=mix(col,max(col,glow),against*smoothstep(.05,.45,thin)*(1.-.85*smoothstep(.22,.62,value)));
              }


              float edge=1.-smoothstep(.48,.91,diffuseColor.a);
              outgoingLight=col*mix(mix(brush,1.,.58*edge),1.,.55*group);
              #include <opaque_fragment>`)}oe.fragmentShader=oe.fragmentShader.replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
#ifdef USE_COLOR
  totalEmissiveRadiance *= vColor.rgb;
#endif`)},D){let oe=new ui({depthPacking:ii,map:k,alphaTest:.5,side:Ze});qr(oe,"tree",ns(l.geometry,"_leaf_pivot"),[1,1,1],!1,!1,!1,ne);let se=oe.onBeforeCompile;oe.onBeforeCompile=ee=>{se(ee),ee.fragmentShader=ee.fragmentShader.replace("#include <map_fragment>",av)},oe.customProgramCacheKey=()=>"leaf-depth-v223-"+l.name,l.customDepthMaterial=oe}L.customProgramCacheKey=()=>"treecards-"+l.name,console.log(`tree cards: ${l.geometry.attributes.position.count} verts, tint ${T?"COLOR_0":"none"}, canopy ${Yt.height.toFixed(1)} m x ${Yt.uWidth.value.toFixed(1)} m`)}else l.name.includes(le.substrings.clothes)&&(l.userData.shadowDynamic=!0,Hu(L),et.pending=l);let X=T&&!k&&!Q&&!(b?.name||"").startsWith(le.prefixes.housePart)||A,J=l.userData.uniformPlaster||N||V||U||Q||R||X;J||Mo(L,dt,je,Dt,{wind:l.name===le.nodes.tree||B,turf:l.parent?.name===le.nodes.island,glass:!!b?.name?.startsWith(le.prefixes.houseWindow),roof:b?.name===le.materials.roofPaint1||b?.name===le.materials.roofPaint2,bark:B,soft:l.name.includes(le.substrings.clothes),stiff:we&&l.name.includes(le.substrings.clothes),skim:b?.name===le.materials.boat||b?.name===le.materials.pier,returns:b?.name===le.materials.houseEavesFront,trim:b?.name===le.materials.houseRoofEdgeTrim,houseCentre:new $(...bl.center),ground:l.parent?.name===le.nodes.island?ro:null,bank:{level:hr.level,time:Ot.t},sward:we,breeze:Ot}),l.userData.keepPainted=!0,l.userData.shadowRole={material:b?.name,cast:l.castShadow,receive:l.receiveShadow,response:R?"translucent canopy":X?"meadow":J?"authored sun/fill":"shared sun/fill"};let re=l.geometry.userData.lod&&a.get(l.geometry.userData.lod.id),ae=l.userData.uniformPlaster?"walls":b?.name===le.materials.roofPaint1?"roof":null;if(ae){r[ae]=l;let ne=l.geometry.attributes.position;for(let Z of new Set([l.geometry.index,re?.near,re?.far]))Z?.array&&uu(Z.array,oe=>ne.getZ(oe)+3.52)}fu(r.roof,r.walls),b?.name===le.materials.ground&&L.side===Ze&&(L.side=Nf,L.shadowSide=Ze,du(l,L,Ae)),re&&Vn?re.near?l.userData.lodPending={near:re.near,far:re.far||null,fine:re.fine}:re.far&&(l.userData.lod={near:l.geometry.index,far:re.far,on:"near"},Vn.add(l)):wn&&!re&&!X&&!R&&!A&&l.geometry.index&&l.geometry.index.count>=nf*3&&wn.push(l),Vr&&!X&&!R&&!A&&l.geometry.index&&l.geometry.index.count>=nf*3&&Vr.push(l)},m=await cy;m&&await Qo.ready,bn=m&&Vd(Ud(Qo,m),{keep:we?Ga.keep:1,phone:we});let p=[];t.traverse(l=>{l.isMesh&&p.push(l)});let h=[],i=performance.now();for(let l=0;l<p.length;l++){let z=p[l];performance.now()-i>4&&(Pt({type:"stage",stage:"building",frac:l/p.length}),await $n(),i=performance.now()),Ef=performance.now();let b=performance.now();await c(z),Fe&&h.push([z.name,Math.round(performance.now()-b)])}Fe&&(Re.visits=h.sort((l,z)=>z[1]-l[1]).slice(0,8)),Re.visited=performance.now(),be.add(t),Xt.push(t),Xe.doors=(()=>{let l=t.getObjectByName(le.nodes.house);return l?Go.map(z=>l.localToWorld(new $(...z.at))):[]})(),n&&(Xe.view=Ph(n,At)),Xe.door=Xe.doors[0]||null;{let l=t.getObjectByName(le.nodes.house);if(l){l.updateWorldMatrix(!0,!1);let z=l.matrixWorld.clone().invert(),b=new $;ko.setKeepOut((k,T)=>(b.set(k,l.matrixWorld.elements[13],T).applyMatrix4(z),b.x>-5.3&&b.x<8.32&&b.z>-8.18&&b.z<1.16))}}Yp(Xe,{phone:ry,still:Le.has("capture"),off:Le.has("nohouse"),plain:J0,ktx2Code:vf,decodeWorkers:xy,letGo:()=>en.releaseMovement(),withTextures:async()=>new vi().setMeshoptDecoder(Qo).setKTX2Loader(new(await vf()).KTX2Loader().setWorkerLimit(ei).setTranscoderPath(new URL("./basis/",location.href).href).detectSupport(Se)),room:()=>({yieldTask:$n,THREE:Ae,scene:be,still:Nt,levelsWorker:Le.has("nolevels")?null:new URL("./simplify-worker.js?v="+zo,import.meta.url).href,root:t,collide:Wo,memoryTier:we,lookat:Rf,pose:Le.get("interior"),renderer:Se,camera:xe,fly:xo,clipAlso:[le.nodes.meadow,le.nodes.island],roof:{box:js,names:le}})}),(Le.has("interior")||Fe&&Le.has("scroll"))&&Xe.load();let d=()=>{--Mf===0&&Qo.useWorkers?.(0),Ys&&Ys.dispose()},f=async()=>{let l=b=>Pt({type:"stage",stage:"warming",frac:b}),z;for(let b=0;b<2;b++)try{l(.035),z=await(q0||(qa||Iv()).then(k=>cv(k,ei)));break}catch(k){console.warn("meadow load",k),await Promise.allSettled([Ai(qv.abs),Ai(gv)])}finally{q0=qa=null}if(d(),!z){Xp("The meadow could not load.");return}{l(.09);let b=z.scene;z=null,b.userData.terrainProfile!==Ia.version&&console.warn("meadow: terrain profile "+b.userData.terrainProfile+" vs the core's "+Ia.version);let k=[];b.traverse(T=>{T.isMesh&&k.push(T)});for(let T of k)await Is(),await c(T);if(l(.19),at&&at.clearMeadow(b,ru),ia(b,new Set),Tn.length&&!Le.has("capture")){b.updateMatrixWorld(!0);let T=Tn[0].mesh,B=au().filter(W=>W!==T.material).map(W=>pu(T,W));await zi(Ae,Se,be,b,B,"meadow",null,W=>l(.19+.19*W)).catch(W=>console.warn("meadow staging",W)),Eu(b)}be.add(b),Xt.push(b),Re.meadowReady=performance.now(),ku().then(T=>{T&&console.info(`cache: ${T} old world file${T>1?"s":""} removed`)})}};{let l=null,z=null;if(t.traverse(k=>{k.isMesh&&k.userData.treeBark&&(l=k),k.isMesh&&k.userData.treeCards&&(z=k)}),z&&bn){let k=Wd(z.geometry,"_leaf_seed");Ga.attach(z,T=>k.getX(T),!0)}l&&bn&&(l.userData.lod={near:l.geometry.index,far:bn.far,on:"near"},pr.add(l),cf(l,bn.far));let b=l&&await ly;if(b&&(await Qo.ready,sv=Od(l,Fd(Qo,b),we)),l&&!l.castShadow){let k=Iu(l.geometry.attributes.position,[31.38,Nd+.5,-3.01],10.5);k&&(be.add(k),vo.push(k))}}Re.twigs=performance.now(),await $n();let u=B1(t,le);if(u){if(yo.has("warp"))for(let l of u.spots)l.add(Nv(l,js));lf("setRoof",u.spots,u.yaw)}t.traverse(l=>{l.isMesh&&l.material?.name===le.materials.chimneyFlue&&l.material.color.setHex(1971729)});{let l=t.getObjectByName(le.nodes.house),z=null;if(t.traverse(b=>{b.isMesh&&b.material?.name===le.materials.doorStep&&(z=b)}),l){l.updateWorldMatrix(!0,!1);let b,k,T=[];l.traverse(U=>{U.material?.name?.startsWith(le.prefixes.houseWindow)&&U.geometry.attributes.position.count===4&&T.push(U),U.material?.name===le.materials.houseRearDoor&&(b=U),U.material?.name===le.materials.housePaintRetint&&(k=U)}),Rp(t,le,l);let B=bm(),W=N0=Bu();for(let U of[B,W])Ji(U.material,dt,je,co,Dt,null,U===W),U.userData.houseWarp=!0,U.castShadow=!0,U.userData.keepPainted=!0,l.add(U),pr.add(U);B.userData.seenThrough=()=>!!window.HOUSE_WALK?.ajar,Sm(B.material);let D=U=>Mo(U,dt,je,Dt);o2(Ae,D,l,T,!0);{let U=l.getObjectByName("window_beads");U&&Es(U.geometry)}[k,b].forEach((U,Q)=>{if(U)for(let X of u2(U,Go[Q],D,l))j0?.add(X)});let{w:H,d:R}=kn,A=l.localToWorld(new $(kn.x,0,kn.z)),L=new $(1,0,0).transformDirection(l.matrixWorld),C=new $(0,0,1).transformDirection(l.matrixWorld),N=new ke(L.x,L.z).normalize();Zo.c.value.set(A.x,A.z,N.x,N.y),Zo.half.value.set(H/2+.06,R/2+.06),ro&&(ro.uniforms.uStoneFrame.value.copy(Zo.c.value),ro.uniforms.uStoneHalf.value.set(H/2,R/2));let V=l.localToWorld(new $((At.x[0]+At.x[1])/2,0,(At.z[0]+At.z[1])/2));Zo.hc.value.set(V.x,V.z,N.x,N.y),Zo.hh.value.set((At.x[1]-At.x[0])/2-.42,(At.z[1]-At.z[0])/2-.42),ro&&(ro.uniforms.uHomeFrame.value.copy(Zo.hc.value),ro.uniforms.uHomeHalf.value.copy(Zo.hh.value)),z&&b2({planks:z,house:l,slab:{w:H,d:R,at:A,x:L,z:C},light:U=>Ji(U,dt,je,co,Dt),rear:Go.find(U=>U.tint&&U.frame===le.materials.doorStep)})}}Fe&&console.info("shadow audit "+JSON.stringify(Os.map(l=>({name:l.name,...l.userData.shadowRole,movingDepth:!!l.customDepthMaterial}))));{let l=t.getObjectByName(le.nodes.island),z=new Qe().setFromObject(l||t);Ft.init(z)}if(window.S=be,window.RENDERER=Se,window.CAM=xe,window.CTRL=Tf,window.PHYS={Wind:Qs,Grass:Ft,Tree:Yt,Cloth:et,Part:X0},$v(!0),Re.halve0=performance.now(),we){let l=[];gc(be,z=>l.push(z),jr);for(let z of l)ki(z,1024)&&await Is()}Re.halve=performance.now();let x=wn&&wn.length?Kh(be,wn):[],v=Vr&&Vr.length?P0(Vr):null,E=l=>!!l.material?.name?.includes(le.substrings.bark),M=l=>!!l.userData.sashRanges||(l.name===le.nodes.island||l.parent?.name===le.nodes.island)&&!l.userData.lod?.far||!!l.geometry.attributes._leaf_pivot||!!l.geometry.attributes._root3q||l===et.mesh||l===et.pending;if(Vn&&Yn&&!Le.has("fulldetail")){qs=af(Fs(be,1500,M));for(let{o:l}of qs)(E(l)||l.name===le.nodes.island||l.parent?.name===le.nodes.island)&&(l.userData.keepThin=0)}let y=l=>!(l.userData.sashRanges||l.userData.lod||l.userData.within||Nr(l,le)>.25||l.name.includes(le.substrings.bench)||["_leaf_pivot","_root3q","_flower_root"].some(z=>l.geometry.attributes[z])||l===et.mesh||l===et.pending),g=F0?P0(Fs(be,of,l=>!y(l))):null;wf=cu(Os,le),bf=[...wf,...Ks.flatMap(l=>l.meshes).map(l=>({mesh:l,drift:.95}))],N0&&(N0.geometry.computeBoundingBox(),bf.push({mesh:N0,drift:.35}));{let l=t.getObjectByName(le.nodes.house);l&&(l.updateWorldMatrix(!0,!1),Xs=wi(l.matrixWorld))}be.traverse(l=>{let z=Nr(l,le);z&&Nt.add(l,z)});let S=ia(be,new Set([(et.mesh||et.pending)&&(et.mesh||et.pending).geometry,...x.map(l=>l.geometry)]));if(console.info(`memory: ${(S/1048576).toFixed(0)} MB of CPU geometry copies released after upload`),Re.release=performance.now(),yo.has("warp")){let l=js,z={uHB0:{value:l.min.clone()},uHB1:{value:l.max.clone()}},b=T=>{Object.assign(T.uniforms,z);let B=/uniform mat4 uShMatrix/.test(T.vertexShader)&&/vShCoord\s*=/.test(T.vertexShader);T.vertexShader=`uniform vec3 uHB0, uHB1;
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
            transformed += inverse(mat3(modelMatrix)) * d;${B?`
            vShCoord += uShMatrix * vec4(d, 0.);   // (the lookup is affine in the point)
`:""} }
          #include <project_vertex>`)},k=T=>{if(T.userData.warped)return;T.userData.warped=!0;let B=T.onBeforeCompile,W=T.customProgramCacheKey.bind(T);T.onBeforeCompile=(D,H)=>{B&&B(D,H),b(D)},T.customProgramCacheKey=()=>W()+"-warp",T.needsUpdate=!0};be.traverse(T=>{if(!(!T.isMesh||!T.userData.houseWarp)){for(let B of Array.isArray(T.material)?T.material:[T.material])k(B);T.castShadow&&(T.customDepthMaterial?k(T.customDepthMaterial):(T.customDepthMaterial=new ui({depthPacking:ii}),k(T.customDepthMaterial),T.userData.shadowStatic=!0))}})}let w=sv;w&&(be.add(w),Xt.push(w),Nt.add(w,1),pr.add(w));let _=null;if(ro&&yo.has("grass")){let l=Wm(xt,Ft,o,at?.footprint,vr.island);Mo(l.material,dt,je,Dt,{leafy:!0}),be.add(l),Xt.push(l),Nt.add(l,Nr(l,le));{let k=Om(xt,Ft,(T,B,W)=>sa(T,B,o,at?.footprint)<W,we);Mo(k.material,dt,je,Dt,{turf:!0}),be.add(k),Xt.push(k),Nt.add(k,.2),vo.push(k)}if(Le.get("turf")!=="0"){let k=ro.uniforms.uGroundBox.value;Oa=th(we?"phone":"desk",{...ro.uniforms,...X0.uniforms,uGardenBrush:Io(),uTurfSun:dt,uWt:Ot.t,uWindMean:Ot.spd,uGustDir:Ot.gust,uGrassLean:Ft.uLean,uGrassFlut:Ft.uFlut,uGrassTex:Ft.uTex,uGrassMin:Ft.uMin,uGrassSize:Ft.uSize,uShMatrix:je.matrix,uShMap:je.map,uShSize:je.size,uShOn:je.on,uShLite:je.lite},eh(k,xt,(T,B)=>sa(T,B,o,at?.footprint)),k),be.add(Oa.group),Xt.push(Oa.group),Fe&&(window.TURF=Oa)}let z=o&&qm(xt,Ft,o,we,!0,m1.map(k=>k.foot));if(z&&(Mo(z.material,dt,je,Dt,{turf:!0}),be.add(z),Xt.push(z),Vs.add(z),Nt.add(z,Nr(z,le))),o&&(_=Lo(()=>import("./door-corner-EAMGFYIC.js"),"the flowers by the door",3).catch(k=>(console.warn("the flowers by the door did not load",k),null))),w){Vm(w,xt);let k=Um(w,xt,Ft,we);Mo(k.material,dt,je,Dt,{turf:!0}),be.add(k),Xt.push(k),Vs.add(k),Nt.add(k,Nr(k,le)),we&&vo.push(k)}let b=at&&Km((k,T)=>at?.ground(k,T)??xt(k,T),Ft,we);b&&(Mo(b.material,dt,je,Dt,{turf:!0}),be.add(b),Xt.push(b),Vs.add(b),Nt.add(b,Nr(b,le)),we&&vo.push(b));{let k=y2(xt,hr.level.value,(T,B,W)=>sa(T,B,o,at?.footprint)<W,we,at?.SEAT);Mo(k.material,dt,je,Dt),be.add(k),Xt.push(k),Nt.add(k,.05),we&&vo.push(k)}{let k=Md(xt,{level:hr.level,time:Ot.t},we);Mo(k.material,dt,je,Dt,{leafy:!0}),be.add(k),Xt.push(k),k.userData.lod={near:k.geometry.index,far:new ge(new k.geometry.index.array.constructor(0),1),on:"near"},V0.add(k),vo.push(k);let T=Ed(xt,{level:hr.level},we);T.userData.lod={near:T.geometry.index,far:k.userData.lod.far,on:"near"},be.add(T),Xt.push(T),V0.add(T),vo.push(T)}}(async()=>{Pt({type:"stage",stage:"warming"});let l=Promise.resolve(null);at&&(l=at.build().catch(A=>(console.error("station failed",A),null)));try{await f()}catch(A){console.error("meadow",A),Gn("The meadow could not load.");return}if(Ur=await _){Us=Ur.doorCorner(o,xt,we,()=>!!window.HOUSE_WALK?.ajar);let[A]=Us.meshes;qr(A.material,"cut"),be.add(A),Xt.push(A),await Promise.race([Lo(()=>import("./perches-SDQZJB2U.js"),"where the bees sit").then(L=>L.flowersFor(ko,Us.meshes,Ft,Ot.t)).catch(L=>console.warn("no bee sits on the flowers",L)),new Promise(L=>setTimeout(L,1500))]),Fe&&(window.CORNER=Us)}let z=await l;at&&z&&(pr.add(at.picnic),pr.add(at.seat)),await $n(),pr.update(xe),Vs.update(xe),V0.update(xe);let b=(Vn&&!Le.has("fulldetail")?ep(be):[]).filter(A=>Tl(A,xe.position,.5*Se.domElement.height*Math.abs(xe.projectionMatrix.elements[5]))),k=gu(Ae,be,xe,{hides:Xs?.from(xe.position)?(A,L)=>!L.userData.houseWarp&&Xs.hides(A):null,boxes:A=>Nt.boxesNow(A)});try{await Zt.prepare(be,xe,k.now,yu(Se,be,$r.light))}catch(A){console.warn("compileAsync",A)}Re.compiled=performance.now();let T=[];if(gc(be,A=>{!A.isDataTexture&&!A.isVideoTexture&&!A.isCubeTexture&&A.version&&A.image?.width&&A.image?.height&&A.image.complete!==!1&&T.push(A)}),await vu(Se,T,A=>Pt({type:"stage",stage:"warming",frac:.415+.15*A})),Re.uploaded=performance.now(),Re.programs=await bu(Se,$n),Re.bindings=performance.now(),!Le.has("capture")){let A=p.filter(L=>L.visible&&!L.isSkinnedMesh&&!L.geometry.userData.dynamic&&!Array.isArray(L.material)&&L.geometry.attributes.position?.count>=16e3);if(A.length){let L=C=>Pt({type:"stage",stage:"warming",frac:.565+.185*C});await zi(Ae,Se,be,new Mn,A,"island",null,L).catch(C=>console.warn("island staging",C))}}Re.staged=performance.now(),Pt({type:"stage",stage:"warming",frac:.75}),document.hidden||await new Promise(A=>requestAnimationFrame(A));let B=performance.now();Cf(),Re.warm=[Math.round(performance.now()-B)],Pt({type:"stage",stage:"warming",frac:.94});let W=xu(Se.getContext());if(et.pending){let A=et.pending;await et.prepare(A,$n),et.pending=null;let L=qu(N=>Mo(N,dt,je,Dt));if(await Zt.prepare(be,xe,[L]),be.add(L),Xt.push(L),pr.add(L),we&&(L.castShadow=!1,vo.push(L)),!A.castShadow){let N=Gu(et);N&&(be.add(N),vo.push(N))}let C=A.userData.lodPending;if(C&&Vn){A.userData.lodPending=null;for(let V of["near","far"])C[V]&&(C[V]=et.line.thin(C[V]));let N=Le.has("fulldetail")?null:C.fine?.map(({error:V,index:U})=>({error:V,index:et.line.thin(U)}));A.userData.lod={near:C.near,far:C.far,on:"near",...N&&{fine:N}},A.geometry.setIndex(C.near),Vn.add(A),N&&j0?.add(A)}}await W,Pt({type:"stage",stage:"warming",frac:1}),await $n(),Re.warmed=performance.now(),yc(be,Se,jr),setTimeout(()=>yc(be,Se,jr),15e3),Re.ready=performance.now(),setTimeout(()=>wu(Se,k.later,A=>Zt.prepareOne(A,be,xe)).then(A=>{Re.allPrograms=[A,performance.now()]},A=>console.warn("later shaders",A)).then(()=>b.length&&zi(Ae,Se,be,new Mn,b,"far off")).then(()=>rd(Se,No?512:1024)).then(()=>sd(Se,No?512:1024)).catch(A=>console.warn("the close tiles",A)).then(()=>{Re.tiles=performance.now()}),250),!Le.has("capture")&&!navigator.connection?.saveData&&setTimeout(()=>{let A=document.querySelector("meta[name=rooms]")?.getAttribute("content");A&&!Le.has("src")&&document.head.append(Object.assign(document.createElement("link"),{rel:"modulepreload",href:A,fetchPriority:"low"}))},4e3),at&&at.layout&&lf("setCamp",at.SEAT,at.layout),ey(),at&&z&&Lo(()=>import("./host-FIXZURJM.js"),"the fishing seat").then(({createSeat:A})=>{_t=A({renderer:Se,camera:xe,scene:be,station:at,sea:Po,pano:To.panoTex,warm:L=>Zt.prepare(be,xe,L),lens:(L,C,N)=>{Af.hold=1-L,xe.near=1.5+(N-1.5)*L,xe.fov=xo.fov0+(C-xo.fov0)*L,oc()},onChange:L=>{ko.setQuiet(L),L?en.releaseMovement():en.syncFromCamera()}}),Fe&&(window.FISHSEAT=_t),_t&&Le.get("fish")==="seat"&&_t.sit()}).catch(A=>console.warn("the fishing seat did not load",A)),at&&Fe&&(window.STATION=at);let D=(A,L)=>Math.round(Re[L]-Re[A]);console.info(`load: fetch ${D("t0","fetched")} ms, parse ${D("fetched","parsed")} ms, build ${D("parsed","visited")} ms, finish ${D("visited","ready")} ms (warm-up included)`),window.T_LOAD=Re;let H=document.getElementById("loading");if(H.style.opacity=0,setTimeout(()=>H.remove(),700),Pt({type:"ready"}),Uv.ready(),ti.ready(),Fe&&Le.get("off")){let A=new Set(Le.get("off").split(","));if(A.has("post")&&Vv(!1),A.has("mirror")&&(Ke.noMirror=!0),A.has("shadow")&&(Se.shadowMap.enabled=!1),A.has("meadow"))for(let{mesh:L}of Tn)L.visible=!1;A.has("tree")&&be.traverse(L=>{L.isMesh&&L.geometry.attributes._tree_id&&(L.visible=!1)}),A.has("water")&&Po&&(Po.visible=!1),console.info("off: "+[...A].join(", "))}if(Lo(()=>import("./fish-body-2AP3G5ZX.js"),"the fish").then(({fishGeometry:A})=>ko.leap.setBody(A())).catch(A=>console.warn("the fish did not load; none leaps",A)),v){for(let A of v)Nt.has(A.o)&&(A.corners=A.positions.slice());Re.lightenPending=!0,Yh(v,{workerUrl:new URL("./simplify-worker.js?v="+zo,import.meta.url).href,ratio:0,later:$s.add,fine:{errors:rv,moving:[et.mesh,et.pending]}}).then(A=>{Re.mirrorFar=A;for(let L of v)L.o.userData.lod&&(F0.add(L.o,rv.at(-1)),$s.add(()=>Dv.add(L.o))),L.corners&&(Nt.levelsOf(L.o,L.corners),L.corners=null);console.info("mirror levels (desktop): "+A.map(L=>`${L[0]} ${L[1]} -> ${L[2]}`).join("; ")+` in ${A[0]?A[0][3]:0} ms`)},A=>console.warn("mirror levels failed; the mirror keeps every triangle",A)).then(()=>{let A=P0(Fs(be,of,L=>!y(L)||g.some(C=>C.o===L)).filter(L=>L.geometry.attributes.position.array));return sf([...g,...A].map(L=>({...L,attributes:[]})),{errors:Vh,workerUrl:new URL("./simplify-worker.js?v="+zo,import.meta.url).href,each:L=>{Nt.has(L.o)&&Nt.levelsOf(L.o,L.positions),L.o.userData.lod.fine&&F0.add(L.o)}})}).then(A=>{Re.lake=A,console.info("the lake's levels (desktop): "+A.map(L=>L.join(" ")).join("; ")+` in ${A.ms} ms`)},A=>console.warn("no levels for the lake; it keeps every triangle",A)).finally(()=>{Re.lightenPending=!1})}let R=()=>{if(!qs)return;let A=Fs(be,1500,L=>M(L)||qs.some(C=>C.o===L)).filter(L=>L.geometry.attributes.position.array);sf([...qs,...af(A)],{workerUrl:new URL("./simplify-worker.js?v="+zo,import.meta.url).href,each:L=>{L.o.userData.lod.fine&&$s.add(()=>j0.add(L.o)),Nt.has(L.o)&&Nt.levelsOf(L.o,L.positions)}}).then(L=>{Re.eyeLevels=L,console.info("eye levels (phone): "+L.map(C=>C.join(" ")).join("; ")+` in ${L.ms} ms`)},L=>console.warn("no eye levels; the near ones stay",L))};if(wn?.length||R(),wn&&wn.length){Re.lightenPending=!0;let A=(et.mesh||et.pending)&&(et.mesh||et.pending).geometry;Xh(wn,x,{workerUrl:new URL("./simplify-worker.js?v="+zo,import.meta.url).href,far:{ratio:.04,error:.4},keep:new Set([A])}).then(L=>{Re.lightened=L;for(let C of wn)C.userData.lod&&($s.add(()=>Vn.add(C)),Nt.levelsOf(C));console.info("lightened (phone): "+L.map(C=>`${C[0]} ${C[1]} -> ${C[2]} near / ${C[3]} far tris`).join("; ")+` in ${L[0]?L[0][4]:0} ms`)},L=>{console.warn("lightening failed; the phone keeps every triangle",L),ia(be,new Set([(et.mesh||et.pending)&&(et.mesh||et.pending).geometry]))}).finally(()=>{Re.lightenPending=!1,Re.lighten=performance.now(),R()})}if(Jo.readyAt||(Jo.readyAt=performance.now()),we){let A=new jt,L=new ze,C=new Oo;et.seen=()=>{let N=et.mesh;return!N||N.castShadow||!N.visible?!!N&&N.castShadow:(N.geometry.boundingSphere||N.geometry.computeBoundingSphere(),C.copy(N.geometry.boundingSphere).applyMatrix4(N.matrixWorld),C.radius+=1,L.multiplyMatrices(xe.projectionMatrix,xe.matrixWorldInverse),A.setFromProjectionMatrix(L),A.intersectsSphere(C))}}Le.get("tier")==="phone"&&tn.wholeLadder()})()},e=>{Ai(hf),console.error("island_world.glb failed to parse",e),Gn("The island could not load.")});var Gv=!0,Zt=dh({renderer:Se,samples:Fe&&+Le.get("msaa")||(we&&!zf?4:2),halfKuwahara:!1});wv=!0;hu(Zt.target);ko.overPost({renderer:Se,post:Zt});Fe&&(window.POST=Zt);var Uv=rh({renderer:Se,scene:be,extraTextures:jr,build:zo,overlay:Le.has("stats"),tier:()=>({memory:we,touch:document.body.classList.contains("touch"),applied:Jo.applied,ladderOn:Jo.on}),load:()=>Re,targets:()=>{let e=Se.domElement,t=[{name:"canvas",w:e.width,h:e.height,bpp:8}];if(t.push(...Zt.targets()),Po){let n=Po.getRenderTarget();t.push({name:"mirror",w:n.width,h:n.height,bpp:8})}return $r.light&&$r.light.shadow.map&&t.push({name:"shadow",w:$r.light.shadow.mapSize.x,h:$r.light.shadow.mapSize.y,bpp:8}),Zs.cache&&t.push({name:"shadow cache",w:Zs.cache.width,h:Zs.cache.height,bpp:8}),t}});matchMedia("(prefers-reduced-motion: reduce)").matches&&(Ot.on=!1);kv();function Vv(e){Gv=e}var{SUN:$r,placeSun:yy,setLiveLight:$v,updateShadowMapSize:wy,updateShadowUniforms:by}=zh({scene:be,oilSun:dt,plasterLive:Dt,visibleSunOn:kf,shadow:je,knobs:Ke}),Zs=g1({renderer:Se,light:$r.light,knobs:Ke,on:je.on});Fe&&(window.SHADOW_CACHE=Zs);{let e=Se.shadowMap,t=e.render,n=Yt,o=new ke,r=n.uBranch.value.map(()=>new ke);e.render=function(...a){if(!(we&&Ke.shadowHold&&Ke.shadowEveryFrame!==!0)||!this.autoUpdate&&!this.needsUpdate)return t.apply(this,a);let s=n.uFlutter.value,c=[nt.heave.value,nt.roll.value,nt.pitch.value];o.copy(n.uTrunk.value),n.uTrunk.value.set(0,0),n.uBranch.value.forEach((m,p)=>{r[p].copy(m),m.set(0,0)}),n.uFlutter.value=0,nt.heave.value=nt.roll.value=nt.pitch.value=0;try{return t.apply(this,a)}finally{n.uTrunk.value.copy(o),n.uBranch.value.forEach((m,p)=>m.copy(r[p])),n.uFlutter.value=s,[nt.heave.value,nt.roll.value,nt.pitch.value]=c}}}if(Fe){let{installDevPanel:e}=await import("./dev-panel-STLPR57B.js");await e({Vector3:$,MathUtils:Ro,camera:xe,FLY:xo,setCamMode:zv,restoreHero:Lf,LOOKAT:Rf,HOME_DROP:Mv,postMat:Zt.material,Wind:Qs,WIND:Ot,placeSun:yy,HORIZON:Af,applyHorizon:oc,COLLIDE:Wo,groundY:xt,windowVariants:f0,TERRAIN_PROFILE:Ia,setPainterly:Vv,setLiveLight:$v,VISIBLE_SUN:oi,BUILD:zo})}var Sy=document.getElementById("fps"),df=0,mf=performance.now(),Gr=performance.now(),Ir=0,Gs=0,Fa=No;for(let e of["pointerdown","pointermove","touchstart","keydown","wheel"])addEventListener(e,()=>{Gr=performance.now()},{passive:!0});var lv=0,I0=performance.now(),pf=new $;function jv(){if(!Xe.door||Xe.state==="ready"||Xe.pending||Le.has("nohouse"))return;xe.getWorldDirection(pf);let e=!1;for(let t of Xe.doors){let n=t.x-xe.position.x,o=t.z-xe.position.z,r=Math.hypot(n,o);r>30||Math.abs(xe.position.y-t.y)>3||(Xe.state==="idle"&&r<20&&Xe.prefetch(),r<4.5&&n*pf.x+o*pf.z>.35*r&&(e=!0))}Xe.byDoor=e,e?an().show(Xe.state==="failed"?"try again":y1.in,()=>{xo.on||zv("fly"),en.releaseMovement(),Xe.pending=!0,an().show("0%",null),Xe.state==="failed"&&(Xe.state="idle"),Xe.load()}):an().hide()}var G0=Su(Se.getContext()),fv={position:new $,rotation:new Tt,projection:new ze,w:0,h:0,remember(){this.position.copy(xe.position),this.rotation.copy(xe.quaternion),this.projection.copy(xe.projectionMatrix),this.w=Se.domElement.width,this.h=Se.domElement.height},unchanged(){return this.w===Se.domElement.width&&this.h===Se.domElement.height&&this.position.distanceToSquared(xe.position)<1e-8&&1-Math.abs(this.rotation.dot(xe.quaternion))<1e-10&&this.projection.equals(xe.projectionMatrix)}};Se.setAnimationLoop(Mu(e=>{if(!Re.ready)return;let t=window.SCROLL;if(t?.busy&&(Gr=performance.now(),t.inside)){Gs=Ir=0,I0=Gr,t.frame(e);return}let n=G0.ready(),o=performance.now(),r=Xe.pending&&Xe.state==="loading";if(r&&(an().show(Math.min(99,Math.round(100*Xe.progress))+"%",null),(!n||!tn.resizePending)&&fv.unchanged()&&(G0.slow||Xe.view?.covered(xe)))){Gs=Ir=0,I0=o;return}(en.active()||_t&&_t.moving)&&(Gr=o);let a=!(_t&&_t.busy)&&!Xn?.busy&&!Z0?.day.on&&o-Gr>(Fa?2e4:2e3),s=Ke.dragFps!==!1&&o-Gr<400,m=a&&window.HOUSE_WALK?.cat?.inAction()?Fa?1e3/30:1e3/60:Fa?1e3/20:1e3/30,p=r?1e3/12:a?m:Fa&&!s?1e3/30:0;if(Fe&&(window.__rest={idle:a,minInterval:p,sinceInput:Math.round(o-Gr),touch:Fa}),e>0||(e=o),p||(Ir=0),p){if(e<Ir-4)return;Ir=e-Ir>p?e+p:Ir+p}let h=performance.now(),i=Gs?e-Gs:h-I0;Gs=e;let d=i/1e3,f=Math.min(d,a?1/15:1/30),u=Math.min(d,.1);Jo.on&&Jo.readyAt&&h-Jo.readyAt>3e3&&!a&&!r&&tn.tierStep(i,h,Fa?40:20),Jo.readyAt&&Uv.frame(i),I0=h,Ot.on&&(lv+=f,Qs.step(f),Ft.step(f),Yt.step(f),et.step(f)),Ot.t.value=lv,To.update(u),ko.update(u),Y0?.update(u),n&&Kv(),_t&&_t.busy?_t.tick(u):(xo.on?Av(u):Rv(u),jv(),ct.tick(u)),Xn?.tick(u),Z0?.tick(u,ct.place?ct.state:"free"),X0.update(xe.position,h/1e3),h-mf>=500&&(Sy.textContent=`${Math.round(df*1e3/(h-mf))} fps \xB7 wind ${Qs.U.toFixed(1)} m/s`,df=0,mf=h),!xo.on&&!(_t&&_t.busy)&&(Tf.update(),Tv(null)),_t&&_t.near(xe.position),ny(),n&&(df++,Cf(e),t?.busy&&t.after(f),Xe.state==="loading"||Xe.state==="idle"&&Xe.byDoor?(fv.remember(),G0.submitted()):G0.clear())}));var U0=!0,uv=-1,dv=0,_f=0;function Kv(){tn.resizeForFrame()&&(xe.aspect=innerWidth/innerHeight,xo.fov0=_v(xe.aspect),_t?.busy||(xe.fov=xo.fov0),oc(),ct.refit())}function Cf(e=performance.now()){tn.resizePending&&Kv(),window.HOUSE_WALK?.cat?.advance(e),_f++,$s.look(xe);let t=.5*Se.domElement.height*Math.abs(xe.projectionMatrix.elements[5]),n=Ga.update(Math.hypot(xe.position.x-Yt.cx,xe.position.z-Yt.cz),t);if(Ga.main(),we){$0.update(xe);let s=Vn.update(xe),c=performance.now();(Ke.shadowHold&&Ke.shadowEveryFrame!==!0?s||Zs.stats.away||Math.abs(n-uv)>.05||c-dv>4e3:Ke.shadowEveryFrame!==!1||(_f&1)===1)&&(U0=!0,uv=n,dv=c),Se.shadowMap.autoUpdate=!1,Se.shadowMap.needsUpdate=U0,U0=!1}pr.update(xe)&&(U0=!0),Ke.eyeLevel!==!1&&(Dv||j0)?.eye(xe,t,Ke.eyePx),Vs.update(xe),V0.update(xe),Ke.insectSight!==!1?ko.insects.look(xe):ko.insects.show();for(let s of Ks)s.update(xe);Us?.update(xe,t),Kn&&(Kn.swell.want=ct.place?.swell&&(ct.state==="seated"||ct.state==="in")?1:0),Kn&&Kn.updateCamera(xe,hr.level,_t?.busy,_t&&at.SEAT),wy(),by(),V2(Ot.t.value),Q0.value=Ke.lodOff?0:1,Ke.mirrorKeep!==void 0&&(Bf.value=Ke.mirrorKeep),xc(xe,1,Q0.value>=.5,Ke.lodRangeOff),Oa?.update(xe,Se);let o=window.HOUSE_WALK,r=(o?o.byClosedWall:Xe.byDoor)&&Ke.doorView!==!1&&Xe.view,a=Ke.roomView!==!1&&o?.windows;try{let s=Ke.sightLines===!1?null:wf;r&&r.begin(xe,Po,Tn,Ks,s),a&&a.begin(xe,o.doors,Se.shadowMap,Xt,Po,Tn,Ks,Ke.roomInMirror?null:vo,Ke.roomRanges!==!1,s,Xe.view,Ke.storeys!==!1?o.storeys:null),Ke.turfCut!==!1&&Oa?.cut(bv(xe)),Gv?Zt.render(be,xe,Ke):Se.render(be,xe)}finally{Y4(),a&&a.end(),r&&r.end()}}window.RENDER_ONCE=Cf;Fe&&(window.BODIES=Nt);window.STEP=e=>{xo.on?Av(e):Rv(e),jv()};window.HOUSE=Xe;pv();
