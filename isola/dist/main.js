import{a as Jo,b as t1,c as o1,d as n1,e as r1,f as a1,i as i1,j as b1}from"./chunk-LB7RV576.js";import{a as _i,b as ul,c as s1}from"./chunk-U3BZ5WVI.js";import{a as gi}from"./chunk-EPTKEVQR.js";import"./chunk-W7XQOXV5.js";import{a as al,b as Vn,c as Sf}from"./chunk-W2QW5VA4.js";import{a as dt,b as $n,c as _f,d as Ef,e as Mf}from"./chunk-FHT5FSEO.js";import{a as Xf}from"./chunk-2XYARAY5.js";import{a as wf,c as bf,d as e1,e as x1,g as w1}from"./chunk-Z7KRF7PH.js";import{A as g1,B as zi,D as y1,a as Af,b as to,f as l1,h as c1,i as f1,k as u1,n as m1,o as d1,s as Mn,t as en,u as Ei,v as p1,w as h1,x as v1,y as ki}from"./chunk-LRIZQ3Y2.js";import{b as K1,c as X1}from"./chunk-AAEIPFEF.js";import{a as sl}from"./chunk-7BJK746O.js";import{e as Uf,f as nt,g as Vf,h as $f,i as wi,j as jf,k as Kf}from"./chunk-NXZV3RCW.js";import{a as uf,b as mf,c as df,d as pf,e as hf,f as vf,g as xf,h as gf,i as yf,j as Er,k as Mr,l as fa,m as Nf,n as Wf,o as Of,p as Ff,q as If,r as qf,s as yi,v as Gf,x as Qf,y as Jf,z as fl}from"./chunk-WRILDNS2.js";import{A as T1,B as R1,C as hl,D as A1,E as D1,F as B1,G as Bi,J as H1,N as N1,O as W1,P as O1,R as P1,T as Lr,U as j1,V as gl,W as Ni,X as yl,a as st,b as Df,c as Bf,d as En,e as kr,f as zr,g as bi,i as Si,j as Mi,k as S1,l as _1,m as Li,n as Ti,o as E1,p as Ri,q as tn,r as ml,s as M1,t as dl,u as Ai,v as Di,w as k1,x as z1,y as pl,z as L1}from"./chunk-KQBBQUPM.js";import{a as So,c as mi}from"./chunk-GCIA4PMW.js";import{a as Qo,b as vi}from"./chunk-VEGBX3Z5.js";import{b as C1,d as F1,f as Hi,g as I1,h as q1,i as vl,j as xl,k as G1,l as U1,m as V1,n as $1}from"./chunk-S4TO55OX.js";import{a as kf,b as zf,c as _r,d as ca,e as Lf,f as xi,g as Tf,h as Rf,i as il,j as _o,k as Mt,l as Hf,m as Oo}from"./chunk-E74CXJV2.js";import{a as lt,b as _n,c as jn,d as ll,e as Pf,f as Cf,g as Yf,h as Zf,i as cl}from"./chunk-WQDIO3SR.js";import{i as hi}from"./chunk-JGX6IF5S.js";import{b as Sn,c as br,e as Et,f as Sr,g as di,h as pi}from"./chunk-Y5GF4VMM.js";import{a as Ae}from"./chunk-ML3HZVJS.js";import{$ as U0,$a as la,$b as ff,Aa as Kt,B as jt,Ca as Xt,D as yr,Da as sa,E as No,Ea as be,F as F0,Fa as $0,G as ii,Ga as mt,H as Wo,Ha as je,I as Yo,Ia as De,J as I0,K as q0,Ka as j0,La as yt,Ma as K0,Na as ci,Oa as X0,Pa as Ot,Q as G0,Qa as yo,Ra as Y0,Rb as af,Ta as Z0,Tb as sf,Ua as fi,Va as ui,Wa as Un,Wb as lf,Xa as Q0,Ya as J0,Yb as cf,Za as wo,_ as si,_a as ef,aa as xo,c as A0,db as bo,e as D0,fa as li,fb as tf,g as it,ga as ia,h as B0,i as H0,ia as lo,ja as ke,l as N0,oa as et,ob as of,p as W0,pa as Zo,r as O0,ra as Bt,rb as nf,sa as K,ta as Qe,u as P0,ua as go,v as C0,va as V0,w as ai,wa as Le,wb as rf,y as vo,ya as wr}from"./chunk-JSTL4IB7.js";import"./chunk-WOT6VMZA.js";var{sin:Tr,cos:ua,abs:hv,PI:Y1}=Math,ma={x:1.466,y:2.511,z:-8.026,pitch:.36},wl={x:[3.966,5.366],old:(e,t,o)=>(e>3.92&&e<4.01||e>5.32&&e<5.41)&&t>.64&&t<.87&&o>-8.09&&o<-7.8};function Z1(){let e=mi({lod:!0}),t=5260085,o=8743241;function n(a,s,d,y,u,c,f,l=0){let m=[];for(let p of[-1,1])for(let _ of[-1,1])for(let x of[-1,1]){let g=_*u*.5,v=x*c*.5;m.push(So(a+p*y*.5,s+g*ua(l)-v*Tr(l),d+v*ua(l)+g*Tr(l)))}function w(p,_,x,g,v){let b=e.point(m[p],f,v),S=e.point(m[_],f,v);e.face(b,S,e.point(m[x],f,v),e.point(m[g],f,v))}w(0,2,4,6,1),w(1,5,3,7,.68),w(0,1,2,3,.61),w(4,6,5,7,.84),w(2,3,6,7,1.23),w(0,4,1,5,.45)}let r=[8685940,8292471,8555900,7898229,8884603];for(let a of uf)for(let s of[-1,1]){let d=a+s*mf,y=xf(d);for(let u=0;u<5;u++){let[c,f]=gf(d,u),l=y+c,m=pf+f-c;n(d+(u-2)*df,l+m*.5,hf+.0305,.097,m,.061,r[(u+(s===1?2:0))%5])}for(let u of vf){let c=y+u;n(d,c,-7.901,.5,.079,.039,7633766),n(d,c+.038,-7.926,.5,.009,.009,10921346),n(d-s*.117,c,-7.926,.31,.028,.011,t),e.tube(So(d-s*.267,c-.038,-7.92),So(d-s*.267,c+.038,-7.92),.014,.014,t,7);for(let f of[0,.19])e.blob(d-s*f,c,-7.935,.01,.01,.005,10059869,0,4)}}let i=ma.x;for(let a of[-1,1]){let s=i+.643*a;n(s,2.33,-7.837,.063,.394,.081,6902584),n(s,2.449,-8.046,.058,.062,.47,8020550,-ma.pitch),n(s,2.321,-8.036,.064,.063,.428,o,.56)}for(let a=0;a<10;a++){let s=i+(a-4.5)*.165,d=.011*ua(a*1.35)-.016*Tr(a*Y1/9);n(s,ma.y+d*.4,ma.z,.163,.044,.598+.016*Tr(a*3),[8744275,9599835,9008734][a%3],-ma.pitch)}n(i,2.373,-8.289,1.683,.079,.054,7757896),n(i,2.417,-8.302,1.695,.019,.058,10127725);for(let a of wl.x){n(a,.706,-7.806,.062,.3,.052,6046258),n(a,.836,-7.964,.056,.04,.3,6703670);let s=7,d=.021,y=[];for(let u=0;u<=s;u++){let c=u/s*Y1/2,f=.232,l=.594+f*Tr(c),m=-7.826-.25*(1-ua(c)),w=So(0,.25*Tr(c),f*ua(c)).normalize(),p=.019+.007*hv(2*u/s-1);y.push([-1,1].map(_=>[-1,1].map(x=>So(a+x*d,l+_*p*w.y,m+_*p*w.z))))}for(let u=0;u<s;u++){let[c,f]=[y[u],y[u+1]],l=6440757,m=.62+.4*u/s,w=(p,_,x,g,v)=>e.face(e.point(p,l,v),e.point(_,l,v),e.point(x,l,v),e.point(g,l,v));w(c[0][0],c[0][1],f[0][0],f[0][1],1.25-m*.5),w(c[1][1],c[1][0],f[1][1],f[1][0],m),w(c[0][1],c[1][1],f[0][1],f[1][1],.88),w(c[1][0],c[0][0],f[1][0],f[0][0],.88)}}return e.finish("Weathered shutters and rain board")}var vv=`
varying highp vec4 vCloth; varying highp vec4 vSewn; varying vec3 vFold, vAcross, vDown;
float wHash(vec2 p) { p = fract(p * vec2(.1031, .1030)); p += dot(p, p.yx + 33.33); return fract((p.x + p.y) * p.x); }
float wNoise(vec2 p) { vec2 i = floor(p), u = fract(p); u = u * u * (3. - 2. * u); return mix(mix(wHash(i), wHash(i + vec2(1., 0.)), u.x), mix(wHash(i + vec2(0., 1.)), wHash(i + 1.), u.x), u.y); }
float wBand(float v, float at, float half_, float px) { return clamp((half_ - abs(v - at)) / max(px, .0002) + .5, 0., 1.) * min(1., 2. * half_ / max(px, .0002)); }
${bf}
bool wIs(float n) { return abs(vCloth.w - n) < .5; }
vec3 washed(vec4 q, vec4 sewn) {
  if (q.w < 1.5) return linePosts(vec3(.325, .250, .130), q.xyz);
  float own = floor(q.w + .5); vec2 p = q.xy; float hem = sewn.x, seam = sewn.y, neck = sewn.z, px = max(length(fwidth(p)) * .7, .00005);
  bool towel = own < 2.5 || own > 7.5, shirt = own > 2.5 && own < 3.5 || own > 5.5 && own < 7.5, red = own > 5.5 && own < 6.5, yellow = own < 2.5;
  float wash = wNoise(p * 5.5 + own * 7.) * .65 + wNoise(p * 13. + own) * .35 - .5, fine = 1. - smoothstep(.0009, .0034, px);
  vec3 linen = .725 * mix(vec3(1.000, .995, .975), vec3(1.030, 1.000, .930), smoothstep(.30, .80, .62 + .5 * wash)), k = yellow ? vec3(.840, .570, .100) : red ? vec3(.650, .212, .172) : linen;
  k *= 1. + (yellow || red ? .12 : .04) * wash;

  vec3 blue = vec3(.62, .76, .90); float worn = .62 + .5 * wNoise(p * vec2(9., 21.) + own) - .2 * wNoise(p * 3.);
  if (own > 4.5 && own < 5.5) {
    k = mix(k, k * blue, max(wBand(hem, .066, .0085, px), .8 * wBand(hem, .084, .0022, px)) * min(1., .35 + .8 * worn));

    vec2 m = abs(p - vec2(.985, .865)) - vec2(.066, .060); float in_ = max(m.x, m.y) + .0030 * (wNoise(p * 60.) - .5), on = smoothstep(px, -px, in_), row = max(m.x, m.y) + .009, dash = smoothstep(.34, .42, fract((abs(m.x) < abs(m.y) ? p.x : p.y) / .0210));
    vec2 q2 = abs(fract((p + p.yx * vec2(.05, -.05)) / .0300) - .5); float far = 1. - smoothstep(.006, .014, px), check = .5 * (smoothstep(.22, .28, q2.x) + smoothstep(.22, .28, q2.y));
    k = mix(k, linen * mix(vec3(.72, .80, .88), mix(vec3(.96, .95, .92), vec3(.44, .56, .72), check), far), on * .92); k *= 1. - .22 * exp(-pow(in_ / max(.0016, px), 2.)); k = mix(k, vec3(.13, .19, .33), on * dash * wBand(row, 0., .0020, px) * .9 * (1. - smoothstep(.003, .009, px)));
  }
  if (own > 3.5 && own < 4.5) { float b = wBand(hem, .046, .0022, px); k = mix(k, k * vec3(.86, .50, .42), b * .55 * worn); }
  if (own > 7.5) { float e = min(p.y, .90 - p.y), b = max(max(wBand(e, .100, .013, px), wBand(e, .140, .0045, px)), wBand(e, .060, .0045, px)); k = mix(k, k * vec3(.60, .76, .92), b * .72 * worn); }
  if (yellow) { float e = .92 - p.y, b = max(wBand(e, .085, .012, px), wBand(e, .115, .0035, px)); k = mix(k, vec3(.80, .74, .58), b * .52 * worn); }

  float warp_ = wNoise(vec2(p.x * 860., p.y * 7. + own)), weft = wNoise(vec2(p.x * 7. + own, p.y * 860.)), loops = wNoise(p * 420.);
  k *= 1. + fine * (towel ? .22 * (loops - .5) : .075 * (warp_ - .5) + .075 * (weft - .5));
  k *= 1. + (1. - smoothstep(.00022, .00050, px)) * .09 * sin(p.x * 5400.) * sin(p.y * 5400.);

  float wide = shirt ? .016 : .022, in_ = 1. - smoothstep(wide - .5 * px - .0004, wide + .5 * px + .0004, hem), valley = exp(-pow((hem - wide - .0012) / max(.0016, px * .7), 2.)), few = min(1., .0022 / px + .08), run_ = p.x + p.y;
  k *= 1. - .035 * in_ - .20 * valley * few; k *= 1. - wBand(hem, wide - .0035, .00065, px) * (1. - smoothstep(.0008, .0022, px)) * mix(.34, -.06, smoothstep(.10, .22, abs(fract(run_ / .0062) - .5)));
  k *= 1. - .05 * in_ * fine * (wNoise(vec2(run_ * 85., own)) - .35);
  if (shirt) {
    k *= 1. - .22 * exp(-pow((seam - .001) / max(.0018, px * .7), 2.)) * few;
    float rib = 1. - smoothstep(.017 - .5 * px, .017 + .5 * px, neck); k *= 1. - rib * (.045 + .10 * fine * smoothstep(.2, .8, abs(fract(p.x / .0042) - .5) * 2.)); k *= 1. - .22 * exp(-pow((neck - .0185) / max(.0015, px * .7), 2.)) * few;
    if (own > 6.5 && sewn.w < .5) {
      float m = p.x - .33 - .006 * sin(p.y * 6.5 + .6), strip = abs(m) - .015; k *= 1. - .075 * exp(-pow(strip / max(.0013, px * .7), 2.)) * few; float by = (fract((p.y - .13) / .092) - .5) * .092, on = step(.10, p.y) * step(p.y, .70), r = length(vec2(m, by)), disc = smoothstep(px * .6 + .0002, -px * .6, r - .0052) * on; k = mix(k, vec3(.60, .57, .50), disc * .5); k *= 1. - .15 * on * smoothstep(.004, 0., abs(length(vec2(m - .0008, by - .0012)) - .0058)) * (1. - disc) * (1. - smoothstep(.001, .004, px));
      vec2 w = abs(p - vec2(.455, .255)) - vec2(.050, .056); float pocket = max(w.x, w.y); k *= 1. - .07 * exp(-pow(pocket / max(.0013, px * .7), 2.)) * few * step(-.05, w.y); }
    if (own > 6.5 && own < 7.5 && neck > 1.5 && neck < 2.5) {
      float join_ = exp(-pow((hem - .055) / max(.0016, px * .7), 2.)), row = wBand(hem, .049, .00065, px) * (1. - smoothstep(.0008, .0022, px)); k *= 1. + .03 * step(hem, .055) - .20 * join_ * few - .22 * row * smoothstep(.10, .22, abs(fract(run_ / .0062) - .5)); }
    if (red) { float waist = p.y - .40 - .010 * sin(p.x * 21.), band = wBand(waist, 0., .011, px); k *= 1. - .10 * band; k *= 1. - .16 * exp(-pow((abs(waist) - .011) / max(.0014, px * .7), 2.)) * few; k *= 1. - .14 * smoothstep(.012, .02, waist) * exp(-waist / .055) * smoothstep(.35, .9, wNoise(vec2(p.x * 95., p.y * 4.))); }
  }
  return clamp(k, 0., 1.);
}
`,xv="-.04, .58",gv=".85",yv=".34",wv=".6",Q1=".34",bv=1,Sv=25*5e-4,_v=`
uniform float uWashNight, uWashGold;

vec3 wHeld() { return wIs(2.) ? vec3(.040, .430, .92) : wIs(3.) ? vec3(.030, .570, .70) : wIs(4.) ? vec3(.025, .545, .50) : wIs(5.) ? vec3(.074, 1.115, 1.08) : wIs(6.) ? vec3(.030, .370, .90) : wIs(7.) ? vec3(.030, .630, .74) : vec3(.055, .285, .90); }
float wWide() { return wIs(2.) ? .47 : wIs(3.) ? .62 : wIs(4.) ? .57 : wIs(5.) ? 1.18 : wIs(6.) ? .40 : wIs(7.) ? .66 : .415; }
vec3 washingLight(vec3 col, vec3 n, vec3 look, vec3 sun, float lit) {
  if (vCloth.w > 1.5) lit = mix(lit, 1., uWashNight);

  float face = vSewn.w > .5 ? 1. : -1.; n = normalize(n);
  if (vCloth.w > 1.5) { vec3 T = vAcross - n * dot(n, vAcross); T *= inversesqrt(max(dot(T, T), 1e-8)); vec3 B = vDown - n * dot(n, vDown) - T * dot(T, vDown); B *= inversesqrt(max(dot(B, B), 1e-8));
    n = normalize(n + face * ${1.27*bv} * (vFold.x * T + vFold.y * B)); }
  float f = smoothstep(-.12, .8, dot(n, sun)) * lit; if (vCloth.w < 1.5) return col * (.80 + .28 * f) * mix(.86, 1., smoothstep(0., .85, f));
  vec2 p = vCloth.xy; vec3 along = vec3(.97815, 0., .20791); if (!gl_FrontFacing) n = -n; float px = length(fwidth(p)), dyed = wIs(2.) || wIs(6.) ? 1. : 0., facing = dot(n, sun), side = sign(dot(sun, along));


  float own = vCloth.w; vec3 held = wHeld(); float h = held.z, hem = vSewn.x; vec3 toEye = n; if (dot(toEye, look) > 0.) toEye = -toEye;
  float turn = dot(toEye, along) * side, plane = smoothstep(-.4, .4, turn), fa = dot(toEye, sun);
  float shade = (1. - smoothstep(${xv}, fa)) * ${gv}, deep = (1. - smoothstep(-.16, .34, fa)) * smoothstep(-.70, -.10, fa) * ${yv};

  float stood = vFold.z * face * ${(127*Sv).toFixed(4)}, hollow = smoothstep(.06, .62, -stood), crest = smoothstep(.05, .40, stood); shade = max(shade, hollow * ${Q1} * mix(1., .38, dyed));
  vec3 high = mix(vec3(1.205, 1.160, 1.095), vec3(1.15, 1.14, 1.08), dyed), low = mix(vec3(.605, .630, .880), vec3(.72, .63, .60), dyed), core = mix(vec3(.330, .320, .495), vec3(.50, .40, .42), dyed);

  float moonward = 1. - smoothstep(.0, .055, side > 0. ? wWide() - p.x : p.x); vec3 moon = mix(vec3(1.62, .93, .84), wIs(6.) ? vec3(1.62, 1.00, 1.02) : vec3(1.22, .84, 1.60), dyed) * (1. + .20 * moonward);
  high = mix(high, moon, uWashNight); low = mix(low, moon * vec3(.70, .76, .86), uWashNight); core = mix(core, moon * vec3(.43, .50, .62), uWashNight);
  vec3 c = col * mix(mix(high, low, shade * mix(1., .9, dyed)), core, deep);
  c *= mix(vec3(.80, .84, .96), vec3(1.), lit) * (1. + .07 * crest * ${Q1});
  float foot_ = smoothstep(.70, 1., p.y / h); c *= mix(vec3(1.), vec3(.97, 1.02, .90), foot_ * (.35 + .65 * shade) * (1. - dyed));

  float through = mix(smoothstep(.02, .62, -fa), smoothstep(-.10, 1., -fa), ${wv}) * lit * (1. - .45 * (1. - smoothstep(.0175, .0205, hem))) * (wIs(3.) || wIs(6.) || wIs(7.) ? .72 : wIs(2.) || wIs(8.) ? .80 : 1.) * (.50 + .30 * smoothstep(.45, 1., p.y / h) + .16 * smoothstep(.10, .45, abs(n.y)));
  c *= mix(vec3(1.), mix(vec3(1.72, 1.58, 1.34), vec3(1.60, 1.66, 1.12), foot_ * .7) * mix(1., .80, shade) * mix(.80, 1., plane), through * (1. - uWashNight));

  c *= mix(vec3(1.), own < 2.5 ? vec3(.92, .90, 1.10) : dyed > .5 ? vec3(.70, .92, 1.55) : mix(vec3(.76, .80, 1.42), vec3(.80, .875, 1.42), plane), uWashGold);
  return c;
}
`;function J1(e){let t=e.onBeforeCompile,o=e.customProgramCacheKey?.bind(e);return e.onBeforeCompile=(n,r)=>{t?.call(e,n,r),n.uniforms.uWashNight=Et,n.uniforms.uWashGold=pi,n.vertexShader=`attribute vec4 aCloth, aSewn; attribute vec3 aFold, aAcross, aDown; varying highp vec4 vCloth; varying highp vec4 vSewn; varying vec3 vFold, vAcross, vDown; 
`+n.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vCloth = vec4(aCloth.w < 1.5 ? (modelMatrix * vec4(position, 1.)).xyz : vec3(aCloth.xy * ${1e-4}, length(normal) - 1.), aCloth.w); vSewn = vec4(aSewn.xyz * ${1e-4}, aSewn.w); vFold = aFold; vAcross = aAcross; vDown = aDown;
 if (dot(transformedNormal, transformedNormal) < 1e-8) transformedNormal = vec3(0., 1., 0.);
 if (aCloth.w < 1.5 && vCloth.y < 1.17) { transformed.y -= .12 / length(modelMatrix[1].xyz); vCloth.y -= .12; }`),n.fragmentShader=vv+_v+n.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
 diffuseColor.rgb = washed(vCloth, vSewn);`)},e.customProgramCacheKey=()=>(o?o():"")+"-washing-cut",e}var{sin:Kn,cos:Rr,PI:nu,min:ru,max:au,asin:Ev}=Math,bl=nu*2,Mv=(e,t,o)=>{let n=ru(1,au(0,(o-e)/(t-e)));return n*n*(3-2*n)},Xn={head:.046,crotch:.0066,foot:-.07,r:.0086,nip:.0032},eu=(e,t,o)=>[dt.mid[0]+e*dt.along[0]+(t+dt.off)*dt.across[0],o+$n(e),dt.mid[1]+e*dt.along[1]+(t+dt.off)*dt.across[1]],tu=0,ou=1,kv=2,zv=3;function Lv(){let e=hi(),t=Xn.r,o=a=>{let s=a?13:6;_f.forEach(([u,c,f],l)=>{e.id=l;let m=1+.05*Kn(l*5.1),w=Rr(c),p=Kn(c),_=Rr(f),x=Kn(f);e.shift=([b,S,E])=>{let k=b*w-E*p,z=b*p+E*w;return eu(u+k,S*_-z*x,S*x+z*_+$n(u)-$n(u+k))};let g=Xn.head*m,v=a?[[g,1e-4],[g-6e-4,.004],[g-.0024,.0073],[g-.0054,.0094],[g-.0086,.0098],[g-.0118,.0088],[g-.0142,.007],[g-.0162,.0064],[g-.0184,.0067],[g-.022,.008],[.019,t],[.015,t],[Xn.crotch,t]]:[[g,1e-4],[g-.004,.0088],[g-.01,.0096],[g-.016,.0064],[Xn.crotch,t]];e.net(v.length-1,s,(b,S,E,k)=>{let[z,h]=v[k],M=b*bl;e.put([h*Rr(M),h*Kn(M),z],b,z,tu)}),a&&e.net(3,s,(b,S,E,k)=>{let z=b*bl,h=t+[2e-4,.001,.001,2e-4][k];e.put([h*Rr(z),h*Kn(z),[.0108,.011,.0182,.0184][k]],b,k/3,kv)});for(let b of[-1,1]){let S=a?[0,.1,.3,.55,.78,.92,.975,1]:[0,.5,1],E=(k,z)=>{let h=Xn.crotch+(Xn.foot*m-Xn.crotch)*k,M=t*(1-.1*k)*(k>.9?Math.sqrt(au(.1,1-((k-.9)/.108)**2)):1),L=.004+.003*Mv(.55,1,k),A=Ev(ru(.94,.003/M)),R=A+(nu-2*A)*z;return[M*Rr(R),b*(L+M*Kn(R)-.003),h]};e.net(S.length-1,a?10:4,(k,z,h,M)=>e.put(E(S[M],k),.5+b*(.05+.4*k),E(S[M],k)[2],tu)),e.net(S.length-1,1,(k,z,h,M)=>e.put(E(S[M],k),k,E(S[M],k)[2],ou)),a&&e.net(1,10,(k,z)=>{let h=E(1,k),M=E(1,.5);e.put(z?[0,(h[1]+M[1])/2,h[2]-8e-4]:h,k,z,ou)})}}),e.shift=u=>u,e.id=20;let d=a?140:40,y=a?9:4;e.net(d,y,(u,c)=>{let f=dt.end*(2*c-1),l=u*bl;e.put(eu(f,dt.r*Rr(l),dt.r*Kn(l)),u,f,zv)})};o(!0);let n=e.index.length;o(!1);let r=e.mesh("","",null,"","").geometry,i=r.index.array;return{geometry:r,near:new be(i.slice(0,n),1),far:new be(i.slice(n),1)}}var Tv=`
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
`;function iu(e){let{geometry:t,near:o,far:n}=Lv(),r=new Xt({side:it,fog:!0});t.setIndex(o),t.computeBoundingSphere(),r.name="line-pegs",e(r);let i=r.onBeforeCompile,a=r.customProgramCacheKey.bind(r);r.onBeforeCompile=(d,y)=>{i.call(r,d,y),d.vertexShader=`attribute vec3 made; attribute float own; varying vec4 vPeg; varying vec3 vPegAt;
`+d.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vPeg = vec4(made, own); vPegAt = position;`),d.fragmentShader=`varying vec4 vPeg; varying vec3 vPegAt;
`+Tv+d.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
 diffuseColor.rgb = linePegs(vPegAt, vPeg);`)},r.customProgramCacheKey=()=>a()+"|line-pegs";let s=new De(t,r);return s.name="The line and its pegs",s.castShadow=!0,s.receiveShadow=!1,s.userData.keepPainted=!0,s.userData.lod={near:o,far:n,on:"near"},s}var Wi=.5,kn=8;function Rv(e,t,o){let[n,r,i]=t,a=Array.from({length:Math.ceil((o-r)/Wi)},()=>[]);for(let c=0;c<e.count;c++){let f=e.getY(c);if(f<=r||f>=o)continue;let l=e.getX(c),m=e.getZ(c);Math.hypot(l-n,m-i)<4&&a[Math.floor((f-r)/Wi)]?.push(l,m)}let s=[],d=n,y=i,u=1;return a.forEach((c,f)=>{for(let l=0;l<4;l++){let m=[];for(let _=0;_<c.length;_+=2)Math.hypot(c[_]-d,c[_+1]-y)<u*1.45+.08&&m.push(c[_],c[_+1]);if(m.length<16)return;let w=_=>{let x=m.filter((g,v)=>v%2===_).sort((g,v)=>g-v);return(x[Math.floor(x.length*.03)]+x[Math.floor(x.length*.97)])/2};d=w(0),y=w(1);let p=[];for(let _=0;_<m.length;_+=2)p.push(Math.hypot(m[_]-d,m[_+1]-y));u=p.sort((_,x)=>_-x)[p.length>>1]}s.push([d,r+(f+.5)*Wi,y,u])}),s}function su(e,t,o){let n=Rv(e,t,o);if(n.length<4)return null;let[r,i]=[n[0],n[n.length-1]];n.unshift([r[0],r[1]-1,r[2],r[3]*1.15]),n.push([i[0],i[1]+Wi,i[2],i[3]*.8]);let a=[],s=[];return n.forEach(([d,y,u,c],f)=>{for(let l=0;l<kn;l++){let m=l/kn*Math.PI*2;if(a.push(d+c*Math.cos(m),y,u+c*Math.sin(m)),!f)continue;let w=(f-1)*kn+l,p=(f-1)*kn+(l+1)%kn;s.push(w,w+kn,p,p,w+kn,p+kn)}}),Av("Trunk shade",a,s)}function lu(e){let t=new je,{geometry:o}=e;t.setAttribute("position",o.attributes.position),t.setIndex(e.userData.lod.sun||e.userData.lod.far),t.boundingSphere=o.boundingSphere;let n=cu("Laundry shade",t);return n.userData.shadowDynamic=n.userData.dynamic=!0,n}function Av(e,t,o){let n=new je;n.setAttribute("position",new mt(t,3)),n.setIndex(o);let r=cu(e,n);return r.userData.shadowStatic=!0,r}function cu(e,t){let o=new De(t,new Xt({colorWrite:!1,depthWrite:!1,side:it}));return o.name=e,o.castShadow=!0,o.layers.set(kf),o}function fu(e){return e.max.z-e.min.z>3?-1:e.max.z-e.min.z>e.max.x-e.min.x?3:e.max.y+e.min.y>4.9?1:e.min.z<-3.52?2:0}var uu=`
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
`;var mu=`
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
`;var on=`
float hwHash(vec2 p){ p=fract(p*vec2(123.34,456.21)); p+=dot(p,p+45.32); return fract(p.x*p.y); }
float hwNoise(vec2 p){ vec2 i=floor(p), f=fract(p); f=f*f*(3.-2.*f);
  return mix(mix(hwHash(i),hwHash(i+vec2(1.,0.)),f.x),mix(hwHash(i+vec2(0.,1.)),hwHash(i+vec2(1.)),f.x),f.y); }
float hwFbm(vec2 p){ return .55*hwNoise(p)+.30*hwNoise(p*2.07+vec2(7.1,3.3))+.15*hwNoise(p*4.13+vec2(1.7,9.2)); }
`,Yn=16,Pt={rect:{value:Array.from({length:Yn},()=>new et(0,0,-1,-1))},no:{value:new Float32Array(Yn)},span:{value:Array.from({length:4},()=>new ke(0,0))},kind:{value:new Float32Array(Yn)},n:0},da=[];function du(e,t=!1,o=-3.52,n=1.47){if(Pt.n>=Yn)return;let r=e.max.x-e.min.x,i=e.max.z-e.min.z,a={rect:null,wall:0,kind:t?1:0,no:Pt.n++};i<r?(a.rect=[e.min.x,e.min.y,e.max.x,e.max.y],a.wall=e.min.z>o?0:1):(a.rect=[-e.max.z,e.min.y,-e.min.z,e.max.y],a.wall=e.min.x<n?2:3),da.push(a),da.sort((s,d)=>s.wall-d.wall||s.no-d.no),da.forEach((s,d)=>{Pt.rect.value[d].fromArray(s.rect),Pt.kind.value[d]=s.kind,Pt.no.value[d]=s.no}),Pt.span.value.forEach((s,d)=>s.set(da.filter(y=>y.wall<d).length,da.filter(y=>y.wall<=d).length))}var pu=`uniform vec4 uHwOpen[${Yn}]; uniform vec2 uHwOpenSpan[4]; uniform float uHwOpenNo[${Yn}], uHwOpenKind[${Yn}];
`,hu=`{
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

    under_=underTop; rain_=(wallId==1.?.34:.62)*(1.-smoothstep(.0,1.35,underTop)); worn_=.8*meld*(1.-smoothstep(.9,2.1,h));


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
      if(uHwOpenKind[i]>.5||(wallId==1.&&c.y<2.4&&c.x>3.)) continue;
      { float down=r.y-.09-h; rain_=max(rain_,step(0.,down)*(1.-smoothstep(.1,1.25,down))*(1.-smoothstep(e.x+.02,e.x+.14,abs(along-c.x)))*(wallId==1.?mix(.30,1.,smoothstep(e.x-.26,e.x-.06,abs(along-c.x))):1.)); }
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

    if(wallId==1.&&h<.90&&h>.35&&along>3.2&&along<6.){ float dn=.862-h, soft_=max(.012,1.5*fwidth(h)), side_=abs(along-4.665+.40*max(dn,0.))-1.; W*=mix(vec3(1.),vec3(.40,.43,.56),.85*smoothstep(-.02,.0,dn)*(1.-smoothstep(-soft_,soft_,dn-.29-.03*(hwNoise(vec2(along*2.3,4.))-.5)))*(1.-smoothstep(-soft_,soft_,side_))); }
    W*=mix(vec3(1.),vec3(.68,.72,.81),apron*.72);
    W*=mix(vec3(1.),vec3(.48,.49,.57),reveal*.89);
    W+=vec3(.13,.11,.086)*lip*(.4+.6*skip)*(1.-smoothstep(.012,.055,fwidth(along)));
    W*=mix(vec3(1.),vec3(.44,.46,.53),sill*.85);
    W*=mix(vec3(1.),vec3(.72,.68,.62),streak*.42*(1.-.8*gable)*(1.-.55*uNoSun));
    float exposed=max(splash,max(streak,sill));
    float chip=(.49*skip+.3*dry+.21*m1)+.25*exposed;
    if(wallId>.5) W*=mix(vec3(1.),mix(vec3(.84,.67,.57),vec3(.86,.85,.86),gable),smoothstep(.767,.88,chip)*detail*(.16+.52*exposed)*(1.-quiet));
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
}`,vu=`{

  float tile=1.-smoothstep(.25,.80,length(fwidth(vec2((u+5.246)/.2685,vRoofLocal.y/.377))));
  #ifdef USE_MAP
  vec3 baseTile=sampledDiffuseColor.rgb*diffuse;
  washed_=mix(vec3(1.),softPic(map,vMapUv,5.).rgb*diffuse/max(baseTile,vec3(.018)),1.-.25*tile); outgoingLight*=washed_;
  #endif
}`,xu=`{
  float near=uShLite>1.5?0.:.80;
  if(near>0.){
    vec3 rl=vRoofLocal;
    float rear=step(rl.z,-3.52);
    float t=(rl.y-mix(4.451,4.436,rear))/mix(.3768,.3775,rear);
    float colI=floor((rl.x+5.246+.134)/.2685), courseI=floor(t-.03), f=fract(t-.03);
    vec2 id=vec2(colI,courseI);
    float h1=hwHash(id+.5), h2=hwHash(id+vec2(31.7,7.3)), h3=hwHash(id+vec2(5.1,63.2));
    vec3 R=vec3(1.);
    vec3 alb=max(diffuseColor.rgb*washed_,vec3(.010));
    float foot=1.-smoothstep(.12,.45,fwidth(t)), whole=1.-smoothstep(.25,.80,max(fwidth(t),fwidth(rl.x)/.2685));



    vec2 lay=mix(vec2(rl.x,t),vec2((colI+.5)*.2685-5.38,courseI+.53),whole)+vec2(rear*23.,0.);
    float batch=.66*hwNoise(vec2(lay.x*.42,lay.y*.31))+.34*hwNoise(vec2(lay.x*.98+7.1,lay.y*.74+3.3)), kiln=hwNoise(vec2(lay.x*.61+13.7,lay.y*.47+5.2));
    float soft_=mix(.19,.045,whole), faded=smoothstep(.545-soft_,.545+soft_,batch+(h1-.5)*.30*whole), browned=(1.-faded)*smoothstep(.585-soft_,.585+soft_,kiln+(h2-.5)*.34*whole);

    vec3 hue=mix(vec3(.560,.226,.126),vec3(.460,.240,.148),smoothstep(.30,.70,.5*(batch+kiln)));
    hue/=dot(hue,vec3(.2126,.7152,.0722));
    R*=mix(vec3(1.),dot(alb,vec3(.2126,.7152,.0722))*hue/alb,.92)*.87;
    R*=mix(vec3(1.),vec3(1.32,1.40,1.40),faded)*mix(vec3(1.),vec3(.67,.63,.70),browned);

    float found=mix(.22,1.,smoothstep(.34,.66,hwNoise(vec2(rl.x*.83+3.,t*.62+rear*9.))));


    float gx=length(dFdx(rl)), gy=length(dFdy(rl)), px=max(gx,gy), held=1.-smoothstep(.030,.085,px), sx=fract((rl.x+5.246+.134)/.2685);

    vec4 s=vec4(.694,.424,.22,.5); if(held>.0) s=textureLod(uWoodTile,vec2(f*.60,sx*.2685)/1.7+vec2(h1*7.,h2*5.),log2(max(sqrt(gx*gy)*float(textureSize(uWoodTile,0).x)/1.7,1.)));
    float stroke=clamp(.5+1.5*(s.r-.694),0.,1.); if(held<1.) stroke=mix(hwNoise(vec2(rl.x*8.,t*2.6)),stroke,held);
    float hair=(s.a-.5)*(1.-smoothstep(.0015,.0065,px)), kt=px/.0504, seam=f+mix(.075*(stroke-.5),.09*(s.r-.6)+.10*hair,held);
    if(held>.0){ vec3 q=s.rgb+.07*hair; float tone=floor(h1*3.999), wf=max(.008,px*1.6);
      vec3 T=mix(vec3(.90,.86,.88),vec3(1.07,1.055,1.02),woodCoat(q.r,kt,.52))*mix(vec3(1.),vec3(.76,.69,.80),.85*woodCoat(q.g,kt,.34))*mix(vec3(1.),vec3(1.27,1.25,1.16),woodCoat(q.b,kt,.22));
      T*=tone<.5?vec3(1.04,1.00,.96):tone<1.5?vec3(.93,.91,.95):tone<2.5?vec3(1.05,1.05,1.03):vec3(.98,.98,1.01); T*=mix(vec3(1.),vec3(1.16,1.22,1.28),step(.965,h2));
      T*=mix(vec3(1.),vec3(1.30,1.27,1.14),smoothstep(wf,-wf,f-.045-.05*(s.g-.4))*woodCoat(q.r+.18*(h2-.5),kt,.52));
      T*=1.+.07*hair; R*=mix(vec3(1.),T/vec3(.945,.917,.920),held); }


    float across=(rl.x+5.246)/.2685;
    float row=fract(across+.018*(stroke-.5));
    float arc=cos(6.28318*row);
    float edge=smoothstep(.61,.99,abs(row-.5)*2.);
    float rollOff=1.-smoothstep(.22,.94,fwidth(across));
    R*=mix(vec3(1.),vec3(.40,.33,.38),held*found*rollOff*smoothstep(.86,.96,abs(sx-.5)*2.+.12*(s.g-.42)));
    R*=1.+rollOff*(.102*arc+.067*sin(6.28318*row)-.079*edge)*(.72+.35*kiln);
    { float ws=max(.012,px*2.); R*=mix(mix(vec3(1.),vec3(.66,.599,.68),smoothstep(.76,.998,seam)*foot*(.79+.21*stroke)),mix(vec3(1.),vec3(.56,.47,.62),smoothstep(.850-ws,.850+ws,seam))*mix(vec3(1.),vec3(.52,.45,.54),smoothstep(.945-ws,.945+ws,seam)),held*mix(.45,1.,found)); }
    R+=vec3(.21,.180,.150)*(1.-smoothstep(.01,.124,seam))*foot*(.22+.78*stroke)*(1.-.7*held);
    float clayWash=clamp(.5+.9*(batch-kiln),0.,1.);
    R*=mix(vec3(.91,.85,.84),vec3(1.044,1.039,1.07),smoothstep(.32,.71,clayWash));
    R*=1.+(h1-.5)*.078*whole+(stroke-.5)*.155*foot;
    R*=mix(vec3(1.045,.985,.93),vec3(.95,.975,1.02),mix(.5,h2,whole));

    float lifted=step(.93,h3);
    R*=1.+lifted*(hwHash(id+9.9)-.45)*.34*whole;

    float brow=max(smoothstep(8.55,9.35,t+1.3*(kiln-.5)),smoothstep(1.9,.7,t+1.5*(batch-.5)));
    R*=mix(vec3(1.),vec3(.62,.58,.66),brow);


    vec2 sp=vec2(rl.x,t*.596);

    if(held>.0){ float family=smoothstep(.66,.90,hwNoise(sp*vec2(.62,.75)+vec2(rear*11.+4.,2.))-.14*kiln);
      if(family>.0){ vec2 cell=floor(sp/.17), cf=fract(sp/.17)-.5; float lh=hwHash(cell+vec2(rear*7.,3.)), rad=.08+.30*hwHash(cell+4.4)*family; vec2 off=cf-.36*(vec2(hwHash(cell+1.7),hwHash(cell+8.3))-.5);
        float in_=rad-length(off)+.30*(s.g-.42)+.22*(s.b-.22)+.3*hair, w=max(.02,px/.17); vec3 crust=mix(vec3(.50,.36,.16),vec3(.40,.35,.20),step(.5,hwHash(cell+6.6)))*(.80+.30*smoothstep(-w,w,s.r-.62))*mix(1.,.42,rear);
        R=mix(R,crust/alb,.40*held*smoothstep(.0,.3,family)*step(lh,.16+.34*family)*smoothstep(-w,w,in_)); } }
    float zone=(1.-smoothstep(.3,2.6,t))+.8*smoothstep(8.4,9.9,t);
    float dens=zone*mix(.50,1.,rear);
    if(dens>=.05){
    float lodge=max(smoothstep(.45,.95,f),1.-smoothstep(.10,.30,min(sx,1.-sx)));
    vec2 bed=sp*vec2(3.3,4.1)+vec2(rear*17.,0.); float clump=.60*hwNoise(bed)+.40*hwNoise(bed*2.07+vec2(7.1,3.3))+.33*lodge-.07+held*(.34*(s.g-.42)+.26*(s.r-.69)+.30*hair);
    float moss=smoothstep(.90-.33*dens,1.16-.33*dens,clump)*step(.08,dens);
    vec3 mossC=mix(vec3(.070,.084,.034),vec3(.165,.165,.070),clamp(stroke+1.2*(clump-1.),0.,1.));

    vec2 cell=floor(sp/.18), cf=fract(sp/.18);
    float lh=hwHash(cell+vec2(rear*7.,3.));
    vec2 ctr=.3+.4*vec2(hwHash(cell+1.7),hwHash(cell+8.3));
    float rad=.16+.20*hwHash(cell+4.4);
    float rr=length(cf-ctr)+.10*(hwNoise((cell+cf)*7.)-.5);
    float lich=(1.-smoothstep(rad*.55,rad,rr))*step(.985-.14*dens,lh)*step(.05,dens);
    R*=mix(vec3(1.),mix(vec3(1.10,1.32,1.50),vec3(1.0,1.18,1.42),hwHash(cell+6.6)),lich*.32);
    R=mix(R,mossC/alb,moss*.60);
    }
    outgoingLight*=mix(vec3(1.),R,near);
  }
}`,gu=`{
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
}`;var pa={sun:{value:null},live:{value:0}},Dv="vec3(.765,0.,.644)",Ar=fa.front,yu=.744,pt=e=>{let t=String(+e.toFixed(4)),o=/\./.test(t)?t:t+".";return e<0?`(${o})`:o},wu={day:[-.86,-1.42],low:[1.15,-.52]},Eo={rafter:-6.91+(_o[0].x[0]+_o[0].x[1])/2,bay:.558,half:.043,under:4.218,out:.25,tiles:4.4,lip:.255},Sl=`

float thrown(vec2 p, vec4 r, float a, float b, vec2 lean){
  if(a>=b) return -1.;
  vec2 u=(p-r.xy)/lean, v=(p-r.zw)/lean, lo=min(u,v), hi=max(u,v); return (min(min(hi.x,hi.y),b)-max(max(lo.x,lo.y),a))*min(abs(lean.x),abs(lean.y)); }

float leafShade(vec2 p, float size, vec2 heart, vec2 r){ vec2 q=p/size, c=floor(q); float in_=-1.;
  for(int j=-1;j<=1;j++) for(int i=-1;i<=1;i++){ vec2 o=c+vec2(float(i),float(j)); float a=hwHash(o+3.7), b=hwHash(o+19.1); vec2 e=((o+.5)*size-heart)/r; if(b>1.45*(1.-dot(e,e))) continue;
    vec2 d=q-o-.5-.7*(vec2(hwHash(o+41.),hwHash(o+67.))-.5); float w=a*6.283, s=sin(w), k=cos(w); d=vec2(d.x*k+d.y*s,d.y*k-d.x*s)/mix(.75,1.15,b); float half_=.34*(1.-d.x*d.x/.52)*(1.+.35*d.x); in_=max(in_,min(half_-abs(d.y),.72-abs(d.x))); }
  return in_*size; }

float lampShade(vec2 p, vec2 lean, float soft){
  vec2 top=vec2(${pt(Ar.x)},${pt(Ar.y+.457)}), tip=top+lean*${pt(Ar.z-yu)}, q=p-vec2(${pt(Ar.x)},${pt(Ar.y)})-lean*${pt(Ar.z-yu)}; if(max(abs(q.x-.10*sign(top.x-tip.x)),abs(q.y-.37))>.47) return 0.;
  float x=abs(q.x), y=q.y, w=y<.0?mix(.028,.087,smoothstep(-.052,-.004,y)):y<.237?.074+.123*y:y<.317?mix(.134,.043,pow((y-.237)/.080,.62)):y<.340?.030:mix(.054,.007,clamp((y-.340)/.034,0.,1.));
  float in_=min(w-x,min(y+.052,.376-y)), bars=min(min(w-.012-x,abs(x-.5*w)-.0045),min(min(y-.006,.226-y),abs(y-.165)-.0045));
  float s=smoothstep(-soft,soft,in_)*(1.-.2*smoothstep(-soft,soft,bars)*step(.0,y)*step(y,.237));
  vec2 d=tip-top; float rod=min(length(p-top-d*clamp(dot(p-top,d)/dot(d,d),0.,1.))-.0085,max(abs(p.x-tip.x)-.0050,max(p.y-tip.y,tip.y-.090-p.y))); return max(s,smoothstep(soft,-soft,rod)); }

float castShade(vec2 p, float z, float px, float low){
  vec2 lean=mix(vec2(${wu.day.map(pt)}),vec2(${wu.low.map(pt)}),low); float down=-lean.y;

  p+=.009*(vec2(hwNoise(p*vec2(2.1,3.3)+3.),hwNoise(p*vec2(3.7,1.9)+17.))-.5)+.004*(vec2(hwNoise(p*vec2(13.,11.)+5.),hwNoise(p*vec2(9.,17.)+31.))-.5);
  p+=lean*z; float past=z+.004+.026*smoothstep(.0,.02,z);
  float in_=past>${pt(Eo.lip)}?-1.:p.y-(${pt(Eo.tiles)}-${pt(Eo.lip)}*down)+.020*abs(sin((p.x-lean.x*${pt(Eo.lip)})*14.6));
  float t=(${pt(Eo.under)}-p.y)/down; if(t>past&&t<${pt(Eo.out)}+.02){ float x=(p.x-lean.x*t-${pt(Eo.rafter)})/${pt(Eo.bay)}; in_=max(in_,min(${pt(Eo.half)}-abs(fract(x+.5)-.5)*${pt(Eo.bay)},(${pt(Eo.out)}-t)*down)); }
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


float sideShade(vec2 p, float wall, vec3 to, float px){
  vec2 lean=vec2(clamp(-2.4*to.x/max(to.z,.30),-1.25,1.25),-.80); float down=.80;
  p+=.009*(vec2(hwNoise(p*vec2(2.1,3.3)+3.),hwNoise(p*vec2(3.7,1.9)+17.))-.5)+.004*(vec2(hwNoise(p*vec2(13.,11.)+5.),hwNoise(p*vec2(9.,17.)+31.))-.5);
  float in_=wall<1.5?p.y-(4.36-.34*down)+.020*abs(sin((p.x-lean.x*.34)*14.6)):p.y-(8.12-.812*abs(p.x-lean.x*.38-3.52)-.38*down)+.010*abs(sin(p.x*11.));
  vec2 own=uHwOpenSpan[int(wall+.5)];
  for(int i=int(own.x+.5);i<int(own.y+.5);i++){ vec4 r=uHwOpen[i]; float door=uHwOpenKind[i]; vec2 off=abs(p-.5*(r.xy+r.zw))-.5*(r.zw-r.xy); if(max(off.x,off.y)>1.3) continue;
    float jamb=mix(.050,.098,door); in_=max(in_,thrown(p,r+vec4(-jamb,-.045,jamb,.06),.004,.060,lean));
    in_=max(in_,thrown(p,vec4(r.x-jamb-.05,r.w+.076,r.z+jamb+.05,r.w+.122),.004,.13,lean));
    if(door<.5) in_=max(in_,thrown(p,vec4(r.x-jamb-.05,r.y-.115,r.z+jamb+.05,r.y-.070),.004,.17,lean));
    if(wall<1.5&&door<.5&&r.y>2.4){ float c=.5*(r.x+r.z); in_=max(in_,max(thrown(p,vec4(c-1.10,2.815,c-.615,4.055),.004,.075,lean),thrown(p,vec4(c+.615,2.815,c+1.10,4.055),.004,.075,lean))); }
  }
  if(wall<1.5) in_=max(in_,thrown(p,vec4(.692,2.353,2.240,2.481),.004,.52,lean));
  float soft=max(.0022,.62*px); return smoothstep(-soft,soft,in_)*(1.-smoothstep(.014,.040,px)); }

vec3 castTone(float c, float h){ return mix(vec3(1.),mix(vec3(.375,.355,.485),vec3(.315,.335,.565),smoothstep(.4,3.9,h)),c); }
`;function Dr(e,t=.744,o="1.",n="vCastAt"){let r=e.onBeforeCompile,i=e.customProgramCacheKey.bind(e);return e.onBeforeCompile=(a,s)=>{r.call(e,a,s),Object.assign(a.uniforms,{uCastSun:pa.sun,uCastLive:pa.live,uCastLow:Sn,uCastNone:Et,...a.uniforms.uHwOpen?{}:{uHwOpen:Pt.rect,uHwOpenSpan:Pt.span,uHwOpenKind:Pt.kind}}),a.vertexShader=`varying vec3 vCastAt;
`+a.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vCastAt=position;`),a.fragmentShader=`varying vec3 vCastAt; uniform vec3 uCastSun; uniform float uCastLive, uCastLow, uCastNone; uniform vec4 uHwOpen[16]; uniform vec2 uHwOpenSpan[4]; uniform float uHwOpenKind[16];
`+(/float hwNoise/.test(a.fragmentShader)?"":on)+Sl+a.fragmentShader.replace("#include <opaque_fragment>",`
      { vec3 way_=normalize(cross(dFdx(vCastAt),dFdy(vCastAt))); if(vCastAt.z>${pt(t)}-.30&&abs(way_.z)>.35){ float px_=max(length(dFdx(vCastAt)),length(dFdy(vCastAt))), sun_=smoothstep(.10,.62,dot(${Dv},normalize(mix(vec3(.840,.242,.485),uCastSun,uCastLive))))*(1.-uCastNone)*${o};
        if(sun_>.02) outgoingLight*=castTone(castShade(${n}.xy,${n}.z-${pt(t)},px_,uCastLow)*sun_,${n}.y); } }
      #include <opaque_fragment>`)},e.customProgramCacheKey=()=>i()+"-cast",e}var Tt=`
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
`;var Ln={tile:{value:null},on:{value:0},dusk:Et,hour:Sr,day:di},Bv=`
const vec2 N = vec2(7., 3.), SIZE = vec2(1.05, 2.1);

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
    float in_ = min(wide - abs(r.x), .2 * (1. - along)) + (r.x > 0. ? .0100 : .0025) * fibre, melt = r.x > 0. && fract(k.x * 7.3) < .4 ? min(.030, .7 * wide) : .0012; if (along > 1. || in_ < -.0012) continue;
    tone = mix(tone, .2 + .3 * floor(2.999 * h.w), smoothstep(-.0012, melt, in_)); top = k.w; }
  return tone;
}
vec4 paint(vec2 uv) {
  #define R(p, a, b, s) (n1((p) * vec2(a, b), vec2(a, b), s) - .5)

  vec2 w = uv + vec2(.115, .0) * R(uv, 2., 3., 301.) + vec2(.052, .012) * R(uv, 5., 8., 307.) + vec2(.0100, .0) * R(uv, 17., 22., 311.);
  float hair = R(w, 128., 9., 331.), fibre = 1.2 * R(w, 53., 13., 333.) + .8 * hair;
  float tone = coat(coat(.5, w, vec2(5., 3.), 401., 1.1, fibre), w, vec2(9., 3.), 433., .85, fibre);
  tone = coat(coat(tone, w, vec2(8., 1.), 451., .38, fibre), w, vec2(17., 5.), 467., .42, fibre);

  float press = smoothstep(-.22, .24, R(uv, 6., 7., 317.) + .5 * R(uv, 13., 17., 319.)), big = ropes(w, N, 341.), cleft = 1. - smoothstep(-.0015, .0020, big + .0040 * fibre - mix(-.012, .0170, press));
  float slim = (1. - smoothstep(-.0012, .0016, ropes(w + vec2(.004, 0.) * hair, vec2(17., 5.), 353.) + .0030 * fibre + .0060 - .0120 * smoothstep(.02, .24, R(uv, 9., 6., 321.))));

  float lip = smoothstep(.030, .004, big) * press;
  return vec4(tone, coat(.5, w + vec2(.31, .17), vec2(29., 11.), 499., .34, fibre), max(cleft, .45 * slim), lip);
}
`;async function Su(e,t){let o=ca(e,Bv,t,"bark");await e.compileAsync(o.scene,o.camera),Ln.tile.value=o.paint(!0,t<1024?2:8).texture,Ln.on.value=1}var Br={behind:[.3,.42],wide:[.66,.36],from:[1.25,1.75],to:[2.2,2.7]},Hr=e=>e.toFixed(2),_u=`
float trunkShade(vec3 p, vec3 sun) {
  float level = max(length(sun.xz), .05); vec2 s = sun.xz / level, b = p.xz - vec2(29.507, -3.097);
  float behind = -dot(b, s), meets = p.y + behind * sun.y / level, wide = mix(${Hr(Br.wide[0])}, ${Hr(Br.wide[1])}, smoothstep(${Hr(Br.from[0])}, ${Hr(Br.from[1])}, meets));
  return smoothstep(${Br.behind.map(Hr)}, behind) * (1. - smoothstep(wide - .08, wide, abs(dot(b, vec2(-s.y, s.x))))) * (1. - smoothstep(${Br.to.map(Hr)}, meets)) * smoothstep(.96, .985, dot(s, vec2(.866, .500)));
}
`,Eu=`
uniform sampler2D uBarkTile; uniform float uBarkOn, uBarkDusk, uBarkDay; float barkSun = 0.; vec2 barkAt = vec2(0.);
vec4 barkRead(vec2 at, vec2 gx, vec2 gy) { return textureGrad(uBarkTile, at, gx, gy); }

vec4 barkTile(vec3 p, vec3 px, vec3 py, vec3 n, float own, out vec2 R, out float r, out float out_) {
  float bend = max(p.y - 4.55, 0.); bend = bend * bend / (bend + .55); vec2 d = p.xz - (own > .5 ? vec2(36., 0.) : vec2(29.366 + .1173 * p.y + .5557 * bend, -3.074 - .0151 * p.y + .1805 * bend));
  r = max(length(d), .02); float low = own > .5 ? 0. : 1. - smoothstep(1.5, 2.5, p.y), turns = own > .5 ? 1. : 2.; R = d / r; vec2 T = vec2(-R.y, R.x), scale = vec2(turns / (6.2831853 * r), 1. / 2.1);
  vec2 at = vec2(turns * atan(d.y, d.x) / 6.2831853 + .035 * p.y, (p.y - low * (r - .36)) / 2.1), gx = scale * vec2(dot(T, px.xz), px.y - low * dot(R, px.xz)), gy = scale * vec2(dot(T, py.xz), py.y - low * dot(R, py.xz));
  barkAt = at; bool lite = uShLite > .5; out_ = low * (lite ? smoothstep(.49, .55, r) : smoothstep(.50, .57, r));
  vec4 s = out_ < 1. ? barkRead(at, gx, gy) : vec4(.5);
  if (out_ > 0.) {
    float flank = lite ? smoothstep(.54, .60, abs(dot(n.xz, T))) * smoothstep(.74, .80, r) : smoothstep(.42, .72, abs(dot(n.xz, T))) * smoothstep(.62, .92, r);
    vec4 a = flank < 1. ? barkRead(at * vec2(2., .7) + vec2(.37, .11), gx * vec2(2., .7), gy * vec2(2., .7)) : vec4(.5);
    if (flank > 0.) a = mix(a, barkRead(vec2(p.y / 1.05, -r / 2.1) + .53, vec2(px.y / 1.05, -dot(R, px.xz) / 2.1), vec2(py.y / 1.05, -dot(R, py.xz) / 2.1)), flank);
    s = mix(s, a, out_); }
  return s;
}
vec4 barkSkin(vec3 p, vec3 px, vec3 py, vec3 n, vec3 sun, float facing, float seen, float own, float away) {
  vec2 R; float r, out_; vec4 s = barkTile(p, px, py, n, own, R, r, out_);



  float round_ = smoothstep(-.12, .8, dot(R, sun.xz)); facing = mix(facing, min(round_, facing + .35), .66 * (1. - out_) * (1. - own));
  float roam = .13 * sin(p.y * 2.3 + 1.7 * sin(p.y * .83)) + .07 * sin(p.y * 6.1 + 2.2 * sin(p.y * 1.9));
  float lie = facing + roam + .62 * (s.r - .5) + .30 * (s.g - .5), soft = clamp(fwidth(facing), .004, .14), in_ = (.45 * smoothstep(.42 - soft, .42 + soft, lie + .22 * (s.g - .5)) + .55 * smoothstep(.56 - soft, .56 + soft, lie)) * smoothstep(.34, .62, seen + .16 * (s.r - .5)), high = in_ * smoothstep(1.12 - soft, 1.12 + soft, lie + .25 * s.a);


  float flood = in_ * smoothstep(.46, .78, facing + .5 * roam) * smoothstep(.4, .8, seen), calm = max(.70 * flood, .55 * uBarkDusk);
  float tone = mix(clamp(s.r + .40 * (s.g - .5), 0., 1.), .555 + .20 * (s.r - .5) + .06 * (s.g - .5), calm); high = mix(high, .26 + .22 * s.a, .75 * flood);
  vec3 shade = mix(mix(vec3(.112, .074, .094), vec3(.270, .198, .184), smoothstep(.22, .48, tone)), vec3(.440, .372, .356), smoothstep(.52, .78, tone));
  shade = mix(shade, mix(mix(vec3(.072, .072, .148), vec3(.176, .184, .290), smoothstep(.22, .48, tone)), vec3(.335, .356, .490), smoothstep(.52, .78, tone)), .70 * uBarkDay);
  vec3 light = mix(mix(vec3(.200, .100, .058), vec3(.345, .198, .096), smoothstep(.22, .48, tone)), vec3(.470, .300, .156), smoothstep(.52, .78, tone)); light = mix(light, vec3(.565, .392, .218), high) * (1. - .16 * flood);
  shade += vec3(.004, .040, -.010) * (1. - smoothstep(1.2, 2.6, p.y)) * (1. - own);
  vec3 c = mix(shade, light, in_); float deep = s.b * mix(1., smoothstep(.40, .75, s.b), .8 * flood);
  c = mix(c, mix(vec3(.030, .018, .034), vec3(.066, .030, .030), in_), .94 * deep); barkSun = in_ * (1. - .75 * deep);
  return vec4(c, deep);
}
`,_l={side:[-.921,.391],dusk:{dark:[.125,.078,.076],middle:[.36,.212,.186],lit:[.8,.4,.37],grass:[.085,.12,.06],edge:[.392,.162,.195],quiet:[.275,.117,.162]},night:{dark:[.072,.052,.06],middle:[.16,.118,.118],lit:[.66,.5,.57],grass:[.04,.075,.04],edge:[.205,.314,.418],quiet:[.125,.2,.28]}},bu={far:[.4,.34,.42],near:[.66,.5,.57]},Po=e=>e.toFixed(3),nn=e=>`vec3(${e.map(t=>t.toFixed(3))})`,Nr=e=>`mix(${nn(_l.dusk[e])}, ${nn(_l.night[e])}, night)`,Wr={toward:2.92,half:.8,near:3.22},Mu=`
uniform float uBarkHour; vec3 barkEdge = vec3(0.); float barkShine = 0.;
vec4 moonHash(vec2 p) { return fract(sin(vec4(dot(p, vec2(127.1, 311.7)), dot(p, vec2(269.5, 183.3)), dot(p, vec2(419.2, 371.9)), dot(p, vec2(77.3, 157.1)))) * 43758.5453); }
float moonSway(vec2 p, vec2 n, float seed) { vec2 i = floor(p), f = fract(p); f = f * f * f * (f * (f * 6. - 15.) + 10.); return mix(mix(moonHash(mod(i, n) + seed).x, moonHash(mod(i + vec2(1., 0.), n) + seed).x, f.x), mix(moonHash(mod(i + vec2(0., 1.), n) + seed).x, moonHash(mod(i + 1., n) + seed).x, f.x), f.y) - .5; }
vec2 moonStrokes(float r, float one) {
  vec2 w = barkAt + vec2(.115, 0.) * moonSway(barkAt * vec2(2., 3.), vec2(2., 3.), 301.) + vec2(.052, .012) * moonSway(barkAt * vec2(5., 8.), vec2(5., 8.), 307.), n = vec2(7., 3.), q = w * n, c = floor(vec2(q.x - .5, q.y)), got = vec2(0.);
  for (int j = -1; j <= 1; j++) for (int i = 0; i <= 1; i++) {
    vec2 o = c + vec2(float(i), float(j)); vec4 h = moonHash(mod(o, n) + 341.); vec2 at_ = o + .5 + (h.xy - .5) * vec2(.72, .95), to = q - at_;
    float there = mod(3.14159 * (at_.x / 7. - .0245 * at_.y), 6.28318); if (abs(there - ${Po(Wr.toward)}) > ${Po(Wr.half)} || abs(to.y) > .643 || abs(to.x) > .30) continue;
    vec4 k = moonHash(mod(o, vec2(14., 97.)) + 577.); if (k.z > .92) continue;
    float a = to.y * .7 / mix(.20, .45, k.x), across = abs(to.x * .4488 * r + .012 * sin(to.y * 4. + 6. * k.y)), wide = mix(.006, .015, k.w) * max(0., 1. - a * a), on_ = clamp((wide - across) / one + .5, 0., 1.) * min(1., 2. * wide / one);
    if (on_ > got.x) got = vec2(on_, smoothstep(${Po(Wr.near)}, ${Po(Wr.near+.06)}, there)); }
  return got;
}
vec4 barkEve(vec3 p, vec3 px, vec3 py, vec3 n, vec3 look, vec3 key, vec3 q, vec4 stroke, float own) {
  float night = smoothstep(.31, .42, uBarkHour) * (1. - smoothstep(.66, .74, uBarkHour)), one = length(abs(px) + abs(py)), w = clamp(9. * one, .012, .20);
  vec2 R, k = normalize(key.xz), side = vec2(${_l.side.map(Po)}); float r, out_; vec4 s = barkTile(p, px, py, n, own, R, r, out_); s = mix(vec4(.5, .5, 0., 0.), s, uBarkOn);
  vec2 round_ = own > .5 ? normalize(n.xz + 1e-4) : normalize(mix(R, n.xz, .42)); vec3 t = q + vec3(.10, 0., .06) * q.y;
  float long_ = mossNoise(t * vec3(8.5, .62, 8.5) + 5.), pull = mossNoise(t * vec3(11., .50, 11.) + 23.), torn = .20 * (s.r - .5) + .16 * (s.g - .5);
  float lie = dot(round_, side) + .60 * (long_ - .5) + .36 * (s.r - .5) + .18 * (s.g - .5), dark = 1. - smoothstep(.46 - w, .46 + w, lie);

  float sunk = (1. - own) * max(1. - smoothstep(1.28, 1.78, p.y + .22 * (long_ - .5)), .9 * smoothstep(.80, 1.45, r));
  float laid_ = night < 1. ? mossNoise(t * vec3(25., 1.0, 25.) + 53.) + .22 * (s.g - .5) + .34 * (s.r - .5) : 0., need = mix(.84, .53, smoothstep(.42, 1.06, lie)) + .06 - .10 * smoothstep(1.9, 2.8, p.y) + .30 * sunk, lit = (1. - night) * (1. - dark) * smoothstep(need - .5 * w, need + .5 * w, laid_) * (1. - smoothstep(.1, .4, s.b));
  vec3 c = mix(${Nr("middle")} * mix(.72, 1.22, smoothstep(.44 - w, .44 + w, s.r)), ${Nr("dark")}, dark);

  float up = smoothstep(.60 - w, .60 + w, pull + torn), down = 1. - smoothstep(.40 - w, .40 + w, pull + torn);
  c *= 1. + (.22 + .24 * dark) * up - .30 * down + (.16 + .50 * dark) * (s.r - .5) + .26 * (s.g - .5); c = mix(c, ${Nr("lit")} * (1. + .22 * (s.g - .5)), lit);
  if (night > 0. && own < .5 && out_ < 1. && dot(R, vec2(${Po(Math.cos(Wr.toward))}, ${Po(Math.sin(Wr.toward))})) > .42) { vec2 m = moonStrokes(r, one); c = mix(c, mix(${nn(bu.far)}, ${nn(bu.near)}, m.y) * (1. + .16 * (s.g - .5)), m.x * night * (1. - out_) * (1. - .75 * smoothstep(.3, .7, s.b)) * uBarkOn); }

  float some = smoothstep(.44, .56, mossNoise(q * vec3(3.3, .75, 3.3) + 41.)), ends = 1. - smoothstep(.36, .44, pull);
  c *= 1. - .70 * s.b * max(ends, mix(.42, some, dark));

  float turn_ = .21 * (1. - night), over = abs(dot(n, look)); vec2 across = normalize(vec2(-look.z, look.x) + 1e-4), at_ = vec2(k.x - turn_ * k.y, k.y + turn_ * k.x); float hand = dot(across, at_), way = smoothstep(.04, .20, abs(hand)) * mix(smoothstep(.50, .74, dot(R, across) * sign(hand)), smoothstep(-.1, .2, dot(n.xz, at_)), out_);
  float in_ = max(mix(.22, .11, out_) * (1. - sqrt(max(0., 1. - over * over))), mix(.20, .40, out_) * over * one / max(fwidth(over), 1e-5)), dab = mossNoise(vec3(q.x * 1.5, q.y * 4.2, q.z * 1.5) + 77.) + .30 * (s.g - .5) + .22 * (s.r - .5);
  float wide = mix(.060, .030, out_) * smoothstep(.32, .54, dab) * way, e = smoothstep(.002, .008, wide) * (1. - smoothstep(wide - .7 * one - .002, wide + .7 * one + .002, in_)) * (1. - smoothstep(.15, .45, s.b));
  c = mix(c, ${Nr("grass")} * (.75 + .5 * s.g), sunk * mix(.50, .72, night)); e *= 1. - night;
  barkEdge = mix(${Nr("quiet")}, ${Nr("edge")}, smoothstep(1.70, 2.05, p.y));
  return vec4(c, e);
}
`,zn={from:[.055,.114],to:[.88,.93],side:[-.866,.5],dark:[.17,.098,.14],middle:[.265,.125,.078],gold:[.415,.285,.165],green:[.15,.165,.03]},ku=`
float barkLowSun() { return smoothstep(${zn.from.map(Po)}, uBarkHour) * (1. - smoothstep(${zn.to.map(Po)}, uBarkHour)); }
vec3 barkLow(vec3 p, vec3 px, vec3 py, vec3 n, vec3 q, float seen, float own) {
  vec2 R; float r, out_, a_, one = length(abs(px) + abs(py)), w = clamp(9. * one, .012, .20); vec4 s = mix(vec4(.5, .5, 0., 0.), barkTile(p, px, py, n, own, R, r, out_), uBarkOn);
  vec2 round_ = own > .5 ? normalize(n.xz + 1e-4) : normalize(mix(R, n.xz, .42)); vec3 t = q + vec3(.10, 0., .06) * q.y;
  float long_ = mossNoise(t * vec3(8.5, .62, 8.5) + 5.), pull = mossNoise(t * vec3(11., .50, 11.) + 23.), torn = .20 * (s.r - .5) + .16 * (s.g - .5);
  float lie = dot(round_, vec2(${zn.side.map(Po)})) + .80 * (long_ - .5) + .36 * (s.r - .5) + .18 * (s.g - .5) - 1.4 * (1. - smoothstep(.25, .70, seen)), dark = 1. - smoothstep(.42 - w, .42 + w, lie), lit = smoothstep(.80 - w, .80 + w, lie);
  vec3 c = mix(mix(${nn(zn.middle)}, ${nn(zn.gold)}, lit), ${nn(zn.dark)}, dark);
  float up = smoothstep(.60 - w, .60 + w, pull + torn), down = 1. - smoothstep(.40 - w, .40 + w, pull + torn);
  c *= 1. + (.26 + .22 * dark) * up - (.28 + .10 * dark) * down + (.44 + .36 * dark) * (s.r - .5) + (.24 + .12 * dark) * (s.g - .5);
  float ridge = abs(mossNoise(t * vec3(13., .55, 13.) + 61.) + .10 * (s.g - .5) - .5), wide = .034 * smoothstep(.28, .62, 1. - long_ + .5 * (s.r - .5)), v = clamp(5. * one, .006, .10);
  c *= 1. - .52 * (1. - smoothstep(wide - v, wide + v, ridge)) * smoothstep(.0, .02, wide);
  float some = smoothstep(.50, .60, mossNoise(q * vec3(4., 1.1, 4.) + 41.)), knot = s.b * max(some, .75 * dark), lip = 0.; vec2 b_;
  if (some * s.a > .04 && s.b < .9 && dark < .9) lip = uBarkOn * some * max(0., barkTile(p + vec3(0., .020, 0.), px, py, n, own, b_, a_, a_).b - s.b);
  c *= 1. - .68 * knot; c = mix(c, c * 1.5 + ${nn(zn.gold.map(e=>e*.12))}, lip * (1. - .5 * dark));
  return mix(c, ${nn(zn.green)} * (.45 + .75 * lit + .3 * (s.r - .5)), .55 * (1. - own) * (1. - smoothstep(1.30, 1.64, p.y + .16 * (s.r - .5))));
}
`;var ha={tile:{value:null},on:{value:0}},Hv=`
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
`,Nv=`
vec4 at(ivec2 p) { ivec2 n = textureSize(uFrom, 0); return texelFetch(uFrom, (p + n) % n, 0); }
float up(ivec2 p) { vec4 a = at(p); return (a.r + a.g / 255.) * 5.; }
vec4 paint(vec2 uv) {
  ivec2 p = ivec2(gl_FragCoord.xy), i = ivec2(2, 0); float m = 4. * 3. / float(textureSize(uFrom, 0).x); vec4 a = at(p);
  return vec4(clamp(.5 + .5 * .008 * vec2(up(p + i) - up(p - i), up(p + i.yx) - up(p - i.yx)) / m, 0., 1.), a.b, a.a);
}
`;async function zu(e,t){let o=ca(e,Hv,t,"coat-height");await e.compileAsync(o.scene,o.camera);let n=o.paint(!1),r=ca(e,Nv,t,"trowel",n.texture);await e.compileAsync(r.scene,r.camera),ha.tile.value=r.paint().texture,n.dispose(),ha.on.value=1}function Lu(e,t,o=0){let n=new Int32Array(t*t),r=n.length,i=0,a=0,s=0;for(;s<r;){for(;a<24;)i|=(e[o++]|0)<<24-a,a+=8;let d=i>>>28,y=s+16<r?s+16:r;for(i<<=4,a-=4;s<y;s++){let u=0,c;for(;a<24;)i|=(e[o++]|0)<<24-a,a+=8;for(;(c=Math.clz32(~i))>=a;)for(u+=a,i=a=0;a<24;)i|=(e[o++]|0)<<24-a,a+=8;for(u+=c,i=i<<c<<1,a-=c+1;a<24;)i|=(e[o++]|0)<<24-a,a+=8;let f=d?u<<d|i>>>32-d:u;i<<=d,a-=d;let l=s%t;n[s]=(f&1?-(f+1>>1):f>>1)+(s<t?l?n[s-1]:0:l?n[s-1]+n[s-t]-n[s-t-1]:n[s-t])}}return n}function Tu(e){let t=new DataView(e).getUint32(0,!0),o=JSON.parse(new TextDecoder().decode(new Uint8Array(e,4,t)).trimEnd()),n=new Uint8Array(e,4+t),r=Lu(n,o.island.N),i=Lu(n,o.ground.N,o.island.bytes),a=({N:s,x0:d,z0:y,cw:u,ch:c},f)=>{let l=new Float32Array(r.length);for(let m=0;m<l.length;m++)l[m]=(r[m]+(f?f[m]:0))/o.scale;return{N:s,x0:d,z0:y,cw:u,ch:c,h:l}};return{island:a(o.island),ground:a(o.ground,i),profile:o.profile}}function Ru(e){let t=e?.polygon;if(!Array.isArray(t)||t.length<3||t.length>32||!t.every(o=>Array.isArray(o)&&o.length===2&&o.every(Number.isFinite))||!Array.isArray(e.center)||e.center.length!==2||!e.center.every(Number.isFinite))throw new Error("Invalid boat waterline");if(!Wv(e.center,t)||t.some(o=>Math.hypot(o[0]-e.center[0],o[1]-e.center[1])>2))throw new Error("Boat waterline exceeds shader bounds or has invalid winding");return e}function Wv(e,t){return t.every((o,n)=>{let r=t[(n+1)%t.length];return(r[0]-o[0])*(e[1]-o[1])-(r[1]-o[1])*(e[0]-o[0])>=-1e-7})}var Au=`
  uniform int uBoatPointCount;
  uniform vec3 uBoatPlanes[32];
  uniform vec2 uBoatCenter, uBoatAxis;
  uniform float uBoatHeave, uBoatRoll, uBoatPitch;
  float boatGap=9., boatRun=0.;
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
    boatGap=gap; boatRun=dot(r,uBoatAxis)+9.*step(0.,dot(r,across));
    contact=(1.-smoothstep(.022,.124,gap))*(1.-smoothstep(9.,26.,distance(p,cameraPosition)));

    wet=(1.-smoothstep(.022,.040+.9*px,gap))*(1.-smoothstep(.10,.34,px));
    return gap<0.;
  }
`;var Bu=e=>e.extensions.has("WEBGL_compressed_texture_etc")&&!e.extensions.has("EXT_texture_compression_bptc");function Du(e){let t=new Uint8Array(e),o=new DataView(e),n=T=>o.getUint32(T,!0),r=n(48),i=n(64);if(n(12)||n(44)!==1||t[r+12]!==163||o.getUint16(r+10,!0)!==40||n(32)>1||n(36)!==1)throw new Error("not an opaque ETC1S picture");let a=n(20),s=n(24),d=n(40),y=0,u=0,c=0,f=0,l=(T,W)=>{y=T,u=T+W,c=f=0},m=T=>{for(;f<T;)c|=(y<u?t[y++]:0)<<f,f+=8;let W=c&(1<<T)-1;return c>>>=T,f-=T,W},w=T=>{for(;f<16;)c|=(y<u?t[y++]:0)<<f,f+=8;let W=T.of[c&T.mask],H=W>>>16;return c>>>=H,f-=H,W&65535},p=T=>{let W=0,H=0,D;do D=m(T+1),W|=(D&(1<<T)-1)<<H,H+=T;while(D>>T);return W},_=T=>{let W=Math.max(1,...T),H=new Uint32Array(1<<W),D=new Uint32Array(18),I=new Uint32Array(18);for(let P of T)P&&D[P]++;for(let P=1;P<17;P++)I[P+1]=I[P]+D[P]<<1;return T.forEach((P,G)=>{if(!P)return;let B=I[P]++,N=0;for(let C=0;C<P;C++)N=N<<1|B&1,B>>=1;for(;N<H.length;N+=1<<P)H[N]=P<<16|G}),{of:H,mask:H.length-1}},x=()=>{let T=m(14);if(!T)return null;let W=new Array(21).fill(0),H=[17,18,19,20,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15,16],D=m(5);for(let G=0;G<D;G++)W[H[G]]=m(3);let I=_(W),P=new Array(T).fill(0);for(let G=0;G<T;){let B=w(I);if(B<17)P[G++]=B;else if(B===17)G+=m(3)+3;else if(B===18)G+=m(7)+11;else{let N=B===19?m(2)+3:m(7)+7,C=P[G-1];for(;N-- >0;)P[G++]=C}}return _(P)},g=o.getUint16(i,!0),v=o.getUint16(i+2,!0),b=[n(i+4),n(i+8),n(i+12)],S=i+20+20*d,E=new Uint32Array(g),k=new Uint32Array(v);l(S,b[0]);{let T=[x(),x(),x()],W=x(),H=m(1),D=[16,16,16],I=0;for(let P=0;P<g;P++){I=I+w(W)&7;for(let G=0;G<(H?1:3);G++)D[G]=D[G]+w(T[D[G]<=9?0:D[G]<=21?1:2])&31;H&&(D[1]=D[2]=D[0]),E[P]=(D[0]<<3|D[1]<<11|D[2]<<19|(I<<5|I<<2|3)<<24)>>>0}}l(S+b[0],b[1]);{if(m(2))throw new Error("a shared palette");let T=m(1),W=T?null:x(),H=[0,0,0,0],D=[3,2,0,1];for(let I=0;I<v;I++){let P=0;for(let G=0;G<4;G++){let B=H[G]=T||!I?m(8):w(W)^H[G];for(let N=0;N<4;N++){let C=D[B>>2*N&3],O=4*N+G,U=O&7,$=O>>3;P|=(C&1)<<8*(3-$)+U|C>>1<<8*(1-$)+U}}k[I]=P>>>0}}l(S+b[0]+b[1],b[2]);let z=x(),h=x(),M=x(),L=x(),A=m(13),R=[];for(let T=0;T<d;T++){let W=Math.max(1,a>>T),H=Math.max(1,s>>T),D=W+3>>2,I=H+3>>2,P=new Uint32Array(2*D*I),G=new Uint32Array(A),B=i+20+20*T,N=A>>1,C=0,O=0,U=0,$=0,re=0,le=new Uint16Array(D),Q=new Uint8Array(D+1);l(n(80+24*T)+n(B+4),n(B+8));for(let oe=0,te=0;oe<I;oe++){let J=0;for(let he=0;he<D;he++){he&1||(oe&1?O=Q[he]:($?($--,O=U):(O=w(z),O===256?($=p(4)+2,O=U):U=O),Q[he]=O>>4));let X=O&3,ee=le[he];O>>=2,X===1?re=ee:X===2?re=J:X===3&&(re+=w(h),re>=g&&(re-=g)),J=ee,le[he]=re;let Y;if(C)C--,Y=v;else if(Y=w(M),Y===v+A){let Z=w(L);C=(Z===63?p(7):Z)+2,Y=v}if(Y>=v){let Z=Y-v;Y=G[Z],Z&&(G[Z]=G[Z>>1],G[Z>>1]=Y)}else G[N++]=Y,N===A&&(N=A>>1);P[te++]=E[re],P[te++]=k[Y]}}R.push({data:new Uint8Array(P.buffer),width:W,height:H})}return{width:a,height:s,levels:R,srgb:t[r+13]===1&&t[r+14]===2}}var Oi=class{#e=null;#t="";#o=[];#n=typeof Worker>"u";#r(t){return this.#n?new Promise(o=>o(Du(t))):(this.#e||(this.#t=URL.createObjectURL(new Blob([`const etcOf=${Du.toString()};onmessage=({data})=>{try{const p=etcOf(data);postMessage(p,p.levels.map((l)=>l.data.buffer))}catch(e){postMessage({wrong:e.message})}}`],{type:"text/javascript"})),this.#e=new Worker(this.#t),this.#e.onmessage=({data:o})=>{let[n,r]=this.#o.shift();o.wrong?r(new Error(o.wrong)):n(o)},this.#e.onerror=o=>{for(let[,n]of this.#o.splice(0))n(new Error(o.message||"the pictures' worker stopped"))}),new Promise((o,n)=>{this.#o.push([o,n]),this.#e.postMessage(t,[t])}))}async _createTexture(t){let{width:o,height:n,levels:r,srgb:i}=await this.#r(t),a=new of(r,o,n,G0,No);return a.minFilter=r.length>1?yr:jt,a.magFilter=jt,a.generateMipmaps=!1,a.needsUpdate=!0,a.colorSpace=i?xo:U0,a}load(t,o,n,r){fetch(t).then(i=>{if(!i.ok)throw new Error(t+" "+i.status);return i.arrayBuffer()}).then(i=>this._createTexture(i)).then(i=>o?.(i)).catch(i=>r?.(i))}dispose(){this.#e?.terminate(),this.#t&&URL.revokeObjectURL(this.#t),this.#e=null,this.#t="";for(let[,t]of this.#o.splice(0))t(new Error("let go"))}};var{sin:va,cos:ga,PI:xa,min:Zn,max:Qn,hypot:Ov,abs:Wu}=Math,El=2*xa,Pv=(e,t,o)=>e+(t-e)*o,Cv=.4,Fv=.02,Iv=1.15,qv=new Le;var rn=7,Hu=[.9,1.02,1.08,1.04,.92,.66],Gv=.088,Nu={full:[0,3,1,4,0,2,5,rn,rn],light:[0,3,1,4,2,rn,rn]},Uv=[[0,.045],[.25,.25],[.5,.435],[.75,.58],[.91,.64],[.985,.61],[.99,.52],[.955,.4],[.915,.27],[.87,.135],[.815,.02],[.755,-.045],[.5,-.05],[.25,-.035],[0,-.03]],Vv=[[0,.02],[.25,.065],[.5,.065],[.67,.02],[.755,-.09],[.768,-.23],[.725,-.375],[.635,-.5],[.505,-.59],[.355,-.62],[.215,-.575],[.105,-.45],[.045,-.29],[0,-.11]],$v=(e,t)=>{let o=e.length-1,n=Zn(o-1e-6,Qn(0,t*o)),r=Math.floor(n),i=n-r,a=s=>e[Qn(0,Zn(o,s))];return[0,1].map(s=>{let d=a(r-1)[s],y=a(r)[s],u=a(r+1)[s],c=a(r+2)[s];return .5*(2*y+(u-d)*i+(2*d-5*y+4*u-c)*i*i+(3*y-d-3*u+c)*i*i*i)})};function jv(e,t,o){let n=$v(t?Vv:Uv,o),r=(s,d)=>Qn(0,1-Wu(o-s)/d),i=Qn(0,Zn(1,(n[0]-.35)/.3)),a=1;return e===1&&(a+=t?.13*r(.5,.09):.1*r(.34,.07)-.05*r(.46,.12)),e>=2&&e<=4&&(a+=i*(t?.022*ga(o*El*11)+(e===2?0:.1*r(.5,.06)):.016*ga(o*El*14)+.055*r(.41,.05)-.045*r(.56,.1))),e===5&&(a-=t?.05:.03*r(.4,.2)),[n[0]*a,n[1]*a]}function Kv(e){let t={pos:[],nor:[],part:[],ink:[],index:[]},o={pos:[],nor:[],part:[],ink:[],index:[]},n=(a,s,d,y,u)=>(a.pos.push(...s),a.nor.push(...d),a.part.push(...y),a.ink.push(...u),a.pos.length/3-1);e.forEach((a,s)=>{let d=s*7%10/10,y=(c,f)=>c.forEach(([l,m,w,p,_],x)=>{let g=c[Qn(0,x-1)],v=c[Zn(c.length-1,x+1)],b=-(v[1]-g[1])/(Wu(v[0]-g[0])+1e-6);for(let S=0;S<f;S++){let E=S/f*El,k=Ov(1,b),z=n(t,[m*ga(E),p+w*va(E),l],[ga(E)/k,va(E)/k,b/k],[s,0,d,a],_);if(x){let h=z-f,M=z-S+(S+1)%f;t.index.push(h,M-f,z,M-f,M,z)}}}),u=(c,f,l)=>c.forEach((m,w)=>{let p=n(t,[m[0]-f,m[1],m[2]],[0,1,0],[s,0,d,a],l);n(t,[m[0]+f,m[1]+f,m[2]],[0,1,0],[s,0,d,a],l),w&&t.index.push(p-2,p-1,p,p-1,p+1,p)});if(a<6){let c=Gv*Hu[a],f=[[.3,.28,.24],[.22,.2,.1],[.05,.036,.03],[.105,.042,.022],[.15,.075,.03],[.15,.165,.26]][a],l=f.map(w=>w*.42),m=Hu[a];y([[-.03,3e-4,3e-4,0,l],[-.0285,.0026,.0024,0,l],[-.024,.0033,.003,0,l],[-.0205,.0024,.0024,0,l],[-.016,.0044,.0044,4e-4,f],[-.008,.0054,.0052,6e-4,f],[-.001,.004,.004,0,f],[.004,.0032,.0031,0,l],[.014,.0036,.0034,-4e-4,l],[.026,.0026,.0025,-.0012,l],[.035,4e-4,4e-4,-.002,l]].map(([w,p,_,x,g])=>[w*m,p*m,_*m,x*m,g]),8);for(let w of[-1,1]){u([[w*.0014,.002,-.0275],[w*.007,.006,-.0385],[w*.012,.0085,-.048]].map(p=>p.map(_=>_*m)),42e-5*m,[.1,.075,.055]),u([[w*.0118,.0084,-.0476],[w*.013,.009,-.05]].map(p=>p.map(_=>_*m)),.0011*m,[.16,.1,.05]);for(let p of[-.016,-.009,-.003])u([[w*.003,-.003,p],[w*.009,-.004,p-.003],[w*.012,-.013,p-.001]].map(_=>_.map(x=>x*m)),4e-4*m,[.08,.06,.045])}for(let w of[-1,1])for(let p of[1,0]){let x=[.34,.72,1],g=p?5e-4:-.0085,v=n(t,[w*.0028*m,.0016,g*m],[0,1,0],[s,w*(1+p),0,a],[0,0,0]),b=x.map(S=>Array.from({length:27},(E,k)=>{let[z,h]=jv(a,p,k/26).map(L=>L*S),M=.055*va(Zn(1,z)*xa)+(p?0:.01);return n(t,[w*(.0028*m+z*c),.0016+M*c,g*m-h*c],[-w*.16*ga(Zn(1,z)*xa),1,0],[s,w*(1+p),S,a],[z,h,k/26])}));for(let S=0;S<26;S++){t.index.push(v,b[0][S],b[0][S+1]);for(let E of[0,1])t.index.push(b[E][S],b[E+1][S],b[E][S+1],b[E][S+1],b[E+1][S],b[E+1][S+1])}}}else{let c=[.1,.3,.06],f=[.02,.2,.52],l=[.012,.022,.03],m=[.03,.16,.12],w=[[-.033,4e-4,4e-4,0,m],[-.032,.0048,.0036,0,m],[-.0285,.0062,.0046,0,m],[-.025,.005,.004,0,m],[-.0238,.0022,.0022,0,l],[-.0215,.0046,.0048,2e-4,c],[-.014,.0062,.0068,8e-4,c],[-.007,.0052,.0056,4e-4,c],[-.003,.0034,.0034,0,l]];for(let p=0;p<=18;p++){let _=p/18;w.push([_*.078,Pv(.0032,.0021,_**.6)*(1+.22*Qn(0,_-.8)*5),.0024,-.0016*va(_*xa*.9)-.004*_*_,p%2?f:p%4?[.016,.11,.3]:l])}w.push([.08,3e-4,3e-4,-.004,l]),y(w,8);for(let p of[-1,1]){u([[p*.001,-.004,.078],[p*.0026,-.0042,.0865]],9e-4,l);for(let _ of[0,1])r(s,p,_,.064,_?.0185:.015,[p*.003,.0062,_?-.005:-.015],a,_?-.1:.1)}}});function r(a,s,d,y,u,c,f,l){let w=-1;for(let p=0;p<=12;p++){let _=p/12,x=u*(Zn(1,.22+3.2*_)**.7*(1-Qn(0,(_-.72)/.28)**2.2)**.5*(d?1-.25*_:.78+.22*_)),g=-l*y*_,v=[.38,-.62].map(b=>n(o,[c[0]+s*_*y,c[1]+.04*y*va(_*xa),c[2]+g-b*x],[0,1,0],[a,s*(1+d),_,f],[_*y,b*x,b>0?0:1]));w>=0&&o.index.push(w,w+1,v[0],w+1,v[1],v[0]),w=v[0]}}let i=a=>{let s=new je;for(let[d,y,u]of[["position",3,a.pos],["normal",3,a.nor],["part",4,a.part],["ink",3,a.ink]])s.setAttribute(d,new mt(u,y));return s.setIndex(a.index),s.boundingSphere=new go(new K,1e4),s};return{solid:i(t),clear:i(o)}}var Xv=e=>`attribute vec4 part; attribute vec3 ink; uniform vec4 flyAt[${e}], flyHow[${e}]; uniform float flyClock, flyAll; varying vec4 vPart; varying vec3 vInk, vFace, vAt;
vec3 about(vec3 v, vec3 lean, float yaw) { float s = sin(lean.x), c = cos(lean.x); v = vec3(c * v.x - s * v.y, s * v.x + c * v.y, v.z); s = sin(lean.y); c = cos(lean.y); v = vec3(v.x, c * v.y - s * v.z, s * v.y + c * v.z); s = sin(yaw); c = cos(yaw); return vec3(c * v.x + s * v.z, v.y, c * v.z - s * v.x); }
void main() {
  int k = int(part.x + .5); vec4 a = flyAt[k], h = flyHow[k]; h.w *= flyAll; vec3 p = position, n = normal; vPart = part; vInk = ink;
  if (part.y != 0.) {
    float side = sign(part.y), hind = abs(part.y) - 1., up = h.z * (1. - .07 * hind), x = abs(p.x), root = .003, back = 0.;
    if (part.w > 5.5) up = mix(.10, .16 + .34 * sin(flyClock * 47. + part.x * 2. + hind * 1.4), h.z);
    float out_ = x - root, s = sin(back), c = cos(back), y0 = p.y, z = p.z; p.x = c * out_; p.z = z + s * out_; float t = sin(up), u = cos(up); x = p.x; p = vec3(side * (root + x * u - (y0 - .0016) * t), .0016 + x * t + (y0 - .0016) * u, p.z); x = abs(n.x) * sign(n.x * side); n = vec3(side * (x * u - n.y * t), x * t + n.y * u, n.z);
  }
  p = about(p * h.w, h.xyz, a.w) + a.xyz; vFace = about(n, h.xyz, a.w); vAt = p; vec4 e = viewMatrix * vec4(p, 1.); gl_Position = h.w < .01 ? vec4(2., 2., 2., 1.) : projectionMatrix * e;
}`,Ou=`const vec3 SUN = vec3(.840, .242, .485);

vec3 daylight(vec3 n, float thin) { float d = dot(n, SUN), lit = max(smoothstep(-.02, .13, d), .74 * thin * smoothstep(.02, .20, -d)); return mix(vec3(.47, .52, .70), vec3(1.25, 1.12, .91), lit) * (.93 + .07 * n.y); }`,Yv=`float wpSpot(vec2 q, vec2 at, vec2 r, float px) { float d = length((q - at) / r); return 1. - smoothstep(1. - px / r.x, 1. + px / r.x, d); }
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
}`,Zv=`varying vec4 vPart; varying vec3 vInk, vFace, vAt; ${Ou}
${Yv}
void main() { vec3 n = normalize(vFace), look = normalize(cameraPosition - vAt), c; vec3 wide = fwidth(vInk); float thin = 0.;
  if (part_wing(vPart.y)) { float back = step(dot(n, look), 0.); c = wingPaint(vPart.w, vInk.xy, vPart.z, vInk.z, abs(vPart.y) - 1., back, max(wide.x, wide.y)); if (back > .5) n = -n; thin = vPart.w < 1.5 ? .85 : .40; }
  else { c = vInk; float nap = pow(1. - max(dot(n, look), 0.), 2.); c += (c * .8 + .012) * nap; if (vPart.w > 6.5) c += vec3(.05, .09, .10) * pow(max(dot(n, normalize(look + SUN)), 0.), 24.) * 4.; }
  gl_FragColor = vec4(c * daylight(n, thin), 1.);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`.replace("part_wing(vPart.y)","abs(vPart.y) > .5"),Qv=`varying vec4 vPart; varying vec3 vInk, vFace, vAt; ${Ou}
void main() { vec3 n = normalize(vFace), look = normalize(cameraPosition - vAt); if (dot(n, look) < 0.) n = -n; float px = max(fwidth(vInk.x), fwidth(vInk.y)), t = vPart.z, x = vInk.x, y = vInk.y, hold = 1. - smoothstep(.0006, .0016, px);
  float lead = 1. - smoothstep(.03, .07, vInk.z), trail = smoothstep(.96, .99, vInk.z), rib = 1. - smoothstep(.00022, .00045 + px, abs(y - .0012 - .10 * x)), rib2 = 1. - smoothstep(.0002, .0004 + px, abs(y + .0022 + .06 * x)), cell = 0.; vec2 g = vec2(x / .0031 + .5 * mod(floor(y / .0023), 2.), y / .0023), f = abs(fract(g) - .5); cell = smoothstep(.40, .47, max(f.x, f.y)) * hold;
  float vein = clamp(max(max(lead, trail * .5), max(max(rib, rib2) * .8, cell * .55)), 0., 1.), mark = step(.80, t) * step(t, .875) * step(vInk.z, .24); vec3 film = mix(vec3(.60, .66, .62), vec3(.78, .60, .28), .35 + .4 * t), c = mix(film, vec3(.045, .036, .028), max(vein, mark)); float shine = pow(max(dot(n, normalize(look + SUN)), 0.), 22.) + .25 * pow(1. - max(dot(n, look), 0.), 3.);
  float a = clamp(.16 + vein * .50 + mark * .7 + shine * .55, 0., .92); gl_FragColor = vec4(c * daylight(n, .8) + shine * vec3(.9, .85, .7), a);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`;function Pu({scene:e,phone:t=!1}){let o=t?Nu.light:Nu.full,n=o.length,r=Array.from({length:n},()=>new et),i=Array.from({length:n},()=>new et),a={value:0},s={value:1},{solid:d,clear:y}=Kv(o),u={flyAt:{value:r},flyHow:{value:i},flyClock:a,flyAll:s},c=(b,S,E)=>{let k=new De(b,new yt({uniforms:u,vertexShader:Xv(n),fragmentShader:S,side:it,fog:!1,...E}));return k.frustumCulled=!1,k.visible=!1,k.matrixAutoUpdate=!1,e.add(k),k},f=c(d,Zv,{}),l=c(y,Qv,{transparent:!0,depthWrite:!1});f.name="insects",l.name="insect_wings",l.renderOrder=3;let m=b=>o.flatMap((S,E)=>(b==="butterfly"?S<6:S===b)?[E]:[]);function w(b,S,E,k,z,h,M,L,A=1){r[b].set(S,E,k,z),i[b].set(h,M,L,A)}let p=new Le,_=new Ot,x=new go,g=b=>(x.radius=Cv,x.center.set(b.x,b.y,b.z),_.intersectsSphere(x)?!0:(x.center.y=2*Fv-b.y,_.intersectsSphere(x)));function v(b){let S=!1,E=!1;if(s.value>0){b.updateWorldMatrix(!0,!1);let k=p.copy(b.projectionMatrix).elements;for(let z of[0,5,8,9])k[z]/=Iv;_.setFromProjectionMatrix(p.multiply(qv.copy(b.matrixWorld).invert()));for(let z=0;z<n&&!(S&&E);z++)i[z].w>0&&!(S&&o[z]<rn)&&g(r[z])&&(S=!0,E||=o[z]===rn)}f.visible=S,l.visible=E}return{mesh:f,wings:l,roll:o,of:m,pose:w,at:r,how:i,clock:a,all:s,held:!1,away:b=>{i[b].w=0},look:v,show(){let b=s.value>0;f.visible=b&&i.some(S=>S.w>0),l.visible=b&&o.some((S,E)=>S===rn&&i[E].w>0)}}}var{sin:Yt,cos:an,PI:kl,min:Jv,max:Iu,abs:zl,hypot:Cu,sqrt:qu}=Math,Tn=2*kl,ex=(e,t,o)=>e+(t-e)*o,Pi=[36,52],Mo=.02,Ll=[{at:[-14.6,-14.2],r:1.5,pads:7},{at:[23.2,20.6],r:1.3,pads:5}],tx=[[10.75,15.08,2.5],[-8.9,-18.1,2.4]],ox=(e,t)=>{let o=e-nt.centre[0],n=t-nt.centre[1];return zl(o*nt.axis[0]+n*nt.axis[1])<5.5&&zl(n*nt.axis[0]-o*nt.axis[1])<2.4},Fu=[-.72,-.17];function Gu(e){let t=5190,o=()=>(t=Math.imul(t,1664525)+1013904223>>>0)/4294967296,n=[];for(let r of Ll){let i=[];for(let a=0;a<9e3&&i.length<r.pads;a++){let s=o()*Tn,d=r.r*qu(o()),y=r.at[0]+an(s)*d*1.25,u=r.at[1]+Yt(s)*d,c=o()*Tn,f=o(),l=e(y,u);if(l==null||l<Fu[0]||l>Fu[1]||tx.some(([w,p,_])=>Cu(y-w,u-p)<_)||ox(y,u))continue;let m=.085+.085*f**1.3;i.some(w=>Cu(w[0]-y,w[2]-u)<.98*(w[3]+m))||i.push([y,l,u,m,c,f])}n.push(...i)}return{pads:n}}function Uu(e,{level:t,time:o},n=!1){let r=Gu(e).pads,i=[],a=[],s=[],d=[],y=n?16:22,u=(w,p,_)=>(i.push(...w),a.push(p[0],p[1]),s.push(..._),i.length/3-1);for(let[w,,p,_,x,g]of r){let v=g>.82?.02:.004,b=[0,.5,.86,1],S=i.length/3;b.forEach((E,k)=>{for(let z=0;z<=y;z++){let h=x+.2+(Tn-.4)*z/y,M=1+.03*Yt(h*5+g*30)+.02*Yt(h*9),L=_*E*(k?M:0),A=k?1:0;u([w+an(h)*L*A,Mo+.007+v*E**4*(1+.5*Yt(h*3+g*9))+.0025*E*E*Yt(h*4+g*20),p+Yt(h)*L*A],[w,p],[g*.9,(h-x)/Tn,E])}});{let E=i.length/3,k=Iu(4,Math.round(Tn*_/.23));for(let z=0;z<=y;z++)for(let h of[0,1]){let M=x+Tn*z/y,L=_*1.03+.075*h;u([w+an(M)*L,Mo+.012,p+Yt(M)*L],[w,p],[4+g*.9,z/y*k,h])}for(let z=0;z<y;z++){let h=E+z*2;d.push(h,h+2,h+1,h+1,h+2,h+3)}}for(let E=0;E<b.length-1;E++)for(let k=0;k<y;k++){let z=S+E*(y+1)+k;E&&d.push(z,z+1,z+y+1),d.push(z+1,z+y+2,z+y+1)}}let c=r.filter((w,p)=>p%4===1&&w[5]<.8);c.forEach(([w,,p,_,x,g],v)=>{let b=x+3,S=w+an(b)*_*1.05,E=p+Yt(b)*_*1.05,k=.07+.02*(g*7.3%1),z=v%4===3?.55:1;if([[5,1,.16,.024,1],[7,.94,.42,.021,2],[6,.74,.78,.017,2],[5,.5,1.12,.012,2]].forEach(([M,L,A,R,T],W)=>{for(let H=0;H<M;H++){let D=x+(H+W*.37)/M*Tn,I=k*L,P=ex(1.35,A,z),G=an(D),B=Yt(D),N=i.length/3;for(let C=0;C<=3;C++)for(let O=-1;O<=1;O++){let U=C/3,$=R/.024*.3*k*Yt(kl*Jv(1,.12+U*.8))**.8*(C===3?.1:1)*O,re=I*Yt(P)*U+I*.22*U*U-I*.16*(1-zl(O))*Yt(kl*U);u([S+G*(I*an(P)*U+.006)-B*$,Mo+.012+.004*W+re,E+B*(I*an(P)*U+.006)+G*$],[w,p],[T+g*.9,O,U])}for(let C=0;C<3;C++)for(let O=0;O<2;O++){let U=N+C*3+O;d.push(U,U+1,U+3,U+1,U+4,U+3)}}}),z===1)for(let M=0;M<14;M++){let L=M*2.4,A=.004+.016*qu(M/14),R=an(L),T=Yt(L),W=Mo+.03+.014*(1-M/20),H=i.length/3;u([S+R*A*.5-T*.002,Mo+.018,E+T*A*.5+R*.002],[w,p],[3,0,0]),u([S+R*A*.5+T*.002,Mo+.018,E+T*A*.5-R*.002],[w,p],[3,0,0]),u([S+R*A*1.3,W,E+T*A*1.3],[w,p],[3,0,1]),d.push(H,H+1,H+2)}});let f=new je;f.setAttribute("position",new mt(i,3)),f.setAttribute("floats",new mt(a,2)),f.setAttribute("made",new mt(s,3)),f.setIndex(d),f.computeVertexNormals();{let w=f.attributes.normal;for(let p=0;p<w.count;p++)w.getY(p)<0&&w.setXYZ(p,-w.getX(p),-w.getY(p),-w.getZ(p))}let l=new Xt({side:it});l.name="water_lilies",l.customProgramCacheKey=()=>"water-lilies",l.onBeforeCompile=w=>{Object.assign(w.uniforms,{lilyLevel:t,lilyTime:o}),w.vertexShader=`attribute vec2 floats; attribute vec3 made; uniform float lilyLevel, lilyTime; varying vec3 vLily;
`+w.vertexShader.replace("#include <begin_vertex>",`vec3 transformed = position; vLily = made;
      { vec2 arm = position.xz - floats; float a = lilyTime * .62 + floats.x * 1.9 + floats.y * 1.3; transformed.y += lilyLevel - ${Mo.toFixed(3)} + .0016 * sin(a * 1.7) + dot(arm, vec2(sin(a), cos(a * .83))) * .018; transformed.xz += .012 * vec2(sin(a * .57), cos(a * .43)); transformed = mix(transformed, vec3(floats.x, ${(Mo-.05).toFixed(3)}, floats.y), smoothstep(${Pi[0].toFixed(1)}, ${Pi[1].toFixed(1)}, distance(cameraPosition.xz, floats))); }`),w.fragmentShader=`varying vec3 vLily;
`+w.fragmentShader.replace("#include <color_fragment>",nx)};let m=new De(f,l);return m.name="water_lilies",m.userData.pads=r.length,m.userData.flowers=c.length,f.computeBoundingSphere(),m}var Ml={toward:[-.866,-.5],run:1.02};function Vu(e,{level:t},o=!1){let n=o?9:14,r=[],i=[],a=[];for(let[u,,c,f,l]of Gu(e).pads){let m=Iu(.03,Mo-e(u,c)),w=m*Ml.run;for(let[p,_,x,g,v,b]of[[-.012,-.008,1.02,1.2,0,.34],[Ml.toward[0]*w,Ml.toward[1]*w,.84,1.1+.35*m,m/1.33,.52*Math.exp(-m*.9)]]){let S=r.length/3,E=u+p,k=c+_,z=(h,M,L)=>{r.push(E+an(M)*f*h,Mo+.0035,k+Yt(M)*f*h),i.push(v,L)};z(0,0,b);for(let[h,M]of[[x*.82,b],[x*g,0]])for(let L=0;L<n;L++)z(h,l+L/n*Tn,M);for(let h=0;h<n;h++){let M=S+1+h,L=S+1+(h+1)%n;a.push(S,L,M,M,L,M+n,L,L+n,M+n)}}}let s=new je;s.setAttribute("position",new mt(r,3)),s.setAttribute("shade",new mt(i,2)),s.setIndex(a),s.computeBoundingSphere();let d=new yt({uniforms:{lilyLevel:t},transparent:!0,depthWrite:!1,fog:!1,side:it,vertexShader:`attribute vec2 shade; uniform float lilyLevel; varying float vShade; void main() { vec3 p = position; p.y += lilyLevel - ${Mo.toFixed(3)}; float far = distance(cameraPosition.xz, p.xz); vShade = shade.y * (1. - smoothstep(${(Pi[0]*.7).toFixed(1)}, ${Pi[0].toFixed(1)}, far)); p.xz += (cameraPosition.xz - p.xz) * shade.x / (shade.x + max(.05, cameraPosition.y - p.y)); gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.); }`,fragmentShader:`varying float vShade; void main() { gl_FragColor = vec4(.010, .034, .040, vShade);
      #include <colorspace_fragment>
    }`}),y=new De(s,d);return y.name="lily_shade",y.renderOrder=2,y}var nx=`
{ float kind = floor(vLily.x + .0001), id = (vLily.x - kind) / .9; vec3 c;
  if (kind < .5) { float k = vLily.z, a = vLily.y * 6.28318, foot = fwidth(vLily.z), near = 1. - smoothstep(.05, .20, foot); float vein = abs(fract(vLily.y * 17. + .5) - .5) * 2.; vein = smoothstep(.16 + .10 * k, .02, vein) * smoothstep(.05, .3, k); float web = smoothstep(.30, .0, abs(fract(k * 7. + .25 * sin(a * 17.)) - .5)) * .3 * smoothstep(.2, .6, k);
    c = mix(vec3(.062, .170, .040), vec3(.185, .330, .070), fract(id * 7.31)); c = mix(c, vec3(.340, .390, .090), .55 * step(.86, fract(id * 13.7))); c *= .84 + .22 * k + .10 * sin(a * 3. + id * 20.); c = mix(c, c * 1.55 + .015, vein * .62 * near + web * near * .4); c = mix(c, vec3(.300, .110, .045), .70 * smoothstep(.90, 1., k + .03 * sin(a * 6. + id * 40.))); c = mix(c, vec3(.330, .245, .070), .6 * smoothstep(.55, .9, sin(a * 2. + id * 31.) * sin(k * 5. + id * 17.)));
    if (!gl_FrontFacing) c = mix(c, vec3(.260, .090, .060), .0); }
  else if (kind < 1.5) { c = mix(vec3(.360, .420, .190), vec3(.880, .760, .700), smoothstep(.05, .7, vLily.z)); }
  else if (kind < 2.5) { c = mix(vec3(.860, .610, .520), vec3(.960, .930, .850), smoothstep(.0, .55, vLily.z)); c *= .93 + .07 * sin(vLily.y * 14.) * (1. - smoothstep(.1, .4, fwidth(vLily.y))); c *= mix(.72, 1.06, smoothstep(.0, .5, vLily.z)); }
  else if (kind > 3.5) { float cell = floor(vLily.y), a = fract(sin(cell * 12.9 + id * 78.2) * 43758.5), b = fract(sin(cell * 39.3 + id * 11.1) * 24634.6), x = (fract(vLily.y) - .5) / mix(.22, .42, b); if (a > .36 || abs(x) > 1. || abs(vLily.z - .45 - .3 * (b - .5) + .15 * x * x) > .5 * max(.30, .8 * fwidth(vLily.z)) * (1. - x * x) || fwidth(vLily.z) > .55) discard; c = vec3(.300, .420, .440); }
  else c = mix(vec3(.760, .370, .030), vec3(.980, .720, .110), vLily.z);
  diffuseColor.rgb = c; }
`;var Tl=.02,Or={c:new K(31.3,11.5,-3.2),r:3.4,y0:8.5,y1:14.5};function $u(e){let t=e>>>0;return()=>{t=t+1831565813>>>0;let o=t;return o=Math.imul(o^o>>>15,o|1),o^=o+Math.imul(o^o>>>7,o|61),((o^o>>>14)>>>0)/4294967296}}var Rn=(e,t,o)=>{let n=Math.min(1,Math.max(0,(o-e)/(t-e)));return n*n*(3-2*n)};function rx(e,t={},{side:o=it,blending:n=H0}={}){return new yt({uniforms:{uColor:{value:new Kt},uColor2:{value:new Kt},uAlpha:{value:1},uT:{value:0},...t},vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`uniform vec3 uColor, uColor2; uniform float uAlpha, uT; varying vec2 vUv;
      void main(){ vec2 p = vUv; float aa = fwidth(p.x) + fwidth(p.y); vec4 o = vec4(0.); ${e}
        o.a *= uAlpha; if (o.a < 0.02) discard; gl_FragColor = o;
        #include <colorspace_fragment>
      }`,transparent:!0,depthWrite:!1,side:o,blending:n,fog:!1})}function ju({scene:e,camera:t,groundY:o,still:n=!1,lightTier:r=!1,wind:i=null,seed:a=Math.random()*1e9|0}){let s=$u(a),d=(F,q)=>F+(q-F)*s(),y=0,u=new K,c=new K;function f(F,q,V=.7){t.getWorldDirection(u),u.y=0,u.lengthSq()<1e-6&&u.set(0,0,-1),u.normalize();let fe=Math.atan2(u.x,u.z)+(s()-.5)*V,ie=d(F,q);return new K(t.position.x+Math.sin(fe)*ie,0,t.position.z+Math.cos(fe)*ie)}let l=Pu({scene:e,phone:r}),m=l.of("butterfly").map(F=>({id:F,ph:s()*10,pos:new K,vel:new K,goal:null,rest:0,h:.85,yaw:s()*6.28,perch:null,sat:0,stay:0,off:0,open:1,shown:!1,beat:s()*6.28,pace:[26,21,23,21,25,31][l.roll[F]],lift:0,nod:0,bank:0,up:0,glide:0,calm:d(1,4),kick:0,next:0,sink:0})),w={x:0,z:0,c:0};function p(F,q){let V=i?.();return w.c=V?Xf(F,q,V.x,V.y,V.z):0,w.x=V?V.x*(.08+.42*w.c):0,w.z=V?V.y*(.08+.42*w.c):0,w}function _(F,q,V){let fe=l.roll[F.id],ie=fe===1||fe>1&&fe<5;F.calm-=q,ie&&F.calm<0&&V<.6&&(F.glide=d(.3,.8),F.calm=d(1.6,5)+F.glide),F.glide=Math.max(0,F.glide-q),F.glide||(F.beat+=q*F.pace*(.82+.45*V+.1*Math.sin(y*1.3+F.ph)));let ze=Math.sin(F.beat+.55*Math.sin(F.beat)),We=F.glide>0,Ze=We?.34+.05*Math.sin(y*9+F.ph)+.1*w.c:.6+.7*ze;return F.open+=(Ze-F.open)*(We?Math.min(1,q*14):Math.min(1,q*60)),F.sink+=((We?1:0)-F.sink)*Math.min(1,q*5),F.lift=We?0:-.013*Math.sin(F.beat+.55*Math.sin(F.beat)-.5),F.nod=We?-.05:.09*Math.cos(F.beat),ze}let x=new Le,g=[],v={x0:-14,x1:38,z0:-20,z1:18},b=()=>!1;function S(F,q,V){for(let fe=0;fe<30;fe++){let ie=F?new K(F.x+d(-V,V),0,F.z+d(-V,V)):new K(d(v.x0,v.x1),0,d(v.z0,v.z1));if(!(F&&Math.hypot(ie.x-F.x,ie.z-F.z)<q)&&o(ie.x,ie.z)>.25&&!b(ie.x,ie.z))return ie}return null}let E=!1,k=!1,z=d(15,35);function h(F){let q=m[0],V=F?new K(F.x,0,F.z):S(f(5,8,.3),0,1.5);return V?(q.pos.set(V.x,o(V.x,V.z)+q.h,V.z),q.goal=S(V,1,3),k=!0,!0):!1}let M=(F,q)=>(F[0]-q[0])**2+(F[1]-q[1])**2+(F[2]-q[2])**2,L=F=>F.stay>1e5,A=null,R=null,T=d(60,150);function W(F,q,V){return M([t.position.x,t.position.y,t.position.z],F)>V*V?!1:(H.set(F[0],F[1],F[2]).applyMatrix4(x),H.z<1&&Math.abs(H.x)<q&&Math.abs(H.y)<q)}let H=new K,D=()=>{t.updateMatrixWorld(),x.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse)};function I(F,q,V){let fe=Math.hypot(V[0]-F,V[2]-q);for(let ie=0;ie<fe-.9;ie+=.3)if(b(F+(V[0]-F)*ie/fe,q+(V[2]-q)*ie/fe))return!1;return!0}let P=F=>m.some(q=>q!==F&&q.pos.distanceToSquared(t.position)<64);function G(F,q){A=F,F.perch=q,F.sat=0,F.stay=d(3,6)}function B(F){let q=F.sat>0;F.perch=null,F.sat=F.stay=F.rest=0,F.off=2.5,F.lift=F.nod=0,F.beat=1.2,F.up=.9,A===F&&(A=R=null,T=y+(q?d(150,300):d(15,40)));let V=null;for(let ie=0;ie<12&&(V=S(F.pos,3,7),!(V&&I(V.x,V.z,[F.pos.x,0,F.pos.z])));ie++);F.goal=V||S()||F.goal;let fe=Math.atan2(F.goal.z-F.pos.z,F.goal.x-F.pos.x);F.vel.set(.6*Math.cos(fe),0,.6*Math.sin(fe))}function N(){if(T=y+3,b(t.position.x,t.position.z))return;D();let F=g.filter(ie=>ie[3]>1&&M([t.position.x,t.position.y,t.position.z],ie)>1&&W(ie,.8,8)&&I(t.position.x,t.position.z,ie));if(!F.length)return;let q=F[Math.floor(s()*F.length)],V=null,fe=1/0;for(let ie of R?[R]:m){let ze=M([ie.pos.x,0,ie.pos.z],[q[0],0,q[2]]);ze<fe&&I(ie.pos.x,ie.pos.z,q)&&(fe=ze,V=ie)}if(!V){R=null;return}R=V,fe<25?G(V,q):(V.goal=new K(q[0],0,q[2]),T=y+6)}let C=[0,1,0],O={lean:0,pitch:0};function U([F,q,V],fe){let ie=Math.cos(fe),ze=Math.sin(fe);return O.lean=-Math.asin(Math.max(-1,Math.min(1,ie*F-ze*V))),O.pitch=Math.atan2(ze*F+ie*V,q),O}function $(F,q,V,fe){let ie=F.perch,ze=ie[4]?.n||C,We=ie[0]+.013*ze[0],Ze=ie[1]+.013*ze[1],Lt=ie[2]+.013*ze[2],Dt=c.set(We-F.pos.x,0,Lt-F.pos.z),tt=Dt.length(),io=0,qn=0,Gn=0;if(p(F.pos.x,F.pos.z),F.sat){F.sat+=q,F.pos.lerp(c.set(We,Ze,Lt),Math.min(1,q*5)),Gn=1,F.sat>F.shift&&(F.turn=F.yaw+d(-1.1,1.1),F.shift=F.sat+d(2.5,7)),re(F,F.turn??F.yaw,q*1.6);let so=.16+1.3*Rn(-.1,.75,Math.sin(V*.55)+.35*Math.sin(V*1.9))*(1-.75*Rn(.55,.95,w.c));F.open+=(so-F.open)*Math.min(1,q*3.2),(F.sat>F.stay||t.position.distanceToSquared(F.pos)<.12)&&B(F)}else{let so=Math.min(1.1,.22+tt*.9),R0=Math.atan2(Dt.z,Dt.x)+Math.min(1,tt)*(.8*Math.sin(V*.9)+.5*Math.sin(V*2.3));F.vel.lerp(c.set(Math.cos(R0)*so,0,Math.sin(R0)*so),Math.min(1,q*4)),tt<.25?(F.pos.x+=(We-F.pos.x)*Math.min(1,q*3.5),F.pos.z+=(Lt-F.pos.z)*Math.min(1,q*3.5)):(F.pos.addScaledVector(F.vel,q),F.pos.x+=.5*w.x*q,F.pos.z+=.5*w.z*q);let pv=Ze+Math.min(.7,tt*.6)+.06*Math.sin(V*3.1)*Math.min(1,tt);F.pos.y+=(pv-F.pos.y)*Math.min(1,q*3),F.vel.lengthSq()>1e-4&&tt>.12&&re(F,Math.atan2(-F.vel.x,-F.vel.z),q*7),F.glide=0,F.calm=Math.max(F.calm,.5),_(F,q,.5);let rl=Math.min(1,tt*6);io=F.lift*rl,qn=F.nod*rl+.22*(1-rl),Gn=1-Rn(.02,.25,tt+Math.abs(Ze-F.pos.y)),tt<.02&&Math.abs(Ze-F.pos.y)<.02&&(F.sat=.001,F.turn=F.yaw,F.shift=d(2,5))}let gr=Rn(.12,0,Math.hypot(We-F.pos.x,Lt-F.pos.z)+Math.abs(Ze-F.pos.y)),ri=U(ze,F.yaw);l.sit?.(F.id,F.perch&&ie[4]?.root?ie[4]:null,Gn),l.pose(F.id,F.pos.x,F.pos.y+io,F.pos.z,F.yaw,gr*ri.lean+.03*Math.sin(V*1.3),gr*ri.pitch+(1-gr)*(.1+qn),F.open,fe)}let re=(F,q,V)=>{F.yaw+=Math.atan2(Math.sin(q-F.yaw),Math.cos(q-F.yaw))*Math.min(1,V)},le=new K;function Q(F){if(E||(E=!0,m.forEach(q=>{let V=S();V&&(q.pos.set(V.x,o(V.x,V.z)+.85,V.z),q.goal=S(V,2,8))})),n&&!k){m.forEach(q=>l.away(q.id));return}if(!n&&y>=z&&P(null)&&(z=y+10),!n&&y>=z){let q=m[Math.floor(s()*m.length)],V=S(f(4,9,.5),0,1.5);V&&(q.goal=V),z=y+d(30,70)}!n&&g.length&&!A&&y>=T&&N(),A&&!L(A)&&(D(),W(A.perch,1.15,11)||B(A)),m.forEach((q,V)=>{if(!q.goal)return;let fe=y+q.ph,ie=q.perch,ze=!n||q===m[0]||L(q)?1:0;if(ie){$(q,F,fe,ze);return}p(q.pos.x,q.pos.z),l.sit?.(q.id,null);let We=c.set(q.goal.x-q.pos.x,0,q.goal.z-q.pos.z),Ze=We.length();Ze<.6&&(q.rest+=F,q.rest>d(.5,3)&&(q.goal=(P(q)?S(t.position,10,22):s()<.75?S(q.pos,2,7):S())||q.goal,q.rest=0)),(q.next-=F)<0&&(q.next=d(.25,1.3),q.kick=d(-1,1),q.up=d(-.1,.28));let Lt=Math.atan2(We.z,We.x)+(q.off>0?.3:1)*(.8*Math.sin(fe*.9)+.5*Math.sin(fe*2.3+V)+q.kick),Dt=(Ze<.6?.35:1.1)*(.75+.35*Math.sin(fe*3.1));if(q.vel.lerp(le.set(Math.cos(Lt)*Dt+w.x,0,Math.sin(Lt)*Dt+w.z),Math.min(1,F*3.6)),q.off=Math.max(0,q.off-F),q.off>0)q.pos.addScaledVector(q.vel,F);else if(b(q.pos.x,q.pos.z)){let so=S();so&&(q.pos.set(so.x,o(so.x,so.z)+q.h,so.z),q.goal=S(so,2,8)||so)}else b(q.pos.x+q.vel.x*F,q.pos.z+q.vel.z*F)?(q.vel.multiplyScalar(-.6),q.goal=S(q.pos,2,7)||S()||q.goal):q.pos.addScaledVector(q.vel,F);b(q.goal.x,q.goal.z)&&(q.goal=S(q.pos,2,7)||S()||q.goal);let tt=o(q.pos.x,q.pos.z);!(tt>.1)&&q.goal&&(q.goal=S(q.pos,0,4)||S());let qn=Math.max(tt,.02)+q.h+.26*Math.sin(fe*.8+V)+(q.up||0)-.22*q.sink,Gn=qn-q.pos.y;_(q,F,Rn(-.15,.45,Gn)),q.pos.y+=Gn*Math.min(1,F*(q.glide?1.6:3.4));let gr=q.yaw;q.vel.lengthSq()>.001&&re(q,Math.atan2(-(q.vel.x-w.x),-(q.vel.z-w.z)),F*9);let ri=Math.max(-.6,Math.min(.6,Math.atan2(Math.sin(q.yaw-gr),Math.cos(q.yaw-gr))/Math.max(F,.004)*.16));q.bank=(q.bank||0)+(ri-(q.bank||0))*Math.min(1,F*7),l.pose(q.id,q.pos.x,q.pos.y+q.lift,q.pos.z,q.yaw,q.bank+.06*Math.sin(fe*1.7),.12+q.nod+.25*Math.max(-.4,Math.min(.6,Gn)),q.open,ze)})}let oe=l.of(rn).map(F=>({id:F,pos:new K,yaw:0,from:new K,to:new K,t0:0,hold:0})),te=null,J=d(8,18);function he(){t.getWorldDirection(u);let F=Ll.filter(({at:[q,V]})=>{let fe=q-t.position.x,ie=V-t.position.z,ze=Math.hypot(fe,ie);return ze>2&&ze<24&&(fe*u.x+ie*u.z)/ze>.3});if(F.length){let{at:[q,V]}=F[Math.floor(s()*F.length)];return new K(q,Tl,V)}for(let q=0;q<24;q++){let V=f(3,16,1.1),fe=o(V.x,V.z);if(fe>-.25&&fe<.18)return V.y=Math.max(fe,Tl),V}return null}function X(F){let q=F||he();if(!q)return!1;let V=s()<.6?1:2;return te={t0:y,dur:d(26,48),c:q,n:V},oe.forEach((fe,ie)=>{let ze=d(0,6.283);fe.to.set(q.x+d(-1,1),q.y+d(.9,1.4),q.z+d(-1,1)),fe.from.set(fe.to.x+7*Math.cos(ze),fe.to.y+1.2,fe.to.z+7*Math.sin(ze)),fe.t0=y,fe.dur=1.3,fe.hold=d(.6,2),fe.pos.copy(fe.from),fe.yaw=Math.atan2(fe.from.x-fe.to.x,fe.from.z-fe.to.z),fe.look=0,ie>=V&&l.away(fe.id)}),!0}let ee=0;function Y(){let F=Math.min(.1,Math.max(0,y-ee));if(ee=y,!te){!n&&y>=J&&!X()&&(J=y+10);return}let q=y-te.t0;if(q>te.dur){te=null,oe.forEach(V=>l.away(V.id)),J=y+d(14,40);return}oe.forEach((V,fe)=>{if(fe>=te.n)return;let ie=(y-V.t0)/V.dur;if(ie>=1&&y-V.t0>V.dur+V.hold){V.from.copy(V.pos);let io=te.c;V.to.set(io.x+d(-2.2,2.2),0,io.z+d(-2.2,2.2)),V.to.y=Math.max(o(V.to.x,V.to.z),Tl)+d(.85,1.5),q>te.dur-2&&(V.to.y+=6),V.t0=y,V.dur=.24+.1*V.to.distanceTo(V.from),V.hold=s()<.3?d(.12,.4):d(.7,2.6),V.look=d(-1.1,1.1)}let ze=1-Math.pow(1-Math.min(1,ie),2.4),We=Rn(1,1.6,ie);V.pos.lerpVectors(V.from,V.to,ze),p(V.pos.x,V.pos.z);let Ze=y*(1.3+.23*fe)+fe*2.1;V.pos.x+=We*(.1*w.x+.05*Math.sin(Ze)),V.pos.z+=We*(.1*w.z+.05*Math.sin(Ze*.81+1)),V.pos.y+=We*(.035*Math.sin(Ze*1.37)+.008*Math.sin(y*11+fe));let Lt=V.to.x-V.from.x,Dt=V.to.z-V.from.z;if(Lt*Lt+Dt*Dt>1e-6){let io=Math.atan2(-Lt,-Dt)+(ie>1.35?V.look:0);V.yaw+=Math.atan2(Math.sin(io-V.yaw),Math.cos(io-V.yaw))*(1-Math.exp(-F*(ie>1?5:14)))}let tt=ie>0&&ie<1.2?Math.sin(ie/1.2*6.283):0;l.pose(V.id,V.pos.x,V.pos.y,V.pos.z,V.yaw,.12*Math.sin(y*2.1+fe)*We,-.3*tt,1,Math.max(0,Math.min(1,q/.25,(te.dur-q)/.8)))})}let Z=!1;function ce(F){Z=F}let pe=`
    vec2 q = (p - .5) * 2.; float saw = abs(fract(q.y * 7. + abs(q.x) * 1.5) - .5), rib = q.x - .10 * sin(q.y * 2.2), lit = step(0., rib);
    float d = abs(rib) / (.60 * (1. - q.y * q.y) * (1. - .25 * q.y) + .07 * saw + .001), stem = step(q.y, -.80) * (1. - smoothstep(.03, .03 + 2. * aa, abs(rib)));
    o.a = max((1. - smoothstep(1. - aa * 4., 1. + aa * 4., d)) * step(-.90, q.y), stem);
    float fine = 1. - smoothstep(.02, .10, aa), vein = max(1. - smoothstep(.02, .06, abs(rib)), .5 * (1. - smoothstep(.03, .10, abs(fract(q.y * 3.5 - abs(rib) * 1.6) - .5)))) * fine;
    float dry = step(1.15, d + .55 * sin(q.y * 9. + rib * 5.) * .5 + .4 * q.y);
    o.rgb = uColor * mix(vec3(.62, .66, .74), vec3(1.22, 1.16, .98), lit); o.rgb = mix(o.rgb, o.rgb * vec3(1.25, .72, .45), .8 * dry); o.rgb = mix(o.rgb, uColor * 1.5, .55 * vein);`,ge=Array.from({length:5},()=>{let F=rx(pe),q=new De(new yo(.13,.21),F);return q.visible=!1,e.add(q),{l:q,m:F,st:null}}),me=d(60,180);function j(F){let q=ge.find(ze=>!ze.st);if(!q)return;let V=d(0,Math.PI*2),fe=Or.r*Math.sqrt(s()),ie=F||new K(Or.c.x+Math.cos(V)*fe,d(Or.y0,Or.y1),Or.c.z+Math.sin(V)*fe);q.st={t0:y,p0:ie.clone(),fall:d(.55,.85),sway:d(.25,.5),per:d(1.3,2.2),ph:d(0,6),a:d(0,6.283),turn:d(-1.1,1.1),tilt:d(.7,1.15),drift:new ke(d(-.1,.12),d(-.12,.12)),gone:new ke,landed:-1,lie:new Bt},q.m.uniforms.uColor.value.set(s()<.6?"#7d9a3c":s()<.5?"#b7a640":"#a7863a"),q.l.visible=!0,q.l.position.copy(ie)}let ne=0,se=new K,we=new K(0,1,0),ye=new Bt,Ne=new Bt().setFromAxisAngle(new K(1,0,0),-Math.PI/2);function Te(){let F=Math.min(.1,Math.max(0,y-ne));ne=y,!n&&y>=me&&(t.position.distanceTo(Or.c)<70&&j(),me=y+d(120,300)),ge.forEach(q=>{let V=q.st;if(!V)return;let fe=y-V.t0;if(V.landed<0){let ie=V.p0.y-V.fall*fe;p(q.l.position.x,q.l.position.z),V.gone.x+=(V.drift.x+1.5*w.x)*F,V.gone.y+=(V.drift.y+1.5*w.z)*F;let ze=fe*6.283/V.per+V.ph,We=Math.sin(ze),Ze=Rn(0,.8,fe),Lt=Math.cos(V.a+.25*fe*V.turn),Dt=Math.sin(V.a+.25*fe*V.turn),tt=V.p0.x+V.gone.x+V.sway*Ze*We*Lt,io=V.p0.z+V.gone.y+V.sway*Ze*We*Dt,qn=o(tt,io)+.03;ie+=.45*V.sway*Ze*We*We,q.l.position.set(tt,Math.max(ie,qn),io),q.l.quaternion.setFromAxisAngle(se.set(-Dt,0,Lt),V.tilt*Ze*(We+.18*Math.sin(ze*2.7))).multiply(ye.setFromAxisAngle(we,V.ph+V.turn*fe+.5*We)).multiply(Ne),ie<=qn&&(V.landed=y,V.lie.setFromAxisAngle(se,d(-.25,.25)).multiply(ye).multiply(Ne))}else{let ie=(y-V.landed)/6;q.l.quaternion.slerp(V.lie,1-Math.exp(-F*9)),q.m.uniforms.uAlpha.value=1-Rn(.5,1,ie),ie>1&&(q.st=null,q.l.visible=!1,q.m.uniforms.uAlpha.value=1)}})}let Se=null,Ee=null,Re=null,Ve=!1,Ue=!1,Ye=!1,Vt=d(6,12),ut={get flying(){return Ve},get gulls(){return Se},others:!1,day(F){Se?.day(F)},lit(F){ut.by=F,Se?.lit(F)},by:null},Wt=()=>{Ee||=lt(()=>import("./island-gulls-RAXK3473.js"),"the gulls").then(({createIslandGulls:F})=>{Se=F({scene:e,camera:t,phone:r,rand:s,...Re}),Se.lit(ut.by)}).catch(F=>console.warn("the gulls did not load; none fly",F))};function $t(){if(!(!Re||n&&!Ye)){if(!Se){(Ue||y>Vt-4)&&Wt();return}!Ve&&Se.ready&&(Ue||y>=Vt&&!Z&&!ut.others)&&(Ue=!1,Ve=!0,Se.start(y)),!Se.update(y,ut.others)&&Ve&&(Ve=!1,Vt=y+d(25,50))}}for(let F of[l.mesh,l.wings])F.userData.soon=!0;let Ho=null,Fn=null,In=!1;function bn(){let F=t.position,q=(!n||In)&&!Z&&F.x>0&&F.x<42&&F.y<9&&Math.abs(F.z)<21;q&&Xo(),Ho?.update(y,q)}function Xo(){return Fn||=lt(()=>import("./seeds-GWU4HUGW.js"),"the seeds").then(({createSeeds:F,SEEDS:q})=>{let V=$u(361),fe=[];for(let ie=0;ie<q[r?"light":"full"];ie++){let ze=12+17*V(),We=15*V()-8,Ze=o(ze,We);Ze>.2&&fe.push(ze,Ze+.22,We)}return fe.length?(Ho=F(fe,{wind:i,all:l.all}),Ho.points.visible=!1,e.add(Ho.points),Ho.points):null}).catch(F=>(console.warn("no seeds fly",F),null))}function aa(F){l.held||(l.clock.value=y%512,Q(F),Y(),l.show())}function oi(F){n||(y+=F),bn(),aa(F),Te(),$t()}function nl(F,q){F==="seeds"?(In=!0,bn()):F==="butterflies"?h(q&&new K(...q)):F==="settle"?m.forEach((V,fe)=>{let ie=g.filter(We=>We[3]>1);q&&ie.sort((We,Ze)=>M(We,q)-M(Ze,q));let ze=ie.at((fe*5+3)%11);ze&&(k=!0,V.goal=new K(ze[0],ze[1],ze[2]),V.pos.set(ze[0],ze[1]+.012,ze[2]),V.yaw=fe*2.1,G(V,ze),V.sat=.001,V.stay=1e6,V.pos.y=ze[1])}):F==="dragonflies"?X(q&&new K(...q)):F==="leaf"?j(q&&new K(...q)):F==="flock"?(Ue=Ye=!0,$t()):F==="gull"&&(Ye=!0,Wt(),Se?.visit.now(y))}function ni(F){y+=F,bn(),aa(F),Te(),$t()}return{update:oi,show:nl,step:ni,sow:Xo,setQuiet:ce,overPost(F){Re=F},setKeepOut(F){b=F},setPerches(F){g=F},insects:l,get t(){return y},parts:{flies:m,darters:oe,leaves:ge,flock:ut}}}var Ku=`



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
 return windRotation(uGustDir.xy,.034*g*_bmeta.y*_bmeta.z)*branchRotation(_bmeta,.32);
}
mat3 shootRotation() {
 float g=treeGust(_sroot,1.1)-.22*treeGust(_sroot,3.6);
 return windRotation(uGustDir.xy,.036*g*_smeta.y*_smeta.z)*branchRotation(vec3(_bmeta.x,_smeta.yz),.26);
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
`;function Ci(e,t){let[o,n]=t.transition,r=Math.max(0,Math.min(1,(e-o)/(n-o)));return e*(1-t.reduction*r*r*(3-2*r))}function ax(e,t,o){let n=o.originalGround,r=Math.max(0,Math.min(n.N-1,(e-n.x0)/n.cw-.5)),i=Math.max(0,Math.min(n.N-1,(t-n.z0)/n.ch-.5)),a=Math.min(n.N-2,Math.floor(r)),s=Math.min(n.N-2,Math.floor(i)),d=r-a,y=i-s,u=n.h[s*n.N+a],c=n.h[s*n.N+a+1],f=n.h[(s+1)*n.N+a],l=n.h[(s+1)*n.N+a+1];return(u+(c-u)*d)*(1-y)+(f+(l-f)*d)*y}function Xu(e,t,o){if(e.userData.terrainProfile===o.version){console.info("terrain: baked profile "+o.version);return}e.updateMatrixWorld(!0);for(let[i,a]of Object.entries(o.offsets)){let s=e.getObjectByName(i);if(!s)throw Error("Missing grounded landmark: "+i);let d=new t.Vector3(0,a,0);if(s.parent){let y=s.parent.matrixWorld.clone().invert();d.applyMatrix3(new t.Matrix3().setFromMatrix4(y))}s.position.add(d)}e.updateMatrixWorld(!0);let n=e.getObjectByName("WEB_island");if(!n)throw Error("Missing island");let r=new t.Vector3;n.traverse(i=>{if(!i.isMesh)return;let a=i.material.name==="WEB_island_mat",s=i.matrixWorld.clone().invert(),d=i.geometry.attributes.position;for(let y=0;y<d.count;y++){if(r.fromBufferAttribute(d,y).applyMatrix4(i.matrixWorld),a)r.y=Ci(r.y,o);else{let u=ax(r.x,r.z,o);r.y+=Ci(u,o)-u}r.applyMatrix4(s),d.setXYZ(y,r.x,r.y,r.z)}d.needsUpdate=!0,a&&i.geometry.computeVertexNormals(),i.geometry.computeBoundingBox(),i.geometry.computeBoundingSphere()}),e.userData.terrainProfile=o.version}var Pr={full:-.015,phone:-.05,view:-.1},ix=[[.1,10.1,.62],[1.2,9.05,.6],[1.75,10.3,.56],[-.8,9.15,.56],[.85,8,.56]],Yu=`

float crownWhole(vec3 p){
  float tower=smoothstep(11.7,12.9,p.y);
  return clamp(mix(.115*(p.x-30.2)+.115*(p.y-9.9),.24*(p.x-32.7)+.15*(p.y-13.7),tower)-.34*(1.-smoothstep(6.8,8.2,p.y)),-.46,.38);
}

float crownHold(vec3 p){
  vec2 o=p.xz-vec2(30.2,-3.); float d=dot(o,vec2(-.633,.774)), u=dot(o,vec2(.774,.633)), h=p.y+.45*(d-1.5);
  float r=length(vec2(u+.5,h-8.6)/vec2(2.9,2.2))+.07*sin(2.9*u+1.7*h);
  return (1.-.26*smoothstep(.55,.72,r)-.74*smoothstep(.76,1.,r))*smoothstep(-3.3,-2.3,d);
}

float crownFound(vec3 p,float r){
  vec2 o=p.xz-vec2(30.2,-3.); float d=dot(o,vec2(-.633,.774)); if(d<-.6) return 0.;
  vec2 at=vec2(dot(o,vec2(.774,.633)),p.y+.45*(d-1.5)); float best=9.;
  ${ix.map(([e,t,o])=>`{ vec2 q=(at-vec2(${e.toFixed(2)},${t.toFixed(2)}))/${o.toFixed(2)}; q=vec2(.82*q.x-.57*q.y,1.5*(.57*q.x+.82*q.y)); best=min(best,dot(q,q)); }`).join(`
  `)}
  return step(best+1.25*r,1.05);
}

float crownLit(vec3 p,float side,float clump,float r,float fine){
  vec2 xy=vec2(p.x+.4*p.z,p.y);
  vec4 stroke=textureLod(uGardenBrush,vec2(dot(xy,vec2(.86,-.51))*.060,dot(xy,vec2(.51,.86))*.33),0.);
  float lit=.74*clump+.30*side+crownWhole(p)-.09+1.10*(stroke.r-.5)+.05*(r-.5);
  lit+=fine*(fine>0.?mix(.08,1.,smoothstep(-.62,-.06,lit)):1.);
  return lit-.96*crownHold(p)*max(0.,lit+.42);
}

vec3 crownBelly(vec3 p,float side,float clump,float sky,float r){
  vec2 xy=vec2(p.x+.4*p.z,p.y);
  vec4 dab=textureLod(uGardenBrush,vec2(dot(xy,vec2(.94,.34))*.21+.37*clump,dot(xy,vec2(-.34,.94))*.33),0.);
  float top=smoothstep(-.05,.75,sky+.35*(dab.g-.5)+.14*(r-.5)),turned=smoothstep(.42,.72,dab.g+.14*(r-.5)+.10*clump),cool=(1.-smoothstep(27.2,30.4,p.x+.35*max(p.y-11.,0.)))*(1.-smoothstep(-.2,.6,side));
  vec3 belly=mix(vec3(.0125,.0165,.0065),mix(vec3(.046,.058,.022),vec3(.034,.079,.054),cool),turned);


  float behind=1.-smoothstep(-.50,-.05,side);
  return mix(belly,mix(belly*.72,mix(vec3(.076,.098,.032),vec3(.047,.109,.060),cool),.76*top),behind);
}
`,Zu=`
vec3 crownTone(vec3 belly,float lit){

  vec3 c=mix(mix(vec3(.0050,.0135,.0095),belly,smoothstep(-.90,-.66,lit)),mix(vec3(.050,.106,.043),vec3(.096,.116,.026),smoothstep(-.24,-.10,lit)),smoothstep(-.38,-.24,lit));
  c=mix(c,vec3(.268,.290,.044),smoothstep(-.02,.12,lit));
  return mix(c,vec3(.455,.440,.060),smoothstep(.38,.52,lit));
}
`;var Rl={_broot:0,_bmeta:3,_sroot:6,_smeta:9,_leaf_pivot:12,_leaf_axis:15,_leaf_seed:18},Al=new Map,Dl=(e,t)=>!!(e.attributes[t]||e.userData.treeRows&&t in Rl);function Qu(e,t){let o=e.attributes[t],n=e.userData.treeRows;if(o)return o;if(!n||!(t in Rl))return null;let r=Rl[t],{rows:i,ids:a}=n,s=(d,y)=>i[a.getX(d)*20+r+y];return{count:a.count,getX:d=>s(d,0),getY:d=>s(d,1),getZ:d=>s(d,2)}}function Ju(e,t,o){if(Al.get(t)?.rows!==o){let r=Math.ceil(o.length/4/1024),i=new Float32Array(1024*r*4);i.set(o);let a=new bo(i,1024,r,Yo,ii);a.magFilter=a.minFilter=vo,a.needsUpdate=!0,Al.set(t,{rows:o,uniforms:{uTreeTab:{value:a},uTreeTabW:{value:1024}}})}e.userData.treeTable=t,e.userData.treeRows={rows:o,ids:e.attributes._tree_id}}var Bl=e=>e.userData.treeRows?Al.get(e.userData.treeTable).uniforms:null;var Hl=[0,2,3,0,3,4,0,4,1,0,6,5,0,7,6,0,1,7],sx=[0,3,4,0,4,1,0,7,6,0,1,7],lx=[0,3,1,0,1,6],Nl=.72,Co=[Hl,sx,lx],sn=Hl.length,em=sn/3;function tm(e,t){let o=0,n=e.length*em;for(;o<n;){let r=o+n>>1;e[r/em|0]>t?n=r:o=r+1}return o*3}function om(e,t,o){let n=e.index.array,r=n.length/sn;if(!r||r>65536||!Number.isInteger(r))return null;let i=new Uint32Array(r),a=new Float32Array(r);for(let m=0;m<r;m++){let w=m*sn,p=n[w];for(let x=1;x<sn;x++)if(n[w+x]!==p+Hl[x])return null;let _=Math.min(4095,Math.max(0,t(p)*4096|0));i[m]=_<<16|m}i.sort();for(let m=0;m<r;m++)a[m]=t(n[(i[m]&65535)*sn]);let s=tm(a,o),d=s/sn,y=[],u=0,c=Math.ceil(d*Nl),f=m=>m===2?c:d;Co.forEach((m,w)=>{y.push(u),u+=f(w)*m.length});let l=new n.constructor(u);for(let m=0;m<d;m++){let w=n[(i[m]&65535)*sn];Co.forEach((p,_)=>{if(m<f(_))for(let x=0;x<p.length;x++)l[y[_]+m*p.length+x]=w+p[x]})}return e.setIndex(new e.index.constructor(l,1)),{split:s,seeds:a,at:y,lasts:c}}function Wl(e,{split:t,seeds:o,at:n,lasts:r},i,a,s){let d=tm(o,i)/sn,y=s?2:Math.min(2,Math.floor(a)),u=Co[y].length,c=y<2&&d*sn===t?Math.floor(d*(a-y)):0;y===2?e.setDrawRange(n[2],Math.min(d,r)*u):e.setDrawRange(n[y]+c*u,(d-c)*u+(c?Math.min(c,y===1?r:c)*Co[y+1].length:0))}var{sin:Jn,cos:Ii,min:qi,max:Cr,abs:Cl,hypot:Gi,PI:nm,exp:cx,log:iw,floor:rm,round:ya}=Math,Ui=(e,t=0,o=1)=>qi(o,Cr(t,e)),ln=(e,t,o)=>e+(t-e)*o,Ol=1/2048,Pl=[[7,9],[6,8],[6,8]],am=[.165,.285],fx=e=>()=>{e=e+1831565813|0;let t=Math.imul(e^e>>>15,1|e);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296},wa=(e,t)=>[e[1]*t[2]-e[2]*t[1],e[2]*t[0]-e[0]*t[2],e[0]*t[1]-e[1]*t[0]],ba=(e,t)=>e[0]*t[0]+e[1]*t[1]+e[2]*t[2],Ct=e=>{let t=Gi(e[0],e[1],e[2])||1;return[e[0]/t,e[1]/t,e[2]/t]};function sm(e,t){let o=new DataView(t).getUint32(0,!0),n=JSON.parse(new TextDecoder().decode(new Uint8Array(t,4,o))),r=new Uint8Array(n.points*8),i=new Uint8Array(n.chains*8);e.decodeVertexBuffer(r,n.points,8,new Uint8Array(t,4+o,n.a)),e.decodeVertexBuffer(i,n.chains,8,new Uint8Array(t,4+o+n.a,n.b));let a=new Int16Array(r.buffer),s=new Uint16Array(i.buffer),d=[],y=0;for(let u=0;u<n.chains;u++){let c=[];for(let f=0;f<s[u*4];f++,y++)c.push([a[y*4]*Ol+Jo[0]+1.5,a[y*4+1]*Ol+Jo[1]+9,a[y*4+2]*Ol+Jo[2],.001*cx(a[y*4+3]/4096)]);d.push({P:c,row:s[u*4+1],leafy:s[u*4+2]>0,hand:s[u*4+2]-1,lobe:s[u*4+3]})}return{lobes:n.lobes,rows:n.rows,chains:d}}var Fi=Ct([.84,.242,.485]);function ux(e,t,o,n,r){let i=fx(n*7919+17),a=e.P,s=a.length,d=a[s-1],y=l=>{let m=qi(l*(s-1),s-1.001),w=rm(m);return[0,1,2].map(p=>ln(a[w][p],a[w+1][p],m-w))},u=i()<.5?1:-1,c=Ct([(d[0]-t[0])/t[3]**2,(d[1]-t[1])/t[4]**2,(d[2]-t[2])/t[5]**2]),f=ln(.82,1.18,i());for(let l=0;l<3;l++){let m=l>0,w=Pl[l][0]+rm(i()*(Pl[l][1]-Pl[l][0]+1)),p=m?ln(.16,.44,i())+.3*(l-1):.3,_=y(p),x=m?_:y(.7),g=m?d:y(1),v=Ct([0,1,2].map(R=>(x[R]-o[R])/o[3])),b=Ct([0,1,2].map(R=>v[R]*.7+c[R]*.7)),S=Ct([0,1,2].map(R=>b[R]+Fi[R]*.22+(R===1?.42:0)+(i()-.5)*.5)),E=Ct([0,1,2].map(R=>g[R]-_[R])),k=[0,1,2].map(R=>E[R]*(m?.35:1)+b[R]*.25+(R===1?-.42:0)+(R===0?.16:0)),h=(R=>{let T=ba(R,S);return Ct(R.map((W,H)=>W-S[H]*T))})(k),M=wa(S,h),L=m?Ct(h.map((R,T)=>R*.55+M[T]*u*(l===1?.85:-.85))):h,A=wa(S,L);for(let R=0;R<w;R++){let T=R===w-1,W=R/(w-1),H=T?0:R%2?1:-1,D=m?(W-.5)*2.1:H*ln(1.02,.52,W),I=m?_.map(($,re)=>$+L[re]*.035*i()):y(ln(p,1,W)),P=(i()-.5)*.75,G=Ii(D+(i()-.5)*.26),B=Jn(D+(i()-.5)*.26),N=Ct([0,1,2].map($=>L[$]*G+A[$]*B+S[$]*(.04+.1*i())+($===1?-.16:0))),C=[0,1,2].map($=>S[$]-A[$]*(H*.12+P)+(i()-.5)*.22),O=ba(C,N),U=Ct(C.map(($,re)=>$-N[re]*O));r({at:I,axis:N,normal:U,long:ln(am[0],am[1],i())*f*(T?1.15:1-.16*Cl(W-.45)),wide:ln(.28,.37,i()),seed:i(),bend:ln(.15,.6,i()),fold:ln(.06,.26,i()),out:b,mid:x})}}}var im=Ct([Fi[0],Fi[1]+.75,Fi[2]]),mx=(e,t)=>{let o=9;for(let n of t)o=qi(o,Gi((e[0]-n[0])/n[3],(e[1]-n[1])/n[4],(e[2]-n[2])/n[5]));return Ui((.9-o)/.34)},dx=(e,t,o)=>{let n=[(e[0]-t[0])/t[3],(e[1]-t[1])/t[4],(e[2]-t[2])/t[5]],r=o?[0,1,2].map(i=>(e[i]-o[i])/o[3]):[0,0,0];return Ui(ba(n,im)*.85+ba(r,im)*.72,-1,1)},px=Ct([-.7,.7,-.1]),hx=(e,t)=>Ui(ba([0,1,2].map(o=>(e[o]-t[o])/t[o+3]),px),-1,1),vx=(e,t)=>ya((t*.5+.5)*255)*4+e,cn={along:[0,1,.12,.4,.74,.12,.4,.74,.04,.25,.58,.88,.04,.25,.58,.88],across:[0,0,-.62,-1,-.64,.62,1,.64,-.36,-.9,-.9,-.36,.36,.9,.9,.36]};function xx(e,t){let o=[];for(let n of e)if(n.leafy){let r=o[n.hand]||={s:[0,0,0],n:0,tips:[],lobe:t[n.lobe]},i=n.P.at(-1);for(let a=0;a<3;a++)r.s[a]+=i[a];r.n++,r.tips.push(i)}return o.map(n=>{let r=n.s.map(d=>d/n.n),i=n.lobe,a=Ct([0,1,2].map(d=>(r[d]-i[d])/i[d+3]**2)),s=.3;for(let d of n.tips)s=Cr(s,Gi(d[0]-r[0],d[1]-r[1],d[2]-r[2]));return[...r.map((d,y)=>d-a[y]*.22*s-(y===1?.06:0)),s+.06]})}function gx({chains:e,lobes:t,rows:o},n=1){let r=[],i=xx(e,t);e.forEach((w,p)=>{w.leafy&&ux(w,t[w.lobe],i[w.hand],p,_=>{_.seed<=n&&r.push({..._,row:w.row,lobe:t[w.lobe],hand:i[w.hand]})})});let a=r.length,s=Co[0],d=cn.along.length,y=new Float32Array(a*d*3),u=new Int8Array(a*d*4),c=new Uint16Array(a*d*2),f=new Uint16Array(a*d),l=new Uint32Array(a*s.length),m=new Float32Array((o.length+a)*20);return o.forEach((w,p)=>m.set(w,p*20)),r.forEach((w,p)=>{let{at:_,axis:x,normal:g,long:v,wide:b,bend:S,fold:E}=w,k=wa(x,g),z=o.length+p,h=z*20,M=mx(w.mid,t);m.set(o[w.row],h),m.set(_,h+12),m.set(x,h+15),m[h+18]=w.seed,m[h+19]=vx(Cr(-1,dx(w.mid,w.lobe,w.hand)-.95*M),Cr(-1,hx(w.mid,w.lobe)-.55*M));for(let L=0;L<d;L++){let A=p*d+L,R=cn.along[L],T=cn.across[L],W=S*R,H=Ii(W),D=Jn(W),I=v*b*Cl(T),P=Math.sign(T);for(let G=0;G<3;G++)y[A*3+G]=_[G]+v*R*(x[G]*H-g[G]*D*.55)+k[G]*P*I*Ii(E)+g[G]*I*Jn(E),u[A*4+G]=ya(Ui((g[G]*H+x[G]*D)*.94-k[G]*P*Jn(E),-1,1)*127);c[A*2]=ya((T*.5+.5)*65535),c[A*2+1]=ya(R*65535),f[A]=z}for(let L=0;L<s.length;L++)l[p*s.length+L]=p*d+s[L]}),{n:a,position:y,normal:u,uv:c,id:f,index:l,table:m}}function yx({chains:e},t=!1){let o=[],n=[],r=[],i=[],a=[],s=[],d=[],y=[],u=0;for(let c of e){let f=c.P[0][3],l=t?f>.1?9:f>.045?6:f>.016?4:3:f>.1?14:f>.045?9:f>.016?6:3,m=t&&c.leafy?[c.P[0],c.P.at(-1)]:c.P,w=m.length,p=null,_=0;for(let x=0;x<w;x++){let g=m[Cr(0,x-1)],v=m[qi(w-1,x+1)],b=Ct([v[0]-g[0],v[1]-g[1],v[2]-g[2]]);p||(p=Cl(b[1])<.9?[0,1,0]:[1,0,0]);let S=Ct(wa(b,p)),E=wa(S,b);p=E,x&&(_+=Gi(m[x][0]-m[x-1][0],m[x][1]-m[x-1][1],m[x][2]-m[x-1][2]));for(let k=0;k<=l;k++){let z=k/l*2*nm,h=Ii(z),M=Jn(z),L=m[x][3]*(f>.045?1+.07*Jn(3*z+_*1.7)+.05*Jn(5*z-_*2.3):1);for(let A=0;A<3;A++){let R=S[A]*h+E[A]*M;o.push(m[x][A]+R*L),n.push(ya(R*127))}n.push(0),r.push(k/l*2*nm*Cr(.05,f)*.97,_*.16),i.push(c.row),a.push(m[x][3]),s.push(36+h*f,9.6+_*1.05+c.row*1.3,M*f)}if(x)for(let k=0;k<l;k++){let z=u+(x-1)*(l+1)+k,h=z+l+1,M=[z,z+1,h,h,z+1,h+1];d.push(...M),f>.02&&y.push(...M)}}u+=w*(l+1)}return{position:Float32Array.from(o),normal:Int8Array.from(n),uv:Float32Array.from(r),id:Uint16Array.from(i),girth:Float32Array.from(a),grain:Float32Array.from(s),near:Uint32Array.from(d),far:Uint32Array.from(y)}}function lm(e,{keep:t,phone:o}){let n=gx(e,t),r=yx(e,o),i=new je,a=new je,s=(d,y,u,c,f=!1)=>d.setAttribute(y,new be(u,c,f));s(i,"position",r.position,3),s(i,"normal",r.normal,4,!0),s(i,"uv",r.uv,2),s(i,"_tree_id",r.id,1),s(i,"_girth",r.girth,1),s(i,"color",Uint8Array.from({length:r.girth.length*4},(d,y)=>y%4===3?255:o1[y%4]*255*n1(r.position[(y>>2)*3+1])),4,!0),s(i,"_grain",r.grain,3),i.setIndex(new be(r.near,1)),s(a,"position",n.position,3),s(a,"normal",n.normal,4,!0),s(a,"uv",n.uv,2,!0),s(a,"_tree_id",n.id,1),a.setIndex(new be(n.index,1));for(let d of[i,a])Ju(d,"crown",n.table),d.computeBoundingBox(),d.computeBoundingSphere();return{wood:i,leaf:a,far:new be(r.far,1),box:new Qe(new K(...Jo)).union(i.boundingBox).union(a.boundingBox),leaves:n.n}}var Fr=[2,0,8,3,2,9,4,3,10,1,4,11,0,5,12,5,6,13,6,7,14,7,1,15],cm=4.5,fm=2600,Vi=Fr.reduce((e,t,o)=>{if(o%3||o>=12)return e;let[n,r,i]=Fr.slice(o,o+3),a=s=>((s[n]+s[r])/2/s[i]).toFixed(4);return e.push(`${a(cn.across)},${a(cn.along)}`),e},[]);function wx(e,t,o,n){let r=e.length/3,i=[],a=new Uint32Array(33),s=o,d=y=>{let u=e[y*3]-t.x,c=e[y*3+1]-t.y,f=e[y*3+2]-t.z;return u*u+c*c+f*f};for(let y=0;y<r;y++){let u=Math.sqrt(d(y))/o;u<1&&a[Math.floor(u*32)+1]++}for(let y=1,u=0;y<33;y++){if(u+a[y]>n){s=o*(y-1+(n-u)/a[y])/32;break}u+=a[y]}for(let y=0;y<r&&i.length<n;y++)d(y)<s*s&&i.push(y);return i.reach=s,i}var Fl={value:0},um=`uniform float uLeafRim;
vec3 leafRim(int id,vec3 p,vec3 at,vec3 axis){
  int c=id&15; if(c<8) return p;
  c&=3; vec2 k=c==0?vec2(${Vi[0]}):c==1?vec2(${Vi[1]}):c==2?vec2(${Vi[2]}):vec2(${Vi[3]});
  k=mix(k,vec2(1.),1.-smoothstep(.6,1.,distance(at,cameraPosition)/max(uLeafRim,.01)));
  vec3 v=p-at, a=axis*dot(v,axis); return at+a*k.y+(v-a)*k.x;
}
`;function mm(e,t=Fl){let o=e.geometry,n=cn.along.length,{rows:r,ids:i}=o.userData.treeRows,a=i.count/n,s=new Float32Array(a*3);for(let m=0;m<a;m++){let w=i.getX(m*n)*20+12;for(let p=0;p<3;p++)s[m*3+p]=r[w+p]}let d=new je,y=new be(new Uint32Array(fm*Fr.length),1);Object.assign(d.attributes,o.attributes),d.userData={...o.userData,dynamic:!0},d.setIndex(y),d.boundingSphere=o.boundingSphere,d.boundingBox=o.boundingBox,d.setDrawRange(0,0);let u=new De(d,e.material),c=new K,f=new K(1e6,0,0);u.name="leaf rims",u.visible=!1,u.castShadow=!1,u.receiveShadow=e.receiveShadow,u.renderOrder=e.renderOrder,e.add(u);let l=0;return{mesh:u,update(m){if(e.worldToLocal(c.copy(m.position)),c.distanceTo(d.boundingSphere.center)>d.boundingSphere.radius+cm){u.visible=!1,f.x=1e6,t.value=0;return}let w=f.x===1e6;if(c.distanceToSquared(f)<.04){t.value+=(l-t.value)*(l<t.value?1:.1);return}f.copy(c);let p=wx(s,c,cm,fm),_=y.array,x=0;for(let g of p)for(let v of Fr)_[x++]=g*n+v;l=p.reach-.2,t.value=w?l:Math.min(l,t.value+.1*Math.max(0,l-t.value)),d.setDrawRange(0,x),u.visible=x>0,y.clearUpdateRanges(),y.addUpdateRange(0,x),y.needsUpdate=!0}}}var Sa=e=>{let t=String(+e.toFixed(4));return t.includes(".")?t:t+"."},_a={from:.1,leaves:.78,light:.7,first:.18};var uw=[[-.37,.78,.5],[-1.12,.98,.48],[-.72,.78,.44]].map(([e,t,o])=>[Math.cos(t)*Math.cos(e),Math.sin(t),Math.cos(t)*Math.sin(e),o]),dm=`float inUnder(){ float hem=8.1-cameraPosition.y; return smoothstep(.10,.21,hem/length(vec3(cameraPosition.x-30.2,hem,cameraPosition.z+3.))); }
`,pm=dm+`
float leafUnder(vec3 at){
  float steep=smoothstep(${Sa(_a.from)},${Sa(_a.leaves)},normalize(at-cameraPosition).y)*inUnder();
  return 1.-.24*steep*(1.-smoothstep(7.5,8.9,at.y));
}
`,hm=`float crownThrough(float thin,float shell,float clump,float sky,float stroke,float r2){ return clamp(.50*thin+.34*shell+.26*clump+.14*sky+.80*(stroke-.5)+.07*(r2-.5)-.02,0.,1.); }
`,vm=dm+`
vec3 crownUnder(vec3 col,float value,float up,float through_,float r1,float r2){
  float in_=inUnder(), steep=smoothstep(${Sa(_a.from)},${Sa(_a.light)},up)*in_;
  vec3 lit=mix(vec3(.0085,.0260,.0165),mix(vec3(.040,.104,.040),vec3(.092,.126,.022),smoothstep(.36,.42,through_)),smoothstep(.22,.30,through_)); lit=mix(lit,vec3(.262,.318,.046),smoothstep(.46,.60,through_))*(.90+.20*r1);
  col=mix(col,max(col,lit),mix(${Sa(_a.first)}*in_,1.,steep)*(1.-smoothstep(.30,.70,value)));
  return mix(col,vec3(.285,.360,.052)*(.86+.28*r2),.88*steep*smoothstep(.42,.80,value));
}
`;var Ir={shade:[30,84,74],middle:[92,160,66],lit:[208,214,84],much:[.6,.55],lift:.14},Il=e=>{let t=e.map(n=>((n/255+.055)/1.055)**2.4),o=.2126*t[0]+.7152*t[1]+.0722*t[2];return`vec3(${t.map(n=>(n/o).toFixed(4))})`},xm=`varying vec4 vLeafShade, vLeafThrough, vLeafOwn, vLeafLie;
`,bx=`uniform vec3 uCanopyC[6]; uniform vec3 uCanopyR[6]; uniform vec3 uCanopyRight; uniform vec3 uCanopyDepth;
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
`,ql="near=1.-smoothstep(14.,56.,away)",Sx=e=>typeof e=="number"?e.toFixed(3):e,Gl=(e,t)=>`{
  vec3 at=_leaf_pivot, turned=inverseTransformDirection(normalize(transformedNormal),viewMatrix);
  vec3 sunDir=normalize(mix(vec3(.840,.242,.485),uOilSun,uOilLive)), key=normalize(sunDir+vec3(0.,.6,0.)), way=normalize(at-cameraPosition);
  float seed=_leaf_seed, r1=fract(seed*13.37), r2=fract(seed*47.11+.31), away=distance(at,cameraPosition), ${ql}, against=smoothstep(.30,.88,dot(way,sunDir));

  float both=treeRow(4).w, step_=floor((both+2.)*.25), clump=both-4.*step_, sky=step_/127.5-1.;

  float side=dot(normalize(at-vec3(uTreeC.x,uTreeBase+.72*uTreeH,uTreeC.y)),normalize(sunDir+vec3(0.,.8,0.)));
  float shell=1.,fine=0.,back=0.,skin=0.,skyFace=smoothstep(-.57,.63,turned.y); vec4 paint=textureLod(uGardenBrush,vec2(at.x+.48*at.z,at.y-.31*at.z)*.24,1.);
  if(near>0.||against>0.) shell=pow(canopyTransmission(at,sunDir),.7);
  if(near>0.) {
    float facing=clamp(dot(turned,key)*.5+.5,0.,1.);
    fine=near*(.40*(facing-.5)+.24*(shell-.5)+.12*(skyFace-.5)+.10*(paint.r-.5)+.07*(r1-.5)+.13*smoothstep(.20,.62,way.y)+(${Sx(e)}));
    back=near*smoothstep(.02,.50,dot(turned,way)); skin=canopySkin(at)*skyFace*skyFace*(.3+1.4*r1);
  }
  vLeafShade=vec4(crownBelly(at,side,clump,sky,r2),crownLit(at,side,clump,r2,fine));
  float thin=way.y>-.2||against>0.?crownThin(at,way):0.;
  vLeafThrough=vec4(near>0.&&way.y>-.2?min(crownThrough(thin,shell,clump,sky,paint.r,r2),1.-.58*crownHold(at)):0.,way.y,clamp(smoothstep(-.10,1.02,thin)+.42*(paint.r-.5)+.30*(r2-.5)+.36*clump,0.,1.),against);
  vLeafOwn=vec4(uv.x*2.-1.,uv.y,seed+2.*crownFound(at,r1),treeGust(at,0.));
  vLeafLie=vec4(back,near,skin,1.);
${t?`  if(away<80.) vLeafLie.w=pointShadeFast(vShCoord.xyz/vShCoord.w);      // (past it the painting has it)
`:""}}
`,_x=e=>`{
  float across=vLeafOwn.x, along=vLeafOwn.y, found=step(1.5,vLeafOwn.z), seed=vLeafOwn.z-2.*found, near=vLeafLie.y, r1=fract(seed*13.37), r2=fract(seed*47.11+.31), r3=fract(seed*91.7+.13), px=max(fwidth(along),.0005), lit=vLeafShade.w;

  ${e?"float sunny=vLeafLie.w;":"float sunny=1.; if(near>0.) sunny=meadowShadowFast();"}
  lit-=near*.18*(1.-smoothstep(.28,.62,sunny));

  float drawn=1.-smoothstep(.022,.085,px), pale=.5, line=0., edge=0., tuck=0.;
  if(drawn>0.) {
    float hand=r3<.5?-1.:1., wave=.10*sin(along*(7.+6.*r2)+across*2.6+seed*61.)+.045*sin(along*23.+across*5.+seed*29.)*(.3+r1)+.016*sin(along*61.-across*9.);
    pale=mix(.5,smoothstep(-1.6*px-.02,1.6*px+.02,hand*across*(.30+.40*r1)+(along-.40-.30*r2)*(1.7*r3-.55)+wave),drawn);
#ifdef LEAF_NEAR

    float broad=pow(max(4.*along*(1.-along),.001),.6)*(1.-.35*smoothstep(.5,1.,along)), out_=abs(across)/broad, bow=.10*sin(along*4.2+seed*61.)+.05*sin(along*9.+seed*29.);
    float cut_=r2<.62?hand*across+bow*.8:hand*across*(.30+.40*r1)+(along-.40-.30*r2)*(1.7*r3-.55)+bow; pale=mix(.5,smoothstep(-1.3*px-.01,1.3*px+.01,cut_),drawn);
    float foot=.13+.15*r1; tuck=drawn*(1.-smoothstep(foot-1.3*px,foot+1.3*px,along-.10*out_*out_)); edge=drawn*smoothstep(.74-2.*px,.78+2.*px,out_)*step(0.,hand*across)*step(foot,along);
    lit+=.05*edge-.10*tuck;
#endif
    lit+=.13*(pale-.5);
    float rib=drawn*(1.-smoothstep(.006,.020,px));
    if(rib>0.) { float s=abs(across); line=rib*(1.-smoothstep(.030,.030+3.*px+.012,s-.030*(1.-along))); float v=fract((along-.42*s)*6.5+.3*r1), vein=(1.-smoothstep(.0,.05+7.*px,abs(v-.5)-.012))*smoothstep(.98,.70,s)*smoothstep(.95,.75,along);
      lit+=.16*line+rib*.055*vein; }
  }
  vec3 col=crownTone(vLeafShade.rgb,lit);

  if(uLeafGold>0.) { vec3 g=mix(col,vec3(.118,.134,.034),smoothstep(-.46,-.32,lit)); g=mix(g,vec3(.310,.286,.050),smoothstep(.18,.29,lit)); col=mix(col,mix(g,vec3(.455,.440,.060),smoothstep(.38,.52,lit)),uLeafGold); }
  float value=smoothstep(.03,.62,sqrt(dot(col,vec3(.2126,.7152,.0722))));
  if(near>0.) {
    if(vLeafThrough.y>-.2) col=crownUnder(col,value,vLeafThrough.y,vLeafThrough.x+.16*(pale-.5),r1,r2);
    col*=1.+near*(.14*(r2-.5)+.16*(pale-.5));
#ifdef LEAF_NEAR
    col*=1.+near*(.13*(floor(r3*2.999)-1.)*(.4+.6*drawn)+.20*edge-.30*tuck);
#endif
    col*=mix(vec3(1.),mix(vec3(.84,.97,1.02),vec3(1.10,1.06,.84),pale),near);
    col*=1.+near*(1.-smoothstep(-.50,-.05,lit))*(.42*(pale-.5)+.36*(r1-.5)+.34*line);

    col=mix(col,mix(vec3(.030,.052,.010),vec3(.345,.372,.044),smoothstep(.25,.85,value))*(.80+.36*r2),vLeafLie.x*smoothstep(.10,.50,value)*.45);
#ifdef LEAF_NEAR

    col=mix(col,vec3(.262,.372,.050)*(.82+.30*pale)*(1.-.30*line-.34*tuck),vLeafLie.x*smoothstep(.62,.92,vLeafThrough.z)*smoothstep(.12,.40,value)*.55);
#endif

    col+=near*(1.-smoothstep(.30,.75,value))*vLeafLie.z*(.4+1.2*pale)*vec3(.006,.015,.010);
    col*=1.+.22*near*(1.-smoothstep(.22,.55,value));
  }

  col+=(1.-near)*(1.-smoothstep(.30,.75,value))*vec3(.005,.014,.010);

  if(found>0.) col=mix(col,mix(vec3(.128,.196,.040),vec3(.246,.388,.045),smoothstep(.30,.62,.62*r2+.38*pale))*(.80+.20*pale)*(1.-.14*line),(1.-uLeafDusk)*(1.-uLeafGold));

  if(vLeafOwn.w>0.) {
    float shown=smoothstep(.02,.34,dot(col,vec3(.2126,.7152,.0722)));
    col=mix(col,mix(vec3(.082,.142,.076),vec3(.400,.470,.215),shown),.28*vLeafOwn.w*smoothstep(.55,.92,fract(seed*61.7))*(1.-.45*(1.-near)));
    col*=1.+.16*vLeafOwn.w*shown;
  }

  if(vLeafThrough.w>0.) {
    float thin=vLeafThrough.z; vec3 glow=mix(vec3(.040,.098,.030),vec3(.125,.205,.034),smoothstep(.12,.56,thin)); glow=mix(glow,vec3(.262,.345,.046),smoothstep(.50,.98,thin))*(.72+.36*r1+.30*(pale-.5));
    col=mix(col,max(col,glow),vLeafThrough.w*smoothstep(.05,.45,thin)*(1.-.85*smoothstep(.22,.62,value)));
  }


  float level=dot(col,vec3(.2126,.7152,.0722));
  col*=mix(vec3(1.),mix(vec3(.98,.98,1.5),vec3(1.12,.92,2.9),smoothstep(.17,.30,level)),uLeafGold*smoothstep(.05,.12,level));
  if(uLeafDusk>0.) { vec3 blue=mix(vec3(.26,1.16,1.12),vec3(.40,1.17,.74),smoothstep(.015,.12,level)); blue=mix(blue,vec3(1.02,.95,1.25),.7*step(.89,r1)*smoothstep(.06,.16,level)); col=mix(col,level*blue,uLeafDusk*.92); }

  if(uLeafDay>0.) { float l=dot(col,vec3(.2126,.7152,.0722)); vec3 film=mix(mix(${Il(Ir.shade)},${Il(Ir.middle)},smoothstep(.055,.13,l)),${Il(Ir.lit)},smoothstep(.16,.30,l)); col=mix(col,l*film,uLeafDay*mix(${Ir.much[0].toFixed(2)},${Ir.much[1].toFixed(2)},smoothstep(.07,.20,l)))*(1.+${Ir.lift.toFixed(2)}*uLeafDay*smoothstep(.10,.28,l)); }
  outgoingLight=col;
}
`;function gm(e,{volume:t,sun:o,live:n,points:r,read:i,asked:a}){Object.assign(e.uniforms,{uLeafRim:Fl,uLeafDusk:Et,uLeafGold:pi,uLeafDay:di,uOilSun:o,uOilLive:n,uCanopyC:t.centers,uCanopyR:t.radii,uCanopyRight:t.right,uCanopyDepth:t.depth}),e.vertexShader=(r?`#define SHADE_AT_POINTS
`:"")+`uniform vec3 uOilSun; uniform float uOilLive; uniform sampler2D uGardenBrush;
`+xm+bx+Yu+pm+hm+um+(r?a:"")+e.vertexShader.replace("1.06 * uLeafScale *",()=>"1.06 * uLeafScale * leafUnder(_leaf_pivot) *").replace("(wpos-_leaf_pivot)",()=>"(leafRim(gl_VertexID,wpos,_leaf_pivot,_leaf_axis)-_leaf_pivot)").replace("#include <project_vertex>",()=>Gl(r?Pr.phone:Pr.full,r)+`
#include <project_vertex>`),e.fragmentShader=`uniform float uLeafDusk, uLeafGold, uLeafDay;
`+(r?"":i)+xm+Zu+vm+e.fragmentShader.replace("#include <opaque_fragment>",()=>_x(r)+`
#include <opaque_fragment>`)}var Ft=512,Ex={oak:{ground:"92,79,70",tones:["52,42,36","72,60,52","92,79,70","116,101,89","134,117,103","106,95,92","120,95,72"],knots:[[104,98,15],[432,268,12],[72,384,10]],cracks:[[330,44,300],[390,118,190],[250,168,250],[110,282,240],[330,414,260]]},timber:{ground:"165,140,101",tones:["138,117,83","153,130,93","165,140,101","173,147,107","157,136,99","180,153,112","146,127,92"],knots:[],cracks:[],worn:46,bare:["212,168,121","198,156,112","224,184,138","118,96,68"]}},Mx=[[150,150,330,7,15,.3],[560,90,250,2,4.5,.42],[1700,40,170,.6,1.5,.55]],ym=e=>e-Ft*Math.round(e/Ft);function kx(e,t){let{ground:o,tones:n,knots:r,cracks:i,worn:a=0,bare:s}=Ex[t],d=756,y=()=>(d=Math.imul(d,1664525)+1013904223>>>0)/4294967296,u=(l,m)=>l+(m-l)*y(),c=(l,m)=>{let w=m;for(let[p,_,x]of r){let g=ym(l-p)/(x*3.4),v=ym(m-_);w+=Math.sign(v||1)*x*1.05*Math.exp(-g*g)*Math.exp(-Math.abs(v)/(x*1.7))}return w},f=(l,m,w)=>{for(let p of[-Ft,0,Ft])for(let _ of[-Ft,0,Ft])if(!(l.every(([x,g])=>x+p<-20||g+_<-20)||l.every(([x])=>x+p>Ft+20)||l.every(([,x])=>x+_>Ft+20))){e.beginPath(),l.forEach(([x,g],v)=>e.lineTo(x+p,g+_-m(v)/2));for(let x=l.length-1;x>=0;x--)e.lineTo(l[x][0]+p,l[x][1]+_+m(x)/2*w);e.fill()}};e.fillStyle=`rgb(${o})`,e.fillRect(0,0,Ft,Ft);for(let[l,m,w,p,_,x]of Mx)for(let g=0;g<l;g++){let v=y()*Ft,b=y()*Ft,S=u(m,w),E=u(p,_),k=(y()-.5)*5,z=9;e.fillStyle=`rgba(${n[Math.floor(y()*n.length)]},${(x*u(.55,1)).toFixed(2)})`,f(Array.from({length:z+1},(h,M)=>{let L=v+(M/z-.5)*S;return[L,c(L,b+k*(M/z-.5))]}),h=>E*Math.sin(Math.PI*(.06+.88*h/z))**.6,1)}for(let l=0;l<a;l++){let m=y()*Ft,w=y()*Ft,p=u(40,120),_=u(3,14);for(let x=0;x<26;x++){let g=y()+y()-1,v=y()+y()-1,b=u(10,62)*(1-.5*Math.abs(v)),S=u(.5,1.7),E=m+g*p,k=w+v*_;e.fillStyle=`rgba(${s[Math.floor(y()*s.length)]},${u(.35,.8).toFixed(2)})`,f(Array.from({length:6},(z,h)=>[E+(h/5-.5)*b,k+(y()-.5)*.7]),z=>S*Math.sin(Math.PI*(.08+.84*z/5)),1)}}for(let[l,m,w]of r)for(let p=5;p>0;p--)e.fillStyle=p>1?"rgba(52,41,35,.26)":"rgba(38,30,26,.6)",e.beginPath(),e.ellipse(l+p*.4,m,w*p*.22,w*p*.135,.06,0,7),e.fill();e.fillStyle="rgba(34,27,24,.86)";for(let[l,m,w]of i){let p=0,_=26,x=Array.from({length:_+1},(v,b)=>{let S=l+(b/_-.5)*w;return y()<.34&&(p+=(y()-.5)*3.4),[S,c(S,m+p+(b/_-.5)*9)]}),g=x.map((v,b)=>Math.max(.35,Math.sin(Math.PI*b/_)*u(.8,2.5)));f(x,v=>g[v],1)}}var Ul={};function wm(e){if(Ul[e])return Ul[e];let t=document.createElement("canvas");t.width=t.height=Ft,kx(t.getContext("2d"),e);let o=Ul[e]=new nf(t);return o.name="painted "+e,o.wrapS=o.wrapT=C0,o.colorSpace=xo,o}var Be={keep:.8,least:.4,own:1.14,near:17,far:26,middle:[30.5,9.6,-3],round:[8,13],deep:[4.2,2.2],grown:.08,edge:[.03,.2],clear:[.07,.19]},zx=[...Co[0],...Fr],Lx=[0,9,13,9,14,13,9,10,14,10,15,14,10,11,15,11,1,15],Tx=[zx,Lx,Co[1],Co[2]],Ea=12,Zt=256,wt=e=>{let t=String(e);return t.includes(".")?t:t+"."},Vl=e=>{let t=e>>2,o=t%(Zt/2)*2+(e&1);return(Math.floor(t/(Zt/2))*2+(e>>1&1))*Zt+o},Rx=`ivec2(((i>>2)%${Zt/2})*2+(i&1),((i>>2)/${Zt/2})*2+((i>>1)&1))`,Ma=(e,t,o)=>{let n=Math.min(Math.max((o-e)/(t-e),0),1);return n*n*(3-2*n)},Ax=`uniform vec3 uLeafView;
float leafSize(vec3 at,float seed,vec3 eye){
  float share=mix(uLeafView.x,${wt(Be.least)},smoothstep(uLeafView.y,uLeafView.z,distance(at,eye))), more=(share-${wt(Be.least)})/${wt(+(Be.keep-Be.least).toFixed(3))};
  return mix(uLeafScale,${wt(Be.own)},more)*(seed<${wt(Be.least)}?1.:clamp((share-seed)/${wt(Be.grown)},0.,1.));
}
`;function Dx(e){let t=Math.max(e-4.6,1.5)+Be.deep[0];return{near:Be.keep+(Be.least-Be.keep)*Ma(Be.near,Be.far,e),from:t,to:t+Be.deep[1]}}var Bx=(e,t)=>e.replace(/^[ \t]*#include <(?!common>)[^>]*>/gm,"").replace("#include <common>",()=>Y0.common).replace(/\b(attribute|varying) /g,"")+Ax+`
layout(location=0) out highp vec4 A; layout(location=1) out highp vec4 B; layout(location=2) out highp vec4 C; layout(location=3) out highp vec4 D;
uniform sampler2D uLeafRest, uLeafWanted; uniform vec3 uLeafEye; uniform float uLeafFirst;
#define cameraPosition uLeafEye
#define inverseTransformDirection(v,m) (v)
void main(){
  ivec2 c=ivec2(gl_FragCoord.xy);

  if(texelFetch(uLeafWanted,c,0).r<.5){ A=B=C=D=vec4(0.); return; }
  _tree_id=uLeafFirst+float(((c.y>>1)*${Zt/2}+(c.x>>1))*4+(c.y&1)*2+(c.x&1)); vec2 uv=vec2(.5); vec4 rest=texelFetch(uLeafRest,c,0);
  vec3 pivot=_leaf_pivot, anchor=treeAnchor(pivot); mat3 m=trunkRotation(anchor.y)*boughRotation()*shootRotation()*leafMotion(); vec3 now=moveTrunk(moveBranch(pivot),anchor), transformedNormal=m*rest.xyz;
  float w=.5*sqrt(max(.04,1.+m[0][0]+m[1][1]+m[2][2])), size=1.06*leafSize(pivot,_leaf_seed,uLeafEye)*leafUnder(pivot);

  float front=(mix(uLeafView.x,${wt(Be.least)},smoothstep(uLeafView.y,uLeafView.z,distance(pivot,uLeafEye)))-${wt(Be.least)})/${wt(+(Be.keep-Be.least).toFixed(3))};
  size*=mix(1.,smoothstep(${Be.edge.map(wt)},abs(dot(rest.xyz,normalize(uLeafEye-pivot)))),front);

  float half_=(uLeafView.x-${wt(Be.least)})/${wt(+(Be.keep-Be.least).toFixed(3))}, off=4.*half_*(1.-half_)*step(fract(_leaf_seed*91.7),${wt(Be.clear[0])})*smoothstep(.45,.8,canopySkin(pivot));
  now+=off*${wt(Be.clear[1])}*(.5+fract(_leaf_seed*37.3))*normalize(pivot-vec3(${Be.middle.map(wt)}));
  vShCoord=uShMatrix*vec4(now+m*normalize(_leaf_axis)*.12,1.);
${Gl(t,!0).replace(/^\{/,"").replace(/\}\s*$/,"")}
  A=vec4(vec3(m[1][2]-m[2][1],m[2][0]-m[0][2],m[0][1]-m[1][0])/(4.*w),w)*sqrt(size); B=vec4(now-pivot,vLeafLie.w); C=vLeafShade;
  D=vec4(vLeafThrough.x,vLeafOwn.z>1.5?-1.-vLeafThrough.z:vLeafThrough.z,vLeafLie.x,floor(clamp(vLeafOwn.w,0.,1.)*63.)+min(vLeafLie.z*.5,.98));
}
`,Hx=`#include <common>
#include <fog_pars_vertex>
attribute float _tree_id; varying vec4 vLeafShade, vLeafThrough, vLeafOwn, vLeafLie;
uniform highp sampler2D uLeafRest, uLeafSeat, uLeafA, uLeafB, uLeafC, uLeafD; uniform float uLeafFirst, uOilLive; uniform vec3 uOilSun;
void main(){
  int i=int(_tree_id-uLeafFirst+.5); ivec2 c=${Rx}; vec4 seat=texelFetch(uLeafSeat,c,0), a=texelFetch(uLeafA,c,0), b=texelFetch(uLeafB,c,0), d=texelFetch(uLeafD,c,0);
  vec3 v=position-seat.xyz, to=seat.xyz-cameraPosition; float away=length(to), ${ql}, found=step(d.y,-.5); to/=away;
  vec3 transformed=seat.xyz+b.xyz+v*(a.w*a.w-dot(a.xyz,a.xyz))+2.*(a.xyz*dot(a.xyz,v)+a.w*cross(a.xyz,v));
  vLeafShade=texelFetch(uLeafC,c,0); vLeafThrough=vec4(d.x,to.y,found>.5?-1.-d.y:d.y,smoothstep(.30,.88,dot(to,normalize(mix(vec3(.840,.242,.485),uOilSun,uOilLive)))));
  vLeafOwn=vec4(uv.x*2.-1.,uv.y,seat.w+2.*found,floor(d.w)/63.); vLeafLie=vec4(d.z,near,2.*fract(d.w),b.w);
  vec4 mvPosition=modelViewMatrix*vec4(transformed,1.); gl_Position=projectionMatrix*mvPosition;
  #include <fog_vertex>
}
`,bm=(e,t,o)=>{let n=new bo(e,t,o,Yo,ii);return n.magFilter=n.minFilter=vo,n.needsUpdate=!0,n},$l=new WeakMap;function jl(e){if($l.has(e))return $l.get(e);let t=Nx(e.getContext());return $l.set(e,t),t}function Nx(e){if(!(e.getExtension("EXT_color_buffer_float")||e.getExtension("EXT_color_buffer_half_float"))||e.getParameter(e.MAX_DRAW_BUFFERS)<4)return!1;let t=e.getParameter(e.FRAMEBUFFER_BINDING),o=e.getParameter(e.TEXTURE_BINDING_2D),n=e.createFramebuffer(),r=[];e.bindFramebuffer(e.FRAMEBUFFER,n);for(let a=0;a<4;a++){let s=e.createTexture();r.push(s),e.bindTexture(e.TEXTURE_2D,s),e.texStorage2D(e.TEXTURE_2D,1,e.RGBA16F,4,4),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+a,e.TEXTURE_2D,s,0)}let i=e.checkFramebufferStatus(e.FRAMEBUFFER)===e.FRAMEBUFFER_COMPLETE;e.bindFramebuffer(e.FRAMEBUFFER,t),e.bindTexture(e.TEXTURE_2D,o),e.deleteFramebuffer(n);for(let a of r)e.deleteTexture(a);return i}function Sm(e){let t=cn.along.length,o=e.geometry,{rows:n,ids:r}=o.userData.treeRows,i=r.count/t,a=r.getX(0),s=2*Math.ceil(i/(2*Zt)),d=new Float32Array(i*4),y=new Float32Array(Zt*s*4),u=new Float32Array(Zt*s*4),c=Math.ceil(i/Ea),f=new Float32Array(c*4),l=o.attributes.normal;for(let $=0;$<i;$++){let re=(a+$)*20+12,le=Math.hypot(l.getX($*t),l.getY($*t),l.getZ($*t))||1,Q=[n[re],n[re+1],n[re+2],n[re+6]];d.set(Q,$*4),y.set(Q,Vl($)*4),u.set([l.getX($*t)/le,l.getY($*t)/le,l.getZ($*t)/le,0],Vl($)*4)}for(let $=0;$<c;$++){let re=$*Ea,le=Math.min(i,re+Ea),Q=[0,0,0],oe=0;for(let te=re;te<le;te++)for(let J=0;J<3;J++)Q[J]+=d[te*4+J]/(le-re);for(let te=re;te<le;te++)oe=Math.max(oe,Math.hypot(d[te*4]-Q[0],d[te*4+1]-Q[1],d[te*4+2]-Q[2]));f.set([...Q,oe+.45],$*4)}let m=new Uint8Array(Zt*s).fill(255),w=new bo(m,Zt,s,I0,No);w.needsUpdate=!0;let p=new je,_=new be(new Uint32Array(i*30),1);for(let $ of["position","uv","_tree_id"])p.setAttribute($,o.attributes[$]);p.setIndex(_),p.userData.dynamic=!0,p.boundingSphere=o.boundingSphere,p.boundingBox=o.boundingBox,p.setDrawRange(0,0);let x=new Zo(Zt,s,{count:4,type:Wo,format:Yo,minFilter:vo,magFilter:vo,depthBuffer:!1}),[g,v,b,S]=x.textures,E={uLeafRest:{value:bm(u,Zt,s)},uLeafSeat:{value:bm(y,Zt,s)},uLeafWanted:{value:w},uLeafFirst:{value:a},uLeafA:{value:g},uLeafB:{value:v},uLeafC:{value:b},uLeafD:{value:S},uLeafEye:{value:new K},uLeafView:{value:new K}},k=e.material.clone(),z=new wo,h=new K0,M=new De(new yo(2,2));M.frustumCulled=!1,z.add(M);let L=null,A=!1;k.name="crown view",k.customProgramCacheKey=()=>"crown-view",k.onBeforeCompile=($,re)=>{e.material.onBeforeCompile($,re);let le=$.vertexShader.slice(0,$.vertexShader.indexOf("void main() {"));Object.assign($.uniforms,E),L||=new yt({glslVersion:ia,uniforms:$.uniforms,vertexShader:"void main(){ gl_Position=vec4(position.xy,0.,1.); }",fragmentShader:Bx(le,`mix(${wt(Pr.phone)},${wt(Pr.view)},(uLeafView.x-${wt(Be.least)})/${wt(+(Be.keep-Be.least).toFixed(3))})`),depthTest:!1,depthWrite:!1,blending:B0}),M.material=L,$.vertexShader=Hx,$.fragmentShader=`#define LEAF_NEAR
`+$.fragmentShader};let R=new De(p,k);R.name="crown view",R.visible=!1,R.castShadow=!1,R.renderOrder=e.renderOrder,e.add(R);let T=new K,W=new K(1e6,0,0),H=new K,D=new K,I=new Float32Array(c),P=new Uint32Array(c),G=new Uint32Array(66),B=new et,N=new ke,C={mesh:R,paper:x,uniforms:E,on:!1,leaves:0,built:0,update:U};function O($){if(!L)return;let re=$.getRenderTarget(),le=$.autoClear;$.getViewport(B),$.getSize(N),$.autoClear=!1;try{$.setRenderTarget(x),$.render(z,h),A=!0}finally{$.setRenderTarget(re),$.autoClear=le}}function U($,re){e.worldToLocal(T.copy($.position));let[le,Q,oe]=Be.middle,te=Math.hypot(T.x-le,T.y-Q,T.z-oe),J=Dx(te);if(C.on=!!L&&te<Be.far,E.uLeafEye.value.copy(T),E.uLeafView.value.set(J.near,J.from,J.to),A||O(re),!C.on)return W.x=1e6,!1;$.getWorldDirection(H);let he=$.projectionMatrix.elements,X=he[5]+7*he[0];if(T.distanceToSquared(W)<.06&&H.dot(D)>.9962&&X===C.lens)return C.leaves&&O(re),!0;W.copy(T),D.copy(H),C.lens=X,C.built++,$.updateMatrixWorld();let ee=$.matrixWorldInverse.elements,Y=[he[0],he[5]].map(ne=>{let se=Math.min(Math.atan(1/ne)+.157,1.5);return[Math.cos(se),Math.sin(se)]}),Z=Math.max(te-6.5,0),ce=64/13,pe=0;G.fill(0);for(let ne=0;ne<c;ne++){let se=f[ne*4],we=f[ne*4+1],ye=f[ne*4+2],Ne=f[ne*4+3],Te=Math.hypot(se-T.x,we-T.y,ye-T.z);if(I[ne]=-1,Te>Ne+1.2){let Ee=Math.abs(ee[0]*se+ee[4]*we+ee[8]*ye+ee[12]),Re=Math.abs(ee[1]*se+ee[5]*we+ee[9]*ye+ee[13]),Ve=-(ee[2]*se+ee[6]*we+ee[10]*ye+ee[14]);if(Ee*Y[0][0]-Ve*Y[0][1]>Ne||Re*Y[1][0]-Ve*Y[1][1]>Ne)continue}let Se=Math.min(63,Math.max(0,(Te-Z)*ce|0));I[ne]=Se,G[Se+1]++}for(let ne=0;ne<64;ne++)G[ne+1]+=G[ne];let ge=G[64];for(let ne=0;ne<c;ne++)I[ne]>=0&&(P[G[I[ne]]++]=ne);let me=_.array,j=Ma(20,Be.far-.5,te);C.leaves=0,m.fill(0),w.needsUpdate=!0;for(let ne=0;ne<ge;ne++)for(let se=P[ne]*Ea,we=Math.min(i,se+Ea);se<we;se++){let ye=d[se*4+3];if(ye>J.near+.03)continue;let Ne=d[se*4]-T.x,Te=d[se*4+1]-T.y,Se=d[se*4+2]-T.z,Ee=Math.sqrt(Ne*Ne+Te*Te+Se*Se),Re=J.near+(Be.least-J.near)*Ma(J.from,J.to,Ee-.3);if(ye>Re+.012)continue;let Ve=Ee+(te-Ee)*j,Ue=ye/Re,Ye=Ma(14,21,Ve)+Ma(18,30,Ve),Vt=Ye>Ue?Ye-1>Ue?3:2:Ee<Be.round[0]+(Be.round[1]-Be.round[0])*Ue?0:1;if(Vt===3&&Ue>Nl&&j>.5)continue;let ut=Tx[Vt],Wt=se*t;for(let $t=0;$t<ut.length;$t++)me[pe++]=Wt+ut[$t];m[Vl(se)]=255,C.leaves++}return p.setDrawRange(0,pe),_.clearUpdateRanges(),_.addUpdateRange(0,pe),_.needsUpdate=!0,C.leaves&&O(re),!0}return C}var _m=`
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


  float phase=dot(_leaf_pivot,vec3(.62,.38,.51))+.5*seed;
  float gust=.62+.38*wnoise(_leaf_pivot.xz*.43+vec2(uWt*.11,-uWt*.04));
 float crest=treeGust(_leaf_pivot,0.), free=fract(seed*61.7);
 float amplitude=min(.16,max(0.0,uFlutter)*.040)*gust*(.70+.30*free)*(.45+1.1*crest);
 float flutter=sin(uWt*.95+phase)*.72+sin(uWt*1.55+phase*1.7)*.28;
 float twist=sin(uWt*.80+phase*1.31+1.1);

 vec3 down=cross(vein,vec3(uGustDir.x,.10,uGustDir.y)); float reach=length(down);
 float stream=crest*reach*(.10+.04*free), roll=crest*(.05+.04*free)*(fract(dot(_sroot,vec3(.37,.61,.23)))<.5?-1.:1.);
 return leafAxisRotation(down/max(reach,1e-4),stream)*leafAxisRotation(crossAxis,amplitude*flutter)*leafAxisRotation(vein,amplitude*.65*twist+roll);
}
`;var{sin:Em,cos:Kl,tan:Mm,abs:Xl,min:ka,max:km}=Math,Oe=(e,t,o)=>new K(e,t,o),er=.3176,$i=[[.0149,.0735],[.1634,.0662],[.3711,.1197]].map(([e,t])=>({y:-.1575,z:e,w:t,t:.0605,l:1.0776})),zm=[{y:.673,z:-.39,w:.1425,t:.04},{y:.362,z:-.289,w:.1375,t:.039},{y:.106,z:-.208,w:.098,t:.0375}].map((e,t)=>({...e,l:1.063-.004*t})),co={x:.8797,w:.065,t:.0665,z0:-.237,y:[-.296,.8125]},Fo={x:.858,w:.051,y:-.2602,t:.0423,z:[-.15,.47]},ft={x:.8925,w:.057,t:.0605,top:-.226,foot:-.839,z:[[-.0075,-.373],[.313,.373]],from:-.3},It={x:.8945,w:.0355,y:-.6145,t:.0585,z:[-.135,.44]},Wx=90,Ox=En;function Lm(e=Oe(1,1,1),t=!1,o=()=>ft.foot,n=null){let{piece:r,laid:i,bolt:a,mesh:s}=kr(e,t,Wx),d=["","seat0","seat1","seat2","slat0","slat1","slat2","upright0","upright1","rail0","rail1","leg0","leg1","leg2","leg3","stretcher0","stretcher1"],y=(w,p,_,x,g,v,b)=>n?.[d[w]]?i(w,p,_,x,n[d[w]],g,v,b):r(w,p,_,x,g,v,b),u=Oe(1,0,0),c=Oe(0,Kl(er),-Em(er));$i.forEach((w,p)=>y(1+p,Oe(-w.l+.004*p,w.y,w.z),Oe(w.l-.003*p,w.y,w.z),Oe(0,0,1),w.w,w.t,{r:.014,rows:26,dark:(_,x,g,v)=>{let b=v>.3?p<2:v<-.3?p>0:!1,S=(x+w.t)/(2*w.t);return(b?1-.72*ka(1,S*1.8):1)*(x>0?.72:1)}})),zm.forEach((w,p)=>y(4+p,Oe(-w.l,w.y,w.z),Oe(w.l,w.y,w.z),c,w.w,w.t,{r:.014,rows:p?26:46,dark:(_,x,g,v)=>v<-.3&&p<2?.62:v>.3&&p>0?.8:1}));for(let w of[-1,1]){let p=Mm(er),_=x=>Oe(w*co.x,x,co.z0-p*1.013*x);y(w>0?7:8,_(co.y[0]),_(co.y[1]),u,co.w,co.t,{rows:14,r:.013,dark:(x,g,v,b,S)=>((co.y[0]+co.y[1])/2+v*Kl(er)<-.1?.72:1)*(S<-.3||S>.3?1:.94)}),y(w>0?9:10,Oe(w*Fo.x,Fo.y,Fo.z[0]),Oe(w*Fo.x,Fo.y,Fo.z[1]),u,Fo.w,Fo.t,{rows:8,dark:()=>.62}),ft.z.forEach(([x,g],v)=>{let b=z=>Oe(w*ft.x,z,x+g*(ft.from-z)),S=()=>{let z=ft.foot;for(let h=0;h<4;h++)z=km(ft.foot-.6,ka(ft.foot,o(w*ft.x,x+g*(ft.from-z))-.05));return z},E=S(),k=b(ft.top).distanceTo(b(E))/2;y(11+v*2+(w>0?0:1),b(ft.top),b(E),u,ft.w,ft.t,{rows:8,r:.013,dark:(z,h,M)=>.66+.34*ka(1,(M+k)/.1)})}),y(w>0?15:16,Oe(w*It.x,It.y,It.z[0]),Oe(w*It.x,It.y,It.z[1]),u,It.w,It.t,{rows:7,r:.01,caps:[0,0],dark:(x,g,v)=>Xl(v)>.3?.6+.34*ka(1,km(0,(Xl(v)-.342+.373*g)/.01)):.7+.3*ka(1,(.2875-Xl(v)-.055)/.05)})}let f=0,l=Oe(0,Em(er),Kl(er));for(let w of[-1,1]){for(let[p,_]of[[0,[0]],[1,[0]],[2,[-.048,.046]]])for(let x of _)a(Oe(w*(.872+.006*Ox(f)),$i[p].y+$i[p].t-4e-4,$i[p].z+x),Oe(0,1,0),f++);zm.forEach((p,_)=>{for(let x of _<2?[-.055,.055]:[0])a(Oe(w*co.x,p.y,p.z).addScaledVector(c,x).addScaledVector(l,p.t-4e-4),l,f++)});for(let p of[-.288])for(let[_,x]of ft.z)a(Oe(w*(ft.x+ft.w-4e-4),p,_+x*(ft.from-p)),Oe(w,0,0),f++);if(n)a(Oe(w*(co.x+co.w-4e-4),Fo.y,co.z0-Mm(er)*1.013*Fo.y),Oe(w,0,0),f++);else for(let p of[-.119,.426])a(Oe(w*(ft.x+ft.w-4e-4),It.y,p),Oe(w,0,0),f++)}n?.peg&&Fx(n,i);let m=s();return m.computeBoundingSphere(),m.boundingBox=new Qe(Oe(-1.081,-.841,-.567),Oe(1.08,.839,.564)).applyMatrix4(new Le().makeScale(1/e.x,1/e.y,1/e.z)),m}var Px=17,Cx=21;function Fx(e,t){let o=0,n=(It.z[0]+It.z[1])/2,r=e.stretcher0.marks.tenon;for(let i of[-1,1])ft.z.forEach(([a,s],d)=>{let y=Oe(i*ft.x,It.y,a+s*(ft.from-It.y)),u=Oe(0,-1,s).normalize(),c=Oe(0,0,d?1:-1),f=e.peg.hl;t(Px+o,y.clone().add(Oe(-f,0,0)),y.clone().add(Oe(f,0,0)),Oe(0,1,0),e.peg,.0112,.0112,{dark:(_,x)=>Math.hypot(_,x)>.0088?.55:.94});let l=Oe(i*It.x,It.y,n+r[d]),m=e.wedge.hl,w=Oe(1,0,0).cross(u).normalize(),p=l.clone().addScaledVector(w.dot(c)>0?w:w.negate(),.0015-.0075);t(Cx+o,p.clone().addScaledVector(u,-m),p.clone().addScaledVector(u,m),Oe(1,0,0),e.wedge,.0021,.0075,{dark:()=>.8}),o++})}var Tm=zr+`

float bnCut(float at,float v){ float w=max(fwidth(v)*.75,.006); return smoothstep(at-w,at+w,v); }
vec3 benchOak(vec4 o,vec4 h,vec3 n,float sun){
  float id=floor(o.w+.5),px=length(fwidth(o.xyz));
  if(id>89.5){
    float rust=smoothstep(.42,.70,bnNoise(vec2(cos(o.z),sin(o.z))*o.y*160.+id*7.)),rim=smoothstep(.0165,.0195,o.y);
    vec3 c=mix(vec3(.112,.118,.118),vec3(.120,.062,.028),.60*rust); c*=.62+.62*smoothstep(-.1,1.,dot(n,normalize(vec3(.45,.80,.35)))); return mix(c,vec3(.020,.013,.008),.90*rim);
  }
  vec2 own=vec2(bnHash(vec2(id,3.7)),bnHash(vec2(id*1.7,9.1)));
  float endd=h.z-abs(o.x),end=1.-smoothstep(.0015,.0045,endd),arris=max(h.x-abs(o.y),h.y-abs(o.z)); arris=min(arris,max(endd,min(h.x-abs(o.y),h.y-abs(o.z))));

  vec2 heart=h.xy*vec2((own.x-.5)*2.2,own.y>.5?1.3+own.x:-1.3-own.x),q=o.yz-heart-.014*vec2(bnNoise(vec2(o.x*1.9+id,1.))-.5,bnNoise(vec2(o.x*1.6,id+4.))-.5);
  float r=length(q),space=.0125+.0050*own.y,turn=r/space+1.1*bnNoise(vec2(r*55.,id*3.))+.5*bnNoise(vec2(o.x*2.3,r*30.+id)),ring=pow(.5+.5*sin(6.2832*turn),2.2)*(1.-smoothstep(.30,.95,fwidth(turn)));
  float s=o.y+o.z*1.37+id*.37,coarse=smoothstep(.20,.80,bnNoise(vec2(o.x*2.6+id*5.,s*33.))),fibre=bnNoise(vec2(o.x*8.5,s*135.)),broad=bnNoise(vec2(o.x*1.1+id*2.,s*13.)); coarse=mix(coarse,.5,end); fibre=mix(fibre,bnNoise(o.yz*340.+id),end); broad=mix(broad,.6,end);


  float pull=.60*bnNoise(vec2(o.x*.75+id*5.,s*44.))+.40*bnNoise(vec2(o.x*1.9+id*2.,s*104.)),close=1.-smoothstep(.0028,.0095,length(fwidth(o.yz))),grain=.5+.5*sin(6.2832*turn);
  float laid=mix(mix(.62,1.,bnCut(.43,pull)),1.42,bnCut(.58,pull));
  float cutEnd=mix(mix(.74,1.04,bnCut(.34,grain)),1.26,bnCut(.80,grain)*bnCut(.45,bnNoise(o.yz*38.+id))); laid=mix(laid,cutEnd,end);
  vec3 c=mix(vec3(.098,.0600,.0325),vec3(.152,.0920,.0400),sun),drawn=c*laid*.88*mix(vec3(.96,.98,1.08),vec3(1.05,1.,.92),bnCut(.43,pull));
  c*=.66+.36*coarse+.34*broad; c*=1.-.26*ring*(1.-.4*end)-.05; c*=1.-.30*(1.-end)*(1.-smoothstep(.26,.34,.7*bnNoise(vec2(o.x*1.9+id*2.,s*24.))+.3*bnNoise(vec2(o.x*4.1,s*57.+id))));
  c=mix(c,c*vec3(1.16,.96,.78),smoothstep(.45,.85,bnNoise(vec2(o.x*.9+id*3.,s*7.))));
  c=mix(c,drawn,close);

  float lane=s*31.+.45*bnNoise(vec2(o.x*3.1,id)),cell=floor(lane),has=bnHash(vec2(cell,id+.5)),at=(bnHash(vec2(cell+7.,id))-.5)*1.7*h.z,reach=.05+.34*bnHash(vec2(cell,id+2.)),gone=smoothstep(reach,reach*.35,abs(o.x-at));
  float slit=abs(fract(lane)-.5-.2*(has-.8))/31.,w=.0017*gone; c*=1.-.80*step(.66,has)*(1.-end)*gone*(1.-smoothstep(w,w+.0006+px*.8,slit))/(1.+px*140.);
  if(end>.01){ vec3 e=c*1.12; float a=atan(q.y,q.x); for(int k=0;k<5;k++){ float f=float(k),b=6.2832*bnHash(vec2(f,id+1.)),off=abs(mod(a-b+3.1416+.05*(bnNoise(vec2(r*46.,f+id))-.5),6.2832)-3.1416)*r,open_=.0014*smoothstep(.0,.05,r)*bnNoise(vec2(r*30.,f*3.+id)); e*=1.-.70*(1.-smoothstep(open_,open_+.0006+px*.7,off))*step(.35,bnNoise(vec2(r*17.,f*9.+id))); } e*=.80+.34*bnNoise(o.yz*210.+id); c=mix(c,mix(e,drawn*min(vec3(1.),e/max(c*1.12,vec3(.0001))),close*.75),end); }

  float open=smoothstep(.30,.85,n.y),silver=mix(smoothstep(.40,.76,fibre*.5+coarse*.5),.85*bnCut(.52,.6*pull+.4*bnNoise(vec2(o.x*1.7+id,s*49.))),close)*(.26+.50*open)*(1.-.60*close);
  c=mix(c,vec3(dot(c,vec3(.3,.6,.1)))*vec3(1.42,1.34,1.22),silver*.62);
  float rub=1.-smoothstep(.0035,.0130+.011*bnNoise(vec2(o.x*13.,s*9.+id)),arris),bare=.30+.70*smoothstep(.20,.80,bnNoise(vec2(o.x*4.5+id*9.,s*4.))+.10*(coarse-.5));
  c=mix(c,vec3(.318,.222,.108)*(.72+.40*coarse+.24*(fibre-.5)),rub*bare*mix(.84,.84*bnCut(.42,rub*bare+.25*(pull-.5)),close));
  
  float low=smoothstep(-.60,-1.02,(id>10.5&&id<14.5)?-.23-(o.x+h.z)*.92:0.),moss=smoothstep(.46,.72,bnNoise(vec2(o.x*21.,s*17.))*.6+bnNoise(vec2(o.x*70.,s*61.))*.4+.22*low+.10*(1.-h.w));
  c=mix(c,vec3(.090,.098,.030)*(.7+.6*fibre),moss*(.10*(1.-close)+.52*low+.30*(1.-h.w)));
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
`;function Rm(e,t,o,n,r){e.onBeforeCompile=i=>{Object.assign(i.uniforms,{uBenchSun:t,uBenchLive:r,uShMatrix:o.matrix,uShMap:o.map,uShNear:o.near,uShSize:o.size,uShOn:o.on,uShLite:o.lite}),i.vertexShader=`uniform mat4 uShMatrix; uniform vec3 uBenchSun; uniform float uBenchLive; attribute vec4 oak, oakHalf; varying vec3 vBenchNormal; varying vec4 vShCoord, vOak, vOakHalf;
`+i.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
      vBenchNormal=inverseTransformDirection(normalize(normalMatrix*normal),viewMatrix);
      vOak=oak; vOakHalf=oakHalf;
      vec3 benchWorld=(modelMatrix*vec4(position,1.)).xyz;

      float skim=1.-clamp(dot(vBenchNormal,normalize(mix(vec3(.840,.242,.485),uBenchSun,uBenchLive))),0.,1.);
      vShCoord=uShMatrix*vec4(benchWorld+vBenchNormal*mix(.015,.055,skim),1.);`),i.fragmentShader=`uniform vec3 uBenchSun; uniform float uBenchLive; varying vec3 vBenchNormal; varying vec4 vOak, vOakHalf;
`+Tm+n+i.fragmentShader.replace("#include <opaque_fragment>",`
      vec3 key=normalize(mix(vec3(.840,.242,.485),uBenchSun,uBenchLive));
      float facing=sceneFacing(vBenchNormal,key);
      shFaces=facing; float visibility=mix(1.,meadowShadow(),uBenchLive);
      float sunlight=facing*visibility;
      vec3 wood=benchOak(vOak,vOakHalf,vBenchNormal,smoothstep(.08,.78,sunlight));

      vec3 around=mix(vec3(.88,.96,.70),vec3(1.38,1.56,1.80),smoothstep(-.6,1.,vBenchNormal.y));
      outgoingLight=wood*mix(.60*around,vec3(1.48),pow(sunlight,1.12))*sceneShadowContrast(sunlight);
      outgoingLight=mix(outgoingLight,vec3(.46,.315,.175)*mix(.50,1.12,max(sunlight,.55*visibility)),.72*benchEdge(vOak,vOakHalf));
      #include <opaque_fragment>`)},e.customProgramCacheKey=()=>"bench-oak-laid"}var Ix={desk:"5ff55e17",light:"82e02f1b"};function qx(e,t){let o=new DataView(t).getUint32(0,!0),n=JSON.parse(new TextDecoder().decode(new Uint8Array(t,4,o))),r=([a,s])=>new Uint8Array(t,4+o+a,s),i={};for(let[a,s]of Object.entries(n)){let d=new Uint8Array(s.count*8);e.decodeVertexBuffer(d,s.count,8,r(s.at[0]));let y=new Uint16Array(d.buffer),u=new Uint8Array(s.count*4);e.decodeVertexBuffer(u,s.count,4,r(s.at[1]));let c=new Int8Array(u.buffer),f=new Uint8Array(s.tris*6);e.decodeIndexBuffer(f,s.tris*3,2,r(s.at[2]));let l=new Float32Array(s.count*3),m=new Float32Array(s.count*3),w=new Float32Array(s.count);for(let p=0;p<s.count;p++){for(let _=0;_<3;_++)l[p*3+_]=s.box[_][0]+y[p*4+_]/65535*s.box[_][1],m[p*3+_]=c[p*4+_]/127;w[p]=y[p*4+3]/65535*s.far}i[a]={pos:l,nor:m,end:w,index:new Uint16Array(f.buffer),hl:s.hl,marks:s.marks||{},tris:s.tris}}return i}function Am(e,t="./"){let o=e?"bench-light.bin":"bench.bin",n=Ix[e?"light":"desk"];return(async()=>{let{MeshoptDecoder:r}=await lt(()=>import("./meshopt_decoder.module-4EC74L3S.js"),"the bench's reader",_n),i=typeof WebAssembly=="object"&&r.supported?r:(await lt(()=>import("./meshopt_decoder_reference.module-4HGMMLP2.js"),"the bench's reader",_n)).MeshoptDecoder,a=await lt(()=>fetch(`${t}${o}?v=${n}`).then(s=>{if(!s.ok)throw new Error(`${o} ${s.status}`);return s.arrayBuffer()}),"the bench",_n);return await i.ready,qx(i,a)})().catch(r=>(console.warn("the bench stays as it was cut:",r),null))}var{abs:tr,sin:ji,cos:Dm,pow:Bm,max:qr}=Math;function Nm(e){let t=0;for(let o=0;o<e.count;o++){if(tr(e.getY(o))>.002)continue;let n=e.getX(o),r=e.getZ(o),i=Mt.x[n<0?0:1],a=Mt.z[r<0?0:1];tr(n-i)>.17||tr(r-a)>.13||(e.setX(o,i+(n<0?.082:-.082)),e.setZ(o,a+(r<0?.082:-.082)),t++)}return t&&(e.needsUpdate=!0),t}var Wm={reach:.215,drop:.046},Gx=(e,t)=>qr(0,1+(e*.83+t*1.17)/Wm.reach);function Om(e,t,o){let a=[],s=[];function d(l,m,w,p,_){let x=l*e*.5,g=m*o*.5,v=tr(x),b=tr(g),S=.082,E=qr(0,v-e*.5+S),k=qr(0,b-o*.5+S),z=1-S/qr(S,Math.sqrt(E*E+k*k)),h=Math.exp(-10*(x-.034)*(x-.034)),M=Bm(qr(0,m),6),L=(P,G)=>qr(0,1-tr(x-P)/G),A=M*(.023*L(-.49,.094)+.012*L(-.254,.042)+.027*L(.49,.061)+.009*L(.394,.092)),R=.0016*ji(17*x+7*g)+.0012*ji(4*x-22*g+.7),T=Bm(tr(l),6),W=t*.5-p+R-.007*h-.003*M-A*_-Wm.drop*Gx(x-e*.5,g-o*.5)*(p<.1?1:0),H=.001*Dm(32*x+3*g)+.001*ji(12*x+7*g),D=x-l*(w+E*z)-l*T*(.006+.003*Dm(14*g)+.001*ji(19*g+W*74)),I=g-m*(w+k*z)-M*(.006+.01*h+H+A*_*.69);return a.push(D,W,I),a.length/3-1}for(let l=0;l<=16;l++)for(let m=0;m<=36;m++){let w=d(2*m/36-1,2*l/16-1,.034,0,0);!m||!l||(m===1&&l===1||m===36&&l===16?s.push(w-37-1,w-1,w,w-37-1,w,w-37):s.push(w-37-1,w-1,w-37,w-37,w-1,w))}let y=[];for(let l=0;l<36;l++)y.push(l);for(let l=0;l<16;l++)y.push(l*37+36);for(let l=36;l>0;l--)y.push(592+l);for(let l=16;l>0;l--)y.push(l*37);let u=y;for(let[l,m,w]of[[.012,.004,.42],[.003,.013,.94],[0,.029,.81],[-.003,.071,.17],[-.014,.153,0],[-.014,t,0]]){let p=y.map(_=>d(2*(_%37)/36-1,2*Math.floor(_/37)/16-1,l,m,w));for(let _=0;_<p.length;_++){let x=(_+1)%p.length;s.push(u[_],u[x],p[_],u[x],p[x],p[_])}u=p}let c=d(0,0,0,t,0);for(let l=0;l<u.length;l++)s.push(u[l],u[(l+1)%u.length],c);let f=new je;return f.setAttribute("position",new mt(a,3)),f.setIndex(s),f.computeVertexNormals(),f}var Hm=e=>`vec3[${e.length}](${e.map(t=>`vec3(${t.map(o=>{let n=String(o);return/\./.test(n)?n:n+"."}).join(",")})`).join(",")})`,Ux=[[-.6,-.16,.34],[-.5,.16,.78],[-.22,-.19,.6],[-.15,.2,.98],[.17,-.17,.42],[.27,.19,.74],[.5,-.12,.92],[.6,.13,.5]],Vx=[[-.62,-.1,.62],[-.4,-.03,.22],[-.33,-.17,.48],[-.08,-.07,.8],[.16,-.16,.3],[.29,-.04,.56],[.5,-.13,.9],[.64,-.05,.34]];function Pm(e){let t=e.onBeforeCompile,o=e.customProgramCacheKey.bind(e);e.map=null,e.vertexColors=!1,e.color.set(16777215),e.onBeforeCompile=n=>{t(n),n.vertexShader=`varying vec3 vStone;
`+n.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vStone=position;`),n.uniforms.uWoodTile=st,n.uniforms.uCleanDay=br,n.uniforms.uNoSun=Et,n.fragmentShader=Tt+`varying vec3 vStone; uniform float uCleanDay, uNoSun;

      float cutPlane(vec2 p,vec3 at[8],float px){
        float a=9.,b=9.; vec3 s=at[0],t=at[0];
        for(int i=0;i<8;i++){ vec2 e=p-at[i].xy; float d=dot(e,e)+.05*at[i].z; if(d<a){ b=a; t=s; a=d; s=at[i]; } else if(d<b){ b=d; t=at[i]; } }
        float in_=(b-a)/(2.*max(length(s.xy-t.xy),.05)); return mix(s.z,t.z,.5-.5*smoothstep(0.,max(.0016,1.3*px),in_));
      }

      vec2 chips(vec2 p){ vec2 c=floor(p),f=fract(p); float a=9.,b=9.,tone=.5; for(int j=-1;j<=1;j++) for(int i=-1;i<=1;i++){ vec2 g=vec2(float(i),float(j)), h=fract(sin(vec2(dot(c+g,vec2(127.1,311.7)),dot(c+g,vec2(269.5,183.3))))*43758.5453); vec2 e=g+.12+.76*h-f; float d=abs(e.x)*.72+abs(e.y)*.72+.45*dot(e,e); if(d<a){ b=a; a=d; tone=fract(h.x*7.13+h.y*3.71); } else if(d<b) b=d; }
        return vec2(tone,b-a); }
      float drawn(float d,float px){ float w=max(.0012,.8*px); return smoothstep(-w,w,d); }
`+n.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
        vec3 p=vStone-vec3(2.229,.075,1.014);
        float px=max(length(dFdx(vStone)),length(dFdy(vStone))), front=drawn(-p.y-.024-.006*sin(p.x*9.),px);

        vec2 on_=vec2(p.x+.12*p.z,1.25*p.z-.10*p.x), down_=vec2(p.x-.45*p.y,1.1*p.y+.30*p.x+.6), gx=mix(dFdx(on_),dFdx(down_),step(.5,front)), gy=mix(dFdy(on_),dFdy(down_),step(.5,front));
        vec4 t=textureGrad(uWoodTile,(front>.5?down_:on_)/1.35+.17,clamp(gx,-px,px)/1.35,clamp(gy,-px,px)/1.35);
        float fine_=1.-smoothstep(.0012,.0050,px), hair=(t.a-.5)*fine_, k=px/.040; vec3 f=t.rgb+.20*hair;
        vec2 torn=.050*(t.rg-.5)+.012*hair;
        float body=woodCoat(f.r,k,.52), deep=woodCoat(f.g,k,.34), dry=woodCoat(f.b,k,.22);
        const vec3 TREAD[8]=${Hm(Ux)}, FRONT[8]=${Hm(Vx)};
        float top_=cutPlane(p.xz+torn,TREAD,px), side_=cutPlane(p.xy+torn,FRONT,px);

        vec3 tread=mix(vec3(.425,.368,.318),vec3(.560,.484,.376),drawn(top_-.55,.0));
        vec2 h=(p.xz-vec2(.010,.085))/vec2(.560,.205); float bowl=1.-length(h)+.9*torn.x+.7*torn.y;
        float kept=smoothstep(.30,.62,t.g+.35*sin(4.*h.x+1.3)+.2), in_=mix(smoothstep(-.10,.34,bowl),drawn(bowl*.2,px),kept), rim=kept*in_*drawn(.030-bowl*.2,px), side_of=dot(normalize(h+1e-4),vec2(.42,.91));
        tread=mix(tread,mix(vec3(.560,.486,.380),vec3(.640,.558,.432),body),in_*.58);
        tread*=mix(vec3(1.),side_of>0.?vec3(.84,.83,.89):vec3(1.09,1.08,1.04),rim*smoothstep(.10,.55,abs(side_of)));
        tread*=mix(vec3(1.),vec3(.915,.915,.945),deep*(1.-.8*in_))*mix(vec3(1.),vec3(1.10,1.09,1.05),dry);

        vec3 riser=mix(mix(vec3(.178,.152,.188),vec3(.232,.198,.222),drawn(side_-.32,.0)),mix(vec3(.292,.248,.252),vec3(.362,.306,.286),drawn(side_-.76,.0)),drawn(side_-.52,.0));
        riser*=mix(vec3(1.),vec3(.86,.86,.93),deep)*mix(vec3(1.),vec3(1.12,1.10,1.06),dry);
        vec3 stone=mix(tread,riser,front);

        { vec2 q_=(front>.5?vec2(p.x+.4*p.y,1.35*p.y):vec2(p.x+.25*p.z,1.45*p.z-.2*p.x))+.35*torn; vec2 big=chips(q_*vec2(9.5,12.)+3.), small=chips(q_*vec2(23.,31.)+11.);
          float hold=1.-smoothstep(.004,.016,px), keep=mix(mix(.34,.10,in_),1.,front), w1=px*13., w2=px*32.;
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

        stone*=mix(vec3(1.),mix(vec3(1.10,1.055,1.06),vec3(.96,.97,1.22),front),uCleanDay);

        stone*=mix(vec3(1.),vec3(.30,.31,.37),uNoSun);
        diffuseColor.rgb=stone;
      `)},e.customProgramCacheKey=()=>o()+"-limestone"}var Cm=`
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

  float px=length(fwidth(p)), k=px/.034;
  vec4 t=textureLod(uWoodTile,paper*vec2(.12,.95)+i*vec2(.371,.617),log2(max(1.,px*.6*float(textureSize(uWoodTile,0).x))));
  float deep=woodCoat(t.g-.02,k,.32), pale=woodCoat(t.b+.10*(t.a-.5),k,.22);
  vec3 oak=mix(vec3(.118,.074,.047),vec3(.176,.122,.080),.5+.5*sin(7.7*i));
  oak*=mix(vec3(1.),vec3(.60,.54,.52),deep); oak=mix(oak,oak*vec3(1.42,1.38,1.32),pale*(1.-deep));

  float worn=.60-1.0*a+.22*(t.r-.5)-.9*abs(across+.012)/pitch, hollow=woodCoat(.5+2.2*(worn-.10),1.4*k,.4)*(1.-rim), deepest=woodCoat(.5+2.2*(worn-.42),2.*k,.1);
  oak=mix(oak,vec3(.300,.232,.164)*mix(vec3(1.),vec3(.74,.70,.68),deep)*(1.-.16*deepest),.80*hollow);
  float seam=(1.-smoothstep(.001,.009,gap))*(1.-rim);
  float bright=(1.-smoothstep(.0,.005,abs(gap-.012)))*(1.-rim);
  float front=1.-smoothstep(.008,.021,pitch*.5-across);
  oak*=1.-.64*seam-.29*rim;
  oak+=vec3(.098,.077,.04)*(bright+.53*front)*(.42+.40*t.r);
  if(endFace>.01){
    vec2 q=vec2(across+.096*cos(i),y+.112+.042*sin(i));
    float rings=sin(431.*length(q)+3.*t.r);
    vec3 cut=vec3(.26,.168,.092)*(.86+.23*rings);
    oak=mix(oak,cut*(.84-.31*rim),endFace);
  }
  float boundary=1.-smoothstep(.001,.008,gap);
  oak*=1.-.54*boundary*(1.-apron);
  float pins=length(vec2(end-.064,across-.021*cos(12.*i)));
  float polishPin=(1.-smoothstep(.004,.008,pins))*(1.-rim);
  float seat=1.-smoothstep(.007,.018,pins);
  vec3 tack=vec3(.108,.068,.027)+vec3(.49,.322,.15)*smoothstep(-.004,.004,across-.021*cos(12.*i));
  oak=mix(oak*(1.-.69*seat),tack,polishPin);

  float crown=mix(.16,.80,smoothstep(-px,px,y-.074-.012*(t.r-.5)));
  vec3 skirt=mix(vec3(.130,.078,.050),vec3(.080,.050,.036),deep);
  oak=mix(oak,skirt*crown,apron);
  float dry=smoothstep(-.018,.123,p.y+.039*(t.r-.5));
  float stop=high?abs(p.z+7.805):length(max(vec2(a-.733,-p.z-8.202),vec2(0.)));

  vec2 boot=max(abs(vec2(p.x-.665,p.z+8.385))-vec2(.070,.105),vec2(0.));
  if(!high)oak*=1.-.62*(1.-smoothstep(.004,.075,length(boot)))*(1.-apron);
  return oak*(.34+.66*dry)*(.35+.65*smoothstep(.0,.126,stop));
}`;var $x=`

bool woBox(vec3 p){ return p.x>3.62&&p.x<5.72&&p.y>.50&&p.y<1.115&&(p.z<-7.8255||p.z<-7.766&&(p.y<.857||p.x>3.74&&p.x<5.593)); }

bool woPost(vec3 p){ return p.y>.82&&p.z<-8.155&&abs(p.x-4.665)>.945&&woBox(p); }
vec2 woRound(vec3 p){ return vec2(p.x+sign(p.x-4.665)*(p.z+8.212),p.y-6.57); }
bool woEnd(vec3 p){ vec3 n=cross(dFdx(p),dFdy(p)); return p.y>.82&&abs(p.x-4.665)>.94&&woBox(p)&&abs(n.x)>.55*length(n); }
float woHash(vec2 p){ p=fract(p*vec2(.1031,.1030)); p+=dot(p,p.yx+33.33); return fract((p.x+p.y)*p.x); }
float woNoise(vec2 p){ vec2 i=floor(p),u=fract(p); u=u*u*(3.-2.*u); return mix(mix(woHash(i),woHash(i+vec2(1.,0.)),u.x),mix(woHash(i+vec2(0.,1.)),woHash(i+1.),u.x),u.y); }
vec3 wornOak(vec3 crisp,vec3 soft,vec2 uv,vec3 p,vec3 n){
  float px=length(fwidth(p)), near=1.-smoothstep(.003,.014,px);
  vec3 c=mix(soft,crisp,.34);

  bool box=woBox(p), end=woEnd(p), knee=box&&p.y<.82, post=woPost(p); float seam=0.;
  if(box){
    float cut=knee?floor(p.x*2.)*.37:step(.957,p.y)*.61+step(1.080,p.y)*.23; uv=(knee?vec2(p.y-.55*p.z,p.x+.35*p.z):post||end?woRound(p)+vec2(cut*7.,0.):vec2(p.x+cut*7.,p.y+.8*p.z))/3.+cut;
    c=mix(vec3(.072,.041,.025),mix(soft,crisp,.12),knee||end?0.:p.y>.82?.55*smoothstep(.945,.80,abs(p.x-4.665)):.55);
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

  if(p.x>3.62&&p.x<5.72&&p.y>.82&&p.y<1.115&&(end||p.z<-7.95)){
    float foot=smoothstep(.98,.85,p.y); c*=mix(vec3(1.),vec3(.70,.73,.66),foot*(.55+.45*woNoise(vec2(p.x*7.,p.y*16.))));
    c*=1.-.34*smoothstep(1.00,1.075,p.y)*(1.-smoothstep(1.075,1.082,p.y)); c*=1.+.42*smoothstep(1.080,1.086,p.y)*woNoise(vec2(p.x*24.,2.));
  }

  if(box&&!end&&p.y>.82&&p.z>=-7.95){
    float pull=woNoise(vec2(p.x*5.,1.7))*.6+woNoise(vec2(p.x*19.,4.1))*.4, edge=1.088-.034*pull, rub=smoothstep(edge-.0012-px*.7,edge+.0012+px*.7,p.y);
    c*=mix(vec3(1.18,1.16,1.12),vec3(2.35,2.20,1.95),rub); c*=1.+.30*rub*smoothstep(1.103,1.105+px,p.y);
  }
  return c;
}`,jx=`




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
bool shutterAt(vec3 p){ return p.z< -7.7&&p.y>2.7&&p.y<4.112&&min(abs(abs(p.x-4.6655)-.857),abs(abs(p.x+1.6345)-.857))<.262; }`;function Ki(e,t,o,n,r,i=null,a=!1){e.onBeforeCompile=s=>{Object.assign(s.uniforms,{uGardenSun:t,uGardenLive:r,uShMatrix:o.matrix,uShMap:o.map,uShNear:o.near,uShSize:o.size,uShOn:o.on,uShLite:o.lite}),a&&(s.uniforms.uTimber=bi(),s.uniforms.uWoodTile=st,s.uniforms.uLanternOn=Er,s.vertexShader=`varying vec3 vPlank;
`+s.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vPlank=position;`),s.fragmentShader=`uniform mat4 modelMatrix;
`+Mr+Si+jx+$x+Tt+Cm+yf+`varying vec3 vPlank;
`+s.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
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
          vec2 pull=along;
          #ifdef USE_MAP
          if(cut.x<.08&&!(abs(vPlank.x-1.466)<.75&&vPlank.y<2.40))pull=woBox(vPlank)&&vPlank.y>.82&&(vPlank.z<-8.155||woEnd(vPlank))?woRound(vPlank):vMapUv*3.;
          #endif

          { float px=length(fwidth(vPlank)); vec4 t=textureLod(uWoodTile,vec2(pull.x/2.2,pull.y/.55)+.37,log2(max(px*float(textureSize(uWoodTile,0).x)/.55,1.))); vec3 f=t.rgb+.22*(t.a-.5); float k=px/.030;
            diffuseColor.rgb*=vec3(.86,.82,.79)*mix(vec3(1.),vec3(.66,.60,.58),woodCoat(f.g,k,.34))*mix(vec3(1.),vec3(1.28,1.24,1.17),woodCoat(f.b,k,.22)); }
        }`)),a&&(s.uniforms.uGardenBrush=Qo()),i&&(s.uniforms.uSillFlowerDetail={value:i},s.vertexShader=`varying vec2 vSillUv; varying float vSillHeight;
`+s.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
        vSillUv=uv; vSillHeight=position.y;`),s.fragmentShader=`uniform sampler2D uSillFlowerDetail; varying vec2 vSillUv; varying float vSillHeight;
`+s.fragmentShader),s.vertexShader=s.vertexShader.replace("#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )","#if 1"),s.vertexShader=`uniform mat4 uShMatrix; varying vec2 vGardenGround; varying vec3 vGardenNormal; varying vec4 vShCoord;
`+s.vertexShader.replace("#include <project_vertex>",`
      vGardenNormal=inverseTransformDirection(normalize(transformedNormal),viewMatrix);
      vec3 gardenWorld=(modelMatrix*vec4(transformed,1.)).xyz; vGardenGround=gardenWorld.xz;
      vShCoord=uShMatrix*vec4(gardenWorld+vGardenNormal*.025,1.);
      #include <project_vertex>`),s.fragmentShader=`uniform vec3 uGardenSun; uniform float uGardenLive; varying vec2 vGardenGround; varying vec3 vGardenNormal;
`+n+s.fragmentShader.replace("#include <opaque_fragment>",`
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
      #include <opaque_fragment>`)},e.customProgramCacheKey=()=>"garden-paint-v924-"+!!i+"-"+a}var{cos:Kx,sin:Xi,PI:Xx}=Math,Yx=1.09;function Fm(){let e=mi({lod:!0}),t=[],o=new Kt,n=new Kt,r=So(0,0,0),i=(f,l,m)=>o.set(f).lerp(n.set(l),m),a=[{vertex:0,near:0,far:0}],s=0,d=0;function y(f,l,m=1,w=0,p=0,_=0,x=0){let g=e.point(r.set(f.x+s,f.y-d,f.z),l,m);return t.push(Math.round(127*w),Math.round(127*p),_,Math.round(125*Xi(x*19.3))),g}e.grid(3,24,(f,l)=>{y(So(3.71+1.91*f,Yx+.007*Xi(Xx*l)+.0035*Xi(41*f+4*l)+.003*Kx(29*l+23*f),-8.178+.332*l),i(4140828,5915949,Math.min(1,l*1.55)),.62+.17*Xi(31*f+6*l),2*f-1,l,-85,0)},[3,3]);for(let[f,l]of[[ul,0],[5.838,.043]])a.push(e.mark()),s=f-ul,d=l,s1(e,y,i);let u=e.finish("The boxes under the windows");return u.geometry.setAttribute("floret",new $0(new Int8Array(t),4,!0)),Zx(u,a,e.mark()),u}function Zx(e,t,o){let n=e.geometry,r=n.attributes.position,i=So(0,0,0),a=So(0,0,0),{near:s,far:d}=e.userData.lod,y=new Le,u=new Ot;for(let m=0;m<t.length;m++){let w=t[m],p=(t[m+1]??o).vertex;w.box=new Qe;for(let _=w.vertex;_<p;_++)w.box.expandByPoint(i.fromBufferAttribute(r,_));w.box.expandByScalar(.1),w.wide=w.box.clone().expandByScalar(.15)}let c=!1,f=!1,l=null;e.onBeforeRender=(m,w,p)=>{if(n.drawRange.start||n.drawRange.count!==1/0||p.isArrayCamera||n.index!==s&&n.index!==d)return;a.setFromMatrixPosition(p.matrixWorld);let _=n.index===s?"near":"far";_==="near"&&t.every(E=>E.box.getCenter(i).applyMatrix4(e.matrixWorld).distanceToSquared(a)>36)&&(_="far",n.setIndex(d),f=!0),y.multiplyMatrices(p.projectionMatrix,p.matrixWorldInverse).multiply(e.matrixWorld),u.setFromProjectionMatrix(y);let x=0,g=t.length;l||=_i(new Le);let v=!e.userData.seenThrough?.()&&l.from(i.copy(a).applyMatrix4(y.copy(e.matrixWorld).invert())),b=E=>!u.intersectsBox(E.box)||v&&l.self.hides(E.wide);for(;x<g&&b(t[x]);)x++;for(;g>x+1&&b(t[g-1]);)g--;if(!x&&g===t.length)return;let S=(t[x]??o)[_];n.setDrawRange(S,(t[g]??o)[_]-S),c=!0},e.onAfterRender=()=>{f&&n.setIndex(s),c&&n.setDrawRange(0,1/0),f=c=!1}}function Im(e){let t=e.onBeforeCompile,o=e.customProgramCacheKey.bind(e);e.onBeforeCompile=n=>{t(n),n.uniforms.uGardenBrush=Qo(),n.uniforms.uWoodTile=st,n.vertexShader=`attribute vec4 floret; varying vec4 vFloret;
`+n.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vFloret=floret;`),n.fragmentShader=vi+Tt+`varying vec4 vFloret;
`+n.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>

    diffuseColor.rgb=clamp(diffuseColor.rgb,0.,1.5);
    if(vFloret.z<-.1){
      if(vFloret.z>-.5){
        diffuseColor.rgb=woodPaint(diffuseColor.rgb,vFloret.xy,vFloret.w,0.,max(length(dFdx(vFloret.xy)),length(dFdy(vFloret.xy))));
      }else{
        vec4 wash=texture2D(uGardenBrush,vFloret.xy*vec2(2.056,1.29));
        diffuseColor.rgb*=.58+.91*wash.r+.51*wash.g+.41*wash.b;
      }
    }`)},e.customProgramCacheKey=()=>o()+"-window-box"}var qm=to.has("house");function Gm(e,t,o,n,r,i,a=!1){let s=d=>new t.Color(...d.map(y=>y/255)).convertSRGBToLinear();e.onBeforeCompile=d=>{Object.assign(d.uniforms,{uTrowelTile:ha.tile,uTrowelOn:ha.on,uStackTile:st,uNoSun:Et,uStackHour:Sr,uChimneySun:o,uChimneyLive:i,uChimneyLit:{value:s(a?[103,106,98]:qm?[152,120,92]:[169,155,128])},uChimneyShade:{value:s(a?[43,47,43]:qm?[54,41,26]:[49,54,45])},uChimneyMedian:{value:s(a?[147,151,149]:[197,177,151])},uShMatrix:n.matrix,uShMap:n.map,uShNear:n.near,uShSize:n.size,uShOn:n.on,uShLite:n.lite}),d.vertexShader=`uniform mat4 uShMatrix; varying vec4 vShCoord; varying vec3 vChimneyNormal; varying vec3 vChimneyLocal;
`+d.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
   vec3 world=(modelMatrix*vec4(position,1.)).xyz;
   vChimneyLocal=position;
   vChimneyNormal=inverseTransformDirection(normalize(normalMatrix*normal),viewMatrix);
   vShCoord=uShMatrix*vec4(world+vChimneyNormal*.055,1.);`),d.fragmentShader=`uniform vec3 uChimneySun,uChimneyLit,uChimneyShade,uChimneyMedian; uniform float uChimneyLive,uNoSun,uStackHour; varying vec3 vChimneyNormal; varying vec3 vChimneyLocal;
`+on+(a?"":Jf)+r+d.fragmentShader.replace("#include <opaque_fragment>",`
   vec3 n=normalize(vChimneyNormal);
   vec3 key=normalize(mix(vec3(.840,.242,.485),uChimneySun,uChimneyLive));
   float facing=smoothstep(-.025,.72,dot(n,key))*(1.-.72*uNoSun);
   shFaces=facing; float visibility=mix(1.,meadowShadow(),uChimneyLive);
   vec3 pigment=mix(vec3(1.),clamp(diffuseColor.rgb/uChimneyMedian,vec3(.48),vec3(1.48)),${a?".94":".22"});
   outgoingLight=mix(mix(uChimneyShade,uChimneyLit,.09),uChimneyLit,facing*visibility)*pigment*sceneShadowContrast(facing*visibility);

   outgoingLight*=mix(vec3(1.),mix(vec3(1.75,2.0,2.65)*(.90+.16*n.y),vec3(.80,.84,.98),smoothstep(0.,.08,min(uStackHour,1.-uStackHour))),smoothstep(.25,.8,dot(n.xz,vec2(-.765,-.644)))*(1.-facing*visibility)*uChimneyLive);
   ${a?"":gu+`
   outgoingLight*=stackLime(vChimneyLocal,n,key,facing*visibility,1./gl_FragCoord.w);
   outgoingLight*=mix(vec3(1.),vec3(1.70,1.95,2.45),(1.-facing*visibility)*uChimneyLive*(1.-smoothstep(0.,.08,min(uStackHour,1.-uStackHour))));      // (by day: lime in the shade and not brown wood)`}
   #include <opaque_fragment>`)},e.customProgramCacheKey=()=>"laid-chimney-"+a}var Um=`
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
  float edge=clamp(fwidth(web),.02,.25); web=mix(web*.35,.62,smoothstep(.56-edge,.56+edge,web));
  return c*(1.+on*(.20+1.05*web)*vec3(1.,1.12,1.02))+on*web*vec3(.012,.026,.024);
}
`;var Vm=`
uniform vec4 uHomeFrame; uniform vec2 uHomeHalf;
vec3 wallFoot(vec3 c,vec2 p,float px){
  if(uStoneHalf.x<.01||uHomeHalf.x<.01) return c;
  vec2 d=p-uStoneFrame.xy, q=vec2(dot(d,uStoneFrame.zw),dot(d,vec2(-uStoneFrame.w,uStoneFrame.z))); vec2 half_=uStoneHalf; bool back_=q.y<-5.; if(back_){ q+=vec2(.763,9.422); half_=vec2(.896,.284); }
  if(abs(q.x)>1.75||abs(q.y)>1.1) return c;
  d=p-uHomeFrame.xy; vec2 o=abs(vec2(dot(d,uHomeFrame.zw),dot(d,vec2(-uHomeFrame.w,uHomeFrame.z))))-uHomeHalf-.42; float wall=max(o.x,o.y), stone=length(max(abs(q)-half_+.06,vec2(0.)))-.06, soft=max(.004,.8*px), size=float(textureSize(uGardenBrush,0).x);
  vec4 t=textureLod(uGardenBrush,q*vec2(.83,1.3),log2(max(px*size*1.3,1.))), u=textureLod(uGardenBrush,q.yx*vec2(3.1,2.3)+.3,log2(max(px*size*3.1,1.)));
  float rag=.20*(t.r-.5)+.05*(u.r-.5)+.035*sin(q.x*5.3+2.+3.*q.y), along=max(abs(q.x)-half_.x,0.);
  float bed=max(.150+rag-stone,.300-.62*along+rag-wall)*step(-.12,wall), on=smoothstep(-soft,soft,bed)*(1.-.75*earthLaid); if(on<.01) return c;
  float seam=min(stone,abs(wall));
  vec3 loam=mix(vec3(.150,.100,.066),vec3(.212,.143,.088),smoothstep(-.04-px,.04+px,t.g-.5+.22*(u.g-.5)));
  loam*=mix(vec3(1.),vec3(1.16,1.13,1.06),smoothstep(.02,.06+px,.5*u.b+.9*t.b-.80))*mix(vec3(.60,.66,.84),vec3(1.),earthSun);
  loam*=mix(vec3(1.),vec3(.60,.56,.68),smoothstep(-soft,soft,.050+.060*(t.b-.5)-seam));

  if(back_){ loam=mix(vec3(.205,.128,.080),vec3(.330,.216,.134),smoothstep(-.05-px,.05+px,t.g-.5+.22*(u.g-.5)))*mix(vec3(1.),vec3(1.14,1.12,1.06),smoothstep(.02,.06+px,.5*u.b+.9*t.b-.80));
    vec4 bit=walkGrit(q+3.7,.19,.62,13.,px); loam=mix(loam,bit.rgb*vec3(.80,.74,.66),bit.a*smoothstep(.02,.06,bed)); bit=walkGrit(q+9.1,.074,.20,47.,px); loam=mix(loam,bit.rgb*.40,bit.a*(1.-smoothstep(.004,.012,px)));
    loam=mix(loam*mix(vec3(.97,.76,.60),vec3(1.),earthSun),vec3(.066,.043,.033),.86*(1.-smoothstep(.018-soft,.030+soft,stone+.05*(t.b-.5)))); }
  float cushion=gpNoise(q*vec2(2.3,3.1)+60.)+.12*(u.r-.5); loam=mix(loam,mix(vec3(.044,.082,.036),vec3(.090,.142,.046),smoothstep(-.03,.05+px,.5*(u.g-.5)+.8*(cushion-.72)))*mix(back_?vec3(.95,.92,.66):vec3(.62,.72,.80),vec3(1.),earthSun),smoothstep(.61-px,.64+px,cushion));
  return mix(c,loam*(1.-.26*smoothstep(.026,.0,bed)*smoothstep(.02,.008,px)),on);
}
`;var Yi=4,Zi=[128,64],Qx=.68,{min:za,max:Yl}=Math;function Jx(){let[e,t]=Zi,o=e*Yi,n=new Uint8Array(o*t*2),r=977,i=()=>(r=Math.imul(r,1664525)+1013904223>>>0)/4294967296;for(let a=0;a<Yi;a++){let s=new Float32Array(e*t),d=new Float32Array(e*t),y=26,u=Array.from({length:y},(c,f)=>{let l=(f+.5)/y-.5;return{order:i(),x:.5+.54*l+.05*(i()-.5),h:(1-1.5*l*l)*(.48+.47*i()),lean:.32*l+.14*(i()-.5),w:.01+.007*i(),g:i()}}).sort((c,f)=>c.order-f.order);for(let c of u)for(let f=0;f<t;f++){let l=(f+.5)/t,m=l/c.h;if(m>=1)break;let w=(c.x+c.lean*m*m)*e,p=c.w*e*(1-m**2.2)*(.7+.3*za(1,m*4)),_=za(1,Yl(0,(.06+.84*m)*(.72+.5*c.g)*(.35+.65*c.h/.9)));for(let x=Yl(0,Math.floor(w-p-1));x<=za(e-1,Math.ceil(w+p+1));x++){let g=za(1,Yl(0,p+.5-Math.abs(x+.5-w)))*za(1,.15+5*m),v=f*e+x;s[v]=s[v]*(1-g)+_*g,d[v]+=(1-d[v])*g}}for(let c=0;c<t;c++)for(let f=0;f<e;f++){let l=(c*o+a*e+f)*2;n[l]=Math.round(255*s[c*e+f]),n[l+1]=Math.round(255*d[c*e+f])}}return n}var Zl=null;function Km(){if(Zl)return Zl;let e=new bo(Jx(),Zi[0]*Yi,Zi[1],q0,No);return e.wrapS=e.wrapT=ai,e.magFilter=jt,e.minFilter=yr,e.generateMipmaps=!0,e.needsUpdate=!0,e.name="sward",Zl={value:e}}var Ql=.37,$m=.145,jm=.56,Jl=2,Xm=`
uniform sampler2D uSward;
vec2 swardBend(vec2 a){ return .36*abs(fract(a.yx*vec2(.71,.83)+vec2(.2,.7))-.5); }

vec3 sward(vec2 p,vec3 n,vec3 eye,float crest){
  vec2 dx=dFdx(p),dy=dFdy(p); float px=length(abs(dx)+abs(dy)),come=smoothstep(.005,.016,px)*(1.-smoothstep(.24,.62,px));
  if(come<.01)return vec3(1.);
  float far=max(length(eye.xz),.01); vec2 to=eye.xz/far, side=vec2(-to.y,to.x);
  float rate=max(eye.y/far+dot(n.xz,to)/max(n.y,.3),.035), reach=min(${$m.toFixed(3)}/rate,${(Ql*Jl).toFixed(3)});

  vec2 q=mat2(.891,.454,-.454,.891)*p, tq=mat2(.891,.454,-.454,.891)*to, sq=vec2(-tq.y,tq.x);
  float lod=max(0.,log2(length(vec2(dot(dx,side),dot(dy,side)))*${(Zi[0]/jm).toFixed(1)})+.2), lit=0.,left=1.,sway=2.4*crest,over=smoothstep(.10,.32,rate),tone=.28-.24*over;
  for(int k=${Jl-1};k>=0;k--){
    vec2 a=q+tq*((float(k)+.5)*${(1/Jl).toFixed(4)}*reach),c=floor((a+swardBend(a))*${(1/Ql).toFixed(5)});
    vec3 h=fract(sin(dot(c,vec2(12.71,31.17)))*vec3(43758.55,22578.15,19642.35));
    vec2 v=(c+.5+(h.xy-.5)*.80)*${Ql.toFixed(3)}; v-=swardBend(v)+q; float up=dot(v,tq)*rate, size=.70+.55*h.z, y=up/(${$m.toFixed(3)}*size), x=(dot(v,sq)+.020*y*y*sway)/(${jm.toFixed(3)}*size);
    if(up<=0.||y>=1.||abs(x)>=.5)continue;
    vec2 s=textureLod(uSward,vec2((floor(h.x*3.99)+.5+(h.y>.5?x:-x)*.97)*${(1/Yi).toFixed(4)},y),min(lod,5.)).rg*smoothstep(1.,.8,y);
    lit+=left*(s.y*.54+.80*s.x)*(1.+tone*(h.y-.5)); left*=1.-s.y; if(left<.03)break;
  }
  float v=mix((lit+left*.54)*${(1/Qx).toFixed(4)},1.,.66*over);
  return mix(vec3(1.),v*mix(vec3(.93,1.,1.12),vec3(1.05,1.01,.92),smoothstep(.72,1.35,v))*(1.+crest*vec3(.40,.34,.19)),come);
}
`,Ym=`
uniform vec3 uGustDir; uniform float uWindMean; varying float vCrest;
float meadowCrest(vec2 at){
  float along=dot(at,uGustDir.xy),over=dot(at,vec2(-uGustDir.y,uGustDir.x)),run=along-uGustDir.z;
  float crest=.5+.5*sin(.400*run+1.35*sin(.19*over+.6*sin(.05*run))+.8*sin(.083*over-.021*uGustDir.z+1.7));
  return crest*crest*(1.5-.5*crest)*smoothstep(.3,1.2,uWindMean);
}
`;var Qt={half:55,near:200,far:700},Zm={tan:.012,max:.5},Qi=e=>e.toFixed(4),Qm=.85,La="vec2 shadeWander(vec2 p){return .30*vec2(sin(p.x*1.7+1.9*sin(p.y*.83)),sin(p.y*1.9+1.7*sin(p.x*.71+2.)));}",Jm=`

float sceneDepth(vec2 uv){return dot(textureLod(uShMap,uv,0.),vec4(255./256.)/vec4(16777216.,65536.,256.,1.));}





float sceneBilinear(vec2 uv,vec3 c,vec2 slope,float k){
 vec2 p=(uv*uShSize-.5)/k,b=(floor(p)*k+.5)/uShSize,f=fract(p),q=b+vec2(k)/uShSize;
 float shK=4096./uShSize.x,cap=.0008*shK*k;
 vec4 z=c.z+clamp(slope.x*(vec4(b.x,q.x,b.x,q.x)-c.x)+slope.y*(vec4(b.y,b.y,q.y,q.y)-c.y),-cap,cap)-.00013*shK;
 vec4 s=step(z,vec4(sceneDepth(b),sceneDepth(vec2(q.x,b.y)),sceneDepth(vec2(b.x,q.y)),sceneDepth(q)));
 return mix(mix(s.x,s.y,f.x),mix(s.z,s.w,f.x),f.y);
}


float sceneAgree(vec3 c,vec2 slope,float k){
 vec2 w=vec2(1.);float shK=4096./uShSize.x,cap=.0008*shK*k,first=0.;
 for(int i=0;i<8;i++){
  vec2 at=((floor((c.xy*uShSize-.5)/k+1.5*w)+max(i<4?w:-w,0.))*k+.5)/uShSize;
  float one=step(c.z+clamp(dot(slope,at-c.xy),-cap,cap)-.00013*shK,sceneDepth(at));
  if(i==0)first=one;else if(one!=first)return -1.;
  w=i==3?w:vec2(-w.y,w.x);
 }
 return first;
}

float sceneFilter(vec3 c,vec2 slope,float k){
 bool lake=uShLite>1.5;
 vec2 r=lake?vec2(0.):vec2(1.5*k)/uShSize;float v=0.;int taps=lake?1:4;
 if(uShLite>.5&&!lake){float all=sceneAgree(c,slope,k);if(all>=0.)return mix(1.,all,uShOn);}
 for(int i=0;i<taps;i++){
  v+=sceneBilinear(c.xy+r,c,slope,k);
  r=i==1?vec2(r.x,-r.y):-r;
 }
 return mix(1.,v/float(taps),uShOn);
}



vec3 sceneCell(vec2 at){vec4 q=floor(texelFetch(uShNear,clamp(ivec2(at*vec2(textureSize(uShNear,0))),ivec2(0),textureSize(uShNear,0)-1),0)*255.+.5);float hi=floor(q.g/16.);return vec3((q.r*16.+hi)/4096.,((q.g-16.*hi)*256.+q.b)/4096.,q.a);}
float sceneSure(vec3 c,vec2 slope){
 vec3 cell=sceneCell(c.xy);float lean=abs(slope.x)+abs(slope.y);bool lite=uShLite>.5;
 if(c.z+min(max(lite?.0043:.0061,5.3/uShSize.x),max(lite?.0023:.0046,4.5/uShSize.x)*lean)<cell.x)return 1.;
 return c.z-min(.0066,.006*lean)-.00055>cell.y?1.-uShOn:-1.;
}
// The same of a wider disc, so wide of the map to either side of a place in it (the lake's shade, water.js): asked at its four corners, each of which answers for ${Qm.toFixed(2)} m round it. Its

float sceneSureWide(vec3 c,vec2 at,float wide){
 vec2 o=vec2(max(0.,wide-${(Qm/(2*Qt.half)).toFixed(7)}));bool light=c.z<.99,shade=true;
 for(int i=0;i<4;i++){vec3 cell=sceneCell(at+o);light=light&&cell.z>0.;shade=shade&&c.z-.0038>cell.y;if(o.x==0.||!light&&!shade)break;o=i==1?vec2(o.x,-o.y):-o;}
 return light?1.:shade?0.:-1.;
}
float scenePcf(vec3 c,vec2 slope,float k){float sure=sceneSure(c,slope);return sure<0.?sceneFilter(c,slope,k):sure;}
#ifdef LOOK_SOFT




float sceneSoft(vec3 c,vec2 slope){
 float sure=sceneSure(c,slope);if(sure>=0.)return sure;
 float shK=4096./uShSize.x,texM=${Qi(2*Qt.half)}/uShSize.x,rFar=${Qi(Zm.max)}/texM;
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


  float w=mix(dmin,dz/n,.25)*${Qi(Qt.far-Qt.near)}*${Qi(Zm.tan)}/texM;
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
`,qt=Mn+vi+`
uniform sampler2D uShMap, uShNear;
uniform vec2 uShSize;
uniform float uShOn;
uniform float uShLite;
varying vec4 vShCoord;
${Jm}vec3 sceneShadeTint(float lit){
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

 return mix(vec3(1.),vec3(.70,1.06,1.32),1.-clamp(lit,0.,1.));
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
`,e3=`
float mossHash(vec3 p) { p = fract(p * .1031); p += dot(p, p.zyx + 31.32); return fract((p.x + p.y) * p.z); }
float mossNoise(vec3 p) { vec3 i = floor(p), u = fract(p); u = u * u * (3. - 2. * u);
  return mix(mix(mix(mossHash(i), mossHash(i + vec3(1., 0., 0.)), u.x), mix(mossHash(i + vec3(0., 1., 0.)), mossHash(i + vec3(1., 1., 0.)), u.x), u.y),
    mix(mix(mossHash(i + vec3(0., 0., 1.)), mossHash(i + vec3(1., 0., 1.)), u.x), mix(mossHash(i + vec3(0., 1., 1.)), mossHash(i + 1.), u.x), u.y), u.z); }
vec4 barkMoss(vec3 p, vec3 n, float shade, float low, float foot, float grain, float cleft) {
  float patches = mossNoise(p * vec3(3.1, 1.7, 3.1)), up = smoothstep(-.10, .75, n.y); if (.55 * patches + .56 * low - .60 * up + .40 * (shade - .56) + .16 * cleft < .72) return vec4(0.);
  float lobes = mossNoise(p * vec3(13., 9., 13.) + 7.), torn = mossNoise(p * vec3(47., 30., 47.)), fine = 1. - smoothstep(.004, .014, foot);
  float bed = .55 * patches + .56 * low - .60 * up + .40 * (shade - .56) + .16 * cleft + .13 * (lobes - .5) + .12 * fine * (torn - .5) + .10 * (grain - .5);

  float nap = mossNoise(p * vec3(30., 13., 30.) + 5.), hold = bed + .10 * (nap - .5) - .80, w = max(.010, 1.5 * foot);
  float on = smoothstep(-w, w, hold), fringe = 1. - smoothstep(.075 - w, .075 + w, hold + .10 * (torn - .5) - .05 * lobes);
  float mass = smoothstep(.5 - 2. * w, .5 + 2. * w, .85 * lobes + .15 * nap + .60 * (.74 - low) + .5 * (.13 - hold));
  vec3 c = mix(vec3(.030, .052, .022), vec3(.066, .100, .030), mass); c = mix(c, vec3(.150, .186, .046), fringe * (.45 + .55 * step(.42, nap)));
  return vec4(c, on);
}

vec4 barkSod(vec3 p, float high, float grain, float foot) {
  float soft = max(.03, 5. * foot), torn = mossNoise(p * vec3(15., 5., 15.)), nap = mix(.5, mossNoise(p * vec3(52., 13., 52.)), 1. - smoothstep(.006, .016, foot));
  float edge = high + .34 * (torn - .5) + .30 * (nap - .5) + .12 * (grain - .5) - .10;
  return vec4(mix(vec3(.060, .104, .028), vec3(.128, .186, .042), smoothstep(.5 - soft, .5 + soft, .55 * nap + .45 * torn + .5 * (.8 - high))), smoothstep(.5 - 2. * soft, .5 + 2. * soft, edge));
}
`,t3=`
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
`,An=`
#ifdef SHADE_AT_POINTS
${Mn}
uniform sampler2D uShMap, uShNear; uniform vec2 uShSize; uniform float uShOn, uShLite; varying float vShade;
${Jm}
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
`;function ko(e,t,o,n,{wind:r=!1,turf:i=!1,glass:a=!1,roof:s=!1,bark:d=!1,soft:y=!1,stiff:u=!1,skim:c=!1,trim:f=!1,returns:l=!1,leafy:m=!1,low:w=!1,houseCentre:p=null,bank:_=null,ground:x=null,sward:g=!1,breeze:v=null}={}){g&&=!!(i&&x&&_&&v);let b=!!e.userData.glints,S=e.onBeforeCompile,E=e.customProgramCacheKey.bind(e);e.onBeforeCompile=k=>{S(k),(i||d||f)&&(k.uniforms.uGardenBrush=Qo()),s&&(k.uniforms.uLimeTile=_r.lime),s&&(k.uniforms.uWoodTile=st),k.vertexShader=k.vertexShader.replace("#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )","#if 1"),s&&(k.uniforms.uCleanDay=br),Object.assign(k.uniforms,{uSceneSun:t,uSceneLive:n,uShMatrix:o.matrix,uShMap:o.map,uShNear:o.near,uShSize:o.size,uShOn:o.on,uShLite:o.lite}),f&&(k.uniforms.uHouseCentre={value:p},k.uniforms.uTimber=bi()),i&&x&&Object.assign(k.uniforms,x.uniforms),g&&(k.uniforms.uSward=Km(),k.uniforms.uGustDir=v.gust,k.uniforms.uWindMean=v.spd),i&&x&&_&&Object.assign(k.uniforms,{uSea:_.level,uBankTime:_.time,uBankLight:jf});let z=c&&_;z&&Object.assign(k.uniforms,{uSkimSea:_.level,uSkimTime:_.time});let h=i&&x&&!r;k.vertexShader=(g?Ym:"")+(h?`uniform vec4 uHomeFrame; uniform vec2 uHomeHalf, uTreeFoot;
`+La+`
`:"")+`varying vec2 vSceneGround; varying vec3 vSceneNormal; varying vec3 vSceneWorld;
`+(s?`varying vec3 vRoofLocal, vSlopeNormal;
`:"")+(r?"":`uniform mat4 uShMatrix; varying vec4 vShCoord;
`)+k.vertexShader.replace("#include <project_vertex>",`${s?"vRoofLocal=position; vSlopeNormal=inverseTransformDirection(normalize(normalMatrix*vec3(0.,1.,position.z>-3.52?.886:-.886)),viewMatrix);":""}
   vSceneWorld=(modelMatrix*vec4(transformed,1.)).xyz;
   vSceneGround=vSceneWorld.xz;${g?" vCrest=meadowCrest(vSceneGround);":""}
   vSceneNormal=inverseTransformDirection(normalize(transformedNormal),viewMatrix);
   ${r?"":`vShCoord=uShMatrix*vec4((modelMatrix*vec4(transformed,1.)).xyz+vSceneNormal*${s?".012":c?"mix(.025,.062,1.-clamp(dot(vSceneNormal,uSceneSun),0.,1.))":".025"}${u?"+uSceneSun*.9":""},1.);`}
   ${h?`{
     vec2 d=vSceneGround-uHomeFrame.xy, out_=max(abs(vec2(dot(d,uHomeFrame.zw),dot(d,vec2(-uHomeFrame.w,uHomeFrame.z))))-uHomeHalf,0.);
     vec2 w=shadeWander(vSceneGround)*smoothstep(.9,2.4,length(out_))*smoothstep(1.,3.,distance(vSceneGround,uTreeFoot));
     vShCoord+=uShMatrix*vec4(w.x,0.,w.y,0.); }`:""}
   #include <project_vertex>`),(u||c)&&(k.vertexShader=`uniform vec3 uSceneSun;
`+k.vertexShader),d&&(k.vertexShader=`varying vec3 vWoodRest;
`+k.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
#ifndef WOOD_REST
#define WOOD_REST position
#endif
 vWoodRest=WOOD_REST;`),k.fragmentShader=`varying vec3 vWoodRest;
`+e3+t3+Eu+Mu+ku+_u+k.fragmentShader,k.fragmentShader=k.fragmentShader.replace("#include <colorspace_fragment>",`#include <colorspace_fragment>
 gl_FragColor.a*=1.-barkShine;`),k.uniforms.uBarkTile=Ln.tile,k.uniforms.uBarkOn=Ln.on,k.uniforms.uBarkDusk=Ln.dusk,k.uniforms.uBarkDay=Ln.day,k.uniforms.uBarkHour=Ln.hour);let M=i&&x?`uniform mat4 uShMatrix;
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
`:"",L=c?`uniform mat4 uShMatrix;
  float timberShadow(){
    if(uShOn<.01||shFaces<=0.)return 1.;
    vec3 c=vShCoord.xyz/vShCoord.w;
    if(c.x<0.||c.x>1.||c.y<0.||c.y>1.||c.z<0.||c.z>1.)return 1.;
    vec3 n=vSceneNormal,g=n.x*cross(uShMatrix[1].xyz,uShMatrix[2].xyz)+n.y*cross(uShMatrix[2].xyz,uShMatrix[0].xyz)+n.z*cross(uShMatrix[0].xyz,uShMatrix[1].xyz);
    vec2 slope=abs(g.z)>1e-9?clamp(-g.xy/g.z,-.6,.6):vec2(0.);
    return scenePcf(c,slope,1.6);
  }
`:"",A=`
   ${i&&x?`


   if(cameraPosition.y<0.&&!gl_FrontFacing&&vSceneWorld.y>.9&&distance(cameraPosition,vSceneWorld)<32.){ gl_FragColor=linearToOutputTexel(vec4(outgoingLight*.55,diffuseColor.a)); return; }`:""}
   vec3 sceneKey=normalize(mix(vec3(.840,.242,.485),uSceneSun,uSceneLive));
   ${d?`{ vec3 skin=normalize(vSceneNormal),look=normalize(vSceneWorld-cameraPosition); if(dot(skin,look)>0.)skin=-skin;
     shFaces=max(sceneFacing(vSceneNormal,sceneKey),smoothstep(-.42,.12,dot(skin,sceneKey))*max(0.,dot(look,sceneKey))); }`:""}
   ${i||d||m||b?"":`shFaces=${s?"max(sceneFacing(vSlopeNormal,sceneKey),sceneFacing(vSceneNormal,sceneKey))":"sceneFacing(vSceneNormal,sceneKey)"};`}
   ${s?"shNear=1.;":""}
   float sceneVisibility=mix(1.,${i&&x?"apronShadow(vSceneGround)":c?"timberShadow()":d||u?"meadowShadowFast()":"meadowShadow()"},uSceneLive);
   ${i?"outgoingLight=sceneMeadowPigment(outgoingLight,vSceneGround);":""}
   ${g?"outgoingLight*=sward(vSceneGround,normalize(vSceneNormal),cameraPosition-vSceneWorld,vCrest);":""}
   ${i&&x?"earthEye=cameraPosition-vSceneWorld;earthHigh=vSceneWorld.y;strawFine=smoothstep(.16,.60,length(fwidth(vSceneGround)));earthSun=mix(1.,sceneVisibility,uSceneLive);outgoingLight=gardenContact(wallFoot(groundDirt(turfDepth(groundPaint(outgoingLight,vSceneGround),vSceneGround,dot(footTraffic(vSceneGround),vec2(.69,.31)),length(fwidth(vSceneGround))),vSceneGround,length(fwidth(vSceneGround))),vSceneGround,length(fwidth(vSceneGround))),vSceneGround);":""}
   ${i&&x?"outgoingLight=campDusk(vSceneGround,sodDusk(vSceneGround,outgoingLight));":""}
   ${i&&x&&_?"outgoingLight=paintBank(outgoingLight,vSceneWorld,length(fwidth(vSceneGround)));":""}
   ${d?`{ sceneVisibility*=1.-uSceneLive*trunkShade(vSceneWorld,sceneKey); float f=sceneFacing(vSceneNormal,sceneKey)*sceneVisibility;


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
      float eve=uBarkDusk;
      #ifdef HAS_GIRTH
      eve*=smoothstep(.012,.035,vGirth);
      #endif
      float low_=barkLowSun(); if(laid>0.&&eve<1.&&low_<1.){ vec3 bark=hand<1.?barkPaint(p,sceneKey,length(fwidth(p)),light)*mix(vec3(1.),vec3(.78,.96,1.60),uBarkDay*(1.-light)):vec3(0.);
        if(hand>0.){ vec4 hewn=barkSkin(p,px_,py_,normalize(vSceneNormal),sceneKey,sceneFacing(vSceneNormal,sceneKey),sceneVisibility,own,away_); bark=mix(bark,hewn.rgb,hand); deep=hewn.a*hand; f=mix(f,barkSun,hand); }
        outgoingLight=mix(outgoingLight,mix(bark*vec3(1.10,1.06,1.)*mix(vec3(1.),glaze,.80*(1.-hand)),vec3(.178,.158,.063),foot*.30*(1.-hand)),laid); }
      if(low_>0.&&eve<1.) {
        float on_=low_;
        #ifdef HAS_GIRTH
        on_*=smoothstep(.012,.035,vGirth);
        #endif
        outgoingLight=mix(outgoingLight,barkLow(p,px_,py_,normalize(vSceneNormal),barkWay(p),sceneVisibility,own),on_); f=mix(f,.6,on_); deep*=1.-on_; }

      float housed=smoothstep(6.0,7.9,vSceneWorld.y)*laid/.94; outgoingLight*=mix(vec3(1.),vec3(.46,.50,.50),housed); f*=1.-.8*housed;

      if(eve>0.) {
        vec3 skin_=normalize(vSceneNormal), look_=normalize(vSceneWorld-cameraPosition); if(dot(skin_,look_)>0.)skin_=-skin_;
        vec4 dim_=barkEve(p,px_,py_,skin_,look_,sceneKey,barkWay(p),splitBark,own); outgoingLight=mix(outgoingLight,dim_.rgb*mix(vec3(1.),vec3(.20,.21,.20),smoothstep(5.7,7.3,vSceneWorld.y)),eve); f=mix(f,.6,eve); deep*=1.-eve; barkShine=dim_.a*eve*(1.-smoothstep(5.6,7.,vSceneWorld.y));
      }
      if(intimate>.0) {
        float scale=1.-smoothstep(.005,.046,length(fwidth(p)));

        vec3 cut=p-vec3(29.70,5.36,-3.06), up=vec3(-.3600,.9253,.1200); float end=dot(cut,up);
        if(abs(end)<.30&&dot(cut,cut)<.16) {
          float ring=length(cut-end*up)+.012*(wood.r-.5), cap=smoothstep(.30,.62,dot(normalize(vSceneNormal),up))*(1.-smoothstep(.25,.32,ring))*smoothstep(-.24,-.16,end);
          float fibre=mossNoise(p*vec3(62.,9.,62.)); vec3 heart=mix(vec3(.300,.190,.112),vec3(.560,.395,.235),fibre)*(1.+.13*sin(250.*ring)*scale)*mix(1.,.66,smoothstep(.13,.24,ring));
          outgoingLight=mix(outgoingLight,heart,cap*intimate*.88);
        }
      }
      if(beside>0.){ float grain=mix(.5,mossNoise(barkWay(p)*vec3(47.,5.5,47.)+19.),1.-smoothstep(.008,.022,length(fwidth(p)))); vec4 cushion=barkMoss(p,normalize(vSceneNormal),1.-smoothstep(-.35,.45,dot(normalize(vSceneNormal),vec3(.840,.242,.485))),1.-smoothstep(1.35,2.5,vSceneWorld.y),length(fwidth(p)),grain,deep);

        float under=dot(outgoingLight,vec3(.3,.6,.1));
        outgoingLight=mix(outgoingLight,cushion.rgb*(.62+2.3*min(under,.30)),cushion.a*beside*.96);
        #ifdef USE_COLOR_ALPHA

        float sod=vSceneWorld.y<2.2?1.-vColor.a:0.; outgoingLight*=mix(vec3(1.),vec3(.40,.36,.44),beside*smoothstep(.0,.55,sod)*(1.-.55*f));
        if(sod>.02){ vec4 turf_=barkSod(p,sod,grain,length(fwidth(p))); outgoingLight*=1.-.38*beside*turf_.a*(1.-smoothstep(.5,.6,turf_.a)); outgoingLight=mix(outgoingLight,turf_.rgb*(.55+2.2*min(dot(outgoingLight,vec3(.3,.6,.1)),.30)),smoothstep(.5,1.,turf_.a)*beside); }
        #endif
      }
      outgoingLight *= mix(1.,(.46+.80*f)*sceneShadowContrast(f),uSceneLive);

      vec3 look=normalize(vSceneWorld-cameraPosition), skin=normalize(vSceneNormal); if(dot(skin,look)>0.)skin=-skin;
      float graze=1.-min(1.,-dot(skin,look)), against=max(0.,dot(look,sceneKey));
      float rim=smoothstep(.58,1.,graze)*smoothstep(-.42,.12,dot(skin,sceneKey))*against*against*mix(.6,1.,sceneVisibility)*(1.-smoothstep(14.,38.,distance(cameraPosition,vSceneWorld)));
      outgoingLight+=rim*(1.-eve)*(.30+1.2*splitBark.g)*vec3(.74,.37,.10); outgoingLight=mix(outgoingLight,barkEdge,barkShine); }`:y?"outgoingLight=mix(outgoingLight,washingLight(outgoingLight,vSceneNormal,vSceneWorld-cameraPosition,sceneKey,sceneVisibility),uSceneLive);":m?`{
      float up=sceneFacing(vSceneNormal,sceneKey);${w?" up=mix(sceneFacing(vec3(0.,1.,0.),sceneKey),up,mix(.25,1.,sceneVisibility));":""}
      vec3 sunlit=sceneSurfaceLight(up,1.)*sceneShadeTint(up);
      vec3 sunk=sceneTurfLight(sceneVisibility)*sceneTurfTint(sceneVisibility)/(sceneTurfLight(1.)*sceneTurfTint(1.));

      float against=max(0.,dot(normalize(vSceneWorld-cameraPosition),sceneKey));
      float through=against*against*against*sceneVisibility;
      outgoingLight*=mix(vec3(1.),sunlit*mix(vec3(1.),sunk,.86)*(1.+through*vec3(.46,.42,.22))${w?"*mix(vec3(1.08,.99,.93),vec3(1.),sceneVisibility)":""},uSceneLive); }`:`outgoingLight *= mix(1.,${i?"sceneTurfLight(sceneVisibility)":"sceneSurfaceLight(sceneFacing(vSceneNormal,sceneKey),sceneVisibility)"},uSceneLive);
      outgoingLight *= mix(vec3(1.),${i?"sceneTurfTint(sceneVisibility)":"sceneShadeTint(sceneFacing(vSceneNormal,sceneKey)*sceneVisibility)"},uSceneLive);
      ${i&&x?"outgoingLight*=mix(vec3(1.),vec3(1.24,.965,.78),earthLaid*(1.-earthSun));      // (V781: earth in shade goes umber; by the grass's own cool tint it was wet cement)":""}`}
   ${l?`{ vec3 en_=normalize(vSceneNormal); float along_=dot(vSceneWorld.xz-vec2(0.,-1.),vec2(.644,-.765)), end_=max(smoothstep(.6,.8,abs(dot(en_,vec3(.644,0.,-.765)))),.75*smoothstep(.5,.9,-en_.y)*smoothstep(6.30,6.44,abs(along_-1.466))); outgoingLight*=mix(vec3(1.),vec3(.45,.42,.45),end_*(1.-smoothstep(.05,.45,sceneFacing(vSceneNormal,sceneKey)*sceneVisibility))*uSceneLive); 

      vec2 run_=vec2(along_,vSceneWorld.y+.3*dot(vSceneWorld.xz,vec2(.765,.644))); float pull_=hwNoise(run_*vec2(1.7,31.))*.65+hwNoise(run_*vec2(4.3,83.))*.35;
      outgoingLight*=mix(vec3(1.),mix(vec3(.42,.32,.25),vec3(.20,.145,.11),smoothstep(.44,.56,pull_)),1.-smoothstep(.007,.036,length(fwidth(run_)))); }`:""}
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
      outgoingLight+=(1.-.9*under)*vec3(.061,.049,.036)*smoothstep(.65,.83,salt.b+grain.g*.5);


      float nearTrim=1.-smoothstep(.007,.036,length(fwidth(board)));
      float endSplit=1.-smoothstep(.0,.12,joint);
      float thread=fract(11.*vSceneWorld.y+.16*grain.g+.12*sin(eave.x*4.));
      float split=1.-smoothstep(.015,.096,abs(thread-.5));
      outgoingLight*=1.-nearTrim*(.49*split*endSplit+.19*salt.g);
      outgoingLight*=.76+.37*rake.g+.13*rake.r;
      outgoingLight+=(1.-.8*under)*vec3(.102,.078,.047)*rake.b;
      outgoingLight *= mix(vec3(.71,.57,.43),vec3(.94,.84,.74),smoothstep(.15,.85,tn.y));
      outgoingLight *= mix(vec3(1.),mix(vec3(.62,.51,.41),vec3(.34,.25,.19),smoothstep(.52,.70,salt.g+.25*(grain.r-.5))),nearTrim*(1.-under));
      outgoingLight *= mix(vec3(1.),vec3(.36,.30,.28),under*nearTrim); }`:""}
   ${s?`{

    float hewn=1.-smoothstep(.075,.20,length(fwidth(vRoofLocal.xz)));
    float u=vRoofLocal.x, v=vRoofLocal.y*1.56;
    float facingRoof=sceneFacing(vSceneNormal,sceneKey);
    float oldLight=sceneSurfaceLight(facingRoof,sceneVisibility);
    float face=sceneFacing(vSlopeNormal,sceneKey);
    float planeLight=sceneSurfaceLight(face,sceneVisibility);


    float planarShare=mix(.99,.22,hewn)*uSceneLive;
    outgoingLight*=mix(1.,planeLight/max(oldLight,.01),planarShare);
    vec3 washed_=vec3(1.);
    ${to.has("house")?vu:""}

    ${xu}
    if(uShLite>1.5) outgoingLight*=vec3(.80,.86,1.25);
    { vec3 along=normalize(cross(vec3(0.,1.,0.),vSlopeNormal)), up=cross(vSlopeNormal,along);
      if(uShLite<1.5)outgoingLight*=clay(vec2(u*sign(vSlopeNormal.z),v),vec2(dot(sceneKey,along),dot(sceneKey,up)),oldLight);


      vec3 tn=normalize(vSceneNormal); float turned=(1.-smoothstep(-.06,.22,dot(normalize(vSlopeNormal),sceneKey)))*uSceneLive
        *smoothstep(.01,.10,dot(normalize(cameraPosition-vSceneWorld),normalize(vSlopeNormal)));
      float crown=clamp(dot(tn,normalize(vSlopeNormal)),0.,1.), roll=dot(tn,along);
      float open=mix(smoothstep(.35,1.,crown)*(1.+.55*roll),.72,1.-hewn);
      outgoingLight*=mix(vec3(1.),vec3(1.42,1.20,1.10)+open*vec3(1.10,.92,1.02),turned);
      outgoingLight*=mix(vec3(1.),vec3(1.03,1.06,1.42),turned);
      outgoingLight*=mix(mix(vec3(.93,1.03,1.62),vec3(.90,.98,1.42),turned),vec3(1.),uCleanDay); }



    if(dot(cameraPosition-vSceneWorld,vSlopeNormal)<0. && vRoofLocal.y>5.1 && abs(vRoofLocal.x-1.466)<6.45)
      outgoingLight=vec3(.03,.016,.012);
   }`:""}
   ${z?"outgoingLight=waterLight(outgoingLight,vSceneWorld,normalize(vSceneNormal),sceneKey,smoothstep(-17.2,-18.6,vSceneWorld.z));":""}
  `,R=a?"vec2 q = vGlassUv;":"#include <opaque_fragment>";k.fragmentShader=(g?`#define TURF_THIN 1.
varying float vCrest;
`:"")+"uniform vec3 uSceneSun; uniform float uSceneLive; varying vec2 vSceneGround; varying vec3 vSceneNormal; varying vec3 vSceneWorld;"+(f?Si+" uniform vec3 uHouseCentre;":"")+(s?" varying vec3 vRoofLocal, vSlopeNormal; uniform float uCleanDay;"+Mi+on+xi+Tf+Tt:"")+(l&&!s?on:"")+`
`+qt+(i&&x?en+Vm:"")+(i&&x&&_?Kf:"")+(g?Xm:"")+(z?Um:"")+M+L+k.fragmentShader.replace(R,A+R)},e.customProgramCacheKey=()=>E()+"-scene-light-v713b-"+(s?"hw-":"")+(u?"stiff-":"")+(c?"skim-":"")+(m?"leafy-":"")+(w?"low-":"")+(b?"glints-":"")+(g?"sward-":"")+(l?"returns-":"")+[r,i,a,s,d,y,f,!!x,!!(i&&x&&_)].join("-"),e.needsUpdate=!0}function ed(e,t=""){return/home|tree|bench|clothes/.test(e)||/^WEB_HM_(home|bench|clothes|shore)_/.test(t)||/^WEB_Illustrated(Bark|Leaf)/.test(t)||/^WEB_petal_/.test(t)}var Ji=`float sceneTurfHill(vec2 q){ return .5+.5*sin(2.3*q.x+1.7*sin(1.1*q.y+.6*q.x))*sin(2.6*q.y-1.4*sin(.9*q.x-.7*q.y)); }
`,td=qt.slice(qt.indexOf("vec3 sceneTurfTint("),qt.indexOf("float sceneFacing("));var od=`


float sideDabs(vec2 p, float px) {
  vec2 at = (p - vec2(5.35, 1.95)) / vec2(1.75, 1.70); at = vec2(at.x + .30 * at.y, at.y); float heap = exp(-dot(at, at));
  float way = .5 * (hwNoise(p * .9 + vec2(0., 4.)) - .5), cloud = .62 * hwNoise(vec2(p.x * .62 + way, p.y * .95 - way)) + .38 * hwNoise(vec2(p.x * 1.7 + 9., p.y * 2.3 + way));
  return (.032 + .37 * heap) * (.35 + 1.3 * cloud) * smoothstep(.10, .45, p.y);
}
`;var o3=to.has("house"),nd={front:4.24,rear:4.28};function rd(e,t,o,n,r,i,a){let s=y=>new t.Color(...y.map(u=>u/255)).convertSRGBToLinear(),d={uPlasterCenter:{value:new t.Vector3(...o.center)},uPlasterLit:{value:s(o.lit_srgb)},uFrontLit:{value:s(o.front_lit_srgb||o.lit_srgb)},uPlasterShade:{value:s(o.shade_srgb)},uRearShade:{value:s(o.rear_shade_srgb)},uPlasterMedian:{value:s(o.source_median_srgb)},uWearBounds:{value:new t.Vector4(...o.weathered_corners)},uSideTextureStrength:{value:o.side_texture_strength??.22},uGablePaint:{value:e.name.startsWith("WEB_HM_home_plaster_38")?1:0},uGableMedian:{value:s([127,128,110])},uPlasterSun:n,uPlasterLive:a,uWallSun:Sn,uNoSun:Et,uLanternOn:Er,uCleanDay:br,uLimeTile:_r.lime,uWallTile:st,uShMatrix:r.matrix,uShMap:r.map,uShNear:r.near,uShSize:r.size,uShOn:r.on,uShLite:r.lite,uHwOpen:Pt.rect,uHwOpenSpan:Pt.span,uHwOpenNo:Pt.no,uHwOpenKind:Pt.kind};pa.sun=n,pa.live=a,e.onBeforeCompile=y=>{Object.assign(y.uniforms,d),y.vertexShader=`uniform mat4 uShMatrix; uniform vec4 uWearBounds; varying float vQuietSide; uniform vec3 uPlasterCenter; varying vec4 vShCoord;
      varying vec3 vPlasterWorld; varying vec3 vPlasterNormal; varying vec3 vPlasterLocal; varying float vWallAxis;
`+y.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
      vPlasterWorld=(modelMatrix*vec4(position,1.0)).xyz;
      vPlasterLocal=vec3(position.x,-position.z,position.y);





      vWallAxis=abs(normal.x)>abs(normal.z) ? 1. : 0.;
      vQuietSide=(abs(normal.x)>.75 && position.x<uWearBounds.x+.10) ? 1. : 0.;
      vec3 wallNormal=abs(normal.x)>abs(normal.z) ? vec3(sign(normal.x),0.,0.) : vec3(0.,0.,sign(normal.z));
      if(abs(normal.y)>.9) wallNormal=vec3(0.,sign(normal.y),0.);
      vPlasterNormal=inverseTransformDirection(normalize(normalMatrix*wallNormal),viewMatrix);
      vec3 radial=vec3(vPlasterWorld.x-uPlasterCenter.x,0.,vPlasterWorld.z-uPlasterCenter.z);
      if(dot(vPlasterNormal,radial)<0.)vPlasterNormal=-vPlasterNormal;
      vShCoord=uShMatrix*vec4(vPlasterWorld,1.0);   // (the house's bend is added after this, web/src/main.js)`),y.fragmentShader=y.fragmentShader.replace("#include <map_fragment>",`
      #ifdef USE_MAP


      vec4 paint=plasterPaint(map,vMapUv); float run=max(uGablePaint,step(.5,vWallAxis));
      if(run>0.) paint.rgb=mix(paint.rgb,mix(softPic(map,vMapUv,6.+2.5*uGablePaint).rgb,paint.rgb,.20),run);
      diffuseColor*=paint;
      #endif`),y.fragmentShader=`
      vec4 plasterPaint(sampler2D pigmentMap,vec2 uv){


        return texture2D(pigmentMap,uv);
      }
      uniform mat4 uShMatrix; vec4 plasterSh;
      uniform vec3 uPlasterCenter,uFrontLit,uPlasterLit,uPlasterShade,uRearShade,uPlasterMedian,uPlasterSun;
      uniform float uPlasterLive,uSideTextureStrength,uGablePaint,uWallSun; uniform vec3 uGableMedian; uniform float uNoSun,uCleanDay; varying float vQuietSide; uniform vec4 uWearBounds; varying vec3 vPlasterWorld,vPlasterNormal,vPlasterLocal; varying float vWallAxis;
`+Mi+xi+on+pu+Mr+od+Bf+Sl+i.replaceAll("vShCoord.xyz/vShCoord.w","plasterSh.xyz/plasterSh.w")+y.fragmentShader.replace("#include <opaque_fragment>",`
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


      float dim_=uNoSun, back_=0., glance_=0., ebb_;
      { float mine_=smoothstep(-.04,.72,dot(square,key)), next_=smoothstep(-.04,.72,dot(corner45*1.41421-square,key)); back_=behind*(1.-smoothstep(.02,.22,max(mine_,next_))); dim_=max(uNoSun,back_); ebb_=(1.-behind)*(1.-uNoSun)*(1.-smoothstep(.40,.75,wall>.5?mine_:next_))*smoothstep(.15,.55,wall>.5?next_:mine_); facing=mix(facing,mix(mine_,next_,.5*meld),dim_);

        glance_=(1.-behind)*(1.-uNoSun)*(1.-smoothstep(.30,.55,max(mine_,next_)))*smoothstep(.0,.06,max(mine_,next_)); facing=mix(facing,mix(mine_,next_,.5-.5*smoothstep(.05,.20,edge_)),glance_);
        meld=mix(meld,1.-smoothstep(.088,.30,edge_),back_); meld=mix(meld,1.-smoothstep(.05,.20,edge_),glance_); long_=mix(long_,wall>.5?.5*meld:1.-.5*meld,glance_); }





      vec2 toEdge=.5*(uWearBounds.zw-uWearBounds.xy)-abs(vPlasterLocal.xy-.5*(uWearBounds.xy+uWearBounds.zw));
      float turn=(1.-smoothstep(.10,.50,toEdge.x))*(1.-smoothstep(.10,.50,toEdge.y))*(1.-glance_);


      float skim=1.-smoothstep(.20,.45,abs(dot(square,key))), texel=1./(length(vec3(uShMatrix[0].x,uShMatrix[1].x,uShMatrix[2].x))*float(textureSize(uShMap,0).x));
      plasterSh=vShCoord+uShMatrix*vec4(mix(n,square,glance_)*max(.025,4.*texel*skim)+corner45*.12*turn,0.);
      shFaces=facing; shNear=1.; float visibility=mix(1.,meadowShadow(vec3(0.,0.,min(1.,4.*turn))),uPlasterLive);

      visibility*=1.-min(1.,2.*turn)*smoothstep(4.36,4.50,vPlasterLocal.z);
      float light=facing*visibility;

      if(uShLite<1.5&&meld>0.) light=mix(light,turnedLight(light,vPlasterLocal),(1.-uNoSun)*smoothstep(.0,.15,meld)*(1.-smoothstep(.014,.030,length(fwidth(vPlasterLocal.xy)))));

      float round_soft=meld; if(uShLite<1.5&&meld>0.&&meld<1.){ meld=mix(meld,turnedLight(meld,vPlasterLocal),(1.-dim_)*(1.-.75*behind)*(1.-smoothstep(.014,.030,length(fwidth(vPlasterLocal.xy))))); long_=wall>.5?.5*meld:1.-.5*meld; }

      float cast_=0.; if(uShLite<1.5&&wall<.5&&vPlasterLocal.y<.5*(uWearBounds.y+uWearBounds.w)&&light>.02){ vec2 at_=vec2(vPlasterLocal.x,vPlasterLocal.z); float px_=max(length(dFdx(vPlasterLocal)),length(dFdy(vPlasterLocal)));
        cast_=castShade(at_,0.,px_,uWallSun)*(1.-smoothstep(.0,.8,round_soft))*smoothstep(.0,.5,light); }
      else if(uShLite<1.5&&light>.10&&uNoSun<.99){ float id_=wall>.5?(vPlasterLocal.x<.5*(uWearBounds.x+uWearBounds.z)?2.:3.):1.; vec2 al_=(id_>2.5?1.:-1.)*vec2(square.z,-square.x);
        cast_=sideShade(vec2(wall>.5?vPlasterLocal.y:vPlasterLocal.x,vPlasterLocal.z),id_,vec3(dot(key.xz,al_),key.y,dot(key,square)),max(length(dFdx(vPlasterLocal)),length(dFdy(vPlasterLocal))))*(1.-smoothstep(.0,.8,round_soft))*smoothstep(.10,.5,light)*(1.-uNoSun); }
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
      pigment=mix(pigment,vec3(1.),.54*front); pigment=mix(pigment,vec3(1.),.5*uCleanDay*light);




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


      float meadow=exp(-max(vPlasterLocal.z,0.)*.62), above=smoothstep(.9,5.2,vPlasterLocal.z); above=mix(above,max(above,.62),uNoSun);
      vec3 seen=mix(mix(vec3(1.),vec3(1.15,1.09,.76),meadow*(1.-.5*behind*long_)*(1.-.85*uNoSun)),vec3(.84,.96,1.23),above*(1.-.35*behind*long_));
      fill*=mix(vec3(1.),seen/dot(seen,vec3(.2126,.7152,.0722))*(1.+.10*meadow),.85);


      float wash_=wall*(1.-meld), up_=clamp(vPlasterLocal.z/5.6,0.,1.);
      vec3 clear_=mix(mix(vec3(1.20,1.10,.56),vec3(1.09,.925,1.13),smoothstep(.02,.40,up_)),vec3(.82,.96,1.40),smoothstep(.42,1.,up_)), eye_=vec3(.2126,.7152,.0722);
      fill=mix(fill,dot(fill,eye_)*mix(1.62,1.12,step(.5*(uWearBounds.x+uWearBounds.z),q.x))*clear_/dot(clear_,eye_),.85*wash_);
      outgoingLight=mix(fill,lit,light)*pigment*sceneShadowContrast(light)*eaveOcclusion;

      float rain_=0., worn_=0., crack_=0., under_=9.;
      ${hu}
      vec3 lamp_=porchLight(vec3(q.x,vPlasterLocal.z,-vPlasterLocal.y),vec3(0.,0.,-1.),1./gl_FragCoord.w)*(behind*long_*(1.-.8*light))*vec3(.60,.54,.46)*mix(vec3(1.),pigment,.5); outgoingLight+=lamp_;

      vec2 coat_; { vec4 B=uWearBounds; vec2 span=B.zw-B.xy; float west=step(q.x,.5*(B.x+B.z));


        vec2 mid_=.5*(B.xy+B.zw), walk=q, in_=max(vec2(0.),vec2(.30)-(.5*span-abs(q-mid_)));
        if(min(in_.x,in_.y)>0.){ vec2 turned=.60*atan(in_,in_.yx)/1.570796; walk+=sign(q-mid_)*(wall>.5?vec2(0.,turned.y-in_.y):vec2(turned.x-in_.x,0.)); }
        float round_=wall>.5?mix(walk.y-B.y,span.y+span.x+B.w-walk.y,west):mix(walk.x-B.z,span.y+B.z-walk.x,behind);
        round_*=43.2/(2.*(span.x+span.y));
        coat_=vec2(round_,vPlasterLocal.z); }


      float shaded=1.-uWallSun*light;


      float turned_=dim_*(1.-uNoSun), end_=wall, pxl_=length(fwidth(vPlasterLocal)); if(turned_>0.&&edge_<.25) end_=smoothstep(-.11,.11,(wall>.5?1.:-1.)*max(edge_-.088,0.)+.08*(hwNoise(vec2(vPlasterLocal.z*2.4,3.))-.5));
      float slate_=mix(mix(wall*(1.-meld),wall>.5?1.-.25*meld:.75*meld,dim_),end_,turned_);
      if(slate_>0.){ float own=slate_*shaded; vec2 side_=vec2(q.y-uWearBounds.y+(q.x>.5*(uWearBounds.x+uWearBounds.z)?17.:0.),vPlasterLocal.z);
        outgoingLight*=mix(vec3(1.),vec3(.35,.393,.382)*mix(vec3(1.),vec3(1.46,1.53,1.64),mix(sideDabs(side_,max(fwidth(side_.x),fwidth(side_.y))),.4,meld*dim_)),own); }

      outgoingLight*=mix(vec3(1.),vec3(.775,.815,.885),behind*long_);


      { float ends_=mix(wall*(1.-meld),min(1.,2.6*end_),turned_);
        float near_=max(.42*around,ends_)*(1.-light)*(1.-smoothstep(.0,.05,dot(lamp_,eye_)));
        vec3 air_=mix(mix(vec3(1.20,1.10,.70),vec3(1.02,.96,1.13),smoothstep(.0,.36,up_)),vec3(.86,.97,1.34),smoothstep(.24,1.,up_));

        vec3 far_air=mix(mix(mix(vec3(1.22,1.06,.74),vec3(1.13,1.14,.63),uNoSun),vec3(1.0,.985,1.10),smoothstep(.0,mix(.27,.42,uNoSun),up_)),vec3(.80,.97,1.46),smoothstep(.20,.95,up_)); float afar_=smoothstep(.012,.042,pxl_);

        air_=mix(air_,uShLite<1.5?mix(vec3(1.03,.94,1.28),far_air,.12+.88*afar_):far_air,ends_);
        outgoingLight=mix(outgoingLight,dot(outgoingLight,eye_)*air_/dot(air_,eye_),.80*near_+(uShLite<1.5?.12*wall*(1.-meld)*near_*(1.-afar_):0.)); }


      if(uShLite<1.5) outgoingLight*=paintedWall(coat_,vec2(dot(key,vec3(n.z,0.,-n.x)),key.y),light*(1.-.7*cast_)*(1.-uNoSun),max(length(dFdx(vPlasterLocal)),length(dFdy(vPlasterLocal))),rain_*(1.-.45*uNoSun),worn_,crack_,vec4(wall*(1.-meld)*(1.-.62*uNoSun),.85*behind*long_*(1.-smoothstep(.0,.05,dot(lamp_,eye_))),under_,uNoSun*(1.-behind)*long_*(1.-smoothstep(.0,.05,dot(lamp_,eye_)))),behind*long_,max(smoothstep(.42,.10,edge_),smoothstep(.34,.04,abs(abs(q.x-1.466)-.70))*(q.x>1.466?.45:1.))-1.1*smoothstep(.13,.03,abs(q.x-2.44)));

      if(slate_>0.) outgoingLight=mix(outgoingLight,dot(outgoingLight,eye_)*vec3(1.035,.985,1.),.36*slate_*(1.-light)*(1.-uNoSun)*smoothstep(.003,.012,pxl_));

      if(slate_>0.&&q.x>.5*(uWearBounds.x+uWearBounds.z)){ float by_=slate_*(1.-light)*(1.-uNoSun), along_=q.y+17., rise_=vPlasterLocal.z+.50*(hwNoise(vec2(along_*.55,vPlasterLocal.z*.8))-.5)+.16*(hwNoise(vec2(along_*2.1,vPlasterLocal.z*3.)+7.)-.5);
        float low_=exp(-pow(max(rise_,0.)/2.15,1.5)); outgoingLight*=mix(vec3(1.),mix(vec3(.94,.96,1.02),vec3(2.30,2.06,1.34),low_),by_); }


      if(uCleanDay>0.){ float L_=dot(outgoingLight,eye_), cool_=uCleanDay*(1.-smoothstep(.10,.60,light))/(1.+pow(dot(lamp_,eye_)/.045,2.)), brown_=smoothstep(-.10,.55,(outgoingLight.r-outgoingLight.b)/max(L_,.001)), foot_=exp(-max(vPlasterLocal.z,0.)*1.6);
        outgoingLight=mix(outgoingLight,L_*mix(vec3(.88,.975,1.55),vec3(.90,.95,1.80),max(behind*long_,wall*step(.5*(uWearBounds.x+uWearBounds.z),q.x)))*mix(vec3(1.),vec3(1.06,1.02,.86),foot_),cool_*mix(.42,.70,brown_));
        outgoingLight*=mix(vec3(1.),vec3(1.,1.125,1.11),uCleanDay*smoothstep(.35,.85,light));

        float lee_=4.39-vPlasterLocal.z+.34*(hwNoise(vec2(coat_.x*.9,3.))-.5)+.12*(hwNoise(vec2(coat_.x*3.7,vPlasterLocal.z*2.))-.5);
        outgoingLight*=mix(vec3(1.),vec3(.60,.67,1.02),uCleanDay*light*longWall*(1.-behind)*(.46*smoothstep(.50,.34,lee_)+.30*smoothstep(1.05,.60,lee_))); }

      if(ebb_>0.&&edge_<.45) outgoingLight*=mix(vec3(1.),mix(vec3(.60,.47,.44),vec3(.56,.56,.80),uCleanDay),ebb_*smoothstep(.0,.35,light)*smoothstep(-.13,.15,(wall>.5?1.:-1.)*max(edge_-.088,0.)+.18*(hwNoise(vec2(vPlasterLocal.z*1.3,3.))-.5)));
      if(cast_>0.) outgoingLight*=castTone(cast_,vPlasterLocal.z);


      outgoingLight=mix(outgoingLight,vec3(.046,.027,.017),behind*longWall*smoothstep(4.44,4.48,vPlasterLocal.z));
      ${o3?`{




        float zb=vPlasterLocal.z, fw=max(.007,fwidth(zb));
        float eaveEdge=mix(mix(${nd.rear},${nd.front},front),4.16,smoothstep(.055,.14,fw));
        float band=smoothstep(eaveEdge-fw,eaveEdge+fw,zb)*step(zb,4.43)*longWall;
        outgoingLight=mix(outgoingLight,mix(vec3(.034,.019,.011),vec3(.100,.052,.020),smoothstep(.055,.14,fw)),band*.88);
        if(uGablePaint>.5){


          float own=(1.-meld)*shaded;
          outgoingLight*=mix(vec3(1.),vec3(.86,.90,.97),own);
          float dab=smoothstep(1.06,1.38,dot(pigment,vec3(1./3.)));
          outgoingLight=mix(outgoingLight,vec3(.097,.107,.110),dab*own*.75);
        }
        float footW=1.-smoothstep(.02,.24,vPlasterLocal.z);
        outgoingLight=mix(outgoingLight,outgoingLight*vec3(1.0,.84,.55),footW*.85);
      }`:""}
      #include <opaque_fragment>`)},e.customProgramCacheKey=()=>"limewash-relief"}var n3={z:.958,top:4.55},r3={z:.99,top:4.538};function ad({v:e,tri:t,grain:o}){let n=_o[0],r=(n.x[0]+n.x[1])/2,i=9794382,a=7096885,s=(f,l,m,w,p)=>{t(f,l,m,p),t(f,m,w,p)};function d(f,l,m,w,p,_,x,g,v,b,S=!1){let E=h=>[[-1,-1],[1,-1],[1,1],[-1,1]].map(([M,L])=>{let A=M*p/2,R=L*_/2,T=f(l+A,m+R,w+h);return T.uv=S?[R+m,A+l+h,.8]:[A+l,R+m+h,.8],T}),k=E(0),z=E(x);o(h=>h.uv),s(...z,g),s(...k.slice().reverse(),v);for(let h=0;h<4;h++){let M=(h+1)%4;s(k[h],k[M],z[M],z[h],h===2?b:v)}o(null)}function y(f,l){let m=-6.91+.558*l,w=4.218,p=.683*l,_=(k,z=0)=>{let h=.043-z;return[f(m-h,w+z,k),f(m+h,w+z,k),f(m+h,w+.144,k),f(m-h,w+.144,k)]},x=_(.01),g=_(.244),v=_(.25,.005);for(let k of[0,1,3]){let z=(k+1)%4;o(h=>[h.z+p,(k?h.y:h.x)+.59*p,.8]),s(x[k],x[z],g[z],g[k],a),s(g[k],g[z],v[z],v[k],i)}let b=.33*Math.sin(l*2.64);o(k=>{let z=k.x-r-m,h=z/.038+b;return[p+1.6*z,.37*p+.87*(k.y-w)-.016*h*h,.9]});let S=v[0],E=v[3];for(let k=1;k<=4;k++){let z=v[0].clone().lerp(v[1],k/4),h=v[3].clone().lerp(v[2],k/4);s(S,z,h,E,i),S=z,E=h}o(null)}function u(){let f=(l,m,w)=>e(r+l,m,n.hinge[1]+w);for(let l=0;l<23;l++)y(f,l);c(e,n3)}function c(f,{z:l,top:m}){let w=-5.355,p=0;for(;w<8.285;){let _=Math.min(.36+.13*(.5+.5*Math.sin(p*2.39)),8.285-w),x=m+.006*Math.sin(p*1.73),g=.004*Math.sin(p*3.1+.6);d(f,w+_/2,(x+m-.08)/2,l-.03+g,_+.001,x-m+.08,.03,[10324588,10982517,9732452][p%3],8219731,11574396),w+=_,p++}d(f,1.465,m-.041,l-.1,13.2,.16,.012,3023128,3023128,3023128)}return{porch:u,rear:()=>c((f,l,m)=>e(2.93-f,l,-7.025-m),r3)}}function id(e){for(let t=0;t<e.count;t++){let o=e.getZ(t),n=e.getY(t),r=Math.min(5.36-.8167*o,11.108+.8167*o)-.085;n>r&&n>4.3&&e.setY(t,r)}}var fn={y:[4.25,4.48],z:[-8.11,-7.76],x:[-4.89,7.82]},Gr={v:.508,height:.056,run:.42};function sd(e){let{position:t,uv:o}=e.attributes,n=e.index,r=new Set,i=new Set;for(let s=0;s<n.count;s+=3){let d=[n.getX(s),n.getX(s+1),n.getX(s+2)],y=d.every(u=>(t.getX(u)<-4.95||t.getX(u)>7.87)&&t.getY(u)>4.3&&o.getY(u)>.74&&o.getY(u)<.775);d.forEach(u=>(y?r:i).add(u))}let a=0;for(let s of r)if(!i.has(s)){let d=t.getX(s),y=t.getY(s),u=t.getZ(s),c=y+.8167*Math.abs(u+3.5125)-8.057,f=Math.min(1,Math.max(0,d<0?-4.98-d:d-7.91)/.4);o.setXY(s,u*Gr.run,Gr.v+Gr.height*Math.min(1,Math.max(0,f>.9?.5+c*3.2:f*.5))),a++}return{count:a,shared:r.size-a}}function ld(e){let{position:t,uv:o}=e.attributes,n=e.index,r=f=>{let l=t.getX(f),m=t.getY(f),w=t.getZ(f);return(l<fn.x[0]||l>fn.x[1])&&m>fn.y[0]&&m<fn.y[1]&&w>fn.z[0]&&w<fn.z[1]},i=f=>t.getX(f)>7.89&&t.getY(f)>.004&&t.getY(f)<.09&&t.getZ(f)>-5.85&&t.getZ(f)<-4.57,a=f=>t.getX(f)>7.88&&t.getX(f)<7.915&&t.getZ(f)>.705&&t.getZ(f)<.74&&t.getY(f)>3.9&&t.getY(f)<4.74,s=new Set,d=new Set,y=0,u=0;for(let f=0;f<n.count;f+=3){let l=[n.getX(f),n.getX(f+1),n.getX(f+2)];if(l.every(i)){for(let w=1;w<3;w++)n.setX(f+w,l[0]);y++}if(l.every(a)){for(let w=1;w<3;w++)n.setX(f+w,l[0]);u++}let m=l.every(r)?s:d;l.forEach(w=>m.add(w))}let c=0;for(let f of s)if(!d.has(f)){let l=t.getX(f),m=t.getY(f),w=t.getZ(f);o.setXY(f,(l+w)*Gr.run,Gr.v+Gr.height*(m-fn.y[0])/(fn.y[1]-fn.y[0])),c++}return{count:c,shared:s.size-c,planks:y,ribbons:u}}function cd(e,t,o,n=[],r=!1){let i=(x,g,v)=>new e.Vector3(x,g,v),a=[],s=[],d=[],y=null;function u(x,g,v,b){let S=new e.Color(b);for(let E of[x,g,v])a.push(E.x,E.y,E.z),s.push(S.r,S.g,S.b),y?d.push(...y(E)):d.push(0,0,0)}function c(x,g,v,b){let S=g.clone().sub(x).normalize(),E=S.clone().cross(Math.abs(S.z)<.9?i(0,0,1):i(0,1,0)).normalize(),k=S.clone().cross(E),z=h=>E.clone().multiplyScalar(v*Math.cos(h*Math.PI/3)).addScaledVector(k,v*Math.sin(h*Math.PI/3));for(let h=0;h<6;h++){let M=z(h),L=z(h+1),A=x.clone().add(M),R=g.clone().add(M),T=x.clone().add(L),W=g.clone().add(L);u(A,T,R,b),u(T,W,R,b),u(g,R,W,b)}}function f(x){let g=new e.BufferGeometry;g.setAttribute("position",new e.Float32BufferAttribute(a,3)),g.setAttribute("color",new e.Float32BufferAttribute(s,3)),g.computeVertexNormals(),g.computeBoundingBox(),g.computeBoundingSphere();let v=new e.MeshBasicMaterial({vertexColors:!0,side:e.DoubleSide});g.setAttribute("mill",new e.Float32BufferAttribute(d,3)),v.customProgramCacheKey=()=>"painted-sills",v.onBeforeCompile=S=>{S.uniforms.uWoodTile=st,S.vertexShader=`attribute vec3 mill; varying vec3 vMill;
`+S.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vMill=vec3(mill.xy,mill.z*mix(.12,1.,smoothstep(-.8,-.3,normal.y)));      // (hardly any brush on an underside: its pale coat was a smear in the deepest shade)`),S.fragmentShader=Tt+`varying vec3 vMill;
`+S.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>

        float pxMill=max(length(dFdx(vMill)),length(dFdy(vMill))); vec3 oldWood=woodPaint(diffuseColor.rgb*vec3(1.55,1.46,1.26),vMill.xy,0.,.30,pxMill);
        vec3 worn=oldWood*vec3(.70,.60,.50); float mid=max(dot(diffuseColor.rgb,vec3(.62,.60,.22)),.004); worn*=clamp(pow(max(dot(worn,vec3(.36,.52,.12)),.0005)/mid,.75)*1.12,.22,1.45);
        oldWood=mix(worn,oldWood,smoothstep(.010,.045,pxMill));
        diffuseColor.rgb=mix(diffuseColor.rgb,oldWood,vMill.z);`)},t(v),Dr(v);let b=new e.Mesh(g,v);return b.name=x,b.userData.doorHardware=!1,b.userData.houseWarp=!0,b.userData.keepPainted=!0,b.receiveShadow=!0,o.add(b),b}let l=x=>{let g=x.geometry.boundingBox;return g.max.x-g.min.x<g.max.z-g.min.z?"gable":g.min.z>-3.52?"front":"rear"},m=0;function w(x,g,v,{door:b,pair:S,wall:E,underEave:k,sunk:z=0}){let h=g/2,M=v/2,L=b?.092:.066,A=[4601385,11045210,7760717,11835493,5589042];function R(D,I,P,G,B,N,C,O=A){let U=B/2,$=Math.min(.011,U*.42),re=[[-U,N],[-U,C-$],[-U+$,C],[U-$,C],[U,C-$],[U,N]],le=++m*.381;function Q(J){return re.map(([he,X])=>{let ee=D?x(I+he,P+J,X):x(I+J,P+he,X);return ee.boardUV=[J+le,he+X*.46+le*.37,1],ee})}let oe=Q((D?-1:1)*G/2),te=Q((D?1:-1)*G/2);y=J=>J.boardUV;for(let J=0;J<5;J++)u(oe[J],oe[J+1],te[J],O[J]),u(te[J],oe[J+1],te[J+1],O[J]),J>0&&J<5&&(u(oe[0],oe[J],oe[J+1],6047541),u(te[0],te[J],te[J+1],7559744));y=null}let T=[3615524,7821113,5325358,8874305,4272676],W=h+(b?.006:-.025),H=2*(W+L);for(let D of[-1,1]){let I=D*(W+L/2);R(!0,I,0,v,L,-.028,.053-z),R(!0,D*(W+.008),0,v,.016,.049,.067,T);for(let P of[M-.072,.082-M])c(x(I,P,.05),x(I,P,.058),.007,5193004)}if(k)E==="front"?(R(!1,0,M+.028,H,.056,-.026,.065),m+=2,R(!1,0,M+.064,H+.056,.022,.008,.094,T)):(m+=3,R(!1,0,M+.069,H+.104,.022,.008,.118,T));else{if(R(!1,0,M+.031,H,.062,-.026,.064),R(!1,0,M+.069,H+.044,.018,-.019,.077,T),R(!1,0,M+.095,H+.106,.034,-.025,b?.16:.108),S&&R(!0,0,0,v,.082,-.012,.063),b||S)return;R(!1,0,M+.117,H+.119,.013,.008,.116,T)}for(let D of[-M*.685,M*.67]){let I=W-.011;c(x(I,D-.042,.071),x(I,D+.042,.071),.012,5784622),c(x(I,D+.028,.071),x(I,D+.043,.071),.013,12095838)}if(E==="front"){R(!1,0,-M-.026,H,.055,-.026,.053);return}R(!1,0,-M-.063,H-.071,.072,-.032,.054,T),R(!1,0,-M-.015,H+.102,.049,-.036,.157),R(!1,0,-M-.047,H+.067,.017,.021,.135,T);for(let D of[-1,1]){let I=D*(h-.053),P=[[-.055,.04],[-.055,.13],[-.082,.13],[-.11,.084],[-.178,.061],[-.178,-.016]],G=C=>P.map(([O,U])=>x(I+C*.025,O-M,U)),B=G(-1),N=G(1);for(let C=1;C<B.length;C++)u(B[C-1],N[C-1],B[C],5323305),u(N[C],N[C-1],B[C],6769974),C>1&&(u(B[0],B[C-1],B[C],5654063),u(N[0],N[C-1],N[C],8480330))}}let p=ad({v:i,tri:u,grain:x=>{y=x}}),_={};for(let x of[...n].sort((g,v)=>l(g).localeCompare(l(v)))){let A=function(T,W,H,D,I){let P=H*.5,G=[[-D,-.003],[-D,I-.005],[-D*.65,I],[D*.65,I],[D,I-.005],[D,-.003]],B=G.map(([O,U])=>T?L(W+O,-P,U):L(-P,W+O,U)),N=G.map(([O,U])=>T?L(W+O,P,U):L(P,W+O,U)),C=T?[5850677,11963478,8875340,7689017,4732968]:[4732968,6900789,9466704,13609586,9598543];for(let O=0;O<5;O++)u(B[O],B[O+1],N[O],C[O]),u(N[O],B[O+1],N[O+1],C[O])},g=l(x),v=_[g]??={start:a.length/3,count:0};if(!v.count&&r&&g!=="gable"){g==="front"?p.porch():p.rear();let T=_o[g==="front"?0:1];w((W,H,D)=>i((T.x[0]+T.x[1])/2+T.side*W,(T.y[0]+T.y[1])/2+H,T.hinge[1]+T.side*D),T.x[1]-T.x[0],T.y[1]-T.y[0],{door:!0,sunk:g==="rear"?.035:0})}let b=x.geometry.boundingBox,S=b.getCenter(i()),E=b.getSize(i()),k=E.z>E.x,z=k?i(Math.sign(S.x-1.47),0,0):i(0,0,Math.sign(S.z+3.52)),h=i(0,1,0).cross(z),M=Math.max(E.x,E.z),L=(T,W,H)=>S.clone().addScaledVector(h,T).addScaledVector(z,H).setY(S.y+W);c(L(-.038,.005,.036),L(.022,.005,.036),.009,6705206),c(L(.018,.005,.036),L(.03,.028,.04),.01,11962696),A(!0,0,.94*E.y,.016*M,.026),A(!1,0,.91*M,.009*E.y,.02);for(let T of[-1,1])A(!0,T*.452*M,.94*E.y,.012*M,.022),A(!1,T*.462*E.y,.92*M,.008*E.y,.023);g==="rear"&&S.y<2.4&&S.x>3?S.x<4.666&&w((T,W,H)=>L(T-M*.5,W,H),2*M,E.y,{pair:!0}):w(L,M,E.y,{wall:g,underEave:!k&&S.y>2.4}),v.count=a.length/3-v.start}a.length&&(f("window_beads").userData.sashRanges=_)}var{sin:zo,cos:or,PI:Io,min:Ur,max:es,hypot:fd}=Math,ec=2*Io,dd=100,pd=200,a3={wood:0,arris:1,end:2,iron:3,pane:4,turned:5,brass:6,dark:7,lamp:8,copper:9,sill:10},Ie=a3,tc={front:{planks:[.212,.222,.236,.216,.206],straps:[.268,1.622],ledge:.062,light:fl.front,hand:[.962,.985],ring:!0,pale:[.59,.388,.184],deep:[.328,.178,.068]},rear:{planks:[.214,.226,.22,.232,.208],straps:[.268,1.622],ledge:.066,light:fl.rear,hand:[.968,.985],ring:!1,pale:[.455,.228,.094],deep:[.232,.098,.038]}},hd=e=>[e.x[1]-e.x[0],e.y[1]-e.y[0]];function vd(e,t){let[o,n]=hd(t),r=(y,u,c)=>[t.x[0]+y,t.y[0]+u,t.hinge[1]+t.side*c],i=[],a=e.count;e.shift=y=>{let u=r(...y);return i.push(u),u};function s(y,u){let c=e.index.length,f=r(...y);u();let l=0;for(let m=c;m<e.index.length;m+=3){let[w,p,_]=[0,1,2].map(x=>i[e.index[m+x]-a].map((g,v)=>g-f[v]));l+=w[0]*(p[1]*_[2]-p[2]*_[1])+w[1]*(p[2]*_[0]-p[0]*_[2])+w[2]*(p[0]*_[1]-p[1]*_[0])}if(l<0)for(let m=c;m<e.index.length;m+=3){let w=e.index[m+1];e.index[m+1]=e.index[m+2],e.index[m+2]=w}}function d(y,[u,c],f,l,{r:m=.005,id:w=1,kind:p=Ie.wood,edges:_=[p,p],rows:x=4,dip:g=0,ends:v=!0}={}){let b=(f[0]+f[1])/2,S=(f[1]-f[0])/2,E=(u+c)/2,k=(R,T)=>g&&T>b?g*es(0,1-((R-E)/(.4*(c-u)))**2)**2:0,z=(R,T,W)=>{let H=T-k(R,T);return y==="y"?[T,R,W]:[R,H,W]},h=m>0,M=h?[[[f[0]+m,l[1]],[f[1]-m,l[1]],p],[[f[1]-m,l[1]],[f[1],l[1]-m],Ie.arris],[[f[1],l[1]-m],[f[1],l[0]+m],_[1]],[[f[1],l[0]+m],[f[1]-m,l[0]],Ie.arris],[[f[1]-m,l[0]],[f[0]+m,l[0]],p],[[f[0]+m,l[0]],[f[0],l[0]+m],Ie.arris],[[f[0],l[0]+m],[f[0],l[1]-m],_[0]],[[f[0],l[1]-m],[f[0]+m,l[1]],Ie.arris]]:[[[f[0],l[1]],[f[1],l[1]],p],[[f[1],l[1]],[f[1],l[0]],_[1]],[[f[1],l[0]],[f[0],l[0]],p],[[f[0],l[0]],[f[0],l[1]],_[0]]],L=([R,T])=>[Ur(f[1]-m,es(f[0]+m,R)),Ur(l[1]-m,es(l[0]+m,T))],A=h?[[u,u+m,1,0],[u+m,c-m,x],[c-m,c,1,1]]:[[u,c,x]];e.id=w,s(z(E,b,(l[0]+l[1])/2),()=>{for(let[R,T,W]of M)for(let[H,D,I,P]of A)e.net(I,1,(G,B)=>{let N=[R[0]+(T[0]-R[0])*G,R[1]+(T[1]-R[1])*G],C=H+(D-H)*B;(P===0&&B===0||P===1&&B===1)&&(N=L(N)),e.put(z(C,...N),C-E,N[0]-b,P===void 0?W:Ie.arris)});if(v)for(let R of[u,c])e.net(1,1,(T,W)=>e.put(z(R,f[0]+m+T*2*(S-m),l[0]+m+W*(l[1]-l[0]-2*m)),T*2*S,W*(l[1]-l[0]),Ie.end));if(v){let R=e.index.length;for(let T=R-6;T<R;T+=3){let W=e.index[T+1];e.index[T+1]=e.index[T+2],e.index[T+2]=W}}})}return{W:o,H:n,at:r,solid:s,stock:d}}function ud(e,t,o){let{a:n,y:r,w:i,tall:a}=e,s=i+o;if(!a)return Array.from({length:t+1},(u,c)=>[n+s*or(c/t*ec),r+s*zo(c/t*ec)]);let d=Array.from({length:t-5},(u,c)=>[n+s*or(c/(t-6)*Io),r+.04+s*zo(c/(t-6)*Io)]),y=r-a-o;return[...d,d.at(-1),[n-s,y],[n-s,y],[n+s,y],[n+s,y],d[0]]}function i3(e,t,o){let n=tc[t.id],{W:r,H:i,solid:a,stock:s}=vd(e,t),d=-il,y=0;n.planks.forEach((_,x)=>{let g=x===n.planks.length-1,v=g?r:y+_,b=.0011*zo(x*2.4+1);s("y",[.004,i],[y,v],[d-b,b],{r:o?.0058:0,id:x+1,edges:[x?Ie.dark:Ie.wood,g?Ie.wood:Ie.dark],rows:4}),y=v});for(let[_,x]of n.straps.entries()){let g=(n.ledges||n.straps)[_];s("a",[.046,r-.046],[g-n.ledge,g+n.ledge],[d-.03,d+.001],{r:o?.009:0,id:8+_,rows:4});let v=[[0,.01806],[.012,.02494],[.04,.02451],[.08,.02107],[.128,.01591],[.162,.01075],[.172,.00903],[.18,.01161],[.1888,.01935],[.1984,.02451],[.2088,.02236],[.2192,.01419],[.2288,.005332],[.2336,688e-6]],b=o?v:v.filter((S,E)=>[0,1,4,6,9,11,13].includes(E));if(e.id=20+_,a([.11,x,-.002],()=>{for(let S=0;S<(o?4:1);S++)e.net(b.length-1,1,(E,k,z,h)=>{let[M,L]=b[h],A=Ur(.0042,L*.45),R=.0062-.0016*M/.23,T=o?[[-L,-.002],[-L+A,R],[0,R+(M>.176?.0036:.0012)],[L-A,R],[L,-.002]][S+z]:[z?L:-L,.005];e.put([M,x+T[0],T[1]],M,T[0],Ie.iron)})}),a([0,x,0],()=>e.turned([0,x,0],[0,1,0],o?[[-.071,0],[-.065,.0105],[-.057,.007],[-.055,.0128],[-.019,.0128],[-.019,.0116],[.019,.0116],[.019,.0128],[.055,.0128],[.057,.007],[.065,.0105],[.071,0]]:[[-.066,0],[-.066,.012],[.066,.012],[.066,0]],Ie.iron,o?8:5)),o)for(let S of[.046,.118])a([S,x,.004],()=>e.turned([S,x,.004],[0,0,1],[[0,.0088],[.0048,.007],[.007,0]],Ie.iron,7));if(o)for(let S=0;S<5;S++){let E=.105+S*(r-.21)/4;a([E,g,d-.029],()=>e.turned([E,g,d-.029],[0,0,-1],[[0,.008],[.0046,0]],Ie.iron,6))}}let{light:u}=n,c=o?u.tall?30:28:14;for(let[_,x]of[[.001,1],[d-.001,-1]]){e.id=30+x;let g=o?[[0,0],[0,.0175],[.005,.0228],[.0115,.0232],[.0185,.0155],[.026,.0133],[.0315,0]]:[[0,0],[.004,.022],[.022,.02],[.0315,0]],v=0,b=g.map(([z])=>ud(u,c,z));a([u.a,u.y,_],()=>e.net(g.length-1,b[0].length-1,(z,h,M,L)=>{M||(v=L?v+fd(g[L][0]-g[L-1][0],g[L][1]-g[L-1][1]):0),e.put([...b[L][M],_+x*g[L][1]],z*(u.tall?1.05:.75),v,Ie.turned)}));let S=ud(u,c,.001),E=_+x*.003;a([u.a,u.y,_-x*.02],()=>{let z=e.put([u.a,u.y,E],0,0,Ie.pane),h=S.map(([M,L])=>e.put([M,L,E],M-u.a,L-u.y,Ie.pane));for(let M=1;M<h.length;M++)e.index.push(z,h[M-1],h[M])});let k=(z,h,M)=>s(z,h,[M-.0055,M+.0055],x>0?[E-.002,E+.0105]:[E-.0105,E+.002],{r:o?.003:0,id:40,kind:Ie.turned,rows:1,ends:!1});u.tall?(k("y",[u.y-u.tall,u.y+.04+u.w],u.a),k("a",[u.a-u.w,u.a+u.w],u.y+.012)):(k("y",[u.y-u.w,u.y+u.w],u.a),k("a",[u.a-u.w,u.a+u.w],u.y))}let[f,l]=n.hand,m=o&&Yf.value;for(let[_,x]of[[.001,1],[d-.001,-1]]){e.id=50;let g=(b,S)=>a(S,()=>Zf(m[b],([E,k,z])=>[f+E,l+k,_+x*z],e.put,e.index)),v=(b,S)=>1+(S<.45?(n.ring?.115:.05)*or((n.ring?4:6)*b):0);if(m?g(n.ring?"rose4":"rose6",[f,l,_+x*.004]):a([f,l,_],()=>e.turned([f,l,_],[0,0,x],o?[[0,.046],[.0034,.046],[.0062,.041],[.008,.029],[.0145,.0212],[.0205,.0195]]:[[0,.046],[.006,.04],[.0205,.019]],Ie.iron,o?20:8,v)),o){let b=l-.118;a([f,b,_],()=>e.turned([f,b,_],[0,0,x],[[0,.026],[.0028,.025],[.004,.021],[.0044,0]],Ie.iron,18,S=>1/fd(or(S)/.62,zo(S)/1.25)*1)),a([f,b,_],()=>e.turned([f,b+.006,_+x*.0046],[0,0,x],[[0,.0058],[2e-4,0]],Ie.dark,10)),a([f,b,_],()=>e.net(1,1,(S,E)=>e.put([f+(S-.5)*(.004+.004*(1-E)),b-.013+E*.018,_+x*.0048],0,0,Ie.dark)))}if(e.id=50+dd,m)g("boss",[f,l,_+x*.033]),n.ring?g("ring",[f,l-.04,_+x*.028]):g("lever",[f-.07,l,_+x*.04]);else if(a([f,l,_+x*.019],()=>e.turned([f,l,_+x*.019],[0,0,x],o?[[0,.0165],[.006,.0165],[.0085,.0145],[.0165,.0162],[.0245,.013],[.028,0]]:[[0,.016],[.026,.012],[.028,0]],Ie.iron,o?12:6)),n.ring){let S=o?20:10,E=Array.from({length:S+1},(k,z)=>{let h=z/S*ec+Io/2;return[f+.046*or(h),l-.046+.006+.046*zo(h),_+x*(.03-.012*(1-zo(h)))]});a([f,l-.046,_+x*.03],()=>e.cord(E,k=>.0056+.0026*zo(Io*k)**4,Ie.iron,o?6:4,null,[0,0,1]))}else{let b=o?15:6,S=Array.from({length:b+1},(E,k)=>{let z=k/b,h=es(0,z-.8)/.2;return[f-.15*Ur(z/.8,1)-.013*zo(h*Io*.9),l+.01*zo(z*Io)-.005*z-.016*(1-or(h*Io*.9)),_+x*(.034+.01*zo(Ur(1,z*2.2)*Io/2))]});a([f-.07,l,_+x*.04],()=>e.cord(S,E=>E<.001||E>.999?4e-4:.0118-.0052*E+.0022*zo(Io*Ur(1,E/.8))**2,Ie.iron,o?8:5,E=>1+.16*or(2*E),[0,0,1]))}}let w=d-.003,p=l+.064;if(s("a",[r-.315,r-.031],[p-.0085,p+.0085],[w-.0085,w],{r:o?.0022:0,id:60+pd,kind:Ie.iron,rows:2}),e.id=61,o){a([r-.315,p,d],()=>e.turned([r-.305,p,d],[0,0,-1],[[0,.017],[.0125,.017],[.0155,.013],[.0165,0]],Ie.iron,12));let _=r-.165;a([_,p+.012,d-.008],()=>e.cord([[_,p-.024,d+.002],[_,p-.024,d-.012],[_,p-.016,d-.0185],[_,p+.032,d-.0185],[_,p+.04,d-.012],[_,p+.04,d+.002]],.0048,Ie.iron,6,null,[1,0,0]))}}function s3(e,t,o){let n=tc[t.id],{W:r,solid:i,stock:a}=vd(e,t),s=-il,d=n.hand[1]+.064;a("a",[-.055,r+.055],[-.052,-.0015],[-.118,t.side>0?.03:.034],{r:o?.008:.004,id:70,kind:Ie.sill,rows:o?16:6,dip:o?.0085:.006}),o&&(e.id=71,a("y",[d-.038,d+.034],[r-.0275,r-.024],[s-.036,s-.004],{r:.001,id:71,kind:Ie.iron,rows:1}),a("y",[d-.02,d-.009],[r-.04,r-.026],[s-.03,s-.003],{r:.002,id:71,kind:Ie.iron,rows:1}),i([r-.038,d,s-.016],()=>e.cord([[r-.036,d-.014,s-.016],[r-.043,d-.008,s-.016],[r-.046,d+.006,s-.016]],u=>.0045-.0015*u,Ie.iron,5,null,[0,0,1])));let y=fa[t.id];e.shift=u=>u,Nf(e,y,t.side,o)}function xd(e,t,o){let n=hi();t(n,e,!0);let r=n.index.length;t(n,e,!1);let i=n.geometry(),a=i.index.array,s=new be(a.slice(0,r),1),d=new be(a.slice(r),1);return i.setIndex(s),i.computeBoundingBox(),i.computeBoundingSphere(),{geometry:i,lod:{near:s,far:null,on:"near",fine:[{error:o,index:d}]}}}var l3=e=>xd(e,i3,.006),c3=e=>xd(e,s3,.006),f3=`
uniform vec4 uDoorAt; uniform vec2 uDoorSize; uniform vec4 uDoorLight; uniform vec4 uDoorHand; uniform vec2 uDoorStraps, uDoorLedges; uniform vec3 uDoorPale, uDoorDeep, uDoorMoves, uDoorLamp; uniform sampler2D uWindowSky; uniform mat4 uDoorHome; varying vec3 vDoorWorld;
varying vec4 vDoor; varying vec3 vDoorP, vDoorN, vDoorEye;
float drHash(vec2 p){ p=fract(p*vec2(.1031,.1030)); p+=dot(p,p.yx+33.33); return fract((p.x+p.y)*p.x); }
float drNoise(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); return mix(mix(drHash(i),drHash(i+vec2(1.,0.)),f.x),mix(drHash(i+vec2(0.,1.)),drHash(i+1.),f.x),f.y); }

vec3 drOak(vec2 g,float id,vec3 pale,vec3 deep,float fine){
  float own=drHash(vec2(id,3.7)), run=drNoise(vec2(g.x*.9+id*7.1,g.y*9.+id)), px=max(length(dFdx(vDoorP)),length(dFdy(vDoorP)));
  vec3 c=mix(deep,pale,clamp(.40+.42*(own-.3)+.55*(run-.5),0.,1.)); c*=mix(vec3(1.07,.99,.86),vec3(.95,1.,1.10),drHash(vec2(id,9.1)));
  return woodPaint(c,g,id,0.,px);
}
float drBox(vec2 p,vec2 b){ vec2 d=abs(p)-b; return length(max(d,0.))+min(max(d.x,d.y),0.); }

float drLight(vec2 p){ vec2 q=p-uDoorLight.xy; if(uDoorLight.w<.001)return length(q)-uDoorLight.z; q.y-=.04; return q.y>0.?length(q)-uDoorLight.z:drBox(q+vec2(0.,.5*(uDoorLight.w+.04-uDoorLight.z)),vec2(uDoorLight.z,.5*(uDoorLight.w+.04+uDoorLight.z))); }

float drContact(vec2 p,float outer){
  vec2 s=p+vec2(.0025,.0055)*outer; float k=0.;
  for(int i=0;i<2;i++){ float y=i==0?uDoorStraps.x:uDoorStraps.y;
    if(outer>.5){ float w=mix(.030,.011,clamp(s.x/.168,0.,1.)); vec2 e=(s-vec2(.201,y))/vec2(.034,.026);
      k=max(k,1.-smoothstep(-.002,.015,min(drBox(s-vec2(.084,y),vec2(.084,w)),(length(e)-1.)*.026))); }
    else k=max(k,.8*(1.-smoothstep(0.,.030,drBox(s-vec2(.5*uDoorSize.x,i==0?uDoorLedges.x:uDoorLedges.y),vec2(.5*uDoorSize.x-.046,uDoorHand.w))))); }
  k=max(k,1.-smoothstep(.026,.052,drLight(s)));
  vec2 h=s-uDoorHand.xy; k=max(k,1.-smoothstep(.040,.064,length(h)));
  k=max(k,.9*(1.-smoothstep(-.002,.013,drBox(h+vec2(0.,.118),vec2(.012,.028)))));
  if(uDoorHand.z>.5)k=max(k,.55*(1.-smoothstep(.006,.020,abs(length(h+vec2(0.,.040))-.046))));
  else k=max(k,.55*(1.-smoothstep(.006,.024,drBox(h+vec2(.075,.004),vec2(.085,.004)))));
  if(outer<.5)k=max(k,.7*(1.-smoothstep(0.,.014,drBox(s-vec2(uDoorSize.x-.17,uDoorHand.y+.064),vec2(.14,.0085)))));
  return k;
}



vec3 drSky(vec3 far){
  float v=(far.y/max(length(far.xz),.001)/.747+.216134)/(.548344+.216134); v=v<.717?v:.717+(v-.717)/1.22; vec2 uv=skySway(vec2(atan(far.x,far.z)*.15915494,clamp(v,.16,.97)));
  return cloudWash(textureGrad(uWindowSky,uv,vec2(.0002,0.),vec2(0.,.0018)).rgb,v);
}
vec3 drOut(vec3 P,vec3 r,vec3 far){
  bool rear=uDoorAt.w<0.; float ahead=max(r.z,.06), az=r.x/ahead, y=r.y/length(vec2(r.x,ahead));
  if(y>0.)return drSky(far);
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


  vec3 far=normalize(vDoorWorld-cameraPosition)+vec3(.003*sin(q.y*5.+own*6.),.003*sin(q.x*6.+own*9.),.003*sin(q.y*4.+own*3.)), at=(uDoorHome*vec4(vDoorWorld,1.)).xyz, r=normalize(mat3(uDoorHome)*far); r.z*=uDoorAt.w;
  vec3 day=drOut(vec3(at.xy,(at.z-uDoorAt.z)*uDoorAt.w),r,far)*1.24+.022*vec3(.94,1.,1.05)*smoothstep(.10,.02,abs(look.x*.72+look.y-.2-.3*own));
  return day*mix(.62,1.,shade);
}
${Wf}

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
  if(kind>7.5&&kind<8.5){ lit=uLanternOn; return lampGlass(p,m,n,e,px); }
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

  if(id<5.5&&outer>.5&&abs(n.z)<.97&&abs(n.x)>.2&&p.x>.012&&p.x<uDoorSize.x-.012)c=mix(c*.30,vec3(.030,.018,.011),.72);

  float foot=1.-smoothstep(.03,.30+.22*drNoise(vec2(p.x*24.,1.)),p.y), l=dot(c,vec3(.2126,.7152,.0722));
  c=mix(c,l*vec3(1.13,1.,.78),.50*foot*outer);
  c*=1.-.40*(1.-smoothstep(.0,.075+.05*rub,p.y));
  c*=1.+.17*(1.-smoothstep(.05,.21,length((p.xy-uDoorHand.xy)*vec2(1.,.75))));
  c*=1.-.16*smoothstep(uDoorSize.y-.16,uDoorSize.y,p.y)*outer;
  float flat_=smoothstep(.6,.9,abs(n.z));
  float onBoard=outer>.5?1.:smoothstep(-.050,-.0465,p.z);
  return c*(1.-.56*flat_*onBoard*drContact(p.xy,step(.5,outer)));
}

`;function md(e,t,o,n,r=null,i={}){let a=tc[e.id],[s,d]=hd(e),y=fa[e.id],u=(w,p,_,x)=>({value:new et(w,p,_,x)}),c=new Xt({name:o?"door "+e.id+" still":e.paint}),f={uDoorAt:u(e.x[0],e.y[0],e.hinge[1],e.side),uDoorSize:{value:new ke(s,d)},uDoorLight:u(a.light.a,a.light.y,a.light.w,a.light.tall),uDoorHand:u(...a.hand,a.ring?1:0,a.ledge),uDoorStraps:{value:new ke(...a.straps)},uDoorLedges:{value:new ke(...a.ledges||a.straps)},uDoorPale:{value:new K(...a.pale)},uDoorDeep:{value:new K(...a.deep)},uDoorLamp:{value:new K(y.x,y.y,y.z)},uDoorMoves:n,uLanternOn:Er,uDoorHome:{value:new Le},uWindowSky:{value:null},uSkyShift:{value:0},uSkyNear:{value:0},...i};c.onBeforeCompile=w=>{r&&(r.updateWorldMatrix(!0,!1),f.uDoorHome.value.copy(r.matrixWorld).invert()),Object.assign(w.uniforms,f,{uWoodTile:st}),w.vertexShader=`attribute vec3 made; attribute float own; uniform vec4 uDoorAt; uniform vec2 uDoorSize; uniform vec4 uDoorHand; uniform vec3 uDoorMoves; varying vec4 vDoor; varying vec3 vDoorP, vDoorN, vDoorEye, vDoorWorld;
vec3 drTurn(vec3 v,float a){ float s=sin(a),c=cos(a); return vec3(c*v.x-s*v.y,s*v.x+c*v.y,v.z); }
`+w.vertexShader.replace("#include <beginnormal_vertex>",`#include <beginnormal_vertex>
      float drPart=own<50.?0.:own<${dd}.?0.:own<${pd}.?1.:2.;
      float drAngle=drPart<.5?0.:drPart<1.5?uDoorMoves.y*(uDoorHand.z>.5?-.95:.50):uDoorMoves.y*.20;
      if(drPart>.5)objectNormal=drTurn(objectNormal,drAngle);`).replace("#include <begin_vertex>",`#include <begin_vertex>
      vDoorP=vec3(position.xy-uDoorAt.xy,(position.z-uDoorAt.z)*uDoorAt.w);
      if(drPart>.5){ vec2 c=uDoorAt.xy+(drPart<1.5?uDoorHand.xy:vec2(uDoorSize.x-.305,uDoorHand.y+.064)); transformed=vec3(c,0.)+drTurn(transformed-vec3(c,0.),drAngle); }
      vDoor=vec4(made,own-drPart*100.); vDoorN=objectNormal;
      vDoorWorld=(modelMatrix*vec4(transformed,1.)).xyz; vDoorEye=(cameraPosition-vDoorWorld)*mat3(modelMatrix);`),w.fragmentShader=Mr+Tt+yi+f3+w.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
      float drShine,drLit; vec3 drN=normalize(vDoorN+vec3(0.,0.,1e-5)); drN.z*=uDoorAt.w; vec3 drE=normalize(vDoorEye); drE.z*=uDoorAt.w;
      diffuseColor.rgb=doorPaint(vDoorP,vDoor,drN,drE,length(fwidth(vDoorP)),drShine,drLit);`)},c.customProgramCacheKey=()=>"the doors",t(c);let l=c.onBeforeCompile,m=c.customProgramCacheKey.bind(c);return c.onBeforeCompile=(w,p)=>{l(w,p),w.fragmentShader=w.fragmentShader.replace("#include <opaque_fragment>",`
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
        outgoingLight=mix(outgoingLight,diffuseColor.rgb*mix(1.,.86+.16*day,step(vDoor.w,79.)),drLit);
      }
      #include <opaque_fragment>`)},c.customProgramCacheKey=()=>m()+"-doors",Dr(c,.744,"(1.-smoothstep(.45,.95,uDoorMoves.x))*smoothstep(-.030,-.012,vDoorP.z)","(uDoorHome*vec4(vDoorWorld,1.))"),c}function gd(e,t,o,n,r){let i={value:new K},a=l3(t),s=c3(t);e.geometry.dispose(),e.geometry=a.geometry,e.material=md(t,o,!1,i,n,r);let d=new De(s.geometry,md(t,o,!0,i,n,r));d.name="IQ_door_"+t.id;for(let[y,u]of[[e,a.lod],[d,s.lod]])Object.assign(y.userData,{lod:u,houseWarp:!0,keepPainted:!0,basic:y.material,doorMoves:i.value,doorHardware:y!==e}),y.receiveShadow=!0;return e.userData.beside=d,n.add(d),[e,d]}var{sin:Ra,cos:u3,PI:yd}=Math,m3={low:{top:.135,half:.918,from:8.1,pitch:.19666},high:{top:.25,half:.757,from:7.67,pitch:.18},x:1.466,thick:.045,gap:.007,set:.028,ground:-.85};function d3(e,t,o){let r=[[e-.003,0]];if(o>0)for(let i=0;i<=4;i++){let a=i/4*yd/2;r.push([o-o*Ra(a),o-o*u3(a)])}else r.push([.003,0],[0,.003]);return r.push([0,t-.004],[.004,t],[e-.003,t],[e,t-.003],[e,.003]),r}function p3(e,t,o,n,r,i,a,s,d,y=6){let u=d3(r,a,s),c=u.length,f=[];for(let l=0;l<=y;l++){let m=l/y,w=t+(o-t)*m,p=.0024*Ra(yd*m)+9e-4*Ra(d*3.1)+.0011*(m-.5)*Ra(d*5.3);f.push(u.map(([_,x])=>[w,i-x-p*(1-_/r*.4)-.0012*(_/r)*Ra(d*7.7),-(n-_)]))}for(let l=0;l<y;l++)for(let m=0;m<c;m++){let w=f[l][m],p=f[l][(m+1)%c],_=f[l+1][(m+1)%c],x=f[l+1][m];e.push(w,p,_,w,_,x)}for(let[l,m]of[[f[0],!0],[f[y],!1]])for(let w=1;w<c-1;w++)e.push(...m?[l[0],l[w+1],l[w]]:[l[0],l[w],l[w+1]])}function Ta(e,[t,o,n],[r,i,a]){let s=[t,r],d=[o,i],y=[n,a],u=(f,l,m)=>[s[f],d[l],y[m]],c=[[[0,0,0],[0,1,0],[1,1,0],[1,0,0]],[[0,0,1],[1,0,1],[1,1,1],[0,1,1]],[[0,0,0],[0,0,1],[0,1,1],[0,1,0]],[[1,0,0],[1,1,0],[1,1,1],[1,0,1]],[[0,1,0],[0,1,1],[1,1,1],[1,1,0]],[[0,0,0],[1,0,0],[1,0,1],[0,0,1]]];for(let f of c){let l=f.map(([m,w,p])=>u(m,w,p));e.push(l[0],l[1],l[2],l[0],l[2],l[3])}}function h3(e,t){let o=[0,1,2].map(n=>e.slice(t).reduce((r,i)=>r+i[n],0)/(e.length-t));for(let n=t;n<e.length;n+=3){let[r,i,a]=[e[n],e[n+1],e[n+2]],s=r.map((u,c)=>i[c]-u),d=r.map((u,c)=>a[c]-u);[s[1]*d[2]-s[2]*d[1],s[2]*d[0]-s[0]*d[2],s[0]*d[1]-s[1]*d[0]].reduce((u,c,f)=>u+c*(r[f]+i[f]+a[f]-3*o[f]),0)<0&&(e[n+1]=a,e[n+2]=i)}}function wd(){let e=[],t=m3,o=n=>{let r=e.length;n(),h3(e,r)};for(let[n,r]of[["low",t.ground],["high",t.low.top]]){let i=t[n],a=t.x-i.half,s=t.x+i.half,d=i.from+3*i.pitch;for(let l=0;l<3;l++){let m=i.from+l*i.pitch+(l?t.gap/2:0),w=i.from+(l+1)*i.pitch-(l<2?t.gap/2:0);o(()=>p3(e,a,s,w,w-m,i.top,t.thick,l===2?.017:0,l+(n==="high"?4:0)))}let y=-(d-t.set),u=i.top-t.thick,c=-7.62,f=-t.low.from;o(()=>Ta(e,[a+.012,r,y],[s-.012,u,y+.022]));for(let l of[a+.006,s-.046])n==="low"?o(()=>Ta(e,[l,r,y],[l+.04,u,c])):(o(()=>Ta(e,[l,t.ground,f+.002],[l+.04,u,c])),o(()=>Ta(e,[l,r,y],[l+.04,u,f+.002])));if(n==="low")for(let[l,m]of[[a+.006,t.x-t.high.half+.006],[t.x+t.high.half-.006,s-.006]])o(()=>Ta(e,[l,u,f+.002],[m,i.top-.002,c]))}return e}function Aa(e){let t=Object.entries(e.attributes),o=e.attributes.position?.count||0;if(e.index||o<6||e.groups.length||Object.keys(e.morphAttributes).length||t.some(([,y])=>y.isInterleavedBufferAttribute||y.isInstancedBufferAttribute||y.isGLBufferAttribute||!y.array||y.count!==o))return e;let n=t.map(([,y])=>({bytes:new Uint8Array(y.array.buffer,y.array.byteOffset,y.array.byteLength),size:y.itemSize*y.array.BYTES_PER_ELEMENT})),r=new Int32Array(2**Math.ceil(Math.log2(o*2))).fill(-1),i=r.length-1,a=new(o>65535?Uint32Array:Uint16Array)(o),s=[],d=(y,u)=>{for(let{bytes:c,size:f}of n)for(let l=0,m=y*f,w=u*f;l<f;l++)if(c[m+l]!==c[w+l])return!1;return!0};for(let y=0;y<o;y++){let u=2166136261;for(let{bytes:f,size:l}of n)for(let m=y*l,w=m+l;m<w;m++)u=Math.imul(u^f[m],16777619);let c=(u^u>>>15)&i;for(;r[c]>=0&&!d(y,s[r[c]]);)c=c+1&i;r[c]<0&&(r[c]=s.length,s.push(y)),a[y]=r[c]}if(s.length>o*.9)return e;for(let[y,u]of t){let c=new u.array.constructor(s.length*u.itemSize);s.forEach((f,l)=>c.set(u.array.subarray(f*u.itemSize,(f+1)*u.itemSize),l*u.itemSize)),e.setAttribute(y,new be(c,u.itemSize,u.normalized))}return e.setIndex(new be(a,1)),e}function ts(e,t){let o=new je;for(let[n,r]of Object.entries(e.attributes)){let i=r.itemSize,a=new r.array.constructor(t.length*3*i);t.forEach((s,d)=>a.set(r.array.subarray(s*i,(s+3)*i),d*3*i)),o.setAttribute(n,new be(a,i,r.normalized))}return o}function oc(e,t,o,n){let r=new De(t,o);r.name=n,r.castShadow=e.castShadow,r.receiveShadow=e.receiveShadow,r.userData={...e.userData},r.position.copy(e.position),r.quaternion.copy(e.quaternion),r.scale.copy(e.scale),e.parent.add(r)}function bd({planks:e,house:t,slab:o,light:n,rear:r}){e.updateWorldMatrix(!0,!1);let i=t.matrixWorld.clone().invert().multiply(e.matrixWorld),a=new K;s(),r&&(y(),d()),Aa(e.geometry);function s(){let u=e.geometry.index?e.geometry.toNonIndexed():e.geometry.clone(),c=u.attributes.position,f=[],l=-1e9,m=1e9;for(let x=0;x<c.count;x+=3){if([0,1,2].every(b=>(a.fromBufferAttribute(c,x+b).applyMatrix4(i),wl.old(a.x,a.y,a.z))))continue;let g=0,v=0;for(let b=0;b<3;b++)a.fromBufferAttribute(c,x+b).applyMatrix4(i),g+=a.x/3,v+=a.z/3;if(!(g>1.3&&g<3.16&&v>.62&&v<1.56)){f.push(x);continue}for(let b=0;b<3;b++)a.fromBufferAttribute(c,x+b).applyMatrix4(e.matrixWorld),l=Math.max(l,a.y),m=Math.min(m,a.y)}if(l<=-1e8)return;e.geometry.dispose(),e.geometry=ts(u,f),m-=.23;let w=l-m,p=Om(o.w,w,o.d);p.applyMatrix4(new Le().makeBasis(o.x,new K(0,1,0),o.z).setPosition(o.at.x,m+w/2,o.at.z)),p.applyMatrix4(e.matrixWorld.clone().invert());let _=e.material.clone();n(_),Pm(_),oc(e,p,_,"IQ_door_step_stone")}function d(){let u=e.geometry.index?e.geometry.toNonIndexed():e.geometry,c=u.attributes.position,f=[],l=-1;for(let _=0;_<c.count;_+=3){let x=0,g=0,v=0;for(let b=0;b<3;b++)a.fromBufferAttribute(c,_+b).applyMatrix4(i),x+=a.x/3,g+=a.y/3,v+=a.z/3;if(x>.45&&x<2.5&&v<-7.62&&v>-8.8&&g<.3&&g>-.95){l<0&&(l=_);continue}f.push(_)}if(l<0)return;let m=wd(),w=new je,p=i.clone().invert();for(let[_,x]of Object.entries(u.attributes)){if(_==="normal")continue;let g=x.itemSize,v=new Float32Array(m.length*g);m.forEach((b,S)=>{if(_==="position")a.set(...b).applyMatrix4(p),v.set([a.x,a.y,a.z],S*3);else for(let E=0;E<g;E++)v[S*g+E]=x.getComponent(l,E)}),w.setAttribute(_,new be(v,g))}w.computeVertexNormals(),e.geometry.dispose(),e.geometry=ts(u,f),oc(e,w,e.material,"IQ_back_steps")}function y(){let u=e.geometry.index?e.geometry.toNonIndexed():e.geometry,c=u.attributes.position,f=[],l=[];for(let _=0;_<c.count;_+=3){let x=0,g=0,v=0,b=1e9;for(let E=0;E<3;E++)a.fromBufferAttribute(c,_+E).applyMatrix4(i),x+=a.x/3,g+=a.y/3,v+=a.z/3,b=Math.min(b,a.y);(x>r.x[0]-.08&&x<r.x[1]+.08&&v>r.hinge[1]-.105&&v<r.hinge[1]+.035&&b>r.y[0]-.025&&g>r.y[0]+.01?l:f).push(_)}if(!l.length)return;let m=ts(u,f),w=ts(u,l);for(let _ of[m,w])_.computeBoundingSphere(),_.computeBoundingBox();u!==e.geometry&&u.dispose(),e.geometry.dispose(),e.geometry=m;let p=e.material.clone();p.onBeforeCompile=e.material.onBeforeCompile,p.customProgramCacheKey=e.material.customProgramCacheKey,p.color.multiply(new Kt(...r.tint)),p.name=e.material.name+"_frame",oc(e,w,p,"IQ_rear_door_frame"),Aa(w)}}function Sd(e,t){let o=e.index,n=e.attributes.position;if(!o)return 0;let r=new Map,i=[],a=new Int32Array(n.count);for(let g=0;g<n.count;g++){let v=[n.getX(g),n.getY(g),n.getZ(g)],b=v.map(S=>Math.round(S*1e4)).join();r.has(b)||(r.set(b,i.length),i.push(v)),a[g]=r.get(b)}let s=i.length,d=(g,v)=>g<v?g*s+v:v*s+g,y=new Map;for(let g=0;g<o.count;g+=3)for(let v=0;v<3;v++){let b=a[o.getX(g+v)],S=a[o.getX(g+(v+1)%3)];b!==S&&y.set(d(b,S),(y.get(d(b,S))||0)+1)}let u=[...y].filter(([,g])=>g===1).map(([g])=>[Math.floor(g/s),g%s]),c=[...new Set(u.flat())],f=new Map;for(let[g,v]of u){let b=i[g],S=i[v].map((z,h)=>z-b[h]),E=Math.hypot(...S);if(E<2*.004)continue;let k=[];for(let z of c){let h=[i[z][0]-b[0],i[z][1]-b[1],i[z][2]-b[2]],M=(h[0]*S[0]+h[1]*S[1]+h[2]*S[2])/E/E;M*E<.004||(1-M)*E<.004||Math.hypot(h[0]-M*S[0],h[1]-M*S[1],h[2]-M*S[2])<.001&&k.push(z)}k.length&&f.set(d(g,v),k)}if(!f.size)return 0;let l=[],m=[...a],w=[],p=g=>i[m[g]],_=g=>{for(let v=0;v<3;v++){let b=g[v],S=g[(v+1)%3],E=g[(v+2)%3],k=p(b),z=p(S),h=f.get(d(m[b],m[S]))||f.get(g.cut?.[v]);if(!h)continue;let M=z.map((G,B)=>G-k[B]),L=M[0]**2+M[1]**2+M[2]**2,A=G=>((i[G][0]-k[0])*M[0]+(i[G][1]-k[1])*M[1]+(i[G][2]-k[2])*M[2])/L,R=h.map(G=>[A(G),G]).filter(([G])=>G>1e-4&&G<1-1e-4).sort((G,B)=>G[0]-B[0]);if(!R.length)continue;let[T,W]=R[R.length>>1],H=n.count+l.length,D=g.cut?.[v]??d(m[b],m[S]);l.push([b,S,T]),m.push(W);let I=[b,H,E],P=[H,S,E];I.cut=[D,void 0,g.cut?.[(v+2)%3]],P.cut=[D,g.cut?.[(v+1)%3],void 0],_(I),_(P);return}w.push(g[0],g[1],g[2])};for(let g=0;g<o.count;g+=3)_([o.getX(g),o.getX(g+1),o.getX(g+2)]);let x=n.count+l.length;for(let[g,v]of Object.entries(e.attributes)){let b=v.itemSize,S=new t(new v.array.constructor(x*b),b,v.normalized);for(let E=0;E<n.count;E++)for(let k=0;k<b;k++)S.setComponent(E,k,v.getComponent(E,k));l.forEach(([E,k,z],h)=>{let M=n.count+h;for(let L=0;L<b;L++)S.setComponent(M,L,g==="position"?i[m[M]][L]:S.getComponent(E,L)*(1-z)+S.getComponent(k,L)*z)}),e.setAttribute(g,S)}return e.setIndex(new t(new(x>65535?Uint32Array:Uint16Array)(w),1)),l.length}function _d(e){let t=e.index,o=e.attributes.position;if(!t)return 0;let n=new Map,r=Int32Array.from({length:o.count},(u,c)=>c),i=u=>{for(;r[u]!==u;)u=r[u]=r[r[u]];return u};for(let u=0;u<o.count;u++){let c=[o.getX(u),o.getY(u),o.getZ(u)].map(f=>Math.round(f*1e3)).join();n.has(c)?r[i(u)]=i(n.get(c)):n.set(c,u)}for(let u=0;u<t.count;u+=3){let c=i(t.getX(u));r[i(t.getX(u+1))]=c,r[i(t.getX(u+2))]=c}let a=new Map;for(let u=0;u<t.count;u+=3){let c=i(t.getX(u)),f=a.get(c)||a.set(c,{n:0,lo:[1e9,1e9,1e9],hi:[-1e9,-1e9,-1e9]}).get(c);f.n++;for(let l=0;l<3;l++){let m=t.getX(u+l);[o.getX(m),o.getY(m),o.getZ(m)].forEach((w,p)=>{f.lo[p]=Math.min(f.lo[p],w),f.hi[p]=Math.max(f.hi[p],w)})}}let s=u=>{let c=a.get(u),[f,l,m]=c.hi.map((w,p)=>w-c.lo[p]);return c.n<=24&&f<.4&&m<.4&&f>.1&&m>.1&&l>4},d=[];for(let u=0;u<t.count;u+=3)s(i(t.getX(u)))||d.push(t.getX(u),t.getX(u+1),t.getX(u+2));let y=(t.count-d.length)/3;return y&&e.setIndex(new t.constructor(new t.array.constructor(d),1)),y}var Ed={waterLevel:.02,polygon:[[-7.987894694399442,-22.549935341269553],[-7.9771248615490435,-22.70002537855673],[-7.956132778892359,-22.841797932956577],[-7.9154523742137695,-22.997999377431473],[-7.867172068752532,-23.131831141397704],[-7.828849046631001,-23.2164294842829],[-7.75160247476648,-23.35458339250706],[-7.641948295944461,-23.51343848504676],[-7.514208167223112,-23.64982440836896],[-7.336780399498208,-23.79168626844341],[-7.107035874805265,-23.949429633356683],[-7.078409245022858,-23.94180337429376],[-6.99611732992006,-23.680307416175722],[-6.972159842021256,-23.593489317509714],[-6.940715121485183,-23.44358450252468],[-6.92589407647665,-23.26455149443727],[-6.929736836264584,-23.168526754231056],[-6.942886506066648,-23.032273676371776],[-6.973367385879903,-22.868357359752338],[-7.001719549127445,-22.77114103295838],[-7.043137963754038,-22.65590984496234],[-7.0871245666938485,-22.557976906402487],[-7.173073877334716,-22.406881644748765],[-7.240863331073182,-22.306325083134613],[-7.3325329328049635,-22.195155241179748],[-7.388805444456387,-22.138347527698798],[-7.519572131189774,-22.02806122001669],[-7.8229065805350695,-21.796120778863962],[-7.845394800355291,-21.80435338801289],[-7.94134316677993,-22.177827766216243],[-7.9742718719461765,-22.335138472207138],[-7.987497899897865,-22.462030493944205]],center:[-7.456798273348511,-22.890403912711033]};var nc={center:[-1.7501424551010132,3.8930039405822754,-4.386573791503906],lit_srgb:[231,212,193],shade_srgb:[65,69,61],source_median_srgb:[241,236,227],changed_foot_faces:[0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31,32,33,34,35,36,37,38,39,40,41,42,43,44,45,46,47,48,49,50,51,52,53,54,55,56,57,58,59,60,61,62,63,64,65,66,67,68,69,70,71,72,73,74,75,76,77,78,79,80,81,82,83,84,85,86,87,88,89,90,91,92,93,94,95,96,97,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,114,115,116,117,118,119,120,121,122,123,124,125,126,127,128,129,130,131,132,133,134,135,136,137,138,139,140,141,142,143,144,145,146,147,148,149,150,151,152,153,154,155,156,157,158,159,160,161,162,163,164,165,166,167,168,169,2908,2909,2910,2911,2912,2913,2914,2915,2916,2917,2918,2919,2920,2921,2922,2923,2924,2925,2926,2927,2928,2929,2930,2931,2932,2933,2934,2935,2936,2937,2938,2939,2940,4063,4067,4068,4072,4073,4077,4223,4224,4225,4226,4227,4229,4230,4231,4234,4235,4236,4414,4415,19439,19440,19441],weathered_corners:[-4.984452296074341,-.7439188854702072,7.915547703925659,7.7821],texture_source:"reference/textures/facade/whole-house-oil-v171.png",rear_shade_srgb:[124,119,103],front_lit_srgb:[222,190,165],side_texture_strength:.22};var os={materials:{WEB_HM_home_window_4:{reflection:.94,blur:1},WEB_HM_home_window_18:{reflection:1.02,blur:.92},WEB_HM_home_window_19:{reflection:.52,blur:1.25,interior:0},WEB_HM_home_window_20:{reflection:1.05,blur:.8,interior:0,frontDaylight:1,frontGlazing:1,sideCurtains:0},WEB_HM_home_window_21:{reflection:1.05,blur:.8,interior:0,frontDaylight:1,frontGlazing:1,sideCurtains:0},WEB_HM_home_window_22:{reflection:1.05,blur:.8,interior:0,roomVariation:.045,blindOpening:0,frontDaylight:1,frontGlazing:1,sideCurtains:0},WEB_HM_home_window_23:{reflection:1.05,blur:.8,interior:0,roomVariation:.045,blindOpening:0,frontDaylight:1,frontGlazing:1,sideCurtains:0},WEB_HM_home_window_24:{reflection:1.05,blur:1,frontGlazing:1,frontDaylight:0,interior:0,blindOpening:0,sideCurtains:0,roomVariation:0,lift:.6},WEB_HM_home_window_25:{reflection:.84,blur:1.45},WEB_HM_home_window_32:{reflection:1.05,blur:.8,interior:0,roomVariation:.045,blindOpening:0,frontDaylight:1,frontGlazing:1,sideCurtains:0},WEB_HM_home_window_33:{reflection:1.05,blur:.8,interior:0,roomVariation:.045,blindOpening:0,frontDaylight:1,frontGlazing:1,sideCurtains:0},WEB_HM_home_window_34:{reflection:1.05,blur:.8,interior:0,roomVariation:.045,blindOpening:0,frontDaylight:1,frontGlazing:1,sideCurtains:0},WEB_HM_home_window_35:{reflection:1.05,blur:.8,interior:.94,roomVariation:-.025,blindOpening:0,frontDaylight:1,frontGlazing:1,sideCurtains:1},WEB_HM_home_window_36:{reflection:1.05,blur:.8,interior:.94,roomVariation:.045,blindOpening:0,frontDaylight:1,frontGlazing:1,sideCurtains:1}},views:{original:{label:"Front upper left \u2014 closed curtains",eye:[1.3976149559020996,5.089506149291992,2.7602779865264893],target:[-.7384145855903625,5.089506149291992,.9640572667121887],fov:50},gathered:{label:"Front upper middle \u2014 closed curtains",eye:[4.105578891932964,5.188506126403809,-.45997825264930725],target:[1.969549410045147,5.188506126403809,-2.256199389696121],fov:50},closed:{label:"Front upper right \u2014 closed curtains",eye:[6.437035083770752,5.152506351470947,-3.2324986457824707],target:[4.3010053634643555,5.152506351470947,-5.028719902038574],fov:50},cafe:{label:"Front lower left \u2014 parted curtains",eye:[1.4343006610870361,3.1015024185180664,2.7166526317596436],target:[-.7017291188240051,3.1015024185180664,.9204317927360535],fov:50},swept:{label:"Front lower right \u2014 parted curtains",eye:[6.428346157073975,3.058502435684204,-3.2221665382385254],target:[4.292316436767578,3.058502435684204,-5.018387317657471],fov:50},roller:{label:"Rear upper left \u2014 roller",eye:[-8.710698127746582,5.148006439208984,-7.430671691894531],target:[-6.3545379638671875,5.148006439208984,-5.449339389801025],fov:50},roman:{label:"Rear upper right \u2014 roman",eye:[-5.94320011138916,5.148006439208984,-10.721724510192871],target:[-3.587040424346924,5.148006439208984,-8.740392684936523],fov:50},privacy:{label:"Small side window \u2014 privacy",eye:[-5.303554058074951,5.439507007598877,3.4764301776885986],target:[-4.0807085037231445,5.439507007598877,2.022246837615967],fov:50},attic:{label:"Attic window \u2014 centered",eye:[4.003900057220459,7.463011093139649,-11.229307524108886],target:[2.372250324630737,7.463011093139649,-9.288982740783691],fov:50}}};var nr={points:[[-5.089419841766357,-7.194624722003937],[-5.43648081715508,-7.290950428933904],[-5.748990816535627,-7.428363466648519],[-6.038466831910721,-7.593168058219567],[-6.316425855283091,-7.771668426718831],[-6.558851281868285,-8.02407998877454],[-6.7608025342595734,-8.366365001993307],[-6.978364302466784,-8.68938999367238],[-7.22227557895765,-8.97978026500778]],width:.48,door_shift_local_x:-.7634999960743412,moved_vertices:1336};var ae={about:"The Blender names the viewer depends on, by the role each plays. main.js reads them as M.* and carries no name of its own; tests/world-manifest.test.mjs checks every entry against web/island_world.glb, so a rename in Blender fails a test instead of the look.",nodes:{island:"WEB_island",meadow:"WEB_meadow",meadowTable:"WEB_meadow_table",house:"WEB_HM_home",tree:"WEB_HM_tree_og",water:"WEB_water"},materials:{housePaintRetint:"WEB_HM_home_paint_8",houseRearDoor:"WEB_HM_home_paint_9",houseRoofBoards:"WEB_HM_home_paint_0",houseRoofEdgeTrim:"WEB_HM_home_paint_39",houseEavesFront:"WEB_HM_home_paint_26",houseSillFlowers:"WEB_HM_home_garden_37",doorStep:"WEB_HM_home_garden_27",chimneyFlue:"WEB_HM_home_paint_17",pier:"WEB_HM_shore_paint_1",boat:"WEB_HM_shore_paint_0",rope:"WEB_HM_shore_paint_2",ground:"WEB_island_mat",roofPaint1:"WEB_HM_home_paint_1",roofPaint2:"WEB_HM_home_paint_2"},pictures:{oak:"aged-oak",timber:"oil_EaveTimber"},prefixes:{housePart:"WEB_HM_home_",houseWindow:"WEB_HM_home_window_",housePlaster:"WEB_HM_home_plaster_",houseGarden:"WEB_HM_home_garden_",houseFlashing:"WEB_HM_home_flashing_",houseChimney:"WEB_HM_home_chimney_"},substrings:{house:"home",bench:"HM_bench",clothes:"clothes",bark:"IllustratedBark",leaf:"IllustratedLeaf",oil:"_Oil",petal:"petal"},optional:{about:"roles a world file may lack, the viewer handling both: the shipped crown's leaf cards leave the core with blender/scripts/remove_old_crown.py (V288; the grown tree's atlas is then web/tree-leaf-atlas.*)",substrings:["leaf"]}};var ns=new URLSearchParams(location.search).has("embed")&&window.parent!==window,Md=[],kd=e=>{Md.push(e)},zd=!1,Ld=()=>{zd=!0},bt=e=>{for(let t of Md)t(e);ns&&!zd&&window.parent.postMessage({isola:"v1",...e},location.origin)},b3={opening:!1};function Td(e,t,o){return new Promise(n=>{let r=null,i=!1,a=()=>{clearTimeout(s),removeEventListener("message",d),n(r)},s=setTimeout(()=>{i||a()},2500);function d(y){y.origin!==location.origin||!y.data||(y.data.isola==="ack"?(i=!0,b3.opening=!!y.data.opening):y.data.isola==="go"&&(y.data.world instanceof Blob&&(r=y.data.world),a()))}addEventListener("message",d),bt({type:"hello",glb:e,build:t,bytes:o})})}var ac="isola-back",S3=10*6e4,Rd=()=>{try{return globalThis.sessionStorage}catch{return null}},rc=e=>Math.round(e*1e4)/1e4,rs=(e,t)=>Array.isArray(e)&&e.length===t&&e.every(Number.isFinite);function Ad(e,t=Rd(),o=Date.now()){if(!rs(e?.eye,3)||!rs([e.yaw,e.pitch],2))return!1;try{return t.setItem(ac,JSON.stringify({...e,eye:e.eye.map(rc),yaw:rc(e.yaw),pitch:rc(e.pitch),t:o})),!0}catch{return!1}}function Dd(e=Rd(),t=Date.now()){let o=null;try{o=JSON.parse(e.getItem(ac)),e.removeItem(ac)}catch{return null}return o&&rs(o.eye,3)&&rs([o.yaw,o.pitch],2)&&t-o.t>=0&&t-o.t<S3?{eye:o.eye,yaw:o.yaw,pitch:o.pitch,hour:Number.isFinite(o.hour)?o.hour:0,inside:!!o.inside,bench:!!o.bench}:null}function Bd({camera:e,fly:t,free:o}){let n=null;return{step(){if(!o())return;let r=e.position;n||={eye:[0,0,0]},n.eye[0]=r.x,n.eye[1]=r.y,n.eye[2]=r.z,n.yaw=t.yaw,n.pitch=t.pitch,n.inside=!!globalThis.HOUSE_WALK?.within},get last(){return n}}}async function Hd(e,{lookat:t,house:o,hours:n,stall:r=60,second:i=1e3}){let a=!1,s,d,y=async()=>{if(e.inside&&(await o.load(),a||o.state!=="ready"))return!1;let[c,f,l]=e.eye,m=Math.cos(e.pitch);if(t(c,f,l,c-Math.sin(e.yaw)*m,f+Math.sin(e.pitch),l-Math.cos(e.yaw)*m),e.hour){let w=await n();if(a)return!0;w?.set(e.hour)}return!0},u=new Promise(c=>{s=Li(r,()=>c(!1),i);let f=-1;d=setInterval(()=>{o.progress!==f&&(f=o.progress,s.heard())},i/4)});try{return await Promise.race([y(),u])}catch(c){return console.warn("not back where one was",c),!1}finally{a=!0,clearInterval(d),s.end()}}function Nd(e){let t=e.geometry,{position:o,uv:n}=t.attributes;if(n?.count!==288||o.count!==n.count)return null;let r=Array.from({length:32},()=>new K),i=new Uint8Array(32),a=new K,s=new be(new Float32Array(n.count*3),3);for(let m=0;m<n.count;m++){let w=Math.round(31*n.getX(m));if(w<0||w>31)return null;n.getY(m)<.99&&(r[w].add(a.fromBufferAttribute(o,m).applyMatrix4(e.matrixWorld)),i[w]++)}if(i.some(m=>m!==8))return null;let d=new K(.006,0,.06),y=new Float32Array(32),u=new K,c=0,f=0,l=0;for(let m=0;m<r.length;m++){let w=Math.max(0,(m-2)/29),p=4*w*(1-w);r[m].multiplyScalar(1/i[m]).addScaledVector(d,lo.smoothstep(w,.9,1)),m&&(a.subVectors(r[m],r[m-1]),y[m]=y[m-1]+a.length(),a.normalize(),u.addScaledVector(a,w-f),c+=a.y*(p-l)),f=w,l=p}if(Math.abs(c)<.01)return null;for(let m=0;m<n.count;m++){let w=Math.round(31*n.getX(m));s.setXYZ(m,Math.max(0,(w-2)/29),y[w],n.getY(m))}return t.setAttribute("cord",s),{eye:r[2],sag:u.divideScalar(c),tie:d}}var Wd=`
  vLay=cord;
  float t=cord.x;
  vec3 shift=cross(spin,uEye-uBoatC)+vec3(0.,uBoatHeave,0.);
  if(t==0.) rB+=cross(spin,rB)+vec3(0.,uBoatHeave,0.);
  else {
    rB+=shift*(1.-t)+uTie*smoothstep(.9,1.,t);
    rB.y+=4.*t*(1.-t)*dot(uSag,shift);
  }
`,Od=`
  {
    float lay=vLay.y*30.-3.*vLay.z, k=fwidth(lay), st=abs(fract(lay)-.5)*2., w=max(.03,1.2*k), far_=smoothstep(.22,.60,k);
    float wrap=1.-smoothstep(.018,.048,min(vLay.x,1.-vLay.x)), fine=1.-smoothstep(.09,.4,fwidth(vLay.y)*88.);
    float yarn=.5+.25*sin(vLay.y*611.+vLay.z*37.)+.25*sin(vLay.y*283.-vLay.z*61.);
    vec3 cord_=mix(vec3(.215,.132,.064),vec3(.370,.250,.135),.8*smoothstep(.52-w,.52+w,st+.10*(yarn-.5)))*(.90+.20*mix(.5,yarn,fine));
    cord_=mix(cord_,vec3(.052,.031,.022),.9*(1.-smoothstep(.10,.10+w,st)));
    outgoingLight=mix(cord_,vec3(.225,.143,.074),far_);
    outgoingLight*=1.-wrap*(.32+.27*fine*sin(6.2831853*88.*vLay.y));
  }
`;var Pd="textureGrad(uWoodTile,at,clamp(dFdx(g),-px,px)*s,clamp(dFdy(g),-px,px)*s)";if(!Tt.includes(Pd))throw new Error("shore-wood: the read in wood-brush.js has changed");var Cd=Tt.replace(Pd,()=>"textureLod(uWoodTile,at,log2(max(1.,px*.76*float(textureSize(uWoodTile,0).x))))");var{sin:rr,cos:as,PI:Da,abs:fo,min:ht,max:ot,hypot:Ba,floor:sc,sign:_3}=Math,$e=(e,t,o)=>new K(e,t,o),Fd={c:[-7.45679827,-22.89040391],axis:[.3278029,-.94474613]},E3=1,M3=2,Id=3,k3=4,qd=5,z3=6,Gd=7,Ud=8,Vd=9,$d=10,L3=11,T3=[[[.026,-.117],[.125,-.1072],[.226,-.106],[.32,-.1045],[.402,-.074],[.464,-.012],[.4985,.1]],[[.026,-.117],[.123,-.1065],[.221,-.105],[.313,-.1015],[.3925,-.071],[.4535,-.011],[.4862,.1016]],[[.026,-.113],[.1175,-.102],[.21,-.099],[.2965,-.0905],[.3695,-.0555],[.424,.0035],[.458,.1075]],[[.025,-.1025],[.1075,-.09],[.192,-.0855],[.269,-.07],[.332,-.031],[.378,.0255],[.412,.118]],[[.025,-.087],[.0955,-.0715],[.1675,-.0595],[.231,-.034],[.2785,.0105],[.311,.067],[.346,.136]],[[.028,-.06],[.0775,-.0365],[.127,-.01],[.163,.027],[.19,.0675],[.214,.11],[.25,.1635]]],R3={1:[[.985,-.054],[1.046,-.024],[1.098,.016],[1.143,.064],[1.18,.118],[1.211,.18],[1.238,.262]],"-1":[[-1,-.054],[-1.062,-.026],[-1.114,.008],[-1.16,.05],[-1.202,.098],[-1.236,.15],[-1.274,.215]]},Vr=e=>e<=0?0:e>=12?13:e+.5,A3=[-1,...Array.from({length:11},(e,t)=>(t-5)*.19),1],jd=(e,t,o,n,r)=>t+.5*r*(o-e+r*(2*e-5*t+4*o-n+r*(3*(t-o)+n-e))),Na=(e,t)=>{if(e<0){let n=Na(0,t),r=Na(1,t);return n.map((i,a)=>2*i-r[a])}if(e>12){let n=Na(12,t),r=Na(11,t);return n.map((i,a)=>2*i-r[a])}if(e===0||e===12){let n=R3[e?1:-1][t];return[n[0],.0175,n[1]]}let o=T3[fo(e-6)][t];return[A3[e],o[0],o[1]]},D3=Array.from({length:7},(e,t)=>Array.from({length:15},(o,n)=>Na(n-1,t))),Lo=(e,t)=>{let o=ht(12.99999,ot(0,t*13)),n=ht(11,ot(0,o<1.5?0:sc(o-.5))),r=Vr(n),i=Vr(n+1),a=i-r,s=(o-r)/a,d=D3[e],y=(u,c)=>{let f=u?Vr(u)-Vr(u-1):1.5,l=u<12?Vr(u+1)-Vr(u):1.5,m=(d[u+1][c]-d[u][c])/f,w=(d[u+2][c]-d[u+1][c])/l;return(m*l+w*f)/(f+l)};return[0,1,2].map(u=>{let c=d[n+1][u],f=d[n+2][u],l=y(n,u)*a,m=y(n+1,u)*a,w=s*s,p=w*s;return(2*p-3*w+1)*c+(p-2*w+s)*l+(3*w-2*p)*f+(p-w)*m})},B3=(e,t)=>e<0?Lo(0,t).map((o,n)=>2*o-Lo(1,t)[n]):e>6?Lo(6,t).map((o,n)=>2*o-Lo(5,t)[n]):Lo(e,t),mn=(e,t)=>{let o=ht(5,sc(t)),n=t-o,r=[-1,0,1,2].map(i=>B3(o+i,e));return[0,1,2].map(i=>jd(r[0][i],r[1][i],r[2][i],r[3][i],n))},Wa=(e,t)=>{let n=mn(ot(0,e-.004),t),r=mn(ht(1,e+.004),t),i=mn(e,ot(0,t-.05)),a=mn(e,ht(6,t+.05)),s=$e(r[0]-n[0],r[2]-n[2],r[1]-n[1]);return $e(a[0]-i[0],a[2]-i[2],a[1]-i[1]).cross(s).normalize().multiplyScalar(-1)},ic=e=>{let t=0,o=1;for(let n=0;n<24;n++){let r=(t+o)/2;Lo(4,r)[0]<e?t=r:o=r}return(t+o)/2},ar=.027,is=(e,t,o=ar)=>{let n=mn(e,t),r=Wa(e,t);return $e(n[0]-r.x*o,n[2]-r.y*o,ot(.004,n[1]-r.z*o))},Ha=e=>{let t=0,o=1;for(let n=0;n<24;n++){let r=(t+o)/2;Lo(6,r)[0]<e?t=r:o=r}return Lo(6,(t+o)/2)},vt={x:.48,w:.05,y:.058,t:.0175},Kd=[[-.84,.055,.87,.15],[-.8,-.118,.89,-.07]],Xd=vt.y+vt.t+.018;function Yd(e=!1){let{put:t,index:o,mesh:n}=kr($e(1,1,1),e,900),[r,i]=Fd.c,[a,s]=Fd.axis,d=(x,g)=>g?$e(x.x*a-x.z*s,x.y,x.x*s+x.z*a):$e(r+x.x*a-x.z*s,.02+x.y,i+x.x*s+x.z*a),y=(x,g,v,b,S)=>S?o.push(x,v,g,x,b,v):o.push(x,g,v,x,v,b),u=(x,g)=>x*20+g,c=(x,g,v=0)=>{let b=ot(0,ht(1,(Ha(ot(-1.2,ht(1.2,x)))[2]-g)/.2)),S=g<vt.y-.01?.3*ot(0,1-ot(0,fo(fo(x)-vt.x)-vt.w)/.07):0,E=.26*ot(0,ht(1,(fo(x)-.8)/.25));return ot(.25,1-.38*b-S-E*(.4+.6*b))},f=e?26:46,l=.0062;for(let x of[1,-1])for(let g=0;g<6;g++)for(let v of[0,1]){let b=e?[0,.5,1]:[0,.33,.67,1],S=[],E=v?[...b.map(k=>[k,-ar-l*.8*(1-k),0]),[1,-ar-l*.8,1]]:[[0,-.001,1],[0,l-.0014,1],...b.map(k=>[k+(k?0:.02),l*(1-k),0])];for(let[k,z,h]of E){let M=[];for(let L=0;L<=f;L++){let A=L/f,R=A,T=ht(6,g+k),W=mn(R,T),H=Wa(R,T),D=ht(1,ht(R,1-R)*14),I=v?z:z*D,P=$e(W[0]+H.x*I,W[2]+H.y*I,ot(v?.003:0,W[1]+H.z*I)),G=$e(0,1,0).addScaledVector(H,-H.y).normalize(),B=v?h?G.clone():H.clone().multiplyScalar(-1):h?G.clone().multiplyScalar(-1).addScaledVector(H,.35):H.clone();B.normalize(),P.z*=x,B.z*=x;let N=W[0],C=(k-.5)*2,O=Ba(...Lo(g+1,R).map((U,$)=>U-Lo(g,R)[$]))/2;M.push(t(d(P),d(B,1),[N,C*O,h?1:0,u(v?M3:E3,g+(x<0?6:0))],[O,1,1.2,v?c(N,W[2])*(h?.62:1):h?.5:1]))}S.push(M)}for(let k=0;k+1<S.length;k++){if(!v&&k===1)continue;let z=v&&k===S.length-2?x>0:x>0!=!!v;for(let h=0;h<f;h++)y(S[k][h],S[k+1][h],S[k+1][h+1],S[k][h+1],z)}}function m(x,g,v,b,S,{r:E=.004,caps:k=[1,1],shade:z=()=>1,h=null}={}){let M=e?1:2,L=4*(M+1),A=[],R=[];for(let P=0;P<=g;P++)R.push(v(P/g));let T=0,W=R.map(([P,G],B)=>{let N=R[ot(0,B-1)][0],C=R[ht(g,B+1)][0],O=C.clone().sub(N).normalize(),U=G.clone().addScaledVector(O,-G.dot(O)).normalize();return[P,O,U,O.clone().cross(U)]}),H=R.reduce((P,G,B)=>P+(B?G[0].distanceTo(R[B-1][0]):0),0),D=(P,G)=>{let[B,N,C,O]=W[P],[U,$]=h?h(P/g):[b,S],re=[],le=ht(E,U*.8,$*.8),Q=G?le*.45:0;for(let oe=0;oe<4;oe++)for(let te=0;te<=M;te++){let J=(oe+te/M)*Da/2,he=[1,-1,-1,1][oe],X=[1,1,-1,-1][oe],ee=as(J),Y=rr(J),Z=he*(U-le-Q)+ee*le,ce=X*($-le-Q)+Y*le,pe=B.clone().addScaledVector(C,Z).addScaledVector(O,ce),ge=C.clone().multiplyScalar(ee).addScaledVector(O,Y).addScaledVector(N,G*.8).normalize();re.push(t(d(pe),d(ge,1),[T-H/2,Z,ce,x],[U,$,H/2,z(pe,ge)]))}return re},I=ht(.0035,H/g*.3);for(let P=0;P<=g;P++)if(P&&(T+=R[P][0].distanceTo(R[P-1][0])),P===0&&k[0])A.push(D(0,-1)),W[0][0]=W[0][0].clone().addScaledVector(W[0][1],I),A.push(D(0,0));else if(P===g&&k[1]){let G=W[g][0].clone();W[g][0]=G.clone().addScaledVector(W[g][1],-I),A.push(D(g,0)),W[g][0]=G,A.push(D(g,1))}else A.push(D(P,0));for(let P=0;P+1<A.length;P++)for(let G=0;G<L;G++)y(A[P][G],A[P][(G+1)%L],A[P+1][(G+1)%L],A[P+1][G]);for(let P of[0,1])if(k[P]){let G=A[P?A.length-1:0],[B,N]=W[P?g:0],C=N.clone().multiplyScalar(P?1:-1),O=t(d(B),d(C,1),[(P?1:-1)*H/2,0,0,x],[b,S,H/2,z(B,C)]);for(let U=0;U<L;U++)P?o.push(O,G[U],G[(U+1)%L]):o.push(O,G[(U+1)%L],G[U])}}let w=$e(0,0,1),p=$e(0,1,0);{let x=[[-1.293,.292],[-1.288,.24],[-1.27,.18],[-1.236,.092],[-1.18,.008],[-1.1,-.048],[-1,-.084],[-.86,-.112],[-.66,-.138],[-.44,-.158],[-.22,-.172],[0,-.178],[.22,-.172],[.44,-.158],[.66,-.138],[.84,-.114],[.96,-.092],[1.052,-.052],[1.128,.012],[1.194,.102],[1.24,.19],[1.272,.27],[1.29,.335],[1.3,.392]],g=x.length-1,v=E=>{let k=ht(g-1e-6,E*g),z=sc(k),h=k-z,M=A=>x[ot(0,ht(g,A))];return[0,1].map(A=>jd(M(z-1)[A],M(z)[A],M(z+1)[A],M(z+2)[A],h))},b=E=>.026+.012*ot(0,ht(1,(fo(E)-.8)/.3)),S=E=>{let k=v(ot(0,E-.01)),z=v(ht(1,E+.01)),h=Ba(z[0]-k[0],z[1]-k[1]);return[-(z[1]-k[1])/h,(z[0]-k[0])/h]};m(u(Gd,0),e?40:70,E=>{let k=v(E),z=S(E),h=b(k[0]);return[$e(k[0]+z[0]*h,k[1]+z[1]*h,0),w]},.0175,.03,{r:.006,h:E=>[.0175+.002*ot(0,fo(E-.5)*2-.93)/.07,b(v(E)[0])]});for(let E of[1,-1])m(u(Gd,E>0?1:2),9,k=>{let z=E>0?1:0,h=k*5.9+.05,M=mn(z,h);return[$e(M[0]-E*(.04-.006*k),M[2]+.012*(1-k),0),w]},.023,.016,{r:.004,shade:k=>c(k.x,k.y)})}[-.855,-.665,-.475,-.285,-.095,.095,.285,.475,.665,.855].forEach((x,g)=>{let v=ic(x);m(u(Id,g),e?18:30,b=>{let S=b*2-1,E=fo(S)*5.88,k=is(v,E,ar+.0085);if(E<.9){let z=is(v,.9,ar+.0085);k.y=ot(k.y,z.y)}return k.z*=_3(S)||1,fo(S)<.02&&(k.z=0),[k,$e(1,0,0)]},.0115,.0062,{r:.003,caps:[0,0],shade:b=>c(b.x,b.y)})}),[[0,.83],[.106,.7],[-.106,.69],[.212,.47],[-.212,.48]].forEach(([x,g],v)=>{let b=S=>-.0585+.078*S*S+.002*rr(v*2.1);m(u(k3,v),e?6:12,S=>{let E=(S*2-1)*g;return[$e(E+.008*rr(v*3),b(E),x*(1-.1*(E/g)**2)),w]},.048,.0065,{r:.0035,shade:(S,E)=>c(S.x,S.y+.03)*(E.y<-.3?.5:1)*(1-.22*ot(0,(fo(S.z)-.2)/.06))})});for(let x of[1,-1])m(u(Id,x>0?10:11),e?10:18,g=>{let v=(g*2-1)*.74,b=ic(v),S=3,E=6;for(let z=0;z<18;z++){let h=(S+E)/2;mn(b,h)[2]<.029?S=h:E=h}let k=is(b,S,ar+.021);return k.y=.029,k.z*=x,[k,p]},.0125,.0065,{r:.003,shade:g=>c(g.x,g.y)});for(let x of[1,-1]){let g=ic(x*vt.x),v=4,b=6;for(let E=0;E<18;E++){let k=(v+b)/2;mn(g,k)[2]<vt.y?v=k:b=k}let S=is(g,v,ar+.004).z;m(u(Ud,x>0?1:0),12,E=>[$e(x*vt.x,vt.y+.003*as((E-.5)*Da),(E*2-1)*S),$e(1,0,0)],vt.w,vt.t,{r:.006,shade:(E,k)=>(k.y<-.3?.42:1)*(1-.34*ot(0,(fo(E.z)-.28)/.13))});for(let E of[1,-1]){let k=Ha(x*vt.x);m(u(Ud,2+(x>0?2:0)+(E>0?1:0)),6,z=>{let h=z*Da/2,M=k[2]-vt.y-.012;return[$e(x*vt.x,vt.y+vt.t+.004+M*(1-as(h))*.92,E*(S-.004-.07*(1-rr(h))+.01*z)),$e(1,0,0)]},.0095,.009,{r:.003,h:z=>[.0095,.007+.009*rr(z*Da)],shade:()=>.86})}}for(let x of[1,-1]){let g=(v,b,S)=>{let E=v,k=Lo(6,E),z=Wa(E,5.9),h=Ba(z.x,z.z)||1,M=$e(z.x/h,0,z.z/h);return $e(k[0]+M.x*b,k[2]+S,ot(.012,k[1]+M.z*b)*x)};m(u(qd,x>0?0:1),e?30:54,v=>{let b=Wa(v,5.9),S=Ba(b.x,b.z)||1;return[g(v,-.0145,.0275),$e(b.x/S,.12,x*b.z/S)]},.0295,.0265,{r:.007,shade:(v,b)=>{let S=b.z*x<-.3;return b.y<-.4?.5:S?.74:1}}),m(u(z3,x>0?0:1),e?30:54,v=>{let b=Wa(v,5.8),S=Ba(b.x,b.z)||1;return[g(v,.0065,-.0165),$e(0,1,0).addScaledVector($e(b.x/S,0,x*b.z/S),-.12)]},.0125,.0085,{r:.006,shade:(v,b)=>b.y<-.4?.72:1})}for(let[x,g,v]of[[1,.945,1.225],[-1,.93,1.262]]){let b=e?5:9,S=e?4:8,E=h=>ot(.003,Ha(x*h)[1]-.03),k=(h,M)=>Ha(x*h)[2]+.03+.008*(1-M*M),z=[];for(let h=0;h<=b;h++){let M=g+(v-g)*h/b,L=[];for(let A=0;A<=S;A++){let R=A/S*2-1,T=h===0?.035*(1-R*R):.035*(1-R*R)*(1-h/b)**2;L.push(t(d($e(x*(M+T),k(M,R),R*E(M))),d($e(0,1,.06*R).normalize(),1),[x*(M+T),R*E(M),0,u(Vd,x>0?0:1)],[E(M),1,1.3,1-.3*ot(0,fo(R)-.72)/.28]))}z.push(L)}for(let h=0;h<b;h++)for(let M=0;M<S;M++)y(z[h][M],z[h][M+1],z[h+1][M+1],z[h+1][M],x<0);m(u(Vd,x>0?2:3),e?6:12,h=>{let M=h*2-1;return[$e(x*(g+.035*(1-M*M)),k(g,M)-.01,M*(E(g)+.006)),p]},.0125,.007,{r:.004,shade:(h,M)=>M.y<-.3?.5:.95})}for(let x of[1,-1]){let v=Ha(.15),b=v[2]+.054,S=x*(v[1]-.016);m(u(qd,x>0?2:3),4,k=>[$e(.15+(k-.5)*.17,b+.0045,S),w],.023,.0085,{r:.005});let E=k=>{let z=(k-.5)*1.36*Da;return $e(.15+.024*rr(z)*(1+.1*fo(k-.5)*2),b+.052-.03*as(z),S)};m(u($d,0),e?9:16,k=>[E(k),w],.0052,.0046,{r:.0044}),m(u($d,1),2,k=>[$e(.15,b+.008+.016*k,S),w],.0064,.0064,{r:.006})}return Kd.forEach(([x,g,v,b],S)=>m(u(L3,S),e?9:22,E=>[$e(x+(v-x)*E,Xd+.002*rr(E*3.1),g+(b-g)*E),w],.015,.015,{r:.0145,shade:(E,k)=>k.y<-.5?.55:1,h:E=>{let k=ot(0,ht(1,(E-.7)/.13)),z=k*k*(3-2*k),h=ot(0,(E-.965)/.035);return[(.0125+.0025*ht(1,E/.08))*(1-z)+.05*z*(1-.22*h*h),.015*(1-z)+.0052*z]}})),n()}var un=e=>{let t=String(+e.toFixed(5));return e<0?"("+(/\./.test(t)?t:t+".")+")":/\./.test(t)?t:t+"."},H3=[.17,-.92],Zd=Cd+`
uniform float uBoatLow, uBoatNone;
float halfBreadth(float x){ float q=max(0.,1.-x*x/1.5876); return .4985*pow(q,.8); }

float shadeInBoat(vec3 at,float kind){
  vec2 lean=vec2(${H3.map(un)}), wave=.0050*(vec2(bnNoise(at.xz*17.),bnNoise(at.zx*15.+7.))-.5)+.0024*(vec2(bnNoise(at.xz*61.+3.),bnNoise(at.zx*57.+11.))-.5), p=at.xz+wave; float in_=-1.;
  float top=.150+.070*at.x*at.x, up=top-at.y; if(up>.012&&kind!=1.&&kind!=5.&&kind!=9.){ vec2 q=p-lean*up; in_=max(in_,q.y-(halfBreadth(q.x)-.046)); }
  up=${un(vt.y+vt.t)}-at.y; if(up>.030&&kind!=1.){ vec2 q=p-lean*up; in_=max(in_,min(${un(vt.w)}-abs(abs(q.x)-${un(vt.x)}),halfBreadth(q.x)-abs(q.y))); }
  up=.150+.110*at.x*at.x-at.y; if(up>.030&&kind!=1.&&kind!=5.&&kind!=9.){ vec2 q=p-lean*up; float w=q.y/max(.05,halfBreadth(q.x)); in_=max(in_,abs(q.x)-.935-.035*(1.-w*w)); }
  up=${un(Xd)}-at.y; if(up>.006&&kind!=11.&&kind!=1.){ vec2 q=p-lean*up;
    ${Kd.map(([e,t,o,n])=>`{ float f=(q.x-(${un(e)}))/${un(o-e)}; if(f>.0&&f<1.) in_=max(in_,mix(.0135,.049,smoothstep(.70,.83,f))-abs(q.y-(${un(t)})-(${un(n-t)})*f)); }`).join(`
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
`;var Ke={c:{value:new K(0,.02,0)},axis:{value:new ke(1,0)},level:{value:.02},heave:{value:0},roll:{value:0},pitch:{value:0},ready:!1};function Qd(e,t={value:.02}){Ke.level=t,e.then(o=>{Ke.c.value.set(o.center[0],.02,o.center[1]);let n=0,r=[1,0];for(let i of o.polygon)for(let a of o.polygon){let s=a[0]-i[0],d=a[1]-i[1],y=s*s+d*d;y>n&&(n=y,r=[s,d])}Ke.axis.value.set(r[0],r[1]).normalize(),Ke.ready=!0}).catch(()=>{})}var $r=e=>2*Math.PI/e;function Jd(e,t=Ke.level.value){Ke.heave.value=t-.02+.02*Math.sin(e*$r(4.3))+.008*Math.sin(e*$r(3.1)+1.3),Ke.roll.value=.021*Math.sin(e*$r(4.7)+.7)+.009*Math.sin(e*$r(3.3)),Ke.pitch.value=.012*Math.sin(e*$r(3.9)+2)+.005*Math.sin(e*$r(5)+.4)}function ep(e,t,o){t.updateWorldMatrix(!0,!1);let n=o&&Nd(t),r={value:t.matrixWorld.clone().invert()},i=e.onBeforeCompile;e.onBeforeCompile=a=>{i&&i.call(e,a),Object.assign(a.uniforms,{uBoatC:Ke.c,uBoatAxis:Ke.axis,uBoatHeave:Ke.heave,uBoatRoll:Ke.roll,uBoatPitch:Ke.pitch,uBoatInv:r}),n&&Object.assign(a.uniforms,{uEye:{value:n.eye},uSag:{value:n.sag},uTie:{value:n.tie}}),o||Object.assign(a.uniforms,{uBoatSea:Ke.level,uWoodTile:st,uBoatLow:Sn,uBoatNone:Et});let s=n?"varying vec3 vLay;":o?"":"varying vec4 vHull, vOak, vOakHalf; varying vec3 vPlank;";a.vertexShader=s+(n?"attribute vec3 cord; uniform vec3 uEye,uSag,uTie;":o?"":"attribute vec4 oak, oakHalf; uniform float uBoatSea;")+`uniform vec3 uBoatC; uniform vec2 uBoatAxis; uniform float uBoatHeave, uBoatRoll, uBoatPitch; uniform mat4 uBoatInv;
`+a.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
      {
        vec3 wpB = (modelMatrix * vec4(transformed, 1.0)).xyz;
        vec3 rB = wpB - uBoatC;
        vec2 across=vec2(-uBoatAxis.y,uBoatAxis.x);
        vec3 spin=vec3(uBoatRoll*uBoatAxis+uBoatPitch*across,0.).xzy;
        ${n?Wd:o?`
          rB+=(cross(spin,rB)+vec3(0.,uBoatHeave,0.))*(1.-smoothstep(.9,2.4,length(rB.xz)));`:`
          vHull.xy=vec2(dot(rB.xz,uBoatAxis),dot(rB.xz,across));
          vHull.w=rB.y; vOak=oak; vOakHalf=oakHalf;
          { vec3 nB=mat3(modelMatrix)*normal; vPlank=vec3(dot(nB.xz,uBoatAxis),nB.y,dot(nB.xz,across)); }
          rB+=cross(spin,rB)+vec3(0.,uBoatHeave,0.);
          vHull.z=rB.y+uBoatC.y-uBoatSea;
          transformedNormal+=cross(mat3(viewMatrix)*spin,transformedNormal);`}
        transformed = (uBoatInv * vec4(rB + uBoatC, 1.0)).xyz;
      }`),a.fragmentShader=s+(o?"":zr+Zd)+a.fragmentShader.replace("#include <opaque_fragment>",(n?Od:o?"":"outgoingLight=boatPaint(vOak,vOakHalf,vHull,normalize(vPlank));")+`
#include <opaque_fragment>`)},e.customProgramCacheKey=()=>"boat-worn-"+(n?"mooring":o?"rope":"hull-brushed")}var{sin:dn,cos:ss,PI:N3,abs:ls,min:W3,max:O3}=Math,qo=(e,t,o)=>new K(e,t,o),lc=N3*2,Jt={s:[-2.735,2.7],t:.446,top:.342,thick:.058},Go={t:.335,w:.083,y:[.118,.283]},Ht={t:.372,w:.078,y:[.34,.418]},Uo={r:.086,top:.876,foot:-1.25},Vo={r:.097,top:.868,tie:.735},cc={s:.092,t:.052,foot:-1.15},oo={s:.128,w:.04,y:[.04,.116],t:.7},Dn={s:-2.894,w:.146,t:.392,top:.186},op=200,fc=150,uc=100,P3=()=>{let e=[],[t,o]=Jt.s,n=29,r=t,i=Array.from({length:n},(d,y)=>.15+.062*En(y+3)),a=Array.from({length:n-1},(d,y)=>.007+.01*En(y+71)),s=(o-t-a.reduce((d,y)=>d+y,0))/i.reduce((d,y)=>d+y,0);return i.forEach((d,y)=>{e.push({s:r+d*s/2,w:d*s/2,k:y}),r+=d*s+(a[y]||0)}),e};function np(e=!1){let{piece:t,bolt:o,put:n,index:r,mesh:i}=kr(qo(1,1,1),e,op),[a,s]=nt.centre,[d,y]=nt.axis,u=qo(d,0,y),c=qo(-y,0,d),f=qo(0,1,0),l=(g,v,b)=>qo(a+d*g-y*v,b,s+y*g+d*v),m=1;for(let g of[-1,1])t(m++,l(Jt.s[0]+.035,g*Go.t,(Go.y[0]+Go.y[1])/2),l(Jt.s[1]-.04,g*Go.t,(Go.y[0]+Go.y[1])/2),f,(Go.y[1]-Go.y[0])/2,Go.w,{rows:14,r:.012,dark:(v,b)=>v>.02?.62:b*g>0?.8:.92});m=10;for(let{s:g,w:v,k:b}of P3()){let S=z=>En(b*7+z)-.5,E=Jt.top-Jt.thick/2+.004*S(1),k=Jt.t;t(m++,l(g+.006*S(2),-k+.02*S(3),E+.003*S(4)),l(g-.006*S(2),k+.02*S(5),E-.003*S(4)),u,v,Jt.thick/2,{rows:9,r:.009,dark:(z,h,M,L)=>ls(M)>k-.014?.5:(ls(L)>.5?.5:1)*(h>0?.55:1)})}m=50;for(let g of[-1,1]){let v=g<0?.42:-.36,b=(Ht.y[0]+Ht.y[1])/2;for(let[S,E]of[[Jt.s[0]-.012,v-.004],[v+.004,Jt.s[1]+.012]]){let k=En(m*3)-.5;t(m++,l(S,g*Ht.t+.006*k,b),l(E,g*Ht.t-.006*k,b+.003*k),c,Ht.w,(Ht.y[1]-Ht.y[0])/2,{rows:16,r:.013,dark:(h,M)=>M>.01?.66:1});let z=Math.round((E-S)/.85);for(let h=0;h<z;h++)o(l(S+(E-S)*(h+.5)/z+.05*(En(m*5+h)-.5),g*Ht.t,Ht.y[1]-6e-4),f,m*9+h-450)}}m=60;for(let g of[-1,1])for(let v of[-1,1])t(m++,l(g*nt.end[0],v*nt.end[1],cc.foot),l(g*nt.end[0],v*nt.end[1],Go.y[0]+.004),u,cc.s,cc.t,{rows:6,r:.012,dark:(b,S,E)=>E>.52?.62:1});for(let g of[-1,1])t(m++,l(g*oo.s,-oo.t-.012*g,(oo.y[0]+oo.y[1])/2),l(g*oo.s,oo.t-.01*g,(oo.y[0]+oo.y[1])/2),u,oo.w,(oo.y[1]-oo.y[0])/2,{rows:9,r:.01,dark:(v,b,S)=>ls(S)<.44?.52:1});let w=60;for(let g of[-1,1])for(let v of[-1,1])o(l(g*(oo.s+oo.w-4e-4),v*nt.middle,.078),u.clone().multiplyScalar(g),w++);m=66,t(m++,l(Jt.s[0]+.023,-.417,.112),l(Jt.s[0]+.023,.417,.112),f,.171,.02,{rows:4,r:.006,dark:g=>g>.15?.5:g<-.02?.7:.88}),t(m++,l(Dn.s,-Dn.t,Dn.top-.12),l(Dn.s-.008,Dn.t-.012,Dn.top-.124),u,Dn.w,.12,{rows:4,r:.017,wear:1.4,dark:(g,v)=>g>Dn.w-.03?.56:v>.02?.74:1}),m=uc;let p=[[.01,-.006],[-.008,.01]];[-1,1].forEach((g,v)=>t(m++,l(0,g*nt.middle,Uo.foot),l(p[v][0],g*nt.middle+p[v][1],Uo.top-.02*v),u,Uo.r,Uo.r,{round:!0,taper:.045,rows:14,r:.014,dark:(b,S,E)=>{let k=(Uo.foot+Uo.top)/2+E;return k<.42&&k>.1&&S*g<0?.74:1}}));let[_,x]=nt.mooring;t(m++,l(_,x,Uo.foot),l(_-.004,x+.006,Vo.top),u,Vo.r,Vo.r,{round:!0,taper:.03,rows:14,r:.016,dark:(g,v,b)=>{let S=(Uo.foot+Vo.top)/2+b;return ls(S-Vo.tie+.03)<.075?.66:1}});{let v=e?40:76,b=e?5:8,S=Vo.r*.985+.0135*.82,E=2.62,k=Math.atan2(.48-x,2.645-_),z=[],h=0,M=null,L=null;for(let T=0;T<=v;T++){let W=T/v,H=k-W*E*lc,D=qo(_+ss(H)*(S+.004*dn(W*40)),x+dn(H)*(S+.004*dn(W*40)),Vo.tie-.003-W*E*.0135*1.92+.004*dn(H*2+1));z.push(D)}{let T=z[v],W=k-E*lc,H=qo(ss(W),dn(W),0),D=qo(dn(W),-ss(W),0);for(let I=1;I<=10;I++){let P=I/10;z.push(T.clone().addScaledVector(H,.016*dn(P*2.4)).addScaledVector(D,.04*dn(P*1.6)).add(qo(0,0,-.19*P*(.45+.55*P))))}}let A=[];z.forEach((T,W)=>{let H=l(T.x,T.y,T.z),D=z[W3(W+1,z.length-1)],I=z[O3(W-1,0)],P=l(D.x,D.y,D.z).sub(l(I.x,I.y,I.z)).normalize(),G=qo(0,0,0);L=(L||f.clone()).addScaledVector(P,-(L||f).dot(P)).normalize(),G.crossVectors(P,L),M&&(h+=H.distanceTo(M)),M=H;let B=W===z.length-1,N=W>z.length-3?1.22:1;for(let C=0;C<b;C++){let O=C/b*lc,U=L.clone().multiplyScalar(ss(O)).addScaledVector(G,dn(O));A.push(n(H.clone().addScaledVector(U,.0135*(B?.55:N)),U,[h,O,0,fc],[.0135,.0135,1,W<v?.86:1]))}});for(let T=0;T+1<z.length;T++)for(let W=0;W<b;W++){let H=A[T*b+W],D=A[T*b+(W+1)%b],I=A[(T+1)*b+W],P=A[(T+1)*b+(W+1)%b];r.push(H,D,I,D,P,I)}let R=(z.length-1)*b;for(let T=1;T+1<b;T++)r.push(A[R],A[R+T+1],A[R+T])}return i()}var tp=[.04,-.92],C3=`
uniform sampler2D uWoodTile; uniform float uPierLow, uPierNone, uPierHour;

float shadeOnBoards(vec2 q,float y){
  const vec2 lean=vec2(${tp[0]},${tp[1].toFixed(3)}); q+=.007*(vec2(bnNoise(q*13.),bnNoise(q.yx*11.+5.))-.5)+.003*(vec2(bnNoise(q*47.),bnNoise(q.yx*43.+5.))-.5);
  float up=${Ht.y[1].toFixed(3)}-y,in_=-1.; if(up>.010) in_=min(q.y-(${(Ht.t-Ht.w).toFixed(4)}+lean.y*up),${(Ht.t-Ht.w).toFixed(4)}-q.y);

  vec2 a=q-vec2(0.,${nt.middle}); float t=clamp(dot(a,lean)/dot(lean,lean),0.,max(0.,${(Uo.top-.02).toFixed(3)}-y)); if(q.y<${nt.middle}) in_=max(in_,${Uo.r}-length(a-lean*t));
  a=q-vec2(${nt.mooring}); t=clamp(dot(a,lean)/dot(lean,lean),0.,max(0.,${Vo.top.toFixed(3)}-y)); if(q.y<${nt.mooring[1]}) in_=max(in_,${Vo.r}+.012*step(abs(t-${(Vo.tie-Jt.top-.03).toFixed(3)}),.05)-length(a-lean*t));
  return in_;
}
vec3 pierWood(vec4 o,vec4 h,vec3 n,vec3 at,float sea){
  float id=floor(o.w+.5),px=max(length(dFdx(o.xyz)),length(dFdy(o.xyz))),near=1.-smoothstep(.0012,.0060,px),fine=1.-smoothstep(.0025,.0090,px),soft=max(.0008,.6*px),shade=mix(.42,1.,smoothstep(.2,1.,h.w));
  if(id>${op-.5}){
    float a=o.z,rust=smoothstep(.52,.58,bnNoise(vec2(cos(a),sin(a))*o.y*150.+id*7.)),rim=smoothstep(.0190,.0200,o.y)*(1.-smoothstep(.0205,.0225,o.y));
    vec3 c=mix(vec3(.088,.070,.054),vec3(.104,.062,.036),rust)*(1.30-.40*smoothstep(.0,.020,o.y)); c=mix(c,vec3(.300,.215,.150),.6*near*smoothstep(.80,.86,dot(normalize(n),normalize(vec3(.62,.64,.45))))*step(o.y,.0180)); return c*(1.-.66*rim);
  }
  if(id>${fc-.5}&&id<${fc+.5}){
    float lay=(o.x*150.+o.y*3.)/6.2832+.34*bnNoise(vec2(o.x*21.,o.y*2.)),k=fwidth(lay),st=abs(fract(lay)-.5)*2.,far=smoothstep(.22,.60,k),w=max(.03,1.2*k),yarn=bnNoise(vec2(lay*9.+o.y*4.,o.y*7.-o.x*60.));
    float cleft=1.-smoothstep(.10,.10+w,st), back=smoothstep(.52-w,.52+w,st+.13*(yarn-.5)); vec3 c=vec3(.215,.132,.064)*(.84+.32*yarn); c=mix(c,vec3(.370,.250,.135)*(.88+.26*yarn),back*.8); c=mix(c,vec3(.052,.031,.022),cleft*.9);
    return mix(c,vec3(.225,.143,.074),far)*shade;
  }
  bool round_=id>${uc-.5}&&id<${uc+9.5}, plank=id>9.5&&id<49.5, kerb=id>49.5&&id<59.5;
  vec2 own=vec2(bnHash(vec2(id,3.7)),bnHash(vec2(id*1.7,9.1)));
  float endd=h.z-abs(o.x),end=1.-smoothstep(.0004,.0014,endd),turnA=atan(o.z,o.y);
  float arris=round_?endd:min(max(h.x-abs(o.y),h.y-abs(o.z)),max(endd,min(h.x-abs(o.y),h.y-abs(o.z))));

  float s=round_?(abs(turnA)+.42*sin(turnA))*h.x+id*.7:o.y+o.z*1.37+id*.37;
  float slow=bnNoise(vec2(o.x*1.9+id*5.,s*9.)),rag=bnNoise(vec2(o.x*23.+id,s*70.)),coarse=bnNoise(vec2(o.x*2.3+id*5.,s*31.));


  vec3 tan_=vec3(.440,.300,.166),silver=vec3(.385,.345,.275),c=mix(tan_,silver,own.y>.62?.80:own.y>.30?.46:.14)*(plank?(own.x>.66?.98:own.x>.33?.80:.64):round_?.78:.90);
  vec4 t=textureLod(uWoodTile,vec2(o.x/(round_?8.:3.2),s/(round_?.80:1.05))+id*vec2(.371,.617),log2(max(1.,px*.62*float(textureSize(uWoodTile,0).x)))); float w_=clamp(24.*px,.012,.5),flat_=smoothstep(.18,.5,w_);
  float deep_=mix(smoothstep(.47-w_,.47+w_,t.g+.10*(t.a-.5)*fine),.38,flat_),pale_=mix(smoothstep(.50-w_,.50+w_,t.b+.10*(t.a-.5)*fine),.22,flat_);
  c*=mix(vec3(1.),vec3(.64,.57,.55),deep_*(1.-end)); c=mix(c,c*vec3(1.34,1.30,1.22),pale_*(1.-deep_)*(1.-end));

  float late=round_?1.-smoothstep(.27,.30+4.*soft,bnNoise(vec2(o.x*1.3+id,s*22.))):0.; c*=1.-.30*late*(1.-end)*fine;

  float lane=s*19.+.5*bnNoise(vec2(o.x*2.9,id)),cell=floor(lane),has=bnHash(vec2(cell,id+.5)),mid=(bnHash(vec2(cell+7.,id))-.5)*1.7*h.z,reach=.05+.30*bnHash(vec2(cell,id+2.)),gone=smoothstep(reach,reach*.35,abs(o.x-mid));
  float slit=abs(fract(lane)-.5-.2*(has-.8))/19.,w=.0024*gone; c*=1.-.74*step(.80,has)*(1.-end)*gone*(1.-smoothstep(w,w+.0004+px*.7,slit))/(1.+px*140.);


  float split=1.-smoothstep(.0012,.0036,px);
  if(end>.01){ vec2 heart=round_?h.xy*(own-.5)*.35:h.xy*vec2((own.x-.5)*2.,own.y>.5?1.4+own.x:-1.4-own.x),q=o.yz-heart-.010*vec2(bnNoise(o.yz*21.+id)-.5,bnNoise(o.zy*19.+id+4.)-.5);
    float r=length(q),space=.0095+.0045*own.y,turn=r/space+1.9*bnNoise(vec2(r*38.,id*3.))+.5*bnNoise(o.yz*26.+id),wt=max(.06,1.2*fwidth(turn)),ring=smoothstep(.62-wt,.62+wt,fract(turn))*(1.-smoothstep(.93,1.,fract(turn))); ring=mix(ring,.3,smoothstep(.25,.6,fwidth(turn)));
    vec3 e=mix(tan_,silver,.55+.3*own.y)*(plank?.70:round_?1.02:.92)*(1.-.30*ring*smoothstep(.22,.50,bnNoise(o.yz*vec2(31.,37.)+id*2.)))*(.90+.22*bnNoise(o.yz*vec2(90.,110.)+id));
    float a=atan(q.y,q.x); for(int k=0;k<(round_?6:2);k++){ float f=float(k),b=6.2832*bnHash(vec2(f,id+1.)),off=abs(mod(a-b+3.1416+.05*(bnNoise(vec2(r*46.,f+id))-.5),6.2832)-3.1416)*r,open_=(round_?.0026:.0014)*smoothstep(.0,.06,r)*bnNoise(vec2(r*30.,f*3.+id)); e*=1.-(round_?.72:.52*split)*(1.-smoothstep(open_,open_+.0005+px*.7,off))*step(.30,bnNoise(vec2(r*15.,f*9.+id))); }
    c=mix(c,e,end); }

  if(!round_){ vec2 kc=vec2(floor(o.x*1.7+id*3.3),0.),kd=vec2(o.x-(kc.x+.5-id*3.3+.5*(bnHash(kc+id)-.5))/1.7,o.y-(bnHash(kc+id+4.)-.5)*1.5*h.x); float kr=length(kd*vec2(.72,1.))*(1.+.16*(rag-.5)),big=.008+.010*bnHash(kc+id+9.),has2=step(.66,bnHash(kc+id+2.))*(1.-end)*step(abs(o.z),h.y+.01)*step(h.y-.012,abs(o.z));
    c=mix(c,vec3(.170,.096,.050)*(.8+.5*step(.5,fract(kr*330.))*near),has2*(1.-smoothstep(big-soft,big+soft,kr))*.72); c*=1.-.26*has2*step(big,kr)*(1.-smoothstep(big*1.5-soft,big*1.5+soft,kr)); }

  if(!round_){ float wide=.0030+.0085*slow, found=bnNoise(vec2(o.x*3.1+id,o.y*6.+o.z*5.+id)); c=mix(c,mix(vec3(.620,.470,.290),vec3(.560,.500,.390),own.y),(1.-smoothstep(wide-soft,wide+soft,arris))*smoothstep(.34,.40,found)*(kerb?.80:.58)*(1.-.6*end)*step(-.2,n.y)); }

  if(!plank){ float torn=(round_?.034:.030)+(round_?.030:.070)*(t.r-.42)+.010*(rag-.5); c=mix(c,silver*(round_?1.08:1.30),(1.-smoothstep(torn-soft,torn+soft,endd))*(1.-end)*.80); }
  if(round_){ float dim=smoothstep(-soft,soft,.50+.34*(t.r-.5)+.03*(rag-.5)-at.y); c*=mix(vec3(1.),vec3(.60,.60,.56),dim); }

  if(plank){ vec2 nl=vec2(abs(o.x)-.262-.010*(own.x-.5),abs(o.y)-.56*h.x); float d=length(nl),up=step(.5,n.y),tear=(1.-smoothstep(.0030,.0034+soft,abs(nl.y+.001*(rag-.5))+.045*abs(nl.x)))*smoothstep(.0,.004,abs(nl.x)); c*=1.-up*vec3(.18,.34,.44)*tear*fine;
    c=mix(c,vec3(.074,.060,.054),up*(1.-smoothstep(.0044,.0048+px*.6,d))); c=mix(c,vec3(.330,.290,.250),up*near*(1.-smoothstep(.0010,.0016,length(nl*sign(vec2(o.x,o.y))+vec2(.0012,-.0014))))); }

  vec2 q=pierFrame(at.xz-pierCentre); float day=(1.-uPierNone)*(1.-.75*uPierLow)*(1.-.75*smoothstep(.008,.034,px));
  float face=dot(normalize(n),normalize(vec3(.66,.60,.42)))+(round_?.16:.06)*(slow-.5)+.05*(rag-.5),fw=max(.012,1.5*fwidth(face)),lit=smoothstep(.16-fw,.16+fw,face); if(round_) lit=.45*lit+.55*smoothstep(.52-fw,.52+fw,face);
  if(at.y<${(Jt.top+.012).toFixed(3)}&&at.y>${(Jt.top-.02).toFixed(3)}||kerb){ float in_=shadeOnBoards(q,at.y); lit*=1.-smoothstep(-soft,soft,in_); }
  c*=mix(vec3(1.),mix(round_?vec3(.500,.470,.550):vec3(.455,.430,.560),vec3(1.17,1.11,.99),lit),day);

  float last=smoothstep(.19,.24,uPierHour)*(1.-smoothstep(.31,.38,uPierHour)); if(last>0.&&(kerb||round_)){ float west=dot(normalize(n),normalize(vec3(-.90,.12,-.42))),e_=round_?smoothstep(.70-fw,.70+fw,west+.22*(slow-.5)):smoothstep(.42-fw,.42+fw,west)*.75+step(.5,n.y)*(1.-smoothstep(.010+.012*slow-soft,.010+.012*slow+soft,arris));
    c=mix(c,c*vec3(2.60,1.50,1.05)+vec3(.120,.040,.016),.80*last*min(1.,e_)*(1.-.75*end)*smoothstep(.30,.38,bnNoise(vec2(o.x*2.3+id,3.)))); }
  if(plank) c*=1.-.55*step(.5,n.y)*(1.-smoothstep(.006-soft,.006+soft,${(Ht.t-Ht.w).toFixed(4)}-abs(q.y)+.006*(slow-.5)));


  float low=(round_?smoothstep(.46,.20,at.y):smoothstep(.30,.10,at.y))+.35*(1.-h.w)+.25*smoothstep(.2,.9,-n.z),moss=smoothstep(.70,.72+soft*3.,bnNoise(vec2(o.x*5.,s*37.)+id)*.50+rag*.22+.42*low)*step(n.y,.35)*(1.-end);
  c=mix(c,vec3(.150,.168,.056)*(.75+.5*rag),moss*.50*fine);

  float soak=at.y-sea+.040*(coarse-.5)+.012*(rag-.5),tall=round_?.190:.092,k=soft+.0015,wet=1.-smoothstep(tall-k,tall+k,soak);
  c=mix(c,silver*1.24,.55*(1.-smoothstep(tall+.013-k,tall+.013+k,soak))*(1.-wet)*smoothstep(.36,.42,slow));
  c=mix(c,c*vec3(.50,.52,.53),wet); float weed=1.-smoothstep(tall*.46-k,tall*.46+k,soak+.050*(bnNoise(vec2(s*24.,id))-.5)); c=mix(c,mix(vec3(.022,.034,.022),vec3(.066,.090,.036),smoothstep(.56,.62,rag)),weed*.78);
  c=mix(c,vec3(.200,.225,.215),near*(1.-smoothstep(.0012,.0030,abs(at.y-sea-.010-.004*(coarse-.5))))*smoothstep(.40,.46,slow)*.7);
  return c*shade;
}
`;function rp(e,t){let o=e.onBeforeCompile;e.onBeforeCompile=n=>{o.call(e,n),Object.assign(n.uniforms,{uPierSea:t,uWoodTile:st,uPierLow:Sn,uPierNone:Et,uPierHour:Sr}),n.vertexShader=`attribute vec4 oak, oakHalf; varying vec4 vOak, vOakHalf;
`+n.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vOak=oak; vOakHalf=oakHalf;`),n.fragmentShader=`uniform float uPierSea; varying vec4 vOak, vOakHalf;
`+Vf+zr+C3+n.fragmentShader.replace("#include <opaque_fragment>",`outgoingLight=pierWood(vOak,vOakHalf,vSceneNormal,vSceneWorld,uPierSea);
#include <opaque_fragment>`)},e.customProgramCacheKey=()=>"pier-cut-planes"}function ap(e,t){let{geometry:o}=e,{position:n,normal:r}=o.attributes;e.updateWorldMatrix(!0,!1);let i=e.matrixWorld.elements;if(Math.abs(i[1])+Math.abs(i[9])+Math.abs(i[4])+Math.abs(i[6])>.001||i[5]<=0)return;let a=1.538,s=.31,d=a+s,y=0;for(let u=0;u<n.count;u++){let c=n.getY(u)*i[5]+i[13];if(c>d||c<a-.002)continue;let f=n.getX(u)*i[0]+n.getZ(u)*i[8]+i[12],l=n.getX(u)*i[2]+n.getZ(u)*i[10]+i[14],m=a-t(f,l)+.045;if(!(m<=0||m>.61)){if(n.setY(u,n.getY(u)-m*(d-c)/(s*i[5])),r){let w=r.getX(u),p=r.getY(u)/(1+m/s),_=r.getZ(u),x=1/Math.max(1e-4,Math.sqrt(w*w+p*p+_*_));r.setXYZ(u,w*x,p*x,_*x)}y++}}return y&&(n.needsUpdate=!0,r&&(r.needsUpdate=!0),o.boundingBox=null,o.computeBoundingSphere()),y}function sp(e,t,o,n,r,i){let a=e.position,s=e._root3q,d=n.elements,y=a.array,u=s.array;if(!(y instanceof Int16Array&&a.normalized&&u instanceof Int16Array))return()=>null;let c=a.isInterleavedBufferAttribute?a.data.stride:a.itemSize,f=a.offset||0,l=o.x/32767,m=o.y/32767,w=o.z/32767,p=d[0]/32767,_=d[5]/32767,x=d[10]/32767,g=r<=2.04?[2.04]:[1,4,8];function v(b,S,E,k,z,h,M){for(let L=b;L<S;L++){let A=t[L],R=t[L+1];if(A===R)continue;let T=u[A*4+3]*(8/32767);if(!T)continue;let W=d[12]+u[A*4]*p,H=d[13]+u[A*4+1]*_,D=d[14]+u[A*4+2]*x,I=(u[4*A]+32768>>11)*32+(u[4*A+2]+32768>>11),P=E[I];if(!P){P=new Float64Array(2+g.length*4);for(let re=0;re<P.length;re+=2)P[re]=1/0,P[re+1]=-1/0;E[I]=P,P.number=k.push(P)-1}M[L-b]=P.number,z[0]=Math.min(z[0],W),z[2]=Math.min(z[2],D),h[0]=Math.max(h[0],W),h[2]=Math.max(h[2],D);let G=0,B=0,N=0,C=0,O=0,U=0;for(let re=A*c+f,le=R*c+f;re<le;re+=c){let Q=y[re],oe=y[re+2];G=Math.min(G,Q),B=Math.max(B,Q),N=Math.min(N,oe),C=Math.max(C,oe);let te=y[re+1];O=Math.min(O,te),U=Math.max(U,te)}let $=m*Math.min(1,T);P[0]=Math.min(P[0],H+O*$),P[1]=Math.max(P[1],H+U*$);for(let re=0;re<g.length;re++){let le=Math.min(T,g[re]),Q=2+re*4;P[Q]=Math.min(P[Q],W+G*l*le),P[Q+1]=Math.max(P[Q+1],W+B*l*le),P[Q+2]=Math.min(P[Q+2],D+N*w*le),P[Q+3]=Math.max(P[Q+3],D+C*w*le)}}}return(b,S)=>{let E=[],k=g.map(()=>[]),z=[1/0,0,1/0],h=[-1/0,0,-1/0],M=new Uint16Array(S-b);v(b,S,[],E,z,h,M);for(let L of E)for(let A=0;A<g.length;A++){let R=new Qe,T=2+A*4;R.min.set(L[T]-.39,L[0]-.19,L[T+2]-.39),R.max.set(L[T+1]+.39,L[1]+.02,L[T+3]+.39),k[A].push(R)}return{min:z,max:h,groups:k,knobs:i,tileOf:M}}}var ip=e=>/^WEB_island_mat$|^WEB_HM_shore_/.test(e.material.name)||/^path_|step_stone$/.test(e.name),lp={path_shale:.08,path_grass:.07,rod_fittings:.08},Oa=[],jr=new go;function cp(e){return Oa.length=0,e.traverse(t=>{t.isMesh&&(lp[t.name]||t.userData.within)&&Oa.push(t)}),Oa}function mc(e,t,o){let n=e.geometry;return n.boundingSphere||n.computeBoundingSphere(),jr.copy(n.boundingSphere).applyMatrix4(e.matrixWorld),e.userData.within?Math.hypot(jr.center.x-t.x,jr.center.z-t.z)-jr.radius>e.userData.within:jr.center.distanceTo(t)-jr.radius>lp[e.name]*o}function fp(e,t,o,n=()=>null,r=()=>[],i=null,a=()=>null,s=()=>null){let d=new Le,y=new Ot,u=[],c=new Le,f=new Ot,l=new K,m=new ke,w=0,p=[];function _(h,M,L,A){let R=p[w-1]||={at:new Le().makeScale(0,0,0),look:null,block:null,bank:null,n:0};return M&&R.look&&R.at.equals(h)&&R.block===L&&R.bank===A&&(!L||L.solid)||(R.n++,R.at.copy(h),R.look=M,R.block=L,R.bank=A),R.n}let x=Bi(new Le),g=new Map;function v(h,M){if(!h||!M)return h||M||null;let L=g.get(M);return(!L||L.bank!==h)&&g.set(M,L={bank:h,hides:A=>h.hides(A)||M.hides(A)}),L}function b(){for(;u.length;)u.pop().isolaOccluded=!1}function S(h,M=!1){if(i)for(let L of i.bodies)L.mesh.isolaRanges=!M&&h>0&&L.shown?.[h-1]||null;for(let L of t)L.mesh.isolaRanges=h>0&&L.runs?.[h-1]?.live?L.runs[h-1]:null}let E=e.onBeforeRender,k=e.onAfterShadows,z=e.onAfterRender;return e.onBeforeRender=function(h,M,L){E.apply(this,arguments),w++;let A=o.bladeView!==!1&&!o.lodRangeOff&&L.isPerspectiveCamera&&!L.isArrayCamera;A&&y.setFromProjectionMatrix(d.multiplyMatrices(L.projectionMatrix,L.matrixWorldInverse));let R=A&&o.houseHides!==!1?n(L):null,T=A&&o.bankHides!==!1?s(L):null,W=v(T,R),H=o.bankBodies!==!1&&T?.things||null,D=A&&i?a(L):null,I=_(d,A,R,T);for(let B of t){let{mesh:N,c:C,width:O}=B;if(!C.cells)continue;let U=(B.runs||=[])[w-1]||={starts:new Int32Array(C.cells.first.length),counts:new Int32Array(C.cells.first.length),count:0,live:!1};if(U.live=!o.lodRangeOff,!U.live||!N.visible||N.isolaOccluded)continue;let $=C.cells.groups[O];(U.sight!==I||U.boxes!==$||U.culled!==N.frustumCulled||!A1(U.pass,B.pass))&&(D1(B,$,A&&N.frustumCulled?y:null,N.frustumCulled?W:null,U),U.sight=I,U.boxes=$,U.culled=N.frustumCulled,U.pass=B.pass),!U.count&&A&&N.frustumCulled&&(N.isolaOccluded=!0,u.push(N))}let P=null;if(i)for(let B of i.bodies){let{mesh:N}=B,C=B.shown||=[];A&&B.frame&&B.frame!==P&&(P=B.frame,f.setFromProjectionMatrix(c.copy(B.frame).invert().premultiply(d)),h?.getDrawingBufferSize&&o.roomLevels!==!1?(l.setFromMatrixPosition(L.matrixWorld).applyMatrix4(B.frame),l.grain=H1.px/(.5*L.projectionMatrix.elements[5]*h.getDrawingBufferSize(m).y)):l.grain=0),A&&N.userData.early&&N.visible&&N.onBeforeRender(h,M,L);let O=A&&o.bodyRuns!==!1&&N.visible&&!N.isolaOccluded?i.pass(B,w-1,B.frame?f:y,B.indoors?D:v(B.frame||ip(N)?null:H,B.house&&R?.solid?o.houseSelf===!1?null:R.self||null:R),B.frame?l:null,D||R&&!R.solid?0:I):null;C[w-1]=O,O&&!O.count&&(N.isolaOccluded=!0,u.push(N))}if(A&&Oa.length&&h?.getDrawingBufferSize&&o.faint!==!1){l.setFromMatrixPosition(L.matrixWorld);let B=.5*Math.abs(L.projectionMatrix.elements[5])*(h.getRenderTarget()?.height||h.getDrawingBufferSize(m).y);for(let N of Oa)N.visible&&!N.isolaOccluded&&mc(N,l,B)&&(N.isolaOccluded=!0,u.push(N))}let G=v(H,R?.solid?R:null);if(G)for(let{mesh:B,drift:N}of r())(G===R||!ip(B))&&B.visible&&!B.isolaOccluded&&B.geometry.boundingBox&&G.hides(x.local(B,N))&&(B.isolaOccluded=!0,u.push(B));S(w,!0)},e.onAfterShadows=function(){b(),S(w),k&&k.apply(this,arguments)},e.onAfterRender=function(){z&&z.apply(this,arguments),w=Math.max(0,w-1),S(w)},()=>{b(),w=0,S(0)}}var F3=e=>e!==0&&(e&1)===0,up=(e,t)=>e?t?Math.max(2,e&-2):e|1:0,mp=(e,t,o)=>(e===4||e===6)&&t.length===(e-2)*3&&o.startsWith(t.join()+",");function dp(e,t,o,n,r,i){if(e.getY(t+o-1)===e.getY(t)&&e.getX(t+o-1)===e.getX(t))return 0;let a=n+Math.min(e.getY(t),e.getY(t+1))*i.y-r;if(!(a>.05&&a<.8))return 0;for(let s=t;s<t+2;s++)e.setY(s,e.getY(s)-(a+.02)/i.y);return a}function pp(e,t,o,n,r){let i=1/0,a=-1/0;for(let d=t;d<t+o;d++){let y=e.getY(d);y<i&&(i=y),y>a&&(a=y)}let s=n+i*r;return s>.03&&s<1&&(a-i)*r>.02?s+.02:0}function hp(e,t,o,n,r){if(!(n>.05&&n<1))return 0;let i=1/0,a=-1/0;for(let s=t;s<t+o;s++){let d=e.getY(s);d<i&&(i=d),d>a&&(a=d)}if(n+i*r>.06||(a-i)*r<.02)return 0;for(let s=t;s<t+o;s++)e.setY(s,e.getY(s)+n/r);return n}function vp(e,t,o){let n=r=>Math.max(-32767,Math.min(32767,Math.round(r)));for(let r=0;r<t.length;r++){let i=3*(t[r]+o[r]-2),a=i+3,s=i-6,d=i-3,y=0,u=0;for(let f=0;f<3;f++){let l=e[i+f]+e[a+f]-e[s+f]-e[d+f],m=e[a+f]-e[i+f];y+=l*l/4,u+=m*m}let c=Math.min(.8,.9*Math.sqrt(u)/Math.max(1,Math.sqrt(y)));for(let f=0;f<3;f++){let l=(e[i+f]+e[a+f])/2,m=l+c*(l-(e[s+f]+e[d+f])/2),w=.03*(e[a+f]-e[i+f]);e[i+f]=n(m-w),e[a+f]=n(m+w)}}}var I3=.27,q3=.23,dc=.22;function xp(e,t,o,n){let r=0,i=[0,0,0,0];for(let a=o;a<n;){if(!F3(t[a*4+3])){a++;continue}let s=a*3;a+=8;let d=0,y=0,u=!1,c=0,f=0,l=0,m=0,w=0,p=0;for(let b=0;b<4;b++){let S=s+b*6,E=e[S+3]-e[S],k=e[S+4]-e[S+1],z=e[S+5]-e[S+2],h=(e[S]+e[S+3])/2,M=(e[S+1]+e[S+4])/2,L=(e[S+2]+e[S+5])/2;i[b]=Math.sqrt(E*E+k*k+z*z),i[b]>y&&(y=i[b]),b&&(d+=Math.sqrt((h-m)**2+(M-w)**2+(L-p)**2),E*c+k*f+z*l<0&&(u=!0)),c=E,f=k,l=z,m=h,w=M,p=L}if(!d||!u&&y<=I3*d&&i[3]<=dc*1.6*y)continue;r++;let _=Math.min(1,q3*d/y),x=0,g=0,v=0;for(let b=0;b<4;b++){let S=s+b*6,E=(e[S+3]-e[S])*x+(e[S+4]-e[S+1])*g+(e[S+5]-e[S+2])*v<0?-1:1,k=E*.5*_*(b===3&&i[3]>dc*y?dc*y/i[3]:1);for(let z=0;z<3;z++){let h=(e[S+z]+e[S+z+3])/2,M=k*(e[S+z+3]-e[S+z]);e[S+z]=Math.round(h-M),e[S+z+3]=Math.round(h+M)}x=e[S+3]-e[S],g=e[S+4]-e[S+1],v=e[S+5]-e[S+2]}}return r}async function gp(e,t,o,n){let r=new Uint32Array(e.count+1),i=new Uint16Array(e.count),a=0;for(let s=0;s<e.count;s++){s&&!(s&16383)&&await n();let d=e.getX(s);r[s+1]=r[s]+d,i[s]=Math.round(t.getX(s)*65535),(!o||i[s]<32768||i[s]===65535)&&(a+=d)}return{fileStart:r,bph:i,capacity:a}}async function yp(e,t,o,n,r=!1){let i=e.position,a=e.color,s=e._height4;if(Object.keys(e).length!==3||!i?.normalized||!a?.normalized||!s?.normalized||i.itemSize!==3||a.itemSize!==3||s.itemSize!==4||i.data?.stride!==4||a.data?.stride!==4||i.offset||a.offset||s.isInterleavedBufferAttribute||i.count!==a.count||i.count!==s.count||!(i.array instanceof Int16Array&&a.array instanceof Uint8Array&&s.array instanceof Uint8Array))return null;let d=i.array,y=a.array,u=s.array,c=t.length-1,f=t[c],l=r||f===i.count,m=l?d:new Int16Array(3*f),w=l?y:new Uint8Array(4*f);function p(_,x){let g=3*t[_],v=4*t[_];for(let b=_;b<x;b++){let S=4*t[b+1];for(let E=4*o[b];v<S;E+=4)m[g++]=d[E],m[g++]=d[E+1],m[g++]=d[E+2],w[v++]=y[E],w[v++]=y[E+1],w[v++]=y[E+2],w[v++]=u[E]}}for(let _=0;_<c;_+=8192)_&&await n(),p(_,Math.min(_+8192,c));return{position:new be(m.subarray(0,3*f),3,!0),paint(_,x,g){let v=new ef(w.subarray(4*x,4*g),4);_.setAttribute("color",new la(v,3,0,!0)),_.setAttribute("_height4",new la(v,1,3,!0))}}}var G3=2.823529411764706,U3=2,V3=130,pc=e=>(e=Math.imul(e^e>>>15,739982445),e=Math.imul(e^e>>>12,695872825),((e^e>>>15)>>>0)/4294967296);function wp(e,t,o=0,n=65536){let{nb:r,cnt:i,pat:a,root:s,phase:d,pos:y,hf:u,col:c}=e,f=new Uint32Array(r+1),l=new Map,m=new Map;for(let b=0;b<r;b++)f[b+1]=f[b]+i[b];let w=b=>a[b]*16+i[b],p=(b,S)=>(b+512)*1024+S+512,_=b=>[s[b*3]*1,s[b*3+2]*.68];for(let b=0;b<r;b++)if(d[b]<t){let[S,E]=_(b),k=p(Math.floor(S/256),Math.floor(E/256)),z=l.get(k);z||l.set(k,z=[]),z.push(b),z=m.get(w(b)),z||m.set(w(b),z=[]),z.push(b)}let x=new Float32Array(r);for(let b=0;b<r;b++)if(d[b]<t){let S=255;for(let E=f[b];E<f[b+1];E++)S=Math.min(S,u[E*4]);x[b]=S*G3}let g=(b,S,E)=>{let k=s[b*3+1]*.033,z=Math.floor(S/256),h=Math.floor(E/256),M=0,L=0;for(let A=z-1;A<=z+1;A++)for(let R=h-1;R<=h+1;R++)for(let T of l.get(p(A,R))||[]){if(x[T]>600)continue;let W=s[T*3]*1-S,H=s[T*3+2]*.68-E,D=1/(W*W+H*H+900);M+=D*(s[T*3+1]*.033-x[T]),L+=D}return L?k-M/L:0},v=0;for(let b=0;b<r;b++){if(d[b]<t||d[b]>=n)continue;let[S,E]=_(b),k=pc(o+b),z=pc(o+b+1540483477),h=k*6.283185307179586,M=380+380*z,L=S+M*Math.cos(h),A=E+M*Math.sin(h),R=w(b),T=-1,W=1/0,H=Math.floor(L/256),D=Math.floor(A/256),I=g(b,S,E);if(I>V3)continue;for(let U=0;U<=3&&(U-1)*256<W;U++)for(let $=H-U;$<=H+U;$++)for(let re=D-U;re<=D+U;re++)if(Math.max(Math.abs($-H),Math.abs(re-D))===U)for(let le of l.get(p($,re))||[]){if(w(le)!==R)continue;let Q=Math.hypot(s[le*3]*1-L,s[le*3+2]*.68-A)+U3*Math.abs(x[le]-I);Q<W&&(W=Q,T=le)}if(T<0){let U=m.get(R);if(!U)continue;T=U[Math.floor(z*U.length)]}let P=(pc(o+b+461845907)-.5)*.9,G=Math.cos(P),B=Math.sin(P),N=f[b]*4,C=f[T]*4,O=i[b]*4;for(let U=0;U<O;U+=4){let $=y[C+U],re=y[C+U+2];y[N+U]=Math.round(G*$+B*re),y[N+U+1]=y[C+U+1],y[N+U+2]=Math.round(G*re-B*$),u[N+U]=u[C+U],c[N+U]=c[C+U],c[N+U+1]=c[C+U+1],c[N+U+2]=c[C+U+2]}v++}return v}var gc="ISOLA_meadow_codec",$3=843271497,vc=11,cs=1<<vc,bp=1<<23,fs=64,xc=fs+88,j3=0,K3=1,X3=11,Y3=12,Z3=13,Q3=14,J3=24,Mp=32,kp=Mp+128,zp=kp+64,Lp=zp+48,Sp=Lp+8;var _p=e=>e>>>1^-(e&1),e5=255/720,Tp=8192,hs=32768,t5=e=>{let t=Math.imul(e^e>>>16^1013904242,73244475);return t=Math.imul(t^t>>>15,739982445),t^=t>>>14,(t>>>8)%65535};function us(e,t,o){e[t]=o-.5,e[t+1]=o+.5}function ds(e,t,o,n){return Math.round((o-(e[t]+e[t+1])*.5)*n)}function ms(e,t,o,n,r){let i=ds(e,t,o,r),a=o-.5-i*n,s=o+.5-i*n,d=a>e[t]?a:e[t],y=s<e[t+1]?s:e[t+1];return d<y?(e[t]=d,e[t+1]=y,!0):(e[t]=a,e[t+1]=s,!1)}var o5=(e,t)=>e>>t&1&&e>>t+1===0;function hc(e,t,o,n,r,i,a){let s=new Float64Array(2),d=!1;for(let y=0;y<o;y++){if(o5(a,y))continue;if(!d){us(s,0,e[(t+y)*4+n]),d=!0;continue}let u=e[(t+y)*4+n],c=ds(s,0,u,i),f=Math.round(c*r+s[0]),l=Math.round(c*r+s[1]);if(u!==f&&(u!==l||l===f)||!ms(s,0,u,r,i))return 0}return 1}function n5(e,t,o){let n=255;for(let i=0;i<o;i++)e[(t+i)*4]<n&&(n=e[(t+i)*4]);let r=0;for(let i=0;i<o;i++)e[(t+i)*4]===n&&(r|=1<<i);return r}function r5(e,t,o,n){let{nb:r,cnt:i,pat:a,root:s}=o,d=0,y=0,u=0;for(let f=0;f<r;f++){if(n.upTo&&o.phase[f]>=n.upTo)continue;let l=i[f]=e.res(j3,8,i[f]);a[f]=e.res(K3+(l<9?l:9),0,a[f]),d=s[f*3]=e.res(X3,d,s[f*3]),y=s[f*3+1]=e.res(Y3,y,s[f*3+1]),u=s[f*3+2]=e.res(Z3,u,s[f*3+2])}let c=new Uint32Array(r+1);for(let f=0;f<r;f++)c[f+1]=c[f]+i[f];Ep(e,o,n,c,!0),t&&Ep(t,o,n,c,!1)}function Ep(e,t,o,n,r){let{nb:i,cnt:a,pat:s,phase:d,pos:y,hf:u,col:c}=t,f=e.enc,l=o.w,m=o.cw,w=o.cs,p=[o.step[0],o.step[2],o.step[1]],_=p.map(h=>1/h),x=new Float64Array(24),g=new Float64Array(32),v=new Float64Array(6),b=new Float64Array(3),S=[];for(let h of Object.keys(l)){let M=new Float64Array(256);l[h].forEach((L,A)=>{L&&L.forEach((R,T)=>R.forEach((W,H)=>{M[(A*4+T)*8+H]=W}))}),S[h]=M}let E=128,k=128,z=128;for(let h=0;h<i;h++){if(d[h]<Tp!==r)continue;let M=n[h],L=a[h],A=s[h],R=A===0&&L===8?0:1,T=S[A],W=m[A],H=e.res(Q3+(L<9?L:9),3,f?n5(u,M,L):0),D=e.res(J3+R,5,f?hc(y,M,L,0,p[0],_[0],H)|hc(y,M,L,1,p[1],_[1],H)<<1|hc(y,M,L,2,p[2],_[2],H)<<2:0),I=0,P=0,G=0,B=!1;for(let O=0;O<L;O++){let U=(M+O)*4,$=H>>O&1,re=$&&H>>O+1===0,le=Mp+(R*8+(O<7?O:7))*8;if(re)y[U]=e.res(le+6,-I,y[U]),y[U+2]=e.res(le+6,-G,y[U+2]),y[U+1]=e.res(le+6,-P,y[U+1]);else{if(O===0)b[0]=0,b[1]=0,b[2]=0;else if(T){let J=x[0],he=x[1],X=x[2],ee=O*32;for(let Y=1;Y<O;Y++){let Z=g[Y*4],ce=g[Y*4+1],pe=g[Y*4+2],ge=T[ee+Y-1],me=T[ee+8+Y-1];J+=ge*Z-me*pe,X+=ge*pe+me*Z,he+=T[ee+16+Y-1]*ce+T[ee+24+Y-1]*g[Y*4+3]}b[0]=J,b[1]=he,b[2]=X}else b[0]=x[(O-1)*3],b[1]=x[(O-1)*3+1],b[2]=x[(O-1)*3+2];for(let J=0;J<3;J++){let he=U+J;if(B&&D>>J&1){let X=p[J],ee=e.res(le+3+J,ds(v,J*2,b[J],_[J]),f?ds(v,J*2,y[he],_[J]):0),Y=ee*X+v[J*2],Z=ee*X+v[J*2+1],ce=Math.round(Y),pe=Math.round(Z);if(ce===pe)y[he]=ce;else{let ge=(ce+.5-Y)/(Z-Y),me=ge<0?0:ge>=1?7:Math.floor(ge*8);y[he]=ce+e.res(Lp+me,0,y[he]-ce)}}else y[he]=e.res(le+J,Math.round(b[J]),y[he])}}let Q=y[U],oe=y[U+1],te=y[U+2];if(x[O*3]=Q,x[O*3+1]=oe,x[O*3+2]=te,O){let J=Q-x[0],he=te-x[2];g[O*4]=J,g[O*4+1]=oe-x[1],g[O*4+2]=he,g[O*4+3]=Math.sqrt(J*J+he*he)}$&&(I+=Q,P+=oe,G+=te),!re&&(B?(D&1&&ms(v,0,Q,p[0],_[0]),D&2&&ms(v,2,oe,p[1],_[1]),D&4&&ms(v,4,te,p[2],_[2])):(us(v,0,Q),us(v,2,oe),us(v,4,te),B=!0))}let N=-1;for(let O=0;O<L;O++){let U=(M+O)*4,$=H>>O&1,re=kp+(R*8+(O<7?O:7))*4,le;if($&&N>=0)le=e.res(re,N,u[U]);else{let Q=-1,oe=-1;for(let J=O-1;J>=0;J--){let he=u[(M+J)*4];if(he>0&&he<255){Q=J;break}oe<0&&(oe=J)}let te=Q>=0?1:2;if(Q<0&&(Q=oe),Q>=0){let J=Math.round(u[(M+Q)*4]+e5*(x[O*3+1]-x[Q*3+1]));J=J<0?0:J>255?255:J,le=e.res(re+te,J,u[U])}else le=e.res(re+3,0,u[U])}u[U]=le,$&&N<0&&(N=le)}let C=M*4;for(let O=0;O<L;O++){let U=(M+O)*4,$=R*8+(O<7?O:7),re=zp+$*3,le=W&&W[O],Q,oe,te;if(O===0)Q=k,oe=E,te=z;else if(le){let Z=c[C],ce=c[C+1],pe=c[C+2],ge=le[0],me=le[1],j=le[2];oe=Z+ge[O-1],Q=ce+me[O-1],te=pe+j[O-1];for(let ne=1;ne<O;ne++){let se=C+ne*4;oe+=ge[ne-1]*(c[se]-Z),Q+=me[ne-1]*(c[se+1]-ce),te+=j[ne-1]*(c[se+2]-pe)}}else oe=c[U-4],Q=c[U-3],te=c[U-2];let J=e.res(re+1,Math.round(Q),c[U+1]),he=J-Q,X=w[$],ee=e.res(re,Math.round(oe+X[0]*he),c[U]),Y=e.res(re+2,Math.round(te+X[1]*he),c[U+2]);c[U]=ee,c[U+1]=J,c[U+2]=Y,O===0&&(E=ee,k=J,z=Y)}}}function Rp(e){let t=0,o=()=>{let a=0,s=0,d;do d=e[t++],a+=(d&127)*2**s,s+=7;while(d&128);return a},n=new Uint32Array(Sp*xc),r=new Uint8Array(Sp*cs),i=o();for(let a=0;a<i;a++){let s=o(),d=o(),y=0,u=0;for(let c=0;c<d;c++){y+=o();let f=o();n[s*xc+y]=f|u<<16,r.fill(y,s*cs+u,s*cs+u+f),u+=f}}return{fc:n,lut:r}}var ps=class{constructor(t,o,n){this.enc=!1,this.fc=t.fc,this.lut=t.lut,this.buf=o,this.p=4,this.x=(o[0]|o[1]<<8|o[2]<<16|o[3]<<24)>>>0,this.bits=n,this.bp=0,this.acc=0,this.nacc=0}raw(t){for(;this.nacc<t;)this.acc|=(this.bits[this.bp++]|0)<<this.nacc,this.nacc+=8;let o=this.acc&(1<<t)-1;return this.acc>>>=t,this.nacc-=t,o}res(t,o){let n=this.x,r=n&cs-1,i=this.lut[t<<vc|r],a=this.fc[t*xc+i];if(n=(a&65535)*(n>>>vc)+r-(a>>>16),n<bp){let y=this.buf;do n=(n<<8|y[this.p++])>>>0;while(n<bp)}if(this.x=n,i<fs)return o+_p(i);let s=i-fs,d=s>>2;return o+_p(((4|s&3)<<d|this.raw(d))+fs-4)}};function Ap(e){let t=e instanceof Uint8Array?e:new Uint8Array(e),o=new DataView(t.buffer,t.byteOffset,t.byteLength);if(o.getUint32(0,!0)!==$3)throw new Error("meadow codec: not a packed meadow (or an older one)");let n=o.getUint32(4,!0),r=JSON.parse(new TextDecoder().decode(t.subarray(8,8+n)));return r.body=8+n,r}function a5(e,t){return{nb:e,nv:t,cnt:new Uint8Array(e),pat:new Uint8Array(e),root:new Int16Array(e*3),phase:new Uint16Array(e),pos:new Int16Array(t*4),hf:new Uint8Array(t*4),col:new Uint8Array(t*4)}}function Dp(e,t,o,n,r,i=!1){let a=a5(o.nb,o.nv);for(let s=0;s<o.nb;s++)a.phase[s]=t5(o.b0+s);return r5(new ps(e,n.rans,n.bits),r?new ps(e,r.rans,r.bits):null,a,t),i&&!r&&wp(a,Tp,o.b0,i===!0?65536:i),i5(a)}var Bp={position:[4,2,"v"],height:[4,1,"v"],color:[4,1,"v"],root:[4,2,"b"],phase:[2,2,"b"],count:[4,1,"b"],pattern:[4,1,"b"]};function i5(e){let{nb:t}=e,o=new Int16Array(t*4),n=new Uint16Array(t*2),r=new Uint8Array(t*4),i=new Uint8Array(t*4);for(let a=0;a<t;a++)o[a*4]=e.root[a*3],o[a*4+1]=e.root[a*3+1],o[a*4+2]=e.root[a*3+2],n[a*2]=e.phase[a],r[a*4]=e.cnt[a],i[a*4]=e.pat[a];return{position:e.pos.buffer,height:e.hf.buffer,color:e.col.buffer,root:o.buffer,phase:n.buffer,count:r.buffer,pattern:i.buffer}}function yc(e,t,o,n){let r=t instanceof Uint8Array?t:new Uint8Array(t),i=e.body+e.tablesLength+n.a,a={rans:r.subarray(i,i+n.aRans),bits:r.subarray(i+n.aRans,i+n.aRans+n.aBits)},s=null;if(o){let d=o instanceof Uint8Array?o:new Uint8Array(o);s={rans:d.subarray(n.b,n.b+n.bRans),bits:d.subarray(n.b+n.bRans,n.b+n.bRans+n.bBits)}}return{a,b:s}}function wc(e,t){return(t instanceof Uint8Array?t:new Uint8Array(t)).subarray(e.body,e.body+e.tablesLength)}async function Hp({o:e,mat:t,name:o,table:n,meshes:r,homeInverse:i,groundY:a,ground:s,footprint:d,half:y,maxWidth:u,knobs:c,rootQuant:f,windify:l,breathe:m,expanded:w}){let p=e.geometry,_=n.geometry||n.children[0]?.geometry,x=p.userData||{};bt({type:"stage",stage:"expanding"});let g=x.patterns||[],v={root:_.attributes.position,col:_.attributes.color||null,ph:_.attributes._phase,cnt:_.attributes._count,pat:_.attributes._pattern},b=!!p.attributes.color,S=v.root.count,E=p.attributes.position.count,k=performance.now();n.updateWorldMatrix(!0,!1);let z=(n.geometry?n:n.children[0]).matrixWorld,h=new K,M=Uint16Array.from({length:S},(j,ne)=>v.pat.getX(ne)),L=g.map(j=>j.join()===Di),A=g.map(j=>j.length/3),R=g.map(j=>j.join()===Di?y?z1:k1:j),T=y1(p,e.scale,i,s,d),W=y,{fileStart:H,bph:D,capacity:I}=await gp(v.cnt,v.ph,W,m),P=new Int16Array(I*4),G=b?null:new Uint8Array(I*3),B=new Uint16Array(I),N=0,C=g.map(j=>mp(Math.max(...j)+1,j,Di)),O=[],U=[],$=new Uint32Array(S+1),re=new Float32Array(S*3);for(let j=0;j<S;j++){(j&16383)===0&&j&&await m({type:"stage",stage:"expanding",frac:.6*j/S});let ne=Math.round(v.root.getX(j)*32767),se=Math.round(v.root.getY(j)*32767),we=Math.round(v.root.getZ(j)*32767);h.set(ne,se,we).divideScalar(32767).applyMatrix4(z),re[j*3]=h.x,re[j*3+1]=h.y,re[j*3+2]=h.z;let ye=H[j+1]-H[j],Ne=D[j];if($[j]=N,D[j]=Ne===65535?0:Ne,W&&D[j]>=hs)continue;let Te=T(h.x,h.y,h.z,H[j],ye,D[j]/65535),Se=Te?ye:W?0:ye&1;if(!Se)continue;let Ee=Te?g1(h.x,h.y,h.z,i,a,p.attributes.position,H[j],e.scale):0;Te&&!C[M[j]]&&(Ee-=pp(p.attributes.position,H[j],ye,h.y+Ee-a(h.x,h.z),e.scale.y)),Te&&C[M[j]]&&(O.push(N),U.push(ye),dp(p.attributes.position,H[j],ye,h.y,a(h.x,h.z),e.scale)),Te&&(Ee-=hp(p.attributes.position,H[j],ye,h.y+Ee-a(h.x,h.z),e.scale.y));let Re=se+Math.round(Ee*(32767/z.elements[5])),Ve=up(Te,ye===8&&L[M[j]]);for(let Ue=0;Ue<Se;Ue++){let Ye=(N+Ue)*4;P[Ye]=ne,P[Ye+1]=Re,P[Ye+2]=we,P[Ye+3]=Ve,B[N+Ue]=Ne}if(G){let Ue=Math.round(v.col.getX(j)*255),Ye=Math.round(v.col.getY(j)*255),Vt=Math.round(v.col.getZ(j)*255);for(let ut=0;ut<Se;ut++)G[(N+ut)*3]=Ue,G[(N+ut)*3+1]=Ye,G[(N+ut)*3+2]=Vt}N+=Se}$[S]=N,H[S]!==E&&console.warn("meadow repack: vertex count mismatch",H[S],E);let le=j=>$[j+1]>$[j]&&P[$[j]*4+3]!==0;{let j=new K,ne=new Bt,se=new K;z.decompose(j,ne,se),Math.abs(ne.w)<.9999&&console.warn("meadow repack: the table node is rotated; roots will be off"),f.c.value.copy(j),f.h.value.copy(se)}p.attributes._height&&!p.attributes._height4&&(p.setAttribute("_height4",p.attributes._height),p.deleteAttribute("_height"));let Q={},oe=j=>{let ne=j.isInterleavedBufferAttribute?j.data.array:j.array,se=j.itemSize,we=j.isInterleavedBufferAttribute?j.data.stride:se,ye=j.isInterleavedBufferAttribute?j.offset:0,Ne=new ne.constructor(N*se);for(let Te=0;Te<S;Te++){let Se=$[Te+1]-$[Te];if(!Se)continue;let Ee=$[Te]*se,Re=H[Te]*we+ye;for(let Ve=0;Ve<Se;Ve++,Ee+=se,Re+=we)for(let Ue=0;Ue<se;Ue++)Ne[Ee+Ue]=ne[Re+Ue]}return new be(Ne,se,j.normalized)},te=await yp(p.attributes,$,H,m,!W);if(te){Q.position=te.position,vp(te.position.array,O,U);for(let j=0;j<S;j+=32768)xp(te.position.array,P,$[j],$[Math.min(S,j+32768)]),await m()}else for(let[j,ne]of Object.entries(p.attributes))Q[j]=N<E?oe(ne):ne;W&&await m(),Q._root3q=new be(P.subarray(0,N*4),4,!0),Q._phase=new be(B.subarray(0,N),1,!0),G&&(Q.color=new be(G.subarray(0,N*3),3,!0));let J=(j,ne,se)=>j.isInterleavedBufferAttribute?new la(j.data,j.itemSize,j.offset+ne*j.data.stride,j.normalized):new be(j.array.subarray(ne*j.itemSize,se*j.itemSize),j.itemSize,j.normalized),he=_.userData||{},X=sp(Q,$,e.scale,z,u,c),ee=he.bladeChunks&&he.bladeChunks.length?he.bladeChunks:[{bladeStart:0,bladeCount:S}],Y=(j,ne)=>h.set(j[ne],j[ne+1],j[ne+2]).divideScalar(32767).applyMatrix4(z).toArray().map(Math.fround),Z=(j,ne,se)=>{if(!j.runs)return ce(ne,se);let we=Math.ceil(j.bladeCount/4),ye=j.runs.slice(Math.floor((ne-j.bladeStart)/we),Math.ceil((se-j.bladeStart)/we)),Ne=ye.map(Se=>Y(Se,0)),Te=ye.map(Se=>Y(Se,3));return{min:[0,1,2].map(Se=>Math.min(...Ne.map(Ee=>Ee[Se]))),max:[0,1,2].map(Se=>Math.max(...Te.map(Ee=>Ee[Se])))}};function ce(j,ne){let se=1/0,we=1/0,ye=1/0,Ne=-1/0,Te=-1/0,Se=-1/0;for(let Ee=j*3;Ee<ne*3;Ee+=3){let Re=re[Ee],Ve=re[Ee+1],Ue=re[Ee+2];se=Math.min(se,Re),we=Math.min(we,Ve),ye=Math.min(ye,Ue),Ne=Math.max(Ne,Re),Te=Math.max(Te,Ve),Se=Math.max(Se,Ue)}return{min:[se,we,ye],max:[Ne,Te,Se]}}let pe=[];for(let j=0;j<ee.length;j++){let ne=ee[j],se=ne.bladeStart+ne.bladeCount,{min:we,max:ye}=Z(ne,ne.bladeStart,se),Ne=ne.max?[0,1,2].map(Re=>Math.max(ne.max[Re]-ye[Re],we[Re]-ne.min[Re],0)):[1,1,1],Te=Math.ceil(ne.bladeCount/4),Se=W?$:H,Ee=ne.bladeStart;for(;Ee<se;){let Re=Ee,Ve=0;for(;Re<se&&Re-Ee<Te;){let ie=Se[Re+1]-Se[Re];if(Ve+ie>65535)break;Ve+=ie,Re++}Re===Ee&&(Re=Ee+1);let Ue=1048576,Ye=X(Ee,Re),{tileOf:Vt}=Ye,ut=new Float64Array(Re-Ee),Wt=0,$t=0,Ho=0;for(let ie=Ee;ie<Re;ie++)le(ie)&&(ut[Wt++]=(Vt[ie-Ee]*65536+D[ie])*Ue+(ie-Ee),$t+=A[M[ie]]||0,Ho+=R[M[ie]]?.length||0);ut.subarray(0,Wt).sort();let Fn=new Uint16Array($t*3+Ho),In=new Float32Array(Wt),bn=new Uint32Array(Wt),Xo=new Uint32Array(Wt),aa=$t*3,oi=$[Ee],nl=$[Re],ni=0,F=0,q=aa;Ye.first=new Uint32Array(Ye.groups[0].length+1).fill(Wt),delete Ye.tileOf;for(let ie=0;ie<Wt;ie++){let ze=Ee+ut[ie]%Ue,We=D[ze];for(;F<=Vt[ze-Ee];)Ye.first[F++]=ie;let Ze=g[M[ze]],Lt=$[ze]-oi;for(let tt=0;tt<Ze.length;tt++)Fn[ni++]=Lt+Ze[tt];In[ie]=Math.fround(We/65535),bn[ie]=ni;let Dt=R[M[ze]];for(let tt=0;tt<Dt.length;tt++)Fn[q++]=Lt+Dt[tt];Xo[ie]=q}let{min:V,max:fe}=Z(ne,Ee,Re);for(let ie=0;ie<3;ie++)V[ie]-=Ne[ie],fe[ie]+=Ne[ie];pe.push({vA:oi,vB:nl,index:Fn,min:V,max:fe,lodR1:In,lodEnd:bn,slimEnd:Xo,whole:aa,cells:Ye}),Ee=Re}await m({type:"stage",stage:"expanding",frac:.6+.4*(j+1)/ee.length})}n.removeFromParent(),_.dispose(),w(),console.info(`meadow repack: ${S} blades, ${N+" of "+E+(W?" verts (phone: half the blades)":" verts")}, ${g.length} patterns, ${pe.length} sub-chunks (uint16) expanded in ${(performance.now()-k).toFixed(0)} ms`),e.updateWorldMatrix(!0,!1);let ge=new K;e.matrixWorld.decompose(new K,new Bt,ge),t.vertexColors=!0,t.needsUpdate=!0,l(t,"blade",!0,ge.toArray(),!0,!0,!0);let me=[];pe.forEach((j,ne)=>{let se=new je;for(let[Ne,Te]of Object.entries(Q))se.setAttribute(Ne,J(Te,j.vA,j.vB));te&&te.paint(se,j.vA,j.vB),se.setIndex(new be(j.index,1)),j.index=null;let we=new Qe;we.min.set(...j.min).divide(e.scale),we.max.set(...j.max).divide(e.scale),se.boundingBox=we,se.boundingSphere=we.getBoundingSphere(new go),se.userData=p.userData;let ye;ne===0?(ye=e,e.geometry=se):(ye=new De(se,e.material),ye.name=e.name+"_c"+ne,ye.userData=e.userData,ye.castShadow=e.castShadow,ye.receiveShadow=e.receiveShadow,e.parent.add(ye),ye.position.copy(e.position),ye.quaternion.copy(e.quaternion),ye.scale.copy(e.scale),r.push(ye)),me.push(ye),tn.push({mesh:ye,c:j})}),p.dispose(),console.info(`blades: ${me.length} frustum-culled sub-chunks`),e.userData.keepPainted=!0,e.userData.shadowRole={material:o,cast:!1,receive:!0,response:"meadow"}}var Pa=-3.52,Np=.812,vs=.28,s5=.015,{abs:l5,floor:Wp,max:c5,min:Op,round:Pp}=Math;function f5(e){let t=Mt.x[0]+.12,o=Mt.x[1]-.12,n=Op(Pa-Mt.z[0],Mt.z[1]-Pa)-.12,r=Pp((o-t)/vs),i=Pp((n-.06)/vs),a=new K,s=[],d=[],y=[0,1].map(()=>new Float32Array((r+1)*(i+1)).fill(1/0));for(let[u,c]of e)for(let f=0;f<u.count;f++){a.fromBufferAttribute(u,f).applyMatrix4(c);let l=l5(a.z-Pa),m=Wp((a.x-t)/vs),w=Wp((l-.06)/vs),p=a.y+Np*l,_=y[a.z>Pa?1:0];for(let x of[m,m+1])for(let g of[w,w+1])x>=0&&x<=r&&g>=0&&g<=i&&(_[g*(r+1)+x]=Op(_[g*(r+1)+x],p))}return y.forEach((u,c)=>{let f=s.length/3,l=0;for(let m of u)m<1/0&&(l=c5(l,m));if(l)for(let m=0;m<=i;m++)for(let w=0;w<=r;w++){let p=u[m*(r+1)+w],_=.06+(n-.06)*m/i;if(s.push(t+(o-t)*w/r,(p<1/0?p:l-.25)-Np*_-s5,Pa+(c?_:-_)),w&&m){let x=f+m*(r+1)+w;d.push(x,x-1,x-r-1,x-1,x-r-2,x-r-1)}}}),{pos:s,index:d}}function Cp(e,t,o){let n=new Le().copy(o.matrixWorld).invert(),r=[];e.traverse(y=>{let u=y.material?.name,c=y.isMesh&&y.geometry.attributes.position;c&&(u===t.materials.roofPaint1||u===t.materials.roofPaint2)&&(c.array||c.data?.array)&&(y.updateWorldMatrix(!0,!1),r.push([c,n.clone().multiply(y.matrixWorld)]))});let{pos:i,index:a}=f5(r);if(!a.length)return null;let s=new je;s.setAttribute("position",new mt(i,3)),s.setAttribute("normal",new mt(i.map((y,u)=>u%3===1?1:0),3)),s.setIndex(a);let d=new De(s,new Xt({color:3809557,side:it}));return d.name="The boards under the tiles",d.userData.houseWarp=d.userData.keepPainted=!0,o.add(d),d}var u5=({planes:e},{min:t,max:o})=>!!e&&e.every(({normal:{x:n,y:r,z:i},constant:a})=>n*(n>0?t.x:o.x)+r*(r>0?t.y:o.y)+i*(i>0?t.z:o.z)+a>=1e-6),bc=128,Gp=2400,Fp=2;function m5(e,t=Gp){let o=e.geometry,n=o?.attributes.position,r=e.material;return!!(e.isMesh&&!e.isSkinnedMesh&&!e.isInstancedMesh&&!e.isBatchedMesh&&!o.isInstancedBufferGeometry&&e.frustumCulled&&!Array.isArray(r)&&!o.groups.length&&!o.morphAttributes.position&&!o.userData.dynamic&&!e.userData.dynamic&&n&&!n.isGLBufferAttribute&&(n.isInterleavedBufferAttribute?n.data.array:n.array)&&(!o.index||o.index.array)&&(o.index?o.index.count:n.count)>=t*3)}var d5=new Le;function Ip(e,t,o,n=e.geometry.attributes.position,r=null){let i=(r?d5.multiplyMatrices(r,e.matrixWorld):e.matrixWorld).elements,a=t?t.length:n.count,s=n.isInterleavedBufferAttribute?n.data.array:n.array,d=n.isInterleavedBufferAttribute?n.data.stride:n.itemSize,y=n.offset||0,u=n.normalized?s instanceof Int16Array?1/32767:s instanceof Uint16Array?1/65535:s instanceof Int8Array?1/127:1/255:1,c=[];for(let f=0;f<a;f+=bc*3){let l=new Qe,{min:m,max:w}=l;for(let p=f,_=Math.min(a,f+bc*3);p<_;p++){let x=(t?t[p]:p)*d+y,g=s[x]*u,v=s[x+1]*u,b=s[x+2]*u,S=i[0]*g+i[4]*v+i[8]*b+i[12],E=i[1]*g+i[5]*v+i[9]*b+i[13],k=i[2]*g+i[6]*v+i[10]*b+i[14];S<m.x&&(m.x=S),S>w.x&&(w.x=S),E<m.y&&(m.y=E),E>w.y&&(w.y=E),k<m.z&&(m.z=k),k>w.z&&(w.z=k)}c.push(l.expandByScalar(o))}return c}function Up(){let e=[],t=new WeakSet,o=[],n={};function r(c,f=.02,l=!1){if(t.has(c)||!m5(c,l||c.userData.houseWarp?1:Gp))return null;t.add(c),c.updateWorldMatrix(!0,!1);let m=c.geometry,w=new Map,p=c.matrixWorld.clone(),_=l?.isMatrix4?o.find(g=>g.equals(l))||o[o.push(l.clone())-1]:null;for(let g of new Set([m.index,c.userData.lod?.near,c.userData.lod?.far,...(c.userData.lod?.fine||[]).map(v=>v.index)])){if(g===void 0||g&&!g.array)continue;let v=Ip(c,g?g.array:null,f,void 0,_),b=new Qe;for(let S of v)b.union(S),_&&(S.room=!0,S.slack=Math.max(0,f-.02));w.set(g||n,{boxes:v,all:b,bytes:g?g.array.BYTES_PER_ELEMENT:1,count:g?g.count:m.attributes.position.count})}let x={mesh:c,g:m,at:p,levels:w,runs:[],stray:f,indoors:!!l,frame:_,house:!!c.userData.houseWarp,own:c.onBeforeRender!==wr.prototype.onBeforeRender&&!c.userData.early,most:Math.max(...[...w.values()].map(g=>g.boxes.length))};return e.push(x),x}function i(c,f=null){let l=e.find(_=>_.mesh===c),m=c.userData.lod,w=c.geometry.attributes.position;if(!l||!m||!l.at.equals(c.matrixWorld))return;let p=f?{array:f,itemSize:3,count:f.length/3}:w;if(p.isInterleavedBufferAttribute?p.data.array:p.array){for(let _ of[m.near,m.far,...(m.fine||[]).map(x=>x.index)])if(_?.array&&!l.levels.has(_)){let x=Ip(c,_.array,l.stray,p,l.frame),g=new Qe;for(let v of x)g.union(v),l.frame&&(v.room=!0,v.slack=Math.max(0,l.stray-.02));l.levels.set(_,{boxes:x,all:g,bytes:_.array.BYTES_PER_ELEMENT,count:_.count}),x.length>l.most&&(l.most=x.length,l.runs.length=0)}}}function a(c,f,{whole:l,ranges:m,boxes:w,levels:p},_){let x=e.find(b=>b.mesh===c);if(!x||!x.frame||x.own||!x.levels.has(c.geometry.index))return!1;let g=[],v=new Qe;for(let b=0;b<w.length;b+=6){let S=new Qe;S.min.fromArray(w,b),S.max.fromArray(w,b+3),S.expandByScalar(x.stray),S.room=!0,S.slack=Math.max(0,x.stray-.02),g.push(S),v.union(S)}return x.levels.set(f,{boxes:g,all:v,bytes:f.array.BYTES_PER_ELEMENT,count:l,ranges:m,levels:p,errors:_}),g.length>x.most&&(x.most=g.length,x.runs.length=0),c.geometry.setIndex(f),c.geometry.setDrawRange(0,l),!0}let s={starts:new Int32Array(1),counts:new Int32Array(1),count:0,drawn:0};function d(c,f,l,m,w=null,p=0){let{mesh:_,g:x,at:g}=c,v=_.geometry===x?c.levels.get(x.index||n):null;if(!v||!_.frustumCulled||!g.equals(_.matrixWorld))return null;let{count:b}=v,S=c.runs[f]||={starts:new Int32Array(c.most),counts:new Int32Array(c.most),count:0,drawn:0},E=Math.max(0,x.drawRange.start),k=Math.min(b,E+x.drawRange.count),z=w?w.grain:0;return p&&S.sight===p&&S.level===v&&S.block===m&&S.grain===z&&S.from===E&&S.upto===k?S.said:(S.sight=p,S.level=v,S.block=m,S.grain=z,S.from=E,S.upto=k,S.said=y(c,v,S,l,m,w,E,k))}function y(c,f,l,m,w,p,_,x){let{boxes:g,bytes:v}=f;if(l.count=l.drawn=0,!m.intersectsBox(f.all))return l;let b=u5(m,f.all);if(w?.apart?.(f.all)&&(w=null),c.own)return g.some(h=>(b||m.intersectsBox(h))&&!(w&&w.hides(h)))?null:s;if(f.ranges){let{ranges:h,levels:M,errors:L}=f,A=0,R=-1;for(let T=0;T<g.length;T++){let W=g[T];if(!(b||m.intersectsBox(W))||w&&w.hides(W))continue;let H=0;if(p){let P=Math.max(W.min.x-p.x,0,p.x-W.max.x),G=Math.max(W.min.y-p.y,0,p.y-W.max.y),B=Math.max(W.min.z-p.z,0,p.z-W.max.z),N=Math.sqrt(P*P+G*G+B*B)*p.grain;for(;H<L.length&&L[H]<=N;)H++}let D=h[(T*M+H)*2],I=h[(T*M+H)*2+1];I&&(D===R?l.counts[A-1]+=I:(l.starts[A]=D*v,l.counts[A++]=I),R=D+I,l.drawn+=I)}return l.count=A,l}let S=bc*3,E=0,k=-Fp-2,z=0;for(let h=Math.floor(_/S),M=Math.min(g.length,Math.ceil(x/S));h<M;h++){if(!(b||m.intersectsBox(g[h]))||w&&w.hides(g[h]))continue;let L=Math.max(_,h*S),A=Math.min(x,(h+1)*S);E&&h-k<=Fp+1?l.counts[E-1]+=A-z:(l.starts[E]=L*v,l.counts[E++]=A-L),k=h,z=A}l.count=E;for(let h=0;h<E;h++)l.drawn+=l.counts[h];return l}return{add:r,boxesNow:c=>e.find(l=>l.mesh===c&&!l.frame)?.levels.get(c.geometry.index||n)?.boxes||null,has:c=>e.some(f=>f.mesh===c),levelsOf:i,graded:a,pass:d,bodies:e}}var qp={path_shale:.3,"The log store":.05,"The garden tools":.05,"The boat gear":.05,path_grass:1,wall_grass:1,front_border:1};function Ca(e,t){if(!e.isMesh)return 0;if(e.name.startsWith("seedheads_")||e.name.startsWith("reedbed_"))return 1;if(qp[e.name])return qp[e.name];let o=e.material?.name||"";return e.userData.houseWarp?.22:o===t.materials.pier||o==="WEB_island_mat"?.15:e.name.includes(t.substrings.bench)?.06:0}var{PI:Bn,abs:Vp,asin:$p,atan2:jp,cos:p5,floor:Kp,hypot:Xp,max:ir,min:Kr,sin:h5,tan:Yp}=Math,Sc=.5*Bn/180,_c=.4,v5=.3,Zp=3200,Qp=-.4,Jp=.3;function eh(e){let{N:t,x0:o,z0:n,cw:r,ch:i,h:a}=e,s=new Float32Array(t*t).fill(-9);for(let u=0;u<t-1;u++)for(let c=0;c<t-1;c++){let f=u*t+c;s[f]=Kr(a[f],a[f+1],a[f+t],a[f+t+1])}let d=o+t*r,y=n+t*i;return function(c,f){let l=c.matrixWorld.elements,m=c.projectionMatrixInverse.elements,w=l[12],p=l[13],_=l[14],x=jp(-l[10],-l[8]),g=0,v=0,b=-Bn/2,S=Bn/2;if(!(p>1))return!0;for(let L=0;L<16;L++){let A=L%4/2-1,R=[A,1,-A,-1][L>>2],T=[-1,A,1,-A][L>>2],W=m[0]*R+m[8]*1+m[12],H=m[5]*T+m[9]*1+m[13],D=l[0]*W+l[4]*H-l[8],I=l[1]*W+l[5]*H-l[9],P=l[2]*W+l[6]*H-l[10],G=$p(I/Xp(D,I,P));if(Vp(G)>1.35)return!0;let B=jp(P,D)-x;B>Bn&&(B-=2*Bn),B<-Bn&&(B+=2*Bn),g=Kr(g,B),v=ir(v,B),b=ir(b,G),S=Kr(S,G)}if(Vp($p(-l[9]))>1.2||v-g>Bn)return!0;if(S=ir(S-.06,-1.5),b+=.06,g-=Sc,v+=Sc,S>=0)return!1;let E=ir(0,(p-Jp)/Yp(-S)-_c),k=b<-.002?Kr(Zp,(p-Qp)/Yp(-b)):Zp,z=-1,h=0,M=0;for(let L=x+g;;L+=Sc){let A=p5(L),R=h5(L),T=E;for(;T<k;T+=_c){let H=w+A*T,D=_+R*T;if(H<o||D<n||H>=d||D>=y||!(s[ir(0,Kp((D-n)/i-.5))*t+ir(0,Kp((H-o)/r-.5))]>v5))break}let W=T<k?ir(.1,T-_c):k;if(z>=0&&(W<k||z<k)){if(!f)return!0;let H=Kr(W,z);for(let D of[Qp,Jp])for(let I of[H,k])for(let[P,G]of[[A,R],[h,M]]){if(!f.through(w+P*I,D,_+G*I))return!0;let B=Kr(1,2*c.near/Xp(I,D-p));if(f.through(w+P*I*B,p+(D-p)*B,_+G*I*B))return!0}}if(z=W,h=A,M=R,L>x+v)return!1}}}var{abs:xs,atan2:gs,ceil:nh,cos:Ec,floor:Fa,max:Xr,min:th,PI:Mc,sin:kc,sqrt:rh}=Math,ys=(e,t)=>rh(e*e+t*t),no=300,Yr=.5,x5=84,Hn=nh(x5/Yr),g5=.06,y5=.1,zc=.06,oh=.2,w5=0;function ah(e,t=.02){let{N:o,x0:n,z0:r,cw:i,ch:a,h:s}=e,d=new Float32Array(no*Hn),y=new Float32Array(no),u=NaN,c=0,f=0,l=0,m=2*Mc/no,w=0,p=!0,_=0,x=new Float64Array(o*o).fill(-9);for(let M=0;M<o-1;M++)for(let L=0;L<o-1;L++){let A=M*o+L;x[A]=th(s[A],s[A+1],s[A+o],s[A+o+1])}let g=new Float64Array(Hn),v=new Float64Array(Hn),b=new Int32Array(no);function S(M){b[M]=_;let L=o-1,A=t+g5,R=Ec(l+M*m),T=kc(l+M*m),W=-1/0,H=p,D=0;for(let I=0,P=M*Hn;I<Hn;I++,P++){let G=g[I],B=Fa((u+R*G-n)/i-.5),N=Fa((f+T*G-r)/a-.5),C=B<0||N<0||B>=L||N>=L?-9:x[N*o+B];if(C<A)W=-1/0,H=!1;else{let O=(C-y5-c)/v[I];O>W&&(W=O),H&&(D=v[I])}d[P]=W}y[M]=D}function E(M){if(!(M.y<t-.2))return!1;if(xs(M.x-u)+xs(M.y-c)+xs(M.z-f)<zc)return!0;u=M.x,c=M.y,f=M.z,_=++w5;let L=n+o*i,A=r+o*a;if(w=Fa(ys(Xr(n-u,0,u-L),Xr(r-f,0,f-A))/Yr)*Yr,p=w<4,l=-Mc,m=2*Mc/no,!p){let R=gs((r+A)/2-f,(n+L)/2-u),T=Ec(R),W=kc(R),H=0;for(let D of[n-u,L-u])for(let I of[r-f,A-f])H=Xr(H,xs(gs(T*I-W*D,T*D+W*I)));l=R-H,m=2*H/(no-1)}for(let R=0;R<Hn;R++)g[R]=w+(R+.5)*Yr,v[R]=w+(R+1)*Yr;return!0}function k(M){return M.bank>>1!==_&&(M.bank=_*2+(h(M)?1:0)),(M.bank&1)===1}let z={hides(M){return M.rim>>1!==_&&(M.rim=_*2+(h(M,oh)?1:0)),(M.rim&1)===1}};function h({min:M,max:L},A=0){let R=Xr(M.x-u,0,u-L.x),T=Xr(M.z-f,0,f-L.z),W=ys(R,T)-zc,H=Fa((W-w)/Yr)-2;if(H<0||H>=Hn)return!1;let D=(M.x+L.x)/2-u,I=(M.z+L.z)/2-f,P=gs(I,D),G=ys(L.x-M.x,L.z-M.z)/2,B=ys(D,I);if(B<2*G)return!1;let N=G/rh(B*B-G*G),C=B+G,O=t-c,U=th(C,C*O/(O+Xr(0,M.y-oh-t))+1.5),$=(L.y+A-c+zc)/W,re=p?P-l:gs(kc(P-l-m*no/2),Ec(P-l-m*no/2))+m*no/2,le=Fa((re-N)/m)-1,Q=nh((re+N)/m)+1;if(!p&&(le<0||Q>=no))return!1;for(let oe=le;oe<=Q;oe++){let te=(oe%no+no)%no;if(b[te]!==_&&S(te),!(d[te*Hn+H]>$)||y[te]&&U>y[te]-1)return!1}return!0}return{from:E,hides:k,things:z}}var b5=.07,ih=.05,S5=.14,_5=.05,E5=.05,sh={x:-9,z:-3,r:13,up:.15},lh={x:29.5,z:-3.1,r:19,up:.08},Lc={x:6.5,z:16.5,r:7},Tc={x:42.45,z:-12.6,r:7},ch=(e,t,o)=>Math.exp(-((e-o.x)**2+(t-o.z)**2)/(o.r*o.r));function Rc(e,t){let o=_5+E5*M5(e*.35,t*.35)+sh.up*ch(e,t,sh)+lh.up*ch(e,t,lh),n=Math.hypot(e-Lc.x,t-Lc.z)/Lc.r,r=Math.hypot(e-Tc.x,t-Tc.z)/Tc.r;return o*Math.min(1,Math.max(0,(n-.55)/.45))*Math.min(1,Math.max(0,(r-.55)/.45))}var ws=(e,t)=>{let o=Math.sin(e*12.9898+t*78.233)*43758.5453;return o-Math.floor(o)};function M5(e,t){let o=Math.floor(e),n=Math.floor(t),r=e-o,i=t-n,a=ws(o,n),s=ws(o+1,n),d=ws(o,n+1),y=ws(o+1,n+1),u=r*r*(3-2*r),c=i*i*(3-2*i);return a+(s-a)*u+(d-a)*c+(a-s-d+y)*u*c}function k5({N:e,x0:t,z0:o,cw:n,ch:r,h:i},a){let s=(p,_)=>i[Math.min(e-1,Math.max(0,_))*e+Math.min(e-1,Math.max(0,p))],d=(p,_)=>{let x=(p-t)/n-.5,g=(_-o)/r-.5,v=Math.floor(x),b=Math.floor(g),S=x-v,E=g-b;return(s(v,b)*(1-S)+s(v+1,b)*S)*(1-E)+(s(v,b+1)*(1-S)+s(v+1,b+1)*S)*E},y=[],u=[],c=a+.004,f=(p,_,x)=>{let g=d(p+.35,_)-d(p-.35,_),v=d(p,_+.35)-d(p,_-.35),b=Math.hypot(g,v)||1;g/=b,v/=b;let S=Rc(p,_),E=-g,k=-v,z=S5*Math.min(1,S/.08),h=x?p-E*z:p+E*ih,M=x?_-k*z:_+k*ih,L=x?a+S-.012:a-b5;y.push(h,L,M),u.push(x,S)},l=(p,_,x,g)=>{if(Rc(p,_)<.004&&Rc(x,g)<.004)return;let v=[[p,_,0],[x,g,0],[x,g,1],[p,_,0],[x,g,1],[p,_,1]],b=(p+x)/2,S=(_+g)/2,E=d(b+.3,S)-d(b-.3,S),k=d(b,S+.3)-d(b,S-.3),z=(x-p)*k-(g-_)*E;for(let[h,M,L]of z>0?v:[v[0],v[2],v[1],v[3],v[5],v[4]])f(h,M,L)},m=(p,_,x,g,v,b)=>{let S=(c-x)/(b-x);return[p+(g-p)*S,_+(v-_)*S]};for(let p=0;p<e-1;p++)for(let _=0;_<e-1;_++){let x=t+(_+.5)*n,g=o+(p+.5)*r,v=[s(_,p),s(_+1,p),s(_+1,p+1),s(_,p+1)],b=[[x,g],[x+n,g],[x+n,g+r],[x,g+r]],S=v[0]>c|(v[1]>c)<<1|(v[2]>c)<<2|(v[3]>c)<<3;if(S===0||S===15)continue;let E=[];for(let k=0;k<4;k++){let z=(k+1)%4;v[k]>c!=v[z]>c&&E.push(m(b[k][0],b[k][1],v[k],b[z][0],b[z][1],v[z]))}E.length===2?l(E[0][0],E[0][1],E[1][0],E[1][1]):E.length===4&&(l(E[0][0],E[0][1],E[1][0],E[1][1]),l(E[2][0],E[2][1],E[3][0],E[3][1]))}let w=new je;return w.setAttribute("position",new mt(y,3)),w.setAttribute("lip",new mt(u,2)),w.computeBoundingSphere(),w}var z5=`attribute vec2 lip; varying vec2 vLip; varying vec3 vLipAt;
`,L5=`vLip = lip; vLipAt = (modelMatrix * vec4(transformed, 1.)).xyz;
`,T5=e=>`
  { float s_ = ${e.toFixed(3)}; vec2 w_ = vLipAt.xz;
    float n1 = lipNoise(w_*1.3), n2 = lipNoise(w_*5.1 + 7.), tuft = lipNoise(w_*23. + 3.);
    float y_ = vLipAt.y - s_, top_ = vLip.x;
    vec3 earth = mix(vec3(.200,.185,.088), vec3(.250,.225,.110), n1) * (.94 + .12*n2);
    vec3 grass = mix(vec3(.180,.270,.070), vec3(.225,.315,.085), n2);

    vec3 c = mix(earth, grass, smoothstep(.0, .22, top_ - (.52 + .30*tuft)));

    c *= mix(.80, 1., smoothstep(.0, .03 + .015*n2, y_));
    diffuseColor.rgb = c; }
`,R5=`float lipHash(vec2 p){ return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); }
float lipNoise(vec2 p){ vec2 i = floor(p), f = fract(p), u = f*f*(3. - 2.*f); return mix(mix(lipHash(i), lipHash(i + vec2(1., 0.)), u.x), mix(lipHash(i + vec2(0., 1.)), lipHash(i + 1.), u.x), u.y); }
`;function fh(e,t,o){let n=new Xt({color:16777215,side:it});o&&(n.defines={SHADE_AT_POINTS:1}),n.onBeforeCompile=i=>{let a=L5,s=T5(t);o&&(Object.assign(i.uniforms,{uShMatrix:o.matrix,uShMap:o.map,uShNear:o.near,uShSize:o.size,uShOn:o.on,uShLite:o.lite}),i.vertexShader=`uniform mat4 uShMatrix;
`+An+i.vertexShader,a+=`{ vec4 s_ = uShMatrix * vec4(vLipAt + vec3(0., .03, 0.), 1.); vShade = pointShade(s_.xyz / s_.w); }
`,s=s.replace("diffuseColor.rgb = c; }","diffuseColor.rgb = c * mix(vec3(.56, .60, .70), vec3(1.), vShade); }"),i.fragmentShader=`varying float vShade;
`+i.fragmentShader),i.vertexShader=z5+i.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
`+a),i.fragmentShader=`varying vec2 vLip; varying vec3 vLipAt;
`+R5+i.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
`+s)},n.customProgramCacheKey=()=>"the shore lip"+(o?", shaded":"");let r=new De(k5(e,t),n);return r.name="the shore lip",r.frustumCulled=!0,r.matrixAutoUpdate=!1,r.updateMatrix(),r}function A5(e,t){let o=e.index.array,n=o.length/3,r=new Float32Array(n);for(let u=0;u<n;u++)r[u]=t(o[u*3]);let i=4096,a=new Uint32Array(i+1),s=u=>Math.min(i-1,Math.max(0,u*i|0));for(let u=0;u<n;u++)a[s(r[u])+1]++;for(let u=0;u<i;u++)a[u+1]+=a[u];let d=new(e.attributes.position.count>65535?Uint32Array:Uint16Array)(o.length),y=new Float32Array(n);for(let u=0;u<n;u++){let c=a[s(r[u])]++;d[c*3]=o[u*3],d[c*3+1]=o[u*3+1],d[c*3+2]=o[u*3+2],y[c]=r[u]}return e.setIndex(new be(d,1)),y}var D5=(e,t)=>{let o=0,n=e.length;for(;o<n;){let r=o+n>>1;e[r]>t?n=r:o=r+1}return o*3},Ia=(e,t,o)=>{let n=Math.min(Math.max((o-e)/(t-e),0),1);return n*n*(3-2*n)};function uh({keep:e=.76,mirrorKeep:t=.76,scale:o=1,mirrorScale:n=1,far:r=null}){let i={uLeafKeep:{value:e},uLeafScale:{value:o}},a=null,s=null,d=e,y=o,u=null,c=0,f=null;function l(p,_,x=!1,g=null){f=g;let v=p.geometry.index.count;if(u=x?om(p.geometry,_,e):null,s=u?null:A5(p.geometry,_),a=p,m(d,y),u){let b=null,S=p.geometry;p.onBeforeShadow=()=>{b={...S.drawRange},Wl(S,u,d,1,!0)},p.onAfterShadow=()=>{b&&S.setDrawRange(b.start,b.count),b=null}}console.info(`leaf cards: ${v/3} triangles sorted by seed; the main pass draws ${(p.geometry.drawRange.count/v*100).toFixed(0)} %`)}function m(p,_,x=!1){i.uLeafKeep.value=p,i.uLeafScale.value=_,u?Wl(a.geometry,u,p,c,x):a&&a.geometry.setDrawRange(0,D5(s,p))}function w(p,_=0){if(c=r?Ia(10,17,p)+Ia(18,30,p):Ia(Math.max(10,.017*_),Math.max(18,.034*_),p)+Ia(Math.max(28,.049*_),Math.max(52,.096*_),p),y=o*(1+.15*Math.min(c,1)+.33*Math.max(c-1,0)),r){let x=Ia(r.from,r.to,p);d=e+(r.keep-e)*x,y=Math.min(y,1.5)*(1+((r.scale||1)-1)*x)}return d}return{uniforms:i,attach:l,update:w,main:()=>{m(d,y),f&&(f.mesh.visible=f.on,f.on&&a.geometry.setDrawRange(0,0))},mirror:()=>{f&&(f.mesh.visible=!1),m(Math.min(t,d*(t/e)),r?y:n,!0)},keep:e}}var mh=!1;function pn(e,t=!0){t&&!mh&&(mh=!0,bt({type:"error",message:e}));let o=document.getElementById("loading");o||(o=document.createElement("div"),o.id="loading",document.body.appendChild(o)),o.style.opacity=1,o.classList.add("failed"),o.textContent=e+" ";let n=document.createElement("button");n.textContent="Try again",n.style.font="inherit",n.style.marginLeft="8px",n.addEventListener("click",()=>location.reload()),o.appendChild(n)}function dh(){let e=document.getElementById("loading");return!!e&&e.isConnected&&e.style.opacity!=="0"}function ph(e,t=()=>!1){addEventListener("error",()=>{dh()&&pn("The island could not load.")}),addEventListener("unhandledrejection",()=>{dh()&&pn("The island could not load.")}),e.domElement.addEventListener("webglcontextlost",o=>{o.preventDefault(),pn("The graphics context was lost.",!t())}),e.domElement.addEventListener("webglcontextrestored",()=>{location.reload()})}function hh(e,t=6e3){let o=document.createElement("div");o.textContent=e,Object.assign(o.style,{position:"fixed",left:"50%",bottom:"18px",transform:"translateX(-50%)",color:"#efe9dc",font:"12px ui-monospace, Menlo, monospace",opacity:"0.85",pointerEvents:"none",textShadow:"0 1px 3px rgba(20,20,40,.7)",transition:"opacity .6s"}),document.body.appendChild(o),setTimeout(()=>{o.style.opacity="0",setTimeout(()=>o.remove(),700)},t)}function vh(e,{phone:t,still:o,off:n,plain:r,ktx2Code:i,withTextures:a,decodeWorkers:s,room:d,letGo:y}){let u=t?2132760:2160296,c,f=!1;e.prefetch=()=>{if(f||o||!window.caches||document.hidden||navigator.connection?.saveData)return;f=!0;let l=S1(t);t&&i().catch(()=>{}),c=caches.open("isola-world").then(async m=>{if(await m.match(l))return null;let w=await fetch(l,{priority:"low"});if(!w.ok)return null;let p=0,x=await(w.body&&typeof TransformStream=="function"?new Response(w.body.pipeThrough(new TransformStream({transform(g,v){p+=g.byteLength,e.state==="loading"&&(e.progress=Math.max(e.progress||0,.55*Math.min(p/u,1))),v.enqueue(g)}}))):w).blob();return x.size!==u?null:(m.put(l,new Response(x)).catch(()=>{}),x)}).catch(()=>null),c.then(()=>setTimeout(()=>{c=null},15e3))},e.load=async()=>{if(e.state!=="idle"||n)return;e.state="loading",e.t0=performance.now();let l=e.T={};e.progress=0;let m=c;c=null;let w,p=r;try{w=s();let _=import("./interior-H2ZDLV5Z.js");_.catch(()=>{}),t&&(p=await a());let{loadInterior:x}=await _;await x({...d(),approaching:m,loader:p,phone:t,marks:l,onProgress:g=>{e.T===l&&e.state==="loading"&&(e.progress=Math.max(e.progress,g))}}),e.state="ready",window.INTERIOR_READY=!0,console.info(`house: in ${Math.round(performance.now()-e.t0)} ms`),e.pending&&(Oo().show("100%",null),window.HOUSE_WALK.enter())}catch(_){e.state="failed",Oo().hide(),console.error("the house failed to load",_)}finally{e.pending&&(e.pending=!1,y()),w?.(),p!==r&&p.ktx2Loader.dispose()}}}var bs=8,Ac=6,N5=1.8,W5=14,O5=.36,xh=2.8,P5=.4;function gh({groundY:e,every:t=P5,radius:o=.7,fade:n=xh}){let r=Array.from({length:bs},()=>new et(0,0,-1e4,0)),i={uPart:{value:r},uPartNow:{value:0},uPartOn:{value:1},uPartBox:{value:new et(1,1,-1,-1)}},a=Array.from({length:Ac},()=>({v:new et,who:null,on:!1,age:9,from:0,force:0}));i.uBirdMark={value:a.map(_=>_.v)},i.uBirdMarkBox={value:new et(1e9,1e9,-1e9,-1e9)};let s=-1e9,d=NaN,y=NaN,u=NaN,c=!1;function f(_){if(c)for(let x of a)x.on&&x.who===_&&(x.on=!1,x.age=0,x.from=x.v.z)}function l(_,x,g,v,b=1){if(Math.hypot(x-d,g-y)>W5){f(_);return}let S=null,E=null;for(let z of a)z.who===_&&z.v.z>0&&Math.hypot(z.v.x-x,z.v.y-g)<.3*v&&(!S||z.on)&&(S=z),!z.on&&(!E||z.v.z<E.v.z)&&(E=z);if(S?.on)return;f(_);let k=S||E;k&&(k!==S&&k.v.set(x,g,0,v),k.who=_,k.on=c=!0,k.age=0,k.force=b)}function m(_){let x=i.uBirdMarkBox.value;if(x.set(1e9,1e9,-1e9,-1e9),!!c){c=!1;for(let g of a){g.age+=_;let v=g.v;if(g.on)v.z+=(g.force*(1+.35*Math.exp(-g.age/.15))-v.z)*(1-Math.exp(-_/.065));else{let b=Math.min(1,g.age/N5);v.z=g.from*(1-b*b*(3-2*b))}if(v.z<.002&&!g.on){v.z=0;continue}c=!0,x.x=Math.min(x.x,v.x-v.w),x.y=Math.min(x.y,v.y-v.w),x.z=Math.max(x.z,v.x+v.w),x.w=Math.max(x.w,v.y+v.w)}}}let w=()=>{for(let _ of r)_.set(0,0,-1e4,0);s=-1e9};function p(_,x){i.uPartNow.value=x;let g=Math.min(.1,Math.max(0,x-u))||0;if(u=x,Math.hypot(_.x-d,_.z-y)>2.5&&w(),d=_.x,y=_.z,m(g),_.y-e(_.x,_.z)>2.6)r[0].w=0;else{if(x-s>t&&r[0].w>0&&Math.hypot(_.x-r[1].x,_.z-r[1].y)>.05){for(let b=bs-1;b>1;b--)r[b].copy(r[b-1]);r[1].set(_.x,_.z,x,1),s=x}r[0].set(_.x,_.z,x,1)}let v=i.uPartBox.value;v.set(1e9,1e9,-1e9,-1e9);for(let b of r)b.w>0&&x-b.z<n&&(v.x=Math.min(v.x,b.x-o),v.y=Math.min(v.y,b.y-o),v.z=Math.max(v.z,b.x+o),v.w=Math.max(v.w,b.y+o))}return{uniforms:i,update:p,clear:w,tread:l,lift:f,marks:a,on:i.uPartOn}}var Ss=(e=.7,t=xh)=>`
uniform vec4 uPart[${bs}]; uniform float uPartNow, uPartOn; uniform vec4 uPartBox, uBirdMark[${Ac}], uBirdMarkBox;
vec2 walkerPush(vec2 xz) {
  if (uPartOn < .5 || any(lessThan(xz, uPartBox.xy)) || any(greaterThan(xz, uPartBox.zw))) return vec2(0.);
  vec2 push = vec2(0.); float best = 0.;
  for (int i = 0; i < ${bs-1}; i++) {
    vec4 a = uPart[i], b = uPart[i + 1];
    if (a.w < .5) continue;
    if (b.w < .5) b = a;
    vec2 ab = b.xy - a.xy; float t = clamp(dot(xz - a.xy, ab) / max(dot(ab, ab), 1e-6), 0., 1.);
    vec2 d = xz - (a.xy + ab * t); float r = length(d);
    float w = (1. - smoothstep(.12, ${e.toFixed(2)}, r)) * (1. - smoothstep(0., ${t.toFixed(2)}, uPartNow - mix(a.z, b.z, t)));
    if (w > best) { best = w; push = (r > 1e-4 ? d / r : vec2(0.)) * w * ${O5.toFixed(2)}; }
  }
  return push;
}
vec2 partPush(vec2 xz) {
  vec2 push = walkerPush(xz);
  if (uPartOn < .5 || any(lessThan(xz, uBirdMarkBox.xy)) || any(greaterThan(xz, uBirdMarkBox.zw))) return push;
  for (int i = 0; i < ${Ac}; i++) { vec4 m = uBirdMark[i]; vec2 d = xz - m.xy; float r = length(d); if (m.z > 0. && r < m.w) push += d / max(r, .004) * m.z * (1. - smoothstep(.22 * m.w, m.w, r)); }
  return push * min(1., 1.25 / max(length(push), 1e-4));
}
`;var yh=3,xt=1,Bc={desk:4,phone:4.4},Sh={desk:1.45,phone:1.18},Hc=(e,t="desk")=>Math.pow(Bc[t]/Math.max(e,Bc[t]),Sh[t]),Dc=26,C5={desk:[[2.4,6],[3.8,5],[6,4],[9,4],[13,3],[18,3],[26,2]],phone:[[2.5,5],[4.4,4],[5.8,3],[7.6,3],[10.5,2],[16,2],[25,2]]},Nc={desk:2600,phone:1650},sr=32,wh=8192,ro={desk:1200,phone:1e3,near:3.2,far:7.2},_h=.33,bh=(e,t)=>Math.ceil(ro[t]*Hc(Math.max(0,e-.12),t)/sr),F5=(e,t,o)=>Math.ceil(Math.min(t.blades,Math.ceil(Nc[o]*Hc(Math.max(0,e-.12),o)))/sr),I5=(e,t)=>{let o=Math.min(1,Math.max(0,(e-.12-ro.near)/(ro.far-ro.near)));return Math.ceil(ro[t]*Math.min(1,1.6*(1-o*o*(3-2*o)))/sr)},q5=e=>C5[e].map(([t,o],n,r)=>{let i=n?r[n-1][0]:0;return{to:t,pairs:o,from:i,blades:Math.ceil(Nc[e]*Hc(i,e))}});function Eh(e,t,o,n=320){let r=new Uint16Array(n*n*4),i=sa.toHalfFloat;for(let s=0,d=0;s<n;s++)for(let y=0;y<n;y++){let u=e.x+(y+.5)/n*e.z,c=e.y+(s+.5)/n*e.w,f=t(u,c);r[d++]=i(f),r[d++]=i(f>-.06?Math.max(-.5,Math.min(1,o(u,c))):-.5),r[d++]=i(c1(u,c)[0]),r[d++]=i(f1(u,c))}let a=new bo(r,n,n,Yo,Wo);return a.magFilter=a.minFilter=jt,a.generateMipmaps=!1,a.needsUpdate=!0,a.name="turf-map",a}var G5={x:[3.04,6.36],z:[.8,1.62]},U5={x:[.44,1.3],z:[.8,1.35]},V5=`
uniform float uMost, uReach, uPx, uFull;
uniform sampler2D uGrassTex; uniform vec2 uGrassMin, uGrassSize; uniform float uGrassLean, uGrassFlut, uWt, uWindMean; uniform vec3 uGustDir, uTurfSun;
uniform mat4 uShMatrix; attribute vec4 aSquare; varying vec3 vC; varying float vAcross;
uvec3 stir(uvec3 v){ v=v*1664525u+1013904223u; v.x+=v.y*v.z; v.y+=v.z*v.x; v.z+=v.x*v.y; v^=v>>16u; v.x+=v.y*v.z; v.y+=v.z*v.x; v.z+=v.x*v.y; return v; }
vec3 lots(ivec3 p){ return vec3(stir(uvec3(p+ivec3(40000))))*(1./4294967295.); }

void bladeAt(float t,vec2 way,float bend,vec2 blown,float wedge,out vec3 lies,out vec3 look){
  vec2 lie=way*bend*t*t+blown*t*sqrt(t); lies=vec3(lie,max(t*(1.-.10*bend*t-.24*bend*bend*t*t)*sqrt(max(1.-.42*dot(lie,lie),.05)),.04*t));
  look=vec3(mix((1.-pow(t,2.4))*mix(.46,1.,smoothstep(0.,.40,t)),1.08*(1.-t),wedge),smoothstep(.04,.64,t),t*t);
}
float pointAt(float k,float pairs){ float t=min(k/(pairs-1.),1.);
  #ifndef EASED
  t=1.-pow(1.-t,1.3);
  #endif
  return t; }

float fullOf(float pairs){
  #ifdef EASED
  return 1.;
  #else
  return pairs<2.5?1.22:pairs<3.5?1.14:pairs<4.5?1.03:1.;
  #endif
}

#ifndef MASS_CALM
#define MASS_CALM 0.
#endif
void main(){



  float next_=floor(position.z*.1), own_=position.z-10.*next_, ease_=next_>1.?fract(aSquare.w)/.99:0.; if(next_<2.)next_=own_;
  float t=mix(pointAt(position.x,own_),pointAt(position.x,next_),ease_), wedge=own_<2.5?1.:next_<2.5?ease_:0., side=position.y; int n=int(aSquare.w)+gl_VertexID/(2*int(own_)); bool low=n>=LOW_FROM; float rank=low?(float(n-LOW_FROM)+.5)/LOW_MOST:(float(n)+.5)/uMost;
  gl_Position=vec4(2.,2.,2.,1.); vC=vec3(0.); vAcross=side;

  // blades in five stand loose, and the rest belong to one of the square's ${Dc} tufts, which lie anywhere, over its edge too: a few broad and full, most small.
  ivec2 plot=ivec2(aSquare.xy); vec3 h=lots(ivec3(n,plot)), g=lots(ivec3(n,plot)+ivec3(0,911,377));
  int whose=int(g.x*g.x*${Dc}.); vec3 tuft=lots(ivec3(whose,plot)+ivec3(5003,0,0)), t2=lots(ivec3(whose,plot)+ivec3(7001,0,0));
  vec2 heart=aSquare.xy+fract(aSquare.z*1.37+(float(whose)+1.)*vec2(.7548776662,.5698402910))+.34*(t2.xy-.5), from; float wide=mix(.135,.040,sqrt(float(whose)/${Dc}.))*(.6+.8*t2.z), turn=6.2831853*g.y;
  vec2 root=aSquare.xy+fract(aSquare.z+(float(n)+1.)*vec2(.7548776662,.5698402910))+.10*(h.xy-.5);
  vec2 stand=root;
  if(g.z>.60){ stand=heart; from=wide*pow(h.x,.62)*vec2(cos(turn),sin(turn)); root=heart+from; } else { from=vec2(0.); tuft=vec3(h.y,h.z,.55*g.x+.15); }
  if(low){ root=aSquare.xy+fract(aSquare.z+(float(n-LOW_FROM)+1.)*vec2(.7548776662,.5698402910))+.04*(h.xy-.5); stand=root; from=vec2(0.); tuft=vec3(h.y,h.z,.5); }
  vec2 off=root-cameraPosition.xz; vec4 soil=texture2D(uTurf,(root-uGroundBox.xy)/uGroundBox.zw);
  float d=length(vec3(off,cameraPosition.y-soil.r)), share=pow(uFull/max(length(vec3(clamp(root,aSquare.xy,aSquare.xy+1.)-cameraPosition.xz,cameraPosition.y-soil.r)),uFull),TURF_FALL), come=low?1.6*(1.-smoothstep(LOW_NEAR,LOW_FAR,length(vec3(clamp(root,aSquare.xy,aSquare.xy+1.)-cameraPosition.xz,cameraPosition.y-soil.r))))+1e-4:share;




  if(low){ if(walkEdge(root)>-EDGE_IN)come=share; else if(d>LOW_FAR+1.5)return; }
  #ifdef EASED
  float grow=clamp((come-rank)/(.90*come),0.,1.)*(1.-smoothstep(.62,1.,d/uReach)), seen=smoothstep(0.,.56,grow);
  #else
  float grow=clamp((come-rank)/(.55*come),0.,1.)*(1.-smoothstep(mix(.55,DAY_REACH,byDay()),1.,d/uReach)), seen=smoothstep(0.,.7,grow);
  #endif
  if(grow<=0.||soil.g<=.01)return;
  float sink, slim, held=groundBladeScale(root,d,sink,slim);

  vec2 trod=footTraffic(root); float worn=dot(trod,vec2(.69,.31)), tough=.55*tuft.y+.45*h.x, over_=0., in_=worn>.002?walkEdge(root):-1.; vec2 off_=vec2(0.);

  if(worn>.004){ vec2 rise_=vec2(dot(footTraffic(root+vec2(.12,0.)),vec2(.69,.31)),dot(footTraffic(root+vec2(0.,.12)),vec2(.69,.31)))-worn; float steep=length(rise_); over_=smoothstep(.004,.030,steep); off_=rise_/max(steep,1e-4); }


  float rock_=0., nigh_=0.; vec2 away_=vec2(0.);
  if(in_>-.40){ vec2 cell_=(root-uWalkStoneBox.xy)/${Ei.toFixed(2)}-.5; for(int k_=0;k_<4;k_++){ vec2 c_=floor(cell_)+vec2(k_-2*(k_/2),k_/2)+.5; vec4 st_=texture2D(uWalkStones,c_*${Ei.toFixed(2)}/uWalkStoneBox.zw); if(st_.b>0.){ vec2 o_=root-uWalkStoneBox.xy-c_*${Ei.toFixed(2)}-(st_.rg*2.-1.)*${p1.toFixed(2)}; float r_=st_.b*${h1.toFixed(2)}, d_=length(o_); if(d_<r_+.010)return; float p_=1.-smoothstep(r_,r_+.34,d_); nigh_=max(nigh_,1.-smoothstep(r_*1.3,r_+.34,d_)); if(p_>rock_){ rock_=p_; away_=o_/max(d_,1e-4); } } } }


  float hang_=in_>-.36?smoothstep(.56,.72,gpNoise(root*.85+131.)+.10*(gpNoise(root*3.1+17.)-.5))*(1.-nigh_):0.;
  float verge_=0., step_=0.; if(in_>-.36){ verge_=vergeAt(root,in_); if(verge_>.01&&vergeBare(root,verge_)>.61-.16*h.y)return; step_=smoothstep(-.25,.015,in_+.09*(gpNoise(root*2.7+61.)-.5)); if(h.z>1.-.10*step_*step_*(1.-hang_))return; held=mix(1.,mix(.33,.92,hang_),step_)*(.80+.40*tuft.y); sink=-.022*smoothstep(.45,1.,verge_); }
  else if(worn>.002){ held=max(held,.70*(.80+.40*tuft.y)); sink=0.; }
  float rim=turfRim(root,soil.r,tuft.y); if(rim<.05)return;

  float mass=turfMass(stand,.10);
  float day_=greenSun(stand); mass=mix(mass,1.,.82*day_);

  

  float swell=soil.b, hill=sceneTurfHill(root);
  float L=(.150+.120*h.x*h.x+.02*h.y)*(.76+.46*swell)*mix(.86,1.12,hill)*(.80+.42*smoothstep(.30,.72,gpNoise(root*1.7+13.)))*held*(1.-.12*over_)*smoothstep(.0,.07,soil.g)*mix(mix(.46,1.16,tuft.x*tuft.x),1.,smoothstep(.10,.42,soil.g))*mix(.94,1.,smoothstep(.05,.36,soil.r))*mix(.86,1.06,rim*(2.-rim));

  vec2 home_=vec2(.6436*root.x-.7654*(root.y+1.),.7654*root.x+.6436*(root.y+1.)); float bank_=max(${[G5,U5].map(({x:e,z:t})=>`min(min(home_.x-(${e[0].toFixed(2)}),${e[1].toFixed(2)}-home_.x),min(${t[1].toFixed(2)}-home_.y,home_.y-${(t[0]-.4).toFixed(2)}))`)});
  L*=1.-.57*smoothstep(0.,.17,bank_+.07*(t2.y-.5));
  L*=mix(.90,1.,mass);
  L*=1.-.62*rock_*(.5+.5*rock_);

  float ramp_=in_>-.85?smoothstep(.02,-.75,in_+.16*(gpNoise(root*2.1+77.)-.5)):1.; L*=mix(.30+.12*h.y,1.,ramp_*ramp_*(3.-2.*ramp_));
  float wk_=in_>-.45?wornBand(root):0.; if(h.x>1.-.40*wk_)return; L*=1.-.50*wk_;
  if(low){ sink=0.; L=mix(.070,.120,h.x)*smoothstep(0.,.07,soil.g)*mix(.62,1.,min(held,1.))*rim*(2.-rim); }

  if(L<(1.-.55*step_)*mix(mix(.045,.022,smoothstep(.55,.95,rim)),.012,smoothstep(.06,.14,soil.r)))return;
  L=mix(L,min(L,.095+.045*h.y),step_*step_*(1.-hang_));


  vec4 foot_=projectionMatrix*viewMatrix*vec4(root.x,soil.r+sink,root.y,1.); float far_=2.6*L+.12; vec2 out2_=abs(foot_.xy)-foot_.w-far_*(1.+vec2(length(vec2(projectionMatrix[0][0],projectionMatrix[2][0])),length(vec2(projectionMatrix[1][1],projectionMatrix[2][1]))));
  if(max(out2_.x,out2_.y)>0.)return;

  float a=${u1.toFixed(3)}+.42*sin(.21*root.x+.13*root.y)+.30*sin(.37*root.y-.16*root.x+1.7)+2.6*(h.z-.5)+.9*(gpNoise(root*.9+41.)-.5); vec2 own=vec2(cos(a),sin(a)), out_=from/max(length(from),.001), way=normalize(own+.22*out_*smoothstep(.0,.05,length(from))+.001);
  float bend=.16+.44*h.y*h.y;

  if(over_>0.){ way=normalize(mix(way,off_,.30*over_)+.001); bend*=1.-.35*over_; bend+=.50*step_*h.x; way=normalize(mix(way,off_,.55*step_)+.001); }


  if(rock_>.01){ way=normalize(mix(way,away_,.85*rock_)+.001); bend=mix(bend,.85+.45*h.y,rock_); }
  if(hang_>.01&&over_>0.){ float near_=smoothstep(-.30,-.03,in_)*hang_; way=normalize(mix(way,off_,.85*near_)+.001); bend=mix(bend,.62+.38*h.y,near_); }


  float lay_=0.; if(over_>0.&&in_>-.355){ float lean_=smoothstep(-.30,-.02,in_)*(1.-hang_)*(1.-nigh_); way=normalize(mix(way,off_,.45*lean_)+.001); bend=mix(bend,.30+.26*h.y,lean_); }

  if(soil.g<.34){ vec2 e=vec2(.16,0.), free=vec2(texture2D(uTurf,(root+e.xy-uGroundBox.xy)/uGroundBox.zw).g,texture2D(uTurf,(root+e.yx-uGroundBox.xy)/uGroundBox.zw).g)-soil.g; float near_=1.-smoothstep(.12,.34,soil.g); way=normalize(mix(way,free/max(length(free),1e-4),.80*near_)+.001); }

  vec4 air=texture2D(uGrassTex,(root-uGrassMin)/uGrassSize); float speed=air.b;
  float along=dot(root,uGustDir.xy), over=dot(root,vec2(-uGustDir.y,uGustDir.x)), run=along-uGustDir.z;
  float crest=.5+.5*sin(.400*run+1.35*sin(.19*over+.6*sin(.05*run))+.8*sin(.083*over-.021*uGustDir.z+1.7)); crest*=crest*(1.5-.5*crest);
  float gust=crest*smoothstep(.45,1.05,speed/max(uWindMean*.62,.25))*smoothstep(.3,1.2,uWindMean)*min(uGrassLean*.1,1.);
  vec2 blown=air.rg*uGrassLean*(1.04+.68*h.y)*(1.+.7*gust); blown*=inversesqrt(1.+dot(blown,blown)/(.36*.36));

  float beat=uWt*(1.5+h.x)+6.2831853*h.y; blown+=(uGustDir.xy*sin(beat)+vec2(-uGustDir.y,uGustDir.x)*.25*sin(beat*.79+1.3))*min(uGrassFlut*speed,.12)*.24*(.15+1.1*gust)+partPush(root)*.62;
  blown*=min(1.,.80/max(length(blown),1e-4));
  vec3 lies, look; bladeAt(t,way,bend,blown,wedge,lies,look);
  vec3 at=vec3(root.x+L*lies.x,soil.r+sink-.014+L*lies.z,root.y+L*lies.y);

  vec2 v=off/max(length(off),.01), cross_=vec2(-v.y,v.x), flat_=vec2(-way.y,way.x); flat_*=clamp(3.*dot(flat_,cross_),-1.,1.);
  float broad=max(.0064*(.74+.52*h.z)*min(inversesqrt(share),2.3),.58*uPx*d);
  #ifdef EASED
  float full_=.55*step_;
  #else
  float full_=.10*step_;
  #endif
  #ifdef EASED
  broad*=mix(mix(1.38,1.62,smoothstep(1.8,4.6,d)),2.15,smoothstep(6.,13.,d))*mix(.62,1.,smoothstep(.07,.25,L));
  #else
  broad*=mix(1.06,1.44,smoothstep(7.,17.,d)*byDay());
  #endif
  broad*=look.x*mix(fullOf(own_),fullOf(next_),ease_);
  broad*=mix(1.,mix(mix(.18,.80,wedge),1.,smoothstep(0.,.22,t)),1.-smoothstep(3.6,6.,d));
  broad*=grow*(2.-grow)*(1.+.40*over_)*mix(.38,1.,smoothstep(.03,.17,L))*(1.+full_);

  float bare=smoothstep(-.02,.05,in_)*(1.-smoothstep(.02,.36,t)); broad*=1.-.25*bare;
  broad=max(broad,.55*uPx*d*(1.-smoothstep(.75,1.,t))*smoothstep(0.,.5,grow));
  if(low)broad*=mix(1.7,1.15,smoothstep(5.,9.,d));
  broad*=mix(low?.60:.30,1.,smoothstep(.35,1.9,d));
  broad=max(broad,.50*uPx*d*(1.-smoothstep(.80,1.,t))*smoothstep(0.,.5,grow));
  at.xz+=normalize(mix(mix(flat_,cross_,.62),vec2(-way.y,way.x),lay_)+.0001)*side*broad*(1.+.30*lay_);
  gl_Position=projectionMatrix*viewMatrix*vec4(at,1.);

  vec3 c=mix(vec3(.205,.375,.100),vec3(.330,.455,.125),.55*h.y+.45*tuft.y); c=mix(c,vec3(.52,.47,.20),step(.990,h.x)*.55*mass*mass);
  vec2 sod_=root-off_*.34*over_; c=groundPaint(sceneMeadowPigment(c,sod_),sod_); c=poolSun(c,day_);

  #ifdef EASED
  const vec3 rootDark=vec3(.53,.65,.55);
  #else
  const vec3 rootDark=vec3(.40,.54,.46);
  #endif
  vec3 body=mix(vec3(.32,.51,.46),vec3(1.22,1.34,.88),mass)*mix(vec3(.70,.80,.82),vec3(1.),smoothstep(3.,13.,d));
  c*=body*mix(vec3(1.),mix(mix(rootDark,vec3(.56,.66,.56),smoothstep(3.,9.,d)),mix(vec3(1.26,1.30,1.12),mix(vec3(1.50,1.46,1.08),vec3(1.74,1.64,1.06),1.-smoothstep(3.,9.,d)),mass),mix(smoothstep(0.,.95,t),.50+.50*smoothstep(0.,.95,t),.55*MASS_CALM*byDay()))*(1.+(.20*h.z-.10)*(1.-.65*MASS_CALM*byDay()))*mix(mix(1.,.80,t),1.,byDay()),seen); c=mix(c,vec3(.36,.285,.125),.55*bare);
  c*=mix(vec3(1.),vec3(1.42,1.22,.86),verge_*(1.-.85*byDay()))*mix(vec3(1.),vec3(1.27,1.18,.79),lay_*(.35+.65*t)*(1.-.85*byDay()));
 c=mix(c,vec3(dot(c,vec3(.3,.6,.1)))*vec3(2.3,2.05,1.60),atDusk(uHourAt)*.50*smoothstep(-.36,-.04,in_)*t);
  c*=turfSecond(stand,mass)*turfAir(stand,mass);


  vec3 sun=normalize(uTurfSun); float through=max(0.,dot(normalize(at-cameraPosition),sun));
  c*=1.+vec3(.24,.36,.10)*(1.+day_)*through*through*through*t;
  c+=vec3(.052,.074,.004)*mass*seen*smoothstep(.30,.95,t)*(1.-smoothstep(2.5,7.,d))*.6;
  c*=1.+gust*vec3(.34,.30,.18)*(.2+.8*t);
  vec4 s=uShMatrix*vec4(at,1.); float lit=pointShade(s.xyz/s.w);

  { float vk_=TURF_VIBE*byDay(), l_=dot(c,vec3(.2126,.7152,.0722)); c*=mix(vec3(1.),vec3(1.24,1.14,.62),vk_*.70*lit*mass*smoothstep(.55,1.,t));
    c=mix(c,l_*vec3(.46,.96,.92),vk_*(.10*(1.-smoothstep(.0,.35,t))+.50*(1.-lit)));
    vec2 s_=normalize(uTurfSun.xz+vec2(1e-4))*.30, q_=stand*.85+vec2(13.,7.); float k_=gpNoise(q_), face_=clamp(3.*(gpNoise(q_-s_*.85)-gpNoise(q_+s_*.85)),-1.,1.)*MASS_CALM*byDay();
    c*=mix(1.,mix(.88,1.10,smoothstep(.30,.70,k_)),MASS_CALM*byDay()); c*=mix(vec3(1.),vec3(1.16,1.14,.86),max(face_,0.)*lit); c*=mix(vec3(1.),vec3(.66,.84,.90),.60*max(-face_,0.)); }
  { float l_=dot(c,vec3(.2126,.7152,.0722)); c*=mix(vec3(1.),vec3(1.08,1.06,1.02),.55*wk_*byDay()); }
  c=campDusk(root,c);
  vC=sceneTurfSoft(c*sceneTurfLight(lit)*sceneTurfTint(lit));


  #ifdef EASED
  const float calm_=1.;
  #else
  vC*=mix(1.,mix(.70,.90,t),day_);
  float calm_=mix(.62,.70,smoothstep(8.,17.,d)*byDay());
  #endif

  vC*=mix(1.,mix(.86,1.20,t)*(1.+(.20*h.x-.10)*(1.-.65*MASS_CALM*byDay())),smoothstep(1.5,15.,d)*smoothstep(0.,.30,grow)*calm_);

  float dusk_=atDusk(uHourAt);
  #ifdef EASED
  const float up_=.55;
  #else
  const float up_=.45;
  #endif
  dusk_*=1.-.85*lay_;
  if(dusk_>.003){ float loose=clamp(duskLoose(root)+.5*(tuft.y-.5),0.,1.);
    float deep_=1.-smoothstep(.05,.24,dot(vC,vec3(.2126,.7152,.0722))); vC*=1.+up_*dusk_*seen*(.25+.65*loose+deep_*(1.5+.7*loose))*smoothstep(.10,.55,t); vC=mix(vC,vec3(.235,.285,.375)*(.60+.55*h.y),dusk_*(1.-.75*smoothstep(.10,.24,dot(vC,vec3(.2126,.7152,.0722))))*seen*max(loose,.62*deep_)*smoothstep(.30,.76,t)*step(.36,fract(h.z*9.7+g.x))*(low?0.:.84)); }

  float gone_=sunGone(uHourAt); if(gone_>.003) vC*=1.-.36*gone_*seen*smoothstep(.12,.30,dot(vC,vec3(.2126,.7152,.0722)));
}
`,$5=`
varying vec3 vC; varying float vAcross;
void main(){
  gl_FragColor=vec4(vC*(1.-.10*smoothstep(-.35,.35,-vAcross)),1.);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}
`,j5=[],_s=[],K5=(e,t)=>e.d<t.d?-1:e.d>t.d?1:0;function X5(e,t,o,n,r){for(let i=0;i<e.length;i++){let{normal:a,constant:s}=e[i];if(!(a.x*(t+(a.x>0?xt+.35:-.35))+a.y*(a.y>0?r+.35:n)+a.z*(o+(a.z>0?xt+.35:-.35))+s>0))return!1}return!0}function Y5(e,t){let o=e.image.width,n=e.image.data,r=sa.fromHalfFloat,i=l=>Math.floor((t.x+(l+.5)/o*t.z)/xt),a=l=>Math.floor((t.y+(l+.5)/o*t.w)/xt),s=i(0),d=a(0),y=i(o-1)-s+1,u=a(o-1)-d+1,c=new Float64Array(y*u).fill(1/0),f=new Float64Array(y*u).fill(-1/0);for(let l=0;l<o;l++)for(let m=0;m<o;m++){let w=(l*o+m)*4,p=r(n[w]);if(r(n[w+1])<=0||p<.05)continue;let _=(i(m)-s)*u+a(l)-d;c[_]=Math.min(c[_],p),f[_]=Math.max(f[_],p)}return{a:s,c:d,w:y,h:u,low:c,high:f}}function Z5(e,t,o,n,r){let{a:i,c:a,w:s,h:d,low:y,high:u}=n,c=o.at(-1).to,f=0,l=Math.max(i,Math.floor((e.x-c)/xt)),m=Math.min(i+s-1,Math.floor((e.x+c)/xt)),w=Math.max(a,Math.floor((e.z-c)/xt)),p=Math.min(a+d-1,Math.floor((e.z+c)/xt));for(let _=l;_<=m;_++)for(let x=w;x<=p;x++){let g=_*xt,v=x*xt,b=Math.max(g-e.x,0,e.x-g-xt),S=Math.max(v-e.z,0,e.z-v-xt);if(b*b+S*S>c*c*1.0001)continue;let E=(_-i)*d+x-a,k=y[E],z=u[E];if(z<k)continue;let h=Math.max(k-e.y,0,e.y-z),M=Math.sqrt(b*b+h*h+S*S);if(M>=c||t&&!X5(t,g,v,k,z))continue;let L=j5[f]||={x:.5,z:.5,d:.5,level:0},A=0;for(;A<o.length&&!(M<o[A].to);)A++;L.x=g,L.z=v,L.d=M,L.level=A,_s[f++]=L}_s.length=f,_s.sort(K5);for(let _=0;_<f;_++)r(_s[_]);return f}var Q5=(e,{from:t,to:o})=>{let n=Math.max(t,.4*o),r=Math.min(1,Math.max(0,(e-n)/(.99*o-n)));return r*r*(3-2*r)};function J5(e,t,o){let n=new Uint8Array(e.w*e.h),{width:r,height:i,data:a}=t?.image||{};if(!a||!o)return n;for(let s=0,d=2;s<i;s++)for(let y=0;y<r;y++,d+=4){let u=(a[d]/255-.5)*2*l1;if(u<-_h||u>.06)continue;let c=Math.floor((o.x+(y+.5)/r*o.z)/xt)-e.a,f=Math.floor((o.y+(s+.5)/i*o.w)/xt)-e.c;c>=0&&f>=0&&c<e.w&&f<e.h&&(n[c*e.h+f]=1)}return n}function Mh(e,t,o,n){t.uTurf.value=o;let r=q5(e),i=new Un,a=new Le,s=new Ot,d=new ke;i.name="fine_turf";let y=new yt({side:it,defines:{SHADE_AT_POINTS:1,LOW_FROM:wh,LOW_MOST:ro[e].toFixed(1),LOW_NEAR:ro.near.toFixed(1),LOW_FAR:ro.far.toFixed(1),EDGE_IN:_h.toFixed(2),TURF_FALL:Sh[e].toFixed(3),DAY_REACH:e==="phone"?".55":".68",...e==="phone"?{EASED:1}:{}},vertexShader:Mn+en+wi+Ss()+An+td+Ji+V5,fragmentShader:$5,uniforms:{...t,uMost:{value:Nc[e]},uReach:{value:r.at(-1).to},uFull:{value:Bc[e]},uPx:{value:.001}}});y.name="fine turf";let u=Y5(o,n),c=(v,b)=>(Math.round(v/xt)-u.a)*u.h+Math.round(b/xt)-u.c,f=J5(u,t.uTread?.value,t.uTreadFrame?.value),l=f.reduce((v,b)=>v+b,0),m=[...r,{from:0,to:ro.far,pairs:e==="phone"?2:3,blades:ro[e]}].map((v,b)=>{let S=new cf,E=b<r.length?r[b+1]:null,k=v.pairs+(E&&E.pairs<v.pairs?10*E.pairs:0),z=[],h=[],M=Math.ceil(v.blades/sr)*Math.ceil(Math.PI*((v.to/xt+1.5)**2-Math.max(0,v.from/xt-1)**2))+(b<r.length?0:l*bh(ro.far,e));for(let R=0,T=0;R<sr;R++,T+=v.pairs*2)for(let W=0;W<v.pairs;W++)z.push(W,-1,k,W,1,k),W&&(h.push(T+W*2-2,T+W*2-1,T+W*2),W<v.pairs-1&&h.push(T+W*2-1,T+W*2+1,T+W*2));S.setAttribute("position",new mt(z,3)),S.setIndex(h);let L=new tf(new Float32Array(M*4),4);L.setUsage(li),S.setAttribute("aSquare",L),S.instanceCount=0;let A=new De(S,y);return A.name="fine_turf",A.frustumCulled=A.castShadow=A.matrixAutoUpdate=!1,A.raycast=()=>{},A.renderOrder=-1,A.layers.set(yh),i.add(A),{m:A,g:S,squares:L,most:M,count:0}}),w=()=>{for(let v of m)v.m.visible=v.count>0,v.g.instanceCount=v.count,v.count&&(v.squares.clearUpdateRanges(),v.squares.addUpdateRange(0,v.count*4),v.squares.needsUpdate=!0)},p=({x:v,z:b,d:S,level:E})=>{let k=m[E],z=Math.sin(v*12.9898+b*78.233)*43758.5453,h=k.squares.array,M=.99*Q5(S,r[E]);for(let A=0,R=Math.min(F5(S,r[E],e),k.most-k.count);A<R;A++){let T=k.count++*4;h[T]=v,h[T+1]=b,h[T+2]=z-Math.floor(z),h[T+3]=A*sr+M}let L=f[c(v,b)];if(L||S<ro.far){let A=m.at(-1),R=A.squares.array,T=Math.max(S<ro.far?I5(S,e):0,L?bh(S,e):0);for(let W=0,H=Math.min(T,A.most-A.count);W<H;W++){let D=A.count++*4;R[D]=v,R[D+1]=b,R[D+2]=z-Math.floor(z),R[D+3]=wh+W*sr}}},_=new Map,x=(v,b)=>{let S=c(v,b),E=_.get(S);return E||_.set(S,E=new Qe(new K(v-.35,u.low[S]-.05,b-.35),new K(v+xt+.35,u.high[S]+.5,b+xt+.35))),E},g={group:i,levels:r,material:y,on:!0,squares:0,update(v,b){if(i.visible=g.on&&v.position.y<24,!!i.visible){v.layers.enable(yh),v.updateMatrixWorld(),s.setFromProjectionMatrix(a.multiplyMatrices(v.projectionMatrix,v.matrixWorldInverse)),b.getDrawingBufferSize(d),y.uniforms.uPx.value=2/(v.projectionMatrix.elements[5]*d.y);for(let S of m)S.count=0;g.squares=Z5(v.position,s.planes,r,u,p),w()}},cut(v){if(!v||!i.visible)return;let b=NaN,S=NaN,E=!1;g.squares=0;for(let k of m){let z=k.squares.array,h=0;b=NaN;for(let M=0;M<k.count;M++){let L=M*4;(z[L]!==b||z[L+1]!==S)&&(b=z[L],S=z[L+1],E=v.hides(x(b,S)),!E&&k!==m.at(-1)&&g.squares++),!E&&(h!==M&&z.copyWithin(h*4,L,L+4),h++)}k.count=h}w()}};return g}function eg(e){let t={},o=[];for(let[n,[r,i,a]]of Object.entries(Bp)){let s=r*i,d=a==="b",y=new Uint8Array((d?e.nb:e.nv)*s);o.push({name:n,dst:y,stride:s,blade:d}),t[n]=y.buffer}return{views:t,put(n,r){let i=e.segments[n];for(let{name:a,dst:s,stride:d,blade:y}of o)s.set(new Uint8Array(r[a]),(y?i.b0:i.v0)*d)}}}var kh=e=>e&&{rans:e.rans.slice(),bits:e.bits.slice()};async function tg(e,t,{workerUrl:o,workers:n=4,twins:r=!1}={}){let i=Ap(e),a=i.segments,s=Math.min(a.length,n),d=eg(i),y=async()=>{let f=Rp(wc(i,e));for(let[l,m]of a.entries()){await new Promise(_=>setTimeout(_,0));let{a:w,b:p}=yc(i,e,t,m);d.put(l,Dp(f,i.params,m,w,p,r))}return{header:i,views:d.views}};if(!o||s<1||typeof Worker>"u")return y();let u=[],c;try{await new Promise((f,l)=>{let m=0,w=0;c=Li(15,()=>l(new Error("the workers say nothing")));let p=_=>{if(m>=a.length)return;let x=m++,{a:g,b:v}=yc(i,e,t,a[x]),b={i:x,seg:a[x],params:i.params,twins:r,a:kh(g),b:kh(v)};_.tables||(b.tables=wc(i,e).slice(),_.tables=!0),_.postMessage(b,[b.a.rans.buffer,b.a.bits.buffer,...b.b?[b.b.rans.buffer,b.b.bits.buffer]:[],...b.tables?[b.tables.buffer]:[]])};for(let _=0;_<s;_++){let x=new Worker(o,{type:"module"});x.onmessage=({data:g})=>{if(c.heard(),g.error){l(new Error("meadow worker: "+g.error));return}try{d.put(g.i,g.views)}catch(v){l(v);return}++w===a.length?f():p(x)},x.onerror=g=>l(g.error||new Error("meadow worker: "+(g.message||"failed to start"))),u.push(x),p(x)}})}catch(f){return console.warn("meadow: decoding on the main thread ("+f.message+")"),y()}finally{c?.end();for(let f of u)f.terminate()}return{header:i,views:d.views}}var Es=class{constructor(t,o){this.name=gc,this.parser=t,this.opts=o,this.decoded=null,this.ms=0}loadBufferView(t){let o=this.parser.json.bufferViews[t].extensions?.[gc];return o?(this.decoded||(this.decoded=this.parser.getDependency("buffer",o.buffer).then(n=>{let r=performance.now();return tg(n,this.opts.rest,this.opts).then(i=>(this.ms=performance.now()-r,i))})),this.decoded.then(n=>n.views[o.stream])):null}};var Nn=e=>+(e/1048576).toFixed(1),Ms="isola-visit";function zh(e){let t=e.isInterleavedBufferAttribute?e.data:e;return t.array?t.array.BYTES_PER_ELEMENT:t.userData&&t.userData.bpe||(e.normalized?2:4)}function og(e){let t=new Set,o=0,n={};return e.traverse(r=>{if(!r.isMesh||!r.geometry)return;let i=r.geometry,a=0;for(let d of Object.values(i.attributes)){let y=d.isInterleavedBufferAttribute?d.data:d;t.has(y)||(t.add(y),a+=(d.isInterleavedBufferAttribute?y.stride*y.count:d.count*d.itemSize)*zh(d))}i.index&&!t.has(i.index)&&(t.add(i.index),a+=i.index.count*zh(i.index)),o+=a;let s=r.name.replace(/_c\d+(_c\d+)?$/,"")||r.material&&r.material.name||"?";n[s]=(n[s]||0)+a}),{bytes:o,by:n}}function ng(e,t=[]){let o=new Set,n=0,r=[],i=a=>{if(!a||!a.isTexture||a.isRenderTargetTexture||o.has(a)||!a.image)return;o.add(a);let s=a.image,d=s.width||0,y=s.height||0;if(!d||!y)return;let u=d*y*(a.isCompressedTexture?1:4)*(a.generateMipmaps||a.isCompressedTexture&&a.mipmaps&&a.mipmaps.length>1?4/3:1);n+=u,r.push({name:a.name||(s.src||"").split("/").pop().replace(/\?.*$/,"")||"unnamed",w:d,h:y,mb:Nn(u)})};e.traverse(a=>{let s=a.material?[].concat(a.material):[];for(let d of s){for(let y of["map","alphaMap","emissiveMap","normalMap","roughnessMap"])i(d[y]);if(d.uniforms)for(let y of Object.values(d.uniforms))i(y&&y.value)}});for(let a of t)i(a);return r.sort((a,s)=>s.mb-a.mb),{bytes:n,list:r}}function Lh(e){let{renderer:t,scene:o}=e,n=[],r=!1,i=null;try{let u=localStorage.getItem(Ms);(u==="loading"||u==="ready")&&(i="died while "+u),localStorage.setItem(Ms,"loading")}catch{}addEventListener("pagehide",()=>{try{localStorage.setItem(Ms,"left")}catch{}});let a=null,s=-1e9,d=(u=!0)=>{let c=performance.now();(u||!a||c-s>1e4)&&(a={geo:og(o),tex:ng(o,e.extraTextures||[])},s=c);let{geo:f,tex:l}=a,m=(e.targets?e.targets():[]).map(S=>({...S,mb:Nn(S.w*S.h*S.bpp)})),w=+m.reduce((S,E)=>S+E.mb,0).toFixed(1),p=n.slice().sort((S,E)=>S-E),_=p.length?{median:+p[p.length>>1].toFixed(1),p90:+p[Math.floor(p.length*.9)].toFixed(1),n:p.length}:null,x=performance.memory?Nn(performance.memory.usedJSHeapSize):null,g=e.load?e.load():{},v=S=>g[S]===void 0?null:Math.round(g[S]-g.t0),b=t.domElement;return{build:e.build,ua:navigator.userAgent,tier:e.tier?e.tier():null,dpr:+t.getPixelRatio().toFixed(2),canvas:[b.width,b.height],css:[innerWidth,innerHeight],geometryMB:Nn(f.bytes),geometryBy:Object.fromEntries(Object.entries(f.by).sort((S,E)=>E[1]-S[1]).slice(0,12).map(([S,E])=>[S,Nn(E)])),texturesMB:Nn(l.bytes),textures:l.list.slice(0,12),targetsMB:w,targets:m,totalMB:+(Nn(f.bytes)+Nn(l.bytes)+w+(x||0)).toFixed(0),heapMB:x,frame:_,programs:(t.info.programs||[]).length,load:{fetched:v("fetched"),parsed:v("parsed"),meadow:v("meadow"),visited:v("visited"),ready:v("ready"),meadowFetched:v("meadowFetched"),meadowReady:v("meadowReady")},ready:r,lastVisit:i}};window.STATS=()=>d(!0);let y=null;if(e.overlay){y=document.createElement("pre"),y.id="stats",y.style.cssText="position:fixed;left:calc(8px + env(safe-area-inset-left,0px));top:calc(8px + env(safe-area-inset-top,0px));z-index:50;margin:0;padding:6px 8px;font:11px/1.35 ui-monospace,Menlo,monospace;color:#f4efe3;background:rgba(20,22,36,.62);border-radius:6px;pointer-events:none;white-space:pre;",document.body.appendChild(y);let u=()=>{let c=d(!1),f=c.tier||{};y.textContent=[`${c.build}  ${f.memory?"phone tier":"desktop tier"}${f.touch?" touch":""}  dpr ${c.dpr}  ${c.canvas[0]}x${c.canvas[1]}`,`gpu  geo ${c.geometryMB} + tex ${c.texturesMB} + targets ${c.targetsMB}${c.heapMB!=null?" + heap "+c.heapMB:""} = ${c.totalMB} MB`,`frame ${c.frame?c.frame.median+" ms (p90 "+c.frame.p90+")":"-"}  programs ${c.programs}${f.applied&&f.applied.length?"  ladder "+JSON.stringify(f.applied):""}`,`load  fetch ${c.load.fetched}  parse ${c.load.parsed}  build ${c.load.visited}  ready ${c.load.ready} ms  meadow ${c.load.meadowReady} ms`,c.lastVisit?`last visit: ${c.lastVisit}`:""].filter(Boolean).join(`
`)};setInterval(u,1e3),setTimeout(u,100)}return{frame(u){u>0&&u<500&&(n.push(u),n.length>240&&n.shift())},ready(){r=!0;try{localStorage.setItem(Ms,"ready")}catch{}},snapshot:d}}var rg=.7,Rh=.7,Ah=1.3,ag=1.5,Wc=.25,ig=[2,3],sg=.1,Th=.62,lg=4;function Dh({camera:e,grid:t,eye:o=1.8,pad:n=rg}){let r={grid:t,boxes:[],lines:[],trunk:null,eye:o,pad:n,room:1,close:!1,hold:!1};function i(p){let x=p.geometry.attributes.position;p.updateWorldMatrix(!0,!1);let g=new K,v=new Qe().setFromObject(p),b={N:112,x0:v.min.x,z0:v.min.z,cw:(v.max.x-v.min.x)/112,ch:(v.max.z-v.min.z)/112,h:new Float32Array(12544).fill(-1e9)};for(let S=0;S<x.count;S++){g.fromBufferAttribute(x,S).applyMatrix4(p.matrixWorld);let E=Math.min(111,Math.max(0,Math.floor((g.x-b.x0)/b.cw))),z=Math.min(111,Math.max(0,Math.floor((g.z-b.z0)/b.ch)))*112+E;g.y>b.h[z]&&(b.h[z]=g.y)}for(let S=0;S<6;S++){let E=b.h.slice();for(let k=0;k<112;k++)for(let z=0;z<112;z++){let h=k*112+z;if(E[h]>-1e8)continue;let M=-1e9;for(let[L,A]of[[1,0],[-1,0],[0,1],[0,-1]]){let R=z+L,T=k+A;if(R<0||T<0||R>=112||T>=112)continue;let W=E[T*112+R];W>M&&(M=W)}M>-1e8&&(b.h[h]=M)}}for(let S=0;S<12544;S++)b.h[S]<-1e8&&(b.h[S]=0);r.grid=b}function a(p,_){let x=r.grid;if(!x)return 0;let g=(p-x.x0)/x.cw-.5,v=(_-x.z0)/x.ch-.5;if(g<-1||v<-1||g>x.N||v>x.N)return 0;let b=Math.min(x.N-2,Math.max(0,Math.floor(g))),S=Math.min(x.N-2,Math.max(0,Math.floor(v))),E=Math.min(1,Math.max(0,g-b)),k=Math.min(1,Math.max(0,v-S)),z=x.h,h=x.N,M=z[S*h+b]*(1-E)+z[S*h+b+1]*E,L=z[(S+1)*h+b]*(1-E)+z[(S+1)*h+b+1]*E;return M*(1-k)+L*k}let s=new K,d=new K;function y(p,_,x){p.updateWorldMatrix(!0,!1),p.geometry.computeBoundingBox();let g=new K;p.matrixWorld.decompose(new K,new Bt,g);let v=p.geometry.boundingBox.clone();v.min.x-=_/g.x,v.max.x+=_/g.x,v.min.y-=_/g.y,v.max.y+=_/g.y,v.min.z-=_/g.z,v.max.z+=_/g.z,r.boxes.push({mat:p.matrixWorld.clone(),inv:p.matrixWorld.clone().invert(),bb:v,tag:x})}function u(p,_,x=[]){p.updateWorldMatrix(!0,!1);let g=p.geometry.attributes.position,v=new K,b=[],S=0,E=0,k=-1e9;for(let H=0;H<g.count;H+=Math.max(1,Math.floor(g.count/2e3)))v.fromBufferAttribute(g,H).applyMatrix4(p.matrixWorld),b.push([v.x,v.z]),S+=v.x,E+=v.z,k=Math.max(k,v.y);S/=b.length,E/=b.length;let z=0,h=0,M=0;for(let[H,D]of b)z+=(H-S)**2,h+=(H-S)*(D-E),M+=(D-E)**2;let L=.5*Math.atan2(2*h,z-M),A=Math.cos(L),R=Math.sin(L),T=1e9,W=-1e9;for(let[H,D]of b){let I=(H-S)*A+(D-E)*R;T=Math.min(T,I),W=Math.max(W,I)}r.lines.push({ax:S+A*T,az:E+R*T,bx:S+A*W,bz:E+R*W,r:_,top:k+_,gaps:x.map(([H,D])=>(H-S)*A+(D-E)*R-T),long:W-T})}let c={r:0,slope:0,to:0};function f(p,_){let x=1e9;for(let b of p.gaps)Math.abs(b-_)<Math.abs(x)&&(x=b-_);let g=Math.abs(x),v=Math.min(1,Math.max(0,(g-sg)/Th));return c.r=p.r*v*v*(3-2*v),c.slope=p.r*6*v*(1-v)/Th,c.to=g>1e8||g<.02?0:Math.sign(x),c}function l(p,_){let x=p.dot(_);x<0&&p.addScaledVector(_,-x)}function m(p){let _=1e9;for(let g of r.boxes)_=Math.min(_,g.bb.clampPoint(s.copy(p).applyMatrix4(g.inv),s).applyMatrix4(g.mat).distanceTo(p));for(let g of r.lines){let v=g.bx-g.ax,b=g.bz-g.az,S=Math.min(1,Math.max(0,((p.x-g.ax)*v+(p.z-g.az)*b)/(v*v+b*b||1)));_=Math.min(_,Math.hypot(Math.max(0,Math.hypot(p.x-g.ax-S*v,p.z-g.az-S*b)-g.r),Math.max(0,p.y-g.top)))}let x=r.trunk;return x&&(_=Math.min(_,Math.hypot(Math.max(0,Math.hypot(p.x-x.x,p.z-x.z)-x.r),Math.max(0,p.y-x.top)))),_}function w(p,_=!1){let x=e.position;if(!_)for(let E of r.boxes){if(s.copy(x).applyMatrix4(E.inv),!E.bb.containsPoint(s))continue;let k=[s.x-E.bb.min.x,E.bb.max.x-s.x,1/0,E.bb.max.y-s.y,s.z-E.bb.min.z,E.bb.max.z-s.z],z=0;for(let h=1;h<6;h++)k[h]<k[z]&&(z=h);z===0?s.x=E.bb.min.x:z===1?s.x=E.bb.max.x:z===3?s.y=E.bb.max.y:z===4?s.z=E.bb.min.z:s.z=E.bb.max.z,x.copy(s.applyMatrix4(E.mat)),p&&(d.set(z===0?-1:z===1?1:0,z===3?1:0,z===4?-1:z===5?1:0).transformDirection(E.mat),l(p,d))}for(let E of r.lines){if(x.y>E.top)continue;let k=E.bx-E.ax,z=E.bz-E.az,h=k*k+z*z||1,M=Math.min(1,Math.max(0,((x.x-E.ax)*k+(x.z-E.az)*z)/h)),L=x.x-(E.ax+M*k),A=x.z-(E.az+M*z),R=Math.hypot(L,A),T=E.gaps?.length?f(E,M*E.long):(c.r=E.r,c.slope=c.to=0,c);if(R<T.r){let W=T.r/Math.max(R,1e-4);if(x.x=E.ax+M*k+L*W,x.z=E.az+M*z+A*W,p&&R>1e-4){let H=k/E.long*T.to,D=z/E.long*T.to,I=1/Math.hypot(1,T.slope),P=Math.min(0,p.x*L/R+p.z*A/R);l(p,d.set((L/R+H*T.slope)*I,0,(A/R+D*T.slope)*I)),p.x-=H*P*.8,p.z-=D*P*.8}}}let g=r.trunk;if(g&&x.y<g.top){let E=x.x-g.x,k=x.z-g.z,z=Math.hypot(E,k);if(z<g.r){let h=g.r/Math.max(z,1e-4);x.x=g.x+E*h,x.z=g.z+k*h,p&&z>1e-4&&l(p,d.set(E/z,0,k/z))}}if(_)return;let v=m(x);r.close=v<ig[r.close?1:0];let b=r.close?Math.min(e.near,Wc):r.was&&!r.hold?ag:e.near;r.was=r.close,b!==e.near&&(e.near=b,e.updateProjectionMatrix());let S=Math.max(0,a(x.x,x.z))+r.eye;x.y<S?(x.y=S,p&&p.y<0&&(p.y=0)):p&&p.y<0&&(p.y=Math.max(p.y,-lg*(x.y-S)))}return{COLLIDE:r,solid:m,groundY:a,registerBox:y,registerLine:u,buildGroundGrid:i,collideCamera:w}}function cg(e,t){e?.addEventListener("animationend",o=>{o.animationName==="tip-fade"&&e.classList.add("gone")}),t?.addEventListener?.("change",()=>{t.matches&&e?.classList.remove("gone")})}var fg=[[0,1],[3,1],[5,1],[7,.8],[9,.6],[11,.4],[13,.2]],ug=[...Array(8)].map((e,t)=>[Math.cos(t*Math.PI/4),Math.sin(t*Math.PI/4)]);function mg(e,t,o){let n=0;for(let[r,i]of fg){if(i<=n)break;for(let[a,s]of ug){let d=Math.min(1,Math.max(0,(e(t+r*a,o+r*s)+.1)/.25));if(n=Math.max(n,i*d*d*(3-2*d)),!r)break}}return n}function dg(){let t=0,o=0,n=!1;return(r,i,a,s)=>{if(r)return n=!0,t=o=0,a;let d=a-i;if(n&&(n=!1,t=d>0&&d<.6?d:0,o=0,t))return a-t;if(!(t>.001))return t=0,a;let y=o+6*t,u=Math.exp(-6*s),c=(t+y*s)*u;return o=(o-6*y*s)*u,t=Math.max(0,Math.min(c,d)),a-t}}function Bh({camera:e,controls:t,canvas:o,hud:n,stickEl:r,collideCamera:i,fov0:a,touchFirst:s,onHeroKey:d,groundY:y=null,locked:u=()=>!1}){let c=n,f=0,l={on:!0,vel:new K,yaw:0,pitch:0,roll:0,lookX:0,lookY:0,drag:!1,lastX:0,lastY:0,fov0:a,push:{f:0,r:0}};function m(){let D=new K;e.getWorldDirection(D),l.pitch=Math.asin(lo.clamp(D.y,-1,1)),l.yaw=Math.atan2(-D.x,-D.z),l.roll=0,l.vel.set(0,0,0),l.lookX=l.lookY=0}let w={f:0,r:0},p=!1;function _(){document.body.classList.contains("touch")||(document.body.classList.add("touch"),p=!0,c.setAttribute("aria-label","Drag to look around. Use the stick to move."),cg(document.getElementById?.("turn"),globalThis.matchMedia?.("(orientation: landscape)")))}let x=D=>{D.pointerId===l.dragId&&(l.drag=!1,document.body.classList.remove("dragging"))};o.addEventListener("pointerdown",D=>{if(!(u()||!l.on||D.button>1)&&(D.pointerType==="touch"&&_(),!l.drag)){l.drag=!0,l.dragId=D.pointerId,l.lastX=D.clientX,l.lastY=D.clientY,document.body.classList.add("dragging");try{o.setPointerCapture(D.pointerId)}catch{}}}),addEventListener("pointermove",D=>{if(u()||!l.on||!l.drag||D.pointerId!==l.dragId)return;let I=D.pointerType==="touch"?.003:.0016,P=G=>Math.max(-150,Math.min(150,G));l.lookX-=P(D.clientX-l.lastX)*I,l.lookY-=P(D.clientY-l.lastY)*I,l.lastX=D.clientX,l.lastY=D.clientY}),addEventListener("pointerup",x),addEventListener("pointercancel",x),o.addEventListener("lostpointercapture",x),o.addEventListener("contextmenu",D=>{D.preventDefault(),l.drag&&x({pointerId:l.dragId})});let g=r.querySelector(".knob"),v={id:-1,cx:0,cy:0,R:40};function b(D){let I=D.clientX-v.cx,P=D.clientY-v.cy,G=Math.hypot(I,P),B=Math.min(G/v.R,1),N=G>0?I/G:0,C=G>0?P/G:0,O=B<.12?0:(B-.12)/.88;w.r=N*O,w.f=-C*O,g.style.transform=`translate(${(N*B*v.R).toFixed(1)}px, ${(C*B*v.R).toFixed(1)}px)`}function S(D){D&&D.pointerId!==v.id||(v.id=-1,w.f=w.r=0,r.classList.remove("live"),g.style.transform="")}r.addEventListener("pointerdown",D=>{if(u()||v.id>=0)return;_();let I=r.getBoundingClientRect();v.cx=I.left+I.width/2,v.cy=I.top+I.height/2,v.id=D.pointerId,r.classList.add("live");try{r.setPointerCapture(D.pointerId)}catch{}b(D),D.preventDefault()}),r.addEventListener("pointermove",D=>{D.pointerId===v.id&&b(D)}),r.addEventListener("pointerup",S),r.addEventListener("pointercancel",S),r.addEventListener("lostpointercapture",S),s&&_();let E=dg();function k(D){if(u())return;let P=D>0&&Math.abs(l.lookX)+Math.abs(l.lookY)<1e-7&&!H()?1:1-Math.exp(-D*14),G=l.lookX*P,B=l.lookY*P;l.lookX-=G,l.lookY-=B,l.yaw+=G,l.pitch=lo.clamp(l.pitch+B,-1.25,1.25);let N=l.yaw,C=l.pitch,O=Math.cos(C);l.push.f=(M.w?1:0)-(M.s?1:0)+w.f,l.push.r=(M.d?1:0)-(M.a?1:0)+w.r;let U=l.ground,$=U&&U.update(e.position,D),re=!!($&&$.walk),le=re?A.set(-Math.sin(N),0,-Math.cos(N)):A.set(-Math.sin(N)*O,Math.sin(C),-Math.cos(N)*O),Q=R.set(Math.cos(N),0,-Math.sin(N)),oe=T.set(0,0,0);M.w&&oe.add(le),M.s&&oe.sub(le),M.d&&oe.add(Q),M.a&&oe.sub(Q),(w.f||w.r)&&oe.addScaledVector(le,w.f).addScaledVector(Q,w.r);let te=oe.lengthSq()>0,J=y?Math.max(0,y(e.position.x,e.position.z)):0,he=y?mg(y,e.position.x,e.position.z)*(1-Math.min(1,Math.max(0,(e.position.y-J-6)/14))):0,X=$?$.speed:18,ee=X+(Math.min(X,9)-X)*he;if(te){let ce=oe.length();oe.multiplyScalar(ee*Math.min(ce,1)/ce)}let Y=te?4:6;if(te&&(f+=D,f>=.65&&c.classList.add("used")),l.vel.lerp(oe,1-Math.exp(-D*Y)),!te&&l.vel.lengthSq()<1e-4&&l.vel.set(0,0,0),e.position.addScaledVector(l.vel,D),re)U.constrain(e.position,l.vel,D);else{e.position.y<1.2&&(e.position.y=1.2,l.vel.y<0&&(l.vel.y=0));let ce=e.position.x-14.5,pe=e.position.z,ge=Math.hypot(ce,pe);ge>300&&(e.position.x=14.5+ce*300/ge,e.position.z=pe*300/ge)}l.roll=0,e.rotation.set(C,N,0,"YXZ");let Z=e.position.y;U?.guiding||i(l.vel,re),e.position.y=E(re,Z,e.position.y,D),t.target.copy(e.position).addScaledVector(le,60)}let z=new Set(["w","a","s","d"]);function h(D){return D instanceof Element&&!!D.closest('input, select, textarea, [contenteditable="true"]')}addEventListener("keydown",D=>{if(u()||D.repeat||D.isComposing||D.metaKey||D.ctrlKey||D.altKey||h(D.target))return;let I=D.key.toLowerCase();if(I==="h"){l.ground?.guiding||d();return}z.has(I)&&(M[I]=!0,c.querySelector(`[data-key="${I}"]`).classList.add("held"),D.preventDefault())}),addEventListener("keyup",D=>{let I=D.key.toLowerCase();z.has(I)&&(M[I]=!1,c.querySelector(`[data-key="${I}"]`).classList.remove("held"))});let M={w:!1,a:!1,s:!1,d:!1};function L(){for(let D in M)M[D]=!1;c.querySelectorAll(".held").forEach(D=>D.classList.remove("held")),l.drag=!1,document.body.classList.remove("dragging"),l.lookX=l.lookY=0,l.vel.set(0,0,0),S()}addEventListener("blur",L),addEventListener("focusin",D=>{h(D.target)&&L()}),addEventListener("visibilitychange",()=>{document.hidden&&L()});let A=new K,R=new K,T=new K;function W(D){if(u()||!(M.w||M.a||M.s||M.d)||(e.getWorldDirection(A),A.y=0,A.lengthSq()<1e-6))return;A.normalize(),R.set(-A.z,0,A.x);let I=Math.max(t.getDistance(),8)*.2*D;T.set(0,0,0),M.w&&T.addScaledVector(A,I),M.s&&T.addScaledVector(A,-I),M.d&&T.addScaledVector(R,I),M.a&&T.addScaledVector(R,-I),e.position.add(T),t.target.add(T);let P=t.target.x-14.5,G=t.target.z,B=Math.hypot(P,G);if(B>260){let N=260/B,C=new K(P*(N-1),0,G*(N-1));t.target.add(C),e.position.add(C)}}function H(){return M.w||M.a||M.s||M.d||!!(w.f||w.r)||l.drag||l.vel.lengthSq()>1e-4||Math.abs(l.lookX)+Math.abs(l.lookY)>1e-4}return{FLY:l,MOVE:w,KEYS:M,syncFromCamera:m,fly:k,walk:W,releaseMovement:L,enableTouch:_,active:H,get touchActive(){return p}}}function Hh({renderer:e,q:t,touchFirst:o,dev:n,knobs:r,mirrorTarget:i,onDprChange:a,light:s=!1,hooks:d={}}){let y=o||t.get("tier")==="phone"||s;y&&(r.shadow=2048),n&&t.get("shadow")&&(r.shadow=+t.get("shadow"));let u=T=>Math.min(T,s?1:y?1.5:2),c=u(devicePixelRatio),f=()=>t.get("dpr")?Math.max(.5,Math.min(+t.get("dpr")||c,c)):c,l=f(),m=y?2e6:42e5,w=T=>{let W=innerWidth*innerHeight*T*T;return W>m?T*Math.sqrt(m/W):T},p={on:!t.has("capture")&&t.get("tier")!=="full"&&!t.get("dpr"),readyAt:0,t0:performance.now(),dts:[],span:0,period:1/0,late:0,calm:0,lastDown:0,lastStepUp:0,step:0,applied:[],undo:[],ups:[],ladder:y?[{dpr:1.25},{dpr:1},{kuwHalf:!0},{shadow:1024},{shadowHold:!0}]:[{dpr:1.5},{dpr:1.25},{mirror:256},{shadow:2048},{shadow:1024},{mirrorHalf:!0},{samples:0},{bladeNear:.5},{dpr:1}]},_=1/0;function x(){e.setDrawingBufferSize(innerWidth,innerHeight,w(l)),a()}function g(T){l=T,x()}let v,b=!1;function S(){clearTimeout(v),b=!1,v=setTimeout(()=>{b=innerWidth>0&&innerHeight>0},100)}function E(){return b?(b=!1,x(),!0):!1}function k(){typeof matchMedia=="function"&&matchMedia(`(resolution: ${devicePixelRatio}dppx)`).addEventListener("change",()=>{c=u(devicePixelRatio),l=Math.min(f(),_),S(),k()},{once:!0})}k();function z(T){let W=[];if(T.dpr!==void 0){if(T.dpr>=l)return null;let H=_;_=T.dpr,g(Math.min(l,_)),W.push(()=>{_=H,g(Math.min(f(),_))})}if(T.mirror){let H=i();if(!H)return null;let D=H.width;H.setSize(T.mirror,T.mirror),W.push(()=>H.setSize(D,D))}if(T.shadow){let H=r.shadow;r.shadow=Math.min(r.shadow||4096,T.shadow),W.push(()=>{r.shadow=H})}if(T.mirrorHalf){let H=r.mirrorHalf;r.mirrorHalf=!0,W.push(()=>{r.mirrorHalf=H})}if(T.shadowHold){let H=r.shadowHold;r.shadowHold=!0,W.push(()=>{r.shadowHold=H})}if(T.kuwHalf&&d.kuwHalf){let H=d.kuwHalf(!0);W.push(()=>d.kuwHalf(H))}if(T.samples!==void 0&&d.samples){let H=d.samples(T.samples);W.push(()=>d.samples(H))}if(T.bladeNear!==void 0&&d.bladeNear){let H=d.bladeNear(T.bladeNear);W.push(()=>d.bladeNear(H))}return p.applied.push(T),console.info("tier: "+JSON.stringify(T)+" (late frames)"),()=>{for(let H of W)H();p.applied.splice(p.applied.lastIndexOf(T),1),console.info("tier: back from "+JSON.stringify(T))}}let h=2e3,M=1e4;function L(T){return T.sort((W,H)=>W-H),T[Math.floor(T.length*.1)]}if(p.on&&typeof requestAnimationFrame=="function"){let T=[],W=0,H=performance.now(),D=I=>{let P=I-H;H=I,P>0&&P<200&&(T.push(P),W+=P),W>=h&&T.length>=30&&(p.period=Math.min(p.period,L(T)),T.length=0,W=0),!p.readyAt&&performance.now()-p.t0<6e4&&requestAnimationFrame(D)};requestAnimationFrame(I=>{H=I,requestAnimationFrame(D)})}function A(T,W,H=20){if(T>=200||(p.dts.push(T),p.span+=T,p.span<h||p.dts.length<30))return;let D=p.dts;p.dts=[],p.span=0,p.period=Math.min(p.period,L(D));let I=Math.max(1.5*p.period,H),P=0;for(let B of D)B>I&&P++;if(p.late=P/D.length,p.late>.2){if(p.calm=0,W-p.lastDown<4e3&&p.lastStepUp<p.lastDown)return;for(;p.step<p.ladder.length;){let B=p.step++,N=z(p.ladder[B]);if(N){p.undo.push({i:B,undo:N}),p.lastDown=W;break}}return}p.calm=p.late<.02?p.calm+h:0;let G=p.undo[p.undo.length-1];p.calm<M||!G||(p.ups[G.i]||0)>=2||(p.undo.pop(),G.undo(),p.step=G.i,p.ups[G.i]=(p.ups[G.i]||0)+1,p.calm=0,p.lastStepUp=W)}return{memory:y,light:s,TIER:p,get dpr(){return l},fitDpr:w,applyDpr:g,tierApply:z,tierStep:A,wholeLadder:()=>{for(let T of p.ladder)z(T);p.step=p.ladder.length},requestResize:S,resizeForFrame:E,get resizePending(){return b}}}function Oc(e,t){let o=e.capabilities.getMaxAnisotropy();e.capabilities.getMaxAnisotropy=()=>Math.min(t,o)}function Nh(e){let o=new Uint8Array(131072),n=30263;function r(c,f){let l=new Float32Array(c*f);for(let m=0;m<l.length;m++)n=Math.imul(n,1664525)+1013904223>>>0,l[m]=n/4294967296-.5;return(m,w)=>{let p=m*c/256,_=w*f/256,x=Math.floor(p),g=Math.floor(_),v=p-x,b=_-g,S=E=>l[E*c+x]*(1-v)+l[E*c+(x+1)%c]*v;return S(g)*(1-b)+S((g+1)%f)*b}}let i=r(256,256),a=r(108,132),s=r(36,95),d=r(21,18),y=c=>Math.min(255,Math.max(0,Math.round(127.5+255*c)));for(let c=0;c<256;c++)for(let f=0;f<256;f++){let l=2*(c*256+f),m=s(f,c);o[l]=y(.54*i(f,c)+.67*a(f,c)+.38*m),o[l+1]=y(1.08*d(f,c)+.46*m)}let u=new e.DataTexture(o,256,256,e.RGFormat);return u.wrapS=u.wrapT=e.RepeatWrapping,u.minFilter=u.magFilter=e.LinearFilter,u.needsUpdate=!0,u}var Pc=8,Cc=12,pg=2;function hg(e,t,o=0,n=0,r=t){return e?Math.min(t,Math.ceil(t*(1-e/Cc))+1+Math.ceil((o*1.3+n/4)*r)):t}var Fc=(e,t=0)=>e+pg+2+t;function Wh(e,t){let o=!!e.createQuery,n=e.ANY_SAMPLES_PASSED,r=new yt({name:"skyline",depthTest:!1,depthWrite:!1,colorWrite:!1,uniforms:t,vertexShader:"void main(){ gl_Position = vec4(position.xy, 0.0, 1.0); }",fragmentShader:`precision highp float; uniform sampler2D tDepth; uniform float uNear, uFar;
      void main(){ float dz = texelFetch(tDepth, ivec2(gl_FragCoord.xy), 0).r; if (uNear*uFar/(uFar-dz*(uFar-uNear)) >= 2100.) discard; gl_FragColor = vec4(1.0); }`}),i=new wo,a=[],s=new Le,d=new Le,y=new K,u=new K,c=new Bt,f=new Bt,l=new K,m=0,w=0,p=!1,_=!1,x=new Le,g=new Le;for(let v=0;o&&v<Pc;v++){let b=new De(new yo(2,2/Cc).translate(0,1-(2*v+1)/Cc,0),r);b.frustumCulled=!1,b.renderOrder=v,b.onBeforeRender=()=>{e.beginQuery(n,a[v]||=e.createQuery())},b.onAfterRender=()=>e.endQuery(n),i.add(b)}return{scene:i,get clear(){return m},line(v,b){if(!o)return b;if(p&&e.getQueryParameter(a[Pc-1],e.QUERY_RESULT_AVAILABLE)){for(p=!1,m=0;!_&&m<Pc&&!e.getQueryParameter(a[m],e.QUERY_RESULT);)m++;s.copy(x),d.copy(g),w=m?4:20}if(!m)return b;s.decompose(y,c,l),v.matrixWorld.decompose(u,f,l);let S=c.angleTo(f),E=y.distanceTo(u),k=.5*b*Math.abs(v.projectionMatrix.elements[5]);return S>.2||E>2||!d.equals(v.projectionMatrix)?(m=0,_=p,w=Math.min(w,4),b):hg(m,b,S,E,k)},ask(v){return!o||p||e.isContextLost()||w-- >0?!1:(p=!0,_=!1,x.copy(v.matrixWorld),g.copy(v.projectionMatrix),!0)}}}function Oh({renderer:e,samples:t,halfKuwahara:o=!1,lean:n=!1}){let r=new Zo(2,2,{minFilter:jt,magFilter:jt,colorSpace:xo,samples:t});r.depthTexture=new fi(2,2),r.depthTexture.type=F0;let i=new wo,a=new Z0(-1,1,1,-1,0,1),s=new yt({defines:{FAST:1,CEL:0},uniforms:{tPaper:{value:Nh(Ae)},tDiffuse:{value:r.texture},tDepth:{value:r.depthTexture},tBox:{value:null},uRes:{value:new ke(2,2)},uRadius:{value:4},uGrain:{value:.04},uMix:{value:.12},uEdge:{value:.35},uSat:{value:1.1},uCel:{value:0},uSepia:{value:.1},uTime:{value:0},uNear:{value:.5},uFar:{value:6e3}},vertexShader:`varying vec2 vUv;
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
        vec4 rough = vec4(b0.a, b1.a, b2.a, b3.a);
        #ifdef LEAN
        rough *= rough; rough *= rough;
        #endif


        vec4 w = .0015 / (.0015 + rough + .62 * vec4(dot(d0,d0), dot(d1,d1), dot(d2,d2), dot(d3,d3)));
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
      }`});i.add(new De(new yo(2,2),s));let d=new yt({defines:{FAST:0,CEL:0},uniforms:s.uniforms,vertexShader:s.vertexShader,fragmentShader:s.fragmentShader}),y=new wo;y.add(new De(new yo(2,2),d));let u=Wh(e.getContext(),{tDepth:s.uniforms.tDepth,uNear:s.uniforms.uNear,uFar:s.uniforms.uFar}),c=0;function f(C,O,U){let $=e.autoClear;C.scissorTest=!1,e.setRenderTarget(C),e.clear(),C.scissor.set(0,0,C.width,Math.min(U,C.height)),C.scissorTest=!0,e.setRenderTarget(C),e.autoClear=!1,e.render(O,a),e.autoClear=$,C.scissorTest=!1}let l=o,m=n,w,p,_=()=>m&&!l;function x(){let C=l?jt:vo,O={type:Wo,minFilter:C,magFilter:C,depthBuffer:!1,generateMipmaps:!1};if(w?.dispose(),p?.dispose(),_()){let U={type:No,colorSpace:xo,depthBuffer:!1,generateMipmaps:!1},$=re=>new Zo(2,2,{...U,minFilter:re,magFilter:re});w=$(jt),p=$(vo)}else w=new Zo(2,2,{...O,minFilter:vo,magFilter:vo}),p=new Zo(2,2,O);for(let U of[s,g,v])!!U.defines.LEAN!==_()&&(_()?U.defines.LEAN=1:delete U.defines.LEAN,U.needsUpdate=!0)}let g=new yt({glslVersion:ia,defines:{LEAN_VAR:"1.20"},uniforms:{tA:{value:null},uStep:{value:new ke}},vertexShader:`varying vec2 vUv;
      void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }`,fragmentShader:`precision highp float;
      varying vec2 vUv;
      uniform sampler2D tA; uniform vec2 uStep;
      layout(location = 0) out vec4 oMean;
      void main(){
        #ifdef LEAN
        vec3 a = texture2D(tA, vUv - 1.5 * uStep).rgb, b = texture2D(tA, vUv + 1.5 * uStep).rgb, c = texture2D(tA, vUv).rgb, m = .4 * (a + b) + .2 * c;
        a -= m; b -= m; c -= m;
        oMean = vec4(m, sqrt(sqrt(LEAN_VAR * (.4 * (dot(a, a) + dot(b, b)) + .2 * dot(c, c)))));
        #else
        vec3 m = vec3(0.0); float s = 0.0;
        for (int i = -2; i <= 2; i++){
          vec3 c = texture2D(tA, vUv + float(i) * uStep).rgb;
          m += c; s += dot(c, c);
        }
        m *= 0.2;
        oMean = vec4(m, max(s * 0.2 - dot(m, m), 0.0));
        #endif
      }`}),v=new yt({glslVersion:ia,defines:{LEAN_VAR:"1.20"},uniforms:{tA:{value:null},uStep:{value:new ke}},vertexShader:g.vertexShader,fragmentShader:`precision highp float;
      varying vec2 vUv;
      uniform sampler2D tA; uniform vec2 uStep;
      layout(location = 0) out vec4 oBox;
      void main(){
        #ifdef LEAN
        vec4 a = texture2D(tA, vUv - 1.5 * uStep), b = texture2D(tA, vUv + 1.5 * uStep), c = texture2D(tA, vUv); vec3 mean = .4 * (a.rgb + b.rgb) + .2 * c.rgb, da = a.rgb - mean, db = b.rgb - mean, dc = c.rgb - mean;
        vec3 v = vec3(a.a, b.a, c.a); v *= v; v *= v;
        oBox = vec4(mean, sqrt(sqrt(dot(v, vec3(.4, .4, .2)) + LEAN_VAR * (.4 * (dot(da, da) + dot(db, db)) + .2 * dot(dc, dc)))));
        #else
        vec4 row[5], sum = vec4(0.);
        for (int i = 0; i < 5; i++){ row[i] = texture2D(tA, vUv + float(i - 2) * uStep); sum += row[i]; }
        vec3 mean = sum.rgb * .2; float a = sum.a;
        for (int i = 0; i < 5; i++){ vec3 d = row[i].rgb - mean; a += dot(d, d); }
        oBox = vec4(mean, a * .2);
        #endif
      }`});x();let b=new wo,S=new wo;b.add(new De(new yo(2,2),g)),S.add(new De(new yo(2,2),v));let E=(()=>{let C=e.getContext();return!!(C.getExtension("EXT_color_buffer_float")||C.getExtension("EXT_color_buffer_half_float"))})();E||console.warn("post: no float colour buffers - Kuwahara keeps the 100-tap loop");function k(){let C=e.getPixelRatio(),O=Math.floor(innerWidth*C),U=Math.floor(innerHeight*C);r.setSize(O,U);let $=l?.5:1;w.setSize(Math.ceil(O*$),Math.ceil(U*$)),p.setSize(w.width,w.height),s.uniforms.tDepth.value=r.depthTexture,s.uniforms.uRes.value.set(O,U)}k();let z=null,h=C=>{z=C},M=null,L=C=>{M=C},A=[],R=C=>{A.push(C)};function T(C,O,U){W(C,O,U),M?.(r,O);for(let $ of A)$(r,O)}function W(C,O,U){s.uniforms.uNear.value=O.near,s.uniforms.uFar.value=O.far,e.setRenderTarget(r),e.render(C,O);let $=z?z(r,O):r.texture;s.uniforms.tDiffuse.value=$;let re=E&&!U.kuwLoop&&s.uniforms.uRadius.value===4&&s.uniforms.uMix.value>.001,le=s.uniforms.uCel.value>.001?1:0,Q=re&&!l&&!le&&U.skyline!==!1,oe=Q?u.line(O,r.height):r.height,te=c===2?oe:r.height,J=te<r.height;if(T.line=te/r.height,re){let Z=g.uniforms;Z.tA.value=$,Z.uStep.value.set(1/r.width,0),J?f(w,b,Fc(te,3)):(e.setRenderTarget(w),e.render(b,a)),v.uniforms.tA.value=w.texture,v.uniforms.uStep.value.set(0,1/w.height),J?f(p,S,Fc(te)):(e.setRenderTarget(p),e.render(S,a)),s.uniforms.tBox.value=p.texture}let he=s.defines;(he.FAST!==+re||he.CEL!==le)&&(he.FAST=+re,he.CEL=le,s.needsUpdate=!0),e.setRenderTarget(null),oe<r.height&&!c&&(c=1,e.compileAsync(y,a).then(()=>{c=2},()=>{}));let X=Q&&u.ask(O);if(!J&&!X)return e.render(i,a);let ee=e.autoClear,Y=e.getPixelRatio();e.clear(),e.autoClear=!1,X&&e.render(u.scene,a),J&&(e.setScissorTest(!0),e.setScissor(0,0,r.width,(te+.5)/Y)),e.render(i,a),J&&(e.setScissor(0,(te+.5)/Y,r.width,r.height),e.render(y,a),e.setScissorTest(!1)),e.autoClear=ee}async function H(C,O,U=null,$=[]){let re=e.getRenderTarget(),le=C.fog;try{e.setRenderTarget(r);let Q=U?e.compileAsync(D(U),O,C):e.compileAsync(C,O),oe=null;try{C.fog=null,oe=$.length&&e.compileAsync(D($),O,C)}finally{C.fog=le}let te=E&&Promise.all([b,S].map(he=>e.compileAsync(he,a)));e.setRenderTarget(null),s.defines.FAST=+E;let J=e.compileAsync(i,a);await Promise.all([Q,oe,te,J])}finally{e.setRenderTarget(re)}}let D=C=>({traverse:O=>C.forEach(O),traverseVisible(){}});function I(C,O,U){let $=e.getRenderTarget();try{e.setRenderTarget(r),e.compile(D([C]),U,O)}finally{e.setRenderTarget($)}}function P(C){r.samples!==C&&(r.samples=C,r.dispose())}function G(C){l!==!!C&&(l=!!C,x(),k())}function B(C){m!==!!C&&(m=!!C,x(),k())}return{material:s,skyline:u,resize:k,render:T,setDay:h,setOver:L,addOver:R,prepare:H,prepareOne:I,targets:()=>[{name:"painterly "+r.samples+"x",w:r.width,h:r.height,bpp:8*(r.samples+1)},{name:"kuwahara",w:w.width,h:w.height,bpp:_()?8:16}],setSamples:P,setKuwaharaHalf:G,setLean:B,get kuwaharaHalf(){return l},get samples(){return r.samples},get target(){return r}}}function ks(e,t,o){let n=Math.max(0,Math.min(1,(o-e)/(t-e)));return n*n*(3-2*n)}function Ph(e,t){let o=e?.uniforms?.uGroundBox?.value;if(!o)return 0;let n=Math.max(o.x-t.x,0,t.x-o.x-o.z),r=Math.max(o.y-t.z,0,t.z-o.y-o.w),i=Math.hypot(n,r);return i<=8?1:1-ks(8,32,i)*(1-ks(.06,.16,(t.y-.02)/i))}function Ch(e,t,o,n){let r=e?.tex?.image,i=e?.uniforms?.uGroundBox?.value;if(!r?.data||!i||t.y>10||t.y<.5)return o;let{width:a,height:s,data:d}=r,y=(t.x-i.x)*a/i.z-1,u=(t.z-i.y)*s/i.w-1;if(!(y>=-.5&&u>=-.5&&y<a-1&&u<s-1))return o;let c=Math.max(0,y),f=Math.max(0,u),l=Math.floor(c),m=Math.floor(f),w=c-l,p=f-m,_=4*(l+m*a)+3,x=_+4*a,g=d[_]+(d[_+4]-d[_])*w,v=d[x]+(d[x+4]-d[x])*w,b=8-(g+(v-g)*p)*(16/255),S=ks(2.9,6.3,b)*(1-ks(5.5,10,t.y));return o+(Math.min(n?.085:.13,o)-o)*S}var qa=class e extends De{constructor(t,o={}){super(t),this.isReflector=!0,this.type="Reflector",this.camera=new ci;let n=this,r=o.color!==void 0?new Kt(o.color):new Kt(8355711),i=o.textureWidth||512,a=o.textureHeight||512,s=o.clipBias||0,d=o.shader||e.ReflectorShader,y=o.multisample!==void 0?o.multisample:4,u=new X0,c=new K,f=new K,l=new K,m=new Le,w=new K(0,0,-1),p=new et,_=new K,x=new K,g=new et,v=new Le,b=new Le,S=this.camera,E=new Zo(i,a,{samples:y,type:Wo}),k=new Le;this.projectionInverse=k,o.soft&&(E.texture.generateMipmaps=!0,E.texture.minFilter=yr,E.depthTexture=new fi(i,a));let z=new yt({name:d.name!==void 0?d.name:"unspecified",uniforms:j0.clone(d.uniforms),fragmentShader:d.fragmentShader,vertexShader:d.vertexShader});z.uniforms.tDiffuse.value=E.texture,z.uniforms.color.value=r,z.uniforms.textureMatrix.value=v,this.material=z,this.onBeforeRender=function(h,M,L){if(n.holdAll&&!n.holdDirection||(f.setFromMatrixPosition(n.matrixWorld),l.setFromMatrixPosition(L.matrixWorld),m.extractRotation(n.matrixWorld),c.set(0,0,1),c.applyMatrix4(m),_.subVectors(f,l),_.dot(c)>0))return;if(_.reflect(c).negate(),_.add(f),m.extractRotation(L.matrixWorld),w.set(0,0,-1),w.applyMatrix4(m),w.add(l),x.subVectors(f,w),x.reflect(c).negate(),x.add(f),S.position.copy(_),n.holdAll){S.updateMatrixWorld(),v.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),v.multiply(b),v.multiply(S.matrixWorldInverse),v.multiply(n.matrixWorld);return}if(S.up.set(0,1,0),S.up.applyMatrix4(m),S.up.reflect(c),S.lookAt(x),S.far=L.far,S.updateMatrixWorld(),S.projectionMatrix.copy(L.projectionMatrix),S.projectionMatrix.elements[8]*=-1,n.margin>1){let D=S.projectionMatrix.elements,I=n.margin;D[0]/=I,D[5]/=I,D[8]/=I,D[9]/=I}{let D=S.projectionMatrix.elements,I=D[14]/(D[10]-1),P=6e4;D[10]=-(P+I)/(P-I),D[14]=-2*P*I/(P-I)}b.copy(S.projectionMatrix),v.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),v.multiply(S.projectionMatrix),v.multiply(S.matrixWorldInverse),v.multiply(n.matrixWorld),u.setFromNormalAndCoplanarPoint(c,f),u.applyMatrix4(S.matrixWorldInverse),p.set(u.normal.x,u.normal.y,u.normal.z,u.constant);let A=S.projectionMatrix;if(g.x=(Math.sign(p.x)+A.elements[8])/A.elements[0],g.y=(Math.sign(p.y)+A.elements[9])/A.elements[5],g.z=-1,g.w=(1+A.elements[10])/A.elements[14],p.multiplyScalar(2/p.dot(g)),A.elements[2]=p.x,A.elements[6]=p.y,A.elements[10]=p.z+1-s,A.elements[14]=p.w,n.holdTexture)return;k.copy(A).invert(),n.visible=!1;let R=h.getRenderTarget(),T=h.xr.enabled,W=h.shadowMap.autoUpdate;h.xr.enabled=!1,h.shadowMap.autoUpdate=!1,h.setRenderTarget(E),h.state.buffers.depth.setMask(!0),h.autoClear===!1&&h.clear(),h.render(M,S),h.xr.enabled=T,h.shadowMap.autoUpdate=W,h.setRenderTarget(R);let H=L.viewport;H!==void 0&&h.state.viewport(H),n.visible=!0},this.getRenderTarget=function(){return E},this.dispose=function(){E.dispose(),n.material.dispose()}}};qa.ReflectorShader={name:"ReflectorShader",uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null}},vertexShader:`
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

		}`};function Fh(e){let t=null,o=!1,n=!1,r=!1,i=0,a=e.ANY_SAMPLES_PASSED_CONSERVATIVE;return{update(s){return s||(n=r=!1,i=0),t&&!o&&e.getQueryParameter(t,e.QUERY_RESULT_AVAILABLE)&&(r=n&&!e.getQueryParameter(t,e.QUERY_RESULT),e.deleteQuery(t),t=null),r},begin(s){t||s<i||!e.createQuery||e.isContextLost()||(t=e.createQuery(),t&&(n=o=!0,e.beginQuery(a,t),i=s+(r?75:240)))},end(){o&&(e.endQuery(a),o=!1)}}}function Ih(e,t,o,n,r=!1){return e&&o>=0&&o<(t?330:r?125:n?63:32)}function qh({renderer:e,camera:t,scene:o,memoryTier:n,time:r,shadow:i,boatWaterline:a,sun:s,dev:d=[],ground:y=null,seen:u=null,mirror:{MIRROR:c,MIRROR_KEEP:f,LOD:l,knobs:m,applyBladeLod:w,skip:p=[],leaf:_=null,holdFrame:x=null,lods:g=null}}){let v=new qa(new rf(2620,72),{clipBias:0,textureWidth:512,textureHeight:512,color:16777215,soft:!0,multisample:n&&!(typeof location<"u"&&/[?&]mmsaa=4/.test(location.search))?0:4});v.margin=n?1.12:1;{let H=e.getContext();!H.getExtension("EXT_color_buffer_float")&&!H.getExtension("EXT_color_buffer_half_float")&&(v.getRenderTarget().texture.type=No)}v.rotation.x=-Math.PI/2,v.position.set(14.5,.02,0);let b=v.material;b.uniforms.uSwell={value:new et};let S=v.userData.swell=K1(b.uniforms.uSwell.value);b.uniforms.uTime=r,b.uniforms.uAway={value:0},b.uniforms.uClean={value:1},Object.assign(b.uniforms,{uShMatrix:i.matrix,uShMap:i.map,uShNear:i.near,uShSize:i.size,uShOn:i.on,uShLite:i.lite}),b.uniforms.uBoatPointCount={value:0},b.uniforms.uBoatPlanes={value:Array.from({length:32},()=>new K)},b.uniforms.uBoatCenter={value:new ke},a.then(H=>{vg(H).forEach((D,I)=>b.uniforms.uBoatPlanes.value[I].set(...D)),b.uniforms.uBoatCenter.value.set(...H.center),b.uniforms.uBoatPointCount.value=H.polygon.length}).catch(H=>console.error(H));let E=v.getRenderTarget();v.userData.mirror={width:512,setSize(H){this.width=H,this.shape()},shape(){let H=n?Math.sqrt(lo.clamp(t.aspect,.4,2.5)):1,D=4*Math.round(this.width*H/4),I=4*Math.round(this.width/H/4);(D!==E.width||I!==E.height)&&E.setSize(D,I)}};let k=Fh(e.getContext()),z=-1/0;Object.assign(b.uniforms,{tMirrorDepth:{value:E.depthTexture},uMirrorProjInv:{value:v.projectionInverse},uMirrorRad:{value:new ke(1,1)},uMirrorSize:{value:new ke(E.width,E.height)},uSoft:{value:new ke(.008,1)}}),b.uniforms.uSun=s,b.uniforms.uGlitter={value:new et(.1,1.05,.14,.78)},Object.assign(b.uniforms,{uBoatAxis:Ke.axis,uBoatHeave:Ke.heave,uBoatRoll:Ke.roll,uBoatPitch:Ke.pitch}),b.uniforms.uCamF={value:new ke(0,-1)},b.uniforms.uVfov={value:lo.degToRad(t.fov)},b.uniforms.uCamPitch={value:0},y&&Object.assign(b.uniforms,y.uniforms,{uBedTile:_r.bed}),n&&(b.defines=Object.assign(b.defines||{},{CHEAP_WATER:""}));for(let H of d)b.defines=Object.assign(b.defines||{},{["WDEV_"+H.toUpperCase()]:""});v.updateMatrixWorld(!0),b.uniforms.uSeaWorldInverse={value:v.matrixWorld.clone().invert()},b.polygonOffset=!1,y&&(b.blending=N0,b.blendSrcAlpha=W0,b.blendDstAlpha=O0),b.vertexShader=`
    uniform mat4 uShMatrix; varying vec4 vShCoord;
    varying vec4 vWaterShadow;
    ${y?"uniform vec4 uGroundBox; uniform vec2 uShSize;":""}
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
      ${y?`



      vec2 halfGrid=.5*uGroundBox.zw, mid=uGroundBox.xy+halfGrid;
      vec2 centre=(uShMatrix*vec4(mid.x,15.,mid.y,1.)).xy;
      vec2 radius=abs(uShMatrix[0].xy)*halfGrid.x+abs(uShMatrix[2].xy)*halfGrid.y+abs(uShMatrix[1].xy)*17.;
      radius+=vec2(1.52/${(2*Qt.half).toFixed(1)})+1.1/max(vec2(1.),uShSize);
      vWaterShadow=vec4(max(vec2(0.),centre-radius),min(vec2(1.),centre+radius));`:"vWaterShadow=vec4(0.,0.,1.,1.);"}
      gl_Position = projectionMatrix * viewMatrix * wp;
    }`,b.fragmentShader=`
    ${qt}
    ${y?`#define WATER_GROUND
`+en+Rf:""}
    ${Au}
    ${$f}
    uniform sampler2D tDiffuse;
    uniform sampler2D tMirrorDepth;
    uniform mat4 uShMatrix;
    ${La}
    uniform mat4 uMirrorProjInv;
    uniform vec2 uMirrorRad, uMirrorSize, uSoft;
    uniform vec3 uSun;
    uniform vec4 uGlitter;
    uniform mat4 textureMatrix;
    uniform mat4 uSeaWorldInverse;
    uniform float uTime;
    uniform vec2 uCamF;
    uniform float uVfov;
    uniform float uClean;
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
    ${X1}


    float rippleLenses(vec2 p, float dPx, float seed) {
      float o = 0.;
      for (int i = 0; i < 3; i++) {
        float f = float(i), R = i == 0 ? .78 : i == 1 ? .33 : .14, seen = smoothstep(4., 9., R/dPx); if (seen <= 0.) break;
        float L = R*4.4, y = p.x/R + .13*sin(p.y*(.9 + .8*f) + 1.7*sin(p.x*.7) + seed) + .37*f, row = floor(y), h0 = hash(vec2(row, seed + 3.*f)), u = p.y/L + 7.3*h0, cell = floor(u);
        vec2 id = vec2(cell, row + 31.*f + 7.*seed); float a = hash(id), b = hash(id.yx + 4.7), c = hash(id*1.31 + 9.1);
        if (a > mix(.52, 1.25, vnoise(vec2((cell - 7.3*h0)*L*.21, row*R*.34) + seed)) - .10*f) continue;
        float x = (fract(u) - .5 - .12*(b - .5))/mix(.20, .43, b*b), body = 1. - x*x; if (body <= 0.) continue;
        float w = mix(.13, .33, c)*body*(.90 + .10*sin(.45*uTime + 6.28*a)), v = fract(y) - .5 + .07*(b - .5) + .06*(a - .4)*x*x, k = .02 + .9*dPx/R;
        float torn = (.13*(vnoise(vec2(p.y*5.5/R, 9.*a)) - .5) + .07*(vnoise(vec2(p.y*2.1/R, 7.*b)) - .5))*sqrt(body)*(.4 + 1.2*b);
        float mark = smoothstep(-k, k, v + w + torn)*(1. - smoothstep(mix(.45, -.30, b)*w, w + .02, v))*smoothstep(0., .25, body)*seen;
        float tone = fract(a*17.3) > .68 ? .15 : a < .20 ? -.38 : a < .52 ? -.27 : -.16; o = mix(o, tone, mark*(1. - smoothstep(0., .05, o)));
      }
      return o;
    }

    float brokenLine(float off, float run, float seed, float px) {
      float o = 0., k = max(.0018, .7*px); if (off > .24 || off < -.03 || px > .05) return 0.;
      for (int i = 0; i < 2; i++) { float f = float(i), u = run*(1. - .23*f) + .022*uTime*(1. - 1.6*f) + 5.3*f, cell = floor(u); vec2 id = vec2(cell, seed + 13.*f); float a = hash(id), b = hash(id.yx + 2.9); if (a > .40 - .14*f) continue;
        float x = (fract(u) - .5)/mix(.24, .46, b), body = 1. - x*x; if (body <= 0.) continue;
        float w = mix(.007, .017, b)*body*(.8 + .2*sin(run*31. + 9.*a)), at_ = .040 + .085*f + .030*(b - .5) + .006*sin(.5*uTime + 6.*a) - .010*x*x; o = max(o, (1. - smoothstep(w - .3*k, w + k, abs(off - at_)))*smoothstep(0., .3, body)); }
      return o*(1. - smoothstep(.024, .05, px));
    }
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


      float restD=max(shoreD-.048,0.);
      shoreD+=rise*(28.8-550.*rise)-.048;
      float coast=max(shoreD,0.);
      #endif
      #ifdef LOOK_ROWS











      float crest = 0.0, trough = 0.0, lip = 0.0, layNear = 0.0;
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

          float wn = smoothstep(.40, .60, fract(hk)); wn = f == 0 ? 1. - wn : wn;
          float paces = length(toP.xz);
          if (paces < 20. && ang > 7. && dPx < .10 && coast > .6 && wn > 0. && distance(cameraPosition.xz, vec2(14.5, 0.)) < 60.) layNear += wn*(1. - smoothstep(12., 20., paces))*smoothstep(7., 12., ang)*smoothstep(.6, 2.6, coast)*rippleLenses(rest - .045*flow, dPx, kf);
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






      float ashore = 1.0 - smoothstep(60.0, 105.0, length(cameraPosition.xz - vec2(14.5, 0.0)));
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


        float drawn = .10*(crest - .8*trough + .7*(n1 - .5)*v1)*(1. - offing)*ashore;
        if (z > .99999 && moored <= 0. && abs(drawn) > .0015) { vec2 to_ = vec2(clamp(sd.x + drawn, .002, .998), sd.y); if (texture2D(tMirrorDepth, to_).r > .99999) st.x = to_.x; }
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



      float peach = 0.0;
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
          const float BOX = ${(2*Qt.half).toFixed(1)};
          float byPier = 1. - smoothstep(3.4, 4.6, length(vWorld.xz-pierCentre));
          float rM = mix(mix(0.06, 1.3, smoothstep(0.4, 9.0, shoreM)), .035, byPier);
          vec2 bend = (vec2(vnoise(vWorld.xz * 0.8 + uTime * 0.30), vnoise(vWorld.zx * 0.8 - uTime * 0.26 + 5.1)) - 0.5) * (0.24 / BOX) * (1. - byPier);
          if (byPier > 0.) bend += byPier*(.045/BOX)*vec2(sin(vWorld.x*9.7 + 2.1*sin(vWorld.z*6.1)), sin(vWorld.z*11.3 + 1.9*sin(vWorld.x*7.3)));
          vec2 stray = shadeWander(vWorld.xz)*(1. - byPier); bend += stray.x * uShMatrix[0].xy + stray.y * uShMatrix[2].xy;


          bool still = uShLite > 0.5; float a0 = still ? 0.7 : 6.2831853 * fract(52.9829189 * fract(dot(gl_FragCoord.xy, vec2(0.06711056, 0.00583715))));

          float sure = sceneSureWide(c, c.xy + bend, 0.98 * rM / BOX + 1. / uShSize.x);
          int n = 12; float sum = 0.0;
          if (sure < 0.0) for (int i = 0; i < 12; i++) {
            if (still && i == 5 && (sum < 0.02 || sum > 4.98)) { n = 5; break; }
            float at = still ? float(11 - i) : float(i), r = sqrt((at + 0.5) / 12.0), a = a0 + at * 2.39996323;
            sum += sceneBilinear(c.xy + bend + (rM / BOX) * r * vec2(cos(a), sin(a)), c, vWaterSlope, 1.0);
          }
          else { n = 1; sum = sure; }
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

        { vec2 w_ = vWorld.xz; float out_ = restD + .22*sin(w_.x*1.1 + 1.7*sin(w_.y*.8)) + .13*sin(w_.y*2.3 + 1.4*sin(w_.x*1.7)), e_ = .012 + 2.*planePx; sandW *= mix(vec3(1.), vec3(.77,.84,.89), smoothstep(-e_, e_, out_ - .70)) * mix(vec3(1.), vec3(.80,.87,.90), smoothstep(-e_, e_, out_ - 1.95)); }

        if (ang > 2.5) {
          vec2 on_ = vWorld.xz + slant*.3; float torn_ = .16*sin(on_.x*2.9 + 1.9*sin(on_.y*2.3)) + .10*sin(on_.y*5.3 + 2.*sin(on_.x*3.7)), e_ = .010 + 1.1*planePx;
          float weed_ = vnoise(on_*.40 + 31.) + .22*torn_ - .62 + .20*smoothstep(.9, 2.6, restD) - .5*(1. - smoothstep(.25, .8, restD));
          sandW *= mix(vec3(1.), vec3(.80,.85,.80), smoothstep(-e_, e_, weed_)) * (1. - .12*smoothstep(-e_, e_, weed_)*(1. - smoothstep(.028 - e_, .028 + e_, weed_)));

          float way_ = 1.1 + on_.x*.90 + .75*sin(on_.y*.70) + .25*sin(on_.y*2.3), away_ = smoothstep(1.7, 3.6, restD);
          float shade_ = vnoise(on_.yx*.46 + 57.) + .20*torn_ + .034*sin(on_.x*8.3 + 2.1*sin(on_.y*6.3)) + .022*sin(on_.x*21. + 3.*sin(on_.y*13.)) - .775 + .12*smoothstep(1.2, 3., restD) - .5*(1. - smoothstep(.5, 1.2, restD)) - .40*smoothstep(.62, .96, sin(2.*way_ + .9*sin(way_)));
          sandW *= mix(vec3(1.), vec3(.58,.69,.75), smoothstep(-e_ - .16*away_, e_ + .16*away_, shade_)*(1. - .45*away_));
          if (moored > .5) sandW = pierStones(sandW, on_, litSun, e_, uSun.xz);
        }

        sandW = mix(sandW, col*vec3(.88,.94,.98), smoothstep(.25, 3.4, coast + .5*wob2));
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
        col=mix(col,vec3(.79,.79,.73)*mix(vec3(.47,.53,.62),vec3(1.),litSun),tide*(film*.22*(.2+.8*see)+lace*.07)*mix(.45,1.,litSun));
      }
      #endif
      col *= 1. + layNear;


      if (near_ > 0.) {

        vec2 at_ = vec2(across*3.4 - .05*uTime, depth*15. + 1.6*vnoise(vec2(across*3.7, depth*2.1)));
        float torn = .8*vnoise(at_) + .2*vnoise(at_*vec2(2.7, 2.1) + 7.), edge_ = max(.055, 9.*fwidth(depth)), high = smoothstep(.0, .42, tall), cut_ = mix(boatGap < 1.6 ? .40 : .10, .74, high);
        torn = smoothstep(cut_ - edge_, cut_ + edge_, torn);
        if (boatGap < 1.6) { float grey_ = (1. - smoothstep(.9, 1.6, boatGap))*(1. - smoothstep(.10, .26, thing.r - thing.b)); thing = mix(vec3(dot(thing, vec3(.3,.59,.11))), thing, 1. + .30*grey_)*mix(vec3(1.), vec3(1.22, 1.07, .84), .8*grey_); }
        col = mix(col, mix(thing*mix(.96, .74, smoothstep(.42, .78, dot(thing, vec3(.3,.59,.11)))), base, .14), near_*by*mix(.86, .58, high)*mix(mix(boatGap < 1.6 ? .34 : .70, .06, high), 1., torn));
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
        #ifdef WATER_GROUND
        sheen*=1.-smoothstep(.7,1.9,coast);
        #endif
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



      if (uClean > 0.) {
        float L_ = dot(col, vec3(.299,.587,.114)), far_ = smoothstep(250., 1800., d);
        vec3 hue_ = mix(vec3(.27,.50,.62), vec3(.29,.52,.74), smoothstep(4., 26., shoreM));
        hue_ = mix(hue_, vec3(.62,.75,.84), far_);
        col = mix(col, hue_ * ((L_ * 1.05 + .012) / dot(hue_, vec3(.299,.587,.114))), uClean * .62 * (1. - smoothstep(.52, .80, L_)) * mix(.35, 1., smoothstep(1., 6., shoreM)) * (1. - smoothstep(-.10, .0, col.r - col.b)));
      }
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
      col*=(1.-vec3(.31,.245,.17)*pierContact(vWorld.xz,planePx))*(1.-vec3(.28,.24,.18)*pierHollow(vWorld.xz));
      #ifdef LOOK_ROWS


      float gold=smoothstep(-.06,.15,refl.r-refl.b);
      col*=1.-vec3(.161,.134,.102)*trough;
      float lightEdge = smoothstep(2.6,8.,ang) * (1.-.75*shelter);
      col+=mix(vec3(.065,.085,.105),vec3(.163,.114,.072),gold)
          * (.58*crest + lightEdge*(.21*crest+1.25*lip));
      #endif

      { float line_ = brokenLine(boatGap - .030, boatRun*3.1, 1., planePx);
        if (moored > .9) { vec2 q_ = pierFrame(fromPier), foot_ = pierFoot(q_); foot_.x *= mix(1., .64, step(1.26, abs(q_.x))); vec2 m_ = (q_ - vec2(${nt.mooring}))*.76; bool pile = dot(m_, m_) < dot(foot_, foot_); vec2 f_ = pile ? m_ : foot_;
          if (dot(f_, f_) < .08) line_ = max(line_, brokenLine(length(f_) - .100, (atan(f_.y, f_.x)/6.2831853 + .5)*4., 3. + floor(q_.x*2.) + 7.*step(0., q_.y), planePx)); }
        col = mix(col, base*1.25 + .23, .90*line_*mix(.72, 1., litSun)); }
      if (inBoat) discard;
      col*=(1.-vec3(.25,.18,.12)*hullShade)*(1.-vec3(.68,.60,.50)*hullWet);
      gl_FragColor = vec4(srgb2lin(col), (1.-transmission)*(1.-uAway*(1.-smoothstep(14.,30.,length(toP.xz)))));
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
    }`;{let H=v.onBeforeRender,D=new Ot,I=new Le,P=[],G=v.userData.mirrored={seen:!0};v.drawMirror=function(...N){if(m.noMirror)return;let C=m.mirrorHoldMode!=="texture";v.holdAll=M&&C,v.holdDirection=m.mirrorHoldMode==="direction",v.holdTexture=M&&!C,M||v.userData.mirror.shape();let O=()=>{H.apply(this,N);let le=v.camera.projectionMatrix.elements;b.uniforms.uMirrorRad.value.set(le[0]/2,le[5]/2),b.uniforms.uMirrorSize.value.set(E.width,E.height)};if(M){(!v.holdAll||v.holdDirection)&&O();return}L.copy(t.matrixWorld),A.copy(t.projectionMatrix),z=performance.now(),g&&g.mirror(),c.value=1;let U=i.lite.value;U&&m.mirrorPlain!==!1&&(i.lite.value=2);let $=f.value;m.mirrorKeep===void 0&&(f.value=Ch(y,t.position,$,n));let re=m.mirrorKeep===void 0?Ph(y,t.position):0;w(t,f.value,l.value>=.5,m.lodRangeOff,!0,re),_&&_.mirror();for(let le of p)P.push(le.visible),le.visible=!1;try{O()}finally{c.value=0,i.lite.value=U,f.value=$;for(let le=p.length-1;le>=0;le--)p[le].visible=P.pop();_&&_.main(),g&&g.main(),w(t,1,l.value>=.5,m.lodRangeOff)}};let B=o.onAfterShadows;o.onAfterShadows=function(N,C,O){B&&B.apply(this,arguments),!(O!==t||!v.visible)&&(I.multiplyMatrices(O.projectionMatrix,O.matrixWorldInverse),D.setFromProjectionMatrix(I),(!v.frustumCulled||D.intersectsObject(v))&&(!u||(G.seen=u(O)))&&v.drawMirror(N,C,O))},v.onBeforeRender=function(N,C,O){O===t&&k.begin(performance.now())},v.onAfterRender=function(N,C,O){O===t&&k.end()}}v.renderOrder=1,o.add(v);let h=new K,M=!1,L=new Le,A=new Le,R=()=>m.mirrorHold!==void 0&&m.mirrorHold!==null?!!m.mirrorHold:(m.mirrorHalf!==void 0?m.mirrorHalf:n)&&!m.mirrorEveryFrame&&!!(x?x():(T++&1)===1),T=0;function W(H,D,I=!1,P=null){let G=P?Math.hypot(H.position.x-P.x,H.position.z-P.z):1/0,B=I?0:lo.smoothstep(G,3.2,6.4);D.value=v.position.y=.02+B*(Uf(b.uniforms.uTime.value)-.02)+S.tick(b.uniforms.uTime.value),v.updateMatrixWorld(),b.uniforms.uSeaWorldInverse.value.copy(v.matrixWorld).invert(),H.updateWorldMatrix(!0,!1);let N=L.equals(H.matrixWorld)&&A.equals(H.projectionMatrix),C=k.update(N),O=performance.now()-z;m.mirrorHold!=null||m.mirrorEveryFrame||m.mirrorHalf===!1?M=R()&&(m.mirrorHold!=null||N):M=Ih(N,C,O,n,R()),!(M&&m.mirrorHoldMode!=="texture")&&(H.getWorldDirection(h),v.material.uniforms.uCamPitch.value=Math.min(Math.max(-h.y,0),1),v.material.uniforms.uVfov.value=lo.degToRad(H.fov),h.y=0,h.lengthSq()>1e-6&&(h.normalize(),v.material.uniforms.uCamF.value.set(h.x,h.z)))}return{mesh:v,updateCamera:W,swell:S}}function vg({polygon:e,center:t}){return e.map(([o,n],r)=>{let[i,a]=e[(r+1)%e.length],s=Math.hypot(i-o,a-n);if(!s)return[0,0,1];let d=(a-n)/s,y=(o-i)/s;return[d,y,d*(o-t[0])+y*(n-t[1])]})}var zs=.008333333333333333,Ic=e=>{let t=Math.sin(e*127.1+37.7)*43758.5453;return t-Math.floor(t)};function Gh(e,t,o,n){return{d:[0,0],v:[0,0],a:[0,0],w:2*Math.PI*e,damping:t,drag:o,stiffening:n}}function Vh(){return{remainder:0,trunk:Gh(.29,.38,.45,1.8),branches:Array.from({length:6},(e,t)=>Gh(.38*(.53+.3*Ic(t)),.6+.12*Ic(t+9),.1444*(.95+.35*Ic(t+3)),2.2))}}function Uh(e,t,o,n){let r=Math.hypot(...t),i=e.drag*r/(1+r*r/36),a=e.w*e.w*(1+e.stiffening*(e.d[0]**2+e.d[1]**2));for(let s=0;s<2;s++)e.a[s]=i*t[s]-a*e.d[s]-2*e.damping*e.w*e.v[s]-.24*(o?.[s]||0),e.v[s]+=e.a[s]*n,e.d[s]+=e.v[s]*n}function $h(e,t,o,n){if(!(!Number.isFinite(t)||t<=0))for(e.remainder+=Math.min(t,.1);e.remainder+1e-10>=zs;)Uh(e.trunk,o,null,zs),e.branches.forEach((r,i)=>Uh(r,n[i],e.trunk.a,zs)),e.remainder-=zs}var Ga={centers:[[28.627,9.169,-3.422],[29.807,11.739,-3.172],[30.407,10.414,-3.072],[32.167,10.289,-3.572],[31.942,8.319,-2.247],[33.517,13.904,-2.997]],radii:[[2.328,1.654,2.207],[2.25,1.576,1.722],[1.911,1.843,3.371],[1.484,2.013,2.255],[2.527,1.159,1.746],[2.047,2.124,1.406]],right:[1,0,0],depth:[0,0,1]};function jh({wind:e,collide:t}){let o={base:3,height:17,cx:24,cz:3,tmp:new ke,bbox:null,dynamics:Vh(),uTrunk:{value:new ke},uBranch:{value:Array.from({length:6},()=>new ke)},uBase:{value:3},uHeight:{value:17},uFlutter:{value:0},uCentre:{value:new ke},uWidth:{value:12},init(a){this.bbox?this.bbox.union(a):this.bbox=a.clone(),a=this.bbox,this.base=a.min.y,this.height=a.max.y-a.min.y,this.cx=(a.min.x+a.max.x)/2,this.cz=(a.min.z+a.max.z)/2,this.uBase.value=this.base,this.uHeight.value=this.height,this.uCentre.value.set(this.cx,this.cz),this.uWidth.value=Math.max(a.max.x-a.min.x,a.max.z-a.min.z),t.trunk&&(t.trunk.top=this.base+.55*this.height)},step(a){let s=e();s.at(this.cx,this.base+this.height*.78,this.cz,this.tmp);let d=this.tmp.toArray();this.uFlutter.value=this.tmp.length();let y=Array.from({length:6},(u,c)=>{let f=c*2.39996323;return s.at(this.cx+Math.cos(f)*this.uWidth.value*.3,this.base+this.height*(.42+c*.095),this.cz+Math.sin(f)*this.uWidth.value*.3,this.tmp),this.tmp.toArray()});$h(this.dynamics,a,d,y),this.uTrunk.value.fromArray(this.dynamics.trunk.d),this.uBranch.value.forEach((u,c)=>u.fromArray(this.dynamics.branches[c].d))}},n={centers:{value:Ga.centers.map(a=>new K(a[0],a[1],a[2]))},radii:{value:Ga.radii.map(a=>new K(...a))},right:{value:new K(...Ga.right)},depth:{value:new K(...Ga.depth)}};return{Tree:o,TREE_VOLUME:n,BARK_DECL:`attribute float _girth; attribute vec3 _grain; varying float vGirth;
#define WOOD_REST (_girth > 0. ? _grain : position)
`,BARK_GIRTH:`
 vGirth = _girth > 0. ? _girth : 1.;
`}}function Kh({scene:e,oilSun:t,plasterLive:o,visibleSunOn:n,shadow:r,knobs:i}){let a=new Un,s={base:new K(-.84,-.242,-.485).normalize(),light:null,t:.5};{let f=new lf("#ffedd2",.55);f.castShadow=!0,f.shadow.mapSize.set(4096,4096);let l=f.shadow.camera;l.left=-Qt.half,l.right=Qt.half,l.top=Qt.half,l.bottom=-Qt.half,l.near=Qt.near,l.far=Qt.far,f.shadow.bias=-8e-5,f.shadow.normalBias=.055;let m=new wr;m.position.set(8,2,0),a.add(m),f.target=m,a.add(f),a.add(new sf("#f4f2e8","#aeb492",.45)),s.light=f,d(.5)}function d(f){s.t=f;let l=(f-.5)*Math.PI*.85,m=s.base.clone().applyAxisAngle(new K(0,1,0),l);t.value.copy(m).negate(),s.light.position.copy(m.multiplyScalar(-420)).add(s.light.target.position)}function y(f){o.value=f?1:0,n.value=f?1:0,f?e.add(a):e.remove(a)}function u(){if(!s.light)return;let f=i.shadow||4096;if(f!==s.light.shadow.mapSize.x){s.light.shadow.mapSize.set(f,f),s.light.shadow.map&&(s.light.shadow.map.dispose(),s.light.shadow.map=null);let l=4096/f;s.light.shadow.bias=-8e-5*l,s.light.shadow.normalBias=.055*l}}function c(){s.light&&(s.light.shadow.map&&(r.map.value=s.light.shadow.map.texture,r.matrix.value.copy(s.light.shadow.matrix),r.size.value.copy(s.light.shadow.mapSize)),r.on.value=a.parent===e&&s.light.shadow.map?r.strength??1:0)}return{SUN:s,sunRig:a,placeSun:d,setLiveLight:y,updateShadowMapSize:u,updateShadowUniforms:c}}var gg=18/36;function Ls(e){return 2*Math.atan(gg/Math.min(Math.max(e,1),2.4))*180/Math.PI}console.assert(Math.abs(Ls(2.4)-23.5366)<.001,"heroFov(2.4) must be the hero lens, 36 mm on 36 mm at 2.4:1");var Xh=-.135;function yg(e){let t=Math.min(Math.max((e-2.4)/1.1555555555555554,0),1),o=Math.min(Math.max((e-1)/.6,0),1);return(Xh+t*(-.2068-Xh))*o}var wg=.122;function Yh({canvas:e}){let t=new ci(Ls(innerWidth/innerHeight),innerWidth/innerHeight,1.5,6e3),o={shift:wg,hold:1};function n(){t.setViewOffset(innerWidth,innerHeight,yg(innerWidth/innerHeight)*innerWidth*o.hold,-o.shift*innerHeight*o.hold,innerWidth,innerHeight)}n();let r=new K(3,4.45,120),i=new K(8,4.45,0);t.position.copy(r);let a=null,s=null,d={target:i.clone(),update(){a?.update()},getDistance:()=>t.position.distanceTo(d.target)};e.style.touchAction="none";let y=()=>s||=import("./OrbitControls-LCSJER3Z.js").then(({OrbitControls:x})=>{let g=new x(t,e);g.target=d.target,g.enableDamping=!0,g.dampingFactor=.06,g.minDistance=6,g.maxDistance=320,g.maxPolarAngle=Math.PI*.495,g.enabled=!u.on,a=g}),u=null,c=()=>{};function f(x){u=x.FLY,c=()=>x.syncFromCamera()}function l(x,g,v,b,S,E){return t.position.set(x,g,v),t.lookAt(b,S,E),c(),{eye:t.position.toArray(),yaw:u.yaw,pitch:u.pitch}}function m(x){if(u.on=x==="fly",u.on)d.update(),c(),a&&(a.enabled=!1);else{let v=new K;t.getWorldDirection(v),d.target.copy(t.position).addScaledVector(v,60),t.rotation.z=0,t.fov=u.fov0,n(),a?(a.enabled=!0,a.update()):y().catch(b=>{s=null,console.error("the orbit camera did not load",b)})}let g=document.getElementById("c-cam");g&&g.value!==x&&(g.value=x)}function w(){a&&(a.enabled=!1),t.position.copy(r),d.target.copy(i),t.up.set(0,1,0),t.lookAt(i),t.rotation.z=0,t.aspect=innerWidth/innerHeight,t.fov=u.fov0=Ls(t.aspect),n(),t.updateProjectionMatrix(),u.on=!0,c();let x=document.getElementById("c-cam");x&&(x.value="fly")}let p=1.33;function _(){w(),t.position.lerpVectors(i,r,p),d.target.copy(i)}return{camera:t,controls:d,heroFov:Ls,HORIZON:o,applyHorizon:n,HERO_POS:r,HERO_TARGET:i,DEFAULT_PULLBACK:p,LOOKAT:l,setCamMode:m,restoreHero:w,restoreDefault:_,bindFly:f}}var Ts=.125,bg=.1,qc=[.1,.26],lr=14;function Sg(e,t){let o=e.attributes.position,n=new K,r=new Uint8Array(o.count);for(let i=0;i<o.count;i++)n.fromBufferAttribute(o,i).applyMatrix4(t),r[i]=Ef.some(([a,s,d,y,u])=>Math.hypot(n.x-a-d*(n.y-u),n.z-s-y*(n.y-u))<.125)?1:0;return i=>{let a=i.array,s=[];for(let d=0;d<a.length;d+=3)r[a[d]]&&r[a[d+1]]&&r[a[d+2]]&&s.push(a[d],a[d+1],a[d+2]);return new be(new a.constructor(s),1)}}function Zh(e){let t,o=new Promise(r=>{t=r}),n={mesh:null,pending:null,worker:null,sim:null,inFlight:!1,clock:0,shown:0,asked:0,newest:0,fresh:!0,pace:1,late:Ts,states:new Array(lr).fill(null),beats:new Float64Array(lr),back:[],eye:null,who:[0,0,0,0,0],start(){if(n.begun)return;if(n.begun=!0,!e.url||typeof Worker>"u")return void n.onPage();let r;try{r=new Worker(e.url,{type:"module"})}catch(i){return console.warn("no cloth worker, solving on the page",i),void n.onPage()}r.onmessage=({data:i})=>{i.type==="ready"?t(i):n.known(i.beat,new Float32Array(i.data))},r.onerror=i=>{console.warn("the cloth worker failed, solving on the page",i.message||i),n.worker=null,n.inFlight=!1,n.onPage()},r.postMessage({type:"init",dir:e.dir,top:e.top}),n.worker=r},async onPage(){let{createBeats:r}=await lt(()=>import("./cloth-sim-6VVV37NH.js"),"the washing");n.clock=n.shown=n.asked=n.newest=0,n.states.fill(null),n.sim=r(e,(i,a)=>n.known(i,a)),t(n.sim.sim.shape())},async prepare(r){n.start();let i=await o;return r.updateWorldMatrix(!0,!1),n.hang(r,i)},hang(r,{near:i,far:a,farther:s,lies:d,sewn:y,folds:u,across:c,down:f,first:l}){let m=new je,w=l.length/Sf,p=new Float32Array(w*3),_=new Float32Array(w*3);m.setAttribute("position",new be(p,3)),m.setAttribute("normal",new be(_,3)),m.setAttribute("aCloth",new be(d,4)),m.setAttribute("aSewn",new be(y,4)),m.setAttribute("aFold",new be(u,3,!0)),m.setAttribute("aAcross",new be(c,3,!0)),m.setAttribute("aDown",new be(f,3,!0)),m.setIndex(new be(i,1)),m.boundingSphere=new go(new K(dt.mid[0],$n(0)-.5,dt.mid[1]),3.7);let x=n.mesh=new De(m,r.material);return x.name="The washing",x.userData={keepPainted:!0,shadowDynamic:!0,dynamic:!0,lod:{near:m.index,far:new be(a,1),sun:new be(s,1),on:"near"}},n.levels=[{error:.0045,from:20,index:x.userData.lod.far}],n.count=w,n.first=l,n.show(l),n.posts=Sg(r.geometry,r.matrixWorld),r.geometry.index&&r.geometry.setIndex(n.posts(r.geometry.index)),x},show(r){let i=n.mesh.geometry.attributes.position,a=n.mesh.geometry.attributes.normal,s=i.array,d=a.array;for(let y=0,u=0;u<s.length;y+=6,u+=3)s[u]=r[y],s[u+1]=r[y+1],s[u+2]=r[y+2],d[u]=r[y+3],d[u+1]=r[y+4],d[u+2]=r[y+5];i.needsUpdate=a.needsUpdate=!0},known(r,i){let a=Math.floor(n.shown/Vn)-1;for(let s=0;s<lr;s++)n.states[s]&&(n.beats[s]<a||s===r%lr)&&(n.back.push(n.states[s].buffer),n.states[s]=null);n.states[r%lr]=i,n.beats[r%lr]=r,n.newest=r,r>=n.asked&&(n.inFlight=!1)},at(r){return r>0?n.states[r%lr]:n.first},passer(r){let i=n.who,a=n.eye;if(!a||!(r>0))return;let s=a.x-dt.mid[0],d=a.z-dt.mid[1],y=Math.max(0,Math.abs(s*dt.along[0]+d*dt.along[1])-2.6),u=Math.hypot(y,s*dt.across[0]+d*dt.across[1]),c=a.y>$n(0)+1.2?0:Math.min(1,Math.max(0,(2.4-u)/.9)),f=Math.min(1,r*6),l=i[4]>.01?(a.x-i[0])/r:0,m=i[4]>.01?(a.z-i[1])/r:0,w=Math.max(1,Math.hypot(l,m)/2.2);i[2]+=(l/w-i[2])*f,i[3]+=(m/w-i[3])*f,i[0]=a.x,i[1]=a.z,i[4]+=(c-i[4])*f,i[4]<.002&&(i[4]=0)},step(r){if(!n.mesh||!(n.worker||n.sim))return;r=Math.min(r,bg),n.passer(r);let i=!!n.seen&&!n.seen();if(i&&n.clock>8){n.fresh=!0;return}let a=(qc[1]-(n.clock-n.newest*Vn))/(qc[1]-qc[0]);n.pace+=((a>1?1:a<0?0:a)-n.pace)*Math.min(1,r*4),n.pace>.995&&(n.pace=1),r*=n.pace,n.clock+=r;let s=Math.floor(n.clock/Vn+1e-6);if(!n.inFlight&&s>n.asked){let[M,L]=e.state(),A=n.who,R=n.back;n.back=[],n.asked=Math.min(s,n.asked+3),n.inFlight=!0;let T={type:"beat",to:n.asked,now:n.clock,U:M,adv:L,who:[A[0]+A[2]*n.late,A[1]+A[3]*n.late,A[2],A[3],A[4]],back:R,fresh:n.fresh};n.fresh=!1,n.worker?n.worker.postMessage(T,R):n.sim.ask(T)}let d=(n.newest-1)*Vn,y=n.clock-d;y>n.late?n.late=Math.min(y+.012,.34):n.late+=(Ts-n.late)*r*.04,n.late-Ts<5e-4&&(n.late=Ts);let u=n.clock-n.late-n.shown-r;if(n.shown=Math.max(n.shown,Math.min(d,Math.abs(u)<1e-4?n.clock-n.late:n.shown+r*(1+Math.max(-.35,Math.min(.2,u*2))))),i||!(n.shown>0))return;let c=Math.min(Math.floor(n.shown/Vn+1e-9),n.newest-2),f=n.shown/Vn-c,l=n.at(c-1),m=n.at(c),w=n.at(c+1),p=n.at(c+2);if(!l||!m||!w||!p)return;let _=f*f,x=_*f,g=-.5*x+_-.5*f,v=1.5*x-2.5*_+1,b=-1.5*x+2*_+.5*f,S=.5*x-.5*_,E=n.mesh.geometry.attributes.position,k=n.mesh.geometry.attributes.normal,z=E.array,h=k.array;for(let M=0,L=0;L<z.length;M+=6,L+=3)z[L]=l[M]*g+m[M]*v+w[M]*b+p[M]*S,z[L+1]=l[M+1]*g+m[M+1]*v+w[M+1]*b+p[M+1]*S,z[L+2]=l[M+2]*g+m[M+2]*v+w[M+2]*b+p[M+2]*S,h[L]=m[M+3]+(w[M+3]-m[M+3])*f,h[L+1]=m[M+4]+(w[M+4]-m[M+4])*f,h[L+2]=m[M+5]+(w[M+5]-m[M+5])*f;E.needsUpdate=k.needsUpdate=!0}};return n}function Qh({islandTop:e,clothWorkerUrl:t,syncCloth:o,field:n=[160,80]}){let r={t:{value:0},on:!0,spd:{value:1.8},gust:{value:new K(.9207,.3903,0)}},i=e;function a(g,v){let b=Math.sin(g*127.1+v*311.7)*43758.5453;return b-Math.floor(b)}let s=new Float64Array(256*6).fill(NaN);function d(g,v,b){s[g]=v,s[g+1]=b,s[g+2]=a(v,b),s[g+3]=a(v+1,b),s[g+4]=a(v,b+1),s[g+5]=a(v+1,b+1)}function y(g,v){let b=((v&15)*16+(g&15))*6;return(s[b]!==g||s[b+1]!==v)&&d(b,g,v),b+2}function u(g,v){let b=Math.floor(g),S=Math.floor(v),E=g-b,k=v-S;E=E*E*(3-2*E),k=k*k*(3-2*k);let z=y(b,S),h=s[z],M=s[z+1],L=s[z+2],A=s[z+3];return(h*(1-E)+M*E)*(1-k)+(L*(1-E)+A*E)*k}let c=new Float64Array(8),f=(g,v)=>{c[g]=s[v],c[g+1]=s[v+1],c[g+2]=s[v+2],c[g+3]=s[v+3]},l=sa.toHalfFloat;function m(){let g=0,v=0;for(;g===0;)g=Math.random();for(;v===0;)v=Math.random();return Math.sqrt(-2*Math.log(g))*Math.cos(2*Math.PI*v)}let w={x:NaN,y:NaN,z:NaN},p={dir:new ke(.92,.39).normalize(),mean:1.8,U:1.8,adv:0,step(g){let b=.42*Math.sqrt(Math.max(this.mean,.3)/3);this.U+=.18*(this.mean-this.U)*g+b*Math.sqrt(g)*m(),this.U=Math.max(0,Math.min(this.U,this.mean*1.6+.5)),this.adv+=this.U*.85*g,r.spd.value=this.U,r.gust.value.set(this.dir.x,this.dir.y,this.adv*1.7)},at(g,v,b,S){return w.x=g,w.y=v,w.z=b,this.atPoint(w,S)},atPoint({x:g,y:v,z:b},S){let E=this.dir,k=g*E.x+b*E.y-this.adv,z=-g*E.y+b*E.x,h=u(k*.04,z*.1),M=u(k*.17+7.3,z*.24-3.1),L=.45+1*h+.35*(M-.5),A=.55+.45*Math.min(Math.max((v-i+.4)/5,0),1),R=this.U*L*A,T=(M-.5)*.45,W=Math.cos(T),H=Math.sin(T);return S.x=R*(E.x*W-E.y*H),S.y=R*(E.x*H+E.y*W),S}},_={W:n[0],H:n[1],box:null,tex:null,d:null,v:null,w0:null,uMin:{value:new ke},uSize:{value:new ke(1,1)},uTex:{value:null},uLean:{value:10},uFlut:{value:.03},init(g){this.box=g;let v=this.W*this.H;this.d=new Float32Array(v*2),this.v=new Float32Array(v*2),this.w0=new Float32Array(v);for(let b=0;b<this.H;b++)for(let S=0;S<this.W;S++)this.w0[b*this.W+S]=2*Math.PI*(1.15+.09*(u(S*.11,b*.13)-.5));this.data=new Uint16Array(v*4),this.tex=new bo(this.data,this.W,this.H,Yo,Wo),this.tex.minFilter=this.tex.magFilter=jt,this.tex.wrapS=this.tex.wrapT=ai,this.tex.needsUpdate=!0,this.uTex.value=this.tex,this.uMin.value.set(g.min.x,g.min.z),this.uSize.value.set(g.max.x-g.min.x,g.max.z-g.min.z)},step(g){if(!this.box)return;let{W:v,H:b,d:S,v:E,w0:k,data:z}=this,h=this.uSize.value.x/v,M=this.uSize.value.y/b,L=this.uMin.value.x,A=this.uMin.value.y,R=.38,T=.7,W=.16,H=3,D=p.dir.x,I=p.dir.y,P=p.adv,G=p.U,B=.55+.45*Math.min(Math.max((i+.4-i+.4)/5,0),1),N=.35,C=(1-N)*1.05*p.mean*p.mean*B*B,O=T*C*D,U=T*C*I,$=T*N,re=NaN,le=NaN,Q=NaN,oe=NaN;for(let te=0;te<b;te++){let J=A+(te+.5)*M,he=J*I,X=J*D;for(let ee=0;ee<v;ee++){let Y=te*v+ee,Z=Y*2,ce=L+(ee+.5)*h,pe=ce*D+he-P,ge=-ce*I+X,me=pe*.04,j=ge*.1,ne=Math.floor(me),se=Math.floor(j);me-=ne,j-=se,me=me*me*(3-2*me),j=j*j*(3-2*j),(ne!==re||se!==le)&&(re=ne,le=se,f(0,y(ne,se)));let we=(c[0]*(1-me)+c[1]*me)*(1-j)+(c[2]*(1-me)+c[3]*me)*j;me=pe*.17+7.3,j=ge*.24-3.1,ne=Math.floor(me),se=Math.floor(j),me-=ne,j-=se,me=me*me*(3-2*me),j=j*j*(3-2*j),(ne!==Q||se!==oe)&&(Q=ne,oe=se,f(4,y(ne,se)));let ye=(c[4]*(1-me)+c[5]*me)*(1-j)+(c[6]*(1-me)+c[7]*me)*j,Ne=G*(.45+1*we+.35*(ye-.5))*B,Te=(ye-.5)*.45,Se=Math.cos(Te),Ee=Math.sin(Te),Re=Ne*(D*Se-I*Ee),Ve=Ne*(D*Ee+I*Se),Ue=Math.sqrt(Re*Re+Ve*Ve),Ye=k[Y],Vt=ee>0?Z-2:Z,ut=ee<v-1?Z+2:Z,Wt=te>0?Z-2*v:Z,$t=te<b-1?Z+2*v:Z,Ho=S[Vt]+S[ut]+S[Wt]+S[$t]-4*S[Z],Fn=S[Vt+1]+S[ut+1]+S[Wt+1]+S[$t+1]-4*S[Z+1],In=O+$*Ue*Re-Ye*Ye*S[Z]-2*R*Ye*E[Z]+H*Ho,bn=U+$*Ue*Ve-Ye*Ye*S[Z+1]-2*R*Ye*E[Z+1]+H*Fn;E[Z]+=In*g,E[Z+1]+=bn*g,S[Z]+=E[Z]*g,S[Z+1]+=E[Z+1]*g;let Xo=Math.sqrt(S[Z]*S[Z]+S[Z+1]*S[Z+1]);Xo>W&&(S[Z]*=W/Xo,S[Z+1]*=W/Xo),z[Y*4]=l(S[Z]),z[Y*4+1]=l(S[Z+1]),z[Y*4+2]=l(Ue)}}this.tex.needsUpdate=!0}},x=Zh({url:o?null:t,dir:p.dir.toArray(),top:i,state:()=>[p.U,p.adv]});return{WIND:r,Wind:p,Grass:_,Cloth:x}}function Jh({onReport:e,onEnd:t}){let o=document.getElementById("loading"),n=o&&o.querySelector(".fill"),r=o&&o.querySelector(".pct"),i=-1,a=0,s=0,d=0,y="loading",u=l=>{if(!Number.isFinite(l))return;a=Math.max(a,Math.min(1,l));let m=a===1?100:Math.min(99,Math.round(a*100));m!==i&&(i=m,o?.report?.(m),n&&(n.style.transform="scaleX("+m/100+")"),r&&(r.textContent=m+"%"),o&&o.setAttribute("aria-valuenow",String(m)))},c=l=>{Number.isFinite(l)&&(s=Math.max(s,l),u(s))},f=l=>{clearInterval(d),d=setInterval(()=>{if(a>=l-5e-4){clearInterval(d);return}u(Math.max(s,a+(l-a)*.08))},120)};return u(.02),e(l=>{if(l.type==="progress"&&l.total)c(.02+.43*Math.min(1,l.loaded/l.total));else if(l.type==="stage"){let m={decoding:[.45,.6],building:[.6,.76],expanding:[.78,.803],warming:[.76,.99]}[l.stage];m&&typeof l.frac=="number"?(clearInterval(d),c(m[0]+(m[1]-m[0])*Math.min(1,l.frac))):m&&(c(m[0]),f(l.stage==="warming"?.855:m[1]))}else l.type==="ready"&&(clearInterval(d),c(1))}),addEventListener("message",l=>{l.origin!==location.origin||l.source!==window.parent||!l.data||y==="done"||l.data.isola==="progress"&&typeof l.data.f=="number"&&c(Math.min(.99,l.data.f))}),{ready(){y!=="done"&&(y="done",clearInterval(d),t())},get state(){return y}}}var e2=e=>(e=Math.min(1,Math.max(0,e)),e*e*(3-2*e)),Gc=e=>Math.atan2(Math.sin(e),Math.cos(e)),_g=1.9;function t2({camera:e,canvas:t,FLY:o,moving:n,groundY:r,trunk:i,onChange:a,enabled:s,lens:d=()=>{}}){let y={up:1.2,ahead:.1,lean:.46,dip:.2,nod:.09,wide:{fov:48,pitch:.052},tall:{fov:64,pitch:.067},open:40.2,near:.12,down:-1.15,high:.75},u=(X=innerWidth/innerHeight)=>{let ee=e2((X-.5)/1.1),Y=y.tall,Z=y.wide,ce=Y.fov+(Z.fov-Y.fov)*ee,pe=2*Math.atan(Math.tan(y.open*Math.PI/180)/X)*180/Math.PI;return{fov:Math.min(ce,Math.max(32,pe)),pitch:Y.pitch+(Z.pitch-Y.pitch)*ee}},c=0,f=null,l=()=>f?f.lens(innerWidth/innerHeight):u(),m=X=>{X===c&&!X||(c=X,d(X,l().fov,y.near))},w=null,p=[],_="free",x=null,g=new ff,v=new ke;function b(X){X.updateWorldMatrix(!0,!1);let ee=X.geometry;ee.boundingBox||ee.computeBoundingBox();let Y=ee.boundingBox.clone(),Z=ee.attributes.position,ce=-1/0,pe=new K,ge=(Y.max.x-Y.min.x)*.2,me=(Y.min.z+Y.max.z)/2;if(Z&&Z.array)for(let we=0;we<Z.count;we++)pe.fromBufferAttribute(Z,we),Math.abs(pe.x)<ge&&pe.z>me&&pe.y>ce&&(ce=pe.y);Number.isFinite(ce)||(ce=Y.min.y+(Y.max.y-Y.min.y)*.4);let j=X.matrixWorld.clone(),ne=new K(0,ce,me+(Y.max.z-me)*.15).applyMatrix4(j),se=new K().setFromMatrixColumn(j,2);se.y=0,se.normalize(),w={mat:j,inv:j.clone().invert(),bb:Y,seat:ne,fwd:se}}function S(X,ee=0){X.updateWorldMatrix(!0,!1);let Y=X.geometry;Y.boundingBox||Y.computeBoundingBox();let Z=Y.boundingBox.clone();ee&&Z.expandByScalar(-ee),p.push({inv:X.matrixWorld.clone().invert(),bb:Z})}let E=new K,k=new K,z=new Qe,h=new V0,M=new K;function L(X,ee,Y,Z,ce){if(E.copy(Y.origin).applyMatrix4(X),k.copy(Y.direction).transformDirection(X),z.copy(ee),Z){let pe=new K().setFromMatrixColumn(ce,0).length(),ge=new K().setFromMatrixColumn(ce,1).length(),me=new K().setFromMatrixColumn(ce,2).length();z.min.x-=Z/pe,z.max.x+=Z/pe,z.min.y-=Z/ge,z.max.y+=Z/ge,z.min.z-=Z/me,z.max.z+=Z/me}return h.set(E,k),h.intersectBox(z,M)?M.applyMatrix4(X.clone().invert()).distanceTo(Y.origin):1/0}function A(X,ee,Y){if(!w||!s())return!1;let Z=t.getBoundingClientRect();v.set((X-Z.left)/Z.width*2-1,-((ee-Z.top)/Z.height)*2+1),e.updateMatrixWorld(),g.setFromCamera(v,e);let ce=g.ray,pe=w.seat.distanceTo(ce.origin),ge=Z.height/2/Math.tan(e.fov*Math.PI/360),me=Math.max(.05,(Y?14:4)*pe/ge),j=L(w.inv,w.bb,ce,me,w.mat);if(!Number.isFinite(j))return!1;for(let ne of p)if(L(ne.inv,ne.bb,ce,0,null)<j-.3)return!1;if(i()){let ne=i(),se=ce.origin.x-ne.x,we=ce.origin.z-ne.z,ye=ce.direction.x,Ne=ce.direction.z,Te=ye*ye+Ne*Ne,Se=2*(se*ye+we*Ne),Ee=se*se+we*we-.6*.6,Re=Se*Se-4*Te*Ee;if(Te>1e-9&&Re>0){let Ve=(-Se-Math.sqrt(Re))/(2*Te);if(Ve>0&&Ve<j-.3&&ce.origin.y+ce.direction.y*Ve<ne.top)return!1}}return!0}let R=(X,ee,Y,Z=new K)=>Z.set(w.seat.x+w.fwd.x*Y-w.fwd.z*X,w.seat.y+ee,w.seat.z+w.fwd.z*Y+w.fwd.x*X),T=()=>Math.atan2(-w.fwd.x,-w.fwd.z);function W(X,ee,Y=new K){R(0,y.up+Math.sin(ee)*y.nod,y.ahead,Y);let Z=y.lean+y.dip*e2((-ee-.15)/.75);return Y.x+=Math.sin(X)*Z,Y.z+=Math.cos(X)*Z,Y}let H=()=>{let X=T(),{pitch:ee}=u();return{pos:W(X,ee),yaw:X,pitch:ee}};function D(){let X=new K;w.mat.decompose(new K,new Bt,X);let ee=w.seat.clone().applyMatrix4(w.inv),Y=R(0,0,(w.bb.max.z-ee.z)*X.z+_g+.35),Z=i();if(Z){let ce=Y.x-Z.x,pe=Y.z-Z.z,ge=Math.hypot(ce,pe);if(ge<Z.r+.2){let me=(Z.r+.2)/Math.max(ge,.001);Y.x=Z.x+ce*me,Y.z=Z.z+pe*me}}return Y.y=Math.max(1.2,r(Y.x,Y.z)+1.8),{pos:Y,yaw:o.yaw,pitch:Math.max(-.1,Math.min(.2,o.pitch))}}let I=X=>(X=Math.pow(X,.85),X*X*X*(X*(6*X-15)+10));function P(X){let ee=0;for(let me=1;me<X.length;me++)ee+=Math.hypot(X[me].x-X[me-1].x,X[me].z-X[me-1].z);let Y=Math.min(600,Math.max(8,Math.ceil(ee/.08))),Z=ee/Y,ce=[X[0]],pe=1,ge=0;for(let me=1;me<Y;me++){let j=X[pe-1],ne=X[pe],se=Math.hypot(ne.x-j.x,ne.z-j.z);for(;me*Z-ge>se&&pe<X.length-1;)ge+=se,pe++,j=ne,ne=X[pe],se=Math.hypot(ne.x-j.x,ne.z-j.z);let we=(me*Z-ge)/(se||1);ce.push({x:j.x+(ne.x-j.x)*we,z:j.z+(ne.z-j.z)*we})}if(ce.push(X.at(-1)),X.length>2)for(let me=Math.ceil(2*(.4/Z)**2)+6;me--;){let j=ce[0];for(let ne=1;ne<Y;ne++){let se=ce[ne];ce[ne]={x:se.x*.5+(j.x+ce[ne+1].x)*.25,z:se.z*.5+(j.z+ce[ne+1].z)*.25},j=se}}return{p:ce,L:ee}}let G=.8,B=new K;function N(X,ee,Y,Z,ce=Gc(ee.yaw-o.yaw)){let pe=(Z==="seated"?o.vel:B).clone().setY(0).clampLength(0,3);B.set(0,0,0),x={lens:c,T:Y,from:{y:e.position.y,yaw:o.yaw,pitch:o.pitch},turn:ce,end:ee,way:Y?P([{x:e.position.x,z:e.position.z},...X,{x:ee.pos.x,z:ee.pos.z}]):null,coast:pe,t:0,next:Z}}function C(X){let ee=X.x-w.seat.x,Y=X.z-w.seat.z,Z=w.fwd,ce=-ee*Z.z+Y*Z.x,pe=ee*Z.x+Y*Z.z,ge=i(),me=ce<0?-1:1,j=[];if(pe<.9&&!(Math.abs(ce)<1.2&&pe>.2)){if(ge){let ne=R(me*2.1,0,-.3),se=ne.x-X.x,we=ne.z-X.z,ye=Math.min(1,Math.max(0,((ge.x-X.x)*se+(ge.z-X.z)*we)/(se*se+we*we||1)));Math.hypot(X.x+se*ye-ge.x,X.z+we*ye-ge.z)<1.1&&(me=-me)}(Math.abs(ce)<1.6||pe<-.6)&&j.push(R(me*2.15,0,-.3)),j.push(R(me*1.35,0,.95))}else pe>1.1&&j.push(R(Math.max(-.5,Math.min(.5,ce)),0,.9));return{list:j,way:me}}function O(){let{list:X,way:ee}=C(e.position),Y=H(),Z=Gc(Y.yaw-o.yaw);Math.abs(Z)>2.6&&Z*ee>0&&(Z-=ee*2*Math.PI);let ce=0,pe=e.position;for(let ge of[...X,Y.pos])ce+=Math.hypot(ge.x-pe.x,ge.z-pe.z),pe=ge;N(X,Y,Math.min(7.2,Math.max(2.9,1.6+.85*Math.pow(ce,.62),2.2+.75*Math.abs(Z))),"seated",Z)}function U(X,ee=null){if(!(!(w||ee)||_==="in"||_==="seated")){if(f=ee,_="in",a(!0),f){let Y=f.pose(innerWidth/innerHeight),Z=Gc(Y.yaw-o.yaw);N([],Y,X?0:f.lasts(e.position.distanceTo(Y.pos),Math.abs(Z)),"seated",Z),X&&re(0);return}X?(N([],H(),0,"seated"),re(0)):O()}}function $(){if(_!=="seated"&&_!=="in")return;if(f){N([],f.out(o),f.up,"free"),_="out",a(!1);return}let X=_==="seated"||e.position.distanceTo(w.seat)<1.6,ee=D(),Y=X?[]:C(e.position).list;N(Y,ee,X?1.7:2.2,"free"),_="out",a(!1)}function re(X){if(_!=="free"){if((_==="seated"||_==="in")&&n()&&$(),o.vel.set(0,0,0),x){let ee=x;ee.t=Math.min(ee.T,ee.t+X);let Y=ee.T>0?ee.t/ee.T:1,Z=I(Y),{from:ce,end:pe}=ee;if(Y<1){let{p:ge}=ee.way,me=ee.t<G?ee.t*(1-ee.t/G)**3:0,j=Z*(ge.length-1),ne=Math.min(ge.length-2,Math.floor(j)),se=j-ne;B.copy(e.position),e.position.set(ge[ne].x+(ge[ne+1].x-ge[ne].x)*se+ee.coast.x*me,ce.y+(pe.pos.y-ce.y)*Z,ge[ne].z+(ge[ne+1].z-ge[ne].z)*se+ee.coast.z*me),X>0&&B.subVectors(e.position,B).divideScalar(X),o.yaw=ce.yaw+ee.turn*Z,o.pitch=ce.pitch+(pe.pitch-ce.pitch)*Z}else e.position.copy(pe.pos),o.yaw=ce.yaw+ee.turn,o.pitch=pe.pitch,B.set(0,0,0);o.lookX=o.lookY=0,m(ee.lens+((ee.next==="seated"?1:0)-ee.lens)*Z),e.rotation.set(o.pitch,o.yaw,0,"YXZ"),ee.t>=ee.T&&(_=ee.next,x=null,f&&(_==="free"?f=null:f.settle()));return}_==="seated"&&(m(1),f?f.keep(o,X,e.position):(o.pitch=Math.max(y.down,Math.min(y.high,o.pitch)),W(o.yaw,o.pitch,e.position)),e.rotation.set(o.pitch,o.yaw,0,"YXZ"))}}let le=null,Q=null,oe=0,te=0,J=!1;t.addEventListener("pointerdown",X=>{X.isPrimary&&X.button===0&&(Q={id:X.pointerId,x:X.clientX,y:X.clientY,t:performance.now()})}),addEventListener("pointerup",X=>{let ee=Q;if(Q=null,!ee||X.pointerId!==ee.id)return;let Y=X.pointerType!=="mouse",Z=Y?12:6;Math.hypot(X.clientX-ee.x,X.clientY-ee.y)>Z||performance.now()-ee.t>600||(_==="free"&&A(X.clientX,X.clientY,Y)?U(!1):_==="free"&&le&&(v.set(X.clientX/innerWidth*2-1,1-X.clientY/innerHeight*2),e.updateMatrixWorld(),g.setFromCamera(v,e),le.hit(g.ray)&&U(!1,le)))}),t.addEventListener("pointermove",X=>{if(X.pointerType!=="mouse"||X.buttons){J&&he(!1);return}let ee=X.clientX,Y=X.clientY,Z=()=>{oe=performance.now(),he(_==="free"&&A(ee,Y,!1))};clearTimeout(te),performance.now()-oe>60?Z():te=setTimeout(Z,60)}),t.addEventListener("pointerleave",()=>he(!1));function he(X){X!==J&&(J=X,document.body.classList.toggle("over-bench",X))}return{addBench:b,addOccluder:S,get offer(){return le},set offer(X){le=X},tick:re,sit:U,stand:$,pose:H,headAt:W,holds:()=>_!=="free",release(){_!=="free"&&(_="free",x=null,m(0),a(!1),f=null)},refit(){c&&d(c,l().fov,y.near)},lens:u,get state(){return _},get place(){return f},ready:()=>!!w&&s(),far:X=>w?Math.hypot(X.x-w.seat.x,X.z-w.seat.z):1/0,get info(){return w&&{seat:w.seat.toArray(),fwd:w.fwd.toArray(),ground:r(w.seat.x,w.seat.z)}},LOOK:y}}function o2(e,t){let o=e.matrixWorld.clone().invert(),n=new Le,r=Bi(o),i=new Ot,a=new Qe,s=new K,d=new K,y=[],u=new WeakMap;function c(p){if(!p.isPerspectiveCamera||p.isArrayCamera||!e.visible)return 0;p.updateWorldMatrix(!0,!1),n.multiplyMatrices(o,p.matrixWorld),s.setFromMatrixPosition(n);let _=s.z>t.z[1]?1:s.z<t.z[0]?-1:0;if(!_||s.y<.2||s.y>3.2)return 0;let x=t.z[_>0?1:0];if(Math.abs(s.z-x)>5)return 0;n.multiply(p.projectionMatrixInverse);for(let g=0;g<4;g++)if(d.set(g&1?1:-1,g&2?1:-1,-1).applyMatrix4(n),(d.z-x)*_<.1||(d.sub(s),d.z*_>=0)||(d.multiplyScalar((x-.4*_-s.z)/d.z).add(s),!(d.x>t.x[0]+.6&&d.x<t.x[1]-.6&&d.y>-.35&&d.y<3.3)))return 0;return _}function f(p){p?.visible&&(p.visible=!1,y.push(p))}function l(p,_){if(!p.visible||p.castShadow||!p.geometry.boundingBox)return;let x=u.get(p);x||(p.updateWorldMatrix(!0,!1),x=p.geometry.boundingBox.clone().applyMatrix4(n.multiplyMatrices(o,p.matrixWorld)),u.set(p,x)),(_>0?x.max.z<t.z[1]-1.5:x.min.z>t.z[0]+1.5)&&f(p)}function m(p,_,x,g){let v=c(p);if(v){if(f(_),g){n.multiplyMatrices(p.projectionMatrix,p.matrixWorldInverse).multiply(e.matrixWorld),i.setFromProjectionMatrix(n);let b=t.z[v>0?1:0],S=(E,k)=>{!E.visible||!E.geometry.boundingBox||(a.copy(r.local(E,k)),v>0?a.min.z=Math.max(a.min.z,b-.45):a.max.z=Math.min(a.max.z,b+.45),(a.isEmpty()||!i.intersectsBox(a))&&r.omit(E))};for(let{mesh:E,drift:k}of g)S(E,k);for(let E of x)S(E.mesh,1.05);return}for(let b of x)l(b.mesh,v)}}function w(){for(r.end();y.length;)y.pop().visible=!0}return{covered:c,begin:m,end:w}}var n2=[.003,.006],Uc=6e3;function r2({camera:e,size:t=512,share:o=.05,knobs:n={}}){let r=[],i=[],a=new K,s=new K;function d(c,f=0){c.geometry.boundingSphere||c.geometry.computeBoundingSphere(),r.some(l=>l.o===c)||r.push({o:c,least:f})}function y(){if(n.lakeLevels===!1)return;let c=.5*t*Math.abs(e.projectionMatrix.elements[5])/o;for(let{o:f,least:l}of r){let m=f.geometry,w=m.index,p=m.boundingSphere;f.getWorldScale(s);let _=a.copy(p.center).applyMatrix4(f.matrixWorld).distanceTo(e.position)-p.radius*Math.max(s.x,s.y,s.z),x=w;for(let{error:g,index:v}of f.userData.lod?.fine||[])v.count<x.count&&(g<=l||_>g*c)&&(x=v);x!==w&&(i.push(f,w),m.setIndex(x))}}function u(){for(;i.length;){let c=i.pop();i.pop().geometry.setIndex(c)}}return{add:d,mirror:y,main:u,list:r}}var Vc=5e4,a2=e=>e.isInterleavedBufferAttribute?e.data:e,$c=e=>{let t=e.getWorldScale(new K);return Math.max(t.x,t.y,t.z)||1};function i2(e,t){let o=new Set;for(let r of t){for(let i of Object.values(r.geometry.attributes))o.add(a2(i));r.geometry.index&&o.add(r.geometry.index)}let n=[];return e.traverse(r=>{r.isMesh&&r.geometry&&Object.values(r.geometry.attributes).some(i=>o.has(a2(i)))&&n.push(r)}),n}function s2(e,t,{workerUrl:o,ratio:n=.2,error:r=.03,far:i=null,farOnly:a=[],keep:s=new Set}){return new Promise((d,y)=>{let u;try{u=new Worker(o,{type:"module"})}catch(p){y(p);return}let c=[],f=performance.now(),l=0,m=(p,_,x,g)=>{let v=p.geometry,b=v.index,S=v.attributes.position;if(!b||!b.array||!S||v.groups.length)return;let E=S.count,k=new Float32Array(E*3);for(let h=0;h<E;h++)k[h*3]=S.getX(h),k[h*3+1]=S.getY(h),k[h*3+2]=S.getZ(h);let z=new Uint32Array(b.array);c.push({id:l,o:p,level:_,before:z.length/3,n:E}),u.postMessage({id:l++,index:z,positions:k,target:Math.max(3,Math.floor(z.length*x/3)*3),error:g/$c(p),lock:_==="near"},[z.buffer,k.buffer])};for(let p of e)m(p,"near",p.userData.lightenRatio||n,p.userData.lightenError||r),i&&m(p,"far",i.ratio,i.error);if(i)for(let p of a)m(p,"far",i.ratio,i.error);if(!c.length){u.terminate(),d([]);return}let w=new Map;u.onerror=p=>{u.terminate(),y(p.error||new Error(p.message))},u.onmessage=({data:{id:p,index:_}})=>{if(w.set(p,_),w.size<c.length)return;u.terminate();for(let v of t)v.geometry.dispose();let x=new Map;for(let v of c){let b=w.get(v.id),S=new be(v.n<=65536?new Uint16Array(b):b,1),E=v.o.userData.lod||(v.o.userData.lod={near:v.o.geometry.index,far:null,on:"near"});v.level==="near"?(v.o.geometry.setIndex(S),E.near=S):E.far=S;let k=x.get(v.o)||x.set(v.o,[v.o.name,v.before,v.before,v.before]).get(v.o);k[v.level==="near"?2:3]=b.length/3}for(let v of t)s.has(v.geometry)||Lr(v,new Set);let g=[...x.values()];g.forEach(v=>v.push(Math.round(performance.now()-f))),d(g)}})}function Rs(e){return e.filter(t=>t.geometry.index&&t.geometry.index.array&&t.geometry.attributes.position&&!t.geometry.groups.length).map(t=>{let o=t.geometry.attributes.position,n=o.count,r=new Float32Array(n*3);for(let i=0;i<n;i++)r[i*3]=o.getX(i),r[i*3+1]=o.getY(i),r[i*3+2]=o.getZ(i);return{o:t,positions:r,index:new Uint32Array(t.geometry.index.array),n,scale:$c(t)}})}function l2(e,{workerUrl:t,ratio:o=.04,error:n=.4,fine:r=null,later:i=a=>a()}){return new Promise((a,s)=>{let d;try{d=new Worker(t,{type:"module"})}catch(l){s(l);return}let y=performance.now(),u=new Map,c=[];for(let l of e)if(l.before=l.index.length/3,o&&c.push({j:l,ratio:o,error:n}),r)for(let m of r.errors)c.push({j:l,ratio:0,error:m,fine:!0});let f=c.length;if(!f){d.terminate(),a([]);return}d.onerror=l=>{d.terminate(),s(l.error||new Error(l.message))},d.onmessage=({data:{id:l,index:m}})=>{let{j:w,error:p,fine:_}=c[l],x=new be(w.n<=65536?new Uint16Array(m):m,1),g=u.get(w)||u.set(w,[w.o.name,w.before,0]).get(w),v=w.o.userData.lod||(w.o.userData.lod={near:w.o.geometry.index,far:null,on:"near"});if(_?((g.fine||={})[p]=m.length/3,m.length<v.near.count/2&&((v.fine||=[]).push({error:p,index:x}),v.fine.sort((b,S)=>b.error-S.error))):(v.far=x,g[2]=m.length/3),--f===0){if(d.terminate(),r)for(let{o:S}of e){let{near:E,fine:k}=S.userData.lod;k&&i(()=>Xc(S,r.moving.includes(S)?k.at(-1).index:E))}let b=[...u.values()];b.forEach(S=>S.push(Math.round(performance.now()-y))),a(b)}},c.forEach(({j:l,ratio:m,error:w},p)=>{let _=c[p+1]?.j!==l,x=_?l.index:l.index.slice(),g=_?l.positions:l.positions.slice();d.postMessage({id:p,index:x,positions:g,target:Math.max(3,Math.floor(l.before*m)*3),error:w/l.scale,lock:!1},[x.buffer,g.buffer]),_&&(l.index=l.positions=null)})})}var Eg=e=>{let t=e.getWorldScale(new K),o=Math.max(t.x,t.y,t.z);return o/Math.min(t.x,t.y,t.z)<1.01?null:t.toArray().map(n=>n/o)};function jc(e){return e.filter(t=>(t.userData.lod?.near||t.geometry.index)?.array&&t.geometry.attributes.position&&!t.geometry.groups.length).map(t=>{let o=t.geometry,n=o.attributes.position.count,r=i=>{let a=new Float32Array(n*i.itemSize);for(let s=0,d=0;s<n;s++)for(let y=0;y<i.itemSize;y++)a[d++]=i.getComponent(s,y);return a};return{o:t,n,index:new Uint32Array((t.userData.lod?.near||o.index).array),positions:r(o.attributes.position),scale:$c(t),stretch:Eg(t),attributes:Object.keys(o.attributes).filter(i=>i!=="position"&&!/^(_tree_id|_height|_phase|aDye|aCloth)$/.test(i)).map(i=>({name:i,size:o.attributes[i].itemSize,array:r(o.attributes[i])}))}})}function Ua(e,t=3e3,o=()=>!1){let n=new Map,r=[];e.traverse(a=>{a.isMesh&&n.set(a.geometry,(n.get(a.geometry)||0)+1)});let i=a=>{for(;a;a=a.parent)if(a.userData.graded)return!0;return!1};return e.traverse(a=>{let s=a.geometry;!a.isMesh||!a.frustumCulled||/grass/.test(a.name)||a.isSkinnedMesh||a.isInstancedMesh||a.isBatchedMesh||s.isInstancedBufferGeometry||Array.isArray(a.material)||!s.index||(a.userData.lod?.near||s.index).count<t*3||s.groups.length||s.morphAttributes.position||s.drawRange.start||s.drawRange.count!==1/0||a.onBeforeRender!==wr.prototype.onBeforeRender||n.get(s)>1||s.userData.dynamic||a.userData.dynamic||a.userData.lod?.fine||Object.values(s.attributes).some(d=>d.isInstancedBufferAttribute||d.usage===li)||i(a)||o(a)||r.push(a)}),r}function Kc(e,{workerUrl:t,errors:o=[.003,.006,.01,.02],each:n=()=>{}}){return new Promise((r,i)=>{if(!e.length){r([]);return}let a;try{a=new Worker(t,{type:"module"})}catch(c){i(c);return}let s=[],d=performance.now(),y=0,u=()=>{let{o:c,index:f,positions:l,attributes:m,scale:w,stretch:p}=e[y];a.postMessage({mesh:{index:f,positions:l,attributes:m,scale:w,stretch:p,errors:o,keep:c.userData.keepThin??.5}})};a.onerror=c=>{a.terminate(),i(c.error||new Error(c.message))},a.onmessage=({data:c})=>{let f=e[y],l=f.o.userData.lod||={near:f.o.geometry.index,far:null,on:"near"},m=l.near.count,w=[f.o.name,f.index.length/3,m/3];c.forEach((p,_)=>{p.length>m/1.5||(m=p.length,w.push(m/3),(l.fine||=[]).push({error:o[_],index:new be(f.n<=65536?new Uint16Array(p):p,1)}))}),s.push(w),n(f),f.index=f.positions=f.attributes=null,++y<e.length?u():(a.terminate(),s.ms=Math.round(performance.now()-d),r(s))},u()})}function Xc(e,t){let o=null;e.userData.castIndex=t,e.onBeforeShadow=()=>{o=e.geometry.index,e.geometry.setIndex(t)},e.onAfterShadow=()=>{o&&e.geometry.setIndex(o),o=null}}function c2(e=!1){let t=[],o=new Float64Array(16);return{add:n=>{t.push(n)},get waiting(){return t.length},look({matrixWorld:{elements:n}}){let r=0;for(let i=0;i<16;i++)r=Math.max(r,Math.abs(n[i]-o[i])),o[i]=n[i];if(e||r>.002)for(;t.length;)t.shift()()}}}function Wn({at:e=80,back:t=65}){let o=[],n=new K,r=new K;function i(f){f.geometry.boundingSphere||f.geometry.computeBoundingSphere(),o.push(f)}let a=!1;function s(f){a=!1;for(let l of o){let m=l.userData.lod;if(!m||!m.far)continue;n.copy(l.geometry.boundingSphere.center).applyMatrix4(l.matrixWorld),l.getWorldScale(r);let w=n.distanceTo(f.position)-l.geometry.boundingSphere.radius*Math.max(r.x,r.y,r.z);m.on==="near"&&w>(m.at??e)?(l.geometry.setIndex(m.far),m.on="far",a=!0):m.on==="far"&&w<(m.back??t)&&(l.geometry.setIndex(m.near),m.on="near",a=!0)}}function d(f){return s(f),a}function y(){for(let f of o){let l=f.userData.lod;l&&l.far&&l.on==="near"&&f.geometry.setIndex(l.far)}}function u(){for(let f of o){let l=f.userData.lod;if(l&&l.far&&l.on==="near"){let m=l.drawn||l.near;f.geometry.index!==m&&f.geometry.setIndex(m)}}}function c(f,l,m=1/3){for(let w of o){let p=w.userData.lod;if(!p.fine)continue;n.copy(w.geometry.boundingSphere.center).applyMatrix4(w.matrixWorld),w.getWorldScale(r);let _=n.distanceTo(f.position)-w.geometry.boundingSphere.radius*Math.max(r.x,r.y,r.z),x=p.on==="far"?p.far:p.near;for(let{error:g,index:v,from:b=0}of p.fine)v.count<x.count&&_>(p.drawn===v?.9:1)*Math.max(b,g*l/m)&&(x=v);p.drawn=x,w.geometry.index!==x&&w.geometry.setIndex(x)}}return{add:i,update:d,meshes:o,mirror:y,main:u,eye:c}}var wn=typeof WebAssembly=="object"&&sl.supported,Ro=wn?sl:(await import("./meshopt_decoder_reference.module-4HGMMLP2.js")).MeshoptDecoder;wn||console.warn("WebAssembly is unavailable here: the world decodes in plain JS (slower)");cl();var mo="v1001",v0="9f83aca2",M2,Mg=new Promise(e=>{M2=e}),He=new URLSearchParams(location.search).has("dev");He&&document.body.classList.add("dev");var k2=Promise.resolve(Ed).then(Ru),_e=new URLSearchParams(location.search),ao=matchMedia("(hover: none) and (pointer: coarse)").matches,Ce={lodOff:!1,lodRangeOff:!1,mirrorKeep:void 0,kuwLoop:!1,shadow:0,noMirror:!1,mirrorEveryFrame:!1,shadowEveryFrame:void 0,shadowHold:!1,mirrorHold:void 0,mirrorHoldMode:"direction",shadowCache:!0};window.KNOBS=Ce;Ce.slim=pl;var dr=_e.has("capture")?null:Dd(),x0=ns&&!dr;dr&&Ld();var{WORLD_URL:z2,GLB_URL:L2,GLB_ABS:o0,GLB_BYTES:f2,halfMeadow:kg,MEADOW_URL:zg,MEADOW_ABS:Lg,MEADOW_SOURCE:Xs,MEADOW_REST_URL:Tg,MEADOW_REST_ABS:T2}=_1(_e,He,ao&&wn);window.WORLD_URL=z2;var vr=Jh({onReport:kd,onEnd:()=>{Ao.readyAt||(Ao.readyAt=performance.now()),setTimeout(()=>document.body.classList.add("ready"),ns?1800:300)}}),g0,R2=new Promise(e=>{g0=e}),A2=async e=>{let t=x0?await Td(o0,mo,f2):null;return lt(()=>Ti({url:L2,abs:o0,blob:t,size:f2,asked:e,cache:!z2&&!He&&!t?"background":!1},(o,n)=>{bt({type:"progress",loaded:o,total:n}),n-o<25e4&&g0()}),"the island",_n)},D2=e=>(console.error("island_world.glb failed to load",e),pn("The island could not load."),null),Rg=performance.now(),B2=null,u2=x0?null:new Promise(e=>{B2=e}),y0=x0?null:A2(B2).catch(D2),H2=Ff(mo),Ag=ao&&!(He&&_e.has("phonesky"))?qf(!0,v0):null;u2&&await Promise.race([u2,new Promise(e=>setTimeout(e,100))]);var xe=(()=>{try{return new Q0({powerPreference:ao?"high-performance":"default",antialias:_e.has("aa"),preserveDrawingBuffer:_e.has("capture")})}catch(e){throw pn("This browser could not start WebGL 2 for the island."),e}})();xe.debug.checkShaderErrors=He;y0||=A2().catch(D2);var n0=()=>lt(ll(()=>import("./ktx2-loader-BCE3HQLV.js"),"the texture reader"),"the texture reader",_n),N2=/island_world_phone/.test(L2),Gs=Bu(xe),W2=async(e,t)=>Gs?new Oi:Object.assign(new(await e).KTX2Loader().setWorkerLimit(ol).setTranscoderPath(new URL("./basis/",location.href).href).detectSupport(xe),{early:t}),w0=N2&&!Gs?n0():null,Dg=w0&&If();for(let e of[w0,window.GRIDS_FETCH])e?.catch(()=>{});ao&&Oc(xe,4);Lf(xe,{size:ao?512:1024});Df(xe,ao?512:1024);Af(xe);ph(xe,()=>vr.state!=="done"?!1:(c0.last&&!(dr&&performance.now()-Me.ready<6e4)&&Ad({...c0.last,hour:ho?.turn??0,bench:Ge.state!=="free"&&!Ge.place}),!0));xe.shadowMap.enabled=!0;xe.shadowMap.type=A0;var Bg=e=>lt(()=>import("./detect-gpu-N7LOP73L.js"),"the table of GPUs").then(t=>t.getGPUTier(e)),gn=!ao&&!_e.get("tier")&&!_e.has("capture")?await jn(Bg({glContext:xe.getContext(),benchmarksURL:"./gpu-benchmarks"}).catch(()=>null),"the table of GPUs",4e3):null,b0=!!(gn&&gn.type==="BENCHMARK"&&gn.tier<=1),Hg=b0||!wn;wn||console.info("no WebAssembly (the JavaScript optimizer is blocked here): the light tier");gn&&console.info(`gpu: ${gn.gpu||"?"} rank ${gn.tier} (${gn.type})${gn.fps?" (~"+gn.fps+" fps in the table)":""}${b0?" - the light tier":""}`);var O2=!1,Bo=Hh({renderer:xe,q:_e,touchFirst:ao,dev:He,knobs:Ce,mirrorTarget:()=>po&&po.userData.mirror,onDprChange:()=>{O2&&_t.resize()},light:Hg,hooks:{samples:e=>{let t=_t.samples;return _t.setSamples(e),t},kuwHalf:e=>{let t=_t.kuwaharaHalf;return _t.setKuwaharaHalf(e),t},bladeNear:e=>{let t=ei.value;return ei.value=e,Ai({near:e,far:Js.value,from:hr.value.x,to:hr.value.y,feet:el.value}),t}}}),de=Bo.memory,Ao=Bo.TIER,Ng=_e.get("bench")==="cut"?Promise.resolve(null):Am(de);de&&Oc(xe,4);window.TIER=Ao;window.applyDpr=Bo.applyDpr;Object.assign(xe.domElement.style,{display:"block",width:"100%",height:"100%",objectFit:"cover"});xe.setDrawingBufferSize(innerWidth,innerHeight,Bo.fitDpr(Bo.dpr));addEventListener("resize",Bo.requestResize);xe.toneMapping=P0;xe.outputColorSpace=xo;document.getElementById("app").appendChild(xe.domElement);var ve=new wo;_e.has("noorder")||P1(Ae,xe,ve);var r0=null,Rt=Up(),P2=e=>{let t=window.HOUSE_WALK;return t?.ajar?t.windows?.glass(e)||null:ur?.from(e.position)?ur:null},Wg=fp(ve,tn,Ce,P2,()=>u0,Rt,e=>Ce.storeys!==!1&&window.HOUSE_WALK?.ajar&&window.HOUSE_WALK.storeys?.from(e)||null,e=>r0?.from(e.position)?r0:null);ve.background=new Kt("#8b95ab");ve.fog=new J0("#98a0b2",900,3400);var a0={value:null},ti={value:new K(.84,.242,.485).normalize()},S0={value:1},m2=window.GRIDS_FETCH,yn=await lt(ll(async()=>{let e=m2||fetch("./world-grids.bin?v="+mo);m2=null;let t=await e;if(!t.ok)throw new Error("world-grids.bin "+t.status);return Tu(await t.arrayBuffer())},"the ground"),"the ground",_n).catch(e=>{throw pn("The island could not load."),e});r0=ah(yn.island);var Og=eh(yn.island),na={...yn.profile,originalGround:yn.ground},Je=m1?d1(yn.island,.02,{trunk:Jo}):null,C2=na.offsets[ae.nodes.house],Fe={state:"idle",pending:!1,door:null,load:()=>{}},kt={value:1};for(let e of Object.values(os.views))for(let t of["eye","target"])e[t][1]+=C2;var pr=[],Ys={value:Cf(new af,"./interior-warm.webp?v="+v0,"the room's paint")};de&&(Ys.value.userData.halved=!0);pr.push(Ys.value);Ys.value.colorSpace=xo;var xr=_e.has("capture")||matchMedia("(prefers-reduced-motion: reduce)").matches,Pg=!de&&(!xr||He||_e.has("capture")),Ut=Gf({scene:ve,build:v0,plate:Ag,phone:de&&!(He&&_e.get("phonesky")==="0"),visibleSun:ti,visibleSunOn:S0,billow:Pg,still:xr,halve:e=>{de?Ni(e,1024):He&&_e.get("sky")==="half"&&Ni(e,1024)}});pr.push(Ut.panoTex);Ut.billowTex&&pr.push(Ut.billowTex);a0.value=Ut.panoTex;window.SKY=Ut;var F2=Yh({canvas:xe.domElement}),{camera:ue,controls:_0,heroFov:I2,HORIZON:E0,applyHorizon:Zs,LOOKAT:Us,setCamMode:q2,restoreHero:M0,restoreDefault:G2}=F2,k0=e=>(...t)=>(Ge.release(),e(...t));window.LOOKAT=k0(Us);window.restoreHero=k0(M0);window.restoreDefault=k0(G2);var{COLLIDE:uo,groundY:rt,registerBox:d2,registerLine:Cg,buildGroundGrid:Fg,collideCamera:U2}=Dh({camera:ue,grid:yn.island}),ra=gh({groundY:rt});window.COLLIDE=uo;window.groundY=rt;var Do=Bh({camera:ue,controls:_0,groundY:rt,locked:()=>Fe.pending,canvas:xe.domElement,hud:document.getElementById("hud"),stickEl:document.getElementById("stick"),collideCamera:(e,t)=>{Ge.holds()||U2(e,t)},fov0:I2(innerWidth/innerHeight),touchFirst:ao,onHeroKey:()=>{Ge.release(),M0()}});F2.bindFly(Do);var{FLY:Nt,MOVE:i0,fly:V2,walk:$2}=Do;await new Promise(e=>setTimeout(e,0));var Gt=ju({scene:ve,camera:ue,groundY:rt,still:xr,lightTier:de,wind:()=>gt.gust.value});window.LIFE=Gt;await new Promise(e=>setTimeout(e,0));var j2=[],Za=null,Yc=(e,...t)=>{Za?Za[e](...t):j2.push([e,t])},Ig=()=>lt(()=>import("./songbird-QJSXA645.js"),"the goldfinch").then(async({createSongbird:e})=>{let t=e({scene:ve,camera:ue,groundY:rt,obstacles:uo,still:_e.has("capture"),calm:xr&&!_e.has("capture"),sunward:ti,visitor:()=>({seated:Ge.state==="seated"&&!Ge.place||at?.seated,indoors:!!window.HOUSE_WALK?.walking,free:vr.state==="done"}),hour:()=>ho?.dark?1:0});for(let[o,n]of j2)t[o](...n);t.root.visible=t.shade.visible=!1;{let o=[];for(let n of[t.root,t.shade])n.traverse(r=>r.isMesh&&o.push(r));await _t.prepare(ve,ue,o)}window.SONGBIRD=Za=t}).catch(e=>console.warn("the goldfinch did not come",e));window.MOVE=i0;var K2=()=>Do.KEYS.w||Do.KEYS.a||Do.KEYS.s||Do.KEYS.d||!!(i0.f||i0.r),Ge=t2({camera:ue,canvas:xe.domElement,FLY:Nt,groundY:rt,trunk:()=>uo.trunk,moving:K2,enabled:()=>vr.state==="done"&&Nt.on&&!Fe.pending,lens:(e,t,o)=>{E0.hold=1-e;{let n=window.HOUSE_WALK?.within?.08:uo.close?Wc:1.5;ue.near=n+(o-n)*Math.min(1,e*2.4)}ue.fov=Nt.fov0+(t-Nt.fov0)*e,Zs()},onChange:e=>{document.body.classList.toggle("seated",e),Ge.place?(Ge.place.dim(e),Gg()):qg(e)}});He&&(window.OPENING=vr,window.SEAT=Ge);var ho=null,s0=null;function qg(e){ho?ho.sit(e):e&&z0()}function z0(){return Pn?s0||=lt(()=>import("./hours-AVJVWH7S.js"),"the hours").then(({createHours:e})=>{let t=[];return ve.traverse(o=>{o.material?.name?.startsWith(ae.prefixes.houseWindow)&&o.geometry.attributes.position.count===4&&t.push(o)}),e({renderer:xe,scene:ve,camera:ue,sky:Ut,sea:po,sun:Cn,oilSun:ct,shadow:Pe,post:_t,seat:Ge,groundY:rt,panes:t,home:ve.getObjectByName(ae.nodes.house),house:()=>window.HOUSE_WALK,warpAt:to.has("warp")?o=>nv(o,Xa):null,life:Gt,phone:de,still:xr})}).then(e=>(ho=e,He&&(window.HOURS=e),e.sit(!Ge.place&&(Ge.state==="in"||Ge.state==="seated")),e)).catch(e=>{s0=null,console.warn("the hours did not load",e)}):null}var Vs=null,p2=null;function Gg(){let e=Ge.place;Pn&&(p2||=lt(()=>import("./loft-sights-ILTJ73PP.js"),"the loft's sights").then(({createLoftSights:t})=>{Vs=t({renderer:xe,scene:ve,camera:ue,sea:po,post:_t,groundY:rt,still:xr,pose:e.pose(innerWidth/innerHeight),hour:()=>ho?.turn??0,sails:()=>((ho?.on?ho.U.uDrift.value:0)+Ut.shift.value)*2*Math.PI,swell:Ut.grown,plate:Ut.panoTex,phone:de}),He&&(window.LOFTDAY=Vs)}).catch(t=>{p2=null,console.warn("the loft's sights did not load",t)}))}var Zc=null,h2=!1,Qc=null,v2=!1;function Ug(){let e=window.HOUSE_WALK?.foot>2.6;e&&!v2&&(v2=!0,lt(()=>import("./loft-seat-WCTSNEC5.js"),"the seat in the loft").then(n=>{Qc=n.loftSeat({walk:window.HOUSE_WALK,still:xr,free:()=>vr.state==="done"&&!Fe.pending,taken:()=>!!at?.busy||Oo().asks}),He&&(window.LOFTSEAT=Qc)}).catch(n=>console.warn("no cushions to sit on",n)));let t=Ge.place||(e?Qc:null),o=(t||Ge).far(ue.position);if(!t&&o<16&&!s0&&Ge.ready()&&!_e.has("capture")&&z0(),Zc)return Zc.near(o,t,ue.position);h2||!(t||o<16&&Ge.ready())||(h2=!0,lt(()=>import("./bench-prompt-CTMAQKX2.js"),"the words by the bench").then(({createBenchPrompt:n})=>{Zc=n({seat:Ge,touch:ao,taken:()=>!!at?.busy||!!window.HOUSE_WALK?.walking||Oo().asks||!!document.querySelector(".seat-chip.on")})}).catch(n=>console.warn("no words by the bench",n)))}var l0=!1,c0=Bd({camera:ue,fly:Nt,free:()=>vr.state==="done"&&Nt.on&&Ge.state==="free"&&!at?.busy&&!Fe.pending&&!window.SCROLL?.busy&&!window.HOUSE_WALK?.guiding&&!window.HOUSE_WALK?.climbing}),Cs=null,Fs=null,Ko=null,As=[],zt=[Gt.insects.mesh,Gt.insects.wings],f0,u0=[],ur=null,Ds=null,hn=Wn({at:38,back:32}),ja=Wn({at:54,back:51}),X2=Wn({at:34,back:28}),Is=Wn(de?{at:45,back:40}:{at:90,back:80}),$o=de&&wn&&!_e.has("fulldetail")?[]:null,Vg=de&&wn&&!_e.has("fulldetail"),mr=!de&&wn&&!(He&&_e.get("mirrorlod")==="0")?[]:null,Bs=mr?r2({camera:ue,knobs:Ce}):null,x2=[.003,.01],Y2=mr?Wn({at:1/0,back:-1/0}):null,Qs=de&&!_e.has("fullmeadow"),eo=[],po=null,Pn=null,Z2=Ci(2.45,na),{WIND:gt,Wind:Qa,Grass:St,Cloth:qe}=Qh({islandTop:Z2,clothWorkerUrl:new URL("./cloth-worker.js?v="+mo,import.meta.url).href,syncCloth:_e.has("syncCloth"),field:de?[96,48]:[160,80]});qe.eye=ue.position;qe.start();var{Tree:At,TREE_VOLUME:$g,BARK_DECL:jg,BARK_GIRTH:Kg}=jh({wind:()=>Qa,collide:uo}),Xg=H2.crown,Yg=H2.foot,Zg={value:new Kt(.269,.1863,.1262)},g2=null,jo=null,Q2=null,$s=null,Ja=uh(de?{keep:.4,mirrorKeep:.3,scale:1.38,mirrorScale:1.38,far:{keep:.22,from:28,to:44,scale:1.4}}:{keep:1,mirrorKeep:.56,scale:1.1,mirrorScale:1.75}),Js={value:de?.06:.25},hr={value:new ke(de?6:5,de?60:38)},ei={value:de?.2:1},J2={value:de?2.04:1e3},el={value:de?.26:0};Ai({near:ei.value,far:Js.value,from:hr.value.x,to:hr.value.y,feet:el.value});var tl=M1[de?"phone":"desk"],ev={value:new ke(...tl.bare)},tv={value:new et(...tl.kin)},Qg={value:new ke(...tl.rise)};dl(tl.bare);de&&(pl.eye=15);He&&(window.NEARGRASS={BARE:ev,KIN:tv,setBare:dl,near:e=>{ei.value=e,Ai({near:e,far:Js.value,from:hr.value.x,to:hr.value.y,feet:el.value})}});var vn=de?Wn({at:80,back:65}):null,Jr=de?Wn({at:1/0,back:-1/0}):null,Va=null,Ka=c2(_e.has("capture"));window.CROWN=jo;He&&(window.CROWNVIEW={get view(){return $s},K:Be});var xn={level:{value:.02}};Qd(k2,xn.level);var Xa=new Qe,ct=ti,Pe={map:{value:null},near:{value:null},matrix:{value:new Le},size:{value:new ke(2048,2048)},on:{value:0},lite:{value:de&&!_e.has("fulldetail")&&!(He&&_e.get("shlite")==="0")?1:0}},ov={value:0},js={value:1},L0={value:de?.35:.25},m0={c:{value:new K},h:{value:new K(1,1,1)}},ea=null,To={c:{value:new et(0,0,1,0)},half:{value:new ke(0,0)},hc:{value:new et(0,0,1,0)},hh:{value:new ke(0,0)}};function nv(e,t){let o=[.6436,-.7654],n=[-.7654,-.6436],r=e.x+1.75,i=e.z+4.387,a=r*o[0]+i*o[1],s=r*n[0]+i*n[1],d=t.max.y-t.min.y,y=Math.min(1,Math.max(0,(e.y-t.min.y)/d)),u=(g,v,b)=>{let S=Math.min(1,Math.max(0,(b-g)/(v-g)));return S*S*(3-2*S)},c=a/6.87,f=s/4.63,l=g=>Math.min(1.2,Math.max(-1.2,g)),m=-.16*(1-c*c)*u(.45,1,y)+.045*Math.sin(c*5.1+1.3)*u(.4,.62,y),w=.055*y*(.6+.4*Math.sin(c*2.3+.7))*l(f),p=.04*y*(.6+.4*Math.sin(f*2.9+2.1))*l(c),_=n[0]*w+o[0]*p+.018*Math.sin(e.y*1.7+a*.9)*y,x=n[1]*w+o[1]*p+.018*Math.sin(e.y*1.3+s*1.1)*y;return new K(_,m,x)}var Jg={value:nr.points.slice(0,-1).map((e,t)=>new et(...e,...nr.points[t+1]))},ey=`
  varying vec2 vEntryRest;
  varying float vBladeH;

  uniform mat4 uShMatrix;
  varying vec4 vShCoord;
  ${La}
  ${Ji}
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
  const float ISLAND_TOP = ${Z2.toFixed(2)};
  float whash(vec2 p){ return fract(sin(dot(p, vec2(127.1,311.7)))*43758.5453); }
  float wnoise(vec2 p){
    vec2 i = floor(p), f = fract(p);
    f = f*f*(3.0-2.0*f);
    return mix(mix(whash(i), whash(i+vec2(1,0)), f.x),
               mix(whash(i+vec2(0,1)), whash(i+vec2(1,1)), f.x), f.y);
  }

  float stw(float x){ float t = abs(fract(x + 0.5) * 2.0 - 1.0); return t * t * (3.0 - 2.0 * t); }
`,y2=`varying float vBladeSide, vBladeNear, vBladeAlong, vGust; varying vec3 vBladeW, vDeep;
`,ty=`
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
  #endif`,oy=de?`
  vDeep=mix(mix(vec3(1.14,1.16,1.12),vec3(.68,.74,.74),clamp(vBladeH,0.,1.)),vec3(.90,.92,.93),smoothstep(45.,110.,length(cameraPosition.xz-vEntryRest)))*mix(mix(vec3(.38,.58,.54),vec3(1.10,1.24,.92),turfMass(vEntryRest,.10)),vec3(1.),smoothstep(58.,86.,length(cameraPosition.xz-vEntryRest)));`:`
  { float off_=length(cameraPosition.xz-vEntryRest), near_=1.-smoothstep(16.,40.,off_), here_=1.-smoothstep(58.,86.,off_); vDeep=vec3(.90,.92,.93);
  if(near_>0.){ vec2 q=vEntryRest; float hill=turfMass(q,.10), open_=smoothstep(.02,mix(.92,.56,hill),clamp(vBladeH,0.,1.));
    vDeep=mix(vDeep,mix(mix(mix(vec3(.66,.78,.84),vec3(.38,.51,.58),hill),vec3(.94,.97,.97),smoothstep(.22,.46,(cameraPosition.y-1.)/max(off_,1.))),mix(vec3(.96,.98,.97),vec3(1.04,1.06,1.03),hill),open_)*mix(.93,1.06,smoothstep(4.,27.,off_)),near_); }
  if(here_>0.){ float mass_=turfMass(vEntryRest,.10); vDeep*=mix(vec3(1.),mix(vec3(.38,.58,.54),vec3(1.44,1.48,.95),mass_)*turfAir(vEntryRest,mass_),here_); } }`,ny=`
  { float off_=length(cameraPosition.xz-vEntryRest), above_=smoothstep(.10,.26,(cameraPosition.y-3.4)/max(off_,6.)); vDeep*=mix(1.,${de?".75":".93"}/mix(.74,1.24,clamp(vBladeH,0.,1.)),above_); }`,ry="diffuseColor.rgb *= 1. + vGust * vec3(.62, .52, .30) * (.30 + .70 * smoothstep(.10, .80, vBladeH));";function Zr(e,t,o=!1,n=[1,1,1],r=!1,i=!1,a=!1,s=null){let[d,y,u]=n.map(c=>c.toFixed(4));e.onBeforeCompile=c=>{if((t==="blade"||t==="tree")&&(c.uniforms.uGardenBrush=Qo()),c.uniforms.uWt=gt.t,t==="blade"&&(c.uniforms.uWindMean=gt.spd,c.uniforms.uGustDir=gt.gust,c.vertexShader=`uniform float uWindMean; uniform vec3 uGustDir;
`+c.vertexShader),t==="tree"&&s&&Object.assign(c.uniforms,s),c.uniforms.uMirror=ov,c.uniforms.uLod=js,c.uniforms.uLodFar=Js,c.uniforms.uLodNear=ei,c.uniforms.uLodFeet=el,c.uniforms.uLodRamp=hr,c.uniforms.uWidenMax=J2,c.uniforms.uBare=ev,c.uniforms.uKin=tv,c.uniforms.uRise=Qg,c.uniforms.uMirrorKeep=L0,c.uniforms.uMirrorScale=L1,c.uniforms.uStepC=To.c,c.uniforms.uStepHalf=To.half,c.uniforms.uHouseC=To.hc,c.uniforms.uHouseHalf=To.hh,Je&&t==="blade"&&(Object.assign(c.uniforms,Je.uniforms),c.vertexShader=Mn+en+wi+c.vertexShader,c.fragmentShader=Mn+en+c.fragmentShader),t==="tree"&&(c.vertexShader=c.vertexShader.replace("#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )","#if 1")),t==="tree"&&o&&(c.vertexShader=_m+c.vertexShader.replace("#include <beginnormal_vertex>",`#include <beginnormal_vertex>
 objectNormal=leafMotion()*objectNormal;`)),t==="tree"&&(c.vertexShader=Ku+c.vertexShader.replace("#include <defaultnormal_vertex>",`objectNormal=trunkRotation(treeAnchor(${o?"_leaf_pivot":"position"}).y)*boughRotation()*shootRotation()*objectNormal;
#include <defaultnormal_vertex>`)),t==="blade"&&o&&(c.vertexShader=`#define HAS_HEIGHT
attribute float _height;
`+c.vertexShader),t==="cut"){let f=de?`#define SHADE_AT_POINTS
`:"";c.uniforms.uGustDir=gt.gust,c.vertexShader=f+(f&&An)+Ko.CUT_VERT+c.vertexShader,Je&&(c.uniforms.uHourAt=Je.uniforms.uHourAt),c.fragmentShader=f+Ko.CUT_FRAG+Ko.CUT_GLSL+c.fragmentShader.replace("#include <map_fragment>","")}t==="blade"&&r&&(c.vertexShader=`#define HAS_PHASE
attribute float _phase;
`+c.vertexShader),t==="blade"&&i&&a?(c.vertexShader=`#define HAS_ROOT
#define ROOT_REL
attribute vec4 _root3q;
uniform vec3 uRootC, uRootH;
#define _root3 (uRootC + uRootH * _root3q.xyz)
#define _root (_root3.xz)
`+c.vertexShader,c.uniforms.uRootC=m0.c,c.uniforms.uRootH=m0.h,c.vertexShader=c.vertexShader.replace("attribute float _height;",`attribute vec4 _height4;
#define _height (_height4.x)`)):t==="blade"&&i&&(c.vertexShader=`#define HAS_ROOT
attribute vec2 _root;
`+c.vertexShader),c.uniforms.uGrassLean=St.uLean,c.uniforms.uGrassFlut=St.uFlut,c.uniforms.uGrassTex=St.uTex,c.uniforms.uGrassMin=St.uMin,c.uniforms.uGrassSize=St.uSize,c.uniforms.uTrunk=At.uTrunk,c.uniforms.uBranch=At.uBranch,t==="tree"&&(c.uniforms.uGustDir=gt.gust),c.uniforms.uTreeBase=At.uBase,c.uniforms.uTreeH=At.uHeight,c.uniforms.uFlutter=At.uFlutter,c.uniforms.uTreeC=At.uCentre,c.uniforms.uTreeW=At.uWidth,c.uniforms.uLeafScale=Ja.uniforms.uLeafScale,c.uniforms.uShMatrix=Pe.matrix,c.uniforms.uShMap=Pe.map,c.uniforms.uShNear=Pe.near,c.uniforms.uShSize=Pe.size,c.uniforms.uShOn=Pe.on,c.uniforms.uShLite=Pe.lite,(t==="blade"||t==="cut")&&(Object.assign(c.uniforms,ra.uniforms),c.vertexShader=`#define HAS_PART
`+Ss()+c.vertexShader),t==="blade"&&(c.uniforms.uBladeSun=ct,c.vertexShader=`#ifndef BLADE_FAR
#define BLADE_NEAR
#endif
`+y2+An+c.vertexShader,c.fragmentShader=y2+`uniform vec3 uBladeSun;
#ifdef SHADE_AT_POINTS
varying float vShade;
#endif
`+c.fragmentShader),t!=="tree"&&(c.uniforms.uRearEntry=Jg,c.uniforms.uRearEntryBounds={value:new et(Math.min(...nr.points.map(f=>f[0]))-.6,Math.min(...nr.points.map(f=>f[1]))-.6,Math.max(...nr.points.map(f=>f[0]))+.6,Math.max(...nr.points.map(f=>f[1]))+.6)},c.vertexShader=`uniform vec4 uRearEntry[8];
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
        ${t==="cut"?Ko.CUT_PAINT:""}
        #include <alphatest_fragment>`),c.fragmentShader=qt+c.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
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
         ${ty}
         diffuseColor.rgb*=vDeep;
         ${ry}
         `:""} ${t==="cut"?"":`{
#ifdef SHADE_AT_POINTS
 float msh = vShade;
#else
 float msh = meadowShadow();
#endif
 diffuseColor.rgb *= sceneTurfLight(msh) * sceneTurfTint(msh); ${t==="blade"?"diffuseColor.rgb = sceneTurfSoft(diffuseColor.rgb);":""} }`}`)),c.vertexShader=ey+c.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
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

        vBladeAlong=length(transformed*vec3(${d}, ${y}, ${u}))*(1.+.78*(1.-hem));
        #endif
        #ifdef LOOK_GROUND
        transformed.y += footSink / ${y};
        #endif
        transformed += _root3 / vec3(${d}, ${y}, ${u});
        #endif
        vec3 wpos = (modelMatrix * vec4(transformed, 1.0)).xyz;
        vEntryRest = wpos.xz;
        ${t==="tree"?`vec3 anchor=treeAnchor(${o?"_leaf_pivot":"wpos"});
             ${o?"transformed.xyz = _leaf_pivot + 1.06 * uLeafScale * (leafMotion()*(wpos-_leaf_pivot));":""}
             transformed.xyz=moveTrunk(moveBranch(transformed.xyz),anchor);`:`vec4 fld = texture2D(uGrassTex, (wpos.xz - uGrassMin) / uGrassSize);
             vec2 lean = fld.rg;
             float spd = fld.b;





             ${t==="cut"?Ko.cutSway(d,y,u):`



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
                 transformed.y-=hf*.72*.78*compressed/${y};
                 hf*=1.-.78*compressed;

                 vec2 homeDelta=wpos.xz-vec2(-1.75014,-4.38657);
                 vec2 homeLocal=vec2(dot(homeDelta,vec2(.6436,-.7654)),dot(homeDelta,vec2(-.7654,-.6436)));
                 vec2 outside=max(abs(homeLocal)-vec2(6.45,4.26),vec2(0.));
                 float foundation=1.-smoothstep(.25,2.4,length(outside));
                 transformed.y-=hf*.72*.43*foundation/${y};
                 hf*=1.-.43*foundation;
                 #endif
                 vBladeH = hf;
                 ${t==="blade"?oy+ny:""}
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
                   keep = mix(1.0, mix(uLodFeet, keep, smoothstep(${ml[0].toFixed(1)}, ${ml[1].toFixed(1)}, lodDist)), uLod);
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


                 float grow = uMirror < .5 || fade>0. ? smoothstep(0., max(.0001,min(fade,${de?".36":".18"}*keep)), keep-r1) : 1.;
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
                 transformed.z += fromRoot.y / ${u};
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
                 transformed.y -= (hgt - sqrt(max(hgt * hgt - dot(dspW, dspW), 0.0))) / ${y};
                 vec2 dsp = dspW / vec2(${d}, ${u});`}
             transformed.x += dsp.x;
             transformed.z += dsp.y;`}
        vShCoord = uShMatrix * vec4((modelMatrix * vec4(transformed, 1.0)).xyz + vec3(shDab.x, 0., shDab.y), 1.0);
        #ifdef SHADE_AT_POINTS
        ${t==="cut"?"if(vCutDeep>.5)":""} vShade = pointShade(vShCoord.xyz / vShCoord.w);
        #endif
        #ifdef BLADE_NEAR
        vBladeW = (modelMatrix * vec4(transformed, 1.0)).xyz;
        vBladeSide = float(gl_VertexID & 1);
        vBladeNear = uMirror < 0.5 ? 1.0 - smoothstep(2.8, 6.4, distance(cameraPosition, vBladeW)) : 0.0;
        #endif
      }`)},t==="blade"&&(e.alphaToCoverage=!0),e.needsUpdate=!0}var ol=Math.min(2,Math.max(1,Math.floor((navigator.hardwareConcurrency||4)/4)));Ro.useWorkers?.(ol);var d0=1,ay=()=>{d0++===0&&Ro.useWorkers?.(ol);let e=!0;return()=>{e&&--d0===0&&Ro.useWorkers?.(0),e=!1}},rv=new MessageChannel,av=[];rv.port1.onmessage=()=>av.shift()();var On=()=>new Promise(e=>{av.push(e),rv.port2.postMessage(0)}),p0=0,Hs=async e=>{performance.now()-p0<4||(e&&bt(e),await On(),p0=performance.now())},Me={t0:Rg,tiles:0};if(He){let e=(t,o,n)=>{let r=t[o];r&&(t[o]=function(...i){let a=performance.now();Me[n+"First"]||(Me[n+"First"]=a),Me[n+"N"]=(Me[n+"N"]||0)+1;let s=r.apply(this,i);return s&&s.then?s.then(d=>(Me[n+"Last"]=performance.now(),d)):s})};e(Ro,"decodeGltfBufferAsync","meshopt"),e(window,"createImageBitmap","bitmap")}var Ks=new gi().setMeshoptDecoder(Ro),ta=N2?await W2(w0,Dg):null;ta&&(Ks.setKTX2Loader(ta),ta.init&&Pf(ta));var Xe=_e.get("fish")!=="0"?i1({scene:ve,light:e=>ko(e,ct,Pe,kt)}):null;Xe&&zt.push(Xe.group);var at=null,iy=He&&_e.has("meadowrest")&&!Xs&&!Qs,iv=Qs&&!Xs?kg():{url:zg,abs:Lg},sv=()=>Promise.all([Ti({...iv,cache:"background"},()=>{}),iy?Ti({url:Tg,abs:T2,cache:"background"},()=>{}):null]);async function w2([e,t],o){Me.meadowFetched=performance.now();let n={rest:t,twins:t?0:Qs?hs:65536,workerUrl:new URL("./meadow-worker.js?v="+mo,import.meta.url).href,workers:o},r=Xs?Ks:new gi().register(i=>n.plugin=new Es(i,n));try{let i=await r.parseAsync(e,"./");return n.plugin&&(Me.meadowDecode=Math.round(n.plugin.ms)),Me.meadowParsed=performance.now(),i}finally{n.rest=null}}var Ns,oa=null;R2.then(()=>{oa=sv(),oa.catch(()=>{})});var qs=await y0;y0=null;bt({type:"stage",stage:"decoding"});Me.fetched=performance.now();qs&&(g0(),await R2);qs&&Ks.parse(qs,"./",async e=>{qs=null,Me.parsed=performance.now(),!Xs&&typeof Worker<"u"&&navigator.hardwareConcurrency>=4&&(navigator.deviceMemory||4)>=4&&!_e.has("interior")&&!navigator.connection?.saveData&&(Ns=oa.then(h=>w2(h,1)),Ns.catch(()=>{}),oa=null),await Mg;let t=await jn(Ng,"the bench made in Blender",3e3);bt({type:"stage",stage:"building",frac:0}),await On();let o=e.scene;e=null,Xu(o,Ae,na);let n=o.getObjectByName(ae.nodes.house);n?.updateWorldMatrix(!0,!1);let r=n?.matrixWorld.clone().invert().elements,i={},a=new Map;{let h=[];o.traverse(M=>{M.isMesh&&M.userData.lodOf!==void 0&&h.push(M)});for(let M of h){let L=a.get(M.userData.lodOf)||{};M.userData.error?(L.fine||=[]).push({error:M.userData.error,index:M.geometry.index}):L[M.userData.lodLevel]=M.geometry.index,a.set(M.userData.lodOf,L),M.removeFromParent()}h.length&&console.info(`phone levels: ${a.size} meshes baked in the file - no simplifier`)}let s=h=>{let M=h;for(;M.parent;)M=M.parent;return M},d=async h=>{if(!h.isMesh)return;let M=h.geometry.userData&&h.geometry.userData.quant;if(M&&!h.geometry.userData.dequantized){h.geometry.userData.dequantized=!0;let Q=performance.now();for(let[J,he]of Object.entries(M)){let X=performance.now(),ee=J==="POSITION"?"position":J==="TEXCOORD_0"?"uv":J.startsWith("TEXCOORD_")?"uv"+J.slice(9):J.toLowerCase(),Y=h.geometry.attributes[ee];if(!Y)continue;let Z=Y.isInterleavedBufferAttribute?Y.data.array:Y.array;if(!(Z instanceof Int16Array))continue;let ce=Y.itemSize,pe=Y.count,ge=new Float32Array(pe*ce),me=Y.isInterleavedBufferAttribute?Y.data.stride:ce,j=Y.isInterleavedBufferAttribute?Y.offset:0,ne=he.c,se=he.h.map(we=>we/32767);for(let we=0;we<pe;we+=16384){we&&await Hs();let ye=Math.min(pe,we+16384);for(let Ne=we,Te=j+we*me;Ne<ye;Ne++,Te+=me)for(let Se=0;Se<ce;Se++){let Ee=Z[Te+Se];ge[Ne*ce+Se]=ne[Se]+se[Se]*(Ee<-32767?-32767:Ee)}}h.geometry.setAttribute(ee,new be(ge,ce)),He&&(Me.dequantDetail=Me.dequantDetail||[]).push([h.name,J,+(performance.now()-X).toFixed(1),Y.isInterleavedBufferAttribute?"IL":"BA"])}let oe=h.material?.name;if(oe===ae.materials.houseRoofBoards&&Nm(h.geometry.attributes.position),oe===ae.materials.houseRoofBoards&&(ld(h.geometry),sd(h.geometry)),(oe===ae.materials.houseRoofBoards||oe===ae.materials.houseRoofEdgeTrim||oe?.startsWith(ae.prefixes.housePlaster))&&id(h.geometry.attributes.position),oe?.startsWith(ae.prefixes.housePlaster)){let J=_d(h.geometry);He&&J&&(Me.posts=J),Sd(h.geometry,be)}let te=performance.now();h.geometry.boundingBox=null,h.geometry.boundingSphere=null,h.geometry.attributes._tree_id||h.geometry.computeBoundingSphere(),He&&(Me.dequant=Me.dequant||[]).push([h.name,Math.round(performance.now()-Q),"sphere",Math.round(performance.now()-te)])}if(h.material?.name?.endsWith(ae.substrings.oil)){if(!jo){h.visible=!1;return}h.geometry=h.material.name.includes(ae.substrings.leaf)?jo.leaf:jo.wood;for(let Q=h;Q&&Q!==o;Q=Q.parent)Q.position.set(0,0,0),Q.quaternion.identity(),Q.scale.set(1,1,1),Q.updateMatrix();h.updateWorldMatrix(!0,!1)}if(h.name.includes(ae.substrings.clothes)){let Q=h.geometry.attributes.normal;if(Q&&!(Q.array instanceof Float32Array)){let oe=new Float32Array(Q.count*3);for(let te=0;te<Q.count;te++)for(let J=0;J<3;J++)oe[te*3+J]=Q.getComponent(te,J);h.geometry.setAttribute("normal",new be(oe,3))}}if(h.name.includes(ae.substrings.bench)){h.position.set(26.8,h.position.y,-2.3),h.updateWorldMatrix(!0,!1),h.geometry.dispose();let Q=h.matrixWorld.elements,oe=h.scale;h.geometry=Lm(oe,de,(te,J)=>rt(Q[0]*te/oe.x+Q[8]*J/oe.z+Q[12],Q[2]*te/oe.x+Q[10]*J/oe.z+Q[14])-Q[13],t)}h.name.includes(ae.substrings.clothes)&&ap(h,rt),h.material?.name===ae.materials.pier&&(h.geometry.dispose(),h.geometry=np(de)),h.material?.name===ae.materials.boat&&(h.geometry.dispose(),h.geometry=Yd(de));let L=h.material,A=L&&(L.emissiveMap||L.map)||null;A&&(A.colorSpace=xo,h.userData.uniformPlaster=!!L?.name?.startsWith(ae.prefixes.housePlaster),L?.name?.startsWith(ae.prefixes.housePart)&&(A.anisotropy=Math.min(8,xe.capabilities.getMaxAnisotropy()))),to.has("warp")&&L?.name?.startsWith(ae.prefixes.housePart)&&(h.userData.houseWarp=!0,h.updateWorldMatrix(!0,!1),h.geometry.boundingBox||h.geometry.computeBoundingBox(),Xa.union(h.geometry.boundingBox.clone().applyMatrix4(h.matrixWorld))),h.geometry.attributes.color_1&&(h.geometry.setAttribute("color",h.geometry.attributes.color_1),h.geometry.deleteAttribute("color_1"));let R=!!h.geometry.attributes.color,T=!!L?.name?.includes(ae.substrings.bark),W=!!L?.name?.includes(ae.substrings.leaf),H=!!L?.name?.endsWith(ae.substrings.oil)&&(T||W);H&&W&&(A=null);let D=Object.keys(ae.pictures).find(Q=>A?.name===ae.pictures[Q]);D&&(A=wm(D),A.anisotropy=Math.min(8,xe.capabilities.getMaxAnisotropy()));let I=W;if(!I&&L?.name?.includes(ae.substrings.petal)){h.visible=!1;return}if(h.name===ae.nodes.water){Pn=qh({renderer:xe,camera:ue,scene:ve,memoryTier:de,time:gt.t,shadow:Pe,boatWaterline:k2,sun:ct,dev:He&&_e.get("wdev")?_e.get("wdev").split(","):[],ground:Je,seen:Q=>Ce.lakeSeen===!1||Og(Q,!window.HOUSE_WALK?.ajar&&ur?.from(Q.position)?ur:null),mirror:{MIRROR:ov,MIRROR_KEEP:L0,LOD:js,knobs:Ce,applyBladeLod:hl,skip:eo,leaf:Ja,holdFrame:()=>(h0&1)===1,lods:vn||Bs}}),po=Pn.mesh,h.visible=!1,h.userData.replaced=!0;return}let P=new Xt({map:A,vertexColors:I||T?R:R&&!A,side:it,fog:!0});P.name=L?.name||"",L?.name===ae.materials.pier&&rp(P,xn.level),L?.userData.tint&&P.color.setRGB(...L.userData.tint);let G=L?.name===ae.materials.housePaintRetint||L?.name===ae.materials.houseRearDoor;if((G||L?.name?.startsWith(ae.prefixes.houseWindow)&&h.geometry.attributes.position.count===4)&&(h.geometry.boundingBox||h.geometry.computeBoundingBox(),du(h.geometry.boundingBox,G)),(L?.name===ae.materials.boat||L?.name===ae.materials.rope)&&ep(P,h,L.name===ae.materials.rope),L?.name===ae.materials.rope&&eo.push(h),!A&&!R&&L&&P.color.copy(L.emissive&&L.emissive.getHex()?L.emissive:L.color),I&&(h.renderOrder=1),I&&(h.userData.treeCards=!0),T&&(h.userData.treeBark=!0),L?.name?.startsWith(ae.prefixes.houseWindow)){h.geometry.boundingBox||h.geometry.computeBoundingBox();let Q=fu(h.geometry.boundingBox);h.geometry.attributes.position.count>4&&(P.polygonOffset=!0,P.polygonOffsetFactor=1,P.polygonOffsetUnits=0,h.renderOrder=.5),P.onBeforeCompile=oe=>{oe.uniforms.uWindowSky=a0,oe.uniforms.uSkyShift=Ut.shift,oe.uniforms.uSkyNear=Ut.near,oe.uniforms.uVisibleSun=ti,oe.uniforms.uVisibleSunOn=S0;let te=os.materials[L.name]||{reflection:1,blur:1};oe.uniforms.uGlazing={value:new ke(te.reflection,te.blur)},oe.uniforms.uRoomPaint=Ys,oe.uniforms.uWoodTile=st,oe.uniforms.uDrape={value:Q},oe.uniforms.uRoomSettings={value:new ke(te.interior||0,te.roomVariation||0)},oe.uniforms.uBlindOpening={value:te.blindOpening||0},oe.uniforms.uFrontDaylight={value:te.frontDaylight||0},oe.uniforms.uRoomSun=ct,oe.uniforms.uFrontGlazing={value:te.frontGlazing||0},oe.uniforms.uSideCurtains={value:te.sideCurtains||0},oe.uniforms.uGlazingLift={value:te.lift||0},oe.vertexShader=`varying vec3 vGlassWorld; varying vec3 vGlassNormal; varying vec2 vGlassUv;
`+oe.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
          vGlassWorld = (modelMatrix * vec4(position, 1.0)).xyz;
          vGlassNormal = inverseTransformDirection(normalize(normalMatrix * normal), viewMatrix);
          vGlassUv = uv;`),oe.fragmentShader=Of+yi+mu+Tt+`float wcNoise(vec2 p){ vec2 i=floor(p), f=fract(p); f=f*f*(3.-2.*f); float a=fract(sin(dot(i,vec2(12.9898,78.233)))*43758.5453), b=fract(sin(dot(i+vec2(1.,0.),vec2(12.9898,78.233)))*43758.5453), c=fract(sin(dot(i+vec2(0.,1.),vec2(12.9898,78.233)))*43758.5453), d=fract(sin(dot(i+vec2(1.,1.),vec2(12.9898,78.233)))*43758.5453); return mix(mix(a,b,f.x),mix(c,d,f.x),f.y); }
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
          sky=paintedSun(ray,cloudWash(sky,v),uSkyShift);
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
          ${to.has("house")?`{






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
            ${uu}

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
          #include <opaque_fragment>`)},P.customProgramCacheKey=()=>"painted-window-glass-v368d",Dr(P)}h.userData.uniformPlaster&&rd(P,Ae,nc,ct,Pe,qt,kt);let B=!!L?.name?.startsWith(ae.prefixes.houseChimney),N=!!L?.name?.startsWith(ae.prefixes.houseFlashing);B&&(h.geometry.dispose(),h.geometry=Qf(de)),(B||N)&&Gm(P,Ae,ct,Pe,qt,kt,N);let C=h.name.includes(ae.substrings.bench);C&&Rm(P,ct,Pe,qt,kt);let O=!!L?.name?.startsWith(ae.prefixes.houseGarden);if(O&&Ki(P,ct,Pe,qt,kt,null,L.name===ae.materials.doorStep),L?.name?.startsWith(ae.materials.houseSillFlowers)&&(h.visible=!1,h.userData.replaced=!0),h.material=P,h.userData.basic=P,h.userData.oilTree=H,h.userData.keepPainted=O||C||B||N||h.userData.uniformPlaster||R&&!A||!H&&(T||W),As.push(h),ed(h.name,L?.name)){if(h.castShadow=!(de&&(T||h.name.includes(ae.substrings.clothes))),h.receiveShadow=!0,de&&(T||h.name.includes(ae.substrings.clothes))&&eo.push(h),de&&T&&(h.userData.lightenRatio=.1,h.userData.lightenError=.06),de&&h.name.includes(ae.substrings.clothes)&&(h.userData.lightenRatio=.3),h.name.includes(ae.substrings.house)?(d2(h,uo.pad,"house"),Ge.addOccluder(h)):h.name.includes(ae.substrings.bench)&&d2(h,uo.pad),h.name.includes(ae.substrings.bench)){let Q=new K(1,0,0).transformDirection(h.matrixWorld),oe=new K(0,0,1).transformDirection(h.matrixWorld),te=h.geometry.boundingBox.getCenter(new K).applyMatrix4(h.matrixWorld),J=h.geometry.attributes.position,he=new K,X=-1e9;for(let Y=0;Y<J.count;Y++)X=Math.max(X,he.fromBufferAttribute(J,Y).applyMatrix4(h.matrixWorld).y);let ee=new Map;for(let Y=0;Y<J.count;Y++){if(he.fromBufferAttribute(J,Y).applyMatrix4(h.matrixWorld),he.y<X-.12)continue;let Z=he.clone().sub(te).dot(Q),ce=Math.round(Z/.05),pe=ee.get(ce);(!pe||he.y>pe.y)&&ee.set(ce,{a:ce*.05,y:he.y,f:he.clone().sub(te).dot(oe)})}Yc("setPerch",{c:te,along:Q,front:oe,bins:[...ee.values()].sort((Y,Z)=>Y.a-Z.a)})}else h.name.includes(ae.substrings.clothes)&&Cg(h,Rh,Mf);h.name.includes(ae.substrings.bench)&&Ge.addBench(h)}else h.receiveShadow=!0;if(H&&W&&(h.receiveShadow=!0),h.name===ae.nodes.meadow||h.parent?.name===ae.nodes.meadow){let Q=s(h).getObjectByName(ae.nodes.meadowTable);if(!(Q&&(Q.geometry||Q.children[0]?.geometry))){console.warn("meadow repack: no WEB_meadow_table");return}return Hp({o:h,mat:P,name:L?.name,table:Q,meshes:As,homeInverse:r,groundY:rt,ground:Je,footprint:Xe?.footprint,half:Qs,maxWidth:J2.value,knobs:Ce,rootQuant:m0,windify:Zr,breathe:Hs,expanded:()=>{Me.meadow=performance.now()}})}if(h.name===ae.nodes.meadowTable||h.parent?.name===ae.nodes.meadowTable){h.visible=!1;return}if(h.parent&&h.parent.name===ae.nodes.island&&A){if(Je){let Q=w1(h,r,yn.island,xn.level.value,Je.wear);if(Je.wear.stones?.length){let oe=v1(Je.wear.stones);Je.uniforms.uWalkStones.value=oe.texture,Je.uniforms.uWalkStoneBox.value.copy(oe.box)}ko(Q.material,ct,Pe,kt,{leafy:!0,low:!0}),ve.add(Q),zt.push(Q)}Xe&&Xe.sampleGround(h),uo.grid||setTimeout(()=>{uo.grid||Fg(h)},1500)}else if(h.name===ae.nodes.tree||T){At.init(jo.box),uo.trunk={x:Jo[0]+.2,z:Jo[2]+.03,r:Ah,top:At.base+.55*At.height};let Q=Bl(h.geometry);Zr(P,"tree",!1,[1,1,1],!1,!1,!1,Q);let oe=new ui({depthPacking:si,side:it});Zr(oe,"tree",!1,[1,1,1],!1,!1,!1,Q),oe.customProgramCacheKey=()=>"wood-depth-v755";{let te=P.onBeforeCompile;P.onBeforeCompile=J=>{te(J),J.uniforms.uBarkFlat=Zg,J.vertexShader=jg+J.vertexShader.replace("#include <project_vertex>",Kg+"#include <project_vertex>"),J.fragmentShader=`#define HAS_GIRTH
uniform vec3 uBarkFlat; varying float vGirth;
`+J.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
 diffuseColor.rgb = mix(uBarkFlat, diffuseColor.rgb, smoothstep(0.012, 0.035, vGirth));`)}}h.customDepthMaterial=oe}else if(I){let Q=Bl(h.geometry);Zr(P,"tree",Dl(h.geometry,"_leaf_pivot"),[1,1,1],!1,!1,!1,Q);let oe=P.onBeforeCompile;if(P.onBeforeCompile=te=>{oe(te),H&&gm(te,{volume:$g,sun:ct,live:kt,points:de,read:qt,asked:An})},H){let te=new ui({depthPacking:si,side:it});Zr(te,"tree",Dl(h.geometry,"_leaf_pivot"),[1,1,1],!1,!1,!1,Q),te.customProgramCacheKey=()=>"leaf-depth-"+h.name,h.customDepthMaterial=te}P.customProgramCacheKey=()=>"treecards-"+h.name,console.log(`tree cards: ${h.geometry.attributes.position.count} verts, tint ${R?"COLOR_0":"none"}, canopy ${At.height.toFixed(1)} m x ${At.uWidth.value.toFixed(1)} m`)}else h.name.includes(ae.substrings.clothes)&&(J1(P),qe.pending=h);let U=R&&!A&&!O&&!(L?.name||"").startsWith(ae.prefixes.housePart),$=h.userData.uniformPlaster||B||N||C||O||I||U;$||ko(P,ct,Pe,kt,{wind:h.name===ae.nodes.tree||T,turf:h.parent?.name===ae.nodes.island,glass:!!L?.name?.startsWith(ae.prefixes.houseWindow),roof:L?.name===ae.materials.roofPaint1||L?.name===ae.materials.roofPaint2,bark:T,soft:h.name.includes(ae.substrings.clothes),stiff:de&&h.name.includes(ae.substrings.clothes),skim:L?.name===ae.materials.boat||L?.name===ae.materials.pier,returns:L?.name===ae.materials.houseEavesFront,trim:L?.name===ae.materials.houseRoofEdgeTrim,houseCentre:new K(...nc.center),ground:h.parent?.name===ae.nodes.island?Je:null,bank:{level:xn.level,time:gt.t},sward:de,breeze:gt}),h.userData.keepPainted=!0,h.userData.shadowRole={material:L?.name,cast:h.castShadow,receive:h.receiveShadow,response:I?"translucent canopy":U?"meadow":$?"authored sun/fill":"shared sun/fill"};let re=h.geometry.userData.lod&&a.get(h.geometry.userData.lod.id),le=h.userData.uniformPlaster?"walls":L?.name===ae.materials.roofPaint1?"roof":null;if(le){i[le]=h;let Q=h.geometry.attributes.position;for(let oe of new Set([h.geometry.index,re?.near,re?.far]))oe?.array&&W1(oe.array,te=>Q.getZ(te)+3.52)}N1(i.roof,i.walls),L?.name===ae.materials.ground&&P.side===it&&(P.side=D0,P.shadowSide=it,O1(h,P,Ae)),re&&vn?re.near?h.userData.lodPending={near:re.near,far:re.far||null,fine:re.fine}:re.far&&(h.userData.lod={near:h.geometry.index,far:re.far,on:"near"},vn.add(h)):$o&&!re&&!U&&!I&&h.geometry.index&&h.geometry.index.count>=Vc*3&&$o.push(h),mr&&!U&&!I&&h!==qe.pending&&h.geometry.index&&h.geometry.index.count>=Vc*3&&mr.push(h)},y=await jn(Xg,"the crown's wood");y&&await Ro.ready,jo=y&&lm(sm(Ro,y),{keep:de?jl(xe)?Be.keep:Be.least:1,phone:de});let u=[];o.traverse(h=>{h.isMesh&&u.push(h)});let c=[],f=performance.now();for(let h=0;h<u.length;h++){let M=u[h];performance.now()-f>4&&(bt({type:"stage",stage:"building",frac:h/u.length}),await On(),f=performance.now()),p0=performance.now();let L=performance.now();await d(M),He&&c.push([M.name,Math.round(performance.now()-L)])}He&&(Me.visits=c.sort((h,M)=>M[1]-h[1]).slice(0,8)),Me.visited=performance.now(),ve.add(o),zt.push(o),Fe.doors=(()=>{let h=o.getObjectByName(ae.nodes.house);return h?_o.map(M=>h.localToWorld(new K(...M.at))):[]})(),n&&(Fe.view=o2(n,Mt)),Fe.door=Fe.doors[0]||null;{let h=o.getObjectByName(ae.nodes.house);if(h){h.updateWorldMatrix(!0,!1);let M=h.matrixWorld.clone().invert(),L=new K;Gt.setKeepOut((A,R)=>(L.set(A,h.matrixWorld.elements[13],R).applyMatrix4(M),L.x>-5.3&&L.x<8.32&&L.z>-8.18&&L.z<1.16))}}vh(Fe,{phone:Vg,still:_e.has("capture"),off:_e.has("nohouse"),plain:Ks,ktx2Code:()=>Gs?Promise.resolve():n0(),decodeWorkers:ay,letGo:()=>Do.releaseMovement(),withTextures:async()=>new gi().setMeshoptDecoder(Ro).setKTX2Loader(await W2(Gs||n0())),room:()=>({yieldTask:On,THREE:Ae,scene:ve,still:Rt,levelsWorker:_e.has("nolevels")?null:new URL("./simplify-worker.js?v="+mo,import.meta.url).href,root:o,collide:uo,memoryTier:de,lookat:Us,pose:_e.get("interior"),renderer:xe,camera:ue,fly:Nt,clipAlso:[ae.nodes.meadow,ae.nodes.island],roof:{box:Xa,names:ae}})}),(_e.has("interior")||He&&_e.has("scroll"))&&Fe.load();let l=()=>{--d0===0&&Ro.useWorkers?.(0),ta&&ta.dispose()},m=async()=>{let h=L=>bt({type:"stage",stage:"warming",frac:L}),M;for(let L=0;L<2;L++)try{h(.035),M=await(Ns||(oa||sv()).then(A=>w2(A,ol)));break}catch(A){console.warn("meadow load",A),await Promise.allSettled([Ri(iv.abs),Ri(T2)])}finally{Ns=oa=null}if(l(),!M){hh("The meadow could not load.");return}{h(.09);let L=M.scene;M=null,L.userData.terrainProfile!==na.version&&console.warn("meadow: terrain profile "+L.userData.terrainProfile+" vs the core's "+na.version);let A=[];L.traverse(R=>{R.isMesh&&A.push(R)});for(let R of A)await Hs(),await d(R);if(h(.19),Xe&&Xe.clearMeadow(L,T1),Lr(L,new Set),tn.length&&!_e.has("capture")){L.updateMatrixWorld(!0);let R=tn[0].mesh,T=R1().filter(W=>W!==R.material).map(W=>C1(R,W));await Hi(Ae,xe,ve,L,T,"meadow",null,W=>h(.19+.19*W)).catch(W=>console.warn("meadow staging",W)),j1(L)}ve.add(L),zt.push(L),Me.meadowReady=performance.now(),E1().then(R=>{R&&console.info(`cache: ${R} old world file${R>1?"s":""} removed`)})}};{let h=null,M=null;if(o.traverse(A=>{A.isMesh&&A.userData.treeBark&&(h=A),A.isMesh&&A.userData.treeCards&&(M=A)}),M&&jo){let A=Qu(M.geometry,"_leaf_seed");de&&jl(xe)?$s=Sm(M):Q2=mm(M),Ja.attach(M,R=>A.getX(R),!0,$s)}h&&jo&&(h.userData.lod={near:h.geometry.index,far:jo.far,on:"near"},hn.add(h),Xc(h,jo.far));let L=h&&await jn(Yg,"the tree's foot");if(L&&(await Ro.ready,g2=a1(h,r1(Ro,L),de)),h&&!h.castShadow){let A=su(h.geometry.attributes.position,[31.38,t1+.5,-3.01],10.5);A&&(ve.add(A),eo.push(A))}}Me.twigs=performance.now(),await On();let w=e1(o,ae);if(w){if(to.has("warp"))for(let h of w.spots)h.add(nv(h,Xa));Yc("setRoof",w.spots,w.yaw)}o.traverse(h=>{h.isMesh&&h.material?.name===ae.materials.chimneyFlue&&h.material.color.setHex(1971729)});{let h=o.getObjectByName(ae.nodes.house),M=null;if(o.traverse(L=>{L.isMesh&&L.material?.name===ae.materials.doorStep&&(M=L)}),h){h.updateWorldMatrix(!0,!1);let L,A,R=[];h.traverse(O=>{O.material?.name?.startsWith(ae.prefixes.houseWindow)&&O.geometry.attributes.position.count===4&&R.push(O),O.material?.name===ae.materials.houseRearDoor&&(L=O),O.material?.name===ae.materials.housePaintRetint&&(A=O)}),Cp(o,ae,h);let T=Fm(),W=Ds=Z1();for(let O of[T,W])Ki(O.material,ct,Pe,qt,kt,null,O===W),O.userData.houseWarp=!0,O.castShadow=!0,O.userData.keepPainted=!0,h.add(O),hn.add(O);T.userData.seenThrough=()=>!!window.HOUSE_WALK?.ajar,Im(T.material);let H=O=>ko(O,ct,Pe,kt);cd(Ae,H,h,R,!0);{let O=h.getObjectByName("window_beads");O&&Aa(O.geometry)}await Promise.race([cl(),new Promise(O=>setTimeout(O,4e3))]),[A,L].forEach((O,U)=>{if(O)for(let $ of gd(O,_o[U],H,h,{uWindowSky:a0,uSkyShift:Ut.shift,uSkyNear:Ut.near}))Jr?.add($)});let{w:D,d:I}=ki,P=h.localToWorld(new K(ki.x,0,ki.z)),G=new K(1,0,0).transformDirection(h.matrixWorld),B=new K(0,0,1).transformDirection(h.matrixWorld),N=new ke(G.x,G.z).normalize();To.c.value.set(P.x,P.z,N.x,N.y),To.half.value.set(D/2+.06,I/2+.06),Je&&(Je.uniforms.uStoneFrame.value.copy(To.c.value),Je.uniforms.uStoneHalf.value.set(D/2,I/2));let C=h.localToWorld(new K((Mt.x[0]+Mt.x[1])/2,0,(Mt.z[0]+Mt.z[1])/2));To.hc.value.set(C.x,C.z,N.x,N.y),To.hh.value.set((Mt.x[1]-Mt.x[0])/2-.42,(Mt.z[1]-Mt.z[0])/2-.42),Je&&(Je.uniforms.uHomeFrame.value.copy(To.hc.value),Je.uniforms.uHomeHalf.value.copy(To.hh.value)),M&&bd({planks:M,house:h,slab:{w:D,d:I,at:P,x:G,z:B},light:O=>Ki(O,ct,Pe,qt,kt),rear:_o.find(O=>O.tint&&O.frame===ae.materials.doorStep)})}}He&&console.info("shadow audit "+JSON.stringify(As.map(h=>({name:h.name,...h.userData.shadowRole,movingDepth:!!h.customDepthMaterial}))));{let h=o.getObjectByName(ae.nodes.island),M=new Qe().setFromObject(h||o);St.init(M)}if(window.S=ve,window.RENDERER=xe,window.CAM=ue,window.CTRL=_0,window.PHYS={Wind:Qa,Grass:St,Tree:At,Cloth:qe,Part:ra},uv(!0),Me.halve0=performance.now(),de){let h=[];gl(ve,M=>h.push(M),pr);for(let M of h)Ni(M,1024)&&await Hs()}Me.halve=performance.now();let p=$o&&$o.length?i2(ve,$o):[],_=mr&&mr.length?Rs(mr):null,x=h=>!!h.material?.name?.includes(ae.substrings.bark),g=h=>!!h.userData.sashRanges||(h.name===ae.nodes.island||h.parent?.name===ae.nodes.island)&&!h.userData.lod?.far||!!h.geometry.attributes._leaf_pivot||!!h.geometry.attributes._root3q||h===qe.mesh||h===qe.pending;if(vn&&wn&&!_e.has("fulldetail")){Va=jc(Ua(ve,1500,g));for(let{o:h}of Va)(x(h)||h.name===ae.nodes.island||h.parent?.name===ae.nodes.island)&&(h.userData.keepThin=0)}let v=h=>!(h.userData.sashRanges||h.userData.lod||h.userData.within||Ca(h,ae)>.25||h.name.includes(ae.substrings.bench)||["_leaf_pivot","_root3q","_flower_root"].some(M=>h.geometry.attributes[M])||h===qe.mesh||h===qe.pending),b=Bs?Rs(Ua(ve,Uc,h=>!v(h))):null;f0=B1(As,ae),u0=[...f0],Ds&&(Ds.geometry.computeBoundingBox(),u0.push({mesh:Ds,drift:.35}));{let h=o.getObjectByName(ae.nodes.house);h&&(h.updateWorldMatrix(!0,!1),ur=_i(h.matrixWorld))}ve.traverse(h=>{let M=Ca(h,ae);M&&Rt.add(h,M)});let S=Lr(ve,new Set([(qe.mesh||qe.pending)&&(qe.mesh||qe.pending).geometry,...p.map(h=>h.geometry)]));if(console.info(`memory: ${(S/1048576).toFixed(0)} MB of CPU geometry copies released after upload`),Me.release=performance.now(),to.has("warp")){let h=Xa,M={uHB0:{value:h.min.clone()},uHB1:{value:h.max.clone()}},L=R=>{Object.assign(R.uniforms,M);let T=/uniform mat4 uShMatrix/.test(R.vertexShader)&&/vShCoord\s*=/.test(R.vertexShader);R.vertexShader=`uniform vec3 uHB0, uHB1;
`+R.vertexShader.replace("#include <project_vertex>",`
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
          #include <project_vertex>`)},A=R=>{if(R.userData.warped)return;R.userData.warped=!0;let T=R.onBeforeCompile,W=R.customProgramCacheKey.bind(R);R.onBeforeCompile=(H,D)=>{T&&T(H,D),L(H)},R.customProgramCacheKey=()=>W()+"-warp",R.needsUpdate=!0};ve.traverse(R=>{if(!(!R.isMesh||!R.userData.houseWarp)){for(let T of Array.isArray(R.material)?R.material:[R.material])A(T);R.castShadow&&(R.customDepthMaterial?A(R.customDepthMaterial):(R.customDepthMaterial=new ui({depthPacking:si}),A(R.customDepthMaterial),R.userData.shadowStatic=!0))}})}if(_e.get("lip")==="1"){let h=fh(yn.island,xn.level.value);ve.add(h),zt.push(h)}let E=g2;E&&(ve.add(E),zt.push(E),Rt.add(E,1),hn.add(E));let k=null,z=null;if(Je&&to.has("grass")){let h=b1(rt,St,r,Xe?.footprint,yn.island);if(ko(h.material,ct,Pe,kt,{leafy:!0}),ve.add(h),zt.push(h),Rt.add(h,Ca(h,ae)),z=lt(()=>import("./walk-plants-ZXQYLTRE.js"),"the grass along the walk",3).catch(M=>(console.warn("the grass along the walk did not load",M),null)),_e.get("turf")!=="0"){let M=Je.uniforms.uGroundBox.value;ea=Mh(de?"phone":"desk",{...Je.uniforms,...ra.uniforms,uGardenBrush:Qo(),uTurfSun:ct,uWt:gt.t,uWindMean:gt.spd,uGustDir:gt.gust,uGrassLean:St.uLean,uGrassFlut:St.uFlut,uGrassTex:St.uTex,uGrassMin:St.uMin,uGrassSize:St.uSize,uShMatrix:Pe.matrix,uShMap:Pe.map,uShNear:Pe.near,uShSize:Pe.size,uShOn:Pe.on,uShLite:Pe.lite},Eh(M,rt,(L,A)=>zi(L,A,r,Xe?.footprint)),M),ve.add(ea.group),zt.push(ea.group),He&&(window.TURF=ea)}r&&(k=lt(()=>import("./door-corner-32LIM7RW.js"),"the flowers by the door",3).catch(M=>(console.warn("the flowers by the door did not load",M),null)));{let M=x1(rt,xn.level.value,(L,A,R)=>zi(L,A,r,Xe?.footprint)<R,de,Xe?.SEAT);ko(M.material,ct,Pe,kt),ve.add(M),zt.push(M),Rt.add(M,.05),de&&eo.push(M)}{let M=Uu(rt,{level:xn.level,time:gt.t},de);ko(M.material,ct,Pe,kt,{leafy:!0}),ve.add(M),zt.push(M),M.userData.lod={near:M.geometry.index,far:new be(new M.geometry.index.array.constructor(0),1),on:"near"},ja.add(M),eo.push(M);let L=Vu(rt,{level:xn.level},de);L.userData.lod={near:L.geometry.index,far:M.userData.lod.far,on:"near"},ve.add(L),zt.push(L),ja.add(L),eo.push(L)}}(async()=>{bt({type:"stage",stage:"warming"});let h=Promise.resolve(null);Xe&&(h=Xe.build().catch(B=>(console.error("station failed",B),null)));let M=()=>(vn&&!_e.has("fulldetail")?cp(ve):[]).filter(B=>mc(B,ue.position,.5*xe.domElement.height*Math.abs(ue.projectionMatrix.elements[5])));hn.update(ue),Is.update(ue),ja.update(ue);try{_t.prepare(ve,ue,vl(Ae,ve,ue,{without:M()}).now.filter(B=>B!==Gt.insects.mesh&&B!==Gt.insects.wings),xl(xe,ve,Cn.light)).then(()=>{Me.ahead=performance.now()},B=>console.warn("shaders ahead",B))}catch(B){console.warn("shaders ahead",B)}Me.askedAhead=performance.now();try{await m()}catch(B){console.error("meadow",B),pn("The meadow could not load.");return}{let B=await jn(z,"the grass along the walk");B&&(E&&B.dampRoots(E,rt),[r&&B.wallFoot(rt,St,r,de,!0,wf.map(C=>C.foot)),E&&B.rootGrass(E,rt,St,de),Xe&&B.campGrass((C,O)=>Xe?.ground(C,O)??rt(C,O),St,de,Je&&{image:Je.tex.image,box:Je.uniforms.uGroundBox.value})].forEach((C,O)=>{C&&(ko(C.material,ct,Pe,kt,{turf:!0}),ve.add(C),zt.push(C),Is.add(C),Rt.add(C,Ca(C,ae)),de&&O&&eo.push(C))}));for(let N of B?[B.lipGrass]:[]){let C=N(rt,St,Je.wear,(O,U,$)=>zi(O,U,r,Xe?.footprint)<$,de);ko(C.material,ct,Pe,kt,{turf:!0}),ve.add(C),zt.push(C),Rt.add(C,.2),eo.push(C)}}if(Ko=await jn(k,"the flowers by the door")){Cs=Ko.doorCorner(r,rt,de,()=>!!window.HOUSE_WALK?.ajar);let[B]=Cs.meshes;Zr(B.material,"cut"),ve.add(B),zt.push(B),He&&(window.CORNER=Cs),Fs=Ko.meadowDrifts(rt,B.material,{light:de,local:r,camp:Xe?.footprint,walk:Je.wear});let[N]=Fs.meshes;ve.add(N),zt.push(N),He&&Object.assign(window,{DRIFTS:Fs,FLOWERS:Ko.flowersStanding}),await Promise.race([lt(()=>import("./perches-EMN67QHF.js"),"where a butterfly sits").then(C=>C.flowersFor(Gt,Ko.flowersStanding(),St,gt.t,gt.gust)).catch(C=>console.warn("no bee sits on the flowers",C)),new Promise(C=>setTimeout(C,1500))])}let L=await h;Xe&&L&&(hn.add(Xe.picnic),hn.add(Xe.seat)),await On(),hn.update(ue),Is.update(ue),ja.update(ue);let A=M(),R=vl(Ae,ve,ue,{hides:ur?.from(ue.position)?(B,N)=>!N.userData.houseWarp&&ur.hides(B):null,boxes:B=>Rt.boxesNow(B),without:A});try{await _t.prepare(ve,ue,R.now,xl(xe,ve,Cn.light))}catch(B){console.warn("compileAsync",B)}Me.compiled=performance.now();let T=[];if(gl(ve,B=>{!B.isDataTexture&&!B.isVideoTexture&&!B.isCubeTexture&&B.version&&B.image?.width&&B.image?.height&&B.image.complete!==!1&&T.push(B)}),await I1(xe,T,B=>bt({type:"stage",stage:"warming",frac:.415+.15*B})),Me.uploaded=performance.now(),Me.programs=await U1(xe,On),Me.bindings=performance.now(),!_e.has("capture")){let B=u.filter(N=>N.visible&&!N.isSkinnedMesh&&!N.geometry.userData.dynamic&&!Array.isArray(N.material)&&N.geometry.attributes.position?.count>=16e3);if(B.length){let N=C=>bt({type:"stage",stage:"warming",frac:.565+.185*C});await Hi(Ae,xe,ve,new Un,B,"island",null,N).catch(C=>console.warn("island staging",C))}}Me.staged=performance.now(),bt({type:"stage",stage:"warming",frac:.75}),document.hidden||await new Promise(B=>requestAnimationFrame(B));let W=performance.now();T0(),Me.warm=[Math.round(performance.now()-W)],bt({type:"stage",stage:"warming",frac:.94});let H=q1(xe.getContext());if(qe.pending){let B=qe.pending,N=await qe.prepare(B);qe.pending=null,ve.add(N),zt.push(N),N.receiveShadow=!0,N.castShadow=!de,de&&(eo.push(N),B.castShadow=!0),Jr&&(N.userData.lod.fine=qe.levels),_e.has("fulldetail")||(Jr||X2).add(N);let C=iu(U=>ko(U,ct,Pe,kt));if(await _t.prepare(ve,ue,[C]),ve.add(C),zt.push(C),hn.add(C),de&&(C.castShadow=!1,eo.push(C)),de){let U=lu(N);ve.add(U),eo.push(U)}let O=B.userData.lodPending;if(O&&vn){B.userData.lodPending=null;for(let $ of["near","far"])O[$]&&(O[$]=qe.posts(O[$]));let U=_e.has("fulldetail")?null:O.fine?.map(({error:$,index:re})=>({error:$,index:qe.posts(re)}));B.userData.lod={near:O.near,far:O.far,on:"near",...U&&{fine:U}},B.geometry.setIndex(O.near),vn.add(B),U&&Jr?.add(B)}}await H,bt({type:"stage",stage:"warming",frac:1}),await On(),Me.warmed=performance.now(),yl(ve,xe,pr),setTimeout(()=>yl(ve,xe,pr),15e3),Me.ready=performance.now(),setTimeout(()=>Su(xe,ao?512:1024).catch(B=>console.warn("the bark",B)).then(()=>(Me.bark=performance.now(),Gt.sow().then(B=>G1(xe,[...R.later,B].filter(Boolean),N=>_t.prepareOne(N,ve,ue))))).then(B=>{Me.allPrograms=[B,performance.now()]},B=>console.warn("later shaders",B)).then(()=>A.length&&Hi(Ae,xe,ve,new Un,A,"far off")).then(()=>zu(xe,ao?512:1024)).catch(B=>console.warn("the close tiles",B)).then(()=>{Me.tiles=performance.now()}),250),!_e.has("capture")&&!navigator.connection?.saveData&&setTimeout(()=>{let B=document.querySelector("meta[name=rooms]")?.getAttribute("content");B&&!_e.has("src")&&document.head.append(Object.assign(document.createElement("link"),{rel:"modulepreload",href:B,fetchPriority:"low"}))},4e3),Xe&&Xe.layout&&Yc("setCamp",Xe.SEAT,Xe.layout),Ig(),Xe&&L&&lt(()=>import("./host-VSAUMPQ6.js"),"the fishing seat").then(({createSeat:B})=>{at=B({renderer:xe,camera:ue,scene:ve,station:Xe,sea:po,pano:Ut.panoTex,warm:N=>_t.prepare(ve,ue,N),hours:()=>ho,moving:K2,lens:(N,C,O)=>{E0.hold=1-N,ue.near=1.5+(O-1.5)*N,ue.fov=Nt.fov0+(C-Nt.fov0)*N,Zs()},onChange:N=>{Gt.setQuiet(N),N?Do.releaseMovement():Do.syncFromCamera()}}),at&&eo.push(at.root),He&&(window.FISHSEAT=at),at&&_e.get("fish")==="seat"&&at.sit()}).catch(B=>console.warn("the fishing seat did not load",B)),Xe&&He&&(window.STATION=Xe);let D=(B,N)=>Math.round(Me[N]-Me[B]);console.info(`load: fetch ${D("t0","fetched")} ms, parse ${D("fetched","parsed")} ms, build ${D("parsed","visited")} ms, finish ${D("visited","ready")} ms (warm-up included)`),window.T_LOAD=Me,l0=!!dr;let I=dr&&await Hd(dr,{lookat:Us,house:Fe,hours:z0});l0=!1;let P=document.getElementById("loading");if(P.style.opacity=0,setTimeout(()=>P.remove(),700),bt({type:"ready"}),cv.ready(),vr.ready(),I&&dr.bench&&Ge.sit(!0),He&&_e.get("off")){let B=new Set(_e.get("off").split(","));if(B.has("post")&&fv(!1),B.has("mirror")&&(Ce.noMirror=!0),B.has("shadow")&&(xe.shadowMap.enabled=!1),B.has("meadow"))for(let{mesh:N}of tn)N.visible=!1;B.has("tree")&&ve.traverse(N=>{N.isMesh&&N.geometry.attributes._tree_id&&(N.visible=!1)}),B.has("water")&&po&&(po.visible=!1),console.info("off: "+[...B].join(", "))}if(_){for(let B of _)Rt.has(B.o)&&(B.corners=B.positions.slice());Me.lightenPending=!0,l2(_,{workerUrl:new URL("./simplify-worker.js?v="+mo,import.meta.url).href,ratio:0,later:Ka.add,fine:{errors:x2,moving:[qe.mesh,qe.pending]}}).then(B=>{Me.mirrorFar=B;for(let N of _)N.o.userData.lod&&(Bs.add(N.o,x2.at(-1)),Ka.add(()=>Y2.add(N.o))),N.corners&&(Rt.levelsOf(N.o,N.corners),N.corners=null);console.info("mirror levels (desktop): "+B.map(N=>`${N[0]} ${N[1]} -> ${N[2]}`).join("; ")+` in ${B[0]?B[0][3]:0} ms`)},B=>console.warn("mirror levels failed; the mirror keeps every triangle",B)).then(()=>{let B=Rs(Ua(ve,Uc,N=>!v(N)||b.some(C=>C.o===N)).filter(N=>N.geometry.attributes.position.array));return Kc([...b,...B].map(N=>({...N,attributes:[]})),{errors:n2,workerUrl:new URL("./simplify-worker.js?v="+mo,import.meta.url).href,each:N=>{Rt.has(N.o)&&Rt.levelsOf(N.o,N.positions),N.o.userData.lod.fine&&Bs.add(N.o)}})}).then(B=>{Me.lake=B,console.info("the lake's levels (desktop): "+B.map(N=>N.join(" ")).join("; ")+` in ${B.ms} ms`)},B=>console.warn("no levels for the lake; it keeps every triangle",B)).finally(()=>{Me.lightenPending=!1})}let G=()=>{if(!Va)return;let B=Ua(ve,1500,N=>g(N)||Va.some(C=>C.o===N)).filter(N=>N.geometry.attributes.position.array);Kc([...Va,...jc(B)],{workerUrl:new URL("./simplify-worker.js?v="+mo,import.meta.url).href,each:N=>{N.o.userData.lod.fine&&Ka.add(()=>Jr.add(N.o)),Rt.has(N.o)&&Rt.levelsOf(N.o,N.positions)}}).then(N=>{Me.eyeLevels=N,console.info("eye levels (phone): "+N.map(C=>C.join(" ")).join("; ")+` in ${N.ms} ms`)},N=>console.warn("no eye levels; the near ones stay",N))};if($o?.length||G(),$o&&$o.length){Me.lightenPending=!0;let B=(qe.mesh||qe.pending)&&(qe.mesh||qe.pending).geometry;s2($o,p,{workerUrl:new URL("./simplify-worker.js?v="+mo,import.meta.url).href,far:{ratio:.04,error:.4},keep:new Set([B])}).then(N=>{Me.lightened=N;for(let C of $o)C.userData.lod&&(Ka.add(()=>vn.add(C)),Rt.levelsOf(C));console.info("lightened (phone): "+N.map(C=>`${C[0]} ${C[1]} -> ${C[2]} near / ${C[3]} far tris`).join("; ")+` in ${N[0]?N[0][4]:0} ms`)},N=>{console.warn("lightening failed; the phone keeps every triangle",N),Lr(ve,new Set([(qe.mesh||qe.pending)&&(qe.mesh||qe.pending).geometry]))}).finally(()=>{Me.lightenPending=!1,Me.lighten=performance.now(),G()})}if(Ao.readyAt||(Ao.readyAt=performance.now()),de){let B=new Ot,N=new Le,C=new go;qe.seen=()=>{let O=qe.mesh;return!O||O.castShadow||!O.visible?!!O&&O.castShadow:(O.geometry.boundingSphere||O.geometry.computeBoundingSphere(),C.copy(O.geometry.boundingSphere).applyMatrix4(O.matrixWorld),C.radius+=1,N.multiplyMatrices(ue.projectionMatrix,ue.matrixWorldInverse),B.setFromProjectionMatrix(N),B.intersectsSphere(C))}}_e.get("tier")==="phone"&&Bo.wholeLadder()})()},e=>{Ri(o0),console.error("island_world.glb failed to parse",e),pn("The island could not load.")});var lv=!0,_t=Oh({renderer:xe,samples:He&&+_e.get("msaa")||(de&&!b0?4:2),halfKuwahara:!1,lean:de});O2=!0;F1(_t.target);Gt.overPost({renderer:xe,post:_t});He&&(window.POST=_t);var cv=Lh({renderer:xe,scene:ve,extraTextures:pr,build:mo,overlay:_e.has("stats"),tier:()=>({memory:de,touch:document.body.classList.contains("touch"),applied:Ao.applied,ladderOn:Ao.on}),load:()=>Me,targets:()=>{let e=xe.domElement,t=[{name:"canvas",w:e.width,h:e.height,bpp:8}];if(t.push(..._t.targets()),po){let o=po.getRenderTarget();t.push({name:"mirror",w:o.width,h:o.height,bpp:8})}return Cn.light&&Cn.light.shadow.map&&t.push({name:"shadow",w:Cn.light.shadow.mapSize.x,h:Cn.light.shadow.mapSize.y,bpp:8}),Ya.cache&&t.push({name:"shadow cache",w:Ya.cache.width,h:Ya.cache.height,bpp:8}),t}});matchMedia("(prefers-reduced-motion: reduce)").matches&&(gt.on=!1);G2();function fv(e){lv=e}var{SUN:Cn,placeSun:sy,setLiveLight:uv,updateShadowMapSize:ly,updateShadowUniforms:cy}=Kh({scene:ve,oilSun:ct,plasterLive:kt,visibleSunOn:S0,shadow:Pe,knobs:Ce}),Ya=zf({renderer:xe,light:Cn.light,knobs:Ce,on:Pe.on,near:Pe.near,lite:Pe.lite.value>.5});He&&(window.SHADOW_CACHE=Ya);{let e=xe.shadowMap,t=e.render,o=At,n=new ke,r=o.uBranch.value.map(()=>new ke);e.render=function(...i){if(!(de&&Ce.shadowHold&&Ce.shadowEveryFrame!==!0)||!this.autoUpdate&&!this.needsUpdate)return t.apply(this,i);let a=o.uFlutter.value,s=[Ke.heave.value,Ke.roll.value,Ke.pitch.value];n.copy(o.uTrunk.value),o.uTrunk.value.set(0,0),o.uBranch.value.forEach((d,y)=>{r[y].copy(d),d.set(0,0)}),o.uFlutter.value=0,Ke.heave.value=Ke.roll.value=Ke.pitch.value=0;try{return t.apply(this,i)}finally{o.uTrunk.value.copy(n),o.uBranch.value.forEach((d,y)=>d.copy(r[y])),o.uFlutter.value=a,[Ke.heave.value,Ke.roll.value,Ke.pitch.value]=s}}}if(He){let{installDevPanel:e}=await import("./dev-panel-STLPR57B.js");await e({Vector3:K,MathUtils:lo,camera:ue,FLY:Nt,setCamMode:q2,restoreHero:M0,LOOKAT:Us,HOME_DROP:C2,postMat:_t.material,Wind:Qa,WIND:gt,placeSun:sy,HORIZON:E0,applyHorizon:Zs,COLLIDE:uo,groundY:rt,windowVariants:os,TERRAIN_PROFILE:na,setPainterly:fv,setLiveLight:uv,VISIBLE_SUN:ti,BUILD:mo})}var fy=document.getElementById("fps"),Jc=0,e0=performance.now(),fr=performance.now(),cr=0,$a=0,Qr=ao;for(let e of["pointerdown","pointermove","touchstart","keydown","wheel"])addEventListener(e,()=>{fr=performance.now()},{passive:!0});var b2=0,Ws=performance.now(),t0=new K;function mv(){if(!Fe.door||Fe.state==="ready"||Fe.pending||_e.has("nohouse"))return;ue.getWorldDirection(t0);let e=!1;for(let t of Fe.doors){let o=t.x-ue.position.x,n=t.z-ue.position.z,r=Math.hypot(o,n);r>30||Math.abs(ue.position.y-t.y)>3||(Fe.state==="idle"&&r<20&&Fe.prefetch(),r<4.5&&o*t0.x+n*t0.z>.35*r&&(e=!0))}Fe.byDoor=e,e?Oo().show(Fe.state==="failed"?"try again":Hf.in,()=>{Nt.on||q2("fly"),Do.releaseMovement(),Fe.pending=!0,Oo().show("0%",null),Fe.state==="failed"&&(Fe.state="idle"),Fe.load()}):Oo().hide()}var Os=V1(xe.getContext()),S2={position:new K,rotation:new Bt,projection:new Le,w:0,h:0,remember(){this.position.copy(ue.position),this.rotation.copy(ue.quaternion),this.projection.copy(ue.projectionMatrix),this.w=xe.domElement.width,this.h=xe.domElement.height},unchanged(){return this.w===xe.domElement.width&&this.h===xe.domElement.height&&this.position.distanceToSquared(ue.position)<1e-8&&1-Math.abs(this.rotation.dot(ue.quaternion))<1e-10&&this.projection.equals(ue.projectionMatrix)}};xe.setAnimationLoop($1(e=>{if(!Me.ready||l0)return;let t=window.SCROLL;if(t?.busy&&(fr=performance.now(),t.inside)){$a=cr=0,Ws=fr,t.frame(e);return}let o=Os.ready(),n=performance.now(),r=Fe.pending&&Fe.state==="loading";if(r&&(Oo().show(Math.min(99,Math.round(100*Fe.progress))+"%",null),(!o||!Bo.resizePending)&&S2.unchanged()&&(Os.slow||Fe.view?.covered(ue)))){$a=cr=0,Ws=n;return}(Do.active()||at&&at.moving)&&(fr=n);let i=!(at&&at.busy)&&!ho?.busy&&!Vs?.day.on&&n-fr>(Qr?2e4:2e3),a=Ce.dragFps!==!1&&n-fr<400,d=i&&window.HOUSE_WALK?.cat?.inAction()?Qr?1e3/30:1e3/60:Qr?1e3/20:1e3/30,y=r?1e3/12:i?d:Qr&&!a?1e3/30:0;if(He&&(window.__rest={idle:i,minInterval:y,sinceInput:Math.round(n-fr),touch:Qr}),e>0||(e=n),y||(cr=0),y){if(e<cr-4)return;cr=e-cr>y?e+y:cr+y}let u=performance.now(),c=$a?e-$a:u-Ws;$a=e;let f=c/1e3,l=Math.min(f,1/15),m=Math.min(f,.1);Ao.on&&Ao.readyAt&&u-Ao.readyAt>3e3&&!i&&!r&&Bo.tierStep(c,u,Qr?40:20),Ao.readyAt&&cv.frame(c),Ws=u,gt.on&&(b2+=l,Qa.step(l),St.step(l),At.step(l),qe.step(l)),gt.t.value=b2,Ut.update(m),Gt.parts.flock.others=Ge.state!=="free"||!!ho?.busy,Gt.update(m),Za?.update(m),o&&dv(),at&&at.busy?at.tick(m):(Nt.on?V2(m):$2(m),mv(),Ge.tick(m)),c0.step(),ho?.tick(m),Vs?.tick(m,Ge.place?Ge.state:"free");{let w=Za?.footing;w?ra.tread("finch",w[0],w[2],.25,1.1):ra.lift("finch")}ra.update(ue.position,u/1e3),u-e0>=500&&(fy.textContent=`${Math.round(Jc*1e3/(u-e0))} fps \xB7 wind ${Qa.U.toFixed(1)} m/s`,Jc=0,e0=u),!Nt.on&&!(at&&at.busy)&&(_0.update(),U2(null)),at&&at.near(ue.position),Ug(),o&&(Jc++,T0(e),t?.busy&&t.after(l),Fe.state==="loading"||Fe.state==="idle"&&Fe.byDoor?(S2.remember(),Os.submitted()):Os.clear())}));var Ps=!0,_2=-1,E2=0,h0=0;function dv(){Bo.resizeForFrame()&&(ue.aspect=innerWidth/innerHeight,Nt.fov0=I2(ue.aspect),at?.busy||(ue.fov=Nt.fov0),Zs(),Ge.refit())}function T0(e=performance.now()){Bo.resizePending&&dv(),window.HOUSE_WALK?.cat?.advance(e),h0++,Ka.look(ue);let t=.5*xe.domElement.height*Math.abs(ue.projectionMatrix.elements[5]),o=Ja.update(Math.hypot(ue.position.x-At.cx,ue.position.z-At.cz),t);if($s?.update(ue,xe),Ja.main(),Q2?.update(ue),de){let a=vn.update(ue),s=performance.now();(Ce.shadowHold&&Ce.shadowEveryFrame!==!0?a||Ya.stats.away||Math.abs(o-_2)>.05||s-E2>4e3:Ce.shadowEveryFrame!==!1||(h0&1)===1)&&(Ps=!0,_2=o,E2=s),xe.shadowMap.autoUpdate=!1,xe.shadowMap.needsUpdate=Ps,Ps=!1}hn.update(ue)&&(Ps=!0),Ce.eyeLevel!==!1&&(Y2||Jr)?.eye(ue,t,Ce.eyePx),Is.update(ue),ja.update(ue),X2.update(ue),Ce.insectSight!==!1?Gt.insects.look(ue):Gt.insects.show(),Cs?.update(ue,t),Fs?.update(ue,t),Pn&&(Pn.swell.want=Ge.place?.swell&&(Ge.state==="seated"||Ge.state==="in")?1:0),Pn&&Pn.updateCamera(ue,xn.level,at?.busy,at&&Xe.SEAT),ly(),cy(),Jd(gt.t.value),js.value=Ce.lodOff?0:1,Ce.mirrorKeep!==void 0&&(L0.value=Ce.mirrorKeep),hl(ue,1,js.value>=.5,Ce.lodRangeOff),ea?.update(ue,xe);let n=window.HOUSE_WALK,r=(n?n.byClosedWall:Fe.byDoor)&&Ce.doorView!==!1&&Fe.view,i=Ce.roomView!==!1&&n?.windows;n?.glass?.draw(ue,Ce.glass!==!1);try{let a=Ce.sightLines===!1?null:f0;r&&r.begin(ue,po,tn,a),i&&i.begin(ue,n.doors,xe.shadowMap,zt,po,tn,Ce.roomInMirror?null:eo,Ce.roomRanges!==!1,a,Fe.view,Ce.storeys!==!1?n.storeys:null),Ce.turfCut!==!1&&ea?.cut(P2(ue)),lv?_t.render(ve,ue,Ce):xe.render(ve,ue)}finally{Wg(),i&&i.end(),r&&r.end()}}window.RENDER_ONCE=T0;He&&(window.BODIES=Rt);window.STEP=e=>{Nt.on?V2(e):$2(e),mv()};window.HOUSE=Fe;M2();
