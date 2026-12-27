import{B as Nf,D as Of,F as If,H as tc,I as qf,J as Gf,K as Vf,L as Uf,M as $f,N as jf,O as Kf,Q as ra,R as oc,S as pi,T as nc,a as ui,b as or,c as Z0,d as kf,e as Q0,f as J0,g as di,h as Tf,i as _f,j as Rf,k as Af,l as Lf,m as ec,n as Hf,o as Cf,p as Bf,q as mi,t as Df,x as Pf,y as Wf,z as Ff}from"./chunk-EAHHMHHS.js";import{a as li,b as $0,c as sf,d as K0,e as cf,f as Qo,g as En,h as lf,i as ff,j as uf,k as df}from"./chunk-UBYQZI3R.js";import{a as es,b as ef,c as j0,d as ts,e as tf,f as of,g as nf,h as rf,k as af}from"./chunk-VI6IAX3D.js";import{a as pe,b as ot,c as Ja,d as F1,f as Qn,h as Jn,i as er,j as ea,k as ta,n as Xf,o as Yf,p as hi,q as Zf,r as vi}from"./chunk-THDALUNG.js";import{a as N1,c as O1,d as J1,e as yf,f as kn,g as X0,h as wf,i as na,j as bf,k as Sf,m as Mf}from"./chunk-X4OXY7V2.js";import{b as K1,d as X1,e as wt,f as Y1,g as Z1,h as fi,i as Q1,j as Eo,l as mf,m as pf,q as hf,r as vf,s as xf,t as gf,u as tr,v as zn}from"./chunk-PE2LOJTL.js";import{a as U0,b as Zn,c as xt,d as W1,e as Mn,h as Zo,i as ii}from"./chunk-UVQSF2E7.js";import{a as V1,b as U1,c as $1,e as j1,f as oa,g as Y0,h as Ef,i as zf}from"./chunk-XYVKQFY4.js";import{a as to,e as Zr}from"./chunk-MBMONID3.js";import{a as Qr,b as Jr,c as I1,d as ci,e as q1,f as G1}from"./chunk-3P6HR4XO.js";import{$a as _1,A as x1,Aa as $e,B as g1,Ba as Je,Ca as Le,D as Kn,E as ei,Ea as b1,Eb as H1,Fa as Lt,Fb as C1,Ga as oi,Ha as S1,Ia as ao,Ib as B1,Ja as Yn,Kb as D1,La as M1,Ma as ni,Na as Za,Nb as P1,Oa as Ho,Pa as E1,Pb as Ne,Qa as z1,Ra as Yr,Sa as k1,Ta as Qa,W as Xa,Xa as ri,Y as Lo,Za as T1,ab as R1,ba as ti,c as s1,ca as V0,d as i1,e as c1,ea as Yo,eb as A1,fa as Ae,g as Ze,ga as Kr,i as l1,ja as At,jb as ai,k as f1,ka as Xn,ma as xo,mb as si,n as u1,na as Q,nb as L1,oa as dt,p as d1,pa as Mo,q as m1,qa as y1,r as p1,ra as We,s as h1,ta as Xr,u as gr,ua as Qe,wa as kt,x as jn,xa as Ya,ya as Ee,z as v1,za as w1}from"./chunk-2KHC4XDT.js";import"./chunk-WOT6VMZA.js";var aa=[7,17];function Qf(e,t,o=!0){let n=e.geometry,r=n.attributes._flower_root,s=n.index;if(!r||!s)return null;let a=[],i=[],d=new Map,u=n.attributes.position,h=new Q;for(let k=0;k<s.count;k+=3){let b=s.getX(k),g=Math.floor(r.getX(b)/12)*128+Math.floor(r.getZ(b)/12),y=d.get(g);y||(y={box:new dt,indices:[],ordinal:[],far:[],starts:[]},d.set(g,y));let w=t?.get(b);if(w){for(let S=0;S<w.length;S+=3)i.push(k),y.starts.push(k);y.far.push(...w),a.push(...w)}y.ordinal.push(k);for(let S=k;S<k+3;S++){let c=s.getX(S);y.box.expandByPoint(h.fromBufferAttribute(u,c)),y.indices.push(c)}}if(d.size<2)return null;let l=a.length?Uint32Array.from(i):null;l&&n.setIndex(new Ee(new s.array.constructor(a),1));let m=e.matrixWorld.getMaxScaleOnAxis(),p=[];for(let[k,b]of d){let g=new Je;for(let[z,M]of Object.entries(n.attributes))g.setAttribute(z,M);let y=b.indices.length,w=new s.array.constructor(y+b.far.length);w.set(b.indices),w.set(b.far,y),g.setIndex(new Ee(w,1)),g.setDrawRange(0,y),g.boundingBox=b.box,g.boundingSphere=b.box.getBoundingSphere(new Mo);let S=b.box.clone().applyMatrix4(e.matrixWorld).getSize(h);g.boundingSphere.radius=(S.length()*.5+.52)/m;let c=new Le(g,e.material);c.name=e.name+"_field_"+k,c.position.copy(e.position),c.quaternion.copy(e.quaternion),c.scale.copy(e.scale),c.updateMatrix(),c.matrixAutoUpdate=!1,c.customDepthMaterial=e.customDepthMaterial,c.castShadow=e.castShadow,c.receiveShadow=e.receiveShadow,c.renderOrder=e.renderOrder,c.userData=e.userData,e.parent.add(c);let E=b.box.clone().applyMatrix4(e.matrixWorld);p.push({mesh:c,ordinal:Uint32Array.from(b.ordinal),offset:y,region:E,far:b.starts.length?Uint32Array.from(b.starts):null,small:!1})}n.boundingSphere||n.computeBoundingSphere();let f=n.boundingSphere.clone().applyMatrix4(e.matrixWorld);function x(k,b){let g=0,y=k.length;for(;g<y;){let w=g+y>>>1;k[w]<b?g=w+1:y=w}return g*3}function v(k){let b=o?n.drawRange.count:1/0,g=k.position.distanceTo(f.center)>f.radius+21;e.visible=g,g&&l&&n.setDrawRange(0,x(l,b));for(let y of p){let{mesh:w,ordinal:S,offset:c,region:E,far:z}=y;if(g){y.small=!!z,w.visible=!1;continue}let M=z?E.distanceToPoint(k.position):0;if(o&&z&&M>aa[0]&&M<aa[1]){let A=z[Math.min(z.length-1,Math.floor(z.length*(M-aa[0])/(aa[1]-aa[0])))],C=x(S,A),B=x(z,A);y.small=!1,w.geometry.setDrawRange(C,c-C+B),w.visible=!0;continue}y.small=z&&M>(o?aa[1]-.01:y.small?15:19);let T=x(y.small?z:S,b);w.geometry.setDrawRange(y.small?c:0,T),w.visible=T!==0}}return{meshes:p.map(k=>k.mesh),update:v}}var os=2*Math.PI,{sin:Jo,cos:sa}=Math,yr=e=>e-Math.floor(e),ia=e=>Math.min(1,Math.max(0,e));function Xh(e){let t=atob(e),o=new Uint8Array(t.length);for(let s=0;s<t.length;s++)o[s]=t.charCodeAt(s);let n=new Float32Array(o.buffer),r=[];for(let s=0;s<n.length;s+=8)r.push({x:n[s],y:n[s+1],z:n[s+2],n:n[s+3],dx:n[s+4],h:n[s+5],dz:n[s+6],yellow:n[s+7]<0?void 0:n[s+7]>0});return r}async function Jf(e,t){let o=e.geometry;if(!o.userData.plants)return!1;let n=new Map,r=Xh(o.userData.plants),s=new Q,a=e.matrixWorld.clone().invert(),i=r.length*86,d=new Float32Array(i*3),u=new Float32Array(i*3),h=new Uint16Array(i*2),l=new Uint16Array(i),m=new Uint8Array(i),p=new Uint8Array(i),f=new Uint8Array(i),x=new Uint32Array(r.length*3*80),v=0,k=0,b=0;function g(w,S,c){x[k++]=w,x[k++]=S,x[k++]=c}for(let w of r){let O=function(we,Ge,De,ct,at,ht,Ct,St){let Ye=v++;return s.set(we,Ge,De).applyMatrix4(a),d[Ye*3]=s.x,d[Ye*3+1]=s.y,d[Ye*3+2]=s.z,u[Ye*3]=S,u[Ye*3+1]=c,u[Ye*3+2]=E,h[2*Ye]=Math.round(65535*ia(ht)),h[2*Ye+1]=Math.round(65535*ia(Ct)),l[Ye]=Math.round(65535*ia(ct)),m[Ye]=at,f[Ye]=ne,p[Ye]=Math.round(255*ia(St/1.5)),Ye},G=function(we,Ge,De,ct,at){let ht=O(we,Ge,De,ct,0,0,at,.74);O(we,Ge,De,ct,0,1,at,1.08),W>=0&&(g(W,W+1,ht),g(ht,W+1,ht+1)),(at===0||at===.61||at===.95||at===1)&&P.push(ht),W=ht},ie=function(we,Ge,De,ct,at,ht,Ct,St){let Ye=sa(we),Wt=Jo(we),Xt=Ge*Ye-De*Wt,Rt=Ge*Wt+De*Ye,ut=Xt*ae+ct*oe;return O(J+K*(C*ut-B*Rt),N+K*(ct*ae-Xt*oe),Y+K*(B*ut+C*Rt),1,at,ht,Ct,St)};b&&!(b%32)&&await t(),b++;let{x:S,y:c,z:E}=w,z=yr(Jo(21.92*S+43.17*E)*31415.926),M=yr(z*23.47),T=yr(z*137.16),A=yr(z*317.13)*os,C=sa(A),B=Jo(A),L=Jo(1.13*S+.62*E)*Jo(.84*E-.45*S),R=z<.1+.15*Math.max(0,L)?3:z>.96+.1*Math.min(0,L)?4:w.yellow??M>.5?2:1,H=R===4,_=R===2,D=R===3,F=w.n&&w.h/w.n>.13&&w.h/w.n<.65,Z=.62*(F?w.h/w.n:.32+.1*M)*(.96+.28*(T-.42)+.068*L+(H?.19:_?-.04:D?-.08:0)),K=(.046+.018*M)*ia(Z*3.8+.14)*(H?.66:D?.77:_?.87:1),ne=Math.round(255*ia(Z*2.45)),ee=F?Math.min(.76,.57*Z/Math.max(.001,Math.hypot(w.dx,w.dz)/w.n)):0,I=F?w.dx*ee/w.n:.07*C,re=F?w.dz*ee/w.n:.07*B,X=(H?.07:.022)+.012*M,J=S+I+C*X,N=c+Z,Y=E+re+B*X,j=v,q=[],P=[];n.set(j,q);let W=-1;for(let we of[0,.32,.61,.82]){let Ge=we*we,De=we*(1.16-.16*we),ct=H?.028*Ge:X*Ge,at=S+I*De+C*ct,ht=c+we*Z,Ct=E+re*De+B*ct;if(G(at,ht,Ct,Ge,we),we===0||we>.7)continue;let St=A+(we<.5?2.56:-.42)+T*.8,Ye=sa(St),Wt=Jo(St),Xt=(we<.5?.096:.072)*(.71+.49*M),Rt=(Ue,Ve,U,V)=>O(at+(Ye*Ue-Wt*Ve)*Xt,ht+U*Xt,Ct+(Wt*Ue+Ye*Ve)*Xt,Ge,6,.5+Ve*1.98,Ue,V),ut=Rt(0,0,0,.67),nt=Rt(.51,-.24,.37,.87),vo=Rt(.52,0,.31,1.18),$o=Rt(.55,.22,.4,.74),fe=Rt(1,0,.73+T*.19,1.21);q.push(ut,nt,fe,ut,fe,$o),g(ut,nt,vo),g(ut,vo,$o),g(nt,fe,vo),g(vo,fe,$o)}H&&(G(J-.073*C,N+.002,Y-.073*B,.86,.91),G(J-.046*C,N+.026,Y-.046*B,.96,.95),G(J-.022*C,N+.014,Y-.022*B,.995,.98)),G(J,N,Y,1,1);for(let we=1;we<P.length;we++){let Ge=P[we-1],De=P[we];q.push(Ge,Ge+1,De,De,Ge+1,De+1)}let te=H?1.85+.28*M:.108+.5*yr(z*52.1),ae=sa(te),oe=Jo(te),de=ie(0,0,0,-.145,7,.5,0,.68),me=v;for(let we=0;we<5;we++)ie(we*os/5,.306,0,.066,7,we/4,1,.89+.19*Jo(we*3+A));for(let we=0;we<5;we++)g(de,me+we,me+(we+1)%5);let he=H||_||D?5:8,xe=H?1.25:_?.71:D?.28:.31+.12*T,ge=ie(0,0,0,0,R,.5,0,.73),Me=[];for(let we=0;we<he;we++){let Ge=z*os+os*we/he,De=.91+.167*yr(z*27+9.13*we),ct=(D?.335:H?.548:_?.5:.271)*De,at=xe*(.77+.47*yr(we*4.31+17*z)),ht=.99+.161*sa(Ge+A-.45)+.103*Jo(we*71.3+z),Ct=(nt,vo,$o,fe)=>ie(Ge,nt*De,vo*ct,$o,R,.5+.5*vo,nt,fe*ht),St=Ct(.43,-.89,.39*at,.85),Ye=Ct(.45,.91,.42*at,.98),Wt=Ct(.748,-1,.8*at+.09,1.12),Xt=Ct(.787,.98,.82*at+.073,.96),Rt=Ct(.96,-.491,at+.032,1.18),ut=Ct(1,.4,.906*at,1.02);if(Me.push(Wt,ut),_||H){let nt=Ct(.591,0,.34*at,.81);g(ge,St,nt),g(ge,nt,Ye),g(St,Wt,nt),g(Wt,Rt,nt),g(nt,Rt,ut),g(nt,ut,Xt),g(nt,Xt,Ye)}else g(ge,St,Ye),g(St,Wt,Rt),g(St,Rt,Ye),g(Ye,Rt,ut),g(Ye,ut,Xt)}for(let we=0;we<Me.length;we++)q.push(ge,Me[we],Me[(we+1)%Me.length]);let Re=ie(0,0,0,0,5,.5,.5,.48),qe=ie(0,0,0,H?.53:_?.302:.244,5,.5,.5,1.19),Oe=v,ro=H?5:_?6:8,gt=H?.107:_?.163:.193+.022*M,Uo=H?.344:_?.192:.122;for(let we=0;we<ro;we++){let Ge=os*we/ro;ie(Ge,gt,0,Uo+.025*(we%2),5,.5+.5*sa(Ge),.5+.5*Jo(Ge),.89+.137*Jo(Ge))}for(let we=0;we<ro;we++){let Ge=Oe+we,De=Oe+(we+1)%ro;g(qe,Ge,De),g(Re,De,Ge)}}if(v>i||k>x.length)throw Error("Flower field exceeded its bounds");let y=(w,S,c,E=!1)=>o.setAttribute(w,new Ee(S.subarray(0,v*c),c,E));return y("position",d,3),y("_flower_root",u,3),y("uv",h,2,!0),y("_flower_flex",l,1,!0),y("flowerForm",m,1),y("flowerWind",f,1,!0),y("flowerTone",p,1,!0),o.deleteAttribute("normal"),o.setIndex(new Ee(v<=65535?Uint16Array.from(x.subarray(0,k)):x.subarray(0,k),1)),o.computeBoundingBox(),o.computeBoundingSphere(),n}var eu=`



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
`;var Yh=.35,Zh=.7,ns={top:7.75,fall:.812,ridge:-3.52};function Qh(e=0){let t=Yh+e,[o,n]=xt.x,[r,s]=xt.z,a=Math.SQRT1_2,i=Math.hypot(1,ns.fall),d=[[1,0,0,n-t],[-1,0,0,-o-t],[0,0,1,s-t],[0,0,-1,-r-t],[0,-1,0,-.05]];for(let u of[1,-1])for(let h of[1,-1]){let l=u>0?n-t:o+t,m=h>0?s-t:r+t;d.push([u*a,0,h*a,a*(u*l+h*m-Zh)])}for(let u of[1,-1])d.push([0,1/i,u*ns.fall/i,(ns.top-1.3*e+u*ns.fall*ns.ridge)/i]);return d}var Jh=.55;function rs(e,t=0){let o=t?null:rs(e,Jh),n=new Kr().setFromMatrix4(e),r=new Q().setFromMatrixPosition(e),s=new Q,a=Qh(t).map(([b,g,y,w])=>(s.set(b,g,y).applyMatrix3(n),[s.x,s.y,s.z,w+s.dot(r)])),i=a.length,d=new Float64Array(i),u=Float64Array.from(a.flat()),h=e.clone().invert(),l=0,m=0,p=0;function f(b){if(s.copy(b).applyMatrix4(h),s.x>xt.x[0]-.1&&s.x<xt.x[1]+.1&&s.z>xt.z[0]-.1&&s.z<xt.z[1]+.1)return!1;o?.from(b),l=b.x,m=b.y,p=b.z;for(let g=0;g<i;g++)d[g]=a[g][0]*l+a[g][1]*m+a[g][2]*p-a[g][3];return!0}function x(b,g,y){let w=0,S=1;for(let c=0,E=0;c<i;c++,E+=4){let z=d[c],M=u[E]*b+u[E+1]*g+u[E+2]*y-u[E+3];if(z>0){if(M>=0)return!1;let T=z/(z-M);T>w&&(w=T)}else if(M>0){let T=z/(z-M);T<S&&(S=T)}if(w>=S)return!1}return!0}function v({min:b,max:g}){if(!x((b.x+g.x)/2,(b.y+g.y)/2,(b.z+g.z)/2))return!1;for(let y=0;y<8;y++)if(!x(y&1?g.x:b.x,y&2?g.y:b.y,y&4?g.z:b.z))return!1;return!0}function k({min:b,max:g}){for(let y=0,w=0;y<i;y++,w+=4)if(d[y]>0&&u[w]*(u[w]>0?b.x:g.x)+u[w+1]*(u[w+1]>0?b.y:g.y)+u[w+2]*(u[w+2]>0?b.z:g.z)-u[w+3]>=0)return!0;return!1}return{from:f,hides:v,apart:k,through:x,solid:!0,self:o}}var{cos:xi,sin:ca,abs:tu,PI:e3}=Math,Tn=-1.921;function ou(e,t,o){function i(h,l,m,p,f,x,v=.004){let k=pe(...h),b=pe(...l).sub(k),g=b.length();b.normalize();let y=(tu(b.y)>.92?pe(0,0,1):pe(0,1,0)).cross(b).normalize(),w=b.clone().cross(y),S=m/2,c=p/2,E=v,z=[[-S,-c+E],[-S+E,-c],[S-E,-c],[S,-c+E],[S,c-E],[S-E,c],[-S+E,c],[-S,c-E]],M=ca(8*x)*.246,T=xi(7*x)*.726,A=(B,L)=>{let[R,H]=z[L%8],_=k.clone().addScaledVector(b,g*B).addScaledVector(y,R).addScaledVector(w,H),D=_.z<.798?.63:1,F=.53+.29*(1+H/c)+.18*tu(R)/S+.06*xi(x);return t(_,f,D*F,g*(B-.5)+M,T+.73*H+.64*R,-42,x)},C=e.mark().vertex;for(let B=0;B<8;B++)A(0,B),A(1,B);for(let B=0;B<8;B++){let L=C+B*2,R=C+(B+1)%8*2;e.face(L,R,L+1,R+1,!1),B>0&&B<7&&(e.face(C,R,L,void 0,!1),e.face(C+1,L+1,R+1,void 0,!1))}for(let B=0;B<16;B+=4){let L=C+B,R=C+(B+4)%16;e.farFace(L,R,L+1,R+1)}e.farFace(C,C+12,C+4,C+8),e.farFace(C+1,C+5,C+13,C+9)}function d(h,l,m,p){e.grid(3,8,(f,x)=>{let v=ot*f,k=p*(1-.93*x*x*x),b=pe(h+k*xi(v),l+k*ca(v),m+p*(1.71*x-1.56*x*x)-.001);t(b,x===1?5650464:x>0?13215074:5390387,.95+.31*ca(v))},!1)}let u=Tn;for(let h of[-1,1]){let l=u+h*.322;i([l,.239,.746],[l,.436,.746],.049,.093,6571570,2),i([l,.386,.738],[l,.386,1.062],.062,.034,7557691,5),i([l,.267,.77],[l,.379,.997],.041,.036,7557691,6),d(l,.252,.793,.007)}i([u-.482,.413,.888],[u+.482,.413,.888],.328,.028,7557691,4),i([u-.478,.504,.769],[u+.478,.504,.769],.031,.153,6571570,1);for(let h of[-1,1]){let l=u+h*.474;i([l,.497,.747],[l,.497,1.023],.036,.177,8476727,h+4),i([l,.59,.74],[l,.59,1.028],.058,.03,9727815,h+7)}i([u-.492,.459,1.038],[u+.492,.459,1.038],.038,.084,8476727,3),i([u-.492,.544,1.038],[u+.492,.544,1.038],.038,.084,8476727,6),i([u-.5,.421,1.042],[u+.5,.421,1.042],.049,.021,6767919,8),i([u-.512,.59,1.043],[u+.512,.59,1.043],.058,.03,9727815,7);for(let h of[-1,1])for(let l of[.461,.536])d(u+h*.466,l,1.057,.006);e.grid(5,21,(h,l)=>{let m=.562+.008*ca(e3*l)+.004*ca(27*h+4*l)+.003*xi(28*l+h),p=pe(u+(h-.5)*.932,m,1.026-.247*l);t(p,o(4732704,6309936,l),.64+.18*ca(13*h+6*l),2*h-1,l,-85,0)},[3,2])}var{cos:Ie,sin:Te,abs:gi,PI:so}=Math,t3=[[11827510,16772045,16181980],[10957891,15956095,16762027],[8790839,14762551,16747628],[10170688,16751501,16766393]],rc=[{x:-.312,z:.924,seed:2,buds:[[-.465,.805,.94,-.587,.601,.456,.028,3]],heads:[[-.42,.753,1.036,-.568,.486,.829,.052,1,6,.41],[-.32,.856,.95,-.442,.668,.721,.049,2,7,.26],[-.247,.739,1.073,.13,.327,.95,.061,3,6,.22]],shoots:[[-.122,.686,.002],[-.061,.751,-.042],[-.095,.664,.122],[.075,.717,.055]]},{x:-.028,z:.877,seed:6,buds:[[.024,.78,1.037,.319,.77,.55,.024,0]],heads:[[-.206,.873,.916,-.88,.476,.577,.044,0,7,.26],[-.099,.931,.905,-.216,.656,.84,.059,0,8,.41],[.027,.822,.966,.57,.714,.68,.044,0,6,.47],[-.102,.803,1.046,.098,.391,.95,.056,0,7,.16]],shoots:[[-.101,.787,.055],[.072,.721,-.007],[.095,.661,.069],[-.06,.684,.149],[.038,.652,.136]]},{x:.281,z:.941,seed:9,buds:[[.104,.721,.996,-.409,.744,.47,.034,1],[.427,.752,.924,.561,.843,.219,.027,2]],heads:[[.246,.855,.943,.493,.472,.762,.051,3,6,.4],[.173,.778,1.111,.12,.323,.957,.062,2,7,.24],[.4,.753,1.054,.61,.459,.703,.054,1,6,.49]],shoots:[[-.107,.741,.03],[.067,.752,-.023],[.117,.701,-.015],[.036,.657,.049],[.142,.648,.078]]}],o3=[{x:-.314,z:.92,seed:5.28,buds:[[-.426,.734,1.057,-.676,.51,.726,.033,1]],heads:[[-.363,.828,.94,-.626,.673,.596,.058,0,7,.276],[-.249,.768,1.05,-.298,.474,.886,.049,0,7,.397]],shoots:[[-.091,.717,.044],[-.014,.728,-.04],[-.124,.652,.082],[.069,.658,.113]]},{x:-.032,z:.945,seed:4,buds:[[-.199,.835,.964,-.258,.864,.498,.026,3]],heads:[[-.133,.724,1.097,-.474,.36,.828,.047,1,6,.315],[-.067,.872,.935,-.214,.44,.84,.061,1,7,.376],[.064,.821,1.035,.089,.372,.96,.054,2,8,.23],[.18,.734,1.106,.667,.327,.92,.048,3,6,.42]],shoots:[[-.12,.691,.035],[-.031,.748,-.013],[.072,.752,-.032],[.116,.711,.092],[.033,.676,.095]]},{x:.285,z:.892,seed:8.19,buds:[[.434,.803,.954,.863,.569,.48,.032,0],[.178,.817,.976,-.298,.751,.621,.029,2]],heads:[[.247,.919,.887,-.146,.831,.704,.048,0,7,.29],[.293,.799,1.056,.238,.463,.94,.061,0,8,.31],[.405,.857,.942,.729,.541,.736,.05,0,7,.33]],shoots:[[-.077,.713,.09],[.04,.787,-.006],[.117,.717,.027],[.036,.699,.134],[.152,.634,.052]]}];function la(e,t,o,n){return r=>{let s=1-r;return e.clone().multiplyScalar(s*s*s).addScaledVector(t,3*s*s*r).addScaledVector(o,3*s*r*r).addScaledVector(n,r*r*r)}}function nu(e,t=[]){let o=[],n=new Qe,r=new Qe,s=[{vertex:0,near:0,far:0}],a=(g,y,w)=>n.set(g).lerp(r.set(y),w),i=pe(0,0,0),d=0,u=0;function h(g,y,w=1,S=0,c=0,E=0,z=0){let M=e.point(i.set(g.x+d,g.y-u,g.z),y,w);return o.push(Math.round(127*S),Math.round(127*c),E,Math.round(125*Te(z*19.3))),M}function l(g,y,w,S,c){let E,z,M;e.grid(S,4,(T,A,C)=>{if(!C){E=g(A);let H=g(A+.001).sub(g(A-.001)).normalize();z=H.clone().cross(pe(1,0,.47)).normalize(),M=H.cross(z)}let B=ot*T,L=y+(w-y)*A,R=E.clone().addScaledVector(z,L*Ie(B)).addScaledVector(M,L*Te(B));h(R,a(4608817,9349972,A),.86+.26*Ie(B+.5),2*T-1,A,0,c)},[1,S>7?4:3])}function m(g,y,w,S,c,E,z=!1){let M=Ie(y),T=Te(y),A=.59*Te(E*7),C=Te(E*3.4)>.26,B=z?C?5276754:9675598:C?7379288:10990417,L=z?4:w>.105?7:5,R=z?2:4;e.grid(L,R,(H,_)=>{let D=2*H-1,F=gi(D),$=Te(so*(.005+.99*_)),Z=.96+.046*Te(_*27+E)+.043*Te(_*35+D),K=z?1+.13*Te(11*_+E)+.086*Ie(7*_):1,ne=S*K*$**(z?.62:.86)*(.54+.97*_)*D*Z,ee=_*w,I=.218*w*Te(E*4)*_*_,re=A+.53*Te(E*6+.7)*_+.128*Te(7*_+E),X=ne*Ie(re)+I,J=c*_+w*(.26*Te(_*so*.97)-.095*_*_)+ne*Te(re)+S*$*(.163*F+.132*Te(_*8+E)*D),N=g.clone().add(pe(M*ee-T*X,J,T*ee+M*X));N.z=Math.max(.818,N.z);let Y=C?1129520:1327920,O=(.192+.73*_)*(.93+.15*Te(E)),j=.61+.28*_+.23*Ie(y),q=(z?.98:1.06)*j*(1-.22*D+.14*F+.09*Te(_*7+E))*(.58+.51*Math.min(1,Math.max(0,(N.y-.54)*6.9)));h(N,a(Y,B,O),q,D,_,42,E)},[R,Math.ceil(L/2)])}function p(g,y,w){let[S,c,E,z,M,T,A,C,B,L]=g,R=L>1,H=pe(Tn+S,c,E),_=pe(z,M,T).normalize(),D=pe(0,1,0).cross(_).normalize(),F=_.clone().cross(D),$=N=>D.clone().multiplyScalar(Ie(N)).addScaledVector(F,Te(N)),Z=(N,Y,O)=>H.clone().addScaledVector(_,A*Y).addScaledVector($(N),A*O),K=w*3.81,ne=y.clone().lerp(H,.43).add(pe(.03*Te(w),.024,-.019*Ie(w*4))),ee=la(y,ne,Z(0,-1.06,0),H);l(ee,.0039,.0027,8,w);let I=Math.atan2(E-y.z,Tn+S-y.x);for(let N=0;N<(R?1:3);N++){let Y=.229+N*.176+.026*Te(w),O=.096+.021*Ie(w*7+N)-.017*N,j=I+(N%2?1:-1)*(1.14+.45*Ie(w+N));m(ee(Y),j,O,O*(.298-.022*N),.034-.005*N+.022*Ie(w*6+N),w+2.16*N)}for(let N=0;N<5;N++){let Y=K+N*ot/5,O=$(Y-so/2);e.grid(4,2,(j,q)=>{let P=2*j-1,W=-.195+.255*q+(R?.56*q*q:-.082*q*q),G=.036+(R?.388:.516)*Te(q*1.78),te=Z(Y,W,G).addScaledVector(O,A*.15*P*(.04+Te(q*so)));h(te,a(3167288,9083457,q),j===.5?1.14:.81,P,q,0,Y)},!1)}let[re,X,J]=t3[C];for(let N=0;N<B;N++){let Y=K+2.49*N,O=K+N*ot/B+.078*Ie(Y*6),j=$(O-so/2),q=$(O),P=.973+.064*Ie(Y*3),W=(R?.317:Te(so/B)*.99)*(.94+.14*Te(Y*7)),G=L+.11*Te(Y*4)+.103*(N%2),te=.129*Ie(Y*5);e.grid(R?4:8,R?4:8,(ae,oe)=>{let ie=2*ae-1,de=gi(ie),me=ie*ie,he=W*(.049+Te(so*(.009+.958*oe))**.59)*(.61+.798*oe),xe=oe*oe*oe,ge=.045*(1-de)**3,Me=.021*Ie(ie*6+Y)+.011*Te(ie*14+Y*4)-ge,Re=.038+P*oe+xe*(Me-.044*me),qe=.012+oe*(.14+G*oe)+xe*(te+.063*Te(ie*6+Y)-.19)+me*he*(.33+.14*Ie(Y))+.119*he*ie*(Te(Y*8)+.61)+.011*oe*Te(9*ie+Y*3);R&&(Re=.032+.38*Te(2.55*oe),qe=.012+oe*1.04-.079*xe*me);let Oe=H.clone().addScaledVector(q,A*Re).addScaledVector(j,A*he*ie).addScaledVector(_,A*qe),ro=oe<.5?a(re,X,Math.min(1,2.3*oe)):a(X,J,2*oe-1),gt=(.86+.052*oe+.081*Ie(O))*(.96+.129*ie+.087*Ie(2*so*ie+Y)*oe-.172*de**4);h(Oe,ro,gt,ie,oe,85,Y)},R?[2,2]:[4,3])}if(R){e.grid(3,8,(N,Y)=>{let O=Z(N*ot,.788+.279*Y,.245*Ie(so*.5*Y));h(O,a(re,X,Y),.69+.26*Y)},[2,3]);return}e.grid(4,12,(N,Y)=>{let O=N*ot,j=Z(O,.026+.172*Te(so*.5*Y),.186*Ie(so*.5*Y));h(j,a(9782044,C===0?16761134:16230950,Y),.76+.42*Y+.12*Te(O),2*N-1,Y,127,K)},[3,2]);for(let N=0;N<15;N++){let Y=K+N*ot/15+.066*Te(N*7),O=.029+.008*Ie(Y*8),j=Z(Y,.145+.044*Te(Y*7),.234+.035*Ie(Y*7+K)),q=Z(Y,.032,.14),P=$(Y-so/2),W=j.clone().addScaledVector(_,A*.034),G=j.clone().addScaledVector(_,-A*.034),te=h(q.clone().addScaledVector(P,-A*.013),11883814),ae=h(q.clone().addScaledVector(P,A*.013),11883814),oe=h(j.clone().addScaledVector(P,-A*.013),16766055),ie=h(j.clone().addScaledVector(P,A*.013),16766055);e.face(te,ae,oe,ie,!1);let de=h(W,16772225,1.34),me=h(G,12938258),he=N%3===1?16759848:16765510;for(let xe=0;xe<4;xe++)h(j.clone().addScaledVector($(Y+xe*so/2),O*A),he,.98+.14*Te(Y+xe));for(let xe=0;xe<4;xe++){let ge=me+1+xe,Me=me+1+(xe+1)%4;e.face(ge,Me,de,void 0,!1),e.face(Me,ge,me,void 0,!1)}}}function f(g,y,w){let[S,c,E]=y,z=Math.atan2(E,S),M=pe(g.x+S,c,g.z+E),T=la(g,g.clone().add(pe(.065*S,.104,.017)),M.clone().add(pe(-.36*S,.027,-.26*E)),M);l(T,.004,.0021,5,w);for(let A=0;A<6;A++){let C=A*2.4+w,B=A>>1,L=.387+.227*B+.037*(A%2),R=.113+.023*Ie(C)-.009*B,H=.052-.011*B+.038*Te(4*C),_=z+(A%2?1:-1)*(.765+.481*Ie(C)+.26*B)+.298*Te(w);m(T(L),_,R,R*(.287+.059*Ie(3*C)),H,C)}m(M,z+.132*Te(w),.097+.028*Te(w*8),.03,.016+.027*Ie(w),w)}function x(g){for(let{x:w,z:S,seed:c,shoots:E,heads:z,buds:M}of g){s.push(e.mark());let T=pe(Tn+w,.541,S),A=la(T,pe(T.x,.584,S+.011),pe(T.x-.025*Te(c),.617,S),pe(T.x+.025*Ie(c),.655,S+.026));l(A,.0061,.0042,5,c);for(let C=0;C<E.length;C++){let B=c+C*.896,L=T.clone().add(pe(.043*Ie(B*3),0,.048*Te(B)));f(L,E[C],B)}for(let C=0;C<M.length;C++)p([...M[C],5,1.18],A(.46+C*.16),c+2.35+C);for(let C=0;C<z.length;C++)p(z[C],A(.52+.148*C),c+.91*C)}for(let w=0;w<8;w++){let S=w*2.48+(g===rc?.9:1.8),c=pe(Tn-.397+.112*w,.548,.969+.019*Te(S)),E=c.clone().add(pe(.026*Ie(S),.097+.025*Te(S*23),.051)),z=la(c,c.clone().add(pe(0,.059,.01)),E.clone().add(pe(.021,0,-.03)),E);l(z,.0029,.0023,4,S);for(let M=0;M<5;M++){let T=S+M*2.379;m(z(.641+.089*M),1.57+2.49*Ie(T),.096+.022*Te(T),.032,.017+.013*Ie(T*3),T,!0)}}s.push(e.mark());let y=g===rc?[[-.351,.361,-.116,2.16],[-.274,.468,-.063,3.7],[-.444,.516,-.115,12.8],[-.104,.561,-.023,6.23],[.143,.551,-.069,8.4],[.322,.456,.08,4.3],[.419,.534,.13,4.85]]:[[-.384,.517,-.147,7.16],[-.315,.47,-.038,2.97],[-.096,.529,.093,16.8],[.24,.398,-.055,3.23],[.287,.34,.09,1.8],[.34,.481,.04,7.3],[.421,.414,.131,8.45]];for(let[w,S,c,E]of y){let z=pe(Tn+w,.548,.951),M=pe(z.x+.332*c,.623,1.094),T=la(z,z.clone().add(pe(.014,.151,.061)),M.clone().add(pe(-.005,.046,0)),M),A=pe(z.x+c,S,1.104+.021*Ie(E)),C=la(M,M.clone().add(pe(.017,.48*(S-.623),.021)),A.clone().add(pe(.035*Te(E),.031,.013)),A);l(T,.003,.0026,6,E),l(C,.0026,.0013,6,E);for(let L=0;L<3;L++){let R=E+2.4*L;m(T(.31+.189*L),1.57+Te(R),.094+.019*Te(R),.033,.006+.026*Ie(R),R)}let B=Math.ceil((.66-S)*29);for(let L=0;L<=B;L++){let R=L/B,H=C(R),_=E+3.71*L,D=(.054+.014*Ie(_))*(1-.32*R),F=L===B?.21*Te(_):(L%2?1:-1)*(.794+.35*Te(_)),$=-.143+.63*Ie(_*3);e.grid(5,4,(Z,K)=>{let ne=2*Z-1,ee=ne*.413*D*Te(so*(.005+.99*K))**.66*(1.36-.767*K),I=D*K-.29*gi(ee),re=pe(H.x+Te(F)*I+Ie(F)*ee,H.y-Ie(F)*I+Te(F)*ee,H.z+.28*D*Te(so*K)+.24*gi(ee)+$*ee+.25*I),J=L>=B-2?10795347:Ie(_)>.49?7442767:6133577;h(re,a(1654311,J,.36+.63*K),.834-.197*ne+.127*Te(_*7),ne,K,42,_)},[4,3])}}ou(e,h,a)}x(rc),d=5.838-Tn,u=.043,x(o3);let v=e.finish("Kitchen wildflowers"),k=v.geometry,b=new Int8Array(4*k.attributes.position.count);b.set(o,s[1].vertex*4);for(let g=0;g<t.length;g+=5)b.set([Math.round(127*t[g+1]),Math.round(127*Math.min(1,t[g+2])),t[g+3],Math.round(125*Te(t[g+4]*19.3))],t[g]*4);return k.setAttribute("floret",new w1(b,4,!0)),n3(v,s,e.mark()),v}function n3(e,t,o){let n=e.geometry,r=n.attributes.position,s=pe(0,0,0),a=new We,i=new ao;for(let w=0;w<t.length;w++){let S=t[w],c=(t[w+1]??o).vertex;S.box=new dt;for(let E=S.vertex;E<c;E++)S.box.expandByPoint(s.fromBufferAttribute(r,E));S.box.expandByScalar(.195),S.wide=S.box.clone().expandByScalar(.15)}let d=null;e.onBeforeShadow=()=>{let w=e.userData.lod;w.near===n.index&&!n.drawRange.start&&n.drawRange.count===1/0&&(d=n.index,n.setIndex(w.far))},e.onAfterShadow=()=>{d&&n.setIndex(d),d=null};let{near:u,far:h}=e.userData.lod,l=t[1].near-t[1].far,m=new Ee(new u.array.constructor(h.count+l),1);m.array.set(u.array.subarray(0,t[1].near)),m.array.set(h.array.subarray(t[1].far),t[1].near);for(let w of[...t,o])w.mixed=w.far?w.far+l:0;let p=pe(Tn,.705,.924),f=pe(5.838,.662,.924),x=pe(0,0,0),v=!1,k=!1,b=null,g=pe(4.666,1.216,-8.097),y=(w,S)=>s.copy(w).applyMatrix4(e.matrixWorld).distanceToSquared(x)>S*S;e.onBeforeRender=(w,S,c)=>{if(n.drawRange.start||n.drawRange.count!==1/0||c.isArrayCamera||n.index!==u&&n.index!==h)return;let E=n.index===u?"near":"far";x.setFromMatrixPosition(c.matrixWorld),E==="near"&&y(p,6)&&y(f,6)&&(E=y(g,6)?"far":"mixed",n.setIndex(E==="far"?h:m),k=!0),a.multiplyMatrices(c.projectionMatrix,c.matrixWorldInverse).multiply(e.matrixWorld),i.setFromProjectionMatrix(a);let z=0,M=t.length;b||=rs(new We);let T=!e.userData.seenThrough?.()&&b.from(s.copy(x).applyMatrix4(a.copy(e.matrixWorld).invert())),A=B=>!i.intersectsBox(B.box)||T&&b.self.hides(B.wide);for(;z<M&&A(t[z]);)z++;for(;M>z+1&&A(t[M-1]);)M--;if(!z&&M===t.length)return;let C=(t[z]??o)[E];n.setDrawRange(C,(t[M]??o)[E]-C),v=!0},e.onAfterRender=()=>{k&&n.setIndex(u),k=!1,v&&n.setDrawRange(0,1/0),v=!1}}function ru(e){e.uniforms.uGardenBrush=Zo(),e.uniforms.uTimber=Qn(),e.vertexShader=`attribute vec4 floret; varying vec4 vFloret;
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
    }`)}var{sin:He,cos:Tt,abs:r3,PI:wr}=Math,as={x:1.466,y:2.511,z:-8.026,pitch:.36},a3=[.12,.42,.68,.88,.99,1,.86,.4],s3=[.1,.42,.74,.93,.97,.78,.46,.02];function su(e,t,o,n,r,s,a,i,d,u=!1){let h=u?a3:s3,l=h.length-1;e.grid(l,4,(m,p,f,x)=>{let v=2*m-1,k=Math.abs(v),b=u?0:.05*He(p*23+d)+.04*He(p*37+v*2),g=h[x]*(1+b*k),y=p*p*p,w=u?p+y*(.05*k-.075*(1-k)**2+.02*He(v*7+d)):p-.03*k*p,S=u?(.52*v*v*g+p*p)*.64+y*(.1*He(v*4+d)-.16*k*k)+.06*He(d*3)*v:(.3*k*g+p*p)*.64+.1*k*He(p*15+d+v*2)*g,c=o.clone().addScaledVector(n,w).addScaledVector(r,v*g).addScaledVector(s,S);t(e.point(c,yi(a,i,p),(u?.98+.05*v:1.04-.09*v-.05*k)*(.78+.3*p)),v,p,u?85:42,d)},[4,u?5:4])}var i3=new Qe,c3=new Qe,yi=(e,t,o)=>i3.set(e).lerp(c3.set(t),Math.min(1,o*1.55)),au=[[0,.05],[-.1,.4],[.16,.6],[.3,.46],[.4,.57],[.56,.4],[.8,.2],[1,.01]];function l3(e,t,o,n,r,s,a,i,d,u){e.grid(au.length-1,2,(h,l,m,p)=>{let[f,x]=au[p],v=2*h-1,k=m===1?Math.max(0,f):f,b=.2*He(wr*Math.max(0,f))-.17*f*f,g=o.clone().addScaledVector(r,a*k).addScaledVector(n,a*x*v).addScaledVector(s,a*(b-.24*x*Math.abs(v)));t(e.point(g,yi(i,d,.18+.62*x*Math.abs(v)+.3*Math.max(0,f)),(m===1?1.26:.88+.14*v)*(.86+.12*Tt(u*5))),v,Math.max(0,f),42,u)},[2,3])}function f3(e,t,o,n,r,s,a,i=5){let d=n.clone().normalize(),u=pe(0,1,0).cross(d).normalize(),h=d.clone().cross(u);for(let m=0;m<i;m++){let p=ot*m/i+a,f=r*(i===5?.54:.31),x=u.clone().multiplyScalar(Tt(p)).addScaledVector(h,He(p)).multiplyScalar(r*(1+.13*He(m*13+a))),v=h.clone().multiplyScalar(Tt(p)*f).addScaledVector(u,-He(p)*f);su(e,t,o,x,v,d.clone().multiplyScalar(r*(.39+.26*Tt(5*m+a))),...s,a+m*2.4,!0)}let l=(m,p,f)=>o.clone().addScaledVector(d,r*p).addScaledVector(u,r*f*Tt(m)).addScaledVector(h,r*f*He(m));e.grid(3,8,(m,p)=>{let f=m*ot;t(e.point(l(f,.02+.17*He(wr*.5*p),.19*Tt(wr*.5*p)),yi(10115614,15905340,p),.78+.36*p+.1*He(f)),2*m-1,p,127,a)},[2,3]);for(let m=0;m<11;m++){let p=m*ot/11+a,f=.17+.05*He(m*7),x=.27+.04*Tt(m*5+a),v=e.point(l(p,f-.03,x-.045),14257954,.9),k=e.point(l(p-.13,f+.02,x),16764764,1),b=e.point(l(p+.13,f+.02,x),15773754,1),g=e.point(l(p,f+.05,x+.045),16770442,1.1);e.face(v,k,b,g,!1)}}function iu(){let e=Ja({lod:!0}),t=[],o=(a,i,d,u,h)=>t.push(a,i,d,u,h),n=[14268539,16773589],r=[12546915,15314325],s=1.09;e.grid(3,24,(a,i)=>{o(e.point(pe(3.71+1.91*a,s+.007*He(wr*i)+.0035*He(41*a+4*i)+.003*Tt(29*i+23*a),-8.178+.332*i),yi(4140828,5915949,i),.62+.17*He(31*a+6*i)),2*a-1,i,-85,0)},[3,3]);for(let[a,i,d,u,h]of[[3.82,.11,-.043,1,[1,2.7]],[4.02,.19,-.036,3,[3,5.4,7.8,10.2]],[4.21,.152,.014,5,[5,7.4,6.41]],[4.45,.098,.058,7,[4.4]],[4.78,.094,-.056,9,[.2,1.38]],[5.03,.154,.012,11,[11,13.4,12.3]],[5.25,.201,.057,14,[14,16.4,18.1]],[5.46,.133,.057,15,[15,15.94]]]){let l=pe(a,1.137,-8.051+.034*He(u)),m=pe(a,s-.004,l.z);for(let p=0;p<18;p++){let f=u+p*2.4,x=.095+.07*(.5+.5*He(p*4+u)),v=pe(x*He(f)+d*.5,i*(.48+.48*Tt(p*3.7))+.055,x*Tt(f)-.042),k=l.clone().addScaledVector(v,.31);e.tube(m,k,.0038,.0024,6844732,4,!1);let b=.029+.012*(.5+.5*He(p*2.3+u));su(e,o,k,v,pe(b*Tt(f),.012*He(p),-b*He(f)),pe(.002,-.105,-.029),p%3?4807993:4875079,p%3?9281112:9218677,f)}for(let p of h){let f=l.clone().add(pe(d*.36+.055*Tt(p),.141,-.06+.033*He(p))),x=f.clone().add(pe(.073*He(p)+d,i+.053*Tt(4*p),-.084+.063*Tt(p)));e.tube(m,f,.004,.003,7963731,5,!1),e.tube(f,x,.003,.002,9543773,5,!1),F1(e,f,p,.017,.054,.083,5598023,10200425,.019);let v=u===3||u===5||u===7||u===15;f3(e,o,x,pe(.72*He(p),.61+.44*He(3*p),-.87),.037+.011*Tt(7*p),v?r:n,p,v?5:8)}}for(let[a,i,d,u]of[[5.23,.18,-.06,4],[5.36,.3,-.01,6],[5.5,.37,.075,7]]){let h=m=>pe(a+d*m+.024*He(m*6+a*4),1.205+.035*He(wr*Math.min(1,m*5))-i*m,-8.185-.095*Math.min(1,m*5)-.012*He(m*7+a*9)),l=h(0);e.tube(pe(a-.01,s-.004,-8.115),l,.0036,.0034,7039551,4,!1);for(let m=1;m<=u;m++){let p=m/u,f=h(p),x=m*2.4+a*31,v=m%2?1:-1;e.tube(l,f,.0034-.0016*p,.0032-.0018*p,7039551,4,!1);let k=(.066-.026*p)*(1+.16*He(x)),b=v*(.62+.34*He(x*1.7))*(1-.45*(m===u)),g=pe(Tt(b),-He(b),.16*He(x*2.3)).normalize(),y=pe(.25*v*Tt(x),.34+.16*He(x*3),-1).normalize(),w=y.clone().cross(g).normalize();w.y>0&&w.negate();let S=f.clone().addScaledVector(g,v*(.026-.012*p)).add(pe(0,.006,-.012-.006*He(x)));l3(e,o,S,g,w,y,k,p>.8?6586943:m%2?2902581:4088640,p>.8?11846760:m%2?6061385:9415004,x),l=f}}return nu(e,t)}var ac={x:[3.966,5.366],old:(e,t,o)=>(e>3.92&&e<4.01||e>5.32&&e<5.41)&&t>.64&&t<.87&&o>-8.09&&o<-7.8};function cu(){let e=Ja({lod:!0}),t=5260085,o=8743241;function n(a,i,d,u,h,l,m,p=0){let f=[];for(let v of[-1,1])for(let k of[-1,1])for(let b of[-1,1]){let g=k*h*.5,y=b*l*.5;f.push(pe(a+v*u*.5,i+g*Tt(p)-y*He(p),d+y*Tt(p)+g*He(p)))}function x(v,k,b,g,y){let w=e.point(f[v],m,y),S=e.point(f[k],m,y);e.face(w,S,e.point(f[b],m,y),e.point(f[g],m,y))}x(0,2,4,6,1),x(1,5,3,7,.68),x(0,1,2,3,.61),x(4,6,5,7,.84),x(2,3,6,7,1.23),x(0,4,1,5,.45)}let r=[8685940,8292471,8555900,7898229,8884603];for(let a of[4.6655,-1.6345])for(let i of[-1,1]){let d=a+i*.857,u=2.815+.011*He(6*d);for(let h=0;h<5;h++){let l=h*13+d,m=d+(h-2)*.099,p=u+.009*Tt(l*4),f=1.277+.012*He(l*7);n(m,p+f*.5,-7.854,.097,f,.061,r[(h+(i===1?2:0))%5]);for(let x=0;x<7;x++){let v=m+.043*He(7*x+l),k=p+(x%2?1.276:0),b=(x%2?-1:1)*(.062+.057*He(3*x+l)),g=-7.8856,y=e.point(pe(v-.008,k,g),11442037),w=e.point(pe(v+.006,k,g),11836280);e.face(y,w,e.point(pe(v+.003,k+b,g),9011560))}}for(let h of[.19,1.071]){let l=u+h;n(d,l,-7.901,.5,.079,.039,7633766),n(d,l+.038,-7.926,.5,.009,.009,10921346),n(d-i*.117,l,-7.926,.31,.028,.011,t),e.tube(pe(d-i*.267,l-.038,-7.92),pe(d-i*.267,l+.038,-7.92),.014,.014,t,7);for(let m of[0,.19])e.blob(d-i*m,l,-7.935,.01,.01,.005,10059869,0,4)}}let s=as.x;for(let a of[-1,1]){let i=s+.643*a;n(i,2.33,-7.837,.063,.394,.081,6902584),n(i,2.449,-8.046,.058,.062,.47,8020550,-as.pitch),n(i,2.321,-8.036,.064,.063,.428,o,.56)}for(let a=0;a<10;a++){let i=s+(a-4.5)*.165,d=.011*Tt(a*1.35)-.016*He(a*wr/9);n(i,as.y+d*.4,as.z,.163,.044,.598+.016*He(a*3),[8744275,9599835,9008734][a%3],-as.pitch)}n(s,2.373,-8.289,1.683,.079,.054,7757896),n(s,2.417,-8.302,1.695,.019,.058,10127725);for(let a of ac.x){n(a,.706,-7.806,.062,.3,.052,6046258),n(a,.836,-7.964,.056,.04,.3,6703670);let i=7,d=.021,u=[];for(let h=0;h<=i;h++){let l=h/i*wr/2,m=.232,p=.594+m*He(l),f=-7.826-.25*(1-Tt(l)),x=pe(0,.25*He(l),m*Tt(l)).normalize(),v=.019+.007*r3(2*h/i-1);u.push([-1,1].map(k=>[-1,1].map(b=>pe(a+b*d,p+k*v*x.y,f+k*v*x.z))))}for(let h=0;h<i;h++){let[l,m]=[u[h],u[h+1]],p=6440757,f=.62+.4*h/i,x=(v,k,b,g,y)=>e.face(e.point(v,p,y),e.point(k,p,y),e.point(b,p,y),e.point(g,p,y));x(l[0][0],l[0][1],m[0][0],m[0][1],1.25-f*.5),x(l[1][1],l[1][0],m[1][1],m[1][0],f),x(l[0][1],l[1][1],m[0][1],m[1][1],.88),x(l[1][0],l[0][0],m[1][0],m[0][0],.88)}}return e.finish("Weathered shutters and rain board")}var wi=1e-4,_n=48;function lu(e,t,o=[]){let n=new Int16Array(e*4);for(let a=0;a<e;a++)n[a*4+3]=1;let r=new Int8Array(e).fill(-1),s=new Uint32Array(e);return t.forEach(({ids:a},i)=>a.forEach((d,u)=>{r[d]=i,s[d]=u})),t.forEach(({ids:a,at:i},d)=>{let u=a.map(i),h=0,l=0;for(let[S,c]of u)h=Math.max(h,S),l=Math.max(l,c);let m=new Float32Array(_n).fill(-1),p=new Float32Array(_n).fill(9),f=new Float32Array(_n).fill(-9),x=(S,c)=>Math.min(_n-1,Math.max(0,Math.floor(S/c*_n))),v=(S,c)=>{let E=x(S,h),z=x(c,l);m[E]=Math.max(m[E],c),p[z]=Math.min(p[z],S),f[z]=Math.max(f[z],S)};for(let[S,c]of u)v(S,c);for(let S=0;S<o.length;S++){let c=o[S],E=o[S%3===2?S-2:S+1];if(c>E||r[c]!==d||r[E]!==d)continue;let[z,M]=u[s[c]],[T,A]=u[s[E]],C=Math.ceil(2*_n*Math.max(Math.abs(T-z)/h,Math.abs(A-M)/l));for(let B=1;B<C;B++)v(z+(T-z)*B/C,M+(A-M)*B/C)}let k=S=>S.map((c,E)=>{let z=[S[E-1],c,S[E+1]].filter(M=>M!==void 0&&Math.abs(M-c)<.03);return z.reduce((M,T)=>M+T,0)/z.length}),b=k(m),g=k(p),y=k(f),w=(S,c,E)=>{let z=Math.min(_n-1,Math.max(0,c/E*_n-.5)),M=Math.floor(z),T=Math.min(_n-1,M+1);return Math.abs(S[M]-S[T])>.05?S[x(c,E)]:S[M]+(S[T]-S[M])*(z-M)};u.forEach(([S,c],E)=>{let z=Math.max(0,Math.min(w(b,S,h)-c,S-w(g,c,l),w(y,c,l)-S)),M=a[E]*4;n[M]=S/wi,n[M+1]=c/wi,n[M+2]=z/wi,n[M+3]=d+2})}),n}var u3=`
float wHash(vec2 p) { p = fract(p * vec2(.1031, .1030)); p += dot(p, p.yx + 33.33); return fract((p.x + p.y) * p.x); }
float wNoise(vec2 p) { vec2 i = floor(p), u = fract(p); u = u * u * (3. - 2. * u); return mix(mix(wHash(i), wHash(i + vec2(1., 0.)), u.x), mix(wHash(i + vec2(0., 1.)), wHash(i + 1.), u.x), u.y); }
float wBand(float v, float at, float half_, float px) { return clamp((half_ - abs(v - at)) / max(px, .0002) + .5, 0., 1.) * min(1., 2. * half_ / max(px, .0002)); }
${O1}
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
`;function fu(e){let t=e.onBeforeCompile,o=e.customProgramCacheKey?.bind(e);return e.onBeforeCompile=(n,r)=>{t?.call(e,n,r),n.vertexShader=`attribute vec4 aCloth; varying highp vec4 vCloth;
`+n.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vCloth = vec4(aCloth.w < 1.5 ? (modelMatrix * vec4(position, 1.)).xyz : aCloth.xyz * ${wi}, aCloth.w);
 if (dot(transformedNormal, transformedNormal) < 1e-8) transformedNormal = vec3(0., 1., 0.);
 if (aCloth.w < 1.5 && vCloth.y < 1.17) { transformed.y -= .12 / length(modelMatrix[1].xyz); vCloth.y -= .12; }`),n.fragmentShader=`varying highp vec4 vCloth;
`+u3+n.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
 diffuseColor.rgb = washed(vCloth);`)},e.customProgramCacheKey=()=>(o?o():"")+"-washing-posts",e}var{sin:br,cos:fa,PI:pu,min:Sr,max:da,abs:ua,hypot:uu,asin:d3,floor:m3}=Math,sc=pu*2,ic=(e,t,o)=>{let n=Sr(1,da(0,(o-e)/(t-e)));return n*n*(3-2*n)},Gt={mid:[11.5311,-7.7061],along:[.97815,.20791],across:[.20791,-.97815],off:.002,r:.0056,end:2.655},p3=[3.275,3.23,3.1825,3.1527,3.132,3.11,3.084,3.0591,3.0472,3.0364,3.025,3.0235,3.0233,3.027,3.0358,3.044,3.064,3.083,3.1056,3.132,3.166,3.219,3.277],bi=e=>{let t=Sr(21.9999,da(0,(e+2.75)/.25)),o=m3(t),n=t-o,r=u=>p3[Sr(22,da(0,u))],[s,a,i,d]=[r(o-1),r(o),r(o+1),r(o+2)];return a+.5*n*(i-s+n*(2*s-5*a+4*i-d+n*(3*(a-i)+d-s)))},cc=[[-2.43,.05,.03],[-2.076,-.07,-.02],[-1.765,.04,.05],[-1.256,-.09,.02],[-.844,.06,-.04],[-.378,-.03,.03],[-.187,.08,.02],[.529,-.05,-.04],[.859,.03,.04],[1.162,-.08,-.02],[1.467,.07,.03],[2.023,.02,-.05],[2.212,-.06,.03]],Rn={head:.046,crotch:.0066,foot:-.07,r:.0086,nip:.0032},h3=(e,t,o)=>{let n=e-Gt.mid[0],r=o-Gt.mid[1],s=n*Gt.along[0]+r*Gt.along[1];return[s,n*Gt.across[0]+r*Gt.across[1]-Gt.off,t-bi(s)]},Si=(e,t,o)=>[Gt.mid[0]+e*Gt.along[0]+(t+Gt.off)*Gt.across[0],o+bi(e),Gt.mid[1]+e*Gt.along[1]+(t+Gt.off)*Gt.across[1]];function hu(e,t){let o=e.attributes.position,n=o.count,r=new Uint8Array(n),s=[];for(let a=0;a<n;a++){let[i,d,u]=h3(o.getX(a),o.getY(a),o.getZ(a));if(ua(i)>2.6||u<-.2||u>.075||ua(d)>.11)continue;let h=cc[0];for(let v of cc)ua(v[0]-i)<ua(h[0]-i)&&(h=v);let l=ua(i-h[0]),m=t(a),p=i>2.262||i<-2.475,f=(!m||p)&&uu(d,u)<(p?.024:.0175),x=!m&&l<.034&&u>.004;if(f||x){r[a]=1;let v=Sr(1,.0028/da(1e-4,uu(d,u))),k=l<(p?.3:.17)?h[0]+Math.sign(i-h[0])*Sr(l,.016):i;o.setXYZ(a,...Si(k,d*v,u*v))}else{let v=(1-ic(.013,.062,l))*(1-ic(-.08,-.165,u));if(v>0){let k=da(-Rn.nip,Sr(Rn.nip,d*.16));o.setXYZ(a,...Si(i,d+(k-d)*v,u))}}!m&&l<(ua(i)>2.45?.07:.3)&&s.push(a)}return o.needsUpdate=!0,{strays:s,gone:r,thin:a=>{let i=a.array,d=[];for(let u=0;u<i.length;u+=3)r[i[u]]&&r[i[u+1]]&&r[i[u+2]]||d.push(i[u],i[u+1],i[u+2]);return new Ee(new i.constructor(d),1)}}}var du=0,mu=1,v3=2,x3=3;function g3(){let e=Zr(),t=Rn.r,o=a=>{let i=a?14:6;cc.forEach(([h,l,m],p)=>{e.id=p;let f=1+.05*br(p*5.1),x=fa(l),v=br(l),k=fa(m),b=br(m);e.shift=([w,S,c])=>{let E=w*x-c*v,z=w*v+c*x;return Si(h+E,S*k-z*b,S*b+z*k+bi(h)-bi(h+E))};let g=Rn.head*f,y=a?[[g,1e-4],[g-6e-4,.004],[g-.0024,.0073],[g-.0054,.0094],[g-.0086,.0098],[g-.0118,.0088],[g-.0142,.007],[g-.0162,.0064],[g-.0184,.0067],[g-.022,.008],[.019,t],[.015,t],[Rn.crotch,t]]:[[g,1e-4],[g-.004,.0088],[g-.01,.0096],[g-.016,.0064],[Rn.crotch,t]];e.net(y.length-1,i,(w,S,c,E)=>{let[z,M]=y[E],T=w*sc;e.put([M*fa(T),M*br(T),z],w,z,du)}),a&&e.net(3,i,(w,S,c,E)=>{let z=w*sc,M=t+[2e-4,.001,.001,2e-4][E];e.put([M*fa(z),M*br(z),[.0108,.011,.0182,.0184][E]],w,E/3,v3)});for(let w of[-1,1]){let S=a?[0,.1,.3,.55,.78,.92,.975,1]:[0,.5,1],c=(E,z)=>{let M=Rn.crotch+(Rn.foot*f-Rn.crotch)*E,T=t*(1-.1*E)*(E>.9?Math.sqrt(da(.1,1-((E-.9)/.108)**2)):1),A=.004+.003*ic(.55,1,E),C=d3(Sr(.94,.003/T)),B=C+(pu-2*C)*z;return[T*fa(B),w*(A+T*br(B)-.003),M]};e.net(S.length-1,a?10:4,(E,z,M,T)=>e.put(c(S[T],E),.5+w*(.05+.4*E),c(S[T],E)[2],du)),e.net(S.length-1,1,(E,z,M,T)=>e.put(c(S[T],E),E,c(S[T],E)[2],mu)),a&&e.net(1,10,(E,z)=>{let M=c(1,E),T=c(1,.5);e.put(z?[0,(M[1]+T[1])/2,M[2]-8e-4]:M,E,z,mu)})}}),e.shift=h=>h,e.id=20;let d=a?150:40,u=a?9:4;e.net(d,u,(h,l)=>{let m=Gt.end*(2*l-1),p=h*sc;e.put(Si(m,Gt.r*fa(p),Gt.r*br(p)),h,m,x3)})};o(!0);let n=e.index.length;o(!1);let r=e.mesh("","",null,"","").geometry,s=r.index.array;return{geometry:r,near:new Ee(s.slice(0,n),1),far:new Ee(s.slice(n),1)}}var y3=`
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
`;function vu(e){let{geometry:t,near:o,far:n}=g3(),r=new kt({side:Ze,fog:!0});t.setIndex(o),t.computeBoundingSphere(),r.name="line-pegs",e(r);let s=r.onBeforeCompile,a=r.customProgramCacheKey.bind(r);r.onBeforeCompile=(d,u)=>{s.call(r,d,u),d.vertexShader=`attribute vec3 made; attribute float own; varying vec4 vPeg; varying vec3 vPegAt;
`+d.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vPeg = vec4(made, own); vPegAt = position;`),d.fragmentShader=`varying vec4 vPeg; varying vec3 vPegAt;
`+y3+d.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
 diffuseColor.rgb = linePegs(vPegAt, vPeg);`)},r.customProgramCacheKey=()=>a()+"|line-pegs";let i=new Le(t,r);return i.name="The line and its pegs",i.castShadow=!0,i.receiveShadow=!1,i.userData.keepPainted=!0,i.userData.lod={near:o,far:n,on:"near"},i}var Mi=.5,nr=8;function w3(e,t,o){let[n,r,s]=t,a=Array.from({length:Math.ceil((o-r)/Mi)},()=>[]);for(let l=0;l<e.count;l++){let m=e.getY(l);if(m<=r||m>=o)continue;let p=e.getX(l),f=e.getZ(l);Math.hypot(p-n,f-s)<4&&a[Math.floor((m-r)/Mi)]?.push(p,f)}let i=[],d=n,u=s,h=1;return a.forEach((l,m)=>{for(let p=0;p<4;p++){let f=[];for(let k=0;k<l.length;k+=2)Math.hypot(l[k]-d,l[k+1]-u)<h*1.45+.08&&f.push(l[k],l[k+1]);if(f.length<16)return;let x=k=>{let b=f.filter((g,y)=>y%2===k).sort((g,y)=>g-y);return(b[Math.floor(b.length*.03)]+b[Math.floor(b.length*.97)])/2};d=x(0),u=x(1);let v=[];for(let k=0;k<f.length;k+=2)v.push(Math.hypot(f[k]-d,f[k+1]-u));h=v.sort((k,b)=>k-b)[v.length>>1]}i.push([d,r+(m+.5)*Mi,u,h])}),i}function xu(e,t,o){let n=w3(e,t,o);if(n.length<4)return null;let[r,s]=[n[0],n[n.length-1]];n.unshift([r[0],r[1]-1,r[2],r[3]*1.15]),n.push([s[0],s[1]+Mi,s[2],s[3]*.8]);let a=[],i=[];return n.forEach(([d,u,h,l],m)=>{for(let p=0;p<nr;p++){let f=p/nr*Math.PI*2;if(a.push(d+l*Math.cos(f),u,h+l*Math.sin(f)),!m)continue;let x=(m-1)*nr+p,v=(m-1)*nr+(p+1)%nr;i.push(x,x+nr,v,v,x+nr,v+nr)}}),yu("Trunk shade",a,i)}function gu({garments:e,rest:t}){if(!e.length)return null;let o=[],n=[],r=new Set;for(let{patch:u,binding:h}of e){let{nx:l,ny:m}=u,p=o.length/3,f=new Set;for(let{id:x,keys:v,blend:k}of h)r.add(x),k>.3&&f.add(v[0]);o.push(...u.rest);for(let x=0;x<m-1;x++)for(let v=0;v<l-1;v++){let k=x*l+v;f.has(k)&&n.push(p+k,p+k+l,p+k+1,p+k+1,p+k+l,p+k+l+1)}}let s=t.length/3,a=[[],[]],i=1/0,d=-1/0;for(let u=0;u<s;u++)i=Math.min(i,t[u*3]),d=Math.max(d,t[u*3]);for(let u=0;u<s;u++){let h=t[u*3];!r.has(u)&&(h-i<.16||d-h<.16)&&a[h-i<.16?0:1].push(u)}for(let u of a){if(u.length<8)continue;let h=b=>{let g=u.map(y=>t[y*3+b]).sort((y,w)=>y-w);return[g[Math.floor(g.length*.05)],g[Math.floor(g.length*.95)],g[0],g[g.length-1]]},[l,m]=h(0),[,,p,f]=h(1),[x,v]=h(2),k=o.length/3;for(let b of[p,f])o.push(l,b,x,m,b,x,m,b,v,l,b,v);for(let b=0;b<4;b++){let g=(b+1)%4;n.push(k+b,k+b+4,k+g,k+g,k+b+4,k+g+4)}n.push(k+4,k+7,k+5,k+5,k+7,k+6)}return yu("Laundry shade",o,n)}function yu(e,t,o){let n=new Je;n.setAttribute("position",new $e(t,3)),n.setIndex(o);let r=new Le(n,new kt({colorWrite:!1,depthWrite:!1,side:Ze}));return r.name=e,r.castShadow=!0,r.userData.shadowStatic=!0,r}function wu(e){return e.max.z-e.min.z>3?-1:e.max.z-e.min.z>e.max.x-e.min.x?3:e.max.y+e.min.y>4.9?1:e.min.z<-3.52?2:0}var bu=`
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
`;var Su=`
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
`;var ss={tile:{value:null},on:{value:0}},b3=`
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
`;async function Mu(e,t){let o=Jr(e,b3,t,"bark-height");await e.compileAsync(o.scene,o.camera);let n=o.paint(!1),r=Jr(e,S3,t,"bark",n.texture);await e.compileAsync(r.scene,r.camera),ss.tile.value=r.paint(!0,t<1024?1:8).texture,n.dispose(),ss.on.value=1}var Eu=`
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
`;var is={tile:{value:null},on:{value:0}},M3=`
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
`;async function zu(e,t){let o=Jr(e,M3,t,"coat-height");await e.compileAsync(o.scene,o.camera);let n=o.paint(!1),r=Jr(e,E3,t,"trowel",n.texture);await e.compileAsync(r.scene,r.camera),is.tile.value=r.paint().texture,n.dispose(),is.on.value=1}function ku(e,t,o=0){let n=new Int32Array(t*t),r=n.length,s=0,a=0,i=0;for(;i<r;){for(;a<24;)s|=(e[o++]|0)<<24-a,a+=8;let d=s>>>28,u=i+16<r?i+16:r;for(s<<=4,a-=4;i<u;i++){let h=0,l;for(;a<24;)s|=(e[o++]|0)<<24-a,a+=8;for(;(l=Math.clz32(~s))>=a;)for(h+=a,s=a=0;a<24;)s|=(e[o++]|0)<<24-a,a+=8;for(h+=l,s=s<<l<<1,a-=l+1;a<24;)s|=(e[o++]|0)<<24-a,a+=8;let m=d?h<<d|s>>>32-d:h;s<<=d,a-=d;let p=i%t;n[i]=(m&1?-(m+1>>1):m>>1)+(i<t?p?n[i-1]:0:p?n[i-1]+n[i-t]-n[i-t-1]:n[i-t])}}return n}function Tu(e){let t=new DataView(e).getUint32(0,!0),o=JSON.parse(new TextDecoder().decode(new Uint8Array(e,4,t)).trimEnd()),n=new Uint8Array(e,4+t),r=ku(n,o.island.N),s=ku(n,o.ground.N,o.island.bytes),a=({N:i,x0:d,z0:u,cw:h,ch:l},m)=>{let p=new Float32Array(r.length);for(let f=0;f<p.length;f++)p[f]=(r[f]+(m?m[f]:0))/o.scale;return{N:i,x0:d,z0:u,cw:h,ch:l,h:p}};return{island:a(o.island),ground:a(o.ground,s),profile:o.profile}}function _u(e){let t=e?.polygon;if(!Array.isArray(t)||t.length<3||t.length>32||!t.every(o=>Array.isArray(o)&&o.length===2&&o.every(Number.isFinite))||!Array.isArray(e.center)||e.center.length!==2||!e.center.every(Number.isFinite))throw new Error("Invalid boat waterline");if(!z3(e.center,t)||t.some(o=>Math.hypot(o[0]-e.center[0],o[1]-e.center[1])>2))throw new Error("Boat waterline exceeds shader bounds or has invalid winding");return e}function z3(e,t){return t.every((o,n)=>{let r=t[(n+1)%t.length];return(r[0]-o[0])*(e[1]-o[1])-(r[1]-o[1])*(e[0]-o[0])>=-1e-7})}var Ru=`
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
`;var An=.02,ma=9.8,Au=new Q(.84,.24,.485).normalize(),k3=`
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
  }`,Lu=`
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
  ${Lu}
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
  ${Lu}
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
  }`;function Hu({scene:e,camera:t,rand:o=Math.random}){let n=(P,W)=>P+(W-P)*o(),r=0,s=[0,1,2].map(()=>{let P={uPhase:{value:0},uAmp:{value:.05},uFlex:{value:0},uMap:{value:null},uSun:{value:Au},uSea:{value:An},uWet:{value:1}},W=new Le(new Je,new Lt({uniforms:P,vertexShader:k3,fragmentShader:T3,side:Ze,fog:!1}));return W.visible=!1,W.frustumCulled=!1,e.add(W),{mesh:W,u:P,leap:null}}),a=s[0].mesh,i=!1;function d(P){P.material.map&&(P.material.map.colorSpace=Lo);for(let W of s)W.mesh.geometry=P.geometry,W.u.uMap.value=P.material.map;i=!0}let u=new L1(1,1,1,48,8,!0),h=Array.from({length:6},()=>{let P={uAge:{value:0},uR0:{value:.1},uR1:{value:.3},uH:{value:.3},uSeed:{value:0},uOpacity:{value:1},uSun:{value:Au},uC:{value:new Q}},W=new Le(u,new Lt({uniforms:P,vertexShader:_3,fragmentShader:R3,transparent:!0,depthWrite:!1,side:Ze,fog:!1}));return W.visible=!1,W.frustumCulled=!1,e.add(W),{mesh:W,u:P,t0:-1e9,life:1}}),l=new si(.5,40).rotateX(-Math.PI/2),m=Array.from({length:6},()=>{let P={uAge:{value:0},uSeed:{value:0},uOpacity:{value:1},uC:{value:new Q}},W=new Le(l,new Lt({uniforms:P,vertexShader:C3,fragmentShader:B3,transparent:!0,depthWrite:!1,fog:!1}));return W.visible=!1,W.frustumCulled=!1,W.renderOrder=-1,e.add(W),{mesh:W,u:P,t0:-1e9,life:1,r:.5}}),p=new Yn(1,1),f=Array.from({length:8},()=>{let P={uAge:{value:0},uOpacity:{value:.2}},W=new Le(p,new Lt({uniforms:P,vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }",fragmentShader:H3,transparent:!0,depthWrite:!1,fog:!1}));return W.visible=!1,W.frustumCulled=!1,e.add(W),{mesh:W,u:P,t0:-1e9,life:1.3,p:new Q,size:.4}}),x=160,v=new Je,k=new Float32Array(x*12),b=[];for(let P=0;P<x;P++){k.set([-1,-1,0,1,-1,0,1,1,0,-1,1,0],P*12);let W=P*4;b.push(W,W+1,W+2,W,W+2,W+3)}v.setAttribute("position",new Ee(k,3)),v.setIndex(b),v.userData.dynamic=!0;let g=new Ee(new Float32Array(x*12),3),y=new Ee(new Float32Array(x*12),3),w=new Ee(new Float32Array(x*4).fill(-1e9),1),S=new Ee(new Float32Array(x*4),1);v.setAttribute("aP0",g),v.setAttribute("aV0",y),v.setAttribute("aT0",w),v.setAttribute("aSize",S);let c={uT:{value:0},uPx:{value:.001},uSea:{value:An}},E=new Le(v,new Lt({uniforms:c,vertexShader:A3,fragmentShader:L3,transparent:!0,depthWrite:!1,side:Ze,fog:!1}));E.frustumCulled=!1,E.visible=!1,e.add(E);let z=0,M=-1;function T(P,W,G,te=r){let ae=z;z=(z+1)%x;for(let oe=ae*4;oe<ae*4+4;oe++)g.setXYZ(oe,P.x,P.y,P.z),y.setXYZ(oe,W.x,W.y,W.z),w.setX(oe,te),S.setX(oe,G);g.needsUpdate=y.needsUpdate=w.needsUpdate=S.needsUpdate=!0,M=Math.max(M,te+1.7)}let A=null,C=0,B=[-1e9,-1e9,-1e9,-1e9];function L(P){A=P}let R=P=>P.reduce((W,G)=>r-G.t0>G.life?G:r-W.t0>r-G.t0?W:G,P[0]),H=new Q,_=new Q;function D(P,W,G,te,ae=0){let oe=G?1+.6*ae:.45,ie=G?.8:.4,de=R(h);de.t0=r,de.life=ie,de.mesh.position.set(P,An-.01,W),de.mesh.visible=!0,de.u.uR0.value=G?.08:.04,de.u.uR1.value=G?.15*oe:.08,de.u.uH.value=G?n(.4,.52)*oe:n(.22,.3),de.u.uSeed.value=o(),de.u.uC.value.set(P,An,W);let me=R(m);me.t0=r,me.life=G?3.2:2,me.r=G?.55*oe:.3,me.mesh.position.set(P,An+.004,W),me.mesh.visible=!0,me.u.uSeed.value=o(),me.u.uC.value.set(P,An,W);let he=Math.round(G?n(22,34)*Math.min(oe,1.4):n(8,12)),xe=de.u.uR1.value;for(let ge=0;ge<he;ge++){let Me=n(0,Math.PI*2),Re=n(55,80)*Math.PI/180,qe=G?n(1.5,3):n(1.1,2.2);H.set(P+Math.cos(Me)*xe*.8,An+n(.02,.12),W+Math.sin(Me)*xe*.8),_.set(Math.cos(Me)*Math.cos(Re)*qe+te.x*.15,Math.sin(Re)*qe,Math.sin(Me)*Math.cos(Re)*qe+te.z*.15),T(H,_,n(.015,.03),r+(G?.06:0)+n(0,.05))}if(G)for(let ge=0;ge<3;ge++){let Me=R(f);Me.t0=r+.05*ge,Me.life=n(1,1.5),Me.size=n(.35,.6)*oe,Me.p.set(P+n(-.15,.15),An+n(.1,.25),W+n(-.15,.15)),Me.u.uOpacity.value=n(.05,.1)}if(A){let ge=C;C=(C+1)%4,A[ge].set(P,W,0,G?1:.6),B[ge]=r}}let F=new xo,$=new xo,Z=new We,K=new Q(0,1,0),ne=new Q(0,0,1),ee=new Q,I=new Q,re=new Q;function X(P,W,G=n(0,Math.PI*2)){let te=i&&s.find(Oe=>!Oe.leap);if(!te)return!1;let ae=n(.5,.66),oe=n(.4,.75),ie=.55*ae,de=oe+ie,me=Math.sqrt(2*de/ma),he=2*me,xe=ma*me,ge=n(1.7,2.6),Me=ge/he,Re=(xe-Math.sqrt(xe*xe-2*ma*ie))/ma,qe=o()<.55?n(.6,1):n(0,.3);return te.leap={t0:r,L:ae,dur:he,vy:xe,vh:Me,dir:new Q(Math.cos(G),0,Math.sin(G)),x0:P,z0:W,depth:ie,tOut:Re,tIn:he-Re,roll:(o()<.5?-1:1)*(.15+.75*qe),slap:qe,kick:o()<.5?-1:1,phase:n(0,6.28),crossed:0},te.mesh.scale.setScalar(ae),te.mesh.visible=!0,!0}let J=[];function N(P){if(!i)return!1;let W=r,G=n(0,Math.PI*2),te=null;for(let ae of P){let oe=ae===te;te=ae,oe||(G=n(0,Math.PI*2)),J.push({at:W,x:ae.x+(oe?n(-1.6,1.6):0),z:ae.z+(oe?n(-1.6,1.6):0),a:G+n(-.5,.5)}),W+=oe?n(.25,1.1):n(.4,2.2)}return!0}function Y(P,W,G){return G.set(P.x0+P.dir.x*P.vh*W,An-P.depth+P.vy*W-.5*ma*W*W,P.z0+P.dir.z*P.vh*W)}function O(P,W){let G=P.leap,te=r-G.t0,ae=P.u;if(te>G.dur+.25){P.leap=null,P.mesh.visible=!1;return}Y(G,te,P.mesh.position);let oe=Math.max(0,te-.05);I.set(G.dir.x*G.vh,G.vy-ma*oe,G.dir.z*G.vh),Z.lookAt(I,ee,K),F.setFromRotationMatrix(Z);let ie=Math.min(1,Math.max(0,(te-G.tOut)/Math.max(G.tIn-G.tOut,.01)));F.multiply($.setFromAxisAngle(ne,G.roll*(ie*ie*(3-2*ie)))),P.mesh.quaternion.copy(F);let de=te-G.tOut,me=te<G.tOut?1:Math.exp(-Math.max(0,de)/.12);G.phase+=W*(te<G.tOut?8:5)*6.2832,ae.uPhase.value=G.phase,ae.uAmp.value=.1*me+.012,ae.uFlex.value=G.kick*.5*(.15*j(.55,.95,ie)-.1*Math.exp(-Math.max(0,de)/.1)*(te>G.tOut?1:0)),de>0&&de<.22&&o()<Math.min(1,W*50)&&(P.mesh.localToWorld(re.set(0,0,-.42)),T(re,I.clone().multiplyScalar(.5).add(_.set(n(-.4,.4),n(-.2,.5),n(-.4,.4))),n(.025,.045))),G.crossed===0&&te>=G.tOut&&(G.crossed=1,Y(G,G.tOut,H),D(H.x,H.z,!1,I)),G.crossed===1&&te>=G.tIn&&(G.crossed=2,Y(G,G.tIn,H),D(H.x,H.z,!0,I,G.slap))}function j(P,W,G){let te=Math.min(1,Math.max(0,(G-P)/(W-P)));return te*te*(3-2*te)}function q(P){r+=P;for(let W=J.length-1;W>=0;W--)if(r>=J[W].at){let G=J.splice(W,1)[0];X(G.x,G.z,G.a)}for(let W of s)W.leap&&O(W,P);for(let W of h){let G=(r-W.t0)/W.life;W.mesh.visible=G>=0&&G<=1,W.mesh.visible&&(W.u.uAge.value=G)}for(let W of m){let G=(r-W.t0)/W.life;W.mesh.visible=G>=0&&G<=1,W.mesh.visible&&(W.u.uAge.value=G,W.mesh.scale.setScalar(2*W.r*(.45+.55*(1-Math.pow(1-Math.min(1,G*3),2)))))}for(let W of f){let G=(r-W.t0)/W.life;W.mesh.visible=G>=0&&G<=1,W.mesh.visible&&(W.u.uAge.value=G,W.mesh.position.copy(W.p).y+=.12*G*W.life,W.mesh.quaternion.copy(t.quaternion),W.mesh.scale.setScalar(W.size*(.7+.6*G)))}if(E.visible=r<M,c.uT.value=r,E.visible&&(c.uPx.value=2*Math.tan(t.fov*Math.PI/360)/(globalThis.innerHeight||720)),A)for(let W=0;W<4;W++){let G=r-B[W];G>4.5?A[W].w=0:A[W].z=G}}return{fish:a,fishes:s.map(P=>P.mesh),setModel:d,setRipples:L,start:X,school:N,update:q,splash:D,parts:{crowns:h,foams:m,mists:f,drops:E},get active(){return J.length>0||s.some(P=>P.leap)},get ready(){return i}}}var{sin:pa,cos:cs,PI:ha,min:Mr,max:Er,hypot:D3,abs:Du}=Math,lc=2*ha,P3=(e,t,o)=>e+(t-e)*o;var go=6,va=7,Cu=[.9,1.02,1.08,1.04,.92,.66],W3=.088,Bu={full:[0,3,1,4,0,2,5,go,go,go,go,go,va,va],light:[0,3,1,4,2,go,go,go,va,va]},F3=[[0,.045],[.25,.25],[.5,.435],[.75,.58],[.91,.64],[.985,.61],[.99,.52],[.955,.4],[.915,.27],[.87,.135],[.815,.02],[.755,-.045],[.5,-.05],[.25,-.035],[0,-.03]],N3=[[0,.02],[.25,.065],[.5,.065],[.67,.02],[.755,-.09],[.768,-.23],[.725,-.375],[.635,-.5],[.505,-.59],[.355,-.62],[.215,-.575],[.105,-.45],[.045,-.29],[0,-.11]],O3=(e,t)=>{let o=e.length-1,n=Mr(o-1e-6,Er(0,t*o)),r=Math.floor(n),s=n-r,a=i=>e[Er(0,Mr(o,i))];return[0,1].map(i=>{let d=a(r-1)[i],u=a(r)[i],h=a(r+1)[i],l=a(r+2)[i];return .5*(2*u+(h-d)*s+(2*d-5*u+4*h-l)*s*s+(3*u-d-3*h+l)*s*s*s)})};function I3(e,t,o){let n=O3(t?N3:F3,o),r=(i,d)=>Er(0,1-Du(o-i)/d),s=Er(0,Mr(1,(n[0]-.35)/.3)),a=1;return e===1&&(a+=t?.13*r(.5,.09):.1*r(.34,.07)-.05*r(.46,.12)),e>=2&&e<=4&&(a+=s*(t?.022*cs(o*lc*11)+(e===2?0:.1*r(.5,.06)):.016*cs(o*lc*14)+.055*r(.41,.05)-.045*r(.56,.1))),e===5&&(a-=t?.05:.03*r(.4,.2)),[n[0]*a,n[1]*a]}function q3(e){let t={pos:[],nor:[],part:[],ink:[],index:[]},o={pos:[],nor:[],part:[],ink:[],index:[]},n=(a,i,d,u,h)=>(a.pos.push(...i),a.nor.push(...d),a.part.push(...u),a.ink.push(...h),a.pos.length/3-1);e.forEach((a,i)=>{let d=i*7%10/10,u=(l,m)=>l.forEach(([p,f,x,v,k],b)=>{let g=l[Er(0,b-1)],y=l[Mr(l.length-1,b+1)],w=-(y[1]-g[1])/(Du(y[0]-g[0])+1e-6);for(let S=0;S<m;S++){let c=S/m*lc,E=D3(1,w),z=n(t,[f*cs(c),v+x*pa(c),p],[cs(c)/E,pa(c)/E,w/E],[i,0,d,a],k);if(b){let M=z-m,T=z-S+(S+1)%m;t.index.push(M,T-m,z,T-m,T,z)}}}),h=(l,m,p)=>l.forEach((f,x)=>{let v=n(t,[f[0]-m,f[1],f[2]],[0,1,0],[i,0,d,a],p);n(t,[f[0]+m,f[1]+m,f[2]],[0,1,0],[i,0,d,a],p),x&&t.index.push(v-2,v-1,v,v-1,v+1,v)});if(a<6){let l=W3*Cu[a],m=[[.3,.28,.24],[.22,.2,.1],[.05,.036,.03],[.105,.042,.022],[.15,.075,.03],[.15,.165,.26]][a],p=m.map(x=>x*.42),f=Cu[a];u([[-.03,3e-4,3e-4,0,p],[-.0285,.0026,.0024,0,p],[-.024,.0033,.003,0,p],[-.0205,.0024,.0024,0,p],[-.016,.0044,.0044,4e-4,m],[-.008,.0054,.0052,6e-4,m],[-.001,.004,.004,0,m],[.004,.0032,.0031,0,p],[.014,.0036,.0034,-4e-4,p],[.026,.0026,.0025,-.0012,p],[.035,4e-4,4e-4,-.002,p]].map(([x,v,k,b,g])=>[x*f,v*f,k*f,b*f,g]),8);for(let x of[-1,1]){h([[x*.0014,.002,-.0275],[x*.007,.006,-.0385],[x*.012,.0085,-.048]].map(v=>v.map(k=>k*f)),42e-5*f,[.1,.075,.055]),h([[x*.0118,.0084,-.0476],[x*.013,.009,-.05]].map(v=>v.map(k=>k*f)),.0011*f,[.16,.1,.05]);for(let v of[-.016,-.009,-.003])h([[x*.003,-.003,v],[x*.009,-.004,v-.003],[x*.012,-.013,v-.001]].map(k=>k.map(b=>b*f)),4e-4*f,[.08,.06,.045])}for(let x of[-1,1])for(let v of[1,0]){let b=[.34,.72,1],g=v?5e-4:-.0085,y=n(t,[x*.0028*f,.0016,g*f],[0,1,0],[i,x*(1+v),0,a],[0,0,0]),w=b.map(S=>Array.from({length:27},(c,E)=>{let[z,M]=I3(a,v,E/26).map(A=>A*S),T=.055*pa(Mr(1,z)*ha)+(v?0:.01);return n(t,[x*(.0028*f+z*l),.0016+T*l,g*f-M*l],[-x*.16*cs(Mr(1,z)*ha),1,0],[i,x*(1+v),S,a],[z,M,E/26])}));for(let S=0;S<26;S++){t.index.push(y,w[0][S],w[0][S+1]);for(let c of[0,1])t.index.push(w[c][S],w[c+1][S],w[c][S+1],w[c][S+1],w[c+1][S],w[c+1][S+1])}}}else if(a===go){let l=[.016,.014,.013],m=[.62,.37,.03],p=[.72,.68,.58];u([[-.018,3e-4,3e-4,-.001,l],[-.0172,.0034,.0032,-.001,l],[-.0135,.0043,.0042,-6e-4,l],[-.0112,.004,.004,0,m],[-.0085,.0068,.0066,8e-4,m],[-.0062,.0077,.0075,.001,l],[-.001,.0076,.0074,8e-4,l],[.0015,.0066,.0064,4e-4,m],[.004,.008,.0076,2e-4,m],[.0058,.0085,.0081,0,l],[.011,.0084,.0079,-8e-4,l],[.0128,.0078,.0074,-.0012,p],[.0168,.0052,.005,-.0024,p],[.019,4e-4,4e-4,-.0032,p]],10);for(let f of[-1,1]){h([[f*.0012,.0016,-.0168],[f*.0036,.0052,-.0205],[f*.0052,.0034,-.0238]],45e-5,l),[-.008,-.004,.001].forEach((x,v)=>h([[f*.0045,-.004,x],[f*.0085,-.0075,x+.001+.002*v],[f*.0075,-.0125,x+.003+.003*v]],v===2?.0013:7e-4,v===2?[.42,.22,.02]:l));for(let x of[0,1])r(i,f,x,x?.0125:.0185,x?.0052:.0068,[f*.0052,.0062,x?-.001:-.004],a,.28)}}else{let l=[.1,.3,.06],m=[.02,.2,.52],p=[.012,.022,.03],f=[.03,.16,.12],x=[[-.033,4e-4,4e-4,0,f],[-.032,.0048,.0036,0,f],[-.0285,.0062,.0046,0,f],[-.025,.005,.004,0,f],[-.0238,.0022,.0022,0,p],[-.0215,.0046,.0048,2e-4,l],[-.014,.0062,.0068,8e-4,l],[-.007,.0052,.0056,4e-4,l],[-.003,.0034,.0034,0,p]];for(let v=0;v<=18;v++){let k=v/18;x.push([k*.078,P3(.0032,.0021,k**.6)*(1+.22*Er(0,k-.8)*5),.0024,-.0016*pa(k*ha*.9)-.004*k*k,v%2?m:v%4?[.016,.11,.3]:p])}x.push([.08,3e-4,3e-4,-.004,p]),u(x,8);for(let v of[-1,1]){h([[v*.001,-.004,.078],[v*.0026,-.0042,.0865]],9e-4,p);for(let k of[0,1])r(i,v,k,.064,k?.0185:.015,[v*.003,.0062,k?-.005:-.015],a,k?-.1:.1)}}});function r(a,i,d,u,h,l,m,p){let f=m===go?7:12,x=-1;for(let v=0;v<=f;v++){let k=v/f,b=h*(m===go?pa(ha*(.08+.88*k))**.7:Mr(1,.22+3.2*k)**.7*(1-Er(0,(k-.72)/.28)**2.2)**.5*(d?1-.25*k:.78+.22*k)),g=-p*u*k,y=[.38,-.62].map(w=>n(o,[l[0]+i*k*u,l[1]+.04*u*pa(k*ha),l[2]+g-w*b],[0,1,0],[a,i*(1+d),k,m],[k*u,w*b,w>0?0:1]));x>=0&&o.index.push(x,x+1,y[0],x+1,y[1],y[0]),x=y[0]}}let s=a=>{let i=new Je;for(let[d,u,h]of[["position",3,a.pos],["normal",3,a.nor],["part",4,a.part],["ink",3,a.ink]])i.setAttribute(d,new $e(h,u));return i.setIndex(a.index),i.boundingSphere=new Mo(new Q,1e4),i};return{solid:s(t),clear:s(o)}}var G3=e=>`attribute vec4 part; attribute vec3 ink; uniform vec4 flyAt[${e}], flyHow[${e}]; uniform float flyClock, flyAll; varying vec4 vPart; varying vec3 vInk, vFace, vAt;
vec3 about(vec3 v, vec3 lean, float yaw) { float s = sin(lean.x), c = cos(lean.x); v = vec3(c * v.x - s * v.y, s * v.x + c * v.y, v.z); s = sin(lean.y); c = cos(lean.y); v = vec3(v.x, c * v.y - s * v.z, s * v.y + c * v.z); s = sin(yaw); c = cos(yaw); return vec3(c * v.x + s * v.z, v.y, c * v.z - s * v.x); }
void main() {
  int k = int(part.x + .5); vec4 a = flyAt[k], h = flyHow[k]; h.w *= flyAll; vec3 p = position, n = normal; vPart = part; vInk = ink;
  if (part.y != 0.) {
    float side = sign(part.y), hind = abs(part.y) - 1., up = h.z * (1. - .07 * hind), x = abs(p.x), root = .003, back = 0.;
    if (part.w > 5.5) { float bee = step(part.w, 6.5); up = mix(.10, .16 + mix(.34, .75, bee) * sin(flyClock * mix(47., 131., bee) + part.x * 2. + hind * mix(1.4, .4, bee)), h.z); back = bee * (1. - h.z) * 1.05; }
    float out_ = x - root, s = sin(back), c = cos(back), y0 = p.y, z = p.z; p.x = c * out_; p.z = z + s * out_; float t = sin(up), u = cos(up); x = p.x; p = vec3(side * (root + x * u - (y0 - .0016) * t), .0016 + x * t + (y0 - .0016) * u, p.z); x = abs(n.x) * sign(n.x * side); n = vec3(side * (x * u - n.y * t), x * t + n.y * u, n.z);
  }
  p = about(p * h.w, h.xyz, a.w) + a.xyz; vFace = about(n, h.xyz, a.w); vAt = p; vec4 e = viewMatrix * vec4(p, 1.); gl_Position = h.w < .01 ? vec4(2., 2., 2., 1.) : projectionMatrix * e;
}`,Pu=`const vec3 SUN = vec3(.840, .242, .485);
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
}`,U3=`varying vec4 vPart; varying vec3 vInk, vFace, vAt; ${Pu}
${V3}
void main() { vec3 n = normalize(vFace), look = normalize(cameraPosition - vAt), c; vec3 wide = fwidth(vInk); float thin = 0.;
  if (part_wing(vPart.y)) { float back = step(dot(n, look), 0.); c = wingPaint(vPart.w, vInk.xy, vPart.z, vInk.z, abs(vPart.y) - 1., back, max(wide.x, wide.y)); if (back > .5) n = -n; thin = vPart.w < 1.5 ? .85 : .40; }
  else { c = vInk; float nap = pow(1. - max(dot(n, look), 0.), 2.); c += (c * .8 + .012) * nap; if (vPart.w > 6.5) c += vec3(.05, .09, .10) * pow(max(dot(n, normalize(look + SUN)), 0.), 24.) * 4.; }
  gl_FragColor = vec4(c * daylight(n, thin), 1.);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`.replace("part_wing(vPart.y)","abs(vPart.y) > .5"),$3=`varying vec4 vPart; varying vec3 vInk, vFace, vAt; ${Pu}
void main() { vec3 n = normalize(vFace), look = normalize(cameraPosition - vAt); if (dot(n, look) < 0.) n = -n; float px = max(fwidth(vInk.x), fwidth(vInk.y)), t = vPart.z, bee = step(vPart.w, 6.5), x = vInk.x, y = vInk.y, hold = 1. - smoothstep(.0006, .0016, px);
  float lead = 1. - smoothstep(.03, .07, vInk.z), trail = smoothstep(.96, .99, vInk.z), rib = 1. - smoothstep(.00022, .00045 + px, abs(y - .0012 - .10 * x * (1. - bee))), rib2 = 1. - smoothstep(.0002, .0004 + px, abs(y + .0022 + .06 * x)), cell = 0.; vec2 g = vec2(x / .0031 + .5 * mod(floor(y / .0023), 2.), y / .0023), f = abs(fract(g) - .5); cell = smoothstep(.40, .47, max(f.x, f.y)) * hold * (1. - bee);
  float vein = clamp(max(max(lead, trail * .5), max(max(rib, rib2) * .8, cell * .55)), 0., 1.), mark = (1. - bee) * step(.80, t) * step(t, .875) * step(vInk.z, .24); vec3 film = mix(vec3(.60, .66, .62), vec3(.78, .60, .28), (1. - bee) * (.35 + .4 * t)), c = mix(film, vec3(.045, .036, .028), max(vein, mark)); float shine = pow(max(dot(n, normalize(look + SUN)), 0.), 22.) + .25 * pow(1. - max(dot(n, look), 0.), 3.);
  float a = clamp(mix(.16, .17, bee) + vein * mix(.50, .22, bee) + mark * .7 + shine * .55, 0., .92); gl_FragColor = vec4(c * daylight(n, .8) + shine * vec3(.9, .85, .7), a);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`;function Wu({scene:e,phone:t=!1}){let o=t?Bu.light:Bu.full,n=o.length,r=Array.from({length:n},()=>new At),s=Array.from({length:n},()=>new At),a={value:0},i={value:1},{solid:d,clear:u}=q3(o),h={flyAt:{value:r},flyHow:{value:s},flyClock:a,flyAll:i},l=(v,k,b)=>{let g=new Le(v,new Lt({uniforms:h,vertexShader:G3(n),fragmentShader:k,side:Ze,fog:!1,...b}));return g.frustumCulled=!1,g.visible=!1,g.matrixAutoUpdate=!1,e.add(g),g},m=l(d,U3,{}),p=l(u,$3,{transparent:!0,depthWrite:!1});m.name="insects",p.name="insect_wings",p.renderOrder=3;let f=v=>o.flatMap((k,b)=>(v==="butterfly"?k<6:k===v)?[b]:[]);function x(v,k,b,g,y,w,S,c,E=1){r[v].set(k,b,g,y),s[v].set(w,S,c,E)}return{mesh:m,wings:p,roll:o,of:f,pose:x,at:r,how:s,clock:a,all:i,held:!1,away:v=>{s[v].w=0},show(){m.visible=s.some(v=>v.w>0),p.visible=o.some((v,k)=>v>=go&&s[k].w>0)}}}var{sin:zo,cos:rr,PI:uc,min:j3,max:K3,abs:dc,hypot:Fu,sqrt:Ou}=Math,xa=2*uc,X3=(e,t,o)=>e+(t-e)*o,Ei=[36,52],dn=.02,mc=[{at:[-14.6,-14.2],r:1.5,pads:7},{at:[23.2,20.6],r:1.3,pads:5}],Y3=[[10.75,15.08,2.5],[-8.9,-18.1,2.4]],Z3=(e,t)=>{let o=e-wt.centre[0],n=t-wt.centre[1];return dc(o*wt.axis[0]+n*wt.axis[1])<5.5&&dc(n*wt.axis[0]-o*wt.axis[1])<2.4},Nu=[-.72,-.17];function Iu(e){let t=5190,o=()=>(t=Math.imul(t,1664525)+1013904223>>>0)/4294967296,n=[];for(let r of mc){let s=[];for(let a=0;a<9e3&&s.length<r.pads;a++){let i=o()*xa,d=r.r*Ou(o()),u=r.at[0]+rr(i)*d*1.25,h=r.at[1]+zo(i)*d,l=o()*xa,m=o(),p=e(u,h);if(p==null||p<Nu[0]||p>Nu[1]||Y3.some(([x,v,k])=>Fu(u-x,h-v)<k)||Z3(u,h))continue;let f=.085+.085*m**1.3;s.some(x=>Fu(x[0]-u,x[2]-h)<.98*(x[3]+f))||s.push([u,p,h,f,l,m])}n.push(...s)}return{pads:n}}function qu(e,{level:t,time:o},n=!1){let r=Iu(e).pads,s=[],a=[],i=[],d=[],u=n?16:22,h=(x,v,k)=>(s.push(...x),a.push(v[0],v[1]),i.push(...k),s.length/3-1);for(let[x,,v,k,b,g]of r){let y=g>.82?.02:.004,w=[0,.5,.86,1],S=s.length/3;w.forEach((c,E)=>{for(let z=0;z<=u;z++){let M=b+.2+(xa-.4)*z/u,T=1+.03*zo(M*5+g*30)+.02*zo(M*9),A=k*c*(E?T:0),C=E?1:0;h([x+rr(M)*A*C,dn+.007+y*c**4*(1+.5*zo(M*3+g*9))+.0025*c*c*zo(M*4+g*20),v+zo(M)*A*C],[x,v],[g*.9,(M-b)/xa,c])}});for(let c=0;c<w.length-1;c++)for(let E=0;E<u;E++){let z=S+c*(u+1)+E;c&&d.push(z,z+1,z+u+1),d.push(z+1,z+u+2,z+u+1)}}let l=r.filter((x,v)=>v%4===1&&x[5]<.8);l.forEach(([x,,v,k,b,g],y)=>{let w=b+3,S=x+rr(w)*k*1.05,c=v+zo(w)*k*1.05,E=.07+.02*(g*7.3%1),z=y%4===3?.55:1;if([[5,1,.16,.024,1],[7,.94,.42,.021,2],[6,.74,.78,.017,2],[5,.5,1.12,.012,2]].forEach(([T,A,C,B,L],R)=>{for(let H=0;H<T;H++){let _=b+(H+R*.37)/T*xa,D=E*A,F=X3(1.35,C,z),$=rr(_),Z=zo(_),K=s.length/3;for(let ne=0;ne<=3;ne++)for(let ee=-1;ee<=1;ee++){let I=ne/3,re=B/.024*.3*E*zo(uc*j3(1,.12+I*.8))**.8*(ne===3?.1:1)*ee,X=D*zo(F)*I+D*.22*I*I-D*.16*(1-dc(ee))*zo(uc*I);h([S+$*(D*rr(F)*I+.006)-Z*re,dn+.012+.004*R+X,c+Z*(D*rr(F)*I+.006)+$*re],[x,v],[L+g*.9,ee,I])}for(let ne=0;ne<3;ne++)for(let ee=0;ee<2;ee++){let I=K+ne*3+ee;d.push(I,I+1,I+3,I+1,I+4,I+3)}}}),z===1)for(let T=0;T<14;T++){let A=T*2.4,C=.004+.016*Ou(T/14),B=rr(A),L=zo(A),R=dn+.03+.014*(1-T/20),H=s.length/3;h([S+B*C*.5-L*.002,dn+.018,c+L*C*.5+B*.002],[x,v],[3,0,0]),h([S+B*C*.5+L*.002,dn+.018,c+L*C*.5-B*.002],[x,v],[3,0,0]),h([S+B*C*1.3,R,c+L*C*1.3],[x,v],[3,0,1]),d.push(H,H+1,H+2)}});let m=new Je;m.setAttribute("position",new $e(s,3)),m.setAttribute("floats",new $e(a,2)),m.setAttribute("made",new $e(i,3)),m.setIndex(d),m.computeVertexNormals();{let x=m.attributes.normal;for(let v=0;v<x.count;v++)x.getY(v)<0&&x.setXYZ(v,-x.getX(v),-x.getY(v),-x.getZ(v))}let p=new kt({side:Ze});p.name="water_lilies",p.customProgramCacheKey=()=>"water-lilies",p.onBeforeCompile=x=>{Object.assign(x.uniforms,{lilyLevel:t,lilyTime:o}),x.vertexShader=`attribute vec2 floats; attribute vec3 made; uniform float lilyLevel, lilyTime; varying vec3 vLily;
`+x.vertexShader.replace("#include <begin_vertex>",`vec3 transformed = position; vLily = made;
      { vec2 arm = position.xz - floats; float a = lilyTime * .62 + floats.x * 1.9 + floats.y * 1.3; transformed.y += lilyLevel - ${dn.toFixed(3)} + .0016 * sin(a * 1.7) + dot(arm, vec2(sin(a), cos(a * .83))) * .018; transformed.xz += .012 * vec2(sin(a * .57), cos(a * .43)); transformed = mix(transformed, vec3(floats.x, ${(dn-.05).toFixed(3)}, floats.y), smoothstep(${Ei[0].toFixed(1)}, ${Ei[1].toFixed(1)}, distance(cameraPosition.xz, floats))); }`),x.fragmentShader=`varying vec3 vLily;
`+x.fragmentShader.replace("#include <color_fragment>",Q3)};let f=new Le(m,p);return f.name="water_lilies",f.userData.pads=r.length,f.userData.flowers=l.length,m.computeBoundingSphere(),f}var fc={toward:[-.866,-.5],run:1.02};function Gu(e,{level:t},o=!1){let n=o?9:14,r=[],s=[],a=[];for(let[h,,l,m,p]of Iu(e).pads){let f=K3(.03,dn-e(h,l)),x=f*fc.run;for(let[v,k,b,g,y,w]of[[-.012,-.008,1.02,1.2,0,.34],[fc.toward[0]*x,fc.toward[1]*x,.84,1.1+.35*f,f/1.33,.52*Math.exp(-f*.9)]]){let S=r.length/3,c=h+v,E=l+k,z=(M,T,A)=>{r.push(c+rr(T)*m*M,dn+.0035,E+zo(T)*m*M),s.push(y,A)};z(0,0,w);for(let[M,T]of[[b*.82,w],[b*g,0]])for(let A=0;A<n;A++)z(M,p+A/n*xa,T);for(let M=0;M<n;M++){let T=S+1+M,A=S+1+(M+1)%n;a.push(S,A,T,T,A,T+n,A,A+n,T+n)}}}let i=new Je;i.setAttribute("position",new $e(r,3)),i.setAttribute("shade",new $e(s,2)),i.setIndex(a),i.computeBoundingSphere();let d=new Lt({uniforms:{lilyLevel:t},transparent:!0,depthWrite:!1,fog:!1,side:Ze,vertexShader:`attribute vec2 shade; uniform float lilyLevel; varying float vShade; void main() { vec3 p = position; p.y += lilyLevel - ${dn.toFixed(3)}; float far = distance(cameraPosition.xz, p.xz); vShade = shade.y * (1. - smoothstep(${(Ei[0]*.7).toFixed(1)}, ${Ei[0].toFixed(1)}, far)); p.xz += (cameraPosition.xz - p.xz) * shade.x / (shade.x + max(.05, cameraPosition.y - p.y)); gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.); }`,fragmentShader:`varying float vShade; void main() { gl_FragColor = vec4(.010, .034, .040, vShade);
      #include <colorspace_fragment>
    }`}),u=new Le(i,d);return u.name="lily_shade",u.renderOrder=2,u}var Q3=`
{ float kind = floor(vLily.x + .0001), id = (vLily.x - kind) / .9; vec3 c;
  if (kind < .5) { float k = vLily.z, a = vLily.y * 6.28318, foot = fwidth(vLily.z), near = 1. - smoothstep(.05, .20, foot); float vein = abs(fract(vLily.y * 17. + .5) - .5) * 2.; vein = smoothstep(.16 + .10 * k, .02, vein) * smoothstep(.05, .3, k); float web = smoothstep(.30, .0, abs(fract(k * 7. + .25 * sin(a * 17.)) - .5)) * .3 * smoothstep(.2, .6, k);
    c = mix(vec3(.062, .170, .040), vec3(.185, .330, .070), fract(id * 7.31)); c = mix(c, vec3(.340, .390, .090), .55 * step(.86, fract(id * 13.7))); c *= .84 + .22 * k + .10 * sin(a * 3. + id * 20.); c = mix(c, c * 1.55 + .015, vein * .62 * near + web * near * .4); c = mix(c, vec3(.300, .110, .045), .70 * smoothstep(.90, 1., k + .03 * sin(a * 6. + id * 40.))); c = mix(c, vec3(.330, .245, .070), .6 * smoothstep(.55, .9, sin(a * 2. + id * 31.) * sin(k * 5. + id * 17.)));
    if (!gl_FrontFacing) c = mix(c, vec3(.260, .090, .060), .0); }
  else if (kind < 1.5) { c = mix(vec3(.360, .420, .190), vec3(.880, .760, .700), smoothstep(.05, .7, vLily.z)); }
  else if (kind < 2.5) { c = mix(vec3(.860, .610, .520), vec3(.960, .930, .850), smoothstep(.0, .55, vLily.z)); c *= .93 + .07 * sin(vLily.y * 14.) * (1. - smoothstep(.1, .4, fwidth(vLily.y))); c *= mix(.72, 1.06, smoothstep(.0, .5, vLily.z)); }
  else c = mix(vec3(.760, .370, .030), vec3(.980, .720, .110), vLily.z);
  diffuseColor.rgb = c; }
`;var ls=.02,pc=new Q(14,0,0),ga={c:new Q(31.3,11.5,-3.2),r:3.4,y0:8.5,y1:14.5};function Vu(e){let t=e>>>0;return()=>{t=t+1831565813>>>0;let o=t;return o=Math.imul(o^o>>>15,o|1),o^=o+Math.imul(o^o>>>7,o|61),((o^o>>>14)>>>0)/4294967296}}var ya=(e,t,o)=>{let n=Math.min(1,Math.max(0,(o-e)/(t-e)));return n*n*(3-2*n)};function J3(e,t={},{side:o=Ze,blending:n=l1}={}){return new Lt({uniforms:{uColor:{value:new Qe},uColor2:{value:new Qe},uAlpha:{value:1},uT:{value:0},...t},vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`uniform vec3 uColor, uColor2; uniform float uAlpha, uT; varying vec2 vUv;
      void main(){ vec2 p = vUv; float aa = fwidth(p.x) + fwidth(p.y); vec4 o = vec4(0.); ${e}
        o.a *= uAlpha; if (o.a < 0.02) discard; gl_FragColor = o;
        #include <colorspace_fragment>
      }`,transparent:!0,depthWrite:!1,side:o,blending:n,fog:!1})}function Uu({scene:e,camera:t,groundY:o,still:n=!1,lightTier:r=!1,wind:s=null,seed:a=Math.random()*1e9|0}){let i=Vu(a),d=(U,V)=>U+(V-U)*i(),u=0,h=new Q,l=new Q;function m(U,V,se=.7){t.getWorldDirection(h),h.y=0,h.lengthSq()<1e-6&&h.set(0,0,-1),h.normalize();let ce=Math.atan2(h.x,h.z)+(i()-.5)*se,le=d(U,V);return new Q(t.position.x+Math.sin(ce)*le,0,t.position.z+Math.cos(ce)*le)}let p=Wu({scene:e,phone:r}),f=p.of("butterfly").map(U=>({id:U,ph:i()*10,pos:new Q,vel:new Q,goal:null,rest:0,h:.85,yaw:i()*6.28,perch:null,sat:0,stay:0,open:1,shown:!1})),x=[],v={x0:-14,x1:38,z0:-20,z1:18},k=()=>!1;function b(U,V,se){for(let ce=0;ce<30;ce++){let le=U?new Q(U.x+d(-se,se),0,U.z+d(-se,se)):new Q(d(v.x0,v.x1),0,d(v.z0,v.z1));if(!(U&&Math.hypot(le.x-U.x,le.z-U.z)<V)&&o(le.x,le.z)>.25&&!k(le.x,le.z))return le}return null}let g=!1,y=!1,w=d(15,35);function S(U){let V=f[0],se=U?new Q(U.x,0,U.z):b(m(5,8,.3),0,1.5);return se?(V.pos.set(se.x,o(se.x,se.z)+V.h,se.z),V.goal=b(se,1,3),y=!0,!0):!1}let c=(U,V)=>(U[0]-V[0])**2+(U[1]-V[1])**2+(U[2]-V[2])**2;function E(U,V){let se=x.filter(ce=>ce[3]>1&&!f.some(le=>le!==U&&le.perch&&c(le.perch,ce)<.06));return se.length?(U.perch=V||se[Math.floor(i()*se.length)],U.sat=0,U.stay=d(9,26),!0):!1}function z(U,V,se,ce){let le=U.perch,ve=l.set(le[0]-U.pos.x,0,le[2]-U.pos.z),ye=ve.length(),Ke=le[1]+.012;if(U.sat){U.sat+=V,U.pos.lerp(l.set(le[0],Ke,le[2]),Math.min(1,V*5));let Fe=.16+1.3*ya(-.1,.75,Math.sin(se*.55)+.35*Math.sin(se*1.9));U.open+=(Fe-U.open)*Math.min(1,V*3.2),(U.sat>U.stay||t.position.distanceToSquared(U.pos)<.12)&&(U.perch=null,U.rest=0,U.goal=b(U.pos,2,6)||b()||U.goal,U.vel.set(0,0,.6))}else{let Fe=Math.min(1.1,.25+ye*.9),Mt=Math.atan2(ve.z,ve.x)+Math.min(1,ye)*(.8*Math.sin(se*.9)+.5*Math.sin(se*2.3));U.vel.lerp(l.set(Math.cos(Mt)*Fe,0,Math.sin(Mt)*Fe),Math.min(1,V*4)),ye<.25?(U.pos.x+=(le[0]-U.pos.x)*Math.min(1,V*3.5),U.pos.z+=(le[2]-U.pos.z)*Math.min(1,V*3.5)):U.pos.addScaledVector(U.vel,V);let vt=Ke+Math.min(.7,ye*.6)+.06*Math.sin(se*3.1)*Math.min(1,ye);U.pos.y+=(vt-U.pos.y)*Math.min(1,V*3),U.vel.lengthSq()>1e-4&&ye>.12&&(U.yaw=Math.atan2(-U.vel.x,-U.vel.z)),U.open=.22+1.02*(.5+.5*Math.sin(se*24)),ye<.02&&Math.abs(Ke-U.pos.y)<.02&&(U.sat=.001)}p.pose(U.id,U.pos.x,U.pos.y,U.pos.z,U.yaw,.03*Math.sin(se*1.3),U.sat?.22:.1,U.open,ce)}let M=p.of(go).map(U=>({id:U,from:null,to:null,t0:0,fly:1,hold:1,ph:i()*9,yaw:0}));function T(U){let V=U.to||x[Math.floor(i()*x.length)],se=null;for(let ce=0;ce<14;ce++){let le=x[Math.floor(i()*x.length)],ve=c(le,V);ve>.004&&!M.some(ye=>ye.to===le)&&(!se||ve<c(se,V)&&i()<.85)&&(se=le)}U.from=V,U.to=se||V,U.t0=u,U.fly=.7+Math.sqrt(c(U.from,U.to))/.85,U.hold=d(1.2,5)}function A(){if(!x.length||n&&!C){M.forEach(U=>p.away(U.id));return}for(let U of M){(!U.to||u-U.t0>U.fly+U.hold)&&T(U);let V=Math.min(1,(u-U.t0)/U.fly),se=ya(0,1,V),ce=Math.sin(V*Math.PI),le=u*1.7+U.ph,ve=[0,1,2].map(Fe=>U.to[Fe]-U.from[Fe]),ye=V>=1,Ke=ye?.9*Math.sin(le*.8):0;if(V<.85&&ve[0]*ve[0]+ve[2]*ve[2]>1e-4){let Fe=Math.atan2(-ve[0],-ve[2]);U.yaw+=Math.atan2(Math.sin(Fe-U.yaw),Math.cos(Fe-U.yaw))*.12}p.pose(U.id,U.from[0]+ve[0]*se+.05*ce*Math.sin(le*3.1),U.from[1]+ve[1]*se+.012+ce*(.07+.05*Math.sin(le*2.3)),U.from[2]+ve[2]*se+.05*ce*Math.cos(le*2.7),U.yaw+Ke,.1*ce*Math.sin(le*3.1),ye?.35+.08*Math.sin(le*4):-.12,ye?0:1)}}let C=!1;function B(U){if(g||(g=!0,f.forEach(V=>{let se=b();se&&(V.pos.set(se.x,o(se.x,se.z)+.85,se.z),V.goal=b(se,2,8))})),n&&!y){f.forEach(V=>p.away(V.id));return}if(!n&&u>=w){let V=f[Math.floor(i()*f.length)],se=b(m(4,9,.5),0,1.5);se&&(V.goal=se),w=u+d(30,70)}f.forEach((V,se)=>{if(!V.goal)return;let ce=u+V.ph,le=!n||V===f[0]||V.stay>1e5?1:0;if(V.perch){z(V,U,ce,le);return}let ve=l.set(V.goal.x-V.pos.x,0,V.goal.z-V.pos.z),ye=ve.length();if(ye<.6&&(V.rest+=U,V.rest>d(.5,3))){if(x.length&&i()<.3&&E(V))return;V.goal=i()<.75?b(V.pos,2,7)||V.goal:b()||V.goal,V.rest=0}let Ke=Math.atan2(ve.z,ve.x)+1.1*Math.sin(ce*.9)+.6*Math.sin(ce*2.3+se),Fe=(ye<.6?.35:1.1)*(.75+.35*Math.sin(ce*3.1));if(V.vel.lerp(new Q(Math.cos(Ke)*Fe,0,Math.sin(Ke)*Fe),Math.min(1,U*3)),k(V.pos.x,V.pos.z)){let qt=b();qt&&(V.pos.set(qt.x,o(qt.x,qt.z)+V.h,qt.z),V.goal=b(qt,2,8)||qt)}else k(V.pos.x+V.vel.x*U,V.pos.z+V.vel.z*U)?(V.vel.multiplyScalar(-.6),V.goal=b(V.pos,2,7)||b()||V.goal):V.pos.addScaledVector(V.vel,U);k(V.goal.x,V.goal.z)&&(V.goal=b(V.pos,2,7)||b()||V.goal);let Mt=Math.sin(ce*24)*(Math.sin(ce*.7+se)>-.55?1:.12),vt=o(V.pos.x,V.pos.z);!(vt>.1)&&V.goal&&(V.goal=b(V.pos,0,4)||b()),V.pos.y+=(Math.max(vt,.02)+V.h+.3*Math.sin(ce*.8+se)+.08*Mt-V.pos.y)*Math.min(1,U*4),V.vel.lengthSq()>1e-6&&(V.yaw=Math.atan2(-V.vel.x,-V.vel.z)),V.open=.22+1.02*(.5+.5*Mt),p.pose(V.id,V.pos.x,V.pos.y,V.pos.z,V.yaw,.15*Math.sin(ce*1.7),.12,V.open,le)})}let L=p.of(va).map(U=>({id:U,pos:new Q,yaw:0,from:new Q,to:new Q,t0:0,hold:0})),R=null,H=d(8,18);function _(){t.getWorldDirection(h);let U=mc.filter(({at:[V,se]})=>{let ce=V-t.position.x,le=se-t.position.z,ve=Math.hypot(ce,le);return ve>2&&ve<24&&(ce*h.x+le*h.z)/ve>.3});if(U.length){let{at:[V,se]}=U[Math.floor(i()*U.length)];return new Q(V,ls,se)}for(let V=0;V<24;V++){let se=m(3,16,1.1),ce=o(se.x,se.z);if(ce>-.25&&ce<.18)return se.y=Math.max(ce,ls),se}return null}function D(U){let V=U||_();if(!V)return!1;let se=i()<.6?1:2;return R={t0:u,dur:d(26,48),c:V,n:se},L.forEach((ce,le)=>{ce.from.set(V.x+d(-1,1),V.y+d(.9,1.4),V.z+d(-1,1)),ce.to.copy(ce.from),ce.t0=u,ce.hold=d(.6,2),ce.pos.copy(ce.from),le>=se&&p.away(ce.id)}),!0}function F(){if(!R){!n&&u>=H&&!D()&&(H=u+10);return}let U=u-R.t0;if(U>R.dur){R=null,L.forEach(V=>p.away(V.id)),H=u+d(14,40);return}L.forEach((V,se)=>{if(se>=R.n)return;let ce=(u-V.t0)/.45;if(ce>=1&&u-V.t0>.45+V.hold){V.from.copy(V.pos);let Ke=R.c;V.to.set(Ke.x+d(-2.2,2.2),0,Ke.z+d(-2.2,2.2)),V.to.y=Math.max(o(V.to.x,V.to.z),ls)+d(.85,1.5),U>R.dur-2&&(V.to.y+=6),V.t0=u,V.hold=d(.5,2.2)}let le=ya(0,1,Math.min(1,ce));V.pos.lerpVectors(V.from,V.to,le),V.pos.y+=.02*Math.sin(u*7+se);let ve=V.to.clone().sub(V.from);if(ve.lengthSq()>1e-6){let Ke=Math.atan2(-ve.x,-ve.z);V.yaw+=Math.atan2(Math.sin(Ke-V.yaw),Math.cos(Ke-V.yaw))*.2}let ye=ce>0&&ce<1?Math.sin(ce*Math.PI):0;p.pose(V.id,V.pos.x,V.pos.y,V.pos.z,V.yaw,.12*Math.sin(u*2.1+se)*(1-ye),-.3*ye,1,Math.max(0,Math.min(1,U/.8,(R.dur-U)/.8)))})}let $=Hu({scene:e,camera:t,rand:i}),Z=d(4,7),K=new ao,ne=new We,ee=new Q(10,ls+.4,0),I=(U,V)=>{let se=o(U,V);return se===0||se<-.2},re=[0,1,2,3,4,5,6,7].map(U=>[7*Math.cos(U*Math.PI/4),7*Math.sin(U*Math.PI/4)]),X=[10.75,15.08],J=U=>I(U.x,U.z)&&Math.hypot(U.x-X[0],U.z-X[1])>20&&re.every(([V,se])=>o(U.x+V,U.z+se)<.05),N=U=>[0,1,2,3,4,5,6,7].some(V=>{let se=V*Math.PI/4;return[11,16,21].some(ce=>o(U.x+Math.cos(se)*ce,U.z+Math.sin(se)*ce)>.05)});function Y(){for(let U=0;U<80;U++){let V=new Q(d(-40,62),ls+.4,d(-38,48)),se=V.distanceTo(t.position);if(K.containsPoint(V)&&se>8&&se<ee.distanceTo(t.position)+4&&J(V)&&N(V))return V}for(let U=0;U<24;U++){let V=m(12,40,.8);if(J(V))return V}return null}function O(U){t.updateMatrixWorld(),ne.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),K.setFromProjectionMatrix(ne);let V=U||Y();if(!V)return!1;let se=i()<.35?1:i()<.55?2:3,ce=[V];for(let le=1;le<se;le++)ce.push(i()<.45?ce[le-1]:Y()||ce[le-1]);return $.school(ce)}let j=!1;function q(U){if(j=U,U)for(let V of[...$.fishes,...Object.values($.parts).flat().map(se=>se.mesh)])V&&(V.visible=!1)}function P(U){j||($.update(U),!$.active&&!n&&u>=Z&&(Z=u+(O()?d(12,22):2)))}let W=`
    vec2 q = (p - .5) * 2.;
    float d = abs(q.x) / (.55 * (1. - q.y * q.y) + .001);
    o.a = (1. - smoothstep(1. - aa * 4., 1. + aa * 4., d)) * step(abs(q.y), .98);
    o.rgb = uColor * (.85 + .3 * (1. - abs(q.x))) * (1. - .25 * (1. - smoothstep(.0, .06, abs(q.x))));`,G=Array.from({length:5},()=>{let U=J3(W),V=new Le(new Yn(.13,.21),U);return V.visible=!1,e.add(V),{l:V,m:U,st:null}}),te=d(4,10);function ae(U){let V=G.find(ve=>!ve.st);if(!V)return;let se=d(0,Math.PI*2),ce=ga.r*Math.sqrt(i()),le=U||new Q(ga.c.x+Math.cos(se)*ce,d(ga.y0,ga.y1),ga.c.z+Math.sin(se)*ce);V.st={t0:u,p0:le.clone(),fall:d(.55,.85),sway:d(.25,.5),per:d(1.3,2.2),ph:d(0,6),spin:d(2,5),drift:new Ae(d(.15,.45),d(-.15,.15)),landed:-1},V.m.uniforms.uColor.value.set(i()<.6?"#7d9a3c":i()<.5?"#b7a640":"#a7863a"),V.l.visible=!0,V.l.position.copy(le)}function oe(){!n&&u>=te&&(t.position.distanceTo(ga.c)<70&&ae(),te=u+d(6,16)),G.forEach(U=>{let V=U.st;if(!V)return;let se=u-V.t0;if(V.landed<0){let ce=V.p0.y-V.fall*se,le=V.p0.x+V.drift.x*se+V.sway*Math.sin(se*6.283/V.per+V.ph),ve=V.p0.z+V.drift.y*se+V.sway*.6*Math.cos(se*6.283/V.per+V.ph),ye=o(le,ve)+.03;U.l.position.set(le,Math.max(ce,ye),ve),U.l.rotation.set(se*V.spin,se*V.spin*.7+V.ph,.9*Math.sin(se*6.283/V.per+V.ph)),ce<=ye&&(V.landed=u,U.l.rotation.set(-Math.PI/2+d(-.3,.3),0,d(0,6)))}else{let ce=(u-V.landed)/6;U.m.uniforms.uAlpha.value=1-ya(.5,1,ce),ce>1&&(U.st=null,U.l.visible=!1,U.m.uniforms.uAlpha.value=1)}})}let ie=1.45;function de(){let U=[],V=[],se=[],ce=[],le=[],ve=Pe=>new Qe(Pe),ye=ve("#f3f4f2"),Ke=ve("#a4adb5"),Fe=ve("#e9bd3c"),Mt=ve("#1c1c1c");function vt(Pe,yt,Yt,Bt){return U.push(Pe[0],Pe[1],Pe[2]),V.push(yt.r,yt.g,yt.b),se.push(Yt),ce.push(Bt[0],Bt[1],Bt[2]),U.length/3-1}function eo(Pe,yt,Yt,Bt,Dt,jo,So=12,un=10,$r=0){let Js=U.length/3;for(let Xe=0;Xe<=un;Xe++){let Ao=Xe/un*Math.PI,Ko=Math.cos(Ao),Sn=Math.sin(Ao);for(let jr=0;jr<=So;jr++){let Ka=jr/So*Math.PI*2,Xo=Sn*Math.cos(Ka),G0=Sn*Math.sin(Ka),$h=typeof jo=="function"?jo(Xo,G0,Ko):jo,a1=1-$r*Math.max(0,-Ko);vt([Xo*Bt*a1,yt+G0*Dt*a1,Pe+Ko*Yt],$h,-9,[Xo/Bt,G0/Dt,Ko/Yt].map((jh,Zg,Kh)=>jh/Math.hypot(...Kh)))}}for(let Xe=0;Xe<un;Xe++)for(let Ao=0;Ao<So;Ao++){let Ko=Js+Xe*(So+1)+Ao,Sn=Ko+So+1;le.push(Ko,Sn,Ko+1,Ko+1,Sn,Sn+1)}}eo(0,0,.26,.062,.06,(Pe,yt)=>yt>.35&&Math.abs(Pe)<.85?Ke:ye,12,10,.45),eo(.265,.04,.06,.042,.045,(Pe,yt,Yt)=>Yt>.2&&yt>.25&&Math.abs(Pe)>.55&&Math.abs(Pe)<.85?Mt:ye,8,6),eo(.345,.03,.05,.012,.016,Fe,6,5);{let Pe=U.length/3,yt=[0,1,0];vt([0,.012,-.18],ye,-9,yt),vt([-.065,.006,-.33],ye,-9,yt),vt([.065,.006,-.33],ye,-9,yt),vt([0,.006,-.315],ye,-9,yt),le.push(Pe,Pe+1,Pe+3,Pe,Pe+3,Pe+2)}let qt=ie/2,ln=.36,Qs=Pe=>Pe<ln?.06+.04*Pe/ln:.1-.62*(Pe-ln),ja=Pe=>Pe<ln?-.12+.005*Pe/ln:-.115-.3*(Pe-ln);for(let Pe of[1,-1]){let yt=U.length/3,Yt=14;for(let Bt=0;Bt<=Yt;Bt++){let Dt=.05+(qt-.05)*Bt/Yt,jo=Qs(Dt),So=ja(Dt),un=Math.max(0,(Dt-(qt-.16))/.16),$r=So+(jo-So)*Math.pow(un,1.5)*.92;vt([Pe*Dt,.03,jo],ye,Pe*Dt,[0,1,0]),vt([Pe*Dt,.03,$r],ye,Pe*Dt,[0,1,0])}for(let Bt=0;Bt<Yt;Bt++){let Dt=yt+2*Bt;le.push(Dt,Dt+1,Dt+2,Dt+1,Dt+3,Dt+2)}}for(let Pe=0;Pe<le.length;Pe+=3){let[yt,Yt,Bt]=[le[Pe],le[Pe+1],le[Pe+2]];if(se[yt]===-9)continue;let Dt=U[Yt*3]-U[yt*3],jo=U[Yt*3+2]-U[yt*3+2],So=U[Bt*3]-U[yt*3],un=U[Bt*3+2]-U[yt*3+2];jo*So-Dt*un<0&&(le[Pe+1]=Bt,le[Pe+2]=Yt)}let fn=new Je;return fn.setAttribute("position",new $e(U,3)),fn.setAttribute("color",new $e(V,3)),fn.setAttribute("span",new $e(se,1)),fn.setAttribute("normal",new $e(ce,3)),fn.setIndex(le),fn.boundingSphere=new Mo(new Q,1),fn}let me=`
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
    }`,he=`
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
    }`,xe=de(),ge=5,Me=new Lt({uniforms:{uArm:{value:.1},uHand:{value:-.1},uSun:{value:new Q(.84,.24,.485).normalize()}},vertexShader:me,fragmentShader:he,side:Ze,fog:!1}),Re=new Ho;Re.visible=!1,e.add(Re);let qe=Array.from({length:ge},()=>{let U=Me.clone(),V=new Le(xe,U);return V.frustumCulled=!1,Re.add(V),{g:V,m:U,r:0,w:0,ph:0,y:0,beat:0,bout:-1e9,boutLen:0,flapPh:i()*6.28}}),Oe=null,ro=d(6,12),gt=new Q,Uo=new Q,we=new Q,Ge=new Q,De=new Q,ct=new Q,at=new We,ht=new Q(0,1,0),Ct=new xo,St=new Q(0,0,1);function Ye(){t.getWorldDirection(h),h.y=0,h.lengthSq()<1e-6&&h.set(0,0,-1),h.normalize();let U=pc.clone().sub(t.position).setY(0);U.lengthSq()<1&&U.copy(h),U.normalize();let V=new Q(-U.z,0,U.x),se=pc.clone().addScaledVector(U,d(80,110)).addScaledVector(V,d(-5,15)).setY(0),ce=i()<.35,le=pc.clone().addScaledVector(V,ce?d(2,16):d(24,34)).addScaledVector(U,d(-8,8)).setY(0),ve=2+Math.floor(i()*(ge-2)),ye=se.distanceTo(le),Ke=V.clone().multiplyScalar(.12).addScaledVector(U,-1).normalize(),Fe=d(3.4,4.4),Mt=d(5,9);Oe={t0:u,n:ve,from:se,mid:le,L1:ye,on:Ke,speed:Fe,hold:Mt,h0:d(12,16),h1:d(9,13),dur:Mt+3+(ye+60)/Fe},qe.forEach((vt,eo)=>{vt.g.visible=eo<ve,vt.r=d(5,10),vt.w=(i()<.75?1:-1)*d(6.5,8.5)/vt.r,vt.ph=d(0,6.28),vt.y=d(-2,2),vt.bout=u+d(0,6),vt.boutLen=d(1.6,3.2),vt.off=[d(-6,6),d(-6,6)]}),Re.visible=!0}function Wt(U,V,se){let ce=V-Oe.hold,le=.3*V+(ce<=0?0:ce<6?Oe.speed*ce*ce/12:Oe.speed*(ce-3)),ve=le<Oe.L1?Oe.from.clone().lerp(Oe.mid,le/Oe.L1):Oe.mid.clone().addScaledVector(Oe.on,le-Oe.L1),ye=Math.min(1,le/Oe.L1),Ke=Oe.h0+(Oe.h1-Oe.h0)*ye*ye*(3-2*ye),Fe=U.ph+U.w*V;return se.set(ve.x+U.off[0]+U.r*Math.cos(Fe),Ke+U.y+.8*Math.sin(V*.4+U.ph),ve.z+U.off[1]+U.r*Math.sin(Fe))}function Xt(){if(!Oe)if(!n&&u>=ro)Ye();else return;let U=u-Oe.t0;if(U>Oe.dur){Oe=null,Re.visible=!1,ro=u+d(25,50);return}for(let V=0;V<Oe.n;V++){let se=qe[V];Wt(se,U,se.g.position),Wt(se,U-.1,gt),Wt(se,U+.1,Uo),ct.subVectors(Uo,gt).multiplyScalar(5),we.copy(Uo).add(gt).addScaledVector(se.g.position,-2).multiplyScalar(100),at.lookAt(ct,De,ht),se.g.quaternion.setFromRotationMatrix(at),Ge.setFromMatrixColumn(at,0),se.g.quaternion.multiply(Ct.setFromAxisAngle(St,-Math.atan2(we.dot(Ge),9.8))),se.g.scale.setScalar(Math.min(1.5,Math.max(1,se.g.position.distanceTo(t.position)/90))),u>se.bout+se.boutLen&&(se.bout=u+d(3,9),se.boutLen=d(1.4,3));let ce=ya(se.bout,se.bout+.3,u)*(1-ya(se.bout+se.boutLen-.3,se.bout+se.boutLen,u)),le=(u-se.bout)*2.6*6.283+se.flapPh,ve=Math.sin(le);se.m.uniforms.uArm.value=.13+.03*Math.sin(u*.7+V)+ce*.48*ve,se.m.uniforms.uHand.value=-.22+ce*(.3*Math.sin(le-.7)-.05)}}for(let U of[p.mesh,p.wings])U.userData.soon=!0;function Rt(U){$.setRipples(U)}let ut=null,nt=!1;function vo(){let U=t.position,V=(!n||nt)&&!j&&U.x>6&&U.x<39&&U.y<9&&Math.abs(U.z)<18;if(!ut&&V){let se=Vu(361),ce=[];for(let ve=0;ve<(r?44:92);ve++){let ye=12+17*se(),Ke=15*se()-8,Fe=o(ye,Ke);Fe>.2&&ce.push(ye,Fe+.33,Ke)}if(!ce.length)return;let le=new Je;le.setAttribute("position",new $e(ce,3)),le.computeBoundingSphere(),le.boundingSphere.radius+=2.5,ut=new A1(le,new Lt({uniforms:{seconds:{value:u}},transparent:!0,depthWrite:!1,vertexShader:`uniform float seconds; varying float light;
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
          }`})),ut.name="meadow_seeds",e.add(ut)}ut&&(ut.visible=V,ut.material.uniforms.seconds.value=u)}function $o(U){p.held||(p.clock.value=u%512,B(U),A(),F(),p.show())}function fe(U){n||(u+=U),vo(),$o(U),P(n?0:U),oe(),Xt()}function Ue(U,V){U==="seeds"?(nt=!0,vo()):U==="butterflies"?S(V&&new Q(...V)):U==="bees"?C=!0:U==="settle"?f.forEach((se,ce)=>{let le=x.filter(ve=>ve[3]>1)[ce*9+3];le&&(y=!0,se.goal=new Q(...le),se.pos.set(le[0],le[1]+.012,le[2]),se.yaw=ce*2.1,E(se,le),se.sat=.001,se.stay=1e6,se.pos.y=le[1])}):U==="dragonflies"?D(V&&new Q(...V)):U==="fish"?O(V&&new Q(...V)):U==="leaf"?ae(V&&new Q(...V)):U==="flock"&&Ye()}function Ve(U){u+=U,vo(),$o(U),P(U),oe(),Xt()}return{update:fe,show:Ue,step:Ve,setRipples:Rt,setQuiet:q,setKeepOut(U){k=U},setPerches(U){x=U},insects:p,get t(){return u},leap:$,parts:{flies:f,darters:L,bees:M,fish:$.fish,leaves:G,flock:Re}}}var $u=`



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
`;function zi(e,t){let[o,n]=t.transition,r=Math.max(0,Math.min(1,(e-o)/(n-o)));return e*(1-t.reduction*r*r*(3-2*r))}function ev(e,t,o){let n=o.originalGround,r=Math.max(0,Math.min(n.N-1,(e-n.x0)/n.cw-.5)),s=Math.max(0,Math.min(n.N-1,(t-n.z0)/n.ch-.5)),a=Math.min(n.N-2,Math.floor(r)),i=Math.min(n.N-2,Math.floor(s)),d=r-a,u=s-i,h=n.h[i*n.N+a],l=n.h[i*n.N+a+1],m=n.h[(i+1)*n.N+a],p=n.h[(i+1)*n.N+a+1];return(h+(l-h)*d)*(1-u)+(m+(p-m)*d)*u}function ju(e,t,o){if(e.userData.terrainProfile===o.version){console.info("terrain: baked profile "+o.version);return}e.updateMatrixWorld(!0);for(let[s,a]of Object.entries(o.offsets)){let i=e.getObjectByName(s);if(!i)throw Error("Missing grounded landmark: "+s);let d=new t.Vector3(0,a,0);if(i.parent){let u=i.parent.matrixWorld.clone().invert();d.applyMatrix3(new t.Matrix3().setFromMatrix4(u))}i.position.add(d)}e.updateMatrixWorld(!0);let n=e.getObjectByName("WEB_island");if(!n)throw Error("Missing island");let r=new t.Vector3;n.traverse(s=>{if(!s.isMesh)return;let a=s.material.name==="WEB_island_mat",i=s.matrixWorld.clone().invert(),d=s.geometry.attributes.position;for(let u=0;u<d.count;u++){if(r.fromBufferAttribute(d,u).applyMatrix4(s.matrixWorld),a)r.y=zi(r.y,o);else{let h=ev(r.x,r.z,o);r.y+=zi(h,o)-h}r.applyMatrix4(i),d.setXYZ(u,r.x,r.y,r.z)}d.needsUpdate=!0,a&&s.geometry.computeVertexNormals(),s.geometry.computeBoundingBox(),s.geometry.computeBoundingSphere()}),e.userData.terrainProfile=o.version}function Ku(){let e=document.createElement("canvas");e.width=e.height=1152;let t=e.getContext("2d");t.scale(1.5,1.5);let o=366,n=()=>(o=Math.imul(o,1664525)+1013904223>>>0)/4294967296;function r(i,d,u,h,l,m){t.beginPath(),t.moveTo(i,d),t.lineTo(u,h),t.lineWidth=l,t.strokeStyle=m,t.stroke()}function s(i,d,u,h,l){let m=Math.hypot(u-i,h-d),p=(n()-.5)*l*.79;t.save(),t.translate(i,d),t.rotate(Math.atan2(h-d,u-i));let f=v=>p*4*v*(1-v),x=47+n()*24;for(let v of[-1,1]){let k=v<0?1.21:.85,b=l*(.84+.26*n()),g=S=>b*Math.pow(Math.sin(Math.PI*Math.pow(S,.86)),.74)*(1.14-.28*S);t.beginPath(),t.moveTo(0,0);for(let S=1;S<=20;S++){let c=S/20;t.lineTo(c*m,f(c)+v*g(c)*(S%2?.95+n()*.05:1))}t.quadraticCurveTo(m*.5,p*2,-1,0);let y=t.createLinearGradient(0,0,m,0),w=(S,c,E)=>"rgb("+x*k*S+","+x*k*c+","+x*k*E+")";y.addColorStop(0,w(1.34,1.96,1.05)),y.addColorStop(.56,w(1.9,2.36,1.09)),y.addColorStop(1,w(2.55,2.78,1.23)),t.fillStyle=y,t.fill(),t.save(),t.clip();for(let S=0;S<17;S++){let c=n()*.8,E=v*l*n()*.8;r(c*m,f(c)+E,(c+.25)*m,f(c+.25)+E+v*l*.4,.8+n()*5,S%3?"rgba(43,76,58,.18)":"rgba(231,217,96,.4)")}for(let S=1;S<5;S++){let c=S*.15;t.beginPath(),t.moveTo(c*m,f(c)),t.quadraticCurveTo((c+.073)*m,f(c)+v*g(c)*.65,(c+.26)*m,f(c+.26)+v*g(c+.26)),t.lineWidth=.93,t.strokeStyle=v>0?"#9cb85699":"#e1df8899",t.stroke()}t.restore()}t.beginPath(),t.moveTo(-1,0),t.quadraticCurveTo(m*.5,p*2,m*.88,f(.88)),t.strokeStyle="#c6ca6b",t.lineWidth=1.65,t.stroke(),t.restore()}for(let i=0;i<16;i++){t.save(),t.translate(i%4*192,Math.floor(i/4)*192);let d=(n()-.5)*29,u=i%3===0?2:3,h=l=>96+d*Math.sin((186-l)*.018);for(let l=186;l>83;l-=4)r(h(l),l,h(l-4),l-4,2.9,"#826533");for(let l=0;l<u;l++)for(let m of l%2?[1,-1]:[-1,1]){let p=l/(u-1),f=166-66*p-n()*12,x=(1-.24*p)*(.86+.22*n());s(h(f),f,96+m*84*x,f-(18+26*n()+24*p)*x,(17+7*n())*(1-.16*p))}s(h(88),88,70+n()*52,6+n()*12,17+n()*7),t.restore()}let a=new ai(e);return a.anisotropy=2,a.flipY=!1,a.colorSpace=Lo,a.userData.bled=!0,a}var io=512,tv={oak:{ground:"92,79,70",tones:["52,42,36","72,60,52","92,79,70","116,101,89","134,117,103","106,95,92","120,95,72"],knots:[[104,98,15],[432,268,12],[72,384,10]],cracks:[[330,44,300],[390,118,190],[250,168,250],[110,282,240],[330,414,260]]},timber:{ground:"165,140,101",tones:["138,117,83","153,130,93","165,140,101","173,147,107","157,136,99","180,153,112","146,127,92"],knots:[],cracks:[],worn:46,bare:["212,168,121","198,156,112","224,184,138","118,96,68"]}},ov=[[150,150,330,7,15,.3],[560,90,250,2,4.5,.42],[1700,40,170,.6,1.5,.55]],Xu=e=>e-io*Math.round(e/io);function nv(e,t){let{ground:o,tones:n,knots:r,cracks:s,worn:a=0,bare:i}=tv[t],d=756,u=()=>(d=Math.imul(d,1664525)+1013904223>>>0)/4294967296,h=(p,f)=>p+(f-p)*u(),l=(p,f)=>{let x=f;for(let[v,k,b]of r){let g=Xu(p-v)/(b*3.4),y=Xu(f-k);x+=Math.sign(y||1)*b*1.05*Math.exp(-g*g)*Math.exp(-Math.abs(y)/(b*1.7))}return x},m=(p,f,x)=>{for(let v of[-io,0,io])for(let k of[-io,0,io])if(!(p.every(([b,g])=>b+v<-20||g+k<-20)||p.every(([b])=>b+v>io+20)||p.every(([,b])=>b+k>io+20))){e.beginPath(),p.forEach(([b,g],y)=>e.lineTo(b+v,g+k-f(y)/2));for(let b=p.length-1;b>=0;b--)e.lineTo(p[b][0]+v,p[b][1]+k+f(b)/2*x);e.fill()}};e.fillStyle=`rgb(${o})`,e.fillRect(0,0,io,io);for(let[p,f,x,v,k,b]of ov)for(let g=0;g<p;g++){let y=u()*io,w=u()*io,S=h(f,x),c=h(v,k),E=(u()-.5)*5,z=9;e.fillStyle=`rgba(${n[Math.floor(u()*n.length)]},${(b*h(.55,1)).toFixed(2)})`,m(Array.from({length:z+1},(M,T)=>{let A=y+(T/z-.5)*S;return[A,l(A,w+E*(T/z-.5))]}),M=>c*Math.sin(Math.PI*(.06+.88*M/z))**.6,1)}for(let p=0;p<a;p++){let f=u()*io,x=u()*io,v=h(40,120),k=h(3,14);for(let b=0;b<26;b++){let g=u()+u()-1,y=u()+u()-1,w=h(10,62)*(1-.5*Math.abs(y)),S=h(.5,1.7),c=f+g*v,E=x+y*k;e.fillStyle=`rgba(${i[Math.floor(u()*i.length)]},${h(.35,.8).toFixed(2)})`,m(Array.from({length:6},(z,M)=>[c+(M/5-.5)*w,E+(u()-.5)*.7]),z=>S*Math.sin(Math.PI*(.08+.84*z/5)),1)}}for(let[p,f,x]of r)for(let v=5;v>0;v--)e.fillStyle=v>1?"rgba(52,41,35,.26)":"rgba(38,30,26,.6)",e.beginPath(),e.ellipse(p+v*.4,f,x*v*.22,x*v*.135,.06,0,7),e.fill();e.fillStyle="rgba(34,27,24,.86)";for(let[p,f,x]of s){let v=0,k=26,b=Array.from({length:k+1},(y,w)=>{let S=p+(w/k-.5)*x;return u()<.34&&(v+=(u()-.5)*3.4),[S,l(S,f+v+(w/k-.5)*9)]}),g=b.map((y,w)=>Math.max(.35,Math.sin(Math.PI*w/k)*h(.8,2.5)));m(b,y=>g[y],1)}}var hc={};function Yu(e){if(hc[e])return hc[e];let t=document.createElement("canvas");t.width=t.height=io,nv(t.getContext("2d"),e);let o=hc[e]=new ai(t);return o.name="painted "+e,o.wrapS=o.wrapT=p1,o.colorSpace=Lo,o}var vc={full:-.095,phone:-.14},Zu=`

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
`;var{sin:Et,cos:pn,PI:ds,min:ms,max:_i,abs:rv,exp:Ri,hypot:av}=Math,zr=ds*2,xc=(e,t,o)=>e+(t-e)*o,Ti=(e,t,o)=>{let n=ms(1,_i(0,(o-e)/(t-e)));return n*n*(3-2*n)},gc=e=>e-zr*Math.round(e/zr),Qu=0,Ju=1,ki=2,fs=8,us=9,yc=10,Bo=Qo.log.len/2,sv=[[-1.02,.07,.4],[.1,.026,.26],[.92,.04,.34],[-2.12,.05,.36]],wa={x:-.21,long:.22,wide:.56},Co={x:-.43,a:.98,r:.044,out:.036},iv=(e,t)=>Ri(-(((e-wa.x)/wa.long)**4)-(t/wa.wide)**4);function mn(e,t){t=gc(t);let o=_i(0,e),n=ms(Bo-e,Bo+e),r=_i(0,-pn(t)),s=iv(e,t),a=Qo.log.r+.01*o+.055*o*o+.026*r*r-.01*Ti(-.35,-.72,e);for(let[d,u,h]of sv)a+=u*Ti(.2,.76,e)**1.35*Ri(-((gc(t-d)/h)**2));a+=.011*pn(t-.8)*(1-2.1*(e/Bo)**2),a+=(1-s)*(.0048*Et(3*t+1.3+e*2.1)+.0036*Et(5*t-e*3.4)+.0042*Et(11*t+1.8*Et(e*5.1+t)+e*2.3)*(.55+.45*Et(e*6.3+t*3)))-.0065*s;let i=av((e-Co.x)*.9,gc(t-Co.a)*Qo.log.r)/.1;return a+=.03*Ri(-i*i),a-.009*Ti(.022,0,n)}var cv=[[-.345,-1.02,.15,.46,.026],[-.455,-1.6,.12,.36,.021],[-.25,-1.62,.095,.34,.019],[-.69,1.05,.034,.52,.017],[-.685,-1.4,.036,.55,.018],[-.515,1.62,.105,.3,.021],[-.35,1.8,.08,.22,.015],[.638,-.42,.078,.5,.024],[.628,-1.35,.082,.4,.021]];function ed(e,t,o){let n=o?38:8,r=o?64:16;e.id=0,e.net(n,r,(s,a)=>{let i=2*a-1,d=Bo*(o?Math.sign(i)*(1-(1-rv(i))**1.25):i),u=ds-s*zr;e.put(t(d,u,mn(d,u)),d,u,Qu)});for(let s of[-1,1])e.id=s<0?0:1,e.net(o?3:1,o?64:16,(a,i)=>{let d=a*zr*s-ds,u=mn(s*Bo,d)*i;e.put(t(s*(Bo+.003*(1-i*i)),d,u),i,d,Ju)});{let s=o?16:6,a=mn(Co.x,Co.a)-.04,i=new Q(...t(Co.x,Co.a,a)),d=new Q(...t(Co.x-.03,Co.a-.1,a+.1)).sub(i).normalize(),u=.04+Co.out;e.id=2,e.turned(i.toArray(),d.toArray(),[[0,.062],[.03,.056],[.046,.05],[.06,.047],[u-.005,Co.r],[u,Co.r-.004]],Qu,s,m=>1+.05*Et(3*m+1)+.03*Et(5*m)),e.id=3;let[h,l]=lv(d);e.net(o?2:1,s,(m,p)=>{let f=m*zr,x=(Co.r-.004)*p*(1+.05*Et(3*f+1)+.03*Et(5*f)),v=i.clone().addScaledVector(d,u+.002*(1-p)).addScaledVector(h,pn(f)*x).addScaledVector(l,Et(f)*x);e.put(v.toArray(),p,f,Ju+.5)})}o&&cv.forEach(([s,a,i,d,u],h)=>{e.id=h;let l=5,m=20,p=v=>1+.13*Et(3*v+h*2.1)+.09*Et(5*v+h)+.05*Et(8*v+h*1.7),f=(v,k)=>{let b=k*p(v),g=_i(-Bo+.004,ms(Bo-.004,s+i*b*pn(v))),y=a+d*b*Et(v),w=u*(1-k**2.4)*(.8+.12*Et(g*61+h)+.12*Et(y*15+g*23))-.004*k**4;return[g,y,w]};e.net(l,m,(v,k)=>{let[b,g,y]=f(-v*zr,k);e.put(t(b,g,mn(b,g)+y),1-k,to(h*7.7+v*m),ki)});let x=Math.round(20+200*i);for(let v=0;v<x;v++){let k=(v+.6*to(v+h*31))/x*zr,b=.72+.26*to(v*3.1+h),[g,y,w]=f(k,b),S=mn(g,y)+w,c=.013+.014*to(v*5.3+h*3),E=.0034+.0022*to(v*9.1),z=new Q(...t(g,y,S-.002)),M=new Q(...t(g,y,S+.01)).sub(z).normalize(),T=new Q(...t(g+.012*pn(k),y+.05*Et(k),S)).sub(z).normalize(),A=M.clone().cross(T).normalize(),C=z.clone().addScaledVector(T,c*.78).addScaledVector(M,c*.55);C.y-=c*.3;let B=e.count;e.put(z.clone().addScaledVector(A,E).toArray(),.3,to(v),ki+.5),e.put(z.clone().addScaledVector(A,-E).toArray(),.3,to(v),ki+.5),e.put(C.toArray(),.95,to(v),ki+.5),e.index.push(B,B+1,B+2)}})}var lv=e=>{let t=new Q(0,0,1).addScaledVector(e,-e.z).normalize();return[t,new Q().crossVectors(e,t)]};function td(e,t,o){for(let r=0;r<7;r++){let s=-.55+2.7*(r/6)+.2*(to(r)-.5),a=.13+.08*to(r*3+1),i=.15+.07*to(r*5+2),d=[pn(s),Et(s)],u=10,h=m=>{let p=t[0]+d[0]*a*m,f=t[1]+d[1]*a*m;return new Q(p,o(t[0],t[1])-.01+i*(1.62*m-1.02*m*m),f)};e.id=r;let l=new Q(-d[1],0,d[0]);for(let m of[-1,1])for(let p=1;p<=u;p++){let f=.1+.88*p/u,x=h(f),v=h(ms(1,f+.085)).sub(x),k=.056*Et(ds*ms(1,.18+.82*f))**.7+.004,b=e.count,g=x.clone().addScaledVector(l,m*k).addScaledVector(v,.9);g.y-=k*.3;let y=.5+.5*to(p+r*11);e.put(x.toArray(),f,y*.55,us),e.put(x.clone().add(v).toArray(),f,y*.7,us),e.put(g.toArray(),f,y,us),m<0?e.index.push(b,b+1,b+2):e.index.push(b+1,b,b+2)}}}function od(e,t,o){t.forEach(([n,r,s,a,i,d],u)=>{for(let h=0;h<d;h++){let l=S=>to(u*17.3+h*5.9+S),m=n+.05*(l(1)-.5),p=r+.05*(l(2)-.5),f=Math.atan2(a,s)+2.3*(l(3)-.5),x=i*1.3*(.5+.62*l(4)),v=x*(.22+.55*l(5)),k=.0044+.0034*l(6),b=f+1.57+.8*(l(7)-.5),g=o(m,p)-.008,y=e.count,w=(S,c,E,z)=>e.put([m+pn(f)*v*S+pn(b)*k*E*z,g+x*c,p+Et(f)*v*S+Et(b)*k*E*z],c,l(8),yc);e.id=u+h;for(let[S,c,E]of[[0,0,1],[.19,.5,1.05],[.62,.84,.72]])for(let z of[-1,1])w(S,c,E,z);w(1,1-.12*l(9),0,1),e.index.push(y,y+1,y+2,y+1,y+3,y+2,y+2,y+3,y+4,y+3,y+5,y+4,y+4,y+5,y+6)}})}function nd(e,t,o){let n=new Q(-Et(t.rod.az),0,pn(t.rod.az)),r=o?8:4;t.rests.forEach((s,a)=>{let i=new Q(s.f,s.g+s.h,s.r),d=a?[-.055,.035]:[-.02,.03],u=s.h+.1,h=a?1:1.25,l=o?a?9:5:2,m=Array.from({length:l+1},(f,x)=>{let v=x/l,k=1-v,b=Et(ds*v)*u*.03;return[i.x+d[0]*k+b*Et(v*6+a*2),i.y-.01-u*k,i.z+d[1]*k+b*pn(v*5+a)]}),p=f=>1+(o?.16*Ri(-(((f-.46)/.05)**2))+.22*Ti(.86,1,f):0);e.id=10+a,e.cord(m,f=>xc(.0148,.0112,f)*p(f),fs,r);for(let[f,x,v]of[[-1,a?.105:.058,1],[1,a?.072:.074,1.12]]){let k=[[0,-.024],[.011,-.014],[.0205,.004],[.026,.4*x],[.03+.012*x*8,x]].map(([y,w])=>{let S=i.clone().addScaledVector(n,f*y*v*h);return S.y+=w,S.toArray()});e.id=12+a*2+(f>0?1:0),e.cord(o?k:[k[0],k[2],k[4]],y=>xc(.0104,.0064,y),fs,r);let b=new Q(...k[4]),g=b.clone().sub(new Q(...k[3])).normalize();o&&e.turned(b.toArray(),g.toArray(),[[-5e-4,.0066],[.0012,.005],[.0016,1e-4]],fs+.5,r)}if(a&&o){let x=new Q(...m[5]);e.id=17,e.cord([x.toArray(),[x.x-.012,x.y+.013,x.z-.016],[x.x-.02,x.y+.03,x.z-.025]],v=>xc(.0075,.005,v),fs,6),e.turned([x.x-.02,x.y+.03,x.z-.025],[-.3,.85,-.4],[[-5e-4,.0052],[.001,.004],[.0013,1e-4]],fs+.5,6)}})}var rd=`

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
`;var{sin:ar,cos:wc,tan:fv,max:Mc,min:bc,abs:Sc,hypot:uv,atan2:dv}=Math,mv=(e,t,o)=>{let n=bc(1,Mc(0,(o-e)/(t-e)));return n*n*(3-2*n)},oo={from:-.103,wide:.62,down:.255,turn:1.42,half:2.07},ad=(e,t)=>{let o=0;for(let n of[-.034,0,.034])for(let r of[-.15,0,.15])o=Mc(o,mn(e+n,t+r)-.1*Sc(n)-.012*Sc(r));return o};function Ec(e,t,o){let n=(o-.5)*2*oo.half+.03*wc(t*9),r=Sc(n),s=Math.sign(n),a=oo.from+oo.wide*t+.012*ar(o*5.2+t*3)*(1-.4*t),i=bc(t,1-t)<.004||bc(o,1-o)<.004?-.0055:0,d=t*6.2832,u=s>0?1.1:3.4,h=mv(.75,1.95,r),l=(.0022+.0165*h)*(.62*ar(d*3.35+u+.7*ar(d*1.3+u))+.38*ar(d*6.2+u*2+1.1*o)),m=.0046*ar(d*1.6+n*2.1)*ar(d*.9-n*1.7+1),p=.0105+.0125*h+l+m+i,f,x;if(r<=oo.turn){let v=ad(a,n)+p;f=v*ar(n),x=v*wc(n)}else{let v=ad(a,s*oo.turn),k=(r-oo.turn)*oo.down;f=s*v*ar(oo.turn)+s*p*(1+.5*h)+s*.05*k*k,x=v*wc(oo.turn)-k;let b=dv(f,x),g=mn(a,b)+.005+Mc(0,p*.5),y=uv(f,x);y<g&&(f*=g/y,x>0&&(x*=g/y))}return pe(f,x+e.axisY+a*fv(e.pitch),a)}var pv=pe(.8,.55,.24).normalize(),sd=e=>{let t=e.dot(pv)*.5+.5;return .56+.78*t*t*(3-2*t)},{sin:co,cos:ko,PI:id}=Math,zc=24,hv=5.5/zc;function vv({net:e,log:t}){let o=pe(ko(e.up),co(e.up),0),n=pe(0,co(t.pitch),ko(t.pitch));n.addScaledVector(o,-n.dot(o)).normalize();let r=pe(e.butt.f,e.butt.y,e.butt.r),s=i=>r.clone().addScaledVector(o,i),a=e.hoop*.5;return{axis:o,across:n,normal:o.clone().cross(n),on:s,r:a,center:s(e.handle+a)}}var xv=.33;function ps({axis:e,across:t,center:o,r:n},r,s){s=Math.max(0,s);let a=pe(e.x,0,e.z).normalize(),i=Math.min(1,s*1.25),d=e.clone().lerp(a,i*i*(3-2*i)),u=n*(1-.1*s)*Math.sqrt(1-.972*s**3.2),h=o.clone().addScaledVector(d,u*ko(r)).addScaledVector(t,u*co(r));return h.y-=xv*s**.92+.01*co(3*r+1)*s,h}function cd(e,t){let o=vv(t),{axis:n,across:r,normal:s,on:a,r:i,center:d}=o,{handle:u}=t.net,h=[.31,.56,.83],l=x=>.0065*co(id*x)*co(3.1*x+.6),m=x=>{let v=co(x*127.1)*43758.5453;return v-Math.floor(v)};e.grid(10,21,(x,v)=>{let k=ot*x,b=Math.round(x*10)%10,g=h.reduce((E,z,M)=>E+.0032*Math.exp(-(((v-z)/.03)**2))*(.45+.55*ko(k-M*2.2)),0),y=.0162-.0038*v+g,w=a((u+.02)*v).addScaledVector(r,y*ko(k)+l(v)).addScaledVector(s,y*co(k)),S=.5*m(b*7.3)+.3*m(b*3.1+Math.floor(v*5+b*.37))+.2*m(b+Math.floor(v*13)*1.7),c=h.reduce((E,z,M)=>E+Math.exp(-(((v-z)/.022)**2))*Math.max(0,ko(k-M*2.2))**3,0);e.point(w,11039807,(.74+.46*S)*(1-.52*Math.min(1,c))*(.86+.16*Math.min(1,Math.abs(v-.42)*3))*sd(r.clone().multiplyScalar(ko(k)).addScaledVector(s,co(k))))}),e.tube(a(-.004),a(.225),.0205,.019,6241831,12),e.tube(a(-.01),a(.004),.017,.0215,12159566,12);for(let x=0;x<5;x++)e.tube(a(.226+x*.0052),a(.2312+x*.0052),.0198,.0198,x%2?13214052:14333564,10,!1);for(let x of[-1,1])e.tube(a(u-.125).addScaledVector(r,x*.012),a(u+.012).addScaledVector(r,x*.026),.0085,.0115,11040069,8);for(let x=0;x<9;x++)e.tube(a(u-.108+x*.006),a(u-.1022+x*.006),.0225,.0228,x%2?13214052:14663044,10,!1);e.grid(48,8,(x,v)=>{let k=ot*v,b=-ot*x,g=i+.0125*ko(b),y=d.clone().addScaledVector(n,g*ko(k)).addScaledVector(r,g*co(k)).addScaledVector(s,.0125*co(b)),w=.5+.5*co(b*2+.7),S=m(Math.round(x*8)*5.1+Math.floor(v*9+x*3));e.point(y,11369029,(.76+.22*w+.2*S)*sd(n.clone().multiplyScalar(ko(b)*ko(k)).addScaledVector(r,ko(b)*co(k)).addScaledVector(s,co(b))))});let p=12;for(let x of[-1,1])for(let v=0;v<zc;v++)e.grid(p,1,(k,b,g,y)=>{let w=ot*(v/zc+x*hv*b),S=ps(o,w,b),c=ps(o,w+x*.04,Math.min(1,b+.02)).sub(ps(o,w,b-.02)).normalize(),E=pe(S.x-d.x,.15,S.z-d.z).normalize(),z=c.clone().cross(E).normalize();S.addScaledVector(z,(k-.5)*.0044).addScaledVector(E,x*.001),y===0&&S.lerp(d.clone().addScaledVector(n,i*ko(w)).addScaledVector(r,i*co(w)),.8),e.point(S,x>0?13216626:11242071,1-.34*b)},v%2?!1:[1,5]);let f=ps(o,0,1).add(ps(o,id,1)).multiplyScalar(.5);e.blob(f.x,f.y+.004,f.z,.046,.008,.046,11769184,0,8)}var{sin:yo,cos:en}=Math,hs=-.23,ld=11102266,kr=13933150,gv=6109732,Ln=14265176,yv=7027234;function fd(e,t,o,n){let r=t.yaw+.27,s=t.f+.012,a=t.r-.095,i=o(s,a),d=(f,x,v)=>{let k=f*en(r)-v*yo(r),b=f*yo(r)+v*en(r);return pe(s+k,i+x+k*Math.tan(t.tiltF)+b*Math.tan(t.tiltR),a+b)},u=(f,x)=>{let v=e.mark().vertex;x();for(let k=v;k<e.mark().vertex;k++)n[k]=[-1,f]},h=0;function l(f,x,v,k,b,g,y,{tilt:w=0,coat:S=null,far:c=!0}={}){let E=[],z=[k,b,g],M=z.indexOf(Math.max(k,b,g));S===null&&h++;for(let T of[-.5,.5])for(let A of[-.5,.5])for(let C of[-.5,.5])E.push(d(f+T*k*en(w)-A*b*yo(w),x+A*b*en(w)+T*k*yo(w),v+C*g));for(let[T,A,C,B,L]of[[0,1,2,3,.86],[6,7,4,5,1],[0,2,4,6,.9],[1,5,3,7,1.03],[2,3,6,7,1.12],[4,5,0,1,.66]])e.face(...[T,A,C,B].map(R=>{let H=e.point(E[R],y,L),_=[R&4?.5:-.5,R&2?.5:-.5,R&1?.5:-.5].map((D,F)=>D*z[F]);return n[H]=S===null?[_[M]-20-h*.37%5,_[0]+_[1]+_[2]-_[M]+h*.119]:[-1,S],H}),c)}let m=(f,x)=>[.176-yo(hs)*f+en(hs)*x,.216+en(hs)*f+yo(hs)*x],p=(f,x,v,k,b,g,y,w)=>l(...m(f,x),v,b,k,g,y,{tilt:hs,...w});l(0,.012,0,.3,.02,.508,gv),l(0,.15,0,.284,.01,.49,8015665);for(let f of[-1,1]){for(let x=0;x<2;x++)l(.151*f,.054+x*.1075,0,.02,.1055,.506,[10247989,ld][x]);l(0,.1075,.256*f,.29,.213,.02,10641976),l(.151*f,.2195,0,.027,.011,.536,kr),l(0,.2195,.2565*f,.276,.011,.024,kr);for(let x of[-1,1])for(let v=0;v<6;v++){let k=.0205+v*.0352;v%2?l(.1555*x,k,.2565*f,.0125,.0335,.0205,8145963,{far:!1}):l(.151*x,k,.261*f,.0208,.0335,.0125,8868911,{far:!1})}for(let x of[-1,1])u(2,()=>{l(.147*x,.0195,.2675*f,.034,.037,.003,Ln,{coat:2,far:!1}),l(.1625*x,.0195,.252*f,.003,.037,.034,Ln,{coat:2,far:!1})});l(.1625,.196,.165*f,.003,.036,.052,Ln,{coat:2,far:!1}),u(2,()=>e.tube(d(.1665,.2205,.165*f-.028),d(.1665,.2205,.165*f+.028),.0062,.0062,Ln,8))}p(.15,0,0,.262,.014,.492,ld);for(let f of[-1,1]){p(.15,0,.2555*f,.3,.03,.025,kr);for(let x of[.014,.286])p(x,.0165,.2505*f,.034,.003,.039,Ln,{coat:2,far:!1})}p(.0115,0,0,.023,.03,.488,kr),p(.2885,0,0,.023,.03,.488,kr),u(3,()=>e.grid(12,6,(f,x)=>{let v=-f*ot,k=(x-.5)*.172,b=.0105+.03*yo(Math.PI*x)**.55,g=.0062+.003*yo(Math.PI*x)**2,[y,w]=m(.158+1.5*g*en(v),b+g*yo(v));e.point(d(y,w,k),yv,.92+.22*yo(v))}));for(let f of[-1,1])p(.158,.01,.086*f,.03,.006,.024,Ln,{coat:2,far:!1});l(-.163,.186,0,.004,.046,.04,Ln,{coat:2}),u(2,()=>{e.tube(d(-.166,.176,0),d(-.173,.176,0),.0072,.006,Ln,8)}),p(.3,-.006,0,.026,.004,.034,Ln,{coat:2,far:!1}),l(-.012,.186,.018,.276,.062,.01,kr),l(-.02,.18,.136,.01,.05,.226,kr);for(let[f,x,v,k]of[[-.058,-.158,6261384,12946e3],[.058,-.09,11030586,12946e3]]){let b=e.mark().vertex;e.grid(9,14,(g,y,w,S)=>{let[c,E]=[[1e-4,.156],[.054,.156],[.055,.164],[.046,.172],[.044,.214],[.046,.236],[.055,.244],[.054,.253],[.011,.254],[1e-4,.25]][S],z=-g*ot;e.point(d(f+c*en(z),E,x+c*yo(z)),S===3||S===4||S===5?v:S===9?3810327:k,.94+.1*en(z))}),e.tube(d(f+.046,.18,x),d(f+.066,.16,x+.012),.0012,.0012,15326392,4,!1)}[[-.085,12863791],[-.05,14721087],[.062,12863791]].forEach(([f,x],v)=>{let k=v===2?.03:.034,b=v===2?1.12:.92,g=[[.0012,0,9398850],[.004,.002,9398850],[.0045,.05,9398850],[.013,.062,16181448],[.0215,.08,16181448],[.0238,.098,16181448],[.0238,.101,x],[.0205,.12,x],[.011,.134,x],[.0036,.138,5913128],[.003,.172,5913128],[1e-4,.173,5913128]],y=e.mark().vertex;e.grid(g.length-1,10,(w,S,c,E)=>{let[z,M,T]=g[E],A=-w*ot;e.point(d(f+b*z*en(A),.158+.0238*b+b*z*yo(A),k+b*M+.012),T,.96+.06*yo(A))});for(let w=y;w<e.mark().vertex;w++)n[w]=[-1,3]}),p(.17,-.009,.02,.105,.0035,.26,13217400,{coat:0,far:!1}),[[-.08,.185,11550764,15852221],[-.032,.15,4147765,14197322],[.02,.192,14260794,8079918],[.07,.152,4160902,15852221],[.118,.188,7155776,14271386]].forEach(([f,x,v,k],b)=>{let g=(y,w,S)=>{let[c,E]=m(x+y,-.0112-w);return d(c,E,f+S)};e.tube(g(-.017,.004,0),g(.016,.006,.002),.0032,.006,v,5,!1);for(let y=0;y<5;y++){let w=-.9+y*.45,S=e.point(g(.01,.004,0),k,.82);e.point(g(.012-.036*en(w),.013+.005*(y%2),.038*yo(w)),k,1.12),e.point(g(.002,.006,.012*(y<2?-1:1)),k,.95),e.face(S,S+1,S+2,void 0,!1)}})}var wv=`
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
`,mt={f:-1.21,r:-.865,halfF:.568,halfR:.824},bv={hat:[-1.435,-.37,.215],mug:[-.94,-.3,.075],kettle:[-1.405,-.89,.135],book:[-1.065,-.625,.105]},Sv=[[-1.72,-.63,-1.22,-.6,.019,.034],[-1.2,-.12,-.72,-.52,.018,.036],[-1.66,-1.3,-1.46,-1.66,.02,.038],[-1.62,-.1,-1.17,-.33,.013,.032],[-.8,-.62,-.68,-1.02,.014,.03],[-1.7,-.8,-1.6,-1.22,.012,.034]],kc=.235,Tr=.0135;function dd(e,t,o,n){let r=Ja({lod:!0}),{sin:s,cos:a,hypot:i,min:d,max:u,exp:h,PI:l}=Math,m=[],p=(q,P,W,G)=>{let te=r.grid(q,P,W,G);return m.push([te,q,P]),te},f=(q,P)=>t(e.x+q,e.z+P),{hat:x,mug:v,kettle:k,book:b}=bv,g=(q,P,W)=>{let G=d(1,u(0,(W-q)/(P-q)));return G*G*(3-2*G)},y=[o.kit.f+.012,o.kit.r-.095],w=o.kit.yaw+.27,S=(q,P)=>{let W=0;for(let[ie,de,me]of[x,v,k,b])W=u(W,1-g(me,me+.1,i(q-ie,P-de)));let G=q-y[0],te=P-y[1],ae=G*a(w)+te*s(w),oe=te*a(w)-G*s(w);return u(W,1-g(0,.09,i(u(0,Math.abs(ae)-.165),u(0,Math.abs(oe)-.27))))},c=(q,P)=>{let W=1-S(q,P),G=d(mt.halfF-Math.abs(q-mt.f),mt.halfR-Math.abs(P-mt.r)),te=.0205+.0022*s(11*q+7*P)+.0016*s(17*P-9*q);for(let[ae,oe,ie,de,me,he]of Sv){let xe=ie-ae,ge=de-oe,Me=i(xe,ge),Re=((q-ae)*xe+(P-oe)*ge)/(Me*Me),qe=((q-ae)*ge-(P-oe)*xe)/Me+.018*s(Re*5+ae*9);Re>-.15&&Re<1.15&&(te+=W*me*h(-qe*qe/(he*he*(qe>0?.6:1.5)))*s(l*d(1,u(0,(Re+.15)/1.3)))**.8)}return f(q,P)+te-.0095*(1-g(0,.055,G))};function E(q,P){let W=mt.f+mt.halfF*(2*P-1)+.03*(2*q-1)+.014*s(q*13+P*4),G=mt.r+mt.halfR*(2*q-1)-.03*(2*P-1)+.012*s(17*P+q*3),te=0,ae=(kc-2*mt.halfF*(1-P)-2*mt.halfR*(1-q))/Math.SQRT2;if(ae>0){let oe=d(l,ae/Tr),ie=Tr*s(oe)-u(0,ae-l*Tr),de=ae-ie;te=Tr*(1-a(oe))+.006*g(l*Tr,.11,ae),W-=de/Math.SQRT2,G-=de/Math.SQRT2}return pe(W,c(W,G)+te,G)}let z=[],M=(q,P)=>{let W=r.mark().vertex;P();for(let G=W;G<r.mark().vertex;G++)z[G]=[-1,q]};r.grid(28,40,(q,P)=>{z[r.point(E(q,P),16048049,.97+.03*s(9*q+P*7))]=[q,P]});for(let q of[0,1])for(let P=0;P<49;P++){let W=(P+.5)/49,G=.026+.007*s(P*17);r.grid(2,1,(te,ae)=>{let oe=E(W+(te-.5)*.0085*(1-.45*ae)+.004*s(P*5)*ae,q+(2*q-1)*G*ae);oe.y-=.007*ae,r.point(oe,P%3?14796439:12878945,1-.23*ae)})}let T=[0,.012],A=[0,.007];for(let q=1;q<30;q++)T.push(.012+.976*q/30);T.push(.988,1);for(let q=1;q<28;q++)A.push(.007+.986*q/28);A.push(.993,1),r.grid(A.length-1,T.length-1,(q,P,W,G)=>{let te=Ec(o.log,T[W],A[G]);z[r.point(te,16777215,1)]=[T[W]-3,A[G]]});for(let q of[0,1])for(let P=0;P<31;P++){let W=Ec(o.log,.012+.976*(P+.5)/31,q),G=q?1:-1;r.grid(1,2,(te,ae)=>{let oe=W.clone(),ie=te*ot;oe.x+=G*(.003+.006*ae*s(P*7))+.0062*(1-.25*ae)*a(ie),oe.y+=.004-ae*(.05+.008*s(P*5)),oe.z+=.0072*(1-.25*ae)*s(ie)+.008*s(P*3)*ae,r.point(oe,P%4?15521448:6263440,1.04-.2*ae)})}let[C,B]=x,L=c(C,B),R=(f(C+.18,B)-f(C-.18,B))/.36,H=(f(C,B+.18)-f(C,B-.18))/.36;function _(q,P,W){let G=P*a(q),te=P*1.065*s(q);return pe(C+G,L+W+G*R+te*H,B+te)}p(16,40,(q,P,W,G)=>{let te=ot*q,ae=.233*P*(1+.029*s(3*te)+.016*a(5*te)),oe=.01+P*P*(.022+.019*s(2*te+.6)+.017*s(te*3));r.point(_(te,ae,oe),G===16?13080658:15779444,(G%2?.92:1)*(.88+.06*s(11*te)+.13*P)*(1-.24*g(.8,.52,P)*g(.44,.52,P))),z[r.mark().vertex-1]=[.233*P-9,1.2*q]});let D=[[.119,.01],[.12,.028],[.116,.062],[.116,.062],[.113,.09],[.106,.119],[.096,.138],[.073,.148],[.048,.145],[.022,.133],[0,.129]],F=0;p(D.length-1,36,(q,P,W,G)=>{let[te,ae]=D[G],oe=-ot*q;!W&&G&&(F+=i(te-D[G-1][0],ae-D[G-1][1]));let ie=r.point(_(oe,te*(1+.027*s(3*oe)),ae+.003*a(2*oe)),G===1||G===2?9913399:15251816,.89+.085*s(oe*19)+.08*a(oe*5)+.1*P);G>2&&(z[ie]=[F-8.7,1.2*q])});for(let q of[-1,1])r.grid(7,2,(P,W)=>{let G=2.53+q*W*.42;r.point(_(G,.117+.021*(P-.5)+.062*W,.061-.017*W+.009*s(5*W)),11227201,.9+.17*s(W*4))});let[$,Z]=v,K=c($,Z)-.002,ne=[[1e-4,.001],[.046,0],[.0525,.005],[.0565,.03],[.06,.106],[.0625,.11],[.0625,.114],[.0605,.1165],[.0575,.1155],[.056,.11],[.0545,.093],[.052,.091],[1e-4,.091]];M(1,()=>{p(ne.length-1,28,(q,P,W,G)=>{let[te,ae]=ne[G],oe=-ot*q;r.point(pe($+te*a(oe),K+ae,Z+te*s(oe)),G>=11?9061660:G>=5&&G<=8?3431268:16773072,G<9?.96+.08*a(oe)+.04*s(oe):G<11?.7:.78+.16*a(oe))}),p(12,8,(q,P)=>{let W=P*3.5-.18,G=-q*ot,te=.034+.0075*a(G);r.point(pe($+.0075*1.45*s(G),K+.058+te*a(W),Z+.054+te*s(W)),16771013,.94+.08*a(G))})}),Ev(r,b,c,z),cd(r,o),fd(r,o.kit,c,z),M(1,()=>zv(r,p,k[0],c(k[0],k[1])-.002,k[1]));let ee=r.finish("Tea on the fishing bank"),I=ee.geometry.attributes.normal,re=new Q,X=new Q;for(let[q,P,W]of m)for(let G=0;G<=P;G++){let te=q+G*(W+1),ae=te+W;re.fromBufferAttribute(I,te).add(X.fromBufferAttribute(I,ae)).normalize(),I.setXYZ(te,re.x,re.y,re.z),I.setXYZ(ae,re.x,re.y,re.z)}ee.position.set(e.x,0,e.z),ee.castShadow=!0;let J=new Float32Array(ee.geometry.attributes.position.count*2).fill(-1);z.forEach((q,P)=>J.set(q,2*P)),ee.geometry.setAttribute("blanket",new Ee(J,2));let N=ee.material;n(N);let Y=N.onBeforeCompile,O=N.customProgramCacheKey.bind(N),j=(q,P,W)=>`near_=max(near_,1.-smoothstep(0.,${W.toFixed(3)},length(vBankAt-vec2(${q[0].toFixed(3)},${q[1].toFixed(3)}))-${P.toFixed(3)}));`;return N.onBeforeCompile=(q,P)=>{Y.call(N,q,P),q.vertexShader=`attribute vec2 blanket; varying vec2 vBlanket, vBankAt; varying vec3 vBankN, vBankEye;
`+q.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vBlanket=blanket; vBankAt=position.xz; vBankN=normal; vBankEye=cameraPosition-(modelMatrix*vec4(position,1.)).xyz;`),q.fragmentShader=`varying vec2 vBlanket, vBankAt; varying vec3 vBankN, vBankEye;
`+wv+Mv+q.fragmentShader.replace("#include <color_fragment>",`
      #include <color_fragment>
      vec2 thread=vBlanket*vec2(8.,5.5);
      float blur=max(.016,length(fwidth(thread))*.37);
      if(vBlanket.x>=0.){
        vec2 k=abs(fract(thread)-.5), in_=min(vBlanket,1.-vBlanket)*vec2(${(2*mt.halfR).toFixed(3)},${(2*mt.halfF).toFixed(3)});
        vec2 band=1.-smoothstep(.155-blur,.155+blur,k);
        vec2 pin=1.-smoothstep(.014,.014+blur,abs(k-.253));
        vec3 dye=vec3(.85,.324,.248);
        vec3 weave=mix(vec3(1.),dye,.87*band.x)*mix(vec3(1.),dye,.87*band.y);
        weave*=1.-.43*max(pin.x,pin.y);
        diffuseColor.rgb*=mix(weave,vec3(.85,.60,.54),smoothstep(.09,.42,blur));

        vec2 from_=vec2(1.-vBlanket.y,1.-vBlanket.x)*vec2(${(2*mt.halfF).toFixed(3)},${(2*mt.halfR).toFixed(3)}); float crease=${kc.toFixed(3)}-from_.x-from_.y;
        float lining=smoothstep(${(Tr*1.6*Math.SQRT2).toFixed(4)},${(Tr*2.1*Math.SQRT2).toFixed(4)},crease);
        diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.80,.52,.33)*(.94+.10*slub(vBlanket*vec2(30.,21.))),lining*.86);
        diffuseColor.rgb*=1.-.50*step(crease,0.)*(1.-smoothstep(0.,.045,max(0.,max(from_.x,from_.y)-${(kc-.012).toFixed(3)})));
        diffuseColor.rgb*=yarn(vBlanket*vec2(1.14,1.65),260.,.16);

        float hem=min(in_.x,in_.y), px=max(length(fwidth(vBlanket*vec2(1.65,1.14))),.0004);
        diffuseColor.rgb*=1.-.22*(1.-smoothstep(.0,.0012+px,abs(hem-.021)))*(1.-smoothstep(.002,.008,px)); diffuseColor.rgb*=mix(1.07,1.,smoothstep(.018,.021+px,hem));

        float near_=0.; ${j(x,.205,.085)} ${j(v,.05,.05)} ${j(k,.1,.085)}
        { vec2 q=vBankAt-vec2(${y.map(W=>W.toFixed(3)).join(",")}); q=vec2((${a(w).toFixed(4)})*q.x+(${s(w).toFixed(4)})*q.y,(${a(w).toFixed(4)})*q.y-(${s(w).toFixed(4)})*q.x); near_=max(near_,1.-smoothstep(0.,.085,length(max(abs(q)-vec2(.158,.262),0.)))); }
        { vec2 q=vBankAt-vec2(${b[0].toFixed(3)},${b[1].toFixed(3)}); q=vec2((${a(ba).toFixed(4)})*q.x+(${s(ba).toFixed(4)})*q.y,(${a(ba).toFixed(4)})*q.y-(${s(ba).toFixed(4)})*q.x); near_=max(near_,.8*(1.-smoothstep(0.,.030,length(max(abs(q)-vec2(.075,.100),0.))))); }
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
      }`)},N.customProgramCacheKey=()=>O()+"-blanket",ee}var ud=(2*oo.half-2*oo.turn)*oo.down+2*oo.turn*.262,Mv=`

vec3 boxWood(vec3 base,vec2 m,float px){
  float broad=slub(vec2(m.x*5.,m.y*46.)), dab=slub(vec2(m.x*13.+7.,m.y*105.)), hair=slub(vec2(m.x*24.+3.,m.y*420.))*(1.-smoothstep(.0008,.0030,px));
  vec3 c=base*(1.+.52*broad+.30*dab+.26*hair); return mix(c,c*vec3(1.20,1.06,.80),smoothstep(0.,.38,broad)*.8); }

vec3 throwWool(vec2 at,vec3 n,vec3 eye){
  vec2 m=at*vec2(${oo.wide.toFixed(2)},${ud.toFixed(3)}), px=max(fwidth(m),vec2(.0003)); float end=min(m.y,${ud.toFixed(3)}-m.y)+.0022*slub(vec2(m.x*60.,3.)), side_=min(m.x,${oo.wide.toFixed(2)}-m.x);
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
`,ba=.62;function Ev(e,[t,o],n,r){let{sin:s,cos:a}=Math,i=a(ba),d=s(ba),u=(m,p,f)=>{let x=t+m*i-f*d,v=o+m*d+f*i;return pe(x,n(t,o)+p,v)},h=(m,p)=>{let f=Math.abs(m);return[.08*m*(1-.03*f),p+.034*(1-f**1.7)-.004*f]},l=e.mark().vertex;e.grid(1,12,(m,p)=>{let[f,x]=h(2*m-1,.01);e.point(u(f,x,(p-.5)*.205),Math.abs(m-.5)<.07?5200950:6714431,.98+.1*(1-Math.abs(2*m-1)))});for(let m of[-1,1])e.grid(1,12,(p,f)=>{let[x,v]=h(m*(2*p-1),.01-.0032*f);e.point(u(x,v,m*.1025),5003312,.85)}),e.grid(1,12,(p,f)=>{let[x,v]=h(.94*m*(2*p-1),.0068-.0062*f);e.point(u(x,Math.max(8e-4,v-.012*f*(1-(2*p-1)**2)),m*.0985),15917757,1-.22*f)}),e.grid(1,1,(p,f)=>{let x=m*(.36+.3*p),[v,k]=h(x,.0106);e.point(u(v,k,m*(f-.5)*.12),14267754,1)});for(let m=l;m<e.mark().vertex;m++)r[m]=[-1,0];e.grid(5,1,(m,p)=>e.point(u(.01+(m-.5)*.007+.02*p*p,.014*(1-p)+.002,.1+.055*p),11026479,1.05-.2*p))}function zv(e,t,o,n,r){let{sin:s,cos:a}=Math,i=15785138,d=3693920,u=7619623,h=[[1e-4,.002,d],[.09,0,d],[.112,.006,d],[.117,.011,d],[.1235,.018,i],[.133,.04,i],[.139,.074,i],[.139,.107,i],[.1345,.142,i],[.124,.172,i],[.108,.191,i],[.099,.1965,i],[.1025,.2,d],[.1035,.205,d],[.1005,.21,d],[.09,.217,i],[.062,.229,i],[.03,.2345,i],[0,.235,i]];t(h.length-1,32,(l,m,p,f)=>{let[x,v,k]=h[f],b=-l*ot;e.point(pe(o+x*a(b),n+v,r+x*s(b)),k,.97+.06*a(b)+.03*s(2*b))}),e.tube(pe(o,n+.228,r),pe(o,n+.256,r),.015,.019,u),e.blob(o,n+.261,r,.035,.015,.035,u),t(12,12,(l,m)=>{let p=l*ot,f=.052-.032*m+.006*m**12;e.point(pe(o-.091-.144*m+.69*f*s(p),n+.073+.13*m-.021*s(ot*m)+.73*f*s(p),r+f*a(p)),m>.95?d:i,.98+.04*s(p))}),e.tube(pe(o-.235,n+.203,r),pe(o-.237,n+.205,r),.019,.019,3944484),t(28,8,(l,m)=>{let p=Math.PI*m,f=-ot*l,x=m>.33&&m<.67,v=x?.0155:.0055;e.point(pe(o+a(f)*v,n+.15+(.209+v*s(f))*s(p),r+(.132+v*s(f))*a(p)),x?u:d,.95+.12*s(f))});for(let l of[-1,1])e.tube(pe(o,n+.15,r+l*.131),pe(o,n+.15,r+l*.143),.0115,.0095,d,8,!1)}var{sin:Ft,cos:no,PI:Do,min:Li,max:Ac,abs:Tc}=Math,hn=Do*2,sr=(e,t,o)=>new Q(e,t,o),Hi=(e,t,o)=>e+(t-e)*o,Ai=3,_c=4,kv=5,md=6,Rc=7,Lc={r:.24,rim:.375,lid:.05,stakes:28,rows:29},ir=e=>{let t=e/Lc.rim;return Hi(.176,.214,t)+.064*Ft(Do*Li(1,t**.8))**.9-.006};function Tv(e){let t=[],o=(d,u)=>{let h=0;for(let l=1.2;l<2.2;l+=.1)h=Ac(h,mn(d,u*l)*Ft(l));return u*h};for(let[d,u,h,l]of[[-.66,1,.11,8],[-.36,1,.085,6],[-.17,1,.065,5],[.3,1,.05,5],[.57,1,.075,6],[.7,1,.12,8],[-.66,-1,.16,9],[-.5,-1,.11,6],[-.27,-1,.15,9],[-.12,-1,.1,5],[.53,-1,.13,7],[.66,-1,.17,9]])t.push([o(d,u),d,u,.5*(to(d*9)-.5),h,l]);for(let[d,u]of[[-.15,.13],[.02,.09],[.15,.12]])t.push([d,Bo+.03,.2,1,u,6]);let{f:n,r,halfF:s,halfR:a}=mt,i=.022;for(let[d,u,h]of[[-.93,0,.13],[-.6,0,.1],[-.12,0,.14],[.33,0,.1],[.72,0,.13],[-.8,1,.12],[-.15,1,.1],[.45,1,.13],[-.7,2,.1],[-.05,2,.12],[.55,2,.09]])t.push(u===0?[n-s-i,r+d*a,1,.2,h,7]:u===1?[n+d*s,r-a-i,.2,1,h,7]:[n+d*s,r+a+i,.1,-1,h,6]);for(let[d,u]of[[.4,.13],[1,.09],[-.6,.12],[-1.5,.14],[-2.4,.11]])t.push([e.creel.f+.205*no(d),e.creel.r+.205*Ft(d),no(d),Ft(d),u,7]);return t}function _v(e,t=()=>e.creel.y){let o=Zr(),n=e.log.pitch,r=sr(0,Ft(n),no(n)),s=sr(0,no(n),-Ft(n)),a=sr(0,e.log.axisY,0),i=(S,c,E)=>{let z=a.clone().addScaledVector(r,S).addScaledVector(s,E*no(c));return z.x+=E*Ft(c),[z.x,z.y,z.z]},d=e.creel,u=sr(no(d.yaw),Math.tan(d.tiltF),Ft(d.yaw)).normalize(),h=sr(-Ft(d.yaw),Math.tan(d.tiltR),no(d.yaw)).normalize(),l=h.clone().cross(u).normalize(),m=u.clone().cross(l).normalize(),p=m.clone().cross(l),f=(S,c,E)=>{let z=sr(d.f,d.y,d.r).addScaledVector(m,c*no(S)).addScaledVector(l,E).addScaledVector(p,c*Ft(S));return[z.x,z.y,z.z]},x=Math.atan2(-p.x*.85-p.z*-.3,-m.x*.85-m.z*-.3),v=S=>{ed(o,i,S),S&&(td(o,[.265,-.61],t),od(o,Tv(e),t)),nd(o,e,S);let{rim:c,stakes:E,rows:z}=Lc;o.id=0,o.net(S?6:3,S?28:12,(T,A)=>{let C=Hi(.004,c,A);o.put(f(-T*hn,ir(C)-.0085,C),T,A,S?kv:Ai+.5)});let M=T=>c+.01+Lc.lid*(1-(T/.222)**2);if(!S)o.net(3,12,(T,A)=>{let C=.226*(1-A);o.put(f(-T*hn,C,M(C)),T,A,Ai+.5)});else{let T=(c-.016)/z,A=2,C=2,B=(H,_,D,F,$,Z)=>{o.id=H,o.net(A,F,(K,ne)=>{let ee=K*hn,I=no(Do*(E*K+H)),re=(ne-.5)*Do,[X,J,N,Y]=D,O=Z*I;o.put(f(-ee,X(J)+(N?O+.0052*no(re):$*Ft(re)*.5),J+(N?Ft(re)*$*.56:0)+(N?0:O+.005*no(re))),K*X(J)*hn,ne,Ai+.49*(.5+.5*I))})};for(let H=0;H<z;H++)B(H,0,[ir,.01+T*(H+.5),1,0],E*C,T,.0042);for(let H=0;H<E;H++){let _=-H/E*hn;o.id=H,o.cord(Array.from({length:6},(D,F)=>{let $=.004+(c-.004)*F/5;return f(_,ir($),$)}),.004,_c,4)}for(let[H,_,D,F]of[[ir(c)-.001,c+.001,.0068,15],[.224,c+.014,.0056,14]])for(let $=0;$<3;$++)o.id=40+$,o.cord(Array.from({length:57},(Z,K)=>{let ne=K/56*hn,ee=ne*F+$*hn/3;return f(-ne,H+D*.72*no(ee),_+D*.72*Ft(ee))}),D*.78,_c,3);for(let H=0;H<12;H++){let _=.216-H*.0172;o.id=60+H,o.net(2,E*C,(D,F)=>{let $=D*hn,Z=no(Do*(E*D+H)),K=(F-.5)*Do,ne=Ac(.002,_+Ft(K)*.0098);o.put(f($,ne,M(_)+.0034*Z*Li(1,_/.06)+.0046*no(K)+(_-ne)*.3),D*_*hn,F,Ai+.49*(.5+.5*Z))})}for(let H=0;H<2;H++)o.id=80+H,o.cord(Array.from({length:33},(_,D)=>{let F=D/32,$=.01+.056*Ft(Do*F)**.62,Z=(F-.5)*.17,K=F*26+H*Do,ne=x+Do/2,ee=.0052*no(K),I=M(Tc(Z))-.008+$+.0052*Ft(K);return f(ne+Math.atan2(ee,Z),Math.hypot(Z,ee),I)}),.0052,_c,5);let L=(H,_,D,F)=>{o.id=F;let $=H.length-1,Z=0,K=H.map(ne=>sr(...ne));o.net($,5,(ne,ee,I,re)=>{let X=K[Li($,re+1)].clone().sub(K[Ac(0,re-1)]).normalize(),J=sr(d.f,d.y+.2,d.r),N=K[re].clone().sub(J);N.addScaledVector(X,-N.dot(X)).normalize();let Y=X.clone().cross(N);!I&&re&&(Z+=K[re].distanceTo(K[re-1]));let[O,j]=[[-1,-.0014],[-1,.0012],[-.55,.0022],[.55,.0022],[1,.0012],[1,-.0014]][I],q=K[re].clone().addScaledVector(Y,O*_).addScaledVector(N,j);o.put([q.x,q.y,q.z],Z,O,D)})},R=[];for(let H=0;H<=26;H++){let _=Hi(-.222,.222,H/26);R.push(f(_<0?x+Do:x,Tc(_),M(Tc(_))+.0105))}for(let H of[-.017,0,.02,.045,.073,.099,.121]){let _=c-H;R.push(f(x,ir(Li(_,c))+(H<.005?.015:.0118)+(H>.11?.003:0),_))}L(R,.0135,md,0);{let H=c-.063,_=ir(H)+.015,D=.0205/_,F=[[-D,-.0125],[D,-.0125],[D,.0125],[-D,.0125],[-D,-.0125]];o.id=0,o.cord(F.map(([$,Z])=>f(x+$,_,H+Z)),.0021,Rc,6),o.cord([[-D*.1,.0125],[0,0],[D*.05,-.014]].map(([$,Z])=>f(x+$,_+.0022,H+Z)),.0014,Rc,5)}L(Array.from({length:41},(H,_)=>{let D=_/40,F=x+Hi(-1.62,1.5,D),$=c-.017-.225*Ft(Do*D)**.75-.018*D;return f(F,ir($)+.011+.006*Ft(Do*D),$)}),.0125,md,1);for(let[H,_]of[[x-1.62,c-.017],[x+1.5,c-.035]])o.id=1,o.cord(Array.from({length:17},(D,F)=>{let $=F/16*hn;return f(H+no($)*.0165/.22,ir(_)+.0125,_+Ft($)*.0165)}),.0023,Rc,6)}};v(!0);let k=o.index.length;v(!1);let b=o.mesh("","",null,"","").geometry,g=b.attributes.made,y=b.attributes.normal;for(let S=0;S<g.count;S++)g.getZ(S)>=us&&y.setXYZ(S,.46,.8,.39);let w=b.index.array;return{geometry:b,near:new Ee(w.slice(0,k),1),far:new Ee(w.slice(k),1)}}var Rv=` if (made.z > ${yc-.5}) { float up_ = made.x * made.x, at_ = position.x * 2.1 + position.z * 1.3; transformed.xz += up_ * (vec2(.016, .010) * sin(uTuftTime * 1.3 - at_) + vec2(.006, -.005) * sin(uTuftTime * 4.1 + at_ * 5. + made.y * 6.28)); }
`;function pd(e,t,o,n,r={value:0}){let{geometry:s,near:a,far:i}=_v(t,n),d=new kt({side:Ze,fog:!0});s.setIndex(a),d.name="log-and-creel",o(d);let u=d.onBeforeCompile,h=d.customProgramCacheKey.bind(d);d.onBeforeCompile=(m,p)=>{u.call(d,m,p),m.uniforms.uTuftTime=r,m.vertexShader=`uniform float uTuftTime; attribute vec3 made; attribute float own; varying vec4 vCamp; varying vec3 vCampAt, vCampN;
`+m.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
`+Rv+" vCamp = vec4(made, own); vCampAt = position; vCampN = normal;"),m.fragmentShader=`varying vec4 vCamp; varying vec3 vCampAt, vCampN;
`+Av+m.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
 diffuseColor.rgb = campWood(vCampAt, normalize(vCampN + vec3(0., .0001, 0.)), vCamp);`)},d.customProgramCacheKey=()=>h()+"|log-and-creel";let l=new Le(s,d);return l.name="The log and the creel",l.position.set(e.x,0,e.z),l.castShadow=!0,l.receiveShadow=!1,l.userData.lod={near:a,far:i,on:"near"},l}var Av=`
float cwHash(vec2 p) { vec3 q = fract(p.xyx * .1031); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y) * q.z); }
float cwNoise(vec2 p) { vec2 i = floor(p), u = fract(p); u = u * u * (3. - 2. * u); return mix(mix(cwHash(i), cwHash(i + vec2(1., 0.)), u.x), mix(cwHash(i + vec2(0., 1.)), cwHash(i + 1.), u.x), u.y); }
${rd}vec3 campWood(vec3 p, vec3 n, vec4 m) {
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
`;var Lv=e=>.8*Math.min(1,5/Math.max(e,.1)),et={x:42.45,z:-12.6},vn={x0:et.x-4.5,x1:et.x+9.5,z0:et.z-12,z1:et.z+12},Ci=Qo.log.len/2,Zt={f:.42,r:.32,w:.28},Sa={f:2.6,r:.15,w:.45},vs=e=>`vec2(${e.f.toFixed(3)}, ${e.r.toFixed(3)})`,Hv=`
float stationSeg(vec2 q, vec2 a, vec2 b) { vec2 ab = b - a; return length(q - a - ab * clamp(dot(q - a, ab) / dot(ab, ab), 0.0, 1.0)); }
vec4 stationDist(vec2 p) {
  vec2 q = p - vec2(${et.x.toFixed(3)}, ${et.z.toFixed(3)});



  if (dot(q,q) > 100.0) return vec4(1.0);
  float dLog = stationSeg(q, vec2(0.0, ${(-Ci).toFixed(3)}), vec2(0.0, ${Ci.toFixed(3)})) - ${(Qo.log.r+.04).toFixed(3)};
  float dCreel = length(q - ${vs(En.creel)}), dKit = length(q - ${vs(En.kit)});
  float dPath = stationSeg(q, vec2(${Zt.f}, 0.0), vec2(${Sa.f}, ${Sa.r})) - ${Sa.w};
  vec2 rug = abs(q - ${vs(mt)}) - vec2(${mt.halfF}, ${mt.halfR});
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
`,_r=(e,t,o,n,r,s)=>{let a=r-o,i=s-n,d=Math.max(0,Math.min(1,((e-o)*a+(t-n)*i)/(a*a+i*i)));return Math.hypot(e-o-a*d,t-n-i*d)};function Bi(e,t){let o=e-et.x,n=t-et.z,r=_r(o,n,0,-Ci,0,Ci)-Qo.log.r-.04,s=Math.hypot(o-En.creel.f,n-En.creel.r),a=Math.hypot(o-En.kit.f,n-En.kit.r),i=Math.max(Math.abs(o-mt.f)-mt.halfF,Math.abs(n-mt.r)-mt.halfR),d=_r(o,n,Zt.f,-Zt.r,Zt.f,Zt.r)-Zt.w;return{things:Math.min(r,s-Qo.creel.w/2-.02,i),feet:d,edge:Math.min(r-.75,_r(o,n,Zt.f,0,Sa.f,Sa.r)-Sa.w,s-.6,a-.8,i-.28,_r(o,n,-2.55,.32,-.08,.58)-.24)}}function Cv(e,t){let o=_r(e,t,Zt.f,-Zt.r,Zt.f,Zt.r)-Zt.w,n=_r(e,t,-.21,.55,2.3,-.09)-.18,r=_r(e,t,-2.8,.25,-.23,.63)-.12;return .65*(1-Math.max(0,Math.min(1,(Math.min(o,n,r)+.08)/.5)))}var Bv="if (r1 > keep) transformed.xyz = vec3(0.0, -1.0e4, 0.0);",hd="float seed=fract(sin(dot(rootXZ,vec2(12.9898,78.233)))*43758.5453);",vd="// STATION_ROOT_SCALE";function xd({scene:e,light:t,water:o=.02,time:n={value:0}}){let r=(w,S,c)=>new Q(et.x+w,S,et.z+c),s=[],i=Math.ceil((vn.x1-vn.x0)/.5),d=Math.ceil((vn.z1-vn.z0)/.5),u=Array.from({length:i*d},()=>[]),h=(w,S)=>[Math.floor((w-vn.x0)/.5),Math.floor((S-vn.z0)/.5)];function l(w){let S=w.geometry.attributes.position,c=w.geometry.index;if(!S)return;w.updateWorldMatrix(!0,!1);let E=[new Q,new Q,new Q],z=c?c.count:S.count;for(let M=0;M<z;M+=3){for(let F=0;F<3;F++)E[F].fromBufferAttribute(S,c?c.getX(M+F):M+F).applyMatrix4(w.matrixWorld);let T=Math.min(E[0].x,E[1].x,E[2].x),A=Math.max(E[0].x,E[1].x,E[2].x),C=Math.min(E[0].z,E[1].z,E[2].z),B=Math.max(E[0].z,E[1].z,E[2].z);if(A<vn.x0||T>vn.x1||B<vn.z0||C>vn.z1)continue;let L=s.length;s.push(E.map(F=>[F.x,F.y,F.z]));let[R,H]=h(T,C),[_,D]=h(A,B);for(let F=Math.max(0,R);F<=Math.min(i-1,_);F++)for(let $=Math.max(0,H);$<=Math.min(d-1,D);$++)u[$*i+F].push(L)}}function m(w,S,c=!1){let[E,z]=h(w,S);if(E<0||z<0||E>=i||z>=d)return c?o:null;let M=-1/0,T=1/0,A=o;for(let C of u[z*i+E]){let[B,L,R]=s[C],H=(L[2]-R[2])*(B[0]-R[0])+(R[0]-L[0])*(B[2]-R[2]);if(Math.abs(H)>1e-12){let _=((L[2]-R[2])*(w-R[0])+(R[0]-L[0])*(S-R[2]))/H,D=((R[2]-B[2])*(w-R[0])+(B[0]-R[0])*(S-R[2]))/H,F=1-_-D;_>=-1e-6&&D>=-1e-6&&F>=-1e-6&&(M=Math.max(M,_*B[1]+D*L[1]+F*R[1]))}if(c)for(let _ of s[C]){let D=(_[0]-w)**2+(_[2]-S)**2;D<T&&(T=D,A=_[1])}}return M>-1/0?M:c?A:null}let p=(w,S)=>m(w,S,!0),f=(w,S=16777215)=>{let c=new kt({map:w,color:S,side:Ze,fog:!0});return t(c),c},x=(w,S)=>{let c=[],E=[],z=[],M=[],T=new Q,A=new Kr;for(let R of S)R.updateMatrixWorld(!0),R.traverse(H=>{if(!H.isMesh)return;let{position:_,normal:D,color:F}=H.geometry.attributes,$=c.length/3,Z=H.material.color;A.getNormalMatrix(H.matrixWorld);for(let K=0;K<_.count;K++)c.push(...T.fromBufferAttribute(_,K).applyMatrix4(H.matrixWorld)),E.push(...T.fromBufferAttribute(D,K).applyMatrix3(A).normalize()),z.push(Z.r*(F?F.getX(K):1),Z.g*(F?F.getY(K):1),Z.b*(F?F.getZ(K):1));for(let K of H.geometry.index.array)M.push($+K);H.geometry.dispose()});let C=new Je;C.setIndex(M),C.setAttribute("position",new $e(c,3)),C.setAttribute("normal",new $e(E,3)),C.setAttribute("color",new $e(z,3));let B=f(null);B.vertexColors=!0;let L=new Le(C,B);return L.name=w,L},v=new Ho;v.name="fishing_station";async function k(){if(!s.length)return console.warn("station: no turf sampled round the seat"),null;let w=lf((H,_)=>p(et.x+H,et.z+_),o);v.add(y.seat=pd(et,w,t,(H,_)=>p(et.x+H,et.z+_),n));let S=df(y.finish);S.draw((H,_)=>{let D=w.rod.at(H);return _.set(et.x+D.f,D.y,et.z+D.r)});let c=[[.1,.03],...ff.map(H=>[H,uf(H)+.004])].map(([H,_])=>{let D=w.rod.at(H);return r(D.f,D.y-_,D.r)}),E=new R1(new Je().setFromPoints([...c,...w.line.pts.map(H=>r(H.f,H.y,H.r))]),new _1({color:15920868,transparent:!0,opacity:.8,fog:!0})),z=r(w.line.pts[0].f,w.line.pts[0].y,w.line.pts[0].r),M=new Q;E.onBeforeRender=(H,_,D)=>{E.material.opacity=Lv(M.setFromMatrixPosition(D.matrixWorld).distanceTo(z))};let T=new Le(cf(12),new kt({color:16777215})),A=w.line.pts[1];T.scale.setScalar(K0),T.position.copy(r(A.f,A.y-sf*K0,A.r));let C=S.group.children[0];S.group.remove(C);let B=x("rod_fittings",[S.group,T]);for(let H of[C,B])H.castShadow=!0;C.frustumCulled=!0,v.add(C,B,E),y.resting=[C,B,E];let L=[],R=[];for(let H of s){let _=H.map(D=>Cv(D[0]-et.x,D[2]-et.z));if(!(Math.max(..._)<.01&&!H.some(D=>Math.abs(D[0]-et.x)<2.2&&Math.abs(D[2]-et.z)<2.1)))for(let D=0;D<3;D++)L.push(H[D][0],H[D][1]+.012,H[D][2]),R.push(_[D])}if(L.length){let H=new Je;H.setAttribute("position",new $e(L,3)),H.setAttribute("aWorn",new $e(R,1)),H.computeVertexNormals();let _=new kt({color:13162854,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2,fog:!0});t(_);let D=_.onBeforeCompile,F=_.customProgramCacheKey.bind(_);_.onBeforeCompile=(Z,K)=>{D.call(_,Z,K),Z.vertexShader=`attribute float aWorn; varying float vWorn, vWornUp; varying vec2 vWornXZ;
`+Z.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vWorn = aWorn; vWornXZ = position.xz; vWornUp = position.y;`),Z.fragmentShader=`varying float vWorn, vWornUp; varying vec2 vWornXZ;
float wornN(vec2 p){ vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f); float a = fract(sin(dot(i, vec2(127.1, 311.7))) * 43758.5), b = fract(sin(dot(i + vec2(1.0, 0.0), vec2(127.1, 311.7))) * 43758.5), c = fract(sin(dot(i + vec2(0.0, 1.0), vec2(127.1, 311.7))) * 43758.5), d = fract(sin(dot(i + 1.0, vec2(127.1, 311.7))) * 43758.5); return mix(mix(a, b, f.x), mix(c, d, f.x), f.y); }
`+Z.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
            float wn = 0.6 * wornN(vWornXZ * 7.0) + 0.4 * wornN(vWornXZ * 19.0);
            vec2 q = vWornXZ - vec2(${et.x},${et.z});
            float fringe = 1.-smoothstep(1.14,2.04,length(q*vec2(.84,1.08))+.36*(wn-.5));
            float tread = smoothstep(0.,.52,vWorn-.55*(wn-.5));
            diffuseColor.a *= max(.39*fringe,.49*tread);
            diffuseColor.rgb *= mix(vec3(.65,1.,1.16),vec3(1.1,1.04,.84),tread);
            diffuseColor.rgb *= 0.9 + 0.2 * wn;

            float timber = length(vec2(q.x,max(0.,abs(q.y)-.59)));
            vec2 matEdge = max(abs(q-${vs(mt)}) - vec2(${mt.halfF},${mt.halfR}),0.);
            float contact = max(1.-smoothstep(.08,.37,timber),1.-smoothstep(.16,.36,length(q-${vs(En.creel)})));
            contact = max(contact,.62*(1.-smoothstep(0.,.096,length(matEdge))));
            diffuseColor.rgb = mix(diffuseColor.rgb,vec3(.121,.211,.052),contact);
            diffuseColor.a = max(diffuseColor.a,.65*contact) * smoothstep(.09,.19,vWornUp);      // (not on the sand, nor out under the water: a green haze had lain there, V785)`)},_.customProgramCacheKey=()=>F()+"|worn";let $=new Le(H,_);$.renderOrder=1,v.add($)}return y.picnic=dd(et,p,w,t),v.add(y.picnic),e.add(v),y.picnic.updateWorldMatrix(!0,!1),y.layout=w,console.info(`station: seat ${w.seat.y.toFixed(2)} m (${(w.seat.y-p(et.x,et.z)).toFixed(2)} over the turf), log pitched ${(w.log.pitch*57.3).toFixed(1)} deg, net at ${(w.net.up*57.3).toFixed(0)} deg, rod ${(w.rod.pitch*57.3).toFixed(0)} deg, ${s.length} turf triangles`),w}function b(w,S=()=>null){let c=0,E=(M,T)=>{if(!M||M.userData.station)return;M.userData.station=!0;let A=M.onBeforeCompile,C=M.customProgramCacheKey.bind(M);M.onBeforeCompile=(B,L)=>{A.call(M,B,L);for(let[R,H]of T){if(!B.vertexShader.includes(R)){console.warn("station: meadow anchor missing in",M.name||M.type,R);continue}B.vertexShader=B.vertexShader.replace(R,R+H)}B.vertexShader=Hv+B.vertexShader,T[0][0]===vd&&B.fragmentShader?.includes("vEntryRest")&&(B.fragmentShader=B.fragmentShader.replace("#include <opaque_fragment>",`
            vec2 bankOffset = vEntryRest - vec2(${et.x}, ${et.z});
            float bankLight = 1.-smoothstep(1.6,5.6,dot(bankOffset,bankOffset));
            outgoingLight += vec3(.117,.166,.027)*bankLight*(1.-smoothstep(.06,.42,outgoingLight.g));
            #include <opaque_fragment>`))},M.customProgramCacheKey=()=>C()+"|station",M.needsUpdate=!0,c++},z=" if (stationTakesFlower(rootXZ, fract(seed * 3.7)) > 0.5) transformed.xyz = vec3(0.0, -1.0e4, 0.0);";return w.traverse(M=>{if(!M.isMesh)return;let T=M.material?.name||"";if(/blade/i.test(T))for(let A of[M.material,S(M.material)])E(A,[[vd,`
#ifdef HAS_PHASE
 transformed *= stationTread(_root3.xz, fract(_phase * 13.7));
#else
 transformed *= stationTread(_root3.xz, 0.5);
#endif
`],[Bv," if (stationTakes(_root, fract(r1 * 7.31)) > 0.5) transformed.xyz = vec3(0.0, -1.0e4, 0.0);"]]);/petal/i.test(T)&&(E(M.material,[[hd,z]]),E(M.customDepthMaterial,[[hd,z]]))}),c}let y={finish:{material:w=>new kt({...w,fog:!0}),light:t},sampleGround:l,build:k,clearMeadow:b,ground:p,turfAt:m,group:v,layout:null,resting:[],SEAT:et,footprint:{...et,rug:mt,creel:En.creel}};return y}var gd=`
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
`;var{sin:yd,cos:Hc,tan:Dv,abs:Pv,min:Di,max:Wv}=Math,zt=(e,t,o)=>new Q(e,t,o),Ma=.3176,Pi=[[.0149,.0735],[.1634,.0662],[.3711,.1197]].map(([e,t])=>({y:-.1575,z:e,w:t,t:.0605,l:1.0776})),wd=[{y:.673,z:-.39,w:.1425,t:.04},{y:.362,z:-.289,w:.1375,t:.039},{y:.106,z:-.208,w:.098,t:.0375}].map((e,t)=>({...e,l:1.063-.004*t})),Hn={x:.8797,w:.065,t:.0665,z0:-.237,y:[-.296,.8125]},cr={x:.858,w:.051,y:-.2602,t:.0423,z:[-.15,.47]},Nt={x:.8925,w:.057,t:.0605,top:-.226,foot:-.839,z:[[-.0075,-.373],[.313,.373]],from:-.3},Cn={x:.8945,w:.0355,y:-.6145,t:.0585,z:[-.135,.44]},Fv=90,Nv=er;function bd(e=zt(1,1,1),t=!1,o=()=>Nt.foot){let{piece:n,bolt:r,mesh:s}=ea(e,t,Fv),a=zt(1,0,0),i=zt(0,Hc(Ma),-yd(Ma));Pi.forEach((l,m)=>n(1+m,zt(-l.l+.004*m,l.y,l.z),zt(l.l-.003*m,l.y,l.z),zt(0,0,1),l.w,l.t,{r:.014,rows:26,dark:(p,f,x,v)=>{let k=v>.3?m<2:v<-.3?m>0:!1,b=(f+l.t)/(2*l.t);return(k?1-.72*Di(1,b*1.8):1)*(f>0?.72:1)}})),wd.forEach((l,m)=>n(4+m,zt(-l.l,l.y,l.z),zt(l.l,l.y,l.z),i,l.w,l.t,{r:.014,rows:m?26:46,dark:(p,f,x,v)=>v<-.3&&m<2?.62:v>.3&&m>0?.8:1}));for(let l of[-1,1]){let m=Dv(Ma),p=f=>zt(l*Hn.x,f,Hn.z0-m*1.013*f);n(l>0?7:8,p(Hn.y[0]),p(Hn.y[1]),a,Hn.w,Hn.t,{rows:14,r:.013,dark:(f,x,v,k,b)=>((Hn.y[0]+Hn.y[1])/2+v*Hc(Ma)<-.1?.72:1)*(b<-.3||b>.3?1:.94)}),n(l>0?9:10,zt(l*cr.x,cr.y,cr.z[0]),zt(l*cr.x,cr.y,cr.z[1]),a,cr.w,cr.t,{rows:8,dark:()=>.62}),Nt.z.forEach(([f,x],v)=>{let k=w=>zt(l*Nt.x,w,f+x*(Nt.from-w)),b=()=>{let w=Nt.foot;for(let S=0;S<4;S++)w=Wv(Nt.foot-.6,Di(Nt.foot,o(l*Nt.x,f+x*(Nt.from-w))-.05));return w},g=b(),y=k(Nt.top).distanceTo(k(g))/2;n(11+v*2+(l>0?0:1),k(Nt.top),k(g),a,Nt.w,Nt.t,{rows:8,r:.013,dark:(w,S,c)=>.66+.34*Di(1,(c+y)/.1)})}),n(l>0?15:16,zt(l*Cn.x,Cn.y,Cn.z[0]),zt(l*Cn.x,Cn.y,Cn.z[1]),a,Cn.w,Cn.t,{rows:7,r:.01,caps:[0,0],dark:(f,x,v)=>.7+.3*Di(1,(.2875-Pv(v)-.055)/.05)})}let d=0,u=zt(0,yd(Ma),Hc(Ma));for(let l of[-1,1]){for(let[m,p]of[[0,[0]],[1,[0]],[2,[-.048,.046]]])for(let f of p)r(zt(l*(.872+.006*Nv(d)),Pi[m].y+Pi[m].t-4e-4,Pi[m].z+f),zt(0,1,0),d++);wd.forEach((m,p)=>{for(let f of p<2?[-.055,.055]:[0])r(zt(l*Hn.x,m.y,m.z).addScaledVector(i,f).addScaledVector(u,m.t-4e-4),u,d++)});for(let m of[-.288])for(let[p,f]of Nt.z)r(zt(l*(Nt.x+Nt.w-4e-4),m,p+f*(Nt.from-m)),zt(l,0,0),d++);for(let m of[-.119,.426])r(zt(l*(Nt.x+Nt.w-4e-4),Cn.y,m),zt(l,0,0),d++)}let h=s();return h.computeBoundingSphere(),h.boundingBox=new dt(zt(-1.081,-.841,-.567),zt(1.08,.839,.564)).applyMatrix4(new We().makeScale(1/e.x,1/e.y,1/e.z)),h}var Sd=ta+`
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
`;function Md(e,t,o,n,r){e.onBeforeCompile=s=>{Object.assign(s.uniforms,{uBenchSun:t,uBenchLive:r,uShMatrix:o.matrix,uShMap:o.map,uShSize:o.size,uShOn:o.on,uShLite:o.lite}),s.vertexShader=`uniform mat4 uShMatrix; uniform vec3 uBenchSun; uniform float uBenchLive; attribute vec4 oak, oakHalf; varying vec3 vBenchNormal; varying vec4 vShCoord, vOak, vOakHalf;
`+s.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
      vBenchNormal=inverseTransformDirection(normalize(normalMatrix*normal),viewMatrix);
      vOak=oak; vOakHalf=oakHalf;
      vec3 benchWorld=(modelMatrix*vec4(position,1.)).xyz;

      float skim=1.-clamp(dot(vBenchNormal,normalize(mix(vec3(.840,.242,.485),uBenchSun,uBenchLive))),0.,1.);
      vShCoord=uShMatrix*vec4(benchWorld+vBenchNormal*mix(.015,.055,skim),1.);`),s.fragmentShader=`uniform vec3 uBenchSun; uniform float uBenchLive; varying vec3 vBenchNormal; varying vec4 vOak, vOakHalf;
`+Sd+n+s.fragmentShader.replace("#include <opaque_fragment>",`
      vec3 key=normalize(mix(vec3(.840,.242,.485),uBenchSun,uBenchLive));
      float facing=sceneFacing(vBenchNormal,key);
      shFaces=facing; float visibility=mix(1.,meadowShadow(),uBenchLive);
      float sunlight=facing*visibility;
      vec3 wood=benchOak(vOak,vOakHalf,vBenchNormal,smoothstep(.08,.78,sunlight));

      vec3 around=mix(vec3(.88,.96,.70),vec3(1.38,1.56,1.80),smoothstep(-.6,1.,vBenchNormal.y));
      outgoingLight=wood*mix(.60*around,vec3(1.48),pow(sunlight,1.12))*sceneShadowContrast(sunlight);
      outgoingLight=mix(outgoingLight,vec3(.46,.315,.175)*mix(.50,1.12,max(sunlight,.55*visibility)),.72*benchEdge(vOak,vOakHalf));
      #include <opaque_fragment>`)},e.customProgramCacheKey=()=>"bench-oak-laid"}var{abs:Rr,sin:Ea,cos:Ed,pow:zd,max:xs}=Math;function kd(e){let t=0;for(let o=0;o<e.count;o++){if(Rr(e.getY(o))>.002)continue;let n=e.getX(o),r=e.getZ(o),s=xt.x[n<0?0:1],a=xt.z[r<0?0:1];Rr(n-s)>.17||Rr(r-a)>.13||(e.setX(o,s+(n<0?.082:-.082)),e.setZ(o,a+(r<0?.082:-.082)),t++)}return t&&(e.needsUpdate=!0),t}function Td(e,t,o){let a=[],i=[],d=[];function u(f,x,v,k,b){let g=f*e*.5,y=x*o*.5,w=Rr(g),S=Rr(y),c=.082,E=xs(0,w-e*.5+c),z=xs(0,S-o*.5+c),M=1-c/xs(c,Math.sqrt(E*E+z*z)),T=Math.exp(-10*(g-.034)*(g-.034)),A=zd(xs(0,x),6),C=(Z,K)=>xs(0,1-Rr(g-Z)/K),B=A*(.023*C(-.49,.094)+.012*C(-.254,.042)+.027*C(.49,.061)+.009*C(.394,.092)),L=.0029*Ea(17*g+7*y)+.002*Ea(4*g-22*y+.7),R=zd(Rr(f),6),H=t*.5-k+L-.007*T-.003*A-B*b,_=.0023*Ed(32*g+3*y)+.003*Ea(12*g+7*y),D=g-f*(v+E*M)-f*R*(.006+.008*Ed(14*y)+.002*Ea(19*y+H*74)),F=y-x*(v+z*M)-A*(.006+.01*T+_+B*b*.69);a.push(D,H,F);let $=(.94+.027*Ea(16*g+3*x)+.034*Ea(3*g-8*y)+T*.106)*(1-.27*B/.024)*(1+.092*b);return i.push(.52*$,.437*$,.32*$),a.length/3-1}for(let f=0;f<=16;f++)for(let x=0;x<=36;x++){let v=u(2*x/36-1,2*f/16-1,.034,0,0);!x||!f||(x===1&&f===1||x===36&&f===16?d.push(v-37-1,v-1,v,v-37-1,v,v-37):d.push(v-37-1,v-1,v-37,v-37,v-1,v))}let h=[];for(let f=0;f<36;f++)h.push(f);for(let f=0;f<16;f++)h.push(f*37+36);for(let f=36;f>0;f--)h.push(592+f);for(let f=16;f>0;f--)h.push(f*37);let l=h;for(let[f,x,v]of[[.012,.004,.42],[.003,.013,.94],[0,.029,.81],[-.003,.071,.17],[-.014,.153,0],[-.014,t,0]]){let k=h.map(b=>u(2*(b%37)/36-1,2*Math.floor(b/37)/16-1,f,x,v));for(let b=0;b<k.length;b++){let g=(b+1)%k.length;d.push(l[b],l[g],k[b],l[g],k[g],k[b])}l=k}let m=u(0,0,0,t,0);for(let f=0;f<l.length;f++)d.push(l[f],l[(f+1)%l.length],m);let p=new Je;return p.setAttribute("position",new $e(a,3)),p.setAttribute("color",new $e(i,3)),p.setIndex(d),p.computeVertexNormals(),p}function _d(e){let t=e.onBeforeCompile,o=e.customProgramCacheKey.bind(e);e.map=null,e.vertexColors=!0,e.color.set(16777215),e.onBeforeCompile=n=>{t(n),n.uniforms.uGardenBrush=Zo(),n.vertexShader=`varying vec3 vStone;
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
      `)},e.customProgramCacheKey=()=>o()+"-limestone"}var Rd=`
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
}`;function Wi(e,t,o,n,r,s=null,a=!1){e.onBeforeCompile=i=>{Object.assign(i.uniforms,{uGardenSun:t,uGardenLive:r,uShMatrix:o.matrix,uShMap:o.map,uShSize:o.size,uShOn:o.on,uShLite:o.lite}),a&&(i.uniforms.uTimber=Qn(),i.vertexShader=`varying vec3 vPlank;
`+i.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vPlank=position;`),i.fragmentShader=`uniform mat4 modelMatrix;
`+oa+Jn+Rd+Iv+Ov+`varying vec3 vPlank;
`+i.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
        if(vPlank.z< -7.766&&vPlank.z> -8.72&&abs(vPlank.x-1.466)<.951&&vPlank.y<.254){
          diffuseColor.rgb=stepOak(vPlank,diffuseColor.rgb);
        }else if(vPlank.z < -7.5 && vPlank.y>.26){
          vec2 cut, along=rearGrain(vPlank,cut);
          #ifdef USE_MAP
          if(cut.x<.08&&!(abs(vPlank.x-1.466)<.75&&vPlank.y<2.40))diffuseColor.rgb=wornOak(diffuseColor.rgb,texture2D(map,vMapUv,3.1).rgb*diffuse,vMapUv,vPlank,vGardenNormal);
          else
          #endif
          diffuseColor.rgb=timberFinish(diffuseColor.rgb,along,cut.x)*cut.y;
        }`)),a&&(i.uniforms.uGardenBrush=Zo()),s&&(i.uniforms.uSillFlowerDetail={value:s},i.vertexShader=`varying vec2 vSillUv; varying float vSillHeight;
`+i.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
        vSillUv=uv; vSillHeight=position.y;`),i.fragmentShader=`uniform sampler2D uSillFlowerDetail; varying vec2 vSillUv; varying float vSillHeight;
`+i.fragmentShader),i.vertexShader=i.vertexShader.replace("#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )","#if 1"),i.vertexShader=`uniform mat4 uShMatrix; varying vec2 vGardenGround; varying vec3 vGardenNormal; varying vec4 vShCoord;
`+i.vertexShader.replace("#include <project_vertex>",`
      vGardenNormal=inverseTransformDirection(normalize(transformedNormal),viewMatrix);
      vec3 gardenWorld=(modelMatrix*vec4(transformed,1.)).xyz; vGardenGround=gardenWorld.xz;
      vShCoord=uShMatrix*vec4(gardenWorld+vGardenNormal*.025,1.);
      #include <project_vertex>`),i.fragmentShader=`uniform vec3 uGardenSun; uniform float uGardenLive; varying vec2 vGardenGround; varying vec3 vGardenNormal;
`+n+i.fragmentShader.replace("#include <opaque_fragment>",`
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
      #include <opaque_fragment>`)},e.customProgramCacheKey=()=>"garden-paint-v647-"+!!s+"-"+a}var qv=`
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
`;function Ad(e,t,o,n){let r=e.onBeforeCompile,s=e.customProgramCacheKey.bind(e);e.onBeforeCompile=a=>{r(a),e.isMeshDepthMaterial||ru(a),Object.assign(a.uniforms,{uSillField:t.uTex,uSillFieldMin:t.uMin,uSillFieldSize:t.uSize,uSillTime:o,uSillWorldToLocal:{value:n}}),a.vertexShader=qv+a.vertexShader,a.vertexShader=a.vertexShader.replace("#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )","#if 1"),a.vertexShader=a.vertexShader.replace("#include <beginnormal_vertex>",`#include <beginnormal_vertex>
      float sillSlope=2.*sillFlex(position)/stemLength(position);
      if(position.z>1.076&&position.y<(position.x<0.?.611:.568))sillSlope*=-.5;
      objectNormal.y-=dot(objectNormal,sillBreeze(position))*sillSlope;`),a.vertexShader=a.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
      float sillWeight=sillFlex(position);
      transformed+=sillBreeze(position)*sillWeight*sillWeight;`)},e.customProgramCacheKey=()=>s()+"-sill-wind-v369g"}var za=`
float hwHash(vec2 p){ p=fract(p*vec2(123.34,456.21)); p+=dot(p,p+45.32); return fract(p.x*p.y); }
float hwNoise(vec2 p){ vec2 i=floor(p), f=fract(p); f=f*f*(3.-2.*f);
  return mix(mix(hwHash(i),hwHash(i+vec2(1.,0.)),f.x),mix(hwHash(i+vec2(0.,1.)),hwHash(i+vec2(1.)),f.x),f.y); }
float hwFbm(vec2 p){ return .55*hwNoise(p)+.30*hwNoise(p*2.07+vec2(7.1,3.3))+.15*hwNoise(p*4.13+vec2(1.7,9.2)); }


float hwNear(){
  float d=1./gl_FragCoord.w;
  return .104*(1.-smoothstep(60.,65.,d))+.77*(1.-smoothstep(9.,44.,d));
}
`,Ar=16,tn={rect:{value:Array.from({length:Ar},()=>new At(0,0,-1,-1))},no:{value:new Float32Array(Ar)},span:{value:Array.from({length:4},()=>new Ae(0,0))},kind:{value:new Float32Array(Ar)},n:0},gs=[];function Ld(e,t=!1,o=-3.52,n=1.47){if(tn.n>=Ar)return;let r=e.max.x-e.min.x,s=e.max.z-e.min.z,a={rect:null,wall:0,kind:t?1:0,no:tn.n++};s<r?(a.rect=[e.min.x,e.min.y,e.max.x,e.max.y],a.wall=e.min.z>o?0:1):(a.rect=[-e.max.z,e.min.y,-e.min.z,e.max.y],a.wall=e.min.x<n?2:3),gs.push(a),gs.sort((i,d)=>i.wall-d.wall||i.no-d.no),gs.forEach((i,d)=>{tn.rect.value[d].fromArray(i.rect),tn.kind.value[d]=i.kind,tn.no.value[d]=i.no}),tn.span.value.forEach((i,d)=>i.set(gs.filter(u=>u.wall<d).length,gs.filter(u=>u.wall<=d).length))}var Hd=`uniform vec4 uHwOpen[${Ar}]; uniform vec2 uHwOpenSpan[4]; uniform float uHwOpenNo[${Ar}], uHwOpenKind[${Ar}];
`,Cd=`{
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
}`,Bd=`{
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
}`,Dd=`{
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
}`;var{sin:Cc,cos:Bc,PI:Gv,floor:Fi}=Math,Vv=[[-1.7015,-3.519],[5.169,-3.519]],Wd=.212,Uv=(e,t,o)=>{let n=Math.imul(e,374761393)^Math.imul(t,668265263)^Math.imul(o,1440662683);return n=Math.imul(n^n>>>13,1274126177),((n^n>>>16)>>>0)/4294967296},Dc=(e,t,o)=>{let n=Fi(e),r=Fi(t),s=Fi(o),a=l=>l*l*(3-2*l),i=a(e-n),d=a(t-r),u=a(o-s),h=0;for(let l=0;l<8;l++)h+=Uv(n+(l&1),r+(l>>1&1),s+(l>>2))*(l&1?i:1-i)*(l&2?d:1-d)*(l&4?u:1-u);return h-.5},Fd=[[7.72,.36,.026,.01],[7.98,.36,.03,.014],[8.16,.36,.026,.015],[8.34,.36,.034,.016],[8.52,.36,.028,.015],[8.7,.36,.036,.014],[8.86,.36,.03,.011],[8.975,.36,.03,.007],[9.012,.364,.03,.005],[9.04,.381,.03,.006],[9.062,.388,.03,.007],[9.105,.39,.032,.008],[9.143,.388,.032,.006],[9.158,.4,.034,.005],[9.17,.416,.036,.006],[9.205,.42,.04,.01],[9.234,.416,.044,.011],[9.249,.402,.05,.01],[9.258,.35,.06,.009],[9.266,.285,.05,.008],[9.266,.232,.024,.004],[9.256,Wd,.012,0],[9.12,Wd,.012,0]];function Nd(e=!1){let t=e?2:5,o=e?2:3,n=e?Fd.filter((h,l)=>![1,3,5,8,10,11,13,19].includes(l)):Fd,r=4*(t+o),s=[],a=[],i=[];Vv.forEach(([h,l],m)=>{let p=s.length/3,f=m?-.01:.012;n.forEach(([x,v,k,b],g)=>{for(let y=0;y<=r;y++){let w=Fi(y%r/(t+o)),S=y%r%(t+o),c=v-k,E,z;if(S<t)E=v,z=-c+2*c*S/t;else{let _=(S-t)/o*Gv/2;E=c+k*Bc(_),z=c+k*Cc(_)}let[M,T]=[[E,z],[-z,E],[-E,-z],[z,-E]][w],A=x>9.15,C=S>=t||S===0?.55:1,B=1+b*(1.5*Dc(M*3.1+7*m,x*2.3,T*3.1+5)+1*Dc(M*9+3,x*7,T*9+11*m))/v*C,L=A?(.008*M/v*(m?1:-1)+.005*T/v)*(v>.3?1:Math.max(0,(v-.215)/.085))*(x>9.2?1:.55)+(v>.25?.01*Dc(M*6,3+m,T*6)-.004:0):0,R=f*(A?-1.3:1);if(M*=B,T*=B,s.push(h+M*Bc(R)-T*Cc(R),x+L,l+T*Bc(R)+M*Cc(R)),a.push(.13+.37*m+(w%2?.22:0)+.24*z,.1+.4*(x-7.7)),!g||y===r)continue;let H=p+g*(r+1)+y;i.push(H-r-1,H,H+1,H-r-1,H+1,H-r)}})});let d=new Je;d.setAttribute("position",new Ee(new Float32Array(s),3)),d.setAttribute("uv",new Ee(new Float32Array(a),2)),d.setIndex(i),d.computeVertexNormals();let u=d.attributes.normal;for(let h=0;h<u.count;h+=r+1){let l=h,m=h+r,p=[u.getX(l)+u.getX(m),u.getY(l)+u.getY(m),u.getZ(l)+u.getZ(m)],f=Math.hypot(...p)||1;for(let x of[l,m])u.setXYZ(x,p[0]/f,p[1]/f,p[2]/f)}return d.setAttribute("color",new Ee(new Uint8Array(u.count*4).fill(255),4,!0)),d.computeBoundingBox(),d.computeBoundingSphere(),d}var Od=`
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
`;var Id=Eo.has("house");function qd(e,t,o,n,r,s,a=!1){let i=d=>new t.Color(...d.map(u=>u/255)).convertSRGBToLinear();e.onBeforeCompile=d=>{Object.assign(d.uniforms,{uTrowelTile:is.tile,uTrowelOn:is.on,uChimneySun:o,uChimneyLive:s,uChimneyLit:{value:i(a?[103,106,98]:Id?[152,120,92]:[169,155,128])},uChimneyShade:{value:i(a?[43,47,43]:Id?[54,41,26]:[49,54,45])},uChimneyMedian:{value:i(a?[147,151,149]:[197,177,151])},uShMatrix:n.matrix,uShMap:n.map,uShSize:n.size,uShOn:n.on,uShLite:n.lite}),d.vertexShader=`uniform mat4 uShMatrix; varying vec4 vShCoord; varying vec3 vChimneyNormal; varying vec3 vChimneyLocal;
`+d.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
   vec3 world=(modelMatrix*vec4(position,1.)).xyz;
   vChimneyLocal=position;
   vChimneyNormal=inverseTransformDirection(normalize(normalMatrix*normal),viewMatrix);
   vShCoord=uShMatrix*vec4(world+vChimneyNormal*.055,1.);`),d.fragmentShader=`uniform vec3 uChimneySun,uChimneyLit,uChimneyShade,uChimneyMedian; uniform float uChimneyLive; varying vec3 vChimneyNormal; varying vec3 vChimneyLocal;
`+za+(a?"":Od)+r+d.fragmentShader.replace("#include <opaque_fragment>",`
   vec3 n=normalize(vChimneyNormal);
   vec3 key=normalize(mix(vec3(.840,.242,.485),uChimneySun,uChimneyLive));
   float facing=smoothstep(-.025,.72,dot(n,key));
   shFaces=facing; float visibility=mix(1.,meadowShadow(),uChimneyLive);
   vec3 pigment=mix(vec3(1.),clamp(diffuseColor.rgb/uChimneyMedian,vec3(.48),vec3(1.48)),${a?".94":".22"});
   outgoingLight=mix(mix(uChimneyShade,uChimneyLit,.09),uChimneyLit,facing*visibility)*pigment*sceneShadowContrast(facing*visibility);

   outgoingLight*=mix(vec3(1.),vec3(1.75,2.0,2.65)*(.90+.16*n.y),smoothstep(.25,.8,dot(n.xz,vec2(-.765,-.644)))*(1.-facing*visibility)*uChimneyLive);
   ${a?"":Pd+`
   outgoingLight*=stackLime(vChimneyLocal,n,key,facing*visibility,1./gl_FragCoord.w);`}
   #include <opaque_fragment>`)},e.customProgramCacheKey=()=>"laid-chimney-"+a}var Gd=`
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
`;var To={half:55,near:200,far:700},Vd={tan:.012,max:.5},Ni=e=>e.toFixed(4),ys="vec2 shadeWander(vec2 p){return .30*vec2(sin(p.x*1.7+1.9*sin(p.y*.83)),sin(p.y*1.9+1.7*sin(p.x*.71+2.)));}",$d=`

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
 float shK=4096./uShSize.x,texM=${Ni(2*To.half)}/uShSize.x,rFar=${Ni(Vd.max)}/texM;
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


  float w=mix(dmin,dz/n,.25)*${Ni(To.far-To.near)}*${Ni(Vd.tan)}/texM;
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
`,lo=tr+ii+`
uniform sampler2D uShMap;
uniform vec2 uShSize;
uniform float uShOn;
uniform float uShLite;
varying vec4 vShCoord;
${$d}vec3 sceneShadeTint(float lit){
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
`,Ud="vec3(.97815,0.,.20791)",ws=`
#ifdef SHADE_AT_POINTS
${tr}
uniform sampler2D uShMap; uniform vec2 uShSize; uniform float uShOn, uShLite; varying float vShade;
${$d}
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
`;function Po(e,t,o,n,{wind:r=!1,turf:s=!1,glass:a=!1,roof:i=!1,bark:d=!1,soft:u=!1,stiff:h=!1,skim:l=!1,trim:m=!1,leafy:p=!1,low:f=!1,houseCentre:x=null,bank:v=null,ground:k=null}={}){let b=!!e.userData.glints,g=e.onBeforeCompile,y=e.customProgramCacheKey.bind(e);e.onBeforeCompile=w=>{g(w),(s||d||m)&&(w.uniforms.uGardenBrush=Zo()),i&&(w.uniforms.uLimeTile=Qr.lime),w.vertexShader=w.vertexShader.replace("#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )","#if 1"),Object.assign(w.uniforms,{uSceneSun:t,uSceneLive:n,uShMatrix:o.matrix,uShMap:o.map,uShSize:o.size,uShOn:o.on,uShLite:o.lite}),m&&(w.uniforms.uHouseCentre={value:x},w.uniforms.uTimber=Qn()),s&&k&&Object.assign(w.uniforms,k.uniforms),s&&k&&v&&Object.assign(w.uniforms,{uSea:v.level,uBankTime:v.time});let S=l&&v;S&&Object.assign(w.uniforms,{uSkimSea:v.level,uSkimTime:v.time});let c=s&&k&&!r;w.vertexShader=(c?`uniform vec4 uHomeFrame; uniform vec2 uHomeHalf, uTreeFoot;
`+ys+`
`:"")+`varying vec2 vSceneGround; varying vec3 vSceneNormal; varying vec3 vSceneWorld;
`+(i?`varying vec3 vRoofLocal, vSlopeNormal;
`:"")+(r?"":`uniform mat4 uShMatrix; varying vec4 vShCoord;
`)+w.vertexShader.replace("#include <project_vertex>",`${i?"vRoofLocal=position; vSlopeNormal=inverseTransformDirection(normalize(normalMatrix*vec3(0.,1.,position.z>-3.52?.886:-.886)),viewMatrix);":""}
   vSceneWorld=(modelMatrix*vec4(transformed,1.)).xyz;
   vSceneGround=vSceneWorld.xz;
   vSceneNormal=inverseTransformDirection(normalize(transformedNormal),viewMatrix);
   ${r?"":`vShCoord=uShMatrix*vec4((modelMatrix*vec4(transformed,1.)).xyz+vSceneNormal*${i?".012":l?"mix(.025,.062,1.-clamp(dot(vSceneNormal,uSceneSun),0.,1.))":".025"}${h?"+uSceneSun*.9":""},1.);`}
   ${c?`{
     vec2 d=vSceneGround-uHomeFrame.xy, out_=max(abs(vec2(dot(d,uHomeFrame.zw),dot(d,vec2(-uHomeFrame.w,uHomeFrame.z))))-uHomeHalf,0.);
     vec2 w=shadeWander(vSceneGround)*smoothstep(.9,2.4,length(out_))*smoothstep(1.,3.,distance(vSceneGround,uTreeFoot));
     vShCoord+=uShMatrix*vec4(w.x,0.,w.y,0.); }`:""}
   #include <project_vertex>`),(h||l)&&(w.vertexShader=`uniform vec3 uSceneSun;
`+w.vertexShader),d&&(w.vertexShader=`varying vec3 vWoodRest;
`+w.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
#ifndef WOOD_REST
#define WOOD_REST position
#endif
 vWoodRest=WOOD_REST;`),w.fragmentShader=`varying vec3 vWoodRest;
`+$v+jv+Eu+w.fragmentShader,w.uniforms.uBarkTile=ss.tile,w.uniforms.uBarkOn=ss.on);let E=s&&k?`uniform mat4 uShMatrix;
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
`:"",z=l?`uniform mat4 uShMatrix;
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
   ${s||d||p||b?"":`shFaces=${i?"max(sceneFacing(vSlopeNormal,sceneKey),sceneFacing(vSceneNormal,sceneKey))":"sceneFacing(vSceneNormal,sceneKey)"};`}
   ${i?"shNear=1.;":""}
   float sceneVisibility=mix(1.,${s&&k?"apronShadow(vSceneGround)":l?"timberShadow()":d||h?"meadowShadowFast()":"meadowShadow()"},uSceneLive);
   ${s?"outgoingLight=sceneMeadowPigment(outgoingLight,vSceneGround);":""}
   ${s&&k?"earthSun=mix(1.,sceneVisibility,uSceneLive);outgoingLight=gardenContact(groundDirt(turfDepth(groundPaint(outgoingLight,vSceneGround),vSceneGround,dot(footTraffic(vSceneGround),vec2(.69,.31)),length(fwidth(vSceneGround))),vSceneGround,length(fwidth(vSceneGround))),vSceneGround);":""}
   ${s&&k&&v?"outgoingLight=paintBank(outgoingLight,vSceneWorld,length(fwidth(vSceneGround)));":""}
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

      float dyed=vCloth.w<2.5||vCloth.w>5.5&&vCloth.w<6.5?1.:0., turn=dot(toEye,${Ud})*sign(dot(sceneKey,${Ud}))*(1.-smoothstep(9.,18.,away))*step(1.5,vCloth.w);
      outgoingLight*=mix(vec3(1.),vec3(1.)+turn*mix(vec3(.11,.10,.08),vec3(.20,.27,.30),dyed),uSceneLive);
      float through=smoothstep(.02,.62,-dot(toEye,sceneKey))*(1.-smoothstep(16.,40.,away))*step(1.5,vCloth.w)*(1.-.42*(1.-smoothstep(.017,.026,vCloth.z)));
      outgoingLight*=mix(vec3(1.),mix(vec3(1.),vec3(2.05,1.90,1.62),through),uSceneLive); }`:p?`{
      float up=sceneFacing(vSceneNormal,sceneKey);${f?" up=mix(sceneFacing(vec3(0.,1.,0.),sceneKey),up,mix(.25,1.,sceneVisibility));":""}
      vec3 sunlit=sceneSurfaceLight(up,1.)*sceneShadeTint(up);
      vec3 sunk=sceneTurfLight(sceneVisibility)*sceneTurfTint(sceneVisibility)/(sceneTurfLight(1.)*sceneTurfTint(1.));

      vec3 look=vSceneWorld-cameraPosition; float away=length(look), against=max(0.,dot(look/away,sceneKey));
      float through=against*against*against*sceneVisibility*(1.-smoothstep(9.,26.,away));
      outgoingLight*=mix(vec3(1.),sunlit*mix(vec3(1.),sunk,.86)*(1.+through*vec3(.46,.42,.22))${f?"*mix(vec3(1.08,.99,.93),vec3(1.),sceneVisibility)":""},uSceneLive); }`:`outgoingLight *= mix(1.,${s?"sceneTurfLight(sceneVisibility)":"sceneSurfaceLight(sceneFacing(vSceneNormal,sceneKey),sceneVisibility)"},uSceneLive);
      outgoingLight *= mix(vec3(1.),${s?"sceneTurfTint(sceneVisibility)":"sceneShadeTint(sceneFacing(vSceneNormal,sceneKey)*sceneVisibility)"},uSceneLive);
      ${s&&k?"outgoingLight*=mix(vec3(1.),vec3(1.24,.965,.78),earthLaid*(1.-earthSun));      // (V781: earth in shade goes umber; by the grass's own cool tint it was wet cement)":""}`}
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
    ${Eo.has("house")?Bd:"outgoingLight*=1.-.22*roofFar*(1.-smoothstep(.0,.13,fract(v/.95)));"}

    ${Dd}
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
   ${S?"outgoingLight=waterLight(outgoingLight,vSceneWorld,normalize(vSceneNormal),sceneKey,smoothstep(-17.2,-18.6,vSceneWorld.z));":""}
  `,T=a?"vec2 q = vGlassUv;":"#include <opaque_fragment>";w.fragmentShader="uniform vec3 uSceneSun; uniform float uSceneLive; varying vec2 vSceneGround; varying vec3 vSceneNormal; varying vec3 vSceneWorld;"+(m?Jn+" uniform vec3 uHouseCentre;":"")+(i?" varying vec3 vRoofLocal, vSlopeNormal;"+ui+za+ci+q1:"")+`
`+lo+(s&&k?zn:"")+(s&&k&&v?Q1:"")+(S?Gd:"")+E+z+w.fragmentShader.replace(T,M+T)},e.customProgramCacheKey=()=>y()+"-scene-light-v713b-"+(i?"hw-":"")+(h?"stiff-":"")+(l?"skim-":"")+(p?"leafy-":"")+(f?"low-":"")+(b?"glints-":"")+[r,s,a,i,d,u,m,!!k,!!(s&&k&&v)].join("-"),e.needsUpdate=!0}function jd(e,t=""){return/home|tree|bench|clothes/.test(e)||/^WEB_HM_(home|bench|clothes|shore)_/.test(t)||/^WEB_Illustrated(Bark|Leaf)/.test(t)||/^WEB_petal_/.test(t)}var Oi=`float sceneTurfHill(vec2 q){ return .5+.5*sin(2.3*q.x+1.7*sin(1.1*q.y+.6*q.x))*sin(2.6*q.y-1.4*sin(.9*q.x-.7*q.y)); }
`,Kd=lo.slice(lo.indexOf("vec3 sceneTurfTint("),lo.indexOf("float sceneFacing("));function Xd(e,t,o,n,r){let s=[],a=[],i=[],d=[],u=[-1,1],h=2477,l=()=>(h=Math.imul(h,1664525)+1013904223>>>0)/4294967296;function m(p,f){let x=K1(p,f),v=bf(p,f);if(x>.46||l()+.92*x>1.13*v-.28||na(p,f,o,n)<.63)return;let k=e(p-.18,f)-e(p+.18,f),b=e(p,f-.18)-e(p,f+.18),g=Math.atan2(b,k),y=g+.8*(l()-.5),w=Math.cos(g),S=Math.sin(g),c=.62+.25*v+.36*l(),E=new Qe(6260064),z=new Qe(13752944).lerp(new Qe(10009956),l());for(let M=0;M<4;M++){let T=y+(M-1.5)*.69+.46*(l()-.5),A=Math.cos(T),C=Math.sin(T),B=(l()-.5)*.11,L=.039+.043*(M%2),R=p-w*L-S*B,H=f-S*L+w*B,_=e(R,H)-.017,D=c*(.094+.097*l()),F=c*(.154+.184*l()),$=c*(.009+.007*l()),Z=(.95+.2*l())*D,K=Math.min(.57,Math.sqrt(2.2*Z)),ne=z.clone().multiplyScalar(.85+.32*l()),ee=E.clone().lerp(ne,.26),I=E.clone().lerp(ne,.61),re=s.length/3,X=M%2?.6:-.6,J=(N,Y,O,j,q)=>{let P=O+X*N*(1-q)*.28;s.push(R+A*N-C*P,_+Y+X*O,H+C*N+A*P);let W=O<0?.89:1.06;a.push(j.r*W,j.g*W,j.b),i.push(R,_,H,q*K)};for(let N of u)J(0,0,N*$*.12,E,0);for(let N of u)J(.23*F,.41*D,N*$*.89,ee,.33);for(let N of u)J(.56*F,.755*D,N*$*.53,I,.66);J(F,Z,0,ne,1);for(let N=re;N<re+4;N+=2)d.push(N,N+2,N+1,N+1,N+2,N+3);d.push(re+4,re+6,re+5)}}if(r){let{N:p,x0:f,z0:x,cw:v,ch:k,h:b}=r,g=.0225;for(let y=0;y<p-1;y++)for(let w=0;w<p-1;w++){let S=w+p*y,c=b[S],E=b[S+1],z=b[S+p],M=f+(w+.5)*v,T=x+(y+.5)*k;c<g!=E<g&&m(M+v*(g-c)/(E-c),T),c<g!=z<g&&m(M,T+k*(g-c)/(z-c))}}return bs(s,a,i,d,t,"path_grass")}function bs(e,t,o,n,r,s,a=null){let i=new Je;i.setAttribute("position",new $e(e,3)),i.setAttribute("color",new $e(t,3)),i.setAttribute("baseAndT",new $e(o,4)),i.setIndex(n);let d=new Float32Array(e.length);for(let l=1;l<d.length;l+=3)d[l]=1;i.setAttribute("normal",new Ee(d,3));let u=new kt({side:Ze,vertexColors:!0});u.customProgramCacheKey=()=>a?"verge-near-"+a:"verge",u.onBeforeCompile=l=>{l.fragmentShader&&(l.fragmentShader=l.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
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

    `)};let h=new Le(i,u);return h.name=s,h}var{sin:Bn,cos:Lr,PI:Yd,hypot:Kv,sqrt:Xv}=Math,Pc=2*Yd,Yv=[9,17],Zv=[6,18],Qv=[[0,.16,1,.06,.26],[0,.4,1,.02,.34],[0,.43,1,.1,.2],[0,.6,-1,.04,.32],[0,.73,1,.04,.28],[1,.16,-1,.04,.26],[1,.36,1,.04,.32],[1,.4,1,.12,.18],[1,.62,-1,.04,.3],[1,.8,1,.06,.26]];function Jv([e,t,o,n]){let r=e?xf:vf,s=Math.min(r.length-2,Math.floor(t*(r.length-1))),a=r[s],i=r[s+1],d=Kv(i[0]-a[0],i[1]-a[1])||1,u=o*(mf(t*18,e)*.92+.2+n);return[a[0]-(i[1]-a[1])/d*u,a[1]+(i[0]-a[0])/d*u]}var Wc=[[0,0],[.4,.34],[.47,.7],[.25,.98],[0,.84],[-.25,.98],[-.47,.7],[-.4,.34]];function Zd(e,t,o=()=>!1,n=!1){let r=764,s=()=>{r=r+1831565813|0;let f=Math.imul(r^r>>>15,1|r);return f=f+Math.imul(f^f>>>7,61|f)^f,((f^f>>>14)>>>0)/4294967296},a=[],i=[],d=[],u=[],h=(f,x,v,k,b,g)=>(a.push(f,x,v),i.push(...k),d.push(...b,g),a.length/3-1),l=0,m=0;for(let f of Qv){let[x,v]=Jv(f),k=f[4],b=Math.round(k*k*(n?520:1050));for(let g=0;g<b;g++){let y=Xv((g+.5)/b),w=g*2.39996+.5*s(),S=1+.22*Bn(3*w+x)+.12*Bn(5*w+v),c=x+k*y*S*Lr(w)*1.2,E=v+k*y*S*Bn(w),z=e(c,E);if(z==null||z<.1||o(c,E,.06))continue;let M=y<.8&&s()<.035,T=(M?.17:.026+.105*(1-y*y))*(.8+.4*s()),A=[c,z,E],C=s()*Pc,B=.86+.28*s(),L=s()<.1?1:0,R=.035*Lr(C),H=.035*Bn(C),_=c+R,D=z+T,F=E+H,$=h(c-.0022*Bn(C),z-.01,E+.0022*Lr(C),[.05,.11,.035],A,0),Z=h(c+.0022*Bn(C),z-.01,E-.0022*Lr(C),[.05,.11,.035],A,0),K=h(_,D,F,[.17,.3,.09],A,.5);if(u.push($,Z,K),M){m++;let J=.0125,N=3,Y=7,O=a.length/3;for(let j=0;j<=N;j++)for(let q=0;q<Y;q++){let P=j/N*Yd*.92,W=q/Y*Pc+j*.45,G=J*Bn(P+.06)*(1+.2*((q+j)%2)),te=j/N;h(_+G*Lr(W),D+J*(1-Lr(P))-.004,F+G*Bn(W),[.52+.28*te,.42+.32*te,.36+.26*te],A,.5)}for(let j=0;j<N;j++)for(let q=0;q<Y;q++){let P=O+j*Y+q,W=O+j*Y+(q+1)%Y;u.push(P,W,P+Y,W,W+Y,P+Y)}continue}l++;let ne=(.036+.017*s())*(1-.18*y),ee=.1+.22*s(),I=[.115*B,.285*B,.08*B],re=[(.205+.07*L)*B,.425*B,(.11-.02*L)*B],X=[.4*B,.56*B,.25*B];for(let J=0;J<3;J++){let N=C+J/3*Pc+.12*(s()-.5),Y=Lr(N),O=Bn(N),j=(W,G,te,ae)=>h(_+ne*(Y*G-O*W),D+ne*te,F+ne*(O*G+Y*W),ae,A,.5),q=a.length/3,P=j(0,.52,ee*.52-.1,X);for(let[W,G]of Wc)j(W,G,ee*G+.22*Math.abs(W)-.16*G*G,G<.05?I:re);for(let W=0;W<Wc.length;W++)u.push(P,q+1+W,q+1+(W+1)%Wc.length)}}}let p=bs(a,i,d,u,t,"path_clover",n?Zv:Yv);return p.userData.leaves=l,p.userData.heads=m,p}var fr={x:-7.86,z:-19.78,half:[.622,2.778]};function e5(e,t){let o=e-fr.x,n=t-fr.z;return Math.hypot(Vi(0,dr(.849*o+.529*n)-fr.half[0]),Vi(0,dr(.529*o-.849*n)-fr.half[1]))}function t5(e,t,o){let n=e5(e,t),r=ur(1,Vi(0,(o-.036)/.014));if(n<.01||n>.72||!r)return 0;for(let[s,a]of gf)if((e-s)**2+(t-a)**2<.52**2)return 0;return r*(.8+.2*ur(1,n/.45))}var{min:ur,max:Vi,abs:dr,sin:Hr,cos:lr,sqrt:Ii,PI:qi}=Math,o5=.62;function Qd(e,t){return dr(e-kn.x)<kn.w/2+.2&&t>0||dr(e-1.466)<1.16&&t<-7?0:t>0&&ur(dr(e+1.921),dr(e-5.838))<.62?.55:1}var Gi=[new Qe(6063680),new Qe(10011234)],Fc=[new Qe(7310652),new Qe(11979872)],n5=[new Qe(6457918),new Qe(9942611)],r5=[new Qe(9075524),new Qe(15519882)],a5=[28,44];function Nc(e,t){let o=[],n=[],r=[],s=[],a=()=>(e=Math.imul(e,1664525)+1013904223>>>0)/4294967296;function i(u,h,l,m,p,f,x,v,[k,b],g){let y=o.length/3,w=-p,S=m,c=.86+.28*a(),E=(T,A)=>{let C=v*T*T,B=x*A*(T<.01?.45:1),L=k.clone().lerp(b,T**1.2);o.push(u+m*C+w*B,h+f*T*(1-.13*T*v/f),l+p*C+S*B);let R=c*(A<0?.9:1.05)*(.78+.22*ur(1,T*2.4));n.push(L.r*R,L.g*R,L.b*R),r.push(u,h,l,T*g)},z=t?[[0,1],[.4,1],[.74,.6]]:[[0,1],[.22,.92],[.44,1],[.66,.78],[.84,.44]];for(let[T,A]of z)E(T,-A),E(T,A);E(1,0);let M=y+z.length*2-2;for(let T=y;T<M;T+=2)s.push(T,T+2,T+1,T+1,T+2,T+3);s.push(M,M+2,M+1)}return{rand:a,blade:i,sown:(u,h)=>{let l=bs(o,n,r,s,u,h,t?a5:null),m=l.geometry.index;return l.userData.lod={near:m,far:new Ee(new m.array.constructor(0),1),on:"near"},l}}}function Jd(e,t,o,n=!1,r=!1,s=[]){let a=new We().fromArray(o).invert(),i=new Q,d=new Q,{rand:u,blade:h,sown:l}=Nc(4127,n),{x:[m,p],z:[f,x]}=xt;for(let[v,k,b,g,y,w,S]of[[m,x,1,0,0,1,p-m],[m,f,1,0,0,-1,p-m],[m,f,0,1,-1,0,x-f],[p,f,0,1,1,0,x-f]])for(let c=-.04;c<S+.04;c+=.06+.085*u()){let E=.5+.5*Hr(c*2.1+v*3+k)*lr(c*.83+k*2+1),z=.015+.1*u()*u(),M=v+b*c+y*z,T=k+g*c+w*z,A=Qd(M,T),C=u()>.34+.8*E,B=u()<.13,L=u()<.1,R=u();if(!A)continue;i.set(M,0,T).applyMatrix4(a);let H=e(i.x,i.z)+X0(i.x,e(i.x,i.z),i.z,o)-.03,_=C?.1+.07*u():A*(.17+.28*E*(.45+.55*u())),D=n||C?3:B?4:5;for(let F=0;F<D;F++){let $=((F+.5)/D-.5)*qi*.92+(u()-.5)*.35,Z=y*lr($)+b*Hr($),K=w*lr($)+g*Hr($);d.set(Z,0,K).transformDirection(a);let ne=L&&F===1,ee=_*(ne?1.45:.62+.55*u())*(B?.62:1),I=ne?.0045:B?.03+.014*u():.014+.013*u();h(i.x+(u()-.5)*.05*d.z,H,i.z-(u()-.5)*.05*d.x,d.x,d.z,ee,I*(n?B?.8:1.25:1),ee*(ne?.22:B?.95:.34+.5*u()),ne?r5:R+.3*u()>.58?Fc:Gi,ur(.42,Ii(Vi(.02,ee))*.62))}}for(let[v,k,b,g,y,w,S]of[[m,x,1,0,0,1,p-m],[m,f,1,0,0,-1,p-m],[m,f,0,1,-1,0,x-f],[p,f,0,1,1,0,x-f]]){let c=Math.round(S*(n?30:34));for(let E=0;E<c;E++){let z=-.5+(S+1)*u(),M=.1+o5*u(),T=v+b*z+y*M,A=k+g*z+w*M,C=2*qi*u(),B=u(),L=u(),R=u();if(!Qd(T,A)||w>0&&dr(T-kn.x)<kn.w/2+.4+.5*M||w<0&&dr(T-1.466)<1.3)continue;i.set(T,0,A).applyMatrix4(a);let H=e(i.x,i.z),_=H+X0(i.x,H,i.z,o)-.03,D=(.13+.17*L)*(.7+.55*M);d.set(lr(C),0,Hr(C)),h(i.x,_,i.z,d.x,d.z,D,(.015+.014*L)*(n?1.4:1),D*(.25+.45*R),B>.55?Fc:Gi,ur(.42,Ii(D)*.62))}}if(r)for(let v=0,k=n?2600:4200;v<k;v++){let b=(2*u()-1)*(fr.half[0]+.8),g=(2*u()-1)*(fr.half[1]+.8),y=fr.x+.849*b+.529*g,w=fr.z+.529*b-.849*g,S=2*qi*u(),c=u(),E=u(),z=u(),M=e(y,w),T=t5(y,w,M);if(!T)continue;let A=T*(.12+.15*E);h(y,M-.012,w,lr(S),Hr(S),A,(.0075+.0075*E)*(n?1.5:1),A*(.25+.5*z),c>.5?n5:Gi,ur(.42,Ii(A)*.62))}for(let[v,,k]of s)for(let b=0,g=n?30:46;b<g;b++){let y=2*qi*(b+u())/g,w=.08+.115*u()*u(),S=v+w*lr(y),c=k+w*Hr(y),E=(.07+.12*u())*(1.1-1.6*(w-.08))*(.88+.24*lr(y-3.6)),z=u();h(S,e(S,c)-.03,c,lr(y+.5*(u()-.5)),Hr(y+.5*(u()-.5)),E,(.004+.004*u())*(n?1.25:1),E*(.22+.5*u()),z>.55?Fc:Gi,ur(.42,Ii(E)*.62))}return l(t,"wall_grass")}var tm=e=>[[8826192,13886588],[8102990,11850088]].map(([t,o])=>[new Qe(t).multiplyScalar(1+.5*e),new Qe(o).multiplyScalar(1+.7*e)]),s5=tm(1),i5=tm(.12),{min:em,max:Oc,sin:c5,cos:l5,sqrt:f5,PI:u5}=Math,ka={f:[-3.1,3.2],r:[-3.2,2.6]};function d5(e,t,o){let{things:n,feet:r,edge:s}=Bi(e,t),a=em(1,Oc(0,(o-.07)/.1));return n<.015||s>.16||!a?0:a*(.66+.34*em(1,Oc(0,(s+.3)/.55)))*(r<0?.55:1)}function om(e,t,o=!1){let{rand:n,blade:r,sown:s}=Nc(7841,!0),a=o?12500:24e3;for(let i=0;i<a;i++){let d=et.x+ka.f[0]+(ka.f[1]-ka.f[0])*n(),u=et.z+ka.r[0]+(ka.r[1]-ka.r[0])*n(),h=2*u5*n(),l=n(),m=n(),p=n(),f=n(),x=e(d,u),v=x==null?0:d5(d,u,x);if(!v||f>1.1-4*Oc(0,Bi(d,u).edge))continue;let k=v*(.065+.065*m);r(d,x-.006,u,l5(h),c5(h),k,(.004+.0036*m)*(o?1.6:1),k*(.22+.55*p),(Bi(d,u).edge<-.24+.16*f?s5:i5)[l>.45?0:1],.3*f5(k))}return s(t,"camp_grass")}var nm=`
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
`;var m5=Eo.has("house"),rm={front:4.24,rear:4.28};function am(e,t,o,n,r,s,a){let i=u=>new t.Color(...u.map(h=>h/255)).convertSRGBToLinear(),d={uPlasterCenter:{value:new t.Vector3(...o.center)},uPlasterLit:{value:i(o.lit_srgb)},uFrontLit:{value:i(o.front_lit_srgb||o.lit_srgb)},uPlasterShade:{value:i(o.shade_srgb)},uRearShade:{value:i(o.rear_shade_srgb)},uPlasterMedian:{value:i(o.source_median_srgb)},uWearBounds:{value:new t.Vector4(...o.weathered_corners)},uSideTextureStrength:{value:o.side_texture_strength??.22},uGablePaint:{value:e.name.startsWith("WEB_HM_home_plaster_38")?1:0},uGableMedian:{value:i([127,128,110])},uPlasterSun:n,uPlasterLive:a,uLimeTile:Qr.lime,uShMatrix:r.matrix,uShMap:r.map,uShSize:r.size,uShOn:r.on,uShLite:r.lite,uHwOpen:tn.rect,uHwOpenSpan:tn.span,uHwOpenNo:tn.no,uHwOpenKind:tn.kind};e.onBeforeCompile=u=>{Object.assign(u.uniforms,d),u.vertexShader=`uniform mat4 uShMatrix; uniform vec4 uWearBounds; varying float vQuietSide; uniform vec3 uPlasterCenter; varying vec4 vShCoord;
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
`+ui+ci+za+Hd+oa+nm+s.replaceAll("vShCoord.xyz/vShCoord.w","plasterSh.xyz/plasterSh.w")+u.fragmentShader.replace("#include <opaque_fragment>",`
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

      ${Cd}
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
      #include <opaque_fragment>`)},e.customProgramCacheKey=()=>"limewash-relief"}var p5={z:.958,top:4.55},h5={z:.99,top:4.538};function sm({v:e,tri:t,grain:o}){let n=Zn[0],r=(n.x[0]+n.x[1])/2,s=9794382,a=7096885,i=(m,p,f,x,v)=>{t(m,p,f,v),t(m,f,x,v)};function d(m,p,f,x,v,k,b,g,y,w,S=!1){let c=M=>[[-1,-1],[1,-1],[1,1],[-1,1]].map(([T,A])=>{let C=T*v/2,B=A*k/2,L=m(p+C,f+B,x+M);return L.uv=S?[B+f,C+p+M,.8]:[C+p,B+f+M,.8],L}),E=c(0),z=c(b);o(M=>M.uv),i(...z,g),i(...E.slice().reverse(),y);for(let M=0;M<4;M++){let T=(M+1)%4;i(E[M],E[T],z[T],z[M],M===2?w:y)}o(null)}function u(m,p){let f=-6.91+.558*p,x=4.218,v=.683*p,k=(E,z=0)=>{let M=.043-z;return[m(f-M,x+z,E),m(f+M,x+z,E),m(f+M,x+.144,E),m(f-M,x+.144,E)]},b=k(.01),g=k(.244),y=k(.25,.005);for(let E of[0,1,3]){let z=(E+1)%4;o(M=>[M.z+v,(E?M.y:M.x)+.59*v,.8]),i(b[E],b[z],g[z],g[E],a),i(g[E],g[z],y[z],y[E],s)}let w=.33*Math.sin(p*2.64);o(E=>{let z=E.x-r-f,M=z/.038+w;return[v+1.6*z,.37*v+.87*(E.y-x)-.016*M*M,.9]});let S=y[0],c=y[3];for(let E=1;E<=4;E++){let z=y[0].clone().lerp(y[1],E/4),M=y[3].clone().lerp(y[2],E/4);i(S,z,M,c,s),S=z,c=M}o(null)}function h(){let m=(p,f,x)=>e(r+p,f,n.hinge[1]+x);for(let p=0;p<23;p++)u(m,p);l(e,p5)}function l(m,{z:p,top:f}){let x=-5.355,v=0;for(;x<8.285;){let k=Math.min(.36+.13*(.5+.5*Math.sin(v*2.39)),8.285-x),b=f+.006*Math.sin(v*1.73),g=.004*Math.sin(v*3.1+.6);d(m,x+k/2,(b+f-.08)/2,p-.03+g,k+.001,b-f+.08,.03,[10324588,10982517,9732452][v%3],8219731,11574396),x+=k,v++}d(m,1.465,f-.041,p-.1,13.2,.16,.012,3023128,3023128,3023128)}return{porch:h,rear:()=>l((m,p,f)=>e(2.93-m,p,-7.025-f),h5)}}function im(e){for(let t=0;t<e.count;t++){let o=e.getZ(t),n=e.getY(t),r=Math.min(5.36-.8167*o,11.108+.8167*o)-.085;n>r&&n>4.3&&e.setY(t,r)}}var Dn={y:[4.25,4.48],z:[-8.11,-7.76],x:[-4.89,7.82]},Ta={v:.508,height:.056,run:.42};function cm(e){let{position:t,uv:o}=e.attributes,n=e.index,r=new Set,s=new Set;for(let i=0;i<n.count;i+=3){let d=[n.getX(i),n.getX(i+1),n.getX(i+2)],u=d.every(h=>(t.getX(h)<-4.95||t.getX(h)>7.87)&&t.getY(h)>4.3&&o.getY(h)>.74&&o.getY(h)<.775);d.forEach(h=>(u?r:s).add(h))}let a=0;for(let i of r)if(!s.has(i)){let d=t.getX(i),u=t.getY(i),h=t.getZ(i),l=u+.8167*Math.abs(h+3.5125)-8.057,m=Math.min(1,Math.max(0,d<0?-4.98-d:d-7.91)/.4);o.setXY(i,h*Ta.run,Ta.v+Ta.height*Math.min(1,Math.max(0,m>.9?.5+l*3.2:m*.5))),a++}return{count:a,shared:r.size-a}}function lm(e){let{position:t,uv:o}=e.attributes,n=e.index,r=m=>{let p=t.getX(m),f=t.getY(m),x=t.getZ(m);return(p<Dn.x[0]||p>Dn.x[1])&&f>Dn.y[0]&&f<Dn.y[1]&&x>Dn.z[0]&&x<Dn.z[1]},s=m=>t.getX(m)>7.89&&t.getY(m)>.004&&t.getY(m)<.09&&t.getZ(m)>-5.85&&t.getZ(m)<-4.57,a=m=>t.getX(m)>7.88&&t.getX(m)<7.915&&t.getZ(m)>.705&&t.getZ(m)<.74&&t.getY(m)>3.9&&t.getY(m)<4.74,i=new Set,d=new Set,u=0,h=0;for(let m=0;m<n.count;m+=3){let p=[n.getX(m),n.getX(m+1),n.getX(m+2)];if(p.every(s)){for(let x=1;x<3;x++)n.setX(m+x,p[0]);u++}if(p.every(a)){for(let x=1;x<3;x++)n.setX(m+x,p[0]);h++}let f=p.every(r)?i:d;p.forEach(x=>f.add(x))}let l=0;for(let m of i)if(!d.has(m)){let p=t.getX(m),f=t.getY(m),x=t.getZ(m);o.setXY(m,(p+x)*Ta.run,Ta.v+Ta.height*(f-Dn.y[0])/(Dn.y[1]-Dn.y[0])),l++}return{count:l,shared:i.size-l,planks:u,ribbons:h}}function fm(e,t,o,n=[],r=!1){let s=(b,g,y)=>new e.Vector3(b,g,y),a=[],i=[],d=[],u=null;function h(b,g,y,w){let S=new e.Color(w);for(let c of[b,g,y])a.push(c.x,c.y,c.z),i.push(S.r,S.g,S.b),u?d.push(...u(c)):d.push(0,0,0)}function l(b,g,y,w){let S=g.clone().sub(b).normalize(),c=S.clone().cross(Math.abs(S.z)<.9?s(0,0,1):s(0,1,0)).normalize(),E=S.clone().cross(c),z=M=>c.clone().multiplyScalar(y*Math.cos(M*Math.PI/3)).addScaledVector(E,y*Math.sin(M*Math.PI/3));for(let M=0;M<6;M++){let T=z(M),A=z(M+1),C=b.clone().add(T),B=g.clone().add(T),L=b.clone().add(A),R=g.clone().add(A);h(C,L,B,w),h(L,R,B,w),h(g,B,R,w)}}function m(b){let g=new e.BufferGeometry;g.setAttribute("position",new e.Float32BufferAttribute(a,3)),g.setAttribute("color",new e.Float32BufferAttribute(i,3)),g.computeVertexNormals(),g.computeBoundingBox(),g.computeBoundingSphere();let y=new e.MeshBasicMaterial({vertexColors:!0,side:e.DoubleSide});g.setAttribute("mill",new e.Float32BufferAttribute(d,3)),y.customProgramCacheKey=()=>"painted-sills",y.onBeforeCompile=S=>{S.uniforms.uTimber=Qn(),S.vertexShader=`attribute vec3 mill; varying vec3 vMill;
`+S.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vMill=mill;`),S.fragmentShader=Jn+`varying vec3 vMill;
`+S.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
        diffuseColor.rgb=mix(diffuseColor.rgb,timberFinish(diffuseColor.rgb,vMill.xy,.68),vMill.z);`)},t(y);let w=new e.Mesh(g,y);return w.name=b,w.userData.doorHardware=!1,w.userData.houseWarp=!0,w.userData.keepPainted=!0,w.receiveShadow=!0,o.add(w),w}let p=b=>{let g=b.geometry.boundingBox;return g.max.x-g.min.x<g.max.z-g.min.z?"gable":g.min.z>-3.52?"front":"rear"},f=0;function x(b,g,y,{door:w,pair:S,wall:c,underEave:E,sunk:z=0}){let M=g/2,T=y/2,A=w?.092:.066,C=[4601385,11045210,7760717,11835493,5589042];function B(_,D,F,$,Z,K,ne,ee=C){let I=Z/2,re=Math.min(.011,I*.42),X=[[-I,K],[-I,ne-re],[-I+re,ne],[I-re,ne],[I,ne-re],[I,K]],J=++f*.381;function N(j){return X.map(([q,P])=>{let W=_?b(D+q,F+j,P):b(D+j,F+q,P);return W.boardUV=[j+J,q+P*.46+J*.37,1],W})}let Y=N((_?-1:1)*$/2),O=N((_?1:-1)*$/2);u=j=>j.boardUV;for(let j=0;j<5;j++)h(Y[j],Y[j+1],O[j],ee[j]),h(O[j],Y[j+1],O[j+1],ee[j]),j>0&&j<5&&(h(Y[0],Y[j],Y[j+1],6047541),h(O[0],O[j],O[j+1],7559744));u=null}let L=[3615524,7821113,5325358,8874305,4272676],R=M+(w?.006:-.025),H=2*(R+A);for(let _ of[-1,1]){let D=_*(R+A/2);B(!0,D,0,y,A,-.028,.053-z),B(!0,_*(R+.008),0,y,.016,.049,.067,L);for(let F of[T-.072,.082-T])l(b(D,F,.05),b(D,F,.058),.007,5193004)}if(E)c==="front"?(B(!1,0,T+.028,H,.056,-.026,.065),f+=2,B(!1,0,T+.064,H+.056,.022,.008,.094,L)):(f+=3,B(!1,0,T+.069,H+.104,.022,.008,.118,L));else{if(B(!1,0,T+.031,H,.062,-.026,.064),B(!1,0,T+.069,H+.044,.018,-.019,.077,L),B(!1,0,T+.095,H+.106,.034,-.025,w?.16:.108),S&&B(!0,0,0,y,.082,-.012,.063),w||S)return;B(!1,0,T+.117,H+.119,.013,.008,.116,L)}for(let _ of[-T*.685,T*.67]){let D=R-.011;l(b(D,_-.042,.071),b(D,_+.042,.071),.012,5784622),l(b(D,_+.028,.071),b(D,_+.043,.071),.013,12095838)}if(c==="front"){B(!1,0,-T-.026,H,.055,-.026,.053);return}B(!1,0,-T-.063,H-.071,.072,-.032,.054,L),B(!1,0,-T-.015,H+.102,.049,-.036,.157),B(!1,0,-T-.047,H+.067,.017,.021,.135,L);for(let _ of[-1,1]){let D=_*(M-.053),F=[[-.055,.04],[-.055,.13],[-.082,.13],[-.11,.084],[-.178,.061],[-.178,-.016]],$=ne=>F.map(([ee,I])=>b(D+ne*.025,ee-T,I)),Z=$(-1),K=$(1);for(let ne=1;ne<Z.length;ne++)h(Z[ne-1],K[ne-1],Z[ne],5323305),h(K[ne],K[ne-1],Z[ne],6769974),ne>1&&(h(Z[0],Z[ne-1],Z[ne],5654063),h(K[0],K[ne-1],K[ne],8480330))}}let v=sm({v:s,tri:h,grain:b=>{u=b}}),k={};for(let b of[...n].sort((g,y)=>p(g).localeCompare(p(y)))){let C=function(L,R,H,_,D){let F=H*.5,$=[[-_,-.003],[-_,D-.005],[-_*.65,D],[_*.65,D],[_,D-.005],[_,-.003]],Z=$.map(([ee,I])=>L?A(R+ee,-F,I):A(-F,R+ee,I)),K=$.map(([ee,I])=>L?A(R+ee,F,I):A(F,R+ee,I)),ne=L?[5850677,11963478,8875340,7689017,4732968]:[4732968,6900789,9466704,13609586,9598543];for(let ee=0;ee<5;ee++)h(Z[ee],Z[ee+1],K[ee],ne[ee]),h(K[ee],Z[ee+1],K[ee+1],ne[ee])},g=p(b),y=k[g]??={start:a.length/3,count:0};if(!y.count&&r&&g!=="gable"){g==="front"?v.porch():v.rear();let L=Zn[g==="front"?0:1];x((R,H,_)=>s((L.x[0]+L.x[1])/2+L.side*R,(L.y[0]+L.y[1])/2+H,L.hinge[1]+L.side*_),L.x[1]-L.x[0],L.y[1]-L.y[0],{door:!0,sunk:g==="rear"?.035:0})}let w=b.geometry.boundingBox,S=w.getCenter(s()),c=w.getSize(s()),E=c.z>c.x,z=E?s(Math.sign(S.x-1.47),0,0):s(0,0,Math.sign(S.z+3.52)),M=s(0,1,0).cross(z),T=Math.max(c.x,c.z),A=(L,R,H)=>S.clone().addScaledVector(M,L).addScaledVector(z,H).setY(S.y+R);l(A(-.038,.005,.036),A(.022,.005,.036),.009,6705206),l(A(.018,.005,.036),A(.03,.028,.04),.01,11962696),C(!0,0,.94*c.y,.016*T,.026),C(!1,0,.91*T,.009*c.y,.02);for(let L of[-1,1])C(!0,L*.452*T,.94*c.y,.012*T,.022),C(!1,L*.462*c.y,.92*T,.008*c.y,.023);g==="rear"&&S.y<2.4&&S.x>3?S.x<4.666&&x((L,R,H)=>A(L-T*.5,R,H),2*T,c.y,{pair:!0}):x(A,T,c.y,{wall:g,underEave:!E&&S.y>2.4}),y.count=a.length/3-y.start}a.length&&(m("window_beads").userData.sashRanges=k)}var{sin:on,cos:Cr,PI:xn,min:_a,max:Ui,hypot:um}=Math,Ic=2*xn,pm=100,hm=200,v5={wood:0,arris:1,end:2,iron:3,pane:4,turned:5,brass:6,dark:7,lamp:8,copper:9,sill:10},tt=v5,qc={front:{planks:[.212,.222,.236,.216,.206],straps:[.232,1.285],ledge:.062,light:{a:.546,y:1.056,w:.104,tall:0},hand:[.962,.8],ring:!0,pale:[.59,.388,.184],deep:[.328,.178,.068]},rear:{planks:[.214,.226,.22,.232,.208],straps:[.268,1.622],ledge:.066,light:{a:.55,y:1.332,w:.118,tall:.15},hand:[.968,.985],ring:!1,pale:[.455,.228,.094],deep:[.232,.098,.038]}},vm=e=>[e.x[1]-e.x[0],e.y[1]-e.y[0]];function xm(e,t){let[o,n]=vm(t),r=(u,h,l)=>[t.x[0]+u,t.y[0]+h,t.hinge[1]+t.side*l],s=[],a=e.count;e.shift=u=>{let h=r(...u);return s.push(h),h};function i(u,h){let l=e.index.length,m=r(...u);h();let p=0;for(let f=l;f<e.index.length;f+=3){let[x,v,k]=[0,1,2].map(b=>s[e.index[f+b]-a].map((g,y)=>g-m[y]));p+=x[0]*(v[1]*k[2]-v[2]*k[1])+x[1]*(v[2]*k[0]-v[0]*k[2])+x[2]*(v[0]*k[1]-v[1]*k[0])}if(p<0)for(let f=l;f<e.index.length;f+=3){let x=e.index[f+1];e.index[f+1]=e.index[f+2],e.index[f+2]=x}}function d(u,[h,l],m,p,{r:f=.005,id:x=1,kind:v=tt.wood,edges:k=[v,v],rows:b=4,dip:g=0,ends:y=!0}={}){let w=(m[0]+m[1])/2,S=(m[1]-m[0])/2,c=(h+l)/2,E=(B,L)=>g&&L>w?g*Ui(0,1-((B-c)/(.4*(l-h)))**2)**2:0,z=(B,L,R)=>{let H=L-E(B,L);return u==="y"?[L,B,R]:[B,H,R]},M=f>0,T=M?[[[m[0]+f,p[1]],[m[1]-f,p[1]],v],[[m[1]-f,p[1]],[m[1],p[1]-f],tt.arris],[[m[1],p[1]-f],[m[1],p[0]+f],k[1]],[[m[1],p[0]+f],[m[1]-f,p[0]],tt.arris],[[m[1]-f,p[0]],[m[0]+f,p[0]],v],[[m[0]+f,p[0]],[m[0],p[0]+f],tt.arris],[[m[0],p[0]+f],[m[0],p[1]-f],k[0]],[[m[0],p[1]-f],[m[0]+f,p[1]],tt.arris]]:[[[m[0],p[1]],[m[1],p[1]],v],[[m[1],p[1]],[m[1],p[0]],k[1]],[[m[1],p[0]],[m[0],p[0]],v],[[m[0],p[0]],[m[0],p[1]],k[0]]],A=([B,L])=>[_a(m[1]-f,Ui(m[0]+f,B)),_a(p[1]-f,Ui(p[0]+f,L))],C=M?[[h,h+f,1,0],[h+f,l-f,b],[l-f,l,1,1]]:[[h,l,b]];e.id=x,i(z(c,w,(p[0]+p[1])/2),()=>{for(let[B,L,R]of T)for(let[H,_,D,F]of C)e.net(D,1,($,Z)=>{let K=[B[0]+(L[0]-B[0])*$,B[1]+(L[1]-B[1])*$],ne=H+(_-H)*Z;(F===0&&Z===0||F===1&&Z===1)&&(K=A(K)),e.put(z(ne,...K),ne-c,K[0]-w,F===void 0?R:tt.arris)});if(y)for(let B of[h,l])e.net(1,1,(L,R)=>e.put(z(B,m[0]+f+L*2*(S-f),p[0]+f+R*(p[1]-p[0]-2*f)),L*2*S,R*(p[1]-p[0]),tt.end));if(y){let B=e.index.length;for(let L=B-6;L<B;L+=3){let R=e.index[L+1];e.index[L+1]=e.index[L+2],e.index[L+2]=R}}})}return{W:o,H:n,at:r,solid:i,stock:d}}function dm(e,t,o){let{a:n,y:r,w:s,tall:a}=e,i=s+o;if(!a)return Array.from({length:t+1},(h,l)=>[n+i*Cr(l/t*Ic),r+i*on(l/t*Ic)]);let d=Array.from({length:t-5},(h,l)=>[n+i*Cr(l/(t-6)*xn),r+.04+i*on(l/(t-6)*xn)]),u=r-a-o;return[...d,d.at(-1),[n-i,u],[n-i,u],[n+i,u],[n+i,u],d[0]]}function x5(e,t,o){let n=qc[t.id],{W:r,H:s,solid:a,stock:i}=xm(e,t),d=-U0,u=0;n.planks.forEach((v,k)=>{let b=k===n.planks.length-1,g=b?r:u+v,y=.0011*on(k*2.4+1);i("y",[.004,s],[u,g],[d-y,y],{r:o?.0058:0,id:k+1,edges:[k?tt.dark:tt.wood,b?tt.wood:tt.dark],rows:4}),u=g});for(let[v,k]of n.straps.entries()){i("a",[.046,r-.046],[k-n.ledge,k+n.ledge],[d-.03,d+.001],{r:o?.009:0,id:8+v,rows:4});let b=[[0,.01806],[.012,.02494],[.04,.02451],[.08,.02107],[.128,.01591],[.162,.01075],[.172,.00903],[.18,.01161],[.1888,.01935],[.1984,.02451],[.2088,.02236],[.2192,.01419],[.2288,.005332],[.2336,688e-6]],g=o?b:b.filter((y,w)=>[0,1,4,6,9,11,13].includes(w));if(e.id=20+v,a([.11,k,-.002],()=>{for(let y=0;y<(o?4:1);y++)e.net(g.length-1,1,(w,S,c,E)=>{let[z,M]=g[E],T=_a(.0042,M*.45),A=.0062-.0016*z/.23,C=o?[[-M,-.002],[-M+T,A],[0,A+(z>.176?.0036:.0012)],[M-T,A],[M,-.002]][y+c]:[c?M:-M,.005];e.put([z,k+C[0],C[1]],z,C[0],tt.iron)})}),a([0,k,0],()=>e.turned([0,k,0],[0,1,0],o?[[-.071,0],[-.065,.0105],[-.057,.007],[-.055,.0128],[-.019,.0128],[-.019,.0116],[.019,.0116],[.019,.0128],[.055,.0128],[.057,.007],[.065,.0105],[.071,0]]:[[-.066,0],[-.066,.012],[.066,.012],[.066,0]],tt.iron,o?8:5)),o)for(let y of[.046,.118])a([y,k,.004],()=>e.turned([y,k,.004],[0,0,1],[[0,.0088],[.0048,.007],[.007,0]],tt.iron,7));if(o)for(let y=0;y<5;y++){let w=.105+y*(r-.21)/4;a([w,k,d-.029],()=>e.turned([w,k,d-.029],[0,0,-1],[[0,.008],[.0046,0]],tt.iron,6))}}let{light:h}=n,l=o?h.tall?30:28:14;for(let[v,k]of[[.001,1],[d-.001,-1]]){e.id=30+k;let b=o?[[0,0],[0,.0175],[.005,.0228],[.0115,.0232],[.0185,.0155],[.026,.0133],[.0315,0]]:[[0,0],[.004,.022],[.022,.02],[.0315,0]],g=0,y=b.map(([E])=>dm(h,l,E));a([h.a,h.y,v],()=>e.net(b.length-1,y[0].length-1,(E,z,M,T)=>{M||(g=T?g+um(b[T][0]-b[T-1][0],b[T][1]-b[T-1][1]):0),e.put([...y[T][M],v+k*b[T][1]],E*(h.tall?1.05:.75),g,tt.turned)}));let w=dm(h,l,.001),S=v+k*.003;a([h.a,h.y,v-k*.02],()=>{let E=e.put([h.a,h.y,S],0,0,tt.pane),z=w.map(([M,T])=>e.put([M,T,S],M-h.a,T-h.y,tt.pane));for(let M=1;M<z.length;M++)e.index.push(E,z[M-1],z[M])});let c=(E,z,M)=>i(E,z,[M-.0055,M+.0055],k>0?[S-.002,S+.0105]:[S-.0105,S+.002],{r:o?.003:0,id:40,kind:tt.turned,rows:1,ends:!1});h.tall?(c("y",[h.y-h.tall,h.y+.04+h.w],h.a),c("a",[h.a-h.w,h.a+h.w],h.y+.012)):(c("y",[h.y-h.w,h.y+h.w],h.a),c("a",[h.a-h.w,h.a+h.w],h.y))}let[m,p]=n.hand;for(let[v,k]of[[.001,1],[d-.001,-1]]){e.id=50;let b=(g,y)=>1+(y<.45?(n.ring?.115:.05)*Cr((n.ring?4:6)*g):0);if(a([m,p,v],()=>e.turned([m,p,v],[0,0,k],o?[[0,.046],[.0034,.046],[.0062,.041],[.008,.029],[.0145,.0212],[.0205,.0195]]:[[0,.046],[.006,.04],[.0205,.019]],tt.iron,o?20:8,b)),o){let g=p-.118;a([m,g,v],()=>e.turned([m,g,v],[0,0,k],[[0,.026],[.0028,.025],[.004,.021],[.0044,0]],tt.iron,18,y=>1/um(Cr(y)/.62,on(y)/1.25)*1)),a([m,g,v],()=>e.turned([m,g+.006,v+k*.0046],[0,0,k],[[0,.0058],[2e-4,0]],tt.dark,10)),a([m,g,v],()=>e.net(1,1,(y,w)=>e.put([m+(y-.5)*(.004+.004*(1-w)),g-.013+w*.018,v+k*.0048],0,0,tt.dark)))}if(e.id=50+pm,a([m,p,v+k*.019],()=>e.turned([m,p,v+k*.019],[0,0,k],o?[[0,.0165],[.006,.0165],[.0085,.0145],[.0165,.0162],[.0245,.013],[.028,0]]:[[0,.016],[.026,.012],[.028,0]],tt.iron,o?12:6)),n.ring){let y=o?20:10,w=Array.from({length:y+1},(S,c)=>{let E=c/y*Ic+xn/2;return[m+.046*Cr(E),p-.046+.006+.046*on(E),v+k*(.03-.012*(1-on(E)))]});a([m,p-.046,v+k*.03],()=>e.cord(w,S=>.0056+.0026*on(xn*S)**4,tt.iron,o?6:4,null,[0,0,1]))}else{let g=o?15:6,y=Array.from({length:g+1},(w,S)=>{let c=S/g,E=Ui(0,c-.8)/.2;return[m-.15*_a(c/.8,1)-.013*on(E*xn*.9),p+.01*on(c*xn)-.005*c-.016*(1-Cr(E*xn*.9)),v+k*(.034+.01*on(_a(1,c*2.2)*xn/2))]});a([m-.07,p,v+k*.04],()=>e.cord(y,w=>w<.001||w>.999?4e-4:.0118-.0052*w+.0022*on(xn*_a(1,w/.8))**2,tt.iron,o?8:5,w=>1+.16*Cr(2*w),[0,0,1]))}}let f=d-.003,x=p+.064;if(i("a",[r-.315,r-.031],[x-.0085,x+.0085],[f-.0085,f],{r:o?.0022:0,id:60+hm,kind:tt.iron,rows:2}),e.id=61,o){a([r-.315,x,d],()=>e.turned([r-.305,x,d],[0,0,-1],[[0,.017],[.0125,.017],[.0155,.013],[.0165,0]],tt.iron,12));let v=r-.165;a([v,x+.012,d-.008],()=>e.cord([[v,x-.024,d+.002],[v,x-.024,d-.012],[v,x-.016,d-.0185],[v,x+.032,d-.0185],[v,x+.04,d-.012],[v,x+.04,d+.002]],.0048,tt.iron,6,null,[1,0,0]))}}function g5(e,t,o){let n=qc[t.id],{W:r,solid:s,stock:a}=xm(e,t),i=-U0,d=n.hand[1]+.064;a("a",[-.055,r+.055],[-.052,-.0015],[-.118,t.side>0?.03:.034],{r:o?.008:.004,id:70,kind:tt.sill,rows:o?16:6,dip:o?.0085:.006}),o&&(e.id=71,a("y",[d-.038,d+.034],[r-.0275,r-.024],[i-.036,i-.004],{r:.001,id:71,kind:tt.iron,rows:1}),a("y",[d-.02,d-.009],[r-.04,r-.026],[i-.03,i-.003],{r:.002,id:71,kind:tt.iron,rows:1}),s([r-.038,d,i-.016],()=>e.cord([[r-.036,d-.014,i-.016],[r-.043,d-.008,i-.016],[r-.046,d+.006,i-.016]],h=>.0045-.0015*h,tt.iron,5,null,[0,0,1])));let u=Y0[t.id];e.shift=h=>h,Ef(e,u,t.side,o)}function gm(e,t,o){let n=Zr();t(n,e,!0);let r=n.index.length;t(n,e,!1);let s=n.geometry(),a=s.index.array,i=new Ee(a.slice(0,r),1),d=new Ee(a.slice(r),1);return s.setIndex(i),s.computeBoundingBox(),s.computeBoundingSphere(),{geometry:s,lod:{near:i,far:null,on:"near",fine:[{error:o,index:d}]}}}var y5=e=>gm(e,x5,.006),w5=e=>gm(e,g5,.006),b5=`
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
${zf}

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

`;function mm(e,t,o,n){let r=qc[e.id],[s,a]=vm(e),i=Y0[e.id],d=(p,f,x,v)=>({value:new At(p,f,x,v)}),u=new kt({name:o?"door "+e.id+" still":e.paint}),h={uDoorAt:d(e.x[0],e.y[0],e.hinge[1],e.side),uDoorSize:{value:new Ae(s,a)},uDoorLight:d(r.light.a,r.light.y,r.light.w,r.light.tall),uDoorHand:d(...r.hand,r.ring?1:0,r.ledge),uDoorStraps:{value:new Ae(...r.straps)},uDoorPale:{value:new Q(...r.pale)},uDoorDeep:{value:new Q(...r.deep)},uDoorLamp:{value:new Q(i.x,i.y,i.z)},uDoorMoves:n};u.onBeforeCompile=p=>{Object.assign(p.uniforms,h),p.vertexShader=`attribute vec3 made; attribute float own; uniform vec4 uDoorAt; uniform vec2 uDoorSize; uniform vec4 uDoorHand; uniform vec3 uDoorMoves; varying vec4 vDoor; varying vec3 vDoorP, vDoorN, vDoorEye;
vec3 drTurn(vec3 v,float a){ float s=sin(a),c=cos(a); return vec3(c*v.x-s*v.y,s*v.x+c*v.y,v.z); }
`+p.vertexShader.replace("#include <beginnormal_vertex>",`#include <beginnormal_vertex>
      float drPart=own<50.?0.:own<${pm}.?0.:own<${hm}.?1.:2.;
      float drAngle=drPart<.5?0.:drPart<1.5?uDoorMoves.y*(uDoorHand.z>.5?-.95:.50):uDoorMoves.y*.20;
      if(drPart>.5)objectNormal=drTurn(objectNormal,drAngle);`).replace("#include <begin_vertex>",`#include <begin_vertex>
      vDoorP=vec3(position.xy-uDoorAt.xy,(position.z-uDoorAt.z)*uDoorAt.w);
      if(drPart>.5){ vec2 c=uDoorAt.xy+(drPart<1.5?uDoorHand.xy:vec2(uDoorSize.x-.305,uDoorHand.y+.064)); transformed=vec3(c,0.)+drTurn(transformed-vec3(c,0.),drAngle); }
      vDoor=vec4(made,own-drPart*100.); vDoorN=objectNormal;
      vDoorEye=(cameraPosition-(modelMatrix*vec4(transformed,1.)).xyz)*mat3(modelMatrix);`),p.fragmentShader=oa+b5+p.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
      float drShine,drLit; vec3 drN=normalize(vDoorN+vec3(0.,0.,1e-5)); drN.z*=uDoorAt.w; vec3 drE=normalize(vDoorEye); drE.z*=uDoorAt.w;
      diffuseColor.rgb=doorPaint(vDoorP,vDoor,drN,drE,length(fwidth(vDoorP)),drShine,drLit);`)},u.customProgramCacheKey=()=>"the doors",t(u);let l=u.onBeforeCompile,m=u.customProgramCacheKey.bind(u);return u.onBeforeCompile=(p,f)=>{l(p,f),p.fragmentShader=p.fragmentShader.replace("#include <opaque_fragment>",`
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
      #include <opaque_fragment>`)},u.customProgramCacheKey=()=>m()+"-doors",u}function ym(e,t,o,n){let r={value:new Q},s=y5(t),a=w5(t);e.geometry.dispose(),e.geometry=s.geometry,e.material=mm(t,o,!1,r);let i=new Le(a.geometry,mm(t,o,!0,r));i.name="IQ_door_"+t.id;for(let[d,u]of[[e,s.lod],[i,a.lod]])Object.assign(d.userData,{lod:u,houseWarp:!0,keepPainted:!0,basic:d.material,doorMoves:r.value,doorHardware:d!==e}),d.receiveShadow=!0;return e.userData.beside=i,n.add(i),[e,i]}var{sin:Ss,cos:$i,PI:Gc,max:wm,sqrt:S5}=Math,Ms=2*Gc;function Sm(e){let t=[],o=e()*Ms,n=(s,a,i)=>{let d=S5(1-a*a);t.push([d*$i(s),a,d*Ss(s),i])};n(o,.93+.06*e(),.7+.14*e());let r=6+Math.floor(e()*2.99);for(let s=0;s<r;s++)n(o+(s+.7*(e()-.5))/r*Ms,-.04+.3*e(),.76+.22*e());for(let s=0;s<4;s++)n(o+.6+(s+.8*(e()-.5))/4*Ms,.46+.26*e(),.78+.13*e());for(let s=0;s<5;s++)n(e()*Ms,.05+.8*e(),.9+.06*e());return t}function M5(e,t,o,n,r=20){let s=0,a=0,i=0;for(let[d,u,h,l]of e){let m=wm(0,(d*t+u*o+h*n)/l);s+=m**r,m>a?(i=a,a=m):m>i&&(i=m)}return[s**(-1/r),wm(0,1-(a-i)/a/.1)]}var bm=-.42;function Mm(e,t,o,n,r,s){let a=(u,h,l)=>{let m=$i(h)*$i(u),p=Ss(h),f=$i(h)*Ss(u),[x,v]=M5(e,m,p,f),k=1+.012*Ss(9*m+5*p+e[0][3]*40)*Ss(7*f-8*p+e[1][3]*50);r(m*x*k,p*x*k,f*x*k,v,l)};for(let u=0;u<o;u++)for(let h=0;h<t;h++)a((h+u%2*.5)/t*Ms,bm+(Gc/2-bm)*u/o,u);a(0,Gc/2,o);for(let u=0;u+1<o;u++)for(let h=0;h<t;h++){let l=(h+1)%t,m=n+u*t;u%2?s.push(m+h,m+t+h,m+t+l,m+h,m+t+l,m+l):s.push(m+h,m+t+h,m+l,m+l,m+t+h,m+t+l)}let i=n+(o-1)*t,d=n+o*t;for(let u=0;u<t;u++)s.push(i+u,d,i+(u+1)%t)}var Em=`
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
`;var{sin:Vc,cos:Uc,PI:E5,hypot:Es,abs:$c}=Math,Ra=2*E5,wo=[10,-1],Aa={near:620,far:1e3,last:88,big:96},km=[[10.75,15.08,3.3],[-8.9,-18.1,2.6]],zm=9;function z5(e,t){if(km.some(([r,s,a])=>Es(e-r,t-s)<a))return 0;let o=e-wt.centre[0],n=t-wt.centre[1];return $c(o*wt.axis[0]+n*wt.axis[1])<3.4&&$c(n*wt.axis[0]-o*wt.axis[1])<.95?0:1}function Tm(e,t,o=()=>!1,n=!1,r=null){let s=7610,a=()=>{s=s+1831565813|0;let E=Math.imul(s^s>>>15,1|s);return E=E+Math.imul(E^E>>>7,61|E)^E,((E^E>>>14)>>>0)/4294967296},i=[],d=[],u=[],h=[],l=[],m=[],p=(E,z)=>{let M=e(E,z);return M??null},f=0,x=0;function v(E,z,M,T,A=.72,C=!1,B=!1){let L=p(E,z),R=a()*.3,H=.62+.28*a(),_=.56+.34*a(),D=(f*.618034+.21)%1,F=Sm(a);if(L===null||L<t-.34||L>t+.3||o(E,z,M)||!B&&!z5(E,z)||m.some(([X,J,N])=>Es(E-X,z-J)<A*(M+N)))return!1;if(m.push([E,z,M]),C)return f++,!0;let $=M>.115,Z=M>.06,K=$?n?20:34:Z?n?12:22:n?8:12,ne=$?n?8:13:Z?n?5:8:n?3:5,ee=Uc(T),I=Vc(T),re=i.length/3;return Mm(F,K,ne,re,(X,J,N,Y)=>{let O=M*X,j=M*H*N,q=E+ee*O-I*j,P=z+I*O+ee*j,W=L-(B?.28:.1)*M+M*_*(J+R*X*.5);i.push(q,W,P),d.push(M),u.push(D,Y),h.push(W-(p(q,P)??L))},l),f++,$&&x++,!0}let k=E=>{let z=Uc(E),M=Vc(E),T=12,A=12;for(;A<60;){let C=p(wo[0]+z*A,wo[1]+M*A);if(C===null||C<t)break;T=A,A+=.4}if(A>=60)return null;for(let C=0;C<9;C++){let B=(T+A)/2,L=p(wo[0]+z*B,wo[1]+M*B);L!==null&&L>=t?T=B:A=B}return[wo[0]+z*T,wo[1]+M*T]},b=r?[-1,1].map(E=>Math.atan2(r.z+E*3.1-wo[1],r.x+1.4-wo[0])):[],g=E=>b.slice(0,2).some(z=>$c(Math.atan2(Vc(E-z),Uc(E-z)))<.26);for(let E=0;E<zm;E++){let z=(E+.5+.62*(a()-.5))/zm*Ra;(!r||!g(z))&&b.push(z)}for(let E of b){let z=k(E),M=k(E+.015);if(!z||!M)continue;let T=Es(M[0]-z[0],M[1]-z[1])||1,A=[(M[0]-z[0])/T,(M[1]-z[1])/T],C=[A[1],-A[0]],B=Math.atan2(A[1],A[0]),L=(_,D)=>[z[0]+A[0]*_+C[0]*D,z[1]+A[1]*_+C[1]*D],R=.19+.09*a(),H=a()<.5?-1:1;if(v(...L(0,.1+.22*a()),R,B+.8*(a()-.5))){v(...L(H*R*(1.1+.3*a()),.04+.22*a()),R*(.62+.22*a()),B+1.4*(a()-.5)),v(...L(-H*R*(1.05+.4*a()),.2+.22*a()),R*(.4+.2*a()),a()*Ra),a()<.75&&v(...L(H*R*(1.9+.8*a()),.1+.4*a()),R*(.38+.22*a()),a()*Ra),a()<.6&&v(...L(-H*R*(2.6+1.6*a()),.28+.5*a()),R*(.45+.25*a()),a()*Ra);for(let _=0;_<9;_++){let D=(a()+a()+a()-1.5)*1.5;v(...L(D,.02+.6*a()),.022+.042*a()*a()+.012*a(),a()*Ra,.9,n&&_%2>0)}}}let y=(E,z)=>m.filter(([M,T])=>Es(E-M,z-T)<4),w=(E,z)=>y(E,z).length<13&&y(E,z).every(([M,T])=>y(M,T).length<14);for(let[E,z]of km){let M=Math.atan2(z-wo[1],E-wo[0]);for(let T=0;T<7;T++){let A=T%3?1:-1,C=A*(.75+1.7*a()*a()),B=k(M+C/20),L=.026+.03*a(),R=-.16+.46*a(),H=a()*Ra;if(B){let _=Es(B[0]-wo[0],B[1]-wo[1]),D=B[0]+(B[0]-wo[0])/_*R,F=B[1]+(B[1]-wo[1])/_*R;w(D,F)&&v(D,F,L,H,1.1,n&&T%2>0,!0)}}}let S=new Je;for(let[E,z,M]of[["position",i,3],["girth",d,1],["worn",u,2],["foot",h,1]])S.setAttribute(E,new $e(z,M));S.setIndex(l),S.computeVertexNormals();let c=new Le(S,new kt);return c.name="shore_stones",c.userData.stones=f,c.userData.boulders=x,c.userData.lain=m,k5(c.material,t),c}function k5(e,t){e.customProgramCacheKey=()=>"crag-small-pale",e.onBeforeCompile=o=>{o.vertexShader=`attribute float girth, foot; attribute vec2 worn; varying vec4 vCrag; varying vec3 vCragAt, vCragN;
`+o.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
      vCrag = vec4(worn.x, girth, worn.y, foot); vCragAt = position; vCragN = normal;
      { float away = distance(position, cameraPosition), last = mix(${(Aa.far/Aa.last).toFixed(2)}, ${(Aa.far/Aa.big).toFixed(2)}, smoothstep(.10, .20, girth)); transformed.y -= (girth * 1.1 + .03) * smoothstep(${Aa.near}., ${Aa.far}., away * max(1. / girth, last)); }`),o.fragmentShader=`varying vec4 vCrag; varying vec3 vCragAt, vCragN;
`+yf+Em+o.fragmentShader.replace("#include <color_fragment>",`
      diffuseColor.rgb = cragPaint(vCragAt, normalize(mix(normalize(vCragN), normalize(cross(dFdx(vCragAt), dFdy(vCragAt))), .62)), vCrag.xyz, vCragAt.y - (${t.toFixed(4)}), vCrag.w);`)}}function _m(e,t){let o=e.index,n=e.attributes.position;if(!o)return 0;let r=new Map,s=[],a=new Int32Array(n.count);for(let g=0;g<n.count;g++){let y=[n.getX(g),n.getY(g),n.getZ(g)],w=y.map(S=>Math.round(S*1e4)).join();r.has(w)||(r.set(w,s.length),s.push(y)),a[g]=r.get(w)}let i=s.length,d=(g,y)=>g<y?g*i+y:y*i+g,u=new Map;for(let g=0;g<o.count;g+=3)for(let y=0;y<3;y++){let w=a[o.getX(g+y)],S=a[o.getX(g+(y+1)%3)];w!==S&&u.set(d(w,S),(u.get(d(w,S))||0)+1)}let h=[...u].filter(([,g])=>g===1).map(([g])=>[Math.floor(g/i),g%i]),l=[...new Set(h.flat())],m=new Map;for(let[g,y]of h){let w=s[g],S=s[y].map((z,M)=>z-w[M]),c=Math.hypot(...S);if(c<2*.004)continue;let E=[];for(let z of l){let M=[s[z][0]-w[0],s[z][1]-w[1],s[z][2]-w[2]],T=(M[0]*S[0]+M[1]*S[1]+M[2]*S[2])/c/c;T*c<.004||(1-T)*c<.004||Math.hypot(M[0]-T*S[0],M[1]-T*S[1],M[2]-T*S[2])<.001&&E.push(z)}E.length&&m.set(d(g,y),E)}if(!m.size)return 0;let p=[],f=[...a],x=[],v=g=>s[f[g]],k=g=>{for(let y=0;y<3;y++){let w=g[y],S=g[(y+1)%3],c=g[(y+2)%3],E=v(w),z=v(S),M=m.get(d(f[w],f[S]))||m.get(g.cut?.[y]);if(!M)continue;let T=z.map(($,Z)=>$-E[Z]),A=T[0]**2+T[1]**2+T[2]**2,C=$=>((s[$][0]-E[0])*T[0]+(s[$][1]-E[1])*T[1]+(s[$][2]-E[2])*T[2])/A,B=M.map($=>[C($),$]).filter(([$])=>$>1e-4&&$<1-1e-4).sort(($,Z)=>$[0]-Z[0]);if(!B.length)continue;let[L,R]=B[B.length>>1],H=n.count+p.length,_=g.cut?.[y]??d(f[w],f[S]);p.push([w,S,L]),f.push(R);let D=[w,H,c],F=[H,S,c];D.cut=[_,void 0,g.cut?.[(y+2)%3]],F.cut=[_,g.cut?.[(y+1)%3],void 0],k(D),k(F);return}x.push(g[0],g[1],g[2])};for(let g=0;g<o.count;g+=3)k([o.getX(g),o.getX(g+1),o.getX(g+2)]);let b=n.count+p.length;for(let[g,y]of Object.entries(e.attributes)){let w=y.itemSize,S=new t(new y.array.constructor(b*w),w,y.normalized);for(let c=0;c<n.count;c++)for(let E=0;E<w;E++)S.setComponent(c,E,y.getComponent(c,E));p.forEach(([c,E,z],M)=>{let T=n.count+M;for(let A=0;A<w;A++)S.setComponent(T,A,g==="position"?s[f[T]][A]:S.getComponent(c,A)*(1-z)+S.getComponent(E,A)*z)}),e.setAttribute(g,S)}return e.setIndex(new t(new(b>65535?Uint32Array:Uint16Array)(x),1)),p.length}function Rm(e){let t=e.index,o=e.attributes.position;if(!t)return 0;let n=new Map,r=Int32Array.from({length:o.count},(h,l)=>l),s=h=>{for(;r[h]!==h;)h=r[h]=r[r[h]];return h};for(let h=0;h<o.count;h++){let l=[o.getX(h),o.getY(h),o.getZ(h)].map(m=>Math.round(m*1e3)).join();n.has(l)?r[s(h)]=s(n.get(l)):n.set(l,h)}for(let h=0;h<t.count;h+=3){let l=s(t.getX(h));r[s(t.getX(h+1))]=l,r[s(t.getX(h+2))]=l}let a=new Map;for(let h=0;h<t.count;h+=3){let l=s(t.getX(h)),m=a.get(l)||a.set(l,{n:0,lo:[1e9,1e9,1e9],hi:[-1e9,-1e9,-1e9]}).get(l);m.n++;for(let p=0;p<3;p++){let f=t.getX(h+p);[o.getX(f),o.getY(f),o.getZ(f)].forEach((x,v)=>{m.lo[v]=Math.min(m.lo[v],x),m.hi[v]=Math.max(m.hi[v],x)})}}let i=h=>{let l=a.get(h),[m,p,f]=l.hi.map((x,v)=>x-l.lo[v]);return l.n<=24&&m<.4&&f<.4&&m>.1&&f>.1&&p>4},d=[];for(let h=0;h<t.count;h+=3)i(s(t.getX(h)))||d.push(t.getX(h),t.getX(h+1),t.getX(h+2));let u=(t.count-d.length)/3;return u&&e.setIndex(new t.constructor(new t.array.constructor(d),1)),u}var Am={waterLevel:.02,polygon:[[-7.987894694399442,-22.549935341269553],[-7.9771248615490435,-22.70002537855673],[-7.956132778892359,-22.841797932956577],[-7.9154523742137695,-22.997999377431473],[-7.867172068752532,-23.131831141397704],[-7.828849046631001,-23.2164294842829],[-7.75160247476648,-23.35458339250706],[-7.641948295944461,-23.51343848504676],[-7.514208167223112,-23.64982440836896],[-7.336780399498208,-23.79168626844341],[-7.107035874805265,-23.949429633356683],[-7.078409245022858,-23.94180337429376],[-6.99611732992006,-23.680307416175722],[-6.972159842021256,-23.593489317509714],[-6.940715121485183,-23.44358450252468],[-6.92589407647665,-23.26455149443727],[-6.929736836264584,-23.168526754231056],[-6.942886506066648,-23.032273676371776],[-6.973367385879903,-22.868357359752338],[-7.001719549127445,-22.77114103295838],[-7.043137963754038,-22.65590984496234],[-7.0871245666938485,-22.557976906402487],[-7.173073877334716,-22.406881644748765],[-7.240863331073182,-22.306325083134613],[-7.3325329328049635,-22.195155241179748],[-7.388805444456387,-22.138347527698798],[-7.519572131189774,-22.02806122001669],[-7.8229065805350695,-21.796120778863962],[-7.845394800355291,-21.80435338801289],[-7.94134316677993,-22.177827766216243],[-7.9742718719461765,-22.335138472207138],[-7.987497899897865,-22.462030493944205]],center:[-7.456798273348511,-22.890403912711033]};var jc={center:[-1.7501424551010132,3.8930039405822754,-4.386573791503906],lit_srgb:[231,212,193],shade_srgb:[65,69,61],source_median_srgb:[241,236,227],changed_foot_faces:[0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31,32,33,34,35,36,37,38,39,40,41,42,43,44,45,46,47,48,49,50,51,52,53,54,55,56,57,58,59,60,61,62,63,64,65,66,67,68,69,70,71,72,73,74,75,76,77,78,79,80,81,82,83,84,85,86,87,88,89,90,91,92,93,94,95,96,97,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,114,115,116,117,118,119,120,121,122,123,124,125,126,127,128,129,130,131,132,133,134,135,136,137,138,139,140,141,142,143,144,145,146,147,148,149,150,151,152,153,154,155,156,157,158,159,160,161,162,163,164,165,166,167,168,169,2908,2909,2910,2911,2912,2913,2914,2915,2916,2917,2918,2919,2920,2921,2922,2923,2924,2925,2926,2927,2928,2929,2930,2931,2932,2933,2934,2935,2936,2937,2938,2939,2940,4063,4067,4068,4072,4073,4077,4223,4224,4225,4226,4227,4229,4230,4231,4234,4235,4236,4414,4415,19439,19440,19441],weathered_corners:[-4.984452296074341,-.7439188854702072,7.915547703925659,7.7821],texture_source:"reference/textures/facade/whole-house-oil-v171.png",rear_shade_srgb:[124,119,103],front_lit_srgb:[222,190,165],side_texture_strength:.22};var ji={materials:{WEB_HM_home_window_4:{reflection:.94,blur:1},WEB_HM_home_window_18:{reflection:1.02,blur:.92},WEB_HM_home_window_19:{reflection:.52,blur:1.25,interior:0},WEB_HM_home_window_20:{reflection:1.05,blur:.8,interior:0,frontDaylight:1,frontGlazing:1,sideCurtains:0},WEB_HM_home_window_21:{reflection:1.05,blur:.8,interior:0,frontDaylight:1,frontGlazing:1,sideCurtains:0},WEB_HM_home_window_22:{reflection:1.05,blur:.8,interior:0,roomVariation:.045,blindOpening:0,frontDaylight:1,frontGlazing:1,sideCurtains:0},WEB_HM_home_window_23:{reflection:1.05,blur:.8,interior:0,roomVariation:.045,blindOpening:0,frontDaylight:1,frontGlazing:1,sideCurtains:0},WEB_HM_home_window_24:{reflection:1.05,blur:1,frontGlazing:1,frontDaylight:0,interior:0,blindOpening:0,sideCurtains:0,roomVariation:0,lift:.6},WEB_HM_home_window_25:{reflection:.84,blur:1.45},WEB_HM_home_window_32:{reflection:1.05,blur:.8,interior:0,roomVariation:.045,blindOpening:0,frontDaylight:1,frontGlazing:1,sideCurtains:0},WEB_HM_home_window_33:{reflection:1.05,blur:.8,interior:0,roomVariation:.045,blindOpening:0,frontDaylight:1,frontGlazing:1,sideCurtains:0},WEB_HM_home_window_34:{reflection:1.05,blur:.8,interior:0,roomVariation:.045,blindOpening:0,frontDaylight:1,frontGlazing:1,sideCurtains:0},WEB_HM_home_window_35:{reflection:1.05,blur:.8,interior:.94,roomVariation:-.025,blindOpening:0,frontDaylight:1,frontGlazing:1,sideCurtains:1},WEB_HM_home_window_36:{reflection:1.05,blur:.8,interior:.94,roomVariation:.045,blindOpening:0,frontDaylight:1,frontGlazing:1,sideCurtains:1}},views:{original:{label:"Front upper left \u2014 closed curtains",eye:[1.3976149559020996,5.089506149291992,2.7602779865264893],target:[-.7384145855903625,5.089506149291992,.9640572667121887],fov:50},gathered:{label:"Front upper middle \u2014 closed curtains",eye:[4.105578891932964,5.188506126403809,-.45997825264930725],target:[1.969549410045147,5.188506126403809,-2.256199389696121],fov:50},closed:{label:"Front upper right \u2014 closed curtains",eye:[6.437035083770752,5.152506351470947,-3.2324986457824707],target:[4.3010053634643555,5.152506351470947,-5.028719902038574],fov:50},cafe:{label:"Front lower left \u2014 parted curtains",eye:[1.4343006610870361,3.1015024185180664,2.7166526317596436],target:[-.7017291188240051,3.1015024185180664,.9204317927360535],fov:50},swept:{label:"Front lower right \u2014 parted curtains",eye:[6.428346157073975,3.058502435684204,-3.2221665382385254],target:[4.292316436767578,3.058502435684204,-5.018387317657471],fov:50},roller:{label:"Rear upper left \u2014 roller",eye:[-8.710698127746582,5.148006439208984,-7.430671691894531],target:[-6.3545379638671875,5.148006439208984,-5.449339389801025],fov:50},roman:{label:"Rear upper right \u2014 roman",eye:[-5.94320011138916,5.148006439208984,-10.721724510192871],target:[-3.587040424346924,5.148006439208984,-8.740392684936523],fov:50},privacy:{label:"Small side window \u2014 privacy",eye:[-5.303554058074951,5.439507007598877,3.4764301776885986],target:[-4.0807085037231445,5.439507007598877,2.022246837615967],fov:50},attic:{label:"Attic window \u2014 centered",eye:[4.003900057220459,7.463011093139649,-11.229307524108886],target:[2.372250324630737,7.463011093139649,-9.288982740783691],fov:50}}};var Br={points:[[-5.089419841766357,-7.194624722003937],[-5.43648081715508,-7.290950428933904],[-5.748990816535627,-7.428363466648519],[-6.038466831910721,-7.593168058219567],[-6.316425855283091,-7.771668426718831],[-6.558851281868285,-8.02407998877454],[-6.7608025342595734,-8.366365001993307],[-6.978364302466784,-8.68938999367238],[-7.22227557895765,-8.97978026500778]],width:.48,door_shift_local_x:-.7634999960743412,moved_vertices:1336};var ue={about:"The Blender names the viewer depends on, by the role each plays. main.js reads them as M.* and carries no name of its own; tests/world-manifest.test.mjs checks every entry against web/island_world.glb, so a rename in Blender fails a test instead of the look.",nodes:{island:"WEB_island",meadow:"WEB_meadow",meadowTable:"WEB_meadow_table",house:"WEB_HM_home",tree:"WEB_HM_tree_og",water:"WEB_water"},materials:{housePaintRetint:"WEB_HM_home_paint_8",houseRearDoor:"WEB_HM_home_paint_9",houseRoofBoards:"WEB_HM_home_paint_0",houseRoofEdgeTrim:"WEB_HM_home_paint_39",houseSillFlowers:"WEB_HM_home_garden_37",doorStep:"WEB_HM_home_garden_27",chimneyFlue:"WEB_HM_home_paint_17",pier:"WEB_HM_shore_paint_1",boat:"WEB_HM_shore_paint_0",rope:"WEB_HM_shore_paint_2",ground:"WEB_island_mat",roofPaint1:"WEB_HM_home_paint_1",roofPaint2:"WEB_HM_home_paint_2"},pictures:{oak:"aged-oak",timber:"oil_EaveTimber"},prefixes:{housePart:"WEB_HM_home_",houseWindow:"WEB_HM_home_window_",housePlaster:"WEB_HM_home_plaster_",houseGarden:"WEB_HM_home_garden_",houseFlashing:"WEB_HM_home_flashing_",houseChimney:"WEB_HM_home_chimney_"},substrings:{house:"home",bench:"HM_bench",clothes:"clothes",bark:"IllustratedBark",leaf:"IllustratedLeaf",oil:"_Oil",petal:"petal"},optional:{about:"roles a world file may lack, the viewer handling both: the shipped crown's leaf cards leave the core with blender/scripts/remove_old_crown.py (V288; the grown tree's atlas is then web/tree-leaf-atlas.*)",substrings:["leaf"]}};var Ki=new URLSearchParams(location.search).has("embed")&&window.parent!==window,Lm=[],Hm=e=>{Lm.push(e)},Vt=e=>{for(let t of Lm)t(e);Ki&&window.parent.postMessage({isola:"v1",...e},location.origin)},H5={opening:!1};function Cm(e,t,o){return new Promise(n=>{let r=null,s=!1,a=()=>{clearTimeout(i),removeEventListener("message",d),n(r)},i=setTimeout(()=>{s||a()},2500);function d(u){u.origin!==location.origin||!u.data||(u.data.isola==="ack"?(s=!0,H5.opening=!!u.data.opening):u.data.isola==="go"&&(u.data.world instanceof Blob&&(r=u.data.world),a()))}addEventListener("message",d),Vt({type:"hello",glb:e,build:t,bytes:o})})}function Bm(e){let t=e.geometry,{position:o,uv:n}=t.attributes;if(n?.count!==288||o.count!==n.count)return null;let r=Array.from({length:32},()=>new Q),s=new Uint8Array(32),a=new Q,i=new Ee(new Float32Array(n.count*3),3);for(let f=0;f<n.count;f++){let x=Math.round(31*n.getX(f));if(x<0||x>31)return null;n.getY(f)<.99&&(r[x].add(a.fromBufferAttribute(o,f).applyMatrix4(e.matrixWorld)),s[x]++)}if(s.some(f=>f!==8))return null;let d=new Q(.006,0,.06),u=new Float32Array(32),h=new Q,l=0,m=0,p=0;for(let f=0;f<r.length;f++){let x=Math.max(0,(f-2)/29),v=4*x*(1-x);r[f].multiplyScalar(1/s[f]).addScaledVector(d,Yo.smoothstep(x,.9,1)),f&&(a.subVectors(r[f],r[f-1]),u[f]=u[f-1]+a.length(),a.normalize(),h.addScaledVector(a,x-m),l+=a.y*(v-p)),m=x,p=v}if(Math.abs(l)<.01)return null;for(let f=0;f<n.count;f++){let x=Math.round(31*n.getX(f));i.setXYZ(f,Math.max(0,(x-2)/29),u[x],n.getY(f))}return t.setAttribute("cord",i),{eye:r[2],sag:h.divideScalar(l),tie:d}}var Dm=`
  vLay=cord;
  float t=cord.x;
  vec3 shift=cross(spin,uEye-uBoatC)+vec3(0.,uBoatHeave,0.);
  if(t==0.) rB+=cross(spin,rB)+vec3(0.,uBoatHeave,0.);
  else {
    rB+=shift*(1.-t)+uTie*smoothstep(.9,1.,t);
    rB.y+=4.*t*(1.-t)*dot(uSag,shift);
  }
`,Pm=`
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
`;var{sin:La,cos:Xi,PI:zs,abs:Wo,min:Ut,max:_t,hypot:ks,floor:Xc,sign:C5}=Math,lt=(e,t,o)=>new Q(e,t,o),Wm={c:[-7.45679827,-22.89040391],axis:[.3278029,-.94474613]},B5=1,D5=2,Fm=3,P5=4,Nm=5,W5=6,Om=7,Im=8,qm=9,Gm=10,F5=[[[.026,-.117],[.125,-.1072],[.226,-.106],[.32,-.1045],[.402,-.074],[.464,-.012],[.4985,.1]],[[.026,-.117],[.123,-.1065],[.221,-.105],[.313,-.1015],[.3925,-.071],[.4535,-.011],[.4862,.1016]],[[.026,-.113],[.1175,-.102],[.21,-.099],[.2965,-.0905],[.3695,-.0555],[.424,.0035],[.458,.1075]],[[.025,-.1025],[.1075,-.09],[.192,-.0855],[.269,-.07],[.332,-.031],[.378,.0255],[.412,.118]],[[.025,-.087],[.0955,-.0715],[.1675,-.0595],[.231,-.034],[.2785,.0105],[.311,.067],[.346,.136]],[[.028,-.06],[.0775,-.0365],[.127,-.01],[.163,.027],[.19,.0675],[.214,.11],[.25,.1635]]],N5={1:[[.985,-.054],[1.046,-.024],[1.098,.016],[1.143,.064],[1.18,.118],[1.211,.18],[1.238,.262]],"-1":[[-1,-.054],[-1.062,-.026],[-1.114,.008],[-1.16,.05],[-1.202,.098],[-1.236,.15],[-1.274,.215]]},Ha=e=>e<=0?0:e>=12?13:e+.5,O5=[-1,...Array.from({length:11},(e,t)=>(t-5)*.19),1],Vm=(e,t,o,n,r)=>t+.5*r*(o-e+r*(2*e-5*t+4*o-n+r*(3*(t-o)+n-e))),_s=(e,t)=>{if(e<0){let n=_s(0,t),r=_s(1,t);return n.map((s,a)=>2*s-r[a])}if(e>12){let n=_s(12,t),r=_s(11,t);return n.map((s,a)=>2*s-r[a])}if(e===0||e===12){let n=N5[e?1:-1][t];return[n[0],.0175,n[1]]}let o=F5[Wo(e-6)][t];return[O5[e],o[0],o[1]]},I5=Array.from({length:7},(e,t)=>Array.from({length:15},(o,n)=>_s(n-1,t))),nn=(e,t)=>{let o=Ut(12.99999,_t(0,t*13)),n=Ut(11,_t(0,o<1.5?0:Xc(o-.5))),r=Ha(n),s=Ha(n+1),a=s-r,i=(o-r)/a,d=I5[e],u=(h,l)=>{let m=h?Ha(h)-Ha(h-1):1.5,p=h<12?Ha(h+1)-Ha(h):1.5,f=(d[h+1][l]-d[h][l])/m,x=(d[h+2][l]-d[h+1][l])/p;return(f*p+x*m)/(m+p)};return[0,1,2].map(h=>{let l=d[n+1][h],m=d[n+2][h],p=u(n,h)*a,f=u(n+1,h)*a,x=i*i,v=x*i;return(2*v-3*x+1)*l+(v-2*x+i)*p+(3*x-2*v)*m+(v-x)*f})},q5=(e,t)=>e<0?nn(0,t).map((o,n)=>2*o-nn(1,t)[n]):e>6?nn(6,t).map((o,n)=>2*o-nn(5,t)[n]):nn(e,t),Pn=(e,t)=>{let o=Ut(5,Xc(t)),n=t-o,r=[-1,0,1,2].map(s=>q5(o+s,e));return[0,1,2].map(s=>Vm(r[0][s],r[1][s],r[2][s],r[3][s],n))},Rs=(e,t)=>{let n=Pn(_t(0,e-.004),t),r=Pn(Ut(1,e+.004),t),s=Pn(e,_t(0,t-.05)),a=Pn(e,Ut(6,t+.05)),i=lt(r[0]-n[0],r[2]-n[2],r[1]-n[1]);return lt(a[0]-s[0],a[2]-s[2],a[1]-s[1]).cross(i).normalize().multiplyScalar(-1)},Kc=e=>{let t=0,o=1;for(let n=0;n<24;n++){let r=(t+o)/2;nn(4,r)[0]<e?t=r:o=r}return(t+o)/2},Dr=.027,Yi=(e,t,o=Dr)=>{let n=Pn(e,t),r=Rs(e,t);return lt(n[0]-r.x*o,n[2]-r.y*o,_t(.004,n[1]-r.z*o))},Ts=e=>{let t=0,o=1;for(let n=0;n<24;n++){let r=(t+o)/2;nn(6,r)[0]<e?t=r:o=r}return nn(6,(t+o)/2)},bo={x:.48,w:.05,y:.058,t:.0175};function Um(e=!1){let{put:t,index:o,mesh:n}=ea(lt(1,1,1),e,900),[r,s]=Wm.c,[a,i]=Wm.axis,d=(b,g)=>g?lt(b.x*a-b.z*i,b.y,b.x*i+b.z*a):lt(r+b.x*a-b.z*i,.02+b.y,s+b.x*i+b.z*a),u=(b,g,y,w,S)=>S?o.push(b,y,g,b,w,y):o.push(b,g,y,b,y,w),h=(b,g)=>b*20+g,l=(b,g,y=0)=>{let w=_t(0,Ut(1,(Ts(_t(-1.2,Ut(1.2,b)))[2]-g)/.2)),S=g<bo.y-.01?.3*_t(0,1-_t(0,Wo(Wo(b)-bo.x)-bo.w)/.07):0,c=.26*_t(0,Ut(1,(Wo(b)-.8)/.25));return _t(.25,1-.38*w-S-c*(.4+.6*w))},m=e?26:46,p=.0062;for(let b of[1,-1])for(let g=0;g<6;g++)for(let y of[0,1]){let w=e?[0,.5,1]:[0,.33,.67,1],S=[],c=y?[...w.map(E=>[E,-Dr-p*.8*(1-E),0]),[1,-Dr-p*.8,1]]:[[0,-.001,1],[0,p-.0014,1],...w.map(E=>[E+(E?0:.02),p*(1-E),0])];for(let[E,z,M]of c){let T=[];for(let A=0;A<=m;A++){let C=A/m,B=C,L=Ut(6,g+E),R=Pn(B,L),H=Rs(B,L),_=Ut(1,Ut(B,1-B)*14),D=y?z:z*_,F=lt(R[0]+H.x*D,R[2]+H.y*D,_t(y?.003:0,R[1]+H.z*D)),$=lt(0,1,0).addScaledVector(H,-H.y).normalize(),Z=y?M?$.clone():H.clone().multiplyScalar(-1):M?$.clone().multiplyScalar(-1).addScaledVector(H,.35):H.clone();Z.normalize(),F.z*=b,Z.z*=b;let K=R[0],ne=(E-.5)*2,ee=ks(...nn(g+1,B).map((I,re)=>I-nn(g,B)[re]))/2;T.push(t(d(F),d(Z,1),[K,ne*ee,M?1:0,h(y?D5:B5,g+(b<0?6:0))],[ee,1,1.2,y?l(K,R[2])*(M?.62:1):M?.5:1]))}S.push(T)}for(let E=0;E+1<S.length;E++){if(!y&&E===1)continue;let z=y&&E===S.length-2?b>0:b>0!=!!y;for(let M=0;M<m;M++)u(S[E][M],S[E+1][M],S[E+1][M+1],S[E][M+1],z)}}function f(b,g,y,w,S,{r:c=.004,caps:E=[1,1],shade:z=()=>1,h:M=null}={}){let T=e?1:2,A=4*(T+1),C=[],B=[];for(let F=0;F<=g;F++)B.push(y(F/g));let L=0,R=B.map(([F,$],Z)=>{let K=B[_t(0,Z-1)][0],ne=B[Ut(g,Z+1)][0],ee=ne.clone().sub(K).normalize(),I=$.clone().addScaledVector(ee,-$.dot(ee)).normalize();return[F,ee,I,ee.clone().cross(I)]}),H=B.reduce((F,$,Z)=>F+(Z?$[0].distanceTo(B[Z-1][0]):0),0),_=(F,$)=>{let[Z,K,ne,ee]=R[F],[I,re]=M?M(F/g):[w,S],X=[],J=Ut(c,I*.8,re*.8),N=$?J*.45:0;for(let Y=0;Y<4;Y++)for(let O=0;O<=T;O++){let j=(Y+O/T)*zs/2,q=[1,-1,-1,1][Y],P=[1,1,-1,-1][Y],W=Xi(j),G=La(j),te=q*(I-J-N)+W*J,ae=P*(re-J-N)+G*J,oe=Z.clone().addScaledVector(ne,te).addScaledVector(ee,ae),ie=ne.clone().multiplyScalar(W).addScaledVector(ee,G).addScaledVector(K,$*.8).normalize();X.push(t(d(oe),d(ie,1),[L-H/2,te,ae,b],[I,re,H/2,z(oe,ie)]))}return X},D=Ut(.0035,H/g*.3);for(let F=0;F<=g;F++)if(F&&(L+=B[F][0].distanceTo(B[F-1][0])),F===0&&E[0])C.push(_(0,-1)),R[0][0]=R[0][0].clone().addScaledVector(R[0][1],D),C.push(_(0,0));else if(F===g&&E[1]){let $=R[g][0].clone();R[g][0]=$.clone().addScaledVector(R[g][1],-D),C.push(_(g,0)),R[g][0]=$,C.push(_(g,1))}else C.push(_(F,0));for(let F=0;F+1<C.length;F++)for(let $=0;$<A;$++)u(C[F][$],C[F][($+1)%A],C[F+1][($+1)%A],C[F+1][$]);for(let F of[0,1])if(E[F]){let $=C[F?C.length-1:0],[Z,K]=R[F?g:0],ne=K.clone().multiplyScalar(F?1:-1),ee=t(d(Z),d(ne,1),[(F?1:-1)*H/2,0,0,b],[w,S,H/2,z(Z,ne)]);for(let I=0;I<A;I++)F?o.push(ee,$[I],$[(I+1)%A]):o.push(ee,$[(I+1)%A],$[I])}}let x=lt(0,0,1),v=lt(0,1,0);{let b=[[-1.293,.292],[-1.288,.24],[-1.27,.18],[-1.236,.092],[-1.18,.008],[-1.1,-.048],[-1,-.084],[-.86,-.112],[-.66,-.138],[-.44,-.158],[-.22,-.172],[0,-.178],[.22,-.172],[.44,-.158],[.66,-.138],[.84,-.114],[.96,-.092],[1.052,-.052],[1.128,.012],[1.194,.102],[1.24,.19],[1.272,.27],[1.29,.335],[1.3,.392]],g=b.length-1,y=c=>{let E=Ut(g-1e-6,c*g),z=Xc(E),M=E-z,T=C=>b[_t(0,Ut(g,C))];return[0,1].map(C=>Vm(T(z-1)[C],T(z)[C],T(z+1)[C],T(z+2)[C],M))},w=c=>.026+.012*_t(0,Ut(1,(Wo(c)-.8)/.3)),S=c=>{let E=y(_t(0,c-.01)),z=y(Ut(1,c+.01)),M=ks(z[0]-E[0],z[1]-E[1]);return[-(z[1]-E[1])/M,(z[0]-E[0])/M]};f(h(Om,0),e?40:70,c=>{let E=y(c),z=S(c),M=w(E[0]);return[lt(E[0]+z[0]*M,E[1]+z[1]*M,0),x]},.0175,.03,{r:.006,h:c=>[.0175+.002*_t(0,Wo(c-.5)*2-.93)/.07,w(y(c)[0])]});for(let c of[1,-1])f(h(Om,c>0?1:2),9,E=>{let z=c>0?1:0,M=E*5.9+.05,T=Pn(z,M);return[lt(T[0]-c*(.04-.006*E),T[2]+.012*(1-E),0),x]},.023,.016,{r:.004,shade:E=>l(E.x,E.y)})}[-.855,-.665,-.475,-.285,-.095,.095,.285,.475,.665,.855].forEach((b,g)=>{let y=Kc(b);f(h(Fm,g),e?18:30,w=>{let S=w*2-1,c=Wo(S)*5.88,E=Yi(y,c,Dr+.0085);if(c<.9){let z=Yi(y,.9,Dr+.0085);E.y=_t(E.y,z.y)}return E.z*=C5(S)||1,Wo(S)<.02&&(E.z=0),[E,lt(1,0,0)]},.0115,.0062,{r:.003,caps:[0,0],shade:w=>l(w.x,w.y)})}),[[0,.83],[.106,.7],[-.106,.69],[.212,.47],[-.212,.48]].forEach(([b,g],y)=>{let w=S=>-.0585+.078*S*S+.002*La(y*2.1);f(h(P5,y),e?6:12,S=>{let c=(S*2-1)*g;return[lt(c+.008*La(y*3),w(c),b*(1-.1*(c/g)**2)),x]},.048,.0065,{r:.0035,shade:(S,c)=>l(S.x,S.y+.03)*(c.y<-.3?.5:1)*(1-.22*_t(0,(Wo(S.z)-.2)/.06))})});for(let b of[1,-1])f(h(Fm,b>0?10:11),e?10:18,g=>{let y=(g*2-1)*.74,w=Kc(y),S=3,c=6;for(let z=0;z<18;z++){let M=(S+c)/2;Pn(w,M)[2]<.029?S=M:c=M}let E=Yi(w,S,Dr+.021);return E.y=.029,E.z*=b,[E,v]},.0125,.0065,{r:.003,shade:g=>l(g.x,g.y)});for(let b of[1,-1]){let g=Kc(b*bo.x),y=4,w=6;for(let c=0;c<18;c++){let E=(y+w)/2;Pn(g,E)[2]<bo.y?y=E:w=E}let S=Yi(g,y,Dr+.004).z;f(h(Im,b>0?1:0),12,c=>[lt(b*bo.x,bo.y+.003*Xi((c-.5)*zs),(c*2-1)*S),lt(1,0,0)],bo.w,bo.t,{r:.006,shade:(c,E)=>(E.y<-.3?.42:1)*(1-.34*_t(0,(Wo(c.z)-.28)/.13))});for(let c of[1,-1]){let E=Ts(b*bo.x);f(h(Im,2+(b>0?2:0)+(c>0?1:0)),6,z=>{let M=z*zs/2,T=E[2]-bo.y-.012;return[lt(b*bo.x,bo.y+bo.t+.004+T*(1-Xi(M))*.92,c*(S-.004-.07*(1-La(M))+.01*z)),lt(1,0,0)]},.0095,.009,{r:.003,h:z=>[.0095,.007+.009*La(z*zs)],shade:()=>.86})}}for(let b of[1,-1]){let g=(y,w,S)=>{let c=y,E=nn(6,c),z=Rs(c,5.9),M=ks(z.x,z.z)||1,T=lt(z.x/M,0,z.z/M);return lt(E[0]+T.x*w,E[2]+S,_t(.012,E[1]+T.z*w)*b)};f(h(Nm,b>0?0:1),e?30:54,y=>{let w=Rs(y,5.9),S=ks(w.x,w.z)||1;return[g(y,-.0145,.0275),lt(w.x/S,.12,b*w.z/S)]},.0295,.0265,{r:.007,shade:(y,w)=>{let S=w.z*b<-.3;return w.y<-.4?.5:S?.74:1}}),f(h(W5,b>0?0:1),e?30:54,y=>{let w=Rs(y,5.8),S=ks(w.x,w.z)||1;return[g(y,.0065,-.0165),lt(0,1,0).addScaledVector(lt(w.x/S,0,b*w.z/S),-.12)]},.0125,.0085,{r:.006,shade:(y,w)=>w.y<-.4?.72:1})}for(let[b,g,y]of[[1,.945,1.225],[-1,.93,1.262]]){let w=e?5:9,S=e?4:8,c=M=>_t(.003,Ts(b*M)[1]-.03),E=(M,T)=>Ts(b*M)[2]+.03+.008*(1-T*T),z=[];for(let M=0;M<=w;M++){let T=g+(y-g)*M/w,A=[];for(let C=0;C<=S;C++){let B=C/S*2-1,L=M===0?.035*(1-B*B):.035*(1-B*B)*(1-M/w)**2;A.push(t(d(lt(b*(T+L),E(T,B),B*c(T))),d(lt(0,1,.06*B).normalize(),1),[b*(T+L),B*c(T),0,h(qm,b>0?0:1)],[c(T),1,1.3,1-.3*_t(0,Wo(B)-.72)/.28]))}z.push(A)}for(let M=0;M<w;M++)for(let T=0;T<S;T++)u(z[M][T],z[M][T+1],z[M+1][T+1],z[M+1][T],b<0);f(h(qm,b>0?2:3),e?6:12,M=>{let T=M*2-1;return[lt(b*(g+.035*(1-T*T)),E(g,T)-.01,T*(c(g)+.006)),v]},.0125,.007,{r:.004,shade:(M,T)=>T.y<-.3?.5:.95})}for(let b of[1,-1]){let y=Ts(.15),w=y[2]+.054,S=b*(y[1]-.016);f(h(Nm,b>0?2:3),4,E=>[lt(.15+(E-.5)*.17,w+.0045,S),x],.023,.0085,{r:.005});let c=E=>{let z=(E-.5)*1.36*zs;return lt(.15+.024*La(z)*(1+.1*Wo(E-.5)*2),w+.052-.03*Xi(z),S)};f(h(Gm,0),e?9:16,E=>[c(E),x],.0052,.0046,{r:.0044}),f(h(Gm,1),2,E=>[lt(.15,w+.008+.016*E,S),x],.0064,.0064,{r:.006})}return n()}var $m=`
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
`;var ft={c:{value:new Q(0,.02,0)},axis:{value:new Ae(1,0)},level:{value:.02},heave:{value:0},roll:{value:0},pitch:{value:0},ready:!1};function jm(e,t={value:.02}){ft.level=t,e.then(o=>{ft.c.value.set(o.center[0],.02,o.center[1]);let n=0,r=[1,0];for(let s of o.polygon)for(let a of o.polygon){let i=a[0]-s[0],d=a[1]-s[1],u=i*i+d*d;u>n&&(n=u,r=[i,d])}ft.axis.value.set(r[0],r[1]).normalize(),ft.ready=!0}).catch(()=>{})}var Ca=e=>2*Math.PI/e;function Km(e,t=ft.level.value){ft.heave.value=t-.02+.02*Math.sin(e*Ca(4.3))+.008*Math.sin(e*Ca(3.1)+1.3),ft.roll.value=.021*Math.sin(e*Ca(4.7)+.7)+.009*Math.sin(e*Ca(3.3)),ft.pitch.value=.012*Math.sin(e*Ca(3.9)+2)+.005*Math.sin(e*Ca(5)+.4)}function Xm(e,t,o){t.updateWorldMatrix(!0,!1);let n=o&&Bm(t),r={value:t.matrixWorld.clone().invert()},s=e.onBeforeCompile;e.onBeforeCompile=a=>{s&&s.call(e,a),Object.assign(a.uniforms,{uBoatC:ft.c,uBoatAxis:ft.axis,uBoatHeave:ft.heave,uBoatRoll:ft.roll,uBoatPitch:ft.pitch,uBoatInv:r}),n&&Object.assign(a.uniforms,{uEye:{value:n.eye},uSag:{value:n.sag},uTie:{value:n.tie}}),o||(a.uniforms.uBoatSea=ft.level);let i=n?"varying vec3 vLay;":o?"":"varying vec4 vHull, vOak, vOakHalf;";a.vertexShader=i+(n?"attribute vec3 cord; uniform vec3 uEye,uSag,uTie;":o?"":"attribute vec4 oak, oakHalf; uniform float uBoatSea;")+`uniform vec3 uBoatC; uniform vec2 uBoatAxis; uniform float uBoatHeave, uBoatRoll, uBoatPitch; uniform mat4 uBoatInv;
`+a.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
      {
        vec3 wpB = (modelMatrix * vec4(transformed, 1.0)).xyz;
        vec3 rB = wpB - uBoatC;
        vec2 across=vec2(-uBoatAxis.y,uBoatAxis.x);
        vec3 spin=vec3(uBoatRoll*uBoatAxis+uBoatPitch*across,0.).xzy;
        ${n?Dm:o?`
          rB+=(cross(spin,rB)+vec3(0.,uBoatHeave,0.))*(1.-smoothstep(.9,2.4,length(rB.xz)));`:`
          vHull.xy=vec2(dot(rB.xz,uBoatAxis),dot(rB.xz,across));
          vHull.w=rB.y; vOak=oak; vOakHalf=oakHalf;
          rB+=cross(spin,rB)+vec3(0.,uBoatHeave,0.);
          vHull.z=rB.y+uBoatC.y-uBoatSea;
          transformedNormal+=cross(mat3(viewMatrix)*spin,transformedNormal);`}
        transformed = (uBoatInv * vec4(rB + uBoatC, 1.0)).xyz;
      }`),a.fragmentShader=i+(o?"":ta+$m)+a.fragmentShader.replace("#include <opaque_fragment>",(n?Pm:o?"":"outgoingLight=boatPaint(vOak,vOakHalf,vHull);")+`
#include <opaque_fragment>`)},e.customProgramCacheKey=()=>"boat-worn-"+(n?"mooring":o?"rope":"hull-v482")}var{sin:Wn,cos:Zi,PI:G5,abs:As,min:Ym,max:Zm}=Math,gn=(e,t,o)=>new Q(e,t,o),Yc=G5*2,Nn={s:[-2.735,2.7],t:.446,top:.342,thick:.058},yn={t:.335,w:.083,y:[.118,.283]},Fn={t:.372,w:.078,y:[.34,.418]},mr={r:.086,top:.876,foot:-1.25},Pr={r:.097,top:.868,tie:.735},Zc={s:.092,t:.052,foot:-1.15},_o={s:.128,w:.04,y:[.04,.116],t:.7},Qm=200,Qc=150,Jc=100,V5=()=>{let e=[],[t,o]=Nn.s,n=29,r=t,s=Array.from({length:n},(d,u)=>.15+.062*er(u+3)),a=Array.from({length:n-1},(d,u)=>.007+.01*er(u+71)),i=(o-t-a.reduce((d,u)=>d+u,0))/s.reduce((d,u)=>d+u,0);return s.forEach((d,u)=>{e.push({s:r+d*i/2,w:d*i/2,k:u}),r+=d*i+(a[u]||0)}),e};function Jm(e=!1){let{piece:t,bolt:o,put:n,index:r,mesh:s}=ea(gn(1,1,1),e,Qm),[a,i]=wt.centre,[d,u]=wt.axis,h=gn(d,0,u),l=gn(-u,0,d),m=gn(0,1,0),p=(g,y,w)=>gn(a+d*g-u*y,w,i+u*g+d*y),f=1;for(let g of[-1,1])t(f++,p(Nn.s[0]+.035,g*yn.t,(yn.y[0]+yn.y[1])/2),p(Nn.s[1]-.04,g*yn.t,(yn.y[0]+yn.y[1])/2),m,(yn.y[1]-yn.y[0])/2,yn.w,{rows:14,r:.012,dark:(y,w)=>y>.02?.62:w*g>0?.8:.92});f=10;for(let{s:g,w:y,k:w}of V5()){let S=z=>er(w*7+z)-.5,c=Nn.top-Nn.thick/2+.004*S(1),E=Nn.t;t(f++,p(g+.006*S(2),-E+.02*S(3),c+.003*S(4)),p(g-.006*S(2),E+.02*S(5),c-.003*S(4)),h,y,Nn.thick/2,{rows:9,r:.009,dark:(z,M,T,A)=>As(T)>E-.014?.5:(As(A)>.5?.5:1)*(M>0?.55:1)*(1-.3*Zm(0,Ym(1,(As(T)-.25)/.05)))})}f=50;for(let g of[-1,1]){let y=g<0?.42:-.36,w=(Fn.y[0]+Fn.y[1])/2;for(let[S,c]of[[Nn.s[0]-.012,y-.004],[y+.004,Nn.s[1]+.012]]){let E=er(f*3)-.5;t(f++,p(S,g*Fn.t+.006*E,w),p(c,g*Fn.t-.006*E,w+.003*E),l,Fn.w,(Fn.y[1]-Fn.y[0])/2,{rows:16,r:.013,dark:(M,T)=>T>.01?.66:1});let z=Math.round((c-S)/.85);for(let M=0;M<z;M++)o(p(S+(c-S)*(M+.5)/z+.05*(er(f*5+M)-.5),g*Fn.t,Fn.y[1]-6e-4),m,f*9+M-450)}}f=60;for(let g of[-1,1])for(let y of[-1,1])t(f++,p(g*wt.end[0],y*wt.end[1],Zc.foot),p(g*wt.end[0],y*wt.end[1],yn.y[0]+.004),h,Zc.s,Zc.t,{rows:6,r:.012,dark:(w,S,c)=>c>.52?.62:1});for(let g of[-1,1])t(f++,p(g*_o.s,-_o.t-.012*g,(_o.y[0]+_o.y[1])/2),p(g*_o.s,_o.t-.01*g,(_o.y[0]+_o.y[1])/2),h,_o.w,(_o.y[1]-_o.y[0])/2,{rows:9,r:.01,dark:(y,w,S)=>As(S)<.44?.52:1});let x=60;for(let g of[-1,1])for(let y of[-1,1])o(p(g*(_o.s+_o.w-4e-4),y*wt.middle,.078),h.clone().multiplyScalar(g),x++);f=Jc;let v=[[.01,-.006],[-.008,.01]];[-1,1].forEach((g,y)=>t(f++,p(0,g*wt.middle,mr.foot),p(v[y][0],g*wt.middle+v[y][1],mr.top-.02*y),h,mr.r,mr.r,{round:!0,taper:.045,rows:14,r:.014,dark:(w,S,c)=>{let E=(mr.foot+mr.top)/2+c;return E<.42&&E>.1&&S*g<0?.74:1}}));let[k,b]=wt.mooring;t(f++,p(k,b,mr.foot),p(k-.004,b+.006,Pr.top),h,Pr.r,Pr.r,{round:!0,taper:.03,rows:14,r:.016,dark:(g,y,w)=>{let S=(mr.foot+Pr.top)/2+w;return As(S-Pr.tie+.03)<.075?.66:1}});{let y=e?40:76,w=e?5:8,S=Pr.r*.985+.0135*.82,c=2.62,E=Math.atan2(.48-b,2.645-k),z=[],M=0,T=null,A=null;for(let L=0;L<=y;L++){let R=L/y,H=E-R*c*Yc,_=gn(k+Zi(H)*(S+.004*Wn(R*40)),b+Wn(H)*(S+.004*Wn(R*40)),Pr.tie-.003-R*c*.0135*1.92+.004*Wn(H*2+1));z.push(_)}{let L=z[y],R=E-c*Yc,H=gn(Zi(R),Wn(R),0),_=gn(Wn(R),-Zi(R),0);for(let D=1;D<=10;D++){let F=D/10;z.push(L.clone().addScaledVector(H,.016*Wn(F*2.4)).addScaledVector(_,.04*Wn(F*1.6)).add(gn(0,0,-.19*F*(.45+.55*F))))}}let C=[];z.forEach((L,R)=>{let H=p(L.x,L.y,L.z),_=z[Ym(R+1,z.length-1)],D=z[Zm(R-1,0)],F=p(_.x,_.y,_.z).sub(p(D.x,D.y,D.z)).normalize(),$=gn(0,0,0);A=(A||m.clone()).addScaledVector(F,-(A||m).dot(F)).normalize(),$.crossVectors(F,A),T&&(M+=H.distanceTo(T)),T=H;let Z=R===z.length-1,K=R>z.length-3?1.22:1;for(let ne=0;ne<w;ne++){let ee=ne/w*Yc,I=A.clone().multiplyScalar(Zi(ee)).addScaledVector($,Wn(ee));C.push(n(H.clone().addScaledVector(I,.0135*(Z?.55:K)),I,[M,ee,0,Qc],[.0135,.0135,1,R<y?.86:1]))}});for(let L=0;L+1<z.length;L++)for(let R=0;R<w;R++){let H=C[L*w+R],_=C[L*w+(R+1)%w],D=C[(L+1)*w+R],F=C[(L+1)*w+(R+1)%w];r.push(H,_,D,_,F,D)}let B=(z.length-1)*w;for(let L=1;L+1<w;L++)r.push(C[B],C[B+L+1],C[B+L])}return s()}var U5=`
vec3 pierWood(vec4 o,vec4 h,vec3 n,vec3 at,float sea){
  float id=floor(o.w+.5),px=length(fwidth(o.xyz)),near=1.-smoothstep(.0012,.0060,px),shade=mix(.30,1.,smoothstep(.2,1.,h.w));
  if(id>${Qm-.5}){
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
`;function e2(e,t){let o=e.onBeforeCompile;e.onBeforeCompile=n=>{o.call(e,n),n.uniforms.uPierSea=t,n.vertexShader=`attribute vec4 oak, oakHalf; varying vec4 vOak, vOakHalf;
`+n.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vOak=oak; vOakHalf=oakHalf;`),n.fragmentShader=`uniform float uPierSea; varying vec4 vOak, vOakHalf;
`+Y1+ta+U5+n.fragmentShader.replace("#include <opaque_fragment>",`outgoingLight=pierWood(vOak,vOakHalf,vSceneNormal,vSceneWorld,uPierSea);
#include <opaque_fragment>`)},e.customProgramCacheKey=()=>"pier-round"}function t2(e,t){let{geometry:o}=e,{position:n,normal:r}=o.attributes;e.updateWorldMatrix(!0,!1);let s=e.matrixWorld.elements;if(Math.abs(s[1])+Math.abs(s[9])+Math.abs(s[4])+Math.abs(s[6])>.001||s[5]<=0)return;let a=1.538,i=.31,d=a+i,u=0;for(let h=0;h<n.count;h++){let l=n.getY(h)*s[5]+s[13];if(l>d||l<a-.002)continue;let m=n.getX(h)*s[0]+n.getZ(h)*s[8]+s[12],p=n.getX(h)*s[2]+n.getZ(h)*s[10]+s[14],f=a-t(m,p)+.045;if(!(f<=0||f>.61)){if(n.setY(h,n.getY(h)-f*(d-l)/(i*s[5])),r){let x=r.getX(h),v=r.getY(h)/(1+f/i),k=r.getZ(h),b=1/Math.max(1e-4,Math.sqrt(x*x+v*v+k*k));r.setXYZ(h,x*b,v*b,k*b)}u++}}return u&&(n.needsUpdate=!0,r&&(r.needsUpdate=!0),o.boundingBox=null,o.computeBoundingSphere()),u}function o2(e,t,o,n,r,s){let a=e.position,i=e._root3q,d=n.elements,u=a.array,h=i.array;if(!(u instanceof Int16Array&&a.normalized&&h instanceof Int16Array))return()=>null;let l=a.isInterleavedBufferAttribute?a.data.stride:a.itemSize,m=a.offset||0,p=o.x/32767,f=o.y/32767,x=o.z/32767,v=d[0]/32767,k=d[5]/32767,b=d[10]/32767,g=r<=2.04?[2.04]:[1,4,8];function y(w,S,c,E,z,M,T){for(let A=w;A<S;A++){let C=t[A],B=t[A+1];if(C===B)continue;let L=h[C*4+3]*(8/32767);if(!L)continue;let R=d[12]+h[C*4]*v,H=d[13]+h[C*4+1]*k,_=d[14]+h[C*4+2]*b,D=(h[4*C]+32768>>11)*32+(h[4*C+2]+32768>>11),F=c[D];if(!F){F=new Float64Array(2+g.length*4);for(let X=0;X<F.length;X+=2)F[X]=1/0,F[X+1]=-1/0;c[D]=F,F.number=E.push(F)-1}T[A-w]=F.number,z[0]=Math.min(z[0],R),z[2]=Math.min(z[2],_),M[0]=Math.max(M[0],R),M[2]=Math.max(M[2],_);let $=0,Z=0,K=0,ne=0,ee=0,I=0;for(let X=C*l+m,J=B*l+m;X<J;X+=l){let N=u[X],Y=u[X+2];$=Math.min($,N),Z=Math.max(Z,N),K=Math.min(K,Y),ne=Math.max(ne,Y);let O=u[X+1];ee=Math.min(ee,O),I=Math.max(I,O)}let re=f*Math.min(1,L);F[0]=Math.min(F[0],H+ee*re),F[1]=Math.max(F[1],H+I*re);for(let X=0;X<g.length;X++){let J=Math.min(L,g[X]),N=2+X*4;F[N]=Math.min(F[N],R+$*p*J),F[N+1]=Math.max(F[N+1],R+Z*p*J),F[N+2]=Math.min(F[N+2],_+K*x*J),F[N+3]=Math.max(F[N+3],_+ne*x*J)}}}return(w,S)=>{let c=[],E=g.map(()=>[]),z=[1/0,0,1/0],M=[-1/0,0,-1/0],T=new Uint16Array(S-w);y(w,S,[],c,z,M,T);for(let A of c)for(let C=0;C<g.length;C++){let B=new dt,L=2+C*4;B.min.set(A[L]-.39,A[0]-.19,A[L+2]-.39),B.max.set(A[L+1]+.39,A[1]+.02,A[L+3]+.39),E[C].push(B)}return{min:z,max:M,groups:E,knobs:s,tileOf:T}}}var n2={path_shale:.08,path_grass:.07,rod_fittings:.08},Ls=[],el=new Mo;function r2(e){return Ls.length=0,e.traverse(t=>{t.isMesh&&n2[t.name]&&Ls.push(t)}),Ls}function $5(e,t,o){let n=e.geometry;return n.boundingSphere||n.computeBoundingSphere(),el.copy(n.boundingSphere).applyMatrix4(e.matrixWorld),el.center.distanceTo(t)-el.radius>n2[e.name]*o}function a2(e,t,o,n=()=>null,r=()=>[],s=null,a=()=>null,i=()=>null){let d=new We,u=new ao,h=[],l=new We,m=new ao,p=new Q,f=new Ae,x=0,v=[];function k(E,z,M,T){let A=v[x-1]||={at:new We().makeScale(0,0,0),look:null,block:null,bank:null,n:0};return z&&A.look&&A.at.equals(E)&&A.block===M&&A.bank===T&&(!M||M.solid)||(A.n++,A.at.copy(E),A.look=z,A.block=M,A.bank=T),A.n}let b=mi(new We);function g(){for(;h.length;)h.pop().isolaOccluded=!1}function y(E,z=!1){if(s)for(let M of s.bodies)M.mesh.isolaRanges=!z&&E>0&&M.shown?.[E-1]||null;for(let M of t)M.mesh.isolaRanges=E>0&&M.runs?.[E-1]?.live?M.runs[E-1]:null}let w=e.onBeforeRender,S=e.onAfterShadows,c=e.onAfterRender;return e.onBeforeRender=function(E,z,M){w.apply(this,arguments),x++;let T=o.bladeView!==!1&&!o.lodRangeOff&&M.isPerspectiveCamera&&!M.isArrayCamera;T&&u.setFromProjectionMatrix(d.multiplyMatrices(M.projectionMatrix,M.matrixWorldInverse));let A=T&&o.houseHides!==!1?n(M):null,C=T&&o.bankHides!==!1?i(M):null,B=C?A?{hides:_=>C.hides(_)||A.hides(_)}:C:A,L=T&&s?a(M):null,R=k(d,T,A,C);for(let _ of t){let{mesh:D,c:F,width:$}=_;if(!F.cells)continue;let Z=(_.runs||=[])[x-1]||={starts:new Int32Array(F.cells.first.length),counts:new Int32Array(F.cells.first.length),count:0,live:!1};if(Z.live=!o.lodRangeOff,!Z.live||!D.visible||D.isolaOccluded)continue;let K=F.cells.groups[$];(Z.sight!==R||Z.boxes!==K||Z.culled!==D.frustumCulled||!Hf(Z.pass,_.pass))&&(Cf(_,K,T&&D.frustumCulled?u:null,D.frustumCulled?B:null,Z),Z.sight=R,Z.boxes=K,Z.culled=D.frustumCulled,Z.pass=_.pass),!Z.count&&T&&D.frustumCulled&&(D.isolaOccluded=!0,h.push(D))}let H=null;if(s)for(let _ of s.bodies){let{mesh:D}=_,F=_.shown||=[];T&&_.frame&&_.frame!==H&&(H=_.frame,m.setFromProjectionMatrix(l.copy(_.frame).invert().premultiply(d)),E?.getDrawingBufferSize&&o.roomLevels!==!1?(p.setFromMatrixPosition(M.matrixWorld).applyMatrix4(_.frame),p.grain=Df.px/(.5*M.projectionMatrix.elements[5]*E.getDrawingBufferSize(f).y)):p.grain=0),T&&D.userData.early&&D.visible&&D.onBeforeRender(E,z,M);let $=T&&o.bodyRuns!==!1&&D.visible&&!D.isolaOccluded?s.pass(_,x-1,_.frame?m:u,_.indoors?L:_.house&&A?.solid?o.houseSelf===!1?null:A.self||null:A,_.frame?p:null,L||A&&!A.solid?0:R):null;F[x-1]=$,$&&!$.count&&(D.isolaOccluded=!0,h.push(D))}if(T&&Ls.length&&E?.getDrawingBufferSize&&o.faint!==!1){p.setFromMatrixPosition(M.matrixWorld);let _=.5*Math.abs(M.projectionMatrix.elements[5])*(E.getRenderTarget()?.height||E.getDrawingBufferSize(f).y);for(let D of Ls)D.visible&&!D.isolaOccluded&&$5(D,p,_)&&(D.isolaOccluded=!0,h.push(D))}if(A?.solid)for(let{mesh:_,drift:D}of r())_.visible&&!_.isolaOccluded&&_.geometry.boundingBox&&A.hides(b.local(_,D))&&(_.isolaOccluded=!0,h.push(_));y(x,!0)},e.onAfterShadows=function(){g(),y(x),S&&S.apply(this,arguments)},e.onAfterRender=function(){c&&c.apply(this,arguments),x=Math.max(0,x-1),y(x)},()=>{g(),x=0,y(0)}}function Qi(e){let t=Object.entries(e.attributes),o=e.attributes.position?.count||0;if(e.index||o<6||e.groups.length||Object.keys(e.morphAttributes).length||t.some(([,u])=>u.isInterleavedBufferAttribute||u.isInstancedBufferAttribute||u.isGLBufferAttribute||!u.array||u.count!==o))return e;let n=t.map(([,u])=>({bytes:new Uint8Array(u.array.buffer,u.array.byteOffset,u.array.byteLength),size:u.itemSize*u.array.BYTES_PER_ELEMENT})),r=new Int32Array(2**Math.ceil(Math.log2(o*2))).fill(-1),s=r.length-1,a=new(o>65535?Uint32Array:Uint16Array)(o),i=[],d=(u,h)=>{for(let{bytes:l,size:m}of n)for(let p=0,f=u*m,x=h*m;p<m;p++)if(l[f+p]!==l[x+p])return!1;return!0};for(let u=0;u<o;u++){let h=2166136261;for(let{bytes:m,size:p}of n)for(let f=u*p,x=f+p;f<x;f++)h=Math.imul(h^m[f],16777619);let l=(h^h>>>15)&s;for(;r[l]>=0&&!d(u,i[r[l]]);)l=l+1&s;r[l]<0&&(r[l]=i.length,i.push(u)),a[u]=r[l]}if(i.length>o*.9)return e;for(let[u,h]of t){let l=new h.array.constructor(i.length*h.itemSize);i.forEach((m,p)=>l.set(h.array.subarray(m*h.itemSize,(m+1)*h.itemSize),p*h.itemSize)),e.setAttribute(u,new Ee(l,h.itemSize,h.normalized))}return e.setIndex(new Ee(a,1)),e}var Hs=-3.52,s2=.812,Ji=.28,j5=.015,{abs:K5,floor:i2,max:X5,min:c2,round:l2}=Math;function Y5(e){let t=xt.x[0]+.12,o=xt.x[1]-.12,n=c2(Hs-xt.z[0],xt.z[1]-Hs)-.12,r=l2((o-t)/Ji),s=l2((n-.06)/Ji),a=new Q,i=[],d=[],u=[0,1].map(()=>new Float32Array((r+1)*(s+1)).fill(1/0));for(let[h,l]of e)for(let m=0;m<h.count;m++){a.fromBufferAttribute(h,m).applyMatrix4(l);let p=K5(a.z-Hs),f=i2((a.x-t)/Ji),x=i2((p-.06)/Ji),v=a.y+s2*p,k=u[a.z>Hs?1:0];for(let b of[f,f+1])for(let g of[x,x+1])b>=0&&b<=r&&g>=0&&g<=s&&(k[g*(r+1)+b]=c2(k[g*(r+1)+b],v))}return u.forEach((h,l)=>{let m=i.length/3,p=0;for(let f of h)f<1/0&&(p=X5(p,f));if(p)for(let f=0;f<=s;f++)for(let x=0;x<=r;x++){let v=h[f*(r+1)+x],k=.06+(n-.06)*f/s;if(i.push(t+(o-t)*x/r,(v<1/0?v:p-.25)-s2*k-j5,Hs+(l?k:-k)),x&&f){let b=m+f*(r+1)+x;d.push(b,b-1,b-r-1,b-1,b-r-2,b-r-1)}}}),{pos:i,index:d}}function f2(e,t,o){let n=new We().copy(o.matrixWorld).invert(),r=[];e.traverse(u=>{let h=u.material?.name,l=u.isMesh&&u.geometry.attributes.position;l&&(h===t.materials.roofPaint1||h===t.materials.roofPaint2)&&(l.array||l.data?.array)&&(u.updateWorldMatrix(!0,!1),r.push([l,n.clone().multiply(u.matrixWorld)]))});let{pos:s,index:a}=Y5(r);if(!a.length)return null;let i=new Je;i.setAttribute("position",new $e(s,3)),i.setAttribute("normal",new $e(s.map((u,h)=>h%3===1?1:0),3)),i.setIndex(a);let d=new Le(i,new kt({color:3809557,side:Ze}));return d.name="The boards under the tiles",d.userData.houseWarp=d.userData.keepPainted=!0,o.add(d),d}var Z5=({planes:e},{min:t,max:o})=>!!e&&e.every(({normal:{x:n,y:r,z:s},constant:a})=>n*(n>0?t.x:o.x)+r*(r>0?t.y:o.y)+s*(s>0?t.z:o.z)+a>=1e-6),tl=128,p2=2400,u2=2;function Q5(e,t=p2){let o=e.geometry,n=o?.attributes.position,r=e.material;return!!(e.isMesh&&!e.isSkinnedMesh&&!e.isInstancedMesh&&!e.isBatchedMesh&&!o.isInstancedBufferGeometry&&e.frustumCulled&&!Array.isArray(r)&&!o.groups.length&&!o.morphAttributes.position&&!o.userData.dynamic&&!e.userData.dynamic&&n&&!n.isGLBufferAttribute&&(n.isInterleavedBufferAttribute?n.data.array:n.array)&&(!o.index||o.index.array)&&(o.index?o.index.count:n.count)>=t*3)}var J5=new We;function d2(e,t,o,n=e.geometry.attributes.position,r=null){let s=(r?J5.multiplyMatrices(r,e.matrixWorld):e.matrixWorld).elements,a=t?t.length:n.count,i=n.isInterleavedBufferAttribute?n.data.array:n.array,d=n.isInterleavedBufferAttribute?n.data.stride:n.itemSize,u=n.offset||0,h=n.normalized?i instanceof Int16Array?1/32767:i instanceof Uint16Array?1/65535:i instanceof Int8Array?1/127:1/255:1,l=[];for(let m=0;m<a;m+=tl*3){let p=new dt,{min:f,max:x}=p;for(let v=m,k=Math.min(a,m+tl*3);v<k;v++){let b=(t?t[v]:v)*d+u,g=i[b]*h,y=i[b+1]*h,w=i[b+2]*h,S=s[0]*g+s[4]*y+s[8]*w+s[12],c=s[1]*g+s[5]*y+s[9]*w+s[13],E=s[2]*g+s[6]*y+s[10]*w+s[14];S<f.x&&(f.x=S),S>x.x&&(x.x=S),c<f.y&&(f.y=c),c>x.y&&(x.y=c),E<f.z&&(f.z=E),E>x.z&&(x.z=E)}l.push(p.expandByScalar(o))}return l}function h2(){let e=[],t=new WeakSet,o=[],n={};function r(l,m=.02,p=!1){if(t.has(l)||!Q5(l,p||l.userData.houseWarp?1:p2))return null;t.add(l),l.updateWorldMatrix(!0,!1);let f=l.geometry,x=new Map,v=l.matrixWorld.clone(),k=p?.isMatrix4?o.find(g=>g.equals(p))||o[o.push(p.clone())-1]:null;for(let g of new Set([f.index,l.userData.lod?.near,l.userData.lod?.far,...(l.userData.lod?.fine||[]).map(y=>y.index)])){if(g===void 0||g&&!g.array)continue;let y=d2(l,g?g.array:null,m,void 0,k),w=new dt;for(let S of y)w.union(S),k&&(S.room=!0,S.slack=Math.max(0,m-.02));x.set(g||n,{boxes:y,all:w,bytes:g?g.array.BYTES_PER_ELEMENT:1,count:g?g.count:f.attributes.position.count})}let b={mesh:l,g:f,at:v,levels:x,runs:[],stray:m,indoors:!!p,frame:k,house:!!l.userData.houseWarp,own:l.onBeforeRender!==Xr.prototype.onBeforeRender&&!l.userData.early,most:Math.max(...[...x.values()].map(g=>g.boxes.length))};return e.push(b),b}function s(l,m=null){let p=e.find(k=>k.mesh===l),f=l.userData.lod,x=l.geometry.attributes.position;if(!p||!f||!p.at.equals(l.matrixWorld))return;let v=m?{array:m,itemSize:3,count:m.length/3}:x;if(v.isInterleavedBufferAttribute?v.data.array:v.array){for(let k of[f.near,f.far,...(f.fine||[]).map(b=>b.index)])if(k?.array&&!p.levels.has(k)){let b=d2(l,k.array,p.stray,v,p.frame),g=new dt;for(let y of b)g.union(y),p.frame&&(y.room=!0,y.slack=Math.max(0,p.stray-.02));p.levels.set(k,{boxes:b,all:g,bytes:k.array.BYTES_PER_ELEMENT,count:k.count}),b.length>p.most&&(p.most=b.length,p.runs.length=0)}}}function a(l,m,{whole:p,ranges:f,boxes:x,levels:v},k){let b=e.find(w=>w.mesh===l);if(!b||!b.frame||b.own||!b.levels.has(l.geometry.index))return!1;let g=[],y=new dt;for(let w=0;w<x.length;w+=6){let S=new dt;S.min.fromArray(x,w),S.max.fromArray(x,w+3),S.expandByScalar(b.stray),S.room=!0,S.slack=Math.max(0,b.stray-.02),g.push(S),y.union(S)}return b.levels.set(m,{boxes:g,all:y,bytes:m.array.BYTES_PER_ELEMENT,count:p,ranges:f,levels:v,errors:k}),g.length>b.most&&(b.most=g.length,b.runs.length=0),l.geometry.setIndex(m),l.geometry.setDrawRange(0,p),!0}let i={starts:new Int32Array(1),counts:new Int32Array(1),count:0,drawn:0};function d(l,m,p,f,x=null,v=0){let{mesh:k,g:b,at:g}=l,y=k.geometry===b?l.levels.get(b.index||n):null;if(!y||!k.frustumCulled||!g.equals(k.matrixWorld))return null;let{count:w}=y,S=l.runs[m]||={starts:new Int32Array(l.most),counts:new Int32Array(l.most),count:0,drawn:0},c=Math.max(0,b.drawRange.start),E=Math.min(w,c+b.drawRange.count),z=x?x.grain:0;return v&&S.sight===v&&S.level===y&&S.block===f&&S.grain===z&&S.from===c&&S.upto===E?S.said:(S.sight=v,S.level=y,S.block=f,S.grain=z,S.from=c,S.upto=E,S.said=u(l,y,S,p,f,x,c,E))}function u(l,m,p,f,x,v,k,b){let{boxes:g,bytes:y}=m;if(p.count=p.drawn=0,!f.intersectsBox(m.all))return p;let w=Z5(f,m.all);if(x?.apart?.(m.all)&&(x=null),l.own)return g.some(M=>(w||f.intersectsBox(M))&&!(x&&x.hides(M)))?null:i;if(m.ranges){let{ranges:M,levels:T,errors:A}=m,C=0,B=-1;for(let L=0;L<g.length;L++){let R=g[L];if(!(w||f.intersectsBox(R))||x&&x.hides(R))continue;let H=0;if(v){let F=Math.max(R.min.x-v.x,0,v.x-R.max.x),$=Math.max(R.min.y-v.y,0,v.y-R.max.y),Z=Math.max(R.min.z-v.z,0,v.z-R.max.z),K=Math.sqrt(F*F+$*$+Z*Z)*v.grain;for(;H<A.length&&A[H]<=K;)H++}let _=M[(L*T+H)*2],D=M[(L*T+H)*2+1];D&&(_===B?p.counts[C-1]+=D:(p.starts[C]=_*y,p.counts[C++]=D),B=_+D,p.drawn+=D)}return p.count=C,p}let S=tl*3,c=0,E=-u2-2,z=0;for(let M=Math.floor(k/S),T=Math.min(g.length,Math.ceil(b/S));M<T;M++){if(!(w||f.intersectsBox(g[M]))||x&&x.hides(g[M]))continue;let A=Math.max(k,M*S),C=Math.min(b,(M+1)*S);c&&M-E<=u2+1?p.counts[c-1]+=C-z:(p.starts[c]=A*y,p.counts[c++]=C-A),E=M,z=C}p.count=c;for(let M=0;M<c;M++)p.drawn+=p.counts[M];return p}return{add:r,boxesNow:l=>e.find(p=>p.mesh===l&&!p.frame)?.levels.get(l.geometry.index||n)?.boxes||null,has:l=>e.some(m=>m.mesh===l),levelsOf:s,graded:a,pass:d,bodies:e}}var m2={"Kitchen wildflowers":.6,path_shale:.3,"The log store":.05,"The garden tools":.05,"The boat gear":.05,path_grass:1,wall_grass:1,front_border:1};function Cs(e,t){if(!e.isMesh)return 0;if(e.name.startsWith("seedheads_")||e.name.startsWith("reedbed_"))return 1;if(m2[e.name])return m2[e.name];let o=e.material?.name||"";return e.userData.houseWarp?.22:o===t.materials.pier||o==="WEB_island_mat"?.15:0}var{abs:e0,atan2:t0,ceil:v2,cos:ol,floor:Bs,max:Ds,min:ex,PI:nl,sin:rl,sqrt:x2}=Math,o0=(e,t)=>x2(e*e+t*t),Ro=300,Ba=.5,tx=84,pr=v2(tx/Ba),ox=.06,nx=.1,al=.06,rx=0;function g2(e,t=.02){let{N:o,x0:n,z0:r,cw:s,ch:a,h:i}=e,d=new Float32Array(Ro*pr),u=new Float32Array(Ro),h=NaN,l=0,m=0,p=0,f=2*nl/Ro,x=0,v=!0,k=0,b=new Float64Array(o*o).fill(-9);for(let M=0;M<o-1;M++)for(let T=0;T<o-1;T++){let A=M*o+T;b[A]=ex(i[A],i[A+1],i[A+o],i[A+o+1])}let g=new Float64Array(pr),y=new Float64Array(pr),w=new Int32Array(Ro);function S(M){w[M]=k;let T=o-1,A=t+ox,C=ol(p+M*f),B=rl(p+M*f),L=-1/0,R=v,H=0;for(let _=0,D=M*pr;_<pr;_++,D++){let F=g[_],$=Bs((h+C*F-n)/s-.5),Z=Bs((m+B*F-r)/a-.5),K=$<0||Z<0||$>=T||Z>=T?-9:b[Z*o+$];if(K<A)L=-1/0,R=!1;else{let ne=(K-nx-l)/y[_];ne>L&&(L=ne),R&&(H=y[_])}d[D]=L}u[M]=H}function c(M){if(!(M.y<t-.2))return!1;if(e0(M.x-h)+e0(M.y-l)+e0(M.z-m)<al)return!0;h=M.x,l=M.y,m=M.z,k=++rx;let T=n+o*s,A=r+o*a;if(x=Bs(o0(Ds(n-h,0,h-T),Ds(r-m,0,m-A))/Ba)*Ba,v=x<4,p=-nl,f=2*nl/Ro,!v){let C=t0((r+A)/2-m,(n+T)/2-h),B=ol(C),L=rl(C),R=0;for(let H of[n-h,T-h])for(let _ of[r-m,A-m])R=Ds(R,e0(t0(B*_-L*H,B*H+L*_)));p=C-R,f=2*R/(Ro-1)}for(let C=0;C<pr;C++)g[C]=x+(C+.5)*Ba,y[C]=x+(C+1)*Ba;return!0}function E(M){return M.bank>>1!==k&&(M.bank=k*2+(z(M)?1:0)),(M.bank&1)===1}function z({min:M,max:T}){let A=Ds(M.x-h,0,h-T.x),C=Ds(M.z-m,0,m-T.z),B=o0(A,C)-al,L=Bs((B-x)/Ba)-2;if(L<0||L>=pr)return!1;let R=(M.x+T.x)/2-h,H=(M.z+T.z)/2-m,_=t0(H,R),D=o0(T.x-M.x,T.z-M.z)/2,F=o0(R,H);if(F<2*D)return!1;let $=D/x2(F*F-D*D),Z=F+D,K=(T.y-l+al)/B,ne=v?_-p:t0(rl(_-p-f*Ro/2),ol(_-p-f*Ro/2))+f*Ro/2,ee=Bs((ne-$)/f)-1,I=v2((ne+$)/f)+1;if(!v&&(ee<0||I>=Ro))return!1;for(let re=ee;re<=I;re++){let X=(re%Ro+Ro)%Ro;if(w[X]!==k&&S(X),!(d[X*pr+L]>K)||u[X]&&Z>u[X]-1)return!1}return!0}return{from:c,hides:E}}var y2=[0,1,2,2,1,3,2,3,4,4,3,5,4,5,6,7,6,8,8,6,5,8,5,9,9,5,10,10,5,3,10,3,11,11,3,1,11,1,12,13,12,14,14,12,1,14,1,0],ax=[7,6,9,9,6,10,6,4,10,10,4,11,4,2,11,11,2,12,2,0,12,12,0,13],sx=[7,4,9,9,4,11,4,0,11,11,0,13],n0=[y2,ax,sx];function w2(e,t){let o=0,n=e.length*16;for(;o<n;){let r=o+n>>1;e[r>>4]>t?n=r:o=r+1}return o*3}function b2(e,t,o){let n=e.index.array,r=n.length/48;if(!r||r>65536||!Number.isInteger(r))return null;let s=new Uint32Array(r),a=new Float32Array(r);for(let m=0;m<r;m++){let p=m*48,f=n[p];for(let v=1;v<48;v++)if(n[p+v]!==f+y2[v])return null;let x=Math.min(4095,Math.max(0,t(f)*4096|0));s[m]=x<<16|m}s.sort();for(let m=0;m<r;m++)a[m]=t(n[(s[m]&65535)*48]);let i=w2(a,o),d=i/48,u=[],h=0;for(let m of n0)u.push(h),h+=d*m.length;let l=new n.constructor(h);for(let m=0;m<d;m++){let p=n[(s[m]&65535)*48];n0.forEach((f,x)=>{for(let v=0;v<f.length;v++)l[u[x]+m*f.length+v]=p+f[v]})}return e.setIndex(new e.index.constructor(l,1)),{split:i,seeds:a,at:u}}function sl(e,{split:t,seeds:o,at:n},r,s,a){let i=w2(o,r)/48,d=a?2:Math.min(2,Math.floor(s)),u=n0[d].length,h=d<2&&i*48===t?Math.floor(i*(s-d)):0;e.setDrawRange(n[d]+h*u,(i-h)*u+(h?h*n0[d+1].length:0))}function S2(e,t){let o=e.index.array,n=o.length/3,r=new Float32Array(n);for(let h=0;h<n;h++)r[h]=t(o[h*3]);let s=4096,a=new Uint32Array(s+1),i=h=>Math.min(s-1,Math.max(0,h*s|0));for(let h=0;h<n;h++)a[i(r[h])+1]++;for(let h=0;h<s;h++)a[h+1]+=a[h];let d=new(e.attributes.position.count>65535?Uint32Array:Uint16Array)(o.length),u=new Float32Array(n);for(let h=0;h<n;h++){let l=a[i(r[h])]++;d[l*3]=o[h*3],d[l*3+1]=o[h*3+1],d[l*3+2]=o[h*3+2],u[l]=r[h]}return e.setIndex(new Ee(d,1)),u}var M2=(e,t)=>{let o=0,n=e.length;for(;o<n;){let r=o+n>>1;e[r]>t?n=r:o=r+1}return o*3},Da=(e,t,o)=>{let n=Math.min(Math.max((o-e)/(t-e),0),1);return n*n*(3-2*n)};function E2({keep:e=.76,mirrorKeep:t=.76,scale:o=1,mirrorScale:n=1,far:r=null}){let s={uLeafKeep:{value:e},uLeafScale:{value:o}},a=null,i=null,d=e,u=o,h=null,l=0;function m(x,v,k=!1){let b=x.geometry.index.count;if(h=k?b2(x.geometry,v,e):null,i=h?null:S2(x.geometry,v),a=x,p(d,u),h){let g=null,y=x.geometry;x.onBeforeShadow=()=>{g={...y.drawRange},sl(y,h,d,1,!0)},x.onAfterShadow=()=>{g&&y.setDrawRange(g.start,g.count),g=null}}console.info(`leaf cards: ${b/3} triangles sorted by seed; the main pass draws ${(x.geometry.drawRange.count/b*100).toFixed(0)} %`)}function p(x,v,k=!1){s.uLeafKeep.value=x,s.uLeafScale.value=v,h?sl(a.geometry,h,x,l,k):a&&a.geometry.setDrawRange(0,M2(i,x))}function f(x,v=0){if(l=r?Da(10,17,x)+Da(18,30,x):Da(Math.max(10,.017*v),Math.max(18,.034*v),x)+Da(Math.max(28,.049*v),Math.max(52,.096*v),x),r){let k=Da(r.from,r.to,x);d=e+(r.keep-e)*k,u=Math.min(Math.sqrt(.76/d),o)}return d}return{uniforms:s,attach:m,update:f,main:()=>p(d,u),mirror:()=>p(Math.min(t,d*(t/e)),r?u:n,!0),keep:e}}function z2({near:e=1,far:t=.3,from:o=40,to:n=90}){let r=[];function s(i,d){let u=S2(i.geometry,d);i.geometry.computeBoundingSphere(),r.push({o:i,seeds:u})}function a(i){for(let{o:d,seeds:u}of r){let h=d.geometry.boundingSphere.center.clone().applyMatrix4(d.matrixWorld),l=Math.hypot(i.position.x-h.x,i.position.z-h.z)-d.geometry.boundingSphere.radius*d.getWorldScale(new Q).x;d.geometry.setDrawRange(0,M2(u,e+(t-e)*Da(o,n,l)))}}return{attach:s,update:a}}var k2=!1;function On(e){k2||(k2=!0,Vt({type:"error",message:e}));let t=document.getElementById("loading");t||(t=document.createElement("div"),t.id="loading",document.body.appendChild(t)),t.style.opacity=1,t.classList.add("failed"),t.textContent=e+" ";let o=document.createElement("button");o.textContent="Try again",o.style.font="inherit",o.style.marginLeft="8px",o.addEventListener("click",()=>location.reload()),t.appendChild(o)}function T2(){let e=document.getElementById("loading");return!!e&&e.isConnected&&e.style.opacity!=="0"}function _2(e){addEventListener("error",()=>{T2()&&On("The island could not load.")}),addEventListener("unhandledrejection",()=>{T2()&&On("The island could not load.")}),e.domElement.addEventListener("webglcontextlost",t=>{t.preventDefault(),On("The graphics context was lost.")}),e.domElement.addEventListener("webglcontextrestored",()=>{location.reload()})}function R2(e,t=6e3){let o=document.createElement("div");o.textContent=e,Object.assign(o.style,{position:"fixed",left:"50%",bottom:"18px",transform:"translateX(-50%)",color:"#efe9dc",font:"12px ui-monospace, Menlo, monospace",opacity:"0.85",pointerEvents:"none",textShadow:"0 1px 3px rgba(20,20,40,.7)",transition:"opacity .6s"}),document.body.appendChild(o),setTimeout(()=>{o.style.opacity="0",setTimeout(()=>o.remove(),700)},t)}var r0=8;function A2({groundY:e,every:t=.2,radius:o=.7,fade:n=1.5}){let r=Array.from({length:r0},()=>new At(0,0,-1e4,0)),s={uPart:{value:r},uPartNow:{value:0},uPartOn:{value:1},uPartBox:{value:new At(1,1,-1,-1)}},a=-1e9,i=NaN,d=NaN,u=()=>{for(let l of r)l.set(0,0,-1e4,0);a=-1e9};function h(l,m){if(s.uPartNow.value=m,Math.hypot(l.x-i,l.z-d)>2.5&&u(),i=l.x,d=l.z,l.y-e(l.x,l.z)>2.6)r[0].w=0;else{if(m-a>t&&r[0].w>0&&Math.hypot(l.x-r[1].x,l.z-r[1].y)>.05){for(let f=r0-1;f>1;f--)r[f].copy(r[f-1]);r[1].set(l.x,l.z,m,1),a=m}r[0].set(l.x,l.z,m,1)}let p=s.uPartBox.value;p.set(1e9,1e9,-1e9,-1e9);for(let f of r)f.w>0&&m-f.z<n&&(p.x=Math.min(p.x,f.x-o),p.y=Math.min(p.y,f.y-o),p.z=Math.max(p.z,f.x+o),p.w=Math.max(p.w,f.y+o))}return{uniforms:s,update:h,clear:u,on:s.uPartOn}}var a0=(e=.7,t=1.5)=>`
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
`;var L2=3,$t=1,cl={desk:2.2,phone:4},ix=(e,t="desk")=>Math.pow(cl[t]/Math.max(e,cl[t]),1.45),il=30,cx={desk:[[2.4,6],[3.8,6],[6,5],[9,4],[13,4],[18,3],[26,3]],phone:[[3,4],[4.4,3],[5.8,3],[7.6,3],[10.5,2],[16,2]]},H2={desk:2300,phone:760},lx=e=>cx[e].map(([t,o],n,r)=>{let s=n?r[n-1][0]:0;return{to:t,pairs:o,from:s,blades:Math.ceil(H2[e]*ix(s,e))}}),s0=(e,t,o)=>{let n=Math.imul(e,374761393)+Math.imul(t,668265263)+Math.imul(o,1274126177)|0;return n=Math.imul(n^n>>>13,1274126177),((n^n>>>16)>>>0)/4294967296},i0=(e,t,o)=>{let n=Math.floor(e),r=Math.floor(t),s=e-n,a=t-r,i=s*s*(3-2*s),d=a*a*(3-2*a),u=(h,l,m)=>h+(l-h)*m;return u(u(s0(n,r,o),s0(n+1,r,o),i),u(s0(n,r+1,o),s0(n+1,r+1,o),i),d)};function fx(e,t){let o=.42*i0(.23*e+.11*t,.23*t-.11*e,1)+.33*i0(.61*e-.34*t,.61*t+.34*e,2)+.25*i0(.9*e+1.25*t,.9*t-1.25*e,3);return[Math.min(1,Math.max(0,(o-.5)*1.9+.5)),i0(.31*e-.2*t,.31*t+.2*e,4)]}function C2(e,t,o,n=320){let r=new Uint16Array(n*n*4),s=Ya.toHalfFloat;for(let i=0,d=0;i<n;i++)for(let u=0;u<n;u++){let h=e.x+(u+.5)/n*e.z,l=e.y+(i+.5)/n*e.w,m=t(h,l);r[d++]=s(m),r[d++]=s(m>-.06?Math.max(-.5,Math.min(1,o(h,l))):-.5);let[p,f]=fx(h,l);r[d++]=s(p),r[d++]=s(f)}let a=new ri(r,n,n,ei,Kn);return a.magFilter=a.minFilter=jn,a.generateMipmaps=!1,a.needsUpdate=!0,a.name="turf-map",a}var ux=`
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
`,mx=[],c0=[],px=(e,t)=>e.d<t.d?-1:e.d>t.d?1:0;function hx(e,t,o,n,r){for(let s=0;s<e.length;s++){let{normal:a,constant:i}=e[s];if(!(a.x*(t+(a.x>0?$t+.35:-.35))+a.y*(a.y>0?r+.35:n)+a.z*(o+(a.z>0?$t+.35:-.35))+i>0))return!1}return!0}function vx(e,t){let o=e.image.width,n=e.image.data,r=Ya.fromHalfFloat,s=p=>Math.floor((t.x+(p+.5)/o*t.z)/$t),a=p=>Math.floor((t.y+(p+.5)/o*t.w)/$t),i=s(0),d=a(0),u=s(o-1)-i+1,h=a(o-1)-d+1,l=new Float64Array(u*h).fill(1/0),m=new Float64Array(u*h).fill(-1/0);for(let p=0;p<o;p++)for(let f=0;f<o;f++){let x=(p*o+f)*4,v=r(n[x]);if(r(n[x+1])<=0||v<.05)continue;let k=(s(f)-i)*h+a(p)-d;l[k]=Math.min(l[k],v),m[k]=Math.max(m[k],v)}return{a:i,c:d,w:u,h,low:l,high:m}}function xx(e,t,o,n,r){let{a:s,c:a,w:i,h:d,low:u,high:h}=n,l=o.at(-1).to,m=0,p=Math.max(s,Math.floor((e.x-l)/$t)),f=Math.min(s+i-1,Math.floor((e.x+l)/$t)),x=Math.max(a,Math.floor((e.z-l)/$t)),v=Math.min(a+d-1,Math.floor((e.z+l)/$t));for(let k=p;k<=f;k++)for(let b=x;b<=v;b++){let g=k*$t,y=b*$t,w=Math.max(g-e.x,0,e.x-g-$t),S=Math.max(y-e.z,0,e.z-y-$t);if(w*w+S*S>l*l*1.0001)continue;let c=(k-s)*d+b-a,E=u[c],z=h[c];if(z<E)continue;let M=Math.max(E-e.y,0,e.y-z),T=Math.sqrt(w*w+M*M+S*S);if(T>=l||t&&!hx(t,g,y,E,z))continue;let A=mx[m]||={x:.5,z:.5,d:.5,level:0},C=0;for(;C<o.length&&!(T<o[C].to);)C++;A.x=g,A.z=y,A.d=T,A.level=C,c0[m++]=A}c0.length=m,c0.sort(px);for(let k=0;k<m;k++)r(c0[k]);return m}function B2(e,t,o,n){t.uTurf.value=o;let r=lx(e),s=new Ho,a=new We,i=new ao,d=new Ae;s.name="fine_turf";let u=new Lt({side:Ze,defines:{SHADE_AT_POINTS:1,...e==="phone"?{EASED:1}:{}},vertexShader:tr+zn+fi+a0()+ws+Kd+Oi+ux,fragmentShader:dx,uniforms:{...t,uMost:{value:H2[e]},uReach:{value:r.at(-1).to},uFull:{value:cl[e]},uPx:{value:.001}}});u.name="fine turf";let h=vx(o,n),l=(b,g)=>(Math.round(b/$t)-h.a)*h.h+Math.round(g/$t)-h.c,m=r.map((b,g)=>{let y=new D1,w=r[g+1],S=e==="phone"?b.to+100*b.pairs+(w&&w.pairs<b.pairs?1e3*w.pairs:0):0,c=e==="phone"?1:{3:1.14,4:1.03}[b.pairs]||1,E=[],z=[],M=Math.ceil(Math.PI*((b.to/$t+1.5)**2-Math.max(0,b.from/$t-1)**2));for(let C=0;C<b.pairs;C++){let B=C/(b.pairs-1);E.push(B,-c,S,B,c,S),C&&(z.push(C*2-2,C*2-1,C*2),C<b.pairs-1&&z.push(C*2-1,C*2+1,C*2))}y.setAttribute("position",new $e(E,3)),y.setIndex(z);let T=new T1(new Float32Array(M*4),4,!1,b.blades);T.setUsage(ti),y.setAttribute("aSquare",T),y.instanceCount=0;let A=new Le(y,u);return A.name="fine_turf",A.frustumCulled=A.castShadow=A.matrixAutoUpdate=!1,A.raycast=()=>{},A.renderOrder=-1,A.layers.set(L2),s.add(A),{m:A,g:y,squares:T,most:M,count:0,blades:b.blades}}),p=()=>{for(let b of m)b.m.visible=b.count>0,b.g.instanceCount=b.count*b.blades,b.count&&(b.squares.clearUpdateRanges(),b.squares.addUpdateRange(0,b.count*4),b.squares.needsUpdate=!0)},f=({x:b,z:g,level:y})=>{let w=m[y];if(w.count>=w.most)return;let S=Math.sin(b*12.9898+g*78.233)*43758.5453,c=w.squares.array,E=w.count++*4;c[E]=b,c[E+1]=g,c[E+2]=S-Math.floor(S),c[E+3]=w.blades},x=new Map,v=(b,g)=>{let y=l(b,g),w=x.get(y);return w||x.set(y,w=new dt(new Q(b-.35,h.low[y]-.05,g-.35),new Q(b+$t+.35,h.high[y]+.5,g+$t+.35))),w},k={group:s,levels:r,material:u,on:!0,squares:0,update(b,g){if(s.visible=k.on&&b.position.y<24,!!s.visible){b.layers.enable(L2),b.updateMatrixWorld(),i.setFromProjectionMatrix(a.multiplyMatrices(b.projectionMatrix,b.matrixWorldInverse)),g.getDrawingBufferSize(d),u.uniforms.uPx.value=2/(b.projectionMatrix.elements[5]*d.y);for(let y of m)y.count=0;k.squares=xx(b.position,i.planes,r,h,f),p()}},cut(b){if(!(!b||!s.visible)){k.squares=0;for(let g of m){let y=g.squares.array,w=0;for(let S=0;S<g.count;S++){let c=S*4;b.hides(v(y[c],y[c+1]))||(w!==S&&y.copyWithin(w*4,c,c+4),w++)}g.count=w,k.squares+=w}p()}}};return k}var gx=e=>e!==0&&(e&1)===0,D2=(e,t)=>e?t?Math.max(2,e&-2):e|1:0,P2=(e,t,o)=>(e===4||e===6)&&t.length===(e-2)*3&&o.startsWith(t.join()+",");function W2(e,t,o,n,r,s){if(e.getY(t+o-1)===e.getY(t)&&e.getX(t+o-1)===e.getX(t))return 0;let a=n+Math.min(e.getY(t),e.getY(t+1))*s.y-r;if(!(a>.05&&a<.8))return 0;for(let i=t;i<t+2;i++)e.setY(i,e.getY(i)-(a+.02)/s.y);return a}function F2(e,t,o,n,r){let s=1/0,a=-1/0;for(let d=t;d<t+o;d++){let u=e.getY(d);u<s&&(s=u),u>a&&(a=u)}let i=n+s*r;return i>.03&&i<1&&(a-s)*r>.02?i+.02:0}function N2(e,t,o){let n=r=>Math.max(-32767,Math.min(32767,Math.round(r)));for(let r=0;r<t.length;r++){let s=3*(t[r]+o[r]-2),a=s+3,i=s-6,d=s-3,u=0,h=0;for(let m=0;m<3;m++){let p=e[s+m]+e[a+m]-e[i+m]-e[d+m],f=e[a+m]-e[s+m];u+=p*p/4,h+=f*f}let l=Math.min(.8,.9*Math.sqrt(h)/Math.max(1,Math.sqrt(u)));for(let m=0;m<3;m++){let p=(e[s+m]+e[a+m])/2,f=p+l*(p-(e[i+m]+e[d+m])/2),x=.03*(e[a+m]-e[s+m]);e[s+m]=n(f-x),e[a+m]=n(f+x)}}}var yx=.27,wx=.23,ll=.22;function O2(e,t,o,n){let r=0,s=[0,0,0,0];for(let a=o;a<n;){if(!gx(t[a*4+3])){a++;continue}let i=a*3;a+=8;let d=0,u=0,h=!1,l=0,m=0,p=0,f=0,x=0,v=0;for(let w=0;w<4;w++){let S=i+w*6,c=e[S+3]-e[S],E=e[S+4]-e[S+1],z=e[S+5]-e[S+2],M=(e[S]+e[S+3])/2,T=(e[S+1]+e[S+4])/2,A=(e[S+2]+e[S+5])/2;s[w]=Math.sqrt(c*c+E*E+z*z),s[w]>u&&(u=s[w]),w&&(d+=Math.sqrt((M-f)**2+(T-x)**2+(A-v)**2),c*l+E*m+z*p<0&&(h=!0)),l=c,m=E,p=z,f=M,x=T,v=A}if(!d||!h&&u<=yx*d&&s[3]<=ll*1.6*u)continue;r++;let k=Math.min(1,wx*d/u),b=0,g=0,y=0;for(let w=0;w<4;w++){let S=i+w*6,c=(e[S+3]-e[S])*b+(e[S+4]-e[S+1])*g+(e[S+5]-e[S+2])*y<0?-1:1,E=c*.5*k*(w===3&&s[3]>ll*u?ll*u/s[3]:1);for(let z=0;z<3;z++){let M=(e[S+z]+e[S+z+3])/2,T=E*(e[S+z+3]-e[S+z]);e[S+z]=Math.round(M-T),e[S+z+3]=Math.round(M+T)}b=e[S+3]-e[S],g=e[S+4]-e[S+1],y=e[S+5]-e[S+2]}}return r}var bx=2.823529411764706,Sx=2,Mx=130,fl=e=>(e=Math.imul(e^e>>>15,739982445),e=Math.imul(e^e>>>12,695872825),((e^e>>>15)>>>0)/4294967296);function I2(e,t,o=0,n=65536){let{nb:r,cnt:s,pat:a,root:i,phase:d,pos:u,hf:h,col:l}=e,m=new Uint32Array(r+1),p=new Map,f=new Map;for(let w=0;w<r;w++)m[w+1]=m[w]+s[w];let x=w=>a[w]*16+s[w],v=(w,S)=>(w+512)*1024+S+512,k=w=>[i[w*3]*1,i[w*3+2]*.68];for(let w=0;w<r;w++)if(d[w]<t){let[S,c]=k(w),E=v(Math.floor(S/256),Math.floor(c/256)),z=p.get(E);z||p.set(E,z=[]),z.push(w),z=f.get(x(w)),z||f.set(x(w),z=[]),z.push(w)}let b=new Float32Array(r);for(let w=0;w<r;w++)if(d[w]<t){let S=255;for(let c=m[w];c<m[w+1];c++)S=Math.min(S,h[c*4]);b[w]=S*bx}let g=(w,S,c)=>{let E=i[w*3+1]*.033,z=Math.floor(S/256),M=Math.floor(c/256),T=0,A=0;for(let C=z-1;C<=z+1;C++)for(let B=M-1;B<=M+1;B++)for(let L of p.get(v(C,B))||[]){if(b[L]>600)continue;let R=i[L*3]*1-S,H=i[L*3+2]*.68-c,_=1/(R*R+H*H+900);T+=_*(i[L*3+1]*.033-b[L]),A+=_}return A?E-T/A:0},y=0;for(let w=0;w<r;w++){if(d[w]<t||d[w]>=n)continue;let[S,c]=k(w),E=fl(o+w),z=fl(o+w+1540483477),M=E*6.283185307179586,T=380+380*z,A=S+T*Math.cos(M),C=c+T*Math.sin(M),B=x(w),L=-1,R=1/0,H=Math.floor(A/256),_=Math.floor(C/256),D=g(w,S,c);if(D>Mx)continue;for(let I=0;I<=3&&(I-1)*256<R;I++)for(let re=H-I;re<=H+I;re++)for(let X=_-I;X<=_+I;X++)if(Math.max(Math.abs(re-H),Math.abs(X-_))===I)for(let J of p.get(v(re,X))||[]){if(x(J)!==B)continue;let N=Math.hypot(i[J*3]*1-A,i[J*3+2]*.68-C)+Sx*Math.abs(b[J]-D);N<R&&(R=N,L=J)}if(L<0){let I=f.get(B);if(!I)continue;L=I[Math.floor(z*I.length)]}let F=(fl(o+w+461845907)-.5)*.9,$=Math.cos(F),Z=Math.sin(F),K=m[w]*4,ne=m[L]*4,ee=s[w]*4;for(let I=0;I<ee;I+=4){let re=u[ne+I],X=u[ne+I+2];u[K+I]=Math.round($*re+Z*X),u[K+I+1]=u[ne+I+1],u[K+I+2]=Math.round($*X-Z*re),h[K+I]=h[ne+I],l[K+I]=l[ne+I],l[K+I+1]=l[ne+I+1],l[K+I+2]=l[ne+I+2]}y++}return y}var pl="ISOLA_meadow_codec",Ex=843271497,dl=11,l0=1<<dl,q2=1<<23,f0=64,ml=f0+88,zx=0,kx=1,Tx=11,_x=12,Rx=13,Ax=14,Lx=24,$2=32,j2=$2+128,K2=j2+64,X2=K2+48,G2=X2+8;var V2=e=>e>>>1^-(e&1),Hx=255/720,Y2=8192,hl=32768,Cx=e=>{let t=Math.imul(e^e>>>16^1013904242,73244475);return t=Math.imul(t^t>>>15,739982445),t^=t>>>14,(t>>>8)%65535};function u0(e,t,o){e[t]=o-.5,e[t+1]=o+.5}function m0(e,t,o,n){return Math.round((o-(e[t]+e[t+1])*.5)*n)}function d0(e,t,o,n,r){let s=m0(e,t,o,r),a=o-.5-s*n,i=o+.5-s*n,d=a>e[t]?a:e[t],u=i<e[t+1]?i:e[t+1];return d<u?(e[t]=d,e[t+1]=u,!0):(e[t]=a,e[t+1]=i,!1)}var Bx=(e,t)=>e>>t&1&&e>>t+1===0;function ul(e,t,o,n,r,s,a){let i=new Float64Array(2),d=!1;for(let u=0;u<o;u++){if(Bx(a,u))continue;if(!d){u0(i,0,e[(t+u)*4+n]),d=!0;continue}let h=e[(t+u)*4+n],l=m0(i,0,h,s),m=Math.round(l*r+i[0]),p=Math.round(l*r+i[1]);if(h!==m&&(h!==p||p===m)||!d0(i,0,h,r,s))return 0}return 1}function Dx(e,t,o){let n=255;for(let s=0;s<o;s++)e[(t+s)*4]<n&&(n=e[(t+s)*4]);let r=0;for(let s=0;s<o;s++)e[(t+s)*4]===n&&(r|=1<<s);return r}function Px(e,t,o,n){let{nb:r,cnt:s,pat:a,root:i}=o,d=0,u=0,h=0;for(let m=0;m<r;m++){let p=s[m]=e.res(zx,8,s[m]);a[m]=e.res(kx+(p<9?p:9),0,a[m]),d=i[m*3]=e.res(Tx,d,i[m*3]),u=i[m*3+1]=e.res(_x,u,i[m*3+1]),h=i[m*3+2]=e.res(Rx,h,i[m*3+2])}let l=new Uint32Array(r+1);for(let m=0;m<r;m++)l[m+1]=l[m]+s[m];U2(e,o,n,l,!0),t&&U2(t,o,n,l,!1)}function U2(e,t,o,n,r){let{nb:s,cnt:a,pat:i,phase:d,pos:u,hf:h,col:l}=t,m=e.enc,p=o.w,f=o.cw,x=o.cs,v=[o.step[0],o.step[2],o.step[1]],k=v.map(M=>1/M),b=new Float64Array(24),g=new Float64Array(32),y=new Float64Array(6),w=new Float64Array(3),S=[];for(let M of Object.keys(p)){let T=new Float64Array(256);p[M].forEach((A,C)=>{A&&A.forEach((B,L)=>B.forEach((R,H)=>{T[(C*4+L)*8+H]=R}))}),S[M]=T}let c=128,E=128,z=128;for(let M=0;M<s;M++){if(d[M]<Y2!==r)continue;let T=n[M],A=a[M],C=i[M],B=C===0&&A===8?0:1,L=S[C],R=f[C],H=e.res(Ax+(A<9?A:9),3,m?Dx(h,T,A):0),_=e.res(Lx+B,5,m?ul(u,T,A,0,v[0],k[0],H)|ul(u,T,A,1,v[1],k[1],H)<<1|ul(u,T,A,2,v[2],k[2],H)<<2:0),D=0,F=0,$=0,Z=!1;for(let ee=0;ee<A;ee++){let I=(T+ee)*4,re=H>>ee&1,X=re&&H>>ee+1===0,J=$2+(B*8+(ee<7?ee:7))*8;if(X)u[I]=e.res(J+6,-D,u[I]),u[I+2]=e.res(J+6,-$,u[I+2]),u[I+1]=e.res(J+6,-F,u[I+1]);else{if(ee===0)w[0]=0,w[1]=0,w[2]=0;else if(L){let j=b[0],q=b[1],P=b[2],W=ee*32;for(let G=1;G<ee;G++){let te=g[G*4],ae=g[G*4+1],oe=g[G*4+2],ie=L[W+G-1],de=L[W+8+G-1];j+=ie*te-de*oe,P+=ie*oe+de*te,q+=L[W+16+G-1]*ae+L[W+24+G-1]*g[G*4+3]}w[0]=j,w[1]=q,w[2]=P}else w[0]=b[(ee-1)*3],w[1]=b[(ee-1)*3+1],w[2]=b[(ee-1)*3+2];for(let j=0;j<3;j++){let q=I+j;if(Z&&_>>j&1){let P=v[j],W=e.res(J+3+j,m0(y,j*2,w[j],k[j]),m?m0(y,j*2,u[q],k[j]):0),G=W*P+y[j*2],te=W*P+y[j*2+1],ae=Math.round(G),oe=Math.round(te);if(ae===oe)u[q]=ae;else{let ie=(ae+.5-G)/(te-G),de=ie<0?0:ie>=1?7:Math.floor(ie*8);u[q]=ae+e.res(X2+de,0,u[q]-ae)}}else u[q]=e.res(J+j,Math.round(w[j]),u[q])}}let N=u[I],Y=u[I+1],O=u[I+2];if(b[ee*3]=N,b[ee*3+1]=Y,b[ee*3+2]=O,ee){let j=N-b[0],q=O-b[2];g[ee*4]=j,g[ee*4+1]=Y-b[1],g[ee*4+2]=q,g[ee*4+3]=Math.sqrt(j*j+q*q)}re&&(D+=N,F+=Y,$+=O),!X&&(Z?(_&1&&d0(y,0,N,v[0],k[0]),_&2&&d0(y,2,Y,v[1],k[1]),_&4&&d0(y,4,O,v[2],k[2])):(u0(y,0,N),u0(y,2,Y),u0(y,4,O),Z=!0))}let K=-1;for(let ee=0;ee<A;ee++){let I=(T+ee)*4,re=H>>ee&1,X=j2+(B*8+(ee<7?ee:7))*4,J;if(re&&K>=0)J=e.res(X,K,h[I]);else{let N=-1,Y=-1;for(let j=ee-1;j>=0;j--){let q=h[(T+j)*4];if(q>0&&q<255){N=j;break}Y<0&&(Y=j)}let O=N>=0?1:2;if(N<0&&(N=Y),N>=0){let j=Math.round(h[(T+N)*4]+Hx*(b[ee*3+1]-b[N*3+1]));j=j<0?0:j>255?255:j,J=e.res(X+O,j,h[I])}else J=e.res(X+3,0,h[I])}h[I]=J,re&&K<0&&(K=J)}let ne=T*4;for(let ee=0;ee<A;ee++){let I=(T+ee)*4,re=B*8+(ee<7?ee:7),X=K2+re*3,J=R&&R[ee],N,Y,O;if(ee===0)N=E,Y=c,O=z;else if(J){let te=l[ne],ae=l[ne+1],oe=l[ne+2],ie=J[0],de=J[1],me=J[2];Y=te+ie[ee-1],N=ae+de[ee-1],O=oe+me[ee-1];for(let he=1;he<ee;he++){let xe=ne+he*4;Y+=ie[he-1]*(l[xe]-te),N+=de[he-1]*(l[xe+1]-ae),O+=me[he-1]*(l[xe+2]-oe)}}else Y=l[I-4],N=l[I-3],O=l[I-2];let j=e.res(X+1,Math.round(N),l[I+1]),q=j-N,P=x[re],W=e.res(X,Math.round(Y+P[0]*q),l[I]),G=e.res(X+2,Math.round(O+P[1]*q),l[I+2]);l[I]=W,l[I+1]=j,l[I+2]=G,ee===0&&(c=W,E=j,z=G)}}}function Z2(e){let t=0,o=()=>{let a=0,i=0,d;do d=e[t++],a+=(d&127)*2**i,i+=7;while(d&128);return a},n=new Uint32Array(G2*ml),r=new Uint8Array(G2*l0),s=o();for(let a=0;a<s;a++){let i=o(),d=o(),u=0,h=0;for(let l=0;l<d;l++){u+=o();let m=o();n[i*ml+u]=m|h<<16,r.fill(u,i*l0+h,i*l0+h+m),h+=m}}return{fc:n,lut:r}}var p0=class{constructor(t,o,n){this.enc=!1,this.fc=t.fc,this.lut=t.lut,this.buf=o,this.p=4,this.x=(o[0]|o[1]<<8|o[2]<<16|o[3]<<24)>>>0,this.bits=n,this.bp=0,this.acc=0,this.nacc=0}raw(t){for(;this.nacc<t;)this.acc|=(this.bits[this.bp++]|0)<<this.nacc,this.nacc+=8;let o=this.acc&(1<<t)-1;return this.acc>>>=t,this.nacc-=t,o}res(t,o){let n=this.x,r=n&l0-1,s=this.lut[t<<dl|r],a=this.fc[t*ml+s];if(n=(a&65535)*(n>>>dl)+r-(a>>>16),n<q2){let u=this.buf;do n=(n<<8|u[this.p++])>>>0;while(n<q2)}if(this.x=n,s<f0)return o+V2(s);let i=s-f0,d=i>>2;return o+V2(((4|i&3)<<d|this.raw(d))+f0-4)}};function Q2(e){let t=e instanceof Uint8Array?e:new Uint8Array(e),o=new DataView(t.buffer,t.byteOffset,t.byteLength);if(o.getUint32(0,!0)!==Ex)throw new Error("meadow codec: not a packed meadow (or an older one)");let n=o.getUint32(4,!0),r=JSON.parse(new TextDecoder().decode(t.subarray(8,8+n)));return r.body=8+n,r}function Wx(e,t){return{nb:e,nv:t,cnt:new Uint8Array(e),pat:new Uint8Array(e),root:new Int16Array(e*3),phase:new Uint16Array(e),pos:new Int16Array(t*4),hf:new Uint8Array(t*4),col:new Uint8Array(t*4)}}function J2(e,t,o,n,r,s=!1){let a=Wx(o.nb,o.nv);for(let i=0;i<o.nb;i++)a.phase[i]=Cx(o.b0+i);return Px(new p0(e,n.rans,n.bits),r?new p0(e,r.rans,r.bits):null,a,t),s&&!r&&I2(a,Y2,o.b0,s===!0?65536:s),Fx(a)}var ep={position:[4,2,"v"],height:[4,1,"v"],color:[4,1,"v"],root:[4,2,"b"],phase:[2,2,"b"],count:[4,1,"b"],pattern:[4,1,"b"]};function Fx(e){let{nb:t}=e,o=new Int16Array(t*4),n=new Uint16Array(t*2),r=new Uint8Array(t*4),s=new Uint8Array(t*4);for(let a=0;a<t;a++)o[a*4]=e.root[a*3],o[a*4+1]=e.root[a*3+1],o[a*4+2]=e.root[a*3+2],n[a*2]=e.phase[a],r[a*4]=e.cnt[a],s[a*4]=e.pat[a];return{position:e.pos.buffer,height:e.hf.buffer,color:e.col.buffer,root:o.buffer,phase:n.buffer,count:r.buffer,pattern:s.buffer}}function vl(e,t,o,n){let r=t instanceof Uint8Array?t:new Uint8Array(t),s=e.body+e.tablesLength+n.a,a={rans:r.subarray(s,s+n.aRans),bits:r.subarray(s+n.aRans,s+n.aRans+n.aBits)},i=null;if(o){let d=o instanceof Uint8Array?o:new Uint8Array(o);i={rans:d.subarray(n.b,n.b+n.bRans),bits:d.subarray(n.b+n.bRans,n.b+n.bRans+n.bBits)}}return{a,b:i}}function xl(e,t){return(t instanceof Uint8Array?t:new Uint8Array(t)).subarray(e.body,e.body+e.tablesLength)}function Nx(e){let t={},o=[];for(let[n,[r,s,a]]of Object.entries(ep)){let i=r*s,d=a==="b",u=new Uint8Array((d?e.nb:e.nv)*i);o.push({name:n,dst:u,stride:i,blade:d}),t[n]=u.buffer}return{views:t,put(n,r){let s=e.segments[n];for(let{name:a,dst:i,stride:d,blade:u}of o)i.set(new Uint8Array(r[a]),(u?s.b0:s.v0)*d)}}}var tp=e=>e&&{rans:e.rans.slice(),bits:e.bits.slice()};async function Ox(e,t,{workerUrl:o,workers:n=4,twins:r=!1}={}){let s=Q2(e),a=s.segments,i=Math.min(a.length,n),d=Nx(s),u=async()=>{let l=Z2(xl(s,e));for(let[m,p]of a.entries()){await new Promise(v=>setTimeout(v,0));let{a:f,b:x}=vl(s,e,t,p);d.put(m,J2(l,s.params,p,f,x,r))}return{header:s,views:d.views}};if(!o||i<1||typeof Worker>"u")return u();let h=[];try{await new Promise((l,m)=>{let p=0,f=0,x=v=>{if(p>=a.length)return;let k=p++,{a:b,b:g}=vl(s,e,t,a[k]),y={i:k,seg:a[k],params:s.params,twins:r,a:tp(b),b:tp(g)};v.tables||(y.tables=xl(s,e).slice(),v.tables=!0),v.postMessage(y,[y.a.rans.buffer,y.a.bits.buffer,...y.b?[y.b.rans.buffer,y.b.bits.buffer]:[],...y.tables?[y.tables.buffer]:[]])};for(let v=0;v<i;v++){let k=new Worker(o,{type:"module"});k.onmessage=({data:b})=>{if(b.error){m(new Error("meadow worker: "+b.error));return}try{d.put(b.i,b.views)}catch(g){m(g);return}++f===a.length?l():x(k)},k.onerror=b=>m(b.error||new Error("meadow worker: "+(b.message||"failed to start"))),h.push(k),x(k)}})}catch(l){return console.warn("meadow: decoding on the main thread ("+l.message+")"),u()}finally{for(let l of h)l.terminate()}return{header:s,views:d.views}}var h0=class{constructor(t,o){this.name=pl,this.parser=t,this.opts=o,this.decoded=null,this.ms=0}loadBufferView(t){let o=this.parser.json.bufferViews[t].extensions?.[pl];return o?(this.decoded||(this.decoded=this.parser.getDependency("buffer",o.buffer).then(n=>{let r=performance.now();return Ox(n,this.opts.rest,this.opts).then(s=>(this.ms=performance.now()-r,s))})),this.decoded.then(n=>n.views[o.stream])):null}};async function op(e,t,o,n){let r=new Uint32Array(e.count+1),s=new Uint16Array(e.count),a=0;for(let i=0;i<e.count;i++){i&&!(i&16383)&&await n();let d=e.getX(i);r[i+1]=r[i]+d,s[i]=Math.round(t.getX(i)*65535),(!o||s[i]<32768||s[i]===65535)&&(a+=d)}return{fileStart:r,bph:s,capacity:a}}async function np(e,t,o,n,r=!1){let s=e.position,a=e.color,i=e._height4;if(Object.keys(e).length!==3||!s?.normalized||!a?.normalized||!i?.normalized||s.itemSize!==3||a.itemSize!==3||i.itemSize!==4||s.data?.stride!==4||a.data?.stride!==4||s.offset||a.offset||i.isInterleavedBufferAttribute||s.count!==a.count||s.count!==i.count||!(s.array instanceof Int16Array&&a.array instanceof Uint8Array&&i.array instanceof Uint8Array))return null;let d=s.array,u=a.array,h=i.array,l=t.length-1,m=t[l],p=r||m===s.count,f=p?d:new Int16Array(3*m),x=p?u:new Uint8Array(4*m);function v(k,b){let g=3*t[k],y=4*t[k];for(let w=k;w<b;w++){let S=4*t[w+1];for(let c=4*o[w];y<S;c+=4)f[g++]=d[c],f[g++]=d[c+1],f[g++]=d[c+2],x[y++]=u[c],x[y++]=u[c+1],x[y++]=u[c+2],x[y++]=h[c]}}for(let k=0;k<l;k+=8192)k&&await n(),v(k,Math.min(k+8192,l));return{position:new Ee(f.subarray(0,3*m),3,!0),paint(k,b,g){let y=new k1(x.subarray(4*b,4*g),4);k.setAttribute("color",new Qa(y,3,0,!0)),k.setAttribute("_height4",new Qa(y,1,3,!0))}}}var hr=e=>+(e/1048576).toFixed(1),v0="isola-visit";function rp(e){let t=e.isInterleavedBufferAttribute?e.data:e;return t.array?t.array.BYTES_PER_ELEMENT:t.userData&&t.userData.bpe||(e.normalized?2:4)}function Ix(e){let t=new Set,o=0,n={};return e.traverse(r=>{if(!r.isMesh||!r.geometry)return;let s=r.geometry,a=0;for(let d of Object.values(s.attributes)){let u=d.isInterleavedBufferAttribute?d.data:d;t.has(u)||(t.add(u),a+=(d.isInterleavedBufferAttribute?u.stride*u.count:d.count*d.itemSize)*rp(d))}s.index&&!t.has(s.index)&&(t.add(s.index),a+=s.index.count*rp(s.index)),o+=a;let i=r.name.replace(/_c\d+(_c\d+)?$/,"")||r.material&&r.material.name||"?";n[i]=(n[i]||0)+a}),{bytes:o,by:n}}function qx(e,t=[]){let o=new Set,n=0,r=[],s=a=>{if(!a||!a.isTexture||a.isRenderTargetTexture||o.has(a)||!a.image)return;o.add(a);let i=a.image,d=i.width||0,u=i.height||0;if(!d||!u)return;let h=d*u*(a.isCompressedTexture?1:4)*(a.generateMipmaps||a.isCompressedTexture&&a.mipmaps&&a.mipmaps.length>1?4/3:1);n+=h,r.push({name:a.name||(i.src||"").split("/").pop().replace(/\?.*$/,"")||"unnamed",w:d,h:u,mb:hr(h)})};e.traverse(a=>{let i=a.material?[].concat(a.material):[];for(let d of i){for(let u of["map","alphaMap","emissiveMap","normalMap","roughnessMap"])s(d[u]);if(d.uniforms)for(let u of Object.values(d.uniforms))s(u&&u.value)}});for(let a of t)s(a);return r.sort((a,i)=>i.mb-a.mb),{bytes:n,list:r}}function ap(e){let{renderer:t,scene:o}=e,n=[],r=!1,s=null;try{let h=localStorage.getItem(v0);(h==="loading"||h==="ready")&&(s="died while "+h),localStorage.setItem(v0,"loading")}catch{}addEventListener("pagehide",()=>{try{localStorage.setItem(v0,"left")}catch{}});let a=null,i=-1e9,d=(h=!0)=>{let l=performance.now();(h||!a||l-i>1e4)&&(a={geo:Ix(o),tex:qx(o,e.extraTextures||[])},i=l);let{geo:m,tex:p}=a,f=(e.targets?e.targets():[]).map(S=>({...S,mb:hr(S.w*S.h*S.bpp)})),x=+f.reduce((S,c)=>S+c.mb,0).toFixed(1),v=n.slice().sort((S,c)=>S-c),k=v.length?{median:+v[v.length>>1].toFixed(1),p90:+v[Math.floor(v.length*.9)].toFixed(1),n:v.length}:null,b=performance.memory?hr(performance.memory.usedJSHeapSize):null,g=e.load?e.load():{},y=S=>g[S]===void 0?null:Math.round(g[S]-g.t0),w=t.domElement;return{build:e.build,ua:navigator.userAgent,tier:e.tier?e.tier():null,dpr:+t.getPixelRatio().toFixed(2),canvas:[w.width,w.height],css:[innerWidth,innerHeight],geometryMB:hr(m.bytes),geometryBy:Object.fromEntries(Object.entries(m.by).sort((S,c)=>c[1]-S[1]).slice(0,12).map(([S,c])=>[S,hr(c)])),texturesMB:hr(p.bytes),textures:p.list.slice(0,12),targetsMB:x,targets:f,totalMB:+(hr(m.bytes)+hr(p.bytes)+x+(b||0)).toFixed(0),heapMB:b,frame:k,programs:(t.info.programs||[]).length,load:{fetched:y("fetched"),parsed:y("parsed"),meadow:y("meadow"),visited:y("visited"),ready:y("ready"),meadowFetched:y("meadowFetched"),meadowReady:y("meadowReady")},ready:r,lastVisit:s}};window.STATS=()=>d(!0);let u=null;if(e.overlay){u=document.createElement("pre"),u.id="stats",u.style.cssText="position:fixed;left:calc(8px + env(safe-area-inset-left,0px));top:calc(8px + env(safe-area-inset-top,0px));z-index:50;margin:0;padding:6px 8px;font:11px/1.35 ui-monospace,Menlo,monospace;color:#f4efe3;background:rgba(20,22,36,.62);border-radius:6px;pointer-events:none;white-space:pre;",document.body.appendChild(u);let h=()=>{let l=d(!1),m=l.tier||{};u.textContent=[`${l.build}  ${m.memory?"phone tier":"desktop tier"}${m.touch?" touch":""}  dpr ${l.dpr}  ${l.canvas[0]}x${l.canvas[1]}`,`gpu  geo ${l.geometryMB} + tex ${l.texturesMB} + targets ${l.targetsMB}${l.heapMB!=null?" + heap "+l.heapMB:""} = ${l.totalMB} MB`,`frame ${l.frame?l.frame.median+" ms (p90 "+l.frame.p90+")":"-"}  programs ${l.programs}${m.applied&&m.applied.length?"  ladder "+JSON.stringify(m.applied):""}`,`load  fetch ${l.load.fetched}  parse ${l.load.parsed}  build ${l.load.visited}  ready ${l.load.ready} ms  meadow ${l.load.meadowReady} ms`,l.lastVisit?`last visit: ${l.lastVisit}`:""].filter(Boolean).join(`
`)};setInterval(h,1e3),setTimeout(h,100)}return{frame(h){h>0&&h<500&&(n.push(h),n.length>240&&n.shift())},ready(){r=!0;try{localStorage.setItem(v0,"ready")}catch{}},snapshot:d}}var Gx=.7,sp=.7,ip=1.3,Vx=1.5,gl=.25,Ux=[2,3];function cp({camera:e,grid:t,eye:o=1.8,pad:n=Gx}){let r={grid:t,boxes:[],lines:[],trunk:null,eye:o,pad:n,room:1,close:!1,hold:!1};function s(f){let v=f.geometry.attributes.position;f.updateWorldMatrix(!0,!1);let k=new Q,b=new dt().setFromObject(f),g={N:112,x0:b.min.x,z0:b.min.z,cw:(b.max.x-b.min.x)/112,ch:(b.max.z-b.min.z)/112,h:new Float32Array(12544).fill(-1e9)};for(let y=0;y<v.count;y++){k.fromBufferAttribute(v,y).applyMatrix4(f.matrixWorld);let w=Math.min(111,Math.max(0,Math.floor((k.x-g.x0)/g.cw))),c=Math.min(111,Math.max(0,Math.floor((k.z-g.z0)/g.ch)))*112+w;k.y>g.h[c]&&(g.h[c]=k.y)}for(let y=0;y<6;y++){let w=g.h.slice();for(let S=0;S<112;S++)for(let c=0;c<112;c++){let E=S*112+c;if(w[E]>-1e8)continue;let z=-1e9;for(let[M,T]of[[1,0],[-1,0],[0,1],[0,-1]]){let A=c+M,C=S+T;if(A<0||C<0||A>=112||C>=112)continue;let B=w[C*112+A];B>z&&(z=B)}z>-1e8&&(g.h[E]=z)}}for(let y=0;y<12544;y++)g.h[y]<-1e8&&(g.h[y]=0);r.grid=g}function a(f,x){let v=r.grid;if(!v)return 0;let k=(f-v.x0)/v.cw-.5,b=(x-v.z0)/v.ch-.5;if(k<-1||b<-1||k>v.N||b>v.N)return 0;let g=Math.min(v.N-2,Math.max(0,Math.floor(k))),y=Math.min(v.N-2,Math.max(0,Math.floor(b))),w=Math.min(1,Math.max(0,k-g)),S=Math.min(1,Math.max(0,b-y)),c=v.h,E=v.N,z=c[y*E+g]*(1-w)+c[y*E+g+1]*w,M=c[(y+1)*E+g]*(1-w)+c[(y+1)*E+g+1]*w;return z*(1-S)+M*S}let i=new Q,d=new Q;function u(f,x,v){f.updateWorldMatrix(!0,!1),f.geometry.computeBoundingBox();let k=new Q;f.matrixWorld.decompose(new Q,new xo,k);let b=f.geometry.boundingBox.clone();b.min.x-=x/k.x,b.max.x+=x/k.x,b.min.y-=x/k.y,b.max.y+=x/k.y,b.min.z-=x/k.z,b.max.z+=x/k.z,r.boxes.push({mat:f.matrixWorld.clone(),inv:f.matrixWorld.clone().invert(),bb:b,tag:v})}function h(f,x){f.updateWorldMatrix(!0,!1);let v=f.geometry.attributes.position,k=new Q,b=[],g=0,y=0,w=-1e9;for(let B=0;B<v.count;B+=Math.max(1,Math.floor(v.count/2e3)))k.fromBufferAttribute(v,B).applyMatrix4(f.matrixWorld),b.push([k.x,k.z]),g+=k.x,y+=k.z,w=Math.max(w,k.y);g/=b.length,y/=b.length;let S=0,c=0,E=0;for(let[B,L]of b)S+=(B-g)**2,c+=(B-g)*(L-y),E+=(L-y)**2;let z=.5*Math.atan2(2*c,S-E),M=Math.cos(z),T=Math.sin(z),A=1e9,C=-1e9;for(let[B,L]of b){let R=(B-g)*M+(L-y)*T;A=Math.min(A,R),C=Math.max(C,R)}r.lines.push({ax:g+M*A,az:y+T*A,bx:g+M*C,bz:y+T*C,r:x,top:w+x})}function l(f,x){let v=f.dot(x);v<0&&f.addScaledVector(x,-v)}function m(f){let x=1e9;for(let k of r.boxes)x=Math.min(x,k.bb.clampPoint(i.copy(f).applyMatrix4(k.inv),i).applyMatrix4(k.mat).distanceTo(f));for(let k of r.lines){let b=k.bx-k.ax,g=k.bz-k.az,y=Math.min(1,Math.max(0,((f.x-k.ax)*b+(f.z-k.az)*g)/(b*b+g*g||1)));x=Math.min(x,Math.hypot(Math.max(0,Math.hypot(f.x-k.ax-y*b,f.z-k.az-y*g)-k.r),Math.max(0,f.y-k.top)))}let v=r.trunk;return v&&(x=Math.min(x,Math.hypot(Math.max(0,Math.hypot(f.x-v.x,f.z-v.z)-v.r),Math.max(0,f.y-v.top)))),x}function p(f){let x=e.position;for(let y of r.boxes){if(i.copy(x).applyMatrix4(y.inv),!y.bb.containsPoint(i))continue;let w=[i.x-y.bb.min.x,y.bb.max.x-i.x,1/0,y.bb.max.y-i.y,i.z-y.bb.min.z,y.bb.max.z-i.z],S=0;for(let c=1;c<6;c++)w[c]<w[S]&&(S=c);S===0?i.x=y.bb.min.x:S===1?i.x=y.bb.max.x:S===3?i.y=y.bb.max.y:S===4?i.z=y.bb.min.z:i.z=y.bb.max.z,x.copy(i.applyMatrix4(y.mat)),f&&(d.set(S===0?-1:S===1?1:0,S===3?1:0,S===4?-1:S===5?1:0).transformDirection(y.mat),l(f,d))}for(let y of r.lines){if(x.y>y.top)continue;let w=y.bx-y.ax,S=y.bz-y.az,c=w*w+S*S||1,E=Math.min(1,Math.max(0,((x.x-y.ax)*w+(x.z-y.az)*S)/c)),z=x.x-(y.ax+E*w),M=x.z-(y.az+E*S),T=Math.hypot(z,M);if(T<y.r){let A=y.r/Math.max(T,1e-4);x.x=y.ax+E*w+z*A,x.z=y.az+E*S+M*A,f&&T>1e-4&&l(f,d.set(z/T,0,M/T))}}let v=r.trunk;if(v&&x.y<v.top){let y=x.x-v.x,w=x.z-v.z,S=Math.hypot(y,w);if(S<v.r){let c=v.r/Math.max(S,1e-4);x.x=v.x+y*c,x.z=v.z+w*c,f&&S>1e-4&&l(f,d.set(y/S,0,w/S))}}let k=m(x);r.close=k<Ux[r.close?1:0];let b=r.close?Math.min(e.near,gl):r.was&&!r.hold?Vx:e.near;r.was=r.close,b!==e.near&&(e.near=b,e.updateProjectionMatrix());let g=Math.max(1.2,a(x.x,x.z)+r.eye);x.y<g&&(x.y=g,f&&f.y<0&&(f.y=0))}return{COLLIDE:r,solid:m,groundY:a,registerBox:u,registerLine:h,buildGroundGrid:s,collideCamera:p}}function lp({camera:e,controls:t,canvas:o,hud:n,stickEl:r,turnEl:s,collideCamera:a,fov0:i,touchFirst:d,onHeroKey:u,groundY:h=null,locked:l=()=>!1}){let m=n,p=0,f={on:!0,vel:new Q,yaw:0,pitch:0,roll:0,lookX:0,lookY:0,drag:!1,lastX:0,lastY:0,fov0:i,push:{f:0,r:0}};function x(){let _=new Q;e.getWorldDirection(_),f.pitch=Math.asin(Yo.clamp(_.y,-1,1)),f.yaw=Math.atan2(-_.x,-_.z),f.roll=0,f.vel.set(0,0,0),f.lookX=f.lookY=0}let v={f:0,r:0},k=!1;function b(){document.body.classList.contains("touch")||(document.body.classList.add("touch"),k=!0,m.setAttribute("aria-label","Drag to look around. Use the stick to move."))}let g=_=>{_.pointerId===f.dragId&&(f.drag=!1,document.body.classList.remove("dragging"))};o.addEventListener("pointerdown",_=>{if(!(l()||!f.on||_.button>1)&&(_.pointerType==="touch"&&b(),!f.drag)){f.drag=!0,f.dragId=_.pointerId,f.lastX=_.clientX,f.lastY=_.clientY,document.body.classList.add("dragging");try{o.setPointerCapture(_.pointerId)}catch{}}}),addEventListener("pointermove",_=>{if(l()||!f.on||!f.drag||_.pointerId!==f.dragId)return;let D=_.pointerType==="touch"?.003:.0016,F=$=>Math.max(-150,Math.min(150,$));f.lookX-=F(_.clientX-f.lastX)*D,f.lookY-=F(_.clientY-f.lastY)*D,f.lastX=_.clientX,f.lastY=_.clientY}),addEventListener("pointerup",g),addEventListener("pointercancel",g),o.addEventListener("lostpointercapture",g),o.addEventListener("contextmenu",_=>{_.preventDefault(),f.drag&&g({pointerId:f.dragId})});let y=r.querySelector(".knob"),w={id:-1,cx:0,cy:0,R:40};function S(_){let D=_.clientX-w.cx,F=_.clientY-w.cy,$=Math.hypot(D,F),Z=Math.min($/w.R,1),K=$>0?D/$:0,ne=$>0?F/$:0,ee=Z<.12?0:(Z-.12)/.88;v.r=K*ee,v.f=-ne*ee,y.style.transform=`translate(${(K*Z*w.R).toFixed(1)}px, ${(ne*Z*w.R).toFixed(1)}px)`}function c(_){_&&_.pointerId!==w.id||(w.id=-1,v.f=v.r=0,r.classList.remove("live"),y.style.transform="")}r.addEventListener("pointerdown",_=>{if(l()||w.id>=0)return;b();let D=r.getBoundingClientRect();w.cx=D.left+D.width/2,w.cy=D.top+D.height/2,w.id=_.pointerId,r.classList.add("live");try{r.setPointerCapture(_.pointerId)}catch{}S(_),_.preventDefault()}),r.addEventListener("pointermove",_=>{_.pointerId===w.id&&S(_)}),r.addEventListener("pointerup",c),r.addEventListener("pointercancel",c),r.addEventListener("lostpointercapture",c),d&&b();function E(_){if(l())return;let F=_>0&&Math.abs(f.lookX)+Math.abs(f.lookY)<1e-7&&!H()?1:1-Math.exp(-_*14),$=f.lookX*F,Z=f.lookY*F;f.lookX-=$,f.lookY-=Z,f.yaw+=$,f.pitch=Yo.clamp(f.pitch+Z,-1.25,1.25);let K=f.yaw,ne=f.pitch,ee=Math.cos(ne);f.push.f=(T.w?1:0)-(T.s?1:0)+v.f,f.push.r=(T.d?1:0)-(T.a?1:0)+v.r;let I=f.ground,re=I&&I.update(e.position,_),X=!!(re&&re.walk),J=X?C.set(-Math.sin(K),0,-Math.cos(K)):C.set(-Math.sin(K)*ee,Math.sin(ne),-Math.cos(K)*ee),N=B.set(Math.cos(K),0,-Math.sin(K)),Y=L.set(0,0,0);T.w&&Y.add(J),T.s&&Y.sub(J),T.d&&Y.add(N),T.a&&Y.sub(N),(v.f||v.r)&&Y.addScaledVector(J,v.f).addScaledVector(N,v.r);let O=Y.lengthSq()>0,j=h?h(e.position.x,e.position.z):0,q=j>.15?1-Math.min(1,Math.max(0,(e.position.y-j-6)/14)):0,P=re?re.speed:18,W=P+(Math.min(P,9)-P)*q;if(O){let te=Y.length();Y.multiplyScalar(W*Math.min(te,1)/te)}let G=O?4:6;if(O&&(p+=_,p>=.65&&m.classList.add("used")),f.vel.lerp(Y,1-Math.exp(-_*G)),!O&&f.vel.lengthSq()<1e-4&&f.vel.set(0,0,0),e.position.addScaledVector(f.vel,_),X)I.constrain(e.position,f.vel,_);else{e.position.y<1.2&&(e.position.y=1.2,f.vel.y<0&&(f.vel.y=0));let te=e.position.x-14.5,ae=e.position.z,oe=Math.hypot(te,ae);oe>300&&(e.position.x=14.5+te*300/oe,e.position.z=ae*300/oe)}f.roll=0,e.rotation.set(ne,K,0,"YXZ"),X||a(f.vel),t.target.copy(e.position).addScaledVector(J,60)}let z=new Set(["w","a","s","d"]);function M(_){return _ instanceof Element&&!!_.closest('input, select, textarea, [contenteditable="true"]')}addEventListener("keydown",_=>{if(l()||_.repeat||_.isComposing||_.metaKey||_.ctrlKey||_.altKey||M(_.target))return;let D=_.key.toLowerCase();if(D==="h"){f.ground?.guiding||u();return}z.has(D)&&(T[D]=!0,m.querySelector(`[data-key="${D}"]`).classList.add("held"),_.preventDefault())}),addEventListener("keyup",_=>{let D=_.key.toLowerCase();z.has(D)&&(T[D]=!1,m.querySelector(`[data-key="${D}"]`).classList.remove("held"))});let T={w:!1,a:!1,s:!1,d:!1};function A(){for(let _ in T)T[_]=!1;m.querySelectorAll(".held").forEach(_=>_.classList.remove("held")),f.drag=!1,document.body.classList.remove("dragging"),f.lookX=f.lookY=0,f.vel.set(0,0,0),c()}addEventListener("blur",A),addEventListener("focusin",_=>{M(_.target)&&A()}),addEventListener("visibilitychange",()=>{document.hidden&&A()});let C=new Q,B=new Q,L=new Q;function R(_){if(l()||!(T.w||T.a||T.s||T.d)||(e.getWorldDirection(C),C.y=0,C.lengthSq()<1e-6))return;C.normalize(),B.set(-C.z,0,C.x);let D=Math.max(t.getDistance(),8)*.2*_;L.set(0,0,0),T.w&&L.addScaledVector(C,D),T.s&&L.addScaledVector(C,-D),T.d&&L.addScaledVector(B,D),T.a&&L.addScaledVector(B,-D),e.position.add(L),t.target.add(L);let F=t.target.x-14.5,$=t.target.z,Z=Math.hypot(F,$);if(Z>260){let K=260/Z,ne=new Q(F*(K-1),0,$*(K-1));t.target.add(ne),e.position.add(ne)}}function H(){return T.w||T.a||T.s||T.d||!!(v.f||v.r)||f.drag||f.vel.lengthSq()>1e-4||Math.abs(f.lookX)+Math.abs(f.lookY)>1e-4}return{FLY:f,MOVE:v,KEYS:T,syncFromCamera:x,fly:E,walk:R,releaseMovement:A,enableTouch:b,active:H,get touchActive(){return k}}}function fp({renderer:e,q:t,touchFirst:o,dev:n,knobs:r,mirrorTarget:s,onDprChange:a,light:i=!1,hooks:d={}}){let u=o||t.get("tier")==="phone"||i;u&&(r.shadow=2048),n&&t.get("shadow")&&(r.shadow=+t.get("shadow"));let h=L=>Math.min(L,i?1:u?1.5:2),l=h(devicePixelRatio),m=()=>t.get("dpr")?Math.max(.5,Math.min(+t.get("dpr")||l,l)):l,p=m(),f=u?2e6:42e5,x=L=>{let R=innerWidth*innerHeight*L*L;return R>f?L*Math.sqrt(f/R):L},v={on:!t.has("capture")&&t.get("tier")!=="full"&&!t.get("dpr"),readyAt:0,t0:performance.now(),dts:[],span:0,period:1/0,late:0,calm:0,lastDown:0,lastStepUp:0,step:0,applied:[],undo:[],ups:[],ladder:u?[{dpr:1.25},{dpr:1},{kuwHalf:!0},{shadow:1024},{shadowHold:!0}]:[{dpr:1.5},{dpr:1.25},{mirror:256},{shadow:2048},{shadow:1024},{mirrorHalf:!0},{samples:0},{bladeNear:.5},{dpr:1}]},k=1/0;function b(){e.setDrawingBufferSize(innerWidth,innerHeight,x(p)),a()}function g(L){p=L,b()}let y,w=!1;function S(){clearTimeout(y),w=!1,y=setTimeout(()=>{w=innerWidth>0&&innerHeight>0},100)}function c(){return w?(w=!1,b(),!0):!1}function E(){typeof matchMedia=="function"&&matchMedia(`(resolution: ${devicePixelRatio}dppx)`).addEventListener("change",()=>{l=h(devicePixelRatio),p=Math.min(m(),k),S(),E()},{once:!0})}E();function z(L){let R=[];if(L.dpr!==void 0){if(L.dpr>=p)return null;let H=k;k=L.dpr,g(Math.min(p,k)),R.push(()=>{k=H,g(Math.min(m(),k))})}if(L.mirror){let H=s();if(!H)return null;let _=H.width;H.setSize(L.mirror,L.mirror),R.push(()=>H.setSize(_,_))}if(L.shadow){let H=r.shadow;r.shadow=Math.min(r.shadow||4096,L.shadow),R.push(()=>{r.shadow=H})}if(L.mirrorHalf){let H=r.mirrorHalf;r.mirrorHalf=!0,R.push(()=>{r.mirrorHalf=H})}if(L.shadowHold){let H=r.shadowHold;r.shadowHold=!0,R.push(()=>{r.shadowHold=H})}if(L.kuwHalf&&d.kuwHalf){let H=d.kuwHalf(!0);R.push(()=>d.kuwHalf(H))}if(L.samples!==void 0&&d.samples){let H=d.samples(L.samples);R.push(()=>d.samples(H))}if(L.bladeNear!==void 0&&d.bladeNear){let H=d.bladeNear(L.bladeNear);R.push(()=>d.bladeNear(H))}return v.applied.push(L),console.info("tier: "+JSON.stringify(L)+" (late frames)"),()=>{for(let H of R)H();v.applied.splice(v.applied.lastIndexOf(L),1),console.info("tier: back from "+JSON.stringify(L))}}let M=2e3,T=1e4;function A(L){return L.sort((R,H)=>R-H),L[Math.floor(L.length*.1)]}if(v.on&&typeof requestAnimationFrame=="function"){let L=[],R=0,H=performance.now(),_=D=>{let F=D-H;H=D,F>0&&F<200&&(L.push(F),R+=F),R>=M&&L.length>=30&&(v.period=Math.min(v.period,A(L)),L.length=0,R=0),!v.readyAt&&performance.now()-v.t0<6e4&&requestAnimationFrame(_)};requestAnimationFrame(D=>{H=D,requestAnimationFrame(_)})}function C(L,R,H=20){if(L>=200||(v.dts.push(L),v.span+=L,v.span<M||v.dts.length<30))return;let _=v.dts;v.dts=[],v.span=0,v.period=Math.min(v.period,A(_));let D=Math.max(1.5*v.period,H),F=0;for(let Z of _)Z>D&&F++;if(v.late=F/_.length,v.late>.2){if(v.calm=0,R-v.lastDown<4e3&&v.lastStepUp<v.lastDown)return;for(;v.step<v.ladder.length;){let Z=v.step++,K=z(v.ladder[Z]);if(K){v.undo.push({i:Z,undo:K}),v.lastDown=R;break}}return}v.calm=v.late<.02?v.calm+M:0;let $=v.undo[v.undo.length-1];v.calm<T||!$||(v.ups[$.i]||0)>=2||(v.undo.pop(),$.undo(),v.step=$.i,v.ups[$.i]=(v.ups[$.i]||0)+1,v.calm=0,v.lastStepUp=R)}return{memory:u,light:i,TIER:v,get dpr(){return p},fitDpr:x,applyDpr:g,tierApply:z,tierStep:C,wholeLadder:()=>{for(let L of v.ladder)z(L);v.step=v.ladder.length},requestResize:S,resizeForFrame:c,get resizePending(){return w}}}function yl(e,t){let o=e.capabilities.getMaxAnisotropy();e.capabilities.getMaxAnisotropy=()=>Math.min(t,o)}function up(e){let o=new Uint8Array(131072),n=30263;function r(l,m){let p=new Float32Array(l*m);for(let f=0;f<p.length;f++)n=Math.imul(n,1664525)+1013904223>>>0,p[f]=n/4294967296-.5;return(f,x)=>{let v=f*l/256,k=x*m/256,b=Math.floor(v),g=Math.floor(k),y=v-b,w=k-g,S=c=>p[c*l+b]*(1-y)+p[c*l+(b+1)%l]*y;return S(g)*(1-w)+S((g+1)%m)*w}}let s=r(256,256),a=r(108,132),i=r(36,95),d=r(21,18),u=l=>Math.min(255,Math.max(0,Math.round(127.5+255*l)));for(let l=0;l<256;l++)for(let m=0;m<256;m++){let p=2*(l*256+m),f=i(m,l);o[p]=u(.54*s(m,l)+.67*a(m,l)+.38*f),o[p+1]=u(1.08*d(m,l)+.46*f)}let h=new e.DataTexture(o,256,256,e.RGFormat);return h.wrapS=h.wrapT=e.RepeatWrapping,h.minFilter=h.magFilter=e.LinearFilter,h.needsUpdate=!0,h}function dp({renderer:e,samples:t,halfKuwahara:o=!1}){let n=new Xn(2,2,{minFilter:jn,magFilter:jn,colorSpace:Lo,samples:t});n.depthTexture=new ni(2,2),n.depthTexture.type=g1;let r=new Yr,s=new M1(-1,1,1,-1,0,1),a=new Lt({defines:{FAST:1,CEL:0},uniforms:{tPaper:{value:up(Ne)},tDiffuse:{value:n.texture},tDepth:{value:n.depthTexture},tBox:{value:null},uRes:{value:new Ae(2,2)},uRadius:{value:4},uGrain:{value:.04},uMix:{value:.12},uEdge:{value:.35},uSat:{value:1.1},uCel:{value:0},uSepia:{value:.1},uTime:{value:0},uNear:{value:.5},uFar:{value:6e3}},vertexShader:`varying vec2 vUv;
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
      }`});r.add(new Le(new Yn(2,2),a));let i=o,d,u;function h(){let M=i?jn:gr,T={type:Kn,minFilter:M,magFilter:M,depthBuffer:!1,generateMipmaps:!1};d?.dispose(),u?.dispose(),d=new Xn(2,2,{...T,minFilter:gr,magFilter:gr}),u=new Xn(2,2,T)}h();let l=new Lt({glslVersion:V0,uniforms:{tA:{value:null},uStep:{value:new Ae}},vertexShader:`varying vec2 vUv;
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
      }`}),m=new Lt({glslVersion:V0,uniforms:{tA:{value:null},uStep:{value:new Ae}},vertexShader:l.vertexShader,fragmentShader:`precision highp float;
      varying vec2 vUv;
      uniform sampler2D tA; uniform vec2 uStep;
      layout(location = 0) out vec4 oBox;
      void main(){
        vec4 row[5], sum = vec4(0.);
        for (int i = 0; i < 5; i++){ row[i] = texture2D(tA, vUv + float(i - 2) * uStep); sum += row[i]; }
        vec3 mean = sum.rgb * .2; float a = sum.a;
        for (int i = 0; i < 5; i++){ vec3 d = row[i].rgb - mean; a += dot(d, d); }
        oBox = vec4(mean, a * .2);
      }`}),p=new Yr,f=new Yr;p.add(new Le(new Yn(2,2),l)),f.add(new Le(new Yn(2,2),m));let x=(()=>{let M=e.getContext();return!!(M.getExtension("EXT_color_buffer_float")||M.getExtension("EXT_color_buffer_half_float"))})();x||console.warn("post: no float colour buffers - Kuwahara keeps the 100-tap loop");function v(){let M=e.getPixelRatio(),T=Math.floor(innerWidth*M),A=Math.floor(innerHeight*M);n.setSize(T,A);let C=i?.5:1;d.setSize(Math.ceil(T*C),Math.ceil(A*C)),u.setSize(d.width,d.height),a.uniforms.tDepth.value=n.depthTexture,a.uniforms.uRes.value.set(T,A)}v();let k=null,b=M=>{k=M};function g(M,T,A){a.uniforms.uNear.value=T.near,a.uniforms.uFar.value=T.far,e.setRenderTarget(n),e.render(M,T);let C=k?k(n,T):n.texture;a.uniforms.tDiffuse.value=C;let B=x&&!A.kuwLoop&&a.uniforms.uRadius.value===4&&a.uniforms.uMix.value>.001;if(B){let H=l.uniforms;H.tA.value=C,H.uStep.value.set(1/n.width,0),e.setRenderTarget(d),e.render(p,s),m.uniforms.tA.value=d.texture,m.uniforms.uStep.value.set(0,1/d.height),e.setRenderTarget(u),e.render(f,s),a.uniforms.tBox.value=u.texture}let L=a.defines,R=a.uniforms.uCel.value>.001?1:0;(L.FAST!==+B||L.CEL!==R)&&(L.FAST=+B,L.CEL=R,a.needsUpdate=!0),e.setRenderTarget(null),e.render(r,s)}async function y(M,T,A=null,C=[]){let B=e.getRenderTarget(),L=M.fog;try{e.setRenderTarget(n);let R=A?e.compileAsync(w(A),T,M):e.compileAsync(M,T),H=null;try{M.fog=null,H=C.length&&e.compileAsync(w(C),T,M)}finally{M.fog=L}let _=x&&Promise.all([p,f].map(F=>e.compileAsync(F,s)));e.setRenderTarget(null),a.defines.FAST=+x;let D=e.compileAsync(r,s);await Promise.all([R,H,_,D])}finally{e.setRenderTarget(B)}}let w=M=>({traverse:T=>M.forEach(T),traverseVisible(){}});function S(M,T,A){let C=e.getRenderTarget();try{e.setRenderTarget(n),e.compile(w([M]),A,T)}finally{e.setRenderTarget(C)}}function c(M){n.samples!==M&&(n.samples=M,n.dispose())}function E(M){i!==!!M&&(i=!!M,h(),v())}return{material:a,resize:v,render:g,setDay:b,prepare:y,prepareOne:S,targets:()=>[{name:"painterly "+n.samples+"x",w:n.width,h:n.height,bpp:8*(n.samples+1)},{name:"kuwahara",w:d.width,h:d.height,bpp:16}],setSamples:c,setKuwaharaHalf:E,get kuwaharaHalf(){return i},get samples(){return n.samples},get target(){return n}}}function x0(e,t,o){let n=Math.max(0,Math.min(1,(o-e)/(t-e)));return n*n*(3-2*n)}function mp(e,t){let o=e?.uniforms?.uGroundBox?.value;if(!o)return 0;let n=Math.max(o.x-t.x,0,t.x-o.x-o.z),r=Math.max(o.y-t.z,0,t.z-o.y-o.w),s=Math.hypot(n,r);return s<=8?1:1-x0(8,32,s)*(1-x0(.06,.16,(t.y-.02)/s))}function pp(e,t,o,n){let r=e?.tex?.image,s=e?.uniforms?.uGroundBox?.value;if(!r?.data||!s||t.y>10||t.y<.5)return o;let{width:a,height:i,data:d}=r,u=(t.x-s.x)*a/s.z-1,h=(t.z-s.y)*i/s.w-1;if(!(u>=-.5&&h>=-.5&&u<a-1&&h<i-1))return o;let l=Math.max(0,u),m=Math.max(0,h),p=Math.floor(l),f=Math.floor(m),x=l-p,v=m-f,k=4*(p+f*a)+3,b=k+4*a,g=d[k]+(d[k+4]-d[k])*x,y=d[b]+(d[b+4]-d[b])*x,w=8-(g+(y-g)*v)*(16/255),S=x0(2.9,6.3,w)*(1-x0(5.5,10,t.y));return o+(Math.min(n?.085:.13,o)-o)*S}var Ps=class e extends Le{constructor(t,o={}){super(t),this.isReflector=!0,this.type="Reflector",this.camera=new oi;let n=this,r=o.color!==void 0?new Qe(o.color):new Qe(8355711),s=o.textureWidth||512,a=o.textureHeight||512,i=o.clipBias||0,d=o.shader||e.ReflectorShader,u=o.multisample!==void 0?o.multisample:4,h=new S1,l=new Q,m=new Q,p=new Q,f=new We,x=new Q(0,0,-1),v=new At,k=new Q,b=new Q,g=new At,y=new We,w=new We,S=this.camera,c=new Xn(s,a,{samples:u,type:Kn}),E=new We;this.projectionInverse=E,o.soft&&(c.texture.generateMipmaps=!0,c.texture.minFilter=v1,c.depthTexture=new ni(s,a));let z=new Lt({name:d.name!==void 0?d.name:"unspecified",uniforms:b1.clone(d.uniforms),fragmentShader:d.fragmentShader,vertexShader:d.vertexShader});z.uniforms.tDiffuse.value=c.texture,z.uniforms.color.value=r,z.uniforms.textureMatrix.value=y,this.material=z,this.onBeforeRender=function(M,T,A){if(n.holdAll&&!n.holdDirection||(m.setFromMatrixPosition(n.matrixWorld),p.setFromMatrixPosition(A.matrixWorld),f.extractRotation(n.matrixWorld),l.set(0,0,1),l.applyMatrix4(f),k.subVectors(m,p),k.dot(l)>0))return;if(k.reflect(l).negate(),k.add(m),f.extractRotation(A.matrixWorld),x.set(0,0,-1),x.applyMatrix4(f),x.add(p),b.subVectors(m,x),b.reflect(l).negate(),b.add(m),S.position.copy(k),n.holdAll){S.updateMatrixWorld(),y.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),y.multiply(w),y.multiply(S.matrixWorldInverse),y.multiply(n.matrixWorld);return}if(S.up.set(0,1,0),S.up.applyMatrix4(f),S.up.reflect(l),S.lookAt(b),S.far=A.far,S.updateMatrixWorld(),S.projectionMatrix.copy(A.projectionMatrix),S.projectionMatrix.elements[8]*=-1,n.margin>1){let _=S.projectionMatrix.elements,D=n.margin;_[0]/=D,_[5]/=D,_[8]/=D,_[9]/=D}{let _=S.projectionMatrix.elements,D=_[14]/(_[10]-1),F=6e4;_[10]=-(F+D)/(F-D),_[14]=-2*F*D/(F-D)}w.copy(S.projectionMatrix),y.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),y.multiply(S.projectionMatrix),y.multiply(S.matrixWorldInverse),y.multiply(n.matrixWorld),h.setFromNormalAndCoplanarPoint(l,m),h.applyMatrix4(S.matrixWorldInverse),v.set(h.normal.x,h.normal.y,h.normal.z,h.constant);let C=S.projectionMatrix;if(g.x=(Math.sign(v.x)+C.elements[8])/C.elements[0],g.y=(Math.sign(v.y)+C.elements[9])/C.elements[5],g.z=-1,g.w=(1+C.elements[10])/C.elements[14],v.multiplyScalar(2/v.dot(g)),C.elements[2]=v.x,C.elements[6]=v.y,C.elements[10]=v.z+1-i,C.elements[14]=v.w,n.holdTexture)return;E.copy(C).invert(),n.visible=!1;let B=M.getRenderTarget(),L=M.xr.enabled,R=M.shadowMap.autoUpdate;M.xr.enabled=!1,M.shadowMap.autoUpdate=!1,M.setRenderTarget(c),M.state.buffers.depth.setMask(!0),M.autoClear===!1&&M.clear(),M.render(T,S),M.xr.enabled=L,M.shadowMap.autoUpdate=R,M.setRenderTarget(B);let H=A.viewport;H!==void 0&&M.state.viewport(H),n.visible=!0},this.getRenderTarget=function(){return c},this.dispose=function(){c.dispose(),n.material.dispose()}}};Ps.ReflectorShader={name:"ReflectorShader",uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null}},vertexShader:`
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

		}`};function hp(e){let t=null,o=!1,n=!1,r=!1,s=0,a=e.ANY_SAMPLES_PASSED_CONSERVATIVE;return{update(i){return i||(n=r=!1,s=0),t&&!o&&e.getQueryParameter(t,e.QUERY_RESULT_AVAILABLE)&&(r=n&&!e.getQueryParameter(t,e.QUERY_RESULT),e.deleteQuery(t),t=null),r},begin(i){t||i<s||!e.createQuery||e.isContextLost()||(t=e.createQuery(),t&&(n=o=!0,e.beginQuery(a,t),s=i+(r?75:240)))},end(){o&&(e.endQuery(a),o=!1)}}}function vp(e,t,o,n,r=!1){return e&&o>=0&&o<(t?330:r?125:n?63:32)}function xp({renderer:e,camera:t,scene:o,memoryTier:n,time:r,shadow:s,boatWaterline:a,sun:i,dev:d=[],ground:u=null,mirror:{MIRROR:h,MIRROR_KEEP:l,LOD:m,knobs:p,applyBladeLod:f,skip:x=[],leaf:v=null,holdFrame:k=null,lods:b=null}}){let g=new Ps(new si(2620,72),{clipBias:0,textureWidth:512,textureHeight:512,color:16777215,soft:!0,multisample:n&&!(typeof location<"u"&&/[?&]mmsaa=4/.test(location.search))?0:4});g.margin=n?1.12:1;{let R=e.getContext();!R.getExtension("EXT_color_buffer_float")&&!R.getExtension("EXT_color_buffer_half_float")&&(g.getRenderTarget().texture.type=x1)}g.rotation.x=-Math.PI/2,g.position.set(14.5,.02,0);let y=g.material;y.uniforms.uTime=r,y.uniforms.uAway={value:0},Object.assign(y.uniforms,{uShMatrix:s.matrix,uShMap:s.map,uShSize:s.size,uShOn:s.on,uShLite:s.lite}),y.uniforms.uBoatPointCount={value:0},y.uniforms.uBoatPlanes={value:Array.from({length:32},()=>new Q)},y.uniforms.uBoatCenter={value:new Ae},a.then(R=>{$x(R).forEach((H,_)=>y.uniforms.uBoatPlanes.value[_].set(...H)),y.uniforms.uBoatCenter.value.set(...R.center),y.uniforms.uBoatPointCount.value=R.polygon.length}).catch(R=>console.error(R));let w=g.getRenderTarget(),S=hp(e.getContext()),c=-1/0;Object.assign(y.uniforms,{tMirrorDepth:{value:w.depthTexture},uMirrorProjInv:{value:g.projectionInverse},uMirrorRad:{value:new Ae(1,1)},uMirrorSize:{value:new Ae(w.width,w.height)},uSoft:{value:new Ae(.008,1)}}),y.uniforms.uSun=i;let E=Array.from({length:6},()=>new At(0,0,0,0));y.uniforms.uRip={value:E},y.uniforms.uGlitter={value:new At(.1,1.05,.14,.78)},Object.assign(y.uniforms,{uBoatAxis:ft.axis,uBoatHeave:ft.heave,uBoatRoll:ft.roll,uBoatPitch:ft.pitch}),y.uniforms.uCamF={value:new Ae(0,-1)},y.uniforms.uVfov={value:Yo.degToRad(t.fov)},y.uniforms.uCamPitch={value:0},u&&Object.assign(y.uniforms,u.uniforms,{uBedTile:Qr.bed}),n&&(y.defines=Object.assign(y.defines||{},{CHEAP_WATER:""}));for(let R of d)y.defines=Object.assign(y.defines||{},{["WDEV_"+R.toUpperCase()]:""});g.updateMatrixWorld(!0),y.uniforms.uSeaWorldInverse={value:g.matrixWorld.clone().invert()},y.polygonOffset=!1,u&&(y.blending=f1,y.blendSrcAlpha=u1,y.blendDstAlpha=d1),y.vertexShader=`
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
    }`,y.fragmentShader=`
    ${lo}
    ${u?`#define WATER_GROUND
`+zn+G1:""}
    ${Ru}
    ${Z1}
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
    }`;{let R=g.onBeforeRender,H=new ao,_=new We,D=[];g.drawMirror=function(...$){if(p.noMirror)return;let Z=p.mirrorHoldMode!=="texture";g.holdAll=M&&Z,g.holdDirection=p.mirrorHoldMode==="direction",g.holdTexture=M&&!Z;let K=()=>{R.apply(this,$);let re=g.camera.projectionMatrix.elements;y.uniforms.uMirrorRad.value.set(re[0]/2,re[5]/2),y.uniforms.uMirrorSize.value.set(w.width,w.height)};if(M){(!g.holdAll||g.holdDirection)&&K();return}T.copy(t.matrixWorld),A.copy(t.projectionMatrix),c=performance.now(),b&&b.mirror(),h.value=1;let ne=s.lite.value;ne&&p.mirrorPlain!==!1&&(s.lite.value=2);let ee=l.value;p.mirrorKeep===void 0&&(l.value=pp(u,t.position,ee,n));let I=p.mirrorKeep===void 0?mp(u,t.position):0;f(t,l.value,m.value>=.5,p.lodRangeOff,!0,I),v&&v.mirror();for(let re of x)D.push(re.visible),re.visible=!1;try{K()}finally{h.value=0,s.lite.value=ne,l.value=ee;for(let re=x.length-1;re>=0;re--)x[re].visible=D.pop();v&&v.main(),b&&b.main(),f(t,1,m.value>=.5,p.lodRangeOff)}};let F=o.onAfterShadows;o.onAfterShadows=function($,Z,K){F&&F.apply(this,arguments),!(K!==t||!g.visible)&&(_.multiplyMatrices(K.projectionMatrix,K.matrixWorldInverse),H.setFromProjectionMatrix(_),(!g.frustumCulled||H.intersectsObject(g))&&g.drawMirror($,Z,K))},g.onBeforeRender=function($,Z,K){K===t&&S.begin(performance.now())},g.onAfterRender=function($,Z,K){K===t&&S.end()}}g.renderOrder=1,o.add(g);let z=new Q,M=!1,T=new We,A=new We,C=()=>p.mirrorHold!==void 0&&p.mirrorHold!==null?!!p.mirrorHold:(p.mirrorHalf!==void 0?p.mirrorHalf:n)&&!p.mirrorEveryFrame&&!!(k?k():(B++&1)===1),B=0;function L(R,H,_=!1,D=null){let F=D?Math.hypot(R.position.x-D.x,R.position.z-D.z):1/0,$=_?0:Yo.smoothstep(F,3.2,6.4);H.value=g.position.y=.02+$*(X1(y.uniforms.uTime.value)-.02),g.updateMatrixWorld(),y.uniforms.uSeaWorldInverse.value.copy(g.matrixWorld).invert(),R.updateWorldMatrix(!0,!1);let Z=T.equals(R.matrixWorld)&&A.equals(R.projectionMatrix),K=S.update(Z),ne=performance.now()-c;p.mirrorHold!=null||p.mirrorEveryFrame||p.mirrorHalf===!1?M=C()&&(p.mirrorHold!=null||Z):M=vp(Z,K,ne,n,C()),!(M&&p.mirrorHoldMode!=="texture")&&(R.getWorldDirection(z),g.material.uniforms.uCamPitch.value=Math.min(Math.max(-z.y,0),1),g.material.uniforms.uVfov.value=Yo.degToRad(R.fov),z.y=0,z.lengthSq()>1e-6&&(z.normalize(),g.material.uniforms.uCamF.value.set(z.x,z.z)))}return{mesh:g,updateCamera:L,ripples:E}}function $x({polygon:e,center:t}){return e.map(([o,n],r)=>{let[s,a]=e[(r+1)%e.length],i=Math.hypot(s-o,a-n);if(!i)return[0,0,1];let d=(a-n)/i,u=(o-s)/i;return[d,u,d*(o-t[0])+u*(n-t[1])]})}var g0=.008333333333333333,wl=e=>{let t=Math.sin(e*127.1+37.7)*43758.5453;return t-Math.floor(t)};function gp(e,t,o,n){return{d:[0,0],v:[0,0],a:[0,0],w:2*Math.PI*e,damping:t,drag:o,stiffening:n}}function wp(){return{remainder:0,trunk:gp(.29,.38,.45,1.8),branches:Array.from({length:6},(e,t)=>gp(.53+.3*wl(t),.3+.12*wl(t+9),.95+.35*wl(t+3),2.2))}}function yp(e,t,o,n){let r=Math.hypot(...t),s=e.drag*r/(1+r*r/36),a=e.w*e.w*(1+e.stiffening*(e.d[0]**2+e.d[1]**2));for(let i=0;i<2;i++)e.a[i]=s*t[i]-a*e.d[i]-2*e.damping*e.w*e.v[i]-.24*(o?.[i]||0),e.v[i]+=e.a[i]*n,e.d[i]+=e.v[i]*n}function bp(e,t,o,n){if(!(!Number.isFinite(t)||t<=0))for(e.remainder+=Math.min(t,.1);e.remainder+1e-10>=g0;)yp(e.trunk,o,null,g0),e.branches.forEach((r,s)=>yp(r,n[s],e.trunk.a,g0)),e.remainder-=g0}var Ws={centers:[[28.627,9.169,-3.422],[29.807,11.739,-3.172],[30.407,10.414,-3.072],[32.167,10.289,-3.572],[31.942,8.319,-2.247],[33.517,13.904,-2.997]],radii:[[2.115,1.411,1.964],[2.037,1.334,1.479],[1.698,1.601,3.128],[1.271,1.77,2.013],[2.313,.917,1.503],[1.833,1.882,1.164]],right:[1,0,0],depth:[0,0,1]};function Sp({wind:e,collide:t}){let o={base:3,height:17,cx:24,cz:3,tmp:new Ae,bbox:null,dynamics:wp(),uTrunk:{value:new Ae},uBranch:{value:Array.from({length:6},()=>new Ae)},uBase:{value:3},uHeight:{value:17},uFlutter:{value:0},uCentre:{value:new Ae},uWidth:{value:12},init(d){this.bbox?this.bbox.union(d):this.bbox=d.clone(),d=this.bbox,this.base=d.min.y,this.height=d.max.y-d.min.y,this.cx=(d.min.x+d.max.x)/2,this.cz=(d.min.z+d.max.z)/2,this.uBase.value=this.base,this.uHeight.value=this.height,this.uCentre.value.set(this.cx,this.cz),this.uWidth.value=Math.max(d.max.x-d.min.x,d.max.z-d.min.z),t.trunk&&(t.trunk.top=this.base+.55*this.height)},step(d){let u=e();u.at(this.cx,this.base+this.height*.78,this.cz,this.tmp);let h=this.tmp.toArray();this.uFlutter.value=this.tmp.length();let l=Array.from({length:6},(m,p)=>{let f=p*2.39996323;return u.at(this.cx+Math.cos(f)*this.uWidth.value*.3,this.base+this.height*(.42+p*.095),this.cz+Math.sin(f)*this.uWidth.value*.3,this.tmp),this.tmp.toArray()});bp(this.dynamics,d,h,l),this.uTrunk.value.fromArray(this.dynamics.trunk.d),this.uBranch.value.forEach((m,p)=>m.fromArray(this.dynamics.branches[p].d))}},n={centers:{value:Ws.centers.map(d=>new Q(d[0],d[1],d[2]))},radii:{value:Ws.radii.map(d=>new Q(...d))},right:{value:new Q(...Ws.right)},depth:{value:new Q(...Ws.depth)}},r=`#include <map_fragment>
    float leafChroma = max(diffuseColor.r,max(diffuseColor.g,diffuseColor.b))
                     - min(diffuseColor.r,min(diffuseColor.g,diffuseColor.b));
    diffuseColor.a *= smoothstep(.026,.050,leafChroma);



    float leafFoot = fwidth(vMapUv.x) * 1254.0;
    diffuseColor.a *= clamp(1.0 + 0.6 * log2(max(leafFoot, 1.0)), 1.0, 3.0);`;function s(d){if(d&&d.isCompressedTexture){d.userData.bled=!0;return}if(!d||!d.image||d.userData.bled)return;let u=performance.now(),h=d.image.width,l=d.image.height,m=document.createElement("canvas");m.width=h,m.height=l;let p=m.getContext("2d",{willReadFrequently:!0});p.drawImage(d.image,0,0);let f=p.getImageData(0,0,h,l),x=f.data,v=h*l,k=new Float32Array(v),b=0,g=0,y=0,w=0;for(let M=0;M<v;M++){let T=x[M*4],A=x[M*4+1],C=x[M*4+2],B=(Math.max(T,A,C)-Math.min(T,A,C))/255,L=Math.min(Math.max((B-.05)/.07,0),1),R=L*L*(3-2*L);k[M]=R,R>.95&&(b+=T,g+=A,y+=C,w++)}let S=b/Math.max(w,1),c=g/Math.max(w,1),E=y/Math.max(w,1),z=228;for(let M=0;M<v;M++){let T=k[M],A=M*4;if(T<.5)x[A]=S,x[A+1]=c,x[A+2]=E;else if(T<1)for(let C=0;C<3;C++)x[A+C]=Math.min(255,Math.max(0,(x[A+C]-(1-T)*z)/T));x[A+3]=Math.round(T*255)}p.putImageData(f,0,0),d.image=m,d.needsUpdate=!0,d.userData.bled=!0,console.info(`leaf atlas: ${w} leaf texels of ${v}, backdrop -> (${S|0},${c|0},${E|0}), ${(performance.now()-u).toFixed(0)} ms`)}return{Tree:o,TREE_VOLUME:n,LEAF_CUTOUT:r,BARK_DECL:`attribute float _girth; attribute vec3 _grain; varying float vGirth;
#define WOOD_REST (_girth > 0. ? _grain : position)
`,bleedLeafAtlas:s,BARK_GIRTH:`
 vGirth = _girth > 0. ? _girth : 1.;
`}}function Mp({scene:e,oilSun:t,plasterLive:o,visibleSunOn:n,shadow:r,knobs:s}){let a=new Ho,i={base:new Q(-.84,-.242,-.485).normalize(),light:null,t:.5};{let m=new B1("#ffedd2",.55);m.castShadow=!0,m.shadow.mapSize.set(4096,4096);let p=m.shadow.camera;p.left=-To.half,p.right=To.half,p.top=To.half,p.bottom=-To.half,p.near=To.near,p.far=To.far,m.shadow.bias=-8e-5,m.shadow.normalBias=.055;let f=new Xr;f.position.set(8,2,0),a.add(f),m.target=f,a.add(m),a.add(new C1("#f4f2e8","#aeb492",.45)),i.light=m,d(.5)}function d(m){i.t=m;let p=(m-.5)*Math.PI*.85,f=i.base.clone().applyAxisAngle(new Q(0,1,0),p);t.value.copy(f).negate(),i.light.position.copy(f.multiplyScalar(-420)).add(i.light.target.position)}function u(m){o.value=m?1:0,n.value=m?1:0,m?e.add(a):e.remove(a)}function h(){if(!i.light)return;let m=s.shadow||4096;if(m!==i.light.shadow.mapSize.x){i.light.shadow.mapSize.set(m,m),i.light.shadow.map&&(i.light.shadow.map.dispose(),i.light.shadow.map=null);let p=4096/m;i.light.shadow.bias=-8e-5*p,i.light.shadow.normalBias=.055*p}}function l(){i.light&&(i.light.shadow.map&&(r.map.value=i.light.shadow.map.texture,r.matrix.value.copy(i.light.shadow.matrix),r.size.value.copy(i.light.shadow.mapSize)),r.on.value=a.parent===e&&i.light.shadow.map?r.strength??1:0)}return{SUN:i,sunRig:a,placeSun:d,setLiveLight:u,updateShadowMapSize:h,updateShadowUniforms:l}}var y0=e=>e.userData.castIndex||e.geometry.index;function Ep({renderer:e,light:t,knobs:o}){let n=e.shadowMap,r=n.render,s=e.getContext(),a=new Ho,i=new WeakSet,d=new WeakMap,u=[],h=[],l=[],m=[],p=[],f=[],x=null,v=!0,k=[],b=new Mo,g=new Q,y=new We,w=new Q,S=!0,c=null,E=2,z=.1,M=3;function T(I,re,X,J,N=!1){let Y=I.geometry;if(!Y||I.isInstancedMesh||I.isBatchedMesh||I.isSkinnedMesh||I.morphTargetInfluences||(!Y.boundingSphere&&Y.attributes.position?.array&&Y.computeBoundingSphere(),!Y.boundingSphere||!isFinite(Y.boundingSphere.radius)||!re.camera.isOrthographicCamera))return null;b.copy(Y.boundingSphere).applyMatrix4(I.matrixWorld);let O=re.camera,j=X*O.zoom/(O.right-O.left),q=J*O.zoom/(O.top-O.bottom),P=Y.attributes._flower_root&&Y.attributes.flowerWind?.normalized,W=P||N&&!I.customDepthMaterial?.52:E+z*b.radius,G,te;if((P||N)&&Y.boundingBox&&!Y.boundingBox.isEmpty()){y.multiplyMatrices(re.matrix,I.matrixWorld);let me=y.elements;Y.boundingBox.getCenter(g).applyMatrix4(y),Y.boundingBox.getSize(w).multiplyScalar(.5),G=(Math.abs(me[0])*w.x+Math.abs(me[4])*w.y+Math.abs(me[8])*w.z)*X+W*j,te=(Math.abs(me[1])*w.x+Math.abs(me[5])*w.y+Math.abs(me[9])*w.z)*J+W*q}else g.copy(b.center).applyMatrix4(re.matrix),G=(b.radius+W)*j,te=(b.radius+W)*q;let ae=Math.max(0,Math.floor(g.x*X-G)-M),oe=Math.min(X,Math.ceil(g.x*X+G)+M),ie=Math.max(0,Math.floor(g.y*J-te)-M),de=Math.min(J,Math.ceil(g.y*J+te)+M);return isFinite(ae+ie+oe+de)?oe>ae&&de>ie?[ae,ie,oe,de]:[0,0,0,0]:null}let A=I=>(I[2]-I[0])*(I[3]-I[1]);function C(I,re){I[0]=Math.min(I[0],re[0]),I[1]=Math.min(I[1],re[1]),I[2]=Math.max(I[2],re[2]),I[3]=Math.max(I[3],re[3])}function B(I,re){if(!k.length)return 0;if(k.length===1)return A(k[0])/(I*re);let X=k[0].slice(),J=0;for(let N of k)C(X,N),J+=A(N);return k.length>1&&A(X)<=J&&(k.length=1,k[0]=X,J=A(X)),J/(I*re)}let L={builds:0,reason:"",staticCasters:0,dynamicCasters:0,build:{tris:0,calls:0},frame:{tris:0,calls:0}},R=()=>{},H=I=>!!(I.userData.shadowDynamic||I.customDepthMaterial&&!I.userData.shadowStatic||I.isSkinnedMesh||I.morphTargetInfluences||i.has(I)),_=I=>{p.push(I,I.visible,I.side,I.shadowSide,I.alphaTest,I.map,I.alphaMap)};function D(I){u.length=h.length=m.length=p.length=0;let re=t.shadow;p.push(re.mapSize.x,re.mapSize.y);for(let X of re.matrix.elements)p.push(X);I.traverseVisible(X=>{if(!X.castShadow||!(X.isMesh||X.isLine||X.isPoints))return;let J=d.get(X);if(J&&!i.has(X)&&!X.matrixWorld.equals(J.matrix)&&i.add(X),H(X)){m.push(X);return}u.push(X);let N=X.geometry;J&&J.index!==y0(X)&&h.push(X),p.push(X,N,N.drawRange.start,N.drawRange.count,X.frustumCulled,X.customDepthMaterial),Array.isArray(X.material)?X.material.forEach(_):_(X.material)}),L.staticCasters=u.length,L.dynamicCasters=m.length}let F=I=>I.isMesh&&!I.isInstancedMesh&&!I.isBatchedMesh&&!Array.isArray(I.material)&&!I.material.displacementMap&&(!I.customDepthMaterial||I.customDepthMaterial.userData.warped);function $(I,re,X){let J=null;for(let N of h){let Y=N.userData.lod,O=d.get(N).index,j=y0(N);if(!F(N)||!Y||!Y.far||!(O===Y.far&&j===Y.near||O===Y.near&&j===Y.far))return null;let q=T(N,I,re,X,!0);if(!q||!A(q))return null;J?C(J,q):J=q}return J&&A(J)<.5*re*X?J:null}let Z=()=>{if(p.length!==f.length)return!0;for(let I=0;I<p.length;I++)if(p[I]!==f[I])return!0;return!1},K=(I,re)=>{let X=new Xn(I,re,{minFilter:gr,magFilter:gr});return X.texture.name="sun.shadowCache",X},ne=(I,re)=>{let X=e.info.render,J=X.triangles,N=X.calls;I(),re.tris=X.triangles-J,re.calls=X.calls-N};return n.render=function(I,re,X){let J=o.shadowCache===!1||this.type===i1;if(J&&x&&(x.dispose(),x=null,f.length=0),J||!this.enabled||!this.autoUpdate&&!this.needsUpdate||I.length!==1||I[0]!==t)return r.call(this,I,re,X);let N=t.shadow,Y=N.mapSize.x,O=N.mapSize.y,j=e.getRenderTarget(),q=e.getActiveCubeFace(),P=e.getActiveMipmapLevel();if(N.map||(N.map=K(Y,O),N.map.texture.name=t.name+".shadowMap",N.camera.updateProjectionMatrix()),N.updateMatrices(t),(!x||x.width!==Y||x.height!==O)&&(x&&x.dispose(),x=K(Y,O),v=!0,L.reason="size"),D(re),Z()&&(v=!0,L.reason=L.reason||"casters"),v||h.length){let ie=v||o.shadowPartial===!1?null:$(N,Y,O);if(ie){let[me,he,xe,ge]=ie;x.scissor.set(me,he,xe-me,ge-he),x.scissorTest=!0;for(let Me of u){let Re=F(Me)&&T(Me,N,Y,O,!0);Re&&(Re[0]>=xe||Re[1]>=ge||Re[2]<=me||Re[3]<=he)&&l.push(Me)}}let de=N.map;N.map=x;for(let me of m)me.castShadow=!1;for(let me of l)me.castShadow=!1;try{this.needsUpdate=!0,ne(()=>r.call(this,I,re,X),L.build)}finally{for(let me of m)me.castShadow=!0;for(let me of l)me.castShadow=!0;l.length=0,N.map=de,x.scissorTest=!1}for(let me of u){let he=d.get(me);he?(he.matrix.copy(me.matrixWorld),he.index=y0(me)):d.set(me,{matrix:me.matrixWorld.clone(),index:y0(me)})}f.length=0;for(let me of p)f.push(me);v=!1,L.builds++,L.builtAt=performance.now(),L.lastReason=L.reason||"indices",L.reason="",ie?k.push(ie):S=!0}let W=S||o.shadowPartial===!1||N.map!==c?1:B(Y,O),G=W>.5;c=N.map,L.copied=G?1:W,e.setRenderTarget(N.map);let te=e.properties,ae=e.state;if(ae.setScissorTest(!1),ae.bindFramebuffer(s.READ_FRAMEBUFFER,te.get(x).__webglFramebuffer),ae.bindFramebuffer(s.DRAW_FRAMEBUFFER,te.get(N.map).__webglFramebuffer),G)s.blitFramebuffer(0,0,Y,O,0,0,Y,O,s.COLOR_BUFFER_BIT|s.DEPTH_BUFFER_BIT,s.NEAREST);else for(let ie of k)s.blitFramebuffer(ie[0],ie[1],ie[2],ie[3],ie[0],ie[1],ie[2],ie[3],s.COLOR_BUFFER_BIT|s.DEPTH_BUFFER_BIT,s.NEAREST);ae.bindFramebuffer(s.READ_FRAMEBUFFER,null),ae.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),k.length=0,S=!1;for(let ie of m){let de=T(ie,N,Y,O);if(!de){S=!0;break}A(de)&&k.push(de)}a.children=m;let oe=e.clear;e.clear=R;try{this.needsUpdate=!0,ne(()=>r.call(this,I,a,X),L.frame)}finally{e.clear=oe,a.children=[]}e.setRenderTarget(j,q,P),this.needsUpdate=!1},{stats:L,invalidate:(I="invalidate")=>{v=!0,L.reason=I},get cache(){return x}}}function zp(e,t,o){if(!o.bbox||t.x<=0||!e.isPerspectiveCamera)return!1;let n=e.projectionMatrix.elements;if(!(n[0]>0&&n[5]>0)||n[1]||n[4])return!1;e.updateWorldMatrix(!0,!1);let r=e.matrixWorld.elements,s=r[0]/n[0],a=r[4]/n[5];if(!(-r[8]+s*n[8]+a*n[9]>Math.abs(s)+Math.abs(a)))return!1;let d=0;for(let h of o.uBranch.value)d=Math.max(d,h.length());let u=5+2*o.uTrunk.value.length()+4*d;return r[12]>o.bbox.max.x+u}var Kx=18/36;function w0(e){return 2*Math.atan(Kx/Math.min(Math.max(e,1),2.4))*180/Math.PI}console.assert(Math.abs(w0(2.4)-23.5366)<.001,"heroFov(2.4) must be the hero lens, 36 mm on 36 mm at 2.4:1");var bl=-.135;function Xx(e){let t=Math.min(Math.max((e-2.4)/1.1555555555555554,0),1),o=Math.min(Math.max((e-1)/.6,0),1);return(bl+t*(-.2068-bl))*o}var kp=.122,hb={w:3840,h:1600,ax:3840*(.5-bl),ay:1600*(.5+kp)};function Tp({canvas:e}){let t=new oi(w0(innerWidth/innerHeight),innerWidth/innerHeight,1.5,6e3),o={shift:kp,hold:1};function n(){t.setViewOffset(innerWidth,innerHeight,Xx(innerWidth/innerHeight)*innerWidth*o.hold,-o.shift*innerHeight*o.hold,innerWidth,innerHeight)}n();let r=new Q(3,4.45,120),s=new Q(8,4.45,0);t.position.copy(r);let a=null,i=null,d={target:s.clone(),update(){a?.update()},getDistance:()=>t.position.distanceTo(d.target)};e.style.touchAction="none";let u=()=>i||=import("./OrbitControls-JE5H5POP.js").then(({OrbitControls:b})=>{let g=new b(t,e);g.target=d.target,g.enableDamping=!0,g.dampingFactor=.06,g.minDistance=6,g.maxDistance=320,g.maxPolarAngle=Math.PI*.495,g.enabled=!h.on,a=g}),h=null,l=()=>{};function m(b){h=b.FLY,l=()=>b.syncFromCamera()}function p(b,g,y,w,S,c){return t.position.set(b,g,y),t.lookAt(w,S,c),l(),{eye:t.position.toArray(),yaw:h.yaw,pitch:h.pitch}}function f(b){if(h.on=b==="fly",h.on)d.update(),l(),a&&(a.enabled=!1);else{let y=new Q;t.getWorldDirection(y),d.target.copy(t.position).addScaledVector(y,60),t.rotation.z=0,t.fov=h.fov0,n(),a?(a.enabled=!0,a.update()):u().catch(w=>{i=null,console.error("the orbit camera did not load",w)})}let g=document.getElementById("c-cam");g&&g.value!==b&&(g.value=b)}function x(){a&&(a.enabled=!1),t.position.copy(r),d.target.copy(s),t.up.set(0,1,0),t.lookAt(s),t.rotation.z=0,t.aspect=innerWidth/innerHeight,t.fov=h.fov0=w0(t.aspect),n(),t.updateProjectionMatrix(),h.on=!0,l();let b=document.getElementById("c-cam");b&&(b.value="fly")}let v=1.33;function k(){x(),t.position.lerpVectors(s,r,v),d.target.copy(s)}return{camera:t,controls:d,heroFov:w0,HORIZON:o,applyHorizon:n,HERO_POS:r,HERO_TARGET:s,DEFAULT_PULLBACK:v,LOOKAT:p,setCamMode:f,restoreHero:x,restoreDefault:k,bindFly:m}}var fo=.008333333333333333,Yx=fo*fo,Sl=Math.exp(-.7*fo),Zx=28,Fs=class{constructor({nx:t,ny:o,positions:n,pins:r}){this.nx=t,this.ny=o,this.rest=Float64Array.from(n),this.x=Float64Array.from(n),this.previous=Float64Array.from(n),this.velocity=new Float64Array(n.length),this.inv=new Float64Array(n.length/3).fill(1);for(let u of r)this.inv[u]=0;this.pins=r;let s=[];this.accumulator=0,this.time=0;let a=(u,h,l)=>{let m=Math.hypot(...[0,1,2].map(p=>n[u*3+p]-n[h*3+p]));s.push({a:u,b:h,length:m,compliance:l})};for(let u=0;u<o;u++)for(let h=0;h<t;h++){let l=u*t+h;h+1<t&&a(l,l+1,1e-8),u+1<o&&a(l,l+t,1e-8),h+1<t&&u+1<o&&(a(l,l+t+1,5e-8),a(l+1,l+t,5e-8)),h+2<t&&a(l,l+2,2e-4),u+2<o&&a(l,l+2*t,2e-4)}let i=s.filter(u=>this.inv[u.a]+this.inv[u.b]>0),d=i.length;this.ends=new Int32Array(d*2),this.length=new Float64Array(d),this.alpha=new Float64Array(d),this.lambda=new Float64Array(d),this.share=new Float64Array(d),this.give=new Float64Array(d*2),i.forEach((u,h)=>{this.give[h*2]=this.inv[u.a],this.give[h*2+1]=this.inv[u.b],this.ends[h*2]=u.a*3,this.ends[h*2+1]=u.b*3,this.length[h]=u.length,this.alpha[h]=u.compliance/Yx,this.share[h]=1/(this.inv[u.a]+this.inv[u.b]+this.alpha[h])}),this.taut=s.filter(u=>u.compliance<1e-6),this.tetherPin=new Int32Array(this.inv.length),this.tetherLength=new Float64Array(this.inv.length);for(let u=0;u<this.inv.length;u++){let h=r[0],l=1/0;for(let m of r){let p=Math.hypot(...[0,1,2].map(f=>n[u*3+f]-n[m*3+f]));p<l&&(l=p,h=m)}this.tetherPin[u]=h*3,this.tetherLength[u]=l*1.015}}step(t,o,n=-1/0){for(this.accumulator=Math.min(this.accumulator+Math.max(0,Math.min(t,.1)),.1);this.accumulator+1e-10>=fo;)this.substep(o,n),this.accumulator-=fo}substep(t,o){let{x:n,previous:r,velocity:s,inv:a,rest:i,nx:d,ny:u}=this,h=a.length;r.set(n),this.time+=fo;let l=this.time*2.6,m=this.time*4.3;for(let S=0,c=0,E=0;S<h;S++,++E===d&&(E=0,c++)){let z=S*3;if(!a[S]){n[z]=i[z],n[z+1]=i[z+1],n[z+2]=i[z+2],s[z]=s[z+1]=s[z+2]=0;continue}let M=E>0?z-3:z,T=E+1<d?z+3:z,A=c>0?z-3*d:z,C=c+1<u?z+3*d:z,B=r[T]-r[M],L=r[T+1]-r[M+1],R=r[T+2]-r[M+2],H=r[C]-r[A],_=r[C+1]-r[A+1],D=r[C+2]-r[A+2],F=L*D-R*_,$=R*H-B*D,Z=B*_-L*H,K=Math.sqrt(F*F+$*$+Z*Z)||1;F/=K,$/=K,Z/=K;let ne=t(r[z],r[z+1],r[z+2]),ee=ne[0],I=ne[1],re=ee-s[z],X=-s[z+1],J=I-s[z+2],N=re*F+X*$+J*Z,Y=Math.sqrt(ee*ee+I*I),O=Math.max(0,Math.min(1,(3.5-Y)/1.5)),j=1+3*O*O*(3-2*O),q=i[z]*.72+i[z+2]*.61,P=O*Math.min(1.3,Y*1.35)*(.72*Math.sin(l+q+i[z+1]*.65)+.28*Math.sin(m+q*1.7-i[z+1]*1.2)),W=N+P,G=Math.max(-28,Math.min(28,1.05*j*W*Math.abs(W))),te=(.06+.18*Math.min(10,Math.sqrt(re*re+X*X+J*J)))*(1+1.8*O);s[z]=(s[z]+(G*F+te*(re-N*F))*fo)*Sl,s[z+1]=(s[z+1]+(G*$+te*(X-N*$)-9.81)*fo)*Sl,s[z+2]=(s[z+2]+(G*Z+te*(J-N*Z))*fo)*Sl,n[z]+=s[z]*fo,n[z+1]+=s[z+1]*fo,n[z+2]+=s[z+2]*fo}let{ends:p,give:f,length:x,alpha:v,lambda:k,share:b,tetherPin:g,tetherLength:y}=this,w=x.length;k.fill(0);for(let S=0;S<Zx;S++){for(let c=0;c<w;c++){let E=p[c*2],z=p[c*2+1],M=n[z]-n[E],T=n[z+1]-n[E+1],A=n[z+2]-n[E+2],C=Math.sqrt(M*M+T*T+A*A)||1e-9,B=(x[c]-C-v[c]*k[c])*b[c];k[c]+=B;let L=B/C,R=f[c*2]*L,H=f[c*2+1]*L;n[E]-=R*M,n[E+1]-=R*T,n[E+2]-=R*A,n[z]+=H*M,n[z+1]+=H*T,n[z+2]+=H*A}for(let c=0;c<h;c++)if(a[c]){let E=c*3,z=g[c],M=y[c],T=n[E]-i[z],A=n[E+1]-i[z+1],C=n[E+2]-i[z+2],B=T*T+A*A+C*C;if(B>M*M){let L=M/Math.sqrt(B);n[E]=i[z]+T*L,n[E+1]=i[z+1]+A*L,n[E+2]=i[z+2]+C*L}n[E+1]<o&&(n[E+1]=o)}}for(let S=0;S<h;S++)if(a[S]){let c=S*3;s[c]=(n[c]-r[c])/fo,s[c+1]=(n[c+1]-r[c+1])/fo,s[c+2]=(n[c+2]-r[c+2])/fo}}maxStretch(){return Math.max(...this.taut.map(t=>Math.hypot(...[0,1,2].map(o=>this.x[t.a*3+o]-this.x[t.b*3+o]))/t.length))}};function _p(e){return e.updateWorldMatrix(!0,!1),e.geometry.applyMatrix4(e.matrixWorld),Qx(e)}function Qx(e){return(e.parent?e.parent.matrixWorld.clone().invert():new We).decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),new dt().setFromObject(e)}function Rp(e,t){let o=new Map,n=[],r=new Float64Array(e.length);for(let s=0;s<t.length;s+=3){let[a,i,d]=[t[s]*3,t[s+1]*3,t[s+2]*3],u=(l,m,p)=>e[l+p]-e[m+p],h=[0,1,2].map(l=>{let m=(l+1)%3,p=(l+2)%3;return u(d,i,m)*u(a,i,p)-u(d,i,p)*u(a,i,m)});for(let l of[a,i,d])for(let m=0;m<3;m++)r[l+m]+=h[m]}for(let s=0;s<r.length;s+=3){let a=1/(Math.hypot(r[s],r[s+1],r[s+2])||1);r[s]*=a,r[s+1]*=a,r[s+2]*=a}for(let s=0;s<e.length/3;s++){let a=Math.round(e[s*3]*2e4)+","+Math.round(e[s*3+1]*2e4)+","+Math.round(e[s*3+2]*2e4),i=o.get(a);if(!i){o.set(a,[[s]]);continue}let d=i.find(([u])=>r[u*3]*r[s*3]+r[u*3+1]*r[s*3+1]+r[u*3+2]*r[s*3+2]>.15);d?d.push(s):i.push([s])}for(let s of o.values())for(let a of s)a.length>1&&n.push(a.length,...a);return Int32Array.from(n)}function Ap(e,t){for(let o=0;o<t.length;o+=t[o]+1){let n=0,r=0,s=0,a=o+1+t[o];for(let d=o+1;d<a;d++){let u=t[d]*3;n+=e[u],r+=e[u+1],s+=e[u+2]}let i=1/(Math.sqrt(n*n+r*r+s*s)||1);n*=i,r*=i,s*=i;for(let d=o+1;d<a;d++){let u=t[d]*3;e[u]=n,e[u+1]=r,e[u+2]=s}}}function Jx(e){return e.garments.map(({patch:t,binding:o})=>{let n=new Int32Array(o.length),r=new Int32Array(4*n.length),s=new Float64Array(r.length),a=new Float64Array(n.length);for(let i=0;i<n.length;i++){let d=o[i];n[i]=d.id,a[i]=d.blend,r.set(d.keys,i*4),s.set(d.weights,i*4)}return{nx:t.nx,ny:t.ny,positions:Array.from(t.rest),pins:Array.from(t.pins),ids:n,keys:r,weights:s,blend:a}})}var eg=1/30;function Lp(e,t,o=null){return{garments:[],mesh:null,worker:null,workerReady:!1,inFlight:!1,pendingDt:0,affected:null,buffer:null,cfg:null,lastMaxStretch:1,from:null,to:null,alpha:1,blendDt:0,lastResultAt:0,init(n){let r=this.bind(n);for(;!r.next().done;);},async prepare(n,r){let s=this.bind(n),a=performance.now();for(;!s.next().done;)performance.now()-a<4||(await r(),a=performance.now())},*bind(n){let r=n.geometry,s=r.attributes.position,a=Float32Array.from(s.array),i=s.count;n.updateWorldMatrix(!0,!1);for(let L=0;L<i;L++)a[L*3+1]=-s.getZ(L),a[L*3+2]=s.getY(L);let d=n.matrixWorld.clone().multiply(new e.Matrix4().makeRotationX(-Math.PI/2)),u=new e.Vector3(1,0,0).transformDirection(d),h=new e.Vector3(u.z,0,-u.x),l=L=>.208+.12*L*L,m=new Uint8Array(i),p=Int32Array.from({length:i},(L,R)=>R),f=L=>{for(;p[L]!==L;)p[L]=p[p[L]],L=p[L];return L},x=(L,R)=>{m[L]&&m[R]&&(p[f(L)]=f(R))},v=new Map;for(let L=0;L<i;L++){L%2048||(yield);let R=a[L*3],H=a[L*3+2];if(m[L]=Math.abs(R)<.858&&H<l(R)-.012,!m[L])continue;let _=R>.704?1:0,D=Math.round(R*1e4),F=Math.round(a[L*3+1]*1e4),$=Math.round(H*1e4),Z=Math.abs(D)<5e4&&Math.abs(F)<5e4&&Math.abs($)<5e4?(((D+5e4)*100001+(F+5e4))*100001+($+5e4))*2+_:`${D},${F},${$},${_}`;v.has(Z)?x(L,v.get(Z)):v.set(Z,L)}let k=r.index?.array||Uint32Array.from({length:i},(L,R)=>R);for(let L=0;L<k.length;L+=3)for(let R=0;R<3;R++){!R&&!(L%6144)&&(yield);let H=k[L+R],_=k[L+(R+1)%3];a[H*3]>.704==a[_*3]>.704&&x(H,_)}let b=new Map;for(let L=0;L<i;L++){if(L%4096||(yield),!m[L])continue;let R=f(L);b.has(R)||b.set(R,[]),b.get(R).push(L)}let g=[...b.values()].filter(L=>L.length>150),y=.004,w=.003,S=new Map,c=new Uint8Array(i),E=(L,R,H)=>Math.abs(L)<5e4&&Math.abs(R)<5e4&&Math.abs(H)<5e4?((L+5e4)*100001+(R+5e4))*100001+(H+5e4):`${L},${R},${H}`,z=0;for(let L=0;L<g.length;L++)for(let R of g[L]){z++%1024||(yield),c[R]=1;let H=E(Math.floor(a[R*3]/y),Math.floor(a[R*3+1]/y),Math.floor(a[R*3+2]/y));S.has(H)||S.set(H,[]),S.get(H).push({id:R,garment:L})}for(let L=0;L<i;L++)if(m[L]&&!c[L]){z++%384||(yield);let R=a[L*3],H=a[L*3+1],_=a[L*3+2],D=Math.floor(R/y),F=Math.floor(H/y),$=Math.floor(_/y),Z=-1,K=w*w;for(let ne=-1;ne<=1;ne++)for(let ee=-1;ee<=1;ee++)for(let I=-1;I<=1;I++)for(let re of S.get(E(D+ne,F+ee,$+I))||[]){let X=re.id*3,J=R-a[X],N=H-a[X+1],Y=_-a[X+2],O=J*J+N*N+Y*Y;O<K&&(K=O,Z=re.garment)}Z>=0&&g[Z].push(L)}yield,_p(n),r.computeBoundingSphere(),n.boundingSphere=r.boundingSphere.clone(),n.boundingSphere.radius+=3,n.frustumCulled=!0;let M=new Int8Array(i).fill(-1);g.forEach((L,R)=>{for(let H of L)M[H]=R});let T=this.line=hu(r,L=>M[L]>=0);r.index&&r.setIndex(T.thin(r.index)),this.position=r.attributes.position,this.normal=r.attributes.normal,this.rest=Float32Array.from(this.position.array),this.restNormal=Float32Array.from(this.normal.array),this.garments=[];let A=[];for(let L of g){let R=1/0,H=-1/0,_=1/0;for(let re of L)R=Math.min(R,a[re*3]),H=Math.max(H,a[re*3]),_=Math.min(_,a[re*3+2]);let D=d.getMaxScaleOnAxis(),F=(H-R)*D,$=Math.max(5,Math.ceil(F/.09)+1),Z=Math.max(5,Math.ceil((l((R+H)/2)-_)*D/.09)+1),K=[],ne=new e.Vector3;for(let re=0;re<Z;re++)for(let X=0;X<$;X++){let J=R+(H-R)*X/($-1),N=re/(Z-1);ne.set(J,0,l(J)+(_-l(J))*N).applyMatrix4(d),K.push(...ne.toArray())}let ee=new Fs({nx:$,ny:Z,positions:K,pins:[0,$-1]}),I=[];for(let re of L){z++%1024||(yield);let X=a[re*3],J=a[re*3+2],N=Math.max(0,Math.min($-1.00001,(X-R)/(H-R)*($-1))),Y=Math.max(0,Math.min(Z-1.00001,(l(X)-J)/(l(X)-_)*(Z-1))),O=Math.floor(N),j=Math.floor(Y),q=N-O,P=Y-j,W=[j*$+O,j*$+O+1,(j+1)*$+O,(j+1)*$+O+1],G=[(1-q)*(1-P),q*(1-P),(1-q)*P,q*P],te=(l(X)-J)*D,ae=Math.min(1,Math.max(0,(te-.03)/.09));I.push({id:re,keys:W,weights:G,blend:ae})}this.garments.push({patch:ee,binding:I,normal:h}),A.push({ids:L,w:(H-R)*D,x:(R+H)/2,at:re=>[(a[re*3]-R)*D,(l(a[re*3])-a[re*3+2])*D]})}yield;let C=lu(i,A.sort((L,R)=>L.x-R.x),r.index?.array),B=A.map(L=>{let R=Math.ceil(L.w*100)+1,H=new Float64Array(R),_=new Uint16Array(R);for(let D of L.ids)if(C[D*4+1]<900){let $=Math.min(R-1,Math.floor(C[D*4]/100));H[$]+=C[D*4+2],_[$]++}return D=>{let F=D*100-.5,$=Math.floor(F),Z=K=>{for(let ne=0;ne<9;ne++)for(let ee of[K-ne,K+ne])if(ee>=0&&ee<R&&_[ee])return H[ee]/_[ee];return 0};return Z($)+(Z($+1)-Z($))*(F-$)}});for(let L of T.strays){let R=-1,H=null,_=.1;A.forEach((D,F)=>{let $=D.at(L),Z=Math.max(-$[0],$[0]-D.w,0);(Z<_||Z===_&&R>=0&&D.w<A[R].w)&&(_=Z,R=F,H=[Math.min(D.w,Math.max(0,$[0])),Math.max(0,$[1])])}),R>=0&&(C[L*4]=H[0]*1e4,C[L*4+1]=H[1]*1e4,C[L*4+2]=B[R](H[0]),C[L*4+3]=R+2)}r.setAttribute("aCloth",new e.BufferAttribute(C,4)),this.mesh=n,console.info("cloth rig:",this.garments.length,"connected textiles;",this.garments.reduce((L,R)=>L+R.binding.length,0),"bound vertices"),o&&typeof Worker<"u"&&this.startWorker(o)},startWorker(n){let r;try{r=new Worker(n.url,{type:"module"})}catch(h){console.warn("cloth worker unavailable, solving on the main thread",h);return}let s=this.mesh.geometry,a=s.index?Int32Array.from(s.index.array):Int32Array.from({length:this.position.count},(h,l)=>l);r.onmessage=h=>{let l=h.data;if(l.type==="ready"){this.affected=l.affected,this.normal.array.set(l.normals),this.normal.needsUpdate=!0,this.workerReady=!0;return}if(l.type==="result"){let m=new Float32Array(l.data),p=m.length,f=this.from;if(!this.to)this.from=m.slice();else if(this.alpha===1)this.from=this.to;else{let k=this.from,b=this.to,g=this.alpha;for(let y=0;y<p;y++)k[y]+=(b[y]-k[y])*g;f=b}let x=performance.now(),v=this.lastResultAt?(x-this.lastResultAt)/1e3:0;this.lastResultAt=x,this.to=m,this.alpha=0,this.blendDt=Math.max(l.dt||0,Math.min(v,.25),.001),this.buffer=f?f.buffer:null,this.inFlight=!1,this.lastMaxStretch=l.maxStretch}},r.onerror=h=>{console.warn("cloth worker failed, solving on the main thread",h.message||h),this.worker=null,this.workerReady=!1,this.inFlight=!1};let i=Float32Array.from(this.rest),d=Jx(this),u=[a.buffer,i.buffer];for(let h of d)u.push(h.keys.buffer,h.weights.buffer,h.blend.buffer,h.ids.buffer);r.postMessage({type:"init",rest:i,index:a,garments:d,dir:n.dir,top:n.top},u),this.worker=r,this.cfg=n},step(n){if(!this.mesh)return;if(this.worker){this.pendingDt=Math.min(this.pendingDt+n,eg);let a=!!this.seen&&!this.seen();if(this.workerReady&&!this.inFlight&&!(a&&this.ran>8)){let[i,d]=this.cfg.state(),u=this.buffer;this.buffer=null,this.worker.postMessage({type:"step",dt:this.pendingDt,U:i,adv:d,buffer:u},u?[u]:[]),this.ran=(this.ran||0)+this.pendingDt,this.pendingDt=0,this.inFlight=!0}if(this.to&&this.alpha<1){if(this.alpha=Math.min(1,this.alpha+n/this.blendDt),a)return;let i=this.from,d=this.to,u=this.alpha,h=this.position.array,l=this.normal.array,m=this.affected;for(let p=0;p<m.length;p++){let f=m[p]*3,x=p*6;h[f]=i[x]+(d[x]-i[x])*u,h[f+1]=i[x+1]+(d[x+1]-i[x+1])*u,h[f+2]=i[x+2]+(d[x+2]-i[x+2])*u;let v=i[x+3]+(d[x+3]-i[x+3])*u,k=i[x+4]+(d[x+4]-i[x+4])*u,b=i[x+5]+(d[x+5]-i[x+5])*u,g=Math.sqrt(v*v+k*k+b*b)||1;l[f]=v/g,l[f+1]=k/g,l[f+2]=b/g}this.position.needsUpdate=!0,this.normal.needsUpdate=!0}return}let r=this.position.array,s=this.normal.array;for(let{patch:a,binding:i}of this.garments){a.step(n,t);for(let{id:d,keys:u,weights:h,blend:l}of i)for(let m=0;m<3;m++){let p=0;for(let f=0;f<4;f++)p+=(a.x[u[f]*3+m]-a.rest[u[f]*3+m])*h[f];r[d*3+m]=this.rest[d*3+m]+p*l,s[d*3+m]=this.restNormal[d*3+m]}}this.position.needsUpdate=!0,this.mesh.geometry.computeVertexNormals(),Ap(this.normal.array,this.joined||=Rp(this.rest,this.mesh.geometry.index.array))}}}function Hp({islandTop:e,clothWorkerUrl:t,syncCloth:o,field:n=[160,80]}){let r={t:{value:0},on:!0,spd:{value:1.8},gust:{value:new Q(.9207,.3903,0)}},s=e;function a(b,g){let y=Math.sin(b*127.1+g*311.7)*43758.5453;return y-Math.floor(y)}let i=new Float64Array(256*6).fill(NaN);function d(b,g,y){i[b]=g,i[b+1]=y,i[b+2]=a(g,y),i[b+3]=a(g+1,y),i[b+4]=a(g,y+1),i[b+5]=a(g+1,y+1)}function u(b,g){let y=((g&15)*16+(b&15))*6;return(i[y]!==b||i[y+1]!==g)&&d(y,b,g),y+2}function h(b,g){let y=Math.floor(b),w=Math.floor(g),S=b-y,c=g-w;S=S*S*(3-2*S),c=c*c*(3-2*c);let E=u(y,w),z=i[E],M=i[E+1],T=i[E+2],A=i[E+3];return(z*(1-S)+M*S)*(1-c)+(T*(1-S)+A*S)*c}let l=Ya.toHalfFloat;function m(){let b=0,g=0;for(;b===0;)b=Math.random();for(;g===0;)g=Math.random();return Math.sqrt(-2*Math.log(b))*Math.cos(2*Math.PI*g)}let p={x:NaN,y:NaN,z:NaN},f={dir:new Ae(.92,.39).normalize(),mean:1.8,U:1.8,adv:0,step(b){let y=.42*Math.sqrt(Math.max(this.mean,.3)/3);this.U+=.18*(this.mean-this.U)*b+y*Math.sqrt(b)*m(),this.U=Math.max(0,Math.min(this.U,this.mean*1.6+.5)),this.adv+=this.U*.85*b,r.spd.value=this.U,r.gust.value.set(this.dir.x,this.dir.y,this.adv*1.7)},at(b,g,y,w){return p.x=b,p.y=g,p.z=y,this.atPoint(p,w)},atPoint({x:b,y:g,z:y},w){let S=this.dir,c=b*S.x+y*S.y-this.adv,E=-b*S.y+y*S.x,z=h(c*.04,E*.1),M=h(c*.17+7.3,E*.24-3.1),T=.45+1*z+.35*(M-.5),A=.55+.45*Math.min(Math.max((g-s+.4)/5,0),1),C=this.U*T*A,B=(M-.5)*.45,L=Math.cos(B),R=Math.sin(B);return w.x=C*(S.x*L-S.y*R),w.y=C*(S.x*R+S.y*L),w}},x={W:n[0],H:n[1],box:null,tex:null,d:null,v:null,w0:null,uMin:{value:new Ae},uSize:{value:new Ae(1,1)},uTex:{value:null},uLean:{value:10},uFlut:{value:.03},init(b){this.box=b;let g=this.W*this.H;this.d=new Float32Array(g*2),this.v=new Float32Array(g*2),this.w0=new Float32Array(g);for(let y=0;y<this.H;y++)for(let w=0;w<this.W;w++)this.w0[y*this.W+w]=2*Math.PI*(1.15+.09*(h(w*.11,y*.13)-.5));this.data=new Uint16Array(g*4),this.tex=new ri(this.data,this.W,this.H,ei,Kn),this.tex.minFilter=this.tex.magFilter=jn,this.tex.wrapS=this.tex.wrapT=h1,this.tex.needsUpdate=!0,this.uTex.value=this.tex,this.uMin.value.set(b.min.x,b.min.z),this.uSize.value.set(b.max.x-b.min.x,b.max.z-b.min.z)},step(b){if(!this.box)return;let{W:g,H:y,d:w,v:S,w0:c,data:E}=this,z=this.uSize.value.x/g,M=this.uSize.value.y/y,T=this.uMin.value.x,A=this.uMin.value.y,C=.38,B=.7,L=.16,R=3,H=f.dir.x,_=f.dir.y,D=f.adv,F=f.U,$=.55+.45*Math.min(Math.max((s+.4-s+.4)/5,0),1),Z=NaN,K=NaN,ne=0,ee=0,I=0,re=0,X=NaN,J=NaN,N=0,Y=0,O=0,j=0;for(let q=0;q<y;q++){let P=A+(q+.5)*M,W=P*_,G=P*H;for(let te=0;te<g;te++){let ae=q*g+te,oe=ae*2,ie=T+(te+.5)*z,de=ie*H+W-D,me=-ie*_+G,he=de*.04,xe=me*.1,ge=Math.floor(he),Me=Math.floor(xe);if(he-=ge,xe-=Me,he=he*he*(3-2*he),xe=xe*xe*(3-2*xe),ge!==Z||Me!==K){Z=ge,K=Me;let nt=u(ge,Me);ne=i[nt],ee=i[nt+1],I=i[nt+2],re=i[nt+3]}let Re=(ne*(1-he)+ee*he)*(1-xe)+(I*(1-he)+re*he)*xe;if(he=de*.17+7.3,xe=me*.24-3.1,ge=Math.floor(he),Me=Math.floor(xe),he-=ge,xe-=Me,he=he*he*(3-2*he),xe=xe*xe*(3-2*xe),ge!==X||Me!==J){X=ge,J=Me;let nt=u(ge,Me);N=i[nt],Y=i[nt+1],O=i[nt+2],j=i[nt+3]}let qe=(N*(1-he)+Y*he)*(1-xe)+(O*(1-he)+j*he)*xe,Oe=F*(.45+1*Re+.35*(qe-.5))*$,ro=(qe-.5)*.45,gt=Math.cos(ro),Uo=Math.sin(ro),we=Oe*(H*gt-_*Uo),Ge=Oe*(H*Uo+_*gt),De=Math.sqrt(we*we+Ge*Ge),ct=c[ae],at=te>0?oe-2:oe,ht=te<g-1?oe+2:oe,Ct=q>0?oe-2*g:oe,St=q<y-1?oe+2*g:oe,Ye=w[at]+w[ht]+w[Ct]+w[St]-4*w[oe],Wt=w[at+1]+w[ht+1]+w[Ct+1]+w[St+1]-4*w[oe+1],Xt=B*De*we-ct*ct*w[oe]-2*C*ct*S[oe]+R*Ye,Rt=B*De*Ge-ct*ct*w[oe+1]-2*C*ct*S[oe+1]+R*Wt;S[oe]+=Xt*b,S[oe+1]+=Rt*b,w[oe]+=S[oe]*b,w[oe+1]+=S[oe+1]*b;let ut=Math.sqrt(w[oe]*w[oe]+w[oe+1]*w[oe+1]);ut>L&&(w[oe]*=L/ut,w[oe+1]*=L/ut),E[ae*4]=l(w[oe]),E[ae*4+1]=l(w[oe+1]),E[ae*4+2]=l(De)}}this.tex.needsUpdate=!0}},v=new Ae,k=Lp(Ne,(b,g,y)=>(f.at(b,g,y,v),[v.x,v.y]),o?null:{url:t,dir:f.dir.toArray(),top:s,state:()=>[f.U,f.adv]});return{WIND:r,Wind:f,Grass:x,Cloth:k}}function Cp({onReport:e,onEnd:t}){let o=document.getElementById("loading"),n=o&&o.querySelector(".fill"),r=o&&o.querySelector(".pct"),s=-1,a=0,i=0,d=0,u="loading",h=p=>{if(!Number.isFinite(p))return;a=Math.max(a,Math.min(1,p));let f=a===1?100:Math.min(99,Math.round(a*100));f!==s&&(s=f,o?.report?.(f),n&&(n.style.transform="scaleX("+f/100+")"),r&&(r.textContent=f+"%"),o&&o.setAttribute("aria-valuenow",String(f)))},l=p=>{Number.isFinite(p)&&(i=Math.max(i,p),h(i))},m=p=>{clearInterval(d),d=setInterval(()=>{if(a>=p-5e-4){clearInterval(d);return}h(Math.max(i,a+(p-a)*.08))},120)};return h(.02),e(p=>{if(p.type==="progress"&&p.total)l(.02+.43*Math.min(1,p.loaded/p.total));else if(p.type==="stage"){let f={decoding:[.45,.6],building:[.6,.76],expanding:[.78,.803],warming:[.76,.99]}[p.stage];f&&typeof p.frac=="number"?(clearInterval(d),l(f[0]+(f[1]-f[0])*Math.min(1,p.frac))):f&&(l(f[0]),m(p.stage==="warming"?.855:f[1]))}else p.type==="ready"&&(clearInterval(d),l(1))}),addEventListener("message",p=>{p.origin!==location.origin||p.source!==window.parent||!p.data||u==="done"||p.data.isola==="progress"&&typeof p.data.f=="number"&&l(Math.min(.99,p.data.f))}),{ready(){u!=="done"&&(u="done",clearInterval(d),t())},get state(){return u}}}var Bp=e=>(e=Math.min(1,Math.max(0,e)),e*e*(3-2*e)),Dp=e=>Math.atan2(Math.sin(e),Math.cos(e)),tg=1.9;function Pp({camera:e,canvas:t,FLY:o,moving:n,groundY:r,trunk:s,onChange:a,enabled:i,lens:d=()=>{}}){let u={up:1.2,ahead:.1,lean:.46,dip:.2,nod:.09,wide:{fov:48,pitch:-.035},tall:{fov:64,pitch:-.02},open:40.2,near:.12,down:-1.15,high:.75},h=(O=innerWidth/innerHeight)=>{let j=Bp((O-.5)/1.1),q=u.tall,P=u.wide,W=q.fov+(P.fov-q.fov)*j,G=2*Math.atan(Math.tan(u.open*Math.PI/180)/O)*180/Math.PI;return{fov:Math.min(W,Math.max(32,G)),pitch:q.pitch+(P.pitch-q.pitch)*j}},l=0,m=O=>{O===l&&!O||(l=O,d(O,h().fov,u.near))},p=null,f=[],x="free",v=null,k=new P1,b=new Ae;function g(O){O.updateWorldMatrix(!0,!1);let j=O.geometry;j.boundingBox||j.computeBoundingBox();let q=j.boundingBox.clone(),P=j.attributes.position,W=-1/0,G=new Q,te=(q.max.x-q.min.x)*.2,ae=(q.min.z+q.max.z)/2;if(P&&P.array)for(let me=0;me<P.count;me++)G.fromBufferAttribute(P,me),Math.abs(G.x)<te&&G.z>ae&&G.y>W&&(W=G.y);Number.isFinite(W)||(W=q.min.y+(q.max.y-q.min.y)*.4);let oe=O.matrixWorld.clone(),ie=new Q(0,W,ae+(q.max.z-ae)*.15).applyMatrix4(oe),de=new Q().setFromMatrixColumn(oe,2);de.y=0,de.normalize(),p={mat:oe,inv:oe.clone().invert(),bb:q,seat:ie,fwd:de}}function y(O,j=0){O.updateWorldMatrix(!0,!1);let q=O.geometry;q.boundingBox||q.computeBoundingBox();let P=q.boundingBox.clone();j&&P.expandByScalar(-j),f.push({inv:O.matrixWorld.clone().invert(),bb:P})}let w=new Q,S=new Q,c=new dt,E=new y1,z=new Q;function M(O,j,q,P,W){if(w.copy(q.origin).applyMatrix4(O),S.copy(q.direction).transformDirection(O),c.copy(j),P){let G=new Q().setFromMatrixColumn(W,0).length(),te=new Q().setFromMatrixColumn(W,1).length(),ae=new Q().setFromMatrixColumn(W,2).length();c.min.x-=P/G,c.max.x+=P/G,c.min.y-=P/te,c.max.y+=P/te,c.min.z-=P/ae,c.max.z+=P/ae}return E.set(w,S),E.intersectBox(c,z)?z.applyMatrix4(O.clone().invert()).distanceTo(q.origin):1/0}function T(O,j,q){if(!p||!i())return!1;let P=t.getBoundingClientRect();b.set((O-P.left)/P.width*2-1,-((j-P.top)/P.height)*2+1),e.updateMatrixWorld(),k.setFromCamera(b,e);let W=k.ray,G=p.seat.distanceTo(W.origin),te=P.height/2/Math.tan(e.fov*Math.PI/360),ae=Math.max(.05,(q?14:4)*G/te),oe=M(p.inv,p.bb,W,ae,p.mat);if(!Number.isFinite(oe))return!1;for(let ie of f)if(M(ie.inv,ie.bb,W,0,null)<oe-.3)return!1;if(s()){let ie=s(),de=W.origin.x-ie.x,me=W.origin.z-ie.z,he=W.direction.x,xe=W.direction.z,ge=he*he+xe*xe,Me=2*(de*he+me*xe),Re=de*de+me*me-.6*.6,qe=Me*Me-4*ge*Re;if(ge>1e-9&&qe>0){let Oe=(-Me-Math.sqrt(qe))/(2*ge);if(Oe>0&&Oe<oe-.3&&W.origin.y+W.direction.y*Oe<ie.top)return!1}}return!0}let A=(O,j,q,P=new Q)=>P.set(p.seat.x+p.fwd.x*q-p.fwd.z*O,p.seat.y+j,p.seat.z+p.fwd.z*q+p.fwd.x*O),C=()=>Math.atan2(-p.fwd.x,-p.fwd.z);function B(O,j,q=new Q){A(0,u.up+Math.sin(j)*u.nod,u.ahead,q);let P=u.lean+u.dip*Bp((-j-.15)/.75);return q.x+=Math.sin(O)*P,q.z+=Math.cos(O)*P,q}let L=()=>{let O=C(),{pitch:j}=h();return{pos:B(O,j),yaw:O,pitch:j}};function R(){let O=new Q;p.mat.decompose(new Q,new xo,O);let j=p.seat.clone().applyMatrix4(p.inv),q=A(0,0,(p.bb.max.z-j.z)*O.z+tg+.35),P=s();if(P){let W=q.x-P.x,G=q.z-P.z,te=Math.hypot(W,G);if(te<P.r+.2){let ae=(P.r+.2)/Math.max(te,.001);q.x=P.x+W*ae,q.z=P.z+G*ae}}return q.y=Math.max(1.2,r(q.x,q.z)+1.8),{pos:q,yaw:o.yaw,pitch:Math.max(-.1,Math.min(.2,o.pitch))}}let H=O=>(O=Math.pow(O,.85),O*O*O*(O*(6*O-15)+10));function _(O){let j=0;for(let ae=1;ae<O.length;ae++)j+=Math.hypot(O[ae].x-O[ae-1].x,O[ae].z-O[ae-1].z);let q=Math.min(600,Math.max(8,Math.ceil(j/.08))),P=j/q,W=[O[0]],G=1,te=0;for(let ae=1;ae<q;ae++){let oe=O[G-1],ie=O[G],de=Math.hypot(ie.x-oe.x,ie.z-oe.z);for(;ae*P-te>de&&G<O.length-1;)te+=de,G++,oe=ie,ie=O[G],de=Math.hypot(ie.x-oe.x,ie.z-oe.z);let me=(ae*P-te)/(de||1);W.push({x:oe.x+(ie.x-oe.x)*me,z:oe.z+(ie.z-oe.z)*me})}if(W.push(O.at(-1)),O.length>2)for(let ae=Math.ceil(2*(.4/P)**2)+6;ae--;){let oe=W[0];for(let ie=1;ie<q;ie++){let de=W[ie];W[ie]={x:de.x*.5+(oe.x+W[ie+1].x)*.25,z:de.z*.5+(oe.z+W[ie+1].z)*.25},oe=de}}return{p:W,L:j}}let D=.8,F=new Q;function $(O,j,q,P,W=Dp(j.yaw-o.yaw)){let G=(P==="seated"?o.vel:F).clone().setY(0).clampLength(0,3);F.set(0,0,0),v={lens:l,T:q,from:{y:e.position.y,yaw:o.yaw,pitch:o.pitch},turn:W,end:j,way:q?_([{x:e.position.x,z:e.position.z},...O,{x:j.pos.x,z:j.pos.z}]):null,coast:G,t:0,next:P}}function Z(O){let j=O.x-p.seat.x,q=O.z-p.seat.z,P=p.fwd,W=-j*P.z+q*P.x,G=j*P.x+q*P.z,te=s(),ae=W<0?-1:1,oe=[];if(G<.9&&!(Math.abs(W)<1.2&&G>.2)){if(te){let ie=A(ae*2.1,0,-.3),de=ie.x-O.x,me=ie.z-O.z,he=Math.min(1,Math.max(0,((te.x-O.x)*de+(te.z-O.z)*me)/(de*de+me*me||1)));Math.hypot(O.x+de*he-te.x,O.z+me*he-te.z)<1.1&&(ae=-ae)}(Math.abs(W)<1.6||G<-.6)&&oe.push(A(ae*2.15,0,-.3)),oe.push(A(ae*1.35,0,.95))}else G>1.1&&oe.push(A(Math.max(-.5,Math.min(.5,W)),0,.9));return{list:oe,way:ae}}function K(){let{list:O,way:j}=Z(e.position),q=L(),P=Dp(q.yaw-o.yaw);Math.abs(P)>2.6&&P*j>0&&(P-=j*2*Math.PI);let W=0,G=e.position;for(let te of[...O,q.pos])W+=Math.hypot(te.x-G.x,te.z-G.z),G=te;$(O,q,Math.min(7.2,Math.max(2.9,1.6+.85*Math.pow(W,.62),2.2+.75*Math.abs(P))),"seated",P)}function ne(O){!p||x==="in"||x==="seated"||(x="in",a(!0),O?($([],L(),0,"seated"),I(0)):K())}function ee(){if(x!=="seated"&&x!=="in")return;let O=x==="seated"||e.position.distanceTo(p.seat)<1.6,j=R(),q=O?[]:Z(e.position).list;$(q,j,O?1.7:2.2,"free"),x="out",a(!1)}function I(O){if(x!=="free"){if((x==="seated"||x==="in")&&n()&&ee(),o.vel.set(0,0,0),v){let j=v;j.t=Math.min(j.T,j.t+O);let q=j.T>0?j.t/j.T:1,P=H(q),{from:W,end:G}=j;if(q<1){let{p:te}=j.way,ae=j.t<D?j.t*(1-j.t/D)**3:0,oe=P*(te.length-1),ie=Math.min(te.length-2,Math.floor(oe)),de=oe-ie;F.copy(e.position),e.position.set(te[ie].x+(te[ie+1].x-te[ie].x)*de+j.coast.x*ae,W.y+(G.pos.y-W.y)*P,te[ie].z+(te[ie+1].z-te[ie].z)*de+j.coast.z*ae),O>0&&F.subVectors(e.position,F).divideScalar(O),o.yaw=W.yaw+j.turn*P,o.pitch=W.pitch+(G.pitch-W.pitch)*P}else e.position.copy(G.pos),o.yaw=W.yaw+j.turn,o.pitch=G.pitch,F.set(0,0,0);o.lookX=o.lookY=0,m(j.lens+((j.next==="seated"?1:0)-j.lens)*P),e.rotation.set(o.pitch,o.yaw,0,"YXZ"),j.t>=j.T&&(x=j.next,v=null);return}x==="seated"&&(m(1),o.pitch=Math.max(u.down,Math.min(u.high,o.pitch)),B(o.yaw,o.pitch,e.position),e.rotation.set(o.pitch,o.yaw,0,"YXZ"))}}let re=null,X=0,J=0,N=!1;t.addEventListener("pointerdown",O=>{O.isPrimary&&O.button===0&&(re={id:O.pointerId,x:O.clientX,y:O.clientY,t:performance.now()})}),addEventListener("pointerup",O=>{let j=re;if(re=null,!j||O.pointerId!==j.id)return;let q=O.pointerType!=="mouse",P=q?12:6;Math.hypot(O.clientX-j.x,O.clientY-j.y)>P||performance.now()-j.t>600||x==="free"&&T(O.clientX,O.clientY,q)&&ne(!1)}),t.addEventListener("pointermove",O=>{if(O.pointerType!=="mouse"||O.buttons){N&&Y(!1);return}let j=O.clientX,q=O.clientY,P=()=>{X=performance.now(),Y(x==="free"&&T(j,q,!1))};clearTimeout(J),performance.now()-X>60?P():J=setTimeout(P,60)}),t.addEventListener("pointerleave",()=>Y(!1));function Y(O){O!==N&&(N=O,document.body.classList.toggle("over-bench",O))}return{addBench:g,addOccluder:y,tick:I,sit:ne,stand:ee,pose:L,headAt:B,holds:()=>x!=="free",release(){x!=="free"&&(x="free",v=null,m(0),a(!1))},refit(){l&&d(l,h().fov,u.near)},lens:h,get state(){return x},ready:()=>!!p&&i(),far:O=>p?Math.hypot(O.x-p.seat.x,O.z-p.seat.z):1/0,get info(){return p&&{seat:p.seat.toArray(),fwd:p.fwd.toArray(),ground:r(p.seat.x,p.seat.z)}},LOOK:u}}function Wp(e,t){let o=e.matrixWorld.clone().invert(),n=new We,r=mi(o),s=new ao,a=new dt,i=new Q,d=new Q,u=[],h=new WeakMap;function l(v){if(!v.isPerspectiveCamera||v.isArrayCamera||!e.visible)return 0;v.updateWorldMatrix(!0,!1),n.multiplyMatrices(o,v.matrixWorld),i.setFromMatrixPosition(n);let k=i.z>t.z[1]?1:i.z<t.z[0]?-1:0;if(!k||i.y<.2||i.y>3.2)return 0;let b=t.z[k>0?1:0];if(Math.abs(i.z-b)>5)return 0;n.multiply(v.projectionMatrixInverse);for(let g=0;g<4;g++)if(d.set(g&1?1:-1,g&2?1:-1,-1).applyMatrix4(n),(d.z-b)*k<.1||(d.sub(i),d.z*k>=0)||(d.multiplyScalar((b-.4*k-i.z)/d.z).add(i),!(d.x>t.x[0]+.6&&d.x<t.x[1]-.6&&d.y>-.35&&d.y<3.3)))return 0;return k}function m(v){v?.visible&&(v.visible=!1,u.push(v))}function p(v,k){if(!v.visible||v.castShadow||!v.geometry.boundingBox)return;let b=h.get(v);b||(v.updateWorldMatrix(!0,!1),b=v.geometry.boundingBox.clone().applyMatrix4(n.multiplyMatrices(o,v.matrixWorld)),h.set(v,b)),(k>0?b.max.z<t.z[1]-1.5:b.min.z>t.z[0]+1.5)&&m(v)}function f(v,k,b,g,y){let w=l(v);if(w){if(m(k),y){n.multiplyMatrices(v.projectionMatrix,v.matrixWorldInverse).multiply(e.matrixWorld),s.setFromProjectionMatrix(n);let S=t.z[w>0?1:0],c=(E,z)=>{!E.visible||!E.geometry.boundingBox||(a.copy(r.local(E,z)),w>0?a.min.z=Math.max(a.min.z,S-.45):a.max.z=Math.min(a.max.z,S+.45),(a.isEmpty()||!s.intersectsBox(a))&&r.omit(E))};for(let{mesh:E,drift:z}of y)c(E,z);for(let E of b)c(E.mesh,1.05);for(let E of g)for(let z of E.meshes)c(z,1.05);return}for(let S of b)p(S.mesh,w);for(let S of g)for(let c of S.meshes)p(c,w)}}function x(){for(r.end();u.length;)u.pop().visible=!0}return{covered:l,begin:f,end:x}}function Fp({world:e,camera:t,FLY:o,CTL:n,HORIZON:r,applyHorizon:s,doorButton:a,dev:i=!1}){let d={position:t.position.clone(),turn:t.quaternion.clone()},u=()=>new Promise(z=>{let M=setTimeout(z,120);requestAnimationFrame(()=>setTimeout(()=>{clearTimeout(M),z()},0))}),h=null,l=null,m=null,p=null,f=!1,x=!1,v=null,k=0,b=0,g=!1,y=document.createElement("style");y.textContent=".brush-in :is(.seat-chip, #fps, #hud, #turn) { display: none !important; }";let w=z=>{z.key==="Escape"&&f&&(z.stopImmediatePropagation(),z.preventDefault(),S.leave())},S={load:()=>import("./brush-JGBYASHW.js"),onLeave:null,get ready(){return!!l},get active(){return f},get busy(){return f&&(x||l.shown<1||!!m?.twin.busy)},get held(){return f&&x},get world(){return l},get other(){return m},want(){let z=k;return h||=(async()=>{let[M,T]=await Promise.all([S.load(),e()]);p=M,g=!!T.touch;let A=await M.createBrush(T,u);return await A.prepare(),z!==k?(A.dispose(),!1):(A.room&&(m=M.createOtherSide({house:T.house,painted:A,camera:t,renderer:T.renderer,FLY:o,touch:g,onHome:()=>E()})),l=A,!0)})().catch(M=>(console.warn("the painted island stays shut",M),i&&(window.BRUSH_ERR=String(M?.stack||M)),z===k&&(h=null),!1))},enter(z={}){return l?c(z):S.want().then(M=>M&&c(z))},leave(){!f||x||m?.twin.busy||(x=!0,l.close(),a().hide(),n.releaseMovement())},forget(){return f?!1:(k++,l?.dispose(),l=m=null,h=null,!0)},draw(z){let M=b?Math.min(.1,(z-b)/1e3):0;b=z,l.draw(z),x?l.shown<=0&&E():m?.twin.busy&&m.twin.after(M)}};function c({onGone:z=null,at:M=null,eye:T,look:A}){if(f)return!1;if(l.under(!!z),v=z,y.isConnected||document.head.append(y),d.scroll=document.body.classList.contains("scroll-in"),document.body.classList.remove("scroll-in"),document.body.classList.add("brush-in"),Object.assign(d,{yaw:o.yaw,pitch:o.pitch,ground:o.ground,on:o.on,hold:r.hold,near:t.near,fov:t.fov}),d.position.copy(t.position),d.turn.copy(t.quaternion),n.releaseMovement(),o.on=!0,r.hold=1,t.fov=o.fov0,m?.pen(!0),b=0,m&&M&&!T)t.near=.08,s(),o.ground=m.walk,m.twin.step(M,window.SCROLL?.doors[1]?.through);else{let C=p.arrival(t.aspect);o.ground=m?.walk||null,t.near=1.5,s(),t.position.set(...T||C.eye),t.lookAt(...A||C.look),n.syncFromCamera()}return l.shown=0,l.open(),x=!1,f=!0,a().hide(),addEventListener("keydown",w,!0),!0}function E(){let z=v?l.veil():null,M=v;v=null,l.under(!1),f=x=!1,removeEventListener("keydown",w,!0),document.body.classList.remove("brush-in","scroll-in"),d.scroll&&document.body.classList.add("scroll-in"),n.releaseMovement(),m?.pen(!1),m?.twin.rest(),m?.walk.shut(),a().hide(),o.on=d.on,o.ground=d.ground,r.hold=d.hold,t.near=d.near,t.fov=d.fov,s(),t.position.copy(d.position),o.yaw=d.yaw,o.pitch=d.pitch,t.quaternion.copy(d.turn),t.updateMatrixWorld(),M?.({veil:z}),S.onLeave?.()}return S}var og="6.0.21",ng="geforce 320m.geforce 8600.geforce 8600m gt.geforce 8800 gs.geforce 8800 gt.geforce 9400.geforce 9400m g.geforce 9400m.geforce 9600m gt.geforce 9600m.geforce fx go5200.geforce gt 120.geforce gt 130.geforce gt 330m.geforce gtx 285.swiftshader.intel g41.intel g45.intel gma 4500mhd.intel gma x3100.intel hd 3000.intel q45.legacy.mali-2.mali-3.mali-4.quadro fx 1500.quadro fx 4.quadro fx 5.radeon hd 2400.radeon hd 2600.radeon hd 4670.radeon hd 4850.radeon hd 4870.radeon hd 5670.radeon hd 5750.radeon hd 6290.radeon hd 6300.radeon hd 6310.radeon hd 6320.radeon hd 6490m.radeon hd 6630m.radeon hd 6750m.radeon hd 6770m.radeon hd 6970m.sgx 543.sgx543".split(".");function Np(e){return e=e.toLowerCase().replace(/.*angle ?\((.+)\)(?: on vulkan [0-9.]+)?$/i,"$1").replace(/\s(\d{1,2}gb|direct3d.+$)|\(r\)| \([^)]+\)$/g,"").replace(/(?:vulkan|opengl) \d+\.\d+(?:\.\d+)?(?: \((.*)\))?/,"$1"),e}var Vp=typeof window>"u";function rg(e,t){if(!t)return;let o=/(?:iPhone|CPU) OS (\d+)[._ ;)]/.exec(e),n=/Version\/(\d+)/.exec(e),r=o?parseInt(o[1],10):void 0,s=n?parseInt(n[1],10):void 0;return r!==void 0&&s!==void 0?r>=7&&s>r?s:r:r??s}var In=(()=>{if(Vp)return;let{userAgent:e,platform:t,maxTouchPoints:o}=window.navigator,n=/(iphone|ipod|ipad)/i.test(e),r=t==="iPad"||t==="MacIntel"&&o>0,s=/android/i.test(e),a=rg(e,n||r);return{isIpad:r,isMobile:s||n||r,isSafari12:/Version\/12.+Safari/.test(e),isFirefox:/Firefox/.test(e),iOSVersion:a}})(),Op=34962;function ag(e,t,o){if(!o)return[t];let n="801621810",r="8016218135",s="80162181161",a=In?.isIpad?[["a7",s,12],["a8",r,15],["a8x",r,15],["a9",r,15],["a9x",r,15],["a10",r,15],["a10x",r,15],["a12",n,15],["a12x",n,15],["a12z",n,15],["a14",n,15],["a15",n,15],["a16",n,15],["a17 pro",n,15],["m1",n,15],["m2",n,15],["m3",n,15],["m4",n,15],["m5",n,15]]:[["a7",s,12],["a8",r,12],["a9",r,15],["a10",r,15],["a11",n,15],["a12",n,15],["a13",n,15],["a14",n,15],["a15",n,15],["a16",n,15],["a17 pro",n,15],["a18",n,15],["a18 pro",n,15],["a19",n,15],["a19 pro",n,15]];if(!(In?.iOSVersion!==void 0&&In.iOSVersion>=14)){let i=lg(e);if(i==="80162181255")a=a.filter(([,,d])=>d>=14);else{let d=a.filter(([,u])=>u===i);d.length&&(a=d)}}return a=cg(a,In?.iOSVersion,!!In?.isIpad),a.map(([i])=>`apple ${i} gpu`)}var sg=[{minIOS:13,iphone:9,ipad:8},{minIOS:16,iphone:10,ipad:9},{minIOS:17,iphone:12,ipad:10},{minIOS:26,iphone:13,ipad:12}];function ig(e,t){let o=sg.findLast(n=>e>=n.minIOS);return o?t?o.ipad:o.iphone:0}function cg(e,t,o){if(!t)return e;let n=ig(t,o);return n?e.filter(([r])=>{if(r.startsWith("m"))return!0;let s=/^a(\d+)/.exec(r);return s?parseInt(s[1],10)>=n:!0}):e}function lg(e){let t=e.createShader(35633),o=e.createShader(35632),n=e.createProgram();if(!(o&&t&&n))return;e.shaderSource(t,`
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
  `),e.compileShader(t),e.compileShader(o),e.attachShader(n,t),e.attachShader(n,o),e.linkProgram(n),e.detachShader(n,t),e.detachShader(n,o),e.deleteShader(t),e.deleteShader(o),e.useProgram(n);let r=e.createBuffer();e.bindBuffer(Op,r),e.bufferData(Op,new Float32Array([-1,-1,0,3,-1,0,-1,3,0]),35044);let s=e.getAttribLocation(n,"aPosition");e.vertexAttribPointer(s,3,5126,!1,0,0),e.enableVertexAttribArray(s),e.clearColor(1,1,1,1),e.clear(16384),e.viewport(0,0,1,1),e.drawArrays(4,0,3);let a=new Uint8Array(4);return e.readPixels(0,0,1,1,6408,5121,a),e.deleteProgram(n),e.deleteBuffer(r),a.join("")}function fg(e,t,o){return t==="apple gpu"?ag(e,t,o):[t]}function Ns(e){"@babel/helpers - typeof";return Ns=typeof Symbol=="function"&&typeof Symbol.iterator=="symbol"?function(t){return typeof t}:function(t){return t&&typeof Symbol=="function"&&t.constructor===Symbol&&t!==Symbol.prototype?"symbol":typeof t},Ns(e)}function ug(e,t){if(Ns(e)!="object"||!e)return e;var o=e[Symbol.toPrimitive];if(o!==void 0){var n=o.call(e,t||"default");if(Ns(n)!="object")return n;throw TypeError("@@toPrimitive must return a primitive value.")}return(t==="string"?String:Number)(e)}function dg(e){var t=ug(e,"string");return Ns(t)=="symbol"?t:t+""}function mg(e,t,o){return(t=dg(t))in e?Object.defineProperty(e,t,{value:o,enumerable:!0,configurable:!0,writable:!0}):e[t]=o,e}var Ip=class extends Error{constructor(...e){super(...e),mg(this,"name","OutdatedBenchmarksError")}};function pg(e){return e=e.replace(/\([^)]+\)/,""),(e.match(/\d+/)||e.match(/(\W|^)([A-Za-z]{1,3})(\W|$)/g))?.join("").replace(/\W|amd/g,"")??""}var Ml=[],qp=[];function hg(e,t){if(e===t)return 0;let o=e;e.length>t.length&&(e=t,t=o);let n=e.length,r=t.length;for(;n>0&&e.charCodeAt(n-1)===t.charCodeAt(r-1);)n--,r--;let s=0;for(;s<n&&e.charCodeAt(s)===t.charCodeAt(s);)s++;if(n-=s,r-=s,n===0)return r;let a,i=0,d,u,h=0,l=0;for(;h<n;)qp[h]=e.charCodeAt(s+h),Ml[h]=++h;for(;l<r;)for(a=t.charCodeAt(s+l),d=l++,i=l,h=0;h<n;h++)u=a===qp[h]?d:d+1,d=Ml[h],i=Ml[h]=d>i?u>i?i+1:u:u>d?d+1:u;return i}function vg(e){return e.split(/[.,()[\]/\s]/g).sort().filter((t,o,n)=>o===0||t!==n[o-1]).join(" ")}function xg(e,t=!1){let o={alpha:!1,antialias:!1,depth:!1,failIfMajorPerformanceCaveat:t,powerPreference:"high-performance",stencil:!1};return e&&delete o.powerPreference,window.document.createElement("canvas").getContext("webgl",o)??void 0}function gg(e){return e!=null}var Up=async({mobileTiers:e=[0,15,30,60],desktopTiers:t=[0,15,30,60],override:o={},glContext:n,failIfMajorPerformanceCaveat:r=!1,benchmarksURL:s=`https://unpkg.com/@pmndrs/detect-gpu@${og}/dist/benchmarks`}={})=>{let a={},i=!1;if(Vp)return{tier:0,type:"SSR"};let{isIpad:d=!!In?.isIpad,isMobile:u=!!In?.isMobile,screenSize:h=window.screen,loadBenchmarks:l=async S=>{let[c,...E]=await fetch(`${s}/${S}`).then(z=>z.json());if(parseInt(c.split(".")[0],10)<4)throw new Ip("Detect GPU benchmark data is out of date. Please update to version 4x");return E}}=o,{renderer:m}=o,p=S=>{let c=u?["adreno","apple","mali-t","mali","nvidia","powervr","samsung"]:["intel","apple","amd","radeon","nvidia","geforce","adreno"];for(let E of c)if(S.includes(E))return E};async function f(S){let c=p(S);if(!c)return;let E=`${u?"m":"d"}-${c}${d?"-ipad":""}.json`,z=a[E]=a[E]??l(E),M;try{M=await z}catch(K){if(K instanceof Ip)throw K;i=!0;return}let T=pg(S),A=M.filter(([,K])=>K===T);A.length||(A=M.filter(([K])=>K.includes(S)));let C=A.length;if(C===0)return;let B=vg(S),[L,,,,R]=C>1?A.map(K=>[K,hg(B,K[2])]).sort(([,K],[,ne])=>K-ne)[0][0]:A[0],H=Number.MAX_VALUE,_,{devicePixelRatio:D}=window,F=h.width*D*h.height*D;for(let K of R){let[ne,ee]=K,I=ne*ee,re=Math.abs(F-I);re<H&&(H=re,_=K)}if(!_)return;let[,,$,Z]=_;return[H,$,L,Z]}let x=(S,c,E,z,M)=>({device:M,fps:z,gpu:E,isMobile:u,tier:S,type:c}),v,k="";if(m)m=Np(m),v=[m];else{let S=n||xg(In?.isSafari12,r);if(!S)return x(0,"WEBGL_UNSUPPORTED");let c=In?.isFirefox?null:S.getExtension("WEBGL_debug_renderer_info");if(m=c?S.getParameter(c.UNMASKED_RENDERER_WEBGL):S.getParameter(S.RENDERER),!m)return x(1,"FALLBACK");k=m,m=Np(m),v=fg(S,m,u)}if(!u&&m==="apple gpu")return x(Gp(60,t),"BENCHMARK","apple m-series",60);let b=(await Promise.all(v.map(f))).filter(gg).sort(([S=Number.MAX_VALUE,c],[E=Number.MAX_VALUE,z])=>S===E?c-z:S-E);if(!b.length){let S=m.replace(/,/g,""),c=ng.find(E=>S.includes(E));return c?x(0,"BLOCKLISTED",c):i?x(1,"BENCHMARK_FETCH_FAILED",`${m} (${k})`):x(1,"FALLBACK",`${m} (${k})`)}let[,g,y,w]=b[0];return g===-1?x(0,"BLOCKLISTED",y,g,w):x(Gp(g,u?e:t),"BENCHMARK",y,g,w)};function Gp(e,t){for(let o=t.length-1;o>=0;o--)if(e>=t[o])return o;return 0}var El=5e4,$p=e=>e.isInterleavedBufferAttribute?e.data:e,zl=e=>{let t=e.getWorldScale(new Q);return Math.max(t.x,t.y,t.z)||1};function jp(e,t){let o=new Set;for(let r of t){for(let s of Object.values(r.geometry.attributes))o.add($p(s));r.geometry.index&&o.add(r.geometry.index)}let n=[];return e.traverse(r=>{r.isMesh&&r.geometry&&Object.values(r.geometry.attributes).some(s=>o.has($p(s)))&&n.push(r)}),n}function Kp(e,t,{workerUrl:o,ratio:n=.2,error:r=.03,far:s=null,farOnly:a=[],keep:i=new Set}){return new Promise((d,u)=>{let h;try{h=new Worker(o,{type:"module"})}catch(v){u(v);return}let l=[],m=performance.now(),p=0,f=(v,k,b,g)=>{let y=v.geometry,w=y.index,S=y.attributes.position;if(!w||!w.array||!S||y.groups.length)return;let c=S.count,E=new Float32Array(c*3);for(let M=0;M<c;M++)E[M*3]=S.getX(M),E[M*3+1]=S.getY(M),E[M*3+2]=S.getZ(M);let z=new Uint32Array(w.array);l.push({id:p,o:v,level:k,before:z.length/3,n:c}),h.postMessage({id:p++,index:z,positions:E,target:Math.max(3,Math.floor(z.length*b/3)*3),error:g/zl(v),lock:k==="near"},[z.buffer,E.buffer])};for(let v of e)f(v,"near",v.userData.lightenRatio||n,v.userData.lightenError||r),s&&f(v,"far",s.ratio,s.error);if(s)for(let v of a)f(v,"far",s.ratio,s.error);if(!l.length){h.terminate(),d([]);return}let x=new Map;h.onerror=v=>{h.terminate(),u(v.error||new Error(v.message))},h.onmessage=({data:{id:v,index:k}})=>{if(x.set(v,k),x.size<l.length)return;h.terminate();for(let y of t)y.geometry.dispose();let b=new Map;for(let y of l){let w=x.get(y.id),S=new Ee(y.n<=65536?new Uint16Array(w):w,1),c=y.o.userData.lod||(y.o.userData.lod={near:y.o.geometry.index,far:null,on:"near"});y.level==="near"?(y.o.geometry.setIndex(S),c.near=S):c.far=S;let E=b.get(y.o)||b.set(y.o,[y.o.name,y.before,y.before,y.before]).get(y.o);E[y.level==="near"?2:3]=w.length/3}for(let y of t)i.has(y.geometry)||ra(y,new Set);let g=[...b.values()];g.forEach(y=>y.push(Math.round(performance.now()-m))),d(g)}})}function Xp(e){return e.filter(t=>t.geometry.index&&t.geometry.index.array&&t.geometry.attributes.position&&!t.geometry.groups.length).map(t=>{let o=t.geometry.attributes.position,n=o.count,r=new Float32Array(n*3);for(let s=0;s<n;s++)r[s*3]=o.getX(s),r[s*3+1]=o.getY(s),r[s*3+2]=o.getZ(s);return{o:t,positions:r,index:new Uint32Array(t.geometry.index.array),n,scale:zl(t)}})}function Yp(e,{workerUrl:t,ratio:o=.04,error:n=.4,fine:r=null}){return new Promise((s,a)=>{let i;try{i=new Worker(t,{type:"module"})}catch(m){a(m);return}let d=performance.now(),u=new Map,h=[];for(let m of e)if(m.before=m.index.length/3,h.push({j:m,ratio:o,error:n}),r)for(let p of r.errors)h.push({j:m,ratio:0,error:p,fine:!0});let l=h.length;if(!l){i.terminate(),s([]);return}i.onerror=m=>{i.terminate(),a(m.error||new Error(m.message))},i.onmessage=({data:{id:m,index:p}})=>{let{j:f,error:x,fine:v}=h[m],k=new Ee(f.n<=65536?new Uint16Array(p):p,1),b=u.get(f)||u.set(f,[f.o.name,f.before,0]).get(f),g=f.o.userData.lod||(f.o.userData.lod={near:f.o.geometry.index,far:null,on:"near"});if(v?((b.fine||={})[x]=p.length/3,p.length<g.near.count/2&&((g.fine||=[]).push({error:x,index:k}),g.fine.sort((y,w)=>y.error-w.error))):(g.far=k,b[2]=p.length/3),--l===0){if(i.terminate(),r)for(let{o:w}of e){let{near:S,fine:c}=w.userData.lod;c&&wg(w,r.moving.includes(w)?c.at(-1).index:S)}let y=[...u.values()];y.forEach(w=>w.push(Math.round(performance.now()-d))),s(y)}},h.forEach(({j:m,ratio:p,error:f},x)=>{let v=h[x+1]?.j!==m,k=v?m.index:m.index.slice(),b=v?m.positions:m.positions.slice();i.postMessage({id:x,index:k,positions:b,target:Math.max(3,Math.floor(m.before*p)*3),error:f/m.scale,lock:!1},[k.buffer,b.buffer]),v&&(m.index=m.positions=null)})})}var yg=e=>{let t=e.getWorldScale(new Q),o=Math.max(t.x,t.y,t.z);return o/Math.min(t.x,t.y,t.z)<1.01?null:t.toArray().map(n=>n/o)};function kl(e){return e.filter(t=>(t.userData.lod?.near||t.geometry.index)?.array&&t.geometry.attributes.position&&!t.geometry.groups.length).map(t=>{let o=t.geometry,n=o.attributes.position.count,r=s=>{let a=new Float32Array(n*s.itemSize);for(let i=0,d=0;i<n;i++)for(let u=0;u<s.itemSize;u++)a[d++]=s.getComponent(i,u);return a};return{o:t,n,index:new Uint32Array((t.userData.lod?.near||o.index).array),positions:r(o.attributes.position),scale:zl(t),stretch:yg(t),attributes:Object.keys(o.attributes).filter(s=>s!=="position"&&!/^(_tree_id|_height|_phase|aDye|aCloth)$/.test(s)).map(s=>({name:s,size:o.attributes[s].itemSize,array:r(o.attributes[s])}))}})}function Tl(e,t=3e3,o=()=>!1){let n=new Map,r=[];e.traverse(a=>{a.isMesh&&n.set(a.geometry,(n.get(a.geometry)||0)+1)});let s=a=>{for(;a;a=a.parent)if(a.userData.graded)return!0;return!1};return e.traverse(a=>{let i=a.geometry;!a.isMesh||!a.frustumCulled||/grass/.test(a.name)||a.isSkinnedMesh||a.isInstancedMesh||a.isBatchedMesh||i.isInstancedBufferGeometry||Array.isArray(a.material)||!i.index||(a.userData.lod?.near||i.index).count<t*3||i.groups.length||i.morphAttributes.position||i.drawRange.start||i.drawRange.count!==1/0||a.onBeforeRender!==Xr.prototype.onBeforeRender||n.get(i)>1||i.userData.dynamic||a.userData.dynamic||a.userData.lod?.fine||Object.values(i.attributes).some(d=>d.isInstancedBufferAttribute||d.usage===ti)||s(a)||o(a)||r.push(a)}),r}function Zp(e,{workerUrl:t,errors:o=[.003,.006,.01,.02],each:n=()=>{}}){return new Promise((r,s)=>{if(!e.length){r([]);return}let a;try{a=new Worker(t,{type:"module"})}catch(l){s(l);return}let i=[],d=performance.now(),u=0,h=()=>{let{o:l,index:m,positions:p,attributes:f,scale:x,stretch:v}=e[u];a.postMessage({mesh:{index:m,positions:p,attributes:f,scale:x,stretch:v,errors:o,keep:l.userData.keepThin??.5}})};a.onerror=l=>{a.terminate(),s(l.error||new Error(l.message))},a.onmessage=({data:l})=>{let m=e[u],p=m.o.userData.lod||={near:m.o.geometry.index,far:null,on:"near"},f=p.near.count,x=[m.o.name,m.index.length/3,f/3];l.forEach((v,k)=>{v.length>f/1.5||(f=v.length,x.push(f/3),(p.fine||=[]).push({error:o[k],index:new Ee(m.n<=65536?new Uint16Array(v):v,1)}))}),i.push(x),n(m),m.index=m.positions=m.attributes=null,++u<e.length?h():(a.terminate(),i.ms=Math.round(performance.now()-d),r(i))},h()})}function wg(e,t){let o=null;e.userData.castIndex=t,e.onBeforeShadow=()=>{o=e.geometry.index,e.geometry.setIndex(t)},e.onAfterShadow=()=>{o&&e.geometry.setIndex(o),o=null}}function Wr({at:e=80,back:t=65}){let o=[],n=new Q,r=new Q;function s(m){m.geometry.boundingSphere||m.geometry.computeBoundingSphere(),o.push(m)}let a=!1;function i(m){a=!1;for(let p of o){let f=p.userData.lod;if(!f||!f.far)continue;n.copy(p.geometry.boundingSphere.center).applyMatrix4(p.matrixWorld),p.getWorldScale(r);let x=n.distanceTo(m.position)-p.geometry.boundingSphere.radius*Math.max(r.x,r.y,r.z);f.on==="near"&&x>e?(p.geometry.setIndex(f.far),f.on="far",a=!0):f.on==="far"&&x<t&&(p.geometry.setIndex(f.near),f.on="near",a=!0)}}function d(m){return i(m),a}function u(){for(let m of o){let p=m.userData.lod;p&&p.far&&p.on==="near"&&m.geometry.setIndex(p.far)}}function h(){for(let m of o){let p=m.userData.lod;if(p&&p.far&&p.on==="near"){let f=p.drawn||p.near;m.geometry.index!==f&&m.geometry.setIndex(f)}}}function l(m,p,f=1/3){for(let x of o){let v=x.userData.lod;if(!v.fine)continue;n.copy(x.geometry.boundingSphere.center).applyMatrix4(x.matrixWorld),x.getWorldScale(r);let k=n.distanceTo(m.position)-x.geometry.boundingSphere.radius*Math.max(r.x,r.y,r.z),b=v.on==="far"?v.far:v.near;for(let{error:g,index:y}of v.fine)y.count<b.count&&k>(v.drawn===y?.9:1)*g*p/f&&(b=y);v.drawn=b,x.geometry.index!==b&&x.geometry.setIndex(b)}}return{add:s,update:d,meshes:o,mirror:u,main:h,eye:l}}var $n=typeof WebAssembly=="object"&&$0.supported,No=$n?$0:(await import("./meshopt_decoder_reference.module-4HGMMLP2.js")).MeshoptDecoder;$n||console.warn("WebAssembly is unavailable here: the world decodes in plain JS (slower)");var Io="v825",jl="v797",uh,bg=new Promise(e=>{uh=e}),je=new URLSearchParams(location.search).has("dev");je&&document.body.classList.add("dev");var dh=Promise.resolve(Am).then(_u),Ce=new URLSearchParams(location.search),Vo=matchMedia("(hover: none) and (pointer: coarse)").matches,rt={lodOff:!1,lodRangeOff:!1,mirrorKeep:void 0,kuwLoop:!1,shadow:0,noMirror:!1,mirrorEveryFrame:!1,shadowEveryFrame:void 0,shadowHold:!1,mirrorHold:void 0,mirrorHoldMode:"direction",shadowCache:!0};window.KNOBS=rt;rt.slim=_f;var ze=(()=>{try{return new E1({powerPreference:Vo?"high-performance":"default",antialias:Ce.has("aa"),preserveDrawingBuffer:Ce.has("capture")})}catch(e){throw On("This browser could not start WebGL 2 for the island."),e}})();ze.debug.checkShaderErrors=je;var{WORLD_URL:mh,GLB_URL:ph,GLB_ABS:Bl,GLB_BYTES:eh,MEADOW_URL:Sg,MEADOW_ABS:hh,MEADOW_SOURCE:Kl,MEADOW_REST_URL:Mg,MEADOW_REST_ABS:vh}=Yf(Ce,je,Vo&&$n);window.WORLD_URL=mh;var xh=()=>import("./ktx2-loader-YRCLT7YA.js"),Dl=/island_world_phone/.test(ph)?xh():null;Dl?.catch(()=>{});Vo&&yl(ze,4);I1(ze,{size:Vo?512:1024});var N0=Cp({onReport:Hm,onEnd:()=>{an.readyAt||(an.readyAt=performance.now()),setTimeout(()=>document.body.classList.add("ready"),Ki?1800:300)}}),Eg=performance.now(),gh=(async()=>{let e=Ki?await Cm(Bl,Io,eh):null;return hi({url:ph,abs:Bl,blob:e,size:eh,cache:!mh&&!je&&!e?"background":!1},(t,o)=>Vt({type:"progress",loaded:t,total:o}))})().catch(e=>(console.error("island_world.glb failed to load",e),On("The island could not load."),null));_2(ze);ze.shadowMap.enabled=!0;ze.shadowMap.type=s1;var Un=!Vo&&!Ce.get("tier")&&!Ce.has("capture")?await Up({glContext:ze.getContext(),benchmarksURL:"./gpu-benchmarks"}).catch(()=>null):null,Xl=!!(Un&&Un.type==="BENCHMARK"&&Un.tier<=1),zg=Xl||!$n;$n||console.info("no WebAssembly (the JavaScript optimizer is blocked here): the light tier");Un&&console.info(`gpu: ${Un.gpu||"?"} rank ${Un.tier} (${Un.type})${Un.fps?" (~"+Un.fps+" fps in the table)":""}${Xl?" - the light tier":""}`);var yh=!1,cn=fp({renderer:ze,q:Ce,touchFirst:Vo,dev:je,knobs:rt,mirrorTarget:()=>Go&&Go.getRenderTarget(),onDprChange:()=>{yh&&mo.resize()},light:zg,hooks:{samples:e=>{let t=mo.samples;return mo.setSamples(e),t},kuwHalf:e=>{let t=mo.kuwaharaHalf;return mo.setKuwaharaHalf(e),t},bladeNear:e=>{let t=D0.value;return D0.value=e,J0({near:e,far:o1.value,from:Ks.value.x,to:Ks.value.y,feet:n1.value}),t}}}),be=cn.memory,an=cn.TIER;be&&yl(ze,4);window.TIER=an;window.applyDpr=cn.applyDpr;Object.assign(ze.domElement.style,{display:"block",width:"100%",height:"100%",objectFit:"cover"});ze.setDrawingBufferSize(innerWidth,innerHeight,cn.fitDpr(cn.dpr));addEventListener("resize",cn.requestResize);ze.toneMapping=m1;ze.outputColorSpace=Lo;document.getElementById("app").appendChild(ze.domElement);var ke=new Yr;Ce.has("noorder")||Nf(Ne,ze,ke);var Pl=null,Qt=h2(),wh=e=>{let t=window.HOUSE_WALK;return t?.ajar?t.windows?.glass(e)||null:$s?.from(e.position)?$s:null},kg=a2(ke,or,rt,wh,()=>Ol,Qt,e=>rt.storeys!==!1&&window.HOUSE_WALK?.ajar&&window.HOUSE_WALK.storeys?.from(e)||null,e=>Pl?.from(e.position)?Pl:null);ke.background=new Qe("#8b95ab");ke.fog=new z1("#98a0b2",900,3400);var bh={value:null},Ys={value:new Q(.84,.242,.485).normalize()},Yl={value:1},Ur=await(window.GRIDS_FETCH||fetch("./world-grids.bin?v="+Io)).then(async e=>{if(!e.ok)throw new Error("world-grids.bin "+e.status);return Tu(await e.arrayBuffer())}).catch(e=>{throw On("The island could not load."),e});Pl=g2(Ur.island);var Ia={...Ur.profile,originalGround:Ur.ground},Jt=pf?hf(Ur.island,.02,{trunk:ts}):null,Sh=Ia.offsets[ue.nodes.house],_e={state:"idle",pending:!1,door:null,load:()=>{}},Ot={value:1};for(let e of Object.values(ji.views))for(let t of["eye","target"])e[t][1]+=Sh;var Gr=[],O0={value:new H1().load("./interior-warm.webp?v="+jl)};be&&(O0.value.userData.halved=!0);Gr.push(O0.value);O0.value.colorSpace=Lo;var $a=Ce.has("capture")||matchMedia("(prefers-reduced-motion: reduce)").matches,Tg=!be&&(!$a||je||Ce.has("capture")),sn=j1({scene:ke,build:jl,phone:be&&!(je&&Ce.get("phonesky")==="0"),visibleSun:Ys,visibleSunOn:Yl,billow:Tg,still:$a,halve:e=>{be?pi(e,1024):je&&Ce.get("sky")==="half"&&pi(e,1024)}});Gr.push(sn.panoTex);sn.billowTex&&Gr.push(sn.billowTex);bh.value=sn.panoTex;window.SKY=sn;var Mh=Tp({canvas:ze.domElement}),{camera:Se,controls:Zl,heroFov:Eh,HORIZON:I0,applyHorizon:Zs,LOOKAT:Ql,setCamMode:zh,restoreHero:Jl,restoreDefault:kh}=Mh,e1=e=>(...t)=>(ho.release(),e(...t));window.LOOKAT=e1(Ql);window.restoreHero=e1(Jl);window.restoreDefault=e1(kh);var{COLLIDE:Oo,groundY:Ht,registerBox:th,registerLine:_g,buildGroundGrid:Rg,collideCamera:Th}=cp({camera:Se,grid:Ur.island}),C0=A2({groundY:Ht});window.COLLIDE=Oo;window.groundY=Ht;var qo=lp({camera:Se,controls:Zl,groundY:Ht,locked:()=>_e.pending,canvas:ze.domElement,hud:document.getElementById("hud"),stickEl:document.getElementById("stick"),turnEl:document.getElementById("turn"),collideCamera:e=>{ho.holds()||Th(e)},fov0:Eh(innerWidth/innerHeight),touchFirst:Vo,onHeroKey:()=>{ho.release(),Jl()}});Mh.bindFly(qo);var{FLY:po,MOVE:Wl,fly:Fl,walk:_h}=qo;await new Promise(e=>setTimeout(e,0));var Ir=Uu({scene:ke,camera:Se,groundY:Ht,still:$a,lightTier:be,wind:()=>It.gust.value});window.LIFE=Ir;await new Promise(e=>setTimeout(e,0));var Rh=[],B0=null,_l=(e,...t)=>{B0?B0[e](...t):Rh.push([e,t])},Ag=()=>import("./songbird-QPQAJNYX.js").then(async({createSongbird:e})=>{let t=e({scene:ke,camera:Se,groundY:Ht,obstacles:Oo,still:Ce.has("capture"),calm:$a&&!Ce.has("capture"),sunward:Ys,visitor:()=>({seated:ho.state==="seated"||Pt?.seated,indoors:!!window.HOUSE_WALK?.walking,free:N0.state==="done"}),hour:()=>qa?.dark?1:0});for(let[o,n]of Rh)t[o](...n);t.root.visible=t.shade.visible=!1;for(let o of[t.root,t.shade])await ze.compileAsync(o,Se,ke);window.SONGBIRD=B0=t}).catch(e=>console.warn("the goldfinch did not come",e));window.MOVE=Wl;var ho=Pp({camera:Se,canvas:ze.domElement,FLY:po,groundY:Ht,trunk:()=>Oo.trunk,moving:()=>qo.KEYS.w||qo.KEYS.a||qo.KEYS.s||qo.KEYS.d||!!(Wl.f||Wl.r),enabled:()=>N0.state==="done"&&po.on&&!_e.pending&&!Vr.active,lens:(e,t,o)=>{I0.hold=1-e;{let n=Oo.close?gl:1.5;Se.near=n+(o-n)*Math.min(1,e*2.4)}Se.fov=po.fov0+(t-po.fov0)*e,Zs()},onChange:e=>{document.body.classList.toggle("seated",e),Lg(e)}});je&&(window.OPENING=N0,window.SEAT=ho);var qa=null,oh=null;function Lg(e){if(qa)return qa.sit(e);!e||!Ga||(oh||=import("./hours-VWEPSCMH.js").then(({createHours:t})=>{let o=[];return ke.traverse(n=>{n.material?.name?.startsWith(ue.prefixes.houseWindow)&&n.geometry.attributes.position.count===4&&o.push(n)}),t({renderer:ze,scene:ke,camera:Se,sky:sn,sea:Go,sun:qr,oilSun:bt,shadow:it,post:mo,seat:ho,groundY:Ht,panes:o,house:()=>window.HOUSE_WALK,warpAt:Eo.has("warp")?n=>Ph(n,Vs):null,life:Ir,phone:be,still:$a})}).then(t=>{qa=t,je&&(window.HOURS=t),t.sit(ho.state==="in"||ho.state==="seated")}).catch(t=>{oh=null,console.warn("the hours did not load",t)}))}var Vr=window.BRUSH=Fp({camera:Se,FLY:po,CTL:qo,HORIZON:I0,applyHorizon:Zs,doorButton:Mn,dev:je,world:async()=>{let e=null;return ke.traverse(t=>{t.isMesh&&t.material?.name===ue.materials.ground&&(e||=t)}),{renderer:ze,scene:ke,camera:Se,post:mo,sky:sn,names:ue,home:ke.getObjectByName(ue.nodes.house),island:e,ground:Jt.uniforms,groundY:Ht,crown:await Lh,decoder:No,sea:Go,phone:be,still:$a,touch:Vo,tree:ts,house:window.HOUSE_WALK?{room:window.INTERIOR,walk:window.HOUSE_WALK,bodies:Qt}:null}}}),Rl=null,Al=!1;function Hg(){let e=ho.far(Se.position);if(Rl)return Rl.near(e);Al||e>16||!ho.ready()||(Al=!0,import("./bench-prompt-C5BOUKDF.js").then(({createBenchPrompt:t})=>{Rl=t({seat:ho,touch:Vo,taken:()=>!!Pt?.busy||!!window.HOUSE_WALK?.walking||Mn().asks||!!document.querySelector(".seat-chip.on")})}).catch(()=>{Al=!1}))}var Os=[],Us=[],uo=[],Nl,Ol=[],$s=null,b0=null,vr=Wr({at:38,back:32}),_0=Wr({at:54,back:51}),R0=Wr(be?{at:45,back:40}:{at:90,back:80}),wn=be&&$n&&!Ce.has("fulldetail")?[]:null,Is=be&&$n&&!Ce.has("fulldetail"),Nr=!be&&$n&&!(je&&Ce.get("mirrorlod")==="0")?[]:null,Cg=[.003,.01],Il=Nr?Wr({at:1/0,back:-1/0}):null,t1=be&&!Ce.has("fullmeadow"),Fo=[],Go=null,Ga=null,Ah=zi(2.45,Ia),{WIND:It,Wind:Va,Grass:jt,Cloth:st}=Hp({islandTop:Ah,clothWorkerUrl:new URL("./cloth-worker.js?v="+Io,import.meta.url).href,syncCloth:Ce.has("syncCloth"),field:be?[96,48]:[160,80]}),{Tree:Kt,TREE_VOLUME:S0,LEAF_CUTOUT:nh,BARK_DECL:Bg,BARK_GIRTH:Dg,bleedLeafAtlas:Pg}=Sp({wind:()=>Va,collide:Oo}),Lh=fetch("./crown.bin?v="+Io).then(e=>e.ok?e.arrayBuffer():null).catch(()=>null),Wg=fetch("./tree-foot.bin?v="+Io).then(e=>e.ok?e.arrayBuffer():null).catch(()=>null),Fg={value:new Qe(.269,.1863,.1262)},rh=null,qn=null,Ua=E2(be?{keep:.4,mirrorKeep:.3,scale:Math.sqrt(.76/.4),mirrorScale:Math.sqrt(.76/.4),far:{keep:.3,from:30,to:90}}:{keep:1,mirrorKeep:.76,scale:1.1,mirrorScale:1.1}),o1={value:be?.06:.25},Ks={value:new Ae(be?6:5,be?60:38)},D0={value:be?.25:1},Hh={value:be?2.04:1e3},n1={value:be?.26:0};J0({near:D0.value,far:o1.value,from:Ks.value.x,to:Ks.value.y,feet:n1.value});var q0=kf[be?"phone":"desk"],Ch={value:new Ae(...q0.bare)},Bh={value:new At(...q0.kin)},Ng={value:new Ae(...q0.rise)};Q0(q0.bare);je&&(window.NEARGRASS={BARE:Ch,KIN:Bh,setBare:Q0});var A0=be?z2({near:.6,far:.3,from:40,to:90}):null,Gn=be?Wr({at:80,back:65}):null,ql=be?Wr({at:1/0,back:-1/0}):null,qs=null;window.CROWN=qn;var xr={level:{value:.02}};jm(dh,xr.level);var Vs=new dt,bt=Ys,it={map:{value:null},matrix:{value:new We},size:{value:new Ae(2048,2048)},on:{value:0},lite:{value:be&&!Ce.has("fulldetail")&&!(je&&Ce.get("shlite")==="0")?1:0}},Dh={value:0},P0={value:1},r1={value:be?.35:.25},W0={c:{value:new Q},h:{value:new Q(1,1,1)}},Fa=null,rn={c:{value:new At(0,0,1,0)},half:{value:new Ae(0,0)},hc:{value:new At(0,0,1,0)},hh:{value:new Ae(0,0)}};function Ph(e,t){let o=[.6436,-.7654],n=[-.7654,-.6436],r=e.x+1.75,s=e.z+4.387,a=r*o[0]+s*o[1],i=r*n[0]+s*n[1],d=t.max.y-t.min.y,u=Math.min(1,Math.max(0,(e.y-t.min.y)/d)),h=(g,y,w)=>{let S=Math.min(1,Math.max(0,(w-g)/(y-g)));return S*S*(3-2*S)},l=a/6.87,m=i/4.63,p=g=>Math.min(1.2,Math.max(-1.2,g)),f=-.16*(1-l*l)*h(.45,1,u)+.045*Math.sin(l*5.1+1.3)*h(.4,.62,u),x=.055*u*(.6+.4*Math.sin(l*2.3+.7))*p(m),v=.04*u*(.6+.4*Math.sin(m*2.9+2.1))*p(l),k=n[0]*x+o[0]*v+.018*Math.sin(e.y*1.7+a*.9)*u,b=n[1]*x+o[1]*v+.018*Math.sin(e.y*1.3+i*1.1)*u;return new Q(k,f,b)}var Og={value:Br.points.slice(0,-1).map((e,t)=>new At(...e,...Br.points[t+1]))},Ig=`
  varying vec2 vEntryRest;
  varying float vBladeH;

  uniform mat4 uShMatrix;
  varying vec4 vShCoord;
  ${ys}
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
`,ah=`varying float vBladeSide, vBladeNear, vBladeAlong, vGust; varying vec3 vBladeW, vDeep;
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
    vDeep=mix(vec3(1.),mix(vec3(.38,.51,.58),mix(vec3(.92,.96,.97),vec3(1.10,1.11,1.03),hill),open_),near_${be?"*mix(.22,1.,smoothstep(8.,22.,length(cameraPosition.xz-vEntryRest)))":""}); } }`,Vg="diffuseColor.rgb *= 1. + vGust * vec3(.62, .52, .30) * (.30 + .70 * smoothstep(.10, .80, vBladeH));";function Pa(e,t,o=!1,n=[1,1,1],r=!1,s=!1,a=!1,i=null){let[d,u,h]=n.map(l=>l.toFixed(4));e.onBeforeCompile=l=>{(t==="blade"||t==="tree")&&(l.uniforms.uGardenBrush=Zo()),l.uniforms.uWt=It.t,t==="blade"&&(l.uniforms.uWindMean=It.spd,l.uniforms.uGustDir=It.gust,l.vertexShader=`uniform float uWindMean; uniform vec3 uGustDir;
`+l.vertexShader),t==="tree"&&i&&Object.assign(l.uniforms,i),l.uniforms.uMirror=Dh,l.uniforms.uLod=P0,l.uniforms.uLodFar=o1,l.uniforms.uLodNear=D0,l.uniforms.uLodFeet=n1,l.uniforms.uLodRamp=Ks,l.uniforms.uWidenMax=Hh,l.uniforms.uBare=Ch,l.uniforms.uKin=Bh,l.uniforms.uRise=Ng,l.uniforms.uMirrorKeep=r1,l.uniforms.uMirrorScale=Rf,l.uniforms.uStepC=rn.c,l.uniforms.uStepHalf=rn.half,l.uniforms.uHouseC=rn.hc,l.uniforms.uHouseHalf=rn.hh,Jt&&(t==="blade"||t==="petal")&&(Object.assign(l.uniforms,Jt.uniforms),l.vertexShader=tr+zn+(t==="blade"?fi:"")+l.vertexShader,l.fragmentShader=tr+zn+l.fragmentShader),t==="tree"&&(l.vertexShader=l.vertexShader.replace("#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )","#if 1")),t==="tree"&&o&&(l.vertexShader=gd+l.vertexShader.replace("#include <beginnormal_vertex>",`#include <beginnormal_vertex>
 objectNormal=leafMotion()*objectNormal;`)),t==="tree"&&(l.vertexShader=$u+l.vertexShader.replace("#include <defaultnormal_vertex>",`objectNormal=trunkRotation(treeAnchor(${o?"_leaf_pivot":"position"}).y)*boughRotation()*shootRotation()*objectNormal;
#include <defaultnormal_vertex>`)),t==="blade"&&o&&(l.vertexShader=`#define HAS_HEIGHT
attribute float _height;
`+l.vertexShader),t==="petal"&&o&&(l.vertexShader=`#define HAS_FLOWER_FLEX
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
`+l.vertexShader,l.uniforms.uRootC=W0.c,l.uniforms.uRootH=W0.h,l.vertexShader=l.vertexShader.replace("attribute float _height;",`attribute vec4 _height4;
#define _height (_height4.x)`)):t==="blade"&&s&&(l.vertexShader=`#define HAS_ROOT
attribute vec2 _root;
`+l.vertexShader),l.uniforms.uGrassLean=jt.uLean,l.uniforms.uGrassFlut=jt.uFlut,l.uniforms.uGrassTex=jt.uTex,l.uniforms.uGrassMin=jt.uMin,l.uniforms.uGrassSize=jt.uSize,l.uniforms.uTrunk=Kt.uTrunk,l.uniforms.uBranch=Kt.uBranch,t==="tree"&&(l.uniforms.uGustDir=It.gust),l.uniforms.uTreeBase=Kt.uBase,l.uniforms.uTreeH=Kt.uHeight,l.uniforms.uFlutter=Kt.uFlutter,l.uniforms.uTreeC=Kt.uCentre,l.uniforms.uTreeW=Kt.uWidth,l.uniforms.uLeafScale=Ua.uniforms.uLeafScale,l.uniforms.uShMatrix=it.matrix,l.uniforms.uShMap=it.map,l.uniforms.uShSize=it.size,l.uniforms.uShOn=it.on,l.uniforms.uShLite=it.lite,(t==="blade"||t==="petal")&&(Object.assign(l.uniforms,C0.uniforms),l.vertexShader=`#define HAS_PART
`+a0()+l.vertexShader),t==="blade"&&(l.uniforms.uBladeSun=bt,l.vertexShader=`#ifndef BLADE_FAR
#define BLADE_NEAR
#endif
`+ah+ws+l.vertexShader,l.fragmentShader=ah+`uniform vec3 uBladeSun;
#ifdef SHADE_AT_POINTS
varying float vShade;
#endif
`+l.fragmentShader),t!=="tree"&&(l.uniforms.uRearEntry=Og,l.uniforms.uRearEntryBounds={value:new At(Math.min(...Br.points.map(m=>m[0]))-.6,Math.min(...Br.points.map(m=>m[1]))-.6,Math.max(...Br.points.map(m=>m[0]))+.6,Math.max(...Br.points.map(m=>m[1]))+.6)},l.vertexShader=`uniform vec4 uRearEntry[8];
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
        ${t==="petal"?`${eu}



        diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.44,.40,.23),.68*smoothstep(42.,110.,length(cameraPosition.xz-vEntryRest)));`:""}
        #include <alphatest_fragment>`),l.fragmentShader=lo+l.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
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
 diffuseColor.rgb *= sceneTurfLight(msh) * sceneTurfTint(msh); ${t==="blade"?"diffuseColor.rgb = sceneTurfSoft(diffuseColor.rgb, length(cameraPosition.xz - vEntryRest));":""} }`)),l.vertexShader=Ig+l.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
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
      }`)},(t==="blade"||t==="petal"&&s)&&(e.alphaToCoverage=!0),e.needsUpdate=!0}var Xs=Math.min(2,Math.max(1,Math.floor((navigator.hardwareConcurrency||4)/4)));No.useWorkers?.(Xs);var Gl=1,Ug=()=>{Gl++===0&&No.useWorkers?.(Xs);let e=!0;return()=>{e&&--Gl===0&&No.useWorkers?.(0),e=!1}},Wh=new MessageChannel,Fh=[];Wh.port1.onmessage=()=>Fh.shift()();var Vn=()=>new Promise(e=>{Fh.push(e),Wh.port2.postMessage(0)}),Vl=0,bn=async e=>{performance.now()-Vl<4||(e&&Vt(e),await Vn(),Vl=performance.now())},Be={t0:Eg};if(je){let e=(t,o,n)=>{let r=t[o];r&&(t[o]=function(...s){let a=performance.now();Be[n+"First"]||(Be[n+"First"]=a),Be[n+"N"]=(Be[n+"N"]||0)+1;let i=r.apply(this,s);return i&&i.then?i.then(d=>(Be[n+"Last"]=performance.now(),d)):i})};e(No,"decodeGltfBufferAsync","meshopt"),e(window,"createImageBitmap","bitmap")}var Na=new li().setMeshoptDecoder(No),js=Dl?new(await Dl).KTX2Loader().setWorkerLimit(Xs).setTranscoderPath(new URL("./basis/",location.href).href).detectSupport(ze):null;js&&(Na.setKTX2Loader(js),js.init());var pt=Ce.get("fish")!=="0"?xd({scene:ke,time:It.t,light:e=>Po(e,bt,it,Ot)}):null;pt&&uo.push(pt.group);var Ul=[],Ll=[],Pt=null,L0=await gh;gh=null;Vt({type:"stage",stage:"decoding"});Be.fetched=performance.now();var $g=je&&Ce.has("meadowrest")&&!Kl&&!t1,Nh=()=>Promise.all([hi({url:Sg,abs:hh,cache:"background"},()=>{}),$g?hi({url:Mg,abs:vh,cache:"background"},()=>{}):null]);async function sh([e,t],o){Be.meadowFetched=performance.now();let n={rest:t,twins:t?0:t1?hl:65536,workerUrl:new URL("./meadow-worker.js?v="+Io,import.meta.url).href,workers:o},r=Kl?Na:new li().register(s=>n.plugin=new h0(s,n));try{let s=await r.parseAsync(e,"./");return n.plugin&&(Be.meadowDecode=Math.round(n.plugin.ms)),Be.meadowParsed=performance.now(),s}finally{n.rest=null}}var M0,Oa=L0&&Nh();Oa&&Oa.catch(()=>{});L0&&Na.parse(L0,"./",async e=>{L0=null,Be.parsed=performance.now(),!Kl&&typeof Worker<"u"&&navigator.hardwareConcurrency>=4&&(navigator.deviceMemory||4)>=4&&!Ce.has("interior")&&!navigator.connection?.saveData&&(M0=Oa.then(c=>sh(c,1)),M0.catch(()=>{}),Oa=null),await bg,Vt({type:"stage",stage:"building",frac:0}),await Vn();let t=e.scene;e=null,ju(t,Ne,Ia);let o=t.getObjectByName(ue.nodes.house);o?.updateWorldMatrix(!0,!1);let n=o?.matrixWorld.clone().invert().elements,r={},s=new Map;{let c=[];t.traverse(E=>{E.isMesh&&E.userData.lodOf!==void 0&&c.push(E)});for(let E of c){let z=s.get(E.userData.lodOf)||{};z[E.userData.lodLevel]=E.geometry.index,s.set(E.userData.lodOf,z),E.removeFromParent()}c.length&&console.info(`phone levels: ${s.size} meshes baked in the file - no simplifier`)}let a=c=>{let E=c;for(;E.parent;)E=E.parent;return E},i=async c=>{if(!c.isMesh)return;let E=c.geometry.userData&&c.geometry.userData.quant;if(E&&!c.geometry.userData.dequantized){c.geometry.userData.dequantized=!0;let X=performance.now();for(let[Y,O]of Object.entries(E)){let j=performance.now(),q=Y==="POSITION"?"position":Y==="TEXCOORD_0"?"uv":Y.startsWith("TEXCOORD_")?"uv"+Y.slice(9):Y.toLowerCase(),P=c.geometry.attributes[q];if(!P)continue;let W=P.isInterleavedBufferAttribute?P.data.array:P.array;if(!(W instanceof Int16Array))continue;let G=P.itemSize,te=P.count,ae=new Float32Array(te*G),oe=P.isInterleavedBufferAttribute?P.data.stride:G,ie=P.isInterleavedBufferAttribute?P.offset:0,de=O.c,me=O.h.map(he=>he/32767);for(let he=0;he<te;he+=16384){he&&await bn();let xe=Math.min(te,he+16384);for(let ge=he,Me=ie+he*oe;ge<xe;ge++,Me+=oe)for(let Re=0;Re<G;Re++){let qe=W[Me+Re];ae[ge*G+Re]=de[Re]+me[Re]*(qe<-32767?-32767:qe)}}c.geometry.setAttribute(q,new Ee(ae,G)),je&&(Be.dequantDetail=Be.dequantDetail||[]).push([c.name,Y,+(performance.now()-j).toFixed(1),P.isInterleavedBufferAttribute?"IL":"BA"])}let J=c.material?.name;if(J===ue.materials.houseRoofBoards&&kd(c.geometry.attributes.position),J===ue.materials.houseRoofBoards&&(lm(c.geometry),cm(c.geometry)),(J===ue.materials.houseRoofBoards||J===ue.materials.houseRoofEdgeTrim||J?.startsWith(ue.prefixes.housePlaster))&&im(c.geometry.attributes.position),J?.startsWith(ue.prefixes.housePlaster)){let Y=Rm(c.geometry);je&&Y&&(Be.posts=Y),_m(c.geometry,Ee)}let N=performance.now();c.geometry.boundingBox=null,c.geometry.boundingSphere=null,c.geometry.attributes._tree_id||c.geometry.computeBoundingSphere(),je&&(Be.dequant=Be.dequant||[]).push([c.name,Math.round(performance.now()-X),"sphere",Math.round(performance.now()-N)])}if(c.material?.name?.endsWith(ue.substrings.oil)){if(!qn){c.visible=!1;return}c.geometry=c.material.name.includes(ue.substrings.leaf)?qn.leaf:qn.wood;for(let X=c;X&&X!==t;X=X.parent)X.position.set(0,0,0),X.quaternion.identity(),X.scale.set(1,1,1),X.updateMatrix();c.updateWorldMatrix(!0,!1)}if(c.name.includes(ue.substrings.clothes)){let X=c.geometry.attributes.normal;if(X&&!(X.array instanceof Float32Array)){let J=new Float32Array(X.count*3);for(let N=0;N<X.count;N++)for(let Y=0;Y<3;Y++)J[N*3+Y]=X.getComponent(N,Y);c.geometry.setAttribute("normal",new Ee(J,3))}}if(c.name.includes(ue.substrings.bench)){c.position.set(26.8,c.position.y,-2.3),c.updateWorldMatrix(!0,!1),c.geometry.dispose();let X=c.matrixWorld.elements,J=c.scale;c.geometry=bd(J,be,(N,Y)=>Ht(X[0]*N/J.x+X[8]*Y/J.z+X[12],X[2]*N/J.x+X[10]*Y/J.z+X[14])-X[13])}c.name.includes(ue.substrings.clothes)&&t2(c,Ht),c.material?.name===ue.materials.pier&&(c.geometry.dispose(),c.geometry=Jm(be)),c.material?.name===ue.materials.boat&&(c.geometry.dispose(),c.geometry=Um(be));let z=c.material,M=z&&(z.emissiveMap||z.map)||null;M&&(M.colorSpace=Lo,c.userData.uniformPlaster=!!z?.name?.startsWith(ue.prefixes.housePlaster),z?.name?.startsWith(ue.prefixes.housePart)&&(M.anisotropy=Math.min(8,ze.capabilities.getMaxAnisotropy()))),Eo.has("warp")&&z?.name?.startsWith(ue.prefixes.housePart)&&(c.userData.houseWarp=!0,c.updateWorldMatrix(!0,!1),c.geometry.boundingBox||c.geometry.computeBoundingBox(),Vs.union(c.geometry.boundingBox.clone().applyMatrix4(c.matrixWorld))),c.geometry.attributes.color_1&&(c.geometry.setAttribute("color",c.geometry.attributes.color_1),c.geometry.deleteAttribute("color_1"));let T=!!c.geometry.attributes.color,A=!!z?.name?.includes(ue.substrings.bark),C=!!z?.name?.includes(ue.substrings.leaf),B=!!z?.name?.endsWith(ue.substrings.oil)&&(A||C);B&&C&&(M=Ku());let L=Object.keys(ue.pictures).find(X=>M?.name===ue.pictures[X]);L&&(M=Yu(L),M.anisotropy=Math.min(8,ze.capabilities.getMaxAnisotropy()));let R=C,H=!R&&z&&z.name&&z.name.includes(ue.substrings.petal);if(c.name===ue.nodes.water){Ga=xp({renderer:ze,camera:Se,scene:ke,memoryTier:be,time:It.t,shadow:it,boatWaterline:dh,sun:bt,dev:je&&Ce.get("wdev")?Ce.get("wdev").split(","):[],ground:Jt,mirror:{MIRROR:Dh,MIRROR_KEEP:r1,LOD:P0,knobs:rt,applyBladeLod:ec,skip:Fo,leaf:Ua,holdFrame:()=>($l&1)===1,lods:Gn||Il}}),Go=Ga.mesh,Ir.setRipples(Ga.ripples),c.visible=!1,c.userData.replaced=!0;return}let _=new kt({map:M,vertexColors:R||A?T:T&&!M,side:Ze,fog:!0});_.name=z?.name||"",z?.name===ue.materials.pier&&e2(_,xr.level),z?.userData.tint&&_.color.setRGB(...z.userData.tint);let D=z?.name===ue.materials.housePaintRetint||z?.name===ue.materials.houseRearDoor;if((D||z?.name?.startsWith(ue.prefixes.houseWindow)&&c.geometry.attributes.position.count===4)&&(c.geometry.boundingBox||c.geometry.computeBoundingBox(),Ld(c.geometry.boundingBox,D)),(z?.name===ue.materials.boat||z?.name===ue.materials.rope)&&Xm(_,c,z.name===ue.materials.rope),!M&&!T&&z&&_.color.copy(z.emissive&&z.emissive.getHex()?z.emissive:z.color),(H||R)&&(c.renderOrder=1),R&&(c.userData.treeCards=!0),A&&(c.userData.treeBark=!0),R&&(_.alphaTest=.5,_.transparent=!1,M||console.warn("tree cards: no atlas texture in the GLB")),z?.name?.startsWith(ue.prefixes.houseWindow)){c.geometry.boundingBox||c.geometry.computeBoundingBox();let X=wu(c.geometry.boundingBox);c.geometry.attributes.position.count>4&&(_.polygonOffset=!0,_.polygonOffsetFactor=1,_.polygonOffsetUnits=0,c.renderOrder=.5),_.onBeforeCompile=J=>{J.uniforms.uWindowSky=bh,J.uniforms.uSkyShift=sn.shift,J.uniforms.uSkyNear=sn.near,J.uniforms.uVisibleSun=Ys,J.uniforms.uVisibleSunOn=Yl;let N=ji.materials[z.name]||{reflection:1,blur:1};J.uniforms.uGlazing={value:new Ae(N.reflection,N.blur)},J.uniforms.uRoomPaint=O0,J.uniforms.uDrape={value:X},J.uniforms.uRoomSettings={value:new Ae(N.interior||0,N.roomVariation||0)},J.uniforms.uBlindOpening={value:N.blindOpening||0},J.uniforms.uFrontDaylight={value:N.frontDaylight||0},J.uniforms.uRoomSun=bt,J.uniforms.uFrontGlazing={value:N.frontGlazing||0},J.uniforms.uSideCurtains={value:N.sideCurtains||0},J.uniforms.uGlazingLift={value:N.lift||0},J.vertexShader=`varying vec3 vGlassWorld; varying vec3 vGlassNormal; varying vec2 vGlassUv;
`+J.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
          vGlassWorld = (modelMatrix * vec4(position, 1.0)).xyz;
          vGlassNormal = inverseTransformDirection(normalize(normalMatrix * normal), viewMatrix);
          vGlassUv = uv;`),J.fragmentShader=V1+U1+$1+Su+`float wcNoise(vec2 p){ vec2 i=floor(p), f=fract(p); f=f*f*(3.-2.*f); float a=fract(sin(dot(i,vec2(12.9898,78.233)))*43758.5453), b=fract(sin(dot(i+vec2(1.,0.),vec2(12.9898,78.233)))*43758.5453), c=fract(sin(dot(i+vec2(0.,1.),vec2(12.9898,78.233)))*43758.5453), d=fract(sin(dot(i+vec2(1.,1.),vec2(12.9898,78.233)))*43758.5453); return mix(mix(a,b,f.x),mix(c,d,f.x),f.y); }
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
            ${bu}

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
          #include <opaque_fragment>`)},_.customProgramCacheKey=()=>"painted-window-glass-v368b"}c.userData.uniformPlaster&&am(_,Ne,jc,bt,it,lo,Ot);let F=!!z?.name?.startsWith(ue.prefixes.houseChimney),$=!!z?.name?.startsWith(ue.prefixes.houseFlashing);F&&(c.geometry.dispose(),c.geometry=Nd(be)),(F||$)&&qd(_,Ne,bt,it,lo,Ot,$);let Z=c.name.includes(ue.substrings.bench);Z&&Md(_,bt,it,lo,Ot);let K=!!z?.name?.startsWith(ue.prefixes.houseGarden);if(K&&Wi(_,bt,it,lo,Ot,null,z.name===ue.materials.doorStep),z?.name?.startsWith(ue.materials.houseSillFlowers)&&(c.visible=!1,c.userData.replaced=!0),c.material=_,c.userData.basic=_,c.userData.oilTree=B,c.userData.keepPainted=K||Z||F||$||c.userData.uniformPlaster||T&&!M||H||!B&&(A||C),Os.push(c),jd(c.name,z?.name)){if(c.castShadow=!(be&&(A||c.name.includes(ue.substrings.clothes))),c.receiveShadow=!0,be&&(A||c.name.includes(ue.substrings.clothes))&&Fo.push(c),be&&A&&(c.userData.lightenRatio=.1,c.userData.lightenError=.06),be&&c.name.includes(ue.substrings.clothes)&&(c.userData.lightenRatio=.3),c.name.includes(ue.substrings.house)?(th(c,Oo.pad,"house"),ho.addOccluder(c)):c.name.includes(ue.substrings.bench)&&th(c,Oo.pad),c.name.includes(ue.substrings.bench)){let X=new Q(1,0,0).transformDirection(c.matrixWorld),J=new Q(0,0,1).transformDirection(c.matrixWorld),N=c.geometry.boundingBox.getCenter(new Q).applyMatrix4(c.matrixWorld),Y=c.geometry.attributes.position,O=new Q,j=-1e9;for(let P=0;P<Y.count;P++)j=Math.max(j,O.fromBufferAttribute(Y,P).applyMatrix4(c.matrixWorld).y);let q=new Map;for(let P=0;P<Y.count;P++){if(O.fromBufferAttribute(Y,P).applyMatrix4(c.matrixWorld),O.y<j-.12)continue;let W=O.clone().sub(N).dot(X),G=Math.round(W/.05),te=q.get(G);(!te||O.y>te.y)&&q.set(G,{a:G*.05,y:O.y,f:O.clone().sub(N).dot(J)})}_l("setPerch",{c:N,along:X,front:J,bins:[...q.values()].sort((P,W)=>P.a-W.a)})}else c.name.includes(ue.substrings.clothes)&&_g(c,sp);c.name.includes(ue.substrings.bench)&&ho.addBench(c)}else c.receiveShadow=!0;if(B&&C&&(c.receiveShadow=!0),c.name===ue.nodes.meadow||c.parent?.name===ue.nodes.meadow){let ut=function(fe,Ue){let Ve=1/0,U=1/0,V=1/0,se=-1/0,ce=-1/0,le=-1/0;for(let ve=fe*3;ve<Ue*3;ve+=3){let ye=ct[ve],Ke=ct[ve+1],Fe=ct[ve+2];Ve=Math.min(Ve,ye),U=Math.min(U,Ke),V=Math.min(V,Fe),se=Math.max(se,ye),ce=Math.max(ce,Ke),le=Math.max(le,Fe)}return{min:[Ve,U,V],max:[se,ce,le]}},X=a(c).getObjectByName(ue.nodes.meadowTable),J=X&&(X.geometry||X.children[0]?.geometry);if(!J){console.warn("meadow repack: no WEB_meadow_table");return}let N=c.geometry,Y=N.userData||{};Vt({type:"stage",stage:"expanding"});let O=Y.patterns||[],j={root:J.attributes.position,col:J.attributes.color||null,ph:J.attributes._phase,cnt:J.attributes._count,pat:J.attributes._pattern},q=!!N.attributes.color,P=j.root.count,W=N.attributes.position.count,G=performance.now();X.updateWorldMatrix(!0,!1);let te=(X.geometry?X:X.children[0]).matrixWorld,ae=new Q,oe=Uint16Array.from({length:P},(fe,Ue)=>j.pat.getX(Ue)),ie=O.map(fe=>fe.join()===di),de=O.map(fe=>fe.length/3),me=O.map(fe=>fe.join()===di?Tf:fe),he=Sf(N,c.scale,n,Jt,pt?.footprint),xe=t1,{fileStart:ge,bph:Me,capacity:Re}=await op(j.cnt,j.ph,xe,bn),qe=new Int16Array(Re*4),Oe=q?null:new Uint8Array(Re*3),ro=new Uint16Array(Re),gt=0,Uo=O.map(fe=>P2(Math.max(...fe)+1,fe,di)),we=[],Ge=[],De=new Uint32Array(P+1),ct=new Float32Array(P*3);for(let fe=0;fe<P;fe++){(fe&16383)===0&&fe&&await bn({type:"stage",stage:"expanding",frac:.6*fe/P});let Ue=Math.round(j.root.getX(fe)*32767),Ve=Math.round(j.root.getY(fe)*32767),U=Math.round(j.root.getZ(fe)*32767);ae.set(Ue,Ve,U).divideScalar(32767).applyMatrix4(te),ct[fe*3]=ae.x,ct[fe*3+1]=ae.y,ct[fe*3+2]=ae.z;let V=ge[fe+1]-ge[fe],se=Me[fe];if(De[fe]=gt,Me[fe]=se===65535?0:se,xe&&Me[fe]>=hl)continue;let ce=he(ae.x,ae.y,ae.z,ge[fe],V,Me[fe]/65535),le=ce?V:xe?0:V&1;if(!le)continue;let ve=ce?wf(ae.x,ae.y,ae.z,n,Ht,N.attributes.position,ge[fe],c.scale):0;ce&&!Uo[oe[fe]]&&(ve-=F2(N.attributes.position,ge[fe],V,ae.y+ve-Ht(ae.x,ae.z),c.scale.y));let ye=Ve+Math.round(ve*(32767/te.elements[5]));ce&&Uo[oe[fe]]&&(we.push(gt),Ge.push(V),W2(N.attributes.position,ge[fe],V,ae.y,Ht(ae.x,ae.z),c.scale));let Ke=D2(ce,V===8&&ie[oe[fe]]);for(let Fe=0;Fe<le;Fe++){let Mt=(gt+Fe)*4;qe[Mt]=Ue,qe[Mt+1]=ye,qe[Mt+2]=U,qe[Mt+3]=Ke,ro[gt+Fe]=se}if(Oe){let Fe=Math.round(j.col.getX(fe)*255),Mt=Math.round(j.col.getY(fe)*255),vt=Math.round(j.col.getZ(fe)*255);for(let eo=0;eo<le;eo++)Oe[(gt+eo)*3]=Fe,Oe[(gt+eo)*3+1]=Mt,Oe[(gt+eo)*3+2]=vt}gt+=le}De[P]=gt,ge[P]!==W&&console.warn("meadow repack: vertex count mismatch",ge[P],W);let at=fe=>De[fe+1]>De[fe]&&qe[De[fe]*4+3]!==0;{let fe=new Q,Ue=new xo,Ve=new Q;te.decompose(fe,Ue,Ve),Math.abs(Ue.w)<.9999&&console.warn("meadow repack: the table node is rotated; roots will be off"),W0.c.value.copy(fe),W0.h.value.copy(Ve)}N.attributes._height&&!N.attributes._height4&&(N.setAttribute("_height4",N.attributes._height),N.deleteAttribute("_height"));let ht={},Ct=fe=>{let Ue=fe.isInterleavedBufferAttribute?fe.data.array:fe.array,Ve=fe.itemSize,U=fe.isInterleavedBufferAttribute?fe.data.stride:Ve,V=fe.isInterleavedBufferAttribute?fe.offset:0,se=new Ue.constructor(gt*Ve);for(let ce=0;ce<P;ce++){let le=De[ce+1]-De[ce];if(!le)continue;let ve=De[ce]*Ve,ye=ge[ce]*U+V;for(let Ke=0;Ke<le;Ke++,ve+=Ve,ye+=U)for(let Fe=0;Fe<Ve;Fe++)se[ve+Fe]=Ue[ye+Fe]}return new Ee(se,Ve,fe.normalized)},St=await np(N.attributes,De,ge,bn,!xe);if(St){ht.position=St.position,N2(St.position.array,we,Ge);for(let fe=0;fe<P;fe+=32768)O2(St.position.array,qe,De[fe],De[Math.min(P,fe+32768)]),await bn()}else for(let[fe,Ue]of Object.entries(N.attributes))ht[fe]=gt<W?Ct(Ue):Ue;xe&&await bn(),ht._root3q=new Ee(qe.subarray(0,gt*4),4,!0),ht._phase=new Ee(ro.subarray(0,gt),1,!0),Oe&&(ht.color=new Ee(Oe.subarray(0,gt*3),3,!0));let Ye=(fe,Ue,Ve)=>fe.isInterleavedBufferAttribute?new Qa(fe.data,fe.itemSize,fe.offset+Ue*fe.data.stride,fe.normalized):new Ee(fe.array.subarray(Ue*fe.itemSize,Ve*fe.itemSize),fe.itemSize,fe.normalized),Wt=J.userData||{},Xt=o2(ht,De,c.scale,te,Hh.value,rt),Rt=Wt.bladeChunks&&Wt.bladeChunks.length?Wt.bladeChunks:[{bladeStart:0,bladeCount:P}],nt=[];for(let fe=0;fe<Rt.length;fe++){let Ue=Rt[fe],Ve=Ue.bladeStart+Ue.bladeCount,{min:U,max:V}=ut(Ue.bladeStart,Ve),se=Ue.max?[0,1,2].map(ye=>Math.max(Ue.max[ye]-V[ye],U[ye]-Ue.min[ye],0)):[1,1,1],ce=Math.ceil(Ue.bladeCount/4),le=xe?De:ge,ve=Ue.bladeStart;for(;ve<Ve;){let ye=ve,Ke=0;for(;ye<Ve&&ye-ve<ce;){let Xe=le[ye+1]-le[ye];if(Ke+Xe>65535)break;Ke+=Xe,ye++}ye===ve&&(ye=ve+1);let Fe=1048576,Mt=Xt(ve,ye),{tileOf:vt}=Mt,eo=new Float64Array(ye-ve),qt=0,ln=0,Qs=0;for(let Xe=ve;Xe<ye;Xe++)at(Xe)&&(eo[qt++]=(vt[Xe-ve]*65536+Me[Xe])*Fe+(Xe-ve),ln+=de[oe[Xe]]||0,Qs+=me[oe[Xe]]?.length||0);eo.subarray(0,qt).sort();let ja=new Uint16Array(ln*3+Qs),fn=new Float32Array(qt),Pe=new Uint32Array(qt),yt=new Uint32Array(qt),Yt=ln*3,Bt=De[ve],Dt=De[ye],jo=0,So=0,un=Yt;Mt.first=new Uint32Array(Mt.groups[0].length+1).fill(qt),delete Mt.tileOf;for(let Xe=0;Xe<qt;Xe++){let Ao=ve+eo[Xe]%Fe,Ko=Me[Ao];for(;So<=vt[Ao-ve];)Mt.first[So++]=Xe;let Sn=O[oe[Ao]],jr=De[Ao]-Bt;for(let Xo=0;Xo<Sn.length;Xo++)ja[jo++]=jr+Sn[Xo];fn[Xe]=Math.fround(Ko/65535),Pe[Xe]=jo;let Ka=me[oe[Ao]];for(let Xo=0;Xo<Ka.length;Xo++)ja[un++]=jr+Ka[Xo];yt[Xe]=un}let{min:$r,max:Js}=ut(ve,ye);for(let Xe=0;Xe<3;Xe++)$r[Xe]-=se[Xe],Js[Xe]+=se[Xe];nt.push({vA:Bt,vB:Dt,index:ja,min:$r,max:Js,lodR1:fn,lodEnd:Pe,slimEnd:yt,whole:Yt,cells:Mt}),ve=ye}await bn({type:"stage",stage:"expanding",frac:.6+.4*(fe+1)/Rt.length})}X.removeFromParent(),J.dispose(),Be.meadow=performance.now(),console.info(`meadow repack: ${P} blades, ${gt+" of "+W+(xe?" verts (phone: half the blades)":" verts")}, ${O.length} patterns, ${nt.length} sub-chunks (uint16) expanded in ${(performance.now()-G).toFixed(0)} ms`),c.updateWorldMatrix(!0,!1);let vo=new Q;c.matrixWorld.decompose(new Q,new xo,vo),_.vertexColors=!0,_.needsUpdate=!0,Pa(_,"blade",!0,vo.toArray(),!0,!0,!0);let $o=[];nt.forEach((fe,Ue)=>{let Ve=new Je;for(let[se,ce]of Object.entries(ht))Ve.setAttribute(se,Ye(ce,fe.vA,fe.vB));St&&St.paint(Ve,fe.vA,fe.vB),Ve.setIndex(new Ee(fe.index,1)),fe.index=null;let U=new dt;U.min.set(...fe.min).divide(c.scale),U.max.set(...fe.max).divide(c.scale),Ve.boundingBox=U,Ve.boundingSphere=U.getBoundingSphere(new Mo),Ve.userData=N.userData;let V;Ue===0?(V=c,c.geometry=Ve):(V=new Le(Ve,c.material),V.name=c.name+"_c"+Ue,V.userData=c.userData,V.castShadow=c.castShadow,V.receiveShadow=c.receiveShadow,c.parent.add(V),V.position.copy(c.position),V.quaternion.copy(c.quaternion),V.scale.copy(c.scale),Os.push(V)),$o.push(V),or.push({mesh:V,c:fe})}),N.dispose(),console.info(`blades: ${$o.length} frustum-culled sub-chunks`),c.userData.keepPainted=!0,c.userData.shadowRole={material:z?.name,cast:!1,receive:!0,response:"meadow"};return}if(c.name===ue.nodes.meadowTable||c.parent?.name===ue.nodes.meadowTable){c.visible=!1;return}if(H){c.updateWorldMatrix(!0,!1);let X=new Q;c.matrixWorld.decompose(new Q,new xo,X);let J=await Jf(c,bn);if(J){if(_.map=null,_.transparent=!1,Pa(_,"petal",!0,X.toArray(),!1,!0),A0){let Y=c.geometry.attributes._flower_root;A0.attach(c,O=>{let j=Math.sin(Y.getX(O)*12.9898+Y.getZ(O)*78.233)*43758.5453;return j-Math.floor(j)})}c.castShadow=!1;let N=Qf(c,J,!!A0);N&&(Us.push(N),Os.push(...N.meshes)),be&&Fo.push(c,...N?.meshes||[])}else _.alphaTest=.5,_.forceSinglePass=!0}else if(c.parent&&c.parent.name===ue.nodes.island&&M&&!H){if(Jt){let X=Mf(c,n,Ur.island,xr.level.value);Po(X.material,bt,it,Ot,{leafy:!0,low:!0}),ke.add(X),uo.push(X)}pt&&pt.sampleGround(c),Oo.grid||setTimeout(()=>{Oo.grid||Rg(c)},1500)}else if(c.name===ue.nodes.tree||A){Kt.init(qn.box),Ul.push(c),Oo.trunk={x:ts[0]+.2,z:ts[2]+.03,r:ip,top:Kt.base+.55*Kt.height};let X=j0(c.geometry);Pa(_,"tree",!1,[1,1,1],!1,!1,!1,X);let J=new Za({depthPacking:Xa,side:Ze});Pa(J,"tree",!1,[1,1,1],!1,!1,!1,X),J.customProgramCacheKey=()=>"wood-depth-v755";{let N=_.onBeforeCompile;_.onBeforeCompile=Y=>{N(Y),Y.uniforms.uBarkFlat=Fg,Y.vertexShader=Bg+Y.vertexShader.replace("#include <project_vertex>",Dg+"#include <project_vertex>"),Y.fragmentShader=`#define HAS_GIRTH
uniform vec3 uBarkFlat; varying float vGirth;
`+Y.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
 diffuseColor.rgb = mix(uBarkFlat, diffuseColor.rgb, smoothstep(0.012, 0.035, vGirth));`)}}c.customDepthMaterial=J}else if(R){Ul.push(c);let X=j0(c.geometry);Pa(_,"tree",es(c.geometry,"_leaf_pivot"),[1,1,1],!1,!1,!1,X),B&&C&&Pg(M);let J=_.onBeforeCompile;if(_.onBeforeCompile=N=>{if(J&&J(N),B){N.uniforms.uOilSun=bt,N.uniforms.uOilLive=Ot,N.uniforms.uCanopyC=S0.centers,N.uniforms.uCanopyR=S0.radii,N.uniforms.uCanopyRight=S0.right,N.uniforms.uCanopyDepth=S0.depth;let Y=`uniform vec3 uCanopyC[6]; uniform vec3 uCanopyR[6];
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
            `,O=be?`#define SHADE_AT_POINTS
varying vec3 vCanopy;
`:"",j=`uniform vec3 uOilSun; uniform float uOilLive;
`+(O&&O+Y+ws),q=es(c.geometry,"_leaf_seed");N.vertexShader=j+`varying vec3 vOilNormal, vLeafRest; varying vec3 vOilPosition; varying float vSunSide; varying float vLeafSeed, vClump, vCrest;
`+N.vertexShader.replace("#include <defaultnormal_vertex>",`#include <defaultnormal_vertex>
 vOilNormal = inverseTransformDirection(normalize(transformedNormal), viewMatrix);`).replace("#include <project_vertex>",`vLeafRest=position;
             vOilPosition = (modelMatrix * vec4(transformed,1.0)).xyz;




             vSunSide = dot(normalize(${es(c.geometry,"_leaf_pivot")?"_leaf_pivot":"vOilPosition"} - vec3(uTreeC.x, uTreeBase + 0.72 * uTreeH, uTreeC.y)), normalize(normalize(mix(vec3(.840,.242,.485),uOilSun,uOilLive)) + vec3(0.0, 0.8, 0.0)));
             vLeafSeed = ${q?"_leaf_seed":"0.5"};
             vClump = treeRow(4).w;
             vCrest = treeGust(_leaf_pivot,0.);
             ${O&&`{ vec3 sunDir=normalize(mix(vec3(.840,.242,.485),uOilSun,uOilLive)), through=normalize(vOilPosition-cameraPosition);
               vCanopy=vec3(0.,dot(through,sunDir)>.2?crownThin(vOilPosition,through):0.,0.); vShade=1.;
               if(distance(vOilPosition,cameraPosition)<80.){ vCanopy.x=pow(canopyTransmission(vOilPosition,sunDir),.7); vCanopy.z=canopySkin(vOilPosition); vShade=pointShadeFast(vShCoord.xyz/vShCoord.w); }
             }`}
             #include <project_vertex>`),N.fragmentShader=lo+(O&&O+`varying float vShade;
`||Y)+Zu+`const float NEAR_LEVEL=${(be?vc.phone:vc.full).toFixed(3)}; uniform vec3 uOilSun; uniform float uOilLive; varying vec3 vOilNormal, vLeafRest; varying vec3 vOilPosition; varying float vSunSide; varying float vLeafSeed, vClump, vCrest;
            `+N.fragmentShader.replace("#include <map_fragment>",nh).replace("#include <opaque_fragment>",`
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
              #include <opaque_fragment>`)}N.fragmentShader=N.fragmentShader.replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
#ifdef USE_COLOR
  totalEmissiveRadiance *= vColor.rgb;
#endif`)},B){let N=new Za({depthPacking:Xa,map:M,alphaTest:.5,side:Ze});Pa(N,"tree",es(c.geometry,"_leaf_pivot"),[1,1,1],!1,!1,!1,X);let Y=N.onBeforeCompile;N.onBeforeCompile=O=>{Y(O),O.fragmentShader=O.fragmentShader.replace("#include <map_fragment>",nh)},N.customProgramCacheKey=()=>"leaf-depth-v223-"+c.name,c.customDepthMaterial=N}_.customProgramCacheKey=()=>"treecards-"+c.name,console.log(`tree cards: ${c.geometry.attributes.position.count} verts, tint ${T?"COLOR_0":"none"}, canopy ${Kt.height.toFixed(1)} m x ${Kt.uWidth.value.toFixed(1)} m`)}else c.name.includes(ue.substrings.clothes)&&(c.userData.shadowDynamic=!0,fu(_),st.pending=c);let ne=T&&!M&&!K&&!(z?.name||"").startsWith(ue.prefixes.housePart)||H,ee=c.userData.uniformPlaster||F||$||Z||K||R||ne;be&&c.parent?.name===ue.nodes.island&&(_.defines={..._.defines,EASED:1}),ee||Po(_,bt,it,Ot,{wind:c.name===ue.nodes.tree||A,turf:c.parent?.name===ue.nodes.island,glass:!!z?.name?.startsWith(ue.prefixes.houseWindow),roof:z?.name===ue.materials.roofPaint1||z?.name===ue.materials.roofPaint2,bark:A,soft:c.name.includes(ue.substrings.clothes),stiff:be&&c.name.includes(ue.substrings.clothes),skim:z?.name===ue.materials.boat||z?.name===ue.materials.pier,trim:z?.name===ue.materials.houseRoofEdgeTrim,houseCentre:new Q(...jc.center),ground:c.parent?.name===ue.nodes.island?Jt:null,bank:{level:xr.level,time:It.t}}),c.userData.keepPainted=!0,c.userData.shadowRole={material:z?.name,cast:c.castShadow,receive:c.receiveShadow,response:R?"translucent canopy":ne?"meadow":ee?"authored sun/fill":"shared sun/fill"};let I=c.geometry.userData.lod&&s.get(c.geometry.userData.lod.id),re=c.userData.uniformPlaster?"walls":z?.name===ue.materials.roofPaint1?"roof":null;if(re){r[re]=c;let X=c.geometry.attributes.position;for(let J of new Set([c.geometry.index,I?.near,I?.far]))J?.array&&Wf(J.array,N=>X.getZ(N)+3.52)}Pf(r.roof,r.walls),z?.name===ue.materials.ground&&_.side===Ze&&(_.side=c1,_.shadowSide=Ze,Ff(c,_,Ne)),I&&Gn?I.near?c.userData.lodPending={near:I.near,far:I.far||null}:I.far&&(c.userData.lod={near:c.geometry.index,far:I.far,on:"near"},Gn.add(c)):wn&&!I&&!ne&&!R&&!H&&c.geometry.index&&c.geometry.index.count>=El*3&&wn.push(c),Nr&&!ne&&!R&&!H&&c.geometry.index&&c.geometry.index.count>=El*3&&Nr.push(c)},d=await Lh;d&&await No.ready,qn=d&&af(rf(No,d),{keep:be?Ua.keep:1,phone:be});let u=[];t.traverse(c=>{c.isMesh&&u.push(c)});let h=[],l=performance.now();for(let c=0;c<u.length;c++){let E=u[c];performance.now()-l>4&&(Vt({type:"stage",stage:"building",frac:c/u.length}),await Vn(),l=performance.now()),Vl=performance.now();let z=performance.now();await i(E),je&&h.push([E.name,Math.round(performance.now()-z)])}je&&(Be.visits=h.sort((c,E)=>E[1]-c[1]).slice(0,8)),Be.visited=performance.now(),ke.add(t),uo.push(t),_e.doors=(()=>{let c=t.getObjectByName(ue.nodes.house);return c?Zn.map(E=>c.localToWorld(new Q(...E.at))):[]})(),o&&(_e.view=Wp(o,xt)),_e.door=_e.doors[0]||null;{let c=t.getObjectByName(ue.nodes.house);if(c){c.updateWorldMatrix(!0,!1);let E=c.matrixWorld.clone().invert(),z=new Q;Ir.setKeepOut((M,T)=>(z.set(M,c.matrixWorld.elements[13],T).applyMatrix4(E),z.x>-5.3&&z.x<8.32&&z.z>-8.18&&z.z<1.16))}}let m,p=!1;_e.prefetch=()=>{if(p||Ce.has("capture")||!window.caches||document.hidden||navigator.connection?.saveData)return;p=!0;let c=Xf(Is);m=caches.open("isola-world").then(async E=>{if(await E.match(c))return null;let z=await fetch(c,{priority:"low"});if(!z.ok)return null;let M=0,T=Is?1972072:1909312,C=await(z.body&&typeof TransformStream=="function"?new Response(z.body.pipeThrough(new TransformStream({transform(B,L){M+=B.byteLength,_e.state==="loading"&&(_e.progress=Math.max(_e.progress||0,.55*Math.min(M/T,1))),L.enqueue(B)}}))):z).blob();return C.size!==(Is?1972072:1909312)?null:(E.put(c,new Response(C)).catch(()=>{}),C)}).catch(()=>null),m.then(()=>setTimeout(()=>{m=null},15e3))},_e.load=async()=>{if(_e.state!=="idle"||Ce.has("nohouse"))return;_e.state="loading",_e.t0=performance.now();let c=_e.T={};_e.progress=0;let E=m;m=null;let z,M=Na;try{if(z=Ug(),Is){let A=new(await xh()).KTX2Loader().setWorkerLimit(Xs).setTranscoderPath(new URL("./basis/",location.href).href).detectSupport(ze);M=new li().setMeshoptDecoder(No).setKTX2Loader(A)}let{loadInterior:T}=await import("./interior-YNN4RTTZ.js");await T({approaching:E,yieldTask:Vn,THREE:Ne,scene:ke,loader:M,phone:Is,still:Qt,levelsWorker:Ce.has("nolevels")?null:new URL("./simplify-worker.js?v="+Io,import.meta.url).href,onProgress:A=>{_e.T===c&&_e.state==="loading"&&(_e.progress=Math.max(_e.progress,A))},root:t,collide:Oo,memoryTier:be,marks:c,lookat:Ql,pose:Ce.get("interior"),renderer:ze,camera:Se,fly:po,clipAlso:[ue.nodes.meadow,ue.nodes.island],roof:{box:Vs,names:ue}}),_e.state="ready",window.INTERIOR_READY=!0,console.info(`house: in ${Math.round(performance.now()-_e.t0)} ms`),_e.pending&&(Mn().show("100%",null),window.HOUSE_WALK.enter())}catch(T){_e.state="failed",Mn().hide(),console.error("the house failed to load",T)}finally{_e.pending&&(_e.pending=!1,qo.releaseMovement()),z?.(),M!==Na&&M.ktx2Loader.dispose()}},(Ce.has("interior")||je&&Ce.has("scroll"))&&_e.load();let f=()=>{--Gl===0&&No.useWorkers?.(0),js&&js.dispose()},x=async()=>{let c=z=>Vt({type:"stage",stage:"warming",frac:z}),E;for(let z=0;z<2;z++)try{c(.035),E=await(M0||(Oa||Nh()).then(M=>sh(M,Xs)));break}catch(M){console.warn("meadow load",M),await Promise.allSettled([vi(hh),vi(vh)])}finally{M0=Oa=null}if(f(),!E){R2("The meadow could not load.");return}{c(.09);let z=E.scene;E=null,z.userData.terrainProfile!==Ia.version&&console.warn("meadow: terrain profile "+z.userData.terrainProfile+" vs the core's "+Ia.version);let M=[];z.traverse(T=>{T.isMesh&&M.push(T)});for(let T of M)await bn(),await i(T);if(c(.19),pt&&pt.clearMeadow(z,Af),ra(z,new Set),or.length&&!Ce.has("capture")){z.updateMatrixWorld(!0);let T=or[0].mesh,A=Lf().filter(C=>C!==T.material).map(C=>Of(T,C));await tc(Ne,ze,ke,z,A,"meadow",null,C=>c(.19+.19*C)).catch(C=>console.warn("meadow staging",C))}ke.add(z),uo.push(z),Be.meadowReady=performance.now(),Zf().then(T=>{T&&console.info(`cache: ${T} old world file${T>1?"s":""} removed`)})}};{let c=null,E=null;if(t.traverse(M=>{M.isMesh&&M.userData.treeBark&&(c=M),M.isMesh&&M.userData.treeCards&&(E=M)}),E&&qn){let M=ef(E.geometry,"_leaf_seed");Ua.attach(E,T=>M.getX(T),!0)}c&&qn&&(c.userData.lod={near:c.geometry.index,far:qn.far,on:"near"},vr.add(c));let z=c&&await Wg;if(z&&(await No.ready,rh=nf(c,of(No,z),be)),c&&!c.castShadow){let M=xu(c.geometry.attributes.position,[31.38,tf+.5,-3.01],10.5);M&&(ke.add(M),Fo.push(M))}}Be.twigs=performance.now(),await Vn();let v=J1(t,ue);if(v){if(Eo.has("warp"))for(let c of v.spots)c.add(Ph(c,Vs));_l("setRoof",v.spots,v.yaw)}t.traverse(c=>{c.isMesh&&c.material?.name===ue.materials.chimneyFlue&&c.material.color.setHex(1971729)});{let c=t.getObjectByName(ue.nodes.house),E=null;if(t.traverse(z=>{z.isMesh&&z.material?.name===ue.materials.doorStep&&(E=z)}),c){c.updateWorldMatrix(!0,!1);let z,M,T=[];c.traverse(K=>{K.material?.name?.startsWith(ue.prefixes.houseWindow)&&K.geometry.attributes.position.count===4&&T.push(K),K.material?.name===ue.materials.houseRearDoor&&(z=K),K.material?.name===ue.materials.housePaintRetint&&(M=K)}),f2(t,ue,c);let A=iu(),C=b0=cu(),B=new Kr().setFromMatrix4(c.matrixWorld).invert();for(let K of[A,C])Wi(K.material,bt,it,lo,Ot,null,K===C),K.userData.houseWarp=!0,K.castShadow=!0,K.userData.keepPainted=!0,c.add(K),vr.add(K);A.userData.seenThrough=()=>!!window.HOUSE_WALK?.ajar,A.geometry.boundingSphere.radius+=.09,A.customDepthMaterial=new Za({depthPacking:Xa,side:Ze});for(let K of[A.material,A.customDepthMaterial])Ad(K,jt,It.t,B);let L=K=>Po(K,bt,it,Ot);fm(Ne,L,c,T,!0);{let K=c.getObjectByName("window_beads");K&&Qi(K.geometry)}[M,z].forEach((K,ne)=>{if(K)for(let ee of ym(K,Zn[ne],L,c))ql?.add(ee)});let{w:R,d:H}=kn,_=c.localToWorld(new Q(kn.x,0,kn.z)),D=new Q(1,0,0).transformDirection(c.matrixWorld),F=new Q(0,0,1).transformDirection(c.matrixWorld),$=new Ae(D.x,D.z).normalize();rn.c.value.set(_.x,_.z,$.x,$.y),rn.half.value.set(R/2+.06,H/2+.06),Jt&&(Jt.uniforms.uStoneFrame.value.copy(rn.c.value),Jt.uniforms.uStoneHalf.value.set(R/2,H/2));let Z=c.localToWorld(new Q((xt.x[0]+xt.x[1])/2,0,(xt.z[0]+xt.z[1])/2));if(rn.hc.value.set(Z.x,Z.z,$.x,$.y),rn.hh.value.set((xt.x[1]-xt.x[0])/2-.42,(xt.z[1]-xt.z[0])/2-.42),Jt&&(Jt.uniforms.uHomeFrame.value.copy(rn.hc.value),Jt.uniforms.uHomeHalf.value.copy(rn.hh.value)),E){E.updateWorldMatrix(!0,!1);let K=E.geometry.index?E.geometry.toNonIndexed():E.geometry.clone(),ne=c.matrixWorld.clone().invert().multiply(E.matrixWorld),ee=K.attributes.position,I=new Q,re=new Q,X=[],J=-1e9,N=1e9;for(let O=0;O<ee.count;O+=3){if([0,1,2].every(W=>(I.fromBufferAttribute(ee,O+W).applyMatrix4(ne),ac.old(I.x,I.y,I.z))))continue;let j=0,q=0;for(let W=0;W<3;W++)I.fromBufferAttribute(ee,O+W).applyMatrix4(ne),j+=I.x/3,q+=I.z/3;if(!(j>1.3&&j<3.16&&q>.62&&q<1.56)){X.push(O);continue}for(let W=0;W<3;W++)re.fromBufferAttribute(ee,O+W).applyMatrix4(E.matrixWorld),J=Math.max(J,re.y),N=Math.min(N,re.y)}if(J>-1e8){let O=new Je;for(let[G,te]of Object.entries(K.attributes)){let ae=new te.array.constructor(X.length*3*te.itemSize);X.forEach((oe,ie)=>ae.set(te.array.subarray(oe*te.itemSize,(oe+3)*te.itemSize),ie*3*te.itemSize)),O.setAttribute(G,new Ee(ae,te.itemSize,te.normalized))}E.geometry.dispose(),E.geometry=O,N-=.23;let j=J-N,q=Td(R,j,H);q.applyMatrix4(new We().makeBasis(D,new Q(0,1,0),F).setPosition(_.x,N+j/2,_.z)),q.applyMatrix4(E.matrixWorld.clone().invert());let P=E.material.clone();Wi(P,bt,it,lo,Ot),_d(P);let W=new Le(q,P);W.name="IQ_door_step_stone",W.castShadow=E.castShadow,W.receiveShadow=E.receiveShadow,W.userData={...E.userData},W.position.copy(E.position),W.quaternion.copy(E.quaternion),W.scale.copy(E.scale),E.parent.add(W)}let Y=Zn.find(O=>O.tint&&O.frame===ue.materials.doorStep);if(Y){let O=E.geometry.index?E.geometry.toNonIndexed():E.geometry,j=O.attributes.position,q=c.matrixWorld.clone().invert().multiply(E.matrixWorld),P=new Q,W=[],G=[];for(let te=0;te<j.count;te+=3){let ae=0,oe=0,ie=0,de=1e9;for(let he=0;he<3;he++)P.fromBufferAttribute(j,te+he).applyMatrix4(q),ae+=P.x/3,oe+=P.y/3,ie+=P.z/3,de=Math.min(de,P.y);(ae>Y.x[0]-.08&&ae<Y.x[1]+.08&&ie>Y.hinge[1]-.105&&ie<Y.hinge[1]+.035&&de>Y.y[0]-.025&&oe>Y.y[0]+.01?G:W).push(te)}if(G.length){let te=me=>{let he=new Je;for(let[xe,ge]of Object.entries(O.attributes)){let Me=new ge.array.constructor(me.length*3*ge.itemSize);me.forEach((Re,qe)=>Me.set(ge.array.subarray(Re*ge.itemSize,(Re+3)*ge.itemSize),qe*3*ge.itemSize)),he.setAttribute(xe,new Ee(Me,ge.itemSize,ge.normalized))}return he},ae=te(W),oe=te(G);for(let me of[ae,oe])me.computeBoundingSphere(),me.computeBoundingBox();O!==E.geometry&&O.dispose(),E.geometry.dispose(),E.geometry=ae;let ie=E.material.clone();ie.onBeforeCompile=E.material.onBeforeCompile,ie.customProgramCacheKey=E.material.customProgramCacheKey,ie.color.multiply(new Qe(...Y.tint)),ie.name=E.material.name+"_frame";let de=new Le(oe,ie);de.name="IQ_rear_door_frame",de.castShadow=E.castShadow,de.receiveShadow=E.receiveShadow,de.userData={...E.userData},de.position.copy(E.position),de.quaternion.copy(E.quaternion),de.scale.copy(E.scale),E.parent.add(de),Qi(oe)}}Qi(E.geometry)}}}je&&console.info("shadow audit "+JSON.stringify(Os.map(c=>({name:c.name,...c.userData.shadowRole,movingDepth:!!c.customDepthMaterial}))));{let c=t.getObjectByName(ue.nodes.island),E=new dt().setFromObject(c||t);jt.init(E)}if(window.S=ke,window.RENDERER=ze,window.CAM=Se,window.CTRL=Zl,window.PHYS={Wind:Va,Grass:jt,Tree:Kt,Cloth:st,Part:C0},Gh(!0),Be.halve0=performance.now(),be){let c=[];oc(ke,E=>c.push(E),Gr);for(let E of c)pi(E,1024)&&await bn()}Be.halve=performance.now();let k=wn&&wn.length?jp(ke,wn):[],b=Nr&&Nr.length?Xp(Nr):null,g=c=>!!c.material?.name?.includes(ue.substrings.bark),y=c=>!!c.userData.sashRanges||(c.name===ue.nodes.island||c.parent?.name===ue.nodes.island)&&!c.userData.lod?.far||!!c.geometry.attributes._leaf_pivot||!!c.geometry.attributes._root3q||c===st.mesh||c===st.pending;if(Gn&&$n&&!Ce.has("fulldetail")){qs=kl(Tl(ke,1500,y));for(let{o:c}of qs)(g(c)||c.name===ue.nodes.island||c.parent?.name===ue.nodes.island)&&(c.userData.keepThin=0)}Nl=Bf(Os,ue),Ol=[...Nl,...Us.flatMap(c=>c.meshes).map(c=>({mesh:c,drift:.95}))],b0&&(b0.geometry.computeBoundingBox(),Ol.push({mesh:b0,drift:.35}));{let c=t.getObjectByName(ue.nodes.house);c&&(c.updateWorldMatrix(!0,!1),$s=rs(c.matrixWorld))}ke.traverse(c=>{let E=Cs(c,ue);E&&Qt.add(c,E)});let w=ra(ke,new Set([(st.mesh||st.pending)&&(st.mesh||st.pending).geometry,...k.map(c=>c.geometry)]));if(console.info(`memory: ${(w/1048576).toFixed(0)} MB of CPU geometry copies released after upload`),Be.release=performance.now(),Eo.has("warp")){let c=Vs,E={uHB0:{value:c.min.clone()},uHB1:{value:c.max.clone()}},z=T=>{Object.assign(T.uniforms,E);let A=/uniform mat4 uShMatrix/.test(T.vertexShader)&&/vShCoord\s*=/.test(T.vertexShader);T.vertexShader=`uniform vec3 uHB0, uHB1;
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
          #include <project_vertex>`)},M=T=>{if(T.userData.warped)return;T.userData.warped=!0;let A=T.onBeforeCompile,C=T.customProgramCacheKey.bind(T);T.onBeforeCompile=(B,L)=>{A&&A(B,L),z(B)},T.customProgramCacheKey=()=>C()+"-warp",T.needsUpdate=!0};ke.traverse(T=>{if(!(!T.isMesh||!T.userData.houseWarp)){for(let A of Array.isArray(T.material)?T.material:[T.material])M(A);T.castShadow&&(T.customDepthMaterial?M(T.customDepthMaterial):(T.customDepthMaterial=new Za({depthPacking:Xa}),M(T.customDepthMaterial),T.userData.shadowStatic=!0))}})}let S=rh;if(S&&(ke.add(S),uo.push(S),Qt.add(S,1),vr.add(S)),Jt&&Eo.has("grass")){let c=Xd(Ht,jt,n,pt?.footprint,Ur.island);Po(c.material,bt,it,Ot,{leafy:!0}),ke.add(c),uo.push(c),Qt.add(c,Cs(c,ue));{let M=Zd(Ht,jt,(T,A,C)=>na(T,A,n,pt?.footprint)<C,be);Po(M.material,bt,it,Ot,{turf:!0}),ke.add(M),uo.push(M),Qt.add(M,.2),Fo.push(M)}if(Ce.get("turf")!=="0"){let M=Jt.uniforms.uGroundBox.value;Fa=B2(be?"phone":"desk",{...Jt.uniforms,...C0.uniforms,uGardenBrush:Zo(),uTurfSun:bt,uWt:It.t,uWindMean:It.spd,uGustDir:It.gust,uGrassLean:jt.uLean,uGrassFlut:jt.uFlut,uGrassTex:jt.uTex,uGrassMin:jt.uMin,uGrassSize:jt.uSize,uShMatrix:it.matrix,uShMap:it.map,uShSize:it.size,uShOn:it.on,uShLite:it.lite},C2(M,Ht,(T,A)=>na(T,A,n,pt?.footprint)),M),ke.add(Fa.group),uo.push(Fa.group),je&&(window.TURF=Fa)}let E=n&&Jd(Ht,jt,n,be,!0,N1.map(M=>M.foot));E&&(Po(E.material,bt,it,Ot,{turf:!0}),ke.add(E),uo.push(E),R0.add(E),Qt.add(E,Cs(E,ue)));let z=pt&&om((M,T)=>pt?.ground(M,T)??Ht(M,T),jt,be);z&&(Po(z.material,bt,it,Ot,{turf:!0}),ke.add(z),uo.push(z),R0.add(z),Qt.add(z,Cs(z,ue)),be&&Fo.push(z));{let M=Tm(Ht,xr.level.value,(T,A,C)=>na(T,A,n,pt?.footprint)<C,be,pt?.SEAT);Po(M.material,bt,it,Ot),ke.add(M),uo.push(M),Qt.add(M,.05),be&&Fo.push(M)}{let M=qu(Ht,{level:xr.level,time:It.t},be);Po(M.material,bt,it,Ot,{leafy:!0}),ke.add(M),uo.push(M),M.userData.lod={near:M.geometry.index,far:new Ee(new M.geometry.index.array.constructor(0),1),on:"near"},_0.add(M),Fo.push(M);let T=Gu(Ht,{level:xr.level},be);T.userData.lod={near:T.geometry.index,far:M.userData.lod.far,on:"near"},ke.add(T),uo.push(T),_0.add(T),Fo.push(T)}}(async()=>{Vt({type:"stage",stage:"warming"});let c=Promise.resolve(null);pt&&(c=pt.build().catch(R=>(console.error("station failed",R),null)));try{await x()}catch(R){console.error("meadow",R),On("The meadow could not load.");return}let E=await c;pt&&E&&(vr.add(pt.picnic),vr.add(pt.seat)),await Vn(),vr.update(Se),R0.update(Se),_0.update(Se);let z=Vf(Ne,ke,Se,{hides:$s?.from(Se.position)?(R,H)=>!H.userData.houseWarp&&$s.hides(R):null,boxes:R=>Qt.boxesNow(R)});try{await mo.prepare(ke,Se,z.now,Uf(ze,ke,qr.light))}catch(R){console.warn("compileAsync",R)}Be.compiled=performance.now();let M=[];if(oc(ke,R=>{!R.isDataTexture&&!R.isVideoTexture&&!R.isCubeTexture&&R.version&&R.image?.width&&R.image?.height&&R.image.complete!==!1&&M.push(R)}),await qf(ze,M,R=>Vt({type:"stage",stage:"warming",frac:.415+.15*R})),Be.uploaded=performance.now(),Be.programs=await jf(ze,Vn),Be.bindings=performance.now(),!Ce.has("capture")){let R=u.filter(H=>H.visible&&!H.isSkinnedMesh&&!H.geometry.userData.dynamic&&!Array.isArray(H.material)&&H.geometry.attributes.position?.count>=16e3);if(R.length){let H=_=>Vt({type:"stage",stage:"warming",frac:.565+.185*_});await tc(Ne,ze,ke,new Ho,R,"island",null,H).catch(_=>console.warn("island staging",_))}}Be.staged=performance.now(),Vt({type:"stage",stage:"warming",frac:.75}),document.hidden||await new Promise(R=>requestAnimationFrame(R));let T=performance.now();F0(),Be.warm=[Math.round(performance.now()-T)],Vt({type:"stage",stage:"warming",frac:.94});let A=Gf(ze.getContext());if(st.pending){let R=st.pending;await st.prepare(R,Vn),st.pending=null;let H=vu(D=>Po(D,bt,it,Ot));if(await mo.prepare(ke,Se,[H]),ke.add(H),uo.push(H),vr.add(H),be&&(H.castShadow=!1,Fo.push(H)),!R.castShadow){let D=gu(st);D&&(ke.add(D),Fo.push(D))}let _=R.userData.lodPending;if(_&&Gn){R.userData.lodPending=null;for(let D of["near","far"])_[D]&&(_[D]=st.line.thin(_[D]));R.userData.lod={near:_.near,far:_.far,on:"near"},R.geometry.setIndex(_.near),Gn.add(R)}}await A,Vt({type:"stage",stage:"warming",frac:1}),await Vn(),Be.warmed=performance.now(),nc(ke,ze,Gr),setTimeout(()=>nc(ke,ze,Gr),15e3),Be.ready=performance.now(),je&&Ce.has("brush")&&Vr.enter(),setTimeout(()=>$f(ze,z.later,R=>mo.prepareOne(R,ke,Se)).then(R=>{Be.allPrograms=[R,performance.now()]},R=>console.warn("later shaders",R)).then(()=>Mu(ze,Vo?512:1024)).then(()=>zu(ze,Vo?512:1024)).catch(R=>console.warn("the close tiles",R)),250),!Ce.has("capture")&&!navigator.connection?.saveData&&setTimeout(()=>{let R=document.querySelector("meta[name=rooms]")?.getAttribute("content");R&&!Ce.has("src")&&document.head.append(Object.assign(document.createElement("link"),{rel:"modulepreload",href:R,fetchPriority:"low"}))},4e3),pt&&pt.layout&&_l("setCamp",pt.SEAT,pt.layout),Ag(),pt&&E&&import("./host-57APGFM4.js").then(({createSeat:R})=>{Pt=R({renderer:ze,camera:Se,scene:ke,station:pt,sea:Go,pano:sn.panoTex,lens:(H,_,D)=>{I0.hold=1-H,Se.near=1.5+(D-1.5)*H,Se.fov=po.fov0+(_-po.fov0)*H,Zs()},onChange:H=>{Ir.setQuiet(H),H?qo.releaseMovement():qo.syncFromCamera()}}),je&&(window.FISHSEAT=Pt),Pt&&Ce.get("fish")==="seat"&&Pt.sit()}).catch(R=>console.warn("the fishing seat did not load",R)),pt&&je&&(window.STATION=pt);let C=(R,H)=>Math.round(Be[H]-Be[R]);console.info(`load: fetch ${C("t0","fetched")} ms, parse ${C("fetched","parsed")} ms, build ${C("parsed","visited")} ms, finish ${C("visited","ready")} ms (warm-up included)`),window.T_LOAD=Be;let B=document.getElementById("loading");if(B.style.opacity=0,setTimeout(()=>B.remove(),700),Vt({type:"ready"}),Ih.ready(),Gn&&!Ce.has("fulldetail")&&r2(ke),N0.ready(),je&&Ce.get("off")){let R=new Set(Ce.get("off").split(","));if(R.has("post")&&qh(!1),R.has("mirror")&&(rt.noMirror=!0),R.has("shadow")&&(ze.shadowMap.enabled=!1),R.has("meadow"))for(let{mesh:H}of or)H.visible=!1;R.has("tree")&&ke.traverse(H=>{H.isMesh&&H.geometry.attributes._tree_id&&(H.visible=!1)}),R.has("water")&&Go&&(Go.visible=!1),console.info("off: "+[...R].join(", "))}if(Na.loadAsync("./fish.glb?v="+jl).then(R=>{let H=null;R.scene.traverse(_=>{_.isMesh&&!H&&(H=_)}),H&&Ir.leap.setModel(H)}).catch(R=>console.warn("fish.glb did not load; no fish leaps",R)),b){for(let R of b)Qt.has(R.o)&&(R.corners=R.positions.slice());Be.lightenPending=!0,Yp(b,{workerUrl:new URL("./simplify-worker.js?v="+Io,import.meta.url).href,ratio:.04,error:.4,fine:{errors:Cg,moving:Nr.filter(R=>R.customDepthMaterial?.customProgramCacheKey?.()==="wood-depth-v346"||R===st.mesh||R===st.pending)}}).then(R=>{Be.mirrorFar=R;for(let H of b)H.o.userData.lod&&Il.add(H.o),H.corners&&(Qt.levelsOf(H.o,H.corners),H.corners=null);console.info("mirror levels (desktop): "+R.map(H=>`${H[0]} ${H[1]} -> ${H[2]}`).join("; ")+` in ${R[0]?R[0][3]:0} ms`)},R=>console.warn("mirror levels failed; the mirror keeps every triangle",R)).finally(()=>{Be.lightenPending=!1})}let L=()=>{if(!qs)return;let R=Tl(ke,1500,_=>y(_)||qs.some(D=>D.o===_)).filter(_=>_.geometry.attributes.position.array),H=st.mesh?.userData.lod?[st.mesh]:[];Zp([...qs,...kl([...R,...H])],{workerUrl:new URL("./simplify-worker.js?v="+Io,import.meta.url).href,each:_=>{_.o.userData.lod.fine&&ql.add(_.o),Qt.has(_.o)&&Qt.levelsOf(_.o,_.positions)}}).then(_=>{Be.eyeLevels=_,console.info("eye levels (phone): "+_.map(D=>D.join(" ")).join("; ")+` in ${_.ms} ms`)},_=>console.warn("no eye levels; the near ones stay",_))};if(wn?.length||L(),wn&&wn.length){Be.lightenPending=!0;let R=(st.mesh||st.pending)&&(st.mesh||st.pending).geometry;Kp(wn,k,{workerUrl:new URL("./simplify-worker.js?v="+Io,import.meta.url).href,far:{ratio:.04,error:.4},keep:new Set([R])}).then(H=>{Be.lightened=H;for(let _ of wn)_.userData.lod&&(Gn.add(_),Qt.levelsOf(_));console.info("lightened (phone): "+H.map(_=>`${_[0]} ${_[1]} -> ${_[2]} near / ${_[3]} far tris`).join("; ")+` in ${H[0]?H[0][4]:0} ms`)},H=>{console.warn("lightening failed; the phone keeps every triangle",H),ra(ke,new Set([(st.mesh||st.pending)&&(st.mesh||st.pending).geometry]))}).finally(()=>{Be.lightenPending=!1,Be.lighten=performance.now(),L()})}if(an.readyAt||(an.readyAt=performance.now()),be){let R=new ao,H=new We,_=new Mo;st.seen=()=>{let D=st.mesh;return!D||D.castShadow||!D.visible?!!D&&D.castShadow:(D.geometry.boundingSphere||D.geometry.computeBoundingSphere(),_.copy(D.geometry.boundingSphere).applyMatrix4(D.matrixWorld),_.radius+=1,H.multiplyMatrices(Se.projectionMatrix,Se.matrixWorldInverse),R.setFromProjectionMatrix(H),R.intersectsSphere(_))}}Ce.get("tier")==="phone"&&cn.wholeLadder()})()},e=>{vi(Bl),console.error("island_world.glb failed to parse",e),On("The island could not load.")});var Oh=!0,mo=dp({renderer:ze,samples:je&&+Ce.get("msaa")||(be&&!Xl?4:2),halfKuwahara:!1});yh=!0;If(mo.target);je&&(window.POST=mo);var Ih=ap({renderer:ze,scene:ke,extraTextures:Gr,build:Io,overlay:Ce.has("stats"),tier:()=>({memory:be,touch:document.body.classList.contains("touch"),applied:an.applied,ladderOn:an.on}),load:()=>Be,targets:()=>{let e=ze.domElement,t=[{name:"canvas",w:e.width,h:e.height,bpp:8}];if(t.push(...mo.targets()),Go){let o=Go.getRenderTarget();t.push({name:"mirror",w:o.width,h:o.height,bpp:8})}return qr.light&&qr.light.shadow.map&&t.push({name:"shadow",w:qr.light.shadow.mapSize.x,h:qr.light.shadow.mapSize.y,bpp:8}),H0.cache&&t.push({name:"shadow cache",w:H0.cache.width,h:H0.cache.height,bpp:8}),t}});matchMedia("(prefers-reduced-motion: reduce)").matches&&(It.on=!1);kh();function qh(e){Oh=e}var{SUN:qr,placeSun:jg,setLiveLight:Gh,updateShadowMapSize:Kg,updateShadowUniforms:Xg}=Mp({scene:ke,oilSun:bt,plasterLive:Ot,visibleSunOn:Yl,shadow:it,knobs:rt}),H0=Ep({renderer:ze,light:qr.light,knobs:rt});je&&(window.SHADOW_CACHE=H0);{let e=ze.shadowMap,t=e.render,o=Kt,n=new Ae,r=o.uBranch.value.map(()=>new Ae);e.render=function(...s){if(!(be&&rt.shadowHold&&rt.shadowEveryFrame!==!0)||!this.autoUpdate&&!this.needsUpdate)return t.apply(this,s);let a=o.uFlutter.value,i=[ft.heave.value,ft.roll.value,ft.pitch.value];n.copy(o.uTrunk.value),o.uTrunk.value.set(0,0),o.uBranch.value.forEach((d,u)=>{r[u].copy(d),d.set(0,0)}),o.uFlutter.value=0,ft.heave.value=ft.roll.value=ft.pitch.value=0;try{return t.apply(this,s)}finally{o.uTrunk.value.copy(n),o.uBranch.value.forEach((d,u)=>d.copy(r[u])),o.uFlutter.value=a,[ft.heave.value,ft.roll.value,ft.pitch.value]=i}}}if(je){let{installDevPanel:e}=await import("./dev-panel-STLPR57B.js");await e({Vector3:Q,MathUtils:Yo,camera:Se,FLY:po,setCamMode:zh,restoreHero:Jl,LOOKAT:Ql,HOME_DROP:Sh,postMat:mo.material,Wind:Va,WIND:It,placeSun:jg,HORIZON:I0,applyHorizon:Zs,COLLIDE:Oo,groundY:Ht,windowVariants:ji,TERRAIN_PROFILE:Ia,setPainterly:qh,setLiveLight:Gh,VISIBLE_SUN:Ys,BUILD:Io})}var Yg=document.getElementById("fps"),E0=0,Hl=performance.now(),Or=performance.now(),Fr=0,Gs=0,Wa=Vo;for(let e of["pointerdown","pointermove","touchstart","keydown","wheel"])addEventListener(e,()=>{Or=performance.now()},{passive:!0});var ih=0,z0=performance.now(),Cl=new Q;function Vh(){if(!_e.door||_e.state==="ready"||_e.pending||Ce.has("nohouse"))return;Se.getWorldDirection(Cl);let e=!1;for(let t of _e.doors){let o=t.x-Se.position.x,n=t.z-Se.position.z,r=Math.hypot(o,n);r>30||Math.abs(Se.position.y-t.y)>3||(_e.state==="idle"&&r<20&&_e.prefetch(),r<4.5&&o*Cl.x+n*Cl.z>.35*r&&(e=!0))}_e.byDoor=e,e?Mn().show(_e.state==="failed"?"try again":W1.in,()=>{po.on||zh("fly"),qo.releaseMovement(),_e.pending=!0,Mn().show("0%",null),_e.state==="failed"&&(_e.state="idle"),_e.load()}):Mn().hide()}var k0=Kf(ze.getContext()),ch={position:new Q,rotation:new xo,projection:new We,w:0,h:0,remember(){this.position.copy(Se.position),this.rotation.copy(Se.quaternion),this.projection.copy(Se.projectionMatrix),this.w=ze.domElement.width,this.h=ze.domElement.height},unchanged(){return this.w===ze.domElement.width&&this.h===ze.domElement.height&&this.position.distanceToSquared(Se.position)<1e-8&&1-Math.abs(this.rotation.dot(Se.quaternion))<1e-10&&this.projection.equals(Se.projectionMatrix)}};ze.setAnimationLoop(e=>{if(!Be.ready)return;let t=window.SCROLL;if(t?.busy&&!t.open&&(Or=performance.now(),t.inside)){Gs=Fr=0,z0=Or,t.frame(e);return}let o=k0.ready(),n=performance.now(),r=_e.pending&&_e.state==="loading";if(r&&(Mn().show(Math.min(99,Math.round(100*_e.progress))+"%",null),(!o||!cn.resizePending)&&ch.unchanged()&&(k0.slow||_e.view?.covered(Se)))){Gs=Fr=0,z0=n;return}(qo.active()||qa?.busy||Vr.busy||Pt&&Pt.moving)&&(Or=n);let s=!(Pt&&Pt.busy)&&n-Or>(Wa?2e4:2e3),a=rt.dragFps!==!1&&n-Or<400,d=s&&window.HOUSE_WALK?.cat?.inAction()?Wa?1e3/30:1e3/60:Wa?1e3/20:1e3/30,u=r?1e3/12:s?d:Wa&&!a?1e3/30:0;if(je&&(window.__rest={idle:s,minInterval:u,sinceInput:Math.round(n-Or),touch:Wa}),e>0||(e=n),u||(Fr=0),u){if(e<Fr-4)return;Fr=e-Fr>u?e+u:Fr+u}let h=performance.now(),l=Gs?e-Gs:h-z0;Gs=e;let m=l/1e3,p=Math.min(m,s?1/15:1/30),f=Math.min(m,.1);if(an.on&&an.readyAt&&h-an.readyAt>3e3&&!s&&!r&&cn.tierStep(l,h,Wa?40:20),an.readyAt&&Ih.frame(l),z0=h,Vr.active){It.on&&(Va.step(p),st.step(p)),Vr.held||Fl(f),o&&(E0++,F0(e));return}It.on&&(ih+=p,Va.step(p),jt.step(p),Kt.step(p),st.step(p)),It.t.value=ih,sn.update(f),Ir.update(f),B0?.update(f),o&&Uh(),Pt&&Pt.busy?Pt.tick(f):(po.on?Fl(f):_h(f),Vh(),ho.tick(f)),qa?.tick(f),C0.update(Se.position,h/1e3),h-Hl>=500&&(Yg.textContent=`${Math.round(E0*1e3/(h-Hl))} fps \xB7 wind ${Va.U.toFixed(1)} m/s`,E0=0,Hl=h),!po.on&&!(Pt&&Pt.busy)&&(Zl.update(),Th(null)),Pt&&Pt.near(Se.position),Hg(),o&&(E0++,F0(e),t?.busy&&t.after(p),_e.state==="loading"||_e.state==="idle"&&_e.byDoor?(ch.remember(),k0.submitted()):k0.clear())});var T0=!0,lh=-1,fh=0,$l=0;function Uh(){cn.resizeForFrame()&&(Se.aspect=innerWidth/innerHeight,po.fov0=Eh(Se.aspect),Pt?.busy||(Se.fov=po.fov0),Zs(),ho.refit())}function F0(e=performance.now()){if(cn.resizePending&&Uh(),Vr.active)return Vr.draw(e);window.HOUSE_WALK?.cat?.advance(e),$l++;let t=.5*ze.domElement.height*Math.abs(Se.projectionMatrix.elements[5]),o=Ua.update(Math.hypot(Se.position.x-Kt.cx,Se.position.z-Kt.cz),t);if(Ua.main(),be){A0.update(Se);let i=Gn.update(Se),d=performance.now();(rt.shadowHold&&rt.shadowEveryFrame!==!0?i||Math.abs(o-lh)>.05||d-fh>4e3:rt.shadowEveryFrame!==!1||($l&1)===1)&&(T0=!0,lh=o,fh=d),ze.shadowMap.autoUpdate=!1,ze.shadowMap.needsUpdate=T0,T0=!1}vr.update(Se)&&(T0=!0),rt.eyeLevel!==!1&&(Il||ql)?.eye(Se,t,rt.eyePx),R0.update(Se),_0.update(Se);for(let i of Us)i.update(Se);Ga&&Ga.updateCamera(Se,xr.level,Pt?.busy,Pt&&pt.SEAT),Kg(),Xg(),Km(It.t.value),P0.value=rt.lodOff?0:1,rt.mirrorKeep!==void 0&&(r1.value=rt.mirrorKeep),ec(Se,1,P0.value>=.5,rt.lodRangeOff),Fa?.update(Se,ze);let n=window.HOUSE_WALK,r=(n?n.byClosedWall:_e.byDoor)&&rt.doorView!==!1&&_e.view,s=rt.roomView!==!1&&n?.windows,a=Pt?.seated&&!be&&ze.shadowMap.autoUpdate&&rt.bankShadows!==!1&&zp(Se,bt.value,Kt);try{if(a)for(let d of Ul)d.castShadow&&(Ll.push(d),d.castShadow=!1);let i=rt.sightLines===!1?null:Nl;r&&r.begin(Se,Go,or,Us,i),s&&s.begin(Se,n.doors,ze.shadowMap,uo,Go,or,Us,rt.roomInMirror?null:Fo,rt.roomRanges!==!1,i,_e.view,rt.storeys!==!1?n.storeys:null),rt.turfCut!==!1&&Fa?.cut(wh(Se)),Oh?mo.render(ke,Se,rt):ze.render(ke,Se)}finally{for(;Ll.length;)Ll.pop().castShadow=!0;kg(),s&&s.end(),r&&r.end()}}window.RENDER_ONCE=F0;je&&(window.BODIES=Qt);window.STEP=e=>{po.on?Fl(e):_h(e),Vh()};window.HOUSE=_e;uh();
