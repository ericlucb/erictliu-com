import{a as _i,b as bc,c as yu}from"./chunk-4CFJ6JL6.js";import{b as hu}from"./chunk-DLKIHDPV.js";import{a as wi,b as yc,c as du,d as wc,e as mu,f as Wo,g as Mn,h as pu,i as vu,j as xu,k as gu}from"./chunk-N2VNEKLB.js";import{a as Rf,b as Lf,c as Hf,d as Bf,e as Df,f as Cf,g as Pf,h as Wf,i as Nf,j as ua,k as ns,l as jf,m as Kf,n as Xf,o as Qf,p as Jf,q as eu,r as tu,s as ou,v as nu,x as lu,y as fu}from"./chunk-56UZVZ5E.js";import{D as Iu,E as Gu,F as Uu,H as Vu,J as va,K as od,L as zc,M as Li,N as kc,O as nd,P as rd,Q as Hi,R as ad,S as Bi,a as er,b as da,c as ma,d as Mi,f as Ei,g as zi,h as zn,i as Mc,j as Hu,k as Ec,l as ki,m as Ti,n as Bu,o as Du,p as Cu,q as Pu,r as Wu,s as _c,t as Nu,u as Ou,v as Fu,w as Ai,z as qu}from"./chunk-NRG4M55H.js";import{b as $u,d as ju,f as Ri,g as Ku,h as Xu,i as Yu,j as Zu,k as Qu,l as Ju,m as ed,n as td}from"./chunk-FKV3HRWX.js";import{b as Jn,c as Qo,d as yi}from"./chunk-74I3YQ3O.js";import{a as Ve,b as ao,c as ca}from"./chunk-YXEPBY2X.js";import{a as qt,d as la}from"./chunk-GTVTSKTJ.js";import{a as Xt,b as bi,c as Yf,d as Zf}from"./chunk-R55XCG5F.js";import{a as Of,c as Ff,d as uu,e as ku,g as Lu}from"./chunk-G3H6GEMS.js";import{a as Uf,b as ho,d as wu,e as bu,f as pa,g as Su,h as Mu,i as Eu,j as _u,k as zu,l as tr,m as En,n as _n,o as Sc,p as Tu,q as ha,r as Au,s as Ru}from"./chunk-HG4SGSZG.js";import{b as ru,e as au,f as Ze,g as su,h as iu,i as Si,j as cu}from"./chunk-5AUK36P2.js";import{a as Sn,b as xi,c as Vf,d as gc,e as Po,f as gt,g as $f,h as Zo}from"./chunk-BSYPJE25.js";import"./chunk-5IDW2WSM.js";import{a as fa,b as br,c as qf,d as gi,e as If,f as Gf}from"./chunk-W2ZQPU6R.js";import{$a as wf,A as ra,Aa as Oe,B as rf,Ba as We,C as af,Ca as Te,D as Zn,E as aa,Ea as mf,Fa as at,Fb as _f,G as sf,Ga as mi,Gb as zf,Ha as pf,Ia as Nt,Ja as Co,Jb as kf,La as hf,Lb as Tf,M as cf,Ma as pi,Na as hi,Oa as wn,Ob as Af,Pa as vf,Qa as xf,Qb as Le,Ra as bn,Sa as gf,Ta as os,W as ui,X as lf,Xa as Qn,Y as Yo,Za as yf,ab as bf,ba as di,c as Y1,ca as xc,e as Z1,ea as _o,eb as Sf,fa as ke,g as Ue,ga as ff,gb as Mf,i as Q1,ja as lt,jb as Ef,k as J1,ka as sa,m as ef,ma as Mt,na as X,nb as vi,o as tf,oa as Ye,pa as yn,q as of,qa as uf,r as nf,ra as _e,s as fi,ta as ia,u as oa,ua as Ne,wa as ft,x as po,xa as ts,ya as we,z as na,za as df}from"./chunk-XK5EEZDS.js";import"./chunk-WOT6VMZA.js";var{sin:xa,cos:rs,abs:Y3,PI:sd}=Math,as={x:1.466,y:2.511,z:-8.026,pitch:.36},Tc={x:[3.966,5.366],old:(e,t,n)=>(e>3.92&&e<4.01||e>5.32&&e<5.41)&&t>.64&&t<.87&&n>-8.09&&n<-7.8};function id(){let e=ca({lod:!0}),t=5260085,n=8743241;function o(a,i,m,u,h,c,d,l=0){let f=[];for(let x of[-1,1])for(let E of[-1,1])for(let w of[-1,1]){let S=E*h*.5,g=w*c*.5;f.push(Ve(a+x*u*.5,i+S*rs(l)-g*xa(l),m+g*rs(l)+S*xa(l)))}function v(x,E,w,S,g){let y=e.point(f[x],d,g),b=e.point(f[E],d,g);e.face(y,b,e.point(f[w],d,g),e.point(f[S],d,g))}v(0,2,4,6,1),v(1,5,3,7,.68),v(0,1,2,3,.61),v(4,6,5,7,.84),v(2,3,6,7,1.23),v(0,4,1,5,.45)}let r=[8685940,8292471,8555900,7898229,8884603];for(let a of Rf)for(let i of[-1,1]){let m=a+i*Lf,u=Pf(m);for(let h=0;h<5;h++){let[c,d]=Wf(m,h),l=u+c,f=Bf+d-c;o(m+(h-2)*Hf,l+f*.5,Df+.0305,.097,f,.061,r[(h+(i===1?2:0))%5])}for(let h of Cf){let c=u+h;o(m,c,-7.901,.5,.079,.039,7633766),o(m,c+.038,-7.926,.5,.009,.009,10921346),o(m-i*.117,c,-7.926,.31,.028,.011,t),e.tube(Ve(m-i*.267,c-.038,-7.92),Ve(m-i*.267,c+.038,-7.92),.014,.014,t,7);for(let d of[0,.19])e.blob(m-i*d,c,-7.935,.01,.01,.005,10059869,0,4)}}let s=as.x;for(let a of[-1,1]){let i=s+.643*a;o(i,2.33,-7.837,.063,.394,.081,6902584),o(i,2.449,-8.046,.058,.062,.47,8020550,-as.pitch),o(i,2.321,-8.036,.064,.063,.428,n,.56)}for(let a=0;a<10;a++){let i=s+(a-4.5)*.165,m=.011*rs(a*1.35)-.016*xa(a*sd/9);o(i,as.y+m*.4,as.z,.163,.044,.598+.016*xa(a*3),[8744275,9599835,9008734][a%3],-as.pitch)}o(s,2.373,-8.289,1.683,.079,.054,7757896),o(s,2.417,-8.302,1.695,.019,.058,10127725);for(let a of Tc.x){o(a,.706,-7.806,.062,.3,.052,6046258),o(a,.836,-7.964,.056,.04,.3,6703670);let i=7,m=.021,u=[];for(let h=0;h<=i;h++){let c=h/i*sd/2,d=.232,l=.594+d*xa(c),f=-7.826-.25*(1-rs(c)),v=Ve(0,.25*xa(c),d*rs(c)).normalize(),x=.019+.007*Y3(2*h/i-1);u.push([-1,1].map(E=>[-1,1].map(w=>Ve(a+w*m,l+E*x*v.y,f+E*x*v.z))))}for(let h=0;h<i;h++){let[c,d]=[u[h],u[h+1]],l=6440757,f=.62+.4*h/i,v=(x,E,w,S,g)=>e.face(e.point(x,l,g),e.point(E,l,g),e.point(w,l,g),e.point(S,l,g));v(c[0][0],c[0][1],d[0][0],d[0][1],1.25-f*.5),v(c[1][1],c[1][0],d[1][1],d[1][0],f),v(c[0][1],c[1][1],d[0][1],d[1][1],.88),v(c[1][0],c[0][0],d[1][0],d[0][0],.88)}}return e.finish("Weathered shutters and rain board")}var Di=1e-4,kn=48;function cd(e,t,n=[]){let o=new Int16Array(e*4);for(let a=0;a<e;a++)o[a*4+3]=1;let r=new Int8Array(e).fill(-1),s=new Uint32Array(e);return t.forEach(({ids:a},i)=>a.forEach((m,u)=>{r[m]=i,s[m]=u})),t.forEach(({ids:a,at:i},m)=>{let u=a.map(i),h=0,c=0;for(let[b,_]of u)h=Math.max(h,b),c=Math.max(c,_);let d=new Float32Array(kn).fill(-1),l=new Float32Array(kn).fill(9),f=new Float32Array(kn).fill(-9),v=(b,_)=>Math.min(kn-1,Math.max(0,Math.floor(b/_*kn))),x=(b,_)=>{let p=v(b,h),z=v(_,c);d[p]=Math.max(d[p],_),l[z]=Math.min(l[z],b),f[z]=Math.max(f[z],b)};for(let[b,_]of u)x(b,_);for(let b=0;b<n.length;b++){let _=n[b],p=n[b%3===2?b-2:b+1];if(_>p||r[_]!==m||r[p]!==m)continue;let[z,M]=u[s[_]],[k,T]=u[s[p]],H=Math.ceil(2*kn*Math.max(Math.abs(k-z)/h,Math.abs(T-M)/c));for(let P=1;P<H;P++)x(z+(k-z)*P/H,M+(T-M)*P/H)}let E=b=>b.map((_,p)=>{let z=[b[p-1],_,b[p+1]].filter(M=>M!==void 0&&Math.abs(M-_)<.03);return z.reduce((M,k)=>M+k,0)/z.length}),w=E(d),S=E(l),g=E(f),y=(b,_,p)=>{let z=Math.min(kn-1,Math.max(0,_/p*kn-.5)),M=Math.floor(z),k=Math.min(kn-1,M+1);return Math.abs(b[M]-b[k])>.05?b[v(_,p)]:b[M]+(b[k]-b[M])*(z-M)};u.forEach(([b,_],p)=>{let z=Math.max(0,Math.min(y(w,b,h)-_,b-y(S,_,c),y(g,_,c)-b)),M=a[p]*4;o[M]=b/Di,o[M+1]=_/Di,o[M+2]=z/Di,o[M+3]=m+2})}),o}var Z3=`
float wHash(vec2 p) { p = fract(p * vec2(.1031, .1030)); p += dot(p, p.yx + 33.33); return fract((p.x + p.y) * p.x); }
float wNoise(vec2 p) { vec2 i = floor(p), u = fract(p); u = u * u * (3. - 2. * u); return mix(mix(wHash(i), wHash(i + vec2(1., 0.)), u.x), mix(wHash(i + vec2(0., 1.)), wHash(i + 1.), u.x), u.y); }
float wBand(float v, float at, float half_, float px) { return clamp((half_ - abs(v - at)) / max(px, .0002) + .5, 0., 1.) * min(1., 2. * half_ / max(px, .0002)); }
${Ff}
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
`;function ld(e){let t=e.onBeforeCompile,n=e.customProgramCacheKey?.bind(e);return e.onBeforeCompile=(o,r)=>{t?.call(e,o,r),o.vertexShader=`attribute vec4 aCloth; varying highp vec4 vCloth;
`+o.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vCloth = vec4(aCloth.w < 1.5 ? (modelMatrix * vec4(position, 1.)).xyz : aCloth.xyz * ${Di}, aCloth.w);
 if (dot(transformedNormal, transformedNormal) < 1e-8) transformedNormal = vec3(0., 1., 0.);
 if (aCloth.w < 1.5 && vCloth.y < 1.17) { transformed.y -= .12 / length(modelMatrix[1].xyz); vCloth.y -= .12; }`),o.fragmentShader=`varying highp vec4 vCloth;
`+Z3+o.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
 diffuseColor.rgb = washed(vCloth);`)},e.customProgramCacheKey=()=>(n?n():"")+"-washing-posts",e}var{sin:Sr,cos:ga,PI:md,min:Mr,max:wa,abs:ya,hypot:fd,asin:Q3,floor:J3}=Math,Ac=md*2,Rc=(e,t,n)=>{let o=Mr(1,wa(0,(n-e)/(t-e)));return o*o*(3-2*o)},Lt={mid:[11.5311,-7.7061],along:[.97815,.20791],across:[.20791,-.97815],off:.002,r:.0056,end:2.655},ex=[3.275,3.23,3.1825,3.1527,3.132,3.11,3.084,3.0591,3.0472,3.0364,3.025,3.0235,3.0233,3.027,3.0358,3.044,3.064,3.083,3.1056,3.132,3.166,3.219,3.277],Ci=e=>{let t=Mr(21.9999,wa(0,(e+2.75)/.25)),n=J3(t),o=t-n,r=u=>ex[Mr(22,wa(0,u))],[s,a,i,m]=[r(n-1),r(n),r(n+1),r(n+2)];return a+.5*o*(i-s+o*(2*s-5*a+4*i-m+o*(3*(a-i)+m-s)))},Lc=[[-2.43,.05,.03],[-2.076,-.07,-.02],[-1.765,.04,.05],[-1.256,-.09,.02],[-.844,.06,-.04],[-.378,-.03,.03],[-.187,.08,.02],[.529,-.05,-.04],[.859,.03,.04],[1.162,-.08,-.02],[1.467,.07,.03],[2.023,.02,-.05],[2.212,-.06,.03]],Tn={head:.046,crotch:.0066,foot:-.07,r:.0086,nip:.0032},tx=(e,t,n)=>{let o=e-Lt.mid[0],r=n-Lt.mid[1],s=o*Lt.along[0]+r*Lt.along[1];return[s,o*Lt.across[0]+r*Lt.across[1]-Lt.off,t-Ci(s)]},Pi=(e,t,n)=>[Lt.mid[0]+e*Lt.along[0]+(t+Lt.off)*Lt.across[0],n+Ci(e),Lt.mid[1]+e*Lt.along[1]+(t+Lt.off)*Lt.across[1]];function pd(e,t){let n=e.attributes.position,o=n.count,r=new Uint8Array(o),s=[];for(let a=0;a<o;a++){let[i,m,u]=tx(n.getX(a),n.getY(a),n.getZ(a));if(ya(i)>2.6||u<-.2||u>.075||ya(m)>.11)continue;let h=Lc[0];for(let x of Lc)ya(x[0]-i)<ya(h[0]-i)&&(h=x);let c=ya(i-h[0]),d=t(a),l=i>2.262||i<-2.475,f=(!d||l)&&fd(m,u)<(l?.024:.0175),v=!d&&c<.034&&u>.004;if(f||v){r[a]=1;let x=Mr(1,.0028/wa(1e-4,fd(m,u))),E=c<(l?.3:.17)?h[0]+Math.sign(i-h[0])*Mr(c,.016):i;n.setXYZ(a,...Pi(E,m*x,u*x))}else{let x=(1-Rc(.013,.062,c))*(1-Rc(-.08,-.165,u));if(x>0){let E=wa(-Tn.nip,Mr(Tn.nip,m*.16));n.setXYZ(a,...Pi(i,m+(E-m)*x,u))}}!d&&c<(ya(i)>2.45?.07:.3)&&s.push(a)}return n.needsUpdate=!0,{strays:s,gone:r,thin:a=>{let i=a.array,m=[];for(let u=0;u<i.length;u+=3)r[i[u]]&&r[i[u+1]]&&r[i[u+2]]||m.push(i[u],i[u+1],i[u+2]);return new we(new i.constructor(m),1)}}}var ud=0,dd=1,ox=2,nx=3;function rx(){let e=la(),t=Tn.r,n=a=>{let i=a?14:6;Lc.forEach(([h,c,d],l)=>{e.id=l;let f=1+.05*Sr(l*5.1),v=ga(c),x=Sr(c),E=ga(d),w=Sr(d);e.shift=([y,b,_])=>{let p=y*v-_*x,z=y*x+_*v;return Pi(h+p,b*E-z*w,b*w+z*E+Ci(h)-Ci(h+p))};let S=Tn.head*f,g=a?[[S,1e-4],[S-6e-4,.004],[S-.0024,.0073],[S-.0054,.0094],[S-.0086,.0098],[S-.0118,.0088],[S-.0142,.007],[S-.0162,.0064],[S-.0184,.0067],[S-.022,.008],[.019,t],[.015,t],[Tn.crotch,t]]:[[S,1e-4],[S-.004,.0088],[S-.01,.0096],[S-.016,.0064],[Tn.crotch,t]];e.net(g.length-1,i,(y,b,_,p)=>{let[z,M]=g[p],k=y*Ac;e.put([M*ga(k),M*Sr(k),z],y,z,ud)}),a&&e.net(3,i,(y,b,_,p)=>{let z=y*Ac,M=t+[2e-4,.001,.001,2e-4][p];e.put([M*ga(z),M*Sr(z),[.0108,.011,.0182,.0184][p]],y,p/3,ox)});for(let y of[-1,1]){let b=a?[0,.1,.3,.55,.78,.92,.975,1]:[0,.5,1],_=(p,z)=>{let M=Tn.crotch+(Tn.foot*f-Tn.crotch)*p,k=t*(1-.1*p)*(p>.9?Math.sqrt(wa(.1,1-((p-.9)/.108)**2)):1),T=.004+.003*Rc(.55,1,p),H=Q3(Mr(.94,.003/k)),P=H+(md-2*H)*z;return[k*ga(P),y*(T+k*Sr(P)-.003),M]};e.net(b.length-1,a?10:4,(p,z,M,k)=>e.put(_(b[k],p),.5+y*(.05+.4*p),_(b[k],p)[2],ud)),e.net(b.length-1,1,(p,z,M,k)=>e.put(_(b[k],p),p,_(b[k],p)[2],dd)),a&&e.net(1,10,(p,z)=>{let M=_(1,p),k=_(1,.5);e.put(z?[0,(M[1]+k[1])/2,M[2]-8e-4]:M,p,z,dd)})}}),e.shift=h=>h,e.id=20;let m=a?150:40,u=a?9:4;e.net(m,u,(h,c)=>{let d=Lt.end*(2*c-1),l=h*Ac;e.put(Pi(d,Lt.r*ga(l),Lt.r*Sr(l)),h,d,nx)})};n(!0);let o=e.index.length;n(!1);let r=e.mesh("","",null,"","").geometry,s=r.index.array;return{geometry:r,near:new we(s.slice(0,o),1),far:new we(s.slice(o),1)}}var ax=`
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
`;function hd(e){let{geometry:t,near:n,far:o}=rx(),r=new ft({side:Ue,fog:!0});t.setIndex(n),t.computeBoundingSphere(),r.name="line-pegs",e(r);let s=r.onBeforeCompile,a=r.customProgramCacheKey.bind(r);r.onBeforeCompile=(m,u)=>{s.call(r,m,u),m.vertexShader=`attribute vec3 made; attribute float own; varying vec4 vPeg; varying vec3 vPegAt;
`+m.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vPeg = vec4(made, own); vPegAt = position;`),m.fragmentShader=`varying vec4 vPeg; varying vec3 vPegAt;
`+ax+m.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
 diffuseColor.rgb = linePegs(vPegAt, vPeg);`)},r.customProgramCacheKey=()=>a()+"|line-pegs";let i=new Te(t,r);return i.name="The line and its pegs",i.castShadow=!0,i.receiveShadow=!1,i.userData.keepPainted=!0,i.userData.lod={near:n,far:o,on:"near"},i}var Wi=.5,or=8;function sx(e,t,n){let[o,r,s]=t,a=Array.from({length:Math.ceil((n-r)/Wi)},()=>[]);for(let c=0;c<e.count;c++){let d=e.getY(c);if(d<=r||d>=n)continue;let l=e.getX(c),f=e.getZ(c);Math.hypot(l-o,f-s)<4&&a[Math.floor((d-r)/Wi)]?.push(l,f)}let i=[],m=o,u=s,h=1;return a.forEach((c,d)=>{for(let l=0;l<4;l++){let f=[];for(let E=0;E<c.length;E+=2)Math.hypot(c[E]-m,c[E+1]-u)<h*1.45+.08&&f.push(c[E],c[E+1]);if(f.length<16)return;let v=E=>{let w=f.filter((S,g)=>g%2===E).sort((S,g)=>S-g);return(w[Math.floor(w.length*.03)]+w[Math.floor(w.length*.97)])/2};m=v(0),u=v(1);let x=[];for(let E=0;E<f.length;E+=2)x.push(Math.hypot(f[E]-m,f[E+1]-u));h=x.sort((E,w)=>E-w)[x.length>>1]}i.push([m,r+(d+.5)*Wi,u,h])}),i}function vd(e,t,n){let o=sx(e,t,n);if(o.length<4)return null;let[r,s]=[o[0],o[o.length-1]];o.unshift([r[0],r[1]-1,r[2],r[3]*1.15]),o.push([s[0],s[1]+Wi,s[2],s[3]*.8]);let a=[],i=[];return o.forEach(([m,u,h,c],d)=>{for(let l=0;l<or;l++){let f=l/or*Math.PI*2;if(a.push(m+c*Math.cos(f),u,h+c*Math.sin(f)),!d)continue;let v=(d-1)*or+l,x=(d-1)*or+(l+1)%or;i.push(v,v+or,x,x,v+or,x+or)}}),gd("Trunk shade",a,i)}function xd({garments:e,rest:t}){if(!e.length)return null;let n=[],o=[],r=new Set;for(let{patch:u,binding:h}of e){let{nx:c,ny:d}=u,l=n.length/3,f=new Set;for(let{id:v,keys:x,blend:E}of h)r.add(v),E>.3&&f.add(x[0]);n.push(...u.rest);for(let v=0;v<d-1;v++)for(let x=0;x<c-1;x++){let E=v*c+x;f.has(E)&&o.push(l+E,l+E+c,l+E+1,l+E+1,l+E+c,l+E+c+1)}}let s=t.length/3,a=[[],[]],i=1/0,m=-1/0;for(let u=0;u<s;u++)i=Math.min(i,t[u*3]),m=Math.max(m,t[u*3]);for(let u=0;u<s;u++){let h=t[u*3];!r.has(u)&&(h-i<.16||m-h<.16)&&a[h-i<.16?0:1].push(u)}for(let u of a){if(u.length<8)continue;let h=w=>{let S=u.map(g=>t[g*3+w]).sort((g,y)=>g-y);return[S[Math.floor(S.length*.05)],S[Math.floor(S.length*.95)],S[0],S[S.length-1]]},[c,d]=h(0),[,,l,f]=h(1),[v,x]=h(2),E=n.length/3;for(let w of[l,f])n.push(c,w,v,d,w,v,d,w,x,c,w,x);for(let w=0;w<4;w++){let S=(w+1)%4;o.push(E+w,E+w+4,E+S,E+S,E+w+4,E+S+4)}o.push(E+4,E+7,E+5,E+5,E+7,E+6)}return gd("Laundry shade",n,o)}function gd(e,t,n){let o=new We;o.setAttribute("position",new Oe(t,3)),o.setIndex(n);let r=new Te(o,new ft({colorWrite:!1,depthWrite:!1,side:Ue}));return r.name=e,r.castShadow=!0,r.userData.shadowStatic=!0,r}function yd(e){return e.max.z-e.min.z>3?-1:e.max.z-e.min.z>e.max.x-e.min.x?3:e.max.y+e.min.y>4.9?1:e.min.z<-3.52?2:0}var wd=`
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
`;var bd=`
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
`;var dt={value:null},ix=`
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
}`;function Sd(e,t){dt.value=br(e,ix,t,"wall",null).paint(!0,t>512?8:2).texture}var Md=`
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
`;var nr=`
float hwHash(vec2 p){ p=fract(p*vec2(123.34,456.21)); p+=dot(p,p+45.32); return fract(p.x*p.y); }
float hwNoise(vec2 p){ vec2 i=floor(p), f=fract(p); f=f*f*(3.-2.*f);
  return mix(mix(hwHash(i),hwHash(i+vec2(1.,0.)),f.x),mix(hwHash(i+vec2(0.,1.)),hwHash(i+vec2(1.)),f.x),f.y); }
float hwFbm(vec2 p){ return .55*hwNoise(p)+.30*hwNoise(p*2.07+vec2(7.1,3.3))+.15*hwNoise(p*4.13+vec2(1.7,9.2)); }
`,Er=16,Yt={rect:{value:Array.from({length:Er},()=>new lt(0,0,-1,-1))},no:{value:new Float32Array(Er)},span:{value:Array.from({length:4},()=>new ke(0,0))},kind:{value:new Float32Array(Er)},n:0},ss=[];function Ed(e,t=!1,n=-3.52,o=1.47){if(Yt.n>=Er)return;let r=e.max.x-e.min.x,s=e.max.z-e.min.z,a={rect:null,wall:0,kind:t?1:0,no:Yt.n++};s<r?(a.rect=[e.min.x,e.min.y,e.max.x,e.max.y],a.wall=e.min.z>n?0:1):(a.rect=[-e.max.z,e.min.y,-e.min.z,e.max.y],a.wall=e.min.x<o?2:3),ss.push(a),ss.sort((i,m)=>i.wall-m.wall||i.no-m.no),ss.forEach((i,m)=>{Yt.rect.value[m].fromArray(i.rect),Yt.kind.value[m]=i.kind,Yt.no.value[m]=i.no}),Yt.span.value.forEach((i,m)=>i.set(ss.filter(u=>u.wall<m).length,ss.filter(u=>u.wall<=m).length))}var _d=`uniform vec4 uHwOpen[${Er}]; uniform vec2 uHwOpenSpan[4]; uniform float uHwOpenNo[${Er}], uHwOpenKind[${Er}];
`,zd=`{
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
}`,kd=`{

  float tile=1.-smoothstep(.25,.80,length(fwidth(vec2((u+5.246)/.2685,vRoofLocal.y/.377))));
  #ifdef USE_MAP
  vec3 baseTile=sampledDiffuseColor.rgb*diffuse;
  outgoingLight*=mix(vec3(1.),softPic(map,vMapUv,5.).rgb*diffuse/max(baseTile,vec3(.018)),1.-.25*tile);
  #endif
}`,Td=`{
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
}`,Ad=`{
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
}`;var is={sun:{value:null},live:{value:0}},cx="vec3(.765,0.,.644)",ba=ns.front,Rd=.744,pt=e=>{let t=String(+e.toFixed(4)),n=/\./.test(t)?t:t+".";return e<0?`(${n})`:n},Ld={day:[-.86,-1.42],low:[1.15,-.52]},No={rafter:-6.91+(Po[0].x[0]+Po[0].x[1])/2,bay:.558,half:.043,under:4.218,out:.25,tiles:4.4,lip:.255},Hc=`

float thrown(vec2 p, vec4 r, float a, float b, vec2 lean){
  if(a>=b) return -1.;
  vec2 u=(p-r.xy)/lean, v=(p-r.zw)/lean, lo=min(u,v), hi=max(u,v); return (min(min(hi.x,hi.y),b)-max(max(lo.x,lo.y),a))*min(abs(lean.x),abs(lean.y)); }

float leafShade(vec2 p, float size, vec2 heart, vec2 r){ vec2 q=p/size, c=floor(q); float in_=-1.;
  for(int j=-1;j<=1;j++) for(int i=-1;i<=1;i++){ vec2 o=c+vec2(float(i),float(j)); float a=hwHash(o+3.7), b=hwHash(o+19.1); vec2 e=((o+.5)*size-heart)/r; if(b>1.45*(1.-dot(e,e))) continue;
    vec2 d=q-o-.5-.7*(vec2(hwHash(o+41.),hwHash(o+67.))-.5); float w=a*6.283, s=sin(w), k=cos(w); d=vec2(d.x*k+d.y*s,d.y*k-d.x*s)/mix(.75,1.15,b); float half_=.34*(1.-d.x*d.x/.52)*(1.+.35*d.x); in_=max(in_,min(half_-abs(d.y),.72-abs(d.x))); }
  return in_*size; }

float lampShade(vec2 p, vec2 lean, float soft){
  vec2 top=vec2(${pt(ba.x)},${pt(ba.y+.457)}), tip=top+lean*${pt(ba.z-Rd)}, q=p-vec2(${pt(ba.x)},${pt(ba.y)})-lean*${pt(ba.z-Rd)}; if(max(abs(q.x-.10*sign(top.x-tip.x)),abs(q.y-.37))>.47) return 0.;
  float x=abs(q.x), y=q.y, w=y<.0?mix(.028,.087,smoothstep(-.052,-.004,y)):y<.237?.074+.123*y:y<.317?mix(.134,.043,pow((y-.237)/.080,.62)):y<.340?.030:mix(.054,.007,clamp((y-.340)/.034,0.,1.));
  float in_=min(w-x,min(y+.052,.376-y)), bars=min(min(w-.012-x,abs(x-.5*w)-.0045),min(min(y-.006,.226-y),abs(y-.165)-.0045));
  float s=smoothstep(-soft,soft,in_)*(1.-.58*smoothstep(-soft,soft,bars)*step(.0,y)*step(y,.237));
  vec2 d=tip-top; float rod=min(length(p-top-d*clamp(dot(p-top,d)/dot(d,d),0.,1.))-.0085,max(abs(p.x-tip.x)-.0050,max(p.y-tip.y,tip.y-.090-p.y))); return max(s,smoothstep(soft,-soft,rod)); }

float castShade(vec2 p, float z, float px, float low){
  vec2 lean=mix(vec2(${Ld.day.map(pt)}),vec2(${Ld.low.map(pt)}),low); float down=-lean.y;

  p+=.009*(vec2(hwNoise(p*vec2(2.1,3.3)+3.),hwNoise(p*vec2(3.7,1.9)+17.))-.5)+.004*(vec2(hwNoise(p*vec2(13.,11.)+5.),hwNoise(p*vec2(9.,17.)+31.))-.5);
  p+=lean*z; float past=z+.004+.026*smoothstep(.0,.02,z);
  float in_=past>${pt(No.lip)}?-1.:p.y-(${pt(No.tiles)}-${pt(No.lip)}*down)+.020*abs(sin((p.x-lean.x*${pt(No.lip)})*14.6));
  float t=(${pt(No.under)}-p.y)/down; if(t>past&&t<${pt(No.out)}+.02){ float x=(p.x-lean.x*t-${pt(No.rafter)})/${pt(No.bay)}; in_=max(in_,min(${pt(No.half)}-abs(fract(x+.5)-.5)*${pt(No.bay)},(${pt(No.out)}-t)*down)); }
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
`;function Sa(e,t=.744,n="1."){let o=e.onBeforeCompile,r=e.customProgramCacheKey.bind(e);return e.onBeforeCompile=(s,a)=>{o.call(e,s,a),Object.assign(s.uniforms,{uCastSun:is.sun,uCastLive:is.live,uCastLow:Jn,uCastNone:Qo,...s.uniforms.uHwOpen?{}:{uHwOpen:Yt.rect,uHwOpenSpan:Yt.span,uHwOpenKind:Yt.kind}}),s.vertexShader=`varying vec3 vCastAt;
`+s.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vCastAt=position;`),s.fragmentShader=`varying vec3 vCastAt; uniform vec3 uCastSun; uniform float uCastLive, uCastLow, uCastNone; uniform vec4 uHwOpen[16]; uniform vec2 uHwOpenSpan[4]; uniform float uHwOpenKind[16];
`+(/float hwNoise/.test(s.fragmentShader)?"":nr)+Hc+s.fragmentShader.replace("#include <opaque_fragment>",`
      { vec3 way_=normalize(cross(dFdx(vCastAt),dFdy(vCastAt))); if(vCastAt.z>${pt(t)}-.30&&abs(way_.z)>.35){ float px_=max(length(dFdx(vCastAt)),length(dFdy(vCastAt))), sun_=smoothstep(.10,.62,dot(${cx},normalize(mix(vec3(.840,.242,.485),uCastSun,uCastLive))))*(1.-uCastNone)*${n};
        if(sun_>.02) outgoingLight*=castTone(castShade(vCastAt.xy,vCastAt.z-${pt(t)},px_,uCastLow)*sun_,vCastAt.y); } }
      #include <opaque_fragment>`)},e.customProgramCacheKey=()=>r()+"-cast",e}var Zt=`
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
`;var cs={tile:{value:null},on:{value:0}},lx=`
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
`;async function Hd(e,t){let n=br(e,lx,t,"bark");await e.compileAsync(n.scene,n.camera),cs.tile.value=n.paint(!0,t<1024?2:8).texture,cs.on.value=1}var Bd=`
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
`;var ls={tile:{value:null},on:{value:0}},fx=`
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
`,ux=`
vec4 at(ivec2 p) { ivec2 n = textureSize(uFrom, 0); return texelFetch(uFrom, (p + n) % n, 0); }
float up(ivec2 p) { vec4 a = at(p); return (a.r + a.g / 255.) * 5.; }
vec4 paint(vec2 uv) {
  ivec2 p = ivec2(gl_FragCoord.xy), i = ivec2(2, 0); float m = 4. * 3. / float(textureSize(uFrom, 0).x); vec4 a = at(p);
  return vec4(clamp(.5 + .5 * .008 * vec2(up(p + i) - up(p - i), up(p + i.yx) - up(p - i.yx)) / m, 0., 1.), a.b, a.a);
}
`;async function Dd(e,t){let n=br(e,fx,t,"coat-height");await e.compileAsync(n.scene,n.camera);let o=n.paint(!1),r=br(e,ux,t,"trowel",o.texture);await e.compileAsync(r.scene,r.camera),ls.tile.value=r.paint().texture,o.dispose(),ls.on.value=1}function Cd(e,t,n=0){let o=new Int32Array(t*t),r=o.length,s=0,a=0,i=0;for(;i<r;){for(;a<24;)s|=(e[n++]|0)<<24-a,a+=8;let m=s>>>28,u=i+16<r?i+16:r;for(s<<=4,a-=4;i<u;i++){let h=0,c;for(;a<24;)s|=(e[n++]|0)<<24-a,a+=8;for(;(c=Math.clz32(~s))>=a;)for(h+=a,s=a=0;a<24;)s|=(e[n++]|0)<<24-a,a+=8;for(h+=c,s=s<<c<<1,a-=c+1;a<24;)s|=(e[n++]|0)<<24-a,a+=8;let d=m?h<<m|s>>>32-m:h;s<<=m,a-=m;let l=i%t;o[i]=(d&1?-(d+1>>1):d>>1)+(i<t?l?o[i-1]:0:l?o[i-1]+o[i-t]-o[i-t-1]:o[i-t])}}return o}function Pd(e){let t=new DataView(e).getUint32(0,!0),n=JSON.parse(new TextDecoder().decode(new Uint8Array(e,4,t)).trimEnd()),o=new Uint8Array(e,4+t),r=Cd(o,n.island.N),s=Cd(o,n.ground.N,n.island.bytes),a=({N:i,x0:m,z0:u,cw:h,ch:c},d)=>{let l=new Float32Array(r.length);for(let f=0;f<l.length;f++)l[f]=(r[f]+(d?d[f]:0))/n.scale;return{N:i,x0:m,z0:u,cw:h,ch:c,h:l}};return{island:a(n.island),ground:a(n.ground,s),profile:n.profile}}function Wd(e){let t=e?.polygon;if(!Array.isArray(t)||t.length<3||t.length>32||!t.every(n=>Array.isArray(n)&&n.length===2&&n.every(Number.isFinite))||!Array.isArray(e.center)||e.center.length!==2||!e.center.every(Number.isFinite))throw new Error("Invalid boat waterline");if(!dx(e.center,t)||t.some(n=>Math.hypot(n[0]-e.center[0],n[1]-e.center[1])>2))throw new Error("Boat waterline exceeds shader bounds or has invalid winding");return e}function dx(e,t){return t.every((n,o)=>{let r=t[(o+1)%t.length];return(r[0]-n[0])*(e[1]-n[1])-(r[1]-n[1])*(e[0]-n[0])>=-1e-7})}var Nd=`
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
`;var Fd=e=>e.extensions.has("WEBGL_compressed_texture_etc")&&!e.extensions.has("EXT_texture_compression_bptc");function Od(e){let t=new Uint8Array(e),n=new DataView(e),o=R=>n.getUint32(R,!0),r=o(48),s=o(64);if(o(12)||o(44)!==1||t[r+12]!==163||n.getUint16(r+10,!0)!==40||o(32)>1||o(36)!==1)throw new Error("not an opaque ETC1S picture");let a=o(20),i=o(24),m=o(40),u=0,h=0,c=0,d=0,l=(R,C)=>{u=R,h=R+C,c=d=0},f=R=>{for(;d<R;)c|=(u<h?t[u++]:0)<<d,d+=8;let C=c&(1<<R)-1;return c>>>=R,d-=R,C},v=R=>{for(;d<16;)c|=(u<h?t[u++]:0)<<d,d+=8;let C=R.of[c&R.mask],L=C>>>16;return c>>>=L,d-=L,C&65535},x=R=>{let C=0,L=0,A;do A=f(R+1),C|=(A&(1<<R)-1)<<L,L+=R;while(A>>R);return C},E=R=>{let C=Math.max(1,...R),L=new Uint32Array(1<<C),A=new Uint32Array(18),D=new Uint32Array(18);for(let B of R)B&&A[B]++;for(let B=1;B<17;B++)D[B+1]=D[B]+A[B]<<1;return R.forEach((B,W)=>{if(!B)return;let q=D[B]++,N=0;for(let Y=0;Y<B;Y++)N=N<<1|q&1,q>>=1;for(;N<L.length;N+=1<<B)L[N]=B<<16|W}),{of:L,mask:L.length-1}},w=()=>{let R=f(14);if(!R)return null;let C=new Array(21).fill(0),L=[17,18,19,20,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15,16],A=f(5);for(let W=0;W<A;W++)C[L[W]]=f(3);let D=E(C),B=new Array(R).fill(0);for(let W=0;W<R;){let q=v(D);if(q<17)B[W++]=q;else if(q===17)W+=f(3)+3;else if(q===18)W+=f(7)+11;else{let N=q===19?f(2)+3:f(7)+7,Y=B[W-1];for(;N-- >0;)B[W++]=Y}}return E(B)},S=n.getUint16(s,!0),g=n.getUint16(s+2,!0),y=[o(s+4),o(s+8),o(s+12)],b=s+20+20*m,_=new Uint32Array(S),p=new Uint32Array(g);l(b,y[0]);{let R=[w(),w(),w()],C=w(),L=f(1),A=[16,16,16],D=0;for(let B=0;B<S;B++){D=D+v(C)&7;for(let W=0;W<(L?1:3);W++)A[W]=A[W]+v(R[A[W]<=9?0:A[W]<=21?1:2])&31;L&&(A[1]=A[2]=A[0]),_[B]=(A[0]<<3|A[1]<<11|A[2]<<19|(D<<5|D<<2|3)<<24)>>>0}}l(b+y[0],y[1]);{if(f(2))throw new Error("a shared palette");let R=f(1),C=R?null:w(),L=[0,0,0,0],A=[3,2,0,1];for(let D=0;D<g;D++){let B=0;for(let W=0;W<4;W++){let q=L[W]=R||!D?f(8):v(C)^L[W];for(let N=0;N<4;N++){let Y=A[q>>2*N&3],j=4*N+W,$=j&7,ne=j>>3;B|=(Y&1)<<8*(3-ne)+$|Y>>1<<8*(1-ne)+$}}p[D]=B>>>0}}l(b+y[0]+y[1],y[2]);let z=w(),M=w(),k=w(),T=w(),H=f(13),P=[];for(let R=0;R<m;R++){let C=Math.max(1,a>>R),L=Math.max(1,i>>R),A=C+3>>2,D=L+3>>2,B=new Uint32Array(2*A*D),W=new Uint32Array(H),q=s+20+20*R,N=H>>1,Y=0,j=0,$=0,ne=0,K=0,oe=new Uint16Array(A),ee=new Uint8Array(A+1);l(o(80+24*R)+o(q+4),o(q+8));for(let re=0,ce=0;re<D;re++){let ae=0;for(let te=0;te<A;te++){te&1||(re&1?j=ee[te]:(ne?(ne--,j=$):(j=v(z),j===256?(ne=x(4)+2,j=$):$=j),ee[te]=j>>4));let I=j&3,Z=oe[te];j>>=2,I===1?K=Z:I===2?K=ae:I===3&&(K+=v(M),K>=S&&(K-=S)),ae=Z,oe[te]=K;let F;if(Y)Y--,F=g;else if(F=v(k),F===g+H){let O=v(T);Y=(O===63?x(7):O)+2,F=g}if(F>=g){let O=F-g;F=W[O],O&&(W[O]=W[O>>1],W[O>>1]=F)}else W[N++]=F,N===H&&(N=H>>1);B[ce++]=_[K],B[ce++]=p[F]}}P.push({data:new Uint8Array(B.buffer),width:C,height:L})}return{width:a,height:i,levels:P,srgb:t[r+13]===1&&t[r+14]===2}}var Ni=class{#e=null;#t="";#o=[];#n=typeof Worker>"u";#r(t){return this.#n?new Promise(n=>n(Od(t))):(this.#e||(this.#t=URL.createObjectURL(new Blob([`const etcOf=${Od.toString()};onmessage=({data})=>{try{const p=etcOf(data);postMessage(p,p.levels.map((l)=>l.data.buffer))}catch(e){postMessage({wrong:e.message})}}`],{type:"text/javascript"})),this.#e=new Worker(this.#t),this.#e.onmessage=({data:n})=>{let[o,r]=this.#o.shift();n.wrong?r(new Error(n.wrong)):o(n)},this.#e.onerror=n=>{for(let[,o]of this.#o.splice(0))o(new Error(n.message||"the pictures' worker stopped"))}),new Promise((n,o)=>{this.#o.push([n,o]),this.#e.postMessage(t,[t])}))}async _createTexture(t){let{width:n,height:o,levels:r,srgb:s}=await this.#r(t),a=new Mf(r,n,o,cf,ra);return a.minFilter=r.length>1?na:po,a.magFilter=po,a.generateMipmaps=!1,a.needsUpdate=!0,a.colorSpace=s?Yo:lf,a}load(t,n,o,r){fetch(t).then(s=>{if(!s.ok)throw new Error(t+" "+s.status);return s.arrayBuffer()}).then(s=>this._createTexture(s)).then(s=>n?.(s)).catch(s=>r?.(s))}dispose(){this.#e?.terminate(),this.#t&&URL.revokeObjectURL(this.#t),this.#e=null,this.#t="";for(let[,t]of this.#o.splice(0))t(new Error("let go"))}};var rr=.02,Ma=9.8,qd=new X(.84,.24,.485).normalize(),mx=`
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
  }`,px=`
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
  }`,Id=`
  float h3(vec3 p) { p = fract(p * .1031); p += dot(p, p.zyx + 31.32); return fract((p.x + p.y) * p.z); }
  float vn3(vec3 p) { vec3 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f);
    return mix(mix(mix(h3(i), h3(i + vec3(1, 0, 0)), f.x), mix(h3(i + vec3(0, 1, 0)), h3(i + vec3(1, 1, 0)), f.x), f.y),
               mix(mix(h3(i + vec3(0, 0, 1)), h3(i + vec3(1, 0, 1)), f.x), mix(h3(i + vec3(0, 1, 1)), h3(i + vec3(1, 1, 1)), f.x), f.y), f.z); }
  float fbm3(vec3 p) { return .55 * vn3(p) + .30 * vn3(p * 2.03 + 7.1) + .15 * vn3(p * 4.11 + 3.3); }`,Gd=11,hx=`
  uniform float uS, uR0, uR1, uH, uSeed, uPx;
  varying vec4 vC; varying vec3 vO; varying float vPix;
  float h1(float n) { return fract(sin(n * 127.1 + uSeed * 311.7) * 43758.5453); }
  void main() {
    float id = position.z, v = position.y; vec3 p; vPix = 1.;
    if (id < -.5) {
      float a = position.x * 3.14159265, up = uS * (2.1 - 9.4 * uS) * (.55 + .30 * sin(a * 2. + uSeed * 40.) + .20 * sin(a * 5. + uSeed * 17.));
      vO = vec3(cos(a), .3, sin(a)); float r = mix(uR0, uR1, min(1., uS * 9.)) + v * max(up, 0.) * .55; p = vec3(vO.x * r, v * max(up, 0.) * uH * 2.6, vO.z * r); vC = vec4(position.x, v, id, uS / .19);
      gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.); return;
    }
    float a = (id + .85 * h1(id)) * 6.2831853 / ${Gd.toFixed(1)}, big = h1(id + 20.), V = sqrt(19.6 * uH * mix(.22, 1.15, big * big)), lean = mix(.20, .52, h1(id + 40.)), T = .05 + .07 * h1(id + 60.), late = (1. - v) * min(uS, T), s = uS - late, k = 1. - .72 * late / T;
    vO = vec3(cos(a), 0., sin(a)); float out_ = lean * (.35 + 1.15 * v * v); vec3 go = (vO * out_ + vec3(-vO.z, 0., vO.x) * (h1(id + 80.) - .5) * .5 * v + vec3(0., 1., 0.)) * V * k; p = vO * uR1 * .8 + go * s - vec3(0., 4.9 * s * s, 0.);
    vec4 w = modelViewMatrix * vec4(p, 1.); vec3 run = mat3(modelViewMatrix) * (go - vec3(0., 9.8 * s, 0.) + vO * .001); vec2 n = normalize(vec2(run.y, -run.x) + 1e-5);
    float wide = (.016 + .020 * big) * mix(1., .16, pow(v, .55)) * (1. - .5 * smoothstep(.08, .40, uS)) * (1. + 1.3 * smoothstep(.84, .93, v)) * (1. - smoothstep(.93, 1., v)) * smoothstep(0., .03, uS), least = .8 * uPx * -w.z; vPix = min(1., wide / least); w.xy += n * position.x * max(wide, least);
    vC = vec4(position.x, v, id, p.y); gl_Position = projectionMatrix * w;
  }`,vx=`
  uniform float uS, uSeed; uniform vec3 uSun;
  varying vec4 vC; varying vec3 vO; varying float vPix;
  ${Id}
  void main() {
    float a_, lit, px = fwidth(vC.y) + 1e-4;
    if (vC.z < -.5) {
      float n = vn3(vec3(vO.x * 3.2, vO.z * 3.2, uSeed * 19.)), top = .45 + .55 * n, lip = 1. - smoothstep(.10, .16 + px, top - vC.y);
      lit = smoothstep(-.1, .1, dot(vO, uSun)); a_ = smoothstep(0., px, top - vC.y) * smoothstep(.30, .42, n + .25 * (1. - vC.w)) * mix(.20, .62, lip) * (1. - smoothstep(.55, 1., vC.w));
    } else {
      float e = vC.x, n = vn3(vec3(vC.y * 7., vC.z * 5.3, uSeed * 23.)), part = smoothstep(.10, .42, uS) * (.35 + .65 * vC.y), body = smoothstep(part - .10, part + .10, n + .12) * smoothstep(1., .7, abs(e));
      vec3 side = normalize(vec3(viewMatrix[0][0], viewMatrix[1][0], viewMatrix[2][0])); lit = smoothstep(-.12, .12, e * sign(dot(side, uSun)) + .35 * dot(vO, uSun) + .15);
      a_ = body * mix(.26, .74, max(lit * .8, smoothstep(.80, .90, vC.y))) * smoothstep(-.004, .006, vC.w) * vPix;
    }
    if (a_ < .02) discard;
    vec3 c = mix(vec3(.52, .70, .76), vec3(1., .95, .84), lit);
    gl_FragColor = vec4(c * c, a_);
    #include <colorspace_fragment>
  }`;function xx(){let e=[],t=[],n=(r,s,a)=>{let i=e.length/3;for(let m=0;m<=s;m++)for(let u=0;u<=r;u++)e.push(u/r*2-1,m/s,a);for(let m=0;m<s;m++)for(let u=0;u<r;u++){let h=i+m*(r+1)+u;t.push(h,h+1,h+r+1,h+1,h+r+2,h+r+1)}};n(40,2,-1);for(let r=0;r<Gd;r++)n(2,14,r);let o=new We;return o.setAttribute("position",new Oe(e,3)),o.setIndex(t),o}var gx=`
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
    float w = max(size * .7, minW), len = max(size + length(v) * .016, minW);
    pv.xy += dir * position.y * len * .5 + perp * position.x * w * .5;
    vQ = position.xy; vA = alive * min(1., size / max(minW, 1e-4) + .35);
    gl_Position = projectionMatrix * pv;
    if (alive < .5) gl_Position = vec4(2., 2., 2., 1.);
  }`,yx=`
  varying vec2 vQ; varying float vA;
  void main() {
    float d = length(vec2(vQ.x, vQ.y * .9));
    float a = (1. - smoothstep(.55, 1., d)) * vA * .9;
    if (a < .03) discard;
    gl_FragColor = vec4(mix(vec3(.20,.38,.48), vec3(.92,.84,.66), step(-.05, vQ.y + .5 * vQ.x)), a);
    #include <colorspace_fragment>
  }`,wx=`
  uniform float uAge, uOpacity, uDay; varying vec2 vUv;
  void main() { float d = length(vUv - .5) * 2.; float a = (1. - smoothstep(.2, 1., d)) * uOpacity * uDay * (1. - uAge) * min(1., uAge * 8.);
    if (a < .01) discard; gl_FragColor = vec4(.93, .95, .97, a);
    #include <colorspace_fragment>
  }`,bx=`
  varying vec3 vW; varying vec2 vQ;
  void main() { vQ = position.xz * 2.; vec4 w = modelMatrix * vec4(position, 1.); vW = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }`,Sx=`
  uniform float uAge, uSeed, uOpacity; uniform vec3 uC;
  varying vec3 vW; varying vec2 vQ;
  ${Id}
  void main() {

    float r = length(vQ), g = atan(vQ.y, vQ.x), px = fwidth(r) + 1e-4, a = 0., n = 0.;
    for (int i = 0; i < 2; i++) {
      float k = float(i), go = clamp(uAge * (1. + .25 * k) - .10 * k, 0., 1.), way = mix(.16, .90 - .30 * k, sqrt(go)) + .030 * sin(g * 3. + uSeed * 30. + k) + .016 * sin(g * 7. - uSeed * 19.);
      n = vn3(vec3(cos(g + k) * 1.1, sin(g + k) * 1.1, uSeed * 40. + k * 9.)) - .26 * go * smoothstep(.45, .75, vn3(vec3(cos(g) * 3.1, sin(g) * 3.1, uSeed * 23. + k * 4.))); float on = n - mix(.30, .56, go) - .17 * k, thick = .034 * mix(.34, 1., abs(dot(normalize(cameraPosition.xz - vW.xz), vQ / max(r, .01)))) * smoothstep(0., .30, on) * (1. - .45 * go) * (.35 + 1.3 * vn3(vec3(cos(g) * 2.4, sin(g) * 2.4 + k * 5., uSeed * 7.)));
      a = max(a, (1. - smoothstep(thick - px, thick + px, abs(r - way))) * smoothstep(0., .03, on) * step(.001, go) * (1. - .35 * k)); }
    a *= uOpacity * (1. - smoothstep(.55, 1., uAge)) * smoothstep(0., .04, uAge);
    if (a < .02) discard;
    gl_FragColor = vec4(vec3(.80, .79, .70), a * .50);
    #include <colorspace_fragment>
  }`;function Ud({scene:e,camera:t,rand:n=Math.random}){let o=(F,O)=>F+(O-F)*n(),r=0,s=[0,1,2].map(()=>{let F={uPhase:{value:0},uAmp:{value:.05},uFlex:{value:0},uSun:{value:qd},uSea:{value:rr},uWet:{value:1}},O=new Te(new We,new at({uniforms:F,vertexShader:mx,fragmentShader:px,side:Ue,fog:!1}));return O.visible=!1,O.frustumCulled=!1,e.add(O),{mesh:O,u:F,leap:null}}),a=s[0].mesh,i=!1;function m(F){for(let O of s)O.mesh.geometry=F;i=!0}let u=xx(),h={value:.001},c=Array.from({length:6},()=>{let F={uS:{value:0},uR0:{value:.1},uR1:{value:.3},uH:{value:.3},uSeed:{value:0},uSun:{value:qd},uPx:h},O=new Te(u,new at({uniforms:F,vertexShader:hx,fragmentShader:vx,transparent:!0,depthWrite:!1,side:Ue,fog:!1}));return O.visible=!1,O.frustumCulled=!1,e.add(O),{mesh:O,u:F,t0:-1e9,life:1}}),d=new vi(.5,40).rotateX(-Math.PI/2),l=Array.from({length:6},()=>{let F={uAge:{value:0},uSeed:{value:0},uOpacity:{value:1},uC:{value:new X}},O=new Te(d,new at({uniforms:F,vertexShader:bx,fragmentShader:Sx,transparent:!0,depthWrite:!1,fog:!1}));return O.visible=!1,O.frustumCulled=!1,O.renderOrder=-1,e.add(O),{mesh:O,u:F,t0:-1e9,life:1,r:.5}}),f=new Co(1,1),v={value:1},x=Array.from({length:8},()=>{let F={uAge:{value:0},uOpacity:{value:.2},uDay:v},O=new Te(f,new at({uniforms:F,vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }",fragmentShader:wx,transparent:!0,depthWrite:!1,fog:!1}));return O.visible=!1,O.frustumCulled=!1,e.add(O),{mesh:O,u:F,t0:-1e9,life:1.3,p:new X,size:.4}}),E=160,w=new We,S=new Float32Array(E*12),g=[];for(let F=0;F<E;F++){S.set([-1,-1,0,1,-1,0,1,1,0,-1,1,0],F*12);let O=F*4;g.push(O,O+1,O+2,O,O+2,O+3)}w.setAttribute("position",new we(S,3)),w.setIndex(g),w.userData.dynamic=!0;let y=new we(new Float32Array(E*12),3),b=new we(new Float32Array(E*12),3),_=new we(new Float32Array(E*4).fill(-1e9),1),p=new we(new Float32Array(E*4),1);w.setAttribute("aP0",y),w.setAttribute("aV0",b),w.setAttribute("aT0",_),w.setAttribute("aSize",p);let z={uT:{value:0},uPx:h,uSea:{value:rr}},M=new Te(w,new at({uniforms:z,vertexShader:gx,fragmentShader:yx,transparent:!0,depthWrite:!1,side:Ue,fog:!1}));M.frustumCulled=!1,M.visible=!1,e.add(M);let k=0,T=-1;function H(F,O,V,ie=r){let de=k;k=(k+1)%E;for(let me=de*4;me<de*4+4;me++)y.setXYZ(me,F.x,F.y,F.z),b.setXYZ(me,O.x,O.y,O.z),_.setX(me,ie),p.setX(me,V);y.needsUpdate=b.needsUpdate=_.needsUpdate=p.needsUpdate=!0,T=Math.max(T,ie+1.7)}let P=null,R=0,C=[-1e9,-1e9,-1e9,-1e9];function L(F){P=F}let A=F=>F.reduce((O,V)=>r-V.t0>V.life?V:r-O.t0>r-V.t0?O:V,F[0]),D=new X,B=new X;function W(F,O,V,ie,de=0){let me=V?1+.6*de:.45,Q=V?.8:.5,se=A(c);se.t0=r,se.life=Q,se.mesh.position.set(F,rr-.01,O),se.mesh.visible=!0,se.u.uR0.value=V?.08:.04,se.u.uR1.value=V?.15*me:.08,se.u.uH.value=V?o(.29,.38)*me:o(.17,.24),se.u.uSeed.value=n();let ue=A(l);ue.t0=r+(V?.13:.07),ue.life=V?3.2:2,ue.r=V?.55*me:.3,ue.mesh.position.set(F,rr+.004,O),ue.u.uSeed.value=n(),ue.u.uC.value.set(F,rr,O);let ve=Math.round(V?o(22,34)*Math.min(me,1.4):o(8,12)),Se=se.u.uR1.value;for(let Me=0;Me<ve;Me++){let Re=o(0,Math.PI*2),He=o(55,80)*Math.PI/180,Ee=V?o(1.5,3):o(1.1,2.2);D.set(F+Math.cos(Re)*Se*.8,rr+o(.02,.12),O+Math.sin(Re)*Se*.8),B.set(Math.cos(Re)*Math.cos(He)*Ee+ie.x*.15,Math.sin(He)*Ee,Math.sin(Re)*Math.cos(He)*Ee+ie.z*.15),H(D,B,o(.015,.03),r+(V?.06:0)+o(0,.05))}if(V){let Me=A(x);Me.t0=r,Me.life=o(.7,1),Me.size=o(.35,.5)*me,Me.p.set(F,rr+o(.1,.2),O),Me.u.uOpacity.value=o(.03,.05)}if(P){let Me=R;R=(R+1)%4,P[Me].set(F,O,0,V?1:.6),C[Me]=r}}let q=new Mt,N=new Mt,Y=new _e,j=new X(0,1,0),$=new X(0,0,1),ne=new X,K=new X,oe=new X;function ee(F,O,V=o(0,Math.PI*2)){let ie=i&&s.find(Ce=>!Ce.leap);if(!ie)return!1;let de=o(.5,.66),me=o(.4,.75),Q=.55*de,se=me+Q,ue=Math.sqrt(2*se/Ma),ve=2*ue,Se=Ma*ue,Me=o(1.7,2.6),Re=Me/ve,He=(Se-Math.sqrt(Se*Se-2*Ma*Q))/Ma,Ee=n()<.55?o(.6,1):o(0,.3);return ie.leap={t0:r,L:de,dur:ve,vy:Se,vh:Re,dir:new X(Math.cos(V),0,Math.sin(V)),x0:F,z0:O,depth:Q,tOut:He,tIn:ve-He,roll:(n()<.5?-1:1)*(.15+.75*Ee),slap:Ee,kick:n()<.5?-1:1,phase:o(0,6.28),crossed:0},ie.mesh.scale.setScalar(de),ie.mesh.visible=!0,!0}let re=[];function ce(F){if(!i)return!1;let O=r,V=o(0,Math.PI*2),ie=null;for(let de of F){let me=de===ie;ie=de,me||(V=o(0,Math.PI*2)),re.push({at:O,x:de.x+(me?o(-1.6,1.6):0),z:de.z+(me?o(-1.6,1.6):0),a:V+o(-.5,.5)}),O+=me?o(.25,1.1):o(.4,2.2)}return!0}function ae(F,O,V){return V.set(F.x0+F.dir.x*F.vh*O,rr-F.depth+F.vy*O-.5*Ma*O*O,F.z0+F.dir.z*F.vh*O)}function te(F,O){let V=F.leap,ie=r-V.t0,de=F.u;if(ie>V.dur+.25){F.leap=null,F.mesh.visible=!1;return}ae(V,ie,F.mesh.position);let me=Math.max(0,ie-.05);K.set(V.dir.x*V.vh,V.vy-Ma*me,V.dir.z*V.vh),Y.lookAt(K,ne,j),q.setFromRotationMatrix(Y);let Q=Math.min(1,Math.max(0,(ie-V.tOut)/Math.max(V.tIn-V.tOut,.01)));q.multiply(N.setFromAxisAngle($,V.roll*(Q*Q*(3-2*Q)))),F.mesh.quaternion.copy(q);let se=ie-V.tOut,ue=ie<V.tOut?1:Math.exp(-Math.max(0,se)/.12);V.phase+=O*(ie<V.tOut?8:5)*6.2832,de.uPhase.value=V.phase,de.uAmp.value=.1*ue+.012,de.uFlex.value=V.kick*.5*(.15*I(.55,.95,Q)-.1*Math.exp(-Math.max(0,se)/.1)*(ie>V.tOut?1:0)),se>0&&se<.22&&n()<Math.min(1,O*50)&&(F.mesh.localToWorld(oe.set(0,0,-.42)),H(oe,K.clone().multiplyScalar(.5).add(B.set(o(-.4,.4),o(-.2,.5),o(-.4,.4))),o(.025,.045))),V.crossed===0&&ie>=V.tOut&&(V.crossed=1,ae(V,V.tOut,D),W(D.x,D.z,!1,K)),V.crossed===1&&ie>=V.tIn&&(V.crossed=2,ae(V,V.tIn,D),W(D.x,D.z,!0,K,V.slap))}function I(F,O,V){let ie=Math.min(1,Math.max(0,(V-F)/(O-F)));return ie*ie*(3-2*ie)}function Z(F){r+=F;for(let O=re.length-1;O>=0;O--)if(r>=re[O].at){let V=re.splice(O,1)[0];ee(V.x,V.z,V.a)}for(let O of s)O.leap&&te(O,F);for(let O of c){let V=(r-O.t0)/O.life;O.mesh.visible=V>=0&&V<=1,O.mesh.visible&&(O.u.uS.value=r-O.t0)}for(let O of l){let V=(r-O.t0)/O.life;O.mesh.visible=V>=0&&V<=1,O.mesh.visible&&(O.u.uAge.value=V,O.mesh.scale.setScalar(2*O.r*(.45+.55*(1-Math.pow(1-Math.min(1,V*3),2)))))}for(let O of x){let V=(r-O.t0)/O.life;O.mesh.visible=V>=0&&V<=1,O.mesh.visible&&(O.u.uAge.value=V,O.mesh.position.copy(O.p).y+=.12*V*O.life,O.mesh.quaternion.copy(t.quaternion),O.mesh.scale.setScalar(O.size*(.7+.6*V)))}if(M.visible=r<T,z.uT.value=r,M.visible&&(h.value=2*Math.tan(t.fov*Math.PI/360)/(globalThis.innerHeight||720)),P)for(let O=0;O<4;O++){let V=r-C[O];V>4.5?P[O].w=0:P[O].z=V}}return{fish:a,fishes:s.map(F=>F.mesh),setBody:m,setRipples:L,setDay(F){v.value=F},start:ee,school:ce,update:Z,splash:W,parts:{crowns:c,foams:l,mists:x,drops:M},get active(){return re.length>0||s.some(F=>F.leap)},get ready(){return i}}}var{sin:Ea,cos:fs,PI:_a,min:_r,max:zr,hypot:Mx,abs:jd}=Math,Bc=2*_a,Ex=(e,t,n)=>e+(t-e)*n,_x=.4,zx=.02,kx=1.15,Tx=new _e;var It=6,za=7,Vd=[.9,1.02,1.08,1.04,.92,.66],Ax=.088,$d={full:[0,3,1,4,0,2,5,It,It,It,It,It,za,za],light:[0,3,1,4,2,It,It,It,za,za]},Rx=[[0,.045],[.25,.25],[.5,.435],[.75,.58],[.91,.64],[.985,.61],[.99,.52],[.955,.4],[.915,.27],[.87,.135],[.815,.02],[.755,-.045],[.5,-.05],[.25,-.035],[0,-.03]],Lx=[[0,.02],[.25,.065],[.5,.065],[.67,.02],[.755,-.09],[.768,-.23],[.725,-.375],[.635,-.5],[.505,-.59],[.355,-.62],[.215,-.575],[.105,-.45],[.045,-.29],[0,-.11]],Hx=(e,t)=>{let n=e.length-1,o=_r(n-1e-6,zr(0,t*n)),r=Math.floor(o),s=o-r,a=i=>e[zr(0,_r(n,i))];return[0,1].map(i=>{let m=a(r-1)[i],u=a(r)[i],h=a(r+1)[i],c=a(r+2)[i];return .5*(2*u+(h-m)*s+(2*m-5*u+4*h-c)*s*s+(3*u-m-3*h+c)*s*s*s)})};function Bx(e,t,n){let o=Hx(t?Lx:Rx,n),r=(i,m)=>zr(0,1-jd(n-i)/m),s=zr(0,_r(1,(o[0]-.35)/.3)),a=1;return e===1&&(a+=t?.13*r(.5,.09):.1*r(.34,.07)-.05*r(.46,.12)),e>=2&&e<=4&&(a+=s*(t?.022*fs(n*Bc*11)+(e===2?0:.1*r(.5,.06)):.016*fs(n*Bc*14)+.055*r(.41,.05)-.045*r(.56,.1))),e===5&&(a-=t?.05:.03*r(.4,.2)),[o[0]*a,o[1]*a]}function Dx(e){let t={pos:[],nor:[],part:[],ink:[],index:[]},n={pos:[],nor:[],part:[],ink:[],index:[]},o=(a,i,m,u,h)=>(a.pos.push(...i),a.nor.push(...m),a.part.push(...u),a.ink.push(...h),a.pos.length/3-1);e.forEach((a,i)=>{let m=i*7%10/10,u=(c,d)=>c.forEach(([l,f,v,x,E],w)=>{let S=c[zr(0,w-1)],g=c[_r(c.length-1,w+1)],y=-(g[1]-S[1])/(jd(g[0]-S[0])+1e-6);for(let b=0;b<d;b++){let _=b/d*Bc,p=Mx(1,y),z=o(t,[f*fs(_),x+v*Ea(_),l],[fs(_)/p,Ea(_)/p,y/p],[i,0,m,a],E);if(w){let M=z-d,k=z-b+(b+1)%d;t.index.push(M,k-d,z,k-d,k,z)}}}),h=(c,d,l)=>c.forEach((f,v)=>{let x=o(t,[f[0]-d,f[1],f[2]],[0,1,0],[i,0,m,a],l);o(t,[f[0]+d,f[1]+d,f[2]],[0,1,0],[i,0,m,a],l),v&&t.index.push(x-2,x-1,x,x-1,x+1,x)});if(a<6){let c=Ax*Vd[a],d=[[.3,.28,.24],[.22,.2,.1],[.05,.036,.03],[.105,.042,.022],[.15,.075,.03],[.15,.165,.26]][a],l=d.map(v=>v*.42),f=Vd[a];u([[-.03,3e-4,3e-4,0,l],[-.0285,.0026,.0024,0,l],[-.024,.0033,.003,0,l],[-.0205,.0024,.0024,0,l],[-.016,.0044,.0044,4e-4,d],[-.008,.0054,.0052,6e-4,d],[-.001,.004,.004,0,d],[.004,.0032,.0031,0,l],[.014,.0036,.0034,-4e-4,l],[.026,.0026,.0025,-.0012,l],[.035,4e-4,4e-4,-.002,l]].map(([v,x,E,w,S])=>[v*f,x*f,E*f,w*f,S]),8);for(let v of[-1,1]){h([[v*.0014,.002,-.0275],[v*.007,.006,-.0385],[v*.012,.0085,-.048]].map(x=>x.map(E=>E*f)),42e-5*f,[.1,.075,.055]),h([[v*.0118,.0084,-.0476],[v*.013,.009,-.05]].map(x=>x.map(E=>E*f)),.0011*f,[.16,.1,.05]);for(let x of[-.016,-.009,-.003])h([[v*.003,-.003,x],[v*.009,-.004,x-.003],[v*.012,-.013,x-.001]].map(E=>E.map(w=>w*f)),4e-4*f,[.08,.06,.045])}for(let v of[-1,1])for(let x of[1,0]){let w=[.34,.72,1],S=x?5e-4:-.0085,g=o(t,[v*.0028*f,.0016,S*f],[0,1,0],[i,v*(1+x),0,a],[0,0,0]),y=w.map(b=>Array.from({length:27},(_,p)=>{let[z,M]=Bx(a,x,p/26).map(T=>T*b),k=.055*Ea(_r(1,z)*_a)+(x?0:.01);return o(t,[v*(.0028*f+z*c),.0016+k*c,S*f-M*c],[-v*.16*fs(_r(1,z)*_a),1,0],[i,v*(1+x),b,a],[z,M,p/26])}));for(let b=0;b<26;b++){t.index.push(g,y[0][b],y[0][b+1]);for(let _ of[0,1])t.index.push(y[_][b],y[_+1][b],y[_][b+1],y[_][b+1],y[_+1][b],y[_+1][b+1])}}}else if(a===It){let c=[.016,.014,.013],d=[.62,.37,.03],l=[.72,.68,.58];u([[-.018,3e-4,3e-4,-.001,c],[-.0172,.0034,.0032,-.001,c],[-.0135,.0043,.0042,-6e-4,c],[-.0112,.004,.004,0,d],[-.0085,.0068,.0066,8e-4,d],[-.0062,.0077,.0075,.001,c],[-.001,.0076,.0074,8e-4,c],[.0015,.0066,.0064,4e-4,d],[.004,.008,.0076,2e-4,d],[.0058,.0085,.0081,0,c],[.011,.0084,.0079,-8e-4,c],[.0128,.0078,.0074,-.0012,l],[.0168,.0052,.005,-.0024,l],[.019,4e-4,4e-4,-.0032,l]],10);for(let f of[-1,1]){h([[f*.0012,.0016,-.0168],[f*.0036,.0052,-.0205],[f*.0052,.0034,-.0238]],45e-5,c),[-.008,-.004,.001].forEach((v,x)=>h([[f*.0045,-.004,v],[f*.0085,-.0075,v+.001+.002*x],[f*.0075,-.0125,v+.003+.003*x]],x===2?.0013:7e-4,x===2?[.42,.22,.02]:c));for(let v of[0,1])r(i,f,v,v?.0125:.0185,v?.0052:.0068,[f*.0052,.0062,v?-.001:-.004],a,.28)}}else{let c=[.1,.3,.06],d=[.02,.2,.52],l=[.012,.022,.03],f=[.03,.16,.12],v=[[-.033,4e-4,4e-4,0,f],[-.032,.0048,.0036,0,f],[-.0285,.0062,.0046,0,f],[-.025,.005,.004,0,f],[-.0238,.0022,.0022,0,l],[-.0215,.0046,.0048,2e-4,c],[-.014,.0062,.0068,8e-4,c],[-.007,.0052,.0056,4e-4,c],[-.003,.0034,.0034,0,l]];for(let x=0;x<=18;x++){let E=x/18;v.push([E*.078,Ex(.0032,.0021,E**.6)*(1+.22*zr(0,E-.8)*5),.0024,-.0016*Ea(E*_a*.9)-.004*E*E,x%2?d:x%4?[.016,.11,.3]:l])}v.push([.08,3e-4,3e-4,-.004,l]),u(v,8);for(let x of[-1,1]){h([[x*.001,-.004,.078],[x*.0026,-.0042,.0865]],9e-4,l);for(let E of[0,1])r(i,x,E,.064,E?.0185:.015,[x*.003,.0062,E?-.005:-.015],a,E?-.1:.1)}}});function r(a,i,m,u,h,c,d,l){let f=d===It?7:12,v=-1;for(let x=0;x<=f;x++){let E=x/f,w=h*(d===It?Ea(_a*(.08+.88*E))**.7:_r(1,.22+3.2*E)**.7*(1-zr(0,(E-.72)/.28)**2.2)**.5*(m?1-.25*E:.78+.22*E)),S=-l*u*E,g=[.38,-.62].map(y=>o(n,[c[0]+i*E*u,c[1]+.04*u*Ea(E*_a),c[2]+S-y*w],[0,1,0],[a,i*(1+m),E,d],[E*u,y*w,y>0?0:1]));v>=0&&n.index.push(v,v+1,g[0],v+1,g[1],g[0]),v=g[0]}}let s=a=>{let i=new We;for(let[m,u,h]of[["position",3,a.pos],["normal",3,a.nor],["part",4,a.part],["ink",3,a.ink]])i.setAttribute(m,new Oe(h,u));return i.setIndex(a.index),i.boundingSphere=new yn(new X,1e4),i};return{solid:s(t),clear:s(n)}}var Cx=e=>`attribute vec4 part; attribute vec3 ink; uniform vec4 flyAt[${e}], flyHow[${e}]; uniform float flyClock, flyAll; varying vec4 vPart; varying vec3 vInk, vFace, vAt;
vec3 about(vec3 v, vec3 lean, float yaw) { float s = sin(lean.x), c = cos(lean.x); v = vec3(c * v.x - s * v.y, s * v.x + c * v.y, v.z); s = sin(lean.y); c = cos(lean.y); v = vec3(v.x, c * v.y - s * v.z, s * v.y + c * v.z); s = sin(yaw); c = cos(yaw); return vec3(c * v.x + s * v.z, v.y, c * v.z - s * v.x); }
void main() {
  int k = int(part.x + .5); vec4 a = flyAt[k], h = flyHow[k]; h.w *= flyAll; vec3 p = position, n = normal; vPart = part; vInk = ink;
  if (part.y != 0.) {
    float side = sign(part.y), hind = abs(part.y) - 1., up = h.z * (1. - .07 * hind), x = abs(p.x), root = .003, back = 0.;
    if (part.w > 5.5) { float bee = step(part.w, 6.5); up = mix(.10, .16 + mix(.34, .75, bee) * sin(flyClock * mix(47., 131., bee) + part.x * 2. + hind * mix(1.4, .4, bee)), h.z); back = bee * (1. - h.z) * 1.05; }
    float out_ = x - root, s = sin(back), c = cos(back), y0 = p.y, z = p.z; p.x = c * out_; p.z = z + s * out_; float t = sin(up), u = cos(up); x = p.x; p = vec3(side * (root + x * u - (y0 - .0016) * t), .0016 + x * t + (y0 - .0016) * u, p.z); x = abs(n.x) * sign(n.x * side); n = vec3(side * (x * u - n.y * t), x * t + n.y * u, n.z);
  }
  p = about(p * h.w, h.xyz, a.w) + a.xyz; vFace = about(n, h.xyz, a.w); vAt = p; vec4 e = viewMatrix * vec4(p, 1.); gl_Position = h.w < .01 ? vec4(2., 2., 2., 1.) : projectionMatrix * e;
}`,Kd=`const vec3 SUN = vec3(.840, .242, .485);

vec3 daylight(vec3 n, float thin) { float d = dot(n, SUN), lit = max(smoothstep(-.02, .13, d), .74 * thin * smoothstep(.02, .20, -d)); return mix(vec3(.47, .52, .70), vec3(1.25, 1.12, .91), lit) * (.93 + .07 * n.y); }`,Px=`float wpSpot(vec2 q, vec2 at, vec2 r, float px) { float d = length((q - at) / r); return 1. - smoothstep(1. - px / r.x, 1. + px / r.x, d); }
float wpHash(vec2 p) { return fract(sin(dot(p, vec2(27.1, 91.7))) * 43758.5); }
vec3 wingPaint(float kind, vec2 q, float r, float u, float hind, float under, float px) {
  float ang = atan(q.y + .10, q.x + .02), line = abs(fract(ang * 5.6 + .20 * q.x) - .5) * length(q + vec2(.02, .10)) / 5.6, vein = (1. - smoothstep(.0035, .0055 + px, line)) * smoothstep(.20, .42, length(q)) * (1. - smoothstep(.010, .035, px));
  float dust = mix(.55, 1., 1. - smoothstep(.10 - px, .115 + px, length(q) + .012 * sin(ang * 30.))) * (1. - smoothstep(.185 - px, .200 + px, length(q) + .020 * sin(ang * 23.))), rim = smoothstep(.17, .24, u) * (1. - smoothstep(.76, .82, u)), edge = r * rim, scale = .93 + .14 * wpHash(floor(q * 95.)) * (1. - smoothstep(.004, .012, px)); vec3 c;
  if (kind < .5) { c = vec3(.80, .78, .69); if (hind < .5) { c = mix(c, vec3(.075, .070, .066), smoothstep(.292 + px, .280 - px, length(q - vec2(1.00, .66)) + .014 * sin(ang * 46.)) * .92); c = mix(c, vec3(.060, .056, .052), max(wpSpot(q, vec2(.60, .265), vec2(.062, .056), px), .85 * wpSpot(q, vec2(.60, .065), vec2(.054, .046), px))); } else c = mix(c, vec3(.075, .070, .066), .85 * wpSpot(q, vec2(.50, .015), vec2(.060, .040), px)); c = mix(c, vec3(.36, .35, .33), dust * .7); c = mix(c, vec3(.76, .72, .38), under * (.35 + .45 * hind)); c *= 1. - .16 * vein; }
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
}`,Wx=`varying vec4 vPart; varying vec3 vInk, vFace, vAt; ${Kd}
${Px}
void main() { vec3 n = normalize(vFace), look = normalize(cameraPosition - vAt), c; vec3 wide = fwidth(vInk); float thin = 0.;
  if (part_wing(vPart.y)) { float back = step(dot(n, look), 0.); c = wingPaint(vPart.w, vInk.xy, vPart.z, vInk.z, abs(vPart.y) - 1., back, max(wide.x, wide.y)); if (back > .5) n = -n; thin = vPart.w < 1.5 ? .85 : .40; }
  else { c = vInk; float nap = pow(1. - max(dot(n, look), 0.), 2.); c += (c * .8 + .012) * nap; if (vPart.w > 6.5) c += vec3(.05, .09, .10) * pow(max(dot(n, normalize(look + SUN)), 0.), 24.) * 4.; }
  gl_FragColor = vec4(c * daylight(n, thin), 1.);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`.replace("part_wing(vPart.y)","abs(vPart.y) > .5"),Nx=`varying vec4 vPart; varying vec3 vInk, vFace, vAt; ${Kd}
void main() { vec3 n = normalize(vFace), look = normalize(cameraPosition - vAt); if (dot(n, look) < 0.) n = -n; float px = max(fwidth(vInk.x), fwidth(vInk.y)), t = vPart.z, bee = step(vPart.w, 6.5), x = vInk.x, y = vInk.y, hold = 1. - smoothstep(.0006, .0016, px);
  float lead = 1. - smoothstep(.03, .07, vInk.z), trail = smoothstep(.96, .99, vInk.z), rib = 1. - smoothstep(.00022, .00045 + px, abs(y - .0012 - .10 * x * (1. - bee))), rib2 = 1. - smoothstep(.0002, .0004 + px, abs(y + .0022 + .06 * x)), cell = 0.; vec2 g = vec2(x / .0031 + .5 * mod(floor(y / .0023), 2.), y / .0023), f = abs(fract(g) - .5); cell = smoothstep(.40, .47, max(f.x, f.y)) * hold * (1. - bee);
  float vein = clamp(max(max(lead, trail * .5), max(max(rib, rib2) * .8, cell * .55)), 0., 1.), mark = (1. - bee) * step(.80, t) * step(t, .875) * step(vInk.z, .24); vec3 film = mix(vec3(.60, .66, .62), vec3(.78, .60, .28), (1. - bee) * (.35 + .4 * t)), c = mix(film, vec3(.045, .036, .028), max(vein, mark)); float shine = pow(max(dot(n, normalize(look + SUN)), 0.), 22.) + .25 * pow(1. - max(dot(n, look), 0.), 3.);
  float a = clamp(mix(.16, .17, bee) + vein * mix(.50, .22, bee) + mark * .7 + shine * .55, 0., .92); gl_FragColor = vec4(c * daylight(n, .8) + shine * vec3(.9, .85, .7), a);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`;function Xd({scene:e,phone:t=!1}){let n=t?$d.light:$d.full,o=n.length,r=Array.from({length:o},()=>new lt),s=Array.from({length:o},()=>new lt),a={value:0},i={value:1},{solid:m,clear:u}=Dx(n),h={flyAt:{value:r},flyHow:{value:s},flyClock:a,flyAll:i},c=(y,b,_)=>{let p=new Te(y,new at({uniforms:h,vertexShader:Cx(o),fragmentShader:b,side:Ue,fog:!1,..._}));return p.frustumCulled=!1,p.visible=!1,p.matrixAutoUpdate=!1,e.add(p),p},d=c(m,Wx,{}),l=c(u,Nx,{transparent:!0,depthWrite:!1});d.name="insects",l.name="insect_wings",l.renderOrder=3;let f=y=>n.flatMap((b,_)=>(y==="butterfly"?b<6:b===y)?[_]:[]);function v(y,b,_,p,z,M,k,T,H=1){r[y].set(b,_,p,z),s[y].set(M,k,T,H)}let x=new _e,E=new Nt,w=new yn,S=y=>(w.radius=_x,w.center.set(y.x,y.y,y.z),E.intersectsSphere(w)?!0:(w.center.y=2*zx-y.y,E.intersectsSphere(w)));function g(y){let b=!1,_=!1;if(i.value>0){y.updateWorldMatrix(!0,!1);let p=x.copy(y.projectionMatrix).elements;for(let z of[0,5,8,9])p[z]/=kx;E.setFromProjectionMatrix(x.multiply(Tx.copy(y.matrixWorld).invert()));for(let z=0;z<o&&!(b&&_);z++)s[z].w>0&&!(b&&n[z]<It)&&S(r[z])&&(b=!0,_||=n[z]>=It)}d.visible=b,l.visible=_}return{mesh:d,wings:l,roll:n,of:f,pose:v,at:r,how:s,clock:a,all:i,held:!1,away:y=>{s[y].w=0},look:g,show(){let y=i.value>0;d.visible=y&&s.some(b=>b.w>0),l.visible=y&&n.some((b,_)=>b>=It&&s[_].w>0)}}}var{sin:vo,cos:ar,PI:Cc,min:Ox,max:Fx,abs:Pc,hypot:Yd,sqrt:Qd}=Math,ka=2*Cc,qx=(e,t,n)=>e+(t-e)*n,Oi=[36,52],Jo=.02,Wc=[{at:[-14.6,-14.2],r:1.5,pads:7},{at:[23.2,20.6],r:1.3,pads:5}],Ix=[[10.75,15.08,2.5],[-8.9,-18.1,2.4]],Gx=(e,t)=>{let n=e-Ze.centre[0],o=t-Ze.centre[1];return Pc(n*Ze.axis[0]+o*Ze.axis[1])<5.5&&Pc(o*Ze.axis[0]-n*Ze.axis[1])<2.4},Zd=[-.72,-.17];function Jd(e){let t=5190,n=()=>(t=Math.imul(t,1664525)+1013904223>>>0)/4294967296,o=[];for(let r of Wc){let s=[];for(let a=0;a<9e3&&s.length<r.pads;a++){let i=n()*ka,m=r.r*Qd(n()),u=r.at[0]+ar(i)*m*1.25,h=r.at[1]+vo(i)*m,c=n()*ka,d=n(),l=e(u,h);if(l==null||l<Zd[0]||l>Zd[1]||Ix.some(([v,x,E])=>Yd(u-v,h-x)<E)||Gx(u,h))continue;let f=.085+.085*d**1.3;s.some(v=>Yd(v[0]-u,v[2]-h)<.98*(v[3]+f))||s.push([u,l,h,f,c,d])}o.push(...s)}return{pads:o}}function em(e,{level:t,time:n},o=!1){let r=Jd(e).pads,s=[],a=[],i=[],m=[],u=o?16:22,h=(v,x,E)=>(s.push(...v),a.push(x[0],x[1]),i.push(...E),s.length/3-1);for(let[v,,x,E,w,S]of r){let g=S>.82?.02:.004,y=[0,.5,.86,1],b=s.length/3;y.forEach((_,p)=>{for(let z=0;z<=u;z++){let M=w+.2+(ka-.4)*z/u,k=1+.03*vo(M*5+S*30)+.02*vo(M*9),T=E*_*(p?k:0),H=p?1:0;h([v+ar(M)*T*H,Jo+.007+g*_**4*(1+.5*vo(M*3+S*9))+.0025*_*_*vo(M*4+S*20),x+vo(M)*T*H],[v,x],[S*.9,(M-w)/ka,_])}});for(let _=0;_<y.length-1;_++)for(let p=0;p<u;p++){let z=b+_*(u+1)+p;_&&m.push(z,z+1,z+u+1),m.push(z+1,z+u+2,z+u+1)}}let c=r.filter((v,x)=>x%4===1&&v[5]<.8);c.forEach(([v,,x,E,w,S],g)=>{let y=w+3,b=v+ar(y)*E*1.05,_=x+vo(y)*E*1.05,p=.07+.02*(S*7.3%1),z=g%4===3?.55:1;if([[5,1,.16,.024,1],[7,.94,.42,.021,2],[6,.74,.78,.017,2],[5,.5,1.12,.012,2]].forEach(([k,T,H,P,R],C)=>{for(let L=0;L<k;L++){let A=w+(L+C*.37)/k*ka,D=p*T,B=qx(1.35,H,z),W=ar(A),q=vo(A),N=s.length/3;for(let Y=0;Y<=3;Y++)for(let j=-1;j<=1;j++){let $=Y/3,ne=P/.024*.3*p*vo(Cc*Ox(1,.12+$*.8))**.8*(Y===3?.1:1)*j,K=D*vo(B)*$+D*.22*$*$-D*.16*(1-Pc(j))*vo(Cc*$);h([b+W*(D*ar(B)*$+.006)-q*ne,Jo+.012+.004*C+K,_+q*(D*ar(B)*$+.006)+W*ne],[v,x],[R+S*.9,j,$])}for(let Y=0;Y<3;Y++)for(let j=0;j<2;j++){let $=N+Y*3+j;m.push($,$+1,$+3,$+1,$+4,$+3)}}}),z===1)for(let k=0;k<14;k++){let T=k*2.4,H=.004+.016*Qd(k/14),P=ar(T),R=vo(T),C=Jo+.03+.014*(1-k/20),L=s.length/3;h([b+P*H*.5-R*.002,Jo+.018,_+R*H*.5+P*.002],[v,x],[3,0,0]),h([b+P*H*.5+R*.002,Jo+.018,_+R*H*.5-P*.002],[v,x],[3,0,0]),h([b+P*H*1.3,C,_+R*H*1.3],[v,x],[3,0,1]),m.push(L,L+1,L+2)}});let d=new We;d.setAttribute("position",new Oe(s,3)),d.setAttribute("floats",new Oe(a,2)),d.setAttribute("made",new Oe(i,3)),d.setIndex(m),d.computeVertexNormals();{let v=d.attributes.normal;for(let x=0;x<v.count;x++)v.getY(x)<0&&v.setXYZ(x,-v.getX(x),-v.getY(x),-v.getZ(x))}let l=new ft({side:Ue});l.name="water_lilies",l.customProgramCacheKey=()=>"water-lilies",l.onBeforeCompile=v=>{Object.assign(v.uniforms,{lilyLevel:t,lilyTime:n}),v.vertexShader=`attribute vec2 floats; attribute vec3 made; uniform float lilyLevel, lilyTime; varying vec3 vLily;
`+v.vertexShader.replace("#include <begin_vertex>",`vec3 transformed = position; vLily = made;
      { vec2 arm = position.xz - floats; float a = lilyTime * .62 + floats.x * 1.9 + floats.y * 1.3; transformed.y += lilyLevel - ${Jo.toFixed(3)} + .0016 * sin(a * 1.7) + dot(arm, vec2(sin(a), cos(a * .83))) * .018; transformed.xz += .012 * vec2(sin(a * .57), cos(a * .43)); transformed = mix(transformed, vec3(floats.x, ${(Jo-.05).toFixed(3)}, floats.y), smoothstep(${Oi[0].toFixed(1)}, ${Oi[1].toFixed(1)}, distance(cameraPosition.xz, floats))); }`),v.fragmentShader=`varying vec3 vLily;
`+v.fragmentShader.replace("#include <color_fragment>",Ux)};let f=new Te(d,l);return f.name="water_lilies",f.userData.pads=r.length,f.userData.flowers=c.length,d.computeBoundingSphere(),f}var Dc={toward:[-.866,-.5],run:1.02};function tm(e,{level:t},n=!1){let o=n?9:14,r=[],s=[],a=[];for(let[h,,c,d,l]of Jd(e).pads){let f=Fx(.03,Jo-e(h,c)),v=f*Dc.run;for(let[x,E,w,S,g,y]of[[-.012,-.008,1.02,1.2,0,.34],[Dc.toward[0]*v,Dc.toward[1]*v,.84,1.1+.35*f,f/1.33,.52*Math.exp(-f*.9)]]){let b=r.length/3,_=h+x,p=c+E,z=(M,k,T)=>{r.push(_+ar(k)*d*M,Jo+.0035,p+vo(k)*d*M),s.push(g,T)};z(0,0,y);for(let[M,k]of[[w*.82,y],[w*S,0]])for(let T=0;T<o;T++)z(M,l+T/o*ka,k);for(let M=0;M<o;M++){let k=b+1+M,T=b+1+(M+1)%o;a.push(b,T,k,k,T,k+o,T,T+o,k+o)}}}let i=new We;i.setAttribute("position",new Oe(r,3)),i.setAttribute("shade",new Oe(s,2)),i.setIndex(a),i.computeBoundingSphere();let m=new at({uniforms:{lilyLevel:t},transparent:!0,depthWrite:!1,fog:!1,side:Ue,vertexShader:`attribute vec2 shade; uniform float lilyLevel; varying float vShade; void main() { vec3 p = position; p.y += lilyLevel - ${Jo.toFixed(3)}; float far = distance(cameraPosition.xz, p.xz); vShade = shade.y * (1. - smoothstep(${(Oi[0]*.7).toFixed(1)}, ${Oi[0].toFixed(1)}, far)); p.xz += (cameraPosition.xz - p.xz) * shade.x / (shade.x + max(.05, cameraPosition.y - p.y)); gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.); }`,fragmentShader:`varying float vShade; void main() { gl_FragColor = vec4(.010, .034, .040, vShade);
      #include <colorspace_fragment>
    }`}),u=new Te(i,m);return u.name="lily_shade",u.renderOrder=2,u}var Ux=`
{ float kind = floor(vLily.x + .0001), id = (vLily.x - kind) / .9; vec3 c;
  if (kind < .5) { float k = vLily.z, a = vLily.y * 6.28318, foot = fwidth(vLily.z), near = 1. - smoothstep(.05, .20, foot); float vein = abs(fract(vLily.y * 17. + .5) - .5) * 2.; vein = smoothstep(.16 + .10 * k, .02, vein) * smoothstep(.05, .3, k); float web = smoothstep(.30, .0, abs(fract(k * 7. + .25 * sin(a * 17.)) - .5)) * .3 * smoothstep(.2, .6, k);
    c = mix(vec3(.062, .170, .040), vec3(.185, .330, .070), fract(id * 7.31)); c = mix(c, vec3(.340, .390, .090), .55 * step(.86, fract(id * 13.7))); c *= .84 + .22 * k + .10 * sin(a * 3. + id * 20.); c = mix(c, c * 1.55 + .015, vein * .62 * near + web * near * .4); c = mix(c, vec3(.300, .110, .045), .70 * smoothstep(.90, 1., k + .03 * sin(a * 6. + id * 40.))); c = mix(c, vec3(.330, .245, .070), .6 * smoothstep(.55, .9, sin(a * 2. + id * 31.) * sin(k * 5. + id * 17.)));
    if (!gl_FrontFacing) c = mix(c, vec3(.260, .090, .060), .0); }
  else if (kind < 1.5) { c = mix(vec3(.360, .420, .190), vec3(.880, .760, .700), smoothstep(.05, .7, vLily.z)); }
  else if (kind < 2.5) { c = mix(vec3(.860, .610, .520), vec3(.960, .930, .850), smoothstep(.0, .55, vLily.z)); c *= .93 + .07 * sin(vLily.y * 14.) * (1. - smoothstep(.1, .4, fwidth(vLily.y))); c *= mix(.72, 1.06, smoothstep(.0, .5, vLily.z)); }
  else c = mix(vec3(.760, .370, .030), vec3(.980, .720, .110), vLily.z);
  diffuseColor.rgb = c; }
`;function Nc(e,t,n,o,r){let s=t*n-e*o,a=e*n+t*o-r,i=.5+.5*Math.sin(.4*a+1.35*Math.sin(.19*s+.6*Math.sin(.05*a))+.8*Math.sin(.083*s-.021*r+1.7));return i*i*(1.5-.5*i)}function Oc(e,t,n,o,r,s){let a=Nc(t,n,o,r,s*1.7),i=.5+1.15*a,m=.95*a-.12,u=i*Math.sin(m),h=i*Math.cos(m),c=e[0],d=e[1];return e[0]=c*h-d*u,e[1]=c*u+d*h,e}var us=.02,Ta={c:new X(31.3,11.5,-3.2),r:3.4,y0:8.5,y1:14.5};function om(e){let t=e>>>0;return()=>{t=t+1831565813>>>0;let n=t;return n=Math.imul(n^n>>>15,n|1),n^=n+Math.imul(n^n>>>7,n|61),((n^n>>>14)>>>0)/4294967296}}var Ht=(e,t,n)=>{let o=Math.min(1,Math.max(0,(n-e)/(t-e)));return o*o*(3-2*o)};function Vx(e,t={},{side:n=Ue,blending:o=Q1}={}){return new at({uniforms:{uColor:{value:new Ne},uColor2:{value:new Ne},uAlpha:{value:1},uT:{value:0},...t},vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`uniform vec3 uColor, uColor2; uniform float uAlpha, uT; varying vec2 vUv;
      void main(){ vec2 p = vUv; float aa = fwidth(p.x) + fwidth(p.y); vec4 o = vec4(0.); ${e}
        o.a *= uAlpha; if (o.a < 0.02) discard; gl_FragColor = o;
        #include <colorspace_fragment>
      }`,transparent:!0,depthWrite:!1,side:n,blending:o,fog:!1})}function nm({scene:e,camera:t,groundY:n,still:o=!1,lightTier:r=!1,wind:s=null,seed:a=Math.random()*1e9|0}){let i=om(a),m=(G,U)=>G+(U-G)*i(),u=0,h=new X,c=new X;function d(G,U,J=.7){t.getWorldDirection(h),h.y=0,h.lengthSq()<1e-6&&h.set(0,0,-1),h.normalize();let fe=Math.atan2(h.x,h.z)+(i()-.5)*J,pe=m(G,U);return new X(t.position.x+Math.sin(fe)*pe,0,t.position.z+Math.cos(fe)*pe)}let l=Xd({scene:e,phone:r}),f=l.of("butterfly").map(G=>({id:G,ph:i()*10,pos:new X,vel:new X,goal:null,rest:0,h:.85,yaw:i()*6.28,perch:null,sat:0,stay:0,open:1,shown:!1,beat:i()*6.28,pace:[26,21,23,21,25,31][l.roll[G]],lift:0,nod:0,bank:0,up:0,glide:0,calm:m(1,4),kick:0,next:0,sink:0})),v={x:0,z:0,c:0};function x(G,U){let J=s?.();return v.c=J?Nc(G,U,J.x,J.y,J.z):0,v.x=J?J.x*(.08+.42*v.c):0,v.z=J?J.y*(.08+.42*v.c):0,v}function E(G,U,J){let fe=l.roll[G.id],pe=fe===1||fe>1&&fe<5;G.calm-=U,pe&&G.calm<0&&J<.6&&(G.glide=m(.3,.8),G.calm=m(1.6,5)+G.glide),G.glide=Math.max(0,G.glide-U),G.glide||(G.beat+=U*G.pace*(.82+.45*J+.1*Math.sin(u*1.3+G.ph)));let be=Math.sin(G.beat+.55*Math.sin(G.beat)),Be=G.glide>0,Xe=Be?.34+.05*Math.sin(u*9+G.ph)+.1*v.c:.6+.7*be;return G.open+=(Xe-G.open)*(Be?Math.min(1,U*14):Math.min(1,U*60)),G.sink+=((Be?1:0)-G.sink)*Math.min(1,U*5),G.lift=Be?0:-.013*Math.sin(G.beat+.55*Math.sin(G.beat)-.5),G.nod=Be?-.05:.09*Math.cos(G.beat),be}let w=[],S={x0:-14,x1:38,z0:-20,z1:18},g=()=>!1;function y(G,U,J){for(let fe=0;fe<30;fe++){let pe=G?new X(G.x+m(-J,J),0,G.z+m(-J,J)):new X(m(S.x0,S.x1),0,m(S.z0,S.z1));if(!(G&&Math.hypot(pe.x-G.x,pe.z-G.z)<U)&&n(pe.x,pe.z)>.25&&!g(pe.x,pe.z))return pe}return null}let b=!1,_=!1,p=m(15,35);function z(G){let U=f[0],J=G?new X(G.x,0,G.z):y(d(5,8,.3),0,1.5);return J?(U.pos.set(J.x,n(J.x,J.z)+U.h,J.z),U.goal=y(J,1,3),_=!0,!0):!1}let M=(G,U)=>(G[0]-U[0])**2+(G[1]-U[1])**2+(G[2]-U[2])**2;function k(G,U){let J=U?[U]:w.filter(fe=>fe[3]>1&&(fe[0]-G.pos.x)**2+(fe[2]-G.pos.z)**2<49&&!f.some(pe=>pe!==G&&pe.perch&&M(pe.perch,fe)<.06));return J.length?(G.perch=U||J[Math.floor(i()*J.length)],G.sat=0,G.stay=m(9,26),!0):!1}let T=[0,1,0],H={lean:0,pitch:0};function P([G,U,J],fe){let pe=Math.cos(fe),be=Math.sin(fe);return H.lean=-Math.asin(Math.max(-1,Math.min(1,pe*G-be*J))),H.pitch=Math.atan2(be*G+pe*J,U),H}function R(G,U,J,fe){let pe=G.perch,be=pe[4]?.n||T,Be=pe[0]+.013*be[0],Xe=pe[1]+.013*be[1],vt=pe[2]+.013*be[2],Rt=c.set(Be-G.pos.x,0,vt-G.pos.z),ut=Rt.length(),xt=0,mo=0,Do=0;if(x(G.pos.x,G.pos.z),G.sat){G.sat+=U,G.pos.lerp(c.set(Be,Xe,vt),Math.min(1,U*5)),Do=1,G.sat>G.shift&&(G.turn=G.yaw+m(-1.1,1.1),G.shift=G.sat+m(2.5,7)),C(G,G.turn??G.yaw,U*1.6);let Kt=.16+1.3*Ht(-.1,.75,Math.sin(J*.55)+.35*Math.sin(J*1.9))*(1-.75*Ht(.55,.95,v.c));G.open+=(Kt-G.open)*Math.min(1,U*3.2),(G.sat>G.stay||t.position.distanceToSquared(G.pos)<.12)&&(G.perch=null,G.rest=0,G.goal=y(G.pos,2,6)||y()||G.goal,G.vel.set(0,0,.6),G.lift=G.nod=0,G.beat=1.2,G.up=.9)}else{let Kt=Math.min(1.1,.22+ut*.9),es=Math.atan2(Rt.z,Rt.x)+Math.min(1,ut)*(.8*Math.sin(J*.9)+.5*Math.sin(J*2.3));G.vel.lerp(c.set(Math.cos(es)*Kt,0,Math.sin(es)*Kt),Math.min(1,U*4)),ut<.25?(G.pos.x+=(Be-G.pos.x)*Math.min(1,U*3.5),G.pos.z+=(vt-G.pos.z)*Math.min(1,U*3.5)):(G.pos.addScaledVector(G.vel,U),G.pos.x+=.5*v.x*U,G.pos.z+=.5*v.z*U);let li=Xe+Math.min(.7,ut*.6)+.06*Math.sin(J*3.1)*Math.min(1,ut);G.pos.y+=(li-G.pos.y)*Math.min(1,U*3),G.vel.lengthSq()>1e-4&&ut>.12&&C(G,Math.atan2(-G.vel.x,-G.vel.z),U*7),G.glide=0,G.calm=Math.max(G.calm,.5),E(G,U,.5);let wr=Math.min(1,ut*6);xt=G.lift*wr,mo=G.nod*wr+.22*(1-wr),Do=1-Ht(.02,.25,ut+Math.abs(Xe-G.pos.y)),ut<.02&&Math.abs(Xe-G.pos.y)<.02&&(G.sat=.001,G.turn=G.yaw,G.shift=m(2,5))}let gn=Ht(.12,0,Math.hypot(Be-G.pos.x,vt-G.pos.z)+Math.abs(Xe-G.pos.y)),yr=P(be,G.yaw);l.sit?.(G.id,G.perch&&pe[4]?.root?pe[4]:null,Do),l.pose(G.id,G.pos.x,G.pos.y+xt,G.pos.z,G.yaw,gn*yr.lean+.03*Math.sin(J*1.3),gn*yr.pitch+(1-gn)*(.1+mo),G.open,fe)}let C=(G,U,J)=>{G.yaw+=Math.atan2(Math.sin(U-G.yaw),Math.cos(U-G.yaw))*Math.min(1,J)},L=l.of(It).map(G=>({id:G,from:null,to:null,t0:0,fly:1,hold:1,ph:i()*9,yaw:0})),A=14,D=4,B=G=>M([t.position.x,t.position.y,t.position.z],G),W=()=>w[Math.floor(i()*w.length)];function q(G){let U=G.to||W(),J=null;if(!G.to||B(U)>A*A)for(let fe=0;fe<40;fe++){let pe=W(),be=B(pe);if(be>D*D&&be<A*A){U=pe;break}}for(let fe=0;fe<60;fe++){let pe=W(),be=M(pe,U);be>.004&&be<9&&!L.some(Be=>Be.to===pe)&&(!J||be<M(J,U)&&i()<.85)&&(J=pe)}G.from=U,G.to=J||U,G.t0=u,G.fly=.7+Math.sqrt(M(G.from,G.to))/.85,G.hold=m(1.2,5)}function N(G){if(!w.length||o&&!Y){for(let U of L)l.away(U.id);return}for(let U of L){let J=U.to&&u-U.t0>U.fly&&(t.position.x-U.to[0])**2+(t.position.y-U.to[1])**2+(t.position.z-U.to[2])**2<.16;(!U.to||J||u-U.t0>U.fly+U.hold)&&q(U);let fe=U.from,pe=U.to,be=Math.min(1,(u-U.t0)/U.fly),Be=Ht(0,.86,be),Xe=Ht(0,.22,be)*(1-Ht(.8,1,be)),vt=u*1.7+U.ph,Rt=pe[0]-fe[0],ut=pe[2]-fe[2],xt=be>=1,mo=Math.max(0,u-U.t0-U.fly),Do=fe[4]?.n||T,gn=pe[4]?.n||T;!xt&&be>.04&&be<.8&&Rt*Rt+ut*ut>1e-4&&C(U,Math.atan2(-Rt,-ut)+.35*Math.sin(vt*2.1),G*7);let yr=xt?1.1*Math.sin(mo*.9+U.ph)*Ht(0,1.2,mo):0,Kt=xt?1:Ht(.86,1,be),es=P(xt||Kt?gn:Do,U.yaw+yr),li=xt?1:Math.max(Kt,1-Ht(0,.1,be)),wr=[0,1,2].map(vc=>Do[vc]+(gn[vc]-Do[vc])*Be),hc=.0115+.1*Xe;x(U.to[0],U.to[2]);let K1=Xe*.05,j3=fe[0]+Rt*Be+wr[0]*hc+K1*Math.sin(vt*3.1)+Xe*.1*v.x*v.c,K3=fe[1]+(pe[1]-fe[1])*Be+wr[1]*hc+Xe*(.03+.035*Math.sin(vt*2.3)),X3=fe[2]+ut*Be+wr[2]*hc+K1*Math.cos(vt*2.7)+Xe*.1*v.z*v.c,X1=be<.5?fe:pe;l.sit?.(U.id,X1[4]?.root?X1[4]:null,be<.5?1-Ht(0,.22,be):Ht(.75,1,be)),l.pose(U.id,j3,K3,X3,U.yaw+yr,li*es.lean+Xe*.16*Math.sin(vt*3.1+.8),li*es.pitch+(xt?.2+.1*Math.sin(mo*5.2)*Ht(-.2,.5,Math.sin(mo*1.3)):-.12*Xe),xt?Ht(.22,0,mo):1)}}let Y=!1,j=new X;function $(G){if(b||(b=!0,f.forEach(U=>{let J=y();J&&(U.pos.set(J.x,n(J.x,J.z)+.85,J.z),U.goal=y(J,2,8))})),o&&!_){f.forEach(U=>l.away(U.id));return}if(!o&&u>=p){let U=f[Math.floor(i()*f.length)],J=y(d(4,9,.5),0,1.5);J&&(U.goal=J),p=u+m(30,70)}f.forEach((U,J)=>{if(!U.goal)return;let fe=u+U.ph,pe=U.perch,be=!o||U===f[0]||U.stay>1e5?1:0;if(pe){R(U,G,fe,be);return}x(U.pos.x,U.pos.z),l.sit?.(U.id,null);let Be=c.set(U.goal.x-U.pos.x,0,U.goal.z-U.pos.z),Xe=Be.length();if(Xe<.6&&(U.rest+=G,U.rest>m(.5,3))){if(w.length&&i()<.3&&k(U))return;U.goal=i()<.75?y(U.pos,2,7)||U.goal:y()||U.goal,U.rest=0}(U.next-=G)<0&&(U.next=m(.25,1.3),U.kick=m(-1,1),U.up=m(-.1,.28));let vt=Math.atan2(Be.z,Be.x)+.8*Math.sin(fe*.9)+.5*Math.sin(fe*2.3+J)+U.kick,Rt=(Xe<.6?.35:1.1)*(.75+.35*Math.sin(fe*3.1));if(U.vel.lerp(j.set(Math.cos(vt)*Rt+v.x,0,Math.sin(vt)*Rt+v.z),Math.min(1,G*3.6)),g(U.pos.x,U.pos.z)){let Kt=y();Kt&&(U.pos.set(Kt.x,n(Kt.x,Kt.z)+U.h,Kt.z),U.goal=y(Kt,2,8)||Kt)}else g(U.pos.x+U.vel.x*G,U.pos.z+U.vel.z*G)?(U.vel.multiplyScalar(-.6),U.goal=y(U.pos,2,7)||y()||U.goal):U.pos.addScaledVector(U.vel,G);g(U.goal.x,U.goal.z)&&(U.goal=y(U.pos,2,7)||y()||U.goal);let ut=n(U.pos.x,U.pos.z);!(ut>.1)&&U.goal&&(U.goal=y(U.pos,0,4)||y());let mo=Math.max(ut,.02)+U.h+.26*Math.sin(fe*.8+J)+(U.up||0)-.22*U.sink,Do=mo-U.pos.y;E(U,G,Ht(-.15,.45,Do)),U.pos.y+=Do*Math.min(1,G*(U.glide?1.6:3.4));let gn=U.yaw;U.vel.lengthSq()>.001&&C(U,Math.atan2(-(U.vel.x-v.x),-(U.vel.z-v.z)),G*9);let yr=Math.max(-.6,Math.min(.6,Math.atan2(Math.sin(U.yaw-gn),Math.cos(U.yaw-gn))/Math.max(G,.004)*.16));U.bank=(U.bank||0)+(yr-(U.bank||0))*Math.min(1,G*7),l.pose(U.id,U.pos.x,U.pos.y+U.lift,U.pos.z,U.yaw,U.bank+.06*Math.sin(fe*1.7),.12+U.nod+.25*Math.max(-.4,Math.min(.6,Do)),U.open,be)})}let ne=l.of(za).map(G=>({id:G,pos:new X,yaw:0,from:new X,to:new X,t0:0,hold:0})),K=null,oe=m(8,18);function ee(){t.getWorldDirection(h);let G=Wc.filter(({at:[U,J]})=>{let fe=U-t.position.x,pe=J-t.position.z,be=Math.hypot(fe,pe);return be>2&&be<24&&(fe*h.x+pe*h.z)/be>.3});if(G.length){let{at:[U,J]}=G[Math.floor(i()*G.length)];return new X(U,us,J)}for(let U=0;U<24;U++){let J=d(3,16,1.1),fe=n(J.x,J.z);if(fe>-.25&&fe<.18)return J.y=Math.max(fe,us),J}return null}function re(G){let U=G||ee();if(!U)return!1;let J=i()<.6?1:2;return K={t0:u,dur:m(26,48),c:U,n:J},ne.forEach((fe,pe)=>{let be=m(0,6.283);fe.to.set(U.x+m(-1,1),U.y+m(.9,1.4),U.z+m(-1,1)),fe.from.set(fe.to.x+7*Math.cos(be),fe.to.y+1.2,fe.to.z+7*Math.sin(be)),fe.t0=u,fe.dur=1.3,fe.hold=m(.6,2),fe.pos.copy(fe.from),fe.yaw=Math.atan2(fe.from.x-fe.to.x,fe.from.z-fe.to.z),fe.look=0,pe>=J&&l.away(fe.id)}),!0}let ce=0;function ae(){let G=Math.min(.1,Math.max(0,u-ce));if(ce=u,!K){!o&&u>=oe&&!re()&&(oe=u+10);return}let U=u-K.t0;if(U>K.dur){K=null,ne.forEach(J=>l.away(J.id)),oe=u+m(14,40);return}ne.forEach((J,fe)=>{if(fe>=K.n)return;let pe=(u-J.t0)/J.dur;if(pe>=1&&u-J.t0>J.dur+J.hold){J.from.copy(J.pos);let xt=K.c;J.to.set(xt.x+m(-2.2,2.2),0,xt.z+m(-2.2,2.2)),J.to.y=Math.max(n(J.to.x,J.to.z),us)+m(.85,1.5),U>K.dur-2&&(J.to.y+=6),J.t0=u,J.dur=.24+.1*J.to.distanceTo(J.from),J.hold=i()<.3?m(.12,.4):m(.7,2.6),J.look=m(-1.1,1.1)}let be=1-Math.pow(1-Math.min(1,pe),2.4),Be=Ht(1,1.6,pe);J.pos.lerpVectors(J.from,J.to,be),x(J.pos.x,J.pos.z);let Xe=u*(1.3+.23*fe)+fe*2.1;J.pos.x+=Be*(.1*v.x+.05*Math.sin(Xe)),J.pos.z+=Be*(.1*v.z+.05*Math.sin(Xe*.81+1)),J.pos.y+=Be*(.035*Math.sin(Xe*1.37)+.008*Math.sin(u*11+fe));let vt=J.to.x-J.from.x,Rt=J.to.z-J.from.z;if(vt*vt+Rt*Rt>1e-6){let xt=Math.atan2(-vt,-Rt)+(pe>1.35?J.look:0);J.yaw+=Math.atan2(Math.sin(xt-J.yaw),Math.cos(xt-J.yaw))*(1-Math.exp(-G*(pe>1?5:14)))}let ut=pe>0&&pe<1.2?Math.sin(pe/1.2*6.283):0;l.pose(J.id,J.pos.x,J.pos.y,J.pos.z,J.yaw,.12*Math.sin(u*2.1+fe)*Be,-.3*ut,1,Math.max(0,Math.min(1,U/.25,(K.dur-U)/.8)))})}let te=Ud({scene:e,camera:t,rand:i}),I=m(4,7),Z=new Nt,F=new _e,O=new X(10,us+.4,0),V=(G,U)=>{let J=n(G,U);return J===0||J<-.2},ie=[0,1,2,3,4,5,6,7].map(G=>[7*Math.cos(G*Math.PI/4),7*Math.sin(G*Math.PI/4)]),de=[10.75,15.08],me=G=>V(G.x,G.z)&&Math.hypot(G.x-de[0],G.z-de[1])>20&&ie.every(([U,J])=>n(G.x+U,G.z+J)<.05),Q=G=>[0,1,2,3,4,5,6,7].some(U=>{let J=U*Math.PI/4;return[11,16,21].some(fe=>n(G.x+Math.cos(J)*fe,G.z+Math.sin(J)*fe)>.05)});function se(){for(let G=0;G<80;G++){let U=new X(m(-40,62),us+.4,m(-38,48)),J=U.distanceTo(t.position);if(Z.containsPoint(U)&&J>8&&J<O.distanceTo(t.position)+4&&me(U)&&Q(U))return U}for(let G=0;G<24;G++){let U=d(12,40,.8);if(me(U))return U}return null}function ue(G){t.updateMatrixWorld(),F.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),Z.setFromProjectionMatrix(F);let U=G||se();if(!U)return!1;let J=i()<.35?1:i()<.55?2:3,fe=[U];for(let pe=1;pe<J;pe++)fe.push(i()<.45?fe[pe-1]:se()||fe[pe-1]);return te.school(fe)}let ve=!1;function Se(G){if(ve=G,G)for(let U of[...te.fishes,...Object.values(te.parts).flat().map(J=>J.mesh)])U&&(U.visible=!1)}function Me(G){ve||(te.update(G),!te.active&&!o&&u>=I&&(I=u+(ue()?m(12,22):2)))}let Re=`
    vec2 q = (p - .5) * 2.; float saw = abs(fract(q.y * 7. + abs(q.x) * 1.5) - .5), rib = q.x - .10 * sin(q.y * 2.2), lit = step(0., rib);
    float d = abs(rib) / (.60 * (1. - q.y * q.y) * (1. - .25 * q.y) + .07 * saw + .001), stem = step(q.y, -.80) * (1. - smoothstep(.03, .03 + 2. * aa, abs(rib)));
    o.a = max((1. - smoothstep(1. - aa * 4., 1. + aa * 4., d)) * step(-.90, q.y), stem);
    float fine = 1. - smoothstep(.02, .10, aa), vein = max(1. - smoothstep(.02, .06, abs(rib)), .5 * (1. - smoothstep(.03, .10, abs(fract(q.y * 3.5 - abs(rib) * 1.6) - .5)))) * fine;
    float dry = step(1.15, d + .55 * sin(q.y * 9. + rib * 5.) * .5 + .4 * q.y);
    o.rgb = uColor * mix(vec3(.62, .66, .74), vec3(1.22, 1.16, .98), lit); o.rgb = mix(o.rgb, o.rgb * vec3(1.25, .72, .45), .8 * dry); o.rgb = mix(o.rgb, uColor * 1.5, .55 * vein);`,He=Array.from({length:5},()=>{let G=Vx(Re),U=new Te(new Co(.13,.21),G);return U.visible=!1,e.add(U),{l:U,m:G,st:null}}),Ee=m(60,180);function Ce(G){let U=He.find(be=>!be.st);if(!U)return;let J=m(0,Math.PI*2),fe=Ta.r*Math.sqrt(i()),pe=G||new X(Ta.c.x+Math.cos(J)*fe,m(Ta.y0,Ta.y1),Ta.c.z+Math.sin(J)*fe);U.st={t0:u,p0:pe.clone(),fall:m(.55,.85),sway:m(.25,.5),per:m(1.3,2.2),ph:m(0,6),a:m(0,6.283),turn:m(-1.1,1.1),tilt:m(.7,1.15),drift:new ke(m(-.1,.12),m(-.12,.12)),gone:new ke,landed:-1,lie:new Mt},U.m.uniforms.uColor.value.set(i()<.6?"#7d9a3c":i()<.5?"#b7a640":"#a7863a"),U.l.visible=!0,U.l.position.copy(pe)}let mt=0,rt=new X,St=new X(0,1,0),ro=new Mt,jt=new Mt().setFromAxisAngle(new X(1,0,0),-Math.PI/2);function uo(){let G=Math.min(.1,Math.max(0,u-mt));mt=u,!o&&u>=Ee&&(t.position.distanceTo(Ta.c)<70&&Ce(),Ee=u+m(120,300)),He.forEach(U=>{let J=U.st;if(!J)return;let fe=u-J.t0;if(J.landed<0){let pe=J.p0.y-J.fall*fe;x(U.l.position.x,U.l.position.z),J.gone.x+=(J.drift.x+1.5*v.x)*G,J.gone.y+=(J.drift.y+1.5*v.z)*G;let be=fe*6.283/J.per+J.ph,Be=Math.sin(be),Xe=Ht(0,.8,fe),vt=Math.cos(J.a+.25*fe*J.turn),Rt=Math.sin(J.a+.25*fe*J.turn),ut=J.p0.x+J.gone.x+J.sway*Xe*Be*vt,xt=J.p0.z+J.gone.y+J.sway*Xe*Be*Rt,mo=n(ut,xt)+.03;pe+=.45*J.sway*Xe*Be*Be,U.l.position.set(ut,Math.max(pe,mo),xt),U.l.quaternion.setFromAxisAngle(rt.set(-Rt,0,vt),J.tilt*Xe*(Be+.18*Math.sin(be*2.7))).multiply(ro.setFromAxisAngle(St,J.ph+J.turn*fe+.5*Be)).multiply(jt),pe<=mo&&(J.landed=u,J.lie.setFromAxisAngle(rt,m(-.25,.25)).multiply(ro).multiply(jt))}else{let pe=(u-J.landed)/6;U.l.quaternion.slerp(J.lie,1-Math.exp(-G*9)),U.m.uniforms.uAlpha.value=1-Ht(.5,1,pe),pe>1&&(U.st=null,U.l.visible=!1,U.m.uniforms.uAlpha.value=1)}})}let Wt=null,gr=null,vn=null,Ko=!1,xn=!1,Kn=!1,Xo=m(6,12),Xn={get flying(){return Ko},get gulls(){return Wt},others:!1,day(G){Wt?.day(G)},lit(G){Xn.by=G,Wt?.lit(G)},by:null},ai=()=>{gr||=Xt(()=>import("./island-gulls-JR6P4L6W.js"),"the gulls").then(({createIslandGulls:G})=>{Wt=G({scene:e,camera:t,phone:r,rand:i,...vn}),Wt.lit(Xn.by)}).catch(G=>console.warn("the gulls did not load; none fly",G))};function ea(){if(!(!vn||o&&!Kn)){if(!Wt){(xn||u>Xo-4)&&ai();return}!Ko&&Wt.ready&&(xn||u>=Xo&&!ve&&!Xn.others)&&(xn=!1,Ko=!0,Wt.start(u)),!Wt.update(u,Xn.others)&&Ko&&(Ko=!1,Xo=u+m(25,50))}}for(let G of[l.mesh,l.wings])G.userData.soon=!0;function si(G){te.setRipples(G)}let Eo=null,Ja=!1;function ta(){let G=t.position,U=(!o||Ja)&&!ve&&G.x>6&&G.x<39&&G.y<9&&Math.abs(G.z)<18;if(U&&Ke(),Eo){Eo.visible=U;let J=Eo.material.uniforms,fe=s?.();J.seconds.value=u,fe&&J.gust.value.copy(fe)}}function Ke(){if(!Eo){let G=om(361),U=[];for(let fe=0;fe<(r?44:92);fe++){let pe=12+17*G(),be=15*G()-8,Be=n(pe,be);Be>.2&&U.push(pe,Be+.33,be)}if(!U.length)return null;let J=new We;J.setAttribute("position",new Oe(U,3)),J.computeBoundingSphere(),J.boundingSphere.radius+=2.5,Eo=new Sf(J,new at({uniforms:{seconds:{value:u},gust:{value:new X(.92,.39,0)}},transparent:!0,depthWrite:!1,vertexShader:`uniform float seconds; uniform vec3 gust; varying float light;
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
          }`})),Eo.name="meadow_seeds",Eo.visible=!1,e.add(Eo)}return Eo}function Yn(G){l.held||(l.clock.value=u%512,$(G),N(G),ae(),l.show())}function pc(G){o||(u+=G),ta(),Yn(G),Me(o?0:G),uo(),ea()}function ii(G,U){G==="seeds"?(Ja=!0,ta()):G==="butterflies"?z(U&&new X(...U)):G==="bees"?Y=!0:G==="settle"?f.forEach((J,fe)=>{let pe=w.filter(Be=>Be[3]>1);U&&pe.sort((Be,Xe)=>M(Be,U)-M(Xe,U));let be=pe.at((fe*5+3)%11);be&&(_=!0,J.goal=new X(be[0],be[1],be[2]),J.pos.set(be[0],be[1]+.012,be[2]),J.yaw=fe*2.1,k(J,be),J.sat=.001,J.stay=1e6,J.pos.y=be[1])}):G==="dragonflies"?re(U&&new X(...U)):G==="fish"?ue(U&&new X(...U)):G==="leaf"?Ce(U&&new X(...U)):G==="flock"?(xn=Kn=!0,ea()):G==="gull"&&(Kn=!0,ai(),Wt?.visit.now(u))}function ci(G){u+=G,ta(),Yn(G),Me(G),uo(),ea()}return{update:pc,show:ii,step:ci,sow:Ke,setRipples:si,setQuiet:Se,overPost(G){vn=G},setKeepOut(G){g=G},setPerches(G){w=G},insects:l,get t(){return u},leap:te,parts:{flies:f,darters:ne,bees:L,fish:te.fish,leaves:He,flock:Xn}}}var rm=`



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
 float g=treeGust(_broot,2.6)-.20*treeGust(_broot,5.2);
 return windRotation(uGustDir.xy,.085*g*_bmeta.y*_bmeta.z)*branchRotation(_bmeta,.55);
}
mat3 shootRotation() {
 float own=6.2832*fract(dot(_sroot,vec3(3.7,1.9,5.3))), g=treeGust(_sroot,1.1)*(1.+.12*sin(uWt*1.4+own))-.22*treeGust(_sroot,3.6);
 return windRotation(uGustDir.xy,.12*g*_smeta.y*_smeta.z)*branchRotation(_smeta,.85);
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
`;function Fi(e,t){let[n,o]=t.transition,r=Math.max(0,Math.min(1,(e-n)/(o-n)));return e*(1-t.reduction*r*r*(3-2*r))}function $x(e,t,n){let o=n.originalGround,r=Math.max(0,Math.min(o.N-1,(e-o.x0)/o.cw-.5)),s=Math.max(0,Math.min(o.N-1,(t-o.z0)/o.ch-.5)),a=Math.min(o.N-2,Math.floor(r)),i=Math.min(o.N-2,Math.floor(s)),m=r-a,u=s-i,h=o.h[i*o.N+a],c=o.h[i*o.N+a+1],d=o.h[(i+1)*o.N+a],l=o.h[(i+1)*o.N+a+1];return(h+(c-h)*m)*(1-u)+(d+(l-d)*m)*u}function am(e,t,n){if(e.userData.terrainProfile===n.version){console.info("terrain: baked profile "+n.version);return}e.updateMatrixWorld(!0);for(let[s,a]of Object.entries(n.offsets)){let i=e.getObjectByName(s);if(!i)throw Error("Missing grounded landmark: "+s);let m=new t.Vector3(0,a,0);if(i.parent){let u=i.parent.matrixWorld.clone().invert();m.applyMatrix3(new t.Matrix3().setFromMatrix4(u))}i.position.add(m)}e.updateMatrixWorld(!0);let o=e.getObjectByName("WEB_island");if(!o)throw Error("Missing island");let r=new t.Vector3;o.traverse(s=>{if(!s.isMesh)return;let a=s.material.name==="WEB_island_mat",i=s.matrixWorld.clone().invert(),m=s.geometry.attributes.position;for(let u=0;u<m.count;u++){if(r.fromBufferAttribute(m,u).applyMatrix4(s.matrixWorld),a)r.y=Fi(r.y,n);else{let h=$x(r.x,r.z,n);r.y+=Fi(h,n)-h}r.applyMatrix4(i),m.setXYZ(u,r.x,r.y,r.z)}m.needsUpdate=!0,a&&s.geometry.computeVertexNormals(),s.geometry.computeBoundingBox(),s.geometry.computeBoundingSphere()}),e.userData.terrainProfile=n.version}var Fc={full:-.095,phone:-.14},sm=`

float crownWhole(vec3 p){
  float tower=smoothstep(11.7,12.9,p.y);
  return clamp(mix(.115*(p.x-30.2)+.115*(p.y-9.9),.24*(p.x-32.7)+.15*(p.y-13.7),tower)-.34*(1.-smoothstep(6.8,8.2,p.y)),-.70,.50);
}

float crownLit(vec3 p,float side,float clump,float r,float fine){
  vec2 xy=vec2(p.x+.4*p.z,p.y);
  vec4 stroke=textureLod(uGardenBrush,vec2(dot(xy,vec2(.86,-.51))*.060,dot(xy,vec2(.51,.86))*.33),0.);
  float lit=.74*clump+.30*side+crownWhole(p)-.14+1.02*(stroke.r-.5)+.05*(r-.5);
  return lit+fine*(fine>0.?mix(.08,1.,smoothstep(-.62,-.06,lit)):1.);
}

vec3 crownBelly(vec3 p,float side,float clump,float sky,float r){
  vec2 xy=vec2(p.x+.4*p.z,p.y);
  vec4 dab=textureLod(uGardenBrush,vec2(dot(xy,vec2(.94,.34))*.21+.37*clump,dot(xy,vec2(-.34,.94))*.33),0.);
  float top=smoothstep(-.05,.75,sky+.35*(dab.g-.5)+.14*(r-.5)),turned=smoothstep(.42,.72,dab.g+.14*(r-.5)+.10*clump),cool=(1.-smoothstep(27.2,30.4,p.x+.35*max(p.y-11.,0.)))*(1.-smoothstep(-.2,.6,side));
  vec3 belly=mix(vec3(.0125,.0165,.0065),mix(vec3(.046,.058,.022),vec3(.034,.079,.054),cool),turned);


  float behind=1.-smoothstep(-.50,-.05,side);
  return mix(belly,mix(belly*.72,mix(vec3(.076,.098,.032),vec3(.047,.109,.060),cool),.76*top),behind);
}
`,im=`
vec3 crownTone(vec3 belly,float lit){

  vec3 c=mix(belly*mix(vec3(.50,.66,.95),vec3(1.),smoothstep(-.80,-.45,lit)),vec3(.086,.106,.026),smoothstep(-.36,-.22,lit));
  c=mix(c,vec3(.268,.290,.044),smoothstep(-.02,.12,lit));
  return mix(c,vec3(.455,.440,.060),smoothstep(.30,.56,lit));
}
`;var ds=e=>{let t=String(+e.toFixed(4));return t.includes(".")?t:t+"."},ms={from:.1,leaves:.78,light:.7,first:.18};var M6=[[-.37,.78,.5],[-1.12,.98,.48],[-.72,.78,.44]].map(([e,t,n])=>[Math.cos(t)*Math.cos(e),Math.sin(t),Math.cos(t)*Math.sin(e),n]),cm=`float inUnder(){ float hem=8.1-cameraPosition.y; return smoothstep(.10,.21,hem/length(vec3(cameraPosition.x-30.2,hem,cameraPosition.z+3.))); }
`,lm=cm+`
float leafUnder(vec3 at){
  float steep=smoothstep(${ds(ms.from)},${ds(ms.leaves)},normalize(at-cameraPosition).y)*inUnder();
  return 1.-.24*steep*(1.-smoothstep(7.5,8.9,at.y));
}
`,fm=`float crownThrough(float thin,float shell,float clump,float sky,float stroke,float r2){ return clamp(.50*thin+.34*shell+.26*clump+.14*sky+.80*(stroke-.5)+.07*(r2-.5)-.02,0.,1.); }
`,um=cm+`
vec3 crownUnder(vec3 col,float value,float up,float through_,float r1,float r2){
  float in_=inUnder(), steep=smoothstep(${ds(ms.from)},${ds(ms.light)},up)*in_;
  vec3 lit=mix(vec3(.020,.036,.010),vec3(.078,.122,.024),smoothstep(.16,.28,through_)); lit=mix(lit,vec3(.262,.318,.046),smoothstep(.46,.60,through_))*(.90+.20*r1);
  col=mix(col,max(col,lit),mix(${ds(ms.first)}*in_,1.,steep)*(1.-smoothstep(.30,.70,value)));
  return mix(col,vec3(.285,.360,.052)*(.86+.28*r2),.88*steep*smoothstep(.42,.80,value));
}
`;var dm=`varying vec4 vLeafShade, vLeafThrough, vLeafOwn, vLeafLie;
`,jx=`uniform vec3 uCanopyC[6]; uniform vec3 uCanopyR[6]; uniform vec3 uCanopyRight; uniform vec3 uCanopyDepth;
float canopyTransmission(vec3 p,vec3 sun) {
  float thickness=0.;
  for(int i=0;i<6;i++) {
    vec3 offset=p-uCanopyC[i], o=vec3(dot(offset,uCanopyRight),offset.y,dot(offset,uCanopyDepth))/uCanopyR[i], d=vec3(dot(sun,uCanopyRight),sun.y,dot(sun,uCanopyDepth))/uCanopyR[i];
    float a=dot(d,d),b=dot(o,d),c=dot(o,o)-1.,disc=b*b-a*c; if(disc>0.) thickness+=max(0.,(-b+sqrt(disc))/a-max(.12,(-b-sqrt(disc))/a)); }
  return exp(-thickness*.78);
}

float crownThin(vec3 p,vec3 way) {
  vec3 a=vec3(30.6,10.,-2.9)-p, b=vec3(32.7,14.1,-3.)-p, u=cross(a,way), v=cross(b,way);
  return exp(-2.5*exp(-dot(u,u)/4.2)*smoothstep(-1.9,.9,dot(a,way))-1.7*exp(-dot(v,v)/1.7)*smoothstep(-1.2,.6,dot(b,way)));
}

float canopySkin(vec3 p) {
  float r=9.; for(int i=0;i<6;i++) { vec3 offset=p-uCanopyC[i]; r=min(r,length(vec3(dot(offset,uCanopyRight),offset.y,dot(offset,uCanopyDepth))/uCanopyR[i])); }
  return smoothstep(.35,1.1,r);
}
`,Kx=(e,t)=>`{
  vec3 at=_leaf_pivot, turned=inverseTransformDirection(normalize(transformedNormal),viewMatrix);
  vec3 sunDir=normalize(mix(vec3(.840,.242,.485),uOilSun,uOilLive)), key=normalize(sunDir+vec3(0.,.6,0.)), way=normalize(at-cameraPosition);
  float seed=_leaf_seed, r1=fract(seed*13.37), r2=fract(seed*47.11+.31), away=distance(at,cameraPosition), near=1.-smoothstep(14.,56.,away), against=smoothstep(.30,.88,dot(way,sunDir));

  float both=treeRow(4).w, step_=floor((both+2.)*.25), clump=both-4.*step_, sky=step_/127.5-1.;

  float side=dot(normalize(at-vec3(uTreeC.x,uTreeBase+.72*uTreeH,uTreeC.y)),normalize(sunDir+vec3(0.,.8,0.)));
  float shell=1.,fine=0.,back=0.,skin=0.,skyFace=smoothstep(-.57,.63,turned.y); vec4 paint=textureLod(uGardenBrush,vec2(at.x+.48*at.z,at.y-.31*at.z)*.24,1.);
  if(near>0.||against>0.) shell=pow(canopyTransmission(at,sunDir),.7);
  if(near>0.) {
    float facing=clamp(dot(turned,key)*.5+.5,0.,1.);
    fine=near*(.30*(facing-.5)+.24*(shell-.5)+.12*(skyFace-.5)+.10*(paint.r-.5)+.07*(r1-.5)+.13*smoothstep(.20,.62,way.y)+(${e.toFixed(3)}));
    back=near*smoothstep(.02,.50,dot(turned,way)); skin=canopySkin(at)*skyFace*skyFace*(.3+1.4*r1);
  }
  vLeafShade=vec4(crownBelly(at,side,clump,sky,r2),crownLit(at,side,clump,r2,fine));
  float thin=way.y>-.2||against>0.?crownThin(at,way):0.;
  vLeafThrough=vec4(near>0.&&way.y>-.2?crownThrough(thin,shell,clump,sky,paint.r,r2):0.,way.y,clamp(smoothstep(-.10,1.02,thin)+.42*(paint.r-.5)+.30*(r2-.5)+.36*clump,0.,1.),against);
  vLeafOwn=vec4(uv.x*2.-1.,uv.y,seed,treeGust(at,0.));
  vLeafLie=vec4(back,near,skin,1.);
${t?`  if(away<80.) vLeafLie.w=pointShadeFast(vShCoord.xyz/vShCoord.w);      // (past it the painting has it)
`:""}}
`,Xx=e=>`{
  float across=vLeafOwn.x, along=vLeafOwn.y, seed=vLeafOwn.z, near=vLeafLie.y, r1=fract(seed*13.37), r2=fract(seed*47.11+.31), r3=fract(seed*91.7+.13), px=max(fwidth(along),.0005), lit=vLeafShade.w;

  ${e?"float sunny=vLeafLie.w;":"float sunny=1.; if(near>0.) sunny=meadowShadowFast();"}
  lit-=near*.30*(1.-smoothstep(.28,.62,sunny));

  float drawn=1.-smoothstep(.022,.085,px), pale=.5, line=0.;
  if(drawn>0.) {
    float hand=r3<.5?-1.:1., wave=.10*sin(along*(7.+6.*r2)+across*2.6+seed*61.)+.045*sin(along*23.+across*5.+seed*29.)*(.3+r1)+.016*sin(along*61.-across*9.);
    pale=mix(.5,smoothstep(-1.6*px-.02,1.6*px+.02,hand*across*(.30+.40*r1)+(along-.40-.30*r2)*(1.7*r3-.55)+wave),drawn);
    lit+=.13*(pale-.5);
    float rib=drawn*(1.-smoothstep(.006,.020,px));
    if(rib>0.) { float s=abs(across); line=rib*(1.-smoothstep(.030,.030+3.*px+.012,s-.030*(1.-along))); float v=fract((along-.42*s)*6.5+.3*r1), vein=(1.-smoothstep(.0,.05+7.*px,abs(v-.5)-.012))*smoothstep(.98,.70,s)*smoothstep(.95,.75,along);
      lit+=.16*line+rib*.055*vein; }
  }
  vec3 col=crownTone(vLeafShade.rgb,lit); float value=smoothstep(.03,.62,sqrt(dot(col,vec3(.2126,.7152,.0722))));
  if(near>0.) {
    if(vLeafThrough.y>-.2) col=crownUnder(col,value,vLeafThrough.y,vLeafThrough.x+.16*(pale-.5),r1,r2);
    col*=1.+near*(.14*(r2-.5)+.16*(pale-.5));
    col*=mix(vec3(1.),mix(vec3(.84,.97,1.02),vec3(1.10,1.06,.84),pale),near);
    col*=1.+near*(1.-smoothstep(-.50,-.05,lit))*(.42*(pale-.5)+.36*(r1-.5)+.34*line);

    col=mix(col,mix(vec3(.030,.052,.010),vec3(.345,.372,.044),smoothstep(.25,.85,value))*(.80+.36*r2),vLeafLie.x*smoothstep(.10,.50,value)*.45);

    col+=near*(1.-smoothstep(.30,.75,value))*vLeafLie.z*(.4+1.2*pale)*vec3(.004,.010,.008);
  }

  col+=(1.-near)*(1.-smoothstep(.30,.75,value))*vec3(.005,.014,.010);

  if(vLeafOwn.w>0.) {
    float shown=smoothstep(.02,.34,dot(col,vec3(.2126,.7152,.0722)));
    col=mix(col,mix(vec3(.082,.142,.076),vec3(.400,.470,.215),shown),.62*vLeafOwn.w*smoothstep(.55,.92,fract(seed*61.7))*(1.-.45*(1.-near)));
    col*=1.+.24*vLeafOwn.w*shown;
  }

  if(vLeafThrough.w>0.) {
    float thin=vLeafThrough.z; vec3 glow=mix(vec3(.040,.098,.030),vec3(.125,.205,.034),smoothstep(.12,.56,thin)); glow=mix(glow,vec3(.262,.345,.046),smoothstep(.50,.98,thin))*(.72+.36*r1+.30*(pale-.5));
    col=mix(col,max(col,glow),vLeafThrough.w*smoothstep(.05,.45,thin)*(1.-.85*smoothstep(.22,.62,value)));
  }
  outgoingLight=col;
}
`;function mm(e,{volume:t,sun:n,live:o,points:r,read:s,asked:a}){Object.assign(e.uniforms,{uOilSun:n,uOilLive:o,uCanopyC:t.centers,uCanopyR:t.radii,uCanopyRight:t.right,uCanopyDepth:t.depth}),e.vertexShader=(r?`#define SHADE_AT_POINTS
`:"")+`uniform vec3 uOilSun; uniform float uOilLive; uniform sampler2D uGardenBrush;
`+dm+jx+sm+lm+fm+(r?a:"")+e.vertexShader.replace("1.06 * uLeafScale *",()=>"1.06 * uLeafScale * leafUnder(_leaf_pivot) *").replace("#include <project_vertex>",()=>Kx(r?Fc.phone:Fc.full,r)+`
#include <project_vertex>`),e.fragmentShader=(r?"":s)+dm+im+um+e.fragmentShader.replace("#include <opaque_fragment>",()=>Xx(r)+`
#include <opaque_fragment>`)}var Qt=512,Yx={oak:{ground:"92,79,70",tones:["52,42,36","72,60,52","92,79,70","116,101,89","134,117,103","106,95,92","120,95,72"],knots:[[104,98,15],[432,268,12],[72,384,10]],cracks:[[330,44,300],[390,118,190],[250,168,250],[110,282,240],[330,414,260]]},timber:{ground:"165,140,101",tones:["138,117,83","153,130,93","165,140,101","173,147,107","157,136,99","180,153,112","146,127,92"],knots:[],cracks:[],worn:46,bare:["212,168,121","198,156,112","224,184,138","118,96,68"]}},Zx=[[150,150,330,7,15,.3],[560,90,250,2,4.5,.42],[1700,40,170,.6,1.5,.55]],pm=e=>e-Qt*Math.round(e/Qt);function Qx(e,t){let{ground:n,tones:o,knots:r,cracks:s,worn:a=0,bare:i}=Yx[t],m=756,u=()=>(m=Math.imul(m,1664525)+1013904223>>>0)/4294967296,h=(l,f)=>l+(f-l)*u(),c=(l,f)=>{let v=f;for(let[x,E,w]of r){let S=pm(l-x)/(w*3.4),g=pm(f-E);v+=Math.sign(g||1)*w*1.05*Math.exp(-S*S)*Math.exp(-Math.abs(g)/(w*1.7))}return v},d=(l,f,v)=>{for(let x of[-Qt,0,Qt])for(let E of[-Qt,0,Qt])if(!(l.every(([w,S])=>w+x<-20||S+E<-20)||l.every(([w])=>w+x>Qt+20)||l.every(([,w])=>w+E>Qt+20))){e.beginPath(),l.forEach(([w,S],g)=>e.lineTo(w+x,S+E-f(g)/2));for(let w=l.length-1;w>=0;w--)e.lineTo(l[w][0]+x,l[w][1]+E+f(w)/2*v);e.fill()}};e.fillStyle=`rgb(${n})`,e.fillRect(0,0,Qt,Qt);for(let[l,f,v,x,E,w]of Zx)for(let S=0;S<l;S++){let g=u()*Qt,y=u()*Qt,b=h(f,v),_=h(x,E),p=(u()-.5)*5,z=9;e.fillStyle=`rgba(${o[Math.floor(u()*o.length)]},${(w*h(.55,1)).toFixed(2)})`,d(Array.from({length:z+1},(M,k)=>{let T=g+(k/z-.5)*b;return[T,c(T,y+p*(k/z-.5))]}),M=>_*Math.sin(Math.PI*(.06+.88*M/z))**.6,1)}for(let l=0;l<a;l++){let f=u()*Qt,v=u()*Qt,x=h(40,120),E=h(3,14);for(let w=0;w<26;w++){let S=u()+u()-1,g=u()+u()-1,y=h(10,62)*(1-.5*Math.abs(g)),b=h(.5,1.7),_=f+S*x,p=v+g*E;e.fillStyle=`rgba(${i[Math.floor(u()*i.length)]},${h(.35,.8).toFixed(2)})`,d(Array.from({length:6},(z,M)=>[_+(M/5-.5)*y,p+(u()-.5)*.7]),z=>b*Math.sin(Math.PI*(.08+.84*z/5)),1)}}for(let[l,f,v]of r)for(let x=5;x>0;x--)e.fillStyle=x>1?"rgba(52,41,35,.26)":"rgba(38,30,26,.6)",e.beginPath(),e.ellipse(l+x*.4,f,v*x*.22,v*x*.135,.06,0,7),e.fill();e.fillStyle="rgba(34,27,24,.86)";for(let[l,f,v]of s){let x=0,E=26,w=Array.from({length:E+1},(g,y)=>{let b=l+(y/E-.5)*v;return u()<.34&&(x+=(u()-.5)*3.4),[b,c(b,f+x+(y/E-.5)*9)]}),S=w.map((g,y)=>Math.max(.35,Math.sin(Math.PI*y/E)*h(.8,2.5)));d(w,g=>S[g],1)}}var qc={};function hm(e){if(qc[e])return qc[e];let t=document.createElement("canvas");t.width=t.height=Qt,Qx(t.getContext("2d"),e);let n=qc[e]=new Ef(t);return n.name="painted "+e,n.wrapS=n.wrapT=nf,n.colorSpace=Yo,n}var Ic={_broot:0,_bmeta:3,_sroot:6,_smeta:9,_leaf_pivot:12,_leaf_axis:15,_leaf_seed:18},Gc=new Map,Uc=(e,t)=>!!(e.attributes[t]||e.userData.treeRows&&t in Ic);function vm(e,t){let n=e.attributes[t],o=e.userData.treeRows;if(n)return n;if(!o||!(t in Ic))return null;let r=Ic[t],{rows:s,ids:a}=o,i=(m,u)=>s[a.getX(m)*20+r+u];return{count:a.count,getX:m=>i(m,0),getY:m=>i(m,1),getZ:m=>i(m,2)}}function xm(e,t,n){if(Gc.get(t)?.rows!==n){let r=Math.ceil(n.length/4/1024),s=new Float32Array(1024*r*4);s.set(n);let a=new Qn(s,1024,r,aa,af);a.magFilter=a.minFilter=oa,a.needsUpdate=!0,Gc.set(t,{rows:n,uniforms:{uTreeTab:{value:a},uTreeTabW:{value:1024}}})}e.userData.treeTable=t,e.userData.treeRows={rows:n,ids:e.attributes._tree_id}}var Vc=e=>e.userData.treeRows?Gc.get(e.userData.treeTable).uniforms:null;var Bt=[29.507,1.114,-3.097],gm=6.75,$c=[.96,.94,.87],jc=e=>{let t=Math.min(1,Math.max(0,(e-5.2)/1.6));return 1-.62*t*t*(3-2*t)},Jx=[["position",Uint16Array,4,8],["normal",Int8Array,4,4]];function ym(e,t){let n=new DataView(t).getUint32(0,!0),o=JSON.parse(new TextDecoder().decode(new Uint8Array(t,4,n))),r=([c,d])=>new Uint8Array(t,4+n+c,d),s={count:o.count,levels:[]};Jx.forEach(([c,d,,l],f)=>{let v=new Uint8Array(o.count*l);e.decodeVertexBuffer(v,o.count,l,r(o.streams[f])),s[c]=new d(v.buffer)});for(let c of o.levels){let d=new Uint8Array(c[2]*2);e.decodeIndexBuffer(d,c[2],2,r(c)),s.levels.push({index:new Uint16Array(d.buffer),error:c[3]})}let[a,i]=o.box,m=s.position,u=new Float32Array(o.count*3),h=new Float32Array(o.count);for(let c=0;c<o.count;c++){for(let d=0;d<3;d++)u[c*3+d]=a[d]+m[c*4+d]/65535*i[d];h[c]=m[c*4+3]/65535}return{...s,position:u,sky:h}}function wm(e,t,n){let o=new We,r=new Float32Array(t.count*2),s=new Uint8Array(t.count*4);for(let h=0;h<t.count;h++){let[c,d,l]=[t.position[h*3],t.position[h*3+1],t.position[h*3+2]],f=.095*(d-1.1)+.85*Math.max(0,d-5);r[h*2]=.62*(c-f)-.74*(l-.12*Math.max(0,d-5)),r[h*2+1]=.16*d;for(let v=0;v<3;v++)s[h*4+v]=Math.min(255,Math.round($c[v]*jc(d)*(.42+.62*t.sky[h])*255));s[h*4+3]=255}o.setAttribute("position",new we(t.position,3)),o.setAttribute("normal",new we(t.normal,4,!0)),o.setAttribute("uv",new we(r,2)),o.setAttribute("color",new we(s,4,!0)),o.setAttribute("_tree_id",new we(new Float32Array(t.count),1));let[a,i,m]=t.levels.map(h=>new we(h.index,1));o.setIndex(n?i:a),o.computeBoundingSphere(),o.boundingSphere.radius+=1;let u=new Te(o,e.material);return u.name="The foot of the tree",u.customDepthMaterial=e.customDepthMaterial,u.castShadow=u.receiveShadow=!0,Object.assign(u.userData,{treeBark:!0,keepPainted:!0,lod:{near:n?i:a,far:m,on:"near"}}),u}var Kc=[0,2,3,0,3,4,0,4,1,0,6,5,0,7,6,0,1,7],e5=[0,3,4,0,4,1,0,7,6,0,1,7],t5=[0,3,1,0,1,6],o5=.72,Aa=[Kc,e5,t5],An=Kc.length,bm=An/3;function Sm(e,t){let n=0,o=e.length*bm;for(;n<o;){let r=n+o>>1;e[r/bm|0]>t?o=r:n=r+1}return n*3}function Mm(e,t,n){let o=e.index.array,r=o.length/An;if(!r||r>65536||!Number.isInteger(r))return null;let s=new Uint32Array(r),a=new Float32Array(r);for(let f=0;f<r;f++){let v=f*An,x=o[v];for(let w=1;w<An;w++)if(o[v+w]!==x+Kc[w])return null;let E=Math.min(4095,Math.max(0,t(x)*4096|0));s[f]=E<<16|f}s.sort();for(let f=0;f<r;f++)a[f]=t(o[(s[f]&65535)*An]);let i=Sm(a,n),m=i/An,u=[],h=0,c=Math.ceil(m*o5),d=f=>f===2?c:m;Aa.forEach((f,v)=>{u.push(h),h+=d(v)*f.length});let l=new o.constructor(h);for(let f=0;f<m;f++){let v=o[(s[f]&65535)*An];Aa.forEach((x,E)=>{if(f<d(E))for(let w=0;w<x.length;w++)l[u[E]+f*x.length+w]=v+x[w]})}return e.setIndex(new e.index.constructor(l,1)),{split:i,seeds:a,at:u,lasts:c}}function Xc(e,{split:t,seeds:n,at:o,lasts:r},s,a,i){let m=Sm(n,s)/An,u=i?2:Math.min(2,Math.floor(a)),h=Aa[u].length,c=u<2&&m*An===t?Math.floor(m*(a-u)):0;u===2?e.setDrawRange(o[2],Math.min(m,r)*h):e.setDrawRange(o[u]+c*h,(m-c)*h+(c?Math.min(c,u===1?r:c)*Aa[u+1].length:0))}var{sin:kr,cos:Ii,min:Gi,max:Ra,abs:Jc,hypot:Ui,PI:Em,exp:n5,log:N6,floor:_m,round:ps}=Math,Vi=(e,t=0,n=1)=>Gi(n,Ra(t,e)),Rn=(e,t,n)=>e+(t-e)*n,Yc=1/2048,Zc=[[7,9],[6,8],[6,8]],zm=[.165,.285],r5=e=>()=>{e=e+1831565813|0;let t=Math.imul(e^e>>>15,1|e);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296},hs=(e,t)=>[e[1]*t[2]-e[2]*t[1],e[2]*t[0]-e[0]*t[2],e[0]*t[1]-e[1]*t[0]],vs=(e,t)=>e[0]*t[0]+e[1]*t[1]+e[2]*t[2],Jt=e=>{let t=Ui(e[0],e[1],e[2])||1;return[e[0]/t,e[1]/t,e[2]/t]};function Tm(e,t){let n=new DataView(t).getUint32(0,!0),o=JSON.parse(new TextDecoder().decode(new Uint8Array(t,4,n))),r=new Uint8Array(o.points*8),s=new Uint8Array(o.chains*8);e.decodeVertexBuffer(r,o.points,8,new Uint8Array(t,4+n,o.a)),e.decodeVertexBuffer(s,o.chains,8,new Uint8Array(t,4+n+o.a,o.b));let a=new Int16Array(r.buffer),i=new Uint16Array(s.buffer),m=[],u=0;for(let h=0;h<o.chains;h++){let c=[];for(let d=0;d<i[h*4];d++,u++)c.push([a[u*4]*Yc+Bt[0]+1.5,a[u*4+1]*Yc+Bt[1]+9,a[u*4+2]*Yc+Bt[2],.001*n5(a[u*4+3]/4096)]);m.push({P:c,row:i[h*4+1],leafy:i[h*4+2]>0,hand:i[h*4+2]-1,lobe:i[h*4+3]})}return{lobes:o.lobes,rows:o.rows,chains:m}}var qi=Jt([.84,.242,.485]);function a5(e,t,n,o,r){let s=r5(o*7919+17),a=e.P,i=a.length,m=a[i-1],u=l=>{let f=Gi(l*(i-1),i-1.001),v=_m(f);return[0,1,2].map(x=>Rn(a[v][x],a[v+1][x],f-v))},h=s()<.5?1:-1,c=Jt([(m[0]-t[0])/t[3]**2,(m[1]-t[1])/t[4]**2,(m[2]-t[2])/t[5]**2]),d=Rn(.82,1.18,s());for(let l=0;l<3;l++){let f=l>0,v=Zc[l][0]+_m(s()*(Zc[l][1]-Zc[l][0]+1)),x=f?Rn(.16,.44,s())+.3*(l-1):.3,E=u(x),w=f?E:u(.7),S=f?m:u(1),g=Jt([0,1,2].map(P=>(w[P]-n[P])/n[3])),y=Jt([0,1,2].map(P=>g[P]*.7+c[P]*.7)),b=Jt([0,1,2].map(P=>y[P]+qi[P]*.22+(P===1?.42:0)+(s()-.5)*.5)),_=Jt([0,1,2].map(P=>S[P]-E[P])),p=[0,1,2].map(P=>_[P]*(f?.35:1)+y[P]*.25+(P===1?-.42:0)+(P===0?.16:0)),M=(P=>{let R=vs(P,b);return Jt(P.map((C,L)=>C-b[L]*R))})(p),k=hs(b,M),T=f?Jt(M.map((P,R)=>P*.55+k[R]*h*(l===1?.85:-.85))):M,H=hs(b,T);for(let P=0;P<v;P++){let R=P===v-1,C=P/(v-1),L=R?0:P%2?1:-1,A=f?(C-.5)*2.1:L*Rn(1.02,.52,C),D=f?E.map((ne,K)=>ne+T[K]*.035*s()):u(Rn(x,1,C)),B=(s()-.5)*.75,W=Ii(A+(s()-.5)*.26),q=kr(A+(s()-.5)*.26),N=Jt([0,1,2].map(ne=>T[ne]*W+H[ne]*q+b[ne]*(.04+.1*s())+(ne===1?-.16:0))),Y=[0,1,2].map(ne=>b[ne]-H[ne]*(L*.12+B)+(s()-.5)*.22),j=vs(Y,N),$=Jt(Y.map((ne,K)=>ne-N[K]*j));r({at:D,axis:N,normal:$,long:Rn(zm[0],zm[1],s())*d*(R?1.15:1-.16*Jc(C-.45)),wide:Rn(.28,.37,s()),seed:s(),bend:Rn(.15,.6,s()),fold:Rn(.06,.26,s()),out:y,mid:w})}}}var km=Jt([qi[0],qi[1]+.75,qi[2]]),s5=(e,t)=>{let n=9;for(let o of t)n=Gi(n,Ui((e[0]-o[0])/o[3],(e[1]-o[1])/o[4],(e[2]-o[2])/o[5]));return Vi((.9-n)/.34)},i5=(e,t,n)=>{let o=[(e[0]-t[0])/t[3],(e[1]-t[1])/t[4],(e[2]-t[2])/t[5]],r=n?[0,1,2].map(s=>(e[s]-n[s])/n[3]):[0,0,0];return Vi(vs(o,km)*.85+vs(r,km)*.72,-1,1)},c5=Jt([-.7,.7,-.1]),l5=(e,t)=>Vi(vs([0,1,2].map(n=>(e[n]-t[n])/t[n+3]),c5),-1,1),f5=(e,t)=>ps((t*.5+.5)*255)*4+e,Qc={along:[0,1,.12,.4,.74,.12,.4,.74],across:[0,0,-.62,-1,-.64,.62,1,.64]};function u5(e,t){let n=[];for(let o of e)if(o.leafy){let r=n[o.hand]||={s:[0,0,0],n:0,tips:[],lobe:t[o.lobe]},s=o.P.at(-1);for(let a=0;a<3;a++)r.s[a]+=s[a];r.n++,r.tips.push(s)}return n.map(o=>{let r=o.s.map(m=>m/o.n),s=o.lobe,a=Jt([0,1,2].map(m=>(r[m]-s[m])/s[m+3]**2)),i=.3;for(let m of o.tips)i=Ra(i,Ui(m[0]-r[0],m[1]-r[1],m[2]-r[2]));return[...r.map((m,u)=>m-a[u]*.22*i-(u===1?.06:0)),i+.06]})}function d5({chains:e,lobes:t,rows:n},o=1){let r=[],s=u5(e,t);e.forEach((v,x)=>{v.leafy&&a5(v,t[v.lobe],s[v.hand],x,E=>{E.seed<=o&&r.push({...E,row:v.row,lobe:t[v.lobe],hand:s[v.hand]})})});let a=r.length,i=Aa[0],m=Qc.along.length,u=new Float32Array(a*m*3),h=new Int8Array(a*m*4),c=new Uint16Array(a*m*2),d=new Uint16Array(a*m),l=new Uint32Array(a*i.length),f=new Float32Array((n.length+a)*20);return n.forEach((v,x)=>f.set(v,x*20)),r.forEach((v,x)=>{let{at:E,axis:w,normal:S,long:g,wide:y,bend:b,fold:_}=v,p=hs(w,S),z=n.length+x,M=z*20,k=s5(v.mid,t);f.set(n[v.row],M),f.set(E,M+12),f.set(w,M+15),f[M+18]=v.seed,f[M+19]=f5(Ra(-1,i5(v.mid,v.lobe,v.hand)-.95*k),Ra(-1,l5(v.mid,v.lobe)-.55*k));for(let T=0;T<m;T++){let H=x*m+T,P=Qc.along[T],R=Qc.across[T],C=b*P,L=Ii(C),A=kr(C),D=g*y*Jc(R),B=Math.sign(R);for(let W=0;W<3;W++)u[H*3+W]=E[W]+g*P*(w[W]*L-S[W]*A*.55)+p[W]*B*D*Ii(_)+S[W]*D*kr(_),h[H*4+W]=ps(Vi((S[W]*L+w[W]*A)*.94-p[W]*B*kr(_),-1,1)*127);c[H*2]=ps((R*.5+.5)*65535),c[H*2+1]=ps(P*65535),d[H]=z}for(let T=0;T<i.length;T++)l[x*i.length+T]=x*m+i[T]}),{n:a,position:u,normal:h,uv:c,id:d,index:l,table:f}}function m5({chains:e},t=!1){let n=[],o=[],r=[],s=[],a=[],i=[],m=[],u=[],h=0;for(let c of e){let d=c.P[0][3],l=t?d>.1?9:d>.045?6:d>.016?4:3:d>.1?14:d>.045?9:d>.016?6:3,f=t&&c.leafy?[c.P[0],c.P.at(-1)]:c.P,v=f.length,x=null,E=0;for(let w=0;w<v;w++){let S=f[Ra(0,w-1)],g=f[Gi(v-1,w+1)],y=Jt([g[0]-S[0],g[1]-S[1],g[2]-S[2]]);x||(x=Jc(y[1])<.9?[0,1,0]:[1,0,0]);let b=Jt(hs(y,x)),_=hs(b,y);x=_,w&&(E+=Ui(f[w][0]-f[w-1][0],f[w][1]-f[w-1][1],f[w][2]-f[w-1][2]));for(let p=0;p<=l;p++){let z=p/l*2*Em,M=Ii(z),k=kr(z),T=f[w][3]*(d>.045?1+.07*kr(3*z+E*1.7)+.05*kr(5*z-E*2.3):1);for(let H=0;H<3;H++){let P=b[H]*M+_[H]*k;n.push(f[w][H]+P*T),o.push(ps(P*127))}o.push(0),r.push(p/l*2*Em*Ra(.05,d)*.97,E*.16),s.push(c.row),a.push(f[w][3]),i.push(36+M*d,9.6+E*1.05+c.row*1.3,k*d)}if(w)for(let p=0;p<l;p++){let z=h+(w-1)*(l+1)+p,M=z+l+1,k=[z,z+1,M,M,z+1,M+1];m.push(...k),d>.02&&u.push(...k)}}h+=v*(l+1)}return{position:Float32Array.from(n),normal:Int8Array.from(o),uv:Float32Array.from(r),id:Uint16Array.from(s),girth:Float32Array.from(a),grain:Float32Array.from(i),near:Uint32Array.from(m),far:Uint32Array.from(u)}}function Am(e,{keep:t,phone:n}){let o=d5(e,t),r=m5(e,n),s=new We,a=new We,i=(m,u,h,c,d=!1)=>m.setAttribute(u,new we(h,c,d));i(s,"position",r.position,3),i(s,"normal",r.normal,4,!0),i(s,"uv",r.uv,2),i(s,"_tree_id",r.id,1),i(s,"_girth",r.girth,1),i(s,"color",Uint8Array.from({length:r.girth.length*4},(m,u)=>u%4===3?255:$c[u%4]*255*jc(r.position[(u>>2)*3+1])),4,!0),i(s,"_grain",r.grain,3),s.setIndex(new we(r.near,1)),i(a,"position",o.position,3),i(a,"normal",o.normal,4,!0),i(a,"uv",o.uv,2,!0),i(a,"_tree_id",o.id,1),a.setIndex(new we(o.index,1));for(let m of[s,a])xm(m,"crown",o.table),m.computeBoundingBox(),m.computeBoundingSphere();return{wood:s,leaf:a,far:new we(r.far,1),box:new Ye(new X(...Bt)).union(s.boundingBox).union(a.boundingBox),leaves:o.n}}var{sin:st,cos:tn,PI:ys,min:ws,max:Ki,abs:p5,exp:Xi,hypot:h5}=Math,Tr=ys*2,el=(e,t,n)=>e+(t-e)*n,ji=(e,t,n)=>{let o=ws(1,Ki(0,(n-e)/(t-e)));return o*o*(3-2*o)},tl=e=>e-Tr*Math.round(e/Tr),Rm=0,Lm=1,$i=2,xs=8,gs=9,ol=10,ko=Wo.log.len/2,v5=[[-1.02,.07,.4],[.1,.026,.26],[.92,.04,.34],[-2.12,.05,.36]],La={x:-.21,long:.22,wide:.56},zo={x:-.43,a:.98,r:.044,out:.036},x5=(e,t)=>Xi(-(((e-La.x)/La.long)**4)-(t/La.wide)**4);function en(e,t){t=tl(t);let n=Ki(0,e),o=ws(ko-e,ko+e),r=Ki(0,-tn(t)),s=x5(e,t),a=Wo.log.r+.01*n+.055*n*n+.026*r*r-.01*ji(-.35,-.72,e);for(let[m,u,h]of v5)a+=u*ji(.2,.76,e)**1.35*Xi(-((tl(t-m)/h)**2));a+=.011*tn(t-.8)*(1-2.1*(e/ko)**2),a+=(1-s)*(.0048*st(3*t+1.3+e*2.1)+.0036*st(5*t-e*3.4)+.0042*st(11*t+1.8*st(e*5.1+t)+e*2.3)*(.55+.45*st(e*6.3+t*3)))-.0065*s;let i=h5((e-zo.x)*.9,tl(t-zo.a)*Wo.log.r)/.1;return a+=.03*Xi(-i*i),a-.009*ji(.022,0,o)}var g5=[[-.345,-1.02,.15,.46,.026],[-.455,-1.6,.12,.36,.021],[-.25,-1.62,.095,.34,.019],[-.69,1.05,.034,.52,.017],[-.685,-1.4,.036,.55,.018],[-.515,1.62,.105,.3,.021],[-.35,1.8,.08,.22,.015],[.638,-.42,.078,.5,.024],[.628,-1.35,.082,.4,.021]];function Hm(e,t,n){let o=n?38:8,r=n?64:16;e.id=0,e.net(o,r,(s,a)=>{let i=2*a-1,m=ko*(n?Math.sign(i)*(1-(1-p5(i))**1.25):i),u=ys-s*Tr;e.put(t(m,u,en(m,u)),m,u,Rm)});for(let s of[-1,1])e.id=s<0?0:1,e.net(n?3:1,n?64:16,(a,i)=>{let m=a*Tr*s-ys,u=en(s*ko,m)*i;e.put(t(s*(ko+.003*(1-i*i)),m,u),i,m,Lm)});{let s=n?16:6,a=en(zo.x,zo.a)-.04,i=new X(...t(zo.x,zo.a,a)),m=new X(...t(zo.x-.03,zo.a-.1,a+.1)).sub(i).normalize(),u=.04+zo.out;e.id=2,e.turned(i.toArray(),m.toArray(),[[0,.062],[.03,.056],[.046,.05],[.06,.047],[u-.005,zo.r],[u,zo.r-.004]],Rm,s,d=>1+.05*st(3*d+1)+.03*st(5*d)),e.id=3;let[h,c]=y5(m);e.net(n?2:1,s,(d,l)=>{let f=d*Tr,v=(zo.r-.004)*l*(1+.05*st(3*f+1)+.03*st(5*f)),x=i.clone().addScaledVector(m,u+.002*(1-l)).addScaledVector(h,tn(f)*v).addScaledVector(c,st(f)*v);e.put(x.toArray(),l,f,Lm+.5)})}n&&g5.forEach(([s,a,i,m,u],h)=>{e.id=h;let c=5,d=20,l=x=>1+.13*st(3*x+h*2.1)+.09*st(5*x+h)+.05*st(8*x+h*1.7),f=(x,E)=>{let w=E*l(x),S=Ki(-ko+.004,ws(ko-.004,s+i*w*tn(x))),g=a+m*w*st(x),y=u*(1-E**2.4)*(.8+.12*st(S*61+h)+.12*st(g*15+S*23))-.004*E**4;return[S,g,y]};e.net(c,d,(x,E)=>{let[w,S,g]=f(-x*Tr,E);e.put(t(w,S,en(w,S)+g),1-E,qt(h*7.7+x*d),$i)});let v=Math.round(20+200*i);for(let x=0;x<v;x++){let E=(x+.6*qt(x+h*31))/v*Tr,w=.72+.26*qt(x*3.1+h),[S,g,y]=f(E,w),b=en(S,g)+y,_=.013+.014*qt(x*5.3+h*3),p=.0034+.0022*qt(x*9.1),z=new X(...t(S,g,b-.002)),M=new X(...t(S,g,b+.01)).sub(z).normalize(),k=new X(...t(S+.012*tn(E),g+.05*st(E),b)).sub(z).normalize(),T=M.clone().cross(k).normalize(),H=z.clone().addScaledVector(k,_*.78).addScaledVector(M,_*.55);H.y-=_*.3;let P=e.count;e.put(z.clone().addScaledVector(T,p).toArray(),.3,qt(x),$i+.5),e.put(z.clone().addScaledVector(T,-p).toArray(),.3,qt(x),$i+.5),e.put(H.toArray(),.95,qt(x),$i+.5),e.index.push(P,P+1,P+2)}})}var y5=e=>{let t=new X(0,0,1).addScaledVector(e,-e.z).normalize();return[t,new X().crossVectors(e,t)]};function Bm(e,t,n){for(let r=0;r<7;r++){let s=-.55+2.7*(r/6)+.2*(qt(r)-.5),a=.13+.08*qt(r*3+1),i=.15+.07*qt(r*5+2),m=[tn(s),st(s)],u=10,h=d=>{let l=t[0]+m[0]*a*d,f=t[1]+m[1]*a*d;return new X(l,n(t[0],t[1])-.01+i*(1.62*d-1.02*d*d),f)};e.id=r;let c=new X(-m[1],0,m[0]);for(let d of[-1,1])for(let l=1;l<=u;l++){let f=.1+.88*l/u,v=h(f),x=h(ws(1,f+.085)).sub(v),E=.056*st(ys*ws(1,.18+.82*f))**.7+.004,w=e.count,S=v.clone().addScaledVector(c,d*E).addScaledVector(x,.9);S.y-=E*.3;let g=.5+.5*qt(l+r*11);e.put(v.toArray(),f,g*.55,gs),e.put(v.clone().add(x).toArray(),f,g*.7,gs),e.put(S.toArray(),f,g,gs),d<0?e.index.push(w,w+1,w+2):e.index.push(w+1,w,w+2)}}}function Dm(e,t,n){t.forEach(([o,r,s,a,i,m],u)=>{for(let h=0;h<m;h++){let c=b=>qt(u*17.3+h*5.9+b),d=o+.05*(c(1)-.5),l=r+.05*(c(2)-.5),f=Math.atan2(a,s)+2.3*(c(3)-.5),v=i*1.3*(.5+.62*c(4)),x=v*(.22+.55*c(5)),E=.0044+.0034*c(6),w=f+1.57+.8*(c(7)-.5),S=n(d,l)-.008,g=e.count,y=(b,_,p,z)=>e.put([d+tn(f)*x*b+tn(w)*E*p*z,S+v*_,l+st(f)*x*b+st(w)*E*p*z],_,c(8),ol);e.id=u+h;for(let[b,_,p]of[[0,0,1],[.19,.5,1.05],[.62,.84,.72]])for(let z of[-1,1])y(b,_,p,z);y(1,1-.12*c(9),0,1),e.index.push(g,g+1,g+2,g+1,g+3,g+2,g+2,g+3,g+4,g+3,g+5,g+4,g+4,g+5,g+6)}})}function Cm(e,t,n){let o=new X(-st(t.rod.az),0,tn(t.rod.az)),r=n?8:4;t.rests.forEach((s,a)=>{let i=new X(s.f,s.g+s.h,s.r),m=a?[-.055,.035]:[-.02,.03],u=s.h+.1,h=a?1:1.25,c=n?a?9:5:2,d=Array.from({length:c+1},(f,v)=>{let x=v/c,E=1-x,w=st(ys*x)*u*.03;return[i.x+m[0]*E+w*st(x*6+a*2),i.y-.01-u*E,i.z+m[1]*E+w*tn(x*5+a)]}),l=f=>1+(n?.16*Xi(-(((f-.46)/.05)**2))+.22*ji(.86,1,f):0);e.id=10+a,e.cord(d,f=>el(.0148,.0112,f)*l(f),xs,r);for(let[f,v,x]of[[-1,a?.105:.058,1],[1,a?.072:.074,1.12]]){let E=[[0,-.024],[.011,-.014],[.0205,.004],[.026,.4*v],[.03+.012*v*8,v]].map(([g,y])=>{let b=i.clone().addScaledVector(o,f*g*x*h);return b.y+=y,b.toArray()});e.id=12+a*2+(f>0?1:0),e.cord(n?E:[E[0],E[2],E[4]],g=>el(.0104,.0064,g),xs,r);let w=new X(...E[4]),S=w.clone().sub(new X(...E[3])).normalize();n&&e.turned(w.toArray(),S.toArray(),[[-5e-4,.0066],[.0012,.005],[.0016,1e-4]],xs+.5,r)}if(a&&n){let v=new X(...d[5]);e.id=17,e.cord([v.toArray(),[v.x-.012,v.y+.013,v.z-.016],[v.x-.02,v.y+.03,v.z-.025]],x=>el(.0075,.005,x),xs,6),e.turned([v.x-.02,v.y+.03,v.z-.025],[-.3,.85,-.4],[[-5e-4,.0052],[.001,.004],[.0013,1e-4]],xs+.5,6)}})}var Pm=`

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
      float ragged = cwNoise(q * vec2(16., 40.) + 5.), dx = (x - (${La.x.toFixed(3)})) / ${La.long.toFixed(3)}, da = a / ${La.wide.toFixed(3)};

      float damp = smoothstep(.25, -.75, n.x) * smoothstep(-.75, .25, n.y) + .55 * smoothstep(.62, .74, abs(x)); c = mix(c, vec3(.150, .178, .048), .50 * damp * smoothstep(.40, .72, cwNoise(q * vec2(7., 13.) + 11.) + .16 * (ragged - .5)));

      float rub = 1. - smoothstep(.12, 1.25, pow(dx * dx + da * da, 1.5) + .75 * (ragged - .5) + .35 * (cwBark(q) - .8)), grain = cwNoise(q * vec2(4., 88.) + vec2(0., near * .5 * cwNoise(q * vec2(14., 9.)))); { float hair = cwNoise(q * vec2(7., 420.)); grain = mix(grain, .16 + .34 * cwCut(.40, grain, px, 90.) + .30 * cwCut(.62, grain, px, 90.) - .30 * cwCut(.72, hair, px, 420.), near); rub = mix(rub, cwCut(.45, rub + .5 * (cwNoise(q * vec2(30., 240.)) - .5), px, 60.), near); } vec3 wood = mix(vec3(.330, .208, .116), vec3(.560, .395, .228), .25 + mix(.45, .62, near) * grain + .35 * smoothstep(.55, 1., n.y)); c = mix(c, wood, rub * .86);

      float beside = min(abs(x + .100), abs(x - .522)); c *= 1. - .34 * (1. - smoothstep(0., .030, beside)) * smoothstep(-.75, -.35, n.y);
      c *= 1. - .35 * smoothstep(${(ko-.012).toFixed(3)}, ${ko.toFixed(3)}, abs(x));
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
`;var{sin:sr,cos:nl,tan:w5,max:sl,min:rl,abs:al,hypot:b5,atan2:S5}=Math,M5=(e,t,n)=>{let o=rl(1,sl(0,(n-e)/(t-e)));return o*o*(3-2*o)},Gt={from:-.103,wide:.62,down:.255,turn:1.42,half:2.07},Wm=(e,t)=>{let n=0;for(let o of[-.034,0,.034])for(let r of[-.15,0,.15])n=sl(n,en(e+o,t+r)-.1*al(o)-.012*al(r));return n};function il(e,t,n){let o=(n-.5)*2*Gt.half+.03*nl(t*9),r=al(o),s=Math.sign(o),a=Gt.from+Gt.wide*t+.012*sr(n*5.2+t*3)*(1-.4*t),i=rl(t,1-t)<.004||rl(n,1-n)<.004?-.0055:0,m=t*6.2832,u=s>0?1.1:3.4,h=M5(.75,1.95,r),c=(.0022+.0165*h)*(.62*sr(m*3.35+u+.7*sr(m*1.3+u))+.38*sr(m*6.2+u*2+1.1*n)),d=.0046*sr(m*1.6+o*2.1)*sr(m*.9-o*1.7+1),l=.0105+.0125*h+c+d+i,f,v;if(r<=Gt.turn){let x=Wm(a,o)+l;f=x*sr(o),v=x*nl(o)}else{let x=Wm(a,s*Gt.turn),E=(r-Gt.turn)*Gt.down;f=s*x*sr(Gt.turn)+s*l*(1+.5*h)+s*.05*E*E,v=x*nl(Gt.turn)-E;let w=S5(f,v),S=en(a,w)+.005+sl(0,l*.5),g=b5(f,v);g<S&&(f*=S/g,v>0&&(v*=S/g))}return Ve(f,v+e.axisY+a*w5(e.pitch),a)}var{sin:so,cos:Oo}=Math,bs=-.23,Nm=11102266,Ar=13933150,E5=6109732,Ln=14265176,_5=7027234;function Om(e,t,n,o){let r=t.yaw+.27,s=t.f+.012,a=t.r-.095,i=n(s,a),m=(f,v,x)=>{let E=f*Oo(r)-x*so(r),w=f*so(r)+x*Oo(r);return Ve(s+E,i+v+E*Math.tan(t.tiltF)+w*Math.tan(t.tiltR),a+w)},u=(f,v)=>{let x=e.mark().vertex;v();for(let E=x;E<e.mark().vertex;E++)o[E]=[-1,f]},h=0;function c(f,v,x,E,w,S,g,{tilt:y=0,coat:b=null,far:_=!0}={}){let p=[],z=[E,w,S],M=z.indexOf(Math.max(E,w,S));b===null&&h++;for(let k of[-.5,.5])for(let T of[-.5,.5])for(let H of[-.5,.5])p.push(m(f+k*E*Oo(y)-T*w*so(y),v+T*w*Oo(y)+k*E*so(y),x+H*S));for(let[k,T,H,P,R]of[[0,1,2,3,.86],[6,7,4,5,1],[0,2,4,6,.9],[1,5,3,7,1.03],[2,3,6,7,1.12],[4,5,0,1,.66]])e.face(...[k,T,H,P].map(C=>{let L=e.point(p[C],g,R),A=[C&4?.5:-.5,C&2?.5:-.5,C&1?.5:-.5].map((D,B)=>D*z[B]);return o[L]=b===null?[A[M]-20-h*.37%5,A[0]+A[1]+A[2]-A[M]+h*.119]:[-1,b],L}),_)}let d=(f,v)=>[.176-so(bs)*f+Oo(bs)*v,.216+Oo(bs)*f+so(bs)*v],l=(f,v,x,E,w,S,g,y)=>c(...d(f,v),x,w,E,S,g,{tilt:bs,...y});c(0,.012,0,.3,.02,.508,E5),c(0,.15,0,.284,.01,.49,8015665);for(let f of[-1,1]){for(let v=0;v<2;v++)c(.151*f,.054+v*.1075,0,.02,.1055,.506,[10247989,Nm][v]);c(0,.1075,.256*f,.29,.213,.02,10641976),c(.151*f,.2195,0,.027,.011,.536,Ar),c(0,.2195,.2565*f,.276,.011,.024,Ar);for(let v of[-1,1])for(let x=0;x<6;x++){let E=.0205+x*.0352;x%2?c(.1555*v,E,.2565*f,.0125,.0335,.0205,8145963,{far:!1}):c(.151*v,E,.261*f,.0208,.0335,.0125,8868911,{far:!1})}for(let v of[-1,1])u(2,()=>{c(.147*v,.0195,.2675*f,.034,.037,.003,Ln,{coat:2,far:!1}),c(.1625*v,.0195,.252*f,.003,.037,.034,Ln,{coat:2,far:!1})});c(.1625,.196,.165*f,.003,.036,.052,Ln,{coat:2,far:!1}),u(2,()=>e.tube(m(.1665,.2205,.165*f-.028),m(.1665,.2205,.165*f+.028),.0062,.0062,Ln,8))}l(.15,0,0,.262,.014,.492,Nm);for(let f of[-1,1]){l(.15,0,.2555*f,.3,.03,.025,Ar);for(let v of[.014,.286])l(v,.0165,.2505*f,.034,.003,.039,Ln,{coat:2,far:!1})}l(.0115,0,0,.023,.03,.488,Ar),l(.2885,0,0,.023,.03,.488,Ar),u(3,()=>e.grid(12,6,(f,v)=>{let x=-f*ao,E=(v-.5)*.172,w=.0105+.03*so(Math.PI*v)**.55,S=.0062+.003*so(Math.PI*v)**2,[g,y]=d(.158+1.5*S*Oo(x),w+S*so(x));e.point(m(g,y,E),_5,.92+.22*so(x))}));for(let f of[-1,1])l(.158,.01,.086*f,.03,.006,.024,Ln,{coat:2,far:!1});c(-.163,.186,0,.004,.046,.04,Ln,{coat:2}),u(2,()=>{e.tube(m(-.166,.176,0),m(-.173,.176,0),.0072,.006,Ln,8)}),l(.3,-.006,0,.026,.004,.034,Ln,{coat:2,far:!1}),c(-.012,.186,.018,.276,.062,.01,Ar),c(-.02,.18,.136,.01,.05,.226,Ar);for(let[f,v,x,E]of[[-.058,-.158,6261384,12946e3],[.058,-.09,11030586,12946e3]]){let w=e.mark().vertex;e.grid(9,14,(S,g,y,b)=>{let[_,p]=[[1e-4,.156],[.054,.156],[.055,.164],[.047,.1652],[.044,.214],[.047,.2428],[.055,.244],[.054,.253],[.011,.254],[1e-4,.25]][b],z=-S*ao;e.point(m(f+_*Oo(z),p,v+_*so(z)),b===3||b===4||b===5?x:b===9?3810327:E,.94+.1*Oo(z))}),e.tube(m(f+.046,.18,v),m(f+.066,.16,v+.012),.0012,.0012,15326392,4,!1)}[[-.085,12863791],[-.05,14721087],[.062,12863791]].forEach(([f,v],x)=>{let E=x===2?.03:.034,w=x===2?1.12:.92,S=[[.004,0,9398850],[.0045,.05,9398850],[.0062,.0525,16181448],[.013,.062,16181448],[.0215,.08,16181448],[.0238,.0992,16181448],[.0238,.0998,v],[.0205,.12,v],[.011,.134,v],[.0036,.138,5913128],[.003,.172,5913128],[1e-4,.173,5913128]],g=e.mark().vertex;e.grid(S.length-1,10,(y,b,_,p)=>{let[z,M,k]=S[p],T=-y*ao;e.point(m(f+w*z*Oo(T),.158+.0238*w+w*z*so(T),E+w*M+.012),k,.96+.06*so(T))});for(let y=g;y<e.mark().vertex;y++)o[y]=[-1,3]}),l(.17,-.009,.02,.105,.0035,.26,13217400,{coat:0,far:!1}),[[-.08,.185,11550764,15852221],[-.032,.15,4147765,14197322],[.02,.192,14260794,8079918],[.07,.152,4160902,15852221],[.118,.188,7155776,14271386]].forEach(([f,v,x,E],w)=>{let S=(g,y,b)=>{let[_,p]=d(v+g,-.0112-y);return m(_,p,f+b)};e.tube(S(-.017,.004,0),S(.016,.006,.002),.0032,.006,x,5,!1);for(let g=0;g<5;g++){let y=-.9+g*.45,b=e.point(S(.01,.004,0),E,.82);e.point(S(.012-.036*Oo(y),.013+.005*(g%2),.038*so(y)),E,1.12),e.point(S(.002,.006,.012*(g<2?-1:1)),E,.95),e.face(b,b+1,b+2,void 0,!1)}})}var z5=`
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
`,et={f:-1.21,r:-.865,halfF:.568,halfR:.824},k5={hat:[-1.435,-.37,.215],mug:[-.94,-.3,.075],kettle:[-1.405,-.89,.135],book:[-1.065,-.625,.105]},T5=[[-1.72,-.63,-1.22,-.6,.019,.034],[-1.2,-.12,-.72,-.52,.018,.036],[-1.66,-1.3,-1.46,-1.66,.02,.038],[-1.62,-.1,-1.17,-.33,.013,.032],[-.8,-.62,-.68,-1.02,.014,.03],[-1.7,-.8,-1.6,-1.22,.012,.034]],cl=.235,Rr=.0135;function qm(e,t,n,o){let r=ca({lod:!0}),{sin:s,cos:a,hypot:i,min:m,max:u,exp:h,PI:c}=Math,d=[],l=(te,I,Z,F)=>{let O=r.grid(te,I,Z,F);return d.push([O,te,I]),O},f=(te,I)=>t(e.x+te,e.z+I),{hat:v,mug:x,kettle:E,book:w}=k5,S=(te,I,Z)=>{let F=m(1,u(0,(Z-te)/(I-te)));return F*F*(3-2*F)},g=[n.kit.f+.012,n.kit.r-.095],y=n.kit.yaw+.27,b=(te,I)=>{let Z=0;for(let[de,me,Q]of[v,x,E,w])Z=u(Z,1-S(Q,Q+.1,i(te-de,I-me)));let F=te-g[0],O=I-g[1],V=F*a(y)+O*s(y),ie=O*a(y)-F*s(y);return u(Z,1-S(0,.09,i(u(0,Math.abs(V)-.165),u(0,Math.abs(ie)-.27))))},_=(te,I)=>{let Z=1-b(te,I),F=m(et.halfF-Math.abs(te-et.f),et.halfR-Math.abs(I-et.r)),O=.0205+.0022*s(11*te+7*I)+.0016*s(17*I-9*te);for(let[V,ie,de,me,Q,se]of T5){let ue=de-V,ve=me-ie,Se=i(ue,ve),Me=((te-V)*ue+(I-ie)*ve)/(Se*Se),Re=((te-V)*ve-(I-ie)*ue)/Se+.018*s(Me*5+V*9);Me>-.15&&Me<1.15&&(O+=Z*Q*h(-Re*Re/(se*se*(Re>0?.6:1.5)))*s(c*m(1,u(0,(Me+.15)/1.3)))**.8)}return f(te,I)+O-.0095*(1-S(0,.055,F))};function p(te,I){let Z=et.f+et.halfF*(2*I-1)+.03*(2*te-1)+.014*s(te*13+I*4),F=et.r+et.halfR*(2*te-1)-.03*(2*I-1)+.012*s(17*I+te*3),O=0,V=(cl-2*et.halfF*(1-I)-2*et.halfR*(1-te))/Math.SQRT2;if(V>0){let ie=m(c,V/Rr),de=Rr*s(ie)-u(0,V-c*Rr),me=V-de;O=Rr*(1-a(ie))+.006*S(c*Rr,.11,V),Z-=me/Math.SQRT2,F-=me/Math.SQRT2}return Ve(Z,_(Z,F)+O,F)}let z=[],M=(te,I)=>{let Z=r.mark().vertex;I();for(let F=Z;F<r.mark().vertex;F++)z[F]=[-1,te]};r.grid(28,40,(te,I)=>{z[r.point(p(te,I),16048049,.97+.03*s(9*te+I*7))]=[te,I]});for(let te of[0,1])for(let I=0;I<49;I++){let Z=(I+.5)/49,F=.026+.007*s(I*17);r.grid(2,1,(O,V)=>{let ie=p(Z+(O-.5)*.0085*(1-.45*V)+.004*s(I*5)*V,te+(2*te-1)*F*V);ie.y-=.007*V,r.point(ie,I%3?14796439:12878945,1-.23*V)})}let k=[0,.012],T=[0,.007];for(let te=1;te<30;te++)k.push(.012+.976*te/30);k.push(.988,1);for(let te=1;te<28;te++)T.push(.007+.986*te/28);T.push(.993,1),r.grid(T.length-1,k.length-1,(te,I,Z,F)=>{let O=il(n.log,k[Z],T[F]);z[r.point(O,16777215,1)]=[k[Z]-3,T[F]]});for(let te of[0,1])for(let I=0;I<31;I++){let Z=il(n.log,.012+.976*(I+.5)/31,te),F=te?1:-1;r.grid(1,2,(O,V)=>{let ie=Z.clone(),de=O*ao;ie.x+=F*(.003+.006*V*s(I*7))+.0062*(1-.25*V)*a(de),ie.y+=.004-V*(.05+.008*s(I*5)),ie.z+=.0072*(1-.25*V)*s(de)+.008*s(I*3)*V,r.point(ie,I%4?15521448:6263440,1.04-.2*V)})}let[H,P]=v,R=_(H,P),C=(f(H+.18,P)-f(H-.18,P))/.36,L=(f(H,P+.18)-f(H,P-.18))/.36;function A(te,I,Z){let F=I*a(te),O=I*1.065*s(te);return Ve(H+F,R+Z+F*C+O*L,P+O)}l(16,40,(te,I,Z,F)=>{let O=ao*te,V=.233*I*(1+.029*s(3*O)+.016*a(5*O)),ie=.01+I*I*(.022+.019*s(2*O+.6)+.017*s(O*3));r.point(A(O,V,ie),F===16?13080658:15779444,(F%2?.92:1)*(.88+.06*s(11*O)+.13*I)*(1-.24*S(.8,.52,I)*S(.44,.52,I))),z[r.mark().vertex-1]=[.233*I-9,1.2*te]});let D=[[.119,.01],[.12,.028],[.116,.062],[.116,.062],[.113,.09],[.106,.119],[.096,.138],[.073,.148],[.048,.145],[.022,.133],[0,.129]],B=0;l(D.length-1,36,(te,I,Z,F)=>{let[O,V]=D[F],ie=-ao*te;!Z&&F&&(B+=i(O-D[F-1][0],V-D[F-1][1]));let de=r.point(A(ie,O*(1+.027*s(3*ie)),V+.003*a(2*ie)),F===1||F===2?9913399:15251816,.89+.085*s(ie*19)+.08*a(ie*5)+.1*I);F>2&&(z[de]=[B-8.7,1.2*te])});for(let te of[-1,1])r.grid(7,2,(I,Z)=>{let F=2.53+te*Z*.42;r.point(A(F,.117+.021*(I-.5)+.062*Z,.061-.017*Z+.009*s(5*Z)),11227201,.9+.17*s(Z*4))});let[W,q]=x,N=_(W,q)-.002,Y=[[1e-4,.001],[.046,0],[.0525,.005],[.0565,.03],[.06,.106],[.0625,.11],[.0625,.114],[.0605,.1165],[.0575,.1155],[.056,.11],[.0545,.093],[.052,.091],[1e-4,.091]];M(1,()=>{l(Y.length-1,28,(te,I,Z,F)=>{let[O,V]=Y[F],ie=-ao*te;r.point(Ve(W+O*a(ie),N+V,q+O*s(ie)),F>=11?9061660:F>=5&&F<=8?3431268:16773072,F<9?.96+.08*a(ie)+.04*s(ie):F<11?.7:.78+.16*a(ie))}),l(12,8,(te,I)=>{let Z=I*3.5-.18,F=-te*ao,O=.034+.0075*a(F);r.point(Ve(W+.0075*1.45*s(F),N+.058+O*a(Z),q+.054+O*s(Z)),16771013,.94+.08*a(F))})}),R5(r,w,_,z),hu(r,n,z),Om(r,n.kit,_,z),M(1,()=>L5(r,l,E[0],_(E[0],E[1])-.002,E[1]));let j=r.finish("Tea on the fishing bank"),$=j.geometry.attributes.normal,ne=new X,K=new X;for(let[te,I,Z]of d)for(let F=0;F<=I;F++){let O=te+F*(Z+1),V=O+Z;ne.fromBufferAttribute($,O).add(K.fromBufferAttribute($,V)).normalize(),$.setXYZ(O,ne.x,ne.y,ne.z),$.setXYZ(V,ne.x,ne.y,ne.z)}j.position.set(e.x,0,e.z),j.castShadow=!0;let oe=new Float32Array(j.geometry.attributes.position.count*2).fill(-1);z.forEach((te,I)=>oe.set(te,2*I)),j.geometry.setAttribute("blanket",new we(oe,2));let ee=j.material;o(ee);let re=ee.onBeforeCompile,ce=ee.customProgramCacheKey.bind(ee),ae=(te,I,Z)=>`near_=max(near_,1.-smoothstep(0.,${Z.toFixed(3)},length(vBankAt-vec2(${te[0].toFixed(3)},${te[1].toFixed(3)}))-${I.toFixed(3)}));`;return ee.onBeforeCompile=(te,I)=>{re.call(ee,te,I),te.vertexShader=`attribute vec2 blanket; varying vec2 vBlanket, vBankAt; varying vec3 vBankN, vBankEye;
`+te.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vBlanket=blanket; vBankAt=position.xz; vBankN=normal; vBankEye=cameraPosition-(modelMatrix*vec4(position,1.)).xyz;`),te.fragmentShader=`varying vec2 vBlanket, vBankAt; varying vec3 vBankN, vBankEye;
`+z5+A5+te.fragmentShader.replace("#include <color_fragment>",`
      #include <color_fragment>
      vec2 thread=vBlanket*vec2(8.,5.5);
      float blur=max(.016,length(fwidth(thread))*.37);
      if(vBlanket.x>=0.){
        vec2 k=abs(fract(thread)-.5), in_=min(vBlanket,1.-vBlanket)*vec2(${(2*et.halfR).toFixed(3)},${(2*et.halfF).toFixed(3)});
        vec2 band=1.-smoothstep(.155-blur,.155+blur,k);
        vec2 pin=1.-smoothstep(.014,.014+blur,abs(k-.253));
        vec3 dye=vec3(.85,.324,.248);
        vec3 weave=mix(vec3(1.),dye,.87*band.x)*mix(vec3(1.),dye,.87*band.y);
        weave*=1.-.43*max(pin.x,pin.y);
        diffuseColor.rgb*=mix(weave,vec3(.85,.60,.54),smoothstep(.09,.42,blur));

        vec2 from_=vec2(1.-vBlanket.y,1.-vBlanket.x)*vec2(${(2*et.halfF).toFixed(3)},${(2*et.halfR).toFixed(3)}); float crease=${cl.toFixed(3)}-from_.x-from_.y;
        float lining=smoothstep(${(Rr*1.6*Math.SQRT2).toFixed(4)},${(Rr*2.1*Math.SQRT2).toFixed(4)},crease);
        diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.80,.52,.33)*(.94+.10*slub(vBlanket*vec2(30.,21.))),lining*.86);
        diffuseColor.rgb*=1.-.50*step(crease,0.)*(1.-smoothstep(0.,.045,max(0.,max(from_.x,from_.y)-${(cl-.012).toFixed(3)})));
        diffuseColor.rgb*=yarn(vBlanket*vec2(1.14,1.65),260.,.16);

        float hem=min(in_.x,in_.y), px=max(length(fwidth(vBlanket*vec2(1.65,1.14))),.0004);
        diffuseColor.rgb*=1.-.22*(1.-smoothstep(.0,.0012+px,abs(hem-.021)))*(1.-smoothstep(.002,.008,px)); diffuseColor.rgb*=mix(1.07,1.,smoothstep(.018,.021+px,hem));

        float near_=0.; ${ae(v,.205,.085)} ${ae(x,.05,.05)} ${ae(E,.1,.085)}
        { vec2 q=vBankAt-vec2(${g.map(Z=>Z.toFixed(3)).join(",")}); q=vec2((${a(y).toFixed(4)})*q.x+(${s(y).toFixed(4)})*q.y,(${a(y).toFixed(4)})*q.y-(${s(y).toFixed(4)})*q.x); near_=max(near_,1.-smoothstep(0.,.085,length(max(abs(q)-vec2(.158,.262),0.)))); }
        { vec2 q=vBankAt-vec2(${w[0].toFixed(3)},${w[1].toFixed(3)}); q=vec2((${a(Ha).toFixed(4)})*q.x+(${s(Ha).toFixed(4)})*q.y,(${a(Ha).toFixed(4)})*q.y-(${s(Ha).toFixed(4)})*q.x); near_=max(near_,.8*(1.-smoothstep(0.,.030,length(max(abs(q)-vec2(.075,.100),0.))))); }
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
      }`)},ee.customProgramCacheKey=()=>ce()+"-blanket",j}var Fm=(2*Gt.half-2*Gt.turn)*Gt.down+2*Gt.turn*.262,A5=`

float cut(float edge,float x,float px,float grain){ float w=.022+px*grain; return smoothstep(edge-w,edge+w,x); }

vec3 boxWood(vec3 base,vec2 m,float px){
  float broad=slub(vec2(m.x*5.,m.y*46.)), dab=slub(vec2(m.x*13.+7.,m.y*105.)), hair=slub(vec2(m.x*24.+3.,m.y*420.))*(1.-smoothstep(.0008,.0030,px));

  float near_=1.-smoothstep(.0014,.0045,px); hair*=1.-near_*.4;
  float b_=.52*(cut(-.10,broad+.30*hair,px,90.)+cut(.10,broad+.30*hair,px,90.)-1.)*.62, d_=.30*(cut(.10,dab+.25*hair,px,210.)-.35)*.8;
  vec3 c=base*(1.+mix(.52*broad+.30*dab,b_+d_,near_)+.26*hair); broad=mix(broad,.30*cut(.10,broad+.30*hair,px,90.),near_); return mix(c,c*vec3(1.20,1.06,.80),smoothstep(0.,.38,broad)*.8); }

vec3 throwWool(vec2 at,vec3 n,vec3 eye){
  vec2 m=at*vec2(${Gt.wide.toFixed(2)},${Fm.toFixed(3)}), px=max(fwidth(m),vec2(.0003)); float end=min(m.y,${Fm.toFixed(3)}-m.y)+.0022*slub(vec2(m.x*60.,3.)), side_=min(m.x,${Gt.wide.toFixed(2)}-m.x);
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
`,Ha=.62;function R5(e,[t,n],o,r){let{sin:s,cos:a}=Math,i=a(Ha),m=s(Ha),u=(d,l,f)=>{let v=t+d*i-f*m,x=n+d*m+f*i;return Ve(v,o(t,n)+l,x)},h=(d,l)=>{let f=Math.abs(d);return[.08*d*(1-.03*f),l+.034*(1-f**1.7)-.004*f]},c=e.mark().vertex;e.grid(1,12,(d,l)=>{let[f,v]=h(2*d-1,.01);e.point(u(f,v,(l-.5)*.205),Math.abs(d-.5)<.07?5200950:6714431,.98+.1*(1-Math.abs(2*d-1)))});for(let d of[-1,1])e.grid(1,12,(l,f)=>{let[v,x]=h(d*(2*l-1),.01-.0032*f);e.point(u(v,x,d*.1025),5003312,.85)}),e.grid(1,12,(l,f)=>{let[v,x]=h(.94*d*(2*l-1),.0068-.0062*f);e.point(u(v,Math.max(8e-4,x-.012*f*(1-(2*l-1)**2)),d*.0985),15917757,1-.22*f)}),e.grid(1,1,(l,f)=>{let v=d*(.36+.3*l),[x,E]=h(v,.0106);e.point(u(x,E,d*(f-.5)*.12),14267754,1)});for(let d=c;d<e.mark().vertex;d++)r[d]=[-1,0];e.grid(5,1,(d,l)=>e.point(u(.01+(d-.5)*.007+.02*l*l,.014*(1-l)+.002,.1+.055*l),11026479,1.05-.2*l))}function L5(e,t,n,o,r){let{sin:s,cos:a}=Math,i=15785138,m=3693920,u=7619623,h=[[1e-4,.002,m],[.09,0,m],[.112,.006,m],[.117,.011,m],[.1185,.0125,i],[.133,.04,i],[.139,.074,i],[.139,.107,i],[.1345,.142,i],[.124,.172,i],[.108,.191,i],[.099,.1965,i],[.1025,.2,m],[.1035,.205,m],[.1005,.21,m],[.0985,.2112,i],[.062,.229,i],[.03,.2345,i],[0,.235,i]];t(h.length-1,32,(c,d,l,f)=>{let[v,x,E]=h[f],w=-c*ao;e.point(Ve(n+v*a(w),o+x,r+v*s(w)),E,.97+.06*a(w)+.03*s(2*w))}),e.tube(Ve(n,o+.228,r),Ve(n,o+.256,r),.015,.019,u),e.blob(n,o+.261,r,.035,.015,.035,u),t(12,12,(c,d)=>{let l=c*ao,f=.052-.032*d+.006*d**12;e.point(Ve(n-.091-.144*d+.69*f*s(l),o+.073+.13*d-.021*s(ao*d)+.73*f*s(l),r+f*a(l)),d>.95?m:i,.98+.04*s(l))}),e.tube(Ve(n-.235,o+.203,r),Ve(n-.237,o+.205,r),.019,.019,3944484),t(28,8,(c,d)=>{let l=Math.PI*d,f=-ao*c,v=d>.33&&d<.67,x=v?.0155:.0055;e.point(Ve(n+a(f)*x,o+.15+(.209+x*s(f))*s(l),r+(.132+x*s(f))*a(l)),v?u:m,.95+.12*s(f))});for(let c of[-1,1])e.tube(Ve(n,o+.15,r+c*.131),Ve(n,o+.15,r+c*.143),.0115,.0095,m,8,!1)}var{sin:Et,cos:Ut,PI:To,min:Zi,max:dl,abs:ll}=Math,on=To*2,ir=(e,t,n)=>new X(e,t,n),Qi=(e,t,n)=>e+(t-e)*n,Yi=3,fl=4,H5=5,Im=6,ul=7,ml={r:.24,rim:.375,lid:.05,stakes:28,rows:29},cr=e=>{let t=e/ml.rim;return Qi(.176,.214,t)+.064*Et(To*Zi(1,t**.8))**.9-.006};function B5(e){let t=[],n=(m,u)=>{let h=0;for(let c=1.2;c<2.2;c+=.1)h=dl(h,en(m,u*c)*Et(c));return u*h};for(let[m,u,h,c]of[[-.66,1,.11,8],[-.36,1,.085,6],[-.17,1,.065,5],[.3,1,.05,5],[.57,1,.075,6],[.7,1,.12,8],[-.66,-1,.16,9],[-.5,-1,.11,6],[-.27,-1,.15,9],[-.12,-1,.1,5],[.53,-1,.13,7],[.66,-1,.17,9]])t.push([n(m,u),m,u,.5*(qt(m*9)-.5),h,c]);for(let[m,u]of[[-.15,.13],[.02,.09],[.15,.12]])t.push([m,ko+.03,.2,1,u,6]);let{f:o,r,halfF:s,halfR:a}=et,i=.022;for(let[m,u,h]of[[-.93,0,.13],[-.6,0,.1],[-.12,0,.14],[.33,0,.1],[.72,0,.13],[-.8,1,.12],[-.15,1,.1],[.45,1,.13],[-.7,2,.1],[-.05,2,.12],[.55,2,.09]])t.push(u===0?[o-s-i,r+m*a,1,.2,h,7]:u===1?[o+m*s,r-a-i,.2,1,h,7]:[o+m*s,r+a+i,.1,-1,h,6]);for(let[m,u]of[[.4,.13],[1,.09],[-.6,.12],[-1.5,.14],[-2.4,.11]])t.push([e.creel.f+.205*Ut(m),e.creel.r+.205*Et(m),Ut(m),Et(m),u,7]);return t}function D5(e,t=()=>e.creel.y){let n=la(),o=e.log.pitch,r=ir(0,Et(o),Ut(o)),s=ir(0,Ut(o),-Et(o)),a=ir(0,e.log.axisY,0),i=(b,_,p)=>{let z=a.clone().addScaledVector(r,b).addScaledVector(s,p*Ut(_));return z.x+=p*Et(_),[z.x,z.y,z.z]},m=e.creel,u=ir(Ut(m.yaw),Math.tan(m.tiltF),Et(m.yaw)).normalize(),h=ir(-Et(m.yaw),Math.tan(m.tiltR),Ut(m.yaw)).normalize(),c=h.clone().cross(u).normalize(),d=u.clone().cross(c).normalize(),l=d.clone().cross(c),f=(b,_,p)=>{let z=ir(m.f,m.y,m.r).addScaledVector(d,_*Ut(b)).addScaledVector(c,p).addScaledVector(l,_*Et(b));return[z.x,z.y,z.z]},v=Math.atan2(-l.x*.85-l.z*-.3,-d.x*.85-d.z*-.3),x=b=>{Hm(n,i,b),b&&(Bm(n,[.265,-.61],t),Dm(n,B5(e),t)),Cm(n,e,b);let{rim:_,stakes:p,rows:z}=ml;n.id=0,n.net(b?6:3,b?28:12,(k,T)=>{let H=Qi(.004,_,T);n.put(f(-k*on,cr(H)-.0085,H),k,T,b?H5:Yi+.5)});let M=k=>_+.01+ml.lid*(1-(k/.222)**2);if(!b)n.net(3,12,(k,T)=>{let H=.226*(1-T);n.put(f(-k*on,H,M(H)),k,T,Yi+.5)});else{let k=(_-.016)/z,T=2,H=2,P=(L,A,D,B,W,q)=>{n.id=L,n.net(T,B,(N,Y)=>{let j=N*on,$=Ut(To*(p*N+L)),ne=(Y-.5)*To,[K,oe,ee,re]=D,ce=q*$;n.put(f(-j,K(oe)+(ee?ce+.0052*Ut(ne):W*Et(ne)*.5),oe+(ee?Et(ne)*W*.56:0)+(ee?0:ce+.005*Ut(ne))),N*K(oe)*on,Y,Yi+.49*(.5+.5*$))})};for(let L=0;L<z;L++)P(L,0,[cr,.01+k*(L+.5),1,0],p*H,k,.0042);for(let L=0;L<p;L++){let A=-L/p*on;n.id=L,n.cord(Array.from({length:6},(D,B)=>{let W=.004+(_-.004)*B/5;return f(A,cr(W),W)}),.004,fl,4)}for(let[L,A,D,B]of[[cr(_)-.001,_+.001,.0068,15],[.224,_+.014,.0056,14]])for(let W=0;W<3;W++)n.id=40+W,n.cord(Array.from({length:57},(q,N)=>{let Y=N/56*on,j=Y*B+W*on/3;return f(-Y,L+D*.72*Ut(j),A+D*.72*Et(j))}),D*.78,fl,3);for(let L=0;L<12;L++){let A=.216-L*.0172;n.id=60+L,n.net(2,p*H,(D,B)=>{let W=D*on,q=Ut(To*(p*D+L)),N=(B-.5)*To,Y=dl(.002,A+Et(N)*.0098);n.put(f(W,Y,M(A)+.0034*q*Zi(1,A/.06)+.0046*Ut(N)+(A-Y)*.3),D*A*on,B,Yi+.49*(.5+.5*q))})}for(let L=0;L<2;L++)n.id=80+L,n.cord(Array.from({length:33},(A,D)=>{let B=D/32,W=.01+.056*Et(To*B)**.62,q=(B-.5)*.17,N=B*26+L*To,Y=v+To/2,j=.0052*Ut(N),$=M(ll(q))-.008+W+.0052*Et(N);return f(Y+Math.atan2(j,q),Math.hypot(q,j),$)}),.0052,fl,5);let R=(L,A,D,B)=>{n.id=B;let W=L.length-1,q=0,N=L.map(Y=>ir(...Y));n.net(W,5,(Y,j,$,ne)=>{let K=N[Zi(W,ne+1)].clone().sub(N[dl(0,ne-1)]).normalize(),oe=ir(m.f,m.y+.2,m.r),ee=N[ne].clone().sub(oe);ee.addScaledVector(K,-ee.dot(K)).normalize();let re=K.clone().cross(ee);!$&&ne&&(q+=N[ne].distanceTo(N[ne-1]));let[ce,ae]=[[-1,-.0014],[-1,.0012],[-.55,.0022],[.55,.0022],[1,.0012],[1,-.0014]][$],te=N[ne].clone().addScaledVector(re,ce*A).addScaledVector(ee,ae);n.put([te.x,te.y,te.z],q,ce,D)})},C=[];for(let L=0;L<=26;L++){let A=Qi(-.222,.222,L/26);C.push(f(A<0?v+To:v,ll(A),M(ll(A))+.0105))}for(let L of[-.017,0,.02,.045,.073,.099,.121]){let A=_-L;C.push(f(v,cr(Zi(A,_))+(L<.005?.015:.0118)+(L>.11?.003:0),A))}R(C,.0135,Im,0);{let L=_-.063,A=cr(L)+.015,D=.0205/A,B=[[-D,-.0125],[D,-.0125],[D,.0125],[-D,.0125],[-D,-.0125]];n.id=0,n.cord(B.map(([W,q])=>f(v+W,A,L+q)),.0021,ul,6),n.cord([[-D*.1,.0125],[0,0],[D*.05,-.014]].map(([W,q])=>f(v+W,A+.0022,L+q)),.0014,ul,5)}R(Array.from({length:41},(L,A)=>{let D=A/40,B=v+Qi(-1.62,1.5,D),W=_-.017-.225*Et(To*D)**.75-.018*D;return f(B,cr(W)+.011+.006*Et(To*D),W)}),.0125,Im,1);for(let[L,A]of[[v-1.62,_-.017],[v+1.5,_-.035]])n.id=1,n.cord(Array.from({length:17},(D,B)=>{let W=B/16*on;return f(L+Ut(W)*.0165/.22,cr(A)+.0125,A+Et(W)*.0165)}),.0023,ul,6)}};x(!0);let E=n.index.length;x(!1);let w=n.mesh("","",null,"","").geometry,S=w.attributes.made,g=w.attributes.normal;for(let b=0;b<S.count;b++)S.getZ(b)>=gs&&g.setXYZ(b,.46,.8,.39);let y=w.index.array;return{geometry:w,near:new we(y.slice(0,E),1),far:new we(y.slice(E),1)}}var C5=` if (made.z > ${ol-.5}) { float up_ = made.x * made.x, at_ = position.x * 2.1 + position.z * 1.3; transformed.xz += up_ * (vec2(.016, .010) * sin(uTuftTime * 1.3 - at_) + vec2(.006, -.005) * sin(uTuftTime * 4.1 + at_ * 5. + made.y * 6.28)); }
`;function Gm(e,t,n,o,r={value:0}){let{geometry:s,near:a,far:i}=D5(t,o),m=new ft({side:Ue,fog:!0});s.setIndex(a),m.name="log-and-creel",n(m);let u=m.onBeforeCompile,h=m.customProgramCacheKey.bind(m);m.onBeforeCompile=(d,l)=>{u.call(m,d,l),d.uniforms.uTuftTime=r,d.vertexShader=`uniform float uTuftTime; attribute vec3 made; attribute float own; varying vec4 vCamp; varying vec3 vCampAt, vCampN;
`+d.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
`+C5+" vCamp = vec4(made, own); vCampAt = position; vCampN = normal;"),d.fragmentShader=`varying vec4 vCamp; varying vec3 vCampAt, vCampN;
`+P5+d.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
 diffuseColor.rgb = campWood(vCampAt, normalize(vCampN + vec3(0., .0001, 0.)), vCamp);`)},m.customProgramCacheKey=()=>h()+"|log-and-creel";let c=new Te(s,m);return c.name="The log and the creel",c.position.set(e.x,0,e.z),c.castShadow=!0,c.receiveShadow=!1,c.userData.lod={near:a,far:i,on:"near"},c}var P5=`
float cwHash(vec2 p) { vec3 q = fract(p.xyx * .1031); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y) * q.z); }
float cwNoise(vec2 p) { vec2 i = floor(p), u = fract(p); u = u * u * (3. - 2. * u); return mix(mix(cwHash(i), cwHash(i + vec2(1., 0.)), u.x), mix(cwHash(i + vec2(0., 1.)), cwHash(i + 1.), u.x), u.y); }
${Pm}vec3 campWood(vec3 p, vec3 n, vec4 m) {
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
`;var W5=e=>.8*Math.min(1,5/Math.max(e,.1)),Fe={x:42.45,z:-12.6},nn={x0:Fe.x-4.5,x1:Fe.x+9.5,z0:Fe.z-12,z1:Fe.z+12},Ji=Wo.log.len/2,Ot={f:.42,r:.32,w:.28},Ba={f:2.6,r:.15,w:.45},Ss=e=>`vec2(${e.f.toFixed(3)}, ${e.r.toFixed(3)})`,N5=`
float stationSeg(vec2 q, vec2 a, vec2 b) { vec2 ab = b - a; return length(q - a - ab * clamp(dot(q - a, ab) / dot(ab, ab), 0.0, 1.0)); }
vec4 stationDist(vec2 p) {
  vec2 q = p - vec2(${Fe.x.toFixed(3)}, ${Fe.z.toFixed(3)});



  if (dot(q,q) > 100.0) return vec4(1.0);
  float dLog = stationSeg(q, vec2(0.0, ${(-Ji).toFixed(3)}), vec2(0.0, ${Ji.toFixed(3)})) - ${(Wo.log.r+.04).toFixed(3)};
  float dCreel = length(q - ${Ss(Mn.creel)}), dKit = length(q - ${Ss(Mn.kit)});
  float dPath = stationSeg(q, vec2(${Ot.f}, 0.0), vec2(${Ba.f}, ${Ba.r})) - ${Ba.w};
  vec2 rug = abs(q - ${Ss(et)}) - vec2(${et.halfF}, ${et.halfR});
  float dRug = max(rug.x,rug.y) - .05;
  float dWalk = stationSeg(q, vec2(-2.55,.32), vec2(-.08,.58)) - .24;
  float dCamp = min(min(dLog - 0.75, dPath), min(dCreel - 0.6, dKit - 0.8));
  dCamp = min(dCamp, min(dRug-.23, dWalk));
  return vec4(dLog, stationSeg(q, vec2(${Ot.f}, ${-Ot.r}), vec2(${Ot.f}, ${Ot.r})) - ${Ot.w},
              min(dRug,min(dCreel - ${(Wo.creel.w/2+.02).toFixed(3)}, dKit - ${(Wo.kit.d/2+.02).toFixed(3)})), dCamp);
}
float stationTakes(vec2 p, float j) { vec4 d = stationDist(p); return (d.x < 0.0 || d.z < 0.0 || d.y < 0.2 * (j - 0.75)) ? 1.0 : 0.0; }
float stationTread(vec2 p, float j) { vec4 d = stationDist(p); return mix(0.26 + 0.20 * j, 1.0, smoothstep(-0.1, 0.5, d.w + 0.2 * (j - 0.5))); }
`,Lr=(e,t,n,o,r,s)=>{let a=r-n,i=s-o,m=Math.max(0,Math.min(1,((e-n)*a+(t-o)*i)/(a*a+i*i)));return Math.hypot(e-n-a*m,t-o-i*m)};function pl(e,t){let n=e-Fe.x,o=t-Fe.z,r=Lr(n,o,0,-Ji,0,Ji)-Wo.log.r-.04,s=Math.hypot(n-Mn.creel.f,o-Mn.creel.r),a=Math.hypot(n-Mn.kit.f,o-Mn.kit.r),i=Math.max(Math.abs(n-et.f)-et.halfF,Math.abs(o-et.r)-et.halfR),m=Lr(n,o,Ot.f,-Ot.r,Ot.f,Ot.r)-Ot.w;return{things:Math.min(r,s-Wo.creel.w/2-.02,i),feet:m,edge:Math.min(r-.75,Lr(n,o,Ot.f,0,Ba.f,Ba.r)-Ba.w,s-.6,a-.8,i-.28,Lr(n,o,-2.55,.32,-.08,.58)-.24)}}function O5(e,t){let n=Lr(e,t,Ot.f,-Ot.r,Ot.f,Ot.r)-Ot.w,o=Lr(e,t,-.21,.55,2.3,-.09)-.18,r=Lr(e,t,-2.8,.25,-.23,.63)-.12;return .65*(1-Math.max(0,Math.min(1,(Math.min(n,o,r)+.08)/.5)))}var F5="if (r1 > keep) transformed.xyz = vec3(0.0, -1.0e4, 0.0);",Um="// STATION_ROOT_SCALE";function Vm({scene:e,light:t,water:n=.02,time:o={value:0}}){let r=(y,b,_)=>new X(Fe.x+y,b,Fe.z+_),s=[],i=Math.ceil((nn.x1-nn.x0)/.5),m=Math.ceil((nn.z1-nn.z0)/.5),u=Array.from({length:i*m},()=>[]),h=(y,b)=>[Math.floor((y-nn.x0)/.5),Math.floor((b-nn.z0)/.5)];function c(y){let b=y.geometry.attributes.position,_=y.geometry.index;if(!b)return;y.updateWorldMatrix(!0,!1);let p=[new X,new X,new X],z=_?_.count:b.count;for(let M=0;M<z;M+=3){for(let B=0;B<3;B++)p[B].fromBufferAttribute(b,_?_.getX(M+B):M+B).applyMatrix4(y.matrixWorld);let k=Math.min(p[0].x,p[1].x,p[2].x),T=Math.max(p[0].x,p[1].x,p[2].x),H=Math.min(p[0].z,p[1].z,p[2].z),P=Math.max(p[0].z,p[1].z,p[2].z);if(T<nn.x0||k>nn.x1||P<nn.z0||H>nn.z1)continue;let R=s.length;s.push(p.map(B=>[B.x,B.y,B.z]));let[C,L]=h(k,H),[A,D]=h(T,P);for(let B=Math.max(0,C);B<=Math.min(i-1,A);B++)for(let W=Math.max(0,L);W<=Math.min(m-1,D);W++)u[W*i+B].push(R)}}function d(y,b,_=!1){let[p,z]=h(y,b);if(p<0||z<0||p>=i||z>=m)return _?n:null;let M=-1/0,k=1/0,T=n;for(let H of u[z*i+p]){let[P,R,C]=s[H],L=(R[2]-C[2])*(P[0]-C[0])+(C[0]-R[0])*(P[2]-C[2]);if(Math.abs(L)>1e-12){let A=((R[2]-C[2])*(y-C[0])+(C[0]-R[0])*(b-C[2]))/L,D=((C[2]-P[2])*(y-C[0])+(P[0]-C[0])*(b-C[2]))/L,B=1-A-D;A>=-1e-6&&D>=-1e-6&&B>=-1e-6&&(M=Math.max(M,A*P[1]+D*R[1]+B*C[1]))}if(_)for(let A of s[H]){let D=(A[0]-y)**2+(A[2]-b)**2;D<k&&(k=D,T=A[1])}}return M>-1/0?M:_?T:null}let l=(y,b)=>d(y,b,!0),f=(y,b=16777215)=>{let _=new ft({map:y,color:b,side:Ue,fog:!0});return t(_),_},v=(y,b)=>{let _=[],p=[],z=[],M=[],k=new X,T=new ff;for(let C of b)C.updateMatrixWorld(!0),C.traverse(L=>{if(!L.isMesh)return;let{position:A,normal:D,color:B}=L.geometry.attributes,W=_.length/3,q=L.material.color;T.getNormalMatrix(L.matrixWorld);for(let N=0;N<A.count;N++)_.push(...k.fromBufferAttribute(A,N).applyMatrix4(L.matrixWorld)),p.push(...k.fromBufferAttribute(D,N).applyMatrix3(T).normalize()),z.push(q.r*(B?B.getX(N):1),q.g*(B?B.getY(N):1),q.b*(B?B.getZ(N):1));for(let N of L.geometry.index.array)M.push(W+N);L.geometry.dispose()});let H=new We;H.setIndex(M),H.setAttribute("position",new Oe(_,3)),H.setAttribute("normal",new Oe(p,3)),H.setAttribute("color",new Oe(z,3));let P=f(null);P.vertexColors=!0;let R=new Te(H,P);return R.name=y,R},x=new wn;x.name="fishing_station";async function E(){if(!s.length)return console.warn("station: no turf sampled round the seat"),null;let y=pu((L,A)=>l(Fe.x+L,Fe.z+A),n);x.add(g.seat=Gm(Fe,y,t,(L,A)=>l(Fe.x+L,Fe.z+A),o));let b=gu(g.finish);b.draw((L,A)=>{let D=y.rod.at(L);return A.set(Fe.x+D.f,D.y,Fe.z+D.r)});let _=[[.1,.03],...vu.map(L=>[L,xu(L)+.004])].map(([L,A])=>{let D=y.rod.at(L);return r(D.f,D.y-A,D.r)}),p=new bf(new We().setFromPoints([..._,...y.line.pts.map(L=>r(L.f,L.y,L.r))]),new wf({color:15920868,transparent:!0,opacity:.8,fog:!0})),z=r(y.line.pts[0].f,y.line.pts[0].y,y.line.pts[0].r),M=new X;p.onBeforeRender=(L,A,D)=>{p.material.opacity=W5(M.setFromMatrixPosition(D.matrixWorld).distanceTo(z))};let k=new Te(mu(12),new ft({color:16777215})),T=y.line.pts[1];k.scale.setScalar(wc),k.position.copy(r(T.f,T.y-du*wc,T.r));let H=b.group.children[0];b.group.remove(H);let P=v("rod_fittings",[b.group,k]);for(let L of[H,P])L.castShadow=!0;H.frustumCulled=!0,x.add(H,P,p),g.resting=[H,P,p];let R=[],C=[];for(let L of s){let A=L.map(D=>O5(D[0]-Fe.x,D[2]-Fe.z));if(!(Math.max(...A)<.01&&!L.some(D=>Math.abs(D[0]-Fe.x)<2.2&&Math.abs(D[2]-Fe.z)<2.1)))for(let D=0;D<3;D++)R.push(L[D][0],L[D][1]+.012,L[D][2]),C.push(A[D])}if(R.length){let L=new We;L.setAttribute("position",new Oe(R,3)),L.setAttribute("aWorn",new Oe(C,1)),L.computeVertexNormals();let A=new ft({color:13162854,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2,fog:!0});t(A);let D=A.onBeforeCompile,B=A.customProgramCacheKey.bind(A);A.onBeforeCompile=(q,N)=>{D.call(A,q,N),q.vertexShader=`attribute float aWorn; varying float vWorn, vWornUp; varying vec2 vWornXZ;
`+q.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vWorn = aWorn; vWornXZ = position.xz; vWornUp = position.y;`),q.fragmentShader=`varying float vWorn, vWornUp; varying vec2 vWornXZ;
float wornN(vec2 p){ vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f); float a = fract(sin(dot(i, vec2(127.1, 311.7))) * 43758.5), b = fract(sin(dot(i + vec2(1.0, 0.0), vec2(127.1, 311.7))) * 43758.5), c = fract(sin(dot(i + vec2(0.0, 1.0), vec2(127.1, 311.7))) * 43758.5), d = fract(sin(dot(i + 1.0, vec2(127.1, 311.7))) * 43758.5); return mix(mix(a, b, f.x), mix(c, d, f.x), f.y); }
`+q.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
            float wn = 0.6 * wornN(vWornXZ * 7.0) + 0.4 * wornN(vWornXZ * 19.0);
            vec2 q = vWornXZ - vec2(${Fe.x},${Fe.z});
            float fringe = 1.-smoothstep(1.14,2.04,length(q*vec2(.84,1.08))+.36*(wn-.5));
            float tread = smoothstep(0.,.52,vWorn-.55*(wn-.5));
            diffuseColor.a *= max(.39*fringe,.49*tread);
            diffuseColor.rgb *= mix(vec3(.65,1.,1.16),vec3(1.1,1.04,.84),tread);
            diffuseColor.rgb *= 0.9 + 0.2 * wn;

            float timber = length(vec2(q.x,max(0.,abs(q.y)-.59)));
            vec2 matEdge = max(abs(q-${Ss(et)}) - vec2(${et.halfF},${et.halfR}),0.);
            float contact = max(1.-smoothstep(.08,.37,timber),1.-smoothstep(.16,.36,length(q-${Ss(Mn.creel)})));
            contact = max(contact,.62*(1.-smoothstep(0.,.096,length(matEdge))));
            diffuseColor.rgb = mix(diffuseColor.rgb,vec3(.121,.211,.052),contact);
            diffuseColor.a = max(diffuseColor.a,.65*contact) * smoothstep(.09,.19,vWornUp);      // (not on the sand, nor out under the water: a green haze had lain there, V785)`)},A.customProgramCacheKey=()=>B()+"|worn";let W=new Te(L,A);W.renderOrder=1,x.add(W)}return g.picnic=qm(Fe,l,y,t),x.add(g.picnic),e.add(x),g.picnic.updateWorldMatrix(!0,!1),g.layout=y,console.info(`station: seat ${y.seat.y.toFixed(2)} m (${(y.seat.y-l(Fe.x,Fe.z)).toFixed(2)} over the turf), log pitched ${(y.log.pitch*57.3).toFixed(1)} deg, net at ${(y.net.up*57.3).toFixed(0)} deg, rod ${(y.rod.pitch*57.3).toFixed(0)} deg, ${s.length} turf triangles`),y}function w(y,b=()=>null){let _=0,p=(z,M)=>{if(!z||z.userData.station)return;z.userData.station=!0;let k=z.onBeforeCompile,T=z.customProgramCacheKey.bind(z);z.onBeforeCompile=(H,P)=>{k.call(z,H,P);for(let[R,C]of M){if(!H.vertexShader.includes(R)){console.warn("station: meadow anchor missing in",z.name||z.type,R);continue}H.vertexShader=H.vertexShader.replace(R,R+C)}H.vertexShader=N5+H.vertexShader,M[0][0]===Um&&H.fragmentShader?.includes("vEntryRest")&&(H.fragmentShader=H.fragmentShader.replace("#include <opaque_fragment>",`
            vec2 bankOffset = vEntryRest - vec2(${Fe.x}, ${Fe.z});
            float bankLight = 1.-smoothstep(1.6,5.6,dot(bankOffset,bankOffset));
            outgoingLight += vec3(.117,.166,.027)*bankLight*(1.-smoothstep(.06,.42,outgoingLight.g));
            #include <opaque_fragment>`))},z.customProgramCacheKey=()=>T()+"|station",z.needsUpdate=!0,_++};return y.traverse(z=>{if(!z.isMesh)return;let M=z.material?.name||"";if(/blade/i.test(M))for(let k of[z.material,b(z.material)])p(k,[[Um,`
#ifdef HAS_PHASE
 transformed *= stationTread(_root3.xz, fract(_phase * 13.7));
#else
 transformed *= stationTread(_root3.xz, 0.5);
#endif
`],[F5," if (stationTakes(_root, fract(r1 * 7.31)) > 0.5) transformed.xyz = vec3(0.0, -1.0e4, 0.0);"]])}),_}let g={finish:{material:y=>new ft({...y,fog:!0}),light:t},sampleGround:c,build:E,clearMeadow:w,ground:l,turfAt:d,group:x,layout:null,resting:[],SEAT:Fe,footprint:{...Fe,rug:et,creel:Mn.creel}};return g}var $m=`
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
  float phase=dot(_sroot,vec3(2.9,1.7,2.3))+seed*1.6;
  float rate=1.7+1.4*fract(dot(_sroot,vec3(.37,.61,.23)));
  float gust=.62+.38*wnoise(_leaf_pivot.xz*.43+vec2(uWt*.32,-uWt*.11));
 float crest=treeGust(_leaf_pivot,0.), free=fract(seed*61.7);
 float amplitude=min(.22,max(0.0,uFlutter)*.050)*gust*(.30+.70*free)*(.45+1.1*crest);
 float flutter=sin(uWt*rate+phase)*.65+sin(uWt*(rate*1.731)+phase*.37)*.35;
 float twist=sin(uWt*(1.3+1.7*fract(seed*93.1))+phase*1.31)*.8
            +sin(uWt*3.7+phase*2.9)*.2;

 vec3 down=cross(vein,vec3(uGustDir.x,.10,uGustDir.y)); float reach=length(down);
 float stream=crest*reach*(.12+.24*free), roll=crest*(.10+.62*smoothstep(.72,.97,free))*(fract(seed*7.7)<.5?-1.:1.);
 return leafAxisRotation(down/max(reach,1e-4),stream)*leafAxisRotation(crossAxis,amplitude*flutter)*leafAxisRotation(vein,amplitude*.65*twist+roll);
}
`;var{sin:jm,cos:hl,tan:q5,abs:I5,min:e0,max:G5}=Math,it=(e,t,n)=>new X(e,t,n),Da=.3176,t0=[[.0149,.0735],[.1634,.0662],[.3711,.1197]].map(([e,t])=>({y:-.1575,z:e,w:t,t:.0605,l:1.0776})),Km=[{y:.673,z:-.39,w:.1425,t:.04},{y:.362,z:-.289,w:.1375,t:.039},{y:.106,z:-.208,w:.098,t:.0375}].map((e,t)=>({...e,l:1.063-.004*t})),Hn={x:.8797,w:.065,t:.0665,z0:-.237,y:[-.296,.8125]},lr={x:.858,w:.051,y:-.2602,t:.0423,z:[-.15,.47]},_t={x:.8925,w:.057,t:.0605,top:-.226,foot:-.839,z:[[-.0075,-.373],[.313,.373]],from:-.3},Bn={x:.8945,w:.0355,y:-.6145,t:.0585,z:[-.135,.44]},U5=90,V5=er;function Xm(e=it(1,1,1),t=!1,n=()=>_t.foot){let{piece:o,bolt:r,mesh:s}=da(e,t,U5),a=it(1,0,0),i=it(0,hl(Da),-jm(Da));t0.forEach((c,d)=>o(1+d,it(-c.l+.004*d,c.y,c.z),it(c.l-.003*d,c.y,c.z),it(0,0,1),c.w,c.t,{r:.014,rows:26,dark:(l,f,v,x)=>{let E=x>.3?d<2:x<-.3?d>0:!1,w=(f+c.t)/(2*c.t);return(E?1-.72*e0(1,w*1.8):1)*(f>0?.72:1)}})),Km.forEach((c,d)=>o(4+d,it(-c.l,c.y,c.z),it(c.l,c.y,c.z),i,c.w,c.t,{r:.014,rows:d?26:46,dark:(l,f,v,x)=>x<-.3&&d<2?.62:x>.3&&d>0?.8:1}));for(let c of[-1,1]){let d=q5(Da),l=f=>it(c*Hn.x,f,Hn.z0-d*1.013*f);o(c>0?7:8,l(Hn.y[0]),l(Hn.y[1]),a,Hn.w,Hn.t,{rows:14,r:.013,dark:(f,v,x,E,w)=>((Hn.y[0]+Hn.y[1])/2+x*hl(Da)<-.1?.72:1)*(w<-.3||w>.3?1:.94)}),o(c>0?9:10,it(c*lr.x,lr.y,lr.z[0]),it(c*lr.x,lr.y,lr.z[1]),a,lr.w,lr.t,{rows:8,dark:()=>.62}),_t.z.forEach(([f,v],x)=>{let E=y=>it(c*_t.x,y,f+v*(_t.from-y)),w=()=>{let y=_t.foot;for(let b=0;b<4;b++)y=G5(_t.foot-.6,e0(_t.foot,n(c*_t.x,f+v*(_t.from-y))-.05));return y},S=w(),g=E(_t.top).distanceTo(E(S))/2;o(11+x*2+(c>0?0:1),E(_t.top),E(S),a,_t.w,_t.t,{rows:8,r:.013,dark:(y,b,_)=>.66+.34*e0(1,(_+g)/.1)})}),o(c>0?15:16,it(c*Bn.x,Bn.y,Bn.z[0]),it(c*Bn.x,Bn.y,Bn.z[1]),a,Bn.w,Bn.t,{rows:7,r:.01,caps:[0,0],dark:(f,v,x)=>.7+.3*e0(1,(.2875-I5(x)-.055)/.05)})}let m=0,u=it(0,jm(Da),hl(Da));for(let c of[-1,1]){for(let[d,l]of[[0,[0]],[1,[0]],[2,[-.048,.046]]])for(let f of l)r(it(c*(.872+.006*V5(m)),t0[d].y+t0[d].t-4e-4,t0[d].z+f),it(0,1,0),m++);Km.forEach((d,l)=>{for(let f of l<2?[-.055,.055]:[0])r(it(c*Hn.x,d.y,d.z).addScaledVector(i,f).addScaledVector(u,d.t-4e-4),u,m++)});for(let d of[-.288])for(let[l,f]of _t.z)r(it(c*(_t.x+_t.w-4e-4),d,l+f*(_t.from-d)),it(c,0,0),m++);for(let d of[-.119,.426])r(it(c*(_t.x+_t.w-4e-4),Bn.y,d),it(c,0,0),m++)}let h=s();return h.computeBoundingSphere(),h.boundingBox=new Ye(it(-1.081,-.841,-.567),it(1.08,.839,.564)).applyMatrix4(new _e().makeScale(1/e.x,1/e.y,1/e.z)),h}var Ym=ma+`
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
`;function Zm(e,t,n,o,r){e.onBeforeCompile=s=>{Object.assign(s.uniforms,{uBenchSun:t,uBenchLive:r,uShMatrix:n.matrix,uShMap:n.map,uShNear:n.near,uShSize:n.size,uShOn:n.on,uShLite:n.lite}),s.vertexShader=`uniform mat4 uShMatrix; uniform vec3 uBenchSun; uniform float uBenchLive; attribute vec4 oak, oakHalf; varying vec3 vBenchNormal; varying vec4 vShCoord, vOak, vOakHalf;
`+s.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
      vBenchNormal=inverseTransformDirection(normalize(normalMatrix*normal),viewMatrix);
      vOak=oak; vOakHalf=oakHalf;
      vec3 benchWorld=(modelMatrix*vec4(position,1.)).xyz;

      float skim=1.-clamp(dot(vBenchNormal,normalize(mix(vec3(.840,.242,.485),uBenchSun,uBenchLive))),0.,1.);
      vShCoord=uShMatrix*vec4(benchWorld+vBenchNormal*mix(.015,.055,skim),1.);`),s.fragmentShader=`uniform vec3 uBenchSun; uniform float uBenchLive; varying vec3 vBenchNormal; varying vec4 vOak, vOakHalf;
`+Ym+o+s.fragmentShader.replace("#include <opaque_fragment>",`
      vec3 key=normalize(mix(vec3(.840,.242,.485),uBenchSun,uBenchLive));
      float facing=sceneFacing(vBenchNormal,key);
      shFaces=facing; float visibility=mix(1.,meadowShadow(),uBenchLive);
      float sunlight=facing*visibility;
      vec3 wood=benchOak(vOak,vOakHalf,vBenchNormal,smoothstep(.08,.78,sunlight));

      vec3 around=mix(vec3(.88,.96,.70),vec3(1.38,1.56,1.80),smoothstep(-.6,1.,vBenchNormal.y));
      outgoingLight=wood*mix(.60*around,vec3(1.48),pow(sunlight,1.12))*sceneShadowContrast(sunlight);
      outgoingLight=mix(outgoingLight,vec3(.46,.315,.175)*mix(.50,1.12,max(sunlight,.55*visibility)),.72*benchEdge(vOak,vOakHalf));
      #include <opaque_fragment>`)},e.customProgramCacheKey=()=>"bench-oak-laid"}var{abs:Hr,sin:o0,cos:Qm,pow:Jm,max:Ca}=Math;function t2(e){let t=0;for(let n=0;n<e.count;n++){if(Hr(e.getY(n))>.002)continue;let o=e.getX(n),r=e.getZ(n),s=gt.x[o<0?0:1],a=gt.z[r<0?0:1];Hr(o-s)>.17||Hr(r-a)>.13||(e.setX(n,s+(o<0?.082:-.082)),e.setZ(n,a+(r<0?.082:-.082)),t++)}return t&&(e.needsUpdate=!0),t}var o2={reach:.215,drop:.046},$5=(e,t)=>Ca(0,1+(e*.83+t*1.17)/o2.reach);function n2(e,t,n){let a=[],i=[];function m(l,f,v,x,E){let w=l*e*.5,S=f*n*.5,g=Hr(w),y=Hr(S),b=.082,_=Ca(0,g-e*.5+b),p=Ca(0,y-n*.5+b),z=1-b/Ca(b,Math.sqrt(_*_+p*p)),M=Math.exp(-10*(w-.034)*(w-.034)),k=Jm(Ca(0,f),6),T=(B,W)=>Ca(0,1-Hr(w-B)/W),H=k*(.023*T(-.49,.094)+.012*T(-.254,.042)+.027*T(.49,.061)+.009*T(.394,.092)),P=.0016*o0(17*w+7*S)+.0012*o0(4*w-22*S+.7),R=Jm(Hr(l),6),C=t*.5-x+P-.007*M-.003*k-H*E-o2.drop*$5(w-e*.5,S-n*.5)*(x<.1?1:0),L=.001*Qm(32*w+3*S)+.001*o0(12*w+7*S),A=w-l*(v+_*z)-l*R*(.006+.003*Qm(14*S)+.001*o0(19*S+C*74)),D=S-f*(v+p*z)-k*(.006+.01*M+L+H*E*.69);return a.push(A,C,D),a.length/3-1}for(let l=0;l<=16;l++)for(let f=0;f<=36;f++){let v=m(2*f/36-1,2*l/16-1,.034,0,0);!f||!l||(f===1&&l===1||f===36&&l===16?i.push(v-37-1,v-1,v,v-37-1,v,v-37):i.push(v-37-1,v-1,v-37,v-37,v-1,v))}let u=[];for(let l=0;l<36;l++)u.push(l);for(let l=0;l<16;l++)u.push(l*37+36);for(let l=36;l>0;l--)u.push(592+l);for(let l=16;l>0;l--)u.push(l*37);let h=u;for(let[l,f,v]of[[.012,.004,.42],[.003,.013,.94],[0,.029,.81],[-.003,.071,.17],[-.014,.153,0],[-.014,t,0]]){let x=u.map(E=>m(2*(E%37)/36-1,2*Math.floor(E/37)/16-1,l,f,v));for(let E=0;E<x.length;E++){let w=(E+1)%x.length;i.push(h[E],h[w],x[E],h[w],x[w],x[E])}h=x}let c=m(0,0,0,t,0);for(let l=0;l<h.length;l++)i.push(h[l],h[(l+1)%h.length],c);let d=new We;return d.setAttribute("position",new Oe(a,3)),d.setIndex(i),d.computeVertexNormals(),d}var e2=e=>`vec3[${e.length}](${e.map(t=>`vec3(${t.map(n=>{let o=String(n);return/\./.test(o)?o:o+"."}).join(",")})`).join(",")})`,j5=[[-.6,-.16,.34],[-.5,.16,.78],[-.22,-.19,.6],[-.15,.2,.98],[.17,-.17,.42],[.27,.19,.74],[.5,-.12,.92],[.6,.13,.5]],K5=[[-.62,-.1,.62],[-.4,-.03,.22],[-.33,-.17,.48],[-.08,-.07,.8],[.16,-.16,.3],[.29,-.04,.56],[.5,-.13,.9],[.64,-.05,.34]];function r2(e){let t=e.onBeforeCompile,n=e.customProgramCacheKey.bind(e);e.map=null,e.vertexColors=!1,e.color.set(16777215),e.onBeforeCompile=o=>{t(o),o.vertexShader=`varying vec3 vStone;
`+o.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vStone=position;`),o.uniforms.uWoodTile=dt,o.fragmentShader=Zt+`varying vec3 vStone;

      float cutPlane(vec2 p,vec3 at[8],float px){
        float a=9.,b=9.; vec3 s=at[0],t=at[0];
        for(int i=0;i<8;i++){ vec2 e=p-at[i].xy; float d=dot(e,e)+.05*at[i].z; if(d<a){ b=a; t=s; a=d; s=at[i]; } else if(d<b){ b=d; t=at[i]; } }
        float in_=(b-a)/(2.*max(length(s.xy-t.xy),.05)); return mix(s.z,t.z,.5-.5*smoothstep(0.,max(.0016,1.3*px),in_));
      }

      vec2 chips(vec2 p){ vec2 c=floor(p),f=fract(p); float a=9.,b=9.,tone=.5; for(int j=-1;j<=1;j++) for(int i=-1;i<=1;i++){ vec2 g=vec2(float(i),float(j)), h=fract(sin(vec2(dot(c+g,vec2(127.1,311.7)),dot(c+g,vec2(269.5,183.3))))*43758.5453); vec2 e=g+.12+.76*h-f; float d=abs(e.x)*.72+abs(e.y)*.72+.45*dot(e,e); if(d<a){ b=a; a=d; tone=fract(h.x*7.13+h.y*3.71); } else if(d<b) b=d; }
        return vec2(tone,b-a); }
      float drawn(float d,float px){ float w=max(.0012,.8*px); return smoothstep(-w,w,d); }
`+o.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
        vec3 p=vStone-vec3(2.229,.075,1.014);
        float px=max(length(dFdx(vStone)),length(dFdy(vStone))), front=drawn(-p.y-.024-.006*sin(p.x*9.),px);

        vec2 on_=vec2(p.x+.12*p.z,1.25*p.z-.10*p.x), down_=vec2(p.x-.45*p.y,1.1*p.y+.30*p.x+.6), gx=mix(dFdx(on_),dFdx(down_),step(.5,front)), gy=mix(dFdy(on_),dFdy(down_),step(.5,front));
        vec4 t=textureGrad(uWoodTile,(front>.5?down_:on_)/1.35+.17,clamp(gx,-px,px)/1.35,clamp(gy,-px,px)/1.35);
        float fine_=1.-smoothstep(.0012,.0050,px), hair=(t.a-.5)*fine_, k=px/.040; vec3 f=t.rgb+.20*hair;
        vec2 torn=.050*(t.rg-.5)+.012*hair;
        float body=woodCoat(f.r,k,.52), deep=woodCoat(f.g,k,.34), dry=woodCoat(f.b,k,.22);
        const vec3 TREAD[8]=${e2(j5)}, FRONT[8]=${e2(K5)};
        float top_=cutPlane(p.xz+torn,TREAD,px), side_=cutPlane(p.xy+torn,FRONT,px);

        vec3 tread=mix(mix(vec3(.330,.292,.268),vec3(.455,.392,.320),drawn(top_-.45,.0)),mix(vec3(.560,.482,.372),vec3(.655,.570,.440),drawn(top_-.85,.0)),drawn(top_-.65,.0));
        vec2 h=(p.xz-vec2(.025,.105))/vec2(.400,.215); float bowl=1.-length(h)+.9*torn.x+.7*torn.y;
        float kept=smoothstep(.30,.62,t.g+.35*sin(4.*h.x+1.3)+.2), in_=mix(smoothstep(-.10,.34,bowl),drawn(bowl*.2,px),kept), rim=kept*in_*drawn(.030-bowl*.2,px), side_of=dot(normalize(h+1e-4),vec2(.42,.91));
        tread=mix(tread,mix(vec3(.560,.486,.380),vec3(.640,.558,.432),body),in_*.58);
        tread*=mix(vec3(1.),side_of>0.?vec3(.84,.83,.89):vec3(1.09,1.08,1.04),rim*smoothstep(.10,.55,abs(side_of)));
        tread*=mix(vec3(1.),vec3(.915,.915,.945),deep*(1.-.8*in_))*mix(vec3(1.),vec3(1.10,1.09,1.05),dry);

        vec3 riser=mix(mix(vec3(.178,.152,.188),vec3(.232,.198,.222),drawn(side_-.32,.0)),mix(vec3(.292,.248,.252),vec3(.362,.306,.286),drawn(side_-.76,.0)),drawn(side_-.52,.0));
        riser*=mix(vec3(1.),vec3(.86,.86,.93),deep)*mix(vec3(1.),vec3(1.12,1.10,1.06),dry);
        vec3 stone=mix(tread,riser,front);

        { vec2 q_=(front>.5?vec2(p.x+.4*p.y,1.35*p.y):vec2(p.x+.25*p.z,1.45*p.z-.2*p.x))+.35*torn; vec2 big=chips(q_*vec2(9.5,12.)+3.), small=chips(q_*vec2(23.,31.)+11.);
          float hold=1.-smoothstep(.004,.016,px), keep=mix(1.,.28,in_*(1.-front)), w1=px*13., w2=px*32.;
          vec3 k1=big.x<.24?vec3(.80,.82,.93):big.x<.44?vec3(.90,.83,.76):big.x>.84?vec3(1.15,1.13,1.08):vec3(1.), k2=small.x<.20?vec3(.86,.87,.95):small.x>.86?vec3(1.13,1.12,1.07):small.x>.74?vec3(.95,.89,.83):vec3(1.);
          stone*=mix(vec3(1.),k1,hold*keep*smoothstep(-.01,.03+w1,big.y))*mix(vec3(1.),k2,(1.-smoothstep(.0025,.008,px))*keep*smoothstep(-.02,.05+w2,small.y)); }

        float lip=min(max(p.z-.262-.5*torn.y,abs(p.x)-.655),.022-.018*t.g+p.y)+.008*(t.b-.4); stone=mix(stone,vec3(.690,.606,.474)*(.92+.12*body),drawn(lip,px)*(.30+.60*drawn(f.r-.46,.02))*step(-.20,p.z));
        float gone=dot(p.xz-vec2(.7,.31),vec2(.83,1.17))+.215+.35*torn.x; float knock=drawn(gone*.7,px)*drawn(.072+p.y+.5*torn.y,px);
        stone=mix(stone,mix(vec3(.470,.392,.330),vec3(.610,.520,.420),drawn(gone-.095+.8*torn.y,px)),knock); stone*=1.-.34*drawn(.0045-abs(gone*.7),px)*drawn(.072+p.y,px)*fine_;

        float line=p.x+.481*p.z+.321+.009*sin(p.z*29.)+.30*torn.x, wide=.0016+.0022*t.b;
        stone*=1.-.55*smoothstep(.009,.183,p.z)*(1.-smoothstep(wide,wide+max(.0014,px),abs(line)))*min(1.,wide/px);

        float wet=-p.y-.088+.60*torn.x+.018*sin(p.x*7.+1.); stone=mix(stone,stone*vec3(.56,.57,.66),drawn(wet,px)*front);
        float moss=max(-p.y-.127+.012*sin(p.x*11.)+.10*(t.b-.42)+.05*(t.g-.5),.012-abs(p.z+.292+.4*torn.x)-.030*(1.-smoothstep(.25,.62,abs(p.x+.05)))+.030*(t.g-.35));
        stone=mix(stone,mix(vec3(.052,.078,.034),vec3(.125,.155,.050),drawn(t.a+.5*t.b-.72,.03)),drawn(moss,px)*.90);
        stone*=1.-.42*(1.-smoothstep(-.300,-.215,p.z));
        stone*=1.+.13*hair;
        diffuseColor.rgb=stone;
      `)},e.customProgramCacheKey=()=>n()+"-limestone"}var a2=`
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
}`;var X5=`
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
}`,Y5=`




vec2 rearGrain(vec3 p,out vec2 cut){
  cut=vec2(.073,1.);
  float pitch=0., at=0.;
  if(p.y>2.40&&p.y<2.66&&abs(p.x-1.466)<.83&&p.z> -8.272){ pitch=.165; at=(p.x-1.466)/pitch; cut.x=.18; }
  if(pitch==0.){
    vec2 grain=p.xy+vec2(.6,.34)*p.z;
    return p.y<2.25&&abs(p.x-1.466)<.69||p.y<.812&&p.x>3.5?grain.yx:grain;
  }
  float n=floor(at), edge=(.5-abs(at-n-.5))*pitch, foot=fwidth(p.x)+1e-5;
  cut.y=(1.-.62*(1.-smoothstep(.0010,.0030+foot,edge))/(1.+foot*180.))*(1.+.17*(1.-smoothstep(.003,.0085,abs(edge-.0065)))*step(foot,.006));
  return vec2(p.z+.27*n,p.x+.41*n);
}
bool shutterAt(vec3 p){ return p.z< -7.7&&p.y>2.7&&p.y<4.112&&min(abs(abs(p.x-4.6655)-.857),abs(abs(p.x+1.6345)-.857))<.262; }`;function n0(e,t,n,o,r,s=null,a=!1){e.onBeforeCompile=i=>{Object.assign(i.uniforms,{uGardenSun:t,uGardenLive:r,uShMatrix:n.matrix,uShMap:n.map,uShNear:n.near,uShSize:n.size,uShOn:n.on,uShLite:n.lite}),a&&(i.uniforms.uTimber=Mi(),i.uniforms.uWoodTile=dt,i.vertexShader=`varying vec3 vPlank;
`+i.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vPlank=position;`),i.fragmentShader=`uniform mat4 modelMatrix;
`+ua+Ei+a2+Y5+X5+Zt+Nf+`varying vec3 vPlank;
`+i.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
        if(vPlank.z< -7.766&&vPlank.z> -8.72&&abs(vPlank.x-1.466)<.951&&vPlank.y<.254){
          diffuseColor.rgb=stepOak(vPlank,diffuseColor.rgb);
        }else if(shutterAt(vPlank)){ diffuseColor.rgb=shutterPaint(diffuseColor.rgb,vPlank,vGardenNormal);
        }else if(vPlank.z < -7.5 && vPlank.y>.26){
          vec2 cut, along=rearGrain(vPlank,cut);
          #ifdef USE_MAP
          if(cut.x<.08&&!(abs(vPlank.x-1.466)<.75&&vPlank.y<2.40))diffuseColor.rgb=wornOak(diffuseColor.rgb,texture2D(map,vMapUv,3.1).rgb*diffuse,vMapUv,vPlank,vGardenNormal);
          else
          #endif
          diffuseColor.rgb=timberFinish(diffuseColor.rgb,along,cut.x)*cut.y;
        }`)),a&&(i.uniforms.uGardenBrush=Sn()),s&&(i.uniforms.uSillFlowerDetail={value:s},i.vertexShader=`varying vec2 vSillUv; varying float vSillHeight;
`+i.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
        vSillUv=uv; vSillHeight=position.y;`),i.fragmentShader=`uniform sampler2D uSillFlowerDetail; varying vec2 vSillUv; varying float vSillHeight;
`+i.fragmentShader),i.vertexShader=i.vertexShader.replace("#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )","#if 1"),i.vertexShader=`uniform mat4 uShMatrix; varying vec2 vGardenGround; varying vec3 vGardenNormal; varying vec4 vShCoord;
`+i.vertexShader.replace("#include <project_vertex>",`
      vGardenNormal=inverseTransformDirection(normalize(transformedNormal),viewMatrix);
      vec3 gardenWorld=(modelMatrix*vec4(transformed,1.)).xyz; vGardenGround=gardenWorld.xz;
      vShCoord=uShMatrix*vec4(gardenWorld+vGardenNormal*.025,1.);
      #include <project_vertex>`),i.fragmentShader=`uniform vec3 uGardenSun; uniform float uGardenLive; varying vec2 vGardenGround; varying vec3 vGardenNormal;
`+o+i.fragmentShader.replace("#include <opaque_fragment>",`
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
      #include <opaque_fragment>`)},e.customProgramCacheKey=()=>"garden-paint-v647-"+!!s+"-"+a}var{cos:Z5,sin:r0,PI:Q5}=Math,J5=1.09;function s2(){let e=ca({lod:!0}),t=[],n=new Ne,o=new Ne,r=Ve(0,0,0),s=(d,l,f)=>n.set(d).lerp(o.set(l),f),a=[{vertex:0,near:0,far:0}],i=0,m=0;function u(d,l,f=1,v=0,x=0,E=0,w=0){let S=e.point(r.set(d.x+i,d.y-m,d.z),l,f);return t.push(Math.round(127*v),Math.round(127*x),E,Math.round(125*r0(w*19.3))),S}e.grid(3,24,(d,l)=>{u(Ve(3.71+1.91*d,J5+.007*r0(Q5*l)+.0035*r0(41*d+4*l)+.003*Z5(29*l+23*d),-8.178+.332*l),s(4140828,5915949,Math.min(1,l*1.55)),.62+.17*r0(31*d+6*l),2*d-1,l,-85,0)},[3,3]);for(let[d,l]of[[bc,0],[5.838,.043]])a.push(e.mark()),i=d-bc,m=l,yu(e,u,s);let h=e.finish("The boxes under the windows");return h.geometry.setAttribute("floret",new df(new Int8Array(t),4,!0)),eg(h,a,e.mark()),h}function eg(e,t,n){let o=e.geometry,r=o.attributes.position,s=Ve(0,0,0),a=Ve(0,0,0),{near:i,far:m}=e.userData.lod,u=new _e,h=new Nt;for(let f=0;f<t.length;f++){let v=t[f],x=(t[f+1]??n).vertex;v.box=new Ye;for(let E=v.vertex;E<x;E++)v.box.expandByPoint(s.fromBufferAttribute(r,E));v.box.expandByScalar(.1),v.wide=v.box.clone().expandByScalar(.15)}let c=!1,d=!1,l=null;e.onBeforeRender=(f,v,x)=>{if(o.drawRange.start||o.drawRange.count!==1/0||x.isArrayCamera||o.index!==i&&o.index!==m)return;a.setFromMatrixPosition(x.matrixWorld);let E=o.index===i?"near":"far";E==="near"&&t.every(_=>_.box.getCenter(s).applyMatrix4(e.matrixWorld).distanceToSquared(a)>36)&&(E="far",o.setIndex(m),d=!0),u.multiplyMatrices(x.projectionMatrix,x.matrixWorldInverse).multiply(e.matrixWorld),h.setFromProjectionMatrix(u);let w=0,S=t.length;l||=_i(new _e);let g=!e.userData.seenThrough?.()&&l.from(s.copy(a).applyMatrix4(u.copy(e.matrixWorld).invert())),y=_=>!h.intersectsBox(_.box)||g&&l.self.hides(_.wide);for(;w<S&&y(t[w]);)w++;for(;S>w+1&&y(t[S-1]);)S--;if(!w&&S===t.length)return;let b=(t[w]??n)[E];o.setDrawRange(b,(t[S]??n)[E]-b),c=!0},e.onAfterRender=()=>{d&&o.setIndex(i),c&&o.setDrawRange(0,1/0),d=c=!1}}function i2(e){let t=e.onBeforeCompile,n=e.customProgramCacheKey.bind(e);e.onBeforeCompile=o=>{t(o),o.uniforms.uGardenBrush=Sn(),o.uniforms.uWoodTile=dt,o.vertexShader=`attribute vec4 floret; varying vec4 vFloret;
`+o.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vFloret=floret;`),o.fragmentShader=xi+Zt+`varying vec4 vFloret;
`+o.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>

    diffuseColor.rgb=clamp(diffuseColor.rgb,0.,1.5);
    if(vFloret.z<-.1){
      if(vFloret.z>-.5){
        diffuseColor.rgb=woodPaint(diffuseColor.rgb,vFloret.xy,vFloret.w,0.,max(length(dFdx(vFloret.xy)),length(dFdy(vFloret.xy))));
      }else{
        vec4 wash=texture2D(uGardenBrush,vFloret.xy*vec2(2.056,1.29));
        diffuseColor.rgb*=.58+.91*wash.r+.51*wash.g+.41*wash.b;
      }
    }`)},e.customProgramCacheKey=()=>n()+"-window-box"}var c2=ho.has("house");function l2(e,t,n,o,r,s,a=!1){let i=m=>new t.Color(...m.map(u=>u/255)).convertSRGBToLinear();e.onBeforeCompile=m=>{Object.assign(m.uniforms,{uTrowelTile:ls.tile,uTrowelOn:ls.on,uStackTile:dt,uNoSun:Qo,uStackHour:yi,uChimneySun:n,uChimneyLive:s,uChimneyLit:{value:i(a?[103,106,98]:c2?[152,120,92]:[169,155,128])},uChimneyShade:{value:i(a?[43,47,43]:c2?[54,41,26]:[49,54,45])},uChimneyMedian:{value:i(a?[147,151,149]:[197,177,151])},uShMatrix:o.matrix,uShMap:o.map,uShNear:o.near,uShSize:o.size,uShOn:o.on,uShLite:o.lite}),m.vertexShader=`uniform mat4 uShMatrix; varying vec4 vShCoord; varying vec3 vChimneyNormal; varying vec3 vChimneyLocal;
`+m.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
   vec3 world=(modelMatrix*vec4(position,1.)).xyz;
   vChimneyLocal=position;
   vChimneyNormal=inverseTransformDirection(normalize(normalMatrix*normal),viewMatrix);
   vShCoord=uShMatrix*vec4(world+vChimneyNormal*.055,1.);`),m.fragmentShader=`uniform vec3 uChimneySun,uChimneyLit,uChimneyShade,uChimneyMedian; uniform float uChimneyLive,uNoSun,uStackHour; varying vec3 vChimneyNormal; varying vec3 vChimneyLocal;
`+nr+(a?"":fu)+r+m.fragmentShader.replace("#include <opaque_fragment>",`
   vec3 n=normalize(vChimneyNormal);
   vec3 key=normalize(mix(vec3(.840,.242,.485),uChimneySun,uChimneyLive));
   float facing=smoothstep(-.025,.72,dot(n,key))*(1.-.72*uNoSun);
   shFaces=facing; float visibility=mix(1.,meadowShadow(),uChimneyLive);
   vec3 pigment=mix(vec3(1.),clamp(diffuseColor.rgb/uChimneyMedian,vec3(.48),vec3(1.48)),${a?".94":".22"});
   outgoingLight=mix(mix(uChimneyShade,uChimneyLit,.09),uChimneyLit,facing*visibility)*pigment*sceneShadowContrast(facing*visibility);

   outgoingLight*=mix(vec3(1.),mix(vec3(1.75,2.0,2.65)*(.90+.16*n.y),vec3(.80,.84,.98),smoothstep(0.,.08,min(uStackHour,1.-uStackHour))),smoothstep(.25,.8,dot(n.xz,vec2(-.765,-.644)))*(1.-facing*visibility)*uChimneyLive);
   ${a?"":Ad+`
   outgoingLight*=stackLime(vChimneyLocal,n,key,facing*visibility,1./gl_FragCoord.w);`}
   #include <opaque_fragment>`)},e.customProgramCacheKey=()=>"laid-chimney-"+a}var f2=`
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
`;var u2=`
uniform vec4 uHomeFrame; uniform vec2 uHomeHalf;
vec3 wallFoot(vec3 c,vec2 p,float px){
  if(uStoneHalf.x<.01||uHomeHalf.x<.01) return c;
  vec2 d=p-uStoneFrame.xy, q=vec2(dot(d,uStoneFrame.zw),dot(d,vec2(-uStoneFrame.w,uStoneFrame.z))); vec2 half_=uStoneHalf; if(q.y<-5.){ q+=vec2(.763,9.422); half_=vec2(.896,.284); }
  if(abs(q.x)>1.75||abs(q.y)>1.1) return c;
  d=p-uHomeFrame.xy; vec2 o=abs(vec2(dot(d,uHomeFrame.zw),dot(d,vec2(-uHomeFrame.w,uHomeFrame.z))))-uHomeHalf-.42; float wall=max(o.x,o.y), stone=length(max(abs(q)-half_+.06,vec2(0.)))-.06, soft=max(.004,.8*px), size=float(textureSize(uGardenBrush,0).x);
  vec4 t=textureLod(uGardenBrush,q*vec2(.83,1.3),log2(max(px*size*1.3,1.))), u=textureLod(uGardenBrush,q.yx*vec2(3.1,2.3)+.3,log2(max(px*size*3.1,1.)));
  float rag=.20*(t.r-.5)+.05*(u.r-.5)+.035*sin(q.x*5.3+2.+3.*q.y), along=max(abs(q.x)-half_.x,0.);
  float bed=max(.150+rag-stone,.300-.62*along+rag-wall)*step(-.12,wall), on=smoothstep(-soft,soft,bed)*(1.-.75*earthLaid); if(on<.01) return c;
  float seam=min(stone,abs(wall));
  vec3 loam=mix(vec3(.150,.100,.066),vec3(.212,.143,.088),smoothstep(-.04-px,.04+px,t.g-.5+.22*(u.g-.5)));
  loam*=mix(vec3(1.),vec3(1.16,1.13,1.06),smoothstep(.02,.06+px,.5*u.b+.9*t.b-.80))*mix(vec3(.60,.66,.84),vec3(1.),earthSun);
  loam*=mix(vec3(1.),vec3(.60,.56,.68),smoothstep(-soft,soft,.050+.060*(t.b-.5)-seam));
  float cushion=gpNoise(q*vec2(2.3,3.1)+60.)+.12*(u.r-.5); loam=mix(loam,mix(vec3(.044,.082,.036),vec3(.090,.142,.046),smoothstep(-.03,.05+px,.5*(u.g-.5)+.8*(cushion-.72)))*mix(vec3(.62,.72,.80),vec3(1.),earthSun),smoothstep(.61-px,.64+px,cushion));
  return mix(c,loam*(1.-.26*smoothstep(.026,.0,bed)*smoothstep(.02,.008,px)),on);
}
`;var a0=4,s0=[128,64],tg=.68,{min:Ms,max:vl}=Math;function og(){let[e,t]=s0,n=e*a0,o=new Uint8Array(n*t*2),r=977,s=()=>(r=Math.imul(r,1664525)+1013904223>>>0)/4294967296;for(let a=0;a<a0;a++){let i=new Float32Array(e*t),m=new Float32Array(e*t),u=26,h=Array.from({length:u},(c,d)=>{let l=(d+.5)/u-.5;return{order:s(),x:.5+.54*l+.05*(s()-.5),h:(1-1.5*l*l)*(.48+.47*s()),lean:.32*l+.14*(s()-.5),w:.01+.007*s(),g:s()}}).sort((c,d)=>c.order-d.order);for(let c of h)for(let d=0;d<t;d++){let l=(d+.5)/t,f=l/c.h;if(f>=1)break;let v=(c.x+c.lean*f*f)*e,x=c.w*e*(1-f**2.2)*(.7+.3*Ms(1,f*4)),E=Ms(1,vl(0,(.06+.84*f)*(.72+.5*c.g)*(.35+.65*c.h/.9)));for(let w=vl(0,Math.floor(v-x-1));w<=Ms(e-1,Math.ceil(v+x+1));w++){let S=Ms(1,vl(0,x+.5-Math.abs(w+.5-v)))*Ms(1,.15+5*f),g=d*e+w;i[g]=i[g]*(1-S)+E*S,m[g]+=(1-m[g])*S}}for(let c=0;c<t;c++)for(let d=0;d<e;d++){let l=(c*n+a*e+d)*2;o[l]=Math.round(255*i[c*e+d]),o[l+1]=Math.round(255*m[c*e+d])}}return o}var xl=null;function p2(){if(xl)return xl;let e=new Qn(og(),s0[0]*a0,s0[1],sf,ra);return e.wrapS=e.wrapT=fi,e.magFilter=po,e.minFilter=na,e.generateMipmaps=!0,e.needsUpdate=!0,e.name="sward",xl={value:e}}var gl=.37,d2=.145,m2=.56,yl=2,h2=`
uniform sampler2D uSward;
vec2 swardBend(vec2 a){ return .36*abs(fract(a.yx*vec2(.71,.83)+vec2(.2,.7))-.5); }

vec3 sward(vec2 p,vec3 n,vec3 eye,float crest){
  vec2 dx=dFdx(p),dy=dFdy(p); float px=length(abs(dx)+abs(dy)),come=smoothstep(.005,.016,px)*(1.-smoothstep(.24,.62,px));
  if(come<.01)return vec3(1.);
  float far=max(length(eye.xz),.01); vec2 to=eye.xz/far, side=vec2(-to.y,to.x);
  float rate=max(eye.y/far+dot(n.xz,to)/max(n.y,.3),.035), reach=min(${d2.toFixed(3)}/rate,${(gl*yl).toFixed(3)});

  vec2 q=mat2(.891,.454,-.454,.891)*p, tq=mat2(.891,.454,-.454,.891)*to, sq=vec2(-tq.y,tq.x);
  float lod=max(0.,log2(length(vec2(dot(dx,side),dot(dy,side)))*${(s0[0]/m2).toFixed(1)})+.2), lit=0.,left=1.,sway=2.4*crest,over=smoothstep(.10,.32,rate),tone=.28-.24*over;
  for(int k=${yl-1};k>=0;k--){
    vec2 a=q+tq*((float(k)+.5)*${(1/yl).toFixed(4)}*reach),c=floor((a+swardBend(a))*${(1/gl).toFixed(5)});
    vec3 h=fract(sin(dot(c,vec2(12.71,31.17)))*vec3(43758.55,22578.15,19642.35));
    vec2 v=(c+.5+(h.xy-.5)*.80)*${gl.toFixed(3)}; v-=swardBend(v)+q; float up=dot(v,tq)*rate, size=.70+.55*h.z, y=up/(${d2.toFixed(3)}*size), x=(dot(v,sq)+.020*y*y*sway)/(${m2.toFixed(3)}*size);
    if(up<=0.||y>=1.||abs(x)>=.5)continue;
    vec2 s=textureLod(uSward,vec2((floor(h.x*3.99)+.5+(h.y>.5?x:-x)*.97)*${(1/a0).toFixed(4)},y),min(lod,5.)).rg*smoothstep(1.,.8,y);
    lit+=left*(s.y*.54+.80*s.x)*(1.+tone*(h.y-.5)); left*=1.-s.y; if(left<.03)break;
  }
  float v=mix((lit+left*.54)*${(1/tg).toFixed(4)},1.,.66*over);
  return mix(vec3(1.),v*mix(vec3(.93,1.,1.12),vec3(1.05,1.01,.92),smoothstep(.72,1.35,v))*(1.+crest*vec3(.40,.34,.19)),come);
}
`,v2=`
uniform vec3 uGustDir; uniform float uWindMean; varying float vCrest;
float meadowCrest(vec2 at){
  float along=dot(at,uGustDir.xy),over=dot(at,vec2(-uGustDir.y,uGustDir.x)),run=along-uGustDir.z;
  float crest=.5+.5*sin(.400*run+1.35*sin(.19*over+.6*sin(.05*run))+.8*sin(.083*over-.021*uGustDir.z+1.7));
  return crest*crest*(1.5-.5*crest)*smoothstep(.3,1.2,uWindMean);
}
`;var xo={half:55,near:200,far:700},x2={tan:.012,max:.5},i0=e=>e.toFixed(4),Es="vec2 shadeWander(vec2 p){return .30*vec2(sin(p.x*1.7+1.9*sin(p.y*.83)),sin(p.y*1.9+1.7*sin(p.x*.71+2.)));}",y2=`

float sceneDepth(vec2 uv){return dot(textureLod(uShMap,uv,0.),vec4(255./256.)/vec4(16777216.,65536.,256.,1.));}





float sceneBilinear(vec2 uv,vec3 c,vec2 slope,float k){
 vec2 p=(uv*uShSize-.5)/k,b=(floor(p)*k+.5)/uShSize,f=fract(p),q=b+vec2(k)/uShSize;
 float shK=4096./uShSize.x,cap=.0008*shK*k;
 vec4 z=c.z+clamp(slope.x*(vec4(b.x,q.x,b.x,q.x)-c.x)+slope.y*(vec4(b.y,b.y,q.y,q.y)-c.y),-cap,cap)-.00013*shK;
 vec4 s=step(z,vec4(sceneDepth(b),sceneDepth(vec2(q.x,b.y)),sceneDepth(vec2(b.x,q.y)),sceneDepth(q)));
 return mix(mix(s.x,s.y,f.x),mix(s.z,s.w,f.x),f.y);
}

float sceneFilter(vec3 c,vec2 slope,float k){
 bool lake=uShLite>1.5;
 vec2 r=lake?vec2(0.):vec2(1.5*k)/uShSize;float v=0.;int taps=lake?1:4;
 for(int i=0;i<taps;i++){
  v+=sceneBilinear(c.xy+r,c,slope,k);
  r=i==1?vec2(r.x,-r.y):-r;
 }
 return mix(1.,v/float(taps),uShOn);
}


bool sceneClear(vec3 c){return c.z<.99&&textureLod(uShNear,c.xy,0.).r<=0.;}
float scenePcf(vec3 c,vec2 slope,float k){return sceneClear(c)?1.:sceneFilter(c,slope,k);}
#ifdef LOOK_SOFT




float sceneSoft(vec3 c,vec2 slope){
 if(sceneClear(c))return 1.;
 float shK=4096./uShSize.x,texM=${i0(2*xo.half)}/uShSize.x,rFar=${i0(x2.max)}/texM;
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


  float w=mix(dmin,dz/n,.25)*${i0(xo.far-xo.near)}*${i0(x2.tan)}/texM;
  float k=clamp(w/2.5,1.,max(1.,rFar/2.5)),lk=log2(k),l0=floor(lk),fk=lk-l0;
  k0=exp2(l0);also=fk;

  if(lite){also=smoothstep(.2,.8,fk);if(also>.998){k0*=2.;also=0.;}}
 }
 float v=0.;
 for(int i=0;i<2;i++){
  float one=sceneFilter(c,slope,k0);v=i==0?one:mix(v,one,also);
  if(also<.002)break;
  k0*=2.;
 }
 return v;
}
#endif
`,eo=tr+xi+`
uniform sampler2D uShMap, uShNear;
uniform vec2 uShSize;
uniform float uShOn;
uniform float uShLite;
varying vec4 vShCoord;
${y2}vec3 sceneShadeTint(float lit){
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
 if(shNear>.5)return sceneFilter(c,slope,1.);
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
`,ng=`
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
`,rg=`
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
`,g2="vec3(.97815,0.,.20791)",_s=`
#ifdef SHADE_AT_POINTS
${tr}
uniform sampler2D uShMap, uShNear; uniform vec2 uShSize; uniform float uShOn, uShLite; varying float vShade;
${y2}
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
`;function go(e,t,n,o,{wind:r=!1,turf:s=!1,glass:a=!1,roof:i=!1,bark:m=!1,soft:u=!1,stiff:h=!1,skim:c=!1,trim:d=!1,returns:l=!1,leafy:f=!1,low:v=!1,houseCentre:x=null,bank:E=null,ground:w=null,sward:S=!1,breeze:g=null}={}){let y=!!e.userData.glints,b=e.onBeforeCompile,_=e.customProgramCacheKey.bind(e);e.onBeforeCompile=p=>{b(p),(s||m||d)&&(p.uniforms.uGardenBrush=Sn()),i&&(p.uniforms.uLimeTile=fa.lime),p.vertexShader=p.vertexShader.replace("#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )","#if 1"),Object.assign(p.uniforms,{uSceneSun:t,uSceneLive:o,uShMatrix:n.matrix,uShMap:n.map,uShNear:n.near,uShSize:n.size,uShOn:n.on,uShLite:n.lite}),d&&(p.uniforms.uHouseCentre={value:x},p.uniforms.uTimber=Mi()),s&&w&&Object.assign(p.uniforms,w.uniforms),S&&=!!(s&&w&&E&&g),S&&(p.uniforms.uSward=p2(),p.uniforms.uGustDir=g.gust,p.uniforms.uWindMean=g.spd),s&&w&&E&&Object.assign(p.uniforms,{uSea:E.level,uBankTime:E.time});let z=c&&E;z&&Object.assign(p.uniforms,{uSkimSea:E.level,uSkimTime:E.time});let M=s&&w&&!r;p.vertexShader=(S?v2:"")+(M?`uniform vec4 uHomeFrame; uniform vec2 uHomeHalf, uTreeFoot;
`+Es+`
`:"")+`varying vec2 vSceneGround; varying vec3 vSceneNormal; varying vec3 vSceneWorld;
`+(i?`varying vec3 vRoofLocal, vSlopeNormal;
`:"")+(r?"":`uniform mat4 uShMatrix; varying vec4 vShCoord;
`)+p.vertexShader.replace("#include <project_vertex>",`${i?"vRoofLocal=position; vSlopeNormal=inverseTransformDirection(normalize(normalMatrix*vec3(0.,1.,position.z>-3.52?.886:-.886)),viewMatrix);":""}
   vSceneWorld=(modelMatrix*vec4(transformed,1.)).xyz;
   vSceneGround=vSceneWorld.xz;${S?" vCrest=meadowCrest(vSceneGround);":""}
   vSceneNormal=inverseTransformDirection(normalize(transformedNormal),viewMatrix);
   ${r?"":`vShCoord=uShMatrix*vec4((modelMatrix*vec4(transformed,1.)).xyz+vSceneNormal*${i?".012":c?"mix(.025,.062,1.-clamp(dot(vSceneNormal,uSceneSun),0.,1.))":".025"}${h?"+uSceneSun*.9":""},1.);`}
   ${M?`{
     vec2 d=vSceneGround-uHomeFrame.xy, out_=max(abs(vec2(dot(d,uHomeFrame.zw),dot(d,vec2(-uHomeFrame.w,uHomeFrame.z))))-uHomeHalf,0.);
     vec2 w=shadeWander(vSceneGround)*smoothstep(.9,2.4,length(out_))*smoothstep(1.,3.,distance(vSceneGround,uTreeFoot));
     vShCoord+=uShMatrix*vec4(w.x,0.,w.y,0.); }`:""}
   #include <project_vertex>`),(h||c)&&(p.vertexShader=`uniform vec3 uSceneSun;
`+p.vertexShader),m&&(p.vertexShader=`varying vec3 vWoodRest;
`+p.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
#ifndef WOOD_REST
#define WOOD_REST position
#endif
 vWoodRest=WOOD_REST;`),p.fragmentShader=`varying vec3 vWoodRest;
`+ng+rg+Bd+p.fragmentShader,p.uniforms.uBarkTile=cs.tile,p.uniforms.uBarkOn=cs.on);let k=s&&w?`uniform mat4 uShMatrix;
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
`:"",T=c?`uniform mat4 uShMatrix;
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
   ${m?`{ vec3 skin=normalize(vSceneNormal),look=normalize(vSceneWorld-cameraPosition); if(dot(skin,look)>0.)skin=-skin;
     shFaces=max(sceneFacing(vSceneNormal,sceneKey),smoothstep(-.42,.12,dot(skin,sceneKey))*max(0.,dot(look,sceneKey))); }`:""}
   ${s||m||f||y?"":`shFaces=${i?"max(sceneFacing(vSlopeNormal,sceneKey),sceneFacing(vSceneNormal,sceneKey))":"sceneFacing(vSceneNormal,sceneKey)"};`}
   ${i?"shNear=1.;":""}
   float sceneVisibility=mix(1.,${s&&w?"apronShadow(vSceneGround)":c?"timberShadow()":m||h?"meadowShadowFast()":"meadowShadow()"},uSceneLive);
   ${s?"outgoingLight=sceneMeadowPigment(outgoingLight,vSceneGround);":""}
   ${S?"outgoingLight*=sward(vSceneGround,normalize(vSceneNormal),cameraPosition-vSceneWorld,vCrest);":""}
   ${s&&w?"earthSun=mix(1.,sceneVisibility,uSceneLive);outgoingLight=gardenContact(wallFoot(groundDirt(turfDepth(groundPaint(outgoingLight,vSceneGround),vSceneGround,dot(footTraffic(vSceneGround),vec2(.69,.31)),length(fwidth(vSceneGround))),vSceneGround,length(fwidth(vSceneGround))),vSceneGround,length(fwidth(vSceneGround))),vSceneGround);":""}
   ${s&&w&&E?"outgoingLight=paintBank(outgoingLight,vSceneWorld,length(fwidth(vSceneGround)));":""}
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

      float housed=smoothstep(6.0,7.9,vSceneWorld.y)*laid/.94; outgoingLight*=mix(vec3(1.),vec3(.46,.50,.50),housed); f*=1.-.8*housed;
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
      outgoingLight+=rim*(.30+1.2*splitBark.g)*vec3(.74,.37,.10); }`:u?`{ float f=sceneFacing(vSceneNormal,sceneKey)*sceneVisibility;
      outgoingLight *= mix(1.,(.80+.28*f)*mix(.86,1.,smoothstep(0.,.85,f)),uSceneLive);

      vec3 look=vSceneWorld-cameraPosition, toEye=vSceneNormal/max(length(vSceneNormal),1e-4);
      if(dot(toEye,look)>0.)toEye=-toEye;

      float dyed=vCloth.w<2.5||vCloth.w>5.5&&vCloth.w<6.5?1.:0., turn=dot(toEye,${g2})*sign(dot(sceneKey,${g2}))*step(1.5,vCloth.w);
      outgoingLight*=mix(vec3(1.),vec3(1.)+turn*mix(vec3(.11,.10,.08),vec3(.20,.27,.30),dyed),uSceneLive);
      float through=smoothstep(.02,.62,-dot(toEye,sceneKey))*step(1.5,vCloth.w)*(1.-.42*(1.-smoothstep(.017,.026,vCloth.z)));
      outgoingLight*=mix(vec3(1.),mix(vec3(1.),vec3(2.05,1.90,1.62),through),uSceneLive); }`:f?`{
      float up=sceneFacing(vSceneNormal,sceneKey);${v?" up=mix(sceneFacing(vec3(0.,1.,0.),sceneKey),up,mix(.25,1.,sceneVisibility));":""}
      vec3 sunlit=sceneSurfaceLight(up,1.)*sceneShadeTint(up);
      vec3 sunk=sceneTurfLight(sceneVisibility)*sceneTurfTint(sceneVisibility)/(sceneTurfLight(1.)*sceneTurfTint(1.));

      float against=max(0.,dot(normalize(vSceneWorld-cameraPosition),sceneKey));
      float through=against*against*against*sceneVisibility;
      outgoingLight*=mix(vec3(1.),sunlit*mix(vec3(1.),sunk,.86)*(1.+through*vec3(.46,.42,.22))${v?"*mix(vec3(1.08,.99,.93),vec3(1.),sceneVisibility)":""},uSceneLive); }`:`outgoingLight *= mix(1.,${s?"sceneTurfLight(sceneVisibility)":"sceneSurfaceLight(sceneFacing(vSceneNormal,sceneKey),sceneVisibility)"},uSceneLive);
      outgoingLight *= mix(vec3(1.),${s?"sceneTurfTint(sceneVisibility)":"sceneShadeTint(sceneFacing(vSceneNormal,sceneKey)*sceneVisibility)"},uSceneLive);
      ${s&&w?"outgoingLight*=mix(vec3(1.),vec3(1.24,.965,.78),earthLaid*(1.-earthSun));      // (V781: earth in shade goes umber; by the grass's own cool tint it was wet cement)":""}`}
   ${l?"{ vec3 en_=normalize(vSceneNormal); float along_=dot(vSceneWorld.xz-vec2(0.,-1.),vec2(.644,-.765)), end_=max(smoothstep(.6,.8,abs(dot(en_,vec3(.644,0.,-.765)))),.75*smoothstep(.5,.9,-en_.y)*smoothstep(6.30,6.44,abs(along_-1.466))); outgoingLight*=mix(vec3(1.),vec3(.45,.42,.45),end_*(1.-smoothstep(.05,.45,sceneFacing(vSceneNormal,sceneKey)*sceneVisibility))*uSceneLive); }":""}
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
   ${i?`{

    float hewn=1.-smoothstep(.075,.20,length(fwidth(vRoofLocal.xz)));
    float u=vRoofLocal.x, v=vRoofLocal.y*1.56;
    float facingRoof=sceneFacing(vSceneNormal,sceneKey);
    float oldLight=sceneSurfaceLight(facingRoof,sceneVisibility);
    float face=sceneFacing(vSlopeNormal,sceneKey);
    float planeLight=sceneSurfaceLight(face,sceneVisibility);


    float planarShare=mix(.99,.22,hewn)*uSceneLive;
    outgoingLight*=mix(1.,planeLight/max(oldLight,.01),planarShare);
    ${ho.has("house")?kd:""}

    ${Td}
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
  `,P=a?"vec2 q = vGlassUv;":"#include <opaque_fragment>";p.fragmentShader=(S?`#define TURF_THIN 1.
varying float vCrest;
`:"")+"uniform vec3 uSceneSun; uniform float uSceneLive; varying vec2 vSceneGround; varying vec3 vSceneNormal; varying vec3 vSceneWorld;"+(d?Ei+" uniform vec3 uHouseCentre;":"")+(i?" varying vec3 vRoofLocal, vSlopeNormal;"+zi+nr+gi+If:"")+`
`+eo+(s&&w?En+u2:"")+(s&&w&&E?cu:"")+(S?h2:"")+(z?f2:"")+k+T+p.fragmentShader.replace(P,H+P)},e.customProgramCacheKey=()=>_()+"-scene-light-v713b-"+(i?"hw-":"")+(h?"stiff-":"")+(c?"skim-":"")+(f?"leafy-":"")+(v?"low-":"")+(y?"glints-":"")+(S?"sward-":"")+(l?"returns-":"")+[r,s,a,i,m,u,d,!!w,!!(s&&w&&E)].join("-"),e.needsUpdate=!0}function w2(e,t=""){return/home|tree|bench|clothes/.test(e)||/^WEB_HM_(home|bench|clothes|shore)_/.test(t)||/^WEB_Illustrated(Bark|Leaf)/.test(t)||/^WEB_petal_/.test(t)}var c0=`float sceneTurfHill(vec2 q){ return .5+.5*sin(2.3*q.x+1.7*sin(1.1*q.y+.6*q.x))*sin(2.6*q.y-1.4*sin(.9*q.x-.7*q.y)); }
`,b2=eo.slice(eo.indexOf("vec3 sceneTurfTint("),eo.indexOf("float sceneFacing("));function S2(e,t,n,o,r){let s=[],a=[],i=[],m=[],u=[-1,1],h=2477,c=()=>(h=Math.imul(h,1664525)+1013904223>>>0)/4294967296;function d(l,f){let v=ru(l,f),x=Au(l,f);if(v>.46||c()+.92*v>1.13*x-.28||ha(l,f,n,o)<.63)return;let E=e(l-.18,f)-e(l+.18,f),w=e(l,f-.18)-e(l,f+.18),S=Math.atan2(w,E),g=S+.8*(c()-.5),y=Math.cos(S),b=Math.sin(S),_=.62+.25*x+.36*c(),p=new Ne(6260064),z=new Ne(13752944).lerp(new Ne(10009956),c());for(let M=0;M<4;M++){let k=g+(M-1.5)*.69+.46*(c()-.5),T=Math.cos(k),H=Math.sin(k),P=(c()-.5)*.11,R=.34+.16*c(),C=l-y*R-b*P,L=f-b*R+y*P,A=e(C,L),D=A-.017;if(!(A>.062))continue;let B=_*(.094+.097*c()),W=_*(.154+.184*c()),q=_*(.0042+.0034*c()),N=(.95+.2*c())*B,Y=Math.min(.57,Math.sqrt(2.2*N)),j=z.clone().multiplyScalar(.85+.32*c()),$=p.clone().lerp(j,.26),ne=p.clone().lerp(j,.61),K=s.length/3,oe=M%2?.6:-.6,ee=(re,ce,ae,te,I)=>{let Z=ae+oe*re*(1-I)*.28;s.push(C+T*re-H*Z,D+ce+oe*ae,L+H*re+T*Z);let F=ae<0?.89:1.06;a.push(te.r*F,te.g*F,te.b),i.push(C,D,L,I*Y)};for(let re of u)ee(0,0,re*q*.12,p,0);for(let re of u)ee(.23*W,.41*B,re*q*.89,$,.33);for(let re of u)ee(.56*W,.755*B,re*q*.53,ne,.66);ee(W,N,0,j,1);for(let re=K;re<K+4;re+=2)m.push(re,re+2,re+1,re+1,re+2,re+3);m.push(K+4,K+6,K+5)}}if(r){let{N:l,x0:f,z0:v,cw:x,ch:E,h:w}=r,S=.0225;for(let g=0;g<l-1;g++)for(let y=0;y<l-1;y++){let b=y+l*g,_=w[b],p=w[b+1],z=w[b+l],M=f+(y+.5)*x,k=v+(g+.5)*E;_<S!=p<S&&d(M+x*(S-_)/(p-_),k),_<S!=z<S&&d(M,k+E*(S-_)/(z-_))}}return zs(s,a,i,m,t,"path_grass")}function zs(e,t,n,o,r,s,a=null){let i=new We;i.setAttribute("position",new Oe(e,3)),i.setAttribute("color",new Oe(t,3)),i.setAttribute("baseAndT",new Oe(n,4)),i.setIndex(o);let m=new Float32Array(e.length);for(let c=1;c<m.length;c+=3)m[c]=1;i.setAttribute("normal",new we(m,3));let u=new ft({side:Ue,vertexColors:!0});u.customProgramCacheKey=()=>a?"verge-near-"+a:"verge",u.onBeforeCompile=c=>{c.fragmentShader&&(c.fragmentShader=c.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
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

    `)};let h=new Te(i,u);return h.name=s,h}var{sin:Dn,cos:Br,PI:_2,hypot:ag,sqrt:sg}=Math,wl=2*_2,M2=[9,17],E2=[6,18],ig=[[0,.16,1,-.08,.24],[0,.27,-1,-.08,.22],[0,.4,1,-.1,.32],[0,.43,1,.02,.2],[0,.6,-1,-.1,.3],[0,.73,1,-.08,.26],[0,.84,-1,-.06,.24],[1,.16,-1,.02,.22],[1,.36,1,.02,.26],[1,.4,1,.04,.16],[1,.62,-1,.02,.24],[1,.8,1,.02,.22]];function cg([e,t,n,o]){let r=e?_u:Eu,s=Math.min(r.length-2,Math.floor(t*(r.length-1))),a=r[s],i=r[s+1],m=ag(i[0]-a[0],i[1]-a[1])||1,u=n*(wu(t*18,e)*.92+.2+o);return[a[0]-(i[1]-a[1])/m*u,a[1]+(i[0]-a[0])/m*u]}var bl=[[0,0],[.4,.34],[.47,.7],[.25,.98],[0,.84],[-.25,.98],[-.47,.7],[-.4,.34]];function z2(e,t,n=()=>!1,o=!1){let r=764,s=()=>{r=r+1831565813|0;let f=Math.imul(r^r>>>15,1|r);return f=f+Math.imul(f^f>>>7,61|f)^f,((f^f>>>14)>>>0)/4294967296},a=[],i=[],m=[],u=[],h=(f,v,x,E,w,S)=>(a.push(f,v,x),i.push(...E),m.push(...w,S),a.length/3-1),c=0,d=0;for(let f of ig){let[v,x]=cg(f),E=f[4],w=Math.round(E*E*(o?520:1050));for(let S=0;S<w;S++){let g=sg((S+.5)/w),y=S*2.39996+.5*s(),b=1+.22*Dn(3*y+v)+.12*Dn(5*y+x),_=v+E*g*b*Br(y)*1.2,p=x+E*g*b*Dn(y),z=e(_,p);if(z==null||z<.1||n(_,p,.06))continue;let M=g<.8&&s()<.035,k=(M?.12:.02+.058*(1-g*g))*(.8+.4*s()),T=[_,z,p],H=s()*wl,P=.86+.28*s(),R=s()<.1?1:0,C=.035*Br(H),L=.035*Dn(H),A=_+C,D=z+k,B=p+L,W=h(_-.0022*Dn(H),z-.01,p+.0022*Br(H),[.05,.11,.035],T,0),q=h(_+.0022*Dn(H),z-.01,p-.0022*Br(H),[.05,.11,.035],T,0),N=h(A,D,B,[.17,.3,.09],T,.5);if(u.push(W,q,N),M){d++;let re=.0125,ce=3,ae=7,te=a.length/3;for(let I=0;I<=ce;I++)for(let Z=0;Z<ae;Z++){let F=I/ce*_2*.92,O=Z/ae*wl+I*.45,V=re*Dn(F+.06)*(1+.2*((Z+I)%2)),ie=I/ce;h(A+V*Br(O),D+re*(1-Br(F))-.004,B+V*Dn(O),[.52+.28*ie,.42+.32*ie,.36+.26*ie],T,.5)}for(let I=0;I<ce;I++)for(let Z=0;Z<ae;Z++){let F=te+I*ae+Z,O=te+I*ae+(Z+1)%ae;u.push(F,O,F+ae,O,O+ae,F+ae)}continue}c++;let Y=(.036+.017*s())*(1-.18*g),j=.1+.22*s(),$=pa(_,p),ne=(re,ce,ae)=>[re*P*(.4+.34*$),ce*P*(.58+.3*$),ae*P*(.95+.1*$)],K=ne(.145,.265,.06),oe=ne(.262+.05*R,.425,.1-.02*R),ee=ne(.34,.49,.19);for(let re=0;re<3;re++){let ce=H+re/3*wl+.12*(s()-.5),ae=Br(ce),te=Dn(ce),I=(O,V,ie,de)=>h(A+Y*(ae*V-te*O),D+Y*ie,B+Y*(te*V+ae*O),de,T,.5),Z=a.length/3,F=I(0,.52,j*.52-.1,ee);for(let[O,V]of bl)I(O,V,j*V+.22*Math.abs(O)-.16*V*V,V<.05?K:oe);for(let O=0;O<bl.length;O++)u.push(F,Z+1+O,Z+1+(O+1)%bl.length)}}}let l=zs(a,i,m,u,t,"path_clover",o?E2:M2);return l.userData.within=(o?E2:M2)[1],l.userData.leaves=c,l.userData.heads=d,l}var fr={x:-7.86,z:-19.78,half:[.622,2.778]};function lg(e,t){let n=e-fr.x,o=t-fr.z;return Math.hypot(Ml(0,Pn(.849*n+.529*o)-fr.half[0]),Ml(0,Pn(.529*n-.849*o)-fr.half[1]))}function fg(e,t,n){let o=lg(e,t),r=Cn(1,Ml(0,(n-.036)/.014));if(o<.01||o>.72||!r)return 0;for(let[s,a]of zu)if((e-s)**2+(t-a)**2<.52**2)return 0;return r*(.8+.2*Cn(1,o/.45))}var{min:Cn,max:Ml,abs:Pn,sin:Fo,cos:rn,sqrt:l0,PI:f0}=Math,ug=.62;function Sl(e,t){return Pn(e-_n.x)<_n.w/2+.2&&t>0||Pn(e-1.466)<1.16&&t<-7?0:t>0&&Cn(Pn(e+1.921),Pn(e-5.838))<.62?.55:1}var dg=[new Ne(9075524),new Ne(15519882)],u0=[new Ne(2050616),new Ne(4160076)],mg=[new Ne(2906680),new Ne(7117388)],pg=[new Ne(3959354),new Ne(10927458)],Dr=(e,t,n)=>{let o=pa(e,t);return n<.25+.62*(1-o)?n<.55*(1-o)?u0:mg:pg},hg=[28,44];function ks(e,t,n=t){let o=[],r=[],s=[],a=[],i=()=>(e=Math.imul(e,1664525)+1013904223>>>0)/4294967296;function m(h,c,d,l,f,v,x,E,[w,S],g,y=!1){let b=o.length/3,_=-f,p=l,z=.86+.28*i(),M=(H,P)=>{let R=E*H*H,C=x*P*(H<.01?.45:1),L=w.clone().lerp(S,y?Cn(1,H*1.7):H**1.2);o.push(h+l*R+_*C,c+v*H*(1-.13*H*E/v),d+f*R+p*C);let A=z*(P<0?.9:1.05)*(.78+.22*Cn(1,H*2.4));r.push(L.r*A,L.g*A,L.b*A),s.push(h,c,d,H*g)},k=y?t?[[0,1],[.36,1],[.76,.66]]:[[0,1],[.2,.84],[.42,1],[.66,.86],[.86,.46]]:n?[[0,1],[.4,1],[.74,.6]]:[[0,1],[.22,.92],[.44,1],[.66,.78],[.84,.44]];for(let[H,P]of k)M(H,-P),M(H,P);M(1,0);let T=b+k.length*2-2;for(let H=b;H<T;H+=2)a.push(H,H+2,H+1,H+1,H+2,H+3);a.push(T,T+2,T+1)}return{rand:i,blade:m,sown:(h,c,d=t?hg:null)=>{let l=zs(o,r,s,a,h,c,d),f=l.geometry.index;return l.userData.lod={near:f,far:new we(new f.array.constructor(0),1),on:"near"},l}}}function k2(e,t,n,o=!1,r=!1,s=[]){let a=new _e().fromArray(n).invert(),i=new X,m=new X,{rand:u,blade:h,sown:c}=ks(4127,o,!0),{x:[d,l],z:[f,v]}=gt,x=(S,g,y,b,_,p,z,M,k=!0)=>{i.set(S,0,g).applyMatrix4(a);let T=e(i.x,i.z),H=T+Sc(i.x,T,i.z,n)-.03;m.set(y,0,b).transformDirection(a),h(i.x,H,i.z,m.x,m.z,_,p*(o?1.25:1),_*z,M??Dr(i.x,i.z,u()),Cn(.42,l0(_)*.62),k)};for(let[S,g,y,b,_,p,z]of[[d,v,1,0,0,1,l-d],[d,f,1,0,0,-1,l-d],[d,f,0,1,-1,0,v-f],[l,f,0,1,1,0,v-f]]){let M=(T,H)=>[S+y*T+_*H,g+b*T+p*H],k=T=>.5+.3*Fo(T*2.3+S*3+g)+.2*Fo(T*5.9+g*2);for(let T=-.04;T<z+.04;T+=(o?.05:.03)*(.5+u())){let[H,P]=M(T,.005+.1*u()),R=Sl(H,P),C=(u()-.5)*2.5,L=k(T);R&&x(H,P,_*rn(C)+y*Fo(C),p*rn(C)+b*Fo(C),.07+.115*L*L*(.4+u())+.035*u(),.01+.008*u(),.45+.6*u(),u()<.72?u0:null)}for(let T=.3*u();T<z;T+=.3+1.05*u()*u()+.25*u()){let[H,P]=M(T,.03+.1*u()),R=Sl(H,P),C=u()*u(),L=3+Math.round(5*C+1.5*u()),A=(.18+.24*C)*(.55+.45*R),D=u()<.12,B=(u()-.5)*.9;if(R)for(let W=0;W<L;W++){let q=(W+.5)/L-.5,N=B+q*f0*.8+(u()-.5)*.3,Y=D&&W===1,j=A*(1-.9*q*q)*(.78+.4*u())*(Y?1.3:1),$=.1*q*(1+C);x(H+y*$,P+b*$,_*rn(N)+y*Fo(N),p*rn(N)+b*Fo(N),j,Y?.0032:.0085+.0065*u(),Y?.22:.42+.8*Pn(q)+.25*u(),Y?dg:null,!Y)}}for(let T=0,H=Math.round(z*(o?9:14));T<H;T++){let P=-.5+(z+1)*u(),R=.12+ug*u(),[C,L]=M(P,R),A=2*f0*u(),D=u();!Sl(C,L)||p>0&&Pn(C-_n.x)<_n.w/2+.4+.5*R||p<0&&Pn(C-1.466)<1.3||x(C,L,rn(A),Fo(A),(.13+.15*D)*(.7+.55*R),.0075+.006*D,.4+.6*u(),null)}}let E=5167,w=()=>(E=Math.imul(E,1664525)+1013904223>>>0)/4294967296;if(o)for(let S=0;S<110;S++){let g=S%2?1:-1,y=S%10<2,b=y?.78+.46*w():.955+.36*w(),_=1.466+g*b,p=f-.012-(y?.045:.72)*w(),z=w()*(y?.3:1.1),M=w();i.set(_,0,p).applyMatrix4(a);let k=e(i.x,i.z),T=k+Sc(i.x,k,i.z,n)-.03,H=.1+.1*M;m.set(g*rn(z),0,-Math.abs(Fo(z))).transformDirection(a),h(i.x,T,i.z,m.x,m.z,H,(.0065+.005*M)*1.45,H*(.35+.55*w()),Dr(i.x,i.z,w()),Cn(.42,l0(H)*.62),!0)}if(r)for(let S=0,g=o?1700:2500;S<g;S++){let y=(2*u()-1)*(fr.half[0]+.8),b=(2*u()-1)*(fr.half[1]+.8),_=fr.x+.849*y+.529*b,p=fr.z+.529*y-.849*b,z=2*f0*u(),M=u(),k=u(),T=u(),H=e(_,p),P=fg(_,p,H);if(!P)continue;let R=P*(.1+.13*k);h(_,H-.012,p,rn(z),Fo(z),R,(.0058+.005*k)*(o?1.3:1),R*(.4+.6*T),Dr(_,p,M),Cn(.42,l0(R)*.62),!0)}for(let[S,,g]of s)for(let y=0,b=o?20:28;y<b;y++){let _=2*f0*(y+u())/b,p=.08+.115*u()*u(),z=S+p*rn(_),M=g+p*Fo(_),k=(.07+.12*u())*(1.1-1.6*(p-.08))*(.88+.24*rn(_-3.6)),T=u();h(z,e(z,M)-.03,M,rn(_+.5*(u()-.5)),Fo(_+.5*(u()-.5)),k,(.0062+.0056*u())*(o?1.25:1),k*(.36+.6*u()),Dr(z,M,T),Cn(.42,l0(k)*.62),!0)}return c(t,"wall_grass")}var{hypot:Ts,min:Cr,max:As,sqrt:T2}=Math,A2=[.866,.5],vg=[12,20],xg=[new Ne(8747584),new Ne(14206592)];function gg(e,t,n,o=.045){let r=[],s=new Float32Array(e.length/3).fill(NaN),a=m=>{if(s[m]!==s[m]){let u=e[m*3+1];s[m]=u>Bt[1]+1.2?9:u-(n(e[m*3],e[m*3+2])??u-9)}return s[m]},i=0;for(let m=0;m<t.length;m+=3){let u=[t[m],t[m+1],t[m+2]],h=u.map(a);if(Cr(...h)>.012||As(...h)<.012)continue;let c=[];for(let y=0;y<3;y++){let b=u[y],_=u[(y+1)%3],p=h[y]-.012,z=h[(y+1)%3]-.012;if(p<0==z<0)continue;let M=p/(p-z);c.push([0,1,2].map(k=>e[b*3+k]+M*(e[_*3+k]-e[b*3+k])))}if(c.length<2)continue;let[d,l,f]=u.map(y=>[e[y*3],e[y*3+1],e[y*3+2]]),v=l.map((y,b)=>y-d[b]),x=f.map((y,b)=>y-d[b]),E=v[1]*x[2]-v[2]*x[1],w=v[0]*x[1]-v[1]*x[0],S=Ts(E,w);if(S<1e-9)continue;E/=S,w/=S;let g=Ts(c[1][0]-c[0][0],c[1][2]-c[0][2]);for(i+=g;i>=o;i-=o){let y=g?Cr(1,As(0,1-i/g)):0;r.push([c[0][0]+y*(c[1][0]-c[0][0]),c[0][2]+y*(c[1][2]-c[0][2]),E,w])}}return r}function R2(e,t,n,o=!1){let{rand:r,blade:s,sown:a}=ks(8271,o),i=gg(e.geometry.attributes.position.array,e.geometry.index.array,t,o?.085:.044);for(let[u,h,c,d]of i){let l=Ts(u-Bt[0],h-Bt[2]),f=Cr(1,As(0,(l-.75)/.8)),v=c*A2[0]+d*A2[1],x=1+(r()<.45+.55*f?1:0)+(r()<.55*f?1:0);if(!(r()<.26*(1-f)))for(let E=0;E<x;E++){let w=.004+.05*r()*r(),S=.05*(r()-.5),g=u+c*w-d*S,y=h+d*w+c*S,b=t(g,y);if(b==null)continue;let _=r()<.16+.34*f?-1:1,p=(r()-.5)*1.5,z=Ts(_,p),M=(c*_-d*p)/z,k=(d*_+c*p)/z,T=(.06+.075*r()+.05*f*r())*(_<0?.85:1),H=(.006+.0048*r())*(o?1.3:1);s(g,b-.012,y,M,k,T,H,T*(.4+.55*r()),r()<.015?xg:v+.5*(r()-.5)>.05?Dr(g,y,.62*r()):u0,Cr(.3,T2(T)*.5),!0)}}for(let u=0,h=o?44:120;u<h;u++){let c=6.2832*r(),d=.55+1.42*r()**.7,l=Bt[0]+d*Math.cos(c),f=Bt[2]+d*Math.sin(c),v=3+(r()*3|0),x=6.2832*r(),E=r();for(let w=0;w<v;w++){let S=x+(w/v-.5)*2.4+.3*r(),g=l+.035*Math.cos(S),y=f+.035*Math.sin(S),b=t(g,y),_=(.075+.085*E)*(.75+.5*r());b!=null&&s(g,b-.012,y,Math.cos(S),Math.sin(S),_,(.007+.005*r())*(o?1.3:1),_*(.45+.5*r()),Dr(g,y,.75*r()),Cr(.3,T2(_)*.5),!0)}}let m=a(n,"root_grass",vg);return m.userData.points=i.length,m}function L2(e,t){let n=e.geometry.attributes.position,o=e.geometry.attributes.color;for(let r=0;r<n.count;r++){let s=n.getY(r);if(s>Bt[1]+.9)continue;let a=t(n.getX(r),n.getZ(r));if(a==null)continue;let i=Cr(1,As(0,(Ts(n.getX(r)-Bt[0],n.getZ(r)-Bt[2])-.5)/.6));o.setW(r,Cr(1,As(0,(s-a)/(.13+.07*i))))}o.needsUpdate=!0}var d0=(e,t,n)=>[new Ne(e).multiplyScalar(n),new Ne(t).multiplyScalar(n)],yg=[d0(7314508,10668902,1.16),d0(6789200,9224028,1.12)],wg=[d0(6263372,8829278,1.06),d0(5803084,7777368,1.04)],{min:H2,max:El,sin:bg,cos:Sg,sqrt:Mg,PI:Eg}=Math,Pa={f:[-3.1,3.2],r:[-3.2,2.6]},B2=e=>H2(1,El(0,(e-.06)/.05));function _g(e,t,n){let{things:o,feet:r,edge:s}=pl(e,t),a=B2(n);return o<.015||s>.16||!a?0:(.66+.34*H2(1,El(0,(s+.3)/.55)))*(r<0?.55:1)}function D2(e,t,n=!1){let{rand:o,blade:r,sown:s}=ks(7841,!0),a=n?8200:14500;for(let i=0;i<a;i++){let m=Fe.x+Pa.f[0]+(Pa.f[1]-Pa.f[0])*o(),u=Fe.z+Pa.r[0]+(Pa.r[1]-Pa.r[0])*o(),h=2*Eg*o(),c=o(),d=o(),l=o(),f=o(),v=o(),x=e(m,u),E=x==null?0:_g(m,u,x);if(!E||v>B2(x)||f>1.1-4*El(0,pl(m,u).edge))continue;let w=E*(.065+.065*d);r(m,x-.006,u,Sg(h),bg(h),w,(.0046+.0036*d)*(n?1.4:1),w*(.36+.6*l),(pa(m,u)>.3+.4*c?yg:wg)[l>.5?0:1],.3*Mg(w),!0)}return s(t,"camp_grass")}var C2=`


float sideDabs(vec2 p, float px) {
  vec2 at = (p - vec2(5.35, 1.95)) / vec2(1.75, 1.70); at = vec2(at.x + .30 * at.y, at.y); float heap = exp(-dot(at, at));
  float way = .5 * (hwNoise(p * .9 + vec2(0., 4.)) - .5), cloud = .62 * hwNoise(vec2(p.x * .62 + way, p.y * .95 - way)) + .38 * hwNoise(vec2(p.x * 1.7 + 9., p.y * 2.3 + way));
  return (.032 + .37 * heap) * (.35 + 1.3 * cloud) * smoothstep(.10, .45, p.y);
}
`;var zg=ho.has("house"),P2={front:4.24,rear:4.28};function W2(e,t,n,o,r,s,a){let i=u=>new t.Color(...u.map(h=>h/255)).convertSRGBToLinear(),m={uPlasterCenter:{value:new t.Vector3(...n.center)},uPlasterLit:{value:i(n.lit_srgb)},uFrontLit:{value:i(n.front_lit_srgb||n.lit_srgb)},uPlasterShade:{value:i(n.shade_srgb)},uRearShade:{value:i(n.rear_shade_srgb)},uPlasterMedian:{value:i(n.source_median_srgb)},uWearBounds:{value:new t.Vector4(...n.weathered_corners)},uSideTextureStrength:{value:n.side_texture_strength??.22},uGablePaint:{value:e.name.startsWith("WEB_HM_home_plaster_38")?1:0},uGableMedian:{value:i([127,128,110])},uPlasterSun:o,uPlasterLive:a,uWallSun:Jn,uNoSun:Qo,uLimeTile:fa.lime,uWallTile:dt,uShMatrix:r.matrix,uShMap:r.map,uShNear:r.near,uShSize:r.size,uShOn:r.on,uShLite:r.lite,uHwOpen:Yt.rect,uHwOpenSpan:Yt.span,uHwOpenNo:Yt.no,uHwOpenKind:Yt.kind};is.sun=o,is.live=a,e.onBeforeCompile=u=>{Object.assign(u.uniforms,m),u.vertexShader=`uniform mat4 uShMatrix; uniform vec4 uWearBounds; varying float vQuietSide; uniform vec3 uPlasterCenter; varying vec4 vShCoord;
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
      uniform float uPlasterLive,uSideTextureStrength,uGablePaint,uWallSun; uniform vec3 uGableMedian; uniform float uNoSun; varying float vQuietSide; uniform vec4 uWearBounds; varying vec3 vPlasterWorld,vPlasterNormal,vPlasterLocal; varying float vWallAxis;
`+zi+gi+nr+_d+ua+C2+Md+Hc+s.replaceAll("vShCoord.xyz/vShCoord.w","plasterSh.xyz/plasterSh.w")+u.fragmentShader.replace("#include <opaque_fragment>",`
      vec3 n=normalize(vPlasterNormal);


      vec3 radial=vec3(vPlasterWorld.x-uPlasterCenter.x,0.,vPlasterWorld.z-uPlasterCenter.z);
      if(dot(n,radial)<0.) n=-n;





      float meld=0.;



      float wall=step(.5,vWallAxis);
      float edge_;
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



        meld=1.-smoothstep(.088,.50,dCorner); edge_=dCorner;
        square=n; corner45=normalize(n+other);
        n=normalize(mix(n,other,.5*meld));
      }


      float long_=wall>.5?.5*meld:1.-.5*meld;
      vec3 key=normalize(mix(vec3(.840,.242,.485),uPlasterSun,uPlasterLive));
      float facing=smoothstep(-.04,.72,dot(n,key));


      float behind=step(.5*(uWearBounds.y+uWearBounds.w),vPlasterLocal.y);
      facing=mix(facing,mix(smoothstep(-.04,.72,dot(square,key)),smoothstep(-.04,.72,dot(corner45,key)),meld),behind);


      float dim_=uNoSun, back_=0.;
      { float mine_=smoothstep(-.04,.72,dot(square,key)), next_=smoothstep(-.04,.72,dot(corner45*1.41421-square,key)); back_=behind*(1.-smoothstep(.02,.22,max(mine_,next_))); dim_=max(uNoSun,back_); facing=mix(facing,mix(mine_,next_,.5*meld),dim_);
        meld=mix(meld,1.-smoothstep(.088,.30,edge_),back_); }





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




      float around=behind*mix(mix(1.,meld,wall),mix(1.-.5*meld,.5*meld,wall),back_);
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
      ${zd}
      vec3 lamp_=porchLight(vec3(q.x,vPlasterLocal.z,-vPlasterLocal.y),vec3(0.,0.,-1.),1./gl_FragCoord.w)*(behind*long_*(1.-.8*light))*vec3(.60,.54,.46)*mix(vec3(1.),pigment,.5); outgoingLight+=lamp_;

      vec2 coat_; { vec4 B=uWearBounds; vec2 span=B.zw-B.xy; float west=step(q.x,.5*(B.x+B.z));


        vec2 mid_=.5*(B.xy+B.zw), walk=q, in_=max(vec2(0.),vec2(.30)-(.5*span-abs(q-mid_)));
        if(min(in_.x,in_.y)>0.){ vec2 turned=.60*atan(in_,in_.yx)/1.570796; walk+=sign(q-mid_)*(wall>.5?vec2(0.,turned.y-in_.y):vec2(turned.x-in_.x,0.)); }
        float round_=wall>.5?mix(walk.y-B.y,span.y+span.x+B.w-walk.y,west):mix(walk.x-B.z,span.y+B.z-walk.x,behind);
        round_*=43.2/(2.*(span.x+span.y));
        coat_=vec2(round_,vPlasterLocal.z); }


      float shaded=1.-uWallSun*light;

      float slate_=mix(wall*(1.-meld),wall>.5?1.-.25*meld:.75*meld,dim_);
      if(slate_>0.){ float own=slate_*shaded; vec2 side_=vec2(q.y-uWearBounds.y+(q.x>.5*(uWearBounds.x+uWearBounds.z)?17.:0.),vPlasterLocal.z);
        outgoingLight*=mix(vec3(1.),vec3(.35,.393,.382)*mix(vec3(1.),vec3(1.46,1.53,1.64),mix(sideDabs(side_,max(fwidth(side_.x),fwidth(side_.y))),.4,meld*dim_)),own); }

      outgoingLight*=mix(vec3(1.),vec3(.88,.825,.75),behind*long_);


      { float near_=max(.42*around,wall*(1.-meld))*(1.-light)*(1.-smoothstep(.0,.05,dot(lamp_,eye_)));
        vec3 air_=mix(mix(vec3(1.20,1.10,.70),vec3(1.02,.96,1.13),smoothstep(.0,.36,up_)),vec3(.86,.97,1.34),smoothstep(.24,1.,up_));

        air_=mix(air_,mix(mix(vec3(1.13,1.14,.63),vec3(1.0,.985,1.10),smoothstep(.0,.42,up_)),vec3(.80,.97,1.46),smoothstep(.20,.95,up_)),wall*(1.-meld));
        outgoingLight=mix(outgoingLight,dot(outgoingLight,eye_)*air_/dot(air_,eye_),.80*near_); }

      if(uShLite<1.5) outgoingLight*=paintedWall(coat_,vec2(dot(key,vec3(n.z,0.,-n.x)),key.y),light*(1.-.7*cast_),max(length(dFdx(vPlasterLocal)),length(dFdy(vPlasterLocal))),rain_,worn_,crack_);
      if(cast_>0.) outgoingLight*=castTone(cast_,vPlasterLocal.z);


      outgoingLight=mix(outgoingLight,vec3(.046,.027,.017),behind*longWall*smoothstep(4.44,4.48,vPlasterLocal.z));
      ${zg?`{




        float zb=vPlasterLocal.z, fw=max(.021,fwidth(zb));
        float eaveEdge=mix(mix(${P2.rear},${P2.front},front),4.16,smoothstep(.055,.14,fw));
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
      #include <opaque_fragment>`)},e.customProgramCacheKey=()=>"limewash-relief"}var kg={z:.958,top:4.55},Tg={z:.99,top:4.538};function N2({v:e,tri:t,grain:n}){let o=Po[0],r=(o.x[0]+o.x[1])/2,s=9794382,a=7096885,i=(d,l,f,v,x)=>{t(d,l,f,x),t(d,f,v,x)};function m(d,l,f,v,x,E,w,S,g,y,b=!1){let _=M=>[[-1,-1],[1,-1],[1,1],[-1,1]].map(([k,T])=>{let H=k*x/2,P=T*E/2,R=d(l+H,f+P,v+M);return R.uv=b?[P+f,H+l+M,.8]:[H+l,P+f+M,.8],R}),p=_(0),z=_(w);n(M=>M.uv),i(...z,S),i(...p.slice().reverse(),g);for(let M=0;M<4;M++){let k=(M+1)%4;i(p[M],p[k],z[k],z[M],M===2?y:g)}n(null)}function u(d,l){let f=-6.91+.558*l,v=4.218,x=.683*l,E=(p,z=0)=>{let M=.043-z;return[d(f-M,v+z,p),d(f+M,v+z,p),d(f+M,v+.144,p),d(f-M,v+.144,p)]},w=E(.01),S=E(.244),g=E(.25,.005);for(let p of[0,1,3]){let z=(p+1)%4;n(M=>[M.z+x,(p?M.y:M.x)+.59*x,.8]),i(w[p],w[z],S[z],S[p],a),i(S[p],S[z],g[z],g[p],s)}let y=.33*Math.sin(l*2.64);n(p=>{let z=p.x-r-f,M=z/.038+y;return[x+1.6*z,.37*x+.87*(p.y-v)-.016*M*M,.9]});let b=g[0],_=g[3];for(let p=1;p<=4;p++){let z=g[0].clone().lerp(g[1],p/4),M=g[3].clone().lerp(g[2],p/4);i(b,z,M,_,s),b=z,_=M}n(null)}function h(){let d=(l,f,v)=>e(r+l,f,o.hinge[1]+v);for(let l=0;l<23;l++)u(d,l);c(e,kg)}function c(d,{z:l,top:f}){let v=-5.355,x=0;for(;v<8.285;){let E=Math.min(.36+.13*(.5+.5*Math.sin(x*2.39)),8.285-v),w=f+.006*Math.sin(x*1.73),S=.004*Math.sin(x*3.1+.6);m(d,v+E/2,(w+f-.08)/2,l-.03+S,E+.001,w-f+.08,.03,[10324588,10982517,9732452][x%3],8219731,11574396),v+=E,x++}m(d,1.465,f-.041,l-.1,13.2,.16,.012,3023128,3023128,3023128)}return{porch:h,rear:()=>c((d,l,f)=>e(2.93-d,l,-7.025-f),Tg)}}function O2(e){for(let t=0;t<e.count;t++){let n=e.getZ(t),o=e.getY(t),r=Math.min(5.36-.8167*n,11.108+.8167*n)-.085;o>r&&o>4.3&&e.setY(t,r)}}var Wn={y:[4.25,4.48],z:[-8.11,-7.76],x:[-4.89,7.82]},Wa={v:.508,height:.056,run:.42};function F2(e){let{position:t,uv:n}=e.attributes,o=e.index,r=new Set,s=new Set;for(let i=0;i<o.count;i+=3){let m=[o.getX(i),o.getX(i+1),o.getX(i+2)],u=m.every(h=>(t.getX(h)<-4.95||t.getX(h)>7.87)&&t.getY(h)>4.3&&n.getY(h)>.74&&n.getY(h)<.775);m.forEach(h=>(u?r:s).add(h))}let a=0;for(let i of r)if(!s.has(i)){let m=t.getX(i),u=t.getY(i),h=t.getZ(i),c=u+.8167*Math.abs(h+3.5125)-8.057,d=Math.min(1,Math.max(0,m<0?-4.98-m:m-7.91)/.4);n.setXY(i,h*Wa.run,Wa.v+Wa.height*Math.min(1,Math.max(0,d>.9?.5+c*3.2:d*.5))),a++}return{count:a,shared:r.size-a}}function q2(e){let{position:t,uv:n}=e.attributes,o=e.index,r=d=>{let l=t.getX(d),f=t.getY(d),v=t.getZ(d);return(l<Wn.x[0]||l>Wn.x[1])&&f>Wn.y[0]&&f<Wn.y[1]&&v>Wn.z[0]&&v<Wn.z[1]},s=d=>t.getX(d)>7.89&&t.getY(d)>.004&&t.getY(d)<.09&&t.getZ(d)>-5.85&&t.getZ(d)<-4.57,a=d=>t.getX(d)>7.88&&t.getX(d)<7.915&&t.getZ(d)>.705&&t.getZ(d)<.74&&t.getY(d)>3.9&&t.getY(d)<4.74,i=new Set,m=new Set,u=0,h=0;for(let d=0;d<o.count;d+=3){let l=[o.getX(d),o.getX(d+1),o.getX(d+2)];if(l.every(s)){for(let v=1;v<3;v++)o.setX(d+v,l[0]);u++}if(l.every(a)){for(let v=1;v<3;v++)o.setX(d+v,l[0]);h++}let f=l.every(r)?i:m;l.forEach(v=>f.add(v))}let c=0;for(let d of i)if(!m.has(d)){let l=t.getX(d),f=t.getY(d),v=t.getZ(d);n.setXY(d,(l+v)*Wa.run,Wa.v+Wa.height*(f-Wn.y[0])/(Wn.y[1]-Wn.y[0])),c++}return{count:c,shared:i.size-c,planks:u,ribbons:h}}function I2(e,t,n,o=[],r=!1){let s=(w,S,g)=>new e.Vector3(w,S,g),a=[],i=[],m=[],u=null;function h(w,S,g,y){let b=new e.Color(y);for(let _ of[w,S,g])a.push(_.x,_.y,_.z),i.push(b.r,b.g,b.b),u?m.push(...u(_)):m.push(0,0,0)}function c(w,S,g,y){let b=S.clone().sub(w).normalize(),_=b.clone().cross(Math.abs(b.z)<.9?s(0,0,1):s(0,1,0)).normalize(),p=b.clone().cross(_),z=M=>_.clone().multiplyScalar(g*Math.cos(M*Math.PI/3)).addScaledVector(p,g*Math.sin(M*Math.PI/3));for(let M=0;M<6;M++){let k=z(M),T=z(M+1),H=w.clone().add(k),P=S.clone().add(k),R=w.clone().add(T),C=S.clone().add(T);h(H,R,P,y),h(R,C,P,y),h(S,P,C,y)}}function d(w){let S=new e.BufferGeometry;S.setAttribute("position",new e.Float32BufferAttribute(a,3)),S.setAttribute("color",new e.Float32BufferAttribute(i,3)),S.computeVertexNormals(),S.computeBoundingBox(),S.computeBoundingSphere();let g=new e.MeshBasicMaterial({vertexColors:!0,side:e.DoubleSide});S.setAttribute("mill",new e.Float32BufferAttribute(m,3)),g.customProgramCacheKey=()=>"painted-sills",g.onBeforeCompile=b=>{b.uniforms.uWoodTile=dt,b.vertexShader=`attribute vec3 mill; varying vec3 vMill;
`+b.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vMill=mill;`),b.fragmentShader=Zt+`varying vec3 vMill;
`+b.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
        diffuseColor.rgb=mix(diffuseColor.rgb,woodPaint(diffuseColor.rgb*vec3(1.55,1.46,1.26),vMill.xy,0.,.55,max(length(dFdx(vMill)),length(dFdy(vMill)))),vMill.z);`)},t(g),Sa(g);let y=new e.Mesh(S,g);return y.name=w,y.userData.doorHardware=!1,y.userData.houseWarp=!0,y.userData.keepPainted=!0,y.receiveShadow=!0,n.add(y),y}let l=w=>{let S=w.geometry.boundingBox;return S.max.x-S.min.x<S.max.z-S.min.z?"gable":S.min.z>-3.52?"front":"rear"},f=0;function v(w,S,g,{door:y,pair:b,wall:_,underEave:p,sunk:z=0}){let M=S/2,k=g/2,T=y?.092:.066,H=[4601385,11045210,7760717,11835493,5589042];function P(A,D,B,W,q,N,Y,j=H){let $=q/2,ne=Math.min(.011,$*.42),K=[[-$,N],[-$,Y-ne],[-$+ne,Y],[$-ne,Y],[$,Y-ne],[$,N]],oe=++f*.381;function ee(ae){return K.map(([te,I])=>{let Z=A?w(D+te,B+ae,I):w(D+ae,B+te,I);return Z.boardUV=[ae+oe,te+I*.46+oe*.37,1],Z})}let re=ee((A?-1:1)*W/2),ce=ee((A?1:-1)*W/2);u=ae=>ae.boardUV;for(let ae=0;ae<5;ae++)h(re[ae],re[ae+1],ce[ae],j[ae]),h(ce[ae],re[ae+1],ce[ae+1],j[ae]),ae>0&&ae<5&&(h(re[0],re[ae],re[ae+1],6047541),h(ce[0],ce[ae],ce[ae+1],7559744));u=null}let R=[3615524,7821113,5325358,8874305,4272676],C=M+(y?.006:-.025),L=2*(C+T);for(let A of[-1,1]){let D=A*(C+T/2);P(!0,D,0,g,T,-.028,.053-z),P(!0,A*(C+.008),0,g,.016,.049,.067,R);for(let B of[k-.072,.082-k])c(w(D,B,.05),w(D,B,.058),.007,5193004)}if(p)_==="front"?(P(!1,0,k+.028,L,.056,-.026,.065),f+=2,P(!1,0,k+.064,L+.056,.022,.008,.094,R)):(f+=3,P(!1,0,k+.069,L+.104,.022,.008,.118,R));else{if(P(!1,0,k+.031,L,.062,-.026,.064),P(!1,0,k+.069,L+.044,.018,-.019,.077,R),P(!1,0,k+.095,L+.106,.034,-.025,y?.16:.108),b&&P(!0,0,0,g,.082,-.012,.063),y||b)return;P(!1,0,k+.117,L+.119,.013,.008,.116,R)}for(let A of[-k*.685,k*.67]){let D=C-.011;c(w(D,A-.042,.071),w(D,A+.042,.071),.012,5784622),c(w(D,A+.028,.071),w(D,A+.043,.071),.013,12095838)}if(_==="front"){P(!1,0,-k-.026,L,.055,-.026,.053);return}P(!1,0,-k-.063,L-.071,.072,-.032,.054,R),P(!1,0,-k-.015,L+.102,.049,-.036,.157),P(!1,0,-k-.047,L+.067,.017,.021,.135,R);for(let A of[-1,1]){let D=A*(M-.053),B=[[-.055,.04],[-.055,.13],[-.082,.13],[-.11,.084],[-.178,.061],[-.178,-.016]],W=Y=>B.map(([j,$])=>w(D+Y*.025,j-k,$)),q=W(-1),N=W(1);for(let Y=1;Y<q.length;Y++)h(q[Y-1],N[Y-1],q[Y],5323305),h(N[Y],N[Y-1],q[Y],6769974),Y>1&&(h(q[0],q[Y-1],q[Y],5654063),h(N[0],N[Y-1],N[Y],8480330))}}let x=N2({v:s,tri:h,grain:w=>{u=w}}),E={};for(let w of[...o].sort((S,g)=>l(S).localeCompare(l(g)))){let H=function(R,C,L,A,D){let B=L*.5,W=[[-A,-.003],[-A,D-.005],[-A*.65,D],[A*.65,D],[A,D-.005],[A,-.003]],q=W.map(([j,$])=>R?T(C+j,-B,$):T(-B,C+j,$)),N=W.map(([j,$])=>R?T(C+j,B,$):T(B,C+j,$)),Y=R?[5850677,11963478,8875340,7689017,4732968]:[4732968,6900789,9466704,13609586,9598543];for(let j=0;j<5;j++)h(q[j],q[j+1],N[j],Y[j]),h(N[j],q[j+1],N[j+1],Y[j])},S=l(w),g=E[S]??={start:a.length/3,count:0};if(!g.count&&r&&S!=="gable"){S==="front"?x.porch():x.rear();let R=Po[S==="front"?0:1];v((C,L,A)=>s((R.x[0]+R.x[1])/2+R.side*C,(R.y[0]+R.y[1])/2+L,R.hinge[1]+R.side*A),R.x[1]-R.x[0],R.y[1]-R.y[0],{door:!0,sunk:S==="rear"?.035:0})}let y=w.geometry.boundingBox,b=y.getCenter(s()),_=y.getSize(s()),p=_.z>_.x,z=p?s(Math.sign(b.x-1.47),0,0):s(0,0,Math.sign(b.z+3.52)),M=s(0,1,0).cross(z),k=Math.max(_.x,_.z),T=(R,C,L)=>b.clone().addScaledVector(M,R).addScaledVector(z,L).setY(b.y+C);c(T(-.038,.005,.036),T(.022,.005,.036),.009,6705206),c(T(.018,.005,.036),T(.03,.028,.04),.01,11962696),H(!0,0,.94*_.y,.016*k,.026),H(!1,0,.91*k,.009*_.y,.02);for(let R of[-1,1])H(!0,R*.452*k,.94*_.y,.012*k,.022),H(!1,R*.462*_.y,.92*k,.008*_.y,.023);S==="rear"&&b.y<2.4&&b.x>3?b.x<4.666&&v((R,C,L)=>T(R-k*.5,C,L),2*k,_.y,{pair:!0}):v(T,k,_.y,{wall:S,underEave:!p&&b.y>2.4}),g.count=a.length/3-g.start}a.length&&(d("window_beads").userData.sashRanges=E)}var{sin:qo,cos:Pr,PI:an,min:Na,max:m0,hypot:G2}=Math,_l=2*an,$2=100,j2=200,Ag={wood:0,arris:1,end:2,iron:3,pane:4,turned:5,brass:6,dark:7,lamp:8,copper:9,sill:10},qe=Ag,zl={front:{planks:[.212,.222,.236,.216,.206],straps:[.232,1.285],ledge:.062,light:{a:.546,y:1.056,w:.104,tall:0},hand:[.962,.8],ring:!0,pale:[.59,.388,.184],deep:[.328,.178,.068]},rear:{planks:[.214,.226,.22,.232,.208],straps:[.268,1.622],ledge:.066,light:{a:.55,y:1.332,w:.118,tall:.15},hand:[.968,.985],ring:!1,pale:[.455,.228,.094],deep:[.232,.098,.038]}},K2=e=>[e.x[1]-e.x[0],e.y[1]-e.y[0]];function X2(e,t){let[n,o]=K2(t),r=(u,h,c)=>[t.x[0]+u,t.y[0]+h,t.hinge[1]+t.side*c],s=[],a=e.count;e.shift=u=>{let h=r(...u);return s.push(h),h};function i(u,h){let c=e.index.length,d=r(...u);h();let l=0;for(let f=c;f<e.index.length;f+=3){let[v,x,E]=[0,1,2].map(w=>s[e.index[f+w]-a].map((S,g)=>S-d[g]));l+=v[0]*(x[1]*E[2]-x[2]*E[1])+v[1]*(x[2]*E[0]-x[0]*E[2])+v[2]*(x[0]*E[1]-x[1]*E[0])}if(l<0)for(let f=c;f<e.index.length;f+=3){let v=e.index[f+1];e.index[f+1]=e.index[f+2],e.index[f+2]=v}}function m(u,[h,c],d,l,{r:f=.005,id:v=1,kind:x=qe.wood,edges:E=[x,x],rows:w=4,dip:S=0,ends:g=!0}={}){let y=(d[0]+d[1])/2,b=(d[1]-d[0])/2,_=(h+c)/2,p=(P,R)=>S&&R>y?S*m0(0,1-((P-_)/(.4*(c-h)))**2)**2:0,z=(P,R,C)=>{let L=R-p(P,R);return u==="y"?[R,P,C]:[P,L,C]},M=f>0,k=M?[[[d[0]+f,l[1]],[d[1]-f,l[1]],x],[[d[1]-f,l[1]],[d[1],l[1]-f],qe.arris],[[d[1],l[1]-f],[d[1],l[0]+f],E[1]],[[d[1],l[0]+f],[d[1]-f,l[0]],qe.arris],[[d[1]-f,l[0]],[d[0]+f,l[0]],x],[[d[0]+f,l[0]],[d[0],l[0]+f],qe.arris],[[d[0],l[0]+f],[d[0],l[1]-f],E[0]],[[d[0],l[1]-f],[d[0]+f,l[1]],qe.arris]]:[[[d[0],l[1]],[d[1],l[1]],x],[[d[1],l[1]],[d[1],l[0]],E[1]],[[d[1],l[0]],[d[0],l[0]],x],[[d[0],l[0]],[d[0],l[1]],E[0]]],T=([P,R])=>[Na(d[1]-f,m0(d[0]+f,P)),Na(l[1]-f,m0(l[0]+f,R))],H=M?[[h,h+f,1,0],[h+f,c-f,w],[c-f,c,1,1]]:[[h,c,w]];e.id=v,i(z(_,y,(l[0]+l[1])/2),()=>{for(let[P,R,C]of k)for(let[L,A,D,B]of H)e.net(D,1,(W,q)=>{let N=[P[0]+(R[0]-P[0])*W,P[1]+(R[1]-P[1])*W],Y=L+(A-L)*q;(B===0&&q===0||B===1&&q===1)&&(N=T(N)),e.put(z(Y,...N),Y-_,N[0]-y,B===void 0?C:qe.arris)});if(g)for(let P of[h,c])e.net(1,1,(R,C)=>e.put(z(P,d[0]+f+R*2*(b-f),l[0]+f+C*(l[1]-l[0]-2*f)),R*2*b,C*(l[1]-l[0]),qe.end));if(g){let P=e.index.length;for(let R=P-6;R<P;R+=3){let C=e.index[R+1];e.index[R+1]=e.index[R+2],e.index[R+2]=C}}})}return{W:n,H:o,at:r,solid:i,stock:m}}function U2(e,t,n){let{a:o,y:r,w:s,tall:a}=e,i=s+n;if(!a)return Array.from({length:t+1},(h,c)=>[o+i*Pr(c/t*_l),r+i*qo(c/t*_l)]);let m=Array.from({length:t-5},(h,c)=>[o+i*Pr(c/(t-6)*an),r+.04+i*qo(c/(t-6)*an)]),u=r-a-n;return[...m,m.at(-1),[o-i,u],[o-i,u],[o+i,u],[o+i,u],m[0]]}function Rg(e,t,n){let o=zl[t.id],{W:r,H:s,solid:a,stock:i}=X2(e,t),m=-gc,u=0;o.planks.forEach((x,E)=>{let w=E===o.planks.length-1,S=w?r:u+x,g=.0011*qo(E*2.4+1);i("y",[.004,s],[u,S],[m-g,g],{r:n?.0058:0,id:E+1,edges:[E?qe.dark:qe.wood,w?qe.wood:qe.dark],rows:4}),u=S});for(let[x,E]of o.straps.entries()){i("a",[.046,r-.046],[E-o.ledge,E+o.ledge],[m-.03,m+.001],{r:n?.009:0,id:8+x,rows:4});let w=[[0,.01806],[.012,.02494],[.04,.02451],[.08,.02107],[.128,.01591],[.162,.01075],[.172,.00903],[.18,.01161],[.1888,.01935],[.1984,.02451],[.2088,.02236],[.2192,.01419],[.2288,.005332],[.2336,688e-6]],S=n?w:w.filter((g,y)=>[0,1,4,6,9,11,13].includes(y));if(e.id=20+x,a([.11,E,-.002],()=>{for(let g=0;g<(n?4:1);g++)e.net(S.length-1,1,(y,b,_,p)=>{let[z,M]=S[p],k=Na(.0042,M*.45),T=.0062-.0016*z/.23,H=n?[[-M,-.002],[-M+k,T],[0,T+(z>.176?.0036:.0012)],[M-k,T],[M,-.002]][g+_]:[_?M:-M,.005];e.put([z,E+H[0],H[1]],z,H[0],qe.iron)})}),a([0,E,0],()=>e.turned([0,E,0],[0,1,0],n?[[-.071,0],[-.065,.0105],[-.057,.007],[-.055,.0128],[-.019,.0128],[-.019,.0116],[.019,.0116],[.019,.0128],[.055,.0128],[.057,.007],[.065,.0105],[.071,0]]:[[-.066,0],[-.066,.012],[.066,.012],[.066,0]],qe.iron,n?8:5)),n)for(let g of[.046,.118])a([g,E,.004],()=>e.turned([g,E,.004],[0,0,1],[[0,.0088],[.0048,.007],[.007,0]],qe.iron,7));if(n)for(let g=0;g<5;g++){let y=.105+g*(r-.21)/4;a([y,E,m-.029],()=>e.turned([y,E,m-.029],[0,0,-1],[[0,.008],[.0046,0]],qe.iron,6))}}let{light:h}=o,c=n?h.tall?30:28:14;for(let[x,E]of[[.001,1],[m-.001,-1]]){e.id=30+E;let w=n?[[0,0],[0,.0175],[.005,.0228],[.0115,.0232],[.0185,.0155],[.026,.0133],[.0315,0]]:[[0,0],[.004,.022],[.022,.02],[.0315,0]],S=0,g=w.map(([p])=>U2(h,c,p));a([h.a,h.y,x],()=>e.net(w.length-1,g[0].length-1,(p,z,M,k)=>{M||(S=k?S+G2(w[k][0]-w[k-1][0],w[k][1]-w[k-1][1]):0),e.put([...g[k][M],x+E*w[k][1]],p*(h.tall?1.05:.75),S,qe.turned)}));let y=U2(h,c,.001),b=x+E*.003;a([h.a,h.y,x-E*.02],()=>{let p=e.put([h.a,h.y,b],0,0,qe.pane),z=y.map(([M,k])=>e.put([M,k,b],M-h.a,k-h.y,qe.pane));for(let M=1;M<z.length;M++)e.index.push(p,z[M-1],z[M])});let _=(p,z,M)=>i(p,z,[M-.0055,M+.0055],E>0?[b-.002,b+.0105]:[b-.0105,b+.002],{r:n?.003:0,id:40,kind:qe.turned,rows:1,ends:!1});h.tall?(_("y",[h.y-h.tall,h.y+.04+h.w],h.a),_("a",[h.a-h.w,h.a+h.w],h.y+.012)):(_("y",[h.y-h.w,h.y+h.w],h.a),_("a",[h.a-h.w,h.a+h.w],h.y))}let[d,l]=o.hand;for(let[x,E]of[[.001,1],[m-.001,-1]]){e.id=50;let w=(S,g)=>1+(g<.45?(o.ring?.115:.05)*Pr((o.ring?4:6)*S):0);if(a([d,l,x],()=>e.turned([d,l,x],[0,0,E],n?[[0,.046],[.0034,.046],[.0062,.041],[.008,.029],[.0145,.0212],[.0205,.0195]]:[[0,.046],[.006,.04],[.0205,.019]],qe.iron,n?20:8,w)),n){let S=l-.118;a([d,S,x],()=>e.turned([d,S,x],[0,0,E],[[0,.026],[.0028,.025],[.004,.021],[.0044,0]],qe.iron,18,g=>1/G2(Pr(g)/.62,qo(g)/1.25)*1)),a([d,S,x],()=>e.turned([d,S+.006,x+E*.0046],[0,0,E],[[0,.0058],[2e-4,0]],qe.dark,10)),a([d,S,x],()=>e.net(1,1,(g,y)=>e.put([d+(g-.5)*(.004+.004*(1-y)),S-.013+y*.018,x+E*.0048],0,0,qe.dark)))}if(e.id=50+$2,a([d,l,x+E*.019],()=>e.turned([d,l,x+E*.019],[0,0,E],n?[[0,.0165],[.006,.0165],[.0085,.0145],[.0165,.0162],[.0245,.013],[.028,0]]:[[0,.016],[.026,.012],[.028,0]],qe.iron,n?12:6)),o.ring){let g=n?20:10,y=Array.from({length:g+1},(b,_)=>{let p=_/g*_l+an/2;return[d+.046*Pr(p),l-.046+.006+.046*qo(p),x+E*(.03-.012*(1-qo(p)))]});a([d,l-.046,x+E*.03],()=>e.cord(y,b=>.0056+.0026*qo(an*b)**4,qe.iron,n?6:4,null,[0,0,1]))}else{let S=n?15:6,g=Array.from({length:S+1},(y,b)=>{let _=b/S,p=m0(0,_-.8)/.2;return[d-.15*Na(_/.8,1)-.013*qo(p*an*.9),l+.01*qo(_*an)-.005*_-.016*(1-Pr(p*an*.9)),x+E*(.034+.01*qo(Na(1,_*2.2)*an/2))]});a([d-.07,l,x+E*.04],()=>e.cord(g,y=>y<.001||y>.999?4e-4:.0118-.0052*y+.0022*qo(an*Na(1,y/.8))**2,qe.iron,n?8:5,y=>1+.16*Pr(2*y),[0,0,1]))}}let f=m-.003,v=l+.064;if(i("a",[r-.315,r-.031],[v-.0085,v+.0085],[f-.0085,f],{r:n?.0022:0,id:60+j2,kind:qe.iron,rows:2}),e.id=61,n){a([r-.315,v,m],()=>e.turned([r-.305,v,m],[0,0,-1],[[0,.017],[.0125,.017],[.0155,.013],[.0165,0]],qe.iron,12));let x=r-.165;a([x,v+.012,m-.008],()=>e.cord([[x,v-.024,m+.002],[x,v-.024,m-.012],[x,v-.016,m-.0185],[x,v+.032,m-.0185],[x,v+.04,m-.012],[x,v+.04,m+.002]],.0048,qe.iron,6,null,[1,0,0]))}}function Lg(e,t,n){let o=zl[t.id],{W:r,solid:s,stock:a}=X2(e,t),i=-gc,m=o.hand[1]+.064;a("a",[-.055,r+.055],[-.052,-.0015],[-.118,t.side>0?.03:.034],{r:n?.008:.004,id:70,kind:qe.sill,rows:n?16:6,dip:n?.0085:.006}),n&&(e.id=71,a("y",[m-.038,m+.034],[r-.0275,r-.024],[i-.036,i-.004],{r:.001,id:71,kind:qe.iron,rows:1}),a("y",[m-.02,m-.009],[r-.04,r-.026],[i-.03,i-.003],{r:.002,id:71,kind:qe.iron,rows:1}),s([r-.038,m,i-.016],()=>e.cord([[r-.036,m-.014,i-.016],[r-.043,m-.008,i-.016],[r-.046,m+.006,i-.016]],h=>.0045-.0015*h,qe.iron,5,null,[0,0,1])));let u=ns[t.id];e.shift=h=>h,jf(e,u,t.side,n)}function Y2(e,t,n){let o=la();t(o,e,!0);let r=o.index.length;t(o,e,!1);let s=o.geometry(),a=s.index.array,i=new we(a.slice(0,r),1),m=new we(a.slice(r),1);return s.setIndex(i),s.computeBoundingBox(),s.computeBoundingSphere(),{geometry:s,lod:{near:i,far:null,on:"near",fine:[{error:n,index:m}]}}}var Hg=e=>Y2(e,Rg,.006),Bg=e=>Y2(e,Lg,.006),Dg=`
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
${Kf}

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

`;function V2(e,t,n,o){let r=zl[e.id],[s,a]=K2(e),i=ns[e.id],m=(l,f,v,x)=>({value:new lt(l,f,v,x)}),u=new ft({name:n?"door "+e.id+" still":e.paint}),h={uDoorAt:m(e.x[0],e.y[0],e.hinge[1],e.side),uDoorSize:{value:new ke(s,a)},uDoorLight:m(r.light.a,r.light.y,r.light.w,r.light.tall),uDoorHand:m(...r.hand,r.ring?1:0,r.ledge),uDoorStraps:{value:new ke(...r.straps)},uDoorPale:{value:new X(...r.pale)},uDoorDeep:{value:new X(...r.deep)},uDoorLamp:{value:new X(i.x,i.y,i.z)},uDoorMoves:o};u.onBeforeCompile=l=>{Object.assign(l.uniforms,h,{uWoodTile:dt}),l.vertexShader=`attribute vec3 made; attribute float own; uniform vec4 uDoorAt; uniform vec2 uDoorSize; uniform vec4 uDoorHand; uniform vec3 uDoorMoves; varying vec4 vDoor; varying vec3 vDoorP, vDoorN, vDoorEye;
vec3 drTurn(vec3 v,float a){ float s=sin(a),c=cos(a); return vec3(c*v.x-s*v.y,s*v.x+c*v.y,v.z); }
`+l.vertexShader.replace("#include <beginnormal_vertex>",`#include <beginnormal_vertex>
      float drPart=own<50.?0.:own<${$2}.?0.:own<${j2}.?1.:2.;
      float drAngle=drPart<.5?0.:drPart<1.5?uDoorMoves.y*(uDoorHand.z>.5?-.95:.50):uDoorMoves.y*.20;
      if(drPart>.5)objectNormal=drTurn(objectNormal,drAngle);`).replace("#include <begin_vertex>",`#include <begin_vertex>
      vDoorP=vec3(position.xy-uDoorAt.xy,(position.z-uDoorAt.z)*uDoorAt.w);
      if(drPart>.5){ vec2 c=uDoorAt.xy+(drPart<1.5?uDoorHand.xy:vec2(uDoorSize.x-.305,uDoorHand.y+.064)); transformed=vec3(c,0.)+drTurn(transformed-vec3(c,0.),drAngle); }
      vDoor=vec4(made,own-drPart*100.); vDoorN=objectNormal;
      vDoorEye=(cameraPosition-(modelMatrix*vec4(transformed,1.)).xyz)*mat3(modelMatrix);`),l.fragmentShader=ua+Zt+Dg+l.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
      float drShine,drLit; vec3 drN=normalize(vDoorN+vec3(0.,0.,1e-5)); drN.z*=uDoorAt.w; vec3 drE=normalize(vDoorEye); drE.z*=uDoorAt.w;
      diffuseColor.rgb=doorPaint(vDoorP,vDoor,drN,drE,length(fwidth(vDoorP)),drShine,drLit);`)},u.customProgramCacheKey=()=>"the doors",t(u);let c=u.onBeforeCompile,d=u.customProgramCacheKey.bind(u);return u.onBeforeCompile=(l,f)=>{c(l,f),l.fragmentShader=l.fragmentShader.replace("#include <opaque_fragment>",`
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
      #include <opaque_fragment>`)},u.customProgramCacheKey=()=>d()+"-doors",Sa(u,.744,"(1.-smoothstep(.02,.20,uDoorMoves.x))"),u}function Z2(e,t,n,o){let r={value:new X},s=Hg(t),a=Bg(t);e.geometry.dispose(),e.geometry=s.geometry,e.material=V2(t,n,!1,r);let i=new Te(a.geometry,V2(t,n,!0,r));i.name="IQ_door_"+t.id;for(let[m,u]of[[e,s.lod],[i,a.lod]])Object.assign(m.userData,{lod:u,houseWarp:!0,keepPainted:!0,basic:m.material,doorMoves:r.value,doorHardware:m!==e}),m.receiveShadow=!0;return e.userData.beside=i,o.add(i),[e,i]}var{sin:Rs,cos:p0,PI:kl,max:Q2,sqrt:Cg}=Math,Ls=2*kl;function ep(e){let t=[],n=e()*Ls,o=(s,a,i)=>{let m=Cg(1-a*a);t.push([m*p0(s),a,m*Rs(s),i])};o(n,.9+.08*e(),.68+.13*e());let r=6+Math.floor(e()*1.99);for(let s=0;s<r;s++)o(n+(s+.7*(e()-.5))/r*Ls,-.02+.32*e(),.8+.18*e());for(let s=0;s<4;s++)o(n+.6+(s+.8*(e()-.5))/4*Ls,.48+.24*e(),.77+.11*e());for(let s=0;s<2;s++)o(e()*Ls,.05+.8*e(),.9+.06*e());return t}function Pg(e,t,n,o,r=15){let s=0,a=0,i=0;for(let[m,u,h,c]of e){let d=Q2(0,(m*t+u*n+h*o)/c);s+=d**r,d>a?(i=a,a=d):d>i&&(i=d)}return[s**(-1/r),Q2(0,1-(a-i)/a/.1)]}var J2=-.06;function tp(e,t,n,o,r,s){let a=(u,h,c)=>{let d=p0(h)*p0(u),l=Rs(h),f=p0(h)*Rs(u),[v,x]=Pg(e,d,l,f),E=1+.012*Rs(9*d+5*l+e[0][3]*40)*Rs(7*f-8*l+e[1][3]*50);r(d*v*E,l*v*E,f*v*E,x,c)};for(let u=0;u<n;u++)for(let h=0;h<t;h++)a((h+u%2*.5)/t*Ls,J2+(kl/2-J2)*u/n,u);a(0,kl/2,n);for(let u=0;u+1<n;u++)for(let h=0;h<t;h++){let c=(h+1)%t,d=o+u*t;u%2?s.push(d+h,d+t+h,d+t+c,d+h,d+t+c,d+c):s.push(d+h,d+t+h,d+c,d+c,d+t+h,d+t+c)}let i=o+(n-1)*t,m=o+n*t;for(let u=0;u<t;u++)s.push(i+u,m,i+(u+1)%t)}var op=`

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

  float sun = dot(n, vec3(.840, .242, .485)) + .46 * max(n.y, 0.), L = sun + mix(.26, .62, small) * (h - .5) + .10 * (cloud - .5) + .20 * small + .22 * (fh - .5) * some, w = .035 + 1.6 * (1. - held) * .2;
  float lit = smoothstep(.27 - w, .27 + w, L), high = smoothstep(.74 - w, .74 + w, L), low = 1. - smoothstep(-.10 - w, -.10 + w, L);
  vec3 c = body * mix(mix(vec3(.850, .815, .830), vec3(.960, .930, .930), small), vec3(1.12, 1.08, 1.0), lit); c *= mix(vec3(1.), vec3(.780, .790, .910), low * (1. - .5 * small)); c *= mix(vec3(1.), vec3(1.200, 1.170, 1.080), high);
  c *= 1. + held * (.17 - .06 * small) * (cragPick(dab.xy, over, 5.7) - .5);
  c *= 1. + fheld * (.10 + .16 * some) * (cragPick(fdab.xy, fover, 7.9) - .5); c = mix(c, c * mix(vec3(.90, .96, 1.10), vec3(1.10, 1.0, .88), cragSome(fdab.xy, fover, 5.3, .5)), .75 * fheld * cragSome(fdab.xy, fover, 11.9, .62));
  c *= 1. + .20 * hair * close;

  float grain = 1. - smoothstep(.0011, .0026, px); if (grain > 0.) { float g1 = wsNoise(q * 118. + 3.), g2 = wsNoise(q * 260. + 17.); c = mix(c, c * vec3(.72, .68, .70), .75 * grain * (smoothstep(.785, .815, g1) + smoothstep(.83, .86, g2))); c = mix(c, c * vec3(1.24, 1.22, 1.18), .8 * grain * smoothstep(.215, .185, g1)); }

  float along = dot(q, normalize(vec3(sin(id * 2.3), .55, cos(id * 3.1)))) - id * .37 + .030 * (cloud - .5) + .005 * (wsNoise(q * 31.) - .5), vein_ = abs(mod(along, .19) - .095), wide = .0030 * smoothstep(.32, .52, wsNoise(q * 14. + 3.)), has = fract(m.x * 11.7);
  float vein = near * (1. - small) * (1. - smoothstep(wide, wide + .0006 + .7 * px, vein_)) * step(.0004, wide); c = mix(c, mix(vec3(.560, .560, .600), vec3(.880, .820, .700), lit), .80 * vein * step(.66, has)); c *= 1. - .48 * vein * step(has, .30);

  float worn_ = near * smoothstep(.62 - w, .62 + w, m.z + .7 * (cragPick(dab.xy, over, 3.3) - .5)) * smoothstep(-.1, .2, n.y); c = mix(c, mix(vec3(.500, .500, .550), vec3(.930, .840, .690), lit), .42 * worn_);

  float moss = step(.62, fract(m.x * 3.7)) * (1. - small) * smoothstep(.55, .65 + .2 * (1. - held), .24 * cragPick(dab.xy, over, 13.7) + .30 * cragPick(fdab.xy, fover, 13.7) + .50 * wsNoise(q * 11.) - 1.2 * foot + .10 + .22 * (1. - smoothstep(.015, .055, dry))) * smoothstep(.03, .05, dry); c = mix(c, mix(vec3(.150, .190, .070), vec3(.340, .370, .120), lit) * (.72 + .56 * cragPick(fdab.xy, fover, 4.1)), .88 * moss);

  float crust = near * (1. - small) * smoothstep(.04, .06, dry) * smoothstep(.76, .84, .55 * cragPick(fdab.xy, fover, 23.1) + .60 * wsNoise(q * 15. + 40.)); c = mix(c, mix(vec3(.560, .580, .450), vec3(.690, .500, .220), step(.62, wsNoise(q * 7. + 5.))) * mix(.80, 1.12, lit), .62 * crust * fheld);

  float k = .0006 + .7 * px, edge = dry - .012 * (cloud - .5) - .006 * (wsNoise(q * 30.) - .5), wet = 1. - smoothstep(.013 - k, .013 + k, edge); c *= 1. + .13 * (1. - wet) * (1. - smoothstep(.020 - k, .020 + k, edge)) * near;
  c = mix(c, c * mix(vec3(.66, .68, .70), vec3(.90, .90, .88), small), wet);
  float ring = .0030 * smoothstep(.46, .66, wsNoise(vec3(q.xz * 17., id))); c = mix(c, vec3(.860, .855, .800), .80 * near * step(.0004, ring) * (1. - smoothstep(ring, ring + k, abs(dry - .003))));

  float back = (1. - lit) * (1. - wet) * (1. - smoothstep(.24 * m.y - k * 3., .24 * m.y + k * 3. + .004, foot + .05 * m.y * (h - .5))); c += vec3(.075, .056, .034) * back + vec3(.018, .026, .030) * (1. - lit) * (1. - smoothstep(.0, .12, dry));

  return c * mix(.55, 1., smoothstep(-.002, mix(.016, .20 * m.y, small) + px, foot + .008 * (cloud - .5) * (1. - small)));
}

vec3 cragHollow(vec3 p, float t, float lee, float dry) {
  float px = max(length(fwidth(p.xz)), .00005), k = clamp(12. * px, .02, .3), reach = mix(.13, .66, smoothstep(.0, .55, lee)) * smoothstep(-.0005, .0070, dry), uneven = .62 * (wsNoise(vec3(p.xz * 6.5, 21.)) - .5), wave = uneven + .26 * (wsNoise(vec3(p.xz * 19., 2.)) - .5) + .16 * (wsNoise(vec3(p.xz * 61., 5.)) - .5);
  if (dry < -.003 || px > .012) discard;
  float pull = wsNoise(vec3(p.x * 34. + p.z * 21., p.z * 9. - p.x * 15., 3.)); vec3 c = mix(vec3(.400, .270, .165), vec3(.445, .305, .180), smoothstep(.46, .54, pull));
  bool past = t + .7 * wave > reach; c = mix(vec3(.215, .145, .100), c, smoothstep(.17 * reach - k, .17 * reach + k, t + .3 * wave));
  float torn = wsNoise(vec3(p.xz * 27., 9.)), line = .20 * smoothstep(.47, .66, torn) * (.5 + wsNoise(vec3(p.xz * 83., 4.))), foam = step(.02, line) * (1. - smoothstep(line - k, line + k, abs(t - .20 + .4 * (wave - uneven)))) * (1. - smoothstep(.0012, .0022, dry));
  if ((past || dry < .0004) && foam < .5) discard; c = mix(c, vec3(.880, .870, .800), .9 * foam);
  return c;
}
`;var{sin:Wr,cos:Nr,PI:Wg,hypot:sn,abs:Tl,max:np}=Math,Ao=2*Wg,io=[10,-1],Oa={near:620,far:1e3,last:88,big:96},ap=[[10.75,15.08,3.3],[-8.9,-18.1,2.6]],rp=9,Ng=8,Vt=28;function Og(e,t){if(ap.some(([r,s,a])=>sn(e-r,t-s)<a))return 0;let n=e-Ze.centre[0],o=t-Ze.centre[1];return Tl(n*Ze.axis[0]+o*Ze.axis[1])<3.4&&Tl(o*Ze.axis[0]-n*Ze.axis[1])<.95?0:1}function sp(e,t,n=()=>!1,o=!1,r=null){let s=7610,a=()=>{s=s+1831565813|0;let z=Math.imul(s^s>>>15,1|s);return z=z+Math.imul(z^z>>>7,61|z)^z,((z^z>>>14)>>>0)/4294967296},i=[],m=[],u=[],h=[],c=[],d=[],l=(z,M)=>{let k=e(z,M);return k??null},f=0,v=0;function x(z,M,k,T,H=.72,P=!1,R=!1){let C=l(z,M),L=a()*.3,A=.62+.28*a(),D=.56+.34*a(),B=(f*.618034+.21)%1,W=ep(a);if(C===null||C<t-.34||C>t+.3||n(z,M,k)||!R&&!Og(z,M)||d.some(([ee,re,ce])=>sn(z-ee,M-re)<H*(k+ce)))return!1;if(d.push([z,M,k]),P)return f++,!0;let q=k>.115,N=k>.06,Y=q?o?26:34:N?o?12:22:o||k<.022?8:12,j=q?o?7:11:N?o?5:7:o||k<.022?3:5,$=Nr(T),ne=Wr(T),K=i.length/3,oe=k>.13&&!R?new Array(Vt).fill(0):null;if(tp(W,Y,j,K,(ee,re,ce,ae)=>{let te=k*ee,I=k*A*ce,Z=z+$*te-ne*I,F=M+ne*te+$*I,O=C-(R?.3:.24)*k+k*D*(re+L*ee*.5);if(i.push(Z,O,F),oe){let V=Math.round((Math.atan2(F-M,Z-z)/Ao+1)*Vt)%Vt;oe[V]=Math.max(oe[V],sn(Z-z,F-M))}m.push(k),u.push(B,ae),h.push(O-(l(Z,F)??C))},c),oe){let ee=i.length/3;for(let re=0;re<Vt;re++)oe[re]||(oe[re]=(oe[(re+Vt-1)%Vt]+oe[(re+1)%Vt])/2||k*.8);for(let re=0;re<4;re++)for(let ce=0;ce<Vt;ce++){let ae=ce/Vt*Ao,te=[-.6,0,.5,1][re],I=np(0,-(Nr(ae)*.866+Wr(ae)*.5)),Z=oe[ce]*(re?.96:.66)+np(0,te)*(.022+.1*k+.42*k*I),F=z+Nr(ae)*Z,O=M+Wr(ae)*Z,V=l(F,O)??C;i.push(F,V+.0045,O),m.push(k),u.push(-1-B,te),h.push(I)}for(let re=0;re<3;re++)for(let ce=0;ce<Vt;ce++){let ae=ee+re*Vt+ce,te=ee+re*Vt+(ce+1)%Vt;c.push(ae,te,ae+Vt,te,te+Vt,ae+Vt)}}return f++,q&&v++,!0}let E=z=>{let M=Nr(z),k=Wr(z),T=12,H=12;for(;H<60;){let P=l(io[0]+M*H,io[1]+k*H);if(P===null||P<t)break;T=H,H+=.4}if(H>=60)return null;for(let P=0;P<9;P++){let R=(T+H)/2,C=l(io[0]+M*R,io[1]+k*R);C!==null&&C>=t?T=R:H=R}return[io[0]+M*T,io[1]+k*T]},w=r?[-1,1].map(z=>Math.atan2(r.z+z*3.1-io[1],r.x+1.4-io[0])):[],S=z=>w.slice(0,2).some(M=>Tl(Math.atan2(Wr(z-M),Nr(z-M)))<.26);for(let z=0;z<rp;z++){let M=(z+.5+.62*(a()-.5))/rp*Ao;(!r||!S(M))&&w.push(M)}for(let z of w){let M=E(z),k=E(z+.015);if(!M||!k)continue;let T=sn(k[0]-M[0],k[1]-M[1])||1,H=[(k[0]-M[0])/T,(k[1]-M[1])/T],P=[H[1],-H[0]],R=Math.atan2(H[1],H[0]),C=(B,W)=>[M[0]+H[0]*B+P[0]*W,M[1]+H[1]*B+P[1]*W],L=.135+.055*a(),A=a()<.5?-1:1,D=-.2+.2*a();if(x(...C(0,D),L,R+.8*(a()-.5))){x(...C(A*L*(1.34+.3*a()),D+.02+.16*a()),L*(.62+.22*a()),R+1.4*(a()-.5)),x(...C(-A*L*(1.2+.4*a()),D+.12+.18*a()),L*(.4+.2*a()),a()*Ao),a()<.75&&x(...C(A*L*(1.9+.8*a()),.1+.4*a()),L*(.38+.22*a()),a()*Ao),a()<.6&&x(...C(-A*L*(2.6+1.6*a()),.28+.5*a()),L*(.45+.25*a()),a()*Ao);for(let B=0;B<4;B++){let W=(a()+a()+a()-1.5)*1.5;x(...C(W,.02+.6*a()),.022+.042*a()*a()+.012*a(),a()*Ao,.9,o&&B%2>0)}}}let g=0;for(let[z,M,k]of d.filter(([,,T])=>T>.13))for(let T=0;T<Ng;T++){let H=a()*Ao,P=k*(.86+.75*a()),R=.009+.012*a(),C=z+Nr(H)*P,L=M+Wr(H)*P,A=a()*Ao,D=f,B=o&&T%2>0;x(C,L,R,A,.3,B)&&(d.pop(),f=D,B||g++)}{let z=d.length?w.map(M=>Math.atan2(Wr(M),Nr(M))).sort((M,k)=>M-k):[];z.forEach((M,k)=>{let T=z[k+1]??z[0]+Ao,H=E(M),P=E(T),R=E((M+T)/2);if(!H||!P||!R||sn(H[0]-R[0],H[1]-R[1])+sn(P[0]-R[0],P[1]-R[1])<11)return;let C=(W,q,N,Y)=>{let j=M+(T-M)*W,$=E(j),ne=E(j+.015),K=a()*Ao;if(!$||!ne||S(j))return!1;let oe=sn(ne[0]-$[0],ne[1]-$[1])||1;return x($[0]+(ne[1]-$[1])/oe*N,$[1]-(ne[0]-$[0])/oe*N,q,K,Y)},L=.5+.12*(a()-.5),A=.078+.034*a(),D=-.16+.16*a(),B=A/sn(H[0]-P[0],H[1]-P[1]);C(L,A,D,.72),C(L+1.5*B,A*(.52+.2*a()),D+.05,.72),C(L-1.3*B,A*(.34+.16*a()),D+.1+.1*a(),.72);for(let W of[.24])C(W+.08*(a()-.5),.04+.03*a(),-.18+.3*a(),1)})}let y=(z,M)=>d.filter(([k,T])=>sn(z-k,M-T)<4),b=(z,M)=>y(z,M).length<13&&y(z,M).every(([k,T])=>y(k,T).length<14);for(let[z,M]of ap){let k=Math.atan2(M-io[1],z-io[0]);for(let T=0;T<6;T++){let H=T%3?1:-1,P=H*(.75+1.7*a()*a()),R=E(k+P/20),C=.026+.03*a(),L=-.16+.46*a(),A=a()*Ao;if(R){let D=sn(R[0]-io[0],R[1]-io[1]),B=R[0]+(R[0]-io[0])/D*L,W=R[1]+(R[1]-io[1])/D*L;b(B,W)&&x(B,W,C,A,1.1,o&&T%2>0,!0)}}}let _=new We;for(let[z,M,k]of[["position",i,3],["girth",m,1],["worn",u,2],["foot",h,1]])_.setAttribute(z,new Oe(M,k));_.setIndex(c),_.computeVertexNormals();let p=new Te(_,new ft);return p.name="shore_stones",p.userData.stones=f,p.userData.boulders=v,p.userData.grit=g,p.userData.lain=d,Fg(p.material,t),p}function Fg(e,t){e.customProgramCacheKey=()=>"crag-hollow",e.onBeforeCompile=n=>{n.vertexShader=`attribute float girth, foot; attribute vec2 worn; varying vec4 vCrag; varying vec3 vCragAt, vCragN;
`+n.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
      vCrag = vec4(worn.x, girth, worn.y, foot); vCragAt = position; vCragN = normal;
      { float away = distance(position, cameraPosition), last = mix(${(Oa.far/Oa.last).toFixed(2)}, ${(Oa.far/Oa.big).toFixed(2)}, smoothstep(.10, .20, girth)); transformed.y -= (girth * 1.1 + .03) * smoothstep(${Oa.near}., ${Oa.far}., away * max(1. / girth, last)); }`),n.fragmentShader=`varying vec4 vCrag; varying vec3 vCragAt, vCragN;
`+ku+op+n.fragmentShader.replace("#include <color_fragment>",`
      if (vCrag.x < -.5) diffuseColor.rgb = cragHollow(vCragAt, vCrag.z, vCrag.w, vCragAt.y - .0045 - (${t.toFixed(4)})); else
      diffuseColor.rgb = cragPaint(vCragAt, normalize(mix(normalize(vCragN), normalize(cross(dFdx(vCragAt), dFdy(vCragAt))), mix(.62, .92, smoothstep(.05, .10, vCrag.y)))), vCrag.xyz, vCragAt.y - (${t.toFixed(4)}), vCrag.w);`)}}function Hs(e){let t=Object.entries(e.attributes),n=e.attributes.position?.count||0;if(e.index||n<6||e.groups.length||Object.keys(e.morphAttributes).length||t.some(([,u])=>u.isInterleavedBufferAttribute||u.isInstancedBufferAttribute||u.isGLBufferAttribute||!u.array||u.count!==n))return e;let o=t.map(([,u])=>({bytes:new Uint8Array(u.array.buffer,u.array.byteOffset,u.array.byteLength),size:u.itemSize*u.array.BYTES_PER_ELEMENT})),r=new Int32Array(2**Math.ceil(Math.log2(n*2))).fill(-1),s=r.length-1,a=new(n>65535?Uint32Array:Uint16Array)(n),i=[],m=(u,h)=>{for(let{bytes:c,size:d}of o)for(let l=0,f=u*d,v=h*d;l<d;l++)if(c[f+l]!==c[v+l])return!1;return!0};for(let u=0;u<n;u++){let h=2166136261;for(let{bytes:d,size:l}of o)for(let f=u*l,v=f+l;f<v;f++)h=Math.imul(h^d[f],16777619);let c=(h^h>>>15)&s;for(;r[c]>=0&&!m(u,i[r[c]]);)c=c+1&s;r[c]<0&&(r[c]=i.length,i.push(u)),a[u]=r[c]}if(i.length>n*.9)return e;for(let[u,h]of t){let c=new h.array.constructor(i.length*h.itemSize);i.forEach((d,l)=>c.set(h.array.subarray(d*h.itemSize,(d+1)*h.itemSize),l*h.itemSize)),e.setAttribute(u,new we(c,h.itemSize,h.normalized))}return e.setIndex(new we(a,1)),e}function Al(e,t){let n=new We;for(let[o,r]of Object.entries(e.attributes)){let s=r.itemSize,a=new r.array.constructor(t.length*3*s);t.forEach((i,m)=>a.set(r.array.subarray(i*s,(i+3)*s),m*3*s)),n.setAttribute(o,new we(a,s,r.normalized))}return n}function ip(e,t,n,o){let r=new Te(t,n);r.name=o,r.castShadow=e.castShadow,r.receiveShadow=e.receiveShadow,r.userData={...e.userData},r.position.copy(e.position),r.quaternion.copy(e.quaternion),r.scale.copy(e.scale),e.parent.add(r)}function cp({planks:e,house:t,slab:n,light:o,rear:r}){e.updateWorldMatrix(!0,!1);let s=t.matrixWorld.clone().invert().multiply(e.matrixWorld),a=new X;i(),r&&m(),Hs(e.geometry);function i(){let u=e.geometry.index?e.geometry.toNonIndexed():e.geometry.clone(),h=u.attributes.position,c=[],d=-1e9,l=1e9;for(let E=0;E<h.count;E+=3){if([0,1,2].every(g=>(a.fromBufferAttribute(h,E+g).applyMatrix4(s),Tc.old(a.x,a.y,a.z))))continue;let w=0,S=0;for(let g=0;g<3;g++)a.fromBufferAttribute(h,E+g).applyMatrix4(s),w+=a.x/3,S+=a.z/3;if(!(w>1.3&&w<3.16&&S>.62&&S<1.56)){c.push(E);continue}for(let g=0;g<3;g++)a.fromBufferAttribute(h,E+g).applyMatrix4(e.matrixWorld),d=Math.max(d,a.y),l=Math.min(l,a.y)}if(d<=-1e8)return;e.geometry.dispose(),e.geometry=Al(u,c),l-=.23;let f=d-l,v=n2(n.w,f,n.d);v.applyMatrix4(new _e().makeBasis(n.x,new X(0,1,0),n.z).setPosition(n.at.x,l+f/2,n.at.z)),v.applyMatrix4(e.matrixWorld.clone().invert());let x=e.material.clone();o(x),r2(x),ip(e,v,x,"IQ_door_step_stone")}function m(){let u=e.geometry.index?e.geometry.toNonIndexed():e.geometry,h=u.attributes.position,c=[],d=[];for(let x=0;x<h.count;x+=3){let E=0,w=0,S=0,g=1e9;for(let b=0;b<3;b++)a.fromBufferAttribute(h,x+b).applyMatrix4(s),E+=a.x/3,w+=a.y/3,S+=a.z/3,g=Math.min(g,a.y);(E>r.x[0]-.08&&E<r.x[1]+.08&&S>r.hinge[1]-.105&&S<r.hinge[1]+.035&&g>r.y[0]-.025&&w>r.y[0]+.01?d:c).push(x)}if(!d.length)return;let l=Al(u,c),f=Al(u,d);for(let x of[l,f])x.computeBoundingSphere(),x.computeBoundingBox();u!==e.geometry&&u.dispose(),e.geometry.dispose(),e.geometry=l;let v=e.material.clone();v.onBeforeCompile=e.material.onBeforeCompile,v.customProgramCacheKey=e.material.customProgramCacheKey,v.color.multiply(new Ne(...r.tint)),v.name=e.material.name+"_frame",ip(e,f,v,"IQ_rear_door_frame"),Hs(f)}}function lp(e,t){let n=e.index,o=e.attributes.position;if(!n)return 0;let r=new Map,s=[],a=new Int32Array(o.count);for(let S=0;S<o.count;S++){let g=[o.getX(S),o.getY(S),o.getZ(S)],y=g.map(b=>Math.round(b*1e4)).join();r.has(y)||(r.set(y,s.length),s.push(g)),a[S]=r.get(y)}let i=s.length,m=(S,g)=>S<g?S*i+g:g*i+S,u=new Map;for(let S=0;S<n.count;S+=3)for(let g=0;g<3;g++){let y=a[n.getX(S+g)],b=a[n.getX(S+(g+1)%3)];y!==b&&u.set(m(y,b),(u.get(m(y,b))||0)+1)}let h=[...u].filter(([,S])=>S===1).map(([S])=>[Math.floor(S/i),S%i]),c=[...new Set(h.flat())],d=new Map;for(let[S,g]of h){let y=s[S],b=s[g].map((z,M)=>z-y[M]),_=Math.hypot(...b);if(_<2*.004)continue;let p=[];for(let z of c){let M=[s[z][0]-y[0],s[z][1]-y[1],s[z][2]-y[2]],k=(M[0]*b[0]+M[1]*b[1]+M[2]*b[2])/_/_;k*_<.004||(1-k)*_<.004||Math.hypot(M[0]-k*b[0],M[1]-k*b[1],M[2]-k*b[2])<.001&&p.push(z)}p.length&&d.set(m(S,g),p)}if(!d.size)return 0;let l=[],f=[...a],v=[],x=S=>s[f[S]],E=S=>{for(let g=0;g<3;g++){let y=S[g],b=S[(g+1)%3],_=S[(g+2)%3],p=x(y),z=x(b),M=d.get(m(f[y],f[b]))||d.get(S.cut?.[g]);if(!M)continue;let k=z.map((W,q)=>W-p[q]),T=k[0]**2+k[1]**2+k[2]**2,H=W=>((s[W][0]-p[0])*k[0]+(s[W][1]-p[1])*k[1]+(s[W][2]-p[2])*k[2])/T,P=M.map(W=>[H(W),W]).filter(([W])=>W>1e-4&&W<1-1e-4).sort((W,q)=>W[0]-q[0]);if(!P.length)continue;let[R,C]=P[P.length>>1],L=o.count+l.length,A=S.cut?.[g]??m(f[y],f[b]);l.push([y,b,R]),f.push(C);let D=[y,L,_],B=[L,b,_];D.cut=[A,void 0,S.cut?.[(g+2)%3]],B.cut=[A,S.cut?.[(g+1)%3],void 0],E(D),E(B);return}v.push(S[0],S[1],S[2])};for(let S=0;S<n.count;S+=3)E([n.getX(S),n.getX(S+1),n.getX(S+2)]);let w=o.count+l.length;for(let[S,g]of Object.entries(e.attributes)){let y=g.itemSize,b=new t(new g.array.constructor(w*y),y,g.normalized);for(let _=0;_<o.count;_++)for(let p=0;p<y;p++)b.setComponent(_,p,g.getComponent(_,p));l.forEach(([_,p,z],M)=>{let k=o.count+M;for(let T=0;T<y;T++)b.setComponent(k,T,S==="position"?s[f[k]][T]:b.getComponent(_,T)*(1-z)+b.getComponent(p,T)*z)}),e.setAttribute(S,b)}return e.setIndex(new t(new(w>65535?Uint32Array:Uint16Array)(v),1)),l.length}function fp(e){let t=e.index,n=e.attributes.position;if(!t)return 0;let o=new Map,r=Int32Array.from({length:n.count},(h,c)=>c),s=h=>{for(;r[h]!==h;)h=r[h]=r[r[h]];return h};for(let h=0;h<n.count;h++){let c=[n.getX(h),n.getY(h),n.getZ(h)].map(d=>Math.round(d*1e3)).join();o.has(c)?r[s(h)]=s(o.get(c)):o.set(c,h)}for(let h=0;h<t.count;h+=3){let c=s(t.getX(h));r[s(t.getX(h+1))]=c,r[s(t.getX(h+2))]=c}let a=new Map;for(let h=0;h<t.count;h+=3){let c=s(t.getX(h)),d=a.get(c)||a.set(c,{n:0,lo:[1e9,1e9,1e9],hi:[-1e9,-1e9,-1e9]}).get(c);d.n++;for(let l=0;l<3;l++){let f=t.getX(h+l);[n.getX(f),n.getY(f),n.getZ(f)].forEach((v,x)=>{d.lo[x]=Math.min(d.lo[x],v),d.hi[x]=Math.max(d.hi[x],v)})}}let i=h=>{let c=a.get(h),[d,l,f]=c.hi.map((v,x)=>v-c.lo[x]);return c.n<=24&&d<.4&&f<.4&&d>.1&&f>.1&&l>4},m=[];for(let h=0;h<t.count;h+=3)i(s(t.getX(h)))||m.push(t.getX(h),t.getX(h+1),t.getX(h+2));let u=(t.count-m.length)/3;return u&&e.setIndex(new t.constructor(new t.array.constructor(m),1)),u}var up={waterLevel:.02,polygon:[[-7.987894694399442,-22.549935341269553],[-7.9771248615490435,-22.70002537855673],[-7.956132778892359,-22.841797932956577],[-7.9154523742137695,-22.997999377431473],[-7.867172068752532,-23.131831141397704],[-7.828849046631001,-23.2164294842829],[-7.75160247476648,-23.35458339250706],[-7.641948295944461,-23.51343848504676],[-7.514208167223112,-23.64982440836896],[-7.336780399498208,-23.79168626844341],[-7.107035874805265,-23.949429633356683],[-7.078409245022858,-23.94180337429376],[-6.99611732992006,-23.680307416175722],[-6.972159842021256,-23.593489317509714],[-6.940715121485183,-23.44358450252468],[-6.92589407647665,-23.26455149443727],[-6.929736836264584,-23.168526754231056],[-6.942886506066648,-23.032273676371776],[-6.973367385879903,-22.868357359752338],[-7.001719549127445,-22.77114103295838],[-7.043137963754038,-22.65590984496234],[-7.0871245666938485,-22.557976906402487],[-7.173073877334716,-22.406881644748765],[-7.240863331073182,-22.306325083134613],[-7.3325329328049635,-22.195155241179748],[-7.388805444456387,-22.138347527698798],[-7.519572131189774,-22.02806122001669],[-7.8229065805350695,-21.796120778863962],[-7.845394800355291,-21.80435338801289],[-7.94134316677993,-22.177827766216243],[-7.9742718719461765,-22.335138472207138],[-7.987497899897865,-22.462030493944205]],center:[-7.456798273348511,-22.890403912711033]};var Rl={center:[-1.7501424551010132,3.8930039405822754,-4.386573791503906],lit_srgb:[231,212,193],shade_srgb:[65,69,61],source_median_srgb:[241,236,227],changed_foot_faces:[0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31,32,33,34,35,36,37,38,39,40,41,42,43,44,45,46,47,48,49,50,51,52,53,54,55,56,57,58,59,60,61,62,63,64,65,66,67,68,69,70,71,72,73,74,75,76,77,78,79,80,81,82,83,84,85,86,87,88,89,90,91,92,93,94,95,96,97,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,114,115,116,117,118,119,120,121,122,123,124,125,126,127,128,129,130,131,132,133,134,135,136,137,138,139,140,141,142,143,144,145,146,147,148,149,150,151,152,153,154,155,156,157,158,159,160,161,162,163,164,165,166,167,168,169,2908,2909,2910,2911,2912,2913,2914,2915,2916,2917,2918,2919,2920,2921,2922,2923,2924,2925,2926,2927,2928,2929,2930,2931,2932,2933,2934,2935,2936,2937,2938,2939,2940,4063,4067,4068,4072,4073,4077,4223,4224,4225,4226,4227,4229,4230,4231,4234,4235,4236,4414,4415,19439,19440,19441],weathered_corners:[-4.984452296074341,-.7439188854702072,7.915547703925659,7.7821],texture_source:"reference/textures/facade/whole-house-oil-v171.png",rear_shade_srgb:[124,119,103],front_lit_srgb:[222,190,165],side_texture_strength:.22};var h0={materials:{WEB_HM_home_window_4:{reflection:.94,blur:1},WEB_HM_home_window_18:{reflection:1.02,blur:.92},WEB_HM_home_window_19:{reflection:.52,blur:1.25,interior:0},WEB_HM_home_window_20:{reflection:1.05,blur:.8,interior:0,frontDaylight:1,frontGlazing:1,sideCurtains:0},WEB_HM_home_window_21:{reflection:1.05,blur:.8,interior:0,frontDaylight:1,frontGlazing:1,sideCurtains:0},WEB_HM_home_window_22:{reflection:1.05,blur:.8,interior:0,roomVariation:.045,blindOpening:0,frontDaylight:1,frontGlazing:1,sideCurtains:0},WEB_HM_home_window_23:{reflection:1.05,blur:.8,interior:0,roomVariation:.045,blindOpening:0,frontDaylight:1,frontGlazing:1,sideCurtains:0},WEB_HM_home_window_24:{reflection:1.05,blur:1,frontGlazing:1,frontDaylight:0,interior:0,blindOpening:0,sideCurtains:0,roomVariation:0,lift:.6},WEB_HM_home_window_25:{reflection:.84,blur:1.45},WEB_HM_home_window_32:{reflection:1.05,blur:.8,interior:0,roomVariation:.045,blindOpening:0,frontDaylight:1,frontGlazing:1,sideCurtains:0},WEB_HM_home_window_33:{reflection:1.05,blur:.8,interior:0,roomVariation:.045,blindOpening:0,frontDaylight:1,frontGlazing:1,sideCurtains:0},WEB_HM_home_window_34:{reflection:1.05,blur:.8,interior:0,roomVariation:.045,blindOpening:0,frontDaylight:1,frontGlazing:1,sideCurtains:0},WEB_HM_home_window_35:{reflection:1.05,blur:.8,interior:.94,roomVariation:-.025,blindOpening:0,frontDaylight:1,frontGlazing:1,sideCurtains:1},WEB_HM_home_window_36:{reflection:1.05,blur:.8,interior:.94,roomVariation:.045,blindOpening:0,frontDaylight:1,frontGlazing:1,sideCurtains:1}},views:{original:{label:"Front upper left \u2014 closed curtains",eye:[1.3976149559020996,5.089506149291992,2.7602779865264893],target:[-.7384145855903625,5.089506149291992,.9640572667121887],fov:50},gathered:{label:"Front upper middle \u2014 closed curtains",eye:[4.105578891932964,5.188506126403809,-.45997825264930725],target:[1.969549410045147,5.188506126403809,-2.256199389696121],fov:50},closed:{label:"Front upper right \u2014 closed curtains",eye:[6.437035083770752,5.152506351470947,-3.2324986457824707],target:[4.3010053634643555,5.152506351470947,-5.028719902038574],fov:50},cafe:{label:"Front lower left \u2014 parted curtains",eye:[1.4343006610870361,3.1015024185180664,2.7166526317596436],target:[-.7017291188240051,3.1015024185180664,.9204317927360535],fov:50},swept:{label:"Front lower right \u2014 parted curtains",eye:[6.428346157073975,3.058502435684204,-3.2221665382385254],target:[4.292316436767578,3.058502435684204,-5.018387317657471],fov:50},roller:{label:"Rear upper left \u2014 roller",eye:[-8.710698127746582,5.148006439208984,-7.430671691894531],target:[-6.3545379638671875,5.148006439208984,-5.449339389801025],fov:50},roman:{label:"Rear upper right \u2014 roman",eye:[-5.94320011138916,5.148006439208984,-10.721724510192871],target:[-3.587040424346924,5.148006439208984,-8.740392684936523],fov:50},privacy:{label:"Small side window \u2014 privacy",eye:[-5.303554058074951,5.439507007598877,3.4764301776885986],target:[-4.0807085037231445,5.439507007598877,2.022246837615967],fov:50},attic:{label:"Attic window \u2014 centered",eye:[4.003900057220459,7.463011093139649,-11.229307524108886],target:[2.372250324630737,7.463011093139649,-9.288982740783691],fov:50}}};var Or={points:[[-5.089419841766357,-7.194624722003937],[-5.43648081715508,-7.290950428933904],[-5.748990816535627,-7.428363466648519],[-6.038466831910721,-7.593168058219567],[-6.316425855283091,-7.771668426718831],[-6.558851281868285,-8.02407998877454],[-6.7608025342595734,-8.366365001993307],[-6.978364302466784,-8.68938999367238],[-7.22227557895765,-8.97978026500778]],width:.48,door_shift_local_x:-.7634999960743412,moved_vertices:1336};var le={about:"The Blender names the viewer depends on, by the role each plays. main.js reads them as M.* and carries no name of its own; tests/world-manifest.test.mjs checks every entry against web/island_world.glb, so a rename in Blender fails a test instead of the look.",nodes:{island:"WEB_island",meadow:"WEB_meadow",meadowTable:"WEB_meadow_table",house:"WEB_HM_home",tree:"WEB_HM_tree_og",water:"WEB_water"},materials:{housePaintRetint:"WEB_HM_home_paint_8",houseRearDoor:"WEB_HM_home_paint_9",houseRoofBoards:"WEB_HM_home_paint_0",houseRoofEdgeTrim:"WEB_HM_home_paint_39",houseEavesFront:"WEB_HM_home_paint_26",houseSillFlowers:"WEB_HM_home_garden_37",doorStep:"WEB_HM_home_garden_27",chimneyFlue:"WEB_HM_home_paint_17",pier:"WEB_HM_shore_paint_1",boat:"WEB_HM_shore_paint_0",rope:"WEB_HM_shore_paint_2",ground:"WEB_island_mat",roofPaint1:"WEB_HM_home_paint_1",roofPaint2:"WEB_HM_home_paint_2"},pictures:{oak:"aged-oak",timber:"oil_EaveTimber"},prefixes:{housePart:"WEB_HM_home_",houseWindow:"WEB_HM_home_window_",housePlaster:"WEB_HM_home_plaster_",houseGarden:"WEB_HM_home_garden_",houseFlashing:"WEB_HM_home_flashing_",houseChimney:"WEB_HM_home_chimney_"},substrings:{house:"home",bench:"HM_bench",clothes:"clothes",bark:"IllustratedBark",leaf:"IllustratedLeaf",oil:"_Oil",petal:"petal"},optional:{about:"roles a world file may lack, the viewer handling both: the shipped crown's leaf cards leave the core with blender/scripts/remove_old_crown.py (V288; the grown tree's atlas is then web/tree-leaf-atlas.*)",substrings:["leaf"]}};var Fa=new URLSearchParams(location.search).has("embed")&&window.parent!==window,dp=[],mp=e=>{dp.push(e)},zt=e=>{for(let t of dp)t(e);Fa&&window.parent.postMessage({isola:"v1",...e},location.origin)},$g={opening:!1};function pp(e,t,n){return new Promise(o=>{let r=null,s=!1,a=()=>{clearTimeout(i),removeEventListener("message",m),o(r)},i=setTimeout(()=>{s||a()},2500);function m(u){u.origin!==location.origin||!u.data||(u.data.isola==="ack"?(s=!0,$g.opening=!!u.data.opening):u.data.isola==="go"&&(u.data.world instanceof Blob&&(r=u.data.world),a()))}addEventListener("message",m),zt({type:"hello",glb:e,build:t,bytes:n})})}function hp(e){let t=e.geometry,{position:n,uv:o}=t.attributes;if(o?.count!==288||n.count!==o.count)return null;let r=Array.from({length:32},()=>new X),s=new Uint8Array(32),a=new X,i=new we(new Float32Array(o.count*3),3);for(let f=0;f<o.count;f++){let v=Math.round(31*o.getX(f));if(v<0||v>31)return null;o.getY(f)<.99&&(r[v].add(a.fromBufferAttribute(n,f).applyMatrix4(e.matrixWorld)),s[v]++)}if(s.some(f=>f!==8))return null;let m=new X(.006,0,.06),u=new Float32Array(32),h=new X,c=0,d=0,l=0;for(let f=0;f<r.length;f++){let v=Math.max(0,(f-2)/29),x=4*v*(1-v);r[f].multiplyScalar(1/s[f]).addScaledVector(m,_o.smoothstep(v,.9,1)),f&&(a.subVectors(r[f],r[f-1]),u[f]=u[f-1]+a.length(),a.normalize(),h.addScaledVector(a,v-d),c+=a.y*(x-l)),d=v,l=x}if(Math.abs(c)<.01)return null;for(let f=0;f<o.count;f++){let v=Math.round(31*o.getX(f));i.setXYZ(f,Math.max(0,(v-2)/29),u[v],o.getY(f))}return t.setAttribute("cord",i),{eye:r[2],sag:h.divideScalar(c),tie:m}}var vp=`
  vLay=cord;
  float t=cord.x;
  vec3 shift=cross(spin,uEye-uBoatC)+vec3(0.,uBoatHeave,0.);
  if(t==0.) rB+=cross(spin,rB)+vec3(0.,uBoatHeave,0.);
  else {
    rB+=shift*(1.-t)+uTie*smoothstep(.9,1.,t);
    rB.y+=4.*t*(1.-t)*dot(uSag,shift);
  }
`,xp=`
  {
    float lay=vLay.y*30.-3.*vLay.z, k=fwidth(lay), st=abs(fract(lay)-.5)*2., w=max(.03,1.2*k), far_=smoothstep(.22,.60,k);
    float wrap=1.-smoothstep(.018,.048,min(vLay.x,1.-vLay.x)), fine=1.-smoothstep(.09,.4,fwidth(vLay.y)*88.);
    float yarn=.5+.25*sin(vLay.y*611.+vLay.z*37.)+.25*sin(vLay.y*283.-vLay.z*61.);
    vec3 cord_=mix(vec3(.215,.132,.064),vec3(.370,.250,.135),.8*smoothstep(.52-w,.52+w,st+.10*(yarn-.5)))*(.90+.20*mix(.5,yarn,fine));
    cord_=mix(cord_,vec3(.052,.031,.022),.9*(1.-smoothstep(.10,.10+w,st)));
    outgoingLight=mix(cord_,vec3(.225,.143,.074),far_);
    outgoingLight*=1.-wrap*(.32+.27*fine*sin(6.2831853*88.*vLay.y));
  }
`;var gp="textureGrad(uWoodTile,at,clamp(dFdx(g),-px,px)*s,clamp(dFdy(g),-px,px)*s)";if(!Zt.includes(gp))throw new Error("shore-wood: the read in wood-brush.js has changed");var v0=Zt.replace(gp,()=>"textureLod(uWoodTile,at,log2(max(1.,px*.76*float(textureSize(uWoodTile,0).x))))");var{sin:Fr,cos:x0,PI:Bs,abs:Ro,min:yt,max:ot,hypot:Ds,floor:Hl,sign:jg}=Math,$e=(e,t,n)=>new X(e,t,n),yp={c:[-7.45679827,-22.89040391],axis:[.3278029,-.94474613]},Kg=1,Xg=2,wp=3,Yg=4,bp=5,Zg=6,Sp=7,Mp=8,Ep=9,_p=10,Qg=11,Jg=[[[.026,-.117],[.125,-.1072],[.226,-.106],[.32,-.1045],[.402,-.074],[.464,-.012],[.4985,.1]],[[.026,-.117],[.123,-.1065],[.221,-.105],[.313,-.1015],[.3925,-.071],[.4535,-.011],[.4862,.1016]],[[.026,-.113],[.1175,-.102],[.21,-.099],[.2965,-.0905],[.3695,-.0555],[.424,.0035],[.458,.1075]],[[.025,-.1025],[.1075,-.09],[.192,-.0855],[.269,-.07],[.332,-.031],[.378,.0255],[.412,.118]],[[.025,-.087],[.0955,-.0715],[.1675,-.0595],[.231,-.034],[.2785,.0105],[.311,.067],[.346,.136]],[[.028,-.06],[.0775,-.0365],[.127,-.01],[.163,.027],[.19,.0675],[.214,.11],[.25,.1635]]],e4={1:[[.985,-.054],[1.046,-.024],[1.098,.016],[1.143,.064],[1.18,.118],[1.211,.18],[1.238,.262]],"-1":[[-1,-.054],[-1.062,-.026],[-1.114,.008],[-1.16,.05],[-1.202,.098],[-1.236,.15],[-1.274,.215]]},qa=e=>e<=0?0:e>=12?13:e+.5,t4=[-1,...Array.from({length:11},(e,t)=>(t-5)*.19),1],zp=(e,t,n,o,r)=>t+.5*r*(n-e+r*(2*e-5*t+4*n-o+r*(3*(t-n)+o-e))),Ps=(e,t)=>{if(e<0){let o=Ps(0,t),r=Ps(1,t);return o.map((s,a)=>2*s-r[a])}if(e>12){let o=Ps(12,t),r=Ps(11,t);return o.map((s,a)=>2*s-r[a])}if(e===0||e===12){let o=e4[e?1:-1][t];return[o[0],.0175,o[1]]}let n=Jg[Ro(e-6)][t];return[t4[e],n[0],n[1]]},o4=Array.from({length:7},(e,t)=>Array.from({length:15},(n,o)=>Ps(o-1,t))),Io=(e,t)=>{let n=yt(12.99999,ot(0,t*13)),o=yt(11,ot(0,n<1.5?0:Hl(n-.5))),r=qa(o),s=qa(o+1),a=s-r,i=(n-r)/a,m=o4[e],u=(h,c)=>{let d=h?qa(h)-qa(h-1):1.5,l=h<12?qa(h+1)-qa(h):1.5,f=(m[h+1][c]-m[h][c])/d,v=(m[h+2][c]-m[h+1][c])/l;return(f*l+v*d)/(d+l)};return[0,1,2].map(h=>{let c=m[o+1][h],d=m[o+2][h],l=u(o,h)*a,f=u(o+1,h)*a,v=i*i,x=v*i;return(2*x-3*v+1)*c+(x-2*v+i)*l+(3*v-2*x)*d+(x-v)*f})},n4=(e,t)=>e<0?Io(0,t).map((n,o)=>2*n-Io(1,t)[o]):e>6?Io(6,t).map((n,o)=>2*n-Io(5,t)[o]):Io(e,t),On=(e,t)=>{let n=yt(5,Hl(t)),o=t-n,r=[-1,0,1,2].map(s=>n4(n+s,e));return[0,1,2].map(s=>zp(r[0][s],r[1][s],r[2][s],r[3][s],o))},Ws=(e,t)=>{let o=On(ot(0,e-.004),t),r=On(yt(1,e+.004),t),s=On(e,ot(0,t-.05)),a=On(e,yt(6,t+.05)),i=$e(r[0]-o[0],r[2]-o[2],r[1]-o[1]);return $e(a[0]-s[0],a[2]-s[2],a[1]-s[1]).cross(i).normalize().multiplyScalar(-1)},Ll=e=>{let t=0,n=1;for(let o=0;o<24;o++){let r=(t+n)/2;Io(4,r)[0]<e?t=r:n=r}return(t+n)/2},qr=.027,g0=(e,t,n=qr)=>{let o=On(e,t),r=Ws(e,t);return $e(o[0]-r.x*n,o[2]-r.y*n,ot(.004,o[1]-r.z*n))},Cs=e=>{let t=0,n=1;for(let o=0;o<24;o++){let r=(t+n)/2;Io(6,r)[0]<e?t=r:n=r}return Io(6,(t+n)/2)},wt={x:.48,w:.05,y:.058,t:.0175},kp=[[-.84,.055,.87,.15],[-.8,-.118,.89,-.07]],Tp=wt.y+wt.t+.018;function Ap(e=!1){let{put:t,index:n,mesh:o}=da($e(1,1,1),e,900),[r,s]=yp.c,[a,i]=yp.axis,m=(w,S)=>S?$e(w.x*a-w.z*i,w.y,w.x*i+w.z*a):$e(r+w.x*a-w.z*i,.02+w.y,s+w.x*i+w.z*a),u=(w,S,g,y,b)=>b?n.push(w,g,S,w,y,g):n.push(w,S,g,w,g,y),h=(w,S)=>w*20+S,c=(w,S,g=0)=>{let y=ot(0,yt(1,(Cs(ot(-1.2,yt(1.2,w)))[2]-S)/.2)),b=S<wt.y-.01?.3*ot(0,1-ot(0,Ro(Ro(w)-wt.x)-wt.w)/.07):0,_=.26*ot(0,yt(1,(Ro(w)-.8)/.25));return ot(.25,1-.38*y-b-_*(.4+.6*y))},d=e?26:46,l=.0062;for(let w of[1,-1])for(let S=0;S<6;S++)for(let g of[0,1]){let y=e?[0,.5,1]:[0,.33,.67,1],b=[],_=g?[...y.map(p=>[p,-qr-l*.8*(1-p),0]),[1,-qr-l*.8,1]]:[[0,-.001,1],[0,l-.0014,1],...y.map(p=>[p+(p?0:.02),l*(1-p),0])];for(let[p,z,M]of _){let k=[];for(let T=0;T<=d;T++){let H=T/d,P=H,R=yt(6,S+p),C=On(P,R),L=Ws(P,R),A=yt(1,yt(P,1-P)*14),D=g?z:z*A,B=$e(C[0]+L.x*D,C[2]+L.y*D,ot(g?.003:0,C[1]+L.z*D)),W=$e(0,1,0).addScaledVector(L,-L.y).normalize(),q=g?M?W.clone():L.clone().multiplyScalar(-1):M?W.clone().multiplyScalar(-1).addScaledVector(L,.35):L.clone();q.normalize(),B.z*=w,q.z*=w;let N=C[0],Y=(p-.5)*2,j=Ds(...Io(S+1,P).map(($,ne)=>$-Io(S,P)[ne]))/2;k.push(t(m(B),m(q,1),[N,Y*j,M?1:0,h(g?Xg:Kg,S+(w<0?6:0))],[j,1,1.2,g?c(N,C[2])*(M?.62:1):M?.5:1]))}b.push(k)}for(let p=0;p+1<b.length;p++){if(!g&&p===1)continue;let z=g&&p===b.length-2?w>0:w>0!=!!g;for(let M=0;M<d;M++)u(b[p][M],b[p+1][M],b[p+1][M+1],b[p][M+1],z)}}function f(w,S,g,y,b,{r:_=.004,caps:p=[1,1],shade:z=()=>1,h:M=null}={}){let k=e?1:2,T=4*(k+1),H=[],P=[];for(let B=0;B<=S;B++)P.push(g(B/S));let R=0,C=P.map(([B,W],q)=>{let N=P[ot(0,q-1)][0],Y=P[yt(S,q+1)][0],j=Y.clone().sub(N).normalize(),$=W.clone().addScaledVector(j,-W.dot(j)).normalize();return[B,j,$,j.clone().cross($)]}),L=P.reduce((B,W,q)=>B+(q?W[0].distanceTo(P[q-1][0]):0),0),A=(B,W)=>{let[q,N,Y,j]=C[B],[$,ne]=M?M(B/S):[y,b],K=[],oe=yt(_,$*.8,ne*.8),ee=W?oe*.45:0;for(let re=0;re<4;re++)for(let ce=0;ce<=k;ce++){let ae=(re+ce/k)*Bs/2,te=[1,-1,-1,1][re],I=[1,1,-1,-1][re],Z=x0(ae),F=Fr(ae),O=te*($-oe-ee)+Z*oe,V=I*(ne-oe-ee)+F*oe,ie=q.clone().addScaledVector(Y,O).addScaledVector(j,V),de=Y.clone().multiplyScalar(Z).addScaledVector(j,F).addScaledVector(N,W*.8).normalize();K.push(t(m(ie),m(de,1),[R-L/2,O,V,w],[$,ne,L/2,z(ie,de)]))}return K},D=yt(.0035,L/S*.3);for(let B=0;B<=S;B++)if(B&&(R+=P[B][0].distanceTo(P[B-1][0])),B===0&&p[0])H.push(A(0,-1)),C[0][0]=C[0][0].clone().addScaledVector(C[0][1],D),H.push(A(0,0));else if(B===S&&p[1]){let W=C[S][0].clone();C[S][0]=W.clone().addScaledVector(C[S][1],-D),H.push(A(S,0)),C[S][0]=W,H.push(A(S,1))}else H.push(A(B,0));for(let B=0;B+1<H.length;B++)for(let W=0;W<T;W++)u(H[B][W],H[B][(W+1)%T],H[B+1][(W+1)%T],H[B+1][W]);for(let B of[0,1])if(p[B]){let W=H[B?H.length-1:0],[q,N]=C[B?S:0],Y=N.clone().multiplyScalar(B?1:-1),j=t(m(q),m(Y,1),[(B?1:-1)*L/2,0,0,w],[y,b,L/2,z(q,Y)]);for(let $=0;$<T;$++)B?n.push(j,W[$],W[($+1)%T]):n.push(j,W[($+1)%T],W[$])}}let v=$e(0,0,1),x=$e(0,1,0);{let w=[[-1.293,.292],[-1.288,.24],[-1.27,.18],[-1.236,.092],[-1.18,.008],[-1.1,-.048],[-1,-.084],[-.86,-.112],[-.66,-.138],[-.44,-.158],[-.22,-.172],[0,-.178],[.22,-.172],[.44,-.158],[.66,-.138],[.84,-.114],[.96,-.092],[1.052,-.052],[1.128,.012],[1.194,.102],[1.24,.19],[1.272,.27],[1.29,.335],[1.3,.392]],S=w.length-1,g=_=>{let p=yt(S-1e-6,_*S),z=Hl(p),M=p-z,k=H=>w[ot(0,yt(S,H))];return[0,1].map(H=>zp(k(z-1)[H],k(z)[H],k(z+1)[H],k(z+2)[H],M))},y=_=>.026+.012*ot(0,yt(1,(Ro(_)-.8)/.3)),b=_=>{let p=g(ot(0,_-.01)),z=g(yt(1,_+.01)),M=Ds(z[0]-p[0],z[1]-p[1]);return[-(z[1]-p[1])/M,(z[0]-p[0])/M]};f(h(Sp,0),e?40:70,_=>{let p=g(_),z=b(_),M=y(p[0]);return[$e(p[0]+z[0]*M,p[1]+z[1]*M,0),v]},.0175,.03,{r:.006,h:_=>[.0175+.002*ot(0,Ro(_-.5)*2-.93)/.07,y(g(_)[0])]});for(let _ of[1,-1])f(h(Sp,_>0?1:2),9,p=>{let z=_>0?1:0,M=p*5.9+.05,k=On(z,M);return[$e(k[0]-_*(.04-.006*p),k[2]+.012*(1-p),0),v]},.023,.016,{r:.004,shade:p=>c(p.x,p.y)})}[-.855,-.665,-.475,-.285,-.095,.095,.285,.475,.665,.855].forEach((w,S)=>{let g=Ll(w);f(h(wp,S),e?18:30,y=>{let b=y*2-1,_=Ro(b)*5.88,p=g0(g,_,qr+.0085);if(_<.9){let z=g0(g,.9,qr+.0085);p.y=ot(p.y,z.y)}return p.z*=jg(b)||1,Ro(b)<.02&&(p.z=0),[p,$e(1,0,0)]},.0115,.0062,{r:.003,caps:[0,0],shade:y=>c(y.x,y.y)})}),[[0,.83],[.106,.7],[-.106,.69],[.212,.47],[-.212,.48]].forEach(([w,S],g)=>{let y=b=>-.0585+.078*b*b+.002*Fr(g*2.1);f(h(Yg,g),e?6:12,b=>{let _=(b*2-1)*S;return[$e(_+.008*Fr(g*3),y(_),w*(1-.1*(_/S)**2)),v]},.048,.0065,{r:.0035,shade:(b,_)=>c(b.x,b.y+.03)*(_.y<-.3?.5:1)*(1-.22*ot(0,(Ro(b.z)-.2)/.06))})});for(let w of[1,-1])f(h(wp,w>0?10:11),e?10:18,S=>{let g=(S*2-1)*.74,y=Ll(g),b=3,_=6;for(let z=0;z<18;z++){let M=(b+_)/2;On(y,M)[2]<.029?b=M:_=M}let p=g0(y,b,qr+.021);return p.y=.029,p.z*=w,[p,x]},.0125,.0065,{r:.003,shade:S=>c(S.x,S.y)});for(let w of[1,-1]){let S=Ll(w*wt.x),g=4,y=6;for(let _=0;_<18;_++){let p=(g+y)/2;On(S,p)[2]<wt.y?g=p:y=p}let b=g0(S,g,qr+.004).z;f(h(Mp,w>0?1:0),12,_=>[$e(w*wt.x,wt.y+.003*x0((_-.5)*Bs),(_*2-1)*b),$e(1,0,0)],wt.w,wt.t,{r:.006,shade:(_,p)=>(p.y<-.3?.42:1)*(1-.34*ot(0,(Ro(_.z)-.28)/.13))});for(let _ of[1,-1]){let p=Cs(w*wt.x);f(h(Mp,2+(w>0?2:0)+(_>0?1:0)),6,z=>{let M=z*Bs/2,k=p[2]-wt.y-.012;return[$e(w*wt.x,wt.y+wt.t+.004+k*(1-x0(M))*.92,_*(b-.004-.07*(1-Fr(M))+.01*z)),$e(1,0,0)]},.0095,.009,{r:.003,h:z=>[.0095,.007+.009*Fr(z*Bs)],shade:()=>.86})}}for(let w of[1,-1]){let S=(g,y,b)=>{let _=g,p=Io(6,_),z=Ws(_,5.9),M=Ds(z.x,z.z)||1,k=$e(z.x/M,0,z.z/M);return $e(p[0]+k.x*y,p[2]+b,ot(.012,p[1]+k.z*y)*w)};f(h(bp,w>0?0:1),e?30:54,g=>{let y=Ws(g,5.9),b=Ds(y.x,y.z)||1;return[S(g,-.0145,.0275),$e(y.x/b,.12,w*y.z/b)]},.0295,.0265,{r:.007,shade:(g,y)=>{let b=y.z*w<-.3;return y.y<-.4?.5:b?.74:1}}),f(h(Zg,w>0?0:1),e?30:54,g=>{let y=Ws(g,5.8),b=Ds(y.x,y.z)||1;return[S(g,.0065,-.0165),$e(0,1,0).addScaledVector($e(y.x/b,0,w*y.z/b),-.12)]},.0125,.0085,{r:.006,shade:(g,y)=>y.y<-.4?.72:1})}for(let[w,S,g]of[[1,.945,1.225],[-1,.93,1.262]]){let y=e?5:9,b=e?4:8,_=M=>ot(.003,Cs(w*M)[1]-.03),p=(M,k)=>Cs(w*M)[2]+.03+.008*(1-k*k),z=[];for(let M=0;M<=y;M++){let k=S+(g-S)*M/y,T=[];for(let H=0;H<=b;H++){let P=H/b*2-1,R=M===0?.035*(1-P*P):.035*(1-P*P)*(1-M/y)**2;T.push(t(m($e(w*(k+R),p(k,P),P*_(k))),m($e(0,1,.06*P).normalize(),1),[w*(k+R),P*_(k),0,h(Ep,w>0?0:1)],[_(k),1,1.3,1-.3*ot(0,Ro(P)-.72)/.28]))}z.push(T)}for(let M=0;M<y;M++)for(let k=0;k<b;k++)u(z[M][k],z[M][k+1],z[M+1][k+1],z[M+1][k],w<0);f(h(Ep,w>0?2:3),e?6:12,M=>{let k=M*2-1;return[$e(w*(S+.035*(1-k*k)),p(S,k)-.01,k*(_(S)+.006)),x]},.0125,.007,{r:.004,shade:(M,k)=>k.y<-.3?.5:.95})}for(let w of[1,-1]){let g=Cs(.15),y=g[2]+.054,b=w*(g[1]-.016);f(h(bp,w>0?2:3),4,p=>[$e(.15+(p-.5)*.17,y+.0045,b),v],.023,.0085,{r:.005});let _=p=>{let z=(p-.5)*1.36*Bs;return $e(.15+.024*Fr(z)*(1+.1*Ro(p-.5)*2),y+.052-.03*x0(z),b)};f(h(_p,0),e?9:16,p=>[_(p),v],.0052,.0046,{r:.0044}),f(h(_p,1),2,p=>[$e(.15,y+.008+.016*p,b),v],.0064,.0064,{r:.006})}return kp.forEach(([w,S,g,y],b)=>f(h(Qg,b),e?9:22,_=>[$e(w+(g-w)*_,Tp+.002*Fr(_*3.1),S+(y-S)*_),v],.015,.015,{r:.0145,shade:(_,p)=>p.y<-.5?.55:1,h:_=>{let p=ot(0,yt(1,(_-.7)/.13)),z=p*p*(3-2*p),M=ot(0,(_-.965)/.035);return[(.0125+.0025*yt(1,_/.08))*(1-z)+.05*z*(1-.22*M*M),.015*(1-z)+.0052*z]}})),o()}var Nn=e=>{let t=String(+e.toFixed(5));return e<0?"("+(/\./.test(t)?t:t+".")+")":/\./.test(t)?t:t+"."},r4=[.17,-.92],Rp=v0+`
uniform float uBoatLow, uBoatNone;
float halfBreadth(float x){ float q=max(0.,1.-x*x/1.5876); return .4985*pow(q,.8); }

float shadeInBoat(vec3 at,float kind){
  vec2 lean=vec2(${r4.map(Nn)}), wave=.0050*(vec2(bnNoise(at.xz*17.),bnNoise(at.zx*15.+7.))-.5)+.0024*(vec2(bnNoise(at.xz*61.+3.),bnNoise(at.zx*57.+11.))-.5), p=at.xz+wave; float in_=-1.;
  float top=.150+.070*at.x*at.x, up=top-at.y; if(up>.012&&kind!=1.&&kind!=5.&&kind!=9.){ vec2 q=p-lean*up; in_=max(in_,q.y-(halfBreadth(q.x)-.046)); }
  up=${Nn(wt.y+wt.t)}-at.y; if(up>.030&&kind!=1.){ vec2 q=p-lean*up; in_=max(in_,min(${Nn(wt.w)}-abs(abs(q.x)-${Nn(wt.x)}),halfBreadth(q.x)-abs(q.y))); }
  up=.150+.110*at.x*at.x-at.y; if(up>.030&&kind!=1.&&kind!=5.&&kind!=9.){ vec2 q=p-lean*up; float w=q.y/max(.05,halfBreadth(q.x)); in_=max(in_,abs(q.x)-.935-.035*(1.-w*w)); }
  up=${Nn(Tp)}-at.y; if(up>.006&&kind!=11.&&kind!=1.){ vec2 q=p-lean*up;
    ${kp.map(([e,t,n,o])=>`{ float f=(q.x-(${Nn(e)}))/${Nn(n-e)}; if(f>.0&&f<1.) in_=max(in_,mix(.0135,.049,smoothstep(.70,.83,f))-abs(q.y-(${Nn(t)})-(${Nn(o-t)})*f)); }`).join(`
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
`;var Qe={c:{value:new X(0,.02,0)},axis:{value:new ke(1,0)},level:{value:.02},heave:{value:0},roll:{value:0},pitch:{value:0},ready:!1};function Lp(e,t={value:.02}){Qe.level=t,e.then(n=>{Qe.c.value.set(n.center[0],.02,n.center[1]);let o=0,r=[1,0];for(let s of n.polygon)for(let a of n.polygon){let i=a[0]-s[0],m=a[1]-s[1],u=i*i+m*m;u>o&&(o=u,r=[i,m])}Qe.axis.value.set(r[0],r[1]).normalize(),Qe.ready=!0}).catch(()=>{})}var Ia=e=>2*Math.PI/e;function Hp(e,t=Qe.level.value){Qe.heave.value=t-.02+.02*Math.sin(e*Ia(4.3))+.008*Math.sin(e*Ia(3.1)+1.3),Qe.roll.value=.021*Math.sin(e*Ia(4.7)+.7)+.009*Math.sin(e*Ia(3.3)),Qe.pitch.value=.012*Math.sin(e*Ia(3.9)+2)+.005*Math.sin(e*Ia(5)+.4)}function Bp(e,t,n){t.updateWorldMatrix(!0,!1);let o=n&&hp(t),r={value:t.matrixWorld.clone().invert()},s=e.onBeforeCompile;e.onBeforeCompile=a=>{s&&s.call(e,a),Object.assign(a.uniforms,{uBoatC:Qe.c,uBoatAxis:Qe.axis,uBoatHeave:Qe.heave,uBoatRoll:Qe.roll,uBoatPitch:Qe.pitch,uBoatInv:r}),o&&Object.assign(a.uniforms,{uEye:{value:o.eye},uSag:{value:o.sag},uTie:{value:o.tie}}),n||Object.assign(a.uniforms,{uBoatSea:Qe.level,uWoodTile:dt,uBoatLow:Jn,uBoatNone:Qo});let i=o?"varying vec3 vLay;":n?"":"varying vec4 vHull, vOak, vOakHalf; varying vec3 vPlank;";a.vertexShader=i+(o?"attribute vec3 cord; uniform vec3 uEye,uSag,uTie;":n?"":"attribute vec4 oak, oakHalf; uniform float uBoatSea;")+`uniform vec3 uBoatC; uniform vec2 uBoatAxis; uniform float uBoatHeave, uBoatRoll, uBoatPitch; uniform mat4 uBoatInv;
`+a.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
      {
        vec3 wpB = (modelMatrix * vec4(transformed, 1.0)).xyz;
        vec3 rB = wpB - uBoatC;
        vec2 across=vec2(-uBoatAxis.y,uBoatAxis.x);
        vec3 spin=vec3(uBoatRoll*uBoatAxis+uBoatPitch*across,0.).xzy;
        ${o?vp:n?`
          rB+=(cross(spin,rB)+vec3(0.,uBoatHeave,0.))*(1.-smoothstep(.9,2.4,length(rB.xz)));`:`
          vHull.xy=vec2(dot(rB.xz,uBoatAxis),dot(rB.xz,across));
          vHull.w=rB.y; vOak=oak; vOakHalf=oakHalf;
          { vec3 nB=mat3(modelMatrix)*normal; vPlank=vec3(dot(nB.xz,uBoatAxis),nB.y,dot(nB.xz,across)); }
          rB+=cross(spin,rB)+vec3(0.,uBoatHeave,0.);
          vHull.z=rB.y+uBoatC.y-uBoatSea;
          transformedNormal+=cross(mat3(viewMatrix)*spin,transformedNormal);`}
        transformed = (uBoatInv * vec4(rB + uBoatC, 1.0)).xyz;
      }`),a.fragmentShader=i+(n?"":ma+Rp)+a.fragmentShader.replace("#include <opaque_fragment>",(o?xp:n?"":"outgoingLight=boatPaint(vOak,vOakHalf,vHull,normalize(vPlank));")+`
#include <opaque_fragment>`)},e.customProgramCacheKey=()=>"boat-worn-"+(o?"mooring":n?"rope":"hull-brushed")}var{sin:Fn,cos:y0,PI:a4,abs:w0,min:s4,max:i4}=Math,cn=(e,t,n)=>new X(e,t,n),Bl=a4*2,co={s:[-2.735,2.7],t:.446,top:.342,thick:.058},ln={t:.335,w:.083,y:[.118,.283]},$t={t:.372,w:.078,y:[.34,.418]},fn={r:.086,top:.876,foot:-1.25},un={r:.097,top:.868,tie:.735},Dl={s:.092,t:.052,foot:-1.15},yo={s:.128,w:.04,y:[.04,.116],t:.7},ur={s:-2.894,w:.146,t:.392,top:.186},Cp=200,Cl=150,Pl=100,c4=()=>{let e=[],[t,n]=co.s,o=29,r=t,s=Array.from({length:o},(m,u)=>.15+.062*er(u+3)),a=Array.from({length:o-1},(m,u)=>.007+.01*er(u+71)),i=(n-t-a.reduce((m,u)=>m+u,0))/s.reduce((m,u)=>m+u,0);return s.forEach((m,u)=>{e.push({s:r+m*i/2,w:m*i/2,k:u}),r+=m*i+(a[u]||0)}),e};function Pp(e=!1){let{piece:t,bolt:n,put:o,index:r,mesh:s}=da(cn(1,1,1),e,Cp),[a,i]=Ze.centre,[m,u]=Ze.axis,h=cn(m,0,u),c=cn(-u,0,m),d=cn(0,1,0),l=(S,g,y)=>cn(a+m*S-u*g,y,i+u*S+m*g),f=1;for(let S of[-1,1])t(f++,l(co.s[0]+.035,S*ln.t,(ln.y[0]+ln.y[1])/2),l(co.s[1]-.04,S*ln.t,(ln.y[0]+ln.y[1])/2),d,(ln.y[1]-ln.y[0])/2,ln.w,{rows:14,r:.012,dark:(g,y)=>g>.02?.62:y*S>0?.8:.92});f=10;for(let{s:S,w:g,k:y}of c4()){let b=z=>er(y*7+z)-.5,_=co.top-co.thick/2+.004*b(1),p=co.t;t(f++,l(S+.006*b(2),-p+.02*b(3),_+.003*b(4)),l(S-.006*b(2),p+.02*b(5),_-.003*b(4)),h,g,co.thick/2,{rows:9,r:.009,dark:(z,M,k,T)=>w0(k)>p-.014?.5:(w0(T)>.5?.5:1)*(M>0?.55:1)})}f=50;for(let S of[-1,1]){let g=S<0?.42:-.36,y=($t.y[0]+$t.y[1])/2;for(let[b,_]of[[co.s[0]-.012,g-.004],[g+.004,co.s[1]+.012]]){let p=er(f*3)-.5;t(f++,l(b,S*$t.t+.006*p,y),l(_,S*$t.t-.006*p,y+.003*p),c,$t.w,($t.y[1]-$t.y[0])/2,{rows:16,r:.013,dark:(M,k)=>k>.01?.66:1});let z=Math.round((_-b)/.85);for(let M=0;M<z;M++)n(l(b+(_-b)*(M+.5)/z+.05*(er(f*5+M)-.5),S*$t.t,$t.y[1]-6e-4),d,f*9+M-450)}}f=60;for(let S of[-1,1])for(let g of[-1,1])t(f++,l(S*Ze.end[0],g*Ze.end[1],Dl.foot),l(S*Ze.end[0],g*Ze.end[1],ln.y[0]+.004),h,Dl.s,Dl.t,{rows:6,r:.012,dark:(y,b,_)=>_>.52?.62:1});for(let S of[-1,1])t(f++,l(S*yo.s,-yo.t-.012*S,(yo.y[0]+yo.y[1])/2),l(S*yo.s,yo.t-.01*S,(yo.y[0]+yo.y[1])/2),h,yo.w,(yo.y[1]-yo.y[0])/2,{rows:9,r:.01,dark:(g,y,b)=>w0(b)<.44?.52:1});let v=60;for(let S of[-1,1])for(let g of[-1,1])n(l(S*(yo.s+yo.w-4e-4),g*Ze.middle,.078),h.clone().multiplyScalar(S),v++);f=66,t(f++,l(co.s[0]+.023,-.417,.112),l(co.s[0]+.023,.417,.112),d,.171,.02,{rows:4,r:.006,dark:S=>S>.15?.5:S<-.02?.7:.88}),t(f++,l(ur.s,-ur.t,ur.top-.12),l(ur.s-.008,ur.t-.012,ur.top-.124),h,ur.w,.12,{rows:4,r:.017,wear:1.4,dark:(S,g)=>S>ur.w-.03?.56:g>.02?.74:1}),f=Pl;let x=[[.01,-.006],[-.008,.01]];[-1,1].forEach((S,g)=>t(f++,l(0,S*Ze.middle,fn.foot),l(x[g][0],S*Ze.middle+x[g][1],fn.top-.02*g),h,fn.r,fn.r,{round:!0,taper:.045,rows:14,r:.014,dark:(y,b,_)=>{let p=(fn.foot+fn.top)/2+_;return p<.42&&p>.1&&b*S<0?.74:1}}));let[E,w]=Ze.mooring;t(f++,l(E,w,fn.foot),l(E-.004,w+.006,un.top),h,un.r,un.r,{round:!0,taper:.03,rows:14,r:.016,dark:(S,g,y)=>{let b=(fn.foot+un.top)/2+y;return w0(b-un.tie+.03)<.075?.66:1}});{let g=e?40:76,y=e?5:8,b=un.r*.985+.0135*.82,_=2.62,p=Math.atan2(.48-w,2.645-E),z=[],M=0,k=null,T=null;for(let R=0;R<=g;R++){let C=R/g,L=p-C*_*Bl,A=cn(E+y0(L)*(b+.004*Fn(C*40)),w+Fn(L)*(b+.004*Fn(C*40)),un.tie-.003-C*_*.0135*1.92+.004*Fn(L*2+1));z.push(A)}{let R=z[g],C=p-_*Bl,L=cn(y0(C),Fn(C),0),A=cn(Fn(C),-y0(C),0);for(let D=1;D<=10;D++){let B=D/10;z.push(R.clone().addScaledVector(L,.016*Fn(B*2.4)).addScaledVector(A,.04*Fn(B*1.6)).add(cn(0,0,-.19*B*(.45+.55*B))))}}let H=[];z.forEach((R,C)=>{let L=l(R.x,R.y,R.z),A=z[s4(C+1,z.length-1)],D=z[i4(C-1,0)],B=l(A.x,A.y,A.z).sub(l(D.x,D.y,D.z)).normalize(),W=cn(0,0,0);T=(T||d.clone()).addScaledVector(B,-(T||d).dot(B)).normalize(),W.crossVectors(B,T),k&&(M+=L.distanceTo(k)),k=L;let q=C===z.length-1,N=C>z.length-3?1.22:1;for(let Y=0;Y<y;Y++){let j=Y/y*Bl,$=T.clone().multiplyScalar(y0(j)).addScaledVector(W,Fn(j));H.push(o(L.clone().addScaledVector($,.0135*(q?.55:N)),$,[M,j,0,Cl],[.0135,.0135,1,C<g?.86:1]))}});for(let R=0;R+1<z.length;R++)for(let C=0;C<y;C++){let L=H[R*y+C],A=H[R*y+(C+1)%y],D=H[(R+1)*y+C],B=H[(R+1)*y+(C+1)%y];r.push(L,A,D,A,B,D)}let P=(z.length-1)*y;for(let R=1;R+1<y;R++)r.push(H[P],H[P+R+1],H[P+R])}return s()}var Dp=[.04,-.92],l4=v0+`
uniform float uPierLow, uPierNone, uPierHour;

float shadeOnBoards(vec2 q,float y){
  const vec2 lean=vec2(${Dp[0]},${Dp[1].toFixed(3)}); q+=.007*(vec2(bnNoise(q*13.),bnNoise(q.yx*11.+5.))-.5)+.003*(vec2(bnNoise(q*47.),bnNoise(q.yx*43.+5.))-.5);
  float up=${$t.y[1].toFixed(3)}-y,in_=-1.; if(up>.010) in_=min(q.y-(${($t.t-$t.w).toFixed(4)}+lean.y*up),${($t.t-$t.w).toFixed(4)}-q.y);

  vec2 a=q-vec2(0.,${Ze.middle}); float t=clamp(dot(a,lean)/dot(lean,lean),0.,max(0.,${(fn.top-.02).toFixed(3)}-y)); if(q.y<${Ze.middle}) in_=max(in_,${fn.r}-length(a-lean*t));
  a=q-vec2(${Ze.mooring}); t=clamp(dot(a,lean)/dot(lean,lean),0.,max(0.,${un.top.toFixed(3)}-y)); if(q.y<${Ze.mooring[1]}) in_=max(in_,${un.r}+.012*step(abs(t-${(un.tie-co.top-.03).toFixed(3)}),.05)-length(a-lean*t));
  return in_;
}
vec3 pierWood(vec4 o,vec4 h,vec3 n,vec3 at,float sea){
  float id=floor(o.w+.5),px=max(length(dFdx(o.xyz)),length(dFdy(o.xyz))),near=1.-smoothstep(.0012,.0060,px),fine=1.-smoothstep(.0025,.0090,px),soft=max(.0008,.6*px),shade=mix(.42,1.,smoothstep(.2,1.,h.w));
  if(id>${Cp-.5}){
    float a=o.z,rust=smoothstep(.52,.58,bnNoise(vec2(cos(a),sin(a))*o.y*150.+id*7.)),rim=smoothstep(.0190,.0200,o.y)*(1.-smoothstep(.0205,.0225,o.y));
    vec3 c=mix(vec3(.088,.070,.054),vec3(.104,.062,.036),rust)*(1.30-.40*smoothstep(.0,.020,o.y)); c=mix(c,vec3(.300,.215,.150),.6*near*smoothstep(.80,.86,dot(normalize(n),normalize(vec3(.62,.64,.45))))*step(o.y,.0180)); return c*(1.-.66*rim);
  }
  if(id>${Cl-.5}&&id<${Cl+.5}){
    float lay=(o.x*150.+o.y*3.)/6.2832+.34*bnNoise(vec2(o.x*21.,o.y*2.)),k=fwidth(lay),st=abs(fract(lay)-.5)*2.,far=smoothstep(.22,.60,k),w=max(.03,1.2*k),yarn=bnNoise(vec2(lay*9.+o.y*4.,o.y*7.-o.x*60.));
    float cleft=1.-smoothstep(.10,.10+w,st), back=smoothstep(.52-w,.52+w,st+.13*(yarn-.5)); vec3 c=vec3(.215,.132,.064)*(.84+.32*yarn); c=mix(c,vec3(.370,.250,.135)*(.88+.26*yarn),back*.8); c=mix(c,vec3(.052,.031,.022),cleft*.9);
    return mix(c,vec3(.225,.143,.074),far)*shade;
  }
  bool round_=id>${Pl-.5}&&id<${Pl+9.5}, plank=id>9.5&&id<49.5, kerb=id>49.5&&id<59.5;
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
  if(at.y<${(co.top+.012).toFixed(3)}&&at.y>${(co.top-.02).toFixed(3)}||kerb){ float in_=shadeOnBoards(q,at.y); lit*=1.-smoothstep(-soft,soft,in_); }
  c*=mix(vec3(1.),mix(round_?vec3(.590,.560,.635):vec3(.560,.545,.690),vec3(1.12,1.08,.99),lit),day);

  float last=smoothstep(.19,.24,uPierHour)*(1.-smoothstep(.31,.38,uPierHour)); if(last>0.&&(kerb||round_)){ float west=dot(normalize(n),normalize(vec3(-.90,.12,-.42))),e_=round_?smoothstep(.70-fw,.70+fw,west+.22*(slow-.5)):smoothstep(.42-fw,.42+fw,west)*.75+step(.5,n.y)*(1.-smoothstep(.010+.012*slow-soft,.010+.012*slow+soft,arris));
    c=mix(c,c*vec3(2.60,1.50,1.05)+vec3(.120,.040,.016),.80*last*min(1.,e_)*(1.-.75*end)*smoothstep(.30,.38,bnNoise(vec2(o.x*2.3+id,3.)))); }
  if(plank) c*=1.-.55*step(.5,n.y)*(1.-smoothstep(.006-soft,.006+soft,${($t.t-$t.w).toFixed(4)}-abs(q.y)+.006*(slow-.5)));


  float low=(round_?smoothstep(.46,.20,at.y):smoothstep(.30,.10,at.y))+.35*(1.-h.w)+.25*smoothstep(.2,.9,-n.z),moss=smoothstep(.70,.72+soft*3.,bnNoise(vec2(o.x*5.,s*37.)+id)*.50+rag*.22+.42*low)*step(n.y,.35)*(1.-end);
  c=mix(c,vec3(.150,.168,.056)*(.75+.5*rag),moss*.50*fine);

  float soak=at.y-sea+.040*(coarse-.5)+.012*(rag-.5),tall=round_?.135:.082,k=soft+.0015,wet=1.-smoothstep(tall-k,tall+k,soak);
  c=mix(c,silver*1.24,.55*(1.-smoothstep(tall+.013-k,tall+.013+k,soak))*(1.-wet)*smoothstep(.36,.42,slow));
  c=mix(c,c*vec3(.50,.52,.53),wet); float weed=1.-smoothstep(tall*.46-k,tall*.46+k,soak+.050*(bnNoise(vec2(s*24.,id))-.5)); c=mix(c,mix(vec3(.085,.105,.048),vec3(.165,.190,.066),smoothstep(.50,.56,rag)),weed*.78);
  c=mix(c,vec3(.200,.225,.215),near*(1.-smoothstep(.0012,.0030,abs(at.y-sea-.010-.004*(coarse-.5))))*smoothstep(.40,.46,slow)*.7);
  return c*shade;
}
`;function Wp(e,t){let n=e.onBeforeCompile;e.onBeforeCompile=o=>{n.call(e,o),Object.assign(o.uniforms,{uPierSea:t,uWoodTile:dt,uPierLow:Jn,uPierNone:Qo,uPierHour:yi}),o.vertexShader=`attribute vec4 oak, oakHalf; varying vec4 vOak, vOakHalf;
`+o.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vOak=oak; vOakHalf=oakHalf;`),o.fragmentShader=`uniform float uPierSea; varying vec4 vOak, vOakHalf;
`+su+ma+l4+o.fragmentShader.replace("#include <opaque_fragment>",`outgoingLight=pierWood(vOak,vOakHalf,vSceneNormal,vSceneWorld,uPierSea);
#include <opaque_fragment>`)},e.customProgramCacheKey=()=>"pier-last-light"}function Np(e,t){let{geometry:n}=e,{position:o,normal:r}=n.attributes;e.updateWorldMatrix(!0,!1);let s=e.matrixWorld.elements;if(Math.abs(s[1])+Math.abs(s[9])+Math.abs(s[4])+Math.abs(s[6])>.001||s[5]<=0)return;let a=1.538,i=.31,m=a+i,u=0;for(let h=0;h<o.count;h++){let c=o.getY(h)*s[5]+s[13];if(c>m||c<a-.002)continue;let d=o.getX(h)*s[0]+o.getZ(h)*s[8]+s[12],l=o.getX(h)*s[2]+o.getZ(h)*s[10]+s[14],f=a-t(d,l)+.045;if(!(f<=0||f>.61)){if(o.setY(h,o.getY(h)-f*(m-c)/(i*s[5])),r){let v=r.getX(h),x=r.getY(h)/(1+f/i),E=r.getZ(h),w=1/Math.max(1e-4,Math.sqrt(v*v+x*x+E*E));r.setXYZ(h,v*w,x*w,E*w)}u++}}return u&&(o.needsUpdate=!0,r&&(r.needsUpdate=!0),n.boundingBox=null,n.computeBoundingSphere()),u}function Fp(e,t,n,o,r,s){let a=e.position,i=e._root3q,m=o.elements,u=a.array,h=i.array;if(!(u instanceof Int16Array&&a.normalized&&h instanceof Int16Array))return()=>null;let c=a.isInterleavedBufferAttribute?a.data.stride:a.itemSize,d=a.offset||0,l=n.x/32767,f=n.y/32767,v=n.z/32767,x=m[0]/32767,E=m[5]/32767,w=m[10]/32767,S=r<=2.04?[2.04]:[1,4,8];function g(y,b,_,p,z,M,k){for(let T=y;T<b;T++){let H=t[T],P=t[T+1];if(H===P)continue;let R=h[H*4+3]*(8/32767);if(!R)continue;let C=m[12]+h[H*4]*x,L=m[13]+h[H*4+1]*E,A=m[14]+h[H*4+2]*w,D=(h[4*H]+32768>>11)*32+(h[4*H+2]+32768>>11),B=_[D];if(!B){B=new Float64Array(2+S.length*4);for(let K=0;K<B.length;K+=2)B[K]=1/0,B[K+1]=-1/0;_[D]=B,B.number=p.push(B)-1}k[T-y]=B.number,z[0]=Math.min(z[0],C),z[2]=Math.min(z[2],A),M[0]=Math.max(M[0],C),M[2]=Math.max(M[2],A);let W=0,q=0,N=0,Y=0,j=0,$=0;for(let K=H*c+d,oe=P*c+d;K<oe;K+=c){let ee=u[K],re=u[K+2];W=Math.min(W,ee),q=Math.max(q,ee),N=Math.min(N,re),Y=Math.max(Y,re);let ce=u[K+1];j=Math.min(j,ce),$=Math.max($,ce)}let ne=f*Math.min(1,R);B[0]=Math.min(B[0],L+j*ne),B[1]=Math.max(B[1],L+$*ne);for(let K=0;K<S.length;K++){let oe=Math.min(R,S[K]),ee=2+K*4;B[ee]=Math.min(B[ee],C+W*l*oe),B[ee+1]=Math.max(B[ee+1],C+q*l*oe),B[ee+2]=Math.min(B[ee+2],A+N*v*oe),B[ee+3]=Math.max(B[ee+3],A+Y*v*oe)}}}return(y,b)=>{let _=[],p=S.map(()=>[]),z=[1/0,0,1/0],M=[-1/0,0,-1/0],k=new Uint16Array(b-y);g(y,b,[],_,z,M,k);for(let T of _)for(let H=0;H<S.length;H++){let P=new Ye,R=2+H*4;P.min.set(T[R]-.39,T[0]-.19,T[R+2]-.39),P.max.set(T[R+1]+.39,T[1]+.02,T[R+3]+.39),p[H].push(P)}return{min:z,max:M,groups:p,knobs:s,tileOf:k}}}var Op=e=>/^WEB_island_mat$|^WEB_HM_shore_/.test(e.material.name)||/^path_|step_stone$/.test(e.name),qp={path_shale:.08,path_grass:.07,rod_fittings:.08},Ns=[],Ga=new yn;function Ip(e){return Ns.length=0,e.traverse(t=>{t.isMesh&&(qp[t.name]||t.userData.within)&&Ns.push(t)}),Ns}function Wl(e,t,n){let o=e.geometry;return o.boundingSphere||o.computeBoundingSphere(),Ga.copy(o.boundingSphere).applyMatrix4(e.matrixWorld),e.userData.within?Math.hypot(Ga.center.x-t.x,Ga.center.z-t.z)-Ga.radius>e.userData.within:Ga.center.distanceTo(t)-Ga.radius>qp[e.name]*n}function Gp(e,t,n,o=()=>null,r=()=>[],s=null,a=()=>null,i=()=>null){let m=new _e,u=new Nt,h=[],c=new _e,d=new Nt,l=new X,f=new ke,v=0,x=[];function E(M,k,T,H){let P=x[v-1]||={at:new _e().makeScale(0,0,0),look:null,block:null,bank:null,n:0};return k&&P.look&&P.at.equals(M)&&P.block===T&&P.bank===H&&(!T||T.solid)||(P.n++,P.at.copy(M),P.look=k,P.block=T,P.bank=H),P.n}let w=Ai(new _e),S=new Map;function g(M,k){if(!M||!k)return M||k||null;let T=S.get(k);return(!T||T.bank!==M)&&S.set(k,T={bank:M,hides:H=>M.hides(H)||k.hides(H)}),T}function y(){for(;h.length;)h.pop().isolaOccluded=!1}function b(M,k=!1){if(s)for(let T of s.bodies)T.mesh.isolaRanges=!k&&M>0&&T.shown?.[M-1]||null;for(let T of t)T.mesh.isolaRanges=M>0&&T.runs?.[M-1]?.live?T.runs[M-1]:null}let _=e.onBeforeRender,p=e.onAfterShadows,z=e.onAfterRender;return e.onBeforeRender=function(M,k,T){_.apply(this,arguments),v++;let H=n.bladeView!==!1&&!n.lodRangeOff&&T.isPerspectiveCamera&&!T.isArrayCamera;H&&u.setFromProjectionMatrix(m.multiplyMatrices(T.projectionMatrix,T.matrixWorldInverse));let P=H&&n.houseHides!==!1?o(T):null,R=H&&n.bankHides!==!1?i(T):null,C=g(R,P),L=n.bankBodies!==!1&&R?.things||null,A=H&&s?a(T):null,D=E(m,H,P,R);for(let q of t){let{mesh:N,c:Y,width:j}=q;if(!Y.cells)continue;let $=(q.runs||=[])[v-1]||={starts:new Int32Array(Y.cells.first.length),counts:new Int32Array(Y.cells.first.length),count:0,live:!1};if($.live=!n.lodRangeOff,!$.live||!N.visible||N.isolaOccluded)continue;let ne=Y.cells.groups[j];($.sight!==D||$.boxes!==ne||$.culled!==N.frustumCulled||!Nu($.pass,q.pass))&&(Ou(q,ne,H&&N.frustumCulled?u:null,N.frustumCulled?C:null,$),$.sight=D,$.boxes=ne,$.culled=N.frustumCulled,$.pass=q.pass),!$.count&&H&&N.frustumCulled&&(N.isolaOccluded=!0,h.push(N))}let B=null;if(s)for(let q of s.bodies){let{mesh:N}=q,Y=q.shown||=[];H&&q.frame&&q.frame!==B&&(B=q.frame,d.setFromProjectionMatrix(c.copy(q.frame).invert().premultiply(m)),M?.getDrawingBufferSize&&n.roomLevels!==!1?(l.setFromMatrixPosition(T.matrixWorld).applyMatrix4(q.frame),l.grain=qu.px/(.5*T.projectionMatrix.elements[5]*M.getDrawingBufferSize(f).y)):l.grain=0),H&&N.userData.early&&N.visible&&N.onBeforeRender(M,k,T);let j=H&&n.bodyRuns!==!1&&N.visible&&!N.isolaOccluded?s.pass(q,v-1,q.frame?d:u,q.indoors?A:g(q.frame||Op(N)?null:L,q.house&&P?.solid?n.houseSelf===!1?null:P.self||null:P),q.frame?l:null,A||P&&!P.solid?0:D):null;Y[v-1]=j,j&&!j.count&&(N.isolaOccluded=!0,h.push(N))}if(H&&Ns.length&&M?.getDrawingBufferSize&&n.faint!==!1){l.setFromMatrixPosition(T.matrixWorld);let q=.5*Math.abs(T.projectionMatrix.elements[5])*(M.getRenderTarget()?.height||M.getDrawingBufferSize(f).y);for(let N of Ns)N.visible&&!N.isolaOccluded&&Wl(N,l,q)&&(N.isolaOccluded=!0,h.push(N))}let W=g(L,P?.solid?P:null);if(W)for(let{mesh:q,drift:N}of r())(W===P||!Op(q))&&q.visible&&!q.isolaOccluded&&q.geometry.boundingBox&&W.hides(w.local(q,N))&&(q.isolaOccluded=!0,h.push(q));b(v,!0)},e.onAfterShadows=function(){y(),b(v),p&&p.apply(this,arguments)},e.onAfterRender=function(){z&&z.apply(this,arguments),v=Math.max(0,v-1),b(v)},()=>{y(),v=0,b(0)}}var f4=e=>e!==0&&(e&1)===0,Up=(e,t)=>e?t?Math.max(2,e&-2):e|1:0,Vp=(e,t,n)=>(e===4||e===6)&&t.length===(e-2)*3&&n.startsWith(t.join()+",");function $p(e,t,n,o,r,s){if(e.getY(t+n-1)===e.getY(t)&&e.getX(t+n-1)===e.getX(t))return 0;let a=o+Math.min(e.getY(t),e.getY(t+1))*s.y-r;if(!(a>.05&&a<.8))return 0;for(let i=t;i<t+2;i++)e.setY(i,e.getY(i)-(a+.02)/s.y);return a}function jp(e,t,n,o,r){let s=1/0,a=-1/0;for(let m=t;m<t+n;m++){let u=e.getY(m);u<s&&(s=u),u>a&&(a=u)}let i=o+s*r;return i>.03&&i<1&&(a-s)*r>.02?i+.02:0}function Kp(e,t,n,o,r){if(!(o>.05&&o<1))return 0;let s=1/0,a=-1/0;for(let i=t;i<t+n;i++){let m=e.getY(i);m<s&&(s=m),m>a&&(a=m)}if(o+s*r>.06||(a-s)*r<.02)return 0;for(let i=t;i<t+n;i++)e.setY(i,e.getY(i)+o/r);return o}function Xp(e,t,n){let o=r=>Math.max(-32767,Math.min(32767,Math.round(r)));for(let r=0;r<t.length;r++){let s=3*(t[r]+n[r]-2),a=s+3,i=s-6,m=s-3,u=0,h=0;for(let d=0;d<3;d++){let l=e[s+d]+e[a+d]-e[i+d]-e[m+d],f=e[a+d]-e[s+d];u+=l*l/4,h+=f*f}let c=Math.min(.8,.9*Math.sqrt(h)/Math.max(1,Math.sqrt(u)));for(let d=0;d<3;d++){let l=(e[s+d]+e[a+d])/2,f=l+c*(l-(e[i+d]+e[m+d])/2),v=.03*(e[a+d]-e[s+d]);e[s+d]=o(f-v),e[a+d]=o(f+v)}}}var u4=.27,d4=.23,Nl=.22;function Yp(e,t,n,o){let r=0,s=[0,0,0,0];for(let a=n;a<o;){if(!f4(t[a*4+3])){a++;continue}let i=a*3;a+=8;let m=0,u=0,h=!1,c=0,d=0,l=0,f=0,v=0,x=0;for(let y=0;y<4;y++){let b=i+y*6,_=e[b+3]-e[b],p=e[b+4]-e[b+1],z=e[b+5]-e[b+2],M=(e[b]+e[b+3])/2,k=(e[b+1]+e[b+4])/2,T=(e[b+2]+e[b+5])/2;s[y]=Math.sqrt(_*_+p*p+z*z),s[y]>u&&(u=s[y]),y&&(m+=Math.sqrt((M-f)**2+(k-v)**2+(T-x)**2),_*c+p*d+z*l<0&&(h=!0)),c=_,d=p,l=z,f=M,v=k,x=T}if(!m||!h&&u<=u4*m&&s[3]<=Nl*1.6*u)continue;r++;let E=Math.min(1,d4*m/u),w=0,S=0,g=0;for(let y=0;y<4;y++){let b=i+y*6,_=(e[b+3]-e[b])*w+(e[b+4]-e[b+1])*S+(e[b+5]-e[b+2])*g<0?-1:1,p=_*.5*E*(y===3&&s[3]>Nl*u?Nl*u/s[3]:1);for(let z=0;z<3;z++){let M=(e[b+z]+e[b+z+3])/2,k=p*(e[b+z+3]-e[b+z]);e[b+z]=Math.round(M-k),e[b+z+3]=Math.round(M+k)}w=e[b+3]-e[b],S=e[b+4]-e[b+1],g=e[b+5]-e[b+2]}}return r}async function Zp(e,t,n,o){let r=new Uint32Array(e.count+1),s=new Uint16Array(e.count),a=0;for(let i=0;i<e.count;i++){i&&!(i&16383)&&await o();let m=e.getX(i);r[i+1]=r[i]+m,s[i]=Math.round(t.getX(i)*65535),(!n||s[i]<32768||s[i]===65535)&&(a+=m)}return{fileStart:r,bph:s,capacity:a}}async function Qp(e,t,n,o,r=!1){let s=e.position,a=e.color,i=e._height4;if(Object.keys(e).length!==3||!s?.normalized||!a?.normalized||!i?.normalized||s.itemSize!==3||a.itemSize!==3||i.itemSize!==4||s.data?.stride!==4||a.data?.stride!==4||s.offset||a.offset||i.isInterleavedBufferAttribute||s.count!==a.count||s.count!==i.count||!(s.array instanceof Int16Array&&a.array instanceof Uint8Array&&i.array instanceof Uint8Array))return null;let m=s.array,u=a.array,h=i.array,c=t.length-1,d=t[c],l=r||d===s.count,f=l?m:new Int16Array(3*d),v=l?u:new Uint8Array(4*d);function x(E,w){let S=3*t[E],g=4*t[E];for(let y=E;y<w;y++){let b=4*t[y+1];for(let _=4*n[y];g<b;_+=4)f[S++]=m[_],f[S++]=m[_+1],f[S++]=m[_+2],v[g++]=u[_],v[g++]=u[_+1],v[g++]=u[_+2],v[g++]=h[_]}}for(let E=0;E<c;E+=8192)E&&await o(),x(E,Math.min(E+8192,c));return{position:new we(f.subarray(0,3*d),3,!0),paint(E,w,S){let g=new gf(v.subarray(4*w,4*S),4);E.setAttribute("color",new os(g,3,0,!0)),E.setAttribute("_height4",new os(g,1,3,!0))}}}var m4=2.823529411764706,p4=2,h4=130,Ol=e=>(e=Math.imul(e^e>>>15,739982445),e=Math.imul(e^e>>>12,695872825),((e^e>>>15)>>>0)/4294967296);function Jp(e,t,n=0,o=65536){let{nb:r,cnt:s,pat:a,root:i,phase:m,pos:u,hf:h,col:c}=e,d=new Uint32Array(r+1),l=new Map,f=new Map;for(let y=0;y<r;y++)d[y+1]=d[y]+s[y];let v=y=>a[y]*16+s[y],x=(y,b)=>(y+512)*1024+b+512,E=y=>[i[y*3]*1,i[y*3+2]*.68];for(let y=0;y<r;y++)if(m[y]<t){let[b,_]=E(y),p=x(Math.floor(b/256),Math.floor(_/256)),z=l.get(p);z||l.set(p,z=[]),z.push(y),z=f.get(v(y)),z||f.set(v(y),z=[]),z.push(y)}let w=new Float32Array(r);for(let y=0;y<r;y++)if(m[y]<t){let b=255;for(let _=d[y];_<d[y+1];_++)b=Math.min(b,h[_*4]);w[y]=b*m4}let S=(y,b,_)=>{let p=i[y*3+1]*.033,z=Math.floor(b/256),M=Math.floor(_/256),k=0,T=0;for(let H=z-1;H<=z+1;H++)for(let P=M-1;P<=M+1;P++)for(let R of l.get(x(H,P))||[]){if(w[R]>600)continue;let C=i[R*3]*1-b,L=i[R*3+2]*.68-_,A=1/(C*C+L*L+900);k+=A*(i[R*3+1]*.033-w[R]),T+=A}return T?p-k/T:0},g=0;for(let y=0;y<r;y++){if(m[y]<t||m[y]>=o)continue;let[b,_]=E(y),p=Ol(n+y),z=Ol(n+y+1540483477),M=p*6.283185307179586,k=380+380*z,T=b+k*Math.cos(M),H=_+k*Math.sin(M),P=v(y),R=-1,C=1/0,L=Math.floor(T/256),A=Math.floor(H/256),D=S(y,b,_);if(D>h4)continue;for(let $=0;$<=3&&($-1)*256<C;$++)for(let ne=L-$;ne<=L+$;ne++)for(let K=A-$;K<=A+$;K++)if(Math.max(Math.abs(ne-L),Math.abs(K-A))===$)for(let oe of l.get(x(ne,K))||[]){if(v(oe)!==P)continue;let ee=Math.hypot(i[oe*3]*1-T,i[oe*3+2]*.68-H)+p4*Math.abs(w[oe]-D);ee<C&&(C=ee,R=oe)}if(R<0){let $=f.get(P);if(!$)continue;R=$[Math.floor(z*$.length)]}let B=(Ol(n+y+461845907)-.5)*.9,W=Math.cos(B),q=Math.sin(B),N=d[y]*4,Y=d[R]*4,j=s[y]*4;for(let $=0;$<j;$+=4){let ne=u[Y+$],K=u[Y+$+2];u[N+$]=Math.round(W*ne+q*K),u[N+$+1]=u[Y+$+1],u[N+$+2]=Math.round(W*K-q*ne),h[N+$]=h[Y+$],c[N+$]=c[Y+$],c[N+$+1]=c[Y+$+1],c[N+$+2]=c[Y+$+2]}g++}return g}var Gl="ISOLA_meadow_codec",v4=843271497,ql=11,b0=1<<ql,eh=1<<23,S0=64,Il=S0+88,x4=0,g4=1,y4=11,w4=12,b4=13,S4=14,M4=24,rh=32,ah=rh+128,sh=ah+64,ih=sh+48,th=ih+8;var oh=e=>e>>>1^-(e&1),E4=255/720,ch=8192,k0=32768,_4=e=>{let t=Math.imul(e^e>>>16^1013904242,73244475);return t=Math.imul(t^t>>>15,739982445),t^=t>>>14,(t>>>8)%65535};function M0(e,t,n){e[t]=n-.5,e[t+1]=n+.5}function _0(e,t,n,o){return Math.round((n-(e[t]+e[t+1])*.5)*o)}function E0(e,t,n,o,r){let s=_0(e,t,n,r),a=n-.5-s*o,i=n+.5-s*o,m=a>e[t]?a:e[t],u=i<e[t+1]?i:e[t+1];return m<u?(e[t]=m,e[t+1]=u,!0):(e[t]=a,e[t+1]=i,!1)}var z4=(e,t)=>e>>t&1&&e>>t+1===0;function Fl(e,t,n,o,r,s,a){let i=new Float64Array(2),m=!1;for(let u=0;u<n;u++){if(z4(a,u))continue;if(!m){M0(i,0,e[(t+u)*4+o]),m=!0;continue}let h=e[(t+u)*4+o],c=_0(i,0,h,s),d=Math.round(c*r+i[0]),l=Math.round(c*r+i[1]);if(h!==d&&(h!==l||l===d)||!E0(i,0,h,r,s))return 0}return 1}function k4(e,t,n){let o=255;for(let s=0;s<n;s++)e[(t+s)*4]<o&&(o=e[(t+s)*4]);let r=0;for(let s=0;s<n;s++)e[(t+s)*4]===o&&(r|=1<<s);return r}function T4(e,t,n,o){let{nb:r,cnt:s,pat:a,root:i}=n,m=0,u=0,h=0;for(let d=0;d<r;d++){if(o.upTo&&n.phase[d]>=o.upTo)continue;let l=s[d]=e.res(x4,8,s[d]);a[d]=e.res(g4+(l<9?l:9),0,a[d]),m=i[d*3]=e.res(y4,m,i[d*3]),u=i[d*3+1]=e.res(w4,u,i[d*3+1]),h=i[d*3+2]=e.res(b4,h,i[d*3+2])}let c=new Uint32Array(r+1);for(let d=0;d<r;d++)c[d+1]=c[d]+s[d];nh(e,n,o,c,!0),t&&nh(t,n,o,c,!1)}function nh(e,t,n,o,r){let{nb:s,cnt:a,pat:i,phase:m,pos:u,hf:h,col:c}=t,d=e.enc,l=n.w,f=n.cw,v=n.cs,x=[n.step[0],n.step[2],n.step[1]],E=x.map(M=>1/M),w=new Float64Array(24),S=new Float64Array(32),g=new Float64Array(6),y=new Float64Array(3),b=[];for(let M of Object.keys(l)){let k=new Float64Array(256);l[M].forEach((T,H)=>{T&&T.forEach((P,R)=>P.forEach((C,L)=>{k[(H*4+R)*8+L]=C}))}),b[M]=k}let _=128,p=128,z=128;for(let M=0;M<s;M++){if(m[M]<ch!==r)continue;let k=o[M],T=a[M],H=i[M],P=H===0&&T===8?0:1,R=b[H],C=f[H],L=e.res(S4+(T<9?T:9),3,d?k4(h,k,T):0),A=e.res(M4+P,5,d?Fl(u,k,T,0,x[0],E[0],L)|Fl(u,k,T,1,x[1],E[1],L)<<1|Fl(u,k,T,2,x[2],E[2],L)<<2:0),D=0,B=0,W=0,q=!1;for(let j=0;j<T;j++){let $=(k+j)*4,ne=L>>j&1,K=ne&&L>>j+1===0,oe=rh+(P*8+(j<7?j:7))*8;if(K)u[$]=e.res(oe+6,-D,u[$]),u[$+2]=e.res(oe+6,-W,u[$+2]),u[$+1]=e.res(oe+6,-B,u[$+1]);else{if(j===0)y[0]=0,y[1]=0,y[2]=0;else if(R){let ae=w[0],te=w[1],I=w[2],Z=j*32;for(let F=1;F<j;F++){let O=S[F*4],V=S[F*4+1],ie=S[F*4+2],de=R[Z+F-1],me=R[Z+8+F-1];ae+=de*O-me*ie,I+=de*ie+me*O,te+=R[Z+16+F-1]*V+R[Z+24+F-1]*S[F*4+3]}y[0]=ae,y[1]=te,y[2]=I}else y[0]=w[(j-1)*3],y[1]=w[(j-1)*3+1],y[2]=w[(j-1)*3+2];for(let ae=0;ae<3;ae++){let te=$+ae;if(q&&A>>ae&1){let I=x[ae],Z=e.res(oe+3+ae,_0(g,ae*2,y[ae],E[ae]),d?_0(g,ae*2,u[te],E[ae]):0),F=Z*I+g[ae*2],O=Z*I+g[ae*2+1],V=Math.round(F),ie=Math.round(O);if(V===ie)u[te]=V;else{let de=(V+.5-F)/(O-F),me=de<0?0:de>=1?7:Math.floor(de*8);u[te]=V+e.res(ih+me,0,u[te]-V)}}else u[te]=e.res(oe+ae,Math.round(y[ae]),u[te])}}let ee=u[$],re=u[$+1],ce=u[$+2];if(w[j*3]=ee,w[j*3+1]=re,w[j*3+2]=ce,j){let ae=ee-w[0],te=ce-w[2];S[j*4]=ae,S[j*4+1]=re-w[1],S[j*4+2]=te,S[j*4+3]=Math.sqrt(ae*ae+te*te)}ne&&(D+=ee,B+=re,W+=ce),!K&&(q?(A&1&&E0(g,0,ee,x[0],E[0]),A&2&&E0(g,2,re,x[1],E[1]),A&4&&E0(g,4,ce,x[2],E[2])):(M0(g,0,ee),M0(g,2,re),M0(g,4,ce),q=!0))}let N=-1;for(let j=0;j<T;j++){let $=(k+j)*4,ne=L>>j&1,K=ah+(P*8+(j<7?j:7))*4,oe;if(ne&&N>=0)oe=e.res(K,N,h[$]);else{let ee=-1,re=-1;for(let ae=j-1;ae>=0;ae--){let te=h[(k+ae)*4];if(te>0&&te<255){ee=ae;break}re<0&&(re=ae)}let ce=ee>=0?1:2;if(ee<0&&(ee=re),ee>=0){let ae=Math.round(h[(k+ee)*4]+E4*(w[j*3+1]-w[ee*3+1]));ae=ae<0?0:ae>255?255:ae,oe=e.res(K+ce,ae,h[$])}else oe=e.res(K+3,0,h[$])}h[$]=oe,ne&&N<0&&(N=oe)}let Y=k*4;for(let j=0;j<T;j++){let $=(k+j)*4,ne=P*8+(j<7?j:7),K=sh+ne*3,oe=C&&C[j],ee,re,ce;if(j===0)ee=p,re=_,ce=z;else if(oe){let O=c[Y],V=c[Y+1],ie=c[Y+2],de=oe[0],me=oe[1],Q=oe[2];re=O+de[j-1],ee=V+me[j-1],ce=ie+Q[j-1];for(let se=1;se<j;se++){let ue=Y+se*4;re+=de[se-1]*(c[ue]-O),ee+=me[se-1]*(c[ue+1]-V),ce+=Q[se-1]*(c[ue+2]-ie)}}else re=c[$-4],ee=c[$-3],ce=c[$-2];let ae=e.res(K+1,Math.round(ee),c[$+1]),te=ae-ee,I=v[ne],Z=e.res(K,Math.round(re+I[0]*te),c[$]),F=e.res(K+2,Math.round(ce+I[1]*te),c[$+2]);c[$]=Z,c[$+1]=ae,c[$+2]=F,j===0&&(_=Z,p=ae,z=F)}}}function lh(e){let t=0,n=()=>{let a=0,i=0,m;do m=e[t++],a+=(m&127)*2**i,i+=7;while(m&128);return a},o=new Uint32Array(th*Il),r=new Uint8Array(th*b0),s=n();for(let a=0;a<s;a++){let i=n(),m=n(),u=0,h=0;for(let c=0;c<m;c++){u+=n();let d=n();o[i*Il+u]=d|h<<16,r.fill(u,i*b0+h,i*b0+h+d),h+=d}}return{fc:o,lut:r}}var z0=class{constructor(t,n,o){this.enc=!1,this.fc=t.fc,this.lut=t.lut,this.buf=n,this.p=4,this.x=(n[0]|n[1]<<8|n[2]<<16|n[3]<<24)>>>0,this.bits=o,this.bp=0,this.acc=0,this.nacc=0}raw(t){for(;this.nacc<t;)this.acc|=(this.bits[this.bp++]|0)<<this.nacc,this.nacc+=8;let n=this.acc&(1<<t)-1;return this.acc>>>=t,this.nacc-=t,n}res(t,n){let o=this.x,r=o&b0-1,s=this.lut[t<<ql|r],a=this.fc[t*Il+s];if(o=(a&65535)*(o>>>ql)+r-(a>>>16),o<eh){let u=this.buf;do o=(o<<8|u[this.p++])>>>0;while(o<eh)}if(this.x=o,s<S0)return n+oh(s);let i=s-S0,m=i>>2;return n+oh(((4|i&3)<<m|this.raw(m))+S0-4)}};function fh(e){let t=e instanceof Uint8Array?e:new Uint8Array(e),n=new DataView(t.buffer,t.byteOffset,t.byteLength);if(n.getUint32(0,!0)!==v4)throw new Error("meadow codec: not a packed meadow (or an older one)");let o=n.getUint32(4,!0),r=JSON.parse(new TextDecoder().decode(t.subarray(8,8+o)));return r.body=8+o,r}function A4(e,t){return{nb:e,nv:t,cnt:new Uint8Array(e),pat:new Uint8Array(e),root:new Int16Array(e*3),phase:new Uint16Array(e),pos:new Int16Array(t*4),hf:new Uint8Array(t*4),col:new Uint8Array(t*4)}}function uh(e,t,n,o,r,s=!1){let a=A4(n.nb,n.nv);for(let i=0;i<n.nb;i++)a.phase[i]=_4(n.b0+i);return T4(new z0(e,o.rans,o.bits),r?new z0(e,r.rans,r.bits):null,a,t),s&&!r&&Jp(a,ch,n.b0,s===!0?65536:s),R4(a)}var dh={position:[4,2,"v"],height:[4,1,"v"],color:[4,1,"v"],root:[4,2,"b"],phase:[2,2,"b"],count:[4,1,"b"],pattern:[4,1,"b"]};function R4(e){let{nb:t}=e,n=new Int16Array(t*4),o=new Uint16Array(t*2),r=new Uint8Array(t*4),s=new Uint8Array(t*4);for(let a=0;a<t;a++)n[a*4]=e.root[a*3],n[a*4+1]=e.root[a*3+1],n[a*4+2]=e.root[a*3+2],o[a*2]=e.phase[a],r[a*4]=e.cnt[a],s[a*4]=e.pat[a];return{position:e.pos.buffer,height:e.hf.buffer,color:e.col.buffer,root:n.buffer,phase:o.buffer,count:r.buffer,pattern:s.buffer}}function Ul(e,t,n,o){let r=t instanceof Uint8Array?t:new Uint8Array(t),s=e.body+e.tablesLength+o.a,a={rans:r.subarray(s,s+o.aRans),bits:r.subarray(s+o.aRans,s+o.aRans+o.aBits)},i=null;if(n){let m=n instanceof Uint8Array?n:new Uint8Array(n);i={rans:m.subarray(o.b,o.b+o.bRans),bits:m.subarray(o.b+o.bRans,o.b+o.bRans+o.bBits)}}return{a,b:i}}function Vl(e,t){return(t instanceof Uint8Array?t:new Uint8Array(t)).subarray(e.body,e.body+e.tablesLength)}async function mh({o:e,mat:t,name:n,table:o,meshes:r,homeInverse:s,groundY:a,ground:i,footprint:m,half:u,maxWidth:h,knobs:c,rootQuant:d,windify:l,breathe:f,expanded:v}){let x=e.geometry,E=o.geometry||o.children[0]?.geometry,w=x.userData||{};zt({type:"stage",stage:"expanding"});let S=w.patterns||[],g={root:E.attributes.position,col:E.attributes.color||null,ph:E.attributes._phase,cnt:E.attributes._count,pat:E.attributes._pattern},y=!!x.attributes.color,b=g.root.count,_=x.attributes.position.count,p=performance.now();o.updateWorldMatrix(!0,!1);let z=(o.geometry?o:o.children[0]).matrixWorld,M=new X,k=Uint16Array.from({length:b},(Q,se)=>g.pat.getX(se)),T=S.map(Q=>Q.join()===Ti),H=S.map(Q=>Q.length/3),P=S.map(Q=>Q.join()===Ti?Bu:Q),R=Ru(x,e.scale,s,i,m),C=u,{fileStart:L,bph:A,capacity:D}=await Zp(g.cnt,g.ph,C,f),B=new Int16Array(D*4),W=y?null:new Uint8Array(D*3),q=new Uint16Array(D),N=0,Y=S.map(Q=>Vp(Math.max(...Q)+1,Q,Ti)),j=[],$=[],ne=new Uint32Array(b+1),K=new Float32Array(b*3);for(let Q=0;Q<b;Q++){(Q&16383)===0&&Q&&await f({type:"stage",stage:"expanding",frac:.6*Q/b});let se=Math.round(g.root.getX(Q)*32767),ue=Math.round(g.root.getY(Q)*32767),ve=Math.round(g.root.getZ(Q)*32767);M.set(se,ue,ve).divideScalar(32767).applyMatrix4(z),K[Q*3]=M.x,K[Q*3+1]=M.y,K[Q*3+2]=M.z;let Se=L[Q+1]-L[Q],Me=A[Q];if(ne[Q]=N,A[Q]=Me===65535?0:Me,C&&A[Q]>=k0)continue;let Re=R(M.x,M.y,M.z,L[Q],Se,A[Q]/65535),He=Re?Se:C?0:Se&1;if(!He)continue;let Ee=Re?Tu(M.x,M.y,M.z,s,a,x.attributes.position,L[Q],e.scale):0;Re&&!Y[k[Q]]&&(Ee-=jp(x.attributes.position,L[Q],Se,M.y+Ee-a(M.x,M.z),e.scale.y)),Re&&Y[k[Q]]&&(j.push(N),$.push(Se),$p(x.attributes.position,L[Q],Se,M.y,a(M.x,M.z),e.scale)),Re&&(Ee-=Kp(x.attributes.position,L[Q],Se,M.y+Ee-a(M.x,M.z),e.scale.y));let Ce=ue+Math.round(Ee*(32767/z.elements[5])),mt=Up(Re,Se===8&&T[k[Q]]);for(let rt=0;rt<He;rt++){let St=(N+rt)*4;B[St]=se,B[St+1]=Ce,B[St+2]=ve,B[St+3]=mt,q[N+rt]=Me}if(W){let rt=Math.round(g.col.getX(Q)*255),St=Math.round(g.col.getY(Q)*255),ro=Math.round(g.col.getZ(Q)*255);for(let jt=0;jt<He;jt++)W[(N+jt)*3]=rt,W[(N+jt)*3+1]=St,W[(N+jt)*3+2]=ro}N+=He}ne[b]=N,L[b]!==_&&console.warn("meadow repack: vertex count mismatch",L[b],_);let oe=Q=>ne[Q+1]>ne[Q]&&B[ne[Q]*4+3]!==0;{let Q=new X,se=new Mt,ue=new X;z.decompose(Q,se,ue),Math.abs(se.w)<.9999&&console.warn("meadow repack: the table node is rotated; roots will be off"),d.c.value.copy(Q),d.h.value.copy(ue)}x.attributes._height&&!x.attributes._height4&&(x.setAttribute("_height4",x.attributes._height),x.deleteAttribute("_height"));let ee={},re=Q=>{let se=Q.isInterleavedBufferAttribute?Q.data.array:Q.array,ue=Q.itemSize,ve=Q.isInterleavedBufferAttribute?Q.data.stride:ue,Se=Q.isInterleavedBufferAttribute?Q.offset:0,Me=new se.constructor(N*ue);for(let Re=0;Re<b;Re++){let He=ne[Re+1]-ne[Re];if(!He)continue;let Ee=ne[Re]*ue,Ce=L[Re]*ve+Se;for(let mt=0;mt<He;mt++,Ee+=ue,Ce+=ve)for(let rt=0;rt<ue;rt++)Me[Ee+rt]=se[Ce+rt]}return new we(Me,ue,Q.normalized)},ce=await Qp(x.attributes,ne,L,f,!C);if(ce){ee.position=ce.position,Xp(ce.position.array,j,$);for(let Q=0;Q<b;Q+=32768)Yp(ce.position.array,B,ne[Q],ne[Math.min(b,Q+32768)]),await f()}else for(let[Q,se]of Object.entries(x.attributes))ee[Q]=N<_?re(se):se;C&&await f(),ee._root3q=new we(B.subarray(0,N*4),4,!0),ee._phase=new we(q.subarray(0,N),1,!0),W&&(ee.color=new we(W.subarray(0,N*3),3,!0));let ae=(Q,se,ue)=>Q.isInterleavedBufferAttribute?new os(Q.data,Q.itemSize,Q.offset+se*Q.data.stride,Q.normalized):new we(Q.array.subarray(se*Q.itemSize,ue*Q.itemSize),Q.itemSize,Q.normalized),te=E.userData||{},I=Fp(ee,ne,e.scale,z,h,c),Z=te.bladeChunks&&te.bladeChunks.length?te.bladeChunks:[{bladeStart:0,bladeCount:b}],F=(Q,se)=>M.set(Q[se],Q[se+1],Q[se+2]).divideScalar(32767).applyMatrix4(z).toArray().map(Math.fround),O=(Q,se,ue)=>{if(!Q.runs)return V(se,ue);let ve=Math.ceil(Q.bladeCount/4),Se=Q.runs.slice(Math.floor((se-Q.bladeStart)/ve),Math.ceil((ue-Q.bladeStart)/ve)),Me=Se.map(He=>F(He,0)),Re=Se.map(He=>F(He,3));return{min:[0,1,2].map(He=>Math.min(...Me.map(Ee=>Ee[He]))),max:[0,1,2].map(He=>Math.max(...Re.map(Ee=>Ee[He])))}};function V(Q,se){let ue=1/0,ve=1/0,Se=1/0,Me=-1/0,Re=-1/0,He=-1/0;for(let Ee=Q*3;Ee<se*3;Ee+=3){let Ce=K[Ee],mt=K[Ee+1],rt=K[Ee+2];ue=Math.min(ue,Ce),ve=Math.min(ve,mt),Se=Math.min(Se,rt),Me=Math.max(Me,Ce),Re=Math.max(Re,mt),He=Math.max(He,rt)}return{min:[ue,ve,Se],max:[Me,Re,He]}}let ie=[];for(let Q=0;Q<Z.length;Q++){let se=Z[Q],ue=se.bladeStart+se.bladeCount,{min:ve,max:Se}=O(se,se.bladeStart,ue),Me=se.max?[0,1,2].map(Ce=>Math.max(se.max[Ce]-Se[Ce],ve[Ce]-se.min[Ce],0)):[1,1,1],Re=Math.ceil(se.bladeCount/4),He=C?ne:L,Ee=se.bladeStart;for(;Ee<ue;){let Ce=Ee,mt=0;for(;Ce<ue&&Ce-Ee<Re;){let Ke=He[Ce+1]-He[Ce];if(mt+Ke>65535)break;mt+=Ke,Ce++}Ce===Ee&&(Ce=Ee+1);let rt=1048576,St=I(Ee,Ce),{tileOf:ro}=St,jt=new Float64Array(Ce-Ee),uo=0,Wt=0,gr=0;for(let Ke=Ee;Ke<Ce;Ke++)oe(Ke)&&(jt[uo++]=(ro[Ke-Ee]*65536+A[Ke])*rt+(Ke-Ee),Wt+=H[k[Ke]]||0,gr+=P[k[Ke]]?.length||0);jt.subarray(0,uo).sort();let vn=new Uint16Array(Wt*3+gr),Ko=new Float32Array(uo),xn=new Uint32Array(uo),Kn=new Uint32Array(uo),Xo=Wt*3,Xn=ne[Ee],ai=ne[Ce],ea=0,si=0,Eo=Xo;St.first=new Uint32Array(St.groups[0].length+1).fill(uo),delete St.tileOf;for(let Ke=0;Ke<uo;Ke++){let Yn=Ee+jt[Ke]%rt,pc=A[Yn];for(;si<=ro[Yn-Ee];)St.first[si++]=Ke;let ii=S[k[Yn]],ci=ne[Yn]-Xn;for(let U=0;U<ii.length;U++)vn[ea++]=ci+ii[U];Ko[Ke]=Math.fround(pc/65535),xn[Ke]=ea;let G=P[k[Yn]];for(let U=0;U<G.length;U++)vn[Eo++]=ci+G[U];Kn[Ke]=Eo}let{min:Ja,max:ta}=O(se,Ee,Ce);for(let Ke=0;Ke<3;Ke++)Ja[Ke]-=Me[Ke],ta[Ke]+=Me[Ke];ie.push({vA:Xn,vB:ai,index:vn,min:Ja,max:ta,lodR1:Ko,lodEnd:xn,slimEnd:Kn,whole:Xo,cells:St}),Ee=Ce}await f({type:"stage",stage:"expanding",frac:.6+.4*(Q+1)/Z.length})}o.removeFromParent(),E.dispose(),v(),console.info(`meadow repack: ${b} blades, ${N+" of "+_+(C?" verts (phone: half the blades)":" verts")}, ${S.length} patterns, ${ie.length} sub-chunks (uint16) expanded in ${(performance.now()-p).toFixed(0)} ms`),e.updateWorldMatrix(!0,!1);let de=new X;e.matrixWorld.decompose(new X,new Mt,de),t.vertexColors=!0,t.needsUpdate=!0,l(t,"blade",!0,de.toArray(),!0,!0,!0);let me=[];ie.forEach((Q,se)=>{let ue=new We;for(let[Me,Re]of Object.entries(ee))ue.setAttribute(Me,ae(Re,Q.vA,Q.vB));ce&&ce.paint(ue,Q.vA,Q.vB),ue.setIndex(new we(Q.index,1)),Q.index=null;let ve=new Ye;ve.min.set(...Q.min).divide(e.scale),ve.max.set(...Q.max).divide(e.scale),ue.boundingBox=ve,ue.boundingSphere=ve.getBoundingSphere(new yn),ue.userData=x.userData;let Se;se===0?(Se=e,e.geometry=ue):(Se=new Te(ue,e.material),Se.name=e.name+"_c"+se,Se.userData=e.userData,Se.castShadow=e.castShadow,Se.receiveShadow=e.receiveShadow,e.parent.add(Se),Se.position.copy(e.position),Se.quaternion.copy(e.quaternion),Se.scale.copy(e.scale),r.push(Se)),me.push(Se),zn.push({mesh:Se,c:Q})}),x.dispose(),console.info(`blades: ${me.length} frustum-culled sub-chunks`),e.userData.keepPainted=!0,e.userData.shadowRole={material:n,cast:!1,receive:!0,response:"meadow"}}var Os=-3.52,ph=.812,T0=.28,L4=.015,{abs:H4,floor:hh,max:B4,min:vh,round:xh}=Math;function D4(e){let t=gt.x[0]+.12,n=gt.x[1]-.12,o=vh(Os-gt.z[0],gt.z[1]-Os)-.12,r=xh((n-t)/T0),s=xh((o-.06)/T0),a=new X,i=[],m=[],u=[0,1].map(()=>new Float32Array((r+1)*(s+1)).fill(1/0));for(let[h,c]of e)for(let d=0;d<h.count;d++){a.fromBufferAttribute(h,d).applyMatrix4(c);let l=H4(a.z-Os),f=hh((a.x-t)/T0),v=hh((l-.06)/T0),x=a.y+ph*l,E=u[a.z>Os?1:0];for(let w of[f,f+1])for(let S of[v,v+1])w>=0&&w<=r&&S>=0&&S<=s&&(E[S*(r+1)+w]=vh(E[S*(r+1)+w],x))}return u.forEach((h,c)=>{let d=i.length/3,l=0;for(let f of h)f<1/0&&(l=B4(l,f));if(l)for(let f=0;f<=s;f++)for(let v=0;v<=r;v++){let x=h[f*(r+1)+v],E=.06+(o-.06)*f/s;if(i.push(t+(n-t)*v/r,(x<1/0?x:l-.25)-ph*E-L4,Os+(c?E:-E)),v&&f){let w=d+f*(r+1)+v;m.push(w,w-1,w-r-1,w-1,w-r-2,w-r-1)}}}),{pos:i,index:m}}function gh(e,t,n){let o=new _e().copy(n.matrixWorld).invert(),r=[];e.traverse(u=>{let h=u.material?.name,c=u.isMesh&&u.geometry.attributes.position;c&&(h===t.materials.roofPaint1||h===t.materials.roofPaint2)&&(c.array||c.data?.array)&&(u.updateWorldMatrix(!0,!1),r.push([c,o.clone().multiply(u.matrixWorld)]))});let{pos:s,index:a}=D4(r);if(!a.length)return null;let i=new We;i.setAttribute("position",new Oe(s,3)),i.setAttribute("normal",new Oe(s.map((u,h)=>h%3===1?1:0),3)),i.setIndex(a);let m=new Te(i,new ft({color:3809557,side:Ue}));return m.name="The boards under the tiles",m.userData.houseWarp=m.userData.keepPainted=!0,n.add(m),m}var C4=({planes:e},{min:t,max:n})=>!!e&&e.every(({normal:{x:o,y:r,z:s},constant:a})=>o*(o>0?t.x:n.x)+r*(r>0?t.y:n.y)+s*(s>0?t.z:n.z)+a>=1e-6),$l=128,Sh=2400,yh=2;function P4(e,t=Sh){let n=e.geometry,o=n?.attributes.position,r=e.material;return!!(e.isMesh&&!e.isSkinnedMesh&&!e.isInstancedMesh&&!e.isBatchedMesh&&!n.isInstancedBufferGeometry&&e.frustumCulled&&!Array.isArray(r)&&!n.groups.length&&!n.morphAttributes.position&&!n.userData.dynamic&&!e.userData.dynamic&&o&&!o.isGLBufferAttribute&&(o.isInterleavedBufferAttribute?o.data.array:o.array)&&(!n.index||n.index.array)&&(n.index?n.index.count:o.count)>=t*3)}var W4=new _e;function wh(e,t,n,o=e.geometry.attributes.position,r=null){let s=(r?W4.multiplyMatrices(r,e.matrixWorld):e.matrixWorld).elements,a=t?t.length:o.count,i=o.isInterleavedBufferAttribute?o.data.array:o.array,m=o.isInterleavedBufferAttribute?o.data.stride:o.itemSize,u=o.offset||0,h=o.normalized?i instanceof Int16Array?1/32767:i instanceof Uint16Array?1/65535:i instanceof Int8Array?1/127:1/255:1,c=[];for(let d=0;d<a;d+=$l*3){let l=new Ye,{min:f,max:v}=l;for(let x=d,E=Math.min(a,d+$l*3);x<E;x++){let w=(t?t[x]:x)*m+u,S=i[w]*h,g=i[w+1]*h,y=i[w+2]*h,b=s[0]*S+s[4]*g+s[8]*y+s[12],_=s[1]*S+s[5]*g+s[9]*y+s[13],p=s[2]*S+s[6]*g+s[10]*y+s[14];b<f.x&&(f.x=b),b>v.x&&(v.x=b),_<f.y&&(f.y=_),_>v.y&&(v.y=_),p<f.z&&(f.z=p),p>v.z&&(v.z=p)}c.push(l.expandByScalar(n))}return c}function Mh(){let e=[],t=new WeakSet,n=[],o={};function r(c,d=.02,l=!1){if(t.has(c)||!P4(c,l||c.userData.houseWarp?1:Sh))return null;t.add(c),c.updateWorldMatrix(!0,!1);let f=c.geometry,v=new Map,x=c.matrixWorld.clone(),E=l?.isMatrix4?n.find(S=>S.equals(l))||n[n.push(l.clone())-1]:null;for(let S of new Set([f.index,c.userData.lod?.near,c.userData.lod?.far,...(c.userData.lod?.fine||[]).map(g=>g.index)])){if(S===void 0||S&&!S.array)continue;let g=wh(c,S?S.array:null,d,void 0,E),y=new Ye;for(let b of g)y.union(b),E&&(b.room=!0,b.slack=Math.max(0,d-.02));v.set(S||o,{boxes:g,all:y,bytes:S?S.array.BYTES_PER_ELEMENT:1,count:S?S.count:f.attributes.position.count})}let w={mesh:c,g:f,at:x,levels:v,runs:[],stray:d,indoors:!!l,frame:E,house:!!c.userData.houseWarp,own:c.onBeforeRender!==ia.prototype.onBeforeRender&&!c.userData.early,most:Math.max(...[...v.values()].map(S=>S.boxes.length))};return e.push(w),w}function s(c,d=null){let l=e.find(E=>E.mesh===c),f=c.userData.lod,v=c.geometry.attributes.position;if(!l||!f||!l.at.equals(c.matrixWorld))return;let x=d?{array:d,itemSize:3,count:d.length/3}:v;if(x.isInterleavedBufferAttribute?x.data.array:x.array){for(let E of[f.near,f.far,...(f.fine||[]).map(w=>w.index)])if(E?.array&&!l.levels.has(E)){let w=wh(c,E.array,l.stray,x,l.frame),S=new Ye;for(let g of w)S.union(g),l.frame&&(g.room=!0,g.slack=Math.max(0,l.stray-.02));l.levels.set(E,{boxes:w,all:S,bytes:E.array.BYTES_PER_ELEMENT,count:E.count}),w.length>l.most&&(l.most=w.length,l.runs.length=0)}}}function a(c,d,{whole:l,ranges:f,boxes:v,levels:x},E){let w=e.find(y=>y.mesh===c);if(!w||!w.frame||w.own||!w.levels.has(c.geometry.index))return!1;let S=[],g=new Ye;for(let y=0;y<v.length;y+=6){let b=new Ye;b.min.fromArray(v,y),b.max.fromArray(v,y+3),b.expandByScalar(w.stray),b.room=!0,b.slack=Math.max(0,w.stray-.02),S.push(b),g.union(b)}return w.levels.set(d,{boxes:S,all:g,bytes:d.array.BYTES_PER_ELEMENT,count:l,ranges:f,levels:x,errors:E}),S.length>w.most&&(w.most=S.length,w.runs.length=0),c.geometry.setIndex(d),c.geometry.setDrawRange(0,l),!0}let i={starts:new Int32Array(1),counts:new Int32Array(1),count:0,drawn:0};function m(c,d,l,f,v=null,x=0){let{mesh:E,g:w,at:S}=c,g=E.geometry===w?c.levels.get(w.index||o):null;if(!g||!E.frustumCulled||!S.equals(E.matrixWorld))return null;let{count:y}=g,b=c.runs[d]||={starts:new Int32Array(c.most),counts:new Int32Array(c.most),count:0,drawn:0},_=Math.max(0,w.drawRange.start),p=Math.min(y,_+w.drawRange.count),z=v?v.grain:0;return x&&b.sight===x&&b.level===g&&b.block===f&&b.grain===z&&b.from===_&&b.upto===p?b.said:(b.sight=x,b.level=g,b.block=f,b.grain=z,b.from=_,b.upto=p,b.said=u(c,g,b,l,f,v,_,p))}function u(c,d,l,f,v,x,E,w){let{boxes:S,bytes:g}=d;if(l.count=l.drawn=0,!f.intersectsBox(d.all))return l;let y=C4(f,d.all);if(v?.apart?.(d.all)&&(v=null),c.own)return S.some(M=>(y||f.intersectsBox(M))&&!(v&&v.hides(M)))?null:i;if(d.ranges){let{ranges:M,levels:k,errors:T}=d,H=0,P=-1;for(let R=0;R<S.length;R++){let C=S[R];if(!(y||f.intersectsBox(C))||v&&v.hides(C))continue;let L=0;if(x){let B=Math.max(C.min.x-x.x,0,x.x-C.max.x),W=Math.max(C.min.y-x.y,0,x.y-C.max.y),q=Math.max(C.min.z-x.z,0,x.z-C.max.z),N=Math.sqrt(B*B+W*W+q*q)*x.grain;for(;L<T.length&&T[L]<=N;)L++}let A=M[(R*k+L)*2],D=M[(R*k+L)*2+1];D&&(A===P?l.counts[H-1]+=D:(l.starts[H]=A*g,l.counts[H++]=D),P=A+D,l.drawn+=D)}return l.count=H,l}let b=$l*3,_=0,p=-yh-2,z=0;for(let M=Math.floor(E/b),k=Math.min(S.length,Math.ceil(w/b));M<k;M++){if(!(y||f.intersectsBox(S[M]))||v&&v.hides(S[M]))continue;let T=Math.max(E,M*b),H=Math.min(w,(M+1)*b);_&&M-p<=yh+1?l.counts[_-1]+=H-z:(l.starts[_]=T*g,l.counts[_++]=H-T),p=M,z=H}l.count=_;for(let M=0;M<_;M++)l.drawn+=l.counts[M];return l}return{add:r,boxesNow:c=>e.find(l=>l.mesh===c&&!l.frame)?.levels.get(c.geometry.index||o)?.boxes||null,has:c=>e.some(d=>d.mesh===c),levelsOf:s,graded:a,pass:m,bodies:e}}var bh={path_shale:.3,"The log store":.05,"The garden tools":.05,"The boat gear":.05,path_grass:1,wall_grass:1,front_border:1};function Ir(e,t){if(!e.isMesh)return 0;if(e.name.startsWith("seedheads_")||e.name.startsWith("reedbed_"))return 1;if(bh[e.name])return bh[e.name];let n=e.material?.name||"";return e.userData.houseWarp?.22:n===t.materials.pier||n==="WEB_island_mat"?.15:e.name.includes(t.substrings.bench)?.06:0}var{PI:dr,abs:Eh,asin:_h,atan2:zh,cos:N4,floor:kh,hypot:Th,max:Gr,min:Ua,sin:O4,tan:Ah}=Math,jl=.5*dr/180,Kl=.4,F4=.3,Rh=3200,Lh=-.4,Hh=.3;function Bh(e){let{N:t,x0:n,z0:o,cw:r,ch:s,h:a}=e,i=new Float32Array(t*t).fill(-9);for(let h=0;h<t-1;h++)for(let c=0;c<t-1;c++){let d=h*t+c;i[d]=Ua(a[d],a[d+1],a[d+t],a[d+t+1])}let m=n+t*r,u=o+t*s;return function(c,d){let l=c.matrixWorld.elements,f=c.projectionMatrixInverse.elements,v=l[12],x=l[13],E=l[14],w=zh(-l[10],-l[8]),S=0,g=0,y=-dr/2,b=dr/2;if(!(x>1))return!0;for(let T=0;T<16;T++){let H=T%4/2-1,P=[H,1,-H,-1][T>>2],R=[-1,H,1,-H][T>>2],C=f[0]*P+f[8]*1+f[12],L=f[5]*R+f[9]*1+f[13],A=l[0]*C+l[4]*L-l[8],D=l[1]*C+l[5]*L-l[9],B=l[2]*C+l[6]*L-l[10],W=_h(D/Th(A,D,B));if(Eh(W)>1.35)return!0;let q=zh(B,A)-w;q>dr&&(q-=2*dr),q<-dr&&(q+=2*dr),S=Ua(S,q),g=Gr(g,q),y=Gr(y,W),b=Ua(b,W)}if(Eh(_h(-l[9]))>1.2||g-S>dr)return!0;if(b=Gr(b-.06,-1.5),y+=.06,S-=jl,g+=jl,b>=0)return!1;let _=Gr(0,(x-Hh)/Ah(-b)-Kl),p=y<-.002?Ua(Rh,(x-Lh)/Ah(-y)):Rh,z=-1,M=0,k=0;for(let T=w+S;;T+=jl){let H=N4(T),P=O4(T),R=_;for(;R<p;R+=Kl){let L=v+H*R,A=E+P*R;if(L<n||A<o||L>=m||A>=u||!(i[Gr(0,kh((A-o)/s-.5))*t+Gr(0,kh((L-n)/r-.5))]>F4))break}let C=R<p?Gr(.1,R-Kl):p;if(z>=0&&(C<p||z<p)){if(!d)return!0;let L=Ua(C,z);for(let A of[Lh,Hh])for(let D of[L,p])for(let[B,W]of[[H,P],[M,k]]){if(!d.through(v+B*D,A,E+W*D))return!0;let q=Ua(1,2*c.near/Th(D,A-x));if(d.through(v+B*D*q,x+(A-x)*q,E+W*D*q))return!0}}if(z=C,M=H,k=P,T>w+g)return!1}}}var{abs:A0,atan2:R0,ceil:Dh,cos:Xl,floor:Fs,max:qs,min:q4,PI:Yl,sin:Zl,sqrt:Ch}=Math,L0=(e,t)=>Ch(e*e+t*t),wo=300,Va=.5,I4=84,mr=Dh(I4/Va),G4=.06,U4=.1,Ql=.06,V4=.2,$4=0;function Ph(e,t=.02){let{N:n,x0:o,z0:r,cw:s,ch:a,h:i}=e,m=new Float32Array(wo*mr),u=new Float32Array(wo),h=NaN,c=0,d=0,l=0,f=2*Yl/wo,v=0,x=!0,E=0,w=new Float64Array(n*n).fill(-9);for(let k=0;k<n-1;k++)for(let T=0;T<n-1;T++){let H=k*n+T;w[H]=q4(i[H],i[H+1],i[H+n],i[H+n+1])}let S=new Float64Array(mr),g=new Float64Array(mr),y=new Int32Array(wo);function b(k){y[k]=E;let T=n-1,H=t+G4,P=Xl(l+k*f),R=Zl(l+k*f),C=-1/0,L=x,A=0;for(let D=0,B=k*mr;D<mr;D++,B++){let W=S[D],q=Fs((h+P*W-o)/s-.5),N=Fs((d+R*W-r)/a-.5),Y=q<0||N<0||q>=T||N>=T?-9:w[N*n+q];if(Y<H)C=-1/0,L=!1;else{let j=(Y-U4-c)/g[D];j>C&&(C=j),L&&(A=g[D])}m[B]=C}u[k]=A}function _(k){if(!(k.y<t-.2))return!1;if(A0(k.x-h)+A0(k.y-c)+A0(k.z-d)<Ql)return!0;h=k.x,c=k.y,d=k.z,E=++$4;let T=o+n*s,H=r+n*a;if(v=Fs(L0(qs(o-h,0,h-T),qs(r-d,0,d-H))/Va)*Va,x=v<4,l=-Yl,f=2*Yl/wo,!x){let P=R0((r+H)/2-d,(o+T)/2-h),R=Xl(P),C=Zl(P),L=0;for(let A of[o-h,T-h])for(let D of[r-d,H-d])L=qs(L,A0(R0(R*D-C*A,R*A+C*D)));l=P-L,f=2*L/(wo-1)}for(let P=0;P<mr;P++)S[P]=v+(P+.5)*Va,g[P]=v+(P+1)*Va;return!0}function p(k){return k.bank>>1!==E&&(k.bank=E*2+(M(k)?1:0)),(k.bank&1)===1}let z={hides(k){return k.rim>>1!==E&&(k.rim=E*2+(M(k,V4)?1:0)),(k.rim&1)===1}};function M({min:k,max:T},H=0){let P=qs(k.x-h,0,h-T.x),R=qs(k.z-d,0,d-T.z),C=L0(P,R)-Ql,L=Fs((C-v)/Va)-2;if(L<0||L>=mr)return!1;let A=(k.x+T.x)/2-h,D=(k.z+T.z)/2-d,B=R0(D,A),W=L0(T.x-k.x,T.z-k.z)/2,q=L0(A,D);if(q<2*W)return!1;let N=W/Ch(q*q-W*W),Y=q+W,j=(T.y+H-c+Ql)/C,$=x?B-l:R0(Zl(B-l-f*wo/2),Xl(B-l-f*wo/2))+f*wo/2,ne=Fs(($-N)/f)-1,K=Dh(($+N)/f)+1;if(!x&&(ne<0||K>=wo))return!1;for(let oe=ne;oe<=K;oe++){let ee=(oe%wo+wo)%wo;if(y[ee]!==E&&b(ee),!(m[ee*mr+L]>j)||u[ee]&&Y>u[ee]-1)return!1}return!0}return{from:_,hides:p,things:z}}function j4(e,t){let n=e.index.array,o=n.length/3,r=new Float32Array(o);for(let h=0;h<o;h++)r[h]=t(n[h*3]);let s=4096,a=new Uint32Array(s+1),i=h=>Math.min(s-1,Math.max(0,h*s|0));for(let h=0;h<o;h++)a[i(r[h])+1]++;for(let h=0;h<s;h++)a[h+1]+=a[h];let m=new(e.attributes.position.count>65535?Uint32Array:Uint16Array)(n.length),u=new Float32Array(o);for(let h=0;h<o;h++){let c=a[i(r[h])]++;m[c*3]=n[h*3],m[c*3+1]=n[h*3+1],m[c*3+2]=n[h*3+2],u[c]=r[h]}return e.setIndex(new we(m,1)),u}var K4=(e,t)=>{let n=0,o=e.length;for(;n<o;){let r=n+o>>1;e[r]>t?o=r:n=r+1}return n*3},Is=(e,t,n)=>{let o=Math.min(Math.max((n-e)/(t-e),0),1);return o*o*(3-2*o)};function Wh({keep:e=.76,mirrorKeep:t=.76,scale:n=1,mirrorScale:o=1,far:r=null}){let s={uLeafKeep:{value:e},uLeafScale:{value:n}},a=null,i=null,m=e,u=n,h=null,c=0;function d(v,x,E=!1){let w=v.geometry.index.count;if(h=E?Mm(v.geometry,x,e):null,i=h?null:j4(v.geometry,x),a=v,l(m,u),h){let S=null,g=v.geometry;v.onBeforeShadow=()=>{S={...g.drawRange},Xc(g,h,m,1,!0)},v.onAfterShadow=()=>{S&&g.setDrawRange(S.start,S.count),S=null}}console.info(`leaf cards: ${w/3} triangles sorted by seed; the main pass draws ${(v.geometry.drawRange.count/w*100).toFixed(0)} %`)}function l(v,x,E=!1){s.uLeafKeep.value=v,s.uLeafScale.value=x,h?Xc(a.geometry,h,v,c,E):a&&a.geometry.setDrawRange(0,K4(i,v))}function f(v,x=0){if(c=r?Is(10,17,v)+Is(18,30,v):Is(Math.max(10,.017*x),Math.max(18,.034*x),v)+Is(Math.max(28,.049*x),Math.max(52,.096*x),v),u=n*(1+.15*Math.min(c,1)+.33*Math.max(c-1,0)),r){let E=Is(r.from,r.to,v);m=e+(r.keep-e)*E,u=Math.min(u,1.5)*(1+((r.scale||1)-1)*E)}return m}return{uniforms:s,attach:d,update:f,main:()=>l(m,u),mirror:()=>l(Math.min(t,m*(t/e)),r?u:o,!0),keep:e}}var Nh=!1;function qn(e){Nh||(Nh=!0,zt({type:"error",message:e}));let t=document.getElementById("loading");t||(t=document.createElement("div"),t.id="loading",document.body.appendChild(t)),t.style.opacity=1,t.classList.add("failed"),t.textContent=e+" ";let n=document.createElement("button");n.textContent="Try again",n.style.font="inherit",n.style.marginLeft="8px",n.addEventListener("click",()=>location.reload()),t.appendChild(n)}function Oh(){let e=document.getElementById("loading");return!!e&&e.isConnected&&e.style.opacity!=="0"}function Fh(e){addEventListener("error",()=>{Oh()&&qn("The island could not load.")}),addEventListener("unhandledrejection",()=>{Oh()&&qn("The island could not load.")}),e.domElement.addEventListener("webglcontextlost",t=>{t.preventDefault(),qn("The graphics context was lost.")}),e.domElement.addEventListener("webglcontextrestored",()=>{location.reload()})}function qh(e,t=6e3){let n=document.createElement("div");n.textContent=e,Object.assign(n.style,{position:"fixed",left:"50%",bottom:"18px",transform:"translateX(-50%)",color:"#efe9dc",font:"12px ui-monospace, Menlo, monospace",opacity:"0.85",pointerEvents:"none",textShadow:"0 1px 3px rgba(20,20,40,.7)",transition:"opacity .6s"}),document.body.appendChild(n),setTimeout(()=>{n.style.opacity="0",setTimeout(()=>n.remove(),700)},t)}function Ih(e,{phone:t,still:n,off:o,plain:r,ktx2Code:s,withTextures:a,decodeWorkers:i,room:m,letGo:u}){let h=t?2146916:2169008,c,d=!1;e.prefetch=()=>{if(d||n||!window.caches||document.hidden||navigator.connection?.saveData)return;d=!0;let l=nd(t);t&&s().catch(()=>{}),c=caches.open("isola-world").then(async f=>{if(await f.match(l))return null;let v=await fetch(l,{priority:"low"});if(!v.ok)return null;let x=0,w=await(v.body&&typeof TransformStream=="function"?new Response(v.body.pipeThrough(new TransformStream({transform(S,g){x+=S.byteLength,e.state==="loading"&&(e.progress=Math.max(e.progress||0,.55*Math.min(x/h,1))),g.enqueue(S)}}))):v).blob();return w.size!==h?null:(f.put(l,new Response(w)).catch(()=>{}),w)}).catch(()=>null),c.then(()=>setTimeout(()=>{c=null},15e3))},e.load=async()=>{if(e.state!=="idle"||o)return;e.state="loading",e.t0=performance.now();let l=e.T={};e.progress=0;let f=c;c=null;let v,x=r;try{v=i();let E=import("./interior-5LA4YPLM.js");E.catch(()=>{}),t&&(x=await a());let{loadInterior:w}=await E;await w({...m(),approaching:f,loader:x,phone:t,marks:l,onProgress:S=>{e.T===l&&e.state==="loading"&&(e.progress=Math.max(e.progress,S))}}),e.state="ready",window.INTERIOR_READY=!0,console.info(`house: in ${Math.round(performance.now()-e.t0)} ms`),e.pending&&(Zo().show("100%",null),window.HOUSE_WALK.enter())}catch(E){e.state="failed",Zo().hide(),console.error("the house failed to load",E)}finally{e.pending&&(e.pending=!1,u()),v?.(),x!==r&&x.ktx2Loader.dispose()}}}var H0=8;function Gh({groundY:e,every:t=.2,radius:n=.7,fade:o=1.5}){let r=Array.from({length:H0},()=>new lt(0,0,-1e4,0)),s={uPart:{value:r},uPartNow:{value:0},uPartOn:{value:1},uPartBox:{value:new lt(1,1,-1,-1)}},a=-1e9,i=NaN,m=NaN,u=()=>{for(let c of r)c.set(0,0,-1e4,0);a=-1e9};function h(c,d){if(s.uPartNow.value=d,Math.hypot(c.x-i,c.z-m)>2.5&&u(),i=c.x,m=c.z,c.y-e(c.x,c.z)>2.6)r[0].w=0;else{if(d-a>t&&r[0].w>0&&Math.hypot(c.x-r[1].x,c.z-r[1].y)>.05){for(let f=H0-1;f>1;f--)r[f].copy(r[f-1]);r[1].set(c.x,c.z,d,1),a=d}r[0].set(c.x,c.z,d,1)}let l=s.uPartBox.value;l.set(1e9,1e9,-1e9,-1e9);for(let f of r)f.w>0&&d-f.z<o&&(l.x=Math.min(l.x,f.x-n),l.y=Math.min(l.y,f.y-n),l.z=Math.max(l.z,f.x+n),l.w=Math.max(l.w,f.y+n))}return{uniforms:s,update:h,clear:u,on:s.uPartOn}}var B0=(e=.7,t=1.5)=>`
uniform vec4 uPart[${H0}]; uniform float uPartNow, uPartOn; uniform vec4 uPartBox;
vec2 partPush(vec2 xz) {
  if (uPartOn < .5 || any(lessThan(xz, uPartBox.xy)) || any(greaterThan(xz, uPartBox.zw))) return vec2(0.);
  vec2 push = vec2(0.); float best = 0.;
  for (int i = 0; i < ${H0-1}; i++) {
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
`;var Uh=3,Dt=1,e1={desk:2.65,phone:3.1},Z4=(e,t="desk")=>Math.pow(e1[t]/Math.max(e,e1[t]),1.45),Jl=26,Q4={desk:[[2.4,7],[3.8,6],[6,5],[9,4],[13,4],[18,3],[26,3]],phone:[[3,5],[4.4,4],[5.8,3],[7.6,3],[10.5,2],[16,2]]},Vh={desk:1700,phone:800},J4=e=>Q4[e].map(([t,n],o,r)=>{let s=o?r[o-1][0]:0;return{to:t,pairs:n,from:s,blades:Math.ceil(Vh[e]*Z4(s,e))}});function $h(e,t,n,o=320){let r=new Uint16Array(o*o*4),s=ts.toHalfFloat;for(let i=0,m=0;i<o;i++)for(let u=0;u<o;u++){let h=e.x+(u+.5)/o*e.z,c=e.y+(i+.5)/o*e.w,d=t(h,c);r[m++]=s(d),r[m++]=s(d>-.06?Math.max(-.5,Math.min(1,n(h,c))):-.5);let[l,f]=bu(h,c);r[m++]=s(l),r[m++]=s(f)}let a=new Qn(r,o,o,aa,Zn);return a.magFilter=a.minFilter=po,a.generateMipmaps=!1,a.needsUpdate=!0,a.name="turf-map",a}var ey=`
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

  // blades in five stand loose, and the rest belong to one of the square's ${Jl} tufts, which lie anywhere, over its edge too: a few broad and full, most small.
  ivec2 plot=ivec2(aSquare.xy); vec3 h=lots(ivec3(n,plot)), g=lots(ivec3(n,plot)+ivec3(0,911,377));
  int whose=int(g.x*g.x*${Jl}.); vec3 tuft=lots(ivec3(whose,plot)+ivec3(5003,0,0)), t2=lots(ivec3(whose,plot)+ivec3(7001,0,0));
  vec2 heart=aSquare.xy+fract(aSquare.z*1.37+(float(whose)+1.)*vec2(.7548776662,.5698402910))+.34*(t2.xy-.5), from; float wide=mix(.135,.040,sqrt(float(whose)/${Jl}.))*(.6+.8*t2.z), turn=6.2831853*g.y;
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

  if(worn>.004){ vec2 rise_=vec2(dot(footTraffic(root+vec2(.12,0.)),vec2(.69,.31)),dot(footTraffic(root+vec2(0.,.12)),vec2(.69,.31)))-worn; float steep=length(rise_); over_=smoothstep(.004,.030,steep); off_=rise_/max(steep,1e-4); }
  if(worn>.002){ if(worn>.165+.050*tough)return; held=mix(1.,.55,smoothstep(.010,.150,worn))*(.80+.40*tuft.y); sink=-.05*smoothstep(.23,.69,worn); }
  float rim=turfRim(root,soil.r,tuft.y); if(rim<.05)return;

  float mass=turfMass(stand,.10), draw=.45*fract(tuft.y*5.31+t2.z)+.55*fract(h.x*7.31+g.y*3.7);

  float kind=fract(t2.y*7.13+t2.x*3.1), fine_=step(.52,kind)*step(kind,.74), arch=step(.74,kind)*step(kind,.86)*(1.-smoothstep(.0,.004,worn)), leaf=step(.93,kind);

  float swell=soil.b, hill=sceneTurfHill(root);
  float L=(.180+.085*h.x)*(.54+.72*tuft.z*tuft.z+.22*tuft.x)*(.62+.66*swell)*mix(.74,1.12,hill)*held*(1.-.34*over_)*smoothstep(.0,.07,soil.g)*mix(mix(.46,1.16,tuft.x*tuft.x),1.,smoothstep(.10,.42,soil.g))*mix(.78,1.,smoothstep(.05,.36,soil.r))*mix(.55,1.,rim);
  L*=mix(.54,1.,draw)*(1.-.26*fine_+.30*arch-.52*leaf)*mix(.80,1.,mass);

  float low_=fract(g.z*41.7+h.x*3.1);
  #ifdef EASED
  L*=mix(.52,1.,smoothstep(0.,.42,low_));
  #else
  L*=mix(.50,1.,smoothstep(0.,.34,low_));
  #endif

  if(L<mix(mix(.045,.022,smoothstep(.55,.95,rim)),.012,smoothstep(.06,.14,soil.r)))return;

  float a=6.2831853*(soil.a+.30*(t2.x-.5)+.40*(h.z-.5)); vec2 own=vec2(cos(a),sin(a)), out_=from/max(length(from),.001), way=normalize(own+.85*out_*smoothstep(.0,.05,length(from))+.001);
  float bend=.30+.62*h.y*h.y+.34*tuft.x+.42*arch;

  if(over_>0.){ way=normalize(mix(way,off_,.30*over_)+.001); bend*=1.-.35*over_; }

  if(soil.g<.34){ vec2 e=vec2(.16,0.), free=vec2(texture2D(uTurf,(root+e.xy-uGroundBox.xy)/uGroundBox.zw).g,texture2D(uTurf,(root+e.yx-uGroundBox.xy)/uGroundBox.zw).g)-soil.g; float near_=1.-smoothstep(.12,.34,soil.g); way=normalize(mix(way,free/max(length(free),1e-4),.80*near_)+.001); }

  vec4 air=texture2D(uGrassTex,(root-uGrassMin)/uGrassSize); float speed=air.b;
  float along=dot(root,uGustDir.xy), over=dot(root,vec2(-uGustDir.y,uGustDir.x)), run=along-uGustDir.z;
  float crest=.5+.5*sin(.400*run+1.35*sin(.19*over+.6*sin(.05*run))+.8*sin(.083*over-.021*uGustDir.z+1.7)); crest*=crest*(1.5-.5*crest);
  float gust=crest*smoothstep(.45,1.05,speed/max(uWindMean*.62,.25))*smoothstep(.3,1.2,uWindMean)*min(uGrassLean*.1,1.);
  vec2 blown=air.rg*uGrassLean*(1.04+.68*h.y)*(1.+.7*gust); blown*=inversesqrt(1.+dot(blown,blown)/(.36*.36));

  float beat=uWt*(1.5+h.x)+6.2831853*h.y; blown+=(uGustDir.xy*sin(beat)+vec2(-uGustDir.y,uGustDir.x)*.25*sin(beat*.79+1.3))*min(uGrassFlut*speed,.12)*.24*(.15+1.1*gust)+partPush(root)*.62;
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
  float broad=max(.0074*(.62+.62*h.z*h.z+.26*tuft.y)*(1.-.34*fine_+.12*arch+.75*leaf)*min(inversesqrt(share),2.3),.58*uPx*d);
  #ifdef EASED
  broad*=1.45*mix(look.x,2.*sqrt(t*(1.-t)),leaf);
  #else
  broad*=1.06*mix((1.-t*t*t)*mix(.46,1.,smoothstep(0.,.40,t)),2.*sqrt(t*(1.-t)),leaf);
  #endif
  broad*=grow*(2.-grow)*(1.+.40*over_)*mix(.38,1.,smoothstep(.03,.17,L));

  float bare=smoothstep(.13,.32,worn)*(1.-smoothstep(.02,.36,t)); broad*=1.-.25*bare;
  broad=max(broad,.55*uPx*d*step(t,.97)*smoothstep(0.,.5,grow));
  at.xz+=normalize(mix(flat_,cross_,.62))*side*broad;
  gl_Position=projectionMatrix*viewMatrix*vec4(at,1.);

  vec3 c=mix(vec3(.205,.375,.100),vec3(.330,.455,.125),.55*h.y+.45*tuft.y); c=mix(c,vec3(.52,.47,.20),step(.990,h.x)*.55*mass*mass);
  vec2 sod_=root-off_*.34*over_; c=groundPaint(sceneMeadowPigment(c,sod_),sod_);

  float light_=smoothstep(.60,.66,mix(.80,1.,mass)*draw), mid_=smoothstep(.39,.45,draw+.06*mass);
  float deep=smoothstep(.04,.64,t), thick=smoothstep(.10,.45,held)*(1.-.75*smoothstep(.35,.95,d/uReach)), most=mix(.86,1.,thick)*seen;
  #ifdef EASED
  deep=look.y;
  #endif
  vec3 tone=mix(mix(mix(vec3(.28,.58,.80),vec3(.33,.60,.68),mass),mix(vec3(.38,.76,.98),vec3(.70,1.,.92),mass),mid_),mix(vec3(.51,.96,1.13),vec3(1.13,1.38,1.08),mass),light_);

  c*=mix(mix(vec3(.38,.63,.88),vec3(.76,.98,1.10),mass)*mix(vec3(.70,.80,.82),vec3(1.),smoothstep(3.,13.,d)),mix(mix(vec3(.13,.29,.42),vec3(.17,.36,.42),mass),tone,deep),most); c=mix(c,vec3(.36,.285,.125),.55*bare);
  c+=vec3(.052,.046,.010)*light_*mass*t*t*seen;
  vEdge=vec2(step(.72,fract(h.y*5.17+h.z))*light_,.55+.45*light_)*seen*smoothstep(.12,.40,t);
  vec3 sun=normalize(uTurfSun); float through=max(0.,dot(normalize(at-cameraPosition),sun));
  c*=1.+vec3(.24,.36,.10)*through*through*through*t;
  c*=1.+gust*vec3(.62,.52,.30)*(.2+.8*t);
  vec4 s=uShMatrix*vec4(at,1.); float lit=pointShade(s.xyz/s.w);
  vC=sceneTurfSoft(c*sceneTurfLight(lit)*sceneTurfTint(lit));
}
`,ty=`
varying vec3 vC; varying vec2 vEdge; varying float vAcross;
void main(){

  float w=max(fwidth(vAcross),1e-4), fold=smoothstep(-w,w,vAcross-.08), rim=smoothstep(-w,w,vAcross-.58);
  gl_FragColor=vec4(vC*(1.-.13*vEdge.y*(1.-fold)+.42*vEdge.x*rim),1.);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}
`,oy=[],D0=[],ny=(e,t)=>e.d<t.d?-1:e.d>t.d?1:0;function ry(e,t,n,o,r){for(let s=0;s<e.length;s++){let{normal:a,constant:i}=e[s];if(!(a.x*(t+(a.x>0?Dt+.35:-.35))+a.y*(a.y>0?r+.35:o)+a.z*(n+(a.z>0?Dt+.35:-.35))+i>0))return!1}return!0}function ay(e,t){let n=e.image.width,o=e.image.data,r=ts.fromHalfFloat,s=l=>Math.floor((t.x+(l+.5)/n*t.z)/Dt),a=l=>Math.floor((t.y+(l+.5)/n*t.w)/Dt),i=s(0),m=a(0),u=s(n-1)-i+1,h=a(n-1)-m+1,c=new Float64Array(u*h).fill(1/0),d=new Float64Array(u*h).fill(-1/0);for(let l=0;l<n;l++)for(let f=0;f<n;f++){let v=(l*n+f)*4,x=r(o[v]);if(r(o[v+1])<=0||x<.05)continue;let E=(s(f)-i)*h+a(l)-m;c[E]=Math.min(c[E],x),d[E]=Math.max(d[E],x)}return{a:i,c:m,w:u,h,low:c,high:d}}function sy(e,t,n,o,r){let{a:s,c:a,w:i,h:m,low:u,high:h}=o,c=n.at(-1).to,d=0,l=Math.max(s,Math.floor((e.x-c)/Dt)),f=Math.min(s+i-1,Math.floor((e.x+c)/Dt)),v=Math.max(a,Math.floor((e.z-c)/Dt)),x=Math.min(a+m-1,Math.floor((e.z+c)/Dt));for(let E=l;E<=f;E++)for(let w=v;w<=x;w++){let S=E*Dt,g=w*Dt,y=Math.max(S-e.x,0,e.x-S-Dt),b=Math.max(g-e.z,0,e.z-g-Dt);if(y*y+b*b>c*c*1.0001)continue;let _=(E-s)*m+w-a,p=u[_],z=h[_];if(z<p)continue;let M=Math.max(p-e.y,0,e.y-z),k=Math.sqrt(y*y+M*M+b*b);if(k>=c||t&&!ry(t,S,g,p,z))continue;let T=oy[d]||={x:.5,z:.5,d:.5,level:0},H=0;for(;H<n.length&&!(k<n[H].to);)H++;T.x=S,T.z=g,T.d=k,T.level=H,D0[d++]=T}D0.length=d,D0.sort(ny);for(let E=0;E<d;E++)r(D0[E]);return d}function jh(e,t,n,o){t.uTurf.value=n;let r=J4(e),s=new wn,a=new _e,i=new Nt,m=new ke;s.name="fine_turf";let u=new at({side:Ue,defines:{SHADE_AT_POINTS:1,...e==="phone"?{EASED:1}:{}},vertexShader:tr+En+Si+B0()+_s+b2+c0+ey,fragmentShader:ty,uniforms:{...t,uMost:{value:Vh[e]},uReach:{value:r.at(-1).to},uFull:{value:e1[e]},uPx:{value:.001}}});u.name="fine turf";let h=ay(n,o),c=(w,S)=>(Math.round(w/Dt)-h.a)*h.h+Math.round(S/Dt)-h.c,d=r.map((w,S)=>{let g=new Tf,y=r[S+1],b=e==="phone"?w.to+100*w.pairs+(y&&y.pairs<w.pairs?1e3*y.pairs:0):0,_=e==="phone"?1:{3:1.14,4:1.03}[w.pairs]||1,p=[],z=[],M=Math.ceil(Math.PI*((w.to/Dt+1.5)**2-Math.max(0,w.from/Dt-1)**2));for(let H=0;H<w.pairs;H++){let P=e==="phone"?H/(w.pairs-1):1-(1-H/(w.pairs-1))**1.3;p.push(P,-_,b,P,_,b),H&&(z.push(H*2-2,H*2-1,H*2),H<w.pairs-1&&z.push(H*2-1,H*2+1,H*2))}g.setAttribute("position",new Oe(p,3)),g.setIndex(z);let k=new yf(new Float32Array(M*4),4,!1,w.blades);k.setUsage(di),g.setAttribute("aSquare",k),g.instanceCount=0;let T=new Te(g,u);return T.name="fine_turf",T.frustumCulled=T.castShadow=T.matrixAutoUpdate=!1,T.raycast=()=>{},T.renderOrder=-1,T.layers.set(Uh),s.add(T),{m:T,g,squares:k,most:M,count:0,blades:w.blades}}),l=()=>{for(let w of d)w.m.visible=w.count>0,w.g.instanceCount=w.count*w.blades,w.count&&(w.squares.clearUpdateRanges(),w.squares.addUpdateRange(0,w.count*4),w.squares.needsUpdate=!0)},f=({x:w,z:S,level:g})=>{let y=d[g];if(y.count>=y.most)return;let b=Math.sin(w*12.9898+S*78.233)*43758.5453,_=y.squares.array,p=y.count++*4;_[p]=w,_[p+1]=S,_[p+2]=b-Math.floor(b),_[p+3]=y.blades},v=new Map,x=(w,S)=>{let g=c(w,S),y=v.get(g);return y||v.set(g,y=new Ye(new X(w-.35,h.low[g]-.05,S-.35),new X(w+Dt+.35,h.high[g]+.5,S+Dt+.35))),y},E={group:s,levels:r,material:u,on:!0,squares:0,update(w,S){if(s.visible=E.on&&w.position.y<24,!!s.visible){w.layers.enable(Uh),w.updateMatrixWorld(),i.setFromProjectionMatrix(a.multiplyMatrices(w.projectionMatrix,w.matrixWorldInverse)),S.getDrawingBufferSize(m),u.uniforms.uPx.value=2/(w.projectionMatrix.elements[5]*m.y);for(let g of d)g.count=0;E.squares=sy(w.position,i.planes,r,h,f),l()}},cut(w){if(!(!w||!s.visible)){E.squares=0;for(let S of d){let g=S.squares.array,y=0;for(let b=0;b<S.count;b++){let _=b*4;w.hides(x(g[_],g[_+1]))||(y!==b&&g.copyWithin(y*4,_,_+4),y++)}S.count=y,E.squares+=y}l()}}};return E}function iy(e){let t={},n=[];for(let[o,[r,s,a]]of Object.entries(dh)){let i=r*s,m=a==="b",u=new Uint8Array((m?e.nb:e.nv)*i);n.push({name:o,dst:u,stride:i,blade:m}),t[o]=u.buffer}return{views:t,put(o,r){let s=e.segments[o];for(let{name:a,dst:i,stride:m,blade:u}of n)i.set(new Uint8Array(r[a]),(u?s.b0:s.v0)*m)}}}var Kh=e=>e&&{rans:e.rans.slice(),bits:e.bits.slice()};async function cy(e,t,{workerUrl:n,workers:o=4,twins:r=!1}={}){let s=fh(e),a=s.segments,i=Math.min(a.length,o),m=iy(s),u=async()=>{let c=lh(Vl(s,e));for(let[d,l]of a.entries()){await new Promise(x=>setTimeout(x,0));let{a:f,b:v}=Ul(s,e,t,l);m.put(d,uh(c,s.params,l,f,v,r))}return{header:s,views:m.views}};if(!n||i<1||typeof Worker>"u")return u();let h=[];try{await new Promise((c,d)=>{let l=0,f=0,v=x=>{if(l>=a.length)return;let E=l++,{a:w,b:S}=Ul(s,e,t,a[E]),g={i:E,seg:a[E],params:s.params,twins:r,a:Kh(w),b:Kh(S)};x.tables||(g.tables=Vl(s,e).slice(),x.tables=!0),x.postMessage(g,[g.a.rans.buffer,g.a.bits.buffer,...g.b?[g.b.rans.buffer,g.b.bits.buffer]:[],...g.tables?[g.tables.buffer]:[]])};for(let x=0;x<i;x++){let E=new Worker(n,{type:"module"});E.onmessage=({data:w})=>{if(w.error){d(new Error("meadow worker: "+w.error));return}try{m.put(w.i,w.views)}catch(S){d(S);return}++f===a.length?c():v(E)},E.onerror=w=>d(w.error||new Error("meadow worker: "+(w.message||"failed to start"))),h.push(E),v(E)}})}catch(c){return console.warn("meadow: decoding on the main thread ("+c.message+")"),u()}finally{for(let c of h)c.terminate()}return{header:s,views:m.views}}var C0=class{constructor(t,n){this.name=Gl,this.parser=t,this.opts=n,this.decoded=null,this.ms=0}loadBufferView(t){let n=this.parser.json.bufferViews[t].extensions?.[Gl];return n?(this.decoded||(this.decoded=this.parser.getDependency("buffer",n.buffer).then(o=>{let r=performance.now();return cy(o,this.opts.rest,this.opts).then(s=>(this.ms=performance.now()-r,s))})),this.decoded.then(o=>o.views[n.stream])):null}};var pr=e=>+(e/1048576).toFixed(1),P0="isola-visit";function Xh(e){let t=e.isInterleavedBufferAttribute?e.data:e;return t.array?t.array.BYTES_PER_ELEMENT:t.userData&&t.userData.bpe||(e.normalized?2:4)}function ly(e){let t=new Set,n=0,o={};return e.traverse(r=>{if(!r.isMesh||!r.geometry)return;let s=r.geometry,a=0;for(let m of Object.values(s.attributes)){let u=m.isInterleavedBufferAttribute?m.data:m;t.has(u)||(t.add(u),a+=(m.isInterleavedBufferAttribute?u.stride*u.count:m.count*m.itemSize)*Xh(m))}s.index&&!t.has(s.index)&&(t.add(s.index),a+=s.index.count*Xh(s.index)),n+=a;let i=r.name.replace(/_c\d+(_c\d+)?$/,"")||r.material&&r.material.name||"?";o[i]=(o[i]||0)+a}),{bytes:n,by:o}}function fy(e,t=[]){let n=new Set,o=0,r=[],s=a=>{if(!a||!a.isTexture||a.isRenderTargetTexture||n.has(a)||!a.image)return;n.add(a);let i=a.image,m=i.width||0,u=i.height||0;if(!m||!u)return;let h=m*u*(a.isCompressedTexture?1:4)*(a.generateMipmaps||a.isCompressedTexture&&a.mipmaps&&a.mipmaps.length>1?4/3:1);o+=h,r.push({name:a.name||(i.src||"").split("/").pop().replace(/\?.*$/,"")||"unnamed",w:m,h:u,mb:pr(h)})};e.traverse(a=>{let i=a.material?[].concat(a.material):[];for(let m of i){for(let u of["map","alphaMap","emissiveMap","normalMap","roughnessMap"])s(m[u]);if(m.uniforms)for(let u of Object.values(m.uniforms))s(u&&u.value)}});for(let a of t)s(a);return r.sort((a,i)=>i.mb-a.mb),{bytes:o,list:r}}function Yh(e){let{renderer:t,scene:n}=e,o=[],r=!1,s=null;try{let h=localStorage.getItem(P0);(h==="loading"||h==="ready")&&(s="died while "+h),localStorage.setItem(P0,"loading")}catch{}addEventListener("pagehide",()=>{try{localStorage.setItem(P0,"left")}catch{}});let a=null,i=-1e9,m=(h=!0)=>{let c=performance.now();(h||!a||c-i>1e4)&&(a={geo:ly(n),tex:fy(n,e.extraTextures||[])},i=c);let{geo:d,tex:l}=a,f=(e.targets?e.targets():[]).map(b=>({...b,mb:pr(b.w*b.h*b.bpp)})),v=+f.reduce((b,_)=>b+_.mb,0).toFixed(1),x=o.slice().sort((b,_)=>b-_),E=x.length?{median:+x[x.length>>1].toFixed(1),p90:+x[Math.floor(x.length*.9)].toFixed(1),n:x.length}:null,w=performance.memory?pr(performance.memory.usedJSHeapSize):null,S=e.load?e.load():{},g=b=>S[b]===void 0?null:Math.round(S[b]-S.t0),y=t.domElement;return{build:e.build,ua:navigator.userAgent,tier:e.tier?e.tier():null,dpr:+t.getPixelRatio().toFixed(2),canvas:[y.width,y.height],css:[innerWidth,innerHeight],geometryMB:pr(d.bytes),geometryBy:Object.fromEntries(Object.entries(d.by).sort((b,_)=>_[1]-b[1]).slice(0,12).map(([b,_])=>[b,pr(_)])),texturesMB:pr(l.bytes),textures:l.list.slice(0,12),targetsMB:v,targets:f,totalMB:+(pr(d.bytes)+pr(l.bytes)+v+(w||0)).toFixed(0),heapMB:w,frame:E,programs:(t.info.programs||[]).length,load:{fetched:g("fetched"),parsed:g("parsed"),meadow:g("meadow"),visited:g("visited"),ready:g("ready"),meadowFetched:g("meadowFetched"),meadowReady:g("meadowReady")},ready:r,lastVisit:s}};window.STATS=()=>m(!0);let u=null;if(e.overlay){u=document.createElement("pre"),u.id="stats",u.style.cssText="position:fixed;left:calc(8px + env(safe-area-inset-left,0px));top:calc(8px + env(safe-area-inset-top,0px));z-index:50;margin:0;padding:6px 8px;font:11px/1.35 ui-monospace,Menlo,monospace;color:#f4efe3;background:rgba(20,22,36,.62);border-radius:6px;pointer-events:none;white-space:pre;",document.body.appendChild(u);let h=()=>{let c=m(!1),d=c.tier||{};u.textContent=[`${c.build}  ${d.memory?"phone tier":"desktop tier"}${d.touch?" touch":""}  dpr ${c.dpr}  ${c.canvas[0]}x${c.canvas[1]}`,`gpu  geo ${c.geometryMB} + tex ${c.texturesMB} + targets ${c.targetsMB}${c.heapMB!=null?" + heap "+c.heapMB:""} = ${c.totalMB} MB`,`frame ${c.frame?c.frame.median+" ms (p90 "+c.frame.p90+")":"-"}  programs ${c.programs}${d.applied&&d.applied.length?"  ladder "+JSON.stringify(d.applied):""}`,`load  fetch ${c.load.fetched}  parse ${c.load.parsed}  build ${c.load.visited}  ready ${c.load.ready} ms  meadow ${c.load.meadowReady} ms`,c.lastVisit?`last visit: ${c.lastVisit}`:""].filter(Boolean).join(`
`)};setInterval(h,1e3),setTimeout(h,100)}return{frame(h){h>0&&h<500&&(o.push(h),o.length>240&&o.shift())},ready(){r=!0;try{localStorage.setItem(P0,"ready")}catch{}},snapshot:m}}var uy=.7,Zh=.7,Qh=1.3,dy=1.5,t1=.25,my=[2,3];function Jh({camera:e,grid:t,eye:n=1.8,pad:o=uy}){let r={grid:t,boxes:[],lines:[],trunk:null,eye:n,pad:o,room:1,close:!1,hold:!1};function s(f){let x=f.geometry.attributes.position;f.updateWorldMatrix(!0,!1);let E=new X,w=new Ye().setFromObject(f),S={N:112,x0:w.min.x,z0:w.min.z,cw:(w.max.x-w.min.x)/112,ch:(w.max.z-w.min.z)/112,h:new Float32Array(12544).fill(-1e9)};for(let g=0;g<x.count;g++){E.fromBufferAttribute(x,g).applyMatrix4(f.matrixWorld);let y=Math.min(111,Math.max(0,Math.floor((E.x-S.x0)/S.cw))),_=Math.min(111,Math.max(0,Math.floor((E.z-S.z0)/S.ch)))*112+y;E.y>S.h[_]&&(S.h[_]=E.y)}for(let g=0;g<6;g++){let y=S.h.slice();for(let b=0;b<112;b++)for(let _=0;_<112;_++){let p=b*112+_;if(y[p]>-1e8)continue;let z=-1e9;for(let[M,k]of[[1,0],[-1,0],[0,1],[0,-1]]){let T=_+M,H=b+k;if(T<0||H<0||T>=112||H>=112)continue;let P=y[H*112+T];P>z&&(z=P)}z>-1e8&&(S.h[p]=z)}}for(let g=0;g<12544;g++)S.h[g]<-1e8&&(S.h[g]=0);r.grid=S}function a(f,v){let x=r.grid;if(!x)return 0;let E=(f-x.x0)/x.cw-.5,w=(v-x.z0)/x.ch-.5;if(E<-1||w<-1||E>x.N||w>x.N)return 0;let S=Math.min(x.N-2,Math.max(0,Math.floor(E))),g=Math.min(x.N-2,Math.max(0,Math.floor(w))),y=Math.min(1,Math.max(0,E-S)),b=Math.min(1,Math.max(0,w-g)),_=x.h,p=x.N,z=_[g*p+S]*(1-y)+_[g*p+S+1]*y,M=_[(g+1)*p+S]*(1-y)+_[(g+1)*p+S+1]*y;return z*(1-b)+M*b}let i=new X,m=new X;function u(f,v,x){f.updateWorldMatrix(!0,!1),f.geometry.computeBoundingBox();let E=new X;f.matrixWorld.decompose(new X,new Mt,E);let w=f.geometry.boundingBox.clone();w.min.x-=v/E.x,w.max.x+=v/E.x,w.min.y-=v/E.y,w.max.y+=v/E.y,w.min.z-=v/E.z,w.max.z+=v/E.z,r.boxes.push({mat:f.matrixWorld.clone(),inv:f.matrixWorld.clone().invert(),bb:w,tag:x})}function h(f,v){f.updateWorldMatrix(!0,!1);let x=f.geometry.attributes.position,E=new X,w=[],S=0,g=0,y=-1e9;for(let P=0;P<x.count;P+=Math.max(1,Math.floor(x.count/2e3)))E.fromBufferAttribute(x,P).applyMatrix4(f.matrixWorld),w.push([E.x,E.z]),S+=E.x,g+=E.z,y=Math.max(y,E.y);S/=w.length,g/=w.length;let b=0,_=0,p=0;for(let[P,R]of w)b+=(P-S)**2,_+=(P-S)*(R-g),p+=(R-g)**2;let z=.5*Math.atan2(2*_,b-p),M=Math.cos(z),k=Math.sin(z),T=1e9,H=-1e9;for(let[P,R]of w){let C=(P-S)*M+(R-g)*k;T=Math.min(T,C),H=Math.max(H,C)}r.lines.push({ax:S+M*T,az:g+k*T,bx:S+M*H,bz:g+k*H,r:v,top:y+v})}function c(f,v){let x=f.dot(v);x<0&&f.addScaledVector(v,-x)}function d(f){let v=1e9;for(let E of r.boxes)v=Math.min(v,E.bb.clampPoint(i.copy(f).applyMatrix4(E.inv),i).applyMatrix4(E.mat).distanceTo(f));for(let E of r.lines){let w=E.bx-E.ax,S=E.bz-E.az,g=Math.min(1,Math.max(0,((f.x-E.ax)*w+(f.z-E.az)*S)/(w*w+S*S||1)));v=Math.min(v,Math.hypot(Math.max(0,Math.hypot(f.x-E.ax-g*w,f.z-E.az-g*S)-E.r),Math.max(0,f.y-E.top)))}let x=r.trunk;return x&&(v=Math.min(v,Math.hypot(Math.max(0,Math.hypot(f.x-x.x,f.z-x.z)-x.r),Math.max(0,f.y-x.top)))),v}function l(f,v=!1){let x=e.position;if(!v)for(let y of r.boxes){if(i.copy(x).applyMatrix4(y.inv),!y.bb.containsPoint(i))continue;let b=[i.x-y.bb.min.x,y.bb.max.x-i.x,1/0,y.bb.max.y-i.y,i.z-y.bb.min.z,y.bb.max.z-i.z],_=0;for(let p=1;p<6;p++)b[p]<b[_]&&(_=p);_===0?i.x=y.bb.min.x:_===1?i.x=y.bb.max.x:_===3?i.y=y.bb.max.y:_===4?i.z=y.bb.min.z:i.z=y.bb.max.z,x.copy(i.applyMatrix4(y.mat)),f&&(m.set(_===0?-1:_===1?1:0,_===3?1:0,_===4?-1:_===5?1:0).transformDirection(y.mat),c(f,m))}for(let y of r.lines){if(x.y>y.top)continue;let b=y.bx-y.ax,_=y.bz-y.az,p=b*b+_*_||1,z=Math.min(1,Math.max(0,((x.x-y.ax)*b+(x.z-y.az)*_)/p)),M=x.x-(y.ax+z*b),k=x.z-(y.az+z*_),T=Math.hypot(M,k);if(T<y.r){let H=y.r/Math.max(T,1e-4);x.x=y.ax+z*b+M*H,x.z=y.az+z*_+k*H,f&&T>1e-4&&c(f,m.set(M/T,0,k/T))}}let E=r.trunk;if(E&&x.y<E.top){let y=x.x-E.x,b=x.z-E.z,_=Math.hypot(y,b);if(_<E.r){let p=E.r/Math.max(_,1e-4);x.x=E.x+y*p,x.z=E.z+b*p,f&&_>1e-4&&c(f,m.set(y/_,0,b/_))}}if(v)return;let w=d(x);r.close=w<my[r.close?1:0];let S=r.close?Math.min(e.near,t1):r.was&&!r.hold?dy:e.near;r.was=r.close,S!==e.near&&(e.near=S,e.updateProjectionMatrix());let g=Math.max(1.2,a(x.x,x.z)+r.eye);x.y<g&&(x.y=g,f&&f.y<0&&(f.y=0))}return{COLLIDE:r,solid:d,groundY:a,registerBox:u,registerLine:h,buildGroundGrid:s,collideCamera:l}}function py(e,t){e?.addEventListener("animationend",n=>{n.animationName==="tip-fade"&&e.classList.add("gone")}),t?.addEventListener?.("change",()=>{t.matches&&e?.classList.remove("gone")})}function ev({camera:e,controls:t,canvas:n,hud:o,stickEl:r,collideCamera:s,fov0:a,touchFirst:i,onHeroKey:m,groundY:u=null,locked:h=()=>!1}){let c=o,d=0,l={on:!0,vel:new X,yaw:0,pitch:0,roll:0,lookX:0,lookY:0,drag:!1,lastX:0,lastY:0,fov0:a,push:{f:0,r:0}};function f(){let L=new X;e.getWorldDirection(L),l.pitch=Math.asin(_o.clamp(L.y,-1,1)),l.yaw=Math.atan2(-L.x,-L.z),l.roll=0,l.vel.set(0,0,0),l.lookX=l.lookY=0}let v={f:0,r:0},x=!1;function E(){document.body.classList.contains("touch")||(document.body.classList.add("touch"),x=!0,c.setAttribute("aria-label","Drag to look around. Use the stick to move."),py(document.getElementById?.("turn"),globalThis.matchMedia?.("(orientation: landscape)")))}let w=L=>{L.pointerId===l.dragId&&(l.drag=!1,document.body.classList.remove("dragging"))};n.addEventListener("pointerdown",L=>{if(!(h()||!l.on||L.button>1)&&(L.pointerType==="touch"&&E(),!l.drag)){l.drag=!0,l.dragId=L.pointerId,l.lastX=L.clientX,l.lastY=L.clientY,document.body.classList.add("dragging");try{n.setPointerCapture(L.pointerId)}catch{}}}),addEventListener("pointermove",L=>{if(h()||!l.on||!l.drag||L.pointerId!==l.dragId)return;let A=L.pointerType==="touch"?.003:.0016,D=B=>Math.max(-150,Math.min(150,B));l.lookX-=D(L.clientX-l.lastX)*A,l.lookY-=D(L.clientY-l.lastY)*A,l.lastX=L.clientX,l.lastY=L.clientY}),addEventListener("pointerup",w),addEventListener("pointercancel",w),n.addEventListener("lostpointercapture",w),n.addEventListener("contextmenu",L=>{L.preventDefault(),l.drag&&w({pointerId:l.dragId})});let S=r.querySelector(".knob"),g={id:-1,cx:0,cy:0,R:40};function y(L){let A=L.clientX-g.cx,D=L.clientY-g.cy,B=Math.hypot(A,D),W=Math.min(B/g.R,1),q=B>0?A/B:0,N=B>0?D/B:0,Y=W<.12?0:(W-.12)/.88;v.r=q*Y,v.f=-N*Y,S.style.transform=`translate(${(q*W*g.R).toFixed(1)}px, ${(N*W*g.R).toFixed(1)}px)`}function b(L){L&&L.pointerId!==g.id||(g.id=-1,v.f=v.r=0,r.classList.remove("live"),S.style.transform="")}r.addEventListener("pointerdown",L=>{if(h()||g.id>=0)return;E();let A=r.getBoundingClientRect();g.cx=A.left+A.width/2,g.cy=A.top+A.height/2,g.id=L.pointerId,r.classList.add("live");try{r.setPointerCapture(L.pointerId)}catch{}y(L),L.preventDefault()}),r.addEventListener("pointermove",L=>{L.pointerId===g.id&&y(L)}),r.addEventListener("pointerup",b),r.addEventListener("pointercancel",b),r.addEventListener("lostpointercapture",b),i&&E();function _(L){if(h())return;let D=L>0&&Math.abs(l.lookX)+Math.abs(l.lookY)<1e-7&&!C()?1:1-Math.exp(-L*14),B=l.lookX*D,W=l.lookY*D;l.lookX-=B,l.lookY-=W,l.yaw+=B,l.pitch=_o.clamp(l.pitch+W,-1.25,1.25);let q=l.yaw,N=l.pitch,Y=Math.cos(N);l.push.f=(M.w?1:0)-(M.s?1:0)+v.f,l.push.r=(M.d?1:0)-(M.a?1:0)+v.r;let j=l.ground,$=j&&j.update(e.position,L),ne=!!($&&$.walk),K=ne?T.set(-Math.sin(q),0,-Math.cos(q)):T.set(-Math.sin(q)*Y,Math.sin(N),-Math.cos(q)*Y),oe=H.set(Math.cos(q),0,-Math.sin(q)),ee=P.set(0,0,0);M.w&&ee.add(K),M.s&&ee.sub(K),M.d&&ee.add(oe),M.a&&ee.sub(oe),(v.f||v.r)&&ee.addScaledVector(K,v.f).addScaledVector(oe,v.r);let re=ee.lengthSq()>0,ce=u?u(e.position.x,e.position.z):0,ae=ce>.15?1-Math.min(1,Math.max(0,(e.position.y-ce-6)/14)):0,te=$?$.speed:18,I=te+(Math.min(te,9)-te)*ae;if(re){let F=ee.length();ee.multiplyScalar(I*Math.min(F,1)/F)}let Z=re?4:6;if(re&&(d+=L,d>=.65&&c.classList.add("used")),l.vel.lerp(ee,1-Math.exp(-L*Z)),!re&&l.vel.lengthSq()<1e-4&&l.vel.set(0,0,0),e.position.addScaledVector(l.vel,L),ne)j.constrain(e.position,l.vel,L);else{e.position.y<1.2&&(e.position.y=1.2,l.vel.y<0&&(l.vel.y=0));let F=e.position.x-14.5,O=e.position.z,V=Math.hypot(F,O);V>300&&(e.position.x=14.5+F*300/V,e.position.z=O*300/V)}l.roll=0,e.rotation.set(N,q,0,"YXZ"),j?.guiding||s(l.vel,ne),t.target.copy(e.position).addScaledVector(K,60)}let p=new Set(["w","a","s","d"]);function z(L){return L instanceof Element&&!!L.closest('input, select, textarea, [contenteditable="true"]')}addEventListener("keydown",L=>{if(h()||L.repeat||L.isComposing||L.metaKey||L.ctrlKey||L.altKey||z(L.target))return;let A=L.key.toLowerCase();if(A==="h"){l.ground?.guiding||m();return}p.has(A)&&(M[A]=!0,c.querySelector(`[data-key="${A}"]`).classList.add("held"),L.preventDefault())}),addEventListener("keyup",L=>{let A=L.key.toLowerCase();p.has(A)&&(M[A]=!1,c.querySelector(`[data-key="${A}"]`).classList.remove("held"))});let M={w:!1,a:!1,s:!1,d:!1};function k(){for(let L in M)M[L]=!1;c.querySelectorAll(".held").forEach(L=>L.classList.remove("held")),l.drag=!1,document.body.classList.remove("dragging"),l.lookX=l.lookY=0,l.vel.set(0,0,0),b()}addEventListener("blur",k),addEventListener("focusin",L=>{z(L.target)&&k()}),addEventListener("visibilitychange",()=>{document.hidden&&k()});let T=new X,H=new X,P=new X;function R(L){if(h()||!(M.w||M.a||M.s||M.d)||(e.getWorldDirection(T),T.y=0,T.lengthSq()<1e-6))return;T.normalize(),H.set(-T.z,0,T.x);let A=Math.max(t.getDistance(),8)*.2*L;P.set(0,0,0),M.w&&P.addScaledVector(T,A),M.s&&P.addScaledVector(T,-A),M.d&&P.addScaledVector(H,A),M.a&&P.addScaledVector(H,-A),e.position.add(P),t.target.add(P);let D=t.target.x-14.5,B=t.target.z,W=Math.hypot(D,B);if(W>260){let q=260/W,N=new X(D*(q-1),0,B*(q-1));t.target.add(N),e.position.add(N)}}function C(){return M.w||M.a||M.s||M.d||!!(v.f||v.r)||l.drag||l.vel.lengthSq()>1e-4||Math.abs(l.lookX)+Math.abs(l.lookY)>1e-4}return{FLY:l,MOVE:v,KEYS:M,syncFromCamera:f,fly:_,walk:R,releaseMovement:k,enableTouch:E,active:C,get touchActive(){return x}}}function tv({renderer:e,q:t,touchFirst:n,dev:o,knobs:r,mirrorTarget:s,onDprChange:a,light:i=!1,hooks:m={}}){let u=n||t.get("tier")==="phone"||i;u&&(r.shadow=2048),o&&t.get("shadow")&&(r.shadow=+t.get("shadow"));let h=R=>Math.min(R,i?1:u?1.5:2),c=h(devicePixelRatio),d=()=>t.get("dpr")?Math.max(.5,Math.min(+t.get("dpr")||c,c)):c,l=d(),f=u?2e6:42e5,v=R=>{let C=innerWidth*innerHeight*R*R;return C>f?R*Math.sqrt(f/C):R},x={on:!t.has("capture")&&t.get("tier")!=="full"&&!t.get("dpr"),readyAt:0,t0:performance.now(),dts:[],span:0,period:1/0,late:0,calm:0,lastDown:0,lastStepUp:0,step:0,applied:[],undo:[],ups:[],ladder:u?[{dpr:1.25},{dpr:1},{kuwHalf:!0},{shadow:1024},{shadowHold:!0}]:[{dpr:1.5},{dpr:1.25},{mirror:256},{shadow:2048},{shadow:1024},{mirrorHalf:!0},{samples:0},{bladeNear:.5},{dpr:1}]},E=1/0;function w(){e.setDrawingBufferSize(innerWidth,innerHeight,v(l)),a()}function S(R){l=R,w()}let g,y=!1;function b(){clearTimeout(g),y=!1,g=setTimeout(()=>{y=innerWidth>0&&innerHeight>0},100)}function _(){return y?(y=!1,w(),!0):!1}function p(){typeof matchMedia=="function"&&matchMedia(`(resolution: ${devicePixelRatio}dppx)`).addEventListener("change",()=>{c=h(devicePixelRatio),l=Math.min(d(),E),b(),p()},{once:!0})}p();function z(R){let C=[];if(R.dpr!==void 0){if(R.dpr>=l)return null;let L=E;E=R.dpr,S(Math.min(l,E)),C.push(()=>{E=L,S(Math.min(d(),E))})}if(R.mirror){let L=s();if(!L)return null;let A=L.width;L.setSize(R.mirror,R.mirror),C.push(()=>L.setSize(A,A))}if(R.shadow){let L=r.shadow;r.shadow=Math.min(r.shadow||4096,R.shadow),C.push(()=>{r.shadow=L})}if(R.mirrorHalf){let L=r.mirrorHalf;r.mirrorHalf=!0,C.push(()=>{r.mirrorHalf=L})}if(R.shadowHold){let L=r.shadowHold;r.shadowHold=!0,C.push(()=>{r.shadowHold=L})}if(R.kuwHalf&&m.kuwHalf){let L=m.kuwHalf(!0);C.push(()=>m.kuwHalf(L))}if(R.samples!==void 0&&m.samples){let L=m.samples(R.samples);C.push(()=>m.samples(L))}if(R.bladeNear!==void 0&&m.bladeNear){let L=m.bladeNear(R.bladeNear);C.push(()=>m.bladeNear(L))}return x.applied.push(R),console.info("tier: "+JSON.stringify(R)+" (late frames)"),()=>{for(let L of C)L();x.applied.splice(x.applied.lastIndexOf(R),1),console.info("tier: back from "+JSON.stringify(R))}}let M=2e3,k=1e4;function T(R){return R.sort((C,L)=>C-L),R[Math.floor(R.length*.1)]}if(x.on&&typeof requestAnimationFrame=="function"){let R=[],C=0,L=performance.now(),A=D=>{let B=D-L;L=D,B>0&&B<200&&(R.push(B),C+=B),C>=M&&R.length>=30&&(x.period=Math.min(x.period,T(R)),R.length=0,C=0),!x.readyAt&&performance.now()-x.t0<6e4&&requestAnimationFrame(A)};requestAnimationFrame(D=>{L=D,requestAnimationFrame(A)})}function H(R,C,L=20){if(R>=200||(x.dts.push(R),x.span+=R,x.span<M||x.dts.length<30))return;let A=x.dts;x.dts=[],x.span=0,x.period=Math.min(x.period,T(A));let D=Math.max(1.5*x.period,L),B=0;for(let q of A)q>D&&B++;if(x.late=B/A.length,x.late>.2){if(x.calm=0,C-x.lastDown<4e3&&x.lastStepUp<x.lastDown)return;for(;x.step<x.ladder.length;){let q=x.step++,N=z(x.ladder[q]);if(N){x.undo.push({i:q,undo:N}),x.lastDown=C;break}}return}x.calm=x.late<.02?x.calm+M:0;let W=x.undo[x.undo.length-1];x.calm<k||!W||(x.ups[W.i]||0)>=2||(x.undo.pop(),W.undo(),x.step=W.i,x.ups[W.i]=(x.ups[W.i]||0)+1,x.calm=0,x.lastStepUp=C)}return{memory:u,light:i,TIER:x,get dpr(){return l},fitDpr:v,applyDpr:S,tierApply:z,tierStep:H,wholeLadder:()=>{for(let R of x.ladder)z(R);x.step=x.ladder.length},requestResize:b,resizeForFrame:_,get resizePending(){return y}}}function o1(e,t){let n=e.capabilities.getMaxAnisotropy();e.capabilities.getMaxAnisotropy=()=>Math.min(t,n)}function ov(e){let n=new Uint8Array(131072),o=30263;function r(c,d){let l=new Float32Array(c*d);for(let f=0;f<l.length;f++)o=Math.imul(o,1664525)+1013904223>>>0,l[f]=o/4294967296-.5;return(f,v)=>{let x=f*c/256,E=v*d/256,w=Math.floor(x),S=Math.floor(E),g=x-w,y=E-S,b=_=>l[_*c+w]*(1-g)+l[_*c+(w+1)%c]*g;return b(S)*(1-y)+b((S+1)%d)*y}}let s=r(256,256),a=r(108,132),i=r(36,95),m=r(21,18),u=c=>Math.min(255,Math.max(0,Math.round(127.5+255*c)));for(let c=0;c<256;c++)for(let d=0;d<256;d++){let l=2*(c*256+d),f=i(d,c);n[l]=u(.54*s(d,c)+.67*a(d,c)+.38*f),n[l+1]=u(1.08*m(d,c)+.46*f)}let h=new e.DataTexture(n,256,256,e.RGFormat);return h.wrapS=h.wrapT=e.RepeatWrapping,h.minFilter=h.magFilter=e.LinearFilter,h.needsUpdate=!0,h}var n1=8,r1=12,hy=2;function vy(e,t,n=0,o=0,r=t){return e?Math.min(t,Math.ceil(t*(1-e/r1))+1+Math.ceil((n*1.3+o/4)*r)):t}var a1=(e,t=0)=>e+hy+2+t;function nv(e,t){let n=!!e.createQuery,o=e.ANY_SAMPLES_PASSED,r=new at({name:"skyline",depthTest:!1,depthWrite:!1,colorWrite:!1,uniforms:t,vertexShader:"void main(){ gl_Position = vec4(position.xy, 0.0, 1.0); }",fragmentShader:`precision highp float; uniform sampler2D tDepth; uniform float uNear, uFar;
      void main(){ float dz = texelFetch(tDepth, ivec2(gl_FragCoord.xy), 0).r; if (uNear*uFar/(uFar-dz*(uFar-uNear)) >= 2100.) discard; gl_FragColor = vec4(1.0); }`}),s=new bn,a=[],i=new _e,m=new _e,u=new X,h=new X,c=new Mt,d=new Mt,l=new X,f=0,v=0,x=!1,E=!1,w=new _e,S=new _e;for(let g=0;n&&g<n1;g++){let y=new Te(new Co(2,2/r1).translate(0,1-(2*g+1)/r1,0),r);y.frustumCulled=!1,y.renderOrder=g,y.onBeforeRender=()=>{e.beginQuery(o,a[g]||=e.createQuery())},y.onAfterRender=()=>e.endQuery(o),s.add(y)}return{scene:s,get clear(){return f},line(g,y){if(!n)return y;if(x&&e.getQueryParameter(a[n1-1],e.QUERY_RESULT_AVAILABLE)){for(x=!1,f=0;!E&&f<n1&&!e.getQueryParameter(a[f],e.QUERY_RESULT);)f++;i.copy(w),m.copy(S),v=f?4:20}if(!f)return y;i.decompose(u,c,l),g.matrixWorld.decompose(h,d,l);let b=c.angleTo(d),_=u.distanceTo(h),p=.5*y*Math.abs(g.projectionMatrix.elements[5]);return b>.2||_>2||!m.equals(g.projectionMatrix)?(f=0,E=x,v=Math.min(v,4),y):vy(f,y,b,_,p)},ask(g){return!n||x||e.isContextLost()||v-- >0?!1:(x=!0,E=!1,w.copy(g.matrixWorld),S.copy(g.projectionMatrix),!0)}}}function rv({renderer:e,samples:t,halfKuwahara:n=!1}){let o=new sa(2,2,{minFilter:po,magFilter:po,colorSpace:Yo,samples:t});o.depthTexture=new pi(2,2),o.depthTexture.type=rf;let r=new bn,s=new hf(-1,1,1,-1,0,1),a=new at({defines:{FAST:1,CEL:0},uniforms:{tPaper:{value:ov(Le)},tDiffuse:{value:o.texture},tDepth:{value:o.depthTexture},tBox:{value:null},uRes:{value:new ke(2,2)},uRadius:{value:4},uGrain:{value:.04},uMix:{value:.12},uEdge:{value:.35},uSat:{value:1.1},uCel:{value:0},uSepia:{value:.1},uTime:{value:0},uNear:{value:.5},uFar:{value:6e3}},vertexShader:`varying vec2 vUv;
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
      }`});r.add(new Te(new Co(2,2),a));let i=new at({defines:{FAST:0,CEL:0},uniforms:a.uniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),m=new bn;m.add(new Te(new Co(2,2),i));let u=nv(e.getContext(),{tDepth:a.uniforms.tDepth,uNear:a.uniforms.uNear,uFar:a.uniforms.uFar}),h=0;function c(B,W,q){let N=e.autoClear;B.scissorTest=!1,e.setRenderTarget(B),e.clear(),B.scissor.set(0,0,B.width,Math.min(q,B.height)),B.scissorTest=!0,e.setRenderTarget(B),e.autoClear=!1,e.render(W,s),e.autoClear=N,B.scissorTest=!1}let d=n,l,f;function v(){let B=d?po:oa,W={type:Zn,minFilter:B,magFilter:B,depthBuffer:!1,generateMipmaps:!1};l?.dispose(),f?.dispose(),l=new sa(2,2,{...W,minFilter:oa,magFilter:oa}),f=new sa(2,2,W)}v();let x=new at({glslVersion:xc,uniforms:{tA:{value:null},uStep:{value:new ke}},vertexShader:`varying vec2 vUv;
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
      }`}),E=new at({glslVersion:xc,uniforms:{tA:{value:null},uStep:{value:new ke}},vertexShader:x.vertexShader,fragmentShader:`precision highp float;
      varying vec2 vUv;
      uniform sampler2D tA; uniform vec2 uStep;
      layout(location = 0) out vec4 oBox;
      void main(){
        vec4 row[5], sum = vec4(0.);
        for (int i = 0; i < 5; i++){ row[i] = texture2D(tA, vUv + float(i - 2) * uStep); sum += row[i]; }
        vec3 mean = sum.rgb * .2; float a = sum.a;
        for (int i = 0; i < 5; i++){ vec3 d = row[i].rgb - mean; a += dot(d, d); }
        oBox = vec4(mean, a * .2);
      }`}),w=new bn,S=new bn;w.add(new Te(new Co(2,2),x)),S.add(new Te(new Co(2,2),E));let g=(()=>{let B=e.getContext();return!!(B.getExtension("EXT_color_buffer_float")||B.getExtension("EXT_color_buffer_half_float"))})();g||console.warn("post: no float colour buffers - Kuwahara keeps the 100-tap loop");function y(){let B=e.getPixelRatio(),W=Math.floor(innerWidth*B),q=Math.floor(innerHeight*B);o.setSize(W,q);let N=d?.5:1;l.setSize(Math.ceil(W*N),Math.ceil(q*N)),f.setSize(l.width,l.height),a.uniforms.tDepth.value=o.depthTexture,a.uniforms.uRes.value.set(W,q)}y();let b=null,_=B=>{b=B},p=null,z=B=>{p=B},M=[],k=B=>{M.push(B)};function T(B,W,q){H(B,W,q),p?.(o,W);for(let N of M)N(o,W)}function H(B,W,q){a.uniforms.uNear.value=W.near,a.uniforms.uFar.value=W.far,e.setRenderTarget(o),e.render(B,W);let N=b?b(o,W):o.texture;a.uniforms.tDiffuse.value=N;let Y=g&&!q.kuwLoop&&a.uniforms.uRadius.value===4&&a.uniforms.uMix.value>.001,j=a.uniforms.uCel.value>.001?1:0,$=Y&&!d&&!j&&q.skyline!==!1,ne=$?u.line(W,o.height):o.height,K=h===2?ne:o.height,oe=K<o.height;if(T.line=K/o.height,Y){let te=x.uniforms;te.tA.value=N,te.uStep.value.set(1/o.width,0),oe?c(l,w,a1(K,3)):(e.setRenderTarget(l),e.render(w,s)),E.uniforms.tA.value=l.texture,E.uniforms.uStep.value.set(0,1/l.height),oe?c(f,S,a1(K)):(e.setRenderTarget(f),e.render(S,s)),a.uniforms.tBox.value=f.texture}let ee=a.defines;(ee.FAST!==+Y||ee.CEL!==j)&&(ee.FAST=+Y,ee.CEL=j,a.needsUpdate=!0),e.setRenderTarget(null),ne<o.height&&!h&&(h=1,e.compileAsync(m,s).then(()=>{h=2},()=>{}));let re=$&&u.ask(W);if(!oe&&!re)return e.render(r,s);let ce=e.autoClear,ae=e.getPixelRatio();e.clear(),e.autoClear=!1,re&&e.render(u.scene,s),oe&&(e.setScissorTest(!0),e.setScissor(0,0,o.width,(K+.5)/ae)),e.render(r,s),oe&&(e.setScissor(0,(K+.5)/ae,o.width,o.height),e.render(m,s),e.setScissorTest(!1)),e.autoClear=ce}async function P(B,W,q=null,N=[]){let Y=e.getRenderTarget(),j=B.fog;try{e.setRenderTarget(o);let $=q?e.compileAsync(R(q),W,B):e.compileAsync(B,W),ne=null;try{B.fog=null,ne=N.length&&e.compileAsync(R(N),W,B)}finally{B.fog=j}let K=g&&Promise.all([w,S].map(ee=>e.compileAsync(ee,s)));e.setRenderTarget(null),a.defines.FAST=+g;let oe=e.compileAsync(r,s);await Promise.all([$,ne,K,oe])}finally{e.setRenderTarget(Y)}}let R=B=>({traverse:W=>B.forEach(W),traverseVisible(){}});function C(B,W,q){let N=e.getRenderTarget();try{e.setRenderTarget(o),e.compile(R([B]),q,W)}finally{e.setRenderTarget(N)}}function L(B){o.samples!==B&&(o.samples=B,o.dispose())}function A(B){d!==!!B&&(d=!!B,v(),y())}return{material:a,skyline:u,resize:y,render:T,setDay:_,setOver:z,addOver:k,prepare:P,prepareOne:C,targets:()=>[{name:"painterly "+o.samples+"x",w:o.width,h:o.height,bpp:8*(o.samples+1)},{name:"kuwahara",w:l.width,h:l.height,bpp:16}],setSamples:L,setKuwaharaHalf:A,get kuwaharaHalf(){return d},get samples(){return o.samples},get target(){return o}}}function W0(e,t,n){let o=Math.max(0,Math.min(1,(n-e)/(t-e)));return o*o*(3-2*o)}function av(e,t){let n=e?.uniforms?.uGroundBox?.value;if(!n)return 0;let o=Math.max(n.x-t.x,0,t.x-n.x-n.z),r=Math.max(n.y-t.z,0,t.z-n.y-n.w),s=Math.hypot(o,r);return s<=8?1:1-W0(8,32,s)*(1-W0(.06,.16,(t.y-.02)/s))}function sv(e,t,n,o){let r=e?.tex?.image,s=e?.uniforms?.uGroundBox?.value;if(!r?.data||!s||t.y>10||t.y<.5)return n;let{width:a,height:i,data:m}=r,u=(t.x-s.x)*a/s.z-1,h=(t.z-s.y)*i/s.w-1;if(!(u>=-.5&&h>=-.5&&u<a-1&&h<i-1))return n;let c=Math.max(0,u),d=Math.max(0,h),l=Math.floor(c),f=Math.floor(d),v=c-l,x=d-f,E=4*(l+f*a)+3,w=E+4*a,S=m[E]+(m[E+4]-m[E])*v,g=m[w]+(m[w+4]-m[w])*v,y=8-(S+(g-S)*x)*(16/255),b=W0(2.9,6.3,y)*(1-W0(5.5,10,t.y));return n+(Math.min(o?.085:.13,n)-n)*b}var Gs=class e extends Te{constructor(t,n={}){super(t),this.isReflector=!0,this.type="Reflector",this.camera=new mi;let o=this,r=n.color!==void 0?new Ne(n.color):new Ne(8355711),s=n.textureWidth||512,a=n.textureHeight||512,i=n.clipBias||0,m=n.shader||e.ReflectorShader,u=n.multisample!==void 0?n.multisample:4,h=new pf,c=new X,d=new X,l=new X,f=new _e,v=new X(0,0,-1),x=new lt,E=new X,w=new X,S=new lt,g=new _e,y=new _e,b=this.camera,_=new sa(s,a,{samples:u,type:Zn}),p=new _e;this.projectionInverse=p,n.soft&&(_.texture.generateMipmaps=!0,_.texture.minFilter=na,_.depthTexture=new pi(s,a));let z=new at({name:m.name!==void 0?m.name:"unspecified",uniforms:mf.clone(m.uniforms),fragmentShader:m.fragmentShader,vertexShader:m.vertexShader});z.uniforms.tDiffuse.value=_.texture,z.uniforms.color.value=r,z.uniforms.textureMatrix.value=g,this.material=z,this.onBeforeRender=function(M,k,T){if(o.holdAll&&!o.holdDirection||(d.setFromMatrixPosition(o.matrixWorld),l.setFromMatrixPosition(T.matrixWorld),f.extractRotation(o.matrixWorld),c.set(0,0,1),c.applyMatrix4(f),E.subVectors(d,l),E.dot(c)>0))return;if(E.reflect(c).negate(),E.add(d),f.extractRotation(T.matrixWorld),v.set(0,0,-1),v.applyMatrix4(f),v.add(l),w.subVectors(d,v),w.reflect(c).negate(),w.add(d),b.position.copy(E),o.holdAll){b.updateMatrixWorld(),g.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),g.multiply(y),g.multiply(b.matrixWorldInverse),g.multiply(o.matrixWorld);return}if(b.up.set(0,1,0),b.up.applyMatrix4(f),b.up.reflect(c),b.lookAt(w),b.far=T.far,b.updateMatrixWorld(),b.projectionMatrix.copy(T.projectionMatrix),b.projectionMatrix.elements[8]*=-1,o.margin>1){let A=b.projectionMatrix.elements,D=o.margin;A[0]/=D,A[5]/=D,A[8]/=D,A[9]/=D}{let A=b.projectionMatrix.elements,D=A[14]/(A[10]-1),B=6e4;A[10]=-(B+D)/(B-D),A[14]=-2*B*D/(B-D)}y.copy(b.projectionMatrix),g.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),g.multiply(b.projectionMatrix),g.multiply(b.matrixWorldInverse),g.multiply(o.matrixWorld),h.setFromNormalAndCoplanarPoint(c,d),h.applyMatrix4(b.matrixWorldInverse),x.set(h.normal.x,h.normal.y,h.normal.z,h.constant);let H=b.projectionMatrix;if(S.x=(Math.sign(x.x)+H.elements[8])/H.elements[0],S.y=(Math.sign(x.y)+H.elements[9])/H.elements[5],S.z=-1,S.w=(1+H.elements[10])/H.elements[14],x.multiplyScalar(2/x.dot(S)),H.elements[2]=x.x,H.elements[6]=x.y,H.elements[10]=x.z+1-i,H.elements[14]=x.w,o.holdTexture)return;p.copy(H).invert(),o.visible=!1;let P=M.getRenderTarget(),R=M.xr.enabled,C=M.shadowMap.autoUpdate;M.xr.enabled=!1,M.shadowMap.autoUpdate=!1,M.setRenderTarget(_),M.state.buffers.depth.setMask(!0),M.autoClear===!1&&M.clear(),M.render(k,b),M.xr.enabled=R,M.shadowMap.autoUpdate=C,M.setRenderTarget(P);let L=T.viewport;L!==void 0&&M.state.viewport(L),o.visible=!0},this.getRenderTarget=function(){return _},this.dispose=function(){_.dispose(),o.material.dispose()}}};Gs.ReflectorShader={name:"ReflectorShader",uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null}},vertexShader:`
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

		}`};function iv(e){let t=null,n=!1,o=!1,r=!1,s=0,a=e.ANY_SAMPLES_PASSED_CONSERVATIVE;return{update(i){return i||(o=r=!1,s=0),t&&!n&&e.getQueryParameter(t,e.QUERY_RESULT_AVAILABLE)&&(r=o&&!e.getQueryParameter(t,e.QUERY_RESULT),e.deleteQuery(t),t=null),r},begin(i){t||i<s||!e.createQuery||e.isContextLost()||(t=e.createQuery(),t&&(o=n=!0,e.beginQuery(a,t),s=i+(r?75:240)))},end(){n&&(e.endQuery(a),n=!1)}}}function cv(e,t,n,o,r=!1){return e&&n>=0&&n<(t?330:r?125:o?63:32)}var lo={every:8,at:[-15.4,-11.9],out:[-.765,-.644],near:7.2,wider:.28,comes:7,goes:2.6,up:.0085,down:.0035},{floor:xy,min:s1,max:i1,sin:gy}=Math,Us=(e,t,n)=>(n=s1(1,i1(0,(n-e)/(t-e))),n*n*(3-2*n)),yy=e=>.8+.2*gy(e*2.399),wy=.32,lv=.3;function by(e){let t=e/lo.every-wy,n=xy(t),o=t-n,r=yy(n);return{rise:(lo.up*r+lo.down)*Us(0,lv,o)*(1-Us(lv,1,o))-lo.down*1,shine:r*Us(.03,.22,o)*(1-Us(.34,.86,o))}}function fv(e){let t=0,n=null;return{want:0,get strength(){return t},tick(o){let r=n===null?0:s1(.1,i1(0,o-n));if(n=o,t=this.want?s1(1,t+r/lo.comes):i1(0,t-r/lo.goes),!t)return e.x&&e.set(0,0,0,0),0;let s=Us(0,1,t),{rise:a,shine:i}=by(o);return e.set(s,o/lo.every,i,0),s*a}}}var Ur=e=>{let t=String(e);return t.includes(".")?t:t+"."},uv=`uniform vec4 uSwell;

      vec3 swellAt(vec2 w,float coast,float px){
        vec2 q=w-vec2(${lo.at.map(Ur)}), o=vec2(${lo.out.map(Ur)}); float off=dot(q,o), along=dot(q,vec2(-o.y,o.x));
        off+=(2.6*sin(along*.041+.9)+1.1*sin(along*.113+1.7+uTime*.03))*smoothstep(4.,40.,off); off=max(mix(coast,off,smoothstep(2.,7.6,coast)),0.);
        float beat=uSwell.y+log(1.+off*${Ur(lo.wider)}/${Ur(lo.near)})/${Ur(lo.wider)}, id=floor(beat), f=fract(beat), wide=${Ur(lo.near)}+${Ur(lo.wider)}*off;
        float k=uSwell.x*(.80+.20*sin(id*2.399))*(.62+.76*vnoise(vec2(along/(wide*2.6)+id*5.3,id*3.1)))*smoothstep(5.,16.,wide/px)*(1.-smoothstep(260.,620.,off));
        float soft=.034+1.5*px/wide, brow=smoothstep(.49-soft,.49+soft,f+.030*(vnoise(vec2(along/(wide*.30)+id*3.7,2.+uTime*.06))-.5)), light=brow*(.30+.70*(1.-smoothstep(.49,.60,f)))*(1.-smoothstep(.52,.97,f)), dash=vnoise(vec2(along/(wide*.85)-uTime*.05+id*9.7,f*5.+id*2.3));
        return vec3(k*sin(6.2831853*f),k*light*(.45+.85*smoothstep(.30,.74,dash)),k*smoothstep(.12,.46,f)*(1.-brow));
      }
`;function dv({renderer:e,camera:t,scene:n,memoryTier:o,time:r,shadow:s,boatWaterline:a,sun:i,dev:m=[],ground:u=null,seen:h=null,mirror:{MIRROR:c,MIRROR_KEEP:d,LOD:l,knobs:f,applyBladeLod:v,skip:x=[],leaf:E=null,holdFrame:w=null,lods:S=null}}){let g=new Gs(new vi(2620,72),{clipBias:0,textureWidth:512,textureHeight:512,color:16777215,soft:!0,multisample:o&&!(typeof location<"u"&&/[?&]mmsaa=4/.test(location.search))?0:4});g.margin=o?1.12:1;{let A=e.getContext();!A.getExtension("EXT_color_buffer_float")&&!A.getExtension("EXT_color_buffer_half_float")&&(g.getRenderTarget().texture.type=ra)}g.rotation.x=-Math.PI/2,g.position.set(14.5,.02,0);let y=g.material;y.uniforms.uSwell={value:new lt};let b=g.userData.swell=fv(y.uniforms.uSwell.value);y.uniforms.uTime=r,y.uniforms.uAway={value:0},Object.assign(y.uniforms,{uShMatrix:s.matrix,uShMap:s.map,uShNear:s.near,uShSize:s.size,uShOn:s.on,uShLite:s.lite}),y.uniforms.uBoatPointCount={value:0},y.uniforms.uBoatPlanes={value:Array.from({length:32},()=>new X)},y.uniforms.uBoatCenter={value:new ke},a.then(A=>{Sy(A).forEach((D,B)=>y.uniforms.uBoatPlanes.value[B].set(...D)),y.uniforms.uBoatCenter.value.set(...A.center),y.uniforms.uBoatPointCount.value=A.polygon.length}).catch(A=>console.error(A));let _=g.getRenderTarget();g.userData.mirror={width:512,setSize(A){this.width=A,this.shape()},shape(){let A=o?Math.sqrt(_o.clamp(t.aspect,.4,2.5)):1,D=4*Math.round(this.width*A/4),B=4*Math.round(this.width/A/4);(D!==_.width||B!==_.height)&&_.setSize(D,B)}};let p=iv(e.getContext()),z=-1/0;Object.assign(y.uniforms,{tMirrorDepth:{value:_.depthTexture},uMirrorProjInv:{value:g.projectionInverse},uMirrorRad:{value:new ke(1,1)},uMirrorSize:{value:new ke(_.width,_.height)},uSoft:{value:new ke(.008,1)}}),y.uniforms.uSun=i;let M=Array.from({length:6},()=>new lt(0,0,0,0));y.uniforms.uRip={value:M},y.uniforms.uGlitter={value:new lt(.1,1.05,.14,.78)},Object.assign(y.uniforms,{uBoatAxis:Qe.axis,uBoatHeave:Qe.heave,uBoatRoll:Qe.roll,uBoatPitch:Qe.pitch}),y.uniforms.uCamF={value:new ke(0,-1)},y.uniforms.uVfov={value:_o.degToRad(t.fov)},y.uniforms.uCamPitch={value:0},u&&Object.assign(y.uniforms,u.uniforms,{uBedTile:fa.bed}),o&&(y.defines=Object.assign(y.defines||{},{CHEAP_WATER:""}));for(let A of m)y.defines=Object.assign(y.defines||{},{["WDEV_"+A.toUpperCase()]:""});g.updateMatrixWorld(!0),y.uniforms.uSeaWorldInverse={value:g.matrixWorld.clone().invert()},y.polygonOffset=!1,u&&(y.blending=J1,y.blendSrcAlpha=ef,y.blendDstAlpha=tf),y.vertexShader=`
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
      radius+=vec2(1.52/${(2*xo.half).toFixed(1)})+1.1/max(vec2(1.),uShSize);
      vWaterShadow=vec4(max(vec2(0.),centre-radius),min(vec2(1.),centre+radius));`:"vWaterShadow=vec4(0.,0.,1.,1.);"}
      gl_Position = projectionMatrix * viewMatrix * wp;
    }`,y.fragmentShader=`
    ${eo}
    ${u?`#define WATER_GROUND
`+En+Gf:""}
    ${Nd}
    ${iu}
    uniform sampler2D tDiffuse;
    uniform sampler2D tMirrorDepth;
    uniform mat4 uShMatrix;
    ${Es}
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
    ${uv}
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
          const float BOX = ${(2*xo.half).toFixed(1)};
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
        float shallow = (1. - smoothstep(1.0,6.2,coast+1.9*wob2)) * tide;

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
    }`;{let A=g.onBeforeRender,D=new Nt,B=new _e,W=[],q=g.userData.mirrored={seen:!0};g.drawMirror=function(...Y){if(f.noMirror)return;let j=f.mirrorHoldMode!=="texture";g.holdAll=T&&j,g.holdDirection=f.mirrorHoldMode==="direction",g.holdTexture=T&&!j,T||g.userData.mirror.shape();let $=()=>{A.apply(this,Y);let ee=g.camera.projectionMatrix.elements;y.uniforms.uMirrorRad.value.set(ee[0]/2,ee[5]/2),y.uniforms.uMirrorSize.value.set(_.width,_.height)};if(T){(!g.holdAll||g.holdDirection)&&$();return}H.copy(t.matrixWorld),P.copy(t.projectionMatrix),z=performance.now(),S&&S.mirror(),c.value=1;let ne=s.lite.value;ne&&f.mirrorPlain!==!1&&(s.lite.value=2);let K=d.value;f.mirrorKeep===void 0&&(d.value=sv(u,t.position,K,o));let oe=f.mirrorKeep===void 0?av(u,t.position):0;v(t,d.value,l.value>=.5,f.lodRangeOff,!0,oe),E&&E.mirror();for(let ee of x)W.push(ee.visible),ee.visible=!1;try{$()}finally{c.value=0,s.lite.value=ne,d.value=K;for(let ee=x.length-1;ee>=0;ee--)x[ee].visible=W.pop();E&&E.main(),S&&S.main(),v(t,1,l.value>=.5,f.lodRangeOff)}};let N=n.onAfterShadows;n.onAfterShadows=function(Y,j,$){N&&N.apply(this,arguments),!($!==t||!g.visible)&&(B.multiplyMatrices($.projectionMatrix,$.matrixWorldInverse),D.setFromProjectionMatrix(B),(!g.frustumCulled||D.intersectsObject(g))&&(!h||(q.seen=h($)))&&g.drawMirror(Y,j,$))},g.onBeforeRender=function(Y,j,$){$===t&&p.begin(performance.now())},g.onAfterRender=function(Y,j,$){$===t&&p.end()}}g.renderOrder=1,n.add(g);let k=new X,T=!1,H=new _e,P=new _e,R=()=>f.mirrorHold!==void 0&&f.mirrorHold!==null?!!f.mirrorHold:(f.mirrorHalf!==void 0?f.mirrorHalf:o)&&!f.mirrorEveryFrame&&!!(w?w():(C++&1)===1),C=0;function L(A,D,B=!1,W=null){let q=W?Math.hypot(A.position.x-W.x,A.position.z-W.z):1/0,N=B?0:_o.smoothstep(q,3.2,6.4);D.value=g.position.y=.02+N*(au(y.uniforms.uTime.value)-.02)+b.tick(y.uniforms.uTime.value),g.updateMatrixWorld(),y.uniforms.uSeaWorldInverse.value.copy(g.matrixWorld).invert(),A.updateWorldMatrix(!0,!1);let Y=H.equals(A.matrixWorld)&&P.equals(A.projectionMatrix),j=p.update(Y),$=performance.now()-z;f.mirrorHold!=null||f.mirrorEveryFrame||f.mirrorHalf===!1?T=R()&&(f.mirrorHold!=null||Y):T=cv(Y,j,$,o,R()),!(T&&f.mirrorHoldMode!=="texture")&&(A.getWorldDirection(k),g.material.uniforms.uCamPitch.value=Math.min(Math.max(-k.y,0),1),g.material.uniforms.uVfov.value=_o.degToRad(A.fov),k.y=0,k.lengthSq()>1e-6&&(k.normalize(),g.material.uniforms.uCamF.value.set(k.x,k.z)))}return{mesh:g,updateCamera:L,ripples:M,swell:b}}function Sy({polygon:e,center:t}){return e.map(([n,o],r)=>{let[s,a]=e[(r+1)%e.length],i=Math.hypot(s-n,a-o);if(!i)return[0,0,1];let m=(a-o)/i,u=(n-s)/i;return[m,u,m*(n-t[0])+u*(o-t[1])]})}var N0=.008333333333333333,c1=e=>{let t=Math.sin(e*127.1+37.7)*43758.5453;return t-Math.floor(t)};function mv(e,t,n,o){return{d:[0,0],v:[0,0],a:[0,0],w:2*Math.PI*e,damping:t,drag:n,stiffening:o}}function hv(){return{remainder:0,trunk:mv(.29,.38,.45,1.8),branches:Array.from({length:6},(e,t)=>mv(.53+.3*c1(t),.48+.12*c1(t+9),.95+.35*c1(t+3),2.2))}}function pv(e,t,n,o){let r=Math.hypot(...t),s=e.drag*r/(1+r*r/36),a=e.w*e.w*(1+e.stiffening*(e.d[0]**2+e.d[1]**2));for(let i=0;i<2;i++)e.a[i]=s*t[i]-a*e.d[i]-2*e.damping*e.w*e.v[i]-.24*(n?.[i]||0),e.v[i]+=e.a[i]*o,e.d[i]+=e.v[i]*o}function vv(e,t,n,o){if(!(!Number.isFinite(t)||t<=0))for(e.remainder+=Math.min(t,.1);e.remainder+1e-10>=N0;)pv(e.trunk,n,null,N0),e.branches.forEach((r,s)=>pv(r,o[s],e.trunk.a,N0)),e.remainder-=N0}var Vs={centers:[[28.627,9.169,-3.422],[29.807,11.739,-3.172],[30.407,10.414,-3.072],[32.167,10.289,-3.572],[31.942,8.319,-2.247],[33.517,13.904,-2.997]],radii:[[2.328,1.654,2.207],[2.25,1.576,1.722],[1.911,1.843,3.371],[1.484,2.013,2.255],[2.527,1.159,1.746],[2.047,2.124,1.406]],right:[1,0,0],depth:[0,0,1]};function xv({wind:e,collide:t}){let n={base:3,height:17,cx:24,cz:3,tmp:new ke,bbox:null,dynamics:hv(),uTrunk:{value:new ke},uBranch:{value:Array.from({length:6},()=>new ke)},uBase:{value:3},uHeight:{value:17},uFlutter:{value:0},uCentre:{value:new ke},uWidth:{value:12},init(a){this.bbox?this.bbox.union(a):this.bbox=a.clone(),a=this.bbox,this.base=a.min.y,this.height=a.max.y-a.min.y,this.cx=(a.min.x+a.max.x)/2,this.cz=(a.min.z+a.max.z)/2,this.uBase.value=this.base,this.uHeight.value=this.height,this.uCentre.value.set(this.cx,this.cz),this.uWidth.value=Math.max(a.max.x-a.min.x,a.max.z-a.min.z),t.trunk&&(t.trunk.top=this.base+.55*this.height)},step(a){let i=e();i.at(this.cx,this.base+this.height*.78,this.cz,this.tmp);let m=this.tmp.toArray();this.uFlutter.value=this.tmp.length();let u=Array.from({length:6},(h,c)=>{let d=c*2.39996323;return i.at(this.cx+Math.cos(d)*this.uWidth.value*.3,this.base+this.height*(.42+c*.095),this.cz+Math.sin(d)*this.uWidth.value*.3,this.tmp),this.tmp.toArray()});vv(this.dynamics,a,m,u),this.uTrunk.value.fromArray(this.dynamics.trunk.d),this.uBranch.value.forEach((h,c)=>h.fromArray(this.dynamics.branches[c].d))}},o={centers:{value:Vs.centers.map(a=>new X(a[0],a[1],a[2]))},radii:{value:Vs.radii.map(a=>new X(...a))},right:{value:new X(...Vs.right)},depth:{value:new X(...Vs.depth)}};return{Tree:n,TREE_VOLUME:o,BARK_DECL:`attribute float _girth; attribute vec3 _grain; varying float vGirth;
#define WOOD_REST (_girth > 0. ? _grain : position)
`,BARK_GIRTH:`
 vGirth = _girth > 0. ? _girth : 1.;
`}}function gv({scene:e,oilSun:t,plasterLive:n,visibleSunOn:o,shadow:r,knobs:s}){let a=new wn,i={base:new X(-.84,-.242,-.485).normalize(),light:null,t:.5};{let d=new kf("#ffedd2",.55);d.castShadow=!0,d.shadow.mapSize.set(4096,4096);let l=d.shadow.camera;l.left=-xo.half,l.right=xo.half,l.top=xo.half,l.bottom=-xo.half,l.near=xo.near,l.far=xo.far,d.shadow.bias=-8e-5,d.shadow.normalBias=.055;let f=new ia;f.position.set(8,2,0),a.add(f),d.target=f,a.add(d),a.add(new zf("#f4f2e8","#aeb492",.45)),i.light=d,m(.5)}function m(d){i.t=d;let l=(d-.5)*Math.PI*.85,f=i.base.clone().applyAxisAngle(new X(0,1,0),l);t.value.copy(f).negate(),i.light.position.copy(f.multiplyScalar(-420)).add(i.light.target.position)}function u(d){n.value=d?1:0,o.value=d?1:0,d?e.add(a):e.remove(a)}function h(){if(!i.light)return;let d=s.shadow||4096;if(d!==i.light.shadow.mapSize.x){i.light.shadow.mapSize.set(d,d),i.light.shadow.map&&(i.light.shadow.map.dispose(),i.light.shadow.map=null);let l=4096/d;i.light.shadow.bias=-8e-5*l,i.light.shadow.normalBias=.055*l}}function c(){i.light&&(i.light.shadow.map&&(r.map.value=i.light.shadow.map.texture,r.matrix.value.copy(i.light.shadow.matrix),r.size.value.copy(i.light.shadow.mapSize)),r.on.value=a.parent===e&&i.light.shadow.map?r.strength??1:0)}return{SUN:i,sunRig:a,placeSun:m,setLiveLight:u,updateShadowMapSize:h,updateShadowUniforms:c}}var Ey=18/36;function O0(e){return 2*Math.atan(Ey/Math.min(Math.max(e,1),2.4))*180/Math.PI}console.assert(Math.abs(O0(2.4)-23.5366)<.001,"heroFov(2.4) must be the hero lens, 36 mm on 36 mm at 2.4:1");var yv=-.135;function _y(e){let t=Math.min(Math.max((e-2.4)/1.1555555555555554,0),1),n=Math.min(Math.max((e-1)/.6,0),1);return(yv+t*(-.2068-yv))*n}var zy=.122;function wv({canvas:e}){let t=new mi(O0(innerWidth/innerHeight),innerWidth/innerHeight,1.5,6e3),n={shift:zy,hold:1};function o(){t.setViewOffset(innerWidth,innerHeight,_y(innerWidth/innerHeight)*innerWidth*n.hold,-n.shift*innerHeight*n.hold,innerWidth,innerHeight)}o();let r=new X(3,4.45,120),s=new X(8,4.45,0);t.position.copy(r);let a=null,i=null,m={target:s.clone(),update(){a?.update()},getDistance:()=>t.position.distanceTo(m.target)};e.style.touchAction="none";let u=()=>i||=import("./OrbitControls-CBRGK2CX.js").then(({OrbitControls:w})=>{let S=new w(t,e);S.target=m.target,S.enableDamping=!0,S.dampingFactor=.06,S.minDistance=6,S.maxDistance=320,S.maxPolarAngle=Math.PI*.495,S.enabled=!h.on,a=S}),h=null,c=()=>{};function d(w){h=w.FLY,c=()=>w.syncFromCamera()}function l(w,S,g,y,b,_){return t.position.set(w,S,g),t.lookAt(y,b,_),c(),{eye:t.position.toArray(),yaw:h.yaw,pitch:h.pitch}}function f(w){if(h.on=w==="fly",h.on)m.update(),c(),a&&(a.enabled=!1);else{let g=new X;t.getWorldDirection(g),m.target.copy(t.position).addScaledVector(g,60),t.rotation.z=0,t.fov=h.fov0,o(),a?(a.enabled=!0,a.update()):u().catch(y=>{i=null,console.error("the orbit camera did not load",y)})}let S=document.getElementById("c-cam");S&&S.value!==w&&(S.value=w)}function v(){a&&(a.enabled=!1),t.position.copy(r),m.target.copy(s),t.up.set(0,1,0),t.lookAt(s),t.rotation.z=0,t.aspect=innerWidth/innerHeight,t.fov=h.fov0=O0(t.aspect),o(),t.updateProjectionMatrix(),h.on=!0,c();let w=document.getElementById("c-cam");w&&(w.value="fly")}let x=1.33;function E(){v(),t.position.lerpVectors(s,r,x),m.target.copy(s)}return{camera:t,controls:m,heroFov:O0,HORIZON:n,applyHorizon:o,HERO_POS:r,HERO_TARGET:s,DEFAULT_PULLBACK:x,LOOKAT:l,setCamMode:f,restoreHero:v,restoreDefault:E,bindFly:d}}var to=.008333333333333333,ky=to*to,l1=Math.exp(-1.1*to),Ty=28,$s=class{constructor({nx:t,ny:n,positions:o,pins:r}){this.nx=t,this.ny=n,this.rest=Float64Array.from(o),this.x=Float64Array.from(o),this.previous=Float64Array.from(o),this.velocity=new Float64Array(o.length),this.inv=new Float64Array(o.length/3).fill(1);for(let u of r)this.inv[u]=0;this.pins=r;let s=[];this.accumulator=0,this.time=0;let a=(u,h,c)=>{let d=Math.hypot(...[0,1,2].map(l=>o[u*3+l]-o[h*3+l]));s.push({a:u,b:h,length:d,compliance:c})};for(let u=0;u<n;u++)for(let h=0;h<t;h++){let c=u*t+h;h+1<t&&a(c,c+1,1e-8),u+1<n&&a(c,c+t,1e-8),h+1<t&&u+1<n&&(a(c,c+t+1,5e-8),a(c+1,c+t,5e-8)),h+2<t&&a(c,c+2,2e-4),u+2<n&&a(c,c+2*t,2e-4)}let i=s.filter(u=>this.inv[u.a]+this.inv[u.b]>0),m=i.length;this.ends=new Int32Array(m*2),this.length=new Float64Array(m),this.alpha=new Float64Array(m),this.lambda=new Float64Array(m),this.share=new Float64Array(m),this.give=new Float64Array(m*2),i.forEach((u,h)=>{this.give[h*2]=this.inv[u.a],this.give[h*2+1]=this.inv[u.b],this.ends[h*2]=u.a*3,this.ends[h*2+1]=u.b*3,this.length[h]=u.length,this.alpha[h]=u.compliance/ky,this.share[h]=1/(this.inv[u.a]+this.inv[u.b]+this.alpha[h])}),this.taut=s.filter(u=>u.compliance<1e-6),this.tetherPin=new Int32Array(this.inv.length),this.tetherLength=new Float64Array(this.inv.length);for(let u=0;u<this.inv.length;u++){let h=r[0],c=1/0;for(let d of r){let l=Math.hypot(...[0,1,2].map(f=>o[u*3+f]-o[d*3+f]));l<c&&(c=l,h=d)}this.tetherPin[u]=h*3,this.tetherLength[u]=c*1.015}}step(t,n,o=-1/0){for(this.accumulator=Math.min(this.accumulator+Math.max(0,Math.min(t,.1)),.1);this.accumulator+1e-10>=to;)this.substep(n,o),this.accumulator-=to}substep(t,n){let{x:o,previous:r,velocity:s,inv:a,rest:i,nx:m,ny:u}=this,h=a.length;r.set(o),this.time+=to;let c=this.time*2.6,d=this.time*4.3,l=this.time*7.1;for(let _=0,p=0,z=0;_<h;_++,++z===m&&(z=0,p++)){let M=_*3;if(!a[_]){o[M]=i[M],o[M+1]=i[M+1],o[M+2]=i[M+2],s[M]=s[M+1]=s[M+2]=0;continue}let k=z>0?M-3:M,T=z+1<m?M+3:M,H=p>0?M-3*m:M,P=p+1<u?M+3*m:M,R=r[T]-r[k],C=r[T+1]-r[k+1],L=r[T+2]-r[k+2],A=r[P]-r[H],D=r[P+1]-r[H+1],B=r[P+2]-r[H+2],W=C*B-L*D,q=L*A-R*B,N=R*D-C*A,Y=Math.sqrt(W*W+q*q+N*N)||1;W/=Y,q/=Y,N/=Y;let j=t(r[M],r[M+1],r[M+2]),$=j[0],ne=j[1],K=$-s[M],oe=-s[M+1],ee=ne-s[M+2],re=K*W+oe*q+ee*N,ce=Math.sqrt($*$+ne*ne),ae=Math.max(0,Math.min(1,(3.5-ce)/1.5)),te=1+3*ae*ae*(3-2*ae),I=i[M]*.72+i[M+2]*.61,Z=ae*Math.min(1.3,ce*1.35)*(.95*Math.sin(c+I+i[M+1]*.65)+.28*Math.sin(d+I*1.7-i[M+1]*1.2)+.95*(p/u)*(p/u)*Math.sin(l-I*9+p*.8)),F=re+Z,O=Math.max(-28,Math.min(28,1.05*te*F*Math.abs(F))),V=(.06+.18*Math.min(10,Math.sqrt(K*K+oe*oe+ee*ee)))*(1+.4*ae);s[M]=(s[M]+(O*W+V*(K-re*W))*to)*l1,s[M+1]=(s[M+1]+(O*q+V*(oe-re*q)-9.81)*to)*l1,s[M+2]=(s[M+2]+(O*N+V*(ee-re*N))*to)*l1,o[M]+=s[M]*to,o[M+1]+=s[M+1]*to,o[M+2]+=s[M+2]*to}let{ends:f,give:v,length:x,alpha:E,lambda:w,share:S,tetherPin:g,tetherLength:y}=this,b=x.length;w.fill(0);for(let _=0;_<Ty;_++){for(let p=0;p<b;p++){let z=f[p*2],M=f[p*2+1],k=o[M]-o[z],T=o[M+1]-o[z+1],H=o[M+2]-o[z+2],P=Math.sqrt(k*k+T*T+H*H)||1e-9,R=(x[p]-P-E[p]*w[p])*S[p];w[p]+=R;let C=R/P,L=v[p*2]*C,A=v[p*2+1]*C;o[z]-=L*k,o[z+1]-=L*T,o[z+2]-=L*H,o[M]+=A*k,o[M+1]+=A*T,o[M+2]+=A*H}for(let p=0;p<h;p++)if(a[p]){let z=p*3,M=g[p],k=y[p],T=o[z]-i[M],H=o[z+1]-i[M+1],P=o[z+2]-i[M+2],R=T*T+H*H+P*P;if(R>k*k){let C=k/Math.sqrt(R);o[z]=i[M]+T*C,o[z+1]=i[M+1]+H*C,o[z+2]=i[M+2]+P*C}o[z+1]<n&&(o[z+1]=n)}}for(let _=0;_<h;_++)if(a[_]){let p=_*3;s[p]=(o[p]-r[p])/to,s[p+1]=(o[p+1]-r[p+1])/to,s[p+2]=(o[p+2]-r[p+2])/to}}maxStretch(){return Math.max(...this.taut.map(t=>Math.hypot(...[0,1,2].map(n=>this.x[t.a*3+n]-this.x[t.b*3+n]))/t.length))}};function bv(e){return e.updateWorldMatrix(!0,!1),e.geometry.applyMatrix4(e.matrixWorld),Ay(e)}function Ay(e){return(e.parent?e.parent.matrixWorld.clone().invert():new _e).decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),new Ye().setFromObject(e)}function Sv(e,t){let n=new Map,o=[],r=new Float64Array(e.length);for(let s=0;s<t.length;s+=3){let[a,i,m]=[t[s]*3,t[s+1]*3,t[s+2]*3],u=(c,d,l)=>e[c+l]-e[d+l],h=[0,1,2].map(c=>{let d=(c+1)%3,l=(c+2)%3;return u(m,i,d)*u(a,i,l)-u(m,i,l)*u(a,i,d)});for(let c of[a,i,m])for(let d=0;d<3;d++)r[c+d]+=h[d]}for(let s=0;s<r.length;s+=3){let a=1/(Math.hypot(r[s],r[s+1],r[s+2])||1);r[s]*=a,r[s+1]*=a,r[s+2]*=a}for(let s=0;s<e.length/3;s++){let a=Math.round(e[s*3]*2e4)+","+Math.round(e[s*3+1]*2e4)+","+Math.round(e[s*3+2]*2e4),i=n.get(a);if(!i){n.set(a,[[s]]);continue}let m=i.find(([u])=>r[u*3]*r[s*3]+r[u*3+1]*r[s*3+1]+r[u*3+2]*r[s*3+2]>.15);m?m.push(s):i.push([s])}for(let s of n.values())for(let a of s)a.length>1&&o.push(a.length,...a);return Int32Array.from(o)}function Mv(e,t){for(let n=0;n<t.length;n+=t[n]+1){let o=0,r=0,s=0,a=n+1+t[n];for(let m=n+1;m<a;m++){let u=t[m]*3;o+=e[u],r+=e[u+1],s+=e[u+2]}let i=1/(Math.sqrt(o*o+r*r+s*s)||1);o*=i,r*=i,s*=i;for(let m=n+1;m<a;m++){let u=t[m]*3;e[u]=o,e[u+1]=r,e[u+2]=s}}}function Ry(e){return e.garments.map(({patch:t,binding:n})=>{let o=new Int32Array(n.length),r=new Int32Array(4*o.length),s=new Float64Array(r.length),a=new Float64Array(o.length);for(let i=0;i<o.length;i++){let m=n[i];o[i]=m.id,a[i]=m.blend,r.set(m.keys,i*4),s.set(m.weights,i*4)}return{nx:t.nx,ny:t.ny,positions:Array.from(t.rest),pins:Array.from(t.pins),ids:o,keys:r,weights:s,blend:a}})}var Ly=1/30;function Ev(e,t,n=null){return{garments:[],mesh:null,worker:null,workerReady:!1,inFlight:!1,pendingDt:0,affected:null,buffer:null,cfg:null,lastMaxStretch:1,from:null,to:null,alpha:1,blendDt:0,lastResultAt:0,init(o){let r=this.bind(o);for(;!r.next().done;);},async prepare(o,r){let s=this.bind(o),a=performance.now();for(;!s.next().done;)performance.now()-a<4||(await r(),a=performance.now())},*bind(o){let r=o.geometry,s=r.attributes.position,a=Float32Array.from(s.array),i=s.count;o.updateWorldMatrix(!0,!1);for(let R=0;R<i;R++)a[R*3+1]=-s.getZ(R),a[R*3+2]=s.getY(R);let m=o.matrixWorld.clone().multiply(new e.Matrix4().makeRotationX(-Math.PI/2)),u=new e.Vector3(1,0,0).transformDirection(m),h=new e.Vector3(u.z,0,-u.x),c=R=>.208+.12*R*R,d=new Uint8Array(i),l=Int32Array.from({length:i},(R,C)=>C),f=R=>{for(;l[R]!==R;)l[R]=l[l[R]],R=l[R];return R},v=(R,C)=>{d[R]&&d[C]&&(l[f(R)]=f(C))},x=new Map;for(let R=0;R<i;R++){R%2048||(yield);let C=a[R*3],L=a[R*3+2];if(d[R]=Math.abs(C)<.858&&L<c(C)-.012,!d[R])continue;let A=C>.704?1:0,D=Math.round(C*1e4),B=Math.round(a[R*3+1]*1e4),W=Math.round(L*1e4),q=Math.abs(D)<5e4&&Math.abs(B)<5e4&&Math.abs(W)<5e4?(((D+5e4)*100001+(B+5e4))*100001+(W+5e4))*2+A:`${D},${B},${W},${A}`;x.has(q)?v(R,x.get(q)):x.set(q,R)}let E=r.index?.array||Uint32Array.from({length:i},(R,C)=>C);for(let R=0;R<E.length;R+=3)for(let C=0;C<3;C++){!C&&!(R%6144)&&(yield);let L=E[R+C],A=E[R+(C+1)%3];a[L*3]>.704==a[A*3]>.704&&v(L,A)}let w=new Map;for(let R=0;R<i;R++){if(R%4096||(yield),!d[R])continue;let C=f(R);w.has(C)||w.set(C,[]),w.get(C).push(R)}let S=[...w.values()].filter(R=>R.length>150),g=.004,y=.003,b=new Map,_=new Uint8Array(i),p=(R,C,L)=>Math.abs(R)<5e4&&Math.abs(C)<5e4&&Math.abs(L)<5e4?((R+5e4)*100001+(C+5e4))*100001+(L+5e4):`${R},${C},${L}`,z=0;for(let R=0;R<S.length;R++)for(let C of S[R]){z++%1024||(yield),_[C]=1;let L=p(Math.floor(a[C*3]/g),Math.floor(a[C*3+1]/g),Math.floor(a[C*3+2]/g));b.has(L)||b.set(L,[]),b.get(L).push({id:C,garment:R})}for(let R=0;R<i;R++)if(d[R]&&!_[R]){z++%384||(yield);let C=a[R*3],L=a[R*3+1],A=a[R*3+2],D=Math.floor(C/g),B=Math.floor(L/g),W=Math.floor(A/g),q=-1,N=y*y;for(let Y=-1;Y<=1;Y++)for(let j=-1;j<=1;j++)for(let $=-1;$<=1;$++)for(let ne of b.get(p(D+Y,B+j,W+$))||[]){let K=ne.id*3,oe=C-a[K],ee=L-a[K+1],re=A-a[K+2],ce=oe*oe+ee*ee+re*re;ce<N&&(N=ce,q=ne.garment)}q>=0&&S[q].push(R)}yield,bv(o),r.computeBoundingSphere(),o.boundingSphere=r.boundingSphere.clone(),o.boundingSphere.radius+=3,o.frustumCulled=!0;let M=new Int8Array(i).fill(-1);S.forEach((R,C)=>{for(let L of R)M[L]=C});let k=this.line=pd(r,R=>M[R]>=0);r.index&&r.setIndex(k.thin(r.index)),this.position=r.attributes.position,this.normal=r.attributes.normal,this.rest=Float32Array.from(this.position.array),this.restNormal=Float32Array.from(this.normal.array),this.garments=[];let T=[];for(let R of S){let C=1/0,L=-1/0,A=1/0;for(let ne of R)C=Math.min(C,a[ne*3]),L=Math.max(L,a[ne*3]),A=Math.min(A,a[ne*3+2]);let D=m.getMaxScaleOnAxis(),B=(L-C)*D,W=Math.max(5,Math.ceil(B/.09)+1),q=Math.max(5,Math.ceil((c((C+L)/2)-A)*D/.09)+1),N=[],Y=new e.Vector3;for(let ne=0;ne<q;ne++)for(let K=0;K<W;K++){let oe=C+(L-C)*K/(W-1),ee=ne/(q-1);Y.set(oe,0,c(oe)+(A-c(oe))*ee).applyMatrix4(m),N.push(...Y.toArray())}let j=new $s({nx:W,ny:q,positions:N,pins:[0,W-1]}),$=[];for(let ne of R){z++%1024||(yield);let K=a[ne*3],oe=a[ne*3+2],ee=Math.max(0,Math.min(W-1.00001,(K-C)/(L-C)*(W-1))),re=Math.max(0,Math.min(q-1.00001,(c(K)-oe)/(c(K)-A)*(q-1))),ce=Math.floor(ee),ae=Math.floor(re),te=ee-ce,I=re-ae,Z=[ae*W+ce,ae*W+ce+1,(ae+1)*W+ce,(ae+1)*W+ce+1],F=[(1-te)*(1-I),te*(1-I),(1-te)*I,te*I],O=(c(K)-oe)*D,V=Math.min(1,Math.max(0,(O-.03)/.09));$.push({id:ne,keys:Z,weights:F,blend:V})}this.garments.push({patch:j,binding:$,normal:h}),T.push({ids:R,w:(L-C)*D,x:(C+L)/2,at:ne=>[(a[ne*3]-C)*D,(c(a[ne*3])-a[ne*3+2])*D]})}yield;let H=cd(i,T.sort((R,C)=>R.x-C.x),r.index?.array),P=T.map(R=>{let C=Math.ceil(R.w*100)+1,L=new Float64Array(C),A=new Uint16Array(C);for(let D of R.ids)if(H[D*4+1]<900){let W=Math.min(C-1,Math.floor(H[D*4]/100));L[W]+=H[D*4+2],A[W]++}return D=>{let B=D*100-.5,W=Math.floor(B),q=N=>{for(let Y=0;Y<9;Y++)for(let j of[N-Y,N+Y])if(j>=0&&j<C&&A[j])return L[j]/A[j];return 0};return q(W)+(q(W+1)-q(W))*(B-W)}});for(let R of k.strays){let C=-1,L=null,A=.1;T.forEach((D,B)=>{let W=D.at(R),q=Math.max(-W[0],W[0]-D.w,0);(q<A||q===A&&C>=0&&D.w<T[C].w)&&(A=q,C=B,L=[Math.min(D.w,Math.max(0,W[0])),Math.max(0,W[1])])}),C>=0&&(H[R*4]=L[0]*1e4,H[R*4+1]=L[1]*1e4,H[R*4+2]=P[C](L[0]),H[R*4+3]=C+2)}r.setAttribute("aCloth",new e.BufferAttribute(H,4)),this.mesh=o,console.info("cloth rig:",this.garments.length,"connected textiles;",this.garments.reduce((R,C)=>R+C.binding.length,0),"bound vertices"),n&&typeof Worker<"u"&&this.startWorker(n)},startWorker(o){let r;try{r=new Worker(o.url,{type:"module"})}catch(h){console.warn("cloth worker unavailable, solving on the main thread",h);return}let s=this.mesh.geometry,a=s.index?Int32Array.from(s.index.array):Int32Array.from({length:this.position.count},(h,c)=>c);r.onmessage=h=>{let c=h.data;if(c.type==="ready"){this.affected=c.affected,this.normal.array.set(c.normals),this.normal.needsUpdate=!0,this.workerReady=!0;return}if(c.type==="result"){let d=new Float32Array(c.data),l=d.length,f=this.from;if(!this.to)this.from=d.slice();else if(this.alpha===1)this.from=this.to;else{let E=this.from,w=this.to,S=this.alpha;for(let g=0;g<l;g++)E[g]+=(w[g]-E[g])*S;f=w}let v=performance.now(),x=this.lastResultAt?(v-this.lastResultAt)/1e3:0;this.lastResultAt=v,this.to=d,this.alpha=0,this.blendDt=Math.max(c.dt||0,Math.min(x,.25),.001),this.buffer=f?f.buffer:null,this.inFlight=!1,this.lastMaxStretch=c.maxStretch}},r.onerror=h=>{console.warn("cloth worker failed, solving on the main thread",h.message||h),this.worker=null,this.workerReady=!1,this.inFlight=!1};let i=Float32Array.from(this.rest),m=Ry(this),u=[a.buffer,i.buffer];for(let h of m)u.push(h.keys.buffer,h.weights.buffer,h.blend.buffer,h.ids.buffer);r.postMessage({type:"init",rest:i,index:a,garments:m,dir:o.dir,top:o.top},u),this.worker=r,this.cfg=o},step(o){if(!this.mesh)return;if(this.worker){this.pendingDt=Math.min(this.pendingDt+o,Ly);let a=!!this.seen&&!this.seen();if(this.workerReady&&!this.inFlight&&!(a&&this.ran>8)){let[i,m]=this.cfg.state(),u=this.buffer;this.buffer=null,this.worker.postMessage({type:"step",dt:this.pendingDt,U:i,adv:m,buffer:u},u?[u]:[]),this.ran=(this.ran||0)+this.pendingDt,this.pendingDt=0,this.inFlight=!0}if(this.to&&this.alpha<1){if(this.alpha=Math.min(1,this.alpha+o/this.blendDt),a)return;let i=this.from,m=this.to,u=this.alpha,h=this.position.array,c=this.normal.array,d=this.affected;for(let l=0;l<d.length;l++){let f=d[l]*3,v=l*6;h[f]=i[v]+(m[v]-i[v])*u,h[f+1]=i[v+1]+(m[v+1]-i[v+1])*u,h[f+2]=i[v+2]+(m[v+2]-i[v+2])*u;let x=i[v+3]+(m[v+3]-i[v+3])*u,E=i[v+4]+(m[v+4]-i[v+4])*u,w=i[v+5]+(m[v+5]-i[v+5])*u,S=Math.sqrt(x*x+E*E+w*w)||1;c[f]=x/S,c[f+1]=E/S,c[f+2]=w/S}this.position.needsUpdate=!0,this.normal.needsUpdate=!0}return}let r=this.position.array,s=this.normal.array;for(let{patch:a,binding:i}of this.garments){a.step(o,t);for(let{id:m,keys:u,weights:h,blend:c}of i)for(let d=0;d<3;d++){let l=0;for(let f=0;f<4;f++)l+=(a.x[u[f]*3+d]-a.rest[u[f]*3+d])*h[f];r[m*3+d]=this.rest[m*3+d]+l*c,s[m*3+d]=this.restNormal[m*3+d]}}this.position.needsUpdate=!0,this.mesh.geometry.computeVertexNormals(),Mv(this.normal.array,this.joined||=Sv(this.rest,this.mesh.geometry.index.array))}}}function _v({islandTop:e,clothWorkerUrl:t,syncCloth:n,field:o=[160,80]}){let r={t:{value:0},on:!0,spd:{value:1.8},gust:{value:new X(.9207,.3903,0)}},s=e;function a(g,y){let b=Math.sin(g*127.1+y*311.7)*43758.5453;return b-Math.floor(b)}let i=new Float64Array(256*6).fill(NaN);function m(g,y,b){i[g]=y,i[g+1]=b,i[g+2]=a(y,b),i[g+3]=a(y+1,b),i[g+4]=a(y,b+1),i[g+5]=a(y+1,b+1)}function u(g,y){let b=((y&15)*16+(g&15))*6;return(i[b]!==g||i[b+1]!==y)&&m(b,g,y),b+2}function h(g,y){let b=Math.floor(g),_=Math.floor(y),p=g-b,z=y-_;p=p*p*(3-2*p),z=z*z*(3-2*z);let M=u(b,_),k=i[M],T=i[M+1],H=i[M+2],P=i[M+3];return(k*(1-p)+T*p)*(1-z)+(H*(1-p)+P*p)*z}let c=new Float64Array(8),d=(g,y)=>{c[g]=i[y],c[g+1]=i[y+1],c[g+2]=i[y+2],c[g+3]=i[y+3]},l=ts.toHalfFloat;function f(){let g=0,y=0;for(;g===0;)g=Math.random();for(;y===0;)y=Math.random();return Math.sqrt(-2*Math.log(g))*Math.cos(2*Math.PI*y)}let v={x:NaN,y:NaN,z:NaN},x={dir:new ke(.92,.39).normalize(),mean:1.8,U:1.8,adv:0,step(g){let b=.42*Math.sqrt(Math.max(this.mean,.3)/3);this.U+=.18*(this.mean-this.U)*g+b*Math.sqrt(g)*f(),this.U=Math.max(0,Math.min(this.U,this.mean*1.6+.5)),this.adv+=this.U*.85*g,r.spd.value=this.U,r.gust.value.set(this.dir.x,this.dir.y,this.adv*1.7)},at(g,y,b,_){return v.x=g,v.y=y,v.z=b,this.atPoint(v,_)},atPoint({x:g,y,z:b},_){let p=this.dir,z=g*p.x+b*p.y-this.adv,M=-g*p.y+b*p.x,k=h(z*.04,M*.1),T=h(z*.17+7.3,M*.24-3.1),H=.45+1*k+.35*(T-.5),P=.55+.45*Math.min(Math.max((y-s+.4)/5,0),1),R=this.U*H*P,C=(T-.5)*.45,L=Math.cos(C),A=Math.sin(C);return _.x=R*(p.x*L-p.y*A),_.y=R*(p.x*A+p.y*L),_}},E={W:o[0],H:o[1],box:null,tex:null,d:null,v:null,w0:null,uMin:{value:new ke},uSize:{value:new ke(1,1)},uTex:{value:null},uLean:{value:10},uFlut:{value:.03},init(g){this.box=g;let y=this.W*this.H;this.d=new Float32Array(y*2),this.v=new Float32Array(y*2),this.w0=new Float32Array(y);for(let b=0;b<this.H;b++)for(let _=0;_<this.W;_++)this.w0[b*this.W+_]=2*Math.PI*(1.15+.09*(h(_*.11,b*.13)-.5));this.data=new Uint16Array(y*4),this.tex=new Qn(this.data,this.W,this.H,aa,Zn),this.tex.minFilter=this.tex.magFilter=po,this.tex.wrapS=this.tex.wrapT=fi,this.tex.needsUpdate=!0,this.uTex.value=this.tex,this.uMin.value.set(g.min.x,g.min.z),this.uSize.value.set(g.max.x-g.min.x,g.max.z-g.min.z)},step(g){if(!this.box)return;let{W:y,H:b,d:_,v:p,w0:z,data:M}=this,k=this.uSize.value.x/y,T=this.uSize.value.y/b,H=this.uMin.value.x,P=this.uMin.value.y,R=.38,C=.7,L=.16,A=3,D=x.dir.x,B=x.dir.y,W=x.adv,q=x.U,N=.55+.45*Math.min(Math.max((s+.4-s+.4)/5,0),1),Y=.35,j=(1-Y)*1.05*x.mean*x.mean*N*N,$=C*j*D,ne=C*j*B,K=C*Y,oe=NaN,ee=NaN,re=NaN,ce=NaN;for(let ae=0;ae<b;ae++){let te=P+(ae+.5)*T,I=te*B,Z=te*D;for(let F=0;F<y;F++){let O=ae*y+F,V=O*2,ie=H+(F+.5)*k,de=ie*D+I-W,me=-ie*B+Z,Q=de*.04,se=me*.1,ue=Math.floor(Q),ve=Math.floor(se);Q-=ue,se-=ve,Q=Q*Q*(3-2*Q),se=se*se*(3-2*se),(ue!==oe||ve!==ee)&&(oe=ue,ee=ve,d(0,u(ue,ve)));let Se=(c[0]*(1-Q)+c[1]*Q)*(1-se)+(c[2]*(1-Q)+c[3]*Q)*se;Q=de*.17+7.3,se=me*.24-3.1,ue=Math.floor(Q),ve=Math.floor(se),Q-=ue,se-=ve,Q=Q*Q*(3-2*Q),se=se*se*(3-2*se),(ue!==re||ve!==ce)&&(re=ue,ce=ve,d(4,u(ue,ve)));let Me=(c[4]*(1-Q)+c[5]*Q)*(1-se)+(c[6]*(1-Q)+c[7]*Q)*se,Re=q*(.45+1*Se+.35*(Me-.5))*N,He=(Me-.5)*.45,Ee=Math.cos(He),Ce=Math.sin(He),mt=Re*(D*Ee-B*Ce),rt=Re*(D*Ce+B*Ee),St=Math.sqrt(mt*mt+rt*rt),ro=z[O],jt=F>0?V-2:V,uo=F<y-1?V+2:V,Wt=ae>0?V-2*y:V,gr=ae<b-1?V+2*y:V,vn=_[jt]+_[uo]+_[Wt]+_[gr]-4*_[V],Ko=_[jt+1]+_[uo+1]+_[Wt+1]+_[gr+1]-4*_[V+1],xn=$+K*St*mt-ro*ro*_[V]-2*R*ro*p[V]+A*vn,Kn=ne+K*St*rt-ro*ro*_[V+1]-2*R*ro*p[V+1]+A*Ko;p[V]+=xn*g,p[V+1]+=Kn*g,_[V]+=p[V]*g,_[V+1]+=p[V+1]*g;let Xo=Math.sqrt(_[V]*_[V]+_[V+1]*_[V+1]);Xo>L&&(_[V]*=L/Xo,_[V+1]*=L/Xo),M[O*4]=l(_[V]),M[O*4+1]=l(_[V+1]),M[O*4+2]=l(St)}}this.tex.needsUpdate=!0}},w=new ke,S=Ev(Le,(g,y,b)=>(x.at(g,y,b,w),Oc([w.x,w.y],g,b,x.dir.x,x.dir.y,x.adv)),n?null:{url:t,dir:x.dir.toArray(),top:s,state:()=>[x.U,x.adv]});return{WIND:r,Wind:x,Grass:E,Cloth:S}}function zv({onReport:e,onEnd:t}){let n=document.getElementById("loading"),o=n&&n.querySelector(".fill"),r=n&&n.querySelector(".pct"),s=-1,a=0,i=0,m=0,u="loading",h=l=>{if(!Number.isFinite(l))return;a=Math.max(a,Math.min(1,l));let f=a===1?100:Math.min(99,Math.round(a*100));f!==s&&(s=f,n?.report?.(f),o&&(o.style.transform="scaleX("+f/100+")"),r&&(r.textContent=f+"%"),n&&n.setAttribute("aria-valuenow",String(f)))},c=l=>{Number.isFinite(l)&&(i=Math.max(i,l),h(i))},d=l=>{clearInterval(m),m=setInterval(()=>{if(a>=l-5e-4){clearInterval(m);return}h(Math.max(i,a+(l-a)*.08))},120)};return h(.02),e(l=>{if(l.type==="progress"&&l.total)c(.02+.43*Math.min(1,l.loaded/l.total));else if(l.type==="stage"){let f={decoding:[.45,.6],building:[.6,.76],expanding:[.78,.803],warming:[.76,.99]}[l.stage];f&&typeof l.frac=="number"?(clearInterval(m),c(f[0]+(f[1]-f[0])*Math.min(1,l.frac))):f&&(c(f[0]),d(l.stage==="warming"?.855:f[1]))}else l.type==="ready"&&(clearInterval(m),c(1))}),addEventListener("message",l=>{l.origin!==location.origin||l.source!==window.parent||!l.data||u==="done"||l.data.isola==="progress"&&typeof l.data.f=="number"&&c(Math.min(.99,l.data.f))}),{ready(){u!=="done"&&(u="done",clearInterval(m),t())},get state(){return u}}}var kv=e=>(e=Math.min(1,Math.max(0,e)),e*e*(3-2*e)),f1=e=>Math.atan2(Math.sin(e),Math.cos(e)),Hy=1.9;function Tv({camera:e,canvas:t,FLY:n,moving:o,groundY:r,trunk:s,onChange:a,enabled:i,lens:m=()=>{}}){let u={up:1.2,ahead:.1,lean:.46,dip:.2,nod:.09,wide:{fov:48,pitch:-.035},tall:{fov:64,pitch:-.02},open:40.2,near:.12,down:-1.15,high:.75},h=(I=innerWidth/innerHeight)=>{let Z=kv((I-.5)/1.1),F=u.tall,O=u.wide,V=F.fov+(O.fov-F.fov)*Z,ie=2*Math.atan(Math.tan(u.open*Math.PI/180)/I)*180/Math.PI;return{fov:Math.min(V,Math.max(32,ie)),pitch:F.pitch+(O.pitch-F.pitch)*Z}},c=0,d=null,l=()=>d?d.lens(innerWidth/innerHeight):h(),f=I=>{I===c&&!I||(c=I,m(I,l().fov,u.near))},v=null,x=[],E="free",w=null,S=new Af,g=new ke;function y(I){I.updateWorldMatrix(!0,!1);let Z=I.geometry;Z.boundingBox||Z.computeBoundingBox();let F=Z.boundingBox.clone(),O=Z.attributes.position,V=-1/0,ie=new X,de=(F.max.x-F.min.x)*.2,me=(F.min.z+F.max.z)/2;if(O&&O.array)for(let ve=0;ve<O.count;ve++)ie.fromBufferAttribute(O,ve),Math.abs(ie.x)<de&&ie.z>me&&ie.y>V&&(V=ie.y);Number.isFinite(V)||(V=F.min.y+(F.max.y-F.min.y)*.4);let Q=I.matrixWorld.clone(),se=new X(0,V,me+(F.max.z-me)*.15).applyMatrix4(Q),ue=new X().setFromMatrixColumn(Q,2);ue.y=0,ue.normalize(),v={mat:Q,inv:Q.clone().invert(),bb:F,seat:se,fwd:ue}}function b(I,Z=0){I.updateWorldMatrix(!0,!1);let F=I.geometry;F.boundingBox||F.computeBoundingBox();let O=F.boundingBox.clone();Z&&O.expandByScalar(-Z),x.push({inv:I.matrixWorld.clone().invert(),bb:O})}let _=new X,p=new X,z=new Ye,M=new uf,k=new X;function T(I,Z,F,O,V){if(_.copy(F.origin).applyMatrix4(I),p.copy(F.direction).transformDirection(I),z.copy(Z),O){let ie=new X().setFromMatrixColumn(V,0).length(),de=new X().setFromMatrixColumn(V,1).length(),me=new X().setFromMatrixColumn(V,2).length();z.min.x-=O/ie,z.max.x+=O/ie,z.min.y-=O/de,z.max.y+=O/de,z.min.z-=O/me,z.max.z+=O/me}return M.set(_,p),M.intersectBox(z,k)?k.applyMatrix4(I.clone().invert()).distanceTo(F.origin):1/0}function H(I,Z,F){if(!v||!i())return!1;let O=t.getBoundingClientRect();g.set((I-O.left)/O.width*2-1,-((Z-O.top)/O.height)*2+1),e.updateMatrixWorld(),S.setFromCamera(g,e);let V=S.ray,ie=v.seat.distanceTo(V.origin),de=O.height/2/Math.tan(e.fov*Math.PI/360),me=Math.max(.05,(F?14:4)*ie/de),Q=T(v.inv,v.bb,V,me,v.mat);if(!Number.isFinite(Q))return!1;for(let se of x)if(T(se.inv,se.bb,V,0,null)<Q-.3)return!1;if(s()){let se=s(),ue=V.origin.x-se.x,ve=V.origin.z-se.z,Se=V.direction.x,Me=V.direction.z,Re=Se*Se+Me*Me,He=2*(ue*Se+ve*Me),Ee=ue*ue+ve*ve-.6*.6,Ce=He*He-4*Re*Ee;if(Re>1e-9&&Ce>0){let mt=(-He-Math.sqrt(Ce))/(2*Re);if(mt>0&&mt<Q-.3&&V.origin.y+V.direction.y*mt<se.top)return!1}}return!0}let P=(I,Z,F,O=new X)=>O.set(v.seat.x+v.fwd.x*F-v.fwd.z*I,v.seat.y+Z,v.seat.z+v.fwd.z*F+v.fwd.x*I),R=()=>Math.atan2(-v.fwd.x,-v.fwd.z);function C(I,Z,F=new X){P(0,u.up+Math.sin(Z)*u.nod,u.ahead,F);let O=u.lean+u.dip*kv((-Z-.15)/.75);return F.x+=Math.sin(I)*O,F.z+=Math.cos(I)*O,F}let L=()=>{let I=R(),{pitch:Z}=h();return{pos:C(I,Z),yaw:I,pitch:Z}};function A(){let I=new X;v.mat.decompose(new X,new Mt,I);let Z=v.seat.clone().applyMatrix4(v.inv),F=P(0,0,(v.bb.max.z-Z.z)*I.z+Hy+.35),O=s();if(O){let V=F.x-O.x,ie=F.z-O.z,de=Math.hypot(V,ie);if(de<O.r+.2){let me=(O.r+.2)/Math.max(de,.001);F.x=O.x+V*me,F.z=O.z+ie*me}}return F.y=Math.max(1.2,r(F.x,F.z)+1.8),{pos:F,yaw:n.yaw,pitch:Math.max(-.1,Math.min(.2,n.pitch))}}let D=I=>(I=Math.pow(I,.85),I*I*I*(I*(6*I-15)+10));function B(I){let Z=0;for(let me=1;me<I.length;me++)Z+=Math.hypot(I[me].x-I[me-1].x,I[me].z-I[me-1].z);let F=Math.min(600,Math.max(8,Math.ceil(Z/.08))),O=Z/F,V=[I[0]],ie=1,de=0;for(let me=1;me<F;me++){let Q=I[ie-1],se=I[ie],ue=Math.hypot(se.x-Q.x,se.z-Q.z);for(;me*O-de>ue&&ie<I.length-1;)de+=ue,ie++,Q=se,se=I[ie],ue=Math.hypot(se.x-Q.x,se.z-Q.z);let ve=(me*O-de)/(ue||1);V.push({x:Q.x+(se.x-Q.x)*ve,z:Q.z+(se.z-Q.z)*ve})}if(V.push(I.at(-1)),I.length>2)for(let me=Math.ceil(2*(.4/O)**2)+6;me--;){let Q=V[0];for(let se=1;se<F;se++){let ue=V[se];V[se]={x:ue.x*.5+(Q.x+V[se+1].x)*.25,z:ue.z*.5+(Q.z+V[se+1].z)*.25},Q=ue}}return{p:V,L:Z}}let W=.8,q=new X;function N(I,Z,F,O,V=f1(Z.yaw-n.yaw)){let ie=(O==="seated"?n.vel:q).clone().setY(0).clampLength(0,3);q.set(0,0,0),w={lens:c,T:F,from:{y:e.position.y,yaw:n.yaw,pitch:n.pitch},turn:V,end:Z,way:F?B([{x:e.position.x,z:e.position.z},...I,{x:Z.pos.x,z:Z.pos.z}]):null,coast:ie,t:0,next:O}}function Y(I){let Z=I.x-v.seat.x,F=I.z-v.seat.z,O=v.fwd,V=-Z*O.z+F*O.x,ie=Z*O.x+F*O.z,de=s(),me=V<0?-1:1,Q=[];if(ie<.9&&!(Math.abs(V)<1.2&&ie>.2)){if(de){let se=P(me*2.1,0,-.3),ue=se.x-I.x,ve=se.z-I.z,Se=Math.min(1,Math.max(0,((de.x-I.x)*ue+(de.z-I.z)*ve)/(ue*ue+ve*ve||1)));Math.hypot(I.x+ue*Se-de.x,I.z+ve*Se-de.z)<1.1&&(me=-me)}(Math.abs(V)<1.6||ie<-.6)&&Q.push(P(me*2.15,0,-.3)),Q.push(P(me*1.35,0,.95))}else ie>1.1&&Q.push(P(Math.max(-.5,Math.min(.5,V)),0,.9));return{list:Q,way:me}}function j(){let{list:I,way:Z}=Y(e.position),F=L(),O=f1(F.yaw-n.yaw);Math.abs(O)>2.6&&O*Z>0&&(O-=Z*2*Math.PI);let V=0,ie=e.position;for(let de of[...I,F.pos])V+=Math.hypot(de.x-ie.x,de.z-ie.z),ie=de;N(I,F,Math.min(7.2,Math.max(2.9,1.6+.85*Math.pow(V,.62),2.2+.75*Math.abs(O))),"seated",O)}function $(I,Z=null){if(!(!(v||Z)||E==="in"||E==="seated")){if(d=Z,E="in",a(!0),d){let F=d.pose(innerWidth/innerHeight),O=f1(F.yaw-n.yaw);N([],F,I?0:d.lasts(e.position.distanceTo(F.pos),Math.abs(O)),"seated",O),I&&K(0);return}I?(N([],L(),0,"seated"),K(0)):j()}}function ne(){if(E!=="seated"&&E!=="in")return;if(d){N([],d.out(n),d.up,"free"),E="out",a(!1);return}let I=E==="seated"||e.position.distanceTo(v.seat)<1.6,Z=A(),F=I?[]:Y(e.position).list;N(F,Z,I?1.7:2.2,"free"),E="out",a(!1)}function K(I){if(E!=="free"){if((E==="seated"||E==="in")&&o()&&ne(),n.vel.set(0,0,0),w){let Z=w;Z.t=Math.min(Z.T,Z.t+I);let F=Z.T>0?Z.t/Z.T:1,O=D(F),{from:V,end:ie}=Z;if(F<1){let{p:de}=Z.way,me=Z.t<W?Z.t*(1-Z.t/W)**3:0,Q=O*(de.length-1),se=Math.min(de.length-2,Math.floor(Q)),ue=Q-se;q.copy(e.position),e.position.set(de[se].x+(de[se+1].x-de[se].x)*ue+Z.coast.x*me,V.y+(ie.pos.y-V.y)*O,de[se].z+(de[se+1].z-de[se].z)*ue+Z.coast.z*me),I>0&&q.subVectors(e.position,q).divideScalar(I),n.yaw=V.yaw+Z.turn*O,n.pitch=V.pitch+(ie.pitch-V.pitch)*O}else e.position.copy(ie.pos),n.yaw=V.yaw+Z.turn,n.pitch=ie.pitch,q.set(0,0,0);n.lookX=n.lookY=0,f(Z.lens+((Z.next==="seated"?1:0)-Z.lens)*O),e.rotation.set(n.pitch,n.yaw,0,"YXZ"),Z.t>=Z.T&&(E=Z.next,w=null,d&&(E==="free"?d=null:d.settle()));return}E==="seated"&&(f(1),d?d.keep(n,I,e.position):(n.pitch=Math.max(u.down,Math.min(u.high,n.pitch)),C(n.yaw,n.pitch,e.position)),e.rotation.set(n.pitch,n.yaw,0,"YXZ"))}}let oe=null,ee=null,re=0,ce=0,ae=!1;t.addEventListener("pointerdown",I=>{I.isPrimary&&I.button===0&&(ee={id:I.pointerId,x:I.clientX,y:I.clientY,t:performance.now()})}),addEventListener("pointerup",I=>{let Z=ee;if(ee=null,!Z||I.pointerId!==Z.id)return;let F=I.pointerType!=="mouse",O=F?12:6;Math.hypot(I.clientX-Z.x,I.clientY-Z.y)>O||performance.now()-Z.t>600||(E==="free"&&H(I.clientX,I.clientY,F)?$(!1):E==="free"&&oe&&(g.set(I.clientX/innerWidth*2-1,1-I.clientY/innerHeight*2),e.updateMatrixWorld(),S.setFromCamera(g,e),oe.hit(S.ray)&&$(!1,oe)))}),t.addEventListener("pointermove",I=>{if(I.pointerType!=="mouse"||I.buttons){ae&&te(!1);return}let Z=I.clientX,F=I.clientY,O=()=>{re=performance.now(),te(E==="free"&&H(Z,F,!1))};clearTimeout(ce),performance.now()-re>60?O():ce=setTimeout(O,60)}),t.addEventListener("pointerleave",()=>te(!1));function te(I){I!==ae&&(ae=I,document.body.classList.toggle("over-bench",I))}return{addBench:y,addOccluder:b,get offer(){return oe},set offer(I){oe=I},tick:K,sit:$,stand:ne,pose:L,headAt:C,holds:()=>E!=="free",release(){E!=="free"&&(E="free",w=null,f(0),a(!1),d=null)},refit(){c&&m(c,l().fov,u.near)},lens:h,get state(){return E},get place(){return d},ready:()=>!!v&&i(),far:I=>v?Math.hypot(I.x-v.seat.x,I.z-v.seat.z):1/0,get info(){return v&&{seat:v.seat.toArray(),fwd:v.fwd.toArray(),ground:r(v.seat.x,v.seat.z)}},LOOK:u}}function Av(e,t){let n=e.matrixWorld.clone().invert(),o=new _e,r=Ai(n),s=new Nt,a=new Ye,i=new X,m=new X,u=[],h=new WeakMap;function c(x){if(!x.isPerspectiveCamera||x.isArrayCamera||!e.visible)return 0;x.updateWorldMatrix(!0,!1),o.multiplyMatrices(n,x.matrixWorld),i.setFromMatrixPosition(o);let E=i.z>t.z[1]?1:i.z<t.z[0]?-1:0;if(!E||i.y<.2||i.y>3.2)return 0;let w=t.z[E>0?1:0];if(Math.abs(i.z-w)>5)return 0;o.multiply(x.projectionMatrixInverse);for(let S=0;S<4;S++)if(m.set(S&1?1:-1,S&2?1:-1,-1).applyMatrix4(o),(m.z-w)*E<.1||(m.sub(i),m.z*E>=0)||(m.multiplyScalar((w-.4*E-i.z)/m.z).add(i),!(m.x>t.x[0]+.6&&m.x<t.x[1]-.6&&m.y>-.35&&m.y<3.3)))return 0;return E}function d(x){x?.visible&&(x.visible=!1,u.push(x))}function l(x,E){if(!x.visible||x.castShadow||!x.geometry.boundingBox)return;let w=h.get(x);w||(x.updateWorldMatrix(!0,!1),w=x.geometry.boundingBox.clone().applyMatrix4(o.multiplyMatrices(n,x.matrixWorld)),h.set(x,w)),(E>0?w.max.z<t.z[1]-1.5:w.min.z>t.z[0]+1.5)&&d(x)}function f(x,E,w,S){let g=c(x);if(g){if(d(E),S){o.multiplyMatrices(x.projectionMatrix,x.matrixWorldInverse).multiply(e.matrixWorld),s.setFromProjectionMatrix(o);let y=t.z[g>0?1:0],b=(_,p)=>{!_.visible||!_.geometry.boundingBox||(a.copy(r.local(_,p)),g>0?a.min.z=Math.max(a.min.z,y-.45):a.max.z=Math.min(a.max.z,y+.45),(a.isEmpty()||!s.intersectsBox(a))&&r.omit(_))};for(let{mesh:_,drift:p}of S)b(_,p);for(let _ of w)b(_.mesh,1.05);return}for(let y of w)l(y.mesh,g)}}function v(){for(r.end();u.length;)u.pop().visible=!0}return{covered:c,begin:f,end:v}}var By="6.0.21",Dy="geforce 320m.geforce 8600.geforce 8600m gt.geforce 8800 gs.geforce 8800 gt.geforce 9400.geforce 9400m g.geforce 9400m.geforce 9600m gt.geforce 9600m.geforce fx go5200.geforce gt 120.geforce gt 130.geforce gt 330m.geforce gtx 285.swiftshader.intel g41.intel g45.intel gma 4500mhd.intel gma x3100.intel hd 3000.intel q45.legacy.mali-2.mali-3.mali-4.quadro fx 1500.quadro fx 4.quadro fx 5.radeon hd 2400.radeon hd 2600.radeon hd 4670.radeon hd 4850.radeon hd 4870.radeon hd 5670.radeon hd 5750.radeon hd 6290.radeon hd 6300.radeon hd 6310.radeon hd 6320.radeon hd 6490m.radeon hd 6630m.radeon hd 6750m.radeon hd 6770m.radeon hd 6970m.sgx 543.sgx543".split(".");function Rv(e){return e=e.toLowerCase().replace(/.*angle ?\((.+)\)(?: on vulkan [0-9.]+)?$/i,"$1").replace(/\s(\d{1,2}gb|direct3d.+$)|\(r\)| \([^)]+\)$/g,"").replace(/(?:vulkan|opengl) \d+\.\d+(?:\.\d+)?(?: \((.*)\))?/,"$1"),e}var Cv=typeof window>"u";function Cy(e,t){if(!t)return;let n=/(?:iPhone|CPU) OS (\d+)[._ ;)]/.exec(e),o=/Version\/(\d+)/.exec(e),r=n?parseInt(n[1],10):void 0,s=o?parseInt(o[1],10):void 0;return r!==void 0&&s!==void 0?r>=7&&s>r?s:r:r??s}var In=(()=>{if(Cv)return;let{userAgent:e,platform:t,maxTouchPoints:n}=window.navigator,o=/(iphone|ipod|ipad)/i.test(e),r=t==="iPad"||t==="MacIntel"&&n>0,s=/android/i.test(e),a=Cy(e,o||r);return{isIpad:r,isMobile:s||o||r,isSafari12:/Version\/12.+Safari/.test(e),isFirefox:/Firefox/.test(e),iOSVersion:a}})(),Lv=34962;function Py(e,t,n){if(!n)return[t];let o="801621810",r="8016218135",s="80162181161",a=In?.isIpad?[["a7",s,12],["a8",r,15],["a8x",r,15],["a9",r,15],["a9x",r,15],["a10",r,15],["a10x",r,15],["a12",o,15],["a12x",o,15],["a12z",o,15],["a14",o,15],["a15",o,15],["a16",o,15],["a17 pro",o,15],["m1",o,15],["m2",o,15],["m3",o,15],["m4",o,15],["m5",o,15]]:[["a7",s,12],["a8",r,12],["a9",r,15],["a10",r,15],["a11",o,15],["a12",o,15],["a13",o,15],["a14",o,15],["a15",o,15],["a16",o,15],["a17 pro",o,15],["a18",o,15],["a18 pro",o,15],["a19",o,15],["a19 pro",o,15]];if(!(In?.iOSVersion!==void 0&&In.iOSVersion>=14)){let i=Fy(e);if(i==="80162181255")a=a.filter(([,,m])=>m>=14);else{let m=a.filter(([,u])=>u===i);m.length&&(a=m)}}return a=Oy(a,In?.iOSVersion,!!In?.isIpad),a.map(([i])=>`apple ${i} gpu`)}var Wy=[{minIOS:13,iphone:9,ipad:8},{minIOS:16,iphone:10,ipad:9},{minIOS:17,iphone:12,ipad:10},{minIOS:26,iphone:13,ipad:12}];function Ny(e,t){let n=Wy.findLast(o=>e>=o.minIOS);return n?t?n.ipad:n.iphone:0}function Oy(e,t,n){if(!t)return e;let o=Ny(t,n);return o?e.filter(([r])=>{if(r.startsWith("m"))return!0;let s=/^a(\d+)/.exec(r);return s?parseInt(s[1],10)>=o:!0}):e}function Fy(e){let t=e.createShader(35633),n=e.createShader(35632),o=e.createProgram();if(!(n&&t&&o))return;e.shaderSource(t,`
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
  `),e.compileShader(t),e.compileShader(n),e.attachShader(o,t),e.attachShader(o,n),e.linkProgram(o),e.detachShader(o,t),e.detachShader(o,n),e.deleteShader(t),e.deleteShader(n),e.useProgram(o);let r=e.createBuffer();e.bindBuffer(Lv,r),e.bufferData(Lv,new Float32Array([-1,-1,0,3,-1,0,-1,3,0]),35044);let s=e.getAttribLocation(o,"aPosition");e.vertexAttribPointer(s,3,5126,!1,0,0),e.enableVertexAttribArray(s),e.clearColor(1,1,1,1),e.clear(16384),e.viewport(0,0,1,1),e.drawArrays(4,0,3);let a=new Uint8Array(4);return e.readPixels(0,0,1,1,6408,5121,a),e.deleteProgram(o),e.deleteBuffer(r),a.join("")}function qy(e,t,n){return t==="apple gpu"?Py(e,t,n):[t]}function js(e){"@babel/helpers - typeof";return js=typeof Symbol=="function"&&typeof Symbol.iterator=="symbol"?function(t){return typeof t}:function(t){return t&&typeof Symbol=="function"&&t.constructor===Symbol&&t!==Symbol.prototype?"symbol":typeof t},js(e)}function Iy(e,t){if(js(e)!="object"||!e)return e;var n=e[Symbol.toPrimitive];if(n!==void 0){var o=n.call(e,t||"default");if(js(o)!="object")return o;throw TypeError("@@toPrimitive must return a primitive value.")}return(t==="string"?String:Number)(e)}function Gy(e){var t=Iy(e,"string");return js(t)=="symbol"?t:t+""}function Uy(e,t,n){return(t=Gy(t))in e?Object.defineProperty(e,t,{value:n,enumerable:!0,configurable:!0,writable:!0}):e[t]=n,e}var Hv=class extends Error{constructor(...e){super(...e),Uy(this,"name","OutdatedBenchmarksError")}};function Vy(e){return e=e.replace(/\([^)]+\)/,""),(e.match(/\d+/)||e.match(/(\W|^)([A-Za-z]{1,3})(\W|$)/g))?.join("").replace(/\W|amd/g,"")??""}var u1=[],Bv=[];function $y(e,t){if(e===t)return 0;let n=e;e.length>t.length&&(e=t,t=n);let o=e.length,r=t.length;for(;o>0&&e.charCodeAt(o-1)===t.charCodeAt(r-1);)o--,r--;let s=0;for(;s<o&&e.charCodeAt(s)===t.charCodeAt(s);)s++;if(o-=s,r-=s,o===0)return r;let a,i=0,m,u,h=0,c=0;for(;h<o;)Bv[h]=e.charCodeAt(s+h),u1[h]=++h;for(;c<r;)for(a=t.charCodeAt(s+c),m=c++,i=c,h=0;h<o;h++)u=a===Bv[h]?m:m+1,m=u1[h],i=u1[h]=m>i?u>i?i+1:u:u>m?m+1:u;return i}function jy(e){return e.split(/[.,()[\]/\s]/g).sort().filter((t,n,o)=>n===0||t!==o[n-1]).join(" ")}function Ky(e,t=!1){let n={alpha:!1,antialias:!1,depth:!1,failIfMajorPerformanceCaveat:t,powerPreference:"high-performance",stencil:!1};return e&&delete n.powerPreference,window.document.createElement("canvas").getContext("webgl",n)??void 0}function Xy(e){return e!=null}var Pv=async({mobileTiers:e=[0,15,30,60],desktopTiers:t=[0,15,30,60],override:n={},glContext:o,failIfMajorPerformanceCaveat:r=!1,benchmarksURL:s=`https://unpkg.com/@pmndrs/detect-gpu@${By}/dist/benchmarks`}={})=>{let a={},i=!1;if(Cv)return{tier:0,type:"SSR"};let{isIpad:m=!!In?.isIpad,isMobile:u=!!In?.isMobile,screenSize:h=window.screen,loadBenchmarks:c=async b=>{let[_,...p]=await fetch(`${s}/${b}`).then(z=>z.json());if(parseInt(_.split(".")[0],10)<4)throw new Hv("Detect GPU benchmark data is out of date. Please update to version 4x");return p}}=n,{renderer:d}=n,l=b=>{let _=u?["adreno","apple","mali-t","mali","nvidia","powervr","samsung"]:["intel","apple","amd","radeon","nvidia","geforce","adreno"];for(let p of _)if(b.includes(p))return p};async function f(b){let _=l(b);if(!_)return;let p=`${u?"m":"d"}-${_}${m?"-ipad":""}.json`,z=a[p]=a[p]??c(p),M;try{M=await z}catch(N){if(N instanceof Hv)throw N;i=!0;return}let k=Vy(b),T=M.filter(([,N])=>N===k);T.length||(T=M.filter(([N])=>N.includes(b)));let H=T.length;if(H===0)return;let P=jy(b),[R,,,,C]=H>1?T.map(N=>[N,$y(P,N[2])]).sort(([,N],[,Y])=>N-Y)[0][0]:T[0],L=Number.MAX_VALUE,A,{devicePixelRatio:D}=window,B=h.width*D*h.height*D;for(let N of C){let[Y,j]=N,$=Y*j,ne=Math.abs(B-$);ne<L&&(L=ne,A=N)}if(!A)return;let[,,W,q]=A;return[L,W,R,q]}let v=(b,_,p,z,M)=>({device:M,fps:z,gpu:p,isMobile:u,tier:b,type:_}),x,E="";if(d)d=Rv(d),x=[d];else{let b=o||Ky(In?.isSafari12,r);if(!b)return v(0,"WEBGL_UNSUPPORTED");let _=In?.isFirefox?null:b.getExtension("WEBGL_debug_renderer_info");if(d=_?b.getParameter(_.UNMASKED_RENDERER_WEBGL):b.getParameter(b.RENDERER),!d)return v(1,"FALLBACK");E=d,d=Rv(d),x=qy(b,d,u)}if(!u&&d==="apple gpu")return v(Dv(60,t),"BENCHMARK","apple m-series",60);let w=(await Promise.all(x.map(f))).filter(Xy).sort(([b=Number.MAX_VALUE,_],[p=Number.MAX_VALUE,z])=>b===p?_-z:b-p);if(!w.length){let b=d.replace(/,/g,""),_=Dy.find(p=>b.includes(p));return _?v(0,"BLOCKLISTED",_):i?v(1,"BENCHMARK_FETCH_FAILED",`${d} (${E})`):v(1,"FALLBACK",`${d} (${E})`)}let[,S,g,y]=w[0];return S===-1?v(0,"BLOCKLISTED",g,S,y):v(Dv(S,u?e:t),"BENCHMARK",g,S,y)};function Dv(e,t){for(let n=t.length-1;n>=0;n--)if(e>=t[n])return n;return 0}var Wv=[.003,.006],d1=6e3;function Nv({camera:e,size:t=512,share:n=.05,knobs:o={}}){let r=[],s=[],a=new X,i=new X;function m(c,d=0){c.geometry.boundingSphere||c.geometry.computeBoundingSphere(),r.some(l=>l.o===c)||r.push({o:c,least:d})}function u(){if(o.lakeLevels===!1)return;let c=.5*t*Math.abs(e.projectionMatrix.elements[5])/n;for(let{o:d,least:l}of r){let f=d.geometry,v=f.index,x=f.boundingSphere;d.getWorldScale(i);let E=a.copy(x.center).applyMatrix4(d.matrixWorld).distanceTo(e.position)-x.radius*Math.max(i.x,i.y,i.z),w=v;for(let{error:S,index:g}of d.userData.lod?.fine||[])g.count<w.count&&(S<=l||E>S*c)&&(w=g);w!==v&&(s.push(d,v),f.setIndex(w))}}function h(){for(;s.length;){let c=s.pop();s.pop().geometry.setIndex(c)}}return{add:m,mirror:u,main:h,list:r}}var m1=5e4,Ov=e=>e.isInterleavedBufferAttribute?e.data:e,p1=e=>{let t=e.getWorldScale(new X);return Math.max(t.x,t.y,t.z)||1};function Fv(e,t){let n=new Set;for(let r of t){for(let s of Object.values(r.geometry.attributes))n.add(Ov(s));r.geometry.index&&n.add(r.geometry.index)}let o=[];return e.traverse(r=>{r.isMesh&&r.geometry&&Object.values(r.geometry.attributes).some(s=>n.has(Ov(s)))&&o.push(r)}),o}function qv(e,t,{workerUrl:n,ratio:o=.2,error:r=.03,far:s=null,farOnly:a=[],keep:i=new Set}){return new Promise((m,u)=>{let h;try{h=new Worker(n,{type:"module"})}catch(x){u(x);return}let c=[],d=performance.now(),l=0,f=(x,E,w,S)=>{let g=x.geometry,y=g.index,b=g.attributes.position;if(!y||!y.array||!b||g.groups.length)return;let _=b.count,p=new Float32Array(_*3);for(let M=0;M<_;M++)p[M*3]=b.getX(M),p[M*3+1]=b.getY(M),p[M*3+2]=b.getZ(M);let z=new Uint32Array(y.array);c.push({id:l,o:x,level:E,before:z.length/3,n:_}),h.postMessage({id:l++,index:z,positions:p,target:Math.max(3,Math.floor(z.length*w/3)*3),error:S/p1(x),lock:E==="near"},[z.buffer,p.buffer])};for(let x of e)f(x,"near",x.userData.lightenRatio||o,x.userData.lightenError||r),s&&f(x,"far",s.ratio,s.error);if(s)for(let x of a)f(x,"far",s.ratio,s.error);if(!c.length){h.terminate(),m([]);return}let v=new Map;h.onerror=x=>{h.terminate(),u(x.error||new Error(x.message))},h.onmessage=({data:{id:x,index:E}})=>{if(v.set(x,E),v.size<c.length)return;h.terminate();for(let g of t)g.geometry.dispose();let w=new Map;for(let g of c){let y=v.get(g.id),b=new we(g.n<=65536?new Uint16Array(y):y,1),_=g.o.userData.lod||(g.o.userData.lod={near:g.o.geometry.index,far:null,on:"near"});g.level==="near"?(g.o.geometry.setIndex(b),_.near=b):_.far=b;let p=w.get(g.o)||w.set(g.o,[g.o.name,g.before,g.before,g.before]).get(g.o);p[g.level==="near"?2:3]=y.length/3}for(let g of t)i.has(g.geometry)||va(g,new Set);let S=[...w.values()];S.forEach(g=>g.push(Math.round(performance.now()-d))),m(S)}})}function F0(e){return e.filter(t=>t.geometry.index&&t.geometry.index.array&&t.geometry.attributes.position&&!t.geometry.groups.length).map(t=>{let n=t.geometry.attributes.position,o=n.count,r=new Float32Array(o*3);for(let s=0;s<o;s++)r[s*3]=n.getX(s),r[s*3+1]=n.getY(s),r[s*3+2]=n.getZ(s);return{o:t,positions:r,index:new Uint32Array(t.geometry.index.array),n:o,scale:p1(t)}})}function Iv(e,{workerUrl:t,ratio:n=.04,error:o=.4,fine:r=null,later:s=a=>a()}){return new Promise((a,i)=>{let m;try{m=new Worker(t,{type:"module"})}catch(l){i(l);return}let u=performance.now(),h=new Map,c=[];for(let l of e)if(l.before=l.index.length/3,n&&c.push({j:l,ratio:n,error:o}),r)for(let f of r.errors)c.push({j:l,ratio:0,error:f,fine:!0});let d=c.length;if(!d){m.terminate(),a([]);return}m.onerror=l=>{m.terminate(),i(l.error||new Error(l.message))},m.onmessage=({data:{id:l,index:f}})=>{let{j:v,error:x,fine:E}=c[l],w=new we(v.n<=65536?new Uint16Array(f):f,1),S=h.get(v)||h.set(v,[v.o.name,v.before,0]).get(v),g=v.o.userData.lod||(v.o.userData.lod={near:v.o.geometry.index,far:null,on:"near"});if(E?((S.fine||={})[x]=f.length/3,f.length<g.near.count/2&&((g.fine||=[]).push({error:x,index:w}),g.fine.sort((y,b)=>y.error-b.error))):(g.far=w,S[2]=f.length/3),--d===0){if(m.terminate(),r)for(let{o:b}of e){let{near:_,fine:p}=b.userData.lod;p&&s(()=>x1(b,r.moving.includes(b)?p.at(-1).index:_))}let y=[...h.values()];y.forEach(b=>b.push(Math.round(performance.now()-u))),a(y)}},c.forEach(({j:l,ratio:f,error:v},x)=>{let E=c[x+1]?.j!==l,w=E?l.index:l.index.slice(),S=E?l.positions:l.positions.slice();m.postMessage({id:x,index:w,positions:S,target:Math.max(3,Math.floor(l.before*f)*3),error:v/l.scale,lock:!1},[w.buffer,S.buffer]),E&&(l.index=l.positions=null)})})}var Yy=e=>{let t=e.getWorldScale(new X),n=Math.max(t.x,t.y,t.z);return n/Math.min(t.x,t.y,t.z)<1.01?null:t.toArray().map(o=>o/n)};function h1(e){return e.filter(t=>(t.userData.lod?.near||t.geometry.index)?.array&&t.geometry.attributes.position&&!t.geometry.groups.length).map(t=>{let n=t.geometry,o=n.attributes.position.count,r=s=>{let a=new Float32Array(o*s.itemSize);for(let i=0,m=0;i<o;i++)for(let u=0;u<s.itemSize;u++)a[m++]=s.getComponent(i,u);return a};return{o:t,n:o,index:new Uint32Array((t.userData.lod?.near||n.index).array),positions:r(n.attributes.position),scale:p1(t),stretch:Yy(t),attributes:Object.keys(n.attributes).filter(s=>s!=="position"&&!/^(_tree_id|_height|_phase|aDye|aCloth)$/.test(s)).map(s=>({name:s,size:n.attributes[s].itemSize,array:r(n.attributes[s])}))}})}function Ks(e,t=3e3,n=()=>!1){let o=new Map,r=[];e.traverse(a=>{a.isMesh&&o.set(a.geometry,(o.get(a.geometry)||0)+1)});let s=a=>{for(;a;a=a.parent)if(a.userData.graded)return!0;return!1};return e.traverse(a=>{let i=a.geometry;!a.isMesh||!a.frustumCulled||/grass/.test(a.name)||a.isSkinnedMesh||a.isInstancedMesh||a.isBatchedMesh||i.isInstancedBufferGeometry||Array.isArray(a.material)||!i.index||(a.userData.lod?.near||i.index).count<t*3||i.groups.length||i.morphAttributes.position||i.drawRange.start||i.drawRange.count!==1/0||a.onBeforeRender!==ia.prototype.onBeforeRender||o.get(i)>1||i.userData.dynamic||a.userData.dynamic||a.userData.lod?.fine||Object.values(i.attributes).some(m=>m.isInstancedBufferAttribute||m.usage===di)||s(a)||n(a)||r.push(a)}),r}function v1(e,{workerUrl:t,errors:n=[.003,.006,.01,.02],each:o=()=>{}}){return new Promise((r,s)=>{if(!e.length){r([]);return}let a;try{a=new Worker(t,{type:"module"})}catch(c){s(c);return}let i=[],m=performance.now(),u=0,h=()=>{let{o:c,index:d,positions:l,attributes:f,scale:v,stretch:x}=e[u];a.postMessage({mesh:{index:d,positions:l,attributes:f,scale:v,stretch:x,errors:n,keep:c.userData.keepThin??.5}})};a.onerror=c=>{a.terminate(),s(c.error||new Error(c.message))},a.onmessage=({data:c})=>{let d=e[u],l=d.o.userData.lod||={near:d.o.geometry.index,far:null,on:"near"},f=l.near.count,v=[d.o.name,d.index.length/3,f/3];c.forEach((x,E)=>{x.length>f/1.5||(f=x.length,v.push(f/3),(l.fine||=[]).push({error:n[E],index:new we(d.n<=65536?new Uint16Array(x):x,1)}))}),i.push(v),o(d),d.index=d.positions=d.attributes=null,++u<e.length?h():(a.terminate(),i.ms=Math.round(performance.now()-m),r(i))},h()})}function x1(e,t){let n=null;e.userData.castIndex=t,e.onBeforeShadow=()=>{n=e.geometry.index,e.geometry.setIndex(t)},e.onAfterShadow=()=>{n&&e.geometry.setIndex(n),n=null}}function Gv(e=!1){let t=[],n=new Float64Array(16);return{add:o=>{t.push(o)},get waiting(){return t.length},look({matrixWorld:{elements:o}}){let r=0;for(let s=0;s<16;s++)r=Math.max(r,Math.abs(o[s]-n[s])),n[s]=o[s];if(e||r>.002)for(;t.length;)t.shift()()}}}function Vr({at:e=80,back:t=65}){let n=[],o=new X,r=new X;function s(d){d.geometry.boundingSphere||d.geometry.computeBoundingSphere(),n.push(d)}let a=!1;function i(d){a=!1;for(let l of n){let f=l.userData.lod;if(!f||!f.far)continue;o.copy(l.geometry.boundingSphere.center).applyMatrix4(l.matrixWorld),l.getWorldScale(r);let v=o.distanceTo(d.position)-l.geometry.boundingSphere.radius*Math.max(r.x,r.y,r.z);f.on==="near"&&v>e?(l.geometry.setIndex(f.far),f.on="far",a=!0):f.on==="far"&&v<t&&(l.geometry.setIndex(f.near),f.on="near",a=!0)}}function m(d){return i(d),a}function u(){for(let d of n){let l=d.userData.lod;l&&l.far&&l.on==="near"&&d.geometry.setIndex(l.far)}}function h(){for(let d of n){let l=d.userData.lod;if(l&&l.far&&l.on==="near"){let f=l.drawn||l.near;d.geometry.index!==f&&d.geometry.setIndex(f)}}}function c(d,l,f=1/3){for(let v of n){let x=v.userData.lod;if(!x.fine)continue;o.copy(v.geometry.boundingSphere.center).applyMatrix4(v.matrixWorld),v.getWorldScale(r);let E=o.distanceTo(d.position)-v.geometry.boundingSphere.radius*Math.max(r.x,r.y,r.z),w=x.on==="far"?x.far:x.near;for(let{error:S,index:g}of x.fine)g.count<w.count&&E>(x.drawn===g?.9:1)*S*l/f&&(w=g);x.drawn=w,v.geometry.index!==w&&v.geometry.setIndex(w)}}return{add:s,update:m,meshes:n,mirror:u,main:h,eye:c}}var jn=typeof WebAssembly=="object"&&yc.supported,Uo=jn?yc:(await import("./meshopt_decoder_reference.module-4HGMMLP2.js")).MeshoptDecoder;jn||console.warn("WebAssembly is unavailable here: the world decodes in plain JS (slower)");var Ho="v887",C1="v797",a3,Zy=new Promise(e=>{a3=e}),De=new URLSearchParams(location.search).has("dev");De&&document.body.classList.add("dev");var s3=Promise.resolve(up).then(Wd),ze=new URLSearchParams(location.search),Mo=matchMedia("(hover: none) and (pointer: coarse)").matches,Ie={lodOff:!1,lodRangeOff:!1,mirrorKeep:void 0,kuwLoop:!1,shadow:0,noMirror:!1,mirrorEveryFrame:!1,shadowEveryFrame:void 0,shadowHold:!1,mirrorHold:void 0,mirrorHoldMode:"direction",shadowCache:!0};window.KNOBS=Ie;Ie.slim=Du;var{WORLD_URL:i3,GLB_URL:c3,GLB_ABS:E1,GLB_BYTES:Uv,halfMeadow:Qy,MEADOW_URL:Jy,MEADOW_ABS:ew,MEADOW_SOURCE:sc,MEADOW_REST_URL:tw,MEADOW_REST_ABS:l3}=rd(ze,De,Mo&&jn);window.WORLD_URL=i3;var ni=zv({onReport:mp,onEnd:()=>{Vo.readyAt||(Vo.readyAt=performance.now()),setTimeout(()=>document.body.classList.add("ready"),Fa?1800:300)}}),P1,f3=new Promise(e=>{P1=e}),u3=async e=>{let t=Fa?await pp(E1,Ho,Uv):null;return Xt(()=>Hi({url:c3,abs:E1,blob:t,size:Uv,asked:e,cache:!i3&&!De&&!t?"background":!1},(n,o)=>{zt({type:"progress",loaded:n,total:o}),o-n<25e4&&P1()}),"the island",bi)},d3=e=>(console.error("island_world.glb failed to load",e),qn("The island could not load."),null),ow=performance.now(),m3=null,Vv=Fa?null:new Promise(e=>{m3=e}),W1=Fa?null:u3(m3).catch(d3),p3=Qf(Ho),nw=Mo&&!(De&&ze.has("phonesky"))?eu(!0,C1):null;Vv&&await Promise.race([Vv,new Promise(e=>setTimeout(e,100))]);var ye=(()=>{try{return new vf({powerPreference:Mo?"high-performance":"default",antialias:ze.has("aa"),preserveDrawingBuffer:ze.has("capture")})}catch(e){throw qn("This browser could not start WebGL 2 for the island."),e}})();ye.debug.checkShaderErrors=De;W1||=u3().catch(d3);var _1=()=>Xt(()=>import("./ktx2-loader-R4Y56P4A.js"),"the texture reader",bi),h3=/island_world_phone/.test(c3),ec=Fd(ye),v3=async(e,t)=>ec?new Ni:Object.assign(new(await e).KTX2Loader().setWorkerLimit(mc).setTranscoderPath(new URL("./basis/",location.href).href).detectSupport(ye),{early:t}),N1=h3&&!ec?_1():null,rw=N1&&Jf();for(let e of[N1,window.GRIDS_FETCH])e?.catch(()=>{});Mo&&o1(ye,4);qf(ye,{size:Mo?512:1024});Sd(ye,Mo?512:1024);Uf(ye);Fh(ye);ye.shadowMap.enabled=!0;ye.shadowMap.type=Y1;var Vn=!Mo&&!ze.get("tier")&&!ze.has("capture")?await Pv({glContext:ye.getContext(),benchmarksURL:"./gpu-benchmarks"}).catch(()=>null):null,O1=!!(Vn&&Vn.type==="BENCHMARK"&&Vn.tier<=1),aw=O1||!jn;jn||console.info("no WebAssembly (the JavaScript optimizer is blocked here): the light tier");Vn&&console.info(`gpu: ${Vn.gpu||"?"} rank ${Vn.tier} (${Vn.type})${Vn.fps?" (~"+Vn.fps+" fps in the table)":""}${O1?" - the light tier":""}`);var x3=!1,jo=tv({renderer:ye,q:ze,touchFirst:Mo,dev:De,knobs:Ie,mirrorTarget:()=>Bo&&Bo.userData.mirror,onDprChange:()=>{x3&&Pt.resize()},light:aw,hooks:{samples:e=>{let t=Pt.samples;return Pt.setSamples(e),t},kuwHalf:e=>{let t=Pt.kuwaharaHalf;return Pt.setKuwaharaHalf(e),t},bladeNear:e=>{let t=oi.value;return oi.value=e,ki({near:e,far:fc.value,from:Qr.value.x,to:Qr.value.y,feet:uc.value}),t}}}),ge=jo.memory,Vo=jo.TIER;ge&&o1(ye,4);window.TIER=Vo;window.applyDpr=jo.applyDpr;Object.assign(ye.domElement.style,{display:"block",width:"100%",height:"100%",objectFit:"cover"});ye.setDrawingBufferSize(innerWidth,innerHeight,jo.fitDpr(jo.dpr));addEventListener("resize",jo.requestResize);ye.toneMapping=of;ye.outputColorSpace=Yo;document.getElementById("app").appendChild(ye.domElement);var xe=new bn;ze.has("noorder")||Vu(Le,ye,xe);var z1=null,kt=Mh(),g3=e=>{let t=window.HOUSE_WALK;return t?.ajar?t.windows?.glass(e)||null:Kr?.from(e.position)?Kr:null},sw=Gp(xe,zn,Ie,g3,()=>R1,kt,e=>Ie.storeys!==!1&&window.HOUSE_WALK?.ajar&&window.HOUSE_WALK.storeys?.from(e)||null,e=>z1?.from(e.position)?z1:null);xe.background=new Ne("#8b95ab");xe.fog=new xf("#98a0b2",900,3400);var y3={value:null},ri={value:new X(.84,.242,.485).normalize()},F1={value:1},$v=window.GRIDS_FETCH,xr=await Xt(async()=>{let e=$v||fetch("./world-grids.bin?v="+Ho);$v=null;let t=await e;if(!t.ok)throw new Error("world-grids.bin "+t.status);return Pd(await t.arrayBuffer())},"the ground",bi).catch(e=>{throw qn("The island could not load."),e});z1=Ph(xr.island);var iw=Bh(xr.island),Za={...xr.profile,originalGround:xr.ground},oo=Su?Mu(xr.island,.02,{trunk:Bt}):null,w3=Za.offsets[le.nodes.house],Ge={state:"idle",pending:!1,door:null,load:()=>{}},bt={value:1};for(let e of Object.values(h0.views))for(let t of["eye","target"])e[t][1]+=w3;var Zr=[],ic={value:Zf(new _f,"./interior-warm.webp?v="+C1,"the room's paint")};ge&&(ic.value.userData.halved=!0);Zr.push(ic.value);ic.value.colorSpace=Yo;var Jr=ze.has("capture")||matchMedia("(prefers-reduced-motion: reduce)").matches,cw=!ge&&(!Jr||De||ze.has("capture")),So=nu({scene:xe,build:C1,plate:nw,phone:ge&&!(De&&ze.get("phonesky")==="0"),visibleSun:ri,visibleSunOn:F1,billow:cw,still:Jr,halve:e=>{ge?Li(e,1024):De&&ze.get("sky")==="half"&&Li(e,1024)}});Zr.push(So.panoTex);So.billowTex&&Zr.push(So.billowTex);y3.value=So.panoTex;window.SKY=So;var b3=wv({canvas:ye.domElement}),{camera:he,controls:q1,heroFov:S3,HORIZON:I1,applyHorizon:cc,LOOKAT:G1,setCamMode:M3,restoreHero:U1,restoreDefault:E3}=b3,V1=e=>(...t)=>(tt.release(),e(...t));window.LOOKAT=V1(G1);window.restoreHero=V1(U1);window.restoreDefault=V1(E3);var{COLLIDE:Lo,groundY:ct,registerBox:jv,registerLine:lw,buildGroundGrid:fw,collideCamera:_3}=Jh({camera:he,grid:xr.island}),tc=Gh({groundY:ct});window.COLLIDE=Lo;window.groundY=ct;var $o=ev({camera:he,controls:q1,groundY:ct,locked:()=>Ge.pending,canvas:ye.domElement,hud:document.getElementById("hud"),stickEl:document.getElementById("stick"),collideCamera:(e,t)=>{tt.holds()||_3(e,t)},fov0:S3(innerWidth/innerHeight),touchFirst:Mo,onHeroKey:()=>{tt.release(),U1()}});b3.bindFly($o);var{FLY:fo,MOVE:k1,fly:z3,walk:k3}=$o;await new Promise(e=>setTimeout(e,0));var no=nm({scene:xe,camera:he,groundY:ct,still:Jr,lightTier:ge,wind:()=>At.gust.value});window.LIFE=no;await new Promise(e=>setTimeout(e,0));var T3=[],oc=null,g1=(e,...t)=>{oc?oc[e](...t):T3.push([e,t])},uw=()=>Xt(()=>import("./songbird-JIQDCWD2.js"),"the goldfinch").then(async({createSongbird:e})=>{let t=e({scene:xe,camera:he,groundY:ct,obstacles:Lo,still:ze.has("capture"),calm:Jr&&!ze.has("capture"),sunward:ri,visitor:()=>({seated:tt.state==="seated"&&!tt.place||ht?.seated,indoors:!!window.HOUSE_WALK?.walking,free:ni.state==="done"}),hour:()=>hn?.dark?1:0});for(let[n,o]of T3)t[n](...o);t.root.visible=t.shade.visible=!1;{let n=[];for(let o of[t.root,t.shade])o.traverse(r=>r.isMesh&&n.push(r));await Pt.prepare(xe,he,n)}window.SONGBIRD=oc=t}).catch(e=>console.warn("the goldfinch did not come",e));window.MOVE=k1;var tt=Tv({camera:he,canvas:ye.domElement,FLY:fo,groundY:ct,trunk:()=>Lo.trunk,moving:()=>$o.KEYS.w||$o.KEYS.a||$o.KEYS.s||$o.KEYS.d||!!(k1.f||k1.r),enabled:()=>ni.state==="done"&&fo.on&&!Ge.pending,lens:(e,t,n)=>{I1.hold=1-e;{let o=window.HOUSE_WALK?.within?.08:Lo.close?t1:1.5;he.near=o+(n-o)*Math.min(1,e*2.4)}he.fov=fo.fov0+(t-fo.fov0)*e,cc()},onChange:e=>{document.body.classList.toggle("seated",e),tt.place?(tt.place.dim(e),mw()):dw(e)}});De&&(window.OPENING=ni,window.SEAT=tt);var hn=null,T1=null;function dw(e){hn?hn.sit(e):e&&A3()}function A3(){$n&&(T1||=Xt(()=>import("./hours-2RCTD3C4.js"),"the hours").then(({createHours:e})=>{let t=[];return xe.traverse(n=>{n.material?.name?.startsWith(le.prefixes.houseWindow)&&n.geometry.attributes.position.count===4&&t.push(n)}),e({renderer:ye,scene:xe,camera:he,sky:So,sea:Bo,sun:Yr,oilSun:nt,shadow:Pe,post:Pt,seat:tt,groundY:ct,panes:t,home:xe.getObjectByName(le.nodes.house),house:()=>window.HOUSE_WALK,warpAt:ho.has("warp")?n=>P3(n,Js):null,life:no,phone:ge,still:Jr})}).then(e=>{hn=e,De&&(window.HOURS=e),e.sit(!tt.place&&(tt.state==="in"||tt.state==="seated"))}).catch(e=>{T1=null,console.warn("the hours did not load",e)}))}var nc=null,Kv=null;function mw(){let e=tt.place;$n&&(Kv||=Xt(()=>import("./loft-sights-WXHXOT75.js"),"the loft's sights").then(({createLoftSights:t})=>{nc=t({renderer:ye,scene:xe,camera:he,sea:Bo,post:Pt,groundY:ct,still:Jr,pose:e.pose(innerWidth/innerHeight),hour:()=>hn?.turn??0,sails:()=>((hn?.on?hn.U.uDrift.value:0)+So.shift.value)*2*Math.PI,swell:So.grown,plate:So.panoTex}),De&&(window.LOFTDAY=nc)}).catch(t=>{Kv=null,console.warn("the loft's sights did not load",t)}))}var y1=null,Xv=!1,w1=null,Yv=!1;function pw(){let e=window.HOUSE_WALK?.foot>2.6;e&&!Yv&&(Yv=!0,Xt(()=>import("./loft-seat-ZOG22YTH.js"),"the seat in the loft").then(o=>{w1=o.loftSeat({walk:window.HOUSE_WALK,still:Jr,free:()=>ni.state==="done"&&!Ge.pending,taken:()=>!!ht?.busy||Zo().asks}),De&&(window.LOFTSEAT=w1)}).catch(o=>console.warn("no cushions to sit on",o)));let t=tt.place||(e?w1:null),n=(t||tt).far(he.position);if(!t&&n<16&&!T1&&tt.ready()&&!ze.has("capture")&&A3(),y1)return y1.near(n,t);Xv||!(t||n<16&&tt.ready())||(Xv=!0,Xt(()=>import("./bench-prompt-XFBJIW7L.js"),"the words by the bench").then(({createBenchPrompt:o})=>{y1=o({seat:tt,touch:Mo,taken:()=>!!ht?.busy||!!window.HOUSE_WALK?.walking||Zo().asks||!!document.querySelector(".seat-chip.on")})}).catch(o=>console.warn("no words by the bench",o)))}var X0=null,Y0=null,pn=null,q0=[],Ct=[no.insects.mesh,no.insects.wings],A1,R1=[],Kr=null,I0=null,hr=Vr({at:38,back:32}),Z0=Vr({at:54,back:51}),Zs=Vr(ge?{at:45,back:40}:{at:90,back:80}),dn=ge&&jn&&!ze.has("fulldetail")?[]:null,hw=ge&&jn&&!ze.has("fulldetail"),Xr=!ge&&jn&&!(De&&ze.get("mirrorlod")==="0")?[]:null,G0=Xr?Nv({camera:he,knobs:Ie}):null,Zv=[.003,.01],R3=Xr?Vr({at:1/0,back:-1/0}):null,lc=ge&&!ze.has("fullmeadow"),bo=[],Bo=null,$n=null,L3=Fi(2.45,Za),{WIND:At,Wind:ti,Grass:Tt,Cloth:je}=_v({islandTop:L3,clothWorkerUrl:new URL("./cloth-worker.js?v="+Ho,import.meta.url).href,syncCloth:ze.has("syncCloth"),field:ge?[96,48]:[160,80]}),{Tree:Ft,TREE_VOLUME:vw,BARK_DECL:xw,BARK_GIRTH:gw}=xv({wind:()=>ti,collide:Lo}),yw=p3.crown,ww=p3.foot,bw={value:new Ne(.269,.1863,.1262)},Qv=null,mn=null,Qa=Wh(ge?{keep:.4,mirrorKeep:.3,scale:1.38,mirrorScale:1.38,far:{keep:.22,from:28,to:44,scale:1.4}}:{keep:1,mirrorKeep:.56,scale:1.1,mirrorScale:1.75}),fc={value:ge?.06:.25},Qr={value:new ke(ge?6:5,ge?60:38)},oi={value:ge?.2:1},H3={value:ge?2.04:1e3},uc={value:ge?.26:0};ki({near:oi.value,far:fc.value,from:Qr.value.x,to:Qr.value.y,feet:uc.value});var dc=Hu[ge?"phone":"desk"],B3={value:new ke(...dc.bare)},D3={value:new lt(...dc.kin)},Sw={value:new ke(...dc.rise)};Ec(dc.bare);De&&(window.NEARGRASS={BARE:B3,KIN:D3,setBare:Ec,near:e=>{oi.value=e,ki({near:e,far:fc.value,from:Qr.value.x,to:Qr.value.y,feet:uc.value})}});var Gn=ge?Vr({at:80,back:65}):null,Q0=ge?Vr({at:1/0,back:-1/0}):null,Xs=null,Qs=Gv(ze.has("capture"));window.CROWN=mn;var vr={level:{value:.02}};Lp(s3,vr.level);var Js=new Ye,nt=ri,Pe={map:{value:null},near:{value:null},matrix:{value:new _e},size:{value:new ke(2048,2048)},on:{value:0},lite:{value:ge&&!ze.has("fulldetail")&&!(De&&ze.get("shlite")==="0")?1:0}},C3={value:0},rc={value:1},$1={value:ge?.35:.25},L1={c:{value:new X},h:{value:new X(1,1,1)}},Ka=null,Go={c:{value:new lt(0,0,1,0)},half:{value:new ke(0,0)},hc:{value:new lt(0,0,1,0)},hh:{value:new ke(0,0)}};function P3(e,t){let n=[.6436,-.7654],o=[-.7654,-.6436],r=e.x+1.75,s=e.z+4.387,a=r*n[0]+s*n[1],i=r*o[0]+s*o[1],m=t.max.y-t.min.y,u=Math.min(1,Math.max(0,(e.y-t.min.y)/m)),h=(S,g,y)=>{let b=Math.min(1,Math.max(0,(y-S)/(g-S)));return b*b*(3-2*b)},c=a/6.87,d=i/4.63,l=S=>Math.min(1.2,Math.max(-1.2,S)),f=-.16*(1-c*c)*h(.45,1,u)+.045*Math.sin(c*5.1+1.3)*h(.4,.62,u),v=.055*u*(.6+.4*Math.sin(c*2.3+.7))*l(d),x=.04*u*(.6+.4*Math.sin(d*2.9+2.1))*l(c),E=o[0]*v+n[0]*x+.018*Math.sin(e.y*1.7+a*.9)*u,w=o[1]*v+n[1]*x+.018*Math.sin(e.y*1.3+i*1.1)*u;return new X(E,f,w)}var Mw={value:Or.points.slice(0,-1).map((e,t)=>new lt(...e,...Or.points[t+1]))},Ew=`
  varying vec2 vEntryRest;
  varying float vBladeH;

  uniform mat4 uShMatrix;
  varying vec4 vShCoord;
  ${Es}
  ${c0}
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
  const float ISLAND_TOP = ${L3.toFixed(2)};
  float whash(vec2 p){ return fract(sin(dot(p, vec2(127.1,311.7)))*43758.5453); }
  float wnoise(vec2 p){
    vec2 i = floor(p), f = fract(p);
    f = f*f*(3.0-2.0*f);
    return mix(mix(whash(i), whash(i+vec2(1,0)), f.x),
               mix(whash(i+vec2(0,1)), whash(i+vec2(1,1)), f.x), f.y);
  }

  float bloomPhase(float time, float seed, float offset) {
    return time * (1.30 + 0.70 * seed) + 6.2831853 * offset;
  }

  float stw(float x){ float t = abs(fract(x + 0.5) * 2.0 - 1.0); return t * t * (3.0 - 2.0 * t); }
`,Jv=`varying float vBladeSide, vBladeNear, vBladeAlong, vGust; varying vec3 vBladeW, vDeep;
`,_w=`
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
  #endif`,zw=ge?`
  vDeep=mix(mix(vec3(1.26,1.27,1.24),vec3(.99,1.01,.95),clamp(vBladeH,0.,1.)),vec3(.90,.92,.93),smoothstep(45.,110.,length(cameraPosition.xz-vEntryRest)))*mix(mix(vec3(.46,.76,1.02),vec3(.94,1.10,1.10),turfMass(vEntryRest,.10)),vec3(1.),smoothstep(58.,86.,length(cameraPosition.xz-vEntryRest)));`:`
  { float off_=length(cameraPosition.xz-vEntryRest), near_=1.-smoothstep(16.,40.,off_), here_=1.-smoothstep(58.,86.,off_); vDeep=vec3(.90,.92,.93);
  if(near_>0.){ vec2 q=vEntryRest; float hill=turfMass(q,.10), open_=smoothstep(.02,mix(.92,.56,hill),clamp(vBladeH,0.,1.));
    vDeep=mix(vDeep,mix(mix(mix(vec3(.66,.78,.84),vec3(.38,.51,.58),hill),vec3(.94,.97,.97),smoothstep(.22,.46,(cameraPosition.y-1.)/max(off_,1.))),mix(vec3(.96,.98,.97),vec3(1.04,1.06,1.03),hill),open_)*mix(.93,1.30,smoothstep(4.,27.,off_)),near_); }
  if(here_>0.)vDeep*=mix(vec3(1.),mix(vec3(.46,.76,1.02),vec3(.94,1.10,1.10),turfMass(vEntryRest,.10)),here_); }`,kw="diffuseColor.rgb *= 1. + vGust * vec3(.62, .52, .30) * (.30 + .70 * smoothstep(.10, .80, vBladeH));";function $a(e,t,n=!1,o=[1,1,1],r=!1,s=!1,a=!1,i=null){let[m,u,h]=o.map(c=>c.toFixed(4));e.onBeforeCompile=c=>{(t==="blade"||t==="tree")&&(c.uniforms.uGardenBrush=Sn()),c.uniforms.uWt=At.t,t==="blade"&&(c.uniforms.uWindMean=At.spd,c.uniforms.uGustDir=At.gust,c.vertexShader=`uniform float uWindMean; uniform vec3 uGustDir;
`+c.vertexShader),t==="tree"&&i&&Object.assign(c.uniforms,i),c.uniforms.uMirror=C3,c.uniforms.uLod=rc,c.uniforms.uLodFar=fc,c.uniforms.uLodNear=oi,c.uniforms.uLodFeet=uc,c.uniforms.uLodRamp=Qr,c.uniforms.uWidenMax=H3,c.uniforms.uBare=B3,c.uniforms.uKin=D3,c.uniforms.uRise=Sw,c.uniforms.uMirrorKeep=$1,c.uniforms.uMirrorScale=Cu,c.uniforms.uStepC=Go.c,c.uniforms.uStepHalf=Go.half,c.uniforms.uHouseC=Go.hc,c.uniforms.uHouseHalf=Go.hh,oo&&t==="blade"&&(Object.assign(c.uniforms,oo.uniforms),c.vertexShader=tr+En+Si+c.vertexShader,c.fragmentShader=tr+En+c.fragmentShader),t==="tree"&&(c.vertexShader=c.vertexShader.replace("#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )","#if 1")),t==="tree"&&n&&(c.vertexShader=$m+c.vertexShader.replace("#include <beginnormal_vertex>",`#include <beginnormal_vertex>
 objectNormal=leafMotion()*objectNormal;`)),t==="tree"&&(c.vertexShader=rm+c.vertexShader.replace("#include <defaultnormal_vertex>",`objectNormal=trunkRotation(treeAnchor(${n?"_leaf_pivot":"position"}).y)*boughRotation()*shootRotation()*objectNormal;
#include <defaultnormal_vertex>`)),t==="blade"&&n&&(c.vertexShader=`#define HAS_HEIGHT
attribute float _height;
`+c.vertexShader),t==="cut"&&(c.vertexShader=pn.CUT_VERT+c.vertexShader,c.fragmentShader=pn.CUT_FRAG+pn.CUT_GLSL+c.fragmentShader.replace("#include <map_fragment>","")),t==="blade"&&r&&(c.vertexShader=`#define HAS_PHASE
attribute float _phase;
`+c.vertexShader),t==="blade"&&s&&a?(c.vertexShader=`#define HAS_ROOT
#define ROOT_REL
attribute vec4 _root3q;
uniform vec3 uRootC, uRootH;
#define _root3 (uRootC + uRootH * _root3q.xyz)
#define _root (_root3.xz)
`+c.vertexShader,c.uniforms.uRootC=L1.c,c.uniforms.uRootH=L1.h,c.vertexShader=c.vertexShader.replace("attribute float _height;",`attribute vec4 _height4;
#define _height (_height4.x)`)):t==="blade"&&s&&(c.vertexShader=`#define HAS_ROOT
attribute vec2 _root;
`+c.vertexShader),c.uniforms.uGrassLean=Tt.uLean,c.uniforms.uGrassFlut=Tt.uFlut,c.uniforms.uGrassTex=Tt.uTex,c.uniforms.uGrassMin=Tt.uMin,c.uniforms.uGrassSize=Tt.uSize,c.uniforms.uTrunk=Ft.uTrunk,c.uniforms.uBranch=Ft.uBranch,t==="tree"&&(c.uniforms.uGustDir=At.gust),c.uniforms.uTreeBase=Ft.uBase,c.uniforms.uTreeH=Ft.uHeight,c.uniforms.uFlutter=Ft.uFlutter,c.uniforms.uTreeC=Ft.uCentre,c.uniforms.uTreeW=Ft.uWidth,c.uniforms.uLeafScale=Qa.uniforms.uLeafScale,c.uniforms.uShMatrix=Pe.matrix,c.uniforms.uShMap=Pe.map,c.uniforms.uShNear=Pe.near,c.uniforms.uShSize=Pe.size,c.uniforms.uShOn=Pe.on,c.uniforms.uShLite=Pe.lite,(t==="blade"||t==="cut")&&(Object.assign(c.uniforms,tc.uniforms),c.vertexShader=`#define HAS_PART
`+B0()+c.vertexShader),t==="blade"&&(c.uniforms.uBladeSun=nt,c.vertexShader=`#ifndef BLADE_FAR
#define BLADE_NEAR
#endif
`+Jv+_s+c.vertexShader,c.fragmentShader=Jv+`uniform vec3 uBladeSun;
#ifdef SHADE_AT_POINTS
varying float vShade;
#endif
`+c.fragmentShader),t!=="tree"&&(c.uniforms.uRearEntry=Mw,c.uniforms.uRearEntryBounds={value:new lt(Math.min(...Or.points.map(d=>d[0]))-.6,Math.min(...Or.points.map(d=>d[1]))-.6,Math.max(...Or.points.map(d=>d[0]))+.6,Math.max(...Or.points.map(d=>d[1]))+.6)},c.vertexShader=`uniform vec4 uRearEntry[8];
`+c.vertexShader,c.fragmentShader=`uniform vec4 uRearEntry[8]; uniform vec4 uRearEntryBounds; varying vec2 vEntryRest; varying float vBladeH;
`+c.fragmentShader.replace("#include <alphatest_fragment>",`


        if(all(greaterThan(vEntryRest,uRearEntryBounds.xy)) && all(lessThan(vEntryRest,uRearEntryBounds.zw))) {
        float entryDistance=1000.0;
        for(int i=0;i<8;i++) {
          vec2 a=uRearEntry[i].xy,b=uRearEntry[i].zw,v=b-a;
          float t=clamp(dot(vEntryRest-a,v)/max(dot(v,v),.00001),0.0,1.0);
          entryDistance=min(entryDistance,length(vEntryRest-(a+t*v)));
        }
        }
        ${t==="cut"?pn.CUT_PAINT:""}
        #include <alphatest_fragment>`),c.fragmentShader=eo+c.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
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
         ${_w}
         diffuseColor.rgb*=vDeep;
         ${kw}
         `:""} ${t==="cut"?"":`{
#ifdef SHADE_AT_POINTS
 float msh = vShade;
#else
 float msh = meadowShadow();
#endif
 diffuseColor.rgb *= sceneTurfLight(msh) * sceneTurfTint(msh); ${t==="blade"?"diffuseColor.rgb = sceneTurfSoft(diffuseColor.rgb);":""} }`}`)),c.vertexShader=Ew+c.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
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

        vBladeAlong=length(transformed*vec3(${m}, ${u}, ${h}))*(1.+.78*(1.-hem));
        #endif
        #ifdef LOOK_GROUND
        transformed.y += footSink / ${u};
        #endif
        transformed += _root3 / vec3(${m}, ${u}, ${h});
        #endif
        vec3 wpos = (modelMatrix * vec4(transformed, 1.0)).xyz;
        vEntryRest = wpos.xz;
        ${t==="tree"?`vec3 anchor=treeAnchor(${n?"_leaf_pivot":"wpos"});
             ${n?"transformed.xyz = _leaf_pivot + 1.06 * uLeafScale * (leafMotion()*(wpos-_leaf_pivot));":""}
             transformed.xyz=moveTrunk(moveBranch(transformed.xyz),anchor);`:`vec4 fld = texture2D(uGrassTex, (wpos.xz - uGrassMin) / uGrassSize);
             vec2 lean = fld.rg;
             float spd = fld.b;





             ${t==="cut"?pn.cutSway(m,u,h):`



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
                 ${t==="blade"?zw:""}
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
                   keep = mix(1.0, mix(uLodFeet, keep, smoothstep(${Mc[0].toFixed(1)}, ${Mc[1].toFixed(1)}, lodDist)), uLod);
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
                   float t1 = uWt * (1.5 + r1) + TAU * r2;
                   flut = (wdir * sin(t1)
                         + wperp * (.25 * sin(t1 * 0.79 + TAU * r1 + 1.3))) * uGrassFlut * spd * sh * .33 * (.15 + 1.1 * vGust);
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
      }`)},t==="blade"&&(e.alphaToCoverage=!0),e.needsUpdate=!0}var mc=Math.min(2,Math.max(1,Math.floor((navigator.hardwareConcurrency||4)/4)));Uo.useWorkers?.(mc);var H1=1,Tw=()=>{H1++===0&&Uo.useWorkers?.(mc);let e=!0;return()=>{e&&--H1===0&&Uo.useWorkers?.(0),e=!1}},W3=new MessageChannel,N3=[];W3.port1.onmessage=()=>N3.shift()();var Un=()=>new Promise(e=>{N3.push(e),W3.port2.postMessage(0)}),B1=0,U0=async e=>{performance.now()-B1<4||(e&&zt(e),await Un(),B1=performance.now())},Ae={t0:ow,tiles:0};if(De){let e=(t,n,o)=>{let r=t[n];r&&(t[n]=function(...s){let a=performance.now();Ae[o+"First"]||(Ae[o+"First"]=a),Ae[o+"N"]=(Ae[o+"N"]||0)+1;let i=r.apply(this,s);return i&&i.then?i.then(m=>(Ae[o+"Last"]=performance.now(),m)):i})};e(Uo,"decodeGltfBufferAsync","meshopt"),e(window,"createImageBitmap","bitmap")}var ac=new wi().setMeshoptDecoder(Uo),Xa=h3?await v3(N1,rw):null;Xa&&(ac.setKTX2Loader(Xa),Xa.init&&Yf(Xa));var Je=ze.get("fish")!=="0"?Vm({scene:xe,time:At.t,light:e=>go(e,nt,Pe,bt)}):null;Je&&Ct.push(Je.group);var ht=null,Aw=De&&ze.has("meadowrest")&&!sc&&!lc,O3=lc&&!sc?Qy():{url:Jy,abs:ew},F3=()=>Promise.all([Hi({...O3,cache:"background"},()=>{}),Aw?Hi({url:tw,abs:l3,cache:"background"},()=>{}):null]);async function e3([e,t],n){Ae.meadowFetched=performance.now();let o={rest:t,twins:t?0:lc?k0:65536,workerUrl:new URL("./meadow-worker.js?v="+Ho,import.meta.url).href,workers:n},r=sc?ac:new wi().register(s=>o.plugin=new C0(s,o));try{let s=await r.parseAsync(e,"./");return o.plugin&&(Ae.meadowDecode=Math.round(o.plugin.ms)),Ae.meadowParsed=performance.now(),s}finally{o.rest=null}}var V0,Ya=null;f3.then(()=>{Ya=F3(),Ya.catch(()=>{})});var J0=await W1;W1=null;zt({type:"stage",stage:"decoding"});Ae.fetched=performance.now();J0&&(P1(),await f3);J0&&ac.parse(J0,"./",async e=>{J0=null,Ae.parsed=performance.now(),!sc&&typeof Worker<"u"&&navigator.hardwareConcurrency>=4&&(navigator.deviceMemory||4)>=4&&!ze.has("interior")&&!navigator.connection?.saveData&&(V0=Ya.then(p=>e3(p,1)),V0.catch(()=>{}),Ya=null),await Zy,zt({type:"stage",stage:"building",frac:0}),await Un();let t=e.scene;e=null,am(t,Le,Za);let n=t.getObjectByName(le.nodes.house);n?.updateWorldMatrix(!0,!1);let o=n?.matrixWorld.clone().invert().elements,r={},s=new Map;{let p=[];t.traverse(z=>{z.isMesh&&z.userData.lodOf!==void 0&&p.push(z)});for(let z of p){let M=s.get(z.userData.lodOf)||{};z.userData.error?(M.fine||=[]).push({error:z.userData.error,index:z.geometry.index}):M[z.userData.lodLevel]=z.geometry.index,s.set(z.userData.lodOf,M),z.removeFromParent()}p.length&&console.info(`phone levels: ${s.size} meshes baked in the file - no simplifier`)}let a=p=>{let z=p;for(;z.parent;)z=z.parent;return z},i=async p=>{if(!p.isMesh)return;let z=p.geometry.userData&&p.geometry.userData.quant;if(z&&!p.geometry.userData.dequantized){p.geometry.userData.dequantized=!0;let K=performance.now();for(let[re,ce]of Object.entries(z)){let ae=performance.now(),te=re==="POSITION"?"position":re==="TEXCOORD_0"?"uv":re.startsWith("TEXCOORD_")?"uv"+re.slice(9):re.toLowerCase(),I=p.geometry.attributes[te];if(!I)continue;let Z=I.isInterleavedBufferAttribute?I.data.array:I.array;if(!(Z instanceof Int16Array))continue;let F=I.itemSize,O=I.count,V=new Float32Array(O*F),ie=I.isInterleavedBufferAttribute?I.data.stride:F,de=I.isInterleavedBufferAttribute?I.offset:0,me=ce.c,Q=ce.h.map(se=>se/32767);for(let se=0;se<O;se+=16384){se&&await U0();let ue=Math.min(O,se+16384);for(let ve=se,Se=de+se*ie;ve<ue;ve++,Se+=ie)for(let Me=0;Me<F;Me++){let Re=Z[Se+Me];V[ve*F+Me]=me[Me]+Q[Me]*(Re<-32767?-32767:Re)}}p.geometry.setAttribute(te,new we(V,F)),De&&(Ae.dequantDetail=Ae.dequantDetail||[]).push([p.name,re,+(performance.now()-ae).toFixed(1),I.isInterleavedBufferAttribute?"IL":"BA"])}let oe=p.material?.name;if(oe===le.materials.houseRoofBoards&&t2(p.geometry.attributes.position),oe===le.materials.houseRoofBoards&&(q2(p.geometry),F2(p.geometry)),(oe===le.materials.houseRoofBoards||oe===le.materials.houseRoofEdgeTrim||oe?.startsWith(le.prefixes.housePlaster))&&O2(p.geometry.attributes.position),oe?.startsWith(le.prefixes.housePlaster)){let re=fp(p.geometry);De&&re&&(Ae.posts=re),lp(p.geometry,we)}let ee=performance.now();p.geometry.boundingBox=null,p.geometry.boundingSphere=null,p.geometry.attributes._tree_id||p.geometry.computeBoundingSphere(),De&&(Ae.dequant=Ae.dequant||[]).push([p.name,Math.round(performance.now()-K),"sphere",Math.round(performance.now()-ee)])}if(p.material?.name?.endsWith(le.substrings.oil)){if(!mn){p.visible=!1;return}p.geometry=p.material.name.includes(le.substrings.leaf)?mn.leaf:mn.wood;for(let K=p;K&&K!==t;K=K.parent)K.position.set(0,0,0),K.quaternion.identity(),K.scale.set(1,1,1),K.updateMatrix();p.updateWorldMatrix(!0,!1)}if(p.name.includes(le.substrings.clothes)){let K=p.geometry.attributes.normal;if(K&&!(K.array instanceof Float32Array)){let oe=new Float32Array(K.count*3);for(let ee=0;ee<K.count;ee++)for(let re=0;re<3;re++)oe[ee*3+re]=K.getComponent(ee,re);p.geometry.setAttribute("normal",new we(oe,3))}}if(p.name.includes(le.substrings.bench)){p.position.set(26.8,p.position.y,-2.3),p.updateWorldMatrix(!0,!1),p.geometry.dispose();let K=p.matrixWorld.elements,oe=p.scale;p.geometry=Xm(oe,ge,(ee,re)=>ct(K[0]*ee/oe.x+K[8]*re/oe.z+K[12],K[2]*ee/oe.x+K[10]*re/oe.z+K[14])-K[13])}p.name.includes(le.substrings.clothes)&&Np(p,ct),p.material?.name===le.materials.pier&&(p.geometry.dispose(),p.geometry=Pp(ge)),p.material?.name===le.materials.boat&&(p.geometry.dispose(),p.geometry=Ap(ge));let M=p.material,k=M&&(M.emissiveMap||M.map)||null;k&&(k.colorSpace=Yo,p.userData.uniformPlaster=!!M?.name?.startsWith(le.prefixes.housePlaster),M?.name?.startsWith(le.prefixes.housePart)&&(k.anisotropy=Math.min(8,ye.capabilities.getMaxAnisotropy()))),ho.has("warp")&&M?.name?.startsWith(le.prefixes.housePart)&&(p.userData.houseWarp=!0,p.updateWorldMatrix(!0,!1),p.geometry.boundingBox||p.geometry.computeBoundingBox(),Js.union(p.geometry.boundingBox.clone().applyMatrix4(p.matrixWorld))),p.geometry.attributes.color_1&&(p.geometry.setAttribute("color",p.geometry.attributes.color_1),p.geometry.deleteAttribute("color_1"));let T=!!p.geometry.attributes.color,H=!!M?.name?.includes(le.substrings.bark),P=!!M?.name?.includes(le.substrings.leaf),R=!!M?.name?.endsWith(le.substrings.oil)&&(H||P);R&&P&&(k=null);let C=Object.keys(le.pictures).find(K=>k?.name===le.pictures[K]);C&&(k=hm(C),k.anisotropy=Math.min(8,ye.capabilities.getMaxAnisotropy()));let L=P;if(!L&&M?.name?.includes(le.substrings.petal)){p.visible=!1;return}if(p.name===le.nodes.water){$n=dv({renderer:ye,camera:he,scene:xe,memoryTier:ge,time:At.t,shadow:Pe,boatWaterline:s3,sun:nt,dev:De&&ze.get("wdev")?ze.get("wdev").split(","):[],ground:oo,seen:K=>Ie.lakeSeen===!1||iw(K,!window.HOUSE_WALK?.ajar&&Kr?.from(K.position)?Kr:null),mirror:{MIRROR:C3,MIRROR_KEEP:$1,LOD:rc,knobs:Ie,applyBladeLod:_c,skip:bo,leaf:Qa,holdFrame:()=>(D1&1)===1,lods:Gn||G0}}),Bo=$n.mesh,no.setRipples($n.ripples),p.visible=!1,p.userData.replaced=!0;return}let A=new ft({map:k,vertexColors:L||H?T:T&&!k,side:Ue,fog:!0});A.name=M?.name||"",M?.name===le.materials.pier&&Wp(A,vr.level),M?.userData.tint&&A.color.setRGB(...M.userData.tint);let D=M?.name===le.materials.housePaintRetint||M?.name===le.materials.houseRearDoor;if((D||M?.name?.startsWith(le.prefixes.houseWindow)&&p.geometry.attributes.position.count===4)&&(p.geometry.boundingBox||p.geometry.computeBoundingBox(),Ed(p.geometry.boundingBox,D)),(M?.name===le.materials.boat||M?.name===le.materials.rope)&&Bp(A,p,M.name===le.materials.rope),M?.name===le.materials.rope&&bo.push(p),!k&&!T&&M&&A.color.copy(M.emissive&&M.emissive.getHex()?M.emissive:M.color),L&&(p.renderOrder=1),L&&(p.userData.treeCards=!0),H&&(p.userData.treeBark=!0),M?.name?.startsWith(le.prefixes.houseWindow)){p.geometry.boundingBox||p.geometry.computeBoundingBox();let K=yd(p.geometry.boundingBox);p.geometry.attributes.position.count>4&&(A.polygonOffset=!0,A.polygonOffsetFactor=1,A.polygonOffsetUnits=0,p.renderOrder=.5),A.onBeforeCompile=oe=>{oe.uniforms.uWindowSky=y3,oe.uniforms.uSkyShift=So.shift,oe.uniforms.uSkyNear=So.near,oe.uniforms.uVisibleSun=ri,oe.uniforms.uVisibleSunOn=F1;let ee=h0.materials[M.name]||{reflection:1,blur:1};oe.uniforms.uGlazing={value:new ke(ee.reflection,ee.blur)},oe.uniforms.uRoomPaint=ic,oe.uniforms.uWoodTile=dt,oe.uniforms.uDrape={value:K},oe.uniforms.uRoomSettings={value:new ke(ee.interior||0,ee.roomVariation||0)},oe.uniforms.uBlindOpening={value:ee.blindOpening||0},oe.uniforms.uFrontDaylight={value:ee.frontDaylight||0},oe.uniforms.uRoomSun=nt,oe.uniforms.uFrontGlazing={value:ee.frontGlazing||0},oe.uniforms.uSideCurtains={value:ee.sideCurtains||0},oe.uniforms.uGlazingLift={value:ee.lift||0},oe.vertexShader=`varying vec3 vGlassWorld; varying vec3 vGlassNormal; varying vec2 vGlassUv;
`+oe.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
          vGlassWorld = (modelMatrix * vec4(position, 1.0)).xyz;
          vGlassNormal = inverseTransformDirection(normalize(normalMatrix * normal), viewMatrix);
          vGlassUv = uv;`),oe.fragmentShader=Xf+tu+ou+bd+Zt+`float wcNoise(vec2 p){ vec2 i=floor(p), f=fract(p); f=f*f*(3.-2.*f); float a=fract(sin(dot(i,vec2(12.9898,78.233)))*43758.5453), b=fract(sin(dot(i+vec2(1.,0.),vec2(12.9898,78.233)))*43758.5453), c=fract(sin(dot(i+vec2(0.,1.),vec2(12.9898,78.233)))*43758.5453), d=fract(sin(dot(i+vec2(1.,1.),vec2(12.9898,78.233)))*43758.5453); return mix(mix(a,b,f.x),mix(c,d,f.x),f.y); }
uniform sampler2D uWindowSky,uRoomPaint; uniform vec2 uGlazing,uRoomSettings; uniform float uDrape,uBlindOpening,uFrontDaylight,uFrontGlazing,uSideCurtains,uGlazingLift; uniform vec3 uRoomSun; varying vec3 vGlassWorld; varying vec3 vGlassNormal; varying vec2 vGlassUv;
`+oe.fragmentShader.replace("#include <opaque_fragment>",`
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
          ${ho.has("house")?`{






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
            ${wd}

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
          #include <opaque_fragment>`)},A.customProgramCacheKey=()=>"painted-window-glass-v368d",Sa(A)}p.userData.uniformPlaster&&W2(A,Le,Rl,nt,Pe,eo,bt);let B=!!M?.name?.startsWith(le.prefixes.houseChimney),W=!!M?.name?.startsWith(le.prefixes.houseFlashing);B&&(p.geometry.dispose(),p.geometry=lu(ge)),(B||W)&&l2(A,Le,nt,Pe,eo,bt,W);let q=p.name.includes(le.substrings.bench);q&&Zm(A,nt,Pe,eo,bt);let N=!!M?.name?.startsWith(le.prefixes.houseGarden);if(N&&n0(A,nt,Pe,eo,bt,null,M.name===le.materials.doorStep),M?.name?.startsWith(le.materials.houseSillFlowers)&&(p.visible=!1,p.userData.replaced=!0),p.material=A,p.userData.basic=A,p.userData.oilTree=R,p.userData.keepPainted=N||q||B||W||p.userData.uniformPlaster||T&&!k||!R&&(H||P),q0.push(p),w2(p.name,M?.name)){if(p.castShadow=!(ge&&(H||p.name.includes(le.substrings.clothes))),p.receiveShadow=!0,ge&&(H||p.name.includes(le.substrings.clothes))&&bo.push(p),ge&&H&&(p.userData.lightenRatio=.1,p.userData.lightenError=.06),ge&&p.name.includes(le.substrings.clothes)&&(p.userData.lightenRatio=.3),p.name.includes(le.substrings.house)?(jv(p,Lo.pad,"house"),tt.addOccluder(p)):p.name.includes(le.substrings.bench)&&jv(p,Lo.pad),p.name.includes(le.substrings.bench)){let K=new X(1,0,0).transformDirection(p.matrixWorld),oe=new X(0,0,1).transformDirection(p.matrixWorld),ee=p.geometry.boundingBox.getCenter(new X).applyMatrix4(p.matrixWorld),re=p.geometry.attributes.position,ce=new X,ae=-1e9;for(let I=0;I<re.count;I++)ae=Math.max(ae,ce.fromBufferAttribute(re,I).applyMatrix4(p.matrixWorld).y);let te=new Map;for(let I=0;I<re.count;I++){if(ce.fromBufferAttribute(re,I).applyMatrix4(p.matrixWorld),ce.y<ae-.12)continue;let Z=ce.clone().sub(ee).dot(K),F=Math.round(Z/.05),O=te.get(F);(!O||ce.y>O.y)&&te.set(F,{a:F*.05,y:ce.y,f:ce.clone().sub(ee).dot(oe)})}g1("setPerch",{c:ee,along:K,front:oe,bins:[...te.values()].sort((I,Z)=>I.a-Z.a)})}else p.name.includes(le.substrings.clothes)&&lw(p,Zh);p.name.includes(le.substrings.bench)&&tt.addBench(p)}else p.receiveShadow=!0;if(R&&P&&(p.receiveShadow=!0),p.name===le.nodes.meadow||p.parent?.name===le.nodes.meadow){let K=a(p).getObjectByName(le.nodes.meadowTable);if(!(K&&(K.geometry||K.children[0]?.geometry))){console.warn("meadow repack: no WEB_meadow_table");return}return mh({o:p,mat:A,name:M?.name,table:K,meshes:q0,homeInverse:o,groundY:ct,ground:oo,footprint:Je?.footprint,half:lc,maxWidth:H3.value,knobs:Ie,rootQuant:L1,windify:$a,breathe:U0,expanded:()=>{Ae.meadow=performance.now()}})}if(p.name===le.nodes.meadowTable||p.parent?.name===le.nodes.meadowTable){p.visible=!1;return}if(p.parent&&p.parent.name===le.nodes.island&&k){if(oo){let K=Lu(p,o,xr.island,vr.level.value);go(K.material,nt,Pe,bt,{leafy:!0,low:!0}),xe.add(K),Ct.push(K)}Je&&Je.sampleGround(p),Lo.grid||setTimeout(()=>{Lo.grid||fw(p)},1500)}else if(p.name===le.nodes.tree||H){Ft.init(mn.box),Lo.trunk={x:Bt[0]+.2,z:Bt[2]+.03,r:Qh,top:Ft.base+.55*Ft.height};let K=Vc(p.geometry);$a(A,"tree",!1,[1,1,1],!1,!1,!1,K);let oe=new hi({depthPacking:ui,side:Ue});$a(oe,"tree",!1,[1,1,1],!1,!1,!1,K),oe.customProgramCacheKey=()=>"wood-depth-v755";{let ee=A.onBeforeCompile;A.onBeforeCompile=re=>{ee(re),re.uniforms.uBarkFlat=bw,re.vertexShader=xw+re.vertexShader.replace("#include <project_vertex>",gw+"#include <project_vertex>"),re.fragmentShader=`#define HAS_GIRTH
uniform vec3 uBarkFlat; varying float vGirth;
`+re.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
 diffuseColor.rgb = mix(uBarkFlat, diffuseColor.rgb, smoothstep(0.012, 0.035, vGirth));`)}}p.customDepthMaterial=oe}else if(L){let K=Vc(p.geometry);$a(A,"tree",Uc(p.geometry,"_leaf_pivot"),[1,1,1],!1,!1,!1,K);let oe=A.onBeforeCompile;if(A.onBeforeCompile=ee=>{oe(ee),R&&mm(ee,{volume:vw,sun:nt,live:bt,points:ge,read:eo,asked:_s})},R){let ee=new hi({depthPacking:ui,side:Ue});$a(ee,"tree",Uc(p.geometry,"_leaf_pivot"),[1,1,1],!1,!1,!1,K),ee.customProgramCacheKey=()=>"leaf-depth-"+p.name,p.customDepthMaterial=ee}A.customProgramCacheKey=()=>"treecards-"+p.name,console.log(`tree cards: ${p.geometry.attributes.position.count} verts, tint ${T?"COLOR_0":"none"}, canopy ${Ft.height.toFixed(1)} m x ${Ft.uWidth.value.toFixed(1)} m`)}else p.name.includes(le.substrings.clothes)&&(p.userData.shadowDynamic=!0,ld(A),je.pending=p);let Y=T&&!k&&!N&&!(M?.name||"").startsWith(le.prefixes.housePart),j=p.userData.uniformPlaster||B||W||q||N||L||Y;j||go(A,nt,Pe,bt,{wind:p.name===le.nodes.tree||H,turf:p.parent?.name===le.nodes.island,glass:!!M?.name?.startsWith(le.prefixes.houseWindow),roof:M?.name===le.materials.roofPaint1||M?.name===le.materials.roofPaint2,bark:H,soft:p.name.includes(le.substrings.clothes),stiff:ge&&p.name.includes(le.substrings.clothes),skim:M?.name===le.materials.boat||M?.name===le.materials.pier,returns:M?.name===le.materials.houseEavesFront,trim:M?.name===le.materials.houseRoofEdgeTrim,houseCentre:new X(...Rl.center),ground:p.parent?.name===le.nodes.island?oo:null,bank:{level:vr.level,time:At.t},sward:ge,breeze:At}),p.userData.keepPainted=!0,p.userData.shadowRole={material:M?.name,cast:p.castShadow,receive:p.receiveShadow,response:L?"translucent canopy":Y?"meadow":j?"authored sun/fill":"shared sun/fill"};let $=p.geometry.userData.lod&&s.get(p.geometry.userData.lod.id),ne=p.userData.uniformPlaster?"walls":M?.name===le.materials.roofPaint1?"roof":null;if(ne){r[ne]=p;let K=p.geometry.attributes.position;for(let oe of new Set([p.geometry.index,$?.near,$?.far]))oe?.array&&Gu(oe.array,ee=>K.getZ(ee)+3.52)}Iu(r.roof,r.walls),M?.name===le.materials.ground&&A.side===Ue&&(A.side=Z1,A.shadowSide=Ue,Uu(p,A,Le)),$&&Gn?$.near?p.userData.lodPending={near:$.near,far:$.far||null,fine:$.fine}:$.far&&(p.userData.lod={near:p.geometry.index,far:$.far,on:"near"},Gn.add(p)):dn&&!$&&!Y&&!L&&p.geometry.index&&p.geometry.index.count>=m1*3&&dn.push(p),Xr&&!Y&&!L&&p.geometry.index&&p.geometry.index.count>=m1*3&&Xr.push(p)},m=await yw;m&&await Uo.ready,mn=m&&Am(Tm(Uo,m),{keep:ge?Qa.keep:1,phone:ge});let u=[];t.traverse(p=>{p.isMesh&&u.push(p)});let h=[],c=performance.now();for(let p=0;p<u.length;p++){let z=u[p];performance.now()-c>4&&(zt({type:"stage",stage:"building",frac:p/u.length}),await Un(),c=performance.now()),B1=performance.now();let M=performance.now();await i(z),De&&h.push([z.name,Math.round(performance.now()-M)])}De&&(Ae.visits=h.sort((p,z)=>z[1]-p[1]).slice(0,8)),Ae.visited=performance.now(),xe.add(t),Ct.push(t),Ge.doors=(()=>{let p=t.getObjectByName(le.nodes.house);return p?Po.map(z=>p.localToWorld(new X(...z.at))):[]})(),n&&(Ge.view=Av(n,gt)),Ge.door=Ge.doors[0]||null;{let p=t.getObjectByName(le.nodes.house);if(p){p.updateWorldMatrix(!0,!1);let z=p.matrixWorld.clone().invert(),M=new X;no.setKeepOut((k,T)=>(M.set(k,p.matrixWorld.elements[13],T).applyMatrix4(z),M.x>-5.3&&M.x<8.32&&M.z>-8.18&&M.z<1.16))}}Ih(Ge,{phone:hw,still:ze.has("capture"),off:ze.has("nohouse"),plain:ac,ktx2Code:()=>ec?Promise.resolve():_1(),decodeWorkers:Tw,letGo:()=>$o.releaseMovement(),withTextures:async()=>new wi().setMeshoptDecoder(Uo).setKTX2Loader(await v3(ec||_1())),room:()=>({yieldTask:Un,THREE:Le,scene:xe,still:kt,levelsWorker:ze.has("nolevels")?null:new URL("./simplify-worker.js?v="+Ho,import.meta.url).href,root:t,collide:Lo,memoryTier:ge,lookat:G1,pose:ze.get("interior"),renderer:ye,camera:he,fly:fo,clipAlso:[le.nodes.meadow,le.nodes.island],roof:{box:Js,names:le}})}),(ze.has("interior")||De&&ze.has("scroll"))&&Ge.load();let d=()=>{--H1===0&&Uo.useWorkers?.(0),Xa&&Xa.dispose()},l=async()=>{let p=M=>zt({type:"stage",stage:"warming",frac:M}),z;for(let M=0;M<2;M++)try{p(.035),z=await(V0||(Ya||F3()).then(k=>e3(k,mc)));break}catch(k){console.warn("meadow load",k),await Promise.allSettled([Bi(O3.abs),Bi(l3)])}finally{V0=Ya=null}if(d(),!z){qh("The meadow could not load.");return}{p(.09);let M=z.scene;z=null,M.userData.terrainProfile!==Za.version&&console.warn("meadow: terrain profile "+M.userData.terrainProfile+" vs the core's "+Za.version);let k=[];M.traverse(T=>{T.isMesh&&k.push(T)});for(let T of k)await U0(),await i(T);if(p(.19),Je&&Je.clearMeadow(M,Pu),va(M,new Set),zn.length&&!ze.has("capture")){M.updateMatrixWorld(!0);let T=zn[0].mesh,H=Wu().filter(P=>P!==T.material).map(P=>$u(T,P));await Ri(Le,ye,xe,M,H,"meadow",null,P=>p(.19+.19*P)).catch(P=>console.warn("meadow staging",P)),od(M)}xe.add(M),Ct.push(M),Ae.meadowReady=performance.now(),ad().then(T=>{T&&console.info(`cache: ${T} old world file${T>1?"s":""} removed`)})}};{let p=null,z=null;if(t.traverse(k=>{k.isMesh&&k.userData.treeBark&&(p=k),k.isMesh&&k.userData.treeCards&&(z=k)}),z&&mn){let k=vm(z.geometry,"_leaf_seed");Qa.attach(z,T=>k.getX(T),!0)}p&&mn&&(p.userData.lod={near:p.geometry.index,far:mn.far,on:"near"},hr.add(p),x1(p,mn.far));let M=p&&await ww;if(M&&(await Uo.ready,Qv=wm(p,ym(Uo,M),ge)),p&&!p.castShadow){let k=vd(p.geometry.attributes.position,[31.38,gm+.5,-3.01],10.5);k&&(xe.add(k),bo.push(k))}}Ae.twigs=performance.now(),await Un();let f=uu(t,le);if(f){if(ho.has("warp"))for(let p of f.spots)p.add(P3(p,Js));g1("setRoof",f.spots,f.yaw)}t.traverse(p=>{p.isMesh&&p.material?.name===le.materials.chimneyFlue&&p.material.color.setHex(1971729)});{let p=t.getObjectByName(le.nodes.house),z=null;if(t.traverse(M=>{M.isMesh&&M.material?.name===le.materials.doorStep&&(z=M)}),p){p.updateWorldMatrix(!0,!1);let M,k,T=[];p.traverse(N=>{N.material?.name?.startsWith(le.prefixes.houseWindow)&&N.geometry.attributes.position.count===4&&T.push(N),N.material?.name===le.materials.houseRearDoor&&(M=N),N.material?.name===le.materials.housePaintRetint&&(k=N)}),gh(t,le,p);let H=s2(),P=I0=id();for(let N of[H,P])n0(N.material,nt,Pe,eo,bt,null,N===P),N.userData.houseWarp=!0,N.castShadow=!0,N.userData.keepPainted=!0,p.add(N),hr.add(N);H.userData.seenThrough=()=>!!window.HOUSE_WALK?.ajar,i2(H.material);let R=N=>go(N,nt,Pe,bt);I2(Le,R,p,T,!0);{let N=p.getObjectByName("window_beads");N&&Hs(N.geometry)}[k,M].forEach((N,Y)=>{if(N)for(let j of Z2(N,Po[Y],R,p))Q0?.add(j)});let{w:C,d:L}=_n,A=p.localToWorld(new X(_n.x,0,_n.z)),D=new X(1,0,0).transformDirection(p.matrixWorld),B=new X(0,0,1).transformDirection(p.matrixWorld),W=new ke(D.x,D.z).normalize();Go.c.value.set(A.x,A.z,W.x,W.y),Go.half.value.set(C/2+.06,L/2+.06),oo&&(oo.uniforms.uStoneFrame.value.copy(Go.c.value),oo.uniforms.uStoneHalf.value.set(C/2,L/2));let q=p.localToWorld(new X((gt.x[0]+gt.x[1])/2,0,(gt.z[0]+gt.z[1])/2));Go.hc.value.set(q.x,q.z,W.x,W.y),Go.hh.value.set((gt.x[1]-gt.x[0])/2-.42,(gt.z[1]-gt.z[0])/2-.42),oo&&(oo.uniforms.uHomeFrame.value.copy(Go.hc.value),oo.uniforms.uHomeHalf.value.copy(Go.hh.value)),z&&cp({planks:z,house:p,slab:{w:C,d:L,at:A,x:D,z:B},light:N=>n0(N,nt,Pe,eo,bt),rear:Po.find(N=>N.tint&&N.frame===le.materials.doorStep)})}}De&&console.info("shadow audit "+JSON.stringify(q0.map(p=>({name:p.name,...p.userData.shadowRole,movingDepth:!!p.customDepthMaterial}))));{let p=t.getObjectByName(le.nodes.island),z=new Ye().setFromObject(p||t);Tt.init(z)}if(window.S=xe,window.RENDERER=ye,window.CAM=he,window.CTRL=q1,window.PHYS={Wind:ti,Grass:Tt,Tree:Ft,Cloth:je,Part:tc},U3(!0),Ae.halve0=performance.now(),ge){let p=[];zc(xe,z=>p.push(z),Zr);for(let z of p)Li(z,1024)&&await U0()}Ae.halve=performance.now();let v=dn&&dn.length?Fv(xe,dn):[],x=Xr&&Xr.length?F0(Xr):null,E=p=>!!p.material?.name?.includes(le.substrings.bark),w=p=>!!p.userData.sashRanges||(p.name===le.nodes.island||p.parent?.name===le.nodes.island)&&!p.userData.lod?.far||!!p.geometry.attributes._leaf_pivot||!!p.geometry.attributes._root3q||p===je.mesh||p===je.pending;if(Gn&&jn&&!ze.has("fulldetail")){Xs=h1(Ks(xe,1500,w));for(let{o:p}of Xs)(E(p)||p.name===le.nodes.island||p.parent?.name===le.nodes.island)&&(p.userData.keepThin=0)}let S=p=>!(p.userData.sashRanges||p.userData.lod||p.userData.within||Ir(p,le)>.25||p.name.includes(le.substrings.bench)||["_leaf_pivot","_root3q","_flower_root"].some(z=>p.geometry.attributes[z])||p===je.mesh||p===je.pending),g=G0?F0(Ks(xe,d1,p=>!S(p))):null;A1=Fu(q0,le),R1=[...A1],I0&&(I0.geometry.computeBoundingBox(),R1.push({mesh:I0,drift:.35}));{let p=t.getObjectByName(le.nodes.house);p&&(p.updateWorldMatrix(!0,!1),Kr=_i(p.matrixWorld))}xe.traverse(p=>{let z=Ir(p,le);z&&kt.add(p,z)});let y=va(xe,new Set([(je.mesh||je.pending)&&(je.mesh||je.pending).geometry,...v.map(p=>p.geometry)]));if(console.info(`memory: ${(y/1048576).toFixed(0)} MB of CPU geometry copies released after upload`),Ae.release=performance.now(),ho.has("warp")){let p=Js,z={uHB0:{value:p.min.clone()},uHB1:{value:p.max.clone()}},M=T=>{Object.assign(T.uniforms,z);let H=/uniform mat4 uShMatrix/.test(T.vertexShader)&&/vShCoord\s*=/.test(T.vertexShader);T.vertexShader=`uniform vec3 uHB0, uHB1;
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
          #include <project_vertex>`)},k=T=>{if(T.userData.warped)return;T.userData.warped=!0;let H=T.onBeforeCompile,P=T.customProgramCacheKey.bind(T);T.onBeforeCompile=(R,C)=>{H&&H(R,C),M(R)},T.customProgramCacheKey=()=>P()+"-warp",T.needsUpdate=!0};xe.traverse(T=>{if(!(!T.isMesh||!T.userData.houseWarp)){for(let H of Array.isArray(T.material)?T.material:[T.material])k(H);T.castShadow&&(T.customDepthMaterial?k(T.customDepthMaterial):(T.customDepthMaterial=new hi({depthPacking:ui}),k(T.customDepthMaterial),T.userData.shadowStatic=!0))}})}let b=Qv;b&&(xe.add(b),Ct.push(b),kt.add(b,1),hr.add(b));let _=null;if(oo&&ho.has("grass")){let p=S2(ct,Tt,o,Je?.footprint,xr.island);go(p.material,nt,Pe,bt,{leafy:!0}),xe.add(p),Ct.push(p),kt.add(p,Ir(p,le));{let k=z2(ct,Tt,(T,H,P)=>ha(T,H,o,Je?.footprint)<P,ge);go(k.material,nt,Pe,bt,{turf:!0}),xe.add(k),Ct.push(k),kt.add(k,.2),bo.push(k)}if(ze.get("turf")!=="0"){let k=oo.uniforms.uGroundBox.value;Ka=jh(ge?"phone":"desk",{...oo.uniforms,...tc.uniforms,uGardenBrush:Sn(),uTurfSun:nt,uWt:At.t,uWindMean:At.spd,uGustDir:At.gust,uGrassLean:Tt.uLean,uGrassFlut:Tt.uFlut,uGrassTex:Tt.uTex,uGrassMin:Tt.uMin,uGrassSize:Tt.uSize,uShMatrix:Pe.matrix,uShMap:Pe.map,uShNear:Pe.near,uShSize:Pe.size,uShOn:Pe.on,uShLite:Pe.lite},$h(k,ct,(T,H)=>ha(T,H,o,Je?.footprint)),k),xe.add(Ka.group),Ct.push(Ka.group),De&&(window.TURF=Ka)}let z=o&&k2(ct,Tt,o,ge,!0,Of.map(k=>k.foot));if(z&&(go(z.material,nt,Pe,bt,{turf:!0}),xe.add(z),Ct.push(z),Zs.add(z),kt.add(z,Ir(z,le))),o&&(_=Xt(()=>import("./door-corner-3IGLXWJH.js"),"the flowers by the door",3).catch(k=>(console.warn("the flowers by the door did not load",k),null))),b){L2(b,ct);let k=R2(b,ct,Tt,ge);go(k.material,nt,Pe,bt,{turf:!0}),xe.add(k),Ct.push(k),Zs.add(k),kt.add(k,Ir(k,le)),ge&&bo.push(k)}let M=Je&&D2((k,T)=>Je?.ground(k,T)??ct(k,T),Tt,ge);M&&(go(M.material,nt,Pe,bt,{turf:!0}),xe.add(M),Ct.push(M),Zs.add(M),kt.add(M,Ir(M,le)),ge&&bo.push(M));{let k=sp(ct,vr.level.value,(T,H,P)=>ha(T,H,o,Je?.footprint)<P,ge,Je?.SEAT);go(k.material,nt,Pe,bt),xe.add(k),Ct.push(k),kt.add(k,.05),ge&&bo.push(k)}{let k=em(ct,{level:vr.level,time:At.t},ge);go(k.material,nt,Pe,bt,{leafy:!0}),xe.add(k),Ct.push(k),k.userData.lod={near:k.geometry.index,far:new we(new k.geometry.index.array.constructor(0),1),on:"near"},Z0.add(k),bo.push(k);let T=tm(ct,{level:vr.level},ge);T.userData.lod={near:T.geometry.index,far:k.userData.lod.far,on:"near"},xe.add(T),Ct.push(T),Z0.add(T),bo.push(T)}}(async()=>{zt({type:"stage",stage:"warming"});let p=Promise.resolve(null);Je&&(p=Je.build().catch(A=>(console.error("station failed",A),null)));try{await l()}catch(A){console.error("meadow",A),qn("The meadow could not load.");return}if(pn=await _){X0=pn.doorCorner(o,ct,ge,()=>!!window.HOUSE_WALK?.ajar);let[A]=X0.meshes;$a(A.material,"cut"),xe.add(A),Ct.push(A),De&&(window.CORNER=X0),Y0=pn.meadowDrifts(ct,A.material,{light:ge,local:o,camp:Je?.footprint});let[D]=Y0.meshes;xe.add(D),Ct.push(D),De&&Object.assign(window,{DRIFTS:Y0,FLOWERS:pn.flowersStanding}),await Promise.race([Xt(()=>import("./perches-KRYWSUOY.js"),"where the bees sit").then(B=>B.flowersFor(no,pn.flowersStanding(),Tt,At.t)).catch(B=>console.warn("no bee sits on the flowers",B)),new Promise(B=>setTimeout(B,1500))])}let z=await p;Je&&z&&(hr.add(Je.picnic),hr.add(Je.seat)),await Un(),hr.update(he),Zs.update(he),Z0.update(he);let M=(Gn&&!ze.has("fulldetail")?Ip(xe):[]).filter(A=>Wl(A,he.position,.5*ye.domElement.height*Math.abs(he.projectionMatrix.elements[5]))),k=Yu(Le,xe,he,{hides:Kr?.from(he.position)?(A,D)=>!D.userData.houseWarp&&Kr.hides(A):null,boxes:A=>kt.boxesNow(A)});try{await Pt.prepare(xe,he,k.now,Zu(ye,xe,Yr.light))}catch(A){console.warn("compileAsync",A)}Ae.compiled=performance.now();let T=[];if(zc(xe,A=>{!A.isDataTexture&&!A.isVideoTexture&&!A.isCubeTexture&&A.version&&A.image?.width&&A.image?.height&&A.image.complete!==!1&&T.push(A)}),await Ku(ye,T,A=>zt({type:"stage",stage:"warming",frac:.415+.15*A})),Ae.uploaded=performance.now(),Ae.programs=await Ju(ye,Un),Ae.bindings=performance.now(),!ze.has("capture")){let A=u.filter(D=>D.visible&&!D.isSkinnedMesh&&!D.geometry.userData.dynamic&&!Array.isArray(D.material)&&D.geometry.attributes.position?.count>=16e3);if(A.length){let D=B=>zt({type:"stage",stage:"warming",frac:.565+.185*B});await Ri(Le,ye,xe,new wn,A,"island",null,D).catch(B=>console.warn("island staging",B))}}Ae.staged=performance.now(),zt({type:"stage",stage:"warming",frac:.75}),document.hidden||await new Promise(A=>requestAnimationFrame(A));let H=performance.now();j1(),Ae.warm=[Math.round(performance.now()-H)],zt({type:"stage",stage:"warming",frac:.94});let P=Xu(ye.getContext());if(je.pending){let A=je.pending;await je.prepare(A,Un),je.pending=null;let D=hd(W=>go(W,nt,Pe,bt));if(await Pt.prepare(xe,he,[D]),xe.add(D),Ct.push(D),hr.add(D),ge&&(D.castShadow=!1,bo.push(D)),!A.castShadow){let W=xd(je);W&&(xe.add(W),bo.push(W))}let B=A.userData.lodPending;if(B&&Gn){A.userData.lodPending=null;for(let q of["near","far"])B[q]&&(B[q]=je.line.thin(B[q]));let W=ze.has("fulldetail")?null:B.fine?.map(({error:q,index:N})=>({error:q,index:je.line.thin(N)}));A.userData.lod={near:B.near,far:B.far,on:"near",...W&&{fine:W}},A.geometry.setIndex(B.near),Gn.add(A),W&&Q0?.add(A)}}await P,zt({type:"stage",stage:"warming",frac:1}),await Un(),Ae.warmed=performance.now(),kc(xe,ye,Zr),setTimeout(()=>kc(xe,ye,Zr),15e3),Ae.ready=performance.now(),setTimeout(()=>Qu(ye,[...k.later,no.sow()].filter(Boolean),A=>Pt.prepareOne(A,xe,he)).then(A=>{Ae.allPrograms=[A,performance.now()]},A=>console.warn("later shaders",A)).then(()=>M.length&&Ri(Le,ye,xe,new wn,M,"far off")).then(()=>Hd(ye,Mo?512:1024)).then(()=>Dd(ye,Mo?512:1024)).catch(A=>console.warn("the close tiles",A)).then(()=>{Ae.tiles=performance.now()}),250),!ze.has("capture")&&!navigator.connection?.saveData&&setTimeout(()=>{let A=document.querySelector("meta[name=rooms]")?.getAttribute("content");A&&!ze.has("src")&&document.head.append(Object.assign(document.createElement("link"),{rel:"modulepreload",href:A,fetchPriority:"low"}))},4e3),Je&&Je.layout&&g1("setCamp",Je.SEAT,Je.layout),uw(),Je&&z&&Xt(()=>import("./host-7WHCMVLU.js"),"the fishing seat").then(({createSeat:A})=>{ht=A({renderer:ye,camera:he,scene:xe,station:Je,sea:Bo,pano:So.panoTex,warm:D=>Pt.prepare(xe,he,D),lens:(D,B,W)=>{I1.hold=1-D,he.near=1.5+(W-1.5)*D,he.fov=fo.fov0+(B-fo.fov0)*D,cc()},onChange:D=>{no.setQuiet(D),D?$o.releaseMovement():$o.syncFromCamera()}}),De&&(window.FISHSEAT=ht),ht&&ze.get("fish")==="seat"&&ht.sit()}).catch(A=>console.warn("the fishing seat did not load",A)),Je&&De&&(window.STATION=Je);let R=(A,D)=>Math.round(Ae[D]-Ae[A]);console.info(`load: fetch ${R("t0","fetched")} ms, parse ${R("fetched","parsed")} ms, build ${R("parsed","visited")} ms, finish ${R("visited","ready")} ms (warm-up included)`),window.T_LOAD=Ae;let C=document.getElementById("loading");if(C.style.opacity=0,setTimeout(()=>C.remove(),700),zt({type:"ready"}),I3.ready(),ni.ready(),De&&ze.get("off")){let A=new Set(ze.get("off").split(","));if(A.has("post")&&G3(!1),A.has("mirror")&&(Ie.noMirror=!0),A.has("shadow")&&(ye.shadowMap.enabled=!1),A.has("meadow"))for(let{mesh:D}of zn)D.visible=!1;A.has("tree")&&xe.traverse(D=>{D.isMesh&&D.geometry.attributes._tree_id&&(D.visible=!1)}),A.has("water")&&Bo&&(Bo.visible=!1),console.info("off: "+[...A].join(", "))}if(Xt(()=>import("./fish-body-NRF3JP45.js"),"the fish").then(({fishGeometry:A})=>no.leap.setBody(A())).catch(A=>console.warn("the fish did not load; none leaps",A)),x){for(let A of x)kt.has(A.o)&&(A.corners=A.positions.slice());Ae.lightenPending=!0,Iv(x,{workerUrl:new URL("./simplify-worker.js?v="+Ho,import.meta.url).href,ratio:0,later:Qs.add,fine:{errors:Zv,moving:[je.mesh,je.pending]}}).then(A=>{Ae.mirrorFar=A;for(let D of x)D.o.userData.lod&&(G0.add(D.o,Zv.at(-1)),Qs.add(()=>R3.add(D.o))),D.corners&&(kt.levelsOf(D.o,D.corners),D.corners=null);console.info("mirror levels (desktop): "+A.map(D=>`${D[0]} ${D[1]} -> ${D[2]}`).join("; ")+` in ${A[0]?A[0][3]:0} ms`)},A=>console.warn("mirror levels failed; the mirror keeps every triangle",A)).then(()=>{let A=F0(Ks(xe,d1,D=>!S(D)||g.some(B=>B.o===D)).filter(D=>D.geometry.attributes.position.array));return v1([...g,...A].map(D=>({...D,attributes:[]})),{errors:Wv,workerUrl:new URL("./simplify-worker.js?v="+Ho,import.meta.url).href,each:D=>{kt.has(D.o)&&kt.levelsOf(D.o,D.positions),D.o.userData.lod.fine&&G0.add(D.o)}})}).then(A=>{Ae.lake=A,console.info("the lake's levels (desktop): "+A.map(D=>D.join(" ")).join("; ")+` in ${A.ms} ms`)},A=>console.warn("no levels for the lake; it keeps every triangle",A)).finally(()=>{Ae.lightenPending=!1})}let L=()=>{if(!Xs)return;let A=Ks(xe,1500,D=>w(D)||Xs.some(B=>B.o===D)).filter(D=>D.geometry.attributes.position.array);v1([...Xs,...h1(A)],{workerUrl:new URL("./simplify-worker.js?v="+Ho,import.meta.url).href,each:D=>{D.o.userData.lod.fine&&Qs.add(()=>Q0.add(D.o)),kt.has(D.o)&&kt.levelsOf(D.o,D.positions)}}).then(D=>{Ae.eyeLevels=D,console.info("eye levels (phone): "+D.map(B=>B.join(" ")).join("; ")+` in ${D.ms} ms`)},D=>console.warn("no eye levels; the near ones stay",D))};if(dn?.length||L(),dn&&dn.length){Ae.lightenPending=!0;let A=(je.mesh||je.pending)&&(je.mesh||je.pending).geometry;qv(dn,v,{workerUrl:new URL("./simplify-worker.js?v="+Ho,import.meta.url).href,far:{ratio:.04,error:.4},keep:new Set([A])}).then(D=>{Ae.lightened=D;for(let B of dn)B.userData.lod&&(Qs.add(()=>Gn.add(B)),kt.levelsOf(B));console.info("lightened (phone): "+D.map(B=>`${B[0]} ${B[1]} -> ${B[2]} near / ${B[3]} far tris`).join("; ")+` in ${D[0]?D[0][4]:0} ms`)},D=>{console.warn("lightening failed; the phone keeps every triangle",D),va(xe,new Set([(je.mesh||je.pending)&&(je.mesh||je.pending).geometry]))}).finally(()=>{Ae.lightenPending=!1,Ae.lighten=performance.now(),L()})}if(Vo.readyAt||(Vo.readyAt=performance.now()),ge){let A=new Nt,D=new _e,B=new yn;je.seen=()=>{let W=je.mesh;return!W||W.castShadow||!W.visible?!!W&&W.castShadow:(W.geometry.boundingSphere||W.geometry.computeBoundingSphere(),B.copy(W.geometry.boundingSphere).applyMatrix4(W.matrixWorld),B.radius+=1,D.multiplyMatrices(he.projectionMatrix,he.matrixWorldInverse),A.setFromProjectionMatrix(D),A.intersectsSphere(B))}}ze.get("tier")==="phone"&&jo.wholeLadder()})()},e=>{Bi(E1),console.error("island_world.glb failed to parse",e),qn("The island could not load.")});var q3=!0,Pt=rv({renderer:ye,samples:De&&+ze.get("msaa")||(ge&&!O1?4:2),halfKuwahara:!1});x3=!0;ju(Pt.target);no.overPost({renderer:ye,post:Pt});De&&(window.POST=Pt);var I3=Yh({renderer:ye,scene:xe,extraTextures:Zr,build:Ho,overlay:ze.has("stats"),tier:()=>({memory:ge,touch:document.body.classList.contains("touch"),applied:Vo.applied,ladderOn:Vo.on}),load:()=>Ae,targets:()=>{let e=ye.domElement,t=[{name:"canvas",w:e.width,h:e.height,bpp:8}];if(t.push(...Pt.targets()),Bo){let n=Bo.getRenderTarget();t.push({name:"mirror",w:n.width,h:n.height,bpp:8})}return Yr.light&&Yr.light.shadow.map&&t.push({name:"shadow",w:Yr.light.shadow.mapSize.x,h:Yr.light.shadow.mapSize.y,bpp:8}),ei.cache&&t.push({name:"shadow cache",w:ei.cache.width,h:ei.cache.height,bpp:8}),t}});matchMedia("(prefers-reduced-motion: reduce)").matches&&(At.on=!1);E3();function G3(e){q3=e}var{SUN:Yr,placeSun:Rw,setLiveLight:U3,updateShadowMapSize:Lw,updateShadowUniforms:Hw}=gv({scene:xe,oilSun:nt,plasterLive:bt,visibleSunOn:F1,shadow:Pe,knobs:Ie}),ei=Vf({renderer:ye,light:Yr.light,knobs:Ie,on:Pe.on,near:Pe.near});De&&(window.SHADOW_CACHE=ei);{let e=ye.shadowMap,t=e.render,n=Ft,o=new ke,r=n.uBranch.value.map(()=>new ke);e.render=function(...s){if(!(ge&&Ie.shadowHold&&Ie.shadowEveryFrame!==!0)||!this.autoUpdate&&!this.needsUpdate)return t.apply(this,s);let a=n.uFlutter.value,i=[Qe.heave.value,Qe.roll.value,Qe.pitch.value];o.copy(n.uTrunk.value),n.uTrunk.value.set(0,0),n.uBranch.value.forEach((m,u)=>{r[u].copy(m),m.set(0,0)}),n.uFlutter.value=0,Qe.heave.value=Qe.roll.value=Qe.pitch.value=0;try{return t.apply(this,s)}finally{n.uTrunk.value.copy(o),n.uBranch.value.forEach((m,u)=>m.copy(r[u])),n.uFlutter.value=a,[Qe.heave.value,Qe.roll.value,Qe.pitch.value]=i}}}if(De){let{installDevPanel:e}=await import("./dev-panel-STLPR57B.js");await e({Vector3:X,MathUtils:_o,camera:he,FLY:fo,setCamMode:M3,restoreHero:U1,LOOKAT:G1,HOME_DROP:w3,postMat:Pt.material,Wind:ti,WIND:At,placeSun:Rw,HORIZON:I1,applyHorizon:cc,COLLIDE:Lo,groundY:ct,windowVariants:h0,TERRAIN_PROFILE:Za,setPainterly:G3,setLiveLight:U3,VISIBLE_SUN:ri,BUILD:Ho})}var Bw=document.getElementById("fps"),b1=0,S1=performance.now(),jr=performance.now(),$r=0,Ys=0,ja=Mo;for(let e of["pointerdown","pointermove","touchstart","keydown","wheel"])addEventListener(e,()=>{jr=performance.now()},{passive:!0});var t3=0,$0=performance.now(),M1=new X;function V3(){if(!Ge.door||Ge.state==="ready"||Ge.pending||ze.has("nohouse"))return;he.getWorldDirection(M1);let e=!1;for(let t of Ge.doors){let n=t.x-he.position.x,o=t.z-he.position.z,r=Math.hypot(n,o);r>30||Math.abs(he.position.y-t.y)>3||(Ge.state==="idle"&&r<20&&Ge.prefetch(),r<4.5&&n*M1.x+o*M1.z>.35*r&&(e=!0))}Ge.byDoor=e,e?Zo().show(Ge.state==="failed"?"try again":$f.in,()=>{fo.on||M3("fly"),$o.releaseMovement(),Ge.pending=!0,Zo().show("0%",null),Ge.state==="failed"&&(Ge.state="idle"),Ge.load()}):Zo().hide()}var j0=ed(ye.getContext()),o3={position:new X,rotation:new Mt,projection:new _e,w:0,h:0,remember(){this.position.copy(he.position),this.rotation.copy(he.quaternion),this.projection.copy(he.projectionMatrix),this.w=ye.domElement.width,this.h=ye.domElement.height},unchanged(){return this.w===ye.domElement.width&&this.h===ye.domElement.height&&this.position.distanceToSquared(he.position)<1e-8&&1-Math.abs(this.rotation.dot(he.quaternion))<1e-10&&this.projection.equals(he.projectionMatrix)}};ye.setAnimationLoop(td(e=>{if(!Ae.ready)return;let t=window.SCROLL;if(t?.busy&&(jr=performance.now(),t.inside)){Ys=$r=0,$0=jr,t.frame(e);return}let n=j0.ready(),o=performance.now(),r=Ge.pending&&Ge.state==="loading";if(r&&(Zo().show(Math.min(99,Math.round(100*Ge.progress))+"%",null),(!n||!jo.resizePending)&&o3.unchanged()&&(j0.slow||Ge.view?.covered(he)))){Ys=$r=0,$0=o;return}($o.active()||ht&&ht.moving)&&(jr=o);let s=!(ht&&ht.busy)&&!hn?.busy&&!nc?.day.on&&o-jr>(ja?2e4:2e3),a=Ie.dragFps!==!1&&o-jr<400,m=s&&window.HOUSE_WALK?.cat?.inAction()?ja?1e3/30:1e3/60:ja?1e3/20:1e3/30,u=r?1e3/12:s?m:ja&&!a?1e3/30:0;if(De&&(window.__rest={idle:s,minInterval:u,sinceInput:Math.round(o-jr),touch:ja}),e>0||(e=o),u||($r=0),u){if(e<$r-4)return;$r=e-$r>u?e+u:$r+u}let h=performance.now(),c=Ys?e-Ys:h-$0;Ys=e;let d=c/1e3,l=Math.min(d,s?1/15:1/30),f=Math.min(d,.1);Vo.on&&Vo.readyAt&&h-Vo.readyAt>3e3&&!s&&!r&&jo.tierStep(c,h,ja?40:20),Vo.readyAt&&I3.frame(c),$0=h,At.on&&(t3+=l,ti.step(l),Tt.step(l),Ft.step(l),je.step(l)),At.t.value=t3,So.update(f),no.parts.flock.others=tt.state!=="free"||!!hn?.busy,no.update(f),oc?.update(f),n&&$3(),ht&&ht.busy?ht.tick(f):(fo.on?z3(f):k3(f),V3(),tt.tick(f)),hn?.tick(f),nc?.tick(f,tt.place?tt.state:"free"),tc.update(he.position,h/1e3),h-S1>=500&&(Bw.textContent=`${Math.round(b1*1e3/(h-S1))} fps \xB7 wind ${ti.U.toFixed(1)} m/s`,b1=0,S1=h),!fo.on&&!(ht&&ht.busy)&&(q1.update(),_3(null)),ht&&ht.near(he.position),pw(),n&&(b1++,j1(e),t?.busy&&t.after(l),Ge.state==="loading"||Ge.state==="idle"&&Ge.byDoor?(o3.remember(),j0.submitted()):j0.clear())}));var K0=!0,n3=-1,r3=0,D1=0;function $3(){jo.resizeForFrame()&&(he.aspect=innerWidth/innerHeight,fo.fov0=S3(he.aspect),ht?.busy||(he.fov=fo.fov0),cc(),tt.refit())}function j1(e=performance.now()){jo.resizePending&&$3(),window.HOUSE_WALK?.cat?.advance(e),D1++,Qs.look(he);let t=.5*ye.domElement.height*Math.abs(he.projectionMatrix.elements[5]),n=Qa.update(Math.hypot(he.position.x-Ft.cx,he.position.z-Ft.cz),t);if(Qa.main(),ge){let a=Gn.update(he),i=performance.now();(Ie.shadowHold&&Ie.shadowEveryFrame!==!0?a||ei.stats.away||Math.abs(n-n3)>.05||i-r3>4e3:Ie.shadowEveryFrame!==!1||(D1&1)===1)&&(K0=!0,n3=n,r3=i),ye.shadowMap.autoUpdate=!1,ye.shadowMap.needsUpdate=K0,K0=!1}hr.update(he)&&(K0=!0),Ie.eyeLevel!==!1&&(R3||Q0)?.eye(he,t,Ie.eyePx),Zs.update(he),Z0.update(he),Ie.insectSight!==!1?no.insects.look(he):no.insects.show(),X0?.update(he,t),Y0?.update(he,t),$n&&($n.swell.want=tt.place?.swell&&(tt.state==="seated"||tt.state==="in")?1:0),$n&&$n.updateCamera(he,vr.level,ht?.busy,ht&&Je.SEAT),Lw(),Hw(),Hp(At.t.value),rc.value=Ie.lodOff?0:1,Ie.mirrorKeep!==void 0&&($1.value=Ie.mirrorKeep),_c(he,1,rc.value>=.5,Ie.lodRangeOff),Ka?.update(he,ye);let o=window.HOUSE_WALK,r=(o?o.byClosedWall:Ge.byDoor)&&Ie.doorView!==!1&&Ge.view,s=Ie.roomView!==!1&&o?.windows;try{let a=Ie.sightLines===!1?null:A1;r&&r.begin(he,Bo,zn,a),s&&s.begin(he,o.doors,ye.shadowMap,Ct,Bo,zn,Ie.roomInMirror?null:bo,Ie.roomRanges!==!1,a,Ge.view,Ie.storeys!==!1?o.storeys:null),Ie.turfCut!==!1&&Ka?.cut(g3(he)),q3?Pt.render(xe,he,Ie):ye.render(xe,he)}finally{sw(),s&&s.end(),r&&r.end()}}window.RENDER_ONCE=j1;De&&(window.BODIES=kt);window.STEP=e=>{fo.on?z3(e):k3(e),V3()};window.HOUSE=Ge;a3();
