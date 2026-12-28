import{a as Ni,b as Hc,c as iu}from"./chunk-VAODL7DH.js";import{b as nu}from"./chunk-VV2F5MY5.js";import{a as Di,b as Lc,c as eu,d as Bc,e as tu,f as on,g as On,h as ou,i as ru,j as au,k as su}from"./chunk-7Q4UKQSM.js";import{$ as Nc,D as Bu,E as Hu,F as Cu,H as Du,J as Wu,L as Pu,N as Vi,O as Fu,P as Nu,Q as Ou,R as Iu,S as qu,T as Gu,U as Uu,V as Vu,X as za,Y as $u,Z as Fc,_ as $i,a as xr,aa as ju,b as Ma,ba as Ku,c as Ea,ca as ji,d as Pi,da as Xu,ea as Ki,f as Fi,g as Ii,h as Gn,i as Dc,j as Su,k as Wc,l as qi,m as Gi,n as Mu,o as Eu,p as _u,q as zu,r as ku,s as Pc,t as Tu,u as Au,v as Ru,w as Ui,z as Lu}from"./chunk-LECROBVV.js";import{a as Ke,b as go,c as ya}from"./chunk-HRRAS5X5.js";import{a as yn}from"./chunk-ALRS6A5L.js";import{A as gu,B as _a,C as yu,D as wu,F as bu,a as Df,c as Wf,d as Kf,e as Xf,f as at,g as Yf,h as Zf,i as Wi,j as Qf,k as Jf,l as To,n as fu,o as uu,p as Oi,q as du,r as mu,s as pu,t as hu,u as vu,v as gr,w as In,x as xu,y as qn,z as Cc}from"./chunk-WRPSVZLK.js";import{a as en,b as Hi}from"./chunk-KFDHCNLK.js";import{a as Of,b as Rc,c as tn,d as Ht,e as If,f as gn}from"./chunk-FOX5AVG2.js";import{a as Sa,b as ms,c as qf,d as Gf,e as Uf,f as Vf,g as $f,j as jf,l as cu,m as lu}from"./chunk-HDCE73Q4.js";import{b as hr,c as vr}from"./chunk-74I3YQ3O.js";import{a as so,d as wa}from"./chunk-7FTY4YFJ.js";import{a as ba,b as pr,c as Pf,d as Ci,e as Ff,f as Nf}from"./chunk-LNWIJK54.js";import{A as Ei,Aa as gf,B as _i,Ba as Oe,C as mf,Ca as Ie,D as pf,Da as _e,E as dr,F as va,Fa as yf,Ga as mt,Gb as Rf,H as hf,Ha as Ti,Hb as Lf,Ia as wf,Ja as eo,Ka as Qo,Kb as Bf,Ma as bf,Mb as Hf,Na as Ai,Oa as Ri,Pa as Jo,Pb as Cf,Qa as Sf,Ra as Mf,Rb as Re,Sa as Nn,Ta as Ef,Ua as ds,X as zi,Ya as mr,Z as xn,_a as _f,ab as zf,bb as kf,c as rf,ca as ki,da as Ac,e as af,fa as No,fb as Tf,g as Ze,ga as ke,ha as vf,i as sf,k as cf,ka as Mt,kb as Li,la as xa,m as lf,na as Kt,o as ff,oa as $,ob as Bi,pa as tt,pb as Af,qa as ko,r as uf,ra as xf,s as df,sa as ze,t as Mi,ua as ga,v as ha,va as $e,xa as Et,y as vn,ya as us,za as ge}from"./chunk-HVZF5DDO.js";import"./chunk-WOT6VMZA.js";var ka=[7,17];function Yu(e,t,n=!0){let o=e.geometry,r=o.attributes._flower_root,a=o.index;if(!r||!a)return null;let s=[],c=[],u=new Map,p=o.attributes.position,h=new $;for(let E=0;E<a.count;E+=3){let M=a.getX(E),y=Math.floor(r.getX(M)/12)*128+Math.floor(r.getZ(M)/12),g=u.get(y);g||(g={box:new tt,indices:[],ordinal:[],far:[],starts:[]},u.set(y,g));let S=t?.get(M);if(S){for(let w=0;w<S.length;w+=3)c.push(E),g.starts.push(E);g.far.push(...S),s.push(...S)}g.ordinal.push(E);for(let w=E;w<E+3;w++){let _=a.getX(w);g.box.expandByPoint(h.fromBufferAttribute(p,_)),g.indices.push(_)}}if(u.size<2)return null;let i=s.length?Uint32Array.from(c):null;i&&o.setIndex(new ge(new a.array.constructor(s),1));let m=e.matrixWorld.getMaxScaleOnAxis(),f=[];for(let[E,M]of u){let y=new Ie;for(let[z,b]of Object.entries(o.attributes))y.setAttribute(z,b);let g=M.indices.length,S=new a.array.constructor(g+M.far.length);S.set(M.indices),S.set(M.far,g),y.setIndex(new ge(S,1)),y.setDrawRange(0,g),y.boundingBox=M.box,y.boundingSphere=M.box.getBoundingSphere(new ko);let w=M.box.clone().applyMatrix4(e.matrixWorld).getSize(h);y.boundingSphere.radius=(w.length()*.5+.52)/m;let _=new _e(y,e.material);_.name=e.name+"_field_"+E,_.position.copy(e.position),_.quaternion.copy(e.quaternion),_.scale.copy(e.scale),_.updateMatrix(),_.matrixAutoUpdate=!1,_.customDepthMaterial=e.customDepthMaterial,_.castShadow=e.castShadow,_.receiveShadow=e.receiveShadow,_.renderOrder=e.renderOrder,_.userData=e.userData,e.parent.add(_);let l=M.box.clone().applyMatrix4(e.matrixWorld);f.push({mesh:_,ordinal:Uint32Array.from(M.ordinal),offset:g,region:l,far:M.starts.length?Uint32Array.from(M.starts):null,small:!1})}o.boundingSphere||o.computeBoundingSphere();let d=o.boundingSphere.clone().applyMatrix4(e.matrixWorld);function x(E,M){let y=0,g=E.length;for(;y<g;){let S=y+g>>>1;E[S]<M?y=S+1:g=S}return y*3}function v(E){let M=n?o.drawRange.count:1/0,y=E.position.distanceTo(d.center)>d.radius+21;e.visible=y,y&&i&&o.setDrawRange(0,x(i,M));for(let g of f){let{mesh:S,ordinal:w,offset:_,region:l,far:z}=g;if(y){g.small=!!z,S.visible=!1;continue}let b=z?l.distanceToPoint(E.position):0;if(n&&z&&b>ka[0]&&b<ka[1]){let T=z[Math.min(z.length-1,Math.floor(z.length*(b-ka[0])/(ka[1]-ka[0])))],H=x(w,T),W=x(z,T);g.small=!1,S.geometry.setDrawRange(H,_-H+W),S.visible=!0;continue}g.small=z&&b>(n?ka[1]-.01:g.small?15:19);let k=x(g.small?z:w,M);S.geometry.setDrawRange(g.small?_:0,k),S.visible=k!==0}}return{meshes:f.map(E=>E.mesh),update:v}}var ps=2*Math.PI,{sin:nn,cos:Ta}=Math,Dr=e=>e-Math.floor(e),Aa=e=>Math.min(1,Math.max(0,e));function b3(e){let t=atob(e),n=new Uint8Array(t.length);for(let a=0;a<t.length;a++)n[a]=t.charCodeAt(a);let o=new Float32Array(n.buffer),r=[];for(let a=0;a<o.length;a+=8)r.push({x:o[a],y:o[a+1],z:o[a+2],n:o[a+3],dx:o[a+4],h:o[a+5],dz:o[a+6],yellow:o[a+7]<0?void 0:o[a+7]>0});return r}var Zu=.165;function S3(e,t){let{x:n,z:o}=e,r=t(n,o);if(!(r<Zu))return e;let a=Math.hypot(10-n,-1-o),s=(10-n)/a,c=(-1-o)/a;for(let u=0;u<30;u++){n+=.12*s,o+=.12*c;let p=t(n,o);if(p>=Zu)return{...e,x:n+.25*s,z:o+.25*c,y:e.y+(t(n+.25*s,o+.25*c)??p)-r}}return e}async function Qu(e,t,n=null){let o=e.geometry;if(!o.userData.plants)return!1;let r=new Map,a=b3(o.userData.plants),s=new $,c=e.matrixWorld.clone().invert(),u=a.length*86,p=new Float32Array(u*3),h=new Float32Array(u*3),i=new Uint16Array(u*2),m=new Uint16Array(u),f=new Uint8Array(u),d=new Uint8Array(u),x=new Uint8Array(u),v=new Uint32Array(a.length*3*80),E=0,M=0,y=0;function g(w,_,l){v[M++]=w,v[M++]=_,v[M++]=l}for(let w of a){let oe=function(he,Ae,Ue,Pe,ot,vt,bt,Lt){let Ve=E++;return s.set(he,Ae,Ue).applyMatrix4(c),p[Ve*3]=s.x,p[Ve*3+1]=s.y,p[Ve*3+2]=s.z,h[Ve*3]=l,h[Ve*3+1]=z,h[Ve*3+2]=b,i[2*Ve]=Math.round(65535*Aa(vt)),i[2*Ve+1]=Math.round(65535*Aa(bt)),m[Ve]=Math.round(65535*Aa(Pe)),f[Ve]=ot,x[Ve]=Y,d[Ve]=Math.round(255*Aa(Lt/1.5)),Ve},j=function(he,Ae,Ue,Pe,ot){let vt=oe(he,Ae,Ue,Pe,0,0,ot,.74);oe(he,Ae,Ue,Pe,0,1,ot,1.08),q>=0&&(g(q,q+1,vt),g(vt,q+1,vt+1)),(ot===0||ot===.61||ot===.95||ot===1)&&P.push(vt),q=vt},K=function(he,Ae,Ue,Pe,ot,vt,bt,Lt){let Ve=Ta(he),Pt=nn(he),ro=Ae*Ve-Ue*Pt,Bt=Ae*Pt+Ue*Ve,$t=ro*de+Pe*pe;return oe(ee+X*(B*$t-C*Bt),se+X*(Pe*de-ro*pe),te+X*(C*$t+B*Bt),1,ot,vt,bt,Lt)},_=n?S3(w,n):w;y&&!(y%32)&&await t(),y++;let{x:l,y:z,z:b}=_,k=Dr(nn(21.92*l+43.17*b)*31415.926),T=Dr(k*23.47),H=Dr(k*137.16),W=Dr(k*317.13)*ps,B=Ta(W),C=nn(W),L=nn(1.13*l+.62*b)*nn(.84*b-.45*l),A=k<.1+.15*Math.max(0,L)?3:k>.96+.1*Math.min(0,L)?4:_.yellow??T>.5?2:1,R=A===4,D=A===2,O=A===3,V=_.n&&_.h/_.n>.13&&_.h/_.n<.65,Z=.62*(V?_.h/_.n:.32+.1*T)*(.96+.28*(H-.42)+.068*L+(R?.19:D?-.04:O?-.08:0)),X=(.046+.018*T)*Aa(Z*3.8+.14)*(R?.66:O?.77:D?.87:1),Y=Math.round(255*Aa(Z*2.45)),re=V?Math.min(.76,.57*Z/Math.max(.001,Math.hypot(_.dx,_.dz)/_.n)):0,ae=V?_.dx*re/_.n:.07*B,ne=V?_.dz*re/_.n:.07*C,Q=(R?.07:.022)+.012*T,ee=l+ae+B*Q,se=z+Z,te=b+ne+C*Q,G=E,I=[],P=[];r.set(G,I);let q=-1;for(let he of[0,.32,.61,.82]){let Ae=he*he,Ue=he*(1.16-.16*he),Pe=R?.028*Ae:Q*Ae,ot=l+ae*Ue+B*Pe,vt=z+he*Z,bt=b+ne*Ue+C*Pe;if(j(ot,vt,bt,Ae,he),he===0||he>.7)continue;let Lt=W+(he<.5?2.56:-.42)+H*.8,Ve=Ta(Lt),Pt=nn(Lt),ro=(he<.5?.096:.072)*(.71+.49*T),Bt=(je,Xo,Yo,Hr)=>oe(ot+(Ve*je-Pt*Xo)*ro,vt+Yo*ro,bt+(Pt*je+Ve*Xo)*ro,Ae,6,.5+Xo*1.98,je,Hr),$t=Bt(0,0,0,.67),Ft=Bt(.51,-.24,.37,.87),Po=Bt(.52,0,.31,1.18),Ko=Bt(.55,.22,.4,.74),_o=Bt(1,0,.73+H*.19,1.21);I.push($t,Ft,_o,$t,_o,Ko),g($t,Ft,Po),g($t,Po,Ko),g(Ft,_o,Po),g(Po,_o,Ko)}R&&(j(ee-.073*B,se+.002,te-.073*C,.86,.91),j(ee-.046*B,se+.026,te-.046*C,.96,.95),j(ee-.022*B,se+.014,te-.022*C,.995,.98)),j(ee,se,te,1,1);for(let he=1;he<P.length;he++){let Ae=P[he-1],Ue=P[he];I.push(Ae,Ae+1,Ue,Ue,Ae+1,Ue+1)}let ce=R?1.85+.28*T:.108+.5*Dr(k*52.1),de=Ta(ce),pe=nn(ce),ie=K(0,0,0,-.145,7,.5,0,.68),ue=E;for(let he=0;he<5;he++)K(he*ps/5,.306,0,.066,7,he/4,1,.89+.19*nn(he*3+W));for(let he=0;he<5;he++)g(ie,ue+he,ue+(he+1)%5);let ye=R||D||O?5:8,ve=R?1.25:D?.71:O?.28:.31+.12*H,Te=K(0,0,0,0,A,.5,0,.73),Ee=[];for(let he=0;he<ye;he++){let Ae=k*ps+ps*he/ye,Ue=.91+.167*Dr(k*27+9.13*he),Pe=(O?.335:R?.548:D?.5:.271)*Ue,ot=ve*(.77+.47*Dr(he*4.31+17*k)),vt=.99+.161*Ta(Ae+W-.45)+.103*nn(he*71.3+k),bt=(Ft,Po,Ko,_o)=>K(Ae,Ft*Ue,Po*Pe,Ko,A,.5+.5*Po,Ft,_o*vt),Lt=bt(.43,-.89,.39*ot,.85),Ve=bt(.45,.91,.42*ot,.98),Pt=bt(.748,-1,.8*ot+.09,1.12),ro=bt(.787,.98,.82*ot+.073,.96),Bt=bt(.96,-.491,ot+.032,1.18),$t=bt(1,.4,.906*ot,1.02);if(Ee.push(Pt,$t),D||R){let Ft=bt(.591,0,.34*ot,.81);g(Te,Lt,Ft),g(Te,Ft,Ve),g(Lt,Pt,Ft),g(Pt,Bt,Ft),g(Ft,Bt,$t),g(Ft,$t,ro),g(Ft,ro,Ve)}else g(Te,Lt,Ve),g(Lt,Pt,Bt),g(Lt,Bt,Ve),g(Ve,Bt,$t),g(Ve,$t,ro)}for(let he=0;he<Ee.length;he++)I.push(Te,Ee[he],Ee[(he+1)%Ee.length]);let We=K(0,0,0,0,5,.5,.5,.48),De=K(0,0,0,R?.53:D?.302:.244,5,.5,.5,1.19),Fe=E,ut=R?5:D?6:8,dt=R?.107:D?.163:.193+.022*T,_t=R?.344:D?.192:.122;for(let he=0;he<ut;he++){let Ae=ps*he/ut;K(Ae,dt,0,_t+.025*(he%2),5,.5+.5*Ta(Ae),.5+.5*nn(Ae),.89+.137*nn(Ae))}for(let he=0;he<ut;he++){let Ae=Fe+he,Ue=Fe+(he+1)%ut;g(De,Ae,Ue),g(We,Ue,Ae)}}if(E>u||M>v.length)throw Error("Flower field exceeded its bounds");let S=(w,_,l,z=!1)=>o.setAttribute(w,new ge(_.subarray(0,E*l),l,z));return S("position",p,3),S("_flower_root",h,3),S("uv",i,2,!0),S("_flower_flex",m,1,!0),S("flowerForm",f,1),S("flowerWind",x,1,!0),S("flowerTone",d,1,!0),o.deleteAttribute("normal"),o.setIndex(new ge(E<=65535?Uint16Array.from(v.subarray(0,M)):v.subarray(0,M),1)),o.computeBoundingBox(),o.computeBoundingSphere(),r}var Ju=`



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
`;var{sin:wn,cos:Ra,abs:M3,PI:ed}=Math,hs={x:1.466,y:2.511,z:-8.026,pitch:.36},Oc={x:[3.966,5.366],old:(e,t,n)=>(e>3.92&&e<4.01||e>5.32&&e<5.41)&&t>.64&&t<.87&&n>-8.09&&n<-7.8};function td(){let e=ya({lod:!0}),t=5260085,n=8743241;function o(s,c,u,p,h,i,m,f=0){let d=[];for(let v of[-1,1])for(let E of[-1,1])for(let M of[-1,1]){let y=E*h*.5,g=M*i*.5;d.push(Ke(s+v*p*.5,c+y*Ra(f)-g*wn(f),u+g*Ra(f)+y*wn(f)))}function x(v,E,M,y,g){let S=e.point(d[v],m,g),w=e.point(d[E],m,g);e.face(S,w,e.point(d[M],m,g),e.point(d[y],m,g))}x(0,2,4,6,1),x(1,5,3,7,.68),x(0,1,2,3,.61),x(4,6,5,7,.84),x(2,3,6,7,1.23),x(0,4,1,5,.45)}let r=[8685940,8292471,8555900,7898229,8884603];for(let s of[4.6655,-1.6345])for(let c of[-1,1]){let u=s+c*.857,p=2.815+.011*wn(6*u);for(let h=0;h<5;h++){let i=h*13+u,m=u+(h-2)*.099,f=p+.009*Ra(i*4),d=1.277+.012*wn(i*7);o(m,f+d*.5,-7.854,.097,d,.061,r[(h+(c===1?2:0))%5]);for(let x=0;x<7;x++){let v=m+.043*wn(7*x+i),E=f+(x%2?1.276:0),M=(x%2?-1:1)*(.062+.057*wn(3*x+i)),y=-7.8856,g=e.point(Ke(v-.008,E,y),11442037),S=e.point(Ke(v+.006,E,y),11836280);e.face(g,S,e.point(Ke(v+.003,E+M,y),9011560))}}for(let h of[.19,1.071]){let i=p+h;o(u,i,-7.901,.5,.079,.039,7633766),o(u,i+.038,-7.926,.5,.009,.009,10921346),o(u-c*.117,i,-7.926,.31,.028,.011,t),e.tube(Ke(u-c*.267,i-.038,-7.92),Ke(u-c*.267,i+.038,-7.92),.014,.014,t,7);for(let m of[0,.19])e.blob(u-c*m,i,-7.935,.01,.01,.005,10059869,0,4)}}let a=hs.x;for(let s of[-1,1]){let c=a+.643*s;o(c,2.33,-7.837,.063,.394,.081,6902584),o(c,2.449,-8.046,.058,.062,.47,8020550,-hs.pitch),o(c,2.321,-8.036,.064,.063,.428,n,.56)}for(let s=0;s<10;s++){let c=a+(s-4.5)*.165,u=.011*Ra(s*1.35)-.016*wn(s*ed/9);o(c,hs.y+u*.4,hs.z,.163,.044,.598+.016*wn(s*3),[8744275,9599835,9008734][s%3],-hs.pitch)}o(a,2.373,-8.289,1.683,.079,.054,7757896),o(a,2.417,-8.302,1.695,.019,.058,10127725);for(let s of Oc.x){o(s,.706,-7.806,.062,.3,.052,6046258),o(s,.836,-7.964,.056,.04,.3,6703670);let c=7,u=.021,p=[];for(let h=0;h<=c;h++){let i=h/c*ed/2,m=.232,f=.594+m*wn(i),d=-7.826-.25*(1-Ra(i)),x=Ke(0,.25*wn(i),m*Ra(i)).normalize(),v=.019+.007*M3(2*h/c-1);p.push([-1,1].map(E=>[-1,1].map(M=>Ke(s+M*u,f+E*v*x.y,d+E*v*x.z))))}for(let h=0;h<c;h++){let[i,m]=[p[h],p[h+1]],f=6440757,d=.62+.4*h/c,x=(v,E,M,y,g)=>e.face(e.point(v,f,g),e.point(E,f,g),e.point(M,f,g),e.point(y,f,g));x(i[0][0],i[0][1],m[0][0],m[0][1],1.25-d*.5),x(i[1][1],i[1][0],m[1][1],m[1][0],d),x(i[0][1],i[1][1],m[0][1],m[1][1],.88),x(i[1][0],i[0][0],m[1][0],m[0][0],.88)}}return e.finish("Weathered shutters and rain board")}var Xi=1e-4,Un=48;function od(e,t,n=[]){let o=new Int16Array(e*4);for(let s=0;s<e;s++)o[s*4+3]=1;let r=new Int8Array(e).fill(-1),a=new Uint32Array(e);return t.forEach(({ids:s},c)=>s.forEach((u,p)=>{r[u]=c,a[u]=p})),t.forEach(({ids:s,at:c},u)=>{let p=s.map(c),h=0,i=0;for(let[w,_]of p)h=Math.max(h,w),i=Math.max(i,_);let m=new Float32Array(Un).fill(-1),f=new Float32Array(Un).fill(9),d=new Float32Array(Un).fill(-9),x=(w,_)=>Math.min(Un-1,Math.max(0,Math.floor(w/_*Un))),v=(w,_)=>{let l=x(w,h),z=x(_,i);m[l]=Math.max(m[l],_),f[z]=Math.min(f[z],w),d[z]=Math.max(d[z],w)};for(let[w,_]of p)v(w,_);for(let w=0;w<n.length;w++){let _=n[w],l=n[w%3===2?w-2:w+1];if(_>l||r[_]!==u||r[l]!==u)continue;let[z,b]=p[a[_]],[k,T]=p[a[l]],H=Math.ceil(2*Un*Math.max(Math.abs(k-z)/h,Math.abs(T-b)/i));for(let W=1;W<H;W++)v(z+(k-z)*W/H,b+(T-b)*W/H)}let E=w=>w.map((_,l)=>{let z=[w[l-1],_,w[l+1]].filter(b=>b!==void 0&&Math.abs(b-_)<.03);return z.reduce((b,k)=>b+k,0)/z.length}),M=E(m),y=E(f),g=E(d),S=(w,_,l)=>{let z=Math.min(Un-1,Math.max(0,_/l*Un-.5)),b=Math.floor(z),k=Math.min(Un-1,b+1);return Math.abs(w[b]-w[k])>.05?w[x(_,l)]:w[b]+(w[k]-w[b])*(z-b)};p.forEach(([w,_],l)=>{let z=Math.max(0,Math.min(S(M,w,h)-_,w-S(y,_,i),S(g,_,i)-w)),b=s[l]*4;o[b]=w/Xi,o[b+1]=_/Xi,o[b+2]=z/Xi,o[b+3]=u+2})}),o}var E3=`
float wHash(vec2 p) { p = fract(p * vec2(.1031, .1030)); p += dot(p, p.yx + 33.33); return fract((p.x + p.y) * p.x); }
float wNoise(vec2 p) { vec2 i = floor(p), u = fract(p); u = u * u * (3. - 2. * u); return mix(mix(wHash(i), wHash(i + vec2(1., 0.)), u.x), mix(wHash(i + vec2(0., 1.)), wHash(i + 1.), u.x), u.y); }
float wBand(float v, float at, float half_, float px) { return clamp((half_ - abs(v - at)) / max(px, .0002) + .5, 0., 1.) * min(1., 2. * half_ / max(px, .0002)); }
${Wf}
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
`;function nd(e){let t=e.onBeforeCompile,n=e.customProgramCacheKey?.bind(e);return e.onBeforeCompile=(o,r)=>{t?.call(e,o,r),o.vertexShader=`attribute vec4 aCloth; varying highp vec4 vCloth;
`+o.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vCloth = vec4(aCloth.w < 1.5 ? (modelMatrix * vec4(position, 1.)).xyz : aCloth.xyz * ${Xi}, aCloth.w);
 if (dot(transformedNormal, transformedNormal) < 1e-8) transformedNormal = vec3(0., 1., 0.);
 if (aCloth.w < 1.5 && vCloth.y < 1.17) { transformed.y -= .12 / length(modelMatrix[1].xyz); vCloth.y -= .12; }`),o.fragmentShader=`varying highp vec4 vCloth;
`+E3+o.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
 diffuseColor.rgb = washed(vCloth);`)},e.customProgramCacheKey=()=>(n?n():"")+"-washing-posts",e}var{sin:Wr,cos:La,PI:id,min:Pr,max:Ha,abs:Ba,hypot:rd,asin:_3,floor:z3}=Math,Ic=id*2,qc=(e,t,n)=>{let o=Pr(1,Ha(0,(n-e)/(t-e)));return o*o*(3-2*o)},Xt={mid:[11.5311,-7.7061],along:[.97815,.20791],across:[.20791,-.97815],off:.002,r:.0056,end:2.655},k3=[3.275,3.23,3.1825,3.1527,3.132,3.11,3.084,3.0591,3.0472,3.0364,3.025,3.0235,3.0233,3.027,3.0358,3.044,3.064,3.083,3.1056,3.132,3.166,3.219,3.277],Yi=e=>{let t=Pr(21.9999,Ha(0,(e+2.75)/.25)),n=z3(t),o=t-n,r=p=>k3[Pr(22,Ha(0,p))],[a,s,c,u]=[r(n-1),r(n),r(n+1),r(n+2)];return s+.5*o*(c-a+o*(2*a-5*s+4*c-u+o*(3*(s-c)+u-a)))},Gc=[[-2.43,.05,.03],[-2.076,-.07,-.02],[-1.765,.04,.05],[-1.256,-.09,.02],[-.844,.06,-.04],[-.378,-.03,.03],[-.187,.08,.02],[.529,-.05,-.04],[.859,.03,.04],[1.162,-.08,-.02],[1.467,.07,.03],[2.023,.02,-.05],[2.212,-.06,.03]],Vn={head:.046,crotch:.0066,foot:-.07,r:.0086,nip:.0032},T3=(e,t,n)=>{let o=e-Xt.mid[0],r=n-Xt.mid[1],a=o*Xt.along[0]+r*Xt.along[1];return[a,o*Xt.across[0]+r*Xt.across[1]-Xt.off,t-Yi(a)]},Zi=(e,t,n)=>[Xt.mid[0]+e*Xt.along[0]+(t+Xt.off)*Xt.across[0],n+Yi(e),Xt.mid[1]+e*Xt.along[1]+(t+Xt.off)*Xt.across[1]];function cd(e,t){let n=e.attributes.position,o=n.count,r=new Uint8Array(o),a=[];for(let s=0;s<o;s++){let[c,u,p]=T3(n.getX(s),n.getY(s),n.getZ(s));if(Ba(c)>2.6||p<-.2||p>.075||Ba(u)>.11)continue;let h=Gc[0];for(let v of Gc)Ba(v[0]-c)<Ba(h[0]-c)&&(h=v);let i=Ba(c-h[0]),m=t(s),f=c>2.262||c<-2.475,d=(!m||f)&&rd(u,p)<(f?.024:.0175),x=!m&&i<.034&&p>.004;if(d||x){r[s]=1;let v=Pr(1,.0028/Ha(1e-4,rd(u,p))),E=i<(f?.3:.17)?h[0]+Math.sign(c-h[0])*Pr(i,.016):c;n.setXYZ(s,...Zi(E,u*v,p*v))}else{let v=(1-qc(.013,.062,i))*(1-qc(-.08,-.165,p));if(v>0){let E=Ha(-Vn.nip,Pr(Vn.nip,u*.16));n.setXYZ(s,...Zi(c,u+(E-u)*v,p))}}!m&&i<(Ba(c)>2.45?.07:.3)&&a.push(s)}return n.needsUpdate=!0,{strays:a,gone:r,thin:s=>{let c=s.array,u=[];for(let p=0;p<c.length;p+=3)r[c[p]]&&r[c[p+1]]&&r[c[p+2]]||u.push(c[p],c[p+1],c[p+2]);return new ge(new c.constructor(u),1)}}}var ad=0,sd=1,A3=2,R3=3;function L3(){let e=wa(),t=Vn.r,n=s=>{let c=s?14:6;Gc.forEach(([h,i,m],f)=>{e.id=f;let d=1+.05*Wr(f*5.1),x=La(i),v=Wr(i),E=La(m),M=Wr(m);e.shift=([S,w,_])=>{let l=S*x-_*v,z=S*v+_*x;return Zi(h+l,w*E-z*M,w*M+z*E+Yi(h)-Yi(h+l))};let y=Vn.head*d,g=s?[[y,1e-4],[y-6e-4,.004],[y-.0024,.0073],[y-.0054,.0094],[y-.0086,.0098],[y-.0118,.0088],[y-.0142,.007],[y-.0162,.0064],[y-.0184,.0067],[y-.022,.008],[.019,t],[.015,t],[Vn.crotch,t]]:[[y,1e-4],[y-.004,.0088],[y-.01,.0096],[y-.016,.0064],[Vn.crotch,t]];e.net(g.length-1,c,(S,w,_,l)=>{let[z,b]=g[l],k=S*Ic;e.put([b*La(k),b*Wr(k),z],S,z,ad)}),s&&e.net(3,c,(S,w,_,l)=>{let z=S*Ic,b=t+[2e-4,.001,.001,2e-4][l];e.put([b*La(z),b*Wr(z),[.0108,.011,.0182,.0184][l]],S,l/3,A3)});for(let S of[-1,1]){let w=s?[0,.1,.3,.55,.78,.92,.975,1]:[0,.5,1],_=(l,z)=>{let b=Vn.crotch+(Vn.foot*d-Vn.crotch)*l,k=t*(1-.1*l)*(l>.9?Math.sqrt(Ha(.1,1-((l-.9)/.108)**2)):1),T=.004+.003*qc(.55,1,l),H=_3(Pr(.94,.003/k)),W=H+(id-2*H)*z;return[k*La(W),S*(T+k*Wr(W)-.003),b]};e.net(w.length-1,s?10:4,(l,z,b,k)=>e.put(_(w[k],l),.5+S*(.05+.4*l),_(w[k],l)[2],ad)),e.net(w.length-1,1,(l,z,b,k)=>e.put(_(w[k],l),l,_(w[k],l)[2],sd)),s&&e.net(1,10,(l,z)=>{let b=_(1,l),k=_(1,.5);e.put(z?[0,(b[1]+k[1])/2,b[2]-8e-4]:b,l,z,sd)})}}),e.shift=h=>h,e.id=20;let u=s?150:40,p=s?9:4;e.net(u,p,(h,i)=>{let m=Xt.end*(2*i-1),f=h*Ic;e.put(Zi(m,Xt.r*La(f),Xt.r*Wr(f)),h,m,R3)})};n(!0);let o=e.index.length;n(!1);let r=e.mesh("","",null,"","").geometry,a=r.index.array;return{geometry:r,near:new ge(a.slice(0,o),1),far:new ge(a.slice(o),1)}}var B3=`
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
`;function ld(e){let{geometry:t,near:n,far:o}=L3(),r=new Et({side:Ze,fog:!0});t.setIndex(n),t.computeBoundingSphere(),r.name="line-pegs",e(r);let a=r.onBeforeCompile,s=r.customProgramCacheKey.bind(r);r.onBeforeCompile=(u,p)=>{a.call(r,u,p),u.vertexShader=`attribute vec3 made; attribute float own; varying vec4 vPeg; varying vec3 vPegAt;
`+u.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vPeg = vec4(made, own); vPegAt = position;`),u.fragmentShader=`varying vec4 vPeg; varying vec3 vPegAt;
`+B3+u.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
 diffuseColor.rgb = linePegs(vPegAt, vPeg);`)},r.customProgramCacheKey=()=>s()+"|line-pegs";let c=new _e(t,r);return c.name="The line and its pegs",c.castShadow=!0,c.receiveShadow=!1,c.userData.keepPainted=!0,c.userData.lod={near:n,far:o,on:"near"},c}var Qi=.5,yr=8;function H3(e,t,n){let[o,r,a]=t,s=Array.from({length:Math.ceil((n-r)/Qi)},()=>[]);for(let i=0;i<e.count;i++){let m=e.getY(i);if(m<=r||m>=n)continue;let f=e.getX(i),d=e.getZ(i);Math.hypot(f-o,d-a)<4&&s[Math.floor((m-r)/Qi)]?.push(f,d)}let c=[],u=o,p=a,h=1;return s.forEach((i,m)=>{for(let f=0;f<4;f++){let d=[];for(let E=0;E<i.length;E+=2)Math.hypot(i[E]-u,i[E+1]-p)<h*1.45+.08&&d.push(i[E],i[E+1]);if(d.length<16)return;let x=E=>{let M=d.filter((y,g)=>g%2===E).sort((y,g)=>y-g);return(M[Math.floor(M.length*.03)]+M[Math.floor(M.length*.97)])/2};u=x(0),p=x(1);let v=[];for(let E=0;E<d.length;E+=2)v.push(Math.hypot(d[E]-u,d[E+1]-p));h=v.sort((E,M)=>E-M)[v.length>>1]}c.push([u,r+(m+.5)*Qi,p,h])}),c}function fd(e,t,n){let o=H3(e,t,n);if(o.length<4)return null;let[r,a]=[o[0],o[o.length-1]];o.unshift([r[0],r[1]-1,r[2],r[3]*1.15]),o.push([a[0],a[1]+Qi,a[2],a[3]*.8]);let s=[],c=[];return o.forEach(([u,p,h,i],m)=>{for(let f=0;f<yr;f++){let d=f/yr*Math.PI*2;if(s.push(u+i*Math.cos(d),p,h+i*Math.sin(d)),!m)continue;let x=(m-1)*yr+f,v=(m-1)*yr+(f+1)%yr;c.push(x,x+yr,v,v,x+yr,v+yr)}}),dd("Trunk shade",s,c)}function ud({garments:e,rest:t}){if(!e.length)return null;let n=[],o=[],r=new Set;for(let{patch:p,binding:h}of e){let{nx:i,ny:m}=p,f=n.length/3,d=new Set;for(let{id:x,keys:v,blend:E}of h)r.add(x),E>.3&&d.add(v[0]);n.push(...p.rest);for(let x=0;x<m-1;x++)for(let v=0;v<i-1;v++){let E=x*i+v;d.has(E)&&o.push(f+E,f+E+i,f+E+1,f+E+1,f+E+i,f+E+i+1)}}let a=t.length/3,s=[[],[]],c=1/0,u=-1/0;for(let p=0;p<a;p++)c=Math.min(c,t[p*3]),u=Math.max(u,t[p*3]);for(let p=0;p<a;p++){let h=t[p*3];!r.has(p)&&(h-c<.16||u-h<.16)&&s[h-c<.16?0:1].push(p)}for(let p of s){if(p.length<8)continue;let h=M=>{let y=p.map(g=>t[g*3+M]).sort((g,S)=>g-S);return[y[Math.floor(y.length*.05)],y[Math.floor(y.length*.95)],y[0],y[y.length-1]]},[i,m]=h(0),[,,f,d]=h(1),[x,v]=h(2),E=n.length/3;for(let M of[f,d])n.push(i,M,x,m,M,x,m,M,v,i,M,v);for(let M=0;M<4;M++){let y=(M+1)%4;o.push(E+M,E+M+4,E+y,E+y,E+M+4,E+y+4)}o.push(E+4,E+7,E+5,E+5,E+7,E+6)}return dd("Laundry shade",n,o)}function dd(e,t,n){let o=new Ie;o.setAttribute("position",new Oe(t,3)),o.setIndex(n);let r=new _e(o,new Et({colorWrite:!1,depthWrite:!1,side:Ze}));return r.name=e,r.castShadow=!0,r.userData.shadowStatic=!0,r}function md(e){return e.max.z-e.min.z>3?-1:e.max.z-e.min.z>e.max.x-e.min.x?3:e.max.y+e.min.y>4.9?1:e.min.z<-3.52?2:0}var pd=`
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
`;var hd=`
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
`;var Yt={value:null},C3=`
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
}`;function vd(e,t){Yt.value=pr(e,C3,t,"wall",null).paint(!0,t>512?8:2).texture}var xd=`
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
`;var wr=`
float hwHash(vec2 p){ p=fract(p*vec2(123.34,456.21)); p+=dot(p,p+45.32); return fract(p.x*p.y); }
float hwNoise(vec2 p){ vec2 i=floor(p), f=fract(p); f=f*f*(3.-2.*f);
  return mix(mix(hwHash(i),hwHash(i+vec2(1.,0.)),f.x),mix(hwHash(i+vec2(0.,1.)),hwHash(i+vec2(1.)),f.x),f.y); }
float hwFbm(vec2 p){ return .55*hwNoise(p)+.30*hwNoise(p*2.07+vec2(7.1,3.3))+.15*hwNoise(p*4.13+vec2(1.7,9.2)); }
`,Fr=16,po={rect:{value:Array.from({length:Fr},()=>new Mt(0,0,-1,-1))},no:{value:new Float32Array(Fr)},span:{value:Array.from({length:4},()=>new ke(0,0))},kind:{value:new Float32Array(Fr)},n:0},vs=[];function gd(e,t=!1,n=-3.52,o=1.47){if(po.n>=Fr)return;let r=e.max.x-e.min.x,a=e.max.z-e.min.z,s={rect:null,wall:0,kind:t?1:0,no:po.n++};a<r?(s.rect=[e.min.x,e.min.y,e.max.x,e.max.y],s.wall=e.min.z>n?0:1):(s.rect=[-e.max.z,e.min.y,-e.min.z,e.max.y],s.wall=e.min.x<o?2:3),vs.push(s),vs.sort((c,u)=>c.wall-u.wall||c.no-u.no),vs.forEach((c,u)=>{po.rect.value[u].fromArray(c.rect),po.kind.value[u]=c.kind,po.no.value[u]=c.no}),po.span.value.forEach((c,u)=>c.set(vs.filter(p=>p.wall<u).length,vs.filter(p=>p.wall<=u).length))}var yd=`uniform vec4 uHwOpen[${Fr}]; uniform vec2 uHwOpenSpan[4]; uniform float uHwOpenNo[${Fr}], uHwOpenKind[${Fr}];
`,wd=`{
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
}`,bd=`{

  float tile=1.-smoothstep(.25,.80,length(fwidth(vec2((u+5.246)/.2685,vRoofLocal.y/.377))));
  #ifdef USE_MAP
  vec3 baseTile=sampledDiffuseColor.rgb*diffuse;
  outgoingLight*=mix(vec3(1.),softPic(map,vMapUv,5.).rgb*diffuse/max(baseTile,vec3(.018)),1.-.25*tile);
  #endif
}`,Sd=`{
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
}`,Md=`{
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
}`;var xs={sun:{value:null},live:{value:0}},D3="vec3(.765,0.,.644)",Ca=ms.front,Ed=.744,At=e=>{let t=String(+e.toFixed(4)),n=/\./.test(t)?t:t+".";return e<0?`(${n})`:n},_d={day:[-.86,-1.42],low:[1.15,-.52]},rn={rafter:-6.91+(tn[0].x[0]+tn[0].x[1])/2,bay:.558,half:.043,under:4.218,out:.25,tiles:4.4,lip:.255},Uc=`

float thrown(vec2 p, vec4 r, float a, float b, vec2 lean){
  if(a>=b) return -1.;
  vec2 u=(p-r.xy)/lean, v=(p-r.zw)/lean, lo=min(u,v), hi=max(u,v); return (min(min(hi.x,hi.y),b)-max(max(lo.x,lo.y),a))*min(abs(lean.x),abs(lean.y)); }

float leafShade(vec2 p, float size, vec2 heart, vec2 r){ vec2 q=p/size, c=floor(q); float in_=-1.;
  for(int j=-1;j<=1;j++) for(int i=-1;i<=1;i++){ vec2 o=c+vec2(float(i),float(j)); float a=hwHash(o+3.7), b=hwHash(o+19.1); vec2 e=((o+.5)*size-heart)/r; if(b>1.45*(1.-dot(e,e))) continue;
    vec2 d=q-o-.5-.7*(vec2(hwHash(o+41.),hwHash(o+67.))-.5); float w=a*6.283, s=sin(w), k=cos(w); d=vec2(d.x*k+d.y*s,d.y*k-d.x*s)/mix(.75,1.15,b); float half_=.34*(1.-d.x*d.x/.52)*(1.+.35*d.x); in_=max(in_,min(half_-abs(d.y),.72-abs(d.x))); }
  return in_*size; }

float lampShade(vec2 p, vec2 lean, float soft){
  vec2 top=vec2(${At(Ca.x)},${At(Ca.y+.457)}), tip=top+lean*${At(Ca.z-Ed)}, q=p-vec2(${At(Ca.x)},${At(Ca.y)})-lean*${At(Ca.z-Ed)}; if(max(abs(q.x-.10*sign(top.x-tip.x)),abs(q.y-.37))>.47) return 0.;
  float x=abs(q.x), y=q.y, w=y<.0?mix(.028,.087,smoothstep(-.052,-.004,y)):y<.237?.074+.123*y:y<.317?mix(.134,.043,pow((y-.237)/.080,.62)):y<.340?.030:mix(.054,.007,clamp((y-.340)/.034,0.,1.));
  float in_=min(w-x,min(y+.052,.376-y)), bars=min(min(w-.012-x,abs(x-.5*w)-.0045),min(min(y-.006,.226-y),abs(y-.165)-.0045));
  float s=smoothstep(-soft,soft,in_)*(1.-.58*smoothstep(-soft,soft,bars)*step(.0,y)*step(y,.237));
  vec2 d=tip-top; float rod=min(length(p-top-d*clamp(dot(p-top,d)/dot(d,d),0.,1.))-.0085,max(abs(p.x-tip.x)-.0050,max(p.y-tip.y,tip.y-.090-p.y))); return max(s,smoothstep(soft,-soft,rod)); }

float castShade(vec2 p, float z, float px, float low){
  vec2 lean=mix(vec2(${_d.day.map(At)}),vec2(${_d.low.map(At)}),low); float down=-lean.y;

  p+=.009*(vec2(hwNoise(p*vec2(2.1,3.3)+3.),hwNoise(p*vec2(3.7,1.9)+17.))-.5)+.004*(vec2(hwNoise(p*vec2(13.,11.)+5.),hwNoise(p*vec2(9.,17.)+31.))-.5);
  p+=lean*z; float past=z+.004+.026*smoothstep(.0,.02,z);
  float in_=past>${At(rn.lip)}?-1.:p.y-(${At(rn.tiles)}-${At(rn.lip)}*down)+.020*abs(sin((p.x-lean.x*${At(rn.lip)})*14.6));
  float t=(${At(rn.under)}-p.y)/down; if(t>past&&t<${At(rn.out)}+.02){ float x=(p.x-lean.x*t-${At(rn.rafter)})/${At(rn.bay)}; in_=max(in_,min(${At(rn.half)}-abs(fract(x+.5)-.5)*${At(rn.bay)},(${At(rn.out)}-t)*down)); }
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
`;function Da(e,t=.744,n="1."){let o=e.onBeforeCompile,r=e.customProgramCacheKey.bind(e);return e.onBeforeCompile=(a,s)=>{o.call(e,a,s),Object.assign(a.uniforms,{uCastSun:xs.sun,uCastLive:xs.live,uCastLow:hr,uCastNone:vr,...a.uniforms.uHwOpen?{}:{uHwOpen:po.rect,uHwOpenSpan:po.span,uHwOpenKind:po.kind}}),a.vertexShader=`varying vec3 vCastAt;
`+a.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vCastAt=position;`),a.fragmentShader=`varying vec3 vCastAt; uniform vec3 uCastSun; uniform float uCastLive, uCastLow, uCastNone; uniform vec4 uHwOpen[16]; uniform vec2 uHwOpenSpan[4]; uniform float uHwOpenKind[16];
`+(/float hwNoise/.test(a.fragmentShader)?"":wr)+Uc+a.fragmentShader.replace("#include <opaque_fragment>",`
      { vec3 way_=normalize(cross(dFdx(vCastAt),dFdy(vCastAt))); if(vCastAt.z>${At(t)}-.30&&abs(way_.z)>.35){ float px_=max(length(dFdx(vCastAt)),length(dFdy(vCastAt))), sun_=smoothstep(.10,.62,dot(${D3},normalize(mix(vec3(.840,.242,.485),uCastSun,uCastLive))))*(1.-uCastNone)*${n};
        if(sun_>.02) outgoingLight*=castTone(castShade(vCastAt.xy,vCastAt.z-${At(t)},px_,uCastLow)*sun_,vCastAt.y); } }
      #include <opaque_fragment>`)},e.customProgramCacheKey=()=>r()+"-cast",e}var Ao=`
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
`;var gs={tile:{value:null},on:{value:0}},W3=`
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
`,P3=`
vec4 at(ivec2 p) { ivec2 n = textureSize(uFrom, 0); return texelFetch(uFrom, (p + n) % n, 0); }
float up(ivec2 p) { vec4 a = at(p); return a.r + a.g / 255.; }
vec4 paint(vec2 uv) {
  ivec2 p = ivec2(gl_FragCoord.xy), i = ivec2(1, 0); vec2 m = 2. * vec2(1.05, 2.1) / vec2(textureSize(uFrom, 0));
  vec2 slope = .020 * vec2(up(p + i) - up(p - i), up(p + i.yx) - up(p - i.yx)) / m;
  return vec4(clamp(.5 + .25 * slope, 0., 1.), up(p), at(p).b);
}
`;async function zd(e,t){let n=pr(e,W3,t,"bark-height");await e.compileAsync(n.scene,n.camera);let o=n.paint(!1),r=pr(e,P3,t,"bark",o.texture);await e.compileAsync(r.scene,r.camera),gs.tile.value=r.paint(!0,t<1024?1:8).texture,o.dispose(),gs.on.value=1}var kd=`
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
`;var ys={tile:{value:null},on:{value:0}},F3=`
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
`,N3=`
vec4 at(ivec2 p) { ivec2 n = textureSize(uFrom, 0); return texelFetch(uFrom, (p + n) % n, 0); }
float up(ivec2 p) { vec4 a = at(p); return (a.r + a.g / 255.) * 5.; }
vec4 paint(vec2 uv) {
  ivec2 p = ivec2(gl_FragCoord.xy), i = ivec2(2, 0); float m = 4. * 3. / float(textureSize(uFrom, 0).x); vec4 a = at(p);
  return vec4(clamp(.5 + .5 * .008 * vec2(up(p + i) - up(p - i), up(p + i.yx) - up(p - i.yx)) / m, 0., 1.), a.b, a.a);
}
`;async function Td(e,t){let n=pr(e,F3,t,"coat-height");await e.compileAsync(n.scene,n.camera);let o=n.paint(!1),r=pr(e,N3,t,"trowel",o.texture);await e.compileAsync(r.scene,r.camera),ys.tile.value=r.paint().texture,o.dispose(),ys.on.value=1}function Ad(e,t,n=0){let o=new Int32Array(t*t),r=o.length,a=0,s=0,c=0;for(;c<r;){for(;s<24;)a|=(e[n++]|0)<<24-s,s+=8;let u=a>>>28,p=c+16<r?c+16:r;for(a<<=4,s-=4;c<p;c++){let h=0,i;for(;s<24;)a|=(e[n++]|0)<<24-s,s+=8;for(;(i=Math.clz32(~a))>=s;)for(h+=s,a=s=0;s<24;)a|=(e[n++]|0)<<24-s,s+=8;for(h+=i,a=a<<i<<1,s-=i+1;s<24;)a|=(e[n++]|0)<<24-s,s+=8;let m=u?h<<u|a>>>32-u:h;a<<=u,s-=u;let f=c%t;o[c]=(m&1?-(m+1>>1):m>>1)+(c<t?f?o[c-1]:0:f?o[c-1]+o[c-t]-o[c-t-1]:o[c-t])}}return o}function Rd(e){let t=new DataView(e).getUint32(0,!0),n=JSON.parse(new TextDecoder().decode(new Uint8Array(e,4,t)).trimEnd()),o=new Uint8Array(e,4+t),r=Ad(o,n.island.N),a=Ad(o,n.ground.N,n.island.bytes),s=({N:c,x0:u,z0:p,cw:h,ch:i},m)=>{let f=new Float32Array(r.length);for(let d=0;d<f.length;d++)f[d]=(r[d]+(m?m[d]:0))/n.scale;return{N:c,x0:u,z0:p,cw:h,ch:i,h:f}};return{island:s(n.island),ground:s(n.ground,a),profile:n.profile}}function Ld(e){let t=e?.polygon;if(!Array.isArray(t)||t.length<3||t.length>32||!t.every(n=>Array.isArray(n)&&n.length===2&&n.every(Number.isFinite))||!Array.isArray(e.center)||e.center.length!==2||!e.center.every(Number.isFinite))throw new Error("Invalid boat waterline");if(!O3(e.center,t)||t.some(n=>Math.hypot(n[0]-e.center[0],n[1]-e.center[1])>2))throw new Error("Boat waterline exceeds shader bounds or has invalid winding");return e}function O3(e,t){return t.every((n,o)=>{let r=t[(o+1)%t.length];return(r[0]-n[0])*(e[1]-n[1])-(r[1]-n[1])*(e[0]-n[0])>=-1e-7})}var Bd=`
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
`;var $n=.02,Wa=9.8,Hd=new $(.84,.24,.485).normalize(),I3=`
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
  }`,q3=`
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
  }`,Cd=`
  float h3(vec3 p) { p = fract(p * .1031); p += dot(p, p.zyx + 31.32); return fract((p.x + p.y) * p.z); }
  float vn3(vec3 p) { vec3 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f);
    return mix(mix(mix(h3(i), h3(i + vec3(1, 0, 0)), f.x), mix(h3(i + vec3(0, 1, 0)), h3(i + vec3(1, 1, 0)), f.x), f.y),
               mix(mix(h3(i + vec3(0, 0, 1)), h3(i + vec3(1, 0, 1)), f.x), mix(h3(i + vec3(0, 1, 1)), h3(i + vec3(1, 1, 1)), f.x), f.y), f.z); }
  float fbm3(vec3 p) { return .55 * vn3(p) + .30 * vn3(p * 2.03 + 7.1) + .15 * vn3(p * 4.11 + 3.3); }`,G3=`
  uniform float uAge, uR0, uR1, uH, uSeed;
  varying vec3 vW, vN; varying vec3 vC;
  void main() {
    float a = atan(position.z, position.x), v = position.y + .5;
    float rise = 1. - pow(1. - min(uAge / .26, 1.), 2.4), fall = smoothstep(.30, 1., uAge);
    float r = mix(uR0, uR1, .75 * rise + .25 * uAge) + v * v * uR1 * (.42 + .10 * sin(a * 3. + uSeed * 3.)) * (.5 + .5 * rise + .5 * fall);
    vec3 p = vec3(cos(a) * r, v * uH * rise * (1. - .72 * fall), sin(a) * r);
    vC = vec3(cos(a), v, sin(a)); vN = normalize(vec3(cos(a), .35 + .5 * v, sin(a)));
    vec4 w = modelMatrix * vec4(p, 1.); vW = w.xyz;
    gl_Position = projectionMatrix * viewMatrix * w;
  }`,U3=`
  uniform float uAge, uSeed, uOpacity; uniform vec3 uSun, uC;
  varying vec3 vW, vN; varying vec3 vC;
  ${Cd}
  void main() {
    float a = atan(vC.z, vC.x), x = a * 1.43239 + .30 * sin(a * 2. + uSeed * 6.), id = mod(floor(x), 9.), f = fract(x) - .5, own = h3(vec3(id * 3.1 + 1.7, uSeed * 23., 4.));
    f = (f + .12 * (own - .5)) * (1. + 1.1 * uAge); float hump = max(0., 1. - 4. * f * f), top = .20 + (.22 + .58 * own * own) * hump * (.55 + .45 * hump), in_ = top - vC.y, px = fwidth(vC.y) + 1e-4;
    float n = fbm3(vec3((vW.x - uC.x) * 13., (vW.y - uC.y) * 4. - uAge * 1.4, (vW.z - uC.z) * 13.) + uSeed * 17.), gone = 1.05 * smoothstep(.34, 1., uAge);
    float a_ = smoothstep(0., 1.3 * px, in_) * smoothstep(gone - .05, gone + .05, n + .30 * vC.y + .16), lip = (1. - smoothstep(.02 + .07 * hump, .05 + .07 * hump + px, in_ + .12 * (n - .5))) * smoothstep(.0, .35, hump);
    a_ *= mix(.16 + .20 * smoothstep(.47, .53, n), .80, lip) * uOpacity; if (a_ < .02) discard;
    vec3 N = normalize(vN) * (gl_FrontFacing ? 1. : -1.); float lit = smoothstep(-.02, .10, dot(N, uSun) + .3 * (n - .5));
    vec3 c = mix(mix(vec3(.25, .43, .52), vec3(.50, .68, .70), lit), mix(vec3(.62, .73, .83), vec3(1., .95, .84), lit), lip);
    gl_FragColor = vec4(c * c, a_);
    #include <colorspace_fragment>
  }`,V3=`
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
  }`,$3=`
  varying vec2 vQ; varying float vA;
  void main() {
    float d = length(vec2(vQ.x, vQ.y * .9));
    float a = (1. - smoothstep(.55, 1., d)) * vA * .9;
    if (a < .03) discard;
    gl_FragColor = vec4(mix(vec3(.20,.38,.48), vec3(.92,.84,.66), step(-.05, vQ.y + .5 * vQ.x)), a);
    #include <colorspace_fragment>
  }`,j3=`
  uniform float uAge, uOpacity, uDay; varying vec2 vUv;
  void main() { float d = length(vUv - .5) * 2.; float a = (1. - smoothstep(.2, 1., d)) * uOpacity * uDay * (1. - uAge) * min(1., uAge * 8.);
    if (a < .01) discard; gl_FragColor = vec4(.93, .95, .97, a);
    #include <colorspace_fragment>
  }`,K3=`
  varying vec3 vW; varying vec2 vQ;
  void main() { vQ = position.xz * 2.; vec4 w = modelMatrix * vec4(position, 1.); vW = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }`,X3=`
  uniform float uAge, uSeed, uOpacity; uniform vec3 uC;
  varying vec3 vW; varying vec2 vQ;
  ${Cd}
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
  }`;function Dd({scene:e,camera:t,rand:n=Math.random}){let o=(I,P)=>I+(P-I)*n(),r=0,a=[0,1,2].map(()=>{let I={uPhase:{value:0},uAmp:{value:.05},uFlex:{value:0},uSun:{value:Hd},uSea:{value:$n},uWet:{value:1}},P=new _e(new Ie,new mt({uniforms:I,vertexShader:I3,fragmentShader:q3,side:Ze,fog:!1}));return P.visible=!1,P.frustumCulled=!1,e.add(P),{mesh:P,u:I,leap:null}}),s=a[0].mesh,c=!1;function u(I){for(let P of a)P.mesh.geometry=I;c=!0}let p=new Af(1,1,1,48,8,!0),h=Array.from({length:6},()=>{let I={uAge:{value:0},uR0:{value:.1},uR1:{value:.3},uH:{value:.3},uSeed:{value:0},uOpacity:{value:1},uSun:{value:Hd},uC:{value:new $}},P=new _e(p,new mt({uniforms:I,vertexShader:G3,fragmentShader:U3,transparent:!0,depthWrite:!1,side:Ze,fog:!1}));return P.visible=!1,P.frustumCulled=!1,e.add(P),{mesh:P,u:I,t0:-1e9,life:1}}),i=new Bi(.5,40).rotateX(-Math.PI/2),m=Array.from({length:6},()=>{let I={uAge:{value:0},uSeed:{value:0},uOpacity:{value:1},uC:{value:new $}},P=new _e(i,new mt({uniforms:I,vertexShader:K3,fragmentShader:X3,transparent:!0,depthWrite:!1,fog:!1}));return P.visible=!1,P.frustumCulled=!1,P.renderOrder=-1,e.add(P),{mesh:P,u:I,t0:-1e9,life:1,r:.5}}),f=new Qo(1,1),d={value:1},x=Array.from({length:8},()=>{let I={uAge:{value:0},uOpacity:{value:.2},uDay:d},P=new _e(f,new mt({uniforms:I,vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }",fragmentShader:j3,transparent:!0,depthWrite:!1,fog:!1}));return P.visible=!1,P.frustumCulled=!1,e.add(P),{mesh:P,u:I,t0:-1e9,life:1.3,p:new $,size:.4}}),v=160,E=new Ie,M=new Float32Array(v*12),y=[];for(let I=0;I<v;I++){M.set([-1,-1,0,1,-1,0,1,1,0,-1,1,0],I*12);let P=I*4;y.push(P,P+1,P+2,P,P+2,P+3)}E.setAttribute("position",new ge(M,3)),E.setIndex(y),E.userData.dynamic=!0;let g=new ge(new Float32Array(v*12),3),S=new ge(new Float32Array(v*12),3),w=new ge(new Float32Array(v*4).fill(-1e9),1),_=new ge(new Float32Array(v*4),1);E.setAttribute("aP0",g),E.setAttribute("aV0",S),E.setAttribute("aT0",w),E.setAttribute("aSize",_);let l={uT:{value:0},uPx:{value:.001},uSea:{value:$n}},z=new _e(E,new mt({uniforms:l,vertexShader:V3,fragmentShader:$3,transparent:!0,depthWrite:!1,side:Ze,fog:!1}));z.frustumCulled=!1,z.visible=!1,e.add(z);let b=0,k=-1;function T(I,P,q,j=r){let ce=b;b=(b+1)%v;for(let de=ce*4;de<ce*4+4;de++)g.setXYZ(de,I.x,I.y,I.z),S.setXYZ(de,P.x,P.y,P.z),w.setX(de,j),_.setX(de,q);g.needsUpdate=S.needsUpdate=w.needsUpdate=_.needsUpdate=!0,k=Math.max(k,j+1.7)}let H=null,W=0,B=[-1e9,-1e9,-1e9,-1e9];function C(I){H=I}let L=I=>I.reduce((P,q)=>r-q.t0>q.life?q:r-P.t0>r-q.t0?P:q,I[0]),A=new $,R=new $;function D(I,P,q,j,ce=0){let de=q?1+.6*ce:.45,pe=q?.85:.5,K=L(h);K.t0=r,K.life=pe,K.mesh.position.set(I,$n-.01,P),K.mesh.visible=!0,K.u.uR0.value=q?.08:.04,K.u.uR1.value=q?.15*de:.08,K.u.uH.value=q?o(.32,.42)*de:o(.17,.24),K.u.uSeed.value=n(),K.u.uC.value.set(I,$n,P);let ie=L(m);ie.t0=r+(q?.13:.07),ie.life=q?3.2:2,ie.r=q?.55*de:.3,ie.mesh.position.set(I,$n+.004,P),ie.u.uSeed.value=n(),ie.u.uC.value.set(I,$n,P);let ue=Math.round(q?o(22,34)*Math.min(de,1.4):o(8,12)),ye=K.u.uR1.value;for(let ve=0;ve<ue;ve++){let Te=o(0,Math.PI*2),Ee=o(55,80)*Math.PI/180,We=q?o(1.5,3):o(1.1,2.2);A.set(I+Math.cos(Te)*ye*.8,$n+o(.02,.12),P+Math.sin(Te)*ye*.8),R.set(Math.cos(Te)*Math.cos(Ee)*We+j.x*.15,Math.sin(Ee)*We,Math.sin(Te)*Math.cos(Ee)*We+j.z*.15),T(A,R,o(.015,.03),r+(q?.06:0)+o(0,.05))}if(q){let ve=L(x);ve.t0=r,ve.life=o(.7,1),ve.size=o(.35,.5)*de,ve.p.set(I,$n+o(.1,.2),P),ve.u.uOpacity.value=o(.03,.05)}if(H){let ve=W;W=(W+1)%4,H[ve].set(I,P,0,q?1:.6),B[ve]=r}}let O=new Kt,V=new Kt,U=new ze,Z=new $(0,1,0),X=new $(0,0,1),Y=new $,re=new $,ae=new $;function ne(I,P,q=o(0,Math.PI*2)){let j=c&&a.find(De=>!De.leap);if(!j)return!1;let ce=o(.5,.66),de=o(.4,.75),pe=.55*ce,K=de+pe,ie=Math.sqrt(2*K/Wa),ue=2*ie,ye=Wa*ie,ve=o(1.7,2.6),Te=ve/ue,Ee=(ye-Math.sqrt(ye*ye-2*Wa*pe))/Wa,We=n()<.55?o(.6,1):o(0,.3);return j.leap={t0:r,L:ce,dur:ue,vy:ye,vh:Te,dir:new $(Math.cos(q),0,Math.sin(q)),x0:I,z0:P,depth:pe,tOut:Ee,tIn:ue-Ee,roll:(n()<.5?-1:1)*(.15+.75*We),slap:We,kick:n()<.5?-1:1,phase:o(0,6.28),crossed:0},j.mesh.scale.setScalar(ce),j.mesh.visible=!0,!0}let Q=[];function ee(I){if(!c)return!1;let P=r,q=o(0,Math.PI*2),j=null;for(let ce of I){let de=ce===j;j=ce,de||(q=o(0,Math.PI*2)),Q.push({at:P,x:ce.x+(de?o(-1.6,1.6):0),z:ce.z+(de?o(-1.6,1.6):0),a:q+o(-.5,.5)}),P+=de?o(.25,1.1):o(.4,2.2)}return!0}function se(I,P,q){return q.set(I.x0+I.dir.x*I.vh*P,$n-I.depth+I.vy*P-.5*Wa*P*P,I.z0+I.dir.z*I.vh*P)}function te(I,P){let q=I.leap,j=r-q.t0,ce=I.u;if(j>q.dur+.25){I.leap=null,I.mesh.visible=!1;return}se(q,j,I.mesh.position);let de=Math.max(0,j-.05);re.set(q.dir.x*q.vh,q.vy-Wa*de,q.dir.z*q.vh),U.lookAt(re,Y,Z),O.setFromRotationMatrix(U);let pe=Math.min(1,Math.max(0,(j-q.tOut)/Math.max(q.tIn-q.tOut,.01)));O.multiply(V.setFromAxisAngle(X,q.roll*(pe*pe*(3-2*pe)))),I.mesh.quaternion.copy(O);let K=j-q.tOut,ie=j<q.tOut?1:Math.exp(-Math.max(0,K)/.12);q.phase+=P*(j<q.tOut?8:5)*6.2832,ce.uPhase.value=q.phase,ce.uAmp.value=.1*ie+.012,ce.uFlex.value=q.kick*.5*(.15*oe(.55,.95,pe)-.1*Math.exp(-Math.max(0,K)/.1)*(j>q.tOut?1:0)),K>0&&K<.22&&n()<Math.min(1,P*50)&&(I.mesh.localToWorld(ae.set(0,0,-.42)),T(ae,re.clone().multiplyScalar(.5).add(R.set(o(-.4,.4),o(-.2,.5),o(-.4,.4))),o(.025,.045))),q.crossed===0&&j>=q.tOut&&(q.crossed=1,se(q,q.tOut,A),D(A.x,A.z,!1,re)),q.crossed===1&&j>=q.tIn&&(q.crossed=2,se(q,q.tIn,A),D(A.x,A.z,!0,re,q.slap))}function oe(I,P,q){let j=Math.min(1,Math.max(0,(q-I)/(P-I)));return j*j*(3-2*j)}function G(I){r+=I;for(let P=Q.length-1;P>=0;P--)if(r>=Q[P].at){let q=Q.splice(P,1)[0];ne(q.x,q.z,q.a)}for(let P of a)P.leap&&te(P,I);for(let P of h){let q=(r-P.t0)/P.life;P.mesh.visible=q>=0&&q<=1,P.mesh.visible&&(P.u.uAge.value=q)}for(let P of m){let q=(r-P.t0)/P.life;P.mesh.visible=q>=0&&q<=1,P.mesh.visible&&(P.u.uAge.value=q,P.mesh.scale.setScalar(2*P.r*(.45+.55*(1-Math.pow(1-Math.min(1,q*3),2)))))}for(let P of x){let q=(r-P.t0)/P.life;P.mesh.visible=q>=0&&q<=1,P.mesh.visible&&(P.u.uAge.value=q,P.mesh.position.copy(P.p).y+=.12*q*P.life,P.mesh.quaternion.copy(t.quaternion),P.mesh.scale.setScalar(P.size*(.7+.6*q)))}if(z.visible=r<k,l.uT.value=r,z.visible&&(l.uPx.value=2*Math.tan(t.fov*Math.PI/360)/(globalThis.innerHeight||720)),H)for(let P=0;P<4;P++){let q=r-B[P];q>4.5?H[P].w=0:H[P].z=q}}return{fish:s,fishes:a.map(I=>I.mesh),setBody:u,setRipples:C,setDay(I){d.value=I},start:ne,school:ee,update:G,splash:D,parts:{crowns:h,foams:m,mists:x,drops:z},get active(){return Q.length>0||a.some(I=>I.leap)},get ready(){return c}}}var{sin:Pa,cos:ws,PI:Fa,min:Nr,max:Or,hypot:Y3,abs:Fd}=Math,Vc=2*Fa,Z3=(e,t,n)=>e+(t-e)*n,Q3=.4,J3=.02,e5=1.15,t5=new ze;var io=6,Na=7,Wd=[.9,1.02,1.08,1.04,.92,.66],o5=.088,Pd={full:[0,3,1,4,0,2,5,io,io,io,io,io,Na,Na],light:[0,3,1,4,2,io,io,io,Na,Na]},n5=[[0,.045],[.25,.25],[.5,.435],[.75,.58],[.91,.64],[.985,.61],[.99,.52],[.955,.4],[.915,.27],[.87,.135],[.815,.02],[.755,-.045],[.5,-.05],[.25,-.035],[0,-.03]],r5=[[0,.02],[.25,.065],[.5,.065],[.67,.02],[.755,-.09],[.768,-.23],[.725,-.375],[.635,-.5],[.505,-.59],[.355,-.62],[.215,-.575],[.105,-.45],[.045,-.29],[0,-.11]],a5=(e,t)=>{let n=e.length-1,o=Nr(n-1e-6,Or(0,t*n)),r=Math.floor(o),a=o-r,s=c=>e[Or(0,Nr(n,c))];return[0,1].map(c=>{let u=s(r-1)[c],p=s(r)[c],h=s(r+1)[c],i=s(r+2)[c];return .5*(2*p+(h-u)*a+(2*u-5*p+4*h-i)*a*a+(3*p-u-3*h+i)*a*a*a)})};function s5(e,t,n){let o=a5(t?r5:n5,n),r=(c,u)=>Or(0,1-Fd(n-c)/u),a=Or(0,Nr(1,(o[0]-.35)/.3)),s=1;return e===1&&(s+=t?.13*r(.5,.09):.1*r(.34,.07)-.05*r(.46,.12)),e>=2&&e<=4&&(s+=a*(t?.022*ws(n*Vc*11)+(e===2?0:.1*r(.5,.06)):.016*ws(n*Vc*14)+.055*r(.41,.05)-.045*r(.56,.1))),e===5&&(s-=t?.05:.03*r(.4,.2)),[o[0]*s,o[1]*s]}function i5(e){let t={pos:[],nor:[],part:[],ink:[],index:[]},n={pos:[],nor:[],part:[],ink:[],index:[]},o=(s,c,u,p,h)=>(s.pos.push(...c),s.nor.push(...u),s.part.push(...p),s.ink.push(...h),s.pos.length/3-1);e.forEach((s,c)=>{let u=c*7%10/10,p=(i,m)=>i.forEach(([f,d,x,v,E],M)=>{let y=i[Or(0,M-1)],g=i[Nr(i.length-1,M+1)],S=-(g[1]-y[1])/(Fd(g[0]-y[0])+1e-6);for(let w=0;w<m;w++){let _=w/m*Vc,l=Y3(1,S),z=o(t,[d*ws(_),v+x*Pa(_),f],[ws(_)/l,Pa(_)/l,S/l],[c,0,u,s],E);if(M){let b=z-m,k=z-w+(w+1)%m;t.index.push(b,k-m,z,k-m,k,z)}}}),h=(i,m,f)=>i.forEach((d,x)=>{let v=o(t,[d[0]-m,d[1],d[2]],[0,1,0],[c,0,u,s],f);o(t,[d[0]+m,d[1]+m,d[2]],[0,1,0],[c,0,u,s],f),x&&t.index.push(v-2,v-1,v,v-1,v+1,v)});if(s<6){let i=o5*Wd[s],m=[[.3,.28,.24],[.22,.2,.1],[.05,.036,.03],[.105,.042,.022],[.15,.075,.03],[.15,.165,.26]][s],f=m.map(x=>x*.42),d=Wd[s];p([[-.03,3e-4,3e-4,0,f],[-.0285,.0026,.0024,0,f],[-.024,.0033,.003,0,f],[-.0205,.0024,.0024,0,f],[-.016,.0044,.0044,4e-4,m],[-.008,.0054,.0052,6e-4,m],[-.001,.004,.004,0,m],[.004,.0032,.0031,0,f],[.014,.0036,.0034,-4e-4,f],[.026,.0026,.0025,-.0012,f],[.035,4e-4,4e-4,-.002,f]].map(([x,v,E,M,y])=>[x*d,v*d,E*d,M*d,y]),8);for(let x of[-1,1]){h([[x*.0014,.002,-.0275],[x*.007,.006,-.0385],[x*.012,.0085,-.048]].map(v=>v.map(E=>E*d)),42e-5*d,[.1,.075,.055]),h([[x*.0118,.0084,-.0476],[x*.013,.009,-.05]].map(v=>v.map(E=>E*d)),.0011*d,[.16,.1,.05]);for(let v of[-.016,-.009,-.003])h([[x*.003,-.003,v],[x*.009,-.004,v-.003],[x*.012,-.013,v-.001]].map(E=>E.map(M=>M*d)),4e-4*d,[.08,.06,.045])}for(let x of[-1,1])for(let v of[1,0]){let M=[.34,.72,1],y=v?5e-4:-.0085,g=o(t,[x*.0028*d,.0016,y*d],[0,1,0],[c,x*(1+v),0,s],[0,0,0]),S=M.map(w=>Array.from({length:27},(_,l)=>{let[z,b]=s5(s,v,l/26).map(T=>T*w),k=.055*Pa(Nr(1,z)*Fa)+(v?0:.01);return o(t,[x*(.0028*d+z*i),.0016+k*i,y*d-b*i],[-x*.16*ws(Nr(1,z)*Fa),1,0],[c,x*(1+v),w,s],[z,b,l/26])}));for(let w=0;w<26;w++){t.index.push(g,S[0][w],S[0][w+1]);for(let _ of[0,1])t.index.push(S[_][w],S[_+1][w],S[_][w+1],S[_][w+1],S[_+1][w],S[_+1][w+1])}}}else if(s===io){let i=[.016,.014,.013],m=[.62,.37,.03],f=[.72,.68,.58];p([[-.018,3e-4,3e-4,-.001,i],[-.0172,.0034,.0032,-.001,i],[-.0135,.0043,.0042,-6e-4,i],[-.0112,.004,.004,0,m],[-.0085,.0068,.0066,8e-4,m],[-.0062,.0077,.0075,.001,i],[-.001,.0076,.0074,8e-4,i],[.0015,.0066,.0064,4e-4,m],[.004,.008,.0076,2e-4,m],[.0058,.0085,.0081,0,i],[.011,.0084,.0079,-8e-4,i],[.0128,.0078,.0074,-.0012,f],[.0168,.0052,.005,-.0024,f],[.019,4e-4,4e-4,-.0032,f]],10);for(let d of[-1,1]){h([[d*.0012,.0016,-.0168],[d*.0036,.0052,-.0205],[d*.0052,.0034,-.0238]],45e-5,i),[-.008,-.004,.001].forEach((x,v)=>h([[d*.0045,-.004,x],[d*.0085,-.0075,x+.001+.002*v],[d*.0075,-.0125,x+.003+.003*v]],v===2?.0013:7e-4,v===2?[.42,.22,.02]:i));for(let x of[0,1])r(c,d,x,x?.0125:.0185,x?.0052:.0068,[d*.0052,.0062,x?-.001:-.004],s,.28)}}else{let i=[.1,.3,.06],m=[.02,.2,.52],f=[.012,.022,.03],d=[.03,.16,.12],x=[[-.033,4e-4,4e-4,0,d],[-.032,.0048,.0036,0,d],[-.0285,.0062,.0046,0,d],[-.025,.005,.004,0,d],[-.0238,.0022,.0022,0,f],[-.0215,.0046,.0048,2e-4,i],[-.014,.0062,.0068,8e-4,i],[-.007,.0052,.0056,4e-4,i],[-.003,.0034,.0034,0,f]];for(let v=0;v<=18;v++){let E=v/18;x.push([E*.078,Z3(.0032,.0021,E**.6)*(1+.22*Or(0,E-.8)*5),.0024,-.0016*Pa(E*Fa*.9)-.004*E*E,v%2?m:v%4?[.016,.11,.3]:f])}x.push([.08,3e-4,3e-4,-.004,f]),p(x,8);for(let v of[-1,1]){h([[v*.001,-.004,.078],[v*.0026,-.0042,.0865]],9e-4,f);for(let E of[0,1])r(c,v,E,.064,E?.0185:.015,[v*.003,.0062,E?-.005:-.015],s,E?-.1:.1)}}});function r(s,c,u,p,h,i,m,f){let d=m===io?7:12,x=-1;for(let v=0;v<=d;v++){let E=v/d,M=h*(m===io?Pa(Fa*(.08+.88*E))**.7:Nr(1,.22+3.2*E)**.7*(1-Or(0,(E-.72)/.28)**2.2)**.5*(u?1-.25*E:.78+.22*E)),y=-f*p*E,g=[.38,-.62].map(S=>o(n,[i[0]+c*E*p,i[1]+.04*p*Pa(E*Fa),i[2]+y-S*M],[0,1,0],[s,c*(1+u),E,m],[E*p,S*M,S>0?0:1]));x>=0&&n.index.push(x,x+1,g[0],x+1,g[1],g[0]),x=g[0]}}let a=s=>{let c=new Ie;for(let[u,p,h]of[["position",3,s.pos],["normal",3,s.nor],["part",4,s.part],["ink",3,s.ink]])c.setAttribute(u,new Oe(h,p));return c.setIndex(s.index),c.boundingSphere=new ko(new $,1e4),c};return{solid:a(t),clear:a(n)}}var c5=e=>`attribute vec4 part; attribute vec3 ink; uniform vec4 flyAt[${e}], flyHow[${e}]; uniform float flyClock, flyAll; varying vec4 vPart; varying vec3 vInk, vFace, vAt;
vec3 about(vec3 v, vec3 lean, float yaw) { float s = sin(lean.x), c = cos(lean.x); v = vec3(c * v.x - s * v.y, s * v.x + c * v.y, v.z); s = sin(lean.y); c = cos(lean.y); v = vec3(v.x, c * v.y - s * v.z, s * v.y + c * v.z); s = sin(yaw); c = cos(yaw); return vec3(c * v.x + s * v.z, v.y, c * v.z - s * v.x); }
void main() {
  int k = int(part.x + .5); vec4 a = flyAt[k], h = flyHow[k]; h.w *= flyAll; vec3 p = position, n = normal; vPart = part; vInk = ink;
  if (part.y != 0.) {
    float side = sign(part.y), hind = abs(part.y) - 1., up = h.z * (1. - .07 * hind), x = abs(p.x), root = .003, back = 0.;
    if (part.w > 5.5) { float bee = step(part.w, 6.5); up = mix(.10, .16 + mix(.34, .75, bee) * sin(flyClock * mix(47., 131., bee) + part.x * 2. + hind * mix(1.4, .4, bee)), h.z); back = bee * (1. - h.z) * 1.05; }
    float out_ = x - root, s = sin(back), c = cos(back), y0 = p.y, z = p.z; p.x = c * out_; p.z = z + s * out_; float t = sin(up), u = cos(up); x = p.x; p = vec3(side * (root + x * u - (y0 - .0016) * t), .0016 + x * t + (y0 - .0016) * u, p.z); x = abs(n.x) * sign(n.x * side); n = vec3(side * (x * u - n.y * t), x * t + n.y * u, n.z);
  }
  p = about(p * h.w, h.xyz, a.w) + a.xyz; vFace = about(n, h.xyz, a.w); vAt = p; vec4 e = viewMatrix * vec4(p, 1.); gl_Position = h.w < .01 ? vec4(2., 2., 2., 1.) : projectionMatrix * e;
}`,Nd=`const vec3 SUN = vec3(.840, .242, .485);

vec3 daylight(vec3 n, float thin) { float d = dot(n, SUN), lit = max(smoothstep(-.02, .13, d), .74 * thin * smoothstep(.02, .20, -d)); return mix(vec3(.47, .52, .70), vec3(1.25, 1.12, .91), lit) * (.93 + .07 * n.y); }`,l5=`float wpSpot(vec2 q, vec2 at, vec2 r, float px) { float d = length((q - at) / r); return 1. - smoothstep(1. - px / r.x, 1. + px / r.x, d); }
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
}`,f5=`varying vec4 vPart; varying vec3 vInk, vFace, vAt; ${Nd}
${l5}
void main() { vec3 n = normalize(vFace), look = normalize(cameraPosition - vAt), c; vec3 wide = fwidth(vInk); float thin = 0.;
  if (part_wing(vPart.y)) { float back = step(dot(n, look), 0.); c = wingPaint(vPart.w, vInk.xy, vPart.z, vInk.z, abs(vPart.y) - 1., back, max(wide.x, wide.y)); if (back > .5) n = -n; thin = vPart.w < 1.5 ? .85 : .40; }
  else { c = vInk; float nap = pow(1. - max(dot(n, look), 0.), 2.); c += (c * .8 + .012) * nap; if (vPart.w > 6.5) c += vec3(.05, .09, .10) * pow(max(dot(n, normalize(look + SUN)), 0.), 24.) * 4.; }
  gl_FragColor = vec4(c * daylight(n, thin), 1.);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`.replace("part_wing(vPart.y)","abs(vPart.y) > .5"),u5=`varying vec4 vPart; varying vec3 vInk, vFace, vAt; ${Nd}
void main() { vec3 n = normalize(vFace), look = normalize(cameraPosition - vAt); if (dot(n, look) < 0.) n = -n; float px = max(fwidth(vInk.x), fwidth(vInk.y)), t = vPart.z, bee = step(vPart.w, 6.5), x = vInk.x, y = vInk.y, hold = 1. - smoothstep(.0006, .0016, px);
  float lead = 1. - smoothstep(.03, .07, vInk.z), trail = smoothstep(.96, .99, vInk.z), rib = 1. - smoothstep(.00022, .00045 + px, abs(y - .0012 - .10 * x * (1. - bee))), rib2 = 1. - smoothstep(.0002, .0004 + px, abs(y + .0022 + .06 * x)), cell = 0.; vec2 g = vec2(x / .0031 + .5 * mod(floor(y / .0023), 2.), y / .0023), f = abs(fract(g) - .5); cell = smoothstep(.40, .47, max(f.x, f.y)) * hold * (1. - bee);
  float vein = clamp(max(max(lead, trail * .5), max(max(rib, rib2) * .8, cell * .55)), 0., 1.), mark = (1. - bee) * step(.80, t) * step(t, .875) * step(vInk.z, .24); vec3 film = mix(vec3(.60, .66, .62), vec3(.78, .60, .28), (1. - bee) * (.35 + .4 * t)), c = mix(film, vec3(.045, .036, .028), max(vein, mark)); float shine = pow(max(dot(n, normalize(look + SUN)), 0.), 22.) + .25 * pow(1. - max(dot(n, look), 0.), 3.);
  float a = clamp(mix(.16, .17, bee) + vein * mix(.50, .22, bee) + mark * .7 + shine * .55, 0., .92); gl_FragColor = vec4(c * daylight(n, .8) + shine * vec3(.9, .85, .7), a);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`;function Od({scene:e,phone:t=!1}){let n=t?Pd.light:Pd.full,o=n.length,r=Array.from({length:o},()=>new Mt),a=Array.from({length:o},()=>new Mt),s={value:0},c={value:1},{solid:u,clear:p}=i5(n),h={flyAt:{value:r},flyHow:{value:a},flyClock:s,flyAll:c},i=(S,w,_)=>{let l=new _e(S,new mt({uniforms:h,vertexShader:c5(o),fragmentShader:w,side:Ze,fog:!1,..._}));return l.frustumCulled=!1,l.visible=!1,l.matrixAutoUpdate=!1,e.add(l),l},m=i(u,f5,{}),f=i(p,u5,{transparent:!0,depthWrite:!1});m.name="insects",f.name="insect_wings",f.renderOrder=3;let d=S=>n.flatMap((w,_)=>(S==="butterfly"?w<6:w===S)?[_]:[]);function x(S,w,_,l,z,b,k,T,H=1){r[S].set(w,_,l,z),a[S].set(b,k,T,H)}let v=new ze,E=new eo,M=new ko,y=S=>(M.radius=Q3,M.center.set(S.x,S.y,S.z),E.intersectsSphere(M)?!0:(M.center.y=2*J3-S.y,E.intersectsSphere(M)));function g(S){let w=!1,_=!1;if(c.value>0){S.updateWorldMatrix(!0,!1);let l=v.copy(S.projectionMatrix).elements;for(let z of[0,5,8,9])l[z]/=e5;E.setFromProjectionMatrix(v.multiply(t5.copy(S.matrixWorld).invert()));for(let z=0;z<o&&!(w&&_);z++)a[z].w>0&&!(w&&n[z]<io)&&y(r[z])&&(w=!0,_||=n[z]>=io)}m.visible=w,f.visible=_}return{mesh:m,wings:f,roll:n,of:d,pose:x,at:r,how:a,clock:s,all:c,held:!1,away:S=>{a[S].w=0},look:g,show(){let S=c.value>0;m.visible=S&&a.some(w=>w.w>0),f.visible=S&&n.some((w,_)=>w>=io&&a[_].w>0)}}}var{sin:Ro,cos:br,PI:jc,min:d5,max:m5,abs:Kc,hypot:Id,sqrt:Gd}=Math,Oa=2*jc,p5=(e,t,n)=>e+(t-e)*n,Ji=[36,52],bn=.02,Xc=[{at:[-14.6,-14.2],r:1.5,pads:7},{at:[23.2,20.6],r:1.3,pads:5}],h5=[[10.75,15.08,2.5],[-8.9,-18.1,2.4]],v5=(e,t)=>{let n=e-at.centre[0],o=t-at.centre[1];return Kc(n*at.axis[0]+o*at.axis[1])<5.5&&Kc(o*at.axis[0]-n*at.axis[1])<2.4},qd=[-.72,-.17];function Ud(e){let t=5190,n=()=>(t=Math.imul(t,1664525)+1013904223>>>0)/4294967296,o=[];for(let r of Xc){let a=[];for(let s=0;s<9e3&&a.length<r.pads;s++){let c=n()*Oa,u=r.r*Gd(n()),p=r.at[0]+br(c)*u*1.25,h=r.at[1]+Ro(c)*u,i=n()*Oa,m=n(),f=e(p,h);if(f==null||f<qd[0]||f>qd[1]||h5.some(([x,v,E])=>Id(p-x,h-v)<E)||v5(p,h))continue;let d=.085+.085*m**1.3;a.some(x=>Id(x[0]-p,x[2]-h)<.98*(x[3]+d))||a.push([p,f,h,d,i,m])}o.push(...a)}return{pads:o}}function Vd(e,{level:t,time:n},o=!1){let r=Ud(e).pads,a=[],s=[],c=[],u=[],p=o?16:22,h=(x,v,E)=>(a.push(...x),s.push(v[0],v[1]),c.push(...E),a.length/3-1);for(let[x,,v,E,M,y]of r){let g=y>.82?.02:.004,S=[0,.5,.86,1],w=a.length/3;S.forEach((_,l)=>{for(let z=0;z<=p;z++){let b=M+.2+(Oa-.4)*z/p,k=1+.03*Ro(b*5+y*30)+.02*Ro(b*9),T=E*_*(l?k:0),H=l?1:0;h([x+br(b)*T*H,bn+.007+g*_**4*(1+.5*Ro(b*3+y*9))+.0025*_*_*Ro(b*4+y*20),v+Ro(b)*T*H],[x,v],[y*.9,(b-M)/Oa,_])}});for(let _=0;_<S.length-1;_++)for(let l=0;l<p;l++){let z=w+_*(p+1)+l;_&&u.push(z,z+1,z+p+1),u.push(z+1,z+p+2,z+p+1)}}let i=r.filter((x,v)=>v%4===1&&x[5]<.8);i.forEach(([x,,v,E,M,y],g)=>{let S=M+3,w=x+br(S)*E*1.05,_=v+Ro(S)*E*1.05,l=.07+.02*(y*7.3%1),z=g%4===3?.55:1;if([[5,1,.16,.024,1],[7,.94,.42,.021,2],[6,.74,.78,.017,2],[5,.5,1.12,.012,2]].forEach(([k,T,H,W,B],C)=>{for(let L=0;L<k;L++){let A=M+(L+C*.37)/k*Oa,R=l*T,D=p5(1.35,H,z),O=br(A),V=Ro(A),U=a.length/3;for(let Z=0;Z<=3;Z++)for(let X=-1;X<=1;X++){let Y=Z/3,re=W/.024*.3*l*Ro(jc*d5(1,.12+Y*.8))**.8*(Z===3?.1:1)*X,ae=R*Ro(D)*Y+R*.22*Y*Y-R*.16*(1-Kc(X))*Ro(jc*Y);h([w+O*(R*br(D)*Y+.006)-V*re,bn+.012+.004*C+ae,_+V*(R*br(D)*Y+.006)+O*re],[x,v],[B+y*.9,X,Y])}for(let Z=0;Z<3;Z++)for(let X=0;X<2;X++){let Y=U+Z*3+X;u.push(Y,Y+1,Y+3,Y+1,Y+4,Y+3)}}}),z===1)for(let k=0;k<14;k++){let T=k*2.4,H=.004+.016*Gd(k/14),W=br(T),B=Ro(T),C=bn+.03+.014*(1-k/20),L=a.length/3;h([w+W*H*.5-B*.002,bn+.018,_+B*H*.5+W*.002],[x,v],[3,0,0]),h([w+W*H*.5+B*.002,bn+.018,_+B*H*.5-W*.002],[x,v],[3,0,0]),h([w+W*H*1.3,C,_+B*H*1.3],[x,v],[3,0,1]),u.push(L,L+1,L+2)}});let m=new Ie;m.setAttribute("position",new Oe(a,3)),m.setAttribute("floats",new Oe(s,2)),m.setAttribute("made",new Oe(c,3)),m.setIndex(u),m.computeVertexNormals();{let x=m.attributes.normal;for(let v=0;v<x.count;v++)x.getY(v)<0&&x.setXYZ(v,-x.getX(v),-x.getY(v),-x.getZ(v))}let f=new Et({side:Ze});f.name="water_lilies",f.customProgramCacheKey=()=>"water-lilies",f.onBeforeCompile=x=>{Object.assign(x.uniforms,{lilyLevel:t,lilyTime:n}),x.vertexShader=`attribute vec2 floats; attribute vec3 made; uniform float lilyLevel, lilyTime; varying vec3 vLily;
`+x.vertexShader.replace("#include <begin_vertex>",`vec3 transformed = position; vLily = made;
      { vec2 arm = position.xz - floats; float a = lilyTime * .62 + floats.x * 1.9 + floats.y * 1.3; transformed.y += lilyLevel - ${bn.toFixed(3)} + .0016 * sin(a * 1.7) + dot(arm, vec2(sin(a), cos(a * .83))) * .018; transformed.xz += .012 * vec2(sin(a * .57), cos(a * .43)); transformed = mix(transformed, vec3(floats.x, ${(bn-.05).toFixed(3)}, floats.y), smoothstep(${Ji[0].toFixed(1)}, ${Ji[1].toFixed(1)}, distance(cameraPosition.xz, floats))); }`),x.fragmentShader=`varying vec3 vLily;
`+x.fragmentShader.replace("#include <color_fragment>",x5)};let d=new _e(m,f);return d.name="water_lilies",d.userData.pads=r.length,d.userData.flowers=i.length,m.computeBoundingSphere(),d}var $c={toward:[-.866,-.5],run:1.02};function $d(e,{level:t},n=!1){let o=n?9:14,r=[],a=[],s=[];for(let[h,,i,m,f]of Ud(e).pads){let d=m5(.03,bn-e(h,i)),x=d*$c.run;for(let[v,E,M,y,g,S]of[[-.012,-.008,1.02,1.2,0,.34],[$c.toward[0]*x,$c.toward[1]*x,.84,1.1+.35*d,d/1.33,.52*Math.exp(-d*.9)]]){let w=r.length/3,_=h+v,l=i+E,z=(b,k,T)=>{r.push(_+br(k)*m*b,bn+.0035,l+Ro(k)*m*b),a.push(g,T)};z(0,0,S);for(let[b,k]of[[M*.82,S],[M*y,0]])for(let T=0;T<o;T++)z(b,f+T/o*Oa,k);for(let b=0;b<o;b++){let k=w+1+b,T=w+1+(b+1)%o;s.push(w,T,k,k,T,k+o,T,T+o,k+o)}}}let c=new Ie;c.setAttribute("position",new Oe(r,3)),c.setAttribute("shade",new Oe(a,2)),c.setIndex(s),c.computeBoundingSphere();let u=new mt({uniforms:{lilyLevel:t},transparent:!0,depthWrite:!1,fog:!1,side:Ze,vertexShader:`attribute vec2 shade; uniform float lilyLevel; varying float vShade; void main() { vec3 p = position; p.y += lilyLevel - ${bn.toFixed(3)}; float far = distance(cameraPosition.xz, p.xz); vShade = shade.y * (1. - smoothstep(${(Ji[0]*.7).toFixed(1)}, ${Ji[0].toFixed(1)}, far)); p.xz += (cameraPosition.xz - p.xz) * shade.x / (shade.x + max(.05, cameraPosition.y - p.y)); gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.); }`,fragmentShader:`varying float vShade; void main() { gl_FragColor = vec4(.010, .034, .040, vShade);
      #include <colorspace_fragment>
    }`}),p=new _e(c,u);return p.name="lily_shade",p.renderOrder=2,p}var x5=`
{ float kind = floor(vLily.x + .0001), id = (vLily.x - kind) / .9; vec3 c;
  if (kind < .5) { float k = vLily.z, a = vLily.y * 6.28318, foot = fwidth(vLily.z), near = 1. - smoothstep(.05, .20, foot); float vein = abs(fract(vLily.y * 17. + .5) - .5) * 2.; vein = smoothstep(.16 + .10 * k, .02, vein) * smoothstep(.05, .3, k); float web = smoothstep(.30, .0, abs(fract(k * 7. + .25 * sin(a * 17.)) - .5)) * .3 * smoothstep(.2, .6, k);
    c = mix(vec3(.062, .170, .040), vec3(.185, .330, .070), fract(id * 7.31)); c = mix(c, vec3(.340, .390, .090), .55 * step(.86, fract(id * 13.7))); c *= .84 + .22 * k + .10 * sin(a * 3. + id * 20.); c = mix(c, c * 1.55 + .015, vein * .62 * near + web * near * .4); c = mix(c, vec3(.300, .110, .045), .70 * smoothstep(.90, 1., k + .03 * sin(a * 6. + id * 40.))); c = mix(c, vec3(.330, .245, .070), .6 * smoothstep(.55, .9, sin(a * 2. + id * 31.) * sin(k * 5. + id * 17.)));
    if (!gl_FrontFacing) c = mix(c, vec3(.260, .090, .060), .0); }
  else if (kind < 1.5) { c = mix(vec3(.360, .420, .190), vec3(.880, .760, .700), smoothstep(.05, .7, vLily.z)); }
  else if (kind < 2.5) { c = mix(vec3(.860, .610, .520), vec3(.960, .930, .850), smoothstep(.0, .55, vLily.z)); c *= .93 + .07 * sin(vLily.y * 14.) * (1. - smoothstep(.1, .4, fwidth(vLily.y))); c *= mix(.72, 1.06, smoothstep(.0, .5, vLily.z)); }
  else c = mix(vec3(.760, .370, .030), vec3(.980, .720, .110), vLily.z);
  diffuseColor.rgb = c; }
`;function Yc(e,t,n,o,r){let a=t*n-e*o,s=e*n+t*o-r,c=.5+.5*Math.sin(.4*s+1.35*Math.sin(.19*a+.6*Math.sin(.05*s))+.8*Math.sin(.083*a-.021*r+1.7));return c*c*(1.5-.5*c)}function Zc(e,t,n,o,r,a){let s=Yc(t,n,o,r,a*1.7),c=.5+1.15*s,u=.95*s-.12,p=c*Math.sin(u),h=c*Math.cos(u),i=e[0],m=e[1];return e[0]=i*h-m*p,e[1]=i*p+m*h,e}var bs=.02,Qc=new $(14,0,0),Ia={c:new $(31.3,11.5,-3.2),r:3.4,y0:8.5,y1:14.5};function jd(e){let t=e>>>0;return()=>{t=t+1831565813>>>0;let n=t;return n=Math.imul(n^n>>>15,n|1),n^=n+Math.imul(n^n>>>7,n|61),((n^n>>>14)>>>0)/4294967296}}var Nt=(e,t,n)=>{let o=Math.min(1,Math.max(0,(n-e)/(t-e)));return o*o*(3-2*o)};function g5(e,t={},{side:n=Ze,blending:o=sf}={}){return new mt({uniforms:{uColor:{value:new $e},uColor2:{value:new $e},uAlpha:{value:1},uT:{value:0},...t},vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`uniform vec3 uColor, uColor2; uniform float uAlpha, uT; varying vec2 vUv;
      void main(){ vec2 p = vUv; float aa = fwidth(p.x) + fwidth(p.y); vec4 o = vec4(0.); ${e}
        o.a *= uAlpha; if (o.a < 0.02) discard; gl_FragColor = o;
        #include <colorspace_fragment>
      }`,transparent:!0,depthWrite:!1,side:n,blending:o,fog:!1})}function Kd({scene:e,camera:t,groundY:n,still:o=!1,lightTier:r=!1,wind:a=null,seed:s=Math.random()*1e9|0}){let c=jd(s),u=(F,N)=>F+(N-F)*c(),p=0,h=new $,i=new $;function m(F,N,J=.7){t.getWorldDirection(h),h.y=0,h.lengthSq()<1e-6&&h.set(0,0,-1),h.normalize();let fe=Math.atan2(h.x,h.z)+(c()-.5)*J,me=u(F,N);return new $(t.position.x+Math.sin(fe)*me,0,t.position.z+Math.cos(fe)*me)}let f=Od({scene:e,phone:r}),d=f.of("butterfly").map(F=>({id:F,ph:c()*10,pos:new $,vel:new $,goal:null,rest:0,h:.85,yaw:c()*6.28,perch:null,sat:0,stay:0,open:1,shown:!1,beat:c()*6.28,pace:[26,21,23,21,25,31][f.roll[F]],lift:0,nod:0,bank:0,up:0,glide:0,calm:u(1,4),kick:0,next:0,sink:0})),x={x:0,z:0,c:0};function v(F,N){let J=a?.();return x.c=J?Yc(F,N,J.x,J.y,J.z):0,x.x=J?J.x*(.08+.42*x.c):0,x.z=J?J.y*(.08+.42*x.c):0,x}function E(F,N,J){let fe=f.roll[F.id],me=fe===1||fe>1&&fe<5;F.calm-=N,me&&F.calm<0&&J<.6&&(F.glide=u(.3,.8),F.calm=u(1.6,5)+F.glide),F.glide=Math.max(0,F.glide-N),F.glide||(F.beat+=N*F.pace*(.82+.45*J+.1*Math.sin(p*1.3+F.ph)));let Me=Math.sin(F.beat+.55*Math.sin(F.beat)),He=F.glide>0,Ne=He?.34+.05*Math.sin(p*9+F.ph)+.1*x.c:.6+.7*Me;return F.open+=(Ne-F.open)*(He?Math.min(1,N*14):Math.min(1,N*60)),F.sink+=((He?1:0)-F.sink)*Math.min(1,N*5),F.lift=He?0:-.013*Math.sin(F.beat+.55*Math.sin(F.beat)-.5),F.nod=He?-.05:.09*Math.cos(F.beat),Me}let M=[],y={x0:-14,x1:38,z0:-20,z1:18},g=()=>!1;function S(F,N,J){for(let fe=0;fe<30;fe++){let me=F?new $(F.x+u(-J,J),0,F.z+u(-J,J)):new $(u(y.x0,y.x1),0,u(y.z0,y.z1));if(!(F&&Math.hypot(me.x-F.x,me.z-F.z)<N)&&n(me.x,me.z)>.25&&!g(me.x,me.z))return me}return null}let w=!1,_=!1,l=u(15,35);function z(F){let N=d[0],J=F?new $(F.x,0,F.z):S(m(5,8,.3),0,1.5);return J?(N.pos.set(J.x,n(J.x,J.z)+N.h,J.z),N.goal=S(J,1,3),_=!0,!0):!1}let b=(F,N)=>(F[0]-N[0])**2+(F[1]-N[1])**2+(F[2]-N[2])**2;function k(F,N){let J=M.filter(fe=>fe[3]>1&&!d.some(me=>me!==F&&me.perch&&b(me.perch,fe)<.06));return J.length?(F.perch=N||J[Math.floor(c()*J.length)],F.sat=0,F.stay=u(9,26),!0):!1}let T=[0,1,0],H={lean:0,pitch:0};function W([F,N,J],fe){let me=Math.cos(fe),Me=Math.sin(fe);return H.lean=-Math.asin(Math.max(-1,Math.min(1,me*F-Me*J))),H.pitch=Math.atan2(Me*F+me*J,N),H}function B(F,N,J,fe){let me=F.perch,Me=me[4]?.n||T,He=me[0]+.013*Me[0],Ne=me[1]+.013*Me[1],xt=me[2]+.013*Me[2],ao=i.set(He-F.pos.x,0,xt-F.pos.z),Ge=ao.length(),Jt=0,zo=0,jt=0;if(v(F.pos.x,F.pos.z),F.sat){F.sat+=N,F.pos.lerp(i.set(He,Ne,xt),Math.min(1,N*5)),jt=1,F.sat>F.shift&&(F.turn=F.yaw+u(-1.1,1.1),F.shift=F.sat+u(2.5,7)),C(F,F.turn??F.yaw,N*1.6);let St=.16+1.3*Nt(-.1,.75,Math.sin(J*.55)+.35*Math.sin(J*1.9))*(1-.75*Nt(.55,.95,x.c));F.open+=(St-F.open)*Math.min(1,N*3.2),(F.sat>F.stay||t.position.distanceToSquared(F.pos)<.12)&&(F.perch=null,F.rest=0,F.goal=S(F.pos,2,6)||S()||F.goal,F.vel.set(0,0,.6),F.lift=F.nod=0,F.beat=1.2,F.up=.9)}else{let St=Math.min(1.1,.22+Ge*.9),Ce=Math.atan2(ao.z,ao.x)+Math.min(1,Ge)*(.8*Math.sin(J*.9)+.5*Math.sin(J*2.3));F.vel.lerp(i.set(Math.cos(Ce)*St,0,Math.sin(Ce)*St),Math.min(1,N*4)),Ge<.25?(F.pos.x+=(He-F.pos.x)*Math.min(1,N*3.5),F.pos.z+=(xt-F.pos.z)*Math.min(1,N*3.5)):(F.pos.addScaledVector(F.vel,N),F.pos.x+=.5*x.x*N,F.pos.z+=.5*x.z*N);let lt=Ne+Math.min(.7,Ge*.6)+.06*Math.sin(J*3.1)*Math.min(1,Ge);F.pos.y+=(lt-F.pos.y)*Math.min(1,N*3),F.vel.lengthSq()>1e-4&&Ge>.12&&C(F,Math.atan2(-F.vel.x,-F.vel.z),N*7),F.glide=0,F.calm=Math.max(F.calm,.5),E(F,N,.5);let zt=Math.min(1,Ge*6);Jt=F.lift*zt,zo=F.nod*zt+.22*(1-zt),jt=1-Nt(.02,.25,Ge+Math.abs(Ne-F.pos.y)),Ge<.02&&Math.abs(Ne-F.pos.y)<.02&&(F.sat=.001,F.turn=F.yaw,F.shift=u(2,5))}let Zo=Nt(.12,0,Math.hypot(He-F.pos.x,xt-F.pos.z)+Math.abs(Ne-F.pos.y)),Wn=W(Me,F.yaw);f.sit?.(F.id,F.perch&&me[4]?.root?me[4]:null,jt),f.pose(F.id,F.pos.x,F.pos.y+Jt,F.pos.z,F.yaw,Zo*Wn.lean+.03*Math.sin(J*1.3),Zo*Wn.pitch+(1-Zo)*(.1+zo),F.open,fe)}let C=(F,N,J)=>{F.yaw+=Math.atan2(Math.sin(N-F.yaw),Math.cos(N-F.yaw))*Math.min(1,J)},L=f.of(io).map(F=>({id:F,from:null,to:null,t0:0,fly:1,hold:1,ph:c()*9,yaw:0}));function A(F){let N=F.to||M[Math.floor(c()*M.length)],J=null;for(let fe=0;fe<14;fe++){let me=M[Math.floor(c()*M.length)],Me=b(me,N);Me>.004&&!L.some(He=>He.to===me)&&(!J||Me<b(J,N)&&c()<.85)&&(J=me)}F.from=N,F.to=J||N,F.t0=p,F.fly=.7+Math.sqrt(b(F.from,F.to))/.85,F.hold=u(1.2,5)}function R(F){if(!M.length||o&&!D){for(let N of L)f.away(N.id);return}for(let N of L){let J=N.to&&p-N.t0>N.fly&&(t.position.x-N.to[0])**2+(t.position.y-N.to[1])**2+(t.position.z-N.to[2])**2<.16;(!N.to||J||p-N.t0>N.fly+N.hold)&&A(N);let fe=N.from,me=N.to,Me=Math.min(1,(p-N.t0)/N.fly),He=Nt(0,.86,Me),Ne=Nt(0,.22,Me)*(1-Nt(.8,1,Me)),xt=p*1.7+N.ph,ao=me[0]-fe[0],Ge=me[2]-fe[2],Jt=Me>=1,zo=Math.max(0,p-N.t0-N.fly),jt=fe[4]?.n||T,Zo=me[4]?.n||T;!Jt&&Me>.04&&Me<.8&&ao*ao+Ge*Ge>1e-4&&C(N,Math.atan2(-ao,-Ge)+.35*Math.sin(xt*2.1),F*7);let Wn=Jt?1.1*Math.sin(zo*.9+N.ph)*Nt(0,1.2,zo):0,St=Jt?1:Nt(.86,1,Me),Ce=W(Jt||St?Zo:jt,N.yaw+Wn),lt=Jt?1:Math.max(St,1-Nt(0,.1,Me)),zt=[0,1,2].map(fs=>jt[fs]+(Zo[fs]-jt[fs])*He),kt=.0115+.1*Ne;v(N.to[0],N.to[2]);let Tt=Ne*.05,hn=fe[0]+ao*He+zt[0]*kt+Tt*Math.sin(xt*3.1)+Ne*.1*x.x*x.c,Fo=fe[1]+(me[1]-fe[1])*He+zt[1]*kt+Ne*(.03+.035*Math.sin(xt*2.3)),Pn=fe[2]+Ge*He+zt[2]*kt+Tt*Math.cos(xt*2.7)+Ne*.1*x.z*x.c,da=Me<.5?fe:me;f.sit?.(N.id,da[4]?.root?da[4]:null,Me<.5?1-Nt(0,.22,Me):Nt(.75,1,Me)),f.pose(N.id,hn,Fo,Pn,N.yaw+Wn,lt*Ce.lean+Ne*.16*Math.sin(xt*3.1+.8),lt*Ce.pitch+(Jt?.2+.1*Math.sin(zo*5.2)*Nt(-.2,.5,Math.sin(zo*1.3)):-.12*Ne),Jt?Nt(.22,0,zo):1)}}let D=!1,O=new $;function V(F){if(w||(w=!0,d.forEach(N=>{let J=S();J&&(N.pos.set(J.x,n(J.x,J.z)+.85,J.z),N.goal=S(J,2,8))})),o&&!_){d.forEach(N=>f.away(N.id));return}if(!o&&p>=l){let N=d[Math.floor(c()*d.length)],J=S(m(4,9,.5),0,1.5);J&&(N.goal=J),l=p+u(30,70)}d.forEach((N,J)=>{if(!N.goal)return;let fe=p+N.ph,me=N.perch,Me=!o||N===d[0]||N.stay>1e5?1:0;if(me){B(N,F,fe,Me);return}v(N.pos.x,N.pos.z),f.sit?.(N.id,null);let He=i.set(N.goal.x-N.pos.x,0,N.goal.z-N.pos.z),Ne=He.length();if(Ne<.6&&(N.rest+=F,N.rest>u(.5,3))){if(M.length&&c()<.3&&k(N))return;N.goal=c()<.75?S(N.pos,2,7)||N.goal:S()||N.goal,N.rest=0}(N.next-=F)<0&&(N.next=u(.25,1.3),N.kick=u(-1,1),N.up=u(-.1,.28));let xt=Math.atan2(He.z,He.x)+.8*Math.sin(fe*.9)+.5*Math.sin(fe*2.3+J)+N.kick,ao=(Ne<.6?.35:1.1)*(.75+.35*Math.sin(fe*3.1));if(N.vel.lerp(O.set(Math.cos(xt)*ao+x.x,0,Math.sin(xt)*ao+x.z),Math.min(1,F*3.6)),g(N.pos.x,N.pos.z)){let St=S();St&&(N.pos.set(St.x,n(St.x,St.z)+N.h,St.z),N.goal=S(St,2,8)||St)}else g(N.pos.x+N.vel.x*F,N.pos.z+N.vel.z*F)?(N.vel.multiplyScalar(-.6),N.goal=S(N.pos,2,7)||S()||N.goal):N.pos.addScaledVector(N.vel,F);g(N.goal.x,N.goal.z)&&(N.goal=S(N.pos,2,7)||S()||N.goal);let Ge=n(N.pos.x,N.pos.z);!(Ge>.1)&&N.goal&&(N.goal=S(N.pos,0,4)||S());let zo=Math.max(Ge,.02)+N.h+.26*Math.sin(fe*.8+J)+(N.up||0)-.22*N.sink,jt=zo-N.pos.y;E(N,F,Nt(-.15,.45,jt)),N.pos.y+=jt*Math.min(1,F*(N.glide?1.6:3.4));let Zo=N.yaw;N.vel.lengthSq()>.001&&C(N,Math.atan2(-(N.vel.x-x.x),-(N.vel.z-x.z)),F*9);let Wn=Math.max(-.6,Math.min(.6,Math.atan2(Math.sin(N.yaw-Zo),Math.cos(N.yaw-Zo))/Math.max(F,.004)*.16));N.bank=(N.bank||0)+(Wn-(N.bank||0))*Math.min(1,F*7),f.pose(N.id,N.pos.x,N.pos.y+N.lift,N.pos.z,N.yaw,N.bank+.06*Math.sin(fe*1.7),.12+N.nod+.25*Math.max(-.4,Math.min(.6,jt)),N.open,Me)})}let U=f.of(Na).map(F=>({id:F,pos:new $,yaw:0,from:new $,to:new $,t0:0,hold:0})),Z=null,X=u(8,18);function Y(){t.getWorldDirection(h);let F=Xc.filter(({at:[N,J]})=>{let fe=N-t.position.x,me=J-t.position.z,Me=Math.hypot(fe,me);return Me>2&&Me<24&&(fe*h.x+me*h.z)/Me>.3});if(F.length){let{at:[N,J]}=F[Math.floor(c()*F.length)];return new $(N,bs,J)}for(let N=0;N<24;N++){let J=m(3,16,1.1),fe=n(J.x,J.z);if(fe>-.25&&fe<.18)return J.y=Math.max(fe,bs),J}return null}function re(F){let N=F||Y();if(!N)return!1;let J=c()<.6?1:2;return Z={t0:p,dur:u(26,48),c:N,n:J},U.forEach((fe,me)=>{fe.from.set(N.x+u(-1,1),N.y+u(.9,1.4),N.z+u(-1,1)),fe.to.copy(fe.from),fe.t0=p,fe.hold=u(.6,2),fe.pos.copy(fe.from),me>=J&&f.away(fe.id)}),!0}function ae(){if(!Z){!o&&p>=X&&!re()&&(X=p+10);return}let F=p-Z.t0;if(F>Z.dur){Z=null,U.forEach(N=>f.away(N.id)),X=p+u(14,40);return}U.forEach((N,J)=>{if(J>=Z.n)return;let fe=(p-N.t0)/.45;if(fe>=1&&p-N.t0>.45+N.hold){N.from.copy(N.pos);let Ne=Z.c;N.to.set(Ne.x+u(-2.2,2.2),0,Ne.z+u(-2.2,2.2)),N.to.y=Math.max(n(N.to.x,N.to.z),bs)+u(.85,1.5),F>Z.dur-2&&(N.to.y+=6),N.t0=p,N.hold=u(.5,2.2)}let me=Nt(0,1,Math.min(1,fe));N.pos.lerpVectors(N.from,N.to,me),N.pos.y+=.02*Math.sin(p*7+J);let Me=N.to.clone().sub(N.from);if(Me.lengthSq()>1e-6){let Ne=Math.atan2(-Me.x,-Me.z);N.yaw+=Math.atan2(Math.sin(Ne-N.yaw),Math.cos(Ne-N.yaw))*.2}let He=fe>0&&fe<1?Math.sin(fe*Math.PI):0;f.pose(N.id,N.pos.x,N.pos.y,N.pos.z,N.yaw,.12*Math.sin(p*2.1+J)*(1-He),-.3*He,1,Math.max(0,Math.min(1,F/.8,(Z.dur-F)/.8)))})}let ne=Dd({scene:e,camera:t,rand:c}),Q=u(4,7),ee=new eo,se=new ze,te=new $(10,bs+.4,0),oe=(F,N)=>{let J=n(F,N);return J===0||J<-.2},G=[0,1,2,3,4,5,6,7].map(F=>[7*Math.cos(F*Math.PI/4),7*Math.sin(F*Math.PI/4)]),I=[10.75,15.08],P=F=>oe(F.x,F.z)&&Math.hypot(F.x-I[0],F.z-I[1])>20&&G.every(([N,J])=>n(F.x+N,F.z+J)<.05),q=F=>[0,1,2,3,4,5,6,7].some(N=>{let J=N*Math.PI/4;return[11,16,21].some(fe=>n(F.x+Math.cos(J)*fe,F.z+Math.sin(J)*fe)>.05)});function j(){for(let F=0;F<80;F++){let N=new $(u(-40,62),bs+.4,u(-38,48)),J=N.distanceTo(t.position);if(ee.containsPoint(N)&&J>8&&J<te.distanceTo(t.position)+4&&P(N)&&q(N))return N}for(let F=0;F<24;F++){let N=m(12,40,.8);if(P(N))return N}return null}function ce(F){t.updateMatrixWorld(),se.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),ee.setFromProjectionMatrix(se);let N=F||j();if(!N)return!1;let J=c()<.35?1:c()<.55?2:3,fe=[N];for(let me=1;me<J;me++)fe.push(c()<.45?fe[me-1]:j()||fe[me-1]);return ne.school(fe)}let de=!1;function pe(F){if(de=F,F)for(let N of[...ne.fishes,...Object.values(ne.parts).flat().map(J=>J.mesh)])N&&(N.visible=!1)}function K(F){de||(ne.update(F),!ne.active&&!o&&p>=Q&&(Q=p+(ce()?u(12,22):2)))}let ie=`
    vec2 q = (p - .5) * 2.;
    float d = abs(q.x) / (.55 * (1. - q.y * q.y) + .001);
    o.a = (1. - smoothstep(1. - aa * 4., 1. + aa * 4., d)) * step(abs(q.y), .98);
    o.rgb = uColor * (.85 + .3 * (1. - abs(q.x))) * (1. - .25 * (1. - smoothstep(.0, .06, abs(q.x))));`,ue=Array.from({length:5},()=>{let F=g5(ie),N=new _e(new Qo(.13,.21),F);return N.visible=!1,e.add(N),{l:N,m:F,st:null}}),ye=u(4,10);function ve(F){let N=ue.find(Me=>!Me.st);if(!N)return;let J=u(0,Math.PI*2),fe=Ia.r*Math.sqrt(c()),me=F||new $(Ia.c.x+Math.cos(J)*fe,u(Ia.y0,Ia.y1),Ia.c.z+Math.sin(J)*fe);N.st={t0:p,p0:me.clone(),fall:u(.55,.85),sway:u(.25,.5),per:u(1.3,2.2),ph:u(0,6),spin:u(2,5),drift:new ke(u(-.1,.12),u(-.12,.12)),gone:new ke,landed:-1},N.m.uniforms.uColor.value.set(c()<.6?"#7d9a3c":c()<.5?"#b7a640":"#a7863a"),N.l.visible=!0,N.l.position.copy(me)}let Te=0;function Ee(){let F=Math.min(.1,Math.max(0,p-Te));Te=p,!o&&p>=ye&&(t.position.distanceTo(Ia.c)<70&&ve(),ye=p+u(6,16)),ue.forEach(N=>{let J=N.st;if(!J)return;let fe=p-J.t0;if(J.landed<0){let me=J.p0.y-J.fall*fe;v(N.l.position.x,N.l.position.z),J.gone.x+=(J.drift.x+1.5*x.x)*F,J.gone.y+=(J.drift.y+1.5*x.z)*F;let Me=J.p0.x+J.gone.x+J.sway*Math.sin(fe*6.283/J.per+J.ph),He=J.p0.z+J.gone.y+J.sway*.6*Math.cos(fe*6.283/J.per+J.ph),Ne=n(Me,He)+.03;N.l.position.set(Me,Math.max(me,Ne),He),N.l.rotation.set(fe*J.spin,fe*J.spin*.7+J.ph,.9*Math.sin(fe*6.283/J.per+J.ph)),me<=Ne&&(J.landed=p,N.l.rotation.set(-Math.PI/2+u(-.3,.3),0,u(0,6)))}else{let me=(p-J.landed)/6;N.m.uniforms.uAlpha.value=1-Nt(.5,1,me),me>1&&(N.st=null,N.l.visible=!1,N.m.uniforms.uAlpha.value=1)}})}let We=1.45;function De(){let F=[],N=[],J=[],fe=[],me=[],Me=Ce=>new $e(Ce),He=Me("#f3f4f2"),Ne=Me("#a4adb5"),xt=Me("#e9bd3c"),ao=Me("#1c1c1c");function Ge(Ce,lt,zt,kt){return F.push(Ce[0],Ce[1],Ce[2]),N.push(lt.r,lt.g,lt.b),J.push(zt),fe.push(kt[0],kt[1],kt[2]),F.length/3-1}function Jt(Ce,lt,zt,kt,Tt,hn,Fo=12,Pn=10,da=0){let fs=F.length/3;for(let Cr=0;Cr<=Pn;Cr++){let ma=Cr/Pn*Math.PI,Fn=Math.cos(ma),pa=Math.sin(ma);for(let zc=0;zc<=Fo;zc++){let of=zc/Fo*Math.PI*2,kc=pa*Math.cos(of),Tc=pa*Math.sin(of),g3=typeof hn=="function"?hn(kc,Tc,Fn):hn,nf=1-da*Math.max(0,-Fn);Ge([kc*kt*nf,lt+Tc*Tt*nf,Ce+Fn*zt],g3,-9,[kc/kt,Tc/Tt,Fn/zt].map((y3,jy,w3)=>y3/Math.hypot(...w3)))}}for(let Cr=0;Cr<Pn;Cr++)for(let ma=0;ma<Fo;ma++){let Fn=fs+Cr*(Fo+1)+ma,pa=Fn+Fo+1;me.push(Fn,pa,Fn+1,Fn+1,pa,pa+1)}}Jt(0,0,.26,.062,.06,(Ce,lt)=>lt>.35&&Math.abs(Ce)<.85?Ne:He,12,10,.45),Jt(.265,.04,.06,.042,.045,(Ce,lt,zt)=>zt>.2&&lt>.25&&Math.abs(Ce)>.55&&Math.abs(Ce)<.85?ao:He,8,6),Jt(.345,.03,.05,.012,.016,xt,6,5);{let Ce=F.length/3,lt=[0,1,0];Ge([0,.012,-.18],He,-9,lt),Ge([-.065,.006,-.33],He,-9,lt),Ge([.065,.006,-.33],He,-9,lt),Ge([0,.006,-.315],He,-9,lt),me.push(Ce,Ce+1,Ce+3,Ce,Ce+3,Ce+2)}let zo=We/2,jt=.36,Zo=Ce=>Ce<jt?.06+.04*Ce/jt:.1-.62*(Ce-jt),Wn=Ce=>Ce<jt?-.12+.005*Ce/jt:-.115-.3*(Ce-jt);for(let Ce of[1,-1]){let lt=F.length/3,zt=14;for(let kt=0;kt<=zt;kt++){let Tt=.05+(zo-.05)*kt/zt,hn=Zo(Tt),Fo=Wn(Tt),Pn=Math.max(0,(Tt-(zo-.16))/.16),da=Fo+(hn-Fo)*Math.pow(Pn,1.5)*.92;Ge([Ce*Tt,.03,hn],He,Ce*Tt,[0,1,0]),Ge([Ce*Tt,.03,da],He,Ce*Tt,[0,1,0])}for(let kt=0;kt<zt;kt++){let Tt=lt+2*kt;me.push(Tt,Tt+1,Tt+2,Tt+1,Tt+3,Tt+2)}}for(let Ce=0;Ce<me.length;Ce+=3){let[lt,zt,kt]=[me[Ce],me[Ce+1],me[Ce+2]];if(J[lt]===-9)continue;let Tt=F[zt*3]-F[lt*3],hn=F[zt*3+2]-F[lt*3+2],Fo=F[kt*3]-F[lt*3],Pn=F[kt*3+2]-F[lt*3+2];hn*Fo-Tt*Pn<0&&(me[Ce+1]=kt,me[Ce+2]=zt)}let St=new Ie;return St.setAttribute("position",new Oe(F,3)),St.setAttribute("color",new Oe(N,3)),St.setAttribute("span",new Oe(J,1)),St.setAttribute("normal",new Oe(fe,3)),St.setIndex(me),St.boundingSphere=new ko(new $,1),St}let Fe=`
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
        vWing = 1.; vSpan = s / ${(We/2).toFixed(3)};
        float zl = s < WRIST ? 0.06 + 0.04 * s / WRIST : 0.10 - 0.62 * (s - WRIST);
        float zt = s < WRIST ? -0.12 + 0.005 * s / WRIST : -0.115 - 0.30 * (s - WRIST);
        vChord = clamp((zl - p.z) / max(zl - zt, 0.01), 0., 1.);
      }
      vN = normalize(mat3(modelMatrix) * n);
      gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0);
    }`,ut=`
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
    }`,dt=De(),_t=5,he=new mt({uniforms:{uArm:{value:.1},uHand:{value:-.1},uSun:{value:new $(.84,.24,.485).normalize()}},vertexShader:Fe,fragmentShader:ut,side:Ze,fog:!1}),Ae=new Jo;Ae.visible=!1,e.add(Ae);let Ue=Array.from({length:_t},()=>{let F=he.clone(),N=new _e(dt,F);return N.frustumCulled=!1,Ae.add(N),{g:N,m:F,r:0,w:0,ph:0,y:0,beat:0,bout:-1e9,boutLen:0,flapPh:c()*6.28}}),Pe=null,ot=u(6,12),vt=new $,bt=new $,Lt=new $,Ve=new $,Pt=new $,ro=new $,Bt=new ze,$t=new $(0,1,0),Ft=new Kt,Po=new $(0,0,1);function Ko(){t.getWorldDirection(h),h.y=0,h.lengthSq()<1e-6&&h.set(0,0,-1),h.normalize();let F=Qc.clone().sub(t.position).setY(0);F.lengthSq()<1&&F.copy(h),F.normalize();let N=new $(-F.z,0,F.x),J=Qc.clone().addScaledVector(F,u(80,110)).addScaledVector(N,u(-5,15)).setY(0),fe=c()<.35,me=Qc.clone().addScaledVector(N,fe?u(2,16):u(24,34)).addScaledVector(F,u(-8,8)).setY(0),Me=2+Math.floor(c()*(_t-2)),He=J.distanceTo(me),Ne=N.clone().multiplyScalar(.12).addScaledVector(F,-1).normalize(),xt=u(3.4,4.4),ao=u(5,9);Pe={t0:p,n:Me,from:J,mid:me,L1:He,on:Ne,speed:xt,hold:ao,h0:u(12,16),h1:u(9,13),dur:ao+3+(He+60)/xt},Ue.forEach((Ge,Jt)=>{Ge.g.visible=Jt<Me,Ge.r=u(5,10),Ge.w=(c()<.75?1:-1)*u(6.5,8.5)/Ge.r,Ge.ph=u(0,6.28),Ge.y=u(-2,2),Ge.bout=p+u(0,6),Ge.boutLen=u(1.6,3.2),Ge.off=[u(-6,6),u(-6,6)]}),Ae.visible=!0}function _o(F,N,J){let fe=N-Pe.hold,me=.3*N+(fe<=0?0:fe<6?Pe.speed*fe*fe/12:Pe.speed*(fe-3)),Me=me<Pe.L1?Pe.from.clone().lerp(Pe.mid,me/Pe.L1):Pe.mid.clone().addScaledVector(Pe.on,me-Pe.L1),He=Math.min(1,me/Pe.L1),Ne=Pe.h0+(Pe.h1-Pe.h0)*He*He*(3-2*He),xt=F.ph+F.w*N;return J.set(Me.x+F.off[0]+F.r*Math.cos(xt),Ne+F.y+.8*Math.sin(N*.4+F.ph),Me.z+F.off[1]+F.r*Math.sin(xt))}function je(){if(!Pe)if(!o&&p>=ot)Ko();else return;let F=p-Pe.t0;if(F>Pe.dur){Pe=null,Ae.visible=!1,ot=p+u(25,50);return}for(let N=0;N<Pe.n;N++){let J=Ue[N];_o(J,F,J.g.position),_o(J,F-.1,vt),_o(J,F+.1,bt),ro.subVectors(bt,vt).multiplyScalar(5),Lt.copy(bt).add(vt).addScaledVector(J.g.position,-2).multiplyScalar(100),Bt.lookAt(ro,Pt,$t),J.g.quaternion.setFromRotationMatrix(Bt),Ve.setFromMatrixColumn(Bt,0),J.g.quaternion.multiply(Ft.setFromAxisAngle(Po,-Math.atan2(Lt.dot(Ve),9.8))),J.g.scale.setScalar(Math.min(1.5,Math.max(1,J.g.position.distanceTo(t.position)/90))),p>J.bout+J.boutLen&&(J.bout=p+u(3,9),J.boutLen=u(1.4,3));let fe=Nt(J.bout,J.bout+.3,p)*(1-Nt(J.bout+J.boutLen-.3,J.bout+J.boutLen,p)),me=(p-J.bout)*2.6*6.283+J.flapPh,Me=Math.sin(me);J.m.uniforms.uArm.value=.13+.03*Math.sin(p*.7+N)+fe*.48*Me,J.m.uniforms.uHand.value=-.22+fe*(.3*Math.sin(me-.7)-.05)}}for(let F of[f.mesh,f.wings])F.userData.soon=!0;function Xo(F){ne.setRipples(F)}let Yo=null,Hr=!1;function ua(){let F=t.position,N=(!o||Hr)&&!de&&F.x>6&&F.x<39&&F.y<9&&Math.abs(F.z)<18;if(!Yo&&N){let J=jd(361),fe=[];for(let Me=0;Me<(r?44:92);Me++){let He=12+17*J(),Ne=15*J()-8,xt=n(He,Ne);xt>.2&&fe.push(He,xt+.33,Ne)}if(!fe.length)return;let me=new Ie;me.setAttribute("position",new Oe(fe,3)),me.computeBoundingSphere(),me.boundingSphere.radius+=2.5,Yo=new Tf(me,new mt({uniforms:{seconds:{value:p},gust:{value:new $(.92,.39,0)}},transparent:!0,depthWrite:!1,vertexShader:`uniform float seconds; uniform vec3 gust; varying float light;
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
          }`})),Yo.name="meadow_seeds",e.add(Yo)}if(Yo){Yo.visible=N;let J=Yo.material.uniforms,fe=a?.();J.seconds.value=p,fe&&J.gust.value.copy(fe)}}function ls(F){f.held||(f.clock.value=p%512,V(F),R(F),ae(),f.show())}function Dn(F){o||(p+=F),ua(),ls(F),K(o?0:F),Ee(),je()}function v3(F,N){F==="seeds"?(Hr=!0,ua()):F==="butterflies"?z(N&&new $(...N)):F==="bees"?D=!0:F==="settle"?d.forEach((J,fe)=>{let me=M.filter(Me=>Me[3]>1).at((fe*5+3)%11);me&&(_=!0,J.goal=new $(me[0],me[1],me[2]),J.pos.set(me[0],me[1]+.012,me[2]),J.yaw=fe*2.1,k(J,me),J.sat=.001,J.stay=1e6,J.pos.y=me[1])}):F==="dragonflies"?re(N&&new $(...N)):F==="fish"?ce(N&&new $(...N)):F==="leaf"?ve(N&&new $(...N)):F==="flock"&&Ko()}function x3(F){p+=F,ua(),ls(F),K(F),Ee(),je()}return{update:Dn,show:v3,step:x3,setRipples:Xo,setQuiet:pe,setKeepOut(F){g=F},setPerches(F){M=F},insects:f,get t(){return p},leap:ne,parts:{flies:d,darters:U,bees:L,fish:ne.fish,leaves:ue,flock:Ae}}}var Xd=`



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
`;function e0(e,t){let[n,o]=t.transition,r=Math.max(0,Math.min(1,(e-n)/(o-n)));return e*(1-t.reduction*r*r*(3-2*r))}function y5(e,t,n){let o=n.originalGround,r=Math.max(0,Math.min(o.N-1,(e-o.x0)/o.cw-.5)),a=Math.max(0,Math.min(o.N-1,(t-o.z0)/o.ch-.5)),s=Math.min(o.N-2,Math.floor(r)),c=Math.min(o.N-2,Math.floor(a)),u=r-s,p=a-c,h=o.h[c*o.N+s],i=o.h[c*o.N+s+1],m=o.h[(c+1)*o.N+s],f=o.h[(c+1)*o.N+s+1];return(h+(i-h)*u)*(1-p)+(m+(f-m)*u)*p}function Yd(e,t,n){if(e.userData.terrainProfile===n.version){console.info("terrain: baked profile "+n.version);return}e.updateMatrixWorld(!0);for(let[a,s]of Object.entries(n.offsets)){let c=e.getObjectByName(a);if(!c)throw Error("Missing grounded landmark: "+a);let u=new t.Vector3(0,s,0);if(c.parent){let p=c.parent.matrixWorld.clone().invert();u.applyMatrix3(new t.Matrix3().setFromMatrix4(p))}c.position.add(u)}e.updateMatrixWorld(!0);let o=e.getObjectByName("WEB_island");if(!o)throw Error("Missing island");let r=new t.Vector3;o.traverse(a=>{if(!a.isMesh)return;let s=a.material.name==="WEB_island_mat",c=a.matrixWorld.clone().invert(),u=a.geometry.attributes.position;for(let p=0;p<u.count;p++){if(r.fromBufferAttribute(u,p).applyMatrix4(a.matrixWorld),s)r.y=e0(r.y,n);else{let h=y5(r.x,r.z,n);r.y+=e0(h,n)-h}r.applyMatrix4(c),u.setXYZ(p,r.x,r.y,r.z)}u.needsUpdate=!0,s&&a.geometry.computeVertexNormals(),a.geometry.computeBoundingBox(),a.geometry.computeBoundingSphere()}),e.userData.terrainProfile=n.version}function Zd(){let e=document.createElement("canvas");e.width=e.height=1152;let t=e.getContext("2d");t.scale(1.5,1.5);let n=366,o=()=>(n=Math.imul(n,1664525)+1013904223>>>0)/4294967296;function r(c,u,p,h,i,m){t.beginPath(),t.moveTo(c,u),t.lineTo(p,h),t.lineWidth=i,t.strokeStyle=m,t.stroke()}function a(c,u,p,h,i){let m=Math.hypot(p-c,h-u),f=(o()-.5)*i*.79;t.save(),t.translate(c,u),t.rotate(Math.atan2(h-u,p-c));let d=v=>f*4*v*(1-v),x=47+o()*24;for(let v of[-1,1]){let E=v<0?1.21:.85,M=i*(.84+.26*o()),y=w=>M*Math.pow(Math.sin(Math.PI*Math.pow(w,.86)),.74)*(1.14-.28*w);t.beginPath(),t.moveTo(0,0);for(let w=1;w<=20;w++){let _=w/20;t.lineTo(_*m,d(_)+v*y(_)*(w%2?.95+o()*.05:1))}t.quadraticCurveTo(m*.5,f*2,-1,0);let g=t.createLinearGradient(0,0,m,0),S=(w,_,l)=>"rgb("+x*E*w+","+x*E*_+","+x*E*l+")";g.addColorStop(0,S(1.34,1.96,1.05)),g.addColorStop(.56,S(1.9,2.36,1.09)),g.addColorStop(1,S(2.55,2.78,1.23)),t.fillStyle=g,t.fill(),t.save(),t.clip();for(let w=0;w<17;w++){let _=o()*.8,l=v*i*o()*.8;r(_*m,d(_)+l,(_+.25)*m,d(_+.25)+l+v*i*.4,.8+o()*5,w%3?"rgba(43,76,58,.18)":"rgba(231,217,96,.4)")}for(let w=1;w<5;w++){let _=w*.15;t.beginPath(),t.moveTo(_*m,d(_)),t.quadraticCurveTo((_+.073)*m,d(_)+v*y(_)*.65,(_+.26)*m,d(_+.26)+v*y(_+.26)),t.lineWidth=.93,t.strokeStyle=v>0?"#9cb85699":"#e1df8899",t.stroke()}t.restore()}t.beginPath(),t.moveTo(-1,0),t.quadraticCurveTo(m*.5,f*2,m*.88,d(.88)),t.strokeStyle="#c6ca6b",t.lineWidth=1.65,t.stroke(),t.restore()}for(let c=0;c<16;c++){t.save(),t.translate(c%4*192,Math.floor(c/4)*192);let u=(o()-.5)*29,p=c%3===0?2:3,h=i=>96+u*Math.sin((186-i)*.018);for(let i=186;i>83;i-=4)r(h(i),i,h(i-4),i-4,2.9,"#826533");for(let i=0;i<p;i++)for(let m of i%2?[1,-1]:[-1,1]){let f=i/(p-1),d=166-66*f-o()*12,x=(1-.24*f)*(.86+.22*o());a(h(d),d,96+m*84*x,d-(18+26*o()+24*f)*x,(17+7*o())*(1-.16*f))}a(h(88),88,70+o()*52,6+o()*12,17+o()*7),t.restore()}let s=new Li(e);return s.anisotropy=2,s.flipY=!1,s.colorSpace=xn,s.userData.bled=!0,s}var ho=512,w5={oak:{ground:"92,79,70",tones:["52,42,36","72,60,52","92,79,70","116,101,89","134,117,103","106,95,92","120,95,72"],knots:[[104,98,15],[432,268,12],[72,384,10]],cracks:[[330,44,300],[390,118,190],[250,168,250],[110,282,240],[330,414,260]]},timber:{ground:"165,140,101",tones:["138,117,83","153,130,93","165,140,101","173,147,107","157,136,99","180,153,112","146,127,92"],knots:[],cracks:[],worn:46,bare:["212,168,121","198,156,112","224,184,138","118,96,68"]}},b5=[[150,150,330,7,15,.3],[560,90,250,2,4.5,.42],[1700,40,170,.6,1.5,.55]],Qd=e=>e-ho*Math.round(e/ho);function S5(e,t){let{ground:n,tones:o,knots:r,cracks:a,worn:s=0,bare:c}=w5[t],u=756,p=()=>(u=Math.imul(u,1664525)+1013904223>>>0)/4294967296,h=(f,d)=>f+(d-f)*p(),i=(f,d)=>{let x=d;for(let[v,E,M]of r){let y=Qd(f-v)/(M*3.4),g=Qd(d-E);x+=Math.sign(g||1)*M*1.05*Math.exp(-y*y)*Math.exp(-Math.abs(g)/(M*1.7))}return x},m=(f,d,x)=>{for(let v of[-ho,0,ho])for(let E of[-ho,0,ho])if(!(f.every(([M,y])=>M+v<-20||y+E<-20)||f.every(([M])=>M+v>ho+20)||f.every(([,M])=>M+E>ho+20))){e.beginPath(),f.forEach(([M,y],g)=>e.lineTo(M+v,y+E-d(g)/2));for(let M=f.length-1;M>=0;M--)e.lineTo(f[M][0]+v,f[M][1]+E+d(M)/2*x);e.fill()}};e.fillStyle=`rgb(${n})`,e.fillRect(0,0,ho,ho);for(let[f,d,x,v,E,M]of b5)for(let y=0;y<f;y++){let g=p()*ho,S=p()*ho,w=h(d,x),_=h(v,E),l=(p()-.5)*5,z=9;e.fillStyle=`rgba(${o[Math.floor(p()*o.length)]},${(M*h(.55,1)).toFixed(2)})`,m(Array.from({length:z+1},(b,k)=>{let T=g+(k/z-.5)*w;return[T,i(T,S+l*(k/z-.5))]}),b=>_*Math.sin(Math.PI*(.06+.88*b/z))**.6,1)}for(let f=0;f<s;f++){let d=p()*ho,x=p()*ho,v=h(40,120),E=h(3,14);for(let M=0;M<26;M++){let y=p()+p()-1,g=p()+p()-1,S=h(10,62)*(1-.5*Math.abs(g)),w=h(.5,1.7),_=d+y*v,l=x+g*E;e.fillStyle=`rgba(${c[Math.floor(p()*c.length)]},${h(.35,.8).toFixed(2)})`,m(Array.from({length:6},(z,b)=>[_+(b/5-.5)*S,l+(p()-.5)*.7]),z=>w*Math.sin(Math.PI*(.08+.84*z/5)),1)}}for(let[f,d,x]of r)for(let v=5;v>0;v--)e.fillStyle=v>1?"rgba(52,41,35,.26)":"rgba(38,30,26,.6)",e.beginPath(),e.ellipse(f+v*.4,d,x*v*.22,x*v*.135,.06,0,7),e.fill();e.fillStyle="rgba(34,27,24,.86)";for(let[f,d,x]of a){let v=0,E=26,M=Array.from({length:E+1},(g,S)=>{let w=f+(S/E-.5)*x;return p()<.34&&(v+=(p()-.5)*3.4),[w,i(w,d+v+(S/E-.5)*9)]}),y=M.map((g,S)=>Math.max(.35,Math.sin(Math.PI*S/E)*h(.8,2.5)));m(M,g=>y[g],1)}}var Jc={};function Jd(e){if(Jc[e])return Jc[e];let t=document.createElement("canvas");t.width=t.height=ho,S5(t.getContext("2d"),e);let n=Jc[e]=new Li(t);return n.name="painted "+e,n.wrapS=n.wrapT=df,n.colorSpace=xn,n}var el={full:-.095,phone:-.14},em=`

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
`;var jn=e=>{let t=String(+e.toFixed(4));return t.includes(".")?t:t+"."},Ss={from:.1,leaves:.78,light:.7,first:.18},M5=[27,2.9,0],E5=[[-.37,.78,.5],[-1.12,.98,.48],[-.72,.78,.44]].map(([e,t,n])=>[Math.cos(t)*Math.cos(e),Math.sin(t),Math.cos(t)*Math.sin(e),n]),tm=`float inUnder(){ float hem=8.1-cameraPosition.y; return smoothstep(.10,.21,hem/length(vec3(cameraPosition.x-30.2,hem,cameraPosition.z+3.))); }
`,om=tm+`
float leafUnder(vec3 at,float seed){
  float steep=smoothstep(${jn(Ss.from)},${jn(Ss.leaves)},normalize(at-cameraPosition).y)*inUnder(); if(steep<=0.) return 1.;
  float fine=1.-.30*(1.-smoothstep(7.5,8.9,at.y)); vec3 d=at-vec3(${M5.map(jn).join(",")});
${E5.map(([e,t,n,o])=>`  { vec3 h=cross(d,vec3(${[e,t,n].map(jn).join(",")})); fine*=smoothstep(${jn(o)},${jn(o+.1)},length(h)+.12*(seed-.5)); }`).join(`
`)}
  return mix(1.,fine,steep);
}
`,nm=tm+`
vec3 crownUnder(vec3 col,float value,float up,float thin,float shell,float clump,float sky,float stroke,float r1,float r2){
  float in_=inUnder(), steep=smoothstep(${jn(Ss.from)},${jn(Ss.light)},up)*in_;
  float through_=clamp(.46*thin+.26*shell+.20*clump+.20*sky+.62*(stroke-.5)+.30*(r2-.5)-.02,0.,1.);
  vec3 lit=mix(vec3(.020,.036,.010),vec3(.078,.122,.024),smoothstep(.08,.42,through_)); lit=mix(lit,vec3(.205,.272,.044),smoothstep(.42,.86,through_))*(.82+.36*r1);
  col=mix(col,max(col,lit),mix(${jn(Ss.first)}*in_,1.,steep)*(1.-smoothstep(.30,.70,value)));
  return mix(col,vec3(.236,.335,.052)*(.74+.52*r2),.88*steep*smoothstep(.42,.80,value));
}
`;var tl={_broot:0,_bmeta:3,_sroot:6,_smeta:9,_leaf_pivot:12,_leaf_axis:15,_leaf_seed:18},ol=new Map,Ms=(e,t)=>!!(e.attributes[t]||e.userData.treeRows&&t in tl);function rm(e,t){let n=e.attributes[t],o=e.userData.treeRows;if(n)return n;if(!o||!(t in tl))return null;let r=tl[t],{rows:a,ids:s}=o,c=(u,p)=>a[s.getX(u)*20+r+p];return{count:s.count,getX:u=>c(u,0),getY:u=>c(u,1),getZ:u=>c(u,2)}}function am(e,t,n){if(ol.get(t)?.rows!==n){let r=Math.ceil(n.length/4/1024),a=new Float32Array(1024*r*4);a.set(n);let s=new mr(a,1024,r,va,pf);s.magFilter=s.minFilter=ha,s.needsUpdate=!0,ol.set(t,{rows:n,uniforms:{uTreeTab:{value:s},uTreeTabW:{value:1024}}})}e.userData.treeTable=t,e.userData.treeRows={rows:n,ids:e.attributes._tree_id}}var nl=e=>e.userData.treeRows?ol.get(e.userData.treeTable).uniforms:null;var Zt=[29.507,1.114,-3.097],sm=6.75,rl=[.96,.94,.87],al=e=>{let t=Math.min(1,Math.max(0,(e-5.2)/1.6));return 1-.62*t*t*(3-2*t)},_5=[["position",Uint16Array,4,8],["normal",Int8Array,4,4]];function im(e,t){let n=new DataView(t).getUint32(0,!0),o=JSON.parse(new TextDecoder().decode(new Uint8Array(t,4,n))),r=([i,m])=>new Uint8Array(t,4+n+i,m),a={count:o.count,levels:[]};_5.forEach(([i,m,,f],d)=>{let x=new Uint8Array(o.count*f);e.decodeVertexBuffer(x,o.count,f,r(o.streams[d])),a[i]=new m(x.buffer)});for(let i of o.levels){let m=new Uint8Array(i[2]*2);e.decodeIndexBuffer(m,i[2],2,r(i)),a.levels.push({index:new Uint16Array(m.buffer),error:i[3]})}let[s,c]=o.box,u=a.position,p=new Float32Array(o.count*3),h=new Float32Array(o.count);for(let i=0;i<o.count;i++){for(let m=0;m<3;m++)p[i*3+m]=s[m]+u[i*4+m]/65535*c[m];h[i]=u[i*4+3]/65535}return{...a,position:p,sky:h}}function cm(e,t,n){let o=new Ie,r=new Float32Array(t.count*2),a=new Uint8Array(t.count*4);for(let h=0;h<t.count;h++){let[i,m,f]=[t.position[h*3],t.position[h*3+1],t.position[h*3+2]],d=.095*(m-1.1)+.85*Math.max(0,m-5);r[h*2]=.62*(i-d)-.74*(f-.12*Math.max(0,m-5)),r[h*2+1]=.16*m;for(let x=0;x<3;x++)a[h*4+x]=Math.min(255,Math.round(rl[x]*al(m)*(.42+.62*t.sky[h])*255));a[h*4+3]=255}o.setAttribute("position",new ge(t.position,3)),o.setAttribute("normal",new ge(t.normal,4,!0)),o.setAttribute("uv",new ge(r,2)),o.setAttribute("color",new ge(a,4,!0)),o.setAttribute("_tree_id",new ge(new Float32Array(t.count),1));let[s,c,u]=t.levels.map(h=>new ge(h.index,1));o.setIndex(n?c:s),o.computeBoundingSphere(),o.boundingSphere.radius+=1;let p=new _e(o,e.material);return p.name="The foot of the tree",p.customDepthMaterial=e.customDepthMaterial,p.castShadow=p.receiveShadow=!0,Object.assign(p.userData,{treeBark:!0,keepPainted:!0,lod:{near:n?c:s,far:u,on:"near"}}),p}var{sin:Es,cos:n0,min:a0,max:_s,abs:cl,hypot:ll,PI:lm,exp:z5,log:jw,floor:t0,round:fl}=Math,s0=(e,t=0,n=1)=>a0(n,_s(t,e)),qa=(e,t,n)=>e+(t-e)*n,sl=1/2048,il=[8,12],fm=[.4,.6],k5=e=>()=>{e=e+1831565813|0;let t=Math.imul(e^e>>>15,1|e);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296},zs=(e,t)=>[e[1]*t[2]-e[2]*t[1],e[2]*t[0]-e[0]*t[2],e[0]*t[1]-e[1]*t[0]],r0=(e,t)=>e[0]*t[0]+e[1]*t[1]+e[2]*t[2],Sn=e=>{let t=ll(e[0],e[1],e[2])||1;return[e[0]/t,e[1]/t,e[2]/t]};function dm(e,t){let n=new DataView(t).getUint32(0,!0),o=JSON.parse(new TextDecoder().decode(new Uint8Array(t,4,n))),r=new Uint8Array(o.points*8),a=new Uint8Array(o.chains*8);e.decodeVertexBuffer(r,o.points,8,new Uint8Array(t,4+n,o.a)),e.decodeVertexBuffer(a,o.chains,8,new Uint8Array(t,4+n+o.a,o.b));let s=new Int16Array(r.buffer),c=new Uint16Array(a.buffer),u=[],p=0;for(let h=0;h<o.chains;h++){let i=[];for(let m=0;m<c[h*4];m++,p++)i.push([s[p*4]*sl+Zt[0]+1.5,s[p*4+1]*sl+Zt[1]+9,s[p*4+2]*sl+Zt[2],.001*z5(s[p*4+3]/4096)]);u.push({P:i,row:c[h*4+1],leafy:c[h*4+2]===1,lobe:c[h*4+3]})}return{lobes:o.lobes,rows:o.rows,chains:u}}var o0=Sn([.84,.242,.485]);function T5(e,t,n,o){let r=k5(n*7919+17),a=e.P,s=a.length,c=a[s-1],u=il[0]+t0(r()*(il[1]-il[0]+1)),p=Sn([(c[0]-t[0])/t[3]**2,(c[1]-t[1])/t[4]**2,(c[2]-t[2])/t[5]**2]),h=r()*6.28;for(let i=0;i<u;i++){let m=i===u-1,f=m?1:qa(.3,1,(i+.3+.5*r())/u),d=a0(f*(s-1),s-1.001),x=t0(d),v=a[x],E=a[x+1],M=[0,1,2].map(T=>qa(v[T],E[T],d-x)),y=Sn([E[0]-v[0],E[1]-v[1],E[2]-v[2]]),g=Sn(zs(y,cl(y[1])<.9?[0,1,0]:[1,0,0])),S=zs(g,y),w=h+i*2.39996,_=m?.15:qa(1.15,.7,f),l=Sn([0,1,2].map(T=>y[T]*.9+(g[T]*n0(w)+S[T]*Es(w))*_+p[T]*.55+(T===1?-.22:0)+(r()-.5)*.25)),z=[0,1,2].map(T=>p[T]*.62+o0[T]*.3+(T===1?.62:0)+(r()-.5)*.85),b=r0(z,l),k=Sn(z.map((T,H)=>T-l[H]*b));o({at:M,axis:l,normal:k,long:qa(fm[0],fm[1],r())*(m?1.08:1),cell:t0(r()*16),seed:r(),bend:qa(.1,.42,r()),fold:qa(.1,.34,r()),out:p})}}var A5=.58,um=Sn([o0[0],o0[1]+.75,o0[2]]),R5=(e,t)=>{let n=9;for(let o of t)n=a0(n,ll((e[0]-o[0])/o[3],(e[1]-o[1])/o[4],(e[2]-o[2])/o[5]));return s0((.9-n)/.34)},L5=(e,t,n)=>{let o=[(e[0]-t[0])/t[3],(e[1]-t[1])/t[4],(e[2]-t[2])/t[5]],r=n?[0,1,2].map(a=>(e[a]-n[a])/A5):[0,0,0];return s0(r0(o,um)*.52+r0(r,um)*.86,-1,1)},B5=Sn([-.7,.7,-.1]),H5=(e,t)=>s0(r0([0,1,2].map(n=>(e[n]-t[n])/t[n+3]),B5),-1,1),C5=(e,t)=>fl((t*.5+.5)*255)*4+e,D5=[[0,14,13],[2,1,12],[4,3,11],[6,5,10],[7,8,9]],W5=[0,1,2,2,1,3,2,3,4,4,3,5,4,5,6,7,6,8,8,6,5,8,5,9,9,5,10,10,5,3,10,3,11,11,3,1,11,1,12,13,12,14,14,12,1,14,1,0];function P5({chains:e,lobes:t,rows:n},o=1){let r=[];e.forEach((f,d)=>{f.leafy&&T5(f,t[f.lobe],d,x=>{x.seed<=o&&r.push({...x,row:f.row,lobe:t[f.lobe]})})});let a=new Map;for(let f of r){let d=a.get(f.row)||[0,0,0,0];for(let x=0;x<3;x++)d[x]+=f.at[x];d[3]++,a.set(f.row,d)}for(let f of a.values())for(let d=0;d<3;d++)f[d]/=f[3];let s=r.length,c=new Float32Array(s*45),u=new Int8Array(s*60),p=new Uint16Array(s*30),h=new Uint16Array(s*15),i=new Uint32Array(s*48),m=new Float32Array((n.length+s)*20);return n.forEach((f,d)=>m.set(f,d*20)),r.forEach((f,d)=>{let{at:x,axis:v,normal:E,long:M,cell:y,bend:g,fold:S}=f,w=zs(v,E),_=n.length+d,l=_*20;m.set(n[f.row],l),m.set(x,l+12),m.set(v,l+15),m[l+18]=f.seed;{let T=R5(x,t);m[l+19]=C5(_s(-1,L5(x,f.lobe,a.get(f.row))-.95*T),_s(-1,H5(x,f.lobe)-.55*T))}let z=M*.46,b=y%4/4,k=t0(y/4)/4;for(let T=0;T<5;T++){let H=T/4,W=g*H,B=n0(W),C=Es(W),L=z*(1-.12*H);for(let A=0;A<3;A++){let R=d*15+D5[T][A],D=A-1,O=cl(D)*S;for(let V=0;V<3;V++)c[R*3+V]=x[V]+M*H*(v[V]*B-E[V]*C*.55)+w[V]*D*L*n0(S)+E[V]*O*L*.8,u[R*4+V]=fl(s0((E[V]*B+v[V]*C)*.92-w[V]*D*S,-1,1)*127);p[R*2]=(b+.004+.121*A)*65535,p[R*2+1]=(k+.246-.242*H)*65535,h[R]=_}}for(let T=0;T<48;T++)i[d*48+T]=d*15+W5[T]}),{n:s,position:c,normal:u,uv:p,id:h,index:i,table:m}}function F5({chains:e},t=!1){let n=[],o=[],r=[],a=[],s=[],c=[],u=[],p=[],h=0;for(let i of e){let m=i.P[0][3],f=t?m>.1?9:m>.045?6:m>.016?4:3:m>.1?14:m>.045?9:m>.016?6:3,d=t&&i.leafy?[i.P[0],i.P.at(-1)]:i.P,x=d.length,v=null,E=0;for(let M=0;M<x;M++){let y=d[_s(0,M-1)],g=d[a0(x-1,M+1)],S=Sn([g[0]-y[0],g[1]-y[1],g[2]-y[2]]);v||(v=cl(S[1])<.9?[0,1,0]:[1,0,0]);let w=Sn(zs(S,v)),_=zs(w,S);v=_,M&&(E+=ll(d[M][0]-d[M-1][0],d[M][1]-d[M-1][1],d[M][2]-d[M-1][2]));for(let l=0;l<=f;l++){let z=l/f*2*lm,b=n0(z),k=Es(z),T=d[M][3]*(m>.045?1+.07*Es(3*z+E*1.7)+.05*Es(5*z-E*2.3):1);for(let H=0;H<3;H++){let W=w[H]*b+_[H]*k;n.push(d[M][H]+W*T),o.push(fl(W*127))}o.push(0),r.push(l/f*2*lm*_s(.05,m)*.97,E*.16),a.push(i.row),s.push(d[M][3]),c.push(36+b*m,9.6+E*1.05+i.row*1.3,k*m)}if(M)for(let l=0;l<f;l++){let z=h+(M-1)*(f+1)+l,b=z+f+1,k=[z,z+1,b,b,z+1,b+1];u.push(...k),m>.02&&p.push(...k)}}h+=x*(f+1)}return{position:Float32Array.from(n),normal:Int8Array.from(o),uv:Float32Array.from(r),id:Uint16Array.from(a),girth:Float32Array.from(s),grain:Float32Array.from(c),near:Uint32Array.from(u),far:Uint32Array.from(p)}}function mm(e,{keep:t,phone:n}){let o=P5(e,t),r=F5(e,n),a=new Ie,s=new Ie,c=(u,p,h,i,m=!1)=>u.setAttribute(p,new ge(h,i,m));c(a,"position",r.position,3),c(a,"normal",r.normal,4,!0),c(a,"uv",r.uv,2),c(a,"_tree_id",r.id,1),c(a,"_girth",r.girth,1),c(a,"color",Uint8Array.from({length:r.girth.length*4},(u,p)=>p%4===3?255:rl[p%4]*255*al(r.position[(p>>2)*3+1])),4,!0),c(a,"_grain",r.grain,3),a.setIndex(new ge(r.near,1)),c(s,"position",o.position,3),c(s,"normal",o.normal,4,!0),c(s,"uv",o.uv,2,!0),c(s,"_tree_id",o.id,1),s.setIndex(new ge(o.index,1));for(let u of[a,s])am(u,"crown",o.table),u.computeBoundingBox(),u.computeBoundingSphere();return{wood:a,leaf:s,far:new ge(r.far,1),box:new tt(new $(...Zt)).union(a.boundingBox).union(s.boundingBox),sprays:o.n}}var{sin:gt,cos:En,PI:As,min:Rs,max:l0,abs:N5,exp:f0,hypot:O5}=Math,Ir=As*2,ul=(e,t,n)=>e+(t-e)*n,c0=(e,t,n)=>{let o=Rs(1,l0(0,(n-e)/(t-e)));return o*o*(3-2*o)},dl=e=>e-Ir*Math.round(e/Ir),pm=0,hm=1,i0=2,ks=8,Ts=9,ml=10,Io=on.log.len/2,I5=[[-1.02,.07,.4],[.1,.026,.26],[.92,.04,.34],[-2.12,.05,.36]],Ga={x:-.21,long:.22,wide:.56},Oo={x:-.43,a:.98,r:.044,out:.036},q5=(e,t)=>f0(-(((e-Ga.x)/Ga.long)**4)-(t/Ga.wide)**4);function Mn(e,t){t=dl(t);let n=l0(0,e),o=Rs(Io-e,Io+e),r=l0(0,-En(t)),a=q5(e,t),s=on.log.r+.01*n+.055*n*n+.026*r*r-.01*c0(-.35,-.72,e);for(let[u,p,h]of I5)s+=p*c0(.2,.76,e)**1.35*f0(-((dl(t-u)/h)**2));s+=.011*En(t-.8)*(1-2.1*(e/Io)**2),s+=(1-a)*(.0048*gt(3*t+1.3+e*2.1)+.0036*gt(5*t-e*3.4)+.0042*gt(11*t+1.8*gt(e*5.1+t)+e*2.3)*(.55+.45*gt(e*6.3+t*3)))-.0065*a;let c=O5((e-Oo.x)*.9,dl(t-Oo.a)*on.log.r)/.1;return s+=.03*f0(-c*c),s-.009*c0(.022,0,o)}var G5=[[-.345,-1.02,.15,.46,.026],[-.455,-1.6,.12,.36,.021],[-.25,-1.62,.095,.34,.019],[-.69,1.05,.034,.52,.017],[-.685,-1.4,.036,.55,.018],[-.515,1.62,.105,.3,.021],[-.35,1.8,.08,.22,.015],[.638,-.42,.078,.5,.024],[.628,-1.35,.082,.4,.021]];function vm(e,t,n){let o=n?38:8,r=n?64:16;e.id=0,e.net(o,r,(a,s)=>{let c=2*s-1,u=Io*(n?Math.sign(c)*(1-(1-N5(c))**1.25):c),p=As-a*Ir;e.put(t(u,p,Mn(u,p)),u,p,pm)});for(let a of[-1,1])e.id=a<0?0:1,e.net(n?3:1,n?64:16,(s,c)=>{let u=s*Ir*a-As,p=Mn(a*Io,u)*c;e.put(t(a*(Io+.003*(1-c*c)),u,p),c,u,hm)});{let a=n?16:6,s=Mn(Oo.x,Oo.a)-.04,c=new $(...t(Oo.x,Oo.a,s)),u=new $(...t(Oo.x-.03,Oo.a-.1,s+.1)).sub(c).normalize(),p=.04+Oo.out;e.id=2,e.turned(c.toArray(),u.toArray(),[[0,.062],[.03,.056],[.046,.05],[.06,.047],[p-.005,Oo.r],[p,Oo.r-.004]],pm,a,m=>1+.05*gt(3*m+1)+.03*gt(5*m)),e.id=3;let[h,i]=U5(u);e.net(n?2:1,a,(m,f)=>{let d=m*Ir,x=(Oo.r-.004)*f*(1+.05*gt(3*d+1)+.03*gt(5*d)),v=c.clone().addScaledVector(u,p+.002*(1-f)).addScaledVector(h,En(d)*x).addScaledVector(i,gt(d)*x);e.put(v.toArray(),f,d,hm+.5)})}n&&G5.forEach(([a,s,c,u,p],h)=>{e.id=h;let i=5,m=20,f=v=>1+.13*gt(3*v+h*2.1)+.09*gt(5*v+h)+.05*gt(8*v+h*1.7),d=(v,E)=>{let M=E*f(v),y=l0(-Io+.004,Rs(Io-.004,a+c*M*En(v))),g=s+u*M*gt(v),S=p*(1-E**2.4)*(.8+.12*gt(y*61+h)+.12*gt(g*15+y*23))-.004*E**4;return[y,g,S]};e.net(i,m,(v,E)=>{let[M,y,g]=d(-v*Ir,E);e.put(t(M,y,Mn(M,y)+g),1-E,so(h*7.7+v*m),i0)});let x=Math.round(20+200*c);for(let v=0;v<x;v++){let E=(v+.6*so(v+h*31))/x*Ir,M=.72+.26*so(v*3.1+h),[y,g,S]=d(E,M),w=Mn(y,g)+S,_=.013+.014*so(v*5.3+h*3),l=.0034+.0022*so(v*9.1),z=new $(...t(y,g,w-.002)),b=new $(...t(y,g,w+.01)).sub(z).normalize(),k=new $(...t(y+.012*En(E),g+.05*gt(E),w)).sub(z).normalize(),T=b.clone().cross(k).normalize(),H=z.clone().addScaledVector(k,_*.78).addScaledVector(b,_*.55);H.y-=_*.3;let W=e.count;e.put(z.clone().addScaledVector(T,l).toArray(),.3,so(v),i0+.5),e.put(z.clone().addScaledVector(T,-l).toArray(),.3,so(v),i0+.5),e.put(H.toArray(),.95,so(v),i0+.5),e.index.push(W,W+1,W+2)}})}var U5=e=>{let t=new $(0,0,1).addScaledVector(e,-e.z).normalize();return[t,new $().crossVectors(e,t)]};function xm(e,t,n){for(let r=0;r<7;r++){let a=-.55+2.7*(r/6)+.2*(so(r)-.5),s=.13+.08*so(r*3+1),c=.15+.07*so(r*5+2),u=[En(a),gt(a)],p=10,h=m=>{let f=t[0]+u[0]*s*m,d=t[1]+u[1]*s*m;return new $(f,n(t[0],t[1])-.01+c*(1.62*m-1.02*m*m),d)};e.id=r;let i=new $(-u[1],0,u[0]);for(let m of[-1,1])for(let f=1;f<=p;f++){let d=.1+.88*f/p,x=h(d),v=h(Rs(1,d+.085)).sub(x),E=.056*gt(As*Rs(1,.18+.82*d))**.7+.004,M=e.count,y=x.clone().addScaledVector(i,m*E).addScaledVector(v,.9);y.y-=E*.3;let g=.5+.5*so(f+r*11);e.put(x.toArray(),d,g*.55,Ts),e.put(x.clone().add(v).toArray(),d,g*.7,Ts),e.put(y.toArray(),d,g,Ts),m<0?e.index.push(M,M+1,M+2):e.index.push(M+1,M,M+2)}}}function gm(e,t,n){t.forEach(([o,r,a,s,c,u],p)=>{for(let h=0;h<u;h++){let i=w=>so(p*17.3+h*5.9+w),m=o+.05*(i(1)-.5),f=r+.05*(i(2)-.5),d=Math.atan2(s,a)+2.3*(i(3)-.5),x=c*1.3*(.5+.62*i(4)),v=x*(.22+.55*i(5)),E=.0044+.0034*i(6),M=d+1.57+.8*(i(7)-.5),y=n(m,f)-.008,g=e.count,S=(w,_,l,z)=>e.put([m+En(d)*v*w+En(M)*E*l*z,y+x*_,f+gt(d)*v*w+gt(M)*E*l*z],_,i(8),ml);e.id=p+h;for(let[w,_,l]of[[0,0,1],[.19,.5,1.05],[.62,.84,.72]])for(let z of[-1,1])S(w,_,l,z);S(1,1-.12*i(9),0,1),e.index.push(g,g+1,g+2,g+1,g+3,g+2,g+2,g+3,g+4,g+3,g+5,g+4,g+4,g+5,g+6)}})}function ym(e,t,n){let o=new $(-gt(t.rod.az),0,En(t.rod.az)),r=n?8:4;t.rests.forEach((a,s)=>{let c=new $(a.f,a.g+a.h,a.r),u=s?[-.055,.035]:[-.02,.03],p=a.h+.1,h=s?1:1.25,i=n?s?9:5:2,m=Array.from({length:i+1},(d,x)=>{let v=x/i,E=1-v,M=gt(As*v)*p*.03;return[c.x+u[0]*E+M*gt(v*6+s*2),c.y-.01-p*E,c.z+u[1]*E+M*En(v*5+s)]}),f=d=>1+(n?.16*f0(-(((d-.46)/.05)**2))+.22*c0(.86,1,d):0);e.id=10+s,e.cord(m,d=>ul(.0148,.0112,d)*f(d),ks,r);for(let[d,x,v]of[[-1,s?.105:.058,1],[1,s?.072:.074,1.12]]){let E=[[0,-.024],[.011,-.014],[.0205,.004],[.026,.4*x],[.03+.012*x*8,x]].map(([g,S])=>{let w=c.clone().addScaledVector(o,d*g*v*h);return w.y+=S,w.toArray()});e.id=12+s*2+(d>0?1:0),e.cord(n?E:[E[0],E[2],E[4]],g=>ul(.0104,.0064,g),ks,r);let M=new $(...E[4]),y=M.clone().sub(new $(...E[3])).normalize();n&&e.turned(M.toArray(),y.toArray(),[[-5e-4,.0066],[.0012,.005],[.0016,1e-4]],ks+.5,r)}if(s&&n){let x=new $(...m[5]);e.id=17,e.cord([x.toArray(),[x.x-.012,x.y+.013,x.z-.016],[x.x-.02,x.y+.03,x.z-.025]],v=>ul(.0075,.005,v),ks,6),e.turned([x.x-.02,x.y+.03,x.z-.025],[-.3,.85,-.4],[[-5e-4,.0052],[.001,.004],[.0013,1e-4]],ks+.5,6)}})}var wm=`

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
      float ragged = cwNoise(q * vec2(16., 40.) + 5.), dx = (x - (${Ga.x.toFixed(3)})) / ${Ga.long.toFixed(3)}, da = a / ${Ga.wide.toFixed(3)};

      float damp = smoothstep(.25, -.75, n.x) * smoothstep(-.75, .25, n.y) + .55 * smoothstep(.62, .74, abs(x)); c = mix(c, vec3(.150, .178, .048), .50 * damp * smoothstep(.40, .72, cwNoise(q * vec2(7., 13.) + 11.) + .16 * (ragged - .5)));

      float rub = 1. - smoothstep(.12, 1.25, pow(dx * dx + da * da, 1.5) + .75 * (ragged - .5) + .35 * (cwBark(q) - .8)), grain = cwNoise(q * vec2(4., 88.) + vec2(0., near * .5 * cwNoise(q * vec2(14., 9.)))); { float hair = cwNoise(q * vec2(7., 420.)); grain = mix(grain, .16 + .34 * cwCut(.40, grain, px, 90.) + .30 * cwCut(.62, grain, px, 90.) - .30 * cwCut(.72, hair, px, 420.), near); rub = mix(rub, cwCut(.45, rub + .5 * (cwNoise(q * vec2(30., 240.)) - .5), px, 60.), near); } vec3 wood = mix(vec3(.330, .208, .116), vec3(.560, .395, .228), .25 + mix(.45, .62, near) * grain + .35 * smoothstep(.55, 1., n.y)); c = mix(c, wood, rub * .86);

      float beside = min(abs(x + .100), abs(x - .522)); c *= 1. - .34 * (1. - smoothstep(0., .030, beside)) * smoothstep(-.75, -.35, n.y);
      c *= 1. - .35 * smoothstep(${(Io-.012).toFixed(3)}, ${Io.toFixed(3)}, abs(x));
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
`;var{sin:Sr,cos:pl,tan:V5,max:xl,min:hl,abs:vl,hypot:$5,atan2:j5}=Math,K5=(e,t,n)=>{let o=hl(1,xl(0,(n-e)/(t-e)));return o*o*(3-2*o)},co={from:-.103,wide:.62,down:.255,turn:1.42,half:2.07},bm=(e,t)=>{let n=0;for(let o of[-.034,0,.034])for(let r of[-.15,0,.15])n=xl(n,Mn(e+o,t+r)-.1*vl(o)-.012*vl(r));return n};function gl(e,t,n){let o=(n-.5)*2*co.half+.03*pl(t*9),r=vl(o),a=Math.sign(o),s=co.from+co.wide*t+.012*Sr(n*5.2+t*3)*(1-.4*t),c=hl(t,1-t)<.004||hl(n,1-n)<.004?-.0055:0,u=t*6.2832,p=a>0?1.1:3.4,h=K5(.75,1.95,r),i=(.0022+.0165*h)*(.62*Sr(u*3.35+p+.7*Sr(u*1.3+p))+.38*Sr(u*6.2+p*2+1.1*n)),m=.0046*Sr(u*1.6+o*2.1)*Sr(u*.9-o*1.7+1),f=.0105+.0125*h+i+m+c,d,x;if(r<=co.turn){let v=bm(s,o)+f;d=v*Sr(o),x=v*pl(o)}else{let v=bm(s,a*co.turn),E=(r-co.turn)*co.down;d=a*v*Sr(co.turn)+a*f*(1+.5*h)+a*.05*E*E,x=v*pl(co.turn)-E;let M=j5(d,x),y=Mn(s,M)+.005+xl(0,f*.5),g=$5(d,x);g<y&&(d*=y/g,x>0&&(x*=y/g))}return Ke(d,x+e.axisY+s*V5(e.pitch),s)}var{sin:yo,cos:an}=Math,Ls=-.23,Sm=11102266,qr=13933150,X5=6109732,Kn=14265176,Y5=7027234;function Mm(e,t,n,o){let r=t.yaw+.27,a=t.f+.012,s=t.r-.095,c=n(a,s),u=(d,x,v)=>{let E=d*an(r)-v*yo(r),M=d*yo(r)+v*an(r);return Ke(a+E,c+x+E*Math.tan(t.tiltF)+M*Math.tan(t.tiltR),s+M)},p=(d,x)=>{let v=e.mark().vertex;x();for(let E=v;E<e.mark().vertex;E++)o[E]=[-1,d]},h=0;function i(d,x,v,E,M,y,g,{tilt:S=0,coat:w=null,far:_=!0}={}){let l=[],z=[E,M,y],b=z.indexOf(Math.max(E,M,y));w===null&&h++;for(let k of[-.5,.5])for(let T of[-.5,.5])for(let H of[-.5,.5])l.push(u(d+k*E*an(S)-T*M*yo(S),x+T*M*an(S)+k*E*yo(S),v+H*y));for(let[k,T,H,W,B]of[[0,1,2,3,.86],[6,7,4,5,1],[0,2,4,6,.9],[1,5,3,7,1.03],[2,3,6,7,1.12],[4,5,0,1,.66]])e.face(...[k,T,H,W].map(C=>{let L=e.point(l[C],g,B),A=[C&4?.5:-.5,C&2?.5:-.5,C&1?.5:-.5].map((R,D)=>R*z[D]);return o[L]=w===null?[A[b]-20-h*.37%5,A[0]+A[1]+A[2]-A[b]+h*.119]:[-1,w],L}),_)}let m=(d,x)=>[.176-yo(Ls)*d+an(Ls)*x,.216+an(Ls)*d+yo(Ls)*x],f=(d,x,v,E,M,y,g,S)=>i(...m(d,x),v,M,E,y,g,{tilt:Ls,...S});i(0,.012,0,.3,.02,.508,X5),i(0,.15,0,.284,.01,.49,8015665);for(let d of[-1,1]){for(let x=0;x<2;x++)i(.151*d,.054+x*.1075,0,.02,.1055,.506,[10247989,Sm][x]);i(0,.1075,.256*d,.29,.213,.02,10641976),i(.151*d,.2195,0,.027,.011,.536,qr),i(0,.2195,.2565*d,.276,.011,.024,qr);for(let x of[-1,1])for(let v=0;v<6;v++){let E=.0205+v*.0352;v%2?i(.1555*x,E,.2565*d,.0125,.0335,.0205,8145963,{far:!1}):i(.151*x,E,.261*d,.0208,.0335,.0125,8868911,{far:!1})}for(let x of[-1,1])p(2,()=>{i(.147*x,.0195,.2675*d,.034,.037,.003,Kn,{coat:2,far:!1}),i(.1625*x,.0195,.252*d,.003,.037,.034,Kn,{coat:2,far:!1})});i(.1625,.196,.165*d,.003,.036,.052,Kn,{coat:2,far:!1}),p(2,()=>e.tube(u(.1665,.2205,.165*d-.028),u(.1665,.2205,.165*d+.028),.0062,.0062,Kn,8))}f(.15,0,0,.262,.014,.492,Sm);for(let d of[-1,1]){f(.15,0,.2555*d,.3,.03,.025,qr);for(let x of[.014,.286])f(x,.0165,.2505*d,.034,.003,.039,Kn,{coat:2,far:!1})}f(.0115,0,0,.023,.03,.488,qr),f(.2885,0,0,.023,.03,.488,qr),p(3,()=>e.grid(12,6,(d,x)=>{let v=-d*go,E=(x-.5)*.172,M=.0105+.03*yo(Math.PI*x)**.55,y=.0062+.003*yo(Math.PI*x)**2,[g,S]=m(.158+1.5*y*an(v),M+y*yo(v));e.point(u(g,S,E),Y5,.92+.22*yo(v))}));for(let d of[-1,1])f(.158,.01,.086*d,.03,.006,.024,Kn,{coat:2,far:!1});i(-.163,.186,0,.004,.046,.04,Kn,{coat:2}),p(2,()=>{e.tube(u(-.166,.176,0),u(-.173,.176,0),.0072,.006,Kn,8)}),f(.3,-.006,0,.026,.004,.034,Kn,{coat:2,far:!1}),i(-.012,.186,.018,.276,.062,.01,qr),i(-.02,.18,.136,.01,.05,.226,qr);for(let[d,x,v,E]of[[-.058,-.158,6261384,12946e3],[.058,-.09,11030586,12946e3]]){let M=e.mark().vertex;e.grid(9,14,(y,g,S,w)=>{let[_,l]=[[1e-4,.156],[.054,.156],[.055,.164],[.047,.1652],[.044,.214],[.047,.2428],[.055,.244],[.054,.253],[.011,.254],[1e-4,.25]][w],z=-y*go;e.point(u(d+_*an(z),l,x+_*yo(z)),w===3||w===4||w===5?v:w===9?3810327:E,.94+.1*an(z))}),e.tube(u(d+.046,.18,x),u(d+.066,.16,x+.012),.0012,.0012,15326392,4,!1)}[[-.085,12863791],[-.05,14721087],[.062,12863791]].forEach(([d,x],v)=>{let E=v===2?.03:.034,M=v===2?1.12:.92,y=[[.004,0,9398850],[.0045,.05,9398850],[.0062,.0525,16181448],[.013,.062,16181448],[.0215,.08,16181448],[.0238,.0992,16181448],[.0238,.0998,x],[.0205,.12,x],[.011,.134,x],[.0036,.138,5913128],[.003,.172,5913128],[1e-4,.173,5913128]],g=e.mark().vertex;e.grid(y.length-1,10,(S,w,_,l)=>{let[z,b,k]=y[l],T=-S*go;e.point(u(d+M*z*an(T),.158+.0238*M+M*z*yo(T),E+M*b+.012),k,.96+.06*yo(T))});for(let S=g;S<e.mark().vertex;S++)o[S]=[-1,3]}),f(.17,-.009,.02,.105,.0035,.26,13217400,{coat:0,far:!1}),[[-.08,.185,11550764,15852221],[-.032,.15,4147765,14197322],[.02,.192,14260794,8079918],[.07,.152,4160902,15852221],[.118,.188,7155776,14271386]].forEach(([d,x,v,E],M)=>{let y=(g,S,w)=>{let[_,l]=m(x+g,-.0112-S);return u(_,l,d+w)};e.tube(y(-.017,.004,0),y(.016,.006,.002),.0032,.006,v,5,!1);for(let g=0;g<5;g++){let S=-.9+g*.45,w=e.point(y(.01,.004,0),E,.82);e.point(y(.012-.036*an(S),.013+.005*(g%2),.038*yo(S)),E,1.12),e.point(y(.002,.006,.012*(g<2?-1:1)),E,.95),e.face(w,w+1,w+2,void 0,!1)}})}var Z5=`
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
`,it={f:-1.21,r:-.865,halfF:.568,halfR:.824},Q5={hat:[-1.435,-.37,.215],mug:[-.94,-.3,.075],kettle:[-1.405,-.89,.135],book:[-1.065,-.625,.105]},J5=[[-1.72,-.63,-1.22,-.6,.019,.034],[-1.2,-.12,-.72,-.52,.018,.036],[-1.66,-1.3,-1.46,-1.66,.02,.038],[-1.62,-.1,-1.17,-.33,.013,.032],[-.8,-.62,-.68,-1.02,.014,.03],[-1.7,-.8,-1.6,-1.22,.012,.034]],yl=.235,Gr=.0135;function _m(e,t,n,o){let r=ya({lod:!0}),{sin:a,cos:s,hypot:c,min:u,max:p,exp:h,PI:i}=Math,m=[],f=(oe,G,I,P)=>{let q=r.grid(oe,G,I,P);return m.push([q,oe,G]),q},d=(oe,G)=>t(e.x+oe,e.z+G),{hat:x,mug:v,kettle:E,book:M}=Q5,y=(oe,G,I)=>{let P=u(1,p(0,(I-oe)/(G-oe)));return P*P*(3-2*P)},g=[n.kit.f+.012,n.kit.r-.095],S=n.kit.yaw+.27,w=(oe,G)=>{let I=0;for(let[de,pe,K]of[x,v,E,M])I=p(I,1-y(K,K+.1,c(oe-de,G-pe)));let P=oe-g[0],q=G-g[1],j=P*s(S)+q*a(S),ce=q*s(S)-P*a(S);return p(I,1-y(0,.09,c(p(0,Math.abs(j)-.165),p(0,Math.abs(ce)-.27))))},_=(oe,G)=>{let I=1-w(oe,G),P=u(it.halfF-Math.abs(oe-it.f),it.halfR-Math.abs(G-it.r)),q=.0205+.0022*a(11*oe+7*G)+.0016*a(17*G-9*oe);for(let[j,ce,de,pe,K,ie]of J5){let ue=de-j,ye=pe-ce,ve=c(ue,ye),Te=((oe-j)*ue+(G-ce)*ye)/(ve*ve),Ee=((oe-j)*ye-(G-ce)*ue)/ve+.018*a(Te*5+j*9);Te>-.15&&Te<1.15&&(q+=I*K*h(-Ee*Ee/(ie*ie*(Ee>0?.6:1.5)))*a(i*u(1,p(0,(Te+.15)/1.3)))**.8)}return d(oe,G)+q-.0095*(1-y(0,.055,P))};function l(oe,G){let I=it.f+it.halfF*(2*G-1)+.03*(2*oe-1)+.014*a(oe*13+G*4),P=it.r+it.halfR*(2*oe-1)-.03*(2*G-1)+.012*a(17*G+oe*3),q=0,j=(yl-2*it.halfF*(1-G)-2*it.halfR*(1-oe))/Math.SQRT2;if(j>0){let ce=u(i,j/Gr),de=Gr*a(ce)-p(0,j-i*Gr),pe=j-de;q=Gr*(1-s(ce))+.006*y(i*Gr,.11,j),I-=pe/Math.SQRT2,P-=pe/Math.SQRT2}return Ke(I,_(I,P)+q,P)}let z=[],b=(oe,G)=>{let I=r.mark().vertex;G();for(let P=I;P<r.mark().vertex;P++)z[P]=[-1,oe]};r.grid(28,40,(oe,G)=>{z[r.point(l(oe,G),16048049,.97+.03*a(9*oe+G*7))]=[oe,G]});for(let oe of[0,1])for(let G=0;G<49;G++){let I=(G+.5)/49,P=.026+.007*a(G*17);r.grid(2,1,(q,j)=>{let ce=l(I+(q-.5)*.0085*(1-.45*j)+.004*a(G*5)*j,oe+(2*oe-1)*P*j);ce.y-=.007*j,r.point(ce,G%3?14796439:12878945,1-.23*j)})}let k=[0,.012],T=[0,.007];for(let oe=1;oe<30;oe++)k.push(.012+.976*oe/30);k.push(.988,1);for(let oe=1;oe<28;oe++)T.push(.007+.986*oe/28);T.push(.993,1),r.grid(T.length-1,k.length-1,(oe,G,I,P)=>{let q=gl(n.log,k[I],T[P]);z[r.point(q,16777215,1)]=[k[I]-3,T[P]]});for(let oe of[0,1])for(let G=0;G<31;G++){let I=gl(n.log,.012+.976*(G+.5)/31,oe),P=oe?1:-1;r.grid(1,2,(q,j)=>{let ce=I.clone(),de=q*go;ce.x+=P*(.003+.006*j*a(G*7))+.0062*(1-.25*j)*s(de),ce.y+=.004-j*(.05+.008*a(G*5)),ce.z+=.0072*(1-.25*j)*a(de)+.008*a(G*3)*j,r.point(ce,G%4?15521448:6263440,1.04-.2*j)})}let[H,W]=x,B=_(H,W),C=(d(H+.18,W)-d(H-.18,W))/.36,L=(d(H,W+.18)-d(H,W-.18))/.36;function A(oe,G,I){let P=G*s(oe),q=G*1.065*a(oe);return Ke(H+P,B+I+P*C+q*L,W+q)}f(16,40,(oe,G,I,P)=>{let q=go*oe,j=.233*G*(1+.029*a(3*q)+.016*s(5*q)),ce=.01+G*G*(.022+.019*a(2*q+.6)+.017*a(q*3));r.point(A(q,j,ce),P===16?13080658:15779444,(P%2?.92:1)*(.88+.06*a(11*q)+.13*G)*(1-.24*y(.8,.52,G)*y(.44,.52,G))),z[r.mark().vertex-1]=[.233*G-9,1.2*oe]});let R=[[.119,.01],[.12,.028],[.116,.062],[.116,.062],[.113,.09],[.106,.119],[.096,.138],[.073,.148],[.048,.145],[.022,.133],[0,.129]],D=0;f(R.length-1,36,(oe,G,I,P)=>{let[q,j]=R[P],ce=-go*oe;!I&&P&&(D+=c(q-R[P-1][0],j-R[P-1][1]));let de=r.point(A(ce,q*(1+.027*a(3*ce)),j+.003*s(2*ce)),P===1||P===2?9913399:15251816,.89+.085*a(ce*19)+.08*s(ce*5)+.1*G);P>2&&(z[de]=[D-8.7,1.2*oe])});for(let oe of[-1,1])r.grid(7,2,(G,I)=>{let P=2.53+oe*I*.42;r.point(A(P,.117+.021*(G-.5)+.062*I,.061-.017*I+.009*a(5*I)),11227201,.9+.17*a(I*4))});let[O,V]=v,U=_(O,V)-.002,Z=[[1e-4,.001],[.046,0],[.0525,.005],[.0565,.03],[.06,.106],[.0625,.11],[.0625,.114],[.0605,.1165],[.0575,.1155],[.056,.11],[.0545,.093],[.052,.091],[1e-4,.091]];b(1,()=>{f(Z.length-1,28,(oe,G,I,P)=>{let[q,j]=Z[P],ce=-go*oe;r.point(Ke(O+q*s(ce),U+j,V+q*a(ce)),P>=11?9061660:P>=5&&P<=8?3431268:16773072,P<9?.96+.08*s(ce)+.04*a(ce):P<11?.7:.78+.16*s(ce))}),f(12,8,(oe,G)=>{let I=G*3.5-.18,P=-oe*go,q=.034+.0075*s(P);r.point(Ke(O+.0075*1.45*a(P),U+.058+q*s(I),V+.054+q*a(I)),16771013,.94+.08*s(P))})}),tx(r,M,_,z),nu(r,n,z),Mm(r,n.kit,_,z),b(1,()=>ox(r,f,E[0],_(E[0],E[1])-.002,E[1]));let X=r.finish("Tea on the fishing bank"),Y=X.geometry.attributes.normal,re=new $,ae=new $;for(let[oe,G,I]of m)for(let P=0;P<=G;P++){let q=oe+P*(I+1),j=q+I;re.fromBufferAttribute(Y,q).add(ae.fromBufferAttribute(Y,j)).normalize(),Y.setXYZ(q,re.x,re.y,re.z),Y.setXYZ(j,re.x,re.y,re.z)}X.position.set(e.x,0,e.z),X.castShadow=!0;let ne=new Float32Array(X.geometry.attributes.position.count*2).fill(-1);z.forEach((oe,G)=>ne.set(oe,2*G)),X.geometry.setAttribute("blanket",new ge(ne,2));let Q=X.material;o(Q);let ee=Q.onBeforeCompile,se=Q.customProgramCacheKey.bind(Q),te=(oe,G,I)=>`near_=max(near_,1.-smoothstep(0.,${I.toFixed(3)},length(vBankAt-vec2(${oe[0].toFixed(3)},${oe[1].toFixed(3)}))-${G.toFixed(3)}));`;return Q.onBeforeCompile=(oe,G)=>{ee.call(Q,oe,G),oe.vertexShader=`attribute vec2 blanket; varying vec2 vBlanket, vBankAt; varying vec3 vBankN, vBankEye;
`+oe.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vBlanket=blanket; vBankAt=position.xz; vBankN=normal; vBankEye=cameraPosition-(modelMatrix*vec4(position,1.)).xyz;`),oe.fragmentShader=`varying vec2 vBlanket, vBankAt; varying vec3 vBankN, vBankEye;
`+Z5+ex+oe.fragmentShader.replace("#include <color_fragment>",`
      #include <color_fragment>
      vec2 thread=vBlanket*vec2(8.,5.5);
      float blur=max(.016,length(fwidth(thread))*.37);
      if(vBlanket.x>=0.){
        vec2 k=abs(fract(thread)-.5), in_=min(vBlanket,1.-vBlanket)*vec2(${(2*it.halfR).toFixed(3)},${(2*it.halfF).toFixed(3)});
        vec2 band=1.-smoothstep(.155-blur,.155+blur,k);
        vec2 pin=1.-smoothstep(.014,.014+blur,abs(k-.253));
        vec3 dye=vec3(.85,.324,.248);
        vec3 weave=mix(vec3(1.),dye,.87*band.x)*mix(vec3(1.),dye,.87*band.y);
        weave*=1.-.43*max(pin.x,pin.y);
        diffuseColor.rgb*=mix(weave,vec3(.85,.60,.54),smoothstep(.09,.42,blur));

        vec2 from_=vec2(1.-vBlanket.y,1.-vBlanket.x)*vec2(${(2*it.halfF).toFixed(3)},${(2*it.halfR).toFixed(3)}); float crease=${yl.toFixed(3)}-from_.x-from_.y;
        float lining=smoothstep(${(Gr*1.6*Math.SQRT2).toFixed(4)},${(Gr*2.1*Math.SQRT2).toFixed(4)},crease);
        diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.80,.52,.33)*(.94+.10*slub(vBlanket*vec2(30.,21.))),lining*.86);
        diffuseColor.rgb*=1.-.50*step(crease,0.)*(1.-smoothstep(0.,.045,max(0.,max(from_.x,from_.y)-${(yl-.012).toFixed(3)})));
        diffuseColor.rgb*=yarn(vBlanket*vec2(1.14,1.65),260.,.16);

        float hem=min(in_.x,in_.y), px=max(length(fwidth(vBlanket*vec2(1.65,1.14))),.0004);
        diffuseColor.rgb*=1.-.22*(1.-smoothstep(.0,.0012+px,abs(hem-.021)))*(1.-smoothstep(.002,.008,px)); diffuseColor.rgb*=mix(1.07,1.,smoothstep(.018,.021+px,hem));

        float near_=0.; ${te(x,.205,.085)} ${te(v,.05,.05)} ${te(E,.1,.085)}
        { vec2 q=vBankAt-vec2(${g.map(I=>I.toFixed(3)).join(",")}); q=vec2((${s(S).toFixed(4)})*q.x+(${a(S).toFixed(4)})*q.y,(${s(S).toFixed(4)})*q.y-(${a(S).toFixed(4)})*q.x); near_=max(near_,1.-smoothstep(0.,.085,length(max(abs(q)-vec2(.158,.262),0.)))); }
        { vec2 q=vBankAt-vec2(${M[0].toFixed(3)},${M[1].toFixed(3)}); q=vec2((${s(Ua).toFixed(4)})*q.x+(${a(Ua).toFixed(4)})*q.y,(${s(Ua).toFixed(4)})*q.y-(${a(Ua).toFixed(4)})*q.x); near_=max(near_,.8*(1.-smoothstep(0.,.030,length(max(abs(q)-vec2(.075,.100),0.))))); }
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
      }`)},Q.customProgramCacheKey=()=>se()+"-blanket",X}var Em=(2*co.half-2*co.turn)*co.down+2*co.turn*.262,ex=`

float cut(float edge,float x,float px,float grain){ float w=.022+px*grain; return smoothstep(edge-w,edge+w,x); }

vec3 boxWood(vec3 base,vec2 m,float px){
  float broad=slub(vec2(m.x*5.,m.y*46.)), dab=slub(vec2(m.x*13.+7.,m.y*105.)), hair=slub(vec2(m.x*24.+3.,m.y*420.))*(1.-smoothstep(.0008,.0030,px));

  float near_=1.-smoothstep(.0014,.0045,px); hair*=1.-near_*.4;
  float b_=.52*(cut(-.10,broad+.30*hair,px,90.)+cut(.10,broad+.30*hair,px,90.)-1.)*.62, d_=.30*(cut(.10,dab+.25*hair,px,210.)-.35)*.8;
  vec3 c=base*(1.+mix(.52*broad+.30*dab,b_+d_,near_)+.26*hair); broad=mix(broad,.30*cut(.10,broad+.30*hair,px,90.),near_); return mix(c,c*vec3(1.20,1.06,.80),smoothstep(0.,.38,broad)*.8); }

vec3 throwWool(vec2 at,vec3 n,vec3 eye){
  vec2 m=at*vec2(${co.wide.toFixed(2)},${Em.toFixed(3)}), px=max(fwidth(m),vec2(.0003)); float end=min(m.y,${Em.toFixed(3)}-m.y)+.0022*slub(vec2(m.x*60.,3.)), side_=min(m.x,${co.wide.toFixed(2)}-m.x);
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
`,Ua=.62;function tx(e,[t,n],o,r){let{sin:a,cos:s}=Math,c=s(Ua),u=a(Ua),p=(m,f,d)=>{let x=t+m*c-d*u,v=n+m*u+d*c;return Ke(x,o(t,n)+f,v)},h=(m,f)=>{let d=Math.abs(m);return[.08*m*(1-.03*d),f+.034*(1-d**1.7)-.004*d]},i=e.mark().vertex;e.grid(1,12,(m,f)=>{let[d,x]=h(2*m-1,.01);e.point(p(d,x,(f-.5)*.205),Math.abs(m-.5)<.07?5200950:6714431,.98+.1*(1-Math.abs(2*m-1)))});for(let m of[-1,1])e.grid(1,12,(f,d)=>{let[x,v]=h(m*(2*f-1),.01-.0032*d);e.point(p(x,v,m*.1025),5003312,.85)}),e.grid(1,12,(f,d)=>{let[x,v]=h(.94*m*(2*f-1),.0068-.0062*d);e.point(p(x,Math.max(8e-4,v-.012*d*(1-(2*f-1)**2)),m*.0985),15917757,1-.22*d)}),e.grid(1,1,(f,d)=>{let x=m*(.36+.3*f),[v,E]=h(x,.0106);e.point(p(v,E,m*(d-.5)*.12),14267754,1)});for(let m=i;m<e.mark().vertex;m++)r[m]=[-1,0];e.grid(5,1,(m,f)=>e.point(p(.01+(m-.5)*.007+.02*f*f,.014*(1-f)+.002,.1+.055*f),11026479,1.05-.2*f))}function ox(e,t,n,o,r){let{sin:a,cos:s}=Math,c=15785138,u=3693920,p=7619623,h=[[1e-4,.002,u],[.09,0,u],[.112,.006,u],[.117,.011,u],[.1185,.0125,c],[.133,.04,c],[.139,.074,c],[.139,.107,c],[.1345,.142,c],[.124,.172,c],[.108,.191,c],[.099,.1965,c],[.1025,.2,u],[.1035,.205,u],[.1005,.21,u],[.0985,.2112,c],[.062,.229,c],[.03,.2345,c],[0,.235,c]];t(h.length-1,32,(i,m,f,d)=>{let[x,v,E]=h[d],M=-i*go;e.point(Ke(n+x*s(M),o+v,r+x*a(M)),E,.97+.06*s(M)+.03*a(2*M))}),e.tube(Ke(n,o+.228,r),Ke(n,o+.256,r),.015,.019,p),e.blob(n,o+.261,r,.035,.015,.035,p),t(12,12,(i,m)=>{let f=i*go,d=.052-.032*m+.006*m**12;e.point(Ke(n-.091-.144*m+.69*d*a(f),o+.073+.13*m-.021*a(go*m)+.73*d*a(f),r+d*s(f)),m>.95?u:c,.98+.04*a(f))}),e.tube(Ke(n-.235,o+.203,r),Ke(n-.237,o+.205,r),.019,.019,3944484),t(28,8,(i,m)=>{let f=Math.PI*m,d=-go*i,x=m>.33&&m<.67,v=x?.0155:.0055;e.point(Ke(n+s(d)*v,o+.15+(.209+v*a(d))*a(f),r+(.132+v*a(d))*s(f)),x?p:u,.95+.12*a(d))});for(let i of[-1,1])e.tube(Ke(n,o+.15,r+i*.131),Ke(n,o+.15,r+i*.143),.0115,.0095,u,8,!1)}var{sin:Ot,cos:lo,PI:qo,min:d0,max:Ml,abs:wl}=Math,_n=qo*2,Mr=(e,t,n)=>new $(e,t,n),m0=(e,t,n)=>e+(t-e)*n,u0=3,bl=4,nx=5,zm=6,Sl=7,El={r:.24,rim:.375,lid:.05,stakes:28,rows:29},Er=e=>{let t=e/El.rim;return m0(.176,.214,t)+.064*Ot(qo*d0(1,t**.8))**.9-.006};function rx(e){let t=[],n=(u,p)=>{let h=0;for(let i=1.2;i<2.2;i+=.1)h=Ml(h,Mn(u,p*i)*Ot(i));return p*h};for(let[u,p,h,i]of[[-.66,1,.11,8],[-.36,1,.085,6],[-.17,1,.065,5],[.3,1,.05,5],[.57,1,.075,6],[.7,1,.12,8],[-.66,-1,.16,9],[-.5,-1,.11,6],[-.27,-1,.15,9],[-.12,-1,.1,5],[.53,-1,.13,7],[.66,-1,.17,9]])t.push([n(u,p),u,p,.5*(so(u*9)-.5),h,i]);for(let[u,p]of[[-.15,.13],[.02,.09],[.15,.12]])t.push([u,Io+.03,.2,1,p,6]);let{f:o,r,halfF:a,halfR:s}=it,c=.022;for(let[u,p,h]of[[-.93,0,.13],[-.6,0,.1],[-.12,0,.14],[.33,0,.1],[.72,0,.13],[-.8,1,.12],[-.15,1,.1],[.45,1,.13],[-.7,2,.1],[-.05,2,.12],[.55,2,.09]])t.push(p===0?[o-a-c,r+u*s,1,.2,h,7]:p===1?[o+u*a,r-s-c,.2,1,h,7]:[o+u*a,r+s+c,.1,-1,h,6]);for(let[u,p]of[[.4,.13],[1,.09],[-.6,.12],[-1.5,.14],[-2.4,.11]])t.push([e.creel.f+.205*lo(u),e.creel.r+.205*Ot(u),lo(u),Ot(u),p,7]);return t}function ax(e,t=()=>e.creel.y){let n=wa(),o=e.log.pitch,r=Mr(0,Ot(o),lo(o)),a=Mr(0,lo(o),-Ot(o)),s=Mr(0,e.log.axisY,0),c=(w,_,l)=>{let z=s.clone().addScaledVector(r,w).addScaledVector(a,l*lo(_));return z.x+=l*Ot(_),[z.x,z.y,z.z]},u=e.creel,p=Mr(lo(u.yaw),Math.tan(u.tiltF),Ot(u.yaw)).normalize(),h=Mr(-Ot(u.yaw),Math.tan(u.tiltR),lo(u.yaw)).normalize(),i=h.clone().cross(p).normalize(),m=p.clone().cross(i).normalize(),f=m.clone().cross(i),d=(w,_,l)=>{let z=Mr(u.f,u.y,u.r).addScaledVector(m,_*lo(w)).addScaledVector(i,l).addScaledVector(f,_*Ot(w));return[z.x,z.y,z.z]},x=Math.atan2(-f.x*.85-f.z*-.3,-m.x*.85-m.z*-.3),v=w=>{vm(n,c,w),w&&(xm(n,[.265,-.61],t),gm(n,rx(e),t)),ym(n,e,w);let{rim:_,stakes:l,rows:z}=El;n.id=0,n.net(w?6:3,w?28:12,(k,T)=>{let H=m0(.004,_,T);n.put(d(-k*_n,Er(H)-.0085,H),k,T,w?nx:u0+.5)});let b=k=>_+.01+El.lid*(1-(k/.222)**2);if(!w)n.net(3,12,(k,T)=>{let H=.226*(1-T);n.put(d(-k*_n,H,b(H)),k,T,u0+.5)});else{let k=(_-.016)/z,T=2,H=2,W=(L,A,R,D,O,V)=>{n.id=L,n.net(T,D,(U,Z)=>{let X=U*_n,Y=lo(qo*(l*U+L)),re=(Z-.5)*qo,[ae,ne,Q,ee]=R,se=V*Y;n.put(d(-X,ae(ne)+(Q?se+.0052*lo(re):O*Ot(re)*.5),ne+(Q?Ot(re)*O*.56:0)+(Q?0:se+.005*lo(re))),U*ae(ne)*_n,Z,u0+.49*(.5+.5*Y))})};for(let L=0;L<z;L++)W(L,0,[Er,.01+k*(L+.5),1,0],l*H,k,.0042);for(let L=0;L<l;L++){let A=-L/l*_n;n.id=L,n.cord(Array.from({length:6},(R,D)=>{let O=.004+(_-.004)*D/5;return d(A,Er(O),O)}),.004,bl,4)}for(let[L,A,R,D]of[[Er(_)-.001,_+.001,.0068,15],[.224,_+.014,.0056,14]])for(let O=0;O<3;O++)n.id=40+O,n.cord(Array.from({length:57},(V,U)=>{let Z=U/56*_n,X=Z*D+O*_n/3;return d(-Z,L+R*.72*lo(X),A+R*.72*Ot(X))}),R*.78,bl,3);for(let L=0;L<12;L++){let A=.216-L*.0172;n.id=60+L,n.net(2,l*H,(R,D)=>{let O=R*_n,V=lo(qo*(l*R+L)),U=(D-.5)*qo,Z=Ml(.002,A+Ot(U)*.0098);n.put(d(O,Z,b(A)+.0034*V*d0(1,A/.06)+.0046*lo(U)+(A-Z)*.3),R*A*_n,D,u0+.49*(.5+.5*V))})}for(let L=0;L<2;L++)n.id=80+L,n.cord(Array.from({length:33},(A,R)=>{let D=R/32,O=.01+.056*Ot(qo*D)**.62,V=(D-.5)*.17,U=D*26+L*qo,Z=x+qo/2,X=.0052*lo(U),Y=b(wl(V))-.008+O+.0052*Ot(U);return d(Z+Math.atan2(X,V),Math.hypot(V,X),Y)}),.0052,bl,5);let B=(L,A,R,D)=>{n.id=D;let O=L.length-1,V=0,U=L.map(Z=>Mr(...Z));n.net(O,5,(Z,X,Y,re)=>{let ae=U[d0(O,re+1)].clone().sub(U[Ml(0,re-1)]).normalize(),ne=Mr(u.f,u.y+.2,u.r),Q=U[re].clone().sub(ne);Q.addScaledVector(ae,-Q.dot(ae)).normalize();let ee=ae.clone().cross(Q);!Y&&re&&(V+=U[re].distanceTo(U[re-1]));let[se,te]=[[-1,-.0014],[-1,.0012],[-.55,.0022],[.55,.0022],[1,.0012],[1,-.0014]][Y],oe=U[re].clone().addScaledVector(ee,se*A).addScaledVector(Q,te);n.put([oe.x,oe.y,oe.z],V,se,R)})},C=[];for(let L=0;L<=26;L++){let A=m0(-.222,.222,L/26);C.push(d(A<0?x+qo:x,wl(A),b(wl(A))+.0105))}for(let L of[-.017,0,.02,.045,.073,.099,.121]){let A=_-L;C.push(d(x,Er(d0(A,_))+(L<.005?.015:.0118)+(L>.11?.003:0),A))}B(C,.0135,zm,0);{let L=_-.063,A=Er(L)+.015,R=.0205/A,D=[[-R,-.0125],[R,-.0125],[R,.0125],[-R,.0125],[-R,-.0125]];n.id=0,n.cord(D.map(([O,V])=>d(x+O,A,L+V)),.0021,Sl,6),n.cord([[-R*.1,.0125],[0,0],[R*.05,-.014]].map(([O,V])=>d(x+O,A+.0022,L+V)),.0014,Sl,5)}B(Array.from({length:41},(L,A)=>{let R=A/40,D=x+m0(-1.62,1.5,R),O=_-.017-.225*Ot(qo*R)**.75-.018*R;return d(D,Er(O)+.011+.006*Ot(qo*R),O)}),.0125,zm,1);for(let[L,A]of[[x-1.62,_-.017],[x+1.5,_-.035]])n.id=1,n.cord(Array.from({length:17},(R,D)=>{let O=D/16*_n;return d(L+lo(O)*.0165/.22,Er(A)+.0125,A+Ot(O)*.0165)}),.0023,Sl,6)}};v(!0);let E=n.index.length;v(!1);let M=n.mesh("","",null,"","").geometry,y=M.attributes.made,g=M.attributes.normal;for(let w=0;w<y.count;w++)y.getZ(w)>=Ts&&g.setXYZ(w,.46,.8,.39);let S=M.index.array;return{geometry:M,near:new ge(S.slice(0,E),1),far:new ge(S.slice(E),1)}}var sx=` if (made.z > ${ml-.5}) { float up_ = made.x * made.x, at_ = position.x * 2.1 + position.z * 1.3; transformed.xz += up_ * (vec2(.016, .010) * sin(uTuftTime * 1.3 - at_) + vec2(.006, -.005) * sin(uTuftTime * 4.1 + at_ * 5. + made.y * 6.28)); }
`;function km(e,t,n,o,r={value:0}){let{geometry:a,near:s,far:c}=ax(t,o),u=new Et({side:Ze,fog:!0});a.setIndex(s),u.name="log-and-creel",n(u);let p=u.onBeforeCompile,h=u.customProgramCacheKey.bind(u);u.onBeforeCompile=(m,f)=>{p.call(u,m,f),m.uniforms.uTuftTime=r,m.vertexShader=`uniform float uTuftTime; attribute vec3 made; attribute float own; varying vec4 vCamp; varying vec3 vCampAt, vCampN;
`+m.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
`+sx+" vCamp = vec4(made, own); vCampAt = position; vCampN = normal;"),m.fragmentShader=`varying vec4 vCamp; varying vec3 vCampAt, vCampN;
`+ix+m.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
 diffuseColor.rgb = campWood(vCampAt, normalize(vCampN + vec3(0., .0001, 0.)), vCamp);`)},u.customProgramCacheKey=()=>h()+"|log-and-creel";let i=new _e(a,u);return i.name="The log and the creel",i.position.set(e.x,0,e.z),i.castShadow=!0,i.receiveShadow=!1,i.userData.lod={near:s,far:c,on:"near"},i}var ix=`
float cwHash(vec2 p) { vec3 q = fract(p.xyx * .1031); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y) * q.z); }
float cwNoise(vec2 p) { vec2 i = floor(p), u = fract(p); u = u * u * (3. - 2. * u); return mix(mix(cwHash(i), cwHash(i + vec2(1., 0.)), u.x), mix(cwHash(i + vec2(0., 1.)), cwHash(i + 1.), u.x), u.y); }
${wm}vec3 campWood(vec3 p, vec3 n, vec4 m) {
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
`;var cx=e=>.8*Math.min(1,5/Math.max(e,.1)),Xe={x:42.45,z:-12.6},zn={x0:Xe.x-4.5,x1:Xe.x+9.5,z0:Xe.z-12,z1:Xe.z+12},p0=on.log.len/2,to={f:.42,r:.32,w:.28},Va={f:2.6,r:.15,w:.45},Bs=e=>`vec2(${e.f.toFixed(3)}, ${e.r.toFixed(3)})`,lx=`
float stationSeg(vec2 q, vec2 a, vec2 b) { vec2 ab = b - a; return length(q - a - ab * clamp(dot(q - a, ab) / dot(ab, ab), 0.0, 1.0)); }
vec4 stationDist(vec2 p) {
  vec2 q = p - vec2(${Xe.x.toFixed(3)}, ${Xe.z.toFixed(3)});



  if (dot(q,q) > 100.0) return vec4(1.0);
  float dLog = stationSeg(q, vec2(0.0, ${(-p0).toFixed(3)}), vec2(0.0, ${p0.toFixed(3)})) - ${(on.log.r+.04).toFixed(3)};
  float dCreel = length(q - ${Bs(On.creel)}), dKit = length(q - ${Bs(On.kit)});
  float dPath = stationSeg(q, vec2(${to.f}, 0.0), vec2(${Va.f}, ${Va.r})) - ${Va.w};
  vec2 rug = abs(q - ${Bs(it)}) - vec2(${it.halfF}, ${it.halfR});
  float dRug = max(rug.x,rug.y) - .05;
  float dWalk = stationSeg(q, vec2(-2.55,.32), vec2(-.08,.58)) - .24;
  float dCamp = min(min(dLog - 0.75, dPath), min(dCreel - 0.6, dKit - 0.8));
  dCamp = min(dCamp, min(dRug-.23, dWalk));
  return vec4(dLog, stationSeg(q, vec2(${to.f}, ${-to.r}), vec2(${to.f}, ${to.r})) - ${to.w},
              min(dRug,min(dCreel - ${(on.creel.w/2+.02).toFixed(3)}, dKit - ${(on.kit.d/2+.02).toFixed(3)})), dCamp);
}
float stationTakes(vec2 p, float j) { vec4 d = stationDist(p); return (d.x < 0.0 || d.z < 0.0 || d.y < 0.2 * (j - 0.75)) ? 1.0 : 0.0; }
float stationTakesFlower(vec2 p, float j) { vec4 d = stationDist(p); return (stationTakes(p, j) > 0.5 || d.w < 0.35 * j) ? 1.0 : 0.0; }
float stationTread(vec2 p, float j) { vec4 d = stationDist(p); return mix(0.26 + 0.20 * j, 1.0, smoothstep(-0.1, 0.5, d.w + 0.2 * (j - 0.5))); }
`,Ur=(e,t,n,o,r,a)=>{let s=r-n,c=a-o,u=Math.max(0,Math.min(1,((e-n)*s+(t-o)*c)/(s*s+c*c)));return Math.hypot(e-n-s*u,t-o-c*u)};function h0(e,t){let n=e-Xe.x,o=t-Xe.z,r=Ur(n,o,0,-p0,0,p0)-on.log.r-.04,a=Math.hypot(n-On.creel.f,o-On.creel.r),s=Math.hypot(n-On.kit.f,o-On.kit.r),c=Math.max(Math.abs(n-it.f)-it.halfF,Math.abs(o-it.r)-it.halfR),u=Ur(n,o,to.f,-to.r,to.f,to.r)-to.w;return{things:Math.min(r,a-on.creel.w/2-.02,c),feet:u,edge:Math.min(r-.75,Ur(n,o,to.f,0,Va.f,Va.r)-Va.w,a-.6,s-.8,c-.28,Ur(n,o,-2.55,.32,-.08,.58)-.24)}}function fx(e,t){let n=Ur(e,t,to.f,-to.r,to.f,to.r)-to.w,o=Ur(e,t,-.21,.55,2.3,-.09)-.18,r=Ur(e,t,-2.8,.25,-.23,.63)-.12;return .65*(1-Math.max(0,Math.min(1,(Math.min(n,o,r)+.08)/.5)))}var ux="if (r1 > keep) transformed.xyz = vec3(0.0, -1.0e4, 0.0);",Tm="float seed=fract(sin(dot(rootXZ,vec2(12.9898,78.233)))*43758.5453);",Am="// STATION_ROOT_SCALE";function Rm({scene:e,light:t,water:n=.02,time:o={value:0}}){let r=(S,w,_)=>new $(Xe.x+S,w,Xe.z+_),a=[],c=Math.ceil((zn.x1-zn.x0)/.5),u=Math.ceil((zn.z1-zn.z0)/.5),p=Array.from({length:c*u},()=>[]),h=(S,w)=>[Math.floor((S-zn.x0)/.5),Math.floor((w-zn.z0)/.5)];function i(S){let w=S.geometry.attributes.position,_=S.geometry.index;if(!w)return;S.updateWorldMatrix(!0,!1);let l=[new $,new $,new $],z=_?_.count:w.count;for(let b=0;b<z;b+=3){for(let D=0;D<3;D++)l[D].fromBufferAttribute(w,_?_.getX(b+D):b+D).applyMatrix4(S.matrixWorld);let k=Math.min(l[0].x,l[1].x,l[2].x),T=Math.max(l[0].x,l[1].x,l[2].x),H=Math.min(l[0].z,l[1].z,l[2].z),W=Math.max(l[0].z,l[1].z,l[2].z);if(T<zn.x0||k>zn.x1||W<zn.z0||H>zn.z1)continue;let B=a.length;a.push(l.map(D=>[D.x,D.y,D.z]));let[C,L]=h(k,H),[A,R]=h(T,W);for(let D=Math.max(0,C);D<=Math.min(c-1,A);D++)for(let O=Math.max(0,L);O<=Math.min(u-1,R);O++)p[O*c+D].push(B)}}function m(S,w,_=!1){let[l,z]=h(S,w);if(l<0||z<0||l>=c||z>=u)return _?n:null;let b=-1/0,k=1/0,T=n;for(let H of p[z*c+l]){let[W,B,C]=a[H],L=(B[2]-C[2])*(W[0]-C[0])+(C[0]-B[0])*(W[2]-C[2]);if(Math.abs(L)>1e-12){let A=((B[2]-C[2])*(S-C[0])+(C[0]-B[0])*(w-C[2]))/L,R=((C[2]-W[2])*(S-C[0])+(W[0]-C[0])*(w-C[2]))/L,D=1-A-R;A>=-1e-6&&R>=-1e-6&&D>=-1e-6&&(b=Math.max(b,A*W[1]+R*B[1]+D*C[1]))}if(_)for(let A of a[H]){let R=(A[0]-S)**2+(A[2]-w)**2;R<k&&(k=R,T=A[1])}}return b>-1/0?b:_?T:null}let f=(S,w)=>m(S,w,!0),d=(S,w=16777215)=>{let _=new Et({map:S,color:w,side:Ze,fog:!0});return t(_),_},x=(S,w)=>{let _=[],l=[],z=[],b=[],k=new $,T=new vf;for(let C of w)C.updateMatrixWorld(!0),C.traverse(L=>{if(!L.isMesh)return;let{position:A,normal:R,color:D}=L.geometry.attributes,O=_.length/3,V=L.material.color;T.getNormalMatrix(L.matrixWorld);for(let U=0;U<A.count;U++)_.push(...k.fromBufferAttribute(A,U).applyMatrix4(L.matrixWorld)),l.push(...k.fromBufferAttribute(R,U).applyMatrix3(T).normalize()),z.push(V.r*(D?D.getX(U):1),V.g*(D?D.getY(U):1),V.b*(D?D.getZ(U):1));for(let U of L.geometry.index.array)b.push(O+U);L.geometry.dispose()});let H=new Ie;H.setIndex(b),H.setAttribute("position",new Oe(_,3)),H.setAttribute("normal",new Oe(l,3)),H.setAttribute("color",new Oe(z,3));let W=d(null);W.vertexColors=!0;let B=new _e(H,W);return B.name=S,B},v=new Jo;v.name="fishing_station";async function E(){if(!a.length)return console.warn("station: no turf sampled round the seat"),null;let S=ou((L,A)=>f(Xe.x+L,Xe.z+A),n);v.add(g.seat=km(Xe,S,t,(L,A)=>f(Xe.x+L,Xe.z+A),o));let w=su(g.finish);w.draw((L,A)=>{let R=S.rod.at(L);return A.set(Xe.x+R.f,R.y,Xe.z+R.r)});let _=[[.1,.03],...ru.map(L=>[L,au(L)+.004])].map(([L,A])=>{let R=S.rod.at(L);return r(R.f,R.y-A,R.r)}),l=new kf(new Ie().setFromPoints([..._,...S.line.pts.map(L=>r(L.f,L.y,L.r))]),new zf({color:15920868,transparent:!0,opacity:.8,fog:!0})),z=r(S.line.pts[0].f,S.line.pts[0].y,S.line.pts[0].r),b=new $;l.onBeforeRender=(L,A,R)=>{l.material.opacity=cx(b.setFromMatrixPosition(R.matrixWorld).distanceTo(z))};let k=new _e(tu(12),new Et({color:16777215})),T=S.line.pts[1];k.scale.setScalar(Bc),k.position.copy(r(T.f,T.y-eu*Bc,T.r));let H=w.group.children[0];w.group.remove(H);let W=x("rod_fittings",[w.group,k]);for(let L of[H,W])L.castShadow=!0;H.frustumCulled=!0,v.add(H,W,l),g.resting=[H,W,l];let B=[],C=[];for(let L of a){let A=L.map(R=>fx(R[0]-Xe.x,R[2]-Xe.z));if(!(Math.max(...A)<.01&&!L.some(R=>Math.abs(R[0]-Xe.x)<2.2&&Math.abs(R[2]-Xe.z)<2.1)))for(let R=0;R<3;R++)B.push(L[R][0],L[R][1]+.012,L[R][2]),C.push(A[R])}if(B.length){let L=new Ie;L.setAttribute("position",new Oe(B,3)),L.setAttribute("aWorn",new Oe(C,1)),L.computeVertexNormals();let A=new Et({color:13162854,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2,fog:!0});t(A);let R=A.onBeforeCompile,D=A.customProgramCacheKey.bind(A);A.onBeforeCompile=(V,U)=>{R.call(A,V,U),V.vertexShader=`attribute float aWorn; varying float vWorn, vWornUp; varying vec2 vWornXZ;
`+V.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vWorn = aWorn; vWornXZ = position.xz; vWornUp = position.y;`),V.fragmentShader=`varying float vWorn, vWornUp; varying vec2 vWornXZ;
float wornN(vec2 p){ vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f); float a = fract(sin(dot(i, vec2(127.1, 311.7))) * 43758.5), b = fract(sin(dot(i + vec2(1.0, 0.0), vec2(127.1, 311.7))) * 43758.5), c = fract(sin(dot(i + vec2(0.0, 1.0), vec2(127.1, 311.7))) * 43758.5), d = fract(sin(dot(i + 1.0, vec2(127.1, 311.7))) * 43758.5); return mix(mix(a, b, f.x), mix(c, d, f.x), f.y); }
`+V.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
            float wn = 0.6 * wornN(vWornXZ * 7.0) + 0.4 * wornN(vWornXZ * 19.0);
            vec2 q = vWornXZ - vec2(${Xe.x},${Xe.z});
            float fringe = 1.-smoothstep(1.14,2.04,length(q*vec2(.84,1.08))+.36*(wn-.5));
            float tread = smoothstep(0.,.52,vWorn-.55*(wn-.5));
            diffuseColor.a *= max(.39*fringe,.49*tread);
            diffuseColor.rgb *= mix(vec3(.65,1.,1.16),vec3(1.1,1.04,.84),tread);
            diffuseColor.rgb *= 0.9 + 0.2 * wn;

            float timber = length(vec2(q.x,max(0.,abs(q.y)-.59)));
            vec2 matEdge = max(abs(q-${Bs(it)}) - vec2(${it.halfF},${it.halfR}),0.);
            float contact = max(1.-smoothstep(.08,.37,timber),1.-smoothstep(.16,.36,length(q-${Bs(On.creel)})));
            contact = max(contact,.62*(1.-smoothstep(0.,.096,length(matEdge))));
            diffuseColor.rgb = mix(diffuseColor.rgb,vec3(.121,.211,.052),contact);
            diffuseColor.a = max(diffuseColor.a,.65*contact) * smoothstep(.09,.19,vWornUp);      // (not on the sand, nor out under the water: a green haze had lain there, V785)`)},A.customProgramCacheKey=()=>D()+"|worn";let O=new _e(L,A);O.renderOrder=1,v.add(O)}return g.picnic=_m(Xe,f,S,t),v.add(g.picnic),e.add(v),g.picnic.updateWorldMatrix(!0,!1),g.layout=S,console.info(`station: seat ${S.seat.y.toFixed(2)} m (${(S.seat.y-f(Xe.x,Xe.z)).toFixed(2)} over the turf), log pitched ${(S.log.pitch*57.3).toFixed(1)} deg, net at ${(S.net.up*57.3).toFixed(0)} deg, rod ${(S.rod.pitch*57.3).toFixed(0)} deg, ${a.length} turf triangles`),S}function M(S,w=()=>null){let _=0,l=(b,k)=>{if(!b||b.userData.station)return;b.userData.station=!0;let T=b.onBeforeCompile,H=b.customProgramCacheKey.bind(b);b.onBeforeCompile=(W,B)=>{T.call(b,W,B);for(let[C,L]of k){if(!W.vertexShader.includes(C)){console.warn("station: meadow anchor missing in",b.name||b.type,C);continue}W.vertexShader=W.vertexShader.replace(C,C+L)}W.vertexShader=lx+W.vertexShader,k[0][0]===Am&&W.fragmentShader?.includes("vEntryRest")&&(W.fragmentShader=W.fragmentShader.replace("#include <opaque_fragment>",`
            vec2 bankOffset = vEntryRest - vec2(${Xe.x}, ${Xe.z});
            float bankLight = 1.-smoothstep(1.6,5.6,dot(bankOffset,bankOffset));
            outgoingLight += vec3(.117,.166,.027)*bankLight*(1.-smoothstep(.06,.42,outgoingLight.g));
            #include <opaque_fragment>`))},b.customProgramCacheKey=()=>H()+"|station",b.needsUpdate=!0,_++},z=" if (stationTakesFlower(rootXZ, fract(seed * 3.7)) > 0.5) transformed.xyz = vec3(0.0, -1.0e4, 0.0);";return S.traverse(b=>{if(!b.isMesh)return;let k=b.material?.name||"";if(/blade/i.test(k))for(let T of[b.material,w(b.material)])l(T,[[Am,`
#ifdef HAS_PHASE
 transformed *= stationTread(_root3.xz, fract(_phase * 13.7));
#else
 transformed *= stationTread(_root3.xz, 0.5);
#endif
`],[ux," if (stationTakes(_root, fract(r1 * 7.31)) > 0.5) transformed.xyz = vec3(0.0, -1.0e4, 0.0);"]]);/petal/i.test(k)&&(l(b.material,[[Tm,z]]),l(b.customDepthMaterial,[[Tm,z]]))}),_}let g={finish:{material:S=>new Et({...S,fog:!0}),light:t},sampleGround:i,build:E,clearMeadow:M,ground:f,turfAt:m,group:v,layout:null,resting:[],SEAT:Xe,footprint:{...Xe,rug:it,creel:On.creel}};return g}var Lm=`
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
`;var{sin:Bm,cos:_l,tan:dx,abs:mx,min:v0,max:px}=Math,yt=(e,t,n)=>new $(e,t,n),$a=.3176,x0=[[.0149,.0735],[.1634,.0662],[.3711,.1197]].map(([e,t])=>({y:-.1575,z:e,w:t,t:.0605,l:1.0776})),Hm=[{y:.673,z:-.39,w:.1425,t:.04},{y:.362,z:-.289,w:.1375,t:.039},{y:.106,z:-.208,w:.098,t:.0375}].map((e,t)=>({...e,l:1.063-.004*t})),Xn={x:.8797,w:.065,t:.0665,z0:-.237,y:[-.296,.8125]},_r={x:.858,w:.051,y:-.2602,t:.0423,z:[-.15,.47]},It={x:.8925,w:.057,t:.0605,top:-.226,foot:-.839,z:[[-.0075,-.373],[.313,.373]],from:-.3},Yn={x:.8945,w:.0355,y:-.6145,t:.0585,z:[-.135,.44]},hx=90,vx=xr;function Cm(e=yt(1,1,1),t=!1,n=()=>It.foot){let{piece:o,bolt:r,mesh:a}=Ma(e,t,hx),s=yt(1,0,0),c=yt(0,_l($a),-Bm($a));x0.forEach((i,m)=>o(1+m,yt(-i.l+.004*m,i.y,i.z),yt(i.l-.003*m,i.y,i.z),yt(0,0,1),i.w,i.t,{r:.014,rows:26,dark:(f,d,x,v)=>{let E=v>.3?m<2:v<-.3?m>0:!1,M=(d+i.t)/(2*i.t);return(E?1-.72*v0(1,M*1.8):1)*(d>0?.72:1)}})),Hm.forEach((i,m)=>o(4+m,yt(-i.l,i.y,i.z),yt(i.l,i.y,i.z),c,i.w,i.t,{r:.014,rows:m?26:46,dark:(f,d,x,v)=>v<-.3&&m<2?.62:v>.3&&m>0?.8:1}));for(let i of[-1,1]){let m=dx($a),f=d=>yt(i*Xn.x,d,Xn.z0-m*1.013*d);o(i>0?7:8,f(Xn.y[0]),f(Xn.y[1]),s,Xn.w,Xn.t,{rows:14,r:.013,dark:(d,x,v,E,M)=>((Xn.y[0]+Xn.y[1])/2+v*_l($a)<-.1?.72:1)*(M<-.3||M>.3?1:.94)}),o(i>0?9:10,yt(i*_r.x,_r.y,_r.z[0]),yt(i*_r.x,_r.y,_r.z[1]),s,_r.w,_r.t,{rows:8,dark:()=>.62}),It.z.forEach(([d,x],v)=>{let E=S=>yt(i*It.x,S,d+x*(It.from-S)),M=()=>{let S=It.foot;for(let w=0;w<4;w++)S=px(It.foot-.6,v0(It.foot,n(i*It.x,d+x*(It.from-S))-.05));return S},y=M(),g=E(It.top).distanceTo(E(y))/2;o(11+v*2+(i>0?0:1),E(It.top),E(y),s,It.w,It.t,{rows:8,r:.013,dark:(S,w,_)=>.66+.34*v0(1,(_+g)/.1)})}),o(i>0?15:16,yt(i*Yn.x,Yn.y,Yn.z[0]),yt(i*Yn.x,Yn.y,Yn.z[1]),s,Yn.w,Yn.t,{rows:7,r:.01,caps:[0,0],dark:(d,x,v)=>.7+.3*v0(1,(.2875-mx(v)-.055)/.05)})}let u=0,p=yt(0,Bm($a),_l($a));for(let i of[-1,1]){for(let[m,f]of[[0,[0]],[1,[0]],[2,[-.048,.046]]])for(let d of f)r(yt(i*(.872+.006*vx(u)),x0[m].y+x0[m].t-4e-4,x0[m].z+d),yt(0,1,0),u++);Hm.forEach((m,f)=>{for(let d of f<2?[-.055,.055]:[0])r(yt(i*Xn.x,m.y,m.z).addScaledVector(c,d).addScaledVector(p,m.t-4e-4),p,u++)});for(let m of[-.288])for(let[f,d]of It.z)r(yt(i*(It.x+It.w-4e-4),m,f+d*(It.from-m)),yt(i,0,0),u++);for(let m of[-.119,.426])r(yt(i*(It.x+It.w-4e-4),Yn.y,m),yt(i,0,0),u++)}let h=a();return h.computeBoundingSphere(),h.boundingBox=new tt(yt(-1.081,-.841,-.567),yt(1.08,.839,.564)).applyMatrix4(new ze().makeScale(1/e.x,1/e.y,1/e.z)),h}var Dm=Ea+`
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
`;function Wm(e,t,n,o,r){e.onBeforeCompile=a=>{Object.assign(a.uniforms,{uBenchSun:t,uBenchLive:r,uShMatrix:n.matrix,uShMap:n.map,uShSize:n.size,uShOn:n.on,uShLite:n.lite}),a.vertexShader=`uniform mat4 uShMatrix; uniform vec3 uBenchSun; uniform float uBenchLive; attribute vec4 oak, oakHalf; varying vec3 vBenchNormal; varying vec4 vShCoord, vOak, vOakHalf;
`+a.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
      vBenchNormal=inverseTransformDirection(normalize(normalMatrix*normal),viewMatrix);
      vOak=oak; vOakHalf=oakHalf;
      vec3 benchWorld=(modelMatrix*vec4(position,1.)).xyz;

      float skim=1.-clamp(dot(vBenchNormal,normalize(mix(vec3(.840,.242,.485),uBenchSun,uBenchLive))),0.,1.);
      vShCoord=uShMatrix*vec4(benchWorld+vBenchNormal*mix(.015,.055,skim),1.);`),a.fragmentShader=`uniform vec3 uBenchSun; uniform float uBenchLive; varying vec3 vBenchNormal; varying vec4 vOak, vOakHalf;
`+Dm+o+a.fragmentShader.replace("#include <opaque_fragment>",`
      vec3 key=normalize(mix(vec3(.840,.242,.485),uBenchSun,uBenchLive));
      float facing=sceneFacing(vBenchNormal,key);
      shFaces=facing; float visibility=mix(1.,meadowShadow(),uBenchLive);
      float sunlight=facing*visibility;
      vec3 wood=benchOak(vOak,vOakHalf,vBenchNormal,smoothstep(.08,.78,sunlight));

      vec3 around=mix(vec3(.88,.96,.70),vec3(1.38,1.56,1.80),smoothstep(-.6,1.,vBenchNormal.y));
      outgoingLight=wood*mix(.60*around,vec3(1.48),pow(sunlight,1.12))*sceneShadowContrast(sunlight);
      outgoingLight=mix(outgoingLight,vec3(.46,.315,.175)*mix(.50,1.12,max(sunlight,.55*visibility)),.72*benchEdge(vOak,vOakHalf));
      #include <opaque_fragment>`)},e.customProgramCacheKey=()=>"bench-oak-laid"}var{abs:Vr,sin:ja,cos:Pm,pow:Fm,max:Hs}=Math;function Nm(e){let t=0;for(let n=0;n<e.count;n++){if(Vr(e.getY(n))>.002)continue;let o=e.getX(n),r=e.getZ(n),a=Ht.x[o<0?0:1],s=Ht.z[r<0?0:1];Vr(o-a)>.17||Vr(r-s)>.13||(e.setX(n,a+(o<0?.082:-.082)),e.setZ(n,s+(r<0?.082:-.082)),t++)}return t&&(e.needsUpdate=!0),t}function Om(e,t,n){let s=[],c=[],u=[];function p(d,x,v,E,M){let y=d*e*.5,g=x*n*.5,S=Vr(y),w=Vr(g),_=.082,l=Hs(0,S-e*.5+_),z=Hs(0,w-n*.5+_),b=1-_/Hs(_,Math.sqrt(l*l+z*z)),k=Math.exp(-10*(y-.034)*(y-.034)),T=Fm(Hs(0,x),6),H=(V,U)=>Hs(0,1-Vr(y-V)/U),W=T*(.023*H(-.49,.094)+.012*H(-.254,.042)+.027*H(.49,.061)+.009*H(.394,.092)),B=.0029*ja(17*y+7*g)+.002*ja(4*y-22*g+.7),C=Fm(Vr(d),6),L=t*.5-E+B-.007*k-.003*T-W*M,A=.0023*Pm(32*y+3*g)+.003*ja(12*y+7*g),R=y-d*(v+l*b)-d*C*(.006+.008*Pm(14*g)+.002*ja(19*g+L*74)),D=g-x*(v+z*b)-T*(.006+.01*k+A+W*M*.69);s.push(R,L,D);let O=(.94+.027*ja(16*y+3*x)+.034*ja(3*y-8*g)+k*.106)*(1-.27*W/.024)*(1+.092*M);return c.push(.52*O,.437*O,.32*O),s.length/3-1}for(let d=0;d<=16;d++)for(let x=0;x<=36;x++){let v=p(2*x/36-1,2*d/16-1,.034,0,0);!x||!d||(x===1&&d===1||x===36&&d===16?u.push(v-37-1,v-1,v,v-37-1,v,v-37):u.push(v-37-1,v-1,v-37,v-37,v-1,v))}let h=[];for(let d=0;d<36;d++)h.push(d);for(let d=0;d<16;d++)h.push(d*37+36);for(let d=36;d>0;d--)h.push(592+d);for(let d=16;d>0;d--)h.push(d*37);let i=h;for(let[d,x,v]of[[.012,.004,.42],[.003,.013,.94],[0,.029,.81],[-.003,.071,.17],[-.014,.153,0],[-.014,t,0]]){let E=h.map(M=>p(2*(M%37)/36-1,2*Math.floor(M/37)/16-1,d,x,v));for(let M=0;M<E.length;M++){let y=(M+1)%E.length;u.push(i[M],i[y],E[M],i[y],E[y],E[M])}i=E}let m=p(0,0,0,t,0);for(let d=0;d<i.length;d++)u.push(i[d],i[(d+1)%i.length],m);let f=new Ie;return f.setAttribute("position",new Oe(s,3)),f.setAttribute("color",new Oe(c,3)),f.setIndex(u),f.computeVertexNormals(),f}function Im(e){let t=e.onBeforeCompile,n=e.customProgramCacheKey.bind(e);e.map=null,e.vertexColors=!0,e.color.set(16777215),e.onBeforeCompile=o=>{t(o),o.uniforms.uGardenBrush=en(),o.vertexShader=`varying vec3 vStone;
`+o.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vStone=position;`),o.uniforms.uWoodTile=Yt,o.fragmentShader=Ao+`varying vec3 vStone;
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
      `)},e.customProgramCacheKey=()=>n()+"-limestone"}var qm=`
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
}`;var xx=`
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
}`,gx=`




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
}`;function g0(e,t,n,o,r,a=null,s=!1){e.onBeforeCompile=c=>{Object.assign(c.uniforms,{uGardenSun:t,uGardenLive:r,uShMatrix:n.matrix,uShMap:n.map,uShSize:n.size,uShOn:n.on,uShLite:n.lite}),s&&(c.uniforms.uTimber=Pi(),c.vertexShader=`varying vec3 vPlank;
`+c.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vPlank=position;`),c.fragmentShader=`uniform mat4 modelMatrix;
`+Sa+Fi+qm+gx+xx+`varying vec3 vPlank;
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
        }`)),s&&(c.uniforms.uGardenBrush=en()),a&&(c.uniforms.uSillFlowerDetail={value:a},c.vertexShader=`varying vec2 vSillUv; varying float vSillHeight;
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
      #include <opaque_fragment>`)},e.customProgramCacheKey=()=>"garden-paint-v647-"+!!a+"-"+s}var{cos:yx,sin:y0,PI:wx}=Math,bx=1.09;function Gm(){let e=ya({lod:!0}),t=[],n=new $e,o=new $e,r=Ke(0,0,0),a=(m,f,d)=>n.set(m).lerp(o.set(f),d),s=[{vertex:0,near:0,far:0}],c=0,u=0;function p(m,f,d=1,x=0,v=0,E=0,M=0){let y=e.point(r.set(m.x+c,m.y-u,m.z),f,d);return t.push(Math.round(127*x),Math.round(127*v),E,Math.round(125*y0(M*19.3))),y}e.grid(3,24,(m,f)=>{p(Ke(3.71+1.91*m,bx+.007*y0(wx*f)+.0035*y0(41*m+4*f)+.003*yx(29*f+23*m),-8.178+.332*f),a(4140828,5915949,Math.min(1,f*1.55)),.62+.17*y0(31*m+6*f),2*m-1,f,-85,0)},[3,3]);for(let[m,f]of[[Hc,0],[5.838,.043]])s.push(e.mark()),c=m-Hc,u=f,iu(e,p,a);let h=e.finish("The boxes under the windows");return h.geometry.setAttribute("floret",new gf(new Int8Array(t),4,!0)),Sx(h,s,e.mark()),h}function Sx(e,t,n){let o=e.geometry,r=o.attributes.position,a=Ke(0,0,0),s=Ke(0,0,0),{near:c,far:u}=e.userData.lod,p=new ze,h=new eo;for(let d=0;d<t.length;d++){let x=t[d],v=(t[d+1]??n).vertex;x.box=new tt;for(let E=x.vertex;E<v;E++)x.box.expandByPoint(a.fromBufferAttribute(r,E));x.box.expandByScalar(.1),x.wide=x.box.clone().expandByScalar(.15)}let i=!1,m=!1,f=null;e.onBeforeRender=(d,x,v)=>{if(o.drawRange.start||o.drawRange.count!==1/0||v.isArrayCamera||o.index!==c&&o.index!==u)return;s.setFromMatrixPosition(v.matrixWorld);let E=o.index===c?"near":"far";E==="near"&&t.every(_=>_.box.getCenter(a).applyMatrix4(e.matrixWorld).distanceToSquared(s)>36)&&(E="far",o.setIndex(u),m=!0),p.multiplyMatrices(v.projectionMatrix,v.matrixWorldInverse).multiply(e.matrixWorld),h.setFromProjectionMatrix(p);let M=0,y=t.length;f||=Ni(new ze);let g=!e.userData.seenThrough?.()&&f.from(a.copy(s).applyMatrix4(p.copy(e.matrixWorld).invert())),S=_=>!h.intersectsBox(_.box)||g&&f.self.hides(_.wide);for(;M<y&&S(t[M]);)M++;for(;y>M+1&&S(t[y-1]);)y--;if(!M&&y===t.length)return;let w=(t[M]??n)[E];o.setDrawRange(w,(t[y]??n)[E]-w),i=!0},e.onAfterRender=()=>{m&&o.setIndex(c),i&&o.setDrawRange(0,1/0),m=i=!1}}function Um(e){let t=e.onBeforeCompile,n=e.customProgramCacheKey.bind(e);e.onBeforeCompile=o=>{t(o),o.uniforms.uGardenBrush=en(),o.uniforms.uWoodTile=Yt,o.vertexShader=`attribute vec4 floret; varying vec4 vFloret;
`+o.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vFloret=floret;`),o.fragmentShader=Hi+Ao+`varying vec4 vFloret;
`+o.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>

    diffuseColor.rgb=clamp(diffuseColor.rgb,0.,1.5);
    if(vFloret.z<-.1){
      if(vFloret.z>-.5){
        diffuseColor.rgb=woodPaint(diffuseColor.rgb,vFloret.xy,vFloret.w,0.,max(length(dFdx(vFloret.xy)),length(dFdy(vFloret.xy))));
      }else{
        vec4 wash=texture2D(uGardenBrush,vFloret.xy*vec2(2.056,1.29));
        diffuseColor.rgb*=.58+.91*wash.r+.51*wash.g+.41*wash.b;
      }
    }`)},e.customProgramCacheKey=()=>n()+"-window-box"}var Vm=To.has("house");function $m(e,t,n,o,r,a,s=!1){let c=u=>new t.Color(...u.map(p=>p/255)).convertSRGBToLinear();e.onBeforeCompile=u=>{Object.assign(u.uniforms,{uTrowelTile:ys.tile,uTrowelOn:ys.on,uChimneySun:n,uChimneyLive:a,uChimneyLit:{value:c(s?[103,106,98]:Vm?[152,120,92]:[169,155,128])},uChimneyShade:{value:c(s?[43,47,43]:Vm?[54,41,26]:[49,54,45])},uChimneyMedian:{value:c(s?[147,151,149]:[197,177,151])},uShMatrix:o.matrix,uShMap:o.map,uShSize:o.size,uShOn:o.on,uShLite:o.lite}),u.vertexShader=`uniform mat4 uShMatrix; varying vec4 vShCoord; varying vec3 vChimneyNormal; varying vec3 vChimneyLocal;
`+u.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
   vec3 world=(modelMatrix*vec4(position,1.)).xyz;
   vChimneyLocal=position;
   vChimneyNormal=inverseTransformDirection(normalize(normalMatrix*normal),viewMatrix);
   vShCoord=uShMatrix*vec4(world+vChimneyNormal*.055,1.);`),u.fragmentShader=`uniform vec3 uChimneySun,uChimneyLit,uChimneyShade,uChimneyMedian; uniform float uChimneyLive; varying vec3 vChimneyNormal; varying vec3 vChimneyLocal;
`+wr+(s?"":lu)+r+u.fragmentShader.replace("#include <opaque_fragment>",`
   vec3 n=normalize(vChimneyNormal);
   vec3 key=normalize(mix(vec3(.840,.242,.485),uChimneySun,uChimneyLive));
   float facing=smoothstep(-.025,.72,dot(n,key));
   shFaces=facing; float visibility=mix(1.,meadowShadow(),uChimneyLive);
   vec3 pigment=mix(vec3(1.),clamp(diffuseColor.rgb/uChimneyMedian,vec3(.48),vec3(1.48)),${s?".94":".22"});
   outgoingLight=mix(mix(uChimneyShade,uChimneyLit,.09),uChimneyLit,facing*visibility)*pigment*sceneShadowContrast(facing*visibility);

   outgoingLight*=mix(vec3(1.),vec3(1.75,2.0,2.65)*(.90+.16*n.y),smoothstep(.25,.8,dot(n.xz,vec2(-.765,-.644)))*(1.-facing*visibility)*uChimneyLive);
   ${s?"":Md+`
   outgoingLight*=stackLime(vChimneyLocal,n,key,facing*visibility,1./gl_FragCoord.w);`}
   #include <opaque_fragment>`)},e.customProgramCacheKey=()=>"laid-chimney-"+s}var jm=`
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
`;var w0=4,b0=[128,64],Mx=.68,{min:Cs,max:zl}=Math;function Ex(){let[e,t]=b0,n=e*w0,o=new Uint8Array(n*t*2),r=977,a=()=>(r=Math.imul(r,1664525)+1013904223>>>0)/4294967296;for(let s=0;s<w0;s++){let c=new Float32Array(e*t),u=new Float32Array(e*t),p=26,h=Array.from({length:p},(i,m)=>{let f=(m+.5)/p-.5;return{order:a(),x:.5+.54*f+.05*(a()-.5),h:(1-1.5*f*f)*(.48+.47*a()),lean:.32*f+.14*(a()-.5),w:.01+.007*a(),g:a()}}).sort((i,m)=>i.order-m.order);for(let i of h)for(let m=0;m<t;m++){let f=(m+.5)/t,d=f/i.h;if(d>=1)break;let x=(i.x+i.lean*d*d)*e,v=i.w*e*(1-d**2.2)*(.7+.3*Cs(1,d*4)),E=Cs(1,zl(0,(.06+.84*d)*(.72+.5*i.g)*(.35+.65*i.h/.9)));for(let M=zl(0,Math.floor(x-v-1));M<=Cs(e-1,Math.ceil(x+v+1));M++){let y=Cs(1,zl(0,v+.5-Math.abs(M+.5-x)))*Cs(1,.15+5*d),g=m*e+M;c[g]=c[g]*(1-y)+E*y,u[g]+=(1-u[g])*y}}for(let i=0;i<t;i++)for(let m=0;m<e;m++){let f=(i*n+s*e+m)*2;o[f]=Math.round(255*c[i*e+m]),o[f+1]=Math.round(255*u[i*e+m])}}return o}var kl=null;function Ym(){if(kl)return kl;let e=new mr(Ex(),b0[0]*w0,b0[1],hf,_i);return e.wrapS=e.wrapT=Mi,e.magFilter=vn,e.minFilter=Ei,e.generateMipmaps=!0,e.needsUpdate=!0,e.name="sward",kl={value:e}}var Tl=.37,Km=.145,Xm=.56,Al=2,Zm=`
uniform sampler2D uSward;
vec2 swardBend(vec2 a){ return .36*abs(fract(a.yx*vec2(.71,.83)+vec2(.2,.7))-.5); }

vec3 sward(vec2 p,vec3 n,vec3 eye,float crest){
  vec2 dx=dFdx(p),dy=dFdy(p); float px=length(abs(dx)+abs(dy)),come=smoothstep(.005,.016,px)*(1.-smoothstep(.24,.62,px));
  if(come<.01)return vec3(1.);
  float far=max(length(eye.xz),.01); vec2 to=eye.xz/far, side=vec2(-to.y,to.x);
  float rate=max(eye.y/far+dot(n.xz,to)/max(n.y,.3),.035), reach=min(${Km.toFixed(3)}/rate,${(Tl*Al).toFixed(3)});

  vec2 q=mat2(.891,.454,-.454,.891)*p, tq=mat2(.891,.454,-.454,.891)*to, sq=vec2(-tq.y,tq.x);
  float lod=max(0.,log2(length(vec2(dot(dx,side),dot(dy,side)))*${(b0[0]/Xm).toFixed(1)})+.2), lit=0.,left=1.,sway=2.4*crest,over=smoothstep(.10,.32,rate),tone=.28-.24*over;
  for(int k=${Al-1};k>=0;k--){
    vec2 a=q+tq*((float(k)+.5)*${(1/Al).toFixed(4)}*reach),c=floor((a+swardBend(a))*${(1/Tl).toFixed(5)});
    vec3 h=fract(sin(dot(c,vec2(12.71,31.17)))*vec3(43758.55,22578.15,19642.35));
    vec2 v=(c+.5+(h.xy-.5)*.80)*${Tl.toFixed(3)}; v-=swardBend(v)+q; float up=dot(v,tq)*rate, size=.70+.55*h.z, y=up/(${Km.toFixed(3)}*size), x=(dot(v,sq)+.020*y*y*sway)/(${Xm.toFixed(3)}*size);
    if(up<=0.||y>=1.||abs(x)>=.5)continue;
    vec2 s=textureLod(uSward,vec2((floor(h.x*3.99)+.5+(h.y>.5?x:-x)*.97)*${(1/w0).toFixed(4)},y),min(lod,5.)).rg*smoothstep(1.,.8,y);
    lit+=left*(s.y*.54+.80*s.x)*(1.+tone*(h.y-.5)); left*=1.-s.y; if(left<.03)break;
  }
  float v=mix((lit+left*.54)*${(1/Mx).toFixed(4)},1.,.66*over);
  return mix(vec3(1.),v*mix(vec3(.93,1.,1.12),vec3(1.05,1.01,.92),smoothstep(.72,1.35,v))*(1.+crest*vec3(.40,.34,.19)),come);
}
`,Qm=`
uniform vec3 uGustDir; uniform float uWindMean; varying float vCrest;
float meadowCrest(vec2 at){
  float along=dot(at,uGustDir.xy),over=dot(at,vec2(-uGustDir.y,uGustDir.x)),run=along-uGustDir.z;
  float crest=.5+.5*sin(.400*run+1.35*sin(.19*over+.6*sin(.05*run))+.8*sin(.083*over-.021*uGustDir.z+1.7));
  return crest*crest*(1.5-.5*crest)*smoothstep(.3,1.2,uWindMean);
}
`;var Lo={half:55,near:200,far:700},Jm={tan:.012,max:.5},S0=e=>e.toFixed(4),Ds="vec2 shadeWander(vec2 p){return .30*vec2(sin(p.x*1.7+1.9*sin(p.y*.83)),sin(p.y*1.9+1.7*sin(p.x*.71+2.)));}",t2=`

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
 float shK=4096./uShSize.x,texM=${S0(2*Lo.half)}/uShSize.x,rFar=${S0(Jm.max)}/texM;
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


  float w=mix(dmin,dz/n,.25)*${S0(Lo.far-Lo.near)}*${S0(Jm.tan)}/texM;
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
`,vo=gr+Hi+`
uniform sampler2D uShMap;
uniform vec2 uShSize;
uniform float uShOn;
uniform float uShLite;
varying vec4 vShCoord;
${t2}vec3 sceneShadeTint(float lit){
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
`,_x=`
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
`,zx=`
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
`,e2="vec3(.97815,0.,.20791)",Ws=`
#ifdef SHADE_AT_POINTS
${gr}
uniform sampler2D uShMap; uniform vec2 uShSize; uniform float uShOn, uShLite; varying float vShade;
${t2}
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
`;function Bo(e,t,n,o,{wind:r=!1,turf:a=!1,glass:s=!1,roof:c=!1,bark:u=!1,soft:p=!1,stiff:h=!1,skim:i=!1,trim:m=!1,returns:f=!1,leafy:d=!1,low:x=!1,houseCentre:v=null,bank:E=null,ground:M=null,sward:y=!1,breeze:g=null}={}){let S=!!e.userData.glints,w=e.onBeforeCompile,_=e.customProgramCacheKey.bind(e);e.onBeforeCompile=l=>{w(l),(a||u||m)&&(l.uniforms.uGardenBrush=en()),c&&(l.uniforms.uLimeTile=ba.lime),l.vertexShader=l.vertexShader.replace("#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )","#if 1"),Object.assign(l.uniforms,{uSceneSun:t,uSceneLive:o,uShMatrix:n.matrix,uShMap:n.map,uShSize:n.size,uShOn:n.on,uShLite:n.lite}),m&&(l.uniforms.uHouseCentre={value:v},l.uniforms.uTimber=Pi()),a&&M&&Object.assign(l.uniforms,M.uniforms),y&&=!!(a&&M&&E&&g),y&&(l.uniforms.uSward=Ym(),l.uniforms.uGustDir=g.gust,l.uniforms.uWindMean=g.spd),a&&M&&E&&Object.assign(l.uniforms,{uSea:E.level,uBankTime:E.time});let z=i&&E;z&&Object.assign(l.uniforms,{uSkimSea:E.level,uSkimTime:E.time});let b=a&&M&&!r;l.vertexShader=(y?Qm:"")+(b?`uniform vec4 uHomeFrame; uniform vec2 uHomeHalf, uTreeFoot;
`+Ds+`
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
`+l.vertexShader),u&&(l.vertexShader=`varying vec3 vWoodRest;
`+l.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
#ifndef WOOD_REST
#define WOOD_REST position
#endif
 vWoodRest=WOOD_REST;`),l.fragmentShader=`varying vec3 vWoodRest;
`+_x+zx+kd+l.fragmentShader,l.uniforms.uBarkTile=gs.tile,l.uniforms.uBarkOn=gs.on);let k=a&&M?`uniform mat4 uShMatrix;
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
`:"",H=`
   vec3 sceneKey=normalize(mix(vec3(.840,.242,.485),uSceneSun,uSceneLive));
   ${u?`{ vec3 skin=normalize(vSceneNormal),look=normalize(vSceneWorld-cameraPosition); if(dot(skin,look)>0.)skin=-skin;
     shFaces=max(sceneFacing(vSceneNormal,sceneKey),smoothstep(-.42,.12,dot(skin,sceneKey))*max(0.,dot(look,sceneKey))); }`:""}
   ${a||u||d||S?"":`shFaces=${c?"max(sceneFacing(vSlopeNormal,sceneKey),sceneFacing(vSceneNormal,sceneKey))":"sceneFacing(vSceneNormal,sceneKey)"};`}
   ${c?"shNear=1.;":""}
   float sceneVisibility=mix(1.,${a&&M?"apronShadow(vSceneGround)":i?"timberShadow()":u||h?"meadowShadowFast()":"meadowShadow()"},uSceneLive);
   ${a?"outgoingLight=sceneMeadowPigment(outgoingLight,vSceneGround);":""}
   ${y?"outgoingLight*=sward(vSceneGround,normalize(vSceneNormal),cameraPosition-vSceneWorld,vCrest);":""}
   ${a&&M?"earthSun=mix(1.,sceneVisibility,uSceneLive);outgoingLight=gardenContact(groundDirt(turfDepth(groundPaint(outgoingLight,vSceneGround),vSceneGround,dot(footTraffic(vSceneGround),vec2(.69,.31)),length(fwidth(vSceneGround))),vSceneGround,length(fwidth(vSceneGround))),vSceneGround);":""}
   ${a&&M&&E?"outgoingLight=paintBank(outgoingLight,vSceneWorld,length(fwidth(vSceneGround)));":""}
   ${u?`{ float f=sceneFacing(vSceneNormal,sceneKey)*sceneVisibility;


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
      outgoingLight+=rim*(.30+1.2*splitBark.g)*vec3(.74,.37,.10); }`:p?`{ float f=sceneFacing(vSceneNormal,sceneKey)*sceneVisibility;
      outgoingLight *= mix(1.,(.80+.28*f)*mix(.86,1.,smoothstep(0.,.85,f)),uSceneLive);

      vec3 look=vSceneWorld-cameraPosition, toEye=vSceneNormal/max(length(vSceneNormal),1e-4);
      if(dot(toEye,look)>0.)toEye=-toEye;

      float dyed=vCloth.w<2.5||vCloth.w>5.5&&vCloth.w<6.5?1.:0., turn=dot(toEye,${e2})*sign(dot(sceneKey,${e2}))*step(1.5,vCloth.w);
      outgoingLight*=mix(vec3(1.),vec3(1.)+turn*mix(vec3(.11,.10,.08),vec3(.20,.27,.30),dyed),uSceneLive);
      float through=smoothstep(.02,.62,-dot(toEye,sceneKey))*step(1.5,vCloth.w)*(1.-.42*(1.-smoothstep(.017,.026,vCloth.z)));
      outgoingLight*=mix(vec3(1.),mix(vec3(1.),vec3(2.05,1.90,1.62),through),uSceneLive); }`:d?`{
      float up=sceneFacing(vSceneNormal,sceneKey);${x?" up=mix(sceneFacing(vec3(0.,1.,0.),sceneKey),up,mix(.25,1.,sceneVisibility));":""}
      vec3 sunlit=sceneSurfaceLight(up,1.)*sceneShadeTint(up);
      vec3 sunk=sceneTurfLight(sceneVisibility)*sceneTurfTint(sceneVisibility)/(sceneTurfLight(1.)*sceneTurfTint(1.));

      float against=max(0.,dot(normalize(vSceneWorld-cameraPosition),sceneKey));
      float through=against*against*against*sceneVisibility;
      outgoingLight*=mix(vec3(1.),sunlit*mix(vec3(1.),sunk,.86)*(1.+through*vec3(.46,.42,.22))${x?"*mix(vec3(1.08,.99,.93),vec3(1.),sceneVisibility)":""},uSceneLive); }`:`outgoingLight *= mix(1.,${a?"sceneTurfLight(sceneVisibility)":"sceneSurfaceLight(sceneFacing(vSceneNormal,sceneKey),sceneVisibility)"},uSceneLive);
      outgoingLight *= mix(vec3(1.),${a?"sceneTurfTint(sceneVisibility)":"sceneShadeTint(sceneFacing(vSceneNormal,sceneKey)*sceneVisibility)"},uSceneLive);
      ${a&&M?"outgoingLight*=mix(vec3(1.),vec3(1.24,.965,.78),earthLaid*(1.-earthSun));      // (V781: earth in shade goes umber; by the grass's own cool tint it was wet cement)":""}`}
   ${f?"{ vec3 en_=normalize(vSceneNormal); float along_=dot(vSceneWorld.xz-vec2(0.,-1.),vec2(.644,-.765)), end_=max(smoothstep(.6,.8,abs(dot(en_,vec3(.644,0.,-.765)))),.75*smoothstep(.5,.9,-en_.y)*smoothstep(6.30,6.44,abs(along_-1.466))); outgoingLight*=mix(vec3(1.),vec3(.45,.42,.45),end_*(1.-smoothstep(.05,.45,sceneFacing(vSceneNormal,sceneKey)*sceneVisibility))*uSceneLive); }":""}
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
    ${To.has("house")?bd:""}

    ${Sd}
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
`:"")+"uniform vec3 uSceneSun; uniform float uSceneLive; varying vec2 vSceneGround; varying vec3 vSceneNormal; varying vec3 vSceneWorld;"+(m?Fi+" uniform vec3 uHouseCentre;":"")+(c?" varying vec3 vRoofLocal, vSlopeNormal;"+Ii+wr+Ci+Ff:"")+`
`+vo+(a&&M?In:"")+(a&&M&&E?Qf:"")+(y?Zm:"")+(z?jm:"")+k+T+l.fragmentShader.replace(W,H+W)},e.customProgramCacheKey=()=>_()+"-scene-light-v713b-"+(c?"hw-":"")+(h?"stiff-":"")+(i?"skim-":"")+(d?"leafy-":"")+(x?"low-":"")+(S?"glints-":"")+(y?"sward-":"")+(f?"returns-":"")+[r,a,s,c,u,p,m,!!M,!!(a&&M&&E)].join("-"),e.needsUpdate=!0}function o2(e,t=""){return/home|tree|bench|clothes/.test(e)||/^WEB_HM_(home|bench|clothes|shore)_/.test(t)||/^WEB_Illustrated(Bark|Leaf)/.test(t)||/^WEB_petal_/.test(t)}var M0=`float sceneTurfHill(vec2 q){ return .5+.5*sin(2.3*q.x+1.7*sin(1.1*q.y+.6*q.x))*sin(2.6*q.y-1.4*sin(.9*q.x-.7*q.y)); }
`,n2=vo.slice(vo.indexOf("vec3 sceneTurfTint("),vo.indexOf("float sceneFacing("));function r2(e,t,n,o,r){let a=[],s=[],c=[],u=[],p=[-1,1],h=2477,i=()=>(h=Math.imul(h,1664525)+1013904223>>>0)/4294967296;function m(f,d){let x=Kf(f,d),v=yu(f,d);if(x>.46||i()+.92*x>1.13*v-.28||_a(f,d,n,o)<.63)return;let E=e(f-.18,d)-e(f+.18,d),M=e(f,d-.18)-e(f,d+.18),y=Math.atan2(M,E),g=y+.8*(i()-.5),S=Math.cos(y),w=Math.sin(y),_=.62+.25*v+.36*i(),l=new $e(6260064),z=new $e(13752944).lerp(new $e(10009956),i());for(let b=0;b<4;b++){let k=g+(b-1.5)*.69+.46*(i()-.5),T=Math.cos(k),H=Math.sin(k),W=(i()-.5)*.11,B=.34+.16*i(),C=f-S*B-w*W,L=d-w*B+S*W,A=e(C,L),R=A-.017;if(!(A>.062))continue;let D=_*(.094+.097*i()),O=_*(.154+.184*i()),V=_*(.0042+.0034*i()),U=(.95+.2*i())*D,Z=Math.min(.57,Math.sqrt(2.2*U)),X=z.clone().multiplyScalar(.85+.32*i()),Y=l.clone().lerp(X,.26),re=l.clone().lerp(X,.61),ae=a.length/3,ne=b%2?.6:-.6,Q=(ee,se,te,oe,G)=>{let I=te+ne*ee*(1-G)*.28;a.push(C+T*ee-H*I,R+se+ne*te,L+H*ee+T*I);let P=te<0?.89:1.06;s.push(oe.r*P,oe.g*P,oe.b),c.push(C,R,L,G*Z)};for(let ee of p)Q(0,0,ee*V*.12,l,0);for(let ee of p)Q(.23*O,.41*D,ee*V*.89,Y,.33);for(let ee of p)Q(.56*O,.755*D,ee*V*.53,re,.66);Q(O,U,0,X,1);for(let ee=ae;ee<ae+4;ee+=2)u.push(ee,ee+2,ee+1,ee+1,ee+2,ee+3);u.push(ae+4,ae+6,ae+5)}}if(r){let{N:f,x0:d,z0:x,cw:v,ch:E,h:M}=r,y=.0225;for(let g=0;g<f-1;g++)for(let S=0;S<f-1;S++){let w=S+f*g,_=M[w],l=M[w+1],z=M[w+f],b=d+(S+.5)*v,k=x+(g+.5)*E;_<y!=l<y&&m(b+v*(y-_)/(l-_),k),_<y!=z<y&&m(b,k+E*(y-_)/(z-_))}}return Ps(a,s,c,u,t,"path_grass")}function Ps(e,t,n,o,r,a,s=null){let c=new Ie;c.setAttribute("position",new Oe(e,3)),c.setAttribute("color",new Oe(t,3)),c.setAttribute("baseAndT",new Oe(n,4)),c.setIndex(o);let u=new Float32Array(e.length);for(let i=1;i<u.length;i+=3)u[i]=1;c.setAttribute("normal",new ge(u,3));let p=new Et({side:Ze,vertexColors:!0});p.customProgramCacheKey=()=>s?"verge-near-"+s:"verge",p.onBeforeCompile=i=>{i.fragmentShader&&(i.fragmentShader=i.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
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

    `)};let h=new _e(c,p);return h.name=a,h}var{sin:Zn,cos:$r,PI:i2,hypot:kx,sqrt:Tx}=Math,Rl=2*i2,a2=[9,17],s2=[6,18],Ax=[[0,.16,1,-.08,.24],[0,.27,-1,-.08,.22],[0,.4,1,-.1,.32],[0,.43,1,.02,.2],[0,.6,-1,-.1,.3],[0,.73,1,-.08,.26],[0,.84,-1,-.06,.24],[1,.16,-1,.02,.22],[1,.36,1,.02,.26],[1,.4,1,.04,.16],[1,.62,-1,.02,.24],[1,.8,1,.02,.22]];function Rx([e,t,n,o]){let r=e?hu:pu,a=Math.min(r.length-2,Math.floor(t*(r.length-1))),s=r[a],c=r[a+1],u=kx(c[0]-s[0],c[1]-s[1])||1,p=n*(fu(t*18,e)*.92+.2+o);return[s[0]-(c[1]-s[1])/u*p,s[1]+(c[0]-s[0])/u*p]}var Ll=[[0,0],[.4,.34],[.47,.7],[.25,.98],[0,.84],[-.25,.98],[-.47,.7],[-.4,.34]];function c2(e,t,n=()=>!1,o=!1){let r=764,a=()=>{r=r+1831565813|0;let d=Math.imul(r^r>>>15,1|r);return d=d+Math.imul(d^d>>>7,61|d)^d,((d^d>>>14)>>>0)/4294967296},s=[],c=[],u=[],p=[],h=(d,x,v,E,M,y)=>(s.push(d,x,v),c.push(...E),u.push(...M,y),s.length/3-1),i=0,m=0;for(let d of Ax){let[x,v]=Rx(d),E=d[4],M=Math.round(E*E*(o?520:1050));for(let y=0;y<M;y++){let g=Tx((y+.5)/M),S=y*2.39996+.5*a(),w=1+.22*Zn(3*S+x)+.12*Zn(5*S+v),_=x+E*g*w*$r(S)*1.2,l=v+E*g*w*Zn(S),z=e(_,l);if(z==null||z<.1||n(_,l,.06))continue;let b=g<.8&&a()<.035,k=(b?.12:.02+.058*(1-g*g))*(.8+.4*a()),T=[_,z,l],H=a()*Rl,W=.86+.28*a(),B=a()<.1?1:0,C=.035*$r(H),L=.035*Zn(H),A=_+C,R=z+k,D=l+L,O=h(_-.0022*Zn(H),z-.01,l+.0022*$r(H),[.05,.11,.035],T,0),V=h(_+.0022*Zn(H),z-.01,l-.0022*$r(H),[.05,.11,.035],T,0),U=h(A,R,D,[.17,.3,.09],T,.5);if(p.push(O,V,U),b){m++;let ee=.0125,se=3,te=7,oe=s.length/3;for(let G=0;G<=se;G++)for(let I=0;I<te;I++){let P=G/se*i2*.92,q=I/te*Rl+G*.45,j=ee*Zn(P+.06)*(1+.2*((I+G)%2)),ce=G/se;h(A+j*$r(q),R+ee*(1-$r(P))-.004,D+j*Zn(q),[.52+.28*ce,.42+.32*ce,.36+.26*ce],T,.5)}for(let G=0;G<se;G++)for(let I=0;I<te;I++){let P=oe+G*te+I,q=oe+G*te+(I+1)%te;p.push(P,q,P+te,q,q+te,P+te)}continue}i++;let Z=(.036+.017*a())*(1-.18*g),X=.1+.22*a(),Y=Oi(_,l),re=(ee,se,te)=>[ee*W*(.4+.34*Y),se*W*(.58+.3*Y),te*W*(.95+.1*Y)],ae=re(.145,.265,.06),ne=re(.262+.05*B,.425,.1-.02*B),Q=re(.34,.49,.19);for(let ee=0;ee<3;ee++){let se=H+ee/3*Rl+.12*(a()-.5),te=$r(se),oe=Zn(se),G=(q,j,ce,de)=>h(A+Z*(te*j-oe*q),R+Z*ce,D+Z*(oe*j+te*q),de,T,.5),I=s.length/3,P=G(0,.52,X*.52-.1,Q);for(let[q,j]of Ll)G(q,j,X*j+.22*Math.abs(q)-.16*j*j,j<.05?ae:ne);for(let q=0;q<Ll.length;q++)p.push(P,I+1+q,I+1+(q+1)%Ll.length)}}}let f=Ps(s,c,u,p,t,"path_clover",o?s2:a2);return f.userData.within=(o?s2:a2)[1],f.userData.leaves=i,f.userData.heads=m,f}var zr={x:-7.86,z:-19.78,half:[.622,2.778]};function Lx(e,t){let n=e-zr.x,o=t-zr.z;return Math.hypot(Hl(0,Jn(.849*n+.529*o)-zr.half[0]),Hl(0,Jn(.529*n-.849*o)-zr.half[1]))}function Bx(e,t,n){let o=Lx(e,t),r=Qn(1,Hl(0,(n-.036)/.014));if(o<.01||o>.72||!r)return 0;for(let[a,s]of vu)if((e-a)**2+(t-s)**2<.52**2)return 0;return r*(.8+.2*Qn(1,o/.45))}var{min:Qn,max:Hl,abs:Jn,sin:sn,cos:kn,sqrt:E0,PI:_0}=Math,Hx=.62;function Bl(e,t){return Jn(e-qn.x)<qn.w/2+.2&&t>0||Jn(e-1.466)<1.16&&t<-7?0:t>0&&Qn(Jn(e+1.921),Jn(e-5.838))<.62?.55:1}var Cx=[new $e(9075524),new $e(15519882)],z0=[new $e(2050616),new $e(4160076)],Dx=[new $e(2906680),new $e(7117388)],Wx=[new $e(3959354),new $e(10927458)],jr=(e,t,n)=>{let o=Oi(e,t);return n<.25+.62*(1-o)?n<.55*(1-o)?z0:Dx:Wx},Px=[28,44];function Fs(e,t,n=t){let o=[],r=[],a=[],s=[],c=()=>(e=Math.imul(e,1664525)+1013904223>>>0)/4294967296;function u(h,i,m,f,d,x,v,E,[M,y],g,S=!1){let w=o.length/3,_=-d,l=f,z=.86+.28*c(),b=(H,W)=>{let B=E*H*H,C=v*W*(H<.01?.45:1),L=M.clone().lerp(y,S?Qn(1,H*1.7):H**1.2);o.push(h+f*B+_*C,i+x*H*(1-.13*H*E/x),m+d*B+l*C);let A=z*(W<0?.9:1.05)*(.78+.22*Qn(1,H*2.4));r.push(L.r*A,L.g*A,L.b*A),a.push(h,i,m,H*g)},k=S?t?[[0,1],[.36,1],[.76,.66]]:[[0,1],[.2,.84],[.42,1],[.66,.86],[.86,.46]]:n?[[0,1],[.4,1],[.74,.6]]:[[0,1],[.22,.92],[.44,1],[.66,.78],[.84,.44]];for(let[H,W]of k)b(H,-W),b(H,W);b(1,0);let T=w+k.length*2-2;for(let H=w;H<T;H+=2)s.push(H,H+2,H+1,H+1,H+2,H+3);s.push(T,T+2,T+1)}return{rand:c,blade:u,sown:(h,i,m=t?Px:null)=>{let f=Ps(o,r,a,s,h,i,m),d=f.geometry.index;return f.userData.lod={near:d,far:new ge(new d.array.constructor(0),1),on:"near"},f}}}function l2(e,t,n,o=!1,r=!1,a=[]){let s=new ze().fromArray(n).invert(),c=new $,u=new $,{rand:p,blade:h,sown:i}=Fs(4127,o,!0),{x:[m,f],z:[d,x]}=Ht,v=(y,g,S,w,_,l,z,b,k=!0)=>{c.set(y,0,g).applyMatrix4(s);let T=e(c.x,c.z),H=T+Cc(c.x,T,c.z,n)-.03;u.set(S,0,w).transformDirection(s),h(c.x,H,c.z,u.x,u.z,_,l*(o?1.25:1),_*z,b??jr(c.x,c.z,p()),Qn(.42,E0(_)*.62),k)};for(let[y,g,S,w,_,l,z]of[[m,x,1,0,0,1,f-m],[m,d,1,0,0,-1,f-m],[m,d,0,1,-1,0,x-d],[f,d,0,1,1,0,x-d]]){let b=(T,H)=>[y+S*T+_*H,g+w*T+l*H],k=T=>.5+.3*sn(T*2.3+y*3+g)+.2*sn(T*5.9+g*2);for(let T=-.04;T<z+.04;T+=(o?.05:.03)*(.5+p())){let[H,W]=b(T,.005+.1*p()),B=Bl(H,W),C=(p()-.5)*2.5,L=k(T);B&&v(H,W,_*kn(C)+S*sn(C),l*kn(C)+w*sn(C),.07+.115*L*L*(.4+p())+.035*p(),.01+.008*p(),.45+.6*p(),p()<.72?z0:null)}for(let T=.3*p();T<z;T+=.3+1.05*p()*p()+.25*p()){let[H,W]=b(T,.03+.1*p()),B=Bl(H,W),C=p()*p(),L=3+Math.round(5*C+1.5*p()),A=(.18+.24*C)*(.55+.45*B),R=p()<.12,D=(p()-.5)*.9;if(B)for(let O=0;O<L;O++){let V=(O+.5)/L-.5,U=D+V*_0*.8+(p()-.5)*.3,Z=R&&O===1,X=A*(1-.9*V*V)*(.78+.4*p())*(Z?1.3:1),Y=.1*V*(1+C);v(H+S*Y,W+w*Y,_*kn(U)+S*sn(U),l*kn(U)+w*sn(U),X,Z?.0032:.0085+.0065*p(),Z?.22:.42+.8*Jn(V)+.25*p(),Z?Cx:null,!Z)}}for(let T=0,H=Math.round(z*(o?9:14));T<H;T++){let W=-.5+(z+1)*p(),B=.12+Hx*p(),[C,L]=b(W,B),A=2*_0*p(),R=p();!Bl(C,L)||l>0&&Jn(C-qn.x)<qn.w/2+.4+.5*B||l<0&&Jn(C-1.466)<1.3||v(C,L,kn(A),sn(A),(.13+.15*R)*(.7+.55*B),.0075+.006*R,.4+.6*p(),null)}}let E=5167,M=()=>(E=Math.imul(E,1664525)+1013904223>>>0)/4294967296;if(o)for(let y=0;y<110;y++){let g=y%2?1:-1,S=y%10<2,w=S?.78+.46*M():.955+.36*M(),_=1.466+g*w,l=d-.012-(S?.045:.72)*M(),z=M()*(S?.3:1.1),b=M();c.set(_,0,l).applyMatrix4(s);let k=e(c.x,c.z),T=k+Cc(c.x,k,c.z,n)-.03,H=.1+.1*b;u.set(g*kn(z),0,-Math.abs(sn(z))).transformDirection(s),h(c.x,T,c.z,u.x,u.z,H,(.0065+.005*b)*1.45,H*(.35+.55*M()),jr(c.x,c.z,M()),Qn(.42,E0(H)*.62),!0)}if(r)for(let y=0,g=o?1700:2500;y<g;y++){let S=(2*p()-1)*(zr.half[0]+.8),w=(2*p()-1)*(zr.half[1]+.8),_=zr.x+.849*S+.529*w,l=zr.z+.529*S-.849*w,z=2*_0*p(),b=p(),k=p(),T=p(),H=e(_,l),W=Bx(_,l,H);if(!W)continue;let B=W*(.1+.13*k);h(_,H-.012,l,kn(z),sn(z),B,(.0058+.005*k)*(o?1.3:1),B*(.4+.6*T),jr(_,l,b),Qn(.42,E0(B)*.62),!0)}for(let[y,,g]of a)for(let S=0,w=o?20:28;S<w;S++){let _=2*_0*(S+p())/w,l=.08+.115*p()*p(),z=y+l*kn(_),b=g+l*sn(_),k=(.07+.12*p())*(1.1-1.6*(l-.08))*(.88+.24*kn(_-3.6)),T=p();h(z,e(z,b)-.03,b,kn(_+.5*(p()-.5)),sn(_+.5*(p()-.5)),k,(.0062+.0056*p())*(o?1.25:1),k*(.36+.6*p()),jr(z,b,T),Qn(.42,E0(k)*.62),!0)}return i(t,"wall_grass")}var{hypot:Ns,min:Kr,max:Os,sqrt:Cl}=Math,f2=[.866,.5],Fx=[12,20],Nx=[new $e(8747584),new $e(14206592)];function Ox(e,t,n,o=.045){let r=[],a=new Float32Array(e.length/3).fill(NaN),s=u=>{if(a[u]!==a[u]){let p=e[u*3+1];a[u]=p>Zt[1]+1.2?9:p-(n(e[u*3],e[u*3+2])??p-9)}return a[u]},c=0;for(let u=0;u<t.length;u+=3){let p=[t[u],t[u+1],t[u+2]],h=p.map(s);if(Kr(...h)>.012||Os(...h)<.012)continue;let i=[];for(let S=0;S<3;S++){let w=p[S],_=p[(S+1)%3],l=h[S]-.012,z=h[(S+1)%3]-.012;if(l<0==z<0)continue;let b=l/(l-z);i.push([0,1,2].map(k=>e[w*3+k]+b*(e[_*3+k]-e[w*3+k])))}if(i.length<2)continue;let[m,f,d]=p.map(S=>[e[S*3],e[S*3+1],e[S*3+2]]),x=f.map((S,w)=>S-m[w]),v=d.map((S,w)=>S-m[w]),E=x[1]*v[2]-x[2]*v[1],M=x[0]*v[1]-x[1]*v[0],y=Ns(E,M);if(y<1e-9)continue;E/=y,M/=y;let g=Ns(i[1][0]-i[0][0],i[1][2]-i[0][2]);for(c+=g;c>=o;c-=o){let S=g?Kr(1,Os(0,1-c/g)):0;r.push([i[0][0]+S*(i[1][0]-i[0][0]),i[0][2]+S*(i[1][2]-i[0][2]),E,M])}}return r}function u2(e,t,n,o=!1){let{rand:r,blade:a,sown:s}=Fs(8271,o),c=Ox(e.geometry.attributes.position.array,e.geometry.index.array,t,o?.085:.044);for(let[p,h,i,m]of c){let f=Ns(p-Zt[0],h-Zt[2]),d=Kr(1,Os(0,(f-.75)/.8)),x=i*f2[0]+m*f2[1],v=1+(r()<.45+.55*d?1:0)+(r()<.55*d?1:0);if(!(r()<.26*(1-d)))for(let E=0;E<v;E++){let M=.004+.05*r()*r(),y=.05*(r()-.5),g=p+i*M-m*y,S=h+m*M+i*y,w=t(g,S);if(w==null)continue;let _=r()<.16+.34*d?-1:1,l=(r()-.5)*1.5,z=Ns(_,l),b=(i*_-m*l)/z,k=(m*_+i*l)/z,T=(.06+.075*r()+.05*d*r())*(_<0?.85:1),H=(.006+.0048*r())*(o?1.3:1);a(g,w-.012,S,b,k,T,H,T*(.4+.55*r()),r()<.015?Nx:x+.5*(r()-.5)>.05?jr(g,S,.62*r()):z0,Kr(.3,Cl(T)*.5),!0)}}for(let p=0,h=o?29:60;p<h;p++){let i=6.2832*r(),m=.62+1.35*Cl(r()),f=Zt[0]+m*Math.cos(i),d=Zt[2]+m*Math.sin(i),x=3+(r()*3|0),v=6.2832*r(),E=r();for(let M=0;M<x;M++){let y=v+(M/x-.5)*2.4+.3*r(),g=f+.035*Math.cos(y),S=d+.035*Math.sin(y),w=t(g,S),_=(.075+.085*E)*(.75+.5*r());w!=null&&a(g,w-.012,S,Math.cos(y),Math.sin(y),_,(.007+.005*r())*(o?1.3:1),_*(.45+.5*r()),jr(g,S,.75*r()),Kr(.3,Cl(_)*.5),!0)}}let u=s(n,"root_grass",Fx);return u.userData.points=c.length,u}function d2(e,t){let n=e.geometry.attributes.position,o=e.geometry.attributes.color;for(let r=0;r<n.count;r++){let a=n.getY(r);if(a>Zt[1]+.9)continue;let s=t(n.getX(r),n.getZ(r));if(s==null)continue;let c=Kr(1,Os(0,(Ns(n.getX(r)-Zt[0],n.getZ(r)-Zt[2])-.5)/.6));o.setW(r,Kr(1,Os(0,(a-s)/(.13+.07*c))))}o.needsUpdate=!0}var p2=e=>[[7314e3,11586674],[6525512,9680990]].map(([t,n])=>[new $e(t).multiplyScalar(1+.5*e),new $e(n).multiplyScalar(1+.7*e)]),Ix=p2(.42),qx=p2(.06),{min:m2,max:Dl,sin:Gx,cos:Ux,sqrt:Vx,PI:$x}=Math,Ka={f:[-3.1,3.2],r:[-3.2,2.6]};function jx(e,t,n){let{things:o,feet:r,edge:a}=h0(e,t),s=m2(1,Dl(0,(n-.07)/.1));return o<.015||a>.16||!s?0:s*(.66+.34*m2(1,Dl(0,(a+.3)/.55)))*(r<0?.55:1)}function h2(e,t,n=!1){let{rand:o,blade:r,sown:a}=Fs(7841,!0),s=n?8200:14500;for(let c=0;c<s;c++){let u=Xe.x+Ka.f[0]+(Ka.f[1]-Ka.f[0])*o(),p=Xe.z+Ka.r[0]+(Ka.r[1]-Ka.r[0])*o(),h=2*$x*o(),i=o(),m=o(),f=o(),d=o(),x=e(u,p),v=x==null?0:jx(u,p,x);if(!v||d>1.1-4*Dl(0,h0(u,p).edge))continue;let E=v*(.065+.065*m);r(u,x-.006,p,Ux(h),Gx(h),E,(.0064+.005*m)*(n?1.4:1),E*(.36+.6*f),(h0(u,p).edge<-.24+.16*d?Ix:qx)[i>.45?0:1],.3*Vx(E),!0)}return a(t,"camp_grass")}var v2=`


float sideDabs(vec2 p, float px) {
  vec2 at = (p - vec2(5.35, 1.95)) / vec2(1.75, 1.70); at = vec2(at.x + .30 * at.y, at.y); float heap = exp(-dot(at, at));
  float way = .5 * (hwNoise(p * .9 + vec2(0., 4.)) - .5), cloud = .62 * hwNoise(vec2(p.x * .62 + way, p.y * .95 - way)) + .38 * hwNoise(vec2(p.x * 1.7 + 9., p.y * 2.3 + way));
  return (.032 + .37 * heap) * (.35 + 1.3 * cloud) * smoothstep(.10, .45, p.y);
}
`;var Kx=To.has("house"),x2={front:4.24,rear:4.28};function g2(e,t,n,o,r,a,s){let c=p=>new t.Color(...p.map(h=>h/255)).convertSRGBToLinear(),u={uPlasterCenter:{value:new t.Vector3(...n.center)},uPlasterLit:{value:c(n.lit_srgb)},uFrontLit:{value:c(n.front_lit_srgb||n.lit_srgb)},uPlasterShade:{value:c(n.shade_srgb)},uRearShade:{value:c(n.rear_shade_srgb)},uPlasterMedian:{value:c(n.source_median_srgb)},uWearBounds:{value:new t.Vector4(...n.weathered_corners)},uSideTextureStrength:{value:n.side_texture_strength??.22},uGablePaint:{value:e.name.startsWith("WEB_HM_home_plaster_38")?1:0},uGableMedian:{value:c([127,128,110])},uPlasterSun:o,uPlasterLive:s,uWallSun:hr,uNoSun:vr,uLimeTile:ba.lime,uWallTile:Yt,uShMatrix:r.matrix,uShMap:r.map,uShSize:r.size,uShOn:r.on,uShLite:r.lite,uHwOpen:po.rect,uHwOpenSpan:po.span,uHwOpenNo:po.no,uHwOpenKind:po.kind};xs.sun=o,xs.live=s,e.onBeforeCompile=p=>{Object.assign(p.uniforms,u),p.vertexShader=`uniform mat4 uShMatrix; uniform vec4 uWearBounds; varying float vQuietSide; uniform vec3 uPlasterCenter; varying vec4 vShCoord;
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
`+Ii+Ci+wr+yd+Sa+v2+xd+Uc+a.replaceAll("vShCoord.xyz/vShCoord.w","plasterSh.xyz/plasterSh.w")+p.fragmentShader.replace("#include <opaque_fragment>",`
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
      ${wd}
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
      ${Kx?`{




        float zb=vPlasterLocal.z, fw=max(.021,fwidth(zb));
        float eaveEdge=mix(mix(${x2.rear},${x2.front},front),4.16,smoothstep(.055,.14,fw));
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
      #include <opaque_fragment>`)},e.customProgramCacheKey=()=>"limewash-relief"}var Xx={z:.958,top:4.55},Yx={z:.99,top:4.538};function y2({v:e,tri:t,grain:n}){let o=tn[0],r=(o.x[0]+o.x[1])/2,a=9794382,s=7096885,c=(m,f,d,x,v)=>{t(m,f,d,v),t(m,d,x,v)};function u(m,f,d,x,v,E,M,y,g,S,w=!1){let _=b=>[[-1,-1],[1,-1],[1,1],[-1,1]].map(([k,T])=>{let H=k*v/2,W=T*E/2,B=m(f+H,d+W,x+b);return B.uv=w?[W+d,H+f+b,.8]:[H+f,W+d+b,.8],B}),l=_(0),z=_(M);n(b=>b.uv),c(...z,y),c(...l.slice().reverse(),g);for(let b=0;b<4;b++){let k=(b+1)%4;c(l[b],l[k],z[k],z[b],b===2?S:g)}n(null)}function p(m,f){let d=-6.91+.558*f,x=4.218,v=.683*f,E=(l,z=0)=>{let b=.043-z;return[m(d-b,x+z,l),m(d+b,x+z,l),m(d+b,x+.144,l),m(d-b,x+.144,l)]},M=E(.01),y=E(.244),g=E(.25,.005);for(let l of[0,1,3]){let z=(l+1)%4;n(b=>[b.z+v,(l?b.y:b.x)+.59*v,.8]),c(M[l],M[z],y[z],y[l],s),c(y[l],y[z],g[z],g[l],a)}let S=.33*Math.sin(f*2.64);n(l=>{let z=l.x-r-d,b=z/.038+S;return[v+1.6*z,.37*v+.87*(l.y-x)-.016*b*b,.9]});let w=g[0],_=g[3];for(let l=1;l<=4;l++){let z=g[0].clone().lerp(g[1],l/4),b=g[3].clone().lerp(g[2],l/4);c(w,z,b,_,a),w=z,_=b}n(null)}function h(){let m=(f,d,x)=>e(r+f,d,o.hinge[1]+x);for(let f=0;f<23;f++)p(m,f);i(e,Xx)}function i(m,{z:f,top:d}){let x=-5.355,v=0;for(;x<8.285;){let E=Math.min(.36+.13*(.5+.5*Math.sin(v*2.39)),8.285-x),M=d+.006*Math.sin(v*1.73),y=.004*Math.sin(v*3.1+.6);u(m,x+E/2,(M+d-.08)/2,f-.03+y,E+.001,M-d+.08,.03,[10324588,10982517,9732452][v%3],8219731,11574396),x+=E,v++}u(m,1.465,d-.041,f-.1,13.2,.16,.012,3023128,3023128,3023128)}return{porch:h,rear:()=>i((m,f,d)=>e(2.93-m,f,-7.025-d),Yx)}}function w2(e){for(let t=0;t<e.count;t++){let n=e.getZ(t),o=e.getY(t),r=Math.min(5.36-.8167*n,11.108+.8167*n)-.085;o>r&&o>4.3&&e.setY(t,r)}}var er={y:[4.25,4.48],z:[-8.11,-7.76],x:[-4.89,7.82]},Xa={v:.508,height:.056,run:.42};function b2(e){let{position:t,uv:n}=e.attributes,o=e.index,r=new Set,a=new Set;for(let c=0;c<o.count;c+=3){let u=[o.getX(c),o.getX(c+1),o.getX(c+2)],p=u.every(h=>(t.getX(h)<-4.95||t.getX(h)>7.87)&&t.getY(h)>4.3&&n.getY(h)>.74&&n.getY(h)<.775);u.forEach(h=>(p?r:a).add(h))}let s=0;for(let c of r)if(!a.has(c)){let u=t.getX(c),p=t.getY(c),h=t.getZ(c),i=p+.8167*Math.abs(h+3.5125)-8.057,m=Math.min(1,Math.max(0,u<0?-4.98-u:u-7.91)/.4);n.setXY(c,h*Xa.run,Xa.v+Xa.height*Math.min(1,Math.max(0,m>.9?.5+i*3.2:m*.5))),s++}return{count:s,shared:r.size-s}}function S2(e){let{position:t,uv:n}=e.attributes,o=e.index,r=m=>{let f=t.getX(m),d=t.getY(m),x=t.getZ(m);return(f<er.x[0]||f>er.x[1])&&d>er.y[0]&&d<er.y[1]&&x>er.z[0]&&x<er.z[1]},a=m=>t.getX(m)>7.89&&t.getY(m)>.004&&t.getY(m)<.09&&t.getZ(m)>-5.85&&t.getZ(m)<-4.57,s=m=>t.getX(m)>7.88&&t.getX(m)<7.915&&t.getZ(m)>.705&&t.getZ(m)<.74&&t.getY(m)>3.9&&t.getY(m)<4.74,c=new Set,u=new Set,p=0,h=0;for(let m=0;m<o.count;m+=3){let f=[o.getX(m),o.getX(m+1),o.getX(m+2)];if(f.every(a)){for(let x=1;x<3;x++)o.setX(m+x,f[0]);p++}if(f.every(s)){for(let x=1;x<3;x++)o.setX(m+x,f[0]);h++}let d=f.every(r)?c:u;f.forEach(x=>d.add(x))}let i=0;for(let m of c)if(!u.has(m)){let f=t.getX(m),d=t.getY(m),x=t.getZ(m);n.setXY(m,(f+x)*Xa.run,Xa.v+Xa.height*(d-er.y[0])/(er.y[1]-er.y[0])),i++}return{count:i,shared:c.size-i,planks:p,ribbons:h}}function M2(e,t,n,o=[],r=!1){let a=(M,y,g)=>new e.Vector3(M,y,g),s=[],c=[],u=[],p=null;function h(M,y,g,S){let w=new e.Color(S);for(let _ of[M,y,g])s.push(_.x,_.y,_.z),c.push(w.r,w.g,w.b),p?u.push(...p(_)):u.push(0,0,0)}function i(M,y,g,S){let w=y.clone().sub(M).normalize(),_=w.clone().cross(Math.abs(w.z)<.9?a(0,0,1):a(0,1,0)).normalize(),l=w.clone().cross(_),z=b=>_.clone().multiplyScalar(g*Math.cos(b*Math.PI/3)).addScaledVector(l,g*Math.sin(b*Math.PI/3));for(let b=0;b<6;b++){let k=z(b),T=z(b+1),H=M.clone().add(k),W=y.clone().add(k),B=M.clone().add(T),C=y.clone().add(T);h(H,B,W,S),h(B,C,W,S),h(y,W,C,S)}}function m(M){let y=new e.BufferGeometry;y.setAttribute("position",new e.Float32BufferAttribute(s,3)),y.setAttribute("color",new e.Float32BufferAttribute(c,3)),y.computeVertexNormals(),y.computeBoundingBox(),y.computeBoundingSphere();let g=new e.MeshBasicMaterial({vertexColors:!0,side:e.DoubleSide});y.setAttribute("mill",new e.Float32BufferAttribute(u,3)),g.customProgramCacheKey=()=>"painted-sills",g.onBeforeCompile=w=>{w.uniforms.uWoodTile=Yt,w.vertexShader=`attribute vec3 mill; varying vec3 vMill;
`+w.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vMill=mill;`),w.fragmentShader=Ao+`varying vec3 vMill;
`+w.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
        diffuseColor.rgb=mix(diffuseColor.rgb,woodPaint(diffuseColor.rgb*vec3(1.55,1.46,1.26),vMill.xy,0.,.55,max(length(dFdx(vMill)),length(dFdy(vMill)))),vMill.z);`)},t(g),Da(g);let S=new e.Mesh(y,g);return S.name=M,S.userData.doorHardware=!1,S.userData.houseWarp=!0,S.userData.keepPainted=!0,S.receiveShadow=!0,n.add(S),S}let f=M=>{let y=M.geometry.boundingBox;return y.max.x-y.min.x<y.max.z-y.min.z?"gable":y.min.z>-3.52?"front":"rear"},d=0;function x(M,y,g,{door:S,pair:w,wall:_,underEave:l,sunk:z=0}){let b=y/2,k=g/2,T=S?.092:.066,H=[4601385,11045210,7760717,11835493,5589042];function W(A,R,D,O,V,U,Z,X=H){let Y=V/2,re=Math.min(.011,Y*.42),ae=[[-Y,U],[-Y,Z-re],[-Y+re,Z],[Y-re,Z],[Y,Z-re],[Y,U]],ne=++d*.381;function Q(te){return ae.map(([oe,G])=>{let I=A?M(R+oe,D+te,G):M(R+te,D+oe,G);return I.boardUV=[te+ne,oe+G*.46+ne*.37,1],I})}let ee=Q((A?-1:1)*O/2),se=Q((A?1:-1)*O/2);p=te=>te.boardUV;for(let te=0;te<5;te++)h(ee[te],ee[te+1],se[te],X[te]),h(se[te],ee[te+1],se[te+1],X[te]),te>0&&te<5&&(h(ee[0],ee[te],ee[te+1],6047541),h(se[0],se[te],se[te+1],7559744));p=null}let B=[3615524,7821113,5325358,8874305,4272676],C=b+(S?.006:-.025),L=2*(C+T);for(let A of[-1,1]){let R=A*(C+T/2);W(!0,R,0,g,T,-.028,.053-z),W(!0,A*(C+.008),0,g,.016,.049,.067,B);for(let D of[k-.072,.082-k])i(M(R,D,.05),M(R,D,.058),.007,5193004)}if(l)_==="front"?(W(!1,0,k+.028,L,.056,-.026,.065),d+=2,W(!1,0,k+.064,L+.056,.022,.008,.094,B)):(d+=3,W(!1,0,k+.069,L+.104,.022,.008,.118,B));else{if(W(!1,0,k+.031,L,.062,-.026,.064),W(!1,0,k+.069,L+.044,.018,-.019,.077,B),W(!1,0,k+.095,L+.106,.034,-.025,S?.16:.108),w&&W(!0,0,0,g,.082,-.012,.063),S||w)return;W(!1,0,k+.117,L+.119,.013,.008,.116,B)}for(let A of[-k*.685,k*.67]){let R=C-.011;i(M(R,A-.042,.071),M(R,A+.042,.071),.012,5784622),i(M(R,A+.028,.071),M(R,A+.043,.071),.013,12095838)}if(_==="front"){W(!1,0,-k-.026,L,.055,-.026,.053);return}W(!1,0,-k-.063,L-.071,.072,-.032,.054,B),W(!1,0,-k-.015,L+.102,.049,-.036,.157),W(!1,0,-k-.047,L+.067,.017,.021,.135,B);for(let A of[-1,1]){let R=A*(b-.053),D=[[-.055,.04],[-.055,.13],[-.082,.13],[-.11,.084],[-.178,.061],[-.178,-.016]],O=Z=>D.map(([X,Y])=>M(R+Z*.025,X-k,Y)),V=O(-1),U=O(1);for(let Z=1;Z<V.length;Z++)h(V[Z-1],U[Z-1],V[Z],5323305),h(U[Z],U[Z-1],V[Z],6769974),Z>1&&(h(V[0],V[Z-1],V[Z],5654063),h(U[0],U[Z-1],U[Z],8480330))}}let v=y2({v:a,tri:h,grain:M=>{p=M}}),E={};for(let M of[...o].sort((y,g)=>f(y).localeCompare(f(g)))){let H=function(B,C,L,A,R){let D=L*.5,O=[[-A,-.003],[-A,R-.005],[-A*.65,R],[A*.65,R],[A,R-.005],[A,-.003]],V=O.map(([X,Y])=>B?T(C+X,-D,Y):T(-D,C+X,Y)),U=O.map(([X,Y])=>B?T(C+X,D,Y):T(D,C+X,Y)),Z=B?[5850677,11963478,8875340,7689017,4732968]:[4732968,6900789,9466704,13609586,9598543];for(let X=0;X<5;X++)h(V[X],V[X+1],U[X],Z[X]),h(U[X],V[X+1],U[X+1],Z[X])},y=f(M),g=E[y]??={start:s.length/3,count:0};if(!g.count&&r&&y!=="gable"){y==="front"?v.porch():v.rear();let B=tn[y==="front"?0:1];x((C,L,A)=>a((B.x[0]+B.x[1])/2+B.side*C,(B.y[0]+B.y[1])/2+L,B.hinge[1]+B.side*A),B.x[1]-B.x[0],B.y[1]-B.y[0],{door:!0,sunk:y==="rear"?.035:0})}let S=M.geometry.boundingBox,w=S.getCenter(a()),_=S.getSize(a()),l=_.z>_.x,z=l?a(Math.sign(w.x-1.47),0,0):a(0,0,Math.sign(w.z+3.52)),b=a(0,1,0).cross(z),k=Math.max(_.x,_.z),T=(B,C,L)=>w.clone().addScaledVector(b,B).addScaledVector(z,L).setY(w.y+C);i(T(-.038,.005,.036),T(.022,.005,.036),.009,6705206),i(T(.018,.005,.036),T(.03,.028,.04),.01,11962696),H(!0,0,.94*_.y,.016*k,.026),H(!1,0,.91*k,.009*_.y,.02);for(let B of[-1,1])H(!0,B*.452*k,.94*_.y,.012*k,.022),H(!1,B*.462*_.y,.92*k,.008*_.y,.023);y==="rear"&&w.y<2.4&&w.x>3?w.x<4.666&&x((B,C,L)=>T(B-k*.5,C,L),2*k,_.y,{pair:!0}):x(T,k,_.y,{wall:y,underEave:!l&&w.y>2.4}),g.count=s.length/3-g.start}s.length&&(m("window_beads").userData.sashRanges=E)}var{sin:cn,cos:Xr,PI:Tn,min:Ya,max:k0,hypot:E2}=Math,Wl=2*Tn,k2=100,T2=200,Zx={wood:0,arris:1,end:2,iron:3,pane:4,turned:5,brass:6,dark:7,lamp:8,copper:9,sill:10},Ye=Zx,Pl={front:{planks:[.212,.222,.236,.216,.206],straps:[.232,1.285],ledge:.062,light:{a:.546,y:1.056,w:.104,tall:0},hand:[.962,.8],ring:!0,pale:[.59,.388,.184],deep:[.328,.178,.068]},rear:{planks:[.214,.226,.22,.232,.208],straps:[.268,1.622],ledge:.066,light:{a:.55,y:1.332,w:.118,tall:.15},hand:[.968,.985],ring:!1,pale:[.455,.228,.094],deep:[.232,.098,.038]}},A2=e=>[e.x[1]-e.x[0],e.y[1]-e.y[0]];function R2(e,t){let[n,o]=A2(t),r=(p,h,i)=>[t.x[0]+p,t.y[0]+h,t.hinge[1]+t.side*i],a=[],s=e.count;e.shift=p=>{let h=r(...p);return a.push(h),h};function c(p,h){let i=e.index.length,m=r(...p);h();let f=0;for(let d=i;d<e.index.length;d+=3){let[x,v,E]=[0,1,2].map(M=>a[e.index[d+M]-s].map((y,g)=>y-m[g]));f+=x[0]*(v[1]*E[2]-v[2]*E[1])+x[1]*(v[2]*E[0]-v[0]*E[2])+x[2]*(v[0]*E[1]-v[1]*E[0])}if(f<0)for(let d=i;d<e.index.length;d+=3){let x=e.index[d+1];e.index[d+1]=e.index[d+2],e.index[d+2]=x}}function u(p,[h,i],m,f,{r:d=.005,id:x=1,kind:v=Ye.wood,edges:E=[v,v],rows:M=4,dip:y=0,ends:g=!0}={}){let S=(m[0]+m[1])/2,w=(m[1]-m[0])/2,_=(h+i)/2,l=(W,B)=>y&&B>S?y*k0(0,1-((W-_)/(.4*(i-h)))**2)**2:0,z=(W,B,C)=>{let L=B-l(W,B);return p==="y"?[B,W,C]:[W,L,C]},b=d>0,k=b?[[[m[0]+d,f[1]],[m[1]-d,f[1]],v],[[m[1]-d,f[1]],[m[1],f[1]-d],Ye.arris],[[m[1],f[1]-d],[m[1],f[0]+d],E[1]],[[m[1],f[0]+d],[m[1]-d,f[0]],Ye.arris],[[m[1]-d,f[0]],[m[0]+d,f[0]],v],[[m[0]+d,f[0]],[m[0],f[0]+d],Ye.arris],[[m[0],f[0]+d],[m[0],f[1]-d],E[0]],[[m[0],f[1]-d],[m[0]+d,f[1]],Ye.arris]]:[[[m[0],f[1]],[m[1],f[1]],v],[[m[1],f[1]],[m[1],f[0]],E[1]],[[m[1],f[0]],[m[0],f[0]],v],[[m[0],f[0]],[m[0],f[1]],E[0]]],T=([W,B])=>[Ya(m[1]-d,k0(m[0]+d,W)),Ya(f[1]-d,k0(f[0]+d,B))],H=b?[[h,h+d,1,0],[h+d,i-d,M],[i-d,i,1,1]]:[[h,i,M]];e.id=x,c(z(_,S,(f[0]+f[1])/2),()=>{for(let[W,B,C]of k)for(let[L,A,R,D]of H)e.net(R,1,(O,V)=>{let U=[W[0]+(B[0]-W[0])*O,W[1]+(B[1]-W[1])*O],Z=L+(A-L)*V;(D===0&&V===0||D===1&&V===1)&&(U=T(U)),e.put(z(Z,...U),Z-_,U[0]-S,D===void 0?C:Ye.arris)});if(g)for(let W of[h,i])e.net(1,1,(B,C)=>e.put(z(W,m[0]+d+B*2*(w-d),f[0]+d+C*(f[1]-f[0]-2*d)),B*2*w,C*(f[1]-f[0]),Ye.end));if(g){let W=e.index.length;for(let B=W-6;B<W;B+=3){let C=e.index[B+1];e.index[B+1]=e.index[B+2],e.index[B+2]=C}}})}return{W:n,H:o,at:r,solid:c,stock:u}}function _2(e,t,n){let{a:o,y:r,w:a,tall:s}=e,c=a+n;if(!s)return Array.from({length:t+1},(h,i)=>[o+c*Xr(i/t*Wl),r+c*cn(i/t*Wl)]);let u=Array.from({length:t-5},(h,i)=>[o+c*Xr(i/(t-6)*Tn),r+.04+c*cn(i/(t-6)*Tn)]),p=r-s-n;return[...u,u.at(-1),[o-c,p],[o-c,p],[o+c,p],[o+c,p],u[0]]}function Qx(e,t,n){let o=Pl[t.id],{W:r,H:a,solid:s,stock:c}=R2(e,t),u=-Rc,p=0;o.planks.forEach((v,E)=>{let M=E===o.planks.length-1,y=M?r:p+v,g=.0011*cn(E*2.4+1);c("y",[.004,a],[p,y],[u-g,g],{r:n?.0058:0,id:E+1,edges:[E?Ye.dark:Ye.wood,M?Ye.wood:Ye.dark],rows:4}),p=y});for(let[v,E]of o.straps.entries()){c("a",[.046,r-.046],[E-o.ledge,E+o.ledge],[u-.03,u+.001],{r:n?.009:0,id:8+v,rows:4});let M=[[0,.01806],[.012,.02494],[.04,.02451],[.08,.02107],[.128,.01591],[.162,.01075],[.172,.00903],[.18,.01161],[.1888,.01935],[.1984,.02451],[.2088,.02236],[.2192,.01419],[.2288,.005332],[.2336,688e-6]],y=n?M:M.filter((g,S)=>[0,1,4,6,9,11,13].includes(S));if(e.id=20+v,s([.11,E,-.002],()=>{for(let g=0;g<(n?4:1);g++)e.net(y.length-1,1,(S,w,_,l)=>{let[z,b]=y[l],k=Ya(.0042,b*.45),T=.0062-.0016*z/.23,H=n?[[-b,-.002],[-b+k,T],[0,T+(z>.176?.0036:.0012)],[b-k,T],[b,-.002]][g+_]:[_?b:-b,.005];e.put([z,E+H[0],H[1]],z,H[0],Ye.iron)})}),s([0,E,0],()=>e.turned([0,E,0],[0,1,0],n?[[-.071,0],[-.065,.0105],[-.057,.007],[-.055,.0128],[-.019,.0128],[-.019,.0116],[.019,.0116],[.019,.0128],[.055,.0128],[.057,.007],[.065,.0105],[.071,0]]:[[-.066,0],[-.066,.012],[.066,.012],[.066,0]],Ye.iron,n?8:5)),n)for(let g of[.046,.118])s([g,E,.004],()=>e.turned([g,E,.004],[0,0,1],[[0,.0088],[.0048,.007],[.007,0]],Ye.iron,7));if(n)for(let g=0;g<5;g++){let S=.105+g*(r-.21)/4;s([S,E,u-.029],()=>e.turned([S,E,u-.029],[0,0,-1],[[0,.008],[.0046,0]],Ye.iron,6))}}let{light:h}=o,i=n?h.tall?30:28:14;for(let[v,E]of[[.001,1],[u-.001,-1]]){e.id=30+E;let M=n?[[0,0],[0,.0175],[.005,.0228],[.0115,.0232],[.0185,.0155],[.026,.0133],[.0315,0]]:[[0,0],[.004,.022],[.022,.02],[.0315,0]],y=0,g=M.map(([l])=>_2(h,i,l));s([h.a,h.y,v],()=>e.net(M.length-1,g[0].length-1,(l,z,b,k)=>{b||(y=k?y+E2(M[k][0]-M[k-1][0],M[k][1]-M[k-1][1]):0),e.put([...g[k][b],v+E*M[k][1]],l*(h.tall?1.05:.75),y,Ye.turned)}));let S=_2(h,i,.001),w=v+E*.003;s([h.a,h.y,v-E*.02],()=>{let l=e.put([h.a,h.y,w],0,0,Ye.pane),z=S.map(([b,k])=>e.put([b,k,w],b-h.a,k-h.y,Ye.pane));for(let b=1;b<z.length;b++)e.index.push(l,z[b-1],z[b])});let _=(l,z,b)=>c(l,z,[b-.0055,b+.0055],E>0?[w-.002,w+.0105]:[w-.0105,w+.002],{r:n?.003:0,id:40,kind:Ye.turned,rows:1,ends:!1});h.tall?(_("y",[h.y-h.tall,h.y+.04+h.w],h.a),_("a",[h.a-h.w,h.a+h.w],h.y+.012)):(_("y",[h.y-h.w,h.y+h.w],h.a),_("a",[h.a-h.w,h.a+h.w],h.y))}let[m,f]=o.hand;for(let[v,E]of[[.001,1],[u-.001,-1]]){e.id=50;let M=(y,g)=>1+(g<.45?(o.ring?.115:.05)*Xr((o.ring?4:6)*y):0);if(s([m,f,v],()=>e.turned([m,f,v],[0,0,E],n?[[0,.046],[.0034,.046],[.0062,.041],[.008,.029],[.0145,.0212],[.0205,.0195]]:[[0,.046],[.006,.04],[.0205,.019]],Ye.iron,n?20:8,M)),n){let y=f-.118;s([m,y,v],()=>e.turned([m,y,v],[0,0,E],[[0,.026],[.0028,.025],[.004,.021],[.0044,0]],Ye.iron,18,g=>1/E2(Xr(g)/.62,cn(g)/1.25)*1)),s([m,y,v],()=>e.turned([m,y+.006,v+E*.0046],[0,0,E],[[0,.0058],[2e-4,0]],Ye.dark,10)),s([m,y,v],()=>e.net(1,1,(g,S)=>e.put([m+(g-.5)*(.004+.004*(1-S)),y-.013+S*.018,v+E*.0048],0,0,Ye.dark)))}if(e.id=50+k2,s([m,f,v+E*.019],()=>e.turned([m,f,v+E*.019],[0,0,E],n?[[0,.0165],[.006,.0165],[.0085,.0145],[.0165,.0162],[.0245,.013],[.028,0]]:[[0,.016],[.026,.012],[.028,0]],Ye.iron,n?12:6)),o.ring){let g=n?20:10,S=Array.from({length:g+1},(w,_)=>{let l=_/g*Wl+Tn/2;return[m+.046*Xr(l),f-.046+.006+.046*cn(l),v+E*(.03-.012*(1-cn(l)))]});s([m,f-.046,v+E*.03],()=>e.cord(S,w=>.0056+.0026*cn(Tn*w)**4,Ye.iron,n?6:4,null,[0,0,1]))}else{let y=n?15:6,g=Array.from({length:y+1},(S,w)=>{let _=w/y,l=k0(0,_-.8)/.2;return[m-.15*Ya(_/.8,1)-.013*cn(l*Tn*.9),f+.01*cn(_*Tn)-.005*_-.016*(1-Xr(l*Tn*.9)),v+E*(.034+.01*cn(Ya(1,_*2.2)*Tn/2))]});s([m-.07,f,v+E*.04],()=>e.cord(g,S=>S<.001||S>.999?4e-4:.0118-.0052*S+.0022*cn(Tn*Ya(1,S/.8))**2,Ye.iron,n?8:5,S=>1+.16*Xr(2*S),[0,0,1]))}}let d=u-.003,x=f+.064;if(c("a",[r-.315,r-.031],[x-.0085,x+.0085],[d-.0085,d],{r:n?.0022:0,id:60+T2,kind:Ye.iron,rows:2}),e.id=61,n){s([r-.315,x,u],()=>e.turned([r-.305,x,u],[0,0,-1],[[0,.017],[.0125,.017],[.0155,.013],[.0165,0]],Ye.iron,12));let v=r-.165;s([v,x+.012,u-.008],()=>e.cord([[v,x-.024,u+.002],[v,x-.024,u-.012],[v,x-.016,u-.0185],[v,x+.032,u-.0185],[v,x+.04,u-.012],[v,x+.04,u+.002]],.0048,Ye.iron,6,null,[1,0,0]))}}function Jx(e,t,n){let o=Pl[t.id],{W:r,solid:a,stock:s}=R2(e,t),c=-Rc,u=o.hand[1]+.064;s("a",[-.055,r+.055],[-.052,-.0015],[-.118,t.side>0?.03:.034],{r:n?.008:.004,id:70,kind:Ye.sill,rows:n?16:6,dip:n?.0085:.006}),n&&(e.id=71,s("y",[u-.038,u+.034],[r-.0275,r-.024],[c-.036,c-.004],{r:.001,id:71,kind:Ye.iron,rows:1}),s("y",[u-.02,u-.009],[r-.04,r-.026],[c-.03,c-.003],{r:.002,id:71,kind:Ye.iron,rows:1}),a([r-.038,u,c-.016],()=>e.cord([[r-.036,u-.014,c-.016],[r-.043,u-.008,c-.016],[r-.046,u+.006,c-.016]],h=>.0045-.0015*h,Ye.iron,5,null,[0,0,1])));let p=ms[t.id];e.shift=h=>h,qf(e,p,t.side,n)}function L2(e,t,n){let o=wa();t(o,e,!0);let r=o.index.length;t(o,e,!1);let a=o.geometry(),s=a.index.array,c=new ge(s.slice(0,r),1),u=new ge(s.slice(r),1);return a.setIndex(c),a.computeBoundingBox(),a.computeBoundingSphere(),{geometry:a,lod:{near:c,far:null,on:"near",fine:[{error:n,index:u}]}}}var eg=e=>L2(e,Qx,.006),tg=e=>L2(e,Jx,.006),og=`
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
${Gf}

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

`;function z2(e,t,n,o){let r=Pl[e.id],[a,s]=A2(e),c=ms[e.id],u=(f,d,x,v)=>({value:new Mt(f,d,x,v)}),p=new Et({name:n?"door "+e.id+" still":e.paint}),h={uDoorAt:u(e.x[0],e.y[0],e.hinge[1],e.side),uDoorSize:{value:new ke(a,s)},uDoorLight:u(r.light.a,r.light.y,r.light.w,r.light.tall),uDoorHand:u(...r.hand,r.ring?1:0,r.ledge),uDoorStraps:{value:new ke(...r.straps)},uDoorPale:{value:new $(...r.pale)},uDoorDeep:{value:new $(...r.deep)},uDoorLamp:{value:new $(c.x,c.y,c.z)},uDoorMoves:o};p.onBeforeCompile=f=>{Object.assign(f.uniforms,h,{uWoodTile:Yt}),f.vertexShader=`attribute vec3 made; attribute float own; uniform vec4 uDoorAt; uniform vec2 uDoorSize; uniform vec4 uDoorHand; uniform vec3 uDoorMoves; varying vec4 vDoor; varying vec3 vDoorP, vDoorN, vDoorEye;
vec3 drTurn(vec3 v,float a){ float s=sin(a),c=cos(a); return vec3(c*v.x-s*v.y,s*v.x+c*v.y,v.z); }
`+f.vertexShader.replace("#include <beginnormal_vertex>",`#include <beginnormal_vertex>
      float drPart=own<50.?0.:own<${k2}.?0.:own<${T2}.?1.:2.;
      float drAngle=drPart<.5?0.:drPart<1.5?uDoorMoves.y*(uDoorHand.z>.5?-.95:.50):uDoorMoves.y*.20;
      if(drPart>.5)objectNormal=drTurn(objectNormal,drAngle);`).replace("#include <begin_vertex>",`#include <begin_vertex>
      vDoorP=vec3(position.xy-uDoorAt.xy,(position.z-uDoorAt.z)*uDoorAt.w);
      if(drPart>.5){ vec2 c=uDoorAt.xy+(drPart<1.5?uDoorHand.xy:vec2(uDoorSize.x-.305,uDoorHand.y+.064)); transformed=vec3(c,0.)+drTurn(transformed-vec3(c,0.),drAngle); }
      vDoor=vec4(made,own-drPart*100.); vDoorN=objectNormal;
      vDoorEye=(cameraPosition-(modelMatrix*vec4(transformed,1.)).xyz)*mat3(modelMatrix);`),f.fragmentShader=Sa+Ao+og+f.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
      float drShine,drLit; vec3 drN=normalize(vDoorN+vec3(0.,0.,1e-5)); drN.z*=uDoorAt.w; vec3 drE=normalize(vDoorEye); drE.z*=uDoorAt.w;
      diffuseColor.rgb=doorPaint(vDoorP,vDoor,drN,drE,length(fwidth(vDoorP)),drShine,drLit);`)},p.customProgramCacheKey=()=>"the doors",t(p);let i=p.onBeforeCompile,m=p.customProgramCacheKey.bind(p);return p.onBeforeCompile=(f,d)=>{i(f,d),f.fragmentShader=f.fragmentShader.replace("#include <opaque_fragment>",`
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
      #include <opaque_fragment>`)},p.customProgramCacheKey=()=>m()+"-doors",Da(p,.744,"(1.-smoothstep(.02,.20,uDoorMoves.x))"),p}function B2(e,t,n,o){let r={value:new $},a=eg(t),s=tg(t);e.geometry.dispose(),e.geometry=a.geometry,e.material=z2(t,n,!1,r);let c=new _e(s.geometry,z2(t,n,!0,r));c.name="IQ_door_"+t.id;for(let[u,p]of[[e,a.lod],[c,s.lod]])Object.assign(u.userData,{lod:p,houseWarp:!0,keepPainted:!0,basic:u.material,doorMoves:r.value,doorHardware:u!==e}),u.receiveShadow=!0;return e.userData.beside=c,o.add(c),[e,c]}var{sin:Is,cos:T0,PI:Fl,max:H2,sqrt:ng}=Math,qs=2*Fl;function D2(e){let t=[],n=e()*qs,o=(a,s,c)=>{let u=ng(1-s*s);t.push([u*T0(a),s,u*Is(a),c])};o(n,.93+.06*e(),.7+.14*e());let r=6+Math.floor(e()*2.99);for(let a=0;a<r;a++)o(n+(a+.7*(e()-.5))/r*qs,-.04+.3*e(),.76+.22*e());for(let a=0;a<4;a++)o(n+.6+(a+.8*(e()-.5))/4*qs,.46+.26*e(),.78+.13*e());for(let a=0;a<5;a++)o(e()*qs,.05+.8*e(),.9+.06*e());return t}function rg(e,t,n,o,r=9){let a=0,s=0,c=0;for(let[u,p,h,i]of e){let m=H2(0,(u*t+p*n+h*o)/i);a+=m**r,m>s?(c=s,s=m):m>c&&(c=m)}return[a**(-1/r),H2(0,1-(s-c)/s/.1)]}var C2=-.42;function W2(e,t,n,o,r,a){let s=(p,h,i)=>{let m=T0(h)*T0(p),f=Is(h),d=T0(h)*Is(p),[x,v]=rg(e,m,f,d),E=1+.012*Is(9*m+5*f+e[0][3]*40)*Is(7*d-8*f+e[1][3]*50);r(m*x*E,f*x*E,d*x*E,v,i)};for(let p=0;p<n;p++)for(let h=0;h<t;h++)s((h+p%2*.5)/t*qs,C2+(Fl/2-C2)*p/n,p);s(0,Fl/2,n);for(let p=0;p+1<n;p++)for(let h=0;h<t;h++){let i=(h+1)%t,m=o+p*t;p%2?a.push(m+h,m+t+h,m+t+i,m+h,m+t+i,m+i):a.push(m+h,m+t+h,m+i,m+i,m+t+h,m+t+i)}let c=o+(n-1)*t,u=o+n*t;for(let p=0;p<t;p++)a.push(c+p,u,c+(p+1)%t)}var P2=`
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
`;var{sin:Nl,cos:Ol,PI:ag,hypot:Gs,abs:Il}=Math,Za=2*ag,wo=[10,-1],Qa={near:620,far:1e3,last:88,big:96},N2=[[10.75,15.08,3.3],[-8.9,-18.1,2.6]],F2=9;function sg(e,t){if(N2.some(([r,a,s])=>Gs(e-r,t-a)<s))return 0;let n=e-at.centre[0],o=t-at.centre[1];return Il(n*at.axis[0]+o*at.axis[1])<3.4&&Il(o*at.axis[0]-n*at.axis[1])<.95?0:1}function O2(e,t,n=()=>!1,o=!1,r=null){let a=7610,s=()=>{a=a+1831565813|0;let l=Math.imul(a^a>>>15,1|a);return l=l+Math.imul(l^l>>>7,61|l)^l,((l^l>>>14)>>>0)/4294967296},c=[],u=[],p=[],h=[],i=[],m=[],f=(l,z)=>{let b=e(l,z);return b??null},d=0,x=0;function v(l,z,b,k,T=.72,H=!1,W=!1){let B=f(l,z),C=s()*.3,L=.62+.28*s(),A=.56+.34*s(),R=(d*.618034+.21)%1,D=D2(s);if(B===null||B<t-.34||B>t+.3||n(l,z,b)||!W&&!sg(l,z)||m.some(([ae,ne,Q])=>Gs(l-ae,z-ne)<T*(b+Q)))return!1;if(m.push([l,z,b]),H)return d++,!0;let O=b>.115,V=b>.06,U=O?o?20:34:V?o?12:22:o?8:12,Z=O?o?8:13:V?o?5:8:o?3:5,X=Ol(k),Y=Nl(k),re=c.length/3;return W2(D,U,Z,re,(ae,ne,Q,ee)=>{let se=b*ae,te=b*L*Q,oe=l+X*se-Y*te,G=z+Y*se+X*te,I=B-(W?.28:.1)*b+b*A*(ne+C*ae*.5);c.push(oe,I,G),u.push(b),p.push(R,ee),h.push(I-(f(oe,G)??B))},i),d++,O&&x++,!0}let E=l=>{let z=Ol(l),b=Nl(l),k=12,T=12;for(;T<60;){let H=f(wo[0]+z*T,wo[1]+b*T);if(H===null||H<t)break;k=T,T+=.4}if(T>=60)return null;for(let H=0;H<9;H++){let W=(k+T)/2,B=f(wo[0]+z*W,wo[1]+b*W);B!==null&&B>=t?k=W:T=W}return[wo[0]+z*k,wo[1]+b*k]},M=r?[-1,1].map(l=>Math.atan2(r.z+l*3.1-wo[1],r.x+1.4-wo[0])):[],y=l=>M.slice(0,2).some(z=>Il(Math.atan2(Nl(l-z),Ol(l-z)))<.26);for(let l=0;l<F2;l++){let z=(l+.5+.62*(s()-.5))/F2*Za;(!r||!y(z))&&M.push(z)}for(let l of M){let z=E(l),b=E(l+.015);if(!z||!b)continue;let k=Gs(b[0]-z[0],b[1]-z[1])||1,T=[(b[0]-z[0])/k,(b[1]-z[1])/k],H=[T[1],-T[0]],W=Math.atan2(T[1],T[0]),B=(A,R)=>[z[0]+T[0]*A+H[0]*R,z[1]+T[1]*A+H[1]*R],C=.135+.055*s(),L=s()<.5?-1:1;if(v(...B(0,.1+.22*s()),C,W+.8*(s()-.5))){v(...B(L*C*(1.1+.3*s()),.04+.22*s()),C*(.62+.22*s()),W+1.4*(s()-.5)),v(...B(-L*C*(1.05+.4*s()),.2+.22*s()),C*(.4+.2*s()),s()*Za),s()<.75&&v(...B(L*C*(1.9+.8*s()),.1+.4*s()),C*(.38+.22*s()),s()*Za),s()<.6&&v(...B(-L*C*(2.6+1.6*s()),.28+.5*s()),C*(.45+.25*s()),s()*Za);for(let A=0;A<8;A++){let R=(s()+s()+s()-1.5)*1.5;v(...B(R,.02+.6*s()),.022+.042*s()*s()+.012*s(),s()*Za,.9,o&&A%2>0)}}}let g=(l,z)=>m.filter(([b,k])=>Gs(l-b,z-k)<4),S=(l,z)=>g(l,z).length<13&&g(l,z).every(([b,k])=>g(b,k).length<14);for(let[l,z]of N2){let b=Math.atan2(z-wo[1],l-wo[0]);for(let k=0;k<6;k++){let T=k%3?1:-1,H=T*(.75+1.7*s()*s()),W=E(b+H/20),B=.026+.03*s(),C=-.16+.46*s(),L=s()*Za;if(W){let A=Gs(W[0]-wo[0],W[1]-wo[1]),R=W[0]+(W[0]-wo[0])/A*C,D=W[1]+(W[1]-wo[1])/A*C;S(R,D)&&v(R,D,B,L,1.1,o&&k%2>0,!0)}}}let w=new Ie;for(let[l,z,b]of[["position",c,3],["girth",u,1],["worn",p,2],["foot",h,1]])w.setAttribute(l,new Oe(z,b));w.setIndex(i),w.computeVertexNormals();let _=new _e(w,new Et);return _.name="shore_stones",_.userData.stones=d,_.userData.boulders=x,_.userData.lain=m,ig(_.material,t),_}function ig(e,t){e.customProgramCacheKey=()=>"crag-river",e.onBeforeCompile=n=>{n.vertexShader=`attribute float girth, foot; attribute vec2 worn; varying vec4 vCrag; varying vec3 vCragAt, vCragN;
`+n.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
      vCrag = vec4(worn.x, girth, worn.y, foot); vCragAt = position; vCragN = normal;
      { float away = distance(position, cameraPosition), last = mix(${(Qa.far/Qa.last).toFixed(2)}, ${(Qa.far/Qa.big).toFixed(2)}, smoothstep(.10, .20, girth)); transformed.y -= (girth * 1.1 + .03) * smoothstep(${Qa.near}., ${Qa.far}., away * max(1. / girth, last)); }`),n.fragmentShader=`varying vec4 vCrag; varying vec3 vCragAt, vCragN;
`+xu+P2+n.fragmentShader.replace("#include <color_fragment>",`
      diffuseColor.rgb = cragPaint(vCragAt, normalize(mix(normalize(vCragN), normalize(cross(dFdx(vCragAt), dFdy(vCragAt))), .62)), vCrag.xyz, vCragAt.y - (${t.toFixed(4)}), vCrag.w);`)}}function Us(e){let t=Object.entries(e.attributes),n=e.attributes.position?.count||0;if(e.index||n<6||e.groups.length||Object.keys(e.morphAttributes).length||t.some(([,p])=>p.isInterleavedBufferAttribute||p.isInstancedBufferAttribute||p.isGLBufferAttribute||!p.array||p.count!==n))return e;let o=t.map(([,p])=>({bytes:new Uint8Array(p.array.buffer,p.array.byteOffset,p.array.byteLength),size:p.itemSize*p.array.BYTES_PER_ELEMENT})),r=new Int32Array(2**Math.ceil(Math.log2(n*2))).fill(-1),a=r.length-1,s=new(n>65535?Uint32Array:Uint16Array)(n),c=[],u=(p,h)=>{for(let{bytes:i,size:m}of o)for(let f=0,d=p*m,x=h*m;f<m;f++)if(i[d+f]!==i[x+f])return!1;return!0};for(let p=0;p<n;p++){let h=2166136261;for(let{bytes:m,size:f}of o)for(let d=p*f,x=d+f;d<x;d++)h=Math.imul(h^m[d],16777619);let i=(h^h>>>15)&a;for(;r[i]>=0&&!u(p,c[r[i]]);)i=i+1&a;r[i]<0&&(r[i]=c.length,c.push(p)),s[p]=r[i]}if(c.length>n*.9)return e;for(let[p,h]of t){let i=new h.array.constructor(c.length*h.itemSize);c.forEach((m,f)=>i.set(h.array.subarray(m*h.itemSize,(m+1)*h.itemSize),f*h.itemSize)),e.setAttribute(p,new ge(i,h.itemSize,h.normalized))}return e.setIndex(new ge(s,1)),e}function ql(e,t){let n=new Ie;for(let[o,r]of Object.entries(e.attributes)){let a=r.itemSize,s=new r.array.constructor(t.length*3*a);t.forEach((c,u)=>s.set(r.array.subarray(c*a,(c+3)*a),u*3*a)),n.setAttribute(o,new ge(s,a,r.normalized))}return n}function I2(e,t,n,o){let r=new _e(t,n);r.name=o,r.castShadow=e.castShadow,r.receiveShadow=e.receiveShadow,r.userData={...e.userData},r.position.copy(e.position),r.quaternion.copy(e.quaternion),r.scale.copy(e.scale),e.parent.add(r)}function q2({planks:e,house:t,slab:n,light:o,rear:r}){e.updateWorldMatrix(!0,!1);let a=t.matrixWorld.clone().invert().multiply(e.matrixWorld),s=new $;c(),r&&u(),Us(e.geometry);function c(){let p=e.geometry.index?e.geometry.toNonIndexed():e.geometry.clone(),h=p.attributes.position,i=[],m=-1e9,f=1e9;for(let E=0;E<h.count;E+=3){if([0,1,2].every(g=>(s.fromBufferAttribute(h,E+g).applyMatrix4(a),Oc.old(s.x,s.y,s.z))))continue;let M=0,y=0;for(let g=0;g<3;g++)s.fromBufferAttribute(h,E+g).applyMatrix4(a),M+=s.x/3,y+=s.z/3;if(!(M>1.3&&M<3.16&&y>.62&&y<1.56)){i.push(E);continue}for(let g=0;g<3;g++)s.fromBufferAttribute(h,E+g).applyMatrix4(e.matrixWorld),m=Math.max(m,s.y),f=Math.min(f,s.y)}if(m<=-1e8)return;e.geometry.dispose(),e.geometry=ql(p,i),f-=.23;let d=m-f,x=Om(n.w,d,n.d);x.applyMatrix4(new ze().makeBasis(n.x,new $(0,1,0),n.z).setPosition(n.at.x,f+d/2,n.at.z)),x.applyMatrix4(e.matrixWorld.clone().invert());let v=e.material.clone();o(v),Im(v),I2(e,x,v,"IQ_door_step_stone")}function u(){let p=e.geometry.index?e.geometry.toNonIndexed():e.geometry,h=p.attributes.position,i=[],m=[];for(let v=0;v<h.count;v+=3){let E=0,M=0,y=0,g=1e9;for(let w=0;w<3;w++)s.fromBufferAttribute(h,v+w).applyMatrix4(a),E+=s.x/3,M+=s.y/3,y+=s.z/3,g=Math.min(g,s.y);(E>r.x[0]-.08&&E<r.x[1]+.08&&y>r.hinge[1]-.105&&y<r.hinge[1]+.035&&g>r.y[0]-.025&&M>r.y[0]+.01?m:i).push(v)}if(!m.length)return;let f=ql(p,i),d=ql(p,m);for(let v of[f,d])v.computeBoundingSphere(),v.computeBoundingBox();p!==e.geometry&&p.dispose(),e.geometry.dispose(),e.geometry=f;let x=e.material.clone();x.onBeforeCompile=e.material.onBeforeCompile,x.customProgramCacheKey=e.material.customProgramCacheKey,x.color.multiply(new $e(...r.tint)),x.name=e.material.name+"_frame",I2(e,d,x,"IQ_rear_door_frame"),Us(d)}}function G2(e,t){let n=e.index,o=e.attributes.position;if(!n)return 0;let r=new Map,a=[],s=new Int32Array(o.count);for(let y=0;y<o.count;y++){let g=[o.getX(y),o.getY(y),o.getZ(y)],S=g.map(w=>Math.round(w*1e4)).join();r.has(S)||(r.set(S,a.length),a.push(g)),s[y]=r.get(S)}let c=a.length,u=(y,g)=>y<g?y*c+g:g*c+y,p=new Map;for(let y=0;y<n.count;y+=3)for(let g=0;g<3;g++){let S=s[n.getX(y+g)],w=s[n.getX(y+(g+1)%3)];S!==w&&p.set(u(S,w),(p.get(u(S,w))||0)+1)}let h=[...p].filter(([,y])=>y===1).map(([y])=>[Math.floor(y/c),y%c]),i=[...new Set(h.flat())],m=new Map;for(let[y,g]of h){let S=a[y],w=a[g].map((z,b)=>z-S[b]),_=Math.hypot(...w);if(_<2*.004)continue;let l=[];for(let z of i){let b=[a[z][0]-S[0],a[z][1]-S[1],a[z][2]-S[2]],k=(b[0]*w[0]+b[1]*w[1]+b[2]*w[2])/_/_;k*_<.004||(1-k)*_<.004||Math.hypot(b[0]-k*w[0],b[1]-k*w[1],b[2]-k*w[2])<.001&&l.push(z)}l.length&&m.set(u(y,g),l)}if(!m.size)return 0;let f=[],d=[...s],x=[],v=y=>a[d[y]],E=y=>{for(let g=0;g<3;g++){let S=y[g],w=y[(g+1)%3],_=y[(g+2)%3],l=v(S),z=v(w),b=m.get(u(d[S],d[w]))||m.get(y.cut?.[g]);if(!b)continue;let k=z.map((O,V)=>O-l[V]),T=k[0]**2+k[1]**2+k[2]**2,H=O=>((a[O][0]-l[0])*k[0]+(a[O][1]-l[1])*k[1]+(a[O][2]-l[2])*k[2])/T,W=b.map(O=>[H(O),O]).filter(([O])=>O>1e-4&&O<1-1e-4).sort((O,V)=>O[0]-V[0]);if(!W.length)continue;let[B,C]=W[W.length>>1],L=o.count+f.length,A=y.cut?.[g]??u(d[S],d[w]);f.push([S,w,B]),d.push(C);let R=[S,L,_],D=[L,w,_];R.cut=[A,void 0,y.cut?.[(g+2)%3]],D.cut=[A,y.cut?.[(g+1)%3],void 0],E(R),E(D);return}x.push(y[0],y[1],y[2])};for(let y=0;y<n.count;y+=3)E([n.getX(y),n.getX(y+1),n.getX(y+2)]);let M=o.count+f.length;for(let[y,g]of Object.entries(e.attributes)){let S=g.itemSize,w=new t(new g.array.constructor(M*S),S,g.normalized);for(let _=0;_<o.count;_++)for(let l=0;l<S;l++)w.setComponent(_,l,g.getComponent(_,l));f.forEach(([_,l,z],b)=>{let k=o.count+b;for(let T=0;T<S;T++)w.setComponent(k,T,y==="position"?a[d[k]][T]:w.getComponent(_,T)*(1-z)+w.getComponent(l,T)*z)}),e.setAttribute(y,w)}return e.setIndex(new t(new(M>65535?Uint32Array:Uint16Array)(x),1)),f.length}function U2(e){let t=e.index,n=e.attributes.position;if(!t)return 0;let o=new Map,r=Int32Array.from({length:n.count},(h,i)=>i),a=h=>{for(;r[h]!==h;)h=r[h]=r[r[h]];return h};for(let h=0;h<n.count;h++){let i=[n.getX(h),n.getY(h),n.getZ(h)].map(m=>Math.round(m*1e3)).join();o.has(i)?r[a(h)]=a(o.get(i)):o.set(i,h)}for(let h=0;h<t.count;h+=3){let i=a(t.getX(h));r[a(t.getX(h+1))]=i,r[a(t.getX(h+2))]=i}let s=new Map;for(let h=0;h<t.count;h+=3){let i=a(t.getX(h)),m=s.get(i)||s.set(i,{n:0,lo:[1e9,1e9,1e9],hi:[-1e9,-1e9,-1e9]}).get(i);m.n++;for(let f=0;f<3;f++){let d=t.getX(h+f);[n.getX(d),n.getY(d),n.getZ(d)].forEach((x,v)=>{m.lo[v]=Math.min(m.lo[v],x),m.hi[v]=Math.max(m.hi[v],x)})}}let c=h=>{let i=s.get(h),[m,f,d]=i.hi.map((x,v)=>x-i.lo[v]);return i.n<=24&&m<.4&&d<.4&&m>.1&&d>.1&&f>4},u=[];for(let h=0;h<t.count;h+=3)c(a(t.getX(h)))||u.push(t.getX(h),t.getX(h+1),t.getX(h+2));let p=(t.count-u.length)/3;return p&&e.setIndex(new t.constructor(new t.array.constructor(u),1)),p}var V2={waterLevel:.02,polygon:[[-7.987894694399442,-22.549935341269553],[-7.9771248615490435,-22.70002537855673],[-7.956132778892359,-22.841797932956577],[-7.9154523742137695,-22.997999377431473],[-7.867172068752532,-23.131831141397704],[-7.828849046631001,-23.2164294842829],[-7.75160247476648,-23.35458339250706],[-7.641948295944461,-23.51343848504676],[-7.514208167223112,-23.64982440836896],[-7.336780399498208,-23.79168626844341],[-7.107035874805265,-23.949429633356683],[-7.078409245022858,-23.94180337429376],[-6.99611732992006,-23.680307416175722],[-6.972159842021256,-23.593489317509714],[-6.940715121485183,-23.44358450252468],[-6.92589407647665,-23.26455149443727],[-6.929736836264584,-23.168526754231056],[-6.942886506066648,-23.032273676371776],[-6.973367385879903,-22.868357359752338],[-7.001719549127445,-22.77114103295838],[-7.043137963754038,-22.65590984496234],[-7.0871245666938485,-22.557976906402487],[-7.173073877334716,-22.406881644748765],[-7.240863331073182,-22.306325083134613],[-7.3325329328049635,-22.195155241179748],[-7.388805444456387,-22.138347527698798],[-7.519572131189774,-22.02806122001669],[-7.8229065805350695,-21.796120778863962],[-7.845394800355291,-21.80435338801289],[-7.94134316677993,-22.177827766216243],[-7.9742718719461765,-22.335138472207138],[-7.987497899897865,-22.462030493944205]],center:[-7.456798273348511,-22.890403912711033]};var Gl={center:[-1.7501424551010132,3.8930039405822754,-4.386573791503906],lit_srgb:[231,212,193],shade_srgb:[65,69,61],source_median_srgb:[241,236,227],changed_foot_faces:[0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31,32,33,34,35,36,37,38,39,40,41,42,43,44,45,46,47,48,49,50,51,52,53,54,55,56,57,58,59,60,61,62,63,64,65,66,67,68,69,70,71,72,73,74,75,76,77,78,79,80,81,82,83,84,85,86,87,88,89,90,91,92,93,94,95,96,97,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,114,115,116,117,118,119,120,121,122,123,124,125,126,127,128,129,130,131,132,133,134,135,136,137,138,139,140,141,142,143,144,145,146,147,148,149,150,151,152,153,154,155,156,157,158,159,160,161,162,163,164,165,166,167,168,169,2908,2909,2910,2911,2912,2913,2914,2915,2916,2917,2918,2919,2920,2921,2922,2923,2924,2925,2926,2927,2928,2929,2930,2931,2932,2933,2934,2935,2936,2937,2938,2939,2940,4063,4067,4068,4072,4073,4077,4223,4224,4225,4226,4227,4229,4230,4231,4234,4235,4236,4414,4415,19439,19440,19441],weathered_corners:[-4.984452296074341,-.7439188854702072,7.915547703925659,7.7821],texture_source:"reference/textures/facade/whole-house-oil-v171.png",rear_shade_srgb:[124,119,103],front_lit_srgb:[222,190,165],side_texture_strength:.22};var A0={materials:{WEB_HM_home_window_4:{reflection:.94,blur:1},WEB_HM_home_window_18:{reflection:1.02,blur:.92},WEB_HM_home_window_19:{reflection:.52,blur:1.25,interior:0},WEB_HM_home_window_20:{reflection:1.05,blur:.8,interior:0,frontDaylight:1,frontGlazing:1,sideCurtains:0},WEB_HM_home_window_21:{reflection:1.05,blur:.8,interior:0,frontDaylight:1,frontGlazing:1,sideCurtains:0},WEB_HM_home_window_22:{reflection:1.05,blur:.8,interior:0,roomVariation:.045,blindOpening:0,frontDaylight:1,frontGlazing:1,sideCurtains:0},WEB_HM_home_window_23:{reflection:1.05,blur:.8,interior:0,roomVariation:.045,blindOpening:0,frontDaylight:1,frontGlazing:1,sideCurtains:0},WEB_HM_home_window_24:{reflection:1.05,blur:1,frontGlazing:1,frontDaylight:0,interior:0,blindOpening:0,sideCurtains:0,roomVariation:0,lift:.6},WEB_HM_home_window_25:{reflection:.84,blur:1.45},WEB_HM_home_window_32:{reflection:1.05,blur:.8,interior:0,roomVariation:.045,blindOpening:0,frontDaylight:1,frontGlazing:1,sideCurtains:0},WEB_HM_home_window_33:{reflection:1.05,blur:.8,interior:0,roomVariation:.045,blindOpening:0,frontDaylight:1,frontGlazing:1,sideCurtains:0},WEB_HM_home_window_34:{reflection:1.05,blur:.8,interior:0,roomVariation:.045,blindOpening:0,frontDaylight:1,frontGlazing:1,sideCurtains:0},WEB_HM_home_window_35:{reflection:1.05,blur:.8,interior:.94,roomVariation:-.025,blindOpening:0,frontDaylight:1,frontGlazing:1,sideCurtains:1},WEB_HM_home_window_36:{reflection:1.05,blur:.8,interior:.94,roomVariation:.045,blindOpening:0,frontDaylight:1,frontGlazing:1,sideCurtains:1}},views:{original:{label:"Front upper left \u2014 closed curtains",eye:[1.3976149559020996,5.089506149291992,2.7602779865264893],target:[-.7384145855903625,5.089506149291992,.9640572667121887],fov:50},gathered:{label:"Front upper middle \u2014 closed curtains",eye:[4.105578891932964,5.188506126403809,-.45997825264930725],target:[1.969549410045147,5.188506126403809,-2.256199389696121],fov:50},closed:{label:"Front upper right \u2014 closed curtains",eye:[6.437035083770752,5.152506351470947,-3.2324986457824707],target:[4.3010053634643555,5.152506351470947,-5.028719902038574],fov:50},cafe:{label:"Front lower left \u2014 parted curtains",eye:[1.4343006610870361,3.1015024185180664,2.7166526317596436],target:[-.7017291188240051,3.1015024185180664,.9204317927360535],fov:50},swept:{label:"Front lower right \u2014 parted curtains",eye:[6.428346157073975,3.058502435684204,-3.2221665382385254],target:[4.292316436767578,3.058502435684204,-5.018387317657471],fov:50},roller:{label:"Rear upper left \u2014 roller",eye:[-8.710698127746582,5.148006439208984,-7.430671691894531],target:[-6.3545379638671875,5.148006439208984,-5.449339389801025],fov:50},roman:{label:"Rear upper right \u2014 roman",eye:[-5.94320011138916,5.148006439208984,-10.721724510192871],target:[-3.587040424346924,5.148006439208984,-8.740392684936523],fov:50},privacy:{label:"Small side window \u2014 privacy",eye:[-5.303554058074951,5.439507007598877,3.4764301776885986],target:[-4.0807085037231445,5.439507007598877,2.022246837615967],fov:50},attic:{label:"Attic window \u2014 centered",eye:[4.003900057220459,7.463011093139649,-11.229307524108886],target:[2.372250324630737,7.463011093139649,-9.288982740783691],fov:50}}};var Yr={points:[[-5.089419841766357,-7.194624722003937],[-5.43648081715508,-7.290950428933904],[-5.748990816535627,-7.428363466648519],[-6.038466831910721,-7.593168058219567],[-6.316425855283091,-7.771668426718831],[-6.558851281868285,-8.02407998877454],[-6.7608025342595734,-8.366365001993307],[-6.978364302466784,-8.68938999367238],[-7.22227557895765,-8.97978026500778]],width:.48,door_shift_local_x:-.7634999960743412,moved_vertices:1336};var le={about:"The Blender names the viewer depends on, by the role each plays. main.js reads them as M.* and carries no name of its own; tests/world-manifest.test.mjs checks every entry against web/island_world.glb, so a rename in Blender fails a test instead of the look.",nodes:{island:"WEB_island",meadow:"WEB_meadow",meadowTable:"WEB_meadow_table",house:"WEB_HM_home",tree:"WEB_HM_tree_og",water:"WEB_water"},materials:{housePaintRetint:"WEB_HM_home_paint_8",houseRearDoor:"WEB_HM_home_paint_9",houseRoofBoards:"WEB_HM_home_paint_0",houseRoofEdgeTrim:"WEB_HM_home_paint_39",houseEavesFront:"WEB_HM_home_paint_26",houseSillFlowers:"WEB_HM_home_garden_37",doorStep:"WEB_HM_home_garden_27",chimneyFlue:"WEB_HM_home_paint_17",pier:"WEB_HM_shore_paint_1",boat:"WEB_HM_shore_paint_0",rope:"WEB_HM_shore_paint_2",ground:"WEB_island_mat",roofPaint1:"WEB_HM_home_paint_1",roofPaint2:"WEB_HM_home_paint_2"},pictures:{oak:"aged-oak",timber:"oil_EaveTimber"},prefixes:{housePart:"WEB_HM_home_",houseWindow:"WEB_HM_home_window_",housePlaster:"WEB_HM_home_plaster_",houseGarden:"WEB_HM_home_garden_",houseFlashing:"WEB_HM_home_flashing_",houseChimney:"WEB_HM_home_chimney_"},substrings:{house:"home",bench:"HM_bench",clothes:"clothes",bark:"IllustratedBark",leaf:"IllustratedLeaf",oil:"_Oil",petal:"petal"},optional:{about:"roles a world file may lack, the viewer handling both: the shipped crown's leaf cards leave the core with blender/scripts/remove_old_crown.py (V288; the grown tree's atlas is then web/tree-leaf-atlas.*)",substrings:["leaf"]}};var R0=new URLSearchParams(location.search).has("embed")&&window.parent!==window,$2=[],j2=e=>{$2.push(e)},qt=e=>{for(let t of $2)t(e);R0&&window.parent.postMessage({isola:"v1",...e},location.origin)},mg={opening:!1};function K2(e,t,n){return new Promise(o=>{let r=null,a=!1,s=()=>{clearTimeout(c),removeEventListener("message",u),o(r)},c=setTimeout(()=>{a||s()},2500);function u(p){p.origin!==location.origin||!p.data||(p.data.isola==="ack"?(a=!0,mg.opening=!!p.data.opening):p.data.isola==="go"&&(p.data.world instanceof Blob&&(r=p.data.world),s()))}addEventListener("message",u),qt({type:"hello",glb:e,build:t,bytes:n})})}function X2(e){let t=e.geometry,{position:n,uv:o}=t.attributes;if(o?.count!==288||n.count!==o.count)return null;let r=Array.from({length:32},()=>new $),a=new Uint8Array(32),s=new $,c=new ge(new Float32Array(o.count*3),3);for(let d=0;d<o.count;d++){let x=Math.round(31*o.getX(d));if(x<0||x>31)return null;o.getY(d)<.99&&(r[x].add(s.fromBufferAttribute(n,d).applyMatrix4(e.matrixWorld)),a[x]++)}if(a.some(d=>d!==8))return null;let u=new $(.006,0,.06),p=new Float32Array(32),h=new $,i=0,m=0,f=0;for(let d=0;d<r.length;d++){let x=Math.max(0,(d-2)/29),v=4*x*(1-x);r[d].multiplyScalar(1/a[d]).addScaledVector(u,No.smoothstep(x,.9,1)),d&&(s.subVectors(r[d],r[d-1]),p[d]=p[d-1]+s.length(),s.normalize(),h.addScaledVector(s,x-m),i+=s.y*(v-f)),m=x,f=v}if(Math.abs(i)<.01)return null;for(let d=0;d<o.count;d++){let x=Math.round(31*o.getX(d));c.setXYZ(d,Math.max(0,(x-2)/29),p[x],o.getY(d))}return t.setAttribute("cord",c),{eye:r[2],sag:h.divideScalar(i),tie:u}}var Y2=`
  vLay=cord;
  float t=cord.x;
  vec3 shift=cross(spin,uEye-uBoatC)+vec3(0.,uBoatHeave,0.);
  if(t==0.) rB+=cross(spin,rB)+vec3(0.,uBoatHeave,0.);
  else {
    rB+=shift*(1.-t)+uTie*smoothstep(.9,1.,t);
    rB.y+=4.*t*(1.-t)*dot(uSag,shift);
  }
`,Z2=`
  {
    float lay=vLay.y*30.-3.*vLay.z, k=fwidth(lay), st=abs(fract(lay)-.5)*2., w=max(.03,1.2*k), far_=smoothstep(.22,.60,k);
    float wrap=1.-smoothstep(.018,.048,min(vLay.x,1.-vLay.x)), fine=1.-smoothstep(.09,.4,fwidth(vLay.y)*88.);
    float yarn=.5+.25*sin(vLay.y*611.+vLay.z*37.)+.25*sin(vLay.y*283.-vLay.z*61.);
    vec3 cord_=mix(vec3(.215,.132,.064),vec3(.370,.250,.135),.8*smoothstep(.52-w,.52+w,st+.10*(yarn-.5)))*(.90+.20*mix(.5,yarn,fine));
    cord_=mix(cord_,vec3(.052,.031,.022),.9*(1.-smoothstep(.10,.10+w,st)));
    outgoingLight=mix(cord_,vec3(.225,.143,.074),far_);
    outgoingLight*=1.-wrap*(.32+.27*fine*sin(6.2831853*88.*vLay.y));
  }
`;var Q2="textureGrad(uWoodTile,at,clamp(dFdx(g),-px,px)*s,clamp(dFdy(g),-px,px)*s)";if(!Ao.includes(Q2))throw new Error("shore-wood: the read in wood-brush.js has changed");var L0=Ao.replace(Q2,()=>"textureLod(uWoodTile,at,log2(max(1.,px*.76*float(textureSize(uWoodTile,0).x))))");var{sin:Zr,cos:B0,PI:Vs,abs:Go,min:Ct,max:pt,hypot:$s,floor:Vl,sign:pg}=Math,nt=(e,t,n)=>new $(e,t,n),J2={c:[-7.45679827,-22.89040391],axis:[.3278029,-.94474613]},hg=1,vg=2,ep=3,xg=4,tp=5,gg=6,op=7,np=8,rp=9,ap=10,yg=11,wg=[[[.026,-.117],[.125,-.1072],[.226,-.106],[.32,-.1045],[.402,-.074],[.464,-.012],[.4985,.1]],[[.026,-.117],[.123,-.1065],[.221,-.105],[.313,-.1015],[.3925,-.071],[.4535,-.011],[.4862,.1016]],[[.026,-.113],[.1175,-.102],[.21,-.099],[.2965,-.0905],[.3695,-.0555],[.424,.0035],[.458,.1075]],[[.025,-.1025],[.1075,-.09],[.192,-.0855],[.269,-.07],[.332,-.031],[.378,.0255],[.412,.118]],[[.025,-.087],[.0955,-.0715],[.1675,-.0595],[.231,-.034],[.2785,.0105],[.311,.067],[.346,.136]],[[.028,-.06],[.0775,-.0365],[.127,-.01],[.163,.027],[.19,.0675],[.214,.11],[.25,.1635]]],bg={1:[[.985,-.054],[1.046,-.024],[1.098,.016],[1.143,.064],[1.18,.118],[1.211,.18],[1.238,.262]],"-1":[[-1,-.054],[-1.062,-.026],[-1.114,.008],[-1.16,.05],[-1.202,.098],[-1.236,.15],[-1.274,.215]]},Ja=e=>e<=0?0:e>=12?13:e+.5,Sg=[-1,...Array.from({length:11},(e,t)=>(t-5)*.19),1],sp=(e,t,n,o,r)=>t+.5*r*(n-e+r*(2*e-5*t+4*n-o+r*(3*(t-n)+o-e))),Ks=(e,t)=>{if(e<0){let o=Ks(0,t),r=Ks(1,t);return o.map((a,s)=>2*a-r[s])}if(e>12){let o=Ks(12,t),r=Ks(11,t);return o.map((a,s)=>2*a-r[s])}if(e===0||e===12){let o=bg[e?1:-1][t];return[o[0],.0175,o[1]]}let n=wg[Go(e-6)][t];return[Sg[e],n[0],n[1]]},Mg=Array.from({length:7},(e,t)=>Array.from({length:15},(n,o)=>Ks(o-1,t))),ln=(e,t)=>{let n=Ct(12.99999,pt(0,t*13)),o=Ct(11,pt(0,n<1.5?0:Vl(n-.5))),r=Ja(o),a=Ja(o+1),s=a-r,c=(n-r)/s,u=Mg[e],p=(h,i)=>{let m=h?Ja(h)-Ja(h-1):1.5,f=h<12?Ja(h+1)-Ja(h):1.5,d=(u[h+1][i]-u[h][i])/m,x=(u[h+2][i]-u[h+1][i])/f;return(d*f+x*m)/(m+f)};return[0,1,2].map(h=>{let i=u[o+1][h],m=u[o+2][h],f=p(o,h)*s,d=p(o+1,h)*s,x=c*c,v=x*c;return(2*v-3*x+1)*i+(v-2*x+c)*f+(3*x-2*v)*m+(v-x)*d})},Eg=(e,t)=>e<0?ln(0,t).map((n,o)=>2*n-ln(1,t)[o]):e>6?ln(6,t).map((n,o)=>2*n-ln(5,t)[o]):ln(e,t),or=(e,t)=>{let n=Ct(5,Vl(t)),o=t-n,r=[-1,0,1,2].map(a=>Eg(n+a,e));return[0,1,2].map(a=>sp(r[0][a],r[1][a],r[2][a],r[3][a],o))},Xs=(e,t)=>{let o=or(pt(0,e-.004),t),r=or(Ct(1,e+.004),t),a=or(e,pt(0,t-.05)),s=or(e,Ct(6,t+.05)),c=nt(r[0]-o[0],r[2]-o[2],r[1]-o[1]);return nt(s[0]-a[0],s[2]-a[2],s[1]-a[1]).cross(c).normalize().multiplyScalar(-1)},Ul=e=>{let t=0,n=1;for(let o=0;o<24;o++){let r=(t+n)/2;ln(4,r)[0]<e?t=r:n=r}return(t+n)/2},Qr=.027,H0=(e,t,n=Qr)=>{let o=or(e,t),r=Xs(e,t);return nt(o[0]-r.x*n,o[2]-r.y*n,pt(.004,o[1]-r.z*n))},js=e=>{let t=0,n=1;for(let o=0;o<24;o++){let r=(t+n)/2;ln(6,r)[0]<e?t=r:n=r}return ln(6,(t+n)/2)},Dt={x:.48,w:.05,y:.058,t:.0175},ip=[[-.84,.055,.87,.15],[-.8,-.118,.89,-.07]],cp=Dt.y+Dt.t+.018;function lp(e=!1){let{put:t,index:n,mesh:o}=Ma(nt(1,1,1),e,900),[r,a]=J2.c,[s,c]=J2.axis,u=(M,y)=>y?nt(M.x*s-M.z*c,M.y,M.x*c+M.z*s):nt(r+M.x*s-M.z*c,.02+M.y,a+M.x*c+M.z*s),p=(M,y,g,S,w)=>w?n.push(M,g,y,M,S,g):n.push(M,y,g,M,g,S),h=(M,y)=>M*20+y,i=(M,y,g=0)=>{let S=pt(0,Ct(1,(js(pt(-1.2,Ct(1.2,M)))[2]-y)/.2)),w=y<Dt.y-.01?.3*pt(0,1-pt(0,Go(Go(M)-Dt.x)-Dt.w)/.07):0,_=.26*pt(0,Ct(1,(Go(M)-.8)/.25));return pt(.25,1-.38*S-w-_*(.4+.6*S))},m=e?26:46,f=.0062;for(let M of[1,-1])for(let y=0;y<6;y++)for(let g of[0,1]){let S=e?[0,.5,1]:[0,.33,.67,1],w=[],_=g?[...S.map(l=>[l,-Qr-f*.8*(1-l),0]),[1,-Qr-f*.8,1]]:[[0,-.001,1],[0,f-.0014,1],...S.map(l=>[l+(l?0:.02),f*(1-l),0])];for(let[l,z,b]of _){let k=[];for(let T=0;T<=m;T++){let H=T/m,W=H,B=Ct(6,y+l),C=or(W,B),L=Xs(W,B),A=Ct(1,Ct(W,1-W)*14),R=g?z:z*A,D=nt(C[0]+L.x*R,C[2]+L.y*R,pt(g?.003:0,C[1]+L.z*R)),O=nt(0,1,0).addScaledVector(L,-L.y).normalize(),V=g?b?O.clone():L.clone().multiplyScalar(-1):b?O.clone().multiplyScalar(-1).addScaledVector(L,.35):L.clone();V.normalize(),D.z*=M,V.z*=M;let U=C[0],Z=(l-.5)*2,X=$s(...ln(y+1,W).map((Y,re)=>Y-ln(y,W)[re]))/2;k.push(t(u(D),u(V,1),[U,Z*X,b?1:0,h(g?vg:hg,y+(M<0?6:0))],[X,1,1.2,g?i(U,C[2])*(b?.62:1):b?.5:1]))}w.push(k)}for(let l=0;l+1<w.length;l++){if(!g&&l===1)continue;let z=g&&l===w.length-2?M>0:M>0!=!!g;for(let b=0;b<m;b++)p(w[l][b],w[l+1][b],w[l+1][b+1],w[l][b+1],z)}}function d(M,y,g,S,w,{r:_=.004,caps:l=[1,1],shade:z=()=>1,h:b=null}={}){let k=e?1:2,T=4*(k+1),H=[],W=[];for(let D=0;D<=y;D++)W.push(g(D/y));let B=0,C=W.map(([D,O],V)=>{let U=W[pt(0,V-1)][0],Z=W[Ct(y,V+1)][0],X=Z.clone().sub(U).normalize(),Y=O.clone().addScaledVector(X,-O.dot(X)).normalize();return[D,X,Y,X.clone().cross(Y)]}),L=W.reduce((D,O,V)=>D+(V?O[0].distanceTo(W[V-1][0]):0),0),A=(D,O)=>{let[V,U,Z,X]=C[D],[Y,re]=b?b(D/y):[S,w],ae=[],ne=Ct(_,Y*.8,re*.8),Q=O?ne*.45:0;for(let ee=0;ee<4;ee++)for(let se=0;se<=k;se++){let te=(ee+se/k)*Vs/2,oe=[1,-1,-1,1][ee],G=[1,1,-1,-1][ee],I=B0(te),P=Zr(te),q=oe*(Y-ne-Q)+I*ne,j=G*(re-ne-Q)+P*ne,ce=V.clone().addScaledVector(Z,q).addScaledVector(X,j),de=Z.clone().multiplyScalar(I).addScaledVector(X,P).addScaledVector(U,O*.8).normalize();ae.push(t(u(ce),u(de,1),[B-L/2,q,j,M],[Y,re,L/2,z(ce,de)]))}return ae},R=Ct(.0035,L/y*.3);for(let D=0;D<=y;D++)if(D&&(B+=W[D][0].distanceTo(W[D-1][0])),D===0&&l[0])H.push(A(0,-1)),C[0][0]=C[0][0].clone().addScaledVector(C[0][1],R),H.push(A(0,0));else if(D===y&&l[1]){let O=C[y][0].clone();C[y][0]=O.clone().addScaledVector(C[y][1],-R),H.push(A(y,0)),C[y][0]=O,H.push(A(y,1))}else H.push(A(D,0));for(let D=0;D+1<H.length;D++)for(let O=0;O<T;O++)p(H[D][O],H[D][(O+1)%T],H[D+1][(O+1)%T],H[D+1][O]);for(let D of[0,1])if(l[D]){let O=H[D?H.length-1:0],[V,U]=C[D?y:0],Z=U.clone().multiplyScalar(D?1:-1),X=t(u(V),u(Z,1),[(D?1:-1)*L/2,0,0,M],[S,w,L/2,z(V,Z)]);for(let Y=0;Y<T;Y++)D?n.push(X,O[Y],O[(Y+1)%T]):n.push(X,O[(Y+1)%T],O[Y])}}let x=nt(0,0,1),v=nt(0,1,0);{let M=[[-1.293,.292],[-1.288,.24],[-1.27,.18],[-1.236,.092],[-1.18,.008],[-1.1,-.048],[-1,-.084],[-.86,-.112],[-.66,-.138],[-.44,-.158],[-.22,-.172],[0,-.178],[.22,-.172],[.44,-.158],[.66,-.138],[.84,-.114],[.96,-.092],[1.052,-.052],[1.128,.012],[1.194,.102],[1.24,.19],[1.272,.27],[1.29,.335],[1.3,.392]],y=M.length-1,g=_=>{let l=Ct(y-1e-6,_*y),z=Vl(l),b=l-z,k=H=>M[pt(0,Ct(y,H))];return[0,1].map(H=>sp(k(z-1)[H],k(z)[H],k(z+1)[H],k(z+2)[H],b))},S=_=>.026+.012*pt(0,Ct(1,(Go(_)-.8)/.3)),w=_=>{let l=g(pt(0,_-.01)),z=g(Ct(1,_+.01)),b=$s(z[0]-l[0],z[1]-l[1]);return[-(z[1]-l[1])/b,(z[0]-l[0])/b]};d(h(op,0),e?40:70,_=>{let l=g(_),z=w(_),b=S(l[0]);return[nt(l[0]+z[0]*b,l[1]+z[1]*b,0),x]},.0175,.03,{r:.006,h:_=>[.0175+.002*pt(0,Go(_-.5)*2-.93)/.07,S(g(_)[0])]});for(let _ of[1,-1])d(h(op,_>0?1:2),9,l=>{let z=_>0?1:0,b=l*5.9+.05,k=or(z,b);return[nt(k[0]-_*(.04-.006*l),k[2]+.012*(1-l),0),x]},.023,.016,{r:.004,shade:l=>i(l.x,l.y)})}[-.855,-.665,-.475,-.285,-.095,.095,.285,.475,.665,.855].forEach((M,y)=>{let g=Ul(M);d(h(ep,y),e?18:30,S=>{let w=S*2-1,_=Go(w)*5.88,l=H0(g,_,Qr+.0085);if(_<.9){let z=H0(g,.9,Qr+.0085);l.y=pt(l.y,z.y)}return l.z*=pg(w)||1,Go(w)<.02&&(l.z=0),[l,nt(1,0,0)]},.0115,.0062,{r:.003,caps:[0,0],shade:S=>i(S.x,S.y)})}),[[0,.83],[.106,.7],[-.106,.69],[.212,.47],[-.212,.48]].forEach(([M,y],g)=>{let S=w=>-.0585+.078*w*w+.002*Zr(g*2.1);d(h(xg,g),e?6:12,w=>{let _=(w*2-1)*y;return[nt(_+.008*Zr(g*3),S(_),M*(1-.1*(_/y)**2)),x]},.048,.0065,{r:.0035,shade:(w,_)=>i(w.x,w.y+.03)*(_.y<-.3?.5:1)*(1-.22*pt(0,(Go(w.z)-.2)/.06))})});for(let M of[1,-1])d(h(ep,M>0?10:11),e?10:18,y=>{let g=(y*2-1)*.74,S=Ul(g),w=3,_=6;for(let z=0;z<18;z++){let b=(w+_)/2;or(S,b)[2]<.029?w=b:_=b}let l=H0(S,w,Qr+.021);return l.y=.029,l.z*=M,[l,v]},.0125,.0065,{r:.003,shade:y=>i(y.x,y.y)});for(let M of[1,-1]){let y=Ul(M*Dt.x),g=4,S=6;for(let _=0;_<18;_++){let l=(g+S)/2;or(y,l)[2]<Dt.y?g=l:S=l}let w=H0(y,g,Qr+.004).z;d(h(np,M>0?1:0),12,_=>[nt(M*Dt.x,Dt.y+.003*B0((_-.5)*Vs),(_*2-1)*w),nt(1,0,0)],Dt.w,Dt.t,{r:.006,shade:(_,l)=>(l.y<-.3?.42:1)*(1-.34*pt(0,(Go(_.z)-.28)/.13))});for(let _ of[1,-1]){let l=js(M*Dt.x);d(h(np,2+(M>0?2:0)+(_>0?1:0)),6,z=>{let b=z*Vs/2,k=l[2]-Dt.y-.012;return[nt(M*Dt.x,Dt.y+Dt.t+.004+k*(1-B0(b))*.92,_*(w-.004-.07*(1-Zr(b))+.01*z)),nt(1,0,0)]},.0095,.009,{r:.003,h:z=>[.0095,.007+.009*Zr(z*Vs)],shade:()=>.86})}}for(let M of[1,-1]){let y=(g,S,w)=>{let _=g,l=ln(6,_),z=Xs(_,5.9),b=$s(z.x,z.z)||1,k=nt(z.x/b,0,z.z/b);return nt(l[0]+k.x*S,l[2]+w,pt(.012,l[1]+k.z*S)*M)};d(h(tp,M>0?0:1),e?30:54,g=>{let S=Xs(g,5.9),w=$s(S.x,S.z)||1;return[y(g,-.0145,.0275),nt(S.x/w,.12,M*S.z/w)]},.0295,.0265,{r:.007,shade:(g,S)=>{let w=S.z*M<-.3;return S.y<-.4?.5:w?.74:1}}),d(h(gg,M>0?0:1),e?30:54,g=>{let S=Xs(g,5.8),w=$s(S.x,S.z)||1;return[y(g,.0065,-.0165),nt(0,1,0).addScaledVector(nt(S.x/w,0,M*S.z/w),-.12)]},.0125,.0085,{r:.006,shade:(g,S)=>S.y<-.4?.72:1})}for(let[M,y,g]of[[1,.945,1.225],[-1,.93,1.262]]){let S=e?5:9,w=e?4:8,_=b=>pt(.003,js(M*b)[1]-.03),l=(b,k)=>js(M*b)[2]+.03+.008*(1-k*k),z=[];for(let b=0;b<=S;b++){let k=y+(g-y)*b/S,T=[];for(let H=0;H<=w;H++){let W=H/w*2-1,B=b===0?.035*(1-W*W):.035*(1-W*W)*(1-b/S)**2;T.push(t(u(nt(M*(k+B),l(k,W),W*_(k))),u(nt(0,1,.06*W).normalize(),1),[M*(k+B),W*_(k),0,h(rp,M>0?0:1)],[_(k),1,1.3,1-.3*pt(0,Go(W)-.72)/.28]))}z.push(T)}for(let b=0;b<S;b++)for(let k=0;k<w;k++)p(z[b][k],z[b][k+1],z[b+1][k+1],z[b+1][k],M<0);d(h(rp,M>0?2:3),e?6:12,b=>{let k=b*2-1;return[nt(M*(y+.035*(1-k*k)),l(y,k)-.01,k*(_(y)+.006)),v]},.0125,.007,{r:.004,shade:(b,k)=>k.y<-.3?.5:.95})}for(let M of[1,-1]){let g=js(.15),S=g[2]+.054,w=M*(g[1]-.016);d(h(tp,M>0?2:3),4,l=>[nt(.15+(l-.5)*.17,S+.0045,w),x],.023,.0085,{r:.005});let _=l=>{let z=(l-.5)*1.36*Vs;return nt(.15+.024*Zr(z)*(1+.1*Go(l-.5)*2),S+.052-.03*B0(z),w)};d(h(ap,0),e?9:16,l=>[_(l),x],.0052,.0046,{r:.0044}),d(h(ap,1),2,l=>[nt(.15,S+.008+.016*l,w),x],.0064,.0064,{r:.006})}return ip.forEach(([M,y,g,S],w)=>d(h(yg,w),e?9:22,_=>[nt(M+(g-M)*_,cp+.002*Zr(_*3.1),y+(S-y)*_),x],.015,.015,{r:.0145,shade:(_,l)=>l.y<-.5?.55:1,h:_=>{let l=pt(0,Ct(1,(_-.7)/.13)),z=l*l*(3-2*l),b=pt(0,(_-.965)/.035);return[(.0125+.0025*Ct(1,_/.08))*(1-z)+.05*z*(1-.22*b*b),.015*(1-z)+.0052*z]}})),o()}var tr=e=>{let t=String(+e.toFixed(5));return e<0?"("+(/\./.test(t)?t:t+".")+")":/\./.test(t)?t:t+"."},_g=[.17,-.92],fp=L0+`
uniform float uBoatLow, uBoatNone;
float halfBreadth(float x){ float q=max(0.,1.-x*x/1.5876); return .4985*pow(q,.8); }

float shadeInBoat(vec3 at,float kind){
  vec2 lean=vec2(${_g.map(tr)}), wave=.0050*(vec2(bnNoise(at.xz*17.),bnNoise(at.zx*15.+7.))-.5)+.0024*(vec2(bnNoise(at.xz*61.+3.),bnNoise(at.zx*57.+11.))-.5), p=at.xz+wave; float in_=-1.;
  float top=.150+.070*at.x*at.x, up=top-at.y; if(up>.012&&kind!=1.&&kind!=5.&&kind!=9.){ vec2 q=p-lean*up; in_=max(in_,q.y-(halfBreadth(q.x)-.046)); }
  up=${tr(Dt.y+Dt.t)}-at.y; if(up>.030&&kind!=1.){ vec2 q=p-lean*up; in_=max(in_,min(${tr(Dt.w)}-abs(abs(q.x)-${tr(Dt.x)}),halfBreadth(q.x)-abs(q.y))); }
  up=.150+.110*at.x*at.x-at.y; if(up>.030&&kind!=1.&&kind!=5.&&kind!=9.){ vec2 q=p-lean*up; float w=q.y/max(.05,halfBreadth(q.x)); in_=max(in_,abs(q.x)-.935-.035*(1.-w*w)); }
  up=${tr(cp)}-at.y; if(up>.006&&kind!=11.&&kind!=1.){ vec2 q=p-lean*up;
    ${ip.map(([e,t,n,o])=>`{ float f=(q.x-(${tr(e)}))/${tr(n-e)}; if(f>.0&&f<1.) in_=max(in_,mix(.0135,.049,smoothstep(.70,.83,f))-abs(q.y-(${tr(t)})-(${tr(o-t)})*f)); }`).join(`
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
`;var st={c:{value:new $(0,.02,0)},axis:{value:new ke(1,0)},level:{value:.02},heave:{value:0},roll:{value:0},pitch:{value:0},ready:!1};function up(e,t={value:.02}){st.level=t,e.then(n=>{st.c.value.set(n.center[0],.02,n.center[1]);let o=0,r=[1,0];for(let a of n.polygon)for(let s of n.polygon){let c=s[0]-a[0],u=s[1]-a[1],p=c*c+u*u;p>o&&(o=p,r=[c,u])}st.axis.value.set(r[0],r[1]).normalize(),st.ready=!0}).catch(()=>{})}var es=e=>2*Math.PI/e;function dp(e,t=st.level.value){st.heave.value=t-.02+.02*Math.sin(e*es(4.3))+.008*Math.sin(e*es(3.1)+1.3),st.roll.value=.021*Math.sin(e*es(4.7)+.7)+.009*Math.sin(e*es(3.3)),st.pitch.value=.012*Math.sin(e*es(3.9)+2)+.005*Math.sin(e*es(5)+.4)}function mp(e,t,n){t.updateWorldMatrix(!0,!1);let o=n&&X2(t),r={value:t.matrixWorld.clone().invert()},a=e.onBeforeCompile;e.onBeforeCompile=s=>{a&&a.call(e,s),Object.assign(s.uniforms,{uBoatC:st.c,uBoatAxis:st.axis,uBoatHeave:st.heave,uBoatRoll:st.roll,uBoatPitch:st.pitch,uBoatInv:r}),o&&Object.assign(s.uniforms,{uEye:{value:o.eye},uSag:{value:o.sag},uTie:{value:o.tie}}),n||Object.assign(s.uniforms,{uBoatSea:st.level,uWoodTile:Yt,uBoatLow:hr,uBoatNone:vr});let c=o?"varying vec3 vLay;":n?"":"varying vec4 vHull, vOak, vOakHalf; varying vec3 vPlank;";s.vertexShader=c+(o?"attribute vec3 cord; uniform vec3 uEye,uSag,uTie;":n?"":"attribute vec4 oak, oakHalf; uniform float uBoatSea;")+`uniform vec3 uBoatC; uniform vec2 uBoatAxis; uniform float uBoatHeave, uBoatRoll, uBoatPitch; uniform mat4 uBoatInv;
`+s.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
      {
        vec3 wpB = (modelMatrix * vec4(transformed, 1.0)).xyz;
        vec3 rB = wpB - uBoatC;
        vec2 across=vec2(-uBoatAxis.y,uBoatAxis.x);
        vec3 spin=vec3(uBoatRoll*uBoatAxis+uBoatPitch*across,0.).xzy;
        ${o?Y2:n?`
          rB+=(cross(spin,rB)+vec3(0.,uBoatHeave,0.))*(1.-smoothstep(.9,2.4,length(rB.xz)));`:`
          vHull.xy=vec2(dot(rB.xz,uBoatAxis),dot(rB.xz,across));
          vHull.w=rB.y; vOak=oak; vOakHalf=oakHalf;
          { vec3 nB=mat3(modelMatrix)*normal; vPlank=vec3(dot(nB.xz,uBoatAxis),nB.y,dot(nB.xz,across)); }
          rB+=cross(spin,rB)+vec3(0.,uBoatHeave,0.);
          vHull.z=rB.y+uBoatC.y-uBoatSea;
          transformedNormal+=cross(mat3(viewMatrix)*spin,transformedNormal);`}
        transformed = (uBoatInv * vec4(rB + uBoatC, 1.0)).xyz;
      }`),s.fragmentShader=c+(n?"":Ea+fp)+s.fragmentShader.replace("#include <opaque_fragment>",(o?Z2:n?"":"outgoingLight=boatPaint(vOak,vOakHalf,vHull,normalize(vPlank));")+`
#include <opaque_fragment>`)},e.customProgramCacheKey=()=>"boat-worn-"+(o?"mooring":n?"rope":"hull-brushed")}var{sin:nr,cos:C0,PI:zg,abs:D0,min:kg,max:Tg}=Math,An=(e,t,n)=>new $(e,t,n),$l=zg*2,bo={s:[-2.735,2.7],t:.446,top:.342,thick:.058},Rn={t:.335,w:.083,y:[.118,.283]},fo={t:.372,w:.078,y:[.34,.418]},Ln={r:.086,top:.876,foot:-1.25},Bn={r:.097,top:.868,tie:.735},jl={s:.092,t:.052,foot:-1.15},Ho={s:.128,w:.04,y:[.04,.116],t:.7},kr={s:-2.894,w:.146,t:.392,top:.186},hp=200,Kl=150,Xl=100,Ag=()=>{let e=[],[t,n]=bo.s,o=29,r=t,a=Array.from({length:o},(u,p)=>.15+.062*xr(p+3)),s=Array.from({length:o-1},(u,p)=>.007+.01*xr(p+71)),c=(n-t-s.reduce((u,p)=>u+p,0))/a.reduce((u,p)=>u+p,0);return a.forEach((u,p)=>{e.push({s:r+u*c/2,w:u*c/2,k:p}),r+=u*c+(s[p]||0)}),e};function vp(e=!1){let{piece:t,bolt:n,put:o,index:r,mesh:a}=Ma(An(1,1,1),e,hp),[s,c]=at.centre,[u,p]=at.axis,h=An(u,0,p),i=An(-p,0,u),m=An(0,1,0),f=(y,g,S)=>An(s+u*y-p*g,S,c+p*y+u*g),d=1;for(let y of[-1,1])t(d++,f(bo.s[0]+.035,y*Rn.t,(Rn.y[0]+Rn.y[1])/2),f(bo.s[1]-.04,y*Rn.t,(Rn.y[0]+Rn.y[1])/2),m,(Rn.y[1]-Rn.y[0])/2,Rn.w,{rows:14,r:.012,dark:(g,S)=>g>.02?.62:S*y>0?.8:.92});d=10;for(let{s:y,w:g,k:S}of Ag()){let w=z=>xr(S*7+z)-.5,_=bo.top-bo.thick/2+.004*w(1),l=bo.t;t(d++,f(y+.006*w(2),-l+.02*w(3),_+.003*w(4)),f(y-.006*w(2),l+.02*w(5),_-.003*w(4)),h,g,bo.thick/2,{rows:9,r:.009,dark:(z,b,k,T)=>D0(k)>l-.014?.5:(D0(T)>.5?.5:1)*(b>0?.55:1)})}d=50;for(let y of[-1,1]){let g=y<0?.42:-.36,S=(fo.y[0]+fo.y[1])/2;for(let[w,_]of[[bo.s[0]-.012,g-.004],[g+.004,bo.s[1]+.012]]){let l=xr(d*3)-.5;t(d++,f(w,y*fo.t+.006*l,S),f(_,y*fo.t-.006*l,S+.003*l),i,fo.w,(fo.y[1]-fo.y[0])/2,{rows:16,r:.013,dark:(b,k)=>k>.01?.66:1});let z=Math.round((_-w)/.85);for(let b=0;b<z;b++)n(f(w+(_-w)*(b+.5)/z+.05*(xr(d*5+b)-.5),y*fo.t,fo.y[1]-6e-4),m,d*9+b-450)}}d=60;for(let y of[-1,1])for(let g of[-1,1])t(d++,f(y*at.end[0],g*at.end[1],jl.foot),f(y*at.end[0],g*at.end[1],Rn.y[0]+.004),h,jl.s,jl.t,{rows:6,r:.012,dark:(S,w,_)=>_>.52?.62:1});for(let y of[-1,1])t(d++,f(y*Ho.s,-Ho.t-.012*y,(Ho.y[0]+Ho.y[1])/2),f(y*Ho.s,Ho.t-.01*y,(Ho.y[0]+Ho.y[1])/2),h,Ho.w,(Ho.y[1]-Ho.y[0])/2,{rows:9,r:.01,dark:(g,S,w)=>D0(w)<.44?.52:1});let x=60;for(let y of[-1,1])for(let g of[-1,1])n(f(y*(Ho.s+Ho.w-4e-4),g*at.middle,.078),h.clone().multiplyScalar(y),x++);d=66,t(d++,f(bo.s[0]+.023,-.417,.112),f(bo.s[0]+.023,.417,.112),m,.171,.02,{rows:4,r:.006,dark:y=>y>.15?.5:y<-.02?.7:.88}),t(d++,f(kr.s,-kr.t,kr.top-.12),f(kr.s-.008,kr.t-.012,kr.top-.124),h,kr.w,.12,{rows:4,r:.017,wear:1.4,dark:(y,g)=>y>kr.w-.03?.56:g>.02?.74:1}),d=Xl;let v=[[.01,-.006],[-.008,.01]];[-1,1].forEach((y,g)=>t(d++,f(0,y*at.middle,Ln.foot),f(v[g][0],y*at.middle+v[g][1],Ln.top-.02*g),h,Ln.r,Ln.r,{round:!0,taper:.045,rows:14,r:.014,dark:(S,w,_)=>{let l=(Ln.foot+Ln.top)/2+_;return l<.42&&l>.1&&w*y<0?.74:1}}));let[E,M]=at.mooring;t(d++,f(E,M,Ln.foot),f(E-.004,M+.006,Bn.top),h,Bn.r,Bn.r,{round:!0,taper:.03,rows:14,r:.016,dark:(y,g,S)=>{let w=(Ln.foot+Bn.top)/2+S;return D0(w-Bn.tie+.03)<.075?.66:1}});{let g=e?40:76,S=e?5:8,w=Bn.r*.985+.0135*.82,_=2.62,l=Math.atan2(.48-M,2.645-E),z=[],b=0,k=null,T=null;for(let B=0;B<=g;B++){let C=B/g,L=l-C*_*$l,A=An(E+C0(L)*(w+.004*nr(C*40)),M+nr(L)*(w+.004*nr(C*40)),Bn.tie-.003-C*_*.0135*1.92+.004*nr(L*2+1));z.push(A)}{let B=z[g],C=l-_*$l,L=An(C0(C),nr(C),0),A=An(nr(C),-C0(C),0);for(let R=1;R<=10;R++){let D=R/10;z.push(B.clone().addScaledVector(L,.016*nr(D*2.4)).addScaledVector(A,.04*nr(D*1.6)).add(An(0,0,-.19*D*(.45+.55*D))))}}let H=[];z.forEach((B,C)=>{let L=f(B.x,B.y,B.z),A=z[kg(C+1,z.length-1)],R=z[Tg(C-1,0)],D=f(A.x,A.y,A.z).sub(f(R.x,R.y,R.z)).normalize(),O=An(0,0,0);T=(T||m.clone()).addScaledVector(D,-(T||m).dot(D)).normalize(),O.crossVectors(D,T),k&&(b+=L.distanceTo(k)),k=L;let V=C===z.length-1,U=C>z.length-3?1.22:1;for(let Z=0;Z<S;Z++){let X=Z/S*$l,Y=T.clone().multiplyScalar(C0(X)).addScaledVector(O,nr(X));H.push(o(L.clone().addScaledVector(Y,.0135*(V?.55:U)),Y,[b,X,0,Kl],[.0135,.0135,1,C<g?.86:1]))}});for(let B=0;B+1<z.length;B++)for(let C=0;C<S;C++){let L=H[B*S+C],A=H[B*S+(C+1)%S],R=H[(B+1)*S+C],D=H[(B+1)*S+(C+1)%S];r.push(L,A,R,A,D,R)}let W=(z.length-1)*S;for(let B=1;B+1<S;B++)r.push(H[W],H[W+B+1],H[W+B])}return a()}var pp=[.04,-.92],Rg=L0+`
uniform float uPierLow, uPierNone;

float shadeOnBoards(vec2 q,float y){
  const vec2 lean=vec2(${pp[0]},${pp[1].toFixed(3)}); q+=.007*(vec2(bnNoise(q*13.),bnNoise(q.yx*11.+5.))-.5)+.003*(vec2(bnNoise(q*47.),bnNoise(q.yx*43.+5.))-.5);
  float up=${fo.y[1].toFixed(3)}-y,in_=-1.; if(up>.010) in_=min(q.y-(${(fo.t-fo.w).toFixed(4)}+lean.y*up),${(fo.t-fo.w).toFixed(4)}-q.y);

  vec2 a=q-vec2(0.,${at.middle}); float t=clamp(dot(a,lean)/dot(lean,lean),0.,max(0.,${(Ln.top-.02).toFixed(3)}-y)); if(q.y<${at.middle}) in_=max(in_,${Ln.r}-length(a-lean*t));
  a=q-vec2(${at.mooring}); t=clamp(dot(a,lean)/dot(lean,lean),0.,max(0.,${Bn.top.toFixed(3)}-y)); if(q.y<${at.mooring[1]}) in_=max(in_,${Bn.r}+.012*step(abs(t-${(Bn.tie-bo.top-.03).toFixed(3)}),.05)-length(a-lean*t));
  return in_;
}
vec3 pierWood(vec4 o,vec4 h,vec3 n,vec3 at,float sea){
  float id=floor(o.w+.5),px=max(length(dFdx(o.xyz)),length(dFdy(o.xyz))),near=1.-smoothstep(.0012,.0060,px),fine=1.-smoothstep(.0025,.0090,px),soft=max(.0008,.6*px),shade=mix(.42,1.,smoothstep(.2,1.,h.w));
  if(id>${hp-.5}){
    float a=o.z,rust=smoothstep(.52,.58,bnNoise(vec2(cos(a),sin(a))*o.y*150.+id*7.)),rim=smoothstep(.0190,.0200,o.y)*(1.-smoothstep(.0205,.0225,o.y));
    vec3 c=mix(vec3(.088,.070,.054),vec3(.104,.062,.036),rust)*(1.30-.40*smoothstep(.0,.020,o.y)); c=mix(c,vec3(.300,.215,.150),.6*near*smoothstep(.80,.86,dot(normalize(n),normalize(vec3(.62,.64,.45))))*step(o.y,.0180)); return c*(1.-.66*rim);
  }
  if(id>${Kl-.5}&&id<${Kl+.5}){
    float lay=(o.x*150.+o.y*3.)/6.2832,k=fwidth(lay),st=abs(fract(lay)-.5)*2.,far=smoothstep(.22,.60,k),w=max(.03,1.2*k),yarn=bnNoise(vec2(lay*9.+o.y*4.,o.y*7.-o.x*60.));
    float cleft=1.-smoothstep(.10,.10+w,st), back=smoothstep(.52-w,.52+w,st+.13*(yarn-.5)); vec3 c=vec3(.215,.132,.064)*(.84+.32*yarn); c=mix(c,vec3(.370,.250,.135)*(.88+.26*yarn),back*.8); c=mix(c,vec3(.052,.031,.022),cleft*.9);
    return mix(c,vec3(.225,.143,.074),far)*shade;
  }
  bool round_=id>${Xl-.5}&&id<${Xl+9.5}, plank=id>9.5&&id<49.5, kerb=id>49.5&&id<59.5;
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
  if(at.y<${(bo.top+.012).toFixed(3)}&&at.y>${(bo.top-.02).toFixed(3)}||kerb){ float in_=shadeOnBoards(q,at.y); lit*=1.-smoothstep(-soft,soft,in_); }
  c*=mix(vec3(1.),mix(vec3(.560,.545,.690),vec3(1.12,1.08,.99),lit),day);
  if(plank) c*=1.-.55*step(.5,n.y)*(1.-smoothstep(.006-soft,.006+soft,${(fo.t-fo.w).toFixed(4)}-abs(q.y)+.006*(slow-.5)));


  float low=(round_?smoothstep(.46,.20,at.y):smoothstep(.30,.10,at.y))+.35*(1.-h.w)+.25*smoothstep(.2,.9,-n.z),moss=smoothstep(.70,.72+soft*3.,bnNoise(vec2(o.x*5.,s*37.)+id)*.50+rag*.22+.42*low)*step(n.y,.35)*(1.-end);
  c=mix(c,vec3(.150,.168,.056)*(.75+.5*rag),moss*.50*fine);

  float soak=at.y-sea+.040*(coarse-.5)+.012*(rag-.5),tall=round_?.135:.082,k=soft+.0015,wet=1.-smoothstep(tall-k,tall+k,soak);
  c=mix(c,silver*1.24,.55*(1.-smoothstep(tall+.013-k,tall+.013+k,soak))*(1.-wet)*smoothstep(.36,.42,slow));
  c=mix(c,c*vec3(.50,.52,.53),wet); float weed=1.-smoothstep(tall*.46-k,tall*.46+k,soak+.050*(bnNoise(vec2(s*24.,id))-.5)); c=mix(c,mix(vec3(.085,.105,.048),vec3(.165,.190,.066),smoothstep(.50,.56,rag)),weed*.78);
  c=mix(c,vec3(.200,.225,.215),near*(1.-smoothstep(.0012,.0030,abs(at.y-sea-.010-.004*(coarse-.5))))*smoothstep(.40,.46,slow)*.7);
  return c*shade;
}
`;function xp(e,t){let n=e.onBeforeCompile;e.onBeforeCompile=o=>{n.call(e,o),Object.assign(o.uniforms,{uPierSea:t,uWoodTile:Yt,uPierLow:hr,uPierNone:vr}),o.vertexShader=`attribute vec4 oak, oakHalf; varying vec4 vOak, vOakHalf;
`+o.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vOak=oak; vOakHalf=oakHalf;`),o.fragmentShader=`uniform float uPierSea; varying vec4 vOak, vOakHalf;
`+Yf+Ea+Rg+o.fragmentShader.replace("#include <opaque_fragment>",`outgoingLight=pierWood(vOak,vOakHalf,vSceneNormal,vSceneWorld,uPierSea);
#include <opaque_fragment>`)},e.customProgramCacheKey=()=>"pier-brushed"}function gp(e,t){let{geometry:n}=e,{position:o,normal:r}=n.attributes;e.updateWorldMatrix(!0,!1);let a=e.matrixWorld.elements;if(Math.abs(a[1])+Math.abs(a[9])+Math.abs(a[4])+Math.abs(a[6])>.001||a[5]<=0)return;let s=1.538,c=.31,u=s+c,p=0;for(let h=0;h<o.count;h++){let i=o.getY(h)*a[5]+a[13];if(i>u||i<s-.002)continue;let m=o.getX(h)*a[0]+o.getZ(h)*a[8]+a[12],f=o.getX(h)*a[2]+o.getZ(h)*a[10]+a[14],d=s-t(m,f)+.045;if(!(d<=0||d>.61)){if(o.setY(h,o.getY(h)-d*(u-i)/(c*a[5])),r){let x=r.getX(h),v=r.getY(h)/(1+d/c),E=r.getZ(h),M=1/Math.max(1e-4,Math.sqrt(x*x+v*v+E*E));r.setXYZ(h,x*M,v*M,E*M)}p++}}return p&&(o.needsUpdate=!0,r&&(r.needsUpdate=!0),n.boundingBox=null,n.computeBoundingSphere()),p}function yp(e,t,n,o,r,a){let s=e.position,c=e._root3q,u=o.elements,p=s.array,h=c.array;if(!(p instanceof Int16Array&&s.normalized&&h instanceof Int16Array))return()=>null;let i=s.isInterleavedBufferAttribute?s.data.stride:s.itemSize,m=s.offset||0,f=n.x/32767,d=n.y/32767,x=n.z/32767,v=u[0]/32767,E=u[5]/32767,M=u[10]/32767,y=r<=2.04?[2.04]:[1,4,8];function g(S,w,_,l,z,b,k){for(let T=S;T<w;T++){let H=t[T],W=t[T+1];if(H===W)continue;let B=h[H*4+3]*(8/32767);if(!B)continue;let C=u[12]+h[H*4]*v,L=u[13]+h[H*4+1]*E,A=u[14]+h[H*4+2]*M,R=(h[4*H]+32768>>11)*32+(h[4*H+2]+32768>>11),D=_[R];if(!D){D=new Float64Array(2+y.length*4);for(let ae=0;ae<D.length;ae+=2)D[ae]=1/0,D[ae+1]=-1/0;_[R]=D,D.number=l.push(D)-1}k[T-S]=D.number,z[0]=Math.min(z[0],C),z[2]=Math.min(z[2],A),b[0]=Math.max(b[0],C),b[2]=Math.max(b[2],A);let O=0,V=0,U=0,Z=0,X=0,Y=0;for(let ae=H*i+m,ne=W*i+m;ae<ne;ae+=i){let Q=p[ae],ee=p[ae+2];O=Math.min(O,Q),V=Math.max(V,Q),U=Math.min(U,ee),Z=Math.max(Z,ee);let se=p[ae+1];X=Math.min(X,se),Y=Math.max(Y,se)}let re=d*Math.min(1,B);D[0]=Math.min(D[0],L+X*re),D[1]=Math.max(D[1],L+Y*re);for(let ae=0;ae<y.length;ae++){let ne=Math.min(B,y[ae]),Q=2+ae*4;D[Q]=Math.min(D[Q],C+O*f*ne),D[Q+1]=Math.max(D[Q+1],C+V*f*ne),D[Q+2]=Math.min(D[Q+2],A+U*x*ne),D[Q+3]=Math.max(D[Q+3],A+Z*x*ne)}}}return(S,w)=>{let _=[],l=y.map(()=>[]),z=[1/0,0,1/0],b=[-1/0,0,-1/0],k=new Uint16Array(w-S);g(S,w,[],_,z,b,k);for(let T of _)for(let H=0;H<y.length;H++){let W=new tt,B=2+H*4;W.min.set(T[B]-.39,T[0]-.19,T[B+2]-.39),W.max.set(T[B+1]+.39,T[1]+.02,T[B+3]+.39),l[H].push(W)}return{min:z,max:b,groups:l,knobs:a,tileOf:k}}}var wp={path_shale:.08,path_grass:.07,rod_fittings:.08},Ys=[],ts=new ko;function bp(e){return Ys.length=0,e.traverse(t=>{t.isMesh&&(wp[t.name]||t.userData.within)&&Ys.push(t)}),Ys}function Yl(e,t,n){let o=e.geometry;return o.boundingSphere||o.computeBoundingSphere(),ts.copy(o.boundingSphere).applyMatrix4(e.matrixWorld),e.userData.within?Math.hypot(ts.center.x-t.x,ts.center.z-t.z)-ts.radius>e.userData.within:ts.center.distanceTo(t)-ts.radius>wp[e.name]*n}function Sp(e,t,n,o=()=>null,r=()=>[],a=null,s=()=>null,c=()=>null){let u=new ze,p=new eo,h=[],i=new ze,m=new eo,f=new $,d=new ke,x=0,v=[];function E(l,z,b,k){let T=v[x-1]||={at:new ze().makeScale(0,0,0),look:null,block:null,bank:null,n:0};return z&&T.look&&T.at.equals(l)&&T.block===b&&T.bank===k&&(!b||b.solid)||(T.n++,T.at.copy(l),T.look=z,T.block=b,T.bank=k),T.n}let M=Ui(new ze);function y(){for(;h.length;)h.pop().isolaOccluded=!1}function g(l,z=!1){if(a)for(let b of a.bodies)b.mesh.isolaRanges=!z&&l>0&&b.shown?.[l-1]||null;for(let b of t)b.mesh.isolaRanges=l>0&&b.runs?.[l-1]?.live?b.runs[l-1]:null}let S=e.onBeforeRender,w=e.onAfterShadows,_=e.onAfterRender;return e.onBeforeRender=function(l,z,b){S.apply(this,arguments),x++;let k=n.bladeView!==!1&&!n.lodRangeOff&&b.isPerspectiveCamera&&!b.isArrayCamera;k&&p.setFromProjectionMatrix(u.multiplyMatrices(b.projectionMatrix,b.matrixWorldInverse));let T=k&&n.houseHides!==!1?o(b):null,H=k&&n.bankHides!==!1?c(b):null,W=H?T?{hides:A=>H.hides(A)||T.hides(A)}:H:T,B=k&&a?s(b):null,C=E(u,k,T,H);for(let A of t){let{mesh:R,c:D,width:O}=A;if(!D.cells)continue;let V=(A.runs||=[])[x-1]||={starts:new Int32Array(D.cells.first.length),counts:new Int32Array(D.cells.first.length),count:0,live:!1};if(V.live=!n.lodRangeOff,!V.live||!R.visible||R.isolaOccluded)continue;let U=D.cells.groups[O];(V.sight!==C||V.boxes!==U||V.culled!==R.frustumCulled||!Tu(V.pass,A.pass))&&(Au(A,U,k&&R.frustumCulled?p:null,R.frustumCulled?W:null,V),V.sight=C,V.boxes=U,V.culled=R.frustumCulled,V.pass=A.pass),!V.count&&k&&R.frustumCulled&&(R.isolaOccluded=!0,h.push(R))}let L=null;if(a)for(let A of a.bodies){let{mesh:R}=A,D=A.shown||=[];k&&A.frame&&A.frame!==L&&(L=A.frame,m.setFromProjectionMatrix(i.copy(A.frame).invert().premultiply(u)),l?.getDrawingBufferSize&&n.roomLevels!==!1?(f.setFromMatrixPosition(b.matrixWorld).applyMatrix4(A.frame),f.grain=Lu.px/(.5*b.projectionMatrix.elements[5]*l.getDrawingBufferSize(d).y)):f.grain=0),k&&R.userData.early&&R.visible&&R.onBeforeRender(l,z,b);let O=k&&n.bodyRuns!==!1&&R.visible&&!R.isolaOccluded?a.pass(A,x-1,A.frame?m:p,A.indoors?B:A.house&&T?.solid?n.houseSelf===!1?null:T.self||null:T,A.frame?f:null,B||T&&!T.solid?0:C):null;D[x-1]=O,O&&!O.count&&(R.isolaOccluded=!0,h.push(R))}if(k&&Ys.length&&l?.getDrawingBufferSize&&n.faint!==!1){f.setFromMatrixPosition(b.matrixWorld);let A=.5*Math.abs(b.projectionMatrix.elements[5])*(l.getRenderTarget()?.height||l.getDrawingBufferSize(d).y);for(let R of Ys)R.visible&&!R.isolaOccluded&&Yl(R,f,A)&&(R.isolaOccluded=!0,h.push(R))}if(T?.solid)for(let{mesh:A,drift:R}of r())A.visible&&!A.isolaOccluded&&A.geometry.boundingBox&&T.hides(M.local(A,R))&&(A.isolaOccluded=!0,h.push(A));g(x,!0)},e.onAfterShadows=function(){y(),g(x),w&&w.apply(this,arguments)},e.onAfterRender=function(){_&&_.apply(this,arguments),x=Math.max(0,x-1),g(x)},()=>{y(),x=0,g(0)}}var Lg=e=>e!==0&&(e&1)===0,Mp=(e,t)=>e?t?Math.max(2,e&-2):e|1:0,Ep=(e,t,n)=>(e===4||e===6)&&t.length===(e-2)*3&&n.startsWith(t.join()+",");function _p(e,t,n,o,r,a){if(e.getY(t+n-1)===e.getY(t)&&e.getX(t+n-1)===e.getX(t))return 0;let s=o+Math.min(e.getY(t),e.getY(t+1))*a.y-r;if(!(s>.05&&s<.8))return 0;for(let c=t;c<t+2;c++)e.setY(c,e.getY(c)-(s+.02)/a.y);return s}function zp(e,t,n,o,r){let a=1/0,s=-1/0;for(let u=t;u<t+n;u++){let p=e.getY(u);p<a&&(a=p),p>s&&(s=p)}let c=o+a*r;return c>.03&&c<1&&(s-a)*r>.02?c+.02:0}function kp(e,t,n,o,r){if(!(o>.05&&o<1))return 0;let a=1/0,s=-1/0;for(let c=t;c<t+n;c++){let u=e.getY(c);u<a&&(a=u),u>s&&(s=u)}if(o+a*r>.06||(s-a)*r<.02)return 0;for(let c=t;c<t+n;c++)e.setY(c,e.getY(c)+o/r);return o}function Tp(e,t,n){let o=r=>Math.max(-32767,Math.min(32767,Math.round(r)));for(let r=0;r<t.length;r++){let a=3*(t[r]+n[r]-2),s=a+3,c=a-6,u=a-3,p=0,h=0;for(let m=0;m<3;m++){let f=e[a+m]+e[s+m]-e[c+m]-e[u+m],d=e[s+m]-e[a+m];p+=f*f/4,h+=d*d}let i=Math.min(.8,.9*Math.sqrt(h)/Math.max(1,Math.sqrt(p)));for(let m=0;m<3;m++){let f=(e[a+m]+e[s+m])/2,d=f+i*(f-(e[c+m]+e[u+m])/2),x=.03*(e[s+m]-e[a+m]);e[a+m]=o(d-x),e[s+m]=o(d+x)}}}var Bg=.27,Hg=.23,Zl=.22;function Ap(e,t,n,o){let r=0,a=[0,0,0,0];for(let s=n;s<o;){if(!Lg(t[s*4+3])){s++;continue}let c=s*3;s+=8;let u=0,p=0,h=!1,i=0,m=0,f=0,d=0,x=0,v=0;for(let S=0;S<4;S++){let w=c+S*6,_=e[w+3]-e[w],l=e[w+4]-e[w+1],z=e[w+5]-e[w+2],b=(e[w]+e[w+3])/2,k=(e[w+1]+e[w+4])/2,T=(e[w+2]+e[w+5])/2;a[S]=Math.sqrt(_*_+l*l+z*z),a[S]>p&&(p=a[S]),S&&(u+=Math.sqrt((b-d)**2+(k-x)**2+(T-v)**2),_*i+l*m+z*f<0&&(h=!0)),i=_,m=l,f=z,d=b,x=k,v=T}if(!u||!h&&p<=Bg*u&&a[3]<=Zl*1.6*p)continue;r++;let E=Math.min(1,Hg*u/p),M=0,y=0,g=0;for(let S=0;S<4;S++){let w=c+S*6,_=(e[w+3]-e[w])*M+(e[w+4]-e[w+1])*y+(e[w+5]-e[w+2])*g<0?-1:1,l=_*.5*E*(S===3&&a[3]>Zl*p?Zl*p/a[3]:1);for(let z=0;z<3;z++){let b=(e[w+z]+e[w+z+3])/2,k=l*(e[w+z+3]-e[w+z]);e[w+z]=Math.round(b-k),e[w+z+3]=Math.round(b+k)}M=e[w+3]-e[w],y=e[w+4]-e[w+1],g=e[w+5]-e[w+2]}}return r}async function Rp(e,t,n,o){let r=new Uint32Array(e.count+1),a=new Uint16Array(e.count),s=0;for(let c=0;c<e.count;c++){c&&!(c&16383)&&await o();let u=e.getX(c);r[c+1]=r[c]+u,a[c]=Math.round(t.getX(c)*65535),(!n||a[c]<32768||a[c]===65535)&&(s+=u)}return{fileStart:r,bph:a,capacity:s}}async function Lp(e,t,n,o,r=!1){let a=e.position,s=e.color,c=e._height4;if(Object.keys(e).length!==3||!a?.normalized||!s?.normalized||!c?.normalized||a.itemSize!==3||s.itemSize!==3||c.itemSize!==4||a.data?.stride!==4||s.data?.stride!==4||a.offset||s.offset||c.isInterleavedBufferAttribute||a.count!==s.count||a.count!==c.count||!(a.array instanceof Int16Array&&s.array instanceof Uint8Array&&c.array instanceof Uint8Array))return null;let u=a.array,p=s.array,h=c.array,i=t.length-1,m=t[i],f=r||m===a.count,d=f?u:new Int16Array(3*m),x=f?p:new Uint8Array(4*m);function v(E,M){let y=3*t[E],g=4*t[E];for(let S=E;S<M;S++){let w=4*t[S+1];for(let _=4*n[S];g<w;_+=4)d[y++]=u[_],d[y++]=u[_+1],d[y++]=u[_+2],x[g++]=p[_],x[g++]=p[_+1],x[g++]=p[_+2],x[g++]=h[_]}}for(let E=0;E<i;E+=8192)E&&await o(),v(E,Math.min(E+8192,i));return{position:new ge(d.subarray(0,3*m),3,!0),paint(E,M,y){let g=new Ef(x.subarray(4*M,4*y),4);E.setAttribute("color",new ds(g,3,0,!0)),E.setAttribute("_height4",new ds(g,1,3,!0))}}}var Cg=2.823529411764706,Dg=2,Wg=130,Ql=e=>(e=Math.imul(e^e>>>15,739982445),e=Math.imul(e^e>>>12,695872825),((e^e>>>15)>>>0)/4294967296);function Bp(e,t,n=0,o=65536){let{nb:r,cnt:a,pat:s,root:c,phase:u,pos:p,hf:h,col:i}=e,m=new Uint32Array(r+1),f=new Map,d=new Map;for(let S=0;S<r;S++)m[S+1]=m[S]+a[S];let x=S=>s[S]*16+a[S],v=(S,w)=>(S+512)*1024+w+512,E=S=>[c[S*3]*1,c[S*3+2]*.68];for(let S=0;S<r;S++)if(u[S]<t){let[w,_]=E(S),l=v(Math.floor(w/256),Math.floor(_/256)),z=f.get(l);z||f.set(l,z=[]),z.push(S),z=d.get(x(S)),z||d.set(x(S),z=[]),z.push(S)}let M=new Float32Array(r);for(let S=0;S<r;S++)if(u[S]<t){let w=255;for(let _=m[S];_<m[S+1];_++)w=Math.min(w,h[_*4]);M[S]=w*Cg}let y=(S,w,_)=>{let l=c[S*3+1]*.033,z=Math.floor(w/256),b=Math.floor(_/256),k=0,T=0;for(let H=z-1;H<=z+1;H++)for(let W=b-1;W<=b+1;W++)for(let B of f.get(v(H,W))||[]){if(M[B]>600)continue;let C=c[B*3]*1-w,L=c[B*3+2]*.68-_,A=1/(C*C+L*L+900);k+=A*(c[B*3+1]*.033-M[B]),T+=A}return T?l-k/T:0},g=0;for(let S=0;S<r;S++){if(u[S]<t||u[S]>=o)continue;let[w,_]=E(S),l=Ql(n+S),z=Ql(n+S+1540483477),b=l*6.283185307179586,k=380+380*z,T=w+k*Math.cos(b),H=_+k*Math.sin(b),W=x(S),B=-1,C=1/0,L=Math.floor(T/256),A=Math.floor(H/256),R=y(S,w,_);if(R>Wg)continue;for(let Y=0;Y<=3&&(Y-1)*256<C;Y++)for(let re=L-Y;re<=L+Y;re++)for(let ae=A-Y;ae<=A+Y;ae++)if(Math.max(Math.abs(re-L),Math.abs(ae-A))===Y)for(let ne of f.get(v(re,ae))||[]){if(x(ne)!==W)continue;let Q=Math.hypot(c[ne*3]*1-T,c[ne*3+2]*.68-H)+Dg*Math.abs(M[ne]-R);Q<C&&(C=Q,B=ne)}if(B<0){let Y=d.get(W);if(!Y)continue;B=Y[Math.floor(z*Y.length)]}let D=(Ql(n+S+461845907)-.5)*.9,O=Math.cos(D),V=Math.sin(D),U=m[S]*4,Z=m[B]*4,X=a[S]*4;for(let Y=0;Y<X;Y+=4){let re=p[Z+Y],ae=p[Z+Y+2];p[U+Y]=Math.round(O*re+V*ae),p[U+Y+1]=p[Z+Y+1],p[U+Y+2]=Math.round(O*ae-V*re),h[U+Y]=h[Z+Y],i[U+Y]=i[Z+Y],i[U+Y+1]=i[Z+Y+1],i[U+Y+2]=i[Z+Y+2]}g++}return g}var o1="ISOLA_meadow_codec",Pg=843271497,e1=11,W0=1<<e1,Hp=1<<23,P0=64,t1=P0+88,Fg=0,Ng=1,Og=11,Ig=12,qg=13,Gg=14,Ug=24,Pp=32,Fp=Pp+128,Np=Fp+64,Op=Np+48,Cp=Op+8;var Dp=e=>e>>>1^-(e&1),Vg=255/720,Ip=8192,q0=32768,$g=e=>{let t=Math.imul(e^e>>>16^1013904242,73244475);return t=Math.imul(t^t>>>15,739982445),t^=t>>>14,(t>>>8)%65535};function F0(e,t,n){e[t]=n-.5,e[t+1]=n+.5}function O0(e,t,n,o){return Math.round((n-(e[t]+e[t+1])*.5)*o)}function N0(e,t,n,o,r){let a=O0(e,t,n,r),s=n-.5-a*o,c=n+.5-a*o,u=s>e[t]?s:e[t],p=c<e[t+1]?c:e[t+1];return u<p?(e[t]=u,e[t+1]=p,!0):(e[t]=s,e[t+1]=c,!1)}var jg=(e,t)=>e>>t&1&&e>>t+1===0;function Jl(e,t,n,o,r,a,s){let c=new Float64Array(2),u=!1;for(let p=0;p<n;p++){if(jg(s,p))continue;if(!u){F0(c,0,e[(t+p)*4+o]),u=!0;continue}let h=e[(t+p)*4+o],i=O0(c,0,h,a),m=Math.round(i*r+c[0]),f=Math.round(i*r+c[1]);if(h!==m&&(h!==f||f===m)||!N0(c,0,h,r,a))return 0}return 1}function Kg(e,t,n){let o=255;for(let a=0;a<n;a++)e[(t+a)*4]<o&&(o=e[(t+a)*4]);let r=0;for(let a=0;a<n;a++)e[(t+a)*4]===o&&(r|=1<<a);return r}function Xg(e,t,n,o){let{nb:r,cnt:a,pat:s,root:c}=n,u=0,p=0,h=0;for(let m=0;m<r;m++){if(o.upTo&&n.phase[m]>=o.upTo)continue;let f=a[m]=e.res(Fg,8,a[m]);s[m]=e.res(Ng+(f<9?f:9),0,s[m]),u=c[m*3]=e.res(Og,u,c[m*3]),p=c[m*3+1]=e.res(Ig,p,c[m*3+1]),h=c[m*3+2]=e.res(qg,h,c[m*3+2])}let i=new Uint32Array(r+1);for(let m=0;m<r;m++)i[m+1]=i[m]+a[m];Wp(e,n,o,i,!0),t&&Wp(t,n,o,i,!1)}function Wp(e,t,n,o,r){let{nb:a,cnt:s,pat:c,phase:u,pos:p,hf:h,col:i}=t,m=e.enc,f=n.w,d=n.cw,x=n.cs,v=[n.step[0],n.step[2],n.step[1]],E=v.map(b=>1/b),M=new Float64Array(24),y=new Float64Array(32),g=new Float64Array(6),S=new Float64Array(3),w=[];for(let b of Object.keys(f)){let k=new Float64Array(256);f[b].forEach((T,H)=>{T&&T.forEach((W,B)=>W.forEach((C,L)=>{k[(H*4+B)*8+L]=C}))}),w[b]=k}let _=128,l=128,z=128;for(let b=0;b<a;b++){if(u[b]<Ip!==r)continue;let k=o[b],T=s[b],H=c[b],W=H===0&&T===8?0:1,B=w[H],C=d[H],L=e.res(Gg+(T<9?T:9),3,m?Kg(h,k,T):0),A=e.res(Ug+W,5,m?Jl(p,k,T,0,v[0],E[0],L)|Jl(p,k,T,1,v[1],E[1],L)<<1|Jl(p,k,T,2,v[2],E[2],L)<<2:0),R=0,D=0,O=0,V=!1;for(let X=0;X<T;X++){let Y=(k+X)*4,re=L>>X&1,ae=re&&L>>X+1===0,ne=Pp+(W*8+(X<7?X:7))*8;if(ae)p[Y]=e.res(ne+6,-R,p[Y]),p[Y+2]=e.res(ne+6,-O,p[Y+2]),p[Y+1]=e.res(ne+6,-D,p[Y+1]);else{if(X===0)S[0]=0,S[1]=0,S[2]=0;else if(B){let te=M[0],oe=M[1],G=M[2],I=X*32;for(let P=1;P<X;P++){let q=y[P*4],j=y[P*4+1],ce=y[P*4+2],de=B[I+P-1],pe=B[I+8+P-1];te+=de*q-pe*ce,G+=de*ce+pe*q,oe+=B[I+16+P-1]*j+B[I+24+P-1]*y[P*4+3]}S[0]=te,S[1]=oe,S[2]=G}else S[0]=M[(X-1)*3],S[1]=M[(X-1)*3+1],S[2]=M[(X-1)*3+2];for(let te=0;te<3;te++){let oe=Y+te;if(V&&A>>te&1){let G=v[te],I=e.res(ne+3+te,O0(g,te*2,S[te],E[te]),m?O0(g,te*2,p[oe],E[te]):0),P=I*G+g[te*2],q=I*G+g[te*2+1],j=Math.round(P),ce=Math.round(q);if(j===ce)p[oe]=j;else{let de=(j+.5-P)/(q-P),pe=de<0?0:de>=1?7:Math.floor(de*8);p[oe]=j+e.res(Op+pe,0,p[oe]-j)}}else p[oe]=e.res(ne+te,Math.round(S[te]),p[oe])}}let Q=p[Y],ee=p[Y+1],se=p[Y+2];if(M[X*3]=Q,M[X*3+1]=ee,M[X*3+2]=se,X){let te=Q-M[0],oe=se-M[2];y[X*4]=te,y[X*4+1]=ee-M[1],y[X*4+2]=oe,y[X*4+3]=Math.sqrt(te*te+oe*oe)}re&&(R+=Q,D+=ee,O+=se),!ae&&(V?(A&1&&N0(g,0,Q,v[0],E[0]),A&2&&N0(g,2,ee,v[1],E[1]),A&4&&N0(g,4,se,v[2],E[2])):(F0(g,0,Q),F0(g,2,ee),F0(g,4,se),V=!0))}let U=-1;for(let X=0;X<T;X++){let Y=(k+X)*4,re=L>>X&1,ae=Fp+(W*8+(X<7?X:7))*4,ne;if(re&&U>=0)ne=e.res(ae,U,h[Y]);else{let Q=-1,ee=-1;for(let te=X-1;te>=0;te--){let oe=h[(k+te)*4];if(oe>0&&oe<255){Q=te;break}ee<0&&(ee=te)}let se=Q>=0?1:2;if(Q<0&&(Q=ee),Q>=0){let te=Math.round(h[(k+Q)*4]+Vg*(M[X*3+1]-M[Q*3+1]));te=te<0?0:te>255?255:te,ne=e.res(ae+se,te,h[Y])}else ne=e.res(ae+3,0,h[Y])}h[Y]=ne,re&&U<0&&(U=ne)}let Z=k*4;for(let X=0;X<T;X++){let Y=(k+X)*4,re=W*8+(X<7?X:7),ae=Np+re*3,ne=C&&C[X],Q,ee,se;if(X===0)Q=l,ee=_,se=z;else if(ne){let q=i[Z],j=i[Z+1],ce=i[Z+2],de=ne[0],pe=ne[1],K=ne[2];ee=q+de[X-1],Q=j+pe[X-1],se=ce+K[X-1];for(let ie=1;ie<X;ie++){let ue=Z+ie*4;ee+=de[ie-1]*(i[ue]-q),Q+=pe[ie-1]*(i[ue+1]-j),se+=K[ie-1]*(i[ue+2]-ce)}}else ee=i[Y-4],Q=i[Y-3],se=i[Y-2];let te=e.res(ae+1,Math.round(Q),i[Y+1]),oe=te-Q,G=x[re],I=e.res(ae,Math.round(ee+G[0]*oe),i[Y]),P=e.res(ae+2,Math.round(se+G[1]*oe),i[Y+2]);i[Y]=I,i[Y+1]=te,i[Y+2]=P,X===0&&(_=I,l=te,z=P)}}}function qp(e){let t=0,n=()=>{let s=0,c=0,u;do u=e[t++],s+=(u&127)*2**c,c+=7;while(u&128);return s},o=new Uint32Array(Cp*t1),r=new Uint8Array(Cp*W0),a=n();for(let s=0;s<a;s++){let c=n(),u=n(),p=0,h=0;for(let i=0;i<u;i++){p+=n();let m=n();o[c*t1+p]=m|h<<16,r.fill(p,c*W0+h,c*W0+h+m),h+=m}}return{fc:o,lut:r}}var I0=class{constructor(t,n,o){this.enc=!1,this.fc=t.fc,this.lut=t.lut,this.buf=n,this.p=4,this.x=(n[0]|n[1]<<8|n[2]<<16|n[3]<<24)>>>0,this.bits=o,this.bp=0,this.acc=0,this.nacc=0}raw(t){for(;this.nacc<t;)this.acc|=(this.bits[this.bp++]|0)<<this.nacc,this.nacc+=8;let n=this.acc&(1<<t)-1;return this.acc>>>=t,this.nacc-=t,n}res(t,n){let o=this.x,r=o&W0-1,a=this.lut[t<<e1|r],s=this.fc[t*t1+a];if(o=(s&65535)*(o>>>e1)+r-(s>>>16),o<Hp){let p=this.buf;do o=(o<<8|p[this.p++])>>>0;while(o<Hp)}if(this.x=o,a<P0)return n+Dp(a);let c=a-P0,u=c>>2;return n+Dp(((4|c&3)<<u|this.raw(u))+P0-4)}};function Gp(e){let t=e instanceof Uint8Array?e:new Uint8Array(e),n=new DataView(t.buffer,t.byteOffset,t.byteLength);if(n.getUint32(0,!0)!==Pg)throw new Error("meadow codec: not a packed meadow (or an older one)");let o=n.getUint32(4,!0),r=JSON.parse(new TextDecoder().decode(t.subarray(8,8+o)));return r.body=8+o,r}function Yg(e,t){return{nb:e,nv:t,cnt:new Uint8Array(e),pat:new Uint8Array(e),root:new Int16Array(e*3),phase:new Uint16Array(e),pos:new Int16Array(t*4),hf:new Uint8Array(t*4),col:new Uint8Array(t*4)}}function Up(e,t,n,o,r,a=!1){let s=Yg(n.nb,n.nv);for(let c=0;c<n.nb;c++)s.phase[c]=$g(n.b0+c);return Xg(new I0(e,o.rans,o.bits),r?new I0(e,r.rans,r.bits):null,s,t),a&&!r&&Bp(s,Ip,n.b0,a===!0?65536:a),Zg(s)}var Vp={position:[4,2,"v"],height:[4,1,"v"],color:[4,1,"v"],root:[4,2,"b"],phase:[2,2,"b"],count:[4,1,"b"],pattern:[4,1,"b"]};function Zg(e){let{nb:t}=e,n=new Int16Array(t*4),o=new Uint16Array(t*2),r=new Uint8Array(t*4),a=new Uint8Array(t*4);for(let s=0;s<t;s++)n[s*4]=e.root[s*3],n[s*4+1]=e.root[s*3+1],n[s*4+2]=e.root[s*3+2],o[s*2]=e.phase[s],r[s*4]=e.cnt[s],a[s*4]=e.pat[s];return{position:e.pos.buffer,height:e.hf.buffer,color:e.col.buffer,root:n.buffer,phase:o.buffer,count:r.buffer,pattern:a.buffer}}function n1(e,t,n,o){let r=t instanceof Uint8Array?t:new Uint8Array(t),a=e.body+e.tablesLength+o.a,s={rans:r.subarray(a,a+o.aRans),bits:r.subarray(a+o.aRans,a+o.aRans+o.aBits)},c=null;if(n){let u=n instanceof Uint8Array?n:new Uint8Array(n);c={rans:u.subarray(o.b,o.b+o.bRans),bits:u.subarray(o.b+o.bRans,o.b+o.bRans+o.bBits)}}return{a:s,b:c}}function r1(e,t){return(t instanceof Uint8Array?t:new Uint8Array(t)).subarray(e.body,e.body+e.tablesLength)}async function $p({o:e,mat:t,name:n,table:o,meshes:r,homeInverse:a,groundY:s,ground:c,footprint:u,half:p,maxWidth:h,knobs:i,rootQuant:m,windify:f,breathe:d,expanded:x}){let v=e.geometry,E=o.geometry||o.children[0]?.geometry,M=v.userData||{};qt({type:"stage",stage:"expanding"});let y=M.patterns||[],g={root:E.attributes.position,col:E.attributes.color||null,ph:E.attributes._phase,cnt:E.attributes._count,pat:E.attributes._pattern},S=!!v.attributes.color,w=g.root.count,_=v.attributes.position.count,l=performance.now();o.updateWorldMatrix(!0,!1);let z=(o.geometry?o:o.children[0]).matrixWorld,b=new $,k=Uint16Array.from({length:w},(K,ie)=>g.pat.getX(ie)),T=y.map(K=>K.join()===Gi),H=y.map(K=>K.length/3),W=y.map(K=>K.join()===Gi?Mu:K),B=wu(v,e.scale,a,c,u),C=p,{fileStart:L,bph:A,capacity:R}=await Rp(g.cnt,g.ph,C,d),D=new Int16Array(R*4),O=S?null:new Uint8Array(R*3),V=new Uint16Array(R),U=0,Z=y.map(K=>Ep(Math.max(...K)+1,K,Gi)),X=[],Y=[],re=new Uint32Array(w+1),ae=new Float32Array(w*3);for(let K=0;K<w;K++){(K&16383)===0&&K&&await d({type:"stage",stage:"expanding",frac:.6*K/w});let ie=Math.round(g.root.getX(K)*32767),ue=Math.round(g.root.getY(K)*32767),ye=Math.round(g.root.getZ(K)*32767);b.set(ie,ue,ye).divideScalar(32767).applyMatrix4(z),ae[K*3]=b.x,ae[K*3+1]=b.y,ae[K*3+2]=b.z;let ve=L[K+1]-L[K],Te=A[K];if(re[K]=U,A[K]=Te===65535?0:Te,C&&A[K]>=q0)continue;let Ee=B(b.x,b.y,b.z,L[K],ve,A[K]/65535),We=Ee?ve:C?0:ve&1;if(!We)continue;let De=Ee?gu(b.x,b.y,b.z,a,s,v.attributes.position,L[K],e.scale):0;Ee&&!Z[k[K]]&&(De-=zp(v.attributes.position,L[K],ve,b.y+De-s(b.x,b.z),e.scale.y)),Ee&&Z[k[K]]&&(X.push(U),Y.push(ve),_p(v.attributes.position,L[K],ve,b.y,s(b.x,b.z),e.scale)),Ee&&(De-=kp(v.attributes.position,L[K],ve,b.y+De-s(b.x,b.z),e.scale.y));let Fe=ue+Math.round(De*(32767/z.elements[5])),ut=Mp(Ee,ve===8&&T[k[K]]);for(let dt=0;dt<We;dt++){let _t=(U+dt)*4;D[_t]=ie,D[_t+1]=Fe,D[_t+2]=ye,D[_t+3]=ut,V[U+dt]=Te}if(O){let dt=Math.round(g.col.getX(K)*255),_t=Math.round(g.col.getY(K)*255),he=Math.round(g.col.getZ(K)*255);for(let Ae=0;Ae<We;Ae++)O[(U+Ae)*3]=dt,O[(U+Ae)*3+1]=_t,O[(U+Ae)*3+2]=he}U+=We}re[w]=U,L[w]!==_&&console.warn("meadow repack: vertex count mismatch",L[w],_);let ne=K=>re[K+1]>re[K]&&D[re[K]*4+3]!==0;{let K=new $,ie=new Kt,ue=new $;z.decompose(K,ie,ue),Math.abs(ie.w)<.9999&&console.warn("meadow repack: the table node is rotated; roots will be off"),m.c.value.copy(K),m.h.value.copy(ue)}v.attributes._height&&!v.attributes._height4&&(v.setAttribute("_height4",v.attributes._height),v.deleteAttribute("_height"));let Q={},ee=K=>{let ie=K.isInterleavedBufferAttribute?K.data.array:K.array,ue=K.itemSize,ye=K.isInterleavedBufferAttribute?K.data.stride:ue,ve=K.isInterleavedBufferAttribute?K.offset:0,Te=new ie.constructor(U*ue);for(let Ee=0;Ee<w;Ee++){let We=re[Ee+1]-re[Ee];if(!We)continue;let De=re[Ee]*ue,Fe=L[Ee]*ye+ve;for(let ut=0;ut<We;ut++,De+=ue,Fe+=ye)for(let dt=0;dt<ue;dt++)Te[De+dt]=ie[Fe+dt]}return new ge(Te,ue,K.normalized)},se=await Lp(v.attributes,re,L,d,!C);if(se){Q.position=se.position,Tp(se.position.array,X,Y);for(let K=0;K<w;K+=32768)Ap(se.position.array,D,re[K],re[Math.min(w,K+32768)]),await d()}else for(let[K,ie]of Object.entries(v.attributes))Q[K]=U<_?ee(ie):ie;C&&await d(),Q._root3q=new ge(D.subarray(0,U*4),4,!0),Q._phase=new ge(V.subarray(0,U),1,!0),O&&(Q.color=new ge(O.subarray(0,U*3),3,!0));let te=(K,ie,ue)=>K.isInterleavedBufferAttribute?new ds(K.data,K.itemSize,K.offset+ie*K.data.stride,K.normalized):new ge(K.array.subarray(ie*K.itemSize,ue*K.itemSize),K.itemSize,K.normalized),oe=E.userData||{},G=yp(Q,re,e.scale,z,h,i),I=oe.bladeChunks&&oe.bladeChunks.length?oe.bladeChunks:[{bladeStart:0,bladeCount:w}],P=(K,ie)=>b.set(K[ie],K[ie+1],K[ie+2]).divideScalar(32767).applyMatrix4(z).toArray().map(Math.fround),q=(K,ie,ue)=>{if(!K.runs)return j(ie,ue);let ye=Math.ceil(K.bladeCount/4),ve=K.runs.slice(Math.floor((ie-K.bladeStart)/ye),Math.ceil((ue-K.bladeStart)/ye)),Te=ve.map(We=>P(We,0)),Ee=ve.map(We=>P(We,3));return{min:[0,1,2].map(We=>Math.min(...Te.map(De=>De[We]))),max:[0,1,2].map(We=>Math.max(...Ee.map(De=>De[We])))}};function j(K,ie){let ue=1/0,ye=1/0,ve=1/0,Te=-1/0,Ee=-1/0,We=-1/0;for(let De=K*3;De<ie*3;De+=3){let Fe=ae[De],ut=ae[De+1],dt=ae[De+2];ue=Math.min(ue,Fe),ye=Math.min(ye,ut),ve=Math.min(ve,dt),Te=Math.max(Te,Fe),Ee=Math.max(Ee,ut),We=Math.max(We,dt)}return{min:[ue,ye,ve],max:[Te,Ee,We]}}let ce=[];for(let K=0;K<I.length;K++){let ie=I[K],ue=ie.bladeStart+ie.bladeCount,{min:ye,max:ve}=q(ie,ie.bladeStart,ue),Te=ie.max?[0,1,2].map(Fe=>Math.max(ie.max[Fe]-ve[Fe],ye[Fe]-ie.min[Fe],0)):[1,1,1],Ee=Math.ceil(ie.bladeCount/4),We=C?re:L,De=ie.bladeStart;for(;De<ue;){let Fe=De,ut=0;for(;Fe<ue&&Fe-De<Ee;){let je=We[Fe+1]-We[Fe];if(ut+je>65535)break;ut+=je,Fe++}Fe===De&&(Fe=De+1);let dt=1048576,_t=G(De,Fe),{tileOf:he}=_t,Ae=new Float64Array(Fe-De),Ue=0,Pe=0,ot=0;for(let je=De;je<Fe;je++)ne(je)&&(Ae[Ue++]=(he[je-De]*65536+A[je])*dt+(je-De),Pe+=H[k[je]]||0,ot+=W[k[je]]?.length||0);Ae.subarray(0,Ue).sort();let vt=new Uint16Array(Pe*3+ot),bt=new Float32Array(Ue),Lt=new Uint32Array(Ue),Ve=new Uint32Array(Ue),Pt=Pe*3,ro=re[De],Bt=re[Fe],$t=0,Ft=0,Po=Pt;_t.first=new Uint32Array(_t.groups[0].length+1).fill(Ue),delete _t.tileOf;for(let je=0;je<Ue;je++){let Xo=De+Ae[je]%dt,Yo=A[Xo];for(;Ft<=he[Xo-De];)_t.first[Ft++]=je;let Hr=y[k[Xo]],ua=re[Xo]-ro;for(let Dn=0;Dn<Hr.length;Dn++)vt[$t++]=ua+Hr[Dn];bt[je]=Math.fround(Yo/65535),Lt[je]=$t;let ls=W[k[Xo]];for(let Dn=0;Dn<ls.length;Dn++)vt[Po++]=ua+ls[Dn];Ve[je]=Po}let{min:Ko,max:_o}=q(ie,De,Fe);for(let je=0;je<3;je++)Ko[je]-=Te[je],_o[je]+=Te[je];ce.push({vA:ro,vB:Bt,index:vt,min:Ko,max:_o,lodR1:bt,lodEnd:Lt,slimEnd:Ve,whole:Pt,cells:_t}),De=Fe}await d({type:"stage",stage:"expanding",frac:.6+.4*(K+1)/I.length})}o.removeFromParent(),E.dispose(),x(),console.info(`meadow repack: ${w} blades, ${U+" of "+_+(C?" verts (phone: half the blades)":" verts")}, ${y.length} patterns, ${ce.length} sub-chunks (uint16) expanded in ${(performance.now()-l).toFixed(0)} ms`),e.updateWorldMatrix(!0,!1);let de=new $;e.matrixWorld.decompose(new $,new Kt,de),t.vertexColors=!0,t.needsUpdate=!0,f(t,"blade",!0,de.toArray(),!0,!0,!0);let pe=[];ce.forEach((K,ie)=>{let ue=new Ie;for(let[Te,Ee]of Object.entries(Q))ue.setAttribute(Te,te(Ee,K.vA,K.vB));se&&se.paint(ue,K.vA,K.vB),ue.setIndex(new ge(K.index,1)),K.index=null;let ye=new tt;ye.min.set(...K.min).divide(e.scale),ye.max.set(...K.max).divide(e.scale),ue.boundingBox=ye,ue.boundingSphere=ye.getBoundingSphere(new ko),ue.userData=v.userData;let ve;ie===0?(ve=e,e.geometry=ue):(ve=new _e(ue,e.material),ve.name=e.name+"_c"+ie,ve.userData=e.userData,ve.castShadow=e.castShadow,ve.receiveShadow=e.receiveShadow,e.parent.add(ve),ve.position.copy(e.position),ve.quaternion.copy(e.quaternion),ve.scale.copy(e.scale),r.push(ve)),pe.push(ve),Gn.push({mesh:ve,c:K})}),v.dispose(),console.info(`blades: ${pe.length} frustum-culled sub-chunks`),e.userData.keepPainted=!0,e.userData.shadowRole={material:n,cast:!1,receive:!0,response:"meadow"}}var Zs=-3.52,jp=.812,G0=.28,Qg=.015,{abs:Jg,floor:Kp,max:e4,min:Xp,round:Yp}=Math;function t4(e){let t=Ht.x[0]+.12,n=Ht.x[1]-.12,o=Xp(Zs-Ht.z[0],Ht.z[1]-Zs)-.12,r=Yp((n-t)/G0),a=Yp((o-.06)/G0),s=new $,c=[],u=[],p=[0,1].map(()=>new Float32Array((r+1)*(a+1)).fill(1/0));for(let[h,i]of e)for(let m=0;m<h.count;m++){s.fromBufferAttribute(h,m).applyMatrix4(i);let f=Jg(s.z-Zs),d=Kp((s.x-t)/G0),x=Kp((f-.06)/G0),v=s.y+jp*f,E=p[s.z>Zs?1:0];for(let M of[d,d+1])for(let y of[x,x+1])M>=0&&M<=r&&y>=0&&y<=a&&(E[y*(r+1)+M]=Xp(E[y*(r+1)+M],v))}return p.forEach((h,i)=>{let m=c.length/3,f=0;for(let d of h)d<1/0&&(f=e4(f,d));if(f)for(let d=0;d<=a;d++)for(let x=0;x<=r;x++){let v=h[d*(r+1)+x],E=.06+(o-.06)*d/a;if(c.push(t+(n-t)*x/r,(v<1/0?v:f-.25)-jp*E-Qg,Zs+(i?E:-E)),x&&d){let M=m+d*(r+1)+x;u.push(M,M-1,M-r-1,M-1,M-r-2,M-r-1)}}}),{pos:c,index:u}}function Zp(e,t,n){let o=new ze().copy(n.matrixWorld).invert(),r=[];e.traverse(p=>{let h=p.material?.name,i=p.isMesh&&p.geometry.attributes.position;i&&(h===t.materials.roofPaint1||h===t.materials.roofPaint2)&&(i.array||i.data?.array)&&(p.updateWorldMatrix(!0,!1),r.push([i,o.clone().multiply(p.matrixWorld)]))});let{pos:a,index:s}=t4(r);if(!s.length)return null;let c=new Ie;c.setAttribute("position",new Oe(a,3)),c.setAttribute("normal",new Oe(a.map((p,h)=>h%3===1?1:0),3)),c.setIndex(s);let u=new _e(c,new Et({color:3809557,side:Ze}));return u.name="The boards under the tiles",u.userData.houseWarp=u.userData.keepPainted=!0,n.add(u),u}var o4=({planes:e},{min:t,max:n})=>!!e&&e.every(({normal:{x:o,y:r,z:a},constant:s})=>o*(o>0?t.x:n.x)+r*(r>0?t.y:n.y)+a*(a>0?t.z:n.z)+s>=1e-6),a1=128,th=2400,Qp=2;function n4(e,t=th){let n=e.geometry,o=n?.attributes.position,r=e.material;return!!(e.isMesh&&!e.isSkinnedMesh&&!e.isInstancedMesh&&!e.isBatchedMesh&&!n.isInstancedBufferGeometry&&e.frustumCulled&&!Array.isArray(r)&&!n.groups.length&&!n.morphAttributes.position&&!n.userData.dynamic&&!e.userData.dynamic&&o&&!o.isGLBufferAttribute&&(o.isInterleavedBufferAttribute?o.data.array:o.array)&&(!n.index||n.index.array)&&(n.index?n.index.count:o.count)>=t*3)}var r4=new ze;function Jp(e,t,n,o=e.geometry.attributes.position,r=null){let a=(r?r4.multiplyMatrices(r,e.matrixWorld):e.matrixWorld).elements,s=t?t.length:o.count,c=o.isInterleavedBufferAttribute?o.data.array:o.array,u=o.isInterleavedBufferAttribute?o.data.stride:o.itemSize,p=o.offset||0,h=o.normalized?c instanceof Int16Array?1/32767:c instanceof Uint16Array?1/65535:c instanceof Int8Array?1/127:1/255:1,i=[];for(let m=0;m<s;m+=a1*3){let f=new tt,{min:d,max:x}=f;for(let v=m,E=Math.min(s,m+a1*3);v<E;v++){let M=(t?t[v]:v)*u+p,y=c[M]*h,g=c[M+1]*h,S=c[M+2]*h,w=a[0]*y+a[4]*g+a[8]*S+a[12],_=a[1]*y+a[5]*g+a[9]*S+a[13],l=a[2]*y+a[6]*g+a[10]*S+a[14];w<d.x&&(d.x=w),w>x.x&&(x.x=w),_<d.y&&(d.y=_),_>x.y&&(x.y=_),l<d.z&&(d.z=l),l>x.z&&(x.z=l)}i.push(f.expandByScalar(n))}return i}function oh(){let e=[],t=new WeakSet,n=[],o={};function r(i,m=.02,f=!1){if(t.has(i)||!n4(i,f||i.userData.houseWarp?1:th))return null;t.add(i),i.updateWorldMatrix(!0,!1);let d=i.geometry,x=new Map,v=i.matrixWorld.clone(),E=f?.isMatrix4?n.find(y=>y.equals(f))||n[n.push(f.clone())-1]:null;for(let y of new Set([d.index,i.userData.lod?.near,i.userData.lod?.far,...(i.userData.lod?.fine||[]).map(g=>g.index)])){if(y===void 0||y&&!y.array)continue;let g=Jp(i,y?y.array:null,m,void 0,E),S=new tt;for(let w of g)S.union(w),E&&(w.room=!0,w.slack=Math.max(0,m-.02));x.set(y||o,{boxes:g,all:S,bytes:y?y.array.BYTES_PER_ELEMENT:1,count:y?y.count:d.attributes.position.count})}let M={mesh:i,g:d,at:v,levels:x,runs:[],stray:m,indoors:!!f,frame:E,house:!!i.userData.houseWarp,own:i.onBeforeRender!==ga.prototype.onBeforeRender&&!i.userData.early,most:Math.max(...[...x.values()].map(y=>y.boxes.length))};return e.push(M),M}function a(i,m=null){let f=e.find(E=>E.mesh===i),d=i.userData.lod,x=i.geometry.attributes.position;if(!f||!d||!f.at.equals(i.matrixWorld))return;let v=m?{array:m,itemSize:3,count:m.length/3}:x;if(v.isInterleavedBufferAttribute?v.data.array:v.array){for(let E of[d.near,d.far,...(d.fine||[]).map(M=>M.index)])if(E?.array&&!f.levels.has(E)){let M=Jp(i,E.array,f.stray,v,f.frame),y=new tt;for(let g of M)y.union(g),f.frame&&(g.room=!0,g.slack=Math.max(0,f.stray-.02));f.levels.set(E,{boxes:M,all:y,bytes:E.array.BYTES_PER_ELEMENT,count:E.count}),M.length>f.most&&(f.most=M.length,f.runs.length=0)}}}function s(i,m,{whole:f,ranges:d,boxes:x,levels:v},E){let M=e.find(S=>S.mesh===i);if(!M||!M.frame||M.own||!M.levels.has(i.geometry.index))return!1;let y=[],g=new tt;for(let S=0;S<x.length;S+=6){let w=new tt;w.min.fromArray(x,S),w.max.fromArray(x,S+3),w.expandByScalar(M.stray),w.room=!0,w.slack=Math.max(0,M.stray-.02),y.push(w),g.union(w)}return M.levels.set(m,{boxes:y,all:g,bytes:m.array.BYTES_PER_ELEMENT,count:f,ranges:d,levels:v,errors:E}),y.length>M.most&&(M.most=y.length,M.runs.length=0),i.geometry.setIndex(m),i.geometry.setDrawRange(0,f),!0}let c={starts:new Int32Array(1),counts:new Int32Array(1),count:0,drawn:0};function u(i,m,f,d,x=null,v=0){let{mesh:E,g:M,at:y}=i,g=E.geometry===M?i.levels.get(M.index||o):null;if(!g||!E.frustumCulled||!y.equals(E.matrixWorld))return null;let{count:S}=g,w=i.runs[m]||={starts:new Int32Array(i.most),counts:new Int32Array(i.most),count:0,drawn:0},_=Math.max(0,M.drawRange.start),l=Math.min(S,_+M.drawRange.count),z=x?x.grain:0;return v&&w.sight===v&&w.level===g&&w.block===d&&w.grain===z&&w.from===_&&w.upto===l?w.said:(w.sight=v,w.level=g,w.block=d,w.grain=z,w.from=_,w.upto=l,w.said=p(i,g,w,f,d,x,_,l))}function p(i,m,f,d,x,v,E,M){let{boxes:y,bytes:g}=m;if(f.count=f.drawn=0,!d.intersectsBox(m.all))return f;let S=o4(d,m.all);if(x?.apart?.(m.all)&&(x=null),i.own)return y.some(b=>(S||d.intersectsBox(b))&&!(x&&x.hides(b)))?null:c;if(m.ranges){let{ranges:b,levels:k,errors:T}=m,H=0,W=-1;for(let B=0;B<y.length;B++){let C=y[B];if(!(S||d.intersectsBox(C))||x&&x.hides(C))continue;let L=0;if(v){let D=Math.max(C.min.x-v.x,0,v.x-C.max.x),O=Math.max(C.min.y-v.y,0,v.y-C.max.y),V=Math.max(C.min.z-v.z,0,v.z-C.max.z),U=Math.sqrt(D*D+O*O+V*V)*v.grain;for(;L<T.length&&T[L]<=U;)L++}let A=b[(B*k+L)*2],R=b[(B*k+L)*2+1];R&&(A===W?f.counts[H-1]+=R:(f.starts[H]=A*g,f.counts[H++]=R),W=A+R,f.drawn+=R)}return f.count=H,f}let w=a1*3,_=0,l=-Qp-2,z=0;for(let b=Math.floor(E/w),k=Math.min(y.length,Math.ceil(M/w));b<k;b++){if(!(S||d.intersectsBox(y[b]))||x&&x.hides(y[b]))continue;let T=Math.max(E,b*w),H=Math.min(M,(b+1)*w);_&&b-l<=Qp+1?f.counts[_-1]+=H-z:(f.starts[_]=T*g,f.counts[_++]=H-T),l=b,z=H}f.count=_;for(let b=0;b<_;b++)f.drawn+=f.counts[b];return f}return{add:r,boxesNow:i=>e.find(f=>f.mesh===i&&!f.frame)?.levels.get(i.geometry.index||o)?.boxes||null,has:i=>e.some(m=>m.mesh===i),levelsOf:a,graded:s,pass:u,bodies:e}}var eh={path_shale:.3,"The log store":.05,"The garden tools":.05,"The boat gear":.05,path_grass:1,wall_grass:1,front_border:1};function Jr(e,t){if(!e.isMesh)return 0;if(e.name.startsWith("seedheads_")||e.name.startsWith("reedbed_"))return 1;if(eh[e.name])return eh[e.name];let n=e.material?.name||"";return e.userData.houseWarp?.22:n===t.materials.pier||n==="WEB_island_mat"?.15:e.name.includes(t.substrings.bench)?.06:0}var{abs:U0,atan2:V0,ceil:nh,cos:s1,floor:Qs,max:Js,min:a4,PI:i1,sin:c1,sqrt:rh}=Math,$0=(e,t)=>rh(e*e+t*t),Co=300,os=.5,s4=84,Tr=nh(s4/os),i4=.06,c4=.1,l1=.06,l4=0;function ah(e,t=.02){let{N:n,x0:o,z0:r,cw:a,ch:s,h:c}=e,u=new Float32Array(Co*Tr),p=new Float32Array(Co),h=NaN,i=0,m=0,f=0,d=2*i1/Co,x=0,v=!0,E=0,M=new Float64Array(n*n).fill(-9);for(let b=0;b<n-1;b++)for(let k=0;k<n-1;k++){let T=b*n+k;M[T]=a4(c[T],c[T+1],c[T+n],c[T+n+1])}let y=new Float64Array(Tr),g=new Float64Array(Tr),S=new Int32Array(Co);function w(b){S[b]=E;let k=n-1,T=t+i4,H=s1(f+b*d),W=c1(f+b*d),B=-1/0,C=v,L=0;for(let A=0,R=b*Tr;A<Tr;A++,R++){let D=y[A],O=Qs((h+H*D-o)/a-.5),V=Qs((m+W*D-r)/s-.5),U=O<0||V<0||O>=k||V>=k?-9:M[V*n+O];if(U<T)B=-1/0,C=!1;else{let Z=(U-c4-i)/g[A];Z>B&&(B=Z),C&&(L=g[A])}u[R]=B}p[b]=L}function _(b){if(!(b.y<t-.2))return!1;if(U0(b.x-h)+U0(b.y-i)+U0(b.z-m)<l1)return!0;h=b.x,i=b.y,m=b.z,E=++l4;let k=o+n*a,T=r+n*s;if(x=Qs($0(Js(o-h,0,h-k),Js(r-m,0,m-T))/os)*os,v=x<4,f=-i1,d=2*i1/Co,!v){let H=V0((r+T)/2-m,(o+k)/2-h),W=s1(H),B=c1(H),C=0;for(let L of[o-h,k-h])for(let A of[r-m,T-m])C=Js(C,U0(V0(W*A-B*L,W*L+B*A)));f=H-C,d=2*C/(Co-1)}for(let H=0;H<Tr;H++)y[H]=x+(H+.5)*os,g[H]=x+(H+1)*os;return!0}function l(b){return b.bank>>1!==E&&(b.bank=E*2+(z(b)?1:0)),(b.bank&1)===1}function z({min:b,max:k}){let T=Js(b.x-h,0,h-k.x),H=Js(b.z-m,0,m-k.z),W=$0(T,H)-l1,B=Qs((W-x)/os)-2;if(B<0||B>=Tr)return!1;let C=(b.x+k.x)/2-h,L=(b.z+k.z)/2-m,A=V0(L,C),R=$0(k.x-b.x,k.z-b.z)/2,D=$0(C,L);if(D<2*R)return!1;let O=R/rh(D*D-R*R),V=D+R,U=(k.y-i+l1)/W,Z=v?A-f:V0(c1(A-f-d*Co/2),s1(A-f-d*Co/2))+d*Co/2,X=Qs((Z-O)/d)-1,Y=nh((Z+O)/d)+1;if(!v&&(X<0||Y>=Co))return!1;for(let re=X;re<=Y;re++){let ae=(re%Co+Co)%Co;if(S[ae]!==E&&w(ae),!(u[ae*Tr+B]>U)||p[ae]&&V>p[ae]-1)return!1}return!0}return{from:_,hides:l}}var sh=[0,1,2,2,1,3,2,3,4,4,3,5,4,5,6,7,6,8,8,6,5,8,5,9,9,5,10,10,5,3,10,3,11,11,3,1,11,1,12,13,12,14,14,12,1,14,1,0],f4=[7,6,9,9,6,10,6,4,10,10,4,11,4,2,11,11,2,12,2,0,12,12,0,13],u4=[7,4,9,9,4,11,4,0,11,11,0,13],j0=[sh,f4,u4];function ih(e,t){let n=0,o=e.length*16;for(;n<o;){let r=n+o>>1;e[r>>4]>t?o=r:n=r+1}return n*3}function ch(e,t,n){let o=e.index.array,r=o.length/48;if(!r||r>65536||!Number.isInteger(r))return null;let a=new Uint32Array(r),s=new Float32Array(r);for(let m=0;m<r;m++){let f=m*48,d=o[f];for(let v=1;v<48;v++)if(o[f+v]!==d+sh[v])return null;let x=Math.min(4095,Math.max(0,t(d)*4096|0));a[m]=x<<16|m}a.sort();for(let m=0;m<r;m++)s[m]=t(o[(a[m]&65535)*48]);let c=ih(s,n),u=c/48,p=[],h=0;for(let m of j0)p.push(h),h+=u*m.length;let i=new o.constructor(h);for(let m=0;m<u;m++){let f=o[(a[m]&65535)*48];j0.forEach((d,x)=>{for(let v=0;v<d.length;v++)i[p[x]+m*d.length+v]=f+d[v]})}return e.setIndex(new e.index.constructor(i,1)),{split:c,seeds:s,at:p}}function f1(e,{split:t,seeds:n,at:o},r,a,s){let c=ih(n,r)/48,u=s?2:Math.min(2,Math.floor(a)),p=j0[u].length,h=u<2&&c*48===t?Math.floor(c*(a-u)):0;e.setDrawRange(o[u]+h*p,(c-h)*p+(h?h*j0[u+1].length:0))}function lh(e,t){let n=e.index.array,o=n.length/3,r=new Float32Array(o);for(let h=0;h<o;h++)r[h]=t(n[h*3]);let a=4096,s=new Uint32Array(a+1),c=h=>Math.min(a-1,Math.max(0,h*a|0));for(let h=0;h<o;h++)s[c(r[h])+1]++;for(let h=0;h<a;h++)s[h+1]+=s[h];let u=new(e.attributes.position.count>65535?Uint32Array:Uint16Array)(n.length),p=new Float32Array(o);for(let h=0;h<o;h++){let i=s[c(r[h])]++;u[i*3]=n[h*3],u[i*3+1]=n[h*3+1],u[i*3+2]=n[h*3+2],p[i]=r[h]}return e.setIndex(new ge(u,1)),p}var fh=(e,t)=>{let n=0,o=e.length;for(;n<o;){let r=n+o>>1;e[r]>t?o=r:n=r+1}return n*3},ns=(e,t,n)=>{let o=Math.min(Math.max((n-e)/(t-e),0),1);return o*o*(3-2*o)};function uh({keep:e=.76,mirrorKeep:t=.76,scale:n=1,mirrorScale:o=1,far:r=null}){let a={uLeafKeep:{value:e},uLeafScale:{value:n}},s=null,c=null,u=e,p=n,h=null,i=0;function m(x,v,E=!1){let M=x.geometry.index.count;if(h=E?ch(x.geometry,v,e):null,c=h?null:lh(x.geometry,v),s=x,f(u,p),h){let y=null,g=x.geometry;x.onBeforeShadow=()=>{y={...g.drawRange},f1(g,h,u,1,!0)},x.onAfterShadow=()=>{y&&g.setDrawRange(y.start,y.count),y=null}}console.info(`leaf cards: ${M/3} triangles sorted by seed; the main pass draws ${(x.geometry.drawRange.count/M*100).toFixed(0)} %`)}function f(x,v,E=!1){a.uLeafKeep.value=x,a.uLeafScale.value=v,h?f1(s.geometry,h,x,i,E):s&&s.geometry.setDrawRange(0,fh(c,x))}function d(x,v=0){if(i=r?ns(10,17,x)+ns(18,30,x):ns(Math.max(10,.017*v),Math.max(18,.034*v),x)+ns(Math.max(28,.049*v),Math.max(52,.096*v),x),r){let E=ns(r.from,r.to,x);u=e+(r.keep-e)*E,p=Math.min(Math.sqrt(.76/u),n)}return u}return{uniforms:a,attach:m,update:d,main:()=>f(u,p),mirror:()=>f(Math.min(t,u*(t/e)),r?p:o,!0),keep:e}}function dh({near:e=1,far:t=.3,from:n=40,to:o=90}){let r=[];function a(c,u){let p=lh(c.geometry,u);c.geometry.computeBoundingSphere(),r.push({o:c,seeds:p})}function s(c){for(let{o:u,seeds:p}of r){let h=u.geometry.boundingSphere.center.clone().applyMatrix4(u.matrixWorld),i=Math.hypot(c.position.x-h.x,c.position.z-h.z)-u.geometry.boundingSphere.radius*u.getWorldScale(new $).x;u.geometry.setDrawRange(0,fh(p,e+(t-e)*ns(n,o,i)))}}return{attach:a,update:s}}var mh=!1;function rr(e){mh||(mh=!0,qt({type:"error",message:e}));let t=document.getElementById("loading");t||(t=document.createElement("div"),t.id="loading",document.body.appendChild(t)),t.style.opacity=1,t.classList.add("failed"),t.textContent=e+" ";let n=document.createElement("button");n.textContent="Try again",n.style.font="inherit",n.style.marginLeft="8px",n.addEventListener("click",()=>location.reload()),t.appendChild(n)}function ph(){let e=document.getElementById("loading");return!!e&&e.isConnected&&e.style.opacity!=="0"}function hh(e){addEventListener("error",()=>{ph()&&rr("The island could not load.")}),addEventListener("unhandledrejection",()=>{ph()&&rr("The island could not load.")}),e.domElement.addEventListener("webglcontextlost",t=>{t.preventDefault(),rr("The graphics context was lost.")}),e.domElement.addEventListener("webglcontextrestored",()=>{location.reload()})}function vh(e,t=6e3){let n=document.createElement("div");n.textContent=e,Object.assign(n.style,{position:"fixed",left:"50%",bottom:"18px",transform:"translateX(-50%)",color:"#efe9dc",font:"12px ui-monospace, Menlo, monospace",opacity:"0.85",pointerEvents:"none",textShadow:"0 1px 3px rgba(20,20,40,.7)",transition:"opacity .6s"}),document.body.appendChild(n),setTimeout(()=>{n.style.opacity="0",setTimeout(()=>n.remove(),700)},t)}function xh(e,{phone:t,still:n,off:o,plain:r,ktx2Code:a,withTextures:s,decodeWorkers:c,room:u,letGo:p}){let h=t?1972332:1909572,i,m=!1;e.prefetch=()=>{if(m||n||!window.caches||document.hidden||navigator.connection?.saveData)return;m=!0;let f=ju(t);t&&a().catch(()=>{}),i=caches.open("isola-world").then(async d=>{if(await d.match(f))return null;let x=await fetch(f,{priority:"low"});if(!x.ok)return null;let v=0,M=await(x.body&&typeof TransformStream=="function"?new Response(x.body.pipeThrough(new TransformStream({transform(y,g){v+=y.byteLength,e.state==="loading"&&(e.progress=Math.max(e.progress||0,.55*Math.min(v/h,1))),g.enqueue(y)}}))):x).blob();return M.size!==h?null:(d.put(f,new Response(M)).catch(()=>{}),M)}).catch(()=>null),i.then(()=>setTimeout(()=>{i=null},15e3))},e.load=async()=>{if(e.state!=="idle"||o)return;e.state="loading",e.t0=performance.now();let f=e.T={};e.progress=0;let d=i;i=null;let x,v=r;try{x=c();let E=import("./interior-5KKODMJS.js");E.catch(()=>{}),t&&(v=await s());let{loadInterior:M}=await E;await M({...u(),approaching:d,loader:v,phone:t,marks:f,onProgress:y=>{e.T===f&&e.state==="loading"&&(e.progress=Math.max(e.progress,y))}}),e.state="ready",window.INTERIOR_READY=!0,console.info(`house: in ${Math.round(performance.now()-e.t0)} ms`),e.pending&&(gn().show("100%",null),window.HOUSE_WALK.enter())}catch(E){e.state="failed",gn().hide(),console.error("the house failed to load",E)}finally{e.pending&&(e.pending=!1,p()),x?.(),v!==r&&v.ktx2Loader.dispose()}}}var K0=8;function gh({groundY:e,every:t=.2,radius:n=.7,fade:o=1.5}){let r=Array.from({length:K0},()=>new Mt(0,0,-1e4,0)),a={uPart:{value:r},uPartNow:{value:0},uPartOn:{value:1},uPartBox:{value:new Mt(1,1,-1,-1)}},s=-1e9,c=NaN,u=NaN,p=()=>{for(let i of r)i.set(0,0,-1e4,0);s=-1e9};function h(i,m){if(a.uPartNow.value=m,Math.hypot(i.x-c,i.z-u)>2.5&&p(),c=i.x,u=i.z,i.y-e(i.x,i.z)>2.6)r[0].w=0;else{if(m-s>t&&r[0].w>0&&Math.hypot(i.x-r[1].x,i.z-r[1].y)>.05){for(let d=K0-1;d>1;d--)r[d].copy(r[d-1]);r[1].set(i.x,i.z,m,1),s=m}r[0].set(i.x,i.z,m,1)}let f=a.uPartBox.value;f.set(1e9,1e9,-1e9,-1e9);for(let d of r)d.w>0&&m-d.z<o&&(f.x=Math.min(f.x,d.x-n),f.y=Math.min(f.y,d.y-n),f.z=Math.max(f.z,d.x+n),f.w=Math.max(f.w,d.y+n))}return{uniforms:a,update:h,clear:p,on:a.uPartOn}}var X0=(e=.7,t=1.5)=>`
uniform vec4 uPart[${K0}]; uniform float uPartNow, uPartOn; uniform vec4 uPartBox;
vec2 partPush(vec2 xz) {
  if (uPartOn < .5 || any(lessThan(xz, uPartBox.xy)) || any(greaterThan(xz, uPartBox.zw))) return vec2(0.);
  vec2 push = vec2(0.); float best = 0.;
  for (int i = 0; i < ${K0-1}; i++) {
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
`;var yh=3,Qt=1,d1={desk:2.2,phone:3.1},p4=(e,t="desk")=>Math.pow(d1[t]/Math.max(e,d1[t]),1.45),u1=26,h4={desk:[[2.4,7],[3.8,6],[6,5],[9,4],[13,4],[18,3],[26,3]],phone:[[3,5],[4.4,4],[5.8,4],[7.6,3],[10.5,3],[16,2]]},wh={desk:800,phone:600},v4=e=>h4[e].map(([t,n],o,r)=>{let a=o?r[o-1][0]:0;return{to:t,pairs:n,from:a,blades:Math.ceil(wh[e]*p4(a,e))}});function bh(e,t,n,o=320){let r=new Uint16Array(o*o*4),a=us.toHalfFloat;for(let c=0,u=0;c<o;c++)for(let p=0;p<o;p++){let h=e.x+(p+.5)/o*e.z,i=e.y+(c+.5)/o*e.w,m=t(h,i);r[u++]=a(m),r[u++]=a(m>-.06?Math.max(-.5,Math.min(1,n(h,i))):-.5);let[f,d]=uu(h,i);r[u++]=a(f),r[u++]=a(d)}let s=new mr(r,o,o,va,dr);return s.magFilter=s.minFilter=vn,s.generateMipmaps=!1,s.needsUpdate=!0,s.name="turf-map",s}var x4=`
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

  // blades in five stand loose, and the rest belong to one of the square's ${u1} tufts, which lie anywhere, over its edge too: a few broad and full, most small.
  ivec2 plot=ivec2(aSquare.xy); vec3 h=lots(ivec3(n,plot)), g=lots(ivec3(n,plot)+ivec3(0,911,377));
  int whose=int(g.x*g.x*${u1}.); vec3 tuft=lots(ivec3(whose,plot)+ivec3(5003,0,0)), t2=lots(ivec3(whose,plot)+ivec3(7001,0,0));
  vec2 heart=aSquare.xy+fract(aSquare.z*1.37+(float(whose)+1.)*vec2(.7548776662,.5698402910))+.34*(t2.xy-.5), from; float wide=mix(.135,.040,sqrt(float(whose)/${u1}.))*(.6+.8*t2.z), turn=6.2831853*g.y;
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
`,g4=`
varying vec3 vC; varying vec2 vEdge; varying float vAcross;
void main(){

  float w=max(fwidth(vAcross),1e-4), fold=smoothstep(-w,w,vAcross-.08), rim=smoothstep(-w,w,vAcross-.58);
  gl_FragColor=vec4(vC*(1.-.13*vEdge.y*(1.-fold)+.42*vEdge.x*rim),1.);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}
`,y4=[],Y0=[],w4=(e,t)=>e.d<t.d?-1:e.d>t.d?1:0;function b4(e,t,n,o,r){for(let a=0;a<e.length;a++){let{normal:s,constant:c}=e[a];if(!(s.x*(t+(s.x>0?Qt+.35:-.35))+s.y*(s.y>0?r+.35:o)+s.z*(n+(s.z>0?Qt+.35:-.35))+c>0))return!1}return!0}function S4(e,t){let n=e.image.width,o=e.image.data,r=us.fromHalfFloat,a=f=>Math.floor((t.x+(f+.5)/n*t.z)/Qt),s=f=>Math.floor((t.y+(f+.5)/n*t.w)/Qt),c=a(0),u=s(0),p=a(n-1)-c+1,h=s(n-1)-u+1,i=new Float64Array(p*h).fill(1/0),m=new Float64Array(p*h).fill(-1/0);for(let f=0;f<n;f++)for(let d=0;d<n;d++){let x=(f*n+d)*4,v=r(o[x]);if(r(o[x+1])<=0||v<.05)continue;let E=(a(d)-c)*h+s(f)-u;i[E]=Math.min(i[E],v),m[E]=Math.max(m[E],v)}return{a:c,c:u,w:p,h,low:i,high:m}}function M4(e,t,n,o,r){let{a,c:s,w:c,h:u,low:p,high:h}=o,i=n.at(-1).to,m=0,f=Math.max(a,Math.floor((e.x-i)/Qt)),d=Math.min(a+c-1,Math.floor((e.x+i)/Qt)),x=Math.max(s,Math.floor((e.z-i)/Qt)),v=Math.min(s+u-1,Math.floor((e.z+i)/Qt));for(let E=f;E<=d;E++)for(let M=x;M<=v;M++){let y=E*Qt,g=M*Qt,S=Math.max(y-e.x,0,e.x-y-Qt),w=Math.max(g-e.z,0,e.z-g-Qt);if(S*S+w*w>i*i*1.0001)continue;let _=(E-a)*u+M-s,l=p[_],z=h[_];if(z<l)continue;let b=Math.max(l-e.y,0,e.y-z),k=Math.sqrt(S*S+b*b+w*w);if(k>=i||t&&!b4(t,y,g,l,z))continue;let T=y4[m]||={x:.5,z:.5,d:.5,level:0},H=0;for(;H<n.length&&!(k<n[H].to);)H++;T.x=y,T.z=g,T.d=k,T.level=H,Y0[m++]=T}Y0.length=m,Y0.sort(w4);for(let E=0;E<m;E++)r(Y0[E]);return m}function Sh(e,t,n,o){t.uTurf.value=n;let r=v4(e),a=new Jo,s=new ze,c=new eo,u=new ke;a.name="fine_turf";let p=new mt({side:Ze,defines:{SHADE_AT_POINTS:1,...e==="phone"?{EASED:1}:{}},vertexShader:gr+In+Wi+X0()+Ws+n2+M0+x4,fragmentShader:g4,uniforms:{...t,uMost:{value:wh[e]},uReach:{value:r.at(-1).to},uFull:{value:d1[e]},uPx:{value:.001}}});p.name="fine turf";let h=S4(n,o),i=(M,y)=>(Math.round(M/Qt)-h.a)*h.h+Math.round(y/Qt)-h.c,m=r.map((M,y)=>{let g=new Hf,S=r[y+1],w=e==="phone"?M.to+100*M.pairs+(S&&S.pairs<M.pairs?1e3*S.pairs:0):0,_=e==="phone"?1:{3:1.14,4:1.03}[M.pairs]||1,l=[],z=[],b=Math.ceil(Math.PI*((M.to/Qt+1.5)**2-Math.max(0,M.from/Qt-1)**2));for(let H=0;H<M.pairs;H++){let W=e==="phone"?H/(M.pairs-1):1-(1-H/(M.pairs-1))**1.3;l.push(W,-_,w,W,_,w),H&&(z.push(H*2-2,H*2-1,H*2),H<M.pairs-1&&z.push(H*2-1,H*2+1,H*2))}g.setAttribute("position",new Oe(l,3)),g.setIndex(z);let k=new _f(new Float32Array(b*4),4,!1,M.blades);k.setUsage(ki),g.setAttribute("aSquare",k),g.instanceCount=0;let T=new _e(g,p);return T.name="fine_turf",T.frustumCulled=T.castShadow=T.matrixAutoUpdate=!1,T.raycast=()=>{},T.renderOrder=-1,T.layers.set(yh),a.add(T),{m:T,g,squares:k,most:b,count:0,blades:M.blades}}),f=()=>{for(let M of m)M.m.visible=M.count>0,M.g.instanceCount=M.count*M.blades,M.count&&(M.squares.clearUpdateRanges(),M.squares.addUpdateRange(0,M.count*4),M.squares.needsUpdate=!0)},d=({x:M,z:y,level:g})=>{let S=m[g];if(S.count>=S.most)return;let w=Math.sin(M*12.9898+y*78.233)*43758.5453,_=S.squares.array,l=S.count++*4;_[l]=M,_[l+1]=y,_[l+2]=w-Math.floor(w),_[l+3]=S.blades},x=new Map,v=(M,y)=>{let g=i(M,y),S=x.get(g);return S||x.set(g,S=new tt(new $(M-.35,h.low[g]-.05,y-.35),new $(M+Qt+.35,h.high[g]+.5,y+Qt+.35))),S},E={group:a,levels:r,material:p,on:!0,squares:0,update(M,y){if(a.visible=E.on&&M.position.y<24,!!a.visible){M.layers.enable(yh),M.updateMatrixWorld(),c.setFromProjectionMatrix(s.multiplyMatrices(M.projectionMatrix,M.matrixWorldInverse)),y.getDrawingBufferSize(u),p.uniforms.uPx.value=2/(M.projectionMatrix.elements[5]*u.y);for(let g of m)g.count=0;E.squares=M4(M.position,c.planes,r,h,d),f()}},cut(M){if(!(!M||!a.visible)){E.squares=0;for(let y of m){let g=y.squares.array,S=0;for(let w=0;w<y.count;w++){let _=w*4;M.hides(v(g[_],g[_+1]))||(S!==w&&g.copyWithin(S*4,_,_+4),S++)}y.count=S,E.squares+=S}f()}}};return E}function E4(e){let t={},n=[];for(let[o,[r,a,s]]of Object.entries(Vp)){let c=r*a,u=s==="b",p=new Uint8Array((u?e.nb:e.nv)*c);n.push({name:o,dst:p,stride:c,blade:u}),t[o]=p.buffer}return{views:t,put(o,r){let a=e.segments[o];for(let{name:s,dst:c,stride:u,blade:p}of n)c.set(new Uint8Array(r[s]),(p?a.b0:a.v0)*u)}}}var Mh=e=>e&&{rans:e.rans.slice(),bits:e.bits.slice()};async function _4(e,t,{workerUrl:n,workers:o=4,twins:r=!1}={}){let a=Gp(e),s=a.segments,c=Math.min(s.length,o),u=E4(a),p=async()=>{let i=qp(r1(a,e));for(let[m,f]of s.entries()){await new Promise(v=>setTimeout(v,0));let{a:d,b:x}=n1(a,e,t,f);u.put(m,Up(i,a.params,f,d,x,r))}return{header:a,views:u.views}};if(!n||c<1||typeof Worker>"u")return p();let h=[];try{await new Promise((i,m)=>{let f=0,d=0,x=v=>{if(f>=s.length)return;let E=f++,{a:M,b:y}=n1(a,e,t,s[E]),g={i:E,seg:s[E],params:a.params,twins:r,a:Mh(M),b:Mh(y)};v.tables||(g.tables=r1(a,e).slice(),v.tables=!0),v.postMessage(g,[g.a.rans.buffer,g.a.bits.buffer,...g.b?[g.b.rans.buffer,g.b.bits.buffer]:[],...g.tables?[g.tables.buffer]:[]])};for(let v=0;v<c;v++){let E=new Worker(n,{type:"module"});E.onmessage=({data:M})=>{if(M.error){m(new Error("meadow worker: "+M.error));return}try{u.put(M.i,M.views)}catch(y){m(y);return}++d===s.length?i():x(E)},E.onerror=M=>m(M.error||new Error("meadow worker: "+(M.message||"failed to start"))),h.push(E),x(E)}})}catch(i){return console.warn("meadow: decoding on the main thread ("+i.message+")"),p()}finally{for(let i of h)i.terminate()}return{header:a,views:u.views}}var Z0=class{constructor(t,n){this.name=o1,this.parser=t,this.opts=n,this.decoded=null,this.ms=0}loadBufferView(t){let n=this.parser.json.bufferViews[t].extensions?.[o1];return n?(this.decoded||(this.decoded=this.parser.getDependency("buffer",n.buffer).then(o=>{let r=performance.now();return _4(o,this.opts.rest,this.opts).then(a=>(this.ms=performance.now()-r,a))})),this.decoded.then(o=>o.views[n.stream])):null}};var Ar=e=>+(e/1048576).toFixed(1),Q0="isola-visit";function Eh(e){let t=e.isInterleavedBufferAttribute?e.data:e;return t.array?t.array.BYTES_PER_ELEMENT:t.userData&&t.userData.bpe||(e.normalized?2:4)}function z4(e){let t=new Set,n=0,o={};return e.traverse(r=>{if(!r.isMesh||!r.geometry)return;let a=r.geometry,s=0;for(let u of Object.values(a.attributes)){let p=u.isInterleavedBufferAttribute?u.data:u;t.has(p)||(t.add(p),s+=(u.isInterleavedBufferAttribute?p.stride*p.count:u.count*u.itemSize)*Eh(u))}a.index&&!t.has(a.index)&&(t.add(a.index),s+=a.index.count*Eh(a.index)),n+=s;let c=r.name.replace(/_c\d+(_c\d+)?$/,"")||r.material&&r.material.name||"?";o[c]=(o[c]||0)+s}),{bytes:n,by:o}}function k4(e,t=[]){let n=new Set,o=0,r=[],a=s=>{if(!s||!s.isTexture||s.isRenderTargetTexture||n.has(s)||!s.image)return;n.add(s);let c=s.image,u=c.width||0,p=c.height||0;if(!u||!p)return;let h=u*p*(s.isCompressedTexture?1:4)*(s.generateMipmaps||s.isCompressedTexture&&s.mipmaps&&s.mipmaps.length>1?4/3:1);o+=h,r.push({name:s.name||(c.src||"").split("/").pop().replace(/\?.*$/,"")||"unnamed",w:u,h:p,mb:Ar(h)})};e.traverse(s=>{let c=s.material?[].concat(s.material):[];for(let u of c){for(let p of["map","alphaMap","emissiveMap","normalMap","roughnessMap"])a(u[p]);if(u.uniforms)for(let p of Object.values(u.uniforms))a(p&&p.value)}});for(let s of t)a(s);return r.sort((s,c)=>c.mb-s.mb),{bytes:o,list:r}}function _h(e){let{renderer:t,scene:n}=e,o=[],r=!1,a=null;try{let h=localStorage.getItem(Q0);(h==="loading"||h==="ready")&&(a="died while "+h),localStorage.setItem(Q0,"loading")}catch{}addEventListener("pagehide",()=>{try{localStorage.setItem(Q0,"left")}catch{}});let s=null,c=-1e9,u=(h=!0)=>{let i=performance.now();(h||!s||i-c>1e4)&&(s={geo:z4(n),tex:k4(n,e.extraTextures||[])},c=i);let{geo:m,tex:f}=s,d=(e.targets?e.targets():[]).map(w=>({...w,mb:Ar(w.w*w.h*w.bpp)})),x=+d.reduce((w,_)=>w+_.mb,0).toFixed(1),v=o.slice().sort((w,_)=>w-_),E=v.length?{median:+v[v.length>>1].toFixed(1),p90:+v[Math.floor(v.length*.9)].toFixed(1),n:v.length}:null,M=performance.memory?Ar(performance.memory.usedJSHeapSize):null,y=e.load?e.load():{},g=w=>y[w]===void 0?null:Math.round(y[w]-y.t0),S=t.domElement;return{build:e.build,ua:navigator.userAgent,tier:e.tier?e.tier():null,dpr:+t.getPixelRatio().toFixed(2),canvas:[S.width,S.height],css:[innerWidth,innerHeight],geometryMB:Ar(m.bytes),geometryBy:Object.fromEntries(Object.entries(m.by).sort((w,_)=>_[1]-w[1]).slice(0,12).map(([w,_])=>[w,Ar(_)])),texturesMB:Ar(f.bytes),textures:f.list.slice(0,12),targetsMB:x,targets:d,totalMB:+(Ar(m.bytes)+Ar(f.bytes)+x+(M||0)).toFixed(0),heapMB:M,frame:E,programs:(t.info.programs||[]).length,load:{fetched:g("fetched"),parsed:g("parsed"),meadow:g("meadow"),visited:g("visited"),ready:g("ready"),meadowFetched:g("meadowFetched"),meadowReady:g("meadowReady")},ready:r,lastVisit:a}};window.STATS=()=>u(!0);let p=null;if(e.overlay){p=document.createElement("pre"),p.id="stats",p.style.cssText="position:fixed;left:calc(8px + env(safe-area-inset-left,0px));top:calc(8px + env(safe-area-inset-top,0px));z-index:50;margin:0;padding:6px 8px;font:11px/1.35 ui-monospace,Menlo,monospace;color:#f4efe3;background:rgba(20,22,36,.62);border-radius:6px;pointer-events:none;white-space:pre;",document.body.appendChild(p);let h=()=>{let i=u(!1),m=i.tier||{};p.textContent=[`${i.build}  ${m.memory?"phone tier":"desktop tier"}${m.touch?" touch":""}  dpr ${i.dpr}  ${i.canvas[0]}x${i.canvas[1]}`,`gpu  geo ${i.geometryMB} + tex ${i.texturesMB} + targets ${i.targetsMB}${i.heapMB!=null?" + heap "+i.heapMB:""} = ${i.totalMB} MB`,`frame ${i.frame?i.frame.median+" ms (p90 "+i.frame.p90+")":"-"}  programs ${i.programs}${m.applied&&m.applied.length?"  ladder "+JSON.stringify(m.applied):""}`,`load  fetch ${i.load.fetched}  parse ${i.load.parsed}  build ${i.load.visited}  ready ${i.load.ready} ms  meadow ${i.load.meadowReady} ms`,i.lastVisit?`last visit: ${i.lastVisit}`:""].filter(Boolean).join(`
`)};setInterval(h,1e3),setTimeout(h,100)}return{frame(h){h>0&&h<500&&(o.push(h),o.length>240&&o.shift())},ready(){r=!0;try{localStorage.setItem(Q0,"ready")}catch{}},snapshot:u}}var T4=.7,zh=.7,kh=1.3,A4=1.5,m1=.25,R4=[2,3];function Th({camera:e,grid:t,eye:n=1.8,pad:o=T4}){let r={grid:t,boxes:[],lines:[],trunk:null,eye:n,pad:o,room:1,close:!1,hold:!1};function a(d){let v=d.geometry.attributes.position;d.updateWorldMatrix(!0,!1);let E=new $,M=new tt().setFromObject(d),y={N:112,x0:M.min.x,z0:M.min.z,cw:(M.max.x-M.min.x)/112,ch:(M.max.z-M.min.z)/112,h:new Float32Array(12544).fill(-1e9)};for(let g=0;g<v.count;g++){E.fromBufferAttribute(v,g).applyMatrix4(d.matrixWorld);let S=Math.min(111,Math.max(0,Math.floor((E.x-y.x0)/y.cw))),_=Math.min(111,Math.max(0,Math.floor((E.z-y.z0)/y.ch)))*112+S;E.y>y.h[_]&&(y.h[_]=E.y)}for(let g=0;g<6;g++){let S=y.h.slice();for(let w=0;w<112;w++)for(let _=0;_<112;_++){let l=w*112+_;if(S[l]>-1e8)continue;let z=-1e9;for(let[b,k]of[[1,0],[-1,0],[0,1],[0,-1]]){let T=_+b,H=w+k;if(T<0||H<0||T>=112||H>=112)continue;let W=S[H*112+T];W>z&&(z=W)}z>-1e8&&(y.h[l]=z)}}for(let g=0;g<12544;g++)y.h[g]<-1e8&&(y.h[g]=0);r.grid=y}function s(d,x){let v=r.grid;if(!v)return 0;let E=(d-v.x0)/v.cw-.5,M=(x-v.z0)/v.ch-.5;if(E<-1||M<-1||E>v.N||M>v.N)return 0;let y=Math.min(v.N-2,Math.max(0,Math.floor(E))),g=Math.min(v.N-2,Math.max(0,Math.floor(M))),S=Math.min(1,Math.max(0,E-y)),w=Math.min(1,Math.max(0,M-g)),_=v.h,l=v.N,z=_[g*l+y]*(1-S)+_[g*l+y+1]*S,b=_[(g+1)*l+y]*(1-S)+_[(g+1)*l+y+1]*S;return z*(1-w)+b*w}let c=new $,u=new $;function p(d,x,v){d.updateWorldMatrix(!0,!1),d.geometry.computeBoundingBox();let E=new $;d.matrixWorld.decompose(new $,new Kt,E);let M=d.geometry.boundingBox.clone();M.min.x-=x/E.x,M.max.x+=x/E.x,M.min.y-=x/E.y,M.max.y+=x/E.y,M.min.z-=x/E.z,M.max.z+=x/E.z,r.boxes.push({mat:d.matrixWorld.clone(),inv:d.matrixWorld.clone().invert(),bb:M,tag:v})}function h(d,x){d.updateWorldMatrix(!0,!1);let v=d.geometry.attributes.position,E=new $,M=[],y=0,g=0,S=-1e9;for(let W=0;W<v.count;W+=Math.max(1,Math.floor(v.count/2e3)))E.fromBufferAttribute(v,W).applyMatrix4(d.matrixWorld),M.push([E.x,E.z]),y+=E.x,g+=E.z,S=Math.max(S,E.y);y/=M.length,g/=M.length;let w=0,_=0,l=0;for(let[W,B]of M)w+=(W-y)**2,_+=(W-y)*(B-g),l+=(B-g)**2;let z=.5*Math.atan2(2*_,w-l),b=Math.cos(z),k=Math.sin(z),T=1e9,H=-1e9;for(let[W,B]of M){let C=(W-y)*b+(B-g)*k;T=Math.min(T,C),H=Math.max(H,C)}r.lines.push({ax:y+b*T,az:g+k*T,bx:y+b*H,bz:g+k*H,r:x,top:S+x})}function i(d,x){let v=d.dot(x);v<0&&d.addScaledVector(x,-v)}function m(d){let x=1e9;for(let E of r.boxes)x=Math.min(x,E.bb.clampPoint(c.copy(d).applyMatrix4(E.inv),c).applyMatrix4(E.mat).distanceTo(d));for(let E of r.lines){let M=E.bx-E.ax,y=E.bz-E.az,g=Math.min(1,Math.max(0,((d.x-E.ax)*M+(d.z-E.az)*y)/(M*M+y*y||1)));x=Math.min(x,Math.hypot(Math.max(0,Math.hypot(d.x-E.ax-g*M,d.z-E.az-g*y)-E.r),Math.max(0,d.y-E.top)))}let v=r.trunk;return v&&(x=Math.min(x,Math.hypot(Math.max(0,Math.hypot(d.x-v.x,d.z-v.z)-v.r),Math.max(0,d.y-v.top)))),x}function f(d,x=!1){let v=e.position;if(!x)for(let S of r.boxes){if(c.copy(v).applyMatrix4(S.inv),!S.bb.containsPoint(c))continue;let w=[c.x-S.bb.min.x,S.bb.max.x-c.x,1/0,S.bb.max.y-c.y,c.z-S.bb.min.z,S.bb.max.z-c.z],_=0;for(let l=1;l<6;l++)w[l]<w[_]&&(_=l);_===0?c.x=S.bb.min.x:_===1?c.x=S.bb.max.x:_===3?c.y=S.bb.max.y:_===4?c.z=S.bb.min.z:c.z=S.bb.max.z,v.copy(c.applyMatrix4(S.mat)),d&&(u.set(_===0?-1:_===1?1:0,_===3?1:0,_===4?-1:_===5?1:0).transformDirection(S.mat),i(d,u))}for(let S of r.lines){if(v.y>S.top)continue;let w=S.bx-S.ax,_=S.bz-S.az,l=w*w+_*_||1,z=Math.min(1,Math.max(0,((v.x-S.ax)*w+(v.z-S.az)*_)/l)),b=v.x-(S.ax+z*w),k=v.z-(S.az+z*_),T=Math.hypot(b,k);if(T<S.r){let H=S.r/Math.max(T,1e-4);v.x=S.ax+z*w+b*H,v.z=S.az+z*_+k*H,d&&T>1e-4&&i(d,u.set(b/T,0,k/T))}}let E=r.trunk;if(E&&v.y<E.top){let S=v.x-E.x,w=v.z-E.z,_=Math.hypot(S,w);if(_<E.r){let l=E.r/Math.max(_,1e-4);v.x=E.x+S*l,v.z=E.z+w*l,d&&_>1e-4&&i(d,u.set(S/_,0,w/_))}}if(x)return;let M=m(v);r.close=M<R4[r.close?1:0];let y=r.close?Math.min(e.near,m1):r.was&&!r.hold?A4:e.near;r.was=r.close,y!==e.near&&(e.near=y,e.updateProjectionMatrix());let g=Math.max(1.2,s(v.x,v.z)+r.eye);v.y<g&&(v.y=g,d&&d.y<0&&(d.y=0))}return{COLLIDE:r,solid:m,groundY:s,registerBox:p,registerLine:h,buildGroundGrid:a,collideCamera:f}}function Ah({camera:e,controls:t,canvas:n,hud:o,stickEl:r,collideCamera:a,fov0:s,touchFirst:c,onHeroKey:u,groundY:p=null,locked:h=()=>!1}){let i=o,m=0,f={on:!0,vel:new $,yaw:0,pitch:0,roll:0,lookX:0,lookY:0,drag:!1,lastX:0,lastY:0,fov0:s,push:{f:0,r:0}};function d(){let L=new $;e.getWorldDirection(L),f.pitch=Math.asin(No.clamp(L.y,-1,1)),f.yaw=Math.atan2(-L.x,-L.z),f.roll=0,f.vel.set(0,0,0),f.lookX=f.lookY=0}let x={f:0,r:0},v=!1;function E(){document.body.classList.contains("touch")||(document.body.classList.add("touch"),v=!0,i.setAttribute("aria-label","Drag to look around. Use the stick to move."))}let M=L=>{L.pointerId===f.dragId&&(f.drag=!1,document.body.classList.remove("dragging"))};n.addEventListener("pointerdown",L=>{if(!(h()||!f.on||L.button>1)&&(L.pointerType==="touch"&&E(),!f.drag)){f.drag=!0,f.dragId=L.pointerId,f.lastX=L.clientX,f.lastY=L.clientY,document.body.classList.add("dragging");try{n.setPointerCapture(L.pointerId)}catch{}}}),addEventListener("pointermove",L=>{if(h()||!f.on||!f.drag||L.pointerId!==f.dragId)return;let A=L.pointerType==="touch"?.003:.0016,R=D=>Math.max(-150,Math.min(150,D));f.lookX-=R(L.clientX-f.lastX)*A,f.lookY-=R(L.clientY-f.lastY)*A,f.lastX=L.clientX,f.lastY=L.clientY}),addEventListener("pointerup",M),addEventListener("pointercancel",M),n.addEventListener("lostpointercapture",M),n.addEventListener("contextmenu",L=>{L.preventDefault(),f.drag&&M({pointerId:f.dragId})});let y=r.querySelector(".knob"),g={id:-1,cx:0,cy:0,R:40};function S(L){let A=L.clientX-g.cx,R=L.clientY-g.cy,D=Math.hypot(A,R),O=Math.min(D/g.R,1),V=D>0?A/D:0,U=D>0?R/D:0,Z=O<.12?0:(O-.12)/.88;x.r=V*Z,x.f=-U*Z,y.style.transform=`translate(${(V*O*g.R).toFixed(1)}px, ${(U*O*g.R).toFixed(1)}px)`}function w(L){L&&L.pointerId!==g.id||(g.id=-1,x.f=x.r=0,r.classList.remove("live"),y.style.transform="")}r.addEventListener("pointerdown",L=>{if(h()||g.id>=0)return;E();let A=r.getBoundingClientRect();g.cx=A.left+A.width/2,g.cy=A.top+A.height/2,g.id=L.pointerId,r.classList.add("live");try{r.setPointerCapture(L.pointerId)}catch{}S(L),L.preventDefault()}),r.addEventListener("pointermove",L=>{L.pointerId===g.id&&S(L)}),r.addEventListener("pointerup",w),r.addEventListener("pointercancel",w),r.addEventListener("lostpointercapture",w),c&&E();function _(L){if(h())return;let R=L>0&&Math.abs(f.lookX)+Math.abs(f.lookY)<1e-7&&!C()?1:1-Math.exp(-L*14),D=f.lookX*R,O=f.lookY*R;f.lookX-=D,f.lookY-=O,f.yaw+=D,f.pitch=No.clamp(f.pitch+O,-1.25,1.25);let V=f.yaw,U=f.pitch,Z=Math.cos(U);f.push.f=(b.w?1:0)-(b.s?1:0)+x.f,f.push.r=(b.d?1:0)-(b.a?1:0)+x.r;let X=f.ground,Y=X&&X.update(e.position,L),re=!!(Y&&Y.walk),ae=re?T.set(-Math.sin(V),0,-Math.cos(V)):T.set(-Math.sin(V)*Z,Math.sin(U),-Math.cos(V)*Z),ne=H.set(Math.cos(V),0,-Math.sin(V)),Q=W.set(0,0,0);b.w&&Q.add(ae),b.s&&Q.sub(ae),b.d&&Q.add(ne),b.a&&Q.sub(ne),(x.f||x.r)&&Q.addScaledVector(ae,x.f).addScaledVector(ne,x.r);let ee=Q.lengthSq()>0,se=p?p(e.position.x,e.position.z):0,te=se>.15?1-Math.min(1,Math.max(0,(e.position.y-se-6)/14)):0,oe=Y?Y.speed:18,G=oe+(Math.min(oe,9)-oe)*te;if(ee){let P=Q.length();Q.multiplyScalar(G*Math.min(P,1)/P)}let I=ee?4:6;if(ee&&(m+=L,m>=.65&&i.classList.add("used")),f.vel.lerp(Q,1-Math.exp(-L*I)),!ee&&f.vel.lengthSq()<1e-4&&f.vel.set(0,0,0),e.position.addScaledVector(f.vel,L),re)X.constrain(e.position,f.vel,L);else{e.position.y<1.2&&(e.position.y=1.2,f.vel.y<0&&(f.vel.y=0));let P=e.position.x-14.5,q=e.position.z,j=Math.hypot(P,q);j>300&&(e.position.x=14.5+P*300/j,e.position.z=q*300/j)}f.roll=0,e.rotation.set(U,V,0,"YXZ"),X?.guiding||a(f.vel,re),t.target.copy(e.position).addScaledVector(ae,60)}let l=new Set(["w","a","s","d"]);function z(L){return L instanceof Element&&!!L.closest('input, select, textarea, [contenteditable="true"]')}addEventListener("keydown",L=>{if(h()||L.repeat||L.isComposing||L.metaKey||L.ctrlKey||L.altKey||z(L.target))return;let A=L.key.toLowerCase();if(A==="h"){f.ground?.guiding||u();return}l.has(A)&&(b[A]=!0,i.querySelector(`[data-key="${A}"]`).classList.add("held"),L.preventDefault())}),addEventListener("keyup",L=>{let A=L.key.toLowerCase();l.has(A)&&(b[A]=!1,i.querySelector(`[data-key="${A}"]`).classList.remove("held"))});let b={w:!1,a:!1,s:!1,d:!1};function k(){for(let L in b)b[L]=!1;i.querySelectorAll(".held").forEach(L=>L.classList.remove("held")),f.drag=!1,document.body.classList.remove("dragging"),f.lookX=f.lookY=0,f.vel.set(0,0,0),w()}addEventListener("blur",k),addEventListener("focusin",L=>{z(L.target)&&k()}),addEventListener("visibilitychange",()=>{document.hidden&&k()});let T=new $,H=new $,W=new $;function B(L){if(h()||!(b.w||b.a||b.s||b.d)||(e.getWorldDirection(T),T.y=0,T.lengthSq()<1e-6))return;T.normalize(),H.set(-T.z,0,T.x);let A=Math.max(t.getDistance(),8)*.2*L;W.set(0,0,0),b.w&&W.addScaledVector(T,A),b.s&&W.addScaledVector(T,-A),b.d&&W.addScaledVector(H,A),b.a&&W.addScaledVector(H,-A),e.position.add(W),t.target.add(W);let R=t.target.x-14.5,D=t.target.z,O=Math.hypot(R,D);if(O>260){let V=260/O,U=new $(R*(V-1),0,D*(V-1));t.target.add(U),e.position.add(U)}}function C(){return b.w||b.a||b.s||b.d||!!(x.f||x.r)||f.drag||f.vel.lengthSq()>1e-4||Math.abs(f.lookX)+Math.abs(f.lookY)>1e-4}return{FLY:f,MOVE:x,KEYS:b,syncFromCamera:d,fly:_,walk:B,releaseMovement:k,enableTouch:E,active:C,get touchActive(){return v}}}function Rh({renderer:e,q:t,touchFirst:n,dev:o,knobs:r,mirrorTarget:a,onDprChange:s,light:c=!1,hooks:u={}}){let p=n||t.get("tier")==="phone"||c;p&&(r.shadow=2048),o&&t.get("shadow")&&(r.shadow=+t.get("shadow"));let h=B=>Math.min(B,c?1:p?1.5:2),i=h(devicePixelRatio),m=()=>t.get("dpr")?Math.max(.5,Math.min(+t.get("dpr")||i,i)):i,f=m(),d=p?2e6:42e5,x=B=>{let C=innerWidth*innerHeight*B*B;return C>d?B*Math.sqrt(d/C):B},v={on:!t.has("capture")&&t.get("tier")!=="full"&&!t.get("dpr"),readyAt:0,t0:performance.now(),dts:[],span:0,period:1/0,late:0,calm:0,lastDown:0,lastStepUp:0,step:0,applied:[],undo:[],ups:[],ladder:p?[{dpr:1.25},{dpr:1},{kuwHalf:!0},{shadow:1024},{shadowHold:!0}]:[{dpr:1.5},{dpr:1.25},{mirror:256},{shadow:2048},{shadow:1024},{mirrorHalf:!0},{samples:0},{bladeNear:.5},{dpr:1}]},E=1/0;function M(){e.setDrawingBufferSize(innerWidth,innerHeight,x(f)),s()}function y(B){f=B,M()}let g,S=!1;function w(){clearTimeout(g),S=!1,g=setTimeout(()=>{S=innerWidth>0&&innerHeight>0},100)}function _(){return S?(S=!1,M(),!0):!1}function l(){typeof matchMedia=="function"&&matchMedia(`(resolution: ${devicePixelRatio}dppx)`).addEventListener("change",()=>{i=h(devicePixelRatio),f=Math.min(m(),E),w(),l()},{once:!0})}l();function z(B){let C=[];if(B.dpr!==void 0){if(B.dpr>=f)return null;let L=E;E=B.dpr,y(Math.min(f,E)),C.push(()=>{E=L,y(Math.min(m(),E))})}if(B.mirror){let L=a();if(!L)return null;let A=L.width;L.setSize(B.mirror,B.mirror),C.push(()=>L.setSize(A,A))}if(B.shadow){let L=r.shadow;r.shadow=Math.min(r.shadow||4096,B.shadow),C.push(()=>{r.shadow=L})}if(B.mirrorHalf){let L=r.mirrorHalf;r.mirrorHalf=!0,C.push(()=>{r.mirrorHalf=L})}if(B.shadowHold){let L=r.shadowHold;r.shadowHold=!0,C.push(()=>{r.shadowHold=L})}if(B.kuwHalf&&u.kuwHalf){let L=u.kuwHalf(!0);C.push(()=>u.kuwHalf(L))}if(B.samples!==void 0&&u.samples){let L=u.samples(B.samples);C.push(()=>u.samples(L))}if(B.bladeNear!==void 0&&u.bladeNear){let L=u.bladeNear(B.bladeNear);C.push(()=>u.bladeNear(L))}return v.applied.push(B),console.info("tier: "+JSON.stringify(B)+" (late frames)"),()=>{for(let L of C)L();v.applied.splice(v.applied.lastIndexOf(B),1),console.info("tier: back from "+JSON.stringify(B))}}let b=2e3,k=1e4;function T(B){return B.sort((C,L)=>C-L),B[Math.floor(B.length*.1)]}if(v.on&&typeof requestAnimationFrame=="function"){let B=[],C=0,L=performance.now(),A=R=>{let D=R-L;L=R,D>0&&D<200&&(B.push(D),C+=D),C>=b&&B.length>=30&&(v.period=Math.min(v.period,T(B)),B.length=0,C=0),!v.readyAt&&performance.now()-v.t0<6e4&&requestAnimationFrame(A)};requestAnimationFrame(R=>{L=R,requestAnimationFrame(A)})}function H(B,C,L=20){if(B>=200||(v.dts.push(B),v.span+=B,v.span<b||v.dts.length<30))return;let A=v.dts;v.dts=[],v.span=0,v.period=Math.min(v.period,T(A));let R=Math.max(1.5*v.period,L),D=0;for(let V of A)V>R&&D++;if(v.late=D/A.length,v.late>.2){if(v.calm=0,C-v.lastDown<4e3&&v.lastStepUp<v.lastDown)return;for(;v.step<v.ladder.length;){let V=v.step++,U=z(v.ladder[V]);if(U){v.undo.push({i:V,undo:U}),v.lastDown=C;break}}return}v.calm=v.late<.02?v.calm+b:0;let O=v.undo[v.undo.length-1];v.calm<k||!O||(v.ups[O.i]||0)>=2||(v.undo.pop(),O.undo(),v.step=O.i,v.ups[O.i]=(v.ups[O.i]||0)+1,v.calm=0,v.lastStepUp=C)}return{memory:p,light:c,TIER:v,get dpr(){return f},fitDpr:x,applyDpr:y,tierApply:z,tierStep:H,wholeLadder:()=>{for(let B of v.ladder)z(B);v.step=v.ladder.length},requestResize:w,resizeForFrame:_,get resizePending(){return S}}}function p1(e,t){let n=e.capabilities.getMaxAnisotropy();e.capabilities.getMaxAnisotropy=()=>Math.min(t,n)}function Lh(e){let n=new Uint8Array(131072),o=30263;function r(i,m){let f=new Float32Array(i*m);for(let d=0;d<f.length;d++)o=Math.imul(o,1664525)+1013904223>>>0,f[d]=o/4294967296-.5;return(d,x)=>{let v=d*i/256,E=x*m/256,M=Math.floor(v),y=Math.floor(E),g=v-M,S=E-y,w=_=>f[_*i+M]*(1-g)+f[_*i+(M+1)%i]*g;return w(y)*(1-S)+w((y+1)%m)*S}}let a=r(256,256),s=r(108,132),c=r(36,95),u=r(21,18),p=i=>Math.min(255,Math.max(0,Math.round(127.5+255*i)));for(let i=0;i<256;i++)for(let m=0;m<256;m++){let f=2*(i*256+m),d=c(m,i);n[f]=p(.54*a(m,i)+.67*s(m,i)+.38*d),n[f+1]=p(1.08*u(m,i)+.46*d)}let h=new e.DataTexture(n,256,256,e.RGFormat);return h.wrapS=h.wrapT=e.RepeatWrapping,h.minFilter=h.magFilter=e.LinearFilter,h.needsUpdate=!0,h}var h1=8,v1=12,L4=2;function B4(e,t,n=0,o=0,r=t){return e?Math.min(t,Math.ceil(t*(1-e/v1))+1+Math.ceil((n*1.3+o/4)*r)):t}var x1=(e,t=0)=>e+L4+2+t;function Bh(e,t){let n=!!e.createQuery,o=e.ANY_SAMPLES_PASSED,r=new mt({name:"skyline",depthTest:!1,depthWrite:!1,colorWrite:!1,uniforms:t,vertexShader:"void main(){ gl_Position = vec4(position.xy, 0.0, 1.0); }",fragmentShader:`precision highp float; uniform sampler2D tDepth; uniform float uNear, uFar;
      void main(){ float dz = texelFetch(tDepth, ivec2(gl_FragCoord.xy), 0).r; if (uNear*uFar/(uFar-dz*(uFar-uNear)) >= 2100.) discard; gl_FragColor = vec4(1.0); }`}),a=new Nn,s=[],c=new ze,u=new ze,p=new $,h=new $,i=new Kt,m=new Kt,f=new $,d=0,x=0,v=!1,E=!1,M=new ze,y=new ze;for(let g=0;n&&g<h1;g++){let S=new _e(new Qo(2,2/v1).translate(0,1-(2*g+1)/v1,0),r);S.frustumCulled=!1,S.renderOrder=g,S.onBeforeRender=()=>{e.beginQuery(o,s[g]||=e.createQuery())},S.onAfterRender=()=>e.endQuery(o),a.add(S)}return{scene:a,get clear(){return d},line(g,S){if(!n)return S;if(v&&e.getQueryParameter(s[h1-1],e.QUERY_RESULT_AVAILABLE)){for(v=!1,d=0;!E&&d<h1&&!e.getQueryParameter(s[d],e.QUERY_RESULT);)d++;c.copy(M),u.copy(y),x=d?4:20}if(!d)return S;c.decompose(p,i,f),g.matrixWorld.decompose(h,m,f);let w=i.angleTo(m),_=p.distanceTo(h),l=.5*S*Math.abs(g.projectionMatrix.elements[5]);return w>.2||_>2||!u.equals(g.projectionMatrix)?(d=0,E=v,x=Math.min(x,4),S):B4(d,S,w,_,l)},ask(g){return!n||v||e.isContextLost()||x-- >0?!1:(v=!0,E=!1,M.copy(g.matrixWorld),y.copy(g.projectionMatrix),!0)}}}function Hh({renderer:e,samples:t,halfKuwahara:n=!1}){let o=new xa(2,2,{minFilter:vn,magFilter:vn,colorSpace:xn,samples:t});o.depthTexture=new Ai(2,2),o.depthTexture.type=mf;let r=new Nn,a=new bf(-1,1,1,-1,0,1),s=new mt({defines:{FAST:1,CEL:0},uniforms:{tPaper:{value:Lh(Re)},tDiffuse:{value:o.texture},tDepth:{value:o.depthTexture},tBox:{value:null},uRes:{value:new ke(2,2)},uRadius:{value:4},uGrain:{value:.04},uMix:{value:.12},uEdge:{value:.35},uSat:{value:1.1},uCel:{value:0},uSepia:{value:.1},uTime:{value:0},uNear:{value:.5},uFar:{value:6e3}},vertexShader:`varying vec2 vUv;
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
      }`});r.add(new _e(new Qo(2,2),s));let c=new mt({defines:{FAST:0,CEL:0},uniforms:s.uniforms,vertexShader:s.vertexShader,fragmentShader:s.fragmentShader}),u=new Nn;u.add(new _e(new Qo(2,2),c));let p=Bh(e.getContext(),{tDepth:s.uniforms.tDepth,uNear:s.uniforms.uNear,uFar:s.uniforms.uFar}),h=0;function i(A,R,D){let O=e.autoClear;A.scissorTest=!1,e.setRenderTarget(A),e.clear(),A.scissor.set(0,0,A.width,Math.min(D,A.height)),A.scissorTest=!0,e.setRenderTarget(A),e.autoClear=!1,e.render(R,a),e.autoClear=O,A.scissorTest=!1}let m=n,f,d;function x(){let A=m?vn:ha,R={type:dr,minFilter:A,magFilter:A,depthBuffer:!1,generateMipmaps:!1};f?.dispose(),d?.dispose(),f=new xa(2,2,{...R,minFilter:ha,magFilter:ha}),d=new xa(2,2,R)}x();let v=new mt({glslVersion:Ac,uniforms:{tA:{value:null},uStep:{value:new ke}},vertexShader:`varying vec2 vUv;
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
      }`}),E=new mt({glslVersion:Ac,uniforms:{tA:{value:null},uStep:{value:new ke}},vertexShader:v.vertexShader,fragmentShader:`precision highp float;
      varying vec2 vUv;
      uniform sampler2D tA; uniform vec2 uStep;
      layout(location = 0) out vec4 oBox;
      void main(){
        vec4 row[5], sum = vec4(0.);
        for (int i = 0; i < 5; i++){ row[i] = texture2D(tA, vUv + float(i - 2) * uStep); sum += row[i]; }
        vec3 mean = sum.rgb * .2; float a = sum.a;
        for (int i = 0; i < 5; i++){ vec3 d = row[i].rgb - mean; a += dot(d, d); }
        oBox = vec4(mean, a * .2);
      }`}),M=new Nn,y=new Nn;M.add(new _e(new Qo(2,2),v)),y.add(new _e(new Qo(2,2),E));let g=(()=>{let A=e.getContext();return!!(A.getExtension("EXT_color_buffer_float")||A.getExtension("EXT_color_buffer_half_float"))})();g||console.warn("post: no float colour buffers - Kuwahara keeps the 100-tap loop");function S(){let A=e.getPixelRatio(),R=Math.floor(innerWidth*A),D=Math.floor(innerHeight*A);o.setSize(R,D);let O=m?.5:1;f.setSize(Math.ceil(R*O),Math.ceil(D*O)),d.setSize(f.width,f.height),s.uniforms.tDepth.value=o.depthTexture,s.uniforms.uRes.value.set(R,D)}S();let w=null,_=A=>{w=A},l=null,z=A=>{l=A};function b(A,R,D){k(A,R,D),l?.(o,R)}function k(A,R,D){s.uniforms.uNear.value=R.near,s.uniforms.uFar.value=R.far,e.setRenderTarget(o),e.render(A,R);let O=w?w(o,R):o.texture;s.uniforms.tDiffuse.value=O;let V=g&&!D.kuwLoop&&s.uniforms.uRadius.value===4&&s.uniforms.uMix.value>.001,U=s.uniforms.uCel.value>.001?1:0,Z=V&&!m&&!U&&D.skyline!==!1,X=Z?p.line(R,o.height):o.height,Y=h===2?X:o.height,re=Y<o.height;if(b.line=Y/o.height,V){let se=v.uniforms;se.tA.value=O,se.uStep.value.set(1/o.width,0),re?i(f,M,x1(Y,3)):(e.setRenderTarget(f),e.render(M,a)),E.uniforms.tA.value=f.texture,E.uniforms.uStep.value.set(0,1/f.height),re?i(d,y,x1(Y)):(e.setRenderTarget(d),e.render(y,a)),s.uniforms.tBox.value=d.texture}let ae=s.defines;(ae.FAST!==+V||ae.CEL!==U)&&(ae.FAST=+V,ae.CEL=U,s.needsUpdate=!0),e.setRenderTarget(null),X<o.height&&!h&&(h=1,e.compileAsync(u,a).then(()=>{h=2},()=>{}));let ne=Z&&p.ask(R);if(!re&&!ne)return e.render(r,a);let Q=e.autoClear,ee=e.getPixelRatio();e.clear(),e.autoClear=!1,ne&&e.render(p.scene,a),re&&(e.setScissorTest(!0),e.setScissor(0,0,o.width,(Y+.5)/ee)),e.render(r,a),re&&(e.setScissor(0,(Y+.5)/ee,o.width,o.height),e.render(u,a),e.setScissorTest(!1)),e.autoClear=Q}async function T(A,R,D=null,O=[]){let V=e.getRenderTarget(),U=A.fog;try{e.setRenderTarget(o);let Z=D?e.compileAsync(H(D),R,A):e.compileAsync(A,R),X=null;try{A.fog=null,X=O.length&&e.compileAsync(H(O),R,A)}finally{A.fog=U}let Y=g&&Promise.all([M,y].map(ae=>e.compileAsync(ae,a)));e.setRenderTarget(null),s.defines.FAST=+g;let re=e.compileAsync(r,a);await Promise.all([Z,X,Y,re])}finally{e.setRenderTarget(V)}}let H=A=>({traverse:R=>A.forEach(R),traverseVisible(){}});function W(A,R,D){let O=e.getRenderTarget();try{e.setRenderTarget(o),e.compile(H([A]),D,R)}finally{e.setRenderTarget(O)}}function B(A){o.samples!==A&&(o.samples=A,o.dispose())}function C(A){m!==!!A&&(m=!!A,x(),S())}return{material:s,skyline:p,resize:S,render:b,setDay:_,setOver:z,prepare:T,prepareOne:W,targets:()=>[{name:"painterly "+o.samples+"x",w:o.width,h:o.height,bpp:8*(o.samples+1)},{name:"kuwahara",w:f.width,h:f.height,bpp:16}],setSamples:B,setKuwaharaHalf:C,get kuwaharaHalf(){return m},get samples(){return o.samples},get target(){return o}}}function J0(e,t,n){let o=Math.max(0,Math.min(1,(n-e)/(t-e)));return o*o*(3-2*o)}function Ch(e,t){let n=e?.uniforms?.uGroundBox?.value;if(!n)return 0;let o=Math.max(n.x-t.x,0,t.x-n.x-n.z),r=Math.max(n.y-t.z,0,t.z-n.y-n.w),a=Math.hypot(o,r);return a<=8?1:1-J0(8,32,a)*(1-J0(.06,.16,(t.y-.02)/a))}function Dh(e,t,n,o){let r=e?.tex?.image,a=e?.uniforms?.uGroundBox?.value;if(!r?.data||!a||t.y>10||t.y<.5)return n;let{width:s,height:c,data:u}=r,p=(t.x-a.x)*s/a.z-1,h=(t.z-a.y)*c/a.w-1;if(!(p>=-.5&&h>=-.5&&p<s-1&&h<c-1))return n;let i=Math.max(0,p),m=Math.max(0,h),f=Math.floor(i),d=Math.floor(m),x=i-f,v=m-d,E=4*(f+d*s)+3,M=E+4*s,y=u[E]+(u[E+4]-u[E])*x,g=u[M]+(u[M+4]-u[M])*x,S=8-(y+(g-y)*v)*(16/255),w=J0(2.9,6.3,S)*(1-J0(5.5,10,t.y));return n+(Math.min(o?.085:.13,n)-n)*w}var ei=class e extends _e{constructor(t,n={}){super(t),this.isReflector=!0,this.type="Reflector",this.camera=new Ti;let o=this,r=n.color!==void 0?new $e(n.color):new $e(8355711),a=n.textureWidth||512,s=n.textureHeight||512,c=n.clipBias||0,u=n.shader||e.ReflectorShader,p=n.multisample!==void 0?n.multisample:4,h=new wf,i=new $,m=new $,f=new $,d=new ze,x=new $(0,0,-1),v=new Mt,E=new $,M=new $,y=new Mt,g=new ze,S=new ze,w=this.camera,_=new xa(a,s,{samples:p,type:dr}),l=new ze;this.projectionInverse=l,n.soft&&(_.texture.generateMipmaps=!0,_.texture.minFilter=Ei,_.depthTexture=new Ai(a,s));let z=new mt({name:u.name!==void 0?u.name:"unspecified",uniforms:yf.clone(u.uniforms),fragmentShader:u.fragmentShader,vertexShader:u.vertexShader});z.uniforms.tDiffuse.value=_.texture,z.uniforms.color.value=r,z.uniforms.textureMatrix.value=g,this.material=z,this.onBeforeRender=function(b,k,T){if(o.holdAll&&!o.holdDirection||(m.setFromMatrixPosition(o.matrixWorld),f.setFromMatrixPosition(T.matrixWorld),d.extractRotation(o.matrixWorld),i.set(0,0,1),i.applyMatrix4(d),E.subVectors(m,f),E.dot(i)>0))return;if(E.reflect(i).negate(),E.add(m),d.extractRotation(T.matrixWorld),x.set(0,0,-1),x.applyMatrix4(d),x.add(f),M.subVectors(m,x),M.reflect(i).negate(),M.add(m),w.position.copy(E),o.holdAll){w.updateMatrixWorld(),g.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),g.multiply(S),g.multiply(w.matrixWorldInverse),g.multiply(o.matrixWorld);return}if(w.up.set(0,1,0),w.up.applyMatrix4(d),w.up.reflect(i),w.lookAt(M),w.far=T.far,w.updateMatrixWorld(),w.projectionMatrix.copy(T.projectionMatrix),w.projectionMatrix.elements[8]*=-1,o.margin>1){let A=w.projectionMatrix.elements,R=o.margin;A[0]/=R,A[5]/=R,A[8]/=R,A[9]/=R}{let A=w.projectionMatrix.elements,R=A[14]/(A[10]-1),D=6e4;A[10]=-(D+R)/(D-R),A[14]=-2*D*R/(D-R)}S.copy(w.projectionMatrix),g.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),g.multiply(w.projectionMatrix),g.multiply(w.matrixWorldInverse),g.multiply(o.matrixWorld),h.setFromNormalAndCoplanarPoint(i,m),h.applyMatrix4(w.matrixWorldInverse),v.set(h.normal.x,h.normal.y,h.normal.z,h.constant);let H=w.projectionMatrix;if(y.x=(Math.sign(v.x)+H.elements[8])/H.elements[0],y.y=(Math.sign(v.y)+H.elements[9])/H.elements[5],y.z=-1,y.w=(1+H.elements[10])/H.elements[14],v.multiplyScalar(2/v.dot(y)),H.elements[2]=v.x,H.elements[6]=v.y,H.elements[10]=v.z+1-c,H.elements[14]=v.w,o.holdTexture)return;l.copy(H).invert(),o.visible=!1;let W=b.getRenderTarget(),B=b.xr.enabled,C=b.shadowMap.autoUpdate;b.xr.enabled=!1,b.shadowMap.autoUpdate=!1,b.setRenderTarget(_),b.state.buffers.depth.setMask(!0),b.autoClear===!1&&b.clear(),b.render(k,w),b.xr.enabled=B,b.shadowMap.autoUpdate=C,b.setRenderTarget(W);let L=T.viewport;L!==void 0&&b.state.viewport(L),o.visible=!0},this.getRenderTarget=function(){return _},this.dispose=function(){_.dispose(),o.material.dispose()}}};ei.ReflectorShader={name:"ReflectorShader",uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null}},vertexShader:`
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

		}`};function Wh(e){let t=null,n=!1,o=!1,r=!1,a=0,s=e.ANY_SAMPLES_PASSED_CONSERVATIVE;return{update(c){return c||(o=r=!1,a=0),t&&!n&&e.getQueryParameter(t,e.QUERY_RESULT_AVAILABLE)&&(r=o&&!e.getQueryParameter(t,e.QUERY_RESULT),e.deleteQuery(t),t=null),r},begin(c){t||c<a||!e.createQuery||e.isContextLost()||(t=e.createQuery(),t&&(o=n=!0,e.beginQuery(s,t),a=c+(r?75:240)))},end(){n&&(e.endQuery(s),n=!1)}}}function Ph(e,t,n,o,r=!1){return e&&n>=0&&n<(t?330:r?125:o?63:32)}var So={every:8,at:[-15.4,-11.9],out:[-.765,-.644],near:7.2,wider:.28,comes:7,goes:2.6,up:.0085,down:.0035},{floor:H4,min:g1,max:y1,sin:C4}=Math,ti=(e,t,n)=>(n=g1(1,y1(0,(n-e)/(t-e))),n*n*(3-2*n)),D4=e=>.8+.2*C4(e*2.399),W4=.32,Fh=.3;function P4(e){let t=e/So.every-W4,n=H4(t),o=t-n,r=D4(n);return{rise:(So.up*r+So.down)*ti(0,Fh,o)*(1-ti(Fh,1,o))-So.down*1,shine:r*ti(.03,.22,o)*(1-ti(.34,.86,o))}}function Nh(e){let t=0,n=null;return{want:0,get strength(){return t},tick(o){let r=n===null?0:g1(.1,y1(0,o-n));if(n=o,t=this.want?g1(1,t+r/So.comes):y1(0,t-r/So.goes),!t)return e.x&&e.set(0,0,0,0),0;let a=ti(0,1,t),{rise:s,shine:c}=P4(o);return e.set(a,o/So.every,c,0),a*s}}}var ea=e=>{let t=String(e);return t.includes(".")?t:t+"."},Oh=`uniform vec4 uSwell;

      vec3 swellAt(vec2 w,float coast,float px){
        vec2 q=w-vec2(${So.at.map(ea)}), o=vec2(${So.out.map(ea)}); float off=dot(q,o), along=dot(q,vec2(-o.y,o.x));
        off+=(2.6*sin(along*.041+.9)+1.1*sin(along*.113+1.7+uTime*.03))*smoothstep(4.,40.,off); off=max(mix(coast,off,smoothstep(2.,7.6,coast)),0.);
        float beat=uSwell.y+log(1.+off*${ea(So.wider)}/${ea(So.near)})/${ea(So.wider)}, id=floor(beat), f=fract(beat), wide=${ea(So.near)}+${ea(So.wider)}*off;
        float k=uSwell.x*(.80+.20*sin(id*2.399))*(.62+.76*vnoise(vec2(along/(wide*2.6)+id*5.3,id*3.1)))*smoothstep(5.,16.,wide/px)*(1.-smoothstep(260.,620.,off));
        float soft=.034+1.5*px/wide, brow=smoothstep(.49-soft,.49+soft,f+.030*(vnoise(vec2(along/(wide*.30)+id*3.7,2.+uTime*.06))-.5)), light=brow*(.30+.70*(1.-smoothstep(.49,.60,f)))*(1.-smoothstep(.52,.97,f)), dash=vnoise(vec2(along/(wide*.85)-uTime*.05+id*9.7,f*5.+id*2.3));
        return vec3(k*sin(6.2831853*f),k*light*(.45+.85*smoothstep(.30,.74,dash)),k*smoothstep(.12,.46,f)*(1.-brow));
      }
`;function Ih({renderer:e,camera:t,scene:n,memoryTier:o,time:r,shadow:a,boatWaterline:s,sun:c,dev:u=[],ground:p=null,mirror:{MIRROR:h,MIRROR_KEEP:i,LOD:m,knobs:f,applyBladeLod:d,skip:x=[],leaf:v=null,holdFrame:E=null,lods:M=null}}){let y=new ei(new Bi(2620,72),{clipBias:0,textureWidth:512,textureHeight:512,color:16777215,soft:!0,multisample:o&&!(typeof location<"u"&&/[?&]mmsaa=4/.test(location.search))?0:4});y.margin=o?1.12:1;{let L=e.getContext();!L.getExtension("EXT_color_buffer_float")&&!L.getExtension("EXT_color_buffer_half_float")&&(y.getRenderTarget().texture.type=_i)}y.rotation.x=-Math.PI/2,y.position.set(14.5,.02,0);let g=y.material;g.uniforms.uSwell={value:new Mt};let S=y.userData.swell=Nh(g.uniforms.uSwell.value);g.uniforms.uTime=r,g.uniforms.uAway={value:0},Object.assign(g.uniforms,{uShMatrix:a.matrix,uShMap:a.map,uShSize:a.size,uShOn:a.on,uShLite:a.lite}),g.uniforms.uBoatPointCount={value:0},g.uniforms.uBoatPlanes={value:Array.from({length:32},()=>new $)},g.uniforms.uBoatCenter={value:new ke},s.then(L=>{F4(L).forEach((A,R)=>g.uniforms.uBoatPlanes.value[R].set(...A)),g.uniforms.uBoatCenter.value.set(...L.center),g.uniforms.uBoatPointCount.value=L.polygon.length}).catch(L=>console.error(L));let w=y.getRenderTarget();y.userData.mirror={width:512,setSize(L){this.width=L,this.shape()},shape(){let L=o?Math.sqrt(No.clamp(t.aspect,.4,2.5)):1,A=4*Math.round(this.width*L/4),R=4*Math.round(this.width/L/4);(A!==w.width||R!==w.height)&&w.setSize(A,R)}};let _=Wh(e.getContext()),l=-1/0;Object.assign(g.uniforms,{tMirrorDepth:{value:w.depthTexture},uMirrorProjInv:{value:y.projectionInverse},uMirrorRad:{value:new ke(1,1)},uMirrorSize:{value:new ke(w.width,w.height)},uSoft:{value:new ke(.008,1)}}),g.uniforms.uSun=c;let z=Array.from({length:6},()=>new Mt(0,0,0,0));g.uniforms.uRip={value:z},g.uniforms.uGlitter={value:new Mt(.1,1.05,.14,.78)},Object.assign(g.uniforms,{uBoatAxis:st.axis,uBoatHeave:st.heave,uBoatRoll:st.roll,uBoatPitch:st.pitch}),g.uniforms.uCamF={value:new ke(0,-1)},g.uniforms.uVfov={value:No.degToRad(t.fov)},g.uniforms.uCamPitch={value:0},p&&Object.assign(g.uniforms,p.uniforms,{uBedTile:ba.bed}),o&&(g.defines=Object.assign(g.defines||{},{CHEAP_WATER:""}));for(let L of u)g.defines=Object.assign(g.defines||{},{["WDEV_"+L.toUpperCase()]:""});y.updateMatrixWorld(!0),g.uniforms.uSeaWorldInverse={value:y.matrixWorld.clone().invert()},g.polygonOffset=!1,p&&(g.blending=cf,g.blendSrcAlpha=lf,g.blendDstAlpha=ff),g.vertexShader=`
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
      radius+=vec2(1.52/${(2*Lo.half).toFixed(1)})+1.1/max(vec2(1.),uShSize);
      vWaterShadow=vec4(max(vec2(0.),centre-radius),min(vec2(1.),centre+radius));`:"vWaterShadow=vec4(0.,0.,1.,1.);"}
      gl_Position = projectionMatrix * viewMatrix * wp;
    }`,g.fragmentShader=`
    ${vo}
    ${p?`#define WATER_GROUND
`+In+Nf:""}
    ${Bd}
    ${Zf}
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
    ${Oh}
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
          const float BOX = ${(2*Lo.half).toFixed(1)};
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
    }`;{let L=y.onBeforeRender,A=new eo,R=new ze,D=[];y.drawMirror=function(...V){if(f.noMirror)return;let U=f.mirrorHoldMode!=="texture";y.holdAll=k&&U,y.holdDirection=f.mirrorHoldMode==="direction",y.holdTexture=k&&!U,k||y.userData.mirror.shape();let Z=()=>{L.apply(this,V);let ae=y.camera.projectionMatrix.elements;g.uniforms.uMirrorRad.value.set(ae[0]/2,ae[5]/2),g.uniforms.uMirrorSize.value.set(w.width,w.height)};if(k){(!y.holdAll||y.holdDirection)&&Z();return}T.copy(t.matrixWorld),H.copy(t.projectionMatrix),l=performance.now(),M&&M.mirror(),h.value=1;let X=a.lite.value;X&&f.mirrorPlain!==!1&&(a.lite.value=2);let Y=i.value;f.mirrorKeep===void 0&&(i.value=Dh(p,t.position,Y,o));let re=f.mirrorKeep===void 0?Ch(p,t.position):0;d(t,i.value,m.value>=.5,f.lodRangeOff,!0,re),v&&v.mirror();for(let ae of x)D.push(ae.visible),ae.visible=!1;try{Z()}finally{h.value=0,a.lite.value=X,i.value=Y;for(let ae=x.length-1;ae>=0;ae--)x[ae].visible=D.pop();v&&v.main(),M&&M.main(),d(t,1,m.value>=.5,f.lodRangeOff)}};let O=n.onAfterShadows;n.onAfterShadows=function(V,U,Z){O&&O.apply(this,arguments),!(Z!==t||!y.visible)&&(R.multiplyMatrices(Z.projectionMatrix,Z.matrixWorldInverse),A.setFromProjectionMatrix(R),(!y.frustumCulled||A.intersectsObject(y))&&y.drawMirror(V,U,Z))},y.onBeforeRender=function(V,U,Z){Z===t&&_.begin(performance.now())},y.onAfterRender=function(V,U,Z){Z===t&&_.end()}}y.renderOrder=1,n.add(y);let b=new $,k=!1,T=new ze,H=new ze,W=()=>f.mirrorHold!==void 0&&f.mirrorHold!==null?!!f.mirrorHold:(f.mirrorHalf!==void 0?f.mirrorHalf:o)&&!f.mirrorEveryFrame&&!!(E?E():(B++&1)===1),B=0;function C(L,A,R=!1,D=null){let O=D?Math.hypot(L.position.x-D.x,L.position.z-D.z):1/0,V=R?0:No.smoothstep(O,3.2,6.4);A.value=y.position.y=.02+V*(Xf(g.uniforms.uTime.value)-.02)+S.tick(g.uniforms.uTime.value),y.updateMatrixWorld(),g.uniforms.uSeaWorldInverse.value.copy(y.matrixWorld).invert(),L.updateWorldMatrix(!0,!1);let U=T.equals(L.matrixWorld)&&H.equals(L.projectionMatrix),Z=_.update(U),X=performance.now()-l;f.mirrorHold!=null||f.mirrorEveryFrame||f.mirrorHalf===!1?k=W()&&(f.mirrorHold!=null||U):k=Ph(U,Z,X,o,W()),!(k&&f.mirrorHoldMode!=="texture")&&(L.getWorldDirection(b),y.material.uniforms.uCamPitch.value=Math.min(Math.max(-b.y,0),1),y.material.uniforms.uVfov.value=No.degToRad(L.fov),b.y=0,b.lengthSq()>1e-6&&(b.normalize(),y.material.uniforms.uCamF.value.set(b.x,b.z)))}return{mesh:y,updateCamera:C,ripples:z,swell:S}}function F4({polygon:e,center:t}){return e.map(([n,o],r)=>{let[a,s]=e[(r+1)%e.length],c=Math.hypot(a-n,s-o);if(!c)return[0,0,1];let u=(s-o)/c,p=(n-a)/c;return[u,p,u*(n-t[0])+p*(o-t[1])]})}var ec=.008333333333333333,w1=e=>{let t=Math.sin(e*127.1+37.7)*43758.5453;return t-Math.floor(t)};function qh(e,t,n,o){return{d:[0,0],v:[0,0],a:[0,0],w:2*Math.PI*e,damping:t,drag:n,stiffening:o}}function Uh(){return{remainder:0,trunk:qh(.29,.38,.45,1.8),branches:Array.from({length:6},(e,t)=>qh(.53+.3*w1(t),.3+.12*w1(t+9),.95+.35*w1(t+3),2.2))}}function Gh(e,t,n,o){let r=Math.hypot(...t),a=e.drag*r/(1+r*r/36),s=e.w*e.w*(1+e.stiffening*(e.d[0]**2+e.d[1]**2));for(let c=0;c<2;c++)e.a[c]=a*t[c]-s*e.d[c]-2*e.damping*e.w*e.v[c]-.24*(n?.[c]||0),e.v[c]+=e.a[c]*o,e.d[c]+=e.v[c]*o}function Vh(e,t,n,o){if(!(!Number.isFinite(t)||t<=0))for(e.remainder+=Math.min(t,.1);e.remainder+1e-10>=ec;)Gh(e.trunk,n,null,ec),e.branches.forEach((r,a)=>Gh(r,o[a],e.trunk.a,ec)),e.remainder-=ec}var oi={centers:[[28.627,9.169,-3.422],[29.807,11.739,-3.172],[30.407,10.414,-3.072],[32.167,10.289,-3.572],[31.942,8.319,-2.247],[33.517,13.904,-2.997]],radii:[[2.115,1.411,1.964],[2.037,1.334,1.479],[1.698,1.601,3.128],[1.271,1.77,2.013],[2.313,.917,1.503],[1.833,1.882,1.164]],right:[1,0,0],depth:[0,0,1]};function $h({wind:e,collide:t}){let n={base:3,height:17,cx:24,cz:3,tmp:new ke,bbox:null,dynamics:Uh(),uTrunk:{value:new ke},uBranch:{value:Array.from({length:6},()=>new ke)},uBase:{value:3},uHeight:{value:17},uFlutter:{value:0},uCentre:{value:new ke},uWidth:{value:12},init(u){this.bbox?this.bbox.union(u):this.bbox=u.clone(),u=this.bbox,this.base=u.min.y,this.height=u.max.y-u.min.y,this.cx=(u.min.x+u.max.x)/2,this.cz=(u.min.z+u.max.z)/2,this.uBase.value=this.base,this.uHeight.value=this.height,this.uCentre.value.set(this.cx,this.cz),this.uWidth.value=Math.max(u.max.x-u.min.x,u.max.z-u.min.z),t.trunk&&(t.trunk.top=this.base+.55*this.height)},step(u){let p=e();p.at(this.cx,this.base+this.height*.78,this.cz,this.tmp);let h=this.tmp.toArray();this.uFlutter.value=this.tmp.length();let i=Array.from({length:6},(m,f)=>{let d=f*2.39996323;return p.at(this.cx+Math.cos(d)*this.uWidth.value*.3,this.base+this.height*(.42+f*.095),this.cz+Math.sin(d)*this.uWidth.value*.3,this.tmp),this.tmp.toArray()});Vh(this.dynamics,u,h,i),this.uTrunk.value.fromArray(this.dynamics.trunk.d),this.uBranch.value.forEach((m,f)=>m.fromArray(this.dynamics.branches[f].d))}},o={centers:{value:oi.centers.map(u=>new $(u[0],u[1],u[2]))},radii:{value:oi.radii.map(u=>new $(...u))},right:{value:new $(...oi.right)},depth:{value:new $(...oi.depth)}},r=`#include <map_fragment>
    float leafChroma = max(diffuseColor.r,max(diffuseColor.g,diffuseColor.b))
                     - min(diffuseColor.r,min(diffuseColor.g,diffuseColor.b));
    diffuseColor.a *= smoothstep(.026,.050,leafChroma);



    float leafFoot = fwidth(vMapUv.x) * 1254.0;
    diffuseColor.a *= clamp(1.0 + 0.6 * log2(max(leafFoot, 1.0)), 1.0, 3.0);`;function a(u){if(u&&u.isCompressedTexture){u.userData.bled=!0;return}if(!u||!u.image||u.userData.bled)return;let p=performance.now(),h=u.image.width,i=u.image.height,m=document.createElement("canvas");m.width=h,m.height=i;let f=m.getContext("2d",{willReadFrequently:!0});f.drawImage(u.image,0,0);let d=f.getImageData(0,0,h,i),x=d.data,v=h*i,E=new Float32Array(v),M=0,y=0,g=0,S=0;for(let b=0;b<v;b++){let k=x[b*4],T=x[b*4+1],H=x[b*4+2],W=(Math.max(k,T,H)-Math.min(k,T,H))/255,B=Math.min(Math.max((W-.05)/.07,0),1),C=B*B*(3-2*B);E[b]=C,C>.95&&(M+=k,y+=T,g+=H,S++)}let w=M/Math.max(S,1),_=y/Math.max(S,1),l=g/Math.max(S,1),z=228;for(let b=0;b<v;b++){let k=E[b],T=b*4;if(k<.5)x[T]=w,x[T+1]=_,x[T+2]=l;else if(k<1)for(let H=0;H<3;H++)x[T+H]=Math.min(255,Math.max(0,(x[T+H]-(1-k)*z)/k));x[T+3]=Math.round(k*255)}f.putImageData(d,0,0),u.image=m,u.needsUpdate=!0,u.userData.bled=!0,console.info(`leaf atlas: ${S} leaf texels of ${v}, backdrop -> (${w|0},${_|0},${l|0}), ${(performance.now()-p).toFixed(0)} ms`)}return{Tree:n,TREE_VOLUME:o,LEAF_CUTOUT:r,BARK_DECL:`attribute float _girth; attribute vec3 _grain; varying float vGirth;
#define WOOD_REST (_girth > 0. ? _grain : position)
`,bleedLeafAtlas:a,BARK_GIRTH:`
 vGirth = _girth > 0. ? _girth : 1.;
`}}function jh({scene:e,oilSun:t,plasterLive:n,visibleSunOn:o,shadow:r,knobs:a}){let s=new Jo,c={base:new $(-.84,-.242,-.485).normalize(),light:null,t:.5};{let m=new Bf("#ffedd2",.55);m.castShadow=!0,m.shadow.mapSize.set(4096,4096);let f=m.shadow.camera;f.left=-Lo.half,f.right=Lo.half,f.top=Lo.half,f.bottom=-Lo.half,f.near=Lo.near,f.far=Lo.far,m.shadow.bias=-8e-5,m.shadow.normalBias=.055;let d=new ga;d.position.set(8,2,0),s.add(d),m.target=d,s.add(m),s.add(new Lf("#f4f2e8","#aeb492",.45)),c.light=m,u(.5)}function u(m){c.t=m;let f=(m-.5)*Math.PI*.85,d=c.base.clone().applyAxisAngle(new $(0,1,0),f);t.value.copy(d).negate(),c.light.position.copy(d.multiplyScalar(-420)).add(c.light.target.position)}function p(m){n.value=m?1:0,o.value=m?1:0,m?e.add(s):e.remove(s)}function h(){if(!c.light)return;let m=a.shadow||4096;if(m!==c.light.shadow.mapSize.x){c.light.shadow.mapSize.set(m,m),c.light.shadow.map&&(c.light.shadow.map.dispose(),c.light.shadow.map=null);let f=4096/m;c.light.shadow.bias=-8e-5*f,c.light.shadow.normalBias=.055*f}}function i(){c.light&&(c.light.shadow.map&&(r.map.value=c.light.shadow.map.texture,r.matrix.value.copy(c.light.shadow.matrix),r.size.value.copy(c.light.shadow.mapSize)),r.on.value=s.parent===e&&c.light.shadow.map?r.strength??1:0)}return{SUN:c,sunRig:s,placeSun:u,setLiveLight:p,updateShadowMapSize:h,updateShadowUniforms:i}}var O4=18/36;function tc(e){return 2*Math.atan(O4/Math.min(Math.max(e,1),2.4))*180/Math.PI}console.assert(Math.abs(tc(2.4)-23.5366)<.001,"heroFov(2.4) must be the hero lens, 36 mm on 36 mm at 2.4:1");var Kh=-.135;function I4(e){let t=Math.min(Math.max((e-2.4)/1.1555555555555554,0),1),n=Math.min(Math.max((e-1)/.6,0),1);return(Kh+t*(-.2068-Kh))*n}var q4=.122;function Xh({canvas:e}){let t=new Ti(tc(innerWidth/innerHeight),innerWidth/innerHeight,1.5,6e3),n={shift:q4,hold:1};function o(){t.setViewOffset(innerWidth,innerHeight,I4(innerWidth/innerHeight)*innerWidth*n.hold,-n.shift*innerHeight*n.hold,innerWidth,innerHeight)}o();let r=new $(3,4.45,120),a=new $(8,4.45,0);t.position.copy(r);let s=null,c=null,u={target:a.clone(),update(){s?.update()},getDistance:()=>t.position.distanceTo(u.target)};e.style.touchAction="none";let p=()=>c||=import("./OrbitControls-AWVGPPT2.js").then(({OrbitControls:M})=>{let y=new M(t,e);y.target=u.target,y.enableDamping=!0,y.dampingFactor=.06,y.minDistance=6,y.maxDistance=320,y.maxPolarAngle=Math.PI*.495,y.enabled=!h.on,s=y}),h=null,i=()=>{};function m(M){h=M.FLY,i=()=>M.syncFromCamera()}function f(M,y,g,S,w,_){return t.position.set(M,y,g),t.lookAt(S,w,_),i(),{eye:t.position.toArray(),yaw:h.yaw,pitch:h.pitch}}function d(M){if(h.on=M==="fly",h.on)u.update(),i(),s&&(s.enabled=!1);else{let g=new $;t.getWorldDirection(g),u.target.copy(t.position).addScaledVector(g,60),t.rotation.z=0,t.fov=h.fov0,o(),s?(s.enabled=!0,s.update()):p().catch(S=>{c=null,console.error("the orbit camera did not load",S)})}let y=document.getElementById("c-cam");y&&y.value!==M&&(y.value=M)}function x(){s&&(s.enabled=!1),t.position.copy(r),u.target.copy(a),t.up.set(0,1,0),t.lookAt(a),t.rotation.z=0,t.aspect=innerWidth/innerHeight,t.fov=h.fov0=tc(t.aspect),o(),t.updateProjectionMatrix(),h.on=!0,i();let M=document.getElementById("c-cam");M&&(M.value="fly")}let v=1.33;function E(){x(),t.position.lerpVectors(a,r,v),u.target.copy(a)}return{camera:t,controls:u,heroFov:tc,HORIZON:n,applyHorizon:o,HERO_POS:r,HERO_TARGET:a,DEFAULT_PULLBACK:v,LOOKAT:f,setCamMode:d,restoreHero:x,restoreDefault:E,bindFly:m}}var xo=.008333333333333333,G4=xo*xo,b1=Math.exp(-1.1*xo),U4=28,ni=class{constructor({nx:t,ny:n,positions:o,pins:r}){this.nx=t,this.ny=n,this.rest=Float64Array.from(o),this.x=Float64Array.from(o),this.previous=Float64Array.from(o),this.velocity=new Float64Array(o.length),this.inv=new Float64Array(o.length/3).fill(1);for(let p of r)this.inv[p]=0;this.pins=r;let a=[];this.accumulator=0,this.time=0;let s=(p,h,i)=>{let m=Math.hypot(...[0,1,2].map(f=>o[p*3+f]-o[h*3+f]));a.push({a:p,b:h,length:m,compliance:i})};for(let p=0;p<n;p++)for(let h=0;h<t;h++){let i=p*t+h;h+1<t&&s(i,i+1,1e-8),p+1<n&&s(i,i+t,1e-8),h+1<t&&p+1<n&&(s(i,i+t+1,5e-8),s(i+1,i+t,5e-8)),h+2<t&&s(i,i+2,2e-4),p+2<n&&s(i,i+2*t,2e-4)}let c=a.filter(p=>this.inv[p.a]+this.inv[p.b]>0),u=c.length;this.ends=new Int32Array(u*2),this.length=new Float64Array(u),this.alpha=new Float64Array(u),this.lambda=new Float64Array(u),this.share=new Float64Array(u),this.give=new Float64Array(u*2),c.forEach((p,h)=>{this.give[h*2]=this.inv[p.a],this.give[h*2+1]=this.inv[p.b],this.ends[h*2]=p.a*3,this.ends[h*2+1]=p.b*3,this.length[h]=p.length,this.alpha[h]=p.compliance/G4,this.share[h]=1/(this.inv[p.a]+this.inv[p.b]+this.alpha[h])}),this.taut=a.filter(p=>p.compliance<1e-6),this.tetherPin=new Int32Array(this.inv.length),this.tetherLength=new Float64Array(this.inv.length);for(let p=0;p<this.inv.length;p++){let h=r[0],i=1/0;for(let m of r){let f=Math.hypot(...[0,1,2].map(d=>o[p*3+d]-o[m*3+d]));f<i&&(i=f,h=m)}this.tetherPin[p]=h*3,this.tetherLength[p]=i*1.015}}step(t,n,o=-1/0){for(this.accumulator=Math.min(this.accumulator+Math.max(0,Math.min(t,.1)),.1);this.accumulator+1e-10>=xo;)this.substep(n,o),this.accumulator-=xo}substep(t,n){let{x:o,previous:r,velocity:a,inv:s,rest:c,nx:u,ny:p}=this,h=s.length;r.set(o),this.time+=xo;let i=this.time*2.6,m=this.time*4.3,f=this.time*7.1;for(let _=0,l=0,z=0;_<h;_++,++z===u&&(z=0,l++)){let b=_*3;if(!s[_]){o[b]=c[b],o[b+1]=c[b+1],o[b+2]=c[b+2],a[b]=a[b+1]=a[b+2]=0;continue}let k=z>0?b-3:b,T=z+1<u?b+3:b,H=l>0?b-3*u:b,W=l+1<p?b+3*u:b,B=r[T]-r[k],C=r[T+1]-r[k+1],L=r[T+2]-r[k+2],A=r[W]-r[H],R=r[W+1]-r[H+1],D=r[W+2]-r[H+2],O=C*D-L*R,V=L*A-B*D,U=B*R-C*A,Z=Math.sqrt(O*O+V*V+U*U)||1;O/=Z,V/=Z,U/=Z;let X=t(r[b],r[b+1],r[b+2]),Y=X[0],re=X[1],ae=Y-a[b],ne=-a[b+1],Q=re-a[b+2],ee=ae*O+ne*V+Q*U,se=Math.sqrt(Y*Y+re*re),te=Math.max(0,Math.min(1,(3.5-se)/1.5)),oe=1+3*te*te*(3-2*te),G=c[b]*.72+c[b+2]*.61,I=te*Math.min(1.3,se*1.35)*(.95*Math.sin(i+G+c[b+1]*.65)+.28*Math.sin(m+G*1.7-c[b+1]*1.2)+.95*(l/p)*(l/p)*Math.sin(f-G*9+l*.8)),P=ee+I,q=Math.max(-28,Math.min(28,1.05*oe*P*Math.abs(P))),j=(.06+.18*Math.min(10,Math.sqrt(ae*ae+ne*ne+Q*Q)))*(1+.4*te);a[b]=(a[b]+(q*O+j*(ae-ee*O))*xo)*b1,a[b+1]=(a[b+1]+(q*V+j*(ne-ee*V)-9.81)*xo)*b1,a[b+2]=(a[b+2]+(q*U+j*(Q-ee*U))*xo)*b1,o[b]+=a[b]*xo,o[b+1]+=a[b+1]*xo,o[b+2]+=a[b+2]*xo}let{ends:d,give:x,length:v,alpha:E,lambda:M,share:y,tetherPin:g,tetherLength:S}=this,w=v.length;M.fill(0);for(let _=0;_<U4;_++){for(let l=0;l<w;l++){let z=d[l*2],b=d[l*2+1],k=o[b]-o[z],T=o[b+1]-o[z+1],H=o[b+2]-o[z+2],W=Math.sqrt(k*k+T*T+H*H)||1e-9,B=(v[l]-W-E[l]*M[l])*y[l];M[l]+=B;let C=B/W,L=x[l*2]*C,A=x[l*2+1]*C;o[z]-=L*k,o[z+1]-=L*T,o[z+2]-=L*H,o[b]+=A*k,o[b+1]+=A*T,o[b+2]+=A*H}for(let l=0;l<h;l++)if(s[l]){let z=l*3,b=g[l],k=S[l],T=o[z]-c[b],H=o[z+1]-c[b+1],W=o[z+2]-c[b+2],B=T*T+H*H+W*W;if(B>k*k){let C=k/Math.sqrt(B);o[z]=c[b]+T*C,o[z+1]=c[b+1]+H*C,o[z+2]=c[b+2]+W*C}o[z+1]<n&&(o[z+1]=n)}}for(let _=0;_<h;_++)if(s[_]){let l=_*3;a[l]=(o[l]-r[l])/xo,a[l+1]=(o[l+1]-r[l+1])/xo,a[l+2]=(o[l+2]-r[l+2])/xo}}maxStretch(){return Math.max(...this.taut.map(t=>Math.hypot(...[0,1,2].map(n=>this.x[t.a*3+n]-this.x[t.b*3+n]))/t.length))}};function Yh(e){return e.updateWorldMatrix(!0,!1),e.geometry.applyMatrix4(e.matrixWorld),V4(e)}function V4(e){return(e.parent?e.parent.matrixWorld.clone().invert():new ze).decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),new tt().setFromObject(e)}function Zh(e,t){let n=new Map,o=[],r=new Float64Array(e.length);for(let a=0;a<t.length;a+=3){let[s,c,u]=[t[a]*3,t[a+1]*3,t[a+2]*3],p=(i,m,f)=>e[i+f]-e[m+f],h=[0,1,2].map(i=>{let m=(i+1)%3,f=(i+2)%3;return p(u,c,m)*p(s,c,f)-p(u,c,f)*p(s,c,m)});for(let i of[s,c,u])for(let m=0;m<3;m++)r[i+m]+=h[m]}for(let a=0;a<r.length;a+=3){let s=1/(Math.hypot(r[a],r[a+1],r[a+2])||1);r[a]*=s,r[a+1]*=s,r[a+2]*=s}for(let a=0;a<e.length/3;a++){let s=Math.round(e[a*3]*2e4)+","+Math.round(e[a*3+1]*2e4)+","+Math.round(e[a*3+2]*2e4),c=n.get(s);if(!c){n.set(s,[[a]]);continue}let u=c.find(([p])=>r[p*3]*r[a*3]+r[p*3+1]*r[a*3+1]+r[p*3+2]*r[a*3+2]>.15);u?u.push(a):c.push([a])}for(let a of n.values())for(let s of a)s.length>1&&o.push(s.length,...s);return Int32Array.from(o)}function Qh(e,t){for(let n=0;n<t.length;n+=t[n]+1){let o=0,r=0,a=0,s=n+1+t[n];for(let u=n+1;u<s;u++){let p=t[u]*3;o+=e[p],r+=e[p+1],a+=e[p+2]}let c=1/(Math.sqrt(o*o+r*r+a*a)||1);o*=c,r*=c,a*=c;for(let u=n+1;u<s;u++){let p=t[u]*3;e[p]=o,e[p+1]=r,e[p+2]=a}}}function $4(e){return e.garments.map(({patch:t,binding:n})=>{let o=new Int32Array(n.length),r=new Int32Array(4*o.length),a=new Float64Array(r.length),s=new Float64Array(o.length);for(let c=0;c<o.length;c++){let u=n[c];o[c]=u.id,s[c]=u.blend,r.set(u.keys,c*4),a.set(u.weights,c*4)}return{nx:t.nx,ny:t.ny,positions:Array.from(t.rest),pins:Array.from(t.pins),ids:o,keys:r,weights:a,blend:s}})}var j4=1/30;function Jh(e,t,n=null){return{garments:[],mesh:null,worker:null,workerReady:!1,inFlight:!1,pendingDt:0,affected:null,buffer:null,cfg:null,lastMaxStretch:1,from:null,to:null,alpha:1,blendDt:0,lastResultAt:0,init(o){let r=this.bind(o);for(;!r.next().done;);},async prepare(o,r){let a=this.bind(o),s=performance.now();for(;!a.next().done;)performance.now()-s<4||(await r(),s=performance.now())},*bind(o){let r=o.geometry,a=r.attributes.position,s=Float32Array.from(a.array),c=a.count;o.updateWorldMatrix(!0,!1);for(let B=0;B<c;B++)s[B*3+1]=-a.getZ(B),s[B*3+2]=a.getY(B);let u=o.matrixWorld.clone().multiply(new e.Matrix4().makeRotationX(-Math.PI/2)),p=new e.Vector3(1,0,0).transformDirection(u),h=new e.Vector3(p.z,0,-p.x),i=B=>.208+.12*B*B,m=new Uint8Array(c),f=Int32Array.from({length:c},(B,C)=>C),d=B=>{for(;f[B]!==B;)f[B]=f[f[B]],B=f[B];return B},x=(B,C)=>{m[B]&&m[C]&&(f[d(B)]=d(C))},v=new Map;for(let B=0;B<c;B++){B%2048||(yield);let C=s[B*3],L=s[B*3+2];if(m[B]=Math.abs(C)<.858&&L<i(C)-.012,!m[B])continue;let A=C>.704?1:0,R=Math.round(C*1e4),D=Math.round(s[B*3+1]*1e4),O=Math.round(L*1e4),V=Math.abs(R)<5e4&&Math.abs(D)<5e4&&Math.abs(O)<5e4?(((R+5e4)*100001+(D+5e4))*100001+(O+5e4))*2+A:`${R},${D},${O},${A}`;v.has(V)?x(B,v.get(V)):v.set(V,B)}let E=r.index?.array||Uint32Array.from({length:c},(B,C)=>C);for(let B=0;B<E.length;B+=3)for(let C=0;C<3;C++){!C&&!(B%6144)&&(yield);let L=E[B+C],A=E[B+(C+1)%3];s[L*3]>.704==s[A*3]>.704&&x(L,A)}let M=new Map;for(let B=0;B<c;B++){if(B%4096||(yield),!m[B])continue;let C=d(B);M.has(C)||M.set(C,[]),M.get(C).push(B)}let y=[...M.values()].filter(B=>B.length>150),g=.004,S=.003,w=new Map,_=new Uint8Array(c),l=(B,C,L)=>Math.abs(B)<5e4&&Math.abs(C)<5e4&&Math.abs(L)<5e4?((B+5e4)*100001+(C+5e4))*100001+(L+5e4):`${B},${C},${L}`,z=0;for(let B=0;B<y.length;B++)for(let C of y[B]){z++%1024||(yield),_[C]=1;let L=l(Math.floor(s[C*3]/g),Math.floor(s[C*3+1]/g),Math.floor(s[C*3+2]/g));w.has(L)||w.set(L,[]),w.get(L).push({id:C,garment:B})}for(let B=0;B<c;B++)if(m[B]&&!_[B]){z++%384||(yield);let C=s[B*3],L=s[B*3+1],A=s[B*3+2],R=Math.floor(C/g),D=Math.floor(L/g),O=Math.floor(A/g),V=-1,U=S*S;for(let Z=-1;Z<=1;Z++)for(let X=-1;X<=1;X++)for(let Y=-1;Y<=1;Y++)for(let re of w.get(l(R+Z,D+X,O+Y))||[]){let ae=re.id*3,ne=C-s[ae],Q=L-s[ae+1],ee=A-s[ae+2],se=ne*ne+Q*Q+ee*ee;se<U&&(U=se,V=re.garment)}V>=0&&y[V].push(B)}yield,Yh(o),r.computeBoundingSphere(),o.boundingSphere=r.boundingSphere.clone(),o.boundingSphere.radius+=3,o.frustumCulled=!0;let b=new Int8Array(c).fill(-1);y.forEach((B,C)=>{for(let L of B)b[L]=C});let k=this.line=cd(r,B=>b[B]>=0);r.index&&r.setIndex(k.thin(r.index)),this.position=r.attributes.position,this.normal=r.attributes.normal,this.rest=Float32Array.from(this.position.array),this.restNormal=Float32Array.from(this.normal.array),this.garments=[];let T=[];for(let B of y){let C=1/0,L=-1/0,A=1/0;for(let re of B)C=Math.min(C,s[re*3]),L=Math.max(L,s[re*3]),A=Math.min(A,s[re*3+2]);let R=u.getMaxScaleOnAxis(),D=(L-C)*R,O=Math.max(5,Math.ceil(D/.09)+1),V=Math.max(5,Math.ceil((i((C+L)/2)-A)*R/.09)+1),U=[],Z=new e.Vector3;for(let re=0;re<V;re++)for(let ae=0;ae<O;ae++){let ne=C+(L-C)*ae/(O-1),Q=re/(V-1);Z.set(ne,0,i(ne)+(A-i(ne))*Q).applyMatrix4(u),U.push(...Z.toArray())}let X=new ni({nx:O,ny:V,positions:U,pins:[0,O-1]}),Y=[];for(let re of B){z++%1024||(yield);let ae=s[re*3],ne=s[re*3+2],Q=Math.max(0,Math.min(O-1.00001,(ae-C)/(L-C)*(O-1))),ee=Math.max(0,Math.min(V-1.00001,(i(ae)-ne)/(i(ae)-A)*(V-1))),se=Math.floor(Q),te=Math.floor(ee),oe=Q-se,G=ee-te,I=[te*O+se,te*O+se+1,(te+1)*O+se,(te+1)*O+se+1],P=[(1-oe)*(1-G),oe*(1-G),(1-oe)*G,oe*G],q=(i(ae)-ne)*R,j=Math.min(1,Math.max(0,(q-.03)/.09));Y.push({id:re,keys:I,weights:P,blend:j})}this.garments.push({patch:X,binding:Y,normal:h}),T.push({ids:B,w:(L-C)*R,x:(C+L)/2,at:re=>[(s[re*3]-C)*R,(i(s[re*3])-s[re*3+2])*R]})}yield;let H=od(c,T.sort((B,C)=>B.x-C.x),r.index?.array),W=T.map(B=>{let C=Math.ceil(B.w*100)+1,L=new Float64Array(C),A=new Uint16Array(C);for(let R of B.ids)if(H[R*4+1]<900){let O=Math.min(C-1,Math.floor(H[R*4]/100));L[O]+=H[R*4+2],A[O]++}return R=>{let D=R*100-.5,O=Math.floor(D),V=U=>{for(let Z=0;Z<9;Z++)for(let X of[U-Z,U+Z])if(X>=0&&X<C&&A[X])return L[X]/A[X];return 0};return V(O)+(V(O+1)-V(O))*(D-O)}});for(let B of k.strays){let C=-1,L=null,A=.1;T.forEach((R,D)=>{let O=R.at(B),V=Math.max(-O[0],O[0]-R.w,0);(V<A||V===A&&C>=0&&R.w<T[C].w)&&(A=V,C=D,L=[Math.min(R.w,Math.max(0,O[0])),Math.max(0,O[1])])}),C>=0&&(H[B*4]=L[0]*1e4,H[B*4+1]=L[1]*1e4,H[B*4+2]=W[C](L[0]),H[B*4+3]=C+2)}r.setAttribute("aCloth",new e.BufferAttribute(H,4)),this.mesh=o,console.info("cloth rig:",this.garments.length,"connected textiles;",this.garments.reduce((B,C)=>B+C.binding.length,0),"bound vertices"),n&&typeof Worker<"u"&&this.startWorker(n)},startWorker(o){let r;try{r=new Worker(o.url,{type:"module"})}catch(h){console.warn("cloth worker unavailable, solving on the main thread",h);return}let a=this.mesh.geometry,s=a.index?Int32Array.from(a.index.array):Int32Array.from({length:this.position.count},(h,i)=>i);r.onmessage=h=>{let i=h.data;if(i.type==="ready"){this.affected=i.affected,this.normal.array.set(i.normals),this.normal.needsUpdate=!0,this.workerReady=!0;return}if(i.type==="result"){let m=new Float32Array(i.data),f=m.length,d=this.from;if(!this.to)this.from=m.slice();else if(this.alpha===1)this.from=this.to;else{let E=this.from,M=this.to,y=this.alpha;for(let g=0;g<f;g++)E[g]+=(M[g]-E[g])*y;d=M}let x=performance.now(),v=this.lastResultAt?(x-this.lastResultAt)/1e3:0;this.lastResultAt=x,this.to=m,this.alpha=0,this.blendDt=Math.max(i.dt||0,Math.min(v,.25),.001),this.buffer=d?d.buffer:null,this.inFlight=!1,this.lastMaxStretch=i.maxStretch}},r.onerror=h=>{console.warn("cloth worker failed, solving on the main thread",h.message||h),this.worker=null,this.workerReady=!1,this.inFlight=!1};let c=Float32Array.from(this.rest),u=$4(this),p=[s.buffer,c.buffer];for(let h of u)p.push(h.keys.buffer,h.weights.buffer,h.blend.buffer,h.ids.buffer);r.postMessage({type:"init",rest:c,index:s,garments:u,dir:o.dir,top:o.top},p),this.worker=r,this.cfg=o},step(o){if(!this.mesh)return;if(this.worker){this.pendingDt=Math.min(this.pendingDt+o,j4);let s=!!this.seen&&!this.seen();if(this.workerReady&&!this.inFlight&&!(s&&this.ran>8)){let[c,u]=this.cfg.state(),p=this.buffer;this.buffer=null,this.worker.postMessage({type:"step",dt:this.pendingDt,U:c,adv:u,buffer:p},p?[p]:[]),this.ran=(this.ran||0)+this.pendingDt,this.pendingDt=0,this.inFlight=!0}if(this.to&&this.alpha<1){if(this.alpha=Math.min(1,this.alpha+o/this.blendDt),s)return;let c=this.from,u=this.to,p=this.alpha,h=this.position.array,i=this.normal.array,m=this.affected;for(let f=0;f<m.length;f++){let d=m[f]*3,x=f*6;h[d]=c[x]+(u[x]-c[x])*p,h[d+1]=c[x+1]+(u[x+1]-c[x+1])*p,h[d+2]=c[x+2]+(u[x+2]-c[x+2])*p;let v=c[x+3]+(u[x+3]-c[x+3])*p,E=c[x+4]+(u[x+4]-c[x+4])*p,M=c[x+5]+(u[x+5]-c[x+5])*p,y=Math.sqrt(v*v+E*E+M*M)||1;i[d]=v/y,i[d+1]=E/y,i[d+2]=M/y}this.position.needsUpdate=!0,this.normal.needsUpdate=!0}return}let r=this.position.array,a=this.normal.array;for(let{patch:s,binding:c}of this.garments){s.step(o,t);for(let{id:u,keys:p,weights:h,blend:i}of c)for(let m=0;m<3;m++){let f=0;for(let d=0;d<4;d++)f+=(s.x[p[d]*3+m]-s.rest[p[d]*3+m])*h[d];r[u*3+m]=this.rest[u*3+m]+f*i,a[u*3+m]=this.restNormal[u*3+m]}}this.position.needsUpdate=!0,this.mesh.geometry.computeVertexNormals(),Qh(this.normal.array,this.joined||=Zh(this.rest,this.mesh.geometry.index.array))}}}function ev({islandTop:e,clothWorkerUrl:t,syncCloth:n,field:o=[160,80]}){let r={t:{value:0},on:!0,spd:{value:1.8},gust:{value:new $(.9207,.3903,0)}},a=e;function s(g,S){let w=Math.sin(g*127.1+S*311.7)*43758.5453;return w-Math.floor(w)}let c=new Float64Array(256*6).fill(NaN);function u(g,S,w){c[g]=S,c[g+1]=w,c[g+2]=s(S,w),c[g+3]=s(S+1,w),c[g+4]=s(S,w+1),c[g+5]=s(S+1,w+1)}function p(g,S){let w=((S&15)*16+(g&15))*6;return(c[w]!==g||c[w+1]!==S)&&u(w,g,S),w+2}function h(g,S){let w=Math.floor(g),_=Math.floor(S),l=g-w,z=S-_;l=l*l*(3-2*l),z=z*z*(3-2*z);let b=p(w,_),k=c[b],T=c[b+1],H=c[b+2],W=c[b+3];return(k*(1-l)+T*l)*(1-z)+(H*(1-l)+W*l)*z}let i=new Float64Array(8),m=(g,S)=>{i[g]=c[S],i[g+1]=c[S+1],i[g+2]=c[S+2],i[g+3]=c[S+3]},f=us.toHalfFloat;function d(){let g=0,S=0;for(;g===0;)g=Math.random();for(;S===0;)S=Math.random();return Math.sqrt(-2*Math.log(g))*Math.cos(2*Math.PI*S)}let x={x:NaN,y:NaN,z:NaN},v={dir:new ke(.92,.39).normalize(),mean:1.8,U:1.8,adv:0,step(g){let w=.42*Math.sqrt(Math.max(this.mean,.3)/3);this.U+=.18*(this.mean-this.U)*g+w*Math.sqrt(g)*d(),this.U=Math.max(0,Math.min(this.U,this.mean*1.6+.5)),this.adv+=this.U*.85*g,r.spd.value=this.U,r.gust.value.set(this.dir.x,this.dir.y,this.adv*1.7)},at(g,S,w,_){return x.x=g,x.y=S,x.z=w,this.atPoint(x,_)},atPoint({x:g,y:S,z:w},_){let l=this.dir,z=g*l.x+w*l.y-this.adv,b=-g*l.y+w*l.x,k=h(z*.04,b*.1),T=h(z*.17+7.3,b*.24-3.1),H=.45+1*k+.35*(T-.5),W=.55+.45*Math.min(Math.max((S-a+.4)/5,0),1),B=this.U*H*W,C=(T-.5)*.45,L=Math.cos(C),A=Math.sin(C);return _.x=B*(l.x*L-l.y*A),_.y=B*(l.x*A+l.y*L),_}},E={W:o[0],H:o[1],box:null,tex:null,d:null,v:null,w0:null,uMin:{value:new ke},uSize:{value:new ke(1,1)},uTex:{value:null},uLean:{value:10},uFlut:{value:.03},init(g){this.box=g;let S=this.W*this.H;this.d=new Float32Array(S*2),this.v=new Float32Array(S*2),this.w0=new Float32Array(S);for(let w=0;w<this.H;w++)for(let _=0;_<this.W;_++)this.w0[w*this.W+_]=2*Math.PI*(1.15+.09*(h(_*.11,w*.13)-.5));this.data=new Uint16Array(S*4),this.tex=new mr(this.data,this.W,this.H,va,dr),this.tex.minFilter=this.tex.magFilter=vn,this.tex.wrapS=this.tex.wrapT=Mi,this.tex.needsUpdate=!0,this.uTex.value=this.tex,this.uMin.value.set(g.min.x,g.min.z),this.uSize.value.set(g.max.x-g.min.x,g.max.z-g.min.z)},step(g){if(!this.box)return;let{W:S,H:w,d:_,v:l,w0:z,data:b}=this,k=this.uSize.value.x/S,T=this.uSize.value.y/w,H=this.uMin.value.x,W=this.uMin.value.y,B=.38,C=.7,L=.16,A=3,R=v.dir.x,D=v.dir.y,O=v.adv,V=v.U,U=.55+.45*Math.min(Math.max((a+.4-a+.4)/5,0),1),Z=.35,X=(1-Z)*1.05*v.mean*v.mean*U*U,Y=C*X*R,re=C*X*D,ae=C*Z,ne=NaN,Q=NaN,ee=NaN,se=NaN;for(let te=0;te<w;te++){let oe=W+(te+.5)*T,G=oe*D,I=oe*R;for(let P=0;P<S;P++){let q=te*S+P,j=q*2,ce=H+(P+.5)*k,de=ce*R+G-O,pe=-ce*D+I,K=de*.04,ie=pe*.1,ue=Math.floor(K),ye=Math.floor(ie);K-=ue,ie-=ye,K=K*K*(3-2*K),ie=ie*ie*(3-2*ie),(ue!==ne||ye!==Q)&&(ne=ue,Q=ye,m(0,p(ue,ye)));let ve=(i[0]*(1-K)+i[1]*K)*(1-ie)+(i[2]*(1-K)+i[3]*K)*ie;K=de*.17+7.3,ie=pe*.24-3.1,ue=Math.floor(K),ye=Math.floor(ie),K-=ue,ie-=ye,K=K*K*(3-2*K),ie=ie*ie*(3-2*ie),(ue!==ee||ye!==se)&&(ee=ue,se=ye,m(4,p(ue,ye)));let Te=(i[4]*(1-K)+i[5]*K)*(1-ie)+(i[6]*(1-K)+i[7]*K)*ie,Ee=V*(.45+1*ve+.35*(Te-.5))*U,We=(Te-.5)*.45,De=Math.cos(We),Fe=Math.sin(We),ut=Ee*(R*De-D*Fe),dt=Ee*(R*Fe+D*De),_t=Math.sqrt(ut*ut+dt*dt),he=z[q],Ae=P>0?j-2:j,Ue=P<S-1?j+2:j,Pe=te>0?j-2*S:j,ot=te<w-1?j+2*S:j,vt=_[Ae]+_[Ue]+_[Pe]+_[ot]-4*_[j],bt=_[Ae+1]+_[Ue+1]+_[Pe+1]+_[ot+1]-4*_[j+1],Lt=Y+ae*_t*ut-he*he*_[j]-2*B*he*l[j]+A*vt,Ve=re+ae*_t*dt-he*he*_[j+1]-2*B*he*l[j+1]+A*bt;l[j]+=Lt*g,l[j+1]+=Ve*g,_[j]+=l[j]*g,_[j+1]+=l[j+1]*g;let Pt=Math.sqrt(_[j]*_[j]+_[j+1]*_[j+1]);Pt>L&&(_[j]*=L/Pt,_[j+1]*=L/Pt),b[q*4]=f(_[j]),b[q*4+1]=f(_[j+1]),b[q*4+2]=f(_t)}}this.tex.needsUpdate=!0}},M=new ke,y=Jh(Re,(g,S,w)=>(v.at(g,S,w,M),Zc([M.x,M.y],g,w,v.dir.x,v.dir.y,v.adv)),n?null:{url:t,dir:v.dir.toArray(),top:a,state:()=>[v.U,v.adv]});return{WIND:r,Wind:v,Grass:E,Cloth:y}}function tv({onReport:e,onEnd:t}){let n=document.getElementById("loading"),o=n&&n.querySelector(".fill"),r=n&&n.querySelector(".pct"),a=-1,s=0,c=0,u=0,p="loading",h=f=>{if(!Number.isFinite(f))return;s=Math.max(s,Math.min(1,f));let d=s===1?100:Math.min(99,Math.round(s*100));d!==a&&(a=d,n?.report?.(d),o&&(o.style.transform="scaleX("+d/100+")"),r&&(r.textContent=d+"%"),n&&n.setAttribute("aria-valuenow",String(d)))},i=f=>{Number.isFinite(f)&&(c=Math.max(c,f),h(c))},m=f=>{clearInterval(u),u=setInterval(()=>{if(s>=f-5e-4){clearInterval(u);return}h(Math.max(c,s+(f-s)*.08))},120)};return h(.02),e(f=>{if(f.type==="progress"&&f.total)i(.02+.43*Math.min(1,f.loaded/f.total));else if(f.type==="stage"){let d={decoding:[.45,.6],building:[.6,.76],expanding:[.78,.803],warming:[.76,.99]}[f.stage];d&&typeof f.frac=="number"?(clearInterval(u),i(d[0]+(d[1]-d[0])*Math.min(1,f.frac))):d&&(i(d[0]),m(f.stage==="warming"?.855:d[1]))}else f.type==="ready"&&(clearInterval(u),i(1))}),addEventListener("message",f=>{f.origin!==location.origin||f.source!==window.parent||!f.data||p==="done"||f.data.isola==="progress"&&typeof f.data.f=="number"&&i(Math.min(.99,f.data.f))}),{ready(){p!=="done"&&(p="done",clearInterval(u),t())},get state(){return p}}}var ov=e=>(e=Math.min(1,Math.max(0,e)),e*e*(3-2*e)),S1=e=>Math.atan2(Math.sin(e),Math.cos(e)),K4=1.9;function nv({camera:e,canvas:t,FLY:n,moving:o,groundY:r,trunk:a,onChange:s,enabled:c,lens:u=()=>{}}){let p={up:1.2,ahead:.1,lean:.46,dip:.2,nod:.09,wide:{fov:48,pitch:-.035},tall:{fov:64,pitch:-.02},open:40.2,near:.12,down:-1.15,high:.75},h=(G=innerWidth/innerHeight)=>{let I=ov((G-.5)/1.1),P=p.tall,q=p.wide,j=P.fov+(q.fov-P.fov)*I,ce=2*Math.atan(Math.tan(p.open*Math.PI/180)/G)*180/Math.PI;return{fov:Math.min(j,Math.max(32,ce)),pitch:P.pitch+(q.pitch-P.pitch)*I}},i=0,m=null,f=()=>m?m.lens(innerWidth/innerHeight):h(),d=G=>{G===i&&!G||(i=G,u(G,f().fov,p.near))},x=null,v=[],E="free",M=null,y=new Cf,g=new ke;function S(G){G.updateWorldMatrix(!0,!1);let I=G.geometry;I.boundingBox||I.computeBoundingBox();let P=I.boundingBox.clone(),q=I.attributes.position,j=-1/0,ce=new $,de=(P.max.x-P.min.x)*.2,pe=(P.min.z+P.max.z)/2;if(q&&q.array)for(let ye=0;ye<q.count;ye++)ce.fromBufferAttribute(q,ye),Math.abs(ce.x)<de&&ce.z>pe&&ce.y>j&&(j=ce.y);Number.isFinite(j)||(j=P.min.y+(P.max.y-P.min.y)*.4);let K=G.matrixWorld.clone(),ie=new $(0,j,pe+(P.max.z-pe)*.15).applyMatrix4(K),ue=new $().setFromMatrixColumn(K,2);ue.y=0,ue.normalize(),x={mat:K,inv:K.clone().invert(),bb:P,seat:ie,fwd:ue}}function w(G,I=0){G.updateWorldMatrix(!0,!1);let P=G.geometry;P.boundingBox||P.computeBoundingBox();let q=P.boundingBox.clone();I&&q.expandByScalar(-I),v.push({inv:G.matrixWorld.clone().invert(),bb:q})}let _=new $,l=new $,z=new tt,b=new xf,k=new $;function T(G,I,P,q,j){if(_.copy(P.origin).applyMatrix4(G),l.copy(P.direction).transformDirection(G),z.copy(I),q){let ce=new $().setFromMatrixColumn(j,0).length(),de=new $().setFromMatrixColumn(j,1).length(),pe=new $().setFromMatrixColumn(j,2).length();z.min.x-=q/ce,z.max.x+=q/ce,z.min.y-=q/de,z.max.y+=q/de,z.min.z-=q/pe,z.max.z+=q/pe}return b.set(_,l),b.intersectBox(z,k)?k.applyMatrix4(G.clone().invert()).distanceTo(P.origin):1/0}function H(G,I,P){if(!x||!c())return!1;let q=t.getBoundingClientRect();g.set((G-q.left)/q.width*2-1,-((I-q.top)/q.height)*2+1),e.updateMatrixWorld(),y.setFromCamera(g,e);let j=y.ray,ce=x.seat.distanceTo(j.origin),de=q.height/2/Math.tan(e.fov*Math.PI/360),pe=Math.max(.05,(P?14:4)*ce/de),K=T(x.inv,x.bb,j,pe,x.mat);if(!Number.isFinite(K))return!1;for(let ie of v)if(T(ie.inv,ie.bb,j,0,null)<K-.3)return!1;if(a()){let ie=a(),ue=j.origin.x-ie.x,ye=j.origin.z-ie.z,ve=j.direction.x,Te=j.direction.z,Ee=ve*ve+Te*Te,We=2*(ue*ve+ye*Te),De=ue*ue+ye*ye-.6*.6,Fe=We*We-4*Ee*De;if(Ee>1e-9&&Fe>0){let ut=(-We-Math.sqrt(Fe))/(2*Ee);if(ut>0&&ut<K-.3&&j.origin.y+j.direction.y*ut<ie.top)return!1}}return!0}let W=(G,I,P,q=new $)=>q.set(x.seat.x+x.fwd.x*P-x.fwd.z*G,x.seat.y+I,x.seat.z+x.fwd.z*P+x.fwd.x*G),B=()=>Math.atan2(-x.fwd.x,-x.fwd.z);function C(G,I,P=new $){W(0,p.up+Math.sin(I)*p.nod,p.ahead,P);let q=p.lean+p.dip*ov((-I-.15)/.75);return P.x+=Math.sin(G)*q,P.z+=Math.cos(G)*q,P}let L=()=>{let G=B(),{pitch:I}=h();return{pos:C(G,I),yaw:G,pitch:I}};function A(){let G=new $;x.mat.decompose(new $,new Kt,G);let I=x.seat.clone().applyMatrix4(x.inv),P=W(0,0,(x.bb.max.z-I.z)*G.z+K4+.35),q=a();if(q){let j=P.x-q.x,ce=P.z-q.z,de=Math.hypot(j,ce);if(de<q.r+.2){let pe=(q.r+.2)/Math.max(de,.001);P.x=q.x+j*pe,P.z=q.z+ce*pe}}return P.y=Math.max(1.2,r(P.x,P.z)+1.8),{pos:P,yaw:n.yaw,pitch:Math.max(-.1,Math.min(.2,n.pitch))}}let R=G=>(G=Math.pow(G,.85),G*G*G*(G*(6*G-15)+10));function D(G){let I=0;for(let pe=1;pe<G.length;pe++)I+=Math.hypot(G[pe].x-G[pe-1].x,G[pe].z-G[pe-1].z);let P=Math.min(600,Math.max(8,Math.ceil(I/.08))),q=I/P,j=[G[0]],ce=1,de=0;for(let pe=1;pe<P;pe++){let K=G[ce-1],ie=G[ce],ue=Math.hypot(ie.x-K.x,ie.z-K.z);for(;pe*q-de>ue&&ce<G.length-1;)de+=ue,ce++,K=ie,ie=G[ce],ue=Math.hypot(ie.x-K.x,ie.z-K.z);let ye=(pe*q-de)/(ue||1);j.push({x:K.x+(ie.x-K.x)*ye,z:K.z+(ie.z-K.z)*ye})}if(j.push(G.at(-1)),G.length>2)for(let pe=Math.ceil(2*(.4/q)**2)+6;pe--;){let K=j[0];for(let ie=1;ie<P;ie++){let ue=j[ie];j[ie]={x:ue.x*.5+(K.x+j[ie+1].x)*.25,z:ue.z*.5+(K.z+j[ie+1].z)*.25},K=ue}}return{p:j,L:I}}let O=.8,V=new $;function U(G,I,P,q,j=S1(I.yaw-n.yaw)){let ce=(q==="seated"?n.vel:V).clone().setY(0).clampLength(0,3);V.set(0,0,0),M={lens:i,T:P,from:{y:e.position.y,yaw:n.yaw,pitch:n.pitch},turn:j,end:I,way:P?D([{x:e.position.x,z:e.position.z},...G,{x:I.pos.x,z:I.pos.z}]):null,coast:ce,t:0,next:q}}function Z(G){let I=G.x-x.seat.x,P=G.z-x.seat.z,q=x.fwd,j=-I*q.z+P*q.x,ce=I*q.x+P*q.z,de=a(),pe=j<0?-1:1,K=[];if(ce<.9&&!(Math.abs(j)<1.2&&ce>.2)){if(de){let ie=W(pe*2.1,0,-.3),ue=ie.x-G.x,ye=ie.z-G.z,ve=Math.min(1,Math.max(0,((de.x-G.x)*ue+(de.z-G.z)*ye)/(ue*ue+ye*ye||1)));Math.hypot(G.x+ue*ve-de.x,G.z+ye*ve-de.z)<1.1&&(pe=-pe)}(Math.abs(j)<1.6||ce<-.6)&&K.push(W(pe*2.15,0,-.3)),K.push(W(pe*1.35,0,.95))}else ce>1.1&&K.push(W(Math.max(-.5,Math.min(.5,j)),0,.9));return{list:K,way:pe}}function X(){let{list:G,way:I}=Z(e.position),P=L(),q=S1(P.yaw-n.yaw);Math.abs(q)>2.6&&q*I>0&&(q-=I*2*Math.PI);let j=0,ce=e.position;for(let de of[...G,P.pos])j+=Math.hypot(de.x-ce.x,de.z-ce.z),ce=de;U(G,P,Math.min(7.2,Math.max(2.9,1.6+.85*Math.pow(j,.62),2.2+.75*Math.abs(q))),"seated",q)}function Y(G,I=null){if(!(!(x||I)||E==="in"||E==="seated")){if(m=I,E="in",s(!0),m){let P=m.pose(innerWidth/innerHeight),q=S1(P.yaw-n.yaw);U([],P,G?0:m.lasts(e.position.distanceTo(P.pos),Math.abs(q)),"seated",q),G&&ae(0);return}G?(U([],L(),0,"seated"),ae(0)):X()}}function re(){if(E!=="seated"&&E!=="in")return;if(m){U([],m.out(n),m.up,"free"),E="out",s(!1);return}let G=E==="seated"||e.position.distanceTo(x.seat)<1.6,I=A(),P=G?[]:Z(e.position).list;U(P,I,G?1.7:2.2,"free"),E="out",s(!1)}function ae(G){if(E!=="free"){if((E==="seated"||E==="in")&&o()&&re(),n.vel.set(0,0,0),M){let I=M;I.t=Math.min(I.T,I.t+G);let P=I.T>0?I.t/I.T:1,q=R(P),{from:j,end:ce}=I;if(P<1){let{p:de}=I.way,pe=I.t<O?I.t*(1-I.t/O)**3:0,K=q*(de.length-1),ie=Math.min(de.length-2,Math.floor(K)),ue=K-ie;V.copy(e.position),e.position.set(de[ie].x+(de[ie+1].x-de[ie].x)*ue+I.coast.x*pe,j.y+(ce.pos.y-j.y)*q,de[ie].z+(de[ie+1].z-de[ie].z)*ue+I.coast.z*pe),G>0&&V.subVectors(e.position,V).divideScalar(G),n.yaw=j.yaw+I.turn*q,n.pitch=j.pitch+(ce.pitch-j.pitch)*q}else e.position.copy(ce.pos),n.yaw=j.yaw+I.turn,n.pitch=ce.pitch,V.set(0,0,0);n.lookX=n.lookY=0,d(I.lens+((I.next==="seated"?1:0)-I.lens)*q),e.rotation.set(n.pitch,n.yaw,0,"YXZ"),I.t>=I.T&&(E=I.next,M=null,m&&(E==="free"?m=null:m.settle()));return}E==="seated"&&(d(1),m?m.keep(n,G,e.position):(n.pitch=Math.max(p.down,Math.min(p.high,n.pitch)),C(n.yaw,n.pitch,e.position)),e.rotation.set(n.pitch,n.yaw,0,"YXZ"))}}let ne=null,Q=null,ee=0,se=0,te=!1;t.addEventListener("pointerdown",G=>{G.isPrimary&&G.button===0&&(Q={id:G.pointerId,x:G.clientX,y:G.clientY,t:performance.now()})}),addEventListener("pointerup",G=>{let I=Q;if(Q=null,!I||G.pointerId!==I.id)return;let P=G.pointerType!=="mouse",q=P?12:6;Math.hypot(G.clientX-I.x,G.clientY-I.y)>q||performance.now()-I.t>600||(E==="free"&&H(G.clientX,G.clientY,P)?Y(!1):E==="free"&&ne&&(g.set(G.clientX/innerWidth*2-1,1-G.clientY/innerHeight*2),e.updateMatrixWorld(),y.setFromCamera(g,e),ne.hit(y.ray)&&Y(!1,ne)))}),t.addEventListener("pointermove",G=>{if(G.pointerType!=="mouse"||G.buttons){te&&oe(!1);return}let I=G.clientX,P=G.clientY,q=()=>{ee=performance.now(),oe(E==="free"&&H(I,P,!1))};clearTimeout(se),performance.now()-ee>60?q():se=setTimeout(q,60)}),t.addEventListener("pointerleave",()=>oe(!1));function oe(G){G!==te&&(te=G,document.body.classList.toggle("over-bench",G))}return{addBench:S,addOccluder:w,get offer(){return ne},set offer(G){ne=G},tick:ae,sit:Y,stand:re,pose:L,headAt:C,holds:()=>E!=="free",release(){E!=="free"&&(E="free",M=null,d(0),s(!1),m=null)},refit(){i&&u(i,f().fov,p.near)},lens:h,get state(){return E},get place(){return m},ready:()=>!!x&&c(),far:G=>x?Math.hypot(G.x-x.seat.x,G.z-x.seat.z):1/0,get info(){return x&&{seat:x.seat.toArray(),fwd:x.fwd.toArray(),ground:r(x.seat.x,x.seat.z)}},LOOK:p}}function rv(e,t){let n=e.matrixWorld.clone().invert(),o=new ze,r=Ui(n),a=new eo,s=new tt,c=new $,u=new $,p=[],h=new WeakMap;function i(v){if(!v.isPerspectiveCamera||v.isArrayCamera||!e.visible)return 0;v.updateWorldMatrix(!0,!1),o.multiplyMatrices(n,v.matrixWorld),c.setFromMatrixPosition(o);let E=c.z>t.z[1]?1:c.z<t.z[0]?-1:0;if(!E||c.y<.2||c.y>3.2)return 0;let M=t.z[E>0?1:0];if(Math.abs(c.z-M)>5)return 0;o.multiply(v.projectionMatrixInverse);for(let y=0;y<4;y++)if(u.set(y&1?1:-1,y&2?1:-1,-1).applyMatrix4(o),(u.z-M)*E<.1||(u.sub(c),u.z*E>=0)||(u.multiplyScalar((M-.4*E-c.z)/u.z).add(c),!(u.x>t.x[0]+.6&&u.x<t.x[1]-.6&&u.y>-.35&&u.y<3.3)))return 0;return E}function m(v){v?.visible&&(v.visible=!1,p.push(v))}function f(v,E){if(!v.visible||v.castShadow||!v.geometry.boundingBox)return;let M=h.get(v);M||(v.updateWorldMatrix(!0,!1),M=v.geometry.boundingBox.clone().applyMatrix4(o.multiplyMatrices(n,v.matrixWorld)),h.set(v,M)),(E>0?M.max.z<t.z[1]-1.5:M.min.z>t.z[0]+1.5)&&m(v)}function d(v,E,M,y,g){let S=i(v);if(S){if(m(E),g){o.multiplyMatrices(v.projectionMatrix,v.matrixWorldInverse).multiply(e.matrixWorld),a.setFromProjectionMatrix(o);let w=t.z[S>0?1:0],_=(l,z)=>{!l.visible||!l.geometry.boundingBox||(s.copy(r.local(l,z)),S>0?s.min.z=Math.max(s.min.z,w-.45):s.max.z=Math.min(s.max.z,w+.45),(s.isEmpty()||!a.intersectsBox(s))&&r.omit(l))};for(let{mesh:l,drift:z}of g)_(l,z);for(let l of M)_(l.mesh,1.05);for(let l of y)for(let z of l.meshes)_(z,1.05);return}for(let w of M)f(w.mesh,S);for(let w of y)for(let _ of w.meshes)f(_,S)}}function x(){for(r.end();p.length;)p.pop().visible=!0}return{covered:i,begin:d,end:x}}var X4="6.0.21",Y4="geforce 320m.geforce 8600.geforce 8600m gt.geforce 8800 gs.geforce 8800 gt.geforce 9400.geforce 9400m g.geforce 9400m.geforce 9600m gt.geforce 9600m.geforce fx go5200.geforce gt 120.geforce gt 130.geforce gt 330m.geforce gtx 285.swiftshader.intel g41.intel g45.intel gma 4500mhd.intel gma x3100.intel hd 3000.intel q45.legacy.mali-2.mali-3.mali-4.quadro fx 1500.quadro fx 4.quadro fx 5.radeon hd 2400.radeon hd 2600.radeon hd 4670.radeon hd 4850.radeon hd 4870.radeon hd 5670.radeon hd 5750.radeon hd 6290.radeon hd 6300.radeon hd 6310.radeon hd 6320.radeon hd 6490m.radeon hd 6630m.radeon hd 6750m.radeon hd 6770m.radeon hd 6970m.sgx 543.sgx543".split(".");function av(e){return e=e.toLowerCase().replace(/.*angle ?\((.+)\)(?: on vulkan [0-9.]+)?$/i,"$1").replace(/\s(\d{1,2}gb|direct3d.+$)|\(r\)| \([^)]+\)$/g,"").replace(/(?:vulkan|opengl) \d+\.\d+(?:\.\d+)?(?: \((.*)\))?/,"$1"),e}var fv=typeof window>"u";function Z4(e,t){if(!t)return;let n=/(?:iPhone|CPU) OS (\d+)[._ ;)]/.exec(e),o=/Version\/(\d+)/.exec(e),r=n?parseInt(n[1],10):void 0,a=o?parseInt(o[1],10):void 0;return r!==void 0&&a!==void 0?r>=7&&a>r?a:r:r??a}var ar=(()=>{if(fv)return;let{userAgent:e,platform:t,maxTouchPoints:n}=window.navigator,o=/(iphone|ipod|ipad)/i.test(e),r=t==="iPad"||t==="MacIntel"&&n>0,a=/android/i.test(e),s=Z4(e,o||r);return{isIpad:r,isMobile:a||o||r,isSafari12:/Version\/12.+Safari/.test(e),isFirefox:/Firefox/.test(e),iOSVersion:s}})(),sv=34962;function Q4(e,t,n){if(!n)return[t];let o="801621810",r="8016218135",a="80162181161",s=ar?.isIpad?[["a7",a,12],["a8",r,15],["a8x",r,15],["a9",r,15],["a9x",r,15],["a10",r,15],["a10x",r,15],["a12",o,15],["a12x",o,15],["a12z",o,15],["a14",o,15],["a15",o,15],["a16",o,15],["a17 pro",o,15],["m1",o,15],["m2",o,15],["m3",o,15],["m4",o,15],["m5",o,15]]:[["a7",a,12],["a8",r,12],["a9",r,15],["a10",r,15],["a11",o,15],["a12",o,15],["a13",o,15],["a14",o,15],["a15",o,15],["a16",o,15],["a17 pro",o,15],["a18",o,15],["a18 pro",o,15],["a19",o,15],["a19 pro",o,15]];if(!(ar?.iOSVersion!==void 0&&ar.iOSVersion>=14)){let c=oy(e);if(c==="80162181255")s=s.filter(([,,u])=>u>=14);else{let u=s.filter(([,p])=>p===c);u.length&&(s=u)}}return s=ty(s,ar?.iOSVersion,!!ar?.isIpad),s.map(([c])=>`apple ${c} gpu`)}var J4=[{minIOS:13,iphone:9,ipad:8},{minIOS:16,iphone:10,ipad:9},{minIOS:17,iphone:12,ipad:10},{minIOS:26,iphone:13,ipad:12}];function ey(e,t){let n=J4.findLast(o=>e>=o.minIOS);return n?t?n.ipad:n.iphone:0}function ty(e,t,n){if(!t)return e;let o=ey(t,n);return o?e.filter(([r])=>{if(r.startsWith("m"))return!0;let a=/^a(\d+)/.exec(r);return a?parseInt(a[1],10)>=o:!0}):e}function oy(e){let t=e.createShader(35633),n=e.createShader(35632),o=e.createProgram();if(!(n&&t&&o))return;e.shaderSource(t,`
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
  `),e.compileShader(t),e.compileShader(n),e.attachShader(o,t),e.attachShader(o,n),e.linkProgram(o),e.detachShader(o,t),e.detachShader(o,n),e.deleteShader(t),e.deleteShader(n),e.useProgram(o);let r=e.createBuffer();e.bindBuffer(sv,r),e.bufferData(sv,new Float32Array([-1,-1,0,3,-1,0,-1,3,0]),35044);let a=e.getAttribLocation(o,"aPosition");e.vertexAttribPointer(a,3,5126,!1,0,0),e.enableVertexAttribArray(a),e.clearColor(1,1,1,1),e.clear(16384),e.viewport(0,0,1,1),e.drawArrays(4,0,3);let s=new Uint8Array(4);return e.readPixels(0,0,1,1,6408,5121,s),e.deleteProgram(o),e.deleteBuffer(r),s.join("")}function ny(e,t,n){return t==="apple gpu"?Q4(e,t,n):[t]}function ri(e){"@babel/helpers - typeof";return ri=typeof Symbol=="function"&&typeof Symbol.iterator=="symbol"?function(t){return typeof t}:function(t){return t&&typeof Symbol=="function"&&t.constructor===Symbol&&t!==Symbol.prototype?"symbol":typeof t},ri(e)}function ry(e,t){if(ri(e)!="object"||!e)return e;var n=e[Symbol.toPrimitive];if(n!==void 0){var o=n.call(e,t||"default");if(ri(o)!="object")return o;throw TypeError("@@toPrimitive must return a primitive value.")}return(t==="string"?String:Number)(e)}function ay(e){var t=ry(e,"string");return ri(t)=="symbol"?t:t+""}function sy(e,t,n){return(t=ay(t))in e?Object.defineProperty(e,t,{value:n,enumerable:!0,configurable:!0,writable:!0}):e[t]=n,e}var iv=class extends Error{constructor(...e){super(...e),sy(this,"name","OutdatedBenchmarksError")}};function iy(e){return e=e.replace(/\([^)]+\)/,""),(e.match(/\d+/)||e.match(/(\W|^)([A-Za-z]{1,3})(\W|$)/g))?.join("").replace(/\W|amd/g,"")??""}var M1=[],cv=[];function cy(e,t){if(e===t)return 0;let n=e;e.length>t.length&&(e=t,t=n);let o=e.length,r=t.length;for(;o>0&&e.charCodeAt(o-1)===t.charCodeAt(r-1);)o--,r--;let a=0;for(;a<o&&e.charCodeAt(a)===t.charCodeAt(a);)a++;if(o-=a,r-=a,o===0)return r;let s,c=0,u,p,h=0,i=0;for(;h<o;)cv[h]=e.charCodeAt(a+h),M1[h]=++h;for(;i<r;)for(s=t.charCodeAt(a+i),u=i++,c=i,h=0;h<o;h++)p=s===cv[h]?u:u+1,u=M1[h],c=M1[h]=u>c?p>c?c+1:p:p>u?u+1:p;return c}function ly(e){return e.split(/[.,()[\]/\s]/g).sort().filter((t,n,o)=>n===0||t!==o[n-1]).join(" ")}function fy(e,t=!1){let n={alpha:!1,antialias:!1,depth:!1,failIfMajorPerformanceCaveat:t,powerPreference:"high-performance",stencil:!1};return e&&delete n.powerPreference,window.document.createElement("canvas").getContext("webgl",n)??void 0}function uy(e){return e!=null}var uv=async({mobileTiers:e=[0,15,30,60],desktopTiers:t=[0,15,30,60],override:n={},glContext:o,failIfMajorPerformanceCaveat:r=!1,benchmarksURL:a=`https://unpkg.com/@pmndrs/detect-gpu@${X4}/dist/benchmarks`}={})=>{let s={},c=!1;if(fv)return{tier:0,type:"SSR"};let{isIpad:u=!!ar?.isIpad,isMobile:p=!!ar?.isMobile,screenSize:h=window.screen,loadBenchmarks:i=async w=>{let[_,...l]=await fetch(`${a}/${w}`).then(z=>z.json());if(parseInt(_.split(".")[0],10)<4)throw new iv("Detect GPU benchmark data is out of date. Please update to version 4x");return l}}=n,{renderer:m}=n,f=w=>{let _=p?["adreno","apple","mali-t","mali","nvidia","powervr","samsung"]:["intel","apple","amd","radeon","nvidia","geforce","adreno"];for(let l of _)if(w.includes(l))return l};async function d(w){let _=f(w);if(!_)return;let l=`${p?"m":"d"}-${_}${u?"-ipad":""}.json`,z=s[l]=s[l]??i(l),b;try{b=await z}catch(U){if(U instanceof iv)throw U;c=!0;return}let k=iy(w),T=b.filter(([,U])=>U===k);T.length||(T=b.filter(([U])=>U.includes(w)));let H=T.length;if(H===0)return;let W=ly(w),[B,,,,C]=H>1?T.map(U=>[U,cy(W,U[2])]).sort(([,U],[,Z])=>U-Z)[0][0]:T[0],L=Number.MAX_VALUE,A,{devicePixelRatio:R}=window,D=h.width*R*h.height*R;for(let U of C){let[Z,X]=U,Y=Z*X,re=Math.abs(D-Y);re<L&&(L=re,A=U)}if(!A)return;let[,,O,V]=A;return[L,O,B,V]}let x=(w,_,l,z,b)=>({device:b,fps:z,gpu:l,isMobile:p,tier:w,type:_}),v,E="";if(m)m=av(m),v=[m];else{let w=o||fy(ar?.isSafari12,r);if(!w)return x(0,"WEBGL_UNSUPPORTED");let _=ar?.isFirefox?null:w.getExtension("WEBGL_debug_renderer_info");if(m=_?w.getParameter(_.UNMASKED_RENDERER_WEBGL):w.getParameter(w.RENDERER),!m)return x(1,"FALLBACK");E=m,m=av(m),v=ny(w,m,p)}if(!p&&m==="apple gpu")return x(lv(60,t),"BENCHMARK","apple m-series",60);let M=(await Promise.all(v.map(d))).filter(uy).sort(([w=Number.MAX_VALUE,_],[l=Number.MAX_VALUE,z])=>w===l?_-z:w-l);if(!M.length){let w=m.replace(/,/g,""),_=Y4.find(l=>w.includes(l));return _?x(0,"BLOCKLISTED",_):c?x(1,"BENCHMARK_FETCH_FAILED",`${m} (${E})`):x(1,"FALLBACK",`${m} (${E})`)}let[,y,g,S]=M[0];return y===-1?x(0,"BLOCKLISTED",g,y,S):x(lv(y,p?e:t),"BENCHMARK",g,y,S)};function lv(e,t){for(let n=t.length-1;n>=0;n--)if(e>=t[n])return n;return 0}var dv=[.003,.006],E1=6e3;function mv({camera:e,size:t=512,share:n=.05,knobs:o={}}){let r=[],a=[],s=new $,c=new $;function u(i,m=0){i.geometry.boundingSphere||i.geometry.computeBoundingSphere(),r.some(f=>f.o===i)||r.push({o:i,least:m})}function p(){if(o.lakeLevels===!1)return;let i=.5*t*Math.abs(e.projectionMatrix.elements[5])/n;for(let{o:m,least:f}of r){let d=m.geometry,x=d.index,v=d.boundingSphere;m.getWorldScale(c);let E=s.copy(v.center).applyMatrix4(m.matrixWorld).distanceTo(e.position)-v.radius*Math.max(c.x,c.y,c.z),M=x;for(let{error:y,index:g}of m.userData.lod?.fine||[])g.count<M.count&&(y<=f||E>y*i)&&(M=g);M!==x&&(a.push(m,x),d.setIndex(M))}}function h(){for(;a.length;){let i=a.pop();a.pop().geometry.setIndex(i)}}return{add:u,mirror:p,main:h,list:r}}var _1=5e4,pv=e=>e.isInterleavedBufferAttribute?e.data:e,z1=e=>{let t=e.getWorldScale(new $);return Math.max(t.x,t.y,t.z)||1};function hv(e,t){let n=new Set;for(let r of t){for(let a of Object.values(r.geometry.attributes))n.add(pv(a));r.geometry.index&&n.add(r.geometry.index)}let o=[];return e.traverse(r=>{r.isMesh&&r.geometry&&Object.values(r.geometry.attributes).some(a=>n.has(pv(a)))&&o.push(r)}),o}function vv(e,t,{workerUrl:n,ratio:o=.2,error:r=.03,far:a=null,farOnly:s=[],keep:c=new Set}){return new Promise((u,p)=>{let h;try{h=new Worker(n,{type:"module"})}catch(v){p(v);return}let i=[],m=performance.now(),f=0,d=(v,E,M,y)=>{let g=v.geometry,S=g.index,w=g.attributes.position;if(!S||!S.array||!w||g.groups.length)return;let _=w.count,l=new Float32Array(_*3);for(let b=0;b<_;b++)l[b*3]=w.getX(b),l[b*3+1]=w.getY(b),l[b*3+2]=w.getZ(b);let z=new Uint32Array(S.array);i.push({id:f,o:v,level:E,before:z.length/3,n:_}),h.postMessage({id:f++,index:z,positions:l,target:Math.max(3,Math.floor(z.length*M/3)*3),error:y/z1(v),lock:E==="near"},[z.buffer,l.buffer])};for(let v of e)d(v,"near",v.userData.lightenRatio||o,v.userData.lightenError||r),a&&d(v,"far",a.ratio,a.error);if(a)for(let v of s)d(v,"far",a.ratio,a.error);if(!i.length){h.terminate(),u([]);return}let x=new Map;h.onerror=v=>{h.terminate(),p(v.error||new Error(v.message))},h.onmessage=({data:{id:v,index:E}})=>{if(x.set(v,E),x.size<i.length)return;h.terminate();for(let g of t)g.geometry.dispose();let M=new Map;for(let g of i){let S=x.get(g.id),w=new ge(g.n<=65536?new Uint16Array(S):S,1),_=g.o.userData.lod||(g.o.userData.lod={near:g.o.geometry.index,far:null,on:"near"});g.level==="near"?(g.o.geometry.setIndex(w),_.near=w):_.far=w;let l=M.get(g.o)||M.set(g.o,[g.o.name,g.before,g.before,g.before]).get(g.o);l[g.level==="near"?2:3]=S.length/3}for(let g of t)c.has(g.geometry)||za(g,new Set);let y=[...M.values()];y.forEach(g=>g.push(Math.round(performance.now()-m))),u(y)}})}function oc(e){return e.filter(t=>t.geometry.index&&t.geometry.index.array&&t.geometry.attributes.position&&!t.geometry.groups.length).map(t=>{let n=t.geometry.attributes.position,o=n.count,r=new Float32Array(o*3);for(let a=0;a<o;a++)r[a*3]=n.getX(a),r[a*3+1]=n.getY(a),r[a*3+2]=n.getZ(a);return{o:t,positions:r,index:new Uint32Array(t.geometry.index.array),n:o,scale:z1(t)}})}function xv(e,{workerUrl:t,ratio:n=.04,error:o=.4,fine:r=null,later:a=s=>s()}){return new Promise((s,c)=>{let u;try{u=new Worker(t,{type:"module"})}catch(f){c(f);return}let p=performance.now(),h=new Map,i=[];for(let f of e)if(f.before=f.index.length/3,n&&i.push({j:f,ratio:n,error:o}),r)for(let d of r.errors)i.push({j:f,ratio:0,error:d,fine:!0});let m=i.length;if(!m){u.terminate(),s([]);return}u.onerror=f=>{u.terminate(),c(f.error||new Error(f.message))},u.onmessage=({data:{id:f,index:d}})=>{let{j:x,error:v,fine:E}=i[f],M=new ge(x.n<=65536?new Uint16Array(d):d,1),y=h.get(x)||h.set(x,[x.o.name,x.before,0]).get(x),g=x.o.userData.lod||(x.o.userData.lod={near:x.o.geometry.index,far:null,on:"near"});if(E?((y.fine||={})[v]=d.length/3,d.length<g.near.count/2&&((g.fine||=[]).push({error:v,index:M}),g.fine.sort((S,w)=>S.error-w.error))):(g.far=M,y[2]=d.length/3),--m===0){if(u.terminate(),r)for(let{o:w}of e){let{near:_,fine:l}=w.userData.lod;l&&a(()=>A1(w,r.moving.includes(w)?l.at(-1).index:_))}let S=[...h.values()];S.forEach(w=>w.push(Math.round(performance.now()-p))),s(S)}},i.forEach(({j:f,ratio:d,error:x},v)=>{let E=i[v+1]?.j!==f,M=E?f.index:f.index.slice(),y=E?f.positions:f.positions.slice();u.postMessage({id:v,index:M,positions:y,target:Math.max(3,Math.floor(f.before*d)*3),error:x/f.scale,lock:!1},[M.buffer,y.buffer]),E&&(f.index=f.positions=null)})})}var dy=e=>{let t=e.getWorldScale(new $),n=Math.max(t.x,t.y,t.z);return n/Math.min(t.x,t.y,t.z)<1.01?null:t.toArray().map(o=>o/n)};function k1(e){return e.filter(t=>(t.userData.lod?.near||t.geometry.index)?.array&&t.geometry.attributes.position&&!t.geometry.groups.length).map(t=>{let n=t.geometry,o=n.attributes.position.count,r=a=>{let s=new Float32Array(o*a.itemSize);for(let c=0,u=0;c<o;c++)for(let p=0;p<a.itemSize;p++)s[u++]=a.getComponent(c,p);return s};return{o:t,n:o,index:new Uint32Array((t.userData.lod?.near||n.index).array),positions:r(n.attributes.position),scale:z1(t),stretch:dy(t),attributes:Object.keys(n.attributes).filter(a=>a!=="position"&&!/^(_tree_id|_height|_phase|aDye|aCloth)$/.test(a)).map(a=>({name:a,size:n.attributes[a].itemSize,array:r(n.attributes[a])}))}})}function ai(e,t=3e3,n=()=>!1){let o=new Map,r=[];e.traverse(s=>{s.isMesh&&o.set(s.geometry,(o.get(s.geometry)||0)+1)});let a=s=>{for(;s;s=s.parent)if(s.userData.graded)return!0;return!1};return e.traverse(s=>{let c=s.geometry;!s.isMesh||!s.frustumCulled||/grass/.test(s.name)||s.isSkinnedMesh||s.isInstancedMesh||s.isBatchedMesh||c.isInstancedBufferGeometry||Array.isArray(s.material)||!c.index||(s.userData.lod?.near||c.index).count<t*3||c.groups.length||c.morphAttributes.position||c.drawRange.start||c.drawRange.count!==1/0||s.onBeforeRender!==ga.prototype.onBeforeRender||o.get(c)>1||c.userData.dynamic||s.userData.dynamic||s.userData.lod?.fine||Object.values(c.attributes).some(u=>u.isInstancedBufferAttribute||u.usage===ki)||a(s)||n(s)||r.push(s)}),r}function T1(e,{workerUrl:t,errors:n=[.003,.006,.01,.02],each:o=()=>{}}){return new Promise((r,a)=>{if(!e.length){r([]);return}let s;try{s=new Worker(t,{type:"module"})}catch(i){a(i);return}let c=[],u=performance.now(),p=0,h=()=>{let{o:i,index:m,positions:f,attributes:d,scale:x,stretch:v}=e[p];s.postMessage({mesh:{index:m,positions:f,attributes:d,scale:x,stretch:v,errors:n,keep:i.userData.keepThin??.5}})};s.onerror=i=>{s.terminate(),a(i.error||new Error(i.message))},s.onmessage=({data:i})=>{let m=e[p],f=m.o.userData.lod||={near:m.o.geometry.index,far:null,on:"near"},d=f.near.count,x=[m.o.name,m.index.length/3,d/3];i.forEach((v,E)=>{v.length>d/1.5||(d=v.length,x.push(d/3),(f.fine||=[]).push({error:n[E],index:new ge(m.n<=65536?new Uint16Array(v):v,1)}))}),c.push(x),o(m),m.index=m.positions=m.attributes=null,++p<e.length?h():(s.terminate(),c.ms=Math.round(performance.now()-u),r(c))},h()})}function A1(e,t){let n=null;e.userData.castIndex=t,e.onBeforeShadow=()=>{n=e.geometry.index,e.geometry.setIndex(t)},e.onAfterShadow=()=>{n&&e.geometry.setIndex(n),n=null}}function gv(e=!1){let t=[],n=new Float64Array(16);return{add:o=>{t.push(o)},get waiting(){return t.length},look({matrixWorld:{elements:o}}){let r=0;for(let a=0;a<16;a++)r=Math.max(r,Math.abs(o[a]-n[a])),n[a]=o[a];if(e||r>.002)for(;t.length;)t.shift()()}}}function ta({at:e=80,back:t=65}){let n=[],o=new $,r=new $;function a(m){m.geometry.boundingSphere||m.geometry.computeBoundingSphere(),n.push(m)}let s=!1;function c(m){s=!1;for(let f of n){let d=f.userData.lod;if(!d||!d.far)continue;o.copy(f.geometry.boundingSphere.center).applyMatrix4(f.matrixWorld),f.getWorldScale(r);let x=o.distanceTo(m.position)-f.geometry.boundingSphere.radius*Math.max(r.x,r.y,r.z);d.on==="near"&&x>e?(f.geometry.setIndex(d.far),d.on="far",s=!0):d.on==="far"&&x<t&&(f.geometry.setIndex(d.near),d.on="near",s=!0)}}function u(m){return c(m),s}function p(){for(let m of n){let f=m.userData.lod;f&&f.far&&f.on==="near"&&m.geometry.setIndex(f.far)}}function h(){for(let m of n){let f=m.userData.lod;if(f&&f.far&&f.on==="near"){let d=f.drawn||f.near;m.geometry.index!==d&&m.geometry.setIndex(d)}}}function i(m,f,d=1/3){for(let x of n){let v=x.userData.lod;if(!v.fine)continue;o.copy(x.geometry.boundingSphere.center).applyMatrix4(x.matrixWorld),x.getWorldScale(r);let E=o.distanceTo(m.position)-x.geometry.boundingSphere.radius*Math.max(r.x,r.y,r.z),M=v.on==="far"?v.far:v.near;for(let{error:y,index:g}of v.fine)g.count<M.count&&E>(v.drawn===g?.9:1)*y*f/d&&(M=g);v.drawn=M,x.geometry.index!==M&&x.geometry.setIndex(M)}}return{add:a,update:u,meshes:n,mirror:p,main:h,eye:i}}var ur=typeof WebAssembly=="object"&&Lc.supported,un=ur?Lc:(await import("./meshopt_decoder_reference.module-4HGMMLP2.js")).MeshoptDecoder;ur||console.warn("WebAssembly is unavailable here: the world decodes in plain JS (slower)");var Do="v881",Cv="v797",Dv,my=new Promise(e=>{Dv=e}),qe=new URLSearchParams(location.search).has("dev");qe&&document.body.classList.add("dev");var Wv=Promise.resolve(V2).then(Ld),Be=new URLSearchParams(location.search),jo=matchMedia("(hover: none) and (pointer: coarse)").matches,Je={lodOff:!1,lodRangeOff:!1,mirrorKeep:void 0,kuwLoop:!1,shadow:0,noMirror:!1,mirrorEveryFrame:!1,shadowEveryFrame:void 0,shadowHold:!1,mirrorHold:void 0,mirrorHoldMode:"direction",shadowCache:!0};window.KNOBS=Je;Je.slim=Eu;var Se=(()=>{try{return new Sf({powerPreference:jo?"high-performance":"default",antialias:Be.has("aa"),preserveDrawingBuffer:Be.has("capture")})}catch(e){throw rr("This browser could not start WebGL 2 for the island."),e}})();Se.debug.checkShaderErrors=qe;var{WORLD_URL:Pv,GLB_URL:Fv,GLB_ABS:W1,GLB_BYTES:yv,halfMeadow:py,MEADOW_URL:hy,MEADOW_ABS:vy,MEADOW_SOURCE:yc,MEADOW_REST_URL:xy,MEADOW_REST_ABS:Nv}=Ku(Be,qe,jo&&ur);window.WORLD_URL=Pv;var P1=()=>import("./ktx2-loader-PES62OID.js"),F1=/island_world_phone/.test(Fv)?P1():null;F1?.catch(()=>{});jo&&p1(Se,4);Pf(Se,{size:jo?512:1024});vd(Se,jo?512:1024);var bi=tv({onReport:j2,onEnd:()=>{dn.readyAt||(dn.readyAt=performance.now()),setTimeout(()=>document.body.classList.add("ready"),R0?1800:300)}}),gy=performance.now(),Ov=(async()=>{let e=R0?await K2(W1,Do,yv):null;return ji({url:Fv,abs:W1,blob:e,size:yv,cache:!Pv&&!qe&&!e?"background":!1},(t,n)=>qt({type:"progress",loaded:t,total:n}))})().catch(e=>(console.error("island_world.glb failed to load",e),rr("The island could not load."),null));hh(Se);Se.shadowMap.enabled=!0;Se.shadowMap.type=rf;var cr=!jo&&!Be.get("tier")&&!Be.has("capture")?await uv({glContext:Se.getContext(),benchmarksURL:"./gpu-benchmarks"}).catch(()=>null):null,j1=!!(cr&&cr.type==="BENCHMARK"&&cr.tier<=1),yy=j1||!ur;ur||console.info("no WebAssembly (the JavaScript optimizer is blocked here): the light tier");cr&&console.info(`gpu: ${cr.gpu||"?"} rank ${cr.tier} (${cr.type})${cr.fps?" (~"+cr.fps+" fps in the table)":""}${j1?" - the light tier":""}`);var Iv=!1,pn=Rh({renderer:Se,q:Be,touchFirst:jo,dev:qe,knobs:Je,mirrorTarget:()=>$o&&$o.userData.mirror,onDprChange:()=>{Iv&&mo.resize()},light:yy,hooks:{samples:e=>{let t=mo.samples;return mo.setSamples(e),t},kuwHalf:e=>{let t=mo.kuwaharaHalf;return mo.setKuwaharaHalf(e),t},bladeNear:e=>{let t=yi.value;return yi.value=e,qi({near:e,far:Mc.value,from:la.value.x,to:la.value.y,feet:Ec.value}),t}}}),we=pn.memory,dn=pn.TIER;we&&p1(Se,4);window.TIER=dn;window.applyDpr=pn.applyDpr;Object.assign(Se.domElement.style,{display:"block",width:"100%",height:"100%",objectFit:"cover"});Se.setDrawingBufferSize(innerWidth,innerHeight,pn.fitDpr(pn.dpr));addEventListener("resize",pn.requestResize);Se.toneMapping=uf;Se.outputColorSpace=xn;document.getElementById("app").appendChild(Se.domElement);var be=new Nn;Be.has("noorder")||Du(Re,Se,be);var N1=null,Gt=oh(),qv=e=>{let t=window.HOUSE_WALK;return t?.ajar?t.windows?.glass(e)||null:hi?.from(e.position)?hi:null},wy=Sp(be,Gn,Je,qv,()=>q1,Gt,e=>Je.storeys!==!1&&window.HOUSE_WALK?.ajar&&window.HOUSE_WALK.storeys?.from(e)||null,e=>N1?.from(e.position)?N1:null);be.background=new $e("#8b95ab");be.fog=new Mf("#98a0b2",900,3400);var Gv={value:null},Si={value:new $(.84,.242,.485).normalize()},K1={value:1},Br=await(window.GRIDS_FETCH||fetch("./world-grids.bin?v="+Do)).then(async e=>{if(!e.ok)throw new Error("world-grids.bin "+e.status);return Rd(await e.arrayBuffer())}).catch(e=>{throw rr("The island could not load."),e});N1=ah(Br.island);var is={...Br.profile,originalGround:Br.ground},uo=du?mu(Br.island,.02,{trunk:Zt}):null,Uv=is.offsets[le.nodes.house],et={state:"idle",pending:!1,door:null,load:()=>{}},Wt={value:1};for(let e of Object.values(A0.views))for(let t of["eye","target"])e[t][1]+=Uv;var ca=[],wc={value:new Rf().load("./interior-warm.webp?v="+Cv)};we&&(wc.value.userData.halved=!0);ca.push(wc.value);wc.value.colorSpace=xn;var fa=Be.has("capture")||matchMedia("(prefers-reduced-motion: reduce)").matches,by=!we&&(!fa||qe||Be.has("capture")),Wo=jf({scene:be,build:Cv,phone:we&&!(qe&&Be.get("phonesky")==="0"),visibleSun:Si,visibleSunOn:K1,billow:by,still:fa,halve:e=>{we?$i(e,1024):qe&&Be.get("sky")==="half"&&$i(e,1024)}});ca.push(Wo.panoTex);Wo.billowTex&&ca.push(Wo.billowTex);Gv.value=Wo.panoTex;window.SKY=Wo;var Vv=Xh({canvas:Se.domElement}),{camera:xe,controls:X1,heroFov:$v,HORIZON:Y1,applyHorizon:bc,LOOKAT:Z1,setCamMode:jv,restoreHero:Q1,restoreDefault:Kv}=Vv,J1=e=>(...t)=>(ft.release(),e(...t));window.LOOKAT=J1(Z1);window.restoreHero=J1(Q1);window.restoreDefault=J1(Kv);var{COLLIDE:Uo,groundY:wt,registerBox:wv,registerLine:Sy,buildGroundGrid:My,collideCamera:Xv}=Th({camera:xe,grid:Br.island}),pc=gh({groundY:wt});window.COLLIDE=Uo;window.groundY=wt;var mn=Ah({camera:xe,controls:X1,groundY:wt,locked:()=>et.pending,canvas:Se.domElement,hud:document.getElementById("hud"),stickEl:document.getElementById("stick"),collideCamera:(e,t)=>{ft.holds()||Xv(e,t)},fov0:$v(innerWidth/innerHeight),touchFirst:jo,onHeroKey:()=>{ft.release(),Q1()}});Vv.bindFly(mn);var{FLY:Eo,MOVE:O1,fly:Yv,walk:Zv}=mn;await new Promise(e=>setTimeout(e,0));var Vo=Kd({scene:be,camera:xe,groundY:wt,still:fa,lightTier:we,wind:()=>Vt.gust.value});window.LIFE=Vo;await new Promise(e=>setTimeout(e,0));var Qv=[],hc=null,R1=(e,...t)=>{hc?hc[e](...t):Qv.push([e,t])},Ey=()=>yn(()=>import("./songbird-JK4ADY2A.js"),"the goldfinch").then(async({createSongbird:e})=>{let t=e({scene:be,camera:xe,groundY:wt,obstacles:Uo,still:Be.has("capture"),calm:fa&&!Be.has("capture"),sunward:Si,visitor:()=>({seated:ft.state==="seated"&&!ft.place||Rt?.seated,indoors:!!window.HOUSE_WALK?.walking,free:bi.state==="done"}),hour:()=>fr?.dark?1:0});for(let[n,o]of Qv)t[n](...o);t.root.visible=t.shade.visible=!1;for(let n of[t.root,t.shade])await Se.compileAsync(n,xe,be);window.SONGBIRD=hc=t}).catch(e=>console.warn("the goldfinch did not come",e));window.MOVE=O1;var ft=nv({camera:xe,canvas:Se.domElement,FLY:Eo,groundY:wt,trunk:()=>Uo.trunk,moving:()=>mn.KEYS.w||mn.KEYS.a||mn.KEYS.s||mn.KEYS.d||!!(O1.f||O1.r),enabled:()=>bi.state==="done"&&Eo.on&&!et.pending,lens:(e,t,n)=>{Y1.hold=1-e;{let o=window.HOUSE_WALK?.within?.08:Uo.close?m1:1.5;xe.near=o+(n-o)*Math.min(1,e*2.4)}xe.fov=Eo.fov0+(t-Eo.fov0)*e,bc()},onChange:e=>{document.body.classList.toggle("seated",e),ft.place?(ft.place.dim(e),zy()):_y(e)}});qe&&(window.OPENING=bi,window.SEAT=ft);var fr=null,bv=null;function _y(e){if(fr)return fr.sit(e);!e||!lr||(bv||=yn(()=>import("./hours-5BLDJYJ2.js"),"the hours").then(({createHours:t})=>{let n=[];return be.traverse(o=>{o.material?.name?.startsWith(le.prefixes.houseWindow)&&o.geometry.attributes.position.count===4&&n.push(o)}),t({renderer:Se,scene:be,camera:xe,sky:Wo,sea:$o,sun:ia,oilSun:ht,shadow:Qe,post:mo,seat:ft,groundY:wt,panes:n,home:be.getObjectByName(le.nodes.house),house:()=>window.HOUSE_WALK,warpAt:To.has("warp")?o=>a3(o,mi):null,life:Vo,phone:we,still:fa})}).then(t=>{fr=t,qe&&(window.HOURS=t),t.sit(!ft.place&&(ft.state==="in"||ft.state==="seated"))}).catch(t=>{bv=null,console.warn("the hours did not load",t)}))}var vc=null,Sv=null;function zy(){let e=ft.place;lr&&(Sv||=yn(()=>import("./loft-sights-RHNEIF5B.js"),"the loft's sights").then(({createLoftSights:t})=>{vc=t({renderer:Se,scene:be,camera:xe,sea:$o,post:mo,groundY:wt,still:fa,pose:e.pose(innerWidth/innerHeight),hour:()=>fr?.turn??0,sails:()=>((fr?.on?fr.U.uDrift.value:0)+Wo.shift.value)*2*Math.PI,swell:Wo.grown,plate:Wo.panoTex}),qe&&(window.LOFTDAY=vc)}).catch(t=>{Sv=null,console.warn("the loft's sights did not load",t)}))}var L1=null,Mv=!1,B1=null,Ev=!1;function ky(){let e=window.HOUSE_WALK?.foot>2.6;e&&!Ev&&(Ev=!0,yn(()=>import("./loft-seat-YM5SKL3O.js"),"the seat in the loft").then(o=>{B1=o.loftSeat({walk:window.HOUSE_WALK,still:fa,free:()=>bi.state==="done"&&!et.pending,taken:()=>!!Rt?.busy||gn().asks}),qe&&(window.LOFTSEAT=B1)}).catch(o=>console.warn("no cushions to sit on",o)));let t=ft.place||(e?B1:null),n=(t||ft).far(xe.position);if(L1)return L1.near(n,t);Mv||!(t||n<16&&ft.ready())||(Mv=!0,yn(()=>import("./bench-prompt-XFBJIW7L.js"),"the words by the bench").then(({createBenchPrompt:o})=>{L1=o({seat:ft,touch:jo,taken:()=>!!Rt?.busy||!!window.HOUSE_WALK?.walking||gn().asks||!!document.querySelector(".seat-chip.on")})}).catch(o=>console.warn("no words by the bench",o)))}var fi=null,aa=null,si=[],pi=[],oo=[Vo.insects.mesh,Vo.insects.wings],I1,q1=[],hi=null,nc=null,Rr=ta({at:38,back:32}),fc=ta({at:54,back:51}),ui=ta(we?{at:45,back:40}:{at:90,back:80}),Hn=we&&ur&&!Be.has("fulldetail")?[]:null,Ty=we&&ur&&!Be.has("fulldetail"),sa=!we&&ur&&!(qe&&Be.get("mirrorlod")==="0")?[]:null,rc=sa?mv({camera:xe,knobs:Je}):null,_v=[.003,.01],Jv=sa?ta({at:1/0,back:-1/0}):null,Sc=we&&!Be.has("fullmeadow"),Mo=[],$o=null,lr=null,e3=e0(2.45,is),{WIND:Vt,Wind:gi,Grass:Ut,Cloth:rt}=ev({islandTop:e3,clothWorkerUrl:new URL("./cloth-worker.js?v="+Do,import.meta.url).href,syncCloth:Be.has("syncCloth"),field:we?[96,48]:[160,80]}),{Tree:no,TREE_VOLUME:ac,LEAF_CUTOUT:zv,BARK_DECL:Ay,BARK_GIRTH:Ry,bleedLeafAtlas:Ly}=$h({wind:()=>gi,collide:Uo}),By=fetch("./crown.bin?v="+Do).then(e=>e.ok?e.arrayBuffer():null).catch(()=>null),Hy=fetch("./tree-foot.bin?v="+Do).then(e=>e.ok?e.arrayBuffer():null).catch(()=>null),Cy={value:new $e(.269,.1863,.1262)},kv=null,Cn=null,cs=uh(we?{keep:.4,mirrorKeep:.3,scale:Math.sqrt(.76/.4),mirrorScale:Math.sqrt(.76/.4),far:{keep:.3,from:30,to:90}}:{keep:1,mirrorKeep:.76,scale:1.1,mirrorScale:1.1}),Mc={value:we?.06:.25},la={value:new ke(we?6:5,we?60:38)},yi={value:we?.2:1},t3={value:we?2.04:1e3},Ec={value:we?.26:0};qi({near:yi.value,far:Mc.value,from:la.value.x,to:la.value.y,feet:Ec.value});var _c=Su[we?"phone":"desk"],o3={value:new ke(..._c.bare)},n3={value:new Mt(..._c.kin)},Dy={value:new ke(..._c.rise)};Wc(_c.bare);qe&&(window.NEARGRASS={BARE:o3,KIN:n3,setBare:Wc,near:e=>{yi.value=e,qi({near:e,far:Mc.value,from:la.value.x,to:la.value.y,feet:Ec.value})}});var uc=we?dh({near:.6,far:.3,from:40,to:90}):null,sr=we?ta({at:80,back:65}):null,dc=we?ta({at:1/0,back:-1/0}):null,ii=null,di=gv(Be.has("capture"));window.CROWN=Cn;var Lr={level:{value:.02}};up(Wv,Lr.level);var mi=new tt,ht=Si,Qe={map:{value:null},matrix:{value:new ze},size:{value:new ke(2048,2048)},on:{value:0},lite:{value:we&&!Be.has("fulldetail")&&!(qe&&Be.get("shlite")==="0")?1:0}},r3={value:0},xc={value:1},ef={value:we?.35:.25},G1={c:{value:new $},h:{value:new $(1,1,1)}},as=null,fn={c:{value:new Mt(0,0,1,0)},half:{value:new ke(0,0)},hc:{value:new Mt(0,0,1,0)},hh:{value:new ke(0,0)}};function a3(e,t){let n=[.6436,-.7654],o=[-.7654,-.6436],r=e.x+1.75,a=e.z+4.387,s=r*n[0]+a*n[1],c=r*o[0]+a*o[1],u=t.max.y-t.min.y,p=Math.min(1,Math.max(0,(e.y-t.min.y)/u)),h=(y,g,S)=>{let w=Math.min(1,Math.max(0,(S-y)/(g-y)));return w*w*(3-2*w)},i=s/6.87,m=c/4.63,f=y=>Math.min(1.2,Math.max(-1.2,y)),d=-.16*(1-i*i)*h(.45,1,p)+.045*Math.sin(i*5.1+1.3)*h(.4,.62,p),x=.055*p*(.6+.4*Math.sin(i*2.3+.7))*f(m),v=.04*p*(.6+.4*Math.sin(m*2.9+2.1))*f(i),E=o[0]*x+n[0]*v+.018*Math.sin(e.y*1.7+s*.9)*p,M=o[1]*x+n[1]*v+.018*Math.sin(e.y*1.3+c*1.1)*p;return new $(E,d,M)}var Wy={value:Yr.points.slice(0,-1).map((e,t)=>new Mt(...e,...Yr.points[t+1]))},Py=`
  varying vec2 vEntryRest;
  varying float vBladeH;

  uniform mat4 uShMatrix;
  varying vec4 vShCoord;
  ${Ds}
  ${M0}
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
  const float ISLAND_TOP = ${e3.toFixed(2)};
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
`,Tv=`varying float vBladeSide, vBladeNear, vBladeAlong, vGust; varying vec3 vBladeW, vDeep;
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
  #endif`,Ny=we?`
  vDeep=mix(mix(vec3(1.26,1.27,1.24),vec3(.99,1.01,.95),clamp(vBladeH,0.,1.)),vec3(.90,.92,.93),smoothstep(45.,110.,length(cameraPosition.xz-vEntryRest)))*mix(mix(vec3(.46,.76,1.02),vec3(.94,1.10,1.10),turfMass(vEntryRest,.10)),vec3(1.),smoothstep(58.,86.,length(cameraPosition.xz-vEntryRest)));`:`
  { float off_=length(cameraPosition.xz-vEntryRest), near_=1.-smoothstep(16.,40.,off_), here_=1.-smoothstep(58.,86.,off_); vDeep=vec3(.90,.92,.93);
  if(near_>0.){ vec2 q=vEntryRest; float hill=turfMass(q,.10), open_=smoothstep(.02,mix(.92,.56,hill),clamp(vBladeH,0.,1.));
    vDeep=mix(vDeep,mix(mix(vec3(.38,.51,.58),vec3(.94,.97,.97),smoothstep(.22,.46,(cameraPosition.y-1.)/max(off_,1.))),mix(vec3(.96,.98,.97),vec3(1.04,1.06,1.03),hill),open_)*mix(.93,1.30,smoothstep(4.,27.,off_)),near_); }
  if(here_>0.)vDeep*=mix(vec3(1.),mix(vec3(.46,.76,1.02),vec3(.94,1.10,1.10),turfMass(vEntryRest,.10)),here_); }`,Oy="diffuseColor.rgb *= 1. + vGust * vec3(.62, .52, .30) * (.30 + .70 * smoothstep(.10, .80, vBladeH));";function oa(e,t,n=!1,o=[1,1,1],r=!1,a=!1,s=!1,c=null){let[u,p,h]=o.map(i=>i.toFixed(4));e.onBeforeCompile=i=>{(t==="blade"||t==="tree")&&(i.uniforms.uGardenBrush=en()),i.uniforms.uWt=Vt.t,t==="blade"&&(i.uniforms.uWindMean=Vt.spd,i.uniforms.uGustDir=Vt.gust,i.vertexShader=`uniform float uWindMean; uniform vec3 uGustDir;
`+i.vertexShader),t==="tree"&&c&&Object.assign(i.uniforms,c),i.uniforms.uMirror=r3,i.uniforms.uLod=xc,i.uniforms.uLodFar=Mc,i.uniforms.uLodNear=yi,i.uniforms.uLodFeet=Ec,i.uniforms.uLodRamp=la,i.uniforms.uWidenMax=t3,i.uniforms.uBare=o3,i.uniforms.uKin=n3,i.uniforms.uRise=Dy,i.uniforms.uMirrorKeep=ef,i.uniforms.uMirrorScale=_u,i.uniforms.uStepC=fn.c,i.uniforms.uStepHalf=fn.half,i.uniforms.uHouseC=fn.hc,i.uniforms.uHouseHalf=fn.hh,uo&&(t==="blade"||t==="petal")&&(Object.assign(i.uniforms,uo.uniforms),i.vertexShader=gr+In+(t==="blade"?Wi:"")+i.vertexShader,i.fragmentShader=gr+In+i.fragmentShader),t==="tree"&&(i.vertexShader=i.vertexShader.replace("#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )","#if 1")),t==="tree"&&n&&(i.vertexShader=Lm+i.vertexShader.replace("#include <beginnormal_vertex>",`#include <beginnormal_vertex>
 objectNormal=leafMotion()*objectNormal;`)),t==="tree"&&(i.vertexShader=Xd+i.vertexShader.replace("#include <defaultnormal_vertex>",`objectNormal=trunkRotation(treeAnchor(${n?"_leaf_pivot":"position"}).y)*boughRotation()*shootRotation()*objectNormal;
#include <defaultnormal_vertex>`)),t==="blade"&&n&&(i.vertexShader=`#define HAS_HEIGHT
attribute float _height;
`+i.vertexShader),t==="petal"&&n&&(i.vertexShader=`#define HAS_FLOWER_FLEX
attribute float _flower_flex;
`+i.vertexShader),t==="petal"&&a&&(i.fragmentShader=`varying float vFlowerForm, vFlowerTone; varying vec2 vFlowerUV;
`+i.fragmentShader.replace("#include <map_fragment>",""),i.vertexShader=`attribute float flowerForm, flowerWind, flowerTone; varying float vFlowerForm, vFlowerTone; varying vec2 vFlowerUV;
`+i.vertexShader,i.vertexShader=`#define HAS_FLOWER_ROOT
attribute vec3 _flower_root;
`+i.vertexShader),t==="cut"&&(i.vertexShader=aa.CUT_VERT+i.vertexShader,i.fragmentShader=aa.CUT_FRAG+aa.CUT_GLSL+i.fragmentShader.replace("#include <map_fragment>","")),t==="blade"&&r&&(i.vertexShader=`#define HAS_PHASE
attribute float _phase;
`+i.vertexShader),t==="blade"&&a&&s?(i.vertexShader=`#define HAS_ROOT
#define ROOT_REL
attribute vec4 _root3q;
uniform vec3 uRootC, uRootH;
#define _root3 (uRootC + uRootH * _root3q.xyz)
#define _root (_root3.xz)
`+i.vertexShader,i.uniforms.uRootC=G1.c,i.uniforms.uRootH=G1.h,i.vertexShader=i.vertexShader.replace("attribute float _height;",`attribute vec4 _height4;
#define _height (_height4.x)`)):t==="blade"&&a&&(i.vertexShader=`#define HAS_ROOT
attribute vec2 _root;
`+i.vertexShader),i.uniforms.uGrassLean=Ut.uLean,i.uniforms.uGrassFlut=Ut.uFlut,i.uniforms.uGrassTex=Ut.uTex,i.uniforms.uGrassMin=Ut.uMin,i.uniforms.uGrassSize=Ut.uSize,i.uniforms.uTrunk=no.uTrunk,i.uniforms.uBranch=no.uBranch,t==="tree"&&(i.uniforms.uGustDir=Vt.gust),i.uniforms.uTreeBase=no.uBase,i.uniforms.uTreeH=no.uHeight,i.uniforms.uFlutter=no.uFlutter,i.uniforms.uTreeC=no.uCentre,i.uniforms.uTreeW=no.uWidth,i.uniforms.uLeafScale=cs.uniforms.uLeafScale,i.uniforms.uShMatrix=Qe.matrix,i.uniforms.uShMap=Qe.map,i.uniforms.uShSize=Qe.size,i.uniforms.uShOn=Qe.on,i.uniforms.uShLite=Qe.lite,(t==="blade"||t==="petal"||t==="cut")&&(Object.assign(i.uniforms,pc.uniforms),i.vertexShader=`#define HAS_PART
`+X0()+i.vertexShader),t==="blade"&&(i.uniforms.uBladeSun=ht,i.vertexShader=`#ifndef BLADE_FAR
#define BLADE_NEAR
#endif
`+Tv+Ws+i.vertexShader,i.fragmentShader=Tv+`uniform vec3 uBladeSun;
#ifdef SHADE_AT_POINTS
varying float vShade;
#endif
`+i.fragmentShader),t!=="tree"&&(i.uniforms.uRearEntry=Wy,i.uniforms.uRearEntryBounds={value:new Mt(Math.min(...Yr.points.map(m=>m[0]))-.6,Math.min(...Yr.points.map(m=>m[1]))-.6,Math.max(...Yr.points.map(m=>m[0]))+.6,Math.max(...Yr.points.map(m=>m[1]))+.6)},i.vertexShader=`uniform vec4 uRearEntry[8];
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
        ${t==="cut"?aa.CUT_PAINT:""}
        ${t==="petal"?`${Ju}



        diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.44,.40,.23),.68*smoothstep(42.,110.,length(cameraPosition.xz-vEntryRest)));`:""}
        #include <alphatest_fragment>`),i.fragmentShader=vo+i.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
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
         diffuseColor.rgb*=vDeep;
         ${Oy}
         `:""} ${t==="cut"?"":`{
#ifdef SHADE_AT_POINTS
 float msh = vShade;
#else
 float msh = meadowShadow();
#endif
 diffuseColor.rgb *= sceneTurfLight(msh) * sceneTurfTint(msh); ${t==="blade"?"diffuseColor.rgb = sceneTurfSoft(diffuseColor.rgb);":""} }`}`)),i.vertexShader=Py+i.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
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

        vBladeAlong=length(transformed*vec3(${u}, ${p}, ${h}))*(1.+.78*(1.-hem));
        #endif
        #ifdef LOOK_GROUND
        transformed.y += footSink / ${p};
        #endif
        transformed += _root3 / vec3(${u}, ${p}, ${h});
        #endif
        vec3 wpos = (modelMatrix * vec4(transformed, 1.0)).xyz;
        vEntryRest = wpos.xz;
        ${t==="tree"?`vec3 anchor=treeAnchor(${n?"_leaf_pivot":"wpos"});
             ${n?"transformed.xyz = _leaf_pivot + 1.06 * uLeafScale * (leafMotion()*(wpos-_leaf_pivot));":""}
             transformed.xyz=moveTrunk(moveBranch(transformed.xyz),anchor);`:`vec4 fld = texture2D(uGrassTex, (wpos.xz - uGrassMin) / uGrassSize);
             vec2 lean = fld.rg;
             float spd = fld.b;





             ${t==="cut"?aa.cutSway(u,p,h):t==="petal"?`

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
                   transformed+=right*(sign(uv.x-.5)*halfWidth)/vec3(${u},${p},${h});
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
                 vec2 dsp = dspW / vec2(${u}, ${h});`:`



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
                 ${t==="blade"?Ny:""}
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
                   keep = mix(1.0, mix(uLodFeet, keep, smoothstep(${Dc[0].toFixed(1)}, ${Dc[1].toFixed(1)}, lodDist)), uLod);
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
                 transformed.x += fromRoot.x / ${u};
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
                 vec2 dsp = dspW / vec2(${u}, ${h});`}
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
      }`)},(t==="blade"||t==="petal"&&a)&&(e.alphaToCoverage=!0),e.needsUpdate=!0}var wi=Math.min(2,Math.max(1,Math.floor((navigator.hardwareConcurrency||4)/4)));un.useWorkers?.(wi);var U1=1,Iy=()=>{U1++===0&&un.useWorkers?.(wi);let e=!0;return()=>{e&&--U1===0&&un.useWorkers?.(0),e=!1}},s3=new MessageChannel,i3=[];s3.port1.onmessage=()=>i3.shift()();var ir=()=>new Promise(e=>{i3.push(e),s3.port2.postMessage(0)}),V1=0,ci=async e=>{performance.now()-V1<4||(e&&qt(e),await ir(),V1=performance.now())},Le={t0:gy,tiles:0};if(qe){let e=(t,n,o)=>{let r=t[n];r&&(t[n]=function(...a){let s=performance.now();Le[o+"First"]||(Le[o+"First"]=s),Le[o+"N"]=(Le[o+"N"]||0)+1;let c=r.apply(this,a);return c&&c.then?c.then(u=>(Le[o+"Last"]=performance.now(),u)):c})};e(un,"decodeGltfBufferAsync","meshopt"),e(window,"createImageBitmap","bitmap")}var gc=new Di().setMeshoptDecoder(un),vi=F1?new(await F1).KTX2Loader().setWorkerLimit(wi).setTranscoderPath(new URL("./basis/",location.href).href).detectSupport(Se):null;vi&&(gc.setKTX2Loader(vi),vi.init());var ct=Be.get("fish")!=="0"?Rm({scene:be,time:Vt.t,light:e=>Bo(e,ht,Qe,Wt)}):null;ct&&oo.push(ct.group);var Rt=null,mc=await Ov;Ov=null;qt({type:"stage",stage:"decoding"});Le.fetched=performance.now();var qy=qe&&Be.has("meadowrest")&&!yc&&!Sc,c3=Sc&&!yc?py():{url:hy,abs:vy},l3=()=>Promise.all([ji({...c3,cache:"background"},()=>{}),qy?ji({url:xy,abs:Nv,cache:"background"},()=>{}):null]);async function Av([e,t],n){Le.meadowFetched=performance.now();let o={rest:t,twins:t?0:Sc?q0:65536,workerUrl:new URL("./meadow-worker.js?v="+Do,import.meta.url).href,workers:n},r=yc?gc:new Di().register(a=>o.plugin=new Z0(a,o));try{let a=await r.parseAsync(e,"./");return o.plugin&&(Le.meadowDecode=Math.round(o.plugin.ms)),Le.meadowParsed=performance.now(),a}finally{o.rest=null}}var sc,ss=mc&&l3();ss&&ss.catch(()=>{});mc&&gc.parse(mc,"./",async e=>{mc=null,Le.parsed=performance.now(),!yc&&typeof Worker<"u"&&navigator.hardwareConcurrency>=4&&(navigator.deviceMemory||4)>=4&&!Be.has("interior")&&!navigator.connection?.saveData&&(sc=ss.then(l=>Av(l,1)),sc.catch(()=>{}),ss=null),await my,qt({type:"stage",stage:"building",frac:0}),await ir();let t=e.scene;e=null,Yd(t,Re,is);let n=t.getObjectByName(le.nodes.house);n?.updateWorldMatrix(!0,!1);let o=n?.matrixWorld.clone().invert().elements,r={},a=new Map;{let l=[];t.traverse(z=>{z.isMesh&&z.userData.lodOf!==void 0&&l.push(z)});for(let z of l){let b=a.get(z.userData.lodOf)||{};z.userData.error?(b.fine||=[]).push({error:z.userData.error,index:z.geometry.index}):b[z.userData.lodLevel]=z.geometry.index,a.set(z.userData.lodOf,b),z.removeFromParent()}l.length&&console.info(`phone levels: ${a.size} meshes baked in the file - no simplifier`)}let s=l=>{let z=l;for(;z.parent;)z=z.parent;return z},c=async l=>{if(!l.isMesh)return;let z=l.geometry.userData&&l.geometry.userData.quant;if(z&&!l.geometry.userData.dequantized){l.geometry.userData.dequantized=!0;let ne=performance.now();for(let[se,te]of Object.entries(z)){let oe=performance.now(),G=se==="POSITION"?"position":se==="TEXCOORD_0"?"uv":se.startsWith("TEXCOORD_")?"uv"+se.slice(9):se.toLowerCase(),I=l.geometry.attributes[G];if(!I)continue;let P=I.isInterleavedBufferAttribute?I.data.array:I.array;if(!(P instanceof Int16Array))continue;let q=I.itemSize,j=I.count,ce=new Float32Array(j*q),de=I.isInterleavedBufferAttribute?I.data.stride:q,pe=I.isInterleavedBufferAttribute?I.offset:0,K=te.c,ie=te.h.map(ue=>ue/32767);for(let ue=0;ue<j;ue+=16384){ue&&await ci();let ye=Math.min(j,ue+16384);for(let ve=ue,Te=pe+ue*de;ve<ye;ve++,Te+=de)for(let Ee=0;Ee<q;Ee++){let We=P[Te+Ee];ce[ve*q+Ee]=K[Ee]+ie[Ee]*(We<-32767?-32767:We)}}l.geometry.setAttribute(G,new ge(ce,q)),qe&&(Le.dequantDetail=Le.dequantDetail||[]).push([l.name,se,+(performance.now()-oe).toFixed(1),I.isInterleavedBufferAttribute?"IL":"BA"])}let Q=l.material?.name;if(Q===le.materials.houseRoofBoards&&Nm(l.geometry.attributes.position),Q===le.materials.houseRoofBoards&&(S2(l.geometry),b2(l.geometry)),(Q===le.materials.houseRoofBoards||Q===le.materials.houseRoofEdgeTrim||Q?.startsWith(le.prefixes.housePlaster))&&w2(l.geometry.attributes.position),Q?.startsWith(le.prefixes.housePlaster)){let se=U2(l.geometry);qe&&se&&(Le.posts=se),G2(l.geometry,ge)}let ee=performance.now();l.geometry.boundingBox=null,l.geometry.boundingSphere=null,l.geometry.attributes._tree_id||l.geometry.computeBoundingSphere(),qe&&(Le.dequant=Le.dequant||[]).push([l.name,Math.round(performance.now()-ne),"sphere",Math.round(performance.now()-ee)])}if(l.material?.name?.endsWith(le.substrings.oil)){if(!Cn){l.visible=!1;return}l.geometry=l.material.name.includes(le.substrings.leaf)?Cn.leaf:Cn.wood;for(let ne=l;ne&&ne!==t;ne=ne.parent)ne.position.set(0,0,0),ne.quaternion.identity(),ne.scale.set(1,1,1),ne.updateMatrix();l.updateWorldMatrix(!0,!1)}if(l.name.includes(le.substrings.clothes)){let ne=l.geometry.attributes.normal;if(ne&&!(ne.array instanceof Float32Array)){let Q=new Float32Array(ne.count*3);for(let ee=0;ee<ne.count;ee++)for(let se=0;se<3;se++)Q[ee*3+se]=ne.getComponent(ee,se);l.geometry.setAttribute("normal",new ge(Q,3))}}if(l.name.includes(le.substrings.bench)){l.position.set(26.8,l.position.y,-2.3),l.updateWorldMatrix(!0,!1),l.geometry.dispose();let ne=l.matrixWorld.elements,Q=l.scale;l.geometry=Cm(Q,we,(ee,se)=>wt(ne[0]*ee/Q.x+ne[8]*se/Q.z+ne[12],ne[2]*ee/Q.x+ne[10]*se/Q.z+ne[14])-ne[13])}l.name.includes(le.substrings.clothes)&&gp(l,wt),l.material?.name===le.materials.pier&&(l.geometry.dispose(),l.geometry=vp(we)),l.material?.name===le.materials.boat&&(l.geometry.dispose(),l.geometry=lp(we));let b=l.material,k=b&&(b.emissiveMap||b.map)||null;k&&(k.colorSpace=xn,l.userData.uniformPlaster=!!b?.name?.startsWith(le.prefixes.housePlaster),b?.name?.startsWith(le.prefixes.housePart)&&(k.anisotropy=Math.min(8,Se.capabilities.getMaxAnisotropy()))),To.has("warp")&&b?.name?.startsWith(le.prefixes.housePart)&&(l.userData.houseWarp=!0,l.updateWorldMatrix(!0,!1),l.geometry.boundingBox||l.geometry.computeBoundingBox(),mi.union(l.geometry.boundingBox.clone().applyMatrix4(l.matrixWorld))),l.geometry.attributes.color_1&&(l.geometry.setAttribute("color",l.geometry.attributes.color_1),l.geometry.deleteAttribute("color_1"));let T=!!l.geometry.attributes.color,H=!!b?.name?.includes(le.substrings.bark),W=!!b?.name?.includes(le.substrings.leaf),B=!!b?.name?.endsWith(le.substrings.oil)&&(H||W);B&&W&&(k=Zd());let C=Object.keys(le.pictures).find(ne=>k?.name===le.pictures[ne]);C&&(k=Jd(C),k.anisotropy=Math.min(8,Se.capabilities.getMaxAnisotropy()));let L=W,A=!L&&b&&b.name&&b.name.includes(le.substrings.petal);if(l.name===le.nodes.water){lr=Ih({renderer:Se,camera:xe,scene:be,memoryTier:we,time:Vt.t,shadow:Qe,boatWaterline:Wv,sun:ht,dev:qe&&Be.get("wdev")?Be.get("wdev").split(","):[],ground:uo,mirror:{MIRROR:r3,MIRROR_KEEP:ef,LOD:xc,knobs:Je,applyBladeLod:Pc,skip:Mo,leaf:cs,holdFrame:()=>($1&1)===1,lods:sr||rc}}),$o=lr.mesh,Vo.setRipples(lr.ripples),l.visible=!1,l.userData.replaced=!0;return}let R=new Et({map:k,vertexColors:L||H?T:T&&!k,side:Ze,fog:!0});R.name=b?.name||"",b?.name===le.materials.pier&&xp(R,Lr.level),b?.userData.tint&&R.color.setRGB(...b.userData.tint);let D=b?.name===le.materials.housePaintRetint||b?.name===le.materials.houseRearDoor;if((D||b?.name?.startsWith(le.prefixes.houseWindow)&&l.geometry.attributes.position.count===4)&&(l.geometry.boundingBox||l.geometry.computeBoundingBox(),gd(l.geometry.boundingBox,D)),(b?.name===le.materials.boat||b?.name===le.materials.rope)&&mp(R,l,b.name===le.materials.rope),b?.name===le.materials.rope&&Mo.push(l),!k&&!T&&b&&R.color.copy(b.emissive&&b.emissive.getHex()?b.emissive:b.color),(A||L)&&(l.renderOrder=1),L&&(l.userData.treeCards=!0),H&&(l.userData.treeBark=!0),L&&(R.alphaTest=.5,R.transparent=!1,k||console.warn("tree cards: no atlas texture in the GLB")),b?.name?.startsWith(le.prefixes.houseWindow)){l.geometry.boundingBox||l.geometry.computeBoundingBox();let ne=md(l.geometry.boundingBox);l.geometry.attributes.position.count>4&&(R.polygonOffset=!0,R.polygonOffsetFactor=1,R.polygonOffsetUnits=0,l.renderOrder=.5),R.onBeforeCompile=Q=>{Q.uniforms.uWindowSky=Gv,Q.uniforms.uSkyShift=Wo.shift,Q.uniforms.uSkyNear=Wo.near,Q.uniforms.uVisibleSun=Si,Q.uniforms.uVisibleSunOn=K1;let ee=A0.materials[b.name]||{reflection:1,blur:1};Q.uniforms.uGlazing={value:new ke(ee.reflection,ee.blur)},Q.uniforms.uRoomPaint=wc,Q.uniforms.uWoodTile=Yt,Q.uniforms.uDrape={value:ne},Q.uniforms.uRoomSettings={value:new ke(ee.interior||0,ee.roomVariation||0)},Q.uniforms.uBlindOpening={value:ee.blindOpening||0},Q.uniforms.uFrontDaylight={value:ee.frontDaylight||0},Q.uniforms.uRoomSun=ht,Q.uniforms.uFrontGlazing={value:ee.frontGlazing||0},Q.uniforms.uSideCurtains={value:ee.sideCurtains||0},Q.uniforms.uGlazingLift={value:ee.lift||0},Q.vertexShader=`varying vec3 vGlassWorld; varying vec3 vGlassNormal; varying vec2 vGlassUv;
`+Q.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
          vGlassWorld = (modelMatrix * vec4(position, 1.0)).xyz;
          vGlassNormal = inverseTransformDirection(normalize(normalMatrix * normal), viewMatrix);
          vGlassUv = uv;`),Q.fragmentShader=Uf+Vf+$f+hd+Ao+`float wcNoise(vec2 p){ vec2 i=floor(p), f=fract(p); f=f*f*(3.-2.*f); float a=fract(sin(dot(i,vec2(12.9898,78.233)))*43758.5453), b=fract(sin(dot(i+vec2(1.,0.),vec2(12.9898,78.233)))*43758.5453), c=fract(sin(dot(i+vec2(0.,1.),vec2(12.9898,78.233)))*43758.5453), d=fract(sin(dot(i+vec2(1.,1.),vec2(12.9898,78.233)))*43758.5453); return mix(mix(a,b,f.x),mix(c,d,f.x),f.y); }
uniform sampler2D uWindowSky,uRoomPaint; uniform vec2 uGlazing,uRoomSettings; uniform float uDrape,uBlindOpening,uFrontDaylight,uFrontGlazing,uSideCurtains,uGlazingLift; uniform vec3 uRoomSun; varying vec3 vGlassWorld; varying vec3 vGlassNormal; varying vec2 vGlassUv;
`+Q.fragmentShader.replace("#include <opaque_fragment>",`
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
          ${To.has("house")?`{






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
            ${pd}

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
          #include <opaque_fragment>`)},R.customProgramCacheKey=()=>"painted-window-glass-v368d",Da(R)}l.userData.uniformPlaster&&g2(R,Re,Gl,ht,Qe,vo,Wt);let O=!!b?.name?.startsWith(le.prefixes.houseChimney),V=!!b?.name?.startsWith(le.prefixes.houseFlashing);O&&(l.geometry.dispose(),l.geometry=cu(we)),(O||V)&&$m(R,Re,ht,Qe,vo,Wt,V);let U=l.name.includes(le.substrings.bench);U&&Wm(R,ht,Qe,vo,Wt);let Z=!!b?.name?.startsWith(le.prefixes.houseGarden);if(Z&&g0(R,ht,Qe,vo,Wt,null,b.name===le.materials.doorStep),b?.name?.startsWith(le.materials.houseSillFlowers)&&(l.visible=!1,l.userData.replaced=!0),l.material=R,l.userData.basic=R,l.userData.oilTree=B,l.userData.keepPainted=Z||U||O||V||l.userData.uniformPlaster||T&&!k||A||!B&&(H||W),si.push(l),o2(l.name,b?.name)){if(l.castShadow=!(we&&(H||l.name.includes(le.substrings.clothes))),l.receiveShadow=!0,we&&(H||l.name.includes(le.substrings.clothes))&&Mo.push(l),we&&H&&(l.userData.lightenRatio=.1,l.userData.lightenError=.06),we&&l.name.includes(le.substrings.clothes)&&(l.userData.lightenRatio=.3),l.name.includes(le.substrings.house)?(wv(l,Uo.pad,"house"),ft.addOccluder(l)):l.name.includes(le.substrings.bench)&&wv(l,Uo.pad),l.name.includes(le.substrings.bench)){let ne=new $(1,0,0).transformDirection(l.matrixWorld),Q=new $(0,0,1).transformDirection(l.matrixWorld),ee=l.geometry.boundingBox.getCenter(new $).applyMatrix4(l.matrixWorld),se=l.geometry.attributes.position,te=new $,oe=-1e9;for(let I=0;I<se.count;I++)oe=Math.max(oe,te.fromBufferAttribute(se,I).applyMatrix4(l.matrixWorld).y);let G=new Map;for(let I=0;I<se.count;I++){if(te.fromBufferAttribute(se,I).applyMatrix4(l.matrixWorld),te.y<oe-.12)continue;let P=te.clone().sub(ee).dot(ne),q=Math.round(P/.05),j=G.get(q);(!j||te.y>j.y)&&G.set(q,{a:q*.05,y:te.y,f:te.clone().sub(ee).dot(Q)})}R1("setPerch",{c:ee,along:ne,front:Q,bins:[...G.values()].sort((I,P)=>I.a-P.a)})}else l.name.includes(le.substrings.clothes)&&Sy(l,zh);l.name.includes(le.substrings.bench)&&ft.addBench(l)}else l.receiveShadow=!0;if(B&&W&&(l.receiveShadow=!0),l.name===le.nodes.meadow||l.parent?.name===le.nodes.meadow){let ne=s(l).getObjectByName(le.nodes.meadowTable);if(!(ne&&(ne.geometry||ne.children[0]?.geometry))){console.warn("meadow repack: no WEB_meadow_table");return}return $p({o:l,mat:R,name:b?.name,table:ne,meshes:si,homeInverse:o,groundY:wt,ground:uo,footprint:ct?.footprint,half:Sc,maxWidth:t3.value,knobs:Je,rootQuant:G1,windify:oa,breathe:ci,expanded:()=>{Le.meadow=performance.now()}})}if(l.name===le.nodes.meadowTable||l.parent?.name===le.nodes.meadowTable){l.visible=!1;return}if(A){l.updateWorldMatrix(!0,!1);let ne=new $;l.matrixWorld.decompose(new $,new Kt,ne);let Q=await Qu(l,ci,Br.island?wt:null);if(Q){if(R.map=null,R.transparent=!1,oa(R,"petal",!0,ne.toArray(),!1,!0),uc){let se=l.geometry.attributes._flower_root;uc.attach(l,te=>{let oe=Math.sin(se.getX(te)*12.9898+se.getZ(te)*78.233)*43758.5453;return oe-Math.floor(oe)})}l.castShadow=!1;let ee=Yu(l,Q,!!uc);ee&&(pi.push(ee),si.push(...ee.meshes)),we&&Mo.push(l,...ee?.meshes||[])}else R.alphaTest=.5,R.forceSinglePass=!0}else if(l.parent&&l.parent.name===le.nodes.island&&k&&!A){if(uo){let ne=bu(l,o,Br.island,Lr.level.value);Bo(ne.material,ht,Qe,Wt,{leafy:!0,low:!0}),be.add(ne),oo.push(ne)}ct&&ct.sampleGround(l),Uo.grid||setTimeout(()=>{Uo.grid||My(l)},1500)}else if(l.name===le.nodes.tree||H){no.init(Cn.box),Uo.trunk={x:Zt[0]+.2,z:Zt[2]+.03,r:kh,top:no.base+.55*no.height};let ne=nl(l.geometry);oa(R,"tree",!1,[1,1,1],!1,!1,!1,ne);let Q=new Ri({depthPacking:zi,side:Ze});oa(Q,"tree",!1,[1,1,1],!1,!1,!1,ne),Q.customProgramCacheKey=()=>"wood-depth-v755";{let ee=R.onBeforeCompile;R.onBeforeCompile=se=>{ee(se),se.uniforms.uBarkFlat=Cy,se.vertexShader=Ay+se.vertexShader.replace("#include <project_vertex>",Ry+"#include <project_vertex>"),se.fragmentShader=`#define HAS_GIRTH
uniform vec3 uBarkFlat; varying float vGirth;
`+se.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
 diffuseColor.rgb = mix(uBarkFlat, diffuseColor.rgb, smoothstep(0.012, 0.035, vGirth));`)}}l.customDepthMaterial=Q}else if(L){let ne=nl(l.geometry);oa(R,"tree",Ms(l.geometry,"_leaf_pivot"),[1,1,1],!1,!1,!1,ne),B&&W&&Ly(k);let Q=R.onBeforeCompile;if(R.onBeforeCompile=ee=>{if(Q&&Q(ee),B){ee.uniforms.uOilSun=ht,ee.uniforms.uOilLive=Wt,ee.uniforms.uCanopyC=ac.centers,ee.uniforms.uCanopyR=ac.radii,ee.uniforms.uCanopyRight=ac.right,ee.uniforms.uCanopyDepth=ac.depth;let se=`uniform vec3 uCanopyC[6]; uniform vec3 uCanopyR[6];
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
            `,te=we?`#define SHADE_AT_POINTS
varying vec3 vCanopy;
`:"",oe=`uniform vec3 uOilSun; uniform float uOilLive;
`+(te&&te+se+Ws),G=Ms(l.geometry,"_leaf_seed");ee.vertexShader=oe+`varying vec3 vOilNormal, vLeafRest; varying vec3 vOilPosition; varying float vSunSide; varying float vLeafSeed, vClump, vSkyward, vCrest;
`+om+ee.vertexShader.replace("1.06 * uLeafScale *",()=>`1.06 * uLeafScale * leafUnder(_leaf_pivot, ${G?"_leaf_seed":".5"}) *`).replace("#include <defaultnormal_vertex>",`#include <defaultnormal_vertex>
 vOilNormal = inverseTransformDirection(normalize(transformedNormal), viewMatrix);`).replace("#include <project_vertex>",`vLeafRest=position;
             vOilPosition = (modelMatrix * vec4(transformed,1.0)).xyz;




             vSunSide = dot(normalize(${Ms(l.geometry,"_leaf_pivot")?"_leaf_pivot":"vOilPosition"} - vec3(uTreeC.x, uTreeBase + 0.72 * uTreeH, uTreeC.y)), normalize(normalize(mix(vec3(.840,.242,.485),uOilSun,uOilLive)) + vec3(0.0, 0.8, 0.0)));
             vLeafSeed = ${G?"_leaf_seed":"0.5"};
             { float both=treeRow(4).w, step_=floor((both+2.)*.25); vClump=both-4.*step_; vSkyward=step_/127.5-1.; }
             vCrest = treeGust(_leaf_pivot,0.);
             ${te&&`{ vec3 sunDir=normalize(mix(vec3(.840,.242,.485),uOilSun,uOilLive)), through=normalize(vOilPosition-cameraPosition);
               vCanopy=vec3(0.,dot(through,sunDir)>.2||through.y>-.2?crownThin(vOilPosition,through):0.,0.); vShade=1.;
               if(distance(vOilPosition,cameraPosition)<80.){ vCanopy.x=pow(canopyTransmission(vOilPosition,sunDir),.7); vCanopy.z=canopySkin(vOilPosition); vShade=pointShadeFast(vShCoord.xyz/vShCoord.w); }
             }`}
             #include <project_vertex>`),ee.fragmentShader=vo+(te&&te+`varying float vShade;
`||se)+em+nm+`const float NEAR_LEVEL=${(we?el.phone:el.full).toFixed(3)}; uniform vec3 uOilSun; uniform float uOilLive; varying vec3 vOilNormal, vLeafRest; varying vec3 vOilPosition; varying float vSunSide; varying float vLeafSeed, vClump, vSkyward, vCrest;
            `+ee.fragmentShader.replace("#include <map_fragment>",zv).replace("#include <opaque_fragment>",`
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
              #include <opaque_fragment>`)}ee.fragmentShader=ee.fragmentShader.replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
#ifdef USE_COLOR
  totalEmissiveRadiance *= vColor.rgb;
#endif`)},B){let ee=new Ri({depthPacking:zi,map:k,alphaTest:.5,side:Ze});oa(ee,"tree",Ms(l.geometry,"_leaf_pivot"),[1,1,1],!1,!1,!1,ne);let se=ee.onBeforeCompile;ee.onBeforeCompile=te=>{se(te),te.fragmentShader=te.fragmentShader.replace("#include <map_fragment>",zv)},ee.customProgramCacheKey=()=>"leaf-depth-v223-"+l.name,l.customDepthMaterial=ee}R.customProgramCacheKey=()=>"treecards-"+l.name,console.log(`tree cards: ${l.geometry.attributes.position.count} verts, tint ${T?"COLOR_0":"none"}, canopy ${no.height.toFixed(1)} m x ${no.uWidth.value.toFixed(1)} m`)}else l.name.includes(le.substrings.clothes)&&(l.userData.shadowDynamic=!0,nd(R),rt.pending=l);let X=T&&!k&&!Z&&!(b?.name||"").startsWith(le.prefixes.housePart)||A,Y=l.userData.uniformPlaster||O||V||U||Z||L||X;Y||Bo(R,ht,Qe,Wt,{wind:l.name===le.nodes.tree||H,turf:l.parent?.name===le.nodes.island,glass:!!b?.name?.startsWith(le.prefixes.houseWindow),roof:b?.name===le.materials.roofPaint1||b?.name===le.materials.roofPaint2,bark:H,soft:l.name.includes(le.substrings.clothes),stiff:we&&l.name.includes(le.substrings.clothes),skim:b?.name===le.materials.boat||b?.name===le.materials.pier,returns:b?.name===le.materials.houseEavesFront,trim:b?.name===le.materials.houseRoofEdgeTrim,houseCentre:new $(...Gl.center),ground:l.parent?.name===le.nodes.island?uo:null,bank:{level:Lr.level,time:Vt.t},sward:we,breeze:Vt}),l.userData.keepPainted=!0,l.userData.shadowRole={material:b?.name,cast:l.castShadow,receive:l.receiveShadow,response:L?"translucent canopy":X?"meadow":Y?"authored sun/fill":"shared sun/fill"};let re=l.geometry.userData.lod&&a.get(l.geometry.userData.lod.id),ae=l.userData.uniformPlaster?"walls":b?.name===le.materials.roofPaint1?"roof":null;if(ae){r[ae]=l;let ne=l.geometry.attributes.position;for(let Q of new Set([l.geometry.index,re?.near,re?.far]))Q?.array&&Hu(Q.array,ee=>ne.getZ(ee)+3.52)}Bu(r.roof,r.walls),b?.name===le.materials.ground&&R.side===Ze&&(R.side=af,R.shadowSide=Ze,Cu(l,R,Re)),re&&sr?re.near?l.userData.lodPending={near:re.near,far:re.far||null,fine:re.fine}:re.far&&(l.userData.lod={near:l.geometry.index,far:re.far,on:"near"},sr.add(l)):Hn&&!re&&!X&&!L&&!A&&l.geometry.index&&l.geometry.index.count>=_1*3&&Hn.push(l),sa&&!X&&!L&&!A&&l.geometry.index&&l.geometry.index.count>=_1*3&&sa.push(l)},u=await By;u&&await un.ready,Cn=u&&mm(dm(un,u),{keep:we?cs.keep:1,phone:we});let p=[];t.traverse(l=>{l.isMesh&&p.push(l)});let h=[],i=performance.now();for(let l=0;l<p.length;l++){let z=p[l];performance.now()-i>4&&(qt({type:"stage",stage:"building",frac:l/p.length}),await ir(),i=performance.now()),V1=performance.now();let b=performance.now();await c(z),qe&&h.push([z.name,Math.round(performance.now()-b)])}qe&&(Le.visits=h.sort((l,z)=>z[1]-l[1]).slice(0,8)),Le.visited=performance.now(),be.add(t),oo.push(t),et.doors=(()=>{let l=t.getObjectByName(le.nodes.house);return l?tn.map(z=>l.localToWorld(new $(...z.at))):[]})(),n&&(et.view=rv(n,Ht)),et.door=et.doors[0]||null;{let l=t.getObjectByName(le.nodes.house);if(l){l.updateWorldMatrix(!0,!1);let z=l.matrixWorld.clone().invert(),b=new $;Vo.setKeepOut((k,T)=>(b.set(k,l.matrixWorld.elements[13],T).applyMatrix4(z),b.x>-5.3&&b.x<8.32&&b.z>-8.18&&b.z<1.16))}}xh(et,{phone:Ty,still:Be.has("capture"),off:Be.has("nohouse"),plain:gc,ktx2Code:P1,decodeWorkers:Iy,letGo:()=>mn.releaseMovement(),withTextures:async()=>new Di().setMeshoptDecoder(un).setKTX2Loader(new(await P1()).KTX2Loader().setWorkerLimit(wi).setTranscoderPath(new URL("./basis/",location.href).href).detectSupport(Se)),room:()=>({yieldTask:ir,THREE:Re,scene:be,still:Gt,levelsWorker:Be.has("nolevels")?null:new URL("./simplify-worker.js?v="+Do,import.meta.url).href,root:t,collide:Uo,memoryTier:we,lookat:Z1,pose:Be.get("interior"),renderer:Se,camera:xe,fly:Eo,clipAlso:[le.nodes.meadow,le.nodes.island],roof:{box:mi,names:le}})}),(Be.has("interior")||qe&&Be.has("scroll"))&&et.load();let m=()=>{--U1===0&&un.useWorkers?.(0),vi&&vi.dispose()},f=async()=>{let l=b=>qt({type:"stage",stage:"warming",frac:b}),z;for(let b=0;b<2;b++)try{l(.035),z=await(sc||(ss||l3()).then(k=>Av(k,wi)));break}catch(k){console.warn("meadow load",k),await Promise.allSettled([Ki(c3.abs),Ki(Nv)])}finally{sc=ss=null}if(m(),!z){vh("The meadow could not load.");return}{l(.09);let b=z.scene;z=null,b.userData.terrainProfile!==is.version&&console.warn("meadow: terrain profile "+b.userData.terrainProfile+" vs the core's "+is.version);let k=[];b.traverse(T=>{T.isMesh&&k.push(T)});for(let T of k)await ci(),await c(T);if(l(.19),ct&&ct.clearMeadow(b,zu),za(b,new Set),Gn.length&&!Be.has("capture")){b.updateMatrixWorld(!0);let T=Gn[0].mesh,H=ku().filter(W=>W!==T.material).map(W=>Wu(T,W));await Vi(Re,Se,be,b,H,"meadow",null,W=>l(.19+.19*W)).catch(W=>console.warn("meadow staging",W)),$u(b)}be.add(b),oo.push(b),Le.meadowReady=performance.now(),Xu().then(T=>{T&&console.info(`cache: ${T} old world file${T>1?"s":""} removed`)})}};{let l=null,z=null;if(t.traverse(k=>{k.isMesh&&k.userData.treeBark&&(l=k),k.isMesh&&k.userData.treeCards&&(z=k)}),z&&Cn){let k=rm(z.geometry,"_leaf_seed");cs.attach(z,T=>k.getX(T),!0)}l&&Cn&&(l.userData.lod={near:l.geometry.index,far:Cn.far,on:"near"},Rr.add(l),A1(l,Cn.far));let b=l&&await Hy;if(b&&(await un.ready,kv=cm(l,im(un,b),we)),l&&!l.castShadow){let k=fd(l.geometry.attributes.position,[31.38,sm+.5,-3.01],10.5);k&&(be.add(k),Mo.push(k))}}Le.twigs=performance.now(),await ir();let d=Jf(t,le);if(d){if(To.has("warp"))for(let l of d.spots)l.add(a3(l,mi));R1("setRoof",d.spots,d.yaw)}t.traverse(l=>{l.isMesh&&l.material?.name===le.materials.chimneyFlue&&l.material.color.setHex(1971729)});{let l=t.getObjectByName(le.nodes.house),z=null;if(t.traverse(b=>{b.isMesh&&b.material?.name===le.materials.doorStep&&(z=b)}),l){l.updateWorldMatrix(!0,!1);let b,k,T=[];l.traverse(U=>{U.material?.name?.startsWith(le.prefixes.houseWindow)&&U.geometry.attributes.position.count===4&&T.push(U),U.material?.name===le.materials.houseRearDoor&&(b=U),U.material?.name===le.materials.housePaintRetint&&(k=U)}),Zp(t,le,l);let H=Gm(),W=nc=td();for(let U of[H,W])g0(U.material,ht,Qe,vo,Wt,null,U===W),U.userData.houseWarp=!0,U.castShadow=!0,U.userData.keepPainted=!0,l.add(U),Rr.add(U);H.userData.seenThrough=()=>!!window.HOUSE_WALK?.ajar,Um(H.material);let B=U=>Bo(U,ht,Qe,Wt);M2(Re,B,l,T,!0);{let U=l.getObjectByName("window_beads");U&&Us(U.geometry)}[k,b].forEach((U,Z)=>{if(U)for(let X of B2(U,tn[Z],B,l))dc?.add(X)});let{w:C,d:L}=qn,A=l.localToWorld(new $(qn.x,0,qn.z)),R=new $(1,0,0).transformDirection(l.matrixWorld),D=new $(0,0,1).transformDirection(l.matrixWorld),O=new ke(R.x,R.z).normalize();fn.c.value.set(A.x,A.z,O.x,O.y),fn.half.value.set(C/2+.06,L/2+.06),uo&&(uo.uniforms.uStoneFrame.value.copy(fn.c.value),uo.uniforms.uStoneHalf.value.set(C/2,L/2));let V=l.localToWorld(new $((Ht.x[0]+Ht.x[1])/2,0,(Ht.z[0]+Ht.z[1])/2));fn.hc.value.set(V.x,V.z,O.x,O.y),fn.hh.value.set((Ht.x[1]-Ht.x[0])/2-.42,(Ht.z[1]-Ht.z[0])/2-.42),uo&&(uo.uniforms.uHomeFrame.value.copy(fn.hc.value),uo.uniforms.uHomeHalf.value.copy(fn.hh.value)),z&&q2({planks:z,house:l,slab:{w:C,d:L,at:A,x:R,z:D},light:U=>g0(U,ht,Qe,vo,Wt),rear:tn.find(U=>U.tint&&U.frame===le.materials.doorStep)})}}qe&&console.info("shadow audit "+JSON.stringify(si.map(l=>({name:l.name,...l.userData.shadowRole,movingDepth:!!l.customDepthMaterial}))));{let l=t.getObjectByName(le.nodes.island),z=new tt().setFromObject(l||t);Ut.init(z)}if(window.S=be,window.RENDERER=Se,window.CAM=xe,window.CTRL=X1,window.PHYS={Wind:gi,Grass:Ut,Tree:no,Cloth:rt,Part:pc},m3(!0),Le.halve0=performance.now(),we){let l=[];Fc(be,z=>l.push(z),ca);for(let z of l)$i(z,1024)&&await ci()}Le.halve=performance.now();let x=Hn&&Hn.length?hv(be,Hn):[],v=sa&&sa.length?oc(sa):null,E=l=>!!l.material?.name?.includes(le.substrings.bark),M=l=>!!l.userData.sashRanges||(l.name===le.nodes.island||l.parent?.name===le.nodes.island)&&!l.userData.lod?.far||!!l.geometry.attributes._leaf_pivot||!!l.geometry.attributes._root3q||l===rt.mesh||l===rt.pending;if(sr&&ur&&!Be.has("fulldetail")){ii=k1(ai(be,1500,M));for(let{o:l}of ii)(E(l)||l.name===le.nodes.island||l.parent?.name===le.nodes.island)&&(l.userData.keepThin=0)}let y=l=>!(l.userData.sashRanges||l.userData.lod||l.userData.within||Jr(l,le)>.25||l.name.includes(le.substrings.bench)||["_leaf_pivot","_root3q","_flower_root"].some(z=>l.geometry.attributes[z])||l===rt.mesh||l===rt.pending),g=rc?oc(ai(be,E1,l=>!y(l))):null;I1=Ru(si,le),q1=[...I1,...pi.flatMap(l=>l.meshes).map(l=>({mesh:l,drift:.95}))],nc&&(nc.geometry.computeBoundingBox(),q1.push({mesh:nc,drift:.35}));{let l=t.getObjectByName(le.nodes.house);l&&(l.updateWorldMatrix(!0,!1),hi=Ni(l.matrixWorld))}be.traverse(l=>{let z=Jr(l,le);z&&Gt.add(l,z)});let S=za(be,new Set([(rt.mesh||rt.pending)&&(rt.mesh||rt.pending).geometry,...x.map(l=>l.geometry)]));if(console.info(`memory: ${(S/1048576).toFixed(0)} MB of CPU geometry copies released after upload`),Le.release=performance.now(),To.has("warp")){let l=mi,z={uHB0:{value:l.min.clone()},uHB1:{value:l.max.clone()}},b=T=>{Object.assign(T.uniforms,z);let H=/uniform mat4 uShMatrix/.test(T.vertexShader)&&/vShCoord\s*=/.test(T.vertexShader);T.vertexShader=`uniform vec3 uHB0, uHB1;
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
            transformed += inverse(mat3(modelMatrix)) * d;${H?`
            vShCoord += uShMatrix * vec4(d, 0.);   // (the lookup is affine in the point)
`:""} }
          #include <project_vertex>`)},k=T=>{if(T.userData.warped)return;T.userData.warped=!0;let H=T.onBeforeCompile,W=T.customProgramCacheKey.bind(T);T.onBeforeCompile=(B,C)=>{H&&H(B,C),b(B)},T.customProgramCacheKey=()=>W()+"-warp",T.needsUpdate=!0};be.traverse(T=>{if(!(!T.isMesh||!T.userData.houseWarp)){for(let H of Array.isArray(T.material)?T.material:[T.material])k(H);T.castShadow&&(T.customDepthMaterial?k(T.customDepthMaterial):(T.customDepthMaterial=new Ri({depthPacking:zi}),k(T.customDepthMaterial),T.userData.shadowStatic=!0))}})}let w=kv;w&&(be.add(w),oo.push(w),Gt.add(w,1),Rr.add(w));let _=null;if(uo&&To.has("grass")){let l=r2(wt,Ut,o,ct?.footprint,Br.island);Bo(l.material,ht,Qe,Wt,{leafy:!0}),be.add(l),oo.push(l),Gt.add(l,Jr(l,le));{let k=c2(wt,Ut,(T,H,W)=>_a(T,H,o,ct?.footprint)<W,we);Bo(k.material,ht,Qe,Wt,{turf:!0}),be.add(k),oo.push(k),Gt.add(k,.2),Mo.push(k)}if(Be.get("turf")!=="0"){let k=uo.uniforms.uGroundBox.value;as=Sh(we?"phone":"desk",{...uo.uniforms,...pc.uniforms,uGardenBrush:en(),uTurfSun:ht,uWt:Vt.t,uWindMean:Vt.spd,uGustDir:Vt.gust,uGrassLean:Ut.uLean,uGrassFlut:Ut.uFlut,uGrassTex:Ut.uTex,uGrassMin:Ut.uMin,uGrassSize:Ut.uSize,uShMatrix:Qe.matrix,uShMap:Qe.map,uShSize:Qe.size,uShOn:Qe.on,uShLite:Qe.lite},bh(k,wt,(T,H)=>_a(T,H,o,ct?.footprint)),k),be.add(as.group),oo.push(as.group),qe&&(window.TURF=as)}let z=o&&l2(wt,Ut,o,we,!0,Df.map(k=>k.foot));if(z&&(Bo(z.material,ht,Qe,Wt,{turf:!0}),be.add(z),oo.push(z),ui.add(z),Gt.add(z,Jr(z,le))),o&&(_=yn(()=>import("./door-corner-A2OGJ4MG.js"),"the flowers by the door",3).catch(k=>(console.warn("the flowers by the door did not load",k),null))),w){d2(w,wt);let k=u2(w,wt,Ut,we);Bo(k.material,ht,Qe,Wt,{turf:!0}),be.add(k),oo.push(k),ui.add(k),Gt.add(k,Jr(k,le)),we&&Mo.push(k)}let b=ct&&h2((k,T)=>ct?.ground(k,T)??wt(k,T),Ut,we);b&&(Bo(b.material,ht,Qe,Wt,{turf:!0}),be.add(b),oo.push(b),ui.add(b),Gt.add(b,Jr(b,le)),we&&Mo.push(b));{let k=O2(wt,Lr.level.value,(T,H,W)=>_a(T,H,o,ct?.footprint)<W,we,ct?.SEAT);Bo(k.material,ht,Qe,Wt),be.add(k),oo.push(k),Gt.add(k,.05),we&&Mo.push(k)}{let k=Vd(wt,{level:Lr.level,time:Vt.t},we);Bo(k.material,ht,Qe,Wt,{leafy:!0}),be.add(k),oo.push(k),k.userData.lod={near:k.geometry.index,far:new ge(new k.geometry.index.array.constructor(0),1),on:"near"},fc.add(k),Mo.push(k);let T=$d(wt,{level:Lr.level},we);T.userData.lod={near:T.geometry.index,far:k.userData.lod.far,on:"near"},be.add(T),oo.push(T),fc.add(T),Mo.push(T)}}(async()=>{qt({type:"stage",stage:"warming"});let l=Promise.resolve(null);ct&&(l=ct.build().catch(A=>(console.error("station failed",A),null)));try{await f()}catch(A){console.error("meadow",A),rr("The meadow could not load.");return}if(aa=await _){fi=aa.doorCorner(o,wt,we,()=>!!window.HOUSE_WALK?.ajar);let[A]=fi.meshes;oa(A.material,"cut"),be.add(A),oo.push(A),(await yn(()=>import("./perches-SDQZJB2U.js"),"where the flowers stand")).flowersFor(Vo,fi.meshes,Ut,Vt.t),qe&&(window.CORNER=fi)}let z=await l;ct&&z&&(Rr.add(ct.picnic),Rr.add(ct.seat)),await ir(),Rr.update(xe),ui.update(xe),fc.update(xe);let b=(sr&&!Be.has("fulldetail")?bp(be):[]).filter(A=>Yl(A,xe.position,.5*Se.domElement.height*Math.abs(xe.projectionMatrix.elements[5]))),k=Ou(Re,be,xe,{hides:hi?.from(xe.position)?(A,R)=>!R.userData.houseWarp&&hi.hides(A):null,boxes:A=>Gt.boxesNow(A)});try{await mo.prepare(be,xe,k.now,Iu(Se,be,ia.light))}catch(A){console.warn("compileAsync",A)}Le.compiled=performance.now();let T=[];if(Fc(be,A=>{!A.isDataTexture&&!A.isVideoTexture&&!A.isCubeTexture&&A.version&&A.image?.width&&A.image?.height&&A.image.complete!==!1&&T.push(A)}),await Fu(Se,T,A=>qt({type:"stage",stage:"warming",frac:.415+.15*A})),Le.uploaded=performance.now(),Le.programs=await Gu(Se,ir),Le.bindings=performance.now(),!Be.has("capture")){let A=p.filter(R=>R.visible&&!R.isSkinnedMesh&&!R.geometry.userData.dynamic&&!Array.isArray(R.material)&&R.geometry.attributes.position?.count>=16e3);if(A.length){let R=D=>qt({type:"stage",stage:"warming",frac:.565+.185*D});await Vi(Re,Se,be,new Jo,A,"island",null,R).catch(D=>console.warn("island staging",D))}}Le.staged=performance.now(),qt({type:"stage",stage:"warming",frac:.75}),document.hidden||await new Promise(A=>requestAnimationFrame(A));let H=performance.now();tf(),Le.warm=[Math.round(performance.now()-H)],qt({type:"stage",stage:"warming",frac:.94});let W=Nu(Se.getContext());if(rt.pending){let A=rt.pending;await rt.prepare(A,ir),rt.pending=null;let R=ld(O=>Bo(O,ht,Qe,Wt));if(await mo.prepare(be,xe,[R]),be.add(R),oo.push(R),Rr.add(R),we&&(R.castShadow=!1,Mo.push(R)),!A.castShadow){let O=ud(rt);O&&(be.add(O),Mo.push(O))}let D=A.userData.lodPending;if(D&&sr){A.userData.lodPending=null;for(let V of["near","far"])D[V]&&(D[V]=rt.line.thin(D[V]));let O=Be.has("fulldetail")?null:D.fine?.map(({error:V,index:U})=>({error:V,index:rt.line.thin(U)}));A.userData.lod={near:D.near,far:D.far,on:"near",...O&&{fine:O}},A.geometry.setIndex(D.near),sr.add(A),O&&dc?.add(A)}}await W,qt({type:"stage",stage:"warming",frac:1}),await ir(),Le.warmed=performance.now(),Nc(be,Se,ca),setTimeout(()=>Nc(be,Se,ca),15e3),Le.ready=performance.now(),setTimeout(()=>qu(Se,k.later,A=>mo.prepareOne(A,be,xe)).then(A=>{Le.allPrograms=[A,performance.now()]},A=>console.warn("later shaders",A)).then(()=>b.length&&Vi(Re,Se,be,new Jo,b,"far off")).then(()=>zd(Se,jo?512:1024)).then(()=>Td(Se,jo?512:1024)).catch(A=>console.warn("the close tiles",A)).then(()=>{Le.tiles=performance.now()}),250),!Be.has("capture")&&!navigator.connection?.saveData&&setTimeout(()=>{let A=document.querySelector("meta[name=rooms]")?.getAttribute("content");A&&!Be.has("src")&&document.head.append(Object.assign(document.createElement("link"),{rel:"modulepreload",href:A,fetchPriority:"low"}))},4e3),ct&&ct.layout&&R1("setCamp",ct.SEAT,ct.layout),Ey(),ct&&z&&yn(()=>import("./host-FCM5WTPH.js"),"the fishing seat").then(({createSeat:A})=>{Rt=A({renderer:Se,camera:xe,scene:be,station:ct,sea:$o,pano:Wo.panoTex,warm:R=>mo.prepare(be,xe,R),lens:(R,D,O)=>{Y1.hold=1-R,xe.near=1.5+(O-1.5)*R,xe.fov=Eo.fov0+(D-Eo.fov0)*R,bc()},onChange:R=>{Vo.setQuiet(R),R?mn.releaseMovement():mn.syncFromCamera()}}),qe&&(window.FISHSEAT=Rt),Rt&&Be.get("fish")==="seat"&&Rt.sit()}).catch(A=>console.warn("the fishing seat did not load",A)),ct&&qe&&(window.STATION=ct);let B=(A,R)=>Math.round(Le[R]-Le[A]);console.info(`load: fetch ${B("t0","fetched")} ms, parse ${B("fetched","parsed")} ms, build ${B("parsed","visited")} ms, finish ${B("visited","ready")} ms (warm-up included)`),window.T_LOAD=Le;let C=document.getElementById("loading");if(C.style.opacity=0,setTimeout(()=>C.remove(),700),qt({type:"ready"}),u3.ready(),bi.ready(),qe&&Be.get("off")){let A=new Set(Be.get("off").split(","));if(A.has("post")&&d3(!1),A.has("mirror")&&(Je.noMirror=!0),A.has("shadow")&&(Se.shadowMap.enabled=!1),A.has("meadow"))for(let{mesh:R}of Gn)R.visible=!1;A.has("tree")&&be.traverse(R=>{R.isMesh&&R.geometry.attributes._tree_id&&(R.visible=!1)}),A.has("water")&&$o&&($o.visible=!1),console.info("off: "+[...A].join(", "))}if(yn(()=>import("./fish-body-2AP3G5ZX.js"),"the fish").then(({fishGeometry:A})=>Vo.leap.setBody(A())).catch(A=>console.warn("the fish did not load; none leaps",A)),v){for(let A of v)Gt.has(A.o)&&(A.corners=A.positions.slice());Le.lightenPending=!0,xv(v,{workerUrl:new URL("./simplify-worker.js?v="+Do,import.meta.url).href,ratio:0,later:di.add,fine:{errors:_v,moving:[rt.mesh,rt.pending]}}).then(A=>{Le.mirrorFar=A;for(let R of v)R.o.userData.lod&&(rc.add(R.o,_v.at(-1)),di.add(()=>Jv.add(R.o))),R.corners&&(Gt.levelsOf(R.o,R.corners),R.corners=null);console.info("mirror levels (desktop): "+A.map(R=>`${R[0]} ${R[1]} -> ${R[2]}`).join("; ")+` in ${A[0]?A[0][3]:0} ms`)},A=>console.warn("mirror levels failed; the mirror keeps every triangle",A)).then(()=>{let A=oc(ai(be,E1,R=>!y(R)||g.some(D=>D.o===R)).filter(R=>R.geometry.attributes.position.array));return T1([...g,...A].map(R=>({...R,attributes:[]})),{errors:dv,workerUrl:new URL("./simplify-worker.js?v="+Do,import.meta.url).href,each:R=>{Gt.has(R.o)&&Gt.levelsOf(R.o,R.positions),R.o.userData.lod.fine&&rc.add(R.o)}})}).then(A=>{Le.lake=A,console.info("the lake's levels (desktop): "+A.map(R=>R.join(" ")).join("; ")+` in ${A.ms} ms`)},A=>console.warn("no levels for the lake; it keeps every triangle",A)).finally(()=>{Le.lightenPending=!1})}let L=()=>{if(!ii)return;let A=ai(be,1500,R=>M(R)||ii.some(D=>D.o===R)).filter(R=>R.geometry.attributes.position.array);T1([...ii,...k1(A)],{workerUrl:new URL("./simplify-worker.js?v="+Do,import.meta.url).href,each:R=>{R.o.userData.lod.fine&&di.add(()=>dc.add(R.o)),Gt.has(R.o)&&Gt.levelsOf(R.o,R.positions)}}).then(R=>{Le.eyeLevels=R,console.info("eye levels (phone): "+R.map(D=>D.join(" ")).join("; ")+` in ${R.ms} ms`)},R=>console.warn("no eye levels; the near ones stay",R))};if(Hn?.length||L(),Hn&&Hn.length){Le.lightenPending=!0;let A=(rt.mesh||rt.pending)&&(rt.mesh||rt.pending).geometry;vv(Hn,x,{workerUrl:new URL("./simplify-worker.js?v="+Do,import.meta.url).href,far:{ratio:.04,error:.4},keep:new Set([A])}).then(R=>{Le.lightened=R;for(let D of Hn)D.userData.lod&&(di.add(()=>sr.add(D)),Gt.levelsOf(D));console.info("lightened (phone): "+R.map(D=>`${D[0]} ${D[1]} -> ${D[2]} near / ${D[3]} far tris`).join("; ")+` in ${R[0]?R[0][4]:0} ms`)},R=>{console.warn("lightening failed; the phone keeps every triangle",R),za(be,new Set([(rt.mesh||rt.pending)&&(rt.mesh||rt.pending).geometry]))}).finally(()=>{Le.lightenPending=!1,Le.lighten=performance.now(),L()})}if(dn.readyAt||(dn.readyAt=performance.now()),we){let A=new eo,R=new ze,D=new ko;rt.seen=()=>{let O=rt.mesh;return!O||O.castShadow||!O.visible?!!O&&O.castShadow:(O.geometry.boundingSphere||O.geometry.computeBoundingSphere(),D.copy(O.geometry.boundingSphere).applyMatrix4(O.matrixWorld),D.radius+=1,R.multiplyMatrices(xe.projectionMatrix,xe.matrixWorldInverse),A.setFromProjectionMatrix(R),A.intersectsSphere(D))}}Be.get("tier")==="phone"&&pn.wholeLadder()})()},e=>{Ki(W1),console.error("island_world.glb failed to parse",e),rr("The island could not load.")});var f3=!0,mo=Hh({renderer:Se,samples:qe&&+Be.get("msaa")||(we&&!j1?4:2),halfKuwahara:!1});Iv=!0;Pu(mo.target);qe&&(window.POST=mo);var u3=_h({renderer:Se,scene:be,extraTextures:ca,build:Do,overlay:Be.has("stats"),tier:()=>({memory:we,touch:document.body.classList.contains("touch"),applied:dn.applied,ladderOn:dn.on}),load:()=>Le,targets:()=>{let e=Se.domElement,t=[{name:"canvas",w:e.width,h:e.height,bpp:8}];if(t.push(...mo.targets()),$o){let n=$o.getRenderTarget();t.push({name:"mirror",w:n.width,h:n.height,bpp:8})}return ia.light&&ia.light.shadow.map&&t.push({name:"shadow",w:ia.light.shadow.mapSize.x,h:ia.light.shadow.mapSize.y,bpp:8}),xi.cache&&t.push({name:"shadow cache",w:xi.cache.width,h:xi.cache.height,bpp:8}),t}});matchMedia("(prefers-reduced-motion: reduce)").matches&&(Vt.on=!1);Kv();function d3(e){f3=e}var{SUN:ia,placeSun:Gy,setLiveLight:m3,updateShadowMapSize:Uy,updateShadowUniforms:Vy}=jh({scene:be,oilSun:ht,plasterLive:Wt,visibleSunOn:K1,shadow:Qe,knobs:Je}),xi=Of({renderer:Se,light:ia.light,knobs:Je,on:Qe.on});qe&&(window.SHADOW_CACHE=xi);{let e=Se.shadowMap,t=e.render,n=no,o=new ke,r=n.uBranch.value.map(()=>new ke);e.render=function(...a){if(!(we&&Je.shadowHold&&Je.shadowEveryFrame!==!0)||!this.autoUpdate&&!this.needsUpdate)return t.apply(this,a);let s=n.uFlutter.value,c=[st.heave.value,st.roll.value,st.pitch.value];o.copy(n.uTrunk.value),n.uTrunk.value.set(0,0),n.uBranch.value.forEach((u,p)=>{r[p].copy(u),u.set(0,0)}),n.uFlutter.value=0,st.heave.value=st.roll.value=st.pitch.value=0;try{return t.apply(this,a)}finally{n.uTrunk.value.copy(o),n.uBranch.value.forEach((u,p)=>u.copy(r[p])),n.uFlutter.value=s,[st.heave.value,st.roll.value,st.pitch.value]=c}}}if(qe){let{installDevPanel:e}=await import("./dev-panel-STLPR57B.js");await e({Vector3:$,MathUtils:No,camera:xe,FLY:Eo,setCamMode:jv,restoreHero:Q1,LOOKAT:Z1,HOME_DROP:Uv,postMat:mo.material,Wind:gi,WIND:Vt,placeSun:Gy,HORIZON:Y1,applyHorizon:bc,COLLIDE:Uo,groundY:wt,windowVariants:A0,TERRAIN_PROFILE:is,setPainterly:d3,setLiveLight:m3,VISIBLE_SUN:Si,BUILD:Do})}var $y=document.getElementById("fps"),H1=0,C1=performance.now(),ra=performance.now(),na=0,li=0,rs=jo;for(let e of["pointerdown","pointermove","touchstart","keydown","wheel"])addEventListener(e,()=>{ra=performance.now()},{passive:!0});var Rv=0,ic=performance.now(),D1=new $;function p3(){if(!et.door||et.state==="ready"||et.pending||Be.has("nohouse"))return;xe.getWorldDirection(D1);let e=!1;for(let t of et.doors){let n=t.x-xe.position.x,o=t.z-xe.position.z,r=Math.hypot(n,o);r>30||Math.abs(xe.position.y-t.y)>3||(et.state==="idle"&&r<20&&et.prefetch(),r<4.5&&n*D1.x+o*D1.z>.35*r&&(e=!0))}et.byDoor=e,e?gn().show(et.state==="failed"?"try again":If.in,()=>{Eo.on||jv("fly"),mn.releaseMovement(),et.pending=!0,gn().show("0%",null),et.state==="failed"&&(et.state="idle"),et.load()}):gn().hide()}var cc=Uu(Se.getContext()),Lv={position:new $,rotation:new Kt,projection:new ze,w:0,h:0,remember(){this.position.copy(xe.position),this.rotation.copy(xe.quaternion),this.projection.copy(xe.projectionMatrix),this.w=Se.domElement.width,this.h=Se.domElement.height},unchanged(){return this.w===Se.domElement.width&&this.h===Se.domElement.height&&this.position.distanceToSquared(xe.position)<1e-8&&1-Math.abs(this.rotation.dot(xe.quaternion))<1e-10&&this.projection.equals(xe.projectionMatrix)}};Se.setAnimationLoop(Vu(e=>{if(!Le.ready)return;let t=window.SCROLL;if(t?.busy&&(ra=performance.now(),t.inside)){li=na=0,ic=ra,t.frame(e);return}let n=cc.ready(),o=performance.now(),r=et.pending&&et.state==="loading";if(r&&(gn().show(Math.min(99,Math.round(100*et.progress))+"%",null),(!n||!pn.resizePending)&&Lv.unchanged()&&(cc.slow||et.view?.covered(xe)))){li=na=0,ic=o;return}(mn.active()||Rt&&Rt.moving)&&(ra=o);let a=!(Rt&&Rt.busy)&&!fr?.busy&&!vc?.day.on&&o-ra>(rs?2e4:2e3),s=Je.dragFps!==!1&&o-ra<400,u=a&&window.HOUSE_WALK?.cat?.inAction()?rs?1e3/30:1e3/60:rs?1e3/20:1e3/30,p=r?1e3/12:a?u:rs&&!s?1e3/30:0;if(qe&&(window.__rest={idle:a,minInterval:p,sinceInput:Math.round(o-ra),touch:rs}),e>0||(e=o),p||(na=0),p){if(e<na-4)return;na=e-na>p?e+p:na+p}let h=performance.now(),i=li?e-li:h-ic;li=e;let m=i/1e3,f=Math.min(m,a?1/15:1/30),d=Math.min(m,.1);dn.on&&dn.readyAt&&h-dn.readyAt>3e3&&!a&&!r&&pn.tierStep(i,h,rs?40:20),dn.readyAt&&u3.frame(i),ic=h,Vt.on&&(Rv+=f,gi.step(f),Ut.step(f),no.step(f),rt.step(f)),Vt.t.value=Rv,Wo.update(d),Vo.update(d),hc?.update(d),n&&h3(),Rt&&Rt.busy?Rt.tick(d):(Eo.on?Yv(d):Zv(d),p3(),ft.tick(d)),fr?.tick(d),vc?.tick(d,ft.place?ft.state:"free"),pc.update(xe.position,h/1e3),h-C1>=500&&($y.textContent=`${Math.round(H1*1e3/(h-C1))} fps \xB7 wind ${gi.U.toFixed(1)} m/s`,H1=0,C1=h),!Eo.on&&!(Rt&&Rt.busy)&&(X1.update(),Xv(null)),Rt&&Rt.near(xe.position),ky(),n&&(H1++,tf(e),t?.busy&&t.after(f),et.state==="loading"||et.state==="idle"&&et.byDoor?(Lv.remember(),cc.submitted()):cc.clear())}));var lc=!0,Bv=-1,Hv=0,$1=0;function h3(){pn.resizeForFrame()&&(xe.aspect=innerWidth/innerHeight,Eo.fov0=$v(xe.aspect),Rt?.busy||(xe.fov=Eo.fov0),bc(),ft.refit())}function tf(e=performance.now()){pn.resizePending&&h3(),window.HOUSE_WALK?.cat?.advance(e),$1++,di.look(xe);let t=.5*Se.domElement.height*Math.abs(xe.projectionMatrix.elements[5]),n=cs.update(Math.hypot(xe.position.x-no.cx,xe.position.z-no.cz),t);if(cs.main(),we){uc.update(xe);let s=sr.update(xe),c=performance.now();(Je.shadowHold&&Je.shadowEveryFrame!==!0?s||xi.stats.away||Math.abs(n-Bv)>.05||c-Hv>4e3:Je.shadowEveryFrame!==!1||($1&1)===1)&&(lc=!0,Bv=n,Hv=c),Se.shadowMap.autoUpdate=!1,Se.shadowMap.needsUpdate=lc,lc=!1}Rr.update(xe)&&(lc=!0),Je.eyeLevel!==!1&&(Jv||dc)?.eye(xe,t,Je.eyePx),ui.update(xe),fc.update(xe),Je.insectSight!==!1?Vo.insects.look(xe):Vo.insects.show();for(let s of pi)s.update(xe);fi?.update(xe,t),lr&&(lr.swell.want=ft.place?.swell&&(ft.state==="seated"||ft.state==="in")?1:0),lr&&lr.updateCamera(xe,Lr.level,Rt?.busy,Rt&&ct.SEAT),Uy(),Vy(),dp(Vt.t.value),xc.value=Je.lodOff?0:1,Je.mirrorKeep!==void 0&&(ef.value=Je.mirrorKeep),Pc(xe,1,xc.value>=.5,Je.lodRangeOff),as?.update(xe,Se);let o=window.HOUSE_WALK,r=(o?o.byClosedWall:et.byDoor)&&Je.doorView!==!1&&et.view,a=Je.roomView!==!1&&o?.windows;try{let s=Je.sightLines===!1?null:I1;r&&r.begin(xe,$o,Gn,pi,s),a&&a.begin(xe,o.doors,Se.shadowMap,oo,$o,Gn,pi,Je.roomInMirror?null:Mo,Je.roomRanges!==!1,s,et.view,Je.storeys!==!1?o.storeys:null),Je.turfCut!==!1&&as?.cut(qv(xe)),f3?mo.render(be,xe,Je):Se.render(be,xe)}finally{wy(),a&&a.end(),r&&r.end()}}window.RENDER_ONCE=tf;qe&&(window.BODIES=Gt);window.STEP=e=>{Eo.on?Yv(e):Zv(e),p3()};window.HOUSE=et;Dv();
