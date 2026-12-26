import{a as DA,b as zA,c as _A,e as LA,f as Ha,g as rl,h as WA,i as UA}from"./chunk-VV5C4MBI.js";import{A as al,B as sl,C as f0,D as qA,E as VA,F as A0,G as KA,H as YA,I as jA,J as il,K as JA,L as XA,M as $A,N as u0,Q as ZA,U as eu,V as tu,W as ou,Y as nu,_ as ru,a as tl,aa as au,b as Br,c as yt,ca as cl,d as MA,da as su,e as jr,ea as iu,fa as cu,ga as lu,h as ve,ha as fu,i as ut,ia as Au,j as Ws,ja as uu,k as QA,la as Na,m as Ir,ma as ll,na as d0,o as Cr,oa as fl,p as No,pa as du,q as Sr,qa as hu,r as ho,ra as h0,sa as mu,ta as m0,u as _a,v as Qr,w as La,x as Fa,y as l0,z as fn}from"./chunk-JQLOQDK5.js";import{a as Mr,b as RA,c as i0,d as kA,e as TA}from"./chunk-RYY2Z4TM.js";import{a as c0,b as ol,c as FA,d as nl,e as HA,f as ln,g as Kn,h as NA,i as PA,j as GA,k as OA}from"./chunk-MQHYO4NG.js";import{$a as gA,A as Y1,Aa as Ke,B as Yr,Ba as et,C as Fo,Ca as ke,Cb as bA,D as Ho,Db as a0,E as Ra,Ea as AA,Eb as BA,F as Mn,Fa as zt,Fb as IA,G as j1,Ga as Zi,H as J1,Ha as e0,I as X1,Ia as lo,Ib as CA,J as $1,Ja as Qn,K as Z1,Kb as s0,L as eA,La as uA,M as tA,Ma as t0,N as oA,Na as Gs,Nb as Zc,O as Yc,Oa as Yt,Ob as SA,P as nA,Pa as dA,Pb as el,Qa as hA,Qb as qe,Ra as za,Sa as mA,Ta as Vn,V as Ns,W as jc,X as Qo,Xa as jo,Y as rA,Z as aA,Za as pA,_ as sA,a as Vr,aa as ka,ab as vA,b as Kr,ba as Jc,c as N1,ca as iA,d as P1,da as Dt,e as G1,ea as Te,eb as xA,fa as Ta,g as nt,gb as Xc,hb as yA,i as O1,ia as xt,ib as wA,ja as br,jb as o0,k as W1,ka as cA,kb as EA,la as $t,m as U1,ma as te,mb as n0,na as lt,nb as Os,o as q1,oa as Zt,ob as $c,p as V1,pa as $i,q as K1,qa as je,r as Ji,rb as r0,sa as Da,t as qn,ta as tt,va as Rt,w as Ao,wa as Ps,xa as be,y as Xi,ya as lA,z as uo,za as fA}from"./chunk-EZHWHZDA.js";import"./chunk-WOT6VMZA.js";var Pa=[7,17];function pu(e,o,n=!0){let t=e.geometry,a=t.attributes._flower_root,r=t.index;if(!a||!r)return null;let i=[],c=[],h=new Map,d=t.attributes.position,m=new te;for(let B=0;B<r.count;B+=3){let w=r.getX(B),x=Math.floor(a.getX(w)/12)*128+Math.floor(a.getZ(w)/12),E=h.get(x);E||(E={box:new lt,indices:[],ordinal:[],far:[],starts:[]},h.set(x,E));let y=o?.get(w);if(y){for(let v=0;v<y.length;v+=3)c.push(B),E.starts.push(B);E.far.push(...y),i.push(...y)}E.ordinal.push(B);for(let v=B;v<B+3;v++){let u=r.getX(v);E.box.expandByPoint(m.fromBufferAttribute(d,u)),E.indices.push(u)}}if(h.size<2)return null;let A=i.length?Uint32Array.from(c):null;A&&t.setIndex(new be(new r.array.constructor(i),1));let s=e.matrixWorld.getMaxScaleOnAxis(),f=[];for(let[B,w]of h){let x=new et;for(let[C,I]of Object.entries(t.attributes))x.setAttribute(C,I);let E=w.indices.length,y=new r.array.constructor(E+w.far.length);y.set(w.indices),y.set(w.far,E),x.setIndex(new be(y,1)),x.setDrawRange(0,E),x.boundingBox=w.box,x.boundingSphere=w.box.getBoundingSphere(new Zt);let v=w.box.clone().applyMatrix4(e.matrixWorld).getSize(m);x.boundingSphere.radius=(v.length()*.5+.52)/s;let u=new ke(x,e.material);u.name=e.name+"_field_"+B,u.position.copy(e.position),u.quaternion.copy(e.quaternion),u.scale.copy(e.scale),u.updateMatrix(),u.matrixAutoUpdate=!1,u.customDepthMaterial=e.customDepthMaterial,u.castShadow=e.castShadow,u.receiveShadow=e.receiveShadow,u.renderOrder=e.renderOrder,u.userData=e.userData,e.parent.add(u);let b=w.box.clone().applyMatrix4(e.matrixWorld);f.push({mesh:u,ordinal:Uint32Array.from(w.ordinal),offset:E,region:b,far:w.starts.length?Uint32Array.from(w.starts):null,small:!1})}t.boundingSphere||t.computeBoundingSphere();let l=t.boundingSphere.clone().applyMatrix4(e.matrixWorld);function p(B,w){let x=0,E=B.length;for(;x<E;){let y=x+E>>>1;B[y]<w?x=y+1:E=y}return x*3}function g(B){let w=n?t.drawRange.count:1/0,x=B.position.distanceTo(l.center)>l.radius+21;e.visible=x,x&&A&&t.setDrawRange(0,p(A,w));for(let E of f){let{mesh:y,ordinal:v,offset:u,region:b,far:C}=E;if(x){E.small=!!C,y.visible=!1;continue}let I=C?b.distanceToPoint(B.position):0;if(n&&C&&I>Pa[0]&&I<Pa[1]){let R=C[Math.min(C.length-1,Math.floor(C.length*(I-Pa[0])/(Pa[1]-Pa[0])))],T=p(v,R),z=p(C,R);E.small=!1,y.geometry.setDrawRange(T,u-T+z),y.visible=!0;continue}E.small=C&&I>(n?Pa[1]-.01:E.small?15:19);let S=p(E.small?C:v,w);y.geometry.setDrawRange(E.small?u:0,S),y.visible=S!==0}}return{meshes:f.map(B=>B.mesh),update:g}}var Us=2*Math.PI,{sin:An,cos:Ga}=Math,Jr=e=>e-Math.floor(e),Oa=e=>Math.min(1,Math.max(0,e));function u3(e){let o=atob(e),n=new Uint8Array(o.length);for(let r=0;r<o.length;r++)n[r]=o.charCodeAt(r);let t=new Float32Array(n.buffer),a=[];for(let r=0;r<t.length;r+=8)a.push({x:t[r],y:t[r+1],z:t[r+2],n:t[r+3],dx:t[r+4],h:t[r+5],dz:t[r+6],yellow:t[r+7]<0?void 0:t[r+7]>0});return a}async function gu(e,o){let n=e.geometry;if(!n.userData.plants)return!1;let t=new Map,a=u3(n.userData.plants),r=new te,i=e.matrixWorld.clone().invert(),c=a.length*86,h=new Float32Array(c*3),d=new Float32Array(c*3),m=new Uint16Array(c*2),A=new Uint16Array(c),s=new Uint8Array(c),f=new Uint8Array(c),l=new Uint8Array(c),p=new Uint32Array(a.length*3*80),g=0,B=0,w=0;function x(y,v,u){p[B++]=y,p[B++]=v,p[B++]=u}for(let y of a){let J=function(we,Ve,Se,Fe,$,pe,Ce,Oe){let ze=g++;return r.set(we,Ve,Se).applyMatrix4(i),h[ze*3]=r.x,h[ze*3+1]=r.y,h[ze*3+2]=r.z,d[ze*3]=v,d[ze*3+1]=u,d[ze*3+2]=b,m[2*ze]=Math.round(65535*Oa(pe)),m[2*ze+1]=Math.round(65535*Oa(Ce)),A[ze]=Math.round(65535*Oa(Fe)),s[ze]=$,l[ze]=N,f[ze]=Math.round(255*Oa(Oe/1.5)),ze},Y=function(we,Ve,Se,Fe,$){let pe=J(we,Ve,Se,Fe,0,0,$,.74);J(we,Ve,Se,Fe,0,1,$,1.08),P>=0&&(x(P,P+1,pe),x(pe,P+1,pe+1)),($===0||$===.61||$===.95||$===1)&&G.push(pe),P=pe},fe=function(we,Ve,Se,Fe,$,pe,Ce,Oe){let ze=Ga(we),ht=An(we),rt=Ve*ze-Se*ht,St=Ve*ht+Se*ze,mt=rt*ie+Fe*re;return J(oe+W*(T*mt-z*St),L+W*(Fe*ie-rt*re),F+W*(z*mt+T*St),1,$,pe,Ce,Oe)};w&&!(w%32)&&await o(),w++;let{x:v,y:u,z:b}=y,C=Jr(An(21.92*v+43.17*b)*31415.926),I=Jr(C*23.47),S=Jr(C*137.16),R=Jr(C*317.13)*Us,T=Ga(R),z=An(R),k=An(1.13*v+.62*b)*An(.84*b-.45*v),Q=C<.1+.15*Math.max(0,k)?3:C>.96+.1*Math.min(0,k)?4:y.yellow??I>.5?2:1,D=Q===4,M=Q===2,_=Q===3,H=y.n&&y.h/y.n>.13&&y.h/y.n<.65,q=(H?y.h/y.n:.32+.1*I)*(.96+.28*(S-.42)+.068*k+(D?.19:M?-.04:_?-.08:0)),W=(.046+.018*I)*Oa(q*3.8+.14)*(D?.66:_?.77:M?.87:1),N=Math.round(255*Oa(q*2.45)),O=H?Math.min(.76,.57*q/Math.max(.001,Math.hypot(y.dx,y.dz)/y.n)):0,X=H?y.dx*O/y.n:.07*T,ee=H?y.dz*O/y.n:.07*z,ne=(D?.07:.022)+.012*I,oe=v+X+T*ne,L=u+q,F=b+ee+z*ne,j=g,K=[],G=[];t.set(j,K);let P=-1;for(let we of[0,.32,.61,.82]){let Ve=we*we,Se=we*(1.16-.16*we),Fe=D?.028*Ve:ne*Ve,$=v+X*Se+T*Fe,pe=u+we*q,Ce=b+ee*Se+z*Fe;if(Y($,pe,Ce,Ve,we),we===0||we>.7)continue;let Oe=R+(we<.5?2.56:-.42)+S*.8,ze=Ga(Oe),ht=An(Oe),rt=(we<.5?.096:.072)*(.71+.49*I),St=(de,Ze,V,Z)=>J($+(ze*de-ht*Ze)*rt,pe+V*rt,Ce+(ht*de+ze*Ze)*rt,Ve,6,.5+Ze*1.98,de,Z),mt=St(0,0,0,.67),it=St(.51,-.24,.37,.87),Mt=St(.52,0,.31,1.18),Gt=St(.55,.22,.4,.74),io=St(1,0,.73+S*.19,1.21);K.push(mt,it,io,mt,io,Gt),x(mt,it,Mt),x(mt,Mt,Gt),x(it,io,Mt),x(Mt,io,Gt)}D&&(Y(oe-.073*T,L+.002,F-.073*z,.86,.91),Y(oe-.046*T,L+.026,F-.046*z,.96,.95),Y(oe-.022*T,L+.014,F-.022*z,.995,.98)),Y(oe,L,F,1,1);for(let we=1;we<G.length;we++){let Ve=G[we-1],Se=G[we];K.push(Ve,Ve+1,Se,Se,Ve+1,Se+1)}let ae=D?1.85+.28*I:.108+.5*Jr(C*52.1),ie=Ga(ae),re=An(ae),Ae=fe(0,0,0,-.145,7,.5,0,.68),Be=g;for(let we=0;we<5;we++)fe(we*Us/5,.306,0,.066,7,we/4,1,.89+.19*An(we*3+R));for(let we=0;we<5;we++)x(Ae,Be+we,Be+(we+1)%5);let ye=D||M||_?5:8,xe=D?1.25:M?.71:_?.28:.31+.12*S,Ie=fe(0,0,0,0,Q,.5,0,.73),Ee=[];for(let we=0;we<ye;we++){let Ve=C*Us+Us*we/ye,Se=.91+.167*Jr(C*27+9.13*we),Fe=(_?.335:D?.548:M?.5:.271)*Se,$=xe*(.77+.47*Jr(we*4.31+17*C)),pe=.99+.161*Ga(Ve+R-.45)+.103*An(we*71.3+C),Ce=(it,Mt,Gt,io)=>fe(Ve,it*Se,Mt*Fe,Gt,Q,.5+.5*Mt,it,io*pe),Oe=Ce(.43,-.89,.39*$,.85),ze=Ce(.45,.91,.42*$,.98),ht=Ce(.748,-1,.8*$+.09,1.12),rt=Ce(.787,.98,.82*$+.073,.96),St=Ce(.96,-.491,$+.032,1.18),mt=Ce(1,.4,.906*$,1.02);if(Ee.push(ht,mt),M||D){let it=Ce(.591,0,.34*$,.81);x(Ie,Oe,it),x(Ie,it,ze),x(Oe,ht,it),x(ht,St,it),x(it,St,mt),x(it,mt,rt),x(it,rt,ze)}else x(Ie,Oe,ze),x(Oe,ht,St),x(Oe,St,ze),x(ze,St,mt),x(ze,mt,rt)}for(let we=0;we<Ee.length;we++)K.push(Ie,Ee[we],Ee[(we+1)%Ee.length]);let ce=fe(0,0,0,0,5,.5,.5,.48),le=fe(0,0,0,D?.53:M?.302:.244,5,.5,.5,1.19),ge=g,Qe=D?5:M?6:8,Le=D?.107:M?.163:.193+.022*I,Ge=D?.344:M?.192:.122;for(let we=0;we<Qe;we++){let Ve=Us*we/Qe;fe(Ve,Le,0,Ge+.025*(we%2),5,.5+.5*Ga(Ve),.5+.5*An(Ve),.89+.137*An(Ve))}for(let we=0;we<Qe;we++){let Ve=ge+we,Se=ge+(we+1)%Qe;x(le,Ve,Se),x(ce,Se,Ve)}}if(g>c||B>p.length)throw Error("Flower field exceeded its bounds");let E=(y,v,u,b=!1)=>n.setAttribute(y,new be(v.subarray(0,g*u),u,b));return E("position",h,3),E("_flower_root",d,3),E("uv",m,2,!0),E("_flower_flex",A,1,!0),E("flowerForm",s,1),E("flowerWind",l,1,!0),E("flowerTone",f,1,!0),n.deleteAttribute("normal"),n.setIndex(new be(g<=65535?Uint16Array.from(p.subarray(0,B)):p.subarray(0,B),1)),n.computeBoundingBox(),n.computeBoundingSphere(),t}var vu=`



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
`;var d3=.35,h3=.7,qs={top:7.75,fall:.812,ridge:-3.52};function m3(e=0){let o=d3+e,[n,t]=yt.x,[a,r]=yt.z,i=Math.SQRT1_2,c=Math.hypot(1,qs.fall),h=[[1,0,0,t-o],[-1,0,0,-n-o],[0,0,1,r-o],[0,0,-1,-a-o],[0,-1,0,-.05]];for(let d of[1,-1])for(let m of[1,-1]){let A=d>0?t-o:n+o,s=m>0?r-o:a+o;h.push([d*i,0,m*i,i*(d*A+m*s-h3)])}for(let d of[1,-1])h.push([0,1/c,d*qs.fall/c,(qs.top-1.3*e+d*qs.fall*qs.ridge)/c]);return h}var p3=.55;function Vs(e,o=0){let n=o?null:Vs(e,p3),t=new Ta().setFromMatrix4(e),a=new te().setFromMatrixPosition(e),r=new te,i=m3(o).map(([w,x,E,y])=>(r.set(w,x,E).applyMatrix3(t),[r.x,r.y,r.z,y+r.dot(a)])),c=i.length,h=new Float64Array(c),d=Float64Array.from(i.flat()),m=e.clone().invert(),A=0,s=0,f=0;function l(w){if(r.copy(w).applyMatrix4(m),r.x>yt.x[0]-.1&&r.x<yt.x[1]+.1&&r.z>yt.z[0]-.1&&r.z<yt.z[1]+.1)return!1;n?.from(w),A=w.x,s=w.y,f=w.z;for(let x=0;x<c;x++)h[x]=i[x][0]*A+i[x][1]*s+i[x][2]*f-i[x][3];return!0}function p(w,x,E){let y=0,v=1;for(let u=0,b=0;u<c;u++,b+=4){let C=h[u],I=d[b]*w+d[b+1]*x+d[b+2]*E-d[b+3];if(C>0){if(I>=0)return!1;let S=C/(C-I);S>y&&(y=S)}else if(I>0){let S=C/(C-I);S<v&&(v=S)}if(y>=v)return!1}return!0}function g({min:w,max:x}){if(!p((w.x+x.x)/2,(w.y+x.y)/2,(w.z+x.z)/2))return!1;for(let E=0;E<8;E++)if(!p(E&1?x.x:w.x,E&2?x.y:w.y,E&4?x.z:w.z))return!1;return!0}function B({min:w,max:x}){for(let E=0,y=0;E<c;E++,y+=4)if(h[E]>0&&d[y]*(d[y]>0?w.x:x.x)+d[y+1]*(d[y+1]>0?w.y:x.y)+d[y+2]*(d[y+2]>0?w.z:x.z)-d[y+3]>=0)return!0;return!1}return{from:l,hides:g,apart:B,through:p,solid:!0,self:n}}var{cos:p0,sin:Wa,abs:xu,PI:g3}=Math,Yn=-1.921;function yu(e,o,n){function c(m,A,s,f,l,p,g=.004){let B=ve(...m),w=ve(...A).sub(B),x=w.length();w.normalize();let E=(xu(w.y)>.92?ve(0,0,1):ve(0,1,0)).cross(w).normalize(),y=w.clone().cross(E),v=s/2,u=f/2,b=g,C=[[-v,-u+b],[-v+b,-u],[v-b,-u],[v,-u+b],[v,u-b],[v-b,u],[-v+b,u],[-v,u-b]],I=Wa(8*p)*.246,S=p0(7*p)*.726,R=(z,k)=>{let[Q,D]=C[k%8],M=B.clone().addScaledVector(w,x*z).addScaledVector(E,Q).addScaledVector(y,D),_=M.z<.798?.63:1,H=.53+.29*(1+D/u)+.18*xu(Q)/v+.06*p0(p);return o(M,l,_*H,x*(z-.5)+I,S+.73*D+.64*Q,-42,p)},T=e.mark().vertex;for(let z=0;z<8;z++)R(0,z),R(1,z);for(let z=0;z<8;z++){let k=T+z*2,Q=T+(z+1)%8*2;e.face(k,Q,k+1,Q+1,!1),z>0&&z<7&&(e.face(T,Q,k,void 0,!1),e.face(T+1,k+1,Q+1,void 0,!1))}for(let z=0;z<16;z+=4){let k=T+z,Q=T+(z+4)%16;e.farFace(k,Q,k+1,Q+1)}e.farFace(T,T+12,T+4,T+8),e.farFace(T+1,T+5,T+13,T+9)}function h(m,A,s,f){e.grid(3,8,(l,p)=>{let g=ut*l,B=f*(1-.93*p*p*p),w=ve(m+B*p0(g),A+B*Wa(g),s+f*(1.71*p-1.56*p*p)-.001);o(w,p===1?5650464:p>0?13215074:5390387,.95+.31*Wa(g))},!1)}let d=Yn;for(let m of[-1,1]){let A=d+m*.322;c([A,.239,.746],[A,.436,.746],.049,.093,6571570,2),c([A,.386,.738],[A,.386,1.062],.062,.034,7557691,5),c([A,.267,.77],[A,.379,.997],.041,.036,7557691,6),h(A,.252,.793,.007)}c([d-.482,.413,.888],[d+.482,.413,.888],.328,.028,7557691,4),c([d-.478,.504,.769],[d+.478,.504,.769],.031,.153,6571570,1);for(let m of[-1,1]){let A=d+m*.474;c([A,.497,.747],[A,.497,1.023],.036,.177,8476727,m+4),c([A,.59,.74],[A,.59,1.028],.058,.03,9727815,m+7)}c([d-.492,.459,1.038],[d+.492,.459,1.038],.038,.084,8476727,3),c([d-.492,.544,1.038],[d+.492,.544,1.038],.038,.084,8476727,6),c([d-.5,.421,1.042],[d+.5,.421,1.042],.049,.021,6767919,8),c([d-.512,.59,1.043],[d+.512,.59,1.043],.058,.03,9727815,7);for(let m of[-1,1])for(let A of[.461,.536])h(d+m*.466,A,1.057,.006);e.grid(5,21,(m,A)=>{let s=.562+.008*Wa(g3*A)+.004*Wa(27*m+4*A)+.003*p0(28*A+m),f=ve(d+(m-.5)*.932,s,1.026-.247*A);o(f,n(4732704,6309936,A),.64+.18*Wa(13*m+6*A),2*m-1,A,-85,0)},[3,2])}var{cos:ot,sin:Ne,abs:g0,PI:wo}=Math,v3=[[11827510,16772045,16181980],[10957891,15956095,16762027],[8790839,14762551,16747628],[10170688,16751501,16766393]],Al=[{x:-.312,z:.924,seed:2,buds:[[-.465,.805,.94,-.587,.601,.456,.028,3]],heads:[[-.42,.753,1.036,-.568,.486,.829,.052,1,6,.41],[-.32,.856,.95,-.442,.668,.721,.049,2,7,.26],[-.247,.739,1.073,.13,.327,.95,.061,3,6,.22]],shoots:[[-.122,.686,.002],[-.061,.751,-.042],[-.095,.664,.122],[.075,.717,.055]]},{x:-.028,z:.877,seed:6,buds:[[.024,.78,1.037,.319,.77,.55,.024,0]],heads:[[-.206,.873,.916,-.88,.476,.577,.044,0,7,.26],[-.099,.931,.905,-.216,.656,.84,.059,0,8,.41],[.027,.822,.966,.57,.714,.68,.044,0,6,.47],[-.102,.803,1.046,.098,.391,.95,.056,0,7,.16]],shoots:[[-.101,.787,.055],[.072,.721,-.007],[.095,.661,.069],[-.06,.684,.149],[.038,.652,.136]]},{x:.281,z:.941,seed:9,buds:[[.104,.721,.996,-.409,.744,.47,.034,1],[.427,.752,.924,.561,.843,.219,.027,2]],heads:[[.246,.855,.943,.493,.472,.762,.051,3,6,.4],[.173,.778,1.111,.12,.323,.957,.062,2,7,.24],[.4,.753,1.054,.61,.459,.703,.054,1,6,.49]],shoots:[[-.107,.741,.03],[.067,.752,-.023],[.117,.701,-.015],[.036,.657,.049],[.142,.648,.078]]}],x3=[{x:-.314,z:.92,seed:5.28,buds:[[-.426,.734,1.057,-.676,.51,.726,.033,1]],heads:[[-.363,.828,.94,-.626,.673,.596,.058,0,7,.276],[-.249,.768,1.05,-.298,.474,.886,.049,0,7,.397]],shoots:[[-.091,.717,.044],[-.014,.728,-.04],[-.124,.652,.082],[.069,.658,.113]]},{x:-.032,z:.945,seed:4,buds:[[-.199,.835,.964,-.258,.864,.498,.026,3]],heads:[[-.133,.724,1.097,-.474,.36,.828,.047,1,6,.315],[-.067,.872,.935,-.214,.44,.84,.061,1,7,.376],[.064,.821,1.035,.089,.372,.96,.054,2,8,.23],[.18,.734,1.106,.667,.327,.92,.048,3,6,.42]],shoots:[[-.12,.691,.035],[-.031,.748,-.013],[.072,.752,-.032],[.116,.711,.092],[.033,.676,.095]]},{x:.285,z:.892,seed:8.19,buds:[[.434,.803,.954,.863,.569,.48,.032,0],[.178,.817,.976,-.298,.751,.621,.029,2]],heads:[[.247,.919,.887,-.146,.831,.704,.048,0,7,.29],[.293,.799,1.056,.238,.463,.94,.061,0,8,.31],[.405,.857,.942,.729,.541,.736,.05,0,7,.33]],shoots:[[-.077,.713,.09],[.04,.787,-.006],[.117,.717,.027],[.036,.699,.134],[.152,.634,.052]]}];function Ua(e,o,n,t){return a=>{let r=1-a;return e.clone().multiplyScalar(r*r*r).addScaledVector(o,3*r*r*a).addScaledVector(n,3*r*a*a).addScaledVector(t,a*a*a)}}function wu(e,o=[]){let n=[],t=new tt,a=new tt,r=[{vertex:0,near:0,far:0}],i=(x,E,y)=>t.set(x).lerp(a.set(E),y),c=ve(0,0,0),h=0,d=0;function m(x,E,y=1,v=0,u=0,b=0,C=0){let I=e.point(c.set(x.x+h,x.y-d,x.z),E,y);return n.push(Math.round(127*v),Math.round(127*u),b,Math.round(125*Ne(C*19.3))),I}function A(x,E,y,v,u){let b,C,I;e.grid(v,4,(S,R,T)=>{if(!T){b=x(R);let D=x(R+.001).sub(x(R-.001)).normalize();C=D.clone().cross(ve(1,0,.47)).normalize(),I=D.cross(C)}let z=ut*S,k=E+(y-E)*R,Q=b.clone().addScaledVector(C,k*ot(z)).addScaledVector(I,k*Ne(z));m(Q,i(4608817,9349972,R),.86+.26*ot(z+.5),2*S-1,R,0,u)},[1,v>7?4:3])}function s(x,E,y,v,u,b,C=!1){let I=ot(E),S=Ne(E),R=.59*Ne(b*7),T=Ne(b*3.4)>.26,z=C?T?5276754:9675598:T?7379288:10990417,k=C?4:y>.105?7:5,Q=C?2:4;e.grid(k,Q,(D,M)=>{let _=2*D-1,H=g0(_),U=Ne(wo*(.005+.99*M)),q=.96+.046*Ne(M*27+b)+.043*Ne(M*35+_),W=C?1+.13*Ne(11*M+b)+.086*ot(7*M):1,N=v*W*U**(C?.62:.86)*(.54+.97*M)*_*q,O=M*y,X=.218*y*Ne(b*4)*M*M,ee=R+.53*Ne(b*6+.7)*M+.128*Ne(7*M+b),ne=N*ot(ee)+X,oe=u*M+y*(.26*Ne(M*wo*.97)-.095*M*M)+N*Ne(ee)+v*U*(.163*H+.132*Ne(M*8+b)*_),L=x.clone().add(ve(I*O-S*ne,oe,S*O+I*ne));L.z=Math.max(.818,L.z);let F=T?1129520:1327920,J=(.192+.73*M)*(.93+.15*Ne(b)),j=.61+.28*M+.23*ot(E),K=(C?.98:1.06)*j*(1-.22*_+.14*H+.09*Ne(M*7+b))*(.58+.51*Math.min(1,Math.max(0,(L.y-.54)*6.9)));m(L,i(F,z,J),K,_,M,42,b)},[Q,Math.ceil(k/2)])}function f(x,E,y){let[v,u,b,C,I,S,R,T,z,k]=x,Q=k>1,D=ve(Yn+v,u,b),M=ve(C,I,S).normalize(),_=ve(0,1,0).cross(M).normalize(),H=M.clone().cross(_),U=L=>_.clone().multiplyScalar(ot(L)).addScaledVector(H,Ne(L)),q=(L,F,J)=>D.clone().addScaledVector(M,R*F).addScaledVector(U(L),R*J),W=y*3.81,N=E.clone().lerp(D,.43).add(ve(.03*Ne(y),.024,-.019*ot(y*4))),O=Ua(E,N,q(0,-1.06,0),D);A(O,.0039,.0027,8,y);let X=Math.atan2(b-E.z,Yn+v-E.x);for(let L=0;L<(Q?1:3);L++){let F=.229+L*.176+.026*Ne(y),J=.096+.021*ot(y*7+L)-.017*L,j=X+(L%2?1:-1)*(1.14+.45*ot(y+L));s(O(F),j,J,J*(.298-.022*L),.034-.005*L+.022*ot(y*6+L),y+2.16*L)}for(let L=0;L<5;L++){let F=W+L*ut/5,J=U(F-wo/2);e.grid(4,2,(j,K)=>{let G=2*j-1,P=-.195+.255*K+(Q?.56*K*K:-.082*K*K),Y=.036+(Q?.388:.516)*Ne(K*1.78),ae=q(F,P,Y).addScaledVector(J,R*.15*G*(.04+Ne(K*wo)));m(ae,i(3167288,9083457,K),j===.5?1.14:.81,G,K,0,F)},!1)}let[ee,ne,oe]=v3[T];for(let L=0;L<z;L++){let F=W+2.49*L,J=W+L*ut/z+.078*ot(F*6),j=U(J-wo/2),K=U(J),G=.973+.064*ot(F*3),P=(Q?.317:Ne(wo/z)*.99)*(.94+.14*Ne(F*7)),Y=k+.11*Ne(F*4)+.103*(L%2),ae=.129*ot(F*5);e.grid(Q?4:8,Q?4:8,(ie,re)=>{let fe=2*ie-1,Ae=g0(fe),Be=fe*fe,ye=P*(.049+Ne(wo*(.009+.958*re))**.59)*(.61+.798*re),xe=re*re*re,Ie=.045*(1-Ae)**3,Ee=.021*ot(fe*6+F)+.011*Ne(fe*14+F*4)-Ie,ce=.038+G*re+xe*(Ee-.044*Be),le=.012+re*(.14+Y*re)+xe*(ae+.063*Ne(fe*6+F)-.19)+Be*ye*(.33+.14*ot(F))+.119*ye*fe*(Ne(F*8)+.61)+.011*re*Ne(9*fe+F*3);Q&&(ce=.032+.38*Ne(2.55*re),le=.012+re*1.04-.079*xe*Be);let ge=D.clone().addScaledVector(K,R*ce).addScaledVector(j,R*ye*fe).addScaledVector(M,R*le),Qe=re<.5?i(ee,ne,Math.min(1,2.3*re)):i(ne,oe,2*re-1),Le=(.86+.052*re+.081*ot(J))*(.96+.129*fe+.087*ot(2*wo*fe+F)*re-.172*Ae**4);m(ge,Qe,Le,fe,re,85,F)},Q?[2,2]:[4,3])}if(Q){e.grid(3,8,(L,F)=>{let J=q(L*ut,.788+.279*F,.245*ot(wo*.5*F));m(J,i(ee,ne,F),.69+.26*F)},[2,3]);return}e.grid(4,12,(L,F)=>{let J=L*ut,j=q(J,.026+.172*Ne(wo*.5*F),.186*ot(wo*.5*F));m(j,i(9782044,T===0?16761134:16230950,F),.76+.42*F+.12*Ne(J),2*L-1,F,127,W)},[3,2]);for(let L=0;L<15;L++){let F=W+L*ut/15+.066*Ne(L*7),J=.029+.008*ot(F*8),j=q(F,.145+.044*Ne(F*7),.234+.035*ot(F*7+W)),K=q(F,.032,.14),G=U(F-wo/2),P=j.clone().addScaledVector(M,R*.034),Y=j.clone().addScaledVector(M,-R*.034),ae=m(K.clone().addScaledVector(G,-R*.013),11883814),ie=m(K.clone().addScaledVector(G,R*.013),11883814),re=m(j.clone().addScaledVector(G,-R*.013),16766055),fe=m(j.clone().addScaledVector(G,R*.013),16766055);e.face(ae,ie,re,fe,!1);let Ae=m(P,16772225,1.34),Be=m(Y,12938258),ye=L%3===1?16759848:16765510;for(let xe=0;xe<4;xe++)m(j.clone().addScaledVector(U(F+xe*wo/2),J*R),ye,.98+.14*Ne(F+xe));for(let xe=0;xe<4;xe++){let Ie=Be+1+xe,Ee=Be+1+(xe+1)%4;e.face(Ie,Ee,Ae,void 0,!1),e.face(Ee,Ie,Be,void 0,!1)}}}function l(x,E,y){let[v,u,b]=E,C=Math.atan2(b,v),I=ve(x.x+v,u,x.z+b),S=Ua(x,x.clone().add(ve(.065*v,.104,.017)),I.clone().add(ve(-.36*v,.027,-.26*b)),I);A(S,.004,.0021,5,y);for(let R=0;R<6;R++){let T=R*2.4+y,z=R>>1,k=.387+.227*z+.037*(R%2),Q=.113+.023*ot(T)-.009*z,D=.052-.011*z+.038*Ne(4*T),M=C+(R%2?1:-1)*(.765+.481*ot(T)+.26*z)+.298*Ne(y);s(S(k),M,Q,Q*(.287+.059*ot(3*T)),D,T)}s(I,C+.132*Ne(y),.097+.028*Ne(y*8),.03,.016+.027*ot(y),y)}function p(x){for(let{x:y,z:v,seed:u,shoots:b,heads:C,buds:I}of x){r.push(e.mark());let S=ve(Yn+y,.541,v),R=Ua(S,ve(S.x,.584,v+.011),ve(S.x-.025*Ne(u),.617,v),ve(S.x+.025*ot(u),.655,v+.026));A(R,.0061,.0042,5,u);for(let T=0;T<b.length;T++){let z=u+T*.896,k=S.clone().add(ve(.043*ot(z*3),0,.048*Ne(z)));l(k,b[T],z)}for(let T=0;T<I.length;T++)f([...I[T],5,1.18],R(.46+T*.16),u+2.35+T);for(let T=0;T<C.length;T++)f(C[T],R(.52+.148*T),u+.91*T)}for(let y=0;y<8;y++){let v=y*2.48+(x===Al?.9:1.8),u=ve(Yn-.397+.112*y,.548,.969+.019*Ne(v)),b=u.clone().add(ve(.026*ot(v),.097+.025*Ne(v*23),.051)),C=Ua(u,u.clone().add(ve(0,.059,.01)),b.clone().add(ve(.021,0,-.03)),b);A(C,.0029,.0023,4,v);for(let I=0;I<5;I++){let S=v+I*2.379;s(C(.641+.089*I),1.57+2.49*ot(S),.096+.022*Ne(S),.032,.017+.013*ot(S*3),S,!0)}}r.push(e.mark());let E=x===Al?[[-.351,.361,-.116,2.16],[-.274,.468,-.063,3.7],[-.444,.516,-.115,12.8],[-.104,.561,-.023,6.23],[.143,.551,-.069,8.4],[.322,.456,.08,4.3],[.419,.534,.13,4.85]]:[[-.384,.517,-.147,7.16],[-.315,.47,-.038,2.97],[-.096,.529,.093,16.8],[.24,.398,-.055,3.23],[.287,.34,.09,1.8],[.34,.481,.04,7.3],[.421,.414,.131,8.45]];for(let[y,v,u,b]of E){let C=ve(Yn+y,.548,.951),I=ve(C.x+.332*u,.623,1.094),S=Ua(C,C.clone().add(ve(.014,.151,.061)),I.clone().add(ve(-.005,.046,0)),I),R=ve(C.x+u,v,1.104+.021*ot(b)),T=Ua(I,I.clone().add(ve(.017,.48*(v-.623),.021)),R.clone().add(ve(.035*Ne(b),.031,.013)),R);A(S,.003,.0026,6,b),A(T,.0026,.0013,6,b);for(let k=0;k<3;k++){let Q=b+2.4*k;s(S(.31+.189*k),1.57+Ne(Q),.094+.019*Ne(Q),.033,.006+.026*ot(Q),Q)}let z=Math.ceil((.66-v)*29);for(let k=0;k<=z;k++){let Q=k/z,D=T(Q),M=b+3.71*k,_=(.054+.014*ot(M))*(1-.32*Q),H=k===z?.21*Ne(M):(k%2?1:-1)*(.794+.35*Ne(M)),U=-.143+.63*ot(M*3);e.grid(5,4,(q,W)=>{let N=2*q-1,O=N*.413*_*Ne(wo*(.005+.99*W))**.66*(1.36-.767*W),X=_*W-.29*g0(O),ee=ve(D.x+Ne(H)*X+ot(H)*O,D.y-ot(H)*X+Ne(H)*O,D.z+.28*_*Ne(wo*W)+.24*g0(O)+U*O+.25*X),oe=k>=z-2?10795347:ot(M)>.49?7442767:6133577;m(ee,i(1654311,oe,.36+.63*W),.834-.197*N+.127*Ne(M*7),N,W,42,M)},[4,3])}}yu(e,m,i)}p(Al),h=5.838-Yn,d=.043,p(x3);let g=e.finish("Kitchen wildflowers"),B=g.geometry,w=new Int8Array(4*B.attributes.position.count);w.set(n,r[1].vertex*4);for(let x=0;x<o.length;x+=5)w.set([Math.round(127*o[x+1]),Math.round(127*Math.min(1,o[x+2])),o[x+3],Math.round(125*Ne(o[x+4]*19.3))],o[x]*4);return B.setAttribute("floret",new lA(w,4,!0)),y3(g,r,e.mark()),g}function y3(e,o,n){let t=e.geometry,a=t.attributes.position,r=ve(0,0,0),i=new je,c=new lo;for(let y=0;y<o.length;y++){let v=o[y],u=(o[y+1]??n).vertex;v.box=new lt;for(let b=v.vertex;b<u;b++)v.box.expandByPoint(r.fromBufferAttribute(a,b));v.box.expandByScalar(.195),v.wide=v.box.clone().expandByScalar(.15)}let h=null;e.onBeforeShadow=()=>{let y=e.userData.lod;y.near===t.index&&!t.drawRange.start&&t.drawRange.count===1/0&&(h=t.index,t.setIndex(y.far))},e.onAfterShadow=()=>{h&&t.setIndex(h),h=null};let{near:d,far:m}=e.userData.lod,A=o[1].near-o[1].far,s=new be(new d.array.constructor(m.count+A),1);s.array.set(d.array.subarray(0,o[1].near)),s.array.set(m.array.subarray(o[1].far),o[1].near);for(let y of[...o,n])y.mixed=y.far?y.far+A:0;let f=ve(Yn,.705,.924),l=ve(5.838,.662,.924),p=ve(0,0,0),g=!1,B=!1,w=null,x=ve(4.666,1.216,-8.097),E=(y,v)=>r.copy(y).applyMatrix4(e.matrixWorld).distanceToSquared(p)>v*v;e.onBeforeRender=(y,v,u)=>{if(t.drawRange.start||t.drawRange.count!==1/0||u.isArrayCamera||t.index!==d&&t.index!==m)return;let b=t.index===d?"near":"far";p.setFromMatrixPosition(u.matrixWorld),b==="near"&&E(f,6)&&E(l,6)&&(b=E(x,6)?"far":"mixed",t.setIndex(b==="far"?m:s),B=!0),i.multiplyMatrices(u.projectionMatrix,u.matrixWorldInverse).multiply(e.matrixWorld),c.setFromProjectionMatrix(i);let C=0,I=o.length;w||=Vs(new je);let S=!e.userData.seenThrough?.()&&w.from(r.copy(p).applyMatrix4(i.copy(e.matrixWorld).invert())),R=z=>!c.intersectsBox(z.box)||S&&w.self.hides(z.wide);for(;C<I&&R(o[C]);)C++;for(;I>C+1&&R(o[I-1]);)I--;if(!C&&I===o.length)return;let T=(o[C]??n)[b];t.setDrawRange(T,(o[I]??n)[b]-T),g=!0},e.onAfterRender=()=>{B&&t.setIndex(d),B=!1,g&&t.setDrawRange(0,1/0),g=!1}}function Eu(e){e.uniforms.uGardenBrush=No(),e.uniforms.uTimber=Ir(),e.vertexShader=`attribute vec4 floret; varying vec4 vFloret;
`+e.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vFloret=floret;`),e.fragmentShader=Sr+Cr+`varying vec4 vFloret;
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
    }`)}var{sin:Ye,cos:Ht,abs:w3,PI:Xr}=Math,Ks={x:1.466,y:2.511,z:-8.026,pitch:.36},E3=[.12,.42,.68,.88,.99,1,.86,.4],b3=[.1,.42,.74,.93,.97,.78,.46,.02];function Bu(e,o,n,t,a,r,i,c,h,d=!1){let m=d?E3:b3,A=m.length-1;e.grid(A,4,(s,f,l,p)=>{let g=2*s-1,B=Math.abs(g),w=d?0:.05*Ye(f*23+h)+.04*Ye(f*37+g*2),x=m[p]*(1+w*B),E=f*f*f,y=d?f+E*(.05*B-.075*(1-B)**2+.02*Ye(g*7+h)):f-.03*B*f,v=d?(.52*g*g*x+f*f)*.64+E*(.1*Ye(g*4+h)-.16*B*B)+.06*Ye(h*3)*g:(.3*B*x+f*f)*.64+.1*B*Ye(f*15+h+g*2)*x,u=n.clone().addScaledVector(t,y).addScaledVector(a,g*x).addScaledVector(r,v);o(e.point(u,v0(i,c,f),(d?.98+.05*g:1.04-.09*g-.05*B)*(.78+.3*f)),g,f,d?85:42,h)},[4,d?5:4])}var B3=new tt,I3=new tt,v0=(e,o,n)=>B3.set(e).lerp(I3.set(o),Math.min(1,n*1.55)),bu=[[0,.05],[-.1,.4],[.16,.6],[.3,.46],[.4,.57],[.56,.4],[.8,.2],[1,.01]];function C3(e,o,n,t,a,r,i,c,h,d){e.grid(bu.length-1,2,(m,A,s,f)=>{let[l,p]=bu[f],g=2*m-1,B=s===1?Math.max(0,l):l,w=.2*Ye(Xr*Math.max(0,l))-.17*l*l,x=n.clone().addScaledVector(a,i*B).addScaledVector(t,i*p*g).addScaledVector(r,i*(w-.24*p*Math.abs(g)));o(e.point(x,v0(c,h,.18+.62*p*Math.abs(g)+.3*Math.max(0,l)),(s===1?1.26:.88+.14*g)*(.86+.12*Ht(d*5))),g,Math.max(0,l),42,d)},[2,3])}function S3(e,o,n,t,a,r,i,c=5){let h=t.clone().normalize(),d=ve(0,1,0).cross(h).normalize(),m=h.clone().cross(d);for(let s=0;s<c;s++){let f=ut*s/c+i,l=a*(c===5?.54:.31),p=d.clone().multiplyScalar(Ht(f)).addScaledVector(m,Ye(f)).multiplyScalar(a*(1+.13*Ye(s*13+i))),g=m.clone().multiplyScalar(Ht(f)*l).addScaledVector(d,-Ye(f)*l);Bu(e,o,n,p,g,h.clone().multiplyScalar(a*(.39+.26*Ht(5*s+i))),...r,i+s*2.4,!0)}let A=(s,f,l)=>n.clone().addScaledVector(h,a*f).addScaledVector(d,a*l*Ht(s)).addScaledVector(m,a*l*Ye(s));e.grid(3,8,(s,f)=>{let l=s*ut;o(e.point(A(l,.02+.17*Ye(Xr*.5*f),.19*Ht(Xr*.5*f)),v0(10115614,15905340,f),.78+.36*f+.1*Ye(l)),2*s-1,f,127,i)},[2,3]);for(let s=0;s<11;s++){let f=s*ut/11+i,l=.17+.05*Ye(s*7),p=.27+.04*Ht(s*5+i),g=e.point(A(f,l-.03,p-.045),14257954,.9),B=e.point(A(f-.13,l+.02,p),16764764,1),w=e.point(A(f+.13,l+.02,p),15773754,1),x=e.point(A(f,l+.05,p+.045),16770442,1.1);e.face(g,B,w,x,!1)}}function Iu(){let e=Ws({lod:!0}),o=[],n=(i,c,h,d,m)=>o.push(i,c,h,d,m),t=[14268539,16773589],a=[12546915,15314325],r=1.09;e.grid(3,24,(i,c)=>{n(e.point(ve(3.71+1.91*i,r+.007*Ye(Xr*c)+.0035*Ye(41*i+4*c)+.003*Ht(29*c+23*i),-8.178+.332*c),v0(4140828,5915949,c),.62+.17*Ye(31*i+6*c)),2*i-1,c,-85,0)},[3,3]);for(let[i,c,h,d,m]of[[3.82,.11,-.043,1,[1,2.7]],[4.02,.19,-.036,3,[3,5.4,7.8,10.2]],[4.21,.152,.014,5,[5,7.4,6.41]],[4.45,.098,.058,7,[4.4]],[4.78,.094,-.056,9,[.2,1.38]],[5.03,.154,.012,11,[11,13.4,12.3]],[5.25,.201,.057,14,[14,16.4,18.1]],[5.46,.133,.057,15,[15,15.94]]]){let A=ve(i,1.137,-8.051+.034*Ye(d)),s=ve(i,r-.004,A.z);for(let f=0;f<18;f++){let l=d+f*2.4,p=.095+.07*(.5+.5*Ye(f*4+d)),g=ve(p*Ye(l)+h*.5,c*(.48+.48*Ht(f*3.7))+.055,p*Ht(l)-.042),B=A.clone().addScaledVector(g,.31);e.tube(s,B,.0038,.0024,6844732,4,!1);let w=.029+.012*(.5+.5*Ye(f*2.3+d));Bu(e,n,B,g,ve(w*Ht(l),.012*Ye(f),-w*Ye(l)),ve(.002,-.105,-.029),f%3?4807993:4875079,f%3?9281112:9218677,l)}for(let f of m){let l=A.clone().add(ve(h*.36+.055*Ht(f),.141,-.06+.033*Ye(f))),p=l.clone().add(ve(.073*Ye(f)+h,c+.053*Ht(4*f),-.084+.063*Ht(f)));e.tube(s,l,.004,.003,7963731,5,!1),e.tube(l,p,.003,.002,9543773,5,!1),QA(e,l,f,.017,.054,.083,5598023,10200425,.019);let g=d===3||d===5||d===7||d===15;S3(e,n,p,ve(.72*Ye(f),.61+.44*Ye(3*f),-.87),.037+.011*Ht(7*f),g?a:t,f,g?5:8)}}for(let[i,c,h,d]of[[5.23,.18,-.06,4],[5.36,.3,-.01,6],[5.5,.37,.075,7]]){let m=s=>ve(i+h*s+.024*Ye(s*6+i*4),1.205+.035*Ye(Xr*Math.min(1,s*5))-c*s,-8.185-.095*Math.min(1,s*5)-.012*Ye(s*7+i*9)),A=m(0);e.tube(ve(i-.01,r-.004,-8.115),A,.0036,.0034,7039551,4,!1);for(let s=1;s<=d;s++){let f=s/d,l=m(f),p=s*2.4+i*31,g=s%2?1:-1;e.tube(A,l,.0034-.0016*f,.0032-.0018*f,7039551,4,!1);let B=(.066-.026*f)*(1+.16*Ye(p)),w=g*(.62+.34*Ye(p*1.7))*(1-.45*(s===d)),x=ve(Ht(w),-Ye(w),.16*Ye(p*2.3)).normalize(),E=ve(.25*g*Ht(p),.34+.16*Ye(p*3),-1).normalize(),y=E.clone().cross(x).normalize();y.y>0&&y.negate();let v=l.clone().addScaledVector(x,g*(.026-.012*f)).add(ve(0,.006,-.012-.006*Ye(p)));C3(e,n,v,x,y,E,B,f>.8?6586943:s%2?2902581:4088640,f>.8?11846760:s%2?6061385:9415004,p),A=l}}return wu(e,o)}var ul={x:[3.966,5.366],old:(e,o,n)=>(e>3.92&&e<4.01||e>5.32&&e<5.41)&&o>.64&&o<.87&&n>-8.09&&n<-7.8};function Cu(){let e=Ws({lod:!0}),o=5260085,n=8743241;function t(i,c,h,d,m,A,s,f=0){let l=[];for(let g of[-1,1])for(let B of[-1,1])for(let w of[-1,1]){let x=B*m*.5,E=w*A*.5;l.push(ve(i+g*d*.5,c+x*Ht(f)-E*Ye(f),h+E*Ht(f)+x*Ye(f)))}function p(g,B,w,x,E){let y=e.point(l[g],s,E),v=e.point(l[B],s,E);e.face(y,v,e.point(l[w],s,E),e.point(l[x],s,E))}p(0,2,4,6,1),p(1,5,3,7,.68),p(0,1,2,3,.61),p(4,6,5,7,.84),p(2,3,6,7,1.23),p(0,4,1,5,.45)}let a=[8685940,8292471,8555900,7898229,8884603];for(let i of[4.6655,-1.6345])for(let c of[-1,1]){let h=i+c*.857,d=2.815+.011*Ye(6*h);for(let m=0;m<5;m++){let A=m*13+h,s=h+(m-2)*.099,f=d+.009*Ht(A*4),l=1.277+.012*Ye(A*7);t(s,f+l*.5,-7.854,.097,l,.061,a[(m+(c===1?2:0))%5]);for(let p=0;p<7;p++){let g=s+.043*Ye(7*p+A),B=f+(p%2?1.276:0),w=(p%2?-1:1)*(.062+.057*Ye(3*p+A)),x=-7.8856,E=e.point(ve(g-.008,B,x),11442037),y=e.point(ve(g+.006,B,x),11836280);e.face(E,y,e.point(ve(g+.003,B+w,x),9011560))}}for(let m of[.19,1.071]){let A=d+m;t(h,A,-7.901,.5,.079,.039,7633766),t(h,A+.038,-7.926,.5,.009,.009,10921346),t(h-c*.117,A,-7.926,.31,.028,.011,o),e.tube(ve(h-c*.267,A-.038,-7.92),ve(h-c*.267,A+.038,-7.92),.014,.014,o,7);for(let s of[0,.19])e.blob(h-c*s,A,-7.935,.01,.01,.005,10059869,0,4)}}let r=Ks.x;for(let i of[-1,1]){let c=r+.643*i;t(c,2.33,-7.837,.063,.394,.081,6902584),t(c,2.449,-8.046,.058,.062,.47,8020550,-Ks.pitch),t(c,2.321,-8.036,.064,.063,.428,n,.56)}for(let i=0;i<10;i++){let c=r+(i-4.5)*.165,h=.011*Ht(i*1.35)-.016*Ye(i*Xr/9);t(c,Ks.y+h*.4,Ks.z,.163,.044,.598+.016*Ye(i*3),[8744275,9599835,9008734][i%3],-Ks.pitch)}t(r,2.373,-8.289,1.683,.079,.054,7757896),t(r,2.417,-8.302,1.695,.019,.058,10127725);for(let i of ul.x){t(i,.706,-7.806,.062,.3,.052,6046258),t(i,.836,-7.964,.056,.04,.3,6703670);let c=7,h=.021,d=[];for(let m=0;m<=c;m++){let A=m/c*Xr/2,s=.232,f=.594+s*Ye(A),l=-7.826-.25*(1-Ht(A)),p=ve(0,.25*Ye(A),s*Ht(A)).normalize(),g=.019+.007*w3(2*m/c-1);d.push([-1,1].map(B=>[-1,1].map(w=>ve(i+w*h,f+B*g*p.y,l+B*g*p.z))))}for(let m=0;m<c;m++){let[A,s]=[d[m],d[m+1]],f=6440757,l=.62+.4*m/c,p=(g,B,w,x,E)=>e.face(e.point(g,f,E),e.point(B,f,E),e.point(w,f,E),e.point(x,f,E));p(A[0][0],A[0][1],s[0][0],s[0][1],1.25-l*.5),p(A[1][1],A[1][0],s[1][1],s[1][0],l),p(A[0][1],A[1][1],s[0][1],s[1][1],.88),p(A[1][0],A[0][0],s[1][0],s[0][0],.88)}}return e.finish("Weathered shutters and rain board")}var x0=[{foot:[8.96,1.1,-8.255],lean:[-.06,-.0118],ground:1.14},{foot:[14.095,1.05,-7.168],lean:[.0605,.0143],ground:1.09}],Su=[3.215,3.375],M3=.112;var Rn=e=>e.toFixed(4),Mu=({foot:e,lean:o})=>`vec2(${Rn(e[0])}, ${Rn(e[2])}) + vec2(${Rn(o[0])}, ${Rn(o[1])}) * (p.y - ${Rn(e[1])})`,Qu=`
float wRound(vec2 p, float n) { vec2 i = floor(p), u = p - i; u = u * u * (3. - 2. * u); float a = mod(i.x, n), b = mod(i.x + 1., n); return mix(mix(wHash(vec2(a, i.y)), wHash(vec2(b, i.y)), u.x), mix(wHash(vec2(a, i.y + 1.)), wHash(vec2(b, i.y + 1.)), u.x), u.y); }
vec3 linePosts(vec3 c, vec3 calm, vec3 p, float near) {
  float second = step(11.5, p.x); vec2 d = p.xz - (second > .5 ? ${Mu(x0[1])} : ${Mu(x0[0])}); float r = length(d), up = p.y - (second > .5 ? ${Rn(x0[1].ground)} : ${Rn(x0[0].ground)});
  vec3 dx = dFdx(p), dy = dFdy(p); float turn = atan(d.y, d.x) / 6.2831853, px = max(max(length(dx), length(dy)), .0001);
  if (r > ${Rn(M3)} || p.y > 3.62) return c;
  float round_ = turn + .5, inLash = step(${Rn(Su[0])}, p.y) * step(p.y, ${Rn(Su[1])}) * smoothstep(.081, .085, r);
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
`;var y0=1e-4,jn=48;function Ru(e,o,n=[]){let t=new Int16Array(e*4);for(let i=0;i<e;i++)t[i*4+3]=1;let a=new Int8Array(e).fill(-1),r=new Uint32Array(e);return o.forEach(({ids:i},c)=>i.forEach((h,d)=>{a[h]=c,r[h]=d})),o.forEach(({ids:i,at:c},h)=>{let d=i.map(c),m=0,A=0;for(let[v,u]of d)m=Math.max(m,v),A=Math.max(A,u);let s=new Float32Array(jn).fill(-1),f=new Float32Array(jn).fill(9),l=new Float32Array(jn).fill(-9),p=(v,u)=>Math.min(jn-1,Math.max(0,Math.floor(v/u*jn))),g=(v,u)=>{let b=p(v,m),C=p(u,A);s[b]=Math.max(s[b],u),f[C]=Math.min(f[C],v),l[C]=Math.max(l[C],v)};for(let[v,u]of d)g(v,u);for(let v=0;v<n.length;v++){let u=n[v],b=n[v%3===2?v-2:v+1];if(u>b||a[u]!==h||a[b]!==h)continue;let[C,I]=d[r[u]],[S,R]=d[r[b]],T=Math.ceil(2*jn*Math.max(Math.abs(S-C)/m,Math.abs(R-I)/A));for(let z=1;z<T;z++)g(C+(S-C)*z/T,I+(R-I)*z/T)}let B=v=>v.map((u,b)=>{let C=[v[b-1],u,v[b+1]].filter(I=>I!==void 0&&Math.abs(I-u)<.03);return C.reduce((I,S)=>I+S,0)/C.length}),w=B(s),x=B(f),E=B(l),y=(v,u,b)=>{let C=Math.min(jn-1,Math.max(0,u/b*jn-.5)),I=Math.floor(C),S=Math.min(jn-1,I+1);return Math.abs(v[I]-v[S])>.05?v[p(u,b)]:v[I]+(v[S]-v[I])*(C-I)};d.forEach(([v,u],b)=>{let C=Math.max(0,Math.min(y(w,v,m)-u,v-y(x,u,A),y(E,u,A)-v)),I=i[b]*4;t[I]=v/y0,t[I+1]=u/y0,t[I+2]=C/y0,t[I+3]=h+2})}),t}var Q3=`
float wHash(vec2 p) { p = fract(p * vec2(.1031, .1030)); p += dot(p, p.yx + 33.33); return fract((p.x + p.y) * p.x); }
float wNoise(vec2 p) { vec2 i = floor(p), u = fract(p); u = u * u * (3. - 2. * u); return mix(mix(wHash(i), wHash(i + vec2(1., 0.)), u.x), mix(wHash(i + vec2(0., 1.)), wHash(i + 1.), u.x), u.y); }
float wBand(float v, float at, float half_, float px) { return clamp((half_ - abs(v - at)) / max(px, .0002) + .5, 0., 1.) * min(1., 2. * half_ / max(px, .0002)); }
${Qu}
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
`;function ku(e){let o=e.onBeforeCompile,n=e.customProgramCacheKey?.bind(e);return e.onBeforeCompile=(t,a)=>{o?.call(e,t,a),t.vertexShader=`attribute vec4 aCloth; varying highp vec4 vCloth;
`+t.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vCloth = vec4(aCloth.w < 1.5 ? (modelMatrix * vec4(position, 1.)).xyz : aCloth.xyz * ${y0}, aCloth.w);
 if (dot(transformedNormal, transformedNormal) < 1e-8) transformedNormal = vec3(0., 1., 0.);`),t.fragmentShader=`varying highp vec4 vCloth;
`+Q3+t.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
 diffuseColor.rgb = washed(vCloth);`)},e.customProgramCacheKey=()=>(n?n():"")+"-washing-bare",e}var{sin:$r,cos:qa,PI:_u,min:Zr,max:Ka,abs:Va,hypot:Tu,asin:R3,floor:k3}=Math,dl=_u*2,hl=(e,o,n)=>{let t=Zr(1,Ka(0,(n-e)/(o-e)));return t*t*(3-2*t)},eo={mid:[11.5311,-7.7061],along:[.97815,.20791],across:[.20791,-.97815],off:.002,r:.0056,end:2.655},T3=[3.275,3.23,3.1825,3.1527,3.132,3.11,3.084,3.0591,3.0472,3.0364,3.025,3.0235,3.0233,3.027,3.0358,3.044,3.064,3.083,3.1056,3.132,3.166,3.219,3.277],w0=e=>{let o=Zr(21.9999,Ka(0,(e+2.75)/.25)),n=k3(o),t=o-n,a=d=>T3[Zr(22,Ka(0,d))],[r,i,c,h]=[a(n-1),a(n),a(n+1),a(n+2)];return i+.5*t*(c-r+t*(2*r-5*i+4*c-h+t*(3*(i-c)+h-r)))},ml=[[-2.43,.05,.03],[-2.076,-.07,-.02],[-1.765,.04,.05],[-1.256,-.09,.02],[-.844,.06,-.04],[-.378,-.03,.03],[-.187,.08,.02],[.529,-.05,-.04],[.859,.03,.04],[1.162,-.08,-.02],[1.467,.07,.03],[2.023,.02,-.05],[2.212,-.06,.03]],Jn={head:.046,crotch:.0066,foot:-.07,r:.0086,nip:.0032},D3=(e,o,n)=>{let t=e-eo.mid[0],a=n-eo.mid[1],r=t*eo.along[0]+a*eo.along[1];return[r,t*eo.across[0]+a*eo.across[1]-eo.off,o-w0(r)]},E0=(e,o,n)=>[eo.mid[0]+e*eo.along[0]+(o+eo.off)*eo.across[0],n+w0(e),eo.mid[1]+e*eo.along[1]+(o+eo.off)*eo.across[1]];function Lu(e,o){let n=e.attributes.position,t=n.count,a=new Uint8Array(t),r=[];for(let i=0;i<t;i++){let[c,h,d]=D3(n.getX(i),n.getY(i),n.getZ(i));if(Va(c)>2.6||d<-.2||d>.075||Va(h)>.11)continue;let m=ml[0];for(let g of ml)Va(g[0]-c)<Va(m[0]-c)&&(m=g);let A=Va(c-m[0]),s=o(i),f=c>2.262||c<-2.475,l=(!s||f)&&Tu(h,d)<(f?.024:.0175),p=!s&&A<.034&&d>.004;if(l||p){a[i]=1;let g=Zr(1,.0028/Ka(1e-4,Tu(h,d))),B=A<(f?.3:.17)?m[0]+Math.sign(c-m[0])*Zr(A,.016):c;n.setXYZ(i,...E0(B,h*g,d*g))}else{let g=(1-hl(.013,.062,A))*(1-hl(-.08,-.165,d));if(g>0){let B=Ka(-Jn.nip,Zr(Jn.nip,h*.16));n.setXYZ(i,...E0(c,h+(B-h)*g,d))}}!s&&A<(Va(c)>2.45?.07:.3)&&r.push(i)}return n.needsUpdate=!0,{strays:r,gone:a,thin:i=>{let c=i.array,h=[];for(let d=0;d<c.length;d+=3)a[c[d]]&&a[c[d+1]]&&a[c[d+2]]||h.push(c[d],c[d+1],c[d+2]);return new be(new c.constructor(h),1)}}}var Du=0,zu=1,z3=2,_3=3;function L3(){let e=_a(),o=Jn.r,n=i=>{let c=i?14:6;ml.forEach(([m,A,s],f)=>{e.id=f;let l=1+.05*$r(f*5.1),p=qa(A),g=$r(A),B=qa(s),w=$r(s);e.shift=([y,v,u])=>{let b=y*p-u*g,C=y*g+u*p;return E0(m+b,v*B-C*w,v*w+C*B+w0(m)-w0(m+b))};let x=Jn.head*l,E=i?[[x,1e-4],[x-6e-4,.004],[x-.0024,.0073],[x-.0054,.0094],[x-.0086,.0098],[x-.0118,.0088],[x-.0142,.007],[x-.0162,.0064],[x-.0184,.0067],[x-.022,.008],[.019,o],[.015,o],[Jn.crotch,o]]:[[x,1e-4],[x-.004,.0088],[x-.01,.0096],[x-.016,.0064],[Jn.crotch,o]];e.net(E.length-1,c,(y,v,u,b)=>{let[C,I]=E[b],S=y*dl;e.put([I*qa(S),I*$r(S),C],y,C,Du)}),i&&e.net(3,c,(y,v,u,b)=>{let C=y*dl,I=o+[2e-4,.001,.001,2e-4][b];e.put([I*qa(C),I*$r(C),[.0108,.011,.0182,.0184][b]],y,b/3,z3)});for(let y of[-1,1]){let v=i?[0,.1,.3,.55,.78,.92,.975,1]:[0,.5,1],u=(b,C)=>{let I=Jn.crotch+(Jn.foot*l-Jn.crotch)*b,S=o*(1-.1*b)*(b>.9?Math.sqrt(Ka(.1,1-((b-.9)/.108)**2)):1),R=.004+.003*hl(.55,1,b),T=R3(Zr(.94,.003/S)),z=T+(_u-2*T)*C;return[S*qa(z),y*(R+S*$r(z)-.003),I]};e.net(v.length-1,i?10:4,(b,C,I,S)=>e.put(u(v[S],b),.5+y*(.05+.4*b),u(v[S],b)[2],Du)),e.net(v.length-1,1,(b,C,I,S)=>e.put(u(v[S],b),b,u(v[S],b)[2],zu)),i&&e.net(1,10,(b,C)=>{let I=u(1,b),S=u(1,.5);e.put(C?[0,(I[1]+S[1])/2,I[2]-8e-4]:I,b,C,zu)})}}),e.shift=m=>m,e.id=20;let h=i?150:40,d=i?9:4;e.net(h,d,(m,A)=>{let s=eo.end*(2*A-1),f=m*dl;e.put(E0(s,eo.r*qa(f),eo.r*$r(f)),m,s,_3)})};n(!0);let t=e.index.length;n(!1);let a=e.mesh("","",null,"","").geometry,r=a.index.array;return{geometry:a,near:new be(r.slice(0,t),1),far:new be(r.slice(t),1)}}var F3=`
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
`;function Fu(e){let{geometry:o,near:n,far:t}=L3(),a=new Rt({side:nt,fog:!0});o.setIndex(n),o.computeBoundingSphere(),a.name="line-pegs",e(a);let r=a.onBeforeCompile,i=a.customProgramCacheKey.bind(a);a.onBeforeCompile=(h,d)=>{r.call(a,h,d),h.vertexShader=`attribute vec3 made; attribute float own; varying vec4 vPeg; varying vec3 vPegAt;
`+h.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vPeg = vec4(made, own); vPegAt = position;`),h.fragmentShader=`varying vec4 vPeg; varying vec3 vPegAt;
`+F3+h.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
 diffuseColor.rgb = linePegs(vPegAt, vPeg);`)},a.customProgramCacheKey=()=>i()+"|line-pegs";let c=new ke(o,a);return c.name="The line and its pegs",c.castShadow=!0,c.receiveShadow=!1,c.userData.keepPainted=!0,c.userData.lod={near:n,far:t,on:"near"},c}var b0=.5,Rr=8;function H3(e,o,n){let[t,a,r]=o,i=Array.from({length:Math.ceil((n-a)/b0)},()=>[]);for(let A=0;A<e.count;A++){let s=e.getY(A);if(s<=a||s>=n)continue;let f=e.getX(A),l=e.getZ(A);Math.hypot(f-t,l-r)<4&&i[Math.floor((s-a)/b0)]?.push(f,l)}let c=[],h=t,d=r,m=1;return i.forEach((A,s)=>{for(let f=0;f<4;f++){let l=[];for(let B=0;B<A.length;B+=2)Math.hypot(A[B]-h,A[B+1]-d)<m*1.45+.08&&l.push(A[B],A[B+1]);if(l.length<16)return;let p=B=>{let w=l.filter((x,E)=>E%2===B).sort((x,E)=>x-E);return(w[Math.floor(w.length*.03)]+w[Math.floor(w.length*.97)])/2};h=p(0),d=p(1);let g=[];for(let B=0;B<l.length;B+=2)g.push(Math.hypot(l[B]-h,l[B+1]-d));m=g.sort((B,w)=>B-w)[g.length>>1]}c.push([h,a+(s+.5)*b0,d,m])}),c}function Hu(e,o,n){let t=H3(e,o,n);if(t.length<4)return null;let[a,r]=[t[0],t[t.length-1]];t.unshift([a[0],a[1]-1,a[2],a[3]*1.15]),t.push([r[0],r[1]+b0,r[2],r[3]*.8]);let i=[],c=[];return t.forEach(([h,d,m,A],s)=>{for(let f=0;f<Rr;f++){let l=f/Rr*Math.PI*2;if(i.push(h+A*Math.cos(l),d,m+A*Math.sin(l)),!s)continue;let p=(s-1)*Rr+f,g=(s-1)*Rr+(f+1)%Rr;c.push(p,p+Rr,g,g,p+Rr,g+Rr)}}),Pu("Trunk shade",i,c)}function Nu({garments:e,rest:o}){if(!e.length)return null;let n=[],t=[],a=new Set;for(let{patch:d,binding:m}of e){let{nx:A,ny:s}=d,f=n.length/3,l=new Set;for(let{id:p,keys:g,blend:B}of m)a.add(p),B>.3&&l.add(g[0]);n.push(...d.rest);for(let p=0;p<s-1;p++)for(let g=0;g<A-1;g++){let B=p*A+g;l.has(B)&&t.push(f+B,f+B+A,f+B+1,f+B+1,f+B+A,f+B+A+1)}}let r=o.length/3,i=[[],[]],c=1/0,h=-1/0;for(let d=0;d<r;d++)c=Math.min(c,o[d*3]),h=Math.max(h,o[d*3]);for(let d=0;d<r;d++){let m=o[d*3];!a.has(d)&&(m-c<.16||h-m<.16)&&i[m-c<.16?0:1].push(d)}for(let d of i){if(d.length<8)continue;let m=w=>{let x=d.map(E=>o[E*3+w]).sort((E,y)=>E-y);return[x[Math.floor(x.length*.05)],x[Math.floor(x.length*.95)],x[0],x[x.length-1]]},[A,s]=m(0),[,,f,l]=m(1),[p,g]=m(2),B=n.length/3;for(let w of[f,l])n.push(A,w,p,s,w,p,s,w,g,A,w,g);for(let w=0;w<4;w++){let x=(w+1)%4;t.push(B+w,B+w+4,B+x,B+x,B+w+4,B+x+4)}t.push(B+4,B+7,B+5,B+5,B+7,B+6)}return Pu("Laundry shade",n,t)}function Pu(e,o,n){let t=new et;t.setAttribute("position",new Ke(o,3)),t.setIndex(n);let a=new ke(t,new Rt({colorWrite:!1,depthWrite:!1,side:nt}));return a.name=e,a.castShadow=!0,a.userData.shadowStatic=!0,a}function Gu(e){return e.max.z-e.min.z>3?-1:e.max.z-e.min.z>e.max.x-e.min.x?3:e.max.y+e.min.y>4.9?1:e.min.z<-3.52?2:0}var Ou=`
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
`;var Wu=`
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
`;function Uu(e,o,n=0){let t=new Int32Array(o*o),a=t.length,r=0,i=0,c=0;for(;c<a;){for(;i<24;)r|=(e[n++]|0)<<24-i,i+=8;let h=r>>>28,d=c+16<a?c+16:a;for(r<<=4,i-=4;c<d;c++){let m=0,A;for(;i<24;)r|=(e[n++]|0)<<24-i,i+=8;for(;(A=Math.clz32(~r))>=i;)for(m+=i,r=i=0;i<24;)r|=(e[n++]|0)<<24-i,i+=8;for(m+=A,r=r<<A<<1,i-=A+1;i<24;)r|=(e[n++]|0)<<24-i,i+=8;let s=h?m<<h|r>>>32-h:m;r<<=h,i-=h;let f=c%o;t[c]=(s&1?-(s+1>>1):s>>1)+(c<o?f?t[c-1]:0:f?t[c-1]+t[c-o]-t[c-o-1]:t[c-o])}}return t}function qu(e){let o=new DataView(e).getUint32(0,!0),n=JSON.parse(new TextDecoder().decode(new Uint8Array(e,4,o)).trimEnd()),t=new Uint8Array(e,4+o),a=Uu(t,n.island.N),r=Uu(t,n.ground.N,n.island.bytes),i=({N:c,x0:h,z0:d,cw:m,ch:A},s)=>{let f=new Float32Array(a.length);for(let l=0;l<f.length;l++)f[l]=(a[l]+(s?s[l]:0))/n.scale;return{N:c,x0:h,z0:d,cw:m,ch:A,h:f}};return{island:i(n.island),ground:i(n.ground,r),profile:n.profile}}var Go={};Go.supported=!0;Go.ready=Promise.resolve();function Po(e){if(!e)throw new Error("Assertion failed")}function B0(e){return(e&1)!==0?~(e>>>1):e>>>1}Go.decodeVertexBuffer=(e,o,n,t,a)=>{Po(t[0]===160||t[0]===161);let r=t[0]&15,i=Math.min(8192/n&-16,256),c=new Uint8Array(i*n),h=r===0?n:n+n/4,d=t.length-h,m=t.slice(d,d+n),A=r===0?null:t.slice(d+n,d+h),s=1,f=[[0,2,4,8],[0,1,2,4],[1,2,4,8]];for(let p=0;p<o;p+=i){let g=Math.min(o-p,i),B=(g+15&-16)>>>4,w=(B+3&-4)>>>2,x=s;s+=r===0?0:n/4,c.fill(0);for(let E=0;E<n;E++){let y=E*g,v=r===0?0:t[x+(E>>>2)]>>>((E&3)<<1)&3;if(v===2)continue;if(v===3){c.set(t.subarray(s,s+g),y),s+=g;continue}let u=s;s+=w;for(let b=0;b<B;b++){let C=t[u+(b>>>2)]>>>((b&3)<<1)&3,I=f[r===0?0:v+1][C],S=y+(b<<4);if(I!==0)if(I===1){let R=s;s+=2;for(let T=0;T<16;T++){let z=T&7,k=t[R+(T>>>3)]>>>z&1;k===1&&(k=t[s++]),c[S+T]=k}}else if(I===2){let R=s;s+=4;for(let T=0;T<16;T++){let z=6-((T&3)<<1),k=t[R+(T>>>2)]>>>z&3;k===3&&(k=t[s++]),c[S+T]=k}}else if(I===4){let R=s;s+=8;for(let T=0;T<16;T++){let z=4-((T&1)<<2),k=t[R+(T>>>1)]>>>z&15;k===15&&(k=t[s++]),c[S+T]=k}}else c.set(t.subarray(s,s+16),S),s+=16}}for(let E=0;E<g;E++){let y=p+E;for(let v=0;v<n;v+=4){let u=r===0?0:A[v>>>2]&3;if(Po(u!==3),u===0)for(let b=v;b<v+4;b++){let C=B0(c[b*g+E]),I=m[b]+C&255,S=y*n+b;e[S]=m[b]=I}else if(u===1)for(let b=v;b<v+4;b+=2){let C=B0(c[b*g+E]+(c[(b+1)*g+E]<<8)),I=m[b]+(m[b+1]<<8);I=I+C&65535;let S=y*n+b;e[S]=m[b]=I&255,e[S+1]=m[b+1]=I>>>8}else if(u===2){let b=v,C=c[b*g+E]+(c[(b+1)*g+E]<<8)+(c[(b+2)*g+E]<<16)+(c[(b+3)*g+E]<<24),I=m[b]+(m[b+1]<<8)+(m[b+2]<<16)+(m[b+3]<<24),S=A[v>>>2]>>>4;I=I^(C>>>S|C<<32-S);let R=y*n+b;e[R]=m[b]=I&255,e[R+1]=m[b+1]=I>>>8&255,e[R+2]=m[b+2]=I>>>16&255,e[R+3]=m[b+3]=I>>>24}}}}let l=Math.max(h,r===0?32:24);if(Po(s==t.length-l),a==="OCTAHEDRAL"){Po(n===4||n===8);let p=n===4?new Int8Array(e.buffer):new Int16Array(e.buffer),g=n===4?127:32767;for(let B=0;B<4*o;B+=4){let w=p[B+0],x=p[B+1],E=p[B+2];w/=E,x/=E;let y=1-Math.abs(w)-Math.abs(x),v=Math.max(-y,0);w-=w>=0?v:-v,x-=x>=0?v:-v;let u=g/Math.hypot(w,x,y);p[B+0]=Math.round(w*u),p[B+1]=Math.round(x*u),p[B+2]=Math.round(y*u)}}else if(a==="QUATERNION"){Po(n===8);let p=new Int16Array(e.buffer);for(let g=0;g<4*o;g+=4){let B=p[g+3],w=B&3,x=Math.SQRT1_2/(B|3),E=p[g+0]*x,y=p[g+1]*x,v=p[g+2]*x,u=Math.sqrt(Math.max(0,1-E**2-y**2-v**2));p[g+(w+1)%4]=Math.round(E*32767),p[g+(w+2)%4]=Math.round(y*32767),p[g+(w+3)%4]=Math.round(v*32767),p[g+(w+0)%4]=Math.round(u*32767)}}else if(a==="EXPONENTIAL"){Po((n&3)===0);let p=new Int32Array(e.buffer),g=new Float32Array(e.buffer);for(let B=0;B<n*o/4;B++){let w=p[B],x=w>>24,E=w<<8>>8;g[B]=2**x*E}}else if(a==="COLOR"){Po(n===4||n===8);let p=(1<<n*2)-1,g=n===4?new Uint8Array(e.buffer):new Uint16Array(e.buffer,0,o*4),B=n===4?new Int8Array(e.buffer):new Int16Array(e.buffer,0,o*4);for(let w=0;w<o*4;w+=4){let x=g[w+0],E=B[w+1],y=B[w+2],v=g[w+3],b=(1<<31-Math.clz32(v)+1)-1,C=x+E-y,I=x+y,S=x-E-y,R=v&b>>1;R=R<<1|R&1;let T=p/b;g[w+0]=Math.round(C*T),g[w+1]=Math.round(I*T),g[w+2]=Math.round(S*T),g[w+3]=Math.round(R*T)}}};function qt(e,o){for(let n=e.length-1;n>0;n--)e[n]=e[n-1];e[0]=o}Go.decodeIndexBuffer=(e,o,n,t)=>{Po(t[0]===225),Po(o%3===0),Po(n===2||n===4);let a;n===2?a=new Uint16Array(e.buffer):a=new Uint32Array(e.buffer);let r=o/3,i=1,c=i+r,h=t.length-16;function d(){let g=0;for(let B=0;;B+=7){let w=t[c++];if(g|=(w&127)<<B,w<128)return g}}let m=0,A=0,s=new Uint32Array(32),f=new Uint32Array(16);function l(g){return A+=B0(g)}let p=0;for(let g=0;g<r;g++){let B=t[i++],w=B>>>4,x=B&15;if(w<15){let E=s[(w<<1)+0],y=s[(w<<1)+1],v=-1;if(x===0)v=m++,qt(f,v);else if(x<13)v=f[x];else if(x===13)v=--A,qt(f,v);else if(x===14)v=++A,qt(f,v);else if(x===15){let u=d();v=l(u),qt(f,v)}qt(s,y),qt(s,v),qt(s,v),qt(s,E),a[p++]=E,a[p++]=y,a[p++]=v}else{let E=-1,y=-1,v=-1;if(x<14){let u=t[h+x],b=u>>>4,C=u&15;E=m++,b===0?y=m++:y=f[b-1],C===0?v=m++:v=f[C-1],qt(f,E),b===0&&qt(f,y),C===0&&qt(f,v)}else{let u=t[c++];u===0&&(m=0);let b=u>>>4,C=u&15;x===14?E=m++:E=l(d()),b===0?y=m++:b===15?y=l(d()):y=f[b-1],C===0?v=m++:C===15?v=l(d()):v=f[C-1],qt(f,E),(b===0||b===15)&&qt(f,y),(C===0||C===15)&&qt(f,v)}qt(s,E),qt(s,y),qt(s,y),qt(s,v),qt(s,v),qt(s,E),a[p++]=E,a[p++]=y,a[p++]=v}}};Go.decodeIndexSequence=(e,o,n,t)=>{Po(t[0]===209),Po(n===2||n===4);let a;n===2?a=new Uint16Array(e.buffer):a=new Uint32Array(e.buffer);let r=1;function i(){let h=0;for(let d=0;;d+=7){let m=t[r++];if(h|=(m&127)<<d,m<128)return h}}let c=new Uint32Array(2);for(let h=0;h<o;h++){let d=i(),m=d&1,A=B0(d>>>1);a[h]=c[m]+=A}};Go.decodeGltfBuffer=(e,o,n,t,a,r)=>{let i={ATTRIBUTES:Go.decodeVertexBuffer,TRIANGLES:Go.decodeIndexBuffer,INDICES:Go.decodeIndexSequence};Po(i[a]!==void 0),i[a](e,o,n,t,r)};Go.decodeGltfBufferAsync=(e,o,n,t,a)=>{let r=new Uint8Array(e*o);return Go.decodeGltfBuffer(r,e,o,n,t,a),Promise.resolve(r)};function Vu(e){let o=e?.polygon;if(!Array.isArray(o)||o.length<3||o.length>32||!o.every(n=>Array.isArray(n)&&n.length===2&&n.every(Number.isFinite))||!Array.isArray(e.center)||e.center.length!==2||!e.center.every(Number.isFinite))throw new Error("Invalid boat waterline");if(!N3(e.center,o)||o.some(n=>Math.hypot(n[0]-e.center[0],n[1]-e.center[1])>2))throw new Error("Boat waterline exceeds shader bounds or has invalid winding");return e}function N3(e,o){return o.every((n,t)=>{let a=o[(t+1)%o.length];return(a[0]-n[0])*(e[1]-n[1])-(a[1]-n[1])*(e[0]-n[0])>=-1e-7})}var Ku=`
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
`;var Xn=.02,Ya=9.8,Yu=new te(.84,.24,.485).normalize(),P3=`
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
  }`,G3=`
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
  }`,ju=`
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
  }`,W3=`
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
  }`,U3=`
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
  }`,q3=`
  varying vec2 vQ; varying float vA;
  void main() {
    float d = length(vec2(vQ.x, vQ.y * .9));
    float a = (1. - smoothstep(.55, 1., d)) * vA * .9;
    if (a < .03) discard;
    gl_FragColor = vec4(mix(vec3(.43,.64,.77), vec3(1.,.91,.74), smoothstep(-.62,.52,vQ.y)), a);
    #include <colorspace_fragment>
  }`,V3=`
  uniform float uAge, uOpacity; varying vec2 vUv;
  void main() { float d = length(vUv - .5) * 2.; float a = (1. - smoothstep(.2, 1., d)) * uOpacity * (1. - uAge) * min(1., uAge * 8.);
    if (a < .01) discard; gl_FragColor = vec4(.93, .95, .97, a);
    #include <colorspace_fragment>
  }`,K3=`
  varying vec3 vW; varying vec2 vQ;
  void main() { vQ = position.xz * 2.; vec4 w = modelMatrix * vec4(position, 1.); vW = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }`,Y3=`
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
  }`;function Ju({scene:e,camera:o,rand:n=Math.random}){let t=(G,P)=>G+(P-G)*n(),a=0,r=[0,1,2].map(()=>{let G={uPhase:{value:0},uAmp:{value:.05},uFlex:{value:0},uMap:{value:null},uSun:{value:Yu},uSea:{value:Xn},uWet:{value:1}},P=new ke(new et,new zt({uniforms:G,vertexShader:P3,fragmentShader:G3,side:nt,fog:!1}));return P.visible=!1,P.frustumCulled=!1,e.add(P),{mesh:P,u:G,leap:null}}),i=r[0].mesh,c=!1;function h(G){G.material.map&&(G.material.map.colorSpace=Qo);for(let P of r)P.mesh.geometry=G.geometry,P.u.uMap.value=G.material.map;c=!0}let d=new Os(1,1,1,48,8,!0),m=Array.from({length:6},()=>{let G={uAge:{value:0},uR0:{value:.1},uR1:{value:.3},uH:{value:.3},uSeed:{value:0},uOpacity:{value:1},uSun:{value:Yu},uC:{value:new te}},P=new ke(d,new zt({uniforms:G,vertexShader:O3,fragmentShader:W3,transparent:!0,depthWrite:!1,side:nt,fog:!1}));return P.visible=!1,P.frustumCulled=!1,e.add(P),{mesh:P,u:G,t0:-1e9,life:1}}),A=new n0(.5,40).rotateX(-Math.PI/2),s=Array.from({length:6},()=>{let G={uAge:{value:0},uSeed:{value:0},uOpacity:{value:1},uC:{value:new te}},P=new ke(A,new zt({uniforms:G,vertexShader:K3,fragmentShader:Y3,transparent:!0,depthWrite:!1,fog:!1}));return P.visible=!1,P.frustumCulled=!1,P.renderOrder=-1,e.add(P),{mesh:P,u:G,t0:-1e9,life:1,r:.5}}),f=new Qn(1,1),l=Array.from({length:8},()=>{let G={uAge:{value:0},uOpacity:{value:.2}},P=new ke(f,new zt({uniforms:G,vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }",fragmentShader:V3,transparent:!0,depthWrite:!1,fog:!1}));return P.visible=!1,P.frustumCulled=!1,e.add(P),{mesh:P,u:G,t0:-1e9,life:1.3,p:new te,size:.4}}),p=160,g=new et,B=new Float32Array(p*12),w=[];for(let G=0;G<p;G++){B.set([-1,-1,0,1,-1,0,1,1,0,-1,1,0],G*12);let P=G*4;w.push(P,P+1,P+2,P,P+2,P+3)}g.setAttribute("position",new be(B,3)),g.setIndex(w),g.userData.dynamic=!0;let x=new be(new Float32Array(p*12),3),E=new be(new Float32Array(p*12),3),y=new be(new Float32Array(p*4).fill(-1e9),1),v=new be(new Float32Array(p*4),1);g.setAttribute("aP0",x),g.setAttribute("aV0",E),g.setAttribute("aT0",y),g.setAttribute("aSize",v);let u={uT:{value:0},uPx:{value:.001},uSea:{value:Xn}},b=new ke(g,new zt({uniforms:u,vertexShader:U3,fragmentShader:q3,transparent:!0,depthWrite:!1,side:nt,fog:!1}));b.frustumCulled=!1,b.visible=!1,e.add(b);let C=0,I=-1;function S(G,P,Y,ae=a){let ie=C;C=(C+1)%p;for(let re=ie*4;re<ie*4+4;re++)x.setXYZ(re,G.x,G.y,G.z),E.setXYZ(re,P.x,P.y,P.z),y.setX(re,ae),v.setX(re,Y);x.needsUpdate=E.needsUpdate=y.needsUpdate=v.needsUpdate=!0,I=Math.max(I,ae+1.7)}let R=null,T=0,z=[-1e9,-1e9,-1e9,-1e9];function k(G){R=G}let Q=G=>G.reduce((P,Y)=>a-Y.t0>Y.life?Y:a-P.t0>a-Y.t0?P:Y,G[0]),D=new te,M=new te;function _(G,P,Y,ae,ie=0){let re=Y?1+.6*ie:.45,fe=Y?.8:.4,Ae=Q(m);Ae.t0=a,Ae.life=fe,Ae.mesh.position.set(G,Xn-.01,P),Ae.mesh.visible=!0,Ae.u.uR0.value=Y?.08:.04,Ae.u.uR1.value=Y?.15*re:.08,Ae.u.uH.value=Y?t(.4,.52)*re:t(.22,.3),Ae.u.uSeed.value=n(),Ae.u.uC.value.set(G,Xn,P);let Be=Q(s);Be.t0=a,Be.life=Y?3.2:2,Be.r=Y?.55*re:.3,Be.mesh.position.set(G,Xn+.004,P),Be.mesh.visible=!0,Be.u.uSeed.value=n(),Be.u.uC.value.set(G,Xn,P);let ye=Math.round(Y?t(22,34)*Math.min(re,1.4):t(8,12)),xe=Ae.u.uR1.value;for(let Ie=0;Ie<ye;Ie++){let Ee=t(0,Math.PI*2),ce=t(55,80)*Math.PI/180,le=Y?t(1.5,3):t(1.1,2.2);D.set(G+Math.cos(Ee)*xe*.8,Xn+t(.02,.12),P+Math.sin(Ee)*xe*.8),M.set(Math.cos(Ee)*Math.cos(ce)*le+ae.x*.15,Math.sin(ce)*le,Math.sin(Ee)*Math.cos(ce)*le+ae.z*.15),S(D,M,t(.015,.03),a+(Y?.06:0)+t(0,.05))}if(Y)for(let Ie=0;Ie<3;Ie++){let Ee=Q(l);Ee.t0=a+.05*Ie,Ee.life=t(1,1.5),Ee.size=t(.35,.6)*re,Ee.p.set(G+t(-.15,.15),Xn+t(.1,.25),P+t(-.15,.15)),Ee.u.uOpacity.value=t(.05,.1)}if(R){let Ie=T;T=(T+1)%4,R[Ie].set(G,P,0,Y?1:.6),z[Ie]=a}}let H=new $t,U=new $t,q=new je,W=new te(0,1,0),N=new te(0,0,1),O=new te,X=new te,ee=new te;function ne(G,P,Y=t(0,Math.PI*2)){let ae=c&&r.find(ge=>!ge.leap);if(!ae)return!1;let ie=t(.5,.66),re=t(.4,.75),fe=.55*ie,Ae=re+fe,Be=Math.sqrt(2*Ae/Ya),ye=2*Be,xe=Ya*Be,Ie=t(1.7,2.6),Ee=Ie/ye,ce=(xe-Math.sqrt(xe*xe-2*Ya*fe))/Ya,le=n()<.55?t(.6,1):t(0,.3);return ae.leap={t0:a,L:ie,dur:ye,vy:xe,vh:Ee,dir:new te(Math.cos(Y),0,Math.sin(Y)),x0:G,z0:P,depth:fe,tOut:ce,tIn:ye-ce,roll:(n()<.5?-1:1)*(.15+.75*le),slap:le,kick:n()<.5?-1:1,phase:t(0,6.28),crossed:0},ae.mesh.scale.setScalar(ie),ae.mesh.visible=!0,!0}let oe=[];function L(G){if(!c)return!1;let P=a,Y=t(0,Math.PI*2),ae=null;for(let ie of G){let re=ie===ae;ae=ie,re||(Y=t(0,Math.PI*2)),oe.push({at:P,x:ie.x+(re?t(-1.6,1.6):0),z:ie.z+(re?t(-1.6,1.6):0),a:Y+t(-.5,.5)}),P+=re?t(.25,1.1):t(.4,2.2)}return!0}function F(G,P,Y){return Y.set(G.x0+G.dir.x*G.vh*P,Xn-G.depth+G.vy*P-.5*Ya*P*P,G.z0+G.dir.z*G.vh*P)}function J(G,P){let Y=G.leap,ae=a-Y.t0,ie=G.u;if(ae>Y.dur+.25){G.leap=null,G.mesh.visible=!1;return}F(Y,ae,G.mesh.position);let re=Math.max(0,ae-.05);X.set(Y.dir.x*Y.vh,Y.vy-Ya*re,Y.dir.z*Y.vh),q.lookAt(X,O,W),H.setFromRotationMatrix(q);let fe=Math.min(1,Math.max(0,(ae-Y.tOut)/Math.max(Y.tIn-Y.tOut,.01)));H.multiply(U.setFromAxisAngle(N,Y.roll*(fe*fe*(3-2*fe)))),G.mesh.quaternion.copy(H);let Ae=ae-Y.tOut,Be=ae<Y.tOut?1:Math.exp(-Math.max(0,Ae)/.12);Y.phase+=P*(ae<Y.tOut?8:5)*6.2832,ie.uPhase.value=Y.phase,ie.uAmp.value=.1*Be+.012,ie.uFlex.value=Y.kick*.5*(.15*j(.55,.95,fe)-.1*Math.exp(-Math.max(0,Ae)/.1)*(ae>Y.tOut?1:0)),Ae>0&&Ae<.22&&n()<Math.min(1,P*50)&&(G.mesh.localToWorld(ee.set(0,0,-.42)),S(ee,X.clone().multiplyScalar(.5).add(M.set(t(-.4,.4),t(-.2,.5),t(-.4,.4))),t(.025,.045))),Y.crossed===0&&ae>=Y.tOut&&(Y.crossed=1,F(Y,Y.tOut,D),_(D.x,D.z,!1,X)),Y.crossed===1&&ae>=Y.tIn&&(Y.crossed=2,F(Y,Y.tIn,D),_(D.x,D.z,!0,X,Y.slap))}function j(G,P,Y){let ae=Math.min(1,Math.max(0,(Y-G)/(P-G)));return ae*ae*(3-2*ae)}function K(G){a+=G;for(let P=oe.length-1;P>=0;P--)if(a>=oe[P].at){let Y=oe.splice(P,1)[0];ne(Y.x,Y.z,Y.a)}for(let P of r)P.leap&&J(P,G);for(let P of m){let Y=(a-P.t0)/P.life;P.mesh.visible=Y>=0&&Y<=1,P.mesh.visible&&(P.u.uAge.value=Y)}for(let P of s){let Y=(a-P.t0)/P.life;P.mesh.visible=Y>=0&&Y<=1,P.mesh.visible&&(P.u.uAge.value=Y,P.mesh.scale.setScalar(2*P.r*(.45+.55*(1-Math.pow(1-Math.min(1,Y*3),2)))))}for(let P of l){let Y=(a-P.t0)/P.life;P.mesh.visible=Y>=0&&Y<=1,P.mesh.visible&&(P.u.uAge.value=Y,P.mesh.position.copy(P.p).y+=.12*Y*P.life,P.mesh.quaternion.copy(o.quaternion),P.mesh.scale.setScalar(P.size*(.7+.6*Y)))}if(b.visible=a<I,u.uT.value=a,b.visible&&(u.uPx.value=2*Math.tan(o.fov*Math.PI/360)/(globalThis.innerHeight||720)),R)for(let P=0;P<4;P++){let Y=a-z[P];Y>4.5?R[P].w=0:R[P].z=Y}}return{fish:i,fishes:r.map(G=>G.mesh),setModel:h,setRipples:k,start:ne,school:L,update:K,splash:_,parts:{crowns:m,foams:s,mists:l,drops:b},get active(){return oe.length>0||r.some(G=>G.leap)},get ready(){return c}}}var{sin:ja,cos:Ys,PI:Ja,min:ea,max:ta,hypot:j3,abs:Zu}=Math,pl=2*Ja,J3=(e,o,n)=>e+(o-e)*n;var Ro=6,Xa=7,Xu=[.9,1.02,1.08,1.04,.92,.66],X3=.088,$u={full:[0,3,1,4,0,2,5,Ro,Ro,Ro,Ro,Ro,Xa,Xa],light:[0,3,1,4,2,Ro,Ro,Ro,Xa,Xa]},$3=[[0,.045],[.25,.25],[.5,.435],[.75,.58],[.91,.64],[.985,.61],[.99,.52],[.955,.4],[.915,.27],[.87,.135],[.815,.02],[.755,-.045],[.5,-.05],[.25,-.035],[0,-.03]],Z3=[[0,.02],[.25,.065],[.5,.065],[.67,.02],[.755,-.09],[.768,-.23],[.725,-.375],[.635,-.5],[.505,-.59],[.355,-.62],[.215,-.575],[.105,-.45],[.045,-.29],[0,-.11]],ev=(e,o)=>{let n=e.length-1,t=ea(n-1e-6,ta(0,o*n)),a=Math.floor(t),r=t-a,i=c=>e[ta(0,ea(n,c))];return[0,1].map(c=>{let h=i(a-1)[c],d=i(a)[c],m=i(a+1)[c],A=i(a+2)[c];return .5*(2*d+(m-h)*r+(2*h-5*d+4*m-A)*r*r+(3*d-h-3*m+A)*r*r*r)})};function tv(e,o,n){let t=ev(o?Z3:$3,n),a=(c,h)=>ta(0,1-Zu(n-c)/h),r=ta(0,ea(1,(t[0]-.35)/.3)),i=1;return e===1&&(i+=o?.13*a(.5,.09):.1*a(.34,.07)-.05*a(.46,.12)),e>=2&&e<=4&&(i+=r*(o?.022*Ys(n*pl*11)+(e===2?0:.1*a(.5,.06)):.016*Ys(n*pl*14)+.055*a(.41,.05)-.045*a(.56,.1))),e===5&&(i-=o?.05:.03*a(.4,.2)),[t[0]*i,t[1]*i]}function ov(e){let o={pos:[],nor:[],part:[],ink:[],index:[]},n={pos:[],nor:[],part:[],ink:[],index:[]},t=(i,c,h,d,m)=>(i.pos.push(...c),i.nor.push(...h),i.part.push(...d),i.ink.push(...m),i.pos.length/3-1);e.forEach((i,c)=>{let h=c*7%10/10,d=(A,s)=>A.forEach(([f,l,p,g,B],w)=>{let x=A[ta(0,w-1)],E=A[ea(A.length-1,w+1)],y=-(E[1]-x[1])/(Zu(E[0]-x[0])+1e-6);for(let v=0;v<s;v++){let u=v/s*pl,b=j3(1,y),C=t(o,[l*Ys(u),g+p*ja(u),f],[Ys(u)/b,ja(u)/b,y/b],[c,0,h,i],B);if(w){let I=C-s,S=C-v+(v+1)%s;o.index.push(I,S-s,C,S-s,S,C)}}}),m=(A,s,f)=>A.forEach((l,p)=>{let g=t(o,[l[0]-s,l[1],l[2]],[0,1,0],[c,0,h,i],f);t(o,[l[0]+s,l[1]+s,l[2]],[0,1,0],[c,0,h,i],f),p&&o.index.push(g-2,g-1,g,g-1,g+1,g)});if(i<6){let A=X3*Xu[i],s=[[.3,.28,.24],[.22,.2,.1],[.05,.036,.03],[.105,.042,.022],[.15,.075,.03],[.15,.165,.26]][i],f=s.map(p=>p*.42),l=Xu[i];d([[-.03,3e-4,3e-4,0,f],[-.0285,.0026,.0024,0,f],[-.024,.0033,.003,0,f],[-.0205,.0024,.0024,0,f],[-.016,.0044,.0044,4e-4,s],[-.008,.0054,.0052,6e-4,s],[-.001,.004,.004,0,s],[.004,.0032,.0031,0,f],[.014,.0036,.0034,-4e-4,f],[.026,.0026,.0025,-.0012,f],[.035,4e-4,4e-4,-.002,f]].map(([p,g,B,w,x])=>[p*l,g*l,B*l,w*l,x]),8);for(let p of[-1,1]){m([[p*.0014,.002,-.0275],[p*.007,.006,-.0385],[p*.012,.0085,-.048]].map(g=>g.map(B=>B*l)),42e-5*l,[.1,.075,.055]),m([[p*.0118,.0084,-.0476],[p*.013,.009,-.05]].map(g=>g.map(B=>B*l)),.0011*l,[.16,.1,.05]);for(let g of[-.016,-.009,-.003])m([[p*.003,-.003,g],[p*.009,-.004,g-.003],[p*.012,-.013,g-.001]].map(B=>B.map(w=>w*l)),4e-4*l,[.08,.06,.045])}for(let p of[-1,1])for(let g of[1,0]){let w=[.34,.72,1],x=g?5e-4:-.0085,E=t(o,[p*.0028*l,.0016,x*l],[0,1,0],[c,p*(1+g),0,i],[0,0,0]),y=w.map(v=>Array.from({length:27},(u,b)=>{let[C,I]=tv(i,g,b/26).map(R=>R*v),S=.055*ja(ea(1,C)*Ja)+(g?0:.01);return t(o,[p*(.0028*l+C*A),.0016+S*A,x*l-I*A],[-p*.16*Ys(ea(1,C)*Ja),1,0],[c,p*(1+g),v,i],[C,I,b/26])}));for(let v=0;v<26;v++){o.index.push(E,y[0][v],y[0][v+1]);for(let u of[0,1])o.index.push(y[u][v],y[u+1][v],y[u][v+1],y[u][v+1],y[u+1][v],y[u+1][v+1])}}}else if(i===Ro){let A=[.016,.014,.013],s=[.62,.37,.03],f=[.72,.68,.58];d([[-.018,3e-4,3e-4,-.001,A],[-.0172,.0034,.0032,-.001,A],[-.0135,.0043,.0042,-6e-4,A],[-.0112,.004,.004,0,s],[-.0085,.0068,.0066,8e-4,s],[-.0062,.0077,.0075,.001,A],[-.001,.0076,.0074,8e-4,A],[.0015,.0066,.0064,4e-4,s],[.004,.008,.0076,2e-4,s],[.0058,.0085,.0081,0,A],[.011,.0084,.0079,-8e-4,A],[.0128,.0078,.0074,-.0012,f],[.0168,.0052,.005,-.0024,f],[.019,4e-4,4e-4,-.0032,f]],10);for(let l of[-1,1]){m([[l*.0012,.0016,-.0168],[l*.0036,.0052,-.0205],[l*.0052,.0034,-.0238]],45e-5,A),[-.008,-.004,.001].forEach((p,g)=>m([[l*.0045,-.004,p],[l*.0085,-.0075,p+.001+.002*g],[l*.0075,-.0125,p+.003+.003*g]],g===2?.0013:7e-4,g===2?[.42,.22,.02]:A));for(let p of[0,1])a(c,l,p,p?.0125:.0185,p?.0052:.0068,[l*.0052,.0062,p?-.001:-.004],i,.28)}}else{let A=[.1,.3,.06],s=[.02,.2,.52],f=[.012,.022,.03],l=[.03,.16,.12],p=[[-.033,4e-4,4e-4,0,l],[-.032,.0048,.0036,0,l],[-.0285,.0062,.0046,0,l],[-.025,.005,.004,0,l],[-.0238,.0022,.0022,0,f],[-.0215,.0046,.0048,2e-4,A],[-.014,.0062,.0068,8e-4,A],[-.007,.0052,.0056,4e-4,A],[-.003,.0034,.0034,0,f]];for(let g=0;g<=18;g++){let B=g/18;p.push([B*.078,J3(.0032,.0021,B**.6)*(1+.22*ta(0,B-.8)*5),.0024,-.0016*ja(B*Ja*.9)-.004*B*B,g%2?s:g%4?[.016,.11,.3]:f])}p.push([.08,3e-4,3e-4,-.004,f]),d(p,8);for(let g of[-1,1]){m([[g*.001,-.004,.078],[g*.0026,-.0042,.0865]],9e-4,f);for(let B of[0,1])a(c,g,B,.064,B?.0185:.015,[g*.003,.0062,B?-.005:-.015],i,B?-.1:.1)}}});function a(i,c,h,d,m,A,s,f){let l=s===Ro?7:12,p=-1;for(let g=0;g<=l;g++){let B=g/l,w=m*(s===Ro?ja(Ja*(.08+.88*B))**.7:ea(1,.22+3.2*B)**.7*(1-ta(0,(B-.72)/.28)**2.2)**.5*(h?1-.25*B:.78+.22*B)),x=-f*d*B,E=[.38,-.62].map(y=>t(n,[A[0]+c*B*d,A[1]+.04*d*ja(B*Ja),A[2]+x-y*w],[0,1,0],[i,c*(1+h),B,s],[B*d,y*w,y>0?0:1]));p>=0&&n.index.push(p,p+1,E[0],p+1,E[1],E[0]),p=E[0]}}let r=i=>{let c=new et;for(let[h,d,m]of[["position",3,i.pos],["normal",3,i.nor],["part",4,i.part],["ink",3,i.ink]])c.setAttribute(h,new Ke(m,d));return c.setIndex(i.index),c.boundingSphere=new Zt(new te,1e4),c};return{solid:r(o),clear:r(n)}}var nv=e=>`attribute vec4 part; attribute vec3 ink; uniform vec4 flyAt[${e}], flyHow[${e}]; uniform float flyClock; varying vec4 vPart; varying vec3 vInk, vFace, vAt;
vec3 about(vec3 v, vec3 lean, float yaw) { float s = sin(lean.x), c = cos(lean.x); v = vec3(c * v.x - s * v.y, s * v.x + c * v.y, v.z); s = sin(lean.y); c = cos(lean.y); v = vec3(v.x, c * v.y - s * v.z, s * v.y + c * v.z); s = sin(yaw); c = cos(yaw); return vec3(c * v.x + s * v.z, v.y, c * v.z - s * v.x); }
void main() {
  int k = int(part.x + .5); vec4 a = flyAt[k], h = flyHow[k]; vec3 p = position, n = normal; vPart = part; vInk = ink;
  if (part.y != 0.) {
    float side = sign(part.y), hind = abs(part.y) - 1., up = h.z * (1. - .07 * hind), x = abs(p.x), root = .003, back = 0.;
    if (part.w > 5.5) { float bee = step(part.w, 6.5); up = mix(.10, .16 + mix(.34, .75, bee) * sin(flyClock * mix(47., 131., bee) + part.x * 2. + hind * mix(1.4, .4, bee)), h.z); back = bee * (1. - h.z) * 1.05; }
    float out_ = x - root, s = sin(back), c = cos(back), y0 = p.y, z = p.z; p.x = c * out_; p.z = z + s * out_; float t = sin(up), u = cos(up); x = p.x; p = vec3(side * (root + x * u - (y0 - .0016) * t), .0016 + x * t + (y0 - .0016) * u, p.z); x = abs(n.x) * sign(n.x * side); n = vec3(side * (x * u - n.y * t), x * t + n.y * u, n.z);
  }
  p = about(p * h.w, h.xyz, a.w) + a.xyz; vFace = about(n, h.xyz, a.w); vAt = p; vec4 e = viewMatrix * vec4(p, 1.); gl_Position = h.w < .01 ? vec4(2., 2., 2., 1.) : projectionMatrix * e;
}`,ed=`const vec3 SUN = vec3(.840, .242, .485);
vec3 daylight(vec3 n, float thin) { float d = dot(n, SUN); return vec3(1.02, .88, .68) * (max(d, 0.) * .85 + thin * max(-d, 0.) * .62 + .10) + vec3(.34, .42, .50) * (.62 + .38 * n.y); }`,rv=`float wpSpot(vec2 q, vec2 at, vec2 r, float px) { float d = length((q - at) / r); return 1. - smoothstep(1. - px / r.x, 1. + px / r.x, d); }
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
}`,av=`varying vec4 vPart; varying vec3 vInk, vFace, vAt; ${ed}
${rv}
void main() { vec3 n = normalize(vFace), look = normalize(cameraPosition - vAt), c; vec3 wide = fwidth(vInk); float thin = 0.;
  if (part_wing(vPart.y)) { float back = step(dot(n, look), 0.); c = wingPaint(vPart.w, vInk.xy, vPart.z, vInk.z, abs(vPart.y) - 1., back, max(wide.x, wide.y)); if (back > .5) n = -n; thin = vPart.w < 1.5 ? .85 : .40; }
  else { c = vInk; float nap = pow(1. - max(dot(n, look), 0.), 2.); c += (c * .8 + .012) * nap; if (vPart.w > 6.5) c += vec3(.05, .09, .10) * pow(max(dot(n, normalize(look + SUN)), 0.), 24.) * 4.; }
  gl_FragColor = vec4(c * daylight(n, thin), 1.);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`.replace("part_wing(vPart.y)","abs(vPart.y) > .5"),sv=`varying vec4 vPart; varying vec3 vInk, vFace, vAt; ${ed}
void main() { vec3 n = normalize(vFace), look = normalize(cameraPosition - vAt); if (dot(n, look) < 0.) n = -n; float px = max(fwidth(vInk.x), fwidth(vInk.y)), t = vPart.z, bee = step(vPart.w, 6.5), x = vInk.x, y = vInk.y, hold = 1. - smoothstep(.0006, .0016, px);
  float lead = 1. - smoothstep(.03, .07, vInk.z), trail = smoothstep(.96, .99, vInk.z), rib = 1. - smoothstep(.00022, .00045 + px, abs(y - .0012 - .10 * x * (1. - bee))), rib2 = 1. - smoothstep(.0002, .0004 + px, abs(y + .0022 + .06 * x)), cell = 0.; vec2 g = vec2(x / .0031 + .5 * mod(floor(y / .0023), 2.), y / .0023), f = abs(fract(g) - .5); cell = smoothstep(.40, .47, max(f.x, f.y)) * hold * (1. - bee);
  float vein = clamp(max(max(lead, trail * .5), max(max(rib, rib2) * .8, cell * .55)), 0., 1.), mark = (1. - bee) * step(.80, t) * step(t, .875) * step(vInk.z, .24); vec3 film = mix(vec3(.60, .66, .62), vec3(.78, .60, .28), (1. - bee) * (.35 + .4 * t)), c = mix(film, vec3(.045, .036, .028), max(vein, mark)); float shine = pow(max(dot(n, normalize(look + SUN)), 0.), 22.) + .25 * pow(1. - max(dot(n, look), 0.), 3.);
  float a = clamp(mix(.16, .17, bee) + vein * mix(.50, .22, bee) + mark * .7 + shine * .55, 0., .92); gl_FragColor = vec4(c * daylight(n, .8) + shine * vec3(.9, .85, .7), a);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`;function td({scene:e,phone:o=!1}){let n=o?$u.light:$u.full,t=n.length,a=Array.from({length:t},()=>new xt),r=Array.from({length:t},()=>new xt),i={value:0},{solid:c,clear:h}=ov(n),d={flyAt:{value:a},flyHow:{value:r},flyClock:i},m=(p,g,B)=>{let w=new ke(p,new zt({uniforms:d,vertexShader:nv(t),fragmentShader:g,side:nt,fog:!1,...B}));return w.frustumCulled=!1,w.visible=!1,w.matrixAutoUpdate=!1,e.add(w),w},A=m(c,av,{}),s=m(h,sv,{transparent:!0,depthWrite:!1});A.name="insects",s.name="insect_wings",s.renderOrder=3;let f=p=>n.flatMap((g,B)=>(p==="butterfly"?g<6:g===p)?[B]:[]);function l(p,g,B,w,x,E,y,v,u=1){a[p].set(g,B,w,x),r[p].set(E,y,v,u)}return{mesh:A,wings:s,roll:n,of:f,pose:l,at:a,how:r,clock:i,held:!1,away:p=>{r[p].w=0},show(){A.visible=r.some(p=>p.w>0),s.visible=n.some((p,g)=>p>=Ro&&r[g].w>0)}}}var iv=e=>Math.min(1,Math.max(0,e));function Jo(e){let o=iv(e);return o*o*(3-2*o)}function od(e,o,n,t,a=.02){let r=n-a;if(!e||r<-.05||r>.055)return n;let i=(o-e.x0)/e.cw-.5,c=(t-e.z0)/e.ch-.5,h=Math.floor(i),d=Math.floor(c),m=e.N;if(h<2||h>=m-3||d<2||d>=m-3)return n;let A=i-h,s=c-d,f=0;for(let p=0,g=h-2+m*(d-2);p<6;p++,g+=m){let B=p===0?1-s:p===1?4-3*s:p===2?6-2*s:p===3?4+2*s:p===4?1+3*s:s,w=e.h;f+=B*((1-A)*w[g]+(4-3*A)*w[g+1]+(6-2*A)*w[g+2]+(4+2*A)*w[g+3]+(1+3*A)*w[g+4]+A*w[g+5])}let l=f/256-n;return n+Math.max(-.011,Math.min(.011,l))*Jo((.054-r)/.035)*Jo((r+.05)/.031)*Jo((.036-Math.abs(l))/.02)}function I0(e,o){let n=Math.sqrt(Math.min((e-10.75)**2+(o-15.08)**2,(e+8.9)**2+(o+18.1)**2)),t=.57*Math.sin(.63*e+.42*o)+.43*Math.sin(1.37*o-.89*e+1.6);return 1-Jo((n-1.16)/1.81)*(1-.68*Jo((t-.22)/.69))}function nd(e,o){let n=Jo((o-13.55)/1.67),t=10.6-.29*Jo((o-11.45)/2.75)+.06*n;return Math.abs(e-t)-(.27+.13*n)}function rd(e,o){return Math.max(11.85-o,o-15.66,nd(e,o))}function cv(e,o){let n=e<10.45?1.7:4.4,t=Jo((o-12.2)/.9);return nd(e,o)+t*(.085*Math.sin(2.7*o+n)+.045*Math.sin(6.1*o+2.3*n))-.4*Jo((o-14.05)/1.05)}function ad(e,o){return Jo((o-11.65)/1.3)*Jo((15.7-o)/.45)*(1-Jo(cv(e,o)/.31))}function sd(e){return .02+.0027*Math.sin(.89*e)+.00125*Math.sin(1.53*e+.52)+55e-5*Math.sin(.49*e+2.2)}var pt={centre:[-7.8418,-19.7945],axis:[.537,-.84358],end:[2.516,.335],middle:.576,mooring:[2.54,.562]},gl=`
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
`,vl=gl+`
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
`,id=`float sandCove(vec2 q){
  float radius=min(length(q-vec2(10.75,15.08)),length(q+vec2(8.9,18.1)));
  float bare=.57*sin(.63*q.x+.42*q.y)+.43*sin(1.37*q.y-.89*q.x+1.6);
  return 1.-smoothstep(1.16,2.97,radius)*(1.-.68*smoothstep(.22,.91,bare));
}
`,C0=`${id}float turfRim(vec2 q,float y,float some){
  float h=y-.02; if(h>.115)return 1.;
  float d=max(0.,(.5-groundMask(coastPoint(q)).a)*16.); if(d>1.64&&h>.025)return 1.;
  float inset=mix(d,max(h*24.,0.),.36), lip=smoothstep(-.27,.27,inset-.10-.43*sandCove(q))*smoothstep(.10,.66,inset)+.26*(gpNoise(q*2.6+9.)-.5)+.12*(gpNoise(q*7.)-.5);
  return smoothstep(.46,.60,lip+.10*(some-.5));
}
`,cd=`
${vl}
uniform float uSea, uBankTime;
${id}vec3 paintBank(vec3 c,vec3 p,float px){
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
`;var{sin:Oo,cos:kr,PI:yl,min:lv,max:fv,abs:wl,hypot:ld,sqrt:Ad}=Math,$a=2*yl,Av=(e,o,n)=>e+(o-e)*n,S0=[36,52],kn=.02,El=[{at:[-14.6,-14.2],r:1.5,pads:7},{at:[23.2,20.6],r:1.3,pads:5}],uv=[[10.75,15.08,2.5],[-8.9,-18.1,2.4]],dv=(e,o)=>{let n=e-pt.centre[0],t=o-pt.centre[1];return wl(n*pt.axis[0]+t*pt.axis[1])<5.5&&wl(t*pt.axis[0]-n*pt.axis[1])<2.4},fd=[-.72,-.17];function ud(e){let o=5190,n=()=>(o=Math.imul(o,1664525)+1013904223>>>0)/4294967296,t=[];for(let a of El){let r=[];for(let i=0;i<9e3&&r.length<a.pads;i++){let c=n()*$a,h=a.r*Ad(n()),d=a.at[0]+kr(c)*h*1.25,m=a.at[1]+Oo(c)*h,A=n()*$a,s=n(),f=e(d,m);if(f==null||f<fd[0]||f>fd[1]||uv.some(([p,g,B])=>ld(d-p,m-g)<B)||dv(d,m))continue;let l=.085+.085*s**1.3;r.some(p=>ld(p[0]-d,p[2]-m)<.98*(p[3]+l))||r.push([d,f,m,l,A,s])}t.push(...r)}return{pads:t}}function dd(e,{level:o,time:n},t=!1){let a=ud(e).pads,r=[],i=[],c=[],h=[],d=t?16:22,m=(p,g,B)=>(r.push(...p),i.push(g[0],g[1]),c.push(...B),r.length/3-1);for(let[p,,g,B,w,x]of a){let E=x>.82?.02:.004,y=[0,.5,.86,1],v=r.length/3;y.forEach((u,b)=>{for(let C=0;C<=d;C++){let I=w+.2+($a-.4)*C/d,S=1+.03*Oo(I*5+x*30)+.02*Oo(I*9),R=B*u*(b?S:0),T=b?1:0;m([p+kr(I)*R*T,kn+.007+E*u**4*(1+.5*Oo(I*3+x*9))+.0025*u*u*Oo(I*4+x*20),g+Oo(I)*R*T],[p,g],[x*.9,(I-w)/$a,u])}});for(let u=0;u<y.length-1;u++)for(let b=0;b<d;b++){let C=v+u*(d+1)+b;u&&h.push(C,C+1,C+d+1),h.push(C+1,C+d+2,C+d+1)}}let A=a.filter((p,g)=>g%4===1&&p[5]<.8);A.forEach(([p,,g,B,w,x],E)=>{let y=w+3,v=p+kr(y)*B*1.05,u=g+Oo(y)*B*1.05,b=.07+.02*(x*7.3%1),C=E%4===3?.55:1;if([[5,1,.16,.024,1],[7,.94,.42,.021,2],[6,.74,.78,.017,2],[5,.5,1.12,.012,2]].forEach(([S,R,T,z,k],Q)=>{for(let D=0;D<S;D++){let M=w+(D+Q*.37)/S*$a,_=b*R,H=Av(1.35,T,C),U=kr(M),q=Oo(M),W=r.length/3;for(let N=0;N<=3;N++)for(let O=-1;O<=1;O++){let X=N/3,ee=z/.024*.3*b*Oo(yl*lv(1,.12+X*.8))**.8*(N===3?.1:1)*O,ne=_*Oo(H)*X+_*.22*X*X-_*.16*(1-wl(O))*Oo(yl*X);m([v+U*(_*kr(H)*X+.006)-q*ee,kn+.012+.004*Q+ne,u+q*(_*kr(H)*X+.006)+U*ee],[p,g],[k+x*.9,O,X])}for(let N=0;N<3;N++)for(let O=0;O<2;O++){let X=W+N*3+O;h.push(X,X+1,X+3,X+1,X+4,X+3)}}}),C===1)for(let S=0;S<14;S++){let R=S*2.4,T=.004+.016*Ad(S/14),z=kr(R),k=Oo(R),Q=kn+.03+.014*(1-S/20),D=r.length/3;m([v+z*T*.5-k*.002,kn+.018,u+k*T*.5+z*.002],[p,g],[3,0,0]),m([v+z*T*.5+k*.002,kn+.018,u+k*T*.5-z*.002],[p,g],[3,0,0]),m([v+z*T*1.3,Q,u+k*T*1.3],[p,g],[3,0,1]),h.push(D,D+1,D+2)}});let s=new et;s.setAttribute("position",new Ke(r,3)),s.setAttribute("floats",new Ke(i,2)),s.setAttribute("made",new Ke(c,3)),s.setIndex(h),s.computeVertexNormals();{let p=s.attributes.normal;for(let g=0;g<p.count;g++)p.getY(g)<0&&p.setXYZ(g,-p.getX(g),-p.getY(g),-p.getZ(g))}let f=new Rt({side:nt});f.name="water_lilies",f.customProgramCacheKey=()=>"water-lilies",f.onBeforeCompile=p=>{Object.assign(p.uniforms,{lilyLevel:o,lilyTime:n}),p.vertexShader=`attribute vec2 floats; attribute vec3 made; uniform float lilyLevel, lilyTime; varying vec3 vLily;
`+p.vertexShader.replace("#include <begin_vertex>",`vec3 transformed = position; vLily = made;
      { vec2 arm = position.xz - floats; float a = lilyTime * .62 + floats.x * 1.9 + floats.y * 1.3; transformed.y += lilyLevel - ${kn.toFixed(3)} + .0016 * sin(a * 1.7) + dot(arm, vec2(sin(a), cos(a * .83))) * .018; transformed.xz += .012 * vec2(sin(a * .57), cos(a * .43)); transformed = mix(transformed, vec3(floats.x, ${(kn-.05).toFixed(3)}, floats.y), smoothstep(${S0[0].toFixed(1)}, ${S0[1].toFixed(1)}, distance(cameraPosition.xz, floats))); }`),p.fragmentShader=`varying vec3 vLily;
`+p.fragmentShader.replace("#include <color_fragment>",hv)};let l=new ke(s,f);return l.name="water_lilies",l.userData.pads=a.length,l.userData.flowers=A.length,s.computeBoundingSphere(),l}var xl={toward:[-.866,-.5],run:1.02};function hd(e,{level:o},n=!1){let t=n?9:14,a=[],r=[],i=[];for(let[m,,A,s,f]of ud(e).pads){let l=fv(.03,kn-e(m,A)),p=l*xl.run;for(let[g,B,w,x,E,y]of[[-.012,-.008,1.02,1.2,0,.34],[xl.toward[0]*p,xl.toward[1]*p,.84,1.1+.35*l,l/1.33,.52*Math.exp(-l*.9)]]){let v=a.length/3,u=m+g,b=A+B,C=(I,S,R)=>{a.push(u+kr(S)*s*I,kn+.0035,b+Oo(S)*s*I),r.push(E,R)};C(0,0,y);for(let[I,S]of[[w*.82,y],[w*x,0]])for(let R=0;R<t;R++)C(I,f+R/t*$a,S);for(let I=0;I<t;I++){let S=v+1+I,R=v+1+(I+1)%t;i.push(v,R,S,S,R,S+t,R,R+t,S+t)}}}let c=new et;c.setAttribute("position",new Ke(a,3)),c.setAttribute("shade",new Ke(r,2)),c.setIndex(i),c.computeBoundingSphere();let h=new zt({uniforms:{lilyLevel:o},transparent:!0,depthWrite:!1,fog:!1,side:nt,vertexShader:`attribute vec2 shade; uniform float lilyLevel; varying float vShade; void main() { vec3 p = position; p.y += lilyLevel - ${kn.toFixed(3)}; float far = distance(cameraPosition.xz, p.xz); vShade = shade.y * (1. - smoothstep(${(S0[0]*.7).toFixed(1)}, ${S0[0].toFixed(1)}, far)); p.xz += (cameraPosition.xz - p.xz) * shade.x / (shade.x + max(.05, cameraPosition.y - p.y)); gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.); }`,fragmentShader:`varying float vShade; void main() { gl_FragColor = vec4(.010, .034, .040, vShade);
      #include <colorspace_fragment>
    }`}),d=new ke(c,h);return d.name="lily_shade",d.renderOrder=2,d}var hv=`
{ float kind = floor(vLily.x + .0001), id = (vLily.x - kind) / .9; vec3 c;
  if (kind < .5) { float k = vLily.z, a = vLily.y * 6.28318, foot = fwidth(vLily.z), near = 1. - smoothstep(.05, .20, foot); float vein = abs(fract(vLily.y * 17. + .5) - .5) * 2.; vein = smoothstep(.16 + .10 * k, .02, vein) * smoothstep(.05, .3, k); float web = smoothstep(.30, .0, abs(fract(k * 7. + .25 * sin(a * 17.)) - .5)) * .3 * smoothstep(.2, .6, k);
    c = mix(vec3(.062, .170, .040), vec3(.185, .330, .070), fract(id * 7.31)); c = mix(c, vec3(.340, .390, .090), .55 * step(.86, fract(id * 13.7))); c *= .84 + .22 * k + .10 * sin(a * 3. + id * 20.); c = mix(c, c * 1.55 + .015, vein * .62 * near + web * near * .4); c = mix(c, vec3(.300, .110, .045), .70 * smoothstep(.90, 1., k + .03 * sin(a * 6. + id * 40.))); c = mix(c, vec3(.330, .245, .070), .6 * smoothstep(.55, .9, sin(a * 2. + id * 31.) * sin(k * 5. + id * 17.)));
    if (!gl_FrontFacing) c = mix(c, vec3(.260, .090, .060), .0); }
  else if (kind < 1.5) { c = mix(vec3(.360, .420, .190), vec3(.880, .760, .700), smoothstep(.05, .7, vLily.z)); }
  else if (kind < 2.5) { c = mix(vec3(.860, .610, .520), vec3(.960, .930, .850), smoothstep(.0, .55, vLily.z)); c *= .93 + .07 * sin(vLily.y * 14.) * (1. - smoothstep(.1, .4, fwidth(vLily.y))); c *= mix(.72, 1.06, smoothstep(.0, .5, vLily.z)); }
  else c = mix(vec3(.760, .370, .030), vec3(.980, .720, .110), vLily.z);
  diffuseColor.rgb = c; }
`;var js=.02,bl=new te(14,0,0),Za={c:new te(31.3,11.5,-3.2),r:3.4,y0:8.5,y1:14.5};function md(e){let o=e>>>0;return()=>{o=o+1831565813>>>0;let n=o;return n=Math.imul(n^n>>>15,n|1),n^=n+Math.imul(n^n>>>7,n|61),((n^n>>>14)>>>0)/4294967296}}var es=(e,o,n)=>{let t=Math.min(1,Math.max(0,(n-e)/(o-e)));return t*t*(3-2*t)};function mv(e,o={},{side:n=nt,blending:t=O1}={}){return new zt({uniforms:{uColor:{value:new tt},uColor2:{value:new tt},uAlpha:{value:1},uT:{value:0},...o},vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`uniform vec3 uColor, uColor2; uniform float uAlpha, uT; varying vec2 vUv;
      void main(){ vec2 p = vUv; float aa = fwidth(p.x) + fwidth(p.y); vec4 o = vec4(0.); ${e}
        o.a *= uAlpha; if (o.a < 0.02) discard; gl_FragColor = o;
        #include <colorspace_fragment>
      }`,transparent:!0,depthWrite:!1,side:n,blending:t,fog:!1})}function pd({scene:e,camera:o,groundY:n,still:t=!1,lightTier:a=!1,wind:r=null,seed:i=Math.random()*1e9|0}){let c=md(i),h=(V,Z)=>V+(Z-V)*c(),d=0,m=new te,A=new te;function s(V,Z,se=.7){o.getWorldDirection(m),m.y=0,m.lengthSq()<1e-6&&m.set(0,0,-1),m.normalize();let he=Math.atan2(m.x,m.z)+(c()-.5)*se,ue=h(V,Z);return new te(o.position.x+Math.sin(he)*ue,0,o.position.z+Math.cos(he)*ue)}let f=td({scene:e,phone:a}),l=f.of("butterfly").map(V=>({id:V,ph:c()*10,pos:new te,vel:new te,goal:null,rest:0,h:.85,yaw:c()*6.28,perch:null,sat:0,stay:0,open:1,shown:!1})),p=[],g={x0:-14,x1:38,z0:-20,z1:18},B=()=>!1;function w(V,Z,se){for(let he=0;he<30;he++){let ue=V?new te(V.x+h(-se,se),0,V.z+h(-se,se)):new te(h(g.x0,g.x1),0,h(g.z0,g.z1));if(!(V&&Math.hypot(ue.x-V.x,ue.z-V.z)<Z)&&n(ue.x,ue.z)>.25&&!B(ue.x,ue.z))return ue}return null}let x=!1,E=!1,y=h(15,35);function v(V){let Z=l[0],se=V?new te(V.x,0,V.z):w(s(5,8,.3),0,1.5);return se?(Z.pos.set(se.x,n(se.x,se.z)+Z.h,se.z),Z.goal=w(se,1,3),E=!0,!0):!1}let u=(V,Z)=>(V[0]-Z[0])**2+(V[1]-Z[1])**2+(V[2]-Z[2])**2;function b(V,Z){let se=p.filter(he=>he[3]>1&&!l.some(ue=>ue!==V&&ue.perch&&u(ue.perch,he)<.06));return se.length?(V.perch=Z||se[Math.floor(c()*se.length)],V.sat=0,V.stay=h(9,26),!0):!1}function C(V,Z,se,he){let ue=V.perch,Re=A.set(ue[0]-V.pos.x,0,ue[2]-V.pos.z),Me=Re.length(),We=ue[1]+.012;if(V.sat){V.sat+=Z,V.pos.lerp(A.set(ue[0],We,ue[2]),Math.min(1,Z*5));let st=.16+1.3*es(-.1,.75,Math.sin(se*.55)+.35*Math.sin(se*1.9));V.open+=(st-V.open)*Math.min(1,Z*3.2),(V.sat>V.stay||o.position.distanceToSquared(V.pos)<.12)&&(V.perch=null,V.rest=0,V.goal=w(V.pos,2,6)||w()||V.goal,V.vel.set(0,0,.6))}else{let st=Math.min(1.1,.25+Me*.9),Bt=Math.atan2(Re.z,Re.x)+Math.min(1,Me)*(.8*Math.sin(se*.9)+.5*Math.sin(se*2.3));V.vel.lerp(A.set(Math.cos(Bt)*st,0,Math.sin(Bt)*st),Math.min(1,Z*4)),Me<.25?(V.pos.x+=(ue[0]-V.pos.x)*Math.min(1,Z*3.5),V.pos.z+=(ue[2]-V.pos.z)*Math.min(1,Z*3.5)):V.pos.addScaledVector(V.vel,Z);let at=We+Math.min(.7,Me*.6)+.06*Math.sin(se*3.1)*Math.min(1,Me);V.pos.y+=(at-V.pos.y)*Math.min(1,Z*3),V.vel.lengthSq()>1e-4&&Me>.12&&(V.yaw=Math.atan2(-V.vel.x,-V.vel.z)),V.open=.22+1.02*(.5+.5*Math.sin(se*24)),Me<.02&&Math.abs(We-V.pos.y)<.02&&(V.sat=.001)}f.pose(V.id,V.pos.x,V.pos.y,V.pos.z,V.yaw,.03*Math.sin(se*1.3),V.sat?.22:.1,V.open,he)}let I=f.of(Ro).map(V=>({id:V,from:null,to:null,t0:0,fly:1,hold:1,ph:c()*9,yaw:0}));function S(V){let Z=V.to||p[Math.floor(c()*p.length)],se=null;for(let he=0;he<14;he++){let ue=p[Math.floor(c()*p.length)],Re=u(ue,Z);Re>.004&&!I.some(Me=>Me.to===ue)&&(!se||Re<u(se,Z)&&c()<.85)&&(se=ue)}V.from=Z,V.to=se||Z,V.t0=d,V.fly=.7+Math.sqrt(u(V.from,V.to))/.85,V.hold=h(1.2,5)}function R(){if(!p.length||t&&!T){I.forEach(V=>f.away(V.id));return}for(let V of I){(!V.to||d-V.t0>V.fly+V.hold)&&S(V);let Z=Math.min(1,(d-V.t0)/V.fly),se=es(0,1,Z),he=Math.sin(Z*Math.PI),ue=d*1.7+V.ph,Re=[0,1,2].map(st=>V.to[st]-V.from[st]),Me=Z>=1,We=Me?.9*Math.sin(ue*.8):0;if(Z<.85&&Re[0]*Re[0]+Re[2]*Re[2]>1e-4){let st=Math.atan2(-Re[0],-Re[2]);V.yaw+=Math.atan2(Math.sin(st-V.yaw),Math.cos(st-V.yaw))*.12}f.pose(V.id,V.from[0]+Re[0]*se+.05*he*Math.sin(ue*3.1),V.from[1]+Re[1]*se+.012+he*(.07+.05*Math.sin(ue*2.3)),V.from[2]+Re[2]*se+.05*he*Math.cos(ue*2.7),V.yaw+We,.1*he*Math.sin(ue*3.1),Me?.35+.08*Math.sin(ue*4):-.12,Me?0:1)}}let T=!1;function z(V){if(x||(x=!0,l.forEach(Z=>{let se=w();se&&(Z.pos.set(se.x,n(se.x,se.z)+.85,se.z),Z.goal=w(se,2,8))})),t&&!E){l.forEach(Z=>f.away(Z.id));return}if(!t&&d>=y){let Z=l[Math.floor(c()*l.length)],se=w(s(4,9,.5),0,1.5);se&&(Z.goal=se),y=d+h(30,70)}l.forEach((Z,se)=>{if(!Z.goal)return;let he=d+Z.ph,ue=!t||Z===l[0]||Z.stay>1e5?1:0;if(Z.perch){C(Z,V,he,ue);return}let Re=A.set(Z.goal.x-Z.pos.x,0,Z.goal.z-Z.pos.z),Me=Re.length();if(Me<.6&&(Z.rest+=V,Z.rest>h(.5,3))){if(p.length&&c()<.3&&b(Z))return;Z.goal=c()<.75?w(Z.pos,2,7)||Z.goal:w()||Z.goal,Z.rest=0}let We=Math.atan2(Re.z,Re.x)+1.1*Math.sin(he*.9)+.6*Math.sin(he*2.3+se),st=(Me<.6?.35:1.1)*(.75+.35*Math.sin(he*3.1));if(Z.vel.lerp(new te(Math.cos(We)*st,0,Math.sin(We)*st),Math.min(1,V*3)),B(Z.pos.x,Z.pos.z)){let Ut=w();Ut&&(Z.pos.set(Ut.x,n(Ut.x,Ut.z)+Z.h,Ut.z),Z.goal=w(Ut,2,8)||Ut)}else B(Z.pos.x+Z.vel.x*V,Z.pos.z+Z.vel.z*V)?(Z.vel.multiplyScalar(-.6),Z.goal=w(Z.pos,2,7)||w()||Z.goal):Z.pos.addScaledVector(Z.vel,V);B(Z.goal.x,Z.goal.z)&&(Z.goal=w(Z.pos,2,7)||w()||Z.goal);let Bt=Math.sin(he*24)*(Math.sin(he*.7+se)>-.55?1:.12),at=n(Z.pos.x,Z.pos.z);!(at>.1)&&Z.goal&&(Z.goal=w(Z.pos,0,4)||w()),Z.pos.y+=(Math.max(at,.02)+Z.h+.3*Math.sin(he*.8+se)+.08*Bt-Z.pos.y)*Math.min(1,V*4),Z.vel.lengthSq()>1e-6&&(Z.yaw=Math.atan2(-Z.vel.x,-Z.vel.z)),Z.open=.22+1.02*(.5+.5*Bt),f.pose(Z.id,Z.pos.x,Z.pos.y,Z.pos.z,Z.yaw,.15*Math.sin(he*1.7),.12,Z.open,ue)})}let k=f.of(Xa).map(V=>({id:V,pos:new te,yaw:0,from:new te,to:new te,t0:0,hold:0})),Q=null,D=h(8,18);function M(){o.getWorldDirection(m);let V=El.filter(({at:[Z,se]})=>{let he=Z-o.position.x,ue=se-o.position.z,Re=Math.hypot(he,ue);return Re>2&&Re<24&&(he*m.x+ue*m.z)/Re>.3});if(V.length){let{at:[Z,se]}=V[Math.floor(c()*V.length)];return new te(Z,js,se)}for(let Z=0;Z<24;Z++){let se=s(3,16,1.1),he=n(se.x,se.z);if(he>-.25&&he<.18)return se.y=Math.max(he,js),se}return null}function _(V){let Z=V||M();if(!Z)return!1;let se=c()<.6?1:2;return Q={t0:d,dur:h(26,48),c:Z,n:se},k.forEach((he,ue)=>{he.from.set(Z.x+h(-1,1),Z.y+h(.9,1.4),Z.z+h(-1,1)),he.to.copy(he.from),he.t0=d,he.hold=h(.6,2),he.pos.copy(he.from),ue>=se&&f.away(he.id)}),!0}function H(){if(!Q){!t&&d>=D&&!_()&&(D=d+10);return}let V=d-Q.t0;if(V>Q.dur){Q=null,k.forEach(Z=>f.away(Z.id)),D=d+h(14,40);return}k.forEach((Z,se)=>{if(se>=Q.n)return;let he=(d-Z.t0)/.45;if(he>=1&&d-Z.t0>.45+Z.hold){Z.from.copy(Z.pos);let We=Q.c;Z.to.set(We.x+h(-2.2,2.2),0,We.z+h(-2.2,2.2)),Z.to.y=Math.max(n(Z.to.x,Z.to.z),js)+h(.85,1.5),V>Q.dur-2&&(Z.to.y+=6),Z.t0=d,Z.hold=h(.5,2.2)}let ue=es(0,1,Math.min(1,he));Z.pos.lerpVectors(Z.from,Z.to,ue),Z.pos.y+=.02*Math.sin(d*7+se);let Re=Z.to.clone().sub(Z.from);if(Re.lengthSq()>1e-6){let We=Math.atan2(-Re.x,-Re.z);Z.yaw+=Math.atan2(Math.sin(We-Z.yaw),Math.cos(We-Z.yaw))*.2}let Me=he>0&&he<1?Math.sin(he*Math.PI):0;f.pose(Z.id,Z.pos.x,Z.pos.y,Z.pos.z,Z.yaw,.12*Math.sin(d*2.1+se)*(1-Me),-.3*Me,1,Math.max(0,Math.min(1,V/.8,(Q.dur-V)/.8)))})}let U=Ju({scene:e,camera:o,rand:c}),q=h(4,7),W=new lo,N=new je,O=new te(10,js+.4,0),X=(V,Z)=>{let se=n(V,Z);return se===0||se<-.2},ee=[0,1,2,3,4,5,6,7].map(V=>[7*Math.cos(V*Math.PI/4),7*Math.sin(V*Math.PI/4)]),ne=[10.75,15.08],oe=V=>X(V.x,V.z)&&Math.hypot(V.x-ne[0],V.z-ne[1])>20&&ee.every(([Z,se])=>n(V.x+Z,V.z+se)<.05),L=V=>[0,1,2,3,4,5,6,7].some(Z=>{let se=Z*Math.PI/4;return[11,16,21].some(he=>n(V.x+Math.cos(se)*he,V.z+Math.sin(se)*he)>.05)});function F(){for(let V=0;V<80;V++){let Z=new te(h(-40,62),js+.4,h(-38,48)),se=Z.distanceTo(o.position);if(W.containsPoint(Z)&&se>8&&se<O.distanceTo(o.position)+4&&oe(Z)&&L(Z))return Z}for(let V=0;V<24;V++){let Z=s(12,40,.8);if(oe(Z))return Z}return null}function J(V){o.updateMatrixWorld(),N.multiplyMatrices(o.projectionMatrix,o.matrixWorldInverse),W.setFromProjectionMatrix(N);let Z=V||F();if(!Z)return!1;let se=c()<.35?1:c()<.55?2:3,he=[Z];for(let ue=1;ue<se;ue++)he.push(c()<.45?he[ue-1]:F()||he[ue-1]);return U.school(he)}let j=!1;function K(V){if(j=V,V)for(let Z of[...U.fishes,...Object.values(U.parts).flat().map(se=>se.mesh)])Z&&(Z.visible=!1)}function G(V){j||(U.update(V),!U.active&&!t&&d>=q&&(q=d+(J()?h(12,22):2)))}let P=`
    vec2 q = (p - .5) * 2.;
    float d = abs(q.x) / (.55 * (1. - q.y * q.y) + .001);
    o.a = (1. - smoothstep(1. - aa * 4., 1. + aa * 4., d)) * step(abs(q.y), .98);
    o.rgb = uColor * (.85 + .3 * (1. - abs(q.x))) * (1. - .25 * (1. - smoothstep(.0, .06, abs(q.x))));`,Y=Array.from({length:5},()=>{let V=mv(P),Z=new ke(new Qn(.13,.21),V);return Z.visible=!1,e.add(Z),{l:Z,m:V,st:null}}),ae=h(4,10);function ie(V){let Z=Y.find(Re=>!Re.st);if(!Z)return;let se=h(0,Math.PI*2),he=Za.r*Math.sqrt(c()),ue=V||new te(Za.c.x+Math.cos(se)*he,h(Za.y0,Za.y1),Za.c.z+Math.sin(se)*he);Z.st={t0:d,p0:ue.clone(),fall:h(.55,.85),sway:h(.25,.5),per:h(1.3,2.2),ph:h(0,6),spin:h(2,5),drift:new Te(h(.15,.45),h(-.15,.15)),landed:-1},Z.m.uniforms.uColor.value.set(c()<.6?"#7d9a3c":c()<.5?"#b7a640":"#a7863a"),Z.l.visible=!0,Z.l.position.copy(ue)}function re(){!t&&d>=ae&&(o.position.distanceTo(Za.c)<70&&ie(),ae=d+h(6,16)),Y.forEach(V=>{let Z=V.st;if(!Z)return;let se=d-Z.t0;if(Z.landed<0){let he=Z.p0.y-Z.fall*se,ue=Z.p0.x+Z.drift.x*se+Z.sway*Math.sin(se*6.283/Z.per+Z.ph),Re=Z.p0.z+Z.drift.y*se+Z.sway*.6*Math.cos(se*6.283/Z.per+Z.ph),Me=n(ue,Re)+.03;V.l.position.set(ue,Math.max(he,Me),Re),V.l.rotation.set(se*Z.spin,se*Z.spin*.7+Z.ph,.9*Math.sin(se*6.283/Z.per+Z.ph)),he<=Me&&(Z.landed=d,V.l.rotation.set(-Math.PI/2+h(-.3,.3),0,h(0,6)))}else{let he=(d-Z.landed)/6;V.m.uniforms.uAlpha.value=1-es(.5,1,he),he>1&&(V.st=null,V.l.visible=!1,V.m.uniforms.uAlpha.value=1)}})}let fe=1.45;function Ae(){let V=[],Z=[],se=[],he=[],ue=[],Re=$e=>new tt($e),Me=Re("#f3f4f2"),We=Re("#a4adb5"),st=Re("#e9bd3c"),Bt=Re("#1c1c1c");function at($e,Qt,co,Ot){return V.push($e[0],$e[1],$e[2]),Z.push(Qt.r,Qt.g,Qt.b),se.push(co),he.push(Ot[0],Ot[1],Ot[2]),V.length/3-1}function an($e,Qt,co,Ot,Pt,In,Lo=12,Cn=10,Sa=0){let ji=V.length/3;for(let Sn=0;Sn<=Cn;Sn++){let ct=Sn/Cn*Math.PI,yo=Math.cos(ct),Er=Math.sin(ct);for(let Ma=0;Ma<=Lo;Ma++){let Hs=Ma/Lo*Math.PI*2,Qa=Er*Math.cos(Hs),cn=Er*Math.sin(Hs),l3=typeof In=="function"?In(Qa,cn,yo):In,H1=1-Sa*Math.max(0,-yo);at([Qa*Ot*H1,Qt+cn*Pt*H1,$e+yo*co],l3,-9,[Qa/Ot,cn/Pt,yo/co].map((f3,fw,A3)=>f3/Math.hypot(...A3)))}}for(let Sn=0;Sn<Cn;Sn++)for(let ct=0;ct<Lo;ct++){let yo=ji+Sn*(Lo+1)+ct,Er=yo+Lo+1;ue.push(yo,Er,yo+1,yo+1,Er,Er+1)}}an(0,0,.26,.062,.06,($e,Qt)=>Qt>.35&&Math.abs($e)<.85?We:Me,12,10,.45),an(.265,.04,.06,.042,.045,($e,Qt,co)=>co>.2&&Qt>.25&&Math.abs($e)>.55&&Math.abs($e)<.85?Bt:Me,8,6),an(.345,.03,.05,.012,.016,st,6,5);{let $e=V.length/3,Qt=[0,1,0];at([0,.012,-.18],Me,-9,Qt),at([-.065,.006,-.33],Me,-9,Qt),at([.065,.006,-.33],Me,-9,Qt),at([0,.006,-.315],Me,-9,Qt),ue.push($e,$e+1,$e+3,$e,$e+3,$e+2)}let Ut=fe/2,Mo=.36,Fs=$e=>$e<Mo?.06+.04*$e/Mo:.1-.62*($e-Mo),Yi=$e=>$e<Mo?-.12+.005*$e/Mo:-.115-.3*($e-Mo);for(let $e of[1,-1]){let Qt=V.length/3,co=14;for(let Ot=0;Ot<=co;Ot++){let Pt=.05+(Ut-.05)*Ot/co,In=Fs(Pt),Lo=Yi(Pt),Cn=Math.max(0,(Pt-(Ut-.16))/.16),Sa=Lo+(In-Lo)*Math.pow(Cn,1.5)*.92;at([$e*Pt,.03,In],Me,$e*Pt,[0,1,0]),at([$e*Pt,.03,Sa],Me,$e*Pt,[0,1,0])}for(let Ot=0;Ot<co;Ot++){let Pt=Qt+2*Ot;ue.push(Pt,Pt+1,Pt+2,Pt+1,Pt+3,Pt+2)}}for(let $e=0;$e<ue.length;$e+=3){let[Qt,co,Ot]=[ue[$e],ue[$e+1],ue[$e+2]];if(se[Qt]===-9)continue;let Pt=V[co*3]-V[Qt*3],In=V[co*3+2]-V[Qt*3+2],Lo=V[Ot*3]-V[Qt*3],Cn=V[Ot*3+2]-V[Qt*3+2];In*Lo-Pt*Cn<0&&(ue[$e+1]=Ot,ue[$e+2]=co)}let sn=new et;return sn.setAttribute("position",new Ke(V,3)),sn.setAttribute("color",new Ke(Z,3)),sn.setAttribute("span",new Ke(se,1)),sn.setAttribute("normal",new Ke(he,3)),sn.setIndex(ue),sn.boundingSphere=new Zt(new te,1),sn}let Be=`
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
        vWing = 1.; vSpan = s / ${(fe/2).toFixed(3)};
        float zl = s < WRIST ? 0.06 + 0.04 * s / WRIST : 0.10 - 0.62 * (s - WRIST);
        float zt = s < WRIST ? -0.12 + 0.005 * s / WRIST : -0.115 - 0.30 * (s - WRIST);
        vChord = clamp((zl - p.z) / max(zl - zt, 0.01), 0., 1.);
      }
      vN = normalize(mat3(modelMatrix) * n);
      gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0);
    }`,ye=`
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
    }`,xe=Ae(),Ie=5,Ee=new zt({uniforms:{uArm:{value:.1},uHand:{value:-.1},uSun:{value:new te(.84,.24,.485).normalize()}},vertexShader:Be,fragmentShader:ye,side:nt,fog:!1}),ce=new Yt;ce.visible=!1,e.add(ce);let le=Array.from({length:Ie},()=>{let V=Ee.clone(),Z=new ke(xe,V);return Z.frustumCulled=!1,ce.add(Z),{g:Z,m:V,r:0,w:0,ph:0,y:0,beat:0,bout:-1e9,boutLen:0,flapPh:c()*6.28}}),ge=null,Qe=h(6,12),Le=new te,Ge=new te,we=new te,Ve=new te,Se=new te,Fe=new te,$=new je,pe=new te(0,1,0),Ce=new $t,Oe=new te(0,0,1);function ze(){o.getWorldDirection(m),m.y=0,m.lengthSq()<1e-6&&m.set(0,0,-1),m.normalize();let V=bl.clone().sub(o.position).setY(0);V.lengthSq()<1&&V.copy(m),V.normalize();let Z=new te(-V.z,0,V.x),se=bl.clone().addScaledVector(V,h(80,110)).addScaledVector(Z,h(-5,15)).setY(0),he=c()<.35,ue=bl.clone().addScaledVector(Z,he?h(2,16):h(24,34)).addScaledVector(V,h(-8,8)).setY(0),Re=2+Math.floor(c()*(Ie-2)),Me=se.distanceTo(ue),We=Z.clone().multiplyScalar(.12).addScaledVector(V,-1).normalize(),st=h(3.4,4.4),Bt=h(5,9);ge={t0:d,n:Re,from:se,mid:ue,L1:Me,on:We,speed:st,hold:Bt,h0:h(12,16),h1:h(9,13),dur:Bt+3+(Me+60)/st},le.forEach((at,an)=>{at.g.visible=an<Re,at.r=h(5,10),at.w=(c()<.75?1:-1)*h(6.5,8.5)/at.r,at.ph=h(0,6.28),at.y=h(-2,2),at.bout=d+h(0,6),at.boutLen=h(1.6,3.2),at.off=[h(-6,6),h(-6,6)]}),ce.visible=!0}function ht(V,Z,se){let he=Z-ge.hold,ue=.3*Z+(he<=0?0:he<6?ge.speed*he*he/12:ge.speed*(he-3)),Re=ue<ge.L1?ge.from.clone().lerp(ge.mid,ue/ge.L1):ge.mid.clone().addScaledVector(ge.on,ue-ge.L1),Me=Math.min(1,ue/ge.L1),We=ge.h0+(ge.h1-ge.h0)*Me*Me*(3-2*Me),st=V.ph+V.w*Z;return se.set(Re.x+V.off[0]+V.r*Math.cos(st),We+V.y+.8*Math.sin(Z*.4+V.ph),Re.z+V.off[1]+V.r*Math.sin(st))}function rt(){if(!ge)if(!t&&d>=Qe)ze();else return;let V=d-ge.t0;if(V>ge.dur){ge=null,ce.visible=!1,Qe=d+h(25,50);return}for(let Z=0;Z<ge.n;Z++){let se=le[Z];ht(se,V,se.g.position),ht(se,V-.1,Le),ht(se,V+.1,Ge),Fe.subVectors(Ge,Le).multiplyScalar(5),we.copy(Ge).add(Le).addScaledVector(se.g.position,-2).multiplyScalar(100),$.lookAt(Fe,Se,pe),se.g.quaternion.setFromRotationMatrix($),Ve.setFromMatrixColumn($,0),se.g.quaternion.multiply(Ce.setFromAxisAngle(Oe,-Math.atan2(we.dot(Ve),9.8))),se.g.scale.setScalar(Math.min(1.5,Math.max(1,se.g.position.distanceTo(o.position)/90))),d>se.bout+se.boutLen&&(se.bout=d+h(3,9),se.boutLen=h(1.4,3));let he=es(se.bout,se.bout+.3,d)*(1-es(se.bout+se.boutLen-.3,se.bout+se.boutLen,d)),ue=(d-se.bout)*2.6*6.283+se.flapPh,Re=Math.sin(ue);se.m.uniforms.uArm.value=.13+.03*Math.sin(d*.7+Z)+he*.48*Re,se.m.uniforms.uHand.value=-.22+he*(.3*Math.sin(ue-.7)-.05)}}for(let V of[f.mesh,f.wings])V.userData.soon=!0;function St(V){U.setRipples(V)}let mt=null,it=!1;function Mt(){let V=o.position,Z=(!t||it)&&!j&&V.x>6&&V.x<39&&V.y<9&&Math.abs(V.z)<18;if(!mt&&Z){let se=md(361),he=[];for(let Re=0;Re<(a?44:92);Re++){let Me=12+17*se(),We=15*se()-8,st=n(Me,We);st>.2&&he.push(Me,st+.33,We)}if(!he.length)return;let ue=new et;ue.setAttribute("position",new Ke(he,3)),ue.computeBoundingSphere(),ue.boundingSphere.radius+=2.5,mt=new xA(ue,new zt({uniforms:{seconds:{value:d}},transparent:!0,depthWrite:!1,vertexShader:`uniform float seconds; varying float light;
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
          }`})),mt.name="meadow_seeds",e.add(mt)}mt&&(mt.visible=Z,mt.material.uniforms.seconds.value=d)}function Gt(V){f.held||(f.clock.value=d%512,z(V),R(),H(),f.show())}function io(V){t||(d+=V),Mt(),Gt(V),G(t?0:V),re(),rt()}function de(V,Z){V==="seeds"?(it=!0,Mt()):V==="butterflies"?v(Z&&new te(...Z)):V==="bees"?T=!0:V==="settle"?l.forEach((se,he)=>{let ue=p.filter(Re=>Re[3]>1)[he*9+3];ue&&(E=!0,se.goal=new te(...ue),se.pos.set(ue[0],ue[1]+.012,ue[2]),se.yaw=he*2.1,b(se,ue),se.sat=.001,se.stay=1e6,se.pos.y=ue[1])}):V==="dragonflies"?_(Z&&new te(...Z)):V==="fish"?J(Z&&new te(...Z)):V==="leaf"?ie(Z&&new te(...Z)):V==="flock"&&ze()}function Ze(V){d+=V,Mt(),Gt(V),G(V),re(),rt()}return{update:io,show:de,step:Ze,setRipples:St,setQuiet:K,setKeepOut(V){B=V},setPerches(V){p=V},insects:f,get t(){return d},leap:U,parts:{flies:l,darters:k,bees:I,fish:U.fish,leaves:Y,flock:ce}}}function Bl(e,o){if(!o)return!1;let{x:n,y:t,z:a}=e.position,r=o(n,a);return r>.04&&t-r>.8&&t-r<4.4}var Js=new te;function pv(e,o,n){let{x:t,y:a,z:r}=e;if(a<Math.max(.04,n(t,r))+.68)return!1;if(!o)return!0;let i=o.trunk;if(i&&Math.hypot(t-i.x,r-i.z)<(a>i.top-3?6.8:i.r+.35))return!1;for(let c of o.lines){let h=c.bx-c.ax,d=c.bz-c.az,m=Dt.clamp(((t-c.ax)*h+(r-c.az)*d)/(h*h+d*d||1),0,1);if(Math.hypot(t-c.ax-h*m,r-c.az-d*m)<c.r+.35)return!1}for(let{inv:c,bb:h}of o.boxes)if(Js.copy(e).applyMatrix4(c),Js.x>h.min.x&&Js.x<h.max.x&&Js.z>h.min.z&&Js.z<h.max.z)return!1;return!0}function gd(e,o,n,t,a){if(!Bl(e,o))return null;let r=e.position,i=e.getWorldDirection(new te);if(Math.abs(i.y)>.78)return null;let c=Dt.clamp(i.y*2.6,-.66,.52);i.setY(0).normalize();let h=new te(-i.z,0,i.x),d=[[-9,9,2.2],[-4,6,.82],[-1.4,4,.18],[.32,3.2,-.15],[2.45,1.7,.13],[3,-.4,.69],[1.7,-2.6,.94],[-1.6,-2.8,.51],[-3,.2,-.04],[-2.3,2.6,-.4],[.15,3.8,.03],[2.5,4.6,.88],[5.7,6.5,2.1],[13,15,4.6]],m=[[-8,.5,2.1],[-5,3.4,.85],...d.slice(2,12),[5.4,4.6,2.1],[9,1,3.8]],A=[[-6,8,1.7],[-2.3,5.2,.54],[0,3.3,-.08],[2.8,3.5,.21],[3.6,5,.91],[2.4,6.4,.69],[.15,5.6,-.4],[-2.8,5.2,.15],[-8,10,3.3]];for(let s of[d,m,A])for(let f of[t,-t]){let l=s.map(([E,y,v])=>r.clone().addScaledVector(i,y*a).addScaledVector(h,E*f*a).setY(r.y+c+v)),p=new EA(l),g=p.getLength(),B=Math.ceil(g/.22),w=!0,x=new te;for(let E=0;E<=B;E++)if(p.getPointAt(E/B,x),x.distanceTo(r)<2.25||!pv(x,n,o)){w=!1;break}if(w)return{curve:p,length:g,kind:s===A?"skim":"orbit"}}return null}function vd(e,o){let n=[],t=[],a=new te,r=s=>.6436*(s.x+1.75)-.7654*(s.z+4.387),i=-1/0;if(e.traverse(s=>{if(!s.isMesh||!s.geometry.attributes.position?.array)return;let f=s.material?.name||"";if(f===o.materials.roofPaint1||f===o.materials.roofPaint2){s.updateWorldMatrix(!0,!1);let l=s.geometry.attributes.position,p=s.matrixWorld,g=p.elements,B=g[1]===0&&g[9]===0;if(n.push({p:l,world:p,upright:B}),B)for(let w=0;w<l.count;w++)i=Math.max(i,l.getY(w)*g[5]+g[13]);else for(let w=0;w<l.count;w++)i=Math.max(i,a.fromBufferAttribute(l,w).applyMatrix4(p).y)}else f.startsWith(o.prefixes.houseChimney)&&(s.updateWorldMatrix(!0,!1),t.push(r(new lt().setFromObject(s).getCenter(a))))}),!Number.isFinite(i))return null;let c=[],h=[],d=i-.08,m=1/0,A=-1/0;for(let{p:s,world:f,upright:l}of n){let p=f.elements;for(let g=0;g<s.count;g++){if(l&&s.getY(g)*p[5]+p[13]<=d||(a.fromBufferAttribute(s,g).applyMatrix4(f),a.y<=d))continue;let B=r(a);c.push({x:a.x,y:a.y,z:a.z,a:B}),m=Math.min(m,B),A=Math.max(A,B)}}for(let s=m+.8;s<=A-.8;s+=.3){if(t.some(g=>Math.abs(g-s)<1))continue;let f=new te,l=0,p=-1/0;for(let g of c)Math.abs(g.a-s)>=.06||(f.add(g),p=Math.max(p,g.y),l++);l&&h.push(f.divideScalar(l).setY(p))}return{spots:h,yaw:Math.atan2(.7654,.6436)}}var gv=new te(.84,.24,.485).normalize(),oa=1.9,Tn=(e,o,n)=>e+(o-e)*n,Ct=(e,o,n)=>{let t=Math.min(1,Math.max(0,(n-e)/(o-e)));return t*t*(3-2*t)},vv=`varying vec3 vN, vL, vW; varying vec2 vUv;
  void main(){ vL = position; vUv = uv; vN = normalize(mat3(modelMatrix) * normal); vec4 w = modelMatrix * vec4(position, 1.); vW = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }`,xv=`uniform vec3 uKey, uCol, uCol2; uniform int uMode; uniform float uBlink; varying vec3 vN, vL, vW; varying vec2 vUv;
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
  }`;function $n(e,o=0,n=e){return new zt({uniforms:{uKey:{value:gv},uCol:{value:new tt(e)},uCol2:{value:new tt(n)},uMode:{value:o},uBlink:{value:0}},vertexShader:vv,fragmentShader:xv,side:nt})}function yv(){let e=[[0,-10,0,15],[9,-12,4,25],[16,-13,11,33],[23,-14,20,37],[29,-16,30,39],[35,-18,40,40],[41,-20,50,40],[47,-22,61,39],[53,-23,73,38],[59,-24,85,35],[65,-24,97,32],[72,-23,109,28],[79,-21,121,22],[88,-18,129,15],[97,-14,133,8],[106,-9,127,0],[113,-5,113,-5]],o=[0,.065,.22,.44,.68,.86,1,.86,.68,.44,.22,.065],n=[],t=[],a=[],r=o.length;for(let c=0;c<e.length-1;c++){let h=e[c],d=e[c+1],m=d[2]-h[2],A=d[3]-h[3],s=Math.hypot(m,A);for(let f of[0,.21,.54,.82,1]){let l=h[0]+f*(d[0]-h[0]),p=h[1]+f*(d[1]-h[1]),g=Math.sin(f*Math.PI),B=Ct(6,14,c),w=(1-g)*(.75+3.5*B),x=h[2]+f*m+w*A/s,E=h[3]+f*A-w*m/s,y=Math.min(1,(c+f)/2,(16-c-f)/1.5);for(let v=0;v<r;v++){let u=o[v],b=v<=r/2,C=Math.sin(Math.PI*u),I=(b?1:-1)*5.2*Math.sqrt(C)*(1-u)**2,S=4.4*C+I+g*(.58+B*.41)*u,R=3.2*Math.sin(l*.042)-.034*l,T=Ct(.82,1,u)*(.5-f)*(.04+.21*B),z=n.length/3;if(n.push((l+(x-l)*u+m*T)*.001,(R+y*S)*.001,(p+(E-p)*u+A*T)*.001),t.push(c+f,u),f>0){let k=v===r-1?z-v:z+1;a.push(z-r,k-r,z,z,k-r,k)}}}}let i=new et;return i.setAttribute("position",new Ke(n,3)),i.setAttribute("uv",new Ke(t,2)),i.setIndex(a),i.computeVertexNormals(),i.boundingSphere=new Zt(new te,.16),i}var wv=`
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
  }`;function Ev(){let e=new Qn(1,1,16,5),o=e.attributes.position,n=e.attributes.uv;for(let t=0;t<o.count;t++){let a=2*n.getX(t)-1,r=n.getY(t),i=.051+.009*Math.abs(a)-.002*Math.cos(8*Math.PI*a);o.setXYZ(t,a*(.011+.011*r),.004*a*a-.003*r*(1-r),r*i)}return e.computeVertexNormals(),e}function bv(){let e=[],o=[],n=[];for(let a of[-1,1])for(let r=0;r<=20;r++){let i=r/20,c=Math.sqrt(1-(2*i-1)**2)*(1.22-.71*i);for(let h=0;h<=10;h++){let d=h/5-1,m=-.032+.105*i,A=d*c*.68+.21-.24*i,s=Math.max(.035*Math.sqrt(Math.max(0,1-(m/.062)**2)),.028-.021*i*i)+.0048*c*(1-d*d);e.push(a*s*Math.cos(A),s*Math.sin(A),m),o.push(i,h/10);let f=o.length/2-1;r&&h&&n.push(f-12,f-1,f,f-12,f,f-11)}}let t=new et;return t.setAttribute("position",new Ke(e,3)),t.setAttribute("uv",new Ke(o,2)),t.setIndex(n),t.computeVertexNormals(),t}function xd({scene:e,camera:o,groundY:n,obstacles:t,visitsAllowed:a=()=>!0,still:r=!1,seed:i=Math.random()*1e9|0}){let c=i>>>0,h=()=>{c=c+1831565813>>>0;let ce=c;return ce=Math.imul(ce^ce>>>15,ce|1),ce^=ce+Math.imul(ce^ce>>>7,ce|61),((ce^ce>>>14)>>>0)/4294967296},d=(ce,le)=>ce+(le-ce)*h(),m="#f4b410",A="#ffe39b",s=new Yt,f=new Yt,l=new Yt,p=new Yt;s.add(f);let g=new ke(new r0(1,28,20),$n(m,1,A));g.scale.set(.034,.034,.062),f.add(g),f.position.set(0,.05,0),l.position.set(0,.028,-.048),f.add(l);let B=new ke(new r0(1,24,18),$n(m,2));B.scale.set(.028,.027,.03),l.add(B);let w=new ke(new $c(.0095,.02,16),$n("#e9ab88",6));w.rotation.x=-Math.PI/2,w.position.set(0,-.003,-.036),l.add(w);let x=[];for(let ce of[-1,1]){let le=new ke(new r0(.0063,18,14),$n("#0b0908",5));le.position.set(ce*.0205,.004,-.0148),l.add(le),x.push(le)}let E=new ke(bv(),$n(m,7));f.add(E);let y=yv(),v=$n(m,3),u=new xt;v.uniforms.uPose={value:u},v.vertexShader=wv;let b=[-1,1].map(ce=>{let le=new ke(y,v);return le.position.set(ce*.016,.011,-.015),le.scale.x=ce,f.add(le),le});p.position.set(0,.008,.05),f.add(p),p.add(new ke(Ev(),$n("#111",4)));let C=$n("#a98478"),I=new Os(.0013,.0022,1,6).translate(0,.5,0).rotateX(-Math.PI/2),S=$n("#2a2220"),R=[-1,1].map(ce=>{let le=new ke(new Os(.0024,.0028,.032,6),C);le.position.set(ce*.012,.016,.002),s.add(le);for(let[ge,Qe]of[[-.42,.017],[0,.02],[.42,.017],[Math.PI,.013]]){let Le=new ke(I,C);Le.scale.set(1,1,Qe),Le.position.set(0,-.0145,0),Le.rotation.set(0,ge+ce*.08,0,"YXZ");let Ge=new ke(new $c(.0011,.004,5).rotateX(-Math.PI/2-.35),S);Ge.position.set(0,-2e-4,-1),Ge.scale.set(1,1,1/Qe),Le.add(Ge),le.add(Le)}return le});s.scale.setScalar(oa),s.visible=!1,e.add(s);function T(ce,le,ge=0){let Qe=le*ce,Le=Ct(-.28,.92,ge)*ce;u.set(ce,Qe,(-.13-.46*ge-.17*le)*ce,Le);for(let Ge of b)Ge.visible=ce>.002;E.scale.x=1-.32*Ct(.04,.61,ce),E.visible=ce<.65}let z=null,k=[],Q=0;function D(ce){z={...ce,p:ce.c.clone()}}function M(ce,le){k=ce.map(ge=>ge.clone().setY(ge.y+_)),Q=le}let _=(.0022-.0015)*oa+3e-4;function H(ce){let le=z.bins.reduce((Qe,Le)=>Math.abs(Le.a-ce)<Math.abs(Qe.a-ce)?Le:Qe,z.bins[0]),ge=Math.max(...z.bins.filter(Qe=>Math.abs(Qe.a-le.a)<=.07).map(Qe=>Qe.y));return z.c.clone().addScaledVector(z.along,le.a).addScaledVector(z.front,le.f).setY(ge+_)}let U=()=>{let ce=z.bins.map(le=>le.a);return[Math.min(...ce)+.15,Math.max(...ce)-.15]},q=0,W="away",N={},O=d(18,35),X=!1,ee=new te,ne=new te,oe=(ce,le,ge,Qe,Le)=>Le.set(0,0,0).addScaledVector(ce,(1-Qe)*(1-Qe)).addScaledVector(le,2*Qe*(1-Qe)).addScaledVector(ge,Qe*Qe),L=()=>Math.atan2(-z.front.x,-z.front.z);function F(ce,le,ge,Qe,Le){let Ge=le.clone().lerp(ce,.45);Ge.y=Math.max(le.y,ce.y)+1,W="in",N={t0:q,fromYaw:N.yaw,look:N.look,tilt:N.tilt,dur:Le,from:ce.clone(),ctrl:Ge,spot:le,yaw:ge,where:Qe,crouch:Qe==="roof"?.22:0},s.visible=!0}function J(){if(!z)return!1;let[ce,le]=U(),ge=H(d(ce,le)),Qe=z.front.clone().applyAxisAngle(new te(0,1,0),d(-1.2,1.2)),Le=ge.clone().addScaledVector(Qe,d(14,20));return Le.y+=d(3,6),F(Le,ge,L()+d(-.6,.6),"bench",d(2.6,3.4)),!0}function j(ce,le,ge){W="perch",N={t0:q,dur:ge==="roof"?d(120,240):d(9,16),spot:ce.clone(),yaw:le,where:ge,hop:null,nextAct:q+d(.4,1),look:0,lookTo:0,tailK:0,tilt:0,tiltTo:0}}function K(){let ce=k[Math.floor(h()*k.length)].clone();F(N.spot,ce,Q+(h()<.5?0:Math.PI)+d(-.4,.4),"roof",d(2.4,3))}function G(){let ce=N.spot.clone().sub(o.position).setY(0).normalize().applyAxisAngle(new te(0,1,0),d(-.8,.8)),le=N.spot.clone().addScaledVector(ce,d(24,32));le.y+=d(5,9);let ge=N.spot.clone().lerp(le,.35);ge.y=N.spot.y+.6,W="out",N={t0:q,fromYaw:N.yaw,look:N.look,tilt:N.tilt,dur:d(2.8,3.6),from:N.spot.clone(),ctrl:ge,to:le,crouch:.22}}function P(ce){let le=ce/N.crouch;f.rotation.z=0;let Qe=Math.atan2(N.from.x-N.ctrl.x,N.from.z-N.ctrl.z)-N.fromYaw;s.rotation.y=N.fromYaw+Math.atan2(Math.sin(Qe),Math.cos(Qe))*Ct(0,1,le),s.position.copy(N.from);for(let Le of R)Le.visible=!0;s.position.y-=.02*Math.sin(le*Math.PI),f.rotation.set(.42-.35*le,0,0),l.rotation.set(-.38*(1-le),N.look*(1-le),N.tilt*(1-le)),p.rotation.set(-.05+.1*le,0,0),T(.55*le,.65*le)}function Y(ce,le,ge,Qe){let Le=(ce+.12)%.62,Ge=ce*Math.PI*2*5/.62+.82,we=Ct(0,.12,Le)*(1-Ct(.414,.55,Le)),Ve=N.crouch?1-Ct(0,.065,ce):0,Se=Qe?Ct(.825,.91,le):0,Fe=Qe?Ct(.94,1,le):0,$=(ce-.825*N.dur)*30,pe=Tn(Tn(Math.sin(Ge),.65,Ve),.56+.43*Math.sin($),Se),Ce=Tn(Math.cos(Ge),.43*Math.cos($),Se)*(1-Ve),Oe=Tn(Tn(we,.55,Ve),1,Se)*(1-Fe),ze=W==="visit"?Ct(.18,.235,le)*(1-Ct(.28,.335,le)):0;T(Tn(Oe,.94,ze),Tn(pe,.21,ze),Ce*(1-ze));let ht=.05*Math.sin(2*Math.PI*Le/.62-.78);if(s.position.y+=ht*(1-Se)*Ct(0,.1,ce),ge.lengthSq()>1e-10&&(s.rotation.y=Math.atan2(-ge.x,-ge.z)),Se){let St=N.yaw-s.rotation.y;s.rotation.y+=Math.atan2(Math.sin(St),Math.cos(St))*Ct(.845,.984,le)}let rt=Tn(.05-.13*(1-we),.86-.44*Fe,Se);f.rotation.set(rt,0,0),p.rotation.set(Tn(.05,.33-.38*Fe,Se),0,0),p.scale.x=1+.43*Se*(1-Fe);for(let St of R)St.visible=Qe&&le>.902;l.rotation.set((-.65+.27*Fe)*Se,0,0)}let ae=7,ie=0,re=new te,fe=new te,Ae=new te;function Be(){let ce=gd(o,n,t,h()<.5?1:-1,d(.93,1.13));return ce?(W="visit",N={...ce,t0:q,dur:ce.length/d(4.7,5.7),dodge:0},s.visible=!0,!0):!1}function ye(ce,le){let ge=Math.min(1,ce/N.dur),Qe=N.curve,Le=ge+.034*Math.sin(4*Math.PI*ge);Qe.getPointAt(Le,s.position),Qe.getPointAt(Math.max(0,Le-.018),re),Qe.getPointAt(Math.min(1,Le+.018),fe),ne.subVectors(fe,re).normalize(),re.subVectors(s.position,re).normalize(),fe.sub(s.position).normalize();let Ge=Dt.clamp(2.3*(re.z*fe.x-re.x*fe.z),-.8,.8),we=Math.hypot(o.position.x-s.position.x,o.position.z-s.position.z),Ve=(1-Ct(.9,2.3,we))*Math.max(0,o.position.y+1.7-s.position.y);N.dodge+=(Math.min(2.6,Ve)-N.dodge)*(1-Math.exp(-le*9)),s.position.y+=N.dodge,Y(ce,ge,ne,!1);let Se=Ge*Ct(0,.08,ge)*(1-Ct(.88,1,ge));f.rotation.z=Se,f.rotation.x+=Math.asin(Dt.clamp(ne.y,-.65,.65))*.81,p.rotation.y=.27*Se,p.scale.x=1+.42*Math.abs(Se);let Fe=(1-Ct(3,6,we))*Ct(0,.7,ce);Ae.subVectors(o.position,s.position).normalize(),l.rotation.y=.76*Fe*(ne.z*Ae.x-ne.x*Ae.z),l.rotation.z=-Se*.71,l.rotation.x=-.22*ne.y+Fe*.33*Ae.y,s.scale.setScalar(oa*Ct(0,.075,ge)*(1-Ct(.9,1,ge))),ge>=1&&(s.visible=!1,s.scale.setScalar(oa),W="away",O=q+d(8,17),ae=q+d(50,90))}function xe(ce){if(r||(q+=ce),r&&!X){s.visible=!1;return}if(W==="away"){if(!r&&z&&q>=ae&&q>=ie&&a()&&(ie=q+3,Be())){ye(0,0);return}!r&&q>=O&&!J()&&(O=q+10);return}let le=q-N.t0,ge=(le+.13*Math.sin(.83*le))%4.7,Qe=W==="perch"?Ct(2.33,2.4,ge)*(1-Ct(2.4,2.51,ge)):0;B.material.uniforms.uBlink.value=Qe;for(let Le of x)Le.scale.y=1-.85*Qe;if(W==="visit"){ye(le,ce);return}if(W==="in"){if(le<N.crouch){P(le);return}let Le=Math.min(1,(le-N.crouch)/N.dur),Ge=1-Math.pow(1-Le,1.6);oe(N.from,N.ctrl,N.spot,Ge,ee),oe(N.from,N.ctrl,N.spot,Math.min(1,Ge+.02),ne),ne.sub(ee),s.position.copy(ee),Y(le-N.crouch,Le,ne,!0),Le>=1&&j(N.spot,N.yaw,N.where);return}if(W==="perch"){if(p.scale.x=1,R.forEach(Se=>{Se.visible=!0}),q>=N.nextAct){let Se=h();if(Se<.45)N.lookTo=d(-1,1);else if(Se<.62)N.tiltTo=d(-.45,.45);else if(Se<.85&&!N.hop)if(N.where==="bench"){let Fe=N.spot.clone().sub(z.c).dot(z.along)+d(.1,.22)*(h()<.5?-1:1),[$,pe]=U();Fe>$&&Fe<pe&&(N.hop={t0:q,from:N.spot.clone(),to:H(Fe),turn:h()<.3?Math.PI*(h()<.5?1:-1)*.5:0})}else N.hop={t0:q,from:N.spot.clone(),to:N.spot.clone(),turn:Math.PI*(h()<.5?1:-1)*d(.3,1)};else N.tailK=1;N.nextAct=q+d(.35,1.4)}N.look+=(N.lookTo-N.look)*Math.min(1,ce*14),N.tilt+=(N.tiltTo-N.tilt)*Math.min(1,ce*10),N.tailK=Math.max(0,N.tailK-ce*5);let Le=0,Ge=0;if(N.hop){let Se=(q-N.hop.t0)/.24;Se>=1?(N.spot.copy(N.hop.to),N.yaw+=N.hop.turn,N.hop=null):(s.position.lerpVectors(N.hop.from,N.hop.to,Se),Le=.05*Math.sin(Se*Math.PI),Ge=.35*Math.sin(Se*Math.PI),s.rotation.y=N.yaw+N.hop.turn*Se)}if(N.hop||(s.position.copy(N.spot),s.rotation.y=N.yaw),s.position.y+=Le,f.position.y=.05+.003*Math.sin(q*2.2),T(Ge,.3*Ge),f.rotation.set(.42+.03*Math.sin(q*2.2),0,0),l.rotation.set(-.38+.05*Math.sin(q*1.3),N.look,N.tilt),p.rotation.set(-.05-.45*Math.sin(N.tailK*Math.PI),0,0),!N.hop){let Se=le%8.4,Fe=(ht,rt)=>1-Ct(0,rt,Math.abs(Se-ht)),$=Fe(1.28,.19)+.81*Fe(1.69,.16),pe=Ct(1.9,2.24,Se)*(1-Ct(3.23,3.61,Se)),Ce=Fe(5.28,.45),Oe=pe*(1-Ct(3,14,o.position.distanceTo(N.spot)));Ae.subVectors(o.position,s.position).normalize();let ze=Math.atan2(-Ae.x,-Ae.z)-N.yaw;f.rotation.x-=.91*$,f.position.y-=.01*$,l.rotation.x-=.36*$,l.rotation.y=Tn(l.rotation.y,Dt.clamp(Math.atan2(Math.sin(ze),Math.cos(ze)),-1,1),Oe),l.rotation.z+=.32*pe,p.rotation.x-=.31*$,f.rotation.z=.095*Ce*Math.sin(Se*41),Ce&&T(Ce*(.27+.095*Math.sin(Se*38)),.44)}let we=o.position.distanceTo(N.spot)<(N.where==="roof"?9:3.2),Ve=N.where==="roof"&&le>14&&q>ae&&a()&&Bl(o,n);!r&&!N.hop&&(le>N.dur||we||Ve)&&(N.where==="bench"&&k.length?K():G());return}if(W==="out"){if(le<N.crouch){P(le);return}let Le=Math.min(1,(le-N.crouch)/N.dur),Ge=Math.pow(Le,1.3);oe(N.from,N.ctrl,N.to,Ge,ee),oe(N.from,N.ctrl,N.to,Math.min(1,Ge+.02),ne),ne.sub(ee),s.position.copy(ee),Y(le-N.crouch,Le,ne,!1),s.scale.setScalar(oa*Math.min(1,(1-Le)*6)),Le>=1&&(W="away",s.visible=!1,s.scale.setScalar(oa),O=q+d(45,110),ie=q+5)}}function Ie(ce="perch",le=0){if(X=!0,s.visible=!0,s.scale.setScalar(oa),ce==="visit")return Be()?(N.t0=q-le*N.dur,xe(0),!0):(s.visible=!1,W="away",!1);z&&(ce==="in"?(J(),N.t0=q-le*N.dur):ce==="roof"&&k.length?(j(k[Math.floor(k.length/2)],Q,"roof"),N.dur=1e9):ce==="toroof"?(j(H(0),L()-.5,"bench"),K(),N.t0=q-le*(N.dur+N.crouch)):(j(H(0),L()-.5,"bench"),N.dur=1e9),xe(0))}function Ee(ce){q+=ce,xe(0)}return{update:xe,show:Ie,step:Ee,setPerch:D,setRoof:M,root:s,get state(){return W},get where(){return W==="away"?void 0:N.where||N.kind},get roofSpots(){return k}}}var yd=`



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
`;function M0(e,o){let[n,t]=o.transition,a=Math.max(0,Math.min(1,(e-n)/(t-n)));return e*(1-o.reduction*a*a*(3-2*a))}function Bv(e,o,n){let t=n.originalGround,a=Math.max(0,Math.min(t.N-1,(e-t.x0)/t.cw-.5)),r=Math.max(0,Math.min(t.N-1,(o-t.z0)/t.ch-.5)),i=Math.min(t.N-2,Math.floor(a)),c=Math.min(t.N-2,Math.floor(r)),h=a-i,d=r-c,m=t.h[c*t.N+i],A=t.h[c*t.N+i+1],s=t.h[(c+1)*t.N+i],f=t.h[(c+1)*t.N+i+1];return(m+(A-m)*h)*(1-d)+(s+(f-s)*h)*d}function wd(e,o,n){if(e.userData.terrainProfile===n.version){console.info("terrain: baked profile "+n.version);return}e.updateMatrixWorld(!0);for(let[r,i]of Object.entries(n.offsets)){let c=e.getObjectByName(r);if(!c)throw Error("Missing grounded landmark: "+r);let h=new o.Vector3(0,i,0);if(c.parent){let d=c.parent.matrixWorld.clone().invert();h.applyMatrix3(new o.Matrix3().setFromMatrix4(d))}c.position.add(h)}e.updateMatrixWorld(!0);let t=e.getObjectByName("WEB_island");if(!t)throw Error("Missing island");let a=new o.Vector3;t.traverse(r=>{if(!r.isMesh)return;let i=r.material.name==="WEB_island_mat",c=r.matrixWorld.clone().invert(),h=r.geometry.attributes.position;for(let d=0;d<h.count;d++){if(a.fromBufferAttribute(h,d).applyMatrix4(r.matrixWorld),i)a.y=M0(a.y,n);else{let m=Bv(a.x,a.z,n);a.y+=M0(m,n)-m}a.applyMatrix4(c),h.setXYZ(d,a.x,a.y,a.z)}h.needsUpdate=!0,i&&r.geometry.computeVertexNormals(),r.geometry.computeBoundingBox(),r.geometry.computeBoundingSphere()}),e.userData.terrainProfile=n.version}function Ed(){let e=document.createElement("canvas");e.width=e.height=1152;let o=e.getContext("2d");o.scale(1.5,1.5);let n=366,t=()=>(n=Math.imul(n,1664525)+1013904223>>>0)/4294967296;function a(c,h,d,m,A,s){o.beginPath(),o.moveTo(c,h),o.lineTo(d,m),o.lineWidth=A,o.strokeStyle=s,o.stroke()}function r(c,h,d,m,A){let s=Math.hypot(d-c,m-h),f=(t()-.5)*A*.79;o.save(),o.translate(c,h),o.rotate(Math.atan2(m-h,d-c));let l=g=>f*4*g*(1-g),p=47+t()*24;for(let g of[-1,1]){let B=g<0?1.21:.85,w=A*(.84+.26*t()),x=v=>w*Math.pow(Math.sin(Math.PI*Math.pow(v,.86)),.74)*(1.14-.28*v);o.beginPath(),o.moveTo(0,0);for(let v=1;v<=20;v++){let u=v/20;o.lineTo(u*s,l(u)+g*x(u)*(v%2?.95+t()*.05:1))}o.quadraticCurveTo(s*.5,f*2,-1,0);let E=o.createLinearGradient(0,0,s,0),y=(v,u,b)=>"rgb("+p*B*v+","+p*B*u+","+p*B*b+")";E.addColorStop(0,y(1.34,1.96,1.05)),E.addColorStop(.56,y(1.9,2.36,1.09)),E.addColorStop(1,y(2.55,2.78,1.23)),o.fillStyle=E,o.fill(),o.save(),o.clip();for(let v=0;v<17;v++){let u=t()*.8,b=g*A*t()*.8;a(u*s,l(u)+b,(u+.25)*s,l(u+.25)+b+g*A*.4,.8+t()*5,v%3?"rgba(43,76,58,.18)":"rgba(231,217,96,.4)")}for(let v=1;v<5;v++){let u=v*.15;o.beginPath(),o.moveTo(u*s,l(u)),o.quadraticCurveTo((u+.073)*s,l(u)+g*x(u)*.65,(u+.26)*s,l(u+.26)+g*x(u+.26)),o.lineWidth=.93,o.strokeStyle=g>0?"#9cb85699":"#e1df8899",o.stroke()}o.restore()}o.beginPath(),o.moveTo(-1,0),o.quadraticCurveTo(s*.5,f*2,s*.88,l(.88)),o.strokeStyle="#c6ca6b",o.lineWidth=1.65,o.stroke(),o.restore()}for(let c=0;c<16;c++){o.save(),o.translate(c%4*192,Math.floor(c/4)*192);let h=(t()-.5)*29,d=c%3===0?2:3,m=A=>96+h*Math.sin((186-A)*.018);for(let A=186;A>83;A-=4)a(m(A),A,m(A-4),A-4,2.9,"#826533");for(let A=0;A<d;A++)for(let s of A%2?[1,-1]:[-1,1]){let f=A/(d-1),l=166-66*f-t()*12,p=(1-.24*f)*(.86+.22*t());r(m(l),l,96+s*84*p,l-(18+26*t()+24*f)*p,(17+7*t())*(1-.16*f))}r(m(88),88,70+t()*52,6+t()*12,17+t()*7),o.restore()}let i=new o0(e);return i.anisotropy=2,i.flipY=!1,i.colorSpace=Qo,i.userData.bled=!0,i}var Eo=512,Iv={oak:{ground:"92,79,70",tones:["52,42,36","72,60,52","92,79,70","116,101,89","134,117,103","106,95,92","120,95,72"],knots:[[104,98,15],[432,268,12],[72,384,10]],cracks:[[330,44,300],[390,118,190],[250,168,250],[110,282,240],[330,414,260]]},timber:{ground:"165,140,101",tones:["138,117,83","153,130,93","165,140,101","173,147,107","157,136,99","180,153,112","146,127,92"],knots:[],cracks:[],worn:46,bare:["212,168,121","198,156,112","224,184,138","118,96,68"]}},Cv=[[150,150,330,7,15,.3],[560,90,250,2,4.5,.42],[1700,40,170,.6,1.5,.55]],bd=e=>e-Eo*Math.round(e/Eo);function Sv(e,o){let{ground:n,tones:t,knots:a,cracks:r,worn:i=0,bare:c}=Iv[o],h=756,d=()=>(h=Math.imul(h,1664525)+1013904223>>>0)/4294967296,m=(f,l)=>f+(l-f)*d(),A=(f,l)=>{let p=l;for(let[g,B,w]of a){let x=bd(f-g)/(w*3.4),E=bd(l-B);p+=Math.sign(E||1)*w*1.05*Math.exp(-x*x)*Math.exp(-Math.abs(E)/(w*1.7))}return p},s=(f,l,p)=>{for(let g of[-Eo,0,Eo])for(let B of[-Eo,0,Eo])if(!(f.every(([w,x])=>w+g<-20||x+B<-20)||f.every(([w])=>w+g>Eo+20)||f.every(([,w])=>w+B>Eo+20))){e.beginPath(),f.forEach(([w,x],E)=>e.lineTo(w+g,x+B-l(E)/2));for(let w=f.length-1;w>=0;w--)e.lineTo(f[w][0]+g,f[w][1]+B+l(w)/2*p);e.fill()}};e.fillStyle=`rgb(${n})`,e.fillRect(0,0,Eo,Eo);for(let[f,l,p,g,B,w]of Cv)for(let x=0;x<f;x++){let E=d()*Eo,y=d()*Eo,v=m(l,p),u=m(g,B),b=(d()-.5)*5,C=9;e.fillStyle=`rgba(${t[Math.floor(d()*t.length)]},${(w*m(.55,1)).toFixed(2)})`,s(Array.from({length:C+1},(I,S)=>{let R=E+(S/C-.5)*v;return[R,A(R,y+b*(S/C-.5))]}),I=>u*Math.sin(Math.PI*(.06+.88*I/C))**.6,1)}for(let f=0;f<i;f++){let l=d()*Eo,p=d()*Eo,g=m(40,120),B=m(3,14);for(let w=0;w<26;w++){let x=d()+d()-1,E=d()+d()-1,y=m(10,62)*(1-.5*Math.abs(E)),v=m(.5,1.7),u=l+x*g,b=p+E*B;e.fillStyle=`rgba(${c[Math.floor(d()*c.length)]},${m(.35,.8).toFixed(2)})`,s(Array.from({length:6},(C,I)=>[u+(I/5-.5)*y,b+(d()-.5)*.7]),C=>v*Math.sin(Math.PI*(.08+.84*C/5)),1)}}for(let[f,l,p]of a)for(let g=5;g>0;g--)e.fillStyle=g>1?"rgba(52,41,35,.26)":"rgba(38,30,26,.6)",e.beginPath(),e.ellipse(f+g*.4,l,p*g*.22,p*g*.135,.06,0,7),e.fill();e.fillStyle="rgba(34,27,24,.86)";for(let[f,l,p]of r){let g=0,B=26,w=Array.from({length:B+1},(E,y)=>{let v=f+(y/B-.5)*p;return d()<.34&&(g+=(d()-.5)*3.4),[v,A(v,l+g+(y/B-.5)*9)]}),x=w.map((E,y)=>Math.max(.35,Math.sin(Math.PI*y/B)*m(.8,2.5)));s(w,E=>x[E],1)}}var Il={};function Bd(e){if(Il[e])return Il[e];let o=document.createElement("canvas");o.width=o.height=Eo,Sv(o.getContext("2d"),e);let n=Il[e]=new o0(o);return n.name="painted "+e,n.wrapS=n.wrapT=K1,n.colorSpace=Qo,n}var Id=`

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
`;var Cl={_broot:0,_bmeta:3,_sroot:6,_smeta:9,_leaf_pivot:12,_leaf_axis:15,_leaf_seed:18},Sl=new Map,Xs=(e,o)=>!!(e.attributes[o]||e.userData.treeRows&&o in Cl);function Cd(e,o){let n=e.attributes[o],t=e.userData.treeRows;if(n)return n;if(!t||!(o in Cl))return null;let a=Cl[o],{rows:r,ids:i}=t,c=(h,d)=>r[i.getX(h)*20+a+d];return{count:i.count,getX:h=>c(h,0),getY:h=>c(h,1),getZ:h=>c(h,2)}}function Sd(e,o,n){if(Sl.get(o)?.rows!==n){let a=Math.ceil(n.length/4/1024),r=new Float32Array(1024*a*4);r.set(n);let i=new jo(r,1024,a,Ho,Yr);i.magFilter=i.minFilter=qn,i.needsUpdate=!0,Sl.set(o,{rows:n,uniforms:{uTreeTab:{value:i},uTreeTabW:{value:1024}}})}e.userData.treeTable=o,e.userData.treeRows={rows:n,ids:e.attributes._tree_id}}var Ml=e=>e.userData.treeRows?Sl.get(e.userData.treeTable).uniforms:null;var Zn=[29.507,1.114,-3.097],Md=6.75,Ql=[.96,.94,.87],Rl=e=>{let o=Math.min(1,Math.max(0,(e-5.2)/1.6));return 1-.62*o*o*(3-2*o)},Mv=[["position",Uint16Array,4,8],["normal",Int8Array,4,4]];function Qd(e,o){let n=new DataView(o).getUint32(0,!0),t=JSON.parse(new TextDecoder().decode(new Uint8Array(o,4,n))),a=([A,s])=>new Uint8Array(o,4+n+A,s),r={count:t.count,levels:[]};Mv.forEach(([A,s,,f],l)=>{let p=new Uint8Array(t.count*f);e.decodeVertexBuffer(p,t.count,f,a(t.streams[l])),r[A]=new s(p.buffer)});for(let A of t.levels){let s=new Uint8Array(A[2]*2);e.decodeIndexBuffer(s,A[2],2,a(A)),r.levels.push({index:new Uint16Array(s.buffer),error:A[3]})}let[i,c]=t.box,h=r.position,d=new Float32Array(t.count*3),m=new Float32Array(t.count);for(let A=0;A<t.count;A++){for(let s=0;s<3;s++)d[A*3+s]=i[s]+h[A*4+s]/65535*c[s];m[A]=h[A*4+3]/65535}return{...r,position:d,sky:m}}function Rd(e,o,n){let t=new et,a=new Float32Array(o.count*2),r=new Uint8Array(o.count*4);for(let m=0;m<o.count;m++){let[A,s,f]=[o.position[m*3],o.position[m*3+1],o.position[m*3+2]],l=.095*(s-1.1)+.85*Math.max(0,s-5);a[m*2]=.62*(A-l)-.74*(f-.12*Math.max(0,s-5)),a[m*2+1]=.16*s;for(let p=0;p<3;p++)r[m*4+p]=Math.min(255,Math.round(Ql[p]*Rl(s)*(.42+.62*o.sky[m])*255));r[m*4+3]=255}t.setAttribute("position",new be(o.position,3)),t.setAttribute("normal",new be(o.normal,4,!0)),t.setAttribute("uv",new be(a,2)),t.setAttribute("color",new be(r,4,!0)),t.setAttribute("_tree_id",new be(new Float32Array(o.count),1));let[i,c,h]=o.levels.map(m=>new be(m.index,1));t.setIndex(n?c:i),t.computeBoundingSphere(),t.boundingSphere.radius+=1;let d=new ke(t,e.material);return d.name="The foot of the tree",d.customDepthMaterial=e.customDepthMaterial,d.castShadow=d.receiveShadow=!0,Object.assign(d.userData,{treeBark:!0,keepPainted:!0,lod:{near:n?c:i,far:h,on:"near"},castIndex:n?h:c}),d}var{sin:$s,cos:k0,min:D0,max:T0,abs:zl,hypot:_l,PI:kd,exp:Qv,log:d6,floor:Q0,round:zd}=Math,Ll=(e,o=0,n=1)=>D0(n,T0(o,e)),ts=(e,o,n)=>e+(o-e)*n,kl=1/2048,Tl=[8,12],Td=[.4,.6],Rv=e=>()=>{e=e+1831565813|0;let o=Math.imul(e^e>>>15,1|e);return o=o+Math.imul(o^o>>>7,61|o)^o,((o^o>>>14)>>>0)/4294967296},Zs=(e,o)=>[e[1]*o[2]-e[2]*o[1],e[2]*o[0]-e[0]*o[2],e[0]*o[1]-e[1]*o[0]],Dl=(e,o)=>e[0]*o[0]+e[1]*o[1]+e[2]*o[2],er=e=>{let o=_l(e[0],e[1],e[2])||1;return[e[0]/o,e[1]/o,e[2]/o]};function _d(e,o){let n=new DataView(o).getUint32(0,!0),t=JSON.parse(new TextDecoder().decode(new Uint8Array(o,4,n))),a=new Uint8Array(t.points*8),r=new Uint8Array(t.chains*8);e.decodeVertexBuffer(a,t.points,8,new Uint8Array(o,4+n,t.a)),e.decodeVertexBuffer(r,t.chains,8,new Uint8Array(o,4+n+t.a,t.b));let i=new Int16Array(a.buffer),c=new Uint16Array(r.buffer),h=[],d=0;for(let m=0;m<t.chains;m++){let A=[];for(let s=0;s<c[m*4];s++,d++)A.push([i[d*4]*kl+Zn[0]+1.5,i[d*4+1]*kl+Zn[1]+9,i[d*4+2]*kl+Zn[2],.001*Qv(i[d*4+3]/4096)]);h.push({P:A,row:c[m*4+1],leafy:c[m*4+2]===1,lobe:c[m*4+3]})}return{lobes:t.lobes,rows:t.rows,chains:h}}var R0=er([.84,.242,.485]);function kv(e,o,n,t){let a=Rv(n*7919+17),r=e.P,i=r.length,c=r[i-1],h=Tl[0]+Q0(a()*(Tl[1]-Tl[0]+1)),d=er([(c[0]-o[0])/o[3]**2,(c[1]-o[1])/o[4]**2,(c[2]-o[2])/o[5]**2]),m=a()*6.28;for(let A=0;A<h;A++){let s=A===h-1,f=s?1:ts(.3,1,(A+.3+.5*a())/h),l=D0(f*(i-1),i-1.001),p=Q0(l),g=r[p],B=r[p+1],w=[0,1,2].map(R=>ts(g[R],B[R],l-p)),x=er([B[0]-g[0],B[1]-g[1],B[2]-g[2]]),E=er(Zs(x,zl(x[1])<.9?[0,1,0]:[1,0,0])),y=Zs(E,x),v=m+A*2.39996,u=s?.15:ts(1.15,.7,f),b=er([0,1,2].map(R=>x[R]*.9+(E[R]*k0(v)+y[R]*$s(v))*u+d[R]*.55+(R===1?-.22:0)+(a()-.5)*.25)),C=[0,1,2].map(R=>d[R]*.62+R0[R]*.3+(R===1?.62:0)+(a()-.5)*.85),I=Dl(C,b),S=er(C.map((R,T)=>R-b[T]*I));t({at:w,axis:b,normal:S,long:ts(Td[0],Td[1],a())*(s?1.08:1),cell:Q0(a()*16),seed:a(),bend:ts(.1,.42,a()),fold:ts(.1,.34,a()),out:d})}}var Tv=.58,Dd=er([R0[0],R0[1]+.75,R0[2]]),Dv=(e,o)=>{let n=9;for(let t of o)n=D0(n,_l((e[0]-t[0])/t[3],(e[1]-t[1])/t[4],(e[2]-t[2])/t[5]));return Ll((.9-n)/.34)},zv=(e,o,n)=>{let t=[(e[0]-o[0])/o[3],(e[1]-o[1])/o[4],(e[2]-o[2])/o[5]],a=n?[0,1,2].map(r=>(e[r]-n[r])/Tv):[0,0,0];return Ll(Dl(t,Dd)*.52+Dl(a,Dd)*.86,-1,1)},_v=[[0,14,13],[2,1,12],[4,3,11],[6,5,10],[7,8,9]],Lv=[0,1,2,2,1,3,2,3,4,4,3,5,4,5,6,7,6,8,8,6,5,8,5,9,9,5,10,10,5,3,10,3,11,11,3,1,11,1,12,13,12,14,14,12,1,14,1,0];function Fv({chains:e,lobes:o,rows:n},t=1){let a=[];e.forEach((f,l)=>{f.leafy&&kv(f,o[f.lobe],l,p=>{p.seed<=t&&a.push({...p,row:f.row,lobe:o[f.lobe]})})});let r=new Map;for(let f of a){let l=r.get(f.row)||[0,0,0,0];for(let p=0;p<3;p++)l[p]+=f.at[p];l[3]++,r.set(f.row,l)}for(let f of r.values())for(let l=0;l<3;l++)f[l]/=f[3];let i=a.length,c=new Float32Array(i*45),h=new Int8Array(i*60),d=new Uint16Array(i*30),m=new Uint16Array(i*15),A=new Uint32Array(i*48),s=new Float32Array((n.length+i)*20);return n.forEach((f,l)=>s.set(f,l*20)),a.forEach((f,l)=>{let{at:p,axis:g,normal:B,long:w,cell:x,bend:E,fold:y}=f,v=Zs(g,B),u=n.length+l,b=u*20;s.set(n[f.row],b),s.set(p,b+12),s.set(g,b+15),s[b+18]=f.seed,s[b+19]=T0(-1,zv(p,f.lobe,r.get(f.row))-.95*Dv(p,o));let C=w*.46,I=x%4/4,S=Q0(x/4)/4;for(let R=0;R<5;R++){let T=R/4,z=E*T,k=k0(z),Q=$s(z),D=C*(1-.12*T);for(let M=0;M<3;M++){let _=l*15+_v[R][M],H=M-1,U=zl(H)*y;for(let q=0;q<3;q++)c[_*3+q]=p[q]+w*T*(g[q]*k-B[q]*Q*.55)+v[q]*H*D*k0(y)+B[q]*U*D*.8,h[_*4+q]=zd(Ll((B[q]*k+g[q]*Q)*.92-v[q]*H*y,-1,1)*127);d[_*2]=(I+.004+.121*M)*65535,d[_*2+1]=(S+.246-.242*T)*65535,m[_]=u}}for(let R=0;R<48;R++)A[l*48+R]=l*15+Lv[R]}),{n:i,position:c,normal:h,uv:d,id:m,index:A,table:s}}function Hv({chains:e},o=!1){let n=[],t=[],a=[],r=[],i=[],c=[],h=[],d=[],m=0;for(let A of e){let s=A.P[0][3],f=o?s>.1?9:s>.045?6:s>.016?4:3:s>.1?14:s>.045?9:s>.016?6:3,l=o&&A.leafy?[A.P[0],A.P.at(-1)]:A.P,p=l.length,g=null,B=0;for(let w=0;w<p;w++){let x=l[T0(0,w-1)],E=l[D0(p-1,w+1)],y=er([E[0]-x[0],E[1]-x[1],E[2]-x[2]]);g||(g=zl(y[1])<.9?[0,1,0]:[1,0,0]);let v=er(Zs(y,g)),u=Zs(v,y);g=u,w&&(B+=_l(l[w][0]-l[w-1][0],l[w][1]-l[w-1][1],l[w][2]-l[w-1][2]));for(let b=0;b<=f;b++){let C=b/f*2*kd,I=k0(C),S=$s(C),R=l[w][3]*(s>.045?1+.07*$s(3*C+B*1.7)+.05*$s(5*C-B*2.3):1);for(let T=0;T<3;T++){let z=v[T]*I+u[T]*S;n.push(l[w][T]+z*R),t.push(zd(z*127))}t.push(0),a.push(b/f*2*kd*T0(.05,s)*.97,B*.16),r.push(A.row),i.push(l[w][3]),c.push(36+I*s,9.6+B*1.05+A.row*1.3,S*s)}if(w)for(let b=0;b<f;b++){let C=m+(w-1)*(f+1)+b,I=C+f+1,S=[C,C+1,I,I,C+1,I+1];h.push(...S),s>.02&&d.push(...S)}}m+=p*(f+1)}return{position:Float32Array.from(n),normal:Int8Array.from(t),uv:Float32Array.from(a),id:Uint16Array.from(r),girth:Float32Array.from(i),grain:Float32Array.from(c),near:Uint32Array.from(h),far:Uint32Array.from(d)}}function Ld(e,{keep:o,phone:n}){let t=Fv(e,o),a=Hv(e,n),r=new et,i=new et,c=(h,d,m,A,s=!1)=>h.setAttribute(d,new be(m,A,s));c(r,"position",a.position,3),c(r,"normal",a.normal,4,!0),c(r,"uv",a.uv,2),c(r,"_tree_id",a.id,1),c(r,"_girth",a.girth,1),c(r,"color",Uint8Array.from({length:a.girth.length*4},(h,d)=>d%4===3?255:Ql[d%4]*255*Rl(a.position[(d>>2)*3+1])),4,!0),c(r,"_grain",a.grain,3),r.setIndex(new be(a.near,1)),c(i,"position",t.position,3),c(i,"normal",t.normal,4,!0),c(i,"uv",t.uv,2,!0),c(i,"_tree_id",t.id,1),i.setIndex(new be(t.index,1));for(let h of[r,i])Sd(h,"crown",t.table),h.computeBoundingBox(),h.computeBoundingSphere();return{wood:r,leaf:i,far:new be(a.far,1),box:new lt(new te(...Zn)).union(r.boundingBox).union(i.boundingBox),sprays:t.n}}var{sin:_t,cos:zn,PI:oi,min:ni,max:L0,abs:Nv,exp:F0,hypot:Pv}=Math,na=oi*2,Fl=(e,o,n)=>e+(o-e)*n,_0=(e,o,n)=>{let t=ni(1,L0(0,(n-e)/(o-e)));return t*t*(3-2*t)},Hl=e=>e-na*Math.round(e/na),Fd=0,Hd=1,z0=2,ei=8,ti=9,Nl=10,$o=ln.log.len/2,Gv=[[-1.02,.07,.4],[.1,.026,.26],[.92,.04,.34],[-2.12,.05,.36]],os={x:-.21,long:.22,wide:.56},Xo={x:-.43,a:.98,r:.044,out:.036},Ov=(e,o)=>F0(-(((e-os.x)/os.long)**4)-(o/os.wide)**4);function Dn(e,o){o=Hl(o);let n=L0(0,e),t=ni($o-e,$o+e),a=L0(0,-zn(o)),r=Ov(e,o),i=ln.log.r+.01*n+.055*n*n+.026*a*a-.01*_0(-.35,-.72,e);for(let[h,d,m]of Gv)i+=d*_0(.2,.76,e)**1.35*F0(-((Hl(o-h)/m)**2));i+=.011*zn(o-.8)*(1-2.1*(e/$o)**2),i+=(1-r)*(.0048*_t(3*o+1.3+e*2.1)+.0036*_t(5*o-e*3.4)+.0042*_t(11*o+1.8*_t(e*5.1+o)+e*2.3)*(.55+.45*_t(e*6.3+o*3)))-.0065*r;let c=Pv((e-Xo.x)*.9,Hl(o-Xo.a)*ln.log.r)/.1;return i+=.03*F0(-c*c),i-.009*_0(.022,0,t)}var Wv=[[-.345,-1.02,.15,.46,.026],[-.455,-1.6,.12,.36,.021],[-.25,-1.62,.095,.34,.019],[-.69,1.05,.034,.52,.017],[-.685,-1.4,.036,.55,.018],[-.515,1.62,.105,.3,.021],[-.35,1.8,.08,.22,.015],[.638,-.42,.078,.5,.024],[.628,-1.35,.082,.4,.021]];function Nd(e,o,n){let t=n?38:8,a=n?64:16;e.id=0,e.net(t,a,(r,i)=>{let c=2*i-1,h=$o*(n?Math.sign(c)*(1-(1-Nv(c))**1.25):c),d=oi-r*na;e.put(o(h,d,Dn(h,d)),h,d,Fd)});for(let r of[-1,1])e.id=r<0?0:1,e.net(n?3:1,n?64:16,(i,c)=>{let h=i*na*r-oi,d=Dn(r*$o,h)*c;e.put(o(r*($o+.003*(1-c*c)),h,d),c,h,Hd)});{let r=n?16:6,i=Dn(Xo.x,Xo.a)-.04,c=new te(...o(Xo.x,Xo.a,i)),h=new te(...o(Xo.x-.03,Xo.a-.1,i+.1)).sub(c).normalize(),d=.04+Xo.out;e.id=2,e.turned(c.toArray(),h.toArray(),[[0,.062],[.03,.056],[.046,.05],[.06,.047],[d-.005,Xo.r],[d,Xo.r-.004]],Fd,r,s=>1+.05*_t(3*s+1)+.03*_t(5*s)),e.id=3;let[m,A]=Uv(h);e.net(n?2:1,r,(s,f)=>{let l=s*na,p=(Xo.r-.004)*f*(1+.05*_t(3*l+1)+.03*_t(5*l)),g=c.clone().addScaledVector(h,d+.002*(1-f)).addScaledVector(m,zn(l)*p).addScaledVector(A,_t(l)*p);e.put(g.toArray(),f,l,Hd+.5)})}n&&Wv.forEach(([r,i,c,h,d],m)=>{e.id=m;let A=5,s=20,f=g=>1+.13*_t(3*g+m*2.1)+.09*_t(5*g+m)+.05*_t(8*g+m*1.7),l=(g,B)=>{let w=B*f(g),x=L0(-$o+.004,ni($o-.004,r+c*w*zn(g))),E=i+h*w*_t(g),y=d*(1-B**2.4)*(.8+.12*_t(x*61+m)+.12*_t(E*15+x*23))-.004*B**4;return[x,E,y]};e.net(A,s,(g,B)=>{let[w,x,E]=l(-g*na,B);e.put(o(w,x,Dn(w,x)+E),1-B,ho(m*7.7+g*s),z0)});let p=Math.round(20+200*c);for(let g=0;g<p;g++){let B=(g+.6*ho(g+m*31))/p*na,w=.72+.26*ho(g*3.1+m),[x,E,y]=l(B,w),v=Dn(x,E)+y,u=.013+.014*ho(g*5.3+m*3),b=.0034+.0022*ho(g*9.1),C=new te(...o(x,E,v-.002)),I=new te(...o(x,E,v+.01)).sub(C).normalize(),S=new te(...o(x+.012*zn(B),E+.05*_t(B),v)).sub(C).normalize(),R=I.clone().cross(S).normalize(),T=C.clone().addScaledVector(S,u*.78).addScaledVector(I,u*.55);T.y-=u*.3;let z=e.count;e.put(C.clone().addScaledVector(R,b).toArray(),.3,ho(g),z0+.5),e.put(C.clone().addScaledVector(R,-b).toArray(),.3,ho(g),z0+.5),e.put(T.toArray(),.95,ho(g),z0+.5),e.index.push(z,z+1,z+2)}})}var Uv=e=>{let o=new te(0,0,1).addScaledVector(e,-e.z).normalize();return[o,new te().crossVectors(e,o)]};function Pd(e,o,n){for(let a=0;a<7;a++){let r=-.55+2.7*(a/6)+.2*(ho(a)-.5),i=.13+.08*ho(a*3+1),c=.15+.07*ho(a*5+2),h=[zn(r),_t(r)],d=10,m=s=>{let f=o[0]+h[0]*i*s,l=o[1]+h[1]*i*s;return new te(f,n(o[0],o[1])-.01+c*(1.62*s-1.02*s*s),l)};e.id=a;let A=new te(-h[1],0,h[0]);for(let s of[-1,1])for(let f=1;f<=d;f++){let l=.1+.88*f/d,p=m(l),g=m(ni(1,l+.085)).sub(p),B=.056*_t(oi*ni(1,.18+.82*l))**.7+.004,w=e.count,x=p.clone().addScaledVector(A,s*B).addScaledVector(g,.9);x.y-=B*.3;let E=.5+.5*ho(f+a*11);e.put(p.toArray(),l,E*.55,ti),e.put(p.clone().add(g).toArray(),l,E*.7,ti),e.put(x.toArray(),l,E,ti),s<0?e.index.push(w,w+1,w+2):e.index.push(w+1,w,w+2)}}}function Gd(e,o,n){o.forEach(([t,a,r,i,c,h],d)=>{for(let m=0;m<h;m++){let A=v=>ho(d*17.3+m*5.9+v),s=t+.05*(A(1)-.5),f=a+.05*(A(2)-.5),l=Math.atan2(i,r)+2.3*(A(3)-.5),p=c*1.3*(.5+.62*A(4)),g=p*(.22+.55*A(5)),B=.0044+.0034*A(6),w=l+1.57+.8*(A(7)-.5),x=n(s,f)-.008,E=e.count,y=(v,u,b,C)=>e.put([s+zn(l)*g*v+zn(w)*B*b*C,x+p*u,f+_t(l)*g*v+_t(w)*B*b*C],u,A(8),Nl);e.id=d+m;for(let[v,u,b]of[[0,0,1],[.19,.5,1.05],[.62,.84,.72]])for(let C of[-1,1])y(v,u,b,C);y(1,1-.12*A(9),0,1),e.index.push(E,E+1,E+2,E+1,E+3,E+2,E+2,E+3,E+4,E+3,E+5,E+4,E+4,E+5,E+6)}})}function Od(e,o,n){let t=new te(-_t(o.rod.az),0,zn(o.rod.az)),a=n?8:4;o.rests.forEach((r,i)=>{let c=new te(r.f,r.g+r.h,r.r),h=i?[-.055,.035]:[-.02,.03],d=r.h+.1,m=i?1:1.25,A=n?i?9:5:2,s=Array.from({length:A+1},(l,p)=>{let g=p/A,B=1-g,w=_t(oi*g)*d*.03;return[c.x+h[0]*B+w*_t(g*6+i*2),c.y-.01-d*B,c.z+h[1]*B+w*zn(g*5+i)]}),f=l=>1+(n?.16*F0(-(((l-.46)/.05)**2))+.22*_0(.86,1,l):0);e.id=10+i,e.cord(s,l=>Fl(.0148,.0112,l)*f(l),ei,a);for(let[l,p,g]of[[-1,i?.105:.058,1],[1,i?.072:.074,1.12]]){let B=[[0,-.024],[.011,-.014],[.0205,.004],[.026,.4*p],[.03+.012*p*8,p]].map(([E,y])=>{let v=c.clone().addScaledVector(t,l*E*g*m);return v.y+=y,v.toArray()});e.id=12+i*2+(l>0?1:0),e.cord(n?B:[B[0],B[2],B[4]],E=>Fl(.0104,.0064,E),ei,a);let w=new te(...B[4]),x=w.clone().sub(new te(...B[3])).normalize();n&&e.turned(w.toArray(),x.toArray(),[[-5e-4,.0066],[.0012,.005],[.0016,1e-4]],ei+.5,a)}if(i&&n){let p=new te(...s[5]);e.id=17,e.cord([p.toArray(),[p.x-.012,p.y+.013,p.z-.016],[p.x-.02,p.y+.03,p.z-.025]],g=>Fl(.0075,.005,g),ei,6),e.turned([p.x-.02,p.y+.03,p.z-.025],[-.3,.85,-.4],[[-5e-4,.0052],[.001,.004],[.0013,1e-4]],ei+.5,6)}})}var Wd=`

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
      float ragged = cwNoise(q * vec2(16., 40.) + 5.), dx = (x - (${os.x.toFixed(3)})) / ${os.long.toFixed(3)}, da = a / ${os.wide.toFixed(3)};

      float damp = smoothstep(.25, -.75, n.x) * smoothstep(-.75, .25, n.y) + .55 * smoothstep(.62, .74, abs(x)); c = mix(c, vec3(.150, .178, .048), .50 * damp * smoothstep(.40, .72, cwNoise(q * vec2(7., 13.) + 11.) + .16 * (ragged - .5)));

      float rub = 1. - smoothstep(.12, 1.25, pow(dx * dx + da * da, 1.5) + .75 * (ragged - .5) + .35 * (cwBark(q) - .8)), grain = cwNoise(q * vec2(4., 88.)); vec3 wood = mix(vec3(.330, .208, .116), vec3(.560, .395, .228), .25 + .45 * grain + .35 * smoothstep(.55, 1., n.y)); c = mix(c, wood, rub * .86);

      float beside = min(abs(x + .100), abs(x - .522)); c *= 1. - .34 * (1. - smoothstep(0., .030, beside)) * smoothstep(-.75, -.35, n.y);
      c *= 1. - .35 * smoothstep(${($o-.012).toFixed(3)}, ${$o.toFixed(3)}, abs(x));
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
`;var{sin:Tr,cos:Pl,tan:qv,max:Wl,min:Gl,abs:Ol,hypot:Vv,atan2:Kv}=Math,Yv=(e,o,n)=>{let t=Gl(1,Wl(0,(n-e)/(o-e)));return t*t*(3-2*t)},mo={from:-.103,wide:.62,down:.255,turn:1.42,half:2.07},Ud=(e,o)=>{let n=0;for(let t of[-.034,0,.034])for(let a of[-.15,0,.15])n=Wl(n,Dn(e+t,o+a)-.1*Ol(t)-.012*Ol(a));return n};function Ul(e,o,n){let t=(n-.5)*2*mo.half+.03*Pl(o*9),a=Ol(t),r=Math.sign(t),i=mo.from+mo.wide*o+.012*Tr(n*5.2+o*3)*(1-.4*o),c=Gl(o,1-o)<.004||Gl(n,1-n)<.004?-.0055:0,h=o*6.2832,d=r>0?1.1:3.4,m=Yv(.75,1.95,a),A=(.0022+.0165*m)*(.62*Tr(h*3.35+d+.7*Tr(h*1.3+d))+.38*Tr(h*6.2+d*2+1.1*n)),s=.0046*Tr(h*1.6+t*2.1)*Tr(h*.9-t*1.7+1),f=.0105+.0125*m+A+s+c,l,p;if(a<=mo.turn){let g=Ud(i,t)+f;l=g*Tr(t),p=g*Pl(t)}else{let g=Ud(i,r*mo.turn),B=(a-mo.turn)*mo.down;l=r*g*Tr(mo.turn)+r*f*(1+.5*m)+r*.05*B*B,p=g*Pl(mo.turn)-B;let w=Kv(l,p),x=Dn(i,w)+.005+Wl(0,f*.5),E=Vv(l,p);E<x&&(l*=x/E,p>0&&(p*=x/E))}return ve(l,p+e.axisY+i*qv(e.pitch),i)}var jv=ve(.8,.55,.24).normalize(),qd=e=>{let o=e.dot(jv)*.5+.5;return .56+.78*o*o*(3-2*o)},{sin:bo,cos:Wo,PI:Vd}=Math,ql=24,Jv=5.5/ql;function Xv({net:e,log:o}){let n=ve(Wo(e.up),bo(e.up),0),t=ve(0,bo(o.pitch),Wo(o.pitch));t.addScaledVector(n,-t.dot(n)).normalize();let a=ve(e.butt.f,e.butt.y,e.butt.r),r=c=>a.clone().addScaledVector(n,c),i=e.hoop*.5;return{axis:n,across:t,normal:n.clone().cross(t),on:r,r:i,center:r(e.handle+i)}}var $v=.33;function ri({axis:e,across:o,center:n,r:t},a,r){r=Math.max(0,r);let i=ve(e.x,0,e.z).normalize(),c=Math.min(1,r*1.25),h=e.clone().lerp(i,c*c*(3-2*c)),d=t*(1-.1*r)*Math.sqrt(1-.972*r**3.2),m=n.clone().addScaledVector(h,d*Wo(a)).addScaledVector(o,d*bo(a));return m.y-=$v*r**.92+.01*bo(3*a+1)*r,m}function Kd(e,o){let n=Xv(o),{axis:t,across:a,normal:r,on:i,r:c,center:h}=n,{handle:d}=o.net,m=[.31,.56,.83],A=p=>.0065*bo(Vd*p)*bo(3.1*p+.6),s=p=>{let g=bo(p*127.1)*43758.5453;return g-Math.floor(g)};e.grid(10,21,(p,g)=>{let B=ut*p,w=Math.round(p*10)%10,x=m.reduce((b,C,I)=>b+.0032*Math.exp(-(((g-C)/.03)**2))*(.45+.55*Wo(B-I*2.2)),0),E=.0162-.0038*g+x,y=i((d+.02)*g).addScaledVector(a,E*Wo(B)+A(g)).addScaledVector(r,E*bo(B)),v=.5*s(w*7.3)+.3*s(w*3.1+Math.floor(g*5+w*.37))+.2*s(w+Math.floor(g*13)*1.7),u=m.reduce((b,C,I)=>b+Math.exp(-(((g-C)/.022)**2))*Math.max(0,Wo(B-I*2.2))**3,0);e.point(y,11039807,(.74+.46*v)*(1-.52*Math.min(1,u))*(.86+.16*Math.min(1,Math.abs(g-.42)*3))*qd(a.clone().multiplyScalar(Wo(B)).addScaledVector(r,bo(B))))}),e.tube(i(-.004),i(.225),.0205,.019,6241831,12),e.tube(i(-.01),i(.004),.017,.0215,12159566,12);for(let p=0;p<5;p++)e.tube(i(.226+p*.0052),i(.2312+p*.0052),.0198,.0198,p%2?13214052:14333564,10,!1);for(let p of[-1,1])e.tube(i(d-.125).addScaledVector(a,p*.012),i(d+.012).addScaledVector(a,p*.026),.0085,.0115,11040069,8);for(let p=0;p<9;p++)e.tube(i(d-.108+p*.006),i(d-.1022+p*.006),.0225,.0228,p%2?13214052:14663044,10,!1);e.grid(48,8,(p,g)=>{let B=ut*g,w=-ut*p,x=c+.0125*Wo(w),E=h.clone().addScaledVector(t,x*Wo(B)).addScaledVector(a,x*bo(B)).addScaledVector(r,.0125*bo(w)),y=.5+.5*bo(w*2+.7),v=s(Math.round(p*8)*5.1+Math.floor(g*9+p*3));e.point(E,11369029,(.76+.22*y+.2*v)*qd(t.clone().multiplyScalar(Wo(w)*Wo(B)).addScaledVector(a,Wo(w)*bo(B)).addScaledVector(r,bo(w))))});let f=12;for(let p of[-1,1])for(let g=0;g<ql;g++)e.grid(f,1,(B,w,x,E)=>{let y=ut*(g/ql+p*Jv*w),v=ri(n,y,w),u=ri(n,y+p*.04,Math.min(1,w+.02)).sub(ri(n,y,w-.02)).normalize(),b=ve(v.x-h.x,.15,v.z-h.z).normalize(),C=u.clone().cross(b).normalize();v.addScaledVector(C,(B-.5)*.0044).addScaledVector(b,p*.001),E===0&&v.lerp(h.clone().addScaledVector(t,c*Wo(y)).addScaledVector(a,c*bo(y)),.8),e.point(v,p>0?13216626:11242071,1-.34*w)},g%2?!1:[1,5]);let l=ri(n,0,1).add(ri(n,Vd,1)).multiplyScalar(.5);e.blob(l.x,l.y+.004,l.z,.046,.008,.046,11769184,0,8)}var{sin:ko,cos:un}=Math,ai=-.23,Yd=11102266,ra=13933150,Zv=6109732,tr=14265176,e5=7027234;function jd(e,o,n,t){let a=o.yaw+.27,r=o.f+.012,i=o.r-.095,c=n(r,i),h=(l,p,g)=>{let B=l*un(a)-g*ko(a),w=l*ko(a)+g*un(a);return ve(r+B,c+p+B*Math.tan(o.tiltF)+w*Math.tan(o.tiltR),i+w)},d=(l,p)=>{let g=e.mark().vertex;p();for(let B=g;B<e.mark().vertex;B++)t[B]=[-1,l]},m=0;function A(l,p,g,B,w,x,E,{tilt:y=0,coat:v=null,far:u=!0}={}){let b=[],C=[B,w,x],I=C.indexOf(Math.max(B,w,x));v===null&&m++;for(let S of[-.5,.5])for(let R of[-.5,.5])for(let T of[-.5,.5])b.push(h(l+S*B*un(y)-R*w*ko(y),p+R*w*un(y)+S*B*ko(y),g+T*x));for(let[S,R,T,z,k]of[[0,1,2,3,.86],[6,7,4,5,1],[0,2,4,6,.9],[1,5,3,7,1.03],[2,3,6,7,1.12],[4,5,0,1,.66]])e.face(...[S,R,T,z].map(Q=>{let D=e.point(b[Q],E,k),M=[Q&4?.5:-.5,Q&2?.5:-.5,Q&1?.5:-.5].map((_,H)=>_*C[H]);return t[D]=v===null?[M[I]-20-m*.37%5,M[0]+M[1]+M[2]-M[I]+m*.119]:[-1,v],D}),u)}let s=(l,p)=>[.176-ko(ai)*l+un(ai)*p,.216+un(ai)*l+ko(ai)*p],f=(l,p,g,B,w,x,E,y)=>A(...s(l,p),g,w,B,x,E,{tilt:ai,...y});A(0,.012,0,.3,.02,.508,Zv),A(0,.15,0,.284,.01,.49,8015665);for(let l of[-1,1]){for(let p=0;p<2;p++)A(.151*l,.054+p*.1075,0,.02,.1055,.506,[10247989,Yd][p]);A(0,.1075,.256*l,.29,.213,.02,10641976),A(.151*l,.2195,0,.027,.011,.536,ra),A(0,.2195,.2565*l,.276,.011,.024,ra);for(let p of[-1,1])for(let g=0;g<6;g++){let B=.0205+g*.0352;g%2?A(.1555*p,B,.2565*l,.0125,.0335,.0205,8145963,{far:!1}):A(.151*p,B,.261*l,.0208,.0335,.0125,8868911,{far:!1})}for(let p of[-1,1])d(2,()=>{A(.147*p,.0195,.2675*l,.034,.037,.003,tr,{coat:2,far:!1}),A(.1625*p,.0195,.252*l,.003,.037,.034,tr,{coat:2,far:!1})});A(.1625,.196,.165*l,.003,.036,.052,tr,{coat:2,far:!1}),d(2,()=>e.tube(h(.1665,.2205,.165*l-.028),h(.1665,.2205,.165*l+.028),.0062,.0062,tr,8))}f(.15,0,0,.262,.014,.492,Yd);for(let l of[-1,1]){f(.15,0,.2555*l,.3,.03,.025,ra);for(let p of[.014,.286])f(p,.0165,.2505*l,.034,.003,.039,tr,{coat:2,far:!1})}f(.0115,0,0,.023,.03,.488,ra),f(.2885,0,0,.023,.03,.488,ra),d(3,()=>e.grid(12,6,(l,p)=>{let g=-l*ut,B=(p-.5)*.172,w=.0105+.03*ko(Math.PI*p)**.55,x=.0062+.003*ko(Math.PI*p)**2,[E,y]=s(.158+1.5*x*un(g),w+x*ko(g));e.point(h(E,y,B),e5,.92+.22*ko(g))}));for(let l of[-1,1])f(.158,.01,.086*l,.03,.006,.024,tr,{coat:2,far:!1});A(-.163,.186,0,.004,.046,.04,tr,{coat:2}),d(2,()=>{e.tube(h(-.166,.176,0),h(-.173,.176,0),.0072,.006,tr,8)}),f(.3,-.006,0,.026,.004,.034,tr,{coat:2,far:!1}),A(-.012,.186,.018,.276,.062,.01,ra),A(-.02,.18,.136,.01,.05,.226,ra);for(let[l,p,g,B]of[[-.058,-.158,6261384,12946e3],[.058,-.09,11030586,12946e3]]){let w=e.mark().vertex;e.grid(9,14,(x,E,y,v)=>{let[u,b]=[[1e-4,.156],[.054,.156],[.055,.164],[.046,.172],[.044,.214],[.046,.236],[.055,.244],[.054,.253],[.011,.254],[1e-4,.25]][v],C=-x*ut;e.point(h(l+u*un(C),b,p+u*ko(C)),v===3||v===4||v===5?g:v===9?3810327:B,.94+.1*un(C))}),e.tube(h(l+.046,.18,p),h(l+.066,.16,p+.012),.0012,.0012,15326392,4,!1)}[[-.085,12863791],[-.05,14721087],[.062,12863791]].forEach(([l,p],g)=>{let B=g===2?.03:.034,w=g===2?1.12:.92,x=[[.0012,0,9398850],[.004,.002,9398850],[.0045,.05,9398850],[.013,.062,16181448],[.0215,.08,16181448],[.0238,.098,16181448],[.0238,.101,p],[.0205,.12,p],[.011,.134,p],[.0036,.138,5913128],[.003,.172,5913128],[1e-4,.173,5913128]],E=e.mark().vertex;e.grid(x.length-1,10,(y,v,u,b)=>{let[C,I,S]=x[b],R=-y*ut;e.point(h(l+w*C*un(R),.158+.0238*w+w*C*ko(R),B+w*I+.012),S,.96+.06*ko(R))});for(let y=E;y<e.mark().vertex;y++)t[y]=[-1,3]}),f(.17,-.009,.02,.105,.0035,.26,13217400,{coat:0,far:!1}),[[-.08,.185,11550764,15852221],[-.032,.15,4147765,14197322],[.02,.192,14260794,8079918],[.07,.152,4160902,15852221],[.118,.188,7155776,14271386]].forEach(([l,p,g,B],w)=>{let x=(E,y,v)=>{let[u,b]=s(p+E,-.0112-y);return h(u,b,l+v)};e.tube(x(-.017,.004,0),x(.016,.006,.002),.0032,.006,g,5,!1);for(let E=0;E<5;E++){let y=-.9+E*.45,v=e.point(x(.01,.004,0),B,.82);e.point(x(.012-.036*un(y),.013+.005*(E%2),.038*ko(y)),B,1.12),e.point(x(.002,.006,.012*(E<2?-1:1)),B,.95),e.face(v,v+1,v+2,void 0,!1)}})}var t5=`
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
`,It={f:-1.21,r:-.865,halfF:.568,halfR:.824},o5={hat:[-1.435,-.37,.215],mug:[-.94,-.3,.075],kettle:[-1.405,-.89,.135],book:[-1.065,-.625,.105]},n5=[[-1.72,-.63,-1.22,-.6,.019,.034],[-1.2,-.12,-.72,-.52,.018,.036],[-1.66,-1.3,-1.46,-1.66,.02,.038],[-1.62,-.1,-1.17,-.33,.013,.032],[-.8,-.62,-.68,-1.02,.014,.03],[-1.7,-.8,-1.6,-1.22,.012,.034]],Vl=.235,aa=.0135;function Xd(e,o,n,t){let a=Ws({lod:!0}),{sin:r,cos:i,hypot:c,min:h,max:d,exp:m,PI:A}=Math,s=[],f=(K,G,P,Y)=>{let ae=a.grid(K,G,P,Y);return s.push([ae,K,G]),ae},l=(K,G)=>o(e.x+K,e.z+G),{hat:p,mug:g,kettle:B,book:w}=o5,x=(K,G,P)=>{let Y=h(1,d(0,(P-K)/(G-K)));return Y*Y*(3-2*Y)},E=[n.kit.f+.012,n.kit.r-.095],y=n.kit.yaw+.27,v=(K,G)=>{let P=0;for(let[fe,Ae,Be]of[p,g,B,w])P=d(P,1-x(Be,Be+.1,c(K-fe,G-Ae)));let Y=K-E[0],ae=G-E[1],ie=Y*i(y)+ae*r(y),re=ae*i(y)-Y*r(y);return d(P,1-x(0,.09,c(d(0,Math.abs(ie)-.165),d(0,Math.abs(re)-.27))))},u=(K,G)=>{let P=1-v(K,G),Y=h(It.halfF-Math.abs(K-It.f),It.halfR-Math.abs(G-It.r)),ae=.0205+.0022*r(11*K+7*G)+.0016*r(17*G-9*K);for(let[ie,re,fe,Ae,Be,ye]of n5){let xe=fe-ie,Ie=Ae-re,Ee=c(xe,Ie),ce=((K-ie)*xe+(G-re)*Ie)/(Ee*Ee),le=((K-ie)*Ie-(G-re)*xe)/Ee+.018*r(ce*5+ie*9);ce>-.15&&ce<1.15&&(ae+=P*Be*m(-le*le/(ye*ye*(le>0?.6:1.5)))*r(A*h(1,d(0,(ce+.15)/1.3)))**.8)}return l(K,G)+ae-.0095*(1-x(0,.055,Y))};function b(K,G){let P=It.f+It.halfF*(2*G-1)+.03*(2*K-1)+.014*r(K*13+G*4),Y=It.r+It.halfR*(2*K-1)-.03*(2*G-1)+.012*r(17*G+K*3),ae=0,ie=(Vl-2*It.halfF*(1-G)-2*It.halfR*(1-K))/Math.SQRT2;if(ie>0){let re=h(A,ie/aa),fe=aa*r(re)-d(0,ie-A*aa),Ae=ie-fe;ae=aa*(1-i(re))+.006*x(A*aa,.11,ie),P-=Ae/Math.SQRT2,Y-=Ae/Math.SQRT2}return ve(P,u(P,Y)+ae,Y)}let C=[],I=(K,G)=>{let P=a.mark().vertex;G();for(let Y=P;Y<a.mark().vertex;Y++)C[Y]=[-1,K]};a.grid(28,40,(K,G)=>{C[a.point(b(K,G),16048049,.97+.03*r(9*K+G*7))]=[K,G]});for(let K of[0,1])for(let G=0;G<49;G++){let P=(G+.5)/49,Y=.026+.007*r(G*17);a.grid(2,1,(ae,ie)=>{let re=b(P+(ae-.5)*.0085*(1-.45*ie)+.004*r(G*5)*ie,K+(2*K-1)*Y*ie);re.y-=.007*ie,a.point(re,G%3?14796439:12878945,1-.23*ie)})}let S=[0,.012],R=[0,.007];for(let K=1;K<30;K++)S.push(.012+.976*K/30);S.push(.988,1);for(let K=1;K<28;K++)R.push(.007+.986*K/28);R.push(.993,1),a.grid(R.length-1,S.length-1,(K,G,P,Y)=>{let ae=Ul(n.log,S[P],R[Y]);C[a.point(ae,16777215,1)]=[S[P]-3,R[Y]]});for(let K of[0,1])for(let G=0;G<31;G++){let P=Ul(n.log,.012+.976*(G+.5)/31,K),Y=K?1:-1;a.grid(1,2,(ae,ie)=>{let re=P.clone(),fe=ae*ut;re.x+=Y*(.003+.006*ie*r(G*7))+.0062*(1-.25*ie)*i(fe),re.y+=.004-ie*(.05+.008*r(G*5)),re.z+=.0072*(1-.25*ie)*r(fe)+.008*r(G*3)*ie,a.point(re,G%4?15521448:6263440,1.04-.2*ie)})}let[T,z]=p,k=u(T,z),Q=(l(T+.18,z)-l(T-.18,z))/.36,D=(l(T,z+.18)-l(T,z-.18))/.36;function M(K,G,P){let Y=G*i(K),ae=G*1.065*r(K);return ve(T+Y,k+P+Y*Q+ae*D,z+ae)}f(16,40,(K,G,P,Y)=>{let ae=ut*K,ie=.233*G*(1+.029*r(3*ae)+.016*i(5*ae)),re=.01+G*G*(.022+.019*r(2*ae+.6)+.017*r(ae*3));a.point(M(ae,ie,re),Y===16?13080658:15779444,(Y%2?.92:1)*(.88+.06*r(11*ae)+.13*G)*(1-.24*x(.8,.52,G)*x(.44,.52,G))),C[a.mark().vertex-1]=[.233*G-9,1.2*K]});let _=[[.119,.01],[.12,.028],[.116,.062],[.116,.062],[.113,.09],[.106,.119],[.096,.138],[.073,.148],[.048,.145],[.022,.133],[0,.129]],H=0;f(_.length-1,36,(K,G,P,Y)=>{let[ae,ie]=_[Y],re=-ut*K;!P&&Y&&(H+=c(ae-_[Y-1][0],ie-_[Y-1][1]));let fe=a.point(M(re,ae*(1+.027*r(3*re)),ie+.003*i(2*re)),Y===1||Y===2?9913399:15251816,.89+.085*r(re*19)+.08*i(re*5)+.1*G);Y>2&&(C[fe]=[H-8.7,1.2*K])});for(let K of[-1,1])a.grid(7,2,(G,P)=>{let Y=2.53+K*P*.42;a.point(M(Y,.117+.021*(G-.5)+.062*P,.061-.017*P+.009*r(5*P)),11227201,.9+.17*r(P*4))});let[U,q]=g,W=u(U,q)-.002,N=[[1e-4,.001],[.046,0],[.0525,.005],[.0565,.03],[.06,.106],[.0625,.11],[.0625,.114],[.0605,.1165],[.0575,.1155],[.056,.11],[.0545,.093],[.052,.091],[1e-4,.091]];I(1,()=>{f(N.length-1,28,(K,G,P,Y)=>{let[ae,ie]=N[Y],re=-ut*K;a.point(ve(U+ae*i(re),W+ie,q+ae*r(re)),Y>=11?9061660:Y>=5&&Y<=8?3431268:16773072,Y<9?.96+.08*i(re)+.04*r(re):Y<11?.7:.78+.16*i(re))}),f(12,8,(K,G)=>{let P=G*3.5-.18,Y=-K*ut,ae=.034+.0075*i(Y);a.point(ve(U+.0075*1.45*r(Y),W+.058+ae*i(P),q+.054+ae*r(P)),16771013,.94+.08*i(Y))})}),a5(a,w,u,C),Kd(a,n),jd(a,n.kit,u,C),I(1,()=>s5(a,f,B[0],u(B[0],B[1])-.002,B[1]));let O=a.finish("Tea on the fishing bank"),X=O.geometry.attributes.normal,ee=new te,ne=new te;for(let[K,G,P]of s)for(let Y=0;Y<=G;Y++){let ae=K+Y*(P+1),ie=ae+P;ee.fromBufferAttribute(X,ae).add(ne.fromBufferAttribute(X,ie)).normalize(),X.setXYZ(ae,ee.x,ee.y,ee.z),X.setXYZ(ie,ee.x,ee.y,ee.z)}O.position.set(e.x,0,e.z),O.castShadow=!0;let oe=new Float32Array(O.geometry.attributes.position.count*2).fill(-1);C.forEach((K,G)=>oe.set(K,2*G)),O.geometry.setAttribute("blanket",new be(oe,2));let L=O.material;t(L);let F=L.onBeforeCompile,J=L.customProgramCacheKey.bind(L),j=(K,G,P)=>`near_=max(near_,1.-smoothstep(0.,${P.toFixed(3)},length(vBankAt-vec2(${K[0].toFixed(3)},${K[1].toFixed(3)}))-${G.toFixed(3)}));`;return L.onBeforeCompile=(K,G)=>{F.call(L,K,G),K.vertexShader=`attribute vec2 blanket; varying vec2 vBlanket, vBankAt; varying vec3 vBankN, vBankEye;
`+K.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vBlanket=blanket; vBankAt=position.xz; vBankN=normal; vBankEye=cameraPosition-(modelMatrix*vec4(position,1.)).xyz;`),K.fragmentShader=`varying vec2 vBlanket, vBankAt; varying vec3 vBankN, vBankEye;
`+t5+r5+K.fragmentShader.replace("#include <color_fragment>",`
      #include <color_fragment>
      vec2 thread=vBlanket*vec2(8.,5.5);
      float blur=max(.016,length(fwidth(thread))*.37);
      if(vBlanket.x>=0.){
        vec2 k=abs(fract(thread)-.5), in_=min(vBlanket,1.-vBlanket)*vec2(${(2*It.halfR).toFixed(3)},${(2*It.halfF).toFixed(3)});
        vec2 band=1.-smoothstep(.155-blur,.155+blur,k);
        vec2 pin=1.-smoothstep(.014,.014+blur,abs(k-.253));
        vec3 dye=vec3(.85,.324,.248);
        vec3 weave=mix(vec3(1.),dye,.87*band.x)*mix(vec3(1.),dye,.87*band.y);
        weave*=1.-.43*max(pin.x,pin.y);
        diffuseColor.rgb*=mix(weave,vec3(.85,.60,.54),smoothstep(.09,.42,blur));

        vec2 from_=vec2(1.-vBlanket.y,1.-vBlanket.x)*vec2(${(2*It.halfF).toFixed(3)},${(2*It.halfR).toFixed(3)}); float crease=${Vl.toFixed(3)}-from_.x-from_.y;
        float lining=smoothstep(${(aa*1.6*Math.SQRT2).toFixed(4)},${(aa*2.1*Math.SQRT2).toFixed(4)},crease);
        diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.80,.52,.33)*(.94+.10*slub(vBlanket*vec2(30.,21.))),lining*.86);
        diffuseColor.rgb*=1.-.50*step(crease,0.)*(1.-smoothstep(0.,.045,max(0.,max(from_.x,from_.y)-${(Vl-.012).toFixed(3)})));
        diffuseColor.rgb*=yarn(vBlanket*vec2(1.14,1.65),260.,.16);

        float hem=min(in_.x,in_.y), px=max(length(fwidth(vBlanket*vec2(1.65,1.14))),.0004);
        diffuseColor.rgb*=1.-.22*(1.-smoothstep(.0,.0012+px,abs(hem-.021)))*(1.-smoothstep(.002,.008,px)); diffuseColor.rgb*=mix(1.07,1.,smoothstep(.018,.021+px,hem));

        float near_=0.; ${j(p,.205,.085)} ${j(g,.05,.05)} ${j(B,.1,.085)}
        { vec2 q=vBankAt-vec2(${E.map(P=>P.toFixed(3)).join(",")}); q=vec2((${i(y).toFixed(4)})*q.x+(${r(y).toFixed(4)})*q.y,(${i(y).toFixed(4)})*q.y-(${r(y).toFixed(4)})*q.x); near_=max(near_,1.-smoothstep(0.,.085,length(max(abs(q)-vec2(.158,.262),0.)))); }
        { vec2 q=vBankAt-vec2(${w[0].toFixed(3)},${w[1].toFixed(3)}); q=vec2((${i(ns).toFixed(4)})*q.x+(${r(ns).toFixed(4)})*q.y,(${i(ns).toFixed(4)})*q.y-(${r(ns).toFixed(4)})*q.x); near_=max(near_,.8*(1.-smoothstep(0.,.030,length(max(abs(q)-vec2(.075,.100),0.))))); }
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
      }`)},L.customProgramCacheKey=()=>J()+"-blanket",O}var Jd=(2*mo.half-2*mo.turn)*mo.down+2*mo.turn*.262,r5=`

vec3 boxWood(vec3 base,vec2 m,float px){
  float broad=slub(vec2(m.x*5.,m.y*46.)), dab=slub(vec2(m.x*13.+7.,m.y*105.)), hair=slub(vec2(m.x*24.+3.,m.y*420.))*(1.-smoothstep(.0008,.0030,px));
  vec3 c=base*(1.+.52*broad+.30*dab+.26*hair); return mix(c,c*vec3(1.20,1.06,.80),smoothstep(0.,.38,broad)*.8); }

vec3 throwWool(vec2 at,vec3 n,vec3 eye){
  vec2 m=at*vec2(${mo.wide.toFixed(2)},${Jd.toFixed(3)}), px=max(fwidth(m),vec2(.0003)); float end=min(m.y,${Jd.toFixed(3)}-m.y)+.0022*slub(vec2(m.x*60.,3.)), side_=min(m.x,${mo.wide.toFixed(2)}-m.x);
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
`,ns=.62;function a5(e,[o,n],t,a){let{sin:r,cos:i}=Math,c=i(ns),h=r(ns),d=(s,f,l)=>{let p=o+s*c-l*h,g=n+s*h+l*c;return ve(p,t(o,n)+f,g)},m=(s,f)=>{let l=Math.abs(s);return[.08*s*(1-.03*l),f+.034*(1-l**1.7)-.004*l]},A=e.mark().vertex;e.grid(1,12,(s,f)=>{let[l,p]=m(2*s-1,.01);e.point(d(l,p,(f-.5)*.205),Math.abs(s-.5)<.07?5200950:6714431,.98+.1*(1-Math.abs(2*s-1)))});for(let s of[-1,1])e.grid(1,12,(f,l)=>{let[p,g]=m(s*(2*f-1),.01-.0032*l);e.point(d(p,g,s*.1025),5003312,.85)}),e.grid(1,12,(f,l)=>{let[p,g]=m(.94*s*(2*f-1),.0068-.0062*l);e.point(d(p,Math.max(8e-4,g-.012*l*(1-(2*f-1)**2)),s*.0985),15917757,1-.22*l)}),e.grid(1,1,(f,l)=>{let p=s*(.36+.3*f),[g,B]=m(p,.0106);e.point(d(g,B,s*(l-.5)*.12),14267754,1)});for(let s=A;s<e.mark().vertex;s++)a[s]=[-1,0];e.grid(5,1,(s,f)=>e.point(d(.01+(s-.5)*.007+.02*f*f,.014*(1-f)+.002,.1+.055*f),11026479,1.05-.2*f))}function s5(e,o,n,t,a){let{sin:r,cos:i}=Math,c=15785138,h=3693920,d=7619623,m=[[1e-4,.002,h],[.09,0,h],[.112,.006,h],[.117,.011,h],[.1235,.018,c],[.133,.04,c],[.139,.074,c],[.139,.107,c],[.1345,.142,c],[.124,.172,c],[.108,.191,c],[.099,.1965,c],[.1025,.2,h],[.1035,.205,h],[.1005,.21,h],[.09,.217,c],[.062,.229,c],[.03,.2345,c],[0,.235,c]];o(m.length-1,32,(A,s,f,l)=>{let[p,g,B]=m[l],w=-A*ut;e.point(ve(n+p*i(w),t+g,a+p*r(w)),B,.97+.06*i(w)+.03*r(2*w))}),e.tube(ve(n,t+.228,a),ve(n,t+.256,a),.015,.019,d),e.blob(n,t+.261,a,.035,.015,.035,d),o(12,12,(A,s)=>{let f=A*ut,l=.052-.032*s+.006*s**12;e.point(ve(n-.091-.144*s+.69*l*r(f),t+.073+.13*s-.021*r(ut*s)+.73*l*r(f),a+l*i(f)),s>.95?h:c,.98+.04*r(f))}),e.tube(ve(n-.235,t+.203,a),ve(n-.237,t+.205,a),.019,.019,3944484),o(28,8,(A,s)=>{let f=Math.PI*s,l=-ut*A,p=s>.33&&s<.67,g=p?.0155:.0055;e.point(ve(n+i(l)*g,t+.15+(.209+g*r(l))*r(f),a+(.132+g*r(l))*i(f)),p?d:h,.95+.12*r(l))});for(let A of[-1,1])e.tube(ve(n,t+.15,a+A*.131),ve(n,t+.15,a+A*.143),.0115,.0095,h,8,!1)}var{sin:jt,cos:po,PI:Zo,min:N0,max:Jl,abs:Kl}=Math,_n=Zo*2,Dr=(e,o,n)=>new te(e,o,n),P0=(e,o,n)=>e+(o-e)*n,H0=3,Yl=4,i5=5,$d=6,jl=7,Xl={r:.24,rim:.375,lid:.05,stakes:28,rows:29},zr=e=>{let o=e/Xl.rim;return P0(.176,.214,o)+.064*jt(Zo*N0(1,o**.8))**.9-.006};function c5(e){let o=[],n=(h,d)=>{let m=0;for(let A=1.2;A<2.2;A+=.1)m=Jl(m,Dn(h,d*A)*jt(A));return d*m};for(let[h,d,m,A]of[[-.66,1,.11,8],[-.36,1,.085,6],[-.17,1,.065,5],[.3,1,.05,5],[.57,1,.075,6],[.7,1,.12,8],[-.66,-1,.16,9],[-.5,-1,.11,6],[-.27,-1,.15,9],[-.12,-1,.1,5],[.53,-1,.13,7],[.66,-1,.17,9]])o.push([n(h,d),h,d,.5*(ho(h*9)-.5),m,A]);for(let[h,d]of[[-.15,.13],[.02,.09],[.15,.12]])o.push([h,$o+.03,.2,1,d,6]);let{f:t,r:a,halfF:r,halfR:i}=It,c=.022;for(let[h,d,m]of[[-.93,0,.13],[-.6,0,.1],[-.12,0,.14],[.33,0,.1],[.72,0,.13],[-.8,1,.12],[-.15,1,.1],[.45,1,.13],[-.7,2,.1],[-.05,2,.12],[.55,2,.09]])o.push(d===0?[t-r-c,a+h*i,1,.2,m,7]:d===1?[t+h*r,a-i-c,.2,1,m,7]:[t+h*r,a+i+c,.1,-1,m,6]);for(let[h,d]of[[.4,.13],[1,.09],[-.6,.12],[-1.5,.14],[-2.4,.11]])o.push([e.creel.f+.205*po(h),e.creel.r+.205*jt(h),po(h),jt(h),d,7]);return o}function l5(e,o=()=>e.creel.y){let n=_a(),t=e.log.pitch,a=Dr(0,jt(t),po(t)),r=Dr(0,po(t),-jt(t)),i=Dr(0,e.log.axisY,0),c=(v,u,b)=>{let C=i.clone().addScaledVector(a,v).addScaledVector(r,b*po(u));return C.x+=b*jt(u),[C.x,C.y,C.z]},h=e.creel,d=Dr(po(h.yaw),Math.tan(h.tiltF),jt(h.yaw)).normalize(),m=Dr(-jt(h.yaw),Math.tan(h.tiltR),po(h.yaw)).normalize(),A=m.clone().cross(d).normalize(),s=d.clone().cross(A).normalize(),f=s.clone().cross(A),l=(v,u,b)=>{let C=Dr(h.f,h.y,h.r).addScaledVector(s,u*po(v)).addScaledVector(A,b).addScaledVector(f,u*jt(v));return[C.x,C.y,C.z]},p=Math.atan2(-f.x*.85-f.z*-.3,-s.x*.85-s.z*-.3),g=v=>{Nd(n,c,v),v&&(Pd(n,[.265,-.61],o),Gd(n,c5(e),o)),Od(n,e,v);let{rim:u,stakes:b,rows:C}=Xl;n.id=0,n.net(v?6:3,v?28:12,(S,R)=>{let T=P0(.004,u,R);n.put(l(-S*_n,zr(T)-.0085,T),S,R,v?i5:H0+.5)});let I=S=>u+.01+Xl.lid*(1-(S/.222)**2);if(!v)n.net(3,12,(S,R)=>{let T=.226*(1-R);n.put(l(-S*_n,T,I(T)),S,R,H0+.5)});else{let S=(u-.016)/C,R=2,T=2,z=(D,M,_,H,U,q)=>{n.id=D,n.net(R,H,(W,N)=>{let O=W*_n,X=po(Zo*(b*W+D)),ee=(N-.5)*Zo,[ne,oe,L,F]=_,J=q*X;n.put(l(-O,ne(oe)+(L?J+.0052*po(ee):U*jt(ee)*.5),oe+(L?jt(ee)*U*.56:0)+(L?0:J+.005*po(ee))),W*ne(oe)*_n,N,H0+.49*(.5+.5*X))})};for(let D=0;D<C;D++)z(D,0,[zr,.01+S*(D+.5),1,0],b*T,S,.0042);for(let D=0;D<b;D++){let M=-D/b*_n;n.id=D,n.cord(Array.from({length:6},(_,H)=>{let U=.004+(u-.004)*H/5;return l(M,zr(U),U)}),.004,Yl,4)}for(let[D,M,_,H]of[[zr(u)-.001,u+.001,.0068,15],[.224,u+.014,.0056,14]])for(let U=0;U<3;U++)n.id=40+U,n.cord(Array.from({length:57},(q,W)=>{let N=W/56*_n,O=N*H+U*_n/3;return l(-N,D+_*.72*po(O),M+_*.72*jt(O))}),_*.78,Yl,3);for(let D=0;D<12;D++){let M=.216-D*.0172;n.id=60+D,n.net(2,b*T,(_,H)=>{let U=_*_n,q=po(Zo*(b*_+D)),W=(H-.5)*Zo,N=Jl(.002,M+jt(W)*.0098);n.put(l(U,N,I(M)+.0034*q*N0(1,M/.06)+.0046*po(W)+(M-N)*.3),_*M*_n,H,H0+.49*(.5+.5*q))})}for(let D=0;D<2;D++)n.id=80+D,n.cord(Array.from({length:33},(M,_)=>{let H=_/32,U=.01+.056*jt(Zo*H)**.62,q=(H-.5)*.17,W=H*26+D*Zo,N=p+Zo/2,O=.0052*po(W),X=I(Kl(q))-.008+U+.0052*jt(W);return l(N+Math.atan2(O,q),Math.hypot(q,O),X)}),.0052,Yl,5);let k=(D,M,_,H)=>{n.id=H;let U=D.length-1,q=0,W=D.map(N=>Dr(...N));n.net(U,5,(N,O,X,ee)=>{let ne=W[N0(U,ee+1)].clone().sub(W[Jl(0,ee-1)]).normalize(),oe=Dr(h.f,h.y+.2,h.r),L=W[ee].clone().sub(oe);L.addScaledVector(ne,-L.dot(ne)).normalize();let F=ne.clone().cross(L);!X&&ee&&(q+=W[ee].distanceTo(W[ee-1]));let[J,j]=[[-1,-.0014],[-1,.0012],[-.55,.0022],[.55,.0022],[1,.0012],[1,-.0014]][X],K=W[ee].clone().addScaledVector(F,J*M).addScaledVector(L,j);n.put([K.x,K.y,K.z],q,J,_)})},Q=[];for(let D=0;D<=26;D++){let M=P0(-.222,.222,D/26);Q.push(l(M<0?p+Zo:p,Kl(M),I(Kl(M))+.0105))}for(let D of[-.017,0,.02,.045,.073,.099,.121]){let M=u-D;Q.push(l(p,zr(N0(M,u))+(D<.005?.015:.0118)+(D>.11?.003:0),M))}k(Q,.0135,$d,0);{let D=u-.063,M=zr(D)+.015,_=.0205/M,H=[[-_,-.0125],[_,-.0125],[_,.0125],[-_,.0125],[-_,-.0125]];n.id=0,n.cord(H.map(([U,q])=>l(p+U,M,D+q)),.0021,jl,6),n.cord([[-_*.1,.0125],[0,0],[_*.05,-.014]].map(([U,q])=>l(p+U,M+.0022,D+q)),.0014,jl,5)}k(Array.from({length:41},(D,M)=>{let _=M/40,H=p+P0(-1.62,1.5,_),U=u-.017-.225*jt(Zo*_)**.75-.018*_;return l(H,zr(U)+.011+.006*jt(Zo*_),U)}),.0125,$d,1);for(let[D,M]of[[p-1.62,u-.017],[p+1.5,u-.035]])n.id=1,n.cord(Array.from({length:17},(_,H)=>{let U=H/16*_n;return l(D+po(U)*.0165/.22,zr(M)+.0125,M+jt(U)*.0165)}),.0023,jl,6)}};g(!0);let B=n.index.length;g(!1);let w=n.mesh("","",null,"","").geometry,x=w.attributes.made,E=w.attributes.normal;for(let v=0;v<x.count;v++)x.getZ(v)>=ti&&E.setXYZ(v,.46,.8,.39);let y=w.index.array;return{geometry:w,near:new be(y.slice(0,B),1),far:new be(y.slice(B),1)}}var f5=` if (made.z > ${Nl-.5}) { float up_ = made.x * made.x, at_ = position.x * 2.1 + position.z * 1.3; transformed.xz += up_ * (vec2(.016, .010) * sin(uTuftTime * 1.3 - at_) + vec2(.006, -.005) * sin(uTuftTime * 4.1 + at_ * 5. + made.y * 6.28)); }
`;function Zd(e,o,n,t,a={value:0}){let{geometry:r,near:i,far:c}=l5(o,t),h=new Rt({side:nt,fog:!0});r.setIndex(i),h.name="log-and-creel",n(h);let d=h.onBeforeCompile,m=h.customProgramCacheKey.bind(h);h.onBeforeCompile=(s,f)=>{d.call(h,s,f),s.uniforms.uTuftTime=a,s.vertexShader=`uniform float uTuftTime; attribute vec3 made; attribute float own; varying vec4 vCamp; varying vec3 vCampAt, vCampN;
`+s.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
`+f5+" vCamp = vec4(made, own); vCampAt = position; vCampN = normal;"),s.fragmentShader=`varying vec4 vCamp; varying vec3 vCampAt, vCampN;
`+A5+s.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
 diffuseColor.rgb = campWood(vCampAt, normalize(vCampN + vec3(0., .0001, 0.)), vCamp);`)},h.customProgramCacheKey=()=>m()+"|log-and-creel";let A=new ke(r,h);return A.name="The log and the creel",A.position.set(e.x,0,e.z),A.castShadow=!0,A.receiveShadow=!1,A.userData.lod={near:i,far:c,on:"near"},A}var A5=`
float cwHash(vec2 p) { vec3 q = fract(p.xyx * .1031); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y) * q.z); }
float cwNoise(vec2 p) { vec2 i = floor(p), u = fract(p); u = u * u * (3. - 2. * u); return mix(mix(cwHash(i), cwHash(i + vec2(1., 0.)), u.x), mix(cwHash(i + vec2(0., 1.)), cwHash(i + 1.), u.x), u.y); }
${Wd}vec3 campWood(vec3 p, vec3 n, vec4 m) {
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
`;var u5=e=>.8*Math.min(1,5/Math.max(e,.1)),ft={x:42.45,z:-12.6},Ln={x0:ft.x-4.5,x1:ft.x+9.5,z0:ft.z-12,z1:ft.z+12},G0=ln.log.len/2,fo={f:.42,r:.32,w:.28},rs={f:2.6,r:.15,w:.45},si=e=>`vec2(${e.f.toFixed(3)}, ${e.r.toFixed(3)})`,d5=`
float stationSeg(vec2 q, vec2 a, vec2 b) { vec2 ab = b - a; return length(q - a - ab * clamp(dot(q - a, ab) / dot(ab, ab), 0.0, 1.0)); }
vec4 stationDist(vec2 p) {
  vec2 q = p - vec2(${ft.x.toFixed(3)}, ${ft.z.toFixed(3)});



  if (dot(q,q) > 100.0) return vec4(1.0);
  float dLog = stationSeg(q, vec2(0.0, ${(-G0).toFixed(3)}), vec2(0.0, ${G0.toFixed(3)})) - ${(ln.log.r+.04).toFixed(3)};
  float dCreel = length(q - ${si(Kn.creel)}), dKit = length(q - ${si(Kn.kit)});
  float dPath = stationSeg(q, vec2(${fo.f}, 0.0), vec2(${rs.f}, ${rs.r})) - ${rs.w};
  vec2 rug = abs(q - ${si(It)}) - vec2(${It.halfF}, ${It.halfR});
  float dRug = max(rug.x,rug.y) - .05;
  float dWalk = stationSeg(q, vec2(-2.55,.32), vec2(-.08,.58)) - .24;
  float dCamp = min(min(dLog - 0.75, dPath), min(dCreel - 0.6, dKit - 0.8));
  dCamp = min(dCamp, min(dRug-.23, dWalk));
  return vec4(dLog, stationSeg(q, vec2(${fo.f}, ${-fo.r}), vec2(${fo.f}, ${fo.r})) - ${fo.w},
              min(dRug,min(dCreel - ${(ln.creel.w/2+.02).toFixed(3)}, dKit - ${(ln.kit.d/2+.02).toFixed(3)})), dCamp);
}
float stationTakes(vec2 p, float j) { vec4 d = stationDist(p); return (d.x < 0.0 || d.z < 0.0 || d.y < 0.2 * (j - 0.75)) ? 1.0 : 0.0; }
float stationTakesFlower(vec2 p, float j) { vec4 d = stationDist(p); return (stationTakes(p, j) > 0.5 || d.w < 0.35 * j) ? 1.0 : 0.0; }
float stationTread(vec2 p, float j) { vec4 d = stationDist(p); return mix(0.26 + 0.20 * j, 1.0, smoothstep(-0.1, 0.5, d.w + 0.2 * (j - 0.5))); }
`,sa=(e,o,n,t,a,r)=>{let i=a-n,c=r-t,h=Math.max(0,Math.min(1,((e-n)*i+(o-t)*c)/(i*i+c*c)));return Math.hypot(e-n-i*h,o-t-c*h)};function O0(e,o){let n=e-ft.x,t=o-ft.z,a=sa(n,t,0,-G0,0,G0)-ln.log.r-.04,r=Math.hypot(n-Kn.creel.f,t-Kn.creel.r),i=Math.hypot(n-Kn.kit.f,t-Kn.kit.r),c=Math.max(Math.abs(n-It.f)-It.halfF,Math.abs(t-It.r)-It.halfR),h=sa(n,t,fo.f,-fo.r,fo.f,fo.r)-fo.w;return{things:Math.min(a,r-ln.creel.w/2-.02,c),feet:h,edge:Math.min(a-.75,sa(n,t,fo.f,0,rs.f,rs.r)-rs.w,r-.6,i-.8,c-.28,sa(n,t,-2.55,.32,-.08,.58)-.24)}}function h5(e,o){let n=sa(e,o,fo.f,-fo.r,fo.f,fo.r)-fo.w,t=sa(e,o,-.21,.55,2.3,-.09)-.18,a=sa(e,o,-2.8,.25,-.23,.63)-.12;return .65*(1-Math.max(0,Math.min(1,(Math.min(n,t,a)+.08)/.5)))}var m5="if (r1 > keep) transformed.xyz = vec3(0.0, -1.0e4, 0.0);",eh="float seed=fract(sin(dot(rootXZ,vec2(12.9898,78.233)))*43758.5453);",th="// STATION_ROOT_SCALE";function oh({scene:e,light:o,water:n=.02,time:t={value:0}}){let a=(y,v,u)=>new te(ft.x+y,v,ft.z+u),r=[],c=Math.ceil((Ln.x1-Ln.x0)/.5),h=Math.ceil((Ln.z1-Ln.z0)/.5),d=Array.from({length:c*h},()=>[]),m=(y,v)=>[Math.floor((y-Ln.x0)/.5),Math.floor((v-Ln.z0)/.5)];function A(y){let v=y.geometry.attributes.position,u=y.geometry.index;if(!v)return;y.updateWorldMatrix(!0,!1);let b=[new te,new te,new te],C=u?u.count:v.count;for(let I=0;I<C;I+=3){for(let H=0;H<3;H++)b[H].fromBufferAttribute(v,u?u.getX(I+H):I+H).applyMatrix4(y.matrixWorld);let S=Math.min(b[0].x,b[1].x,b[2].x),R=Math.max(b[0].x,b[1].x,b[2].x),T=Math.min(b[0].z,b[1].z,b[2].z),z=Math.max(b[0].z,b[1].z,b[2].z);if(R<Ln.x0||S>Ln.x1||z<Ln.z0||T>Ln.z1)continue;let k=r.length;r.push(b.map(H=>[H.x,H.y,H.z]));let[Q,D]=m(S,T),[M,_]=m(R,z);for(let H=Math.max(0,Q);H<=Math.min(c-1,M);H++)for(let U=Math.max(0,D);U<=Math.min(h-1,_);U++)d[U*c+H].push(k)}}function s(y,v,u=!1){let[b,C]=m(y,v);if(b<0||C<0||b>=c||C>=h)return u?n:null;let I=-1/0,S=1/0,R=n;for(let T of d[C*c+b]){let[z,k,Q]=r[T],D=(k[2]-Q[2])*(z[0]-Q[0])+(Q[0]-k[0])*(z[2]-Q[2]);if(Math.abs(D)>1e-12){let M=((k[2]-Q[2])*(y-Q[0])+(Q[0]-k[0])*(v-Q[2]))/D,_=((Q[2]-z[2])*(y-Q[0])+(z[0]-Q[0])*(v-Q[2]))/D,H=1-M-_;M>=-1e-6&&_>=-1e-6&&H>=-1e-6&&(I=Math.max(I,M*z[1]+_*k[1]+H*Q[1]))}if(u)for(let M of r[T]){let _=(M[0]-y)**2+(M[2]-v)**2;_<S&&(S=_,R=M[1])}}return I>-1/0?I:u?R:null}let f=(y,v)=>s(y,v,!0),l=(y,v=16777215)=>{let u=new Rt({map:y,color:v,side:nt,fog:!0});return o(u),u},p=(y,v)=>{let u=[],b=[],C=[],I=[],S=new te,R=new Ta;for(let Q of v)Q.updateMatrixWorld(!0),Q.traverse(D=>{if(!D.isMesh)return;let{position:M,normal:_,color:H}=D.geometry.attributes,U=u.length/3,q=D.material.color;R.getNormalMatrix(D.matrixWorld);for(let W=0;W<M.count;W++)u.push(...S.fromBufferAttribute(M,W).applyMatrix4(D.matrixWorld)),b.push(...S.fromBufferAttribute(_,W).applyMatrix3(R).normalize()),C.push(q.r*(H?H.getX(W):1),q.g*(H?H.getY(W):1),q.b*(H?H.getZ(W):1));for(let W of D.geometry.index.array)I.push(U+W);D.geometry.dispose()});let T=new et;T.setIndex(I),T.setAttribute("position",new Ke(u,3)),T.setAttribute("normal",new Ke(b,3)),T.setAttribute("color",new Ke(C,3));let z=l(null);z.vertexColors=!0;let k=new ke(T,z);return k.name=y,k},g=new Yt;g.name="fishing_station";async function B(){if(!r.length)return console.warn("station: no turf sampled round the seat"),null;let y=NA((D,M)=>f(ft.x+D,ft.z+M),n);g.add(E.seat=Zd(ft,y,o,(D,M)=>f(ft.x+D,ft.z+M),t));let v=OA(E.finish);v.draw((D,M)=>{let _=y.rod.at(D);return M.set(ft.x+_.f,_.y,ft.z+_.r)});let u=[[.1,.03],...PA.map(D=>[D,GA(D)+.004])].map(([D,M])=>{let _=y.rod.at(D);return a(_.f,_.y-M,_.r)}),b=new vA(new et().setFromPoints([...u,...y.line.pts.map(D=>a(D.f,D.y,D.r))]),new gA({color:15920868,transparent:!0,opacity:.8,fog:!0})),C=a(y.line.pts[0].f,y.line.pts[0].y,y.line.pts[0].r),I=new te;b.onBeforeRender=(D,M,_)=>{b.material.opacity=u5(I.setFromMatrixPosition(_.matrixWorld).distanceTo(C))};let S=new ke(HA(12),new Rt({color:16777215})),R=y.line.pts[1];S.scale.setScalar(nl),S.position.copy(a(R.f,R.y-FA*nl,R.r));let T=v.group.children[0];v.group.remove(T);let z=p("rod_fittings",[v.group,S]);for(let D of[T,z])D.castShadow=!0;T.frustumCulled=!0,g.add(T,z,b),E.resting=[T,z,b];let k=[],Q=[];for(let D of r){let M=D.map(_=>h5(_[0]-ft.x,_[2]-ft.z));if(!(Math.max(...M)<.01&&!D.some(_=>Math.abs(_[0]-ft.x)<2.2&&Math.abs(_[2]-ft.z)<2.1)))for(let _=0;_<3;_++)k.push(D[_][0],D[_][1]+.012,D[_][2]),Q.push(M[_])}if(k.length){let D=new et;D.setAttribute("position",new Ke(k,3)),D.setAttribute("aWorn",new Ke(Q,1)),D.computeVertexNormals();let M=new Rt({color:13162854,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2,fog:!0});o(M);let _=M.onBeforeCompile,H=M.customProgramCacheKey.bind(M);M.onBeforeCompile=(q,W)=>{_.call(M,q,W),q.vertexShader=`attribute float aWorn; varying float vWorn, vWornUp; varying vec2 vWornXZ;
`+q.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vWorn = aWorn; vWornXZ = position.xz; vWornUp = position.y;`),q.fragmentShader=`varying float vWorn, vWornUp; varying vec2 vWornXZ;
float wornN(vec2 p){ vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f); float a = fract(sin(dot(i, vec2(127.1, 311.7))) * 43758.5), b = fract(sin(dot(i + vec2(1.0, 0.0), vec2(127.1, 311.7))) * 43758.5), c = fract(sin(dot(i + vec2(0.0, 1.0), vec2(127.1, 311.7))) * 43758.5), d = fract(sin(dot(i + 1.0, vec2(127.1, 311.7))) * 43758.5); return mix(mix(a, b, f.x), mix(c, d, f.x), f.y); }
`+q.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
            float wn = 0.6 * wornN(vWornXZ * 7.0) + 0.4 * wornN(vWornXZ * 19.0);
            vec2 q = vWornXZ - vec2(${ft.x},${ft.z});
            float fringe = 1.-smoothstep(1.14,2.04,length(q*vec2(.84,1.08))+.36*(wn-.5));
            float tread = smoothstep(0.,.52,vWorn-.55*(wn-.5));
            diffuseColor.a *= max(.39*fringe,.49*tread);
            diffuseColor.rgb *= mix(vec3(.65,1.,1.16),vec3(1.1,1.04,.84),tread);
            diffuseColor.rgb *= 0.9 + 0.2 * wn;

            float timber = length(vec2(q.x,max(0.,abs(q.y)-.59)));
            vec2 matEdge = max(abs(q-${si(It)}) - vec2(${It.halfF},${It.halfR}),0.);
            float contact = max(1.-smoothstep(.08,.37,timber),1.-smoothstep(.16,.36,length(q-${si(Kn.creel)})));
            contact = max(contact,.62*(1.-smoothstep(0.,.096,length(matEdge))));
            diffuseColor.rgb = mix(diffuseColor.rgb,vec3(.121,.211,.052),contact);
            diffuseColor.a = max(diffuseColor.a,.65*contact) * smoothstep(.09,.19,vWornUp);      // (not on the sand, nor out under the water: a green haze had lain there, V785)`)},M.customProgramCacheKey=()=>H()+"|worn";let U=new ke(D,M);U.renderOrder=1,g.add(U)}return E.picnic=Xd(ft,f,y,o),g.add(E.picnic),e.add(g),E.picnic.updateWorldMatrix(!0,!1),E.layout=y,console.info(`station: seat ${y.seat.y.toFixed(2)} m (${(y.seat.y-f(ft.x,ft.z)).toFixed(2)} over the turf), log pitched ${(y.log.pitch*57.3).toFixed(1)} deg, net at ${(y.net.up*57.3).toFixed(0)} deg, rod ${(y.rod.pitch*57.3).toFixed(0)} deg, ${r.length} turf triangles`),y}function w(y,v=()=>null){let u=0,b=(I,S)=>{if(!I||I.userData.station)return;I.userData.station=!0;let R=I.onBeforeCompile,T=I.customProgramCacheKey.bind(I);I.onBeforeCompile=(z,k)=>{R.call(I,z,k);for(let[Q,D]of S){if(!z.vertexShader.includes(Q)){console.warn("station: meadow anchor missing in",I.name||I.type,Q);continue}z.vertexShader=z.vertexShader.replace(Q,Q+D)}z.vertexShader=d5+z.vertexShader,S[0][0]===th&&z.fragmentShader?.includes("vEntryRest")&&(z.fragmentShader=z.fragmentShader.replace("#include <opaque_fragment>",`
            vec2 bankOffset = vEntryRest - vec2(${ft.x}, ${ft.z});
            float bankLight = 1.-smoothstep(1.6,5.6,dot(bankOffset,bankOffset));
            outgoingLight += vec3(.117,.166,.027)*bankLight*(1.-smoothstep(.06,.42,outgoingLight.g));
            #include <opaque_fragment>`))},I.customProgramCacheKey=()=>T()+"|station",I.needsUpdate=!0,u++},C=" if (stationTakesFlower(rootXZ, fract(seed * 3.7)) > 0.5) transformed.xyz = vec3(0.0, -1.0e4, 0.0);";return y.traverse(I=>{if(!I.isMesh)return;let S=I.material?.name||"";if(/blade/i.test(S))for(let R of[I.material,v(I.material)])b(R,[[th,`
#ifdef HAS_PHASE
 transformed *= stationTread(_root3.xz, fract(_phase * 13.7));
#else
 transformed *= stationTread(_root3.xz, 0.5);
#endif
`],[m5," if (stationTakes(_root, fract(r1 * 7.31)) > 0.5) transformed.xyz = vec3(0.0, -1.0e4, 0.0);"]]);/petal/i.test(S)&&(b(I.material,[[eh,C]]),b(I.customDepthMaterial,[[eh,C]]))}),u}let E={finish:{material:y=>new Rt({...y,fog:!0}),light:o},sampleGround:A,build:B,clearMeadow:w,ground:f,turfAt:s,group:g,layout:null,resting:[],SEAT:ft,footprint:{...ft,rug:It,creel:Kn.creel}};return E}var nh=`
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
`;var{sin:rh,cos:$l,tan:p5,abs:g5,min:W0,max:v5}=Math,Lt=(e,o,n)=>new te(e,o,n),as=.3176,U0=[[.0149,.0735],[.1634,.0662],[.3711,.1197]].map(([e,o])=>({y:-.1575,z:e,w:o,t:.0605,l:1.0776})),ah=[{y:.673,z:-.39,w:.1425,t:.04},{y:.362,z:-.289,w:.1375,t:.039},{y:.106,z:-.208,w:.098,t:.0375}].map((e,o)=>({...e,l:1.063-.004*o})),or={x:.8797,w:.065,t:.0665,z0:-.237,y:[-.296,.8125]},_r={x:.858,w:.051,y:-.2602,t:.0423,z:[-.15,.47]},Jt={x:.8925,w:.057,t:.0605,top:-.226,foot:-.839,z:[[-.0075,-.373],[.313,.373]],from:-.3},nr={x:.8945,w:.0355,y:-.6145,t:.0585,z:[-.135,.44]},x5=90,y5=Qr;function sh(e=Lt(1,1,1),o=!1,n=()=>Jt.foot){let{piece:t,bolt:a,mesh:r}=La(e,o,x5),i=Lt(1,0,0),c=Lt(0,$l(as),-rh(as));U0.forEach((A,s)=>t(1+s,Lt(-A.l+.004*s,A.y,A.z),Lt(A.l-.003*s,A.y,A.z),Lt(0,0,1),A.w,A.t,{r:.014,rows:26,dark:(f,l,p,g)=>{let B=g>.3?s<2:g<-.3?s>0:!1,w=(l+A.t)/(2*A.t);return(B?1-.72*W0(1,w*1.8):1)*(l>0?.72:1)}})),ah.forEach((A,s)=>t(4+s,Lt(-A.l,A.y,A.z),Lt(A.l,A.y,A.z),c,A.w,A.t,{r:.014,rows:s?26:46,dark:(f,l,p,g)=>g<-.3&&s<2?.62:g>.3&&s>0?.8:1}));for(let A of[-1,1]){let s=p5(as),f=l=>Lt(A*or.x,l,or.z0-s*1.013*l);t(A>0?7:8,f(or.y[0]),f(or.y[1]),i,or.w,or.t,{rows:14,r:.013,dark:(l,p,g,B,w)=>((or.y[0]+or.y[1])/2+g*$l(as)<-.1?.72:1)*(w<-.3||w>.3?1:.94)}),t(A>0?9:10,Lt(A*_r.x,_r.y,_r.z[0]),Lt(A*_r.x,_r.y,_r.z[1]),i,_r.w,_r.t,{rows:8,dark:()=>.62}),Jt.z.forEach(([l,p],g)=>{let B=y=>Lt(A*Jt.x,y,l+p*(Jt.from-y)),w=()=>{let y=Jt.foot;for(let v=0;v<4;v++)y=v5(Jt.foot-.6,W0(Jt.foot,n(A*Jt.x,l+p*(Jt.from-y))-.05));return y},x=w(),E=B(Jt.top).distanceTo(B(x))/2;t(11+g*2+(A>0?0:1),B(Jt.top),B(x),i,Jt.w,Jt.t,{rows:8,r:.013,dark:(y,v,u)=>.66+.34*W0(1,(u+E)/.1)})}),t(A>0?15:16,Lt(A*nr.x,nr.y,nr.z[0]),Lt(A*nr.x,nr.y,nr.z[1]),i,nr.w,nr.t,{rows:7,r:.01,caps:[0,0],dark:(l,p,g)=>.7+.3*W0(1,(.2875-g5(g)-.055)/.05)})}let h=0,d=Lt(0,rh(as),$l(as));for(let A of[-1,1]){for(let[s,f]of[[0,[0]],[1,[0]],[2,[-.048,.046]]])for(let l of f)a(Lt(A*(.872+.006*y5(h)),U0[s].y+U0[s].t-4e-4,U0[s].z+l),Lt(0,1,0),h++);ah.forEach((s,f)=>{for(let l of f<2?[-.055,.055]:[0])a(Lt(A*or.x,s.y,s.z).addScaledVector(c,l).addScaledVector(d,s.t-4e-4),d,h++)});for(let s of[-.288])for(let[f,l]of Jt.z)a(Lt(A*(Jt.x+Jt.w-4e-4),s,f+l*(Jt.from-s)),Lt(A,0,0),h++);for(let s of[-.119,.426])a(Lt(A*(Jt.x+Jt.w-4e-4),nr.y,s),Lt(A,0,0),h++)}let m=r();return m.computeBoundingSphere(),m.boundingBox=new lt(Lt(-1.081,-.841,-.567),Lt(1.08,.839,.564)).applyMatrix4(new je().makeScale(1/e.x,1/e.y,1/e.z)),m}var ih=Fa+`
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
`;function ch(e,o,n,t,a){e.onBeforeCompile=r=>{Object.assign(r.uniforms,{uBenchSun:o,uBenchLive:a,uShMatrix:n.matrix,uShMap:n.map,uShSize:n.size,uShOn:n.on,uShLite:n.lite}),r.vertexShader=`uniform mat4 uShMatrix; uniform vec3 uBenchSun; uniform float uBenchLive; attribute vec4 oak, oakHalf; varying vec3 vBenchNormal; varying vec4 vShCoord, vOak, vOakHalf;
`+r.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
      vBenchNormal=inverseTransformDirection(normalize(normalMatrix*normal),viewMatrix);
      vOak=oak; vOakHalf=oakHalf;
      vec3 benchWorld=(modelMatrix*vec4(position,1.)).xyz;

      float skim=1.-clamp(dot(vBenchNormal,normalize(mix(vec3(.840,.242,.485),uBenchSun,uBenchLive))),0.,1.);
      vShCoord=uShMatrix*vec4(benchWorld+vBenchNormal*mix(.015,.055,skim),1.);`),r.fragmentShader=`uniform vec3 uBenchSun; uniform float uBenchLive; varying vec3 vBenchNormal; varying vec4 vOak, vOakHalf;
`+ih+t+r.fragmentShader.replace("#include <opaque_fragment>",`
      vec3 key=normalize(mix(vec3(.840,.242,.485),uBenchSun,uBenchLive));
      float facing=sceneFacing(vBenchNormal,key);
      shFaces=facing; float visibility=mix(1.,meadowShadow(),uBenchLive);
      float sunlight=facing*visibility;
      vec3 wood=benchOak(vOak,vOakHalf,vBenchNormal,smoothstep(.08,.78,sunlight));

      vec3 around=mix(vec3(.88,.96,.70),vec3(1.38,1.56,1.80),smoothstep(-.6,1.,vBenchNormal.y));
      outgoingLight=wood*mix(.60*around,vec3(1.48),pow(sunlight,1.12))*sceneShadowContrast(sunlight);
      outgoingLight=mix(outgoingLight,vec3(.46,.315,.175)*mix(.50,1.12,max(sunlight,.55*visibility)),.72*benchEdge(vOak,vOakHalf));
      #include <opaque_fragment>`)},e.customProgramCacheKey=()=>"bench-oak-v759"}var{abs:ia,sin:ss,cos:lh,pow:fh,max:ii}=Math;function Ah(e){let o=0;for(let n=0;n<e.count;n++){if(ia(e.getY(n))>.002)continue;let t=e.getX(n),a=e.getZ(n),r=yt.x[t<0?0:1],i=yt.z[a<0?0:1];ia(t-r)>.17||ia(a-i)>.13||(e.setX(n,r+(t<0?.082:-.082)),e.setZ(n,i+(a<0?.082:-.082)),o++)}return o&&(e.needsUpdate=!0),o}function uh(e,o,n){let i=[],c=[],h=[];function d(l,p,g,B,w){let x=l*e*.5,E=p*n*.5,y=ia(x),v=ia(E),u=.082,b=ii(0,y-e*.5+u),C=ii(0,v-n*.5+u),I=1-u/ii(u,Math.sqrt(b*b+C*C)),S=Math.exp(-10*(x-.034)*(x-.034)),R=fh(ii(0,p),6),T=(q,W)=>ii(0,1-ia(x-q)/W),z=R*(.023*T(-.49,.094)+.012*T(-.254,.042)+.027*T(.49,.061)+.009*T(.394,.092)),k=.0029*ss(17*x+7*E)+.002*ss(4*x-22*E+.7),Q=fh(ia(l),6),D=o*.5-B+k-.007*S-.003*R-z*w,M=.0023*lh(32*x+3*E)+.003*ss(12*x+7*E),_=x-l*(g+b*I)-l*Q*(.006+.008*lh(14*E)+.002*ss(19*E+D*74)),H=E-p*(g+C*I)-R*(.006+.01*S+M+z*w*.69);i.push(_,D,H);let U=(.94+.027*ss(16*x+3*p)+.034*ss(3*x-8*E)+S*.106)*(1-.27*z/.024)*(1+.092*w);return c.push(.52*U,.437*U,.32*U),i.length/3-1}for(let l=0;l<=16;l++)for(let p=0;p<=36;p++){let g=d(2*p/36-1,2*l/16-1,.034,0,0);!p||!l||(p===1&&l===1||p===36&&l===16?h.push(g-37-1,g-1,g,g-37-1,g,g-37):h.push(g-37-1,g-1,g-37,g-37,g-1,g))}let m=[];for(let l=0;l<36;l++)m.push(l);for(let l=0;l<16;l++)m.push(l*37+36);for(let l=36;l>0;l--)m.push(592+l);for(let l=16;l>0;l--)m.push(l*37);let A=m;for(let[l,p,g]of[[.012,.004,.42],[.003,.013,.94],[0,.029,.81],[-.003,.071,.17],[-.014,.153,0],[-.014,o,0]]){let B=m.map(w=>d(2*(w%37)/36-1,2*Math.floor(w/37)/16-1,l,p,g));for(let w=0;w<B.length;w++){let x=(w+1)%B.length;h.push(A[w],A[x],B[w],A[x],B[x],B[w])}A=B}let s=d(0,0,0,o,0);for(let l=0;l<A.length;l++)h.push(A[l],A[(l+1)%A.length],s);let f=new et;return f.setAttribute("position",new Ke(i,3)),f.setAttribute("color",new Ke(c,3)),f.setIndex(h),f.computeVertexNormals(),f}function dh(e){let o=e.onBeforeCompile,n=e.customProgramCacheKey.bind(e);e.map=null,e.vertexColors=!0,e.color.set(16777215),e.onBeforeCompile=t=>{o(t),t.uniforms.uGardenBrush=No(),t.vertexShader=`varying vec3 vStone;
`+t.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vStone=position;`),t.fragmentShader=`varying vec3 vStone;
`+t.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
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
      `)},e.customProgramCacheKey=()=>n()+"-limestone"}var hh=`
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
}`;var w5=`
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
}`,E5=`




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
}`;function q0(e,o,n,t,a,r=null,i=!1){e.onBeforeCompile=c=>{Object.assign(c.uniforms,{uGardenSun:o,uGardenLive:a,uShMatrix:n.matrix,uShMap:n.map,uShSize:n.size,uShOn:n.on,uShLite:n.lite}),i&&(c.uniforms.uTimber=Ir(),c.vertexShader=`varying vec3 vPlank;
`+c.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vPlank=position;`),c.fragmentShader=`uniform mat4 modelMatrix;
`+Ha+Cr+hh+E5+w5+`varying vec3 vPlank;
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
        }`)),i&&(c.uniforms.uGardenBrush=No()),r&&(c.uniforms.uSillFlowerDetail={value:r},c.vertexShader=`varying vec2 vSillUv; varying float vSillHeight;
`+c.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
        vSillUv=uv; vSillHeight=position.y;`),c.fragmentShader=`uniform sampler2D uSillFlowerDetail; varying vec2 vSillUv; varying float vSillHeight;
`+c.fragmentShader),c.vertexShader=c.vertexShader.replace("#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )","#if 1"),c.vertexShader=`uniform mat4 uShMatrix; varying vec2 vGardenGround; varying vec3 vGardenNormal; varying vec4 vShCoord;
`+c.vertexShader.replace("#include <project_vertex>",`
      vGardenNormal=inverseTransformDirection(normalize(transformedNormal),viewMatrix);
      vec3 gardenWorld=(modelMatrix*vec4(transformed,1.)).xyz; vGardenGround=gardenWorld.xz;
      vShCoord=uShMatrix*vec4(gardenWorld+vGardenNormal*.025,1.);
      #include <project_vertex>`),c.fragmentShader=`uniform vec3 uGardenSun; uniform float uGardenLive; varying vec2 vGardenGround; varying vec3 vGardenNormal;
`+t+c.fragmentShader.replace("#include <opaque_fragment>",`
      vec3 key=normalize(mix(vec3(.840,.242,.485),uGardenSun,uGardenLive));
      float facing=sceneFacing(vGardenNormal,key);
      shFaces=facing; float visibility=mix(1.,meadowShadow(),uGardenLive);
      outgoingLight=diffuseColor.rgb*(.72+.60*facing*visibility)*sceneShadowContrast(facing*visibility);
      ${i?"if(vPlank.z< -7.)outgoingLight+=diffuseColor.rgb*porchLight(vPlank,vGardenNormal*mat3(modelMatrix),1./gl_FragCoord.w)*1.7;":""}
      ${r?`

      vec3 detail=texture2D(uSillFlowerDetail,vSillUv).rgb;
      float value=max(detail.r,max(detail.g,detail.b));
      float pigmentDetail=.36+.86*smoothstep(.015,.72,value);
      float foliage=smoothstep(1.14,1.19,vSillHeight);
      outgoingLight*=mix(.96,pigmentDetail,foliage);`:""}
      #include <opaque_fragment>`)},e.customProgramCacheKey=()=>"garden-paint-v647-"+!!r+"-"+i}var b5=`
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
`;function mh(e,o,n,t){let a=e.onBeforeCompile,r=e.customProgramCacheKey.bind(e);e.onBeforeCompile=i=>{a(i),e.isMeshDepthMaterial||Eu(i),Object.assign(i.uniforms,{uSillField:o.uTex,uSillFieldMin:o.uMin,uSillFieldSize:o.uSize,uSillTime:n,uSillWorldToLocal:{value:t}}),i.vertexShader=b5+i.vertexShader,i.vertexShader=i.vertexShader.replace("#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )","#if 1"),i.vertexShader=i.vertexShader.replace("#include <beginnormal_vertex>",`#include <beginnormal_vertex>
      float sillSlope=2.*sillFlex(position)/stemLength(position);
      if(position.z>1.076&&position.y<(position.x<0.?.611:.568))sillSlope*=-.5;
      objectNormal.y-=dot(objectNormal,sillBreeze(position))*sillSlope;`),i.vertexShader=i.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
      float sillWeight=sillFlex(position);
      transformed+=sillBreeze(position)*sillWeight*sillWeight;`)},e.customProgramCacheKey=()=>r()+"-sill-wind-v369g"}var B5=["ground","patch","band","lawn","shallows","rows","grass","shade","shadow","soft","house","warp"],I5=new Set(typeof location<"u"?(new URLSearchParams(location.search).get("lookoff")||"").split(",").filter(Boolean):[]),go=new Set(B5.filter(e=>!I5.has(e))),ph=[...go].map(e=>{let o="LOOK_"+e.toUpperCase();return`#ifndef ${o}
#define ${o}
#endif
`}).join("");var is=`
float hwHash(vec2 p){ p=fract(p*vec2(123.34,456.21)); p+=dot(p,p+45.32); return fract(p.x*p.y); }
float hwNoise(vec2 p){ vec2 i=floor(p), f=fract(p); f=f*f*(3.-2.*f);
  return mix(mix(hwHash(i),hwHash(i+vec2(1.,0.)),f.x),mix(hwHash(i+vec2(0.,1.)),hwHash(i+vec2(1.)),f.x),f.y); }
float hwFbm(vec2 p){ return .55*hwNoise(p)+.30*hwNoise(p*2.07+vec2(7.1,3.3))+.15*hwNoise(p*4.13+vec2(1.7,9.2)); }


float hwNear(){
  float d=1./gl_FragCoord.w;
  return .104*(1.-smoothstep(60.,65.,d))+.77*(1.-smoothstep(9.,44.,d));
}
`,ca=16,dn={rect:{value:Array.from({length:ca},()=>new xt(0,0,-1,-1))},no:{value:new Float32Array(ca)},span:{value:Array.from({length:4},()=>new Te(0,0))},kind:{value:new Float32Array(ca)},n:0},ci=[];function gh(e,o=!1,n=-3.52,t=1.47){if(dn.n>=ca)return;let a=e.max.x-e.min.x,r=e.max.z-e.min.z,i={rect:null,wall:0,kind:o?1:0,no:dn.n++};r<a?(i.rect=[e.min.x,e.min.y,e.max.x,e.max.y],i.wall=e.min.z>n?0:1):(i.rect=[-e.max.z,e.min.y,-e.min.z,e.max.y],i.wall=e.min.x<t?2:3),ci.push(i),ci.sort((c,h)=>c.wall-h.wall||c.no-h.no),ci.forEach((c,h)=>{dn.rect.value[h].fromArray(c.rect),dn.kind.value[h]=c.kind,dn.no.value[h]=c.no}),dn.span.value.forEach((c,h)=>c.set(ci.filter(d=>d.wall<h).length,ci.filter(d=>d.wall<=h).length))}var vh=`uniform vec4 uHwOpen[${ca}]; uniform vec2 uHwOpenSpan[4]; uniform float uHwOpenNo[${ca}], uHwOpenKind[${ca}];
`,xh=`{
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
}`,yh=`{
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
}`,wh=`{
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
}`,Eh=`{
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
}`;var bh=go.has("house");function Bh(e,o,n,t,a,r,i=!1){let c=h=>new o.Color(...h.map(d=>d/255)).convertSRGBToLinear();e.onBeforeCompile=h=>{Object.assign(h.uniforms,{uChimneySun:n,uChimneyLive:r,uChimneyLit:{value:c(i?[103,106,98]:bh?[152,120,92]:[169,155,128])},uChimneyShade:{value:c(i?[43,47,43]:bh?[54,41,26]:[49,54,45])},uChimneyMedian:{value:c(i?[147,151,149]:[197,177,151])},uShMatrix:t.matrix,uShMap:t.map,uShSize:t.size,uShOn:t.on,uShLite:t.lite}),h.vertexShader=`uniform mat4 uShMatrix; varying vec4 vShCoord; varying vec3 vChimneyNormal; varying vec3 vChimneyLocal;
`+h.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
   vec3 world=(modelMatrix*vec4(position,1.)).xyz;
   vChimneyLocal=position;
   vChimneyNormal=inverseTransformDirection(normalize(normalMatrix*normal),viewMatrix);
   vShCoord=uShMatrix*vec4(world+vChimneyNormal*.055,1.);`),h.fragmentShader=`uniform vec3 uChimneySun,uChimneyLit,uChimneyShade,uChimneyMedian; uniform float uChimneyLive; varying vec3 vChimneyNormal; varying vec3 vChimneyLocal;
`+is+a+h.fragmentShader.replace("#include <opaque_fragment>",`
   vec3 n=normalize(vChimneyNormal);
   vec3 key=normalize(mix(vec3(.840,.242,.485),uChimneySun,uChimneyLive));
   float facing=smoothstep(-.025,.72,dot(n,key));
   shFaces=facing; float visibility=mix(1.,meadowShadow(),uChimneyLive);
   vec3 pigment=mix(vec3(1.),clamp(diffuseColor.rgb/uChimneyMedian,vec3(.48),vec3(1.48)),${i?".94":".22"});
   outgoingLight=mix(mix(uChimneyShade,uChimneyLit,.09),uChimneyLit,facing*visibility)*pigment*sceneShadowContrast(facing*visibility);

   outgoingLight*=mix(vec3(1.),vec3(1.75,2.0,2.65)*(.90+.16*n.y),smoothstep(.25,.8,dot(n.xz,vec2(-.765,-.644)))*(1.-facing*visibility)*uChimneyLive);
   ${i?"":Eh}
   #include <opaque_fragment>`)},e.customProgramCacheKey=()=>"weathered-chimney-v568-plain-"+i}var Ih=`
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
`;var Uo=.05,rr=800,cs=720,ls=-12,li=-20,{smoothstep:Ch}=Dt;function V0(e,o){return(o===2?.1:.16)*Math.sin(.38*e+o*2.1)+.05*Math.sin(e*1.05+.7)}function fs(e,o){return o===1?.34+.07*Math.sin(e*.5+1):o===2?.68+.09*Math.sin(.45*e+2):.52+.1*Math.sin(.42*e+.4)}function Sh(e){let o=367,n=()=>(o=Math.imul(o,1664525)+1013904223>>>0)/4294967296,t=new Float32Array(rr*cs*2);function a(d,m,A,s,f){let l=(d-ls)/Uo-.5,p=(m-li)/Uo-.5;for(let g=Math.max(0,Math.ceil(p-11));g<=Math.min(cs-1,p+11);g++)for(let B=Math.max(0,Math.ceil(l-11));B<=Math.min(rr-1,l+11);B++){let w=(B-l)*Uo,x=(g-p)*Uo,E=w*A+x*s,y=x*A-w*s,v=1-E*E*20-y*y*64,u=1-E*E*3.45-y*y*5.4,b=2*(g*rr+B);v>0&&(t[b]+=f*v*v),u>0&&(t[b+1]+=f*u*u)}}for(let[d,m]of e.entries()){let A=0,s=m.slice(1).map(([p,g],B)=>{let[w,x]=m[B],E=p-w,y=g-x,v=Math.hypot(E,y);return A+=v,{x:w,z:x,u:E/v,v:y/v,start:A-v,end:A}}),f=[132,48,138][d],l=[4.3,3.1,1.35][d];for(let p=0;p<f;p++){let g=p%9===0,B=(n()+n()+n()-1.5)*.78+(g?(p%2?1:-1)*1.13:0),w=6.283*n(),x=.51+.21*n(),E=p%2?1:-1,y=0,v=A-n()**2*l;for(let u=n()*x;u<v;u+=x+.11*(n()-.5)){for(;u>s[y].end;)y++;let b=s[y],C=u-b.start,I=d===1?0:1-Ch(u,.15,2.2),S=fs(u,d)+.3*I,R=B+.19*Math.sin(w+u*1.12)+.13*(n()-.5),T=V0(u,d)+S*R+E*(.068+.042*n()),z=b.x+C*b.u-T*b.v,k=b.z+C*b.v+T*b.u;a(z,k,b.u,b.v,(g?.72:1)*(1-Ch(u,v-.85,v))),E=-E}}}let r=new Uint8Array(t.length);for(let d=0;d<t.length;d+=2)t[d+1]&&(r[d]=Math.round(255*(1-Math.exp(-.154*t[d]))),r[d+1]=Math.round(255*(1-Math.exp(-.027*t[d+1]))));for(let d=Math.floor((11-li)/Uo);d<cs;d++){let m=li+(d+.5)*Uo;for(let A=Math.floor((9-ls)/Uo);A<(12-ls)/Uo;A++){let s=ls+(A+.5)*Uo,f=ad(s,m);if(!f)continue;let l=2*(d*rr+A);r[l]=Math.max(r[l],Math.round(255*.73*f)),r[l+1]=Math.max(r[l+1],Math.round(255*.84*Math.sqrt(f)))}}t=null;let i=new jo(r,rr,cs,Mn);i.minFilter=i.magFilter=Ao,i.needsUpdate=!0;let c=new xt(ls,li,Uo*rr,Uo*cs);function h(d,m,A=0){let s=(d-ls)/Uo-.5,f=(m-li)/Uo-.5,l=Math.floor(s),p=Math.floor(f);if(l<0||p<0||l>=rr-1||p>=cs-1)return 0;let g=(p*rr+l)*2+A,B=g+2*rr;return((r[g]*(1-s+l)+r[g+2]*(s-l))*(1-f+p)+(r[B]*(1-s+l)+r[B+2]*(s-l))*(f-p))/255}return{texture:i,frame:c,sample:h}}var Mh=go.has("ground"),Qh=[[2.4,-1.85],[2.9,-1.45],[4.6,-.25],[6.6,1.15],[8.3,2.9],[9.5,5],[10.3,7.2],[10.6,9.6],[10.6,12],[10.5,14.8]],Rh=[[-5.1,-7.15],[-5.7,-7.21],[-6.36,-8.2],[-7.32,-9.25],[-8.25,-10.2],[-8.98,-11.33],[-9.51,-12.54],[-9.77,-13.85],[-9.8,-15.24],[-9.51,-16.66],[-9.03,-17.85]],kh=[[8.3,2.9],[12,2.4],[16.1,1.6],[20.4,.9],[24,-.8],[26,-1.8]];function C5(e,{N:o,x0:n,z0:t,cw:a,ch:r}){let c=7.839999999999999;for(let h of[Qh,kh,Rh])for(let d=1;d<h.length;d++){let[m,A]=h[d-1],[s,f]=h[d],l=s-m,p=f-A,g=l*l+p*p,B=Math.max(0,Math.floor((Math.min(m,s)-2.8-n)/a)),w=Math.min(o-1,Math.ceil((Math.max(m,s)+2.8-n)/a)),x=Math.max(0,Math.floor((Math.min(A,f)-2.8-t)/r)),E=Math.min(o-1,Math.ceil((Math.max(A,f)+2.8-t)/r));for(let y=x;y<=E;y++){let v=t+y*r-A;for(let u=B;u<=w;u++){let b=n+u*a-m,C=Math.max(0,Math.min(1,(b*l+v*p)/g)),I=b-C*l,S=v-C*p,R=I*I+S*S;if(R>=c)continue;let T=(y*o+u)*4;e[T]=Math.max(e[T],Math.round(255*(1-As(1.6,2.8,Math.sqrt(R)))))}}}}var As=(e,o,n)=>{let t=Math.min(Math.max((n-e)/(o-e),0),1);return t*t*(3-2*t)};function S5(e,o){let n=Math.sin(e*127.1+o*311.7)*43758.5453;return n-Math.floor(n)}function Zl(e,o,n,t=0,a=0){let{N:r,x0:i,z0:c,cw:h,ch:d}=e;function m(l,p,g,B){let w=new Int32Array(r),x=new Float64Array(r),E=Math.floor(l*g+B);for(let y=0;y<r;y++){let v=(l+y*p)*g+B,u=Math.floor(v),b=v-u;w[y]=u-E,x[y]=b*b*(3-2*b)}return{first:E,index:w,weight:x,n:w[r-1]+2}}let A=m(i,h,o,t),s=m(c,d,n,a),f=new Float64Array(A.n*s.n);for(let l=0;l<s.n;l++)for(let p=0;p<A.n;p++)f[p+l*A.n]=S5(A.first+p,s.first+l);return(l,p)=>{let g=A.index[l]+s.index[p]*A.n,B=A.weight[l],w=s.weight[p],x=f[g]*(1-B)+f[g+1]*B,E=f[g+A.n]*(1-B)+f[g+A.n+1]*B;return x*(1-w)+E*w}}function M5({N:e,cw:o,ch:n,h:t},a,r,i){let c=(o+n)*.25,h=Math.max(o,n);for(let d=0,m=0;d<e;d++)for(let A=0;A<e;A++,m++){let s=i[m]-r[m],f=Math.abs(s),l=s-Math.sign(s)*Math.min(c,f*.5);if(f<2*h&&A>0&&A<e-1&&d>0&&d<e-1){let p=(t[m+1]-t[m-1])/(2*o),g=(t[m+e]-t[m-e])/(2*n),B=Math.sqrt(p*p+g*g);if(B>.001){let w=Math.max(-f,Math.min(f,(a-t[m])/B));l+=(w-l)*(1-As(h,2*h,f))}}i[m]=Math.max(-8,Math.min(8,l))}return i}function Th(e,o=.02,n={}){let{N:t,x0:a,z0:r,cw:i,ch:c,h}=e,d=Math.hypot(i,c),m=y=>{let v=new Float32Array(t*t);for(let u=0;u<t*t;u++)v[u]=y(u)?1e9:0;for(let u=0;u<t;u++)for(let b=0;b<t;b++){let C=u*t+b;if(!v[C])continue;let I=v[C];b>0&&(I=Math.min(I,v[C-1]+i)),u>0&&(I=Math.min(I,v[C-t]+c),b>0&&(I=Math.min(I,v[C-t-1]+d)),b<t-1&&(I=Math.min(I,v[C-t+1]+d))),v[C]=I}for(let u=t-1;u>=0;u--)for(let b=t-1;b>=0;b--){let C=u*t+b;if(!v[C])continue;let I=v[C];b<t-1&&(I=Math.min(I,v[C+1]+i)),u<t-1&&(I=Math.min(I,v[C+t]+c),b<t-1&&(I=Math.min(I,v[C+t+1]+d)),b>0&&(I=Math.min(I,v[C+t-1]+d))),v[C]=I}return v},A=m(y=>h[y]>o),s=m(y=>!(h[y]>o)),f=M5(e,o,A,s),l=new Uint8Array(t*t*4);C5(l,e);let p=Zl(e,.075,.15,1.3,2.1),g=Zl(e,.17,.3,5,9),B=go.has("band")?Zl(e,.3,.3):null;for(let y=0;y<t;y++)for(let v=0;v<t;v++){let u=y*t+v,b=a+v*i,C=r+y*c,I=Math.max(v-1,0),S=Math.min(v+1,t-1),R=Math.max(y-1,0),T=Math.min(y+1,t-1),z=(h[y*t+S]-h[y*t+I])/((S-I)*i),k=(h[T*t+v]-h[R*t+v])/((T-R)*c),Q=Math.sqrt(z*z+1+k*k),D=(-z*.84+.242-k*.485)/Q,M=Math.min(Math.max(1+.85*(D/.242-1),.75),1.3),_=.62*(p(v,y)-.5)+.38*(g(v,y)-.5);if(_=Math.tanh(4*_)*.5,M*=1+.3*_,B){let ee=Math.hypot(15.3,5.4),ne=((b-11.5)*15.3+(C- -7.7)*5.4)/(ee*ee),oe=-5.4/ee,L=15.3/ee,F=(b-11.5)*oe+(C- -7.7)*L+2.5*(B(v,y)-.5),J=As(-1,1.5,F)*(1-As(4,14,F))*As(-.1,.1,ne)*(1-As(.92,1.12,ne));M*=1-.52*J}let H=Math.min(1,Math.max(0,.5+(M-1)/.84));l[u*4+1]=Math.round(Math.min(A[u]/6,1)*255),l[u*4+2]=Math.round(H*255),l[u*4+3]=Math.round((.5+f[u]/16)*255)}let w=new jo(l,t,t,Ho,uo);w.magFilter=Ao,w.minFilter=Ao,w.generateMipmaps=!1,w.wrapS=w.wrapT=Ji,w.flipY=!1,w.needsUpdate=!0;let x=new xt(a-.5*i,r-.5*c,t*i,t*c),E=Sh([us,ds,hs]);return{tex:w,wear:E,uniforms:{uTurf:{value:null},uBedTile:Mr.bed,uTread:{value:E.texture},uTreadFrame:{value:E.frame},uTreeFoot:{value:new Te(n.trunk?.[0]??-1e3,n.trunk?.[2]??-1e3)},uStoneFrame:{value:new xt},uStoneHalf:{value:new Te},uHomeFrame:{value:new xt},uHomeHalf:{value:new Te},uGround:{value:w},uGroundBox:{value:x}}}}function ef(e){let o=[];for(let n=0;n+1<e.length;n++){let t=e[Math.max(n-1,0)],a=e[n],r=e[n+1],i=e[Math.min(n+2,e.length-1)],c=Math.max(1,Math.ceil(Math.hypot(r[0]-a[0],r[1]-a[1])/.8));for(let h=0;h<c;h++){let d=h/c,m=d*d,A=m*d;o.push([0,1].map(s=>.5*(2*a[s]+(-t[s]+r[s])*d+(2*t[s]-5*a[s]+4*r[s]-i[s])*m+(-t[s]+3*a[s]-3*r[s]+i[s])*A)))}}return o.push(e[e.length-1]),o}var tf=e=>e.slice(1).reduce((o,n,t)=>o+Math.hypot(n[0]-e[t][0],n[1]-e[t][1]),0),us=ef(Qh),ds=ef(kh),hs=ef(Rh),mE=tf(us),pE=tf(ds),gE=tf(hs),Lr=ph,ar=Sr+`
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

float earthLaid=0., earthSun=1.;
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
    laid*=1.+clamp(5.5*(dirtSkin(q-ray*.022)-dirtSkin(q+ray*.022)),-.13,.13)*mix(.25,1.,earthSun)*(1.-smoothstep(.0,.16,abs(skin-.50)));
    e=mix(e,laid,.88*calm*smoothstep(.25,.75,soil));
    float dent=gpNoise((xz+ray*.05)*5.3)-gpNoise((xz-ray*.05)*5.3)+.6*(gpNoise((xz+ray*.03)*11.7+3.)-gpNoise((xz-ray*.03)*11.7+3.));
    e*=1.+nearDirt*soil*clamp(-.42*dent*dust,-.20,.20)*mix(.25,1.,earthSun);
  }
  e*=mix(vec3(1.),vec3(.58,.60,.72),.80*lip);

  float across=smoothstep(50.,105.,length(cameraPosition.xz-xz));
  earthLaid=soil*(1.-across);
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
`;var qo={half:55,near:200,far:700},Dh={tan:.012,max:.5},K0=e=>e.toFixed(4),fi="vec2 shadeWander(vec2 p){return .30*vec2(sin(p.x*1.7+1.9*sin(p.y*.83)),sin(p.y*1.9+1.7*sin(p.x*.71+2.)));}",_h=`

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
 float shK=4096./uShSize.x,texM=${K0(2*qo.half)}/uShSize.x,rFar=${K0(Dh.max)}/texM;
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


  float w=mix(dmin,dz/n,.25)*${K0(qo.far-qo.near)}*${K0(Dh.tan)}/texM;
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
`,Bo=Lr+Sr+`
uniform sampler2D uShMap;
uniform vec2 uShSize;
uniform float uShOn;
uniform float uShLite;
varying vec4 vShCoord;
${_h}vec3 sceneShadeTint(float lit){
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
`,Q5=`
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
`,R5=`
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
`,zh="vec3(.97815,0.,.20791)",Ai=`
#ifdef SHADE_AT_POINTS
${Lr}
uniform sampler2D uShMap; uniform vec2 uShSize; uniform float uShOn, uShLite; varying float vShade;
${_h}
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
`;function en(e,o,n,t,{wind:a=!1,turf:r=!1,glass:i=!1,roof:c=!1,bark:h=!1,soft:d=!1,stiff:m=!1,skim:A=!1,trim:s=!1,leafy:f=!1,low:l=!1,houseCentre:p=null,bank:g=null,ground:B=null}={}){let w=!!e.userData.glints,x=e.onBeforeCompile,E=e.customProgramCacheKey.bind(e);e.onBeforeCompile=y=>{x(y),(r||h||s)&&(y.uniforms.uGardenBrush=No()),c&&(y.uniforms.uLimeTile=Mr.lime),y.vertexShader=y.vertexShader.replace("#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )","#if 1"),Object.assign(y.uniforms,{uSceneSun:o,uSceneLive:t,uShMatrix:n.matrix,uShMap:n.map,uShSize:n.size,uShOn:n.on,uShLite:n.lite}),s&&(y.uniforms.uHouseCentre={value:p},y.uniforms.uTimber=Ir()),r&&B&&Object.assign(y.uniforms,B.uniforms),r&&B&&g&&Object.assign(y.uniforms,{uSea:g.level,uBankTime:g.time});let v=A&&g;v&&Object.assign(y.uniforms,{uSkimSea:g.level,uSkimTime:g.time});let u=r&&B&&!a;y.vertexShader=(u?`uniform vec4 uHomeFrame; uniform vec2 uHomeHalf, uTreeFoot;
`+fi+`
`:"")+`varying vec2 vSceneGround; varying vec3 vSceneNormal; varying vec3 vSceneWorld;
`+(c?`varying vec3 vRoofLocal, vSlopeNormal;
`:"")+(a?"":`uniform mat4 uShMatrix; varying vec4 vShCoord;
`)+y.vertexShader.replace("#include <project_vertex>",`${c?"vRoofLocal=position; vSlopeNormal=inverseTransformDirection(normalize(normalMatrix*vec3(0.,1.,position.z>-3.52?.886:-.886)),viewMatrix);":""}
   vSceneWorld=(modelMatrix*vec4(transformed,1.)).xyz;
   vSceneGround=vSceneWorld.xz;
   vSceneNormal=inverseTransformDirection(normalize(transformedNormal),viewMatrix);
   ${a?"":`vShCoord=uShMatrix*vec4((modelMatrix*vec4(transformed,1.)).xyz+vSceneNormal*${c?".012":A?"mix(.025,.062,1.-clamp(dot(vSceneNormal,uSceneSun),0.,1.))":".025"}${m?"+uSceneSun*.9":""},1.);`}
   ${u?`{
     vec2 d=vSceneGround-uHomeFrame.xy, out_=max(abs(vec2(dot(d,uHomeFrame.zw),dot(d,vec2(-uHomeFrame.w,uHomeFrame.z))))-uHomeHalf,0.);
     vec2 w=shadeWander(vSceneGround)*smoothstep(.9,2.4,length(out_))*smoothstep(1.,3.,distance(vSceneGround,uTreeFoot));
     vShCoord+=uShMatrix*vec4(w.x,0.,w.y,0.); }`:""}
   #include <project_vertex>`),(m||A)&&(y.vertexShader=`uniform vec3 uSceneSun;
`+y.vertexShader),h&&(y.vertexShader=`varying vec3 vWoodRest;
`+y.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
#ifndef WOOD_REST
#define WOOD_REST position
#endif
 vWoodRest=WOOD_REST;`),y.fragmentShader=`varying vec3 vWoodRest;
`+Q5+R5+y.fragmentShader);let b=r&&B?`uniform mat4 uShMatrix;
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
`:"",C=A?`uniform mat4 uShMatrix;
  float timberShadow(){
    if(uShOn<.01||shFaces<=0.)return 1.;
    vec3 c=vShCoord.xyz/vShCoord.w;
    if(c.x<0.||c.x>1.||c.y<0.||c.y>1.||c.z<0.||c.z>1.)return 1.;
    vec3 n=vSceneNormal,g=n.x*cross(uShMatrix[1].xyz,uShMatrix[2].xyz)+n.y*cross(uShMatrix[2].xyz,uShMatrix[0].xyz)+n.z*cross(uShMatrix[0].xyz,uShMatrix[1].xyz);
    vec2 slope=abs(g.z)>1e-9?clamp(-g.xy/g.z,-.6,.6):vec2(0.);
    return scenePcf(c,slope,1.6);
  }
`:"",I=`
   vec3 sceneKey=normalize(mix(vec3(.840,.242,.485),uSceneSun,uSceneLive));
   ${h?`{ vec3 skin=normalize(vSceneNormal),look=normalize(vSceneWorld-cameraPosition); if(dot(skin,look)>0.)skin=-skin;
     shFaces=max(sceneFacing(vSceneNormal,sceneKey),smoothstep(-.42,.12,dot(skin,sceneKey))*max(0.,dot(look,sceneKey))); }`:""}
   ${r||h||f||w?"":`shFaces=${c?"max(sceneFacing(vSlopeNormal,sceneKey),sceneFacing(vSceneNormal,sceneKey))":"sceneFacing(vSceneNormal,sceneKey)"};`}
   ${c?"shNear=1.;":""}
   float sceneVisibility=mix(1.,${r&&B?"apronShadow(vSceneGround)":A?"timberShadow()":h||m?"meadowShadowFast()":"meadowShadow()"},uSceneLive);
   ${r?"outgoingLight=sceneMeadowPigment(outgoingLight,vSceneGround);":""}
   ${r&&B?"earthSun=mix(1.,sceneVisibility,uSceneLive);outgoingLight=gardenContact(groundDirt(turfDepth(groundPaint(outgoingLight,vSceneGround),vSceneGround,dot(footTraffic(vSceneGround),vec2(.69,.31)),length(fwidth(vSceneGround))),vSceneGround,length(fwidth(vSceneGround))),vSceneGround);":""}
   ${r&&B&&g?"outgoingLight=paintBank(outgoingLight,vSceneWorld,length(fwidth(vSceneGround)));":""}
   ${h?`{ float f=sceneFacing(vSceneNormal,sceneKey)*sceneVisibility;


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
      outgoingLight+=rim*(.30+1.2*splitBark.g)*vec3(.74,.37,.10); }`:d?`{ float f=sceneFacing(vSceneNormal,sceneKey)*sceneVisibility;
      outgoingLight *= mix(1.,(.80+.28*f)*mix(.86,1.,smoothstep(0.,.85,f)),uSceneLive);

      vec3 look=vSceneWorld-cameraPosition; float away=length(look); look/=away; vec3 toEye=vSceneNormal/max(length(vSceneNormal),1e-4);
      if(dot(toEye,look)>0.)toEye=-toEye;

      float dyed=vCloth.w<2.5||vCloth.w>5.5&&vCloth.w<6.5?1.:0., turn=dot(toEye,${zh})*sign(dot(sceneKey,${zh}))*(1.-smoothstep(9.,18.,away))*step(1.5,vCloth.w);
      outgoingLight*=mix(vec3(1.),vec3(1.)+turn*mix(vec3(.11,.10,.08),vec3(.20,.27,.30),dyed),uSceneLive);
      float through=smoothstep(.02,.62,-dot(toEye,sceneKey))*(1.-smoothstep(16.,40.,away))*step(1.5,vCloth.w)*(1.-.42*(1.-smoothstep(.017,.026,vCloth.z)));
      outgoingLight*=mix(vec3(1.),mix(vec3(1.),vec3(2.05,1.90,1.62),through),uSceneLive); }`:f?`{
      float up=sceneFacing(vSceneNormal,sceneKey);${l?" up=mix(sceneFacing(vec3(0.,1.,0.),sceneKey),up,mix(.25,1.,sceneVisibility));":""}
      vec3 sunlit=sceneSurfaceLight(up,1.)*sceneShadeTint(up);
      vec3 sunk=sceneTurfLight(sceneVisibility)*sceneTurfTint(sceneVisibility)/(sceneTurfLight(1.)*sceneTurfTint(1.));

      vec3 look=vSceneWorld-cameraPosition; float away=length(look), against=max(0.,dot(look/away,sceneKey));
      float through=against*against*against*sceneVisibility*(1.-smoothstep(9.,26.,away));
      outgoingLight*=mix(vec3(1.),sunlit*mix(vec3(1.),sunk,.86)*(1.+through*vec3(.46,.42,.22))${l?"*mix(vec3(1.08,.99,.93),vec3(1.),sceneVisibility)":""},uSceneLive); }`:`outgoingLight *= mix(1.,${r?"sceneTurfLight(sceneVisibility)":"sceneSurfaceLight(sceneFacing(vSceneNormal,sceneKey),sceneVisibility)"},uSceneLive);
      outgoingLight *= mix(vec3(1.),${r?"sceneTurfTint(sceneVisibility)":"sceneShadeTint(sceneFacing(vSceneNormal,sceneKey)*sceneVisibility)"},uSceneLive);
      ${r&&B?"outgoingLight*=mix(vec3(1.),vec3(1.24,.965,.78),earthLaid*(1.-earthSun));      // (V781: earth in shade goes umber; by the grass's own cool tint it was wet cement)":""}`}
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
   ${c?`{


    float distRoof=length(cameraPosition-vSceneWorld);
    float roofFar=smoothstep(17.,78.,distRoof);
    float u=vRoofLocal.x, v=vRoofLocal.y*1.56;
    float facingRoof=sceneFacing(vSceneNormal,sceneKey);
    float oldLight=sceneSurfaceLight(facingRoof,sceneVisibility);
    float face=sceneFacing(vSlopeNormal,sceneKey);
    float planeLight=sceneSurfaceLight(face,sceneVisibility);


    float planarShare=mix(.22,.99,roofFar)*uSceneLive;
    outgoingLight*=mix(1.,planeLight/max(oldLight,.01),planarShare);
    ${go.has("house")?yh:"outgoingLight*=1.-.22*roofFar*(1.-smoothstep(.0,.13,fract(v/.95)));"}

    ${wh}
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
   ${v?"outgoingLight=waterLight(outgoingLight,vSceneWorld,normalize(vSceneNormal),sceneKey,smoothstep(-17.2,-18.6,vSceneWorld.z));":""}
  `,S=i?"vec2 q = vGlassUv;":"#include <opaque_fragment>";y.fragmentShader="uniform vec3 uSceneSun; uniform float uSceneLive; varying vec2 vSceneGround; varying vec3 vSceneNormal; varying vec3 vSceneWorld;"+(s?Cr+" uniform vec3 uHouseCentre;":"")+(c?" varying vec3 vRoofLocal, vSlopeNormal;"+l0+is+i0+kA:"")+`
`+Bo+(r&&B?ar:"")+(r&&B&&g?cd:"")+(v?Ih:"")+b+C+y.fragmentShader.replace(S,I+S)},e.customProgramCacheKey=()=>E()+"-scene-light-v713-"+(c?"hw-":"")+(m?"stiff-":"")+(A?"skim-":"")+(f?"leafy-":"")+(l?"low-":"")+(w?"glints-":"")+[a,r,i,c,h,d,s,!!B,!!(r&&B&&g)].join("-"),e.needsUpdate=!0}function Lh(e,o=""){return/home|tree|bench|clothes/.test(e)||/^WEB_HM_(home|bench|clothes|shore)_/.test(o)||/^WEB_Illustrated(Bark|Leaf)/.test(o)||/^WEB_petal_/.test(o)}var Fh=Bo.slice(Bo.indexOf("vec3 sceneTurfTint("),Bo.indexOf("float sceneFacing("));var{sin:ms,cos:ps,PI:of,abs:Hh,max:ui,sqrt:Nh}=Math,k5=2*of,T5=(e,o=.04)=>.5*(e+Nh(e*e+o));function Ph({lobes:e,deep:o,lean:n=0,off:t,big:a}){let r=a?[0,1,2,3].map(i=>{let c=e[0]+i*1.62+.5*ms(e[1]+i*2),h=i?.16+.34*Hh(ms(e[2]+i*1.7)):.93,d=Nh(1-h*h);return[d*ps(c),h,d*ms(c),(i?.84:.93)+.08*ms(e[1]*3+i*2.3)]}):[];return(i,c)=>{let h=ps(c),d=ms(c),m=a?.86:.92,A=ui(0,h)**m,s=1+o[0]*.7*ps(2*i+e[0])+.5*o[1]*ps(3*i+e[1]+d)+(a?o[2]*.5*ps(5*i+e[2]+2*d):0),f=A*ps(i)*s+t[0]*.6*ui(0,d)*(1-ui(0,d)**3),l=Math.sign(d)*Hh(d)**m,p=A*ms(i)*s+t[1]*.6*ui(0,d)*(1-ui(0,d)**3);for(let[g,B,w,x]of r){let E=T5(f*g+l*B+p*w-x)*.8;f-=g*E,l-=B*E,p-=w*E}return[f,l*(1+n*f*.55),p]}}function Gh(e,o,n,t,a,r,i=1){let c=(m,A,s)=>a(...e(m,A),s);for(let m=0;m<n;m++)for(let A=0;A<o;A++)c((A+m%2*.5)/o*k5,-.34+(of/2+.34)*(m/n)**i,m);c(0,of/2,n);for(let m=0;m+1<n;m++)for(let A=0;A<o;A++){let s=(A+1)%o,f=t+m*o;m%2?r.push(f+A,f+o+A,f+o+s,f+A,f+o+s,f+s):r.push(f+A,f+o+A,f+s,f+s,f+o+A,f+o+s)}let h=t+(n-1)*o,d=t+n*o;for(let m=0;m<o;m++)r.push(h+m,d,h+(m+1)%o)}var Y0=`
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
`;var{abs:gs,min:to,max:la,sqrt:Oh}=Math,Fn={x:2.229,z:1.014,w:1.4,d:.62},j0=Fn;function To(e,o,n,t){let a=la(gs(e)-n,0),r=la(gs(o)-t,0);return Oh(a*a+r*r)}function D5(e,o){let{x:[n,t],z:[a,r]}=yt,i=To(e-(n+t)*.5,o-(a+r)*.5,(t-n)*.5,(r-a)*.5),c=To(e-j0.x,o-j0.z,j0.w*.5+.045,j0.d*.5+.048),h=To(e-1.466,o+8.19,.94,.54),d=.048+To(e-1.466,o+8.708,1.036,.298),m=to(gs(e+1.921),gs(e-5.838)),A=.074+To(m,o-.927,.524,.208);return to(i,c,h,d,A)}function vs(e,o,n,t){if(!t||e<-9||e>-2||n<-11||n>-5)return 0;let a=t[0]*e+t[8]*n+t[12]-1.466,r=t[2]*e+t[10]*n+t[14]+8.38,i=to(1,To(a,r,1.04,.485)/.53);return to(0,.026-(o+t[13]))*(1-i*i*(3-2*i))}function Wh(e,o,n,t,a,r,i,c){if(o>=.6)return vs(e,o,n,t);let h=a(e,n);if(h>=.25)return 0;let d=h-o,m=to(1,(.25-h)/.1),A=m*m*(3-2*m);if(r){let s=1-.54*A;for(let f=i;f<i+2;f++){let l=r.getX(f),p=r.getZ(f),g=r.getY(f);(l*c.x)**2+(p*c.z)**2>.11**2||r.setXYZ(f,l*s,g+to(0,-.016/c.y-g)*A,p*s)}}return(d-la(.012,to(.023,d)))*A}function fa(e,o,n,t){let a=1/0;if(n&&e>-16&&e<14&&o>-19&&o<14&&(a=D5(n[0]*e+n[8]*o+n[12],n[2]*e+n[10]*o+n[14])),o>6&&o<22&&e>4&&e<17&&(a=to(a,.96*la(0,rd(e,o)))),o<-10&&e<0&&e>-17){let r=e+7.86,i=o+19.78;a=to(a,To(.849*r+.529*i,.529*r-.849*i,.622,2.778))}if(e>18&&e<35&&o>-10&&o<6){let r=e-26.71,i=o+2.185,c=gs(.788*r+.6157*i),h=gs(.6157*r-.788*i);a=to(a,To(c-.882,h-.338,.112,.111),.249+To(c,h,.954,.37))}if(e>2&&e<21&&o>-15&&o<0&&(a=to(a,To(e-8.956,o+8.255,.109,.105),To(e-14.102,o+7.162,.109,.105))),t&&e>34){let r=e-t.x,i=o-t.z;a=to(a,To(r,i,.27,.75),To(r-t.rug.f,i-t.rug.r,t.rug.halfF+.03,t.rug.halfR+.03),To(r-t.creel.f,i-t.creel.r,.34,.34))}return a}function nf(e,o){return .5+.31*Math.sin(2.32*e+2.83*o+.41*Math.sin(1.1*o-.3*e))+.19*Math.sin(4.17*e-5.16*o)}function Uh(e,o,n,t,a){let r=e.attributes.position,i=e.attributes._height??e.attributes._height4,c=t?.tex?.image,h=t?.uniforms.uGroundBox.value,d=c?.data,m=c?.width,A=c?.height,s=o.x,f=o.z;return(l,p,g,B,w,x=0)=>{let E=fa(l,g,n,a),y=1/0;if(d&&p<.6){let T=(l-h.x)*m/h.z-1,z=(g-h.y)*A/h.w-1,k=Math.floor(T),Q=Math.floor(z),D=T-k,M=z-Q;if(k>=0&&k<m-1&&Q>=0&&Q<A-1){let _=4*(k+Q*m)+3,H=_+4*m,U=d[_]+(d[_+4]-d[_])*D,q=d[H]+(d[H+4]-d[H])*D,W=8-(U+(q-U)*M)*(16/255);if(W<2.3){if(W<.044)return 0;let N=I0(l,g),O=nf(l,g),X=.075+.403*N-(.6-.36*N)*O,ee=W-X;if(ee<.133)return 0;E=to(E,ee*(.85+.15*to(1,ee/.75))),y=.22+.205*O+.54*W}else E=to(E,W)}}if(E<.035)return 0;if(E>5.84||(E-.39)*x>.68)return 32767;let v=0,u=0;for(let T=B;T<B+w;T++){let z=r.getX(T)*s,k=r.getZ(T)*f;v=la(v,z*z+k*k),u=la(u,i.getX(T))}let b=Oh(v),C=.367*u,I=E-.022,S=b+C,R=I<S?I/S:(I-C)/la(1e-4,b);return y<1/0&&(u>y&&(R=to(R,y/u)),u*to(1,R)<.115)||R<.081?0:to(32767,Math.floor(R*(32767/8)))}}var{smoothstep:Aa}=Dt,rf=[];for(let[e,o]of[us,ds,hs].entries()){let n=0;for(let t=1;t<o.length;t++){let[a,r]=o[t-1],i=o[t][0]-a,c=o[t][1]-r,h=Math.hypot(i,c);rf.push({x:a,z:r,along:n,route:e,len:h,u:i/h,v:c/h}),n+=h}}function Vh(e,o){let n=o===1?1:Aa(e,1.14,2.4),t=o===0?Aa(e,13,16):o===1?Aa(e,14,16):Aa(e,10,12);return n*(1-t)}function z5(e,o){let n=2,t,a,r;for(let A of rf){let s=e-A.x,f=o-A.z;if(Math.abs(s)>2||Math.abs(f)>2)continue;let l=s*A.u+f*A.v,p=f*A.u-s*A.v,g=Math.max(0,Math.min(l,A.len)),B=(l-g)**2+p*p;B>=n||(n=B,t=A,a=g,r=p)}if(!t)return 0;let i=t.route,c=t.along+a,h=Math.abs((r<0?-1:1)*Math.sqrt(n)-V0(c,i))/fs(c,i),d=1-Aa(h,.22,1.13),m=Aa(h,.75,1.16)*(1-Aa(h,1.16,1.86));return Vh(c,i)*(-.072*d+m*(.023+.012*Math.sin(c*4.3)))}function _5(e,o,n,t){e.updateWorldMatrix(!0,!1);let a=e.geometry,r=a.attributes.position,i=a.index.array,c=e.matrixWorld,h=new te(0,1,0).transformDirection(c),d=new te().setFromMatrixScale(c);if(h.y<.999)throw Error("Expected upright island");let m=new Float32Array(r.count*3),A=new Uint8Array(r.count),s=new te,f=new Map;for(let l=0;l<r.count;l++){if(s.fromBufferAttribute(r,l).applyMatrix4(c),s.y<.09&&s.y>-.04){let p=od(n,s.x,s.y,s.z,t);p!==s.y&&(r.setY(l,r.getY(l)+(p-s.y)/d.y),s.y=p)}if(s.x>-12&&s.x<28&&s.z>-19&&s.z<16&&s.y>.14){let p=z5(s.x,s.z)+vs(s.x,s.y,s.z,o);p!==0&&(r.setY(l,r.getY(l)+p/d.y),s.y+=p,A[l]=1)}n&&s.y<.17&&s.y>-.058&&(s.z>13&&s.z<18&&s.x>8&&s.x<14||s.z<-16&&s.z>-21&&s.x>-11&&s.x<-6)&&(A[l]=1),s.toArray(m,l*3)}r.needsUpdate=!0;for(let l=0;l<i.length;l+=3){if(!(A[i[l]]||A[i[l+1]]||A[i[l+2]]))continue;let p=3*i[l],g=3*i[l+1],B=3*i[l+2],w=m[p],x=m[p+2],E=m[g]-w,y=m[g+2]-x,v=m[B]-w,u=m[B+2]-x,b=E*u-y*v;if(Math.abs(b)<1e-7)continue;let C={i:p,j:g,l:B,x:w,z:x,u:E,v:y,a:v,b:u,det:b};for(let I=Math.floor(w+Math.min(0,E,v));I<=w+Math.max(0,E,v);I++)for(let S=Math.floor(x+Math.min(0,y,u));S<=x+Math.max(0,y,u);S++){let R=128*I+S;f.has(R)||f.set(R,[]),f.get(R).push(C)}}return(l,p)=>{for(let g of f.get(Math.floor(l)*128+Math.floor(p))||[]){let B=l-g.x,w=p-g.z,x=(B*g.b-w*g.a)/g.det,E=(w*g.u-B*g.v)/g.det;if(x>=-1e-5&&E>=-1e-5&&x+E<=1.00001){let y=m[g.i+1],v=m[g.j+1]-y,u=m[g.l+1]-y;return{y:y+x*v+E*u,sx:(v*g.b-u*g.v)/g.det,sz:(u*g.u-v*g.a)/g.det}}}}}function qh([e,o,n],t){let a=Math.atan2(n,e),r=1+.075*Math.cos(3*a+t)+.035*Math.cos(5*a+2.3*t);return[e*r,o>0?o**.34*(1+.1*Math.sin(2.1*e+t)*Math.cos(1.7*n-t)):o,n*r]}function L5(e,o=.022){let n=0;for(let t of[.12,.35,.7])for(let a=0;a<16;a++)n=Math.max(n,e(a/16*2*Math.PI,t)+.007);return Math.min(o,n)}function Kh(e,o,n,t){let a=_5(e,o,n,t),r=1366,i=()=>(r=Math.imul(r,1664525)+1013904223>>>0)/4294967296,c=[],h=[],d=[],m=[],A=[],s=new tt,f=0;function l(x,E,y,v,u,b,C,I=!1){let S=a(x,E);if(!S||Math.abs(S.sx)+Math.abs(S.sz)>.65)return;s.set(C);let R=Math.cos(u),T=Math.sin(u);for(let W=0,N=1+5*(y>.12?9:6);W<N;W++)i();let z=Math.imul(Math.round(x*991),73856093)^Math.imul(Math.round(E*991),19349663)|1,k=()=>(z=Math.imul(z,1664525)+1013904223>>>0)/4294967296,Q=y>.12,D=Q?22:y>=.049?13:7,M=Q?6:y>=.049?4:2,_=c.length/3,H=++f*.618034%1,U=Ph({lobes:[k()*6.28,k()*6.28,k()*6.28],deep:[.05+.09*k(),.03+.05*k(),.04*k()],lean:(k()-.5)*.5,off:[(k()-.5)*.3,(k()-.5)*.3],big:Q}),q=6.28*H;I&&(S.y+=L5((W,N)=>{let[O,X,ee]=qh(U(W,N),q),ne=R*y*O-T*v*ee,oe=T*y*O+R*v*ee,L=a(x+ne,E+oe);return L?L.y-(S.y+S.sx*ne+S.sz*oe+b*X):-1})),Gh(I?(W,N)=>qh(U(W,N),q):U,D,M,_,(W,N,O,X)=>{let ee=R*y*W-T*v*O,ne=T*y*W+R*v*O,oe=S.y+S.sx*ee+S.sz*ne,L=X===0?a(x+ee,E+ne):null;c.push(x+ee,L?Math.min(L.y,oe)-.012-.05*y:oe+b*N,E+ne),h.push(s.r,s.g,s.b),m.push(I?-y:y),A.push(H,I?1-Math.max(0,Math.cos(-.34+(Math.PI/2+.34)*(X/M)**.62)):N)},d,I?.62:1)}let p=[11310198,12493958,12034437,9865077,14401427,11702640];for(let x of rf){let E=i()*x.len,y=x.along+E,v=x.route;if(Vh(y,v)<.78||i()<.25)continue;let u=i()<.5?-1:1,b=V0(y,v)+u*fs(y,v)*(.62+i()*.51),C=x.x+x.u*E-x.v*b,I=x.z+x.v*E+x.u*b,S=Math.atan2(x.v,x.u),R=i()<.39?.122+i()*.1:.052+i()*.05;l(C,I,R*1.12,R*(.8+.26*i()),S+i()*2-1,.009+.055*R,p[Math.floor(i()*5)],!0)}let g=new et;g.setAttribute("position",new Ke(c,3)),g.setAttribute("color",new Ke(h,3)),g.setAttribute("girth",new Ke(m,1)),g.setAttribute("worn",new Ke(A,2)),g.setIndex(d),g.computeVertexNormals();let B=new ke(g,new Rt({vertexColors:!0,side:nt}));B.name="path_shale";let w=B.material;return w.customProgramCacheKey=()=>"worn-path-v761",w.onBeforeCompile=x=>{x.uniforms.uGardenBrush=No(),x.vertexShader=`attribute float girth; attribute vec2 worn; varying vec3 vWorn,vWornAt,vWornN;
`+x.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
      vWorn=vec3(worn,girth);vWornAt=position;vWornN=normal;`),x.fragmentShader=Sr+`varying vec3 vWorn,vWornAt,vWornN;
`+Y0+x.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
      vec4 wash=texture2D(uGardenBrush,(vWornAt.xz+vWornAt.y*vec2(.83,.67))*1.8);
      vec3 rock=wornStone(diffuseColor.rgb,vWornAt,normalize(vWornN),cameraPosition,vWorn.z<0.?vec3(vWorn.x,.9,-vWorn.z):vWorn,${Number.isFinite(t)?t.toFixed(4):"-99."});

      float dust=(1.-smoothstep(-.02,.42,vWorn.y+.5*(wash.r-.5)))*smoothstep(.02,.07,vWornAt.y-(${Number.isFinite(t)?t.toFixed(4):"-99."}));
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

      diffuseColor.rgb=mix(rock,rock*(vWorn.z<0.?vec3(1.58,1.36,1.08):vec3(1.42,1.30,1.10))+vec3(.030,.024,.014)*step(0.,vWorn.z),smoothstep(.10,.40,vWornAt.y-(${Number.isFinite(t)?t.toFixed(4):"-99."})));

      { float v=dot(diffuseColor.rgb,vec3(.2126,.7152,.0722)),up=smoothstep(.10,.40,vWornAt.y-(${Number.isFinite(t)?t.toFixed(4):"-99."})),k=vWorn.z<0.?1.:clamp(.46/max(v,.02),1.,5.);
        diffuseColor.rgb=mix(diffuseColor.rgb,mix(diffuseColor.rgb,vec3(v)*vec3(1.16,1.,.76),.45)*k,.74*up); }`)},B}function Yh(e,o,n,t,a){let r=[],i=[],c=[],h=[],d=[-1,1],m=2477,A=()=>(m=Math.imul(m,1664525)+1013904223>>>0)/4294967296;function s(f,l){let p=I0(f,l),g=nf(f,l);if(p>.46||A()+.92*p>1.13*g-.28||fa(f,l,n,t)<.63)return;let B=e(f-.18,l)-e(f+.18,l),w=e(f,l-.18)-e(f,l+.18),x=Math.atan2(w,B),E=x+.8*(A()-.5),y=Math.cos(x),v=Math.sin(x),u=.62+.25*g+.36*A(),b=new tt(6260064),C=new tt(13752944).lerp(new tt(10009956),A());for(let I=0;I<4;I++){let S=E+(I-1.5)*.69+.46*(A()-.5),R=Math.cos(S),T=Math.sin(S),z=(A()-.5)*.11,k=.039+.043*(I%2),Q=f-y*k-v*z,D=l-v*k+y*z,M=e(Q,D)-.017,_=u*(.094+.097*A()),H=u*(.154+.184*A()),U=u*(.009+.007*A()),q=(.95+.2*A())*_,W=Math.min(.57,Math.sqrt(2.2*q)),N=C.clone().multiplyScalar(.85+.32*A()),O=b.clone().lerp(N,.26),X=b.clone().lerp(N,.61),ee=r.length/3,ne=I%2?.6:-.6,oe=(L,F,J,j,K)=>{let G=J+ne*L*(1-K)*.28;r.push(Q+R*L-T*G,M+F+ne*J,D+T*L+R*G);let P=J<0?.89:1.06;i.push(j.r*P,j.g*P,j.b),c.push(Q,M,D,K*W)};for(let L of d)oe(0,0,L*U*.12,b,0);for(let L of d)oe(.23*H,.41*_,L*U*.89,O,.33);for(let L of d)oe(.56*H,.755*_,L*U*.53,X,.66);oe(H,q,0,N,1);for(let L=ee;L<ee+4;L+=2)h.push(L,L+2,L+1,L+1,L+2,L+3);h.push(ee+4,ee+6,ee+5)}}if(a){let{N:f,x0:l,z0:p,cw:g,ch:B,h:w}=a,x=.0225;for(let E=0;E<f-1;E++)for(let y=0;y<f-1;y++){let v=y+f*E,u=w[v],b=w[v+1],C=w[v+f],I=l+(y+.5)*g,S=p+(E+.5)*B;u<x!=b<x&&s(I+g*(x-u)/(b-u),S),u<x!=C<x&&s(I,S+B*(x-u)/(C-u))}}return di(r,i,c,h,o,"path_grass")}function di(e,o,n,t,a,r,i=null){let c=new et;c.setAttribute("position",new Ke(e,3)),c.setAttribute("color",new Ke(o,3)),c.setAttribute("baseAndT",new Ke(n,4)),c.setIndex(t);let h=new Float32Array(e.length);for(let A=1;A<h.length;A+=3)h[A]=1;c.setAttribute("normal",new be(h,3));let d=new Rt({side:nt,vertexColors:!0});d.customProgramCacheKey=()=>i?"verge-near-"+i:"verge",d.onBeforeCompile=A=>{A.fragmentShader&&(A.fragmentShader=A.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
      diffuseColor.rgb=clamp(diffuseColor.rgb,0.,1.5);`)),Object.assign(A.uniforms,{field:a.uTex,fieldMin:a.uMin,fieldSize:a.uSize,lean:a.uLean}),A.vertexShader=`attribute vec4 baseAndT;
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
${i?`      transformed=mix(transformed,base,smoothstep(${i[0].toFixed(1)},${i[1].toFixed(1)},distance(cameraPosition,base)));`:""}

    `)};let m=new ke(c,d);return m.name=r,m}var{sin:sr,cos:ua,PI:jh,hypot:F5,sqrt:H5}=Math,af=2*jh,N5=[20,27],P5=[12,27],G5=[[0,.16,1,.06,.26],[0,.4,1,.02,.34],[0,.43,1,.1,.2],[0,.6,-1,.04,.32],[0,.73,1,.04,.28],[1,.16,-1,.04,.26],[1,.36,1,.04,.32],[1,.4,1,.12,.18],[1,.62,-1,.04,.3],[1,.8,1,.06,.26]];function O5([e,o,n,t]){let a=e?ds:us,r=Math.min(a.length-2,Math.floor(o*(a.length-1))),i=a[r],c=a[r+1],h=F5(c[0]-i[0],c[1]-i[1])||1,d=n*(fs(o*18,e)*.92+.2+t);return[i[0]-(c[1]-i[1])/h*d,i[1]+(c[0]-i[0])/h*d]}var sf=[[0,0],[.4,.34],[.47,.7],[.25,.98],[0,.84],[-.25,.98],[-.47,.7],[-.4,.34]];function Jh(e,o,n=()=>!1,t=!1){let a=764,r=()=>{a=a+1831565813|0;let l=Math.imul(a^a>>>15,1|a);return l=l+Math.imul(l^l>>>7,61|l)^l,((l^l>>>14)>>>0)/4294967296},i=[],c=[],h=[],d=[],m=(l,p,g,B,w,x)=>(i.push(l,p,g),c.push(...B),h.push(...w,x),i.length/3-1),A=0,s=0;for(let l of G5){let[p,g]=O5(l),B=l[4],w=Math.round(B*B*(t?520:1050));for(let x=0;x<w;x++){let E=H5((x+.5)/w),y=x*2.39996+.5*r(),v=1+.22*sr(3*y+p)+.12*sr(5*y+g),u=p+B*E*v*ua(y)*1.2,b=g+B*E*v*sr(y),C=e(u,b);if(C==null||C<.1||n(u,b,.06))continue;let I=E<.8&&r()<.035,S=(I?.17:.026+.105*(1-E*E))*(.8+.4*r()),R=[u,C,b],T=r()*af,z=.86+.28*r(),k=r()<.1?1:0,Q=.035*ua(T),D=.035*sr(T),M=u+Q,_=C+S,H=b+D,U=m(u-.0022*sr(T),C-.01,b+.0022*ua(T),[.05,.11,.035],R,0),q=m(u+.0022*sr(T),C-.01,b-.0022*ua(T),[.05,.11,.035],R,0),W=m(M,_,H,[.17,.3,.09],R,.5);if(d.push(U,q,W),I){s++;let oe=.0125,L=3,F=7,J=i.length/3;for(let j=0;j<=L;j++)for(let K=0;K<F;K++){let G=j/L*jh*.92,P=K/F*af+j*.45,Y=oe*sr(G+.06)*(1+.2*((K+j)%2)),ae=j/L;m(M+Y*ua(P),_+oe*(1-ua(G))-.004,H+Y*sr(P),[.52+.28*ae,.42+.32*ae,.36+.26*ae],R,.5)}for(let j=0;j<L;j++)for(let K=0;K<F;K++){let G=J+j*F+K,P=J+j*F+(K+1)%F;d.push(G,P,G+F,P,P+F,G+F)}continue}A++;let N=(.036+.017*r())*(1-.18*E),O=.1+.22*r(),X=[.115*z,.285*z,.08*z],ee=[(.205+.07*k)*z,.425*z,(.11-.02*k)*z],ne=[.4*z,.56*z,.25*z];for(let oe=0;oe<3;oe++){let L=T+oe/3*af+.12*(r()-.5),F=ua(L),J=sr(L),j=(P,Y,ae,ie)=>m(M+N*(F*Y-J*P),_+N*ae,H+N*(J*Y+F*P),ie,R,.5),K=i.length/3,G=j(0,.52,O*.52-.1,ne);for(let[P,Y]of sf)j(P,Y,O*Y+.22*Math.abs(P)-.16*Y*Y,Y<.05?X:ee);for(let P=0;P<sf.length;P++)d.push(G,K+1+P,K+1+(P+1)%sf.length)}}}let f=di(i,c,h,d,o,"path_clover",t?P5:N5);return f.userData.leaves=A,f.userData.heads=s,f}var Fr={x:-7.86,z:-19.78,half:[.622,2.778]};function W5(e,o){let n=e-Fr.x,t=o-Fr.z;return Math.hypot(J0(0,Hr(.849*n+.529*t)-Fr.half[0]),J0(0,Hr(.529*n-.849*t)-Fr.half[1]))}function U5(e,o,n){let t=W5(e,o),a=da(1,J0(0,(n-.036)/.014));if(t<.01||t>.72||!a)return 0;for(let[r,i]of hs)if((e-r)**2+(o-i)**2<.52**2)return 0;return a*(.8+.2*da(1,t/.45))}var{min:da,max:J0,abs:Hr,sin:hi,cos:mi,sqrt:cf,PI:lf}=Math,q5=.62;function Xh(e,o){return Hr(e-Fn.x)<Fn.w/2+.2&&o>0||Hr(e-1.466)<1.16&&o<-7?0:o>0&&da(Hr(e+1.921),Hr(e-5.838))<.62?.55:1}var ff=[new tt(6063680),new tt(10011234)],$h=[new tt(7310652),new tt(11979872)],V5=[new tt(6457918),new tt(9942611)],K5=[new tt(9075524),new tt(15519882)],Y5=[28,44];function Af(e,o){let n=[],t=[],a=[],r=[],i=()=>(e=Math.imul(e,1664525)+1013904223>>>0)/4294967296;function c(d,m,A,s,f,l,p,g,[B,w],x){let E=n.length/3,y=-f,v=s,u=.86+.28*i(),b=(S,R)=>{let T=g*S*S,z=p*R*(S<.01?.45:1),k=B.clone().lerp(w,S**1.2);n.push(d+s*T+y*z,m+l*S*(1-.13*S*g/l),A+f*T+v*z);let Q=u*(R<0?.9:1.05)*(.78+.22*da(1,S*2.4));t.push(k.r*Q,k.g*Q,k.b*Q),a.push(d,m,A,S*x)},C=o?[[0,1],[.4,1],[.74,.6]]:[[0,1],[.22,.92],[.44,1],[.66,.78],[.84,.44]];for(let[S,R]of C)b(S,-R),b(S,R);b(1,0);let I=E+C.length*2-2;for(let S=E;S<I;S+=2)r.push(S,S+2,S+1,S+1,S+2,S+3);r.push(I,I+2,I+1)}return{rand:i,blade:c,sown:(d,m)=>{let A=di(n,t,a,r,d,m,o?Y5:null),s=A.geometry.index;return A.userData.lod={near:s,far:new be(new s.array.constructor(0),1),on:"near"},A}}}function Zh(e,o,n,t=!1,a=!1){let r=new je().fromArray(n).invert(),i=new te,c=new te,{rand:h,blade:d,sown:m}=Af(4127,t),{x:[A,s],z:[f,l]}=yt;for(let[p,g,B,w,x,E,y]of[[A,l,1,0,0,1,s-A],[A,f,1,0,0,-1,s-A],[A,f,0,1,-1,0,l-f],[s,f,0,1,1,0,l-f]])for(let v=-.04;v<y+.04;v+=.06+.085*h()){let u=.5+.5*hi(v*2.1+p*3+g)*mi(v*.83+g*2+1),b=.015+.1*h()*h(),C=p+B*v+x*b,I=g+w*v+E*b,S=Xh(C,I),R=h()>.34+.8*u,T=h()<.13,z=h()<.1,k=h();if(!S)continue;i.set(C,0,I).applyMatrix4(r);let Q=e(i.x,i.z)+vs(i.x,e(i.x,i.z),i.z,n)-.03,D=R?.1+.07*h():S*(.17+.28*u*(.45+.55*h())),M=t||R?3:T?4:5;for(let _=0;_<M;_++){let H=((_+.5)/M-.5)*lf*.92+(h()-.5)*.35,U=x*mi(H)+B*hi(H),q=E*mi(H)+w*hi(H);c.set(U,0,q).transformDirection(r);let W=z&&_===1,N=D*(W?1.45:.62+.55*h())*(T?.62:1),O=W?.0045:T?.03+.014*h():.014+.013*h();d(i.x+(h()-.5)*.05*c.z,Q,i.z-(h()-.5)*.05*c.x,c.x,c.z,N,O*(t?T?.8:1.25:1),N*(W?.22:T?.95:.34+.5*h()),W?K5:k+.3*h()>.58?$h:ff,da(.42,cf(J0(.02,N))*.62))}}for(let[p,g,B,w,x,E,y]of[[A,l,1,0,0,1,s-A],[A,f,1,0,0,-1,s-A],[A,f,0,1,-1,0,l-f],[s,f,0,1,1,0,l-f]]){let v=Math.round(y*(t?30:34));for(let u=0;u<v;u++){let b=-.5+(y+1)*h(),C=.1+q5*h(),I=p+B*b+x*C,S=g+w*b+E*C,R=2*lf*h(),T=h(),z=h(),k=h();if(!Xh(I,S)||E>0&&Hr(I-Fn.x)<Fn.w/2+.4+.5*C||E<0&&Hr(I-1.466)<1.3)continue;i.set(I,0,S).applyMatrix4(r);let Q=e(i.x,i.z),D=Q+vs(i.x,Q,i.z,n)-.03,M=(.13+.17*z)*(.7+.55*C);c.set(mi(R),0,hi(R)),d(i.x,D,i.z,c.x,c.z,M,(.015+.014*z)*(t?1.4:1),M*(.25+.45*k),T>.55?$h:ff,da(.42,cf(M)*.62))}}if(a)for(let p=0,g=t?2600:4200;p<g;p++){let B=(2*h()-1)*(Fr.half[0]+.8),w=(2*h()-1)*(Fr.half[1]+.8),x=Fr.x+.849*B+.529*w,E=Fr.z+.529*B-.849*w,y=2*lf*h(),v=h(),u=h(),b=h(),C=e(x,E),I=U5(x,E,C);if(!I)continue;let S=I*(.12+.15*u);d(x,C-.012,E,mi(y),hi(y),S,(.0075+.0075*u)*(t?1.5:1),S*(.25+.5*b),v>.5?V5:ff,da(.42,cf(S)*.62))}return m(o,"wall_grass")}var tm=e=>[[8826192,13886588],[8102990,11850088]].map(([o,n])=>[new tt(o).multiplyScalar(1+.5*e),new tt(n).multiplyScalar(1+.7*e)]),j5=tm(1),J5=tm(.12),{min:em,max:uf,sin:X5,cos:$5,sqrt:Z5,PI:ex}=Math,xs={f:[-3.1,3.2],r:[-3.2,2.6]};function tx(e,o,n){let{things:t,feet:a,edge:r}=O0(e,o),i=em(1,uf(0,(n-.07)/.1));return t<.015||r>.16||!i?0:i*(.66+.34*em(1,uf(0,(r+.3)/.55)))*(a<0?.55:1)}function om(e,o,n=!1){let{rand:t,blade:a,sown:r}=Af(7841,!0),i=n?12500:24e3;for(let c=0;c<i;c++){let h=ft.x+xs.f[0]+(xs.f[1]-xs.f[0])*t(),d=ft.z+xs.r[0]+(xs.r[1]-xs.r[0])*t(),m=2*ex*t(),A=t(),s=t(),f=t(),l=t(),p=e(h,d),g=p==null?0:tx(h,d,p);if(!g||l>1.1-4*uf(0,O0(h,d).edge))continue;let B=g*(.065+.065*s);a(h,p-.006,d,$5(m),X5(m),B,(.004+.0036*s)*(n?1.6:1),B*(.22+.55*f),(O0(h,d).edge<-.24+.16*l?j5:J5)[A>.45?0:1],.3*Z5(B))}return r(o,"camp_grass")}var nm=`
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
`;var ox=go.has("house"),rm={front:4.24,rear:4.28};function am(e,o,n,t,a,r,i){let c=d=>new o.Color(...d.map(m=>m/255)).convertSRGBToLinear(),h={uPlasterCenter:{value:new o.Vector3(...n.center)},uPlasterLit:{value:c(n.lit_srgb)},uFrontLit:{value:c(n.front_lit_srgb||n.lit_srgb)},uPlasterShade:{value:c(n.shade_srgb)},uRearShade:{value:c(n.rear_shade_srgb)},uPlasterMedian:{value:c(n.source_median_srgb)},uWearBounds:{value:new o.Vector4(...n.weathered_corners)},uSideTextureStrength:{value:n.side_texture_strength??.22},uGablePaint:{value:e.name.startsWith("WEB_HM_home_plaster_38")?1:0},uGableMedian:{value:c([127,128,110])},uPlasterSun:t,uPlasterLive:i,uLimeTile:Mr.lime,uShMatrix:a.matrix,uShMap:a.map,uShSize:a.size,uShOn:a.on,uShLite:a.lite,uHwOpen:dn.rect,uHwOpenSpan:dn.span,uHwOpenNo:dn.no,uHwOpenKind:dn.kind};e.onBeforeCompile=d=>{Object.assign(d.uniforms,h),d.vertexShader=`uniform mat4 uShMatrix; uniform vec4 uWearBounds; varying float vQuietSide; uniform vec3 uPlasterCenter; varying vec4 vShCoord;
      varying vec3 vPlasterWorld; varying vec3 vPlasterNormal; varying vec3 vPlasterLocal; varying float vWallAxis;
`+d.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
      vPlasterWorld=(modelMatrix*vec4(position,1.0)).xyz;
      vPlasterLocal=vec3(position.x,-position.z,position.y);





      vWallAxis=abs(normal.x)>abs(normal.z) ? 1. : 0.;
      vQuietSide=(abs(normal.x)>.75 && position.x<uWearBounds.x+.10) ? 1. : 0.;
      vec3 wallNormal=abs(normal.x)>abs(normal.z) ? vec3(sign(normal.x),0.,0.) : vec3(0.,0.,sign(normal.z));
      if(abs(normal.y)>.9) wallNormal=vec3(0.,sign(normal.y),0.);
      vPlasterNormal=inverseTransformDirection(normalize(normalMatrix*wallNormal),viewMatrix);
      vec3 radial=vec3(vPlasterWorld.x-uPlasterCenter.x,0.,vPlasterWorld.z-uPlasterCenter.z);
      if(dot(vPlasterNormal,radial)<0.)vPlasterNormal=-vPlasterNormal;
      vShCoord=uShMatrix*vec4(vPlasterWorld,1.0);   // (the house's bend is added after this, web/src/main.js)`),d.fragmentShader=d.fragmentShader.replace("#include <map_fragment>",`
      #ifdef USE_MAP


      vec4 paint=plasterPaint(map,vMapUv); float run=max(uGablePaint,step(.5,vWallAxis)*(1.-smoothstep(22.,42.,1./gl_FragCoord.w)));
      if(run>0.) paint.rgb=mix(paint.rgb,mix(softPic(map,vMapUv,6.+2.5*uGablePaint).rgb,paint.rgb,.20),run);
      diffuseColor*=paint;
      #endif`),d.fragmentShader=`
      vec4 plasterPaint(sampler2D pigmentMap,vec2 uv){


        return texture2D(pigmentMap,uv);
      }
      uniform mat4 uShMatrix; vec4 plasterSh;
      uniform vec3 uPlasterCenter,uFrontLit,uPlasterLit,uPlasterShade,uRearShade,uPlasterMedian,uPlasterSun;
      uniform float uPlasterLive,uSideTextureStrength,uGablePaint; uniform vec3 uGableMedian; varying float vQuietSide; uniform vec4 uWearBounds; varying vec3 vPlasterWorld,vPlasterNormal,vPlasterLocal; varying float vWallAxis;
`+l0+i0+is+vh+Ha+nm+r.replaceAll("vShCoord.xyz/vShCoord.w","plasterSh.xyz/plasterSh.w")+d.fragmentShader.replace("#include <opaque_fragment>",`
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

      ${xh}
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
      ${ox?`{


        float far=smoothstep(30.,55.,max(1./gl_FragCoord.w,60.));


        float zb=vPlasterLocal.z, fw=max(.021,fwidth(zb));
        float eaveEdge=mix(mix(${rm.rear},${rm.front},front),4.16,smoothstep(.055,.14,fw));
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
      #include <opaque_fragment>`)},e.customProgramCacheKey=()=>"limewash-relief"}var nx={z:.958,top:4.55},rx={z:.99,top:4.538};function sm({v:e,tri:o,grain:n}){let t=Br[0],a=(t.x[0]+t.x[1])/2,r=9794382,i=7096885,c=(s,f,l,p,g)=>{o(s,f,l,g),o(s,l,p,g)};function h(s,f,l,p,g,B,w,x,E,y,v=!1){let u=I=>[[-1,-1],[1,-1],[1,1],[-1,1]].map(([S,R])=>{let T=S*g/2,z=R*B/2,k=s(f+T,l+z,p+I);return k.uv=v?[z+l,T+f+I,.8]:[T+f,z+l+I,.8],k}),b=u(0),C=u(w);n(I=>I.uv),c(...C,x),c(...b.slice().reverse(),E);for(let I=0;I<4;I++){let S=(I+1)%4;c(b[I],b[S],C[S],C[I],I===2?y:E)}n(null)}function d(s,f){let l=-6.91+.558*f,p=4.218,g=.683*f,B=(b,C=0)=>{let I=.043-C;return[s(l-I,p+C,b),s(l+I,p+C,b),s(l+I,p+.144,b),s(l-I,p+.144,b)]},w=B(.01),x=B(.244),E=B(.25,.005);for(let b of[0,1,3]){let C=(b+1)%4;n(I=>[I.z+g,(b?I.y:I.x)+.59*g,.8]),c(w[b],w[C],x[C],x[b],i),c(x[b],x[C],E[C],E[b],r)}let y=.33*Math.sin(f*2.64);n(b=>{let C=b.x-a-l,I=C/.038+y;return[g+1.6*C,.37*g+.87*(b.y-p)-.016*I*I,.9]});let v=E[0],u=E[3];for(let b=1;b<=4;b++){let C=E[0].clone().lerp(E[1],b/4),I=E[3].clone().lerp(E[2],b/4);c(v,C,I,u,r),v=C,u=I}n(null)}function m(){let s=(f,l,p)=>e(a+f,l,t.hinge[1]+p);for(let f=0;f<23;f++)d(s,f);A(e,nx)}function A(s,{z:f,top:l}){let p=-5.355,g=0;for(;p<8.285;){let B=Math.min(.36+.13*(.5+.5*Math.sin(g*2.39)),8.285-p),w=l+.006*Math.sin(g*1.73),x=.004*Math.sin(g*3.1+.6);h(s,p+B/2,(w+l-.08)/2,f-.03+x,B+.001,w-l+.08,.03,[10324588,10982517,9732452][g%3],8219731,11574396),p+=B,g++}h(s,1.465,l-.041,f-.1,13.2,.16,.012,3023128,3023128,3023128)}return{porch:m,rear:()=>A((s,f,l)=>e(2.93-s,f,-7.025-l),rx)}}function im(e){for(let o=0;o<e.count;o++){let n=e.getZ(o),t=e.getY(o),a=Math.min(5.36-.8167*n,11.108+.8167*n)-.085;t>a&&t>4.3&&e.setY(o,a)}}var ir={y:[4.25,4.48],z:[-8.11,-7.76],x:[-4.89,7.82]},ys={v:.508,height:.056,run:.42};function cm(e){let{position:o,uv:n}=e.attributes,t=e.index,a=new Set,r=new Set;for(let c=0;c<t.count;c+=3){let h=[t.getX(c),t.getX(c+1),t.getX(c+2)],d=h.every(m=>(o.getX(m)<-4.95||o.getX(m)>7.87)&&o.getY(m)>4.3&&n.getY(m)>.74&&n.getY(m)<.775);h.forEach(m=>(d?a:r).add(m))}let i=0;for(let c of a)if(!r.has(c)){let h=o.getX(c),d=o.getY(c),m=o.getZ(c),A=d+.8167*Math.abs(m+3.5125)-8.057,s=Math.min(1,Math.max(0,h<0?-4.98-h:h-7.91)/.4);n.setXY(c,m*ys.run,ys.v+ys.height*Math.min(1,Math.max(0,s>.9?.5+A*3.2:s*.5))),i++}return{count:i,shared:a.size-i}}function lm(e){let{position:o,uv:n}=e.attributes,t=e.index,a=s=>{let f=o.getX(s),l=o.getY(s),p=o.getZ(s);return(f<ir.x[0]||f>ir.x[1])&&l>ir.y[0]&&l<ir.y[1]&&p>ir.z[0]&&p<ir.z[1]},r=s=>o.getX(s)>7.89&&o.getY(s)>.004&&o.getY(s)<.09&&o.getZ(s)>-5.85&&o.getZ(s)<-4.57,i=s=>o.getX(s)>7.88&&o.getX(s)<7.915&&o.getZ(s)>.705&&o.getZ(s)<.74&&o.getY(s)>3.9&&o.getY(s)<4.74,c=new Set,h=new Set,d=0,m=0;for(let s=0;s<t.count;s+=3){let f=[t.getX(s),t.getX(s+1),t.getX(s+2)];if(f.every(r)){for(let p=1;p<3;p++)t.setX(s+p,f[0]);d++}if(f.every(i)){for(let p=1;p<3;p++)t.setX(s+p,f[0]);m++}let l=f.every(a)?c:h;f.forEach(p=>l.add(p))}let A=0;for(let s of c)if(!h.has(s)){let f=o.getX(s),l=o.getY(s),p=o.getZ(s);n.setXY(s,(f+p)*ys.run,ys.v+ys.height*(l-ir.y[0])/(ir.y[1]-ir.y[0])),A++}return{count:A,shared:c.size-A,planks:d,ribbons:m}}function fm(e,o,n,t=[],a=!1){let r=(w,x,E)=>new e.Vector3(w,x,E),i=[],c=[],h=[],d=null;function m(w,x,E,y){let v=new e.Color(y);for(let u of[w,x,E])i.push(u.x,u.y,u.z),c.push(v.r,v.g,v.b),d?h.push(...d(u)):h.push(0,0,0)}function A(w,x,E,y){let v=x.clone().sub(w).normalize(),u=v.clone().cross(Math.abs(v.z)<.9?r(0,0,1):r(0,1,0)).normalize(),b=v.clone().cross(u),C=I=>u.clone().multiplyScalar(E*Math.cos(I*Math.PI/3)).addScaledVector(b,E*Math.sin(I*Math.PI/3));for(let I=0;I<6;I++){let S=C(I),R=C(I+1),T=w.clone().add(S),z=x.clone().add(S),k=w.clone().add(R),Q=x.clone().add(R);m(T,k,z,y),m(k,Q,z,y),m(x,z,Q,y)}}function s(w){let x=new e.BufferGeometry;x.setAttribute("position",new e.Float32BufferAttribute(i,3)),x.setAttribute("color",new e.Float32BufferAttribute(c,3)),x.computeVertexNormals(),x.computeBoundingBox(),x.computeBoundingSphere();let E=new e.MeshBasicMaterial({vertexColors:!0,side:e.DoubleSide});x.setAttribute("mill",new e.Float32BufferAttribute(h,3)),E.customProgramCacheKey=()=>"painted-sills",E.onBeforeCompile=v=>{v.uniforms.uTimber=Ir(),v.vertexShader=`attribute vec3 mill; varying vec3 vMill;
`+v.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vMill=mill;`),v.fragmentShader=Cr+`varying vec3 vMill;
`+v.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
        diffuseColor.rgb=mix(diffuseColor.rgb,timberFinish(diffuseColor.rgb,vMill.xy,.68),vMill.z);`)},o(E);let y=new e.Mesh(x,E);return y.name=w,y.userData.doorHardware=!1,y.userData.houseWarp=!0,y.userData.keepPainted=!0,y.receiveShadow=!0,n.add(y),y}let f=w=>{let x=w.geometry.boundingBox;return x.max.x-x.min.x<x.max.z-x.min.z?"gable":x.min.z>-3.52?"front":"rear"},l=0;function p(w,x,E,{door:y,pair:v,wall:u,underEave:b,sunk:C=0}){let I=x/2,S=E/2,R=y?.092:.066,T=[4601385,11045210,7760717,11835493,5589042];function z(M,_,H,U,q,W,N,O=T){let X=q/2,ee=Math.min(.011,X*.42),ne=[[-X,W],[-X,N-ee],[-X+ee,N],[X-ee,N],[X,N-ee],[X,W]],oe=++l*.381;function L(j){return ne.map(([K,G])=>{let P=M?w(_+K,H+j,G):w(_+j,H+K,G);return P.boardUV=[j+oe,K+G*.46+oe*.37,1],P})}let F=L((M?-1:1)*U/2),J=L((M?1:-1)*U/2);d=j=>j.boardUV;for(let j=0;j<5;j++)m(F[j],F[j+1],J[j],O[j]),m(J[j],F[j+1],J[j+1],O[j]),j>0&&j<5&&(m(F[0],F[j],F[j+1],6047541),m(J[0],J[j],J[j+1],7559744));d=null}let k=[3615524,7821113,5325358,8874305,4272676],Q=I+(y?.006:-.025),D=2*(Q+R);for(let M of[-1,1]){let _=M*(Q+R/2);z(!0,_,0,E,R,-.028,.053-C),z(!0,M*(Q+.008),0,E,.016,.049,.067,k);for(let H of[S-.072,.082-S])A(w(_,H,.05),w(_,H,.058),.007,5193004)}if(b)u==="front"?(z(!1,0,S+.028,D,.056,-.026,.065),l+=2,z(!1,0,S+.064,D+.056,.022,.008,.094,k)):(l+=3,z(!1,0,S+.069,D+.104,.022,.008,.118,k));else{if(z(!1,0,S+.031,D,.062,-.026,.064),z(!1,0,S+.069,D+.044,.018,-.019,.077,k),z(!1,0,S+.095,D+.106,.034,-.025,y?.16:.108),v&&z(!0,0,0,E,.082,-.012,.063),y||v)return;z(!1,0,S+.117,D+.119,.013,.008,.116,k)}for(let M of[-S*.685,S*.67]){let _=Q-.011;A(w(_,M-.042,.071),w(_,M+.042,.071),.012,5784622),A(w(_,M+.028,.071),w(_,M+.043,.071),.013,12095838)}if(u==="front"){z(!1,0,-S-.026,D,.055,-.026,.053);return}z(!1,0,-S-.063,D-.071,.072,-.032,.054,k),z(!1,0,-S-.015,D+.102,.049,-.036,.157),z(!1,0,-S-.047,D+.067,.017,.021,.135,k);for(let M of[-1,1]){let _=M*(I-.053),H=[[-.055,.04],[-.055,.13],[-.082,.13],[-.11,.084],[-.178,.061],[-.178,-.016]],U=N=>H.map(([O,X])=>w(_+N*.025,O-S,X)),q=U(-1),W=U(1);for(let N=1;N<q.length;N++)m(q[N-1],W[N-1],q[N],5323305),m(W[N],W[N-1],q[N],6769974),N>1&&(m(q[0],q[N-1],q[N],5654063),m(W[0],W[N-1],W[N],8480330))}}let g=sm({v:r,tri:m,grain:w=>{d=w}}),B={};for(let w of[...t].sort((x,E)=>f(x).localeCompare(f(E)))){let T=function(k,Q,D,M,_){let H=D*.5,U=[[-M,-.003],[-M,_-.005],[-M*.65,_],[M*.65,_],[M,_-.005],[M,-.003]],q=U.map(([O,X])=>k?R(Q+O,-H,X):R(-H,Q+O,X)),W=U.map(([O,X])=>k?R(Q+O,H,X):R(H,Q+O,X)),N=k?[5850677,11963478,8875340,7689017,4732968]:[4732968,6900789,9466704,13609586,9598543];for(let O=0;O<5;O++)m(q[O],q[O+1],W[O],N[O]),m(W[O],q[O+1],W[O+1],N[O])},x=f(w),E=B[x]??={start:i.length/3,count:0};if(!E.count&&a&&x!=="gable"){x==="front"?g.porch():g.rear();let k=Br[x==="front"?0:1];p((Q,D,M)=>r((k.x[0]+k.x[1])/2+k.side*Q,(k.y[0]+k.y[1])/2+D,k.hinge[1]+k.side*M),k.x[1]-k.x[0],k.y[1]-k.y[0],{door:!0,sunk:x==="rear"?.035:0})}let y=w.geometry.boundingBox,v=y.getCenter(r()),u=y.getSize(r()),b=u.z>u.x,C=b?r(Math.sign(v.x-1.47),0,0):r(0,0,Math.sign(v.z+3.52)),I=r(0,1,0).cross(C),S=Math.max(u.x,u.z),R=(k,Q,D)=>v.clone().addScaledVector(I,k).addScaledVector(C,D).setY(v.y+Q);A(R(-.038,.005,.036),R(.022,.005,.036),.009,6705206),A(R(.018,.005,.036),R(.03,.028,.04),.01,11962696),T(!0,0,.94*u.y,.016*S,.026),T(!1,0,.91*S,.009*u.y,.02);for(let k of[-1,1])T(!0,k*.452*S,.94*u.y,.012*S,.022),T(!1,k*.462*u.y,.92*S,.008*u.y,.023);x==="rear"&&v.y<2.4&&v.x>3?v.x<4.666&&p((k,Q,D)=>R(k-S*.5,Q,D),2*S,u.y,{pair:!0}):p(R,S,u.y,{wall:x,underEave:!b&&v.y>2.4}),E.count=i.length/3-E.start}i.length&&(s("window_beads").userData.sashRanges=B)}var{sin:hn,cos:ha,PI:Hn,min:ws,max:X0,hypot:Am}=Math,df=2*Hn,hm=100,mm=200,ax={wood:0,arris:1,end:2,iron:3,pane:4,turned:5,brass:6,dark:7,lamp:8,copper:9,sill:10},At=ax,hf={front:{planks:[.212,.222,.236,.216,.206],straps:[.232,1.285],ledge:.062,light:{a:.546,y:1.056,w:.104,tall:0},hand:[.962,.8],ring:!0,pale:[.59,.388,.184],deep:[.328,.178,.068]},rear:{planks:[.214,.226,.22,.232,.208],straps:[.268,1.622],ledge:.066,light:{a:.55,y:1.332,w:.118,tall:.15},hand:[.968,.985],ring:!1,pale:[.455,.228,.094],deep:[.232,.098,.038]}},pm=e=>[e.x[1]-e.x[0],e.y[1]-e.y[0]];function gm(e,o){let[n,t]=pm(o),a=(d,m,A)=>[o.x[0]+d,o.y[0]+m,o.hinge[1]+o.side*A],r=[],i=e.count;e.shift=d=>{let m=a(...d);return r.push(m),m};function c(d,m){let A=e.index.length,s=a(...d);m();let f=0;for(let l=A;l<e.index.length;l+=3){let[p,g,B]=[0,1,2].map(w=>r[e.index[l+w]-i].map((x,E)=>x-s[E]));f+=p[0]*(g[1]*B[2]-g[2]*B[1])+p[1]*(g[2]*B[0]-g[0]*B[2])+p[2]*(g[0]*B[1]-g[1]*B[0])}if(f<0)for(let l=A;l<e.index.length;l+=3){let p=e.index[l+1];e.index[l+1]=e.index[l+2],e.index[l+2]=p}}function h(d,[m,A],s,f,{r:l=.005,id:p=1,kind:g=At.wood,edges:B=[g,g],rows:w=4,dip:x=0,ends:E=!0}={}){let y=(s[0]+s[1])/2,v=(s[1]-s[0])/2,u=(m+A)/2,b=(z,k)=>x&&k>y?x*X0(0,1-((z-u)/(.4*(A-m)))**2)**2:0,C=(z,k,Q)=>{let D=k-b(z,k);return d==="y"?[k,z,Q]:[z,D,Q]},I=l>0,S=I?[[[s[0]+l,f[1]],[s[1]-l,f[1]],g],[[s[1]-l,f[1]],[s[1],f[1]-l],At.arris],[[s[1],f[1]-l],[s[1],f[0]+l],B[1]],[[s[1],f[0]+l],[s[1]-l,f[0]],At.arris],[[s[1]-l,f[0]],[s[0]+l,f[0]],g],[[s[0]+l,f[0]],[s[0],f[0]+l],At.arris],[[s[0],f[0]+l],[s[0],f[1]-l],B[0]],[[s[0],f[1]-l],[s[0]+l,f[1]],At.arris]]:[[[s[0],f[1]],[s[1],f[1]],g],[[s[1],f[1]],[s[1],f[0]],B[1]],[[s[1],f[0]],[s[0],f[0]],g],[[s[0],f[0]],[s[0],f[1]],B[0]]],R=([z,k])=>[ws(s[1]-l,X0(s[0]+l,z)),ws(f[1]-l,X0(f[0]+l,k))],T=I?[[m,m+l,1,0],[m+l,A-l,w],[A-l,A,1,1]]:[[m,A,w]];e.id=p,c(C(u,y,(f[0]+f[1])/2),()=>{for(let[z,k,Q]of S)for(let[D,M,_,H]of T)e.net(_,1,(U,q)=>{let W=[z[0]+(k[0]-z[0])*U,z[1]+(k[1]-z[1])*U],N=D+(M-D)*q;(H===0&&q===0||H===1&&q===1)&&(W=R(W)),e.put(C(N,...W),N-u,W[0]-y,H===void 0?Q:At.arris)});if(E)for(let z of[m,A])e.net(1,1,(k,Q)=>e.put(C(z,s[0]+l+k*2*(v-l),f[0]+l+Q*(f[1]-f[0]-2*l)),k*2*v,Q*(f[1]-f[0]),At.end));if(E){let z=e.index.length;for(let k=z-6;k<z;k+=3){let Q=e.index[k+1];e.index[k+1]=e.index[k+2],e.index[k+2]=Q}}})}return{W:n,H:t,at:a,solid:c,stock:h}}function um(e,o,n){let{a:t,y:a,w:r,tall:i}=e,c=r+n;if(!i)return Array.from({length:o+1},(m,A)=>[t+c*ha(A/o*df),a+c*hn(A/o*df)]);let h=Array.from({length:o-5},(m,A)=>[t+c*ha(A/(o-6)*Hn),a+.04+c*hn(A/(o-6)*Hn)]),d=a-i-n;return[...h,h.at(-1),[t-c,d],[t-c,d],[t+c,d],[t+c,d],h[0]]}function sx(e,o,n){let t=hf[o.id],{W:a,H:r,solid:i,stock:c}=gm(e,o),h=-tl,d=0;t.planks.forEach((g,B)=>{let w=B===t.planks.length-1,x=w?a:d+g,E=.0011*hn(B*2.4+1);c("y",[.004,r],[d,x],[h-E,E],{r:n?.0058:0,id:B+1,edges:[B?At.dark:At.wood,w?At.wood:At.dark],rows:4}),d=x});for(let[g,B]of t.straps.entries()){c("a",[.046,a-.046],[B-t.ledge,B+t.ledge],[h-.03,h+.001],{r:n?.009:0,id:8+g,rows:4});let w=[[0,.01806],[.012,.02494],[.04,.02451],[.08,.02107],[.128,.01591],[.162,.01075],[.172,.00903],[.18,.01161],[.1888,.01935],[.1984,.02451],[.2088,.02236],[.2192,.01419],[.2288,.005332],[.2336,688e-6]],x=n?w:w.filter((E,y)=>[0,1,4,6,9,11,13].includes(y));if(e.id=20+g,i([.11,B,-.002],()=>{for(let E=0;E<(n?4:1);E++)e.net(x.length-1,1,(y,v,u,b)=>{let[C,I]=x[b],S=ws(.0042,I*.45),R=.0062-.0016*C/.23,T=n?[[-I,-.002],[-I+S,R],[0,R+(C>.176?.0036:.0012)],[I-S,R],[I,-.002]][E+u]:[u?I:-I,.005];e.put([C,B+T[0],T[1]],C,T[0],At.iron)})}),i([0,B,0],()=>e.turned([0,B,0],[0,1,0],n?[[-.071,0],[-.065,.0105],[-.057,.007],[-.055,.0128],[-.019,.0128],[-.019,.0116],[.019,.0116],[.019,.0128],[.055,.0128],[.057,.007],[.065,.0105],[.071,0]]:[[-.066,0],[-.066,.012],[.066,.012],[.066,0]],At.iron,n?8:5)),n)for(let E of[.046,.118])i([E,B,.004],()=>e.turned([E,B,.004],[0,0,1],[[0,.0088],[.0048,.007],[.007,0]],At.iron,7));if(n)for(let E=0;E<5;E++){let y=.105+E*(a-.21)/4;i([y,B,h-.029],()=>e.turned([y,B,h-.029],[0,0,-1],[[0,.008],[.0046,0]],At.iron,6))}}let{light:m}=t,A=n?m.tall?30:28:14;for(let[g,B]of[[.001,1],[h-.001,-1]]){e.id=30+B;let w=n?[[0,0],[0,.0175],[.005,.0228],[.0115,.0232],[.0185,.0155],[.026,.0133],[.0315,0]]:[[0,0],[.004,.022],[.022,.02],[.0315,0]],x=0,E=w.map(([b])=>um(m,A,b));i([m.a,m.y,g],()=>e.net(w.length-1,E[0].length-1,(b,C,I,S)=>{I||(x=S?x+Am(w[S][0]-w[S-1][0],w[S][1]-w[S-1][1]):0),e.put([...E[S][I],g+B*w[S][1]],b*(m.tall?1.05:.75),x,At.turned)}));let y=um(m,A,.001),v=g+B*.003;i([m.a,m.y,g-B*.02],()=>{let b=e.put([m.a,m.y,v],0,0,At.pane),C=y.map(([I,S])=>e.put([I,S,v],I-m.a,S-m.y,At.pane));for(let I=1;I<C.length;I++)e.index.push(b,C[I-1],C[I])});let u=(b,C,I)=>c(b,C,[I-.0055,I+.0055],B>0?[v-.002,v+.0105]:[v-.0105,v+.002],{r:n?.003:0,id:40,kind:At.turned,rows:1,ends:!1});m.tall?(u("y",[m.y-m.tall,m.y+.04+m.w],m.a),u("a",[m.a-m.w,m.a+m.w],m.y+.012)):(u("y",[m.y-m.w,m.y+m.w],m.a),u("a",[m.a-m.w,m.a+m.w],m.y))}let[s,f]=t.hand;for(let[g,B]of[[.001,1],[h-.001,-1]]){e.id=50;let w=(x,E)=>1+(E<.45?(t.ring?.115:.05)*ha((t.ring?4:6)*x):0);if(i([s,f,g],()=>e.turned([s,f,g],[0,0,B],n?[[0,.046],[.0034,.046],[.0062,.041],[.008,.029],[.0145,.0212],[.0205,.0195]]:[[0,.046],[.006,.04],[.0205,.019]],At.iron,n?20:8,w)),n){let x=f-.118;i([s,x,g],()=>e.turned([s,x,g],[0,0,B],[[0,.026],[.0028,.025],[.004,.021],[.0044,0]],At.iron,18,E=>1/Am(ha(E)/.62,hn(E)/1.25)*1)),i([s,x,g],()=>e.turned([s,x+.006,g+B*.0046],[0,0,B],[[0,.0058],[2e-4,0]],At.dark,10)),i([s,x,g],()=>e.net(1,1,(E,y)=>e.put([s+(E-.5)*(.004+.004*(1-y)),x-.013+y*.018,g+B*.0048],0,0,At.dark)))}if(e.id=50+hm,i([s,f,g+B*.019],()=>e.turned([s,f,g+B*.019],[0,0,B],n?[[0,.0165],[.006,.0165],[.0085,.0145],[.0165,.0162],[.0245,.013],[.028,0]]:[[0,.016],[.026,.012],[.028,0]],At.iron,n?12:6)),t.ring){let E=n?20:10,y=Array.from({length:E+1},(v,u)=>{let b=u/E*df+Hn/2;return[s+.046*ha(b),f-.046+.006+.046*hn(b),g+B*(.03-.012*(1-hn(b)))]});i([s,f-.046,g+B*.03],()=>e.cord(y,v=>.0056+.0026*hn(Hn*v)**4,At.iron,n?6:4,null,[0,0,1]))}else{let x=n?15:6,E=Array.from({length:x+1},(y,v)=>{let u=v/x,b=X0(0,u-.8)/.2;return[s-.15*ws(u/.8,1)-.013*hn(b*Hn*.9),f+.01*hn(u*Hn)-.005*u-.016*(1-ha(b*Hn*.9)),g+B*(.034+.01*hn(ws(1,u*2.2)*Hn/2))]});i([s-.07,f,g+B*.04],()=>e.cord(E,y=>y<.001||y>.999?4e-4:.0118-.0052*y+.0022*hn(Hn*ws(1,y/.8))**2,At.iron,n?8:5,y=>1+.16*ha(2*y),[0,0,1]))}}let l=h-.003,p=f+.064;if(c("a",[a-.315,a-.031],[p-.0085,p+.0085],[l-.0085,l],{r:n?.0022:0,id:60+mm,kind:At.iron,rows:2}),e.id=61,n){i([a-.315,p,h],()=>e.turned([a-.305,p,h],[0,0,-1],[[0,.017],[.0125,.017],[.0155,.013],[.0165,0]],At.iron,12));let g=a-.165;i([g,p+.012,h-.008],()=>e.cord([[g,p-.024,h+.002],[g,p-.024,h-.012],[g,p-.016,h-.0185],[g,p+.032,h-.0185],[g,p+.04,h-.012],[g,p+.04,h+.002]],.0048,At.iron,6,null,[1,0,0]))}}function ix(e,o,n){let t=hf[o.id],{W:a,solid:r,stock:i}=gm(e,o),c=-tl,h=t.hand[1]+.064;i("a",[-.055,a+.055],[-.052,-.0015],[-.118,o.side>0?.03:.034],{r:n?.008:.004,id:70,kind:At.sill,rows:n?16:6,dip:n?.0085:.006}),n&&(e.id=71,i("y",[h-.038,h+.034],[a-.0275,a-.024],[c-.036,c-.004],{r:.001,id:71,kind:At.iron,rows:1}),i("y",[h-.02,h-.009],[a-.04,a-.026],[c-.03,c-.003],{r:.002,id:71,kind:At.iron,rows:1}),r([a-.038,h,c-.016],()=>e.cord([[a-.036,h-.014,c-.016],[a-.043,h-.008,c-.016],[a-.046,h+.006,c-.016]],m=>.0045-.0015*m,At.iron,5,null,[0,0,1])));let d=rl[o.id];e.shift=m=>m,WA(e,d,o.side,n)}function vm(e,o,n){let t=_a();o(t,e,!0);let a=t.index.length;o(t,e,!1);let r=t.geometry(),i=r.index.array,c=new be(i.slice(0,a),1),h=new be(i.slice(a),1);return r.setIndex(c),r.computeBoundingBox(),r.computeBoundingSphere(),{geometry:r,lod:{near:c,far:null,on:"near",fine:[{error:n,index:h}]}}}var cx=e=>vm(e,sx,.006),lx=e=>vm(e,ix,.006),fx=`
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

vec3 drPane(vec2 g,vec3 e,float outer,float open){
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
  float y=look.y*.55+.12; vec3 day=mix(vec3(.62,.72,.74),vec3(.30,.52,.74),smoothstep(.0,.9,y));
  day=mix(uDoorAt.w>0.?mix(vec3(.20,.29,.055),vec3(.46,.52,.14),smoothstep(-.9,-.1,y)):vec3(.17,.30,.38),day,smoothstep(-.05,.05,y+mix(.010,.05,step(0.,uDoorAt.w))*sin(look.x*5.)));
  day+=vec3(.20,.17,.12)*smoothstep(.12,.02,abs(look.x*.72+look.y-.2-.3*own));
  return day*1.05*mix(.50,1.,shade);
}
${UA}

vec3 doorPaint(vec3 p,vec4 m,vec3 n,vec3 e,float px,out float shine,out float lit){
  float kind=m.z, id=m.w, outer=smoothstep(-.044,-.010,p.z), fine=1.-smoothstep(.0012,.0060,px); shine=0.; lit=0.;
  if(kind>2.5&&kind<3.5||kind>8.5&&kind<9.5){
    float beat=drNoise(p.xy*140.+p.z*90.), warm=drNoise(p.xy*23.+p.z*17.+id);
    shine=.55+.5*beat*fine;
    if(kind>8.5){ shine=.8; return mix(mix(vec3(.225,.110,.052),vec3(.330,.168,.080),warm),vec3(.170,.215,.165),.55*smoothstep(.52,.80,drNoise(p.xy*31.+p.z*44.))*smoothstep(-.2,.7,n.y)); }
    return mix(vec3(.046,.041,.039),vec3(.090,.062,.043),smoothstep(.35,.8,warm))*(1.+.45*fine*(beat-.5));
  }
  if(kind>6.5&&kind<7.5)return vec3(.030,.017,.010);
  if(kind>3.5&&kind<4.5){ lit=1.; return drPane(m.xy,e,step(-.02,p.z),uDoorMoves.x); }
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

`;function dm(e,o,n,t){let a=hf[e.id],[r,i]=pm(e),c=rl[e.id],h=(f,l,p,g)=>({value:new xt(f,l,p,g)}),d=new Rt({name:n?"door "+e.id+" still":e.paint}),m={uDoorAt:h(e.x[0],e.y[0],e.hinge[1],e.side),uDoorSize:{value:new Te(r,i)},uDoorLight:h(a.light.a,a.light.y,a.light.w,a.light.tall),uDoorHand:h(...a.hand,a.ring?1:0,a.ledge),uDoorStraps:{value:new Te(...a.straps)},uDoorPale:{value:new te(...a.pale)},uDoorDeep:{value:new te(...a.deep)},uDoorLamp:{value:new te(c.x,c.y,c.z)},uDoorMoves:t};d.onBeforeCompile=f=>{Object.assign(f.uniforms,m),f.vertexShader=`attribute vec3 made; attribute float own; uniform vec4 uDoorAt; uniform vec2 uDoorSize; uniform vec4 uDoorHand; uniform vec3 uDoorMoves; varying vec4 vDoor; varying vec3 vDoorP, vDoorN, vDoorEye;
vec3 drTurn(vec3 v,float a){ float s=sin(a),c=cos(a); return vec3(c*v.x-s*v.y,s*v.x+c*v.y,v.z); }
`+f.vertexShader.replace("#include <beginnormal_vertex>",`#include <beginnormal_vertex>
      float drPart=own<50.?0.:own<${hm}.?0.:own<${mm}.?1.:2.;
      float drAngle=drPart<.5?0.:drPart<1.5?uDoorMoves.y*(uDoorHand.z>.5?-.95:.50):uDoorMoves.y*.20;
      if(drPart>.5)objectNormal=drTurn(objectNormal,drAngle);`).replace("#include <begin_vertex>",`#include <begin_vertex>
      vDoorP=vec3(position.xy-uDoorAt.xy,(position.z-uDoorAt.z)*uDoorAt.w);
      if(drPart>.5){ vec2 c=uDoorAt.xy+(drPart<1.5?uDoorHand.xy:vec2(uDoorSize.x-.305,uDoorHand.y+.064)); transformed=vec3(c,0.)+drTurn(transformed-vec3(c,0.),drAngle); }
      vDoor=vec4(made,own-drPart*100.); vDoorN=objectNormal;
      vDoorEye=(cameraPosition-(modelMatrix*vec4(transformed,1.)).xyz)*mat3(modelMatrix);`),f.fragmentShader=Ha+fx+f.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
      float drShine,drLit; vec3 drN=normalize(vDoorN+vec3(0.,0.,1e-5)); drN.z*=uDoorAt.w; vec3 drE=normalize(vDoorEye); drE.z*=uDoorAt.w;
      diffuseColor.rgb=doorPaint(vDoorP,vDoor,drN,drE,length(fwidth(vDoorP)),drShine,drLit);`)},d.customProgramCacheKey=()=>"the doors",o(d);let A=d.onBeforeCompile,s=d.customProgramCacheKey.bind(d);return d.onBeforeCompile=(f,l)=>{A(f,l),f.fragmentShader=f.fragmentShader.replace("#include <opaque_fragment>",`
      {
        float roomSide=(vDoor.w>69.5&&vDoor.w<70.5?1.-smoothstep(-.115,-.03,vDoorP.z):vDoor.w>79.?0.:1.-smoothstep(-.044,-.012,vDoorP.z))*(1.-smoothstep(.10,.75,uDoorMoves.x));
        vec3 room=diffuseColor.rgb*vec3(.985,.985,.945)*(.86+.26*drN.y+.10*abs(drN.z)-.10*drN.x);
        float sun=1.-roomSide, day=sceneFacing(vSceneNormal,sceneKey)*sceneVisibility;
        outgoingLight=mix(outgoingLight,room,roomSide);

        if(drShine>.01){ vec3 ray=reflect(-drE,drN); float strip=smoothstep(.10,.55,ray.y)*(1.-smoothstep(.62,.95,ray.y)), graze=pow(1.-clamp(abs(dot(drN,drE)),0.,1.),3.);
          vec3 spark=mix(vec3(.95,.62,.30),mix(vec3(.50,.62,.74),vec3(1.15,.92,.62),day),sun);
          outgoingLight+=drShine*spark*(.105*strip+.10*graze+.30*pow(max(0.,dot(ray,normalize(vec3(.169,.242,.955)))),18.)*mix(.35,1.,day)); }
        if(uDoorAt.w<0.)outgoingLight+=diffuseColor.rgb*porchLight(vec3(uDoorAt.xy+vDoorP.xy,uDoorAt.z-vDoorP.z),vec3(drN.xy,-drN.z),length(vDoorEye))*(vDoor.w>79.?.6:1.9)*sun*(1.-.8*uDoorMoves.x);
        if(drLit>.5)outgoingLight=diffuseColor.rgb*mix(1.,.86+.16*day,step(vDoor.w,79.));
      }
      #include <opaque_fragment>`)},d.customProgramCacheKey=()=>s()+"-doors",d}function xm(e,o,n,t){let a={value:new te},r=cx(o),i=lx(o);e.geometry.dispose(),e.geometry=r.geometry,e.material=dm(o,n,!1,a);let c=new ke(i.geometry,dm(o,n,!0,a));c.name="IQ_door_"+o.id;for(let[h,d]of[[e,r.lod],[c,i.lod]])Object.assign(h.userData,{lod:d,houseWarp:!0,keepPainted:!0,basic:h.material,doorMoves:a.value,doorHardware:h!==e}),h.receiveShadow=!0;return e.userData.beside=c,t.add(c),[e,c]}var{sin:pi,cos:$0,PI:mf,max:ym,sqrt:Ax}=Math,gi=2*mf;function Em(e){let o=[],n=e()*gi,t=(r,i,c)=>{let h=Ax(1-i*i);o.push([h*$0(r),i,h*pi(r),c])};t(n,.93+.06*e(),.7+.14*e());let a=6+Math.floor(e()*2.99);for(let r=0;r<a;r++)t(n+(r+.7*(e()-.5))/a*gi,-.04+.3*e(),.76+.22*e());for(let r=0;r<4;r++)t(n+.6+(r+.8*(e()-.5))/4*gi,.46+.26*e(),.78+.13*e());for(let r=0;r<5;r++)t(e()*gi,.05+.8*e(),.9+.06*e());return o}function ux(e,o,n,t,a=20){let r=0,i=0,c=0;for(let[h,d,m,A]of e){let s=ym(0,(h*o+d*n+m*t)/A);r+=s**a,s>i?(c=i,i=s):s>c&&(c=s)}return[r**(-1/a),ym(0,1-(i-c)/i/.1)]}var wm=-.42;function bm(e,o,n,t,a,r){let i=(d,m,A)=>{let s=$0(m)*$0(d),f=pi(m),l=$0(m)*pi(d),[p,g]=ux(e,s,f,l),B=1+.012*pi(9*s+5*f+e[0][3]*40)*pi(7*l-8*f+e[1][3]*50);a(s*p*B,f*p*B,l*p*B,g,A)};for(let d=0;d<n;d++)for(let m=0;m<o;m++)i((m+d%2*.5)/o*gi,wm+(mf/2-wm)*d/n,d);i(0,mf/2,n);for(let d=0;d+1<n;d++)for(let m=0;m<o;m++){let A=(m+1)%o,s=t+d*o;d%2?r.push(s+m,s+o+m,s+o+A,s+m,s+o+A,s+A):r.push(s+m,s+o+m,s+A,s+A,s+o+m,s+o+A)}let c=t+(n-1)*o,h=t+n*o;for(let d=0;d<o;d++)r.push(c+d,h,c+(d+1)%o)}var Bm=`
vec3 cragPaint(vec3 p, vec3 n, vec3 m, float dry, float foot) {
  float id = m.x * 91., px = max(length(fwidth(p)), .00005), near = 1. - smoothstep(.004, .014, px), close = 1. - smoothstep(.0010, .0034, px); vec3 q = p + id;
  float cloud = wsNoise(q * vec3(6.5, 9., 6.5)), dab = wsNoise(q * vec3(24., 40., 24.) + 3.), fine = near > 0. ? wsNoise(q * 105.) : .5, grit = close > 0. ? wsNoise(q * 390.) : .5;

  float kind = fract(m.x * 7.31); vec3 deep = kind < .48 ? vec3(.330, .300, .255) : kind < .78 ? vec3(.235, .262, .295) : vec3(.350, .270, .232), pale = kind < .48 ? vec3(.560, .515, .430) : kind < .78 ? vec3(.420, .445, .455) : vec3(.575, .470, .400);
  vec3 c = mix(deep, pale, smoothstep(.26, .70, cloud * .62 + .38 * dab)) * (.88 + .26 * fract(m.x * 5.3)); c *= 1. + near * .26 * (fine - .5);

  vec3 lie = normalize(vec3(1.5 * sin(id), 1., 1.5 * cos(id * 1.7))); float bed = dot(q, lie) * 30. + .8 * cloud + .3 * dab, line = abs(fract(bed) - .5), which = wsHash(vec3(floor(bed), 3., 9.)), runs = smoothstep(.36, .58, wsNoise(vec3(q.xz * 9., floor(bed) * 7.))), sharp = 1. - smoothstep(.006, .020, px);
  c *= 1. + sharp * .13 * (which - .5); float crack = sharp * step(.70, which) * runs * (1. - smoothstep(.02, .07 + px * 24., line)); c = mix(c, vec3(.115, .108, .120), .60 * crack);

  float vein_ = abs(dot(q, normalize(vec3(sin(id * 2.3), .55, cos(id * 3.1)))) - id * .37 + .010 * (dab - .5) + .006 * (fine - .5)); vein_ = abs(mod(vein_, .19) - .095);
  float vein = step(.64, fract(m.x * 11.7)) * (1. - smoothstep(.0016, .0036 + px, vein_)) * smoothstep(.30, .46, cloud); c = mix(c, vec3(.760, .720, .640), .72 * vein);

  c *= 1. + close * (.40 * smoothstep(.66, .82, grit) - .42 * smoothstep(.32, .18, grit));

  float sun = dot(n, vec3(.840, .242, .485)) + .42 * max(n.y, 0.), lit = smoothstep(.16, .42, sun + .17 * (dab - .5) + .08 * (fine - .5)); c *= mix(vec3(.80, .86, .98), vec3(1.42, 1.27, 1.02), lit); c *= .86 + .24 * max(n.y, 0.);

  c += vec3(.022, .040, .042) * (1. - lit) * (1. - smoothstep(.0, .16, dry)) * smoothstep(.3, .7, dab);

  float worn_ = smoothstep(.40, .92, m.z + .55 * (dab - .5) + .25 * (fine - .5)) * smoothstep(-.25, .30, n.y); c = mix(c, mix(vec3(.520, .520, .540), vec3(.960, .870, .710), lit), .66 * worn_ * (1. - crack));

  float spot = smoothstep(.70, .74 + px * 14., .62 * wsNoise(q * 34. + 40.) + .42 * wsNoise(q * 105. + 11.)) * smoothstep(.05, .10, dry); c = mix(c, mix(vec3(.500, .520, .400), vec3(.620, .440, .160), step(.72, wsNoise(q * 7. + 5.))) * mix(.62, 1.1, lit), .62 * spot);

  float moss = step(.62, fract(m.x * 3.7)) * smoothstep(.56, .66, .50 * dab + .30 * fine + .42 * cloud - 2.2 * foot + .10) * smoothstep(.03, .07, dry); c = mix(c, mix(vec3(.105, .150, .035), vec3(.290, .335, .080), fine) * mix(.7, 1.15, lit), .85 * moss);

  float edge = dry - .022 * (dab - .5) - .012 * (cloud - .5), wet = 1. - smoothstep(.020, .034, edge); c = mix(c, c * vec3(.62, .66, .68) + vec3(.030, .040, .046) * smoothstep(.55, .9, n.y + .3 * (fine - .5)), wet);
  c = mix(c, vec3(.130, .150, .070), .38 * (1. - smoothstep(-.012, .010, edge))); c *= 1. + .16 * smoothstep(.030, .036, edge) * (1. - smoothstep(.036, .052, edge));

  return c * mix(.50, 1., smoothstep(-.004, .040, foot + .012 * (dab - .5)));
}
`;var{sin:pf,cos:gf,PI:dx,hypot:vf,abs:xf}=Math,vi=2*dx,Nr=[10,-1],Es={near:320,far:520,last:46,big:92},hx=[[10.75,15.08,3.3],[-8.9,-18.1,2.6]],Im=9;function mx(e,o){if(hx.some(([a,r,i])=>vf(e-a,o-r)<i))return 0;let n=e-pt.centre[0],t=o-pt.centre[1];return xf(n*pt.axis[0]+t*pt.axis[1])<3.4&&xf(t*pt.axis[0]-n*pt.axis[1])<.95?0:1}function Cm(e,o,n=()=>!1,t=!1,a=null){let r=7610,i=()=>{r=r+1831565813|0;let v=Math.imul(r^r>>>15,1|r);return v=v+Math.imul(v^v>>>7,61|v)^v,((v^v>>>14)>>>0)/4294967296},c=[],h=[],d=[],m=[],A=[],s=[],f=(v,u)=>{let b=e(v,u);return b??null},l=0,p=0;function g(v,u,b,C,I=.72,S=!1){let R=f(v,u),T=i()*.3,z=.62+.28*i(),k=.56+.34*i(),Q=(l*.618034+.21)%1,D=Em(i);if(R===null||R<o-.34||R>o+.3||n(v,u,b)||!mx(v,u)||s.some(([O,X,ee])=>vf(v-O,u-X)<I*(b+ee)))return!1;if(s.push([v,u,b]),S)return l++,!0;let M=b>.115,_=b>.06,H=M?t?20:34:_?t?12:22:t?8:12,U=M?t?8:13:_?t?5:8:t?3:5,q=gf(C),W=pf(C),N=c.length/3;return bm(D,H,U,N,(O,X,ee,ne)=>{let oe=b*O,L=b*z*ee,F=v+q*oe-W*L,J=u+W*oe+q*L,j=R-.1*b+b*k*(X+T*O*.5);c.push(F,j,J),h.push(b),d.push(Q,ne),m.push(j-(f(F,J)??R))},A),l++,M&&p++,!0}let B=v=>{let u=gf(v),b=pf(v),C=12,I=12;for(;I<60;){let S=f(Nr[0]+u*I,Nr[1]+b*I);if(S===null||S<o)break;C=I,I+=.4}if(I>=60)return null;for(let S=0;S<9;S++){let R=(C+I)/2,T=f(Nr[0]+u*R,Nr[1]+b*R);T!==null&&T>=o?C=R:I=R}return[Nr[0]+u*C,Nr[1]+b*C]},w=a?[-1,1].map(v=>Math.atan2(a.z+v*3.1-Nr[1],a.x+1.4-Nr[0])):[],x=v=>w.slice(0,2).some(u=>xf(Math.atan2(pf(v-u),gf(v-u)))<.26);for(let v=0;v<Im;v++){let u=(v+.5+.62*(i()-.5))/Im*vi;(!a||!x(u))&&w.push(u)}for(let v of w){let u=B(v),b=B(v+.015);if(!u||!b)continue;let C=vf(b[0]-u[0],b[1]-u[1])||1,I=[(b[0]-u[0])/C,(b[1]-u[1])/C],S=[I[1],-I[0]],R=Math.atan2(I[1],I[0]),T=(Q,D)=>[u[0]+I[0]*Q+S[0]*D,u[1]+I[1]*Q+S[1]*D],z=.19+.09*i(),k=i()<.5?-1:1;if(g(...T(0,.1+.22*i()),z,R+.8*(i()-.5))){g(...T(k*z*(1.1+.3*i()),.04+.22*i()),z*(.62+.22*i()),R+1.4*(i()-.5)),g(...T(-k*z*(1.05+.4*i()),.2+.22*i()),z*(.4+.2*i()),i()*vi),i()<.75&&g(...T(k*z*(1.9+.8*i()),.1+.4*i()),z*(.38+.22*i()),i()*vi),i()<.6&&g(...T(-k*z*(2.6+1.6*i()),.28+.5*i()),z*(.45+.25*i()),i()*vi);for(let Q=0;Q<9;Q++){let D=(i()+i()+i()-1.5)*1.5;g(...T(D,.02+.6*i()),.022+.042*i()*i()+.012*i(),i()*vi,.9,t&&Q%2>0)}}}let E=new et;for(let[v,u,b]of[["position",c,3],["girth",h,1],["worn",d,2],["foot",m,1]])E.setAttribute(v,new Ke(u,b));E.setIndex(A),E.computeVertexNormals();let y=new ke(E,new Rt);return y.name="shore_stones",y.userData.stones=l,y.userData.boulders=p,y.userData.lain=s,px(y.material,o),y}function px(e,o){e.customProgramCacheKey=()=>"crag-v795",e.onBeforeCompile=n=>{n.vertexShader=`attribute float girth, foot; attribute vec2 worn; varying vec4 vCrag; varying vec3 vCragAt, vCragN;
`+n.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
      vCrag = vec4(worn.x, girth, worn.y, foot); vCragAt = position; vCragN = normal;
      { float away = distance(position, cameraPosition), last = mix(${(Es.far/Es.last).toFixed(2)}, ${(Es.far/Es.big).toFixed(2)}, smoothstep(.10, .20, girth)); transformed.y -= (girth * 1.1 + .03) * smoothstep(${Es.near}., ${Es.far}., away * max(1. / girth, last)); }`),n.fragmentShader=`varying vec4 vCrag; varying vec3 vCragAt, vCragN;
`+Y0+Bm+n.fragmentShader.replace("#include <color_fragment>",`
      diffuseColor.rgb = cragPaint(vCragAt, normalize(mix(normalize(vCragN), normalize(cross(dFdx(vCragAt), dFdy(vCragAt))), .62)), vCrag.xyz, vCragAt.y - (${o.toFixed(4)}), vCrag.w);`)}}function Sm(e,o){let n=e.index,t=e.attributes.position;if(!n)return 0;let a=new Map,r=[],i=new Int32Array(t.count);for(let x=0;x<t.count;x++){let E=[t.getX(x),t.getY(x),t.getZ(x)],y=E.map(v=>Math.round(v*1e4)).join();a.has(y)||(a.set(y,r.length),r.push(E)),i[x]=a.get(y)}let c=r.length,h=(x,E)=>x<E?x*c+E:E*c+x,d=new Map;for(let x=0;x<n.count;x+=3)for(let E=0;E<3;E++){let y=i[n.getX(x+E)],v=i[n.getX(x+(E+1)%3)];y!==v&&d.set(h(y,v),(d.get(h(y,v))||0)+1)}let m=[...d].filter(([,x])=>x===1).map(([x])=>[Math.floor(x/c),x%c]),A=[...new Set(m.flat())],s=new Map;for(let[x,E]of m){let y=r[x],v=r[E].map((C,I)=>C-y[I]),u=Math.hypot(...v);if(u<2*.004)continue;let b=[];for(let C of A){let I=[r[C][0]-y[0],r[C][1]-y[1],r[C][2]-y[2]],S=(I[0]*v[0]+I[1]*v[1]+I[2]*v[2])/u/u;S*u<.004||(1-S)*u<.004||Math.hypot(I[0]-S*v[0],I[1]-S*v[1],I[2]-S*v[2])<.001&&b.push(C)}b.length&&s.set(h(x,E),b)}if(!s.size)return 0;let f=[],l=[...i],p=[],g=x=>r[l[x]],B=x=>{for(let E=0;E<3;E++){let y=x[E],v=x[(E+1)%3],u=x[(E+2)%3],b=g(y),C=g(v),I=s.get(h(l[y],l[v]))||s.get(x.cut?.[E]);if(!I)continue;let S=C.map((U,q)=>U-b[q]),R=S[0]**2+S[1]**2+S[2]**2,T=U=>((r[U][0]-b[0])*S[0]+(r[U][1]-b[1])*S[1]+(r[U][2]-b[2])*S[2])/R,z=I.map(U=>[T(U),U]).filter(([U])=>U>1e-4&&U<1-1e-4).sort((U,q)=>U[0]-q[0]);if(!z.length)continue;let[k,Q]=z[z.length>>1],D=t.count+f.length,M=x.cut?.[E]??h(l[y],l[v]);f.push([y,v,k]),l.push(Q);let _=[y,D,u],H=[D,v,u];_.cut=[M,void 0,x.cut?.[(E+2)%3]],H.cut=[M,x.cut?.[(E+1)%3],void 0],B(_),B(H);return}p.push(x[0],x[1],x[2])};for(let x=0;x<n.count;x+=3)B([n.getX(x),n.getX(x+1),n.getX(x+2)]);let w=t.count+f.length;for(let[x,E]of Object.entries(e.attributes)){let y=E.itemSize,v=new o(new E.array.constructor(w*y),y,E.normalized);for(let u=0;u<t.count;u++)for(let b=0;b<y;b++)v.setComponent(u,b,E.getComponent(u,b));f.forEach(([u,b,C],I)=>{let S=t.count+I;for(let R=0;R<y;R++)v.setComponent(S,R,x==="position"?r[l[S]][R]:v.getComponent(u,R)*(1-C)+v.getComponent(b,R)*C)}),e.setAttribute(x,v)}return e.setIndex(new o(new(w>65535?Uint32Array:Uint16Array)(p),1)),f.length}function Mm(e){let o=e.index,n=e.attributes.position;if(!o)return 0;let t=new Map,a=Int32Array.from({length:n.count},(m,A)=>A),r=m=>{for(;a[m]!==m;)m=a[m]=a[a[m]];return m};for(let m=0;m<n.count;m++){let A=[n.getX(m),n.getY(m),n.getZ(m)].map(s=>Math.round(s*1e3)).join();t.has(A)?a[r(m)]=r(t.get(A)):t.set(A,m)}for(let m=0;m<o.count;m+=3){let A=r(o.getX(m));a[r(o.getX(m+1))]=A,a[r(o.getX(m+2))]=A}let i=new Map;for(let m=0;m<o.count;m+=3){let A=r(o.getX(m)),s=i.get(A)||i.set(A,{n:0,lo:[1e9,1e9,1e9],hi:[-1e9,-1e9,-1e9]}).get(A);s.n++;for(let f=0;f<3;f++){let l=o.getX(m+f);[n.getX(l),n.getY(l),n.getZ(l)].forEach((p,g)=>{s.lo[g]=Math.min(s.lo[g],p),s.hi[g]=Math.max(s.hi[g],p)})}}let c=m=>{let A=i.get(m),[s,f,l]=A.hi.map((p,g)=>p-A.lo[g]);return A.n<=24&&s<.4&&l<.4&&s>.1&&l>.1&&f>4},h=[];for(let m=0;m<o.count;m+=3)c(r(o.getX(m)))||h.push(o.getX(m),o.getX(m+1),o.getX(m+2));let d=(o.count-h.length)/3;return d&&e.setIndex(new o.constructor(new o.array.constructor(h),1)),d}var Qm={waterLevel:.02,polygon:[[-7.987894694399442,-22.549935341269553],[-7.9771248615490435,-22.70002537855673],[-7.956132778892359,-22.841797932956577],[-7.9154523742137695,-22.997999377431473],[-7.867172068752532,-23.131831141397704],[-7.828849046631001,-23.2164294842829],[-7.75160247476648,-23.35458339250706],[-7.641948295944461,-23.51343848504676],[-7.514208167223112,-23.64982440836896],[-7.336780399498208,-23.79168626844341],[-7.107035874805265,-23.949429633356683],[-7.078409245022858,-23.94180337429376],[-6.99611732992006,-23.680307416175722],[-6.972159842021256,-23.593489317509714],[-6.940715121485183,-23.44358450252468],[-6.92589407647665,-23.26455149443727],[-6.929736836264584,-23.168526754231056],[-6.942886506066648,-23.032273676371776],[-6.973367385879903,-22.868357359752338],[-7.001719549127445,-22.77114103295838],[-7.043137963754038,-22.65590984496234],[-7.0871245666938485,-22.557976906402487],[-7.173073877334716,-22.406881644748765],[-7.240863331073182,-22.306325083134613],[-7.3325329328049635,-22.195155241179748],[-7.388805444456387,-22.138347527698798],[-7.519572131189774,-22.02806122001669],[-7.8229065805350695,-21.796120778863962],[-7.845394800355291,-21.80435338801289],[-7.94134316677993,-22.177827766216243],[-7.9742718719461765,-22.335138472207138],[-7.987497899897865,-22.462030493944205]],center:[-7.456798273348511,-22.890403912711033]};var yf={center:[-1.7501424551010132,3.8930039405822754,-4.386573791503906],lit_srgb:[231,212,193],shade_srgb:[65,69,61],source_median_srgb:[241,236,227],changed_foot_faces:[0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31,32,33,34,35,36,37,38,39,40,41,42,43,44,45,46,47,48,49,50,51,52,53,54,55,56,57,58,59,60,61,62,63,64,65,66,67,68,69,70,71,72,73,74,75,76,77,78,79,80,81,82,83,84,85,86,87,88,89,90,91,92,93,94,95,96,97,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,114,115,116,117,118,119,120,121,122,123,124,125,126,127,128,129,130,131,132,133,134,135,136,137,138,139,140,141,142,143,144,145,146,147,148,149,150,151,152,153,154,155,156,157,158,159,160,161,162,163,164,165,166,167,168,169,2908,2909,2910,2911,2912,2913,2914,2915,2916,2917,2918,2919,2920,2921,2922,2923,2924,2925,2926,2927,2928,2929,2930,2931,2932,2933,2934,2935,2936,2937,2938,2939,2940,4063,4067,4068,4072,4073,4077,4223,4224,4225,4226,4227,4229,4230,4231,4234,4235,4236,4414,4415,19439,19440,19441],weathered_corners:[-4.984452296074341,-.7439188854702072,7.915547703925659,7.7821],texture_source:"reference/textures/facade/whole-house-oil-v171.png",rear_shade_srgb:[124,119,103],front_lit_srgb:[222,190,165],side_texture_strength:.22};var Z0={materials:{WEB_HM_home_window_4:{reflection:.94,blur:1},WEB_HM_home_window_18:{reflection:1.02,blur:.92},WEB_HM_home_window_19:{reflection:.52,blur:1.25,interior:0},WEB_HM_home_window_20:{reflection:1.05,blur:.8,interior:0,frontDaylight:1,frontGlazing:1,sideCurtains:0},WEB_HM_home_window_21:{reflection:1.05,blur:.8,interior:0,frontDaylight:1,frontGlazing:1,sideCurtains:0},WEB_HM_home_window_22:{reflection:1.05,blur:.8,interior:0,roomVariation:.045,blindOpening:0,frontDaylight:1,frontGlazing:1,sideCurtains:0},WEB_HM_home_window_23:{reflection:1.05,blur:.8,interior:0,roomVariation:.045,blindOpening:0,frontDaylight:1,frontGlazing:1,sideCurtains:0},WEB_HM_home_window_24:{reflection:1.05,blur:1,frontGlazing:1,frontDaylight:0,interior:0,blindOpening:0,sideCurtains:0,roomVariation:0,lift:.6},WEB_HM_home_window_25:{reflection:.84,blur:1.45},WEB_HM_home_window_32:{reflection:1.05,blur:.8,interior:0,roomVariation:.045,blindOpening:0,frontDaylight:1,frontGlazing:1,sideCurtains:0},WEB_HM_home_window_33:{reflection:1.05,blur:.8,interior:0,roomVariation:.045,blindOpening:0,frontDaylight:1,frontGlazing:1,sideCurtains:0},WEB_HM_home_window_34:{reflection:1.05,blur:.8,interior:0,roomVariation:.045,blindOpening:0,frontDaylight:1,frontGlazing:1,sideCurtains:0},WEB_HM_home_window_35:{reflection:1.05,blur:.8,interior:.94,roomVariation:-.025,blindOpening:0,frontDaylight:1,frontGlazing:1,sideCurtains:1},WEB_HM_home_window_36:{reflection:1.05,blur:.8,interior:.94,roomVariation:.045,blindOpening:0,frontDaylight:1,frontGlazing:1,sideCurtains:1}},views:{original:{label:"Front upper left \u2014 closed curtains",eye:[1.3976149559020996,5.089506149291992,2.7602779865264893],target:[-.7384145855903625,5.089506149291992,.9640572667121887],fov:50},gathered:{label:"Front upper middle \u2014 closed curtains",eye:[4.105578891932964,5.188506126403809,-.45997825264930725],target:[1.969549410045147,5.188506126403809,-2.256199389696121],fov:50},closed:{label:"Front upper right \u2014 closed curtains",eye:[6.437035083770752,5.152506351470947,-3.2324986457824707],target:[4.3010053634643555,5.152506351470947,-5.028719902038574],fov:50},cafe:{label:"Front lower left \u2014 parted curtains",eye:[1.4343006610870361,3.1015024185180664,2.7166526317596436],target:[-.7017291188240051,3.1015024185180664,.9204317927360535],fov:50},swept:{label:"Front lower right \u2014 parted curtains",eye:[6.428346157073975,3.058502435684204,-3.2221665382385254],target:[4.292316436767578,3.058502435684204,-5.018387317657471],fov:50},roller:{label:"Rear upper left \u2014 roller",eye:[-8.710698127746582,5.148006439208984,-7.430671691894531],target:[-6.3545379638671875,5.148006439208984,-5.449339389801025],fov:50},roman:{label:"Rear upper right \u2014 roman",eye:[-5.94320011138916,5.148006439208984,-10.721724510192871],target:[-3.587040424346924,5.148006439208984,-8.740392684936523],fov:50},privacy:{label:"Small side window \u2014 privacy",eye:[-5.303554058074951,5.439507007598877,3.4764301776885986],target:[-4.0807085037231445,5.439507007598877,2.022246837615967],fov:50},attic:{label:"Attic window \u2014 centered",eye:[4.003900057220459,7.463011093139649,-11.229307524108886],target:[2.372250324630737,7.463011093139649,-9.288982740783691],fov:50}}};var Pr={points:[[-5.089419841766357,-7.194624722003937],[-5.43648081715508,-7.290950428933904],[-5.748990816535627,-7.428363466648519],[-6.038466831910721,-7.593168058219567],[-6.316425855283091,-7.771668426718831],[-6.558851281868285,-8.02407998877454],[-6.7608025342595734,-8.366365001993307],[-6.978364302466784,-8.68938999367238],[-7.22227557895765,-8.97978026500778]],width:.48,door_shift_local_x:-.7634999960743412,moved_vertices:1336};var me={about:"The Blender names the viewer depends on, by the role each plays. main.js reads them as M.* and carries no name of its own; tests/world-manifest.test.mjs checks every entry against web/island_world.glb, so a rename in Blender fails a test instead of the look.",nodes:{island:"WEB_island",meadow:"WEB_meadow",meadowTable:"WEB_meadow_table",house:"WEB_HM_home",tree:"WEB_HM_tree_og",water:"WEB_water"},materials:{housePaintRetint:"WEB_HM_home_paint_8",houseRearDoor:"WEB_HM_home_paint_9",houseRoofBoards:"WEB_HM_home_paint_0",houseRoofEdgeTrim:"WEB_HM_home_paint_39",houseSillFlowers:"WEB_HM_home_garden_37",doorStep:"WEB_HM_home_garden_27",chimneyFlue:"WEB_HM_home_paint_17",pier:"WEB_HM_shore_paint_1",boat:"WEB_HM_shore_paint_0",rope:"WEB_HM_shore_paint_2",ground:"WEB_island_mat",roofPaint1:"WEB_HM_home_paint_1",roofPaint2:"WEB_HM_home_paint_2"},pictures:{oak:"aged-oak",timber:"oil_EaveTimber"},prefixes:{housePart:"WEB_HM_home_",houseWindow:"WEB_HM_home_window_",housePlaster:"WEB_HM_home_plaster_",houseGarden:"WEB_HM_home_garden_",houseFlashing:"WEB_HM_home_flashing_",houseChimney:"WEB_HM_home_chimney_"},substrings:{house:"home",bench:"HM_bench",clothes:"clothes",bark:"IllustratedBark",leaf:"IllustratedLeaf",oil:"_Oil",petal:"petal"},optional:{about:"roles a world file may lack, the viewer handling both: the shipped crown's leaf cards leave the core with blender/scripts/remove_old_crown.py (V288; the grown tree's atlas is then web/tree-leaf-atlas.*)",substrings:["leaf"]}};var ec=new URLSearchParams(location.search).has("embed")&&window.parent!==window,Rm=[],km=e=>{Rm.push(e)},oo=e=>{for(let o of Rm)o(e);ec&&window.parent.postMessage({isola:"v1",...e},location.origin)},Ex={opening:!1};function Tm(e,o,n){return new Promise(t=>{let a=null,r=!1,i=()=>{clearTimeout(c),removeEventListener("message",h),t(a)},c=setTimeout(()=>{r||i()},2500);function h(d){d.origin!==location.origin||!d.data||(d.data.isola==="ack"?(r=!0,Ex.opening=!!d.data.opening):d.data.isola==="go"&&(d.data.world instanceof Blob&&(a=d.data.world),i()))}addEventListener("message",h),oo({type:"hello",glb:e,build:o,bytes:n})})}function Dm(e){let o=e.geometry,{position:n,uv:t}=o.attributes;if(t?.count!==288||n.count!==t.count)return null;let a=Array.from({length:32},()=>new te),r=new Uint8Array(32),i=new te,c=new be(new Float32Array(t.count*3),3);for(let l=0;l<t.count;l++){let p=Math.round(31*t.getX(l));if(p<0||p>31)return null;t.getY(l)<.99&&(a[p].add(i.fromBufferAttribute(n,l).applyMatrix4(e.matrixWorld)),r[p]++)}if(r.some(l=>l!==8))return null;let h=new te(.006,0,.06),d=new Float32Array(32),m=new te,A=0,s=0,f=0;for(let l=0;l<a.length;l++){let p=Math.max(0,(l-2)/29),g=4*p*(1-p);a[l].multiplyScalar(1/r[l]).addScaledVector(h,Dt.smoothstep(p,.9,1)),l&&(i.subVectors(a[l],a[l-1]),d[l]=d[l-1]+i.length(),i.normalize(),m.addScaledVector(i,p-s),A+=i.y*(g-f)),s=p,f=g}if(Math.abs(A)<.01)return null;for(let l=0;l<t.count;l++){let p=Math.round(31*t.getX(l));c.setXYZ(l,Math.max(0,(p-2)/29),d[p],t.getY(l))}return o.setAttribute("cord",c),{eye:a[2],sag:m.divideScalar(A),tie:h}}var zm=`
  vLay=cord;
  float t=cord.x;
  vec3 shift=cross(spin,uEye-uBoatC)+vec3(0.,uBoatHeave,0.);
  if(t==0.) rB+=cross(spin,rB)+vec3(0.,uBoatHeave,0.);
  else {
    rB+=shift*(1.-t)+uTie*smoothstep(.9,1.,t);
    rB.y+=4.*t*(1.-t)*dot(uSag,shift);
  }
`,_m=`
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
`;var{sin:bs,cos:tc,PI:xi,abs:tn,min:no,max:Nt,hypot:yi,floor:Ef,sign:bx}=Math,wt=(e,o,n)=>new te(e,o,n),Lm={c:[-7.45679827,-22.89040391],axis:[.3278029,-.94474613]},Bx=1,Ix=2,Fm=3,Cx=4,Hm=5,Sx=6,Nm=7,Pm=8,Gm=9,Om=10,Mx=[[[.026,-.117],[.125,-.1072],[.226,-.106],[.32,-.1045],[.402,-.074],[.464,-.012],[.4985,.1]],[[.026,-.117],[.123,-.1065],[.221,-.105],[.313,-.1015],[.3925,-.071],[.4535,-.011],[.4862,.1016]],[[.026,-.113],[.1175,-.102],[.21,-.099],[.2965,-.0905],[.3695,-.0555],[.424,.0035],[.458,.1075]],[[.025,-.1025],[.1075,-.09],[.192,-.0855],[.269,-.07],[.332,-.031],[.378,.0255],[.412,.118]],[[.025,-.087],[.0955,-.0715],[.1675,-.0595],[.231,-.034],[.2785,.0105],[.311,.067],[.346,.136]],[[.028,-.06],[.0775,-.0365],[.127,-.01],[.163,.027],[.19,.0675],[.214,.11],[.25,.1635]]],Qx={1:[[.985,-.054],[1.046,-.024],[1.098,.016],[1.143,.064],[1.18,.118],[1.211,.18],[1.238,.262]],"-1":[[-1,-.054],[-1.062,-.026],[-1.114,.008],[-1.16,.05],[-1.202,.098],[-1.236,.15],[-1.274,.215]]},Bs=e=>e<=0?0:e>=12?13:e+.5,Rx=[-1,...Array.from({length:11},(e,o)=>(o-5)*.19),1],Wm=(e,o,n,t,a)=>o+.5*a*(n-e+a*(2*e-5*o+4*n-t+a*(3*(o-n)+t-e))),Ei=(e,o)=>{if(e<0){let t=Ei(0,o),a=Ei(1,o);return t.map((r,i)=>2*r-a[i])}if(e>12){let t=Ei(12,o),a=Ei(11,o);return t.map((r,i)=>2*r-a[i])}if(e===0||e===12){let t=Qx[e?1:-1][o];return[t[0],.0175,t[1]]}let n=Mx[tn(e-6)][o];return[Rx[e],n[0],n[1]]},kx=Array.from({length:7},(e,o)=>Array.from({length:15},(n,t)=>Ei(t-1,o))),mn=(e,o)=>{let n=no(12.99999,Nt(0,o*13)),t=no(11,Nt(0,n<1.5?0:Ef(n-.5))),a=Bs(t),r=Bs(t+1),i=r-a,c=(n-a)/i,h=kx[e],d=(m,A)=>{let s=m?Bs(m)-Bs(m-1):1.5,f=m<12?Bs(m+1)-Bs(m):1.5,l=(h[m+1][A]-h[m][A])/s,p=(h[m+2][A]-h[m+1][A])/f;return(l*f+p*s)/(s+f)};return[0,1,2].map(m=>{let A=h[t+1][m],s=h[t+2][m],f=d(t,m)*i,l=d(t+1,m)*i,p=c*c,g=p*c;return(2*g-3*p+1)*A+(g-2*p+c)*f+(3*p-2*g)*s+(g-p)*l})},Tx=(e,o)=>e<0?mn(0,o).map((n,t)=>2*n-mn(1,o)[t]):e>6?mn(6,o).map((n,t)=>2*n-mn(5,o)[t]):mn(e,o),cr=(e,o)=>{let n=no(5,Ef(o)),t=o-n,a=[-1,0,1,2].map(r=>Tx(n+r,e));return[0,1,2].map(r=>Wm(a[0][r],a[1][r],a[2][r],a[3][r],t))},bi=(e,o)=>{let t=cr(Nt(0,e-.004),o),a=cr(no(1,e+.004),o),r=cr(e,Nt(0,o-.05)),i=cr(e,no(6,o+.05)),c=wt(a[0]-t[0],a[2]-t[2],a[1]-t[1]);return wt(i[0]-r[0],i[2]-r[2],i[1]-r[1]).cross(c).normalize().multiplyScalar(-1)},wf=e=>{let o=0,n=1;for(let t=0;t<24;t++){let a=(o+n)/2;mn(4,a)[0]<e?o=a:n=a}return(o+n)/2},ma=.027,oc=(e,o,n=ma)=>{let t=cr(e,o),a=bi(e,o);return wt(t[0]-a.x*n,t[2]-a.y*n,Nt(.004,t[1]-a.z*n))},wi=e=>{let o=0,n=1;for(let t=0;t<24;t++){let a=(o+n)/2;mn(6,a)[0]<e?o=a:n=a}return mn(6,(o+n)/2)},Do={x:.48,w:.05,y:.058,t:.0175};function Um(e=!1){let{put:o,index:n,mesh:t}=La(wt(1,1,1),e,900),[a,r]=Lm.c,[i,c]=Lm.axis,h=(w,x)=>x?wt(w.x*i-w.z*c,w.y,w.x*c+w.z*i):wt(a+w.x*i-w.z*c,.02+w.y,r+w.x*c+w.z*i),d=(w,x,E,y,v)=>v?n.push(w,E,x,w,y,E):n.push(w,x,E,w,E,y),m=(w,x)=>w*20+x,A=(w,x,E=0)=>{let y=Nt(0,no(1,(wi(Nt(-1.2,no(1.2,w)))[2]-x)/.2)),v=x<Do.y-.01?.3*Nt(0,1-Nt(0,tn(tn(w)-Do.x)-Do.w)/.07):0,u=.26*Nt(0,no(1,(tn(w)-.8)/.25));return Nt(.25,1-.38*y-v-u*(.4+.6*y))},s=e?26:46,f=.0062;for(let w of[1,-1])for(let x=0;x<6;x++)for(let E of[0,1]){let y=e?[0,.5,1]:[0,.33,.67,1],v=[],u=E?[...y.map(b=>[b,-ma-f*.8*(1-b),0]),[1,-ma-f*.8,1]]:[[0,-.001,1],[0,f-.0014,1],...y.map(b=>[b+(b?0:.02),f*(1-b),0])];for(let[b,C,I]of u){let S=[];for(let R=0;R<=s;R++){let T=R/s,z=T,k=no(6,x+b),Q=cr(z,k),D=bi(z,k),M=no(1,no(z,1-z)*14),_=E?C:C*M,H=wt(Q[0]+D.x*_,Q[2]+D.y*_,Nt(E?.003:0,Q[1]+D.z*_)),U=wt(0,1,0).addScaledVector(D,-D.y).normalize(),q=E?I?U.clone():D.clone().multiplyScalar(-1):I?U.clone().multiplyScalar(-1).addScaledVector(D,.35):D.clone();q.normalize(),H.z*=w,q.z*=w;let W=Q[0],N=(b-.5)*2,O=yi(...mn(x+1,z).map((X,ee)=>X-mn(x,z)[ee]))/2;S.push(o(h(H),h(q,1),[W,N*O,I?1:0,m(E?Ix:Bx,x+(w<0?6:0))],[O,1,1.2,E?A(W,Q[2])*(I?.62:1):I?.5:1]))}v.push(S)}for(let b=0;b+1<v.length;b++){if(!E&&b===1)continue;let C=E&&b===v.length-2?w>0:w>0!=!!E;for(let I=0;I<s;I++)d(v[b][I],v[b+1][I],v[b+1][I+1],v[b][I+1],C)}}function l(w,x,E,y,v,{r:u=.004,caps:b=[1,1],shade:C=()=>1,h:I=null}={}){let S=e?1:2,R=4*(S+1),T=[],z=[];for(let H=0;H<=x;H++)z.push(E(H/x));let k=0,Q=z.map(([H,U],q)=>{let W=z[Nt(0,q-1)][0],N=z[no(x,q+1)][0],O=N.clone().sub(W).normalize(),X=U.clone().addScaledVector(O,-U.dot(O)).normalize();return[H,O,X,O.clone().cross(X)]}),D=z.reduce((H,U,q)=>H+(q?U[0].distanceTo(z[q-1][0]):0),0),M=(H,U)=>{let[q,W,N,O]=Q[H],[X,ee]=I?I(H/x):[y,v],ne=[],oe=no(u,X*.8,ee*.8),L=U?oe*.45:0;for(let F=0;F<4;F++)for(let J=0;J<=S;J++){let j=(F+J/S)*xi/2,K=[1,-1,-1,1][F],G=[1,1,-1,-1][F],P=tc(j),Y=bs(j),ae=K*(X-oe-L)+P*oe,ie=G*(ee-oe-L)+Y*oe,re=q.clone().addScaledVector(N,ae).addScaledVector(O,ie),fe=N.clone().multiplyScalar(P).addScaledVector(O,Y).addScaledVector(W,U*.8).normalize();ne.push(o(h(re),h(fe,1),[k-D/2,ae,ie,w],[X,ee,D/2,C(re,fe)]))}return ne},_=no(.0035,D/x*.3);for(let H=0;H<=x;H++)if(H&&(k+=z[H][0].distanceTo(z[H-1][0])),H===0&&b[0])T.push(M(0,-1)),Q[0][0]=Q[0][0].clone().addScaledVector(Q[0][1],_),T.push(M(0,0));else if(H===x&&b[1]){let U=Q[x][0].clone();Q[x][0]=U.clone().addScaledVector(Q[x][1],-_),T.push(M(x,0)),Q[x][0]=U,T.push(M(x,1))}else T.push(M(H,0));for(let H=0;H+1<T.length;H++)for(let U=0;U<R;U++)d(T[H][U],T[H][(U+1)%R],T[H+1][(U+1)%R],T[H+1][U]);for(let H of[0,1])if(b[H]){let U=T[H?T.length-1:0],[q,W]=Q[H?x:0],N=W.clone().multiplyScalar(H?1:-1),O=o(h(q),h(N,1),[(H?1:-1)*D/2,0,0,w],[y,v,D/2,C(q,N)]);for(let X=0;X<R;X++)H?n.push(O,U[X],U[(X+1)%R]):n.push(O,U[(X+1)%R],U[X])}}let p=wt(0,0,1),g=wt(0,1,0);{let w=[[-1.293,.292],[-1.288,.24],[-1.27,.18],[-1.236,.092],[-1.18,.008],[-1.1,-.048],[-1,-.084],[-.86,-.112],[-.66,-.138],[-.44,-.158],[-.22,-.172],[0,-.178],[.22,-.172],[.44,-.158],[.66,-.138],[.84,-.114],[.96,-.092],[1.052,-.052],[1.128,.012],[1.194,.102],[1.24,.19],[1.272,.27],[1.29,.335],[1.3,.392]],x=w.length-1,E=u=>{let b=no(x-1e-6,u*x),C=Ef(b),I=b-C,S=T=>w[Nt(0,no(x,T))];return[0,1].map(T=>Wm(S(C-1)[T],S(C)[T],S(C+1)[T],S(C+2)[T],I))},y=u=>.026+.012*Nt(0,no(1,(tn(u)-.8)/.3)),v=u=>{let b=E(Nt(0,u-.01)),C=E(no(1,u+.01)),I=yi(C[0]-b[0],C[1]-b[1]);return[-(C[1]-b[1])/I,(C[0]-b[0])/I]};l(m(Nm,0),e?40:70,u=>{let b=E(u),C=v(u),I=y(b[0]);return[wt(b[0]+C[0]*I,b[1]+C[1]*I,0),p]},.0175,.03,{r:.006,h:u=>[.0175+.002*Nt(0,tn(u-.5)*2-.93)/.07,y(E(u)[0])]});for(let u of[1,-1])l(m(Nm,u>0?1:2),9,b=>{let C=u>0?1:0,I=b*5.9+.05,S=cr(C,I);return[wt(S[0]-u*(.04-.006*b),S[2]+.012*(1-b),0),p]},.023,.016,{r:.004,shade:b=>A(b.x,b.y)})}[-.855,-.665,-.475,-.285,-.095,.095,.285,.475,.665,.855].forEach((w,x)=>{let E=wf(w);l(m(Fm,x),e?18:30,y=>{let v=y*2-1,u=tn(v)*5.88,b=oc(E,u,ma+.0085);if(u<.9){let C=oc(E,.9,ma+.0085);b.y=Nt(b.y,C.y)}return b.z*=bx(v)||1,tn(v)<.02&&(b.z=0),[b,wt(1,0,0)]},.0115,.0062,{r:.003,caps:[0,0],shade:y=>A(y.x,y.y)})}),[[0,.83],[.106,.7],[-.106,.69],[.212,.47],[-.212,.48]].forEach(([w,x],E)=>{let y=v=>-.0585+.078*v*v+.002*bs(E*2.1);l(m(Cx,E),e?6:12,v=>{let u=(v*2-1)*x;return[wt(u+.008*bs(E*3),y(u),w*(1-.1*(u/x)**2)),p]},.048,.0065,{r:.0035,shade:(v,u)=>A(v.x,v.y+.03)*(u.y<-.3?.5:1)*(1-.22*Nt(0,(tn(v.z)-.2)/.06))})});for(let w of[1,-1])l(m(Fm,w>0?10:11),e?10:18,x=>{let E=(x*2-1)*.74,y=wf(E),v=3,u=6;for(let C=0;C<18;C++){let I=(v+u)/2;cr(y,I)[2]<.029?v=I:u=I}let b=oc(y,v,ma+.021);return b.y=.029,b.z*=w,[b,g]},.0125,.0065,{r:.003,shade:x=>A(x.x,x.y)});for(let w of[1,-1]){let x=wf(w*Do.x),E=4,y=6;for(let u=0;u<18;u++){let b=(E+y)/2;cr(x,b)[2]<Do.y?E=b:y=b}let v=oc(x,E,ma+.004).z;l(m(Pm,w>0?1:0),12,u=>[wt(w*Do.x,Do.y+.003*tc((u-.5)*xi),(u*2-1)*v),wt(1,0,0)],Do.w,Do.t,{r:.006,shade:(u,b)=>(b.y<-.3?.42:1)*(1-.34*Nt(0,(tn(u.z)-.28)/.13))});for(let u of[1,-1]){let b=wi(w*Do.x);l(m(Pm,2+(w>0?2:0)+(u>0?1:0)),6,C=>{let I=C*xi/2,S=b[2]-Do.y-.012;return[wt(w*Do.x,Do.y+Do.t+.004+S*(1-tc(I))*.92,u*(v-.004-.07*(1-bs(I))+.01*C)),wt(1,0,0)]},.0095,.009,{r:.003,h:C=>[.0095,.007+.009*bs(C*xi)],shade:()=>.86})}}for(let w of[1,-1]){let x=(E,y,v)=>{let u=E,b=mn(6,u),C=bi(u,5.9),I=yi(C.x,C.z)||1,S=wt(C.x/I,0,C.z/I);return wt(b[0]+S.x*y,b[2]+v,Nt(.012,b[1]+S.z*y)*w)};l(m(Hm,w>0?0:1),e?30:54,E=>{let y=bi(E,5.9),v=yi(y.x,y.z)||1;return[x(E,-.0145,.0275),wt(y.x/v,.12,w*y.z/v)]},.0295,.0265,{r:.007,shade:(E,y)=>{let v=y.z*w<-.3;return y.y<-.4?.5:v?.74:1}}),l(m(Sx,w>0?0:1),e?30:54,E=>{let y=bi(E,5.8),v=yi(y.x,y.z)||1;return[x(E,.0065,-.0165),wt(0,1,0).addScaledVector(wt(y.x/v,0,w*y.z/v),-.12)]},.0125,.0085,{r:.006,shade:(E,y)=>y.y<-.4?.72:1})}for(let[w,x,E]of[[1,.945,1.225],[-1,.93,1.262]]){let y=e?5:9,v=e?4:8,u=I=>Nt(.003,wi(w*I)[1]-.03),b=(I,S)=>wi(w*I)[2]+.03+.008*(1-S*S),C=[];for(let I=0;I<=y;I++){let S=x+(E-x)*I/y,R=[];for(let T=0;T<=v;T++){let z=T/v*2-1,k=I===0?.035*(1-z*z):.035*(1-z*z)*(1-I/y)**2;R.push(o(h(wt(w*(S+k),b(S,z),z*u(S))),h(wt(0,1,.06*z).normalize(),1),[w*(S+k),z*u(S),0,m(Gm,w>0?0:1)],[u(S),1,1.3,1-.3*Nt(0,tn(z)-.72)/.28]))}C.push(R)}for(let I=0;I<y;I++)for(let S=0;S<v;S++)d(C[I][S],C[I][S+1],C[I+1][S+1],C[I+1][S],w<0);l(m(Gm,w>0?2:3),e?6:12,I=>{let S=I*2-1;return[wt(w*(x+.035*(1-S*S)),b(x,S)-.01,S*(u(x)+.006)),g]},.0125,.007,{r:.004,shade:(I,S)=>S.y<-.3?.5:.95})}for(let w of[1,-1]){let E=wi(.15),y=E[2]+.054,v=w*(E[1]-.016);l(m(Hm,w>0?2:3),4,b=>[wt(.15+(b-.5)*.17,y+.0045,v),p],.023,.0085,{r:.005});let u=b=>{let C=(b-.5)*1.36*xi;return wt(.15+.024*bs(C)*(1+.1*tn(b-.5)*2),y+.052-.03*tc(C),v)};l(m(Om,0),e?9:16,b=>[u(b),p],.0052,.0046,{r:.0044}),l(m(Om,1),2,b=>[wt(.15,y+.008+.016*b,v),p],.0064,.0064,{r:.006})}return t()}var qm=`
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
`;var Et={c:{value:new te(0,.02,0)},axis:{value:new Te(1,0)},level:{value:.02},heave:{value:0},roll:{value:0},pitch:{value:0},ready:!1};function Vm(e,o={value:.02}){Et.level=o,e.then(n=>{Et.c.value.set(n.center[0],.02,n.center[1]);let t=0,a=[1,0];for(let r of n.polygon)for(let i of n.polygon){let c=i[0]-r[0],h=i[1]-r[1],d=c*c+h*h;d>t&&(t=d,a=[c,h])}Et.axis.value.set(a[0],a[1]).normalize(),Et.ready=!0}).catch(()=>{})}var Is=e=>2*Math.PI/e;function Km(e,o=Et.level.value){Et.heave.value=o-.02+.02*Math.sin(e*Is(4.3))+.008*Math.sin(e*Is(3.1)+1.3),Et.roll.value=.021*Math.sin(e*Is(4.7)+.7)+.009*Math.sin(e*Is(3.3)),Et.pitch.value=.012*Math.sin(e*Is(3.9)+2)+.005*Math.sin(e*Is(5)+.4)}function Ym(e,o,n){o.updateWorldMatrix(!0,!1);let t=n&&Dm(o),a={value:o.matrixWorld.clone().invert()},r=e.onBeforeCompile;e.onBeforeCompile=i=>{r&&r.call(e,i),Object.assign(i.uniforms,{uBoatC:Et.c,uBoatAxis:Et.axis,uBoatHeave:Et.heave,uBoatRoll:Et.roll,uBoatPitch:Et.pitch,uBoatInv:a}),t&&Object.assign(i.uniforms,{uEye:{value:t.eye},uSag:{value:t.sag},uTie:{value:t.tie}}),n||(i.uniforms.uBoatSea=Et.level);let c=t?"varying vec3 vLay;":n?"":"varying vec4 vHull, vOak, vOakHalf;";i.vertexShader=c+(t?"attribute vec3 cord; uniform vec3 uEye,uSag,uTie;":n?"":"attribute vec4 oak, oakHalf; uniform float uBoatSea;")+`uniform vec3 uBoatC; uniform vec2 uBoatAxis; uniform float uBoatHeave, uBoatRoll, uBoatPitch; uniform mat4 uBoatInv;
`+i.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
      {
        vec3 wpB = (modelMatrix * vec4(transformed, 1.0)).xyz;
        vec3 rB = wpB - uBoatC;
        vec2 across=vec2(-uBoatAxis.y,uBoatAxis.x);
        vec3 spin=vec3(uBoatRoll*uBoatAxis+uBoatPitch*across,0.).xzy;
        ${t?zm:n?`
          rB+=(cross(spin,rB)+vec3(0.,uBoatHeave,0.))*(1.-smoothstep(.9,2.4,length(rB.xz)));`:`
          vHull.xy=vec2(dot(rB.xz,uBoatAxis),dot(rB.xz,across));
          vHull.w=rB.y; vOak=oak; vOakHalf=oakHalf;
          rB+=cross(spin,rB)+vec3(0.,uBoatHeave,0.);
          vHull.z=rB.y+uBoatC.y-uBoatSea;
          transformedNormal+=cross(mat3(viewMatrix)*spin,transformedNormal);`}
        transformed = (uBoatInv * vec4(rB + uBoatC, 1.0)).xyz;
      }`),i.fragmentShader=c+(n?"":Fa+qm)+i.fragmentShader.replace("#include <opaque_fragment>",(t?_m:n?"":"outgoingLight=boatPaint(vOak,vOakHalf,vHull);")+`
#include <opaque_fragment>`)},e.customProgramCacheKey=()=>"boat-"+(t?"mooring":n?"rope":"hull-v482")}var{sin:lr,cos:nc,PI:Dx,abs:Bi,min:jm,max:Jm}=Math,Nn=(e,o,n)=>new te(e,o,n),bf=Dx*2,Ar={s:[-2.735,2.7],t:.446,top:.342,thick:.058},Pn={t:.335,w:.083,y:[.118,.283]},fr={t:.372,w:.078,y:[.34,.418]},Gr={r:.086,top:.876,foot:-1.25},pa={r:.097,top:.868,tie:.735},Bf={s:.092,t:.052,foot:-1.15},Vo={s:.128,w:.04,y:[.04,.116],t:.7},Xm=200,If=150,Cf=100,zx=()=>{let e=[],[o,n]=Ar.s,t=29,a=o,r=Array.from({length:t},(h,d)=>.15+.062*Qr(d+3)),i=Array.from({length:t-1},(h,d)=>.007+.01*Qr(d+71)),c=(n-o-i.reduce((h,d)=>h+d,0))/r.reduce((h,d)=>h+d,0);return r.forEach((h,d)=>{e.push({s:a+h*c/2,w:h*c/2,k:d}),a+=h*c+(i[d]||0)}),e};function $m(e=!1){let{piece:o,bolt:n,put:t,index:a,mesh:r}=La(Nn(1,1,1),e,Xm),[i,c]=pt.centre,[h,d]=pt.axis,m=Nn(h,0,d),A=Nn(-d,0,h),s=Nn(0,1,0),f=(x,E,y)=>Nn(i+h*x-d*E,y,c+d*x+h*E),l=1;for(let x of[-1,1])o(l++,f(Ar.s[0]+.035,x*Pn.t,(Pn.y[0]+Pn.y[1])/2),f(Ar.s[1]-.04,x*Pn.t,(Pn.y[0]+Pn.y[1])/2),s,(Pn.y[1]-Pn.y[0])/2,Pn.w,{rows:14,r:.012,dark:(E,y)=>E>.02?.62:y*x>0?.8:.92});l=10;for(let{s:x,w:E,k:y}of zx()){let v=C=>Qr(y*7+C)-.5,u=Ar.top-Ar.thick/2+.004*v(1),b=Ar.t;o(l++,f(x+.006*v(2),-b+.02*v(3),u+.003*v(4)),f(x-.006*v(2),b+.02*v(5),u-.003*v(4)),m,E,Ar.thick/2,{rows:9,r:.009,dark:(C,I,S,R)=>Bi(S)>b-.014?.5:(Bi(R)>.5?.5:1)*(I>0?.55:1)*(1-.3*Jm(0,jm(1,(Bi(S)-.25)/.05)))})}l=50;for(let x of[-1,1]){let E=x<0?.42:-.36,y=(fr.y[0]+fr.y[1])/2;for(let[v,u]of[[Ar.s[0]-.012,E-.004],[E+.004,Ar.s[1]+.012]]){let b=Qr(l*3)-.5;o(l++,f(v,x*fr.t+.006*b,y),f(u,x*fr.t-.006*b,y+.003*b),A,fr.w,(fr.y[1]-fr.y[0])/2,{rows:16,r:.013,dark:(I,S)=>S>.01?.66:1});let C=Math.round((u-v)/.85);for(let I=0;I<C;I++)n(f(v+(u-v)*(I+.5)/C+.05*(Qr(l*5+I)-.5),x*fr.t,fr.y[1]-6e-4),s,l*9+I-450)}}l=60;for(let x of[-1,1])for(let E of[-1,1])o(l++,f(x*pt.end[0],E*pt.end[1],Bf.foot),f(x*pt.end[0],E*pt.end[1],Pn.y[0]+.004),m,Bf.s,Bf.t,{rows:6,r:.012,dark:(y,v,u)=>u>.52?.62:1});for(let x of[-1,1])o(l++,f(x*Vo.s,-Vo.t-.012*x,(Vo.y[0]+Vo.y[1])/2),f(x*Vo.s,Vo.t-.01*x,(Vo.y[0]+Vo.y[1])/2),m,Vo.w,(Vo.y[1]-Vo.y[0])/2,{rows:9,r:.01,dark:(E,y,v)=>Bi(v)<.44?.52:1});let p=60;for(let x of[-1,1])for(let E of[-1,1])n(f(x*(Vo.s+Vo.w-4e-4),E*pt.middle,.078),m.clone().multiplyScalar(x),p++);l=Cf;let g=[[.01,-.006],[-.008,.01]];[-1,1].forEach((x,E)=>o(l++,f(0,x*pt.middle,Gr.foot),f(g[E][0],x*pt.middle+g[E][1],Gr.top-.02*E),m,Gr.r,Gr.r,{round:!0,taper:.045,rows:14,r:.014,dark:(y,v,u)=>{let b=(Gr.foot+Gr.top)/2+u;return b<.42&&b>.1&&v*x<0?.74:1}}));let[B,w]=pt.mooring;o(l++,f(B,w,Gr.foot),f(B-.004,w+.006,pa.top),m,pa.r,pa.r,{round:!0,taper:.03,rows:14,r:.016,dark:(x,E,y)=>{let v=(Gr.foot+pa.top)/2+y;return Bi(v-pa.tie+.03)<.075?.66:1}});{let E=e?40:76,y=e?5:8,v=pa.r*.985+.0135*.82,u=2.62,b=Math.atan2(.48-w,2.645-B),C=[],I=0,S=null,R=null;for(let k=0;k<=E;k++){let Q=k/E,D=b-Q*u*bf,M=Nn(B+nc(D)*(v+.004*lr(Q*40)),w+lr(D)*(v+.004*lr(Q*40)),pa.tie-.003-Q*u*.0135*1.92+.004*lr(D*2+1));C.push(M)}{let k=C[E],Q=b-u*bf,D=Nn(nc(Q),lr(Q),0),M=Nn(lr(Q),-nc(Q),0);for(let _=1;_<=10;_++){let H=_/10;C.push(k.clone().addScaledVector(D,.016*lr(H*2.4)).addScaledVector(M,.04*lr(H*1.6)).add(Nn(0,0,-.19*H*(.45+.55*H))))}}let T=[];C.forEach((k,Q)=>{let D=f(k.x,k.y,k.z),M=C[jm(Q+1,C.length-1)],_=C[Jm(Q-1,0)],H=f(M.x,M.y,M.z).sub(f(_.x,_.y,_.z)).normalize(),U=Nn(0,0,0);R=(R||s.clone()).addScaledVector(H,-(R||s).dot(H)).normalize(),U.crossVectors(H,R),S&&(I+=D.distanceTo(S)),S=D;let q=Q===C.length-1,W=Q>C.length-3?1.22:1;for(let N=0;N<y;N++){let O=N/y*bf,X=R.clone().multiplyScalar(nc(O)).addScaledVector(U,lr(O));T.push(t(D.clone().addScaledVector(X,.0135*(q?.55:W)),X,[I,O,0,If],[.0135,.0135,1,Q<E?.86:1]))}});for(let k=0;k+1<C.length;k++)for(let Q=0;Q<y;Q++){let D=T[k*y+Q],M=T[k*y+(Q+1)%y],_=T[(k+1)*y+Q],H=T[(k+1)*y+(Q+1)%y];a.push(D,M,_,M,H,_)}let z=(C.length-1)*y;for(let k=1;k+1<y;k++)a.push(T[z],T[z+k+1],T[z+k])}return r()}var _x=`
vec3 pierWood(vec4 o,vec4 h,vec3 n,vec3 at,float sea){
  float id=floor(o.w+.5),px=length(fwidth(o.xyz)),near=1.-smoothstep(.0012,.0060,px),shade=mix(.30,1.,smoothstep(.2,1.,h.w));
  if(id>${Xm-.5}){
    float a=o.z,rust=smoothstep(.40,.68,bnNoise(vec2(cos(a),sin(a))*o.y*150.+id*7.)),rim=smoothstep(.0190,.0200,o.y)*(1.-smoothstep(.0205,.0225,o.y));
    vec3 c=mix(vec3(.088,.070,.054),vec3(.104,.062,.036),rust)*(1.20-.30*smoothstep(.0,.020,o.y)); return c*(1.-.66*rim);
  }
  if(id>${If-.5}&&id<${If+.5}){
    float lay=o.x*150.+o.y*3.,st=abs(sin(lay*.5)),fine=1.-smoothstep(.9,2.6,fwidth(lay));
    vec3 c=vec3(.150,.093,.045)*(.82+.36*bnNoise(vec2(o.x*31.,o.y*2.))); return c*mix(.80,.42+.72*sqrt(st),fine)*shade;
  }
  bool round_=id>${Cf-.5}&&id<${Cf+9.5}, plank=id>9.5&&id<49.5, kerb=id>49.5&&id<59.5;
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
`;function Zm(e,o){let n=e.onBeforeCompile;e.onBeforeCompile=t=>{n.call(e,t),t.uniforms.uPierSea=o,t.vertexShader=`attribute vec4 oak, oakHalf; varying vec4 vOak, vOakHalf;
`+t.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vOak=oak; vOakHalf=oakHalf;`),t.fragmentShader=`uniform float uPierSea; varying vec4 vOak, vOakHalf;
`+gl+Fa+_x+t.fragmentShader.replace("#include <opaque_fragment>",`outgoingLight=pierWood(vOak,vOakHalf,vSceneNormal,vSceneWorld,uPierSea);
#include <opaque_fragment>`)},e.customProgramCacheKey=()=>"pier-v701"}function e2(e,o){let{geometry:n}=e,{position:t,normal:a}=n.attributes;e.updateWorldMatrix(!0,!1);let r=e.matrixWorld.elements;if(Math.abs(r[1])+Math.abs(r[9])+Math.abs(r[4])+Math.abs(r[6])>.001||r[5]<=0)return;let i=1.538,c=.31,h=i+c,d=0;for(let m=0;m<t.count;m++){let A=t.getY(m)*r[5]+r[13];if(A>h||A<i-.002)continue;let s=t.getX(m)*r[0]+t.getZ(m)*r[8]+r[12],f=t.getX(m)*r[2]+t.getZ(m)*r[10]+r[14],l=i-o(s,f)+.045;if(!(l<=0||l>.61)){if(t.setY(m,t.getY(m)-l*(h-A)/(c*r[5])),a){let p=a.getX(m),g=a.getY(m)/(1+l/c),B=a.getZ(m),w=1/Math.max(1e-4,Math.sqrt(p*p+g*g+B*B));a.setXYZ(m,p*w,g*w,B*w)}d++}}return d&&(t.needsUpdate=!0,a&&(a.needsUpdate=!0),n.boundingBox=null,n.computeBoundingSphere()),d}function t2(e,o,n,t,a,r){let i=e.position,c=e._root3q,h=t.elements,d=i.array,m=c.array;if(!(d instanceof Int16Array&&i.normalized&&m instanceof Int16Array))return()=>null;let A=i.isInterleavedBufferAttribute?i.data.stride:i.itemSize,s=i.offset||0,f=n.x/32767,l=n.y/32767,p=n.z/32767,g=h[0]/32767,B=h[5]/32767,w=h[10]/32767,x=a<=2.04?[2.04]:[1,4,8];function E(y,v,u,b,C,I,S){for(let R=y;R<v;R++){let T=o[R],z=o[R+1];if(T===z)continue;let k=m[T*4+3]*(8/32767);if(!k)continue;let Q=h[12]+m[T*4]*g,D=h[13]+m[T*4+1]*B,M=h[14]+m[T*4+2]*w,_=(m[4*T]+32768>>11)*32+(m[4*T+2]+32768>>11),H=u[_];if(!H){H=new Float64Array(2+x.length*4);for(let ne=0;ne<H.length;ne+=2)H[ne]=1/0,H[ne+1]=-1/0;u[_]=H,H.number=b.push(H)-1}S[R-y]=H.number,C[0]=Math.min(C[0],Q),C[2]=Math.min(C[2],M),I[0]=Math.max(I[0],Q),I[2]=Math.max(I[2],M);let U=0,q=0,W=0,N=0,O=0,X=0;for(let ne=T*A+s,oe=z*A+s;ne<oe;ne+=A){let L=d[ne],F=d[ne+2];U=Math.min(U,L),q=Math.max(q,L),W=Math.min(W,F),N=Math.max(N,F);let J=d[ne+1];O=Math.min(O,J),X=Math.max(X,J)}let ee=l*Math.min(1,k);H[0]=Math.min(H[0],D+O*ee),H[1]=Math.max(H[1],D+X*ee);for(let ne=0;ne<x.length;ne++){let oe=Math.min(k,x[ne]),L=2+ne*4;H[L]=Math.min(H[L],Q+U*f*oe),H[L+1]=Math.max(H[L+1],Q+q*f*oe),H[L+2]=Math.min(H[L+2],M+W*p*oe),H[L+3]=Math.max(H[L+3],M+N*p*oe)}}}return(y,v)=>{let u=[],b=x.map(()=>[]),C=[1/0,0,1/0],I=[-1/0,0,-1/0],S=new Uint16Array(v-y);E(y,v,[],u,C,I,S);for(let R of u)for(let T=0;T<x.length;T++){let z=new lt,k=2+T*4;z.min.set(R[k]-.39,R[0]-.19,R[k+2]-.39),z.max.set(R[k+1]+.39,R[1]+.02,R[k+3]+.39),b[T].push(z)}return{min:C,max:I,groups:b,knobs:r,tileOf:S}}}var o2={path_shale:.08,path_grass:.07,rod_fittings:.08},Ii=[],Sf=new Zt;function n2(e){return Ii.length=0,e.traverse(o=>{o.isMesh&&o2[o.name]&&Ii.push(o)}),Ii}function Lx(e,o,n){let t=e.geometry;return t.boundingSphere||t.computeBoundingSphere(),Sf.copy(t.boundingSphere).applyMatrix4(e.matrixWorld),Sf.center.distanceTo(o)-Sf.radius>o2[e.name]*n}function r2(e,o,n,t=()=>null,a=()=>[],r=null,i=()=>null,c=()=>null){let h=new je,d=new lo,m=[],A=new je,s=new lo,f=new te,l=new Te,p=0,g=[];function B(b,C,I,S){let R=g[p-1]||={at:new je().makeScale(0,0,0),look:null,block:null,bank:null,n:0};return C&&R.look&&R.at.equals(b)&&R.block===I&&R.bank===S&&(!I||I.solid)||(R.n++,R.at.copy(b),R.look=C,R.block=I,R.bank=S),R.n}let w=u0(new je);function x(){for(;m.length;)m.pop().isolaOccluded=!1}function E(b,C=!1){if(r)for(let I of r.bodies)I.mesh.isolaRanges=!C&&b>0&&I.shown?.[b-1]||null;for(let I of o)I.mesh.isolaRanges=b>0&&I.runs?.[b-1]?.live?I.runs[b-1]:null}let y=e.onBeforeRender,v=e.onAfterShadows,u=e.onAfterRender;return e.onBeforeRender=function(b,C,I){y.apply(this,arguments),p++;let S=n.bladeView!==!1&&!n.lodRangeOff&&I.isPerspectiveCamera&&!I.isArrayCamera;S&&d.setFromProjectionMatrix(h.multiplyMatrices(I.projectionMatrix,I.matrixWorldInverse));let R=S&&n.houseHides!==!1?t(I):null,T=S&&n.bankHides!==!1?c(I):null,z=T?R?{hides:M=>T.hides(M)||R.hides(M)}:T:R,k=S&&r?i(I):null,Q=B(h,S,R,T);for(let M of o){let{mesh:_,c:H,width:U}=M;if(!H.cells)continue;let q=(M.runs||=[])[p-1]||={starts:new Int32Array(H.cells.first.length),counts:new Int32Array(H.cells.first.length),count:0,live:!1};if(q.live=!n.lodRangeOff,!q.live||!_.visible||_.isolaOccluded)continue;let W=H.cells.groups[U];(q.sight!==Q||q.boxes!==W||q.culled!==_.frustumCulled||!JA(q.pass,M.pass))&&(XA(M,W,S&&_.frustumCulled?d:null,_.frustumCulled?z:null,q),q.sight=Q,q.boxes=W,q.culled=_.frustumCulled,q.pass=M.pass),!q.count&&S&&_.frustumCulled&&(_.isolaOccluded=!0,m.push(_))}let D=null;if(r)for(let M of r.bodies){let{mesh:_}=M,H=M.shown||=[];S&&M.frame&&M.frame!==D&&(D=M.frame,s.setFromProjectionMatrix(A.copy(M.frame).invert().premultiply(h)),b?.getDrawingBufferSize&&n.roomLevels!==!1?(f.setFromMatrixPosition(I.matrixWorld).applyMatrix4(M.frame),f.grain=ZA.px/(.5*I.projectionMatrix.elements[5]*b.getDrawingBufferSize(l).y)):f.grain=0),S&&_.userData.early&&_.visible&&_.onBeforeRender(b,C,I);let U=S&&n.bodyRuns!==!1&&_.visible&&!_.isolaOccluded?r.pass(M,p-1,M.frame?s:d,M.indoors?k:M.house&&R?.solid?n.houseSelf===!1?null:R.self||null:R,M.frame?f:null,k||R&&!R.solid?0:Q):null;H[p-1]=U,U&&!U.count&&(_.isolaOccluded=!0,m.push(_))}if(S&&Ii.length&&b?.getDrawingBufferSize&&n.faint!==!1){f.setFromMatrixPosition(I.matrixWorld);let M=.5*Math.abs(I.projectionMatrix.elements[5])*(b.getRenderTarget()?.height||b.getDrawingBufferSize(l).y);for(let _ of Ii)_.visible&&!_.isolaOccluded&&Lx(_,f,M)&&(_.isolaOccluded=!0,m.push(_))}if(R?.solid)for(let{mesh:M,drift:_}of a())M.visible&&!M.isolaOccluded&&M.geometry.boundingBox&&R.hides(w.local(M,_))&&(M.isolaOccluded=!0,m.push(M));E(p,!0)},e.onAfterShadows=function(){x(),E(p),v&&v.apply(this,arguments)},e.onAfterRender=function(){u&&u.apply(this,arguments),p=Math.max(0,p-1),E(p)},()=>{x(),p=0,E(0)}}function rc(e){let o=Object.entries(e.attributes),n=e.attributes.position?.count||0;if(e.index||n<6||e.groups.length||Object.keys(e.morphAttributes).length||o.some(([,d])=>d.isInterleavedBufferAttribute||d.isInstancedBufferAttribute||d.isGLBufferAttribute||!d.array||d.count!==n))return e;let t=o.map(([,d])=>({bytes:new Uint8Array(d.array.buffer,d.array.byteOffset,d.array.byteLength),size:d.itemSize*d.array.BYTES_PER_ELEMENT})),a=new Int32Array(2**Math.ceil(Math.log2(n*2))).fill(-1),r=a.length-1,i=new(n>65535?Uint32Array:Uint16Array)(n),c=[],h=(d,m)=>{for(let{bytes:A,size:s}of t)for(let f=0,l=d*s,p=m*s;f<s;f++)if(A[l+f]!==A[p+f])return!1;return!0};for(let d=0;d<n;d++){let m=2166136261;for(let{bytes:s,size:f}of t)for(let l=d*f,p=l+f;l<p;l++)m=Math.imul(m^s[l],16777619);let A=(m^m>>>15)&r;for(;a[A]>=0&&!h(d,c[a[A]]);)A=A+1&r;a[A]<0&&(a[A]=c.length,c.push(d)),i[d]=a[A]}if(c.length>n*.9)return e;for(let[d,m]of o){let A=new m.array.constructor(c.length*m.itemSize);c.forEach((s,f)=>A.set(m.array.subarray(s*m.itemSize,(s+1)*m.itemSize),f*m.itemSize)),e.setAttribute(d,new be(A,m.itemSize,m.normalized))}return e.setIndex(new be(i,1)),e}var Ci=-3.52,a2=.812,ac=.28,Fx=.015,{abs:Hx,floor:s2,max:Nx,min:i2,round:c2}=Math;function Px(e){let o=yt.x[0]+.12,n=yt.x[1]-.12,t=i2(Ci-yt.z[0],yt.z[1]-Ci)-.12,a=c2((n-o)/ac),r=c2((t-.06)/ac),i=new te,c=[],h=[],d=[0,1].map(()=>new Float32Array((a+1)*(r+1)).fill(1/0));for(let[m,A]of e)for(let s=0;s<m.count;s++){i.fromBufferAttribute(m,s).applyMatrix4(A);let f=Hx(i.z-Ci),l=s2((i.x-o)/ac),p=s2((f-.06)/ac),g=i.y+a2*f,B=d[i.z>Ci?1:0];for(let w of[l,l+1])for(let x of[p,p+1])w>=0&&w<=a&&x>=0&&x<=r&&(B[x*(a+1)+w]=i2(B[x*(a+1)+w],g))}return d.forEach((m,A)=>{let s=c.length/3,f=0;for(let l of m)l<1/0&&(f=Nx(f,l));if(f)for(let l=0;l<=r;l++)for(let p=0;p<=a;p++){let g=m[l*(a+1)+p],B=.06+(t-.06)*l/r;if(c.push(o+(n-o)*p/a,(g<1/0?g:f-.25)-a2*B-Fx,Ci+(A?B:-B)),p&&l){let w=s+l*(a+1)+p;h.push(w,w-1,w-a-1,w-1,w-a-2,w-a-1)}}}),{pos:c,index:h}}function l2(e,o,n){let t=new je().copy(n.matrixWorld).invert(),a=[];e.traverse(d=>{let m=d.material?.name,A=d.isMesh&&d.geometry.attributes.position;A&&(m===o.materials.roofPaint1||m===o.materials.roofPaint2)&&(A.array||A.data?.array)&&(d.updateWorldMatrix(!0,!1),a.push([A,t.clone().multiply(d.matrixWorld)]))});let{pos:r,index:i}=Px(a);if(!i.length)return null;let c=new et;c.setAttribute("position",new Ke(r,3)),c.setAttribute("normal",new Ke(r.map((d,m)=>m%3===1?1:0),3)),c.setIndex(i);let h=new ke(c,new Rt({color:3809557,side:nt}));return h.name="The boards under the tiles",h.userData.houseWarp=h.userData.keepPainted=!0,n.add(h),h}var Gx=({planes:e},{min:o,max:n})=>!!e&&e.every(({normal:{x:t,y:a,z:r},constant:i})=>t*(t>0?o.x:n.x)+a*(a>0?o.y:n.y)+r*(r>0?o.z:n.z)+i>=1e-6),Mf=128,d2=2400,f2=2;function Ox(e,o=d2){let n=e.geometry,t=n?.attributes.position,a=e.material;return!!(e.isMesh&&!e.isSkinnedMesh&&!e.isInstancedMesh&&!e.isBatchedMesh&&!n.isInstancedBufferGeometry&&e.frustumCulled&&!Array.isArray(a)&&!n.groups.length&&!n.morphAttributes.position&&!n.userData.dynamic&&!e.userData.dynamic&&t&&!t.isGLBufferAttribute&&(t.isInterleavedBufferAttribute?t.data.array:t.array)&&(!n.index||n.index.array)&&(n.index?n.index.count:t.count)>=o*3)}var Wx=new je;function A2(e,o,n,t=e.geometry.attributes.position,a=null){let r=(a?Wx.multiplyMatrices(a,e.matrixWorld):e.matrixWorld).elements,i=o?o.length:t.count,c=t.isInterleavedBufferAttribute?t.data.array:t.array,h=t.isInterleavedBufferAttribute?t.data.stride:t.itemSize,d=t.offset||0,m=t.normalized?c instanceof Int16Array?1/32767:c instanceof Uint16Array?1/65535:c instanceof Int8Array?1/127:1/255:1,A=[];for(let s=0;s<i;s+=Mf*3){let f=new lt,{min:l,max:p}=f;for(let g=s,B=Math.min(i,s+Mf*3);g<B;g++){let w=(o?o[g]:g)*h+d,x=c[w]*m,E=c[w+1]*m,y=c[w+2]*m,v=r[0]*x+r[4]*E+r[8]*y+r[12],u=r[1]*x+r[5]*E+r[9]*y+r[13],b=r[2]*x+r[6]*E+r[10]*y+r[14];v<l.x&&(l.x=v),v>p.x&&(p.x=v),u<l.y&&(l.y=u),u>p.y&&(p.y=u),b<l.z&&(l.z=b),b>p.z&&(p.z=b)}A.push(f.expandByScalar(n))}return A}function h2(){let e=[],o=new WeakSet,n=[],t={};function a(A,s=.02,f=!1){if(o.has(A)||!Ox(A,f||A.userData.houseWarp?1:d2))return null;o.add(A),A.updateWorldMatrix(!0,!1);let l=A.geometry,p=new Map,g=A.matrixWorld.clone(),B=f?.isMatrix4?n.find(x=>x.equals(f))||n[n.push(f.clone())-1]:null;for(let x of new Set([l.index,A.userData.lod?.near,A.userData.lod?.far,...(A.userData.lod?.fine||[]).map(E=>E.index)])){if(x===void 0||x&&!x.array)continue;let E=A2(A,x?x.array:null,s,void 0,B),y=new lt;for(let v of E)y.union(v),B&&(v.room=!0,v.slack=Math.max(0,s-.02));p.set(x||t,{boxes:E,all:y,bytes:x?x.array.BYTES_PER_ELEMENT:1,count:x?x.count:l.attributes.position.count})}let w={mesh:A,g:l,at:g,levels:p,runs:[],stray:s,indoors:!!f,frame:B,house:!!A.userData.houseWarp,own:A.onBeforeRender!==Da.prototype.onBeforeRender&&!A.userData.early,most:Math.max(...[...p.values()].map(x=>x.boxes.length))};return e.push(w),w}function r(A,s=null){let f=e.find(B=>B.mesh===A),l=A.userData.lod,p=A.geometry.attributes.position;if(!f||!l||!f.at.equals(A.matrixWorld))return;let g=s?{array:s,itemSize:3,count:s.length/3}:p;if(g.isInterleavedBufferAttribute?g.data.array:g.array){for(let B of[l.near,l.far,...(l.fine||[]).map(w=>w.index)])if(B?.array&&!f.levels.has(B)){let w=A2(A,B.array,f.stray,g,f.frame),x=new lt;for(let E of w)x.union(E),f.frame&&(E.room=!0,E.slack=Math.max(0,f.stray-.02));f.levels.set(B,{boxes:w,all:x,bytes:B.array.BYTES_PER_ELEMENT,count:B.count}),w.length>f.most&&(f.most=w.length,f.runs.length=0)}}}function i(A,s,{whole:f,ranges:l,boxes:p,levels:g},B){let w=e.find(y=>y.mesh===A);if(!w||!w.frame||w.own||!w.levels.has(A.geometry.index))return!1;let x=[],E=new lt;for(let y=0;y<p.length;y+=6){let v=new lt;v.min.fromArray(p,y),v.max.fromArray(p,y+3),v.expandByScalar(w.stray),v.room=!0,v.slack=Math.max(0,w.stray-.02),x.push(v),E.union(v)}return w.levels.set(s,{boxes:x,all:E,bytes:s.array.BYTES_PER_ELEMENT,count:f,ranges:l,levels:g,errors:B}),x.length>w.most&&(w.most=x.length,w.runs.length=0),A.geometry.setIndex(s),A.geometry.setDrawRange(0,f),!0}let c={starts:new Int32Array(1),counts:new Int32Array(1),count:0,drawn:0};function h(A,s,f,l,p=null,g=0){let{mesh:B,g:w,at:x}=A,E=B.geometry===w?A.levels.get(w.index||t):null;if(!E||!B.frustumCulled||!x.equals(B.matrixWorld))return null;let{count:y}=E,v=A.runs[s]||={starts:new Int32Array(A.most),counts:new Int32Array(A.most),count:0,drawn:0},u=Math.max(0,w.drawRange.start),b=Math.min(y,u+w.drawRange.count),C=p?p.grain:0;return g&&v.sight===g&&v.level===E&&v.block===l&&v.grain===C&&v.from===u&&v.upto===b?v.said:(v.sight=g,v.level=E,v.block=l,v.grain=C,v.from=u,v.upto=b,v.said=d(A,E,v,f,l,p,u,b))}function d(A,s,f,l,p,g,B,w){let{boxes:x,bytes:E}=s;if(f.count=f.drawn=0,!l.intersectsBox(s.all))return f;let y=Gx(l,s.all);if(p?.apart?.(s.all)&&(p=null),A.own)return x.some(I=>(y||l.intersectsBox(I))&&!(p&&p.hides(I)))?null:c;if(s.ranges){let{ranges:I,levels:S,errors:R}=s,T=0,z=-1;for(let k=0;k<x.length;k++){let Q=x[k];if(!(y||l.intersectsBox(Q))||p&&p.hides(Q))continue;let D=0;if(g){let H=Math.max(Q.min.x-g.x,0,g.x-Q.max.x),U=Math.max(Q.min.y-g.y,0,g.y-Q.max.y),q=Math.max(Q.min.z-g.z,0,g.z-Q.max.z),W=Math.sqrt(H*H+U*U+q*q)*g.grain;for(;D<R.length&&R[D]<=W;)D++}let M=I[(k*S+D)*2],_=I[(k*S+D)*2+1];_&&(M===z?f.counts[T-1]+=_:(f.starts[T]=M*E,f.counts[T++]=_),z=M+_,f.drawn+=_)}return f.count=T,f}let v=Mf*3,u=0,b=-f2-2,C=0;for(let I=Math.floor(B/v),S=Math.min(x.length,Math.ceil(w/v));I<S;I++){if(!(y||l.intersectsBox(x[I]))||p&&p.hides(x[I]))continue;let R=Math.max(B,I*v),T=Math.min(w,(I+1)*v);u&&I-b<=f2+1?f.counts[u-1]+=T-C:(f.starts[u]=R*E,f.counts[u++]=T-R),b=I,C=T}f.count=u;for(let I=0;I<u;I++)f.drawn+=f.counts[I];return f}return{add:a,boxesNow:A=>e.find(f=>f.mesh===A&&!f.frame)?.levels.get(A.geometry.index||t)?.boxes||null,has:A=>e.some(s=>s.mesh===A),levelsOf:r,graded:i,pass:h,bodies:e}}var u2={"Kitchen wildflowers":.6,path_shale:.3,"The log store":.05,"The garden tools":.05,"The boat gear":.05,path_grass:1,wall_grass:1,front_border:1};function Si(e,o){if(!e.isMesh)return 0;if(e.name.startsWith("seedheads_")||e.name.startsWith("reedbed_"))return 1;if(u2[e.name])return u2[e.name];let n=e.material?.name||"";return e.userData.houseWarp?.22:n===o.materials.pier||n==="WEB_island_mat"?.15:0}var{abs:sc,atan2:ic,ceil:m2,cos:Qf,floor:Mi,max:Qi,min:Ux,PI:Rf,sin:kf,sqrt:p2}=Math,cc=(e,o)=>p2(e*e+o*o),Ko=300,Cs=.5,qx=84,Or=m2(qx/Cs),Vx=.06,Kx=.1,Tf=.06,Yx=0;function g2(e,o=.02){let{N:n,x0:t,z0:a,cw:r,ch:i,h:c}=e,h=new Float32Array(Ko*Or),d=new Float32Array(Ko),m=NaN,A=0,s=0,f=0,l=2*Rf/Ko,p=0,g=!0,B=0,w=new Float64Array(n*n).fill(-9);for(let I=0;I<n-1;I++)for(let S=0;S<n-1;S++){let R=I*n+S;w[R]=Ux(c[R],c[R+1],c[R+n],c[R+n+1])}let x=new Float64Array(Or),E=new Float64Array(Or),y=new Int32Array(Ko);function v(I){y[I]=B;let S=n-1,R=o+Vx,T=Qf(f+I*l),z=kf(f+I*l),k=-1/0,Q=g,D=0;for(let M=0,_=I*Or;M<Or;M++,_++){let H=x[M],U=Mi((m+T*H-t)/r-.5),q=Mi((s+z*H-a)/i-.5),W=U<0||q<0||U>=S||q>=S?-9:w[q*n+U];if(W<R)k=-1/0,Q=!1;else{let N=(W-Kx-A)/E[M];N>k&&(k=N),Q&&(D=E[M])}h[_]=k}d[I]=D}function u(I){if(!(I.y<o-.2))return!1;if(sc(I.x-m)+sc(I.y-A)+sc(I.z-s)<Tf)return!0;m=I.x,A=I.y,s=I.z,B=++Yx;let S=t+n*r,R=a+n*i;if(p=Mi(cc(Qi(t-m,0,m-S),Qi(a-s,0,s-R))/Cs)*Cs,g=p<4,f=-Rf,l=2*Rf/Ko,!g){let T=ic((a+R)/2-s,(t+S)/2-m),z=Qf(T),k=kf(T),Q=0;for(let D of[t-m,S-m])for(let M of[a-s,R-s])Q=Qi(Q,sc(ic(z*M-k*D,z*D+k*M)));f=T-Q,l=2*Q/(Ko-1)}for(let T=0;T<Or;T++)x[T]=p+(T+.5)*Cs,E[T]=p+(T+1)*Cs;return!0}function b(I){return I.bank>>1!==B&&(I.bank=B*2+(C(I)?1:0)),(I.bank&1)===1}function C({min:I,max:S}){let R=Qi(I.x-m,0,m-S.x),T=Qi(I.z-s,0,s-S.z),z=cc(R,T)-Tf,k=Mi((z-p)/Cs)-2;if(k<0||k>=Or)return!1;let Q=(I.x+S.x)/2-m,D=(I.z+S.z)/2-s,M=ic(D,Q),_=cc(S.x-I.x,S.z-I.z)/2,H=cc(Q,D);if(H<2*_)return!1;let U=_/p2(H*H-_*_),q=H+_,W=(S.y-A+Tf)/z,N=g?M-f:ic(kf(M-f-l*Ko/2),Qf(M-f-l*Ko/2))+l*Ko/2,O=Mi((N-U)/l)-1,X=m2((N+U)/l)+1;if(!g&&(O<0||X>=Ko))return!1;for(let ee=O;ee<=X;ee++){let ne=(ee%Ko+Ko)%Ko;if(y[ne]!==B&&v(ne),!(h[ne*Or+k]>W)||d[ne]&&q>d[ne]-1)return!1}return!0}return{from:u,hides:b}}var v2=[0,1,2,2,1,3,2,3,4,4,3,5,4,5,6,7,6,8,8,6,5,8,5,9,9,5,10,10,5,3,10,3,11,11,3,1,11,1,12,13,12,14,14,12,1,14,1,0],jx=[7,6,9,9,6,10,6,4,10,10,4,11,4,2,11,11,2,12,2,0,12,12,0,13],Jx=[7,4,9,9,4,11,4,0,11,11,0,13],lc=[v2,jx,Jx];function x2(e,o){let n=0,t=e.length*16;for(;n<t;){let a=n+t>>1;e[a>>4]>o?t=a:n=a+1}return n*3}function y2(e,o,n){let t=e.index.array,a=t.length/48;if(!a||a>65536||!Number.isInteger(a))return null;let r=new Uint32Array(a),i=new Float32Array(a);for(let s=0;s<a;s++){let f=s*48,l=t[f];for(let g=1;g<48;g++)if(t[f+g]!==l+v2[g])return null;let p=Math.min(4095,Math.max(0,o(l)*4096|0));r[s]=p<<16|s}r.sort();for(let s=0;s<a;s++)i[s]=o(t[(r[s]&65535)*48]);let c=x2(i,n),h=c/48,d=[],m=0;for(let s of lc)d.push(m),m+=h*s.length;let A=new t.constructor(m);for(let s=0;s<h;s++){let f=t[(r[s]&65535)*48];lc.forEach((l,p)=>{for(let g=0;g<l.length;g++)A[d[p]+s*l.length+g]=f+l[g]})}return e.setIndex(new e.index.constructor(A,1)),{split:c,seeds:i,at:d}}function Df(e,{split:o,seeds:n,at:t},a,r,i){let c=x2(n,a)/48,h=i?2:Math.min(2,Math.floor(r)),d=lc[h].length,m=h<2&&c*48===o?Math.floor(c*(r-h)):0;e.setDrawRange(t[h]+m*d,(c-m)*d+(m?m*lc[h+1].length:0))}function w2(e,o){let n=e.index.array,t=n.length/3,a=new Float32Array(t);for(let m=0;m<t;m++)a[m]=o(n[m*3]);let r=4096,i=new Uint32Array(r+1),c=m=>Math.min(r-1,Math.max(0,m*r|0));for(let m=0;m<t;m++)i[c(a[m])+1]++;for(let m=0;m<r;m++)i[m+1]+=i[m];let h=new(e.attributes.position.count>65535?Uint32Array:Uint16Array)(n.length),d=new Float32Array(t);for(let m=0;m<t;m++){let A=i[c(a[m])]++;h[A*3]=n[m*3],h[A*3+1]=n[m*3+1],h[A*3+2]=n[m*3+2],d[A]=a[m]}return e.setIndex(new be(h,1)),d}var E2=(e,o)=>{let n=0,t=e.length;for(;n<t;){let a=n+t>>1;e[a]>o?t=a:n=a+1}return n*3},Ss=(e,o,n)=>{let t=Math.min(Math.max((n-e)/(o-e),0),1);return t*t*(3-2*t)};function b2({keep:e=.76,mirrorKeep:o=.76,scale:n=1,mirrorScale:t=1,far:a=null}){let r={uLeafKeep:{value:e},uLeafScale:{value:n}},i=null,c=null,h=e,d=n,m=null,A=0;function s(p,g,B=!1){let w=p.geometry.index.count;if(m=B?y2(p.geometry,g,e):null,c=m?null:w2(p.geometry,g),i=p,f(h,d),m){let x=null,E=p.geometry;p.onBeforeShadow=()=>{x={...E.drawRange},Df(E,m,h,1,!0)},p.onAfterShadow=()=>{x&&E.setDrawRange(x.start,x.count),x=null}}console.info(`leaf cards: ${w/3} triangles sorted by seed; the main pass draws ${(p.geometry.drawRange.count/w*100).toFixed(0)} %`)}function f(p,g,B=!1){r.uLeafKeep.value=p,r.uLeafScale.value=g,m?Df(i.geometry,m,p,A,B):i&&i.geometry.setDrawRange(0,E2(c,p))}function l(p,g=0){if(A=a?Ss(10,17,p)+Ss(18,30,p):Ss(Math.max(10,.017*g),Math.max(18,.034*g),p)+Ss(Math.max(28,.049*g),Math.max(52,.096*g),p),a){let B=Ss(a.from,a.to,p);h=e+(a.keep-e)*B,d=Math.min(Math.sqrt(.76/h),n)}return h}return{uniforms:r,attach:s,update:l,main:()=>f(h,d),mirror:()=>f(Math.min(o,h*(o/e)),a?d:t,!0),keep:e}}function B2({near:e=1,far:o=.3,from:n=40,to:t=90}){let a=[];function r(c,h){let d=w2(c.geometry,h);c.geometry.computeBoundingSphere(),a.push({o:c,seeds:d})}function i(c){for(let{o:h,seeds:d}of a){let m=h.geometry.boundingSphere.center.clone().applyMatrix4(h.matrixWorld),A=Math.hypot(c.position.x-m.x,c.position.z-m.z)-h.geometry.boundingSphere.radius*h.getWorldScale(new te).x;h.geometry.setDrawRange(0,E2(d,e+(o-e)*Ss(n,t,A)))}}return{attach:r,update:i}}var I2=!1;function ur(e){I2||(I2=!0,oo({type:"error",message:e}));let o=document.getElementById("loading");o||(o=document.createElement("div"),o.id="loading",document.body.appendChild(o)),o.style.opacity=1,o.classList.add("failed"),o.textContent=e+" ";let n=document.createElement("button");n.textContent="Try again",n.style.font="inherit",n.style.marginLeft="8px",n.addEventListener("click",()=>location.reload()),o.appendChild(n)}function C2(){let e=document.getElementById("loading");return!!e&&e.isConnected&&e.style.opacity!=="0"}function S2(e){addEventListener("error",()=>{C2()&&ur("The island could not load.")}),addEventListener("unhandledrejection",()=>{C2()&&ur("The island could not load.")}),e.domElement.addEventListener("webglcontextlost",o=>{o.preventDefault(),ur("The graphics context was lost.")}),e.domElement.addEventListener("webglcontextrestored",()=>{location.reload()})}function M2(e,o=6e3){let n=document.createElement("div");n.textContent=e,Object.assign(n.style,{position:"fixed",left:"50%",bottom:"18px",transform:"translateX(-50%)",color:"#efe9dc",font:"12px ui-monospace, Menlo, monospace",opacity:"0.85",pointerEvents:"none",textShadow:"0 1px 3px rgba(20,20,40,.7)",transition:"opacity .6s"}),document.body.appendChild(n),setTimeout(()=>{n.style.opacity="0",setTimeout(()=>n.remove(),700)},o)}var kt={uniform:{value:new te(0,0,-1)},reach:5.4,step:.6,on:!0,sync:!1,whole:!1},Xx=4.5,$x=kt.step.toFixed(2),Zx=14,fc=8,on=36,pn=12,k2=e=>e!==0&&(e&1)===0,T2=(e,o)=>e?o?Math.max(2,e&-2):e|1:0,D2=(e,o,n)=>(e===4||e===6)&&o.length===(e-2)*3&&n.startsWith(o.join()+",");function z2(e,o,n,t,a,r){if(e.getY(o+n-1)===e.getY(o)&&e.getX(o+n-1)===e.getX(o))return 0;let i=t+Math.min(e.getY(o),e.getY(o+1))*r.y-a;if(!(i>.05&&i<.8))return 0;for(let c=o;c<o+2;c++)e.setY(c,e.getY(c)-(i+.02)/r.y);return i}function _2(e,o,n){let t=a=>Math.max(-32767,Math.min(32767,Math.round(a)));for(let a=0;a<o.length;a++){let r=3*(o[a]+n[a]-2),i=r+3,c=r-6,h=r-3,d=0,m=0;for(let s=0;s<3;s++){let f=e[r+s]+e[i+s]-e[c+s]-e[h+s],l=e[i+s]-e[r+s];d+=f*f/4,m+=l*l}let A=Math.min(.8,.9*Math.sqrt(m)/Math.max(1,Math.sqrt(d)));for(let s=0;s<3;s++){let f=(e[r+s]+e[i+s])/2,l=f+A*(f-(e[c+s]+e[h+s])/2),p=.03*(e[i+s]-e[r+s]);e[r+s]=t(l-p),e[i+s]=t(l+p)}}}var e4=.27,t4=.23,zf=.22;function L2(e,o,n,t){let a=0,r=[0,0,0,0];for(let i=n;i<t;){if(!k2(o[i*4+3])){i++;continue}let c=i*3;i+=fc;let h=0,d=0,m=!1,A=0,s=0,f=0,l=0,p=0,g=0;for(let y=0;y<4;y++){let v=c+y*6,u=e[v+3]-e[v],b=e[v+4]-e[v+1],C=e[v+5]-e[v+2],I=(e[v]+e[v+3])/2,S=(e[v+1]+e[v+4])/2,R=(e[v+2]+e[v+5])/2;r[y]=Math.sqrt(u*u+b*b+C*C),r[y]>d&&(d=r[y]),y&&(h+=Math.sqrt((I-l)**2+(S-p)**2+(R-g)**2),u*A+b*s+C*f<0&&(m=!0)),A=u,s=b,f=C,l=I,p=S,g=R}if(!h||!m&&d<=e4*h&&r[3]<=zf*1.6*d)continue;a++;let B=Math.min(1,t4*h/d),w=0,x=0,E=0;for(let y=0;y<4;y++){let v=c+y*6,u=(e[v+3]-e[v])*w+(e[v+4]-e[v+1])*x+(e[v+5]-e[v+2])*E<0?-1:1,b=u*.5*B*(y===3&&r[3]>zf*d?zf*d/r[3]:1);for(let C=0;C<3;C++){let I=(e[v+C]+e[v+C+3])/2,S=b*(e[v+C+3]-e[v+C]);e[v+C]=Math.round(I-S),e[v+C+3]=Math.round(I+S)}w=e[v+3]-e[v],x=e[v+4]-e[v+1],E=e[v+5]-e[v+2]}}return a}function o4(e,o,n,t){let a=n.length/4,r=0,i=A=>{for(let s=0;s<a;)k2(n[s*4+3])?((e[(s+6)*3+1]||e[(s+7)*3+1])&&A(s),s+=fc):s++};i(()=>r++);let c=new Int16Array(r*on),h=new Uint8Array(r*pn),d=new Float32Array(r),m=0;return i(A=>{let s=m*on,f=m*pn;for(let l=A;l<A+fc;l++)c[s++]=e[l*3],c[s++]=e[l*3+1],c[s++]=e[l*3+2],c[s++]=l-A&1?l-A===1?t[A]-32768:0:Math.round(o[l*4+3]*32767/255);for(let l=0;l<4;l++)c[s++]=n[A*4+l];for(let l=A;l<A+fc;l+=2)for(let p=0;p<3;p++)h[f++]=o[l*4+p]+o[l*4+4+p]+1>>1;d[m++]=t[A]/65535}),{count:r,shape:c,tint:h,own:d}}var F2="swA swB swC swD swE swF swG swH".split(" "),H2=`
  uniform vec3 uSward;
  #ifdef SWARD
  uniform vec3 uRootC, uRootH; attribute vec4 _root3q;
  attribute vec4 ${F2.join(", ")}, swT0, swT1, swT2;
  vec3 swPos, swTint; vec4 _height4; float _phase;
  #define position swPos
  #if SWARD < 8
  #define EASE .22
  #else
  #define EASE .66
  #endif


  void swardPoint() {
    float t = float(gl_VertexID >> 1) / float(SWARD), u = 1. - t, at = 3. * t, off = distance(cameraPosition.xz, uRootC.xz + uRootH.xz * _root3q.xz), far = sqrt(max(uSward.z, .01)) - ${$x}, away = smoothstep(EASE * far, far, off);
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
`,N2=`
  #ifdef BLADE_NEAR
  { vec2 off = _root - uSward.xy; bool here = dot(off, off) < uSward.z && mod(floor(_root3q.w * 32767. + .5), 2.) < .5 && uMirror < .5;
    #ifdef SWARD
    here = !here;
    #endif
    if (here) transformed.xyz = vec3(0., -1.0e4, 0.); }
  #endif
`;function n4(e,o,n,t){let a=s=>{let f=Math.sin(n*917.3+s*78.2)*43758.5;return f-Math.floor(f)},r=1.5*(a(1)-.5),i=Math.cos(r)*(.78+.18*a(2)),c=Math.sin(r)*(.78+.18*a(2)),h=6.2832*a(3),d=.08+.11*a(4),m=.74+.24*a(5);for(let s=o;s<o+32;s+=4){let f=e[s],l=e[s+2];e[s]=i*f+c*l,e[s+1]*=m,e[s+2]=i*l-c*f}e[o+15]=32767;let A=(s,f)=>{e[o+s]=Math.max(-32767,Math.min(32767,e[o+s]+f/t[s-32]))};A(32,d*Math.cos(h)),A(33,-.012),A(34,d*Math.sin(h))}function r4(e,o,n){let t=.8+.09*(n*13.7%1);for(let a=o;a<o+pn;a++)e[a]=Math.round(e[a]*(a%3===(o+2)%3?Math.min(1,t+.07):t))}var Ri=3,gn=12,Yo=1.2,a4=.9,s4=(e,o)=>e*e+o*o<Yo*Yo?0:1+Math.min(gn-1,Math.floor((Math.atan2(o,e)/Math.PI+1)*gn/2)),dr=[2,3],i4=e=>e<dr[0]?0:e<dr[1]?1:2,Q2=(e,o)=>e<0?0:e===0?Yo:e>dr.length?o:dr[e-1],c4=(e,o,n=Yo)=>[e,e+1].flatMap(t=>{let a=(t*2/gn-1)*Math.PI;return[n*Math.cos(Math.PI/gn),o/Math.cos(Math.PI/gn)].map(r=>[r*Math.cos(a),r*Math.sin(a)])}),l4=[[-Yo,-Yo],[-Yo,Yo],[Yo,-Yo],[Yo,Yo]],f4=[],A4=(e,o,n)=>{let t=f4[e]||=[],a=t.find(i=>i.reach===o&&i.from===n);if(a)return a.at;let r=c4(e,o,n);return t.push({reach:o,from:n,at:r}),r};function u4(e,o,n,t,a,r,i,c=Yo){let h=o<0?l4:A4(o,a,c);for(let d=0;d<e.length;d++){let{normal:m,constant:A}=e[d],s=Math.max(m.y*r,m.y*i)+A+a4,f=!1;for(let l=0;l<4&&!f;l++)f=m.x*(n+h[l][0])+m.z*(t+h[l][1])+s>0;if(!f)return!1}return!0}var R2=(e,o,n,t,a)=>{for(let r=0;r<a;r++)e[o+r]=n[t+r]};function P2(e,o,{pairs:n=10,reach:t=kt.reach,thick:a=!1,points:r=!1,sync:i=!1}={}){kt.reach=t,kt.sync=i;let c=e.getContext(),h=new je,d=new lo,m=new Map,A=new Te(1e6,1e6),s=null,f=null,l=0,p=[],g=[],B=[],w,x,E=!0,y=0,v=0,u=[];function b(z){let k=[],Q=new be(new Float32Array(n*6),3);l=z;for(let M=2;M<n*2;M+=2)k.push(M-2,M-1,M,M-1,M+1,M);w=new Zc(new Int16Array(z*on),on),x=new Zc(new Uint8Array(z*pn),pn);for(let M of[w,x])M.setUsage(ka);let D=new fA(k,1);return Array.from({length:gn+1},()=>Array.from({length:dr.length+1},()=>{let M=new s0;return M.setIndex(D),M.setAttribute("position",Q),M.boundingSphere=new Zt,C(M,0,0),M}))}function C(z,k,Q){let D=k*on,M=k*pn;z.instanceCount=Q,z.userData.from=k,z.userData.filled=v,F2.forEach((_,H)=>z.setAttribute(_,new Vn(w,4,D+H*4,!0))),z.setAttribute("_root3q",new Vn(w,4,D+32,!0));for(let _=0;_<3;_++)z.setAttribute("swT"+_,new Vn(x,4,M+_*4,!0))}function I(z){return f||(f=z.clone(),f.onBeforeCompile=z.onBeforeCompile,Object.hasOwn(z,"customProgramCacheKey")&&(f.customProgramCacheKey=z.customProgramCacheKey),f.defines={...z.defines,SWARD:n-1,...r?{SHADE_AT_POINTS:1}:{}},f.name=(z.name||"blade")+" sward",f)}function S(z){let k=z.mesh.geometry,Q=k.attributes,D=Q.position.count,M=[Q.position,Q.color,Q._root3q,Q._phase].map(N=>e.isolaAttributes.get(N)?.buffer);if(M.some(N=>!N))return null;let _=[D*6,D*4,D*8,D*2],H=_.reduce((N,O)=>N+O),U=c.createBuffer(),q=0;c.bindBuffer(c.COPY_WRITE_BUFFER,U),c.bufferData(c.COPY_WRITE_BUFFER,H,c.STREAM_READ),M.forEach((N,O)=>{c.bindBuffer(c.COPY_READ_BUFFER,N),c.copyBufferSubData(c.COPY_READ_BUFFER,c.COPY_WRITE_BUFFER,0,q,_[O]),q+=_[O]}),c.bindBuffer(c.COPY_READ_BUFFER,null),c.bindBuffer(c.COPY_WRITE_BUFFER,null);let W=kt.sync?null:c.fenceSync(c.SYNC_GPU_COMMANDS_COMPLETE,0);return c.flush(),{buffer:U,wait:W,n:D,total:H,seen:y,blades:null}}function R(z){if(z.blades)return!0;if(z.wait){let D=c.clientWaitSync(z.wait,0,0);if(D!==c.ALREADY_SIGNALED&&D!==c.CONDITION_SATISFIED)return!1;c.deleteSync(z.wait)}let k=new ArrayBuffer(z.total),Q=z.n;return c.bindBuffer(c.COPY_READ_BUFFER,z.buffer),c.getBufferSubData(c.COPY_READ_BUFFER,0,new Uint8Array(k)),c.bindBuffer(c.COPY_READ_BUFFER,null),c.deleteBuffer(z.buffer),z.buffer=z.wait=null,z.blades=o4(new Int16Array(k,0,Q*3),new Uint8Array(k,Q*6,Q*4),new Int16Array(k,Q*10,Q*4),new Uint16Array(k,Q*18,Q)),E=!0,!0}function T(z,k,Q){let D=o.c.value,M=o.h.value,_=[M.x/32767,M.y/32767,M.z/32767],H=kt.reach*kt.reach,U=Math.ceil(kt.reach*3),q=Array.from({length:(gn+1)*U},()=>[]),W=0,N=0;if(Q.forEach(({blades:X},ee)=>{for(let ne=0;ne<X.count;ne++){let oe=ne*on+32,L=D.x+_[0]*X.shape[oe]-z,F=D.z+_[2]*X.shape[oe+2]-k,J=L*L+F*F;if(J>=H)continue;let j=Math.sqrt(J);X.own[ne]<=Math.max(A0(Math.max(0,j-1)),A0(j),A0(j+1))+1e-4&&(q[s4(L,F)*U+Math.floor(j*3)].push(ee*65536+ne),W+=a?2:1)}}),W>l){for(let X of u.flat())X.dispose();u=b(Math.ceil(W*1.35)),s.children.forEach((X,ee)=>{X.geometry=u[ee][0]})}let O=dr.length+1;v++,B=Array((gn+1)*O+1).fill(0),p=Array((gn+1)*O).fill(1e9),g=Array((gn+1)*O).fill(-1e9);for(let X=0;X<q.length;X++){let ee=X%U,ne=Math.floor(X/U)*O+i4((ee+.5)/3);(ee===0||ee===dr[0]*3||ee===dr[1]*3)&&(B[ne]=N);for(let oe of q[X]){let L=Q[oe>>>16].blades,F=oe&65535,J=D.y+_[1]*L.shape[F*on+33];J<p[ne]&&(p[ne]=J),J>g[ne]&&(g[ne]=J);for(let j=0;j<=+a;j++)R2(w.array,N*on,L.shape,F*on,on),R2(x.array,N*pn,L.tint,F*pn,pn),j&&(n4(w.array,N*on,L.own[F],_),r4(x.array,N*pn,L.own[F])),N++}}for(let[X,ee]of[[w,on],[x,pn]])X.clearUpdateRanges(),X.addUpdateRange(0,W*ee),X.needsUpdate=!0;B[(gn+1)*O]=W,A.set(z,k),E=!1}return{get mesh(){return s},held:m,state:kt,material:I,update(z){let k=kt.uniform.value,Q=fn[0];if(!Q?.near||!Q.mesh.parent)return;if(!s){s=new Yt,s.name="near_sward",s.matrixAutoUpdate=!1,s.matrix.copy(Q.mesh.matrix),Q.mesh.parent.add(s),u=b(1024);for(let[ee]of u){let ne=new ke(ee,I(Q.near));ne.name="near_sward",ne.renderOrder=-1,ne.castShadow=ne.frustumCulled=ne.matrixAutoUpdate=!1,ne.raycast=()=>{},ne.layers.set(Ri),s.add(ne)}s.updateMatrixWorld(!0)}f.clippingPlanes!==Q.near.clippingPlanes&&(f.clippingPlanes=Q.near.clippingPlanes,f.clipIntersection=Q.near.clipIntersection,f.needsUpdate=!0),y++;let{x:D,y:M,z:_}=z.position,H=kt.reach+kt.step,U=[],q=kt.on,W=!1,N=!1;if(kt.on)for(let ee of fn){let{min:ne,max:oe}=ee.c,L=Math.max(ne[0]-D,0,D-oe[0]),F=Math.max(ne[1]-M,0,M-oe[1]),J=Math.max(ne[2]-_,0,_-oe[2]),j=L*L+F*F+J*J;if(j>H*H){if(!kt.sync&&j<(H+Xx)**2){let G=m.get(ee);!G&&!N&&(G=S(ee))&&(N=!0,m.set(ee,G)),G&&(G.seen=y,R(G))}continue}W=!0;let K=m.get(ee);if(!K){if(K=S(ee),!K){q=!1;continue}m.set(ee,K)}K.seen=y,R(K)?U.push(K):q=!1}let O=Math.hypot(D-A.x,_-A.y);if(q&&W&&(E||O>kt.step)){T(D,_,U);for(let[ee,ne]of m)m.size>Zx&&ne.seen!==y&&ne.blades&&m.delete(ee)}let X=kt.on&&W&&Math.hypot(D-A.x,_-A.y)<1.2&&B.at(-1)>0;if(k.set(A.x,A.y,X?kt.reach*kt.reach:-1),s.visible=X,X){z.layers.enable(Ri),z.updateMatrixWorld(),d.setFromProjectionMatrix(h.multiplyMatrices(z.projectionMatrix,z.matrixWorldInverse));let ee=dr.length+1;s.children.forEach((ne,oe)=>{let L=-1,F=0;for(let G=0,P=oe*ee;G<ee;G++,P++)B[P+1]>B[P]&&(kt.whole||u4(d.planes,oe-1,A.x,A.y,Q2(G+1,kt.reach),p[P]-.05,g[P],Q2(G,kt.reach)))&&(L<0&&(L=G),F=G);if(ne.visible=L>=0,!ne.visible)return;let J=u[oe][L],j=B[oe*ee+L],K=B[oe*ee+F+1]-j;(J.userData.from!==j||J.userData.filled!==v)&&C(J,j,K),J.instanceCount=K,ne.geometry=J})}}}}var Ac=8;function G2({groundY:e,every:o=.2,radius:n=.7,fade:t=1.5}){let a=Array.from({length:Ac},()=>new xt(0,0,-1e4,0)),r={uPart:{value:a},uPartNow:{value:0},uPartOn:{value:1},uPartBox:{value:new xt(1,1,-1,-1)}},i=-1e9,c=NaN,h=NaN,d=()=>{for(let A of a)A.set(0,0,-1e4,0);i=-1e9};function m(A,s){if(r.uPartNow.value=s,Math.hypot(A.x-c,A.z-h)>2.5&&d(),c=A.x,h=A.z,A.y-e(A.x,A.z)>2.6)a[0].w=0;else{if(s-i>o&&a[0].w>0&&Math.hypot(A.x-a[1].x,A.z-a[1].y)>.05){for(let l=Ac-1;l>1;l--)a[l].copy(a[l-1]);a[1].set(A.x,A.z,s,1),i=s}a[0].set(A.x,A.z,s,1)}let f=r.uPartBox.value;f.set(1e9,1e9,-1e9,-1e9);for(let l of a)l.w>0&&s-l.z<t&&(f.x=Math.min(f.x,l.x-n),f.y=Math.min(f.y,l.y-n),f.z=Math.max(f.z,l.x+n),f.w=Math.max(f.w,l.y+n))}return{uniforms:r,update:m,clear:d,on:r.uPartOn}}var uc=(e=.7,o=1.5)=>`
uniform vec4 uPart[${Ac}]; uniform float uPartNow, uPartOn; uniform vec4 uPartBox;
vec2 partPush(vec2 xz) {
  if (uPartOn < .5 || any(lessThan(xz, uPartBox.xy)) || any(greaterThan(xz, uPartBox.zw))) return vec2(0.);
  vec2 push = vec2(0.); float best = 0.;
  for (int i = 0; i < ${Ac-1}; i++) {
    vec4 a = uPart[i], b = uPart[i + 1];
    if (a.w < .5) continue;
    if (b.w < .5) b = a;
    vec2 ab = b.xy - a.xy; float t = clamp(dot(xz - a.xy, ab) / max(dot(ab, ab), 1e-6), 0., 1.);
    vec2 d = xz - (a.xy + ab * t); float r = length(d);
    float w = (1. - smoothstep(.12, ${e.toFixed(2)}, r)) * (1. - smoothstep(0., ${o.toFixed(2)}, uPartNow - mix(a.z, b.z, t)));
    if (w > best) { best = w; push = (r > 1e-4 ? d / r : vec2(0.)) * w; }
  }
  return push;
}
`;var Wt=1,_f={desk:2.2,phone:4},d4=(e,o="desk")=>Math.pow(_f[o]/Math.max(e,_f[o]),1.45),h4={desk:[[2.4,6],[3.8,6],[6,5],[9,4],[13,4],[18,3],[26,3]],phone:[[3,4],[4.4,3],[5.8,3],[7.6,3],[10.5,2],[16,2]]},O2={desk:1800,phone:580},m4=e=>h4[e].map(([o,n],t,a)=>{let r=t?a[t-1][0]:0;return{to:o,pairs:n,from:r,blades:Math.ceil(O2[e]*d4(r,e))}});function W2(e,o,n,t=320){let a=new Uint16Array(t*t*2),r=Ps.toHalfFloat;for(let c=0,h=0;c<t;c++)for(let d=0;d<t;d++){let m=e.x+(d+.5)/t*e.z,A=e.y+(c+.5)/t*e.w,s=o(m,A);a[h++]=r(s),a[h++]=r(s>-.06?Math.max(-.5,Math.min(1,n(m,A))):-.5)}let i=new jo(a,t,t,Mn,Fo);return i.magFilter=i.minFilter=Ao,i.generateMipmaps=!1,i.needsUpdate=!0,i.name="turf-map",i}var p4=`
uniform float uMost, uReach, uPx, uFull;
uniform sampler2D uGrassTex; uniform vec2 uGrassMin, uGrassSize; uniform float uGrassLean, uGrassFlut, uWt, uWindMean; uniform vec3 uGustDir, uTurfSun;
uniform mat4 uShMatrix; attribute vec4 aSquare; varying vec3 vC; varying float vAcross;
uvec3 stir(uvec3 v){ v=v*1664525u+1013904223u; v.x+=v.y*v.z; v.y+=v.z*v.x; v.z+=v.x*v.y; v^=v>>16u; v.x+=v.y*v.z; v.y+=v.z*v.x; v.z+=v.x*v.y; return v; }
vec3 lots(ivec3 p){ return vec3(stir(uvec3(p+ivec3(40000))))*(1./4294967295.); }

void bladeAt(float t,vec2 way,float bend,vec2 blown,float pairs,out vec3 lies,out vec3 look){
  vec2 lie=way*bend*t*t+blown*t*sqrt(t); lies=vec3(lie,max(t*(1.-.18*bend*t)*sqrt(max(1.-.55*dot(lie,lie),.05)),.04*t));
  look=vec3(pairs<2.5?1.08*(1.-t):(1.-pow(t,2.2))*mix(.62,1.,smoothstep(0.,.30,t)),smoothstep(.0,.62,t),t*t);
}
void main(){
  float t=position.x, side=position.y; int n=gl_InstanceID%int(aSquare.w); float rank=(float(n)+.5)/uMost;
  gl_Position=vec4(2.,2.,2.,1.); vC=vec3(0.); vAcross=side;

  vec2 root=aSquare.xy+${Wt.toFixed(1)}*fract(aSquare.z+(float(n)+1.)*vec2(.7548776662,.5698402910));
  vec3 h=lots(ivec3(n,ivec2(aSquare.xy)));
  ivec2 cell=ivec2(floor(root/.21)); vec3 tuft=lots(ivec3(cell,7)); vec2 from=root-(vec2(cell)+.25+.5*tuft.xy)*.21;
  root-=from*(.50-.25*h.x);
  vec2 off=root-cameraPosition.xz; vec4 soil=texture2D(uTurf,(root-uGroundBox.xy)/uGroundBox.zw);
  float d=length(vec3(off,cameraPosition.y-soil.r)), share=pow(uFull/max(d,uFull),1.45);
  #ifdef EASED
  float grow=clamp((share-rank)/(.90*share),0.,1.)*(1.-smoothstep(.40,1.,d/uReach));
  #else
  float grow=clamp((share-rank)/(.30*share),0.,1.)*(1.-smoothstep(.62,1.,d/uReach));
  #endif
  if(grow<=0.||soil.g<=.01)return;
  float sink, slim, held=groundBladeScale(root,d,sink,slim);

  vec2 trod=footTraffic(root); float worn=dot(trod,vec2(.69,.31)), tough=.55*tuft.y+.45*h.x;
  if(worn>.002){ if(worn>.215+.24*tough*tough*tough+.09*tough)return; held=mix(1.,.46,smoothstep(.02,.36,worn))*(.72+.56*tuft.y); sink=-.05*smoothstep(.23,.69,worn); }
  float rim=turfRim(root,soil.r,tuft.y); if(rim<.05)return;
  float swell=.5+.5*sin(.74*root.x+.48*root.y)*sin(.58*root.y-.32*root.x);
  float L=(.130+.17*h.y*h.y+.060*h.x)*(.62+.72*tuft.z)*(.80+.40*swell)*held*smoothstep(.0,.28,soil.g)*mix(.66,1.,smoothstep(.05,.36,soil.r))*mix(.55,1.,rim);

  #ifndef EASED
  L*=grow;
  #endif
  if(L<mix(.045,.012,smoothstep(.06,.14,soil.r)))return;
  #ifdef EASED
  float seen=smoothstep(0.,1.,grow); L*=min(1.,3.*grow)*(.55+.45*grow);
  #endif

  float a=6.2831853*h.z; vec2 own=vec2(cos(a),sin(a)), out_=from/max(length(from),.001), way=normalize(own+1.1*out_*smoothstep(.0,.07,length(from))+.001);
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
  float broad=max(0.0052*(.70+.60*h.z)*min(inversesqrt(share),3.2),.58*uPx*d);
  #ifdef EASED
  broad*=1.08*look.x;
  #else
  broad*=(1.-pow(t,2.2))*mix(.62,1.,smoothstep(0.,.30,t));
  #endif

  float bare=smoothstep(.13,.32,worn)*(1.-smoothstep(.02,.36,t)); broad*=1.-.62*bare;
  at.xz+=normalize(mix(flat_,cross_,.45))*side*broad;
  gl_Position=projectionMatrix*viewMatrix*vec4(at,1.);

  vec3 c=mix(vec3(.205,.375,.100),vec3(.330,.455,.125),.55*h.y+.45*tuft.y); c=mix(c,vec3(.52,.47,.20),step(.955,h.x)*.7);
  c=groundPaint(sceneMeadowPigment(c,root),root);
  float deep=smoothstep(.0,.62,t), lit_=t*t, thick=smoothstep(.10,.45,held)*(1.-.75*smoothstep(.35,.95,d/uReach)), most=mix(.45,1.,thick);
  #ifdef EASED
  deep=look.y; lit_=look.z*seen; most*=seen;
  #endif
  c*=mix(vec3(1.),mix(vec3(.20,.30,.33),vec3(1.60,1.50,1.10),deep),most); c+=vec3(.060,.074,.022)*lit_*(.5+.5*h.y); c=mix(c,vec3(.56,.375,.165),.80*bare);
  vec3 sun=normalize(uTurfSun); float through=max(0.,dot(normalize(at-cameraPosition),sun));
  c*=1.+vec3(.24,.36,.10)*through*through*through*t;
  c*=1.+.16*t*dot(way,normalize(sun.xz)); c*=1.+gust*vec3(.62,.52,.30)*(.2+.8*t);
  vec4 s=uShMatrix*vec4(at,1.); float lit=pointShade(s.xyz/s.w);
  vC=sceneTurfSoft(c*sceneTurfLight(lit)*sceneTurfTint(lit),0.);
}
`,g4=`
varying vec3 vC; varying float vAcross;
void main(){
  gl_FragColor=vec4(vC*(1.+.085*vAcross),1.);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}
`,v4=[],dc=[],x4=(e,o)=>e.d-o.d;function y4(e,o,n,t,a){for(let r=0;r<e.length;r++){let{normal:i,constant:c}=e[r];if(!(i.x*(o+(i.x>0?Wt+.2:-.2))+i.y*(i.y>0?a+.35:t)+i.z*(n+(i.z>0?Wt+.2:-.2))+c>0))return!1}return!0}function w4(e,o,n,t,a,r){let i=n.at(-1).to,c=Math.floor((e.x-i)/Wt),h=Math.floor((e.x+i)/Wt),d=Math.floor((e.z-i)/Wt),m=Math.floor((e.z+i)/Wt),A=0;for(let s=c;s<=h;s++)for(let f=d;f<=m;f++){let l=s*Wt,p=f*Wt,g=Math.max(l-e.x,0,e.x-l-Wt),B=Math.max(p-e.z,0,e.z-p-Wt);if(g*g+B*B>i*i*1.0001)continue;let w=t(l,p),x=a(l,p);if(x<w)continue;let E=Math.max(w-e.y,0,e.y-x),y=Math.sqrt(g*g+E*E+B*B);if(y>=i||o&&!y4(o,l,p,w,x))continue;let v=v4[A]||={x:.5,z:.5,d:.5,level:0},u=0;for(;u<n.length&&!(y<n[u].to);)u++;v.x=l,v.z=p,v.d=y,v.level=u,dc[A++]=v}dc.length=A,dc.sort(x4);for(let s=0;s<A;s++)r(dc[s]);return A}function U2(e,o,n,t){o.uTurf.value=n;let a=m4(e),r=new Yt,i=new je,c=new lo,h=new Te;r.name="fine_turf";let d=new zt({side:nt,defines:{SHADE_AT_POINTS:1,...e==="phone"?{EASED:1}:{}},vertexShader:Lr+ar+C0+uc()+Ai+Fh+p4,fragmentShader:g4,uniforms:{...o,uMost:{value:O2[e]},uReach:{value:a.at(-1).to},uFull:{value:_f[e]},uPx:{value:.001}}});d.name="fine turf";let m=n.image.width,A=Ps.fromHalfFloat,s=new Map,f=(v,u)=>Math.round(v/Wt)*4096+Math.round(u/Wt);{let v=n.image.data;for(let u=0;u<m;u++)for(let b=0;b<m;b++){let C=(u*m+b)*2,I=A(v[C]);if(A(v[C+1])<=0||I<.05)continue;let S=t.x+(b+.5)/m*t.z,R=t.y+(u+.5)/m*t.w,T=f(Math.floor(S/Wt)*Wt,Math.floor(R/Wt)*Wt),z=s.get(T);z?(z[0]=Math.min(z[0],I),z[1]=Math.max(z[1],I)):s.set(T,[I,I])}}let l=(v,u)=>s.get(f(v,u))?.[0]??1,p=(v,u)=>s.get(f(v,u))?.[1]??0,g=a.map((v,u)=>{let b=new s0,C=a[u+1],I=e==="phone"?v.to+100*v.pairs+(C&&C.pairs<v.pairs?1e3*C.pairs:0):0,S=[],R=[],T=Math.ceil(Math.PI*((v.to/Wt+1.5)**2-Math.max(0,v.from/Wt-1)**2));for(let Q=0;Q<v.pairs;Q++){let D=Q/(v.pairs-1);S.push(D,-1,I,D,1,I),Q&&(R.push(Q*2-2,Q*2-1,Q*2),Q<v.pairs-1&&R.push(Q*2-1,Q*2+1,Q*2))}b.setAttribute("position",new Ke(S,3)),b.setIndex(R);let z=new pA(new Float32Array(T*4),4,!1,v.blades);z.setUsage(ka),b.setAttribute("aSquare",z),b.instanceCount=0;let k=new ke(b,d);return k.name="fine_turf",k.frustumCulled=k.castShadow=k.matrixAutoUpdate=!1,k.raycast=()=>{},k.renderOrder=-1,k.layers.set(Ri),r.add(k),{m:k,g:b,squares:z,most:T,count:0,blades:v.blades}}),B=()=>{for(let v of g)v.m.visible=v.count>0,v.g.instanceCount=v.count*v.blades,v.count&&(v.squares.clearUpdateRanges(),v.squares.addUpdateRange(0,v.count*4),v.squares.needsUpdate=!0)},w=({x:v,z:u,level:b})=>{let C=g[b];if(C.count>=C.most)return;let I=Math.sin(v*12.9898+u*78.233)*43758.5453,S=C.squares.array,R=C.count++*4;S[R]=v,S[R+1]=u,S[R+2]=I-Math.floor(I),S[R+3]=C.blades},x=new Map,E=(v,u)=>{let b=f(v,u),C=x.get(b);return C||x.set(b,C=new lt(new te(v-.15,l(v,u)-.05,u-.15),new te(v+Wt+.15,p(v,u)+.5,u+Wt+.15))),C},y={group:r,levels:a,material:d,on:!0,squares:0,update(v,u){if(r.visible=y.on&&v.position.y<24,!!r.visible){v.layers.enable(Ri),v.updateMatrixWorld(),c.setFromProjectionMatrix(i.multiplyMatrices(v.projectionMatrix,v.matrixWorldInverse)),u.getDrawingBufferSize(h),d.uniforms.uPx.value=2/(v.projectionMatrix.elements[5]*h.y);for(let b of g)b.count=0;y.squares=w4(v.position,c.planes,a,l,p,w),B()}},cut(v){if(!(!v||!r.visible)){y.squares=0;for(let u of g){let b=u.squares.array,C=0;for(let I=0;I<u.count;I++){let S=I*4;v.hides(E(b[S],b[S+1]))||(C!==I&&b.copyWithin(C*4,S,S+4),C++)}u.count=C,y.squares+=C}B()}}};return y}var E4=2.823529411764706,b4=2,B4=130,Lf=e=>(e=Math.imul(e^e>>>15,739982445),e=Math.imul(e^e>>>12,695872825),((e^e>>>15)>>>0)/4294967296);function q2(e,o,n=0,t=65536){let{nb:a,cnt:r,pat:i,root:c,phase:h,pos:d,hf:m,col:A}=e,s=new Uint32Array(a+1),f=new Map,l=new Map;for(let y=0;y<a;y++)s[y+1]=s[y]+r[y];let p=y=>i[y]*16+r[y],g=(y,v)=>(y+512)*1024+v+512,B=y=>[c[y*3]*1,c[y*3+2]*.68];for(let y=0;y<a;y++)if(h[y]<o){let[v,u]=B(y),b=g(Math.floor(v/256),Math.floor(u/256)),C=f.get(b);C||f.set(b,C=[]),C.push(y),C=l.get(p(y)),C||l.set(p(y),C=[]),C.push(y)}let w=new Float32Array(a);for(let y=0;y<a;y++)if(h[y]<o){let v=255;for(let u=s[y];u<s[y+1];u++)v=Math.min(v,m[u*4]);w[y]=v*E4}let x=(y,v,u)=>{let b=c[y*3+1]*.033,C=Math.floor(v/256),I=Math.floor(u/256),S=0,R=0;for(let T=C-1;T<=C+1;T++)for(let z=I-1;z<=I+1;z++)for(let k of f.get(g(T,z))||[]){if(w[k]>600)continue;let Q=c[k*3]*1-v,D=c[k*3+2]*.68-u,M=1/(Q*Q+D*D+900);S+=M*(c[k*3+1]*.033-w[k]),R+=M}return R?b-S/R:0},E=0;for(let y=0;y<a;y++){if(h[y]<o||h[y]>=t)continue;let[v,u]=B(y),b=Lf(n+y),C=Lf(n+y+1540483477),I=b*6.283185307179586,S=380+380*C,R=v+S*Math.cos(I),T=u+S*Math.sin(I),z=p(y),k=-1,Q=1/0,D=Math.floor(R/256),M=Math.floor(T/256),_=x(y,v,u);if(_>B4)continue;for(let X=0;X<=3&&(X-1)*256<Q;X++)for(let ee=D-X;ee<=D+X;ee++)for(let ne=M-X;ne<=M+X;ne++)if(Math.max(Math.abs(ee-D),Math.abs(ne-M))===X)for(let oe of f.get(g(ee,ne))||[]){if(p(oe)!==z)continue;let L=Math.hypot(c[oe*3]*1-R,c[oe*3+2]*.68-T)+b4*Math.abs(w[oe]-_);L<Q&&(Q=L,k=oe)}if(k<0){let X=l.get(z);if(!X)continue;k=X[Math.floor(C*X.length)]}let H=(Lf(n+y+461845907)-.5)*.9,U=Math.cos(H),q=Math.sin(H),W=s[y]*4,N=s[k]*4,O=r[y]*4;for(let X=0;X<O;X+=4){let ee=d[N+X],ne=d[N+X+2];d[W+X]=Math.round(U*ee+q*ne),d[W+X+1]=d[N+X+1],d[W+X+2]=Math.round(U*ne-q*ee),m[W+X]=m[N+X],A[W+X]=A[N+X],A[W+X+1]=A[N+X+1],A[W+X+2]=A[N+X+2]}E++}return E}var Pf="ISOLA_meadow_codec",I4=843271497,Hf=11,hc=1<<Hf,V2=1<<23,mc=64,Nf=mc+88,C4=0,S4=1,M4=11,Q4=12,R4=13,k4=14,T4=24,J2=32,X2=J2+128,$2=X2+64,Z2=$2+48,K2=Z2+8;var Y2=e=>e>>>1^-(e&1),D4=255/720,ep=8192,Gf=32768,z4=e=>{let o=Math.imul(e^e>>>16^1013904242,73244475);return o=Math.imul(o^o>>>15,739982445),o^=o>>>14,(o>>>8)%65535};function pc(e,o,n){e[o]=n-.5,e[o+1]=n+.5}function vc(e,o,n,t){return Math.round((n-(e[o]+e[o+1])*.5)*t)}function gc(e,o,n,t,a){let r=vc(e,o,n,a),i=n-.5-r*t,c=n+.5-r*t,h=i>e[o]?i:e[o],d=c<e[o+1]?c:e[o+1];return h<d?(e[o]=h,e[o+1]=d,!0):(e[o]=i,e[o+1]=c,!1)}var _4=(e,o)=>e>>o&1&&e>>o+1===0;function Ff(e,o,n,t,a,r,i){let c=new Float64Array(2),h=!1;for(let d=0;d<n;d++){if(_4(i,d))continue;if(!h){pc(c,0,e[(o+d)*4+t]),h=!0;continue}let m=e[(o+d)*4+t],A=vc(c,0,m,r),s=Math.round(A*a+c[0]),f=Math.round(A*a+c[1]);if(m!==s&&(m!==f||f===s)||!gc(c,0,m,a,r))return 0}return 1}function L4(e,o,n){let t=255;for(let r=0;r<n;r++)e[(o+r)*4]<t&&(t=e[(o+r)*4]);let a=0;for(let r=0;r<n;r++)e[(o+r)*4]===t&&(a|=1<<r);return a}function F4(e,o,n,t){let{nb:a,cnt:r,pat:i,root:c}=n,h=0,d=0,m=0;for(let s=0;s<a;s++){let f=r[s]=e.res(C4,8,r[s]);i[s]=e.res(S4+(f<9?f:9),0,i[s]),h=c[s*3]=e.res(M4,h,c[s*3]),d=c[s*3+1]=e.res(Q4,d,c[s*3+1]),m=c[s*3+2]=e.res(R4,m,c[s*3+2])}let A=new Uint32Array(a+1);for(let s=0;s<a;s++)A[s+1]=A[s]+r[s];j2(e,n,t,A,!0),o&&j2(o,n,t,A,!1)}function j2(e,o,n,t,a){let{nb:r,cnt:i,pat:c,phase:h,pos:d,hf:m,col:A}=o,s=e.enc,f=n.w,l=n.cw,p=n.cs,g=[n.step[0],n.step[2],n.step[1]],B=g.map(I=>1/I),w=new Float64Array(24),x=new Float64Array(32),E=new Float64Array(6),y=new Float64Array(3),v=[];for(let I of Object.keys(f)){let S=new Float64Array(256);f[I].forEach((R,T)=>{R&&R.forEach((z,k)=>z.forEach((Q,D)=>{S[(T*4+k)*8+D]=Q}))}),v[I]=S}let u=128,b=128,C=128;for(let I=0;I<r;I++){if(h[I]<ep!==a)continue;let S=t[I],R=i[I],T=c[I],z=T===0&&R===8?0:1,k=v[T],Q=l[T],D=e.res(k4+(R<9?R:9),3,s?L4(m,S,R):0),M=e.res(T4+z,5,s?Ff(d,S,R,0,g[0],B[0],D)|Ff(d,S,R,1,g[1],B[1],D)<<1|Ff(d,S,R,2,g[2],B[2],D)<<2:0),_=0,H=0,U=0,q=!1;for(let O=0;O<R;O++){let X=(S+O)*4,ee=D>>O&1,ne=ee&&D>>O+1===0,oe=J2+(z*8+(O<7?O:7))*8;if(ne)d[X]=e.res(oe+6,-_,d[X]),d[X+2]=e.res(oe+6,-U,d[X+2]),d[X+1]=e.res(oe+6,-H,d[X+1]);else{if(O===0)y[0]=0,y[1]=0,y[2]=0;else if(k){let j=w[0],K=w[1],G=w[2],P=O*32;for(let Y=1;Y<O;Y++){let ae=x[Y*4],ie=x[Y*4+1],re=x[Y*4+2],fe=k[P+Y-1],Ae=k[P+8+Y-1];j+=fe*ae-Ae*re,G+=fe*re+Ae*ae,K+=k[P+16+Y-1]*ie+k[P+24+Y-1]*x[Y*4+3]}y[0]=j,y[1]=K,y[2]=G}else y[0]=w[(O-1)*3],y[1]=w[(O-1)*3+1],y[2]=w[(O-1)*3+2];for(let j=0;j<3;j++){let K=X+j;if(q&&M>>j&1){let G=g[j],P=e.res(oe+3+j,vc(E,j*2,y[j],B[j]),s?vc(E,j*2,d[K],B[j]):0),Y=P*G+E[j*2],ae=P*G+E[j*2+1],ie=Math.round(Y),re=Math.round(ae);if(ie===re)d[K]=ie;else{let fe=(ie+.5-Y)/(ae-Y),Ae=fe<0?0:fe>=1?7:Math.floor(fe*8);d[K]=ie+e.res(Z2+Ae,0,d[K]-ie)}}else d[K]=e.res(oe+j,Math.round(y[j]),d[K])}}let L=d[X],F=d[X+1],J=d[X+2];if(w[O*3]=L,w[O*3+1]=F,w[O*3+2]=J,O){let j=L-w[0],K=J-w[2];x[O*4]=j,x[O*4+1]=F-w[1],x[O*4+2]=K,x[O*4+3]=Math.sqrt(j*j+K*K)}ee&&(_+=L,H+=F,U+=J),!ne&&(q?(M&1&&gc(E,0,L,g[0],B[0]),M&2&&gc(E,2,F,g[1],B[1]),M&4&&gc(E,4,J,g[2],B[2])):(pc(E,0,L),pc(E,2,F),pc(E,4,J),q=!0))}let W=-1;for(let O=0;O<R;O++){let X=(S+O)*4,ee=D>>O&1,ne=X2+(z*8+(O<7?O:7))*4,oe;if(ee&&W>=0)oe=e.res(ne,W,m[X]);else{let L=-1,F=-1;for(let j=O-1;j>=0;j--){let K=m[(S+j)*4];if(K>0&&K<255){L=j;break}F<0&&(F=j)}let J=L>=0?1:2;if(L<0&&(L=F),L>=0){let j=Math.round(m[(S+L)*4]+D4*(w[O*3+1]-w[L*3+1]));j=j<0?0:j>255?255:j,oe=e.res(ne+J,j,m[X])}else oe=e.res(ne+3,0,m[X])}m[X]=oe,ee&&W<0&&(W=oe)}let N=S*4;for(let O=0;O<R;O++){let X=(S+O)*4,ee=z*8+(O<7?O:7),ne=$2+ee*3,oe=Q&&Q[O],L,F,J;if(O===0)L=b,F=u,J=C;else if(oe){let ae=A[N],ie=A[N+1],re=A[N+2],fe=oe[0],Ae=oe[1],Be=oe[2];F=ae+fe[O-1],L=ie+Ae[O-1],J=re+Be[O-1];for(let ye=1;ye<O;ye++){let xe=N+ye*4;F+=fe[ye-1]*(A[xe]-ae),L+=Ae[ye-1]*(A[xe+1]-ie),J+=Be[ye-1]*(A[xe+2]-re)}}else F=A[X-4],L=A[X-3],J=A[X-2];let j=e.res(ne+1,Math.round(L),A[X+1]),K=j-L,G=p[ee],P=e.res(ne,Math.round(F+G[0]*K),A[X]),Y=e.res(ne+2,Math.round(J+G[1]*K),A[X+2]);A[X]=P,A[X+1]=j,A[X+2]=Y,O===0&&(u=P,b=j,C=Y)}}}function tp(e){let o=0,n=()=>{let i=0,c=0,h;do h=e[o++],i+=(h&127)*2**c,c+=7;while(h&128);return i},t=new Uint32Array(K2*Nf),a=new Uint8Array(K2*hc),r=n();for(let i=0;i<r;i++){let c=n(),h=n(),d=0,m=0;for(let A=0;A<h;A++){d+=n();let s=n();t[c*Nf+d]=s|m<<16,a.fill(d,c*hc+m,c*hc+m+s),m+=s}}return{fc:t,lut:a}}var xc=class{constructor(o,n,t){this.enc=!1,this.fc=o.fc,this.lut=o.lut,this.buf=n,this.p=4,this.x=(n[0]|n[1]<<8|n[2]<<16|n[3]<<24)>>>0,this.bits=t,this.bp=0,this.acc=0,this.nacc=0}raw(o){for(;this.nacc<o;)this.acc|=(this.bits[this.bp++]|0)<<this.nacc,this.nacc+=8;let n=this.acc&(1<<o)-1;return this.acc>>>=o,this.nacc-=o,n}res(o,n){let t=this.x,a=t&hc-1,r=this.lut[o<<Hf|a],i=this.fc[o*Nf+r];if(t=(i&65535)*(t>>>Hf)+a-(i>>>16),t<V2){let d=this.buf;do t=(t<<8|d[this.p++])>>>0;while(t<V2)}if(this.x=t,r<mc)return n+Y2(r);let c=r-mc,h=c>>2;return n+Y2(((4|c&3)<<h|this.raw(h))+mc-4)}};function op(e){let o=e instanceof Uint8Array?e:new Uint8Array(e),n=new DataView(o.buffer,o.byteOffset,o.byteLength);if(n.getUint32(0,!0)!==I4)throw new Error("meadow codec: not a packed meadow (or an older one)");let t=n.getUint32(4,!0),a=JSON.parse(new TextDecoder().decode(o.subarray(8,8+t)));return a.body=8+t,a}function H4(e,o){return{nb:e,nv:o,cnt:new Uint8Array(e),pat:new Uint8Array(e),root:new Int16Array(e*3),phase:new Uint16Array(e),pos:new Int16Array(o*4),hf:new Uint8Array(o*4),col:new Uint8Array(o*4)}}function np(e,o,n,t,a,r=!1){let i=H4(n.nb,n.nv);for(let c=0;c<n.nb;c++)i.phase[c]=z4(n.b0+c);return F4(new xc(e,t.rans,t.bits),a?new xc(e,a.rans,a.bits):null,i,o),r&&!a&&q2(i,ep,n.b0,r===!0?65536:r),N4(i)}var rp={position:[4,2,"v"],height:[4,1,"v"],color:[4,1,"v"],root:[4,2,"b"],phase:[2,2,"b"],count:[4,1,"b"],pattern:[4,1,"b"]};function N4(e){let{nb:o}=e,n=new Int16Array(o*4),t=new Uint16Array(o*2),a=new Uint8Array(o*4),r=new Uint8Array(o*4);for(let i=0;i<o;i++)n[i*4]=e.root[i*3],n[i*4+1]=e.root[i*3+1],n[i*4+2]=e.root[i*3+2],t[i*2]=e.phase[i],a[i*4]=e.cnt[i],r[i*4]=e.pat[i];return{position:e.pos.buffer,height:e.hf.buffer,color:e.col.buffer,root:n.buffer,phase:t.buffer,count:a.buffer,pattern:r.buffer}}function Of(e,o,n,t){let a=o instanceof Uint8Array?o:new Uint8Array(o),r=e.body+e.tablesLength+t.a,i={rans:a.subarray(r,r+t.aRans),bits:a.subarray(r+t.aRans,r+t.aRans+t.aBits)},c=null;if(n){let h=n instanceof Uint8Array?n:new Uint8Array(n);c={rans:h.subarray(t.b,t.b+t.bRans),bits:h.subarray(t.b+t.bRans,t.b+t.bRans+t.bBits)}}return{a:i,b:c}}function Wf(e,o){return(o instanceof Uint8Array?o:new Uint8Array(o)).subarray(e.body,e.body+e.tablesLength)}function P4(e){let o={},n=[];for(let[t,[a,r,i]]of Object.entries(rp)){let c=a*r,h=i==="b",d=new Uint8Array((h?e.nb:e.nv)*c);n.push({name:t,dst:d,stride:c,blade:h}),o[t]=d.buffer}return{views:o,put(t,a){let r=e.segments[t];for(let{name:i,dst:c,stride:h,blade:d}of n)c.set(new Uint8Array(a[i]),(d?r.b0:r.v0)*h)}}}var ap=e=>e&&{rans:e.rans.slice(),bits:e.bits.slice()};async function G4(e,o,{workerUrl:n,workers:t=4,twins:a=!1}={}){let r=op(e),i=r.segments,c=Math.min(i.length,t),h=P4(r),d=async()=>{let A=tp(Wf(r,e));for(let[s,f]of i.entries()){await new Promise(g=>setTimeout(g,0));let{a:l,b:p}=Of(r,e,o,f);h.put(s,np(A,r.params,f,l,p,a))}return{header:r,views:h.views}};if(!n||c<1||typeof Worker>"u")return d();let m=[];try{await new Promise((A,s)=>{let f=0,l=0,p=g=>{if(f>=i.length)return;let B=f++,{a:w,b:x}=Of(r,e,o,i[B]),E={i:B,seg:i[B],params:r.params,twins:a,a:ap(w),b:ap(x)};g.tables||(E.tables=Wf(r,e).slice(),g.tables=!0),g.postMessage(E,[E.a.rans.buffer,E.a.bits.buffer,...E.b?[E.b.rans.buffer,E.b.bits.buffer]:[],...E.tables?[E.tables.buffer]:[]])};for(let g=0;g<c;g++){let B=new Worker(n,{type:"module"});B.onmessage=({data:w})=>{if(w.error){s(new Error("meadow worker: "+w.error));return}try{h.put(w.i,w.views)}catch(x){s(x);return}++l===i.length?A():p(B)},B.onerror=w=>s(w.error||new Error("meadow worker: "+(w.message||"failed to start"))),m.push(B),p(B)}})}catch(A){return console.warn("meadow: decoding on the main thread ("+A.message+")"),d()}finally{for(let A of m)A.terminate()}return{header:r,views:h.views}}var yc=class{constructor(o,n){this.name=Pf,this.parser=o,this.opts=n,this.decoded=null,this.ms=0}loadBufferView(o){let n=this.parser.json.bufferViews[o].extensions?.[Pf];return n?(this.decoded||(this.decoded=this.parser.getDependency("buffer",n.buffer).then(t=>{let a=performance.now();return G4(t,this.opts.rest,this.opts).then(r=>(this.ms=performance.now()-a,r))})),this.decoded.then(t=>t.views[n.stream])):null}};async function sp(e,o,n,t){let a=new Uint32Array(e.count+1),r=new Uint16Array(e.count),i=0;for(let c=0;c<e.count;c++){c&&!(c&16383)&&await t();let h=e.getX(c);a[c+1]=a[c]+h,r[c]=Math.round(o.getX(c)*65535),(!n||r[c]<32768||r[c]===65535)&&(i+=h)}return{fileStart:a,bph:r,capacity:i}}async function ip(e,o,n,t,a=!1){let r=e.position,i=e.color,c=e._height4;if(Object.keys(e).length!==3||!r?.normalized||!i?.normalized||!c?.normalized||r.itemSize!==3||i.itemSize!==3||c.itemSize!==4||r.data?.stride!==4||i.data?.stride!==4||r.offset||i.offset||c.isInterleavedBufferAttribute||r.count!==i.count||r.count!==c.count||!(r.array instanceof Int16Array&&i.array instanceof Uint8Array&&c.array instanceof Uint8Array))return null;let h=r.array,d=i.array,m=c.array,A=o.length-1,s=o[A],f=a||s===r.count,l=f?h:new Int16Array(3*s),p=f?d:new Uint8Array(4*s);function g(B,w){let x=3*o[B],E=4*o[B];for(let y=B;y<w;y++){let v=4*o[y+1];for(let u=4*n[y];E<v;u+=4)l[x++]=h[u],l[x++]=h[u+1],l[x++]=h[u+2],p[E++]=d[u],p[E++]=d[u+1],p[E++]=d[u+2],p[E++]=m[u]}}for(let B=0;B<A;B+=8192)B&&await t(),g(B,Math.min(B+8192,A));return{position:new be(l.subarray(0,3*s),3,!0),paint(B,w,x){let E=new mA(p.subarray(4*w,4*x),4);B.setAttribute("color",new Vn(E,3,0,!0)),B.setAttribute("_height4",new Vn(E,1,3,!0))}}}var O4=class{constructor(e=4){this.pool=e,this.queue=[],this.workers=[],this.workersResolve=[],this.workerStatus=0}_initWorker(e){if(!this.workers[e]){let o=this.workerCreator();o.addEventListener("message",this._onMessage.bind(this,e)),this.workers[e]=o}}_getIdleWorker(){for(let e=0;e<this.pool;e++)if(!(this.workerStatus&1<<e))return e;return-1}_onMessage(e,o){let n=this.workersResolve[e];if(n&&n(o),this.queue.length){let{resolve:t,msg:a,transfer:r}=this.queue.shift();this.workersResolve[e]=t,this.workers[e].postMessage(a,r)}else this.workerStatus^=1<<e}setWorkerCreator(e){this.workerCreator=e}setWorkerLimit(e){this.pool=e}postMessage(e,o){return new Promise(n=>{let t=this._getIdleWorker();t!==-1?(this._initWorker(t),this.workerStatus|=1<<t,this.workersResolve[t]=n,this.workers[t].postMessage(e,o)):this.queue.push({resolve:n,msg:e,transfer:o})})}dispose(){this.workers.forEach(e=>e.terminate()),this.workersResolve.length=0,this.workers.length=0,this.queue.length=0,this.workerStatus=0}},W4=0,cp=2,U4=1,lp=2,q4=0,V4=1,K4=10,Y4=0,up=9,dp=15,hp=16,mp=22,pp=37,gp=43,vp=76,xp=83,yp=97,wp=100,Ep=103,bp=109,Bp=165,Ip=166,j4=class{constructor(){this.vkFormat=0,this.typeSize=1,this.pixelWidth=0,this.pixelHeight=0,this.pixelDepth=0,this.layerCount=0,this.faceCount=1,this.supercompressionScheme=0,this.levels=[],this.dataFormatDescriptor=[{vendorId:0,descriptorType:0,descriptorBlockSize:0,versionNumber:2,colorModel:0,colorPrimaries:1,transferFunction:2,flags:0,texelBlockDimension:[0,0,0,0],bytesPlane:[0,0,0,0,0,0,0,0],samples:[]}],this.keyValue={},this.globalData=null}},ki=class{constructor(e,o,n,t){this._dataView=new DataView(e.buffer,e.byteOffset+o,n),this._littleEndian=t,this._offset=0}_nextUint8(){let e=this._dataView.getUint8(this._offset);return this._offset+=1,e}_nextUint16(){let e=this._dataView.getUint16(this._offset,this._littleEndian);return this._offset+=2,e}_nextUint32(){let e=this._dataView.getUint32(this._offset,this._littleEndian);return this._offset+=4,e}_nextUint64(){let e=this._dataView.getUint32(this._offset,this._littleEndian)+4294967296*this._dataView.getUint32(this._offset+4,this._littleEndian);return this._offset+=8,e}_nextInt32(){let e=this._dataView.getInt32(this._offset,this._littleEndian);return this._offset+=4,e}_skip(e){return this._offset+=e,this}_scan(e,o=0){let n=this._offset,t=0;for(;this._dataView.getUint8(this._offset)!==o&&t<e;)t++,this._offset++;return t<e&&this._offset++,new Uint8Array(this._dataView.buffer,this._dataView.byteOffset+n,t)}},Qb=new Uint8Array([0]),Io=[171,75,84,88,32,50,48,187,13,10,26,10];function fp(e){return typeof TextDecoder<"u"?new TextDecoder().decode(e):Buffer.from(e).toString("utf8")}function J4(e){let o=new Uint8Array(e.buffer,e.byteOffset,Io.length);if(o[0]!==Io[0]||o[1]!==Io[1]||o[2]!==Io[2]||o[3]!==Io[3]||o[4]!==Io[4]||o[5]!==Io[5]||o[6]!==Io[6]||o[7]!==Io[7]||o[8]!==Io[8]||o[9]!==Io[9]||o[10]!==Io[10]||o[11]!==Io[11])throw new Error("Missing KTX 2.0 identifier.");let n=new j4,t=17*Uint32Array.BYTES_PER_ELEMENT,a=new ki(e,Io.length,t,!0);n.vkFormat=a._nextUint32(),n.typeSize=a._nextUint32(),n.pixelWidth=a._nextUint32(),n.pixelHeight=a._nextUint32(),n.pixelDepth=a._nextUint32(),n.layerCount=a._nextUint32(),n.faceCount=a._nextUint32();let r=a._nextUint32();n.supercompressionScheme=a._nextUint32();let i=a._nextUint32(),c=a._nextUint32(),h=a._nextUint32(),d=a._nextUint32(),m=a._nextUint64(),A=a._nextUint64(),s=new ki(e,Io.length+t,3*r*8,!0);for(let D=0;D<r;D++)n.levels.push({levelData:new Uint8Array(e.buffer,e.byteOffset+s._nextUint64(),s._nextUint64()),uncompressedByteLength:s._nextUint64()});let f=new ki(e,i,c,!0),l={vendorId:f._skip(4)._nextUint16(),descriptorType:f._nextUint16(),versionNumber:f._nextUint16(),descriptorBlockSize:f._nextUint16(),colorModel:f._nextUint8(),colorPrimaries:f._nextUint8(),transferFunction:f._nextUint8(),flags:f._nextUint8(),texelBlockDimension:[f._nextUint8(),f._nextUint8(),f._nextUint8(),f._nextUint8()],bytesPlane:[f._nextUint8(),f._nextUint8(),f._nextUint8(),f._nextUint8(),f._nextUint8(),f._nextUint8(),f._nextUint8(),f._nextUint8()],samples:[]},p=(l.descriptorBlockSize/4-6)/4;for(let D=0;D<p;D++){let M={bitOffset:f._nextUint16(),bitLength:f._nextUint8(),channelType:f._nextUint8(),samplePosition:[f._nextUint8(),f._nextUint8(),f._nextUint8(),f._nextUint8()],sampleLower:-1/0,sampleUpper:1/0};64&M.channelType?(M.sampleLower=f._nextInt32(),M.sampleUpper=f._nextInt32()):(M.sampleLower=f._nextUint32(),M.sampleUpper=f._nextUint32()),l.samples[D]=M}n.dataFormatDescriptor.length=0,n.dataFormatDescriptor.push(l);let g=new ki(e,h,d,!0);for(;g._offset<d;){let D=g._nextUint32(),M=g._scan(D),_=fp(M),H=g._scan(D-M.byteLength);n.keyValue[_]=_.match(/^ktx/i)?fp(H):H,g._offset%4&&g._skip(4-g._offset%4)}if(A<=0)return n;let B=new ki(e,m,A,!0),w=B._nextUint16(),x=B._nextUint16(),E=B._nextUint32(),y=B._nextUint32(),v=B._nextUint32(),u=B._nextUint32(),b=[];for(let D=0;D<r;D++)b.push({imageFlags:B._nextUint32(),rgbSliceByteOffset:B._nextUint32(),rgbSliceByteLength:B._nextUint32(),alphaSliceByteOffset:B._nextUint32(),alphaSliceByteLength:B._nextUint32()});let C=m+B._offset,I=C+E,S=I+y,R=S+v,T=new Uint8Array(e.buffer,e.byteOffset+C,E),z=new Uint8Array(e.buffer,e.byteOffset+I,y),k=new Uint8Array(e.buffer,e.byteOffset+S,v),Q=new Uint8Array(e.buffer,e.byteOffset+R,u);return n.globalData={endpointCount:w,selectorCount:x,imageDescs:b,endpointsData:T,selectorsData:z,tablesData:k,extendedData:Q},n}var Uf,hr,Xf,qf={env:{emscripten_notify_memory_growth:function(e){Xf=new Uint8Array(hr.exports.memory.buffer)}}},X4=class{init(){return Uf||(Uf=typeof fetch<"u"?fetch("data:application/wasm;base64,"+Ap).then(e=>e.arrayBuffer()).then(e=>WebAssembly.instantiate(e,qf)).then(this._init):WebAssembly.instantiate(Buffer.from(Ap,"base64"),qf).then(this._init),Uf)}_init(e){hr=e.instance,qf.env.emscripten_notify_memory_growth(0)}decode(e,o=0){if(!hr)throw new Error("ZSTDDecoder: Await .init() before decoding.");let n=e.byteLength,t=hr.exports.malloc(n);Xf.set(e,t),o=o||Number(hr.exports.ZSTD_findDecompressedSize(t,n));let a=hr.exports.malloc(o),r=hr.exports.ZSTD_decompress(a,o,t,n),i=Xf.slice(a,a+r);return hr.exports.free(t),hr.exports.free(a),i}},Ap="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IAMNACAEQQNxBEADQCACRQ0FIAAgAkF/aiICaiIDIAEgAmotAAA6AAAgA0EDcQ0ACwsgAkEDTQ0AA0AgACACQXxqIgJqIAEgAmooAgA2AgAgAkEDSw0ACwsgAkUNAgNAIAAgAkF/aiICaiABIAJqLQAAOgAAIAINAAsMAgsgAkEDTQ0AIAIhBANAIAMgASgCADYCACABQQRqIQEgA0EEaiEDIARBfGoiBEEDSw0ACyACQQNxIQILIAJFDQADQCADIAEtAAA6AAAgA0EBaiEDIAFBAWohASACQX9qIgINAAsLIAAL8wICAn8BfgJAIAJFDQAgACACaiIDQX9qIAE6AAAgACABOgAAIAJBA0kNACADQX5qIAE6AAAgACABOgABIANBfWogAToAACAAIAE6AAIgAkEHSQ0AIANBfGogAToAACAAIAE6AAMgAkEJSQ0AIABBACAAa0EDcSIEaiIDIAFB/wFxQYGChAhsIgE2AgAgAyACIARrQXxxIgRqIgJBfGogATYCACAEQQlJDQAgAyABNgIIIAMgATYCBCACQXhqIAE2AgAgAkF0aiABNgIAIARBGUkNACADIAE2AhggAyABNgIUIAMgATYCECADIAE2AgwgAkFwaiABNgIAIAJBbGogATYCACACQWhqIAE2AgAgAkFkaiABNgIAIAQgA0EEcUEYciIEayICQSBJDQAgAa0iBUIghiAFhCEFIAMgBGohAQNAIAEgBTcDGCABIAU3AxAgASAFNwMIIAEgBTcDACABQSBqIQEgAkFgaiICQR9LDQALCyAACy8BAn8gACgCBCAAKAIAQQJ0aiICLQACIQMgACACLwEAIAEgAi0AAxAIajYCACADCy8BAn8gACgCBCAAKAIAQQJ0aiICLQACIQMgACACLwEAIAEgAi0AAxAFajYCACADCx8AIAAgASACKAIEEAg2AgAgARAEGiAAIAJBCGo2AgQLCAAgAGdBH3MLugUBDX8jAEEQayIKJAACfyAEQQNNBEAgCkEANgIMIApBDGogAyAEEAsaIAAgASACIApBDGpBBBAVIgBBbCAAEAMbIAAgACAESxsMAQsgAEEAIAEoAgBBAXRBAmoQECENQVQgAygAACIGQQ9xIgBBCksNABogAiAAQQVqNgIAIAMgBGoiAkF8aiEMIAJBeWohDiACQXtqIRAgAEEGaiELQQQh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ASIDNgLE4AEgACgCvOABIQQgACABNgK84AEgACABIAJqNgK44AEgACABIAQgA2tqNgLA4AELpgEBAX8gACAAKALs4QEQFjYCyOABIABCADcD+OABIABCADcDuOABIABBwOABakIANwMAIABBqNAAaiIBQYyAgOAANgIAIABBADYCmOIBIABCADcDiOEBIABCAzcDgOEBIABBrNABakHgEikCADcCACAAQbTQAWpB6BIoAgA2AgAgACABNgIMIAAgAEGYIGo2AgggACAAQaAwajYCBCAAIABBEGo2AgALYQEBf0G4fyEDAkAgAUEDSQ0AIAIgABAhIgFBA3YiADYCCCACIAFBAXE2AgQgAiABQQF2QQNxIgM2AgACQCADQX9qIgFBAksNAAJAIAFBAWsOAgEAAgtBbA8LIAAhAwsgAwsMACAAIAEgAkEAEC4LiAQCA38CfiADEBYhBCAAQQBBKBAQIQAgBCACSwRAIAQPCyABRQRAQX8PCwJAAkAgA0EBRg0AIAEoAAAiBkGo6r5pRg0AQXYhAyAGQXBxQdDUtMIBRw0BQQghAyACQQhJDQEgAEEAQSgQECEAIAEoAAQhASAAQQE2AhQgACABrTcDAEEADwsgASACIAMQLyIDIAJLDQAgACADNgIYQXIhAyABIARqIgVBf2otAAAiAkEIcQ0AIAJBIHEiBkUEQEFwIQMgBS0AACIFQacBSw0BIAVBB3GtQgEgBUEDdkEKaq2GIgdCA4h+IAd8IQggBEEBaiEECyACQQZ2IQMgAkECdiEFAkAgAkEDcUF/aiICQQJLBEBBACECDAELAkACQAJAIAJBAWsOAgECAAsgASAEai0AACECIARBAWohBAwCCyABIARqLwAAIQIgBEECaiEEDAELIAEgBGooAAAhAiAEQQRqIQQLIAVBAXEhBQJ+AkACQAJAIANBf2oiA0ECTQRAIANBAWsOAgIDAQtCfyAGRQ0DGiABIARqMQAADAMLIAEgBGovAACtQoACfAwCCyABIARqKAAArQwBCyABIARqKQAACyEHIAAgBTYCICAAIAI2AhwgACAHNwMAQQAhAyAAQQA2AhQgACAHIAggBhsiBzcDCCAAIAdCgIAIIAdCgIAIVBs+AhALIAMLWwEBf0G4fyEDIAIQFiICIAFNBH8gACACakF/ai0AACIAQQNxQQJ0QaAeaigCACACaiAAQQZ2IgFBAnRBsB5qKAIAaiAAQSBxIgBFaiABRSAAQQV2cWoFQbh/CwsdACAAKAKQ4gEQWiAAQQA2AqDiASAAQgA3A5DiAQu1AwEFfyMAQZACayIKJABBuH8hBgJAIAVFDQAgBCwAACIIQf8BcSEHAkAgCEF/TARAIAdBgn9qQQF2IgggBU8NAkFsIQYgB0GBf2oiBUGAAk8NAiAEQQFqIQdBACEGA0AgBiAFTwRAIAUhBiAIIQcMAwUgACAGaiAHIAZBAXZqIgQtAABBBHY6AAAgACAGQQFyaiAELQAAQQ9xOgAAIAZBAmohBgwBCwAACwALIAcgBU8NASAAIARBAWogByAKEFMiBhADDQELIAYhBEEAIQYgAUEAQTQQECEJQQAhBQNAIAQgBkcEQCAAIAZqIggtAAAiAUELSwRAQWwhBgwDBSAJIAFBAnRqIgEgASgCAEEBajYCACAGQQFqIQZBASAILQAAdEEBdSAFaiEFDAILAAsLQWwhBiAFRQ0AIAUQFEEBaiIBQQxLDQAgAyABNgIAQQFBASABdCAFayIDEBQiAXQgA0cNACAAIARqIAFBAWoiADoAACAJIABBAnRqIgAgACgCAEEBajYCACAJKAIEIgBBAkkgAEEBcXINACACIARBAWo2AgAgB0EBaiEGCyAKQZACaiQAIAYLxhEBDH8jAEHwAGsiBSQAQWwhCwJAIANBCkkNACACLwAAIQogAi8AAiEJIAIvAAQhByAFQQhqIAQQDgJAIAMgByAJIApqakEGaiIMSQ0AIAUtAAohCCAFQdgAaiACQQZqIgIgChAGIgsQAw0BIAVBQGsgAiAKaiICIAkQBiILEAMNASAFQShqIAIgCWoiAiAHEAYiCxADDQEgBUEQaiACIAdqIAMgDGsQBiILEAMNASAAIAFqIg9BfWohECAEQQRqIQZBASELIAAgAUEDakECdiIDaiIMIANqIgIgA2oiDiEDIAIhBCAMIQcDQCALIAMgEElxBEAgACAGIAVB2ABqIAgQAkECdGoiCS8BADsAACAFQdgAaiAJLQACEAEgCS0AAyELIAcgBiAFQUBrIAgQAkECdGoiCS8BADsAACAFQUBrIAktAAIQASAJLQADIQogBCAGIAVBKGogCBACQQJ0aiIJLwEAOwAAIAVBKGogCS0AAhABIAktAAMhCSADIAYgBUEQaiAIEAJBAnRqIg0vAQA7AAAgBUEQaiANLQACEAEgDS0AAyENIAAgC2oiCyAGIAVB2ABqIAgQAkECdGoiAC8BADsAACAFQdgAaiAALQACEAEgAC0AAyEAIAcgCmoiCiAGIAVBQGsgCBACQQJ0aiIHLwEAOwAAIAVBQGsgBy0AAhABIActAAMhByAEIAlqIgkgBiAFQShqIAgQAkECdGoiBC8BADsAACAFQShqIAQtAAIQASAELQADIQQgAyANaiIDIAYgBUEQaiAIEAJBAnRqIg0vAQA7AAAgBUEQaiANLQACEAEgACALaiEAIAcgCmohByAEIAlqIQQgAyANLQADaiEDIAVB2ABqEA0gBUFAaxANciAFQShqEA1yIAVBEGoQDXJFIQsMAQsLIAQgDksgByACS3INAEFsIQsgACAMSw0BIAxBfWohCQNAQQAgACAJSSAFQdgAahAEGwRAIAAgBiAFQdgAaiAIEAJBAnRqIgovAQA7AAAgBUHYAGogCi0AAhABIAAgCi0AA2oiACAGIAVB2ABqIAgQAkECdGoiCi8BADsAACAFQdgAaiAKLQACEAEgACAKLQADaiEADAEFIAxBfmohCgNAIAVB2ABqEAQgACAKS3JFBEAgACAGIAVB2ABqIAgQAkECdGoiCS8BADsAACAFQdgAaiAJLQACEAEgACAJLQADaiEADAELCwNAIAAgCk0EQCAAIAYgBUHYAGogCBACQQJ0aiIJLwEAOwAAIAVB2ABqIAktAAIQASAAIAktAANqIQAMAQsLAkAgACAMTw0AIAAgBiAFQdgAaiAIEAIiAEECdGoiDC0AADoAACAMLQADQQFGBEAgBUHYAGogDC0AAhABDAELIAUoAlxBH0sNACAFQdgAaiAGIABBAnRqLQACEAEgBSgCXEEhSQ0AIAVBIDYCXAsgAkF9aiEMA0BBACAHIAxJIAVBQGsQBBsEQCAHIAYgBUFAayAIEAJBAnRqIgAvAQA7AAAgBUFAayAALQACEAEgByAALQADaiIAIAYgBUFAayAIEAJBAnRqIgcvAQA7AAAgBUFAayAHLQACEAEgACAHLQADaiEHDAEFIAJBfmohDANAIAVBQGsQBCAHIAxLckUEQCAHIAYgBUFAayAIEAJBAnRqIgAvAQA7AAAgBUFAayAALQACEAEgByAALQADaiEHDAELCwNAIAcgDE0EQCAHIAYgBUFAayAIEAJBAnRqIgAvAQA7AAAgBUFAayAALQACEAEgByAALQADaiEHDAELCwJAIAcgAk8NACAHIAYgBUFAayAIEAIiAEECdGoiAi0AADoAACACLQADQQFGBEAgBUFAayACLQACEAEMAQsgBSgCREEfSw0AIAVBQGsgBiAAQQJ0ai0AAhABIAUoAkRBIUkNACAFQSA2AkQLIA5BfWohAgNAQQAgBCACSSAFQShqEAQbBEAgBCAGIAVBKGogCBACQQJ0aiIALwEAOwAAIAVBKGogAC0AAhABIAQgAC0AA2oiACAGIAVBKGogCBACQQJ0aiIELwEAOwAAIAVBKGogBC0AAhABIAAgBC0AA2ohBAwBBSAOQX5qIQIDQCAFQShqEAQgBCACS3JFBEAgBCAGIAVBKGogCBACQQJ0aiIALwEAOwAAIAVBKGogAC0AAhABIAQgAC0AA2ohBAwBCwsDQCAEIAJNBEAgBCAGIAVBKGogCBACQQJ0aiIALwEAOwAAIAVBKGogAC0AAhABIAQgAC0AA2ohBAwBCwsCQCAEIA5PDQAgBCAGIAVBKGogCBACIgBBAnRqIgItAAA6AAAgAi0AA0EBRgRAIAVBKGogAi0AAhABDAELIAUoAixBH0sNACAFQShqIAYgAEECdGotAAIQASAFKAIsQSFJDQAgBUEgNgIsCwNAQQAgAyAQSSAFQRBqEAQbBEAgAyAGIAVBEGogCBACQQJ0aiIALwEAOwAAIAVBEGogAC0AAhABIAMgAC0AA2oiACAGIAVBEGogCBACQQJ0aiICLwEAOwAAIAVBEGogAi0AAhABIAAgAi0AA2ohAwwBBSAPQX5qIQIDQCAFQRBqEAQgAyACS3JFBEAgAyAGIAVBEGogCBACQQJ0aiIALwEAOwAAIAVBEGogAC0AAhABIAMgAC0AA2ohAwwBCwsDQCADIAJNBEAgAyAGIAVBEGogCBACQQJ0aiIALwEAOwAAIAVBEGogAC0AAhABIAMgAC0AA2ohAwwBCwsCQCADIA9PDQAgAyAGIAVBEGogCBACIgBBAnRqIgItAAA6AAAgAi0AA0EBRgRAIAVBEGogAi0AAhABDAELIAUoAhRBH0sNACAFQRBqIAYgAEECdGotAAIQASAFKAIUQSFJDQAgBUEgNgIUCyABQWwgBUHYAGoQCiAFQUBrEApxIAVBKGoQCnEgBUEQahAKcRshCwwJCwAACwALAAALAAsAAAsACwAACwALQWwhCwsgBUHwAGokACALC7UEAQ5/IwBBEGsiBiQAIAZBBGogABAOQVQhBQJAIARB3AtJDQAgBi0ABCEHIANB8ARqQQBB7AAQECEIIAdBDEsNACADQdwJaiIJIAggBkEIaiAGQQxqIAEgAhAxIhAQA0UEQCAGKAIMIgQgB0sNASADQdwFaiEPIANBpAVqIREgAEEEaiESIANBqAVqIQEgBCEFA0AgBSICQX9qIQUgCCACQQJ0aigCAEUNAAsgAkEBaiEOQQEhBQNAIAUgDk9FBEAgCCAFQQJ0IgtqKAIAIQwgASALaiAKNgIAIAVBAWohBSAKIAxqIQoMAQsLIAEgCjYCAEEAIQUgBigCCCELA0AgBSALRkUEQCABIAUgCWotAAAiDEECdGoiDSANKAIAIg1BAWo2AgAgDyANQQF0aiINIAw6AAEgDSAFOgAAIAVBAWohBQwBCwtBACEBIANBADYCqAUgBEF/cyAHaiEJQQEhBQNAIAUgDk9FBEAgCCAFQQJ0IgtqKAIAIQwgAyALaiABNgIAIAwgBSAJanQgAWohASAFQQFqIQUMAQsLIAcgBEEBaiIBIAJrIgRrQQFqIQgDQEEBIQUgBCAIT0UEQANAIAUgDk9FBEAgBUECdCIJIAMgBEE0bGpqIAMgCWooAgAgBHY2AgAgBUEBaiEFDAELCyAEQQFqIQQMAQsLIBIgByAPIAogESADIAIgARBkIAZBAToABSAGIAc6AAYgACAGKAIENgIACyAQIQULIAZBEGokACAFC8ENAQt/IwBB8ABrIgUkAEFsIQkCQCADQQpJDQAgAi8AACEKIAIvAAIhDCACLwAEIQYgBUEIaiAEEA4CQCADIAYgCiAMampBBmoiDUkNACAFLQAKIQcgBUHYAGogAkEGaiICIAoQBiIJEAMNASAFQUBrIAIgCmoiAiAMEAYiCRADDQEgBUEoaiACIAxqIgIgBhAGIgkQAw0BIAVBEGogAiAGaiADIA1rEAYiCRADDQEgACABaiIOQX1qIQ8gBEEEaiEGQQEhCSAAIAFBA2pBAnYiAmoiCiACaiIMIAJqIg0hAyAMIQQgCiECA0AgCSADIA9JcQRAIAYgBUHYAGogBxACQQF0aiIILQAAIQsgBUHYAGogCC0AARABIAAgCzoAACAGIAVBQGsgBxACQQF0aiIILQAAIQsgBUFAayAILQABEAEgAiALOgAAIAYgBUEoaiAHEAJBAXRqIggtAAAhCyAFQShqIAgtAAEQASAEIAs6AAAgBiAFQRBqIAcQAkEBdGoiCC0AACELIAVBEGogCC0AARABIAMgCzoAACAGIAVB2ABqIAcQAkEBdGoiCC0AACELIAVB2ABqIAgtAAEQASAAIAs6AAEgBiAFQUBrIAcQAkEBdGoiCC0AACELIAVBQGsgCC0AARABIAIgCzoAASAGIAVBKGogBxACQQF0aiIILQAAIQsgBUEoaiAILQABEAEgBCALOgABIAYgBUEQaiAHEAJBAXRqIggtAAAhCyAFQRBqIAgtAAEQASADIAs6AAEgA0ECaiEDIARBAmohBCACQQJqIQIgAEECaiEAIAkgBUHYAGoQDUVxIAVBQGsQDUVxIAVBKGoQDUVxIAVBEGoQDUVxIQkMAQsLIAQgDUsgAiAMS3INAEFsIQkgACAKSw0BIApBfWohCQNAIAVB2ABqEAQgACAJT3JFBEAgBiAFQdgAaiAHEAJBAXRqIggtAAAhCyAFQdgAaiAILQABEAEgACALOgAAIAYgBUHYAGogBxACQQF0aiIILQAAIQsgBUHYAGogCC0AARABIAAgCzoAASAAQQJqIQAMAQsLA0AgBUHYAGoQBCAAIApPckUEQCAGIAVB2ABqIAcQAkEBdGoiCS0AACEIIAVB2ABqIAktAAEQASAAIAg6AAAgAEEBaiEADAELCwNAIAAgCkkEQCAGIAVB2ABqIAcQAkEBdGoiCS0AACEIIAVB2ABqIAktAAEQASAAIAg6AAAgAEEBaiEADAELCyAMQX1qIQADQCAFQUBrEAQgAiAAT3JFBEAgBiAFQUBrIAcQAkEBdGoiCi0AACEJIAVBQGsgCi0AARABIAIgCToAACAGIAVBQGsgBxACQQF0aiIKLQAAIQkgBUFAayAKLQABEAEgAiAJOgABIAJBAmohAgwBCwsDQCAFQUBrEAQgAiAMT3JFBEAgBiAFQUBrIAcQAkEBdGoiAC0AACEKIAVBQGsgAC0AARABIAIgCjoAACACQQFqIQIMAQsLA0AgAiAMSQRAIAYgBUFAayAHEAJBAXRqIgAtAAAhCiAFQUBrIAAtAAEQASACIAo6AAAgAkEBaiECDAELCyANQX1qIQADQCAFQShqEAQgBCAAT3JFBEAgBiAFQShqIAcQAkEBdGoiAi0AACEKIAVBKGogAi0AARABIAQgCjoAACAGIAVBKGogBxACQQF0aiICLQAAIQogBUEoaiACLQABEAEgBCAKOgABIARBAmohBAwBCwsDQCAFQShqEAQgBCANT3JFBEAgBiAFQShqIAcQAkEBdGoiAC0AACECIAVBKGogAC0AARABIAQgAjoAACAEQQFqIQQMAQsLA0AgBCANSQRAIAYgBUEoaiAHEAJBAXRqIgAtAAAhAiAFQShqIAAtAAEQASAEIAI6AAAgBEEBaiEEDAELCwNAIAVBEGoQBCADIA9PckUEQCAGIAVBEGogBxACQQF0aiIALQAAIQIgBUEQaiAALQABEAEgAyACOgAAIAYgBUEQaiAHEAJBAXRqIgAtAAAhAiAFQRBqIAAtAAEQASADIAI6AAEgA0ECaiEDDAELCwNAIAVBEGoQBCADIA5PckUEQCAGIAVBEGogBxACQQF0aiIALQAAIQIgBUEQaiAALQABEAEgAyACOgAAIANBAWohAwwBCwsDQCADIA5JBEAgBiAFQRBqIAcQAkEBdGoiAC0AACECIAVBEGogAC0AARABIAMgAjoAACADQQFqIQMMAQsLIAFBbCAFQdgAahAKIAVBQGsQCnEgBUEoahAKcSAFQRBqEApxGyEJDAELQWwhCQsgBUHwAGokACAJC8oCAQR/IwBBIGsiBSQAIAUgBBAOIAUtAAIhByAFQQhqIAIgAxAGIgIQA0UEQCAEQQRqIQIgACABaiIDQX1qIQQDQCAFQQhqEAQgACAET3JFBEAgAiAFQQhqIAcQAkEBdGoiBi0AACEIIAVBCGogBi0AARABIAAgCDoAACACIAVBCGogBxACQQF0aiIGLQAAIQggBUEIaiAGLQABEAEgACAIOgABIABBAmohAAwBCwsDQCAFQQhqEAQgACADT3JFBEAgAiAFQQhqIAcQAkEBdGoiBC0AACEGIAVBCGogBC0AARABIAAgBjoAACAAQQFqIQAMAQsLA0AgACADT0UEQCACIAVBCGogBxACQQF0aiIELQAAIQYgBUEIaiAELQABEAEgACAGOgAAIABBAWohAAwBCwsgAUFsIAVBCGoQChshAgsgBUEgaiQAIAILtgMBCX8jAEEQayIGJAAgBkEANgIMIAZBADYCCEFUIQQCQAJAIANBQGsiDCADIAZBCGogBkEMaiABIAIQMSICEAMNACAGQQRqIAAQDiAGKAIMIgcgBi0ABEEBaksNASAAQQRqIQogBkEAOgAFIAYgBzoABiAAIAYoAgQ2AgAgB0EBaiEJQQEhBANAIAQgCUkEQCADIARBAnRqIgEoAgAhACABIAU2AgAgACAEQX9qdCAFaiEFIARBAWohBAwBCwsgB0EBaiEHQQAhBSAGKAIIIQkDQCAFIAlGDQEgAyAFIAxqLQAAIgRBAnRqIgBBASAEdEEBdSILIAAoAgAiAWoiADYCACAHIARrIQhBACEEAkAgC0EDTQRAA0AgBCALRg0CIAogASAEakEBdGoiACAIOgABIAAgBToAACAEQQFqIQQMAAALAAsDQCABIABPDQEgCiABQQF0aiIEIAg6AAEgBCAFOgAAIAQgCDoAAyAEIAU6AAIgBCAIOgAFIAQgBToABCAEIAg6AAcgBCAFOgAGIAFBBGohAQwAAAsACyAFQQFqIQUMAAALAAsgAiEECyAGQRBqJAAgBAutAQECfwJAQYQgKAIAIABHIAAoAgBBAXYiAyABa0F4aiICQXhxQQhHcgR/IAIFIAMQJ0UNASACQQhqC0EQSQ0AIAAgACgCACICQQFxIAAgAWpBD2pBeHEiASAAa0EBdHI2AgAgASAANgIEIAEgASgCAEEBcSAAIAJBAXZqIAFrIgJBAXRyNgIAQYQgIAEgAkH/////B3FqQQRqQYQgKAIAIABGGyABNgIAIAEQJQsLygIBBX8CQAJAAkAgAEEIIABBCEsbZ0EfcyAAaUEBR2oiAUEESSAAIAF2cg0AIAFBAnRB/B5qKAIAIgJFDQADQCACQXhqIgMoAgBBAXZBeGoiBSAATwRAIAIgBUEIIAVBCEsbZ0Efc0ECdEGAH2oiASgCAEYEQCABIAIoAgQ2AgALDAMLIARBHksNASAEQQFqIQQgAigCBCICDQALC0EAIQMgAUEgTw0BA0AgAUECdEGAH2ooAgAiAkUEQCABQR5LIQIgAUEBaiEBIAJFDQEMAwsLIAIgAkF4aiIDKAIAQQF2QXhqIgFBCCABQQhLG2dBH3NBAnRBgB9qIgEoAgBGBEAgASACKAIENgIACwsgAigCACIBBEAgASACKAIENgIECyACKAIEIgEEQCABIAIoAgA2AgALIAMgAygCAEEBcjYCACADIAAQNwsgAwvhCwINfwV+IwBB8ABrIgckACAHIAAoAvDhASIINgJcIAEgAmohDSAIIAAoAoDiAWohDwJAAkAgBUUEQCABIQQMAQsgACgCxOABIRAgACgCwOABIREgACgCvOABIQ4gAEEBNgKM4QFBACEIA0AgCEEDRwRAIAcgCEECdCICaiAAIAJqQazQAWooAgA2AkQgCEEBaiEIDAELC0FsIQwgB0EYaiADIAQQBhADDQEgB0EsaiAHQRhqIAAoAgAQEyAHQTRqIAdBGGogACgCCBATIAdBPGogB0EYaiAAKAIEEBMgDUFgaiESIAEhBEEAIQwDQCAHKAIwIAcoAixBA3RqKQIAIhRCEIinQf8BcSEIIAcoAkAgBygCPEEDdGopAgAiFUIQiKdB/wFxIQsgBygCOCAHKAI0QQN0aikCACIWQiCIpyEJIBVCIIghFyAUQiCIpyECAkAgFkIQiKdB/wFxIgNBAk8EQAJAIAZFIANBGUlyRQRAIAkgB0EYaiADQSAgBygCHGsiCiAKIANLGyIKEAUgAyAKayIDdGohCSAHQRhqEAQaIANFDQEgB0EYaiADEAUgCWohCQwBCyAHQRhqIAMQBSAJaiEJIAdBGGoQBBoLIAcpAkQhGCAHIAk2AkQgByAYNwNIDAELAkAgA0UEQCACBEAgBygCRCEJDAMLIAcoAkghCQwBCwJAAkAgB0EYakEBEAUgCSACRWpqIgNBA0YEQCAHKAJEQX9qIgMgA0VqIQkMAQsgA0ECdCAHaigCRCIJIAlFaiEJIANBAUYNAQsgByAHKAJINgJMCwsgByAHKAJENgJIIAcgCTYCRAsgF6chAyALBEAgB0EYaiALEAUgA2ohAwsgCCALakEUTwRAIAdBGGoQBBoLIAgEQCAHQRhqIAgQBSACaiECCyAHQRhqEAQaIAcgB0EYaiAUQhiIp0H/AXEQCCAUp0H//wNxajYCLCAHIAdBGGogFUIYiKdB/wFxEAggFadB//8DcWo2AjwgB0EYahAEGiAHIAdBGGogFkIYiKdB/wFxEAggFqdB//8DcWo2AjQgByACNgJgIAcoAlwhCiAHIAk2AmggByADNgJkAkACQAJAIAQgAiADaiILaiASSw0AIAIgCmoiEyAPSw0AIA0gBGsgC0Egak8NAQsgByAHKQNoNwMQIAcgBykDYDcDCCAEIA0gB0EIaiAHQdwAaiAPIA4gESAQEB4hCwwBCyACIARqIQggBCAKEAcgAkERTwRAIARBEGohAgNAIAIgCkEQaiIKEAcgAkEQaiICIAhJDQALCyAIIAlrIQIgByATNgJcIAkgCCAOa0sEQCAJIAggEWtLBEBBbCELDAILIBAgAiAOayICaiIKIANqIBBNBEAgCCAKIAMQDxoMAgsgCCAKQQAgAmsQDyEIIAcgAiADaiIDNgJkIAggAmshCCAOIQILIAlBEE8EQCADIAhqIQMDQCAIIAIQByACQRBqIQIgCEEQaiIIIANJDQALDAELAkAgCUEHTQRAIAggAi0AADoAACAIIAItAAE6AAEgCCACLQACOgACIAggAi0AAzoAAyAIQQRqIAIgCUECdCIDQcAeaigCAGoiAhAXIAIgA0HgHmooAgBrIQIgBygCZCEDDAELIAggAhAMCyADQQlJDQAgAyAIaiEDIAhBCGoiCCACQQhqIgJrQQ9MBEADQCAIIAIQDCACQQhqIQIgCEEIaiIIIANJDQAMAgALAAsDQCAIIAIQByACQRBqIQIgCEEQaiIIIANJDQALCyAHQRhqEAQaIAsgDCALEAMiAhshDCAEIAQgC2ogAhshBCAFQX9qIgUNAAsgDBADDQFBbCEMIAdBGGoQBEECSQ0BQQAhCANAIAhBA0cEQCAAIAhBAnQiAmpBrNABaiACIAdqKAJENgIAIAhBAWohCAwBCwsgBygCXCEIC0G6fyEMIA8gCGsiACANIARrSw0AIAQEfyAEIAggABALIABqBUEACyABayEMCyAHQfAAaiQAIAwLkRcCFn8FfiMAQdABayIHJAAgByAAKALw4QEiCDYCvAEgASACaiESIAggACgCgOIBaiETAkACQCAFRQRAIAEhAwwBCyAAKALE4AEhESAAKALA4AEhFSAAKAK84AEhDyAAQQE2AozhAUEAIQgDQCAIQQNHBEAgByAIQQJ0IgJqIAAgAmpBrNABaigCADYCVCAIQQFqIQgMAQsLIAcgETYCZCAHIA82AmAgByABIA9rNgJoQWwhECAHQShqIAMgBBAGEAMNASAFQQQgBUEESBshFyAHQTxqIAdBKGogACgCABATIAdBxABqIAdBKGogACgCCBATIAdBzABqIAdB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IAdB0AFqJAAgEAslACAAQgA3AgAgAEEAOwEIIABBADoACyAAIAE2AgwgACACOgAKC7QFAQN/IwBBMGsiBCQAIABB/wFqIgVBfWohBgJAIAMvAQIEQCAEQRhqIAEgAhAGIgIQAw0BIARBEGogBEEYaiADEBwgBEEIaiAEQRhqIAMQHCAAIQMDQAJAIARBGGoQBCADIAZPckUEQCADIARBEGogBEEYahASOgAAIAMgBEEIaiAEQRhqEBI6AAEgBEEYahAERQ0BIANBAmohAwsgBUF+aiEFAn8DQEG6fyECIAMiASAFSw0FIAEgBEEQaiAEQRhqEBI6AAAgAUEBaiEDIARBGGoQBEEDRgRAQQIhAiAEQQhqDAILIAMgBUsNBSABIARBCGogBEEYahASOgABIAFBAmohA0EDIQIgBEEYahAEQQNHDQALIARBEGoLIQUgAyAFIARBGGoQEjoAACABIAJqIABrIQIMAwsgAyAEQRBqIARBGGoQEjoAAiADIARBCGogBEEYahASOgADIANBBGohAwwAAAsACyAEQRhqIAEgAhAGIgIQAw0AIARBEGogBEEYaiADEBwgBEEIaiAEQRhqIAMQHCAAIQMDQAJAIARBGGoQBCADIAZPckUEQCADIARBEGogBEEYahAROgAAIAMgBEEIaiAEQRhqEBE6AAEgBEEYahAERQ0BIANBAmohAwsgBUF+aiEFAn8DQEG6fyECIAMiASAFSw0EIAEgBEEQaiAEQRhqEBE6AAAgAUEBaiEDIARBGGoQBEEDRgRAQQIhAiAEQQhqDAILIAMgBUsNBCABIARBCGogBEEYahAROgABIAFBAmohA0EDIQIgBEEYahAEQQNHDQALIARBEGoLIQUgAyAFIARBGGoQEToAACABIAJqIABrIQIMAgsgAyAEQRBqIARBGGoQEToAAiADIARBCGogBEEYahAROgADIANBBGohAwwAAAsACyAEQTBqJAAgAgtpAQF/An8CQAJAIAJBB00NACABKAAAQbfIwuF+Rw0AIAAgASgABDYCmOIBQWIgAEEQaiABIAIQPiIDEAMNAhogAEKBgICAEDcDiOEBIAAgASADaiACIANrECoMAQsgACABIAIQKgtBAAsLrQMBBn8jAEGAAWsiAyQAQWIhCAJAIAJBCUkNACAAQZjQAGogAUEIaiIEIAJBeGogAEGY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wOABCwutAgIEfwF+IwBBQGoiBCQAAkACQCACQQhJDQAgASgAAEFwcUHQ1LTCAUcNACABIAIQIiEBIABCADcDCCAAQQA2AgQgACABNgIADAELIARBGGogASACEC0iAxADBEAgACADEBoMAQsgAwRAIABBuH8QGgwBCyACIAQoAjAiA2shAiABIANqIQMDQAJAIAAgAyACIARBCGoQLCIFEAMEfyAFBSACIAVBA2oiBU8NAUG4fwsQGgwCCyAGQQFqIQYgAiAFayECIAMgBWohAyAEKAIMRQ0ACyAEKAI4BEAgAkEDTQRAIABBuH8QGgwCCyADQQRqIQMLIAQoAighAiAEKQMYIQcgAEEANgIEIAAgAyABazYCACAAIAIgBmytIAcgB0J/URs3AwgLIARBQGskAAslAQF/IwBBEGsiAiQAIAIgACABEFEgAigCACEAIAJBEGokACAAC30BBH8jAEGQBGsiBCQAIARB/wE2AggCQCAEQRBqIARBCGogBEEMaiABIAIQFSIGEAMEQCAGIQUMAQtBVCEFIAQoAgwiB0EGSw0AIAMgBEEQaiAEKAIIIAcQQSIFEAMNACAAIAEgBmogAiAGayADEDwhBQsgBEGQBGokACAFC4cBAgJ/An5BABAWIQMCQANAIAEgA08EQAJAIAAoAABBcHFB0NS0wgFGBEAgACABECIiAhADRQ0BQn4PCyAAIAEQVSIEQn1WDQMgBCAFfCIFIARUIQJCfiEEIAINAyAAIAEQUiICEAMNAwsgASACayEBIAAgAmohAAwBCwtCfiAFIAEbIQQLIAQLPwIBfwF+IwBBMGsiAiQAAn5CfiACQQhqIAAgARAtDQAaQgAgAigCHEEBRg0AGiACKQMICyEDIAJBMGokACADC40BAQJ/IwBBMGsiASQAAkAgAEUNACAAKAKI4gENACABIABB/OEBaigCADYCKCABIAApAvThATcDICAAEDAgACgCqOIBIQIgASABKAIoNgIYIAEgASkDIDcDECACIAFBEGoQGyAAQQA2AqjiASABIAEoAig2AgggASABKQMgNwMAIAAgARAbCyABQTBqJAALKgECfyMAQRBrIgAkACAAQQA2AgggAEIANwMAIAAQWCEBIABBEGokACABC4cBAQN/IwBBEGsiAiQAAkAgACgCAEUgACgCBEVzDQAgAiAAKAIINgIIIAIgACkCADcDAAJ/IAIoAgAiAQRAIAIoAghBqOMJIAERBQAMAQtBqOMJECgLIgFFDQAgASAAKQIANwL04QEgAUH84QFqIAAoAgg2AgAgARBZIAEhAwsgAkEQaiQAIAMLywEBAn8jAEEgayIBJAAgAEGBgIDAADYCtOIBIABBADYCiOIBIABBADYC7OEBIABCADcDkOIBIABBADYCpOMJIABBADYC3OIBIABCADcCzOIBIABBADYCvOIBIABBADYCxOABIABCADcCnOIBIABBpOIBakIANwIAIABBrOIBakEANgIAIAFCADcCECABQgA3AhggASABKQMYNwMIIAEgASkDEDcDACABKAIIQQh2QQFxIQIgAEEANgLg4gEgACACNgKM4gEgAUEgaiQAC3YBA38jAEEwayIBJAAgAARAIAEgAEHE0AFqIgIoAgA2AiggASAAKQK80AE3AyAgACgCACEDIAEgAigCADYCGCABIAApArzQATcDECADIAFBEGoQGyABIAEoAig2AgggASABKQMgNwMAIAAgARAbCyABQTBqJAALzAEBAX8gACABKAK00AE2ApjiASAAIAEoAgQiAjYCwOABIAAgAjYCvOABIAAgAiABKAIIaiICNgK44AEgACACNgLE4AEgASgCuNABBEAgAEKBgICAEDcDiOEBIAAgAUGk0ABqNgIMIAAgAUGUIGo2AgggACABQZwwajYCBCAAIAFBDGo2AgAgAEGs0AFqIAFBqNABaigCADYCACAAQbDQAWogAUGs0AFqKAIANgIAIABBtNABaiABQbDQAWooAgA2AgAPCyAAQgA3A4jhAQs7ACACRQRAQbp/DwsgBEUEQEFsDwsgAiAEEGAEQCAAIAEgAiADIAQgBRBhDwsgACABIAIgAyAEIAUQZQtGAQF/IwBBEGsiBSQAIAVBCGogBBAOAn8gBS0ACQRAIAAgASACIAMgBBAyDAELIAAgASACIAMgBBA0CyEAIAVBEGokACAACzQAIAAgAyAEIAUQNiIFEAMEQCAFDwsgBSAESQR/IAEgAiADIAVqIAQgBWsgABA1BUG4fwsLRgEBfyMAQRBrIgUkACAFQQhqIAQQDgJ/IAUtAAkEQCAAIAEgAiADIAQQYgwBCyAAIAEgAiADIAQQNQshACAFQRBqJAAgAAtZAQF/QQ8hAiABIABJBEAgAUEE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",Vf=new WeakMap,Kf=0,Yf,ga=class Ti extends bA{constructor(o){super(o),this.transcoderPath="",this.transcoderBinary=null,this.transcoderPending=null,this.workerPool=new O4,this.workerSourceURL="",this.workerConfig=null,typeof MSC_TRANSCODER<"u"&&console.warn('THREE.KTX2Loader: Please update to latest "basis_transcoder". "msc_basis_transcoder" is no longer supported in three.js r125+.')}setTranscoderPath(o){return this.transcoderPath=o,this}setWorkerLimit(o){return this.workerPool.setWorkerLimit(o),this}async detectSupportAsync(o){return this.workerConfig={astcSupported:await o.hasFeatureAsync("texture-compression-astc"),etc1Supported:await o.hasFeatureAsync("texture-compression-etc1"),etc2Supported:await o.hasFeatureAsync("texture-compression-etc2"),dxtSupported:await o.hasFeatureAsync("texture-compression-bc"),bptcSupported:await o.hasFeatureAsync("texture-compression-bptc"),pvrtcSupported:await o.hasFeatureAsync("texture-compression-pvrtc")},this}detectSupport(o){return o.isWebGPURenderer===!0?this.workerConfig={astcSupported:o.hasFeature("texture-compression-astc"),etc1Supported:o.hasFeature("texture-compression-etc1"),etc2Supported:o.hasFeature("texture-compression-etc2"),dxtSupported:o.hasFeature("texture-compression-bc"),bptcSupported:o.hasFeature("texture-compression-bptc"),pvrtcSupported:o.hasFeature("texture-compression-pvrtc")}:this.workerConfig={astcSupported:o.extensions.has("WEBGL_compressed_texture_astc"),etc1Supported:o.extensions.has("WEBGL_compressed_texture_etc1"),etc2Supported:o.extensions.has("WEBGL_compressed_texture_etc"),dxtSupported:o.extensions.has("WEBGL_compressed_texture_s3tc"),bptcSupported:o.extensions.has("EXT_texture_compression_bptc"),pvrtcSupported:o.extensions.has("WEBGL_compressed_texture_pvrtc")||o.extensions.has("WEBKIT_WEBGL_compressed_texture_pvrtc")},this}init(){if(!this.transcoderPending){let o=new a0(this.manager);o.setPath(this.transcoderPath),o.setWithCredentials(this.withCredentials);let n=o.loadAsync("basis_transcoder.js"),t=new a0(this.manager);t.setPath(this.transcoderPath),t.setResponseType("arraybuffer"),t.setWithCredentials(this.withCredentials);let a=t.loadAsync("basis_transcoder.wasm");this.transcoderPending=Promise.all([n,a]).then(([r,i])=>{let c=Ti.BasisWorker.toString(),h=["/* constants */","let _EngineFormat = "+JSON.stringify(Ti.EngineFormat),"let _TranscoderFormat = "+JSON.stringify(Ti.TranscoderFormat),"let _BasisFormat = "+JSON.stringify(Ti.BasisFormat),"/* basis_transcoder.js */",r,"/* worker */",c.substring(c.indexOf("{")+1,c.lastIndexOf("}"))].join(`
`);this.workerSourceURL=URL.createObjectURL(new Blob([h])),this.transcoderBinary=i,this.workerPool.setWorkerCreator(()=>{let d=new Worker(this.workerSourceURL),m=this.transcoderBinary.slice(0);return d.postMessage({type:"init",config:this.workerConfig,transcoderBinary:m},[m]),d})}),Kf>0&&console.warn("THREE.KTX2Loader: Multiple active KTX2 loaders may cause performance issues. Use a single KTX2Loader instance, or call .dispose() on old instances."),Kf++}return this.transcoderPending}load(o,n,t,a){if(this.workerConfig===null)throw new Error("THREE.KTX2Loader: Missing initialization with `.detectSupport( renderer )`.");let r=new a0(this.manager);r.setResponseType("arraybuffer"),r.setWithCredentials(this.withCredentials),r.load(o,i=>{if(Vf.has(i))return Vf.get(i).promise.then(n).catch(a);this._createTexture(i).then(c=>n?n(c):null).catch(a)},t,a)}_createTextureFrom(o,n){let{faces:t,width:a,height:r,format:i,type:c,error:h,dfdFlags:d}=o;if(c==="error")return Promise.reject(h);let m;if(n.faceCount===6)m=new wA(t,i,uo);else{let A=t[0].mipmaps;m=n.layerCount>1?new yA(A,a,r,n.layerCount,i,uo):new Xc(A,a,r,i,uo)}return m.minFilter=t[0].mipmaps.length===1?Ao:Xi,m.magFilter=Ao,m.generateMipmaps=!1,m.needsUpdate=!0,m.colorSpace=Cp(n),m.premultiplyAlpha=!!(d&U4),m}async _createTexture(o,n={}){let t=J4(new Uint8Array(o));if(t.vkFormat!==Y4)return Z4(t);let a=n,r=this.init().then(()=>this.workerPool.postMessage({type:"transcode",buffer:o,taskConfig:a},[o])).then(i=>this._createTextureFrom(i.data,t));return Vf.set(o,{promise:r}),r}dispose(){return this.workerPool.dispose(),this.workerSourceURL&&URL.revokeObjectURL(this.workerSourceURL),Kf--,this}};ga.BasisFormat={ETC1S:0,UASTC_4x4:1};ga.TranscoderFormat={ETC1:0,ETC2:1,BC1:2,BC3:3,BC4:4,BC5:5,BC7_M6_OPAQUE_ONLY:6,BC7_M5:7,PVRTC1_4_RGB:8,PVRTC1_4_RGBA:9,ASTC_4x4:10,ATC_RGB:11,ATC_RGBA_INTERPOLATED_ALPHA:12,RGBA32:13,RGB565:14,BGR565:15,RGBA4444:16};ga.EngineFormat={RGBAFormat:Ho,RGBA_ASTC_4x4_Format:oA,RGBA_BPTC_Format:nA,RGBA_ETC2_EAC_Format:tA,RGBA_PVRTC_4BPPV1_Format:$1,RGBA_S3TC_DXT5_Format:J1,RGB_ETC1_Format:Z1,RGB_ETC2_Format:eA,RGB_PVRTC_4BPPV1_Format:X1,RGBA_S3TC_DXT1_Format:j1};ga.BasisWorker=function(){let e,o,n,t=_EngineFormat,a=_TranscoderFormat,r=_BasisFormat;self.addEventListener("message",function(l){let p=l.data;switch(p.type){case"init":e=p.config,i(p.transcoderBinary);break;case"transcode":o.then(()=>{try{let{faces:g,buffers:B,width:w,height:x,hasAlpha:E,format:y,dfdFlags:v}=c(p.buffer);self.postMessage({type:"transcode",id:p.id,faces:g,width:w,height:x,hasAlpha:E,format:y,dfdFlags:v},B)}catch(g){console.error(g),self.postMessage({type:"error",id:p.id,error:g.message})}});break}});function i(l){o=new Promise(p=>{n={wasmBinary:l,onRuntimeInitialized:p},BASIS(n)}).then(()=>{n.initializeBasis(),n.KTX2File===void 0&&console.warn("THREE.KTX2Loader: Please update Basis Universal transcoder.")})}function c(l){let p=new n.KTX2File(new Uint8Array(l));function g(){p.close(),p.delete()}if(!p.isValid())throw g(),new Error("THREE.KTX2Loader:	Invalid or unsupported .ktx2 file");let B=p.isUASTC()?r.UASTC_4x4:r.ETC1S,w=p.getWidth(),x=p.getHeight(),E=p.getLayers()||1,y=p.getLevels(),v=p.getFaces(),u=p.getHasAlpha(),b=p.getDFDFlags(),{transcoderFormat:C,engineFormat:I}=A(B,w,x,u);if(!w||!x||!y)throw g(),new Error("THREE.KTX2Loader:	Invalid texture");if(!p.startTranscoding())throw g(),new Error("THREE.KTX2Loader: .startTranscoding failed");let S=[],R=[];for(let T=0;T<v;T++){let z=[];for(let k=0;k<y;k++){let Q=[],D,M;for(let H=0;H<E;H++){let U=p.getImageLevelInfo(k,H,T);T===0&&k===0&&H===0&&(U.origWidth%4!==0||U.origHeight%4!==0)&&console.warn("THREE.KTX2Loader: ETC1S and UASTC textures should use multiple-of-four dimensions."),y>1?(D=U.origWidth,M=U.origHeight):(D=U.width,M=U.height);let q=new Uint8Array(p.getImageTranscodedSizeInBytes(k,H,0,C));if(!p.transcodeImage(q,k,H,T,C,0,-1,-1))throw g(),new Error("THREE.KTX2Loader: .transcodeImage failed.");Q.push(q)}let _=f(Q);z.push({data:_,width:D,height:M}),R.push(_.buffer)}S.push({mipmaps:z,width:w,height:x,format:I})}return g(),{faces:S,buffers:R,width:w,height:x,hasAlpha:u,format:I,dfdFlags:b}}let h=[{if:"astcSupported",basisFormat:[r.UASTC_4x4],transcoderFormat:[a.ASTC_4x4,a.ASTC_4x4],engineFormat:[t.RGBA_ASTC_4x4_Format,t.RGBA_ASTC_4x4_Format],priorityETC1S:1/0,priorityUASTC:1,needsPowerOfTwo:!1},{if:"bptcSupported",basisFormat:[r.ETC1S,r.UASTC_4x4],transcoderFormat:[a.BC7_M5,a.BC7_M5],engineFormat:[t.RGBA_BPTC_Format,t.RGBA_BPTC_Format],priorityETC1S:3,priorityUASTC:2,needsPowerOfTwo:!1},{if:"dxtSupported",basisFormat:[r.ETC1S,r.UASTC_4x4],transcoderFormat:[a.BC1,a.BC3],engineFormat:[t.RGBA_S3TC_DXT1_Format,t.RGBA_S3TC_DXT5_Format],priorityETC1S:4,priorityUASTC:5,needsPowerOfTwo:!1},{if:"etc2Supported",basisFormat:[r.ETC1S,r.UASTC_4x4],transcoderFormat:[a.ETC1,a.ETC2],engineFormat:[t.RGB_ETC2_Format,t.RGBA_ETC2_EAC_Format],priorityETC1S:1,priorityUASTC:3,needsPowerOfTwo:!1},{if:"etc1Supported",basisFormat:[r.ETC1S,r.UASTC_4x4],transcoderFormat:[a.ETC1],engineFormat:[t.RGB_ETC1_Format],priorityETC1S:2,priorityUASTC:4,needsPowerOfTwo:!1},{if:"pvrtcSupported",basisFormat:[r.ETC1S,r.UASTC_4x4],transcoderFormat:[a.PVRTC1_4_RGB,a.PVRTC1_4_RGBA],engineFormat:[t.RGB_PVRTC_4BPPV1_Format,t.RGBA_PVRTC_4BPPV1_Format],priorityETC1S:5,priorityUASTC:6,needsPowerOfTwo:!0}],d=h.sort(function(l,p){return l.priorityETC1S-p.priorityETC1S}),m=h.sort(function(l,p){return l.priorityUASTC-p.priorityUASTC});function A(l,p,g,B){let w,x,E=l===r.ETC1S?d:m;for(let y=0;y<E.length;y++){let v=E[y];if(e[v.if]&&v.basisFormat.includes(l)&&!(B&&v.transcoderFormat.length<2)&&!(v.needsPowerOfTwo&&!(s(p)&&s(g))))return w=v.transcoderFormat[B?1:0],x=v.engineFormat[B?1:0],{transcoderFormat:w,engineFormat:x}}return console.warn("THREE.KTX2Loader: No suitable compressed texture format found. Decoding to RGBA32."),w=a.RGBA32,x=t.RGBAFormat,{transcoderFormat:w,engineFormat:x}}function s(l){return l<=2?!0:(l&l-1)===0&&l!==0}function f(l){if(l.length===1)return l[0];let p=0;for(let w=0;w<l.length;w++){let x=l[w];p+=x.byteLength}let g=new Uint8Array(p),B=0;for(let w=0;w<l.length;w++){let x=l[w];g.set(x,B),B+=x.byteLength}return g}};var $4=new Set([Ho,Mn,Ra]),jf={[bp]:Ho,[yp]:Ho,[pp]:Ho,[gp]:Ho,[Ep]:Mn,[xp]:Mn,[hp]:Mn,[mp]:Mn,[wp]:Ra,[vp]:Ra,[dp]:Ra,[up]:Ra,[Ip]:Yc,[Bp]:Yc},Jf={[bp]:Yr,[yp]:Fo,[pp]:uo,[gp]:uo,[Ep]:Yr,[xp]:Fo,[hp]:uo,[mp]:uo,[wp]:Yr,[vp]:Fo,[dp]:uo,[up]:uo,[Ip]:uo,[Bp]:uo};async function Z4(e){let{vkFormat:o}=e;if(jf[o]===void 0)throw new Error("THREE.KTX2Loader: Unsupported vkFormat.");let n;e.supercompressionScheme===cp&&(Yf||(Yf=new Promise(async r=>{let i=new X4;await i.init(),r(i)})),n=await Yf);let t=[];for(let r=0;r<e.levels.length;r++){let i=Math.max(1,e.pixelWidth>>r),c=Math.max(1,e.pixelHeight>>r),h=e.pixelDepth?Math.max(1,e.pixelDepth>>r):0,d=e.levels[r],m;if(e.supercompressionScheme===W4)m=d.levelData;else if(e.supercompressionScheme===cp)m=n.decode(d.levelData,d.uncompressedByteLength);else throw new Error("THREE.KTX2Loader: Unsupported supercompressionScheme.");let A;Jf[o]===Yr?A=new Float32Array(m.buffer,m.byteOffset,m.byteLength/Float32Array.BYTES_PER_ELEMENT):Jf[o]===Fo?A=new Uint16Array(m.buffer,m.byteOffset,m.byteLength/Uint16Array.BYTES_PER_ELEMENT):A=m,t.push({data:A,width:i,height:c,depth:h})}let a;if($4.has(jf[o]))a=e.pixelDepth===0?new jo(t[0].data,e.pixelWidth,e.pixelHeight):new cA(t[0].data,e.pixelWidth,e.pixelHeight,e.pixelDepth);else{if(e.pixelDepth>0)throw new Error("THREE.KTX2Loader: Unsupported pixelDepth.");a=new Xc(t,e.pixelWidth,e.pixelHeight)}return a.mipmaps=t,a.type=Jf[o],a.format=jf[o],a.colorSpace=Cp(e),a.needsUpdate=!0,Promise.resolve(a)}function Cp(e){let o=e.dataFormatDescriptor[0];return o.colorPrimaries===V4?o.transferFunction===lp?Qo:rA:o.colorPrimaries===K4?o.transferFunction===lp?aA:sA:o.colorPrimaries===q4?jc:(console.warn(`THREE.KTX2Loader: Unsupported color primaries, "${o.colorPrimaries}"`),jc)}var Wr=e=>+(e/1048576).toFixed(1),wc="isola-visit";function Sp(e){let o=e.isInterleavedBufferAttribute?e.data:e;return o.array?o.array.BYTES_PER_ELEMENT:o.userData&&o.userData.bpe||(e.normalized?2:4)}function ey(e){let o=new Set,n=0,t={};return e.traverse(a=>{if(!a.isMesh||!a.geometry)return;let r=a.geometry,i=0;for(let h of Object.values(r.attributes)){let d=h.isInterleavedBufferAttribute?h.data:h;o.has(d)||(o.add(d),i+=(h.isInterleavedBufferAttribute?d.stride*d.count:h.count*h.itemSize)*Sp(h))}r.index&&!o.has(r.index)&&(o.add(r.index),i+=r.index.count*Sp(r.index)),n+=i;let c=a.name.replace(/_c\d+(_c\d+)?$/,"")||a.material&&a.material.name||"?";t[c]=(t[c]||0)+i}),{bytes:n,by:t}}function ty(e,o=[]){let n=new Set,t=0,a=[],r=i=>{if(!i||!i.isTexture||i.isRenderTargetTexture||n.has(i)||!i.image)return;n.add(i);let c=i.image,h=c.width||0,d=c.height||0;if(!h||!d)return;let m=h*d*(i.isCompressedTexture?1:4)*(i.generateMipmaps||i.isCompressedTexture&&i.mipmaps&&i.mipmaps.length>1?4/3:1);t+=m,a.push({name:i.name||(c.src||"").split("/").pop().replace(/\?.*$/,"")||"unnamed",w:h,h:d,mb:Wr(m)})};e.traverse(i=>{let c=i.material?[].concat(i.material):[];for(let h of c){for(let d of["map","alphaMap","emissiveMap","normalMap","roughnessMap"])r(h[d]);if(h.uniforms)for(let d of Object.values(h.uniforms))r(d&&d.value)}});for(let i of o)r(i);return a.sort((i,c)=>c.mb-i.mb),{bytes:t,list:a}}function Mp(e){let{renderer:o,scene:n}=e,t=[],a=!1,r=null;try{let m=localStorage.getItem(wc);(m==="loading"||m==="ready")&&(r="died while "+m),localStorage.setItem(wc,"loading")}catch{}addEventListener("pagehide",()=>{try{localStorage.setItem(wc,"left")}catch{}});let i=null,c=-1e9,h=(m=!0)=>{let A=performance.now();(m||!i||A-c>1e4)&&(i={geo:ey(n),tex:ty(n,e.extraTextures||[])},c=A);let{geo:s,tex:f}=i,l=(e.targets?e.targets():[]).map(v=>({...v,mb:Wr(v.w*v.h*v.bpp)})),p=+l.reduce((v,u)=>v+u.mb,0).toFixed(1),g=t.slice().sort((v,u)=>v-u),B=g.length?{median:+g[g.length>>1].toFixed(1),p90:+g[Math.floor(g.length*.9)].toFixed(1),n:g.length}:null,w=performance.memory?Wr(performance.memory.usedJSHeapSize):null,x=e.load?e.load():{},E=v=>x[v]===void 0?null:Math.round(x[v]-x.t0),y=o.domElement;return{build:e.build,ua:navigator.userAgent,tier:e.tier?e.tier():null,dpr:+o.getPixelRatio().toFixed(2),canvas:[y.width,y.height],css:[innerWidth,innerHeight],geometryMB:Wr(s.bytes),geometryBy:Object.fromEntries(Object.entries(s.by).sort((v,u)=>u[1]-v[1]).slice(0,12).map(([v,u])=>[v,Wr(u)])),texturesMB:Wr(f.bytes),textures:f.list.slice(0,12),targetsMB:p,targets:l,totalMB:+(Wr(s.bytes)+Wr(f.bytes)+p+(w||0)).toFixed(0),heapMB:w,frame:B,programs:(o.info.programs||[]).length,load:{fetched:E("fetched"),parsed:E("parsed"),meadow:E("meadow"),visited:E("visited"),ready:E("ready"),meadowFetched:E("meadowFetched"),meadowReady:E("meadowReady")},ready:a,lastVisit:r}};window.STATS=()=>h(!0);let d=null;if(e.overlay){d=document.createElement("pre"),d.id="stats",d.style.cssText="position:fixed;left:calc(8px + env(safe-area-inset-left,0px));top:calc(8px + env(safe-area-inset-top,0px));z-index:50;margin:0;padding:6px 8px;font:11px/1.35 ui-monospace,Menlo,monospace;color:#f4efe3;background:rgba(20,22,36,.62);border-radius:6px;pointer-events:none;white-space:pre;",document.body.appendChild(d);let m=()=>{let A=h(!1),s=A.tier||{};d.textContent=[`${A.build}  ${s.memory?"phone tier":"desktop tier"}${s.touch?" touch":""}  dpr ${A.dpr}  ${A.canvas[0]}x${A.canvas[1]}`,`gpu  geo ${A.geometryMB} + tex ${A.texturesMB} + targets ${A.targetsMB}${A.heapMB!=null?" + heap "+A.heapMB:""} = ${A.totalMB} MB`,`frame ${A.frame?A.frame.median+" ms (p90 "+A.frame.p90+")":"-"}  programs ${A.programs}${s.applied&&s.applied.length?"  ladder "+JSON.stringify(s.applied):""}`,`load  fetch ${A.load.fetched}  parse ${A.load.parsed}  build ${A.load.visited}  ready ${A.load.ready} ms  meadow ${A.load.meadowReady} ms`,A.lastVisit?`last visit: ${A.lastVisit}`:""].filter(Boolean).join(`
`)};setInterval(m,1e3),setTimeout(m,100)}return{frame(m){m>0&&m<500&&(t.push(m),t.length>240&&t.shift())},ready(){a=!0;try{localStorage.setItem(wc,"ready")}catch{}},snapshot:h}}function Qp({camera:e,grid:o,eye:n=1.8,pad:t=1.3}){let a={grid:o,boxes:[],lines:[],trunk:null,eye:n,pad:t};function r(f){let p=f.geometry.attributes.position;f.updateWorldMatrix(!0,!1);let g=new te,B=new lt().setFromObject(f),w={N:112,x0:B.min.x,z0:B.min.z,cw:(B.max.x-B.min.x)/112,ch:(B.max.z-B.min.z)/112,h:new Float32Array(12544).fill(-1e9)};for(let x=0;x<p.count;x++){g.fromBufferAttribute(p,x).applyMatrix4(f.matrixWorld);let E=Math.min(111,Math.max(0,Math.floor((g.x-w.x0)/w.cw))),v=Math.min(111,Math.max(0,Math.floor((g.z-w.z0)/w.ch)))*112+E;g.y>w.h[v]&&(w.h[v]=g.y)}for(let x=0;x<6;x++){let E=w.h.slice();for(let y=0;y<112;y++)for(let v=0;v<112;v++){let u=y*112+v;if(E[u]>-1e8)continue;let b=-1e9;for(let[C,I]of[[1,0],[-1,0],[0,1],[0,-1]]){let S=v+C,R=y+I;if(S<0||R<0||S>=112||R>=112)continue;let T=E[R*112+S];T>b&&(b=T)}b>-1e8&&(w.h[u]=b)}}for(let x=0;x<12544;x++)w.h[x]<-1e8&&(w.h[x]=0);a.grid=w}function i(f,l){let p=a.grid;if(!p)return 0;let g=(f-p.x0)/p.cw-.5,B=(l-p.z0)/p.ch-.5;if(g<-1||B<-1||g>p.N||B>p.N)return 0;let w=Math.min(p.N-2,Math.max(0,Math.floor(g))),x=Math.min(p.N-2,Math.max(0,Math.floor(B))),E=Math.min(1,Math.max(0,g-w)),y=Math.min(1,Math.max(0,B-x)),v=p.h,u=p.N,b=v[x*u+w]*(1-E)+v[x*u+w+1]*E,C=v[(x+1)*u+w]*(1-E)+v[(x+1)*u+w+1]*E;return b*(1-y)+C*y}let c=new te,h=new te;function d(f,l,p){f.updateWorldMatrix(!0,!1),f.geometry.computeBoundingBox();let g=new te;f.matrixWorld.decompose(new te,new $t,g);let B=f.geometry.boundingBox.clone();B.min.x-=l/g.x,B.max.x+=l/g.x,B.min.y-=l/g.y,B.max.y+=l/g.y,B.min.z-=l/g.z,B.max.z+=l/g.z,a.boxes.push({mat:f.matrixWorld.clone(),inv:f.matrixWorld.clone().invert(),bb:B,tag:p})}function m(f,l){f.updateWorldMatrix(!0,!1);let p=f.geometry.attributes.position,g=new te,B=[],w=0,x=0,E=-1e9;for(let T=0;T<p.count;T+=Math.max(1,Math.floor(p.count/2e3)))g.fromBufferAttribute(p,T).applyMatrix4(f.matrixWorld),B.push([g.x,g.z]),w+=g.x,x+=g.z,E=Math.max(E,g.y);w/=B.length,x/=B.length;let y=0,v=0,u=0;for(let[T,z]of B)y+=(T-w)**2,v+=(T-w)*(z-x),u+=(z-x)**2;let b=.5*Math.atan2(2*v,y-u),C=Math.cos(b),I=Math.sin(b),S=1e9,R=-1e9;for(let[T,z]of B){let k=(T-w)*C+(z-x)*I;S=Math.min(S,k),R=Math.max(R,k)}a.lines.push({ax:w+C*S,az:x+I*S,bx:w+C*R,bz:x+I*R,r:l,top:E+l})}function A(f,l){let p=f.dot(l);p<0&&f.addScaledVector(l,-p)}function s(f){let l=e.position;for(let B of a.boxes){if(c.copy(l).applyMatrix4(B.inv),!B.bb.containsPoint(c))continue;let w=[c.x-B.bb.min.x,B.bb.max.x-c.x,1/0,B.bb.max.y-c.y,c.z-B.bb.min.z,B.bb.max.z-c.z],x=0;for(let E=1;E<6;E++)w[E]<w[x]&&(x=E);x===0?c.x=B.bb.min.x:x===1?c.x=B.bb.max.x:x===3?c.y=B.bb.max.y:x===4?c.z=B.bb.min.z:c.z=B.bb.max.z,l.copy(c.applyMatrix4(B.mat)),f&&(h.set(x===0?-1:x===1?1:0,x===3?1:0,x===4?-1:x===5?1:0).transformDirection(B.mat),A(f,h))}for(let B of a.lines){if(l.y>B.top)continue;let w=B.bx-B.ax,x=B.bz-B.az,E=w*w+x*x||1,y=Math.min(1,Math.max(0,((l.x-B.ax)*w+(l.z-B.az)*x)/E)),v=l.x-(B.ax+y*w),u=l.z-(B.az+y*x),b=Math.hypot(v,u);if(b<B.r){let C=B.r/Math.max(b,1e-4);l.x=B.ax+y*w+v*C,l.z=B.az+y*x+u*C,f&&b>1e-4&&A(f,h.set(v/b,0,u/b))}}let p=a.trunk;if(p&&l.y<p.top){let B=l.x-p.x,w=l.z-p.z,x=Math.hypot(B,w);if(x<p.r){let E=p.r/Math.max(x,1e-4);l.x=p.x+B*E,l.z=p.z+w*E,f&&x>1e-4&&A(f,h.set(B/x,0,w/x))}}let g=Math.max(1.2,i(l.x,l.z)+a.eye);l.y<g&&(l.y=g,f&&f.y<0&&(f.y=0))}return{COLLIDE:a,groundY:i,registerBox:d,registerLine:m,buildGroundGrid:r,collideCamera:s}}function Rp({camera:e,controls:o,canvas:n,hud:t,stickEl:a,turnEl:r,collideCamera:i,fov0:c,touchFirst:h,onHeroKey:d,groundY:m=null,locked:A=()=>!1}){let s=t,f=0,l={on:!0,vel:new te,yaw:0,pitch:0,roll:0,lookX:0,lookY:0,drag:!1,lastX:0,lastY:0,fov0:c};function p(){let M=new te;e.getWorldDirection(M),l.pitch=Math.asin(Dt.clamp(M.y,-1,1)),l.yaw=Math.atan2(-M.x,-M.z),l.roll=0,l.vel.set(0,0,0),l.lookX=l.lookY=0}let g={f:0,r:0},B=!1;function w(){document.body.classList.contains("touch")||(document.body.classList.add("touch"),B=!0,s.setAttribute("aria-label","Drag to look around. Use the stick to move."))}let x=M=>{M.pointerId===l.dragId&&(l.drag=!1,document.body.classList.remove("dragging"))};n.addEventListener("pointerdown",M=>{if(!(A()||!l.on||M.button>1)&&(M.pointerType==="touch"&&w(),!l.drag)){l.drag=!0,l.dragId=M.pointerId,l.lastX=M.clientX,l.lastY=M.clientY,document.body.classList.add("dragging");try{n.setPointerCapture(M.pointerId)}catch{}}}),addEventListener("pointermove",M=>{if(A()||!l.on||!l.drag||M.pointerId!==l.dragId)return;let _=M.pointerType==="touch"?.003:.0016,H=U=>Math.max(-150,Math.min(150,U));l.lookX-=H(M.clientX-l.lastX)*_,l.lookY-=H(M.clientY-l.lastY)*_,l.lastX=M.clientX,l.lastY=M.clientY}),addEventListener("pointerup",x),addEventListener("pointercancel",x),n.addEventListener("lostpointercapture",x),n.addEventListener("contextmenu",M=>{M.preventDefault(),l.drag&&x({pointerId:l.dragId})});let E=a.querySelector(".knob"),y={id:-1,cx:0,cy:0,R:40};function v(M){let _=M.clientX-y.cx,H=M.clientY-y.cy,U=Math.hypot(_,H),q=Math.min(U/y.R,1),W=U>0?_/U:0,N=U>0?H/U:0,O=q<.12?0:(q-.12)/.88;g.r=W*O,g.f=-N*O,E.style.transform=`translate(${(W*q*y.R).toFixed(1)}px, ${(N*q*y.R).toFixed(1)}px)`}function u(M){M&&M.pointerId!==y.id||(y.id=-1,g.f=g.r=0,a.classList.remove("live"),E.style.transform="")}a.addEventListener("pointerdown",M=>{if(A()||y.id>=0)return;w();let _=a.getBoundingClientRect();y.cx=_.left+_.width/2,y.cy=_.top+_.height/2,y.id=M.pointerId,a.classList.add("live");try{a.setPointerCapture(M.pointerId)}catch{}v(M),M.preventDefault()}),a.addEventListener("pointermove",M=>{M.pointerId===y.id&&v(M)}),a.addEventListener("pointerup",u),a.addEventListener("pointercancel",u),a.addEventListener("lostpointercapture",u),h&&w();function b(M){if(A())return;let H=M>0&&Math.abs(l.lookX)+Math.abs(l.lookY)<1e-7&&!D()?1:1-Math.exp(-M*14),U=l.lookX*H,q=l.lookY*H;l.lookX-=U,l.lookY-=q,l.yaw+=U,l.pitch=Dt.clamp(l.pitch+q,-1.25,1.25);let W=l.yaw,N=l.pitch,O=Math.cos(N),X=l.ground&&l.ground.update(e.position,M),ee=!!(X&&X.walk),ne=ee?T.set(-Math.sin(W),0,-Math.cos(W)):T.set(-Math.sin(W)*O,Math.sin(N),-Math.cos(W)*O),oe=z.set(Math.cos(W),0,-Math.sin(W)),L=k.set(0,0,0);S.w&&L.add(ne),S.s&&L.sub(ne),S.d&&L.add(oe),S.a&&L.sub(oe),(g.f||g.r)&&L.addScaledVector(ne,g.f).addScaledVector(oe,g.r);let F=L.lengthSq()>0,J=m?m(e.position.x,e.position.z):0,j=J>.15?1-Math.min(1,Math.max(0,(e.position.y-J-6)/14)):0,K=X?X.speed:18,G=K+(Math.min(K,9)-K)*j;if(F){let Y=L.length();L.multiplyScalar(G*Math.min(Y,1)/Y)}let P=F?4:6;if(F&&(f+=M,f>=.65&&s.classList.add("used")),l.vel.lerp(L,1-Math.exp(-M*P)),!F&&l.vel.lengthSq()<1e-4&&l.vel.set(0,0,0),e.position.addScaledVector(l.vel,M),ee)l.ground.constrain(e.position,l.vel,M);else{e.position.y<1.2&&(e.position.y=1.2,l.vel.y<0&&(l.vel.y=0));let Y=e.position.x-14.5,ae=e.position.z,ie=Math.hypot(Y,ae);ie>300&&(e.position.x=14.5+Y*300/ie,e.position.z=ae*300/ie)}l.roll=0,e.rotation.set(N,W,0,"YXZ"),ee||i(l.vel),o.target.copy(e.position).addScaledVector(ne,60)}let C=new Set(["w","a","s","d"]);function I(M){return M instanceof Element&&!!M.closest('input, select, textarea, [contenteditable="true"]')}addEventListener("keydown",M=>{if(A()||M.repeat||M.isComposing||M.metaKey||M.ctrlKey||M.altKey||I(M.target))return;let _=M.key.toLowerCase();if(_==="h"){l.ground?.guiding||d();return}C.has(_)&&(S[_]=!0,s.querySelector(`[data-key="${_}"]`).classList.add("held"),M.preventDefault())}),addEventListener("keyup",M=>{let _=M.key.toLowerCase();C.has(_)&&(S[_]=!1,s.querySelector(`[data-key="${_}"]`).classList.remove("held"))});let S={w:!1,a:!1,s:!1,d:!1};function R(){for(let M in S)S[M]=!1;s.querySelectorAll(".held").forEach(M=>M.classList.remove("held")),l.drag=!1,document.body.classList.remove("dragging"),l.lookX=l.lookY=0,l.vel.set(0,0,0),u()}addEventListener("blur",R),addEventListener("focusin",M=>{I(M.target)&&R()}),addEventListener("visibilitychange",()=>{document.hidden&&R()});let T=new te,z=new te,k=new te;function Q(M){if(A()||!(S.w||S.a||S.s||S.d)||(e.getWorldDirection(T),T.y=0,T.lengthSq()<1e-6))return;T.normalize(),z.set(-T.z,0,T.x);let _=Math.max(o.getDistance(),8)*.2*M;k.set(0,0,0),S.w&&k.addScaledVector(T,_),S.s&&k.addScaledVector(T,-_),S.d&&k.addScaledVector(z,_),S.a&&k.addScaledVector(z,-_),e.position.add(k),o.target.add(k);let H=o.target.x-14.5,U=o.target.z,q=Math.hypot(H,U);if(q>260){let W=260/q,N=new te(H*(W-1),0,U*(W-1));o.target.add(N),e.position.add(N)}}function D(){return S.w||S.a||S.s||S.d||!!(g.f||g.r)||l.drag||l.vel.lengthSq()>1e-4||Math.abs(l.lookX)+Math.abs(l.lookY)>1e-4}return{FLY:l,MOVE:g,KEYS:S,syncFromCamera:p,fly:b,walk:Q,releaseMovement:R,enableTouch:w,active:D,get touchActive(){return B}}}function kp({renderer:e,q:o,touchFirst:n,dev:t,knobs:a,mirrorTarget:r,onDprChange:i,light:c=!1,hooks:h={}}){let d=n||o.get("tier")==="phone"||c;d&&(a.shadow=2048),t&&o.get("shadow")&&(a.shadow=+o.get("shadow"));let m=k=>Math.min(k,c?1:d?1.5:2),A=m(devicePixelRatio),s=()=>o.get("dpr")?Math.max(.5,Math.min(+o.get("dpr")||A,A)):A,f=s(),l=d?2e6:42e5,p=k=>{let Q=innerWidth*innerHeight*k*k;return Q>l?k*Math.sqrt(l/Q):k},g={on:!o.has("capture")&&o.get("tier")!=="full"&&!o.get("dpr"),readyAt:0,t0:performance.now(),dts:[],span:0,period:1/0,late:0,calm:0,lastDown:0,lastStepUp:0,step:0,applied:[],undo:[],ups:[],ladder:d?[{dpr:1.25},{dpr:1},{kuwHalf:!0},{shadow:1024},{shadowHold:!0}]:[{dpr:1.5},{dpr:1.25},{mirror:256},{shadow:2048},{shadow:1024},{mirrorHalf:!0},{samples:0},{bladeNear:.5},{dpr:1}]},B=1/0;function w(){e.setDrawingBufferSize(innerWidth,innerHeight,p(f)),i()}function x(k){f=k,w()}let E,y=!1;function v(){clearTimeout(E),y=!1,E=setTimeout(()=>{y=innerWidth>0&&innerHeight>0},100)}function u(){return y?(y=!1,w(),!0):!1}function b(){typeof matchMedia=="function"&&matchMedia(`(resolution: ${devicePixelRatio}dppx)`).addEventListener("change",()=>{A=m(devicePixelRatio),f=Math.min(s(),B),v(),b()},{once:!0})}b();function C(k){let Q=[];if(k.dpr!==void 0){if(k.dpr>=f)return null;let D=B;B=k.dpr,x(Math.min(f,B)),Q.push(()=>{B=D,x(Math.min(s(),B))})}if(k.mirror){let D=r();if(!D)return null;let M=D.width;D.setSize(k.mirror,k.mirror),Q.push(()=>D.setSize(M,M))}if(k.shadow){let D=a.shadow;a.shadow=Math.min(a.shadow||4096,k.shadow),Q.push(()=>{a.shadow=D})}if(k.mirrorHalf){let D=a.mirrorHalf;a.mirrorHalf=!0,Q.push(()=>{a.mirrorHalf=D})}if(k.shadowHold){let D=a.shadowHold;a.shadowHold=!0,Q.push(()=>{a.shadowHold=D})}if(k.kuwHalf&&h.kuwHalf){let D=h.kuwHalf(!0);Q.push(()=>h.kuwHalf(D))}if(k.samples!==void 0&&h.samples){let D=h.samples(k.samples);Q.push(()=>h.samples(D))}if(k.bladeNear!==void 0&&h.bladeNear){let D=h.bladeNear(k.bladeNear);Q.push(()=>h.bladeNear(D))}return g.applied.push(k),console.info("tier: "+JSON.stringify(k)+" (late frames)"),()=>{for(let D of Q)D();g.applied.splice(g.applied.lastIndexOf(k),1),console.info("tier: back from "+JSON.stringify(k))}}let I=2e3,S=1e4;function R(k){return k.sort((Q,D)=>Q-D),k[Math.floor(k.length*.1)]}if(g.on&&typeof requestAnimationFrame=="function"){let k=[],Q=0,D=performance.now(),M=_=>{let H=_-D;D=_,H>0&&H<200&&(k.push(H),Q+=H),Q>=I&&k.length>=30&&(g.period=Math.min(g.period,R(k)),k.length=0,Q=0),!g.readyAt&&performance.now()-g.t0<6e4&&requestAnimationFrame(M)};requestAnimationFrame(_=>{D=_,requestAnimationFrame(M)})}function T(k,Q,D=20){if(k>=200||(g.dts.push(k),g.span+=k,g.span<I||g.dts.length<30))return;let M=g.dts;g.dts=[],g.span=0,g.period=Math.min(g.period,R(M));let _=Math.max(1.5*g.period,D),H=0;for(let q of M)q>_&&H++;if(g.late=H/M.length,g.late>.2){if(g.calm=0,Q-g.lastDown<4e3&&g.lastStepUp<g.lastDown)return;for(;g.step<g.ladder.length;){let q=g.step++,W=C(g.ladder[q]);if(W){g.undo.push({i:q,undo:W}),g.lastDown=Q;break}}return}g.calm=g.late<.02?g.calm+I:0;let U=g.undo[g.undo.length-1];g.calm<S||!U||(g.ups[U.i]||0)>=2||(g.undo.pop(),U.undo(),g.step=U.i,g.ups[U.i]=(g.ups[U.i]||0)+1,g.calm=0,g.lastStepUp=Q)}return{memory:d,light:c,TIER:g,get dpr(){return f},fitDpr:p,applyDpr:x,tierApply:C,tierStep:T,wholeLadder:()=>{for(let k of g.ladder)C(k);g.step=g.ladder.length},requestResize:v,resizeForFrame:u,get resizePending(){return y}}}function $f(e,o){let n=e.capabilities.getMaxAnisotropy();e.capabilities.getMaxAnisotropy=()=>Math.min(o,n)}function Tp(e){let n=new Uint8Array(131072),t=30263;function a(A,s){let f=new Float32Array(A*s);for(let l=0;l<f.length;l++)t=Math.imul(t,1664525)+1013904223>>>0,f[l]=t/4294967296-.5;return(l,p)=>{let g=l*A/256,B=p*s/256,w=Math.floor(g),x=Math.floor(B),E=g-w,y=B-x,v=u=>f[u*A+w]*(1-E)+f[u*A+(w+1)%A]*E;return v(x)*(1-y)+v((x+1)%s)*y}}let r=a(256,256),i=a(108,132),c=a(36,95),h=a(21,18),d=A=>Math.min(255,Math.max(0,Math.round(127.5+255*A)));for(let A=0;A<256;A++)for(let s=0;s<256;s++){let f=2*(A*256+s),l=c(s,A);n[f]=d(.54*r(s,A)+.67*i(s,A)+.38*l),n[f+1]=d(1.08*h(s,A)+.46*l)}let m=new e.DataTexture(n,256,256,e.RGFormat);return m.wrapS=m.wrapT=e.RepeatWrapping,m.minFilter=m.magFilter=e.LinearFilter,m.needsUpdate=!0,m}function Dp({renderer:e,samples:o,halfKuwahara:n=!1}){let t=new br(2,2,{minFilter:Ao,magFilter:Ao,colorSpace:Qo,samples:o});t.depthTexture=new t0(2,2),t.depthTexture.type=Y1;let a=new za,r=new uA(-1,1,1,-1,0,1),i=new zt({defines:{FAST:1,CEL:0},uniforms:{tPaper:{value:Tp(qe)},tDiffuse:{value:t.texture},tDepth:{value:t.depthTexture},tBox:{value:null},uRes:{value:new Te(2,2)},uRadius:{value:4},uGrain:{value:.04},uMix:{value:.12},uEdge:{value:.35},uSat:{value:1.1},uCel:{value:0},uSepia:{value:.1},uTime:{value:0},uNear:{value:.5},uFar:{value:6e3}},vertexShader:`varying vec2 vUv;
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
      }`});a.add(new ke(new Qn(2,2),i));let c=n,h,d;function m(){let I=c?Ao:qn,S={type:Fo,minFilter:I,magFilter:I,depthBuffer:!1,generateMipmaps:!1};h?.dispose(),d?.dispose(),h=new br(2,2,{...S,minFilter:qn,magFilter:qn}),d=new br(2,2,S)}m();let A=new zt({glslVersion:Jc,uniforms:{tA:{value:null},uStep:{value:new Te}},vertexShader:`varying vec2 vUv;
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
      }`}),s=new zt({glslVersion:Jc,uniforms:{tA:{value:null},uStep:{value:new Te}},vertexShader:A.vertexShader,fragmentShader:`precision highp float;
      varying vec2 vUv;
      uniform sampler2D tA; uniform vec2 uStep;
      layout(location = 0) out vec4 oBox;
      void main(){
        vec4 row[5], sum = vec4(0.);
        for (int i = 0; i < 5; i++){ row[i] = texture2D(tA, vUv + float(i - 2) * uStep); sum += row[i]; }
        vec3 mean = sum.rgb * .2; float a = sum.a;
        for (int i = 0; i < 5; i++){ vec3 d = row[i].rgb - mean; a += dot(d, d); }
        oBox = vec4(mean, a * .2);
      }`}),f=new za,l=new za;f.add(new ke(new Qn(2,2),A)),l.add(new ke(new Qn(2,2),s));let p=(()=>{let I=e.getContext();return!!(I.getExtension("EXT_color_buffer_float")||I.getExtension("EXT_color_buffer_half_float"))})();p||console.warn("post: no float colour buffers - Kuwahara keeps the 100-tap loop");function g(){let I=e.getPixelRatio(),S=Math.floor(innerWidth*I),R=Math.floor(innerHeight*I);t.setSize(S,R);let T=c?.5:1;h.setSize(Math.ceil(S*T),Math.ceil(R*T)),d.setSize(h.width,h.height),i.uniforms.tDepth.value=t.depthTexture,i.uniforms.uRes.value.set(S,R)}g();let B=null,w=I=>{B=I};function x(I,S,R){i.uniforms.uNear.value=S.near,i.uniforms.uFar.value=S.far,e.setRenderTarget(t),e.render(I,S);let T=B?B(t,S):t.texture;i.uniforms.tDiffuse.value=T;let z=p&&!R.kuwLoop&&i.uniforms.uRadius.value===4&&i.uniforms.uMix.value>.001;if(z){let D=A.uniforms;D.tA.value=T,D.uStep.value.set(1/t.width,0),e.setRenderTarget(h),e.render(f,r),s.uniforms.tA.value=h.texture,s.uniforms.uStep.value.set(0,1/h.height),e.setRenderTarget(d),e.render(l,r),i.uniforms.tBox.value=d.texture}let k=i.defines,Q=i.uniforms.uCel.value>.001?1:0;(k.FAST!==+z||k.CEL!==Q)&&(k.FAST=+z,k.CEL=Q,i.needsUpdate=!0),e.setRenderTarget(null),e.render(a,r)}async function E(I,S,R=null,T=[]){let z=e.getRenderTarget(),k=I.fog;try{e.setRenderTarget(t);let Q=R?e.compileAsync(y(R),S,I):e.compileAsync(I,S),D=null;try{I.fog=null,D=T.length&&e.compileAsync(y(T),S,I)}finally{I.fog=k}let M=p&&Promise.all([f,l].map(H=>e.compileAsync(H,r)));e.setRenderTarget(null),i.defines.FAST=+p;let _=e.compileAsync(a,r);await Promise.all([Q,D,M,_])}finally{e.setRenderTarget(z)}}let y=I=>({traverse:S=>I.forEach(S),traverseVisible(){}});function v(I,S,R){let T=e.getRenderTarget();try{e.setRenderTarget(t),e.compile(y([I]),R,S)}finally{e.setRenderTarget(T)}}function u(I){t.samples!==I&&(t.samples=I,t.dispose())}function b(I){c!==!!I&&(c=!!I,m(),g())}return{material:i,resize:g,render:x,setDay:w,prepare:E,prepareOne:v,targets:()=>[{name:"painterly "+t.samples+"x",w:t.width,h:t.height,bpp:8*(t.samples+1)},{name:"kuwahara",w:h.width,h:h.height,bpp:16}],setSamples:u,setKuwaharaHalf:b,get kuwaharaHalf(){return c},get samples(){return t.samples},get target(){return t}}}function Ec(e,o,n){let t=Math.max(0,Math.min(1,(n-e)/(o-e)));return t*t*(3-2*t)}function zp(e,o){let n=e?.uniforms?.uGroundBox?.value;if(!n)return 0;let t=Math.max(n.x-o.x,0,o.x-n.x-n.z),a=Math.max(n.y-o.z,0,o.z-n.y-n.w),r=Math.hypot(t,a);return r<=8?1:1-Ec(8,32,r)*(1-Ec(.06,.16,(o.y-.02)/r))}function _p(e,o,n,t){let a=e?.tex?.image,r=e?.uniforms?.uGroundBox?.value;if(!a?.data||!r||o.y>10||o.y<.5)return n;let{width:i,height:c,data:h}=a,d=(o.x-r.x)*i/r.z-1,m=(o.z-r.y)*c/r.w-1;if(!(d>=-.5&&m>=-.5&&d<i-1&&m<c-1))return n;let A=Math.max(0,d),s=Math.max(0,m),f=Math.floor(A),l=Math.floor(s),p=A-f,g=s-l,B=4*(f+l*i)+3,w=B+4*i,x=h[B]+(h[B+4]-h[B])*p,E=h[w]+(h[w+4]-h[w])*p,y=8-(x+(E-x)*g)*(16/255),v=Ec(2.9,6.3,y)*(1-Ec(5.5,10,o.y));return n+(Math.min(t?.085:.13,n)-n)*v}var Di=class e extends ke{constructor(o,n={}){super(o),this.isReflector=!0,this.type="Reflector",this.camera=new Zi;let t=this,a=n.color!==void 0?new tt(n.color):new tt(8355711),r=n.textureWidth||512,i=n.textureHeight||512,c=n.clipBias||0,h=n.shader||e.ReflectorShader,d=n.multisample!==void 0?n.multisample:4,m=new e0,A=new te,s=new te,f=new te,l=new je,p=new te(0,0,-1),g=new xt,B=new te,w=new te,x=new xt,E=new je,y=new je,v=this.camera,u=new br(r,i,{samples:d,type:Fo}),b=new je;this.projectionInverse=b,n.soft&&(u.texture.generateMipmaps=!0,u.texture.minFilter=Xi,u.depthTexture=new t0(r,i));let C=new zt({name:h.name!==void 0?h.name:"unspecified",uniforms:AA.clone(h.uniforms),fragmentShader:h.fragmentShader,vertexShader:h.vertexShader});C.uniforms.tDiffuse.value=u.texture,C.uniforms.color.value=a,C.uniforms.textureMatrix.value=E,this.material=C,this.onBeforeRender=function(I,S,R){if(t.holdAll&&!t.holdDirection||(s.setFromMatrixPosition(t.matrixWorld),f.setFromMatrixPosition(R.matrixWorld),l.extractRotation(t.matrixWorld),A.set(0,0,1),A.applyMatrix4(l),B.subVectors(s,f),B.dot(A)>0))return;if(B.reflect(A).negate(),B.add(s),l.extractRotation(R.matrixWorld),p.set(0,0,-1),p.applyMatrix4(l),p.add(f),w.subVectors(s,p),w.reflect(A).negate(),w.add(s),v.position.copy(B),t.holdAll){v.updateMatrixWorld(),E.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),E.multiply(y),E.multiply(v.matrixWorldInverse),E.multiply(t.matrixWorld);return}if(v.up.set(0,1,0),v.up.applyMatrix4(l),v.up.reflect(A),v.lookAt(w),v.far=R.far,v.updateMatrixWorld(),v.projectionMatrix.copy(R.projectionMatrix),v.projectionMatrix.elements[8]*=-1,t.margin>1){let M=v.projectionMatrix.elements,_=t.margin;M[0]/=_,M[5]/=_,M[8]/=_,M[9]/=_}{let M=v.projectionMatrix.elements,_=M[14]/(M[10]-1),H=6e4;M[10]=-(H+_)/(H-_),M[14]=-2*H*_/(H-_)}y.copy(v.projectionMatrix),E.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),E.multiply(v.projectionMatrix),E.multiply(v.matrixWorldInverse),E.multiply(t.matrixWorld),m.setFromNormalAndCoplanarPoint(A,s),m.applyMatrix4(v.matrixWorldInverse),g.set(m.normal.x,m.normal.y,m.normal.z,m.constant);let T=v.projectionMatrix;if(x.x=(Math.sign(g.x)+T.elements[8])/T.elements[0],x.y=(Math.sign(g.y)+T.elements[9])/T.elements[5],x.z=-1,x.w=(1+T.elements[10])/T.elements[14],g.multiplyScalar(2/g.dot(x)),T.elements[2]=g.x,T.elements[6]=g.y,T.elements[10]=g.z+1-c,T.elements[14]=g.w,t.holdTexture)return;b.copy(T).invert(),t.visible=!1;let z=I.getRenderTarget(),k=I.xr.enabled,Q=I.shadowMap.autoUpdate;I.xr.enabled=!1,I.shadowMap.autoUpdate=!1,I.setRenderTarget(u),I.state.buffers.depth.setMask(!0),I.autoClear===!1&&I.clear(),I.render(S,v),I.xr.enabled=k,I.shadowMap.autoUpdate=Q,I.setRenderTarget(z);let D=R.viewport;D!==void 0&&I.state.viewport(D),t.visible=!0},this.getRenderTarget=function(){return u},this.dispose=function(){u.dispose(),t.material.dispose()}}};Di.ReflectorShader={name:"ReflectorShader",uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null}},vertexShader:`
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

		}`};function Lp(e){let o=null,n=!1,t=!1,a=!1,r=0,i=e.ANY_SAMPLES_PASSED_CONSERVATIVE;return{update(c){return c||(t=a=!1,r=0),o&&!n&&e.getQueryParameter(o,e.QUERY_RESULT_AVAILABLE)&&(a=t&&!e.getQueryParameter(o,e.QUERY_RESULT),e.deleteQuery(o),o=null),a},begin(c){o||c<r||!e.createQuery||e.isContextLost()||(o=e.createQuery(),o&&(t=n=!0,e.beginQuery(i,o),r=c+(a?75:240)))},end(){n&&(e.endQuery(i),n=!1)}}}function Fp(e,o,n,t,a=!1){return e&&n>=0&&n<(o?330:a?125:t?63:32)}function Hp({renderer:e,camera:o,scene:n,memoryTier:t,time:a,shadow:r,boatWaterline:i,sun:c,dev:h=[],ground:d=null,mirror:{MIRROR:m,MIRROR_KEEP:A,LOD:s,knobs:f,applyBladeLod:l,skip:p=[],leaf:g=null,holdFrame:B=null,lods:w=null}}){let x=new Di(new n0(2620,72),{clipBias:0,textureWidth:512,textureHeight:512,color:16777215,soft:!0,multisample:t&&!(typeof location<"u"&&/[?&]mmsaa=4/.test(location.search))?0:4});x.margin=t?1.12:1;{let Q=e.getContext();!Q.getExtension("EXT_color_buffer_float")&&!Q.getExtension("EXT_color_buffer_half_float")&&(x.getRenderTarget().texture.type=uo)}x.rotation.x=-Math.PI/2,x.position.set(14.5,.02,0);let E=x.material;E.uniforms.uTime=a,E.uniforms.uAway={value:0},Object.assign(E.uniforms,{uShMatrix:r.matrix,uShMap:r.map,uShSize:r.size,uShOn:r.on,uShLite:r.lite}),E.uniforms.uBoatPointCount={value:0},E.uniforms.uBoatPlanes={value:Array.from({length:32},()=>new te)},E.uniforms.uBoatCenter={value:new Te},i.then(Q=>{oy(Q).forEach((D,M)=>E.uniforms.uBoatPlanes.value[M].set(...D)),E.uniforms.uBoatCenter.value.set(...Q.center),E.uniforms.uBoatPointCount.value=Q.polygon.length}).catch(Q=>console.error(Q));let y=x.getRenderTarget(),v=Lp(e.getContext()),u=-1/0;Object.assign(E.uniforms,{tMirrorDepth:{value:y.depthTexture},uMirrorProjInv:{value:x.projectionInverse},uMirrorRad:{value:new Te(1,1)},uMirrorSize:{value:new Te(y.width,y.height)},uSoft:{value:new Te(.008,1)}}),E.uniforms.uSun=c;let b=Array.from({length:6},()=>new xt(0,0,0,0));E.uniforms.uRip={value:b},E.uniforms.uGlitter={value:new xt(.1,1.05,.14,.78)},Object.assign(E.uniforms,{uBoatAxis:Et.axis,uBoatHeave:Et.heave,uBoatRoll:Et.roll,uBoatPitch:Et.pitch}),E.uniforms.uCamF={value:new Te(0,-1)},E.uniforms.uVfov={value:Dt.degToRad(o.fov)},E.uniforms.uCamPitch={value:0},d&&Object.assign(E.uniforms,d.uniforms,{uBedTile:Mr.bed}),t&&(E.defines=Object.assign(E.defines||{},{CHEAP_WATER:""}));for(let Q of h)E.defines=Object.assign(E.defines||{},{["WDEV_"+Q.toUpperCase()]:""});x.updateMatrixWorld(!0),E.uniforms.uSeaWorldInverse={value:x.matrixWorld.clone().invert()},E.polygonOffset=!1,d&&(E.blending=W1,E.blendSrcAlpha=U1,E.blendDstAlpha=q1),E.vertexShader=`
    uniform mat4 uShMatrix; varying vec4 vShCoord;
    varying vec4 vWaterShadow;
    ${d?"uniform vec4 uGroundBox; uniform vec2 uShSize;":""}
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
      ${d?`



      vec2 halfGrid=.5*uGroundBox.zw, mid=uGroundBox.xy+halfGrid;
      vec2 centre=(uShMatrix*vec4(mid.x,15.,mid.y,1.)).xy;
      vec2 radius=abs(uShMatrix[0].xy)*halfGrid.x+abs(uShMatrix[2].xy)*halfGrid.y+abs(uShMatrix[1].xy)*17.;
      radius+=vec2(1.52/${(2*qo.half).toFixed(1)})+1.1/max(vec2(1.),uShSize);
      vWaterShadow=vec4(max(vec2(0.),centre-radius),min(vec2(1.),centre+radius));`:"vWaterShadow=vec4(0.,0.,1.,1.);"}
      gl_Position = projectionMatrix * viewMatrix * wp;
    }`,E.fragmentShader=`
    ${Bo}
    ${d?`#define WATER_GROUND
`+ar+TA:""}
    ${Ku}
    ${vl}
    uniform sampler2D tDiffuse;
    uniform sampler2D tMirrorDepth;
    uniform mat4 uShMatrix;
    ${fi}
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
      gl_FragColor = vec4(srgb2lin(col), (1.-transmission)*(1.-uAway*(1.-smoothstep(14.,30.,length(toP.xz)))));
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
    }`;{let Q=x.onBeforeRender,D=new lo,M=new je,_=[];x.drawMirror=function(...U){if(f.noMirror)return;let q=f.mirrorHoldMode!=="texture";x.holdAll=I&&q,x.holdDirection=f.mirrorHoldMode==="direction",x.holdTexture=I&&!q;let W=()=>{Q.apply(this,U);let ee=x.camera.projectionMatrix.elements;E.uniforms.uMirrorRad.value.set(ee[0]/2,ee[5]/2),E.uniforms.uMirrorSize.value.set(y.width,y.height)};if(I){(!x.holdAll||x.holdDirection)&&W();return}S.copy(o.matrixWorld),R.copy(o.projectionMatrix),u=performance.now(),w&&w.mirror(),m.value=1;let N=r.lite.value;N&&f.mirrorPlain!==!1&&(r.lite.value=2);let O=A.value;f.mirrorKeep===void 0&&(A.value=_p(d,o.position,O,t));let X=f.mirrorKeep===void 0?zp(d,o.position):0;l(o,A.value,s.value>=.5,f.lodRangeOff,!0,X),g&&g.mirror();for(let ee of p)_.push(ee.visible),ee.visible=!1;try{W()}finally{m.value=0,r.lite.value=N,A.value=O;for(let ee=p.length-1;ee>=0;ee--)p[ee].visible=_.pop();g&&g.main(),w&&w.main(),l(o,1,s.value>=.5,f.lodRangeOff)}};let H=n.onAfterShadows;n.onAfterShadows=function(U,q,W){H&&H.apply(this,arguments),!(W!==o||!x.visible)&&(M.multiplyMatrices(W.projectionMatrix,W.matrixWorldInverse),D.setFromProjectionMatrix(M),(!x.frustumCulled||D.intersectsObject(x))&&x.drawMirror(U,q,W))},x.onBeforeRender=function(U,q,W){W===o&&v.begin(performance.now())},x.onAfterRender=function(U,q,W){W===o&&v.end()}}x.renderOrder=1,n.add(x);let C=new te,I=!1,S=new je,R=new je,T=()=>f.mirrorHold!==void 0&&f.mirrorHold!==null?!!f.mirrorHold:(f.mirrorHalf!==void 0?f.mirrorHalf:t)&&!f.mirrorEveryFrame&&!!(B?B():(z++&1)===1),z=0;function k(Q,D,M=!1,_=null){let H=_?Math.hypot(Q.position.x-_.x,Q.position.z-_.z):1/0,U=M?0:Dt.smoothstep(H,3.2,6.4);D.value=x.position.y=.02+U*(sd(E.uniforms.uTime.value)-.02),x.updateMatrixWorld(),E.uniforms.uSeaWorldInverse.value.copy(x.matrixWorld).invert(),Q.updateWorldMatrix(!0,!1);let q=S.equals(Q.matrixWorld)&&R.equals(Q.projectionMatrix),W=v.update(q),N=performance.now()-u;f.mirrorHold!=null||f.mirrorEveryFrame||f.mirrorHalf===!1?I=T()&&(f.mirrorHold!=null||q):I=Fp(q,W,N,t,T()),!(I&&f.mirrorHoldMode!=="texture")&&(Q.getWorldDirection(C),x.material.uniforms.uCamPitch.value=Math.min(Math.max(-C.y,0),1),x.material.uniforms.uVfov.value=Dt.degToRad(Q.fov),C.y=0,C.lengthSq()>1e-6&&(C.normalize(),x.material.uniforms.uCamF.value.set(C.x,C.z)))}return{mesh:x,updateCamera:k,ripples:b}}function oy({polygon:e,center:o}){return e.map(([n,t],a)=>{let[r,i]=e[(a+1)%e.length],c=Math.hypot(r-n,i-t);if(!c)return[0,0,1];let h=(i-t)/c,d=(n-r)/c;return[h,d,h*(n-o[0])+d*(t-o[1])]})}var bc=.008333333333333333,Zf=e=>{let o=Math.sin(e*127.1+37.7)*43758.5453;return o-Math.floor(o)};function Np(e,o,n,t){return{d:[0,0],v:[0,0],a:[0,0],w:2*Math.PI*e,damping:o,drag:n,stiffening:t}}function Gp(){return{remainder:0,trunk:Np(.29,.38,.45,1.8),branches:Array.from({length:6},(e,o)=>Np(.53+.3*Zf(o),.3+.12*Zf(o+9),.95+.35*Zf(o+3),2.2))}}function Pp(e,o,n,t){let a=Math.hypot(...o),r=e.drag*a/(1+a*a/36),i=e.w*e.w*(1+e.stiffening*(e.d[0]**2+e.d[1]**2));for(let c=0;c<2;c++)e.a[c]=r*o[c]-i*e.d[c]-2*e.damping*e.w*e.v[c]-.24*(n?.[c]||0),e.v[c]+=e.a[c]*t,e.d[c]+=e.v[c]*t}function Op(e,o,n,t){if(!(!Number.isFinite(o)||o<=0))for(e.remainder+=Math.min(o,.1);e.remainder+1e-10>=bc;)Pp(e.trunk,n,null,bc),e.branches.forEach((a,r)=>Pp(a,t[r],e.trunk.a,bc)),e.remainder-=bc}var zi={centers:[[28.627,9.169,-3.422],[29.807,11.739,-3.172],[30.407,10.414,-3.072],[32.167,10.289,-3.572],[31.942,8.319,-2.247],[33.517,13.904,-2.997]],radii:[[2.115,1.411,1.964],[2.037,1.334,1.479],[1.698,1.601,3.128],[1.271,1.77,2.013],[2.313,.917,1.503],[1.833,1.882,1.164]],right:[1,0,0],depth:[0,0,1]};function Wp({wind:e,collide:o}){let n={base:3,height:17,cx:24,cz:3,tmp:new Te,bbox:null,dynamics:Gp(),uTrunk:{value:new Te},uBranch:{value:Array.from({length:6},()=>new Te)},uBase:{value:3},uHeight:{value:17},uFlutter:{value:0},uCentre:{value:new Te},uWidth:{value:12},init(h){this.bbox?this.bbox.union(h):this.bbox=h.clone(),h=this.bbox,this.base=h.min.y,this.height=h.max.y-h.min.y,this.cx=(h.min.x+h.max.x)/2,this.cz=(h.min.z+h.max.z)/2,this.uBase.value=this.base,this.uHeight.value=this.height,this.uCentre.value.set(this.cx,this.cz),this.uWidth.value=Math.max(h.max.x-h.min.x,h.max.z-h.min.z),o.trunk&&(o.trunk.top=this.base+.55*this.height)},step(h){let d=e();d.at(this.cx,this.base+this.height*.78,this.cz,this.tmp);let m=this.tmp.toArray();this.uFlutter.value=this.tmp.length();let A=Array.from({length:6},(s,f)=>{let l=f*2.39996323;return d.at(this.cx+Math.cos(l)*this.uWidth.value*.3,this.base+this.height*(.42+f*.095),this.cz+Math.sin(l)*this.uWidth.value*.3,this.tmp),this.tmp.toArray()});Op(this.dynamics,h,m,A),this.uTrunk.value.fromArray(this.dynamics.trunk.d),this.uBranch.value.forEach((s,f)=>s.fromArray(this.dynamics.branches[f].d))}},t={centers:{value:zi.centers.map(h=>new te(h[0],h[1],h[2]))},radii:{value:zi.radii.map(h=>new te(...h))},right:{value:new te(...zi.right)},depth:{value:new te(...zi.depth)}},a=`#include <map_fragment>
    float leafChroma = max(diffuseColor.r,max(diffuseColor.g,diffuseColor.b))
                     - min(diffuseColor.r,min(diffuseColor.g,diffuseColor.b));
    diffuseColor.a *= smoothstep(.026,.050,leafChroma);



    float leafFoot = fwidth(vMapUv.x) * 1254.0;
    diffuseColor.a *= clamp(1.0 + 0.6 * log2(max(leafFoot, 1.0)), 1.0, 3.0);`;function r(h){if(h&&h.isCompressedTexture){h.userData.bled=!0;return}if(!h||!h.image||h.userData.bled)return;let d=performance.now(),m=h.image.width,A=h.image.height,s=document.createElement("canvas");s.width=m,s.height=A;let f=s.getContext("2d",{willReadFrequently:!0});f.drawImage(h.image,0,0);let l=f.getImageData(0,0,m,A),p=l.data,g=m*A,B=new Float32Array(g),w=0,x=0,E=0,y=0;for(let I=0;I<g;I++){let S=p[I*4],R=p[I*4+1],T=p[I*4+2],z=(Math.max(S,R,T)-Math.min(S,R,T))/255,k=Math.min(Math.max((z-.05)/.07,0),1),Q=k*k*(3-2*k);B[I]=Q,Q>.95&&(w+=S,x+=R,E+=T,y++)}let v=w/Math.max(y,1),u=x/Math.max(y,1),b=E/Math.max(y,1),C=228;for(let I=0;I<g;I++){let S=B[I],R=I*4;if(S<.5)p[R]=v,p[R+1]=u,p[R+2]=b;else if(S<1)for(let T=0;T<3;T++)p[R+T]=Math.min(255,Math.max(0,(p[R+T]-(1-S)*C)/S));p[R+3]=Math.round(S*255)}f.putImageData(l,0,0),h.image=s,h.needsUpdate=!0,h.userData.bled=!0,console.info(`leaf atlas: ${y} leaf texels of ${g}, backdrop -> (${v|0},${u|0},${b|0}), ${(performance.now()-d).toFixed(0)} ms`)}return{Tree:n,TREE_VOLUME:t,LEAF_CUTOUT:a,BARK_DECL:`attribute float _girth; attribute vec3 _grain; varying float vGirth;
#define WOOD_REST (_girth > 0. ? _grain : position)
`,bleedLeafAtlas:r,BARK_GIRTH:`
 vGirth = _girth > 0. ? _girth : 1.;
`}}function Up({scene:e,oilSun:o,plasterLive:n,visibleSunOn:t,shadow:a,knobs:r}){let i=new Yt,c={base:new te(-.84,-.242,-.485).normalize(),light:null,t:.5};{let s=new CA("#ffedd2",.55);s.castShadow=!0,s.shadow.mapSize.set(4096,4096);let f=s.shadow.camera;f.left=-qo.half,f.right=qo.half,f.top=qo.half,f.bottom=-qo.half,f.near=qo.near,f.far=qo.far,s.shadow.bias=-8e-5,s.shadow.normalBias=.055;let l=new Da;l.position.set(8,2,0),i.add(l),s.target=l,i.add(s),i.add(new IA("#f4f2e8","#aeb492",.45)),c.light=s,h(.5)}function h(s){c.t=s;let f=(s-.5)*Math.PI*.85,l=c.base.clone().applyAxisAngle(new te(0,1,0),f);o.value.copy(l).negate(),c.light.position.copy(l.multiplyScalar(-420)).add(c.light.target.position)}function d(s){n.value=s?1:0,t.value=s?1:0,s?e.add(i):e.remove(i)}function m(){if(!c.light)return;let s=r.shadow||4096;if(s!==c.light.shadow.mapSize.x){c.light.shadow.mapSize.set(s,s),c.light.shadow.map&&(c.light.shadow.map.dispose(),c.light.shadow.map=null);let f=4096/s;c.light.shadow.bias=-8e-5*f,c.light.shadow.normalBias=.055*f}}function A(){c.light&&(c.light.shadow.map&&(a.map.value=c.light.shadow.map.texture,a.matrix.value.copy(c.light.shadow.matrix),a.size.value.copy(c.light.shadow.mapSize)),a.on.value=i.parent===e&&c.light.shadow.map?a.strength??1:0)}return{SUN:c,sunRig:i,placeSun:h,setLiveLight:d,updateShadowMapSize:m,updateShadowUniforms:A}}var Bc=e=>e.userData.castIndex||e.geometry.index;function qp({renderer:e,light:o,knobs:n}){let t=e.shadowMap,a=t.render,r=e.getContext(),i=new Yt,c=new WeakSet,h=new WeakMap,d=[],m=[],A=[],s=[],f=[],l=[],p=null,g=!0,B=[],w=new Zt,x=new te,E=new je,y=new te,v=!0,u=null,b=2,C=.1,I=3;function S(O,X,ee,ne,oe=!1){let L=O.geometry;if(!L||O.isInstancedMesh||O.isBatchedMesh||O.isSkinnedMesh||O.morphTargetInfluences||(!L.boundingSphere&&L.attributes.position?.array&&L.computeBoundingSphere(),!L.boundingSphere||!isFinite(L.boundingSphere.radius)||!X.camera.isOrthographicCamera))return null;w.copy(L.boundingSphere).applyMatrix4(O.matrixWorld);let F=X.camera,J=ee*F.zoom/(F.right-F.left),j=ne*F.zoom/(F.top-F.bottom),K=L.attributes._flower_root&&L.attributes.flowerWind?.normalized,G=K||oe&&!O.customDepthMaterial?.52:b+C*w.radius,P,Y;if((K||oe)&&L.boundingBox&&!L.boundingBox.isEmpty()){E.multiplyMatrices(X.matrix,O.matrixWorld);let Ae=E.elements;L.boundingBox.getCenter(x).applyMatrix4(E),L.boundingBox.getSize(y).multiplyScalar(.5),P=(Math.abs(Ae[0])*y.x+Math.abs(Ae[4])*y.y+Math.abs(Ae[8])*y.z)*ee+G*J,Y=(Math.abs(Ae[1])*y.x+Math.abs(Ae[5])*y.y+Math.abs(Ae[9])*y.z)*ne+G*j}else x.copy(w.center).applyMatrix4(X.matrix),P=(w.radius+G)*J,Y=(w.radius+G)*j;let ae=Math.max(0,Math.floor(x.x*ee-P)-I),ie=Math.min(ee,Math.ceil(x.x*ee+P)+I),re=Math.max(0,Math.floor(x.y*ne-Y)-I),fe=Math.min(ne,Math.ceil(x.y*ne+Y)+I);return isFinite(ae+re+ie+fe)?ie>ae&&fe>re?[ae,re,ie,fe]:[0,0,0,0]:null}let R=O=>(O[2]-O[0])*(O[3]-O[1]);function T(O,X){O[0]=Math.min(O[0],X[0]),O[1]=Math.min(O[1],X[1]),O[2]=Math.max(O[2],X[2]),O[3]=Math.max(O[3],X[3])}function z(O,X){if(!B.length)return 0;if(B.length===1)return R(B[0])/(O*X);let ee=B[0].slice(),ne=0;for(let oe of B)T(ee,oe),ne+=R(oe);return B.length>1&&R(ee)<=ne&&(B.length=1,B[0]=ee,ne=R(ee)),ne/(O*X)}let k={builds:0,reason:"",staticCasters:0,dynamicCasters:0,build:{tris:0,calls:0},frame:{tris:0,calls:0}},Q=()=>{},D=O=>!!(O.userData.shadowDynamic||O.customDepthMaterial&&!O.userData.shadowStatic||O.isSkinnedMesh||O.morphTargetInfluences||c.has(O));function M(O){d.length=m.length=s.length=f.length=0;let X=o.shadow;f.push(X.mapSize.x,X.mapSize.y);for(let ee of X.matrix.elements)f.push(ee);O.traverseVisible(ee=>{if(!ee.castShadow||!(ee.isMesh||ee.isLine||ee.isPoints))return;let ne=h.get(ee);if(ne&&!c.has(ee)&&!ee.matrixWorld.equals(ne.matrix)&&c.add(ee),D(ee)){s.push(ee);return}d.push(ee);let oe=ee.geometry,L=Array.isArray(ee.material)?ee.material:[ee.material];ne&&ne.index!==Bc(ee)&&m.push(ee),f.push(ee,oe,oe.drawRange.start,oe.drawRange.count,ee.frustumCulled,ee.customDepthMaterial);for(let F of L)f.push(F,F.visible,F.side,F.shadowSide,F.alphaTest,F.map,F.alphaMap)}),k.staticCasters=d.length,k.dynamicCasters=s.length}let _=O=>O.isMesh&&!O.isInstancedMesh&&!O.isBatchedMesh&&!Array.isArray(O.material)&&!O.material.displacementMap&&(!O.customDepthMaterial||O.customDepthMaterial.userData.warped);function H(O,X,ee){let ne=null;for(let oe of m){let L=oe.userData.lod,F=h.get(oe).index,J=Bc(oe);if(!_(oe)||!L||!L.far||!(F===L.far&&J===L.near||F===L.near&&J===L.far))return null;let j=S(oe,O,X,ee,!0);if(!j||!R(j))return null;ne?T(ne,j):ne=j}return ne&&R(ne)<.5*X*ee?ne:null}let U=()=>{if(f.length!==l.length)return!0;for(let O=0;O<f.length;O++)if(f[O]!==l[O])return!0;return!1},q=(O,X)=>{let ee=new br(O,X,{minFilter:qn,magFilter:qn});return ee.texture.name="sun.shadowCache",ee},W=(O,X)=>{let ee=e.info.render,ne=ee.triangles,oe=ee.calls;O(),X.tris=ee.triangles-ne,X.calls=ee.calls-oe};return t.render=function(O,X,ee){let ne=n.shadowCache===!1||this.type===P1;if(ne&&p&&(p.dispose(),p=null,l.length=0),ne||!this.enabled||!this.autoUpdate&&!this.needsUpdate||O.length!==1||O[0]!==o)return a.call(this,O,X,ee);let oe=o.shadow,L=oe.mapSize.x,F=oe.mapSize.y,J=e.getRenderTarget(),j=e.getActiveCubeFace(),K=e.getActiveMipmapLevel();if(oe.map||(oe.map=q(L,F),oe.map.texture.name=o.name+".shadowMap",oe.camera.updateProjectionMatrix()),oe.updateMatrices(o),(!p||p.width!==L||p.height!==F)&&(p&&p.dispose(),p=q(L,F),g=!0,k.reason="size"),M(X),U()&&(g=!0,k.reason=k.reason||"casters"),g||m.length){let re=g||n.shadowPartial===!1?null:H(oe,L,F);if(re){let[Ae,Be,ye,xe]=re;p.scissor.set(Ae,Be,ye-Ae,xe-Be),p.scissorTest=!0;for(let Ie of d){let Ee=_(Ie)&&S(Ie,oe,L,F,!0);Ee&&(Ee[0]>=ye||Ee[1]>=xe||Ee[2]<=Ae||Ee[3]<=Be)&&A.push(Ie)}}let fe=oe.map;oe.map=p;for(let Ae of s)Ae.castShadow=!1;for(let Ae of A)Ae.castShadow=!1;try{this.needsUpdate=!0,W(()=>a.call(this,O,X,ee),k.build)}finally{for(let Ae of s)Ae.castShadow=!0;for(let Ae of A)Ae.castShadow=!0;A.length=0,oe.map=fe,p.scissorTest=!1}for(let Ae of d){let Be=h.get(Ae);Be?(Be.matrix.copy(Ae.matrixWorld),Be.index=Bc(Ae)):h.set(Ae,{matrix:Ae.matrixWorld.clone(),index:Bc(Ae)})}l.length=0;for(let Ae of f)l.push(Ae);g=!1,k.builds++,k.builtAt=performance.now(),k.lastReason=k.reason||"indices",k.reason="",re?B.push(re):v=!0}let G=v||n.shadowPartial===!1||oe.map!==u?1:z(L,F),P=G>.5;u=oe.map,k.copied=P?1:G,e.setRenderTarget(oe.map);let Y=e.properties,ae=e.state;if(ae.setScissorTest(!1),ae.bindFramebuffer(r.READ_FRAMEBUFFER,Y.get(p).__webglFramebuffer),ae.bindFramebuffer(r.DRAW_FRAMEBUFFER,Y.get(oe.map).__webglFramebuffer),P)r.blitFramebuffer(0,0,L,F,0,0,L,F,r.COLOR_BUFFER_BIT|r.DEPTH_BUFFER_BIT,r.NEAREST);else for(let re of B)r.blitFramebuffer(re[0],re[1],re[2],re[3],re[0],re[1],re[2],re[3],r.COLOR_BUFFER_BIT|r.DEPTH_BUFFER_BIT,r.NEAREST);ae.bindFramebuffer(r.READ_FRAMEBUFFER,null),ae.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),B.length=0,v=!1;for(let re of s){let fe=S(re,oe,L,F);if(!fe){v=!0;break}R(fe)&&B.push(fe)}i.children=s;let ie=e.clear;e.clear=Q;try{this.needsUpdate=!0,W(()=>a.call(this,O,i,ee),k.frame)}finally{e.clear=ie,i.children=[]}e.setRenderTarget(J,j,K),this.needsUpdate=!1},{stats:k,invalidate:(O="invalidate")=>{g=!0,k.reason=O},get cache(){return p}}}function Vp(e,o,n){if(!n.bbox||o.x<=0||!e.isPerspectiveCamera)return!1;let t=e.projectionMatrix.elements;if(!(t[0]>0&&t[5]>0)||t[1]||t[4])return!1;e.updateWorldMatrix(!0,!1);let a=e.matrixWorld.elements,r=a[0]/t[0],i=a[4]/t[5];if(!(-a[8]+r*t[8]+i*t[9]>Math.abs(r)+Math.abs(i)))return!1;let h=0;for(let m of n.uBranch.value)h=Math.max(h,m.length());let d=5+2*n.uTrunk.value.length()+4*h;return a[12]>n.bbox.max.x+d}var Kp={type:"change"},e1={type:"start"},Yp={type:"end"},Ic=new $i,jp=new e0,ry=Math.cos(70*Dt.DEG2RAD),Cc=class extends iA{constructor(o,n){super(),this.object=o,this.domElement=n,this.domElement.style.touchAction="none",this.enabled=!0,this.target=new te,this.cursor=new te,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Vr.ROTATE,MIDDLE:Vr.DOLLY,RIGHT:Vr.PAN},this.touches={ONE:Kr.ROTATE,TWO:Kr.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this.getPolarAngle=function(){return c.phi},this.getAzimuthalAngle=function(){return c.theta},this.getDistance=function(){return this.object.position.distanceTo(this.target)},this.listenToKeyEvents=function($){$.addEventListener("keydown",ce),this._domElementKeyEvents=$},this.stopListenToKeyEvents=function(){this._domElementKeyEvents.removeEventListener("keydown",ce),this._domElementKeyEvents=null},this.saveState=function(){t.target0.copy(t.target),t.position0.copy(t.object.position),t.zoom0=t.object.zoom},this.reset=function(){t.target.copy(t.target0),t.object.position.copy(t.position0),t.object.zoom=t.zoom0,t.object.updateProjectionMatrix(),t.dispatchEvent(Kp),t.update(),r=a.NONE},this.update=(function(){let $=new te,pe=new $t().setFromUnitVectors(o.up,new te(0,1,0)),Ce=pe.clone().invert(),Oe=new te,ze=new $t,ht=new te,rt=2*Math.PI;return function(mt=null){let it=t.object.position;$.copy(it).sub(t.target),$.applyQuaternion(pe),c.setFromVector3($),t.autoRotate&&r===a.NONE&&R(I(mt)),t.enableDamping?(c.theta+=h.theta*t.dampingFactor,c.phi+=h.phi*t.dampingFactor):(c.theta+=h.theta,c.phi+=h.phi);let Mt=t.minAzimuthAngle,Gt=t.maxAzimuthAngle;isFinite(Mt)&&isFinite(Gt)&&(Mt<-Math.PI?Mt+=rt:Mt>Math.PI&&(Mt-=rt),Gt<-Math.PI?Gt+=rt:Gt>Math.PI&&(Gt-=rt),Mt<=Gt?c.theta=Math.max(Mt,Math.min(Gt,c.theta)):c.theta=c.theta>(Mt+Gt)/2?Math.max(Mt,c.theta):Math.min(Gt,c.theta)),c.phi=Math.max(t.minPolarAngle,Math.min(t.maxPolarAngle,c.phi)),c.makeSafe(),t.enableDamping===!0?t.target.addScaledVector(m,t.dampingFactor):t.target.add(m),t.target.sub(t.cursor),t.target.clampLength(t.minTargetRadius,t.maxTargetRadius),t.target.add(t.cursor);let io=!1;if(t.zoomToCursor&&v||t.object.isOrthographicCamera)c.radius=H(c.radius);else{let de=c.radius;c.radius=H(c.radius*d),io=de!=c.radius}if($.setFromSpherical(c),$.applyQuaternion(Ce),it.copy(t.target).add($),t.object.lookAt(t.target),t.enableDamping===!0?(h.theta*=1-t.dampingFactor,h.phi*=1-t.dampingFactor,m.multiplyScalar(1-t.dampingFactor)):(h.set(0,0,0),m.set(0,0,0)),t.zoomToCursor&&v){let de=null;if(t.object.isPerspectiveCamera){let Ze=$.length();de=H(Ze*d);let V=Ze-de;t.object.position.addScaledVector(E,V),t.object.updateMatrixWorld(),io=!!V}else if(t.object.isOrthographicCamera){let Ze=new te(y.x,y.y,0);Ze.unproject(t.object);let V=t.object.zoom;t.object.zoom=Math.max(t.minZoom,Math.min(t.maxZoom,t.object.zoom/d)),t.object.updateProjectionMatrix(),io=V!==t.object.zoom;let Z=new te(y.x,y.y,0);Z.unproject(t.object),t.object.position.sub(Z).add(Ze),t.object.updateMatrixWorld(),de=$.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),t.zoomToCursor=!1;de!==null&&(this.screenSpacePanning?t.target.set(0,0,-1).transformDirection(t.object.matrix).multiplyScalar(de).add(t.object.position):(Ic.origin.copy(t.object.position),Ic.direction.set(0,0,-1).transformDirection(t.object.matrix),Math.abs(t.object.up.dot(Ic.direction))<ry?o.lookAt(t.target):(jp.setFromNormalAndCoplanarPoint(t.object.up,t.target),Ic.intersectPlane(jp,t.target))))}else if(t.object.isOrthographicCamera){let de=t.object.zoom;t.object.zoom=Math.max(t.minZoom,Math.min(t.maxZoom,t.object.zoom/d)),de!==t.object.zoom&&(t.object.updateProjectionMatrix(),io=!0)}return d=1,v=!1,io||Oe.distanceToSquared(t.object.position)>i||8*(1-ze.dot(t.object.quaternion))>i||ht.distanceToSquared(t.target)>i?(t.dispatchEvent(Kp),Oe.copy(t.object.position),ze.copy(t.object.quaternion),ht.copy(t.target),!0):!1}})(),this.dispose=function(){t.domElement.removeEventListener("contextmenu",Qe),t.domElement.removeEventListener("pointerdown",ie),t.domElement.removeEventListener("pointercancel",fe),t.domElement.removeEventListener("wheel",ye),t.domElement.removeEventListener("pointermove",re),t.domElement.removeEventListener("pointerup",fe),t.domElement.getRootNode().removeEventListener("keydown",Ie,{capture:!0}),t._domElementKeyEvents!==null&&(t._domElementKeyEvents.removeEventListener("keydown",ce),t._domElementKeyEvents=null)};let t=this,a={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},r=a.NONE,i=1e-6,c=new el,h=new el,d=1,m=new te,A=new Te,s=new Te,f=new Te,l=new Te,p=new Te,g=new Te,B=new Te,w=new Te,x=new Te,E=new te,y=new Te,v=!1,u=[],b={},C=!1;function I($){return $!==null?2*Math.PI/60*t.autoRotateSpeed*$:2*Math.PI/60/60*t.autoRotateSpeed}function S($){let pe=Math.abs($*.01);return Math.pow(.95,t.zoomSpeed*pe)}function R($){h.theta-=$}function T($){h.phi-=$}let z=(function(){let $=new te;return function(Ce,Oe){$.setFromMatrixColumn(Oe,0),$.multiplyScalar(-Ce),m.add($)}})(),k=(function(){let $=new te;return function(Ce,Oe){t.screenSpacePanning===!0?$.setFromMatrixColumn(Oe,1):($.setFromMatrixColumn(Oe,0),$.crossVectors(t.object.up,$)),$.multiplyScalar(Ce),m.add($)}})(),Q=(function(){let $=new te;return function(Ce,Oe){let ze=t.domElement;if(t.object.isPerspectiveCamera){let ht=t.object.position;$.copy(ht).sub(t.target);let rt=$.length();rt*=Math.tan(t.object.fov/2*Math.PI/180),z(2*Ce*rt/ze.clientHeight,t.object.matrix),k(2*Oe*rt/ze.clientHeight,t.object.matrix)}else t.object.isOrthographicCamera?(z(Ce*(t.object.right-t.object.left)/t.object.zoom/ze.clientWidth,t.object.matrix),k(Oe*(t.object.top-t.object.bottom)/t.object.zoom/ze.clientHeight,t.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),t.enablePan=!1)}})();function D($){t.object.isPerspectiveCamera||t.object.isOrthographicCamera?d/=$:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),t.enableZoom=!1)}function M($){t.object.isPerspectiveCamera||t.object.isOrthographicCamera?d*=$:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),t.enableZoom=!1)}function _($,pe){if(!t.zoomToCursor)return;v=!0;let Ce=t.domElement.getBoundingClientRect(),Oe=$-Ce.left,ze=pe-Ce.top,ht=Ce.width,rt=Ce.height;y.x=Oe/ht*2-1,y.y=-(ze/rt)*2+1,E.set(y.x,y.y,1).unproject(t.object).sub(t.object.position).normalize()}function H($){return Math.max(t.minDistance,Math.min(t.maxDistance,$))}function U($){A.set($.clientX,$.clientY)}function q($){_($.clientX,$.clientX),B.set($.clientX,$.clientY)}function W($){l.set($.clientX,$.clientY)}function N($){s.set($.clientX,$.clientY),f.subVectors(s,A).multiplyScalar(t.rotateSpeed);let pe=t.domElement;R(2*Math.PI*f.x/pe.clientHeight),T(2*Math.PI*f.y/pe.clientHeight),A.copy(s),t.update()}function O($){w.set($.clientX,$.clientY),x.subVectors(w,B),x.y>0?D(S(x.y)):x.y<0&&M(S(x.y)),B.copy(w),t.update()}function X($){p.set($.clientX,$.clientY),g.subVectors(p,l).multiplyScalar(t.panSpeed),Q(g.x,g.y),l.copy(p),t.update()}function ee($){_($.clientX,$.clientY),$.deltaY<0?M(S($.deltaY)):$.deltaY>0&&D(S($.deltaY)),t.update()}function ne($){let pe=!1;switch($.code){case t.keys.UP:$.ctrlKey||$.metaKey||$.shiftKey?T(2*Math.PI*t.rotateSpeed/t.domElement.clientHeight):Q(0,t.keyPanSpeed),pe=!0;break;case t.keys.BOTTOM:$.ctrlKey||$.metaKey||$.shiftKey?T(-2*Math.PI*t.rotateSpeed/t.domElement.clientHeight):Q(0,-t.keyPanSpeed),pe=!0;break;case t.keys.LEFT:$.ctrlKey||$.metaKey||$.shiftKey?R(2*Math.PI*t.rotateSpeed/t.domElement.clientHeight):Q(t.keyPanSpeed,0),pe=!0;break;case t.keys.RIGHT:$.ctrlKey||$.metaKey||$.shiftKey?R(-2*Math.PI*t.rotateSpeed/t.domElement.clientHeight):Q(-t.keyPanSpeed,0),pe=!0;break}pe&&($.preventDefault(),t.update())}function oe($){if(u.length===1)A.set($.pageX,$.pageY);else{let pe=Se($),Ce=.5*($.pageX+pe.x),Oe=.5*($.pageY+pe.y);A.set(Ce,Oe)}}function L($){if(u.length===1)l.set($.pageX,$.pageY);else{let pe=Se($),Ce=.5*($.pageX+pe.x),Oe=.5*($.pageY+pe.y);l.set(Ce,Oe)}}function F($){let pe=Se($),Ce=$.pageX-pe.x,Oe=$.pageY-pe.y,ze=Math.sqrt(Ce*Ce+Oe*Oe);B.set(0,ze)}function J($){t.enableZoom&&F($),t.enablePan&&L($)}function j($){t.enableZoom&&F($),t.enableRotate&&oe($)}function K($){if(u.length==1)s.set($.pageX,$.pageY);else{let Ce=Se($),Oe=.5*($.pageX+Ce.x),ze=.5*($.pageY+Ce.y);s.set(Oe,ze)}f.subVectors(s,A).multiplyScalar(t.rotateSpeed);let pe=t.domElement;R(2*Math.PI*f.x/pe.clientHeight),T(2*Math.PI*f.y/pe.clientHeight),A.copy(s)}function G($){if(u.length===1)p.set($.pageX,$.pageY);else{let pe=Se($),Ce=.5*($.pageX+pe.x),Oe=.5*($.pageY+pe.y);p.set(Ce,Oe)}g.subVectors(p,l).multiplyScalar(t.panSpeed),Q(g.x,g.y),l.copy(p)}function P($){let pe=Se($),Ce=$.pageX-pe.x,Oe=$.pageY-pe.y,ze=Math.sqrt(Ce*Ce+Oe*Oe);w.set(0,ze),x.set(0,Math.pow(w.y/B.y,t.zoomSpeed)),D(x.y),B.copy(w);let ht=($.pageX+pe.x)*.5,rt=($.pageY+pe.y)*.5;_(ht,rt)}function Y($){t.enableZoom&&P($),t.enablePan&&G($)}function ae($){t.enableZoom&&P($),t.enableRotate&&K($)}function ie($){t.enabled!==!1&&(u.length===0&&(t.domElement.setPointerCapture($.pointerId),t.domElement.addEventListener("pointermove",re),t.domElement.addEventListener("pointerup",fe)),!we($)&&(Le($),$.pointerType==="touch"?le($):Ae($)))}function re($){t.enabled!==!1&&($.pointerType==="touch"?ge($):Be($))}function fe($){switch(Ge($),u.length){case 0:t.domElement.releasePointerCapture($.pointerId),t.domElement.removeEventListener("pointermove",re),t.domElement.removeEventListener("pointerup",fe),t.dispatchEvent(Yp),r=a.NONE;break;case 1:let pe=u[0],Ce=b[pe];le({pointerId:pe,pageX:Ce.x,pageY:Ce.y});break}}function Ae($){let pe;switch($.button){case 0:pe=t.mouseButtons.LEFT;break;case 1:pe=t.mouseButtons.MIDDLE;break;case 2:pe=t.mouseButtons.RIGHT;break;default:pe=-1}switch(pe){case Vr.DOLLY:if(t.enableZoom===!1)return;q($),r=a.DOLLY;break;case Vr.ROTATE:if($.ctrlKey||$.metaKey||$.shiftKey){if(t.enablePan===!1)return;W($),r=a.PAN}else{if(t.enableRotate===!1)return;U($),r=a.ROTATE}break;case Vr.PAN:if($.ctrlKey||$.metaKey||$.shiftKey){if(t.enableRotate===!1)return;U($),r=a.ROTATE}else{if(t.enablePan===!1)return;W($),r=a.PAN}break;default:r=a.NONE}r!==a.NONE&&t.dispatchEvent(e1)}function Be($){switch(r){case a.ROTATE:if(t.enableRotate===!1)return;N($);break;case a.DOLLY:if(t.enableZoom===!1)return;O($);break;case a.PAN:if(t.enablePan===!1)return;X($);break}}function ye($){t.enabled===!1||t.enableZoom===!1||r!==a.NONE||($.preventDefault(),t.dispatchEvent(e1),ee(xe($)),t.dispatchEvent(Yp))}function xe($){let pe=$.deltaMode,Ce={clientX:$.clientX,clientY:$.clientY,deltaY:$.deltaY};switch(pe){case 1:Ce.deltaY*=16;break;case 2:Ce.deltaY*=100;break}return $.ctrlKey&&!C&&(Ce.deltaY*=10),Ce}function Ie($){$.key==="Control"&&(C=!0,t.domElement.getRootNode().addEventListener("keyup",Ee,{passive:!0,capture:!0}))}function Ee($){$.key==="Control"&&(C=!1,t.domElement.getRootNode().removeEventListener("keyup",Ee,{passive:!0,capture:!0}))}function ce($){t.enabled===!1||t.enablePan===!1||ne($)}function le($){switch(Ve($),u.length){case 1:switch(t.touches.ONE){case Kr.ROTATE:if(t.enableRotate===!1)return;oe($),r=a.TOUCH_ROTATE;break;case Kr.PAN:if(t.enablePan===!1)return;L($),r=a.TOUCH_PAN;break;default:r=a.NONE}break;case 2:switch(t.touches.TWO){case Kr.DOLLY_PAN:if(t.enableZoom===!1&&t.enablePan===!1)return;J($),r=a.TOUCH_DOLLY_PAN;break;case Kr.DOLLY_ROTATE:if(t.enableZoom===!1&&t.enableRotate===!1)return;j($),r=a.TOUCH_DOLLY_ROTATE;break;default:r=a.NONE}break;default:r=a.NONE}r!==a.NONE&&t.dispatchEvent(e1)}function ge($){switch(Ve($),r){case a.TOUCH_ROTATE:if(t.enableRotate===!1)return;K($),t.update();break;case a.TOUCH_PAN:if(t.enablePan===!1)return;G($),t.update();break;case a.TOUCH_DOLLY_PAN:if(t.enableZoom===!1&&t.enablePan===!1)return;Y($),t.update();break;case a.TOUCH_DOLLY_ROTATE:if(t.enableZoom===!1&&t.enableRotate===!1)return;ae($),t.update();break;default:r=a.NONE}}function Qe($){t.enabled!==!1&&$.preventDefault()}function Le($){u.push($.pointerId)}function Ge($){delete b[$.pointerId];for(let pe=0;pe<u.length;pe++)if(u[pe]==$.pointerId){u.splice(pe,1);return}}function we($){for(let pe=0;pe<u.length;pe++)if(u[pe]==$.pointerId)return!0;return!1}function Ve($){let pe=b[$.pointerId];pe===void 0&&(pe=new Te,b[$.pointerId]=pe),pe.set($.pageX,$.pageY)}function Se($){let pe=$.pointerId===u[0]?u[1]:u[0];return b[pe]}t.domElement.addEventListener("contextmenu",Qe),t.domElement.addEventListener("pointerdown",ie),t.domElement.addEventListener("pointercancel",fe),t.domElement.addEventListener("wheel",ye,{passive:!1}),t.domElement.getRootNode().addEventListener("keydown",Ie,{passive:!0,capture:!0}),this.update()}};var ay=18/36;function Sc(e){return 2*Math.atan(ay/Math.min(Math.max(e,1),2.4))*180/Math.PI}console.assert(Math.abs(Sc(2.4)-23.5366)<.001,"heroFov(2.4) must be the hero lens, 36 mm on 36 mm at 2.4:1");var t1=-.135;function sy(e){let o=Math.min(Math.max((e-2.4)/1.1555555555555554,0),1),n=Math.min(Math.max((e-1)/.6,0),1);return(t1+o*(-.2068-t1))*n}var Jp=.122,dB={w:3840,h:1600,ax:3840*(.5-t1),ay:1600*(.5+Jp)};function Xp({canvas:e}){let o=new Zi(Sc(innerWidth/innerHeight),innerWidth/innerHeight,1.5,6e3),n={shift:Jp,hold:1};function t(){o.setViewOffset(innerWidth,innerHeight,sy(innerWidth/innerHeight)*innerWidth*n.hold,-n.shift*innerHeight*n.hold,innerWidth,innerHeight)}t();let a=new te(3,4.45,120),r=new te(8,4.45,0);o.position.copy(a);let i=new Cc(o,e);i.target.copy(r),i.enableDamping=!0,i.dampingFactor=.06,i.minDistance=6,i.maxDistance=320,i.maxPolarAngle=Math.PI*.495;let c=null,h=()=>{};function d(p){c=p.FLY,h=()=>p.syncFromCamera()}function m(p,g,B,w,x,E){return o.position.set(p,g,B),o.lookAt(w,x,E),h(),{eye:o.position.toArray(),yaw:c.yaw,pitch:c.pitch}}function A(p){if(c.on=p==="fly",c.on)i.update(),h(),i.enabled=!1;else{let B=new te;o.getWorldDirection(B),i.target.copy(o.position).addScaledVector(B,60),o.rotation.z=0,o.fov=c.fov0,t(),i.enabled=!0,i.update()}let g=document.getElementById("c-cam");g&&g.value!==p&&(g.value=p)}function s(){i.enabled=!1,o.position.copy(a),i.target.copy(r),o.up.set(0,1,0),o.lookAt(r),o.rotation.z=0,o.aspect=innerWidth/innerHeight,o.fov=c.fov0=Sc(o.aspect),t(),o.updateProjectionMatrix(),c.on=!0,h();let p=document.getElementById("c-cam");p&&(p.value="fly")}let f=1.33;function l(){s(),o.position.lerpVectors(r,a,f),i.target.copy(r)}return{camera:o,controls:i,heroFov:Sc,HORIZON:n,applyHorizon:t,HERO_POS:a,HERO_TARGET:r,DEFAULT_PULLBACK:f,LOOKAT:m,setCamMode:A,restoreHero:s,restoreDefault:l,bindFly:d}}var Co=.008333333333333333,iy=Co*Co,o1=Math.exp(-.7*Co),cy=28,_i=class{constructor({nx:o,ny:n,positions:t,pins:a}){this.nx=o,this.ny=n,this.rest=Float64Array.from(t),this.x=Float64Array.from(t),this.previous=Float64Array.from(t),this.velocity=new Float64Array(t.length),this.inv=new Float64Array(t.length/3).fill(1);for(let d of a)this.inv[d]=0;this.pins=a;let r=[];this.accumulator=0,this.time=0;let i=(d,m,A)=>{let s=Math.hypot(...[0,1,2].map(f=>t[d*3+f]-t[m*3+f]));r.push({a:d,b:m,length:s,compliance:A})};for(let d=0;d<n;d++)for(let m=0;m<o;m++){let A=d*o+m;m+1<o&&i(A,A+1,1e-8),d+1<n&&i(A,A+o,1e-8),m+1<o&&d+1<n&&(i(A,A+o+1,5e-8),i(A+1,A+o,5e-8)),m+2<o&&i(A,A+2,2e-4),d+2<n&&i(A,A+2*o,2e-4)}let c=r.filter(d=>this.inv[d.a]+this.inv[d.b]>0),h=c.length;this.ends=new Int32Array(h*2),this.length=new Float64Array(h),this.alpha=new Float64Array(h),this.lambda=new Float64Array(h),this.share=new Float64Array(h),this.give=new Float64Array(h*2),c.forEach((d,m)=>{this.give[m*2]=this.inv[d.a],this.give[m*2+1]=this.inv[d.b],this.ends[m*2]=d.a*3,this.ends[m*2+1]=d.b*3,this.length[m]=d.length,this.alpha[m]=d.compliance/iy,this.share[m]=1/(this.inv[d.a]+this.inv[d.b]+this.alpha[m])}),this.taut=r.filter(d=>d.compliance<1e-6),this.tetherPin=new Int32Array(this.inv.length),this.tetherLength=new Float64Array(this.inv.length);for(let d=0;d<this.inv.length;d++){let m=a[0],A=1/0;for(let s of a){let f=Math.hypot(...[0,1,2].map(l=>t[d*3+l]-t[s*3+l]));f<A&&(A=f,m=s)}this.tetherPin[d]=m*3,this.tetherLength[d]=A*1.015}}step(o,n,t=-1/0){for(this.accumulator=Math.min(this.accumulator+Math.max(0,Math.min(o,.1)),.1);this.accumulator+1e-10>=Co;)this.substep(n,t),this.accumulator-=Co}substep(o,n){let{x:t,previous:a,velocity:r,inv:i,rest:c,nx:h,ny:d}=this,m=i.length;a.set(t),this.time+=Co;let A=this.time*2.6,s=this.time*4.3;for(let v=0,u=0,b=0;v<m;v++,++b===h&&(b=0,u++)){let C=v*3;if(!i[v]){t[C]=c[C],t[C+1]=c[C+1],t[C+2]=c[C+2],r[C]=r[C+1]=r[C+2]=0;continue}let I=b>0?C-3:C,S=b+1<h?C+3:C,R=u>0?C-3*h:C,T=u+1<d?C+3*h:C,z=a[S]-a[I],k=a[S+1]-a[I+1],Q=a[S+2]-a[I+2],D=a[T]-a[R],M=a[T+1]-a[R+1],_=a[T+2]-a[R+2],H=k*_-Q*M,U=Q*D-z*_,q=z*M-k*D,W=Math.sqrt(H*H+U*U+q*q)||1;H/=W,U/=W,q/=W;let N=o(a[C],a[C+1],a[C+2]),O=N[0],X=N[1],ee=O-r[C],ne=-r[C+1],oe=X-r[C+2],L=ee*H+ne*U+oe*q,F=Math.sqrt(O*O+X*X),J=Math.max(0,Math.min(1,(3.5-F)/1.5)),j=1+3*J*J*(3-2*J),K=c[C]*.72+c[C+2]*.61,G=J*Math.min(1.3,F*1.35)*(.72*Math.sin(A+K+c[C+1]*.65)+.28*Math.sin(s+K*1.7-c[C+1]*1.2)),P=L+G,Y=Math.max(-28,Math.min(28,1.05*j*P*Math.abs(P))),ae=(.06+.18*Math.min(10,Math.sqrt(ee*ee+ne*ne+oe*oe)))*(1+1.8*J);r[C]=(r[C]+(Y*H+ae*(ee-L*H))*Co)*o1,r[C+1]=(r[C+1]+(Y*U+ae*(ne-L*U)-9.81)*Co)*o1,r[C+2]=(r[C+2]+(Y*q+ae*(oe-L*q))*Co)*o1,t[C]+=r[C]*Co,t[C+1]+=r[C+1]*Co,t[C+2]+=r[C+2]*Co}let{ends:f,give:l,length:p,alpha:g,lambda:B,share:w,tetherPin:x,tetherLength:E}=this,y=p.length;B.fill(0);for(let v=0;v<cy;v++){for(let u=0;u<y;u++){let b=f[u*2],C=f[u*2+1],I=t[C]-t[b],S=t[C+1]-t[b+1],R=t[C+2]-t[b+2],T=Math.sqrt(I*I+S*S+R*R)||1e-9,z=(p[u]-T-g[u]*B[u])*w[u];B[u]+=z;let k=z/T,Q=l[u*2]*k,D=l[u*2+1]*k;t[b]-=Q*I,t[b+1]-=Q*S,t[b+2]-=Q*R,t[C]+=D*I,t[C+1]+=D*S,t[C+2]+=D*R}for(let u=0;u<m;u++)if(i[u]){let b=u*3,C=x[u],I=E[u],S=t[b]-c[C],R=t[b+1]-c[C+1],T=t[b+2]-c[C+2],z=S*S+R*R+T*T;if(z>I*I){let k=I/Math.sqrt(z);t[b]=c[C]+S*k,t[b+1]=c[C+1]+R*k,t[b+2]=c[C+2]+T*k}t[b+1]<n&&(t[b+1]=n)}}for(let v=0;v<m;v++)if(i[v]){let u=v*3;r[u]=(t[u]-a[u])/Co,r[u+1]=(t[u+1]-a[u+1])/Co,r[u+2]=(t[u+2]-a[u+2])/Co}}maxStretch(){return Math.max(...this.taut.map(o=>Math.hypot(...[0,1,2].map(n=>this.x[o.a*3+n]-this.x[o.b*3+n]))/o.length))}};function $p(e){return e.updateWorldMatrix(!0,!1),e.geometry.applyMatrix4(e.matrixWorld),ly(e)}function ly(e){return(e.parent?e.parent.matrixWorld.clone().invert():new je).decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),new lt().setFromObject(e)}function Zp(e,o){let n=new Map,t=[],a=new Float64Array(e.length);for(let r=0;r<o.length;r+=3){let[i,c,h]=[o[r]*3,o[r+1]*3,o[r+2]*3],d=(A,s,f)=>e[A+f]-e[s+f],m=[0,1,2].map(A=>{let s=(A+1)%3,f=(A+2)%3;return d(h,c,s)*d(i,c,f)-d(h,c,f)*d(i,c,s)});for(let A of[i,c,h])for(let s=0;s<3;s++)a[A+s]+=m[s]}for(let r=0;r<a.length;r+=3){let i=1/(Math.hypot(a[r],a[r+1],a[r+2])||1);a[r]*=i,a[r+1]*=i,a[r+2]*=i}for(let r=0;r<e.length/3;r++){let i=Math.round(e[r*3]*2e4)+","+Math.round(e[r*3+1]*2e4)+","+Math.round(e[r*3+2]*2e4),c=n.get(i);if(!c){n.set(i,[[r]]);continue}let h=c.find(([d])=>a[d*3]*a[r*3]+a[d*3+1]*a[r*3+1]+a[d*3+2]*a[r*3+2]>.15);h?h.push(r):c.push([r])}for(let r of n.values())for(let i of r)i.length>1&&t.push(i.length,...i);return Int32Array.from(t)}function eg(e,o){for(let n=0;n<o.length;n+=o[n]+1){let t=0,a=0,r=0,i=n+1+o[n];for(let h=n+1;h<i;h++){let d=o[h]*3;t+=e[d],a+=e[d+1],r+=e[d+2]}let c=1/(Math.sqrt(t*t+a*a+r*r)||1);t*=c,a*=c,r*=c;for(let h=n+1;h<i;h++){let d=o[h]*3;e[d]=t,e[d+1]=a,e[d+2]=r}}}function fy(e){return e.garments.map(({patch:o,binding:n})=>{let t=new Int32Array(n.length),a=new Int32Array(4*t.length),r=new Float64Array(a.length),i=new Float64Array(t.length);for(let c=0;c<t.length;c++){let h=n[c];t[c]=h.id,i[c]=h.blend,a.set(h.keys,c*4),r.set(h.weights,c*4)}return{nx:o.nx,ny:o.ny,positions:Array.from(o.rest),pins:Array.from(o.pins),ids:t,keys:a,weights:r,blend:i}})}var Ay=1/30;function tg(e,o,n=null){return{garments:[],mesh:null,worker:null,workerReady:!1,inFlight:!1,pendingDt:0,affected:null,buffer:null,cfg:null,lastMaxStretch:1,from:null,to:null,alpha:1,blendDt:0,lastResultAt:0,init(t){let a=this.bind(t);for(;!a.next().done;);},async prepare(t,a){let r=this.bind(t),i=performance.now();for(;!r.next().done;)performance.now()-i<4||(await a(),i=performance.now())},*bind(t){let a=t.geometry,r=a.attributes.position,i=Float32Array.from(r.array),c=r.count;t.updateWorldMatrix(!0,!1);for(let k=0;k<c;k++)i[k*3+1]=-r.getZ(k),i[k*3+2]=r.getY(k);let h=t.matrixWorld.clone().multiply(new e.Matrix4().makeRotationX(-Math.PI/2)),d=new e.Vector3(1,0,0).transformDirection(h),m=new e.Vector3(d.z,0,-d.x),A=k=>.208+.12*k*k,s=new Uint8Array(c),f=Int32Array.from({length:c},(k,Q)=>Q),l=k=>{for(;f[k]!==k;)f[k]=f[f[k]],k=f[k];return k},p=(k,Q)=>{s[k]&&s[Q]&&(f[l(k)]=l(Q))},g=new Map;for(let k=0;k<c;k++){k%2048||(yield);let Q=i[k*3],D=i[k*3+2];if(s[k]=Math.abs(Q)<.858&&D<A(Q)-.012,!s[k])continue;let M=Q>.704?1:0,_=Math.round(Q*1e4),H=Math.round(i[k*3+1]*1e4),U=Math.round(D*1e4),q=Math.abs(_)<5e4&&Math.abs(H)<5e4&&Math.abs(U)<5e4?(((_+5e4)*100001+(H+5e4))*100001+(U+5e4))*2+M:`${_},${H},${U},${M}`;g.has(q)?p(k,g.get(q)):g.set(q,k)}let B=a.index?.array||Uint32Array.from({length:c},(k,Q)=>Q);for(let k=0;k<B.length;k+=3)for(let Q=0;Q<3;Q++){!Q&&!(k%6144)&&(yield);let D=B[k+Q],M=B[k+(Q+1)%3];i[D*3]>.704==i[M*3]>.704&&p(D,M)}let w=new Map;for(let k=0;k<c;k++){if(k%4096||(yield),!s[k])continue;let Q=l(k);w.has(Q)||w.set(Q,[]),w.get(Q).push(k)}let x=[...w.values()].filter(k=>k.length>150),E=.004,y=.003,v=new Map,u=new Uint8Array(c),b=(k,Q,D)=>Math.abs(k)<5e4&&Math.abs(Q)<5e4&&Math.abs(D)<5e4?((k+5e4)*100001+(Q+5e4))*100001+(D+5e4):`${k},${Q},${D}`,C=0;for(let k=0;k<x.length;k++)for(let Q of x[k]){C++%1024||(yield),u[Q]=1;let D=b(Math.floor(i[Q*3]/E),Math.floor(i[Q*3+1]/E),Math.floor(i[Q*3+2]/E));v.has(D)||v.set(D,[]),v.get(D).push({id:Q,garment:k})}for(let k=0;k<c;k++)if(s[k]&&!u[k]){C++%384||(yield);let Q=i[k*3],D=i[k*3+1],M=i[k*3+2],_=Math.floor(Q/E),H=Math.floor(D/E),U=Math.floor(M/E),q=-1,W=y*y;for(let N=-1;N<=1;N++)for(let O=-1;O<=1;O++)for(let X=-1;X<=1;X++)for(let ee of v.get(b(_+N,H+O,U+X))||[]){let ne=ee.id*3,oe=Q-i[ne],L=D-i[ne+1],F=M-i[ne+2],J=oe*oe+L*L+F*F;J<W&&(W=J,q=ee.garment)}q>=0&&x[q].push(k)}yield,$p(t),a.computeBoundingSphere(),t.boundingSphere=a.boundingSphere.clone(),t.boundingSphere.radius+=3,t.frustumCulled=!0;let I=new Int8Array(c).fill(-1);x.forEach((k,Q)=>{for(let D of k)I[D]=Q});let S=this.line=Lu(a,k=>I[k]>=0);a.index&&a.setIndex(S.thin(a.index)),this.position=a.attributes.position,this.normal=a.attributes.normal,this.rest=Float32Array.from(this.position.array),this.restNormal=Float32Array.from(this.normal.array),this.garments=[];let R=[];for(let k of x){let Q=1/0,D=-1/0,M=1/0;for(let ee of k)Q=Math.min(Q,i[ee*3]),D=Math.max(D,i[ee*3]),M=Math.min(M,i[ee*3+2]);let _=h.getMaxScaleOnAxis(),H=(D-Q)*_,U=Math.max(5,Math.ceil(H/.09)+1),q=Math.max(5,Math.ceil((A((Q+D)/2)-M)*_/.09)+1),W=[],N=new e.Vector3;for(let ee=0;ee<q;ee++)for(let ne=0;ne<U;ne++){let oe=Q+(D-Q)*ne/(U-1),L=ee/(q-1);N.set(oe,0,A(oe)+(M-A(oe))*L).applyMatrix4(h),W.push(...N.toArray())}let O=new _i({nx:U,ny:q,positions:W,pins:[0,U-1]}),X=[];for(let ee of k){C++%1024||(yield);let ne=i[ee*3],oe=i[ee*3+2],L=Math.max(0,Math.min(U-1.00001,(ne-Q)/(D-Q)*(U-1))),F=Math.max(0,Math.min(q-1.00001,(A(ne)-oe)/(A(ne)-M)*(q-1))),J=Math.floor(L),j=Math.floor(F),K=L-J,G=F-j,P=[j*U+J,j*U+J+1,(j+1)*U+J,(j+1)*U+J+1],Y=[(1-K)*(1-G),K*(1-G),(1-K)*G,K*G],ae=(A(ne)-oe)*_,ie=Math.min(1,Math.max(0,(ae-.03)/.09));X.push({id:ee,keys:P,weights:Y,blend:ie})}this.garments.push({patch:O,binding:X,normal:m}),R.push({ids:k,w:(D-Q)*_,x:(Q+D)/2,at:ee=>[(i[ee*3]-Q)*_,(A(i[ee*3])-i[ee*3+2])*_]})}yield;let T=Ru(c,R.sort((k,Q)=>k.x-Q.x),a.index?.array),z=R.map(k=>{let Q=Math.ceil(k.w*100)+1,D=new Float64Array(Q),M=new Uint16Array(Q);for(let _ of k.ids)if(T[_*4+1]<900){let U=Math.min(Q-1,Math.floor(T[_*4]/100));D[U]+=T[_*4+2],M[U]++}return _=>{let H=_*100-.5,U=Math.floor(H),q=W=>{for(let N=0;N<9;N++)for(let O of[W-N,W+N])if(O>=0&&O<Q&&M[O])return D[O]/M[O];return 0};return q(U)+(q(U+1)-q(U))*(H-U)}});for(let k of S.strays){let Q=-1,D=null,M=.1;R.forEach((_,H)=>{let U=_.at(k),q=Math.max(-U[0],U[0]-_.w,0);(q<M||q===M&&Q>=0&&_.w<R[Q].w)&&(M=q,Q=H,D=[Math.min(_.w,Math.max(0,U[0])),Math.max(0,U[1])])}),Q>=0&&(T[k*4]=D[0]*1e4,T[k*4+1]=D[1]*1e4,T[k*4+2]=z[Q](D[0]),T[k*4+3]=Q+2)}a.setAttribute("aCloth",new e.BufferAttribute(T,4)),this.mesh=t,console.info("cloth rig:",this.garments.length,"connected textiles;",this.garments.reduce((k,Q)=>k+Q.binding.length,0),"bound vertices"),n&&typeof Worker<"u"&&this.startWorker(n)},startWorker(t){let a;try{a=new Worker(t.url,{type:"module"})}catch(m){console.warn("cloth worker unavailable, solving on the main thread",m);return}let r=this.mesh.geometry,i=r.index?Int32Array.from(r.index.array):Int32Array.from({length:this.position.count},(m,A)=>A);a.onmessage=m=>{let A=m.data;if(A.type==="ready"){this.affected=A.affected,this.normal.array.set(A.normals),this.normal.needsUpdate=!0,this.workerReady=!0;return}if(A.type==="result"){let s=new Float32Array(A.data),f=s.length,l=this.from;if(!this.to)this.from=s.slice();else if(this.alpha===1)this.from=this.to;else{let B=this.from,w=this.to,x=this.alpha;for(let E=0;E<f;E++)B[E]+=(w[E]-B[E])*x;l=w}let p=performance.now(),g=this.lastResultAt?(p-this.lastResultAt)/1e3:0;this.lastResultAt=p,this.to=s,this.alpha=0,this.blendDt=Math.max(A.dt||0,Math.min(g,.25),.001),this.buffer=l?l.buffer:null,this.inFlight=!1,this.lastMaxStretch=A.maxStretch}},a.onerror=m=>{console.warn("cloth worker failed, solving on the main thread",m.message||m),this.worker=null,this.workerReady=!1,this.inFlight=!1};let c=Float32Array.from(this.rest),h=fy(this),d=[i.buffer,c.buffer];for(let m of h)d.push(m.keys.buffer,m.weights.buffer,m.blend.buffer,m.ids.buffer);a.postMessage({type:"init",rest:c,index:i,garments:h,dir:t.dir,top:t.top},d),this.worker=a,this.cfg=t},step(t){if(!this.mesh)return;if(this.worker){this.pendingDt=Math.min(this.pendingDt+t,Ay);let i=!!this.seen&&!this.seen();if(this.workerReady&&!this.inFlight&&!(i&&this.ran>8)){let[c,h]=this.cfg.state(),d=this.buffer;this.buffer=null,this.worker.postMessage({type:"step",dt:this.pendingDt,U:c,adv:h,buffer:d},d?[d]:[]),this.ran=(this.ran||0)+this.pendingDt,this.pendingDt=0,this.inFlight=!0}if(this.to&&this.alpha<1){if(this.alpha=Math.min(1,this.alpha+t/this.blendDt),i)return;let c=this.from,h=this.to,d=this.alpha,m=this.position.array,A=this.normal.array,s=this.affected;for(let f=0;f<s.length;f++){let l=s[f]*3,p=f*6;m[l]=c[p]+(h[p]-c[p])*d,m[l+1]=c[p+1]+(h[p+1]-c[p+1])*d,m[l+2]=c[p+2]+(h[p+2]-c[p+2])*d;let g=c[p+3]+(h[p+3]-c[p+3])*d,B=c[p+4]+(h[p+4]-c[p+4])*d,w=c[p+5]+(h[p+5]-c[p+5])*d,x=Math.sqrt(g*g+B*B+w*w)||1;A[l]=g/x,A[l+1]=B/x,A[l+2]=w/x}this.position.needsUpdate=!0,this.normal.needsUpdate=!0}return}let a=this.position.array,r=this.normal.array;for(let{patch:i,binding:c}of this.garments){i.step(t,o);for(let{id:h,keys:d,weights:m,blend:A}of c)for(let s=0;s<3;s++){let f=0;for(let l=0;l<4;l++)f+=(i.x[d[l]*3+s]-i.rest[d[l]*3+s])*m[l];a[h*3+s]=this.rest[h*3+s]+f*A,r[h*3+s]=this.restNormal[h*3+s]}}this.position.needsUpdate=!0,this.mesh.geometry.computeVertexNormals(),eg(this.normal.array,this.joined||=Zp(this.rest,this.mesh.geometry.index.array))}}}function og({islandTop:e,clothWorkerUrl:o,syncCloth:n,field:t=[160,80]}){let a={t:{value:0},on:!0,spd:{value:1.8},gust:{value:new te(.9207,.3903,0)}},r=e;function i(w,x){let E=Math.sin(w*127.1+x*311.7)*43758.5453;return E-Math.floor(E)}let c=new Float64Array(256*6).fill(NaN);function h(w,x,E){c[w]=x,c[w+1]=E,c[w+2]=i(x,E),c[w+3]=i(x+1,E),c[w+4]=i(x,E+1),c[w+5]=i(x+1,E+1)}function d(w,x){let E=((x&15)*16+(w&15))*6;return(c[E]!==w||c[E+1]!==x)&&h(E,w,x),E+2}function m(w,x){let E=Math.floor(w),y=Math.floor(x),v=w-E,u=x-y;v=v*v*(3-2*v),u=u*u*(3-2*u);let b=d(E,y),C=c[b],I=c[b+1],S=c[b+2],R=c[b+3];return(C*(1-v)+I*v)*(1-u)+(S*(1-v)+R*v)*u}let A=Ps.toHalfFloat;function s(){let w=0,x=0;for(;w===0;)w=Math.random();for(;x===0;)x=Math.random();return Math.sqrt(-2*Math.log(w))*Math.cos(2*Math.PI*x)}let f={x:NaN,y:NaN,z:NaN},l={dir:new Te(.92,.39).normalize(),mean:1.8,U:1.8,adv:0,step(w){let E=.42*Math.sqrt(Math.max(this.mean,.3)/3);this.U+=.18*(this.mean-this.U)*w+E*Math.sqrt(w)*s(),this.U=Math.max(0,Math.min(this.U,this.mean*1.6+.5)),this.adv+=this.U*.85*w,a.spd.value=this.U,a.gust.value.set(this.dir.x,this.dir.y,this.adv*1.7)},at(w,x,E,y){return f.x=w,f.y=x,f.z=E,this.atPoint(f,y)},atPoint({x:w,y:x,z:E},y){let v=this.dir,u=w*v.x+E*v.y-this.adv,b=-w*v.y+E*v.x,C=m(u*.04,b*.1),I=m(u*.17+7.3,b*.24-3.1),S=.45+1*C+.35*(I-.5),R=.55+.45*Math.min(Math.max((x-r+.4)/5,0),1),T=this.U*S*R,z=(I-.5)*.45,k=Math.cos(z),Q=Math.sin(z);return y.x=T*(v.x*k-v.y*Q),y.y=T*(v.x*Q+v.y*k),y}},p={W:t[0],H:t[1],box:null,tex:null,d:null,v:null,w0:null,uMin:{value:new Te},uSize:{value:new Te(1,1)},uTex:{value:null},uLean:{value:10},uFlut:{value:.03},init(w){this.box=w;let x=this.W*this.H;this.d=new Float32Array(x*2),this.v=new Float32Array(x*2),this.w0=new Float32Array(x);for(let E=0;E<this.H;E++)for(let y=0;y<this.W;y++)this.w0[E*this.W+y]=2*Math.PI*(1.15+.09*(m(y*.11,E*.13)-.5));this.data=new Uint16Array(x*4),this.tex=new jo(this.data,this.W,this.H,Ho,Fo),this.tex.minFilter=this.tex.magFilter=Ao,this.tex.wrapS=this.tex.wrapT=Ji,this.tex.needsUpdate=!0,this.uTex.value=this.tex,this.uMin.value.set(w.min.x,w.min.z),this.uSize.value.set(w.max.x-w.min.x,w.max.z-w.min.z)},step(w){if(!this.box)return;let{W:x,H:E,d:y,v,w0:u,data:b}=this,C=this.uSize.value.x/x,I=this.uSize.value.y/E,S=this.uMin.value.x,R=this.uMin.value.y,T=.38,z=.7,k=.16,Q=3,D=l.dir.x,M=l.dir.y,_=l.adv,H=l.U,U=.55+.45*Math.min(Math.max((r+.4-r+.4)/5,0),1),q=NaN,W=NaN,N=0,O=0,X=0,ee=0,ne=NaN,oe=NaN,L=0,F=0,J=0,j=0;for(let K=0;K<E;K++){let G=R+(K+.5)*I,P=G*M,Y=G*D;for(let ae=0;ae<x;ae++){let ie=K*x+ae,re=ie*2,fe=S+(ae+.5)*C,Ae=fe*D+P-_,Be=-fe*M+Y,ye=Ae*.04,xe=Be*.1,Ie=Math.floor(ye),Ee=Math.floor(xe);if(ye-=Ie,xe-=Ee,ye=ye*ye*(3-2*ye),xe=xe*xe*(3-2*xe),Ie!==q||Ee!==W){q=Ie,W=Ee;let it=d(Ie,Ee);N=c[it],O=c[it+1],X=c[it+2],ee=c[it+3]}let ce=(N*(1-ye)+O*ye)*(1-xe)+(X*(1-ye)+ee*ye)*xe;if(ye=Ae*.17+7.3,xe=Be*.24-3.1,Ie=Math.floor(ye),Ee=Math.floor(xe),ye-=Ie,xe-=Ee,ye=ye*ye*(3-2*ye),xe=xe*xe*(3-2*xe),Ie!==ne||Ee!==oe){ne=Ie,oe=Ee;let it=d(Ie,Ee);L=c[it],F=c[it+1],J=c[it+2],j=c[it+3]}let le=(L*(1-ye)+F*ye)*(1-xe)+(J*(1-ye)+j*ye)*xe,ge=H*(.45+1*ce+.35*(le-.5))*U,Qe=(le-.5)*.45,Le=Math.cos(Qe),Ge=Math.sin(Qe),we=ge*(D*Le-M*Ge),Ve=ge*(D*Ge+M*Le),Se=Math.sqrt(we*we+Ve*Ve),Fe=u[ie],$=ae>0?re-2:re,pe=ae<x-1?re+2:re,Ce=K>0?re-2*x:re,Oe=K<E-1?re+2*x:re,ze=y[$]+y[pe]+y[Ce]+y[Oe]-4*y[re],ht=y[$+1]+y[pe+1]+y[Ce+1]+y[Oe+1]-4*y[re+1],rt=z*Se*we-Fe*Fe*y[re]-2*T*Fe*v[re]+Q*ze,St=z*Se*Ve-Fe*Fe*y[re+1]-2*T*Fe*v[re+1]+Q*ht;v[re]+=rt*w,v[re+1]+=St*w,y[re]+=v[re]*w,y[re+1]+=v[re+1]*w;let mt=Math.sqrt(y[re]*y[re]+y[re+1]*y[re+1]);mt>k&&(y[re]*=k/mt,y[re+1]*=k/mt),b[ie*4]=A(y[re]),b[ie*4+1]=A(y[re+1]),b[ie*4+2]=A(Se)}}this.tex.needsUpdate=!0}},g=new Te,B=tg(qe,(w,x,E)=>(l.at(w,x,E,g),[g.x,g.y]),n?null:{url:o,dir:l.dir.toArray(),top:r,state:()=>[l.U,l.adv]});return{WIND:a,Wind:l,Grass:p,Cloth:B}}function ng({onReport:e,onEnd:o}){let n=document.getElementById("loading"),t=n&&n.querySelector(".fill"),a=n&&n.querySelector(".pct"),r=-1,i=0,c=0,h=0,d="loading",m=f=>{if(!Number.isFinite(f))return;i=Math.max(i,Math.min(1,f));let l=i===1?100:Math.min(99,Math.round(i*100));l!==r&&(r=l,n?.report?.(l),t&&(t.style.transform="scaleX("+l/100+")"),a&&(a.textContent=l+"%"),n&&n.setAttribute("aria-valuenow",String(l)))},A=f=>{Number.isFinite(f)&&(c=Math.max(c,f),m(c))},s=f=>{clearInterval(h),h=setInterval(()=>{if(i>=f-5e-4){clearInterval(h);return}m(Math.max(c,i+(f-i)*.08))},120)};return m(.02),e(f=>{if(f.type==="progress"&&f.total)A(.02+.43*Math.min(1,f.loaded/f.total));else if(f.type==="stage"){let l={decoding:[.45,.6],building:[.6,.76],expanding:[.78,.803],warming:[.76,.99]}[f.stage];l&&typeof f.frac=="number"?(clearInterval(h),A(l[0]+(l[1]-l[0])*Math.min(1,f.frac))):l&&(A(l[0]),s(f.stage==="warming"?.855:l[1]))}else f.type==="ready"&&(clearInterval(h),A(1))}),addEventListener("message",f=>{f.origin!==location.origin||f.source!==window.parent||!f.data||d==="done"||f.data.isola==="progress"&&typeof f.data.f=="number"&&A(Math.min(.99,f.data.f))}),{ready(){d!=="done"&&(d="done",clearInterval(h),o())},get state(){return d}}}var rg=e=>(e=Math.min(1,Math.max(0,e)),e*e*(3-2*e)),uy=e=>Math.atan2(Math.sin(e),Math.cos(e)),dy=1.9;function ag({camera:e,canvas:o,FLY:n,moving:t,groundY:a,trunk:r,onChange:i,enabled:c,lens:h=()=>{}}){let d={up:.79,ahead:-.02,reach:.09,wide:{fov:48,pitch:.02},tall:{fov:64,pitch:.035},open:40.2,near:.12,down:-1.15,high:.75},m=(L=innerWidth/innerHeight)=>{let F=rg((L-.5)/1.1),J=d.tall,j=d.wide,K=J.fov+(j.fov-J.fov)*F,G=2*Math.atan(Math.tan(d.open*Math.PI/180)/L)*180/Math.PI;return{fov:Math.min(K,Math.max(32,G)),pitch:J.pitch+(j.pitch-J.pitch)*F}},A=0,s=L=>{L===A&&!L||(A=L,h(L,m().fov,d.near))},f=null,l=[],p="free",g=null,B=new SA,w=new Te;function x(L){L.updateWorldMatrix(!0,!1);let F=L.geometry;F.boundingBox||F.computeBoundingBox();let J=F.boundingBox.clone(),j=F.attributes.position,K=-1/0,G=new te,P=(J.max.x-J.min.x)*.2,Y=(J.min.z+J.max.z)/2;if(j&&j.array)for(let fe=0;fe<j.count;fe++)G.fromBufferAttribute(j,fe),Math.abs(G.x)<P&&G.z>Y&&G.y>K&&(K=G.y);Number.isFinite(K)||(K=J.min.y+(J.max.y-J.min.y)*.4);let ae=L.matrixWorld.clone(),ie=new te(0,K,Y+(J.max.z-Y)*.15).applyMatrix4(ae),re=new te().setFromMatrixColumn(ae,2);re.y=0,re.normalize(),f={mat:ae,inv:ae.clone().invert(),bb:J,seat:ie,fwd:re}}function E(L,F=0){L.updateWorldMatrix(!0,!1);let J=L.geometry;J.boundingBox||J.computeBoundingBox();let j=J.boundingBox.clone();F&&j.expandByScalar(-F),l.push({inv:L.matrixWorld.clone().invert(),bb:j})}let y=new te,v=new te,u=new lt,b=new $i,C=new te;function I(L,F,J,j,K){if(y.copy(J.origin).applyMatrix4(L),v.copy(J.direction).transformDirection(L),u.copy(F),j){let G=new te().setFromMatrixColumn(K,0).length(),P=new te().setFromMatrixColumn(K,1).length(),Y=new te().setFromMatrixColumn(K,2).length();u.min.x-=j/G,u.max.x+=j/G,u.min.y-=j/P,u.max.y+=j/P,u.min.z-=j/Y,u.max.z+=j/Y}return b.set(y,v),b.intersectBox(u,C)?C.applyMatrix4(L.clone().invert()).distanceTo(J.origin):1/0}function S(L,F,J){if(!f||!c())return!1;let j=o.getBoundingClientRect();w.set((L-j.left)/j.width*2-1,-((F-j.top)/j.height)*2+1),e.updateMatrixWorld(),B.setFromCamera(w,e);let K=B.ray,G=f.seat.distanceTo(K.origin),P=j.height/2/Math.tan(e.fov*Math.PI/360),Y=Math.max(.05,(J?14:4)*G/P),ae=I(f.inv,f.bb,K,Y,f.mat);if(!Number.isFinite(ae))return!1;for(let ie of l)if(I(ie.inv,ie.bb,K,0,null)<ae-.3)return!1;if(r()){let ie=r(),re=K.origin.x-ie.x,fe=K.origin.z-ie.z,Ae=K.direction.x,Be=K.direction.z,ye=Ae*Ae+Be*Be,xe=2*(re*Ae+fe*Be),Ie=re*re+fe*fe-.6*.6,Ee=xe*xe-4*ye*Ie;if(ye>1e-9&&Ee>0){let ce=(-xe-Math.sqrt(Ee))/(2*ye);if(ce>0&&ce<ae-.3&&K.origin.y+K.direction.y*ce<ie.top)return!1}}return!0}let R=(L,F,J,j=new te)=>j.set(f.seat.x+f.fwd.x*J-f.fwd.z*L,f.seat.y+F,f.seat.z+f.fwd.z*J+f.fwd.x*L),T=()=>Math.atan2(-f.fwd.x,-f.fwd.z);function z(L,F,J=new te){let j=Math.cos(F),K=d.reach;return R(0,d.up,d.ahead-K,J),J.x-=Math.sin(L)*j*K,J.z-=Math.cos(L)*j*K,J.y+=Math.sin(F)*K,J}let k=()=>{let L=T(),{pitch:F}=m();return{pos:z(L,F),yaw:L,pitch:F}};function Q(){let L=new te;f.mat.decompose(new te,new $t,L);let F=f.seat.clone().applyMatrix4(f.inv),J=R(0,0,(f.bb.max.z-F.z)*L.z+dy+.35),j=r();if(j){let K=J.x-j.x,G=J.z-j.z,P=Math.hypot(K,G);if(P<j.r+.2){let Y=(j.r+.2)/Math.max(P,.001);J.x=j.x+K*Y,J.z=j.z+G*Y}}return J.y=Math.max(1.2,a(J.x,J.z)+1.8),{pos:J,yaw:n.yaw,pitch:Math.max(-.1,Math.min(.2,n.pitch))}}function D(L){for(let F=1;F<L.length;F++)L[F].yaw=L[F-1].yaw+uy(L[F].yaw-L[F-1].yaw);return Object.fromEntries([["x",F=>F.pos.x],["y",F=>F.pos.y],["z",F=>F.pos.z],["yaw",F=>F.yaw],["pitch",F=>F.pitch]].map(([F,J])=>{let j={t:L.map(Y=>Y.t),v:L.map(J),m:null},{t:K,v:G}=j,P=G.length-1;return j.m=G.map((Y,ae)=>{if(!ae||ae===P)return 0;let ie=(G[ae]-G[ae-1])/(K[ae]-K[ae-1]),re=(G[ae+1]-G[ae])/(K[ae+1]-K[ae]);return ie*re<=0?0:3*(K[ae+1]-K[ae-1])/((2*K[ae+1]-K[ae]-K[ae-1])/ie+(K[ae+1]+K[ae]-2*K[ae-1])/re)}),[F,j]}))}function M(L,F){let{t:J,v:j,m:K}=L,G=0;for(;G<J.length-2&&F>J[G+1];)G++;let P=J[G+1]-J[G],Y=Math.min(1,Math.max(0,(F-J[G])/P)),ae=Y*Y*(3-2*Y),ie=Y*Y*Y;return j[G]+(j[G+1]-j[G])*ae+P*((ie-2*Y*Y+Y)*K[G]+(ie-Y*Y)*K[G+1])}function _(L,F){g={lens:A,T:L.at(-1).t,line:L.at(-1).t>0?D(L):null,end:L.at(-1),t:0,next:F}}let H=()=>({t:0,pos:e.position.clone(),yaw:n.yaw,pitch:n.pitch});function U(){let L=H(),F=L.pos,J=F.x-f.seat.x,j=F.z-f.seat.z,K=f.fwd,G=-J*K.z+j*K.x,P=J*K.x+j*K.z,Y=k(),ae=[L],ie=ce=>Math.atan2(ce.x-f.seat.x,ce.z-f.seat.z),re=G<0?-1:1,fe=0,Ae=r(),Be=(ce,le,ge,Qe)=>ae.push({t:fe+=ce,pos:le,yaw:ge,pitch:Qe}),ye=()=>ae.at(-1).pos,xe=ce=>Math.min(2.6,.35+Math.pow(ye().distanceTo(ce),.62)*.42);if(P<.9&&!(Math.abs(G)<1.2&&P>.2)){if(Ae){let le=R(re*1.95,0,-.1),ge=le.x-F.x,Qe=le.z-F.z,Le=Math.min(1,Math.max(0,((Ae.x-F.x)*ge+(Ae.z-F.z)*Qe)/(ge*ge+Qe*Qe||1)));Math.hypot(F.x+ge*Le-Ae.x,F.z+Qe*Le-Ae.z)<1.1&&(re=-re)}if(Math.abs(G)<1.6||P<-.6){let le=R(re*1.95,1.02,-.15);Be(xe(le),le,ie(le),-.3)}let ce=R(re*1.15,1.03,.95);Be(xe(ce),ce,Y.yaw+re*.85,-.42)}else{if(Math.abs(G)>1.4&&(re=Math.sign(G)),P>1.9){let le=R(Math.max(-2,Math.min(2,G*.45+re*.5)),1.1,Math.max(1.5,Math.min(3,P*.4)));Be(xe(le),le,ie(le),-.36)}let ce=R(re*Math.min(.9,Math.abs(G)),1.03,1.05);Be(xe(ce),ce,Y.yaw+re*1,-.4)}let Ie=-.92,Ee=z(Y.yaw,Ie);return Ee.y-=.035,Be(1.25,Ee,Y.yaw,Ie),Be(1.7,Y.pos,Y.yaw,Y.pitch),ae}function q(L){!f||p==="in"||p==="seated"||(p="in",i(!0),_(L?[{t:0,...k()}]:U(),"seated"),L&&N(0))}function W(){if(p!=="seated"&&p!=="in")return;let L=H(),F=Q(),J=p==="seated"||e.position.distanceTo(f.seat)<1.6;p="out",i(!1),_(J?[L,{t:.55,pos:R(0,1,.75),yaw:L.yaw,pitch:Math.max(-.32,Math.min(L.pitch,F.pitch)-.1)},{t:1.35,...F}]:[L,{t:1,...F}],"free")}function N(L){if(p!=="free"){if((p==="seated"||p==="in")&&t()&&W(),n.vel.set(0,0,0),g){let F=g,J=F.line;F.t=Math.min(F.T,F.t+L);let j=F.T>0?rg(F.t/F.T):1;J?(e.position.set(M(J.x,F.t),M(J.y,F.t),M(J.z,F.t)),n.yaw=M(J.yaw,F.t),n.pitch=M(J.pitch,F.t)):(e.position.copy(F.end.pos),n.yaw=F.end.yaw,n.pitch=F.end.pitch),n.lookX=n.lookY=0,s(F.lens+((F.next==="seated"?1:0)-F.lens)*j),e.rotation.set(n.pitch,n.yaw,0,"YXZ"),F.t>=F.T&&(p=F.next,g=null);return}p==="seated"&&(s(1),n.pitch=Math.max(d.down,Math.min(d.high,n.pitch)),z(n.yaw,n.pitch,e.position),e.rotation.set(n.pitch,n.yaw,0,"YXZ"))}}let O=null,X=0,ee=0,ne=!1;o.addEventListener("pointerdown",L=>{L.isPrimary&&L.button===0&&(O={id:L.pointerId,x:L.clientX,y:L.clientY,t:performance.now()})}),addEventListener("pointerup",L=>{let F=O;if(O=null,!F||L.pointerId!==F.id)return;let J=L.pointerType!=="mouse",j=J?12:6;Math.hypot(L.clientX-F.x,L.clientY-F.y)>j||performance.now()-F.t>600||p==="free"&&S(L.clientX,L.clientY,J)&&q(!1)}),o.addEventListener("pointermove",L=>{if(L.pointerType!=="mouse"||L.buttons){ne&&oe(!1);return}let F=L.clientX,J=L.clientY,j=()=>{X=performance.now(),oe(p==="free"&&S(F,J,!1))};clearTimeout(ee),performance.now()-X>60?j():ee=setTimeout(j,60)}),o.addEventListener("pointerleave",()=>oe(!1));function oe(L){L!==ne&&(ne=L,document.body.classList.toggle("over-bench",L))}return{addBench:x,addOccluder:E,tick:N,sit:q,stand:W,pose:k,headAt:z,holds:()=>p!=="free",release(){p!=="free"&&(p="free",g=null,s(0),i(!1))},refit(){A&&h(A,m().fov,d.near)},lens:m,get state(){return p},get info(){return f&&{seat:f.seat.toArray(),fwd:f.fwd.toArray(),ground:a(f.seat.x,f.seat.z)}},LOOK:d}}function sg(e,o){let n=e.matrixWorld.clone().invert(),t=new je,a=u0(n),r=new lo,i=new lt,c=new te,h=new te,d=[],m=new WeakMap;function A(g){if(!g.isPerspectiveCamera||g.isArrayCamera||!e.visible)return 0;g.updateWorldMatrix(!0,!1),t.multiplyMatrices(n,g.matrixWorld),c.setFromMatrixPosition(t);let B=c.z>o.z[1]?1:c.z<o.z[0]?-1:0;if(!B||c.y<.2||c.y>3.2)return 0;let w=o.z[B>0?1:0];if(Math.abs(c.z-w)>5)return 0;t.multiply(g.projectionMatrixInverse);for(let x=0;x<4;x++)if(h.set(x&1?1:-1,x&2?1:-1,-1).applyMatrix4(t),(h.z-w)*B<.1||(h.sub(c),h.z*B>=0)||(h.multiplyScalar((w-.4*B-c.z)/h.z).add(c),!(h.x>o.x[0]+.6&&h.x<o.x[1]-.6&&h.y>-.35&&h.y<3.3)))return 0;return B}function s(g){g?.visible&&(g.visible=!1,d.push(g))}function f(g,B){if(!g.visible||g.castShadow||!g.geometry.boundingBox)return;let w=m.get(g);w||(g.updateWorldMatrix(!0,!1),w=g.geometry.boundingBox.clone().applyMatrix4(t.multiplyMatrices(n,g.matrixWorld)),m.set(g,w)),(B>0?w.max.z<o.z[1]-1.5:w.min.z>o.z[0]+1.5)&&s(g)}function l(g,B,w,x,E){let y=A(g);if(y){if(s(B),E){t.multiplyMatrices(g.projectionMatrix,g.matrixWorldInverse).multiply(e.matrixWorld),r.setFromProjectionMatrix(t);let v=o.z[y>0?1:0],u=(b,C)=>{!b.visible||!b.geometry.boundingBox||(i.copy(a.local(b,C)),y>0?i.min.z=Math.max(i.min.z,v-.45):i.max.z=Math.min(i.max.z,v+.45),(i.isEmpty()||!r.intersectsBox(i))&&a.omit(b))};for(let{mesh:b,drift:C}of E)u(b,C);for(let b of w)u(b.mesh,1.05);for(let b of x)for(let C of b.meshes)u(C,1.05);return}for(let v of w)f(v.mesh,y);for(let v of x)for(let u of v.meshes)f(u,y)}}function p(){for(a.end();d.length;)d.pop().visible=!0}return{covered:A,begin:l,end:p}}var hy="6.0.21",my="geforce 320m.geforce 8600.geforce 8600m gt.geforce 8800 gs.geforce 8800 gt.geforce 9400.geforce 9400m g.geforce 9400m.geforce 9600m gt.geforce 9600m.geforce fx go5200.geforce gt 120.geforce gt 130.geforce gt 330m.geforce gtx 285.swiftshader.intel g41.intel g45.intel gma 4500mhd.intel gma x3100.intel hd 3000.intel q45.legacy.mali-2.mali-3.mali-4.quadro fx 1500.quadro fx 4.quadro fx 5.radeon hd 2400.radeon hd 2600.radeon hd 4670.radeon hd 4850.radeon hd 4870.radeon hd 5670.radeon hd 5750.radeon hd 6290.radeon hd 6300.radeon hd 6310.radeon hd 6320.radeon hd 6490m.radeon hd 6630m.radeon hd 6750m.radeon hd 6770m.radeon hd 6970m.sgx 543.sgx543".split(".");function ig(e){return e=e.toLowerCase().replace(/.*angle ?\((.+)\)(?: on vulkan [0-9.]+)?$/i,"$1").replace(/\s(\d{1,2}gb|direct3d.+$)|\(r\)| \([^)]+\)$/g,"").replace(/(?:vulkan|opengl) \d+\.\d+(?:\.\d+)?(?: \((.*)\))?/,"$1"),e}var ug=typeof window>"u";function py(e,o){if(!o)return;let n=/(?:iPhone|CPU) OS (\d+)[._ ;)]/.exec(e),t=/Version\/(\d+)/.exec(e),a=n?parseInt(n[1],10):void 0,r=t?parseInt(t[1],10):void 0;return a!==void 0&&r!==void 0?a>=7&&r>a?r:a:a??r}var mr=(()=>{if(ug)return;let{userAgent:e,platform:o,maxTouchPoints:n}=window.navigator,t=/(iphone|ipod|ipad)/i.test(e),a=o==="iPad"||o==="MacIntel"&&n>0,r=/android/i.test(e),i=py(e,t||a);return{isIpad:a,isMobile:r||t||a,isSafari12:/Version\/12.+Safari/.test(e),isFirefox:/Firefox/.test(e),iOSVersion:i}})(),cg=34962;function gy(e,o,n){if(!n)return[o];let t="801621810",a="8016218135",r="80162181161",i=mr?.isIpad?[["a7",r,12],["a8",a,15],["a8x",a,15],["a9",a,15],["a9x",a,15],["a10",a,15],["a10x",a,15],["a12",t,15],["a12x",t,15],["a12z",t,15],["a14",t,15],["a15",t,15],["a16",t,15],["a17 pro",t,15],["m1",t,15],["m2",t,15],["m3",t,15],["m4",t,15],["m5",t,15]]:[["a7",r,12],["a8",a,12],["a9",a,15],["a10",a,15],["a11",t,15],["a12",t,15],["a13",t,15],["a14",t,15],["a15",t,15],["a16",t,15],["a17 pro",t,15],["a18",t,15],["a18 pro",t,15],["a19",t,15],["a19 pro",t,15]];if(!(mr?.iOSVersion!==void 0&&mr.iOSVersion>=14)){let c=wy(e);if(c==="80162181255")i=i.filter(([,,h])=>h>=14);else{let h=i.filter(([,d])=>d===c);h.length&&(i=h)}}return i=yy(i,mr?.iOSVersion,!!mr?.isIpad),i.map(([c])=>`apple ${c} gpu`)}var vy=[{minIOS:13,iphone:9,ipad:8},{minIOS:16,iphone:10,ipad:9},{minIOS:17,iphone:12,ipad:10},{minIOS:26,iphone:13,ipad:12}];function xy(e,o){let n=vy.findLast(t=>e>=t.minIOS);return n?o?n.ipad:n.iphone:0}function yy(e,o,n){if(!o)return e;let t=xy(o,n);return t?e.filter(([a])=>{if(a.startsWith("m"))return!0;let r=/^a(\d+)/.exec(a);return r?parseInt(r[1],10)>=t:!0}):e}function wy(e){let o=e.createShader(35633),n=e.createShader(35632),t=e.createProgram();if(!(n&&o&&t))return;e.shaderSource(o,`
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
  `),e.compileShader(o),e.compileShader(n),e.attachShader(t,o),e.attachShader(t,n),e.linkProgram(t),e.detachShader(t,o),e.detachShader(t,n),e.deleteShader(o),e.deleteShader(n),e.useProgram(t);let a=e.createBuffer();e.bindBuffer(cg,a),e.bufferData(cg,new Float32Array([-1,-1,0,3,-1,0,-1,3,0]),35044);let r=e.getAttribLocation(t,"aPosition");e.vertexAttribPointer(r,3,5126,!1,0,0),e.enableVertexAttribArray(r),e.clearColor(1,1,1,1),e.clear(16384),e.viewport(0,0,1,1),e.drawArrays(4,0,3);let i=new Uint8Array(4);return e.readPixels(0,0,1,1,6408,5121,i),e.deleteProgram(t),e.deleteBuffer(a),i.join("")}function Ey(e,o,n){return o==="apple gpu"?gy(e,o,n):[o]}function Li(e){"@babel/helpers - typeof";return Li=typeof Symbol=="function"&&typeof Symbol.iterator=="symbol"?function(o){return typeof o}:function(o){return o&&typeof Symbol=="function"&&o.constructor===Symbol&&o!==Symbol.prototype?"symbol":typeof o},Li(e)}function by(e,o){if(Li(e)!="object"||!e)return e;var n=e[Symbol.toPrimitive];if(n!==void 0){var t=n.call(e,o||"default");if(Li(t)!="object")return t;throw TypeError("@@toPrimitive must return a primitive value.")}return(o==="string"?String:Number)(e)}function By(e){var o=by(e,"string");return Li(o)=="symbol"?o:o+""}function Iy(e,o,n){return(o=By(o))in e?Object.defineProperty(e,o,{value:n,enumerable:!0,configurable:!0,writable:!0}):e[o]=n,e}var lg=class extends Error{constructor(...e){super(...e),Iy(this,"name","OutdatedBenchmarksError")}};function Cy(e){return e=e.replace(/\([^)]+\)/,""),(e.match(/\d+/)||e.match(/(\W|^)([A-Za-z]{1,3})(\W|$)/g))?.join("").replace(/\W|amd/g,"")??""}var n1=[],fg=[];function Sy(e,o){if(e===o)return 0;let n=e;e.length>o.length&&(e=o,o=n);let t=e.length,a=o.length;for(;t>0&&e.charCodeAt(t-1)===o.charCodeAt(a-1);)t--,a--;let r=0;for(;r<t&&e.charCodeAt(r)===o.charCodeAt(r);)r++;if(t-=r,a-=r,t===0)return a;let i,c=0,h,d,m=0,A=0;for(;m<t;)fg[m]=e.charCodeAt(r+m),n1[m]=++m;for(;A<a;)for(i=o.charCodeAt(r+A),h=A++,c=A,m=0;m<t;m++)d=i===fg[m]?h:h+1,h=n1[m],c=n1[m]=h>c?d>c?c+1:d:d>h?h+1:d;return c}function My(e){return e.split(/[.,()[\]/\s]/g).sort().filter((o,n,t)=>n===0||o!==t[n-1]).join(" ")}function Qy(e,o=!1){let n={alpha:!1,antialias:!1,depth:!1,failIfMajorPerformanceCaveat:o,powerPreference:"high-performance",stencil:!1};return e&&delete n.powerPreference,window.document.createElement("canvas").getContext("webgl",n)??void 0}function Ry(e){return e!=null}var dg=async({mobileTiers:e=[0,15,30,60],desktopTiers:o=[0,15,30,60],override:n={},glContext:t,failIfMajorPerformanceCaveat:a=!1,benchmarksURL:r=`https://unpkg.com/@pmndrs/detect-gpu@${hy}/dist/benchmarks`}={})=>{let i={},c=!1;if(ug)return{tier:0,type:"SSR"};let{isIpad:h=!!mr?.isIpad,isMobile:d=!!mr?.isMobile,screenSize:m=window.screen,loadBenchmarks:A=async v=>{let[u,...b]=await fetch(`${r}/${v}`).then(C=>C.json());if(parseInt(u.split(".")[0],10)<4)throw new lg("Detect GPU benchmark data is out of date. Please update to version 4x");return b}}=n,{renderer:s}=n,f=v=>{let u=d?["adreno","apple","mali-t","mali","nvidia","powervr","samsung"]:["intel","apple","amd","radeon","nvidia","geforce","adreno"];for(let b of u)if(v.includes(b))return b};async function l(v){let u=f(v);if(!u)return;let b=`${d?"m":"d"}-${u}${h?"-ipad":""}.json`,C=i[b]=i[b]??A(b),I;try{I=await C}catch(W){if(W instanceof lg)throw W;c=!0;return}let S=Cy(v),R=I.filter(([,W])=>W===S);R.length||(R=I.filter(([W])=>W.includes(v)));let T=R.length;if(T===0)return;let z=My(v),[k,,,,Q]=T>1?R.map(W=>[W,Sy(z,W[2])]).sort(([,W],[,N])=>W-N)[0][0]:R[0],D=Number.MAX_VALUE,M,{devicePixelRatio:_}=window,H=m.width*_*m.height*_;for(let W of Q){let[N,O]=W,X=N*O,ee=Math.abs(H-X);ee<D&&(D=ee,M=W)}if(!M)return;let[,,U,q]=M;return[D,U,k,q]}let p=(v,u,b,C,I)=>({device:I,fps:C,gpu:b,isMobile:d,tier:v,type:u}),g,B="";if(s)s=ig(s),g=[s];else{let v=t||Qy(mr?.isSafari12,a);if(!v)return p(0,"WEBGL_UNSUPPORTED");let u=mr?.isFirefox?null:v.getExtension("WEBGL_debug_renderer_info");if(s=u?v.getParameter(u.UNMASKED_RENDERER_WEBGL):v.getParameter(v.RENDERER),!s)return p(1,"FALLBACK");B=s,s=ig(s),g=Ey(v,s,d)}if(!d&&s==="apple gpu")return p(Ag(60,o),"BENCHMARK","apple m-series",60);let w=(await Promise.all(g.map(l))).filter(Ry).sort(([v=Number.MAX_VALUE,u],[b=Number.MAX_VALUE,C])=>v===b?u-C:v-b);if(!w.length){let v=s.replace(/,/g,""),u=my.find(b=>v.includes(b));return u?p(0,"BLOCKLISTED",u):c?p(1,"BENCHMARK_FETCH_FAILED",`${s} (${B})`):p(1,"FALLBACK",`${s} (${B})`)}let[,x,E,y]=w[0];return x===-1?p(0,"BLOCKLISTED",E,x,y):p(Ag(x,d?e:o),"BENCHMARK",E,x,y)};function Ag(e,o){for(let n=o.length-1;n>=0;n--)if(e>=o[n])return n;return 0}var r1=5e4,hg=e=>e.isInterleavedBufferAttribute?e.data:e,a1=e=>{let o=e.getWorldScale(new te);return Math.max(o.x,o.y,o.z)||1};function mg(e,o){let n=new Set;for(let a of o){for(let r of Object.values(a.geometry.attributes))n.add(hg(r));a.geometry.index&&n.add(a.geometry.index)}let t=[];return e.traverse(a=>{a.isMesh&&a.geometry&&Object.values(a.geometry.attributes).some(r=>n.has(hg(r)))&&t.push(a)}),t}function pg(e,o,{workerUrl:n,ratio:t=.2,error:a=.03,far:r=null,farOnly:i=[],keep:c=new Set}){return new Promise((h,d)=>{let m;try{m=new Worker(n,{type:"module"})}catch(g){d(g);return}let A=[],s=performance.now(),f=0,l=(g,B,w,x)=>{let E=g.geometry,y=E.index,v=E.attributes.position;if(!y||!y.array||!v||E.groups.length)return;let u=v.count,b=new Float32Array(u*3);for(let I=0;I<u;I++)b[I*3]=v.getX(I),b[I*3+1]=v.getY(I),b[I*3+2]=v.getZ(I);let C=new Uint32Array(y.array);A.push({id:f,o:g,level:B,before:C.length/3,n:u}),m.postMessage({id:f++,index:C,positions:b,target:Math.max(3,Math.floor(C.length*w/3)*3),error:x/a1(g),lock:B==="near"},[C.buffer,b.buffer])};for(let g of e)l(g,"near",g.userData.lightenRatio||t,g.userData.lightenError||a),r&&l(g,"far",r.ratio,r.error);if(r)for(let g of i)l(g,"far",r.ratio,r.error);if(!A.length){m.terminate(),h([]);return}let p=new Map;m.onerror=g=>{m.terminate(),d(g.error||new Error(g.message))},m.onmessage=({data:{id:g,index:B}})=>{if(p.set(g,B),p.size<A.length)return;m.terminate();for(let E of o)E.geometry.dispose();let w=new Map;for(let E of A){let y=p.get(E.id),v=new be(E.n<=65536?new Uint16Array(y):y,1),u=E.o.userData.lod||(E.o.userData.lod={near:E.o.geometry.index,far:null,on:"near"});E.level==="near"?(E.o.geometry.setIndex(v),u.near=v):u.far=v;let b=w.get(E.o)||w.set(E.o,[E.o.name,E.before,E.before,E.before]).get(E.o);b[E.level==="near"?2:3]=y.length/3}for(let E of o)c.has(E.geometry)||Na(E,new Set);let x=[...w.values()];x.forEach(E=>E.push(Math.round(performance.now()-s))),h(x)}})}function gg(e){return e.filter(o=>o.geometry.index&&o.geometry.index.array&&o.geometry.attributes.position&&!o.geometry.groups.length).map(o=>{let n=o.geometry.attributes.position,t=n.count,a=new Float32Array(t*3);for(let r=0;r<t;r++)a[r*3]=n.getX(r),a[r*3+1]=n.getY(r),a[r*3+2]=n.getZ(r);return{o,positions:a,index:new Uint32Array(o.geometry.index.array),n:t,scale:a1(o)}})}function vg(e,{workerUrl:o,ratio:n=.04,error:t=.4,fine:a=null}){return new Promise((r,i)=>{let c;try{c=new Worker(o,{type:"module"})}catch(s){i(s);return}let h=performance.now(),d=new Map,m=[];for(let s of e)if(s.before=s.index.length/3,m.push({j:s,ratio:n,error:t}),a)for(let f of a.errors)m.push({j:s,ratio:0,error:f,fine:!0});let A=m.length;if(!A){c.terminate(),r([]);return}c.onerror=s=>{c.terminate(),i(s.error||new Error(s.message))},c.onmessage=({data:{id:s,index:f}})=>{let{j:l,error:p,fine:g}=m[s],B=new be(l.n<=65536?new Uint16Array(f):f,1),w=d.get(l)||d.set(l,[l.o.name,l.before,0]).get(l),x=l.o.userData.lod||(l.o.userData.lod={near:l.o.geometry.index,far:null,on:"near"});if(g?((w.fine||={})[p]=f.length/3,f.length<x.near.count/2&&((x.fine||=[]).push({error:p,index:B}),x.fine.sort((E,y)=>E.error-y.error))):(x.far=B,w[2]=f.length/3),--A===0){if(c.terminate(),a)for(let{o:y}of e){let{near:v,fine:u}=y.userData.lod;u&&Ty(y,a.moving.includes(y)?u.at(-1).index:v)}let E=[...d.values()];E.forEach(y=>y.push(Math.round(performance.now()-h))),r(E)}},m.forEach(({j:s,ratio:f,error:l},p)=>{let g=m[p+1]?.j!==s,B=g?s.index:s.index.slice(),w=g?s.positions:s.positions.slice();c.postMessage({id:p,index:B,positions:w,target:Math.max(3,Math.floor(s.before*f)*3),error:l/s.scale,lock:!1},[B.buffer,w.buffer]),g&&(s.index=s.positions=null)})})}var ky=e=>{let o=e.getWorldScale(new te),n=Math.max(o.x,o.y,o.z);return n/Math.min(o.x,o.y,o.z)<1.01?null:o.toArray().map(t=>t/n)};function s1(e){return e.filter(o=>(o.userData.lod?.near||o.geometry.index)?.array&&o.geometry.attributes.position&&!o.geometry.groups.length).map(o=>{let n=o.geometry,t=n.attributes.position.count,a=r=>{let i=new Float32Array(t*r.itemSize);for(let c=0,h=0;c<t;c++)for(let d=0;d<r.itemSize;d++)i[h++]=r.getComponent(c,d);return i};return{o,n:t,index:new Uint32Array((o.userData.lod?.near||n.index).array),positions:a(n.attributes.position),scale:a1(o),stretch:ky(o),attributes:Object.keys(n.attributes).filter(r=>r!=="position"&&!/^(_tree_id|_height|_phase|aDye|aCloth)$/.test(r)).map(r=>({name:r,size:n.attributes[r].itemSize,array:a(n.attributes[r])}))}})}function i1(e,o=3e3,n=()=>!1){let t=new Map,a=[];return e.traverse(r=>{r.isMesh&&t.set(r.geometry,(t.get(r.geometry)||0)+1)}),e.traverse(r=>{let i=r.geometry;!r.isMesh||!r.frustumCulled||/grass/.test(r.name)||r.isSkinnedMesh||r.isInstancedMesh||r.isBatchedMesh||i.isInstancedBufferGeometry||Array.isArray(r.material)||!i.index||(r.userData.lod?.near||i.index).count<o*3||i.groups.length||i.morphAttributes.position||i.drawRange.start||i.drawRange.count!==1/0||r.onBeforeRender!==Da.prototype.onBeforeRender||t.get(i)>1||i.userData.dynamic||r.userData.dynamic||r.userData.lod?.fine||Object.values(i.attributes).some(c=>c.isInstancedBufferAttribute||c.usage===ka)||n(r)||a.push(r)}),a}function xg(e,{workerUrl:o,errors:n=[.003,.006,.01,.02],each:t=()=>{}}){return new Promise((a,r)=>{if(!e.length){a([]);return}let i;try{i=new Worker(o,{type:"module"})}catch(A){r(A);return}let c=[],h=performance.now(),d=0,m=()=>{let{o:A,index:s,positions:f,attributes:l,scale:p,stretch:g}=e[d];i.postMessage({mesh:{index:s,positions:f,attributes:l,scale:p,stretch:g,errors:n,keep:A.userData.keepThin??.5}})};i.onerror=A=>{i.terminate(),r(A.error||new Error(A.message))},i.onmessage=({data:A})=>{let s=e[d],f=s.o.userData.lod||={near:s.o.geometry.index,far:null,on:"near"},l=f.near.count,p=[s.o.name,s.index.length/3,l/3];A.forEach((g,B)=>{g.length>l/1.5||(l=g.length,p.push(l/3),(f.fine||=[]).push({error:n[B],index:new be(s.n<=65536?new Uint16Array(g):g,1)}))}),c.push(p),t(s),s.index=s.positions=s.attributes=null,++d<e.length?m():(i.terminate(),c.ms=Math.round(performance.now()-h),a(c))},m()})}function Ty(e,o){let n=null;e.userData.castIndex=o,e.onBeforeShadow=()=>{n=e.geometry.index,e.geometry.setIndex(o)},e.onAfterShadow=()=>{n&&e.geometry.setIndex(n),n=null}}function va({at:e=80,back:o=65}){let n=[],t=new te,a=new te;function r(s){s.geometry.boundingSphere||s.geometry.computeBoundingSphere(),n.push(s)}let i=!1;function c(s){i=!1;for(let f of n){let l=f.userData.lod;if(!l||!l.far)continue;t.copy(f.geometry.boundingSphere.center).applyMatrix4(f.matrixWorld),f.getWorldScale(a);let p=t.distanceTo(s.position)-f.geometry.boundingSphere.radius*Math.max(a.x,a.y,a.z);l.on==="near"&&p>e?(f.geometry.setIndex(l.far),l.on="far",i=!0):l.on==="far"&&p<o&&(f.geometry.setIndex(l.near),l.on="near",i=!0)}}function h(s){return c(s),i}function d(){for(let s of n){let f=s.userData.lod;f&&f.far&&f.on==="near"&&s.geometry.setIndex(f.far)}}function m(){for(let s of n){let f=s.userData.lod;if(f&&f.far&&f.on==="near"){let l=f.drawn||f.near;s.geometry.index!==l&&s.geometry.setIndex(l)}}}function A(s,f,l=1/3){for(let p of n){let g=p.userData.lod;if(!g.fine)continue;t.copy(p.geometry.boundingSphere.center).applyMatrix4(p.matrixWorld),p.getWorldScale(a);let B=t.distanceTo(s.position)-p.geometry.boundingSphere.radius*Math.max(a.x,a.y,a.z),w=g.on==="far"?g.far:g.near;for(let{error:x,index:E}of g.fine)E.count<w.count&&B>(g.drawn===E?.9:1)*x*f/l&&(w=E);g.drawn=w,p.geometry.index!==w&&p.geometry.setIndex(w)}}return{add:r,update:h,meshes:n,mirror:d,main:m,eye:A}}var yr=typeof WebAssembly=="object"&&ol.supported,xn=yr?ol:Go;yr||console.warn("WebAssembly is unavailable here: the world decodes in plain JS (slower)");var rn="v804",b1="v797",Dg,Dy=new Promise(e=>{Dg=e}),dt=new URLSearchParams(location.search).has("dev");dt&&document.body.classList.add("dev");var zg=Promise.resolve(Qm).then(Vu),Xe=new URLSearchParams(location.search),wr=matchMedia("(hover: none) and (pointer: coarse)").matches,gt={lodOff:!1,lodRangeOff:!1,mirrorKeep:void 0,kuwLoop:!1,shadow:0,noMirror:!1,mirrorEveryFrame:!1,shadowEveryFrame:void 0,shadowHold:!1,mirrorHold:void 0,mirrorHoldMode:"direction",shadowCache:!0};window.KNOBS=gt;gt.slim=VA;var He=(()=>{try{return new dA({powerPreference:wr?"high-performance":"default",antialias:Xe.has("aa"),preserveDrawingBuffer:Xe.has("capture")})}catch(e){throw ur("This browser could not start WebGL 2 for the island."),e}})();He.debug.checkShaderErrors=dt;var{WORLD_URL:_g,GLB_URL:Lg,GLB_ABS:u1,GLB_BYTES:Eg,MEADOW_URL:zy,MEADOW_ABS:Fg,MEADOW_SOURCE:B1,MEADOW_REST_URL:_y,MEADOW_REST_ABS:Hg}=hu(Xe,dt,wr&&yr);window.WORLD_URL=_g;wr&&$f(He,4);RA(He,{size:wr?512:1024});var Uc=ng({onReport:km,onEnd:()=>{yn.readyAt||(yn.readyAt=performance.now()),setTimeout(()=>document.body.classList.add("ready"),ec?1800:300)}}),Ly=performance.now(),Ng=(async()=>{let e=ec?await Tm(u1,rn,Eg):null;return h0({url:Lg,abs:u1,blob:e,size:Eg,cache:!_g&&!dt&&!e?"background":!1},(o,n)=>oo({type:"progress",loaded:o,total:n}))})().catch(e=>(console.error("island_world.glb failed to load",e),ur("The island could not load."),null));S2(He);He.shadowMap.enabled=!0;He.shadowMap.type=N1;var xr=!wr&&!Xe.get("tier")&&!Xe.has("capture")?await dg({glContext:He.getContext(),benchmarksURL:"./gpu-benchmarks"}).catch(()=>null):null,I1=!!(xr&&xr.type==="BENCHMARK"&&xr.tier<=1),Fy=I1||!yr;yr||console.info("no WebAssembly (the JavaScript optimizer is blocked here): the light tier");xr&&console.info(`gpu: ${xr.gpu||"?"} rank ${xr.tier} (${xr.type})${xr.fps?" (~"+xr.fps+" fps in the table)":""}${I1?" - the light tier":""}`);var Pg=!1,Bn=kp({renderer:He,q:Xe,touchFirst:wr,dev:dt,knobs:gt,mirrorTarget:()=>En&&En.getRenderTarget(),onDprChange:()=>{Pg&&zo.resize()},light:Fy,hooks:{samples:e=>{let o=zo.samples;return zo.setSamples(e),o},kuwHalf:e=>{let o=zo.kuwaharaHalf;return zo.setKuwaharaHalf(e),o},bladeNear:e=>{let o=Oc.value;return Oc.value=e,sl({near:e,far:D1.value,from:Ui.value.x,to:Ui.value.y,feet:z1.value}),o}}}),De=Bn.memory,yn=Bn.TIER;De&&$f(He,4);window.TIER=yn;window.applyDpr=Bn.applyDpr;Object.assign(He.domElement.style,{display:"block",width:"100%",height:"100%",objectFit:"cover"});He.setDrawingBufferSize(innerWidth,innerHeight,Bn.fitDpr(Bn.dpr));addEventListener("resize",Bn.requestResize);He.toneMapping=V1;He.outputColorSpace=Qo;document.getElementById("app").appendChild(He.domElement);var Pe=new za;Xe.has("noorder")||nu(qe,He,Pe);var d1=null,vo=h2(),Gg=e=>{let o=window.HOUSE_WALK;return o?.ajar?o.windows?.glass(e)||null:Gi?.from(e.position)?Gi:null},Hy=r2(Pe,fn,gt,Gg,()=>p1,vo,e=>gt.storeys!==!1&&window.HOUSE_WALK?.ajar&&window.HOUSE_WALK.storeys?.from(e)||null,e=>d1?.from(e.position)?d1:null);Pe.background=new tt("#8b95ab");Pe.fog=new hA("#98a0b2",900,3400);var Og={value:null},qc={value:new te(.84,.242,.485).normalize()},C1={value:1},Ca=await(window.GRIDS_FETCH||fetch("./world-grids.bin?v="+rn)).then(async e=>{if(!e.ok)throw new Error("world-grids.bin "+e.status);return qu(await e.arrayBuffer())}).catch(e=>{throw ur("The island could not load."),e});d1=g2(Ca.island);var Ds={...Ca.profile,originalGround:Ca.ground},xo=Mh?Th(Ca.island,.02,{trunk:Zn}):null,Wg=Ds.offsets[me.nodes.house],Ue={state:"idle",pending:!1,door:null,load:()=>{}},Xt={value:1};for(let e of Object.values(Z0.views))for(let o of["eye","target"])e[o][1]+=Wg;var Ia=[],Vc={value:new BA().load("./interior-warm.webp?v="+b1)};De&&(Vc.value.userData.halved=!0);Ia.push(Vc.value);Vc.value.colorSpace=Qo;var Ki=Xe.has("capture")||matchMedia("(prefers-reduced-motion: reduce)").matches,Ny=!De&&(!Ki||dt||Xe.has("capture")),Un=LA({scene:Pe,build:b1,phone:De&&!(dt&&Xe.get("phonesky")==="0"),visibleSun:qc,visibleSunOn:C1,billow:Ny,still:Ki,halve:e=>{De?d0(e,1024):dt&&Xe.get("sky")==="half"&&d0(e,1024)}});Ia.push(Un.panoTex);Un.billowTex&&Ia.push(Un.billowTex);Og.value=Un.panoTex;window.SKY=Un;var Ug=Xp({canvas:He.domElement}),{camera:_e,controls:S1,heroFov:qg,HORIZON:M1,applyHorizon:Kc,LOOKAT:Q1,setCamMode:Vg,restoreHero:R1,restoreDefault:Kg}=Ug,k1=e=>(...o)=>(bn.release(),e(...o));window.LOOKAT=k1(Q1);window.restoreHero=k1(R1);window.restoreDefault=k1(Kg);var{COLLIDE:Wn,groundY:Vt,registerBox:bg,registerLine:Py,buildGroundGrid:Gy,collideCamera:Yg}=Qp({camera:_e,grid:Ca.island}),Pc=G2({groundY:Vt});window.COLLIDE=Wn;window.groundY=Vt;var wn=Rp({camera:_e,controls:S1,groundY:Vt,locked:()=>Ue.pending,canvas:He.domElement,hud:document.getElementById("hud"),stickEl:document.getElementById("stick"),turnEl:document.getElementById("turn"),collideCamera:e=>{bn.holds()||Yg(e)},fov0:qg(innerWidth/innerHeight),touchFirst:wr,onHeroKey:()=>{bn.release(),R1()}});Ug.bindFly(wn);var{FLY:_o,MOVE:h1,fly:jg,walk:Jg}=wn;await new Promise(e=>setTimeout(e,0));var ba=pd({scene:Pe,camera:_e,groundY:Vt,still:Ki,lightTier:De,wind:()=>ao.gust.value});window.LIFE=ba;await new Promise(e=>setTimeout(e,0));var Gc=xd({scene:Pe,camera:_e,groundY:Vt,obstacles:Wn,still:Ki,visitsAllowed:()=>!window.HOUSE_WALK?.walking&&!Kt?.busy&&!zs?.on&&Uc.state==="done"});window.SONGBIRD=Gc;window.MOVE=h1;var bn=ag({camera:_e,canvas:He.domElement,FLY:_o,groundY:Vt,trunk:()=>Wn.trunk,moving:()=>wn.KEYS.w||wn.KEYS.a||wn.KEYS.s||wn.KEYS.d||!!(h1.f||h1.r),enabled:()=>Uc.state==="done"&&_o.on&&!Ue.pending,lens:(e,o,n)=>{M1.hold=1-e,_e.near=1.5+(n-1.5)*Math.min(1,e*2.4),_e.fov=_o.fov0+(o-_o.fov0)*e,Kc()},onChange:e=>{document.body.classList.toggle("seated",e),Oy(e)}});dt&&(window.OPENING=Uc,window.SEAT=bn);var zs=null,Bg=null;function Oy(e){if(zs)return zs.sit(e);!e||!_s||(Bg||=import("./hours-DY4LN4WB.js").then(({createHours:o})=>{let n=[];return Pe.traverse(t=>{t.material?.name?.startsWith(me.prefixes.houseWindow)&&t.geometry.attributes.position.count===4&&n.push(t)}),o({renderer:He,scene:Pe,camera:_e,sky:Un,sea:En,sun:Ba,oilSun:Tt,shadow:vt,post:zo,seat:bn,groundY:Vt,panes:n,canvas:He.domElement,life:ba,phone:De,touch:wr,still:Ki})}).then(o=>{zs=o,dt&&(window.HOURS=o),o.sit(bn.state==="in"||bn.state==="seated")}).catch(o=>{Bg=null,console.warn("the hours did not load",o)}))}var Qs=[],Pi=[],So=[],m1,p1=[],Gi=null,Mc=null,Ur=va({at:38,back:32}),_c=va({at:54,back:51}),Lc=va(De?{at:45,back:40}:{at:90,back:80}),Gn=De&&yr&&!Xe.has("fulldetail")?[]:null,Fi=De&&yr&&!Xe.has("fulldetail"),wa=!De&&yr&&!(dt&&Xe.get("mirrorlod")==="0")?[]:null,Wy=[.003,.01],g1=wa?va({at:1/0,back:-1/0}):null,T1=De&&!Xe.has("fullmeadow"),nn=[],En=null,_s=null,Xg=M0(2.45,Ds),{WIND:ao,Wind:Wi,Grass:ro,Cloth:bt}=og({islandTop:Xg,clothWorkerUrl:new URL("./cloth-worker.js?v="+rn,import.meta.url).href,syncCloth:Xe.has("syncCloth"),field:De?[96,48]:[160,80]}),{Tree:so,TREE_VOLUME:Qc,LEAF_CUTOUT:Ig,BARK_DECL:Uy,BARK_GIRTH:qy,bleedLeafAtlas:Vy}=Wp({wind:()=>Wi,collide:Wn}),Ky=fetch("./crown.bin?v="+rn).then(e=>e.ok?e.arrayBuffer():null).catch(()=>null),Yy=fetch("./tree-foot.bin?v="+rn).then(e=>e.ok?e.arrayBuffer():null).catch(()=>null),jy={value:new tt(.269,.1863,.1262)},Cg=null,pr=null,Ls=b2(De?{keep:.4,mirrorKeep:.3,scale:Math.sqrt(.76/.4),mirrorScale:Math.sqrt(.76/.4),far:{keep:.3,from:30,to:90}}:{keep:1,mirrorKeep:.76,scale:1.1,mirrorScale:1.1}),D1={value:De?.06:.25},Ui={value:new Te(De?6:5,De?60:38)},Oc={value:De?.25:1},$g={value:De?2.04:1e3},z1={value:De?.26:0};sl({near:Oc.value,far:D1.value,from:Ui.value.x,to:Ui.value.y,feet:z1.value});var Fc=De?B2({near:.6,far:.3,from:40,to:90}):null,gr=De?va({at:80,back:65}):null,v1=De?va({at:1/0,back:-1/0}):null,Hi=null;window.CROWN=pr;var qr={level:{value:.02}};Vm(zg,qr.level);var Rc=new lt,Tt=qc,vt={map:{value:null},matrix:{value:new je},size:{value:new Te(2048,2048)},on:{value:0},lite:{value:De&&!Xe.has("fulldetail")&&!(dt&&Xe.get("shlite")==="0")?1:0}},Zg={value:0},Wc={value:1},_1={value:De?.35:.25},qi={c:{value:new te},h:{value:new te(1,1,1)}},L1=P2(He,qi,{pairs:De?7:10,reach:De?4.2:5.4,points:De,sync:Xe.has("capture")});Xe.get("sward")==="0"&&(kt.on=!1);var Rs=null;dt&&(window.SWARD_AT=L1);var vn={c:{value:new xt(0,0,1,0)},half:{value:new Te(0,0)},hc:{value:new xt(0,0,1,0)},hh:{value:new Te(0,0)}};function Jy(e,o){let n=[.6436,-.7654],t=[-.7654,-.6436],a=e.x+1.75,r=e.z+4.387,i=a*n[0]+r*n[1],c=a*t[0]+r*t[1],h=o.max.y-o.min.y,d=Math.min(1,Math.max(0,(e.y-o.min.y)/h)),m=(x,E,y)=>{let v=Math.min(1,Math.max(0,(y-x)/(E-x)));return v*v*(3-2*v)},A=i/6.87,s=c/4.63,f=x=>Math.min(1.2,Math.max(-1.2,x)),l=-.16*(1-A*A)*m(.45,1,d)+.045*Math.sin(A*5.1+1.3)*m(.4,.62,d),p=.055*d*(.6+.4*Math.sin(A*2.3+.7))*f(s),g=.04*d*(.6+.4*Math.sin(s*2.9+2.1))*f(A),B=t[0]*p+n[0]*g+.018*Math.sin(e.y*1.7+i*.9)*d,w=t[1]*p+n[1]*g+.018*Math.sin(e.y*1.3+c*1.1)*d;return new te(B,l,w)}var Xy={value:Pr.points.slice(0,-1).map((e,o)=>new xt(...e,...Pr.points[o+1]))},$y=`
  varying vec2 vEntryRest;
  varying float vBladeH;

  uniform mat4 uShMatrix;
  varying vec4 vShCoord;
  ${fi}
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
  const float ISLAND_TOP = ${Xg.toFixed(2)};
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
`,Sg=`varying float vBladeSide, vBladeNear, vBladeAlong, vGust; varying vec3 vBladeW, vDeep;
`,Zy=`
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
  #endif`,ew=`
  { float near_=1.-smoothstep(24.,58.,length(cameraPosition.xz-vEntryRest)); vDeep=vec3(1.);
  if(near_>0.){ vec2 q=vEntryRest; float hill=.5+.5*sin(2.3*q.x+1.7*sin(1.1*q.y+.6*q.x))*sin(2.6*q.y-1.4*sin(.9*q.x-.7*q.y)), open_=smoothstep(.02,mix(.92,.56,hill),clamp(vBladeH,0.,1.));
    vDeep=mix(vec3(1.),mix(vec3(.38,.51,.58),mix(vec3(.92,.96,.97),vec3(1.10,1.11,1.03),hill),open_),near_${De?"*mix(.22,1.,smoothstep(8.,22.,length(cameraPosition.xz-vEntryRest)))":""}); } }`,tw="diffuseColor.rgb *= 1. + vGust * vec3(.62, .52, .30) * (.30 + .70 * smoothstep(.10, .80, vBladeH));";function xa(e,o,n=!1,t=[1,1,1],a=!1,r=!1,i=!1,c=null){let[h,d,m]=t.map(A=>A.toFixed(4));e.onBeforeCompile=A=>{(o==="blade"||o==="tree")&&(A.uniforms.uGardenBrush=No()),A.uniforms.uWt=ao.t,o==="blade"&&(A.uniforms.uWindMean=ao.spd,A.uniforms.uGustDir=ao.gust,A.vertexShader=`uniform float uWindMean; uniform vec3 uGustDir;
`+A.vertexShader),o==="tree"&&c&&Object.assign(A.uniforms,c),A.uniforms.uMirror=Zg,A.uniforms.uLod=Wc,A.uniforms.uLodFar=D1,A.uniforms.uLodNear=Oc,A.uniforms.uLodFeet=z1,A.uniforms.uLodRamp=Ui,A.uniforms.uWidenMax=$g,A.uniforms.uMirrorKeep=_1,A.uniforms.uMirrorScale=KA,A.uniforms.uStepC=vn.c,A.uniforms.uStepHalf=vn.half,A.uniforms.uHouseC=vn.hc,A.uniforms.uHouseHalf=vn.hh,xo&&(o==="blade"||o==="petal")&&(Object.assign(A.uniforms,xo.uniforms),A.vertexShader=Lr+ar+(o==="blade"?C0:"")+A.vertexShader,A.fragmentShader=Lr+ar+A.fragmentShader),o==="tree"&&(A.vertexShader=A.vertexShader.replace("#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )","#if 1")),o==="tree"&&n&&(A.vertexShader=nh+A.vertexShader.replace("#include <beginnormal_vertex>",`#include <beginnormal_vertex>
 objectNormal=leafMotion()*objectNormal;`)),o==="tree"&&(A.vertexShader=yd+A.vertexShader.replace("#include <defaultnormal_vertex>",`objectNormal=trunkRotation(treeAnchor(${n?"_leaf_pivot":"position"}).y)*boughRotation()*shootRotation()*objectNormal;
#include <defaultnormal_vertex>`)),o==="blade"&&n&&(A.vertexShader=`#define HAS_HEIGHT
attribute float _height;
`+A.vertexShader),o==="petal"&&n&&(A.vertexShader=`#define HAS_FLOWER_FLEX
attribute float _flower_flex;
`+A.vertexShader),o==="petal"&&r&&(A.fragmentShader=`varying float vFlowerForm, vFlowerTone; varying vec2 vFlowerUV;
`+A.fragmentShader.replace("#include <map_fragment>",""),A.vertexShader=`attribute float flowerForm, flowerWind, flowerTone; varying float vFlowerForm, vFlowerTone; varying vec2 vFlowerUV;
`+A.vertexShader,A.vertexShader=`#define HAS_FLOWER_ROOT
attribute vec3 _flower_root;
`+A.vertexShader),o==="blade"&&a&&(A.vertexShader=`#define HAS_PHASE
#ifndef SWARD
attribute float _phase;
#endif
`+A.vertexShader),o==="blade"&&r&&i?(A.vertexShader=`#define HAS_ROOT
#define ROOT_REL
#ifndef SWARD
attribute vec4 _root3q;
uniform vec3 uRootC, uRootH;
#endif
#define _root3 (uRootC + uRootH * _root3q.xyz)
#define _root (_root3.xz)
`+A.vertexShader,A.uniforms.uRootC=qi.c,A.uniforms.uRootH=qi.h,A.vertexShader=A.vertexShader.replace("attribute float _height;",`#ifndef SWARD
attribute vec4 _height4;
#endif
#define _height (_height4.x)`).replace("#include <color_vertex>",`#ifdef SWARD
 swardPoint();
 vColor = swTint;
#else
#include <color_vertex>
#endif`),A.vertexShader=`#define SWARD_SCALE vec3(${h}, ${d}, ${m})
`+H2+A.vertexShader,A.uniforms.uSward=kt.uniform):o==="blade"&&r&&(A.vertexShader=`#define HAS_ROOT
attribute vec2 _root;
`+A.vertexShader),A.uniforms.uGrassLean=ro.uLean,A.uniforms.uGrassFlut=ro.uFlut,A.uniforms.uGrassTex=ro.uTex,A.uniforms.uGrassMin=ro.uMin,A.uniforms.uGrassSize=ro.uSize,A.uniforms.uTrunk=so.uTrunk,A.uniforms.uBranch=so.uBranch,o==="tree"&&(A.uniforms.uGustDir=ao.gust),A.uniforms.uTreeBase=so.uBase,A.uniforms.uTreeH=so.uHeight,A.uniforms.uFlutter=so.uFlutter,A.uniforms.uTreeC=so.uCentre,A.uniforms.uTreeW=so.uWidth,A.uniforms.uLeafScale=Ls.uniforms.uLeafScale,A.uniforms.uShMatrix=vt.matrix,A.uniforms.uShMap=vt.map,A.uniforms.uShSize=vt.size,A.uniforms.uShOn=vt.on,A.uniforms.uShLite=vt.lite,(o==="blade"||o==="petal")&&(Object.assign(A.uniforms,Pc.uniforms),A.vertexShader=`#define HAS_PART
`+uc()+A.vertexShader),o==="blade"&&(A.uniforms.uBladeSun=Tt,A.vertexShader=`#ifndef BLADE_FAR
#define BLADE_NEAR
#endif
`+Sg+Ai+A.vertexShader,A.fragmentShader=Sg+`uniform vec3 uBladeSun;
#ifdef SHADE_AT_POINTS
varying float vShade;
#endif
`+A.fragmentShader),o!=="tree"&&(A.uniforms.uRearEntry=Xy,A.uniforms.uRearEntryBounds={value:new xt(Math.min(...Pr.points.map(s=>s[0]))-.6,Math.min(...Pr.points.map(s=>s[1]))-.6,Math.max(...Pr.points.map(s=>s[0]))+.6,Math.max(...Pr.points.map(s=>s[1]))+.6)},A.vertexShader=`uniform vec4 uRearEntry[8];
`+A.vertexShader,A.fragmentShader=`uniform vec4 uRearEntry[8]; uniform vec4 uRearEntryBounds; varying vec2 vEntryRest; varying float vBladeH;
`+A.fragmentShader.replace("#include <alphatest_fragment>",`


        if(all(greaterThan(vEntryRest,uRearEntryBounds.xy)) && all(lessThan(vEntryRest,uRearEntryBounds.zw))) {
        float entryDistance=1000.0;
        for(int i=0;i<8;i++) {
          vec2 a=uRearEntry[i].xy,b=uRearEntry[i].zw,v=b-a;
          float t=clamp(dot(vEntryRest-a,v)/max(dot(v,v),.00001),0.0,1.0);
          entryDistance=min(entryDistance,length(vEntryRest-(a+t*v)));
        }
        ${o==="petal"?"if(entryDistance<.46) discard;":""}
        }
        ${o==="petal"&&xo?`
        #ifdef LOOK_GROUND
        vec2 rootDelta=vEntryRest-uTreeFoot;
        if(dot(rootDelta,rootDelta)<2.62) discard;
        if(groundMask(vEntryRest).r>.004 && footTraffic(vEntryRest).g>.128) discard;
        #endif
        #ifdef LOOK_LAWN


        if(fract(sin(dot(floor(vEntryRest*8.),vec2(12.99,78.23)))*43758.55) < .64*smoothstep(45.,110.,length(cameraPosition.xz-vEntryRest))) discard;
        #endif
        `:""}
        ${o==="petal"?`${vu}



        diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.44,.40,.23),.68*smoothstep(42.,110.,length(cameraPosition.xz-vEntryRest)));`:""}
        #include <alphatest_fragment>`),A.fragmentShader=Bo+A.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
 ${o==="blade"?`diffuseColor.rgb=sceneMeadowPigment(diffuseColor.rgb,vEntryRest);



         #ifdef LOOK_LAWN


         { float lf = smoothstep(45., 110., length(cameraPosition.xz - vEntryRest));
           diffuseColor.rgb*=mix(mix(.72,.97,lf),mix(1.22,1.03,lf),clamp(vBladeH,0.,1.)); }
         #else
         diffuseColor.rgb*=mix(.72,1.22,clamp(vBladeH,0.,1.));
         #endif
         #ifdef LOOK_GROUND
         diffuseColor.rgb=groundPaint(diffuseColor.rgb,vEntryRest);
         #endif
         ${Zy}
         diffuseColor.rgb*=vDeep;
         ${tw}
         `:""} {
#ifdef SHADE_AT_POINTS
 float msh = vShade;
#else
 float msh = meadowShadow();
#endif
 diffuseColor.rgb *= sceneTurfLight(msh) * sceneTurfTint(msh); ${o==="blade"?"diffuseColor.rgb = sceneTurfSoft(diffuseColor.rgb, length(cameraPosition.xz - vEntryRest));":""} }`)),A.vertexShader=$y+A.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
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

        if(_root3.y<.135){ float off_=length(cameraPosition.xz-_root); if(off_<16.) gk*=mix(smoothstep(.02,.30,turfRim(_root,_root3.y,.5)),1.,smoothstep(9.,16.,off_)); }
        transformed *= gk < .02 ? vec3(0.) : vec3(bladeWidth,gk,bladeWidth);
        #endif
        // STATION_ROOT_SCALE
        #ifdef BLADE_NEAR

        vBladeAlong=length(transformed*vec3(${h}, ${d}, ${m}))*(1.+.78*(1.-hem));
        #endif
        #ifdef LOOK_GROUND
        transformed.y += footSink / ${d};
        #endif
        transformed += _root3 / vec3(${h}, ${d}, ${m});
        #endif
        vec3 wpos = (modelMatrix * vec4(transformed, 1.0)).xyz;
        vEntryRest = wpos.xz;
        ${o==="tree"?`vec3 anchor=treeAnchor(${n?"_leaf_pivot":"wpos"});
             ${n?"transformed.xyz = _leaf_pivot + 1.06 * uLeafScale * (leafMotion()*(wpos-_leaf_pivot));":""}
             transformed.xyz=moveTrunk(moveBranch(transformed.xyz),anchor);`:`vec4 fld = texture2D(uGrassTex, (wpos.xz - uGrassMin) / uGrassSize);
             vec2 lean = fld.rg;
             float spd = fld.b;





             ${o==="petal"?`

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
                   transformed+=right*(sign(uv.x-.5)*halfWidth)/vec3(${h},${d},${m});
                 }
                 dspW+=vec2(cos(seed*6.28),sin(seed*6.28))*.017;


                 float curve = 4.*flex*(1.-flex);
                 dspW *= flex;
                 dspW += vec2(cos(seed*6.28),sin(seed*6.28))*(.009+.013*variation)*curve;
                 #ifdef HAS_FLOWER_ROOT
                 dspW*=flowerWind;
                 #endif
                 #endif
                 transformed.y -= 0.6 * dot(dspW,dspW) / ${d};
                 vec2 dsp = dspW / vec2(${h}, ${m});`:`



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
                 transformed.y-=hf*.72*.78*compressed/${d};
                 hf*=1.-.78*compressed;

                 vec2 homeDelta=wpos.xz-vec2(-1.75014,-4.38657);
                 vec2 homeLocal=vec2(dot(homeDelta,vec2(.6436,-.7654)),dot(homeDelta,vec2(-.7654,-.6436)));
                 vec2 outside=max(abs(homeLocal)-vec2(6.45,4.26),vec2(0.));
                 float foundation=1.-smoothstep(.25,2.4,length(outside));
                 transformed.y-=hf*.72*.43*foundation/${d};
                 hf*=1.-.43*foundation;
                 #endif
                 vBladeH = hf;
                 ${o==="blade"?ew:""}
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
                   keep = mix(1.0, mix(uLodFeet, keep, smoothstep(${al[0].toFixed(1)}, ${al[1].toFixed(1)}, lodDist)), uLod);
                   widest = mix(1.4, uWidenMax, smoothstep(2., 13., lodDist));
                 }



                 float fade=1.-keep, widthShare=keep;
                 if (uMirror > 0.5) {
                   widthShare=min(keep,uMirrorKeep);
                   float farShare=min(uMirrorKeep,.085);
                   keep=min(keep,mix(uMirrorKeep,farShare,smoothstep(2.6,8.,lodDist*uMirrorScale)));
                   fade=widthShare-keep;
                 }
                 if (r1 > keep) transformed.xyz = vec3(0.0, -1.0e4, 0.0);


                 float grow = uMirror < .5 || fade>0. ? smoothstep(0., max(.0001,min(fade,${De?".36":".18"}*keep)), keep-r1) : 1.;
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
                 transformed.x += fromRoot.x / ${h};
                 transformed.z += fromRoot.y / ${m};
                 #ifdef ROOT_REL
                 ${N2}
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
                 transformed.y -= (hgt - sqrt(max(hgt * hgt - dot(dspW, dspW), 0.0))) / ${d};
                 vec2 dsp = dspW / vec2(${h}, ${m});`}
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
      }`)},(o==="blade"||o==="petal"&&r)&&(e.alphaToCoverage=!0),e.needsUpdate=!0}function ow(e,o,n){let t=e.geometry,a=t.attributes._height,r=t.attributes.position;if(a&&!t.userData.bladeRestBaked){let c=e.matrixWorld.elements,h=r.count,d=[];for(let p=0;p<8;p++){let g=o[p],B=o[p+1];d.push(g&&B?[g[0],g[1],B[0],B[1]]:[0,0,0,0])}let m=(p,g,B)=>{let w=Math.min(Math.max((B-p)/(g-p),0),1);return w*w*(3-2*w)},A=1/n.y,s=performance.now(),f=r.array,l=a.array;for(let p=0;p<h;p++){let g=f[p*3],B=f[p*3+1],w=f[p*3+2],x=c[0]*g+c[4]*B+c[8]*w+c[12],E=c[2]*g+c[6]*B+c[10]*w+c[14],y=Math.min(Math.max(l[p],0),1),v=1e3;for(let[Q,D,M,_]of d){let H=M-Q,U=_-D,q=Math.min(Math.max(((x-Q)*H+(E-D)*U)/Math.max(H*H+U*U,1e-5),0),1),W=x-(Q+q*H),N=E-(D+q*U);v=Math.min(v,Math.hypot(W,N))}let u=1-m(.3,1.05,v),b=y*.72*.78*u;y*=1-.78*u;let C=x+1.75014,I=E+4.38657,S=C*.6436-I*.7654,R=-C*.7654-I*.6436,T=Math.max(Math.abs(S)-6.45,0),z=Math.max(Math.abs(R)-4.26,0),k=1-m(.25,2.4,Math.hypot(T,z));b+=y*.72*.43*k,y*=1-.43*k,f[p*3+1]=B-b*A,l[p]=y}r.needsUpdate=!0,a.needsUpdate=!0,t.userData.bladeRestBaked=!0,console.info(`blades: rest-pose corridor + foundation baked into ${h} verts in ${(performance.now()-s).toFixed(0)} ms`)}for(let c of["normal","uv","_flower_flex"])t.attributes[c]&&t.deleteAttribute(c);let i=t.attributes.color;if(i&&i.array instanceof Float32Array){let c=new Uint8Array(i.count*i.itemSize);for(let h=0;h<c.length;h++)c[h]=Math.round(Math.min(Math.max(i.array[h],0),1)*255);t.setAttribute("color",new be(c,i.itemSize,!0))}}function nw(e){let o=e.geometry.userData.bladeChunks,n=e.geometry.index;if(!o||o.length<2||!n)return[e];let t=e.geometry,a=t.attributes.position,r=n.array,i=new te,c=o.map(d=>{let m=new et;for(let[s,f]of Object.entries(t.attributes))m.setAttribute(s,f);m.setIndex(new be(r.subarray(d.start,d.start+d.count),1));let A=new lt;if(t.userData.meadowRepack&&d.min&&d.max)A.min.set(...d.min).divide(e.scale),A.max.set(...d.max).divide(e.scale);else for(let s=d.start;s<d.start+d.count;s++)A.expandByPoint(i.fromBufferAttribute(a,r[s]));return m.boundingBox=A,m.boundingSphere=A.getBoundingSphere(new Zt),m.userData=t.userData,m});e.geometry=c[0],t.setIndex(null);for(let d of Object.keys(t.attributes))t.deleteAttribute(d);let h=[e];for(let d=1;d<c.length;d++){let m=new ke(c[d],e.material);m.name=e.name+"_c"+d,m.userData=e.userData,m.castShadow=e.castShadow,m.receiveShadow=e.receiveShadow,e.parent.add(m),m.position.copy(e.position),m.quaternion.copy(e.quaternion),m.scale.copy(e.scale),Qs.push(m),h.push(m)}return console.info(`blades: split into ${c.length} frustum-culled chunks`),h}var Vi=Math.min(2,Math.max(1,Math.floor((navigator.hardwareConcurrency||4)/4)));xn.useWorkers?.(Vi);var x1=1,rw=()=>{x1++===0&&xn.useWorkers?.(Vi);let e=!0;return()=>{e&&--x1===0&&xn.useWorkers?.(0),e=!1}},e3=new MessageChannel,t3=[];e3.port1.onmessage=()=>t3.shift()();var vr=()=>new Promise(e=>{t3.push(e),e3.port2.postMessage(0)}),y1=0,On=async e=>{performance.now()-y1<4||(e&&oo(e),await vr(),y1=performance.now())},Je={t0:Ly};if(dt){let e=(o,n,t)=>{let a=o[n];a&&(o[n]=function(...r){let i=performance.now();Je[t+"First"]||(Je[t+"First"]=i),Je[t+"N"]=(Je[t+"N"]||0)+1;let c=a.apply(this,r);return c&&c.then?c.then(h=>(Je[t+"Last"]=performance.now(),h)):c})};e(xn,"decodeGltfBufferAsync","meshopt"),e(window,"createImageBitmap","bitmap")}var ks=new c0().setMeshoptDecoder(xn),Oi=/island_world_phone/.test(Lg)?new ga().setWorkerLimit(Vi).setTranscoderPath(new URL("./basis/",location.href).href).detectSupport(He):null;Oi&&(ks.setKTX2Loader(Oi),Oi.init());var Ft=Xe.get("fish")!=="0"?oh({scene:Pe,time:ao.t,light:e=>en(e,Tt,vt,Xt)}):null;Ft&&So.push(Ft.group);var w1=[],c1=[],Kt=null,Hc=await Ng;Ng=null;oo({type:"stage",stage:"decoding"});Je.fetched=performance.now();var aw=dt&&Xe.has("meadowrest")&&!B1&&!T1,o3=()=>Promise.all([h0({url:zy,abs:Fg,cache:"background"},()=>{}),aw?h0({url:_y,abs:Hg,cache:"background"},()=>{}):null]);async function Mg([e,o],n){Je.meadowFetched=performance.now();let t={rest:o,twins:o?0:T1?Gf:65536,workerUrl:new URL("./meadow-worker.js?v="+rn,import.meta.url).href,workers:n},a=B1?ks:new c0().register(r=>t.plugin=new yc(r,t));try{let r=await a.parseAsync(e,"./");return t.plugin&&(Je.meadowDecode=Math.round(t.plugin.ms)),Je.meadowParsed=performance.now(),r}finally{t.rest=null}}var kc,Ts=Hc&&o3();Ts&&Ts.catch(()=>{});Hc&&ks.parse(Hc,"./",async e=>{Hc=null,Je.parsed=performance.now(),!B1&&typeof Worker<"u"&&navigator.hardwareConcurrency>=4&&(navigator.deviceMemory||4)>=4&&!Xe.has("interior")&&!navigator.connection?.saveData&&(kc=Ts.then(u=>Mg(u,1)),kc.catch(()=>{}),Ts=null),await Dy,oo({type:"stage",stage:"building",frac:0}),await vr();let o=e.scene;e=null,wd(o,qe,Ds);let n=o.getObjectByName(me.nodes.house);n?.updateWorldMatrix(!0,!1);let t=n?.matrixWorld.clone().invert().elements,a={},r=new Map;{let u=[];o.traverse(b=>{b.isMesh&&b.userData.lodOf!==void 0&&u.push(b)});for(let b of u){let C=r.get(b.userData.lodOf)||{};C[b.userData.lodLevel]=b.geometry.index,r.set(b.userData.lodOf,C),b.removeFromParent()}u.length&&console.info(`phone levels: ${r.size} meshes baked in the file - no simplifier`)}let i=u=>{let b=u;for(;b.parent;)b=b.parent;return b},c=async u=>{if(!u.isMesh)return;let b=u.geometry.userData&&u.geometry.userData.quant;if(b&&!u.geometry.userData.dequantized){u.geometry.userData.dequantized=!0;let oe=performance.now();for(let[J,j]of Object.entries(b)){let K=performance.now(),G=J==="POSITION"?"position":J==="TEXCOORD_0"?"uv":J.startsWith("TEXCOORD_")?"uv"+J.slice(9):J.toLowerCase(),P=u.geometry.attributes[G];if(!P)continue;let Y=P.isInterleavedBufferAttribute?P.data.array:P.array;if(!(Y instanceof Int16Array))continue;let ae=P.itemSize,ie=P.count,re=new Float32Array(ie*ae),fe=P.isInterleavedBufferAttribute?P.data.stride:ae,Ae=P.isInterleavedBufferAttribute?P.offset:0,Be=j.c,ye=j.h.map(xe=>xe/32767);for(let xe=0;xe<ie;xe+=16384){xe&&await On();let Ie=Math.min(ie,xe+16384);for(let Ee=xe,ce=Ae+xe*fe;Ee<Ie;Ee++,ce+=fe)for(let le=0;le<ae;le++){let ge=Y[ce+le];re[Ee*ae+le]=Be[le]+ye[le]*(ge<-32767?-32767:ge)}}u.geometry.setAttribute(G,new be(re,ae)),dt&&(Je.dequantDetail=Je.dequantDetail||[]).push([u.name,J,+(performance.now()-K).toFixed(1),P.isInterleavedBufferAttribute?"IL":"BA"])}let L=u.material?.name;if(L===me.materials.houseRoofBoards&&Ah(u.geometry.attributes.position),L===me.materials.houseRoofBoards&&(lm(u.geometry),cm(u.geometry)),(L===me.materials.houseRoofBoards||L===me.materials.houseRoofEdgeTrim||L?.startsWith(me.prefixes.housePlaster))&&im(u.geometry.attributes.position),L?.startsWith(me.prefixes.housePlaster)){let J=Mm(u.geometry);dt&&J&&(Je.posts=J),Sm(u.geometry,be)}let F=performance.now();u.geometry.boundingBox=null,u.geometry.boundingSphere=null,u.geometry.attributes._tree_id||u.geometry.computeBoundingSphere(),dt&&(Je.dequant=Je.dequant||[]).push([u.name,Math.round(performance.now()-oe),"sphere",Math.round(performance.now()-F)])}if(u.material?.name?.endsWith(me.substrings.oil)){if(!pr){u.visible=!1;return}u.geometry=u.material.name.includes(me.substrings.leaf)?pr.leaf:pr.wood;for(let oe=u;oe&&oe!==o;oe=oe.parent)oe.position.set(0,0,0),oe.quaternion.identity(),oe.scale.set(1,1,1),oe.updateMatrix();u.updateWorldMatrix(!0,!1)}if(u.name.includes(me.substrings.clothes)){let oe=u.geometry.attributes.normal;if(oe&&!(oe.array instanceof Float32Array)){let L=new Float32Array(oe.count*3);for(let F=0;F<oe.count;F++)for(let J=0;J<3;J++)L[F*3+J]=oe.getComponent(F,J);u.geometry.setAttribute("normal",new be(L,3))}}if(u.name.includes(me.substrings.bench)){u.position.set(26.8,u.position.y,-2.3),u.updateWorldMatrix(!0,!1),u.geometry.dispose();let oe=u.matrixWorld.elements,L=u.scale;u.geometry=sh(L,De,(F,J)=>Vt(oe[0]*F/L.x+oe[8]*J/L.z+oe[12],oe[2]*F/L.x+oe[10]*J/L.z+oe[14])-oe[13])}u.name.includes(me.substrings.clothes)&&e2(u,Vt),u.material?.name===me.materials.pier&&(u.geometry.dispose(),u.geometry=$m(De)),u.material?.name===me.materials.boat&&(u.geometry.dispose(),u.geometry=Um(De));let C=u.material,I=C&&(C.emissiveMap||C.map)||null;I&&(I.colorSpace=Qo,u.userData.uniformPlaster=!!C?.name?.startsWith(me.prefixes.housePlaster),C?.name?.startsWith(me.prefixes.housePart)&&(I.anisotropy=Math.min(8,He.capabilities.getMaxAnisotropy()))),go.has("warp")&&C?.name?.startsWith(me.prefixes.housePart)&&(u.userData.houseWarp=!0,u.updateWorldMatrix(!0,!1),u.geometry.boundingBox||u.geometry.computeBoundingBox(),Rc.union(u.geometry.boundingBox.clone().applyMatrix4(u.matrixWorld))),u.geometry.attributes.color_1&&(u.geometry.setAttribute("color",u.geometry.attributes.color_1),u.geometry.deleteAttribute("color_1"));let S=!!u.geometry.attributes.color,R=!!C?.name?.includes(me.substrings.bark),T=!!C?.name?.includes(me.substrings.leaf),z=!!C?.name?.endsWith(me.substrings.oil)&&(R||T);z&&T&&(I=Ed());let k=Object.keys(me.pictures).find(oe=>I?.name===me.pictures[oe]);k&&(I=Bd(k),I.anisotropy=Math.min(8,He.capabilities.getMaxAnisotropy()));let Q=T,D=!Q&&C&&C.name&&C.name.includes(me.substrings.petal);if(u.name===me.nodes.water){_s=Hp({renderer:He,camera:_e,scene:Pe,memoryTier:De,time:ao.t,shadow:vt,boatWaterline:zg,sun:Tt,dev:dt&&Xe.get("wdev")?Xe.get("wdev").split(","):[],ground:xo,mirror:{MIRROR:Zg,MIRROR_KEEP:_1,LOD:Wc,knobs:gt,applyBladeLod:il,skip:nn,leaf:Ls,holdFrame:()=>(E1&1)===1,lods:gr||g1}}),En=_s.mesh,ba.setRipples(_s.ripples),u.visible=!1,u.userData.replaced=!0;return}let M=new Rt({map:I,vertexColors:Q||R?S:S&&!I,side:nt,fog:!0});M.name=C?.name||"",C?.name===me.materials.pier&&Zm(M,qr.level),C?.userData.tint&&M.color.setRGB(...C.userData.tint);let _=C?.name===me.materials.housePaintRetint||C?.name===me.materials.houseRearDoor;if((_||C?.name?.startsWith(me.prefixes.houseWindow)&&u.geometry.attributes.position.count===4)&&(u.geometry.boundingBox||u.geometry.computeBoundingBox(),gh(u.geometry.boundingBox,_)),(C?.name===me.materials.boat||C?.name===me.materials.rope)&&Ym(M,u,C.name===me.materials.rope),!I&&!S&&C&&M.color.copy(C.emissive&&C.emissive.getHex()?C.emissive:C.color),(D||Q)&&(u.renderOrder=1),Q&&(u.userData.treeCards=!0),R&&(u.userData.treeBark=!0),Q&&(M.alphaTest=.5,M.transparent=!1,I||console.warn("tree cards: no atlas texture in the GLB")),C?.name?.startsWith(me.prefixes.houseWindow)){u.geometry.boundingBox||u.geometry.computeBoundingBox();let oe=Gu(u.geometry.boundingBox);u.geometry.attributes.position.count>4&&(M.polygonOffset=!0,M.polygonOffsetFactor=1,M.polygonOffsetUnits=0,u.renderOrder=.5),M.onBeforeCompile=L=>{L.uniforms.uWindowSky=Og,L.uniforms.uSkyShift=Un.shift,L.uniforms.uSkyNear=Un.near,L.uniforms.uVisibleSun=qc,L.uniforms.uVisibleSunOn=C1;let F=Z0.materials[C.name]||{reflection:1,blur:1};L.uniforms.uGlazing={value:new Te(F.reflection,F.blur)},L.uniforms.uRoomPaint=Vc,L.uniforms.uDrape={value:oe},L.uniforms.uRoomSettings={value:new Te(F.interior||0,F.roomVariation||0)},L.uniforms.uBlindOpening={value:F.blindOpening||0},L.uniforms.uFrontDaylight={value:F.frontDaylight||0},L.uniforms.uRoomSun=Tt,L.uniforms.uFrontGlazing={value:F.frontGlazing||0},L.uniforms.uSideCurtains={value:F.sideCurtains||0},L.uniforms.uGlazingLift={value:F.lift||0},L.vertexShader=`varying vec3 vGlassWorld; varying vec3 vGlassNormal; varying vec2 vGlassUv;
`+L.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
          vGlassWorld = (modelMatrix * vec4(position, 1.0)).xyz;
          vGlassNormal = inverseTransformDirection(normalize(normalMatrix * normal), viewMatrix);
          vGlassUv = uv;`),L.fragmentShader=DA+zA+_A+Wu+`float wcNoise(vec2 p){ vec2 i=floor(p), f=fract(p); f=f*f*(3.-2.*f); float a=fract(sin(dot(i,vec2(12.9898,78.233)))*43758.5453), b=fract(sin(dot(i+vec2(1.,0.),vec2(12.9898,78.233)))*43758.5453), c=fract(sin(dot(i+vec2(0.,1.),vec2(12.9898,78.233)))*43758.5453), d=fract(sin(dot(i+vec2(1.,1.),vec2(12.9898,78.233)))*43758.5453); return mix(mix(a,b,f.x),mix(c,d,f.x),f.y); }
uniform sampler2D uWindowSky,uRoomPaint; uniform vec2 uGlazing,uRoomSettings; uniform float uDrape,uBlindOpening,uFrontDaylight,uFrontGlazing,uSideCurtains,uGlazingLift; uniform vec3 uRoomSun; varying vec3 vGlassWorld; varying vec3 vGlassNormal; varying vec2 vGlassUv;
`+L.fragmentShader.replace("#include <opaque_fragment>",`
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
          ${go.has("house")?`{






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
            ${Ou}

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
          #include <opaque_fragment>`)},M.customProgramCacheKey=()=>"painted-window-glass-v368b"}u.userData.uniformPlaster&&am(M,qe,yf,Tt,vt,Bo,Xt);let H=!!C?.name?.startsWith(me.prefixes.houseChimney),U=!!C?.name?.startsWith(me.prefixes.houseFlashing);(H||U)&&Bh(M,qe,Tt,vt,Bo,Xt,U);let q=u.name.includes(me.substrings.bench);q&&ch(M,Tt,vt,Bo,Xt);let W=!!C?.name?.startsWith(me.prefixes.houseGarden);if(W&&q0(M,Tt,vt,Bo,Xt,null,C.name===me.materials.doorStep),C?.name?.startsWith(me.materials.houseSillFlowers)&&(u.visible=!1,u.userData.replaced=!0),u.material=M,u.userData.basic=M,u.userData.oilTree=z,u.userData.keepPainted=W||q||H||U||u.userData.uniformPlaster||S&&!I||D||!z&&(R||T),Qs.push(u),Lh(u.name,C?.name)){if(u.castShadow=!(De&&(R||u.name.includes(me.substrings.clothes))),u.receiveShadow=!0,De&&(R||u.name.includes(me.substrings.clothes))&&nn.push(u),De&&R&&(u.userData.lightenRatio=.1,u.userData.lightenError=.06),De&&u.name.includes(me.substrings.clothes)&&(u.userData.lightenRatio=.3),u.name.includes(me.substrings.house)?(bg(u,Wn.pad,"house"),bn.addOccluder(u)):u.name.includes(me.substrings.bench)&&bg(u,1.9),u.name.includes(me.substrings.bench)){let oe=new te(1,0,0).transformDirection(u.matrixWorld),L=new te(0,0,1).transformDirection(u.matrixWorld),F=u.geometry.boundingBox.getCenter(new te).applyMatrix4(u.matrixWorld),J=u.geometry.attributes.position,j=new te,K=-1e9;for(let P=0;P<J.count;P++)K=Math.max(K,j.fromBufferAttribute(J,P).applyMatrix4(u.matrixWorld).y);let G=new Map;for(let P=0;P<J.count;P++){if(j.fromBufferAttribute(J,P).applyMatrix4(u.matrixWorld),j.y<K-.12)continue;let Y=j.clone().sub(F).dot(oe),ae=Math.round(Y/.05),ie=G.get(ae);(!ie||j.y>ie.y)&&G.set(ae,{a:ae*.05,y:j.y,f:j.clone().sub(F).dot(L)})}Gc.setPerch({c:F,along:oe,front:L,bins:[...G.values()].sort((P,Y)=>P.a-Y.a)})}else u.name.includes(me.substrings.clothes)&&Py(u,1.8);u.name.includes(me.substrings.bench)&&bn.addBench(u)}else u.receiveShadow=!0;if(z&&T&&(u.receiveShadow=!0),u.name===me.nodes.meadow||u.parent?.name===me.nodes.meadow){let it=function(de,Ze){let V=1/0,Z=1/0,se=1/0,he=-1/0,ue=-1/0,Re=-1/0;for(let Me=de*3;Me<Ze*3;Me+=3){let We=$[Me],st=$[Me+1],Bt=$[Me+2];V=Math.min(V,We),Z=Math.min(Z,st),se=Math.min(se,Bt),he=Math.max(he,We),ue=Math.max(ue,st),Re=Math.max(Re,Bt)}return{min:[V,Z,se],max:[he,ue,Re]}},oe=i(u).getObjectByName(me.nodes.meadowTable),L=oe&&(oe.geometry||oe.children[0]?.geometry);if(!L){console.warn("meadow repack: no WEB_meadow_table");return}let F=u.geometry,J=F.userData||{};oo({type:"stage",stage:"expanding"});let j=J.patterns||[],K={root:L.attributes.position,col:L.attributes.color||null,ph:L.attributes._phase,cnt:L.attributes._count,pat:L.attributes._pattern},G=!!F.attributes.color,P=K.root.count,Y=F.attributes.position.count,ae=performance.now();oe.updateWorldMatrix(!0,!1);let ie=(oe.geometry?oe:oe.children[0]).matrixWorld,re=new te,fe=Uint16Array.from({length:P},(de,Ze)=>K.pat.getX(Ze)),Ae=j.map(de=>de.join()===f0),Be=j.map(de=>de.length/3),ye=j.map(de=>de.join()===f0?qA:de),xe=Uh(F,u.scale,t,xo,Ft?.footprint),Ie=T1,{fileStart:Ee,bph:ce,capacity:le}=await sp(K.cnt,K.ph,Ie,On),ge=new Int16Array(le*4),Qe=G?null:new Uint8Array(le*3),Le=new Uint16Array(le),Ge=0,we=j.map(de=>D2(Math.max(...de)+1,de,f0)),Ve=[],Se=[],Fe=new Uint32Array(P+1),$=new Float32Array(P*3);for(let de=0;de<P;de++){(de&16383)===0&&de&&await On({type:"stage",stage:"expanding",frac:.6*de/P});let Ze=Math.round(K.root.getX(de)*32767),V=Math.round(K.root.getY(de)*32767),Z=Math.round(K.root.getZ(de)*32767);re.set(Ze,V,Z).divideScalar(32767).applyMatrix4(ie),$[de*3]=re.x,$[de*3+1]=re.y,$[de*3+2]=re.z;let se=Ee[de+1]-Ee[de],he=ce[de];if(Fe[de]=Ge,ce[de]=he===65535?0:he,Ie&&ce[de]>=Gf)continue;let ue=xe(re.x,re.y,re.z,Ee[de],se,ce[de]/65535),Re=ue?se:Ie?0:se&1;if(!Re)continue;let Me=ue?Wh(re.x,re.y,re.z,t,Vt,F.attributes.position,Ee[de],u.scale):0,We=V+Math.round(Me*(32767/ie.elements[5]));ue&&we[fe[de]]&&(Ve.push(Ge),Se.push(se),z2(F.attributes.position,Ee[de],se,re.y,Vt(re.x,re.z),u.scale));let st=T2(ue,se===8&&Ae[fe[de]]);for(let Bt=0;Bt<Re;Bt++){let at=(Ge+Bt)*4;ge[at]=Ze,ge[at+1]=We,ge[at+2]=Z,ge[at+3]=st,Le[Ge+Bt]=he}if(Qe){let Bt=Math.round(K.col.getX(de)*255),at=Math.round(K.col.getY(de)*255),an=Math.round(K.col.getZ(de)*255);for(let Ut=0;Ut<Re;Ut++)Qe[(Ge+Ut)*3]=Bt,Qe[(Ge+Ut)*3+1]=at,Qe[(Ge+Ut)*3+2]=an}Ge+=Re}Fe[P]=Ge,Ee[P]!==Y&&console.warn("meadow repack: vertex count mismatch",Ee[P],Y);let pe=de=>Fe[de+1]>Fe[de]&&ge[Fe[de]*4+3]!==0;{let de=new te,Ze=new $t,V=new te;ie.decompose(de,Ze,V),Math.abs(Ze.w)<.9999&&console.warn("meadow repack: the table node is rotated; roots will be off"),qi.c.value.copy(de),qi.h.value.copy(V)}F.attributes._height&&!F.attributes._height4&&(F.setAttribute("_height4",F.attributes._height),F.deleteAttribute("_height"));let Ce={},Oe=de=>{let Ze=de.isInterleavedBufferAttribute?de.data.array:de.array,V=de.itemSize,Z=de.isInterleavedBufferAttribute?de.data.stride:V,se=de.isInterleavedBufferAttribute?de.offset:0,he=new Ze.constructor(Ge*V);for(let ue=0;ue<P;ue++){let Re=Fe[ue+1]-Fe[ue];if(!Re)continue;let Me=Fe[ue]*V,We=Ee[ue]*Z+se;for(let st=0;st<Re;st++,Me+=V,We+=Z)for(let Bt=0;Bt<V;Bt++)he[Me+Bt]=Ze[We+Bt]}return new be(he,V,de.normalized)},ze=await ip(F.attributes,Fe,Ee,On,!Ie);if(ze){Ce.position=ze.position,_2(ze.position.array,Ve,Se);for(let de=0;de<P;de+=32768)L2(ze.position.array,ge,Fe[de],Fe[Math.min(P,de+32768)]),await On()}else for(let[de,Ze]of Object.entries(F.attributes))Ce[de]=Ge<Y?Oe(Ze):Ze;Ie&&await On(),Ce._root3q=new be(ge.subarray(0,Ge*4),4,!0),Ce._phase=new be(Le.subarray(0,Ge),1,!0),Qe&&(Ce.color=new be(Qe.subarray(0,Ge*3),3,!0));let ht=(de,Ze,V)=>de.isInterleavedBufferAttribute?new Vn(de.data,de.itemSize,de.offset+Ze*de.data.stride,de.normalized):new be(de.array.subarray(Ze*de.itemSize,V*de.itemSize),de.itemSize,de.normalized),rt=L.userData||{},St=t2(Ce,Fe,u.scale,ie,$g.value,gt),mt=rt.bladeChunks&&rt.bladeChunks.length?rt.bladeChunks:[{bladeStart:0,bladeCount:P}],Mt=[];for(let de=0;de<mt.length;de++){let Ze=mt[de],V=Ze.bladeStart+Ze.bladeCount,{min:Z,max:se}=it(Ze.bladeStart,V),he=Ze.max?[0,1,2].map(We=>Math.max(Ze.max[We]-se[We],Z[We]-Ze.min[We],0)):[1,1,1],ue=Math.ceil(Ze.bladeCount/4),Re=Ie?Fe:Ee,Me=Ze.bladeStart;for(;Me<V;){let We=Me,st=0;for(;We<V&&We-Me<ue;){let ct=Re[We+1]-Re[We];if(st+ct>65535)break;st+=ct,We++}We===Me&&(We=Me+1);let Bt=1048576,at=St(Me,We),{tileOf:an}=at,Ut=new Float64Array(We-Me),Mo=0,Fs=0,Yi=0;for(let ct=Me;ct<We;ct++)pe(ct)&&(Ut[Mo++]=(an[ct-Me]*65536+ce[ct])*Bt+(ct-Me),Fs+=Be[fe[ct]]||0,Yi+=ye[fe[ct]]?.length||0);Ut.subarray(0,Mo).sort();let sn=new Uint16Array(Fs*3+Yi),$e=new Float32Array(Mo),Qt=new Uint32Array(Mo),co=new Uint32Array(Mo),Ot=Fs*3,Pt=Fe[Me],In=Fe[We],Lo=0,Cn=0,Sa=Ot;at.first=new Uint32Array(at.groups[0].length+1).fill(Mo),delete at.tileOf;for(let ct=0;ct<Mo;ct++){let yo=Me+Ut[ct]%Bt,Er=ce[yo];for(;Cn<=an[yo-Me];)at.first[Cn++]=ct;let Ma=j[fe[yo]],Hs=Fe[yo]-Pt;for(let cn=0;cn<Ma.length;cn++)sn[Lo++]=Hs+Ma[cn];$e[ct]=Math.fround(Er/65535),Qt[ct]=Lo;let Qa=ye[fe[yo]];for(let cn=0;cn<Qa.length;cn++)sn[Sa++]=Hs+Qa[cn];co[ct]=Sa}let{min:ji,max:Sn}=it(Me,We);for(let ct=0;ct<3;ct++)ji[ct]-=he[ct],Sn[ct]+=he[ct];Mt.push({vA:Pt,vB:In,index:sn,min:ji,max:Sn,lodR1:$e,lodEnd:Qt,slimEnd:co,whole:Ot,cells:at}),Me=We}await On({type:"stage",stage:"expanding",frac:.6+.4*(de+1)/mt.length})}oe.removeFromParent(),L.dispose(),Je.meadow=performance.now(),console.info(`meadow repack: ${P} blades, ${Ge+" of "+Y+(Ie?" verts (phone: half the blades)":" verts")}, ${j.length} patterns, ${Mt.length} sub-chunks (uint16) expanded in ${(performance.now()-ae).toFixed(0)} ms`),u.updateWorldMatrix(!0,!1);let Gt=new te;u.matrixWorld.decompose(new te,new $t,Gt),M.vertexColors=!0,M.needsUpdate=!0,xa(M,"blade",!0,Gt.toArray(),!0,!0,!0);let io=[];Mt.forEach((de,Ze)=>{let V=new et;for(let[he,ue]of Object.entries(Ce))V.setAttribute(he,ht(ue,de.vA,de.vB));ze&&ze.paint(V,de.vA,de.vB),V.setIndex(new be(de.index,1)),de.index=null;let Z=new lt;Z.min.set(...de.min).divide(u.scale),Z.max.set(...de.max).divide(u.scale),V.boundingBox=Z,V.boundingSphere=Z.getBoundingSphere(new Zt),V.userData=F.userData;let se;Ze===0?(se=u,u.geometry=V):(se=new ke(V,u.material),se.name=u.name+"_c"+Ze,se.userData=u.userData,se.castShadow=u.castShadow,se.receiveShadow=u.receiveShadow,u.parent.add(se),se.position.copy(u.position),se.quaternion.copy(u.quaternion),se.scale.copy(u.scale),Qs.push(se)),io.push(se),fn.push({mesh:se,c:de})}),F.dispose(),console.info(`blades: ${io.length} frustum-culled sub-chunks`),u.userData.keepPainted=!0,u.userData.shadowRole={material:C?.name,cast:!1,receive:!0,response:"meadow"};return}if(u.name===me.nodes.meadowTable||u.parent?.name===me.nodes.meadowTable){u.visible=!1;return}let N=(C?.name||"").startsWith(me.prefixes.housePart);if(S&&!I&&!W&&!N){u.updateWorldMatrix(!0,!1);let oe=new te;u.matrixWorld.decompose(new te,new $t,oe),ow(u,Pr.points,oe),xa(M,"blade",!!u.geometry.attributes._height,oe.toArray(),!!u.geometry.attributes._phase,!!u.geometry.attributes._root),u.geometry.attributes._root||console.warn("meadow: no _root attribute - blade LOD inactive (run scripts/optimize_glb.sh)"),nw(u),u.geometry.attributes._phase||console.warn("meadow: no _phase attribute in the GLB - blades fall back to a patch-scale pseudo-random (re-export for per-blade wind)")}else if(D){u.updateWorldMatrix(!0,!1);let oe=new te;u.matrixWorld.decompose(new te,new $t,oe);let L=await gu(u,On);if(L){if(M.map=null,M.transparent=!1,xa(M,"petal",!0,oe.toArray(),!1,!0),Fc){let J=u.geometry.attributes._flower_root;Fc.attach(u,j=>{let K=Math.sin(J.getX(j)*12.9898+J.getZ(j)*78.233)*43758.5453;return K-Math.floor(K)})}u.castShadow=!1;let F=pu(u,L,!!Fc);F&&(Pi.push(F),Qs.push(...F.meshes)),De&&nn.push(u,...F?.meshes||[])}else M.alphaTest=.5,M.forceSinglePass=!0}else if(u.parent&&u.parent.name===me.nodes.island&&I&&!D){if(xo){let oe=Kh(u,t,Ca.island,qr.level.value);en(oe.material,Tt,vt,Xt,{leafy:!0,low:!0}),Pe.add(oe),So.push(oe)}Ft&&Ft.sampleGround(u),Wn.grid||setTimeout(()=>{Wn.grid||Gy(u)},1500)}else if(u.name===me.nodes.tree||R){so.init(pr.box),w1.push(u),Wn.trunk={x:Zn[0]+.2,z:Zn[2]+.03,r:2.1,top:so.base+.55*so.height};let oe=Ml(u.geometry);xa(M,"tree",!1,[1,1,1],!1,!1,!1,oe);let L=new Gs({depthPacking:Ns,side:nt});xa(L,"tree",!1,[1,1,1],!1,!1,!1,oe),L.customProgramCacheKey=()=>"wood-depth-v755";{let F=M.onBeforeCompile;M.onBeforeCompile=J=>{F(J),J.uniforms.uBarkFlat=jy,J.vertexShader=Uy+J.vertexShader.replace("#include <project_vertex>",qy+"#include <project_vertex>"),J.fragmentShader=`#define HAS_GIRTH
uniform vec3 uBarkFlat; varying float vGirth;
`+J.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
 diffuseColor.rgb = mix(uBarkFlat, diffuseColor.rgb, smoothstep(0.012, 0.035, vGirth));`)}}u.customDepthMaterial=L}else if(Q){w1.push(u);let oe=Ml(u.geometry);xa(M,"tree",Xs(u.geometry,"_leaf_pivot"),[1,1,1],!1,!1,!1,oe),z&&T&&Vy(I);let L=M.onBeforeCompile;if(M.onBeforeCompile=F=>{if(L&&L(F),z){F.uniforms.uOilSun=Tt,F.uniforms.uOilLive=Xt,F.uniforms.uCanopyC=Qc.centers,F.uniforms.uCanopyR=Qc.radii,F.uniforms.uCanopyRight=Qc.right,F.uniforms.uCanopyDepth=Qc.depth;let J=`uniform vec3 uCanopyC[6]; uniform vec3 uCanopyR[6];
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
            `,j=De?`#define SHADE_AT_POINTS
varying vec3 vCanopy;
`:"",K=`uniform vec3 uOilSun; uniform float uOilLive;
`+(j&&j+J+Ai),G=Xs(u.geometry,"_leaf_seed");F.vertexShader=K+`varying vec3 vOilNormal, vLeafRest; varying vec3 vOilPosition; varying float vSunSide; varying float vLeafSeed, vClump, vCrest;
`+F.vertexShader.replace("#include <defaultnormal_vertex>",`#include <defaultnormal_vertex>
 vOilNormal = inverseTransformDirection(normalize(transformedNormal), viewMatrix);`).replace("#include <project_vertex>",`vLeafRest=position;
             vOilPosition = (modelMatrix * vec4(transformed,1.0)).xyz;




             vSunSide = dot(normalize(${Xs(u.geometry,"_leaf_pivot")?"_leaf_pivot":"vOilPosition"} - vec3(uTreeC.x, uTreeBase + 0.72 * uTreeH, uTreeC.y)), normalize(normalize(mix(vec3(.840,.242,.485),uOilSun,uOilLive)) + vec3(0.0, 0.8, 0.0)));
             vLeafSeed = ${G?"_leaf_seed":"0.5"};
             vClump = treeRow(4).w;
             vCrest = treeGust(_leaf_pivot,0.);
             ${j&&`{ vec3 sunDir=normalize(mix(vec3(.840,.242,.485),uOilSun,uOilLive)), through=normalize(vOilPosition-cameraPosition);
               vCanopy=vec3(0.,dot(through,sunDir)>.2?crownThin(vOilPosition,through):0.,0.); vShade=1.;
               if(distance(vOilPosition,cameraPosition)<80.){ vCanopy.x=pow(canopyTransmission(vOilPosition,sunDir),.7); vCanopy.z=canopySkin(vOilPosition); vShade=pointShadeFast(vShCoord.xyz/vShCoord.w); }
             }`}
             #include <project_vertex>`),F.fragmentShader=Bo+(j&&j+`varying float vShade;
`||J)+Id+`uniform vec3 uOilSun; uniform float uOilLive; varying vec3 vOilNormal, vLeafRest; varying vec3 vOilPosition; varying float vSunSide; varying float vLeafSeed, vClump, vCrest;
            `+F.fragmentShader.replace("#include <map_fragment>",Ig).replace("#include <opaque_fragment>",`
              vec3 sunDir=normalize(mix(vec3(.840,.242,.485),uOilSun,uOilLive));










              vec3 leafKey=normalize(sunDir+vec3(0.,.6,0.));

              float plate=smoothstep(30.,75.,length(cameraPosition-vOilPosition));
              vec3 through=normalize(vOilPosition-cameraPosition);
              float against=smoothstep(.30,.88,dot(through,sunDir));
              bool counts=plate<1.||against>0.;
              float facing=clamp(dot(normalize(vOilNormal),leafKey)*.5+.5,0.,1.);








              ${j?"float shell=vCanopy.x;":"float shell=1.; if(counts)shell=pow(canopyTransmission(vOilPosition,sunDir),.7);"}
              float form=smoothstep(-0.55,0.65,vSunSide);
              float r1=fract(vLeafSeed*13.37), r2=fract(vLeafSeed*47.11+.31);

              float group=smoothstep(14.,56.,length(cameraPosition-vOilPosition));
              float score=mix(.40,.23,group)*facing+mix(.65,.78,group)*shell+mix(.18,.08,group)*(r1-.5);








              float own=1.; ${j?"own=vShade;":"if(counts)own=meadowShadowFast();"}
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

              float under=0.;
              if(nearLeaf>0.){
                vec3 side=normalize(cross(sunDir,vec3(0.,1.,0.)));
                float fleck=smoothstep(.60,.74,texture2D(uGardenBrush,vec2(dot(vOilPosition,side),dot(vOilPosition,cross(side,sunDir)))*.47+vec2(.05,.03)*vCrest).r+.10*(r1-.5));
                value=max(value,nearLeaf*fleck*smoothstep(.10,.55,shell)*(.62+.25*form));
                under=nearLeaf*smoothstep(.02,.50,dot(normalize(vOilNormal),through));
              }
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

              col=mix(col,mix(vec3(.062,.128,.016),vec3(.415,.452,.046),smoothstep(.25,.85,value))*(.80+.36*r2),under*smoothstep(.10,.50,value)*.62);
              float backlit=pow(max(0.,dot(normalize(vOilPosition-cameraPosition),sunDir)),4.);
              float amber=nearLeaf*backlit*shell*(.22+.78*skyFace);
              col+=amber*vec3(.114,.080,.009);


              if(nearLeaf>0.){
                float skin=${j?"vCanopy.z":"canopySkin(vOilPosition)"}, shaded=1.-smoothstep(.30,.75,value);
                col*=mix(1.,mix(.66,1.10,skin),nearLeaf*shaded);
                col+=nearLeaf*shaded*skin*skyFace*skyFace*(.3+1.4*r1)*vec3(.014,.030,.019);
                col+=nearLeaf*shaded*(1.-skyFace)*skin*(.2+.9*r2)*vec3(.024,.036,.005);
              }
              { float l=dot(col,vec3(.2126,.7152,.0722)); col=max(vec3(0.),mix(vec3(l),col,1.+.06*nearLeaf*(1.-value)))*mix(vec3(1.),vec3(1.03,1.03,.96),nearLeaf); }
              if(plate>0.)col=mix(col,paintedCrown(vLeafRest,vSunSide,vClump,r2),plate);

              if(vCrest>0.){
                float shown=smoothstep(.02,.34,dot(col,vec3(.2126,.7152,.0722)));
                col=mix(col,mix(vec3(.082,.142,.076),vec3(.400,.470,.215),shown),.62*vCrest*smoothstep(.55,.92,fract(vLeafSeed*61.7))*(1.-.45*plate));
                col*=1.+.24*vCrest*shown;
              }


              if(against>0.){
                float thin=${j?"vCanopy.y":"crownThin(vOilPosition,through)"};
                thin=clamp(smoothstep(-.10,1.02,thin)+.30*(spray-.5)+.42*(paint.r-.5)+.30*(r2-.5)+.36*vClump,0.,1.);
                vec3 glow=mix(vec3(.040,.098,.030),vec3(.125,.205,.034),smoothstep(.12,.56,thin)); glow=mix(glow,vec3(.262,.345,.046),smoothstep(.50,.98,thin))*(.58+.36*r1+.50*skyFace);
                col=mix(col,max(col,glow),against*smoothstep(.05,.45,thin)*(1.-.85*smoothstep(.22,.62,value)));
              }


              float edge=1.-smoothstep(.48,.91,diffuseColor.a);
              outgoingLight=col*mix(mix(brush,1.,.58*edge),1.,.55*group);
              outgoingLight+=nearLeaf*edge*lit*vec3(.042,.044,.008);
              #include <opaque_fragment>`)}F.fragmentShader=F.fragmentShader.replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
#ifdef USE_COLOR
  totalEmissiveRadiance *= vColor.rgb;
#endif`)},z){let F=new Gs({depthPacking:Ns,map:I,alphaTest:.5,side:nt});xa(F,"tree",Xs(u.geometry,"_leaf_pivot"),[1,1,1],!1,!1,!1,oe);let J=F.onBeforeCompile;F.onBeforeCompile=j=>{J(j),j.fragmentShader=j.fragmentShader.replace("#include <map_fragment>",Ig)},F.customProgramCacheKey=()=>"leaf-depth-v223-"+u.name,u.customDepthMaterial=F}M.customProgramCacheKey=()=>"treecards-"+u.name,console.log(`tree cards: ${u.geometry.attributes.position.count} verts, tint ${S?"COLOR_0":"none"}, canopy ${so.height.toFixed(1)} m x ${so.uWidth.value.toFixed(1)} m`)}else u.name.includes(me.substrings.clothes)&&(u.userData.shadowDynamic=!0,ku(M),bt.pending=u);let O=S&&!I&&!W&&!(C?.name||"").startsWith(me.prefixes.housePart)||D,X=u.userData.uniformPlaster||H||U||q||W||Q||O;X||en(M,Tt,vt,Xt,{wind:u.name===me.nodes.tree||R,turf:u.parent?.name===me.nodes.island,glass:!!C?.name?.startsWith(me.prefixes.houseWindow),roof:C?.name===me.materials.roofPaint1||C?.name===me.materials.roofPaint2,bark:R,soft:u.name.includes(me.substrings.clothes),stiff:De&&u.name.includes(me.substrings.clothes),skim:C?.name===me.materials.boat||C?.name===me.materials.pier,trim:C?.name===me.materials.houseRoofEdgeTrim,houseCentre:new te(...yf.center),ground:u.parent?.name===me.nodes.island?xo:null,bank:{level:qr.level,time:ao.t}}),u.userData.keepPainted=!0,u.userData.shadowRole={material:C?.name,cast:u.castShadow,receive:u.receiveShadow,response:Q?"translucent canopy":O?"meadow":X?"authored sun/fill":"shared sun/fill"};let ee=u.geometry.userData.lod&&r.get(u.geometry.userData.lod.id),ne=u.userData.uniformPlaster?"walls":C?.name===me.materials.roofPaint1?"roof":null;if(ne){a[ne]=u;let oe=u.geometry.attributes.position;for(let L of new Set([u.geometry.index,ee?.near,ee?.far]))L?.array&&tu(L.array,F=>oe.getZ(F)+3.52)}eu(a.roof,a.walls),C?.name===me.materials.ground&&M.side===nt&&(M.side=G1,M.shadowSide=nt,ou(u,M,qe)),ee&&gr?ee.near?u.userData.lodPending={near:ee.near,far:ee.far||null}:ee.far&&(u.userData.lod={near:u.geometry.index,far:ee.far,on:"near"},gr.add(u)):Gn&&!ee&&!O&&!Q&&!D&&u.geometry.index&&u.geometry.index.count>=r1*3&&Gn.push(u),wa&&!O&&!Q&&!D&&u.geometry.index&&u.geometry.index.count>=r1*3&&wa.push(u)},h=await Ky;h&&await xn.ready,pr=h&&Ld(_d(xn,h),{keep:De?Ls.keep:1,phone:De});let d=[];o.traverse(u=>{u.isMesh&&d.push(u)});let m=[],A=performance.now();for(let u=0;u<d.length;u++){let b=d[u];performance.now()-A>4&&(oo({type:"stage",stage:"building",frac:u/d.length}),await vr(),A=performance.now()),y1=performance.now();let C=performance.now();await c(b),dt&&m.push([b.name,Math.round(performance.now()-C)])}dt&&(Je.visits=m.sort((u,b)=>b[1]-u[1]).slice(0,8)),Je.visited=performance.now(),Pe.add(o),So.push(o),Ue.doors=(()=>{let u=o.getObjectByName(me.nodes.house);return u?Br.map(b=>u.localToWorld(new te(...b.at))):[]})(),n&&(Ue.view=sg(n,yt)),Ue.door=Ue.doors[0]||null;{let u=o.getObjectByName(me.nodes.house);if(u){u.updateWorldMatrix(!0,!1);let b=u.matrixWorld.clone().invert(),C=new te;ba.setKeepOut((I,S)=>(C.set(I,u.matrixWorld.elements[13],S).applyMatrix4(b),C.x>-5.3&&C.x<8.32&&C.z>-8.18&&C.z<1.16))}}let s,f=!1;Ue.prefetch=()=>{if(f||Xe.has("capture")||!window.caches||document.hidden||navigator.connection?.saveData)return;f=!0;let u=du(Fi);s=caches.open("isola-world").then(async b=>{if(await b.match(u))return null;let C=await fetch(u,{priority:"low"});if(!C.ok)return null;let I=0,S=Fi?2309096:2246376,T=await(C.body&&typeof TransformStream=="function"?new Response(C.body.pipeThrough(new TransformStream({transform(z,k){I+=z.byteLength,Ue.state==="loading"&&(Ue.progress=Math.max(Ue.progress||0,.55*Math.min(I/S,1))),k.enqueue(z)}}))):C).blob();return T.size!==(Fi?2309096:2246376)?null:(b.put(u,new Response(T)).catch(()=>{}),T)}).catch(()=>null),s.then(()=>setTimeout(()=>{s=null},15e3))},Ue.load=async()=>{if(Ue.state!=="idle"||Xe.has("nohouse"))return;Ue.state="loading",Ue.t0=performance.now();let u=Ue.T={};Ue.progress=0;let b=s;s=null;let C,I=ks;try{if(C=rw(),Fi){let R=new ga().setWorkerLimit(Vi).setTranscoderPath(new URL("./basis/",location.href).href).detectSupport(He);I=new c0().setMeshoptDecoder(xn).setKTX2Loader(R)}let{loadInterior:S}=await import("./interior-7D4FMVGM.js");await S({approaching:b,yieldTask:vr,THREE:qe,scene:Pe,loader:I,phone:Fi,still:vo,levelsWorker:Xe.has("nolevels")?null:new URL("./simplify-worker.js?v="+rn,import.meta.url).href,onProgress:R=>{Ue.T===u&&Ue.state==="loading"&&(Ue.progress=Math.max(Ue.progress,R))},root:o,collide:Wn,memoryTier:De,marks:u,lookat:Q1,pose:Xe.get("interior"),renderer:He,camera:_e,fly:_o,clipAlso:[me.nodes.meadow,me.nodes.island],roof:{box:Rc,names:me}}),Ue.state="ready",window.INTERIOR_READY=!0,console.info(`house: in ${Math.round(performance.now()-Ue.t0)} ms`),Ue.pending&&(jr().show("100%",null),window.HOUSE_WALK.enter())}catch(S){Ue.state="failed",jr().hide(),console.error("the house failed to load",S)}finally{Ue.pending&&(Ue.pending=!1,wn.releaseMovement()),C?.(),I!==ks&&I.ktx2Loader.dispose()}},(Xe.has("interior")||dt&&Xe.has("scroll"))&&Ue.load();let l=()=>{--x1===0&&xn.useWorkers?.(0),Oi&&Oi.dispose()},p=async()=>{let u=C=>oo({type:"stage",stage:"warming",frac:C}),b;for(let C=0;C<2;C++)try{u(.035),b=await(kc||(Ts||o3()).then(I=>Mg(I,Vi)));break}catch(I){console.warn("meadow load",I),await Promise.allSettled([m0(Fg),m0(Hg)])}finally{kc=Ts=null}if(l(),!b){M2("The meadow could not load.");return}{u(.09);let C=b.scene;b=null,C.userData.terrainProfile!==Ds.version&&console.warn("meadow: terrain profile "+C.userData.terrainProfile+" vs the core's "+Ds.version);let I=[];C.traverse(S=>{S.isMesh&&I.push(S)});for(let S of I)await On(),await c(S);if(u(.19),Ft&&Ft.clearMeadow(C,YA),Na(C,new Set),fn.length&&!Xe.has("capture")){C.updateMatrixWorld(!0);let S=fn[0].mesh,R=[...jA(),L1.material(S.material)].filter(T=>T!==S.material).map(T=>ru(S,T));await cl(qe,He,Pe,C,R,"meadow",null,T=>u(.19+.19*T)).catch(T=>console.warn("meadow staging",T))}Pe.add(C),So.push(C),Je.meadowReady=performance.now(),mu().then(S=>{S&&console.info(`cache: ${S} old world file${S>1?"s":""} removed`)})}};{let u=null,b=null;if(o.traverse(I=>{I.isMesh&&I.userData.treeBark&&(u=I),I.isMesh&&I.userData.treeCards&&(b=I)}),b&&pr){let I=Cd(b.geometry,"_leaf_seed");Ls.attach(b,S=>I.getX(S),!0)}u&&pr&&(u.userData.lod={near:u.geometry.index,far:pr.far,on:"near"},Ur.add(u));let C=u&&await Yy;if(C&&(await xn.ready,Cg=Rd(u,Qd(xn,C),De)),u&&!u.castShadow){let I=Hu(u.geometry.attributes.position,[31.38,Md+.5,-3.01],10.5);I&&(Pe.add(I),nn.push(I))}}Je.twigs=performance.now(),await vr();let g=vd(o,me);if(g){if(go.has("warp"))for(let u of g.spots)u.add(Jy(u,Rc));Gc.setRoof(g.spots,g.yaw)}o.traverse(u=>{u.isMesh&&u.material?.name===me.materials.chimneyFlue&&u.material.color.setHex(1971729)});{let u=o.getObjectByName(me.nodes.house),b=null;if(o.traverse(C=>{C.isMesh&&C.material?.name===me.materials.doorStep&&(b=C)}),u){u.updateWorldMatrix(!0,!1);let C,I,S=[];u.traverse(W=>{W.material?.name?.startsWith(me.prefixes.houseWindow)&&W.geometry.attributes.position.count===4&&S.push(W),W.material?.name===me.materials.houseRearDoor&&(C=W),W.material?.name===me.materials.housePaintRetint&&(I=W)}),l2(o,me,u);let R=Iu(),T=Mc=Cu(),z=new Ta().setFromMatrix4(u.matrixWorld).invert();for(let W of[R,T])q0(W.material,Tt,vt,Bo,Xt,null,W===T),W.userData.houseWarp=!0,W.castShadow=!0,W.userData.keepPainted=!0,u.add(W),Ur.add(W);R.userData.seenThrough=()=>!!window.HOUSE_WALK?.ajar,R.geometry.boundingSphere.radius+=.09,R.customDepthMaterial=new Gs({depthPacking:Ns,side:nt});for(let W of[R.material,R.customDepthMaterial])mh(W,ro,ao.t,z);let k=W=>en(W,Tt,vt,Xt);fm(qe,k,u,S,!0);{let W=u.getObjectByName("window_beads");W&&rc(W.geometry)}[I,C].forEach((W,N)=>{if(W)for(let O of xm(W,Br[N],k,u))v1?.add(O)});let{w:Q,d:D}=Fn,M=u.localToWorld(new te(Fn.x,0,Fn.z)),_=new te(1,0,0).transformDirection(u.matrixWorld),H=new te(0,0,1).transformDirection(u.matrixWorld),U=new Te(_.x,_.z).normalize();vn.c.value.set(M.x,M.z,U.x,U.y),vn.half.value.set(Q/2+.06,D/2+.06),xo&&(xo.uniforms.uStoneFrame.value.copy(vn.c.value),xo.uniforms.uStoneHalf.value.set(Q/2,D/2));let q=u.localToWorld(new te((yt.x[0]+yt.x[1])/2,0,(yt.z[0]+yt.z[1])/2));if(vn.hc.value.set(q.x,q.z,U.x,U.y),vn.hh.value.set((yt.x[1]-yt.x[0])/2-.42,(yt.z[1]-yt.z[0])/2-.42),xo&&(xo.uniforms.uHomeFrame.value.copy(vn.hc.value),xo.uniforms.uHomeHalf.value.copy(vn.hh.value)),b){b.updateWorldMatrix(!0,!1);let W=b.geometry.index?b.geometry.toNonIndexed():b.geometry.clone(),N=u.matrixWorld.clone().invert().multiply(b.matrixWorld),O=W.attributes.position,X=new te,ee=new te,ne=[],oe=-1e9,L=1e9;for(let J=0;J<O.count;J+=3){if([0,1,2].every(P=>(X.fromBufferAttribute(O,J+P).applyMatrix4(N),ul.old(X.x,X.y,X.z))))continue;let j=0,K=0;for(let P=0;P<3;P++)X.fromBufferAttribute(O,J+P).applyMatrix4(N),j+=X.x/3,K+=X.z/3;if(!(j>1.3&&j<3.16&&K>.62&&K<1.56)){ne.push(J);continue}for(let P=0;P<3;P++)ee.fromBufferAttribute(O,J+P).applyMatrix4(b.matrixWorld),oe=Math.max(oe,ee.y),L=Math.min(L,ee.y)}if(oe>-1e8){let J=new et;for(let[Y,ae]of Object.entries(W.attributes)){let ie=new ae.array.constructor(ne.length*3*ae.itemSize);ne.forEach((re,fe)=>ie.set(ae.array.subarray(re*ae.itemSize,(re+3)*ae.itemSize),fe*3*ae.itemSize)),J.setAttribute(Y,new be(ie,ae.itemSize,ae.normalized))}b.geometry.dispose(),b.geometry=J,L-=.23;let j=oe-L,K=uh(Q,j,D);K.applyMatrix4(new je().makeBasis(_,new te(0,1,0),H).setPosition(M.x,L+j/2,M.z)),K.applyMatrix4(b.matrixWorld.clone().invert());let G=b.material.clone();q0(G,Tt,vt,Bo,Xt),dh(G);let P=new ke(K,G);P.name="IQ_door_step_stone",P.castShadow=b.castShadow,P.receiveShadow=b.receiveShadow,P.userData={...b.userData},P.position.copy(b.position),P.quaternion.copy(b.quaternion),P.scale.copy(b.scale),b.parent.add(P)}let F=Br.find(J=>J.tint&&J.frame===me.materials.doorStep);if(F){let J=b.geometry.index?b.geometry.toNonIndexed():b.geometry,j=J.attributes.position,K=u.matrixWorld.clone().invert().multiply(b.matrixWorld),G=new te,P=[],Y=[];for(let ae=0;ae<j.count;ae+=3){let ie=0,re=0,fe=0,Ae=1e9;for(let ye=0;ye<3;ye++)G.fromBufferAttribute(j,ae+ye).applyMatrix4(K),ie+=G.x/3,re+=G.y/3,fe+=G.z/3,Ae=Math.min(Ae,G.y);(ie>F.x[0]-.08&&ie<F.x[1]+.08&&fe>F.hinge[1]-.105&&fe<F.hinge[1]+.035&&Ae>F.y[0]-.025&&re>F.y[0]+.01?Y:P).push(ae)}if(Y.length){let ae=Be=>{let ye=new et;for(let[xe,Ie]of Object.entries(J.attributes)){let Ee=new Ie.array.constructor(Be.length*3*Ie.itemSize);Be.forEach((ce,le)=>Ee.set(Ie.array.subarray(ce*Ie.itemSize,(ce+3)*Ie.itemSize),le*3*Ie.itemSize)),ye.setAttribute(xe,new be(Ee,Ie.itemSize,Ie.normalized))}return ye},ie=ae(P),re=ae(Y);for(let Be of[ie,re])Be.computeBoundingSphere(),Be.computeBoundingBox();J!==b.geometry&&J.dispose(),b.geometry.dispose(),b.geometry=ie;let fe=b.material.clone();fe.onBeforeCompile=b.material.onBeforeCompile,fe.customProgramCacheKey=b.material.customProgramCacheKey,fe.color.multiply(new tt(...F.tint)),fe.name=b.material.name+"_frame";let Ae=new ke(re,fe);Ae.name="IQ_rear_door_frame",Ae.castShadow=b.castShadow,Ae.receiveShadow=b.receiveShadow,Ae.userData={...b.userData},Ae.position.copy(b.position),Ae.quaternion.copy(b.quaternion),Ae.scale.copy(b.scale),b.parent.add(Ae),rc(re)}}rc(b.geometry)}}}console.info("shadow-audit-v166 "+JSON.stringify(Qs.map(u=>({name:u.name,...u.userData.shadowRole,movingDepth:!!u.customDepthMaterial}))));{let u=o.getObjectByName(me.nodes.island),b=new lt().setFromObject(u||o);ro.init(b)}if(window.S=Pe,window.RENDERER=He,window.CAM=_e,window.CTRL=S1,window.PHYS={Wind:Wi,Grass:ro,Tree:so,Cloth:bt,Part:Pc},s3(!0),Je.halve0=performance.now(),De){let u=[];ll(Pe,b=>u.push(b),Ia);for(let b of u)d0(b,1024)&&await On()}Je.halve=performance.now();let B=Gn&&Gn.length?mg(Pe,Gn):[],w=wa&&wa.length?gg(wa):null,x=u=>!!u.material?.name?.includes(me.substrings.bark),E=u=>!!u.userData.sashRanges||(u.name===me.nodes.island||u.parent?.name===me.nodes.island)&&!u.userData.lod?.far||!!u.geometry.attributes._leaf_pivot||!!u.geometry.attributes._root3q||u===bt.mesh||u===bt.pending;if(gr&&yr&&!Xe.has("fulldetail")){Hi=s1(i1(Pe,1500,E));for(let{o:u}of Hi)(x(u)||u.name===me.nodes.island||u.parent?.name===me.nodes.island)&&(u.userData.keepThin=0)}m1=$A(Qs,me),p1=[...m1,...Pi.flatMap(u=>u.meshes).map(u=>({mesh:u,drift:.95}))],Mc&&(Mc.geometry.computeBoundingBox(),p1.push({mesh:Mc,drift:.35}));{let u=o.getObjectByName(me.nodes.house);u&&(u.updateWorldMatrix(!0,!1),Gi=Vs(u.matrixWorld))}Pe.traverse(u=>{let b=Si(u,me);b&&vo.add(u,b)});let y=Na(Pe,new Set([(bt.mesh||bt.pending)&&(bt.mesh||bt.pending).geometry,...B.map(u=>u.geometry)]));if(console.info(`memory: ${(y/1048576).toFixed(0)} MB of CPU geometry copies released after upload`),Je.release=performance.now(),go.has("warp")){let u=Rc,b={uHB0:{value:u.min.clone()},uHB1:{value:u.max.clone()}},C=S=>{Object.assign(S.uniforms,b);let R=/uniform mat4 uShMatrix/.test(S.vertexShader)&&/vShCoord\s*=/.test(S.vertexShader);S.vertexShader=`uniform vec3 uHB0, uHB1;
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
          #include <project_vertex>`)},I=S=>{if(S.userData.warped)return;S.userData.warped=!0;let R=S.onBeforeCompile,T=S.customProgramCacheKey.bind(S);S.onBeforeCompile=(z,k)=>{R&&R(z,k),C(z)},S.customProgramCacheKey=()=>T()+"-warp",S.needsUpdate=!0};Pe.traverse(S=>{if(!(!S.isMesh||!S.userData.houseWarp)){for(let R of Array.isArray(S.material)?S.material:[S.material])I(R);S.castShadow&&(S.customDepthMaterial?I(S.customDepthMaterial):(S.customDepthMaterial=new Gs({depthPacking:Ns}),I(S.customDepthMaterial),S.userData.shadowStatic=!0))}})}let v=Cg;if(v&&(Pe.add(v),So.push(v),vo.add(v,1),Ur.add(v)),xo&&go.has("grass")){let u=Yh(Vt,ro,t,Ft?.footprint,Ca.island);en(u.material,Tt,vt,Xt,{leafy:!0}),Pe.add(u),So.push(u),vo.add(u,Si(u,me));{let I=Jh(Vt,ro,(S,R,T)=>fa(S,R,t,Ft?.footprint)<T,De);en(I.material,Tt,vt,Xt,{turf:!0}),Pe.add(I),So.push(I),vo.add(I,.2),nn.push(I)}if(Xe.get("turf")!=="0"){let I=xo.uniforms.uGroundBox.value;Rs=U2(De?"phone":"desk",{...xo.uniforms,...Pc.uniforms,uGardenBrush:No(),uTurfSun:Tt,uWt:ao.t,uWindMean:ao.spd,uGustDir:ao.gust,uGrassLean:ro.uLean,uGrassFlut:ro.uFlut,uGrassTex:ro.uTex,uGrassMin:ro.uMin,uGrassSize:ro.uSize,uShMatrix:vt.matrix,uShMap:vt.map,uShSize:vt.size,uShOn:vt.on,uShLite:vt.lite},W2(I,Vt,(S,R)=>fa(S,R,t,Ft?.footprint)),I),Pe.add(Rs.group),So.push(Rs.group),dt&&(window.TURF=Rs)}let b=t&&Zh(Vt,ro,t,De,!0);b&&(en(b.material,Tt,vt,Xt,{turf:!0}),Pe.add(b),So.push(b),Lc.add(b),vo.add(b,Si(b,me)));let C=Ft&&om((I,S)=>Ft?.ground(I,S)??Vt(I,S),ro,De);C&&(en(C.material,Tt,vt,Xt,{turf:!0}),Pe.add(C),So.push(C),Lc.add(C),vo.add(C,Si(C,me)),De&&nn.push(C));{let I=Cm(Vt,qr.level.value,(S,R,T)=>fa(S,R,t,Ft?.footprint)<T,De,Ft?.SEAT);en(I.material,Tt,vt,Xt),Pe.add(I),So.push(I),vo.add(I,.05),De&&nn.push(I)}{let I=dd(Vt,{level:qr.level,time:ao.t},De);en(I.material,Tt,vt,Xt,{leafy:!0}),Pe.add(I),So.push(I),I.userData.lod={near:I.geometry.index,far:new be(new I.geometry.index.array.constructor(0),1),on:"near"},_c.add(I),nn.push(I);let S=hd(Vt,{level:qr.level},De);S.userData.lod={near:S.geometry.index,far:I.userData.lod.far,on:"near"},Pe.add(S),So.push(S),_c.add(S),nn.push(S)}}(async()=>{oo({type:"stage",stage:"warming"});let u=Promise.resolve(null);Ft&&(u=Ft.build().catch(Q=>(console.error("station failed",Q),null)));try{await p()}catch(Q){console.error("meadow",Q),ur("The meadow could not load.");return}let b=await u;Ft&&b&&(Ur.add(Ft.picnic),Ur.add(Ft.seat)),await vr(),Ur.update(_e),Lc.update(_e),_c.update(_e);let C=cu(qe,Pe,_e,{hides:Gi?.from(_e.position)?(Q,D)=>!D.userData.houseWarp&&Gi.hides(Q):null,boxes:Q=>vo.boxesNow(Q)});try{await zo.prepare(Pe,_e,C.now,lu(He,Pe,Ba.light))}catch(Q){console.warn("compileAsync",Q)}Je.compiled=performance.now();let I=[];if(ll(Pe,Q=>{!Q.isDataTexture&&!Q.isVideoTexture&&!Q.isCubeTexture&&Q.version&&Q.image?.width&&Q.image?.height&&Q.image.complete!==!1&&I.push(Q)}),await su(He,I,Q=>oo({type:"stage",stage:"warming",frac:.415+.15*Q})),Je.uploaded=performance.now(),Je.programs=await Au(He,vr),Je.bindings=performance.now(),!Xe.has("capture")){let Q=d.filter(D=>D.visible&&!D.isSkinnedMesh&&!D.geometry.userData.dynamic&&!Array.isArray(D.material)&&D.geometry.attributes.position?.count>=16e3);if(Q.length){let D=M=>oo({type:"stage",stage:"warming",frac:.565+.185*M});await cl(qe,He,Pe,new Yt,Q,"island",null,D).catch(M=>console.warn("island staging",M))}}Je.staged=performance.now(),oo({type:"stage",stage:"warming",frac:.75}),document.hidden||await new Promise(Q=>requestAnimationFrame(Q));let S=performance.now();F1(),Je.warm=[Math.round(performance.now()-S)],oo({type:"stage",stage:"warming",frac:.94});let R=iu(He.getContext());if(bt.pending){let Q=bt.pending;await bt.prepare(Q,vr),bt.pending=null;let D=Fu(_=>en(_,Tt,vt,Xt));if(await zo.prepare(Pe,_e,[D]),Pe.add(D),So.push(D),Ur.add(D),De&&(D.castShadow=!1,nn.push(D)),!Q.castShadow){let _=Nu(bt);_&&(Pe.add(_),nn.push(_))}let M=Q.userData.lodPending;if(M&&gr){Q.userData.lodPending=null;for(let _ of["near","far"])M[_]&&(M[_]=bt.line.thin(M[_]));Q.userData.lod={near:M.near,far:M.far,on:"near"},Q.geometry.setIndex(M.near),gr.add(Q)}}await R,oo({type:"stage",stage:"warming",frac:1}),await vr(),Je.warmed=performance.now(),fl(Pe,He,Ia),setTimeout(()=>fl(Pe,He,Ia),15e3),Je.ready=performance.now(),setTimeout(()=>fu(He,C.later,Q=>zo.prepareOne(Q,Pe,_e)).then(Q=>{Je.allPrograms=[Q,performance.now()]},Q=>console.warn("later shaders",Q)),250),!Xe.has("capture")&&!navigator.connection?.saveData&&setTimeout(()=>{let Q=document.querySelector("meta[name=rooms]")?.getAttribute("content");Q&&!Xe.has("src")&&document.head.append(Object.assign(document.createElement("link"),{rel:"modulepreload",href:Q,fetchPriority:"low"}))},4e3),Ft&&b&&import("./host-L2QMXCIV.js").then(({createSeat:Q})=>{Kt=Q({renderer:He,camera:_e,scene:Pe,station:Ft,sea:En,pano:Un.panoTex,lens:(D,M,_)=>{M1.hold=1-D,_e.near=1.5+(_-1.5)*D,_e.fov=_o.fov0+(M-_o.fov0)*D,Kc()},onChange:D=>{ba.setQuiet(D),D?wn.releaseMovement():wn.syncFromCamera()}}),dt&&(window.FISHSEAT=Kt),Kt&&Xe.get("fish")==="seat"&&Kt.sit()}).catch(Q=>console.warn("the fishing seat did not load",Q)),Ft&&dt&&(window.STATION=Ft);let T=(Q,D)=>Math.round(Je[D]-Je[Q]);console.info(`load: fetch ${T("t0","fetched")} ms, parse ${T("fetched","parsed")} ms, build ${T("parsed","visited")} ms, finish ${T("visited","ready")} ms (warm-up included)`),window.T_LOAD=Je;let z=document.getElementById("loading");if(z.style.opacity=0,setTimeout(()=>z.remove(),700),oo({type:"ready"}),r3.ready(),gr&&!Xe.has("fulldetail")&&n2(Pe),Uc.ready(),dt&&Xe.get("off")){let Q=new Set(Xe.get("off").split(","));if(Q.has("post")&&a3(!1),Q.has("mirror")&&(gt.noMirror=!0),Q.has("shadow")&&(He.shadowMap.enabled=!1),Q.has("meadow"))for(let{mesh:D}of fn)D.visible=!1;Q.has("tree")&&Pe.traverse(D=>{D.isMesh&&D.geometry.attributes._tree_id&&(D.visible=!1)}),Q.has("water")&&En&&(En.visible=!1),console.info("off: "+[...Q].join(", "))}if(ks.loadAsync("./fish.glb?v="+b1).then(Q=>{let D=null;Q.scene.traverse(M=>{M.isMesh&&!D&&(D=M)}),D&&ba.leap.setModel(D)}).catch(Q=>console.warn("fish.glb did not load; no fish leaps",Q)),w){for(let Q of w)vo.has(Q.o)&&(Q.corners=Q.positions.slice());Je.lightenPending=!0,vg(w,{workerUrl:new URL("./simplify-worker.js?v="+rn,import.meta.url).href,ratio:.04,error:.4,fine:{errors:Wy,moving:wa.filter(Q=>Q.customDepthMaterial?.customProgramCacheKey?.()==="wood-depth-v346"||Q===bt.mesh||Q===bt.pending)}}).then(Q=>{Je.mirrorFar=Q;for(let D of w)D.o.userData.lod&&g1.add(D.o),D.corners&&(vo.levelsOf(D.o,D.corners),D.corners=null);console.info("mirror levels (desktop): "+Q.map(D=>`${D[0]} ${D[1]} -> ${D[2]}`).join("; ")+` in ${Q[0]?Q[0][3]:0} ms`)},Q=>console.warn("mirror levels failed; the mirror keeps every triangle",Q)).finally(()=>{Je.lightenPending=!1})}let k=()=>{if(!Hi)return;let Q=i1(Pe,1500,M=>E(M)||Hi.some(_=>_.o===M)).filter(M=>M.geometry.attributes.position.array),D=bt.mesh?.userData.lod?[bt.mesh]:[];xg([...Hi,...s1([...Q,...D])],{workerUrl:new URL("./simplify-worker.js?v="+rn,import.meta.url).href,each:M=>{M.o.userData.lod.fine&&v1.add(M.o),vo.has(M.o)&&vo.levelsOf(M.o,M.positions)}}).then(M=>{Je.eyeLevels=M,console.info("eye levels (phone): "+M.map(_=>_.join(" ")).join("; ")+` in ${M.ms} ms`)},M=>console.warn("no eye levels; the near ones stay",M))};if(Gn?.length||k(),Gn&&Gn.length){Je.lightenPending=!0;let Q=(bt.mesh||bt.pending)&&(bt.mesh||bt.pending).geometry;pg(Gn,B,{workerUrl:new URL("./simplify-worker.js?v="+rn,import.meta.url).href,far:{ratio:.04,error:.4},keep:new Set([Q])}).then(D=>{Je.lightened=D;for(let M of Gn)M.userData.lod&&(gr.add(M),vo.levelsOf(M));console.info("lightened (phone): "+D.map(M=>`${M[0]} ${M[1]} -> ${M[2]} near / ${M[3]} far tris`).join("; ")+` in ${D[0]?D[0][4]:0} ms`)},D=>{console.warn("lightening failed; the phone keeps every triangle",D),Na(Pe,new Set([(bt.mesh||bt.pending)&&(bt.mesh||bt.pending).geometry]))}).finally(()=>{Je.lightenPending=!1,Je.lighten=performance.now(),k()})}if(yn.readyAt||(yn.readyAt=performance.now()),De){let Q=new lo,D=new je,M=new Zt;bt.seen=()=>{let _=bt.mesh;return!_||_.castShadow||!_.visible?!!_&&_.castShadow:(_.geometry.boundingSphere||_.geometry.computeBoundingSphere(),M.copy(_.geometry.boundingSphere).applyMatrix4(_.matrixWorld),M.radius+=1,D.multiplyMatrices(_e.projectionMatrix,_e.matrixWorldInverse),Q.setFromProjectionMatrix(D),Q.intersectsSphere(M))}}Xe.get("tier")==="phone"&&Bn.wholeLadder()})()},e=>{m0(u1),console.error("island_world.glb failed to parse",e),ur("The island could not load.")});var n3=!0,zo=Dp({renderer:He,samples:dt&&+Xe.get("msaa")||(De&&!I1?4:2),halfKuwahara:!1});Pg=!0;au(zo.target);dt&&(window.POST=zo);var r3=Mp({renderer:He,scene:Pe,extraTextures:Ia,build:rn,overlay:Xe.has("stats"),tier:()=>({memory:De,touch:document.body.classList.contains("touch"),applied:yn.applied,ladderOn:yn.on}),load:()=>Je,targets:()=>{let e=He.domElement,o=[{name:"canvas",w:e.width,h:e.height,bpp:8}];if(o.push(...zo.targets()),En){let n=En.getRenderTarget();o.push({name:"mirror",w:n.width,h:n.height,bpp:8})}return Ba.light&&Ba.light.shadow.map&&o.push({name:"shadow",w:Ba.light.shadow.mapSize.x,h:Ba.light.shadow.mapSize.y,bpp:8}),Nc.cache&&o.push({name:"shadow cache",w:Nc.cache.width,h:Nc.cache.height,bpp:8}),o}});matchMedia("(prefers-reduced-motion: reduce)").matches&&(ao.on=!1);Kg();function a3(e){n3=e}var{SUN:Ba,placeSun:sw,setLiveLight:s3,updateShadowMapSize:iw,updateShadowUniforms:cw}=Up({scene:Pe,oilSun:Tt,plasterLive:Xt,visibleSunOn:C1,shadow:vt,knobs:gt}),Nc=qp({renderer:He,light:Ba.light,knobs:gt});dt&&(window.SHADOW_CACHE=Nc);{let e=He.shadowMap,o=e.render,n=so,t=new Te,a=n.uBranch.value.map(()=>new Te);e.render=function(...r){if(!(De&&gt.shadowHold&&gt.shadowEveryFrame!==!0)||!this.autoUpdate&&!this.needsUpdate)return o.apply(this,r);let i=n.uFlutter.value,c=[Et.heave.value,Et.roll.value,Et.pitch.value];t.copy(n.uTrunk.value),n.uTrunk.value.set(0,0),n.uBranch.value.forEach((h,d)=>{a[d].copy(h),h.set(0,0)}),n.uFlutter.value=0,Et.heave.value=Et.roll.value=Et.pitch.value=0;try{return o.apply(this,r)}finally{n.uTrunk.value.copy(t),n.uBranch.value.forEach((h,d)=>h.copy(a[d])),n.uFlutter.value=i,[Et.heave.value,Et.roll.value,Et.pitch.value]=c}}}if(dt){let{installDevPanel:e}=await import("./dev-panel-STLPR57B.js");await e({Vector3:te,MathUtils:Dt,camera:_e,FLY:_o,setCamMode:Vg,restoreHero:R1,LOOKAT:Q1,HOME_DROP:Wg,postMat:zo.material,Wind:Wi,WIND:ao,placeSun:sw,HORIZON:M1,applyHorizon:Kc,COLLIDE:Wn,groundY:Vt,windowVariants:Z0,TERRAIN_PROFILE:Ds,setPainterly:a3,setLiveLight:s3,VISIBLE_SUN:qc,BUILD:rn})}var lw=document.getElementById("fps"),l1=0,f1=performance.now(),Ea=performance.now(),ya=0,Ni=0,Ms=wr;for(let e of["pointerdown","pointermove","touchstart","keydown","wheel"])addEventListener(e,()=>{Ea=performance.now()},{passive:!0});var Qg=0,Tc=performance.now(),A1=new te;function i3(){if(!Ue.door||Ue.state==="ready"||Ue.pending||Xe.has("nohouse"))return;_e.getWorldDirection(A1);let e=!1;for(let o of Ue.doors){let n=o.x-_e.position.x,t=o.z-_e.position.z,a=Math.hypot(n,t);a>30||Math.abs(_e.position.y-o.y)>3||(Ue.state==="idle"&&a<20&&Ue.prefetch(),a<4.5&&n*A1.x+t*A1.z>.35*a&&(e=!0))}Ue.byDoor=e,e?jr().show(Ue.state==="failed"?"try again":MA.in,()=>{_o.on||Vg("fly"),wn.releaseMovement(),Ue.pending=!0,jr().show("0%",null),Ue.state==="failed"&&(Ue.state="idle"),Ue.load()}):jr().hide()}var Dc=uu(He.getContext()),Rg={position:new te,rotation:new $t,projection:new je,w:0,h:0,remember(){this.position.copy(_e.position),this.rotation.copy(_e.quaternion),this.projection.copy(_e.projectionMatrix),this.w=He.domElement.width,this.h=He.domElement.height},unchanged(){return this.w===He.domElement.width&&this.h===He.domElement.height&&this.position.distanceToSquared(_e.position)<1e-8&&1-Math.abs(this.rotation.dot(_e.quaternion))<1e-10&&this.projection.equals(_e.projectionMatrix)}};He.setAnimationLoop(e=>{if(!Je.ready)return;let o=window.SCROLL;if(o?.busy&&(Ea=performance.now(),o.inside)){Ni=ya=0,Tc=Ea,o.frame(e);return}let n=Dc.ready(),t=performance.now(),a=Ue.pending&&Ue.state==="loading";if(a&&(jr().show(Math.min(99,Math.round(100*Ue.progress))+"%",null),(!n||!Bn.resizePending)&&Rg.unchanged()&&(Dc.slow||Ue.view?.covered(_e)))){Ni=ya=0,Tc=t;return}(wn.active()||zs?.busy||Kt&&Kt.moving)&&(Ea=t);let r=!(Kt&&Kt.busy)&&t-Ea>(Ms?2e4:2e3),i=gt.dragFps!==!1&&t-Ea<400,h=r&&window.HOUSE_WALK?.cat?.inAction()?Ms?1e3/30:1e3/60:Ms?1e3/20:1e3/30,d=a?1e3/12:r?h:Ms&&!i?1e3/30:0;if(dt&&(window.__rest={idle:r,minInterval:d,sinceInput:Math.round(t-Ea),touch:Ms}),e>0||(e=t),d||(ya=0),d){if(e<ya-4)return;ya=e-ya>d?e+d:ya+d}let m=performance.now(),A=Ni?e-Ni:m-Tc;Ni=e;let s=A/1e3,f=Math.min(s,r?1/15:1/30),l=Math.min(s,.1);yn.on&&yn.readyAt&&m-yn.readyAt>3e3&&!r&&!a&&Bn.tierStep(A,m,Ms?40:20),yn.readyAt&&r3.frame(A),Tc=m,ao.on&&(Qg+=f,Wi.step(f),ro.step(f),so.step(f),bt.step(f)),ao.t.value=Qg,Un.update(l),ba.update(l),Gc.update(l),n&&c3(),Kt&&Kt.busy?Kt.tick(l):(_o.on?jg(l):Jg(l),i3(),bn.tick(l)),zs?.tick(l),Pc.update(_e.position,m/1e3),m-f1>=500&&(lw.textContent=`${Math.round(l1*1e3/(m-f1))} fps \xB7 wind ${Wi.U.toFixed(1)} m/s`,l1=0,f1=m),!_o.on&&!(Kt&&Kt.busy)&&(S1.update(),Yg(null)),Kt&&Kt.near(_e.position),n&&(l1++,F1(e),o?.busy&&o.after(f),Ue.state==="loading"||Ue.state==="idle"&&Ue.byDoor?(Rg.remember(),Dc.submitted()):Dc.clear())});var zc=!0,kg=-1,Tg=0,E1=0;function c3(){Bn.resizeForFrame()&&(_e.aspect=innerWidth/innerHeight,_o.fov0=qg(_e.aspect),Kt?.busy||(_e.fov=_o.fov0),Kc(),bn.refit())}function F1(e=performance.now()){Bn.resizePending&&c3(),window.HOUSE_WALK?.cat?.advance(e),E1++;let o=.5*He.domElement.height*Math.abs(_e.projectionMatrix.elements[5]),n=Ls.update(Math.hypot(_e.position.x-so.cx,_e.position.z-so.cz),o);if(Ls.main(),De){Fc.update(_e);let c=gr.update(_e),h=performance.now();(gt.shadowHold&&gt.shadowEveryFrame!==!0?c||Math.abs(n-kg)>.05||h-Tg>4e3:gt.shadowEveryFrame!==!1||(E1&1)===1)&&(zc=!0,kg=n,Tg=h),He.shadowMap.autoUpdate=!1,He.shadowMap.needsUpdate=zc,zc=!1}Ur.update(_e)&&(zc=!0),gt.eyeLevel!==!1&&(g1||v1)?.eye(_e,o,gt.eyePx),Lc.update(_e),_c.update(_e);for(let c of Pi)c.update(_e);_s&&_s.updateCamera(_e,qr.level,Kt?.busy,Kt&&Ft.SEAT),iw(),cw(),Km(ao.t.value),Wc.value=gt.lodOff?0:1,gt.mirrorKeep!==void 0&&(_1.value=gt.mirrorKeep),il(_e,1,Wc.value>=.5,gt.lodRangeOff),L1.update(_e),Rs?.update(_e,He);let t=window.HOUSE_WALK,a=(t?t.byClosedWall:Ue.byDoor)&&gt.doorView!==!1&&Ue.view,r=gt.roomView!==!1&&t?.windows,i=Kt?.seated&&!De&&He.shadowMap.autoUpdate&&gt.bankShadows!==!1&&Vp(_e,Tt.value,so);try{if(i)for(let h of w1)h.castShadow&&(c1.push(h),h.castShadow=!1);let c=gt.sightLines===!1?null:m1;a&&a.begin(_e,En,fn,Pi,c),r&&r.begin(_e,t.doors,He.shadowMap,So,En,fn,Pi,gt.roomInMirror?null:nn,gt.roomRanges!==!1,c,Ue.view,gt.storeys!==!1?t.storeys:null),gt.turfCut!==!1&&Rs?.cut(Gg(_e)),n3?zo.render(Pe,_e,gt):He.render(Pe,_e)}finally{for(;c1.length;)c1.pop().castShadow=!0;Hy(),r&&r.end(),a&&a.end()}}window.RENDER_ONCE=F1;dt&&(window.BODIES=vo);window.STEP=e=>{_o.on?jg(e):Jg(e),i3()};window.HOUSE=Ue;Dg();
