import{a as Yo,b as Zf,c as Qf,d as Jf,e as e1,f as t1,i as o1,j as x1}from"./chunk-XQY3EZFI.js";import{a as wi,b as ll,c as n1}from"./chunk-U3BZ5WVI.js";import{a as pi}from"./chunk-EPTKEVQR.js";import"./chunk-W7XQOXV5.js";import{a as ol,b as Un,c as gf}from"./chunk-W2QW5VA4.js";import{a as ut,b as Vn,c as yf,d as wf,e as bf}from"./chunk-FHT5FSEO.js";import{a as Vf}from"./chunk-2XYARAY5.js";import{a as vf,c as xf,d as Yf,e as d1,g as v1}from"./chunk-ITSGHWVW.js";import{A as p1,B as Ei,D as h1,a as zf,b as eo,f as r1,h as a1,i as i1,k as s1,n as l1,o as c1,s as Sn,t as Zo,u as bi,v as f1,w as u1,x as m1,y as Si}from"./chunk-KUNNGWAM.js";import{b as U1,c as V1}from"./chunk-AAEIPFEF.js";import{a as rl}from"./chunk-7BJK746O.js";import{e as Ff,f as ot,g as If,h as qf,i as xi,j as Gf,k as Uf}from"./chunk-NXZV3RCW.js";import{a as sf,b as lf,c as cf,d as ff,e as uf,f as mf,g as df,h as pf,i as hf,j as br,k as _r,l as ca,m as Af,n as Df,o as Bf,p as Wf,q as Of,r as Pf,s as vi,v as Cf,x as Kf,y as Xf,z as sl}from"./chunk-WRILDNS2.js";import{A as M1,B as k1,C as ml,D as z1,E as L1,F as T1,G as Ri,J as R1,N as A1,O as D1,P as B1,R as H1,T as kr,U as G1,V as hl,W as Di,X as vl,a as st,b as Lf,c as Tf,d as _n,e as Er,f as Mr,g as gi,i as yi,j as _i,k as g1,l as y1,m as Mi,n as ki,o as w1,p as zi,q as Qo,r as cl,s as b1,t as fl,u as Li,v as Ti,w as _1,x as S1,y as ul,z as E1}from"./chunk-25X4TTE5.js";import{a as wo,c as li}from"./chunk-GCIA4PMW.js";import{a as Xo,b as mi}from"./chunk-VEGBX3Z5.js";import{b as N1,d as W1,f as Ai,g as O1,h as P1,i as dl,j as pl,k as C1,l as F1,m as I1,n as q1}from"./chunk-S4TO55OX.js";import{a as _f,b as Sf,c as wr,d as la,e as Ef,f as di,g as Mf,h as kf,i as nl,j as bo,k as Mt,l as Rf,m as No}from"./chunk-E74CXJV2.js";import{a as gt,b as hi,c as Sr,d as al,e as Hf,f as Nf,g as $f,h as jf,i as il}from"./chunk-WQDIO3SR.js";import{i as ui}from"./chunk-JGX6IF5S.js";import{b as bn,c as gr,e as Et,f as yr,g as ci,h as fi}from"./chunk-Y5GF4VMM.js";import{a as Ae}from"./chunk-ML3HZVJS.js";import{$ as F0,$a as sa,$b as af,Aa as jt,B as $t,Ca as Kt,D as vr,Da as ia,E as Bo,Ea as we,F as W0,Fa as q0,G as oi,Ga as ft,H as Ho,Ha as Ke,I as jo,Ia as De,J as O0,K as P0,Ka as G0,La as xt,Ma as U0,Na as ai,Oa as V0,Pa as Ot,Q as C0,Qa as xo,Ra as $0,Rb as tf,Ta as j0,Tb as of,Ua as ii,Va as si,Wa as Gn,Wb as nf,Xa as K0,Ya as X0,Yb as rf,Za as go,_ as ni,_a as Y0,aa as ho,c as z0,db as yo,e as L0,fa as ri,fb as Z0,g as it,ga as aa,h as T0,i as R0,ia as so,ja as Se,l as A0,oa as Je,ob as Q0,p as D0,pa as Ko,r as B0,ra as Bt,rb as J0,sa as K,ta as Ze,u as H0,ua as vo,v as N0,va as I0,w as ti,wa as Te,wb as ef,y as po,ya as xr}from"./chunk-JSTL4IB7.js";import"./chunk-WOT6VMZA.js";var{sin:zr,cos:fa,abs:sv,PI:$1}=Math,ua={x:1.466,y:2.511,z:-8.026,pitch:.36},xl={x:[3.966,5.366],old:(e,t,n)=>(e>3.92&&e<4.01||e>5.32&&e<5.41)&&t>.64&&t<.87&&n>-8.09&&n<-7.8};function j1(){let e=li({lod:!0}),t=5260085,n=8743241;function o(a,s,d,g,p,c,f,l=0){let m=[];for(let v of[-1,1])for(let S of[-1,1])for(let y of[-1,1]){let x=S*p*.5,h=y*c*.5;m.push(wo(a+v*g*.5,s+x*fa(l)-h*zr(l),d+h*fa(l)+x*zr(l)))}function _(v,S,y,x,h){let w=e.point(m[v],f,h),b=e.point(m[S],f,h);e.face(w,b,e.point(m[y],f,h),e.point(m[x],f,h))}_(0,2,4,6,1),_(1,5,3,7,.68),_(0,1,2,3,.61),_(4,6,5,7,.84),_(2,3,6,7,1.23),_(0,4,1,5,.45)}let r=[8685940,8292471,8555900,7898229,8884603];for(let a of sf)for(let s of[-1,1]){let d=a+s*lf,g=df(d);for(let p=0;p<5;p++){let[c,f]=pf(d,p),l=g+c,m=ff+f-c;o(d+(p-2)*cf,l+m*.5,uf+.0305,.097,m,.061,r[(p+(s===1?2:0))%5])}for(let p of mf){let c=g+p;o(d,c,-7.901,.5,.079,.039,7633766),o(d,c+.038,-7.926,.5,.009,.009,10921346),o(d-s*.117,c,-7.926,.31,.028,.011,t),e.tube(wo(d-s*.267,c-.038,-7.92),wo(d-s*.267,c+.038,-7.92),.014,.014,t,7);for(let f of[0,.19])e.blob(d-s*f,c,-7.935,.01,.01,.005,10059869,0,4)}}let i=ua.x;for(let a of[-1,1]){let s=i+.643*a;o(s,2.33,-7.837,.063,.394,.081,6902584),o(s,2.449,-8.046,.058,.062,.47,8020550,-ua.pitch),o(s,2.321,-8.036,.064,.063,.428,n,.56)}for(let a=0;a<10;a++){let s=i+(a-4.5)*.165,d=.011*fa(a*1.35)-.016*zr(a*$1/9);o(s,ua.y+d*.4,ua.z,.163,.044,.598+.016*zr(a*3),[8744275,9599835,9008734][a%3],-ua.pitch)}o(i,2.373,-8.289,1.683,.079,.054,7757896),o(i,2.417,-8.302,1.695,.019,.058,10127725);for(let a of xl.x){o(a,.706,-7.806,.062,.3,.052,6046258),o(a,.836,-7.964,.056,.04,.3,6703670);let s=7,d=.021,g=[];for(let p=0;p<=s;p++){let c=p/s*$1/2,f=.232,l=.594+f*zr(c),m=-7.826-.25*(1-fa(c)),_=wo(0,.25*zr(c),f*fa(c)).normalize(),v=.019+.007*sv(2*p/s-1);g.push([-1,1].map(S=>[-1,1].map(y=>wo(a+y*d,l+S*v*_.y,m+S*v*_.z))))}for(let p=0;p<s;p++){let[c,f]=[g[p],g[p+1]],l=6440757,m=.62+.4*p/s,_=(v,S,y,x,h)=>e.face(e.point(v,l,h),e.point(S,l,h),e.point(y,l,h),e.point(x,l,h));_(c[0][0],c[0][1],f[0][0],f[0][1],1.25-m*.5),_(c[1][1],c[1][0],f[1][1],f[1][0],m),_(c[0][1],c[1][1],f[0][1],f[1][1],.88),_(c[1][0],c[0][0],f[1][0],f[0][0],.88)}}return e.finish("Weathered shutters and rain board")}var lv=`
varying highp vec4 vCloth; varying highp vec4 vSewn; varying vec3 vFold;
float wHash(vec2 p) { p = fract(p * vec2(.1031, .1030)); p += dot(p, p.yx + 33.33); return fract((p.x + p.y) * p.x); }
float wNoise(vec2 p) { vec2 i = floor(p), u = fract(p); u = u * u * (3. - 2. * u); return mix(mix(wHash(i), wHash(i + vec2(1., 0.)), u.x), mix(wHash(i + vec2(0., 1.)), wHash(i + 1.), u.x), u.y); }
float wBand(float v, float at, float half_, float px) { return clamp((half_ - abs(v - at)) / max(px, .0002) + .5, 0., 1.) * min(1., 2. * half_ / max(px, .0002)); }
${xf}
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
    if (red) { float waist = p.y - .40 - .010 * sin(p.x * 21.), band = wBand(waist, 0., .011, px); k *= 1. - .10 * band; k *= 1. - .16 * exp(-pow((abs(waist) - .011) / max(.0014, px * .7), 2.)) * few; k *= 1. - .14 * smoothstep(.012, .02, waist) * exp(-waist / .055) * smoothstep(.35, .9, wNoise(vec2(p.x * 95., p.y * 4.))); }
  }
  return clamp(k, 0., 1.);
}
`,cv="-.04, .58",fv=".85",uv=".55",mv=".6",K1=".55",dv=1,pv=25*5e-4,hv=`
uniform float uWashNight, uWashGold;

vec3 wHeld() { return wIs(2.) ? vec3(.040, .430, .92) : wIs(3.) ? vec3(.030, .570, .70) : wIs(4.) ? vec3(.025, .545, .50) : wIs(5.) ? vec3(.074, 1.115, 1.08) : wIs(6.) ? vec3(.030, .370, .90) : wIs(7.) ? vec3(.030, .630, .74) : vec3(.055, .285, .90); }
float wWide() { return wIs(2.) ? .47 : wIs(3.) ? .62 : wIs(4.) ? .57 : wIs(5.) ? 1.18 : wIs(6.) ? .40 : wIs(7.) ? .66 : .415; }
vec3 washingLight(vec3 col, vec3 n, vec3 look, vec3 sun, float lit) {
  if (vCloth.w > 1.5) lit = mix(lit, 1., uWashNight);

  float face = vSewn.w > .5 ? 1. : -1.; n = normalize(n);
  if (vCloth.w > 1.5) { vec3 p1 = dFdx(look), p2 = dFdy(look); vec2 c1 = dFdx(vCloth.xy), c2 = dFdy(vCloth.xy); float s_ = sign(c1.x * c2.y - c2.x * c1.y);
    vec3 T = (p1 * c2.y - p2 * c1.y) * s_, B = (p2 * c1.x - p1 * c2.x) * s_; T *= inversesqrt(max(dot(T, T), 1e-20)); B *= inversesqrt(max(dot(B, B), 1e-20));
    n = normalize(n + face * ${1.27*dv} * (vFold.x * T + vFold.y * B)); }
  float f = smoothstep(-.12, .8, dot(n, sun)) * lit; if (vCloth.w < 1.5) return col * (.80 + .28 * f) * mix(.86, 1., smoothstep(0., .85, f));
  vec2 p = vCloth.xy; vec3 along = vec3(.97815, 0., .20791); if (!gl_FrontFacing) n = -n; float px = length(fwidth(p)), dyed = wIs(2.) || wIs(6.) ? 1. : 0., facing = dot(n, sun), side = sign(dot(sun, along));


  float own = vCloth.w; vec3 held = wHeld(); float h = held.z, hem = vSewn.x; vec3 toEye = n; if (dot(toEye, look) > 0.) toEye = -toEye;
  float turn = dot(toEye, along) * side, plane = smoothstep(-.4, .4, turn), fa = dot(toEye, sun);
  float shade = (1. - smoothstep(${cv}, fa)) * ${fv}, deep = (1. - smoothstep(-.06, .16, fa)) * smoothstep(-.42, -.12, fa) * ${uv};

  float stood = vFold.z * face * ${(127*pv).toFixed(4)}, hollow = smoothstep(.0, .45, -stood), crest = smoothstep(.05, .40, stood); shade = max(shade, hollow * ${K1});
  vec3 high = mix(vec3(1.205, 1.160, 1.095), vec3(1.15, 1.14, 1.08), dyed), low = mix(vec3(.605, .630, .880), vec3(.72, .63, .60), dyed), core = mix(vec3(.330, .320, .495), vec3(.50, .40, .42), dyed);

  float moonward = 1. - smoothstep(.0, .055, side > 0. ? wWide() - p.x : p.x); vec3 moon = mix(vec3(1.62, .93, .84), wIs(6.) ? vec3(1.62, 1.00, 1.02) : vec3(1.22, .84, 1.60), dyed) * (1. + .20 * moonward);
  high = mix(high, moon, uWashNight); low = mix(low, moon * vec3(.70, .76, .86), uWashNight); core = mix(core, moon * vec3(.43, .50, .62), uWashNight);
  vec3 c = col * mix(mix(high, low, shade * mix(1., .9, dyed)), core, deep);
  c *= mix(vec3(.80, .84, .96), vec3(1.), lit) * (1. + .07 * crest * ${K1});
  float foot_ = smoothstep(.70, 1., p.y / h); c *= mix(vec3(1.), vec3(.97, 1.02, .90), foot_ * (.35 + .65 * shade) * (1. - dyed));

  float through = mix(smoothstep(.02, .62, -fa), smoothstep(-.10, 1., -fa), ${mv}) * lit * (1. - .45 * (1. - smoothstep(.0175, .0205, hem))) * (wIs(3.) || wIs(6.) || wIs(7.) ? .72 : wIs(2.) || wIs(8.) ? .80 : 1.) * (.50 + .30 * smoothstep(.45, 1., p.y / h) + .16 * smoothstep(.10, .45, abs(n.y)));
  c *= mix(vec3(1.), mix(vec3(1.72, 1.58, 1.34), vec3(1.60, 1.66, 1.12), foot_ * .7) * mix(1., .80, shade) * mix(.80, 1., plane), through * (1. - uWashNight));

  c *= mix(vec3(1.), own < 2.5 ? vec3(.92, .90, 1.10) : dyed > .5 ? vec3(.70, .92, 1.55) : mix(vec3(.76, .80, 1.42), vec3(.80, .875, 1.42), plane), uWashGold);
  return c;
}
`;function X1(e){let t=e.onBeforeCompile,n=e.customProgramCacheKey?.bind(e);return e.onBeforeCompile=(o,r)=>{t?.call(e,o,r),o.uniforms.uWashNight=Et,o.uniforms.uWashGold=fi,o.vertexShader=`attribute vec4 aCloth, aSewn; attribute vec3 aFold; varying highp vec4 vCloth; varying highp vec4 vSewn; varying vec3 vFold; 
`+o.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vCloth = vec4(aCloth.w < 1.5 ? (modelMatrix * vec4(position, 1.)).xyz : vec3(aCloth.xy * ${1e-4}, length(normal) - 1.), aCloth.w); vSewn = vec4(aSewn.xyz * ${1e-4}, aSewn.w); vFold = aFold;
 if (dot(transformedNormal, transformedNormal) < 1e-8) transformedNormal = vec3(0., 1., 0.);
 if (aCloth.w < 1.5 && vCloth.y < 1.17) { transformed.y -= .12 / length(modelMatrix[1].xyz); vCloth.y -= .12; }`),o.fragmentShader=lv+hv+o.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
 diffuseColor.rgb = washed(vCloth, vSewn);`)},e.customProgramCacheKey=()=>(n?n():"")+"-washing-cut",e}var{sin:$n,cos:Lr,PI:J1,min:eu,max:tu,asin:vv}=Math,gl=J1*2,xv=(e,t,n)=>{let o=eu(1,tu(0,(n-e)/(t-e)));return o*o*(3-2*o)},jn={head:.046,crotch:.0066,foot:-.07,r:.0086,nip:.0032},Y1=(e,t,n)=>[ut.mid[0]+e*ut.along[0]+(t+ut.off)*ut.across[0],n+Vn(e),ut.mid[1]+e*ut.along[1]+(t+ut.off)*ut.across[1]],Z1=0,Q1=1,gv=2,yv=3;function wv(){let e=ui(),t=jn.r,n=a=>{let s=a?13:6;yf.forEach(([p,c,f],l)=>{e.id=l;let m=1+.05*$n(l*5.1),_=Lr(c),v=$n(c),S=Lr(f),y=$n(f);e.shift=([w,b,E])=>{let z=w*_-E*v,u=w*v+E*_;return Y1(p+z,b*S-u*y,b*y+u*S+Vn(p)-Vn(p+z))};let x=jn.head*m,h=a?[[x,1e-4],[x-6e-4,.004],[x-.0024,.0073],[x-.0054,.0094],[x-.0086,.0098],[x-.0118,.0088],[x-.0142,.007],[x-.0162,.0064],[x-.0184,.0067],[x-.022,.008],[.019,t],[.015,t],[jn.crotch,t]]:[[x,1e-4],[x-.004,.0088],[x-.01,.0096],[x-.016,.0064],[jn.crotch,t]];e.net(h.length-1,s,(w,b,E,z)=>{let[u,M]=h[z],k=w*gl;e.put([M*Lr(k),M*$n(k),u],w,u,Z1)}),a&&e.net(3,s,(w,b,E,z)=>{let u=w*gl,M=t+[2e-4,.001,.001,2e-4][z];e.put([M*Lr(u),M*$n(u),[.0108,.011,.0182,.0184][z]],w,z/3,gv)});for(let w of[-1,1]){let b=a?[0,.1,.3,.55,.78,.92,.975,1]:[0,.5,1],E=(z,u)=>{let M=jn.crotch+(jn.foot*m-jn.crotch)*z,k=t*(1-.1*z)*(z>.9?Math.sqrt(tu(.1,1-((z-.9)/.108)**2)):1),L=.004+.003*xv(.55,1,z),R=vv(eu(.94,.003/k)),D=R+(J1-2*R)*u;return[k*Lr(D),w*(L+k*$n(D)-.003),M]};e.net(b.length-1,a?10:4,(z,u,M,k)=>e.put(E(b[k],z),.5+w*(.05+.4*z),E(b[k],z)[2],Z1)),e.net(b.length-1,1,(z,u,M,k)=>e.put(E(b[k],z),z,E(b[k],z)[2],Q1)),a&&e.net(1,10,(z,u)=>{let M=E(1,z),k=E(1,.5);e.put(u?[0,(M[1]+k[1])/2,M[2]-8e-4]:M,z,u,Q1)})}}),e.shift=p=>p,e.id=20;let d=a?140:40,g=a?9:4;e.net(d,g,(p,c)=>{let f=ut.end*(2*c-1),l=p*gl;e.put(Y1(f,ut.r*Lr(l),ut.r*$n(l)),p,f,yv)})};n(!0);let o=e.index.length;n(!1);let r=e.mesh("","",null,"","").geometry,i=r.index.array;return{geometry:r,near:new we(i.slice(0,o),1),far:new we(i.slice(o),1)}}var bv=`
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
`;function ou(e){let{geometry:t,near:n,far:o}=wv(),r=new Kt({side:it,fog:!0});t.setIndex(n),t.computeBoundingSphere(),r.name="line-pegs",e(r);let i=r.onBeforeCompile,a=r.customProgramCacheKey.bind(r);r.onBeforeCompile=(d,g)=>{i.call(r,d,g),d.vertexShader=`attribute vec3 made; attribute float own; varying vec4 vPeg; varying vec3 vPegAt;
`+d.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vPeg = vec4(made, own); vPegAt = position;`),d.fragmentShader=`varying vec4 vPeg; varying vec3 vPegAt;
`+bv+d.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
 diffuseColor.rgb = linePegs(vPegAt, vPeg);`)},r.customProgramCacheKey=()=>a()+"|line-pegs";let s=new De(t,r);return s.name="The line and its pegs",s.castShadow=!0,s.receiveShadow=!1,s.userData.keepPainted=!0,s.userData.lod={near:n,far:o,on:"near"},s}var Bi=.5,En=8;function _v(e,t,n){let[o,r,i]=t,a=Array.from({length:Math.ceil((n-r)/Bi)},()=>[]);for(let c=0;c<e.count;c++){let f=e.getY(c);if(f<=r||f>=n)continue;let l=e.getX(c),m=e.getZ(c);Math.hypot(l-o,m-i)<4&&a[Math.floor((f-r)/Bi)]?.push(l,m)}let s=[],d=o,g=i,p=1;return a.forEach((c,f)=>{for(let l=0;l<4;l++){let m=[];for(let S=0;S<c.length;S+=2)Math.hypot(c[S]-d,c[S+1]-g)<p*1.45+.08&&m.push(c[S],c[S+1]);if(m.length<16)return;let _=S=>{let y=m.filter((x,h)=>h%2===S).sort((x,h)=>x-h);return(y[Math.floor(y.length*.03)]+y[Math.floor(y.length*.97)])/2};d=_(0),g=_(1);let v=[];for(let S=0;S<m.length;S+=2)v.push(Math.hypot(m[S]-d,m[S+1]-g));p=v.sort((S,y)=>S-y)[v.length>>1]}s.push([d,r+(f+.5)*Bi,g,p])}),s}function nu(e,t,n){let o=_v(e,t,n);if(o.length<4)return null;let[r,i]=[o[0],o[o.length-1]];o.unshift([r[0],r[1]-1,r[2],r[3]*1.15]),o.push([i[0],i[1]+Bi,i[2],i[3]*.8]);let a=[],s=[];return o.forEach(([d,g,p,c],f)=>{for(let l=0;l<En;l++){let m=l/En*Math.PI*2;if(a.push(d+c*Math.cos(m),g,p+c*Math.sin(m)),!f)continue;let _=(f-1)*En+l,v=(f-1)*En+(l+1)%En;s.push(_,_+En,v,v,_+En,v+En)}}),Sv("Trunk shade",a,s)}function ru(e){let t=new Ke,{geometry:n}=e;t.setAttribute("position",n.attributes.position),t.setIndex(e.userData.lod.sun||e.userData.lod.far),t.boundingSphere=n.boundingSphere;let o=au("Laundry shade",t);return o.userData.shadowDynamic=o.userData.dynamic=!0,o}function Sv(e,t,n){let o=new Ke;o.setAttribute("position",new ft(t,3)),o.setIndex(n);let r=au(e,o);return r.userData.shadowStatic=!0,r}function au(e,t){let n=new De(t,new Kt({colorWrite:!1,depthWrite:!1,side:it}));return n.name=e,n.castShadow=!0,n.layers.set(_f),n}function iu(e){return e.max.z-e.min.z>3?-1:e.max.z-e.min.z>e.max.x-e.min.x?3:e.max.y+e.min.y>4.9?1:e.min.z<-3.52?2:0}var su=`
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
`;var lu=`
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
`;var Jo=`
float hwHash(vec2 p){ p=fract(p*vec2(123.34,456.21)); p+=dot(p,p+45.32); return fract(p.x*p.y); }
float hwNoise(vec2 p){ vec2 i=floor(p), f=fract(p); f=f*f*(3.-2.*f);
  return mix(mix(hwHash(i),hwHash(i+vec2(1.,0.)),f.x),mix(hwHash(i+vec2(0.,1.)),hwHash(i+vec2(1.)),f.x),f.y); }
float hwFbm(vec2 p){ return .55*hwNoise(p)+.30*hwNoise(p*2.07+vec2(7.1,3.3))+.15*hwNoise(p*4.13+vec2(1.7,9.2)); }
`,Kn=16,Pt={rect:{value:Array.from({length:Kn},()=>new Je(0,0,-1,-1))},no:{value:new Float32Array(Kn)},span:{value:Array.from({length:4},()=>new Se(0,0))},kind:{value:new Float32Array(Kn)},n:0},ma=[];function cu(e,t=!1,n=-3.52,o=1.47){if(Pt.n>=Kn)return;let r=e.max.x-e.min.x,i=e.max.z-e.min.z,a={rect:null,wall:0,kind:t?1:0,no:Pt.n++};i<r?(a.rect=[e.min.x,e.min.y,e.max.x,e.max.y],a.wall=e.min.z>n?0:1):(a.rect=[-e.max.z,e.min.y,-e.min.z,e.max.y],a.wall=e.min.x<o?2:3),ma.push(a),ma.sort((s,d)=>s.wall-d.wall||s.no-d.no),ma.forEach((s,d)=>{Pt.rect.value[d].fromArray(s.rect),Pt.kind.value[d]=s.kind,Pt.no.value[d]=s.no}),Pt.span.value.forEach((s,d)=>s.set(ma.filter(g=>g.wall<d).length,ma.filter(g=>g.wall<=d).length))}var fu=`uniform vec4 uHwOpen[${Kn}]; uniform vec2 uHwOpenSpan[4]; uniform float uHwOpenNo[${Kn}], uHwOpenKind[${Kn}];
`,uu=`{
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
}`,mu=`{

  float tile=1.-smoothstep(.25,.80,length(fwidth(vec2((u+5.246)/.2685,vRoofLocal.y/.377))));
  #ifdef USE_MAP
  vec3 baseTile=sampledDiffuseColor.rgb*diffuse;
  washed_=mix(vec3(1.),softPic(map,vMapUv,5.).rgb*diffuse/max(baseTile,vec3(.018)),1.-.25*tile); outgoingLight*=washed_;
  #endif
}`,du=`{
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
}`,pu=`{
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
}`;var da={sun:{value:null},live:{value:0}},Ev="vec3(.765,0.,.644)",Tr=ca.front,hu=.744,mt=e=>{let t=String(+e.toFixed(4)),n=/\./.test(t)?t:t+".";return e<0?`(${n})`:n},vu={day:[-.86,-1.42],low:[1.15,-.52]},_o={rafter:-6.91+(bo[0].x[0]+bo[0].x[1])/2,bay:.558,half:.043,under:4.218,out:.25,tiles:4.4,lip:.255},yl=`

float thrown(vec2 p, vec4 r, float a, float b, vec2 lean){
  if(a>=b) return -1.;
  vec2 u=(p-r.xy)/lean, v=(p-r.zw)/lean, lo=min(u,v), hi=max(u,v); return (min(min(hi.x,hi.y),b)-max(max(lo.x,lo.y),a))*min(abs(lean.x),abs(lean.y)); }

float leafShade(vec2 p, float size, vec2 heart, vec2 r){ vec2 q=p/size, c=floor(q); float in_=-1.;
  for(int j=-1;j<=1;j++) for(int i=-1;i<=1;i++){ vec2 o=c+vec2(float(i),float(j)); float a=hwHash(o+3.7), b=hwHash(o+19.1); vec2 e=((o+.5)*size-heart)/r; if(b>1.45*(1.-dot(e,e))) continue;
    vec2 d=q-o-.5-.7*(vec2(hwHash(o+41.),hwHash(o+67.))-.5); float w=a*6.283, s=sin(w), k=cos(w); d=vec2(d.x*k+d.y*s,d.y*k-d.x*s)/mix(.75,1.15,b); float half_=.34*(1.-d.x*d.x/.52)*(1.+.35*d.x); in_=max(in_,min(half_-abs(d.y),.72-abs(d.x))); }
  return in_*size; }

float lampShade(vec2 p, vec2 lean, float soft){
  vec2 top=vec2(${mt(Tr.x)},${mt(Tr.y+.457)}), tip=top+lean*${mt(Tr.z-hu)}, q=p-vec2(${mt(Tr.x)},${mt(Tr.y)})-lean*${mt(Tr.z-hu)}; if(max(abs(q.x-.10*sign(top.x-tip.x)),abs(q.y-.37))>.47) return 0.;
  float x=abs(q.x), y=q.y, w=y<.0?mix(.028,.087,smoothstep(-.052,-.004,y)):y<.237?.074+.123*y:y<.317?mix(.134,.043,pow((y-.237)/.080,.62)):y<.340?.030:mix(.054,.007,clamp((y-.340)/.034,0.,1.));
  float in_=min(w-x,min(y+.052,.376-y)), bars=min(min(w-.012-x,abs(x-.5*w)-.0045),min(min(y-.006,.226-y),abs(y-.165)-.0045));
  float s=smoothstep(-soft,soft,in_)*(1.-.2*smoothstep(-soft,soft,bars)*step(.0,y)*step(y,.237));
  vec2 d=tip-top; float rod=min(length(p-top-d*clamp(dot(p-top,d)/dot(d,d),0.,1.))-.0085,max(abs(p.x-tip.x)-.0050,max(p.y-tip.y,tip.y-.090-p.y))); return max(s,smoothstep(soft,-soft,rod)); }

float castShade(vec2 p, float z, float px, float low){
  vec2 lean=mix(vec2(${vu.day.map(mt)}),vec2(${vu.low.map(mt)}),low); float down=-lean.y;

  p+=.009*(vec2(hwNoise(p*vec2(2.1,3.3)+3.),hwNoise(p*vec2(3.7,1.9)+17.))-.5)+.004*(vec2(hwNoise(p*vec2(13.,11.)+5.),hwNoise(p*vec2(9.,17.)+31.))-.5);
  p+=lean*z; float past=z+.004+.026*smoothstep(.0,.02,z);
  float in_=past>${mt(_o.lip)}?-1.:p.y-(${mt(_o.tiles)}-${mt(_o.lip)}*down)+.020*abs(sin((p.x-lean.x*${mt(_o.lip)})*14.6));
  float t=(${mt(_o.under)}-p.y)/down; if(t>past&&t<${mt(_o.out)}+.02){ float x=(p.x-lean.x*t-${mt(_o.rafter)})/${mt(_o.bay)}; in_=max(in_,min(${mt(_o.half)}-abs(fract(x+.5)-.5)*${mt(_o.bay)},(${mt(_o.out)}-t)*down)); }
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
`;function Rr(e,t=.744,n="1.",o="vCastAt"){let r=e.onBeforeCompile,i=e.customProgramCacheKey.bind(e);return e.onBeforeCompile=(a,s)=>{r.call(e,a,s),Object.assign(a.uniforms,{uCastSun:da.sun,uCastLive:da.live,uCastLow:bn,uCastNone:Et,...a.uniforms.uHwOpen?{}:{uHwOpen:Pt.rect,uHwOpenSpan:Pt.span,uHwOpenKind:Pt.kind}}),a.vertexShader=`varying vec3 vCastAt;
`+a.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vCastAt=position;`),a.fragmentShader=`varying vec3 vCastAt; uniform vec3 uCastSun; uniform float uCastLive, uCastLow, uCastNone; uniform vec4 uHwOpen[16]; uniform vec2 uHwOpenSpan[4]; uniform float uHwOpenKind[16];
`+(/float hwNoise/.test(a.fragmentShader)?"":Jo)+yl+a.fragmentShader.replace("#include <opaque_fragment>",`
      { vec3 way_=normalize(cross(dFdx(vCastAt),dFdy(vCastAt))); if(vCastAt.z>${mt(t)}-.30&&abs(way_.z)>.35){ float px_=max(length(dFdx(vCastAt)),length(dFdy(vCastAt))), sun_=smoothstep(.10,.62,dot(${Ev},normalize(mix(vec3(.840,.242,.485),uCastSun,uCastLive))))*(1.-uCastNone)*${n};
        if(sun_>.02) outgoingLight*=castTone(castShade(${o}.xy,${o}.z-${mt(t)},px_,uCastLow)*sun_,${o}.y); } }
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
`;var kn={tile:{value:null},on:{value:0},dusk:Et,hour:yr,day:ci},Mv=`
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
`;async function gu(e,t){let n=la(e,Mv,t,"bark");await e.compileAsync(n.scene,n.camera),kn.tile.value=n.paint(!0,t<1024?2:8).texture,kn.on.value=1}var Ar={behind:[.3,.42],wide:[.66,.36],from:[1.25,1.75],to:[2.2,2.7]},Dr=e=>e.toFixed(2),yu=`
float trunkShade(vec3 p, vec3 sun) {
  float level = max(length(sun.xz), .05); vec2 s = sun.xz / level, b = p.xz - vec2(29.507, -3.097);
  float behind = -dot(b, s), meets = p.y + behind * sun.y / level, wide = mix(${Dr(Ar.wide[0])}, ${Dr(Ar.wide[1])}, smoothstep(${Dr(Ar.from[0])}, ${Dr(Ar.from[1])}, meets));
  return smoothstep(${Ar.behind.map(Dr)}, behind) * (1. - smoothstep(wide - .08, wide, abs(dot(b, vec2(-s.y, s.x))))) * (1. - smoothstep(${Ar.to.map(Dr)}, meets)) * smoothstep(.96, .985, dot(s, vec2(.866, .500)));
}
`,wu=`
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
`,wl={side:[-.921,.391],dusk:{dark:[.125,.078,.076],middle:[.36,.212,.186],lit:[.8,.4,.37],grass:[.085,.12,.06],edge:[.392,.162,.195],quiet:[.275,.117,.162]},night:{dark:[.072,.052,.06],middle:[.16,.118,.118],lit:[.66,.5,.57],grass:[.04,.075,.04],edge:[.205,.314,.418],quiet:[.125,.2,.28]}},xu={far:[.4,.34,.42],near:[.66,.5,.57]},Wo=e=>e.toFixed(3),en=e=>`vec3(${e.map(t=>t.toFixed(3))})`,Br=e=>`mix(${en(wl.dusk[e])}, ${en(wl.night[e])}, night)`,Hr={toward:2.92,half:.8,near:3.22},bu=`
uniform float uBarkHour; vec3 barkEdge = vec3(0.); float barkShine = 0.;
vec4 moonHash(vec2 p) { return fract(sin(vec4(dot(p, vec2(127.1, 311.7)), dot(p, vec2(269.5, 183.3)), dot(p, vec2(419.2, 371.9)), dot(p, vec2(77.3, 157.1)))) * 43758.5453); }
float moonSway(vec2 p, vec2 n, float seed) { vec2 i = floor(p), f = fract(p); f = f * f * f * (f * (f * 6. - 15.) + 10.); return mix(mix(moonHash(mod(i, n) + seed).x, moonHash(mod(i + vec2(1., 0.), n) + seed).x, f.x), mix(moonHash(mod(i + vec2(0., 1.), n) + seed).x, moonHash(mod(i + 1., n) + seed).x, f.x), f.y) - .5; }
vec2 moonStrokes(float r, float one) {
  vec2 w = barkAt + vec2(.115, 0.) * moonSway(barkAt * vec2(2., 3.), vec2(2., 3.), 301.) + vec2(.052, .012) * moonSway(barkAt * vec2(5., 8.), vec2(5., 8.), 307.), n = vec2(7., 3.), q = w * n, c = floor(vec2(q.x - .5, q.y)), got = vec2(0.);
  for (int j = -1; j <= 1; j++) for (int i = 0; i <= 1; i++) {
    vec2 o = c + vec2(float(i), float(j)); vec4 h = moonHash(mod(o, n) + 341.); vec2 at_ = o + .5 + (h.xy - .5) * vec2(.72, .95), to = q - at_;
    float there = mod(3.14159 * (at_.x / 7. - .0245 * at_.y), 6.28318); if (abs(there - ${Wo(Hr.toward)}) > ${Wo(Hr.half)} || abs(to.y) > .643 || abs(to.x) > .30) continue;
    vec4 k = moonHash(mod(o, vec2(14., 97.)) + 577.); if (k.z > .92) continue;
    float a = to.y * .7 / mix(.20, .45, k.x), across = abs(to.x * .4488 * r + .012 * sin(to.y * 4. + 6. * k.y)), wide = mix(.006, .015, k.w) * max(0., 1. - a * a), on_ = clamp((wide - across) / one + .5, 0., 1.) * min(1., 2. * wide / one);
    if (on_ > got.x) got = vec2(on_, smoothstep(${Wo(Hr.near)}, ${Wo(Hr.near+.06)}, there)); }
  return got;
}
vec4 barkEve(vec3 p, vec3 px, vec3 py, vec3 n, vec3 look, vec3 key, vec3 q, vec4 stroke, float own) {
  float night = smoothstep(.31, .42, uBarkHour) * (1. - smoothstep(.66, .74, uBarkHour)), one = length(abs(px) + abs(py)), w = clamp(9. * one, .012, .20);
  vec2 R, k = normalize(key.xz), side = vec2(${wl.side.map(Wo)}); float r, out_; vec4 s = barkTile(p, px, py, n, own, R, r, out_); s = mix(vec4(.5, .5, 0., 0.), s, uBarkOn);
  vec2 round_ = own > .5 ? normalize(n.xz + 1e-4) : normalize(mix(R, n.xz, .42)); vec3 t = q + vec3(.10, 0., .06) * q.y;
  float long_ = mossNoise(t * vec3(8.5, .62, 8.5) + 5.), pull = mossNoise(t * vec3(11., .50, 11.) + 23.), torn = .20 * (s.r - .5) + .16 * (s.g - .5);
  float lie = dot(round_, side) + .60 * (long_ - .5) + .36 * (s.r - .5) + .18 * (s.g - .5), dark = 1. - smoothstep(.46 - w, .46 + w, lie);

  float sunk = (1. - own) * max(1. - smoothstep(1.28, 1.78, p.y + .22 * (long_ - .5)), .9 * smoothstep(.80, 1.45, r));
  float laid_ = night < 1. ? mossNoise(t * vec3(25., 1.0, 25.) + 53.) + .22 * (s.g - .5) + .34 * (s.r - .5) : 0., need = mix(.84, .53, smoothstep(.42, 1.06, lie)) + .06 - .10 * smoothstep(1.9, 2.8, p.y) + .30 * sunk, lit = (1. - night) * (1. - dark) * smoothstep(need - .5 * w, need + .5 * w, laid_) * (1. - smoothstep(.1, .4, s.b));
  vec3 c = mix(${Br("middle")} * mix(.72, 1.22, smoothstep(.44 - w, .44 + w, s.r)), ${Br("dark")}, dark);

  float up = smoothstep(.60 - w, .60 + w, pull + torn), down = 1. - smoothstep(.40 - w, .40 + w, pull + torn);
  c *= 1. + (.22 + .24 * dark) * up - .30 * down + (.16 + .50 * dark) * (s.r - .5) + .26 * (s.g - .5); c = mix(c, ${Br("lit")} * (1. + .22 * (s.g - .5)), lit);
  if (night > 0. && own < .5 && out_ < 1. && dot(R, vec2(${Wo(Math.cos(Hr.toward))}, ${Wo(Math.sin(Hr.toward))})) > .42) { vec2 m = moonStrokes(r, one); c = mix(c, mix(${en(xu.far)}, ${en(xu.near)}, m.y) * (1. + .16 * (s.g - .5)), m.x * night * (1. - out_) * (1. - .75 * smoothstep(.3, .7, s.b)) * uBarkOn); }

  float some = smoothstep(.44, .56, mossNoise(q * vec3(3.3, .75, 3.3) + 41.)), ends = 1. - smoothstep(.36, .44, pull);
  c *= 1. - .70 * s.b * max(ends, mix(.42, some, dark));

  float turn_ = .21 * (1. - night), over = abs(dot(n, look)); vec2 across = normalize(vec2(-look.z, look.x) + 1e-4), at_ = vec2(k.x - turn_ * k.y, k.y + turn_ * k.x); float hand = dot(across, at_), way = smoothstep(.04, .20, abs(hand)) * mix(smoothstep(.50, .74, dot(R, across) * sign(hand)), smoothstep(-.1, .2, dot(n.xz, at_)), out_);
  float in_ = max(mix(.22, .11, out_) * (1. - sqrt(max(0., 1. - over * over))), mix(.20, .40, out_) * over * one / max(fwidth(over), 1e-5)), dab = mossNoise(vec3(q.x * 1.5, q.y * 4.2, q.z * 1.5) + 77.) + .30 * (s.g - .5) + .22 * (s.r - .5);
  float wide = mix(.060, .030, out_) * smoothstep(.32, .54, dab) * way, e = smoothstep(.002, .008, wide) * (1. - smoothstep(wide - .7 * one - .002, wide + .7 * one + .002, in_)) * (1. - smoothstep(.15, .45, s.b));
  c = mix(c, ${Br("grass")} * (.75 + .5 * s.g), sunk * mix(.50, .72, night)); e *= 1. - night;
  barkEdge = mix(${Br("quiet")}, ${Br("edge")}, smoothstep(1.70, 2.05, p.y));
  return vec4(c, e);
}
`,Mn={from:[.055,.114],to:[.88,.93],side:[-.866,.5],dark:[.17,.098,.14],middle:[.265,.125,.078],gold:[.415,.285,.165],green:[.15,.165,.03]},_u=`
float barkLowSun() { return smoothstep(${Mn.from.map(Wo)}, uBarkHour) * (1. - smoothstep(${Mn.to.map(Wo)}, uBarkHour)); }
vec3 barkLow(vec3 p, vec3 px, vec3 py, vec3 n, vec3 q, float seen, float own) {
  vec2 R; float r, out_, a_, one = length(abs(px) + abs(py)), w = clamp(9. * one, .012, .20); vec4 s = mix(vec4(.5, .5, 0., 0.), barkTile(p, px, py, n, own, R, r, out_), uBarkOn);
  vec2 round_ = own > .5 ? normalize(n.xz + 1e-4) : normalize(mix(R, n.xz, .42)); vec3 t = q + vec3(.10, 0., .06) * q.y;
  float long_ = mossNoise(t * vec3(8.5, .62, 8.5) + 5.), pull = mossNoise(t * vec3(11., .50, 11.) + 23.), torn = .20 * (s.r - .5) + .16 * (s.g - .5);
  float lie = dot(round_, vec2(${Mn.side.map(Wo)})) + .80 * (long_ - .5) + .36 * (s.r - .5) + .18 * (s.g - .5) - 1.4 * (1. - smoothstep(.25, .70, seen)), dark = 1. - smoothstep(.42 - w, .42 + w, lie), lit = smoothstep(.80 - w, .80 + w, lie);
  vec3 c = mix(mix(${en(Mn.middle)}, ${en(Mn.gold)}, lit), ${en(Mn.dark)}, dark);
  float up = smoothstep(.60 - w, .60 + w, pull + torn), down = 1. - smoothstep(.40 - w, .40 + w, pull + torn);
  c *= 1. + (.26 + .22 * dark) * up - (.28 + .10 * dark) * down + (.44 + .36 * dark) * (s.r - .5) + (.24 + .12 * dark) * (s.g - .5);
  float ridge = abs(mossNoise(t * vec3(13., .55, 13.) + 61.) + .10 * (s.g - .5) - .5), wide = .034 * smoothstep(.28, .62, 1. - long_ + .5 * (s.r - .5)), v = clamp(5. * one, .006, .10);
  c *= 1. - .52 * (1. - smoothstep(wide - v, wide + v, ridge)) * smoothstep(.0, .02, wide);
  float some = smoothstep(.50, .60, mossNoise(q * vec3(4., 1.1, 4.) + 41.)), knot = s.b * max(some, .75 * dark), lip = 0.; vec2 b_;
  if (some * s.a > .04 && s.b < .9 && dark < .9) lip = uBarkOn * some * max(0., barkTile(p + vec3(0., .020, 0.), px, py, n, own, b_, a_, a_).b - s.b);
  c *= 1. - .68 * knot; c = mix(c, c * 1.5 + ${en(Mn.gold.map(e=>e*.12))}, lip * (1. - .5 * dark));
  return mix(c, ${en(Mn.green)} * (.45 + .75 * lit + .3 * (s.r - .5)), .55 * (1. - own) * (1. - smoothstep(1.30, 1.64, p.y + .16 * (s.r - .5))));
}
`;var pa={tile:{value:null},on:{value:0}},kv=`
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
`,zv=`
vec4 at(ivec2 p) { ivec2 n = textureSize(uFrom, 0); return texelFetch(uFrom, (p + n) % n, 0); }
float up(ivec2 p) { vec4 a = at(p); return (a.r + a.g / 255.) * 5.; }
vec4 paint(vec2 uv) {
  ivec2 p = ivec2(gl_FragCoord.xy), i = ivec2(2, 0); float m = 4. * 3. / float(textureSize(uFrom, 0).x); vec4 a = at(p);
  return vec4(clamp(.5 + .5 * .008 * vec2(up(p + i) - up(p - i), up(p + i.yx) - up(p - i.yx)) / m, 0., 1.), a.b, a.a);
}
`;async function Su(e,t){let n=la(e,kv,t,"coat-height");await e.compileAsync(n.scene,n.camera);let o=n.paint(!1),r=la(e,zv,t,"trowel",o.texture);await e.compileAsync(r.scene,r.camera),pa.tile.value=r.paint().texture,o.dispose(),pa.on.value=1}function Eu(e,t,n=0){let o=new Int32Array(t*t),r=o.length,i=0,a=0,s=0;for(;s<r;){for(;a<24;)i|=(e[n++]|0)<<24-a,a+=8;let d=i>>>28,g=s+16<r?s+16:r;for(i<<=4,a-=4;s<g;s++){let p=0,c;for(;a<24;)i|=(e[n++]|0)<<24-a,a+=8;for(;(c=Math.clz32(~i))>=a;)for(p+=a,i=a=0;a<24;)i|=(e[n++]|0)<<24-a,a+=8;for(p+=c,i=i<<c<<1,a-=c+1;a<24;)i|=(e[n++]|0)<<24-a,a+=8;let f=d?p<<d|i>>>32-d:p;i<<=d,a-=d;let l=s%t;o[s]=(f&1?-(f+1>>1):f>>1)+(s<t?l?o[s-1]:0:l?o[s-1]+o[s-t]-o[s-t-1]:o[s-t])}}return o}function Mu(e){let t=new DataView(e).getUint32(0,!0),n=JSON.parse(new TextDecoder().decode(new Uint8Array(e,4,t)).trimEnd()),o=new Uint8Array(e,4+t),r=Eu(o,n.island.N),i=Eu(o,n.ground.N,n.island.bytes),a=({N:s,x0:d,z0:g,cw:p,ch:c},f)=>{let l=new Float32Array(r.length);for(let m=0;m<l.length;m++)l[m]=(r[m]+(f?f[m]:0))/n.scale;return{N:s,x0:d,z0:g,cw:p,ch:c,h:l}};return{island:a(n.island),ground:a(n.ground,i),profile:n.profile}}function ku(e){let t=e?.polygon;if(!Array.isArray(t)||t.length<3||t.length>32||!t.every(n=>Array.isArray(n)&&n.length===2&&n.every(Number.isFinite))||!Array.isArray(e.center)||e.center.length!==2||!e.center.every(Number.isFinite))throw new Error("Invalid boat waterline");if(!Lv(e.center,t)||t.some(n=>Math.hypot(n[0]-e.center[0],n[1]-e.center[1])>2))throw new Error("Boat waterline exceeds shader bounds or has invalid winding");return e}function Lv(e,t){return t.every((n,o)=>{let r=t[(o+1)%t.length];return(r[0]-n[0])*(e[1]-n[1])-(r[1]-n[1])*(e[0]-n[0])>=-1e-7})}var zu=`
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
`;var Tu=e=>e.extensions.has("WEBGL_compressed_texture_etc")&&!e.extensions.has("EXT_texture_compression_bptc");function Lu(e){let t=new Uint8Array(e),n=new DataView(e),o=T=>n.getUint32(T,!0),r=o(48),i=o(64);if(o(12)||o(44)!==1||t[r+12]!==163||n.getUint16(r+10,!0)!==40||o(32)>1||o(36)!==1)throw new Error("not an opaque ETC1S picture");let a=o(20),s=o(24),d=o(40),g=0,p=0,c=0,f=0,l=(T,W)=>{g=T,p=T+W,c=f=0},m=T=>{for(;f<T;)c|=(g<p?t[g++]:0)<<f,f+=8;let W=c&(1<<T)-1;return c>>>=T,f-=T,W},_=T=>{for(;f<16;)c|=(g<p?t[g++]:0)<<f,f+=8;let W=T.of[c&T.mask],N=W>>>16;return c>>>=N,f-=N,W&65535},v=T=>{let W=0,N=0,B;do B=m(T+1),W|=(B&(1<<T)-1)<<N,N+=T;while(B>>T);return W},S=T=>{let W=Math.max(1,...T),N=new Uint32Array(1<<W),B=new Uint32Array(18),C=new Uint32Array(18);for(let I of T)I&&B[I]++;for(let I=1;I<17;I++)C[I+1]=C[I]+B[I]<<1;return T.forEach((I,A)=>{if(!I)return;let H=C[I]++,F=0;for(let O=0;O<I;O++)F=F<<1|H&1,H>>=1;for(;F<N.length;F+=1<<I)N[F]=I<<16|A}),{of:N,mask:N.length-1}},y=()=>{let T=m(14);if(!T)return null;let W=new Array(21).fill(0),N=[17,18,19,20,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15,16],B=m(5);for(let A=0;A<B;A++)W[N[A]]=m(3);let C=S(W),I=new Array(T).fill(0);for(let A=0;A<T;){let H=_(C);if(H<17)I[A++]=H;else if(H===17)A+=m(3)+3;else if(H===18)A+=m(7)+11;else{let F=H===19?m(2)+3:m(7)+7,O=I[A-1];for(;F-- >0;)I[A++]=O}}return S(I)},x=n.getUint16(i,!0),h=n.getUint16(i+2,!0),w=[o(i+4),o(i+8),o(i+12)],b=i+20+20*d,E=new Uint32Array(x),z=new Uint32Array(h);l(b,w[0]);{let T=[y(),y(),y()],W=y(),N=m(1),B=[16,16,16],C=0;for(let I=0;I<x;I++){C=C+_(W)&7;for(let A=0;A<(N?1:3);A++)B[A]=B[A]+_(T[B[A]<=9?0:B[A]<=21?1:2])&31;N&&(B[1]=B[2]=B[0]),E[I]=(B[0]<<3|B[1]<<11|B[2]<<19|(C<<5|C<<2|3)<<24)>>>0}}l(b+w[0],w[1]);{if(m(2))throw new Error("a shared palette");let T=m(1),W=T?null:y(),N=[0,0,0,0],B=[3,2,0,1];for(let C=0;C<h;C++){let I=0;for(let A=0;A<4;A++){let H=N[A]=T||!C?m(8):_(W)^N[A];for(let F=0;F<4;F++){let O=B[H>>2*F&3],G=4*F+A,U=G&7,$=G>>3;I|=(O&1)<<8*(3-$)+U|O>>1<<8*(1-$)+U}}z[C]=I>>>0}}l(b+w[0]+w[1],w[2]);let u=y(),M=y(),k=y(),L=y(),R=m(13),D=[];for(let T=0;T<d;T++){let W=Math.max(1,a>>T),N=Math.max(1,s>>T),B=W+3>>2,C=N+3>>2,I=new Uint32Array(2*B*C),A=new Uint32Array(R),H=i+20+20*T,F=R>>1,O=0,G=0,U=0,$=0,re=0,Z=new Uint16Array(B),J=new Uint8Array(B+1);l(o(80+24*T)+o(H+4),o(H+8));for(let ae=0,te=0;ae<C;ae++){let ne=0;for(let xe=0;xe<B;xe++){xe&1||(ae&1?G=J[xe]:($?($--,G=U):(G=_(u),G===256?($=v(4)+2,G=U):U=G),J[xe]=G>>4));let X=G&3,Y=Z[xe];G>>=2,X===1?re=Y:X===2?re=ne:X===3&&(re+=_(M),re>=x&&(re-=x)),ne=Y,Z[xe]=re;let ee;if(O)O--,ee=h;else if(ee=_(k),ee===h+R){let Q=_(L);O=(Q===63?v(7):Q)+2,ee=h}if(ee>=h){let Q=ee-h;ee=A[Q],Q&&(A[Q]=A[Q>>1],A[Q>>1]=ee)}else A[F++]=ee,F===R&&(F=R>>1);I[te++]=E[re],I[te++]=z[ee]}}D.push({data:new Uint8Array(I.buffer),width:W,height:N})}return{width:a,height:s,levels:D,srgb:t[r+13]===1&&t[r+14]===2}}var Hi=class{#e=null;#t="";#o=[];#n=typeof Worker>"u";#r(t){return this.#n?new Promise(n=>n(Lu(t))):(this.#e||(this.#t=URL.createObjectURL(new Blob([`const etcOf=${Lu.toString()};onmessage=({data})=>{try{const p=etcOf(data);postMessage(p,p.levels.map((l)=>l.data.buffer))}catch(e){postMessage({wrong:e.message})}}`],{type:"text/javascript"})),this.#e=new Worker(this.#t),this.#e.onmessage=({data:n})=>{let[o,r]=this.#o.shift();n.wrong?r(new Error(n.wrong)):o(n)},this.#e.onerror=n=>{for(let[,o]of this.#o.splice(0))o(new Error(n.message||"the pictures' worker stopped"))}),new Promise((n,o)=>{this.#o.push([n,o]),this.#e.postMessage(t,[t])}))}async _createTexture(t){let{width:n,height:o,levels:r,srgb:i}=await this.#r(t),a=new Q0(r,n,o,C0,Bo);return a.minFilter=r.length>1?vr:$t,a.magFilter=$t,a.generateMipmaps=!1,a.needsUpdate=!0,a.colorSpace=i?ho:F0,a}load(t,n,o,r){fetch(t).then(i=>{if(!i.ok)throw new Error(t+" "+i.status);return i.arrayBuffer()}).then(i=>this._createTexture(i)).then(i=>n?.(i)).catch(i=>r?.(i))}dispose(){this.#e?.terminate(),this.#t&&URL.revokeObjectURL(this.#t),this.#e=null,this.#t="";for(let[,t]of this.#o.splice(0))t(new Error("let go"))}};var{sin:ha,cos:xa,PI:va,min:Xn,max:Yn,hypot:Tv,abs:Du}=Math,bl=2*va,Rv=(e,t,n)=>e+(t-e)*n,Av=.4,Dv=.02,Bv=1.15,Hv=new Te;var tn=7,Ru=[.9,1.02,1.08,1.04,.92,.66],Nv=.088,Au={full:[0,3,1,4,0,2,5,tn,tn],light:[0,3,1,4,2,tn,tn]},Wv=[[0,.045],[.25,.25],[.5,.435],[.75,.58],[.91,.64],[.985,.61],[.99,.52],[.955,.4],[.915,.27],[.87,.135],[.815,.02],[.755,-.045],[.5,-.05],[.25,-.035],[0,-.03]],Ov=[[0,.02],[.25,.065],[.5,.065],[.67,.02],[.755,-.09],[.768,-.23],[.725,-.375],[.635,-.5],[.505,-.59],[.355,-.62],[.215,-.575],[.105,-.45],[.045,-.29],[0,-.11]],Pv=(e,t)=>{let n=e.length-1,o=Xn(n-1e-6,Yn(0,t*n)),r=Math.floor(o),i=o-r,a=s=>e[Yn(0,Xn(n,s))];return[0,1].map(s=>{let d=a(r-1)[s],g=a(r)[s],p=a(r+1)[s],c=a(r+2)[s];return .5*(2*g+(p-d)*i+(2*d-5*g+4*p-c)*i*i+(3*g-d-3*p+c)*i*i*i)})};function Cv(e,t,n){let o=Pv(t?Ov:Wv,n),r=(s,d)=>Yn(0,1-Du(n-s)/d),i=Yn(0,Xn(1,(o[0]-.35)/.3)),a=1;return e===1&&(a+=t?.13*r(.5,.09):.1*r(.34,.07)-.05*r(.46,.12)),e>=2&&e<=4&&(a+=i*(t?.022*xa(n*bl*11)+(e===2?0:.1*r(.5,.06)):.016*xa(n*bl*14)+.055*r(.41,.05)-.045*r(.56,.1))),e===5&&(a-=t?.05:.03*r(.4,.2)),[o[0]*a,o[1]*a]}function Fv(e){let t={pos:[],nor:[],part:[],ink:[],index:[]},n={pos:[],nor:[],part:[],ink:[],index:[]},o=(a,s,d,g,p)=>(a.pos.push(...s),a.nor.push(...d),a.part.push(...g),a.ink.push(...p),a.pos.length/3-1);e.forEach((a,s)=>{let d=s*7%10/10,g=(c,f)=>c.forEach(([l,m,_,v,S],y)=>{let x=c[Yn(0,y-1)],h=c[Xn(c.length-1,y+1)],w=-(h[1]-x[1])/(Du(h[0]-x[0])+1e-6);for(let b=0;b<f;b++){let E=b/f*bl,z=Tv(1,w),u=o(t,[m*xa(E),v+_*ha(E),l],[xa(E)/z,ha(E)/z,w/z],[s,0,d,a],S);if(y){let M=u-f,k=u-b+(b+1)%f;t.index.push(M,k-f,u,k-f,k,u)}}}),p=(c,f,l)=>c.forEach((m,_)=>{let v=o(t,[m[0]-f,m[1],m[2]],[0,1,0],[s,0,d,a],l);o(t,[m[0]+f,m[1]+f,m[2]],[0,1,0],[s,0,d,a],l),_&&t.index.push(v-2,v-1,v,v-1,v+1,v)});if(a<6){let c=Nv*Ru[a],f=[[.3,.28,.24],[.22,.2,.1],[.05,.036,.03],[.105,.042,.022],[.15,.075,.03],[.15,.165,.26]][a],l=f.map(_=>_*.42),m=Ru[a];g([[-.03,3e-4,3e-4,0,l],[-.0285,.0026,.0024,0,l],[-.024,.0033,.003,0,l],[-.0205,.0024,.0024,0,l],[-.016,.0044,.0044,4e-4,f],[-.008,.0054,.0052,6e-4,f],[-.001,.004,.004,0,f],[.004,.0032,.0031,0,l],[.014,.0036,.0034,-4e-4,l],[.026,.0026,.0025,-.0012,l],[.035,4e-4,4e-4,-.002,l]].map(([_,v,S,y,x])=>[_*m,v*m,S*m,y*m,x]),8);for(let _ of[-1,1]){p([[_*.0014,.002,-.0275],[_*.007,.006,-.0385],[_*.012,.0085,-.048]].map(v=>v.map(S=>S*m)),42e-5*m,[.1,.075,.055]),p([[_*.0118,.0084,-.0476],[_*.013,.009,-.05]].map(v=>v.map(S=>S*m)),.0011*m,[.16,.1,.05]);for(let v of[-.016,-.009,-.003])p([[_*.003,-.003,v],[_*.009,-.004,v-.003],[_*.012,-.013,v-.001]].map(S=>S.map(y=>y*m)),4e-4*m,[.08,.06,.045])}for(let _ of[-1,1])for(let v of[1,0]){let y=[.34,.72,1],x=v?5e-4:-.0085,h=o(t,[_*.0028*m,.0016,x*m],[0,1,0],[s,_*(1+v),0,a],[0,0,0]),w=y.map(b=>Array.from({length:27},(E,z)=>{let[u,M]=Cv(a,v,z/26).map(L=>L*b),k=.055*ha(Xn(1,u)*va)+(v?0:.01);return o(t,[_*(.0028*m+u*c),.0016+k*c,x*m-M*c],[-_*.16*xa(Xn(1,u)*va),1,0],[s,_*(1+v),b,a],[u,M,z/26])}));for(let b=0;b<26;b++){t.index.push(h,w[0][b],w[0][b+1]);for(let E of[0,1])t.index.push(w[E][b],w[E+1][b],w[E][b+1],w[E][b+1],w[E+1][b],w[E+1][b+1])}}}else{let c=[.1,.3,.06],f=[.02,.2,.52],l=[.012,.022,.03],m=[.03,.16,.12],_=[[-.033,4e-4,4e-4,0,m],[-.032,.0048,.0036,0,m],[-.0285,.0062,.0046,0,m],[-.025,.005,.004,0,m],[-.0238,.0022,.0022,0,l],[-.0215,.0046,.0048,2e-4,c],[-.014,.0062,.0068,8e-4,c],[-.007,.0052,.0056,4e-4,c],[-.003,.0034,.0034,0,l]];for(let v=0;v<=18;v++){let S=v/18;_.push([S*.078,Rv(.0032,.0021,S**.6)*(1+.22*Yn(0,S-.8)*5),.0024,-.0016*ha(S*va*.9)-.004*S*S,v%2?f:v%4?[.016,.11,.3]:l])}_.push([.08,3e-4,3e-4,-.004,l]),g(_,8);for(let v of[-1,1]){p([[v*.001,-.004,.078],[v*.0026,-.0042,.0865]],9e-4,l);for(let S of[0,1])r(s,v,S,.064,S?.0185:.015,[v*.003,.0062,S?-.005:-.015],a,S?-.1:.1)}}});function r(a,s,d,g,p,c,f,l){let _=-1;for(let v=0;v<=12;v++){let S=v/12,y=p*(Xn(1,.22+3.2*S)**.7*(1-Yn(0,(S-.72)/.28)**2.2)**.5*(d?1-.25*S:.78+.22*S)),x=-l*g*S,h=[.38,-.62].map(w=>o(n,[c[0]+s*S*g,c[1]+.04*g*ha(S*va),c[2]+x-w*y],[0,1,0],[a,s*(1+d),S,f],[S*g,w*y,w>0?0:1]));_>=0&&n.index.push(_,_+1,h[0],_+1,h[1],h[0]),_=h[0]}}let i=a=>{let s=new Ke;for(let[d,g,p]of[["position",3,a.pos],["normal",3,a.nor],["part",4,a.part],["ink",3,a.ink]])s.setAttribute(d,new ft(p,g));return s.setIndex(a.index),s.boundingSphere=new vo(new K,1e4),s};return{solid:i(t),clear:i(n)}}var Iv=e=>`attribute vec4 part; attribute vec3 ink; uniform vec4 flyAt[${e}], flyHow[${e}]; uniform float flyClock, flyAll; varying vec4 vPart; varying vec3 vInk, vFace, vAt;
vec3 about(vec3 v, vec3 lean, float yaw) { float s = sin(lean.x), c = cos(lean.x); v = vec3(c * v.x - s * v.y, s * v.x + c * v.y, v.z); s = sin(lean.y); c = cos(lean.y); v = vec3(v.x, c * v.y - s * v.z, s * v.y + c * v.z); s = sin(yaw); c = cos(yaw); return vec3(c * v.x + s * v.z, v.y, c * v.z - s * v.x); }
void main() {
  int k = int(part.x + .5); vec4 a = flyAt[k], h = flyHow[k]; h.w *= flyAll; vec3 p = position, n = normal; vPart = part; vInk = ink;
  if (part.y != 0.) {
    float side = sign(part.y), hind = abs(part.y) - 1., up = h.z * (1. - .07 * hind), x = abs(p.x), root = .003, back = 0.;
    if (part.w > 5.5) up = mix(.10, .16 + .34 * sin(flyClock * 47. + part.x * 2. + hind * 1.4), h.z);
    float out_ = x - root, s = sin(back), c = cos(back), y0 = p.y, z = p.z; p.x = c * out_; p.z = z + s * out_; float t = sin(up), u = cos(up); x = p.x; p = vec3(side * (root + x * u - (y0 - .0016) * t), .0016 + x * t + (y0 - .0016) * u, p.z); x = abs(n.x) * sign(n.x * side); n = vec3(side * (x * u - n.y * t), x * t + n.y * u, n.z);
  }
  p = about(p * h.w, h.xyz, a.w) + a.xyz; vFace = about(n, h.xyz, a.w); vAt = p; vec4 e = viewMatrix * vec4(p, 1.); gl_Position = h.w < .01 ? vec4(2., 2., 2., 1.) : projectionMatrix * e;
}`,Bu=`const vec3 SUN = vec3(.840, .242, .485);

vec3 daylight(vec3 n, float thin) { float d = dot(n, SUN), lit = max(smoothstep(-.02, .13, d), .74 * thin * smoothstep(.02, .20, -d)); return mix(vec3(.47, .52, .70), vec3(1.25, 1.12, .91), lit) * (.93 + .07 * n.y); }`,qv=`float wpSpot(vec2 q, vec2 at, vec2 r, float px) { float d = length((q - at) / r); return 1. - smoothstep(1. - px / r.x, 1. + px / r.x, d); }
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
}`,Gv=`varying vec4 vPart; varying vec3 vInk, vFace, vAt; ${Bu}
${qv}
void main() { vec3 n = normalize(vFace), look = normalize(cameraPosition - vAt), c; vec3 wide = fwidth(vInk); float thin = 0.;
  if (part_wing(vPart.y)) { float back = step(dot(n, look), 0.); c = wingPaint(vPart.w, vInk.xy, vPart.z, vInk.z, abs(vPart.y) - 1., back, max(wide.x, wide.y)); if (back > .5) n = -n; thin = vPart.w < 1.5 ? .85 : .40; }
  else { c = vInk; float nap = pow(1. - max(dot(n, look), 0.), 2.); c += (c * .8 + .012) * nap; if (vPart.w > 6.5) c += vec3(.05, .09, .10) * pow(max(dot(n, normalize(look + SUN)), 0.), 24.) * 4.; }
  gl_FragColor = vec4(c * daylight(n, thin), 1.);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`.replace("part_wing(vPart.y)","abs(vPart.y) > .5"),Uv=`varying vec4 vPart; varying vec3 vInk, vFace, vAt; ${Bu}
void main() { vec3 n = normalize(vFace), look = normalize(cameraPosition - vAt); if (dot(n, look) < 0.) n = -n; float px = max(fwidth(vInk.x), fwidth(vInk.y)), t = vPart.z, x = vInk.x, y = vInk.y, hold = 1. - smoothstep(.0006, .0016, px);
  float lead = 1. - smoothstep(.03, .07, vInk.z), trail = smoothstep(.96, .99, vInk.z), rib = 1. - smoothstep(.00022, .00045 + px, abs(y - .0012 - .10 * x)), rib2 = 1. - smoothstep(.0002, .0004 + px, abs(y + .0022 + .06 * x)), cell = 0.; vec2 g = vec2(x / .0031 + .5 * mod(floor(y / .0023), 2.), y / .0023), f = abs(fract(g) - .5); cell = smoothstep(.40, .47, max(f.x, f.y)) * hold;
  float vein = clamp(max(max(lead, trail * .5), max(max(rib, rib2) * .8, cell * .55)), 0., 1.), mark = step(.80, t) * step(t, .875) * step(vInk.z, .24); vec3 film = mix(vec3(.60, .66, .62), vec3(.78, .60, .28), .35 + .4 * t), c = mix(film, vec3(.045, .036, .028), max(vein, mark)); float shine = pow(max(dot(n, normalize(look + SUN)), 0.), 22.) + .25 * pow(1. - max(dot(n, look), 0.), 3.);
  float a = clamp(.16 + vein * .50 + mark * .7 + shine * .55, 0., .92); gl_FragColor = vec4(c * daylight(n, .8) + shine * vec3(.9, .85, .7), a);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`;function Hu({scene:e,phone:t=!1}){let n=t?Au.light:Au.full,o=n.length,r=Array.from({length:o},()=>new Je),i=Array.from({length:o},()=>new Je),a={value:0},s={value:1},{solid:d,clear:g}=Fv(n),p={flyAt:{value:r},flyHow:{value:i},flyClock:a,flyAll:s},c=(w,b,E)=>{let z=new De(w,new xt({uniforms:p,vertexShader:Iv(o),fragmentShader:b,side:it,fog:!1,...E}));return z.frustumCulled=!1,z.visible=!1,z.matrixAutoUpdate=!1,e.add(z),z},f=c(d,Gv,{}),l=c(g,Uv,{transparent:!0,depthWrite:!1});f.name="insects",l.name="insect_wings",l.renderOrder=3;let m=w=>n.flatMap((b,E)=>(w==="butterfly"?b<6:b===w)?[E]:[]);function _(w,b,E,z,u,M,k,L,R=1){r[w].set(b,E,z,u),i[w].set(M,k,L,R)}let v=new Te,S=new Ot,y=new vo,x=w=>(y.radius=Av,y.center.set(w.x,w.y,w.z),S.intersectsSphere(y)?!0:(y.center.y=2*Dv-w.y,S.intersectsSphere(y)));function h(w){let b=!1,E=!1;if(s.value>0){w.updateWorldMatrix(!0,!1);let z=v.copy(w.projectionMatrix).elements;for(let u of[0,5,8,9])z[u]/=Bv;S.setFromProjectionMatrix(v.multiply(Hv.copy(w.matrixWorld).invert()));for(let u=0;u<o&&!(b&&E);u++)i[u].w>0&&!(b&&n[u]<tn)&&x(r[u])&&(b=!0,E||=n[u]===tn)}f.visible=b,l.visible=E}return{mesh:f,wings:l,roll:n,of:m,pose:_,at:r,how:i,clock:a,all:s,held:!1,away:w=>{i[w].w=0},look:h,show(){let w=s.value>0;f.visible=w&&i.some(b=>b.w>0),l.visible=w&&n.some((b,E)=>b===tn&&i[E].w>0)}}}var{sin:Xt,cos:on,PI:Sl,min:Vv,max:Ou,abs:El,hypot:Nu,sqrt:Pu}=Math,zn=2*Sl,$v=(e,t,n)=>e+(t-e)*n,Ni=[36,52],So=.02,Ml=[{at:[-14.6,-14.2],r:1.5,pads:7},{at:[23.2,20.6],r:1.3,pads:5}],jv=[[10.75,15.08,2.5],[-8.9,-18.1,2.4]],Kv=(e,t)=>{let n=e-ot.centre[0],o=t-ot.centre[1];return El(n*ot.axis[0]+o*ot.axis[1])<5.5&&El(o*ot.axis[0]-n*ot.axis[1])<2.4},Wu=[-.72,-.17];function Cu(e){let t=5190,n=()=>(t=Math.imul(t,1664525)+1013904223>>>0)/4294967296,o=[];for(let r of Ml){let i=[];for(let a=0;a<9e3&&i.length<r.pads;a++){let s=n()*zn,d=r.r*Pu(n()),g=r.at[0]+on(s)*d*1.25,p=r.at[1]+Xt(s)*d,c=n()*zn,f=n(),l=e(g,p);if(l==null||l<Wu[0]||l>Wu[1]||jv.some(([_,v,S])=>Nu(g-_,p-v)<S)||Kv(g,p))continue;let m=.085+.085*f**1.3;i.some(_=>Nu(_[0]-g,_[2]-p)<.98*(_[3]+m))||i.push([g,l,p,m,c,f])}o.push(...i)}return{pads:o}}function Fu(e,{level:t,time:n},o=!1){let r=Cu(e).pads,i=[],a=[],s=[],d=[],g=o?16:22,p=(_,v,S)=>(i.push(..._),a.push(v[0],v[1]),s.push(...S),i.length/3-1);for(let[_,,v,S,y,x]of r){let h=x>.82?.02:.004,w=[0,.5,.86,1],b=i.length/3;w.forEach((E,z)=>{for(let u=0;u<=g;u++){let M=y+.2+(zn-.4)*u/g,k=1+.03*Xt(M*5+x*30)+.02*Xt(M*9),L=S*E*(z?k:0),R=z?1:0;p([_+on(M)*L*R,So+.007+h*E**4*(1+.5*Xt(M*3+x*9))+.0025*E*E*Xt(M*4+x*20),v+Xt(M)*L*R],[_,v],[x*.9,(M-y)/zn,E])}});{let E=i.length/3,z=Ou(4,Math.round(zn*S/.23));for(let u=0;u<=g;u++)for(let M of[0,1]){let k=y+zn*u/g,L=S*1.03+.075*M;p([_+on(k)*L,So+.012,v+Xt(k)*L],[_,v],[4+x*.9,u/g*z,M])}for(let u=0;u<g;u++){let M=E+u*2;d.push(M,M+2,M+1,M+1,M+2,M+3)}}for(let E=0;E<w.length-1;E++)for(let z=0;z<g;z++){let u=b+E*(g+1)+z;E&&d.push(u,u+1,u+g+1),d.push(u+1,u+g+2,u+g+1)}}let c=r.filter((_,v)=>v%4===1&&_[5]<.8);c.forEach(([_,,v,S,y,x],h)=>{let w=y+3,b=_+on(w)*S*1.05,E=v+Xt(w)*S*1.05,z=.07+.02*(x*7.3%1),u=h%4===3?.55:1;if([[5,1,.16,.024,1],[7,.94,.42,.021,2],[6,.74,.78,.017,2],[5,.5,1.12,.012,2]].forEach(([k,L,R,D,T],W)=>{for(let N=0;N<k;N++){let B=y+(N+W*.37)/k*zn,C=z*L,I=$v(1.35,R,u),A=on(B),H=Xt(B),F=i.length/3;for(let O=0;O<=3;O++)for(let G=-1;G<=1;G++){let U=O/3,$=D/.024*.3*z*Xt(Sl*Vv(1,.12+U*.8))**.8*(O===3?.1:1)*G,re=C*Xt(I)*U+C*.22*U*U-C*.16*(1-El(G))*Xt(Sl*U);p([b+A*(C*on(I)*U+.006)-H*$,So+.012+.004*W+re,E+H*(C*on(I)*U+.006)+A*$],[_,v],[T+x*.9,G,U])}for(let O=0;O<3;O++)for(let G=0;G<2;G++){let U=F+O*3+G;d.push(U,U+1,U+3,U+1,U+4,U+3)}}}),u===1)for(let k=0;k<14;k++){let L=k*2.4,R=.004+.016*Pu(k/14),D=on(L),T=Xt(L),W=So+.03+.014*(1-k/20),N=i.length/3;p([b+D*R*.5-T*.002,So+.018,E+T*R*.5+D*.002],[_,v],[3,0,0]),p([b+D*R*.5+T*.002,So+.018,E+T*R*.5-D*.002],[_,v],[3,0,0]),p([b+D*R*1.3,W,E+T*R*1.3],[_,v],[3,0,1]),d.push(N,N+1,N+2)}});let f=new Ke;f.setAttribute("position",new ft(i,3)),f.setAttribute("floats",new ft(a,2)),f.setAttribute("made",new ft(s,3)),f.setIndex(d),f.computeVertexNormals();{let _=f.attributes.normal;for(let v=0;v<_.count;v++)_.getY(v)<0&&_.setXYZ(v,-_.getX(v),-_.getY(v),-_.getZ(v))}let l=new Kt({side:it});l.name="water_lilies",l.customProgramCacheKey=()=>"water-lilies",l.onBeforeCompile=_=>{Object.assign(_.uniforms,{lilyLevel:t,lilyTime:n}),_.vertexShader=`attribute vec2 floats; attribute vec3 made; uniform float lilyLevel, lilyTime; varying vec3 vLily;
`+_.vertexShader.replace("#include <begin_vertex>",`vec3 transformed = position; vLily = made;
      { vec2 arm = position.xz - floats; float a = lilyTime * .62 + floats.x * 1.9 + floats.y * 1.3; transformed.y += lilyLevel - ${So.toFixed(3)} + .0016 * sin(a * 1.7) + dot(arm, vec2(sin(a), cos(a * .83))) * .018; transformed.xz += .012 * vec2(sin(a * .57), cos(a * .43)); transformed = mix(transformed, vec3(floats.x, ${(So-.05).toFixed(3)}, floats.y), smoothstep(${Ni[0].toFixed(1)}, ${Ni[1].toFixed(1)}, distance(cameraPosition.xz, floats))); }`),_.fragmentShader=`varying vec3 vLily;
`+_.fragmentShader.replace("#include <color_fragment>",Xv)};let m=new De(f,l);return m.name="water_lilies",m.userData.pads=r.length,m.userData.flowers=c.length,f.computeBoundingSphere(),m}var _l={toward:[-.866,-.5],run:1.02};function Iu(e,{level:t},n=!1){let o=n?9:14,r=[],i=[],a=[];for(let[p,,c,f,l]of Cu(e).pads){let m=Ou(.03,So-e(p,c)),_=m*_l.run;for(let[v,S,y,x,h,w]of[[-.012,-.008,1.02,1.2,0,.34],[_l.toward[0]*_,_l.toward[1]*_,.84,1.1+.35*m,m/1.33,.52*Math.exp(-m*.9)]]){let b=r.length/3,E=p+v,z=c+S,u=(M,k,L)=>{r.push(E+on(k)*f*M,So+.0035,z+Xt(k)*f*M),i.push(h,L)};u(0,0,w);for(let[M,k]of[[y*.82,w],[y*x,0]])for(let L=0;L<o;L++)u(M,l+L/o*zn,k);for(let M=0;M<o;M++){let k=b+1+M,L=b+1+(M+1)%o;a.push(b,L,k,k,L,k+o,L,L+o,k+o)}}}let s=new Ke;s.setAttribute("position",new ft(r,3)),s.setAttribute("shade",new ft(i,2)),s.setIndex(a),s.computeBoundingSphere();let d=new xt({uniforms:{lilyLevel:t},transparent:!0,depthWrite:!1,fog:!1,side:it,vertexShader:`attribute vec2 shade; uniform float lilyLevel; varying float vShade; void main() { vec3 p = position; p.y += lilyLevel - ${So.toFixed(3)}; float far = distance(cameraPosition.xz, p.xz); vShade = shade.y * (1. - smoothstep(${(Ni[0]*.7).toFixed(1)}, ${Ni[0].toFixed(1)}, far)); p.xz += (cameraPosition.xz - p.xz) * shade.x / (shade.x + max(.05, cameraPosition.y - p.y)); gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.); }`,fragmentShader:`varying float vShade; void main() { gl_FragColor = vec4(.010, .034, .040, vShade);
      #include <colorspace_fragment>
    }`}),g=new De(s,d);return g.name="lily_shade",g.renderOrder=2,g}var Xv=`
{ float kind = floor(vLily.x + .0001), id = (vLily.x - kind) / .9; vec3 c;
  if (kind < .5) { float k = vLily.z, a = vLily.y * 6.28318, foot = fwidth(vLily.z), near = 1. - smoothstep(.05, .20, foot); float vein = abs(fract(vLily.y * 17. + .5) - .5) * 2.; vein = smoothstep(.16 + .10 * k, .02, vein) * smoothstep(.05, .3, k); float web = smoothstep(.30, .0, abs(fract(k * 7. + .25 * sin(a * 17.)) - .5)) * .3 * smoothstep(.2, .6, k);
    c = mix(vec3(.062, .170, .040), vec3(.185, .330, .070), fract(id * 7.31)); c = mix(c, vec3(.340, .390, .090), .55 * step(.86, fract(id * 13.7))); c *= .84 + .22 * k + .10 * sin(a * 3. + id * 20.); c = mix(c, c * 1.55 + .015, vein * .62 * near + web * near * .4); c = mix(c, vec3(.300, .110, .045), .70 * smoothstep(.90, 1., k + .03 * sin(a * 6. + id * 40.))); c = mix(c, vec3(.330, .245, .070), .6 * smoothstep(.55, .9, sin(a * 2. + id * 31.) * sin(k * 5. + id * 17.)));
    if (!gl_FrontFacing) c = mix(c, vec3(.260, .090, .060), .0); }
  else if (kind < 1.5) { c = mix(vec3(.360, .420, .190), vec3(.880, .760, .700), smoothstep(.05, .7, vLily.z)); }
  else if (kind < 2.5) { c = mix(vec3(.860, .610, .520), vec3(.960, .930, .850), smoothstep(.0, .55, vLily.z)); c *= .93 + .07 * sin(vLily.y * 14.) * (1. - smoothstep(.1, .4, fwidth(vLily.y))); c *= mix(.72, 1.06, smoothstep(.0, .5, vLily.z)); }
  else if (kind > 3.5) { float cell = floor(vLily.y), a = fract(sin(cell * 12.9 + id * 78.2) * 43758.5), b = fract(sin(cell * 39.3 + id * 11.1) * 24634.6), x = (fract(vLily.y) - .5) / mix(.22, .42, b); if (a > .36 || abs(x) > 1. || abs(vLily.z - .45 - .3 * (b - .5) + .15 * x * x) > .5 * max(.30, .8 * fwidth(vLily.z)) * (1. - x * x) || fwidth(vLily.z) > .55) discard; c = vec3(.300, .420, .440); }
  else c = mix(vec3(.760, .370, .030), vec3(.980, .720, .110), vLily.z);
  diffuseColor.rgb = c; }
`;var kl=.02,Nr={c:new K(31.3,11.5,-3.2),r:3.4,y0:8.5,y1:14.5};function qu(e){let t=e>>>0;return()=>{t=t+1831565813>>>0;let n=t;return n=Math.imul(n^n>>>15,n|1),n^=n+Math.imul(n^n>>>7,n|61),((n^n>>>14)>>>0)/4294967296}}var Ln=(e,t,n)=>{let o=Math.min(1,Math.max(0,(n-e)/(t-e)));return o*o*(3-2*o)};function Yv(e,t={},{side:n=it,blending:o=R0}={}){return new xt({uniforms:{uColor:{value:new jt},uColor2:{value:new jt},uAlpha:{value:1},uT:{value:0},...t},vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`uniform vec3 uColor, uColor2; uniform float uAlpha, uT; varying vec2 vUv;
      void main(){ vec2 p = vUv; float aa = fwidth(p.x) + fwidth(p.y); vec4 o = vec4(0.); ${e}
        o.a *= uAlpha; if (o.a < 0.02) discard; gl_FragColor = o;
        #include <colorspace_fragment>
      }`,transparent:!0,depthWrite:!1,side:n,blending:o,fog:!1})}function Gu({scene:e,camera:t,groundY:n,still:o=!1,lightTier:r=!1,wind:i=null,seed:a=Math.random()*1e9|0}){let s=qu(a),d=(P,q)=>P+(q-P)*s(),g=0,p=new K,c=new K;function f(P,q,V=.7){t.getWorldDirection(p),p.y=0,p.lengthSq()<1e-6&&p.set(0,0,-1),p.normalize();let fe=Math.atan2(p.x,p.z)+(s()-.5)*V,le=d(P,q);return new K(t.position.x+Math.sin(fe)*le,0,t.position.z+Math.cos(fe)*le)}let l=Hu({scene:e,phone:r}),m=l.of("butterfly").map(P=>({id:P,ph:s()*10,pos:new K,vel:new K,goal:null,rest:0,h:.85,yaw:s()*6.28,perch:null,sat:0,stay:0,off:0,open:1,shown:!1,beat:s()*6.28,pace:[26,21,23,21,25,31][l.roll[P]],lift:0,nod:0,bank:0,up:0,glide:0,calm:d(1,4),kick:0,next:0,sink:0})),_={x:0,z:0,c:0};function v(P,q){let V=i?.();return _.c=V?Vf(P,q,V.x,V.y,V.z):0,_.x=V?V.x*(.08+.42*_.c):0,_.z=V?V.y*(.08+.42*_.c):0,_}function S(P,q,V){let fe=l.roll[P.id],le=fe===1||fe>1&&fe<5;P.calm-=q,le&&P.calm<0&&V<.6&&(P.glide=d(.3,.8),P.calm=d(1.6,5)+P.glide),P.glide=Math.max(0,P.glide-q),P.glide||(P.beat+=q*P.pace*(.82+.45*V+.1*Math.sin(g*1.3+P.ph)));let Me=Math.sin(P.beat+.55*Math.sin(P.beat)),We=P.glide>0,Ye=We?.34+.05*Math.sin(g*9+P.ph)+.1*_.c:.6+.7*Me;return P.open+=(Ye-P.open)*(We?Math.min(1,q*14):Math.min(1,q*60)),P.sink+=((We?1:0)-P.sink)*Math.min(1,q*5),P.lift=We?0:-.013*Math.sin(P.beat+.55*Math.sin(P.beat)-.5),P.nod=We?-.05:.09*Math.cos(P.beat),Me}let y=new Te,x=[],h={x0:-14,x1:38,z0:-20,z1:18},w=()=>!1;function b(P,q,V){for(let fe=0;fe<30;fe++){let le=P?new K(P.x+d(-V,V),0,P.z+d(-V,V)):new K(d(h.x0,h.x1),0,d(h.z0,h.z1));if(!(P&&Math.hypot(le.x-P.x,le.z-P.z)<q)&&n(le.x,le.z)>.25&&!w(le.x,le.z))return le}return null}let E=!1,z=!1,u=d(15,35);function M(P){let q=m[0],V=P?new K(P.x,0,P.z):b(f(5,8,.3),0,1.5);return V?(q.pos.set(V.x,n(V.x,V.z)+q.h,V.z),q.goal=b(V,1,3),z=!0,!0):!1}let k=(P,q)=>(P[0]-q[0])**2+(P[1]-q[1])**2+(P[2]-q[2])**2,L=P=>P.stay>1e5,R=null,D=null,T=d(60,150);function W(P,q,V){return k([t.position.x,t.position.y,t.position.z],P)>V*V?!1:(N.set(P[0],P[1],P[2]).applyMatrix4(y),N.z<1&&Math.abs(N.x)<q&&Math.abs(N.y)<q)}let N=new K,B=()=>{t.updateMatrixWorld(),y.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse)};function C(P,q,V){let fe=Math.hypot(V[0]-P,V[2]-q);for(let le=0;le<fe-.9;le+=.3)if(w(P+(V[0]-P)*le/fe,q+(V[2]-q)*le/fe))return!1;return!0}let I=P=>m.some(q=>q!==P&&q.pos.distanceToSquared(t.position)<64);function A(P,q){R=P,P.perch=q,P.sat=0,P.stay=d(3,6)}function H(P){let q=P.sat>0;P.perch=null,P.sat=P.stay=P.rest=0,P.off=2.5,P.lift=P.nod=0,P.beat=1.2,P.up=.9,R===P&&(R=D=null,T=g+(q?d(150,300):d(15,40)));let V=null;for(let le=0;le<12&&(V=b(P.pos,3,7),!(V&&C(V.x,V.z,[P.pos.x,0,P.pos.z])));le++);P.goal=V||b()||P.goal;let fe=Math.atan2(P.goal.z-P.pos.z,P.goal.x-P.pos.x);P.vel.set(.6*Math.cos(fe),0,.6*Math.sin(fe))}function F(){if(T=g+3,w(t.position.x,t.position.z))return;B();let P=x.filter(le=>le[3]>1&&k([t.position.x,t.position.y,t.position.z],le)>1&&W(le,.8,8)&&C(t.position.x,t.position.z,le));if(!P.length)return;let q=P[Math.floor(s()*P.length)],V=null,fe=1/0;for(let le of D?[D]:m){let Me=k([le.pos.x,0,le.pos.z],[q[0],0,q[2]]);Me<fe&&C(le.pos.x,le.pos.z,q)&&(fe=Me,V=le)}if(!V){D=null;return}D=V,fe<25?A(V,q):(V.goal=new K(q[0],0,q[2]),T=g+6)}let O=[0,1,0],G={lean:0,pitch:0};function U([P,q,V],fe){let le=Math.cos(fe),Me=Math.sin(fe);return G.lean=-Math.asin(Math.max(-1,Math.min(1,le*P-Me*V))),G.pitch=Math.atan2(Me*P+le*V,q),G}function $(P,q,V,fe){let le=P.perch,Me=le[4]?.n||O,We=le[0]+.013*Me[0],Ye=le[1]+.013*Me[1],Lt=le[2]+.013*Me[2],Dt=c.set(We-P.pos.x,0,Lt-P.pos.z),et=Dt.length(),ao=0,In=0,qn=0;if(v(P.pos.x,P.pos.z),P.sat){P.sat+=q,P.pos.lerp(c.set(We,Ye,Lt),Math.min(1,q*5)),qn=1,P.sat>P.shift&&(P.turn=P.yaw+d(-1.1,1.1),P.shift=P.sat+d(2.5,7)),re(P,P.turn??P.yaw,q*1.6);let io=.16+1.3*Ln(-.1,.75,Math.sin(V*.55)+.35*Math.sin(V*1.9))*(1-.75*Ln(.55,.95,_.c));P.open+=(io-P.open)*Math.min(1,q*3.2),(P.sat>P.stay||t.position.distanceToSquared(P.pos)<.12)&&H(P)}else{let io=Math.min(1.1,.22+et*.9),k0=Math.atan2(Dt.z,Dt.x)+Math.min(1,et)*(.8*Math.sin(V*.9)+.5*Math.sin(V*2.3));P.vel.lerp(c.set(Math.cos(k0)*io,0,Math.sin(k0)*io),Math.min(1,q*4)),et<.25?(P.pos.x+=(We-P.pos.x)*Math.min(1,q*3.5),P.pos.z+=(Lt-P.pos.z)*Math.min(1,q*3.5)):(P.pos.addScaledVector(P.vel,q),P.pos.x+=.5*_.x*q,P.pos.z+=.5*_.z*q);let iv=Ye+Math.min(.7,et*.6)+.06*Math.sin(V*3.1)*Math.min(1,et);P.pos.y+=(iv-P.pos.y)*Math.min(1,q*3),P.vel.lengthSq()>1e-4&&et>.12&&re(P,Math.atan2(-P.vel.x,-P.vel.z),q*7),P.glide=0,P.calm=Math.max(P.calm,.5),S(P,q,.5);let tl=Math.min(1,et*6);ao=P.lift*tl,In=P.nod*tl+.22*(1-tl),qn=1-Ln(.02,.25,et+Math.abs(Ye-P.pos.y)),et<.02&&Math.abs(Ye-P.pos.y)<.02&&(P.sat=.001,P.turn=P.yaw,P.shift=d(2,5))}let hr=Ln(.12,0,Math.hypot(We-P.pos.x,Lt-P.pos.z)+Math.abs(Ye-P.pos.y)),ei=U(Me,P.yaw);l.sit?.(P.id,P.perch&&le[4]?.root?le[4]:null,qn),l.pose(P.id,P.pos.x,P.pos.y+ao,P.pos.z,P.yaw,hr*ei.lean+.03*Math.sin(V*1.3),hr*ei.pitch+(1-hr)*(.1+In),P.open,fe)}let re=(P,q,V)=>{P.yaw+=Math.atan2(Math.sin(q-P.yaw),Math.cos(q-P.yaw))*Math.min(1,V)},Z=new K;function J(P){if(E||(E=!0,m.forEach(q=>{let V=b();V&&(q.pos.set(V.x,n(V.x,V.z)+.85,V.z),q.goal=b(V,2,8))})),o&&!z){m.forEach(q=>l.away(q.id));return}if(!o&&g>=u&&I(null)&&(u=g+10),!o&&g>=u){let q=m[Math.floor(s()*m.length)],V=b(f(4,9,.5),0,1.5);V&&(q.goal=V),u=g+d(30,70)}!o&&x.length&&!R&&g>=T&&F(),R&&!L(R)&&(B(),W(R.perch,1.15,11)||H(R)),m.forEach((q,V)=>{if(!q.goal)return;let fe=g+q.ph,le=q.perch,Me=!o||q===m[0]||L(q)?1:0;if(le){$(q,P,fe,Me);return}v(q.pos.x,q.pos.z),l.sit?.(q.id,null);let We=c.set(q.goal.x-q.pos.x,0,q.goal.z-q.pos.z),Ye=We.length();Ye<.6&&(q.rest+=P,q.rest>d(.5,3)&&(q.goal=(I(q)?b(t.position,10,22):s()<.75?b(q.pos,2,7):b())||q.goal,q.rest=0)),(q.next-=P)<0&&(q.next=d(.25,1.3),q.kick=d(-1,1),q.up=d(-.1,.28));let Lt=Math.atan2(We.z,We.x)+(q.off>0?.3:1)*(.8*Math.sin(fe*.9)+.5*Math.sin(fe*2.3+V)+q.kick),Dt=(Ye<.6?.35:1.1)*(.75+.35*Math.sin(fe*3.1));if(q.vel.lerp(Z.set(Math.cos(Lt)*Dt+_.x,0,Math.sin(Lt)*Dt+_.z),Math.min(1,P*3.6)),q.off=Math.max(0,q.off-P),q.off>0)q.pos.addScaledVector(q.vel,P);else if(w(q.pos.x,q.pos.z)){let io=b();io&&(q.pos.set(io.x,n(io.x,io.z)+q.h,io.z),q.goal=b(io,2,8)||io)}else w(q.pos.x+q.vel.x*P,q.pos.z+q.vel.z*P)?(q.vel.multiplyScalar(-.6),q.goal=b(q.pos,2,7)||b()||q.goal):q.pos.addScaledVector(q.vel,P);w(q.goal.x,q.goal.z)&&(q.goal=b(q.pos,2,7)||b()||q.goal);let et=n(q.pos.x,q.pos.z);!(et>.1)&&q.goal&&(q.goal=b(q.pos,0,4)||b());let In=Math.max(et,.02)+q.h+.26*Math.sin(fe*.8+V)+(q.up||0)-.22*q.sink,qn=In-q.pos.y;S(q,P,Ln(-.15,.45,qn)),q.pos.y+=qn*Math.min(1,P*(q.glide?1.6:3.4));let hr=q.yaw;q.vel.lengthSq()>.001&&re(q,Math.atan2(-(q.vel.x-_.x),-(q.vel.z-_.z)),P*9);let ei=Math.max(-.6,Math.min(.6,Math.atan2(Math.sin(q.yaw-hr),Math.cos(q.yaw-hr))/Math.max(P,.004)*.16));q.bank=(q.bank||0)+(ei-(q.bank||0))*Math.min(1,P*7),l.pose(q.id,q.pos.x,q.pos.y+q.lift,q.pos.z,q.yaw,q.bank+.06*Math.sin(fe*1.7),.12+q.nod+.25*Math.max(-.4,Math.min(.6,qn)),q.open,Me)})}let ae=l.of(tn).map(P=>({id:P,pos:new K,yaw:0,from:new K,to:new K,t0:0,hold:0})),te=null,ne=d(8,18);function xe(){t.getWorldDirection(p);let P=Ml.filter(({at:[q,V]})=>{let fe=q-t.position.x,le=V-t.position.z,Me=Math.hypot(fe,le);return Me>2&&Me<24&&(fe*p.x+le*p.z)/Me>.3});if(P.length){let{at:[q,V]}=P[Math.floor(s()*P.length)];return new K(q,kl,V)}for(let q=0;q<24;q++){let V=f(3,16,1.1),fe=n(V.x,V.z);if(fe>-.25&&fe<.18)return V.y=Math.max(fe,kl),V}return null}function X(P){let q=P||xe();if(!q)return!1;let V=s()<.6?1:2;return te={t0:g,dur:d(26,48),c:q,n:V},ae.forEach((fe,le)=>{let Me=d(0,6.283);fe.to.set(q.x+d(-1,1),q.y+d(.9,1.4),q.z+d(-1,1)),fe.from.set(fe.to.x+7*Math.cos(Me),fe.to.y+1.2,fe.to.z+7*Math.sin(Me)),fe.t0=g,fe.dur=1.3,fe.hold=d(.6,2),fe.pos.copy(fe.from),fe.yaw=Math.atan2(fe.from.x-fe.to.x,fe.from.z-fe.to.z),fe.look=0,le>=V&&l.away(fe.id)}),!0}let Y=0;function ee(){let P=Math.min(.1,Math.max(0,g-Y));if(Y=g,!te){!o&&g>=ne&&!X()&&(ne=g+10);return}let q=g-te.t0;if(q>te.dur){te=null,ae.forEach(V=>l.away(V.id)),ne=g+d(14,40);return}ae.forEach((V,fe)=>{if(fe>=te.n)return;let le=(g-V.t0)/V.dur;if(le>=1&&g-V.t0>V.dur+V.hold){V.from.copy(V.pos);let ao=te.c;V.to.set(ao.x+d(-2.2,2.2),0,ao.z+d(-2.2,2.2)),V.to.y=Math.max(n(V.to.x,V.to.z),kl)+d(.85,1.5),q>te.dur-2&&(V.to.y+=6),V.t0=g,V.dur=.24+.1*V.to.distanceTo(V.from),V.hold=s()<.3?d(.12,.4):d(.7,2.6),V.look=d(-1.1,1.1)}let Me=1-Math.pow(1-Math.min(1,le),2.4),We=Ln(1,1.6,le);V.pos.lerpVectors(V.from,V.to,Me),v(V.pos.x,V.pos.z);let Ye=g*(1.3+.23*fe)+fe*2.1;V.pos.x+=We*(.1*_.x+.05*Math.sin(Ye)),V.pos.z+=We*(.1*_.z+.05*Math.sin(Ye*.81+1)),V.pos.y+=We*(.035*Math.sin(Ye*1.37)+.008*Math.sin(g*11+fe));let Lt=V.to.x-V.from.x,Dt=V.to.z-V.from.z;if(Lt*Lt+Dt*Dt>1e-6){let ao=Math.atan2(-Lt,-Dt)+(le>1.35?V.look:0);V.yaw+=Math.atan2(Math.sin(ao-V.yaw),Math.cos(ao-V.yaw))*(1-Math.exp(-P*(le>1?5:14)))}let et=le>0&&le<1.2?Math.sin(le/1.2*6.283):0;l.pose(V.id,V.pos.x,V.pos.y,V.pos.z,V.yaw,.12*Math.sin(g*2.1+fe)*We,-.3*et,1,Math.max(0,Math.min(1,q/.25,(te.dur-q)/.8)))})}let Q=!1;function ce(P){Q=P}let pe=`
    vec2 q = (p - .5) * 2.; float saw = abs(fract(q.y * 7. + abs(q.x) * 1.5) - .5), rib = q.x - .10 * sin(q.y * 2.2), lit = step(0., rib);
    float d = abs(rib) / (.60 * (1. - q.y * q.y) * (1. - .25 * q.y) + .07 * saw + .001), stem = step(q.y, -.80) * (1. - smoothstep(.03, .03 + 2. * aa, abs(rib)));
    o.a = max((1. - smoothstep(1. - aa * 4., 1. + aa * 4., d)) * step(-.90, q.y), stem);
    float fine = 1. - smoothstep(.02, .10, aa), vein = max(1. - smoothstep(.02, .06, abs(rib)), .5 * (1. - smoothstep(.03, .10, abs(fract(q.y * 3.5 - abs(rib) * 1.6) - .5)))) * fine;
    float dry = step(1.15, d + .55 * sin(q.y * 9. + rib * 5.) * .5 + .4 * q.y);
    o.rgb = uColor * mix(vec3(.62, .66, .74), vec3(1.22, 1.16, .98), lit); o.rgb = mix(o.rgb, o.rgb * vec3(1.25, .72, .45), .8 * dry); o.rgb = mix(o.rgb, uColor * 1.5, .55 * vein);`,ge=Array.from({length:5},()=>{let P=Yv(pe),q=new De(new xo(.13,.21),P);return q.visible=!1,e.add(q),{l:q,m:P,st:null}}),me=d(60,180);function j(P){let q=ge.find(Me=>!Me.st);if(!q)return;let V=d(0,Math.PI*2),fe=Nr.r*Math.sqrt(s()),le=P||new K(Nr.c.x+Math.cos(V)*fe,d(Nr.y0,Nr.y1),Nr.c.z+Math.sin(V)*fe);q.st={t0:g,p0:le.clone(),fall:d(.55,.85),sway:d(.25,.5),per:d(1.3,2.2),ph:d(0,6),a:d(0,6.283),turn:d(-1.1,1.1),tilt:d(.7,1.15),drift:new Se(d(-.1,.12),d(-.12,.12)),gone:new Se,landed:-1,lie:new Bt},q.m.uniforms.uColor.value.set(s()<.6?"#7d9a3c":s()<.5?"#b7a640":"#a7863a"),q.l.visible=!0,q.l.position.copy(le)}let oe=0,ie=new K,ke=new K(0,1,0),ye=new Bt,Ne=new Bt().setFromAxisAngle(new K(1,0,0),-Math.PI/2);function Le(){let P=Math.min(.1,Math.max(0,g-oe));oe=g,!o&&g>=me&&(t.position.distanceTo(Nr.c)<70&&j(),me=g+d(120,300)),ge.forEach(q=>{let V=q.st;if(!V)return;let fe=g-V.t0;if(V.landed<0){let le=V.p0.y-V.fall*fe;v(q.l.position.x,q.l.position.z),V.gone.x+=(V.drift.x+1.5*_.x)*P,V.gone.y+=(V.drift.y+1.5*_.z)*P;let Me=fe*6.283/V.per+V.ph,We=Math.sin(Me),Ye=Ln(0,.8,fe),Lt=Math.cos(V.a+.25*fe*V.turn),Dt=Math.sin(V.a+.25*fe*V.turn),et=V.p0.x+V.gone.x+V.sway*Ye*We*Lt,ao=V.p0.z+V.gone.y+V.sway*Ye*We*Dt,In=n(et,ao)+.03;le+=.45*V.sway*Ye*We*We,q.l.position.set(et,Math.max(le,In),ao),q.l.quaternion.setFromAxisAngle(ie.set(-Dt,0,Lt),V.tilt*Ye*(We+.18*Math.sin(Me*2.7))).multiply(ye.setFromAxisAngle(ke,V.ph+V.turn*fe+.5*We)).multiply(Ne),le<=In&&(V.landed=g,V.lie.setFromAxisAngle(ie,d(-.25,.25)).multiply(ye).multiply(Ne))}else{let le=(g-V.landed)/6;q.l.quaternion.slerp(V.lie,1-Math.exp(-P*9)),q.m.uniforms.uAlpha.value=1-Ln(.5,1,le),le>1&&(q.st=null,q.l.visible=!1,q.m.uniforms.uAlpha.value=1)}})}let Ee=null,ze=null,Re=null,Ue=!1,Ge=!1,Xe=!1,Ut=d(6,12),ct={get flying(){return Ue},get gulls(){return Ee},others:!1,day(P){Ee?.day(P)},lit(P){ct.by=P,Ee?.lit(P)},by:null},Wt=()=>{ze||=gt(()=>import("./island-gulls-RAXK3473.js"),"the gulls").then(({createIslandGulls:P})=>{Ee=P({scene:e,camera:t,phone:r,rand:s,...Re}),Ee.lit(ct.by)}).catch(P=>console.warn("the gulls did not load; none fly",P))};function Vt(){if(!(!Re||o&&!Xe)){if(!Ee){(Ge||g>Ut-4)&&Wt();return}!Ue&&Ee.ready&&(Ge||g>=Ut&&!Q&&!ct.others)&&(Ge=!1,Ue=!0,Ee.start(g)),!Ee.update(g,ct.others)&&Ue&&(Ue=!1,Ut=g+d(25,50))}}for(let P of[l.mesh,l.wings])P.userData.soon=!0;let Do=null,Cn=null,Fn=!1;function wn(){let P=t.position,q=(!o||Fn)&&!Q&&P.x>0&&P.x<42&&P.y<9&&Math.abs(P.z)<21;q&&$o(),Do?.update(g,q)}function $o(){return Cn||=gt(()=>import("./seeds-GWU4HUGW.js"),"the seeds").then(({createSeeds:P,SEEDS:q})=>{let V=qu(361),fe=[];for(let le=0;le<q[r?"light":"full"];le++){let Me=12+17*V(),We=15*V()-8,Ye=n(Me,We);Ye>.2&&fe.push(Me,Ye+.22,We)}return fe.length?(Do=P(fe,{wind:i,all:l.all}),Do.points.visible=!1,e.add(Do.points),Do.points):null}).catch(P=>(console.warn("no seeds fly",P),null))}function ra(P){l.held||(l.clock.value=g%512,J(P),ee(),l.show())}function Qa(P){o||(g+=P),wn(),ra(P),Le(),Vt()}function el(P,q){P==="seeds"?(Fn=!0,wn()):P==="butterflies"?M(q&&new K(...q)):P==="settle"?m.forEach((V,fe)=>{let le=x.filter(We=>We[3]>1);q&&le.sort((We,Ye)=>k(We,q)-k(Ye,q));let Me=le.at((fe*5+3)%11);Me&&(z=!0,V.goal=new K(Me[0],Me[1],Me[2]),V.pos.set(Me[0],Me[1]+.012,Me[2]),V.yaw=fe*2.1,A(V,Me),V.sat=.001,V.stay=1e6,V.pos.y=Me[1])}):P==="dragonflies"?X(q&&new K(...q)):P==="leaf"?j(q&&new K(...q)):P==="flock"?(Ge=Xe=!0,Vt()):P==="gull"&&(Xe=!0,Wt(),Ee?.visit.now(g))}function Ja(P){g+=P,wn(),ra(P),Le(),Vt()}return{update:Qa,show:el,step:Ja,sow:$o,setQuiet:ce,overPost(P){Re=P},setKeepOut(P){w=P},setPerches(P){x=P},insects:l,get t(){return g},parts:{flies:m,darters:ae,leaves:ge,flock:ct}}}var Uu=`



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
`;function Wi(e,t){let[n,o]=t.transition,r=Math.max(0,Math.min(1,(e-n)/(o-n)));return e*(1-t.reduction*r*r*(3-2*r))}function Zv(e,t,n){let o=n.originalGround,r=Math.max(0,Math.min(o.N-1,(e-o.x0)/o.cw-.5)),i=Math.max(0,Math.min(o.N-1,(t-o.z0)/o.ch-.5)),a=Math.min(o.N-2,Math.floor(r)),s=Math.min(o.N-2,Math.floor(i)),d=r-a,g=i-s,p=o.h[s*o.N+a],c=o.h[s*o.N+a+1],f=o.h[(s+1)*o.N+a],l=o.h[(s+1)*o.N+a+1];return(p+(c-p)*d)*(1-g)+(f+(l-f)*d)*g}function Vu(e,t,n){if(e.userData.terrainProfile===n.version){console.info("terrain: baked profile "+n.version);return}e.updateMatrixWorld(!0);for(let[i,a]of Object.entries(n.offsets)){let s=e.getObjectByName(i);if(!s)throw Error("Missing grounded landmark: "+i);let d=new t.Vector3(0,a,0);if(s.parent){let g=s.parent.matrixWorld.clone().invert();d.applyMatrix3(new t.Matrix3().setFromMatrix4(g))}s.position.add(d)}e.updateMatrixWorld(!0);let o=e.getObjectByName("WEB_island");if(!o)throw Error("Missing island");let r=new t.Vector3;o.traverse(i=>{if(!i.isMesh)return;let a=i.material.name==="WEB_island_mat",s=i.matrixWorld.clone().invert(),d=i.geometry.attributes.position;for(let g=0;g<d.count;g++){if(r.fromBufferAttribute(d,g).applyMatrix4(i.matrixWorld),a)r.y=Wi(r.y,n);else{let p=Zv(r.x,r.z,n);r.y+=Wi(p,n)-p}r.applyMatrix4(s),d.setXYZ(g,r.x,r.y,r.z)}d.needsUpdate=!0,a&&i.geometry.computeVertexNormals(),i.geometry.computeBoundingBox(),i.geometry.computeBoundingSphere()}),e.userData.terrainProfile=n.version}var Wr={full:-.015,phone:-.05,view:-.1},Qv=[[.1,10.1,.62],[1.2,9.05,.6],[1.75,10.3,.56],[-.8,9.15,.56],[.85,8,.56]],$u=`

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
  ${Qv.map(([e,t,n])=>`{ vec2 q=(at-vec2(${e.toFixed(2)},${t.toFixed(2)}))/${n.toFixed(2)}; q=vec2(.82*q.x-.57*q.y,1.5*(.57*q.x+.82*q.y)); best=min(best,dot(q,q)); }`).join(`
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
`,ju=`
vec3 crownTone(vec3 belly,float lit){

  vec3 c=mix(mix(vec3(.0050,.0135,.0095),belly,smoothstep(-.90,-.66,lit)),mix(vec3(.050,.106,.043),vec3(.096,.116,.026),smoothstep(-.24,-.10,lit)),smoothstep(-.38,-.24,lit));
  c=mix(c,vec3(.268,.290,.044),smoothstep(-.02,.12,lit));
  return mix(c,vec3(.455,.440,.060),smoothstep(.38,.52,lit));
}
`;var zl={_broot:0,_bmeta:3,_sroot:6,_smeta:9,_leaf_pivot:12,_leaf_axis:15,_leaf_seed:18},Ll=new Map,Tl=(e,t)=>!!(e.attributes[t]||e.userData.treeRows&&t in zl);function Ku(e,t){let n=e.attributes[t],o=e.userData.treeRows;if(n)return n;if(!o||!(t in zl))return null;let r=zl[t],{rows:i,ids:a}=o,s=(d,g)=>i[a.getX(d)*20+r+g];return{count:a.count,getX:d=>s(d,0),getY:d=>s(d,1),getZ:d=>s(d,2)}}function Xu(e,t,n){if(Ll.get(t)?.rows!==n){let r=Math.ceil(n.length/4/1024),i=new Float32Array(1024*r*4);i.set(n);let a=new yo(i,1024,r,jo,oi);a.magFilter=a.minFilter=po,a.needsUpdate=!0,Ll.set(t,{rows:n,uniforms:{uTreeTab:{value:a},uTreeTabW:{value:1024}}})}e.userData.treeTable=t,e.userData.treeRows={rows:n,ids:e.attributes._tree_id}}var Rl=e=>e.userData.treeRows?Ll.get(e.userData.treeTable).uniforms:null;var Al=[0,2,3,0,3,4,0,4,1,0,6,5,0,7,6,0,1,7],Jv=[0,3,4,0,4,1,0,7,6,0,1,7],ex=[0,3,1,0,1,6],Dl=.72,Oo=[Al,Jv,ex],nn=Al.length,Yu=nn/3;function Zu(e,t){let n=0,o=e.length*Yu;for(;n<o;){let r=n+o>>1;e[r/Yu|0]>t?o=r:n=r+1}return n*3}function Qu(e,t,n){let o=e.index.array,r=o.length/nn;if(!r||r>65536||!Number.isInteger(r))return null;let i=new Uint32Array(r),a=new Float32Array(r);for(let m=0;m<r;m++){let _=m*nn,v=o[_];for(let y=1;y<nn;y++)if(o[_+y]!==v+Al[y])return null;let S=Math.min(4095,Math.max(0,t(v)*4096|0));i[m]=S<<16|m}i.sort();for(let m=0;m<r;m++)a[m]=t(o[(i[m]&65535)*nn]);let s=Zu(a,n),d=s/nn,g=[],p=0,c=Math.ceil(d*Dl),f=m=>m===2?c:d;Oo.forEach((m,_)=>{g.push(p),p+=f(_)*m.length});let l=new o.constructor(p);for(let m=0;m<d;m++){let _=o[(i[m]&65535)*nn];Oo.forEach((v,S)=>{if(m<f(S))for(let y=0;y<v.length;y++)l[g[S]+m*v.length+y]=_+v[y]})}return e.setIndex(new e.index.constructor(l,1)),{split:s,seeds:a,at:g,lasts:c}}function Bl(e,{split:t,seeds:n,at:o,lasts:r},i,a,s){let d=Zu(n,i)/nn,g=s?2:Math.min(2,Math.floor(a)),p=Oo[g].length,c=g<2&&d*nn===t?Math.floor(d*(a-g)):0;g===2?e.setDrawRange(o[2],Math.min(d,r)*p):e.setDrawRange(o[g]+c*p,(d-c)*p+(c?Math.min(c,g===1?r:c)*Oo[g+1].length:0))}var{sin:Zn,cos:Pi,min:Ci,max:Or,abs:Wl,hypot:Fi,PI:Ju,exp:tx,log:Uy,floor:em,round:ga}=Math,Ii=(e,t=0,n=1)=>Ci(n,Or(t,e)),rn=(e,t,n)=>e+(t-e)*n,Hl=1/2048,Nl=[[7,9],[6,8],[6,8]],tm=[.165,.285],ox=e=>()=>{e=e+1831565813|0;let t=Math.imul(e^e>>>15,1|e);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296},ya=(e,t)=>[e[1]*t[2]-e[2]*t[1],e[2]*t[0]-e[0]*t[2],e[0]*t[1]-e[1]*t[0]],wa=(e,t)=>e[0]*t[0]+e[1]*t[1]+e[2]*t[2],Ct=e=>{let t=Fi(e[0],e[1],e[2])||1;return[e[0]/t,e[1]/t,e[2]/t]};function nm(e,t){let n=new DataView(t).getUint32(0,!0),o=JSON.parse(new TextDecoder().decode(new Uint8Array(t,4,n))),r=new Uint8Array(o.points*8),i=new Uint8Array(o.chains*8);e.decodeVertexBuffer(r,o.points,8,new Uint8Array(t,4+n,o.a)),e.decodeVertexBuffer(i,o.chains,8,new Uint8Array(t,4+n+o.a,o.b));let a=new Int16Array(r.buffer),s=new Uint16Array(i.buffer),d=[],g=0;for(let p=0;p<o.chains;p++){let c=[];for(let f=0;f<s[p*4];f++,g++)c.push([a[g*4]*Hl+Yo[0]+1.5,a[g*4+1]*Hl+Yo[1]+9,a[g*4+2]*Hl+Yo[2],.001*tx(a[g*4+3]/4096)]);d.push({P:c,row:s[p*4+1],leafy:s[p*4+2]>0,hand:s[p*4+2]-1,lobe:s[p*4+3]})}return{lobes:o.lobes,rows:o.rows,chains:d}}var Oi=Ct([.84,.242,.485]);function nx(e,t,n,o,r){let i=ox(o*7919+17),a=e.P,s=a.length,d=a[s-1],g=l=>{let m=Ci(l*(s-1),s-1.001),_=em(m);return[0,1,2].map(v=>rn(a[_][v],a[_+1][v],m-_))},p=i()<.5?1:-1,c=Ct([(d[0]-t[0])/t[3]**2,(d[1]-t[1])/t[4]**2,(d[2]-t[2])/t[5]**2]),f=rn(.82,1.18,i());for(let l=0;l<3;l++){let m=l>0,_=Nl[l][0]+em(i()*(Nl[l][1]-Nl[l][0]+1)),v=m?rn(.16,.44,i())+.3*(l-1):.3,S=g(v),y=m?S:g(.7),x=m?d:g(1),h=Ct([0,1,2].map(D=>(y[D]-n[D])/n[3])),w=Ct([0,1,2].map(D=>h[D]*.7+c[D]*.7)),b=Ct([0,1,2].map(D=>w[D]+Oi[D]*.22+(D===1?.42:0)+(i()-.5)*.5)),E=Ct([0,1,2].map(D=>x[D]-S[D])),z=[0,1,2].map(D=>E[D]*(m?.35:1)+w[D]*.25+(D===1?-.42:0)+(D===0?.16:0)),M=(D=>{let T=wa(D,b);return Ct(D.map((W,N)=>W-b[N]*T))})(z),k=ya(b,M),L=m?Ct(M.map((D,T)=>D*.55+k[T]*p*(l===1?.85:-.85))):M,R=ya(b,L);for(let D=0;D<_;D++){let T=D===_-1,W=D/(_-1),N=T?0:D%2?1:-1,B=m?(W-.5)*2.1:N*rn(1.02,.52,W),C=m?S.map(($,re)=>$+L[re]*.035*i()):g(rn(v,1,W)),I=(i()-.5)*.75,A=Pi(B+(i()-.5)*.26),H=Zn(B+(i()-.5)*.26),F=Ct([0,1,2].map($=>L[$]*A+R[$]*H+b[$]*(.04+.1*i())+($===1?-.16:0))),O=[0,1,2].map($=>b[$]-R[$]*(N*.12+I)+(i()-.5)*.22),G=wa(O,F),U=Ct(O.map(($,re)=>$-F[re]*G));r({at:C,axis:F,normal:U,long:rn(tm[0],tm[1],i())*f*(T?1.15:1-.16*Wl(W-.45)),wide:rn(.28,.37,i()),seed:i(),bend:rn(.15,.6,i()),fold:rn(.06,.26,i()),out:w,mid:y})}}}var om=Ct([Oi[0],Oi[1]+.75,Oi[2]]),rx=(e,t)=>{let n=9;for(let o of t)n=Ci(n,Fi((e[0]-o[0])/o[3],(e[1]-o[1])/o[4],(e[2]-o[2])/o[5]));return Ii((.9-n)/.34)},ax=(e,t,n)=>{let o=[(e[0]-t[0])/t[3],(e[1]-t[1])/t[4],(e[2]-t[2])/t[5]],r=n?[0,1,2].map(i=>(e[i]-n[i])/n[3]):[0,0,0];return Ii(wa(o,om)*.85+wa(r,om)*.72,-1,1)},ix=Ct([-.7,.7,-.1]),sx=(e,t)=>Ii(wa([0,1,2].map(n=>(e[n]-t[n])/t[n+3]),ix),-1,1),lx=(e,t)=>ga((t*.5+.5)*255)*4+e,an={along:[0,1,.12,.4,.74,.12,.4,.74,.04,.25,.58,.88,.04,.25,.58,.88],across:[0,0,-.62,-1,-.64,.62,1,.64,-.36,-.9,-.9,-.36,.36,.9,.9,.36]};function cx(e,t){let n=[];for(let o of e)if(o.leafy){let r=n[o.hand]||={s:[0,0,0],n:0,tips:[],lobe:t[o.lobe]},i=o.P.at(-1);for(let a=0;a<3;a++)r.s[a]+=i[a];r.n++,r.tips.push(i)}return n.map(o=>{let r=o.s.map(d=>d/o.n),i=o.lobe,a=Ct([0,1,2].map(d=>(r[d]-i[d])/i[d+3]**2)),s=.3;for(let d of o.tips)s=Or(s,Fi(d[0]-r[0],d[1]-r[1],d[2]-r[2]));return[...r.map((d,g)=>d-a[g]*.22*s-(g===1?.06:0)),s+.06]})}function fx({chains:e,lobes:t,rows:n},o=1){let r=[],i=cx(e,t);e.forEach((_,v)=>{_.leafy&&nx(_,t[_.lobe],i[_.hand],v,S=>{S.seed<=o&&r.push({...S,row:_.row,lobe:t[_.lobe],hand:i[_.hand]})})});let a=r.length,s=Oo[0],d=an.along.length,g=new Float32Array(a*d*3),p=new Int8Array(a*d*4),c=new Uint16Array(a*d*2),f=new Uint16Array(a*d),l=new Uint32Array(a*s.length),m=new Float32Array((n.length+a)*20);return n.forEach((_,v)=>m.set(_,v*20)),r.forEach((_,v)=>{let{at:S,axis:y,normal:x,long:h,wide:w,bend:b,fold:E}=_,z=ya(y,x),u=n.length+v,M=u*20,k=rx(_.mid,t);m.set(n[_.row],M),m.set(S,M+12),m.set(y,M+15),m[M+18]=_.seed,m[M+19]=lx(Or(-1,ax(_.mid,_.lobe,_.hand)-.95*k),Or(-1,sx(_.mid,_.lobe)-.55*k));for(let L=0;L<d;L++){let R=v*d+L,D=an.along[L],T=an.across[L],W=b*D,N=Pi(W),B=Zn(W),C=h*w*Wl(T),I=Math.sign(T);for(let A=0;A<3;A++)g[R*3+A]=S[A]+h*D*(y[A]*N-x[A]*B*.55)+z[A]*I*C*Pi(E)+x[A]*C*Zn(E),p[R*4+A]=ga(Ii((x[A]*N+y[A]*B)*.94-z[A]*I*Zn(E),-1,1)*127);c[R*2]=ga((T*.5+.5)*65535),c[R*2+1]=ga(D*65535),f[R]=u}for(let L=0;L<s.length;L++)l[v*s.length+L]=v*d+s[L]}),{n:a,position:g,normal:p,uv:c,id:f,index:l,table:m}}function ux({chains:e},t=!1){let n=[],o=[],r=[],i=[],a=[],s=[],d=[],g=[],p=0;for(let c of e){let f=c.P[0][3],l=t?f>.1?9:f>.045?6:f>.016?4:3:f>.1?14:f>.045?9:f>.016?6:3,m=t&&c.leafy?[c.P[0],c.P.at(-1)]:c.P,_=m.length,v=null,S=0;for(let y=0;y<_;y++){let x=m[Or(0,y-1)],h=m[Ci(_-1,y+1)],w=Ct([h[0]-x[0],h[1]-x[1],h[2]-x[2]]);v||(v=Wl(w[1])<.9?[0,1,0]:[1,0,0]);let b=Ct(ya(w,v)),E=ya(b,w);v=E,y&&(S+=Fi(m[y][0]-m[y-1][0],m[y][1]-m[y-1][1],m[y][2]-m[y-1][2]));for(let z=0;z<=l;z++){let u=z/l*2*Ju,M=Pi(u),k=Zn(u),L=m[y][3]*(f>.045?1+.07*Zn(3*u+S*1.7)+.05*Zn(5*u-S*2.3):1);for(let R=0;R<3;R++){let D=b[R]*M+E[R]*k;n.push(m[y][R]+D*L),o.push(ga(D*127))}o.push(0),r.push(z/l*2*Ju*Or(.05,f)*.97,S*.16),i.push(c.row),a.push(m[y][3]),s.push(36+M*f,9.6+S*1.05+c.row*1.3,k*f)}if(y)for(let z=0;z<l;z++){let u=p+(y-1)*(l+1)+z,M=u+l+1,k=[u,u+1,M,M,u+1,M+1];d.push(...k),f>.02&&g.push(...k)}}p+=_*(l+1)}return{position:Float32Array.from(n),normal:Int8Array.from(o),uv:Float32Array.from(r),id:Uint16Array.from(i),girth:Float32Array.from(a),grain:Float32Array.from(s),near:Uint32Array.from(d),far:Uint32Array.from(g)}}function rm(e,{keep:t,phone:n}){let o=fx(e,t),r=ux(e,n),i=new Ke,a=new Ke,s=(d,g,p,c,f=!1)=>d.setAttribute(g,new we(p,c,f));s(i,"position",r.position,3),s(i,"normal",r.normal,4,!0),s(i,"uv",r.uv,2),s(i,"_tree_id",r.id,1),s(i,"_girth",r.girth,1),s(i,"color",Uint8Array.from({length:r.girth.length*4},(d,g)=>g%4===3?255:Qf[g%4]*255*Jf(r.position[(g>>2)*3+1])),4,!0),s(i,"_grain",r.grain,3),i.setIndex(new we(r.near,1)),s(a,"position",o.position,3),s(a,"normal",o.normal,4,!0),s(a,"uv",o.uv,2,!0),s(a,"_tree_id",o.id,1),a.setIndex(new we(o.index,1));for(let d of[i,a])Xu(d,"crown",o.table),d.computeBoundingBox(),d.computeBoundingSphere();return{wood:i,leaf:a,far:new we(r.far,1),box:new Ze(new K(...Yo)).union(i.boundingBox).union(a.boundingBox),leaves:o.n}}var Pr=[2,0,8,3,2,9,4,3,10,1,4,11,0,5,12,5,6,13,6,7,14,7,1,15],am=4.5,im=2600,qi=Pr.reduce((e,t,n)=>{if(n%3||n>=12)return e;let[o,r,i]=Pr.slice(n,n+3),a=s=>((s[o]+s[r])/2/s[i]).toFixed(4);return e.push(`${a(an.across)},${a(an.along)}`),e},[]);function mx(e,t,n,o){let r=e.length/3,i=[],a=new Uint32Array(33),s=n,d=g=>{let p=e[g*3]-t.x,c=e[g*3+1]-t.y,f=e[g*3+2]-t.z;return p*p+c*c+f*f};for(let g=0;g<r;g++){let p=Math.sqrt(d(g))/n;p<1&&a[Math.floor(p*32)+1]++}for(let g=1,p=0;g<33;g++){if(p+a[g]>o){s=n*(g-1+(o-p)/a[g])/32;break}p+=a[g]}for(let g=0;g<r&&i.length<o;g++)d(g)<s*s&&i.push(g);return i.reach=s,i}var Ol={value:0},sm=`uniform float uLeafRim;
vec3 leafRim(int id,vec3 p,vec3 at,vec3 axis){
  int c=id&15; if(c<8) return p;
  c&=3; vec2 k=c==0?vec2(${qi[0]}):c==1?vec2(${qi[1]}):c==2?vec2(${qi[2]}):vec2(${qi[3]});
  k=mix(k,vec2(1.),1.-smoothstep(.6,1.,distance(at,cameraPosition)/max(uLeafRim,.01)));
  vec3 v=p-at, a=axis*dot(v,axis); return at+a*k.y+(v-a)*k.x;
}
`;function lm(e,t=Ol){let n=e.geometry,o=an.along.length,{rows:r,ids:i}=n.userData.treeRows,a=i.count/o,s=new Float32Array(a*3);for(let m=0;m<a;m++){let _=i.getX(m*o)*20+12;for(let v=0;v<3;v++)s[m*3+v]=r[_+v]}let d=new Ke,g=new we(new Uint32Array(im*Pr.length),1);Object.assign(d.attributes,n.attributes),d.userData={...n.userData,dynamic:!0},d.setIndex(g),d.boundingSphere=n.boundingSphere,d.boundingBox=n.boundingBox,d.setDrawRange(0,0);let p=new De(d,e.material),c=new K,f=new K(1e6,0,0);p.name="leaf rims",p.visible=!1,p.castShadow=!1,p.receiveShadow=e.receiveShadow,p.renderOrder=e.renderOrder,e.add(p);let l=0;return{mesh:p,update(m){if(e.worldToLocal(c.copy(m.position)),c.distanceTo(d.boundingSphere.center)>d.boundingSphere.radius+am){p.visible=!1,f.x=1e6,t.value=0;return}let _=f.x===1e6;if(c.distanceToSquared(f)<.04){t.value+=(l-t.value)*(l<t.value?1:.1);return}f.copy(c);let v=mx(s,c,am,im),S=g.array,y=0;for(let x of v)for(let h of Pr)S[y++]=x*o+h;l=v.reach-.2,t.value=_?l:Math.min(l,t.value+.1*Math.max(0,l-t.value)),d.setDrawRange(0,y),p.visible=y>0,g.clearUpdateRanges(),g.addUpdateRange(0,y),g.needsUpdate=!0}}}var ba=e=>{let t=String(+e.toFixed(4));return t.includes(".")?t:t+"."},_a={from:.1,leaves:.78,light:.7,first:.18};var Xy=[[-.37,.78,.5],[-1.12,.98,.48],[-.72,.78,.44]].map(([e,t,n])=>[Math.cos(t)*Math.cos(e),Math.sin(t),Math.cos(t)*Math.sin(e),n]),cm=`float inUnder(){ float hem=8.1-cameraPosition.y; return smoothstep(.10,.21,hem/length(vec3(cameraPosition.x-30.2,hem,cameraPosition.z+3.))); }
`,fm=cm+`
float leafUnder(vec3 at){
  float steep=smoothstep(${ba(_a.from)},${ba(_a.leaves)},normalize(at-cameraPosition).y)*inUnder();
  return 1.-.24*steep*(1.-smoothstep(7.5,8.9,at.y));
}
`,um=`float crownThrough(float thin,float shell,float clump,float sky,float stroke,float r2){ return clamp(.50*thin+.34*shell+.26*clump+.14*sky+.80*(stroke-.5)+.07*(r2-.5)-.02,0.,1.); }
`,mm=cm+`
vec3 crownUnder(vec3 col,float value,float up,float through_,float r1,float r2){
  float in_=inUnder(), steep=smoothstep(${ba(_a.from)},${ba(_a.light)},up)*in_;
  vec3 lit=mix(vec3(.0085,.0260,.0165),mix(vec3(.040,.104,.040),vec3(.092,.126,.022),smoothstep(.36,.42,through_)),smoothstep(.22,.30,through_)); lit=mix(lit,vec3(.262,.318,.046),smoothstep(.46,.60,through_))*(.90+.20*r1);
  col=mix(col,max(col,lit),mix(${ba(_a.first)}*in_,1.,steep)*(1.-smoothstep(.30,.70,value)));
  return mix(col,vec3(.285,.360,.052)*(.86+.28*r2),.88*steep*smoothstep(.42,.80,value));
}
`;var Cr={shade:[30,84,74],middle:[92,160,66],lit:[208,214,84],much:[.6,.55],lift:.14},Pl=e=>{let t=e.map(o=>((o/255+.055)/1.055)**2.4),n=.2126*t[0]+.7152*t[1]+.0722*t[2];return`vec3(${t.map(o=>(o/n).toFixed(4))})`},dm=`varying vec4 vLeafShade, vLeafThrough, vLeafOwn, vLeafLie;
`,dx=`uniform vec3 uCanopyC[6]; uniform vec3 uCanopyR[6]; uniform vec3 uCanopyRight; uniform vec3 uCanopyDepth;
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
`,Cl="near=1.-smoothstep(14.,56.,away)",px=e=>typeof e=="number"?e.toFixed(3):e,Fl=(e,t)=>`{
  vec3 at=_leaf_pivot, turned=inverseTransformDirection(normalize(transformedNormal),viewMatrix);
  vec3 sunDir=normalize(mix(vec3(.840,.242,.485),uOilSun,uOilLive)), key=normalize(sunDir+vec3(0.,.6,0.)), way=normalize(at-cameraPosition);
  float seed=_leaf_seed, r1=fract(seed*13.37), r2=fract(seed*47.11+.31), away=distance(at,cameraPosition), ${Cl}, against=smoothstep(.30,.88,dot(way,sunDir));

  float both=treeRow(4).w, step_=floor((both+2.)*.25), clump=both-4.*step_, sky=step_/127.5-1.;

  float side=dot(normalize(at-vec3(uTreeC.x,uTreeBase+.72*uTreeH,uTreeC.y)),normalize(sunDir+vec3(0.,.8,0.)));
  float shell=1.,fine=0.,back=0.,skin=0.,skyFace=smoothstep(-.57,.63,turned.y); vec4 paint=textureLod(uGardenBrush,vec2(at.x+.48*at.z,at.y-.31*at.z)*.24,1.);
  if(near>0.||against>0.) shell=pow(canopyTransmission(at,sunDir),.7);
  if(near>0.) {
    float facing=clamp(dot(turned,key)*.5+.5,0.,1.);
    fine=near*(.40*(facing-.5)+.24*(shell-.5)+.12*(skyFace-.5)+.10*(paint.r-.5)+.07*(r1-.5)+.13*smoothstep(.20,.62,way.y)+(${px(e)}));
    back=near*smoothstep(.02,.50,dot(turned,way)); skin=canopySkin(at)*skyFace*skyFace*(.3+1.4*r1);
  }
  vLeafShade=vec4(crownBelly(at,side,clump,sky,r2),crownLit(at,side,clump,r2,fine));
  float thin=way.y>-.2||against>0.?crownThin(at,way):0.;
  vLeafThrough=vec4(near>0.&&way.y>-.2?min(crownThrough(thin,shell,clump,sky,paint.r,r2),1.-.58*crownHold(at)):0.,way.y,clamp(smoothstep(-.10,1.02,thin)+.42*(paint.r-.5)+.30*(r2-.5)+.36*clump,0.,1.),against);
  vLeafOwn=vec4(uv.x*2.-1.,uv.y,seed+2.*crownFound(at,r1),treeGust(at,0.));
  vLeafLie=vec4(back,near,skin,1.);
${t?`  if(away<80.) vLeafLie.w=pointShadeFast(vShCoord.xyz/vShCoord.w);      // (past it the painting has it)
`:""}}
`,hx=e=>`{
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

  if(uLeafDay>0.) { float l=dot(col,vec3(.2126,.7152,.0722)); vec3 film=mix(mix(${Pl(Cr.shade)},${Pl(Cr.middle)},smoothstep(.055,.13,l)),${Pl(Cr.lit)},smoothstep(.16,.30,l)); col=mix(col,l*film,uLeafDay*mix(${Cr.much[0].toFixed(2)},${Cr.much[1].toFixed(2)},smoothstep(.07,.20,l)))*(1.+${Cr.lift.toFixed(2)}*uLeafDay*smoothstep(.10,.28,l)); }
  outgoingLight=col;
}
`;function pm(e,{volume:t,sun:n,live:o,points:r,read:i,asked:a}){Object.assign(e.uniforms,{uLeafRim:Ol,uLeafDusk:Et,uLeafGold:fi,uLeafDay:ci,uOilSun:n,uOilLive:o,uCanopyC:t.centers,uCanopyR:t.radii,uCanopyRight:t.right,uCanopyDepth:t.depth}),e.vertexShader=(r?`#define SHADE_AT_POINTS
`:"")+`uniform vec3 uOilSun; uniform float uOilLive; uniform sampler2D uGardenBrush;
`+dm+dx+$u+fm+um+sm+(r?a:"")+e.vertexShader.replace("1.06 * uLeafScale *",()=>"1.06 * uLeafScale * leafUnder(_leaf_pivot) *").replace("(wpos-_leaf_pivot)",()=>"(leafRim(gl_VertexID,wpos,_leaf_pivot,_leaf_axis)-_leaf_pivot)").replace("#include <project_vertex>",()=>Fl(r?Wr.phone:Wr.full,r)+`
#include <project_vertex>`),e.fragmentShader=`uniform float uLeafDusk, uLeafGold, uLeafDay;
`+(r?"":i)+dm+ju+mm+e.fragmentShader.replace("#include <opaque_fragment>",()=>hx(r)+`
#include <opaque_fragment>`)}var Ft=512,vx={oak:{ground:"92,79,70",tones:["52,42,36","72,60,52","92,79,70","116,101,89","134,117,103","106,95,92","120,95,72"],knots:[[104,98,15],[432,268,12],[72,384,10]],cracks:[[330,44,300],[390,118,190],[250,168,250],[110,282,240],[330,414,260]]},timber:{ground:"165,140,101",tones:["138,117,83","153,130,93","165,140,101","173,147,107","157,136,99","180,153,112","146,127,92"],knots:[],cracks:[],worn:46,bare:["212,168,121","198,156,112","224,184,138","118,96,68"]}},xx=[[150,150,330,7,15,.3],[560,90,250,2,4.5,.42],[1700,40,170,.6,1.5,.55]],hm=e=>e-Ft*Math.round(e/Ft);function gx(e,t){let{ground:n,tones:o,knots:r,cracks:i,worn:a=0,bare:s}=vx[t],d=756,g=()=>(d=Math.imul(d,1664525)+1013904223>>>0)/4294967296,p=(l,m)=>l+(m-l)*g(),c=(l,m)=>{let _=m;for(let[v,S,y]of r){let x=hm(l-v)/(y*3.4),h=hm(m-S);_+=Math.sign(h||1)*y*1.05*Math.exp(-x*x)*Math.exp(-Math.abs(h)/(y*1.7))}return _},f=(l,m,_)=>{for(let v of[-Ft,0,Ft])for(let S of[-Ft,0,Ft])if(!(l.every(([y,x])=>y+v<-20||x+S<-20)||l.every(([y])=>y+v>Ft+20)||l.every(([,y])=>y+S>Ft+20))){e.beginPath(),l.forEach(([y,x],h)=>e.lineTo(y+v,x+S-m(h)/2));for(let y=l.length-1;y>=0;y--)e.lineTo(l[y][0]+v,l[y][1]+S+m(y)/2*_);e.fill()}};e.fillStyle=`rgb(${n})`,e.fillRect(0,0,Ft,Ft);for(let[l,m,_,v,S,y]of xx)for(let x=0;x<l;x++){let h=g()*Ft,w=g()*Ft,b=p(m,_),E=p(v,S),z=(g()-.5)*5,u=9;e.fillStyle=`rgba(${o[Math.floor(g()*o.length)]},${(y*p(.55,1)).toFixed(2)})`,f(Array.from({length:u+1},(M,k)=>{let L=h+(k/u-.5)*b;return[L,c(L,w+z*(k/u-.5))]}),M=>E*Math.sin(Math.PI*(.06+.88*M/u))**.6,1)}for(let l=0;l<a;l++){let m=g()*Ft,_=g()*Ft,v=p(40,120),S=p(3,14);for(let y=0;y<26;y++){let x=g()+g()-1,h=g()+g()-1,w=p(10,62)*(1-.5*Math.abs(h)),b=p(.5,1.7),E=m+x*v,z=_+h*S;e.fillStyle=`rgba(${s[Math.floor(g()*s.length)]},${p(.35,.8).toFixed(2)})`,f(Array.from({length:6},(u,M)=>[E+(M/5-.5)*w,z+(g()-.5)*.7]),u=>b*Math.sin(Math.PI*(.08+.84*u/5)),1)}}for(let[l,m,_]of r)for(let v=5;v>0;v--)e.fillStyle=v>1?"rgba(52,41,35,.26)":"rgba(38,30,26,.6)",e.beginPath(),e.ellipse(l+v*.4,m,_*v*.22,_*v*.135,.06,0,7),e.fill();e.fillStyle="rgba(34,27,24,.86)";for(let[l,m,_]of i){let v=0,S=26,y=Array.from({length:S+1},(h,w)=>{let b=l+(w/S-.5)*_;return g()<.34&&(v+=(g()-.5)*3.4),[b,c(b,m+v+(w/S-.5)*9)]}),x=y.map((h,w)=>Math.max(.35,Math.sin(Math.PI*w/S)*p(.8,2.5)));f(y,h=>x[h],1)}}var Il={};function vm(e){if(Il[e])return Il[e];let t=document.createElement("canvas");t.width=t.height=Ft,gx(t.getContext("2d"),e);let n=Il[e]=new J0(t);return n.name="painted "+e,n.wrapS=n.wrapT=N0,n.colorSpace=ho,n}var Be={keep:.8,least:.4,own:1.14,near:17,far:26,middle:[30.5,9.6,-3],round:[8,13],deep:[4.2,2.2],grown:.08,edge:[.03,.2],clear:[.07,.19]},yx=[...Oo[0],...Pr],wx=[0,9,13,9,14,13,9,10,14,10,15,14,10,11,15,11,1,15],bx=[yx,wx,Oo[1],Oo[2]],Sa=12,Yt=256,yt=e=>{let t=String(e);return t.includes(".")?t:t+"."},ql=e=>{let t=e>>2,n=t%(Yt/2)*2+(e&1);return(Math.floor(t/(Yt/2))*2+(e>>1&1))*Yt+n},_x=`ivec2(((i>>2)%${Yt/2})*2+(i&1),((i>>2)/${Yt/2})*2+((i>>1)&1))`,Ea=(e,t,n)=>{let o=Math.min(Math.max((n-e)/(t-e),0),1);return o*o*(3-2*o)},Sx=`uniform vec3 uLeafView;
float leafSize(vec3 at,float seed,vec3 eye){
  float share=mix(uLeafView.x,${yt(Be.least)},smoothstep(uLeafView.y,uLeafView.z,distance(at,eye))), more=(share-${yt(Be.least)})/${yt(+(Be.keep-Be.least).toFixed(3))};
  return mix(uLeafScale,${yt(Be.own)},more)*(seed<${yt(Be.least)}?1.:clamp((share-seed)/${yt(Be.grown)},0.,1.));
}
`;function Ex(e){let t=Math.max(e-4.6,1.5)+Be.deep[0];return{near:Be.keep+(Be.least-Be.keep)*Ea(Be.near,Be.far,e),from:t,to:t+Be.deep[1]}}var Mx=(e,t)=>e.replace(/^[ \t]*#include <(?!common>)[^>]*>/gm,"").replace("#include <common>",()=>$0.common).replace(/\b(attribute|varying) /g,"")+Sx+`
layout(location=0) out highp vec4 A; layout(location=1) out highp vec4 B; layout(location=2) out highp vec4 C; layout(location=3) out highp vec4 D;
uniform sampler2D uLeafRest, uLeafWanted; uniform vec3 uLeafEye; uniform float uLeafFirst;
#define cameraPosition uLeafEye
#define inverseTransformDirection(v,m) (v)
void main(){
  ivec2 c=ivec2(gl_FragCoord.xy);

  if(texelFetch(uLeafWanted,c,0).r<.5){ A=B=C=D=vec4(0.); return; }
  _tree_id=uLeafFirst+float(((c.y>>1)*${Yt/2}+(c.x>>1))*4+(c.y&1)*2+(c.x&1)); vec2 uv=vec2(.5); vec4 rest=texelFetch(uLeafRest,c,0);
  vec3 pivot=_leaf_pivot, anchor=treeAnchor(pivot); mat3 m=trunkRotation(anchor.y)*boughRotation()*shootRotation()*leafMotion(); vec3 now=moveTrunk(moveBranch(pivot),anchor), transformedNormal=m*rest.xyz;
  float w=.5*sqrt(max(.04,1.+m[0][0]+m[1][1]+m[2][2])), size=1.06*leafSize(pivot,_leaf_seed,uLeafEye)*leafUnder(pivot);

  float front=(mix(uLeafView.x,${yt(Be.least)},smoothstep(uLeafView.y,uLeafView.z,distance(pivot,uLeafEye)))-${yt(Be.least)})/${yt(+(Be.keep-Be.least).toFixed(3))};
  size*=mix(1.,smoothstep(${Be.edge.map(yt)},abs(dot(rest.xyz,normalize(uLeafEye-pivot)))),front);

  float half_=(uLeafView.x-${yt(Be.least)})/${yt(+(Be.keep-Be.least).toFixed(3))}, off=4.*half_*(1.-half_)*step(fract(_leaf_seed*91.7),${yt(Be.clear[0])})*smoothstep(.45,.8,canopySkin(pivot));
  now+=off*${yt(Be.clear[1])}*(.5+fract(_leaf_seed*37.3))*normalize(pivot-vec3(${Be.middle.map(yt)}));
  vShCoord=uShMatrix*vec4(now+m*normalize(_leaf_axis)*.12,1.);
${Fl(t,!0).replace(/^\{/,"").replace(/\}\s*$/,"")}
  A=vec4(vec3(m[1][2]-m[2][1],m[2][0]-m[0][2],m[0][1]-m[1][0])/(4.*w),w)*sqrt(size); B=vec4(now-pivot,vLeafLie.w); C=vLeafShade;
  D=vec4(vLeafThrough.x,vLeafOwn.z>1.5?-1.-vLeafThrough.z:vLeafThrough.z,vLeafLie.x,floor(clamp(vLeafOwn.w,0.,1.)*63.)+min(vLeafLie.z*.5,.98));
}
`,kx=`#include <common>
#include <fog_pars_vertex>
attribute float _tree_id; varying vec4 vLeafShade, vLeafThrough, vLeafOwn, vLeafLie;
uniform highp sampler2D uLeafRest, uLeafSeat, uLeafA, uLeafB, uLeafC, uLeafD; uniform float uLeafFirst, uOilLive; uniform vec3 uOilSun;
void main(){
  int i=int(_tree_id-uLeafFirst+.5); ivec2 c=${_x}; vec4 seat=texelFetch(uLeafSeat,c,0), a=texelFetch(uLeafA,c,0), b=texelFetch(uLeafB,c,0), d=texelFetch(uLeafD,c,0);
  vec3 v=position-seat.xyz, to=seat.xyz-cameraPosition; float away=length(to), ${Cl}, found=step(d.y,-.5); to/=away;
  vec3 transformed=seat.xyz+b.xyz+v*(a.w*a.w-dot(a.xyz,a.xyz))+2.*(a.xyz*dot(a.xyz,v)+a.w*cross(a.xyz,v));
  vLeafShade=texelFetch(uLeafC,c,0); vLeafThrough=vec4(d.x,to.y,found>.5?-1.-d.y:d.y,smoothstep(.30,.88,dot(to,normalize(mix(vec3(.840,.242,.485),uOilSun,uOilLive)))));
  vLeafOwn=vec4(uv.x*2.-1.,uv.y,seat.w+2.*found,floor(d.w)/63.); vLeafLie=vec4(d.z,near,2.*fract(d.w),b.w);
  vec4 mvPosition=modelViewMatrix*vec4(transformed,1.); gl_Position=projectionMatrix*mvPosition;
  #include <fog_vertex>
}
`,xm=(e,t,n)=>{let o=new yo(e,t,n,jo,oi);return o.magFilter=o.minFilter=po,o.needsUpdate=!0,o},Gl=new WeakMap;function Ul(e){if(Gl.has(e))return Gl.get(e);let t=zx(e.getContext());return Gl.set(e,t),t}function zx(e){if(!(e.getExtension("EXT_color_buffer_float")||e.getExtension("EXT_color_buffer_half_float"))||e.getParameter(e.MAX_DRAW_BUFFERS)<4)return!1;let t=e.getParameter(e.FRAMEBUFFER_BINDING),n=e.getParameter(e.TEXTURE_BINDING_2D),o=e.createFramebuffer(),r=[];e.bindFramebuffer(e.FRAMEBUFFER,o);for(let a=0;a<4;a++){let s=e.createTexture();r.push(s),e.bindTexture(e.TEXTURE_2D,s),e.texStorage2D(e.TEXTURE_2D,1,e.RGBA16F,4,4),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+a,e.TEXTURE_2D,s,0)}let i=e.checkFramebufferStatus(e.FRAMEBUFFER)===e.FRAMEBUFFER_COMPLETE;e.bindFramebuffer(e.FRAMEBUFFER,t),e.bindTexture(e.TEXTURE_2D,n),e.deleteFramebuffer(o);for(let a of r)e.deleteTexture(a);return i}function gm(e){let t=an.along.length,n=e.geometry,{rows:o,ids:r}=n.userData.treeRows,i=r.count/t,a=r.getX(0),s=2*Math.ceil(i/(2*Yt)),d=new Float32Array(i*4),g=new Float32Array(Yt*s*4),p=new Float32Array(Yt*s*4),c=Math.ceil(i/Sa),f=new Float32Array(c*4),l=n.attributes.normal;for(let $=0;$<i;$++){let re=(a+$)*20+12,Z=Math.hypot(l.getX($*t),l.getY($*t),l.getZ($*t))||1,J=[o[re],o[re+1],o[re+2],o[re+6]];d.set(J,$*4),g.set(J,ql($)*4),p.set([l.getX($*t)/Z,l.getY($*t)/Z,l.getZ($*t)/Z,0],ql($)*4)}for(let $=0;$<c;$++){let re=$*Sa,Z=Math.min(i,re+Sa),J=[0,0,0],ae=0;for(let te=re;te<Z;te++)for(let ne=0;ne<3;ne++)J[ne]+=d[te*4+ne]/(Z-re);for(let te=re;te<Z;te++)ae=Math.max(ae,Math.hypot(d[te*4]-J[0],d[te*4+1]-J[1],d[te*4+2]-J[2]));f.set([...J,ae+.45],$*4)}let m=new Uint8Array(Yt*s).fill(255),_=new yo(m,Yt,s,O0,Bo);_.needsUpdate=!0;let v=new Ke,S=new we(new Uint32Array(i*30),1);for(let $ of["position","uv","_tree_id"])v.setAttribute($,n.attributes[$]);v.setIndex(S),v.userData.dynamic=!0,v.boundingSphere=n.boundingSphere,v.boundingBox=n.boundingBox,v.setDrawRange(0,0);let y=new Ko(Yt,s,{count:4,type:Ho,format:jo,minFilter:po,magFilter:po,depthBuffer:!1}),[x,h,w,b]=y.textures,E={uLeafRest:{value:xm(p,Yt,s)},uLeafSeat:{value:xm(g,Yt,s)},uLeafWanted:{value:_},uLeafFirst:{value:a},uLeafA:{value:x},uLeafB:{value:h},uLeafC:{value:w},uLeafD:{value:b},uLeafEye:{value:new K},uLeafView:{value:new K}},z=e.material.clone(),u=new go,M=new U0,k=new De(new xo(2,2));k.frustumCulled=!1,u.add(k);let L=null,R=!1;z.name="crown view",z.customProgramCacheKey=()=>"crown-view",z.onBeforeCompile=($,re)=>{e.material.onBeforeCompile($,re);let Z=$.vertexShader.slice(0,$.vertexShader.indexOf("void main() {"));Object.assign($.uniforms,E),L||=new xt({glslVersion:aa,uniforms:$.uniforms,vertexShader:"void main(){ gl_Position=vec4(position.xy,0.,1.); }",fragmentShader:Mx(Z,`mix(${yt(Wr.phone)},${yt(Wr.view)},(uLeafView.x-${yt(Be.least)})/${yt(+(Be.keep-Be.least).toFixed(3))})`),depthTest:!1,depthWrite:!1,blending:T0}),k.material=L,$.vertexShader=kx,$.fragmentShader=`#define LEAF_NEAR
`+$.fragmentShader};let D=new De(v,z);D.name="crown view",D.visible=!1,D.castShadow=!1,D.renderOrder=e.renderOrder,e.add(D);let T=new K,W=new K(1e6,0,0),N=new K,B=new K,C=new Float32Array(c),I=new Uint32Array(c),A=new Uint32Array(66),H=new Je,F=new Se,O={mesh:D,paper:y,uniforms:E,on:!1,leaves:0,built:0,update:U};function G($){if(!L)return;let re=$.getRenderTarget(),Z=$.autoClear;$.getViewport(H),$.getSize(F),$.autoClear=!1;try{$.setRenderTarget(y),$.render(u,M),R=!0}finally{$.setRenderTarget(re),$.autoClear=Z}}function U($,re){e.worldToLocal(T.copy($.position));let[Z,J,ae]=Be.middle,te=Math.hypot(T.x-Z,T.y-J,T.z-ae),ne=Ex(te);if(O.on=!!L&&te<Be.far,E.uLeafEye.value.copy(T),E.uLeafView.value.set(ne.near,ne.from,ne.to),R||G(re),!O.on)return W.x=1e6,!1;$.getWorldDirection(N);let xe=$.projectionMatrix.elements,X=xe[5]+7*xe[0];if(T.distanceToSquared(W)<.06&&N.dot(B)>.9962&&X===O.lens)return O.leaves&&G(re),!0;W.copy(T),B.copy(N),O.lens=X,O.built++,$.updateMatrixWorld();let Y=$.matrixWorldInverse.elements,ee=[xe[0],xe[5]].map(oe=>{let ie=Math.min(Math.atan(1/oe)+.157,1.5);return[Math.cos(ie),Math.sin(ie)]}),Q=Math.max(te-6.5,0),ce=64/13,pe=0;A.fill(0);for(let oe=0;oe<c;oe++){let ie=f[oe*4],ke=f[oe*4+1],ye=f[oe*4+2],Ne=f[oe*4+3],Le=Math.hypot(ie-T.x,ke-T.y,ye-T.z);if(C[oe]=-1,Le>Ne+1.2){let ze=Math.abs(Y[0]*ie+Y[4]*ke+Y[8]*ye+Y[12]),Re=Math.abs(Y[1]*ie+Y[5]*ke+Y[9]*ye+Y[13]),Ue=-(Y[2]*ie+Y[6]*ke+Y[10]*ye+Y[14]);if(ze*ee[0][0]-Ue*ee[0][1]>Ne||Re*ee[1][0]-Ue*ee[1][1]>Ne)continue}let Ee=Math.min(63,Math.max(0,(Le-Q)*ce|0));C[oe]=Ee,A[Ee+1]++}for(let oe=0;oe<64;oe++)A[oe+1]+=A[oe];let ge=A[64];for(let oe=0;oe<c;oe++)C[oe]>=0&&(I[A[C[oe]]++]=oe);let me=S.array,j=Ea(20,Be.far-.5,te);O.leaves=0,m.fill(0),_.needsUpdate=!0;for(let oe=0;oe<ge;oe++)for(let ie=I[oe]*Sa,ke=Math.min(i,ie+Sa);ie<ke;ie++){let ye=d[ie*4+3];if(ye>ne.near+.03)continue;let Ne=d[ie*4]-T.x,Le=d[ie*4+1]-T.y,Ee=d[ie*4+2]-T.z,ze=Math.sqrt(Ne*Ne+Le*Le+Ee*Ee),Re=ne.near+(Be.least-ne.near)*Ea(ne.from,ne.to,ze-.3);if(ye>Re+.012)continue;let Ue=ze+(te-ze)*j,Ge=ye/Re,Xe=Ea(14,21,Ue)+Ea(18,30,Ue),Ut=Xe>Ge?Xe-1>Ge?3:2:ze<Be.round[0]+(Be.round[1]-Be.round[0])*Ge?0:1;if(Ut===3&&Ge>Dl&&j>.5)continue;let ct=bx[Ut],Wt=ie*t;for(let Vt=0;Vt<ct.length;Vt++)me[pe++]=Wt+ct[Vt];m[ql(ie)]=255,O.leaves++}return v.setDrawRange(0,pe),S.clearUpdateRanges(),S.addUpdateRange(0,pe),S.needsUpdate=!0,O.leaves&&G(re),!0}return O}var ym=`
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
`;var{sin:wm,cos:Vl,tan:Lx,abs:Tx,min:Gi,max:Rx}=Math,nt=(e,t,n)=>new K(e,t,n),Fr=.3176,Ui=[[.0149,.0735],[.1634,.0662],[.3711,.1197]].map(([e,t])=>({y:-.1575,z:e,w:t,t:.0605,l:1.0776})),bm=[{y:.673,z:-.39,w:.1425,t:.04},{y:.362,z:-.289,w:.1375,t:.039},{y:.106,z:-.208,w:.098,t:.0375}].map((e,t)=>({...e,l:1.063-.004*t})),sn={x:.8797,w:.065,t:.0665,z0:-.237,y:[-.296,.8125]},Tn={x:.858,w:.051,y:-.2602,t:.0423,z:[-.15,.47]},wt={x:.8925,w:.057,t:.0605,top:-.226,foot:-.839,z:[[-.0075,-.373],[.313,.373]],from:-.3},ln={x:.8945,w:.0355,y:-.6145,t:.0585,z:[-.135,.44]},Ax=90,Dx=_n;function _m(e=nt(1,1,1),t=!1,n=()=>wt.foot){let{piece:o,bolt:r,mesh:i}=Er(e,t,Ax),a=nt(1,0,0),s=nt(0,Vl(Fr),-wm(Fr));Ui.forEach((c,f)=>o(1+f,nt(-c.l+.004*f,c.y,c.z),nt(c.l-.003*f,c.y,c.z),nt(0,0,1),c.w,c.t,{r:.014,rows:26,dark:(l,m,_,v)=>{let S=v>.3?f<2:v<-.3?f>0:!1,y=(m+c.t)/(2*c.t);return(S?1-.72*Gi(1,y*1.8):1)*(m>0?.72:1)}})),bm.forEach((c,f)=>o(4+f,nt(-c.l,c.y,c.z),nt(c.l,c.y,c.z),s,c.w,c.t,{r:.014,rows:f?26:46,dark:(l,m,_,v)=>v<-.3&&f<2?.62:v>.3&&f>0?.8:1}));for(let c of[-1,1]){let f=Lx(Fr),l=m=>nt(c*sn.x,m,sn.z0-f*1.013*m);o(c>0?7:8,l(sn.y[0]),l(sn.y[1]),a,sn.w,sn.t,{rows:14,r:.013,dark:(m,_,v,S,y)=>((sn.y[0]+sn.y[1])/2+v*Vl(Fr)<-.1?.72:1)*(y<-.3||y>.3?1:.94)}),o(c>0?9:10,nt(c*Tn.x,Tn.y,Tn.z[0]),nt(c*Tn.x,Tn.y,Tn.z[1]),a,Tn.w,Tn.t,{rows:8,dark:()=>.62}),wt.z.forEach(([m,_],v)=>{let S=w=>nt(c*wt.x,w,m+_*(wt.from-w)),y=()=>{let w=wt.foot;for(let b=0;b<4;b++)w=Rx(wt.foot-.6,Gi(wt.foot,n(c*wt.x,m+_*(wt.from-w))-.05));return w},x=y(),h=S(wt.top).distanceTo(S(x))/2;o(11+v*2+(c>0?0:1),S(wt.top),S(x),a,wt.w,wt.t,{rows:8,r:.013,dark:(w,b,E)=>.66+.34*Gi(1,(E+h)/.1)})}),o(c>0?15:16,nt(c*ln.x,ln.y,ln.z[0]),nt(c*ln.x,ln.y,ln.z[1]),a,ln.w,ln.t,{rows:7,r:.01,caps:[0,0],dark:(m,_,v)=>.7+.3*Gi(1,(.2875-Tx(v)-.055)/.05)})}let d=0,g=nt(0,wm(Fr),Vl(Fr));for(let c of[-1,1]){for(let[f,l]of[[0,[0]],[1,[0]],[2,[-.048,.046]]])for(let m of l)r(nt(c*(.872+.006*Dx(d)),Ui[f].y+Ui[f].t-4e-4,Ui[f].z+m),nt(0,1,0),d++);bm.forEach((f,l)=>{for(let m of l<2?[-.055,.055]:[0])r(nt(c*sn.x,f.y,f.z).addScaledVector(s,m).addScaledVector(g,f.t-4e-4),g,d++)});for(let f of[-.288])for(let[l,m]of wt.z)r(nt(c*(wt.x+wt.w-4e-4),f,l+m*(wt.from-f)),nt(c,0,0),d++);for(let f of[-.119,.426])r(nt(c*(wt.x+wt.w-4e-4),ln.y,f),nt(c,0,0),d++)}let p=i();return p.computeBoundingSphere(),p.boundingBox=new Ze(nt(-1.081,-.841,-.567),nt(1.08,.839,.564)).applyMatrix4(new Te().makeScale(1/e.x,1/e.y,1/e.z)),p}var Sm=Mr+`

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
`;function Em(e,t,n,o,r){e.onBeforeCompile=i=>{Object.assign(i.uniforms,{uBenchSun:t,uBenchLive:r,uShMatrix:n.matrix,uShMap:n.map,uShNear:n.near,uShSize:n.size,uShOn:n.on,uShLite:n.lite}),i.vertexShader=`uniform mat4 uShMatrix; uniform vec3 uBenchSun; uniform float uBenchLive; attribute vec4 oak, oakHalf; varying vec3 vBenchNormal; varying vec4 vShCoord, vOak, vOakHalf;
`+i.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
      vBenchNormal=inverseTransformDirection(normalize(normalMatrix*normal),viewMatrix);
      vOak=oak; vOakHalf=oakHalf;
      vec3 benchWorld=(modelMatrix*vec4(position,1.)).xyz;

      float skim=1.-clamp(dot(vBenchNormal,normalize(mix(vec3(.840,.242,.485),uBenchSun,uBenchLive))),0.,1.);
      vShCoord=uShMatrix*vec4(benchWorld+vBenchNormal*mix(.015,.055,skim),1.);`),i.fragmentShader=`uniform vec3 uBenchSun; uniform float uBenchLive; varying vec3 vBenchNormal; varying vec4 vOak, vOakHalf;
`+Sm+o+i.fragmentShader.replace("#include <opaque_fragment>",`
      vec3 key=normalize(mix(vec3(.840,.242,.485),uBenchSun,uBenchLive));
      float facing=sceneFacing(vBenchNormal,key);
      shFaces=facing; float visibility=mix(1.,meadowShadow(),uBenchLive);
      float sunlight=facing*visibility;
      vec3 wood=benchOak(vOak,vOakHalf,vBenchNormal,smoothstep(.08,.78,sunlight));

      vec3 around=mix(vec3(.88,.96,.70),vec3(1.38,1.56,1.80),smoothstep(-.6,1.,vBenchNormal.y));
      outgoingLight=wood*mix(.60*around,vec3(1.48),pow(sunlight,1.12))*sceneShadowContrast(sunlight);
      outgoingLight=mix(outgoingLight,vec3(.46,.315,.175)*mix(.50,1.12,max(sunlight,.55*visibility)),.72*benchEdge(vOak,vOakHalf));
      #include <opaque_fragment>`)},e.customProgramCacheKey=()=>"bench-oak-laid"}var{abs:Qn,sin:Vi,cos:Mm,pow:km,max:Ir}=Math;function Lm(e){let t=0;for(let n=0;n<e.count;n++){if(Qn(e.getY(n))>.002)continue;let o=e.getX(n),r=e.getZ(n),i=Mt.x[o<0?0:1],a=Mt.z[r<0?0:1];Qn(o-i)>.17||Qn(r-a)>.13||(e.setX(n,i+(o<0?.082:-.082)),e.setZ(n,a+(r<0?.082:-.082)),t++)}return t&&(e.needsUpdate=!0),t}var Tm={reach:.215,drop:.046},Bx=(e,t)=>Ir(0,1+(e*.83+t*1.17)/Tm.reach);function Rm(e,t,n){let a=[],s=[];function d(l,m,_,v,S){let y=l*e*.5,x=m*n*.5,h=Qn(y),w=Qn(x),b=.082,E=Ir(0,h-e*.5+b),z=Ir(0,w-n*.5+b),u=1-b/Ir(b,Math.sqrt(E*E+z*z)),M=Math.exp(-10*(y-.034)*(y-.034)),k=km(Ir(0,m),6),L=(I,A)=>Ir(0,1-Qn(y-I)/A),R=k*(.023*L(-.49,.094)+.012*L(-.254,.042)+.027*L(.49,.061)+.009*L(.394,.092)),D=.0016*Vi(17*y+7*x)+.0012*Vi(4*y-22*x+.7),T=km(Qn(l),6),W=t*.5-v+D-.007*M-.003*k-R*S-Tm.drop*Bx(y-e*.5,x-n*.5)*(v<.1?1:0),N=.001*Mm(32*y+3*x)+.001*Vi(12*y+7*x),B=y-l*(_+E*u)-l*T*(.006+.003*Mm(14*x)+.001*Vi(19*x+W*74)),C=x-m*(_+z*u)-k*(.006+.01*M+N+R*S*.69);return a.push(B,W,C),a.length/3-1}for(let l=0;l<=16;l++)for(let m=0;m<=36;m++){let _=d(2*m/36-1,2*l/16-1,.034,0,0);!m||!l||(m===1&&l===1||m===36&&l===16?s.push(_-37-1,_-1,_,_-37-1,_,_-37):s.push(_-37-1,_-1,_-37,_-37,_-1,_))}let g=[];for(let l=0;l<36;l++)g.push(l);for(let l=0;l<16;l++)g.push(l*37+36);for(let l=36;l>0;l--)g.push(592+l);for(let l=16;l>0;l--)g.push(l*37);let p=g;for(let[l,m,_]of[[.012,.004,.42],[.003,.013,.94],[0,.029,.81],[-.003,.071,.17],[-.014,.153,0],[-.014,t,0]]){let v=g.map(S=>d(2*(S%37)/36-1,2*Math.floor(S/37)/16-1,l,m,_));for(let S=0;S<v.length;S++){let y=(S+1)%v.length;s.push(p[S],p[y],v[S],p[y],v[y],v[S])}p=v}let c=d(0,0,0,t,0);for(let l=0;l<p.length;l++)s.push(p[l],p[(l+1)%p.length],c);let f=new Ke;return f.setAttribute("position",new ft(a,3)),f.setIndex(s),f.computeVertexNormals(),f}var zm=e=>`vec3[${e.length}](${e.map(t=>`vec3(${t.map(n=>{let o=String(n);return/\./.test(o)?o:o+"."}).join(",")})`).join(",")})`,Hx=[[-.6,-.16,.34],[-.5,.16,.78],[-.22,-.19,.6],[-.15,.2,.98],[.17,-.17,.42],[.27,.19,.74],[.5,-.12,.92],[.6,.13,.5]],Nx=[[-.62,-.1,.62],[-.4,-.03,.22],[-.33,-.17,.48],[-.08,-.07,.8],[.16,-.16,.3],[.29,-.04,.56],[.5,-.13,.9],[.64,-.05,.34]];function Am(e){let t=e.onBeforeCompile,n=e.customProgramCacheKey.bind(e);e.map=null,e.vertexColors=!1,e.color.set(16777215),e.onBeforeCompile=o=>{t(o),o.vertexShader=`varying vec3 vStone;
`+o.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vStone=position;`),o.uniforms.uWoodTile=st,o.uniforms.uCleanDay=gr,o.uniforms.uNoSun=Et,o.fragmentShader=Tt+`varying vec3 vStone; uniform float uCleanDay, uNoSun;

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
        const vec3 TREAD[8]=${zm(Hx)}, FRONT[8]=${zm(Nx)};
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
      `)},e.customProgramCacheKey=()=>n()+"-limestone"}var Dm=`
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
}`;var Wx=`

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
}`,Ox=`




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
bool shutterAt(vec3 p){ return p.z< -7.7&&p.y>2.7&&p.y<4.112&&min(abs(abs(p.x-4.6655)-.857),abs(abs(p.x+1.6345)-.857))<.262; }`;function $i(e,t,n,o,r,i=null,a=!1){e.onBeforeCompile=s=>{Object.assign(s.uniforms,{uGardenSun:t,uGardenLive:r,uShMatrix:n.matrix,uShMap:n.map,uShNear:n.near,uShSize:n.size,uShOn:n.on,uShLite:n.lite}),a&&(s.uniforms.uTimber=gi(),s.uniforms.uWoodTile=st,s.uniforms.uLanternOn=br,s.vertexShader=`varying vec3 vPlank;
`+s.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vPlank=position;`),s.fragmentShader=`uniform mat4 modelMatrix;
`+_r+yi+Ox+Wx+Tt+Dm+hf+`varying vec3 vPlank;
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
        }`)),a&&(s.uniforms.uGardenBrush=Xo()),i&&(s.uniforms.uSillFlowerDetail={value:i},s.vertexShader=`varying vec2 vSillUv; varying float vSillHeight;
`+s.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
        vSillUv=uv; vSillHeight=position.y;`),s.fragmentShader=`uniform sampler2D uSillFlowerDetail; varying vec2 vSillUv; varying float vSillHeight;
`+s.fragmentShader),s.vertexShader=s.vertexShader.replace("#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )","#if 1"),s.vertexShader=`uniform mat4 uShMatrix; varying vec2 vGardenGround; varying vec3 vGardenNormal; varying vec4 vShCoord;
`+s.vertexShader.replace("#include <project_vertex>",`
      vGardenNormal=inverseTransformDirection(normalize(transformedNormal),viewMatrix);
      vec3 gardenWorld=(modelMatrix*vec4(transformed,1.)).xyz; vGardenGround=gardenWorld.xz;
      vShCoord=uShMatrix*vec4(gardenWorld+vGardenNormal*.025,1.);
      #include <project_vertex>`),s.fragmentShader=`uniform vec3 uGardenSun; uniform float uGardenLive; varying vec2 vGardenGround; varying vec3 vGardenNormal;
`+o+s.fragmentShader.replace("#include <opaque_fragment>",`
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
      #include <opaque_fragment>`)},e.customProgramCacheKey=()=>"garden-paint-v924-"+!!i+"-"+a}var{cos:Px,sin:ji,PI:Cx}=Math,Fx=1.09;function Bm(){let e=li({lod:!0}),t=[],n=new jt,o=new jt,r=wo(0,0,0),i=(f,l,m)=>n.set(f).lerp(o.set(l),m),a=[{vertex:0,near:0,far:0}],s=0,d=0;function g(f,l,m=1,_=0,v=0,S=0,y=0){let x=e.point(r.set(f.x+s,f.y-d,f.z),l,m);return t.push(Math.round(127*_),Math.round(127*v),S,Math.round(125*ji(y*19.3))),x}e.grid(3,24,(f,l)=>{g(wo(3.71+1.91*f,Fx+.007*ji(Cx*l)+.0035*ji(41*f+4*l)+.003*Px(29*l+23*f),-8.178+.332*l),i(4140828,5915949,Math.min(1,l*1.55)),.62+.17*ji(31*f+6*l),2*f-1,l,-85,0)},[3,3]);for(let[f,l]of[[ll,0],[5.838,.043]])a.push(e.mark()),s=f-ll,d=l,n1(e,g,i);let p=e.finish("The boxes under the windows");return p.geometry.setAttribute("floret",new q0(new Int8Array(t),4,!0)),Ix(p,a,e.mark()),p}function Ix(e,t,n){let o=e.geometry,r=o.attributes.position,i=wo(0,0,0),a=wo(0,0,0),{near:s,far:d}=e.userData.lod,g=new Te,p=new Ot;for(let m=0;m<t.length;m++){let _=t[m],v=(t[m+1]??n).vertex;_.box=new Ze;for(let S=_.vertex;S<v;S++)_.box.expandByPoint(i.fromBufferAttribute(r,S));_.box.expandByScalar(.1),_.wide=_.box.clone().expandByScalar(.15)}let c=!1,f=!1,l=null;e.onBeforeRender=(m,_,v)=>{if(o.drawRange.start||o.drawRange.count!==1/0||v.isArrayCamera||o.index!==s&&o.index!==d)return;a.setFromMatrixPosition(v.matrixWorld);let S=o.index===s?"near":"far";S==="near"&&t.every(E=>E.box.getCenter(i).applyMatrix4(e.matrixWorld).distanceToSquared(a)>36)&&(S="far",o.setIndex(d),f=!0),g.multiplyMatrices(v.projectionMatrix,v.matrixWorldInverse).multiply(e.matrixWorld),p.setFromProjectionMatrix(g);let y=0,x=t.length;l||=wi(new Te);let h=!e.userData.seenThrough?.()&&l.from(i.copy(a).applyMatrix4(g.copy(e.matrixWorld).invert())),w=E=>!p.intersectsBox(E.box)||h&&l.self.hides(E.wide);for(;y<x&&w(t[y]);)y++;for(;x>y+1&&w(t[x-1]);)x--;if(!y&&x===t.length)return;let b=(t[y]??n)[S];o.setDrawRange(b,(t[x]??n)[S]-b),c=!0},e.onAfterRender=()=>{f&&o.setIndex(s),c&&o.setDrawRange(0,1/0),f=c=!1}}function Hm(e){let t=e.onBeforeCompile,n=e.customProgramCacheKey.bind(e);e.onBeforeCompile=o=>{t(o),o.uniforms.uGardenBrush=Xo(),o.uniforms.uWoodTile=st,o.vertexShader=`attribute vec4 floret; varying vec4 vFloret;
`+o.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vFloret=floret;`),o.fragmentShader=mi+Tt+`varying vec4 vFloret;
`+o.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>

    diffuseColor.rgb=clamp(diffuseColor.rgb,0.,1.5);
    if(vFloret.z<-.1){
      if(vFloret.z>-.5){
        diffuseColor.rgb=woodPaint(diffuseColor.rgb,vFloret.xy,vFloret.w,0.,max(length(dFdx(vFloret.xy)),length(dFdy(vFloret.xy))));
      }else{
        vec4 wash=texture2D(uGardenBrush,vFloret.xy*vec2(2.056,1.29));
        diffuseColor.rgb*=.58+.91*wash.r+.51*wash.g+.41*wash.b;
      }
    }`)},e.customProgramCacheKey=()=>n()+"-window-box"}var Nm=eo.has("house");function Wm(e,t,n,o,r,i,a=!1){let s=d=>new t.Color(...d.map(g=>g/255)).convertSRGBToLinear();e.onBeforeCompile=d=>{Object.assign(d.uniforms,{uTrowelTile:pa.tile,uTrowelOn:pa.on,uStackTile:st,uNoSun:Et,uStackHour:yr,uChimneySun:n,uChimneyLive:i,uChimneyLit:{value:s(a?[103,106,98]:Nm?[152,120,92]:[169,155,128])},uChimneyShade:{value:s(a?[43,47,43]:Nm?[54,41,26]:[49,54,45])},uChimneyMedian:{value:s(a?[147,151,149]:[197,177,151])},uShMatrix:o.matrix,uShMap:o.map,uShNear:o.near,uShSize:o.size,uShOn:o.on,uShLite:o.lite}),d.vertexShader=`uniform mat4 uShMatrix; varying vec4 vShCoord; varying vec3 vChimneyNormal; varying vec3 vChimneyLocal;
`+d.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
   vec3 world=(modelMatrix*vec4(position,1.)).xyz;
   vChimneyLocal=position;
   vChimneyNormal=inverseTransformDirection(normalize(normalMatrix*normal),viewMatrix);
   vShCoord=uShMatrix*vec4(world+vChimneyNormal*.055,1.);`),d.fragmentShader=`uniform vec3 uChimneySun,uChimneyLit,uChimneyShade,uChimneyMedian; uniform float uChimneyLive,uNoSun,uStackHour; varying vec3 vChimneyNormal; varying vec3 vChimneyLocal;
`+Jo+(a?"":Xf)+r+d.fragmentShader.replace("#include <opaque_fragment>",`
   vec3 n=normalize(vChimneyNormal);
   vec3 key=normalize(mix(vec3(.840,.242,.485),uChimneySun,uChimneyLive));
   float facing=smoothstep(-.025,.72,dot(n,key))*(1.-.72*uNoSun);
   shFaces=facing; float visibility=mix(1.,meadowShadow(),uChimneyLive);
   vec3 pigment=mix(vec3(1.),clamp(diffuseColor.rgb/uChimneyMedian,vec3(.48),vec3(1.48)),${a?".94":".22"});
   outgoingLight=mix(mix(uChimneyShade,uChimneyLit,.09),uChimneyLit,facing*visibility)*pigment*sceneShadowContrast(facing*visibility);

   outgoingLight*=mix(vec3(1.),mix(vec3(1.75,2.0,2.65)*(.90+.16*n.y),vec3(.80,.84,.98),smoothstep(0.,.08,min(uStackHour,1.-uStackHour))),smoothstep(.25,.8,dot(n.xz,vec2(-.765,-.644)))*(1.-facing*visibility)*uChimneyLive);
   ${a?"":pu+`
   outgoingLight*=stackLime(vChimneyLocal,n,key,facing*visibility,1./gl_FragCoord.w);
   outgoingLight*=mix(vec3(1.),vec3(1.70,1.95,2.45),(1.-facing*visibility)*uChimneyLive*(1.-smoothstep(0.,.08,min(uStackHour,1.-uStackHour))));      // (by day: lime in the shade and not brown wood)`}
   #include <opaque_fragment>`)},e.customProgramCacheKey=()=>"laid-chimney-"+a}var Om=`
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
`;var Pm=`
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
`;var Ki=4,Xi=[128,64],qx=.68,{min:Ma,max:$l}=Math;function Gx(){let[e,t]=Xi,n=e*Ki,o=new Uint8Array(n*t*2),r=977,i=()=>(r=Math.imul(r,1664525)+1013904223>>>0)/4294967296;for(let a=0;a<Ki;a++){let s=new Float32Array(e*t),d=new Float32Array(e*t),g=26,p=Array.from({length:g},(c,f)=>{let l=(f+.5)/g-.5;return{order:i(),x:.5+.54*l+.05*(i()-.5),h:(1-1.5*l*l)*(.48+.47*i()),lean:.32*l+.14*(i()-.5),w:.01+.007*i(),g:i()}}).sort((c,f)=>c.order-f.order);for(let c of p)for(let f=0;f<t;f++){let l=(f+.5)/t,m=l/c.h;if(m>=1)break;let _=(c.x+c.lean*m*m)*e,v=c.w*e*(1-m**2.2)*(.7+.3*Ma(1,m*4)),S=Ma(1,$l(0,(.06+.84*m)*(.72+.5*c.g)*(.35+.65*c.h/.9)));for(let y=$l(0,Math.floor(_-v-1));y<=Ma(e-1,Math.ceil(_+v+1));y++){let x=Ma(1,$l(0,v+.5-Math.abs(y+.5-_)))*Ma(1,.15+5*m),h=f*e+y;s[h]=s[h]*(1-x)+S*x,d[h]+=(1-d[h])*x}}for(let c=0;c<t;c++)for(let f=0;f<e;f++){let l=(c*n+a*e+f)*2;o[l]=Math.round(255*s[c*e+f]),o[l+1]=Math.round(255*d[c*e+f])}}return o}var jl=null;function Im(){if(jl)return jl;let e=new yo(Gx(),Xi[0]*Ki,Xi[1],P0,Bo);return e.wrapS=e.wrapT=ti,e.magFilter=$t,e.minFilter=vr,e.generateMipmaps=!0,e.needsUpdate=!0,e.name="sward",jl={value:e}}var Kl=.37,Cm=.145,Fm=.56,Xl=2,qm=`
uniform sampler2D uSward;
vec2 swardBend(vec2 a){ return .36*abs(fract(a.yx*vec2(.71,.83)+vec2(.2,.7))-.5); }

vec3 sward(vec2 p,vec3 n,vec3 eye,float crest){
  vec2 dx=dFdx(p),dy=dFdy(p); float px=length(abs(dx)+abs(dy)),come=smoothstep(.005,.016,px)*(1.-smoothstep(.24,.62,px));
  if(come<.01)return vec3(1.);
  float far=max(length(eye.xz),.01); vec2 to=eye.xz/far, side=vec2(-to.y,to.x);
  float rate=max(eye.y/far+dot(n.xz,to)/max(n.y,.3),.035), reach=min(${Cm.toFixed(3)}/rate,${(Kl*Xl).toFixed(3)});

  vec2 q=mat2(.891,.454,-.454,.891)*p, tq=mat2(.891,.454,-.454,.891)*to, sq=vec2(-tq.y,tq.x);
  float lod=max(0.,log2(length(vec2(dot(dx,side),dot(dy,side)))*${(Xi[0]/Fm).toFixed(1)})+.2), lit=0.,left=1.,sway=2.4*crest,over=smoothstep(.10,.32,rate),tone=.28-.24*over;
  for(int k=${Xl-1};k>=0;k--){
    vec2 a=q+tq*((float(k)+.5)*${(1/Xl).toFixed(4)}*reach),c=floor((a+swardBend(a))*${(1/Kl).toFixed(5)});
    vec3 h=fract(sin(dot(c,vec2(12.71,31.17)))*vec3(43758.55,22578.15,19642.35));
    vec2 v=(c+.5+(h.xy-.5)*.80)*${Kl.toFixed(3)}; v-=swardBend(v)+q; float up=dot(v,tq)*rate, size=.70+.55*h.z, y=up/(${Cm.toFixed(3)}*size), x=(dot(v,sq)+.020*y*y*sway)/(${Fm.toFixed(3)}*size);
    if(up<=0.||y>=1.||abs(x)>=.5)continue;
    vec2 s=textureLod(uSward,vec2((floor(h.x*3.99)+.5+(h.y>.5?x:-x)*.97)*${(1/Ki).toFixed(4)},y),min(lod,5.)).rg*smoothstep(1.,.8,y);
    lit+=left*(s.y*.54+.80*s.x)*(1.+tone*(h.y-.5)); left*=1.-s.y; if(left<.03)break;
  }
  float v=mix((lit+left*.54)*${(1/qx).toFixed(4)},1.,.66*over);
  return mix(vec3(1.),v*mix(vec3(.93,1.,1.12),vec3(1.05,1.01,.92),smoothstep(.72,1.35,v))*(1.+crest*vec3(.40,.34,.19)),come);
}
`,Gm=`
uniform vec3 uGustDir; uniform float uWindMean; varying float vCrest;
float meadowCrest(vec2 at){
  float along=dot(at,uGustDir.xy),over=dot(at,vec2(-uGustDir.y,uGustDir.x)),run=along-uGustDir.z;
  float crest=.5+.5*sin(.400*run+1.35*sin(.19*over+.6*sin(.05*run))+.8*sin(.083*over-.021*uGustDir.z+1.7));
  return crest*crest*(1.5-.5*crest)*smoothstep(.3,1.2,uWindMean);
}
`;var Zt={half:55,near:200,far:700},Um={tan:.012,max:.5},Yi=e=>e.toFixed(4),Vm=.85,ka="vec2 shadeWander(vec2 p){return .30*vec2(sin(p.x*1.7+1.9*sin(p.y*.83)),sin(p.y*1.9+1.7*sin(p.x*.71+2.)));}",$m=`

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
// The same of a wider disc, so wide of the map to either side of a place in it (the lake's shade, water.js): asked at its four corners, each of which answers for ${Vm.toFixed(2)} m round it. Its

float sceneSureWide(vec3 c,vec2 at,float wide){
 vec2 o=vec2(max(0.,wide-${(Vm/(2*Zt.half)).toFixed(7)}));bool light=c.z<.99,shade=true;
 for(int i=0;i<4;i++){vec3 cell=sceneCell(at+o);light=light&&cell.z>0.;shade=shade&&c.z-.0038>cell.y;if(o.x==0.||!light&&!shade)break;o=i==1?vec2(o.x,-o.y):-o;}
 return light?1.:shade?0.:-1.;
}
float scenePcf(vec3 c,vec2 slope,float k){float sure=sceneSure(c,slope);return sure<0.?sceneFilter(c,slope,k):sure;}
#ifdef LOOK_SOFT




float sceneSoft(vec3 c,vec2 slope){
 float sure=sceneSure(c,slope);if(sure>=0.)return sure;
 float shK=4096./uShSize.x,texM=${Yi(2*Zt.half)}/uShSize.x,rFar=${Yi(Um.max)}/texM;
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


  float w=mix(dmin,dz/n,.25)*${Yi(Zt.far-Zt.near)}*${Yi(Um.tan)}/texM;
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
`,It=Sn+mi+`
uniform sampler2D uShMap, uShNear;
uniform vec2 uShSize;
uniform float uShOn;
uniform float uShLite;
varying vec4 vShCoord;
${$m}vec3 sceneShadeTint(float lit){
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
`,Ux=`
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
`,Vx=`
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
`,Rn=`
#ifdef SHADE_AT_POINTS
${Sn}
uniform sampler2D uShMap, uShNear; uniform vec2 uShSize; uniform float uShOn, uShLite; varying float vShade;
${$m}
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
`;function Eo(e,t,n,o,{wind:r=!1,turf:i=!1,glass:a=!1,roof:s=!1,bark:d=!1,soft:g=!1,stiff:p=!1,skim:c=!1,trim:f=!1,returns:l=!1,leafy:m=!1,low:_=!1,houseCentre:v=null,bank:S=null,ground:y=null,sward:x=!1,breeze:h=null}={}){x&&=!!(i&&y&&S&&h);let w=!!e.userData.glints,b=e.onBeforeCompile,E=e.customProgramCacheKey.bind(e);e.onBeforeCompile=z=>{b(z),(i||d||f)&&(z.uniforms.uGardenBrush=Xo()),s&&(z.uniforms.uLimeTile=wr.lime),s&&(z.uniforms.uWoodTile=st),z.vertexShader=z.vertexShader.replace("#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )","#if 1"),s&&(z.uniforms.uCleanDay=gr),Object.assign(z.uniforms,{uSceneSun:t,uSceneLive:o,uShMatrix:n.matrix,uShMap:n.map,uShNear:n.near,uShSize:n.size,uShOn:n.on,uShLite:n.lite}),f&&(z.uniforms.uHouseCentre={value:v},z.uniforms.uTimber=gi()),i&&y&&Object.assign(z.uniforms,y.uniforms),x&&(z.uniforms.uSward=Im(),z.uniforms.uGustDir=h.gust,z.uniforms.uWindMean=h.spd),i&&y&&S&&Object.assign(z.uniforms,{uSea:S.level,uBankTime:S.time,uBankLight:Gf});let u=c&&S;u&&Object.assign(z.uniforms,{uSkimSea:S.level,uSkimTime:S.time});let M=i&&y&&!r;z.vertexShader=(x?Gm:"")+(M?`uniform vec4 uHomeFrame; uniform vec2 uHomeHalf, uTreeFoot;
`+ka+`
`:"")+`varying vec2 vSceneGround; varying vec3 vSceneNormal; varying vec3 vSceneWorld;
`+(s?`varying vec3 vRoofLocal, vSlopeNormal;
`:"")+(r?"":`uniform mat4 uShMatrix; varying vec4 vShCoord;
`)+z.vertexShader.replace("#include <project_vertex>",`${s?"vRoofLocal=position; vSlopeNormal=inverseTransformDirection(normalize(normalMatrix*vec3(0.,1.,position.z>-3.52?.886:-.886)),viewMatrix);":""}
   vSceneWorld=(modelMatrix*vec4(transformed,1.)).xyz;
   vSceneGround=vSceneWorld.xz;${x?" vCrest=meadowCrest(vSceneGround);":""}
   vSceneNormal=inverseTransformDirection(normalize(transformedNormal),viewMatrix);
   ${r?"":`vShCoord=uShMatrix*vec4((modelMatrix*vec4(transformed,1.)).xyz+vSceneNormal*${s?".012":c?"mix(.025,.062,1.-clamp(dot(vSceneNormal,uSceneSun),0.,1.))":".025"}${p?"+uSceneSun*.9":""},1.);`}
   ${M?`{
     vec2 d=vSceneGround-uHomeFrame.xy, out_=max(abs(vec2(dot(d,uHomeFrame.zw),dot(d,vec2(-uHomeFrame.w,uHomeFrame.z))))-uHomeHalf,0.);
     vec2 w=shadeWander(vSceneGround)*smoothstep(.9,2.4,length(out_))*smoothstep(1.,3.,distance(vSceneGround,uTreeFoot));
     vShCoord+=uShMatrix*vec4(w.x,0.,w.y,0.); }`:""}
   #include <project_vertex>`),(p||c)&&(z.vertexShader=`uniform vec3 uSceneSun;
`+z.vertexShader),d&&(z.vertexShader=`varying vec3 vWoodRest;
`+z.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
#ifndef WOOD_REST
#define WOOD_REST position
#endif
 vWoodRest=WOOD_REST;`),z.fragmentShader=`varying vec3 vWoodRest;
`+Ux+Vx+wu+bu+_u+yu+z.fragmentShader,z.fragmentShader=z.fragmentShader.replace("#include <colorspace_fragment>",`#include <colorspace_fragment>
 gl_FragColor.a*=1.-barkShine;`),z.uniforms.uBarkTile=kn.tile,z.uniforms.uBarkOn=kn.on,z.uniforms.uBarkDusk=kn.dusk,z.uniforms.uBarkDay=kn.day,z.uniforms.uBarkHour=kn.hour);let k=i&&y?`uniform mat4 uShMatrix;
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
`:"",R=`
   ${i&&y?`


   if(cameraPosition.y<0.&&!gl_FrontFacing&&vSceneWorld.y>.9&&distance(cameraPosition,vSceneWorld)<32.){ gl_FragColor=linearToOutputTexel(vec4(outgoingLight*.55,diffuseColor.a)); return; }`:""}
   vec3 sceneKey=normalize(mix(vec3(.840,.242,.485),uSceneSun,uSceneLive));
   ${d?`{ vec3 skin=normalize(vSceneNormal),look=normalize(vSceneWorld-cameraPosition); if(dot(skin,look)>0.)skin=-skin;
     shFaces=max(sceneFacing(vSceneNormal,sceneKey),smoothstep(-.42,.12,dot(skin,sceneKey))*max(0.,dot(look,sceneKey))); }`:""}
   ${i||d||m||w?"":`shFaces=${s?"max(sceneFacing(vSlopeNormal,sceneKey),sceneFacing(vSceneNormal,sceneKey))":"sceneFacing(vSceneNormal,sceneKey)"};`}
   ${s?"shNear=1.;":""}
   float sceneVisibility=mix(1.,${i&&y?"apronShadow(vSceneGround)":c?"timberShadow()":d||p?"meadowShadowFast()":"meadowShadow()"},uSceneLive);
   ${i?"outgoingLight=sceneMeadowPigment(outgoingLight,vSceneGround);":""}
   ${x?"outgoingLight*=sward(vSceneGround,normalize(vSceneNormal),cameraPosition-vSceneWorld,vCrest);":""}
   ${i&&y?"earthEye=cameraPosition-vSceneWorld;earthHigh=vSceneWorld.y;strawFine=smoothstep(.16,.60,length(fwidth(vSceneGround)));earthSun=mix(1.,sceneVisibility,uSceneLive);outgoingLight=gardenContact(wallFoot(groundDirt(turfDepth(groundPaint(outgoingLight,vSceneGround),vSceneGround,dot(footTraffic(vSceneGround),vec2(.69,.31)),length(fwidth(vSceneGround))),vSceneGround,length(fwidth(vSceneGround))),vSceneGround,length(fwidth(vSceneGround))),vSceneGround);":""}
   ${i&&y?"outgoingLight=campDusk(vSceneGround,sodDusk(vSceneGround,outgoingLight));":""}
   ${i&&y&&S?"outgoingLight=paintBank(outgoingLight,vSceneWorld,length(fwidth(vSceneGround)));":""}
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
      outgoingLight+=rim*(1.-eve)*(.30+1.2*splitBark.g)*vec3(.74,.37,.10); outgoingLight=mix(outgoingLight,barkEdge,barkShine); }`:g?"outgoingLight=mix(outgoingLight,washingLight(outgoingLight,vSceneNormal,vSceneWorld-cameraPosition,sceneKey,sceneVisibility),uSceneLive);":m?`{
      float up=sceneFacing(vSceneNormal,sceneKey);${_?" up=mix(sceneFacing(vec3(0.,1.,0.),sceneKey),up,mix(.25,1.,sceneVisibility));":""}
      vec3 sunlit=sceneSurfaceLight(up,1.)*sceneShadeTint(up);
      vec3 sunk=sceneTurfLight(sceneVisibility)*sceneTurfTint(sceneVisibility)/(sceneTurfLight(1.)*sceneTurfTint(1.));

      float against=max(0.,dot(normalize(vSceneWorld-cameraPosition),sceneKey));
      float through=against*against*against*sceneVisibility;
      outgoingLight*=mix(vec3(1.),sunlit*mix(vec3(1.),sunk,.86)*(1.+through*vec3(.46,.42,.22))${_?"*mix(vec3(1.08,.99,.93),vec3(1.),sceneVisibility)":""},uSceneLive); }`:`outgoingLight *= mix(1.,${i?"sceneTurfLight(sceneVisibility)":"sceneSurfaceLight(sceneFacing(vSceneNormal,sceneKey),sceneVisibility)"},uSceneLive);
      outgoingLight *= mix(vec3(1.),${i?"sceneTurfTint(sceneVisibility)":"sceneShadeTint(sceneFacing(vSceneNormal,sceneKey)*sceneVisibility)"},uSceneLive);
      ${i&&y?"outgoingLight*=mix(vec3(1.),vec3(1.24,.965,.78),earthLaid*(1.-earthSun));      // (V781: earth in shade goes umber; by the grass's own cool tint it was wet cement)":""}`}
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
    ${eo.has("house")?mu:""}

    ${du}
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
   ${u?"outgoingLight=waterLight(outgoingLight,vSceneWorld,normalize(vSceneNormal),sceneKey,smoothstep(-17.2,-18.6,vSceneWorld.z));":""}
  `,D=a?"vec2 q = vGlassUv;":"#include <opaque_fragment>";z.fragmentShader=(x?`#define TURF_THIN 1.
varying float vCrest;
`:"")+"uniform vec3 uSceneSun; uniform float uSceneLive; varying vec2 vSceneGround; varying vec3 vSceneNormal; varying vec3 vSceneWorld;"+(f?yi+" uniform vec3 uHouseCentre;":"")+(s?" varying vec3 vRoofLocal, vSlopeNormal; uniform float uCleanDay;"+_i+Jo+di+Mf+Tt:"")+(l&&!s?Jo:"")+`
`+It+(i&&y?Zo+Pm:"")+(i&&y&&S?Uf:"")+(x?qm:"")+(u?Om:"")+k+L+z.fragmentShader.replace(D,R+D)},e.customProgramCacheKey=()=>E()+"-scene-light-v713b-"+(s?"hw-":"")+(p?"stiff-":"")+(c?"skim-":"")+(m?"leafy-":"")+(_?"low-":"")+(w?"glints-":"")+(x?"sward-":"")+(l?"returns-":"")+[r,i,a,s,d,g,f,!!y,!!(i&&y&&S)].join("-"),e.needsUpdate=!0}function jm(e,t=""){return/home|tree|bench|clothes/.test(e)||/^WEB_HM_(home|bench|clothes|shore)_/.test(t)||/^WEB_Illustrated(Bark|Leaf)/.test(t)||/^WEB_petal_/.test(t)}var Zi=`float sceneTurfHill(vec2 q){ return .5+.5*sin(2.3*q.x+1.7*sin(1.1*q.y+.6*q.x))*sin(2.6*q.y-1.4*sin(.9*q.x-.7*q.y)); }
`,Km=It.slice(It.indexOf("vec3 sceneTurfTint("),It.indexOf("float sceneFacing("));var Xm=`


float sideDabs(vec2 p, float px) {
  vec2 at = (p - vec2(5.35, 1.95)) / vec2(1.75, 1.70); at = vec2(at.x + .30 * at.y, at.y); float heap = exp(-dot(at, at));
  float way = .5 * (hwNoise(p * .9 + vec2(0., 4.)) - .5), cloud = .62 * hwNoise(vec2(p.x * .62 + way, p.y * .95 - way)) + .38 * hwNoise(vec2(p.x * 1.7 + 9., p.y * 2.3 + way));
  return (.032 + .37 * heap) * (.35 + 1.3 * cloud) * smoothstep(.10, .45, p.y);
}
`;var $x=eo.has("house"),Ym={front:4.24,rear:4.28};function Zm(e,t,n,o,r,i,a){let s=g=>new t.Color(...g.map(p=>p/255)).convertSRGBToLinear(),d={uPlasterCenter:{value:new t.Vector3(...n.center)},uPlasterLit:{value:s(n.lit_srgb)},uFrontLit:{value:s(n.front_lit_srgb||n.lit_srgb)},uPlasterShade:{value:s(n.shade_srgb)},uRearShade:{value:s(n.rear_shade_srgb)},uPlasterMedian:{value:s(n.source_median_srgb)},uWearBounds:{value:new t.Vector4(...n.weathered_corners)},uSideTextureStrength:{value:n.side_texture_strength??.22},uGablePaint:{value:e.name.startsWith("WEB_HM_home_plaster_38")?1:0},uGableMedian:{value:s([127,128,110])},uPlasterSun:o,uPlasterLive:a,uWallSun:bn,uNoSun:Et,uLanternOn:br,uCleanDay:gr,uLimeTile:wr.lime,uWallTile:st,uShMatrix:r.matrix,uShMap:r.map,uShNear:r.near,uShSize:r.size,uShOn:r.on,uShLite:r.lite,uHwOpen:Pt.rect,uHwOpenSpan:Pt.span,uHwOpenNo:Pt.no,uHwOpenKind:Pt.kind};da.sun=o,da.live=a,e.onBeforeCompile=g=>{Object.assign(g.uniforms,d),g.vertexShader=`uniform mat4 uShMatrix; uniform vec4 uWearBounds; varying float vQuietSide; uniform vec3 uPlasterCenter; varying vec4 vShCoord;
      varying vec3 vPlasterWorld; varying vec3 vPlasterNormal; varying vec3 vPlasterLocal; varying float vWallAxis;
`+g.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
      vPlasterWorld=(modelMatrix*vec4(position,1.0)).xyz;
      vPlasterLocal=vec3(position.x,-position.z,position.y);





      vWallAxis=abs(normal.x)>abs(normal.z) ? 1. : 0.;
      vQuietSide=(abs(normal.x)>.75 && position.x<uWearBounds.x+.10) ? 1. : 0.;
      vec3 wallNormal=abs(normal.x)>abs(normal.z) ? vec3(sign(normal.x),0.,0.) : vec3(0.,0.,sign(normal.z));
      if(abs(normal.y)>.9) wallNormal=vec3(0.,sign(normal.y),0.);
      vPlasterNormal=inverseTransformDirection(normalize(normalMatrix*wallNormal),viewMatrix);
      vec3 radial=vec3(vPlasterWorld.x-uPlasterCenter.x,0.,vPlasterWorld.z-uPlasterCenter.z);
      if(dot(vPlasterNormal,radial)<0.)vPlasterNormal=-vPlasterNormal;
      vShCoord=uShMatrix*vec4(vPlasterWorld,1.0);   // (the house's bend is added after this, web/src/main.js)`),g.fragmentShader=g.fragmentShader.replace("#include <map_fragment>",`
      #ifdef USE_MAP


      vec4 paint=plasterPaint(map,vMapUv); float run=max(uGablePaint,step(.5,vWallAxis));
      if(run>0.) paint.rgb=mix(paint.rgb,mix(softPic(map,vMapUv,6.+2.5*uGablePaint).rgb,paint.rgb,.20),run);
      diffuseColor*=paint;
      #endif`),g.fragmentShader=`
      vec4 plasterPaint(sampler2D pigmentMap,vec2 uv){


        return texture2D(pigmentMap,uv);
      }
      uniform mat4 uShMatrix; vec4 plasterSh;
      uniform vec3 uPlasterCenter,uFrontLit,uPlasterLit,uPlasterShade,uRearShade,uPlasterMedian,uPlasterSun;
      uniform float uPlasterLive,uSideTextureStrength,uGablePaint,uWallSun; uniform vec3 uGableMedian; uniform float uNoSun,uCleanDay; varying float vQuietSide; uniform vec4 uWearBounds; varying vec3 vPlasterWorld,vPlasterNormal,vPlasterLocal; varying float vWallAxis;
`+_i+di+Jo+fu+_r+Xm+Tf+yl+i.replaceAll("vShCoord.xyz/vShCoord.w","plasterSh.xyz/plasterSh.w")+g.fragmentShader.replace("#include <opaque_fragment>",`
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
      ${uu}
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
      ${$x?`{




        float zb=vPlasterLocal.z, fw=max(.007,fwidth(zb));
        float eaveEdge=mix(mix(${Ym.rear},${Ym.front},front),4.16,smoothstep(.055,.14,fw));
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
      #include <opaque_fragment>`)},e.customProgramCacheKey=()=>"limewash-relief"}var jx={z:.958,top:4.55},Kx={z:.99,top:4.538};function Qm({v:e,tri:t,grain:n}){let o=bo[0],r=(o.x[0]+o.x[1])/2,i=9794382,a=7096885,s=(f,l,m,_,v)=>{t(f,l,m,v),t(f,m,_,v)};function d(f,l,m,_,v,S,y,x,h,w,b=!1){let E=M=>[[-1,-1],[1,-1],[1,1],[-1,1]].map(([k,L])=>{let R=k*v/2,D=L*S/2,T=f(l+R,m+D,_+M);return T.uv=b?[D+m,R+l+M,.8]:[R+l,D+m+M,.8],T}),z=E(0),u=E(y);n(M=>M.uv),s(...u,x),s(...z.slice().reverse(),h);for(let M=0;M<4;M++){let k=(M+1)%4;s(z[M],z[k],u[k],u[M],M===2?w:h)}n(null)}function g(f,l){let m=-6.91+.558*l,_=4.218,v=.683*l,S=(z,u=0)=>{let M=.043-u;return[f(m-M,_+u,z),f(m+M,_+u,z),f(m+M,_+.144,z),f(m-M,_+.144,z)]},y=S(.01),x=S(.244),h=S(.25,.005);for(let z of[0,1,3]){let u=(z+1)%4;n(M=>[M.z+v,(z?M.y:M.x)+.59*v,.8]),s(y[z],y[u],x[u],x[z],a),s(x[z],x[u],h[u],h[z],i)}let w=.33*Math.sin(l*2.64);n(z=>{let u=z.x-r-m,M=u/.038+w;return[v+1.6*u,.37*v+.87*(z.y-_)-.016*M*M,.9]});let b=h[0],E=h[3];for(let z=1;z<=4;z++){let u=h[0].clone().lerp(h[1],z/4),M=h[3].clone().lerp(h[2],z/4);s(b,u,M,E,i),b=u,E=M}n(null)}function p(){let f=(l,m,_)=>e(r+l,m,o.hinge[1]+_);for(let l=0;l<23;l++)g(f,l);c(e,jx)}function c(f,{z:l,top:m}){let _=-5.355,v=0;for(;_<8.285;){let S=Math.min(.36+.13*(.5+.5*Math.sin(v*2.39)),8.285-_),y=m+.006*Math.sin(v*1.73),x=.004*Math.sin(v*3.1+.6);d(f,_+S/2,(y+m-.08)/2,l-.03+x,S+.001,y-m+.08,.03,[10324588,10982517,9732452][v%3],8219731,11574396),_+=S,v++}d(f,1.465,m-.041,l-.1,13.2,.16,.012,3023128,3023128,3023128)}return{porch:p,rear:()=>c((f,l,m)=>e(2.93-f,l,-7.025-m),Kx)}}function Jm(e){for(let t=0;t<e.count;t++){let n=e.getZ(t),o=e.getY(t),r=Math.min(5.36-.8167*n,11.108+.8167*n)-.085;o>r&&o>4.3&&e.setY(t,r)}}var cn={y:[4.25,4.48],z:[-8.11,-7.76],x:[-4.89,7.82]},qr={v:.508,height:.056,run:.42};function ed(e){let{position:t,uv:n}=e.attributes,o=e.index,r=new Set,i=new Set;for(let s=0;s<o.count;s+=3){let d=[o.getX(s),o.getX(s+1),o.getX(s+2)],g=d.every(p=>(t.getX(p)<-4.95||t.getX(p)>7.87)&&t.getY(p)>4.3&&n.getY(p)>.74&&n.getY(p)<.775);d.forEach(p=>(g?r:i).add(p))}let a=0;for(let s of r)if(!i.has(s)){let d=t.getX(s),g=t.getY(s),p=t.getZ(s),c=g+.8167*Math.abs(p+3.5125)-8.057,f=Math.min(1,Math.max(0,d<0?-4.98-d:d-7.91)/.4);n.setXY(s,p*qr.run,qr.v+qr.height*Math.min(1,Math.max(0,f>.9?.5+c*3.2:f*.5))),a++}return{count:a,shared:r.size-a}}function td(e){let{position:t,uv:n}=e.attributes,o=e.index,r=f=>{let l=t.getX(f),m=t.getY(f),_=t.getZ(f);return(l<cn.x[0]||l>cn.x[1])&&m>cn.y[0]&&m<cn.y[1]&&_>cn.z[0]&&_<cn.z[1]},i=f=>t.getX(f)>7.89&&t.getY(f)>.004&&t.getY(f)<.09&&t.getZ(f)>-5.85&&t.getZ(f)<-4.57,a=f=>t.getX(f)>7.88&&t.getX(f)<7.915&&t.getZ(f)>.705&&t.getZ(f)<.74&&t.getY(f)>3.9&&t.getY(f)<4.74,s=new Set,d=new Set,g=0,p=0;for(let f=0;f<o.count;f+=3){let l=[o.getX(f),o.getX(f+1),o.getX(f+2)];if(l.every(i)){for(let _=1;_<3;_++)o.setX(f+_,l[0]);g++}if(l.every(a)){for(let _=1;_<3;_++)o.setX(f+_,l[0]);p++}let m=l.every(r)?s:d;l.forEach(_=>m.add(_))}let c=0;for(let f of s)if(!d.has(f)){let l=t.getX(f),m=t.getY(f),_=t.getZ(f);n.setXY(f,(l+_)*qr.run,qr.v+qr.height*(m-cn.y[0])/(cn.y[1]-cn.y[0])),c++}return{count:c,shared:s.size-c,planks:g,ribbons:p}}function od(e,t,n,o=[],r=!1){let i=(y,x,h)=>new e.Vector3(y,x,h),a=[],s=[],d=[],g=null;function p(y,x,h,w){let b=new e.Color(w);for(let E of[y,x,h])a.push(E.x,E.y,E.z),s.push(b.r,b.g,b.b),g?d.push(...g(E)):d.push(0,0,0)}function c(y,x,h,w){let b=x.clone().sub(y).normalize(),E=b.clone().cross(Math.abs(b.z)<.9?i(0,0,1):i(0,1,0)).normalize(),z=b.clone().cross(E),u=M=>E.clone().multiplyScalar(h*Math.cos(M*Math.PI/3)).addScaledVector(z,h*Math.sin(M*Math.PI/3));for(let M=0;M<6;M++){let k=u(M),L=u(M+1),R=y.clone().add(k),D=x.clone().add(k),T=y.clone().add(L),W=x.clone().add(L);p(R,T,D,w),p(T,W,D,w),p(x,D,W,w)}}function f(y){let x=new e.BufferGeometry;x.setAttribute("position",new e.Float32BufferAttribute(a,3)),x.setAttribute("color",new e.Float32BufferAttribute(s,3)),x.computeVertexNormals(),x.computeBoundingBox(),x.computeBoundingSphere();let h=new e.MeshBasicMaterial({vertexColors:!0,side:e.DoubleSide});x.setAttribute("mill",new e.Float32BufferAttribute(d,3)),h.customProgramCacheKey=()=>"painted-sills",h.onBeforeCompile=b=>{b.uniforms.uWoodTile=st,b.vertexShader=`attribute vec3 mill; varying vec3 vMill;
`+b.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vMill=vec3(mill.xy,mill.z*mix(.12,1.,smoothstep(-.8,-.3,normal.y)));      // (hardly any brush on an underside: its pale coat was a smear in the deepest shade)`),b.fragmentShader=Tt+`varying vec3 vMill;
`+b.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>

        float pxMill=max(length(dFdx(vMill)),length(dFdy(vMill))); vec3 oldWood=woodPaint(diffuseColor.rgb*vec3(1.55,1.46,1.26),vMill.xy,0.,.30,pxMill);
        vec3 worn=oldWood*vec3(.70,.60,.50); float mid=max(dot(diffuseColor.rgb,vec3(.62,.60,.22)),.004); worn*=clamp(pow(max(dot(worn,vec3(.36,.52,.12)),.0005)/mid,.75)*1.12,.22,1.45);
        oldWood=mix(worn,oldWood,smoothstep(.010,.045,pxMill));
        diffuseColor.rgb=mix(diffuseColor.rgb,oldWood,vMill.z);`)},t(h),Rr(h);let w=new e.Mesh(x,h);return w.name=y,w.userData.doorHardware=!1,w.userData.houseWarp=!0,w.userData.keepPainted=!0,w.receiveShadow=!0,n.add(w),w}let l=y=>{let x=y.geometry.boundingBox;return x.max.x-x.min.x<x.max.z-x.min.z?"gable":x.min.z>-3.52?"front":"rear"},m=0;function _(y,x,h,{door:w,pair:b,wall:E,underEave:z,sunk:u=0}){let M=x/2,k=h/2,L=w?.092:.066,R=[4601385,11045210,7760717,11835493,5589042];function D(B,C,I,A,H,F,O,G=R){let U=H/2,$=Math.min(.011,U*.42),re=[[-U,F],[-U,O-$],[-U+$,O],[U-$,O],[U,O-$],[U,F]],Z=++m*.381;function J(ne){return re.map(([xe,X])=>{let Y=B?y(C+xe,I+ne,X):y(C+ne,I+xe,X);return Y.boardUV=[ne+Z,xe+X*.46+Z*.37,1],Y})}let ae=J((B?-1:1)*A/2),te=J((B?1:-1)*A/2);g=ne=>ne.boardUV;for(let ne=0;ne<5;ne++)p(ae[ne],ae[ne+1],te[ne],G[ne]),p(te[ne],ae[ne+1],te[ne+1],G[ne]),ne>0&&ne<5&&(p(ae[0],ae[ne],ae[ne+1],6047541),p(te[0],te[ne],te[ne+1],7559744));g=null}let T=[3615524,7821113,5325358,8874305,4272676],W=M+(w?.006:-.025),N=2*(W+L);for(let B of[-1,1]){let C=B*(W+L/2);D(!0,C,0,h,L,-.028,.053-u),D(!0,B*(W+.008),0,h,.016,.049,.067,T);for(let I of[k-.072,.082-k])c(y(C,I,.05),y(C,I,.058),.007,5193004)}if(z)E==="front"?(D(!1,0,k+.028,N,.056,-.026,.065),m+=2,D(!1,0,k+.064,N+.056,.022,.008,.094,T)):(m+=3,D(!1,0,k+.069,N+.104,.022,.008,.118,T));else{if(D(!1,0,k+.031,N,.062,-.026,.064),D(!1,0,k+.069,N+.044,.018,-.019,.077,T),D(!1,0,k+.095,N+.106,.034,-.025,w?.16:.108),b&&D(!0,0,0,h,.082,-.012,.063),w||b)return;D(!1,0,k+.117,N+.119,.013,.008,.116,T)}for(let B of[-k*.685,k*.67]){let C=W-.011;c(y(C,B-.042,.071),y(C,B+.042,.071),.012,5784622),c(y(C,B+.028,.071),y(C,B+.043,.071),.013,12095838)}if(E==="front"){D(!1,0,-k-.026,N,.055,-.026,.053);return}D(!1,0,-k-.063,N-.071,.072,-.032,.054,T),D(!1,0,-k-.015,N+.102,.049,-.036,.157),D(!1,0,-k-.047,N+.067,.017,.021,.135,T);for(let B of[-1,1]){let C=B*(M-.053),I=[[-.055,.04],[-.055,.13],[-.082,.13],[-.11,.084],[-.178,.061],[-.178,-.016]],A=O=>I.map(([G,U])=>y(C+O*.025,G-k,U)),H=A(-1),F=A(1);for(let O=1;O<H.length;O++)p(H[O-1],F[O-1],H[O],5323305),p(F[O],F[O-1],H[O],6769974),O>1&&(p(H[0],H[O-1],H[O],5654063),p(F[0],F[O-1],F[O],8480330))}}let v=Qm({v:i,tri:p,grain:y=>{g=y}}),S={};for(let y of[...o].sort((x,h)=>l(x).localeCompare(l(h)))){let R=function(T,W,N,B,C){let I=N*.5,A=[[-B,-.003],[-B,C-.005],[-B*.65,C],[B*.65,C],[B,C-.005],[B,-.003]],H=A.map(([G,U])=>T?L(W+G,-I,U):L(-I,W+G,U)),F=A.map(([G,U])=>T?L(W+G,I,U):L(I,W+G,U)),O=T?[5850677,11963478,8875340,7689017,4732968]:[4732968,6900789,9466704,13609586,9598543];for(let G=0;G<5;G++)p(H[G],H[G+1],F[G],O[G]),p(F[G],H[G+1],F[G+1],O[G])},x=l(y),h=S[x]??={start:a.length/3,count:0};if(!h.count&&r&&x!=="gable"){x==="front"?v.porch():v.rear();let T=bo[x==="front"?0:1];_((W,N,B)=>i((T.x[0]+T.x[1])/2+T.side*W,(T.y[0]+T.y[1])/2+N,T.hinge[1]+T.side*B),T.x[1]-T.x[0],T.y[1]-T.y[0],{door:!0,sunk:x==="rear"?.035:0})}let w=y.geometry.boundingBox,b=w.getCenter(i()),E=w.getSize(i()),z=E.z>E.x,u=z?i(Math.sign(b.x-1.47),0,0):i(0,0,Math.sign(b.z+3.52)),M=i(0,1,0).cross(u),k=Math.max(E.x,E.z),L=(T,W,N)=>b.clone().addScaledVector(M,T).addScaledVector(u,N).setY(b.y+W);c(L(-.038,.005,.036),L(.022,.005,.036),.009,6705206),c(L(.018,.005,.036),L(.03,.028,.04),.01,11962696),R(!0,0,.94*E.y,.016*k,.026),R(!1,0,.91*k,.009*E.y,.02);for(let T of[-1,1])R(!0,T*.452*k,.94*E.y,.012*k,.022),R(!1,T*.462*E.y,.92*k,.008*E.y,.023);x==="rear"&&b.y<2.4&&b.x>3?b.x<4.666&&_((T,W,N)=>L(T-k*.5,W,N),2*k,E.y,{pair:!0}):_(L,k,E.y,{wall:x,underEave:!z&&b.y>2.4}),h.count=a.length/3-h.start}a.length&&(f("window_beads").userData.sashRanges=S)}var{sin:Mo,cos:Jn,PI:Po,min:Gr,max:Qi,hypot:nd}=Math,Yl=2*Po,id=100,sd=200,Xx={wood:0,arris:1,end:2,iron:3,pane:4,turned:5,brass:6,dark:7,lamp:8,copper:9,sill:10},Fe=Xx,Zl={front:{planks:[.212,.222,.236,.216,.206],straps:[.268,1.622],ledge:.062,light:sl.front,hand:[.962,.985],ring:!0,pale:[.59,.388,.184],deep:[.328,.178,.068]},rear:{planks:[.214,.226,.22,.232,.208],straps:[.268,1.622],ledge:.066,light:sl.rear,hand:[.968,.985],ring:!1,pale:[.455,.228,.094],deep:[.232,.098,.038]}},ld=e=>[e.x[1]-e.x[0],e.y[1]-e.y[0]];function cd(e,t){let[n,o]=ld(t),r=(g,p,c)=>[t.x[0]+g,t.y[0]+p,t.hinge[1]+t.side*c],i=[],a=e.count;e.shift=g=>{let p=r(...g);return i.push(p),p};function s(g,p){let c=e.index.length,f=r(...g);p();let l=0;for(let m=c;m<e.index.length;m+=3){let[_,v,S]=[0,1,2].map(y=>i[e.index[m+y]-a].map((x,h)=>x-f[h]));l+=_[0]*(v[1]*S[2]-v[2]*S[1])+_[1]*(v[2]*S[0]-v[0]*S[2])+_[2]*(v[0]*S[1]-v[1]*S[0])}if(l<0)for(let m=c;m<e.index.length;m+=3){let _=e.index[m+1];e.index[m+1]=e.index[m+2],e.index[m+2]=_}}function d(g,[p,c],f,l,{r:m=.005,id:_=1,kind:v=Fe.wood,edges:S=[v,v],rows:y=4,dip:x=0,ends:h=!0}={}){let w=(f[0]+f[1])/2,b=(f[1]-f[0])/2,E=(p+c)/2,z=(D,T)=>x&&T>w?x*Qi(0,1-((D-E)/(.4*(c-p)))**2)**2:0,u=(D,T,W)=>{let N=T-z(D,T);return g==="y"?[T,D,W]:[D,N,W]},M=m>0,k=M?[[[f[0]+m,l[1]],[f[1]-m,l[1]],v],[[f[1]-m,l[1]],[f[1],l[1]-m],Fe.arris],[[f[1],l[1]-m],[f[1],l[0]+m],S[1]],[[f[1],l[0]+m],[f[1]-m,l[0]],Fe.arris],[[f[1]-m,l[0]],[f[0]+m,l[0]],v],[[f[0]+m,l[0]],[f[0],l[0]+m],Fe.arris],[[f[0],l[0]+m],[f[0],l[1]-m],S[0]],[[f[0],l[1]-m],[f[0]+m,l[1]],Fe.arris]]:[[[f[0],l[1]],[f[1],l[1]],v],[[f[1],l[1]],[f[1],l[0]],S[1]],[[f[1],l[0]],[f[0],l[0]],v],[[f[0],l[0]],[f[0],l[1]],S[0]]],L=([D,T])=>[Gr(f[1]-m,Qi(f[0]+m,D)),Gr(l[1]-m,Qi(l[0]+m,T))],R=M?[[p,p+m,1,0],[p+m,c-m,y],[c-m,c,1,1]]:[[p,c,y]];e.id=_,s(u(E,w,(l[0]+l[1])/2),()=>{for(let[D,T,W]of k)for(let[N,B,C,I]of R)e.net(C,1,(A,H)=>{let F=[D[0]+(T[0]-D[0])*A,D[1]+(T[1]-D[1])*A],O=N+(B-N)*H;(I===0&&H===0||I===1&&H===1)&&(F=L(F)),e.put(u(O,...F),O-E,F[0]-w,I===void 0?W:Fe.arris)});if(h)for(let D of[p,c])e.net(1,1,(T,W)=>e.put(u(D,f[0]+m+T*2*(b-m),l[0]+m+W*(l[1]-l[0]-2*m)),T*2*b,W*(l[1]-l[0]),Fe.end));if(h){let D=e.index.length;for(let T=D-6;T<D;T+=3){let W=e.index[T+1];e.index[T+1]=e.index[T+2],e.index[T+2]=W}}})}return{W:n,H:o,at:r,solid:s,stock:d}}function rd(e,t,n){let{a:o,y:r,w:i,tall:a}=e,s=i+n;if(!a)return Array.from({length:t+1},(p,c)=>[o+s*Jn(c/t*Yl),r+s*Mo(c/t*Yl)]);let d=Array.from({length:t-5},(p,c)=>[o+s*Jn(c/(t-6)*Po),r+.04+s*Mo(c/(t-6)*Po)]),g=r-a-n;return[...d,d.at(-1),[o-s,g],[o-s,g],[o+s,g],[o+s,g],d[0]]}function Yx(e,t,n){let o=Zl[t.id],{W:r,H:i,solid:a,stock:s}=cd(e,t),d=-nl,g=0;o.planks.forEach((S,y)=>{let x=y===o.planks.length-1,h=x?r:g+S,w=.0011*Mo(y*2.4+1);s("y",[.004,i],[g,h],[d-w,w],{r:n?.0058:0,id:y+1,edges:[y?Fe.dark:Fe.wood,x?Fe.wood:Fe.dark],rows:4}),g=h});for(let[S,y]of o.straps.entries()){let x=(o.ledges||o.straps)[S];s("a",[.046,r-.046],[x-o.ledge,x+o.ledge],[d-.03,d+.001],{r:n?.009:0,id:8+S,rows:4});let h=[[0,.01806],[.012,.02494],[.04,.02451],[.08,.02107],[.128,.01591],[.162,.01075],[.172,.00903],[.18,.01161],[.1888,.01935],[.1984,.02451],[.2088,.02236],[.2192,.01419],[.2288,.005332],[.2336,688e-6]],w=n?h:h.filter((b,E)=>[0,1,4,6,9,11,13].includes(E));if(e.id=20+S,a([.11,y,-.002],()=>{for(let b=0;b<(n?4:1);b++)e.net(w.length-1,1,(E,z,u,M)=>{let[k,L]=w[M],R=Gr(.0042,L*.45),D=.0062-.0016*k/.23,T=n?[[-L,-.002],[-L+R,D],[0,D+(k>.176?.0036:.0012)],[L-R,D],[L,-.002]][b+u]:[u?L:-L,.005];e.put([k,y+T[0],T[1]],k,T[0],Fe.iron)})}),a([0,y,0],()=>e.turned([0,y,0],[0,1,0],n?[[-.071,0],[-.065,.0105],[-.057,.007],[-.055,.0128],[-.019,.0128],[-.019,.0116],[.019,.0116],[.019,.0128],[.055,.0128],[.057,.007],[.065,.0105],[.071,0]]:[[-.066,0],[-.066,.012],[.066,.012],[.066,0]],Fe.iron,n?8:5)),n)for(let b of[.046,.118])a([b,y,.004],()=>e.turned([b,y,.004],[0,0,1],[[0,.0088],[.0048,.007],[.007,0]],Fe.iron,7));if(n)for(let b=0;b<5;b++){let E=.105+b*(r-.21)/4;a([E,x,d-.029],()=>e.turned([E,x,d-.029],[0,0,-1],[[0,.008],[.0046,0]],Fe.iron,6))}}let{light:p}=o,c=n?p.tall?30:28:14;for(let[S,y]of[[.001,1],[d-.001,-1]]){e.id=30+y;let x=n?[[0,0],[0,.0175],[.005,.0228],[.0115,.0232],[.0185,.0155],[.026,.0133],[.0315,0]]:[[0,0],[.004,.022],[.022,.02],[.0315,0]],h=0,w=x.map(([u])=>rd(p,c,u));a([p.a,p.y,S],()=>e.net(x.length-1,w[0].length-1,(u,M,k,L)=>{k||(h=L?h+nd(x[L][0]-x[L-1][0],x[L][1]-x[L-1][1]):0),e.put([...w[L][k],S+y*x[L][1]],u*(p.tall?1.05:.75),h,Fe.turned)}));let b=rd(p,c,.001),E=S+y*.003;a([p.a,p.y,S-y*.02],()=>{let u=e.put([p.a,p.y,E],0,0,Fe.pane),M=b.map(([k,L])=>e.put([k,L,E],k-p.a,L-p.y,Fe.pane));for(let k=1;k<M.length;k++)e.index.push(u,M[k-1],M[k])});let z=(u,M,k)=>s(u,M,[k-.0055,k+.0055],y>0?[E-.002,E+.0105]:[E-.0105,E+.002],{r:n?.003:0,id:40,kind:Fe.turned,rows:1,ends:!1});p.tall?(z("y",[p.y-p.tall,p.y+.04+p.w],p.a),z("a",[p.a-p.w,p.a+p.w],p.y+.012)):(z("y",[p.y-p.w,p.y+p.w],p.a),z("a",[p.a-p.w,p.a+p.w],p.y))}let[f,l]=o.hand,m=n&&$f.value;for(let[S,y]of[[.001,1],[d-.001,-1]]){e.id=50;let x=(w,b)=>a(b,()=>jf(m[w],([E,z,u])=>[f+E,l+z,S+y*u],e.put,e.index)),h=(w,b)=>1+(b<.45?(o.ring?.115:.05)*Jn((o.ring?4:6)*w):0);if(m?x(o.ring?"rose4":"rose6",[f,l,S+y*.004]):a([f,l,S],()=>e.turned([f,l,S],[0,0,y],n?[[0,.046],[.0034,.046],[.0062,.041],[.008,.029],[.0145,.0212],[.0205,.0195]]:[[0,.046],[.006,.04],[.0205,.019]],Fe.iron,n?20:8,h)),n){let w=l-.118;a([f,w,S],()=>e.turned([f,w,S],[0,0,y],[[0,.026],[.0028,.025],[.004,.021],[.0044,0]],Fe.iron,18,b=>1/nd(Jn(b)/.62,Mo(b)/1.25)*1)),a([f,w,S],()=>e.turned([f,w+.006,S+y*.0046],[0,0,y],[[0,.0058],[2e-4,0]],Fe.dark,10)),a([f,w,S],()=>e.net(1,1,(b,E)=>e.put([f+(b-.5)*(.004+.004*(1-E)),w-.013+E*.018,S+y*.0048],0,0,Fe.dark)))}if(e.id=50+id,m)x("boss",[f,l,S+y*.033]),o.ring?x("ring",[f,l-.04,S+y*.028]):x("lever",[f-.07,l,S+y*.04]);else if(a([f,l,S+y*.019],()=>e.turned([f,l,S+y*.019],[0,0,y],n?[[0,.0165],[.006,.0165],[.0085,.0145],[.0165,.0162],[.0245,.013],[.028,0]]:[[0,.016],[.026,.012],[.028,0]],Fe.iron,n?12:6)),o.ring){let b=n?20:10,E=Array.from({length:b+1},(z,u)=>{let M=u/b*Yl+Po/2;return[f+.046*Jn(M),l-.046+.006+.046*Mo(M),S+y*(.03-.012*(1-Mo(M)))]});a([f,l-.046,S+y*.03],()=>e.cord(E,z=>.0056+.0026*Mo(Po*z)**4,Fe.iron,n?6:4,null,[0,0,1]))}else{let w=n?15:6,b=Array.from({length:w+1},(E,z)=>{let u=z/w,M=Qi(0,u-.8)/.2;return[f-.15*Gr(u/.8,1)-.013*Mo(M*Po*.9),l+.01*Mo(u*Po)-.005*u-.016*(1-Jn(M*Po*.9)),S+y*(.034+.01*Mo(Gr(1,u*2.2)*Po/2))]});a([f-.07,l,S+y*.04],()=>e.cord(b,E=>E<.001||E>.999?4e-4:.0118-.0052*E+.0022*Mo(Po*Gr(1,E/.8))**2,Fe.iron,n?8:5,E=>1+.16*Jn(2*E),[0,0,1]))}}let _=d-.003,v=l+.064;if(s("a",[r-.315,r-.031],[v-.0085,v+.0085],[_-.0085,_],{r:n?.0022:0,id:60+sd,kind:Fe.iron,rows:2}),e.id=61,n){a([r-.315,v,d],()=>e.turned([r-.305,v,d],[0,0,-1],[[0,.017],[.0125,.017],[.0155,.013],[.0165,0]],Fe.iron,12));let S=r-.165;a([S,v+.012,d-.008],()=>e.cord([[S,v-.024,d+.002],[S,v-.024,d-.012],[S,v-.016,d-.0185],[S,v+.032,d-.0185],[S,v+.04,d-.012],[S,v+.04,d+.002]],.0048,Fe.iron,6,null,[1,0,0]))}}function Zx(e,t,n){let o=Zl[t.id],{W:r,solid:i,stock:a}=cd(e,t),s=-nl,d=o.hand[1]+.064;a("a",[-.055,r+.055],[-.052,-.0015],[-.118,t.side>0?.03:.034],{r:n?.008:.004,id:70,kind:Fe.sill,rows:n?16:6,dip:n?.0085:.006}),n&&(e.id=71,a("y",[d-.038,d+.034],[r-.0275,r-.024],[s-.036,s-.004],{r:.001,id:71,kind:Fe.iron,rows:1}),a("y",[d-.02,d-.009],[r-.04,r-.026],[s-.03,s-.003],{r:.002,id:71,kind:Fe.iron,rows:1}),i([r-.038,d,s-.016],()=>e.cord([[r-.036,d-.014,s-.016],[r-.043,d-.008,s-.016],[r-.046,d+.006,s-.016]],p=>.0045-.0015*p,Fe.iron,5,null,[0,0,1])));let g=ca[t.id];e.shift=p=>p,Af(e,g,t.side,n)}function fd(e,t,n){let o=ui();t(o,e,!0);let r=o.index.length;t(o,e,!1);let i=o.geometry(),a=i.index.array,s=new we(a.slice(0,r),1),d=new we(a.slice(r),1);return i.setIndex(s),i.computeBoundingBox(),i.computeBoundingSphere(),{geometry:i,lod:{near:s,far:null,on:"near",fine:[{error:n,index:d}]}}}var Qx=e=>fd(e,Yx,.006),Jx=e=>fd(e,Zx,.006),e3=`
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
${Df}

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

`;function ad(e,t,n,o,r=null,i={}){let a=Zl[e.id],[s,d]=ld(e),g=ca[e.id],p=(_,v,S,y)=>({value:new Je(_,v,S,y)}),c=new Kt({name:n?"door "+e.id+" still":e.paint}),f={uDoorAt:p(e.x[0],e.y[0],e.hinge[1],e.side),uDoorSize:{value:new Se(s,d)},uDoorLight:p(a.light.a,a.light.y,a.light.w,a.light.tall),uDoorHand:p(...a.hand,a.ring?1:0,a.ledge),uDoorStraps:{value:new Se(...a.straps)},uDoorLedges:{value:new Se(...a.ledges||a.straps)},uDoorPale:{value:new K(...a.pale)},uDoorDeep:{value:new K(...a.deep)},uDoorLamp:{value:new K(g.x,g.y,g.z)},uDoorMoves:o,uLanternOn:br,uDoorHome:{value:new Te},uWindowSky:{value:null},uSkyShift:{value:0},uSkyNear:{value:0},...i};c.onBeforeCompile=_=>{r&&(r.updateWorldMatrix(!0,!1),f.uDoorHome.value.copy(r.matrixWorld).invert()),Object.assign(_.uniforms,f,{uWoodTile:st}),_.vertexShader=`attribute vec3 made; attribute float own; uniform vec4 uDoorAt; uniform vec2 uDoorSize; uniform vec4 uDoorHand; uniform vec3 uDoorMoves; varying vec4 vDoor; varying vec3 vDoorP, vDoorN, vDoorEye, vDoorWorld;
vec3 drTurn(vec3 v,float a){ float s=sin(a),c=cos(a); return vec3(c*v.x-s*v.y,s*v.x+c*v.y,v.z); }
`+_.vertexShader.replace("#include <beginnormal_vertex>",`#include <beginnormal_vertex>
      float drPart=own<50.?0.:own<${id}.?0.:own<${sd}.?1.:2.;
      float drAngle=drPart<.5?0.:drPart<1.5?uDoorMoves.y*(uDoorHand.z>.5?-.95:.50):uDoorMoves.y*.20;
      if(drPart>.5)objectNormal=drTurn(objectNormal,drAngle);`).replace("#include <begin_vertex>",`#include <begin_vertex>
      vDoorP=vec3(position.xy-uDoorAt.xy,(position.z-uDoorAt.z)*uDoorAt.w);
      if(drPart>.5){ vec2 c=uDoorAt.xy+(drPart<1.5?uDoorHand.xy:vec2(uDoorSize.x-.305,uDoorHand.y+.064)); transformed=vec3(c,0.)+drTurn(transformed-vec3(c,0.),drAngle); }
      vDoor=vec4(made,own-drPart*100.); vDoorN=objectNormal;
      vDoorWorld=(modelMatrix*vec4(transformed,1.)).xyz; vDoorEye=(cameraPosition-vDoorWorld)*mat3(modelMatrix);`),_.fragmentShader=_r+Tt+vi+e3+_.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
      float drShine,drLit; vec3 drN=normalize(vDoorN+vec3(0.,0.,1e-5)); drN.z*=uDoorAt.w; vec3 drE=normalize(vDoorEye); drE.z*=uDoorAt.w;
      diffuseColor.rgb=doorPaint(vDoorP,vDoor,drN,drE,length(fwidth(vDoorP)),drShine,drLit);`)},c.customProgramCacheKey=()=>"the doors",t(c);let l=c.onBeforeCompile,m=c.customProgramCacheKey.bind(c);return c.onBeforeCompile=(_,v)=>{l(_,v),_.fragmentShader=_.fragmentShader.replace("#include <opaque_fragment>",`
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
      #include <opaque_fragment>`)},c.customProgramCacheKey=()=>m()+"-doors",Rr(c,.744,"(1.-smoothstep(.45,.95,uDoorMoves.x))*smoothstep(-.030,-.012,vDoorP.z)","(uDoorHome*vec4(vDoorWorld,1.))"),c}function ud(e,t,n,o,r){let i={value:new K},a=Qx(t),s=Jx(t);e.geometry.dispose(),e.geometry=a.geometry,e.material=ad(t,n,!1,i,o,r);let d=new De(s.geometry,ad(t,n,!0,i,o,r));d.name="IQ_door_"+t.id;for(let[g,p]of[[e,a.lod],[d,s.lod]])Object.assign(g.userData,{lod:p,houseWarp:!0,keepPainted:!0,basic:g.material,doorMoves:i.value,doorHardware:g!==e}),g.receiveShadow=!0;return e.userData.beside=d,o.add(d),[e,d]}function za(e){let t=Object.entries(e.attributes),n=e.attributes.position?.count||0;if(e.index||n<6||e.groups.length||Object.keys(e.morphAttributes).length||t.some(([,g])=>g.isInterleavedBufferAttribute||g.isInstancedBufferAttribute||g.isGLBufferAttribute||!g.array||g.count!==n))return e;let o=t.map(([,g])=>({bytes:new Uint8Array(g.array.buffer,g.array.byteOffset,g.array.byteLength),size:g.itemSize*g.array.BYTES_PER_ELEMENT})),r=new Int32Array(2**Math.ceil(Math.log2(n*2))).fill(-1),i=r.length-1,a=new(n>65535?Uint32Array:Uint16Array)(n),s=[],d=(g,p)=>{for(let{bytes:c,size:f}of o)for(let l=0,m=g*f,_=p*f;l<f;l++)if(c[m+l]!==c[_+l])return!1;return!0};for(let g=0;g<n;g++){let p=2166136261;for(let{bytes:f,size:l}of o)for(let m=g*l,_=m+l;m<_;m++)p=Math.imul(p^f[m],16777619);let c=(p^p>>>15)&i;for(;r[c]>=0&&!d(g,s[r[c]]);)c=c+1&i;r[c]<0&&(r[c]=s.length,s.push(g)),a[g]=r[c]}if(s.length>n*.9)return e;for(let[g,p]of t){let c=new p.array.constructor(s.length*p.itemSize);s.forEach((f,l)=>c.set(p.array.subarray(f*p.itemSize,(f+1)*p.itemSize),l*p.itemSize)),e.setAttribute(g,new we(c,p.itemSize,p.normalized))}return e.setIndex(new we(a,1)),e}function Ql(e,t){let n=new Ke;for(let[o,r]of Object.entries(e.attributes)){let i=r.itemSize,a=new r.array.constructor(t.length*3*i);t.forEach((s,d)=>a.set(r.array.subarray(s*i,(s+3)*i),d*3*i)),n.setAttribute(o,new we(a,i,r.normalized))}return n}function md(e,t,n,o){let r=new De(t,n);r.name=o,r.castShadow=e.castShadow,r.receiveShadow=e.receiveShadow,r.userData={...e.userData},r.position.copy(e.position),r.quaternion.copy(e.quaternion),r.scale.copy(e.scale),e.parent.add(r)}function dd({planks:e,house:t,slab:n,light:o,rear:r}){e.updateWorldMatrix(!0,!1);let i=t.matrixWorld.clone().invert().multiply(e.matrixWorld),a=new K;s(),r&&d(),za(e.geometry);function s(){let g=e.geometry.index?e.geometry.toNonIndexed():e.geometry.clone(),p=g.attributes.position,c=[],f=-1e9,l=1e9;for(let S=0;S<p.count;S+=3){if([0,1,2].every(h=>(a.fromBufferAttribute(p,S+h).applyMatrix4(i),xl.old(a.x,a.y,a.z))))continue;let y=0,x=0;for(let h=0;h<3;h++)a.fromBufferAttribute(p,S+h).applyMatrix4(i),y+=a.x/3,x+=a.z/3;if(!(y>1.3&&y<3.16&&x>.62&&x<1.56)){c.push(S);continue}for(let h=0;h<3;h++)a.fromBufferAttribute(p,S+h).applyMatrix4(e.matrixWorld),f=Math.max(f,a.y),l=Math.min(l,a.y)}if(f<=-1e8)return;e.geometry.dispose(),e.geometry=Ql(g,c),l-=.23;let m=f-l,_=Rm(n.w,m,n.d);_.applyMatrix4(new Te().makeBasis(n.x,new K(0,1,0),n.z).setPosition(n.at.x,l+m/2,n.at.z)),_.applyMatrix4(e.matrixWorld.clone().invert());let v=e.material.clone();o(v),Am(v),md(e,_,v,"IQ_door_step_stone")}function d(){let g=e.geometry.index?e.geometry.toNonIndexed():e.geometry,p=g.attributes.position,c=[],f=[];for(let v=0;v<p.count;v+=3){let S=0,y=0,x=0,h=1e9;for(let b=0;b<3;b++)a.fromBufferAttribute(p,v+b).applyMatrix4(i),S+=a.x/3,y+=a.y/3,x+=a.z/3,h=Math.min(h,a.y);(S>r.x[0]-.08&&S<r.x[1]+.08&&x>r.hinge[1]-.105&&x<r.hinge[1]+.035&&h>r.y[0]-.025&&y>r.y[0]+.01?f:c).push(v)}if(!f.length)return;let l=Ql(g,c),m=Ql(g,f);for(let v of[l,m])v.computeBoundingSphere(),v.computeBoundingBox();g!==e.geometry&&g.dispose(),e.geometry.dispose(),e.geometry=l;let _=e.material.clone();_.onBeforeCompile=e.material.onBeforeCompile,_.customProgramCacheKey=e.material.customProgramCacheKey,_.color.multiply(new jt(...r.tint)),_.name=e.material.name+"_frame",md(e,m,_,"IQ_rear_door_frame"),za(m)}}function pd(e,t){let n=e.index,o=e.attributes.position;if(!n)return 0;let r=new Map,i=[],a=new Int32Array(o.count);for(let x=0;x<o.count;x++){let h=[o.getX(x),o.getY(x),o.getZ(x)],w=h.map(b=>Math.round(b*1e4)).join();r.has(w)||(r.set(w,i.length),i.push(h)),a[x]=r.get(w)}let s=i.length,d=(x,h)=>x<h?x*s+h:h*s+x,g=new Map;for(let x=0;x<n.count;x+=3)for(let h=0;h<3;h++){let w=a[n.getX(x+h)],b=a[n.getX(x+(h+1)%3)];w!==b&&g.set(d(w,b),(g.get(d(w,b))||0)+1)}let p=[...g].filter(([,x])=>x===1).map(([x])=>[Math.floor(x/s),x%s]),c=[...new Set(p.flat())],f=new Map;for(let[x,h]of p){let w=i[x],b=i[h].map((u,M)=>u-w[M]),E=Math.hypot(...b);if(E<2*.004)continue;let z=[];for(let u of c){let M=[i[u][0]-w[0],i[u][1]-w[1],i[u][2]-w[2]],k=(M[0]*b[0]+M[1]*b[1]+M[2]*b[2])/E/E;k*E<.004||(1-k)*E<.004||Math.hypot(M[0]-k*b[0],M[1]-k*b[1],M[2]-k*b[2])<.001&&z.push(u)}z.length&&f.set(d(x,h),z)}if(!f.size)return 0;let l=[],m=[...a],_=[],v=x=>i[m[x]],S=x=>{for(let h=0;h<3;h++){let w=x[h],b=x[(h+1)%3],E=x[(h+2)%3],z=v(w),u=v(b),M=f.get(d(m[w],m[b]))||f.get(x.cut?.[h]);if(!M)continue;let k=u.map((A,H)=>A-z[H]),L=k[0]**2+k[1]**2+k[2]**2,R=A=>((i[A][0]-z[0])*k[0]+(i[A][1]-z[1])*k[1]+(i[A][2]-z[2])*k[2])/L,D=M.map(A=>[R(A),A]).filter(([A])=>A>1e-4&&A<1-1e-4).sort((A,H)=>A[0]-H[0]);if(!D.length)continue;let[T,W]=D[D.length>>1],N=o.count+l.length,B=x.cut?.[h]??d(m[w],m[b]);l.push([w,b,T]),m.push(W);let C=[w,N,E],I=[N,b,E];C.cut=[B,void 0,x.cut?.[(h+2)%3]],I.cut=[B,x.cut?.[(h+1)%3],void 0],S(C),S(I);return}_.push(x[0],x[1],x[2])};for(let x=0;x<n.count;x+=3)S([n.getX(x),n.getX(x+1),n.getX(x+2)]);let y=o.count+l.length;for(let[x,h]of Object.entries(e.attributes)){let w=h.itemSize,b=new t(new h.array.constructor(y*w),w,h.normalized);for(let E=0;E<o.count;E++)for(let z=0;z<w;z++)b.setComponent(E,z,h.getComponent(E,z));l.forEach(([E,z,u],M)=>{let k=o.count+M;for(let L=0;L<w;L++)b.setComponent(k,L,x==="position"?i[m[k]][L]:b.getComponent(E,L)*(1-u)+b.getComponent(z,L)*u)}),e.setAttribute(x,b)}return e.setIndex(new t(new(y>65535?Uint32Array:Uint16Array)(_),1)),l.length}function hd(e){let t=e.index,n=e.attributes.position;if(!t)return 0;let o=new Map,r=Int32Array.from({length:n.count},(p,c)=>c),i=p=>{for(;r[p]!==p;)p=r[p]=r[r[p]];return p};for(let p=0;p<n.count;p++){let c=[n.getX(p),n.getY(p),n.getZ(p)].map(f=>Math.round(f*1e3)).join();o.has(c)?r[i(p)]=i(o.get(c)):o.set(c,p)}for(let p=0;p<t.count;p+=3){let c=i(t.getX(p));r[i(t.getX(p+1))]=c,r[i(t.getX(p+2))]=c}let a=new Map;for(let p=0;p<t.count;p+=3){let c=i(t.getX(p)),f=a.get(c)||a.set(c,{n:0,lo:[1e9,1e9,1e9],hi:[-1e9,-1e9,-1e9]}).get(c);f.n++;for(let l=0;l<3;l++){let m=t.getX(p+l);[n.getX(m),n.getY(m),n.getZ(m)].forEach((_,v)=>{f.lo[v]=Math.min(f.lo[v],_),f.hi[v]=Math.max(f.hi[v],_)})}}let s=p=>{let c=a.get(p),[f,l,m]=c.hi.map((_,v)=>_-c.lo[v]);return c.n<=24&&f<.4&&m<.4&&f>.1&&m>.1&&l>4},d=[];for(let p=0;p<t.count;p+=3)s(i(t.getX(p)))||d.push(t.getX(p),t.getX(p+1),t.getX(p+2));let g=(t.count-d.length)/3;return g&&e.setIndex(new t.constructor(new t.array.constructor(d),1)),g}var vd={waterLevel:.02,polygon:[[-7.987894694399442,-22.549935341269553],[-7.9771248615490435,-22.70002537855673],[-7.956132778892359,-22.841797932956577],[-7.9154523742137695,-22.997999377431473],[-7.867172068752532,-23.131831141397704],[-7.828849046631001,-23.2164294842829],[-7.75160247476648,-23.35458339250706],[-7.641948295944461,-23.51343848504676],[-7.514208167223112,-23.64982440836896],[-7.336780399498208,-23.79168626844341],[-7.107035874805265,-23.949429633356683],[-7.078409245022858,-23.94180337429376],[-6.99611732992006,-23.680307416175722],[-6.972159842021256,-23.593489317509714],[-6.940715121485183,-23.44358450252468],[-6.92589407647665,-23.26455149443727],[-6.929736836264584,-23.168526754231056],[-6.942886506066648,-23.032273676371776],[-6.973367385879903,-22.868357359752338],[-7.001719549127445,-22.77114103295838],[-7.043137963754038,-22.65590984496234],[-7.0871245666938485,-22.557976906402487],[-7.173073877334716,-22.406881644748765],[-7.240863331073182,-22.306325083134613],[-7.3325329328049635,-22.195155241179748],[-7.388805444456387,-22.138347527698798],[-7.519572131189774,-22.02806122001669],[-7.8229065805350695,-21.796120778863962],[-7.845394800355291,-21.80435338801289],[-7.94134316677993,-22.177827766216243],[-7.9742718719461765,-22.335138472207138],[-7.987497899897865,-22.462030493944205]],center:[-7.456798273348511,-22.890403912711033]};var Jl={center:[-1.7501424551010132,3.8930039405822754,-4.386573791503906],lit_srgb:[231,212,193],shade_srgb:[65,69,61],source_median_srgb:[241,236,227],changed_foot_faces:[0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31,32,33,34,35,36,37,38,39,40,41,42,43,44,45,46,47,48,49,50,51,52,53,54,55,56,57,58,59,60,61,62,63,64,65,66,67,68,69,70,71,72,73,74,75,76,77,78,79,80,81,82,83,84,85,86,87,88,89,90,91,92,93,94,95,96,97,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,114,115,116,117,118,119,120,121,122,123,124,125,126,127,128,129,130,131,132,133,134,135,136,137,138,139,140,141,142,143,144,145,146,147,148,149,150,151,152,153,154,155,156,157,158,159,160,161,162,163,164,165,166,167,168,169,2908,2909,2910,2911,2912,2913,2914,2915,2916,2917,2918,2919,2920,2921,2922,2923,2924,2925,2926,2927,2928,2929,2930,2931,2932,2933,2934,2935,2936,2937,2938,2939,2940,4063,4067,4068,4072,4073,4077,4223,4224,4225,4226,4227,4229,4230,4231,4234,4235,4236,4414,4415,19439,19440,19441],weathered_corners:[-4.984452296074341,-.7439188854702072,7.915547703925659,7.7821],texture_source:"reference/textures/facade/whole-house-oil-v171.png",rear_shade_srgb:[124,119,103],front_lit_srgb:[222,190,165],side_texture_strength:.22};var Ji={materials:{WEB_HM_home_window_4:{reflection:.94,blur:1},WEB_HM_home_window_18:{reflection:1.02,blur:.92},WEB_HM_home_window_19:{reflection:.52,blur:1.25,interior:0},WEB_HM_home_window_20:{reflection:1.05,blur:.8,interior:0,frontDaylight:1,frontGlazing:1,sideCurtains:0},WEB_HM_home_window_21:{reflection:1.05,blur:.8,interior:0,frontDaylight:1,frontGlazing:1,sideCurtains:0},WEB_HM_home_window_22:{reflection:1.05,blur:.8,interior:0,roomVariation:.045,blindOpening:0,frontDaylight:1,frontGlazing:1,sideCurtains:0},WEB_HM_home_window_23:{reflection:1.05,blur:.8,interior:0,roomVariation:.045,blindOpening:0,frontDaylight:1,frontGlazing:1,sideCurtains:0},WEB_HM_home_window_24:{reflection:1.05,blur:1,frontGlazing:1,frontDaylight:0,interior:0,blindOpening:0,sideCurtains:0,roomVariation:0,lift:.6},WEB_HM_home_window_25:{reflection:.84,blur:1.45},WEB_HM_home_window_32:{reflection:1.05,blur:.8,interior:0,roomVariation:.045,blindOpening:0,frontDaylight:1,frontGlazing:1,sideCurtains:0},WEB_HM_home_window_33:{reflection:1.05,blur:.8,interior:0,roomVariation:.045,blindOpening:0,frontDaylight:1,frontGlazing:1,sideCurtains:0},WEB_HM_home_window_34:{reflection:1.05,blur:.8,interior:0,roomVariation:.045,blindOpening:0,frontDaylight:1,frontGlazing:1,sideCurtains:0},WEB_HM_home_window_35:{reflection:1.05,blur:.8,interior:.94,roomVariation:-.025,blindOpening:0,frontDaylight:1,frontGlazing:1,sideCurtains:1},WEB_HM_home_window_36:{reflection:1.05,blur:.8,interior:.94,roomVariation:.045,blindOpening:0,frontDaylight:1,frontGlazing:1,sideCurtains:1}},views:{original:{label:"Front upper left \u2014 closed curtains",eye:[1.3976149559020996,5.089506149291992,2.7602779865264893],target:[-.7384145855903625,5.089506149291992,.9640572667121887],fov:50},gathered:{label:"Front upper middle \u2014 closed curtains",eye:[4.105578891932964,5.188506126403809,-.45997825264930725],target:[1.969549410045147,5.188506126403809,-2.256199389696121],fov:50},closed:{label:"Front upper right \u2014 closed curtains",eye:[6.437035083770752,5.152506351470947,-3.2324986457824707],target:[4.3010053634643555,5.152506351470947,-5.028719902038574],fov:50},cafe:{label:"Front lower left \u2014 parted curtains",eye:[1.4343006610870361,3.1015024185180664,2.7166526317596436],target:[-.7017291188240051,3.1015024185180664,.9204317927360535],fov:50},swept:{label:"Front lower right \u2014 parted curtains",eye:[6.428346157073975,3.058502435684204,-3.2221665382385254],target:[4.292316436767578,3.058502435684204,-5.018387317657471],fov:50},roller:{label:"Rear upper left \u2014 roller",eye:[-8.710698127746582,5.148006439208984,-7.430671691894531],target:[-6.3545379638671875,5.148006439208984,-5.449339389801025],fov:50},roman:{label:"Rear upper right \u2014 roman",eye:[-5.94320011138916,5.148006439208984,-10.721724510192871],target:[-3.587040424346924,5.148006439208984,-8.740392684936523],fov:50},privacy:{label:"Small side window \u2014 privacy",eye:[-5.303554058074951,5.439507007598877,3.4764301776885986],target:[-4.0807085037231445,5.439507007598877,2.022246837615967],fov:50},attic:{label:"Attic window \u2014 centered",eye:[4.003900057220459,7.463011093139649,-11.229307524108886],target:[2.372250324630737,7.463011093139649,-9.288982740783691],fov:50}}};var er={points:[[-5.089419841766357,-7.194624722003937],[-5.43648081715508,-7.290950428933904],[-5.748990816535627,-7.428363466648519],[-6.038466831910721,-7.593168058219567],[-6.316425855283091,-7.771668426718831],[-6.558851281868285,-8.02407998877454],[-6.7608025342595734,-8.366365001993307],[-6.978364302466784,-8.68938999367238],[-7.22227557895765,-8.97978026500778]],width:.48,door_shift_local_x:-.7634999960743412,moved_vertices:1336};var se={about:"The Blender names the viewer depends on, by the role each plays. main.js reads them as M.* and carries no name of its own; tests/world-manifest.test.mjs checks every entry against web/island_world.glb, so a rename in Blender fails a test instead of the look.",nodes:{island:"WEB_island",meadow:"WEB_meadow",meadowTable:"WEB_meadow_table",house:"WEB_HM_home",tree:"WEB_HM_tree_og",water:"WEB_water"},materials:{housePaintRetint:"WEB_HM_home_paint_8",houseRearDoor:"WEB_HM_home_paint_9",houseRoofBoards:"WEB_HM_home_paint_0",houseRoofEdgeTrim:"WEB_HM_home_paint_39",houseEavesFront:"WEB_HM_home_paint_26",houseSillFlowers:"WEB_HM_home_garden_37",doorStep:"WEB_HM_home_garden_27",chimneyFlue:"WEB_HM_home_paint_17",pier:"WEB_HM_shore_paint_1",boat:"WEB_HM_shore_paint_0",rope:"WEB_HM_shore_paint_2",ground:"WEB_island_mat",roofPaint1:"WEB_HM_home_paint_1",roofPaint2:"WEB_HM_home_paint_2"},pictures:{oak:"aged-oak",timber:"oil_EaveTimber"},prefixes:{housePart:"WEB_HM_home_",houseWindow:"WEB_HM_home_window_",housePlaster:"WEB_HM_home_plaster_",houseGarden:"WEB_HM_home_garden_",houseFlashing:"WEB_HM_home_flashing_",houseChimney:"WEB_HM_home_chimney_"},substrings:{house:"home",bench:"HM_bench",clothes:"clothes",bark:"IllustratedBark",leaf:"IllustratedLeaf",oil:"_Oil",petal:"petal"},optional:{about:"roles a world file may lack, the viewer handling both: the shipped crown's leaf cards leave the core with blender/scripts/remove_old_crown.py (V288; the grown tree's atlas is then web/tree-leaf-atlas.*)",substrings:["leaf"]}};var es=new URLSearchParams(location.search).has("embed")&&window.parent!==window,xd=[],gd=e=>{xd.push(e)},yd=!1,wd=()=>{yd=!0},bt=e=>{for(let t of xd)t(e);es&&!yd&&window.parent.postMessage({isola:"v1",...e},location.origin)},i3={opening:!1};function bd(e,t,n){return new Promise(o=>{let r=null,i=!1,a=()=>{clearTimeout(s),removeEventListener("message",d),o(r)},s=setTimeout(()=>{i||a()},2500);function d(g){g.origin!==location.origin||!g.data||(g.data.isola==="ack"?(i=!0,i3.opening=!!g.data.opening):g.data.isola==="go"&&(g.data.world instanceof Blob&&(r=g.data.world),a()))}addEventListener("message",d),bt({type:"hello",glb:e,build:t,bytes:n})})}var tc="isola-back",s3=10*6e4,_d=()=>{try{return globalThis.sessionStorage}catch{return null}},ec=e=>Math.round(e*1e4)/1e4,ts=(e,t)=>Array.isArray(e)&&e.length===t&&e.every(Number.isFinite);function Sd(e,t=_d(),n=Date.now()){if(!ts(e?.eye,3)||!ts([e.yaw,e.pitch],2))return!1;try{return t.setItem(tc,JSON.stringify({...e,eye:e.eye.map(ec),yaw:ec(e.yaw),pitch:ec(e.pitch),t:n})),!0}catch{return!1}}function Ed(e=_d(),t=Date.now()){let n=null;try{n=JSON.parse(e.getItem(tc)),e.removeItem(tc)}catch{return null}return n&&ts(n.eye,3)&&ts([n.yaw,n.pitch],2)&&t-n.t>=0&&t-n.t<s3?{eye:n.eye,yaw:n.yaw,pitch:n.pitch,hour:Number.isFinite(n.hour)?n.hour:0,inside:!!n.inside,bench:!!n.bench}:null}function Md({camera:e,fly:t,free:n}){let o=null;return{step(){if(!n())return;let r=e.position;o||={eye:[0,0,0]},o.eye[0]=r.x,o.eye[1]=r.y,o.eye[2]=r.z,o.yaw=t.yaw,o.pitch=t.pitch,o.inside=!!globalThis.HOUSE_WALK?.within},get last(){return o}}}async function kd(e,{lookat:t,house:n,hours:o,stall:r=60,second:i=1e3}){let a=!1,s,d,g=async()=>{if(e.inside&&(await n.load(),a||n.state!=="ready"))return!1;let[c,f,l]=e.eye,m=Math.cos(e.pitch);if(t(c,f,l,c-Math.sin(e.yaw)*m,f+Math.sin(e.pitch),l-Math.cos(e.yaw)*m),e.hour){let _=await o();if(a)return!0;_?.set(e.hour)}return!0},p=new Promise(c=>{s=Mi(r,()=>c(!1),i);let f=-1;d=setInterval(()=>{n.progress!==f&&(f=n.progress,s.heard())},i/4)});try{return await Promise.race([g(),p])}catch(c){return console.warn("not back where one was",c),!1}finally{a=!0,clearInterval(d),s.end()}}function zd(e){let t=e.geometry,{position:n,uv:o}=t.attributes;if(o?.count!==288||n.count!==o.count)return null;let r=Array.from({length:32},()=>new K),i=new Uint8Array(32),a=new K,s=new we(new Float32Array(o.count*3),3);for(let m=0;m<o.count;m++){let _=Math.round(31*o.getX(m));if(_<0||_>31)return null;o.getY(m)<.99&&(r[_].add(a.fromBufferAttribute(n,m).applyMatrix4(e.matrixWorld)),i[_]++)}if(i.some(m=>m!==8))return null;let d=new K(.006,0,.06),g=new Float32Array(32),p=new K,c=0,f=0,l=0;for(let m=0;m<r.length;m++){let _=Math.max(0,(m-2)/29),v=4*_*(1-_);r[m].multiplyScalar(1/i[m]).addScaledVector(d,so.smoothstep(_,.9,1)),m&&(a.subVectors(r[m],r[m-1]),g[m]=g[m-1]+a.length(),a.normalize(),p.addScaledVector(a,_-f),c+=a.y*(v-l)),f=_,l=v}if(Math.abs(c)<.01)return null;for(let m=0;m<o.count;m++){let _=Math.round(31*o.getX(m));s.setXYZ(m,Math.max(0,(_-2)/29),g[_],o.getY(m))}return t.setAttribute("cord",s),{eye:r[2],sag:p.divideScalar(c),tie:d}}var Ld=`
  vLay=cord;
  float t=cord.x;
  vec3 shift=cross(spin,uEye-uBoatC)+vec3(0.,uBoatHeave,0.);
  if(t==0.) rB+=cross(spin,rB)+vec3(0.,uBoatHeave,0.);
  else {
    rB+=shift*(1.-t)+uTie*smoothstep(.9,1.,t);
    rB.y+=4.*t*(1.-t)*dot(uSag,shift);
  }
`,Td=`
  {
    float lay=vLay.y*30.-3.*vLay.z, k=fwidth(lay), st=abs(fract(lay)-.5)*2., w=max(.03,1.2*k), far_=smoothstep(.22,.60,k);
    float wrap=1.-smoothstep(.018,.048,min(vLay.x,1.-vLay.x)), fine=1.-smoothstep(.09,.4,fwidth(vLay.y)*88.);
    float yarn=.5+.25*sin(vLay.y*611.+vLay.z*37.)+.25*sin(vLay.y*283.-vLay.z*61.);
    vec3 cord_=mix(vec3(.215,.132,.064),vec3(.370,.250,.135),.8*smoothstep(.52-w,.52+w,st+.10*(yarn-.5)))*(.90+.20*mix(.5,yarn,fine));
    cord_=mix(cord_,vec3(.052,.031,.022),.9*(1.-smoothstep(.10,.10+w,st)));
    outgoingLight=mix(cord_,vec3(.225,.143,.074),far_);
    outgoingLight*=1.-wrap*(.32+.27*fine*sin(6.2831853*88.*vLay.y));
  }
`;var Rd="textureGrad(uWoodTile,at,clamp(dFdx(g),-px,px)*s,clamp(dFdy(g),-px,px)*s)";if(!Tt.includes(Rd))throw new Error("shore-wood: the read in wood-brush.js has changed");var Ad=Tt.replace(Rd,()=>"textureLod(uWoodTile,at,log2(max(1.,px*.76*float(textureSize(uWoodTile,0).x))))");var{sin:tr,cos:os,PI:La,abs:lo,min:dt,max:tt,hypot:Ta,floor:nc,sign:l3}=Math,Ve=(e,t,n)=>new K(e,t,n),Dd={c:[-7.45679827,-22.89040391],axis:[.3278029,-.94474613]},c3=1,f3=2,Bd=3,u3=4,Hd=5,m3=6,Nd=7,Wd=8,Od=9,Pd=10,d3=11,p3=[[[.026,-.117],[.125,-.1072],[.226,-.106],[.32,-.1045],[.402,-.074],[.464,-.012],[.4985,.1]],[[.026,-.117],[.123,-.1065],[.221,-.105],[.313,-.1015],[.3925,-.071],[.4535,-.011],[.4862,.1016]],[[.026,-.113],[.1175,-.102],[.21,-.099],[.2965,-.0905],[.3695,-.0555],[.424,.0035],[.458,.1075]],[[.025,-.1025],[.1075,-.09],[.192,-.0855],[.269,-.07],[.332,-.031],[.378,.0255],[.412,.118]],[[.025,-.087],[.0955,-.0715],[.1675,-.0595],[.231,-.034],[.2785,.0105],[.311,.067],[.346,.136]],[[.028,-.06],[.0775,-.0365],[.127,-.01],[.163,.027],[.19,.0675],[.214,.11],[.25,.1635]]],h3={1:[[.985,-.054],[1.046,-.024],[1.098,.016],[1.143,.064],[1.18,.118],[1.211,.18],[1.238,.262]],"-1":[[-1,-.054],[-1.062,-.026],[-1.114,.008],[-1.16,.05],[-1.202,.098],[-1.236,.15],[-1.274,.215]]},Ur=e=>e<=0?0:e>=12?13:e+.5,v3=[-1,...Array.from({length:11},(e,t)=>(t-5)*.19),1],Cd=(e,t,n,o,r)=>t+.5*r*(n-e+r*(2*e-5*t+4*n-o+r*(3*(t-n)+o-e))),Aa=(e,t)=>{if(e<0){let o=Aa(0,t),r=Aa(1,t);return o.map((i,a)=>2*i-r[a])}if(e>12){let o=Aa(12,t),r=Aa(11,t);return o.map((i,a)=>2*i-r[a])}if(e===0||e===12){let o=h3[e?1:-1][t];return[o[0],.0175,o[1]]}let n=p3[lo(e-6)][t];return[v3[e],n[0],n[1]]},x3=Array.from({length:7},(e,t)=>Array.from({length:15},(n,o)=>Aa(o-1,t))),ko=(e,t)=>{let n=dt(12.99999,tt(0,t*13)),o=dt(11,tt(0,n<1.5?0:nc(n-.5))),r=Ur(o),i=Ur(o+1),a=i-r,s=(n-r)/a,d=x3[e],g=(p,c)=>{let f=p?Ur(p)-Ur(p-1):1.5,l=p<12?Ur(p+1)-Ur(p):1.5,m=(d[p+1][c]-d[p][c])/f,_=(d[p+2][c]-d[p+1][c])/l;return(m*l+_*f)/(f+l)};return[0,1,2].map(p=>{let c=d[o+1][p],f=d[o+2][p],l=g(o,p)*a,m=g(o+1,p)*a,_=s*s,v=_*s;return(2*v-3*_+1)*c+(v-2*_+s)*l+(3*_-2*v)*f+(v-_)*m})},g3=(e,t)=>e<0?ko(0,t).map((n,o)=>2*n-ko(1,t)[o]):e>6?ko(6,t).map((n,o)=>2*n-ko(5,t)[o]):ko(e,t),un=(e,t)=>{let n=dt(5,nc(t)),o=t-n,r=[-1,0,1,2].map(i=>g3(n+i,e));return[0,1,2].map(i=>Cd(r[0][i],r[1][i],r[2][i],r[3][i],o))},Da=(e,t)=>{let o=un(tt(0,e-.004),t),r=un(dt(1,e+.004),t),i=un(e,tt(0,t-.05)),a=un(e,dt(6,t+.05)),s=Ve(r[0]-o[0],r[2]-o[2],r[1]-o[1]);return Ve(a[0]-i[0],a[2]-i[2],a[1]-i[1]).cross(s).normalize().multiplyScalar(-1)},oc=e=>{let t=0,n=1;for(let o=0;o<24;o++){let r=(t+n)/2;ko(4,r)[0]<e?t=r:n=r}return(t+n)/2},or=.027,ns=(e,t,n=or)=>{let o=un(e,t),r=Da(e,t);return Ve(o[0]-r.x*n,o[2]-r.y*n,tt(.004,o[1]-r.z*n))},Ra=e=>{let t=0,n=1;for(let o=0;o<24;o++){let r=(t+n)/2;ko(6,r)[0]<e?t=r:n=r}return ko(6,(t+n)/2)},pt={x:.48,w:.05,y:.058,t:.0175},Fd=[[-.84,.055,.87,.15],[-.8,-.118,.89,-.07]],Id=pt.y+pt.t+.018;function qd(e=!1){let{put:t,index:n,mesh:o}=Er(Ve(1,1,1),e,900),[r,i]=Dd.c,[a,s]=Dd.axis,d=(y,x)=>x?Ve(y.x*a-y.z*s,y.y,y.x*s+y.z*a):Ve(r+y.x*a-y.z*s,.02+y.y,i+y.x*s+y.z*a),g=(y,x,h,w,b)=>b?n.push(y,h,x,y,w,h):n.push(y,x,h,y,h,w),p=(y,x)=>y*20+x,c=(y,x,h=0)=>{let w=tt(0,dt(1,(Ra(tt(-1.2,dt(1.2,y)))[2]-x)/.2)),b=x<pt.y-.01?.3*tt(0,1-tt(0,lo(lo(y)-pt.x)-pt.w)/.07):0,E=.26*tt(0,dt(1,(lo(y)-.8)/.25));return tt(.25,1-.38*w-b-E*(.4+.6*w))},f=e?26:46,l=.0062;for(let y of[1,-1])for(let x=0;x<6;x++)for(let h of[0,1]){let w=e?[0,.5,1]:[0,.33,.67,1],b=[],E=h?[...w.map(z=>[z,-or-l*.8*(1-z),0]),[1,-or-l*.8,1]]:[[0,-.001,1],[0,l-.0014,1],...w.map(z=>[z+(z?0:.02),l*(1-z),0])];for(let[z,u,M]of E){let k=[];for(let L=0;L<=f;L++){let R=L/f,D=R,T=dt(6,x+z),W=un(D,T),N=Da(D,T),B=dt(1,dt(D,1-D)*14),C=h?u:u*B,I=Ve(W[0]+N.x*C,W[2]+N.y*C,tt(h?.003:0,W[1]+N.z*C)),A=Ve(0,1,0).addScaledVector(N,-N.y).normalize(),H=h?M?A.clone():N.clone().multiplyScalar(-1):M?A.clone().multiplyScalar(-1).addScaledVector(N,.35):N.clone();H.normalize(),I.z*=y,H.z*=y;let F=W[0],O=(z-.5)*2,G=Ta(...ko(x+1,D).map((U,$)=>U-ko(x,D)[$]))/2;k.push(t(d(I),d(H,1),[F,O*G,M?1:0,p(h?f3:c3,x+(y<0?6:0))],[G,1,1.2,h?c(F,W[2])*(M?.62:1):M?.5:1]))}b.push(k)}for(let z=0;z+1<b.length;z++){if(!h&&z===1)continue;let u=h&&z===b.length-2?y>0:y>0!=!!h;for(let M=0;M<f;M++)g(b[z][M],b[z+1][M],b[z+1][M+1],b[z][M+1],u)}}function m(y,x,h,w,b,{r:E=.004,caps:z=[1,1],shade:u=()=>1,h:M=null}={}){let k=e?1:2,L=4*(k+1),R=[],D=[];for(let I=0;I<=x;I++)D.push(h(I/x));let T=0,W=D.map(([I,A],H)=>{let F=D[tt(0,H-1)][0],O=D[dt(x,H+1)][0],G=O.clone().sub(F).normalize(),U=A.clone().addScaledVector(G,-A.dot(G)).normalize();return[I,G,U,G.clone().cross(U)]}),N=D.reduce((I,A,H)=>I+(H?A[0].distanceTo(D[H-1][0]):0),0),B=(I,A)=>{let[H,F,O,G]=W[I],[U,$]=M?M(I/x):[w,b],re=[],Z=dt(E,U*.8,$*.8),J=A?Z*.45:0;for(let ae=0;ae<4;ae++)for(let te=0;te<=k;te++){let ne=(ae+te/k)*La/2,xe=[1,-1,-1,1][ae],X=[1,1,-1,-1][ae],Y=os(ne),ee=tr(ne),Q=xe*(U-Z-J)+Y*Z,ce=X*($-Z-J)+ee*Z,pe=H.clone().addScaledVector(O,Q).addScaledVector(G,ce),ge=O.clone().multiplyScalar(Y).addScaledVector(G,ee).addScaledVector(F,A*.8).normalize();re.push(t(d(pe),d(ge,1),[T-N/2,Q,ce,y],[U,$,N/2,u(pe,ge)]))}return re},C=dt(.0035,N/x*.3);for(let I=0;I<=x;I++)if(I&&(T+=D[I][0].distanceTo(D[I-1][0])),I===0&&z[0])R.push(B(0,-1)),W[0][0]=W[0][0].clone().addScaledVector(W[0][1],C),R.push(B(0,0));else if(I===x&&z[1]){let A=W[x][0].clone();W[x][0]=A.clone().addScaledVector(W[x][1],-C),R.push(B(x,0)),W[x][0]=A,R.push(B(x,1))}else R.push(B(I,0));for(let I=0;I+1<R.length;I++)for(let A=0;A<L;A++)g(R[I][A],R[I][(A+1)%L],R[I+1][(A+1)%L],R[I+1][A]);for(let I of[0,1])if(z[I]){let A=R[I?R.length-1:0],[H,F]=W[I?x:0],O=F.clone().multiplyScalar(I?1:-1),G=t(d(H),d(O,1),[(I?1:-1)*N/2,0,0,y],[w,b,N/2,u(H,O)]);for(let U=0;U<L;U++)I?n.push(G,A[U],A[(U+1)%L]):n.push(G,A[(U+1)%L],A[U])}}let _=Ve(0,0,1),v=Ve(0,1,0);{let y=[[-1.293,.292],[-1.288,.24],[-1.27,.18],[-1.236,.092],[-1.18,.008],[-1.1,-.048],[-1,-.084],[-.86,-.112],[-.66,-.138],[-.44,-.158],[-.22,-.172],[0,-.178],[.22,-.172],[.44,-.158],[.66,-.138],[.84,-.114],[.96,-.092],[1.052,-.052],[1.128,.012],[1.194,.102],[1.24,.19],[1.272,.27],[1.29,.335],[1.3,.392]],x=y.length-1,h=E=>{let z=dt(x-1e-6,E*x),u=nc(z),M=z-u,k=R=>y[tt(0,dt(x,R))];return[0,1].map(R=>Cd(k(u-1)[R],k(u)[R],k(u+1)[R],k(u+2)[R],M))},w=E=>.026+.012*tt(0,dt(1,(lo(E)-.8)/.3)),b=E=>{let z=h(tt(0,E-.01)),u=h(dt(1,E+.01)),M=Ta(u[0]-z[0],u[1]-z[1]);return[-(u[1]-z[1])/M,(u[0]-z[0])/M]};m(p(Nd,0),e?40:70,E=>{let z=h(E),u=b(E),M=w(z[0]);return[Ve(z[0]+u[0]*M,z[1]+u[1]*M,0),_]},.0175,.03,{r:.006,h:E=>[.0175+.002*tt(0,lo(E-.5)*2-.93)/.07,w(h(E)[0])]});for(let E of[1,-1])m(p(Nd,E>0?1:2),9,z=>{let u=E>0?1:0,M=z*5.9+.05,k=un(u,M);return[Ve(k[0]-E*(.04-.006*z),k[2]+.012*(1-z),0),_]},.023,.016,{r:.004,shade:z=>c(z.x,z.y)})}[-.855,-.665,-.475,-.285,-.095,.095,.285,.475,.665,.855].forEach((y,x)=>{let h=oc(y);m(p(Bd,x),e?18:30,w=>{let b=w*2-1,E=lo(b)*5.88,z=ns(h,E,or+.0085);if(E<.9){let u=ns(h,.9,or+.0085);z.y=tt(z.y,u.y)}return z.z*=l3(b)||1,lo(b)<.02&&(z.z=0),[z,Ve(1,0,0)]},.0115,.0062,{r:.003,caps:[0,0],shade:w=>c(w.x,w.y)})}),[[0,.83],[.106,.7],[-.106,.69],[.212,.47],[-.212,.48]].forEach(([y,x],h)=>{let w=b=>-.0585+.078*b*b+.002*tr(h*2.1);m(p(u3,h),e?6:12,b=>{let E=(b*2-1)*x;return[Ve(E+.008*tr(h*3),w(E),y*(1-.1*(E/x)**2)),_]},.048,.0065,{r:.0035,shade:(b,E)=>c(b.x,b.y+.03)*(E.y<-.3?.5:1)*(1-.22*tt(0,(lo(b.z)-.2)/.06))})});for(let y of[1,-1])m(p(Bd,y>0?10:11),e?10:18,x=>{let h=(x*2-1)*.74,w=oc(h),b=3,E=6;for(let u=0;u<18;u++){let M=(b+E)/2;un(w,M)[2]<.029?b=M:E=M}let z=ns(w,b,or+.021);return z.y=.029,z.z*=y,[z,v]},.0125,.0065,{r:.003,shade:x=>c(x.x,x.y)});for(let y of[1,-1]){let x=oc(y*pt.x),h=4,w=6;for(let E=0;E<18;E++){let z=(h+w)/2;un(x,z)[2]<pt.y?h=z:w=z}let b=ns(x,h,or+.004).z;m(p(Wd,y>0?1:0),12,E=>[Ve(y*pt.x,pt.y+.003*os((E-.5)*La),(E*2-1)*b),Ve(1,0,0)],pt.w,pt.t,{r:.006,shade:(E,z)=>(z.y<-.3?.42:1)*(1-.34*tt(0,(lo(E.z)-.28)/.13))});for(let E of[1,-1]){let z=Ra(y*pt.x);m(p(Wd,2+(y>0?2:0)+(E>0?1:0)),6,u=>{let M=u*La/2,k=z[2]-pt.y-.012;return[Ve(y*pt.x,pt.y+pt.t+.004+k*(1-os(M))*.92,E*(b-.004-.07*(1-tr(M))+.01*u)),Ve(1,0,0)]},.0095,.009,{r:.003,h:u=>[.0095,.007+.009*tr(u*La)],shade:()=>.86})}}for(let y of[1,-1]){let x=(h,w,b)=>{let E=h,z=ko(6,E),u=Da(E,5.9),M=Ta(u.x,u.z)||1,k=Ve(u.x/M,0,u.z/M);return Ve(z[0]+k.x*w,z[2]+b,tt(.012,z[1]+k.z*w)*y)};m(p(Hd,y>0?0:1),e?30:54,h=>{let w=Da(h,5.9),b=Ta(w.x,w.z)||1;return[x(h,-.0145,.0275),Ve(w.x/b,.12,y*w.z/b)]},.0295,.0265,{r:.007,shade:(h,w)=>{let b=w.z*y<-.3;return w.y<-.4?.5:b?.74:1}}),m(p(m3,y>0?0:1),e?30:54,h=>{let w=Da(h,5.8),b=Ta(w.x,w.z)||1;return[x(h,.0065,-.0165),Ve(0,1,0).addScaledVector(Ve(w.x/b,0,y*w.z/b),-.12)]},.0125,.0085,{r:.006,shade:(h,w)=>w.y<-.4?.72:1})}for(let[y,x,h]of[[1,.945,1.225],[-1,.93,1.262]]){let w=e?5:9,b=e?4:8,E=M=>tt(.003,Ra(y*M)[1]-.03),z=(M,k)=>Ra(y*M)[2]+.03+.008*(1-k*k),u=[];for(let M=0;M<=w;M++){let k=x+(h-x)*M/w,L=[];for(let R=0;R<=b;R++){let D=R/b*2-1,T=M===0?.035*(1-D*D):.035*(1-D*D)*(1-M/w)**2;L.push(t(d(Ve(y*(k+T),z(k,D),D*E(k))),d(Ve(0,1,.06*D).normalize(),1),[y*(k+T),D*E(k),0,p(Od,y>0?0:1)],[E(k),1,1.3,1-.3*tt(0,lo(D)-.72)/.28]))}u.push(L)}for(let M=0;M<w;M++)for(let k=0;k<b;k++)g(u[M][k],u[M][k+1],u[M+1][k+1],u[M+1][k],y<0);m(p(Od,y>0?2:3),e?6:12,M=>{let k=M*2-1;return[Ve(y*(x+.035*(1-k*k)),z(x,k)-.01,k*(E(x)+.006)),v]},.0125,.007,{r:.004,shade:(M,k)=>k.y<-.3?.5:.95})}for(let y of[1,-1]){let h=Ra(.15),w=h[2]+.054,b=y*(h[1]-.016);m(p(Hd,y>0?2:3),4,z=>[Ve(.15+(z-.5)*.17,w+.0045,b),_],.023,.0085,{r:.005});let E=z=>{let u=(z-.5)*1.36*La;return Ve(.15+.024*tr(u)*(1+.1*lo(z-.5)*2),w+.052-.03*os(u),b)};m(p(Pd,0),e?9:16,z=>[E(z),_],.0052,.0046,{r:.0044}),m(p(Pd,1),2,z=>[Ve(.15,w+.008+.016*z,b),_],.0064,.0064,{r:.006})}return Fd.forEach(([y,x,h,w],b)=>m(p(d3,b),e?9:22,E=>[Ve(y+(h-y)*E,Id+.002*tr(E*3.1),x+(w-x)*E),_],.015,.015,{r:.0145,shade:(E,z)=>z.y<-.5?.55:1,h:E=>{let z=tt(0,dt(1,(E-.7)/.13)),u=z*z*(3-2*z),M=tt(0,(E-.965)/.035);return[(.0125+.0025*dt(1,E/.08))*(1-u)+.05*u*(1-.22*M*M),.015*(1-u)+.0052*u]}})),o()}var fn=e=>{let t=String(+e.toFixed(5));return e<0?"("+(/\./.test(t)?t:t+".")+")":/\./.test(t)?t:t+"."},y3=[.17,-.92],Gd=Ad+`
uniform float uBoatLow, uBoatNone;
float halfBreadth(float x){ float q=max(0.,1.-x*x/1.5876); return .4985*pow(q,.8); }

float shadeInBoat(vec3 at,float kind){
  vec2 lean=vec2(${y3.map(fn)}), wave=.0050*(vec2(bnNoise(at.xz*17.),bnNoise(at.zx*15.+7.))-.5)+.0024*(vec2(bnNoise(at.xz*61.+3.),bnNoise(at.zx*57.+11.))-.5), p=at.xz+wave; float in_=-1.;
  float top=.150+.070*at.x*at.x, up=top-at.y; if(up>.012&&kind!=1.&&kind!=5.&&kind!=9.){ vec2 q=p-lean*up; in_=max(in_,q.y-(halfBreadth(q.x)-.046)); }
  up=${fn(pt.y+pt.t)}-at.y; if(up>.030&&kind!=1.){ vec2 q=p-lean*up; in_=max(in_,min(${fn(pt.w)}-abs(abs(q.x)-${fn(pt.x)}),halfBreadth(q.x)-abs(q.y))); }
  up=.150+.110*at.x*at.x-at.y; if(up>.030&&kind!=1.&&kind!=5.&&kind!=9.){ vec2 q=p-lean*up; float w=q.y/max(.05,halfBreadth(q.x)); in_=max(in_,abs(q.x)-.935-.035*(1.-w*w)); }
  up=${fn(Id)}-at.y; if(up>.006&&kind!=11.&&kind!=1.){ vec2 q=p-lean*up;
    ${Fd.map(([e,t,n,o])=>`{ float f=(q.x-(${fn(e)}))/${fn(n-e)}; if(f>.0&&f<1.) in_=max(in_,mix(.0135,.049,smoothstep(.70,.83,f))-abs(q.y-(${fn(t)})-(${fn(o-t)})*f)); }`).join(`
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
`;var $e={c:{value:new K(0,.02,0)},axis:{value:new Se(1,0)},level:{value:.02},heave:{value:0},roll:{value:0},pitch:{value:0},ready:!1};function Ud(e,t={value:.02}){$e.level=t,e.then(n=>{$e.c.value.set(n.center[0],.02,n.center[1]);let o=0,r=[1,0];for(let i of n.polygon)for(let a of n.polygon){let s=a[0]-i[0],d=a[1]-i[1],g=s*s+d*d;g>o&&(o=g,r=[s,d])}$e.axis.value.set(r[0],r[1]).normalize(),$e.ready=!0}).catch(()=>{})}var Vr=e=>2*Math.PI/e;function Vd(e,t=$e.level.value){$e.heave.value=t-.02+.02*Math.sin(e*Vr(4.3))+.008*Math.sin(e*Vr(3.1)+1.3),$e.roll.value=.021*Math.sin(e*Vr(4.7)+.7)+.009*Math.sin(e*Vr(3.3)),$e.pitch.value=.012*Math.sin(e*Vr(3.9)+2)+.005*Math.sin(e*Vr(5)+.4)}function $d(e,t,n){t.updateWorldMatrix(!0,!1);let o=n&&zd(t),r={value:t.matrixWorld.clone().invert()},i=e.onBeforeCompile;e.onBeforeCompile=a=>{i&&i.call(e,a),Object.assign(a.uniforms,{uBoatC:$e.c,uBoatAxis:$e.axis,uBoatHeave:$e.heave,uBoatRoll:$e.roll,uBoatPitch:$e.pitch,uBoatInv:r}),o&&Object.assign(a.uniforms,{uEye:{value:o.eye},uSag:{value:o.sag},uTie:{value:o.tie}}),n||Object.assign(a.uniforms,{uBoatSea:$e.level,uWoodTile:st,uBoatLow:bn,uBoatNone:Et});let s=o?"varying vec3 vLay;":n?"":"varying vec4 vHull, vOak, vOakHalf; varying vec3 vPlank;";a.vertexShader=s+(o?"attribute vec3 cord; uniform vec3 uEye,uSag,uTie;":n?"":"attribute vec4 oak, oakHalf; uniform float uBoatSea;")+`uniform vec3 uBoatC; uniform vec2 uBoatAxis; uniform float uBoatHeave, uBoatRoll, uBoatPitch; uniform mat4 uBoatInv;
`+a.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
      {
        vec3 wpB = (modelMatrix * vec4(transformed, 1.0)).xyz;
        vec3 rB = wpB - uBoatC;
        vec2 across=vec2(-uBoatAxis.y,uBoatAxis.x);
        vec3 spin=vec3(uBoatRoll*uBoatAxis+uBoatPitch*across,0.).xzy;
        ${o?Ld:n?`
          rB+=(cross(spin,rB)+vec3(0.,uBoatHeave,0.))*(1.-smoothstep(.9,2.4,length(rB.xz)));`:`
          vHull.xy=vec2(dot(rB.xz,uBoatAxis),dot(rB.xz,across));
          vHull.w=rB.y; vOak=oak; vOakHalf=oakHalf;
          { vec3 nB=mat3(modelMatrix)*normal; vPlank=vec3(dot(nB.xz,uBoatAxis),nB.y,dot(nB.xz,across)); }
          rB+=cross(spin,rB)+vec3(0.,uBoatHeave,0.);
          vHull.z=rB.y+uBoatC.y-uBoatSea;
          transformedNormal+=cross(mat3(viewMatrix)*spin,transformedNormal);`}
        transformed = (uBoatInv * vec4(rB + uBoatC, 1.0)).xyz;
      }`),a.fragmentShader=s+(n?"":Mr+Gd)+a.fragmentShader.replace("#include <opaque_fragment>",(o?Td:n?"":"outgoingLight=boatPaint(vOak,vOakHalf,vHull,normalize(vPlank));")+`
#include <opaque_fragment>`)},e.customProgramCacheKey=()=>"boat-worn-"+(o?"mooring":n?"rope":"hull-brushed")}var{sin:mn,cos:rs,PI:w3,abs:as,min:b3,max:_3}=Math,Co=(e,t,n)=>new K(e,t,n),rc=w3*2,Qt={s:[-2.735,2.7],t:.446,top:.342,thick:.058},Fo={t:.335,w:.083,y:[.118,.283]},Ht={t:.372,w:.078,y:[.34,.418]},Io={r:.086,top:.876,foot:-1.25},qo={r:.097,top:.868,tie:.735},ac={s:.092,t:.052,foot:-1.15},to={s:.128,w:.04,y:[.04,.116],t:.7},An={s:-2.894,w:.146,t:.392,top:.186},Kd=200,ic=150,sc=100,S3=()=>{let e=[],[t,n]=Qt.s,o=29,r=t,i=Array.from({length:o},(d,g)=>.15+.062*_n(g+3)),a=Array.from({length:o-1},(d,g)=>.007+.01*_n(g+71)),s=(n-t-a.reduce((d,g)=>d+g,0))/i.reduce((d,g)=>d+g,0);return i.forEach((d,g)=>{e.push({s:r+d*s/2,w:d*s/2,k:g}),r+=d*s+(a[g]||0)}),e};function Xd(e=!1){let{piece:t,bolt:n,put:o,index:r,mesh:i}=Er(Co(1,1,1),e,Kd),[a,s]=ot.centre,[d,g]=ot.axis,p=Co(d,0,g),c=Co(-g,0,d),f=Co(0,1,0),l=(x,h,w)=>Co(a+d*x-g*h,w,s+g*x+d*h),m=1;for(let x of[-1,1])t(m++,l(Qt.s[0]+.035,x*Fo.t,(Fo.y[0]+Fo.y[1])/2),l(Qt.s[1]-.04,x*Fo.t,(Fo.y[0]+Fo.y[1])/2),f,(Fo.y[1]-Fo.y[0])/2,Fo.w,{rows:14,r:.012,dark:(h,w)=>h>.02?.62:w*x>0?.8:.92});m=10;for(let{s:x,w:h,k:w}of S3()){let b=u=>_n(w*7+u)-.5,E=Qt.top-Qt.thick/2+.004*b(1),z=Qt.t;t(m++,l(x+.006*b(2),-z+.02*b(3),E+.003*b(4)),l(x-.006*b(2),z+.02*b(5),E-.003*b(4)),p,h,Qt.thick/2,{rows:9,r:.009,dark:(u,M,k,L)=>as(k)>z-.014?.5:(as(L)>.5?.5:1)*(M>0?.55:1)})}m=50;for(let x of[-1,1]){let h=x<0?.42:-.36,w=(Ht.y[0]+Ht.y[1])/2;for(let[b,E]of[[Qt.s[0]-.012,h-.004],[h+.004,Qt.s[1]+.012]]){let z=_n(m*3)-.5;t(m++,l(b,x*Ht.t+.006*z,w),l(E,x*Ht.t-.006*z,w+.003*z),c,Ht.w,(Ht.y[1]-Ht.y[0])/2,{rows:16,r:.013,dark:(M,k)=>k>.01?.66:1});let u=Math.round((E-b)/.85);for(let M=0;M<u;M++)n(l(b+(E-b)*(M+.5)/u+.05*(_n(m*5+M)-.5),x*Ht.t,Ht.y[1]-6e-4),f,m*9+M-450)}}m=60;for(let x of[-1,1])for(let h of[-1,1])t(m++,l(x*ot.end[0],h*ot.end[1],ac.foot),l(x*ot.end[0],h*ot.end[1],Fo.y[0]+.004),p,ac.s,ac.t,{rows:6,r:.012,dark:(w,b,E)=>E>.52?.62:1});for(let x of[-1,1])t(m++,l(x*to.s,-to.t-.012*x,(to.y[0]+to.y[1])/2),l(x*to.s,to.t-.01*x,(to.y[0]+to.y[1])/2),p,to.w,(to.y[1]-to.y[0])/2,{rows:9,r:.01,dark:(h,w,b)=>as(b)<.44?.52:1});let _=60;for(let x of[-1,1])for(let h of[-1,1])n(l(x*(to.s+to.w-4e-4),h*ot.middle,.078),p.clone().multiplyScalar(x),_++);m=66,t(m++,l(Qt.s[0]+.023,-.417,.112),l(Qt.s[0]+.023,.417,.112),f,.171,.02,{rows:4,r:.006,dark:x=>x>.15?.5:x<-.02?.7:.88}),t(m++,l(An.s,-An.t,An.top-.12),l(An.s-.008,An.t-.012,An.top-.124),p,An.w,.12,{rows:4,r:.017,wear:1.4,dark:(x,h)=>x>An.w-.03?.56:h>.02?.74:1}),m=sc;let v=[[.01,-.006],[-.008,.01]];[-1,1].forEach((x,h)=>t(m++,l(0,x*ot.middle,Io.foot),l(v[h][0],x*ot.middle+v[h][1],Io.top-.02*h),p,Io.r,Io.r,{round:!0,taper:.045,rows:14,r:.014,dark:(w,b,E)=>{let z=(Io.foot+Io.top)/2+E;return z<.42&&z>.1&&b*x<0?.74:1}}));let[S,y]=ot.mooring;t(m++,l(S,y,Io.foot),l(S-.004,y+.006,qo.top),p,qo.r,qo.r,{round:!0,taper:.03,rows:14,r:.016,dark:(x,h,w)=>{let b=(Io.foot+qo.top)/2+w;return as(b-qo.tie+.03)<.075?.66:1}});{let h=e?40:76,w=e?5:8,b=qo.r*.985+.0135*.82,E=2.62,z=Math.atan2(.48-y,2.645-S),u=[],M=0,k=null,L=null;for(let T=0;T<=h;T++){let W=T/h,N=z-W*E*rc,B=Co(S+rs(N)*(b+.004*mn(W*40)),y+mn(N)*(b+.004*mn(W*40)),qo.tie-.003-W*E*.0135*1.92+.004*mn(N*2+1));u.push(B)}{let T=u[h],W=z-E*rc,N=Co(rs(W),mn(W),0),B=Co(mn(W),-rs(W),0);for(let C=1;C<=10;C++){let I=C/10;u.push(T.clone().addScaledVector(N,.016*mn(I*2.4)).addScaledVector(B,.04*mn(I*1.6)).add(Co(0,0,-.19*I*(.45+.55*I))))}}let R=[];u.forEach((T,W)=>{let N=l(T.x,T.y,T.z),B=u[b3(W+1,u.length-1)],C=u[_3(W-1,0)],I=l(B.x,B.y,B.z).sub(l(C.x,C.y,C.z)).normalize(),A=Co(0,0,0);L=(L||f.clone()).addScaledVector(I,-(L||f).dot(I)).normalize(),A.crossVectors(I,L),k&&(M+=N.distanceTo(k)),k=N;let H=W===u.length-1,F=W>u.length-3?1.22:1;for(let O=0;O<w;O++){let G=O/w*rc,U=L.clone().multiplyScalar(rs(G)).addScaledVector(A,mn(G));R.push(o(N.clone().addScaledVector(U,.0135*(H?.55:F)),U,[M,G,0,ic],[.0135,.0135,1,W<h?.86:1]))}});for(let T=0;T+1<u.length;T++)for(let W=0;W<w;W++){let N=R[T*w+W],B=R[T*w+(W+1)%w],C=R[(T+1)*w+W],I=R[(T+1)*w+(W+1)%w];r.push(N,B,C,B,I,C)}let D=(u.length-1)*w;for(let T=1;T+1<w;T++)r.push(R[D],R[D+T+1],R[D+T])}return i()}var jd=[.04,-.92],E3=`
uniform sampler2D uWoodTile; uniform float uPierLow, uPierNone, uPierHour;

float shadeOnBoards(vec2 q,float y){
  const vec2 lean=vec2(${jd[0]},${jd[1].toFixed(3)}); q+=.007*(vec2(bnNoise(q*13.),bnNoise(q.yx*11.+5.))-.5)+.003*(vec2(bnNoise(q*47.),bnNoise(q.yx*43.+5.))-.5);
  float up=${Ht.y[1].toFixed(3)}-y,in_=-1.; if(up>.010) in_=min(q.y-(${(Ht.t-Ht.w).toFixed(4)}+lean.y*up),${(Ht.t-Ht.w).toFixed(4)}-q.y);

  vec2 a=q-vec2(0.,${ot.middle}); float t=clamp(dot(a,lean)/dot(lean,lean),0.,max(0.,${(Io.top-.02).toFixed(3)}-y)); if(q.y<${ot.middle}) in_=max(in_,${Io.r}-length(a-lean*t));
  a=q-vec2(${ot.mooring}); t=clamp(dot(a,lean)/dot(lean,lean),0.,max(0.,${qo.top.toFixed(3)}-y)); if(q.y<${ot.mooring[1]}) in_=max(in_,${qo.r}+.012*step(abs(t-${(qo.tie-Qt.top-.03).toFixed(3)}),.05)-length(a-lean*t));
  return in_;
}
vec3 pierWood(vec4 o,vec4 h,vec3 n,vec3 at,float sea){
  float id=floor(o.w+.5),px=max(length(dFdx(o.xyz)),length(dFdy(o.xyz))),near=1.-smoothstep(.0012,.0060,px),fine=1.-smoothstep(.0025,.0090,px),soft=max(.0008,.6*px),shade=mix(.42,1.,smoothstep(.2,1.,h.w));
  if(id>${Kd-.5}){
    float a=o.z,rust=smoothstep(.52,.58,bnNoise(vec2(cos(a),sin(a))*o.y*150.+id*7.)),rim=smoothstep(.0190,.0200,o.y)*(1.-smoothstep(.0205,.0225,o.y));
    vec3 c=mix(vec3(.088,.070,.054),vec3(.104,.062,.036),rust)*(1.30-.40*smoothstep(.0,.020,o.y)); c=mix(c,vec3(.300,.215,.150),.6*near*smoothstep(.80,.86,dot(normalize(n),normalize(vec3(.62,.64,.45))))*step(o.y,.0180)); return c*(1.-.66*rim);
  }
  if(id>${ic-.5}&&id<${ic+.5}){
    float lay=(o.x*150.+o.y*3.)/6.2832+.34*bnNoise(vec2(o.x*21.,o.y*2.)),k=fwidth(lay),st=abs(fract(lay)-.5)*2.,far=smoothstep(.22,.60,k),w=max(.03,1.2*k),yarn=bnNoise(vec2(lay*9.+o.y*4.,o.y*7.-o.x*60.));
    float cleft=1.-smoothstep(.10,.10+w,st), back=smoothstep(.52-w,.52+w,st+.13*(yarn-.5)); vec3 c=vec3(.215,.132,.064)*(.84+.32*yarn); c=mix(c,vec3(.370,.250,.135)*(.88+.26*yarn),back*.8); c=mix(c,vec3(.052,.031,.022),cleft*.9);
    return mix(c,vec3(.225,.143,.074),far)*shade;
  }
  bool round_=id>${sc-.5}&&id<${sc+9.5}, plank=id>9.5&&id<49.5, kerb=id>49.5&&id<59.5;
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
  if(at.y<${(Qt.top+.012).toFixed(3)}&&at.y>${(Qt.top-.02).toFixed(3)}||kerb){ float in_=shadeOnBoards(q,at.y); lit*=1.-smoothstep(-soft,soft,in_); }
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
`;function Yd(e,t){let n=e.onBeforeCompile;e.onBeforeCompile=o=>{n.call(e,o),Object.assign(o.uniforms,{uPierSea:t,uWoodTile:st,uPierLow:bn,uPierNone:Et,uPierHour:yr}),o.vertexShader=`attribute vec4 oak, oakHalf; varying vec4 vOak, vOakHalf;
`+o.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vOak=oak; vOakHalf=oakHalf;`),o.fragmentShader=`uniform float uPierSea; varying vec4 vOak, vOakHalf;
`+If+Mr+E3+o.fragmentShader.replace("#include <opaque_fragment>",`outgoingLight=pierWood(vOak,vOakHalf,vSceneNormal,vSceneWorld,uPierSea);
#include <opaque_fragment>`)},e.customProgramCacheKey=()=>"pier-cut-planes"}function Zd(e,t){let{geometry:n}=e,{position:o,normal:r}=n.attributes;e.updateWorldMatrix(!0,!1);let i=e.matrixWorld.elements;if(Math.abs(i[1])+Math.abs(i[9])+Math.abs(i[4])+Math.abs(i[6])>.001||i[5]<=0)return;let a=1.538,s=.31,d=a+s,g=0;for(let p=0;p<o.count;p++){let c=o.getY(p)*i[5]+i[13];if(c>d||c<a-.002)continue;let f=o.getX(p)*i[0]+o.getZ(p)*i[8]+i[12],l=o.getX(p)*i[2]+o.getZ(p)*i[10]+i[14],m=a-t(f,l)+.045;if(!(m<=0||m>.61)){if(o.setY(p,o.getY(p)-m*(d-c)/(s*i[5])),r){let _=r.getX(p),v=r.getY(p)/(1+m/s),S=r.getZ(p),y=1/Math.max(1e-4,Math.sqrt(_*_+v*v+S*S));r.setXYZ(p,_*y,v*y,S*y)}g++}}return g&&(o.needsUpdate=!0,r&&(r.needsUpdate=!0),n.boundingBox=null,n.computeBoundingSphere()),g}function Jd(e,t,n,o,r,i){let a=e.position,s=e._root3q,d=o.elements,g=a.array,p=s.array;if(!(g instanceof Int16Array&&a.normalized&&p instanceof Int16Array))return()=>null;let c=a.isInterleavedBufferAttribute?a.data.stride:a.itemSize,f=a.offset||0,l=n.x/32767,m=n.y/32767,_=n.z/32767,v=d[0]/32767,S=d[5]/32767,y=d[10]/32767,x=r<=2.04?[2.04]:[1,4,8];function h(w,b,E,z,u,M,k){for(let L=w;L<b;L++){let R=t[L],D=t[L+1];if(R===D)continue;let T=p[R*4+3]*(8/32767);if(!T)continue;let W=d[12]+p[R*4]*v,N=d[13]+p[R*4+1]*S,B=d[14]+p[R*4+2]*y,C=(p[4*R]+32768>>11)*32+(p[4*R+2]+32768>>11),I=E[C];if(!I){I=new Float64Array(2+x.length*4);for(let re=0;re<I.length;re+=2)I[re]=1/0,I[re+1]=-1/0;E[C]=I,I.number=z.push(I)-1}k[L-w]=I.number,u[0]=Math.min(u[0],W),u[2]=Math.min(u[2],B),M[0]=Math.max(M[0],W),M[2]=Math.max(M[2],B);let A=0,H=0,F=0,O=0,G=0,U=0;for(let re=R*c+f,Z=D*c+f;re<Z;re+=c){let J=g[re],ae=g[re+2];A=Math.min(A,J),H=Math.max(H,J),F=Math.min(F,ae),O=Math.max(O,ae);let te=g[re+1];G=Math.min(G,te),U=Math.max(U,te)}let $=m*Math.min(1,T);I[0]=Math.min(I[0],N+G*$),I[1]=Math.max(I[1],N+U*$);for(let re=0;re<x.length;re++){let Z=Math.min(T,x[re]),J=2+re*4;I[J]=Math.min(I[J],W+A*l*Z),I[J+1]=Math.max(I[J+1],W+H*l*Z),I[J+2]=Math.min(I[J+2],B+F*_*Z),I[J+3]=Math.max(I[J+3],B+O*_*Z)}}}return(w,b)=>{let E=[],z=x.map(()=>[]),u=[1/0,0,1/0],M=[-1/0,0,-1/0],k=new Uint16Array(b-w);h(w,b,[],E,u,M,k);for(let L of E)for(let R=0;R<x.length;R++){let D=new Ze,T=2+R*4;D.min.set(L[T]-.39,L[0]-.19,L[T+2]-.39),D.max.set(L[T+1]+.39,L[1]+.02,L[T+3]+.39),z[R].push(D)}return{min:u,max:M,groups:z,knobs:i,tileOf:k}}}var Qd=e=>/^WEB_island_mat$|^WEB_HM_shore_/.test(e.material.name)||/^path_|step_stone$/.test(e.name),ep={path_shale:.08,path_grass:.07,rod_fittings:.08},Ba=[],$r=new vo;function tp(e){return Ba.length=0,e.traverse(t=>{t.isMesh&&(ep[t.name]||t.userData.within)&&Ba.push(t)}),Ba}function lc(e,t,n){let o=e.geometry;return o.boundingSphere||o.computeBoundingSphere(),$r.copy(o.boundingSphere).applyMatrix4(e.matrixWorld),e.userData.within?Math.hypot($r.center.x-t.x,$r.center.z-t.z)-$r.radius>e.userData.within:$r.center.distanceTo(t)-$r.radius>ep[e.name]*n}function op(e,t,n,o=()=>null,r=()=>[],i=null,a=()=>null,s=()=>null){let d=new Te,g=new Ot,p=[],c=new Te,f=new Ot,l=new K,m=new Se,_=0,v=[];function S(M,k,L,R){let D=v[_-1]||={at:new Te().makeScale(0,0,0),look:null,block:null,bank:null,n:0};return k&&D.look&&D.at.equals(M)&&D.block===L&&D.bank===R&&(!L||L.solid)||(D.n++,D.at.copy(M),D.look=k,D.block=L,D.bank=R),D.n}let y=Ri(new Te),x=new Map;function h(M,k){if(!M||!k)return M||k||null;let L=x.get(k);return(!L||L.bank!==M)&&x.set(k,L={bank:M,hides:R=>M.hides(R)||k.hides(R)}),L}function w(){for(;p.length;)p.pop().isolaOccluded=!1}function b(M,k=!1){if(i)for(let L of i.bodies)L.mesh.isolaRanges=!k&&M>0&&L.shown?.[M-1]||null;for(let L of t)L.mesh.isolaRanges=M>0&&L.runs?.[M-1]?.live?L.runs[M-1]:null}let E=e.onBeforeRender,z=e.onAfterShadows,u=e.onAfterRender;return e.onBeforeRender=function(M,k,L){E.apply(this,arguments),_++;let R=n.bladeView!==!1&&!n.lodRangeOff&&L.isPerspectiveCamera&&!L.isArrayCamera;R&&g.setFromProjectionMatrix(d.multiplyMatrices(L.projectionMatrix,L.matrixWorldInverse));let D=R&&n.houseHides!==!1?o(L):null,T=R&&n.bankHides!==!1?s(L):null,W=h(T,D),N=n.bankBodies!==!1&&T?.things||null,B=R&&i?a(L):null,C=S(d,R,D,T);for(let H of t){let{mesh:F,c:O,width:G}=H;if(!O.cells)continue;let U=(H.runs||=[])[_-1]||={starts:new Int32Array(O.cells.first.length),counts:new Int32Array(O.cells.first.length),count:0,live:!1};if(U.live=!n.lodRangeOff,!U.live||!F.visible||F.isolaOccluded)continue;let $=O.cells.groups[G];(U.sight!==C||U.boxes!==$||U.culled!==F.frustumCulled||!z1(U.pass,H.pass))&&(L1(H,$,R&&F.frustumCulled?g:null,F.frustumCulled?W:null,U),U.sight=C,U.boxes=$,U.culled=F.frustumCulled,U.pass=H.pass),!U.count&&R&&F.frustumCulled&&(F.isolaOccluded=!0,p.push(F))}let I=null;if(i)for(let H of i.bodies){let{mesh:F}=H,O=H.shown||=[];R&&H.frame&&H.frame!==I&&(I=H.frame,f.setFromProjectionMatrix(c.copy(H.frame).invert().premultiply(d)),M?.getDrawingBufferSize&&n.roomLevels!==!1?(l.setFromMatrixPosition(L.matrixWorld).applyMatrix4(H.frame),l.grain=R1.px/(.5*L.projectionMatrix.elements[5]*M.getDrawingBufferSize(m).y)):l.grain=0),R&&F.userData.early&&F.visible&&F.onBeforeRender(M,k,L);let G=R&&n.bodyRuns!==!1&&F.visible&&!F.isolaOccluded?i.pass(H,_-1,H.frame?f:g,H.indoors?B:h(H.frame||Qd(F)?null:N,H.house&&D?.solid?n.houseSelf===!1?null:D.self||null:D),H.frame?l:null,B||D&&!D.solid?0:C):null;O[_-1]=G,G&&!G.count&&(F.isolaOccluded=!0,p.push(F))}if(R&&Ba.length&&M?.getDrawingBufferSize&&n.faint!==!1){l.setFromMatrixPosition(L.matrixWorld);let H=.5*Math.abs(L.projectionMatrix.elements[5])*(M.getRenderTarget()?.height||M.getDrawingBufferSize(m).y);for(let F of Ba)F.visible&&!F.isolaOccluded&&lc(F,l,H)&&(F.isolaOccluded=!0,p.push(F))}let A=h(N,D?.solid?D:null);if(A)for(let{mesh:H,drift:F}of r())(A===D||!Qd(H))&&H.visible&&!H.isolaOccluded&&H.geometry.boundingBox&&A.hides(y.local(H,F))&&(H.isolaOccluded=!0,p.push(H));b(_,!0)},e.onAfterShadows=function(){w(),b(_),z&&z.apply(this,arguments)},e.onAfterRender=function(){u&&u.apply(this,arguments),_=Math.max(0,_-1),b(_)},()=>{w(),_=0,b(0)}}var M3=e=>e!==0&&(e&1)===0,np=(e,t)=>e?t?Math.max(2,e&-2):e|1:0,rp=(e,t,n)=>(e===4||e===6)&&t.length===(e-2)*3&&n.startsWith(t.join()+",");function ap(e,t,n,o,r,i){if(e.getY(t+n-1)===e.getY(t)&&e.getX(t+n-1)===e.getX(t))return 0;let a=o+Math.min(e.getY(t),e.getY(t+1))*i.y-r;if(!(a>.05&&a<.8))return 0;for(let s=t;s<t+2;s++)e.setY(s,e.getY(s)-(a+.02)/i.y);return a}function ip(e,t,n,o,r){let i=1/0,a=-1/0;for(let d=t;d<t+n;d++){let g=e.getY(d);g<i&&(i=g),g>a&&(a=g)}let s=o+i*r;return s>.03&&s<1&&(a-i)*r>.02?s+.02:0}function sp(e,t,n,o,r){if(!(o>.05&&o<1))return 0;let i=1/0,a=-1/0;for(let s=t;s<t+n;s++){let d=e.getY(s);d<i&&(i=d),d>a&&(a=d)}if(o+i*r>.06||(a-i)*r<.02)return 0;for(let s=t;s<t+n;s++)e.setY(s,e.getY(s)+o/r);return o}function lp(e,t,n){let o=r=>Math.max(-32767,Math.min(32767,Math.round(r)));for(let r=0;r<t.length;r++){let i=3*(t[r]+n[r]-2),a=i+3,s=i-6,d=i-3,g=0,p=0;for(let f=0;f<3;f++){let l=e[i+f]+e[a+f]-e[s+f]-e[d+f],m=e[a+f]-e[i+f];g+=l*l/4,p+=m*m}let c=Math.min(.8,.9*Math.sqrt(p)/Math.max(1,Math.sqrt(g)));for(let f=0;f<3;f++){let l=(e[i+f]+e[a+f])/2,m=l+c*(l-(e[s+f]+e[d+f])/2),_=.03*(e[a+f]-e[i+f]);e[i+f]=o(m-_),e[a+f]=o(m+_)}}}var k3=.27,z3=.23,cc=.22;function cp(e,t,n,o){let r=0,i=[0,0,0,0];for(let a=n;a<o;){if(!M3(t[a*4+3])){a++;continue}let s=a*3;a+=8;let d=0,g=0,p=!1,c=0,f=0,l=0,m=0,_=0,v=0;for(let w=0;w<4;w++){let b=s+w*6,E=e[b+3]-e[b],z=e[b+4]-e[b+1],u=e[b+5]-e[b+2],M=(e[b]+e[b+3])/2,k=(e[b+1]+e[b+4])/2,L=(e[b+2]+e[b+5])/2;i[w]=Math.sqrt(E*E+z*z+u*u),i[w]>g&&(g=i[w]),w&&(d+=Math.sqrt((M-m)**2+(k-_)**2+(L-v)**2),E*c+z*f+u*l<0&&(p=!0)),c=E,f=z,l=u,m=M,_=k,v=L}if(!d||!p&&g<=k3*d&&i[3]<=cc*1.6*g)continue;r++;let S=Math.min(1,z3*d/g),y=0,x=0,h=0;for(let w=0;w<4;w++){let b=s+w*6,E=(e[b+3]-e[b])*y+(e[b+4]-e[b+1])*x+(e[b+5]-e[b+2])*h<0?-1:1,z=E*.5*S*(w===3&&i[3]>cc*g?cc*g/i[3]:1);for(let u=0;u<3;u++){let M=(e[b+u]+e[b+u+3])/2,k=z*(e[b+u+3]-e[b+u]);e[b+u]=Math.round(M-k),e[b+u+3]=Math.round(M+k)}y=e[b+3]-e[b],x=e[b+4]-e[b+1],h=e[b+5]-e[b+2]}}return r}async function fp(e,t,n,o){let r=new Uint32Array(e.count+1),i=new Uint16Array(e.count),a=0;for(let s=0;s<e.count;s++){s&&!(s&16383)&&await o();let d=e.getX(s);r[s+1]=r[s]+d,i[s]=Math.round(t.getX(s)*65535),(!n||i[s]<32768||i[s]===65535)&&(a+=d)}return{fileStart:r,bph:i,capacity:a}}async function up(e,t,n,o,r=!1){let i=e.position,a=e.color,s=e._height4;if(Object.keys(e).length!==3||!i?.normalized||!a?.normalized||!s?.normalized||i.itemSize!==3||a.itemSize!==3||s.itemSize!==4||i.data?.stride!==4||a.data?.stride!==4||i.offset||a.offset||s.isInterleavedBufferAttribute||i.count!==a.count||i.count!==s.count||!(i.array instanceof Int16Array&&a.array instanceof Uint8Array&&s.array instanceof Uint8Array))return null;let d=i.array,g=a.array,p=s.array,c=t.length-1,f=t[c],l=r||f===i.count,m=l?d:new Int16Array(3*f),_=l?g:new Uint8Array(4*f);function v(S,y){let x=3*t[S],h=4*t[S];for(let w=S;w<y;w++){let b=4*t[w+1];for(let E=4*n[w];h<b;E+=4)m[x++]=d[E],m[x++]=d[E+1],m[x++]=d[E+2],_[h++]=g[E],_[h++]=g[E+1],_[h++]=g[E+2],_[h++]=p[E]}}for(let S=0;S<c;S+=8192)S&&await o(),v(S,Math.min(S+8192,c));return{position:new we(m.subarray(0,3*f),3,!0),paint(S,y,x){let h=new Y0(_.subarray(4*y,4*x),4);S.setAttribute("color",new sa(h,3,0,!0)),S.setAttribute("_height4",new sa(h,1,3,!0))}}}var L3=2.823529411764706,T3=2,R3=130,fc=e=>(e=Math.imul(e^e>>>15,739982445),e=Math.imul(e^e>>>12,695872825),((e^e>>>15)>>>0)/4294967296);function mp(e,t,n=0,o=65536){let{nb:r,cnt:i,pat:a,root:s,phase:d,pos:g,hf:p,col:c}=e,f=new Uint32Array(r+1),l=new Map,m=new Map;for(let w=0;w<r;w++)f[w+1]=f[w]+i[w];let _=w=>a[w]*16+i[w],v=(w,b)=>(w+512)*1024+b+512,S=w=>[s[w*3]*1,s[w*3+2]*.68];for(let w=0;w<r;w++)if(d[w]<t){let[b,E]=S(w),z=v(Math.floor(b/256),Math.floor(E/256)),u=l.get(z);u||l.set(z,u=[]),u.push(w),u=m.get(_(w)),u||m.set(_(w),u=[]),u.push(w)}let y=new Float32Array(r);for(let w=0;w<r;w++)if(d[w]<t){let b=255;for(let E=f[w];E<f[w+1];E++)b=Math.min(b,p[E*4]);y[w]=b*L3}let x=(w,b,E)=>{let z=s[w*3+1]*.033,u=Math.floor(b/256),M=Math.floor(E/256),k=0,L=0;for(let R=u-1;R<=u+1;R++)for(let D=M-1;D<=M+1;D++)for(let T of l.get(v(R,D))||[]){if(y[T]>600)continue;let W=s[T*3]*1-b,N=s[T*3+2]*.68-E,B=1/(W*W+N*N+900);k+=B*(s[T*3+1]*.033-y[T]),L+=B}return L?z-k/L:0},h=0;for(let w=0;w<r;w++){if(d[w]<t||d[w]>=o)continue;let[b,E]=S(w),z=fc(n+w),u=fc(n+w+1540483477),M=z*6.283185307179586,k=380+380*u,L=b+k*Math.cos(M),R=E+k*Math.sin(M),D=_(w),T=-1,W=1/0,N=Math.floor(L/256),B=Math.floor(R/256),C=x(w,b,E);if(C>R3)continue;for(let U=0;U<=3&&(U-1)*256<W;U++)for(let $=N-U;$<=N+U;$++)for(let re=B-U;re<=B+U;re++)if(Math.max(Math.abs($-N),Math.abs(re-B))===U)for(let Z of l.get(v($,re))||[]){if(_(Z)!==D)continue;let J=Math.hypot(s[Z*3]*1-L,s[Z*3+2]*.68-R)+T3*Math.abs(y[Z]-C);J<W&&(W=J,T=Z)}if(T<0){let U=m.get(D);if(!U)continue;T=U[Math.floor(u*U.length)]}let I=(fc(n+w+461845907)-.5)*.9,A=Math.cos(I),H=Math.sin(I),F=f[w]*4,O=f[T]*4,G=i[w]*4;for(let U=0;U<G;U+=4){let $=g[O+U],re=g[O+U+2];g[F+U]=Math.round(A*$+H*re),g[F+U+1]=g[O+U+1],g[F+U+2]=Math.round(A*re-H*$),p[F+U]=p[O+U],c[F+U]=c[O+U],c[F+U+1]=c[O+U+1],c[F+U+2]=c[O+U+2]}h++}return h}var pc="ISOLA_meadow_codec",A3=843271497,mc=11,is=1<<mc,dp=1<<23,ss=64,dc=ss+88,D3=0,B3=1,H3=11,N3=12,W3=13,O3=14,P3=24,xp=32,gp=xp+128,yp=gp+64,wp=yp+48,pp=wp+8;var hp=e=>e>>>1^-(e&1),C3=255/720,bp=8192,ms=32768,F3=e=>{let t=Math.imul(e^e>>>16^1013904242,73244475);return t=Math.imul(t^t>>>15,739982445),t^=t>>>14,(t>>>8)%65535};function ls(e,t,n){e[t]=n-.5,e[t+1]=n+.5}function fs(e,t,n,o){return Math.round((n-(e[t]+e[t+1])*.5)*o)}function cs(e,t,n,o,r){let i=fs(e,t,n,r),a=n-.5-i*o,s=n+.5-i*o,d=a>e[t]?a:e[t],g=s<e[t+1]?s:e[t+1];return d<g?(e[t]=d,e[t+1]=g,!0):(e[t]=a,e[t+1]=s,!1)}var I3=(e,t)=>e>>t&1&&e>>t+1===0;function uc(e,t,n,o,r,i,a){let s=new Float64Array(2),d=!1;for(let g=0;g<n;g++){if(I3(a,g))continue;if(!d){ls(s,0,e[(t+g)*4+o]),d=!0;continue}let p=e[(t+g)*4+o],c=fs(s,0,p,i),f=Math.round(c*r+s[0]),l=Math.round(c*r+s[1]);if(p!==f&&(p!==l||l===f)||!cs(s,0,p,r,i))return 0}return 1}function q3(e,t,n){let o=255;for(let i=0;i<n;i++)e[(t+i)*4]<o&&(o=e[(t+i)*4]);let r=0;for(let i=0;i<n;i++)e[(t+i)*4]===o&&(r|=1<<i);return r}function G3(e,t,n,o){let{nb:r,cnt:i,pat:a,root:s}=n,d=0,g=0,p=0;for(let f=0;f<r;f++){if(o.upTo&&n.phase[f]>=o.upTo)continue;let l=i[f]=e.res(D3,8,i[f]);a[f]=e.res(B3+(l<9?l:9),0,a[f]),d=s[f*3]=e.res(H3,d,s[f*3]),g=s[f*3+1]=e.res(N3,g,s[f*3+1]),p=s[f*3+2]=e.res(W3,p,s[f*3+2])}let c=new Uint32Array(r+1);for(let f=0;f<r;f++)c[f+1]=c[f]+i[f];vp(e,n,o,c,!0),t&&vp(t,n,o,c,!1)}function vp(e,t,n,o,r){let{nb:i,cnt:a,pat:s,phase:d,pos:g,hf:p,col:c}=t,f=e.enc,l=n.w,m=n.cw,_=n.cs,v=[n.step[0],n.step[2],n.step[1]],S=v.map(M=>1/M),y=new Float64Array(24),x=new Float64Array(32),h=new Float64Array(6),w=new Float64Array(3),b=[];for(let M of Object.keys(l)){let k=new Float64Array(256);l[M].forEach((L,R)=>{L&&L.forEach((D,T)=>D.forEach((W,N)=>{k[(R*4+T)*8+N]=W}))}),b[M]=k}let E=128,z=128,u=128;for(let M=0;M<i;M++){if(d[M]<bp!==r)continue;let k=o[M],L=a[M],R=s[M],D=R===0&&L===8?0:1,T=b[R],W=m[R],N=e.res(O3+(L<9?L:9),3,f?q3(p,k,L):0),B=e.res(P3+D,5,f?uc(g,k,L,0,v[0],S[0],N)|uc(g,k,L,1,v[1],S[1],N)<<1|uc(g,k,L,2,v[2],S[2],N)<<2:0),C=0,I=0,A=0,H=!1;for(let G=0;G<L;G++){let U=(k+G)*4,$=N>>G&1,re=$&&N>>G+1===0,Z=xp+(D*8+(G<7?G:7))*8;if(re)g[U]=e.res(Z+6,-C,g[U]),g[U+2]=e.res(Z+6,-A,g[U+2]),g[U+1]=e.res(Z+6,-I,g[U+1]);else{if(G===0)w[0]=0,w[1]=0,w[2]=0;else if(T){let ne=y[0],xe=y[1],X=y[2],Y=G*32;for(let ee=1;ee<G;ee++){let Q=x[ee*4],ce=x[ee*4+1],pe=x[ee*4+2],ge=T[Y+ee-1],me=T[Y+8+ee-1];ne+=ge*Q-me*pe,X+=ge*pe+me*Q,xe+=T[Y+16+ee-1]*ce+T[Y+24+ee-1]*x[ee*4+3]}w[0]=ne,w[1]=xe,w[2]=X}else w[0]=y[(G-1)*3],w[1]=y[(G-1)*3+1],w[2]=y[(G-1)*3+2];for(let ne=0;ne<3;ne++){let xe=U+ne;if(H&&B>>ne&1){let X=v[ne],Y=e.res(Z+3+ne,fs(h,ne*2,w[ne],S[ne]),f?fs(h,ne*2,g[xe],S[ne]):0),ee=Y*X+h[ne*2],Q=Y*X+h[ne*2+1],ce=Math.round(ee),pe=Math.round(Q);if(ce===pe)g[xe]=ce;else{let ge=(ce+.5-ee)/(Q-ee),me=ge<0?0:ge>=1?7:Math.floor(ge*8);g[xe]=ce+e.res(wp+me,0,g[xe]-ce)}}else g[xe]=e.res(Z+ne,Math.round(w[ne]),g[xe])}}let J=g[U],ae=g[U+1],te=g[U+2];if(y[G*3]=J,y[G*3+1]=ae,y[G*3+2]=te,G){let ne=J-y[0],xe=te-y[2];x[G*4]=ne,x[G*4+1]=ae-y[1],x[G*4+2]=xe,x[G*4+3]=Math.sqrt(ne*ne+xe*xe)}$&&(C+=J,I+=ae,A+=te),!re&&(H?(B&1&&cs(h,0,J,v[0],S[0]),B&2&&cs(h,2,ae,v[1],S[1]),B&4&&cs(h,4,te,v[2],S[2])):(ls(h,0,J),ls(h,2,ae),ls(h,4,te),H=!0))}let F=-1;for(let G=0;G<L;G++){let U=(k+G)*4,$=N>>G&1,re=gp+(D*8+(G<7?G:7))*4,Z;if($&&F>=0)Z=e.res(re,F,p[U]);else{let J=-1,ae=-1;for(let ne=G-1;ne>=0;ne--){let xe=p[(k+ne)*4];if(xe>0&&xe<255){J=ne;break}ae<0&&(ae=ne)}let te=J>=0?1:2;if(J<0&&(J=ae),J>=0){let ne=Math.round(p[(k+J)*4]+C3*(y[G*3+1]-y[J*3+1]));ne=ne<0?0:ne>255?255:ne,Z=e.res(re+te,ne,p[U])}else Z=e.res(re+3,0,p[U])}p[U]=Z,$&&F<0&&(F=Z)}let O=k*4;for(let G=0;G<L;G++){let U=(k+G)*4,$=D*8+(G<7?G:7),re=yp+$*3,Z=W&&W[G],J,ae,te;if(G===0)J=z,ae=E,te=u;else if(Z){let Q=c[O],ce=c[O+1],pe=c[O+2],ge=Z[0],me=Z[1],j=Z[2];ae=Q+ge[G-1],J=ce+me[G-1],te=pe+j[G-1];for(let oe=1;oe<G;oe++){let ie=O+oe*4;ae+=ge[oe-1]*(c[ie]-Q),J+=me[oe-1]*(c[ie+1]-ce),te+=j[oe-1]*(c[ie+2]-pe)}}else ae=c[U-4],J=c[U-3],te=c[U-2];let ne=e.res(re+1,Math.round(J),c[U+1]),xe=ne-J,X=_[$],Y=e.res(re,Math.round(ae+X[0]*xe),c[U]),ee=e.res(re+2,Math.round(te+X[1]*xe),c[U+2]);c[U]=Y,c[U+1]=ne,c[U+2]=ee,G===0&&(E=Y,z=ne,u=ee)}}}function _p(e){let t=0,n=()=>{let a=0,s=0,d;do d=e[t++],a+=(d&127)*2**s,s+=7;while(d&128);return a},o=new Uint32Array(pp*dc),r=new Uint8Array(pp*is),i=n();for(let a=0;a<i;a++){let s=n(),d=n(),g=0,p=0;for(let c=0;c<d;c++){g+=n();let f=n();o[s*dc+g]=f|p<<16,r.fill(g,s*is+p,s*is+p+f),p+=f}}return{fc:o,lut:r}}var us=class{constructor(t,n,o){this.enc=!1,this.fc=t.fc,this.lut=t.lut,this.buf=n,this.p=4,this.x=(n[0]|n[1]<<8|n[2]<<16|n[3]<<24)>>>0,this.bits=o,this.bp=0,this.acc=0,this.nacc=0}raw(t){for(;this.nacc<t;)this.acc|=(this.bits[this.bp++]|0)<<this.nacc,this.nacc+=8;let n=this.acc&(1<<t)-1;return this.acc>>>=t,this.nacc-=t,n}res(t,n){let o=this.x,r=o&is-1,i=this.lut[t<<mc|r],a=this.fc[t*dc+i];if(o=(a&65535)*(o>>>mc)+r-(a>>>16),o<dp){let g=this.buf;do o=(o<<8|g[this.p++])>>>0;while(o<dp)}if(this.x=o,i<ss)return n+hp(i);let s=i-ss,d=s>>2;return n+hp(((4|s&3)<<d|this.raw(d))+ss-4)}};function Sp(e){let t=e instanceof Uint8Array?e:new Uint8Array(e),n=new DataView(t.buffer,t.byteOffset,t.byteLength);if(n.getUint32(0,!0)!==A3)throw new Error("meadow codec: not a packed meadow (or an older one)");let o=n.getUint32(4,!0),r=JSON.parse(new TextDecoder().decode(t.subarray(8,8+o)));return r.body=8+o,r}function U3(e,t){return{nb:e,nv:t,cnt:new Uint8Array(e),pat:new Uint8Array(e),root:new Int16Array(e*3),phase:new Uint16Array(e),pos:new Int16Array(t*4),hf:new Uint8Array(t*4),col:new Uint8Array(t*4)}}function Ep(e,t,n,o,r,i=!1){let a=U3(n.nb,n.nv);for(let s=0;s<n.nb;s++)a.phase[s]=F3(n.b0+s);return G3(new us(e,o.rans,o.bits),r?new us(e,r.rans,r.bits):null,a,t),i&&!r&&mp(a,bp,n.b0,i===!0?65536:i),V3(a)}var Mp={position:[4,2,"v"],height:[4,1,"v"],color:[4,1,"v"],root:[4,2,"b"],phase:[2,2,"b"],count:[4,1,"b"],pattern:[4,1,"b"]};function V3(e){let{nb:t}=e,n=new Int16Array(t*4),o=new Uint16Array(t*2),r=new Uint8Array(t*4),i=new Uint8Array(t*4);for(let a=0;a<t;a++)n[a*4]=e.root[a*3],n[a*4+1]=e.root[a*3+1],n[a*4+2]=e.root[a*3+2],o[a*2]=e.phase[a],r[a*4]=e.cnt[a],i[a*4]=e.pat[a];return{position:e.pos.buffer,height:e.hf.buffer,color:e.col.buffer,root:n.buffer,phase:o.buffer,count:r.buffer,pattern:i.buffer}}function hc(e,t,n,o){let r=t instanceof Uint8Array?t:new Uint8Array(t),i=e.body+e.tablesLength+o.a,a={rans:r.subarray(i,i+o.aRans),bits:r.subarray(i+o.aRans,i+o.aRans+o.aBits)},s=null;if(n){let d=n instanceof Uint8Array?n:new Uint8Array(n);s={rans:d.subarray(o.b,o.b+o.bRans),bits:d.subarray(o.b+o.bRans,o.b+o.bRans+o.bBits)}}return{a,b:s}}function vc(e,t){return(t instanceof Uint8Array?t:new Uint8Array(t)).subarray(e.body,e.body+e.tablesLength)}async function kp({o:e,mat:t,name:n,table:o,meshes:r,homeInverse:i,groundY:a,ground:s,footprint:d,half:g,maxWidth:p,knobs:c,rootQuant:f,windify:l,breathe:m,expanded:_}){let v=e.geometry,S=o.geometry||o.children[0]?.geometry,y=v.userData||{};bt({type:"stage",stage:"expanding"});let x=y.patterns||[],h={root:S.attributes.position,col:S.attributes.color||null,ph:S.attributes._phase,cnt:S.attributes._count,pat:S.attributes._pattern},w=!!v.attributes.color,b=h.root.count,E=v.attributes.position.count,z=performance.now();o.updateWorldMatrix(!0,!1);let u=(o.geometry?o:o.children[0]).matrixWorld,M=new K,k=Uint16Array.from({length:b},(j,oe)=>h.pat.getX(oe)),L=x.map(j=>j.join()===Ti),R=x.map(j=>j.length/3),D=x.map(j=>j.join()===Ti?g?S1:_1:j),T=h1(v,e.scale,i,s,d),W=g,{fileStart:N,bph:B,capacity:C}=await fp(h.cnt,h.ph,W,m),I=new Int16Array(C*4),A=w?null:new Uint8Array(C*3),H=new Uint16Array(C),F=0,O=x.map(j=>rp(Math.max(...j)+1,j,Ti)),G=[],U=[],$=new Uint32Array(b+1),re=new Float32Array(b*3);for(let j=0;j<b;j++){(j&16383)===0&&j&&await m({type:"stage",stage:"expanding",frac:.6*j/b});let oe=Math.round(h.root.getX(j)*32767),ie=Math.round(h.root.getY(j)*32767),ke=Math.round(h.root.getZ(j)*32767);M.set(oe,ie,ke).divideScalar(32767).applyMatrix4(u),re[j*3]=M.x,re[j*3+1]=M.y,re[j*3+2]=M.z;let ye=N[j+1]-N[j],Ne=B[j];if($[j]=F,B[j]=Ne===65535?0:Ne,W&&B[j]>=ms)continue;let Le=T(M.x,M.y,M.z,N[j],ye,B[j]/65535),Ee=Le?ye:W?0:ye&1;if(!Ee)continue;let ze=Le?p1(M.x,M.y,M.z,i,a,v.attributes.position,N[j],e.scale):0;Le&&!O[k[j]]&&(ze-=ip(v.attributes.position,N[j],ye,M.y+ze-a(M.x,M.z),e.scale.y)),Le&&O[k[j]]&&(G.push(F),U.push(ye),ap(v.attributes.position,N[j],ye,M.y,a(M.x,M.z),e.scale)),Le&&(ze-=sp(v.attributes.position,N[j],ye,M.y+ze-a(M.x,M.z),e.scale.y));let Re=ie+Math.round(ze*(32767/u.elements[5])),Ue=np(Le,ye===8&&L[k[j]]);for(let Ge=0;Ge<Ee;Ge++){let Xe=(F+Ge)*4;I[Xe]=oe,I[Xe+1]=Re,I[Xe+2]=ke,I[Xe+3]=Ue,H[F+Ge]=Ne}if(A){let Ge=Math.round(h.col.getX(j)*255),Xe=Math.round(h.col.getY(j)*255),Ut=Math.round(h.col.getZ(j)*255);for(let ct=0;ct<Ee;ct++)A[(F+ct)*3]=Ge,A[(F+ct)*3+1]=Xe,A[(F+ct)*3+2]=Ut}F+=Ee}$[b]=F,N[b]!==E&&console.warn("meadow repack: vertex count mismatch",N[b],E);let Z=j=>$[j+1]>$[j]&&I[$[j]*4+3]!==0;{let j=new K,oe=new Bt,ie=new K;u.decompose(j,oe,ie),Math.abs(oe.w)<.9999&&console.warn("meadow repack: the table node is rotated; roots will be off"),f.c.value.copy(j),f.h.value.copy(ie)}v.attributes._height&&!v.attributes._height4&&(v.setAttribute("_height4",v.attributes._height),v.deleteAttribute("_height"));let J={},ae=j=>{let oe=j.isInterleavedBufferAttribute?j.data.array:j.array,ie=j.itemSize,ke=j.isInterleavedBufferAttribute?j.data.stride:ie,ye=j.isInterleavedBufferAttribute?j.offset:0,Ne=new oe.constructor(F*ie);for(let Le=0;Le<b;Le++){let Ee=$[Le+1]-$[Le];if(!Ee)continue;let ze=$[Le]*ie,Re=N[Le]*ke+ye;for(let Ue=0;Ue<Ee;Ue++,ze+=ie,Re+=ke)for(let Ge=0;Ge<ie;Ge++)Ne[ze+Ge]=oe[Re+Ge]}return new we(Ne,ie,j.normalized)},te=await up(v.attributes,$,N,m,!W);if(te){J.position=te.position,lp(te.position.array,G,U);for(let j=0;j<b;j+=32768)cp(te.position.array,I,$[j],$[Math.min(b,j+32768)]),await m()}else for(let[j,oe]of Object.entries(v.attributes))J[j]=F<E?ae(oe):oe;W&&await m(),J._root3q=new we(I.subarray(0,F*4),4,!0),J._phase=new we(H.subarray(0,F),1,!0),A&&(J.color=new we(A.subarray(0,F*3),3,!0));let ne=(j,oe,ie)=>j.isInterleavedBufferAttribute?new sa(j.data,j.itemSize,j.offset+oe*j.data.stride,j.normalized):new we(j.array.subarray(oe*j.itemSize,ie*j.itemSize),j.itemSize,j.normalized),xe=S.userData||{},X=Jd(J,$,e.scale,u,p,c),Y=xe.bladeChunks&&xe.bladeChunks.length?xe.bladeChunks:[{bladeStart:0,bladeCount:b}],ee=(j,oe)=>M.set(j[oe],j[oe+1],j[oe+2]).divideScalar(32767).applyMatrix4(u).toArray().map(Math.fround),Q=(j,oe,ie)=>{if(!j.runs)return ce(oe,ie);let ke=Math.ceil(j.bladeCount/4),ye=j.runs.slice(Math.floor((oe-j.bladeStart)/ke),Math.ceil((ie-j.bladeStart)/ke)),Ne=ye.map(Ee=>ee(Ee,0)),Le=ye.map(Ee=>ee(Ee,3));return{min:[0,1,2].map(Ee=>Math.min(...Ne.map(ze=>ze[Ee]))),max:[0,1,2].map(Ee=>Math.max(...Le.map(ze=>ze[Ee])))}};function ce(j,oe){let ie=1/0,ke=1/0,ye=1/0,Ne=-1/0,Le=-1/0,Ee=-1/0;for(let ze=j*3;ze<oe*3;ze+=3){let Re=re[ze],Ue=re[ze+1],Ge=re[ze+2];ie=Math.min(ie,Re),ke=Math.min(ke,Ue),ye=Math.min(ye,Ge),Ne=Math.max(Ne,Re),Le=Math.max(Le,Ue),Ee=Math.max(Ee,Ge)}return{min:[ie,ke,ye],max:[Ne,Le,Ee]}}let pe=[];for(let j=0;j<Y.length;j++){let oe=Y[j],ie=oe.bladeStart+oe.bladeCount,{min:ke,max:ye}=Q(oe,oe.bladeStart,ie),Ne=oe.max?[0,1,2].map(Re=>Math.max(oe.max[Re]-ye[Re],ke[Re]-oe.min[Re],0)):[1,1,1],Le=Math.ceil(oe.bladeCount/4),Ee=W?$:N,ze=oe.bladeStart;for(;ze<ie;){let Re=ze,Ue=0;for(;Re<ie&&Re-ze<Le;){let le=Ee[Re+1]-Ee[Re];if(Ue+le>65535)break;Ue+=le,Re++}Re===ze&&(Re=ze+1);let Ge=1048576,Xe=X(ze,Re),{tileOf:Ut}=Xe,ct=new Float64Array(Re-ze),Wt=0,Vt=0,Do=0;for(let le=ze;le<Re;le++)Z(le)&&(ct[Wt++]=(Ut[le-ze]*65536+B[le])*Ge+(le-ze),Vt+=R[k[le]]||0,Do+=D[k[le]]?.length||0);ct.subarray(0,Wt).sort();let Cn=new Uint16Array(Vt*3+Do),Fn=new Float32Array(Wt),wn=new Uint32Array(Wt),$o=new Uint32Array(Wt),ra=Vt*3,Qa=$[ze],el=$[Re],Ja=0,P=0,q=ra;Xe.first=new Uint32Array(Xe.groups[0].length+1).fill(Wt),delete Xe.tileOf;for(let le=0;le<Wt;le++){let Me=ze+ct[le]%Ge,We=B[Me];for(;P<=Ut[Me-ze];)Xe.first[P++]=le;let Ye=x[k[Me]],Lt=$[Me]-Qa;for(let et=0;et<Ye.length;et++)Cn[Ja++]=Lt+Ye[et];Fn[le]=Math.fround(We/65535),wn[le]=Ja;let Dt=D[k[Me]];for(let et=0;et<Dt.length;et++)Cn[q++]=Lt+Dt[et];$o[le]=q}let{min:V,max:fe}=Q(oe,ze,Re);for(let le=0;le<3;le++)V[le]-=Ne[le],fe[le]+=Ne[le];pe.push({vA:Qa,vB:el,index:Cn,min:V,max:fe,lodR1:Fn,lodEnd:wn,slimEnd:$o,whole:ra,cells:Xe}),ze=Re}await m({type:"stage",stage:"expanding",frac:.6+.4*(j+1)/Y.length})}o.removeFromParent(),S.dispose(),_(),console.info(`meadow repack: ${b} blades, ${F+" of "+E+(W?" verts (phone: half the blades)":" verts")}, ${x.length} patterns, ${pe.length} sub-chunks (uint16) expanded in ${(performance.now()-z).toFixed(0)} ms`),e.updateWorldMatrix(!0,!1);let ge=new K;e.matrixWorld.decompose(new K,new Bt,ge),t.vertexColors=!0,t.needsUpdate=!0,l(t,"blade",!0,ge.toArray(),!0,!0,!0);let me=[];pe.forEach((j,oe)=>{let ie=new Ke;for(let[Ne,Le]of Object.entries(J))ie.setAttribute(Ne,ne(Le,j.vA,j.vB));te&&te.paint(ie,j.vA,j.vB),ie.setIndex(new we(j.index,1)),j.index=null;let ke=new Ze;ke.min.set(...j.min).divide(e.scale),ke.max.set(...j.max).divide(e.scale),ie.boundingBox=ke,ie.boundingSphere=ke.getBoundingSphere(new vo),ie.userData=v.userData;let ye;oe===0?(ye=e,e.geometry=ie):(ye=new De(ie,e.material),ye.name=e.name+"_c"+oe,ye.userData=e.userData,ye.castShadow=e.castShadow,ye.receiveShadow=e.receiveShadow,e.parent.add(ye),ye.position.copy(e.position),ye.quaternion.copy(e.quaternion),ye.scale.copy(e.scale),r.push(ye)),me.push(ye),Qo.push({mesh:ye,c:j})}),v.dispose(),console.info(`blades: ${me.length} frustum-culled sub-chunks`),e.userData.keepPainted=!0,e.userData.shadowRole={material:n,cast:!1,receive:!0,response:"meadow"}}var Ha=-3.52,zp=.812,ds=.28,$3=.015,{abs:j3,floor:Lp,max:K3,min:Tp,round:Rp}=Math;function X3(e){let t=Mt.x[0]+.12,n=Mt.x[1]-.12,o=Tp(Ha-Mt.z[0],Mt.z[1]-Ha)-.12,r=Rp((n-t)/ds),i=Rp((o-.06)/ds),a=new K,s=[],d=[],g=[0,1].map(()=>new Float32Array((r+1)*(i+1)).fill(1/0));for(let[p,c]of e)for(let f=0;f<p.count;f++){a.fromBufferAttribute(p,f).applyMatrix4(c);let l=j3(a.z-Ha),m=Lp((a.x-t)/ds),_=Lp((l-.06)/ds),v=a.y+zp*l,S=g[a.z>Ha?1:0];for(let y of[m,m+1])for(let x of[_,_+1])y>=0&&y<=r&&x>=0&&x<=i&&(S[x*(r+1)+y]=Tp(S[x*(r+1)+y],v))}return g.forEach((p,c)=>{let f=s.length/3,l=0;for(let m of p)m<1/0&&(l=K3(l,m));if(l)for(let m=0;m<=i;m++)for(let _=0;_<=r;_++){let v=p[m*(r+1)+_],S=.06+(o-.06)*m/i;if(s.push(t+(n-t)*_/r,(v<1/0?v:l-.25)-zp*S-$3,Ha+(c?S:-S)),_&&m){let y=f+m*(r+1)+_;d.push(y,y-1,y-r-1,y-1,y-r-2,y-r-1)}}}),{pos:s,index:d}}function Ap(e,t,n){let o=new Te().copy(n.matrixWorld).invert(),r=[];e.traverse(g=>{let p=g.material?.name,c=g.isMesh&&g.geometry.attributes.position;c&&(p===t.materials.roofPaint1||p===t.materials.roofPaint2)&&(c.array||c.data?.array)&&(g.updateWorldMatrix(!0,!1),r.push([c,o.clone().multiply(g.matrixWorld)]))});let{pos:i,index:a}=X3(r);if(!a.length)return null;let s=new Ke;s.setAttribute("position",new ft(i,3)),s.setAttribute("normal",new ft(i.map((g,p)=>p%3===1?1:0),3)),s.setIndex(a);let d=new De(s,new Kt({color:3809557,side:it}));return d.name="The boards under the tiles",d.userData.houseWarp=d.userData.keepPainted=!0,n.add(d),d}var Y3=({planes:e},{min:t,max:n})=>!!e&&e.every(({normal:{x:o,y:r,z:i},constant:a})=>o*(o>0?t.x:n.x)+r*(r>0?t.y:n.y)+i*(i>0?t.z:n.z)+a>=1e-6),xc=128,Np=2400,Dp=2;function Z3(e,t=Np){let n=e.geometry,o=n?.attributes.position,r=e.material;return!!(e.isMesh&&!e.isSkinnedMesh&&!e.isInstancedMesh&&!e.isBatchedMesh&&!n.isInstancedBufferGeometry&&e.frustumCulled&&!Array.isArray(r)&&!n.groups.length&&!n.morphAttributes.position&&!n.userData.dynamic&&!e.userData.dynamic&&o&&!o.isGLBufferAttribute&&(o.isInterleavedBufferAttribute?o.data.array:o.array)&&(!n.index||n.index.array)&&(n.index?n.index.count:o.count)>=t*3)}var Q3=new Te;function Bp(e,t,n,o=e.geometry.attributes.position,r=null){let i=(r?Q3.multiplyMatrices(r,e.matrixWorld):e.matrixWorld).elements,a=t?t.length:o.count,s=o.isInterleavedBufferAttribute?o.data.array:o.array,d=o.isInterleavedBufferAttribute?o.data.stride:o.itemSize,g=o.offset||0,p=o.normalized?s instanceof Int16Array?1/32767:s instanceof Uint16Array?1/65535:s instanceof Int8Array?1/127:1/255:1,c=[];for(let f=0;f<a;f+=xc*3){let l=new Ze,{min:m,max:_}=l;for(let v=f,S=Math.min(a,f+xc*3);v<S;v++){let y=(t?t[v]:v)*d+g,x=s[y]*p,h=s[y+1]*p,w=s[y+2]*p,b=i[0]*x+i[4]*h+i[8]*w+i[12],E=i[1]*x+i[5]*h+i[9]*w+i[13],z=i[2]*x+i[6]*h+i[10]*w+i[14];b<m.x&&(m.x=b),b>_.x&&(_.x=b),E<m.y&&(m.y=E),E>_.y&&(_.y=E),z<m.z&&(m.z=z),z>_.z&&(_.z=z)}c.push(l.expandByScalar(n))}return c}function Wp(){let e=[],t=new WeakSet,n=[],o={};function r(c,f=.02,l=!1){if(t.has(c)||!Z3(c,l||c.userData.houseWarp?1:Np))return null;t.add(c),c.updateWorldMatrix(!0,!1);let m=c.geometry,_=new Map,v=c.matrixWorld.clone(),S=l?.isMatrix4?n.find(x=>x.equals(l))||n[n.push(l.clone())-1]:null;for(let x of new Set([m.index,c.userData.lod?.near,c.userData.lod?.far,...(c.userData.lod?.fine||[]).map(h=>h.index)])){if(x===void 0||x&&!x.array)continue;let h=Bp(c,x?x.array:null,f,void 0,S),w=new Ze;for(let b of h)w.union(b),S&&(b.room=!0,b.slack=Math.max(0,f-.02));_.set(x||o,{boxes:h,all:w,bytes:x?x.array.BYTES_PER_ELEMENT:1,count:x?x.count:m.attributes.position.count})}let y={mesh:c,g:m,at:v,levels:_,runs:[],stray:f,indoors:!!l,frame:S,house:!!c.userData.houseWarp,own:c.onBeforeRender!==xr.prototype.onBeforeRender&&!c.userData.early,most:Math.max(...[..._.values()].map(x=>x.boxes.length))};return e.push(y),y}function i(c,f=null){let l=e.find(S=>S.mesh===c),m=c.userData.lod,_=c.geometry.attributes.position;if(!l||!m||!l.at.equals(c.matrixWorld))return;let v=f?{array:f,itemSize:3,count:f.length/3}:_;if(v.isInterleavedBufferAttribute?v.data.array:v.array){for(let S of[m.near,m.far,...(m.fine||[]).map(y=>y.index)])if(S?.array&&!l.levels.has(S)){let y=Bp(c,S.array,l.stray,v,l.frame),x=new Ze;for(let h of y)x.union(h),l.frame&&(h.room=!0,h.slack=Math.max(0,l.stray-.02));l.levels.set(S,{boxes:y,all:x,bytes:S.array.BYTES_PER_ELEMENT,count:S.count}),y.length>l.most&&(l.most=y.length,l.runs.length=0)}}}function a(c,f,{whole:l,ranges:m,boxes:_,levels:v},S){let y=e.find(w=>w.mesh===c);if(!y||!y.frame||y.own||!y.levels.has(c.geometry.index))return!1;let x=[],h=new Ze;for(let w=0;w<_.length;w+=6){let b=new Ze;b.min.fromArray(_,w),b.max.fromArray(_,w+3),b.expandByScalar(y.stray),b.room=!0,b.slack=Math.max(0,y.stray-.02),x.push(b),h.union(b)}return y.levels.set(f,{boxes:x,all:h,bytes:f.array.BYTES_PER_ELEMENT,count:l,ranges:m,levels:v,errors:S}),x.length>y.most&&(y.most=x.length,y.runs.length=0),c.geometry.setIndex(f),c.geometry.setDrawRange(0,l),!0}let s={starts:new Int32Array(1),counts:new Int32Array(1),count:0,drawn:0};function d(c,f,l,m,_=null,v=0){let{mesh:S,g:y,at:x}=c,h=S.geometry===y?c.levels.get(y.index||o):null;if(!h||!S.frustumCulled||!x.equals(S.matrixWorld))return null;let{count:w}=h,b=c.runs[f]||={starts:new Int32Array(c.most),counts:new Int32Array(c.most),count:0,drawn:0},E=Math.max(0,y.drawRange.start),z=Math.min(w,E+y.drawRange.count),u=_?_.grain:0;return v&&b.sight===v&&b.level===h&&b.block===m&&b.grain===u&&b.from===E&&b.upto===z?b.said:(b.sight=v,b.level=h,b.block=m,b.grain=u,b.from=E,b.upto=z,b.said=g(c,h,b,l,m,_,E,z))}function g(c,f,l,m,_,v,S,y){let{boxes:x,bytes:h}=f;if(l.count=l.drawn=0,!m.intersectsBox(f.all))return l;let w=Y3(m,f.all);if(_?.apart?.(f.all)&&(_=null),c.own)return x.some(M=>(w||m.intersectsBox(M))&&!(_&&_.hides(M)))?null:s;if(f.ranges){let{ranges:M,levels:k,errors:L}=f,R=0,D=-1;for(let T=0;T<x.length;T++){let W=x[T];if(!(w||m.intersectsBox(W))||_&&_.hides(W))continue;let N=0;if(v){let I=Math.max(W.min.x-v.x,0,v.x-W.max.x),A=Math.max(W.min.y-v.y,0,v.y-W.max.y),H=Math.max(W.min.z-v.z,0,v.z-W.max.z),F=Math.sqrt(I*I+A*A+H*H)*v.grain;for(;N<L.length&&L[N]<=F;)N++}let B=M[(T*k+N)*2],C=M[(T*k+N)*2+1];C&&(B===D?l.counts[R-1]+=C:(l.starts[R]=B*h,l.counts[R++]=C),D=B+C,l.drawn+=C)}return l.count=R,l}let b=xc*3,E=0,z=-Dp-2,u=0;for(let M=Math.floor(S/b),k=Math.min(x.length,Math.ceil(y/b));M<k;M++){if(!(w||m.intersectsBox(x[M]))||_&&_.hides(x[M]))continue;let L=Math.max(S,M*b),R=Math.min(y,(M+1)*b);E&&M-z<=Dp+1?l.counts[E-1]+=R-u:(l.starts[E]=L*h,l.counts[E++]=R-L),z=M,u=R}l.count=E;for(let M=0;M<E;M++)l.drawn+=l.counts[M];return l}return{add:r,boxesNow:c=>e.find(l=>l.mesh===c&&!l.frame)?.levels.get(c.geometry.index||o)?.boxes||null,has:c=>e.some(f=>f.mesh===c),levelsOf:i,graded:a,pass:d,bodies:e}}var Hp={path_shale:.3,"The log store":.05,"The garden tools":.05,"The boat gear":.05,path_grass:1,wall_grass:1,front_border:1};function Na(e,t){if(!e.isMesh)return 0;if(e.name.startsWith("seedheads_")||e.name.startsWith("reedbed_"))return 1;if(Hp[e.name])return Hp[e.name];let n=e.material?.name||"";return e.userData.houseWarp?.22:n===t.materials.pier||n==="WEB_island_mat"?.15:e.name.includes(t.substrings.bench)?.06:0}var{PI:Dn,abs:Op,asin:Pp,atan2:Cp,cos:J3,floor:Fp,hypot:Ip,max:nr,min:jr,sin:e5,tan:qp}=Math,gc=.5*Dn/180,yc=.4,t5=.3,Gp=3200,Up=-.4,Vp=.3;function $p(e){let{N:t,x0:n,z0:o,cw:r,ch:i,h:a}=e,s=new Float32Array(t*t).fill(-9);for(let p=0;p<t-1;p++)for(let c=0;c<t-1;c++){let f=p*t+c;s[f]=jr(a[f],a[f+1],a[f+t],a[f+t+1])}let d=n+t*r,g=o+t*i;return function(c,f){let l=c.matrixWorld.elements,m=c.projectionMatrixInverse.elements,_=l[12],v=l[13],S=l[14],y=Cp(-l[10],-l[8]),x=0,h=0,w=-Dn/2,b=Dn/2;if(!(v>1))return!0;for(let L=0;L<16;L++){let R=L%4/2-1,D=[R,1,-R,-1][L>>2],T=[-1,R,1,-R][L>>2],W=m[0]*D+m[8]*1+m[12],N=m[5]*T+m[9]*1+m[13],B=l[0]*W+l[4]*N-l[8],C=l[1]*W+l[5]*N-l[9],I=l[2]*W+l[6]*N-l[10],A=Pp(C/Ip(B,C,I));if(Op(A)>1.35)return!0;let H=Cp(I,B)-y;H>Dn&&(H-=2*Dn),H<-Dn&&(H+=2*Dn),x=jr(x,H),h=nr(h,H),w=nr(w,A),b=jr(b,A)}if(Op(Pp(-l[9]))>1.2||h-x>Dn)return!0;if(b=nr(b-.06,-1.5),w+=.06,x-=gc,h+=gc,b>=0)return!1;let E=nr(0,(v-Vp)/qp(-b)-yc),z=w<-.002?jr(Gp,(v-Up)/qp(-w)):Gp,u=-1,M=0,k=0;for(let L=y+x;;L+=gc){let R=J3(L),D=e5(L),T=E;for(;T<z;T+=yc){let N=_+R*T,B=S+D*T;if(N<n||B<o||N>=d||B>=g||!(s[nr(0,Fp((B-o)/i-.5))*t+nr(0,Fp((N-n)/r-.5))]>t5))break}let W=T<z?nr(.1,T-yc):z;if(u>=0&&(W<z||u<z)){if(!f)return!0;let N=jr(W,u);for(let B of[Up,Vp])for(let C of[N,z])for(let[I,A]of[[R,D],[M,k]]){if(!f.through(_+I*C,B,S+A*C))return!0;let H=jr(1,2*c.near/Ip(C,B-v));if(f.through(_+I*C*H,v+(B-v)*H,S+A*C*H))return!0}}if(u=W,M=R,k=D,L>y+h)return!1}}}var{abs:ps,atan2:hs,ceil:Xp,cos:wc,floor:Wa,max:Kr,min:jp,PI:bc,sin:_c,sqrt:Yp}=Math,vs=(e,t)=>Yp(e*e+t*t),oo=300,Xr=.5,o5=84,Bn=Xp(o5/Xr),n5=.06,r5=.1,Sc=.06,Kp=.2,a5=0;function Zp(e,t=.02){let{N:n,x0:o,z0:r,cw:i,ch:a,h:s}=e,d=new Float32Array(oo*Bn),g=new Float32Array(oo),p=NaN,c=0,f=0,l=0,m=2*bc/oo,_=0,v=!0,S=0,y=new Float64Array(n*n).fill(-9);for(let k=0;k<n-1;k++)for(let L=0;L<n-1;L++){let R=k*n+L;y[R]=jp(s[R],s[R+1],s[R+n],s[R+n+1])}let x=new Float64Array(Bn),h=new Float64Array(Bn),w=new Int32Array(oo);function b(k){w[k]=S;let L=n-1,R=t+n5,D=wc(l+k*m),T=_c(l+k*m),W=-1/0,N=v,B=0;for(let C=0,I=k*Bn;C<Bn;C++,I++){let A=x[C],H=Wa((p+D*A-o)/i-.5),F=Wa((f+T*A-r)/a-.5),O=H<0||F<0||H>=L||F>=L?-9:y[F*n+H];if(O<R)W=-1/0,N=!1;else{let G=(O-r5-c)/h[C];G>W&&(W=G),N&&(B=h[C])}d[I]=W}g[k]=B}function E(k){if(!(k.y<t-.2))return!1;if(ps(k.x-p)+ps(k.y-c)+ps(k.z-f)<Sc)return!0;p=k.x,c=k.y,f=k.z,S=++a5;let L=o+n*i,R=r+n*a;if(_=Wa(vs(Kr(o-p,0,p-L),Kr(r-f,0,f-R))/Xr)*Xr,v=_<4,l=-bc,m=2*bc/oo,!v){let D=hs((r+R)/2-f,(o+L)/2-p),T=wc(D),W=_c(D),N=0;for(let B of[o-p,L-p])for(let C of[r-f,R-f])N=Kr(N,ps(hs(T*C-W*B,T*B+W*C)));l=D-N,m=2*N/(oo-1)}for(let D=0;D<Bn;D++)x[D]=_+(D+.5)*Xr,h[D]=_+(D+1)*Xr;return!0}function z(k){return k.bank>>1!==S&&(k.bank=S*2+(M(k)?1:0)),(k.bank&1)===1}let u={hides(k){return k.rim>>1!==S&&(k.rim=S*2+(M(k,Kp)?1:0)),(k.rim&1)===1}};function M({min:k,max:L},R=0){let D=Kr(k.x-p,0,p-L.x),T=Kr(k.z-f,0,f-L.z),W=vs(D,T)-Sc,N=Wa((W-_)/Xr)-2;if(N<0||N>=Bn)return!1;let B=(k.x+L.x)/2-p,C=(k.z+L.z)/2-f,I=hs(C,B),A=vs(L.x-k.x,L.z-k.z)/2,H=vs(B,C);if(H<2*A)return!1;let F=A/Yp(H*H-A*A),O=H+A,G=t-c,U=jp(O,O*G/(G+Kr(0,k.y-Kp-t))+1.5),$=(L.y+R-c+Sc)/W,re=v?I-l:hs(_c(I-l-m*oo/2),wc(I-l-m*oo/2))+m*oo/2,Z=Wa((re-F)/m)-1,J=Xp((re+F)/m)+1;if(!v&&(Z<0||J>=oo))return!1;for(let ae=Z;ae<=J;ae++){let te=(ae%oo+oo)%oo;if(w[te]!==S&&b(te),!(d[te*Bn+N]>$)||g[te]&&U>g[te]-1)return!1}return!0}return{from:E,hides:z,things:u}}var i5=.07,Qp=.05,s5=.14,l5=.05,c5=.05,Jp={x:-9,z:-3,r:13,up:.15},eh={x:29.5,z:-3.1,r:19,up:.08},Ec={x:6.5,z:16.5,r:7},Mc={x:42.45,z:-12.6,r:7},th=(e,t,n)=>Math.exp(-((e-n.x)**2+(t-n.z)**2)/(n.r*n.r));function kc(e,t){let n=l5+c5*f5(e*.35,t*.35)+Jp.up*th(e,t,Jp)+eh.up*th(e,t,eh),o=Math.hypot(e-Ec.x,t-Ec.z)/Ec.r,r=Math.hypot(e-Mc.x,t-Mc.z)/Mc.r;return n*Math.min(1,Math.max(0,(o-.55)/.45))*Math.min(1,Math.max(0,(r-.55)/.45))}var xs=(e,t)=>{let n=Math.sin(e*12.9898+t*78.233)*43758.5453;return n-Math.floor(n)};function f5(e,t){let n=Math.floor(e),o=Math.floor(t),r=e-n,i=t-o,a=xs(n,o),s=xs(n+1,o),d=xs(n,o+1),g=xs(n+1,o+1),p=r*r*(3-2*r),c=i*i*(3-2*i);return a+(s-a)*p+(d-a)*c+(a-s-d+g)*p*c}function u5({N:e,x0:t,z0:n,cw:o,ch:r,h:i},a){let s=(v,S)=>i[Math.min(e-1,Math.max(0,S))*e+Math.min(e-1,Math.max(0,v))],d=(v,S)=>{let y=(v-t)/o-.5,x=(S-n)/r-.5,h=Math.floor(y),w=Math.floor(x),b=y-h,E=x-w;return(s(h,w)*(1-b)+s(h+1,w)*b)*(1-E)+(s(h,w+1)*(1-b)+s(h+1,w+1)*b)*E},g=[],p=[],c=a+.004,f=(v,S,y)=>{let x=d(v+.35,S)-d(v-.35,S),h=d(v,S+.35)-d(v,S-.35),w=Math.hypot(x,h)||1;x/=w,h/=w;let b=kc(v,S),E=-x,z=-h,u=s5*Math.min(1,b/.08),M=y?v-E*u:v+E*Qp,k=y?S-z*u:S+z*Qp,L=y?a+b-.012:a-i5;g.push(M,L,k),p.push(y,b)},l=(v,S,y,x)=>{if(kc(v,S)<.004&&kc(y,x)<.004)return;let h=[[v,S,0],[y,x,0],[y,x,1],[v,S,0],[y,x,1],[v,S,1]],w=(v+y)/2,b=(S+x)/2,E=d(w+.3,b)-d(w-.3,b),z=d(w,b+.3)-d(w,b-.3),u=(y-v)*z-(x-S)*E;for(let[M,k,L]of u>0?h:[h[0],h[2],h[1],h[3],h[5],h[4]])f(M,k,L)},m=(v,S,y,x,h,w)=>{let b=(c-y)/(w-y);return[v+(x-v)*b,S+(h-S)*b]};for(let v=0;v<e-1;v++)for(let S=0;S<e-1;S++){let y=t+(S+.5)*o,x=n+(v+.5)*r,h=[s(S,v),s(S+1,v),s(S+1,v+1),s(S,v+1)],w=[[y,x],[y+o,x],[y+o,x+r],[y,x+r]],b=h[0]>c|(h[1]>c)<<1|(h[2]>c)<<2|(h[3]>c)<<3;if(b===0||b===15)continue;let E=[];for(let z=0;z<4;z++){let u=(z+1)%4;h[z]>c!=h[u]>c&&E.push(m(w[z][0],w[z][1],h[z],w[u][0],w[u][1],h[u]))}E.length===2?l(E[0][0],E[0][1],E[1][0],E[1][1]):E.length===4&&(l(E[0][0],E[0][1],E[1][0],E[1][1]),l(E[2][0],E[2][1],E[3][0],E[3][1]))}let _=new Ke;return _.setAttribute("position",new ft(g,3)),_.setAttribute("lip",new ft(p,2)),_.computeBoundingSphere(),_}var m5=`attribute vec2 lip; varying vec2 vLip; varying vec3 vLipAt;
`,d5=`vLip = lip; vLipAt = (modelMatrix * vec4(transformed, 1.)).xyz;
`,p5=e=>`
  { float s_ = ${e.toFixed(3)}; vec2 w_ = vLipAt.xz;
    float n1 = lipNoise(w_*1.3), n2 = lipNoise(w_*5.1 + 7.), tuft = lipNoise(w_*23. + 3.);
    float y_ = vLipAt.y - s_, top_ = vLip.x;
    vec3 earth = mix(vec3(.200,.185,.088), vec3(.250,.225,.110), n1) * (.94 + .12*n2);
    vec3 grass = mix(vec3(.180,.270,.070), vec3(.225,.315,.085), n2);

    vec3 c = mix(earth, grass, smoothstep(.0, .22, top_ - (.52 + .30*tuft)));

    c *= mix(.80, 1., smoothstep(.0, .03 + .015*n2, y_));
    diffuseColor.rgb = c; }
`,h5=`float lipHash(vec2 p){ return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); }
float lipNoise(vec2 p){ vec2 i = floor(p), f = fract(p), u = f*f*(3. - 2.*f); return mix(mix(lipHash(i), lipHash(i + vec2(1., 0.)), u.x), mix(lipHash(i + vec2(0., 1.)), lipHash(i + 1.), u.x), u.y); }
`;function oh(e,t,n){let o=new Kt({color:16777215,side:it});n&&(o.defines={SHADE_AT_POINTS:1}),o.onBeforeCompile=i=>{let a=d5,s=p5(t);n&&(Object.assign(i.uniforms,{uShMatrix:n.matrix,uShMap:n.map,uShNear:n.near,uShSize:n.size,uShOn:n.on,uShLite:n.lite}),i.vertexShader=`uniform mat4 uShMatrix;
`+Rn+i.vertexShader,a+=`{ vec4 s_ = uShMatrix * vec4(vLipAt + vec3(0., .03, 0.), 1.); vShade = pointShade(s_.xyz / s_.w); }
`,s=s.replace("diffuseColor.rgb = c; }","diffuseColor.rgb = c * mix(vec3(.56, .60, .70), vec3(1.), vShade); }"),i.fragmentShader=`varying float vShade;
`+i.fragmentShader),i.vertexShader=m5+i.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
`+a),i.fragmentShader=`varying vec2 vLip; varying vec3 vLipAt;
`+h5+i.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
`+s)},o.customProgramCacheKey=()=>"the shore lip"+(n?", shaded":"");let r=new De(u5(e,t),o);return r.name="the shore lip",r.frustumCulled=!0,r.matrixAutoUpdate=!1,r.updateMatrix(),r}function v5(e,t){let n=e.index.array,o=n.length/3,r=new Float32Array(o);for(let p=0;p<o;p++)r[p]=t(n[p*3]);let i=4096,a=new Uint32Array(i+1),s=p=>Math.min(i-1,Math.max(0,p*i|0));for(let p=0;p<o;p++)a[s(r[p])+1]++;for(let p=0;p<i;p++)a[p+1]+=a[p];let d=new(e.attributes.position.count>65535?Uint32Array:Uint16Array)(n.length),g=new Float32Array(o);for(let p=0;p<o;p++){let c=a[s(r[p])]++;d[c*3]=n[p*3],d[c*3+1]=n[p*3+1],d[c*3+2]=n[p*3+2],g[c]=r[p]}return e.setIndex(new we(d,1)),g}var x5=(e,t)=>{let n=0,o=e.length;for(;n<o;){let r=n+o>>1;e[r]>t?o=r:n=r+1}return n*3},Oa=(e,t,n)=>{let o=Math.min(Math.max((n-e)/(t-e),0),1);return o*o*(3-2*o)};function nh({keep:e=.76,mirrorKeep:t=.76,scale:n=1,mirrorScale:o=1,far:r=null}){let i={uLeafKeep:{value:e},uLeafScale:{value:n}},a=null,s=null,d=e,g=n,p=null,c=0,f=null;function l(v,S,y=!1,x=null){f=x;let h=v.geometry.index.count;if(p=y?Qu(v.geometry,S,e):null,s=p?null:v5(v.geometry,S),a=v,m(d,g),p){let w=null,b=v.geometry;v.onBeforeShadow=()=>{w={...b.drawRange},Bl(b,p,d,1,!0)},v.onAfterShadow=()=>{w&&b.setDrawRange(w.start,w.count),w=null}}console.info(`leaf cards: ${h/3} triangles sorted by seed; the main pass draws ${(v.geometry.drawRange.count/h*100).toFixed(0)} %`)}function m(v,S,y=!1){i.uLeafKeep.value=v,i.uLeafScale.value=S,p?Bl(a.geometry,p,v,c,y):a&&a.geometry.setDrawRange(0,x5(s,v))}function _(v,S=0){if(c=r?Oa(10,17,v)+Oa(18,30,v):Oa(Math.max(10,.017*S),Math.max(18,.034*S),v)+Oa(Math.max(28,.049*S),Math.max(52,.096*S),v),g=n*(1+.15*Math.min(c,1)+.33*Math.max(c-1,0)),r){let y=Oa(r.from,r.to,v);d=e+(r.keep-e)*y,g=Math.min(g,1.5)*(1+((r.scale||1)-1)*y)}return d}return{uniforms:i,attach:l,update:_,main:()=>{m(d,g),f&&(f.mesh.visible=f.on,f.on&&a.geometry.setDrawRange(0,0))},mirror:()=>{f&&(f.mesh.visible=!1),m(Math.min(t,d*(t/e)),r?g:o,!0)},keep:e}}var rh=!1;function dn(e,t=!0){t&&!rh&&(rh=!0,bt({type:"error",message:e}));let n=document.getElementById("loading");n||(n=document.createElement("div"),n.id="loading",document.body.appendChild(n)),n.style.opacity=1,n.classList.add("failed"),n.textContent=e+" ";let o=document.createElement("button");o.textContent="Try again",o.style.font="inherit",o.style.marginLeft="8px",o.addEventListener("click",()=>location.reload()),n.appendChild(o)}function ah(){let e=document.getElementById("loading");return!!e&&e.isConnected&&e.style.opacity!=="0"}function ih(e,t=()=>!1){addEventListener("error",()=>{ah()&&dn("The island could not load.")}),addEventListener("unhandledrejection",()=>{ah()&&dn("The island could not load.")}),e.domElement.addEventListener("webglcontextlost",n=>{n.preventDefault(),dn("The graphics context was lost.",!t())}),e.domElement.addEventListener("webglcontextrestored",()=>{location.reload()})}function sh(e,t=6e3){let n=document.createElement("div");n.textContent=e,Object.assign(n.style,{position:"fixed",left:"50%",bottom:"18px",transform:"translateX(-50%)",color:"#efe9dc",font:"12px ui-monospace, Menlo, monospace",opacity:"0.85",pointerEvents:"none",textShadow:"0 1px 3px rgba(20,20,40,.7)",transition:"opacity .6s"}),document.body.appendChild(n),setTimeout(()=>{n.style.opacity="0",setTimeout(()=>n.remove(),700)},t)}function lh(e,{phone:t,still:n,off:o,plain:r,ktx2Code:i,withTextures:a,decodeWorkers:s,room:d,letGo:g}){let p=t?2132760:2160296,c,f=!1;e.prefetch=()=>{if(f||n||!window.caches||document.hidden||navigator.connection?.saveData)return;f=!0;let l=g1(t);t&&i().catch(()=>{}),c=caches.open("isola-world").then(async m=>{if(await m.match(l))return null;let _=await fetch(l,{priority:"low"});if(!_.ok)return null;let v=0,y=await(_.body&&typeof TransformStream=="function"?new Response(_.body.pipeThrough(new TransformStream({transform(x,h){v+=x.byteLength,e.state==="loading"&&(e.progress=Math.max(e.progress||0,.55*Math.min(v/p,1))),h.enqueue(x)}}))):_).blob();return y.size!==p?null:(m.put(l,new Response(y)).catch(()=>{}),y)}).catch(()=>null),c.then(()=>setTimeout(()=>{c=null},15e3))},e.load=async()=>{if(e.state!=="idle"||o)return;e.state="loading",e.t0=performance.now();let l=e.T={};e.progress=0;let m=c;c=null;let _,v=r;try{_=s();let S=import("./interior-VR3APRMK.js");S.catch(()=>{}),t&&(v=await a());let{loadInterior:y}=await S;await y({...d(),approaching:m,loader:v,phone:t,marks:l,onProgress:x=>{e.T===l&&e.state==="loading"&&(e.progress=Math.max(e.progress,x))}}),e.state="ready",window.INTERIOR_READY=!0,console.info(`house: in ${Math.round(performance.now()-e.t0)} ms`),e.pending&&(No().show("100%",null),window.HOUSE_WALK.enter())}catch(S){e.state="failed",No().hide(),console.error("the house failed to load",S)}finally{e.pending&&(e.pending=!1,g()),_?.(),v!==r&&v.ktx2Loader.dispose()}}}var gs=8,zc=6,w5=1.8,b5=14,_5=.36,ch=2.8,S5=.4;function fh({groundY:e,every:t=S5,radius:n=.7,fade:o=ch}){let r=Array.from({length:gs},()=>new Je(0,0,-1e4,0)),i={uPart:{value:r},uPartNow:{value:0},uPartOn:{value:1},uPartBox:{value:new Je(1,1,-1,-1)}},a=Array.from({length:zc},()=>({v:new Je,who:null,on:!1,age:9,from:0,force:0}));i.uBirdMark={value:a.map(S=>S.v)},i.uBirdMarkBox={value:new Je(1e9,1e9,-1e9,-1e9)};let s=-1e9,d=NaN,g=NaN,p=NaN,c=!1;function f(S){if(c)for(let y of a)y.on&&y.who===S&&(y.on=!1,y.age=0,y.from=y.v.z)}function l(S,y,x,h,w=1){if(Math.hypot(y-d,x-g)>b5){f(S);return}let b=null,E=null;for(let u of a)u.who===S&&u.v.z>0&&Math.hypot(u.v.x-y,u.v.y-x)<.3*h&&(!b||u.on)&&(b=u),!u.on&&(!E||u.v.z<E.v.z)&&(E=u);if(b?.on)return;f(S);let z=b||E;z&&(z!==b&&z.v.set(y,x,0,h),z.who=S,z.on=c=!0,z.age=0,z.force=w)}function m(S){let y=i.uBirdMarkBox.value;if(y.set(1e9,1e9,-1e9,-1e9),!!c){c=!1;for(let x of a){x.age+=S;let h=x.v;if(x.on)h.z+=(x.force*(1+.35*Math.exp(-x.age/.15))-h.z)*(1-Math.exp(-S/.065));else{let w=Math.min(1,x.age/w5);h.z=x.from*(1-w*w*(3-2*w))}if(h.z<.002&&!x.on){h.z=0;continue}c=!0,y.x=Math.min(y.x,h.x-h.w),y.y=Math.min(y.y,h.y-h.w),y.z=Math.max(y.z,h.x+h.w),y.w=Math.max(y.w,h.y+h.w)}}}let _=()=>{for(let S of r)S.set(0,0,-1e4,0);s=-1e9};function v(S,y){i.uPartNow.value=y;let x=Math.min(.1,Math.max(0,y-p))||0;if(p=y,Math.hypot(S.x-d,S.z-g)>2.5&&_(),d=S.x,g=S.z,m(x),S.y-e(S.x,S.z)>2.6)r[0].w=0;else{if(y-s>t&&r[0].w>0&&Math.hypot(S.x-r[1].x,S.z-r[1].y)>.05){for(let w=gs-1;w>1;w--)r[w].copy(r[w-1]);r[1].set(S.x,S.z,y,1),s=y}r[0].set(S.x,S.z,y,1)}let h=i.uPartBox.value;h.set(1e9,1e9,-1e9,-1e9);for(let w of r)w.w>0&&y-w.z<o&&(h.x=Math.min(h.x,w.x-n),h.y=Math.min(h.y,w.y-n),h.z=Math.max(h.z,w.x+n),h.w=Math.max(h.w,w.y+n))}return{uniforms:i,update:v,clear:_,tread:l,lift:f,marks:a,on:i.uPartOn}}var ys=(e=.7,t=ch)=>`
uniform vec4 uPart[${gs}]; uniform float uPartNow, uPartOn; uniform vec4 uPartBox, uBirdMark[${zc}], uBirdMarkBox;
vec2 walkerPush(vec2 xz) {
  if (uPartOn < .5 || any(lessThan(xz, uPartBox.xy)) || any(greaterThan(xz, uPartBox.zw))) return vec2(0.);
  vec2 push = vec2(0.); float best = 0.;
  for (int i = 0; i < ${gs-1}; i++) {
    vec4 a = uPart[i], b = uPart[i + 1];
    if (a.w < .5) continue;
    if (b.w < .5) b = a;
    vec2 ab = b.xy - a.xy; float t = clamp(dot(xz - a.xy, ab) / max(dot(ab, ab), 1e-6), 0., 1.);
    vec2 d = xz - (a.xy + ab * t); float r = length(d);
    float w = (1. - smoothstep(.12, ${e.toFixed(2)}, r)) * (1. - smoothstep(0., ${t.toFixed(2)}, uPartNow - mix(a.z, b.z, t)));
    if (w > best) { best = w; push = (r > 1e-4 ? d / r : vec2(0.)) * w * ${_5.toFixed(2)}; }
  }
  return push;
}
vec2 partPush(vec2 xz) {
  vec2 push = walkerPush(xz);
  if (uPartOn < .5 || any(lessThan(xz, uBirdMarkBox.xy)) || any(greaterThan(xz, uBirdMarkBox.zw))) return push;
  for (int i = 0; i < ${zc}; i++) { vec4 m = uBirdMark[i]; vec2 d = xz - m.xy; float r = length(d); if (m.z > 0. && r < m.w) push += d / max(r, .004) * m.z * (1. - smoothstep(.22 * m.w, m.w, r)); }
  return push * min(1., 1.25 / max(length(push), 1e-4));
}
`;var uh=3,ht=1,Tc={desk:4,phone:4.4},ph={desk:1.45,phone:1.18},Rc=(e,t="desk")=>Math.pow(Tc[t]/Math.max(e,Tc[t]),ph[t]),Lc=26,E5={desk:[[2.4,6],[3.8,5],[6,4],[9,4],[13,3],[18,3],[26,2]],phone:[[2.5,5],[4.4,4],[5.8,3],[7.6,3],[10.5,2],[16,2],[25,2]]},Ac={desk:2600,phone:1650},rr=32,mh=8192,no={desk:1200,phone:1e3,near:3.2,far:7.2},hh=.33,dh=(e,t)=>Math.ceil(no[t]*Rc(Math.max(0,e-.12),t)/rr),M5=(e,t,n)=>Math.ceil(Math.min(t.blades,Math.ceil(Ac[n]*Rc(Math.max(0,e-.12),n)))/rr),k5=(e,t)=>{let n=Math.min(1,Math.max(0,(e-.12-no.near)/(no.far-no.near)));return Math.ceil(no[t]*Math.min(1,1.6*(1-n*n*(3-2*n)))/rr)},z5=e=>E5[e].map(([t,n],o,r)=>{let i=o?r[o-1][0]:0;return{to:t,pairs:n,from:i,blades:Math.ceil(Ac[e]*Rc(i,e))}});function vh(e,t,n,o=320){let r=new Uint16Array(o*o*4),i=ia.toHalfFloat;for(let s=0,d=0;s<o;s++)for(let g=0;g<o;g++){let p=e.x+(g+.5)/o*e.z,c=e.y+(s+.5)/o*e.w,f=t(p,c);r[d++]=i(f),r[d++]=i(f>-.06?Math.max(-.5,Math.min(1,n(p,c))):-.5),r[d++]=i(a1(p,c)[0]),r[d++]=i(i1(p,c))}let a=new yo(r,o,o,jo,Ho);return a.magFilter=a.minFilter=$t,a.generateMipmaps=!1,a.needsUpdate=!0,a.name="turf-map",a}var L5={x:[3.04,6.36],z:[.8,1.62]},T5={x:[.44,1.3],z:[.8,1.35]},R5=`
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

  // blades in five stand loose, and the rest belong to one of the square's ${Lc} tufts, which lie anywhere, over its edge too: a few broad and full, most small.
  ivec2 plot=ivec2(aSquare.xy); vec3 h=lots(ivec3(n,plot)), g=lots(ivec3(n,plot)+ivec3(0,911,377));
  int whose=int(g.x*g.x*${Lc}.); vec3 tuft=lots(ivec3(whose,plot)+ivec3(5003,0,0)), t2=lots(ivec3(whose,plot)+ivec3(7001,0,0));
  vec2 heart=aSquare.xy+fract(aSquare.z*1.37+(float(whose)+1.)*vec2(.7548776662,.5698402910))+.34*(t2.xy-.5), from; float wide=mix(.135,.040,sqrt(float(whose)/${Lc}.))*(.6+.8*t2.z), turn=6.2831853*g.y;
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
  if(in_>-.40){ vec2 cell_=(root-uWalkStoneBox.xy)/${bi.toFixed(2)}-.5; for(int k_=0;k_<4;k_++){ vec2 c_=floor(cell_)+vec2(k_-2*(k_/2),k_/2)+.5; vec4 st_=texture2D(uWalkStones,c_*${bi.toFixed(2)}/uWalkStoneBox.zw); if(st_.b>0.){ vec2 o_=root-uWalkStoneBox.xy-c_*${bi.toFixed(2)}-(st_.rg*2.-1.)*${f1.toFixed(2)}; float r_=st_.b*${u1.toFixed(2)}, d_=length(o_); if(d_<r_+.010)return; float p_=1.-smoothstep(r_,r_+.34,d_); nigh_=max(nigh_,1.-smoothstep(r_*1.3,r_+.34,d_)); if(p_>rock_){ rock_=p_; away_=o_/max(d_,1e-4); } } } }


  float hang_=in_>-.36?smoothstep(.56,.72,gpNoise(root*.85+131.)+.10*(gpNoise(root*3.1+17.)-.5))*(1.-nigh_):0.;
  float verge_=0., step_=0.; if(in_>-.36){ verge_=vergeAt(root,in_); if(verge_>.01&&vergeBare(root,verge_)>.61-.16*h.y)return; step_=smoothstep(-.25,.015,in_+.09*(gpNoise(root*2.7+61.)-.5)); if(h.z>1.-.10*step_*step_*(1.-hang_))return; held=mix(1.,mix(.33,.92,hang_),step_)*(.80+.40*tuft.y); sink=-.022*smoothstep(.45,1.,verge_); }
  else if(worn>.002){ held=max(held,.70*(.80+.40*tuft.y)); sink=0.; }
  float rim=turfRim(root,soil.r,tuft.y); if(rim<.05)return;

  float mass=turfMass(stand,.10);
  float day_=greenSun(stand); mass=mix(mass,1.,.82*day_);

  

  float swell=soil.b, hill=sceneTurfHill(root);
  float L=(.150+.120*h.x*h.x+.02*h.y)*(.76+.46*swell)*mix(.86,1.12,hill)*(.80+.42*smoothstep(.30,.72,gpNoise(root*1.7+13.)))*held*(1.-.12*over_)*smoothstep(.0,.07,soil.g)*mix(mix(.46,1.16,tuft.x*tuft.x),1.,smoothstep(.10,.42,soil.g))*mix(.94,1.,smoothstep(.05,.36,soil.r))*mix(.86,1.06,rim*(2.-rim));

  vec2 home_=vec2(.6436*root.x-.7654*(root.y+1.),.7654*root.x+.6436*(root.y+1.)); float bank_=max(${[L5,T5].map(({x:e,z:t})=>`min(min(home_.x-(${e[0].toFixed(2)}),${e[1].toFixed(2)}-home_.x),min(${t[1].toFixed(2)}-home_.y,home_.y-${(t[0]-.4).toFixed(2)}))`)});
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

  float a=${s1.toFixed(3)}+.42*sin(.21*root.x+.13*root.y)+.30*sin(.37*root.y-.16*root.x+1.7)+2.6*(h.z-.5)+.9*(gpNoise(root*.9+41.)-.5); vec2 own=vec2(cos(a),sin(a)), out_=from/max(length(from),.001), way=normalize(own+.22*out_*smoothstep(.0,.05,length(from))+.001);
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
`,A5=`
varying vec3 vC; varying float vAcross;
void main(){
  gl_FragColor=vec4(vC*(1.-.10*smoothstep(-.35,.35,-vAcross)),1.);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}
`,D5=[],ws=[],B5=(e,t)=>e.d<t.d?-1:e.d>t.d?1:0;function H5(e,t,n,o,r){for(let i=0;i<e.length;i++){let{normal:a,constant:s}=e[i];if(!(a.x*(t+(a.x>0?ht+.35:-.35))+a.y*(a.y>0?r+.35:o)+a.z*(n+(a.z>0?ht+.35:-.35))+s>0))return!1}return!0}function N5(e,t){let n=e.image.width,o=e.image.data,r=ia.fromHalfFloat,i=l=>Math.floor((t.x+(l+.5)/n*t.z)/ht),a=l=>Math.floor((t.y+(l+.5)/n*t.w)/ht),s=i(0),d=a(0),g=i(n-1)-s+1,p=a(n-1)-d+1,c=new Float64Array(g*p).fill(1/0),f=new Float64Array(g*p).fill(-1/0);for(let l=0;l<n;l++)for(let m=0;m<n;m++){let _=(l*n+m)*4,v=r(o[_]);if(r(o[_+1])<=0||v<.05)continue;let S=(i(m)-s)*p+a(l)-d;c[S]=Math.min(c[S],v),f[S]=Math.max(f[S],v)}return{a:s,c:d,w:g,h:p,low:c,high:f}}function W5(e,t,n,o,r){let{a:i,c:a,w:s,h:d,low:g,high:p}=o,c=n.at(-1).to,f=0,l=Math.max(i,Math.floor((e.x-c)/ht)),m=Math.min(i+s-1,Math.floor((e.x+c)/ht)),_=Math.max(a,Math.floor((e.z-c)/ht)),v=Math.min(a+d-1,Math.floor((e.z+c)/ht));for(let S=l;S<=m;S++)for(let y=_;y<=v;y++){let x=S*ht,h=y*ht,w=Math.max(x-e.x,0,e.x-x-ht),b=Math.max(h-e.z,0,e.z-h-ht);if(w*w+b*b>c*c*1.0001)continue;let E=(S-i)*d+y-a,z=g[E],u=p[E];if(u<z)continue;let M=Math.max(z-e.y,0,e.y-u),k=Math.sqrt(w*w+M*M+b*b);if(k>=c||t&&!H5(t,x,h,z,u))continue;let L=D5[f]||={x:.5,z:.5,d:.5,level:0},R=0;for(;R<n.length&&!(k<n[R].to);)R++;L.x=x,L.z=h,L.d=k,L.level=R,ws[f++]=L}ws.length=f,ws.sort(B5);for(let S=0;S<f;S++)r(ws[S]);return f}var O5=(e,{from:t,to:n})=>{let o=Math.max(t,.4*n),r=Math.min(1,Math.max(0,(e-o)/(.99*n-o)));return r*r*(3-2*r)};function P5(e,t,n){let o=new Uint8Array(e.w*e.h),{width:r,height:i,data:a}=t?.image||{};if(!a||!n)return o;for(let s=0,d=2;s<i;s++)for(let g=0;g<r;g++,d+=4){let p=(a[d]/255-.5)*2*r1;if(p<-hh||p>.06)continue;let c=Math.floor((n.x+(g+.5)/r*n.z)/ht)-e.a,f=Math.floor((n.y+(s+.5)/i*n.w)/ht)-e.c;c>=0&&f>=0&&c<e.w&&f<e.h&&(o[c*e.h+f]=1)}return o}function xh(e,t,n,o){t.uTurf.value=n;let r=z5(e),i=new Gn,a=new Te,s=new Ot,d=new Se;i.name="fine_turf";let g=new xt({side:it,defines:{SHADE_AT_POINTS:1,LOW_FROM:mh,LOW_MOST:no[e].toFixed(1),LOW_NEAR:no.near.toFixed(1),LOW_FAR:no.far.toFixed(1),EDGE_IN:hh.toFixed(2),TURF_FALL:ph[e].toFixed(3),DAY_REACH:e==="phone"?".55":".68",...e==="phone"?{EASED:1}:{}},vertexShader:Sn+Zo+xi+ys()+Rn+Km+Zi+R5,fragmentShader:A5,uniforms:{...t,uMost:{value:Ac[e]},uReach:{value:r.at(-1).to},uFull:{value:Tc[e]},uPx:{value:.001}}});g.name="fine turf";let p=N5(n,o),c=(h,w)=>(Math.round(h/ht)-p.a)*p.h+Math.round(w/ht)-p.c,f=P5(p,t.uTread?.value,t.uTreadFrame?.value),l=f.reduce((h,w)=>h+w,0),m=[...r,{from:0,to:no.far,pairs:e==="phone"?2:3,blades:no[e]}].map((h,w)=>{let b=new rf,E=w<r.length?r[w+1]:null,z=h.pairs+(E&&E.pairs<h.pairs?10*E.pairs:0),u=[],M=[],k=Math.ceil(h.blades/rr)*Math.ceil(Math.PI*((h.to/ht+1.5)**2-Math.max(0,h.from/ht-1)**2))+(w<r.length?0:l*dh(no.far,e));for(let D=0,T=0;D<rr;D++,T+=h.pairs*2)for(let W=0;W<h.pairs;W++)u.push(W,-1,z,W,1,z),W&&(M.push(T+W*2-2,T+W*2-1,T+W*2),W<h.pairs-1&&M.push(T+W*2-1,T+W*2+1,T+W*2));b.setAttribute("position",new ft(u,3)),b.setIndex(M);let L=new Z0(new Float32Array(k*4),4);L.setUsage(ri),b.setAttribute("aSquare",L),b.instanceCount=0;let R=new De(b,g);return R.name="fine_turf",R.frustumCulled=R.castShadow=R.matrixAutoUpdate=!1,R.raycast=()=>{},R.renderOrder=-1,R.layers.set(uh),i.add(R),{m:R,g:b,squares:L,most:k,count:0}}),_=()=>{for(let h of m)h.m.visible=h.count>0,h.g.instanceCount=h.count,h.count&&(h.squares.clearUpdateRanges(),h.squares.addUpdateRange(0,h.count*4),h.squares.needsUpdate=!0)},v=({x:h,z:w,d:b,level:E})=>{let z=m[E],u=Math.sin(h*12.9898+w*78.233)*43758.5453,M=z.squares.array,k=.99*O5(b,r[E]);for(let R=0,D=Math.min(M5(b,r[E],e),z.most-z.count);R<D;R++){let T=z.count++*4;M[T]=h,M[T+1]=w,M[T+2]=u-Math.floor(u),M[T+3]=R*rr+k}let L=f[c(h,w)];if(L||b<no.far){let R=m.at(-1),D=R.squares.array,T=Math.max(b<no.far?k5(b,e):0,L?dh(b,e):0);for(let W=0,N=Math.min(T,R.most-R.count);W<N;W++){let B=R.count++*4;D[B]=h,D[B+1]=w,D[B+2]=u-Math.floor(u),D[B+3]=mh+W*rr}}},S=new Map,y=(h,w)=>{let b=c(h,w),E=S.get(b);return E||S.set(b,E=new Ze(new K(h-.35,p.low[b]-.05,w-.35),new K(h+ht+.35,p.high[b]+.5,w+ht+.35))),E},x={group:i,levels:r,material:g,on:!0,squares:0,update(h,w){if(i.visible=x.on&&h.position.y<24,!!i.visible){h.layers.enable(uh),h.updateMatrixWorld(),s.setFromProjectionMatrix(a.multiplyMatrices(h.projectionMatrix,h.matrixWorldInverse)),w.getDrawingBufferSize(d),g.uniforms.uPx.value=2/(h.projectionMatrix.elements[5]*d.y);for(let b of m)b.count=0;x.squares=W5(h.position,s.planes,r,p,v),_()}},cut(h){if(!h||!i.visible)return;let w=NaN,b=NaN,E=!1;x.squares=0;for(let z of m){let u=z.squares.array,M=0;w=NaN;for(let k=0;k<z.count;k++){let L=k*4;(u[L]!==w||u[L+1]!==b)&&(w=u[L],b=u[L+1],E=h.hides(y(w,b)),!E&&z!==m.at(-1)&&x.squares++),!E&&(M!==k&&u.copyWithin(M*4,L,L+4),M++)}z.count=M}_()}};return x}function C5(e){let t={},n=[];for(let[o,[r,i,a]]of Object.entries(Mp)){let s=r*i,d=a==="b",g=new Uint8Array((d?e.nb:e.nv)*s);n.push({name:o,dst:g,stride:s,blade:d}),t[o]=g.buffer}return{views:t,put(o,r){let i=e.segments[o];for(let{name:a,dst:s,stride:d,blade:g}of n)s.set(new Uint8Array(r[a]),(g?i.b0:i.v0)*d)}}}var gh=e=>e&&{rans:e.rans.slice(),bits:e.bits.slice()};async function F5(e,t,{workerUrl:n,workers:o=4,twins:r=!1}={}){let i=Sp(e),a=i.segments,s=Math.min(a.length,o),d=C5(i),g=async()=>{let f=_p(vc(i,e));for(let[l,m]of a.entries()){await new Promise(S=>setTimeout(S,0));let{a:_,b:v}=hc(i,e,t,m);d.put(l,Ep(f,i.params,m,_,v,r))}return{header:i,views:d.views}};if(!n||s<1||typeof Worker>"u")return g();let p=[],c;try{await new Promise((f,l)=>{let m=0,_=0;c=Mi(15,()=>l(new Error("the workers say nothing")));let v=S=>{if(m>=a.length)return;let y=m++,{a:x,b:h}=hc(i,e,t,a[y]),w={i:y,seg:a[y],params:i.params,twins:r,a:gh(x),b:gh(h)};S.tables||(w.tables=vc(i,e).slice(),S.tables=!0),S.postMessage(w,[w.a.rans.buffer,w.a.bits.buffer,...w.b?[w.b.rans.buffer,w.b.bits.buffer]:[],...w.tables?[w.tables.buffer]:[]])};for(let S=0;S<s;S++){let y=new Worker(n,{type:"module"});y.onmessage=({data:x})=>{if(c.heard(),x.error){l(new Error("meadow worker: "+x.error));return}try{d.put(x.i,x.views)}catch(h){l(h);return}++_===a.length?f():v(y)},y.onerror=x=>l(x.error||new Error("meadow worker: "+(x.message||"failed to start"))),p.push(y),v(y)}})}catch(f){return console.warn("meadow: decoding on the main thread ("+f.message+")"),g()}finally{c?.end();for(let f of p)f.terminate()}return{header:i,views:d.views}}var bs=class{constructor(t,n){this.name=pc,this.parser=t,this.opts=n,this.decoded=null,this.ms=0}loadBufferView(t){let n=this.parser.json.bufferViews[t].extensions?.[pc];return n?(this.decoded||(this.decoded=this.parser.getDependency("buffer",n.buffer).then(o=>{let r=performance.now();return F5(o,this.opts.rest,this.opts).then(i=>(this.ms=performance.now()-r,i))})),this.decoded.then(o=>o.views[n.stream])):null}};var Hn=e=>+(e/1048576).toFixed(1),_s="isola-visit";function yh(e){let t=e.isInterleavedBufferAttribute?e.data:e;return t.array?t.array.BYTES_PER_ELEMENT:t.userData&&t.userData.bpe||(e.normalized?2:4)}function I5(e){let t=new Set,n=0,o={};return e.traverse(r=>{if(!r.isMesh||!r.geometry)return;let i=r.geometry,a=0;for(let d of Object.values(i.attributes)){let g=d.isInterleavedBufferAttribute?d.data:d;t.has(g)||(t.add(g),a+=(d.isInterleavedBufferAttribute?g.stride*g.count:d.count*d.itemSize)*yh(d))}i.index&&!t.has(i.index)&&(t.add(i.index),a+=i.index.count*yh(i.index)),n+=a;let s=r.name.replace(/_c\d+(_c\d+)?$/,"")||r.material&&r.material.name||"?";o[s]=(o[s]||0)+a}),{bytes:n,by:o}}function q5(e,t=[]){let n=new Set,o=0,r=[],i=a=>{if(!a||!a.isTexture||a.isRenderTargetTexture||n.has(a)||!a.image)return;n.add(a);let s=a.image,d=s.width||0,g=s.height||0;if(!d||!g)return;let p=d*g*(a.isCompressedTexture?1:4)*(a.generateMipmaps||a.isCompressedTexture&&a.mipmaps&&a.mipmaps.length>1?4/3:1);o+=p,r.push({name:a.name||(s.src||"").split("/").pop().replace(/\?.*$/,"")||"unnamed",w:d,h:g,mb:Hn(p)})};e.traverse(a=>{let s=a.material?[].concat(a.material):[];for(let d of s){for(let g of["map","alphaMap","emissiveMap","normalMap","roughnessMap"])i(d[g]);if(d.uniforms)for(let g of Object.values(d.uniforms))i(g&&g.value)}});for(let a of t)i(a);return r.sort((a,s)=>s.mb-a.mb),{bytes:o,list:r}}function wh(e){let{renderer:t,scene:n}=e,o=[],r=!1,i=null;try{let p=localStorage.getItem(_s);(p==="loading"||p==="ready")&&(i="died while "+p),localStorage.setItem(_s,"loading")}catch{}addEventListener("pagehide",()=>{try{localStorage.setItem(_s,"left")}catch{}});let a=null,s=-1e9,d=(p=!0)=>{let c=performance.now();(p||!a||c-s>1e4)&&(a={geo:I5(n),tex:q5(n,e.extraTextures||[])},s=c);let{geo:f,tex:l}=a,m=(e.targets?e.targets():[]).map(b=>({...b,mb:Hn(b.w*b.h*b.bpp)})),_=+m.reduce((b,E)=>b+E.mb,0).toFixed(1),v=o.slice().sort((b,E)=>b-E),S=v.length?{median:+v[v.length>>1].toFixed(1),p90:+v[Math.floor(v.length*.9)].toFixed(1),n:v.length}:null,y=performance.memory?Hn(performance.memory.usedJSHeapSize):null,x=e.load?e.load():{},h=b=>x[b]===void 0?null:Math.round(x[b]-x.t0),w=t.domElement;return{build:e.build,ua:navigator.userAgent,tier:e.tier?e.tier():null,dpr:+t.getPixelRatio().toFixed(2),canvas:[w.width,w.height],css:[innerWidth,innerHeight],geometryMB:Hn(f.bytes),geometryBy:Object.fromEntries(Object.entries(f.by).sort((b,E)=>E[1]-b[1]).slice(0,12).map(([b,E])=>[b,Hn(E)])),texturesMB:Hn(l.bytes),textures:l.list.slice(0,12),targetsMB:_,targets:m,totalMB:+(Hn(f.bytes)+Hn(l.bytes)+_+(y||0)).toFixed(0),heapMB:y,frame:S,programs:(t.info.programs||[]).length,load:{fetched:h("fetched"),parsed:h("parsed"),meadow:h("meadow"),visited:h("visited"),ready:h("ready"),meadowFetched:h("meadowFetched"),meadowReady:h("meadowReady")},ready:r,lastVisit:i}};window.STATS=()=>d(!0);let g=null;if(e.overlay){g=document.createElement("pre"),g.id="stats",g.style.cssText="position:fixed;left:calc(8px + env(safe-area-inset-left,0px));top:calc(8px + env(safe-area-inset-top,0px));z-index:50;margin:0;padding:6px 8px;font:11px/1.35 ui-monospace,Menlo,monospace;color:#f4efe3;background:rgba(20,22,36,.62);border-radius:6px;pointer-events:none;white-space:pre;",document.body.appendChild(g);let p=()=>{let c=d(!1),f=c.tier||{};g.textContent=[`${c.build}  ${f.memory?"phone tier":"desktop tier"}${f.touch?" touch":""}  dpr ${c.dpr}  ${c.canvas[0]}x${c.canvas[1]}`,`gpu  geo ${c.geometryMB} + tex ${c.texturesMB} + targets ${c.targetsMB}${c.heapMB!=null?" + heap "+c.heapMB:""} = ${c.totalMB} MB`,`frame ${c.frame?c.frame.median+" ms (p90 "+c.frame.p90+")":"-"}  programs ${c.programs}${f.applied&&f.applied.length?"  ladder "+JSON.stringify(f.applied):""}`,`load  fetch ${c.load.fetched}  parse ${c.load.parsed}  build ${c.load.visited}  ready ${c.load.ready} ms  meadow ${c.load.meadowReady} ms`,c.lastVisit?`last visit: ${c.lastVisit}`:""].filter(Boolean).join(`
`)};setInterval(p,1e3),setTimeout(p,100)}return{frame(p){p>0&&p<500&&(o.push(p),o.length>240&&o.shift())},ready(){r=!0;try{localStorage.setItem(_s,"ready")}catch{}},snapshot:d}}var G5=.7,_h=.7,Sh=1.3,U5=1.5,Dc=.25,V5=[2,3],$5=.1,bh=.62,j5=4;function Eh({camera:e,grid:t,eye:n=1.8,pad:o=G5}){let r={grid:t,boxes:[],lines:[],trunk:null,eye:n,pad:o,room:1,close:!1,hold:!1};function i(v){let y=v.geometry.attributes.position;v.updateWorldMatrix(!0,!1);let x=new K,h=new Ze().setFromObject(v),w={N:112,x0:h.min.x,z0:h.min.z,cw:(h.max.x-h.min.x)/112,ch:(h.max.z-h.min.z)/112,h:new Float32Array(12544).fill(-1e9)};for(let b=0;b<y.count;b++){x.fromBufferAttribute(y,b).applyMatrix4(v.matrixWorld);let E=Math.min(111,Math.max(0,Math.floor((x.x-w.x0)/w.cw))),u=Math.min(111,Math.max(0,Math.floor((x.z-w.z0)/w.ch)))*112+E;x.y>w.h[u]&&(w.h[u]=x.y)}for(let b=0;b<6;b++){let E=w.h.slice();for(let z=0;z<112;z++)for(let u=0;u<112;u++){let M=z*112+u;if(E[M]>-1e8)continue;let k=-1e9;for(let[L,R]of[[1,0],[-1,0],[0,1],[0,-1]]){let D=u+L,T=z+R;if(D<0||T<0||D>=112||T>=112)continue;let W=E[T*112+D];W>k&&(k=W)}k>-1e8&&(w.h[M]=k)}}for(let b=0;b<12544;b++)w.h[b]<-1e8&&(w.h[b]=0);r.grid=w}function a(v,S){let y=r.grid;if(!y)return 0;let x=(v-y.x0)/y.cw-.5,h=(S-y.z0)/y.ch-.5;if(x<-1||h<-1||x>y.N||h>y.N)return 0;let w=Math.min(y.N-2,Math.max(0,Math.floor(x))),b=Math.min(y.N-2,Math.max(0,Math.floor(h))),E=Math.min(1,Math.max(0,x-w)),z=Math.min(1,Math.max(0,h-b)),u=y.h,M=y.N,k=u[b*M+w]*(1-E)+u[b*M+w+1]*E,L=u[(b+1)*M+w]*(1-E)+u[(b+1)*M+w+1]*E;return k*(1-z)+L*z}let s=new K,d=new K;function g(v,S,y){v.updateWorldMatrix(!0,!1),v.geometry.computeBoundingBox();let x=new K;v.matrixWorld.decompose(new K,new Bt,x);let h=v.geometry.boundingBox.clone();h.min.x-=S/x.x,h.max.x+=S/x.x,h.min.y-=S/x.y,h.max.y+=S/x.y,h.min.z-=S/x.z,h.max.z+=S/x.z,r.boxes.push({mat:v.matrixWorld.clone(),inv:v.matrixWorld.clone().invert(),bb:h,tag:y})}function p(v,S,y=[]){v.updateWorldMatrix(!0,!1);let x=v.geometry.attributes.position,h=new K,w=[],b=0,E=0,z=-1e9;for(let N=0;N<x.count;N+=Math.max(1,Math.floor(x.count/2e3)))h.fromBufferAttribute(x,N).applyMatrix4(v.matrixWorld),w.push([h.x,h.z]),b+=h.x,E+=h.z,z=Math.max(z,h.y);b/=w.length,E/=w.length;let u=0,M=0,k=0;for(let[N,B]of w)u+=(N-b)**2,M+=(N-b)*(B-E),k+=(B-E)**2;let L=.5*Math.atan2(2*M,u-k),R=Math.cos(L),D=Math.sin(L),T=1e9,W=-1e9;for(let[N,B]of w){let C=(N-b)*R+(B-E)*D;T=Math.min(T,C),W=Math.max(W,C)}r.lines.push({ax:b+R*T,az:E+D*T,bx:b+R*W,bz:E+D*W,r:S,top:z+S,gaps:y.map(([N,B])=>(N-b)*R+(B-E)*D-T),long:W-T})}let c={r:0,slope:0,to:0};function f(v,S){let y=1e9;for(let w of v.gaps)Math.abs(w-S)<Math.abs(y)&&(y=w-S);let x=Math.abs(y),h=Math.min(1,Math.max(0,(x-$5)/bh));return c.r=v.r*h*h*(3-2*h),c.slope=v.r*6*h*(1-h)/bh,c.to=x>1e8||x<.02?0:Math.sign(y),c}function l(v,S){let y=v.dot(S);y<0&&v.addScaledVector(S,-y)}function m(v){let S=1e9;for(let x of r.boxes)S=Math.min(S,x.bb.clampPoint(s.copy(v).applyMatrix4(x.inv),s).applyMatrix4(x.mat).distanceTo(v));for(let x of r.lines){let h=x.bx-x.ax,w=x.bz-x.az,b=Math.min(1,Math.max(0,((v.x-x.ax)*h+(v.z-x.az)*w)/(h*h+w*w||1)));S=Math.min(S,Math.hypot(Math.max(0,Math.hypot(v.x-x.ax-b*h,v.z-x.az-b*w)-x.r),Math.max(0,v.y-x.top)))}let y=r.trunk;return y&&(S=Math.min(S,Math.hypot(Math.max(0,Math.hypot(v.x-y.x,v.z-y.z)-y.r),Math.max(0,v.y-y.top)))),S}function _(v,S=!1){let y=e.position;if(!S)for(let E of r.boxes){if(s.copy(y).applyMatrix4(E.inv),!E.bb.containsPoint(s))continue;let z=[s.x-E.bb.min.x,E.bb.max.x-s.x,1/0,E.bb.max.y-s.y,s.z-E.bb.min.z,E.bb.max.z-s.z],u=0;for(let M=1;M<6;M++)z[M]<z[u]&&(u=M);u===0?s.x=E.bb.min.x:u===1?s.x=E.bb.max.x:u===3?s.y=E.bb.max.y:u===4?s.z=E.bb.min.z:s.z=E.bb.max.z,y.copy(s.applyMatrix4(E.mat)),v&&(d.set(u===0?-1:u===1?1:0,u===3?1:0,u===4?-1:u===5?1:0).transformDirection(E.mat),l(v,d))}for(let E of r.lines){if(y.y>E.top)continue;let z=E.bx-E.ax,u=E.bz-E.az,M=z*z+u*u||1,k=Math.min(1,Math.max(0,((y.x-E.ax)*z+(y.z-E.az)*u)/M)),L=y.x-(E.ax+k*z),R=y.z-(E.az+k*u),D=Math.hypot(L,R),T=E.gaps?.length?f(E,k*E.long):(c.r=E.r,c.slope=c.to=0,c);if(D<T.r){let W=T.r/Math.max(D,1e-4);if(y.x=E.ax+k*z+L*W,y.z=E.az+k*u+R*W,v&&D>1e-4){let N=z/E.long*T.to,B=u/E.long*T.to,C=1/Math.hypot(1,T.slope),I=Math.min(0,v.x*L/D+v.z*R/D);l(v,d.set((L/D+N*T.slope)*C,0,(R/D+B*T.slope)*C)),v.x-=N*I*.8,v.z-=B*I*.8}}}let x=r.trunk;if(x&&y.y<x.top){let E=y.x-x.x,z=y.z-x.z,u=Math.hypot(E,z);if(u<x.r){let M=x.r/Math.max(u,1e-4);y.x=x.x+E*M,y.z=x.z+z*M,v&&u>1e-4&&l(v,d.set(E/u,0,z/u))}}if(S)return;let h=m(y);r.close=h<V5[r.close?1:0];let w=r.close?Math.min(e.near,Dc):r.was&&!r.hold?U5:e.near;r.was=r.close,w!==e.near&&(e.near=w,e.updateProjectionMatrix());let b=Math.max(0,a(y.x,y.z))+r.eye;y.y<b?(y.y=b,v&&v.y<0&&(v.y=0)):v&&v.y<0&&(v.y=Math.max(v.y,-j5*(y.y-b)))}return{COLLIDE:r,solid:m,groundY:a,registerBox:g,registerLine:p,buildGroundGrid:i,collideCamera:_}}function K5(e,t){e?.addEventListener("animationend",n=>{n.animationName==="tip-fade"&&e.classList.add("gone")}),t?.addEventListener?.("change",()=>{t.matches&&e?.classList.remove("gone")})}var X5=[[0,1],[3,1],[5,1],[7,.8],[9,.6],[11,.4],[13,.2]],Y5=[...Array(8)].map((e,t)=>[Math.cos(t*Math.PI/4),Math.sin(t*Math.PI/4)]);function Z5(e,t,n){let o=0;for(let[r,i]of X5){if(i<=o)break;for(let[a,s]of Y5){let d=Math.min(1,Math.max(0,(e(t+r*a,n+r*s)+.1)/.25));if(o=Math.max(o,i*d*d*(3-2*d)),!r)break}}return o}function Q5(){let t=0,n=0,o=!1;return(r,i,a,s)=>{if(r)return o=!0,t=n=0,a;let d=a-i;if(o&&(o=!1,t=d>0&&d<.6?d:0,n=0,t))return a-t;if(!(t>.001))return t=0,a;let g=n+6*t,p=Math.exp(-6*s),c=(t+g*s)*p;return n=(n-6*g*s)*p,t=Math.max(0,Math.min(c,d)),a-t}}function Mh({camera:e,controls:t,canvas:n,hud:o,stickEl:r,collideCamera:i,fov0:a,touchFirst:s,onHeroKey:d,groundY:g=null,locked:p=()=>!1}){let c=o,f=0,l={on:!0,vel:new K,yaw:0,pitch:0,roll:0,lookX:0,lookY:0,drag:!1,lastX:0,lastY:0,fov0:a,push:{f:0,r:0}};function m(){let B=new K;e.getWorldDirection(B),l.pitch=Math.asin(so.clamp(B.y,-1,1)),l.yaw=Math.atan2(-B.x,-B.z),l.roll=0,l.vel.set(0,0,0),l.lookX=l.lookY=0}let _={f:0,r:0},v=!1;function S(){document.body.classList.contains("touch")||(document.body.classList.add("touch"),v=!0,c.setAttribute("aria-label","Drag to look around. Use the stick to move."),K5(document.getElementById?.("turn"),globalThis.matchMedia?.("(orientation: landscape)")))}let y=B=>{B.pointerId===l.dragId&&(l.drag=!1,document.body.classList.remove("dragging"))};n.addEventListener("pointerdown",B=>{if(!(p()||!l.on||B.button>1)&&(B.pointerType==="touch"&&S(),!l.drag)){l.drag=!0,l.dragId=B.pointerId,l.lastX=B.clientX,l.lastY=B.clientY,document.body.classList.add("dragging");try{n.setPointerCapture(B.pointerId)}catch{}}}),addEventListener("pointermove",B=>{if(p()||!l.on||!l.drag||B.pointerId!==l.dragId)return;let C=B.pointerType==="touch"?.003:.0016,I=A=>Math.max(-150,Math.min(150,A));l.lookX-=I(B.clientX-l.lastX)*C,l.lookY-=I(B.clientY-l.lastY)*C,l.lastX=B.clientX,l.lastY=B.clientY}),addEventListener("pointerup",y),addEventListener("pointercancel",y),n.addEventListener("lostpointercapture",y),n.addEventListener("contextmenu",B=>{B.preventDefault(),l.drag&&y({pointerId:l.dragId})});let x=r.querySelector(".knob"),h={id:-1,cx:0,cy:0,R:40};function w(B){let C=B.clientX-h.cx,I=B.clientY-h.cy,A=Math.hypot(C,I),H=Math.min(A/h.R,1),F=A>0?C/A:0,O=A>0?I/A:0,G=H<.12?0:(H-.12)/.88;_.r=F*G,_.f=-O*G,x.style.transform=`translate(${(F*H*h.R).toFixed(1)}px, ${(O*H*h.R).toFixed(1)}px)`}function b(B){B&&B.pointerId!==h.id||(h.id=-1,_.f=_.r=0,r.classList.remove("live"),x.style.transform="")}r.addEventListener("pointerdown",B=>{if(p()||h.id>=0)return;S();let C=r.getBoundingClientRect();h.cx=C.left+C.width/2,h.cy=C.top+C.height/2,h.id=B.pointerId,r.classList.add("live");try{r.setPointerCapture(B.pointerId)}catch{}w(B),B.preventDefault()}),r.addEventListener("pointermove",B=>{B.pointerId===h.id&&w(B)}),r.addEventListener("pointerup",b),r.addEventListener("pointercancel",b),r.addEventListener("lostpointercapture",b),s&&S();let E=Q5();function z(B){if(p())return;let I=B>0&&Math.abs(l.lookX)+Math.abs(l.lookY)<1e-7&&!N()?1:1-Math.exp(-B*14),A=l.lookX*I,H=l.lookY*I;l.lookX-=A,l.lookY-=H,l.yaw+=A,l.pitch=so.clamp(l.pitch+H,-1.25,1.25);let F=l.yaw,O=l.pitch,G=Math.cos(O);l.push.f=(k.w?1:0)-(k.s?1:0)+_.f,l.push.r=(k.d?1:0)-(k.a?1:0)+_.r;let U=l.ground,$=U&&U.update(e.position,B),re=!!($&&$.walk),Z=re?R.set(-Math.sin(F),0,-Math.cos(F)):R.set(-Math.sin(F)*G,Math.sin(O),-Math.cos(F)*G),J=D.set(Math.cos(F),0,-Math.sin(F)),ae=T.set(0,0,0);k.w&&ae.add(Z),k.s&&ae.sub(Z),k.d&&ae.add(J),k.a&&ae.sub(J),(_.f||_.r)&&ae.addScaledVector(Z,_.f).addScaledVector(J,_.r);let te=ae.lengthSq()>0,ne=g?Math.max(0,g(e.position.x,e.position.z)):0,xe=g?Z5(g,e.position.x,e.position.z)*(1-Math.min(1,Math.max(0,(e.position.y-ne-6)/14))):0,X=$?$.speed:18,Y=X+(Math.min(X,9)-X)*xe;if(te){let ce=ae.length();ae.multiplyScalar(Y*Math.min(ce,1)/ce)}let ee=te?4:6;if(te&&(f+=B,f>=.65&&c.classList.add("used")),l.vel.lerp(ae,1-Math.exp(-B*ee)),!te&&l.vel.lengthSq()<1e-4&&l.vel.set(0,0,0),e.position.addScaledVector(l.vel,B),re)U.constrain(e.position,l.vel,B);else{e.position.y<1.2&&(e.position.y=1.2,l.vel.y<0&&(l.vel.y=0));let ce=e.position.x-14.5,pe=e.position.z,ge=Math.hypot(ce,pe);ge>300&&(e.position.x=14.5+ce*300/ge,e.position.z=pe*300/ge)}l.roll=0,e.rotation.set(O,F,0,"YXZ");let Q=e.position.y;U?.guiding||i(l.vel,re),e.position.y=E(re,Q,e.position.y,B),t.target.copy(e.position).addScaledVector(Z,60)}let u=new Set(["w","a","s","d"]);function M(B){return B instanceof Element&&!!B.closest('input, select, textarea, [contenteditable="true"]')}addEventListener("keydown",B=>{if(p()||B.repeat||B.isComposing||B.metaKey||B.ctrlKey||B.altKey||M(B.target))return;let C=B.key.toLowerCase();if(C==="h"){l.ground?.guiding||d();return}u.has(C)&&(k[C]=!0,c.querySelector(`[data-key="${C}"]`).classList.add("held"),B.preventDefault())}),addEventListener("keyup",B=>{let C=B.key.toLowerCase();u.has(C)&&(k[C]=!1,c.querySelector(`[data-key="${C}"]`).classList.remove("held"))});let k={w:!1,a:!1,s:!1,d:!1};function L(){for(let B in k)k[B]=!1;c.querySelectorAll(".held").forEach(B=>B.classList.remove("held")),l.drag=!1,document.body.classList.remove("dragging"),l.lookX=l.lookY=0,l.vel.set(0,0,0),b()}addEventListener("blur",L),addEventListener("focusin",B=>{M(B.target)&&L()}),addEventListener("visibilitychange",()=>{document.hidden&&L()});let R=new K,D=new K,T=new K;function W(B){if(p()||!(k.w||k.a||k.s||k.d)||(e.getWorldDirection(R),R.y=0,R.lengthSq()<1e-6))return;R.normalize(),D.set(-R.z,0,R.x);let C=Math.max(t.getDistance(),8)*.2*B;T.set(0,0,0),k.w&&T.addScaledVector(R,C),k.s&&T.addScaledVector(R,-C),k.d&&T.addScaledVector(D,C),k.a&&T.addScaledVector(D,-C),e.position.add(T),t.target.add(T);let I=t.target.x-14.5,A=t.target.z,H=Math.hypot(I,A);if(H>260){let F=260/H,O=new K(I*(F-1),0,A*(F-1));t.target.add(O),e.position.add(O)}}function N(){return k.w||k.a||k.s||k.d||!!(_.f||_.r)||l.drag||l.vel.lengthSq()>1e-4||Math.abs(l.lookX)+Math.abs(l.lookY)>1e-4}return{FLY:l,MOVE:_,KEYS:k,syncFromCamera:m,fly:z,walk:W,releaseMovement:L,enableTouch:S,active:N,get touchActive(){return v}}}function kh({renderer:e,q:t,touchFirst:n,dev:o,knobs:r,mirrorTarget:i,onDprChange:a,light:s=!1,hooks:d={}}){let g=n||t.get("tier")==="phone"||s;g&&(r.shadow=2048),o&&t.get("shadow")&&(r.shadow=+t.get("shadow"));let p=T=>Math.min(T,s?1:g?1.5:2),c=p(devicePixelRatio),f=()=>t.get("dpr")?Math.max(.5,Math.min(+t.get("dpr")||c,c)):c,l=f(),m=g?2e6:42e5,_=T=>{let W=innerWidth*innerHeight*T*T;return W>m?T*Math.sqrt(m/W):T},v={on:!t.has("capture")&&t.get("tier")!=="full"&&!t.get("dpr"),readyAt:0,t0:performance.now(),dts:[],span:0,period:1/0,late:0,calm:0,lastDown:0,lastStepUp:0,step:0,applied:[],undo:[],ups:[],ladder:g?[{dpr:1.25},{dpr:1},{kuwHalf:!0},{shadow:1024},{shadowHold:!0}]:[{dpr:1.5},{dpr:1.25},{mirror:256},{shadow:2048},{shadow:1024},{mirrorHalf:!0},{samples:0},{bladeNear:.5},{dpr:1}]},S=1/0;function y(){e.setDrawingBufferSize(innerWidth,innerHeight,_(l)),a()}function x(T){l=T,y()}let h,w=!1;function b(){clearTimeout(h),w=!1,h=setTimeout(()=>{w=innerWidth>0&&innerHeight>0},100)}function E(){return w?(w=!1,y(),!0):!1}function z(){typeof matchMedia=="function"&&matchMedia(`(resolution: ${devicePixelRatio}dppx)`).addEventListener("change",()=>{c=p(devicePixelRatio),l=Math.min(f(),S),b(),z()},{once:!0})}z();function u(T){let W=[];if(T.dpr!==void 0){if(T.dpr>=l)return null;let N=S;S=T.dpr,x(Math.min(l,S)),W.push(()=>{S=N,x(Math.min(f(),S))})}if(T.mirror){let N=i();if(!N)return null;let B=N.width;N.setSize(T.mirror,T.mirror),W.push(()=>N.setSize(B,B))}if(T.shadow){let N=r.shadow;r.shadow=Math.min(r.shadow||4096,T.shadow),W.push(()=>{r.shadow=N})}if(T.mirrorHalf){let N=r.mirrorHalf;r.mirrorHalf=!0,W.push(()=>{r.mirrorHalf=N})}if(T.shadowHold){let N=r.shadowHold;r.shadowHold=!0,W.push(()=>{r.shadowHold=N})}if(T.kuwHalf&&d.kuwHalf){let N=d.kuwHalf(!0);W.push(()=>d.kuwHalf(N))}if(T.samples!==void 0&&d.samples){let N=d.samples(T.samples);W.push(()=>d.samples(N))}if(T.bladeNear!==void 0&&d.bladeNear){let N=d.bladeNear(T.bladeNear);W.push(()=>d.bladeNear(N))}return v.applied.push(T),console.info("tier: "+JSON.stringify(T)+" (late frames)"),()=>{for(let N of W)N();v.applied.splice(v.applied.lastIndexOf(T),1),console.info("tier: back from "+JSON.stringify(T))}}let M=2e3,k=1e4;function L(T){return T.sort((W,N)=>W-N),T[Math.floor(T.length*.1)]}if(v.on&&typeof requestAnimationFrame=="function"){let T=[],W=0,N=performance.now(),B=C=>{let I=C-N;N=C,I>0&&I<200&&(T.push(I),W+=I),W>=M&&T.length>=30&&(v.period=Math.min(v.period,L(T)),T.length=0,W=0),!v.readyAt&&performance.now()-v.t0<6e4&&requestAnimationFrame(B)};requestAnimationFrame(C=>{N=C,requestAnimationFrame(B)})}function R(T,W,N=20){if(T>=200||(v.dts.push(T),v.span+=T,v.span<M||v.dts.length<30))return;let B=v.dts;v.dts=[],v.span=0,v.period=Math.min(v.period,L(B));let C=Math.max(1.5*v.period,N),I=0;for(let H of B)H>C&&I++;if(v.late=I/B.length,v.late>.2){if(v.calm=0,W-v.lastDown<4e3&&v.lastStepUp<v.lastDown)return;for(;v.step<v.ladder.length;){let H=v.step++,F=u(v.ladder[H]);if(F){v.undo.push({i:H,undo:F}),v.lastDown=W;break}}return}v.calm=v.late<.02?v.calm+M:0;let A=v.undo[v.undo.length-1];v.calm<k||!A||(v.ups[A.i]||0)>=2||(v.undo.pop(),A.undo(),v.step=A.i,v.ups[A.i]=(v.ups[A.i]||0)+1,v.calm=0,v.lastStepUp=W)}return{memory:g,light:s,TIER:v,get dpr(){return l},fitDpr:_,applyDpr:x,tierApply:u,tierStep:R,wholeLadder:()=>{for(let T of v.ladder)u(T);v.step=v.ladder.length},requestResize:b,resizeForFrame:E,get resizePending(){return w}}}function Bc(e,t){let n=e.capabilities.getMaxAnisotropy();e.capabilities.getMaxAnisotropy=()=>Math.min(t,n)}function zh(e){let n=new Uint8Array(131072),o=30263;function r(c,f){let l=new Float32Array(c*f);for(let m=0;m<l.length;m++)o=Math.imul(o,1664525)+1013904223>>>0,l[m]=o/4294967296-.5;return(m,_)=>{let v=m*c/256,S=_*f/256,y=Math.floor(v),x=Math.floor(S),h=v-y,w=S-x,b=E=>l[E*c+y]*(1-h)+l[E*c+(y+1)%c]*h;return b(x)*(1-w)+b((x+1)%f)*w}}let i=r(256,256),a=r(108,132),s=r(36,95),d=r(21,18),g=c=>Math.min(255,Math.max(0,Math.round(127.5+255*c)));for(let c=0;c<256;c++)for(let f=0;f<256;f++){let l=2*(c*256+f),m=s(f,c);n[l]=g(.54*i(f,c)+.67*a(f,c)+.38*m),n[l+1]=g(1.08*d(f,c)+.46*m)}let p=new e.DataTexture(n,256,256,e.RGFormat);return p.wrapS=p.wrapT=e.RepeatWrapping,p.minFilter=p.magFilter=e.LinearFilter,p.needsUpdate=!0,p}var Hc=8,Nc=12,J5=2;function eg(e,t,n=0,o=0,r=t){return e?Math.min(t,Math.ceil(t*(1-e/Nc))+1+Math.ceil((n*1.3+o/4)*r)):t}var Wc=(e,t=0)=>e+J5+2+t;function Lh(e,t){let n=!!e.createQuery,o=e.ANY_SAMPLES_PASSED,r=new xt({name:"skyline",depthTest:!1,depthWrite:!1,colorWrite:!1,uniforms:t,vertexShader:"void main(){ gl_Position = vec4(position.xy, 0.0, 1.0); }",fragmentShader:`precision highp float; uniform sampler2D tDepth; uniform float uNear, uFar;
      void main(){ float dz = texelFetch(tDepth, ivec2(gl_FragCoord.xy), 0).r; if (uNear*uFar/(uFar-dz*(uFar-uNear)) >= 2100.) discard; gl_FragColor = vec4(1.0); }`}),i=new go,a=[],s=new Te,d=new Te,g=new K,p=new K,c=new Bt,f=new Bt,l=new K,m=0,_=0,v=!1,S=!1,y=new Te,x=new Te;for(let h=0;n&&h<Hc;h++){let w=new De(new xo(2,2/Nc).translate(0,1-(2*h+1)/Nc,0),r);w.frustumCulled=!1,w.renderOrder=h,w.onBeforeRender=()=>{e.beginQuery(o,a[h]||=e.createQuery())},w.onAfterRender=()=>e.endQuery(o),i.add(w)}return{scene:i,get clear(){return m},line(h,w){if(!n)return w;if(v&&e.getQueryParameter(a[Hc-1],e.QUERY_RESULT_AVAILABLE)){for(v=!1,m=0;!S&&m<Hc&&!e.getQueryParameter(a[m],e.QUERY_RESULT);)m++;s.copy(y),d.copy(x),_=m?4:20}if(!m)return w;s.decompose(g,c,l),h.matrixWorld.decompose(p,f,l);let b=c.angleTo(f),E=g.distanceTo(p),z=.5*w*Math.abs(h.projectionMatrix.elements[5]);return b>.2||E>2||!d.equals(h.projectionMatrix)?(m=0,S=v,_=Math.min(_,4),w):eg(m,w,b,E,z)},ask(h){return!n||v||e.isContextLost()||_-- >0?!1:(v=!0,S=!1,y.copy(h.matrixWorld),x.copy(h.projectionMatrix),!0)}}}function Th({renderer:e,samples:t,halfKuwahara:n=!1,lean:o=!1}){let r=new Ko(2,2,{minFilter:$t,magFilter:$t,colorSpace:ho,samples:t});r.depthTexture=new ii(2,2),r.depthTexture.type=W0;let i=new go,a=new j0(-1,1,1,-1,0,1),s=new xt({defines:{FAST:1,CEL:0},uniforms:{tPaper:{value:zh(Ae)},tDiffuse:{value:r.texture},tDepth:{value:r.depthTexture},tBox:{value:null},uRes:{value:new Se(2,2)},uRadius:{value:4},uGrain:{value:.04},uMix:{value:.12},uEdge:{value:.35},uSat:{value:1.1},uCel:{value:0},uSepia:{value:.1},uTime:{value:0},uNear:{value:.5},uFar:{value:6e3}},vertexShader:`varying vec2 vUv;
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
      }`});i.add(new De(new xo(2,2),s));let d=new xt({defines:{FAST:0,CEL:0},uniforms:s.uniforms,vertexShader:s.vertexShader,fragmentShader:s.fragmentShader}),g=new go;g.add(new De(new xo(2,2),d));let p=Lh(e.getContext(),{tDepth:s.uniforms.tDepth,uNear:s.uniforms.uNear,uFar:s.uniforms.uFar}),c=0;function f(O,G,U){let $=e.autoClear;O.scissorTest=!1,e.setRenderTarget(O),e.clear(),O.scissor.set(0,0,O.width,Math.min(U,O.height)),O.scissorTest=!0,e.setRenderTarget(O),e.autoClear=!1,e.render(G,a),e.autoClear=$,O.scissorTest=!1}let l=n,m=o,_,v,S=()=>m&&!l;function y(){let O=l?$t:po,G={type:Ho,minFilter:O,magFilter:O,depthBuffer:!1,generateMipmaps:!1};if(_?.dispose(),v?.dispose(),S()){let U={type:Bo,colorSpace:ho,depthBuffer:!1,generateMipmaps:!1},$=re=>new Ko(2,2,{...U,minFilter:re,magFilter:re});_=$($t),v=$(po)}else _=new Ko(2,2,{...G,minFilter:po,magFilter:po}),v=new Ko(2,2,G);for(let U of[s,x,h])!!U.defines.LEAN!==S()&&(S()?U.defines.LEAN=1:delete U.defines.LEAN,U.needsUpdate=!0)}let x=new xt({glslVersion:aa,defines:{LEAN_VAR:"1.20"},uniforms:{tA:{value:null},uStep:{value:new Se}},vertexShader:`varying vec2 vUv;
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
      }`}),h=new xt({glslVersion:aa,defines:{LEAN_VAR:"1.20"},uniforms:{tA:{value:null},uStep:{value:new Se}},vertexShader:x.vertexShader,fragmentShader:`precision highp float;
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
      }`});y();let w=new go,b=new go;w.add(new De(new xo(2,2),x)),b.add(new De(new xo(2,2),h));let E=(()=>{let O=e.getContext();return!!(O.getExtension("EXT_color_buffer_float")||O.getExtension("EXT_color_buffer_half_float"))})();E||console.warn("post: no float colour buffers - Kuwahara keeps the 100-tap loop");function z(){let O=e.getPixelRatio(),G=Math.floor(innerWidth*O),U=Math.floor(innerHeight*O);r.setSize(G,U);let $=l?.5:1;_.setSize(Math.ceil(G*$),Math.ceil(U*$)),v.setSize(_.width,_.height),s.uniforms.tDepth.value=r.depthTexture,s.uniforms.uRes.value.set(G,U)}z();let u=null,M=O=>{u=O},k=null,L=O=>{k=O},R=[],D=O=>{R.push(O)};function T(O,G,U){W(O,G,U),k?.(r,G);for(let $ of R)$(r,G)}function W(O,G,U){s.uniforms.uNear.value=G.near,s.uniforms.uFar.value=G.far,e.setRenderTarget(r),e.render(O,G);let $=u?u(r,G):r.texture;s.uniforms.tDiffuse.value=$;let re=E&&!U.kuwLoop&&s.uniforms.uRadius.value===4&&s.uniforms.uMix.value>.001,Z=s.uniforms.uCel.value>.001?1:0,J=re&&!l&&!Z&&U.skyline!==!1,ae=J?p.line(G,r.height):r.height,te=c===2?ae:r.height,ne=te<r.height;if(T.line=te/r.height,re){let Q=x.uniforms;Q.tA.value=$,Q.uStep.value.set(1/r.width,0),ne?f(_,w,Wc(te,3)):(e.setRenderTarget(_),e.render(w,a)),h.uniforms.tA.value=_.texture,h.uniforms.uStep.value.set(0,1/_.height),ne?f(v,b,Wc(te)):(e.setRenderTarget(v),e.render(b,a)),s.uniforms.tBox.value=v.texture}let xe=s.defines;(xe.FAST!==+re||xe.CEL!==Z)&&(xe.FAST=+re,xe.CEL=Z,s.needsUpdate=!0),e.setRenderTarget(null),ae<r.height&&!c&&(c=1,e.compileAsync(g,a).then(()=>{c=2},()=>{}));let X=J&&p.ask(G);if(!ne&&!X)return e.render(i,a);let Y=e.autoClear,ee=e.getPixelRatio();e.clear(),e.autoClear=!1,X&&e.render(p.scene,a),ne&&(e.setScissorTest(!0),e.setScissor(0,0,r.width,(te+.5)/ee)),e.render(i,a),ne&&(e.setScissor(0,(te+.5)/ee,r.width,r.height),e.render(g,a),e.setScissorTest(!1)),e.autoClear=Y}async function N(O,G,U=null,$=[]){let re=e.getRenderTarget(),Z=O.fog;try{e.setRenderTarget(r);let J=U?e.compileAsync(B(U),G,O):e.compileAsync(O,G),ae=null;try{O.fog=null,ae=$.length&&e.compileAsync(B($),G,O)}finally{O.fog=Z}let te=E&&Promise.all([w,b].map(xe=>e.compileAsync(xe,a)));e.setRenderTarget(null),s.defines.FAST=+E;let ne=e.compileAsync(i,a);await Promise.all([J,ae,te,ne])}finally{e.setRenderTarget(re)}}let B=O=>({traverse:G=>O.forEach(G),traverseVisible(){}});function C(O,G,U){let $=e.getRenderTarget();try{e.setRenderTarget(r),e.compile(B([O]),U,G)}finally{e.setRenderTarget($)}}function I(O){r.samples!==O&&(r.samples=O,r.dispose())}function A(O){l!==!!O&&(l=!!O,y(),z())}function H(O){m!==!!O&&(m=!!O,y(),z())}return{material:s,skyline:p,resize:z,render:T,setDay:M,setOver:L,addOver:D,prepare:N,prepareOne:C,targets:()=>[{name:"painterly "+r.samples+"x",w:r.width,h:r.height,bpp:8*(r.samples+1)},{name:"kuwahara",w:_.width,h:_.height,bpp:S()?8:16}],setSamples:I,setKuwaharaHalf:A,setLean:H,get kuwaharaHalf(){return l},get samples(){return r.samples},get target(){return r}}}function Ss(e,t,n){let o=Math.max(0,Math.min(1,(n-e)/(t-e)));return o*o*(3-2*o)}function Rh(e,t){let n=e?.uniforms?.uGroundBox?.value;if(!n)return 0;let o=Math.max(n.x-t.x,0,t.x-n.x-n.z),r=Math.max(n.y-t.z,0,t.z-n.y-n.w),i=Math.hypot(o,r);return i<=8?1:1-Ss(8,32,i)*(1-Ss(.06,.16,(t.y-.02)/i))}function Ah(e,t,n,o){let r=e?.tex?.image,i=e?.uniforms?.uGroundBox?.value;if(!r?.data||!i||t.y>10||t.y<.5)return n;let{width:a,height:s,data:d}=r,g=(t.x-i.x)*a/i.z-1,p=(t.z-i.y)*s/i.w-1;if(!(g>=-.5&&p>=-.5&&g<a-1&&p<s-1))return n;let c=Math.max(0,g),f=Math.max(0,p),l=Math.floor(c),m=Math.floor(f),_=c-l,v=f-m,S=4*(l+m*a)+3,y=S+4*a,x=d[S]+(d[S+4]-d[S])*_,h=d[y]+(d[y+4]-d[y])*_,w=8-(x+(h-x)*v)*(16/255),b=Ss(2.9,6.3,w)*(1-Ss(5.5,10,t.y));return n+(Math.min(o?.085:.13,n)-n)*b}var Pa=class e extends De{constructor(t,n={}){super(t),this.isReflector=!0,this.type="Reflector",this.camera=new ai;let o=this,r=n.color!==void 0?new jt(n.color):new jt(8355711),i=n.textureWidth||512,a=n.textureHeight||512,s=n.clipBias||0,d=n.shader||e.ReflectorShader,g=n.multisample!==void 0?n.multisample:4,p=new V0,c=new K,f=new K,l=new K,m=new Te,_=new K(0,0,-1),v=new Je,S=new K,y=new K,x=new Je,h=new Te,w=new Te,b=this.camera,E=new Ko(i,a,{samples:g,type:Ho}),z=new Te;this.projectionInverse=z,n.soft&&(E.texture.generateMipmaps=!0,E.texture.minFilter=vr,E.depthTexture=new ii(i,a));let u=new xt({name:d.name!==void 0?d.name:"unspecified",uniforms:G0.clone(d.uniforms),fragmentShader:d.fragmentShader,vertexShader:d.vertexShader});u.uniforms.tDiffuse.value=E.texture,u.uniforms.color.value=r,u.uniforms.textureMatrix.value=h,this.material=u,this.onBeforeRender=function(M,k,L){if(o.holdAll&&!o.holdDirection||(f.setFromMatrixPosition(o.matrixWorld),l.setFromMatrixPosition(L.matrixWorld),m.extractRotation(o.matrixWorld),c.set(0,0,1),c.applyMatrix4(m),S.subVectors(f,l),S.dot(c)>0))return;if(S.reflect(c).negate(),S.add(f),m.extractRotation(L.matrixWorld),_.set(0,0,-1),_.applyMatrix4(m),_.add(l),y.subVectors(f,_),y.reflect(c).negate(),y.add(f),b.position.copy(S),o.holdAll){b.updateMatrixWorld(),h.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),h.multiply(w),h.multiply(b.matrixWorldInverse),h.multiply(o.matrixWorld);return}if(b.up.set(0,1,0),b.up.applyMatrix4(m),b.up.reflect(c),b.lookAt(y),b.far=L.far,b.updateMatrixWorld(),b.projectionMatrix.copy(L.projectionMatrix),b.projectionMatrix.elements[8]*=-1,o.margin>1){let B=b.projectionMatrix.elements,C=o.margin;B[0]/=C,B[5]/=C,B[8]/=C,B[9]/=C}{let B=b.projectionMatrix.elements,C=B[14]/(B[10]-1),I=6e4;B[10]=-(I+C)/(I-C),B[14]=-2*I*C/(I-C)}w.copy(b.projectionMatrix),h.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),h.multiply(b.projectionMatrix),h.multiply(b.matrixWorldInverse),h.multiply(o.matrixWorld),p.setFromNormalAndCoplanarPoint(c,f),p.applyMatrix4(b.matrixWorldInverse),v.set(p.normal.x,p.normal.y,p.normal.z,p.constant);let R=b.projectionMatrix;if(x.x=(Math.sign(v.x)+R.elements[8])/R.elements[0],x.y=(Math.sign(v.y)+R.elements[9])/R.elements[5],x.z=-1,x.w=(1+R.elements[10])/R.elements[14],v.multiplyScalar(2/v.dot(x)),R.elements[2]=v.x,R.elements[6]=v.y,R.elements[10]=v.z+1-s,R.elements[14]=v.w,o.holdTexture)return;z.copy(R).invert(),o.visible=!1;let D=M.getRenderTarget(),T=M.xr.enabled,W=M.shadowMap.autoUpdate;M.xr.enabled=!1,M.shadowMap.autoUpdate=!1,M.setRenderTarget(E),M.state.buffers.depth.setMask(!0),M.autoClear===!1&&M.clear(),M.render(k,b),M.xr.enabled=T,M.shadowMap.autoUpdate=W,M.setRenderTarget(D);let N=L.viewport;N!==void 0&&M.state.viewport(N),o.visible=!0},this.getRenderTarget=function(){return E},this.dispose=function(){E.dispose(),o.material.dispose()}}};Pa.ReflectorShader={name:"ReflectorShader",uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null}},vertexShader:`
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

		}`};function Dh(e){let t=null,n=!1,o=!1,r=!1,i=0,a=e.ANY_SAMPLES_PASSED_CONSERVATIVE;return{update(s){return s||(o=r=!1,i=0),t&&!n&&e.getQueryParameter(t,e.QUERY_RESULT_AVAILABLE)&&(r=o&&!e.getQueryParameter(t,e.QUERY_RESULT),e.deleteQuery(t),t=null),r},begin(s){t||s<i||!e.createQuery||e.isContextLost()||(t=e.createQuery(),t&&(o=n=!0,e.beginQuery(a,t),i=s+(r?75:240)))},end(){n&&(e.endQuery(a),n=!1)}}}function Bh(e,t,n,o,r=!1){return e&&n>=0&&n<(t?330:r?125:o?63:32)}function Hh({renderer:e,camera:t,scene:n,memoryTier:o,time:r,shadow:i,boatWaterline:a,sun:s,dev:d=[],ground:g=null,seen:p=null,mirror:{MIRROR:c,MIRROR_KEEP:f,LOD:l,knobs:m,applyBladeLod:_,skip:v=[],leaf:S=null,holdFrame:y=null,lods:x=null}}){let h=new Pa(new ef(2620,72),{clipBias:0,textureWidth:512,textureHeight:512,color:16777215,soft:!0,multisample:o&&!(typeof location<"u"&&/[?&]mmsaa=4/.test(location.search))?0:4});h.margin=o?1.12:1;{let N=e.getContext();!N.getExtension("EXT_color_buffer_float")&&!N.getExtension("EXT_color_buffer_half_float")&&(h.getRenderTarget().texture.type=Bo)}h.rotation.x=-Math.PI/2,h.position.set(14.5,.02,0);let w=h.material;w.uniforms.uSwell={value:new Je};let b=h.userData.swell=U1(w.uniforms.uSwell.value);w.uniforms.uTime=r,w.uniforms.uAway={value:0},w.uniforms.uClean={value:1},Object.assign(w.uniforms,{uShMatrix:i.matrix,uShMap:i.map,uShNear:i.near,uShSize:i.size,uShOn:i.on,uShLite:i.lite}),w.uniforms.uBoatPointCount={value:0},w.uniforms.uBoatPlanes={value:Array.from({length:32},()=>new K)},w.uniforms.uBoatCenter={value:new Se},a.then(N=>{tg(N).forEach((B,C)=>w.uniforms.uBoatPlanes.value[C].set(...B)),w.uniforms.uBoatCenter.value.set(...N.center),w.uniforms.uBoatPointCount.value=N.polygon.length}).catch(N=>console.error(N));let E=h.getRenderTarget();h.userData.mirror={width:512,setSize(N){this.width=N,this.shape()},shape(){let N=o?Math.sqrt(so.clamp(t.aspect,.4,2.5)):1,B=4*Math.round(this.width*N/4),C=4*Math.round(this.width/N/4);(B!==E.width||C!==E.height)&&E.setSize(B,C)}};let z=Dh(e.getContext()),u=-1/0;Object.assign(w.uniforms,{tMirrorDepth:{value:E.depthTexture},uMirrorProjInv:{value:h.projectionInverse},uMirrorRad:{value:new Se(1,1)},uMirrorSize:{value:new Se(E.width,E.height)},uSoft:{value:new Se(.008,1)}}),w.uniforms.uSun=s,w.uniforms.uGlitter={value:new Je(.1,1.05,.14,.78)},Object.assign(w.uniforms,{uBoatAxis:$e.axis,uBoatHeave:$e.heave,uBoatRoll:$e.roll,uBoatPitch:$e.pitch}),w.uniforms.uCamF={value:new Se(0,-1)},w.uniforms.uVfov={value:so.degToRad(t.fov)},w.uniforms.uCamPitch={value:0},g&&Object.assign(w.uniforms,g.uniforms,{uBedTile:wr.bed}),o&&(w.defines=Object.assign(w.defines||{},{CHEAP_WATER:""}));for(let N of d)w.defines=Object.assign(w.defines||{},{["WDEV_"+N.toUpperCase()]:""});h.updateMatrixWorld(!0),w.uniforms.uSeaWorldInverse={value:h.matrixWorld.clone().invert()},w.polygonOffset=!1,g&&(w.blending=A0,w.blendSrcAlpha=D0,w.blendDstAlpha=B0),w.vertexShader=`
    uniform mat4 uShMatrix; varying vec4 vShCoord;
    varying vec4 vWaterShadow;
    ${g?"uniform vec4 uGroundBox; uniform vec2 uShSize;":""}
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
      ${g?`



      vec2 halfGrid=.5*uGroundBox.zw, mid=uGroundBox.xy+halfGrid;
      vec2 centre=(uShMatrix*vec4(mid.x,15.,mid.y,1.)).xy;
      vec2 radius=abs(uShMatrix[0].xy)*halfGrid.x+abs(uShMatrix[2].xy)*halfGrid.y+abs(uShMatrix[1].xy)*17.;
      radius+=vec2(1.52/${(2*Zt.half).toFixed(1)})+1.1/max(vec2(1.),uShSize);
      vWaterShadow=vec4(max(vec2(0.),centre-radius),min(vec2(1.),centre+radius));`:"vWaterShadow=vec4(0.,0.,1.,1.);"}
      gl_Position = projectionMatrix * viewMatrix * wp;
    }`,w.fragmentShader=`
    ${It}
    ${g?`#define WATER_GROUND
`+Zo+kf:""}
    ${zu}
    ${qf}
    uniform sampler2D tDiffuse;
    uniform sampler2D tMirrorDepth;
    uniform mat4 uShMatrix;
    ${ka}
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
    ${V1}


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
          const float BOX = ${(2*Zt.half).toFixed(1)};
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
        if (moored > .9) { vec2 q_ = pierFrame(fromPier), foot_ = pierFoot(q_); foot_.x *= mix(1., .64, step(1.26, abs(q_.x))); vec2 m_ = (q_ - vec2(${ot.mooring}))*.76; bool pile = dot(m_, m_) < dot(foot_, foot_); vec2 f_ = pile ? m_ : foot_;
          if (dot(f_, f_) < .08) line_ = max(line_, brokenLine(length(f_) - .100, (atan(f_.y, f_.x)/6.2831853 + .5)*4., 3. + floor(q_.x*2.) + 7.*step(0., q_.y), planePx)); }
        col = mix(col, base*1.25 + .23, .90*line_*mix(.72, 1., litSun)); }
      if (inBoat) discard;
      col*=(1.-vec3(.25,.18,.12)*hullShade)*(1.-vec3(.68,.60,.50)*hullWet);
      gl_FragColor = vec4(srgb2lin(col), (1.-transmission)*(1.-uAway*(1.-smoothstep(14.,30.,length(toP.xz)))));
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
    }`;{let N=h.onBeforeRender,B=new Ot,C=new Te,I=[],A=h.userData.mirrored={seen:!0};h.drawMirror=function(...F){if(m.noMirror)return;let O=m.mirrorHoldMode!=="texture";h.holdAll=k&&O,h.holdDirection=m.mirrorHoldMode==="direction",h.holdTexture=k&&!O,k||h.userData.mirror.shape();let G=()=>{N.apply(this,F);let Z=h.camera.projectionMatrix.elements;w.uniforms.uMirrorRad.value.set(Z[0]/2,Z[5]/2),w.uniforms.uMirrorSize.value.set(E.width,E.height)};if(k){(!h.holdAll||h.holdDirection)&&G();return}L.copy(t.matrixWorld),R.copy(t.projectionMatrix),u=performance.now(),x&&x.mirror(),c.value=1;let U=i.lite.value;U&&m.mirrorPlain!==!1&&(i.lite.value=2);let $=f.value;m.mirrorKeep===void 0&&(f.value=Ah(g,t.position,$,o));let re=m.mirrorKeep===void 0?Rh(g,t.position):0;_(t,f.value,l.value>=.5,m.lodRangeOff,!0,re),S&&S.mirror();for(let Z of v)I.push(Z.visible),Z.visible=!1;try{G()}finally{c.value=0,i.lite.value=U,f.value=$;for(let Z=v.length-1;Z>=0;Z--)v[Z].visible=I.pop();S&&S.main(),x&&x.main(),_(t,1,l.value>=.5,m.lodRangeOff)}};let H=n.onAfterShadows;n.onAfterShadows=function(F,O,G){H&&H.apply(this,arguments),!(G!==t||!h.visible)&&(C.multiplyMatrices(G.projectionMatrix,G.matrixWorldInverse),B.setFromProjectionMatrix(C),(!h.frustumCulled||B.intersectsObject(h))&&(!p||(A.seen=p(G)))&&h.drawMirror(F,O,G))},h.onBeforeRender=function(F,O,G){G===t&&z.begin(performance.now())},h.onAfterRender=function(F,O,G){G===t&&z.end()}}h.renderOrder=1,n.add(h);let M=new K,k=!1,L=new Te,R=new Te,D=()=>m.mirrorHold!==void 0&&m.mirrorHold!==null?!!m.mirrorHold:(m.mirrorHalf!==void 0?m.mirrorHalf:o)&&!m.mirrorEveryFrame&&!!(y?y():(T++&1)===1),T=0;function W(N,B,C=!1,I=null){let A=I?Math.hypot(N.position.x-I.x,N.position.z-I.z):1/0,H=C?0:so.smoothstep(A,3.2,6.4);B.value=h.position.y=.02+H*(Ff(w.uniforms.uTime.value)-.02)+b.tick(w.uniforms.uTime.value),h.updateMatrixWorld(),w.uniforms.uSeaWorldInverse.value.copy(h.matrixWorld).invert(),N.updateWorldMatrix(!0,!1);let F=L.equals(N.matrixWorld)&&R.equals(N.projectionMatrix),O=z.update(F),G=performance.now()-u;m.mirrorHold!=null||m.mirrorEveryFrame||m.mirrorHalf===!1?k=D()&&(m.mirrorHold!=null||F):k=Bh(F,O,G,o,D()),!(k&&m.mirrorHoldMode!=="texture")&&(N.getWorldDirection(M),h.material.uniforms.uCamPitch.value=Math.min(Math.max(-M.y,0),1),h.material.uniforms.uVfov.value=so.degToRad(N.fov),M.y=0,M.lengthSq()>1e-6&&(M.normalize(),h.material.uniforms.uCamF.value.set(M.x,M.z)))}return{mesh:h,updateCamera:W,swell:b}}function tg({polygon:e,center:t}){return e.map(([n,o],r)=>{let[i,a]=e[(r+1)%e.length],s=Math.hypot(i-n,a-o);if(!s)return[0,0,1];let d=(a-o)/s,g=(n-i)/s;return[d,g,d*(n-t[0])+g*(o-t[1])]})}var Es=.008333333333333333,Oc=e=>{let t=Math.sin(e*127.1+37.7)*43758.5453;return t-Math.floor(t)};function Nh(e,t,n,o){return{d:[0,0],v:[0,0],a:[0,0],w:2*Math.PI*e,damping:t,drag:n,stiffening:o}}function Oh(){return{remainder:0,trunk:Nh(.29,.38,.45,1.8),branches:Array.from({length:6},(e,t)=>Nh(.38*(.53+.3*Oc(t)),.6+.12*Oc(t+9),.1444*(.95+.35*Oc(t+3)),2.2))}}function Wh(e,t,n,o){let r=Math.hypot(...t),i=e.drag*r/(1+r*r/36),a=e.w*e.w*(1+e.stiffening*(e.d[0]**2+e.d[1]**2));for(let s=0;s<2;s++)e.a[s]=i*t[s]-a*e.d[s]-2*e.damping*e.w*e.v[s]-.24*(n?.[s]||0),e.v[s]+=e.a[s]*o,e.d[s]+=e.v[s]*o}function Ph(e,t,n,o){if(!(!Number.isFinite(t)||t<=0))for(e.remainder+=Math.min(t,.1);e.remainder+1e-10>=Es;)Wh(e.trunk,n,null,Es),e.branches.forEach((r,i)=>Wh(r,o[i],e.trunk.a,Es)),e.remainder-=Es}var Ca={centers:[[28.627,9.169,-3.422],[29.807,11.739,-3.172],[30.407,10.414,-3.072],[32.167,10.289,-3.572],[31.942,8.319,-2.247],[33.517,13.904,-2.997]],radii:[[2.328,1.654,2.207],[2.25,1.576,1.722],[1.911,1.843,3.371],[1.484,2.013,2.255],[2.527,1.159,1.746],[2.047,2.124,1.406]],right:[1,0,0],depth:[0,0,1]};function Ch({wind:e,collide:t}){let n={base:3,height:17,cx:24,cz:3,tmp:new Se,bbox:null,dynamics:Oh(),uTrunk:{value:new Se},uBranch:{value:Array.from({length:6},()=>new Se)},uBase:{value:3},uHeight:{value:17},uFlutter:{value:0},uCentre:{value:new Se},uWidth:{value:12},init(a){this.bbox?this.bbox.union(a):this.bbox=a.clone(),a=this.bbox,this.base=a.min.y,this.height=a.max.y-a.min.y,this.cx=(a.min.x+a.max.x)/2,this.cz=(a.min.z+a.max.z)/2,this.uBase.value=this.base,this.uHeight.value=this.height,this.uCentre.value.set(this.cx,this.cz),this.uWidth.value=Math.max(a.max.x-a.min.x,a.max.z-a.min.z),t.trunk&&(t.trunk.top=this.base+.55*this.height)},step(a){let s=e();s.at(this.cx,this.base+this.height*.78,this.cz,this.tmp);let d=this.tmp.toArray();this.uFlutter.value=this.tmp.length();let g=Array.from({length:6},(p,c)=>{let f=c*2.39996323;return s.at(this.cx+Math.cos(f)*this.uWidth.value*.3,this.base+this.height*(.42+c*.095),this.cz+Math.sin(f)*this.uWidth.value*.3,this.tmp),this.tmp.toArray()});Ph(this.dynamics,a,d,g),this.uTrunk.value.fromArray(this.dynamics.trunk.d),this.uBranch.value.forEach((p,c)=>p.fromArray(this.dynamics.branches[c].d))}},o={centers:{value:Ca.centers.map(a=>new K(a[0],a[1],a[2]))},radii:{value:Ca.radii.map(a=>new K(...a))},right:{value:new K(...Ca.right)},depth:{value:new K(...Ca.depth)}};return{Tree:n,TREE_VOLUME:o,BARK_DECL:`attribute float _girth; attribute vec3 _grain; varying float vGirth;
#define WOOD_REST (_girth > 0. ? _grain : position)
`,BARK_GIRTH:`
 vGirth = _girth > 0. ? _girth : 1.;
`}}function Fh({scene:e,oilSun:t,plasterLive:n,visibleSunOn:o,shadow:r,knobs:i}){let a=new Gn,s={base:new K(-.84,-.242,-.485).normalize(),light:null,t:.5};{let f=new nf("#ffedd2",.55);f.castShadow=!0,f.shadow.mapSize.set(4096,4096);let l=f.shadow.camera;l.left=-Zt.half,l.right=Zt.half,l.top=Zt.half,l.bottom=-Zt.half,l.near=Zt.near,l.far=Zt.far,f.shadow.bias=-8e-5,f.shadow.normalBias=.055;let m=new xr;m.position.set(8,2,0),a.add(m),f.target=m,a.add(f),a.add(new of("#f4f2e8","#aeb492",.45)),s.light=f,d(.5)}function d(f){s.t=f;let l=(f-.5)*Math.PI*.85,m=s.base.clone().applyAxisAngle(new K(0,1,0),l);t.value.copy(m).negate(),s.light.position.copy(m.multiplyScalar(-420)).add(s.light.target.position)}function g(f){n.value=f?1:0,o.value=f?1:0,f?e.add(a):e.remove(a)}function p(){if(!s.light)return;let f=i.shadow||4096;if(f!==s.light.shadow.mapSize.x){s.light.shadow.mapSize.set(f,f),s.light.shadow.map&&(s.light.shadow.map.dispose(),s.light.shadow.map=null);let l=4096/f;s.light.shadow.bias=-8e-5*l,s.light.shadow.normalBias=.055*l}}function c(){s.light&&(s.light.shadow.map&&(r.map.value=s.light.shadow.map.texture,r.matrix.value.copy(s.light.shadow.matrix),r.size.value.copy(s.light.shadow.mapSize)),r.on.value=a.parent===e&&s.light.shadow.map?r.strength??1:0)}return{SUN:s,sunRig:a,placeSun:d,setLiveLight:g,updateShadowMapSize:p,updateShadowUniforms:c}}var ng=18/36;function Ms(e){return 2*Math.atan(ng/Math.min(Math.max(e,1),2.4))*180/Math.PI}console.assert(Math.abs(Ms(2.4)-23.5366)<.001,"heroFov(2.4) must be the hero lens, 36 mm on 36 mm at 2.4:1");var Ih=-.135;function rg(e){let t=Math.min(Math.max((e-2.4)/1.1555555555555554,0),1),n=Math.min(Math.max((e-1)/.6,0),1);return(Ih+t*(-.2068-Ih))*n}var ag=.122;function qh({canvas:e}){let t=new ai(Ms(innerWidth/innerHeight),innerWidth/innerHeight,1.5,6e3),n={shift:ag,hold:1};function o(){t.setViewOffset(innerWidth,innerHeight,rg(innerWidth/innerHeight)*innerWidth*n.hold,-n.shift*innerHeight*n.hold,innerWidth,innerHeight)}o();let r=new K(3,4.45,120),i=new K(8,4.45,0);t.position.copy(r);let a=null,s=null,d={target:i.clone(),update(){a?.update()},getDistance:()=>t.position.distanceTo(d.target)};e.style.touchAction="none";let g=()=>s||=import("./OrbitControls-LCSJER3Z.js").then(({OrbitControls:y})=>{let x=new y(t,e);x.target=d.target,x.enableDamping=!0,x.dampingFactor=.06,x.minDistance=6,x.maxDistance=320,x.maxPolarAngle=Math.PI*.495,x.enabled=!p.on,a=x}),p=null,c=()=>{};function f(y){p=y.FLY,c=()=>y.syncFromCamera()}function l(y,x,h,w,b,E){return t.position.set(y,x,h),t.lookAt(w,b,E),c(),{eye:t.position.toArray(),yaw:p.yaw,pitch:p.pitch}}function m(y){if(p.on=y==="fly",p.on)d.update(),c(),a&&(a.enabled=!1);else{let h=new K;t.getWorldDirection(h),d.target.copy(t.position).addScaledVector(h,60),t.rotation.z=0,t.fov=p.fov0,o(),a?(a.enabled=!0,a.update()):g().catch(w=>{s=null,console.error("the orbit camera did not load",w)})}let x=document.getElementById("c-cam");x&&x.value!==y&&(x.value=y)}function _(){a&&(a.enabled=!1),t.position.copy(r),d.target.copy(i),t.up.set(0,1,0),t.lookAt(i),t.rotation.z=0,t.aspect=innerWidth/innerHeight,t.fov=p.fov0=Ms(t.aspect),o(),t.updateProjectionMatrix(),p.on=!0,c();let y=document.getElementById("c-cam");y&&(y.value="fly")}let v=1.33;function S(){_(),t.position.lerpVectors(i,r,v),d.target.copy(i)}return{camera:t,controls:d,heroFov:Ms,HORIZON:n,applyHorizon:o,HERO_POS:r,HERO_TARGET:i,DEFAULT_PULLBACK:v,LOOKAT:l,setCamMode:m,restoreHero:_,restoreDefault:S,bindFly:f}}var ks=.125,ig=.1,Pc=[.1,.26],ar=14;function sg(e,t){let n=e.attributes.position,o=new K,r=new Uint8Array(n.count);for(let i=0;i<n.count;i++)o.fromBufferAttribute(n,i).applyMatrix4(t),r[i]=wf.some(([a,s,d,g,p])=>Math.hypot(o.x-a-d*(o.y-p),o.z-s-g*(o.y-p))<.125)?1:0;return i=>{let a=i.array,s=[];for(let d=0;d<a.length;d+=3)r[a[d]]&&r[a[d+1]]&&r[a[d+2]]&&s.push(a[d],a[d+1],a[d+2]);return new we(new a.constructor(s),1)}}function Gh(e){let t,n=new Promise(r=>{t=r}),o={mesh:null,pending:null,worker:null,sim:null,inFlight:!1,clock:0,shown:0,asked:0,newest:0,fresh:!0,pace:1,late:ks,states:new Array(ar).fill(null),beats:new Float64Array(ar),back:[],eye:null,who:[0,0,0,0,0],start(){if(o.begun)return;if(o.begun=!0,!e.url||typeof Worker>"u")return void o.onPage();let r;try{r=new Worker(e.url,{type:"module"})}catch(i){return console.warn("no cloth worker, solving on the page",i),void o.onPage()}r.onmessage=({data:i})=>{i.type==="ready"?t(i):o.known(i.beat,new Float32Array(i.data))},r.onerror=i=>{console.warn("the cloth worker failed, solving on the page",i.message||i),o.worker=null,o.inFlight=!1,o.onPage()},r.postMessage({type:"init",dir:e.dir,top:e.top}),o.worker=r},async onPage(){let{createBeats:r}=await gt(()=>import("./cloth-sim-27URABRA.js"),"the washing");o.clock=o.shown=o.asked=o.newest=0,o.states.fill(null),o.sim=r(e,(i,a)=>o.known(i,a)),t(o.sim.sim.shape())},async prepare(r){o.start();let i=await n;return r.updateWorldMatrix(!0,!1),o.hang(r,i)},hang(r,{near:i,far:a,farther:s,lies:d,sewn:g,folds:p,first:c}){let f=new Ke,l=c.length/gf,m=new Float32Array(l*3),_=new Float32Array(l*3);f.setAttribute("position",new we(m,3)),f.setAttribute("normal",new we(_,3)),f.setAttribute("aCloth",new we(d,4)),f.setAttribute("aSewn",new we(g,4)),f.setAttribute("aFold",new we(p,3,!0)),f.setIndex(new we(i,1)),f.boundingSphere=new vo(new K(ut.mid[0],Vn(0)-.5,ut.mid[1]),3.7);let v=o.mesh=new De(f,r.material);return v.name="The washing",v.userData={keepPainted:!0,shadowDynamic:!0,dynamic:!0,lod:{near:f.index,far:new we(a,1),sun:new we(s,1),on:"near"}},o.levels=[{error:.0045,from:20,index:v.userData.lod.far}],o.count=l,o.first=c,o.show(c),o.posts=sg(r.geometry,r.matrixWorld),r.geometry.index&&r.geometry.setIndex(o.posts(r.geometry.index)),v},show(r){let i=o.mesh.geometry.attributes.position,a=o.mesh.geometry.attributes.normal,s=i.array,d=a.array;for(let g=0,p=0;p<s.length;g+=6,p+=3)s[p]=r[g],s[p+1]=r[g+1],s[p+2]=r[g+2],d[p]=r[g+3],d[p+1]=r[g+4],d[p+2]=r[g+5];i.needsUpdate=a.needsUpdate=!0},known(r,i){let a=Math.floor(o.shown/Un)-1;for(let s=0;s<ar;s++)o.states[s]&&(o.beats[s]<a||s===r%ar)&&(o.back.push(o.states[s].buffer),o.states[s]=null);o.states[r%ar]=i,o.beats[r%ar]=r,o.newest=r,r>=o.asked&&(o.inFlight=!1)},at(r){return r>0?o.states[r%ar]:o.first},passer(r){let i=o.who,a=o.eye;if(!a||!(r>0))return;let s=a.x-ut.mid[0],d=a.z-ut.mid[1],g=Math.max(0,Math.abs(s*ut.along[0]+d*ut.along[1])-2.6),p=Math.hypot(g,s*ut.across[0]+d*ut.across[1]),c=a.y>Vn(0)+1.2?0:Math.min(1,Math.max(0,(2.4-p)/.9)),f=Math.min(1,r*6),l=i[4]>.01?(a.x-i[0])/r:0,m=i[4]>.01?(a.z-i[1])/r:0,_=Math.max(1,Math.hypot(l,m)/2.2);i[2]+=(l/_-i[2])*f,i[3]+=(m/_-i[3])*f,i[0]=a.x,i[1]=a.z,i[4]+=(c-i[4])*f,i[4]<.002&&(i[4]=0)},step(r){if(!o.mesh||!(o.worker||o.sim))return;r=Math.min(r,ig),o.passer(r);let i=!!o.seen&&!o.seen();if(i&&o.clock>8){o.fresh=!0;return}let a=(Pc[1]-(o.clock-o.newest*Un))/(Pc[1]-Pc[0]);o.pace+=((a>1?1:a<0?0:a)-o.pace)*Math.min(1,r*4),o.pace>.995&&(o.pace=1),r*=o.pace,o.clock+=r;let s=Math.floor(o.clock/Un+1e-6);if(!o.inFlight&&s>o.asked){let[k,L]=e.state(),R=o.who,D=o.back;o.back=[],o.asked=Math.min(s,o.asked+3),o.inFlight=!0;let T={type:"beat",to:o.asked,now:o.clock,U:k,adv:L,who:[R[0]+R[2]*o.late,R[1]+R[3]*o.late,R[2],R[3],R[4]],back:D,fresh:o.fresh};o.fresh=!1,o.worker?o.worker.postMessage(T,D):o.sim.ask(T)}let d=(o.newest-1)*Un,g=o.clock-d;g>o.late?o.late=Math.min(g+.012,.34):o.late+=(ks-o.late)*r*.04,o.late-ks<5e-4&&(o.late=ks);let p=o.clock-o.late-o.shown-r;if(o.shown=Math.max(o.shown,Math.min(d,Math.abs(p)<1e-4?o.clock-o.late:o.shown+r*(1+Math.max(-.35,Math.min(.2,p*2))))),i||!(o.shown>0))return;let c=Math.min(Math.floor(o.shown/Un+1e-9),o.newest-2),f=o.shown/Un-c,l=o.at(c-1),m=o.at(c),_=o.at(c+1),v=o.at(c+2);if(!l||!m||!_||!v)return;let S=f*f,y=S*f,x=-.5*y+S-.5*f,h=1.5*y-2.5*S+1,w=-1.5*y+2*S+.5*f,b=.5*y-.5*S,E=o.mesh.geometry.attributes.position,z=o.mesh.geometry.attributes.normal,u=E.array,M=z.array;for(let k=0,L=0;L<u.length;k+=6,L+=3)u[L]=l[k]*x+m[k]*h+_[k]*w+v[k]*b,u[L+1]=l[k+1]*x+m[k+1]*h+_[k+1]*w+v[k+1]*b,u[L+2]=l[k+2]*x+m[k+2]*h+_[k+2]*w+v[k+2]*b,M[L]=m[k+3]+(_[k+3]-m[k+3])*f,M[L+1]=m[k+4]+(_[k+4]-m[k+4])*f,M[L+2]=m[k+5]+(_[k+5]-m[k+5])*f;E.needsUpdate=z.needsUpdate=!0}};return o}function Uh({islandTop:e,clothWorkerUrl:t,syncCloth:n,field:o=[160,80]}){let r={t:{value:0},on:!0,spd:{value:1.8},gust:{value:new K(.9207,.3903,0)}},i=e;function a(x,h){let w=Math.sin(x*127.1+h*311.7)*43758.5453;return w-Math.floor(w)}let s=new Float64Array(256*6).fill(NaN);function d(x,h,w){s[x]=h,s[x+1]=w,s[x+2]=a(h,w),s[x+3]=a(h+1,w),s[x+4]=a(h,w+1),s[x+5]=a(h+1,w+1)}function g(x,h){let w=((h&15)*16+(x&15))*6;return(s[w]!==x||s[w+1]!==h)&&d(w,x,h),w+2}function p(x,h){let w=Math.floor(x),b=Math.floor(h),E=x-w,z=h-b;E=E*E*(3-2*E),z=z*z*(3-2*z);let u=g(w,b),M=s[u],k=s[u+1],L=s[u+2],R=s[u+3];return(M*(1-E)+k*E)*(1-z)+(L*(1-E)+R*E)*z}let c=new Float64Array(8),f=(x,h)=>{c[x]=s[h],c[x+1]=s[h+1],c[x+2]=s[h+2],c[x+3]=s[h+3]},l=ia.toHalfFloat;function m(){let x=0,h=0;for(;x===0;)x=Math.random();for(;h===0;)h=Math.random();return Math.sqrt(-2*Math.log(x))*Math.cos(2*Math.PI*h)}let _={x:NaN,y:NaN,z:NaN},v={dir:new Se(.92,.39).normalize(),mean:1.8,U:1.8,adv:0,step(x){let w=.42*Math.sqrt(Math.max(this.mean,.3)/3);this.U+=.18*(this.mean-this.U)*x+w*Math.sqrt(x)*m(),this.U=Math.max(0,Math.min(this.U,this.mean*1.6+.5)),this.adv+=this.U*.85*x,r.spd.value=this.U,r.gust.value.set(this.dir.x,this.dir.y,this.adv*1.7)},at(x,h,w,b){return _.x=x,_.y=h,_.z=w,this.atPoint(_,b)},atPoint({x,y:h,z:w},b){let E=this.dir,z=x*E.x+w*E.y-this.adv,u=-x*E.y+w*E.x,M=p(z*.04,u*.1),k=p(z*.17+7.3,u*.24-3.1),L=.45+1*M+.35*(k-.5),R=.55+.45*Math.min(Math.max((h-i+.4)/5,0),1),D=this.U*L*R,T=(k-.5)*.45,W=Math.cos(T),N=Math.sin(T);return b.x=D*(E.x*W-E.y*N),b.y=D*(E.x*N+E.y*W),b}},S={W:o[0],H:o[1],box:null,tex:null,d:null,v:null,w0:null,uMin:{value:new Se},uSize:{value:new Se(1,1)},uTex:{value:null},uLean:{value:10},uFlut:{value:.03},init(x){this.box=x;let h=this.W*this.H;this.d=new Float32Array(h*2),this.v=new Float32Array(h*2),this.w0=new Float32Array(h);for(let w=0;w<this.H;w++)for(let b=0;b<this.W;b++)this.w0[w*this.W+b]=2*Math.PI*(1.15+.09*(p(b*.11,w*.13)-.5));this.data=new Uint16Array(h*4),this.tex=new yo(this.data,this.W,this.H,jo,Ho),this.tex.minFilter=this.tex.magFilter=$t,this.tex.wrapS=this.tex.wrapT=ti,this.tex.needsUpdate=!0,this.uTex.value=this.tex,this.uMin.value.set(x.min.x,x.min.z),this.uSize.value.set(x.max.x-x.min.x,x.max.z-x.min.z)},step(x){if(!this.box)return;let{W:h,H:w,d:b,v:E,w0:z,data:u}=this,M=this.uSize.value.x/h,k=this.uSize.value.y/w,L=this.uMin.value.x,R=this.uMin.value.y,D=.38,T=.7,W=.16,N=3,B=v.dir.x,C=v.dir.y,I=v.adv,A=v.U,H=.55+.45*Math.min(Math.max((i+.4-i+.4)/5,0),1),F=.35,O=(1-F)*1.05*v.mean*v.mean*H*H,G=T*O*B,U=T*O*C,$=T*F,re=NaN,Z=NaN,J=NaN,ae=NaN;for(let te=0;te<w;te++){let ne=R+(te+.5)*k,xe=ne*C,X=ne*B;for(let Y=0;Y<h;Y++){let ee=te*h+Y,Q=ee*2,ce=L+(Y+.5)*M,pe=ce*B+xe-I,ge=-ce*C+X,me=pe*.04,j=ge*.1,oe=Math.floor(me),ie=Math.floor(j);me-=oe,j-=ie,me=me*me*(3-2*me),j=j*j*(3-2*j),(oe!==re||ie!==Z)&&(re=oe,Z=ie,f(0,g(oe,ie)));let ke=(c[0]*(1-me)+c[1]*me)*(1-j)+(c[2]*(1-me)+c[3]*me)*j;me=pe*.17+7.3,j=ge*.24-3.1,oe=Math.floor(me),ie=Math.floor(j),me-=oe,j-=ie,me=me*me*(3-2*me),j=j*j*(3-2*j),(oe!==J||ie!==ae)&&(J=oe,ae=ie,f(4,g(oe,ie)));let ye=(c[4]*(1-me)+c[5]*me)*(1-j)+(c[6]*(1-me)+c[7]*me)*j,Ne=A*(.45+1*ke+.35*(ye-.5))*H,Le=(ye-.5)*.45,Ee=Math.cos(Le),ze=Math.sin(Le),Re=Ne*(B*Ee-C*ze),Ue=Ne*(B*ze+C*Ee),Ge=Math.sqrt(Re*Re+Ue*Ue),Xe=z[ee],Ut=Y>0?Q-2:Q,ct=Y<h-1?Q+2:Q,Wt=te>0?Q-2*h:Q,Vt=te<w-1?Q+2*h:Q,Do=b[Ut]+b[ct]+b[Wt]+b[Vt]-4*b[Q],Cn=b[Ut+1]+b[ct+1]+b[Wt+1]+b[Vt+1]-4*b[Q+1],Fn=G+$*Ge*Re-Xe*Xe*b[Q]-2*D*Xe*E[Q]+N*Do,wn=U+$*Ge*Ue-Xe*Xe*b[Q+1]-2*D*Xe*E[Q+1]+N*Cn;E[Q]+=Fn*x,E[Q+1]+=wn*x,b[Q]+=E[Q]*x,b[Q+1]+=E[Q+1]*x;let $o=Math.sqrt(b[Q]*b[Q]+b[Q+1]*b[Q+1]);$o>W&&(b[Q]*=W/$o,b[Q+1]*=W/$o),u[ee*4]=l(b[Q]),u[ee*4+1]=l(b[Q+1]),u[ee*4+2]=l(Ge)}}this.tex.needsUpdate=!0}},y=Gh({url:n?null:t,dir:v.dir.toArray(),top:i,state:()=>[v.U,v.adv]});return{WIND:r,Wind:v,Grass:S,Cloth:y}}function Vh({onReport:e,onEnd:t}){let n=document.getElementById("loading"),o=n&&n.querySelector(".fill"),r=n&&n.querySelector(".pct"),i=-1,a=0,s=0,d=0,g="loading",p=l=>{if(!Number.isFinite(l))return;a=Math.max(a,Math.min(1,l));let m=a===1?100:Math.min(99,Math.round(a*100));m!==i&&(i=m,n?.report?.(m),o&&(o.style.transform="scaleX("+m/100+")"),r&&(r.textContent=m+"%"),n&&n.setAttribute("aria-valuenow",String(m)))},c=l=>{Number.isFinite(l)&&(s=Math.max(s,l),p(s))},f=l=>{clearInterval(d),d=setInterval(()=>{if(a>=l-5e-4){clearInterval(d);return}p(Math.max(s,a+(l-a)*.08))},120)};return p(.02),e(l=>{if(l.type==="progress"&&l.total)c(.02+.43*Math.min(1,l.loaded/l.total));else if(l.type==="stage"){let m={decoding:[.45,.6],building:[.6,.76],expanding:[.78,.803],warming:[.76,.99]}[l.stage];m&&typeof l.frac=="number"?(clearInterval(d),c(m[0]+(m[1]-m[0])*Math.min(1,l.frac))):m&&(c(m[0]),f(l.stage==="warming"?.855:m[1]))}else l.type==="ready"&&(clearInterval(d),c(1))}),addEventListener("message",l=>{l.origin!==location.origin||l.source!==window.parent||!l.data||g==="done"||l.data.isola==="progress"&&typeof l.data.f=="number"&&c(Math.min(.99,l.data.f))}),{ready(){g!=="done"&&(g="done",clearInterval(d),t())},get state(){return g}}}var $h=e=>(e=Math.min(1,Math.max(0,e)),e*e*(3-2*e)),Cc=e=>Math.atan2(Math.sin(e),Math.cos(e)),lg=1.9;function jh({camera:e,canvas:t,FLY:n,moving:o,groundY:r,trunk:i,onChange:a,enabled:s,lens:d=()=>{}}){let g={up:1.2,ahead:.1,lean:.46,dip:.2,nod:.09,wide:{fov:48,pitch:.052},tall:{fov:64,pitch:.067},open:40.2,near:.12,down:-1.15,high:.75},p=(X=innerWidth/innerHeight)=>{let Y=$h((X-.5)/1.1),ee=g.tall,Q=g.wide,ce=ee.fov+(Q.fov-ee.fov)*Y,pe=2*Math.atan(Math.tan(g.open*Math.PI/180)/X)*180/Math.PI;return{fov:Math.min(ce,Math.max(32,pe)),pitch:ee.pitch+(Q.pitch-ee.pitch)*Y}},c=0,f=null,l=()=>f?f.lens(innerWidth/innerHeight):p(),m=X=>{X===c&&!X||(c=X,d(X,l().fov,g.near))},_=null,v=[],S="free",y=null,x=new af,h=new Se;function w(X){X.updateWorldMatrix(!0,!1);let Y=X.geometry;Y.boundingBox||Y.computeBoundingBox();let ee=Y.boundingBox.clone(),Q=Y.attributes.position,ce=-1/0,pe=new K,ge=(ee.max.x-ee.min.x)*.2,me=(ee.min.z+ee.max.z)/2;if(Q&&Q.array)for(let ke=0;ke<Q.count;ke++)pe.fromBufferAttribute(Q,ke),Math.abs(pe.x)<ge&&pe.z>me&&pe.y>ce&&(ce=pe.y);Number.isFinite(ce)||(ce=ee.min.y+(ee.max.y-ee.min.y)*.4);let j=X.matrixWorld.clone(),oe=new K(0,ce,me+(ee.max.z-me)*.15).applyMatrix4(j),ie=new K().setFromMatrixColumn(j,2);ie.y=0,ie.normalize(),_={mat:j,inv:j.clone().invert(),bb:ee,seat:oe,fwd:ie}}function b(X,Y=0){X.updateWorldMatrix(!0,!1);let ee=X.geometry;ee.boundingBox||ee.computeBoundingBox();let Q=ee.boundingBox.clone();Y&&Q.expandByScalar(-Y),v.push({inv:X.matrixWorld.clone().invert(),bb:Q})}let E=new K,z=new K,u=new Ze,M=new I0,k=new K;function L(X,Y,ee,Q,ce){if(E.copy(ee.origin).applyMatrix4(X),z.copy(ee.direction).transformDirection(X),u.copy(Y),Q){let pe=new K().setFromMatrixColumn(ce,0).length(),ge=new K().setFromMatrixColumn(ce,1).length(),me=new K().setFromMatrixColumn(ce,2).length();u.min.x-=Q/pe,u.max.x+=Q/pe,u.min.y-=Q/ge,u.max.y+=Q/ge,u.min.z-=Q/me,u.max.z+=Q/me}return M.set(E,z),M.intersectBox(u,k)?k.applyMatrix4(X.clone().invert()).distanceTo(ee.origin):1/0}function R(X,Y,ee){if(!_||!s())return!1;let Q=t.getBoundingClientRect();h.set((X-Q.left)/Q.width*2-1,-((Y-Q.top)/Q.height)*2+1),e.updateMatrixWorld(),x.setFromCamera(h,e);let ce=x.ray,pe=_.seat.distanceTo(ce.origin),ge=Q.height/2/Math.tan(e.fov*Math.PI/360),me=Math.max(.05,(ee?14:4)*pe/ge),j=L(_.inv,_.bb,ce,me,_.mat);if(!Number.isFinite(j))return!1;for(let oe of v)if(L(oe.inv,oe.bb,ce,0,null)<j-.3)return!1;if(i()){let oe=i(),ie=ce.origin.x-oe.x,ke=ce.origin.z-oe.z,ye=ce.direction.x,Ne=ce.direction.z,Le=ye*ye+Ne*Ne,Ee=2*(ie*ye+ke*Ne),ze=ie*ie+ke*ke-.6*.6,Re=Ee*Ee-4*Le*ze;if(Le>1e-9&&Re>0){let Ue=(-Ee-Math.sqrt(Re))/(2*Le);if(Ue>0&&Ue<j-.3&&ce.origin.y+ce.direction.y*Ue<oe.top)return!1}}return!0}let D=(X,Y,ee,Q=new K)=>Q.set(_.seat.x+_.fwd.x*ee-_.fwd.z*X,_.seat.y+Y,_.seat.z+_.fwd.z*ee+_.fwd.x*X),T=()=>Math.atan2(-_.fwd.x,-_.fwd.z);function W(X,Y,ee=new K){D(0,g.up+Math.sin(Y)*g.nod,g.ahead,ee);let Q=g.lean+g.dip*$h((-Y-.15)/.75);return ee.x+=Math.sin(X)*Q,ee.z+=Math.cos(X)*Q,ee}let N=()=>{let X=T(),{pitch:Y}=p();return{pos:W(X,Y),yaw:X,pitch:Y}};function B(){let X=new K;_.mat.decompose(new K,new Bt,X);let Y=_.seat.clone().applyMatrix4(_.inv),ee=D(0,0,(_.bb.max.z-Y.z)*X.z+lg+.35),Q=i();if(Q){let ce=ee.x-Q.x,pe=ee.z-Q.z,ge=Math.hypot(ce,pe);if(ge<Q.r+.2){let me=(Q.r+.2)/Math.max(ge,.001);ee.x=Q.x+ce*me,ee.z=Q.z+pe*me}}return ee.y=Math.max(1.2,r(ee.x,ee.z)+1.8),{pos:ee,yaw:n.yaw,pitch:Math.max(-.1,Math.min(.2,n.pitch))}}let C=X=>(X=Math.pow(X,.85),X*X*X*(X*(6*X-15)+10));function I(X){let Y=0;for(let me=1;me<X.length;me++)Y+=Math.hypot(X[me].x-X[me-1].x,X[me].z-X[me-1].z);let ee=Math.min(600,Math.max(8,Math.ceil(Y/.08))),Q=Y/ee,ce=[X[0]],pe=1,ge=0;for(let me=1;me<ee;me++){let j=X[pe-1],oe=X[pe],ie=Math.hypot(oe.x-j.x,oe.z-j.z);for(;me*Q-ge>ie&&pe<X.length-1;)ge+=ie,pe++,j=oe,oe=X[pe],ie=Math.hypot(oe.x-j.x,oe.z-j.z);let ke=(me*Q-ge)/(ie||1);ce.push({x:j.x+(oe.x-j.x)*ke,z:j.z+(oe.z-j.z)*ke})}if(ce.push(X.at(-1)),X.length>2)for(let me=Math.ceil(2*(.4/Q)**2)+6;me--;){let j=ce[0];for(let oe=1;oe<ee;oe++){let ie=ce[oe];ce[oe]={x:ie.x*.5+(j.x+ce[oe+1].x)*.25,z:ie.z*.5+(j.z+ce[oe+1].z)*.25},j=ie}}return{p:ce,L:Y}}let A=.8,H=new K;function F(X,Y,ee,Q,ce=Cc(Y.yaw-n.yaw)){let pe=(Q==="seated"?n.vel:H).clone().setY(0).clampLength(0,3);H.set(0,0,0),y={lens:c,T:ee,from:{y:e.position.y,yaw:n.yaw,pitch:n.pitch},turn:ce,end:Y,way:ee?I([{x:e.position.x,z:e.position.z},...X,{x:Y.pos.x,z:Y.pos.z}]):null,coast:pe,t:0,next:Q}}function O(X){let Y=X.x-_.seat.x,ee=X.z-_.seat.z,Q=_.fwd,ce=-Y*Q.z+ee*Q.x,pe=Y*Q.x+ee*Q.z,ge=i(),me=ce<0?-1:1,j=[];if(pe<.9&&!(Math.abs(ce)<1.2&&pe>.2)){if(ge){let oe=D(me*2.1,0,-.3),ie=oe.x-X.x,ke=oe.z-X.z,ye=Math.min(1,Math.max(0,((ge.x-X.x)*ie+(ge.z-X.z)*ke)/(ie*ie+ke*ke||1)));Math.hypot(X.x+ie*ye-ge.x,X.z+ke*ye-ge.z)<1.1&&(me=-me)}(Math.abs(ce)<1.6||pe<-.6)&&j.push(D(me*2.15,0,-.3)),j.push(D(me*1.35,0,.95))}else pe>1.1&&j.push(D(Math.max(-.5,Math.min(.5,ce)),0,.9));return{list:j,way:me}}function G(){let{list:X,way:Y}=O(e.position),ee=N(),Q=Cc(ee.yaw-n.yaw);Math.abs(Q)>2.6&&Q*Y>0&&(Q-=Y*2*Math.PI);let ce=0,pe=e.position;for(let ge of[...X,ee.pos])ce+=Math.hypot(ge.x-pe.x,ge.z-pe.z),pe=ge;F(X,ee,Math.min(7.2,Math.max(2.9,1.6+.85*Math.pow(ce,.62),2.2+.75*Math.abs(Q))),"seated",Q)}function U(X,Y=null){if(!(!(_||Y)||S==="in"||S==="seated")){if(f=Y,S="in",a(!0),f){let ee=f.pose(innerWidth/innerHeight),Q=Cc(ee.yaw-n.yaw);F([],ee,X?0:f.lasts(e.position.distanceTo(ee.pos),Math.abs(Q)),"seated",Q),X&&re(0);return}X?(F([],N(),0,"seated"),re(0)):G()}}function $(){if(S!=="seated"&&S!=="in")return;if(f){F([],f.out(n),f.up,"free"),S="out",a(!1);return}let X=S==="seated"||e.position.distanceTo(_.seat)<1.6,Y=B(),ee=X?[]:O(e.position).list;F(ee,Y,X?1.7:2.2,"free"),S="out",a(!1)}function re(X){if(S!=="free"){if((S==="seated"||S==="in")&&o()&&$(),n.vel.set(0,0,0),y){let Y=y;Y.t=Math.min(Y.T,Y.t+X);let ee=Y.T>0?Y.t/Y.T:1,Q=C(ee),{from:ce,end:pe}=Y;if(ee<1){let{p:ge}=Y.way,me=Y.t<A?Y.t*(1-Y.t/A)**3:0,j=Q*(ge.length-1),oe=Math.min(ge.length-2,Math.floor(j)),ie=j-oe;H.copy(e.position),e.position.set(ge[oe].x+(ge[oe+1].x-ge[oe].x)*ie+Y.coast.x*me,ce.y+(pe.pos.y-ce.y)*Q,ge[oe].z+(ge[oe+1].z-ge[oe].z)*ie+Y.coast.z*me),X>0&&H.subVectors(e.position,H).divideScalar(X),n.yaw=ce.yaw+Y.turn*Q,n.pitch=ce.pitch+(pe.pitch-ce.pitch)*Q}else e.position.copy(pe.pos),n.yaw=ce.yaw+Y.turn,n.pitch=pe.pitch,H.set(0,0,0);n.lookX=n.lookY=0,m(Y.lens+((Y.next==="seated"?1:0)-Y.lens)*Q),e.rotation.set(n.pitch,n.yaw,0,"YXZ"),Y.t>=Y.T&&(S=Y.next,y=null,f&&(S==="free"?f=null:f.settle()));return}S==="seated"&&(m(1),f?f.keep(n,X,e.position):(n.pitch=Math.max(g.down,Math.min(g.high,n.pitch)),W(n.yaw,n.pitch,e.position)),e.rotation.set(n.pitch,n.yaw,0,"YXZ"))}}let Z=null,J=null,ae=0,te=0,ne=!1;t.addEventListener("pointerdown",X=>{X.isPrimary&&X.button===0&&(J={id:X.pointerId,x:X.clientX,y:X.clientY,t:performance.now()})}),addEventListener("pointerup",X=>{let Y=J;if(J=null,!Y||X.pointerId!==Y.id)return;let ee=X.pointerType!=="mouse",Q=ee?12:6;Math.hypot(X.clientX-Y.x,X.clientY-Y.y)>Q||performance.now()-Y.t>600||(S==="free"&&R(X.clientX,X.clientY,ee)?U(!1):S==="free"&&Z&&(h.set(X.clientX/innerWidth*2-1,1-X.clientY/innerHeight*2),e.updateMatrixWorld(),x.setFromCamera(h,e),Z.hit(x.ray)&&U(!1,Z)))}),t.addEventListener("pointermove",X=>{if(X.pointerType!=="mouse"||X.buttons){ne&&xe(!1);return}let Y=X.clientX,ee=X.clientY,Q=()=>{ae=performance.now(),xe(S==="free"&&R(Y,ee,!1))};clearTimeout(te),performance.now()-ae>60?Q():te=setTimeout(Q,60)}),t.addEventListener("pointerleave",()=>xe(!1));function xe(X){X!==ne&&(ne=X,document.body.classList.toggle("over-bench",X))}return{addBench:w,addOccluder:b,get offer(){return Z},set offer(X){Z=X},tick:re,sit:U,stand:$,pose:N,headAt:W,holds:()=>S!=="free",release(){S!=="free"&&(S="free",y=null,m(0),a(!1),f=null)},refit(){c&&d(c,l().fov,g.near)},lens:p,get state(){return S},get place(){return f},ready:()=>!!_&&s(),far:X=>_?Math.hypot(X.x-_.seat.x,X.z-_.seat.z):1/0,get info(){return _&&{seat:_.seat.toArray(),fwd:_.fwd.toArray(),ground:r(_.seat.x,_.seat.z)}},LOOK:g}}function Kh(e,t){let n=e.matrixWorld.clone().invert(),o=new Te,r=Ri(n),i=new Ot,a=new Ze,s=new K,d=new K,g=[],p=new WeakMap;function c(v){if(!v.isPerspectiveCamera||v.isArrayCamera||!e.visible)return 0;v.updateWorldMatrix(!0,!1),o.multiplyMatrices(n,v.matrixWorld),s.setFromMatrixPosition(o);let S=s.z>t.z[1]?1:s.z<t.z[0]?-1:0;if(!S||s.y<.2||s.y>3.2)return 0;let y=t.z[S>0?1:0];if(Math.abs(s.z-y)>5)return 0;o.multiply(v.projectionMatrixInverse);for(let x=0;x<4;x++)if(d.set(x&1?1:-1,x&2?1:-1,-1).applyMatrix4(o),(d.z-y)*S<.1||(d.sub(s),d.z*S>=0)||(d.multiplyScalar((y-.4*S-s.z)/d.z).add(s),!(d.x>t.x[0]+.6&&d.x<t.x[1]-.6&&d.y>-.35&&d.y<3.3)))return 0;return S}function f(v){v?.visible&&(v.visible=!1,g.push(v))}function l(v,S){if(!v.visible||v.castShadow||!v.geometry.boundingBox)return;let y=p.get(v);y||(v.updateWorldMatrix(!0,!1),y=v.geometry.boundingBox.clone().applyMatrix4(o.multiplyMatrices(n,v.matrixWorld)),p.set(v,y)),(S>0?y.max.z<t.z[1]-1.5:y.min.z>t.z[0]+1.5)&&f(v)}function m(v,S,y,x){let h=c(v);if(h){if(f(S),x){o.multiplyMatrices(v.projectionMatrix,v.matrixWorldInverse).multiply(e.matrixWorld),i.setFromProjectionMatrix(o);let w=t.z[h>0?1:0],b=(E,z)=>{!E.visible||!E.geometry.boundingBox||(a.copy(r.local(E,z)),h>0?a.min.z=Math.max(a.min.z,w-.45):a.max.z=Math.min(a.max.z,w+.45),(a.isEmpty()||!i.intersectsBox(a))&&r.omit(E))};for(let{mesh:E,drift:z}of x)b(E,z);for(let E of y)b(E.mesh,1.05);return}for(let w of y)l(w.mesh,h)}}function _(){for(r.end();g.length;)g.pop().visible=!0}return{covered:c,begin:m,end:_}}var Xh=[.003,.006],Fc=6e3;function Yh({camera:e,size:t=512,share:n=.05,knobs:o={}}){let r=[],i=[],a=new K,s=new K;function d(c,f=0){c.geometry.boundingSphere||c.geometry.computeBoundingSphere(),r.some(l=>l.o===c)||r.push({o:c,least:f})}function g(){if(o.lakeLevels===!1)return;let c=.5*t*Math.abs(e.projectionMatrix.elements[5])/n;for(let{o:f,least:l}of r){let m=f.geometry,_=m.index,v=m.boundingSphere;f.getWorldScale(s);let S=a.copy(v.center).applyMatrix4(f.matrixWorld).distanceTo(e.position)-v.radius*Math.max(s.x,s.y,s.z),y=_;for(let{error:x,index:h}of f.userData.lod?.fine||[])h.count<y.count&&(x<=l||S>x*c)&&(y=h);y!==_&&(i.push(f,_),m.setIndex(y))}}function p(){for(;i.length;){let c=i.pop();i.pop().geometry.setIndex(c)}}return{add:d,mirror:g,main:p,list:r}}var Ic=5e4,Zh=e=>e.isInterleavedBufferAttribute?e.data:e,qc=e=>{let t=e.getWorldScale(new K);return Math.max(t.x,t.y,t.z)||1};function Qh(e,t){let n=new Set;for(let r of t){for(let i of Object.values(r.geometry.attributes))n.add(Zh(i));r.geometry.index&&n.add(r.geometry.index)}let o=[];return e.traverse(r=>{r.isMesh&&r.geometry&&Object.values(r.geometry.attributes).some(i=>n.has(Zh(i)))&&o.push(r)}),o}function Jh(e,t,{workerUrl:n,ratio:o=.2,error:r=.03,far:i=null,farOnly:a=[],keep:s=new Set}){return new Promise((d,g)=>{let p;try{p=new Worker(n,{type:"module"})}catch(v){g(v);return}let c=[],f=performance.now(),l=0,m=(v,S,y,x)=>{let h=v.geometry,w=h.index,b=h.attributes.position;if(!w||!w.array||!b||h.groups.length)return;let E=b.count,z=new Float32Array(E*3);for(let M=0;M<E;M++)z[M*3]=b.getX(M),z[M*3+1]=b.getY(M),z[M*3+2]=b.getZ(M);let u=new Uint32Array(w.array);c.push({id:l,o:v,level:S,before:u.length/3,n:E}),p.postMessage({id:l++,index:u,positions:z,target:Math.max(3,Math.floor(u.length*y/3)*3),error:x/qc(v),lock:S==="near"},[u.buffer,z.buffer])};for(let v of e)m(v,"near",v.userData.lightenRatio||o,v.userData.lightenError||r),i&&m(v,"far",i.ratio,i.error);if(i)for(let v of a)m(v,"far",i.ratio,i.error);if(!c.length){p.terminate(),d([]);return}let _=new Map;p.onerror=v=>{p.terminate(),g(v.error||new Error(v.message))},p.onmessage=({data:{id:v,index:S}})=>{if(_.set(v,S),_.size<c.length)return;p.terminate();for(let h of t)h.geometry.dispose();let y=new Map;for(let h of c){let w=_.get(h.id),b=new we(h.n<=65536?new Uint16Array(w):w,1),E=h.o.userData.lod||(h.o.userData.lod={near:h.o.geometry.index,far:null,on:"near"});h.level==="near"?(h.o.geometry.setIndex(b),E.near=b):E.far=b;let z=y.get(h.o)||y.set(h.o,[h.o.name,h.before,h.before,h.before]).get(h.o);z[h.level==="near"?2:3]=w.length/3}for(let h of t)s.has(h.geometry)||kr(h,new Set);let x=[...y.values()];x.forEach(h=>h.push(Math.round(performance.now()-f))),d(x)}})}function zs(e){return e.filter(t=>t.geometry.index&&t.geometry.index.array&&t.geometry.attributes.position&&!t.geometry.groups.length).map(t=>{let n=t.geometry.attributes.position,o=n.count,r=new Float32Array(o*3);for(let i=0;i<o;i++)r[i*3]=n.getX(i),r[i*3+1]=n.getY(i),r[i*3+2]=n.getZ(i);return{o:t,positions:r,index:new Uint32Array(t.geometry.index.array),n:o,scale:qc(t)}})}function e2(e,{workerUrl:t,ratio:n=.04,error:o=.4,fine:r=null,later:i=a=>a()}){return new Promise((a,s)=>{let d;try{d=new Worker(t,{type:"module"})}catch(l){s(l);return}let g=performance.now(),p=new Map,c=[];for(let l of e)if(l.before=l.index.length/3,n&&c.push({j:l,ratio:n,error:o}),r)for(let m of r.errors)c.push({j:l,ratio:0,error:m,fine:!0});let f=c.length;if(!f){d.terminate(),a([]);return}d.onerror=l=>{d.terminate(),s(l.error||new Error(l.message))},d.onmessage=({data:{id:l,index:m}})=>{let{j:_,error:v,fine:S}=c[l],y=new we(_.n<=65536?new Uint16Array(m):m,1),x=p.get(_)||p.set(_,[_.o.name,_.before,0]).get(_),h=_.o.userData.lod||(_.o.userData.lod={near:_.o.geometry.index,far:null,on:"near"});if(S?((x.fine||={})[v]=m.length/3,m.length<h.near.count/2&&((h.fine||=[]).push({error:v,index:y}),h.fine.sort((w,b)=>w.error-b.error))):(h.far=y,x[2]=m.length/3),--f===0){if(d.terminate(),r)for(let{o:b}of e){let{near:E,fine:z}=b.userData.lod;z&&i(()=>Vc(b,r.moving.includes(b)?z.at(-1).index:E))}let w=[...p.values()];w.forEach(b=>b.push(Math.round(performance.now()-g))),a(w)}},c.forEach(({j:l,ratio:m,error:_},v)=>{let S=c[v+1]?.j!==l,y=S?l.index:l.index.slice(),x=S?l.positions:l.positions.slice();d.postMessage({id:v,index:y,positions:x,target:Math.max(3,Math.floor(l.before*m)*3),error:_/l.scale,lock:!1},[y.buffer,x.buffer]),S&&(l.index=l.positions=null)})})}var cg=e=>{let t=e.getWorldScale(new K),n=Math.max(t.x,t.y,t.z);return n/Math.min(t.x,t.y,t.z)<1.01?null:t.toArray().map(o=>o/n)};function Gc(e){return e.filter(t=>(t.userData.lod?.near||t.geometry.index)?.array&&t.geometry.attributes.position&&!t.geometry.groups.length).map(t=>{let n=t.geometry,o=n.attributes.position.count,r=i=>{let a=new Float32Array(o*i.itemSize);for(let s=0,d=0;s<o;s++)for(let g=0;g<i.itemSize;g++)a[d++]=i.getComponent(s,g);return a};return{o:t,n:o,index:new Uint32Array((t.userData.lod?.near||n.index).array),positions:r(n.attributes.position),scale:qc(t),stretch:cg(t),attributes:Object.keys(n.attributes).filter(i=>i!=="position"&&!/^(_tree_id|_height|_phase|aDye|aCloth)$/.test(i)).map(i=>({name:i,size:n.attributes[i].itemSize,array:r(n.attributes[i])}))}})}function Fa(e,t=3e3,n=()=>!1){let o=new Map,r=[];e.traverse(a=>{a.isMesh&&o.set(a.geometry,(o.get(a.geometry)||0)+1)});let i=a=>{for(;a;a=a.parent)if(a.userData.graded)return!0;return!1};return e.traverse(a=>{let s=a.geometry;!a.isMesh||!a.frustumCulled||/grass/.test(a.name)||a.isSkinnedMesh||a.isInstancedMesh||a.isBatchedMesh||s.isInstancedBufferGeometry||Array.isArray(a.material)||!s.index||(a.userData.lod?.near||s.index).count<t*3||s.groups.length||s.morphAttributes.position||s.drawRange.start||s.drawRange.count!==1/0||a.onBeforeRender!==xr.prototype.onBeforeRender||o.get(s)>1||s.userData.dynamic||a.userData.dynamic||a.userData.lod?.fine||Object.values(s.attributes).some(d=>d.isInstancedBufferAttribute||d.usage===ri)||i(a)||n(a)||r.push(a)}),r}function Uc(e,{workerUrl:t,errors:n=[.003,.006,.01,.02],each:o=()=>{}}){return new Promise((r,i)=>{if(!e.length){r([]);return}let a;try{a=new Worker(t,{type:"module"})}catch(c){i(c);return}let s=[],d=performance.now(),g=0,p=()=>{let{o:c,index:f,positions:l,attributes:m,scale:_,stretch:v}=e[g];a.postMessage({mesh:{index:f,positions:l,attributes:m,scale:_,stretch:v,errors:n,keep:c.userData.keepThin??.5}})};a.onerror=c=>{a.terminate(),i(c.error||new Error(c.message))},a.onmessage=({data:c})=>{let f=e[g],l=f.o.userData.lod||={near:f.o.geometry.index,far:null,on:"near"},m=l.near.count,_=[f.o.name,f.index.length/3,m/3];c.forEach((v,S)=>{v.length>m/1.5||(m=v.length,_.push(m/3),(l.fine||=[]).push({error:n[S],index:new we(f.n<=65536?new Uint16Array(v):v,1)}))}),s.push(_),o(f),f.index=f.positions=f.attributes=null,++g<e.length?p():(a.terminate(),s.ms=Math.round(performance.now()-d),r(s))},p()})}function Vc(e,t){let n=null;e.userData.castIndex=t,e.onBeforeShadow=()=>{n=e.geometry.index,e.geometry.setIndex(t)},e.onAfterShadow=()=>{n&&e.geometry.setIndex(n),n=null}}function t2(e=!1){let t=[],n=new Float64Array(16);return{add:o=>{t.push(o)},get waiting(){return t.length},look({matrixWorld:{elements:o}}){let r=0;for(let i=0;i<16;i++)r=Math.max(r,Math.abs(o[i]-n[i])),n[i]=o[i];if(e||r>.002)for(;t.length;)t.shift()()}}}function Nn({at:e=80,back:t=65}){let n=[],o=new K,r=new K;function i(f){f.geometry.boundingSphere||f.geometry.computeBoundingSphere(),n.push(f)}let a=!1;function s(f){a=!1;for(let l of n){let m=l.userData.lod;if(!m||!m.far)continue;o.copy(l.geometry.boundingSphere.center).applyMatrix4(l.matrixWorld),l.getWorldScale(r);let _=o.distanceTo(f.position)-l.geometry.boundingSphere.radius*Math.max(r.x,r.y,r.z);m.on==="near"&&_>(m.at??e)?(l.geometry.setIndex(m.far),m.on="far",a=!0):m.on==="far"&&_<(m.back??t)&&(l.geometry.setIndex(m.near),m.on="near",a=!0)}}function d(f){return s(f),a}function g(){for(let f of n){let l=f.userData.lod;l&&l.far&&l.on==="near"&&f.geometry.setIndex(l.far)}}function p(){for(let f of n){let l=f.userData.lod;if(l&&l.far&&l.on==="near"){let m=l.drawn||l.near;f.geometry.index!==m&&f.geometry.setIndex(m)}}}function c(f,l,m=1/3){for(let _ of n){let v=_.userData.lod;if(!v.fine)continue;o.copy(_.geometry.boundingSphere.center).applyMatrix4(_.matrixWorld),_.getWorldScale(r);let S=o.distanceTo(f.position)-_.geometry.boundingSphere.radius*Math.max(r.x,r.y,r.z),y=v.on==="far"?v.far:v.near;for(let{error:x,index:h,from:w=0}of v.fine)h.count<y.count&&S>(v.drawn===h?.9:1)*Math.max(w,x*l/m)&&(y=h);v.drawn=y,_.geometry.index!==y&&_.geometry.setIndex(y)}}return{add:i,update:d,meshes:n,mirror:g,main:p,eye:c}}var yn=typeof WebAssembly=="object"&&rl.supported,Lo=yn?rl:(await import("./meshopt_decoder_reference.module-4HGMMLP2.js")).MeshoptDecoder;yn||console.warn("WebAssembly is unavailable here: the world decodes in plain JS (slower)");il();var fo="v999",m0="9f83aca2",x2,fg=new Promise(e=>{x2=e}),He=new URLSearchParams(location.search).has("dev");He&&document.body.classList.add("dev");var g2=Promise.resolve(vd).then(ku),be=new URLSearchParams(location.search),ro=matchMedia("(hover: none) and (pointer: coarse)").matches,Pe={lodOff:!1,lodRangeOff:!1,mirrorKeep:void 0,kuwLoop:!1,shadow:0,noMirror:!1,mirrorEveryFrame:!1,shadowEveryFrame:void 0,shadowHold:!1,mirrorHold:void 0,mirrorHoldMode:"direction",shadowCache:!0};window.KNOBS=Pe;Pe.slim=ul;var fr=be.has("capture")?null:Ed(),d0=es&&!fr;fr&&wd();var{WORLD_URL:y2,GLB_URL:w2,GLB_ABS:Qc,GLB_BYTES:o2,halfMeadow:ug,MEADOW_URL:mg,MEADOW_ABS:dg,MEADOW_SOURCE:$s,MEADOW_REST_URL:pg,MEADOW_REST_ABS:b2}=y1(be,He,ro&&yn);window.WORLD_URL=y2;var dr=Vh({onReport:gd,onEnd:()=>{To.readyAt||(To.readyAt=performance.now()),setTimeout(()=>document.body.classList.add("ready"),es?1800:300)}}),p0,_2=new Promise(e=>{p0=e}),S2=async e=>{let t=d0?await bd(Qc,fo,o2):null;return gt(()=>ki({url:w2,abs:Qc,blob:t,size:o2,asked:e,cache:!y2&&!He&&!t?"background":!1},(n,o)=>{bt({type:"progress",loaded:n,total:o}),o-n<25e4&&p0()}),"the island",hi)},E2=e=>(console.error("island_world.glb failed to load",e),dn("The island could not load."),null),hg=performance.now(),M2=null,n2=d0?null:new Promise(e=>{M2=e}),h0=d0?null:S2(M2).catch(E2),k2=Wf(fo),vg=ro&&!(He&&be.has("phonesky"))?Pf(!0,m0):null;n2&&await Promise.race([n2,new Promise(e=>setTimeout(e,100))]);var ve=(()=>{try{return new K0({powerPreference:ro?"high-performance":"default",antialias:be.has("aa"),preserveDrawingBuffer:be.has("capture")})}catch(e){throw dn("This browser could not start WebGL 2 for the island."),e}})();ve.debug.checkShaderErrors=He;h0||=S2().catch(E2);var Jc=()=>gt(al(()=>import("./ktx2-loader-BCE3HQLV.js"),"the texture reader"),"the texture reader",hi),z2=/island_world_phone/.test(w2),Fs=Tu(ve),L2=async(e,t)=>Fs?new Hi:Object.assign(new(await e).KTX2Loader().setWorkerLimit(Js).setTranscoderPath(new URL("./basis/",location.href).href).detectSupport(ve),{early:t}),v0=z2&&!Fs?Jc():null,xg=v0&&Of();for(let e of[v0,window.GRIDS_FETCH])e?.catch(()=>{});ro&&Bc(ve,4);Ef(ve,{size:ro?512:1024});Lf(ve,ro?512:1024);zf(ve);ih(ve,()=>dr.state!=="done"?!1:(a0.last&&!(fr&&performance.now()-_e.ready<6e4)&&Sd({...a0.last,hour:mo?.turn??0,bench:qe.state!=="free"&&!qe.place}),!0));ve.shadowMap.enabled=!0;ve.shadowMap.type=z0;var gg=e=>gt(()=>import("./detect-gpu-N7LOP73L.js"),"the table of GPUs").then(t=>t.getGPUTier(e)),xn=!ro&&!be.get("tier")&&!be.has("capture")?await Sr(gg({glContext:ve.getContext(),benchmarksURL:"./gpu-benchmarks"}).catch(()=>null),"the table of GPUs",4e3):null,x0=!!(xn&&xn.type==="BENCHMARK"&&xn.tier<=1),yg=x0||!yn;yn||console.info("no WebAssembly (the JavaScript optimizer is blocked here): the light tier");xn&&console.info(`gpu: ${xn.gpu||"?"} rank ${xn.tier} (${xn.type})${xn.fps?" (~"+xn.fps+" fps in the table)":""}${x0?" - the light tier":""}`);var T2=!1,Ao=kh({renderer:ve,q:be,touchFirst:ro,dev:He,knobs:Pe,mirrorTarget:()=>uo&&uo.userData.mirror,onDprChange:()=>{T2&&St.resize()},light:yg,hooks:{samples:e=>{let t=St.samples;return St.setSamples(e),t},kuwHalf:e=>{let t=St.kuwaharaHalf;return St.setKuwaharaHalf(e),t},bladeNear:e=>{let t=Ya.value;return Ya.value=e,Li({near:e,far:Ys.value,from:mr.value.x,to:mr.value.y,feet:Zs.value}),t}}}),de=Ao.memory,To=Ao.TIER;de&&Bc(ve,4);window.TIER=To;window.applyDpr=Ao.applyDpr;Object.assign(ve.domElement.style,{display:"block",width:"100%",height:"100%",objectFit:"cover"});ve.setDrawingBufferSize(innerWidth,innerHeight,Ao.fitDpr(Ao.dpr));addEventListener("resize",Ao.requestResize);ve.toneMapping=H0;ve.outputColorSpace=ho;document.getElementById("app").appendChild(ve.domElement);var he=new go;be.has("noorder")||H1(Ae,ve,he);var e0=null,Rt=Wp(),R2=e=>{let t=window.HOUSE_WALK;return t?.ajar?t.windows?.glass(e)||null:lr?.from(e.position)?lr:null},wg=op(he,Qo,Pe,R2,()=>s0,Rt,e=>Pe.storeys!==!1&&window.HOUSE_WALK?.ajar&&window.HOUSE_WALK.storeys?.from(e)||null,e=>e0?.from(e.position)?e0:null);he.background=new jt("#8b95ab");he.fog=new X0("#98a0b2",900,3400);var t0={value:null},Za={value:new K(.84,.242,.485).normalize()},g0={value:1},r2=window.GRIDS_FETCH,gn=await gt(al(async()=>{let e=r2||fetch("./world-grids.bin?v="+fo);r2=null;let t=await e;if(!t.ok)throw new Error("world-grids.bin "+t.status);return Mu(await t.arrayBuffer())},"the ground"),"the ground",hi).catch(e=>{throw dn("The island could not load."),e});e0=Zp(gn.island);var bg=$p(gn.island),oa={...gn.profile,originalGround:gn.ground},Qe=l1?c1(gn.island,.02,{trunk:Yo}):null,A2=oa.offsets[se.nodes.house],Ce={state:"idle",pending:!1,door:null,load:()=>{}},kt={value:1};for(let e of Object.values(Ji.views))for(let t of["eye","target"])e[t][1]+=A2;var ur=[],js={value:Nf(new tf,"./interior-warm.webp?v="+m0,"the room's paint")};de&&(js.value.userData.halved=!0);ur.push(js.value);js.value.colorSpace=ho;var pr=be.has("capture")||matchMedia("(prefers-reduced-motion: reduce)").matches,_g=!de&&(!pr||He||be.has("capture")),Gt=Cf({scene:he,build:m0,plate:vg,phone:de&&!(He&&be.get("phonesky")==="0"),visibleSun:Za,visibleSunOn:g0,billow:_g,still:pr,halve:e=>{de?Di(e,1024):He&&be.get("sky")==="half"&&Di(e,1024)}});ur.push(Gt.panoTex);Gt.billowTex&&ur.push(Gt.billowTex);t0.value=Gt.panoTex;window.SKY=Gt;var D2=qh({canvas:ve.domElement}),{camera:ue,controls:y0,heroFov:B2,HORIZON:w0,applyHorizon:Ks,LOOKAT:Is,setCamMode:H2,restoreHero:b0,restoreDefault:N2}=D2,_0=e=>(...t)=>(qe.release(),e(...t));window.LOOKAT=_0(Is);window.restoreHero=_0(b0);window.restoreDefault=_0(N2);var{COLLIDE:co,groundY:rt,registerBox:a2,registerLine:Sg,buildGroundGrid:Eg,collideCamera:W2}=Eh({camera:ue,grid:gn.island}),na=fh({groundY:rt});window.COLLIDE=co;window.groundY=rt;var Ro=Mh({camera:ue,controls:y0,groundY:rt,locked:()=>Ce.pending,canvas:ve.domElement,hud:document.getElementById("hud"),stickEl:document.getElementById("stick"),collideCamera:(e,t)=>{qe.holds()||W2(e,t)},fov0:B2(innerWidth/innerHeight),touchFirst:ro,onHeroKey:()=>{qe.release(),b0()}});D2.bindFly(Ro);var{FLY:Nt,MOVE:o0,fly:O2,walk:P2}=Ro;await new Promise(e=>setTimeout(e,0));var qt=Gu({scene:he,camera:ue,groundY:rt,still:pr,lightTier:de,wind:()=>vt.gust.value});window.LIFE=qt;await new Promise(e=>setTimeout(e,0));var C2=[],ja=null,$c=(e,...t)=>{ja?ja[e](...t):C2.push([e,t])},Mg=()=>gt(()=>import("./songbird-EHL2Q2ID.js"),"the goldfinch").then(async({createSongbird:e})=>{let t=e({scene:he,camera:ue,groundY:rt,obstacles:co,still:be.has("capture"),calm:pr&&!be.has("capture"),sunward:Za,visitor:()=>({seated:qe.state==="seated"&&!qe.place||at?.seated,indoors:!!window.HOUSE_WALK?.walking,free:dr.state==="done"}),hour:()=>mo?.dark?1:0});for(let[n,o]of C2)t[n](...o);t.root.visible=t.shade.visible=!1;{let n=[];for(let o of[t.root,t.shade])o.traverse(r=>r.isMesh&&n.push(r));await St.prepare(he,ue,n)}window.SONGBIRD=ja=t}).catch(e=>console.warn("the goldfinch did not come",e));window.MOVE=o0;var F2=()=>Ro.KEYS.w||Ro.KEYS.a||Ro.KEYS.s||Ro.KEYS.d||!!(o0.f||o0.r),qe=jh({camera:ue,canvas:ve.domElement,FLY:Nt,groundY:rt,trunk:()=>co.trunk,moving:F2,enabled:()=>dr.state==="done"&&Nt.on&&!Ce.pending,lens:(e,t,n)=>{w0.hold=1-e;{let o=window.HOUSE_WALK?.within?.08:co.close?Dc:1.5;ue.near=o+(n-o)*Math.min(1,e*2.4)}ue.fov=Nt.fov0+(t-Nt.fov0)*e,Ks()},onChange:e=>{document.body.classList.toggle("seated",e),qe.place?(qe.place.dim(e),zg()):kg(e)}});He&&(window.OPENING=dr,window.SEAT=qe);var mo=null,n0=null;function kg(e){mo?mo.sit(e):e&&S0()}function S0(){return On?n0||=gt(()=>import("./hours-AVJVWH7S.js"),"the hours").then(({createHours:e})=>{let t=[];return he.traverse(n=>{n.material?.name?.startsWith(se.prefixes.houseWindow)&&n.geometry.attributes.position.count===4&&t.push(n)}),e({renderer:ve,scene:he,camera:ue,sky:Gt,sea:uo,sun:Pn,oilSun:lt,shadow:Oe,post:St,seat:qe,groundY:rt,panes:t,home:he.getObjectByName(se.nodes.house),house:()=>window.HOUSE_WALK,warpAt:eo.has("warp")?n=>X2(n,Va):null,life:qt,phone:de,still:pr})}).then(e=>(mo=e,He&&(window.HOURS=e),e.sit(!qe.place&&(qe.state==="in"||qe.state==="seated")),e)).catch(e=>{n0=null,console.warn("the hours did not load",e)}):null}var qs=null,i2=null;function zg(){let e=qe.place;On&&(i2||=gt(()=>import("./loft-sights-ILTJ73PP.js"),"the loft's sights").then(({createLoftSights:t})=>{qs=t({renderer:ve,scene:he,camera:ue,sea:uo,post:St,groundY:rt,still:pr,pose:e.pose(innerWidth/innerHeight),hour:()=>mo?.turn??0,sails:()=>((mo?.on?mo.U.uDrift.value:0)+Gt.shift.value)*2*Math.PI,swell:Gt.grown,plate:Gt.panoTex,phone:de}),He&&(window.LOFTDAY=qs)}).catch(t=>{i2=null,console.warn("the loft's sights did not load",t)}))}var jc=null,s2=!1,Kc=null,l2=!1;function Lg(){let e=window.HOUSE_WALK?.foot>2.6;e&&!l2&&(l2=!0,gt(()=>import("./loft-seat-WCTSNEC5.js"),"the seat in the loft").then(o=>{Kc=o.loftSeat({walk:window.HOUSE_WALK,still:pr,free:()=>dr.state==="done"&&!Ce.pending,taken:()=>!!at?.busy||No().asks}),He&&(window.LOFTSEAT=Kc)}).catch(o=>console.warn("no cushions to sit on",o)));let t=qe.place||(e?Kc:null),n=(t||qe).far(ue.position);if(!t&&n<16&&!n0&&qe.ready()&&!be.has("capture")&&S0(),jc)return jc.near(n,t,ue.position);s2||!(t||n<16&&qe.ready())||(s2=!0,gt(()=>import("./bench-prompt-CTMAQKX2.js"),"the words by the bench").then(({createBenchPrompt:o})=>{jc=o({seat:qe,touch:ro,taken:()=>!!at?.busy||!!window.HOUSE_WALK?.walking||No().asks||!!document.querySelector(".seat-chip.on")})}).catch(o=>console.warn("no words by the bench",o)))}var r0=!1,a0=Md({camera:ue,fly:Nt,free:()=>dr.state==="done"&&Nt.on&&qe.state==="free"&&!at?.busy&&!Ce.pending&&!window.SCROLL?.busy&&!window.HOUSE_WALK?.guiding&&!window.HOUSE_WALK?.climbing}),Ws=null,Os=null,Vo=null,Ls=[],zt=[qt.insects.mesh,qt.insects.wings],i0,s0=[],lr=null,Ts=null,pn=Nn({at:38,back:32}),Ga=Nn({at:54,back:51}),I2=Nn({at:34,back:28}),Ps=Nn(de?{at:45,back:40}:{at:90,back:80}),Go=de&&yn&&!be.has("fulldetail")?[]:null,Tg=de&&yn&&!be.has("fulldetail"),cr=!de&&yn&&!(He&&be.get("mirrorlod")==="0")?[]:null,Rs=cr?Yh({camera:ue,knobs:Pe}):null,c2=[.003,.01],q2=cr?Nn({at:1/0,back:-1/0}):null,Xs=de&&!be.has("fullmeadow"),Jt=[],uo=null,On=null,G2=Wi(2.45,oa),{WIND:vt,Wind:Ka,Grass:_t,Cloth:Ie}=Uh({islandTop:G2,clothWorkerUrl:new URL("./cloth-worker.js?v="+fo,import.meta.url).href,syncCloth:be.has("syncCloth"),field:de?[96,48]:[160,80]});Ie.eye=ue.position;Ie.start();var{Tree:At,TREE_VOLUME:Rg,BARK_DECL:Ag,BARK_GIRTH:Dg}=Ch({wind:()=>Ka,collide:co}),Bg=k2.crown,Hg=k2.foot,Ng={value:new jt(.269,.1863,.1262)},f2=null,Uo=null,U2=null,Gs=null,Xa=nh(de?{keep:.4,mirrorKeep:.3,scale:1.38,mirrorScale:1.38,far:{keep:.22,from:28,to:44,scale:1.4}}:{keep:1,mirrorKeep:.56,scale:1.1,mirrorScale:1.75}),Ys={value:de?.06:.25},mr={value:new Se(de?6:5,de?60:38)},Ya={value:de?.2:1},V2={value:de?2.04:1e3},Zs={value:de?.26:0};Li({near:Ya.value,far:Ys.value,from:mr.value.x,to:mr.value.y,feet:Zs.value});var Qs=b1[de?"phone":"desk"],$2={value:new Se(...Qs.bare)},j2={value:new Je(...Qs.kin)},Wg={value:new Se(...Qs.rise)};fl(Qs.bare);de&&(ul.eye=15);He&&(window.NEARGRASS={BARE:$2,KIN:j2,setBare:fl,near:e=>{Ya.value=e,Li({near:e,far:Ys.value,from:mr.value.x,to:mr.value.y,feet:Zs.value})}});var hn=de?Nn({at:80,back:65}):null,Qr=de?Nn({at:1/0,back:-1/0}):null,Ia=null,Ua=t2(be.has("capture"));window.CROWN=Uo;He&&(window.CROWNVIEW={get view(){return Gs},K:Be});var vn={level:{value:.02}};Ud(g2,vn.level);var Va=new Ze,lt=Za,Oe={map:{value:null},near:{value:null},matrix:{value:new Te},size:{value:new Se(2048,2048)},on:{value:0},lite:{value:de&&!be.has("fulldetail")&&!(He&&be.get("shlite")==="0")?1:0}},K2={value:0},Us={value:1},E0={value:de?.35:.25},l0={c:{value:new K},h:{value:new K(1,1,1)}},Jr=null,zo={c:{value:new Je(0,0,1,0)},half:{value:new Se(0,0)},hc:{value:new Je(0,0,1,0)},hh:{value:new Se(0,0)}};function X2(e,t){let n=[.6436,-.7654],o=[-.7654,-.6436],r=e.x+1.75,i=e.z+4.387,a=r*n[0]+i*n[1],s=r*o[0]+i*o[1],d=t.max.y-t.min.y,g=Math.min(1,Math.max(0,(e.y-t.min.y)/d)),p=(x,h,w)=>{let b=Math.min(1,Math.max(0,(w-x)/(h-x)));return b*b*(3-2*b)},c=a/6.87,f=s/4.63,l=x=>Math.min(1.2,Math.max(-1.2,x)),m=-.16*(1-c*c)*p(.45,1,g)+.045*Math.sin(c*5.1+1.3)*p(.4,.62,g),_=.055*g*(.6+.4*Math.sin(c*2.3+.7))*l(f),v=.04*g*(.6+.4*Math.sin(f*2.9+2.1))*l(c),S=o[0]*_+n[0]*v+.018*Math.sin(e.y*1.7+a*.9)*g,y=o[1]*_+n[1]*v+.018*Math.sin(e.y*1.3+s*1.1)*g;return new K(S,m,y)}var Og={value:er.points.slice(0,-1).map((e,t)=>new Je(...e,...er.points[t+1]))},Pg=`
  varying vec2 vEntryRest;
  varying float vBladeH;

  uniform mat4 uShMatrix;
  varying vec4 vShCoord;
  ${ka}
  ${Zi}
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
  const float ISLAND_TOP = ${G2.toFixed(2)};
  float whash(vec2 p){ return fract(sin(dot(p, vec2(127.1,311.7)))*43758.5453); }
  float wnoise(vec2 p){
    vec2 i = floor(p), f = fract(p);
    f = f*f*(3.0-2.0*f);
    return mix(mix(whash(i), whash(i+vec2(1,0)), f.x),
               mix(whash(i+vec2(0,1)), whash(i+vec2(1,1)), f.x), f.y);
  }

  float stw(float x){ float t = abs(fract(x + 0.5) * 2.0 - 1.0); return t * t * (3.0 - 2.0 * t); }
`,u2=`varying float vBladeSide, vBladeNear, vBladeAlong, vGust; varying vec3 vBladeW, vDeep;
`,Cg=`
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
  #endif`,Fg=de?`
  vDeep=mix(mix(vec3(1.14,1.16,1.12),vec3(.68,.74,.74),clamp(vBladeH,0.,1.)),vec3(.90,.92,.93),smoothstep(45.,110.,length(cameraPosition.xz-vEntryRest)))*mix(mix(vec3(.38,.58,.54),vec3(1.10,1.24,.92),turfMass(vEntryRest,.10)),vec3(1.),smoothstep(58.,86.,length(cameraPosition.xz-vEntryRest)));`:`
  { float off_=length(cameraPosition.xz-vEntryRest), near_=1.-smoothstep(16.,40.,off_), here_=1.-smoothstep(58.,86.,off_); vDeep=vec3(.90,.92,.93);
  if(near_>0.){ vec2 q=vEntryRest; float hill=turfMass(q,.10), open_=smoothstep(.02,mix(.92,.56,hill),clamp(vBladeH,0.,1.));
    vDeep=mix(vDeep,mix(mix(mix(vec3(.66,.78,.84),vec3(.38,.51,.58),hill),vec3(.94,.97,.97),smoothstep(.22,.46,(cameraPosition.y-1.)/max(off_,1.))),mix(vec3(.96,.98,.97),vec3(1.04,1.06,1.03),hill),open_)*mix(.93,1.06,smoothstep(4.,27.,off_)),near_); }
  if(here_>0.){ float mass_=turfMass(vEntryRest,.10); vDeep*=mix(vec3(1.),mix(vec3(.38,.58,.54),vec3(1.44,1.48,.95),mass_)*turfAir(vEntryRest,mass_),here_); } }`,Ig=`
  { float off_=length(cameraPosition.xz-vEntryRest), above_=smoothstep(.10,.26,(cameraPosition.y-3.4)/max(off_,6.)); vDeep*=mix(1.,${de?".75":".93"}/mix(.74,1.24,clamp(vBladeH,0.,1.)),above_); }`,qg="diffuseColor.rgb *= 1. + vGust * vec3(.62, .52, .30) * (.30 + .70 * smoothstep(.10, .80, vBladeH));";function Yr(e,t,n=!1,o=[1,1,1],r=!1,i=!1,a=!1,s=null){let[d,g,p]=o.map(c=>c.toFixed(4));e.onBeforeCompile=c=>{if((t==="blade"||t==="tree")&&(c.uniforms.uGardenBrush=Xo()),c.uniforms.uWt=vt.t,t==="blade"&&(c.uniforms.uWindMean=vt.spd,c.uniforms.uGustDir=vt.gust,c.vertexShader=`uniform float uWindMean; uniform vec3 uGustDir;
`+c.vertexShader),t==="tree"&&s&&Object.assign(c.uniforms,s),c.uniforms.uMirror=K2,c.uniforms.uLod=Us,c.uniforms.uLodFar=Ys,c.uniforms.uLodNear=Ya,c.uniforms.uLodFeet=Zs,c.uniforms.uLodRamp=mr,c.uniforms.uWidenMax=V2,c.uniforms.uBare=$2,c.uniforms.uKin=j2,c.uniforms.uRise=Wg,c.uniforms.uMirrorKeep=E0,c.uniforms.uMirrorScale=E1,c.uniforms.uStepC=zo.c,c.uniforms.uStepHalf=zo.half,c.uniforms.uHouseC=zo.hc,c.uniforms.uHouseHalf=zo.hh,Qe&&t==="blade"&&(Object.assign(c.uniforms,Qe.uniforms),c.vertexShader=Sn+Zo+xi+c.vertexShader,c.fragmentShader=Sn+Zo+c.fragmentShader),t==="tree"&&(c.vertexShader=c.vertexShader.replace("#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )","#if 1")),t==="tree"&&n&&(c.vertexShader=ym+c.vertexShader.replace("#include <beginnormal_vertex>",`#include <beginnormal_vertex>
 objectNormal=leafMotion()*objectNormal;`)),t==="tree"&&(c.vertexShader=Uu+c.vertexShader.replace("#include <defaultnormal_vertex>",`objectNormal=trunkRotation(treeAnchor(${n?"_leaf_pivot":"position"}).y)*boughRotation()*shootRotation()*objectNormal;
#include <defaultnormal_vertex>`)),t==="blade"&&n&&(c.vertexShader=`#define HAS_HEIGHT
attribute float _height;
`+c.vertexShader),t==="cut"){let f=de?`#define SHADE_AT_POINTS
`:"";c.uniforms.uGustDir=vt.gust,c.vertexShader=f+(f&&Rn)+Vo.CUT_VERT+c.vertexShader,Qe&&(c.uniforms.uHourAt=Qe.uniforms.uHourAt),c.fragmentShader=f+Vo.CUT_FRAG+Vo.CUT_GLSL+c.fragmentShader.replace("#include <map_fragment>","")}t==="blade"&&r&&(c.vertexShader=`#define HAS_PHASE
attribute float _phase;
`+c.vertexShader),t==="blade"&&i&&a?(c.vertexShader=`#define HAS_ROOT
#define ROOT_REL
attribute vec4 _root3q;
uniform vec3 uRootC, uRootH;
#define _root3 (uRootC + uRootH * _root3q.xyz)
#define _root (_root3.xz)
`+c.vertexShader,c.uniforms.uRootC=l0.c,c.uniforms.uRootH=l0.h,c.vertexShader=c.vertexShader.replace("attribute float _height;",`attribute vec4 _height4;
#define _height (_height4.x)`)):t==="blade"&&i&&(c.vertexShader=`#define HAS_ROOT
attribute vec2 _root;
`+c.vertexShader),c.uniforms.uGrassLean=_t.uLean,c.uniforms.uGrassFlut=_t.uFlut,c.uniforms.uGrassTex=_t.uTex,c.uniforms.uGrassMin=_t.uMin,c.uniforms.uGrassSize=_t.uSize,c.uniforms.uTrunk=At.uTrunk,c.uniforms.uBranch=At.uBranch,t==="tree"&&(c.uniforms.uGustDir=vt.gust),c.uniforms.uTreeBase=At.uBase,c.uniforms.uTreeH=At.uHeight,c.uniforms.uFlutter=At.uFlutter,c.uniforms.uTreeC=At.uCentre,c.uniforms.uTreeW=At.uWidth,c.uniforms.uLeafScale=Xa.uniforms.uLeafScale,c.uniforms.uShMatrix=Oe.matrix,c.uniforms.uShMap=Oe.map,c.uniforms.uShNear=Oe.near,c.uniforms.uShSize=Oe.size,c.uniforms.uShOn=Oe.on,c.uniforms.uShLite=Oe.lite,(t==="blade"||t==="cut")&&(Object.assign(c.uniforms,na.uniforms),c.vertexShader=`#define HAS_PART
`+ys()+c.vertexShader),t==="blade"&&(c.uniforms.uBladeSun=lt,c.vertexShader=`#ifndef BLADE_FAR
#define BLADE_NEAR
#endif
`+u2+Rn+c.vertexShader,c.fragmentShader=u2+`uniform vec3 uBladeSun;
#ifdef SHADE_AT_POINTS
varying float vShade;
#endif
`+c.fragmentShader),t!=="tree"&&(c.uniforms.uRearEntry=Og,c.uniforms.uRearEntryBounds={value:new Je(Math.min(...er.points.map(f=>f[0]))-.6,Math.min(...er.points.map(f=>f[1]))-.6,Math.max(...er.points.map(f=>f[0]))+.6,Math.max(...er.points.map(f=>f[1]))+.6)},c.vertexShader=`uniform vec4 uRearEntry[8];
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
        ${t==="cut"?Vo.CUT_PAINT:""}
        #include <alphatest_fragment>`),c.fragmentShader=It+c.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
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
         ${Cg}
         diffuseColor.rgb*=vDeep;
         ${qg}
         `:""} ${t==="cut"?"":`{
#ifdef SHADE_AT_POINTS
 float msh = vShade;
#else
 float msh = meadowShadow();
#endif
 diffuseColor.rgb *= sceneTurfLight(msh) * sceneTurfTint(msh); ${t==="blade"?"diffuseColor.rgb = sceneTurfSoft(diffuseColor.rgb);":""} }`}`)),c.vertexShader=Pg+c.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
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

        vBladeAlong=length(transformed*vec3(${d}, ${g}, ${p}))*(1.+.78*(1.-hem));
        #endif
        #ifdef LOOK_GROUND
        transformed.y += footSink / ${g};
        #endif
        transformed += _root3 / vec3(${d}, ${g}, ${p});
        #endif
        vec3 wpos = (modelMatrix * vec4(transformed, 1.0)).xyz;
        vEntryRest = wpos.xz;
        ${t==="tree"?`vec3 anchor=treeAnchor(${n?"_leaf_pivot":"wpos"});
             ${n?"transformed.xyz = _leaf_pivot + 1.06 * uLeafScale * (leafMotion()*(wpos-_leaf_pivot));":""}
             transformed.xyz=moveTrunk(moveBranch(transformed.xyz),anchor);`:`vec4 fld = texture2D(uGrassTex, (wpos.xz - uGrassMin) / uGrassSize);
             vec2 lean = fld.rg;
             float spd = fld.b;





             ${t==="cut"?Vo.cutSway(d,g,p):`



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
                 transformed.y-=hf*.72*.78*compressed/${g};
                 hf*=1.-.78*compressed;

                 vec2 homeDelta=wpos.xz-vec2(-1.75014,-4.38657);
                 vec2 homeLocal=vec2(dot(homeDelta,vec2(.6436,-.7654)),dot(homeDelta,vec2(-.7654,-.6436)));
                 vec2 outside=max(abs(homeLocal)-vec2(6.45,4.26),vec2(0.));
                 float foundation=1.-smoothstep(.25,2.4,length(outside));
                 transformed.y-=hf*.72*.43*foundation/${g};
                 hf*=1.-.43*foundation;
                 #endif
                 vBladeH = hf;
                 ${t==="blade"?Fg+Ig:""}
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
                   keep = mix(1.0, mix(uLodFeet, keep, smoothstep(${cl[0].toFixed(1)}, ${cl[1].toFixed(1)}, lodDist)), uLod);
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
                 transformed.z += fromRoot.y / ${p};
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
                 transformed.y -= (hgt - sqrt(max(hgt * hgt - dot(dspW, dspW), 0.0))) / ${g};
                 vec2 dsp = dspW / vec2(${d}, ${p});`}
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
      }`)},t==="blade"&&(e.alphaToCoverage=!0),e.needsUpdate=!0}var Js=Math.min(2,Math.max(1,Math.floor((navigator.hardwareConcurrency||4)/4)));Lo.useWorkers?.(Js);var c0=1,Gg=()=>{c0++===0&&Lo.useWorkers?.(Js);let e=!0;return()=>{e&&--c0===0&&Lo.useWorkers?.(0),e=!1}},Y2=new MessageChannel,Z2=[];Y2.port1.onmessage=()=>Z2.shift()();var Wn=()=>new Promise(e=>{Z2.push(e),Y2.port2.postMessage(0)}),f0=0,As=async e=>{performance.now()-f0<4||(e&&bt(e),await Wn(),f0=performance.now())},_e={t0:hg,tiles:0};if(He){let e=(t,n,o)=>{let r=t[n];r&&(t[n]=function(...i){let a=performance.now();_e[o+"First"]||(_e[o+"First"]=a),_e[o+"N"]=(_e[o+"N"]||0)+1;let s=r.apply(this,i);return s&&s.then?s.then(d=>(_e[o+"Last"]=performance.now(),d)):s})};e(Lo,"decodeGltfBufferAsync","meshopt"),e(window,"createImageBitmap","bitmap")}var Vs=new pi().setMeshoptDecoder(Lo),ea=z2?await L2(v0,xg):null;ea&&(Vs.setKTX2Loader(ea),ea.init&&Hf(ea));var je=be.get("fish")!=="0"?o1({scene:he,light:e=>Eo(e,lt,Oe,kt)}):null;je&&zt.push(je.group);var at=null,Ug=He&&be.has("meadowrest")&&!$s&&!Xs,Q2=Xs&&!$s?ug():{url:mg,abs:dg},J2=()=>Promise.all([ki({...Q2,cache:"background"},()=>{}),Ug?ki({url:pg,abs:b2,cache:"background"},()=>{}):null]);async function m2([e,t],n){_e.meadowFetched=performance.now();let o={rest:t,twins:t?0:Xs?ms:65536,workerUrl:new URL("./meadow-worker.js?v="+fo,import.meta.url).href,workers:n},r=$s?Vs:new pi().register(i=>o.plugin=new bs(i,o));try{let i=await r.parseAsync(e,"./");return o.plugin&&(_e.meadowDecode=Math.round(o.plugin.ms)),_e.meadowParsed=performance.now(),i}finally{o.rest=null}}var Ds,ta=null;_2.then(()=>{ta=J2(),ta.catch(()=>{})});var Cs=await h0;h0=null;bt({type:"stage",stage:"decoding"});_e.fetched=performance.now();Cs&&(p0(),await _2);Cs&&Vs.parse(Cs,"./",async e=>{Cs=null,_e.parsed=performance.now(),!$s&&typeof Worker<"u"&&navigator.hardwareConcurrency>=4&&(navigator.deviceMemory||4)>=4&&!be.has("interior")&&!navigator.connection?.saveData&&(Ds=ta.then(u=>m2(u,1)),Ds.catch(()=>{}),ta=null),await fg,bt({type:"stage",stage:"building",frac:0}),await Wn();let t=e.scene;e=null,Vu(t,Ae,oa);let n=t.getObjectByName(se.nodes.house);n?.updateWorldMatrix(!0,!1);let o=n?.matrixWorld.clone().invert().elements,r={},i=new Map;{let u=[];t.traverse(M=>{M.isMesh&&M.userData.lodOf!==void 0&&u.push(M)});for(let M of u){let k=i.get(M.userData.lodOf)||{};M.userData.error?(k.fine||=[]).push({error:M.userData.error,index:M.geometry.index}):k[M.userData.lodLevel]=M.geometry.index,i.set(M.userData.lodOf,k),M.removeFromParent()}u.length&&console.info(`phone levels: ${i.size} meshes baked in the file - no simplifier`)}let a=u=>{let M=u;for(;M.parent;)M=M.parent;return M},s=async u=>{if(!u.isMesh)return;let M=u.geometry.userData&&u.geometry.userData.quant;if(M&&!u.geometry.userData.dequantized){u.geometry.userData.dequantized=!0;let Z=performance.now();for(let[te,ne]of Object.entries(M)){let xe=performance.now(),X=te==="POSITION"?"position":te==="TEXCOORD_0"?"uv":te.startsWith("TEXCOORD_")?"uv"+te.slice(9):te.toLowerCase(),Y=u.geometry.attributes[X];if(!Y)continue;let ee=Y.isInterleavedBufferAttribute?Y.data.array:Y.array;if(!(ee instanceof Int16Array))continue;let Q=Y.itemSize,ce=Y.count,pe=new Float32Array(ce*Q),ge=Y.isInterleavedBufferAttribute?Y.data.stride:Q,me=Y.isInterleavedBufferAttribute?Y.offset:0,j=ne.c,oe=ne.h.map(ie=>ie/32767);for(let ie=0;ie<ce;ie+=16384){ie&&await As();let ke=Math.min(ce,ie+16384);for(let ye=ie,Ne=me+ie*ge;ye<ke;ye++,Ne+=ge)for(let Le=0;Le<Q;Le++){let Ee=ee[Ne+Le];pe[ye*Q+Le]=j[Le]+oe[Le]*(Ee<-32767?-32767:Ee)}}u.geometry.setAttribute(X,new we(pe,Q)),He&&(_e.dequantDetail=_e.dequantDetail||[]).push([u.name,te,+(performance.now()-xe).toFixed(1),Y.isInterleavedBufferAttribute?"IL":"BA"])}let J=u.material?.name;if(J===se.materials.houseRoofBoards&&Lm(u.geometry.attributes.position),J===se.materials.houseRoofBoards&&(td(u.geometry),ed(u.geometry)),(J===se.materials.houseRoofBoards||J===se.materials.houseRoofEdgeTrim||J?.startsWith(se.prefixes.housePlaster))&&Jm(u.geometry.attributes.position),J?.startsWith(se.prefixes.housePlaster)){let te=hd(u.geometry);He&&te&&(_e.posts=te),pd(u.geometry,we)}let ae=performance.now();u.geometry.boundingBox=null,u.geometry.boundingSphere=null,u.geometry.attributes._tree_id||u.geometry.computeBoundingSphere(),He&&(_e.dequant=_e.dequant||[]).push([u.name,Math.round(performance.now()-Z),"sphere",Math.round(performance.now()-ae)])}if(u.material?.name?.endsWith(se.substrings.oil)){if(!Uo){u.visible=!1;return}u.geometry=u.material.name.includes(se.substrings.leaf)?Uo.leaf:Uo.wood;for(let Z=u;Z&&Z!==t;Z=Z.parent)Z.position.set(0,0,0),Z.quaternion.identity(),Z.scale.set(1,1,1),Z.updateMatrix();u.updateWorldMatrix(!0,!1)}if(u.name.includes(se.substrings.clothes)){let Z=u.geometry.attributes.normal;if(Z&&!(Z.array instanceof Float32Array)){let J=new Float32Array(Z.count*3);for(let ae=0;ae<Z.count;ae++)for(let te=0;te<3;te++)J[ae*3+te]=Z.getComponent(ae,te);u.geometry.setAttribute("normal",new we(J,3))}}if(u.name.includes(se.substrings.bench)){u.position.set(26.8,u.position.y,-2.3),u.updateWorldMatrix(!0,!1),u.geometry.dispose();let Z=u.matrixWorld.elements,J=u.scale;u.geometry=_m(J,de,(ae,te)=>rt(Z[0]*ae/J.x+Z[8]*te/J.z+Z[12],Z[2]*ae/J.x+Z[10]*te/J.z+Z[14])-Z[13])}u.name.includes(se.substrings.clothes)&&Zd(u,rt),u.material?.name===se.materials.pier&&(u.geometry.dispose(),u.geometry=Xd(de)),u.material?.name===se.materials.boat&&(u.geometry.dispose(),u.geometry=qd(de));let k=u.material,L=k&&(k.emissiveMap||k.map)||null;L&&(L.colorSpace=ho,u.userData.uniformPlaster=!!k?.name?.startsWith(se.prefixes.housePlaster),k?.name?.startsWith(se.prefixes.housePart)&&(L.anisotropy=Math.min(8,ve.capabilities.getMaxAnisotropy()))),eo.has("warp")&&k?.name?.startsWith(se.prefixes.housePart)&&(u.userData.houseWarp=!0,u.updateWorldMatrix(!0,!1),u.geometry.boundingBox||u.geometry.computeBoundingBox(),Va.union(u.geometry.boundingBox.clone().applyMatrix4(u.matrixWorld))),u.geometry.attributes.color_1&&(u.geometry.setAttribute("color",u.geometry.attributes.color_1),u.geometry.deleteAttribute("color_1"));let R=!!u.geometry.attributes.color,D=!!k?.name?.includes(se.substrings.bark),T=!!k?.name?.includes(se.substrings.leaf),W=!!k?.name?.endsWith(se.substrings.oil)&&(D||T);W&&T&&(L=null);let N=Object.keys(se.pictures).find(Z=>L?.name===se.pictures[Z]);N&&(L=vm(N),L.anisotropy=Math.min(8,ve.capabilities.getMaxAnisotropy()));let B=T;if(!B&&k?.name?.includes(se.substrings.petal)){u.visible=!1;return}if(u.name===se.nodes.water){On=Hh({renderer:ve,camera:ue,scene:he,memoryTier:de,time:vt.t,shadow:Oe,boatWaterline:g2,sun:lt,dev:He&&be.get("wdev")?be.get("wdev").split(","):[],ground:Qe,seen:Z=>Pe.lakeSeen===!1||bg(Z,!window.HOUSE_WALK?.ajar&&lr?.from(Z.position)?lr:null),mirror:{MIRROR:K2,MIRROR_KEEP:E0,LOD:Us,knobs:Pe,applyBladeLod:ml,skip:Jt,leaf:Xa,holdFrame:()=>(u0&1)===1,lods:hn||Rs}}),uo=On.mesh,u.visible=!1,u.userData.replaced=!0;return}let C=new Kt({map:L,vertexColors:B||D?R:R&&!L,side:it,fog:!0});C.name=k?.name||"",k?.name===se.materials.pier&&Yd(C,vn.level),k?.userData.tint&&C.color.setRGB(...k.userData.tint);let I=k?.name===se.materials.housePaintRetint||k?.name===se.materials.houseRearDoor;if((I||k?.name?.startsWith(se.prefixes.houseWindow)&&u.geometry.attributes.position.count===4)&&(u.geometry.boundingBox||u.geometry.computeBoundingBox(),cu(u.geometry.boundingBox,I)),(k?.name===se.materials.boat||k?.name===se.materials.rope)&&$d(C,u,k.name===se.materials.rope),k?.name===se.materials.rope&&Jt.push(u),!L&&!R&&k&&C.color.copy(k.emissive&&k.emissive.getHex()?k.emissive:k.color),B&&(u.renderOrder=1),B&&(u.userData.treeCards=!0),D&&(u.userData.treeBark=!0),k?.name?.startsWith(se.prefixes.houseWindow)){u.geometry.boundingBox||u.geometry.computeBoundingBox();let Z=iu(u.geometry.boundingBox);u.geometry.attributes.position.count>4&&(C.polygonOffset=!0,C.polygonOffsetFactor=1,C.polygonOffsetUnits=0,u.renderOrder=.5),C.onBeforeCompile=J=>{J.uniforms.uWindowSky=t0,J.uniforms.uSkyShift=Gt.shift,J.uniforms.uSkyNear=Gt.near,J.uniforms.uVisibleSun=Za,J.uniforms.uVisibleSunOn=g0;let ae=Ji.materials[k.name]||{reflection:1,blur:1};J.uniforms.uGlazing={value:new Se(ae.reflection,ae.blur)},J.uniforms.uRoomPaint=js,J.uniforms.uWoodTile=st,J.uniforms.uDrape={value:Z},J.uniforms.uRoomSettings={value:new Se(ae.interior||0,ae.roomVariation||0)},J.uniforms.uBlindOpening={value:ae.blindOpening||0},J.uniforms.uFrontDaylight={value:ae.frontDaylight||0},J.uniforms.uRoomSun=lt,J.uniforms.uFrontGlazing={value:ae.frontGlazing||0},J.uniforms.uSideCurtains={value:ae.sideCurtains||0},J.uniforms.uGlazingLift={value:ae.lift||0},J.vertexShader=`varying vec3 vGlassWorld; varying vec3 vGlassNormal; varying vec2 vGlassUv;
`+J.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
          vGlassWorld = (modelMatrix * vec4(position, 1.0)).xyz;
          vGlassNormal = inverseTransformDirection(normalize(normalMatrix * normal), viewMatrix);
          vGlassUv = uv;`),J.fragmentShader=Bf+vi+lu+Tt+`float wcNoise(vec2 p){ vec2 i=floor(p), f=fract(p); f=f*f*(3.-2.*f); float a=fract(sin(dot(i,vec2(12.9898,78.233)))*43758.5453), b=fract(sin(dot(i+vec2(1.,0.),vec2(12.9898,78.233)))*43758.5453), c=fract(sin(dot(i+vec2(0.,1.),vec2(12.9898,78.233)))*43758.5453), d=fract(sin(dot(i+vec2(1.,1.),vec2(12.9898,78.233)))*43758.5453); return mix(mix(a,b,f.x),mix(c,d,f.x),f.y); }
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
          ${eo.has("house")?`{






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
            ${su}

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
          #include <opaque_fragment>`)},C.customProgramCacheKey=()=>"painted-window-glass-v368d",Rr(C)}u.userData.uniformPlaster&&Zm(C,Ae,Jl,lt,Oe,It,kt);let A=!!k?.name?.startsWith(se.prefixes.houseChimney),H=!!k?.name?.startsWith(se.prefixes.houseFlashing);A&&(u.geometry.dispose(),u.geometry=Kf(de)),(A||H)&&Wm(C,Ae,lt,Oe,It,kt,H);let F=u.name.includes(se.substrings.bench);F&&Em(C,lt,Oe,It,kt);let O=!!k?.name?.startsWith(se.prefixes.houseGarden);if(O&&$i(C,lt,Oe,It,kt,null,k.name===se.materials.doorStep),k?.name?.startsWith(se.materials.houseSillFlowers)&&(u.visible=!1,u.userData.replaced=!0),u.material=C,u.userData.basic=C,u.userData.oilTree=W,u.userData.keepPainted=O||F||A||H||u.userData.uniformPlaster||R&&!L||!W&&(D||T),Ls.push(u),jm(u.name,k?.name)){if(u.castShadow=!(de&&(D||u.name.includes(se.substrings.clothes))),u.receiveShadow=!0,de&&(D||u.name.includes(se.substrings.clothes))&&Jt.push(u),de&&D&&(u.userData.lightenRatio=.1,u.userData.lightenError=.06),de&&u.name.includes(se.substrings.clothes)&&(u.userData.lightenRatio=.3),u.name.includes(se.substrings.house)?(a2(u,co.pad,"house"),qe.addOccluder(u)):u.name.includes(se.substrings.bench)&&a2(u,co.pad),u.name.includes(se.substrings.bench)){let Z=new K(1,0,0).transformDirection(u.matrixWorld),J=new K(0,0,1).transformDirection(u.matrixWorld),ae=u.geometry.boundingBox.getCenter(new K).applyMatrix4(u.matrixWorld),te=u.geometry.attributes.position,ne=new K,xe=-1e9;for(let Y=0;Y<te.count;Y++)xe=Math.max(xe,ne.fromBufferAttribute(te,Y).applyMatrix4(u.matrixWorld).y);let X=new Map;for(let Y=0;Y<te.count;Y++){if(ne.fromBufferAttribute(te,Y).applyMatrix4(u.matrixWorld),ne.y<xe-.12)continue;let ee=ne.clone().sub(ae).dot(Z),Q=Math.round(ee/.05),ce=X.get(Q);(!ce||ne.y>ce.y)&&X.set(Q,{a:Q*.05,y:ne.y,f:ne.clone().sub(ae).dot(J)})}$c("setPerch",{c:ae,along:Z,front:J,bins:[...X.values()].sort((Y,ee)=>Y.a-ee.a)})}else u.name.includes(se.substrings.clothes)&&Sg(u,_h,bf);u.name.includes(se.substrings.bench)&&qe.addBench(u)}else u.receiveShadow=!0;if(W&&T&&(u.receiveShadow=!0),u.name===se.nodes.meadow||u.parent?.name===se.nodes.meadow){let Z=a(u).getObjectByName(se.nodes.meadowTable);if(!(Z&&(Z.geometry||Z.children[0]?.geometry))){console.warn("meadow repack: no WEB_meadow_table");return}return kp({o:u,mat:C,name:k?.name,table:Z,meshes:Ls,homeInverse:o,groundY:rt,ground:Qe,footprint:je?.footprint,half:Xs,maxWidth:V2.value,knobs:Pe,rootQuant:l0,windify:Yr,breathe:As,expanded:()=>{_e.meadow=performance.now()}})}if(u.name===se.nodes.meadowTable||u.parent?.name===se.nodes.meadowTable){u.visible=!1;return}if(u.parent&&u.parent.name===se.nodes.island&&L){if(Qe){let Z=v1(u,o,gn.island,vn.level.value,Qe.wear);if(Qe.wear.stones?.length){let J=m1(Qe.wear.stones);Qe.uniforms.uWalkStones.value=J.texture,Qe.uniforms.uWalkStoneBox.value.copy(J.box)}Eo(Z.material,lt,Oe,kt,{leafy:!0,low:!0}),he.add(Z),zt.push(Z)}je&&je.sampleGround(u),co.grid||setTimeout(()=>{co.grid||Eg(u)},1500)}else if(u.name===se.nodes.tree||D){At.init(Uo.box),co.trunk={x:Yo[0]+.2,z:Yo[2]+.03,r:Sh,top:At.base+.55*At.height};let Z=Rl(u.geometry);Yr(C,"tree",!1,[1,1,1],!1,!1,!1,Z);let J=new si({depthPacking:ni,side:it});Yr(J,"tree",!1,[1,1,1],!1,!1,!1,Z),J.customProgramCacheKey=()=>"wood-depth-v755";{let ae=C.onBeforeCompile;C.onBeforeCompile=te=>{ae(te),te.uniforms.uBarkFlat=Ng,te.vertexShader=Ag+te.vertexShader.replace("#include <project_vertex>",Dg+"#include <project_vertex>"),te.fragmentShader=`#define HAS_GIRTH
uniform vec3 uBarkFlat; varying float vGirth;
`+te.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
 diffuseColor.rgb = mix(uBarkFlat, diffuseColor.rgb, smoothstep(0.012, 0.035, vGirth));`)}}u.customDepthMaterial=J}else if(B){let Z=Rl(u.geometry);Yr(C,"tree",Tl(u.geometry,"_leaf_pivot"),[1,1,1],!1,!1,!1,Z);let J=C.onBeforeCompile;if(C.onBeforeCompile=ae=>{J(ae),W&&pm(ae,{volume:Rg,sun:lt,live:kt,points:de,read:It,asked:Rn})},W){let ae=new si({depthPacking:ni,side:it});Yr(ae,"tree",Tl(u.geometry,"_leaf_pivot"),[1,1,1],!1,!1,!1,Z),ae.customProgramCacheKey=()=>"leaf-depth-"+u.name,u.customDepthMaterial=ae}C.customProgramCacheKey=()=>"treecards-"+u.name,console.log(`tree cards: ${u.geometry.attributes.position.count} verts, tint ${R?"COLOR_0":"none"}, canopy ${At.height.toFixed(1)} m x ${At.uWidth.value.toFixed(1)} m`)}else u.name.includes(se.substrings.clothes)&&(X1(C),Ie.pending=u);let G=R&&!L&&!O&&!(k?.name||"").startsWith(se.prefixes.housePart),U=u.userData.uniformPlaster||A||H||F||O||B||G;U||Eo(C,lt,Oe,kt,{wind:u.name===se.nodes.tree||D,turf:u.parent?.name===se.nodes.island,glass:!!k?.name?.startsWith(se.prefixes.houseWindow),roof:k?.name===se.materials.roofPaint1||k?.name===se.materials.roofPaint2,bark:D,soft:u.name.includes(se.substrings.clothes),stiff:de&&u.name.includes(se.substrings.clothes),skim:k?.name===se.materials.boat||k?.name===se.materials.pier,returns:k?.name===se.materials.houseEavesFront,trim:k?.name===se.materials.houseRoofEdgeTrim,houseCentre:new K(...Jl.center),ground:u.parent?.name===se.nodes.island?Qe:null,bank:{level:vn.level,time:vt.t},sward:de,breeze:vt}),u.userData.keepPainted=!0,u.userData.shadowRole={material:k?.name,cast:u.castShadow,receive:u.receiveShadow,response:B?"translucent canopy":G?"meadow":U?"authored sun/fill":"shared sun/fill"};let $=u.geometry.userData.lod&&i.get(u.geometry.userData.lod.id),re=u.userData.uniformPlaster?"walls":k?.name===se.materials.roofPaint1?"roof":null;if(re){r[re]=u;let Z=u.geometry.attributes.position;for(let J of new Set([u.geometry.index,$?.near,$?.far]))J?.array&&D1(J.array,ae=>Z.getZ(ae)+3.52)}A1(r.roof,r.walls),k?.name===se.materials.ground&&C.side===it&&(C.side=L0,C.shadowSide=it,B1(u,C,Ae)),$&&hn?$.near?u.userData.lodPending={near:$.near,far:$.far||null,fine:$.fine}:$.far&&(u.userData.lod={near:u.geometry.index,far:$.far,on:"near"},hn.add(u)):Go&&!$&&!G&&!B&&u.geometry.index&&u.geometry.index.count>=Ic*3&&Go.push(u),cr&&!G&&!B&&u!==Ie.pending&&u.geometry.index&&u.geometry.index.count>=Ic*3&&cr.push(u)},d=await Sr(Bg,"the crown's wood");d&&await Lo.ready,Uo=d&&rm(nm(Lo,d),{keep:de?Ul(ve)?Be.keep:Be.least:1,phone:de});let g=[];t.traverse(u=>{u.isMesh&&g.push(u)});let p=[],c=performance.now();for(let u=0;u<g.length;u++){let M=g[u];performance.now()-c>4&&(bt({type:"stage",stage:"building",frac:u/g.length}),await Wn(),c=performance.now()),f0=performance.now();let k=performance.now();await s(M),He&&p.push([M.name,Math.round(performance.now()-k)])}He&&(_e.visits=p.sort((u,M)=>M[1]-u[1]).slice(0,8)),_e.visited=performance.now(),he.add(t),zt.push(t),Ce.doors=(()=>{let u=t.getObjectByName(se.nodes.house);return u?bo.map(M=>u.localToWorld(new K(...M.at))):[]})(),n&&(Ce.view=Kh(n,Mt)),Ce.door=Ce.doors[0]||null;{let u=t.getObjectByName(se.nodes.house);if(u){u.updateWorldMatrix(!0,!1);let M=u.matrixWorld.clone().invert(),k=new K;qt.setKeepOut((L,R)=>(k.set(L,u.matrixWorld.elements[13],R).applyMatrix4(M),k.x>-5.3&&k.x<8.32&&k.z>-8.18&&k.z<1.16))}}lh(Ce,{phone:Tg,still:be.has("capture"),off:be.has("nohouse"),plain:Vs,ktx2Code:()=>Fs?Promise.resolve():Jc(),decodeWorkers:Gg,letGo:()=>Ro.releaseMovement(),withTextures:async()=>new pi().setMeshoptDecoder(Lo).setKTX2Loader(await L2(Fs||Jc())),room:()=>({yieldTask:Wn,THREE:Ae,scene:he,still:Rt,levelsWorker:be.has("nolevels")?null:new URL("./simplify-worker.js?v="+fo,import.meta.url).href,root:t,collide:co,memoryTier:de,lookat:Is,pose:be.get("interior"),renderer:ve,camera:ue,fly:Nt,clipAlso:[se.nodes.meadow,se.nodes.island],roof:{box:Va,names:se}})}),(be.has("interior")||He&&be.has("scroll"))&&Ce.load();let f=()=>{--c0===0&&Lo.useWorkers?.(0),ea&&ea.dispose()},l=async()=>{let u=k=>bt({type:"stage",stage:"warming",frac:k}),M;for(let k=0;k<2;k++)try{u(.035),M=await(Ds||(ta||J2()).then(L=>m2(L,Js)));break}catch(L){console.warn("meadow load",L),await Promise.allSettled([zi(Q2.abs),zi(b2)])}finally{Ds=ta=null}if(f(),!M){sh("The meadow could not load.");return}{u(.09);let k=M.scene;M=null,k.userData.terrainProfile!==oa.version&&console.warn("meadow: terrain profile "+k.userData.terrainProfile+" vs the core's "+oa.version);let L=[];k.traverse(R=>{R.isMesh&&L.push(R)});for(let R of L)await As(),await s(R);if(u(.19),je&&je.clearMeadow(k,M1),kr(k,new Set),Qo.length&&!be.has("capture")){k.updateMatrixWorld(!0);let R=Qo[0].mesh,D=k1().filter(T=>T!==R.material).map(T=>N1(R,T));await Ai(Ae,ve,he,k,D,"meadow",null,T=>u(.19+.19*T)).catch(T=>console.warn("meadow staging",T)),G1(k)}he.add(k),zt.push(k),_e.meadowReady=performance.now(),w1().then(R=>{R&&console.info(`cache: ${R} old world file${R>1?"s":""} removed`)})}};{let u=null,M=null;if(t.traverse(L=>{L.isMesh&&L.userData.treeBark&&(u=L),L.isMesh&&L.userData.treeCards&&(M=L)}),M&&Uo){let L=Ku(M.geometry,"_leaf_seed");de&&Ul(ve)?Gs=gm(M):U2=lm(M),Xa.attach(M,R=>L.getX(R),!0,Gs)}u&&Uo&&(u.userData.lod={near:u.geometry.index,far:Uo.far,on:"near"},pn.add(u),Vc(u,Uo.far));let k=u&&await Sr(Hg,"the tree's foot");if(k&&(await Lo.ready,f2=t1(u,e1(Lo,k),de)),u&&!u.castShadow){let L=nu(u.geometry.attributes.position,[31.38,Zf+.5,-3.01],10.5);L&&(he.add(L),Jt.push(L))}}_e.twigs=performance.now(),await Wn();let m=Yf(t,se);if(m){if(eo.has("warp"))for(let u of m.spots)u.add(X2(u,Va));$c("setRoof",m.spots,m.yaw)}t.traverse(u=>{u.isMesh&&u.material?.name===se.materials.chimneyFlue&&u.material.color.setHex(1971729)});{let u=t.getObjectByName(se.nodes.house),M=null;if(t.traverse(k=>{k.isMesh&&k.material?.name===se.materials.doorStep&&(M=k)}),u){u.updateWorldMatrix(!0,!1);let k,L,R=[];u.traverse(O=>{O.material?.name?.startsWith(se.prefixes.houseWindow)&&O.geometry.attributes.position.count===4&&R.push(O),O.material?.name===se.materials.houseRearDoor&&(k=O),O.material?.name===se.materials.housePaintRetint&&(L=O)}),Ap(t,se,u);let D=Bm(),T=Ts=j1();for(let O of[D,T])$i(O.material,lt,Oe,It,kt,null,O===T),O.userData.houseWarp=!0,O.castShadow=!0,O.userData.keepPainted=!0,u.add(O),pn.add(O);D.userData.seenThrough=()=>!!window.HOUSE_WALK?.ajar,Hm(D.material);let W=O=>Eo(O,lt,Oe,kt);od(Ae,W,u,R,!0);{let O=u.getObjectByName("window_beads");O&&za(O.geometry)}await Promise.race([il(),new Promise(O=>setTimeout(O,4e3))]),[L,k].forEach((O,G)=>{if(O)for(let U of ud(O,bo[G],W,u,{uWindowSky:t0,uSkyShift:Gt.shift,uSkyNear:Gt.near}))Qr?.add(U)});let{w:N,d:B}=Si,C=u.localToWorld(new K(Si.x,0,Si.z)),I=new K(1,0,0).transformDirection(u.matrixWorld),A=new K(0,0,1).transformDirection(u.matrixWorld),H=new Se(I.x,I.z).normalize();zo.c.value.set(C.x,C.z,H.x,H.y),zo.half.value.set(N/2+.06,B/2+.06),Qe&&(Qe.uniforms.uStoneFrame.value.copy(zo.c.value),Qe.uniforms.uStoneHalf.value.set(N/2,B/2));let F=u.localToWorld(new K((Mt.x[0]+Mt.x[1])/2,0,(Mt.z[0]+Mt.z[1])/2));zo.hc.value.set(F.x,F.z,H.x,H.y),zo.hh.value.set((Mt.x[1]-Mt.x[0])/2-.42,(Mt.z[1]-Mt.z[0])/2-.42),Qe&&(Qe.uniforms.uHomeFrame.value.copy(zo.hc.value),Qe.uniforms.uHomeHalf.value.copy(zo.hh.value)),M&&dd({planks:M,house:u,slab:{w:N,d:B,at:C,x:I,z:A},light:O=>$i(O,lt,Oe,It,kt),rear:bo.find(O=>O.tint&&O.frame===se.materials.doorStep)})}}He&&console.info("shadow audit "+JSON.stringify(Ls.map(u=>({name:u.name,...u.userData.shadowRole,movingDepth:!!u.customDepthMaterial}))));{let u=t.getObjectByName(se.nodes.island),M=new Ze().setFromObject(u||t);_t.init(M)}if(window.S=he,window.RENDERER=ve,window.CAM=ue,window.CTRL=y0,window.PHYS={Wind:Ka,Grass:_t,Tree:At,Cloth:Ie,Part:na},nv(!0),_e.halve0=performance.now(),de){let u=[];hl(he,M=>u.push(M),ur);for(let M of u)Di(M,1024)&&await As()}_e.halve=performance.now();let _=Go&&Go.length?Qh(he,Go):[],v=cr&&cr.length?zs(cr):null,S=u=>!!u.material?.name?.includes(se.substrings.bark),y=u=>!!u.userData.sashRanges||(u.name===se.nodes.island||u.parent?.name===se.nodes.island)&&!u.userData.lod?.far||!!u.geometry.attributes._leaf_pivot||!!u.geometry.attributes._root3q||u===Ie.mesh||u===Ie.pending;if(hn&&yn&&!be.has("fulldetail")){Ia=Gc(Fa(he,1500,y));for(let{o:u}of Ia)(S(u)||u.name===se.nodes.island||u.parent?.name===se.nodes.island)&&(u.userData.keepThin=0)}let x=u=>!(u.userData.sashRanges||u.userData.lod||u.userData.within||Na(u,se)>.25||u.name.includes(se.substrings.bench)||["_leaf_pivot","_root3q","_flower_root"].some(M=>u.geometry.attributes[M])||u===Ie.mesh||u===Ie.pending),h=Rs?zs(Fa(he,Fc,u=>!x(u))):null;i0=T1(Ls,se),s0=[...i0],Ts&&(Ts.geometry.computeBoundingBox(),s0.push({mesh:Ts,drift:.35}));{let u=t.getObjectByName(se.nodes.house);u&&(u.updateWorldMatrix(!0,!1),lr=wi(u.matrixWorld))}he.traverse(u=>{let M=Na(u,se);M&&Rt.add(u,M)});let w=kr(he,new Set([(Ie.mesh||Ie.pending)&&(Ie.mesh||Ie.pending).geometry,..._.map(u=>u.geometry)]));if(console.info(`memory: ${(w/1048576).toFixed(0)} MB of CPU geometry copies released after upload`),_e.release=performance.now(),eo.has("warp")){let u=Va,M={uHB0:{value:u.min.clone()},uHB1:{value:u.max.clone()}},k=R=>{Object.assign(R.uniforms,M);let D=/uniform mat4 uShMatrix/.test(R.vertexShader)&&/vShCoord\s*=/.test(R.vertexShader);R.vertexShader=`uniform vec3 uHB0, uHB1;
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
            transformed += inverse(mat3(modelMatrix)) * d;${D?`
            vShCoord += uShMatrix * vec4(d, 0.);   // (the lookup is affine in the point)
`:""} }
          #include <project_vertex>`)},L=R=>{if(R.userData.warped)return;R.userData.warped=!0;let D=R.onBeforeCompile,T=R.customProgramCacheKey.bind(R);R.onBeforeCompile=(W,N)=>{D&&D(W,N),k(W)},R.customProgramCacheKey=()=>T()+"-warp",R.needsUpdate=!0};he.traverse(R=>{if(!(!R.isMesh||!R.userData.houseWarp)){for(let D of Array.isArray(R.material)?R.material:[R.material])L(D);R.castShadow&&(R.customDepthMaterial?L(R.customDepthMaterial):(R.customDepthMaterial=new si({depthPacking:ni}),L(R.customDepthMaterial),R.userData.shadowStatic=!0))}})}if(be.get("lip")==="1"){let u=oh(gn.island,vn.level.value);he.add(u),zt.push(u)}let b=f2;b&&(he.add(b),zt.push(b),Rt.add(b,1),pn.add(b));let E=null,z=null;if(Qe&&eo.has("grass")){let u=x1(rt,_t,o,je?.footprint,gn.island);if(Eo(u.material,lt,Oe,kt,{leafy:!0}),he.add(u),zt.push(u),Rt.add(u,Na(u,se)),z=gt(()=>import("./walk-plants-KMNQHYMY.js"),"the grass along the walk",3).catch(M=>(console.warn("the grass along the walk did not load",M),null)),be.get("turf")!=="0"){let M=Qe.uniforms.uGroundBox.value;Jr=xh(de?"phone":"desk",{...Qe.uniforms,...na.uniforms,uGardenBrush:Xo(),uTurfSun:lt,uWt:vt.t,uWindMean:vt.spd,uGustDir:vt.gust,uGrassLean:_t.uLean,uGrassFlut:_t.uFlut,uGrassTex:_t.uTex,uGrassMin:_t.uMin,uGrassSize:_t.uSize,uShMatrix:Oe.matrix,uShMap:Oe.map,uShNear:Oe.near,uShSize:Oe.size,uShOn:Oe.on,uShLite:Oe.lite},vh(M,rt,(k,L)=>Ei(k,L,o,je?.footprint)),M),he.add(Jr.group),zt.push(Jr.group),He&&(window.TURF=Jr)}o&&(E=gt(()=>import("./door-corner-5YBRBWCN.js"),"the flowers by the door",3).catch(M=>(console.warn("the flowers by the door did not load",M),null)));{let M=d1(rt,vn.level.value,(k,L,R)=>Ei(k,L,o,je?.footprint)<R,de,je?.SEAT);Eo(M.material,lt,Oe,kt),he.add(M),zt.push(M),Rt.add(M,.05),de&&Jt.push(M)}{let M=Fu(rt,{level:vn.level,time:vt.t},de);Eo(M.material,lt,Oe,kt,{leafy:!0}),he.add(M),zt.push(M),M.userData.lod={near:M.geometry.index,far:new we(new M.geometry.index.array.constructor(0),1),on:"near"},Ga.add(M),Jt.push(M);let k=Iu(rt,{level:vn.level},de);k.userData.lod={near:k.geometry.index,far:M.userData.lod.far,on:"near"},he.add(k),zt.push(k),Ga.add(k),Jt.push(k)}}(async()=>{bt({type:"stage",stage:"warming"});let u=Promise.resolve(null);je&&(u=je.build().catch(A=>(console.error("station failed",A),null)));let M=()=>(hn&&!be.has("fulldetail")?tp(he):[]).filter(A=>lc(A,ue.position,.5*ve.domElement.height*Math.abs(ue.projectionMatrix.elements[5])));pn.update(ue),Ps.update(ue),Ga.update(ue);try{St.prepare(he,ue,dl(Ae,he,ue,{without:M()}).now.filter(A=>A!==qt.insects.mesh&&A!==qt.insects.wings),pl(ve,he,Pn.light)).then(()=>{_e.ahead=performance.now()},A=>console.warn("shaders ahead",A))}catch(A){console.warn("shaders ahead",A)}_e.askedAhead=performance.now();try{await l()}catch(A){console.error("meadow",A),dn("The meadow could not load.");return}{let A=await Sr(z,"the grass along the walk");A&&(b&&A.dampRoots(b,rt),[o&&A.wallFoot(rt,_t,o,de,!0,vf.map(F=>F.foot)),b&&A.rootGrass(b,rt,_t,de),je&&A.campGrass((F,O)=>je?.ground(F,O)??rt(F,O),_t,de,Qe&&{image:Qe.tex.image,box:Qe.uniforms.uGroundBox.value})].forEach((F,O)=>{F&&(Eo(F.material,lt,Oe,kt,{turf:!0}),he.add(F),zt.push(F),Ps.add(F),Rt.add(F,Na(F,se)),de&&O&&Jt.push(F))}));for(let H of A?[A.lipGrass]:[]){let F=H(rt,_t,Qe.wear,(O,G,U)=>Ei(O,G,o,je?.footprint)<U,de);Eo(F.material,lt,Oe,kt,{turf:!0}),he.add(F),zt.push(F),Rt.add(F,.2),Jt.push(F)}}if(Vo=await Sr(E,"the flowers by the door")){Ws=Vo.doorCorner(o,rt,de,()=>!!window.HOUSE_WALK?.ajar);let[A]=Ws.meshes;Yr(A.material,"cut"),he.add(A),zt.push(A),He&&(window.CORNER=Ws),Os=Vo.meadowDrifts(rt,A.material,{light:de,local:o,camp:je?.footprint,walk:Qe.wear});let[H]=Os.meshes;he.add(H),zt.push(H),He&&Object.assign(window,{DRIFTS:Os,FLOWERS:Vo.flowersStanding}),await Promise.race([gt(()=>import("./perches-EMN67QHF.js"),"where a butterfly sits").then(F=>F.flowersFor(qt,Vo.flowersStanding(),_t,vt.t,vt.gust)).catch(F=>console.warn("no bee sits on the flowers",F)),new Promise(F=>setTimeout(F,1500))])}let k=await u;je&&k&&(pn.add(je.picnic),pn.add(je.seat)),await Wn(),pn.update(ue),Ps.update(ue),Ga.update(ue);let L=M(),R=dl(Ae,he,ue,{hides:lr?.from(ue.position)?(A,H)=>!H.userData.houseWarp&&lr.hides(A):null,boxes:A=>Rt.boxesNow(A),without:L});try{await St.prepare(he,ue,R.now,pl(ve,he,Pn.light))}catch(A){console.warn("compileAsync",A)}_e.compiled=performance.now();let D=[];if(hl(he,A=>{!A.isDataTexture&&!A.isVideoTexture&&!A.isCubeTexture&&A.version&&A.image?.width&&A.image?.height&&A.image.complete!==!1&&D.push(A)}),await O1(ve,D,A=>bt({type:"stage",stage:"warming",frac:.415+.15*A})),_e.uploaded=performance.now(),_e.programs=await F1(ve,Wn),_e.bindings=performance.now(),!be.has("capture")){let A=g.filter(H=>H.visible&&!H.isSkinnedMesh&&!H.geometry.userData.dynamic&&!Array.isArray(H.material)&&H.geometry.attributes.position?.count>=16e3);if(A.length){let H=F=>bt({type:"stage",stage:"warming",frac:.565+.185*F});await Ai(Ae,ve,he,new Gn,A,"island",null,H).catch(F=>console.warn("island staging",F))}}_e.staged=performance.now(),bt({type:"stage",stage:"warming",frac:.75}),document.hidden||await new Promise(A=>requestAnimationFrame(A));let T=performance.now();M0(),_e.warm=[Math.round(performance.now()-T)],bt({type:"stage",stage:"warming",frac:.94});let W=P1(ve.getContext());if(Ie.pending){let A=Ie.pending,H=await Ie.prepare(A);Ie.pending=null,he.add(H),zt.push(H),H.receiveShadow=!0,H.castShadow=!de,de&&(Jt.push(H),A.castShadow=!0),Qr&&(H.userData.lod.fine=Ie.levels),be.has("fulldetail")||(Qr||I2).add(H);let F=ou(G=>Eo(G,lt,Oe,kt));if(await St.prepare(he,ue,[F]),he.add(F),zt.push(F),pn.add(F),de&&(F.castShadow=!1,Jt.push(F)),de){let G=ru(H);he.add(G),Jt.push(G)}let O=A.userData.lodPending;if(O&&hn){A.userData.lodPending=null;for(let U of["near","far"])O[U]&&(O[U]=Ie.posts(O[U]));let G=be.has("fulldetail")?null:O.fine?.map(({error:U,index:$})=>({error:U,index:Ie.posts($)}));A.userData.lod={near:O.near,far:O.far,on:"near",...G&&{fine:G}},A.geometry.setIndex(O.near),hn.add(A),G&&Qr?.add(A)}}await W,bt({type:"stage",stage:"warming",frac:1}),await Wn(),_e.warmed=performance.now(),vl(he,ve,ur),setTimeout(()=>vl(he,ve,ur),15e3),_e.ready=performance.now(),setTimeout(()=>gu(ve,ro?512:1024).catch(A=>console.warn("the bark",A)).then(()=>(_e.bark=performance.now(),qt.sow().then(A=>C1(ve,[...R.later,A].filter(Boolean),H=>St.prepareOne(H,he,ue))))).then(A=>{_e.allPrograms=[A,performance.now()]},A=>console.warn("later shaders",A)).then(()=>L.length&&Ai(Ae,ve,he,new Gn,L,"far off")).then(()=>Su(ve,ro?512:1024)).catch(A=>console.warn("the close tiles",A)).then(()=>{_e.tiles=performance.now()}),250),!be.has("capture")&&!navigator.connection?.saveData&&setTimeout(()=>{let A=document.querySelector("meta[name=rooms]")?.getAttribute("content");A&&!be.has("src")&&document.head.append(Object.assign(document.createElement("link"),{rel:"modulepreload",href:A,fetchPriority:"low"}))},4e3),je&&je.layout&&$c("setCamp",je.SEAT,je.layout),Mg(),je&&k&&gt(()=>import("./host-VSAUMPQ6.js"),"the fishing seat").then(({createSeat:A})=>{at=A({renderer:ve,camera:ue,scene:he,station:je,sea:uo,pano:Gt.panoTex,warm:H=>St.prepare(he,ue,H),hours:()=>mo,moving:F2,lens:(H,F,O)=>{w0.hold=1-H,ue.near=1.5+(O-1.5)*H,ue.fov=Nt.fov0+(F-Nt.fov0)*H,Ks()},onChange:H=>{qt.setQuiet(H),H?Ro.releaseMovement():Ro.syncFromCamera()}}),at&&Jt.push(at.root),He&&(window.FISHSEAT=at),at&&be.get("fish")==="seat"&&at.sit()}).catch(A=>console.warn("the fishing seat did not load",A)),je&&He&&(window.STATION=je);let N=(A,H)=>Math.round(_e[H]-_e[A]);console.info(`load: fetch ${N("t0","fetched")} ms, parse ${N("fetched","parsed")} ms, build ${N("parsed","visited")} ms, finish ${N("visited","ready")} ms (warm-up included)`),window.T_LOAD=_e,r0=!!fr;let B=fr&&await kd(fr,{lookat:Is,house:Ce,hours:S0});r0=!1;let C=document.getElementById("loading");if(C.style.opacity=0,setTimeout(()=>C.remove(),700),bt({type:"ready"}),tv.ready(),dr.ready(),B&&fr.bench&&qe.sit(!0),He&&be.get("off")){let A=new Set(be.get("off").split(","));if(A.has("post")&&ov(!1),A.has("mirror")&&(Pe.noMirror=!0),A.has("shadow")&&(ve.shadowMap.enabled=!1),A.has("meadow"))for(let{mesh:H}of Qo)H.visible=!1;A.has("tree")&&he.traverse(H=>{H.isMesh&&H.geometry.attributes._tree_id&&(H.visible=!1)}),A.has("water")&&uo&&(uo.visible=!1),console.info("off: "+[...A].join(", "))}if(v){for(let A of v)Rt.has(A.o)&&(A.corners=A.positions.slice());_e.lightenPending=!0,e2(v,{workerUrl:new URL("./simplify-worker.js?v="+fo,import.meta.url).href,ratio:0,later:Ua.add,fine:{errors:c2,moving:[Ie.mesh,Ie.pending]}}).then(A=>{_e.mirrorFar=A;for(let H of v)H.o.userData.lod&&(Rs.add(H.o,c2.at(-1)),Ua.add(()=>q2.add(H.o))),H.corners&&(Rt.levelsOf(H.o,H.corners),H.corners=null);console.info("mirror levels (desktop): "+A.map(H=>`${H[0]} ${H[1]} -> ${H[2]}`).join("; ")+` in ${A[0]?A[0][3]:0} ms`)},A=>console.warn("mirror levels failed; the mirror keeps every triangle",A)).then(()=>{let A=zs(Fa(he,Fc,H=>!x(H)||h.some(F=>F.o===H)).filter(H=>H.geometry.attributes.position.array));return Uc([...h,...A].map(H=>({...H,attributes:[]})),{errors:Xh,workerUrl:new URL("./simplify-worker.js?v="+fo,import.meta.url).href,each:H=>{Rt.has(H.o)&&Rt.levelsOf(H.o,H.positions),H.o.userData.lod.fine&&Rs.add(H.o)}})}).then(A=>{_e.lake=A,console.info("the lake's levels (desktop): "+A.map(H=>H.join(" ")).join("; ")+` in ${A.ms} ms`)},A=>console.warn("no levels for the lake; it keeps every triangle",A)).finally(()=>{_e.lightenPending=!1})}let I=()=>{if(!Ia)return;let A=Fa(he,1500,H=>y(H)||Ia.some(F=>F.o===H)).filter(H=>H.geometry.attributes.position.array);Uc([...Ia,...Gc(A)],{workerUrl:new URL("./simplify-worker.js?v="+fo,import.meta.url).href,each:H=>{H.o.userData.lod.fine&&Ua.add(()=>Qr.add(H.o)),Rt.has(H.o)&&Rt.levelsOf(H.o,H.positions)}}).then(H=>{_e.eyeLevels=H,console.info("eye levels (phone): "+H.map(F=>F.join(" ")).join("; ")+` in ${H.ms} ms`)},H=>console.warn("no eye levels; the near ones stay",H))};if(Go?.length||I(),Go&&Go.length){_e.lightenPending=!0;let A=(Ie.mesh||Ie.pending)&&(Ie.mesh||Ie.pending).geometry;Jh(Go,_,{workerUrl:new URL("./simplify-worker.js?v="+fo,import.meta.url).href,far:{ratio:.04,error:.4},keep:new Set([A])}).then(H=>{_e.lightened=H;for(let F of Go)F.userData.lod&&(Ua.add(()=>hn.add(F)),Rt.levelsOf(F));console.info("lightened (phone): "+H.map(F=>`${F[0]} ${F[1]} -> ${F[2]} near / ${F[3]} far tris`).join("; ")+` in ${H[0]?H[0][4]:0} ms`)},H=>{console.warn("lightening failed; the phone keeps every triangle",H),kr(he,new Set([(Ie.mesh||Ie.pending)&&(Ie.mesh||Ie.pending).geometry]))}).finally(()=>{_e.lightenPending=!1,_e.lighten=performance.now(),I()})}if(To.readyAt||(To.readyAt=performance.now()),de){let A=new Ot,H=new Te,F=new vo;Ie.seen=()=>{let O=Ie.mesh;return!O||O.castShadow||!O.visible?!!O&&O.castShadow:(O.geometry.boundingSphere||O.geometry.computeBoundingSphere(),F.copy(O.geometry.boundingSphere).applyMatrix4(O.matrixWorld),F.radius+=1,H.multiplyMatrices(ue.projectionMatrix,ue.matrixWorldInverse),A.setFromProjectionMatrix(H),A.intersectsSphere(F))}}be.get("tier")==="phone"&&Ao.wholeLadder()})()},e=>{zi(Qc),console.error("island_world.glb failed to parse",e),dn("The island could not load.")});var ev=!0,St=Th({renderer:ve,samples:He&&+be.get("msaa")||(de&&!x0?4:2),halfKuwahara:!1,lean:de});T2=!0;W1(St.target);qt.overPost({renderer:ve,post:St});He&&(window.POST=St);var tv=wh({renderer:ve,scene:he,extraTextures:ur,build:fo,overlay:be.has("stats"),tier:()=>({memory:de,touch:document.body.classList.contains("touch"),applied:To.applied,ladderOn:To.on}),load:()=>_e,targets:()=>{let e=ve.domElement,t=[{name:"canvas",w:e.width,h:e.height,bpp:8}];if(t.push(...St.targets()),uo){let n=uo.getRenderTarget();t.push({name:"mirror",w:n.width,h:n.height,bpp:8})}return Pn.light&&Pn.light.shadow.map&&t.push({name:"shadow",w:Pn.light.shadow.mapSize.x,h:Pn.light.shadow.mapSize.y,bpp:8}),$a.cache&&t.push({name:"shadow cache",w:$a.cache.width,h:$a.cache.height,bpp:8}),t}});matchMedia("(prefers-reduced-motion: reduce)").matches&&(vt.on=!1);N2();function ov(e){ev=e}var{SUN:Pn,placeSun:Vg,setLiveLight:nv,updateShadowMapSize:$g,updateShadowUniforms:jg}=Fh({scene:he,oilSun:lt,plasterLive:kt,visibleSunOn:g0,shadow:Oe,knobs:Pe}),$a=Sf({renderer:ve,light:Pn.light,knobs:Pe,on:Oe.on,near:Oe.near,lite:Oe.lite.value>.5});He&&(window.SHADOW_CACHE=$a);{let e=ve.shadowMap,t=e.render,n=At,o=new Se,r=n.uBranch.value.map(()=>new Se);e.render=function(...i){if(!(de&&Pe.shadowHold&&Pe.shadowEveryFrame!==!0)||!this.autoUpdate&&!this.needsUpdate)return t.apply(this,i);let a=n.uFlutter.value,s=[$e.heave.value,$e.roll.value,$e.pitch.value];o.copy(n.uTrunk.value),n.uTrunk.value.set(0,0),n.uBranch.value.forEach((d,g)=>{r[g].copy(d),d.set(0,0)}),n.uFlutter.value=0,$e.heave.value=$e.roll.value=$e.pitch.value=0;try{return t.apply(this,i)}finally{n.uTrunk.value.copy(o),n.uBranch.value.forEach((d,g)=>d.copy(r[g])),n.uFlutter.value=a,[$e.heave.value,$e.roll.value,$e.pitch.value]=s}}}if(He){let{installDevPanel:e}=await import("./dev-panel-STLPR57B.js");await e({Vector3:K,MathUtils:so,camera:ue,FLY:Nt,setCamMode:H2,restoreHero:b0,LOOKAT:Is,HOME_DROP:A2,postMat:St.material,Wind:Ka,WIND:vt,placeSun:Vg,HORIZON:w0,applyHorizon:Ks,COLLIDE:co,groundY:rt,windowVariants:Ji,TERRAIN_PROFILE:oa,setPainterly:ov,setLiveLight:nv,VISIBLE_SUN:Za,BUILD:fo})}var Kg=document.getElementById("fps"),Xc=0,Yc=performance.now(),sr=performance.now(),ir=0,qa=0,Zr=ro;for(let e of["pointerdown","pointermove","touchstart","keydown","wheel"])addEventListener(e,()=>{sr=performance.now()},{passive:!0});var d2=0,Bs=performance.now(),Zc=new K;function rv(){if(!Ce.door||Ce.state==="ready"||Ce.pending||be.has("nohouse"))return;ue.getWorldDirection(Zc);let e=!1;for(let t of Ce.doors){let n=t.x-ue.position.x,o=t.z-ue.position.z,r=Math.hypot(n,o);r>30||Math.abs(ue.position.y-t.y)>3||(Ce.state==="idle"&&r<20&&Ce.prefetch(),r<4.5&&n*Zc.x+o*Zc.z>.35*r&&(e=!0))}Ce.byDoor=e,e?No().show(Ce.state==="failed"?"try again":Rf.in,()=>{Nt.on||H2("fly"),Ro.releaseMovement(),Ce.pending=!0,No().show("0%",null),Ce.state==="failed"&&(Ce.state="idle"),Ce.load()}):No().hide()}var Hs=I1(ve.getContext()),p2={position:new K,rotation:new Bt,projection:new Te,w:0,h:0,remember(){this.position.copy(ue.position),this.rotation.copy(ue.quaternion),this.projection.copy(ue.projectionMatrix),this.w=ve.domElement.width,this.h=ve.domElement.height},unchanged(){return this.w===ve.domElement.width&&this.h===ve.domElement.height&&this.position.distanceToSquared(ue.position)<1e-8&&1-Math.abs(this.rotation.dot(ue.quaternion))<1e-10&&this.projection.equals(ue.projectionMatrix)}};ve.setAnimationLoop(q1(e=>{if(!_e.ready||r0)return;let t=window.SCROLL;if(t?.busy&&(sr=performance.now(),t.inside)){qa=ir=0,Bs=sr,t.frame(e);return}let n=Hs.ready(),o=performance.now(),r=Ce.pending&&Ce.state==="loading";if(r&&(No().show(Math.min(99,Math.round(100*Ce.progress))+"%",null),(!n||!Ao.resizePending)&&p2.unchanged()&&(Hs.slow||Ce.view?.covered(ue)))){qa=ir=0,Bs=o;return}(Ro.active()||at&&at.moving)&&(sr=o);let i=!(at&&at.busy)&&!mo?.busy&&!qs?.day.on&&o-sr>(Zr?2e4:2e3),a=Pe.dragFps!==!1&&o-sr<400,d=i&&window.HOUSE_WALK?.cat?.inAction()?Zr?1e3/30:1e3/60:Zr?1e3/20:1e3/30,g=r?1e3/12:i?d:Zr&&!a?1e3/30:0;if(He&&(window.__rest={idle:i,minInterval:g,sinceInput:Math.round(o-sr),touch:Zr}),e>0||(e=o),g||(ir=0),g){if(e<ir-4)return;ir=e-ir>g?e+g:ir+g}let p=performance.now(),c=qa?e-qa:p-Bs;qa=e;let f=c/1e3,l=Math.min(f,1/15),m=Math.min(f,.1);To.on&&To.readyAt&&p-To.readyAt>3e3&&!i&&!r&&Ao.tierStep(c,p,Zr?40:20),To.readyAt&&tv.frame(c),Bs=p,vt.on&&(d2+=l,Ka.step(l),_t.step(l),At.step(l),Ie.step(l)),vt.t.value=d2,Gt.update(m),qt.parts.flock.others=qe.state!=="free"||!!mo?.busy,qt.update(m),ja?.update(m),n&&av(),at&&at.busy?at.tick(m):(Nt.on?O2(m):P2(m),rv(),qe.tick(m)),a0.step(),mo?.tick(m),qs?.tick(m,qe.place?qe.state:"free");{let _=ja?.footing;_?na.tread("finch",_[0],_[2],.25,1.1):na.lift("finch")}na.update(ue.position,p/1e3),p-Yc>=500&&(Kg.textContent=`${Math.round(Xc*1e3/(p-Yc))} fps \xB7 wind ${Ka.U.toFixed(1)} m/s`,Xc=0,Yc=p),!Nt.on&&!(at&&at.busy)&&(y0.update(),W2(null)),at&&at.near(ue.position),Lg(),n&&(Xc++,M0(e),t?.busy&&t.after(l),Ce.state==="loading"||Ce.state==="idle"&&Ce.byDoor?(p2.remember(),Hs.submitted()):Hs.clear())}));var Ns=!0,h2=-1,v2=0,u0=0;function av(){Ao.resizeForFrame()&&(ue.aspect=innerWidth/innerHeight,Nt.fov0=B2(ue.aspect),at?.busy||(ue.fov=Nt.fov0),Ks(),qe.refit())}function M0(e=performance.now()){Ao.resizePending&&av(),window.HOUSE_WALK?.cat?.advance(e),u0++,Ua.look(ue);let t=.5*ve.domElement.height*Math.abs(ue.projectionMatrix.elements[5]),n=Xa.update(Math.hypot(ue.position.x-At.cx,ue.position.z-At.cz),t);if(Gs?.update(ue,ve),Xa.main(),U2?.update(ue),de){let a=hn.update(ue),s=performance.now();(Pe.shadowHold&&Pe.shadowEveryFrame!==!0?a||$a.stats.away||Math.abs(n-h2)>.05||s-v2>4e3:Pe.shadowEveryFrame!==!1||(u0&1)===1)&&(Ns=!0,h2=n,v2=s),ve.shadowMap.autoUpdate=!1,ve.shadowMap.needsUpdate=Ns,Ns=!1}pn.update(ue)&&(Ns=!0),Pe.eyeLevel!==!1&&(q2||Qr)?.eye(ue,t,Pe.eyePx),Ps.update(ue),Ga.update(ue),I2.update(ue),Pe.insectSight!==!1?qt.insects.look(ue):qt.insects.show(),Ws?.update(ue,t),Os?.update(ue,t),On&&(On.swell.want=qe.place?.swell&&(qe.state==="seated"||qe.state==="in")?1:0),On&&On.updateCamera(ue,vn.level,at?.busy,at&&je.SEAT),$g(),jg(),Vd(vt.t.value),Us.value=Pe.lodOff?0:1,Pe.mirrorKeep!==void 0&&(E0.value=Pe.mirrorKeep),ml(ue,1,Us.value>=.5,Pe.lodRangeOff),Jr?.update(ue,ve);let o=window.HOUSE_WALK,r=(o?o.byClosedWall:Ce.byDoor)&&Pe.doorView!==!1&&Ce.view,i=Pe.roomView!==!1&&o?.windows;o?.glass?.draw(ue,Pe.glass!==!1);try{let a=Pe.sightLines===!1?null:i0;r&&r.begin(ue,uo,Qo,a),i&&i.begin(ue,o.doors,ve.shadowMap,zt,uo,Qo,Pe.roomInMirror?null:Jt,Pe.roomRanges!==!1,a,Ce.view,Pe.storeys!==!1?o.storeys:null),Pe.turfCut!==!1&&Jr?.cut(R2(ue)),ev?St.render(he,ue,Pe):ve.render(he,ue)}finally{wg(),i&&i.end(),r&&r.end()}}window.RENDER_ONCE=M0;He&&(window.BODIES=Rt);window.STEP=e=>{Nt.on?O2(e):P2(e),rv()};window.HOUSE=Ce;x2();
