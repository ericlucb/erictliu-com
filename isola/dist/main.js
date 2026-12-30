import{a as Yo,b as Gf,c as Uf,d as Vf,e as $f,f as jf,i as Kf,j as c1}from"./chunk-3S4XRAZM.js";import{a as yi,b as rl,c as Xf}from"./chunk-MICWOJGQ.js";import{a as mi}from"./chunk-EPTKEVQR.js";import"./chunk-W7XQOXV5.js";import{a as el,b as Gn,c as df}from"./chunk-W2QW5VA4.js";import{a as ft,b as Un,c as mf,d as pf,e as hf}from"./chunk-FHT5FSEO.js";import{a as Cf}from"./chunk-2XYARAY5.js";import{a as ff,c as uf,d as qf,e as r1,g as l1}from"./chunk-PJJXWOTY.js";import{A as i1,B as Si,D as s1,a as bf,b as Jt,f as Yf,h as Zf,i as Qf,k as Jf,n as e1,o as t1,s as bn,t as Zo,u as wi,v as o1,w as n1,x as a1,y as _i}from"./chunk-OIMKOU3D.js";import{b as N1,c as P1}from"./chunk-AAEIPFEF.js";import{a as ol}from"./chunk-7BJK746O.js";import{e as Hf,f as ot,g as Wf,h as Nf,i as vi,j as Pf,k as Of}from"./chunk-NXZV3RCW.js";import{a as ef,b as tf,c as of,d as nf,e as af,f as rf,g as sf,h as lf,i as cf,j as wa,k as lr,l as Mf,m as kf,n as zf,o as Rf,p as Af,q as Df,r as hi,u as Bf,w as Ff,x as If,y as al}from"./chunk-NLFCHD6L.js";import{A as x1,B as g1,C as cl,D as y1,E as w1,F as b1,G as Ti,J as _1,N as S1,O as E1,P as M1,R as k1,T as Ea,U as W1,V as dl,W as Ai,X as ml,a as it,b as _f,c as Sf,d as wn,e as _a,f as Sa,g as xi,i as gi,j as bi,k as f1,l as u1,m as Ei,n as Mi,o as d1,p as ki,q as Qo,r as il,s as m1,t as sl,u as zi,v as Li,w as p1,x as h1,y as ll,z as v1}from"./chunk-IUBVPOAZ.js";import{a as wo,c as si}from"./chunk-GCIA4PMW.js";import{a as Xo,b as ui}from"./chunk-VEGBX3Z5.js";import{b as z1,d as L1,f as Ri,g as T1,h as R1,i as fl,j as ul,k as A1,l as D1,m as B1,n as H1}from"./chunk-S4TO55OX.js";import{a as xt,b as pi,c as ba,d as nl,e as Lf,f as Tf}from"./chunk-3U6JVE7L.js";import{a as vf,b as xf,c as ya,d as sr,e as gf,f as di,g as yf,h as wf,i as tl,j as bo,k as Et,l as Ef,m as Wo}from"./chunk-7VLKKLJH.js";import{i as fi}from"./chunk-7UBQTNJZ.js";import{b as yn,c as xa,e as Bt,f as ga,g as li,h as ci}from"./chunk-MSYZ473I.js";import{a as Ae}from"./chunk-ML3HZVJS.js";import{$ as H0,$a as ir,$b as J0,Aa as jt,B as $t,Ca as so,D as ha,Da as rr,E as Bo,Ea as we,F as R0,Fa as N0,G as ti,Ga as St,H as Ho,Ha as Qe,I as jo,Ia as We,J as A0,K as D0,Ka as P0,La as vt,Ma as O0,Na as ai,Oa as C0,Pa as Pt,Q as B0,Qa as xo,Ra as F0,Rb as X0,Ta as I0,Tb as Y0,Ua as ri,Va as ii,Wa as qn,Wb as Z0,Xa as q0,Ya as G0,Yb as Q0,Za as go,_ as oi,_a as U0,aa as ho,c as b0,db as yo,e as _0,fa as ni,fb as V0,g as ct,ga as ar,h as S0,i as E0,ia as io,ja as Se,l as M0,oa as Ze,ob as $0,p as k0,pa as Ko,r as z0,ra as Dt,rb as j0,sa as K,ta as Ye,u as L0,ua as vo,v as T0,va as W0,w as ei,wa as Te,wb as K0,y as po,ya as va}from"./chunk-JSTL4IB7.js";import"./chunk-WOT6VMZA.js";var{sin:Ma,cos:cr,abs:K2,PI:O1}=Math,fr={x:1.466,y:2.511,z:-8.026,pitch:.36},pl={x:[3.966,5.366],old:(e,t,n)=>(e>3.92&&e<4.01||e>5.32&&e<5.41)&&t>.64&&t<.87&&n>-8.09&&n<-7.8};function C1(){let e=si({lod:!0}),t=5260085,n=8743241;function o(r,s,p,x,d,c,f,l=0){let u=[];for(let h of[-1,1])for(let S of[-1,1])for(let y of[-1,1]){let g=S*d*.5,v=y*c*.5;u.push(wo(r+h*x*.5,s+g*cr(l)-v*Ma(l),p+v*cr(l)+g*Ma(l)))}function b(h,S,y,g,v){let w=e.point(u[h],f,v),_=e.point(u[S],f,v);e.face(w,_,e.point(u[y],f,v),e.point(u[g],f,v))}b(0,2,4,6,1),b(1,5,3,7,.68),b(0,1,2,3,.61),b(4,6,5,7,.84),b(2,3,6,7,1.23),b(0,4,1,5,.45)}let a=[8685940,8292471,8555900,7898229,8884603];for(let r of ef)for(let s of[-1,1]){let p=r+s*tf,x=sf(p);for(let d=0;d<5;d++){let[c,f]=lf(p,d),l=x+c,u=nf+f-c;o(p+(d-2)*of,l+u*.5,af+.0305,.097,u,.061,a[(d+(s===1?2:0))%5])}for(let d of rf){let c=x+d;o(p,c,-7.901,.5,.079,.039,7633766),o(p,c+.038,-7.926,.5,.009,.009,10921346),o(p-s*.117,c,-7.926,.31,.028,.011,t),e.tube(wo(p-s*.267,c-.038,-7.92),wo(p-s*.267,c+.038,-7.92),.014,.014,t,7);for(let f of[0,.19])e.blob(p-s*f,c,-7.935,.01,.01,.005,10059869,0,4)}}let i=fr.x;for(let r of[-1,1]){let s=i+.643*r;o(s,2.33,-7.837,.063,.394,.081,6902584),o(s,2.449,-8.046,.058,.062,.47,8020550,-fr.pitch),o(s,2.321,-8.036,.064,.063,.428,n,.56)}for(let r=0;r<10;r++){let s=i+(r-4.5)*.165,p=.011*cr(r*1.35)-.016*Ma(r*O1/9);o(s,fr.y+p*.4,fr.z,.163,.044,.598+.016*Ma(r*3),[8744275,9599835,9008734][r%3],-fr.pitch)}o(i,2.373,-8.289,1.683,.079,.054,7757896),o(i,2.417,-8.302,1.695,.019,.058,10127725);for(let r of pl.x){o(r,.706,-7.806,.062,.3,.052,6046258),o(r,.836,-7.964,.056,.04,.3,6703670);let s=7,p=.021,x=[];for(let d=0;d<=s;d++){let c=d/s*O1/2,f=.232,l=.594+f*Ma(c),u=-7.826-.25*(1-cr(c)),b=wo(0,.25*Ma(c),f*cr(c)).normalize(),h=.019+.007*K2(2*d/s-1);x.push([-1,1].map(S=>[-1,1].map(y=>wo(r+y*p,l+S*h*b.y,u+S*h*b.z))))}for(let d=0;d<s;d++){let[c,f]=[x[d],x[d+1]],l=6440757,u=.62+.4*d/s,b=(h,S,y,g,v)=>e.face(e.point(h,l,v),e.point(S,l,v),e.point(y,l,v),e.point(g,l,v));b(c[0][0],c[0][1],f[0][0],f[0][1],1.25-u*.5),b(c[1][1],c[1][0],f[1][1],f[1][0],u),b(c[0][1],c[1][1],f[0][1],f[1][1],.88),b(c[1][0],c[0][0],f[1][0],f[0][0],.88)}}return e.finish("Weathered shutters and rain board")}var X2=`
varying highp vec4 vCloth; varying highp vec4 vSewn; varying vec3 vFold;
float wHash(vec2 p) { p = fract(p * vec2(.1031, .1030)); p += dot(p, p.yx + 33.33); return fract((p.x + p.y) * p.x); }
float wNoise(vec2 p) { vec2 i = floor(p), u = fract(p); u = u * u * (3. - 2. * u); return mix(mix(wHash(i), wHash(i + vec2(1., 0.)), u.x), mix(wHash(i + vec2(0., 1.)), wHash(i + 1.), u.x), u.y); }
float wBand(float v, float at, float half_, float px) { return clamp((half_ - abs(v - at)) / max(px, .0002) + .5, 0., 1.) * min(1., 2. * half_ / max(px, .0002)); }
${uf}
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
`,Y2="-.04, .58",Z2=".85",Q2=".55",J2=".6",F1=".55",ev=1,tv=25*5e-4,ov=`
uniform float uWashNight, uWashGold;

vec3 wHeld() { return wIs(2.) ? vec3(.040, .430, .92) : wIs(3.) ? vec3(.030, .570, .70) : wIs(4.) ? vec3(.025, .545, .50) : wIs(5.) ? vec3(.074, 1.115, 1.08) : wIs(6.) ? vec3(.030, .370, .90) : wIs(7.) ? vec3(.030, .630, .74) : vec3(.055, .285, .90); }
float wWide() { return wIs(2.) ? .47 : wIs(3.) ? .62 : wIs(4.) ? .57 : wIs(5.) ? 1.18 : wIs(6.) ? .40 : wIs(7.) ? .66 : .415; }
vec3 washingLight(vec3 col, vec3 n, vec3 look, vec3 sun, float lit) {
  if (vCloth.w > 1.5) lit = mix(lit, 1., uWashNight);

  float face = vSewn.w > .5 ? 1. : -1.; n = normalize(n);
  if (vCloth.w > 1.5) { vec3 p1 = dFdx(look), p2 = dFdy(look); vec2 c1 = dFdx(vCloth.xy), c2 = dFdy(vCloth.xy); float s_ = sign(c1.x * c2.y - c2.x * c1.y);
    vec3 T = (p1 * c2.y - p2 * c1.y) * s_, B = (p2 * c1.x - p1 * c2.x) * s_; T *= inversesqrt(max(dot(T, T), 1e-20)); B *= inversesqrt(max(dot(B, B), 1e-20));
    n = normalize(n + face * ${1.27*ev} * (vFold.x * T + vFold.y * B)); }
  float f = smoothstep(-.12, .8, dot(n, sun)) * lit; if (vCloth.w < 1.5) return col * (.80 + .28 * f) * mix(.86, 1., smoothstep(0., .85, f));
  vec2 p = vCloth.xy; vec3 along = vec3(.97815, 0., .20791); if (!gl_FrontFacing) n = -n; float px = length(fwidth(p)), dyed = wIs(2.) || wIs(6.) ? 1. : 0., facing = dot(n, sun), side = sign(dot(sun, along));


  float own = vCloth.w; vec3 held = wHeld(); float h = held.z, hem = vSewn.x; vec3 toEye = n; if (dot(toEye, look) > 0.) toEye = -toEye;
  float turn = dot(toEye, along) * side, plane = smoothstep(-.4, .4, turn), fa = dot(toEye, sun);
  float shade = (1. - smoothstep(${Y2}, fa)) * ${Z2}, deep = (1. - smoothstep(-.06, .16, fa)) * smoothstep(-.42, -.12, fa) * ${Q2};

  float stood = vFold.z * face * ${(127*tv).toFixed(4)}, hollow = smoothstep(.0, .45, -stood), crest = smoothstep(.05, .40, stood); shade = max(shade, hollow * ${F1});
  vec3 high = mix(vec3(1.205, 1.160, 1.095), vec3(1.15, 1.14, 1.08), dyed), low = mix(vec3(.605, .630, .880), vec3(.72, .63, .60), dyed), core = mix(vec3(.330, .320, .495), vec3(.50, .40, .42), dyed);

  float moonward = 1. - smoothstep(.0, .055, side > 0. ? wWide() - p.x : p.x); vec3 moon = mix(vec3(1.62, .93, .84), wIs(6.) ? vec3(1.62, 1.00, 1.02) : vec3(1.22, .84, 1.60), dyed) * (1. + .20 * moonward);
  high = mix(high, moon, uWashNight); low = mix(low, moon * vec3(.70, .76, .86), uWashNight); core = mix(core, moon * vec3(.43, .50, .62), uWashNight);
  vec3 c = col * mix(mix(high, low, shade * mix(1., .9, dyed)), core, deep);
  c *= mix(vec3(.80, .84, .96), vec3(1.), lit) * (1. + .07 * crest * ${F1});
  float foot_ = smoothstep(.70, 1., p.y / h); c *= mix(vec3(1.), vec3(.97, 1.02, .90), foot_ * (.35 + .65 * shade) * (1. - dyed));

  float through = mix(smoothstep(.02, .62, -fa), smoothstep(-.10, 1., -fa), ${J2}) * lit * (1. - .45 * (1. - smoothstep(.0175, .0205, hem))) * (wIs(3.) || wIs(6.) || wIs(7.) ? .72 : wIs(2.) || wIs(8.) ? .80 : 1.) * (.50 + .30 * smoothstep(.45, 1., p.y / h) + .16 * smoothstep(.10, .45, abs(n.y)));
  c *= mix(vec3(1.), mix(vec3(1.72, 1.58, 1.34), vec3(1.60, 1.66, 1.12), foot_ * .7) * mix(1., .80, shade) * mix(.80, 1., plane), through * (1. - uWashNight));

  c *= mix(vec3(1.), own < 2.5 ? vec3(.92, .90, 1.10) : dyed > .5 ? vec3(.70, .92, 1.55) : mix(vec3(.76, .80, 1.42), vec3(.80, .875, 1.42), plane), uWashGold);
  return c;
}
`;function I1(e){let t=e.onBeforeCompile,n=e.customProgramCacheKey?.bind(e);return e.onBeforeCompile=(o,a)=>{t?.call(e,o,a),o.uniforms.uWashNight=Bt,o.uniforms.uWashGold=ci,o.vertexShader=`attribute vec4 aCloth, aSewn; attribute vec3 aFold; varying highp vec4 vCloth; varying highp vec4 vSewn; varying vec3 vFold; 
`+o.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vCloth = vec4(aCloth.w < 1.5 ? (modelMatrix * vec4(position, 1.)).xyz : vec3(aCloth.xy * ${1e-4}, length(normal) - 1.), aCloth.w); vSewn = vec4(aSewn.xyz * ${1e-4}, aSewn.w); vFold = aFold;
 if (dot(transformedNormal, transformedNormal) < 1e-8) transformedNormal = vec3(0., 1., 0.);
 if (aCloth.w < 1.5 && vCloth.y < 1.17) { transformed.y -= .12 / length(modelMatrix[1].xyz); vCloth.y -= .12; }`),o.fragmentShader=X2+ov+o.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
 diffuseColor.rgb = washed(vCloth, vSewn);`)},e.customProgramCacheKey=()=>(n?n():"")+"-washing-cut",e}var{sin:Vn,cos:ka,PI:V1,min:$1,max:j1,asin:nv}=Math,hl=V1*2,av=(e,t,n)=>{let o=$1(1,j1(0,(n-e)/(t-e)));return o*o*(3-2*o)},$n={head:.046,crotch:.0066,foot:-.07,r:.0086,nip:.0032},q1=(e,t,n)=>[ft.mid[0]+e*ft.along[0]+(t+ft.off)*ft.across[0],n+Un(e),ft.mid[1]+e*ft.along[1]+(t+ft.off)*ft.across[1]],G1=0,U1=1,rv=2,iv=3;function sv(){let e=fi(),t=$n.r,n=r=>{let s=r?13:6;mf.forEach(([d,c,f],l)=>{e.id=l;let u=1+.05*Vn(l*5.1),b=ka(c),h=Vn(c),S=ka(f),y=Vn(f);e.shift=([w,_,k])=>{let z=w*b-k*h,m=w*h+k*b;return q1(d+z,_*S-m*y,_*y+m*S+Un(d)-Un(d+z))};let g=$n.head*u,v=r?[[g,1e-4],[g-6e-4,.004],[g-.0024,.0073],[g-.0054,.0094],[g-.0086,.0098],[g-.0118,.0088],[g-.0142,.007],[g-.0162,.0064],[g-.0184,.0067],[g-.022,.008],[.019,t],[.015,t],[$n.crotch,t]]:[[g,1e-4],[g-.004,.0088],[g-.01,.0096],[g-.016,.0064],[$n.crotch,t]];e.net(v.length-1,s,(w,_,k,z)=>{let[m,E]=v[z],M=w*hl;e.put([E*ka(M),E*Vn(M),m],w,m,G1)}),r&&e.net(3,s,(w,_,k,z)=>{let m=w*hl,E=t+[2e-4,.001,.001,2e-4][z];e.put([E*ka(m),E*Vn(m),[.0108,.011,.0182,.0184][z]],w,z/3,rv)});for(let w of[-1,1]){let _=r?[0,.1,.3,.55,.78,.92,.975,1]:[0,.5,1],k=(z,m)=>{let E=$n.crotch+($n.foot*u-$n.crotch)*z,M=t*(1-.1*z)*(z>.9?Math.sqrt(j1(.1,1-((z-.9)/.108)**2)):1),T=.004+.003*av(.55,1,z),R=nv($1(.94,.003/M)),D=R+(V1-2*R)*m;return[M*ka(D),w*(T+M*Vn(D)-.003),E]};e.net(_.length-1,r?10:4,(z,m,E,M)=>e.put(k(_[M],z),.5+w*(.05+.4*z),k(_[M],z)[2],G1)),e.net(_.length-1,1,(z,m,E,M)=>e.put(k(_[M],z),z,k(_[M],z)[2],U1)),r&&e.net(1,10,(z,m)=>{let E=k(1,z),M=k(1,.5);e.put(m?[0,(E[1]+M[1])/2,E[2]-8e-4]:E,z,m,U1)})}}),e.shift=d=>d,e.id=20;let p=r?140:40,x=r?9:4;e.net(p,x,(d,c)=>{let f=ft.end*(2*c-1),l=d*hl;e.put(q1(f,ft.r*ka(l),ft.r*Vn(l)),d,f,iv)})};n(!0);let o=e.index.length;n(!1);let a=e.mesh("","",null,"","").geometry,i=a.index.array;return{geometry:a,near:new we(i.slice(0,o),1),far:new we(i.slice(o),1)}}var lv=`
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
`;function K1(e){let{geometry:t,near:n,far:o}=sv(),a=new so({side:ct,fog:!0});t.setIndex(n),t.computeBoundingSphere(),a.name="line-pegs",e(a);let i=a.onBeforeCompile,r=a.customProgramCacheKey.bind(a);a.onBeforeCompile=(p,x)=>{i.call(a,p,x),p.vertexShader=`attribute vec3 made; attribute float own; varying vec4 vPeg; varying vec3 vPegAt;
`+p.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vPeg = vec4(made, own); vPegAt = position;`),p.fragmentShader=`varying vec4 vPeg; varying vec3 vPegAt;
`+lv+p.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
 diffuseColor.rgb = linePegs(vPegAt, vPeg);`)},a.customProgramCacheKey=()=>r()+"|line-pegs";let s=new We(t,a);return s.name="The line and its pegs",s.castShadow=!0,s.receiveShadow=!1,s.userData.keepPainted=!0,s.userData.lod={near:n,far:o,on:"near"},s}var Di=.5,_n=8;function cv(e,t,n){let[o,a,i]=t,r=Array.from({length:Math.ceil((n-a)/Di)},()=>[]);for(let c=0;c<e.count;c++){let f=e.getY(c);if(f<=a||f>=n)continue;let l=e.getX(c),u=e.getZ(c);Math.hypot(l-o,u-i)<4&&r[Math.floor((f-a)/Di)]?.push(l,u)}let s=[],p=o,x=i,d=1;return r.forEach((c,f)=>{for(let l=0;l<4;l++){let u=[];for(let S=0;S<c.length;S+=2)Math.hypot(c[S]-p,c[S+1]-x)<d*1.45+.08&&u.push(c[S],c[S+1]);if(u.length<16)return;let b=S=>{let y=u.filter((g,v)=>v%2===S).sort((g,v)=>g-v);return(y[Math.floor(y.length*.03)]+y[Math.floor(y.length*.97)])/2};p=b(0),x=b(1);let h=[];for(let S=0;S<u.length;S+=2)h.push(Math.hypot(u[S]-p,u[S+1]-x));d=h.sort((S,y)=>S-y)[h.length>>1]}s.push([p,a+(f+.5)*Di,x,d])}),s}function X1(e,t,n){let o=cv(e,t,n);if(o.length<4)return null;let[a,i]=[o[0],o[o.length-1]];o.unshift([a[0],a[1]-1,a[2],a[3]*1.15]),o.push([i[0],i[1]+Di,i[2],i[3]*.8]);let r=[],s=[];return o.forEach(([p,x,d,c],f)=>{for(let l=0;l<_n;l++){let u=l/_n*Math.PI*2;if(r.push(p+c*Math.cos(u),x,d+c*Math.sin(u)),!f)continue;let b=(f-1)*_n+l,h=(f-1)*_n+(l+1)%_n;s.push(b,b+_n,h,h,b+_n,h+_n)}}),fv("Trunk shade",r,s)}function Y1(e){let t=new Qe,{geometry:n}=e;t.setAttribute("position",n.attributes.position),t.setIndex(e.userData.lod.sun||e.userData.lod.far),t.boundingSphere=n.boundingSphere;let o=Z1("Laundry shade",t);return o.userData.shadowDynamic=o.userData.dynamic=!0,o}function fv(e,t,n){let o=new Qe;o.setAttribute("position",new St(t,3)),o.setIndex(n);let a=Z1(e,o);return a.userData.shadowStatic=!0,a}function Z1(e,t){let n=new We(t,new so({colorWrite:!1,depthWrite:!1,side:ct}));return n.name=e,n.castShadow=!0,n.layers.set(vf),n}function Q1(e){return e.max.z-e.min.z>3?-1:e.max.z-e.min.z>e.max.x-e.min.x?3:e.max.y+e.min.y>4.9?1:e.min.z<-3.52?2:0}var J1=`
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
`;var eu=`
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
`,jn=16,Ot={rect:{value:Array.from({length:jn},()=>new Ze(0,0,-1,-1))},no:{value:new Float32Array(jn)},span:{value:Array.from({length:4},()=>new Se(0,0))},kind:{value:new Float32Array(jn)},n:0},ur=[];function tu(e,t=!1,n=-3.52,o=1.47){if(Ot.n>=jn)return;let a=e.max.x-e.min.x,i=e.max.z-e.min.z,r={rect:null,wall:0,kind:t?1:0,no:Ot.n++};i<a?(r.rect=[e.min.x,e.min.y,e.max.x,e.max.y],r.wall=e.min.z>n?0:1):(r.rect=[-e.max.z,e.min.y,-e.min.z,e.max.y],r.wall=e.min.x<o?2:3),ur.push(r),ur.sort((s,p)=>s.wall-p.wall||s.no-p.no),ur.forEach((s,p)=>{Ot.rect.value[p].fromArray(s.rect),Ot.kind.value[p]=s.kind,Ot.no.value[p]=s.no}),Ot.span.value.forEach((s,p)=>s.set(ur.filter(x=>x.wall<p).length,ur.filter(x=>x.wall<=p).length))}var ou=`uniform vec4 uHwOpen[${jn}]; uniform vec2 uHwOpenSpan[4]; uniform float uHwOpenNo[${jn}], uHwOpenKind[${jn}];
`,nu=`{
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
}`,au=`{

  float tile=1.-smoothstep(.25,.80,length(fwidth(vec2((u+5.246)/.2685,vRoofLocal.y/.377))));
  #ifdef USE_MAP
  vec3 baseTile=sampledDiffuseColor.rgb*diffuse;
  washed_=mix(vec3(1.),softPic(map,vMapUv,5.).rgb*diffuse/max(baseTile,vec3(.018)),1.-.25*tile); outgoingLight*=washed_;
  #endif
}`,ru=`{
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
}`,iu=`{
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
}`;var dr={sun:{value:null},live:{value:0}},uv="vec3(.765,0.,.644)",za=lr.front,su=.744,ut=e=>{let t=String(+e.toFixed(4)),n=/\./.test(t)?t:t+".";return e<0?`(${n})`:n},lu={day:[-.86,-1.42],low:[1.15,-.52]},_o={rafter:-6.91+(bo[0].x[0]+bo[0].x[1])/2,bay:.558,half:.043,under:4.218,out:.25,tiles:4.4,lip:.255},vl=`

float thrown(vec2 p, vec4 r, float a, float b, vec2 lean){
  if(a>=b) return -1.;
  vec2 u=(p-r.xy)/lean, v=(p-r.zw)/lean, lo=min(u,v), hi=max(u,v); return (min(min(hi.x,hi.y),b)-max(max(lo.x,lo.y),a))*min(abs(lean.x),abs(lean.y)); }

float leafShade(vec2 p, float size, vec2 heart, vec2 r){ vec2 q=p/size, c=floor(q); float in_=-1.;
  for(int j=-1;j<=1;j++) for(int i=-1;i<=1;i++){ vec2 o=c+vec2(float(i),float(j)); float a=hwHash(o+3.7), b=hwHash(o+19.1); vec2 e=((o+.5)*size-heart)/r; if(b>1.45*(1.-dot(e,e))) continue;
    vec2 d=q-o-.5-.7*(vec2(hwHash(o+41.),hwHash(o+67.))-.5); float w=a*6.283, s=sin(w), k=cos(w); d=vec2(d.x*k+d.y*s,d.y*k-d.x*s)/mix(.75,1.15,b); float half_=.34*(1.-d.x*d.x/.52)*(1.+.35*d.x); in_=max(in_,min(half_-abs(d.y),.72-abs(d.x))); }
  return in_*size; }

float lampShade(vec2 p, vec2 lean, float soft){
  vec2 top=vec2(${ut(za.x)},${ut(za.y+.457)}), tip=top+lean*${ut(za.z-su)}, q=p-vec2(${ut(za.x)},${ut(za.y)})-lean*${ut(za.z-su)}; if(max(abs(q.x-.10*sign(top.x-tip.x)),abs(q.y-.37))>.47) return 0.;
  float x=abs(q.x), y=q.y, w=y<.0?mix(.028,.087,smoothstep(-.052,-.004,y)):y<.237?.074+.123*y:y<.317?mix(.134,.043,pow((y-.237)/.080,.62)):y<.340?.030:mix(.054,.007,clamp((y-.340)/.034,0.,1.));
  float in_=min(w-x,min(y+.052,.376-y)), bars=min(min(w-.012-x,abs(x-.5*w)-.0045),min(min(y-.006,.226-y),abs(y-.165)-.0045));
  float s=smoothstep(-soft,soft,in_)*(1.-.2*smoothstep(-soft,soft,bars)*step(.0,y)*step(y,.237));
  vec2 d=tip-top; float rod=min(length(p-top-d*clamp(dot(p-top,d)/dot(d,d),0.,1.))-.0085,max(abs(p.x-tip.x)-.0050,max(p.y-tip.y,tip.y-.090-p.y))); return max(s,smoothstep(soft,-soft,rod)); }

float castShade(vec2 p, float z, float px, float low){
  vec2 lean=mix(vec2(${lu.day.map(ut)}),vec2(${lu.low.map(ut)}),low); float down=-lean.y;

  p+=.009*(vec2(hwNoise(p*vec2(2.1,3.3)+3.),hwNoise(p*vec2(3.7,1.9)+17.))-.5)+.004*(vec2(hwNoise(p*vec2(13.,11.)+5.),hwNoise(p*vec2(9.,17.)+31.))-.5);
  p+=lean*z; float past=z+.004+.026*smoothstep(.0,.02,z);
  float in_=past>${ut(_o.lip)}?-1.:p.y-(${ut(_o.tiles)}-${ut(_o.lip)}*down)+.020*abs(sin((p.x-lean.x*${ut(_o.lip)})*14.6));
  float t=(${ut(_o.under)}-p.y)/down; if(t>past&&t<${ut(_o.out)}+.02){ float x=(p.x-lean.x*t-${ut(_o.rafter)})/${ut(_o.bay)}; in_=max(in_,min(${ut(_o.half)}-abs(fract(x+.5)-.5)*${ut(_o.bay)},(${ut(_o.out)}-t)*down)); }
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
`;function La(e,t=.744,n="1.",o="vCastAt"){let a=e.onBeforeCompile,i=e.customProgramCacheKey.bind(e);return e.onBeforeCompile=(r,s)=>{a.call(e,r,s),Object.assign(r.uniforms,{uCastSun:dr.sun,uCastLive:dr.live,uCastLow:yn,uCastNone:Bt,...r.uniforms.uHwOpen?{}:{uHwOpen:Ot.rect,uHwOpenSpan:Ot.span,uHwOpenKind:Ot.kind}}),r.vertexShader=`varying vec3 vCastAt;
`+r.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vCastAt=position;`),r.fragmentShader=`varying vec3 vCastAt; uniform vec3 uCastSun; uniform float uCastLive, uCastLow, uCastNone; uniform vec4 uHwOpen[16]; uniform vec2 uHwOpenSpan[4]; uniform float uHwOpenKind[16];
`+(/float hwNoise/.test(r.fragmentShader)?"":Jo)+vl+r.fragmentShader.replace("#include <opaque_fragment>",`
      { vec3 way_=normalize(cross(dFdx(vCastAt),dFdy(vCastAt))); if(vCastAt.z>${ut(t)}-.30&&abs(way_.z)>.35){ float px_=max(length(dFdx(vCastAt)),length(dFdy(vCastAt))), sun_=smoothstep(.10,.62,dot(${uv},normalize(mix(vec3(.840,.242,.485),uCastSun,uCastLive))))*(1.-uCastNone)*${n};
        if(sun_>.02) outgoingLight*=castTone(castShade(${o}.xy,${o}.z-${ut(t)},px_,uCastLow)*sun_,${o}.y); } }
      #include <opaque_fragment>`)},e.customProgramCacheKey=()=>i()+"-cast",e}var zt=`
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
`;var En={tile:{value:null},on:{value:0},dusk:Bt,hour:ga,day:li},dv=`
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
`;async function fu(e,t){let n=sr(e,dv,t,"bark");await e.compileAsync(n.scene,n.camera),En.tile.value=n.paint(!0,t<1024?2:8).texture,En.on.value=1}var Ta={behind:[.3,.42],wide:[.66,.36],from:[1.25,1.75],to:[2.2,2.7]},Ra=e=>e.toFixed(2),uu=`
float trunkShade(vec3 p, vec3 sun) {
  float level = max(length(sun.xz), .05); vec2 s = sun.xz / level, b = p.xz - vec2(29.507, -3.097);
  float behind = -dot(b, s), meets = p.y + behind * sun.y / level, wide = mix(${Ra(Ta.wide[0])}, ${Ra(Ta.wide[1])}, smoothstep(${Ra(Ta.from[0])}, ${Ra(Ta.from[1])}, meets));
  return smoothstep(${Ta.behind.map(Ra)}, behind) * (1. - smoothstep(wide - .08, wide, abs(dot(b, vec2(-s.y, s.x))))) * (1. - smoothstep(${Ta.to.map(Ra)}, meets)) * smoothstep(.96, .985, dot(s, vec2(.866, .500)));
}
`,du=`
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
`,xl={side:[-.921,.391],dusk:{dark:[.125,.078,.076],middle:[.36,.212,.186],lit:[.8,.4,.37],grass:[.085,.12,.06],edge:[.392,.162,.195],quiet:[.275,.117,.162]},night:{dark:[.072,.052,.06],middle:[.16,.118,.118],lit:[.66,.5,.57],grass:[.04,.075,.04],edge:[.205,.314,.418],quiet:[.125,.2,.28]}},cu={far:[.4,.34,.42],near:[.66,.5,.57]},No=e=>e.toFixed(3),en=e=>`vec3(${e.map(t=>t.toFixed(3))})`,Aa=e=>`mix(${en(xl.dusk[e])}, ${en(xl.night[e])}, night)`,Da={toward:2.92,half:.8,near:3.22},mu=`
uniform float uBarkHour; vec3 barkEdge = vec3(0.); float barkShine = 0.;
vec4 moonHash(vec2 p) { return fract(sin(vec4(dot(p, vec2(127.1, 311.7)), dot(p, vec2(269.5, 183.3)), dot(p, vec2(419.2, 371.9)), dot(p, vec2(77.3, 157.1)))) * 43758.5453); }
float moonSway(vec2 p, vec2 n, float seed) { vec2 i = floor(p), f = fract(p); f = f * f * f * (f * (f * 6. - 15.) + 10.); return mix(mix(moonHash(mod(i, n) + seed).x, moonHash(mod(i + vec2(1., 0.), n) + seed).x, f.x), mix(moonHash(mod(i + vec2(0., 1.), n) + seed).x, moonHash(mod(i + 1., n) + seed).x, f.x), f.y) - .5; }
vec2 moonStrokes(float r, float one) {
  vec2 w = barkAt + vec2(.115, 0.) * moonSway(barkAt * vec2(2., 3.), vec2(2., 3.), 301.) + vec2(.052, .012) * moonSway(barkAt * vec2(5., 8.), vec2(5., 8.), 307.), n = vec2(7., 3.), q = w * n, c = floor(vec2(q.x - .5, q.y)), got = vec2(0.);
  for (int j = -1; j <= 1; j++) for (int i = 0; i <= 1; i++) {
    vec2 o = c + vec2(float(i), float(j)); vec4 h = moonHash(mod(o, n) + 341.); vec2 at_ = o + .5 + (h.xy - .5) * vec2(.72, .95), to = q - at_;
    float there = mod(3.14159 * (at_.x / 7. - .0245 * at_.y), 6.28318); if (abs(there - ${No(Da.toward)}) > ${No(Da.half)} || abs(to.y) > .643 || abs(to.x) > .30) continue;
    vec4 k = moonHash(mod(o, vec2(14., 97.)) + 577.); if (k.z > .92) continue;
    float a = to.y * .7 / mix(.20, .45, k.x), across = abs(to.x * .4488 * r + .012 * sin(to.y * 4. + 6. * k.y)), wide = mix(.006, .015, k.w) * max(0., 1. - a * a), on_ = clamp((wide - across) / one + .5, 0., 1.) * min(1., 2. * wide / one);
    if (on_ > got.x) got = vec2(on_, smoothstep(${No(Da.near)}, ${No(Da.near+.06)}, there)); }
  return got;
}
vec4 barkEve(vec3 p, vec3 px, vec3 py, vec3 n, vec3 look, vec3 key, vec3 q, vec4 stroke, float own) {
  float night = smoothstep(.31, .42, uBarkHour) * (1. - smoothstep(.66, .74, uBarkHour)), one = length(abs(px) + abs(py)), w = clamp(9. * one, .012, .20);
  vec2 R, k = normalize(key.xz), side = vec2(${xl.side.map(No)}); float r, out_; vec4 s = barkTile(p, px, py, n, own, R, r, out_); s = mix(vec4(.5, .5, 0., 0.), s, uBarkOn);
  vec2 round_ = own > .5 ? normalize(n.xz + 1e-4) : normalize(mix(R, n.xz, .42)); vec3 t = q + vec3(.10, 0., .06) * q.y;
  float long_ = mossNoise(t * vec3(8.5, .62, 8.5) + 5.), pull = mossNoise(t * vec3(11., .50, 11.) + 23.), torn = .20 * (s.r - .5) + .16 * (s.g - .5);
  float lie = dot(round_, side) + .60 * (long_ - .5) + .36 * (s.r - .5) + .18 * (s.g - .5), dark = 1. - smoothstep(.46 - w, .46 + w, lie);

  float sunk = (1. - own) * max(1. - smoothstep(1.28, 1.78, p.y + .22 * (long_ - .5)), .9 * smoothstep(.80, 1.45, r));
  float laid_ = night < 1. ? mossNoise(t * vec3(25., 1.0, 25.) + 53.) + .22 * (s.g - .5) + .34 * (s.r - .5) : 0., need = mix(.84, .53, smoothstep(.42, 1.06, lie)) + .06 - .10 * smoothstep(1.9, 2.8, p.y) + .30 * sunk, lit = (1. - night) * (1. - dark) * smoothstep(need - .5 * w, need + .5 * w, laid_) * (1. - smoothstep(.1, .4, s.b));
  vec3 c = mix(${Aa("middle")} * mix(.72, 1.22, smoothstep(.44 - w, .44 + w, s.r)), ${Aa("dark")}, dark);

  float up = smoothstep(.60 - w, .60 + w, pull + torn), down = 1. - smoothstep(.40 - w, .40 + w, pull + torn);
  c *= 1. + (.22 + .24 * dark) * up - .30 * down + (.16 + .50 * dark) * (s.r - .5) + .26 * (s.g - .5); c = mix(c, ${Aa("lit")} * (1. + .22 * (s.g - .5)), lit);
  if (night > 0. && own < .5 && out_ < 1. && dot(R, vec2(${No(Math.cos(Da.toward))}, ${No(Math.sin(Da.toward))})) > .42) { vec2 m = moonStrokes(r, one); c = mix(c, mix(${en(cu.far)}, ${en(cu.near)}, m.y) * (1. + .16 * (s.g - .5)), m.x * night * (1. - out_) * (1. - .75 * smoothstep(.3, .7, s.b)) * uBarkOn); }

  float some = smoothstep(.44, .56, mossNoise(q * vec3(3.3, .75, 3.3) + 41.)), ends = 1. - smoothstep(.36, .44, pull);
  c *= 1. - .70 * s.b * max(ends, mix(.42, some, dark));

  float turn_ = .21 * (1. - night), over = abs(dot(n, look)); vec2 across = normalize(vec2(-look.z, look.x) + 1e-4), at_ = vec2(k.x - turn_ * k.y, k.y + turn_ * k.x); float hand = dot(across, at_), way = smoothstep(.04, .20, abs(hand)) * mix(smoothstep(.50, .74, dot(R, across) * sign(hand)), smoothstep(-.1, .2, dot(n.xz, at_)), out_);
  float in_ = max(mix(.22, .11, out_) * (1. - sqrt(max(0., 1. - over * over))), mix(.20, .40, out_) * over * one / max(fwidth(over), 1e-5)), dab = mossNoise(vec3(q.x * 1.5, q.y * 4.2, q.z * 1.5) + 77.) + .30 * (s.g - .5) + .22 * (s.r - .5);
  float wide = mix(.060, .030, out_) * smoothstep(.32, .54, dab) * way, e = smoothstep(.002, .008, wide) * (1. - smoothstep(wide - .7 * one - .002, wide + .7 * one + .002, in_)) * (1. - smoothstep(.15, .45, s.b));
  c = mix(c, ${Aa("grass")} * (.75 + .5 * s.g), sunk * mix(.50, .72, night)); e *= 1. - night;
  barkEdge = mix(${Aa("quiet")}, ${Aa("edge")}, smoothstep(1.70, 2.05, p.y));
  return vec4(c, e);
}
`,Sn={from:[.055,.114],to:[.88,.93],side:[-.866,.5],dark:[.17,.098,.14],middle:[.265,.125,.078],gold:[.415,.285,.165],green:[.15,.165,.03]},pu=`
float barkLowSun() { return smoothstep(${Sn.from.map(No)}, uBarkHour) * (1. - smoothstep(${Sn.to.map(No)}, uBarkHour)); }
vec3 barkLow(vec3 p, vec3 px, vec3 py, vec3 n, vec3 q, float seen, float own) {
  vec2 R; float r, out_, a_, one = length(abs(px) + abs(py)), w = clamp(9. * one, .012, .20); vec4 s = mix(vec4(.5, .5, 0., 0.), barkTile(p, px, py, n, own, R, r, out_), uBarkOn);
  vec2 round_ = own > .5 ? normalize(n.xz + 1e-4) : normalize(mix(R, n.xz, .42)); vec3 t = q + vec3(.10, 0., .06) * q.y;
  float long_ = mossNoise(t * vec3(8.5, .62, 8.5) + 5.), pull = mossNoise(t * vec3(11., .50, 11.) + 23.), torn = .20 * (s.r - .5) + .16 * (s.g - .5);
  float lie = dot(round_, vec2(${Sn.side.map(No)})) + .80 * (long_ - .5) + .36 * (s.r - .5) + .18 * (s.g - .5) - 1.4 * (1. - smoothstep(.25, .70, seen)), dark = 1. - smoothstep(.42 - w, .42 + w, lie), lit = smoothstep(.80 - w, .80 + w, lie);
  vec3 c = mix(mix(${en(Sn.middle)}, ${en(Sn.gold)}, lit), ${en(Sn.dark)}, dark);
  float up = smoothstep(.60 - w, .60 + w, pull + torn), down = 1. - smoothstep(.40 - w, .40 + w, pull + torn);
  c *= 1. + (.26 + .22 * dark) * up - (.28 + .10 * dark) * down + (.44 + .36 * dark) * (s.r - .5) + (.24 + .12 * dark) * (s.g - .5);
  float ridge = abs(mossNoise(t * vec3(13., .55, 13.) + 61.) + .10 * (s.g - .5) - .5), wide = .034 * smoothstep(.28, .62, 1. - long_ + .5 * (s.r - .5)), v = clamp(5. * one, .006, .10);
  c *= 1. - .52 * (1. - smoothstep(wide - v, wide + v, ridge)) * smoothstep(.0, .02, wide);
  float some = smoothstep(.50, .60, mossNoise(q * vec3(4., 1.1, 4.) + 41.)), knot = s.b * max(some, .75 * dark), lip = 0.; vec2 b_;
  if (some * s.a > .04 && s.b < .9 && dark < .9) lip = uBarkOn * some * max(0., barkTile(p + vec3(0., .020, 0.), px, py, n, own, b_, a_, a_).b - s.b);
  c *= 1. - .68 * knot; c = mix(c, c * 1.5 + ${en(Sn.gold.map(e=>e*.12))}, lip * (1. - .5 * dark));
  return mix(c, ${en(Sn.green)} * (.45 + .75 * lit + .3 * (s.r - .5)), .55 * (1. - own) * (1. - smoothstep(1.30, 1.64, p.y + .16 * (s.r - .5))));
}
`;var mr={tile:{value:null},on:{value:0}},mv=`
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
`,pv=`
vec4 at(ivec2 p) { ivec2 n = textureSize(uFrom, 0); return texelFetch(uFrom, (p + n) % n, 0); }
float up(ivec2 p) { vec4 a = at(p); return (a.r + a.g / 255.) * 5.; }
vec4 paint(vec2 uv) {
  ivec2 p = ivec2(gl_FragCoord.xy), i = ivec2(2, 0); float m = 4. * 3. / float(textureSize(uFrom, 0).x); vec4 a = at(p);
  return vec4(clamp(.5 + .5 * .008 * vec2(up(p + i) - up(p - i), up(p + i.yx) - up(p - i.yx)) / m, 0., 1.), a.b, a.a);
}
`;async function hu(e,t){let n=sr(e,mv,t,"coat-height");await e.compileAsync(n.scene,n.camera);let o=n.paint(!1),a=sr(e,pv,t,"trowel",o.texture);await e.compileAsync(a.scene,a.camera),mr.tile.value=a.paint().texture,o.dispose(),mr.on.value=1}function vu(e,t,n=0){let o=new Int32Array(t*t),a=o.length,i=0,r=0,s=0;for(;s<a;){for(;r<24;)i|=(e[n++]|0)<<24-r,r+=8;let p=i>>>28,x=s+16<a?s+16:a;for(i<<=4,r-=4;s<x;s++){let d=0,c;for(;r<24;)i|=(e[n++]|0)<<24-r,r+=8;for(;(c=Math.clz32(~i))>=r;)for(d+=r,i=r=0;r<24;)i|=(e[n++]|0)<<24-r,r+=8;for(d+=c,i=i<<c<<1,r-=c+1;r<24;)i|=(e[n++]|0)<<24-r,r+=8;let f=p?d<<p|i>>>32-p:d;i<<=p,r-=p;let l=s%t;o[s]=(f&1?-(f+1>>1):f>>1)+(s<t?l?o[s-1]:0:l?o[s-1]+o[s-t]-o[s-t-1]:o[s-t])}}return o}function xu(e){let t=new DataView(e).getUint32(0,!0),n=JSON.parse(new TextDecoder().decode(new Uint8Array(e,4,t)).trimEnd()),o=new Uint8Array(e,4+t),a=vu(o,n.island.N),i=vu(o,n.ground.N,n.island.bytes),r=({N:s,x0:p,z0:x,cw:d,ch:c},f)=>{let l=new Float32Array(a.length);for(let u=0;u<l.length;u++)l[u]=(a[u]+(f?f[u]:0))/n.scale;return{N:s,x0:p,z0:x,cw:d,ch:c,h:l}};return{island:r(n.island),ground:r(n.ground,i),profile:n.profile}}function gu(e){let t=e?.polygon;if(!Array.isArray(t)||t.length<3||t.length>32||!t.every(n=>Array.isArray(n)&&n.length===2&&n.every(Number.isFinite))||!Array.isArray(e.center)||e.center.length!==2||!e.center.every(Number.isFinite))throw new Error("Invalid boat waterline");if(!hv(e.center,t)||t.some(n=>Math.hypot(n[0]-e.center[0],n[1]-e.center[1])>2))throw new Error("Boat waterline exceeds shader bounds or has invalid winding");return e}function hv(e,t){return t.every((n,o)=>{let a=t[(o+1)%t.length];return(a[0]-n[0])*(e[1]-n[1])-(a[1]-n[1])*(e[0]-n[0])>=-1e-7})}var yu=`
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
`;var bu=e=>e.extensions.has("WEBGL_compressed_texture_etc")&&!e.extensions.has("EXT_texture_compression_bptc");function wu(e){let t=new Uint8Array(e),n=new DataView(e),o=L=>n.getUint32(L,!0),a=o(48),i=o(64);if(o(12)||o(44)!==1||t[a+12]!==163||n.getUint16(a+10,!0)!==40||o(32)>1||o(36)!==1)throw new Error("not an opaque ETC1S picture");let r=o(20),s=o(24),p=o(40),x=0,d=0,c=0,f=0,l=(L,N)=>{x=L,d=L+N,c=f=0},u=L=>{for(;f<L;)c|=(x<d?t[x++]:0)<<f,f+=8;let N=c&(1<<L)-1;return c>>>=L,f-=L,N},b=L=>{for(;f<16;)c|=(x<d?t[x++]:0)<<f,f+=8;let N=L.of[c&L.mask],W=N>>>16;return c>>>=W,f-=W,N&65535},h=L=>{let N=0,W=0,B;do B=u(L+1),N|=(B&(1<<L)-1)<<W,W+=L;while(B>>L);return N},S=L=>{let N=Math.max(1,...L),W=new Uint32Array(1<<N),B=new Uint32Array(18),C=new Uint32Array(18);for(let I of L)I&&B[I]++;for(let I=1;I<17;I++)C[I+1]=C[I]+B[I]<<1;return L.forEach((I,A)=>{if(!I)return;let H=C[I]++,F=0;for(let P=0;P<I;P++)F=F<<1|H&1,H>>=1;for(;F<W.length;F+=1<<I)W[F]=I<<16|A}),{of:W,mask:W.length-1}},y=()=>{let L=u(14);if(!L)return null;let N=new Array(21).fill(0),W=[17,18,19,20,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15,16],B=u(5);for(let A=0;A<B;A++)N[W[A]]=u(3);let C=S(N),I=new Array(L).fill(0);for(let A=0;A<L;){let H=b(C);if(H<17)I[A++]=H;else if(H===17)A+=u(3)+3;else if(H===18)A+=u(7)+11;else{let F=H===19?u(2)+3:u(7)+7,P=I[A-1];for(;F-- >0;)I[A++]=P}}return S(I)},g=n.getUint16(i,!0),v=n.getUint16(i+2,!0),w=[o(i+4),o(i+8),o(i+12)],_=i+20+20*p,k=new Uint32Array(g),z=new Uint32Array(v);l(_,w[0]);{let L=[y(),y(),y()],N=y(),W=u(1),B=[16,16,16],C=0;for(let I=0;I<g;I++){C=C+b(N)&7;for(let A=0;A<(W?1:3);A++)B[A]=B[A]+b(L[B[A]<=9?0:B[A]<=21?1:2])&31;W&&(B[1]=B[2]=B[0]),k[I]=(B[0]<<3|B[1]<<11|B[2]<<19|(C<<5|C<<2|3)<<24)>>>0}}l(_+w[0],w[1]);{if(u(2))throw new Error("a shared palette");let L=u(1),N=L?null:y(),W=[0,0,0,0],B=[3,2,0,1];for(let C=0;C<v;C++){let I=0;for(let A=0;A<4;A++){let H=W[A]=L||!C?u(8):b(N)^W[A];for(let F=0;F<4;F++){let P=B[H>>2*F&3],G=4*F+A,U=G&7,$=G>>3;I|=(P&1)<<8*(3-$)+U|P>>1<<8*(1-$)+U}}z[C]=I>>>0}}l(_+w[0]+w[1],w[2]);let m=y(),E=y(),M=y(),T=y(),R=u(13),D=[];for(let L=0;L<p;L++){let N=Math.max(1,r>>L),W=Math.max(1,s>>L),B=N+3>>2,C=W+3>>2,I=new Uint32Array(2*B*C),A=new Uint32Array(R),H=i+20+20*L,F=R>>1,P=0,G=0,U=0,$=0,ae=0,Z=new Uint16Array(B),J=new Uint8Array(B+1);l(o(80+24*L)+o(H+4),o(H+8));for(let re=0,te=0;re<C;re++){let ne=0;for(let ve=0;ve<B;ve++){ve&1||(re&1?G=J[ve]:($?($--,G=U):(G=b(m),G===256?($=h(4)+2,G=U):U=G),J[ve]=G>>4));let X=G&3,Y=Z[ve];G>>=2,X===1?ae=Y:X===2?ae=ne:X===3&&(ae+=b(E),ae>=g&&(ae-=g)),ne=Y,Z[ve]=ae;let ee;if(P)P--,ee=v;else if(ee=b(M),ee===v+R){let Q=b(T);P=(Q===63?h(7):Q)+2,ee=v}if(ee>=v){let Q=ee-v;ee=A[Q],Q&&(A[Q]=A[Q>>1],A[Q>>1]=ee)}else A[F++]=ee,F===R&&(F=R>>1);I[te++]=k[ae],I[te++]=z[ee]}}D.push({data:new Uint8Array(I.buffer),width:N,height:W})}return{width:r,height:s,levels:D,srgb:t[a+13]===1&&t[a+14]===2}}var Bi=class{#e=null;#t="";#o=[];#n=typeof Worker>"u";#a(t){return this.#n?new Promise(n=>n(wu(t))):(this.#e||(this.#t=URL.createObjectURL(new Blob([`const etcOf=${wu.toString()};onmessage=({data})=>{try{const p=etcOf(data);postMessage(p,p.levels.map((l)=>l.data.buffer))}catch(e){postMessage({wrong:e.message})}}`],{type:"text/javascript"})),this.#e=new Worker(this.#t),this.#e.onmessage=({data:n})=>{let[o,a]=this.#o.shift();n.wrong?a(new Error(n.wrong)):o(n)},this.#e.onerror=n=>{for(let[,o]of this.#o.splice(0))o(new Error(n.message||"the pictures' worker stopped"))}),new Promise((n,o)=>{this.#o.push([n,o]),this.#e.postMessage(t,[t])}))}async _createTexture(t){let{width:n,height:o,levels:a,srgb:i}=await this.#a(t),r=new $0(a,n,o,B0,Bo);return r.minFilter=a.length>1?ha:$t,r.magFilter=$t,r.generateMipmaps=!1,r.needsUpdate=!0,r.colorSpace=i?ho:H0,r}load(t,n,o,a){fetch(t).then(i=>{if(!i.ok)throw new Error(t+" "+i.status);return i.arrayBuffer()}).then(i=>this._createTexture(i)).then(i=>n?.(i)).catch(i=>a?.(i))}dispose(){this.#e?.terminate(),this.#t&&URL.revokeObjectURL(this.#t),this.#e=null,this.#t="";for(let[,t]of this.#o.splice(0))t(new Error("let go"))}};var{sin:pr,cos:vr,PI:hr,min:Kn,max:Xn,hypot:vv,abs:Eu}=Math,gl=2*hr,xv=(e,t,n)=>e+(t-e)*n,gv=.4,yv=.02,wv=1.15,bv=new Te;var tn=7,_u=[.9,1.02,1.08,1.04,.92,.66],_v=.088,Su={full:[0,3,1,4,0,2,5,tn,tn],light:[0,3,1,4,2,tn,tn]},Sv=[[0,.045],[.25,.25],[.5,.435],[.75,.58],[.91,.64],[.985,.61],[.99,.52],[.955,.4],[.915,.27],[.87,.135],[.815,.02],[.755,-.045],[.5,-.05],[.25,-.035],[0,-.03]],Ev=[[0,.02],[.25,.065],[.5,.065],[.67,.02],[.755,-.09],[.768,-.23],[.725,-.375],[.635,-.5],[.505,-.59],[.355,-.62],[.215,-.575],[.105,-.45],[.045,-.29],[0,-.11]],Mv=(e,t)=>{let n=e.length-1,o=Kn(n-1e-6,Xn(0,t*n)),a=Math.floor(o),i=o-a,r=s=>e[Xn(0,Kn(n,s))];return[0,1].map(s=>{let p=r(a-1)[s],x=r(a)[s],d=r(a+1)[s],c=r(a+2)[s];return .5*(2*x+(d-p)*i+(2*p-5*x+4*d-c)*i*i+(3*x-p-3*d+c)*i*i*i)})};function kv(e,t,n){let o=Mv(t?Ev:Sv,n),a=(s,p)=>Xn(0,1-Eu(n-s)/p),i=Xn(0,Kn(1,(o[0]-.35)/.3)),r=1;return e===1&&(r+=t?.13*a(.5,.09):.1*a(.34,.07)-.05*a(.46,.12)),e>=2&&e<=4&&(r+=i*(t?.022*vr(n*gl*11)+(e===2?0:.1*a(.5,.06)):.016*vr(n*gl*14)+.055*a(.41,.05)-.045*a(.56,.1))),e===5&&(r-=t?.05:.03*a(.4,.2)),[o[0]*r,o[1]*r]}function zv(e){let t={pos:[],nor:[],part:[],ink:[],index:[]},n={pos:[],nor:[],part:[],ink:[],index:[]},o=(r,s,p,x,d)=>(r.pos.push(...s),r.nor.push(...p),r.part.push(...x),r.ink.push(...d),r.pos.length/3-1);e.forEach((r,s)=>{let p=s*7%10/10,x=(c,f)=>c.forEach(([l,u,b,h,S],y)=>{let g=c[Xn(0,y-1)],v=c[Kn(c.length-1,y+1)],w=-(v[1]-g[1])/(Eu(v[0]-g[0])+1e-6);for(let _=0;_<f;_++){let k=_/f*gl,z=vv(1,w),m=o(t,[u*vr(k),h+b*pr(k),l],[vr(k)/z,pr(k)/z,w/z],[s,0,p,r],S);if(y){let E=m-f,M=m-_+(_+1)%f;t.index.push(E,M-f,m,M-f,M,m)}}}),d=(c,f,l)=>c.forEach((u,b)=>{let h=o(t,[u[0]-f,u[1],u[2]],[0,1,0],[s,0,p,r],l);o(t,[u[0]+f,u[1]+f,u[2]],[0,1,0],[s,0,p,r],l),b&&t.index.push(h-2,h-1,h,h-1,h+1,h)});if(r<6){let c=_v*_u[r],f=[[.3,.28,.24],[.22,.2,.1],[.05,.036,.03],[.105,.042,.022],[.15,.075,.03],[.15,.165,.26]][r],l=f.map(b=>b*.42),u=_u[r];x([[-.03,3e-4,3e-4,0,l],[-.0285,.0026,.0024,0,l],[-.024,.0033,.003,0,l],[-.0205,.0024,.0024,0,l],[-.016,.0044,.0044,4e-4,f],[-.008,.0054,.0052,6e-4,f],[-.001,.004,.004,0,f],[.004,.0032,.0031,0,l],[.014,.0036,.0034,-4e-4,l],[.026,.0026,.0025,-.0012,l],[.035,4e-4,4e-4,-.002,l]].map(([b,h,S,y,g])=>[b*u,h*u,S*u,y*u,g]),8);for(let b of[-1,1]){d([[b*.0014,.002,-.0275],[b*.007,.006,-.0385],[b*.012,.0085,-.048]].map(h=>h.map(S=>S*u)),42e-5*u,[.1,.075,.055]),d([[b*.0118,.0084,-.0476],[b*.013,.009,-.05]].map(h=>h.map(S=>S*u)),.0011*u,[.16,.1,.05]);for(let h of[-.016,-.009,-.003])d([[b*.003,-.003,h],[b*.009,-.004,h-.003],[b*.012,-.013,h-.001]].map(S=>S.map(y=>y*u)),4e-4*u,[.08,.06,.045])}for(let b of[-1,1])for(let h of[1,0]){let y=[.34,.72,1],g=h?5e-4:-.0085,v=o(t,[b*.0028*u,.0016,g*u],[0,1,0],[s,b*(1+h),0,r],[0,0,0]),w=y.map(_=>Array.from({length:27},(k,z)=>{let[m,E]=kv(r,h,z/26).map(T=>T*_),M=.055*pr(Kn(1,m)*hr)+(h?0:.01);return o(t,[b*(.0028*u+m*c),.0016+M*c,g*u-E*c],[-b*.16*vr(Kn(1,m)*hr),1,0],[s,b*(1+h),_,r],[m,E,z/26])}));for(let _=0;_<26;_++){t.index.push(v,w[0][_],w[0][_+1]);for(let k of[0,1])t.index.push(w[k][_],w[k+1][_],w[k][_+1],w[k][_+1],w[k+1][_],w[k+1][_+1])}}}else{let c=[.1,.3,.06],f=[.02,.2,.52],l=[.012,.022,.03],u=[.03,.16,.12],b=[[-.033,4e-4,4e-4,0,u],[-.032,.0048,.0036,0,u],[-.0285,.0062,.0046,0,u],[-.025,.005,.004,0,u],[-.0238,.0022,.0022,0,l],[-.0215,.0046,.0048,2e-4,c],[-.014,.0062,.0068,8e-4,c],[-.007,.0052,.0056,4e-4,c],[-.003,.0034,.0034,0,l]];for(let h=0;h<=18;h++){let S=h/18;b.push([S*.078,xv(.0032,.0021,S**.6)*(1+.22*Xn(0,S-.8)*5),.0024,-.0016*pr(S*hr*.9)-.004*S*S,h%2?f:h%4?[.016,.11,.3]:l])}b.push([.08,3e-4,3e-4,-.004,l]),x(b,8);for(let h of[-1,1]){d([[h*.001,-.004,.078],[h*.0026,-.0042,.0865]],9e-4,l);for(let S of[0,1])a(s,h,S,.064,S?.0185:.015,[h*.003,.0062,S?-.005:-.015],r,S?-.1:.1)}}});function a(r,s,p,x,d,c,f,l){let b=-1;for(let h=0;h<=12;h++){let S=h/12,y=d*(Kn(1,.22+3.2*S)**.7*(1-Xn(0,(S-.72)/.28)**2.2)**.5*(p?1-.25*S:.78+.22*S)),g=-l*x*S,v=[.38,-.62].map(w=>o(n,[c[0]+s*S*x,c[1]+.04*x*pr(S*hr),c[2]+g-w*y],[0,1,0],[r,s*(1+p),S,f],[S*x,w*y,w>0?0:1]));b>=0&&n.index.push(b,b+1,v[0],b+1,v[1],v[0]),b=v[0]}}let i=r=>{let s=new Qe;for(let[p,x,d]of[["position",3,r.pos],["normal",3,r.nor],["part",4,r.part],["ink",3,r.ink]])s.setAttribute(p,new St(d,x));return s.setIndex(r.index),s.boundingSphere=new vo(new K,1e4),s};return{solid:i(t),clear:i(n)}}var Lv=e=>`attribute vec4 part; attribute vec3 ink; uniform vec4 flyAt[${e}], flyHow[${e}]; uniform float flyClock, flyAll; varying vec4 vPart; varying vec3 vInk, vFace, vAt;
vec3 about(vec3 v, vec3 lean, float yaw) { float s = sin(lean.x), c = cos(lean.x); v = vec3(c * v.x - s * v.y, s * v.x + c * v.y, v.z); s = sin(lean.y); c = cos(lean.y); v = vec3(v.x, c * v.y - s * v.z, s * v.y + c * v.z); s = sin(yaw); c = cos(yaw); return vec3(c * v.x + s * v.z, v.y, c * v.z - s * v.x); }
void main() {
  int k = int(part.x + .5); vec4 a = flyAt[k], h = flyHow[k]; h.w *= flyAll; vec3 p = position, n = normal; vPart = part; vInk = ink;
  if (part.y != 0.) {
    float side = sign(part.y), hind = abs(part.y) - 1., up = h.z * (1. - .07 * hind), x = abs(p.x), root = .003, back = 0.;
    if (part.w > 5.5) up = mix(.10, .16 + .34 * sin(flyClock * 47. + part.x * 2. + hind * 1.4), h.z);
    float out_ = x - root, s = sin(back), c = cos(back), y0 = p.y, z = p.z; p.x = c * out_; p.z = z + s * out_; float t = sin(up), u = cos(up); x = p.x; p = vec3(side * (root + x * u - (y0 - .0016) * t), .0016 + x * t + (y0 - .0016) * u, p.z); x = abs(n.x) * sign(n.x * side); n = vec3(side * (x * u - n.y * t), x * t + n.y * u, n.z);
  }
  p = about(p * h.w, h.xyz, a.w) + a.xyz; vFace = about(n, h.xyz, a.w); vAt = p; vec4 e = viewMatrix * vec4(p, 1.); gl_Position = h.w < .01 ? vec4(2., 2., 2., 1.) : projectionMatrix * e;
}`,Mu=`const vec3 SUN = vec3(.840, .242, .485);

vec3 daylight(vec3 n, float thin) { float d = dot(n, SUN), lit = max(smoothstep(-.02, .13, d), .74 * thin * smoothstep(.02, .20, -d)); return mix(vec3(.47, .52, .70), vec3(1.25, 1.12, .91), lit) * (.93 + .07 * n.y); }`,Tv=`float wpSpot(vec2 q, vec2 at, vec2 r, float px) { float d = length((q - at) / r); return 1. - smoothstep(1. - px / r.x, 1. + px / r.x, d); }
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
}`,Rv=`varying vec4 vPart; varying vec3 vInk, vFace, vAt; ${Mu}
${Tv}
void main() { vec3 n = normalize(vFace), look = normalize(cameraPosition - vAt), c; vec3 wide = fwidth(vInk); float thin = 0.;
  if (part_wing(vPart.y)) { float back = step(dot(n, look), 0.); c = wingPaint(vPart.w, vInk.xy, vPart.z, vInk.z, abs(vPart.y) - 1., back, max(wide.x, wide.y)); if (back > .5) n = -n; thin = vPart.w < 1.5 ? .85 : .40; }
  else { c = vInk; float nap = pow(1. - max(dot(n, look), 0.), 2.); c += (c * .8 + .012) * nap; if (vPart.w > 6.5) c += vec3(.05, .09, .10) * pow(max(dot(n, normalize(look + SUN)), 0.), 24.) * 4.; }
  gl_FragColor = vec4(c * daylight(n, thin), 1.);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`.replace("part_wing(vPart.y)","abs(vPart.y) > .5"),Av=`varying vec4 vPart; varying vec3 vInk, vFace, vAt; ${Mu}
void main() { vec3 n = normalize(vFace), look = normalize(cameraPosition - vAt); if (dot(n, look) < 0.) n = -n; float px = max(fwidth(vInk.x), fwidth(vInk.y)), t = vPart.z, x = vInk.x, y = vInk.y, hold = 1. - smoothstep(.0006, .0016, px);
  float lead = 1. - smoothstep(.03, .07, vInk.z), trail = smoothstep(.96, .99, vInk.z), rib = 1. - smoothstep(.00022, .00045 + px, abs(y - .0012 - .10 * x)), rib2 = 1. - smoothstep(.0002, .0004 + px, abs(y + .0022 + .06 * x)), cell = 0.; vec2 g = vec2(x / .0031 + .5 * mod(floor(y / .0023), 2.), y / .0023), f = abs(fract(g) - .5); cell = smoothstep(.40, .47, max(f.x, f.y)) * hold;
  float vein = clamp(max(max(lead, trail * .5), max(max(rib, rib2) * .8, cell * .55)), 0., 1.), mark = step(.80, t) * step(t, .875) * step(vInk.z, .24); vec3 film = mix(vec3(.60, .66, .62), vec3(.78, .60, .28), .35 + .4 * t), c = mix(film, vec3(.045, .036, .028), max(vein, mark)); float shine = pow(max(dot(n, normalize(look + SUN)), 0.), 22.) + .25 * pow(1. - max(dot(n, look), 0.), 3.);
  float a = clamp(.16 + vein * .50 + mark * .7 + shine * .55, 0., .92); gl_FragColor = vec4(c * daylight(n, .8) + shine * vec3(.9, .85, .7), a);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`;function ku({scene:e,phone:t=!1}){let n=t?Su.light:Su.full,o=n.length,a=Array.from({length:o},()=>new Ze),i=Array.from({length:o},()=>new Ze),r={value:0},s={value:1},{solid:p,clear:x}=zv(n),d={flyAt:{value:a},flyHow:{value:i},flyClock:r,flyAll:s},c=(w,_,k)=>{let z=new We(w,new vt({uniforms:d,vertexShader:Lv(o),fragmentShader:_,side:ct,fog:!1,...k}));return z.frustumCulled=!1,z.visible=!1,z.matrixAutoUpdate=!1,e.add(z),z},f=c(p,Rv,{}),l=c(x,Av,{transparent:!0,depthWrite:!1});f.name="insects",l.name="insect_wings",l.renderOrder=3;let u=w=>n.flatMap((_,k)=>(w==="butterfly"?_<6:_===w)?[k]:[]);function b(w,_,k,z,m,E,M,T,R=1){a[w].set(_,k,z,m),i[w].set(E,M,T,R)}let h=new Te,S=new Pt,y=new vo,g=w=>(y.radius=gv,y.center.set(w.x,w.y,w.z),S.intersectsSphere(y)?!0:(y.center.y=2*yv-w.y,S.intersectsSphere(y)));function v(w){let _=!1,k=!1;if(s.value>0){w.updateWorldMatrix(!0,!1);let z=h.copy(w.projectionMatrix).elements;for(let m of[0,5,8,9])z[m]/=wv;S.setFromProjectionMatrix(h.multiply(bv.copy(w.matrixWorld).invert()));for(let m=0;m<o&&!(_&&k);m++)i[m].w>0&&!(_&&n[m]<tn)&&g(a[m])&&(_=!0,k||=n[m]===tn)}f.visible=_,l.visible=k}return{mesh:f,wings:l,roll:n,of:u,pose:b,at:a,how:i,clock:r,all:s,held:!1,away:w=>{i[w].w=0},look:v,show(){let w=s.value>0;f.visible=w&&i.some(_=>_.w>0),l.visible=w&&n.some((_,k)=>_===tn&&i[k].w>0)}}}var{sin:Kt,cos:on,PI:wl,min:Dv,max:Tu,abs:bl,hypot:zu,sqrt:Ru}=Math,Mn=2*wl,Bv=(e,t,n)=>e+(t-e)*n,Hi=[36,52],So=.02,_l=[{at:[-14.6,-14.2],r:1.5,pads:7},{at:[23.2,20.6],r:1.3,pads:5}],Hv=[[10.75,15.08,2.5],[-8.9,-18.1,2.4]],Wv=(e,t)=>{let n=e-ot.centre[0],o=t-ot.centre[1];return bl(n*ot.axis[0]+o*ot.axis[1])<5.5&&bl(o*ot.axis[0]-n*ot.axis[1])<2.4},Lu=[-.72,-.17];function Au(e){let t=5190,n=()=>(t=Math.imul(t,1664525)+1013904223>>>0)/4294967296,o=[];for(let a of _l){let i=[];for(let r=0;r<9e3&&i.length<a.pads;r++){let s=n()*Mn,p=a.r*Ru(n()),x=a.at[0]+on(s)*p*1.25,d=a.at[1]+Kt(s)*p,c=n()*Mn,f=n(),l=e(x,d);if(l==null||l<Lu[0]||l>Lu[1]||Hv.some(([b,h,S])=>zu(x-b,d-h)<S)||Wv(x,d))continue;let u=.085+.085*f**1.3;i.some(b=>zu(b[0]-x,b[2]-d)<.98*(b[3]+u))||i.push([x,l,d,u,c,f])}o.push(...i)}return{pads:o}}function Du(e,{level:t,time:n},o=!1){let a=Au(e).pads,i=[],r=[],s=[],p=[],x=o?16:22,d=(b,h,S)=>(i.push(...b),r.push(h[0],h[1]),s.push(...S),i.length/3-1);for(let[b,,h,S,y,g]of a){let v=g>.82?.02:.004,w=[0,.5,.86,1],_=i.length/3;w.forEach((k,z)=>{for(let m=0;m<=x;m++){let E=y+.2+(Mn-.4)*m/x,M=1+.03*Kt(E*5+g*30)+.02*Kt(E*9),T=S*k*(z?M:0),R=z?1:0;d([b+on(E)*T*R,So+.007+v*k**4*(1+.5*Kt(E*3+g*9))+.0025*k*k*Kt(E*4+g*20),h+Kt(E)*T*R],[b,h],[g*.9,(E-y)/Mn,k])}});{let k=i.length/3,z=Tu(4,Math.round(Mn*S/.23));for(let m=0;m<=x;m++)for(let E of[0,1]){let M=y+Mn*m/x,T=S*1.03+.075*E;d([b+on(M)*T,So+.012,h+Kt(M)*T],[b,h],[4+g*.9,m/x*z,E])}for(let m=0;m<x;m++){let E=k+m*2;p.push(E,E+2,E+1,E+1,E+2,E+3)}}for(let k=0;k<w.length-1;k++)for(let z=0;z<x;z++){let m=_+k*(x+1)+z;k&&p.push(m,m+1,m+x+1),p.push(m+1,m+x+2,m+x+1)}}let c=a.filter((b,h)=>h%4===1&&b[5]<.8);c.forEach(([b,,h,S,y,g],v)=>{let w=y+3,_=b+on(w)*S*1.05,k=h+Kt(w)*S*1.05,z=.07+.02*(g*7.3%1),m=v%4===3?.55:1;if([[5,1,.16,.024,1],[7,.94,.42,.021,2],[6,.74,.78,.017,2],[5,.5,1.12,.012,2]].forEach(([M,T,R,D,L],N)=>{for(let W=0;W<M;W++){let B=y+(W+N*.37)/M*Mn,C=z*T,I=Bv(1.35,R,m),A=on(B),H=Kt(B),F=i.length/3;for(let P=0;P<=3;P++)for(let G=-1;G<=1;G++){let U=P/3,$=D/.024*.3*z*Kt(wl*Dv(1,.12+U*.8))**.8*(P===3?.1:1)*G,ae=C*Kt(I)*U+C*.22*U*U-C*.16*(1-bl(G))*Kt(wl*U);d([_+A*(C*on(I)*U+.006)-H*$,So+.012+.004*N+ae,k+H*(C*on(I)*U+.006)+A*$],[b,h],[L+g*.9,G,U])}for(let P=0;P<3;P++)for(let G=0;G<2;G++){let U=F+P*3+G;p.push(U,U+1,U+3,U+1,U+4,U+3)}}}),m===1)for(let M=0;M<14;M++){let T=M*2.4,R=.004+.016*Ru(M/14),D=on(T),L=Kt(T),N=So+.03+.014*(1-M/20),W=i.length/3;d([_+D*R*.5-L*.002,So+.018,k+L*R*.5+D*.002],[b,h],[3,0,0]),d([_+D*R*.5+L*.002,So+.018,k+L*R*.5-D*.002],[b,h],[3,0,0]),d([_+D*R*1.3,N,k+L*R*1.3],[b,h],[3,0,1]),p.push(W,W+1,W+2)}});let f=new Qe;f.setAttribute("position",new St(i,3)),f.setAttribute("floats",new St(r,2)),f.setAttribute("made",new St(s,3)),f.setIndex(p),f.computeVertexNormals();{let b=f.attributes.normal;for(let h=0;h<b.count;h++)b.getY(h)<0&&b.setXYZ(h,-b.getX(h),-b.getY(h),-b.getZ(h))}let l=new so({side:ct});l.name="water_lilies",l.customProgramCacheKey=()=>"water-lilies",l.onBeforeCompile=b=>{Object.assign(b.uniforms,{lilyLevel:t,lilyTime:n}),b.vertexShader=`attribute vec2 floats; attribute vec3 made; uniform float lilyLevel, lilyTime; varying vec3 vLily;
`+b.vertexShader.replace("#include <begin_vertex>",`vec3 transformed = position; vLily = made;
      { vec2 arm = position.xz - floats; float a = lilyTime * .62 + floats.x * 1.9 + floats.y * 1.3; transformed.y += lilyLevel - ${So.toFixed(3)} + .0016 * sin(a * 1.7) + dot(arm, vec2(sin(a), cos(a * .83))) * .018; transformed.xz += .012 * vec2(sin(a * .57), cos(a * .43)); transformed = mix(transformed, vec3(floats.x, ${(So-.05).toFixed(3)}, floats.y), smoothstep(${Hi[0].toFixed(1)}, ${Hi[1].toFixed(1)}, distance(cameraPosition.xz, floats))); }`),b.fragmentShader=`varying vec3 vLily;
`+b.fragmentShader.replace("#include <color_fragment>",Nv)};let u=new We(f,l);return u.name="water_lilies",u.userData.pads=a.length,u.userData.flowers=c.length,f.computeBoundingSphere(),u}var yl={toward:[-.866,-.5],run:1.02};function Bu(e,{level:t},n=!1){let o=n?9:14,a=[],i=[],r=[];for(let[d,,c,f,l]of Au(e).pads){let u=Tu(.03,So-e(d,c)),b=u*yl.run;for(let[h,S,y,g,v,w]of[[-.012,-.008,1.02,1.2,0,.34],[yl.toward[0]*b,yl.toward[1]*b,.84,1.1+.35*u,u/1.33,.52*Math.exp(-u*.9)]]){let _=a.length/3,k=d+h,z=c+S,m=(E,M,T)=>{a.push(k+on(M)*f*E,So+.0035,z+Kt(M)*f*E),i.push(v,T)};m(0,0,w);for(let[E,M]of[[y*.82,w],[y*g,0]])for(let T=0;T<o;T++)m(E,l+T/o*Mn,M);for(let E=0;E<o;E++){let M=_+1+E,T=_+1+(E+1)%o;r.push(_,T,M,M,T,M+o,T,T+o,M+o)}}}let s=new Qe;s.setAttribute("position",new St(a,3)),s.setAttribute("shade",new St(i,2)),s.setIndex(r),s.computeBoundingSphere();let p=new vt({uniforms:{lilyLevel:t},transparent:!0,depthWrite:!1,fog:!1,side:ct,vertexShader:`attribute vec2 shade; uniform float lilyLevel; varying float vShade; void main() { vec3 p = position; p.y += lilyLevel - ${So.toFixed(3)}; float far = distance(cameraPosition.xz, p.xz); vShade = shade.y * (1. - smoothstep(${(Hi[0]*.7).toFixed(1)}, ${Hi[0].toFixed(1)}, far)); p.xz += (cameraPosition.xz - p.xz) * shade.x / (shade.x + max(.05, cameraPosition.y - p.y)); gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.); }`,fragmentShader:`varying float vShade; void main() { gl_FragColor = vec4(.010, .034, .040, vShade);
      #include <colorspace_fragment>
    }`}),x=new We(s,p);return x.name="lily_shade",x.renderOrder=2,x}var Nv=`
{ float kind = floor(vLily.x + .0001), id = (vLily.x - kind) / .9; vec3 c;
  if (kind < .5) { float k = vLily.z, a = vLily.y * 6.28318, foot = fwidth(vLily.z), near = 1. - smoothstep(.05, .20, foot); float vein = abs(fract(vLily.y * 17. + .5) - .5) * 2.; vein = smoothstep(.16 + .10 * k, .02, vein) * smoothstep(.05, .3, k); float web = smoothstep(.30, .0, abs(fract(k * 7. + .25 * sin(a * 17.)) - .5)) * .3 * smoothstep(.2, .6, k);
    c = mix(vec3(.062, .170, .040), vec3(.185, .330, .070), fract(id * 7.31)); c = mix(c, vec3(.340, .390, .090), .55 * step(.86, fract(id * 13.7))); c *= .84 + .22 * k + .10 * sin(a * 3. + id * 20.); c = mix(c, c * 1.55 + .015, vein * .62 * near + web * near * .4); c = mix(c, vec3(.300, .110, .045), .70 * smoothstep(.90, 1., k + .03 * sin(a * 6. + id * 40.))); c = mix(c, vec3(.330, .245, .070), .6 * smoothstep(.55, .9, sin(a * 2. + id * 31.) * sin(k * 5. + id * 17.)));
    if (!gl_FrontFacing) c = mix(c, vec3(.260, .090, .060), .0); }
  else if (kind < 1.5) { c = mix(vec3(.360, .420, .190), vec3(.880, .760, .700), smoothstep(.05, .7, vLily.z)); }
  else if (kind < 2.5) { c = mix(vec3(.860, .610, .520), vec3(.960, .930, .850), smoothstep(.0, .55, vLily.z)); c *= .93 + .07 * sin(vLily.y * 14.) * (1. - smoothstep(.1, .4, fwidth(vLily.y))); c *= mix(.72, 1.06, smoothstep(.0, .5, vLily.z)); }
  else if (kind > 3.5) { float cell = floor(vLily.y), a = fract(sin(cell * 12.9 + id * 78.2) * 43758.5), b = fract(sin(cell * 39.3 + id * 11.1) * 24634.6), x = (fract(vLily.y) - .5) / mix(.22, .42, b); if (a > .36 || abs(x) > 1. || abs(vLily.z - .45 - .3 * (b - .5) + .15 * x * x) > .5 * max(.30, .8 * fwidth(vLily.z)) * (1. - x * x) || fwidth(vLily.z) > .55) discard; c = vec3(.300, .420, .440); }
  else c = mix(vec3(.760, .370, .030), vec3(.980, .720, .110), vLily.z);
  diffuseColor.rgb = c; }
`;var Sl=.02,Ba={c:new K(31.3,11.5,-3.2),r:3.4,y0:8.5,y1:14.5};function Hu(e){let t=e>>>0;return()=>{t=t+1831565813>>>0;let n=t;return n=Math.imul(n^n>>>15,n|1),n^=n+Math.imul(n^n>>>7,n|61),((n^n>>>14)>>>0)/4294967296}}var kn=(e,t,n)=>{let o=Math.min(1,Math.max(0,(n-e)/(t-e)));return o*o*(3-2*o)};function Pv(e,t={},{side:n=ct,blending:o=E0}={}){return new vt({uniforms:{uColor:{value:new jt},uColor2:{value:new jt},uAlpha:{value:1},uT:{value:0},...t},vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`uniform vec3 uColor, uColor2; uniform float uAlpha, uT; varying vec2 vUv;
      void main(){ vec2 p = vUv; float aa = fwidth(p.x) + fwidth(p.y); vec4 o = vec4(0.); ${e}
        o.a *= uAlpha; if (o.a < 0.02) discard; gl_FragColor = o;
        #include <colorspace_fragment>
      }`,transparent:!0,depthWrite:!1,side:n,blending:o,fog:!1})}function Wu({scene:e,camera:t,groundY:n,still:o=!1,lightTier:a=!1,wind:i=null,seed:r=Math.random()*1e9|0}){let s=Hu(r),p=(O,q)=>O+(q-O)*s(),x=0,d=new K,c=new K;function f(O,q,V=.7){t.getWorldDirection(d),d.y=0,d.lengthSq()<1e-6&&d.set(0,0,-1),d.normalize();let fe=Math.atan2(d.x,d.z)+(s()-.5)*V,le=p(O,q);return new K(t.position.x+Math.sin(fe)*le,0,t.position.z+Math.cos(fe)*le)}let l=ku({scene:e,phone:a}),u=l.of("butterfly").map(O=>({id:O,ph:s()*10,pos:new K,vel:new K,goal:null,rest:0,h:.85,yaw:s()*6.28,perch:null,sat:0,stay:0,off:0,open:1,shown:!1,beat:s()*6.28,pace:[26,21,23,21,25,31][l.roll[O]],lift:0,nod:0,bank:0,up:0,glide:0,calm:p(1,4),kick:0,next:0,sink:0})),b={x:0,z:0,c:0};function h(O,q){let V=i?.();return b.c=V?Cf(O,q,V.x,V.y,V.z):0,b.x=V?V.x*(.08+.42*b.c):0,b.z=V?V.y*(.08+.42*b.c):0,b}function S(O,q,V){let fe=l.roll[O.id],le=fe===1||fe>1&&fe<5;O.calm-=q,le&&O.calm<0&&V<.6&&(O.glide=p(.3,.8),O.calm=p(1.6,5)+O.glide),O.glide=Math.max(0,O.glide-q),O.glide||(O.beat+=q*O.pace*(.82+.45*V+.1*Math.sin(x*1.3+O.ph)));let Me=Math.sin(O.beat+.55*Math.sin(O.beat)),Ne=O.glide>0,Xe=Ne?.34+.05*Math.sin(x*9+O.ph)+.1*b.c:.6+.7*Me;return O.open+=(Xe-O.open)*(Ne?Math.min(1,q*14):Math.min(1,q*60)),O.sink+=((Ne?1:0)-O.sink)*Math.min(1,q*5),O.lift=Ne?0:-.013*Math.sin(O.beat+.55*Math.sin(O.beat)-.5),O.nod=Ne?-.05:.09*Math.cos(O.beat),Me}let y=new Te,g=[],v={x0:-14,x1:38,z0:-20,z1:18},w=()=>!1;function _(O,q,V){for(let fe=0;fe<30;fe++){let le=O?new K(O.x+p(-V,V),0,O.z+p(-V,V)):new K(p(v.x0,v.x1),0,p(v.z0,v.z1));if(!(O&&Math.hypot(le.x-O.x,le.z-O.z)<q)&&n(le.x,le.z)>.25&&!w(le.x,le.z))return le}return null}let k=!1,z=!1,m=p(15,35);function E(O){let q=u[0],V=O?new K(O.x,0,O.z):_(f(5,8,.3),0,1.5);return V?(q.pos.set(V.x,n(V.x,V.z)+q.h,V.z),q.goal=_(V,1,3),z=!0,!0):!1}let M=(O,q)=>(O[0]-q[0])**2+(O[1]-q[1])**2+(O[2]-q[2])**2,T=O=>O.stay>1e5,R=null,D=null,L=p(60,150);function N(O,q,V){return M([t.position.x,t.position.y,t.position.z],O)>V*V?!1:(W.set(O[0],O[1],O[2]).applyMatrix4(y),W.z<1&&Math.abs(W.x)<q&&Math.abs(W.y)<q)}let W=new K,B=()=>{t.updateMatrixWorld(),y.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse)};function C(O,q,V){let fe=Math.hypot(V[0]-O,V[2]-q);for(let le=0;le<fe-.9;le+=.3)if(w(O+(V[0]-O)*le/fe,q+(V[2]-q)*le/fe))return!1;return!0}let I=O=>u.some(q=>q!==O&&q.pos.distanceToSquared(t.position)<64);function A(O,q){R=O,O.perch=q,O.sat=0,O.stay=p(3,6)}function H(O){let q=O.sat>0;O.perch=null,O.sat=O.stay=O.rest=0,O.off=2.5,O.lift=O.nod=0,O.beat=1.2,O.up=.9,R===O&&(R=D=null,L=x+(q?p(150,300):p(15,40)));let V=null;for(let le=0;le<12&&(V=_(O.pos,3,7),!(V&&C(V.x,V.z,[O.pos.x,0,O.pos.z])));le++);O.goal=V||_()||O.goal;let fe=Math.atan2(O.goal.z-O.pos.z,O.goal.x-O.pos.x);O.vel.set(.6*Math.cos(fe),0,.6*Math.sin(fe))}function F(){if(L=x+3,w(t.position.x,t.position.z))return;B();let O=g.filter(le=>le[3]>1&&M([t.position.x,t.position.y,t.position.z],le)>1&&N(le,.8,8)&&C(t.position.x,t.position.z,le));if(!O.length)return;let q=O[Math.floor(s()*O.length)],V=null,fe=1/0;for(let le of D?[D]:u){let Me=M([le.pos.x,0,le.pos.z],[q[0],0,q[2]]);Me<fe&&C(le.pos.x,le.pos.z,q)&&(fe=Me,V=le)}if(!V){D=null;return}D=V,fe<25?A(V,q):(V.goal=new K(q[0],0,q[2]),L=x+6)}let P=[0,1,0],G={lean:0,pitch:0};function U([O,q,V],fe){let le=Math.cos(fe),Me=Math.sin(fe);return G.lean=-Math.asin(Math.max(-1,Math.min(1,le*O-Me*V))),G.pitch=Math.atan2(Me*O+le*V,q),G}function $(O,q,V,fe){let le=O.perch,Me=le[4]?.n||P,Ne=le[0]+.013*Me[0],Xe=le[1]+.013*Me[1],kt=le[2]+.013*Me[2],At=c.set(Ne-O.pos.x,0,kt-O.pos.z),et=At.length(),ao=0,Fn=0,In=0;if(h(O.pos.x,O.pos.z),O.sat){O.sat+=q,O.pos.lerp(c.set(Ne,Xe,kt),Math.min(1,q*5)),In=1,O.sat>O.shift&&(O.turn=O.yaw+p(-1.1,1.1),O.shift=O.sat+p(2.5,7)),ae(O,O.turn??O.yaw,q*1.6);let ro=.16+1.3*kn(-.1,.75,Math.sin(V*.55)+.35*Math.sin(V*1.9))*(1-.75*kn(.55,.95,b.c));O.open+=(ro-O.open)*Math.min(1,q*3.2),(O.sat>O.stay||t.position.distanceToSquared(O.pos)<.12)&&H(O)}else{let ro=Math.min(1.1,.22+et*.9),w0=Math.atan2(At.z,At.x)+Math.min(1,et)*(.8*Math.sin(V*.9)+.5*Math.sin(V*2.3));O.vel.lerp(c.set(Math.cos(w0)*ro,0,Math.sin(w0)*ro),Math.min(1,q*4)),et<.25?(O.pos.x+=(Ne-O.pos.x)*Math.min(1,q*3.5),O.pos.z+=(kt-O.pos.z)*Math.min(1,q*3.5)):(O.pos.addScaledVector(O.vel,q),O.pos.x+=.5*b.x*q,O.pos.z+=.5*b.z*q);let j2=Xe+Math.min(.7,et*.6)+.06*Math.sin(V*3.1)*Math.min(1,et);O.pos.y+=(j2-O.pos.y)*Math.min(1,q*3),O.vel.lengthSq()>1e-4&&et>.12&&ae(O,Math.atan2(-O.vel.x,-O.vel.z),q*7),O.glide=0,O.calm=Math.max(O.calm,.5),S(O,q,.5);let Js=Math.min(1,et*6);ao=O.lift*Js,Fn=O.nod*Js+.22*(1-Js),In=1-kn(.02,.25,et+Math.abs(Xe-O.pos.y)),et<.02&&Math.abs(Xe-O.pos.y)<.02&&(O.sat=.001,O.turn=O.yaw,O.shift=p(2,5))}let pa=kn(.12,0,Math.hypot(Ne-O.pos.x,kt-O.pos.z)+Math.abs(Xe-O.pos.y)),Jr=U(Me,O.yaw);l.sit?.(O.id,O.perch&&le[4]?.root?le[4]:null,In),l.pose(O.id,O.pos.x,O.pos.y+ao,O.pos.z,O.yaw,pa*Jr.lean+.03*Math.sin(V*1.3),pa*Jr.pitch+(1-pa)*(.1+Fn),O.open,fe)}let ae=(O,q,V)=>{O.yaw+=Math.atan2(Math.sin(q-O.yaw),Math.cos(q-O.yaw))*Math.min(1,V)},Z=new K;function J(O){if(k||(k=!0,u.forEach(q=>{let V=_();V&&(q.pos.set(V.x,n(V.x,V.z)+.85,V.z),q.goal=_(V,2,8))})),o&&!z){u.forEach(q=>l.away(q.id));return}if(!o&&x>=m&&I(null)&&(m=x+10),!o&&x>=m){let q=u[Math.floor(s()*u.length)],V=_(f(4,9,.5),0,1.5);V&&(q.goal=V),m=x+p(30,70)}!o&&g.length&&!R&&x>=L&&F(),R&&!T(R)&&(B(),N(R.perch,1.15,11)||H(R)),u.forEach((q,V)=>{if(!q.goal)return;let fe=x+q.ph,le=q.perch,Me=!o||q===u[0]||T(q)?1:0;if(le){$(q,O,fe,Me);return}h(q.pos.x,q.pos.z),l.sit?.(q.id,null);let Ne=c.set(q.goal.x-q.pos.x,0,q.goal.z-q.pos.z),Xe=Ne.length();Xe<.6&&(q.rest+=O,q.rest>p(.5,3)&&(q.goal=(I(q)?_(t.position,10,22):s()<.75?_(q.pos,2,7):_())||q.goal,q.rest=0)),(q.next-=O)<0&&(q.next=p(.25,1.3),q.kick=p(-1,1),q.up=p(-.1,.28));let kt=Math.atan2(Ne.z,Ne.x)+(q.off>0?.3:1)*(.8*Math.sin(fe*.9)+.5*Math.sin(fe*2.3+V)+q.kick),At=(Xe<.6?.35:1.1)*(.75+.35*Math.sin(fe*3.1));if(q.vel.lerp(Z.set(Math.cos(kt)*At+b.x,0,Math.sin(kt)*At+b.z),Math.min(1,O*3.6)),q.off=Math.max(0,q.off-O),q.off>0)q.pos.addScaledVector(q.vel,O);else if(w(q.pos.x,q.pos.z)){let ro=_();ro&&(q.pos.set(ro.x,n(ro.x,ro.z)+q.h,ro.z),q.goal=_(ro,2,8)||ro)}else w(q.pos.x+q.vel.x*O,q.pos.z+q.vel.z*O)?(q.vel.multiplyScalar(-.6),q.goal=_(q.pos,2,7)||_()||q.goal):q.pos.addScaledVector(q.vel,O);w(q.goal.x,q.goal.z)&&(q.goal=_(q.pos,2,7)||_()||q.goal);let et=n(q.pos.x,q.pos.z);!(et>.1)&&q.goal&&(q.goal=_(q.pos,0,4)||_());let Fn=Math.max(et,.02)+q.h+.26*Math.sin(fe*.8+V)+(q.up||0)-.22*q.sink,In=Fn-q.pos.y;S(q,O,kn(-.15,.45,In)),q.pos.y+=In*Math.min(1,O*(q.glide?1.6:3.4));let pa=q.yaw;q.vel.lengthSq()>.001&&ae(q,Math.atan2(-(q.vel.x-b.x),-(q.vel.z-b.z)),O*9);let Jr=Math.max(-.6,Math.min(.6,Math.atan2(Math.sin(q.yaw-pa),Math.cos(q.yaw-pa))/Math.max(O,.004)*.16));q.bank=(q.bank||0)+(Jr-(q.bank||0))*Math.min(1,O*7),l.pose(q.id,q.pos.x,q.pos.y+q.lift,q.pos.z,q.yaw,q.bank+.06*Math.sin(fe*1.7),.12+q.nod+.25*Math.max(-.4,Math.min(.6,In)),q.open,Me)})}let re=l.of(tn).map(O=>({id:O,pos:new K,yaw:0,from:new K,to:new K,t0:0,hold:0})),te=null,ne=p(8,18);function ve(){t.getWorldDirection(d);let O=_l.filter(({at:[q,V]})=>{let fe=q-t.position.x,le=V-t.position.z,Me=Math.hypot(fe,le);return Me>2&&Me<24&&(fe*d.x+le*d.z)/Me>.3});if(O.length){let{at:[q,V]}=O[Math.floor(s()*O.length)];return new K(q,Sl,V)}for(let q=0;q<24;q++){let V=f(3,16,1.1),fe=n(V.x,V.z);if(fe>-.25&&fe<.18)return V.y=Math.max(fe,Sl),V}return null}function X(O){let q=O||ve();if(!q)return!1;let V=s()<.6?1:2;return te={t0:x,dur:p(26,48),c:q,n:V},re.forEach((fe,le)=>{let Me=p(0,6.283);fe.to.set(q.x+p(-1,1),q.y+p(.9,1.4),q.z+p(-1,1)),fe.from.set(fe.to.x+7*Math.cos(Me),fe.to.y+1.2,fe.to.z+7*Math.sin(Me)),fe.t0=x,fe.dur=1.3,fe.hold=p(.6,2),fe.pos.copy(fe.from),fe.yaw=Math.atan2(fe.from.x-fe.to.x,fe.from.z-fe.to.z),fe.look=0,le>=V&&l.away(fe.id)}),!0}let Y=0;function ee(){let O=Math.min(.1,Math.max(0,x-Y));if(Y=x,!te){!o&&x>=ne&&!X()&&(ne=x+10);return}let q=x-te.t0;if(q>te.dur){te=null,re.forEach(V=>l.away(V.id)),ne=x+p(14,40);return}re.forEach((V,fe)=>{if(fe>=te.n)return;let le=(x-V.t0)/V.dur;if(le>=1&&x-V.t0>V.dur+V.hold){V.from.copy(V.pos);let ao=te.c;V.to.set(ao.x+p(-2.2,2.2),0,ao.z+p(-2.2,2.2)),V.to.y=Math.max(n(V.to.x,V.to.z),Sl)+p(.85,1.5),q>te.dur-2&&(V.to.y+=6),V.t0=x,V.dur=.24+.1*V.to.distanceTo(V.from),V.hold=s()<.3?p(.12,.4):p(.7,2.6),V.look=p(-1.1,1.1)}let Me=1-Math.pow(1-Math.min(1,le),2.4),Ne=kn(1,1.6,le);V.pos.lerpVectors(V.from,V.to,Me),h(V.pos.x,V.pos.z);let Xe=x*(1.3+.23*fe)+fe*2.1;V.pos.x+=Ne*(.1*b.x+.05*Math.sin(Xe)),V.pos.z+=Ne*(.1*b.z+.05*Math.sin(Xe*.81+1)),V.pos.y+=Ne*(.035*Math.sin(Xe*1.37)+.008*Math.sin(x*11+fe));let kt=V.to.x-V.from.x,At=V.to.z-V.from.z;if(kt*kt+At*At>1e-6){let ao=Math.atan2(-kt,-At)+(le>1.35?V.look:0);V.yaw+=Math.atan2(Math.sin(ao-V.yaw),Math.cos(ao-V.yaw))*(1-Math.exp(-O*(le>1?5:14)))}let et=le>0&&le<1.2?Math.sin(le/1.2*6.283):0;l.pose(V.id,V.pos.x,V.pos.y,V.pos.z,V.yaw,.12*Math.sin(x*2.1+fe)*Ne,-.3*et,1,Math.max(0,Math.min(1,q/.25,(te.dur-q)/.8)))})}let Q=!1;function ce(O){Q=O}let pe=`
    vec2 q = (p - .5) * 2.; float saw = abs(fract(q.y * 7. + abs(q.x) * 1.5) - .5), rib = q.x - .10 * sin(q.y * 2.2), lit = step(0., rib);
    float d = abs(rib) / (.60 * (1. - q.y * q.y) * (1. - .25 * q.y) + .07 * saw + .001), stem = step(q.y, -.80) * (1. - smoothstep(.03, .03 + 2. * aa, abs(rib)));
    o.a = max((1. - smoothstep(1. - aa * 4., 1. + aa * 4., d)) * step(-.90, q.y), stem);
    float fine = 1. - smoothstep(.02, .10, aa), vein = max(1. - smoothstep(.02, .06, abs(rib)), .5 * (1. - smoothstep(.03, .10, abs(fract(q.y * 3.5 - abs(rib) * 1.6) - .5)))) * fine;
    float dry = step(1.15, d + .55 * sin(q.y * 9. + rib * 5.) * .5 + .4 * q.y);
    o.rgb = uColor * mix(vec3(.62, .66, .74), vec3(1.22, 1.16, .98), lit); o.rgb = mix(o.rgb, o.rgb * vec3(1.25, .72, .45), .8 * dry); o.rgb = mix(o.rgb, uColor * 1.5, .55 * vein);`,ge=Array.from({length:5},()=>{let O=Pv(pe),q=new We(new xo(.13,.21),O);return q.visible=!1,e.add(q),{l:q,m:O,st:null}}),de=p(60,180);function j(O){let q=ge.find(Me=>!Me.st);if(!q)return;let V=p(0,Math.PI*2),fe=Ba.r*Math.sqrt(s()),le=O||new K(Ba.c.x+Math.cos(V)*fe,p(Ba.y0,Ba.y1),Ba.c.z+Math.sin(V)*fe);q.st={t0:x,p0:le.clone(),fall:p(.55,.85),sway:p(.25,.5),per:p(1.3,2.2),ph:p(0,6),a:p(0,6.283),turn:p(-1.1,1.1),tilt:p(.7,1.15),drift:new Se(p(-.1,.12),p(-.12,.12)),gone:new Se,landed:-1,lie:new Dt},q.m.uniforms.uColor.value.set(s()<.6?"#7d9a3c":s()<.5?"#b7a640":"#a7863a"),q.l.visible=!0,q.l.position.copy(le)}let oe=0,ie=new K,ke=new K(0,1,0),ye=new Dt,He=new Dt().setFromAxisAngle(new K(1,0,0),-Math.PI/2);function Le(){let O=Math.min(.1,Math.max(0,x-oe));oe=x,!o&&x>=de&&(t.position.distanceTo(Ba.c)<70&&j(),de=x+p(120,300)),ge.forEach(q=>{let V=q.st;if(!V)return;let fe=x-V.t0;if(V.landed<0){let le=V.p0.y-V.fall*fe;h(q.l.position.x,q.l.position.z),V.gone.x+=(V.drift.x+1.5*b.x)*O,V.gone.y+=(V.drift.y+1.5*b.z)*O;let Me=fe*6.283/V.per+V.ph,Ne=Math.sin(Me),Xe=kn(0,.8,fe),kt=Math.cos(V.a+.25*fe*V.turn),At=Math.sin(V.a+.25*fe*V.turn),et=V.p0.x+V.gone.x+V.sway*Xe*Ne*kt,ao=V.p0.z+V.gone.y+V.sway*Xe*Ne*At,Fn=n(et,ao)+.03;le+=.45*V.sway*Xe*Ne*Ne,q.l.position.set(et,Math.max(le,Fn),ao),q.l.quaternion.setFromAxisAngle(ie.set(-At,0,kt),V.tilt*Xe*(Ne+.18*Math.sin(Me*2.7))).multiply(ye.setFromAxisAngle(ke,V.ph+V.turn*fe+.5*Ne)).multiply(He),le<=Fn&&(V.landed=x,V.lie.setFromAxisAngle(ie,p(-.25,.25)).multiply(ye).multiply(He))}else{let le=(x-V.landed)/6;q.l.quaternion.slerp(V.lie,1-Math.exp(-O*9)),q.m.uniforms.uAlpha.value=1-kn(.5,1,le),le>1&&(q.st=null,q.l.visible=!1,q.m.uniforms.uAlpha.value=1)}})}let Ee=null,ze=null,Re=null,Ue=!1,Ge=!1,Ke=!1,Ut=p(6,12),lt={get flying(){return Ue},get gulls(){return Ee},others:!1,day(O){Ee?.day(O)},lit(O){lt.by=O,Ee?.lit(O)},by:null},Nt=()=>{ze||=xt(()=>import("./island-gulls-PXUDGICF.js"),"the gulls").then(({createIslandGulls:O})=>{Ee=O({scene:e,camera:t,phone:a,rand:s,...Re}),Ee.lit(lt.by)}).catch(O=>console.warn("the gulls did not load; none fly",O))};function Vt(){if(!(!Re||o&&!Ke)){if(!Ee){(Ge||x>Ut-4)&&Nt();return}!Ue&&Ee.ready&&(Ge||x>=Ut&&!Q&&!lt.others)&&(Ge=!1,Ue=!0,Ee.start(x)),!Ee.update(x,lt.others)&&Ue&&(Ue=!1,Ut=x+p(25,50))}}for(let O of[l.mesh,l.wings])O.userData.soon=!0;let Do=null,On=null,Cn=!1;function gn(){let O=t.position,q=(!o||Cn)&&!Q&&O.x>0&&O.x<42&&O.y<9&&Math.abs(O.z)<21;q&&$o(),Do?.update(x,q)}function $o(){return On||=xt(()=>import("./seeds-GWU4HUGW.js"),"the seeds").then(({createSeeds:O,SEEDS:q})=>{let V=Hu(361),fe=[];for(let le=0;le<q[a?"light":"full"];le++){let Me=12+17*V(),Ne=15*V()-8,Xe=n(Me,Ne);Xe>.2&&fe.push(Me,Xe+.22,Ne)}return fe.length?(Do=O(fe,{wind:i,all:l.all}),Do.points.visible=!1,e.add(Do.points),Do.points):null}).catch(O=>(console.warn("no seeds fly",O),null))}function nr(O){l.held||(l.clock.value=x%512,J(O),ee(),l.show())}function Zr(O){o||(x+=O),gn(),nr(O),Le(),Vt()}function Qs(O,q){O==="seeds"?(Cn=!0,gn()):O==="butterflies"?E(q&&new K(...q)):O==="settle"?u.forEach((V,fe)=>{let le=g.filter(Ne=>Ne[3]>1);q&&le.sort((Ne,Xe)=>M(Ne,q)-M(Xe,q));let Me=le.at((fe*5+3)%11);Me&&(z=!0,V.goal=new K(Me[0],Me[1],Me[2]),V.pos.set(Me[0],Me[1]+.012,Me[2]),V.yaw=fe*2.1,A(V,Me),V.sat=.001,V.stay=1e6,V.pos.y=Me[1])}):O==="dragonflies"?X(q&&new K(...q)):O==="leaf"?j(q&&new K(...q)):O==="flock"?(Ge=Ke=!0,Vt()):O==="gull"&&(Ke=!0,Nt(),Ee?.visit.now(x))}function Qr(O){x+=O,gn(),nr(O),Le(),Vt()}return{update:Zr,show:Qs,step:Qr,sow:$o,setQuiet:ce,overPost(O){Re=O},setKeepOut(O){w=O},setPerches(O){g=O},insects:l,get t(){return x},parts:{flies:u,darters:re,leaves:ge,flock:lt}}}var Nu=`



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
`;function Wi(e,t){let[n,o]=t.transition,a=Math.max(0,Math.min(1,(e-n)/(o-n)));return e*(1-t.reduction*a*a*(3-2*a))}function Ov(e,t,n){let o=n.originalGround,a=Math.max(0,Math.min(o.N-1,(e-o.x0)/o.cw-.5)),i=Math.max(0,Math.min(o.N-1,(t-o.z0)/o.ch-.5)),r=Math.min(o.N-2,Math.floor(a)),s=Math.min(o.N-2,Math.floor(i)),p=a-r,x=i-s,d=o.h[s*o.N+r],c=o.h[s*o.N+r+1],f=o.h[(s+1)*o.N+r],l=o.h[(s+1)*o.N+r+1];return(d+(c-d)*p)*(1-x)+(f+(l-f)*p)*x}function Pu(e,t,n){if(e.userData.terrainProfile===n.version){console.info("terrain: baked profile "+n.version);return}e.updateMatrixWorld(!0);for(let[i,r]of Object.entries(n.offsets)){let s=e.getObjectByName(i);if(!s)throw Error("Missing grounded landmark: "+i);let p=new t.Vector3(0,r,0);if(s.parent){let x=s.parent.matrixWorld.clone().invert();p.applyMatrix3(new t.Matrix3().setFromMatrix4(x))}s.position.add(p)}e.updateMatrixWorld(!0);let o=e.getObjectByName("WEB_island");if(!o)throw Error("Missing island");let a=new t.Vector3;o.traverse(i=>{if(!i.isMesh)return;let r=i.material.name==="WEB_island_mat",s=i.matrixWorld.clone().invert(),p=i.geometry.attributes.position;for(let x=0;x<p.count;x++){if(a.fromBufferAttribute(p,x).applyMatrix4(i.matrixWorld),r)a.y=Wi(a.y,n);else{let d=Ov(a.x,a.z,n);a.y+=Wi(d,n)-d}a.applyMatrix4(s),p.setXYZ(x,a.x,a.y,a.z)}p.needsUpdate=!0,r&&i.geometry.computeVertexNormals(),i.geometry.computeBoundingBox(),i.geometry.computeBoundingSphere()}),e.userData.terrainProfile=n.version}var Ha={full:-.015,phone:-.05,view:-.1},Cv=[[.1,10.1,.62],[1.2,9.05,.6],[1.75,10.3,.56],[-.8,9.15,.56],[.85,8,.56]],Ou=`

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
  ${Cv.map(([e,t,n])=>`{ vec2 q=(at-vec2(${e.toFixed(2)},${t.toFixed(2)}))/${n.toFixed(2)}; q=vec2(.82*q.x-.57*q.y,1.5*(.57*q.x+.82*q.y)); best=min(best,dot(q,q)); }`).join(`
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
`,Cu=`
vec3 crownTone(vec3 belly,float lit){

  vec3 c=mix(mix(vec3(.0050,.0135,.0095),belly,smoothstep(-.90,-.66,lit)),mix(vec3(.050,.106,.043),vec3(.096,.116,.026),smoothstep(-.24,-.10,lit)),smoothstep(-.38,-.24,lit));
  c=mix(c,vec3(.268,.290,.044),smoothstep(-.02,.12,lit));
  return mix(c,vec3(.455,.440,.060),smoothstep(.38,.52,lit));
}
`;var El={_broot:0,_bmeta:3,_sroot:6,_smeta:9,_leaf_pivot:12,_leaf_axis:15,_leaf_seed:18},Ml=new Map,kl=(e,t)=>!!(e.attributes[t]||e.userData.treeRows&&t in El);function Fu(e,t){let n=e.attributes[t],o=e.userData.treeRows;if(n)return n;if(!o||!(t in El))return null;let a=El[t],{rows:i,ids:r}=o,s=(p,x)=>i[r.getX(p)*20+a+x];return{count:r.count,getX:p=>s(p,0),getY:p=>s(p,1),getZ:p=>s(p,2)}}function Iu(e,t,n){if(Ml.get(t)?.rows!==n){let a=Math.ceil(n.length/4/1024),i=new Float32Array(1024*a*4);i.set(n);let r=new yo(i,1024,a,jo,ti);r.magFilter=r.minFilter=po,r.needsUpdate=!0,Ml.set(t,{rows:n,uniforms:{uTreeTab:{value:r},uTreeTabW:{value:1024}}})}e.userData.treeTable=t,e.userData.treeRows={rows:n,ids:e.attributes._tree_id}}var zl=e=>e.userData.treeRows?Ml.get(e.userData.treeTable).uniforms:null;var Ll=[0,2,3,0,3,4,0,4,1,0,6,5,0,7,6,0,1,7],Fv=[0,3,4,0,4,1,0,7,6,0,1,7],Iv=[0,3,1,0,1,6],Tl=.72,Po=[Ll,Fv,Iv],nn=Ll.length,qu=nn/3;function Gu(e,t){let n=0,o=e.length*qu;for(;n<o;){let a=n+o>>1;e[a/qu|0]>t?o=a:n=a+1}return n*3}function Uu(e,t,n){let o=e.index.array,a=o.length/nn;if(!a||a>65536||!Number.isInteger(a))return null;let i=new Uint32Array(a),r=new Float32Array(a);for(let u=0;u<a;u++){let b=u*nn,h=o[b];for(let y=1;y<nn;y++)if(o[b+y]!==h+Ll[y])return null;let S=Math.min(4095,Math.max(0,t(h)*4096|0));i[u]=S<<16|u}i.sort();for(let u=0;u<a;u++)r[u]=t(o[(i[u]&65535)*nn]);let s=Gu(r,n),p=s/nn,x=[],d=0,c=Math.ceil(p*Tl),f=u=>u===2?c:p;Po.forEach((u,b)=>{x.push(d),d+=f(b)*u.length});let l=new o.constructor(d);for(let u=0;u<p;u++){let b=o[(i[u]&65535)*nn];Po.forEach((h,S)=>{if(u<f(S))for(let y=0;y<h.length;y++)l[x[S]+u*h.length+y]=b+h[y]})}return e.setIndex(new e.index.constructor(l,1)),{split:s,seeds:r,at:x,lasts:c}}function Rl(e,{split:t,seeds:n,at:o,lasts:a},i,r,s){let p=Gu(n,i)/nn,x=s?2:Math.min(2,Math.floor(r)),d=Po[x].length,c=x<2&&p*nn===t?Math.floor(p*(r-x)):0;x===2?e.setDrawRange(o[2],Math.min(p,a)*d):e.setDrawRange(o[x]+c*d,(p-c)*d+(c?Math.min(c,x===1?a:c)*Po[x+1].length:0))}var{sin:Yn,cos:Pi,min:Oi,max:Wa,abs:Bl,hypot:Ci,PI:Vu,exp:qv,log:by,floor:$u,round:xr}=Math,Fi=(e,t=0,n=1)=>Oi(n,Wa(t,e)),an=(e,t,n)=>e+(t-e)*n,Al=1/2048,Dl=[[7,9],[6,8],[6,8]],ju=[.165,.285],Gv=e=>()=>{e=e+1831565813|0;let t=Math.imul(e^e>>>15,1|e);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296},gr=(e,t)=>[e[1]*t[2]-e[2]*t[1],e[2]*t[0]-e[0]*t[2],e[0]*t[1]-e[1]*t[0]],yr=(e,t)=>e[0]*t[0]+e[1]*t[1]+e[2]*t[2],Ct=e=>{let t=Ci(e[0],e[1],e[2])||1;return[e[0]/t,e[1]/t,e[2]/t]};function Xu(e,t){let n=new DataView(t).getUint32(0,!0),o=JSON.parse(new TextDecoder().decode(new Uint8Array(t,4,n))),a=new Uint8Array(o.points*8),i=new Uint8Array(o.chains*8);e.decodeVertexBuffer(a,o.points,8,new Uint8Array(t,4+n,o.a)),e.decodeVertexBuffer(i,o.chains,8,new Uint8Array(t,4+n+o.a,o.b));let r=new Int16Array(a.buffer),s=new Uint16Array(i.buffer),p=[],x=0;for(let d=0;d<o.chains;d++){let c=[];for(let f=0;f<s[d*4];f++,x++)c.push([r[x*4]*Al+Yo[0]+1.5,r[x*4+1]*Al+Yo[1]+9,r[x*4+2]*Al+Yo[2],.001*qv(r[x*4+3]/4096)]);p.push({P:c,row:s[d*4+1],leafy:s[d*4+2]>0,hand:s[d*4+2]-1,lobe:s[d*4+3]})}return{lobes:o.lobes,rows:o.rows,chains:p}}var Ni=Ct([.84,.242,.485]);function Uv(e,t,n,o,a){let i=Gv(o*7919+17),r=e.P,s=r.length,p=r[s-1],x=l=>{let u=Oi(l*(s-1),s-1.001),b=$u(u);return[0,1,2].map(h=>an(r[b][h],r[b+1][h],u-b))},d=i()<.5?1:-1,c=Ct([(p[0]-t[0])/t[3]**2,(p[1]-t[1])/t[4]**2,(p[2]-t[2])/t[5]**2]),f=an(.82,1.18,i());for(let l=0;l<3;l++){let u=l>0,b=Dl[l][0]+$u(i()*(Dl[l][1]-Dl[l][0]+1)),h=u?an(.16,.44,i())+.3*(l-1):.3,S=x(h),y=u?S:x(.7),g=u?p:x(1),v=Ct([0,1,2].map(D=>(y[D]-n[D])/n[3])),w=Ct([0,1,2].map(D=>v[D]*.7+c[D]*.7)),_=Ct([0,1,2].map(D=>w[D]+Ni[D]*.22+(D===1?.42:0)+(i()-.5)*.5)),k=Ct([0,1,2].map(D=>g[D]-S[D])),z=[0,1,2].map(D=>k[D]*(u?.35:1)+w[D]*.25+(D===1?-.42:0)+(D===0?.16:0)),E=(D=>{let L=yr(D,_);return Ct(D.map((N,W)=>N-_[W]*L))})(z),M=gr(_,E),T=u?Ct(E.map((D,L)=>D*.55+M[L]*d*(l===1?.85:-.85))):E,R=gr(_,T);for(let D=0;D<b;D++){let L=D===b-1,N=D/(b-1),W=L?0:D%2?1:-1,B=u?(N-.5)*2.1:W*an(1.02,.52,N),C=u?S.map(($,ae)=>$+T[ae]*.035*i()):x(an(h,1,N)),I=(i()-.5)*.75,A=Pi(B+(i()-.5)*.26),H=Yn(B+(i()-.5)*.26),F=Ct([0,1,2].map($=>T[$]*A+R[$]*H+_[$]*(.04+.1*i())+($===1?-.16:0))),P=[0,1,2].map($=>_[$]-R[$]*(W*.12+I)+(i()-.5)*.22),G=yr(P,F),U=Ct(P.map(($,ae)=>$-F[ae]*G));a({at:C,axis:F,normal:U,long:an(ju[0],ju[1],i())*f*(L?1.15:1-.16*Bl(N-.45)),wide:an(.28,.37,i()),seed:i(),bend:an(.15,.6,i()),fold:an(.06,.26,i()),out:w,mid:y})}}}var Ku=Ct([Ni[0],Ni[1]+.75,Ni[2]]),Vv=(e,t)=>{let n=9;for(let o of t)n=Oi(n,Ci((e[0]-o[0])/o[3],(e[1]-o[1])/o[4],(e[2]-o[2])/o[5]));return Fi((.9-n)/.34)},$v=(e,t,n)=>{let o=[(e[0]-t[0])/t[3],(e[1]-t[1])/t[4],(e[2]-t[2])/t[5]],a=n?[0,1,2].map(i=>(e[i]-n[i])/n[3]):[0,0,0];return Fi(yr(o,Ku)*.85+yr(a,Ku)*.72,-1,1)},jv=Ct([-.7,.7,-.1]),Kv=(e,t)=>Fi(yr([0,1,2].map(n=>(e[n]-t[n])/t[n+3]),jv),-1,1),Xv=(e,t)=>xr((t*.5+.5)*255)*4+e,rn={along:[0,1,.12,.4,.74,.12,.4,.74,.04,.25,.58,.88,.04,.25,.58,.88],across:[0,0,-.62,-1,-.64,.62,1,.64,-.36,-.9,-.9,-.36,.36,.9,.9,.36]};function Yv(e,t){let n=[];for(let o of e)if(o.leafy){let a=n[o.hand]||={s:[0,0,0],n:0,tips:[],lobe:t[o.lobe]},i=o.P.at(-1);for(let r=0;r<3;r++)a.s[r]+=i[r];a.n++,a.tips.push(i)}return n.map(o=>{let a=o.s.map(p=>p/o.n),i=o.lobe,r=Ct([0,1,2].map(p=>(a[p]-i[p])/i[p+3]**2)),s=.3;for(let p of o.tips)s=Wa(s,Ci(p[0]-a[0],p[1]-a[1],p[2]-a[2]));return[...a.map((p,x)=>p-r[x]*.22*s-(x===1?.06:0)),s+.06]})}function Zv({chains:e,lobes:t,rows:n},o=1){let a=[],i=Yv(e,t);e.forEach((b,h)=>{b.leafy&&Uv(b,t[b.lobe],i[b.hand],h,S=>{S.seed<=o&&a.push({...S,row:b.row,lobe:t[b.lobe],hand:i[b.hand]})})});let r=a.length,s=Po[0],p=rn.along.length,x=new Float32Array(r*p*3),d=new Int8Array(r*p*4),c=new Uint16Array(r*p*2),f=new Uint16Array(r*p),l=new Uint32Array(r*s.length),u=new Float32Array((n.length+r)*20);return n.forEach((b,h)=>u.set(b,h*20)),a.forEach((b,h)=>{let{at:S,axis:y,normal:g,long:v,wide:w,bend:_,fold:k}=b,z=gr(y,g),m=n.length+h,E=m*20,M=Vv(b.mid,t);u.set(n[b.row],E),u.set(S,E+12),u.set(y,E+15),u[E+18]=b.seed,u[E+19]=Xv(Wa(-1,$v(b.mid,b.lobe,b.hand)-.95*M),Wa(-1,Kv(b.mid,b.lobe)-.55*M));for(let T=0;T<p;T++){let R=h*p+T,D=rn.along[T],L=rn.across[T],N=_*D,W=Pi(N),B=Yn(N),C=v*w*Bl(L),I=Math.sign(L);for(let A=0;A<3;A++)x[R*3+A]=S[A]+v*D*(y[A]*W-g[A]*B*.55)+z[A]*I*C*Pi(k)+g[A]*C*Yn(k),d[R*4+A]=xr(Fi((g[A]*W+y[A]*B)*.94-z[A]*I*Yn(k),-1,1)*127);c[R*2]=xr((L*.5+.5)*65535),c[R*2+1]=xr(D*65535),f[R]=m}for(let T=0;T<s.length;T++)l[h*s.length+T]=h*p+s[T]}),{n:r,position:x,normal:d,uv:c,id:f,index:l,table:u}}function Qv({chains:e},t=!1){let n=[],o=[],a=[],i=[],r=[],s=[],p=[],x=[],d=0;for(let c of e){let f=c.P[0][3],l=t?f>.1?9:f>.045?6:f>.016?4:3:f>.1?14:f>.045?9:f>.016?6:3,u=t&&c.leafy?[c.P[0],c.P.at(-1)]:c.P,b=u.length,h=null,S=0;for(let y=0;y<b;y++){let g=u[Wa(0,y-1)],v=u[Oi(b-1,y+1)],w=Ct([v[0]-g[0],v[1]-g[1],v[2]-g[2]]);h||(h=Bl(w[1])<.9?[0,1,0]:[1,0,0]);let _=Ct(gr(w,h)),k=gr(_,w);h=k,y&&(S+=Ci(u[y][0]-u[y-1][0],u[y][1]-u[y-1][1],u[y][2]-u[y-1][2]));for(let z=0;z<=l;z++){let m=z/l*2*Vu,E=Pi(m),M=Yn(m),T=u[y][3]*(f>.045?1+.07*Yn(3*m+S*1.7)+.05*Yn(5*m-S*2.3):1);for(let R=0;R<3;R++){let D=_[R]*E+k[R]*M;n.push(u[y][R]+D*T),o.push(xr(D*127))}o.push(0),a.push(z/l*2*Vu*Wa(.05,f)*.97,S*.16),i.push(c.row),r.push(u[y][3]),s.push(36+E*f,9.6+S*1.05+c.row*1.3,M*f)}if(y)for(let z=0;z<l;z++){let m=d+(y-1)*(l+1)+z,E=m+l+1,M=[m,m+1,E,E,m+1,E+1];p.push(...M),f>.02&&x.push(...M)}}d+=b*(l+1)}return{position:Float32Array.from(n),normal:Int8Array.from(o),uv:Float32Array.from(a),id:Uint16Array.from(i),girth:Float32Array.from(r),grain:Float32Array.from(s),near:Uint32Array.from(p),far:Uint32Array.from(x)}}function Yu(e,{keep:t,phone:n}){let o=Zv(e,t),a=Qv(e,n),i=new Qe,r=new Qe,s=(p,x,d,c,f=!1)=>p.setAttribute(x,new we(d,c,f));s(i,"position",a.position,3),s(i,"normal",a.normal,4,!0),s(i,"uv",a.uv,2),s(i,"_tree_id",a.id,1),s(i,"_girth",a.girth,1),s(i,"color",Uint8Array.from({length:a.girth.length*4},(p,x)=>x%4===3?255:Uf[x%4]*255*Vf(a.position[(x>>2)*3+1])),4,!0),s(i,"_grain",a.grain,3),i.setIndex(new we(a.near,1)),s(r,"position",o.position,3),s(r,"normal",o.normal,4,!0),s(r,"uv",o.uv,2,!0),s(r,"_tree_id",o.id,1),r.setIndex(new we(o.index,1));for(let p of[i,r])Iu(p,"crown",o.table),p.computeBoundingBox(),p.computeBoundingSphere();return{wood:i,leaf:r,far:new we(a.far,1),box:new Ye(new K(...Yo)).union(i.boundingBox).union(r.boundingBox),leaves:o.n}}var Na=[2,0,8,3,2,9,4,3,10,1,4,11,0,5,12,5,6,13,6,7,14,7,1,15],Zu=4.5,Qu=2600,Ii=Na.reduce((e,t,n)=>{if(n%3||n>=12)return e;let[o,a,i]=Na.slice(n,n+3),r=s=>((s[o]+s[a])/2/s[i]).toFixed(4);return e.push(`${r(rn.across)},${r(rn.along)}`),e},[]);function Jv(e,t,n,o){let a=e.length/3,i=[],r=new Uint32Array(33),s=n,p=x=>{let d=e[x*3]-t.x,c=e[x*3+1]-t.y,f=e[x*3+2]-t.z;return d*d+c*c+f*f};for(let x=0;x<a;x++){let d=Math.sqrt(p(x))/n;d<1&&r[Math.floor(d*32)+1]++}for(let x=1,d=0;x<33;x++){if(d+r[x]>o){s=n*(x-1+(o-d)/r[x])/32;break}d+=r[x]}for(let x=0;x<a&&i.length<o;x++)p(x)<s*s&&i.push(x);return i.reach=s,i}var Hl={value:0},Ju=`uniform float uLeafRim;
vec3 leafRim(int id,vec3 p,vec3 at,vec3 axis){
  int c=id&15; if(c<8) return p;
  c&=3; vec2 k=c==0?vec2(${Ii[0]}):c==1?vec2(${Ii[1]}):c==2?vec2(${Ii[2]}):vec2(${Ii[3]});
  k=mix(k,vec2(1.),1.-smoothstep(.6,1.,distance(at,cameraPosition)/max(uLeafRim,.01)));
  vec3 v=p-at, a=axis*dot(v,axis); return at+a*k.y+(v-a)*k.x;
}
`;function ed(e,t=Hl){let n=e.geometry,o=rn.along.length,{rows:a,ids:i}=n.userData.treeRows,r=i.count/o,s=new Float32Array(r*3);for(let u=0;u<r;u++){let b=i.getX(u*o)*20+12;for(let h=0;h<3;h++)s[u*3+h]=a[b+h]}let p=new Qe,x=new we(new Uint32Array(Qu*Na.length),1);Object.assign(p.attributes,n.attributes),p.userData={...n.userData,dynamic:!0},p.setIndex(x),p.boundingSphere=n.boundingSphere,p.boundingBox=n.boundingBox,p.setDrawRange(0,0);let d=new We(p,e.material),c=new K,f=new K(1e6,0,0);d.name="leaf rims",d.visible=!1,d.castShadow=!1,d.receiveShadow=e.receiveShadow,d.renderOrder=e.renderOrder,e.add(d);let l=0;return{mesh:d,update(u){if(e.worldToLocal(c.copy(u.position)),c.distanceTo(p.boundingSphere.center)>p.boundingSphere.radius+Zu){d.visible=!1,f.x=1e6,t.value=0;return}let b=f.x===1e6;if(c.distanceToSquared(f)<.04){t.value+=(l-t.value)*(l<t.value?1:.1);return}f.copy(c);let h=Jv(s,c,Zu,Qu),S=x.array,y=0;for(let g of h)for(let v of Na)S[y++]=g*o+v;l=h.reach-.2,t.value=b?l:Math.min(l,t.value+.1*Math.max(0,l-t.value)),p.setDrawRange(0,y),d.visible=y>0,x.clearUpdateRanges(),x.addUpdateRange(0,y),x.needsUpdate=!0}}}var wr=e=>{let t=String(+e.toFixed(4));return t.includes(".")?t:t+"."},br={from:.1,leaves:.78,light:.7,first:.18};var ky=[[-.37,.78,.5],[-1.12,.98,.48],[-.72,.78,.44]].map(([e,t,n])=>[Math.cos(t)*Math.cos(e),Math.sin(t),Math.cos(t)*Math.sin(e),n]),td=`float inUnder(){ float hem=8.1-cameraPosition.y; return smoothstep(.10,.21,hem/length(vec3(cameraPosition.x-30.2,hem,cameraPosition.z+3.))); }
`,od=td+`
float leafUnder(vec3 at){
  float steep=smoothstep(${wr(br.from)},${wr(br.leaves)},normalize(at-cameraPosition).y)*inUnder();
  return 1.-.24*steep*(1.-smoothstep(7.5,8.9,at.y));
}
`,nd=`float crownThrough(float thin,float shell,float clump,float sky,float stroke,float r2){ return clamp(.50*thin+.34*shell+.26*clump+.14*sky+.80*(stroke-.5)+.07*(r2-.5)-.02,0.,1.); }
`,ad=td+`
vec3 crownUnder(vec3 col,float value,float up,float through_,float r1,float r2){
  float in_=inUnder(), steep=smoothstep(${wr(br.from)},${wr(br.light)},up)*in_;
  vec3 lit=mix(vec3(.0085,.0260,.0165),mix(vec3(.040,.104,.040),vec3(.092,.126,.022),smoothstep(.36,.42,through_)),smoothstep(.22,.30,through_)); lit=mix(lit,vec3(.262,.318,.046),smoothstep(.46,.60,through_))*(.90+.20*r1);
  col=mix(col,max(col,lit),mix(${wr(br.first)}*in_,1.,steep)*(1.-smoothstep(.30,.70,value)));
  return mix(col,vec3(.285,.360,.052)*(.86+.28*r2),.88*steep*smoothstep(.42,.80,value));
}
`;var Pa={shade:[30,84,74],middle:[92,160,66],lit:[208,214,84],much:[.6,.55],lift:.14},Wl=e=>{let t=e.map(o=>((o/255+.055)/1.055)**2.4),n=.2126*t[0]+.7152*t[1]+.0722*t[2];return`vec3(${t.map(o=>(o/n).toFixed(4))})`},rd=`varying vec4 vLeafShade, vLeafThrough, vLeafOwn, vLeafLie;
`,ex=`uniform vec3 uCanopyC[6]; uniform vec3 uCanopyR[6]; uniform vec3 uCanopyRight; uniform vec3 uCanopyDepth;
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
`,Nl="near=1.-smoothstep(14.,56.,away)",tx=e=>typeof e=="number"?e.toFixed(3):e,Pl=(e,t)=>`{
  vec3 at=_leaf_pivot, turned=inverseTransformDirection(normalize(transformedNormal),viewMatrix);
  vec3 sunDir=normalize(mix(vec3(.840,.242,.485),uOilSun,uOilLive)), key=normalize(sunDir+vec3(0.,.6,0.)), way=normalize(at-cameraPosition);
  float seed=_leaf_seed, r1=fract(seed*13.37), r2=fract(seed*47.11+.31), away=distance(at,cameraPosition), ${Nl}, against=smoothstep(.30,.88,dot(way,sunDir));

  float both=treeRow(4).w, step_=floor((both+2.)*.25), clump=both-4.*step_, sky=step_/127.5-1.;

  float side=dot(normalize(at-vec3(uTreeC.x,uTreeBase+.72*uTreeH,uTreeC.y)),normalize(sunDir+vec3(0.,.8,0.)));
  float shell=1.,fine=0.,back=0.,skin=0.,skyFace=smoothstep(-.57,.63,turned.y); vec4 paint=textureLod(uGardenBrush,vec2(at.x+.48*at.z,at.y-.31*at.z)*.24,1.);
  if(near>0.||against>0.) shell=pow(canopyTransmission(at,sunDir),.7);
  if(near>0.) {
    float facing=clamp(dot(turned,key)*.5+.5,0.,1.);
    fine=near*(.40*(facing-.5)+.24*(shell-.5)+.12*(skyFace-.5)+.10*(paint.r-.5)+.07*(r1-.5)+.13*smoothstep(.20,.62,way.y)+(${tx(e)}));
    back=near*smoothstep(.02,.50,dot(turned,way)); skin=canopySkin(at)*skyFace*skyFace*(.3+1.4*r1);
  }
  vLeafShade=vec4(crownBelly(at,side,clump,sky,r2),crownLit(at,side,clump,r2,fine));
  float thin=way.y>-.2||against>0.?crownThin(at,way):0.;
  vLeafThrough=vec4(near>0.&&way.y>-.2?min(crownThrough(thin,shell,clump,sky,paint.r,r2),1.-.58*crownHold(at)):0.,way.y,clamp(smoothstep(-.10,1.02,thin)+.42*(paint.r-.5)+.30*(r2-.5)+.36*clump,0.,1.),against);
  vLeafOwn=vec4(uv.x*2.-1.,uv.y,seed+2.*crownFound(at,r1),treeGust(at,0.));
  vLeafLie=vec4(back,near,skin,1.);
${t?`  if(away<80.) vLeafLie.w=pointShadeFast(vShCoord.xyz/vShCoord.w);      // (past it the painting has it)
`:""}}
`,ox=e=>`{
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

  if(uLeafDay>0.) { float l=dot(col,vec3(.2126,.7152,.0722)); vec3 film=mix(mix(${Wl(Pa.shade)},${Wl(Pa.middle)},smoothstep(.055,.13,l)),${Wl(Pa.lit)},smoothstep(.16,.30,l)); col=mix(col,l*film,uLeafDay*mix(${Pa.much[0].toFixed(2)},${Pa.much[1].toFixed(2)},smoothstep(.07,.20,l)))*(1.+${Pa.lift.toFixed(2)}*uLeafDay*smoothstep(.10,.28,l)); }
  outgoingLight=col;
}
`;function id(e,{volume:t,sun:n,live:o,points:a,read:i,asked:r}){Object.assign(e.uniforms,{uLeafRim:Hl,uLeafDusk:Bt,uLeafGold:ci,uLeafDay:li,uOilSun:n,uOilLive:o,uCanopyC:t.centers,uCanopyR:t.radii,uCanopyRight:t.right,uCanopyDepth:t.depth}),e.vertexShader=(a?`#define SHADE_AT_POINTS
`:"")+`uniform vec3 uOilSun; uniform float uOilLive; uniform sampler2D uGardenBrush;
`+rd+ex+Ou+od+nd+Ju+(a?r:"")+e.vertexShader.replace("1.06 * uLeafScale *",()=>"1.06 * uLeafScale * leafUnder(_leaf_pivot) *").replace("(wpos-_leaf_pivot)",()=>"(leafRim(gl_VertexID,wpos,_leaf_pivot,_leaf_axis)-_leaf_pivot)").replace("#include <project_vertex>",()=>Pl(a?Ha.phone:Ha.full,a)+`
#include <project_vertex>`),e.fragmentShader=`uniform float uLeafDusk, uLeafGold, uLeafDay;
`+(a?"":i)+rd+Cu+ad+e.fragmentShader.replace("#include <opaque_fragment>",()=>ox(a)+`
#include <opaque_fragment>`)}var Ft=512,nx={oak:{ground:"92,79,70",tones:["52,42,36","72,60,52","92,79,70","116,101,89","134,117,103","106,95,92","120,95,72"],knots:[[104,98,15],[432,268,12],[72,384,10]],cracks:[[330,44,300],[390,118,190],[250,168,250],[110,282,240],[330,414,260]]},timber:{ground:"165,140,101",tones:["138,117,83","153,130,93","165,140,101","173,147,107","157,136,99","180,153,112","146,127,92"],knots:[],cracks:[],worn:46,bare:["212,168,121","198,156,112","224,184,138","118,96,68"]}},ax=[[150,150,330,7,15,.3],[560,90,250,2,4.5,.42],[1700,40,170,.6,1.5,.55]],sd=e=>e-Ft*Math.round(e/Ft);function rx(e,t){let{ground:n,tones:o,knots:a,cracks:i,worn:r=0,bare:s}=nx[t],p=756,x=()=>(p=Math.imul(p,1664525)+1013904223>>>0)/4294967296,d=(l,u)=>l+(u-l)*x(),c=(l,u)=>{let b=u;for(let[h,S,y]of a){let g=sd(l-h)/(y*3.4),v=sd(u-S);b+=Math.sign(v||1)*y*1.05*Math.exp(-g*g)*Math.exp(-Math.abs(v)/(y*1.7))}return b},f=(l,u,b)=>{for(let h of[-Ft,0,Ft])for(let S of[-Ft,0,Ft])if(!(l.every(([y,g])=>y+h<-20||g+S<-20)||l.every(([y])=>y+h>Ft+20)||l.every(([,y])=>y+S>Ft+20))){e.beginPath(),l.forEach(([y,g],v)=>e.lineTo(y+h,g+S-u(v)/2));for(let y=l.length-1;y>=0;y--)e.lineTo(l[y][0]+h,l[y][1]+S+u(y)/2*b);e.fill()}};e.fillStyle=`rgb(${n})`,e.fillRect(0,0,Ft,Ft);for(let[l,u,b,h,S,y]of ax)for(let g=0;g<l;g++){let v=x()*Ft,w=x()*Ft,_=d(u,b),k=d(h,S),z=(x()-.5)*5,m=9;e.fillStyle=`rgba(${o[Math.floor(x()*o.length)]},${(y*d(.55,1)).toFixed(2)})`,f(Array.from({length:m+1},(E,M)=>{let T=v+(M/m-.5)*_;return[T,c(T,w+z*(M/m-.5))]}),E=>k*Math.sin(Math.PI*(.06+.88*E/m))**.6,1)}for(let l=0;l<r;l++){let u=x()*Ft,b=x()*Ft,h=d(40,120),S=d(3,14);for(let y=0;y<26;y++){let g=x()+x()-1,v=x()+x()-1,w=d(10,62)*(1-.5*Math.abs(v)),_=d(.5,1.7),k=u+g*h,z=b+v*S;e.fillStyle=`rgba(${s[Math.floor(x()*s.length)]},${d(.35,.8).toFixed(2)})`,f(Array.from({length:6},(m,E)=>[k+(E/5-.5)*w,z+(x()-.5)*.7]),m=>_*Math.sin(Math.PI*(.08+.84*m/5)),1)}}for(let[l,u,b]of a)for(let h=5;h>0;h--)e.fillStyle=h>1?"rgba(52,41,35,.26)":"rgba(38,30,26,.6)",e.beginPath(),e.ellipse(l+h*.4,u,b*h*.22,b*h*.135,.06,0,7),e.fill();e.fillStyle="rgba(34,27,24,.86)";for(let[l,u,b]of i){let h=0,S=26,y=Array.from({length:S+1},(v,w)=>{let _=l+(w/S-.5)*b;return x()<.34&&(h+=(x()-.5)*3.4),[_,c(_,u+h+(w/S-.5)*9)]}),g=y.map((v,w)=>Math.max(.35,Math.sin(Math.PI*w/S)*d(.8,2.5)));f(y,v=>g[v],1)}}var Ol={};function ld(e){if(Ol[e])return Ol[e];let t=document.createElement("canvas");t.width=t.height=Ft,rx(t.getContext("2d"),e);let n=Ol[e]=new j0(t);return n.name="painted "+e,n.wrapS=n.wrapT=T0,n.colorSpace=ho,n}var De={keep:.8,least:.4,own:1.14,near:17,far:26,middle:[30.5,9.6,-3],round:[8,13],deep:[4.2,2.2],grown:.08,edge:[.03,.2],clear:[.07,.19]},ix=[...Po[0],...Na],sx=[0,9,13,9,14,13,9,10,14,10,15,14,10,11,15,11,1,15],lx=[ix,sx,Po[1],Po[2]],_r=12,Xt=256,gt=e=>{let t=String(e);return t.includes(".")?t:t+"."},Cl=e=>{let t=e>>2,n=t%(Xt/2)*2+(e&1);return(Math.floor(t/(Xt/2))*2+(e>>1&1))*Xt+n},cx=`ivec2(((i>>2)%${Xt/2})*2+(i&1),((i>>2)/${Xt/2})*2+((i>>1)&1))`,Sr=(e,t,n)=>{let o=Math.min(Math.max((n-e)/(t-e),0),1);return o*o*(3-2*o)},fx=`uniform vec3 uLeafView;
float leafSize(vec3 at,float seed,vec3 eye){
  float share=mix(uLeafView.x,${gt(De.least)},smoothstep(uLeafView.y,uLeafView.z,distance(at,eye))), more=(share-${gt(De.least)})/${gt(+(De.keep-De.least).toFixed(3))};
  return mix(uLeafScale,${gt(De.own)},more)*(seed<${gt(De.least)}?1.:clamp((share-seed)/${gt(De.grown)},0.,1.));
}
`;function ux(e){let t=Math.max(e-4.6,1.5)+De.deep[0];return{near:De.keep+(De.least-De.keep)*Sr(De.near,De.far,e),from:t,to:t+De.deep[1]}}var dx=(e,t)=>e.replace(/^[ \t]*#include <(?!common>)[^>]*>/gm,"").replace("#include <common>",()=>F0.common).replace(/\b(attribute|varying) /g,"")+fx+`
layout(location=0) out highp vec4 A; layout(location=1) out highp vec4 B; layout(location=2) out highp vec4 C; layout(location=3) out highp vec4 D;
uniform sampler2D uLeafRest, uLeafWanted; uniform vec3 uLeafEye; uniform float uLeafFirst;
#define cameraPosition uLeafEye
#define inverseTransformDirection(v,m) (v)
void main(){
  ivec2 c=ivec2(gl_FragCoord.xy);

  if(texelFetch(uLeafWanted,c,0).r<.5){ A=B=C=D=vec4(0.); return; }
  _tree_id=uLeafFirst+float(((c.y>>1)*${Xt/2}+(c.x>>1))*4+(c.y&1)*2+(c.x&1)); vec2 uv=vec2(.5); vec4 rest=texelFetch(uLeafRest,c,0);
  vec3 pivot=_leaf_pivot, anchor=treeAnchor(pivot); mat3 m=trunkRotation(anchor.y)*boughRotation()*shootRotation()*leafMotion(); vec3 now=moveTrunk(moveBranch(pivot),anchor), transformedNormal=m*rest.xyz;
  float w=.5*sqrt(max(.04,1.+m[0][0]+m[1][1]+m[2][2])), size=1.06*leafSize(pivot,_leaf_seed,uLeafEye)*leafUnder(pivot);

  float front=(mix(uLeafView.x,${gt(De.least)},smoothstep(uLeafView.y,uLeafView.z,distance(pivot,uLeafEye)))-${gt(De.least)})/${gt(+(De.keep-De.least).toFixed(3))};
  size*=mix(1.,smoothstep(${De.edge.map(gt)},abs(dot(rest.xyz,normalize(uLeafEye-pivot)))),front);

  float half_=(uLeafView.x-${gt(De.least)})/${gt(+(De.keep-De.least).toFixed(3))}, off=4.*half_*(1.-half_)*step(fract(_leaf_seed*91.7),${gt(De.clear[0])})*smoothstep(.45,.8,canopySkin(pivot));
  now+=off*${gt(De.clear[1])}*(.5+fract(_leaf_seed*37.3))*normalize(pivot-vec3(${De.middle.map(gt)}));
  vShCoord=uShMatrix*vec4(now+m*normalize(_leaf_axis)*.12,1.);
${Pl(t,!0).replace(/^\{/,"").replace(/\}\s*$/,"")}
  A=vec4(vec3(m[1][2]-m[2][1],m[2][0]-m[0][2],m[0][1]-m[1][0])/(4.*w),w)*sqrt(size); B=vec4(now-pivot,vLeafLie.w); C=vLeafShade;
  D=vec4(vLeafThrough.x,vLeafOwn.z>1.5?-1.-vLeafThrough.z:vLeafThrough.z,vLeafLie.x,floor(clamp(vLeafOwn.w,0.,1.)*63.)+min(vLeafLie.z*.5,.98));
}
`,mx=`#include <common>
#include <fog_pars_vertex>
attribute float _tree_id; varying vec4 vLeafShade, vLeafThrough, vLeafOwn, vLeafLie;
uniform highp sampler2D uLeafRest, uLeafSeat, uLeafA, uLeafB, uLeafC, uLeafD; uniform float uLeafFirst, uOilLive; uniform vec3 uOilSun;
void main(){
  int i=int(_tree_id-uLeafFirst+.5); ivec2 c=${cx}; vec4 seat=texelFetch(uLeafSeat,c,0), a=texelFetch(uLeafA,c,0), b=texelFetch(uLeafB,c,0), d=texelFetch(uLeafD,c,0);
  vec3 v=position-seat.xyz, to=seat.xyz-cameraPosition; float away=length(to), ${Nl}, found=step(d.y,-.5); to/=away;
  vec3 transformed=seat.xyz+b.xyz+v*(a.w*a.w-dot(a.xyz,a.xyz))+2.*(a.xyz*dot(a.xyz,v)+a.w*cross(a.xyz,v));
  vLeafShade=texelFetch(uLeafC,c,0); vLeafThrough=vec4(d.x,to.y,found>.5?-1.-d.y:d.y,smoothstep(.30,.88,dot(to,normalize(mix(vec3(.840,.242,.485),uOilSun,uOilLive)))));
  vLeafOwn=vec4(uv.x*2.-1.,uv.y,seat.w+2.*found,floor(d.w)/63.); vLeafLie=vec4(d.z,near,2.*fract(d.w),b.w);
  vec4 mvPosition=modelViewMatrix*vec4(transformed,1.); gl_Position=projectionMatrix*mvPosition;
  #include <fog_vertex>
}
`,cd=(e,t,n)=>{let o=new yo(e,t,n,jo,ti);return o.magFilter=o.minFilter=po,o.needsUpdate=!0,o},Fl=new WeakMap;function Il(e){if(Fl.has(e))return Fl.get(e);let t=px(e.getContext());return Fl.set(e,t),t}function px(e){if(!(e.getExtension("EXT_color_buffer_float")||e.getExtension("EXT_color_buffer_half_float"))||e.getParameter(e.MAX_DRAW_BUFFERS)<4)return!1;let t=e.getParameter(e.FRAMEBUFFER_BINDING),n=e.getParameter(e.TEXTURE_BINDING_2D),o=e.createFramebuffer(),a=[];e.bindFramebuffer(e.FRAMEBUFFER,o);for(let r=0;r<4;r++){let s=e.createTexture();a.push(s),e.bindTexture(e.TEXTURE_2D,s),e.texStorage2D(e.TEXTURE_2D,1,e.RGBA16F,4,4),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+r,e.TEXTURE_2D,s,0)}let i=e.checkFramebufferStatus(e.FRAMEBUFFER)===e.FRAMEBUFFER_COMPLETE;e.bindFramebuffer(e.FRAMEBUFFER,t),e.bindTexture(e.TEXTURE_2D,n),e.deleteFramebuffer(o);for(let r of a)e.deleteTexture(r);return i}function fd(e){let t=rn.along.length,n=e.geometry,{rows:o,ids:a}=n.userData.treeRows,i=a.count/t,r=a.getX(0),s=2*Math.ceil(i/(2*Xt)),p=new Float32Array(i*4),x=new Float32Array(Xt*s*4),d=new Float32Array(Xt*s*4),c=Math.ceil(i/_r),f=new Float32Array(c*4),l=n.attributes.normal;for(let $=0;$<i;$++){let ae=(r+$)*20+12,Z=Math.hypot(l.getX($*t),l.getY($*t),l.getZ($*t))||1,J=[o[ae],o[ae+1],o[ae+2],o[ae+6]];p.set(J,$*4),x.set(J,Cl($)*4),d.set([l.getX($*t)/Z,l.getY($*t)/Z,l.getZ($*t)/Z,0],Cl($)*4)}for(let $=0;$<c;$++){let ae=$*_r,Z=Math.min(i,ae+_r),J=[0,0,0],re=0;for(let te=ae;te<Z;te++)for(let ne=0;ne<3;ne++)J[ne]+=p[te*4+ne]/(Z-ae);for(let te=ae;te<Z;te++)re=Math.max(re,Math.hypot(p[te*4]-J[0],p[te*4+1]-J[1],p[te*4+2]-J[2]));f.set([...J,re+.45],$*4)}let u=new Uint8Array(Xt*s).fill(255),b=new yo(u,Xt,s,A0,Bo);b.needsUpdate=!0;let h=new Qe,S=new we(new Uint32Array(i*30),1);for(let $ of["position","uv","_tree_id"])h.setAttribute($,n.attributes[$]);h.setIndex(S),h.userData.dynamic=!0,h.boundingSphere=n.boundingSphere,h.boundingBox=n.boundingBox,h.setDrawRange(0,0);let y=new Ko(Xt,s,{count:4,type:Ho,format:jo,minFilter:po,magFilter:po,depthBuffer:!1}),[g,v,w,_]=y.textures,k={uLeafRest:{value:cd(d,Xt,s)},uLeafSeat:{value:cd(x,Xt,s)},uLeafWanted:{value:b},uLeafFirst:{value:r},uLeafA:{value:g},uLeafB:{value:v},uLeafC:{value:w},uLeafD:{value:_},uLeafEye:{value:new K},uLeafView:{value:new K}},z=e.material.clone(),m=new go,E=new O0,M=new We(new xo(2,2));M.frustumCulled=!1,m.add(M);let T=null,R=!1;z.name="crown view",z.customProgramCacheKey=()=>"crown-view",z.onBeforeCompile=($,ae)=>{e.material.onBeforeCompile($,ae);let Z=$.vertexShader.slice(0,$.vertexShader.indexOf("void main() {"));Object.assign($.uniforms,k),T||=new vt({glslVersion:ar,uniforms:$.uniforms,vertexShader:"void main(){ gl_Position=vec4(position.xy,0.,1.); }",fragmentShader:dx(Z,`mix(${gt(Ha.phone)},${gt(Ha.view)},(uLeafView.x-${gt(De.least)})/${gt(+(De.keep-De.least).toFixed(3))})`),depthTest:!1,depthWrite:!1,blending:S0}),M.material=T,$.vertexShader=mx,$.fragmentShader=`#define LEAF_NEAR
`+$.fragmentShader};let D=new We(h,z);D.name="crown view",D.visible=!1,D.castShadow=!1,D.renderOrder=e.renderOrder,e.add(D);let L=new K,N=new K(1e6,0,0),W=new K,B=new K,C=new Float32Array(c),I=new Uint32Array(c),A=new Uint32Array(66),H=new Ze,F=new Se,P={mesh:D,paper:y,uniforms:k,on:!1,leaves:0,built:0,update:U};function G($){if(!T)return;let ae=$.getRenderTarget(),Z=$.autoClear;$.getViewport(H),$.getSize(F),$.autoClear=!1;try{$.setRenderTarget(y),$.render(m,E),R=!0}finally{$.setRenderTarget(ae),$.autoClear=Z}}function U($,ae){e.worldToLocal(L.copy($.position));let[Z,J,re]=De.middle,te=Math.hypot(L.x-Z,L.y-J,L.z-re),ne=ux(te);if(P.on=!!T&&te<De.far,k.uLeafEye.value.copy(L),k.uLeafView.value.set(ne.near,ne.from,ne.to),R||G(ae),!P.on)return N.x=1e6,!1;$.getWorldDirection(W);let ve=$.projectionMatrix.elements,X=ve[5]+7*ve[0];if(L.distanceToSquared(N)<.06&&W.dot(B)>.9962&&X===P.lens)return P.leaves&&G(ae),!0;N.copy(L),B.copy(W),P.lens=X,P.built++,$.updateMatrixWorld();let Y=$.matrixWorldInverse.elements,ee=[ve[0],ve[5]].map(oe=>{let ie=Math.min(Math.atan(1/oe)+.157,1.5);return[Math.cos(ie),Math.sin(ie)]}),Q=Math.max(te-6.5,0),ce=64/13,pe=0;A.fill(0);for(let oe=0;oe<c;oe++){let ie=f[oe*4],ke=f[oe*4+1],ye=f[oe*4+2],He=f[oe*4+3],Le=Math.hypot(ie-L.x,ke-L.y,ye-L.z);if(C[oe]=-1,Le>He+1.2){let ze=Math.abs(Y[0]*ie+Y[4]*ke+Y[8]*ye+Y[12]),Re=Math.abs(Y[1]*ie+Y[5]*ke+Y[9]*ye+Y[13]),Ue=-(Y[2]*ie+Y[6]*ke+Y[10]*ye+Y[14]);if(ze*ee[0][0]-Ue*ee[0][1]>He||Re*ee[1][0]-Ue*ee[1][1]>He)continue}let Ee=Math.min(63,Math.max(0,(Le-Q)*ce|0));C[oe]=Ee,A[Ee+1]++}for(let oe=0;oe<64;oe++)A[oe+1]+=A[oe];let ge=A[64];for(let oe=0;oe<c;oe++)C[oe]>=0&&(I[A[C[oe]]++]=oe);let de=S.array,j=Sr(20,De.far-.5,te);P.leaves=0,u.fill(0),b.needsUpdate=!0;for(let oe=0;oe<ge;oe++)for(let ie=I[oe]*_r,ke=Math.min(i,ie+_r);ie<ke;ie++){let ye=p[ie*4+3];if(ye>ne.near+.03)continue;let He=p[ie*4]-L.x,Le=p[ie*4+1]-L.y,Ee=p[ie*4+2]-L.z,ze=Math.sqrt(He*He+Le*Le+Ee*Ee),Re=ne.near+(De.least-ne.near)*Sr(ne.from,ne.to,ze-.3);if(ye>Re+.012)continue;let Ue=ze+(te-ze)*j,Ge=ye/Re,Ke=Sr(14,21,Ue)+Sr(18,30,Ue),Ut=Ke>Ge?Ke-1>Ge?3:2:ze<De.round[0]+(De.round[1]-De.round[0])*Ge?0:1;if(Ut===3&&Ge>Tl&&j>.5)continue;let lt=lx[Ut],Nt=ie*t;for(let Vt=0;Vt<lt.length;Vt++)de[pe++]=Nt+lt[Vt];u[Cl(ie)]=255,P.leaves++}return h.setDrawRange(0,pe),S.clearUpdateRanges(),S.addUpdateRange(0,pe),S.needsUpdate=!0,P.leaves&&G(ae),!0}return P}var ud=`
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
`;var{sin:dd,cos:ql,tan:hx,abs:vx,min:qi,max:xx}=Math,nt=(e,t,n)=>new K(e,t,n),Oa=.3176,Gi=[[.0149,.0735],[.1634,.0662],[.3711,.1197]].map(([e,t])=>({y:-.1575,z:e,w:t,t:.0605,l:1.0776})),md=[{y:.673,z:-.39,w:.1425,t:.04},{y:.362,z:-.289,w:.1375,t:.039},{y:.106,z:-.208,w:.098,t:.0375}].map((e,t)=>({...e,l:1.063-.004*t})),sn={x:.8797,w:.065,t:.0665,z0:-.237,y:[-.296,.8125]},zn={x:.858,w:.051,y:-.2602,t:.0423,z:[-.15,.47]},yt={x:.8925,w:.057,t:.0605,top:-.226,foot:-.839,z:[[-.0075,-.373],[.313,.373]],from:-.3},ln={x:.8945,w:.0355,y:-.6145,t:.0585,z:[-.135,.44]},gx=90,yx=wn;function pd(e=nt(1,1,1),t=!1,n=()=>yt.foot){let{piece:o,bolt:a,mesh:i}=_a(e,t,gx),r=nt(1,0,0),s=nt(0,ql(Oa),-dd(Oa));Gi.forEach((c,f)=>o(1+f,nt(-c.l+.004*f,c.y,c.z),nt(c.l-.003*f,c.y,c.z),nt(0,0,1),c.w,c.t,{r:.014,rows:26,dark:(l,u,b,h)=>{let S=h>.3?f<2:h<-.3?f>0:!1,y=(u+c.t)/(2*c.t);return(S?1-.72*qi(1,y*1.8):1)*(u>0?.72:1)}})),md.forEach((c,f)=>o(4+f,nt(-c.l,c.y,c.z),nt(c.l,c.y,c.z),s,c.w,c.t,{r:.014,rows:f?26:46,dark:(l,u,b,h)=>h<-.3&&f<2?.62:h>.3&&f>0?.8:1}));for(let c of[-1,1]){let f=hx(Oa),l=u=>nt(c*sn.x,u,sn.z0-f*1.013*u);o(c>0?7:8,l(sn.y[0]),l(sn.y[1]),r,sn.w,sn.t,{rows:14,r:.013,dark:(u,b,h,S,y)=>((sn.y[0]+sn.y[1])/2+h*ql(Oa)<-.1?.72:1)*(y<-.3||y>.3?1:.94)}),o(c>0?9:10,nt(c*zn.x,zn.y,zn.z[0]),nt(c*zn.x,zn.y,zn.z[1]),r,zn.w,zn.t,{rows:8,dark:()=>.62}),yt.z.forEach(([u,b],h)=>{let S=w=>nt(c*yt.x,w,u+b*(yt.from-w)),y=()=>{let w=yt.foot;for(let _=0;_<4;_++)w=xx(yt.foot-.6,qi(yt.foot,n(c*yt.x,u+b*(yt.from-w))-.05));return w},g=y(),v=S(yt.top).distanceTo(S(g))/2;o(11+h*2+(c>0?0:1),S(yt.top),S(g),r,yt.w,yt.t,{rows:8,r:.013,dark:(w,_,k)=>.66+.34*qi(1,(k+v)/.1)})}),o(c>0?15:16,nt(c*ln.x,ln.y,ln.z[0]),nt(c*ln.x,ln.y,ln.z[1]),r,ln.w,ln.t,{rows:7,r:.01,caps:[0,0],dark:(u,b,h)=>.7+.3*qi(1,(.2875-vx(h)-.055)/.05)})}let p=0,x=nt(0,dd(Oa),ql(Oa));for(let c of[-1,1]){for(let[f,l]of[[0,[0]],[1,[0]],[2,[-.048,.046]]])for(let u of l)a(nt(c*(.872+.006*yx(p)),Gi[f].y+Gi[f].t-4e-4,Gi[f].z+u),nt(0,1,0),p++);md.forEach((f,l)=>{for(let u of l<2?[-.055,.055]:[0])a(nt(c*sn.x,f.y,f.z).addScaledVector(s,u).addScaledVector(x,f.t-4e-4),x,p++)});for(let f of[-.288])for(let[l,u]of yt.z)a(nt(c*(yt.x+yt.w-4e-4),f,l+u*(yt.from-f)),nt(c,0,0),p++);for(let f of[-.119,.426])a(nt(c*(yt.x+yt.w-4e-4),ln.y,f),nt(c,0,0),p++)}let d=i();return d.computeBoundingSphere(),d.boundingBox=new Ye(nt(-1.081,-.841,-.567),nt(1.08,.839,.564)).applyMatrix4(new Te().makeScale(1/e.x,1/e.y,1/e.z)),d}var hd=Sa+`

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
`;function vd(e,t,n,o,a){e.onBeforeCompile=i=>{Object.assign(i.uniforms,{uBenchSun:t,uBenchLive:a,uShMatrix:n.matrix,uShMap:n.map,uShNear:n.near,uShSize:n.size,uShOn:n.on,uShLite:n.lite}),i.vertexShader=`uniform mat4 uShMatrix; uniform vec3 uBenchSun; uniform float uBenchLive; attribute vec4 oak, oakHalf; varying vec3 vBenchNormal; varying vec4 vShCoord, vOak, vOakHalf;
`+i.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
      vBenchNormal=inverseTransformDirection(normalize(normalMatrix*normal),viewMatrix);
      vOak=oak; vOakHalf=oakHalf;
      vec3 benchWorld=(modelMatrix*vec4(position,1.)).xyz;

      float skim=1.-clamp(dot(vBenchNormal,normalize(mix(vec3(.840,.242,.485),uBenchSun,uBenchLive))),0.,1.);
      vShCoord=uShMatrix*vec4(benchWorld+vBenchNormal*mix(.015,.055,skim),1.);`),i.fragmentShader=`uniform vec3 uBenchSun; uniform float uBenchLive; varying vec3 vBenchNormal; varying vec4 vOak, vOakHalf;
`+hd+o+i.fragmentShader.replace("#include <opaque_fragment>",`
      vec3 key=normalize(mix(vec3(.840,.242,.485),uBenchSun,uBenchLive));
      float facing=sceneFacing(vBenchNormal,key);
      shFaces=facing; float visibility=mix(1.,meadowShadow(),uBenchLive);
      float sunlight=facing*visibility;
      vec3 wood=benchOak(vOak,vOakHalf,vBenchNormal,smoothstep(.08,.78,sunlight));

      vec3 around=mix(vec3(.88,.96,.70),vec3(1.38,1.56,1.80),smoothstep(-.6,1.,vBenchNormal.y));
      outgoingLight=wood*mix(.60*around,vec3(1.48),pow(sunlight,1.12))*sceneShadowContrast(sunlight);
      outgoingLight=mix(outgoingLight,vec3(.46,.315,.175)*mix(.50,1.12,max(sunlight,.55*visibility)),.72*benchEdge(vOak,vOakHalf));
      #include <opaque_fragment>`)},e.customProgramCacheKey=()=>"bench-oak-laid"}var{abs:Zn,sin:Ui,cos:xd,pow:gd,max:Ca}=Math;function wd(e){let t=0;for(let n=0;n<e.count;n++){if(Zn(e.getY(n))>.002)continue;let o=e.getX(n),a=e.getZ(n),i=Et.x[o<0?0:1],r=Et.z[a<0?0:1];Zn(o-i)>.17||Zn(a-r)>.13||(e.setX(n,i+(o<0?.082:-.082)),e.setZ(n,r+(a<0?.082:-.082)),t++)}return t&&(e.needsUpdate=!0),t}var bd={reach:.215,drop:.046},wx=(e,t)=>Ca(0,1+(e*.83+t*1.17)/bd.reach);function _d(e,t,n){let r=[],s=[];function p(l,u,b,h,S){let y=l*e*.5,g=u*n*.5,v=Zn(y),w=Zn(g),_=.082,k=Ca(0,v-e*.5+_),z=Ca(0,w-n*.5+_),m=1-_/Ca(_,Math.sqrt(k*k+z*z)),E=Math.exp(-10*(y-.034)*(y-.034)),M=gd(Ca(0,u),6),T=(I,A)=>Ca(0,1-Zn(y-I)/A),R=M*(.023*T(-.49,.094)+.012*T(-.254,.042)+.027*T(.49,.061)+.009*T(.394,.092)),D=.0016*Ui(17*y+7*g)+.0012*Ui(4*y-22*g+.7),L=gd(Zn(l),6),N=t*.5-h+D-.007*E-.003*M-R*S-bd.drop*wx(y-e*.5,g-n*.5)*(h<.1?1:0),W=.001*xd(32*y+3*g)+.001*Ui(12*y+7*g),B=y-l*(b+k*m)-l*L*(.006+.003*xd(14*g)+.001*Ui(19*g+N*74)),C=g-u*(b+z*m)-M*(.006+.01*E+W+R*S*.69);return r.push(B,N,C),r.length/3-1}for(let l=0;l<=16;l++)for(let u=0;u<=36;u++){let b=p(2*u/36-1,2*l/16-1,.034,0,0);!u||!l||(u===1&&l===1||u===36&&l===16?s.push(b-37-1,b-1,b,b-37-1,b,b-37):s.push(b-37-1,b-1,b-37,b-37,b-1,b))}let x=[];for(let l=0;l<36;l++)x.push(l);for(let l=0;l<16;l++)x.push(l*37+36);for(let l=36;l>0;l--)x.push(592+l);for(let l=16;l>0;l--)x.push(l*37);let d=x;for(let[l,u,b]of[[.012,.004,.42],[.003,.013,.94],[0,.029,.81],[-.003,.071,.17],[-.014,.153,0],[-.014,t,0]]){let h=x.map(S=>p(2*(S%37)/36-1,2*Math.floor(S/37)/16-1,l,u,b));for(let S=0;S<h.length;S++){let y=(S+1)%h.length;s.push(d[S],d[y],h[S],d[y],h[y],h[S])}d=h}let c=p(0,0,0,t,0);for(let l=0;l<d.length;l++)s.push(d[l],d[(l+1)%d.length],c);let f=new Qe;return f.setAttribute("position",new St(r,3)),f.setIndex(s),f.computeVertexNormals(),f}var yd=e=>`vec3[${e.length}](${e.map(t=>`vec3(${t.map(n=>{let o=String(n);return/\./.test(o)?o:o+"."}).join(",")})`).join(",")})`,bx=[[-.6,-.16,.34],[-.5,.16,.78],[-.22,-.19,.6],[-.15,.2,.98],[.17,-.17,.42],[.27,.19,.74],[.5,-.12,.92],[.6,.13,.5]],_x=[[-.62,-.1,.62],[-.4,-.03,.22],[-.33,-.17,.48],[-.08,-.07,.8],[.16,-.16,.3],[.29,-.04,.56],[.5,-.13,.9],[.64,-.05,.34]];function Sd(e){let t=e.onBeforeCompile,n=e.customProgramCacheKey.bind(e);e.map=null,e.vertexColors=!1,e.color.set(16777215),e.onBeforeCompile=o=>{t(o),o.vertexShader=`varying vec3 vStone;
`+o.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vStone=position;`),o.uniforms.uWoodTile=it,o.uniforms.uCleanDay=xa,o.fragmentShader=zt+`varying vec3 vStone; uniform float uCleanDay;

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
        const vec3 TREAD[8]=${yd(bx)}, FRONT[8]=${yd(_x)};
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
        diffuseColor.rgb=stone;
      `)},e.customProgramCacheKey=()=>n()+"-limestone"}var Ed=`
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
}`;var Sx=`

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
}`,Ex=`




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
bool shutterAt(vec3 p){ return p.z< -7.7&&p.y>2.7&&p.y<4.112&&min(abs(abs(p.x-4.6655)-.857),abs(abs(p.x+1.6345)-.857))<.262; }`;function Vi(e,t,n,o,a,i=null,r=!1){e.onBeforeCompile=s=>{Object.assign(s.uniforms,{uGardenSun:t,uGardenLive:a,uShMatrix:n.matrix,uShMap:n.map,uShNear:n.near,uShSize:n.size,uShOn:n.on,uShLite:n.lite}),r&&(s.uniforms.uTimber=xi(),s.uniforms.uWoodTile=it,s.vertexShader=`varying vec3 vPlank;
`+s.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vPlank=position;`),s.fragmentShader=`uniform mat4 modelMatrix;
`+wa+gi+Ex+Sx+zt+Ed+cf+`varying vec3 vPlank;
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
        }`)),r&&(s.uniforms.uGardenBrush=Xo()),i&&(s.uniforms.uSillFlowerDetail={value:i},s.vertexShader=`varying vec2 vSillUv; varying float vSillHeight;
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
      ${r?"if(vPlank.z< -7.)outgoingLight+=diffuseColor.rgb*porchLight(vPlank,vGardenNormal*mat3(modelMatrix),1./gl_FragCoord.w)*1.7;":""}
      ${i?`

      vec3 detail=texture2D(uSillFlowerDetail,vSillUv).rgb;
      float value=max(detail.r,max(detail.g,detail.b));
      float pigmentDetail=.36+.86*smoothstep(.015,.72,value);
      float foliage=smoothstep(1.14,1.19,vSillHeight);
      outgoingLight*=mix(.96,pigmentDetail,foliage);`:""}
      #include <opaque_fragment>`)},e.customProgramCacheKey=()=>"garden-paint-v924-"+!!i+"-"+r}var{cos:Mx,sin:$i,PI:kx}=Math,zx=1.09;function Md(){let e=si({lod:!0}),t=[],n=new jt,o=new jt,a=wo(0,0,0),i=(f,l,u)=>n.set(f).lerp(o.set(l),u),r=[{vertex:0,near:0,far:0}],s=0,p=0;function x(f,l,u=1,b=0,h=0,S=0,y=0){let g=e.point(a.set(f.x+s,f.y-p,f.z),l,u);return t.push(Math.round(127*b),Math.round(127*h),S,Math.round(125*$i(y*19.3))),g}e.grid(3,24,(f,l)=>{x(wo(3.71+1.91*f,zx+.007*$i(kx*l)+.0035*$i(41*f+4*l)+.003*Mx(29*l+23*f),-8.178+.332*l),i(4140828,5915949,Math.min(1,l*1.55)),.62+.17*$i(31*f+6*l),2*f-1,l,-85,0)},[3,3]);for(let[f,l]of[[rl,0],[5.838,.043]])r.push(e.mark()),s=f-rl,p=l,Xf(e,x,i);let d=e.finish("The boxes under the windows");return d.geometry.setAttribute("floret",new N0(new Int8Array(t),4,!0)),Lx(d,r,e.mark()),d}function Lx(e,t,n){let o=e.geometry,a=o.attributes.position,i=wo(0,0,0),r=wo(0,0,0),{near:s,far:p}=e.userData.lod,x=new Te,d=new Pt;for(let u=0;u<t.length;u++){let b=t[u],h=(t[u+1]??n).vertex;b.box=new Ye;for(let S=b.vertex;S<h;S++)b.box.expandByPoint(i.fromBufferAttribute(a,S));b.box.expandByScalar(.1),b.wide=b.box.clone().expandByScalar(.15)}let c=!1,f=!1,l=null;e.onBeforeRender=(u,b,h)=>{if(o.drawRange.start||o.drawRange.count!==1/0||h.isArrayCamera||o.index!==s&&o.index!==p)return;r.setFromMatrixPosition(h.matrixWorld);let S=o.index===s?"near":"far";S==="near"&&t.every(k=>k.box.getCenter(i).applyMatrix4(e.matrixWorld).distanceToSquared(r)>36)&&(S="far",o.setIndex(p),f=!0),x.multiplyMatrices(h.projectionMatrix,h.matrixWorldInverse).multiply(e.matrixWorld),d.setFromProjectionMatrix(x);let y=0,g=t.length;l||=yi(new Te);let v=!e.userData.seenThrough?.()&&l.from(i.copy(r).applyMatrix4(x.copy(e.matrixWorld).invert())),w=k=>!d.intersectsBox(k.box)||v&&l.self.hides(k.wide);for(;y<g&&w(t[y]);)y++;for(;g>y+1&&w(t[g-1]);)g--;if(!y&&g===t.length)return;let _=(t[y]??n)[S];o.setDrawRange(_,(t[g]??n)[S]-_),c=!0},e.onAfterRender=()=>{f&&o.setIndex(s),c&&o.setDrawRange(0,1/0),f=c=!1}}function kd(e){let t=e.onBeforeCompile,n=e.customProgramCacheKey.bind(e);e.onBeforeCompile=o=>{t(o),o.uniforms.uGardenBrush=Xo(),o.uniforms.uWoodTile=it,o.vertexShader=`attribute vec4 floret; varying vec4 vFloret;
`+o.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vFloret=floret;`),o.fragmentShader=ui+zt+`varying vec4 vFloret;
`+o.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>

    diffuseColor.rgb=clamp(diffuseColor.rgb,0.,1.5);
    if(vFloret.z<-.1){
      if(vFloret.z>-.5){
        diffuseColor.rgb=woodPaint(diffuseColor.rgb,vFloret.xy,vFloret.w,0.,max(length(dFdx(vFloret.xy)),length(dFdy(vFloret.xy))));
      }else{
        vec4 wash=texture2D(uGardenBrush,vFloret.xy*vec2(2.056,1.29));
        diffuseColor.rgb*=.58+.91*wash.r+.51*wash.g+.41*wash.b;
      }
    }`)},e.customProgramCacheKey=()=>n()+"-window-box"}var zd=Jt.has("house");function Ld(e,t,n,o,a,i,r=!1){let s=p=>new t.Color(...p.map(x=>x/255)).convertSRGBToLinear();e.onBeforeCompile=p=>{Object.assign(p.uniforms,{uTrowelTile:mr.tile,uTrowelOn:mr.on,uStackTile:it,uNoSun:Bt,uStackHour:ga,uChimneySun:n,uChimneyLive:i,uChimneyLit:{value:s(r?[103,106,98]:zd?[152,120,92]:[169,155,128])},uChimneyShade:{value:s(r?[43,47,43]:zd?[54,41,26]:[49,54,45])},uChimneyMedian:{value:s(r?[147,151,149]:[197,177,151])},uShMatrix:o.matrix,uShMap:o.map,uShNear:o.near,uShSize:o.size,uShOn:o.on,uShLite:o.lite}),p.vertexShader=`uniform mat4 uShMatrix; varying vec4 vShCoord; varying vec3 vChimneyNormal; varying vec3 vChimneyLocal;
`+p.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
   vec3 world=(modelMatrix*vec4(position,1.)).xyz;
   vChimneyLocal=position;
   vChimneyNormal=inverseTransformDirection(normalize(normalMatrix*normal),viewMatrix);
   vShCoord=uShMatrix*vec4(world+vChimneyNormal*.055,1.);`),p.fragmentShader=`uniform vec3 uChimneySun,uChimneyLit,uChimneyShade,uChimneyMedian; uniform float uChimneyLive,uNoSun,uStackHour; varying vec3 vChimneyNormal; varying vec3 vChimneyLocal;
`+Jo+(r?"":If)+a+p.fragmentShader.replace("#include <opaque_fragment>",`
   vec3 n=normalize(vChimneyNormal);
   vec3 key=normalize(mix(vec3(.840,.242,.485),uChimneySun,uChimneyLive));
   float facing=smoothstep(-.025,.72,dot(n,key))*(1.-.72*uNoSun);
   shFaces=facing; float visibility=mix(1.,meadowShadow(),uChimneyLive);
   vec3 pigment=mix(vec3(1.),clamp(diffuseColor.rgb/uChimneyMedian,vec3(.48),vec3(1.48)),${r?".94":".22"});
   outgoingLight=mix(mix(uChimneyShade,uChimneyLit,.09),uChimneyLit,facing*visibility)*pigment*sceneShadowContrast(facing*visibility);

   outgoingLight*=mix(vec3(1.),mix(vec3(1.75,2.0,2.65)*(.90+.16*n.y),vec3(.80,.84,.98),smoothstep(0.,.08,min(uStackHour,1.-uStackHour))),smoothstep(.25,.8,dot(n.xz,vec2(-.765,-.644)))*(1.-facing*visibility)*uChimneyLive);
   ${r?"":iu+`
   outgoingLight*=stackLime(vChimneyLocal,n,key,facing*visibility,1./gl_FragCoord.w);
   outgoingLight*=mix(vec3(1.),vec3(1.70,1.95,2.45),(1.-facing*visibility)*uChimneyLive*(1.-smoothstep(0.,.08,min(uStackHour,1.-uStackHour))));      // (by day: lime in the shade and not brown wood)`}
   #include <opaque_fragment>`)},e.customProgramCacheKey=()=>"laid-chimney-"+r}var Td=`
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
`;var Rd=`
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
`;var ji=4,Ki=[128,64],Tx=.68,{min:Er,max:Gl}=Math;function Rx(){let[e,t]=Ki,n=e*ji,o=new Uint8Array(n*t*2),a=977,i=()=>(a=Math.imul(a,1664525)+1013904223>>>0)/4294967296;for(let r=0;r<ji;r++){let s=new Float32Array(e*t),p=new Float32Array(e*t),x=26,d=Array.from({length:x},(c,f)=>{let l=(f+.5)/x-.5;return{order:i(),x:.5+.54*l+.05*(i()-.5),h:(1-1.5*l*l)*(.48+.47*i()),lean:.32*l+.14*(i()-.5),w:.01+.007*i(),g:i()}}).sort((c,f)=>c.order-f.order);for(let c of d)for(let f=0;f<t;f++){let l=(f+.5)/t,u=l/c.h;if(u>=1)break;let b=(c.x+c.lean*u*u)*e,h=c.w*e*(1-u**2.2)*(.7+.3*Er(1,u*4)),S=Er(1,Gl(0,(.06+.84*u)*(.72+.5*c.g)*(.35+.65*c.h/.9)));for(let y=Gl(0,Math.floor(b-h-1));y<=Er(e-1,Math.ceil(b+h+1));y++){let g=Er(1,Gl(0,h+.5-Math.abs(y+.5-b)))*Er(1,.15+5*u),v=f*e+y;s[v]=s[v]*(1-g)+S*g,p[v]+=(1-p[v])*g}}for(let c=0;c<t;c++)for(let f=0;f<e;f++){let l=(c*n+r*e+f)*2;o[l]=Math.round(255*s[c*e+f]),o[l+1]=Math.round(255*p[c*e+f])}}return o}var Ul=null;function Bd(){if(Ul)return Ul;let e=new yo(Rx(),Ki[0]*ji,Ki[1],D0,Bo);return e.wrapS=e.wrapT=ei,e.magFilter=$t,e.minFilter=ha,e.generateMipmaps=!0,e.needsUpdate=!0,e.name="sward",Ul={value:e}}var Vl=.37,Ad=.145,Dd=.56,$l=2,Hd=`
uniform sampler2D uSward;
vec2 swardBend(vec2 a){ return .36*abs(fract(a.yx*vec2(.71,.83)+vec2(.2,.7))-.5); }

vec3 sward(vec2 p,vec3 n,vec3 eye,float crest){
  vec2 dx=dFdx(p),dy=dFdy(p); float px=length(abs(dx)+abs(dy)),come=smoothstep(.005,.016,px)*(1.-smoothstep(.24,.62,px));
  if(come<.01)return vec3(1.);
  float far=max(length(eye.xz),.01); vec2 to=eye.xz/far, side=vec2(-to.y,to.x);
  float rate=max(eye.y/far+dot(n.xz,to)/max(n.y,.3),.035), reach=min(${Ad.toFixed(3)}/rate,${(Vl*$l).toFixed(3)});

  vec2 q=mat2(.891,.454,-.454,.891)*p, tq=mat2(.891,.454,-.454,.891)*to, sq=vec2(-tq.y,tq.x);
  float lod=max(0.,log2(length(vec2(dot(dx,side),dot(dy,side)))*${(Ki[0]/Dd).toFixed(1)})+.2), lit=0.,left=1.,sway=2.4*crest,over=smoothstep(.10,.32,rate),tone=.28-.24*over;
  for(int k=${$l-1};k>=0;k--){
    vec2 a=q+tq*((float(k)+.5)*${(1/$l).toFixed(4)}*reach),c=floor((a+swardBend(a))*${(1/Vl).toFixed(5)});
    vec3 h=fract(sin(dot(c,vec2(12.71,31.17)))*vec3(43758.55,22578.15,19642.35));
    vec2 v=(c+.5+(h.xy-.5)*.80)*${Vl.toFixed(3)}; v-=swardBend(v)+q; float up=dot(v,tq)*rate, size=.70+.55*h.z, y=up/(${Ad.toFixed(3)}*size), x=(dot(v,sq)+.020*y*y*sway)/(${Dd.toFixed(3)}*size);
    if(up<=0.||y>=1.||abs(x)>=.5)continue;
    vec2 s=textureLod(uSward,vec2((floor(h.x*3.99)+.5+(h.y>.5?x:-x)*.97)*${(1/ji).toFixed(4)},y),min(lod,5.)).rg*smoothstep(1.,.8,y);
    lit+=left*(s.y*.54+.80*s.x)*(1.+tone*(h.y-.5)); left*=1.-s.y; if(left<.03)break;
  }
  float v=mix((lit+left*.54)*${(1/Tx).toFixed(4)},1.,.66*over);
  return mix(vec3(1.),v*mix(vec3(.93,1.,1.12),vec3(1.05,1.01,.92),smoothstep(.72,1.35,v))*(1.+crest*vec3(.40,.34,.19)),come);
}
`,Wd=`
uniform vec3 uGustDir; uniform float uWindMean; varying float vCrest;
float meadowCrest(vec2 at){
  float along=dot(at,uGustDir.xy),over=dot(at,vec2(-uGustDir.y,uGustDir.x)),run=along-uGustDir.z;
  float crest=.5+.5*sin(.400*run+1.35*sin(.19*over+.6*sin(.05*run))+.8*sin(.083*over-.021*uGustDir.z+1.7));
  return crest*crest*(1.5-.5*crest)*smoothstep(.3,1.2,uWindMean);
}
`;var Yt={half:55,near:200,far:700},Nd={tan:.012,max:.5},Xi=e=>e.toFixed(4),Pd=.85,Mr="vec2 shadeWander(vec2 p){return .30*vec2(sin(p.x*1.7+1.9*sin(p.y*.83)),sin(p.y*1.9+1.7*sin(p.x*.71+2.)));}",Od=`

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
// The same of a wider disc, so wide of the map to either side of a place in it (the lake's shade, water.js): asked at its four corners, each of which answers for ${Pd.toFixed(2)} m round it. Its

float sceneSureWide(vec3 c,vec2 at,float wide){
 vec2 o=vec2(max(0.,wide-${(Pd/(2*Yt.half)).toFixed(7)}));bool light=c.z<.99,shade=true;
 for(int i=0;i<4;i++){vec3 cell=sceneCell(at+o);light=light&&cell.z>0.;shade=shade&&c.z-.0038>cell.y;if(o.x==0.||!light&&!shade)break;o=i==1?vec2(o.x,-o.y):-o;}
 return light?1.:shade?0.:-1.;
}
float scenePcf(vec3 c,vec2 slope,float k){float sure=sceneSure(c,slope);return sure<0.?sceneFilter(c,slope,k):sure;}
#ifdef LOOK_SOFT




float sceneSoft(vec3 c,vec2 slope){
 float sure=sceneSure(c,slope);if(sure>=0.)return sure;
 float shK=4096./uShSize.x,texM=${Xi(2*Yt.half)}/uShSize.x,rFar=${Xi(Nd.max)}/texM;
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


  float w=mix(dmin,dz/n,.25)*${Xi(Yt.far-Yt.near)}*${Xi(Nd.tan)}/texM;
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
`,It=bn+ui+`
uniform sampler2D uShMap, uShNear;
uniform vec2 uShSize;
uniform float uShOn;
uniform float uShLite;
varying vec4 vShCoord;
${Od}vec3 sceneShadeTint(float lit){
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
`,Ax=`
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
`,Dx=`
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
`,Fa=`
#ifdef SHADE_AT_POINTS
${bn}
uniform sampler2D uShMap, uShNear; uniform vec2 uShSize; uniform float uShOn, uShLite; varying float vShade;
${Od}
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
`;function Eo(e,t,n,o,{wind:a=!1,turf:i=!1,glass:r=!1,roof:s=!1,bark:p=!1,soft:x=!1,stiff:d=!1,skim:c=!1,trim:f=!1,returns:l=!1,leafy:u=!1,low:b=!1,houseCentre:h=null,bank:S=null,ground:y=null,sward:g=!1,breeze:v=null}={}){g&&=!!(i&&y&&S&&v);let w=!!e.userData.glints,_=e.onBeforeCompile,k=e.customProgramCacheKey.bind(e);e.onBeforeCompile=z=>{_(z),(i||p||f)&&(z.uniforms.uGardenBrush=Xo()),s&&(z.uniforms.uLimeTile=ya.lime),s&&(z.uniforms.uWoodTile=it),z.vertexShader=z.vertexShader.replace("#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )","#if 1"),s&&(z.uniforms.uCleanDay=xa),Object.assign(z.uniforms,{uSceneSun:t,uSceneLive:o,uShMatrix:n.matrix,uShMap:n.map,uShNear:n.near,uShSize:n.size,uShOn:n.on,uShLite:n.lite}),f&&(z.uniforms.uHouseCentre={value:h},z.uniforms.uTimber=xi()),i&&y&&Object.assign(z.uniforms,y.uniforms),g&&(z.uniforms.uSward=Bd(),z.uniforms.uGustDir=v.gust,z.uniforms.uWindMean=v.spd),i&&y&&S&&Object.assign(z.uniforms,{uSea:S.level,uBankTime:S.time,uBankLight:Pf});let m=c&&S;m&&Object.assign(z.uniforms,{uSkimSea:S.level,uSkimTime:S.time});let E=i&&y&&!a;z.vertexShader=(g?Wd:"")+(E?`uniform vec4 uHomeFrame; uniform vec2 uHomeHalf, uTreeFoot;
`+Mr+`
`:"")+`varying vec2 vSceneGround; varying vec3 vSceneNormal; varying vec3 vSceneWorld;
`+(s?`varying vec3 vRoofLocal, vSlopeNormal;
`:"")+(a?"":`uniform mat4 uShMatrix; varying vec4 vShCoord;
`)+z.vertexShader.replace("#include <project_vertex>",`${s?"vRoofLocal=position; vSlopeNormal=inverseTransformDirection(normalize(normalMatrix*vec3(0.,1.,position.z>-3.52?.886:-.886)),viewMatrix);":""}
   vSceneWorld=(modelMatrix*vec4(transformed,1.)).xyz;
   vSceneGround=vSceneWorld.xz;${g?" vCrest=meadowCrest(vSceneGround);":""}
   vSceneNormal=inverseTransformDirection(normalize(transformedNormal),viewMatrix);
   ${a?"":`vShCoord=uShMatrix*vec4((modelMatrix*vec4(transformed,1.)).xyz+vSceneNormal*${s?".012":c?"mix(.025,.062,1.-clamp(dot(vSceneNormal,uSceneSun),0.,1.))":".025"}${d?"+uSceneSun*.9":""},1.);`}
   ${E?`{
     vec2 d=vSceneGround-uHomeFrame.xy, out_=max(abs(vec2(dot(d,uHomeFrame.zw),dot(d,vec2(-uHomeFrame.w,uHomeFrame.z))))-uHomeHalf,0.);
     vec2 w=shadeWander(vSceneGround)*smoothstep(.9,2.4,length(out_))*smoothstep(1.,3.,distance(vSceneGround,uTreeFoot));
     vShCoord+=uShMatrix*vec4(w.x,0.,w.y,0.); }`:""}
   #include <project_vertex>`),(d||c)&&(z.vertexShader=`uniform vec3 uSceneSun;
`+z.vertexShader),p&&(z.vertexShader=`varying vec3 vWoodRest;
`+z.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
#ifndef WOOD_REST
#define WOOD_REST position
#endif
 vWoodRest=WOOD_REST;`),z.fragmentShader=`varying vec3 vWoodRest;
`+Ax+Dx+du+mu+pu+uu+z.fragmentShader,z.fragmentShader=z.fragmentShader.replace("#include <colorspace_fragment>",`#include <colorspace_fragment>
 gl_FragColor.a*=1.-barkShine;`),z.uniforms.uBarkTile=En.tile,z.uniforms.uBarkOn=En.on,z.uniforms.uBarkDusk=En.dusk,z.uniforms.uBarkDay=En.day,z.uniforms.uBarkHour=En.hour);let M=i&&y?`uniform mat4 uShMatrix;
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
`:"",R=`
   ${i&&y?`


   if(cameraPosition.y<0.&&!gl_FrontFacing&&vSceneWorld.y>.9&&distance(cameraPosition,vSceneWorld)<32.){ gl_FragColor=linearToOutputTexel(vec4(outgoingLight*.55,diffuseColor.a)); return; }`:""}
   vec3 sceneKey=normalize(mix(vec3(.840,.242,.485),uSceneSun,uSceneLive));
   ${p?`{ vec3 skin=normalize(vSceneNormal),look=normalize(vSceneWorld-cameraPosition); if(dot(skin,look)>0.)skin=-skin;
     shFaces=max(sceneFacing(vSceneNormal,sceneKey),smoothstep(-.42,.12,dot(skin,sceneKey))*max(0.,dot(look,sceneKey))); }`:""}
   ${i||p||u||w?"":`shFaces=${s?"max(sceneFacing(vSlopeNormal,sceneKey),sceneFacing(vSceneNormal,sceneKey))":"sceneFacing(vSceneNormal,sceneKey)"};`}
   ${s?"shNear=1.;":""}
   float sceneVisibility=mix(1.,${i&&y?"apronShadow(vSceneGround)":c?"timberShadow()":p||d?"meadowShadowFast()":"meadowShadow()"},uSceneLive);
   ${i?"outgoingLight=sceneMeadowPigment(outgoingLight,vSceneGround);":""}
   ${g?"outgoingLight*=sward(vSceneGround,normalize(vSceneNormal),cameraPosition-vSceneWorld,vCrest);":""}
   ${i&&y?"earthEye=cameraPosition-vSceneWorld;earthHigh=vSceneWorld.y;strawFine=smoothstep(.16,.60,length(fwidth(vSceneGround)));earthSun=mix(1.,sceneVisibility,uSceneLive);outgoingLight=gardenContact(wallFoot(groundDirt(turfDepth(groundPaint(outgoingLight,vSceneGround),vSceneGround,dot(footTraffic(vSceneGround),vec2(.69,.31)),length(fwidth(vSceneGround))),vSceneGround,length(fwidth(vSceneGround))),vSceneGround,length(fwidth(vSceneGround))),vSceneGround);":""}
   ${i&&y?"outgoingLight=campDusk(vSceneGround,sodDusk(vSceneGround,outgoingLight));":""}
   ${i&&y&&S?"outgoingLight=paintBank(outgoingLight,vSceneWorld,length(fwidth(vSceneGround)));":""}
   ${p?`{ sceneVisibility*=1.-uSceneLive*trunkShade(vSceneWorld,sceneKey); float f=sceneFacing(vSceneNormal,sceneKey)*sceneVisibility;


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
      outgoingLight+=rim*(1.-eve)*(.30+1.2*splitBark.g)*vec3(.74,.37,.10); outgoingLight=mix(outgoingLight,barkEdge,barkShine); }`:x?"outgoingLight=mix(outgoingLight,washingLight(outgoingLight,vSceneNormal,vSceneWorld-cameraPosition,sceneKey,sceneVisibility),uSceneLive);":u?`{
      float up=sceneFacing(vSceneNormal,sceneKey);${b?" up=mix(sceneFacing(vec3(0.,1.,0.),sceneKey),up,mix(.25,1.,sceneVisibility));":""}
      vec3 sunlit=sceneSurfaceLight(up,1.)*sceneShadeTint(up);
      vec3 sunk=sceneTurfLight(sceneVisibility)*sceneTurfTint(sceneVisibility)/(sceneTurfLight(1.)*sceneTurfTint(1.));

      float against=max(0.,dot(normalize(vSceneWorld-cameraPosition),sceneKey));
      float through=against*against*against*sceneVisibility;
      outgoingLight*=mix(vec3(1.),sunlit*mix(vec3(1.),sunk,.86)*(1.+through*vec3(.46,.42,.22))${b?"*mix(vec3(1.08,.99,.93),vec3(1.),sceneVisibility)":""},uSceneLive); }`:`outgoingLight *= mix(1.,${i?"sceneTurfLight(sceneVisibility)":"sceneSurfaceLight(sceneFacing(vSceneNormal,sceneKey),sceneVisibility)"},uSceneLive);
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
    ${Jt.has("house")?au:""}

    ${ru}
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
   ${m?"outgoingLight=waterLight(outgoingLight,vSceneWorld,normalize(vSceneNormal),sceneKey,smoothstep(-17.2,-18.6,vSceneWorld.z));":""}
  `,D=r?"vec2 q = vGlassUv;":"#include <opaque_fragment>";z.fragmentShader=(g?`#define TURF_THIN 1.
varying float vCrest;
`:"")+"uniform vec3 uSceneSun; uniform float uSceneLive; varying vec2 vSceneGround; varying vec3 vSceneNormal; varying vec3 vSceneWorld;"+(f?gi+" uniform vec3 uHouseCentre;":"")+(s?" varying vec3 vRoofLocal, vSlopeNormal; uniform float uCleanDay;"+bi+Jo+di+yf+zt:"")+(l&&!s?Jo:"")+`
`+It+(i&&y?Zo+Rd:"")+(i&&y&&S?Of:"")+(g?Hd:"")+(m?Td:"")+M+T+z.fragmentShader.replace(D,R+D)},e.customProgramCacheKey=()=>k()+"-scene-light-v713b-"+(s?"hw-":"")+(d?"stiff-":"")+(c?"skim-":"")+(u?"leafy-":"")+(b?"low-":"")+(w?"glints-":"")+(g?"sward-":"")+(l?"returns-":"")+[a,i,r,s,p,x,f,!!y,!!(i&&y&&S)].join("-"),e.needsUpdate=!0}function Cd(e,t=""){return/home|tree|bench|clothes/.test(e)||/^WEB_HM_(home|bench|clothes|shore)_/.test(t)||/^WEB_Illustrated(Bark|Leaf)/.test(t)||/^WEB_petal_/.test(t)}var Yi=`float sceneTurfHill(vec2 q){ return .5+.5*sin(2.3*q.x+1.7*sin(1.1*q.y+.6*q.x))*sin(2.6*q.y-1.4*sin(.9*q.x-.7*q.y)); }
`,Fd=It.slice(It.indexOf("vec3 sceneTurfTint("),It.indexOf("float sceneFacing("));var Id=`


float sideDabs(vec2 p, float px) {
  vec2 at = (p - vec2(5.35, 1.95)) / vec2(1.75, 1.70); at = vec2(at.x + .30 * at.y, at.y); float heap = exp(-dot(at, at));
  float way = .5 * (hwNoise(p * .9 + vec2(0., 4.)) - .5), cloud = .62 * hwNoise(vec2(p.x * .62 + way, p.y * .95 - way)) + .38 * hwNoise(vec2(p.x * 1.7 + 9., p.y * 2.3 + way));
  return (.032 + .37 * heap) * (.35 + 1.3 * cloud) * smoothstep(.10, .45, p.y);
}
`;var Bx=Jt.has("house"),qd={front:4.24,rear:4.28};function Gd(e,t,n,o,a,i,r){let s=x=>new t.Color(...x.map(d=>d/255)).convertSRGBToLinear(),p={uPlasterCenter:{value:new t.Vector3(...n.center)},uPlasterLit:{value:s(n.lit_srgb)},uFrontLit:{value:s(n.front_lit_srgb||n.lit_srgb)},uPlasterShade:{value:s(n.shade_srgb)},uRearShade:{value:s(n.rear_shade_srgb)},uPlasterMedian:{value:s(n.source_median_srgb)},uWearBounds:{value:new t.Vector4(...n.weathered_corners)},uSideTextureStrength:{value:n.side_texture_strength??.22},uGablePaint:{value:e.name.startsWith("WEB_HM_home_plaster_38")?1:0},uGableMedian:{value:s([127,128,110])},uPlasterSun:o,uPlasterLive:r,uWallSun:yn,uNoSun:Bt,uCleanDay:xa,uLimeTile:ya.lime,uWallTile:it,uShMatrix:a.matrix,uShMap:a.map,uShNear:a.near,uShSize:a.size,uShOn:a.on,uShLite:a.lite,uHwOpen:Ot.rect,uHwOpenSpan:Ot.span,uHwOpenNo:Ot.no,uHwOpenKind:Ot.kind};dr.sun=o,dr.live=r,e.onBeforeCompile=x=>{Object.assign(x.uniforms,p),x.vertexShader=`uniform mat4 uShMatrix; uniform vec4 uWearBounds; varying float vQuietSide; uniform vec3 uPlasterCenter; varying vec4 vShCoord;
      varying vec3 vPlasterWorld; varying vec3 vPlasterNormal; varying vec3 vPlasterLocal; varying float vWallAxis;
`+x.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
      vPlasterWorld=(modelMatrix*vec4(position,1.0)).xyz;
      vPlasterLocal=vec3(position.x,-position.z,position.y);





      vWallAxis=abs(normal.x)>abs(normal.z) ? 1. : 0.;
      vQuietSide=(abs(normal.x)>.75 && position.x<uWearBounds.x+.10) ? 1. : 0.;
      vec3 wallNormal=abs(normal.x)>abs(normal.z) ? vec3(sign(normal.x),0.,0.) : vec3(0.,0.,sign(normal.z));
      if(abs(normal.y)>.9) wallNormal=vec3(0.,sign(normal.y),0.);
      vPlasterNormal=inverseTransformDirection(normalize(normalMatrix*wallNormal),viewMatrix);
      vec3 radial=vec3(vPlasterWorld.x-uPlasterCenter.x,0.,vPlasterWorld.z-uPlasterCenter.z);
      if(dot(vPlasterNormal,radial)<0.)vPlasterNormal=-vPlasterNormal;
      vShCoord=uShMatrix*vec4(vPlasterWorld,1.0);   // (the house's bend is added after this, web/src/main.js)`),x.fragmentShader=x.fragmentShader.replace("#include <map_fragment>",`
      #ifdef USE_MAP


      vec4 paint=plasterPaint(map,vMapUv); float run=max(uGablePaint,step(.5,vWallAxis));
      if(run>0.) paint.rgb=mix(paint.rgb,mix(softPic(map,vMapUv,6.+2.5*uGablePaint).rgb,paint.rgb,.20),run);
      diffuseColor*=paint;
      #endif`),x.fragmentShader=`
      vec4 plasterPaint(sampler2D pigmentMap,vec2 uv){


        return texture2D(pigmentMap,uv);
      }
      uniform mat4 uShMatrix; vec4 plasterSh;
      uniform vec3 uPlasterCenter,uFrontLit,uPlasterLit,uPlasterShade,uRearShade,uPlasterMedian,uPlasterSun;
      uniform float uPlasterLive,uSideTextureStrength,uGablePaint,uWallSun; uniform vec3 uGableMedian; uniform float uNoSun,uCleanDay; varying float vQuietSide; uniform vec4 uWearBounds; varying vec3 vPlasterWorld,vPlasterNormal,vPlasterLocal; varying float vWallAxis;
`+bi+di+Jo+ou+wa+Id+Sf+vl+i.replaceAll("vShCoord.xyz/vShCoord.w","plasterSh.xyz/plasterSh.w")+x.fragmentShader.replace("#include <opaque_fragment>",`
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
      ${nu}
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
      ${Bx?`{




        float zb=vPlasterLocal.z, fw=max(.007,fwidth(zb));
        float eaveEdge=mix(mix(${qd.rear},${qd.front},front),4.16,smoothstep(.055,.14,fw));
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
      #include <opaque_fragment>`)},e.customProgramCacheKey=()=>"limewash-relief"}var Hx={z:.958,top:4.55},Wx={z:.99,top:4.538};function Ud({v:e,tri:t,grain:n}){let o=bo[0],a=(o.x[0]+o.x[1])/2,i=9794382,r=7096885,s=(f,l,u,b,h)=>{t(f,l,u,h),t(f,u,b,h)};function p(f,l,u,b,h,S,y,g,v,w,_=!1){let k=E=>[[-1,-1],[1,-1],[1,1],[-1,1]].map(([M,T])=>{let R=M*h/2,D=T*S/2,L=f(l+R,u+D,b+E);return L.uv=_?[D+u,R+l+E,.8]:[R+l,D+u+E,.8],L}),z=k(0),m=k(y);n(E=>E.uv),s(...m,g),s(...z.slice().reverse(),v);for(let E=0;E<4;E++){let M=(E+1)%4;s(z[E],z[M],m[M],m[E],E===2?w:v)}n(null)}function x(f,l){let u=-6.91+.558*l,b=4.218,h=.683*l,S=(z,m=0)=>{let E=.043-m;return[f(u-E,b+m,z),f(u+E,b+m,z),f(u+E,b+.144,z),f(u-E,b+.144,z)]},y=S(.01),g=S(.244),v=S(.25,.005);for(let z of[0,1,3]){let m=(z+1)%4;n(E=>[E.z+h,(z?E.y:E.x)+.59*h,.8]),s(y[z],y[m],g[m],g[z],r),s(g[z],g[m],v[m],v[z],i)}let w=.33*Math.sin(l*2.64);n(z=>{let m=z.x-a-u,E=m/.038+w;return[h+1.6*m,.37*h+.87*(z.y-b)-.016*E*E,.9]});let _=v[0],k=v[3];for(let z=1;z<=4;z++){let m=v[0].clone().lerp(v[1],z/4),E=v[3].clone().lerp(v[2],z/4);s(_,m,E,k,i),_=m,k=E}n(null)}function d(){let f=(l,u,b)=>e(a+l,u,o.hinge[1]+b);for(let l=0;l<23;l++)x(f,l);c(e,Hx)}function c(f,{z:l,top:u}){let b=-5.355,h=0;for(;b<8.285;){let S=Math.min(.36+.13*(.5+.5*Math.sin(h*2.39)),8.285-b),y=u+.006*Math.sin(h*1.73),g=.004*Math.sin(h*3.1+.6);p(f,b+S/2,(y+u-.08)/2,l-.03+g,S+.001,y-u+.08,.03,[10324588,10982517,9732452][h%3],8219731,11574396),b+=S,h++}p(f,1.465,u-.041,l-.1,13.2,.16,.012,3023128,3023128,3023128)}return{porch:d,rear:()=>c((f,l,u)=>e(2.93-f,l,-7.025-u),Wx)}}function Vd(e){for(let t=0;t<e.count;t++){let n=e.getZ(t),o=e.getY(t),a=Math.min(5.36-.8167*n,11.108+.8167*n)-.085;o>a&&o>4.3&&e.setY(t,a)}}var cn={y:[4.25,4.48],z:[-8.11,-7.76],x:[-4.89,7.82]},Ia={v:.508,height:.056,run:.42};function $d(e){let{position:t,uv:n}=e.attributes,o=e.index,a=new Set,i=new Set;for(let s=0;s<o.count;s+=3){let p=[o.getX(s),o.getX(s+1),o.getX(s+2)],x=p.every(d=>(t.getX(d)<-4.95||t.getX(d)>7.87)&&t.getY(d)>4.3&&n.getY(d)>.74&&n.getY(d)<.775);p.forEach(d=>(x?a:i).add(d))}let r=0;for(let s of a)if(!i.has(s)){let p=t.getX(s),x=t.getY(s),d=t.getZ(s),c=x+.8167*Math.abs(d+3.5125)-8.057,f=Math.min(1,Math.max(0,p<0?-4.98-p:p-7.91)/.4);n.setXY(s,d*Ia.run,Ia.v+Ia.height*Math.min(1,Math.max(0,f>.9?.5+c*3.2:f*.5))),r++}return{count:r,shared:a.size-r}}function jd(e){let{position:t,uv:n}=e.attributes,o=e.index,a=f=>{let l=t.getX(f),u=t.getY(f),b=t.getZ(f);return(l<cn.x[0]||l>cn.x[1])&&u>cn.y[0]&&u<cn.y[1]&&b>cn.z[0]&&b<cn.z[1]},i=f=>t.getX(f)>7.89&&t.getY(f)>.004&&t.getY(f)<.09&&t.getZ(f)>-5.85&&t.getZ(f)<-4.57,r=f=>t.getX(f)>7.88&&t.getX(f)<7.915&&t.getZ(f)>.705&&t.getZ(f)<.74&&t.getY(f)>3.9&&t.getY(f)<4.74,s=new Set,p=new Set,x=0,d=0;for(let f=0;f<o.count;f+=3){let l=[o.getX(f),o.getX(f+1),o.getX(f+2)];if(l.every(i)){for(let b=1;b<3;b++)o.setX(f+b,l[0]);x++}if(l.every(r)){for(let b=1;b<3;b++)o.setX(f+b,l[0]);d++}let u=l.every(a)?s:p;l.forEach(b=>u.add(b))}let c=0;for(let f of s)if(!p.has(f)){let l=t.getX(f),u=t.getY(f),b=t.getZ(f);n.setXY(f,(l+b)*Ia.run,Ia.v+Ia.height*(u-cn.y[0])/(cn.y[1]-cn.y[0])),c++}return{count:c,shared:s.size-c,planks:x,ribbons:d}}function Kd(e,t,n,o=[],a=!1){let i=(y,g,v)=>new e.Vector3(y,g,v),r=[],s=[],p=[],x=null;function d(y,g,v,w){let _=new e.Color(w);for(let k of[y,g,v])r.push(k.x,k.y,k.z),s.push(_.r,_.g,_.b),x?p.push(...x(k)):p.push(0,0,0)}function c(y,g,v,w){let _=g.clone().sub(y).normalize(),k=_.clone().cross(Math.abs(_.z)<.9?i(0,0,1):i(0,1,0)).normalize(),z=_.clone().cross(k),m=E=>k.clone().multiplyScalar(v*Math.cos(E*Math.PI/3)).addScaledVector(z,v*Math.sin(E*Math.PI/3));for(let E=0;E<6;E++){let M=m(E),T=m(E+1),R=y.clone().add(M),D=g.clone().add(M),L=y.clone().add(T),N=g.clone().add(T);d(R,L,D,w),d(L,N,D,w),d(g,D,N,w)}}function f(y){let g=new e.BufferGeometry;g.setAttribute("position",new e.Float32BufferAttribute(r,3)),g.setAttribute("color",new e.Float32BufferAttribute(s,3)),g.computeVertexNormals(),g.computeBoundingBox(),g.computeBoundingSphere();let v=new e.MeshBasicMaterial({vertexColors:!0,side:e.DoubleSide});g.setAttribute("mill",new e.Float32BufferAttribute(p,3)),v.customProgramCacheKey=()=>"painted-sills",v.onBeforeCompile=_=>{_.uniforms.uWoodTile=it,_.vertexShader=`attribute vec3 mill; varying vec3 vMill;
`+_.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vMill=vec3(mill.xy,mill.z*mix(.12,1.,smoothstep(-.8,-.3,normal.y)));      // (hardly any brush on an underside: its pale coat was a smear in the deepest shade)`),_.fragmentShader=zt+`varying vec3 vMill;
`+_.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>

        float pxMill=max(length(dFdx(vMill)),length(dFdy(vMill))); vec3 oldWood=woodPaint(diffuseColor.rgb*vec3(1.55,1.46,1.26),vMill.xy,0.,.30,pxMill);
        vec3 worn=oldWood*vec3(.70,.60,.50); float mid=max(dot(diffuseColor.rgb,vec3(.62,.60,.22)),.004); worn*=clamp(pow(max(dot(worn,vec3(.36,.52,.12)),.0005)/mid,.75)*1.12,.22,1.45);
        oldWood=mix(worn,oldWood,smoothstep(.010,.045,pxMill));
        diffuseColor.rgb=mix(diffuseColor.rgb,oldWood,vMill.z);`)},t(v),La(v);let w=new e.Mesh(g,v);return w.name=y,w.userData.doorHardware=!1,w.userData.houseWarp=!0,w.userData.keepPainted=!0,w.receiveShadow=!0,n.add(w),w}let l=y=>{let g=y.geometry.boundingBox;return g.max.x-g.min.x<g.max.z-g.min.z?"gable":g.min.z>-3.52?"front":"rear"},u=0;function b(y,g,v,{door:w,pair:_,wall:k,underEave:z,sunk:m=0}){let E=g/2,M=v/2,T=w?.092:.066,R=[4601385,11045210,7760717,11835493,5589042];function D(B,C,I,A,H,F,P,G=R){let U=H/2,$=Math.min(.011,U*.42),ae=[[-U,F],[-U,P-$],[-U+$,P],[U-$,P],[U,P-$],[U,F]],Z=++u*.381;function J(ne){return ae.map(([ve,X])=>{let Y=B?y(C+ve,I+ne,X):y(C+ne,I+ve,X);return Y.boardUV=[ne+Z,ve+X*.46+Z*.37,1],Y})}let re=J((B?-1:1)*A/2),te=J((B?1:-1)*A/2);x=ne=>ne.boardUV;for(let ne=0;ne<5;ne++)d(re[ne],re[ne+1],te[ne],G[ne]),d(te[ne],re[ne+1],te[ne+1],G[ne]),ne>0&&ne<5&&(d(re[0],re[ne],re[ne+1],6047541),d(te[0],te[ne],te[ne+1],7559744));x=null}let L=[3615524,7821113,5325358,8874305,4272676],N=E+(w?.006:-.025),W=2*(N+T);for(let B of[-1,1]){let C=B*(N+T/2);D(!0,C,0,v,T,-.028,.053-m),D(!0,B*(N+.008),0,v,.016,.049,.067,L);for(let I of[M-.072,.082-M])c(y(C,I,.05),y(C,I,.058),.007,5193004)}if(z)k==="front"?(D(!1,0,M+.028,W,.056,-.026,.065),u+=2,D(!1,0,M+.064,W+.056,.022,.008,.094,L)):(u+=3,D(!1,0,M+.069,W+.104,.022,.008,.118,L));else{if(D(!1,0,M+.031,W,.062,-.026,.064),D(!1,0,M+.069,W+.044,.018,-.019,.077,L),D(!1,0,M+.095,W+.106,.034,-.025,w?.16:.108),_&&D(!0,0,0,v,.082,-.012,.063),w||_)return;D(!1,0,M+.117,W+.119,.013,.008,.116,L)}for(let B of[-M*.685,M*.67]){let C=N-.011;c(y(C,B-.042,.071),y(C,B+.042,.071),.012,5784622),c(y(C,B+.028,.071),y(C,B+.043,.071),.013,12095838)}if(k==="front"){D(!1,0,-M-.026,W,.055,-.026,.053);return}D(!1,0,-M-.063,W-.071,.072,-.032,.054,L),D(!1,0,-M-.015,W+.102,.049,-.036,.157),D(!1,0,-M-.047,W+.067,.017,.021,.135,L);for(let B of[-1,1]){let C=B*(E-.053),I=[[-.055,.04],[-.055,.13],[-.082,.13],[-.11,.084],[-.178,.061],[-.178,-.016]],A=P=>I.map(([G,U])=>y(C+P*.025,G-M,U)),H=A(-1),F=A(1);for(let P=1;P<H.length;P++)d(H[P-1],F[P-1],H[P],5323305),d(F[P],F[P-1],H[P],6769974),P>1&&(d(H[0],H[P-1],H[P],5654063),d(F[0],F[P-1],F[P],8480330))}}let h=Ud({v:i,tri:d,grain:y=>{x=y}}),S={};for(let y of[...o].sort((g,v)=>l(g).localeCompare(l(v)))){let R=function(L,N,W,B,C){let I=W*.5,A=[[-B,-.003],[-B,C-.005],[-B*.65,C],[B*.65,C],[B,C-.005],[B,-.003]],H=A.map(([G,U])=>L?T(N+G,-I,U):T(-I,N+G,U)),F=A.map(([G,U])=>L?T(N+G,I,U):T(I,N+G,U)),P=L?[5850677,11963478,8875340,7689017,4732968]:[4732968,6900789,9466704,13609586,9598543];for(let G=0;G<5;G++)d(H[G],H[G+1],F[G],P[G]),d(F[G],H[G+1],F[G+1],P[G])},g=l(y),v=S[g]??={start:r.length/3,count:0};if(!v.count&&a&&g!=="gable"){g==="front"?h.porch():h.rear();let L=bo[g==="front"?0:1];b((N,W,B)=>i((L.x[0]+L.x[1])/2+L.side*N,(L.y[0]+L.y[1])/2+W,L.hinge[1]+L.side*B),L.x[1]-L.x[0],L.y[1]-L.y[0],{door:!0,sunk:g==="rear"?.035:0})}let w=y.geometry.boundingBox,_=w.getCenter(i()),k=w.getSize(i()),z=k.z>k.x,m=z?i(Math.sign(_.x-1.47),0,0):i(0,0,Math.sign(_.z+3.52)),E=i(0,1,0).cross(m),M=Math.max(k.x,k.z),T=(L,N,W)=>_.clone().addScaledVector(E,L).addScaledVector(m,W).setY(_.y+N);c(T(-.038,.005,.036),T(.022,.005,.036),.009,6705206),c(T(.018,.005,.036),T(.03,.028,.04),.01,11962696),R(!0,0,.94*k.y,.016*M,.026),R(!1,0,.91*M,.009*k.y,.02);for(let L of[-1,1])R(!0,L*.452*M,.94*k.y,.012*M,.022),R(!1,L*.462*k.y,.92*M,.008*k.y,.023);g==="rear"&&_.y<2.4&&_.x>3?_.x<4.666&&b((L,N,W)=>T(L-M*.5,N,W),2*M,k.y,{pair:!0}):b(T,M,k.y,{wall:g,underEave:!z&&_.y>2.4}),v.count=r.length/3-v.start}r.length&&(f("window_beads").userData.sashRanges=S)}var{sin:Mo,cos:Qn,PI:Oo,min:qa,max:Zi,hypot:Xd}=Math,jl=2*Oo,Qd=100,Jd=200,Nx={wood:0,arris:1,end:2,iron:3,pane:4,turned:5,brass:6,dark:7,lamp:8,copper:9,sill:10},Fe=Nx,Kl={front:{planks:[.212,.222,.236,.216,.206],straps:[.268,1.622],ledge:.062,light:al.front,hand:[.962,.985],ring:!0,pale:[.59,.388,.184],deep:[.328,.178,.068]},rear:{planks:[.214,.226,.22,.232,.208],straps:[.268,1.622],ledge:.066,light:al.rear,hand:[.968,.985],ring:!1,pale:[.455,.228,.094],deep:[.232,.098,.038]}},em=e=>[e.x[1]-e.x[0],e.y[1]-e.y[0]];function tm(e,t){let[n,o]=em(t),a=(x,d,c)=>[t.x[0]+x,t.y[0]+d,t.hinge[1]+t.side*c],i=[],r=e.count;e.shift=x=>{let d=a(...x);return i.push(d),d};function s(x,d){let c=e.index.length,f=a(...x);d();let l=0;for(let u=c;u<e.index.length;u+=3){let[b,h,S]=[0,1,2].map(y=>i[e.index[u+y]-r].map((g,v)=>g-f[v]));l+=b[0]*(h[1]*S[2]-h[2]*S[1])+b[1]*(h[2]*S[0]-h[0]*S[2])+b[2]*(h[0]*S[1]-h[1]*S[0])}if(l<0)for(let u=c;u<e.index.length;u+=3){let b=e.index[u+1];e.index[u+1]=e.index[u+2],e.index[u+2]=b}}function p(x,[d,c],f,l,{r:u=.005,id:b=1,kind:h=Fe.wood,edges:S=[h,h],rows:y=4,dip:g=0,ends:v=!0}={}){let w=(f[0]+f[1])/2,_=(f[1]-f[0])/2,k=(d+c)/2,z=(D,L)=>g&&L>w?g*Zi(0,1-((D-k)/(.4*(c-d)))**2)**2:0,m=(D,L,N)=>{let W=L-z(D,L);return x==="y"?[L,D,N]:[D,W,N]},E=u>0,M=E?[[[f[0]+u,l[1]],[f[1]-u,l[1]],h],[[f[1]-u,l[1]],[f[1],l[1]-u],Fe.arris],[[f[1],l[1]-u],[f[1],l[0]+u],S[1]],[[f[1],l[0]+u],[f[1]-u,l[0]],Fe.arris],[[f[1]-u,l[0]],[f[0]+u,l[0]],h],[[f[0]+u,l[0]],[f[0],l[0]+u],Fe.arris],[[f[0],l[0]+u],[f[0],l[1]-u],S[0]],[[f[0],l[1]-u],[f[0]+u,l[1]],Fe.arris]]:[[[f[0],l[1]],[f[1],l[1]],h],[[f[1],l[1]],[f[1],l[0]],S[1]],[[f[1],l[0]],[f[0],l[0]],h],[[f[0],l[0]],[f[0],l[1]],S[0]]],T=([D,L])=>[qa(f[1]-u,Zi(f[0]+u,D)),qa(l[1]-u,Zi(l[0]+u,L))],R=E?[[d,d+u,1,0],[d+u,c-u,y],[c-u,c,1,1]]:[[d,c,y]];e.id=b,s(m(k,w,(l[0]+l[1])/2),()=>{for(let[D,L,N]of M)for(let[W,B,C,I]of R)e.net(C,1,(A,H)=>{let F=[D[0]+(L[0]-D[0])*A,D[1]+(L[1]-D[1])*A],P=W+(B-W)*H;(I===0&&H===0||I===1&&H===1)&&(F=T(F)),e.put(m(P,...F),P-k,F[0]-w,I===void 0?N:Fe.arris)});if(v)for(let D of[d,c])e.net(1,1,(L,N)=>e.put(m(D,f[0]+u+L*2*(_-u),l[0]+u+N*(l[1]-l[0]-2*u)),L*2*_,N*(l[1]-l[0]),Fe.end));if(v){let D=e.index.length;for(let L=D-6;L<D;L+=3){let N=e.index[L+1];e.index[L+1]=e.index[L+2],e.index[L+2]=N}}})}return{W:n,H:o,at:a,solid:s,stock:p}}function Yd(e,t,n){let{a:o,y:a,w:i,tall:r}=e,s=i+n;if(!r)return Array.from({length:t+1},(d,c)=>[o+s*Qn(c/t*jl),a+s*Mo(c/t*jl)]);let p=Array.from({length:t-5},(d,c)=>[o+s*Qn(c/(t-6)*Oo),a+.04+s*Mo(c/(t-6)*Oo)]),x=a-r-n;return[...p,p.at(-1),[o-s,x],[o-s,x],[o+s,x],[o+s,x],p[0]]}function Px(e,t,n){let o=Kl[t.id],{W:a,H:i,solid:r,stock:s}=tm(e,t),p=-tl,x=0;o.planks.forEach((h,S)=>{let y=S===o.planks.length-1,g=y?a:x+h,v=.0011*Mo(S*2.4+1);s("y",[.004,i],[x,g],[p-v,v],{r:n?.0058:0,id:S+1,edges:[S?Fe.dark:Fe.wood,y?Fe.wood:Fe.dark],rows:4}),x=g});for(let[h,S]of o.straps.entries()){let y=(o.ledges||o.straps)[h];s("a",[.046,a-.046],[y-o.ledge,y+o.ledge],[p-.03,p+.001],{r:n?.009:0,id:8+h,rows:4});let g=[[0,.01806],[.012,.02494],[.04,.02451],[.08,.02107],[.128,.01591],[.162,.01075],[.172,.00903],[.18,.01161],[.1888,.01935],[.1984,.02451],[.2088,.02236],[.2192,.01419],[.2288,.005332],[.2336,688e-6]],v=n?g:g.filter((w,_)=>[0,1,4,6,9,11,13].includes(_));if(e.id=20+h,r([.11,S,-.002],()=>{for(let w=0;w<(n?4:1);w++)e.net(v.length-1,1,(_,k,z,m)=>{let[E,M]=v[m],T=qa(.0042,M*.45),R=.0062-.0016*E/.23,D=n?[[-M,-.002],[-M+T,R],[0,R+(E>.176?.0036:.0012)],[M-T,R],[M,-.002]][w+z]:[z?M:-M,.005];e.put([E,S+D[0],D[1]],E,D[0],Fe.iron)})}),r([0,S,0],()=>e.turned([0,S,0],[0,1,0],n?[[-.071,0],[-.065,.0105],[-.057,.007],[-.055,.0128],[-.019,.0128],[-.019,.0116],[.019,.0116],[.019,.0128],[.055,.0128],[.057,.007],[.065,.0105],[.071,0]]:[[-.066,0],[-.066,.012],[.066,.012],[.066,0]],Fe.iron,n?8:5)),n)for(let w of[.046,.118])r([w,S,.004],()=>e.turned([w,S,.004],[0,0,1],[[0,.0088],[.0048,.007],[.007,0]],Fe.iron,7));if(n)for(let w=0;w<5;w++){let _=.105+w*(a-.21)/4;r([_,y,p-.029],()=>e.turned([_,y,p-.029],[0,0,-1],[[0,.008],[.0046,0]],Fe.iron,6))}}let{light:d}=o,c=n?d.tall?30:28:14;for(let[h,S]of[[.001,1],[p-.001,-1]]){e.id=30+S;let y=n?[[0,0],[0,.0175],[.005,.0228],[.0115,.0232],[.0185,.0155],[.026,.0133],[.0315,0]]:[[0,0],[.004,.022],[.022,.02],[.0315,0]],g=0,v=y.map(([z])=>Yd(d,c,z));r([d.a,d.y,h],()=>e.net(y.length-1,v[0].length-1,(z,m,E,M)=>{E||(g=M?g+Xd(y[M][0]-y[M-1][0],y[M][1]-y[M-1][1]):0),e.put([...v[M][E],h+S*y[M][1]],z*(d.tall?1.05:.75),g,Fe.turned)}));let w=Yd(d,c,.001),_=h+S*.003;r([d.a,d.y,h-S*.02],()=>{let z=e.put([d.a,d.y,_],0,0,Fe.pane),m=w.map(([E,M])=>e.put([E,M,_],E-d.a,M-d.y,Fe.pane));for(let E=1;E<m.length;E++)e.index.push(z,m[E-1],m[E])});let k=(z,m,E)=>s(z,m,[E-.0055,E+.0055],S>0?[_-.002,_+.0105]:[_-.0105,_+.002],{r:n?.003:0,id:40,kind:Fe.turned,rows:1,ends:!1});d.tall?(k("y",[d.y-d.tall,d.y+.04+d.w],d.a),k("a",[d.a-d.w,d.a+d.w],d.y+.012)):(k("y",[d.y-d.w,d.y+d.w],d.a),k("a",[d.a-d.w,d.a+d.w],d.y))}let[f,l]=o.hand;for(let[h,S]of[[.001,1],[p-.001,-1]]){e.id=50;let y=(g,v)=>1+(v<.45?(o.ring?.115:.05)*Qn((o.ring?4:6)*g):0);if(r([f,l,h],()=>e.turned([f,l,h],[0,0,S],n?[[0,.046],[.0034,.046],[.0062,.041],[.008,.029],[.0145,.0212],[.0205,.0195]]:[[0,.046],[.006,.04],[.0205,.019]],Fe.iron,n?20:8,y)),n){let g=l-.118;r([f,g,h],()=>e.turned([f,g,h],[0,0,S],[[0,.026],[.0028,.025],[.004,.021],[.0044,0]],Fe.iron,18,v=>1/Xd(Qn(v)/.62,Mo(v)/1.25)*1)),r([f,g,h],()=>e.turned([f,g+.006,h+S*.0046],[0,0,S],[[0,.0058],[2e-4,0]],Fe.dark,10)),r([f,g,h],()=>e.net(1,1,(v,w)=>e.put([f+(v-.5)*(.004+.004*(1-w)),g-.013+w*.018,h+S*.0048],0,0,Fe.dark)))}if(e.id=50+Qd,r([f,l,h+S*.019],()=>e.turned([f,l,h+S*.019],[0,0,S],n?[[0,.0165],[.006,.0165],[.0085,.0145],[.0165,.0162],[.0245,.013],[.028,0]]:[[0,.016],[.026,.012],[.028,0]],Fe.iron,n?12:6)),o.ring){let v=n?20:10,w=Array.from({length:v+1},(_,k)=>{let z=k/v*jl+Oo/2;return[f+.046*Qn(z),l-.046+.006+.046*Mo(z),h+S*(.03-.012*(1-Mo(z)))]});r([f,l-.046,h+S*.03],()=>e.cord(w,_=>.0056+.0026*Mo(Oo*_)**4,Fe.iron,n?6:4,null,[0,0,1]))}else{let g=n?15:6,v=Array.from({length:g+1},(w,_)=>{let k=_/g,z=Zi(0,k-.8)/.2;return[f-.15*qa(k/.8,1)-.013*Mo(z*Oo*.9),l+.01*Mo(k*Oo)-.005*k-.016*(1-Qn(z*Oo*.9)),h+S*(.034+.01*Mo(qa(1,k*2.2)*Oo/2))]});r([f-.07,l,h+S*.04],()=>e.cord(v,w=>w<.001||w>.999?4e-4:.0118-.0052*w+.0022*Mo(Oo*qa(1,w/.8))**2,Fe.iron,n?8:5,w=>1+.16*Qn(2*w),[0,0,1]))}}let u=p-.003,b=l+.064;if(s("a",[a-.315,a-.031],[b-.0085,b+.0085],[u-.0085,u],{r:n?.0022:0,id:60+Jd,kind:Fe.iron,rows:2}),e.id=61,n){r([a-.315,b,p],()=>e.turned([a-.305,b,p],[0,0,-1],[[0,.017],[.0125,.017],[.0155,.013],[.0165,0]],Fe.iron,12));let h=a-.165;r([h,b+.012,p-.008],()=>e.cord([[h,b-.024,p+.002],[h,b-.024,p-.012],[h,b-.016,p-.0185],[h,b+.032,p-.0185],[h,b+.04,p-.012],[h,b+.04,p+.002]],.0048,Fe.iron,6,null,[1,0,0]))}}function Ox(e,t,n){let o=Kl[t.id],{W:a,solid:i,stock:r}=tm(e,t),s=-tl,p=o.hand[1]+.064;r("a",[-.055,a+.055],[-.052,-.0015],[-.118,t.side>0?.03:.034],{r:n?.008:.004,id:70,kind:Fe.sill,rows:n?16:6,dip:n?.0085:.006}),n&&(e.id=71,r("y",[p-.038,p+.034],[a-.0275,a-.024],[s-.036,s-.004],{r:.001,id:71,kind:Fe.iron,rows:1}),r("y",[p-.02,p-.009],[a-.04,a-.026],[s-.03,s-.003],{r:.002,id:71,kind:Fe.iron,rows:1}),i([a-.038,p,s-.016],()=>e.cord([[a-.036,p-.014,s-.016],[a-.043,p-.008,s-.016],[a-.046,p+.006,s-.016]],d=>.0045-.0015*d,Fe.iron,5,null,[0,0,1])));let x=lr[t.id];e.shift=d=>d,Mf(e,x,t.side,n)}function om(e,t,n){let o=fi();t(o,e,!0);let a=o.index.length;t(o,e,!1);let i=o.geometry(),r=i.index.array,s=new we(r.slice(0,a),1),p=new we(r.slice(a),1);return i.setIndex(s),i.computeBoundingBox(),i.computeBoundingSphere(),{geometry:i,lod:{near:s,far:null,on:"near",fine:[{error:n,index:p}]}}}var Cx=e=>om(e,Px,.006),Fx=e=>om(e,Ox,.006),Ix=`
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
${kf}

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

`;function Zd(e,t,n,o,a=null,i={}){let r=Kl[e.id],[s,p]=em(e),x=lr[e.id],d=(b,h,S,y)=>({value:new Ze(b,h,S,y)}),c=new so({name:n?"door "+e.id+" still":e.paint}),f={uDoorAt:d(e.x[0],e.y[0],e.hinge[1],e.side),uDoorSize:{value:new Se(s,p)},uDoorLight:d(r.light.a,r.light.y,r.light.w,r.light.tall),uDoorHand:d(...r.hand,r.ring?1:0,r.ledge),uDoorStraps:{value:new Se(...r.straps)},uDoorLedges:{value:new Se(...r.ledges||r.straps)},uDoorPale:{value:new K(...r.pale)},uDoorDeep:{value:new K(...r.deep)},uDoorLamp:{value:new K(x.x,x.y,x.z)},uDoorMoves:o,uDoorHome:{value:new Te},uWindowSky:{value:null},uSkyShift:{value:0},uSkyNear:{value:0},...i};c.onBeforeCompile=b=>{a&&(a.updateWorldMatrix(!0,!1),f.uDoorHome.value.copy(a.matrixWorld).invert()),Object.assign(b.uniforms,f,{uWoodTile:it}),b.vertexShader=`attribute vec3 made; attribute float own; uniform vec4 uDoorAt; uniform vec2 uDoorSize; uniform vec4 uDoorHand; uniform vec3 uDoorMoves; varying vec4 vDoor; varying vec3 vDoorP, vDoorN, vDoorEye, vDoorWorld;
vec3 drTurn(vec3 v,float a){ float s=sin(a),c=cos(a); return vec3(c*v.x-s*v.y,s*v.x+c*v.y,v.z); }
`+b.vertexShader.replace("#include <beginnormal_vertex>",`#include <beginnormal_vertex>
      float drPart=own<50.?0.:own<${Qd}.?0.:own<${Jd}.?1.:2.;
      float drAngle=drPart<.5?0.:drPart<1.5?uDoorMoves.y*(uDoorHand.z>.5?-.95:.50):uDoorMoves.y*.20;
      if(drPart>.5)objectNormal=drTurn(objectNormal,drAngle);`).replace("#include <begin_vertex>",`#include <begin_vertex>
      vDoorP=vec3(position.xy-uDoorAt.xy,(position.z-uDoorAt.z)*uDoorAt.w);
      if(drPart>.5){ vec2 c=uDoorAt.xy+(drPart<1.5?uDoorHand.xy:vec2(uDoorSize.x-.305,uDoorHand.y+.064)); transformed=vec3(c,0.)+drTurn(transformed-vec3(c,0.),drAngle); }
      vDoor=vec4(made,own-drPart*100.); vDoorN=objectNormal;
      vDoorWorld=(modelMatrix*vec4(transformed,1.)).xyz; vDoorEye=(cameraPosition-vDoorWorld)*mat3(modelMatrix);`),b.fragmentShader=wa+zt+hi+Ix+b.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
      float drShine,drLit; vec3 drN=normalize(vDoorN+vec3(0.,0.,1e-5)); drN.z*=uDoorAt.w; vec3 drE=normalize(vDoorEye); drE.z*=uDoorAt.w;
      diffuseColor.rgb=doorPaint(vDoorP,vDoor,drN,drE,length(fwidth(vDoorP)),drShine,drLit);`)},c.customProgramCacheKey=()=>"the doors",t(c);let l=c.onBeforeCompile,u=c.customProgramCacheKey.bind(c);return c.onBeforeCompile=(b,h)=>{l(b,h),b.fragmentShader=b.fragmentShader.replace("#include <opaque_fragment>",`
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
      #include <opaque_fragment>`)},c.customProgramCacheKey=()=>u()+"-doors",La(c,.744,"(1.-smoothstep(.45,.95,uDoorMoves.x))*smoothstep(-.030,-.012,vDoorP.z)","(uDoorHome*vec4(vDoorWorld,1.))"),c}function nm(e,t,n,o,a){let i={value:new K},r=Cx(t),s=Fx(t);e.geometry.dispose(),e.geometry=r.geometry,e.material=Zd(t,n,!1,i,o,a);let p=new We(s.geometry,Zd(t,n,!0,i,o,a));p.name="IQ_door_"+t.id;for(let[x,d]of[[e,r.lod],[p,s.lod]])Object.assign(x.userData,{lod:d,houseWarp:!0,keepPainted:!0,basic:x.material,doorMoves:i.value,doorHardware:x!==e}),x.receiveShadow=!0;return e.userData.beside=p,o.add(p),[e,p]}function kr(e){let t=Object.entries(e.attributes),n=e.attributes.position?.count||0;if(e.index||n<6||e.groups.length||Object.keys(e.morphAttributes).length||t.some(([,x])=>x.isInterleavedBufferAttribute||x.isInstancedBufferAttribute||x.isGLBufferAttribute||!x.array||x.count!==n))return e;let o=t.map(([,x])=>({bytes:new Uint8Array(x.array.buffer,x.array.byteOffset,x.array.byteLength),size:x.itemSize*x.array.BYTES_PER_ELEMENT})),a=new Int32Array(2**Math.ceil(Math.log2(n*2))).fill(-1),i=a.length-1,r=new(n>65535?Uint32Array:Uint16Array)(n),s=[],p=(x,d)=>{for(let{bytes:c,size:f}of o)for(let l=0,u=x*f,b=d*f;l<f;l++)if(c[u+l]!==c[b+l])return!1;return!0};for(let x=0;x<n;x++){let d=2166136261;for(let{bytes:f,size:l}of o)for(let u=x*l,b=u+l;u<b;u++)d=Math.imul(d^f[u],16777619);let c=(d^d>>>15)&i;for(;a[c]>=0&&!p(x,s[a[c]]);)c=c+1&i;a[c]<0&&(a[c]=s.length,s.push(x)),r[x]=a[c]}if(s.length>n*.9)return e;for(let[x,d]of t){let c=new d.array.constructor(s.length*d.itemSize);s.forEach((f,l)=>c.set(d.array.subarray(f*d.itemSize,(f+1)*d.itemSize),l*d.itemSize)),e.setAttribute(x,new we(c,d.itemSize,d.normalized))}return e.setIndex(new we(r,1)),e}function Xl(e,t){let n=new Qe;for(let[o,a]of Object.entries(e.attributes)){let i=a.itemSize,r=new a.array.constructor(t.length*3*i);t.forEach((s,p)=>r.set(a.array.subarray(s*i,(s+3)*i),p*3*i)),n.setAttribute(o,new we(r,i,a.normalized))}return n}function am(e,t,n,o){let a=new We(t,n);a.name=o,a.castShadow=e.castShadow,a.receiveShadow=e.receiveShadow,a.userData={...e.userData},a.position.copy(e.position),a.quaternion.copy(e.quaternion),a.scale.copy(e.scale),e.parent.add(a)}function rm({planks:e,house:t,slab:n,light:o,rear:a}){e.updateWorldMatrix(!0,!1);let i=t.matrixWorld.clone().invert().multiply(e.matrixWorld),r=new K;s(),a&&p(),kr(e.geometry);function s(){let x=e.geometry.index?e.geometry.toNonIndexed():e.geometry.clone(),d=x.attributes.position,c=[],f=-1e9,l=1e9;for(let S=0;S<d.count;S+=3){if([0,1,2].every(v=>(r.fromBufferAttribute(d,S+v).applyMatrix4(i),pl.old(r.x,r.y,r.z))))continue;let y=0,g=0;for(let v=0;v<3;v++)r.fromBufferAttribute(d,S+v).applyMatrix4(i),y+=r.x/3,g+=r.z/3;if(!(y>1.3&&y<3.16&&g>.62&&g<1.56)){c.push(S);continue}for(let v=0;v<3;v++)r.fromBufferAttribute(d,S+v).applyMatrix4(e.matrixWorld),f=Math.max(f,r.y),l=Math.min(l,r.y)}if(f<=-1e8)return;e.geometry.dispose(),e.geometry=Xl(x,c),l-=.23;let u=f-l,b=_d(n.w,u,n.d);b.applyMatrix4(new Te().makeBasis(n.x,new K(0,1,0),n.z).setPosition(n.at.x,l+u/2,n.at.z)),b.applyMatrix4(e.matrixWorld.clone().invert());let h=e.material.clone();o(h),Sd(h),am(e,b,h,"IQ_door_step_stone")}function p(){let x=e.geometry.index?e.geometry.toNonIndexed():e.geometry,d=x.attributes.position,c=[],f=[];for(let h=0;h<d.count;h+=3){let S=0,y=0,g=0,v=1e9;for(let _=0;_<3;_++)r.fromBufferAttribute(d,h+_).applyMatrix4(i),S+=r.x/3,y+=r.y/3,g+=r.z/3,v=Math.min(v,r.y);(S>a.x[0]-.08&&S<a.x[1]+.08&&g>a.hinge[1]-.105&&g<a.hinge[1]+.035&&v>a.y[0]-.025&&y>a.y[0]+.01?f:c).push(h)}if(!f.length)return;let l=Xl(x,c),u=Xl(x,f);for(let h of[l,u])h.computeBoundingSphere(),h.computeBoundingBox();x!==e.geometry&&x.dispose(),e.geometry.dispose(),e.geometry=l;let b=e.material.clone();b.onBeforeCompile=e.material.onBeforeCompile,b.customProgramCacheKey=e.material.customProgramCacheKey,b.color.multiply(new jt(...a.tint)),b.name=e.material.name+"_frame",am(e,u,b,"IQ_rear_door_frame"),kr(u)}}function im(e,t){let n=e.index,o=e.attributes.position;if(!n)return 0;let a=new Map,i=[],r=new Int32Array(o.count);for(let g=0;g<o.count;g++){let v=[o.getX(g),o.getY(g),o.getZ(g)],w=v.map(_=>Math.round(_*1e4)).join();a.has(w)||(a.set(w,i.length),i.push(v)),r[g]=a.get(w)}let s=i.length,p=(g,v)=>g<v?g*s+v:v*s+g,x=new Map;for(let g=0;g<n.count;g+=3)for(let v=0;v<3;v++){let w=r[n.getX(g+v)],_=r[n.getX(g+(v+1)%3)];w!==_&&x.set(p(w,_),(x.get(p(w,_))||0)+1)}let d=[...x].filter(([,g])=>g===1).map(([g])=>[Math.floor(g/s),g%s]),c=[...new Set(d.flat())],f=new Map;for(let[g,v]of d){let w=i[g],_=i[v].map((m,E)=>m-w[E]),k=Math.hypot(..._);if(k<2*.004)continue;let z=[];for(let m of c){let E=[i[m][0]-w[0],i[m][1]-w[1],i[m][2]-w[2]],M=(E[0]*_[0]+E[1]*_[1]+E[2]*_[2])/k/k;M*k<.004||(1-M)*k<.004||Math.hypot(E[0]-M*_[0],E[1]-M*_[1],E[2]-M*_[2])<.001&&z.push(m)}z.length&&f.set(p(g,v),z)}if(!f.size)return 0;let l=[],u=[...r],b=[],h=g=>i[u[g]],S=g=>{for(let v=0;v<3;v++){let w=g[v],_=g[(v+1)%3],k=g[(v+2)%3],z=h(w),m=h(_),E=f.get(p(u[w],u[_]))||f.get(g.cut?.[v]);if(!E)continue;let M=m.map((A,H)=>A-z[H]),T=M[0]**2+M[1]**2+M[2]**2,R=A=>((i[A][0]-z[0])*M[0]+(i[A][1]-z[1])*M[1]+(i[A][2]-z[2])*M[2])/T,D=E.map(A=>[R(A),A]).filter(([A])=>A>1e-4&&A<1-1e-4).sort((A,H)=>A[0]-H[0]);if(!D.length)continue;let[L,N]=D[D.length>>1],W=o.count+l.length,B=g.cut?.[v]??p(u[w],u[_]);l.push([w,_,L]),u.push(N);let C=[w,W,k],I=[W,_,k];C.cut=[B,void 0,g.cut?.[(v+2)%3]],I.cut=[B,g.cut?.[(v+1)%3],void 0],S(C),S(I);return}b.push(g[0],g[1],g[2])};for(let g=0;g<n.count;g+=3)S([n.getX(g),n.getX(g+1),n.getX(g+2)]);let y=o.count+l.length;for(let[g,v]of Object.entries(e.attributes)){let w=v.itemSize,_=new t(new v.array.constructor(y*w),w,v.normalized);for(let k=0;k<o.count;k++)for(let z=0;z<w;z++)_.setComponent(k,z,v.getComponent(k,z));l.forEach(([k,z,m],E)=>{let M=o.count+E;for(let T=0;T<w;T++)_.setComponent(M,T,g==="position"?i[u[M]][T]:_.getComponent(k,T)*(1-m)+_.getComponent(z,T)*m)}),e.setAttribute(g,_)}return e.setIndex(new t(new(y>65535?Uint32Array:Uint16Array)(b),1)),l.length}function sm(e){let t=e.index,n=e.attributes.position;if(!t)return 0;let o=new Map,a=Int32Array.from({length:n.count},(d,c)=>c),i=d=>{for(;a[d]!==d;)d=a[d]=a[a[d]];return d};for(let d=0;d<n.count;d++){let c=[n.getX(d),n.getY(d),n.getZ(d)].map(f=>Math.round(f*1e3)).join();o.has(c)?a[i(d)]=i(o.get(c)):o.set(c,d)}for(let d=0;d<t.count;d+=3){let c=i(t.getX(d));a[i(t.getX(d+1))]=c,a[i(t.getX(d+2))]=c}let r=new Map;for(let d=0;d<t.count;d+=3){let c=i(t.getX(d)),f=r.get(c)||r.set(c,{n:0,lo:[1e9,1e9,1e9],hi:[-1e9,-1e9,-1e9]}).get(c);f.n++;for(let l=0;l<3;l++){let u=t.getX(d+l);[n.getX(u),n.getY(u),n.getZ(u)].forEach((b,h)=>{f.lo[h]=Math.min(f.lo[h],b),f.hi[h]=Math.max(f.hi[h],b)})}}let s=d=>{let c=r.get(d),[f,l,u]=c.hi.map((b,h)=>b-c.lo[h]);return c.n<=24&&f<.4&&u<.4&&f>.1&&u>.1&&l>4},p=[];for(let d=0;d<t.count;d+=3)s(i(t.getX(d)))||p.push(t.getX(d),t.getX(d+1),t.getX(d+2));let x=(t.count-p.length)/3;return x&&e.setIndex(new t.constructor(new t.array.constructor(p),1)),x}var lm={waterLevel:.02,polygon:[[-7.987894694399442,-22.549935341269553],[-7.9771248615490435,-22.70002537855673],[-7.956132778892359,-22.841797932956577],[-7.9154523742137695,-22.997999377431473],[-7.867172068752532,-23.131831141397704],[-7.828849046631001,-23.2164294842829],[-7.75160247476648,-23.35458339250706],[-7.641948295944461,-23.51343848504676],[-7.514208167223112,-23.64982440836896],[-7.336780399498208,-23.79168626844341],[-7.107035874805265,-23.949429633356683],[-7.078409245022858,-23.94180337429376],[-6.99611732992006,-23.680307416175722],[-6.972159842021256,-23.593489317509714],[-6.940715121485183,-23.44358450252468],[-6.92589407647665,-23.26455149443727],[-6.929736836264584,-23.168526754231056],[-6.942886506066648,-23.032273676371776],[-6.973367385879903,-22.868357359752338],[-7.001719549127445,-22.77114103295838],[-7.043137963754038,-22.65590984496234],[-7.0871245666938485,-22.557976906402487],[-7.173073877334716,-22.406881644748765],[-7.240863331073182,-22.306325083134613],[-7.3325329328049635,-22.195155241179748],[-7.388805444456387,-22.138347527698798],[-7.519572131189774,-22.02806122001669],[-7.8229065805350695,-21.796120778863962],[-7.845394800355291,-21.80435338801289],[-7.94134316677993,-22.177827766216243],[-7.9742718719461765,-22.335138472207138],[-7.987497899897865,-22.462030493944205]],center:[-7.456798273348511,-22.890403912711033]};var Yl={center:[-1.7501424551010132,3.8930039405822754,-4.386573791503906],lit_srgb:[231,212,193],shade_srgb:[65,69,61],source_median_srgb:[241,236,227],changed_foot_faces:[0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31,32,33,34,35,36,37,38,39,40,41,42,43,44,45,46,47,48,49,50,51,52,53,54,55,56,57,58,59,60,61,62,63,64,65,66,67,68,69,70,71,72,73,74,75,76,77,78,79,80,81,82,83,84,85,86,87,88,89,90,91,92,93,94,95,96,97,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,114,115,116,117,118,119,120,121,122,123,124,125,126,127,128,129,130,131,132,133,134,135,136,137,138,139,140,141,142,143,144,145,146,147,148,149,150,151,152,153,154,155,156,157,158,159,160,161,162,163,164,165,166,167,168,169,2908,2909,2910,2911,2912,2913,2914,2915,2916,2917,2918,2919,2920,2921,2922,2923,2924,2925,2926,2927,2928,2929,2930,2931,2932,2933,2934,2935,2936,2937,2938,2939,2940,4063,4067,4068,4072,4073,4077,4223,4224,4225,4226,4227,4229,4230,4231,4234,4235,4236,4414,4415,19439,19440,19441],weathered_corners:[-4.984452296074341,-.7439188854702072,7.915547703925659,7.7821],texture_source:"reference/textures/facade/whole-house-oil-v171.png",rear_shade_srgb:[124,119,103],front_lit_srgb:[222,190,165],side_texture_strength:.22};var Qi={materials:{WEB_HM_home_window_4:{reflection:.94,blur:1},WEB_HM_home_window_18:{reflection:1.02,blur:.92},WEB_HM_home_window_19:{reflection:.52,blur:1.25,interior:0},WEB_HM_home_window_20:{reflection:1.05,blur:.8,interior:0,frontDaylight:1,frontGlazing:1,sideCurtains:0},WEB_HM_home_window_21:{reflection:1.05,blur:.8,interior:0,frontDaylight:1,frontGlazing:1,sideCurtains:0},WEB_HM_home_window_22:{reflection:1.05,blur:.8,interior:0,roomVariation:.045,blindOpening:0,frontDaylight:1,frontGlazing:1,sideCurtains:0},WEB_HM_home_window_23:{reflection:1.05,blur:.8,interior:0,roomVariation:.045,blindOpening:0,frontDaylight:1,frontGlazing:1,sideCurtains:0},WEB_HM_home_window_24:{reflection:1.05,blur:1,frontGlazing:1,frontDaylight:0,interior:0,blindOpening:0,sideCurtains:0,roomVariation:0,lift:.6},WEB_HM_home_window_25:{reflection:.84,blur:1.45},WEB_HM_home_window_32:{reflection:1.05,blur:.8,interior:0,roomVariation:.045,blindOpening:0,frontDaylight:1,frontGlazing:1,sideCurtains:0},WEB_HM_home_window_33:{reflection:1.05,blur:.8,interior:0,roomVariation:.045,blindOpening:0,frontDaylight:1,frontGlazing:1,sideCurtains:0},WEB_HM_home_window_34:{reflection:1.05,blur:.8,interior:0,roomVariation:.045,blindOpening:0,frontDaylight:1,frontGlazing:1,sideCurtains:0},WEB_HM_home_window_35:{reflection:1.05,blur:.8,interior:.94,roomVariation:-.025,blindOpening:0,frontDaylight:1,frontGlazing:1,sideCurtains:1},WEB_HM_home_window_36:{reflection:1.05,blur:.8,interior:.94,roomVariation:.045,blindOpening:0,frontDaylight:1,frontGlazing:1,sideCurtains:1}},views:{original:{label:"Front upper left \u2014 closed curtains",eye:[1.3976149559020996,5.089506149291992,2.7602779865264893],target:[-.7384145855903625,5.089506149291992,.9640572667121887],fov:50},gathered:{label:"Front upper middle \u2014 closed curtains",eye:[4.105578891932964,5.188506126403809,-.45997825264930725],target:[1.969549410045147,5.188506126403809,-2.256199389696121],fov:50},closed:{label:"Front upper right \u2014 closed curtains",eye:[6.437035083770752,5.152506351470947,-3.2324986457824707],target:[4.3010053634643555,5.152506351470947,-5.028719902038574],fov:50},cafe:{label:"Front lower left \u2014 parted curtains",eye:[1.4343006610870361,3.1015024185180664,2.7166526317596436],target:[-.7017291188240051,3.1015024185180664,.9204317927360535],fov:50},swept:{label:"Front lower right \u2014 parted curtains",eye:[6.428346157073975,3.058502435684204,-3.2221665382385254],target:[4.292316436767578,3.058502435684204,-5.018387317657471],fov:50},roller:{label:"Rear upper left \u2014 roller",eye:[-8.710698127746582,5.148006439208984,-7.430671691894531],target:[-6.3545379638671875,5.148006439208984,-5.449339389801025],fov:50},roman:{label:"Rear upper right \u2014 roman",eye:[-5.94320011138916,5.148006439208984,-10.721724510192871],target:[-3.587040424346924,5.148006439208984,-8.740392684936523],fov:50},privacy:{label:"Small side window \u2014 privacy",eye:[-5.303554058074951,5.439507007598877,3.4764301776885986],target:[-4.0807085037231445,5.439507007598877,2.022246837615967],fov:50},attic:{label:"Attic window \u2014 centered",eye:[4.003900057220459,7.463011093139649,-11.229307524108886],target:[2.372250324630737,7.463011093139649,-9.288982740783691],fov:50}}};var Jn={points:[[-5.089419841766357,-7.194624722003937],[-5.43648081715508,-7.290950428933904],[-5.748990816535627,-7.428363466648519],[-6.038466831910721,-7.593168058219567],[-6.316425855283091,-7.771668426718831],[-6.558851281868285,-8.02407998877454],[-6.7608025342595734,-8.366365001993307],[-6.978364302466784,-8.68938999367238],[-7.22227557895765,-8.97978026500778]],width:.48,door_shift_local_x:-.7634999960743412,moved_vertices:1336};var se={about:"The Blender names the viewer depends on, by the role each plays. main.js reads them as M.* and carries no name of its own; tests/world-manifest.test.mjs checks every entry against web/island_world.glb, so a rename in Blender fails a test instead of the look.",nodes:{island:"WEB_island",meadow:"WEB_meadow",meadowTable:"WEB_meadow_table",house:"WEB_HM_home",tree:"WEB_HM_tree_og",water:"WEB_water"},materials:{housePaintRetint:"WEB_HM_home_paint_8",houseRearDoor:"WEB_HM_home_paint_9",houseRoofBoards:"WEB_HM_home_paint_0",houseRoofEdgeTrim:"WEB_HM_home_paint_39",houseEavesFront:"WEB_HM_home_paint_26",houseSillFlowers:"WEB_HM_home_garden_37",doorStep:"WEB_HM_home_garden_27",chimneyFlue:"WEB_HM_home_paint_17",pier:"WEB_HM_shore_paint_1",boat:"WEB_HM_shore_paint_0",rope:"WEB_HM_shore_paint_2",ground:"WEB_island_mat",roofPaint1:"WEB_HM_home_paint_1",roofPaint2:"WEB_HM_home_paint_2"},pictures:{oak:"aged-oak",timber:"oil_EaveTimber"},prefixes:{housePart:"WEB_HM_home_",houseWindow:"WEB_HM_home_window_",housePlaster:"WEB_HM_home_plaster_",houseGarden:"WEB_HM_home_garden_",houseFlashing:"WEB_HM_home_flashing_",houseChimney:"WEB_HM_home_chimney_"},substrings:{house:"home",bench:"HM_bench",clothes:"clothes",bark:"IllustratedBark",leaf:"IllustratedLeaf",oil:"_Oil",petal:"petal"},optional:{about:"roles a world file may lack, the viewer handling both: the shipped crown's leaf cards leave the core with blender/scripts/remove_old_crown.py (V288; the grown tree's atlas is then web/tree-leaf-atlas.*)",substrings:["leaf"]}};var Ji=new URLSearchParams(location.search).has("embed")&&window.parent!==window,cm=[],fm=e=>{cm.push(e)},um=!1,dm=()=>{um=!0},wt=e=>{for(let t of cm)t(e);Ji&&!um&&window.parent.postMessage({isola:"v1",...e},location.origin)},jx={opening:!1};function mm(e,t,n){return new Promise(o=>{let a=null,i=!1,r=()=>{clearTimeout(s),removeEventListener("message",p),o(a)},s=setTimeout(()=>{i||r()},2500);function p(x){x.origin!==location.origin||!x.data||(x.data.isola==="ack"?(i=!0,jx.opening=!!x.data.opening):x.data.isola==="go"&&(x.data.world instanceof Blob&&(a=x.data.world),r()))}addEventListener("message",p),wt({type:"hello",glb:e,build:t,bytes:n})})}var Ql="isola-back",Kx=10*6e4,pm=()=>{try{return globalThis.sessionStorage}catch{return null}},Zl=e=>Math.round(e*1e4)/1e4,es=(e,t)=>Array.isArray(e)&&e.length===t&&e.every(Number.isFinite);function hm(e,t=pm(),n=Date.now()){if(!es(e?.eye,3)||!es([e.yaw,e.pitch],2))return!1;try{return t.setItem(Ql,JSON.stringify({...e,eye:e.eye.map(Zl),yaw:Zl(e.yaw),pitch:Zl(e.pitch),t:n})),!0}catch{return!1}}function vm(e=pm(),t=Date.now()){let n=null;try{n=JSON.parse(e.getItem(Ql)),e.removeItem(Ql)}catch{return null}return n&&es(n.eye,3)&&es([n.yaw,n.pitch],2)&&t-n.t>=0&&t-n.t<Kx?{eye:n.eye,yaw:n.yaw,pitch:n.pitch,hour:Number.isFinite(n.hour)?n.hour:0,inside:!!n.inside,bench:!!n.bench}:null}function xm({camera:e,fly:t,free:n}){let o=null;return{step(){if(!n())return;let a=e.position;o||={eye:[0,0,0]},o.eye[0]=a.x,o.eye[1]=a.y,o.eye[2]=a.z,o.yaw=t.yaw,o.pitch=t.pitch,o.inside=!!globalThis.HOUSE_WALK?.within},get last(){return o}}}async function gm(e,{lookat:t,house:n,hours:o,stall:a=60,second:i=1e3}){let r=!1,s,p,x=async()=>{if(e.inside&&(await n.load(),r||n.state!=="ready"))return!1;let[c,f,l]=e.eye,u=Math.cos(e.pitch);if(t(c,f,l,c-Math.sin(e.yaw)*u,f+Math.sin(e.pitch),l-Math.cos(e.yaw)*u),e.hour){let b=await o();if(r)return!0;b?.set(e.hour)}return!0},d=new Promise(c=>{s=Ei(a,()=>c(!1),i);let f=-1;p=setInterval(()=>{n.progress!==f&&(f=n.progress,s.heard())},i/4)});try{return await Promise.race([x(),d])}catch(c){return console.warn("not back where one was",c),!1}finally{r=!0,clearInterval(p),s.end()}}function ym(e){let t=e.geometry,{position:n,uv:o}=t.attributes;if(o?.count!==288||n.count!==o.count)return null;let a=Array.from({length:32},()=>new K),i=new Uint8Array(32),r=new K,s=new we(new Float32Array(o.count*3),3);for(let u=0;u<o.count;u++){let b=Math.round(31*o.getX(u));if(b<0||b>31)return null;o.getY(u)<.99&&(a[b].add(r.fromBufferAttribute(n,u).applyMatrix4(e.matrixWorld)),i[b]++)}if(i.some(u=>u!==8))return null;let p=new K(.006,0,.06),x=new Float32Array(32),d=new K,c=0,f=0,l=0;for(let u=0;u<a.length;u++){let b=Math.max(0,(u-2)/29),h=4*b*(1-b);a[u].multiplyScalar(1/i[u]).addScaledVector(p,io.smoothstep(b,.9,1)),u&&(r.subVectors(a[u],a[u-1]),x[u]=x[u-1]+r.length(),r.normalize(),d.addScaledVector(r,b-f),c+=r.y*(h-l)),f=b,l=h}if(Math.abs(c)<.01)return null;for(let u=0;u<o.count;u++){let b=Math.round(31*o.getX(u));s.setXYZ(u,Math.max(0,(b-2)/29),x[b],o.getY(u))}return t.setAttribute("cord",s),{eye:a[2],sag:d.divideScalar(c),tie:p}}var wm=`
  vLay=cord;
  float t=cord.x;
  vec3 shift=cross(spin,uEye-uBoatC)+vec3(0.,uBoatHeave,0.);
  if(t==0.) rB+=cross(spin,rB)+vec3(0.,uBoatHeave,0.);
  else {
    rB+=shift*(1.-t)+uTie*smoothstep(.9,1.,t);
    rB.y+=4.*t*(1.-t)*dot(uSag,shift);
  }
`,bm=`
  {
    float lay=vLay.y*30.-3.*vLay.z, k=fwidth(lay), st=abs(fract(lay)-.5)*2., w=max(.03,1.2*k), far_=smoothstep(.22,.60,k);
    float wrap=1.-smoothstep(.018,.048,min(vLay.x,1.-vLay.x)), fine=1.-smoothstep(.09,.4,fwidth(vLay.y)*88.);
    float yarn=.5+.25*sin(vLay.y*611.+vLay.z*37.)+.25*sin(vLay.y*283.-vLay.z*61.);
    vec3 cord_=mix(vec3(.215,.132,.064),vec3(.370,.250,.135),.8*smoothstep(.52-w,.52+w,st+.10*(yarn-.5)))*(.90+.20*mix(.5,yarn,fine));
    cord_=mix(cord_,vec3(.052,.031,.022),.9*(1.-smoothstep(.10,.10+w,st)));
    outgoingLight=mix(cord_,vec3(.225,.143,.074),far_);
    outgoingLight*=1.-wrap*(.32+.27*fine*sin(6.2831853*88.*vLay.y));
  }
`;var _m="textureGrad(uWoodTile,at,clamp(dFdx(g),-px,px)*s,clamp(dFdy(g),-px,px)*s)";if(!zt.includes(_m))throw new Error("shore-wood: the read in wood-brush.js has changed");var Sm=zt.replace(_m,()=>"textureLod(uWoodTile,at,log2(max(1.,px*.76*float(textureSize(uWoodTile,0).x))))");var{sin:ea,cos:ts,PI:zr,abs:lo,min:dt,max:tt,hypot:Lr,floor:ec,sign:Xx}=Math,Ve=(e,t,n)=>new K(e,t,n),Em={c:[-7.45679827,-22.89040391],axis:[.3278029,-.94474613]},Yx=1,Zx=2,Mm=3,Qx=4,km=5,Jx=6,zm=7,Lm=8,Tm=9,Rm=10,e3=11,t3=[[[.026,-.117],[.125,-.1072],[.226,-.106],[.32,-.1045],[.402,-.074],[.464,-.012],[.4985,.1]],[[.026,-.117],[.123,-.1065],[.221,-.105],[.313,-.1015],[.3925,-.071],[.4535,-.011],[.4862,.1016]],[[.026,-.113],[.1175,-.102],[.21,-.099],[.2965,-.0905],[.3695,-.0555],[.424,.0035],[.458,.1075]],[[.025,-.1025],[.1075,-.09],[.192,-.0855],[.269,-.07],[.332,-.031],[.378,.0255],[.412,.118]],[[.025,-.087],[.0955,-.0715],[.1675,-.0595],[.231,-.034],[.2785,.0105],[.311,.067],[.346,.136]],[[.028,-.06],[.0775,-.0365],[.127,-.01],[.163,.027],[.19,.0675],[.214,.11],[.25,.1635]]],o3={1:[[.985,-.054],[1.046,-.024],[1.098,.016],[1.143,.064],[1.18,.118],[1.211,.18],[1.238,.262]],"-1":[[-1,-.054],[-1.062,-.026],[-1.114,.008],[-1.16,.05],[-1.202,.098],[-1.236,.15],[-1.274,.215]]},Ga=e=>e<=0?0:e>=12?13:e+.5,n3=[-1,...Array.from({length:11},(e,t)=>(t-5)*.19),1],Am=(e,t,n,o,a)=>t+.5*a*(n-e+a*(2*e-5*t+4*n-o+a*(3*(t-n)+o-e))),Rr=(e,t)=>{if(e<0){let o=Rr(0,t),a=Rr(1,t);return o.map((i,r)=>2*i-a[r])}if(e>12){let o=Rr(12,t),a=Rr(11,t);return o.map((i,r)=>2*i-a[r])}if(e===0||e===12){let o=o3[e?1:-1][t];return[o[0],.0175,o[1]]}let n=t3[lo(e-6)][t];return[n3[e],n[0],n[1]]},a3=Array.from({length:7},(e,t)=>Array.from({length:15},(n,o)=>Rr(o-1,t))),ko=(e,t)=>{let n=dt(12.99999,tt(0,t*13)),o=dt(11,tt(0,n<1.5?0:ec(n-.5))),a=Ga(o),i=Ga(o+1),r=i-a,s=(n-a)/r,p=a3[e],x=(d,c)=>{let f=d?Ga(d)-Ga(d-1):1.5,l=d<12?Ga(d+1)-Ga(d):1.5,u=(p[d+1][c]-p[d][c])/f,b=(p[d+2][c]-p[d+1][c])/l;return(u*l+b*f)/(f+l)};return[0,1,2].map(d=>{let c=p[o+1][d],f=p[o+2][d],l=x(o,d)*r,u=x(o+1,d)*r,b=s*s,h=b*s;return(2*h-3*b+1)*c+(h-2*b+s)*l+(3*b-2*h)*f+(h-b)*u})},r3=(e,t)=>e<0?ko(0,t).map((n,o)=>2*n-ko(1,t)[o]):e>6?ko(6,t).map((n,o)=>2*n-ko(5,t)[o]):ko(e,t),un=(e,t)=>{let n=dt(5,ec(t)),o=t-n,a=[-1,0,1,2].map(i=>r3(n+i,e));return[0,1,2].map(i=>Am(a[0][i],a[1][i],a[2][i],a[3][i],o))},Ar=(e,t)=>{let o=un(tt(0,e-.004),t),a=un(dt(1,e+.004),t),i=un(e,tt(0,t-.05)),r=un(e,dt(6,t+.05)),s=Ve(a[0]-o[0],a[2]-o[2],a[1]-o[1]);return Ve(r[0]-i[0],r[2]-i[2],r[1]-i[1]).cross(s).normalize().multiplyScalar(-1)},Jl=e=>{let t=0,n=1;for(let o=0;o<24;o++){let a=(t+n)/2;ko(4,a)[0]<e?t=a:n=a}return(t+n)/2},ta=.027,os=(e,t,n=ta)=>{let o=un(e,t),a=Ar(e,t);return Ve(o[0]-a.x*n,o[2]-a.y*n,tt(.004,o[1]-a.z*n))},Tr=e=>{let t=0,n=1;for(let o=0;o<24;o++){let a=(t+n)/2;ko(6,a)[0]<e?t=a:n=a}return ko(6,(t+n)/2)},mt={x:.48,w:.05,y:.058,t:.0175},Dm=[[-.84,.055,.87,.15],[-.8,-.118,.89,-.07]],Bm=mt.y+mt.t+.018;function Hm(e=!1){let{put:t,index:n,mesh:o}=_a(Ve(1,1,1),e,900),[a,i]=Em.c,[r,s]=Em.axis,p=(y,g)=>g?Ve(y.x*r-y.z*s,y.y,y.x*s+y.z*r):Ve(a+y.x*r-y.z*s,.02+y.y,i+y.x*s+y.z*r),x=(y,g,v,w,_)=>_?n.push(y,v,g,y,w,v):n.push(y,g,v,y,v,w),d=(y,g)=>y*20+g,c=(y,g,v=0)=>{let w=tt(0,dt(1,(Tr(tt(-1.2,dt(1.2,y)))[2]-g)/.2)),_=g<mt.y-.01?.3*tt(0,1-tt(0,lo(lo(y)-mt.x)-mt.w)/.07):0,k=.26*tt(0,dt(1,(lo(y)-.8)/.25));return tt(.25,1-.38*w-_-k*(.4+.6*w))},f=e?26:46,l=.0062;for(let y of[1,-1])for(let g=0;g<6;g++)for(let v of[0,1]){let w=e?[0,.5,1]:[0,.33,.67,1],_=[],k=v?[...w.map(z=>[z,-ta-l*.8*(1-z),0]),[1,-ta-l*.8,1]]:[[0,-.001,1],[0,l-.0014,1],...w.map(z=>[z+(z?0:.02),l*(1-z),0])];for(let[z,m,E]of k){let M=[];for(let T=0;T<=f;T++){let R=T/f,D=R,L=dt(6,g+z),N=un(D,L),W=Ar(D,L),B=dt(1,dt(D,1-D)*14),C=v?m:m*B,I=Ve(N[0]+W.x*C,N[2]+W.y*C,tt(v?.003:0,N[1]+W.z*C)),A=Ve(0,1,0).addScaledVector(W,-W.y).normalize(),H=v?E?A.clone():W.clone().multiplyScalar(-1):E?A.clone().multiplyScalar(-1).addScaledVector(W,.35):W.clone();H.normalize(),I.z*=y,H.z*=y;let F=N[0],P=(z-.5)*2,G=Lr(...ko(g+1,D).map((U,$)=>U-ko(g,D)[$]))/2;M.push(t(p(I),p(H,1),[F,P*G,E?1:0,d(v?Zx:Yx,g+(y<0?6:0))],[G,1,1.2,v?c(F,N[2])*(E?.62:1):E?.5:1]))}_.push(M)}for(let z=0;z+1<_.length;z++){if(!v&&z===1)continue;let m=v&&z===_.length-2?y>0:y>0!=!!v;for(let E=0;E<f;E++)x(_[z][E],_[z+1][E],_[z+1][E+1],_[z][E+1],m)}}function u(y,g,v,w,_,{r:k=.004,caps:z=[1,1],shade:m=()=>1,h:E=null}={}){let M=e?1:2,T=4*(M+1),R=[],D=[];for(let I=0;I<=g;I++)D.push(v(I/g));let L=0,N=D.map(([I,A],H)=>{let F=D[tt(0,H-1)][0],P=D[dt(g,H+1)][0],G=P.clone().sub(F).normalize(),U=A.clone().addScaledVector(G,-A.dot(G)).normalize();return[I,G,U,G.clone().cross(U)]}),W=D.reduce((I,A,H)=>I+(H?A[0].distanceTo(D[H-1][0]):0),0),B=(I,A)=>{let[H,F,P,G]=N[I],[U,$]=E?E(I/g):[w,_],ae=[],Z=dt(k,U*.8,$*.8),J=A?Z*.45:0;for(let re=0;re<4;re++)for(let te=0;te<=M;te++){let ne=(re+te/M)*zr/2,ve=[1,-1,-1,1][re],X=[1,1,-1,-1][re],Y=ts(ne),ee=ea(ne),Q=ve*(U-Z-J)+Y*Z,ce=X*($-Z-J)+ee*Z,pe=H.clone().addScaledVector(P,Q).addScaledVector(G,ce),ge=P.clone().multiplyScalar(Y).addScaledVector(G,ee).addScaledVector(F,A*.8).normalize();ae.push(t(p(pe),p(ge,1),[L-W/2,Q,ce,y],[U,$,W/2,m(pe,ge)]))}return ae},C=dt(.0035,W/g*.3);for(let I=0;I<=g;I++)if(I&&(L+=D[I][0].distanceTo(D[I-1][0])),I===0&&z[0])R.push(B(0,-1)),N[0][0]=N[0][0].clone().addScaledVector(N[0][1],C),R.push(B(0,0));else if(I===g&&z[1]){let A=N[g][0].clone();N[g][0]=A.clone().addScaledVector(N[g][1],-C),R.push(B(g,0)),N[g][0]=A,R.push(B(g,1))}else R.push(B(I,0));for(let I=0;I+1<R.length;I++)for(let A=0;A<T;A++)x(R[I][A],R[I][(A+1)%T],R[I+1][(A+1)%T],R[I+1][A]);for(let I of[0,1])if(z[I]){let A=R[I?R.length-1:0],[H,F]=N[I?g:0],P=F.clone().multiplyScalar(I?1:-1),G=t(p(H),p(P,1),[(I?1:-1)*W/2,0,0,y],[w,_,W/2,m(H,P)]);for(let U=0;U<T;U++)I?n.push(G,A[U],A[(U+1)%T]):n.push(G,A[(U+1)%T],A[U])}}let b=Ve(0,0,1),h=Ve(0,1,0);{let y=[[-1.293,.292],[-1.288,.24],[-1.27,.18],[-1.236,.092],[-1.18,.008],[-1.1,-.048],[-1,-.084],[-.86,-.112],[-.66,-.138],[-.44,-.158],[-.22,-.172],[0,-.178],[.22,-.172],[.44,-.158],[.66,-.138],[.84,-.114],[.96,-.092],[1.052,-.052],[1.128,.012],[1.194,.102],[1.24,.19],[1.272,.27],[1.29,.335],[1.3,.392]],g=y.length-1,v=k=>{let z=dt(g-1e-6,k*g),m=ec(z),E=z-m,M=R=>y[tt(0,dt(g,R))];return[0,1].map(R=>Am(M(m-1)[R],M(m)[R],M(m+1)[R],M(m+2)[R],E))},w=k=>.026+.012*tt(0,dt(1,(lo(k)-.8)/.3)),_=k=>{let z=v(tt(0,k-.01)),m=v(dt(1,k+.01)),E=Lr(m[0]-z[0],m[1]-z[1]);return[-(m[1]-z[1])/E,(m[0]-z[0])/E]};u(d(zm,0),e?40:70,k=>{let z=v(k),m=_(k),E=w(z[0]);return[Ve(z[0]+m[0]*E,z[1]+m[1]*E,0),b]},.0175,.03,{r:.006,h:k=>[.0175+.002*tt(0,lo(k-.5)*2-.93)/.07,w(v(k)[0])]});for(let k of[1,-1])u(d(zm,k>0?1:2),9,z=>{let m=k>0?1:0,E=z*5.9+.05,M=un(m,E);return[Ve(M[0]-k*(.04-.006*z),M[2]+.012*(1-z),0),b]},.023,.016,{r:.004,shade:z=>c(z.x,z.y)})}[-.855,-.665,-.475,-.285,-.095,.095,.285,.475,.665,.855].forEach((y,g)=>{let v=Jl(y);u(d(Mm,g),e?18:30,w=>{let _=w*2-1,k=lo(_)*5.88,z=os(v,k,ta+.0085);if(k<.9){let m=os(v,.9,ta+.0085);z.y=tt(z.y,m.y)}return z.z*=Xx(_)||1,lo(_)<.02&&(z.z=0),[z,Ve(1,0,0)]},.0115,.0062,{r:.003,caps:[0,0],shade:w=>c(w.x,w.y)})}),[[0,.83],[.106,.7],[-.106,.69],[.212,.47],[-.212,.48]].forEach(([y,g],v)=>{let w=_=>-.0585+.078*_*_+.002*ea(v*2.1);u(d(Qx,v),e?6:12,_=>{let k=(_*2-1)*g;return[Ve(k+.008*ea(v*3),w(k),y*(1-.1*(k/g)**2)),b]},.048,.0065,{r:.0035,shade:(_,k)=>c(_.x,_.y+.03)*(k.y<-.3?.5:1)*(1-.22*tt(0,(lo(_.z)-.2)/.06))})});for(let y of[1,-1])u(d(Mm,y>0?10:11),e?10:18,g=>{let v=(g*2-1)*.74,w=Jl(v),_=3,k=6;for(let m=0;m<18;m++){let E=(_+k)/2;un(w,E)[2]<.029?_=E:k=E}let z=os(w,_,ta+.021);return z.y=.029,z.z*=y,[z,h]},.0125,.0065,{r:.003,shade:g=>c(g.x,g.y)});for(let y of[1,-1]){let g=Jl(y*mt.x),v=4,w=6;for(let k=0;k<18;k++){let z=(v+w)/2;un(g,z)[2]<mt.y?v=z:w=z}let _=os(g,v,ta+.004).z;u(d(Lm,y>0?1:0),12,k=>[Ve(y*mt.x,mt.y+.003*ts((k-.5)*zr),(k*2-1)*_),Ve(1,0,0)],mt.w,mt.t,{r:.006,shade:(k,z)=>(z.y<-.3?.42:1)*(1-.34*tt(0,(lo(k.z)-.28)/.13))});for(let k of[1,-1]){let z=Tr(y*mt.x);u(d(Lm,2+(y>0?2:0)+(k>0?1:0)),6,m=>{let E=m*zr/2,M=z[2]-mt.y-.012;return[Ve(y*mt.x,mt.y+mt.t+.004+M*(1-ts(E))*.92,k*(_-.004-.07*(1-ea(E))+.01*m)),Ve(1,0,0)]},.0095,.009,{r:.003,h:m=>[.0095,.007+.009*ea(m*zr)],shade:()=>.86})}}for(let y of[1,-1]){let g=(v,w,_)=>{let k=v,z=ko(6,k),m=Ar(k,5.9),E=Lr(m.x,m.z)||1,M=Ve(m.x/E,0,m.z/E);return Ve(z[0]+M.x*w,z[2]+_,tt(.012,z[1]+M.z*w)*y)};u(d(km,y>0?0:1),e?30:54,v=>{let w=Ar(v,5.9),_=Lr(w.x,w.z)||1;return[g(v,-.0145,.0275),Ve(w.x/_,.12,y*w.z/_)]},.0295,.0265,{r:.007,shade:(v,w)=>{let _=w.z*y<-.3;return w.y<-.4?.5:_?.74:1}}),u(d(Jx,y>0?0:1),e?30:54,v=>{let w=Ar(v,5.8),_=Lr(w.x,w.z)||1;return[g(v,.0065,-.0165),Ve(0,1,0).addScaledVector(Ve(w.x/_,0,y*w.z/_),-.12)]},.0125,.0085,{r:.006,shade:(v,w)=>w.y<-.4?.72:1})}for(let[y,g,v]of[[1,.945,1.225],[-1,.93,1.262]]){let w=e?5:9,_=e?4:8,k=E=>tt(.003,Tr(y*E)[1]-.03),z=(E,M)=>Tr(y*E)[2]+.03+.008*(1-M*M),m=[];for(let E=0;E<=w;E++){let M=g+(v-g)*E/w,T=[];for(let R=0;R<=_;R++){let D=R/_*2-1,L=E===0?.035*(1-D*D):.035*(1-D*D)*(1-E/w)**2;T.push(t(p(Ve(y*(M+L),z(M,D),D*k(M))),p(Ve(0,1,.06*D).normalize(),1),[y*(M+L),D*k(M),0,d(Tm,y>0?0:1)],[k(M),1,1.3,1-.3*tt(0,lo(D)-.72)/.28]))}m.push(T)}for(let E=0;E<w;E++)for(let M=0;M<_;M++)x(m[E][M],m[E][M+1],m[E+1][M+1],m[E+1][M],y<0);u(d(Tm,y>0?2:3),e?6:12,E=>{let M=E*2-1;return[Ve(y*(g+.035*(1-M*M)),z(g,M)-.01,M*(k(g)+.006)),h]},.0125,.007,{r:.004,shade:(E,M)=>M.y<-.3?.5:.95})}for(let y of[1,-1]){let v=Tr(.15),w=v[2]+.054,_=y*(v[1]-.016);u(d(km,y>0?2:3),4,z=>[Ve(.15+(z-.5)*.17,w+.0045,_),b],.023,.0085,{r:.005});let k=z=>{let m=(z-.5)*1.36*zr;return Ve(.15+.024*ea(m)*(1+.1*lo(z-.5)*2),w+.052-.03*ts(m),_)};u(d(Rm,0),e?9:16,z=>[k(z),b],.0052,.0046,{r:.0044}),u(d(Rm,1),2,z=>[Ve(.15,w+.008+.016*z,_),b],.0064,.0064,{r:.006})}return Dm.forEach(([y,g,v,w],_)=>u(d(e3,_),e?9:22,k=>[Ve(y+(v-y)*k,Bm+.002*ea(k*3.1),g+(w-g)*k),b],.015,.015,{r:.0145,shade:(k,z)=>z.y<-.5?.55:1,h:k=>{let z=tt(0,dt(1,(k-.7)/.13)),m=z*z*(3-2*z),E=tt(0,(k-.965)/.035);return[(.0125+.0025*dt(1,k/.08))*(1-m)+.05*m*(1-.22*E*E),.015*(1-m)+.0052*m]}})),o()}var fn=e=>{let t=String(+e.toFixed(5));return e<0?"("+(/\./.test(t)?t:t+".")+")":/\./.test(t)?t:t+"."},i3=[.17,-.92],Wm=Sm+`
uniform float uBoatLow, uBoatNone;
float halfBreadth(float x){ float q=max(0.,1.-x*x/1.5876); return .4985*pow(q,.8); }

float shadeInBoat(vec3 at,float kind){
  vec2 lean=vec2(${i3.map(fn)}), wave=.0050*(vec2(bnNoise(at.xz*17.),bnNoise(at.zx*15.+7.))-.5)+.0024*(vec2(bnNoise(at.xz*61.+3.),bnNoise(at.zx*57.+11.))-.5), p=at.xz+wave; float in_=-1.;
  float top=.150+.070*at.x*at.x, up=top-at.y; if(up>.012&&kind!=1.&&kind!=5.&&kind!=9.){ vec2 q=p-lean*up; in_=max(in_,q.y-(halfBreadth(q.x)-.046)); }
  up=${fn(mt.y+mt.t)}-at.y; if(up>.030&&kind!=1.){ vec2 q=p-lean*up; in_=max(in_,min(${fn(mt.w)}-abs(abs(q.x)-${fn(mt.x)}),halfBreadth(q.x)-abs(q.y))); }
  up=.150+.110*at.x*at.x-at.y; if(up>.030&&kind!=1.&&kind!=5.&&kind!=9.){ vec2 q=p-lean*up; float w=q.y/max(.05,halfBreadth(q.x)); in_=max(in_,abs(q.x)-.935-.035*(1.-w*w)); }
  up=${fn(Bm)}-at.y; if(up>.006&&kind!=11.&&kind!=1.){ vec2 q=p-lean*up;
    ${Dm.map(([e,t,n,o])=>`{ float f=(q.x-(${fn(e)}))/${fn(n-e)}; if(f>.0&&f<1.) in_=max(in_,mix(.0135,.049,smoothstep(.70,.83,f))-abs(q.y-(${fn(t)})-(${fn(o-t)})*f)); }`).join(`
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
`;var $e={c:{value:new K(0,.02,0)},axis:{value:new Se(1,0)},level:{value:.02},heave:{value:0},roll:{value:0},pitch:{value:0},ready:!1};function Nm(e,t={value:.02}){$e.level=t,e.then(n=>{$e.c.value.set(n.center[0],.02,n.center[1]);let o=0,a=[1,0];for(let i of n.polygon)for(let r of n.polygon){let s=r[0]-i[0],p=r[1]-i[1],x=s*s+p*p;x>o&&(o=x,a=[s,p])}$e.axis.value.set(a[0],a[1]).normalize(),$e.ready=!0}).catch(()=>{})}var Ua=e=>2*Math.PI/e;function Pm(e,t=$e.level.value){$e.heave.value=t-.02+.02*Math.sin(e*Ua(4.3))+.008*Math.sin(e*Ua(3.1)+1.3),$e.roll.value=.021*Math.sin(e*Ua(4.7)+.7)+.009*Math.sin(e*Ua(3.3)),$e.pitch.value=.012*Math.sin(e*Ua(3.9)+2)+.005*Math.sin(e*Ua(5)+.4)}function Om(e,t,n){t.updateWorldMatrix(!0,!1);let o=n&&ym(t),a={value:t.matrixWorld.clone().invert()},i=e.onBeforeCompile;e.onBeforeCompile=r=>{i&&i.call(e,r),Object.assign(r.uniforms,{uBoatC:$e.c,uBoatAxis:$e.axis,uBoatHeave:$e.heave,uBoatRoll:$e.roll,uBoatPitch:$e.pitch,uBoatInv:a}),o&&Object.assign(r.uniforms,{uEye:{value:o.eye},uSag:{value:o.sag},uTie:{value:o.tie}}),n||Object.assign(r.uniforms,{uBoatSea:$e.level,uWoodTile:it,uBoatLow:yn,uBoatNone:Bt});let s=o?"varying vec3 vLay;":n?"":"varying vec4 vHull, vOak, vOakHalf; varying vec3 vPlank;";r.vertexShader=s+(o?"attribute vec3 cord; uniform vec3 uEye,uSag,uTie;":n?"":"attribute vec4 oak, oakHalf; uniform float uBoatSea;")+`uniform vec3 uBoatC; uniform vec2 uBoatAxis; uniform float uBoatHeave, uBoatRoll, uBoatPitch; uniform mat4 uBoatInv;
`+r.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
      {
        vec3 wpB = (modelMatrix * vec4(transformed, 1.0)).xyz;
        vec3 rB = wpB - uBoatC;
        vec2 across=vec2(-uBoatAxis.y,uBoatAxis.x);
        vec3 spin=vec3(uBoatRoll*uBoatAxis+uBoatPitch*across,0.).xzy;
        ${o?wm:n?`
          rB+=(cross(spin,rB)+vec3(0.,uBoatHeave,0.))*(1.-smoothstep(.9,2.4,length(rB.xz)));`:`
          vHull.xy=vec2(dot(rB.xz,uBoatAxis),dot(rB.xz,across));
          vHull.w=rB.y; vOak=oak; vOakHalf=oakHalf;
          { vec3 nB=mat3(modelMatrix)*normal; vPlank=vec3(dot(nB.xz,uBoatAxis),nB.y,dot(nB.xz,across)); }
          rB+=cross(spin,rB)+vec3(0.,uBoatHeave,0.);
          vHull.z=rB.y+uBoatC.y-uBoatSea;
          transformedNormal+=cross(mat3(viewMatrix)*spin,transformedNormal);`}
        transformed = (uBoatInv * vec4(rB + uBoatC, 1.0)).xyz;
      }`),r.fragmentShader=s+(n?"":Sa+Wm)+r.fragmentShader.replace("#include <opaque_fragment>",(o?bm:n?"":"outgoingLight=boatPaint(vOak,vOakHalf,vHull,normalize(vPlank));")+`
#include <opaque_fragment>`)},e.customProgramCacheKey=()=>"boat-worn-"+(o?"mooring":n?"rope":"hull-brushed")}var{sin:dn,cos:ns,PI:s3,abs:as,min:l3,max:c3}=Math,Co=(e,t,n)=>new K(e,t,n),tc=s3*2,Zt={s:[-2.735,2.7],t:.446,top:.342,thick:.058},Fo={t:.335,w:.083,y:[.118,.283]},Ht={t:.372,w:.078,y:[.34,.418]},Io={r:.086,top:.876,foot:-1.25},qo={r:.097,top:.868,tie:.735},oc={s:.092,t:.052,foot:-1.15},eo={s:.128,w:.04,y:[.04,.116],t:.7},Ln={s:-2.894,w:.146,t:.392,top:.186},Fm=200,nc=150,ac=100,f3=()=>{let e=[],[t,n]=Zt.s,o=29,a=t,i=Array.from({length:o},(p,x)=>.15+.062*wn(x+3)),r=Array.from({length:o-1},(p,x)=>.007+.01*wn(x+71)),s=(n-t-r.reduce((p,x)=>p+x,0))/i.reduce((p,x)=>p+x,0);return i.forEach((p,x)=>{e.push({s:a+p*s/2,w:p*s/2,k:x}),a+=p*s+(r[x]||0)}),e};function Im(e=!1){let{piece:t,bolt:n,put:o,index:a,mesh:i}=_a(Co(1,1,1),e,Fm),[r,s]=ot.centre,[p,x]=ot.axis,d=Co(p,0,x),c=Co(-x,0,p),f=Co(0,1,0),l=(g,v,w)=>Co(r+p*g-x*v,w,s+x*g+p*v),u=1;for(let g of[-1,1])t(u++,l(Zt.s[0]+.035,g*Fo.t,(Fo.y[0]+Fo.y[1])/2),l(Zt.s[1]-.04,g*Fo.t,(Fo.y[0]+Fo.y[1])/2),f,(Fo.y[1]-Fo.y[0])/2,Fo.w,{rows:14,r:.012,dark:(v,w)=>v>.02?.62:w*g>0?.8:.92});u=10;for(let{s:g,w:v,k:w}of f3()){let _=m=>wn(w*7+m)-.5,k=Zt.top-Zt.thick/2+.004*_(1),z=Zt.t;t(u++,l(g+.006*_(2),-z+.02*_(3),k+.003*_(4)),l(g-.006*_(2),z+.02*_(5),k-.003*_(4)),d,v,Zt.thick/2,{rows:9,r:.009,dark:(m,E,M,T)=>as(M)>z-.014?.5:(as(T)>.5?.5:1)*(E>0?.55:1)})}u=50;for(let g of[-1,1]){let v=g<0?.42:-.36,w=(Ht.y[0]+Ht.y[1])/2;for(let[_,k]of[[Zt.s[0]-.012,v-.004],[v+.004,Zt.s[1]+.012]]){let z=wn(u*3)-.5;t(u++,l(_,g*Ht.t+.006*z,w),l(k,g*Ht.t-.006*z,w+.003*z),c,Ht.w,(Ht.y[1]-Ht.y[0])/2,{rows:16,r:.013,dark:(E,M)=>M>.01?.66:1});let m=Math.round((k-_)/.85);for(let E=0;E<m;E++)n(l(_+(k-_)*(E+.5)/m+.05*(wn(u*5+E)-.5),g*Ht.t,Ht.y[1]-6e-4),f,u*9+E-450)}}u=60;for(let g of[-1,1])for(let v of[-1,1])t(u++,l(g*ot.end[0],v*ot.end[1],oc.foot),l(g*ot.end[0],v*ot.end[1],Fo.y[0]+.004),d,oc.s,oc.t,{rows:6,r:.012,dark:(w,_,k)=>k>.52?.62:1});for(let g of[-1,1])t(u++,l(g*eo.s,-eo.t-.012*g,(eo.y[0]+eo.y[1])/2),l(g*eo.s,eo.t-.01*g,(eo.y[0]+eo.y[1])/2),d,eo.w,(eo.y[1]-eo.y[0])/2,{rows:9,r:.01,dark:(v,w,_)=>as(_)<.44?.52:1});let b=60;for(let g of[-1,1])for(let v of[-1,1])n(l(g*(eo.s+eo.w-4e-4),v*ot.middle,.078),d.clone().multiplyScalar(g),b++);u=66,t(u++,l(Zt.s[0]+.023,-.417,.112),l(Zt.s[0]+.023,.417,.112),f,.171,.02,{rows:4,r:.006,dark:g=>g>.15?.5:g<-.02?.7:.88}),t(u++,l(Ln.s,-Ln.t,Ln.top-.12),l(Ln.s-.008,Ln.t-.012,Ln.top-.124),d,Ln.w,.12,{rows:4,r:.017,wear:1.4,dark:(g,v)=>g>Ln.w-.03?.56:v>.02?.74:1}),u=ac;let h=[[.01,-.006],[-.008,.01]];[-1,1].forEach((g,v)=>t(u++,l(0,g*ot.middle,Io.foot),l(h[v][0],g*ot.middle+h[v][1],Io.top-.02*v),d,Io.r,Io.r,{round:!0,taper:.045,rows:14,r:.014,dark:(w,_,k)=>{let z=(Io.foot+Io.top)/2+k;return z<.42&&z>.1&&_*g<0?.74:1}}));let[S,y]=ot.mooring;t(u++,l(S,y,Io.foot),l(S-.004,y+.006,qo.top),d,qo.r,qo.r,{round:!0,taper:.03,rows:14,r:.016,dark:(g,v,w)=>{let _=(Io.foot+qo.top)/2+w;return as(_-qo.tie+.03)<.075?.66:1}});{let v=e?40:76,w=e?5:8,_=qo.r*.985+.0135*.82,k=2.62,z=Math.atan2(.48-y,2.645-S),m=[],E=0,M=null,T=null;for(let L=0;L<=v;L++){let N=L/v,W=z-N*k*tc,B=Co(S+ns(W)*(_+.004*dn(N*40)),y+dn(W)*(_+.004*dn(N*40)),qo.tie-.003-N*k*.0135*1.92+.004*dn(W*2+1));m.push(B)}{let L=m[v],N=z-k*tc,W=Co(ns(N),dn(N),0),B=Co(dn(N),-ns(N),0);for(let C=1;C<=10;C++){let I=C/10;m.push(L.clone().addScaledVector(W,.016*dn(I*2.4)).addScaledVector(B,.04*dn(I*1.6)).add(Co(0,0,-.19*I*(.45+.55*I))))}}let R=[];m.forEach((L,N)=>{let W=l(L.x,L.y,L.z),B=m[l3(N+1,m.length-1)],C=m[c3(N-1,0)],I=l(B.x,B.y,B.z).sub(l(C.x,C.y,C.z)).normalize(),A=Co(0,0,0);T=(T||f.clone()).addScaledVector(I,-(T||f).dot(I)).normalize(),A.crossVectors(I,T),M&&(E+=W.distanceTo(M)),M=W;let H=N===m.length-1,F=N>m.length-3?1.22:1;for(let P=0;P<w;P++){let G=P/w*tc,U=T.clone().multiplyScalar(ns(G)).addScaledVector(A,dn(G));R.push(o(W.clone().addScaledVector(U,.0135*(H?.55:F)),U,[E,G,0,nc],[.0135,.0135,1,N<v?.86:1]))}});for(let L=0;L+1<m.length;L++)for(let N=0;N<w;N++){let W=R[L*w+N],B=R[L*w+(N+1)%w],C=R[(L+1)*w+N],I=R[(L+1)*w+(N+1)%w];a.push(W,B,C,B,I,C)}let D=(m.length-1)*w;for(let L=1;L+1<w;L++)a.push(R[D],R[D+L+1],R[D+L])}return i()}var Cm=[.04,-.92],u3=`
uniform sampler2D uWoodTile; uniform float uPierLow, uPierNone, uPierHour;

float shadeOnBoards(vec2 q,float y){
  const vec2 lean=vec2(${Cm[0]},${Cm[1].toFixed(3)}); q+=.007*(vec2(bnNoise(q*13.),bnNoise(q.yx*11.+5.))-.5)+.003*(vec2(bnNoise(q*47.),bnNoise(q.yx*43.+5.))-.5);
  float up=${Ht.y[1].toFixed(3)}-y,in_=-1.; if(up>.010) in_=min(q.y-(${(Ht.t-Ht.w).toFixed(4)}+lean.y*up),${(Ht.t-Ht.w).toFixed(4)}-q.y);

  vec2 a=q-vec2(0.,${ot.middle}); float t=clamp(dot(a,lean)/dot(lean,lean),0.,max(0.,${(Io.top-.02).toFixed(3)}-y)); if(q.y<${ot.middle}) in_=max(in_,${Io.r}-length(a-lean*t));
  a=q-vec2(${ot.mooring}); t=clamp(dot(a,lean)/dot(lean,lean),0.,max(0.,${qo.top.toFixed(3)}-y)); if(q.y<${ot.mooring[1]}) in_=max(in_,${qo.r}+.012*step(abs(t-${(qo.tie-Zt.top-.03).toFixed(3)}),.05)-length(a-lean*t));
  return in_;
}
vec3 pierWood(vec4 o,vec4 h,vec3 n,vec3 at,float sea){
  float id=floor(o.w+.5),px=max(length(dFdx(o.xyz)),length(dFdy(o.xyz))),near=1.-smoothstep(.0012,.0060,px),fine=1.-smoothstep(.0025,.0090,px),soft=max(.0008,.6*px),shade=mix(.42,1.,smoothstep(.2,1.,h.w));
  if(id>${Fm-.5}){
    float a=o.z,rust=smoothstep(.52,.58,bnNoise(vec2(cos(a),sin(a))*o.y*150.+id*7.)),rim=smoothstep(.0190,.0200,o.y)*(1.-smoothstep(.0205,.0225,o.y));
    vec3 c=mix(vec3(.088,.070,.054),vec3(.104,.062,.036),rust)*(1.30-.40*smoothstep(.0,.020,o.y)); c=mix(c,vec3(.300,.215,.150),.6*near*smoothstep(.80,.86,dot(normalize(n),normalize(vec3(.62,.64,.45))))*step(o.y,.0180)); return c*(1.-.66*rim);
  }
  if(id>${nc-.5}&&id<${nc+.5}){
    float lay=(o.x*150.+o.y*3.)/6.2832+.34*bnNoise(vec2(o.x*21.,o.y*2.)),k=fwidth(lay),st=abs(fract(lay)-.5)*2.,far=smoothstep(.22,.60,k),w=max(.03,1.2*k),yarn=bnNoise(vec2(lay*9.+o.y*4.,o.y*7.-o.x*60.));
    float cleft=1.-smoothstep(.10,.10+w,st), back=smoothstep(.52-w,.52+w,st+.13*(yarn-.5)); vec3 c=vec3(.215,.132,.064)*(.84+.32*yarn); c=mix(c,vec3(.370,.250,.135)*(.88+.26*yarn),back*.8); c=mix(c,vec3(.052,.031,.022),cleft*.9);
    return mix(c,vec3(.225,.143,.074),far)*shade;
  }
  bool round_=id>${ac-.5}&&id<${ac+9.5}, plank=id>9.5&&id<49.5, kerb=id>49.5&&id<59.5;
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
  if(at.y<${(Zt.top+.012).toFixed(3)}&&at.y>${(Zt.top-.02).toFixed(3)}||kerb){ float in_=shadeOnBoards(q,at.y); lit*=1.-smoothstep(-soft,soft,in_); }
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
`;function qm(e,t){let n=e.onBeforeCompile;e.onBeforeCompile=o=>{n.call(e,o),Object.assign(o.uniforms,{uPierSea:t,uWoodTile:it,uPierLow:yn,uPierNone:Bt,uPierHour:ga}),o.vertexShader=`attribute vec4 oak, oakHalf; varying vec4 vOak, vOakHalf;
`+o.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vOak=oak; vOakHalf=oakHalf;`),o.fragmentShader=`uniform float uPierSea; varying vec4 vOak, vOakHalf;
`+Wf+Sa+u3+o.fragmentShader.replace("#include <opaque_fragment>",`outgoingLight=pierWood(vOak,vOakHalf,vSceneNormal,vSceneWorld,uPierSea);
#include <opaque_fragment>`)},e.customProgramCacheKey=()=>"pier-cut-planes"}function Gm(e,t){let{geometry:n}=e,{position:o,normal:a}=n.attributes;e.updateWorldMatrix(!0,!1);let i=e.matrixWorld.elements;if(Math.abs(i[1])+Math.abs(i[9])+Math.abs(i[4])+Math.abs(i[6])>.001||i[5]<=0)return;let r=1.538,s=.31,p=r+s,x=0;for(let d=0;d<o.count;d++){let c=o.getY(d)*i[5]+i[13];if(c>p||c<r-.002)continue;let f=o.getX(d)*i[0]+o.getZ(d)*i[8]+i[12],l=o.getX(d)*i[2]+o.getZ(d)*i[10]+i[14],u=r-t(f,l)+.045;if(!(u<=0||u>.61)){if(o.setY(d,o.getY(d)-u*(p-c)/(s*i[5])),a){let b=a.getX(d),h=a.getY(d)/(1+u/s),S=a.getZ(d),y=1/Math.max(1e-4,Math.sqrt(b*b+h*h+S*S));a.setXYZ(d,b*y,h*y,S*y)}x++}}return x&&(o.needsUpdate=!0,a&&(a.needsUpdate=!0),n.boundingBox=null,n.computeBoundingSphere()),x}function Vm(e,t,n,o,a,i){let r=e.position,s=e._root3q,p=o.elements,x=r.array,d=s.array;if(!(x instanceof Int16Array&&r.normalized&&d instanceof Int16Array))return()=>null;let c=r.isInterleavedBufferAttribute?r.data.stride:r.itemSize,f=r.offset||0,l=n.x/32767,u=n.y/32767,b=n.z/32767,h=p[0]/32767,S=p[5]/32767,y=p[10]/32767,g=a<=2.04?[2.04]:[1,4,8];function v(w,_,k,z,m,E,M){for(let T=w;T<_;T++){let R=t[T],D=t[T+1];if(R===D)continue;let L=d[R*4+3]*(8/32767);if(!L)continue;let N=p[12]+d[R*4]*h,W=p[13]+d[R*4+1]*S,B=p[14]+d[R*4+2]*y,C=(d[4*R]+32768>>11)*32+(d[4*R+2]+32768>>11),I=k[C];if(!I){I=new Float64Array(2+g.length*4);for(let ae=0;ae<I.length;ae+=2)I[ae]=1/0,I[ae+1]=-1/0;k[C]=I,I.number=z.push(I)-1}M[T-w]=I.number,m[0]=Math.min(m[0],N),m[2]=Math.min(m[2],B),E[0]=Math.max(E[0],N),E[2]=Math.max(E[2],B);let A=0,H=0,F=0,P=0,G=0,U=0;for(let ae=R*c+f,Z=D*c+f;ae<Z;ae+=c){let J=x[ae],re=x[ae+2];A=Math.min(A,J),H=Math.max(H,J),F=Math.min(F,re),P=Math.max(P,re);let te=x[ae+1];G=Math.min(G,te),U=Math.max(U,te)}let $=u*Math.min(1,L);I[0]=Math.min(I[0],W+G*$),I[1]=Math.max(I[1],W+U*$);for(let ae=0;ae<g.length;ae++){let Z=Math.min(L,g[ae]),J=2+ae*4;I[J]=Math.min(I[J],N+A*l*Z),I[J+1]=Math.max(I[J+1],N+H*l*Z),I[J+2]=Math.min(I[J+2],B+F*b*Z),I[J+3]=Math.max(I[J+3],B+P*b*Z)}}}return(w,_)=>{let k=[],z=g.map(()=>[]),m=[1/0,0,1/0],E=[-1/0,0,-1/0],M=new Uint16Array(_-w);v(w,_,[],k,m,E,M);for(let T of k)for(let R=0;R<g.length;R++){let D=new Ye,L=2+R*4;D.min.set(T[L]-.39,T[0]-.19,T[L+2]-.39),D.max.set(T[L+1]+.39,T[1]+.02,T[L+3]+.39),z[R].push(D)}return{min:m,max:E,groups:z,knobs:i,tileOf:M}}}var Um=e=>/^WEB_island_mat$|^WEB_HM_shore_/.test(e.material.name)||/^path_|step_stone$/.test(e.name),$m={path_shale:.08,path_grass:.07,rod_fittings:.08},Dr=[],Va=new vo;function jm(e){return Dr.length=0,e.traverse(t=>{t.isMesh&&($m[t.name]||t.userData.within)&&Dr.push(t)}),Dr}function rc(e,t,n){let o=e.geometry;return o.boundingSphere||o.computeBoundingSphere(),Va.copy(o.boundingSphere).applyMatrix4(e.matrixWorld),e.userData.within?Math.hypot(Va.center.x-t.x,Va.center.z-t.z)-Va.radius>e.userData.within:Va.center.distanceTo(t)-Va.radius>$m[e.name]*n}function Km(e,t,n,o=()=>null,a=()=>[],i=null,r=()=>null,s=()=>null){let p=new Te,x=new Pt,d=[],c=new Te,f=new Pt,l=new K,u=new Se,b=0,h=[];function S(E,M,T,R){let D=h[b-1]||={at:new Te().makeScale(0,0,0),look:null,block:null,bank:null,n:0};return M&&D.look&&D.at.equals(E)&&D.block===T&&D.bank===R&&(!T||T.solid)||(D.n++,D.at.copy(E),D.look=M,D.block=T,D.bank=R),D.n}let y=Ti(new Te),g=new Map;function v(E,M){if(!E||!M)return E||M||null;let T=g.get(M);return(!T||T.bank!==E)&&g.set(M,T={bank:E,hides:R=>E.hides(R)||M.hides(R)}),T}function w(){for(;d.length;)d.pop().isolaOccluded=!1}function _(E,M=!1){if(i)for(let T of i.bodies)T.mesh.isolaRanges=!M&&E>0&&T.shown?.[E-1]||null;for(let T of t)T.mesh.isolaRanges=E>0&&T.runs?.[E-1]?.live?T.runs[E-1]:null}let k=e.onBeforeRender,z=e.onAfterShadows,m=e.onAfterRender;return e.onBeforeRender=function(E,M,T){k.apply(this,arguments),b++;let R=n.bladeView!==!1&&!n.lodRangeOff&&T.isPerspectiveCamera&&!T.isArrayCamera;R&&x.setFromProjectionMatrix(p.multiplyMatrices(T.projectionMatrix,T.matrixWorldInverse));let D=R&&n.houseHides!==!1?o(T):null,L=R&&n.bankHides!==!1?s(T):null,N=v(L,D),W=n.bankBodies!==!1&&L?.things||null,B=R&&i?r(T):null,C=S(p,R,D,L);for(let H of t){let{mesh:F,c:P,width:G}=H;if(!P.cells)continue;let U=(H.runs||=[])[b-1]||={starts:new Int32Array(P.cells.first.length),counts:new Int32Array(P.cells.first.length),count:0,live:!1};if(U.live=!n.lodRangeOff,!U.live||!F.visible||F.isolaOccluded)continue;let $=P.cells.groups[G];(U.sight!==C||U.boxes!==$||U.culled!==F.frustumCulled||!y1(U.pass,H.pass))&&(w1(H,$,R&&F.frustumCulled?x:null,F.frustumCulled?N:null,U),U.sight=C,U.boxes=$,U.culled=F.frustumCulled,U.pass=H.pass),!U.count&&R&&F.frustumCulled&&(F.isolaOccluded=!0,d.push(F))}let I=null;if(i)for(let H of i.bodies){let{mesh:F}=H,P=H.shown||=[];R&&H.frame&&H.frame!==I&&(I=H.frame,f.setFromProjectionMatrix(c.copy(H.frame).invert().premultiply(p)),E?.getDrawingBufferSize&&n.roomLevels!==!1?(l.setFromMatrixPosition(T.matrixWorld).applyMatrix4(H.frame),l.grain=_1.px/(.5*T.projectionMatrix.elements[5]*E.getDrawingBufferSize(u).y)):l.grain=0),R&&F.userData.early&&F.visible&&F.onBeforeRender(E,M,T);let G=R&&n.bodyRuns!==!1&&F.visible&&!F.isolaOccluded?i.pass(H,b-1,H.frame?f:x,H.indoors?B:v(H.frame||Um(F)?null:W,H.house&&D?.solid?n.houseSelf===!1?null:D.self||null:D),H.frame?l:null,B||D&&!D.solid?0:C):null;P[b-1]=G,G&&!G.count&&(F.isolaOccluded=!0,d.push(F))}if(R&&Dr.length&&E?.getDrawingBufferSize&&n.faint!==!1){l.setFromMatrixPosition(T.matrixWorld);let H=.5*Math.abs(T.projectionMatrix.elements[5])*(E.getRenderTarget()?.height||E.getDrawingBufferSize(u).y);for(let F of Dr)F.visible&&!F.isolaOccluded&&rc(F,l,H)&&(F.isolaOccluded=!0,d.push(F))}let A=v(W,D?.solid?D:null);if(A)for(let{mesh:H,drift:F}of a())(A===D||!Um(H))&&H.visible&&!H.isolaOccluded&&H.geometry.boundingBox&&A.hides(y.local(H,F))&&(H.isolaOccluded=!0,d.push(H));_(b,!0)},e.onAfterShadows=function(){w(),_(b),z&&z.apply(this,arguments)},e.onAfterRender=function(){m&&m.apply(this,arguments),b=Math.max(0,b-1),_(b)},()=>{w(),b=0,_(0)}}var d3=e=>e!==0&&(e&1)===0,Xm=(e,t)=>e?t?Math.max(2,e&-2):e|1:0,Ym=(e,t,n)=>(e===4||e===6)&&t.length===(e-2)*3&&n.startsWith(t.join()+",");function Zm(e,t,n,o,a,i){if(e.getY(t+n-1)===e.getY(t)&&e.getX(t+n-1)===e.getX(t))return 0;let r=o+Math.min(e.getY(t),e.getY(t+1))*i.y-a;if(!(r>.05&&r<.8))return 0;for(let s=t;s<t+2;s++)e.setY(s,e.getY(s)-(r+.02)/i.y);return r}function Qm(e,t,n,o,a){let i=1/0,r=-1/0;for(let p=t;p<t+n;p++){let x=e.getY(p);x<i&&(i=x),x>r&&(r=x)}let s=o+i*a;return s>.03&&s<1&&(r-i)*a>.02?s+.02:0}function Jm(e,t,n,o,a){if(!(o>.05&&o<1))return 0;let i=1/0,r=-1/0;for(let s=t;s<t+n;s++){let p=e.getY(s);p<i&&(i=p),p>r&&(r=p)}if(o+i*a>.06||(r-i)*a<.02)return 0;for(let s=t;s<t+n;s++)e.setY(s,e.getY(s)+o/a);return o}function ep(e,t,n){let o=a=>Math.max(-32767,Math.min(32767,Math.round(a)));for(let a=0;a<t.length;a++){let i=3*(t[a]+n[a]-2),r=i+3,s=i-6,p=i-3,x=0,d=0;for(let f=0;f<3;f++){let l=e[i+f]+e[r+f]-e[s+f]-e[p+f],u=e[r+f]-e[i+f];x+=l*l/4,d+=u*u}let c=Math.min(.8,.9*Math.sqrt(d)/Math.max(1,Math.sqrt(x)));for(let f=0;f<3;f++){let l=(e[i+f]+e[r+f])/2,u=l+c*(l-(e[s+f]+e[p+f])/2),b=.03*(e[r+f]-e[i+f]);e[i+f]=o(u-b),e[r+f]=o(u+b)}}}var m3=.27,p3=.23,ic=.22;function tp(e,t,n,o){let a=0,i=[0,0,0,0];for(let r=n;r<o;){if(!d3(t[r*4+3])){r++;continue}let s=r*3;r+=8;let p=0,x=0,d=!1,c=0,f=0,l=0,u=0,b=0,h=0;for(let w=0;w<4;w++){let _=s+w*6,k=e[_+3]-e[_],z=e[_+4]-e[_+1],m=e[_+5]-e[_+2],E=(e[_]+e[_+3])/2,M=(e[_+1]+e[_+4])/2,T=(e[_+2]+e[_+5])/2;i[w]=Math.sqrt(k*k+z*z+m*m),i[w]>x&&(x=i[w]),w&&(p+=Math.sqrt((E-u)**2+(M-b)**2+(T-h)**2),k*c+z*f+m*l<0&&(d=!0)),c=k,f=z,l=m,u=E,b=M,h=T}if(!p||!d&&x<=m3*p&&i[3]<=ic*1.6*x)continue;a++;let S=Math.min(1,p3*p/x),y=0,g=0,v=0;for(let w=0;w<4;w++){let _=s+w*6,k=(e[_+3]-e[_])*y+(e[_+4]-e[_+1])*g+(e[_+5]-e[_+2])*v<0?-1:1,z=k*.5*S*(w===3&&i[3]>ic*x?ic*x/i[3]:1);for(let m=0;m<3;m++){let E=(e[_+m]+e[_+m+3])/2,M=z*(e[_+m+3]-e[_+m]);e[_+m]=Math.round(E-M),e[_+m+3]=Math.round(E+M)}y=e[_+3]-e[_],g=e[_+4]-e[_+1],v=e[_+5]-e[_+2]}}return a}async function op(e,t,n,o){let a=new Uint32Array(e.count+1),i=new Uint16Array(e.count),r=0;for(let s=0;s<e.count;s++){s&&!(s&16383)&&await o();let p=e.getX(s);a[s+1]=a[s]+p,i[s]=Math.round(t.getX(s)*65535),(!n||i[s]<32768||i[s]===65535)&&(r+=p)}return{fileStart:a,bph:i,capacity:r}}async function np(e,t,n,o,a=!1){let i=e.position,r=e.color,s=e._height4;if(Object.keys(e).length!==3||!i?.normalized||!r?.normalized||!s?.normalized||i.itemSize!==3||r.itemSize!==3||s.itemSize!==4||i.data?.stride!==4||r.data?.stride!==4||i.offset||r.offset||s.isInterleavedBufferAttribute||i.count!==r.count||i.count!==s.count||!(i.array instanceof Int16Array&&r.array instanceof Uint8Array&&s.array instanceof Uint8Array))return null;let p=i.array,x=r.array,d=s.array,c=t.length-1,f=t[c],l=a||f===i.count,u=l?p:new Int16Array(3*f),b=l?x:new Uint8Array(4*f);function h(S,y){let g=3*t[S],v=4*t[S];for(let w=S;w<y;w++){let _=4*t[w+1];for(let k=4*n[w];v<_;k+=4)u[g++]=p[k],u[g++]=p[k+1],u[g++]=p[k+2],b[v++]=x[k],b[v++]=x[k+1],b[v++]=x[k+2],b[v++]=d[k]}}for(let S=0;S<c;S+=8192)S&&await o(),h(S,Math.min(S+8192,c));return{position:new we(u.subarray(0,3*f),3,!0),paint(S,y,g){let v=new U0(b.subarray(4*y,4*g),4);S.setAttribute("color",new ir(v,3,0,!0)),S.setAttribute("_height4",new ir(v,1,3,!0))}}}var h3=2.823529411764706,v3=2,x3=130,sc=e=>(e=Math.imul(e^e>>>15,739982445),e=Math.imul(e^e>>>12,695872825),((e^e>>>15)>>>0)/4294967296);function ap(e,t,n=0,o=65536){let{nb:a,cnt:i,pat:r,root:s,phase:p,pos:x,hf:d,col:c}=e,f=new Uint32Array(a+1),l=new Map,u=new Map;for(let w=0;w<a;w++)f[w+1]=f[w]+i[w];let b=w=>r[w]*16+i[w],h=(w,_)=>(w+512)*1024+_+512,S=w=>[s[w*3]*1,s[w*3+2]*.68];for(let w=0;w<a;w++)if(p[w]<t){let[_,k]=S(w),z=h(Math.floor(_/256),Math.floor(k/256)),m=l.get(z);m||l.set(z,m=[]),m.push(w),m=u.get(b(w)),m||u.set(b(w),m=[]),m.push(w)}let y=new Float32Array(a);for(let w=0;w<a;w++)if(p[w]<t){let _=255;for(let k=f[w];k<f[w+1];k++)_=Math.min(_,d[k*4]);y[w]=_*h3}let g=(w,_,k)=>{let z=s[w*3+1]*.033,m=Math.floor(_/256),E=Math.floor(k/256),M=0,T=0;for(let R=m-1;R<=m+1;R++)for(let D=E-1;D<=E+1;D++)for(let L of l.get(h(R,D))||[]){if(y[L]>600)continue;let N=s[L*3]*1-_,W=s[L*3+2]*.68-k,B=1/(N*N+W*W+900);M+=B*(s[L*3+1]*.033-y[L]),T+=B}return T?z-M/T:0},v=0;for(let w=0;w<a;w++){if(p[w]<t||p[w]>=o)continue;let[_,k]=S(w),z=sc(n+w),m=sc(n+w+1540483477),E=z*6.283185307179586,M=380+380*m,T=_+M*Math.cos(E),R=k+M*Math.sin(E),D=b(w),L=-1,N=1/0,W=Math.floor(T/256),B=Math.floor(R/256),C=g(w,_,k);if(C>x3)continue;for(let U=0;U<=3&&(U-1)*256<N;U++)for(let $=W-U;$<=W+U;$++)for(let ae=B-U;ae<=B+U;ae++)if(Math.max(Math.abs($-W),Math.abs(ae-B))===U)for(let Z of l.get(h($,ae))||[]){if(b(Z)!==D)continue;let J=Math.hypot(s[Z*3]*1-T,s[Z*3+2]*.68-R)+v3*Math.abs(y[Z]-C);J<N&&(N=J,L=Z)}if(L<0){let U=u.get(D);if(!U)continue;L=U[Math.floor(m*U.length)]}let I=(sc(n+w+461845907)-.5)*.9,A=Math.cos(I),H=Math.sin(I),F=f[w]*4,P=f[L]*4,G=i[w]*4;for(let U=0;U<G;U+=4){let $=x[P+U],ae=x[P+U+2];x[F+U]=Math.round(A*$+H*ae),x[F+U+1]=x[P+U+1],x[F+U+2]=Math.round(A*ae-H*$),d[F+U]=d[P+U],c[F+U]=c[P+U],c[F+U+1]=c[P+U+1],c[F+U+2]=c[P+U+2]}v++}return v}var uc="ISOLA_meadow_codec",g3=843271497,cc=11,rs=1<<cc,rp=1<<23,is=64,fc=is+88,y3=0,w3=1,b3=11,_3=12,S3=13,E3=14,M3=24,cp=32,fp=cp+128,up=fp+64,dp=up+48,ip=dp+8;var sp=e=>e>>>1^-(e&1),k3=255/720,mp=8192,us=32768,z3=e=>{let t=Math.imul(e^e>>>16^1013904242,73244475);return t=Math.imul(t^t>>>15,739982445),t^=t>>>14,(t>>>8)%65535};function ss(e,t,n){e[t]=n-.5,e[t+1]=n+.5}function cs(e,t,n,o){return Math.round((n-(e[t]+e[t+1])*.5)*o)}function ls(e,t,n,o,a){let i=cs(e,t,n,a),r=n-.5-i*o,s=n+.5-i*o,p=r>e[t]?r:e[t],x=s<e[t+1]?s:e[t+1];return p<x?(e[t]=p,e[t+1]=x,!0):(e[t]=r,e[t+1]=s,!1)}var L3=(e,t)=>e>>t&1&&e>>t+1===0;function lc(e,t,n,o,a,i,r){let s=new Float64Array(2),p=!1;for(let x=0;x<n;x++){if(L3(r,x))continue;if(!p){ss(s,0,e[(t+x)*4+o]),p=!0;continue}let d=e[(t+x)*4+o],c=cs(s,0,d,i),f=Math.round(c*a+s[0]),l=Math.round(c*a+s[1]);if(d!==f&&(d!==l||l===f)||!ls(s,0,d,a,i))return 0}return 1}function T3(e,t,n){let o=255;for(let i=0;i<n;i++)e[(t+i)*4]<o&&(o=e[(t+i)*4]);let a=0;for(let i=0;i<n;i++)e[(t+i)*4]===o&&(a|=1<<i);return a}function R3(e,t,n,o){let{nb:a,cnt:i,pat:r,root:s}=n,p=0,x=0,d=0;for(let f=0;f<a;f++){if(o.upTo&&n.phase[f]>=o.upTo)continue;let l=i[f]=e.res(y3,8,i[f]);r[f]=e.res(w3+(l<9?l:9),0,r[f]),p=s[f*3]=e.res(b3,p,s[f*3]),x=s[f*3+1]=e.res(_3,x,s[f*3+1]),d=s[f*3+2]=e.res(S3,d,s[f*3+2])}let c=new Uint32Array(a+1);for(let f=0;f<a;f++)c[f+1]=c[f]+i[f];lp(e,n,o,c,!0),t&&lp(t,n,o,c,!1)}function lp(e,t,n,o,a){let{nb:i,cnt:r,pat:s,phase:p,pos:x,hf:d,col:c}=t,f=e.enc,l=n.w,u=n.cw,b=n.cs,h=[n.step[0],n.step[2],n.step[1]],S=h.map(E=>1/E),y=new Float64Array(24),g=new Float64Array(32),v=new Float64Array(6),w=new Float64Array(3),_=[];for(let E of Object.keys(l)){let M=new Float64Array(256);l[E].forEach((T,R)=>{T&&T.forEach((D,L)=>D.forEach((N,W)=>{M[(R*4+L)*8+W]=N}))}),_[E]=M}let k=128,z=128,m=128;for(let E=0;E<i;E++){if(p[E]<mp!==a)continue;let M=o[E],T=r[E],R=s[E],D=R===0&&T===8?0:1,L=_[R],N=u[R],W=e.res(E3+(T<9?T:9),3,f?T3(d,M,T):0),B=e.res(M3+D,5,f?lc(x,M,T,0,h[0],S[0],W)|lc(x,M,T,1,h[1],S[1],W)<<1|lc(x,M,T,2,h[2],S[2],W)<<2:0),C=0,I=0,A=0,H=!1;for(let G=0;G<T;G++){let U=(M+G)*4,$=W>>G&1,ae=$&&W>>G+1===0,Z=cp+(D*8+(G<7?G:7))*8;if(ae)x[U]=e.res(Z+6,-C,x[U]),x[U+2]=e.res(Z+6,-A,x[U+2]),x[U+1]=e.res(Z+6,-I,x[U+1]);else{if(G===0)w[0]=0,w[1]=0,w[2]=0;else if(L){let ne=y[0],ve=y[1],X=y[2],Y=G*32;for(let ee=1;ee<G;ee++){let Q=g[ee*4],ce=g[ee*4+1],pe=g[ee*4+2],ge=L[Y+ee-1],de=L[Y+8+ee-1];ne+=ge*Q-de*pe,X+=ge*pe+de*Q,ve+=L[Y+16+ee-1]*ce+L[Y+24+ee-1]*g[ee*4+3]}w[0]=ne,w[1]=ve,w[2]=X}else w[0]=y[(G-1)*3],w[1]=y[(G-1)*3+1],w[2]=y[(G-1)*3+2];for(let ne=0;ne<3;ne++){let ve=U+ne;if(H&&B>>ne&1){let X=h[ne],Y=e.res(Z+3+ne,cs(v,ne*2,w[ne],S[ne]),f?cs(v,ne*2,x[ve],S[ne]):0),ee=Y*X+v[ne*2],Q=Y*X+v[ne*2+1],ce=Math.round(ee),pe=Math.round(Q);if(ce===pe)x[ve]=ce;else{let ge=(ce+.5-ee)/(Q-ee),de=ge<0?0:ge>=1?7:Math.floor(ge*8);x[ve]=ce+e.res(dp+de,0,x[ve]-ce)}}else x[ve]=e.res(Z+ne,Math.round(w[ne]),x[ve])}}let J=x[U],re=x[U+1],te=x[U+2];if(y[G*3]=J,y[G*3+1]=re,y[G*3+2]=te,G){let ne=J-y[0],ve=te-y[2];g[G*4]=ne,g[G*4+1]=re-y[1],g[G*4+2]=ve,g[G*4+3]=Math.sqrt(ne*ne+ve*ve)}$&&(C+=J,I+=re,A+=te),!ae&&(H?(B&1&&ls(v,0,J,h[0],S[0]),B&2&&ls(v,2,re,h[1],S[1]),B&4&&ls(v,4,te,h[2],S[2])):(ss(v,0,J),ss(v,2,re),ss(v,4,te),H=!0))}let F=-1;for(let G=0;G<T;G++){let U=(M+G)*4,$=W>>G&1,ae=fp+(D*8+(G<7?G:7))*4,Z;if($&&F>=0)Z=e.res(ae,F,d[U]);else{let J=-1,re=-1;for(let ne=G-1;ne>=0;ne--){let ve=d[(M+ne)*4];if(ve>0&&ve<255){J=ne;break}re<0&&(re=ne)}let te=J>=0?1:2;if(J<0&&(J=re),J>=0){let ne=Math.round(d[(M+J)*4]+k3*(y[G*3+1]-y[J*3+1]));ne=ne<0?0:ne>255?255:ne,Z=e.res(ae+te,ne,d[U])}else Z=e.res(ae+3,0,d[U])}d[U]=Z,$&&F<0&&(F=Z)}let P=M*4;for(let G=0;G<T;G++){let U=(M+G)*4,$=D*8+(G<7?G:7),ae=up+$*3,Z=N&&N[G],J,re,te;if(G===0)J=z,re=k,te=m;else if(Z){let Q=c[P],ce=c[P+1],pe=c[P+2],ge=Z[0],de=Z[1],j=Z[2];re=Q+ge[G-1],J=ce+de[G-1],te=pe+j[G-1];for(let oe=1;oe<G;oe++){let ie=P+oe*4;re+=ge[oe-1]*(c[ie]-Q),J+=de[oe-1]*(c[ie+1]-ce),te+=j[oe-1]*(c[ie+2]-pe)}}else re=c[U-4],J=c[U-3],te=c[U-2];let ne=e.res(ae+1,Math.round(J),c[U+1]),ve=ne-J,X=b[$],Y=e.res(ae,Math.round(re+X[0]*ve),c[U]),ee=e.res(ae+2,Math.round(te+X[1]*ve),c[U+2]);c[U]=Y,c[U+1]=ne,c[U+2]=ee,G===0&&(k=Y,z=ne,m=ee)}}}function pp(e){let t=0,n=()=>{let r=0,s=0,p;do p=e[t++],r+=(p&127)*2**s,s+=7;while(p&128);return r},o=new Uint32Array(ip*fc),a=new Uint8Array(ip*rs),i=n();for(let r=0;r<i;r++){let s=n(),p=n(),x=0,d=0;for(let c=0;c<p;c++){x+=n();let f=n();o[s*fc+x]=f|d<<16,a.fill(x,s*rs+d,s*rs+d+f),d+=f}}return{fc:o,lut:a}}var fs=class{constructor(t,n,o){this.enc=!1,this.fc=t.fc,this.lut=t.lut,this.buf=n,this.p=4,this.x=(n[0]|n[1]<<8|n[2]<<16|n[3]<<24)>>>0,this.bits=o,this.bp=0,this.acc=0,this.nacc=0}raw(t){for(;this.nacc<t;)this.acc|=(this.bits[this.bp++]|0)<<this.nacc,this.nacc+=8;let n=this.acc&(1<<t)-1;return this.acc>>>=t,this.nacc-=t,n}res(t,n){let o=this.x,a=o&rs-1,i=this.lut[t<<cc|a],r=this.fc[t*fc+i];if(o=(r&65535)*(o>>>cc)+a-(r>>>16),o<rp){let x=this.buf;do o=(o<<8|x[this.p++])>>>0;while(o<rp)}if(this.x=o,i<is)return n+sp(i);let s=i-is,p=s>>2;return n+sp(((4|s&3)<<p|this.raw(p))+is-4)}};function hp(e){let t=e instanceof Uint8Array?e:new Uint8Array(e),n=new DataView(t.buffer,t.byteOffset,t.byteLength);if(n.getUint32(0,!0)!==g3)throw new Error("meadow codec: not a packed meadow (or an older one)");let o=n.getUint32(4,!0),a=JSON.parse(new TextDecoder().decode(t.subarray(8,8+o)));return a.body=8+o,a}function A3(e,t){return{nb:e,nv:t,cnt:new Uint8Array(e),pat:new Uint8Array(e),root:new Int16Array(e*3),phase:new Uint16Array(e),pos:new Int16Array(t*4),hf:new Uint8Array(t*4),col:new Uint8Array(t*4)}}function vp(e,t,n,o,a,i=!1){let r=A3(n.nb,n.nv);for(let s=0;s<n.nb;s++)r.phase[s]=z3(n.b0+s);return R3(new fs(e,o.rans,o.bits),a?new fs(e,a.rans,a.bits):null,r,t),i&&!a&&ap(r,mp,n.b0,i===!0?65536:i),D3(r)}var xp={position:[4,2,"v"],height:[4,1,"v"],color:[4,1,"v"],root:[4,2,"b"],phase:[2,2,"b"],count:[4,1,"b"],pattern:[4,1,"b"]};function D3(e){let{nb:t}=e,n=new Int16Array(t*4),o=new Uint16Array(t*2),a=new Uint8Array(t*4),i=new Uint8Array(t*4);for(let r=0;r<t;r++)n[r*4]=e.root[r*3],n[r*4+1]=e.root[r*3+1],n[r*4+2]=e.root[r*3+2],o[r*2]=e.phase[r],a[r*4]=e.cnt[r],i[r*4]=e.pat[r];return{position:e.pos.buffer,height:e.hf.buffer,color:e.col.buffer,root:n.buffer,phase:o.buffer,count:a.buffer,pattern:i.buffer}}function dc(e,t,n,o){let a=t instanceof Uint8Array?t:new Uint8Array(t),i=e.body+e.tablesLength+o.a,r={rans:a.subarray(i,i+o.aRans),bits:a.subarray(i+o.aRans,i+o.aRans+o.aBits)},s=null;if(n){let p=n instanceof Uint8Array?n:new Uint8Array(n);s={rans:p.subarray(o.b,o.b+o.bRans),bits:p.subarray(o.b+o.bRans,o.b+o.bRans+o.bBits)}}return{a:r,b:s}}function mc(e,t){return(t instanceof Uint8Array?t:new Uint8Array(t)).subarray(e.body,e.body+e.tablesLength)}async function gp({o:e,mat:t,name:n,table:o,meshes:a,homeInverse:i,groundY:r,ground:s,footprint:p,half:x,maxWidth:d,knobs:c,rootQuant:f,windify:l,breathe:u,expanded:b}){let h=e.geometry,S=o.geometry||o.children[0]?.geometry,y=h.userData||{};wt({type:"stage",stage:"expanding"});let g=y.patterns||[],v={root:S.attributes.position,col:S.attributes.color||null,ph:S.attributes._phase,cnt:S.attributes._count,pat:S.attributes._pattern},w=!!h.attributes.color,_=v.root.count,k=h.attributes.position.count,z=performance.now();o.updateWorldMatrix(!0,!1);let m=(o.geometry?o:o.children[0]).matrixWorld,E=new K,M=Uint16Array.from({length:_},(j,oe)=>v.pat.getX(oe)),T=g.map(j=>j.join()===Li),R=g.map(j=>j.length/3),D=g.map(j=>j.join()===Li?x?h1:p1:j),L=s1(h,e.scale,i,s,p),N=x,{fileStart:W,bph:B,capacity:C}=await op(v.cnt,v.ph,N,u),I=new Int16Array(C*4),A=w?null:new Uint8Array(C*3),H=new Uint16Array(C),F=0,P=g.map(j=>Ym(Math.max(...j)+1,j,Li)),G=[],U=[],$=new Uint32Array(_+1),ae=new Float32Array(_*3);for(let j=0;j<_;j++){(j&16383)===0&&j&&await u({type:"stage",stage:"expanding",frac:.6*j/_});let oe=Math.round(v.root.getX(j)*32767),ie=Math.round(v.root.getY(j)*32767),ke=Math.round(v.root.getZ(j)*32767);E.set(oe,ie,ke).divideScalar(32767).applyMatrix4(m),ae[j*3]=E.x,ae[j*3+1]=E.y,ae[j*3+2]=E.z;let ye=W[j+1]-W[j],He=B[j];if($[j]=F,B[j]=He===65535?0:He,N&&B[j]>=us)continue;let Le=L(E.x,E.y,E.z,W[j],ye,B[j]/65535),Ee=Le?ye:N?0:ye&1;if(!Ee)continue;let ze=Le?i1(E.x,E.y,E.z,i,r,h.attributes.position,W[j],e.scale):0;Le&&!P[M[j]]&&(ze-=Qm(h.attributes.position,W[j],ye,E.y+ze-r(E.x,E.z),e.scale.y)),Le&&P[M[j]]&&(G.push(F),U.push(ye),Zm(h.attributes.position,W[j],ye,E.y,r(E.x,E.z),e.scale)),Le&&(ze-=Jm(h.attributes.position,W[j],ye,E.y+ze-r(E.x,E.z),e.scale.y));let Re=ie+Math.round(ze*(32767/m.elements[5])),Ue=Xm(Le,ye===8&&T[M[j]]);for(let Ge=0;Ge<Ee;Ge++){let Ke=(F+Ge)*4;I[Ke]=oe,I[Ke+1]=Re,I[Ke+2]=ke,I[Ke+3]=Ue,H[F+Ge]=He}if(A){let Ge=Math.round(v.col.getX(j)*255),Ke=Math.round(v.col.getY(j)*255),Ut=Math.round(v.col.getZ(j)*255);for(let lt=0;lt<Ee;lt++)A[(F+lt)*3]=Ge,A[(F+lt)*3+1]=Ke,A[(F+lt)*3+2]=Ut}F+=Ee}$[_]=F,W[_]!==k&&console.warn("meadow repack: vertex count mismatch",W[_],k);let Z=j=>$[j+1]>$[j]&&I[$[j]*4+3]!==0;{let j=new K,oe=new Dt,ie=new K;m.decompose(j,oe,ie),Math.abs(oe.w)<.9999&&console.warn("meadow repack: the table node is rotated; roots will be off"),f.c.value.copy(j),f.h.value.copy(ie)}h.attributes._height&&!h.attributes._height4&&(h.setAttribute("_height4",h.attributes._height),h.deleteAttribute("_height"));let J={},re=j=>{let oe=j.isInterleavedBufferAttribute?j.data.array:j.array,ie=j.itemSize,ke=j.isInterleavedBufferAttribute?j.data.stride:ie,ye=j.isInterleavedBufferAttribute?j.offset:0,He=new oe.constructor(F*ie);for(let Le=0;Le<_;Le++){let Ee=$[Le+1]-$[Le];if(!Ee)continue;let ze=$[Le]*ie,Re=W[Le]*ke+ye;for(let Ue=0;Ue<Ee;Ue++,ze+=ie,Re+=ke)for(let Ge=0;Ge<ie;Ge++)He[ze+Ge]=oe[Re+Ge]}return new we(He,ie,j.normalized)},te=await np(h.attributes,$,W,u,!N);if(te){J.position=te.position,ep(te.position.array,G,U);for(let j=0;j<_;j+=32768)tp(te.position.array,I,$[j],$[Math.min(_,j+32768)]),await u()}else for(let[j,oe]of Object.entries(h.attributes))J[j]=F<k?re(oe):oe;N&&await u(),J._root3q=new we(I.subarray(0,F*4),4,!0),J._phase=new we(H.subarray(0,F),1,!0),A&&(J.color=new we(A.subarray(0,F*3),3,!0));let ne=(j,oe,ie)=>j.isInterleavedBufferAttribute?new ir(j.data,j.itemSize,j.offset+oe*j.data.stride,j.normalized):new we(j.array.subarray(oe*j.itemSize,ie*j.itemSize),j.itemSize,j.normalized),ve=S.userData||{},X=Vm(J,$,e.scale,m,d,c),Y=ve.bladeChunks&&ve.bladeChunks.length?ve.bladeChunks:[{bladeStart:0,bladeCount:_}],ee=(j,oe)=>E.set(j[oe],j[oe+1],j[oe+2]).divideScalar(32767).applyMatrix4(m).toArray().map(Math.fround),Q=(j,oe,ie)=>{if(!j.runs)return ce(oe,ie);let ke=Math.ceil(j.bladeCount/4),ye=j.runs.slice(Math.floor((oe-j.bladeStart)/ke),Math.ceil((ie-j.bladeStart)/ke)),He=ye.map(Ee=>ee(Ee,0)),Le=ye.map(Ee=>ee(Ee,3));return{min:[0,1,2].map(Ee=>Math.min(...He.map(ze=>ze[Ee]))),max:[0,1,2].map(Ee=>Math.max(...Le.map(ze=>ze[Ee])))}};function ce(j,oe){let ie=1/0,ke=1/0,ye=1/0,He=-1/0,Le=-1/0,Ee=-1/0;for(let ze=j*3;ze<oe*3;ze+=3){let Re=ae[ze],Ue=ae[ze+1],Ge=ae[ze+2];ie=Math.min(ie,Re),ke=Math.min(ke,Ue),ye=Math.min(ye,Ge),He=Math.max(He,Re),Le=Math.max(Le,Ue),Ee=Math.max(Ee,Ge)}return{min:[ie,ke,ye],max:[He,Le,Ee]}}let pe=[];for(let j=0;j<Y.length;j++){let oe=Y[j],ie=oe.bladeStart+oe.bladeCount,{min:ke,max:ye}=Q(oe,oe.bladeStart,ie),He=oe.max?[0,1,2].map(Re=>Math.max(oe.max[Re]-ye[Re],ke[Re]-oe.min[Re],0)):[1,1,1],Le=Math.ceil(oe.bladeCount/4),Ee=N?$:W,ze=oe.bladeStart;for(;ze<ie;){let Re=ze,Ue=0;for(;Re<ie&&Re-ze<Le;){let le=Ee[Re+1]-Ee[Re];if(Ue+le>65535)break;Ue+=le,Re++}Re===ze&&(Re=ze+1);let Ge=1048576,Ke=X(ze,Re),{tileOf:Ut}=Ke,lt=new Float64Array(Re-ze),Nt=0,Vt=0,Do=0;for(let le=ze;le<Re;le++)Z(le)&&(lt[Nt++]=(Ut[le-ze]*65536+B[le])*Ge+(le-ze),Vt+=R[M[le]]||0,Do+=D[M[le]]?.length||0);lt.subarray(0,Nt).sort();let On=new Uint16Array(Vt*3+Do),Cn=new Float32Array(Nt),gn=new Uint32Array(Nt),$o=new Uint32Array(Nt),nr=Vt*3,Zr=$[ze],Qs=$[Re],Qr=0,O=0,q=nr;Ke.first=new Uint32Array(Ke.groups[0].length+1).fill(Nt),delete Ke.tileOf;for(let le=0;le<Nt;le++){let Me=ze+lt[le]%Ge,Ne=B[Me];for(;O<=Ut[Me-ze];)Ke.first[O++]=le;let Xe=g[M[Me]],kt=$[Me]-Zr;for(let et=0;et<Xe.length;et++)On[Qr++]=kt+Xe[et];Cn[le]=Math.fround(Ne/65535),gn[le]=Qr;let At=D[M[Me]];for(let et=0;et<At.length;et++)On[q++]=kt+At[et];$o[le]=q}let{min:V,max:fe}=Q(oe,ze,Re);for(let le=0;le<3;le++)V[le]-=He[le],fe[le]+=He[le];pe.push({vA:Zr,vB:Qs,index:On,min:V,max:fe,lodR1:Cn,lodEnd:gn,slimEnd:$o,whole:nr,cells:Ke}),ze=Re}await u({type:"stage",stage:"expanding",frac:.6+.4*(j+1)/Y.length})}o.removeFromParent(),S.dispose(),b(),console.info(`meadow repack: ${_} blades, ${F+" of "+k+(N?" verts (phone: half the blades)":" verts")}, ${g.length} patterns, ${pe.length} sub-chunks (uint16) expanded in ${(performance.now()-z).toFixed(0)} ms`),e.updateWorldMatrix(!0,!1);let ge=new K;e.matrixWorld.decompose(new K,new Dt,ge),t.vertexColors=!0,t.needsUpdate=!0,l(t,"blade",!0,ge.toArray(),!0,!0,!0);let de=[];pe.forEach((j,oe)=>{let ie=new Qe;for(let[He,Le]of Object.entries(J))ie.setAttribute(He,ne(Le,j.vA,j.vB));te&&te.paint(ie,j.vA,j.vB),ie.setIndex(new we(j.index,1)),j.index=null;let ke=new Ye;ke.min.set(...j.min).divide(e.scale),ke.max.set(...j.max).divide(e.scale),ie.boundingBox=ke,ie.boundingSphere=ke.getBoundingSphere(new vo),ie.userData=h.userData;let ye;oe===0?(ye=e,e.geometry=ie):(ye=new We(ie,e.material),ye.name=e.name+"_c"+oe,ye.userData=e.userData,ye.castShadow=e.castShadow,ye.receiveShadow=e.receiveShadow,e.parent.add(ye),ye.position.copy(e.position),ye.quaternion.copy(e.quaternion),ye.scale.copy(e.scale),a.push(ye)),de.push(ye),Qo.push({mesh:ye,c:j})}),h.dispose(),console.info(`blades: ${de.length} frustum-culled sub-chunks`),e.userData.keepPainted=!0,e.userData.shadowRole={material:n,cast:!1,receive:!0,response:"meadow"}}var Br=-3.52,yp=.812,ds=.28,B3=.015,{abs:H3,floor:wp,max:W3,min:bp,round:_p}=Math;function N3(e){let t=Et.x[0]+.12,n=Et.x[1]-.12,o=bp(Br-Et.z[0],Et.z[1]-Br)-.12,a=_p((n-t)/ds),i=_p((o-.06)/ds),r=new K,s=[],p=[],x=[0,1].map(()=>new Float32Array((a+1)*(i+1)).fill(1/0));for(let[d,c]of e)for(let f=0;f<d.count;f++){r.fromBufferAttribute(d,f).applyMatrix4(c);let l=H3(r.z-Br),u=wp((r.x-t)/ds),b=wp((l-.06)/ds),h=r.y+yp*l,S=x[r.z>Br?1:0];for(let y of[u,u+1])for(let g of[b,b+1])y>=0&&y<=a&&g>=0&&g<=i&&(S[g*(a+1)+y]=bp(S[g*(a+1)+y],h))}return x.forEach((d,c)=>{let f=s.length/3,l=0;for(let u of d)u<1/0&&(l=W3(l,u));if(l)for(let u=0;u<=i;u++)for(let b=0;b<=a;b++){let h=d[u*(a+1)+b],S=.06+(o-.06)*u/i;if(s.push(t+(n-t)*b/a,(h<1/0?h:l-.25)-yp*S-B3,Br+(c?S:-S)),b&&u){let y=f+u*(a+1)+b;p.push(y,y-1,y-a-1,y-1,y-a-2,y-a-1)}}}),{pos:s,index:p}}function Sp(e,t,n){let o=new Te().copy(n.matrixWorld).invert(),a=[];e.traverse(x=>{let d=x.material?.name,c=x.isMesh&&x.geometry.attributes.position;c&&(d===t.materials.roofPaint1||d===t.materials.roofPaint2)&&(c.array||c.data?.array)&&(x.updateWorldMatrix(!0,!1),a.push([c,o.clone().multiply(x.matrixWorld)]))});let{pos:i,index:r}=N3(a);if(!r.length)return null;let s=new Qe;s.setAttribute("position",new St(i,3)),s.setAttribute("normal",new St(i.map((x,d)=>d%3===1?1:0),3)),s.setIndex(r);let p=new We(s,new so({color:3809557,side:ct}));return p.name="The boards under the tiles",p.userData.houseWarp=p.userData.keepPainted=!0,n.add(p),p}var P3=({planes:e},{min:t,max:n})=>!!e&&e.every(({normal:{x:o,y:a,z:i},constant:r})=>o*(o>0?t.x:n.x)+a*(a>0?t.y:n.y)+i*(i>0?t.z:n.z)+r>=1e-6),pc=128,zp=2400,Ep=2;function O3(e,t=zp){let n=e.geometry,o=n?.attributes.position,a=e.material;return!!(e.isMesh&&!e.isSkinnedMesh&&!e.isInstancedMesh&&!e.isBatchedMesh&&!n.isInstancedBufferGeometry&&e.frustumCulled&&!Array.isArray(a)&&!n.groups.length&&!n.morphAttributes.position&&!n.userData.dynamic&&!e.userData.dynamic&&o&&!o.isGLBufferAttribute&&(o.isInterleavedBufferAttribute?o.data.array:o.array)&&(!n.index||n.index.array)&&(n.index?n.index.count:o.count)>=t*3)}var C3=new Te;function Mp(e,t,n,o=e.geometry.attributes.position,a=null){let i=(a?C3.multiplyMatrices(a,e.matrixWorld):e.matrixWorld).elements,r=t?t.length:o.count,s=o.isInterleavedBufferAttribute?o.data.array:o.array,p=o.isInterleavedBufferAttribute?o.data.stride:o.itemSize,x=o.offset||0,d=o.normalized?s instanceof Int16Array?1/32767:s instanceof Uint16Array?1/65535:s instanceof Int8Array?1/127:1/255:1,c=[];for(let f=0;f<r;f+=pc*3){let l=new Ye,{min:u,max:b}=l;for(let h=f,S=Math.min(r,f+pc*3);h<S;h++){let y=(t?t[h]:h)*p+x,g=s[y]*d,v=s[y+1]*d,w=s[y+2]*d,_=i[0]*g+i[4]*v+i[8]*w+i[12],k=i[1]*g+i[5]*v+i[9]*w+i[13],z=i[2]*g+i[6]*v+i[10]*w+i[14];_<u.x&&(u.x=_),_>b.x&&(b.x=_),k<u.y&&(u.y=k),k>b.y&&(b.y=k),z<u.z&&(u.z=z),z>b.z&&(b.z=z)}c.push(l.expandByScalar(n))}return c}function Lp(){let e=[],t=new WeakSet,n=[],o={};function a(c,f=.02,l=!1){if(t.has(c)||!O3(c,l||c.userData.houseWarp?1:zp))return null;t.add(c),c.updateWorldMatrix(!0,!1);let u=c.geometry,b=new Map,h=c.matrixWorld.clone(),S=l?.isMatrix4?n.find(g=>g.equals(l))||n[n.push(l.clone())-1]:null;for(let g of new Set([u.index,c.userData.lod?.near,c.userData.lod?.far,...(c.userData.lod?.fine||[]).map(v=>v.index)])){if(g===void 0||g&&!g.array)continue;let v=Mp(c,g?g.array:null,f,void 0,S),w=new Ye;for(let _ of v)w.union(_),S&&(_.room=!0,_.slack=Math.max(0,f-.02));b.set(g||o,{boxes:v,all:w,bytes:g?g.array.BYTES_PER_ELEMENT:1,count:g?g.count:u.attributes.position.count})}let y={mesh:c,g:u,at:h,levels:b,runs:[],stray:f,indoors:!!l,frame:S,house:!!c.userData.houseWarp,own:c.onBeforeRender!==va.prototype.onBeforeRender&&!c.userData.early,most:Math.max(...[...b.values()].map(g=>g.boxes.length))};return e.push(y),y}function i(c,f=null){let l=e.find(S=>S.mesh===c),u=c.userData.lod,b=c.geometry.attributes.position;if(!l||!u||!l.at.equals(c.matrixWorld))return;let h=f?{array:f,itemSize:3,count:f.length/3}:b;if(h.isInterleavedBufferAttribute?h.data.array:h.array){for(let S of[u.near,u.far,...(u.fine||[]).map(y=>y.index)])if(S?.array&&!l.levels.has(S)){let y=Mp(c,S.array,l.stray,h,l.frame),g=new Ye;for(let v of y)g.union(v),l.frame&&(v.room=!0,v.slack=Math.max(0,l.stray-.02));l.levels.set(S,{boxes:y,all:g,bytes:S.array.BYTES_PER_ELEMENT,count:S.count}),y.length>l.most&&(l.most=y.length,l.runs.length=0)}}}function r(c,f,{whole:l,ranges:u,boxes:b,levels:h},S){let y=e.find(w=>w.mesh===c);if(!y||!y.frame||y.own||!y.levels.has(c.geometry.index))return!1;let g=[],v=new Ye;for(let w=0;w<b.length;w+=6){let _=new Ye;_.min.fromArray(b,w),_.max.fromArray(b,w+3),_.expandByScalar(y.stray),_.room=!0,_.slack=Math.max(0,y.stray-.02),g.push(_),v.union(_)}return y.levels.set(f,{boxes:g,all:v,bytes:f.array.BYTES_PER_ELEMENT,count:l,ranges:u,levels:h,errors:S}),g.length>y.most&&(y.most=g.length,y.runs.length=0),c.geometry.setIndex(f),c.geometry.setDrawRange(0,l),!0}let s={starts:new Int32Array(1),counts:new Int32Array(1),count:0,drawn:0};function p(c,f,l,u,b=null,h=0){let{mesh:S,g:y,at:g}=c,v=S.geometry===y?c.levels.get(y.index||o):null;if(!v||!S.frustumCulled||!g.equals(S.matrixWorld))return null;let{count:w}=v,_=c.runs[f]||={starts:new Int32Array(c.most),counts:new Int32Array(c.most),count:0,drawn:0},k=Math.max(0,y.drawRange.start),z=Math.min(w,k+y.drawRange.count),m=b?b.grain:0;return h&&_.sight===h&&_.level===v&&_.block===u&&_.grain===m&&_.from===k&&_.upto===z?_.said:(_.sight=h,_.level=v,_.block=u,_.grain=m,_.from=k,_.upto=z,_.said=x(c,v,_,l,u,b,k,z))}function x(c,f,l,u,b,h,S,y){let{boxes:g,bytes:v}=f;if(l.count=l.drawn=0,!u.intersectsBox(f.all))return l;let w=P3(u,f.all);if(b?.apart?.(f.all)&&(b=null),c.own)return g.some(E=>(w||u.intersectsBox(E))&&!(b&&b.hides(E)))?null:s;if(f.ranges){let{ranges:E,levels:M,errors:T}=f,R=0,D=-1;for(let L=0;L<g.length;L++){let N=g[L];if(!(w||u.intersectsBox(N))||b&&b.hides(N))continue;let W=0;if(h){let I=Math.max(N.min.x-h.x,0,h.x-N.max.x),A=Math.max(N.min.y-h.y,0,h.y-N.max.y),H=Math.max(N.min.z-h.z,0,h.z-N.max.z),F=Math.sqrt(I*I+A*A+H*H)*h.grain;for(;W<T.length&&T[W]<=F;)W++}let B=E[(L*M+W)*2],C=E[(L*M+W)*2+1];C&&(B===D?l.counts[R-1]+=C:(l.starts[R]=B*v,l.counts[R++]=C),D=B+C,l.drawn+=C)}return l.count=R,l}let _=pc*3,k=0,z=-Ep-2,m=0;for(let E=Math.floor(S/_),M=Math.min(g.length,Math.ceil(y/_));E<M;E++){if(!(w||u.intersectsBox(g[E]))||b&&b.hides(g[E]))continue;let T=Math.max(S,E*_),R=Math.min(y,(E+1)*_);k&&E-z<=Ep+1?l.counts[k-1]+=R-m:(l.starts[k]=T*v,l.counts[k++]=R-T),z=E,m=R}l.count=k;for(let E=0;E<k;E++)l.drawn+=l.counts[E];return l}return{add:a,boxesNow:c=>e.find(l=>l.mesh===c&&!l.frame)?.levels.get(c.geometry.index||o)?.boxes||null,has:c=>e.some(f=>f.mesh===c),levelsOf:i,graded:r,pass:p,bodies:e}}var kp={path_shale:.3,"The log store":.05,"The garden tools":.05,"The boat gear":.05,path_grass:1,wall_grass:1,front_border:1};function Hr(e,t){if(!e.isMesh)return 0;if(e.name.startsWith("seedheads_")||e.name.startsWith("reedbed_"))return 1;if(kp[e.name])return kp[e.name];let n=e.material?.name||"";return e.userData.houseWarp?.22:n===t.materials.pier||n==="WEB_island_mat"?.15:e.name.includes(t.substrings.bench)?.06:0}var{PI:Tn,abs:Tp,asin:Rp,atan2:Ap,cos:F3,floor:Dp,hypot:Bp,max:oa,min:$a,sin:I3,tan:Hp}=Math,hc=.5*Tn/180,vc=.4,q3=.3,Wp=3200,Np=-.4,Pp=.3;function Op(e){let{N:t,x0:n,z0:o,cw:a,ch:i,h:r}=e,s=new Float32Array(t*t).fill(-9);for(let d=0;d<t-1;d++)for(let c=0;c<t-1;c++){let f=d*t+c;s[f]=$a(r[f],r[f+1],r[f+t],r[f+t+1])}let p=n+t*a,x=o+t*i;return function(c,f){let l=c.matrixWorld.elements,u=c.projectionMatrixInverse.elements,b=l[12],h=l[13],S=l[14],y=Ap(-l[10],-l[8]),g=0,v=0,w=-Tn/2,_=Tn/2;if(!(h>1))return!0;for(let T=0;T<16;T++){let R=T%4/2-1,D=[R,1,-R,-1][T>>2],L=[-1,R,1,-R][T>>2],N=u[0]*D+u[8]*1+u[12],W=u[5]*L+u[9]*1+u[13],B=l[0]*N+l[4]*W-l[8],C=l[1]*N+l[5]*W-l[9],I=l[2]*N+l[6]*W-l[10],A=Rp(C/Bp(B,C,I));if(Tp(A)>1.35)return!0;let H=Ap(I,B)-y;H>Tn&&(H-=2*Tn),H<-Tn&&(H+=2*Tn),g=$a(g,H),v=oa(v,H),w=oa(w,A),_=$a(_,A)}if(Tp(Rp(-l[9]))>1.2||v-g>Tn)return!0;if(_=oa(_-.06,-1.5),w+=.06,g-=hc,v+=hc,_>=0)return!1;let k=oa(0,(h-Pp)/Hp(-_)-vc),z=w<-.002?$a(Wp,(h-Np)/Hp(-w)):Wp,m=-1,E=0,M=0;for(let T=y+g;;T+=hc){let R=F3(T),D=I3(T),L=k;for(;L<z;L+=vc){let W=b+R*L,B=S+D*L;if(W<n||B<o||W>=p||B>=x||!(s[oa(0,Dp((B-o)/i-.5))*t+oa(0,Dp((W-n)/a-.5))]>q3))break}let N=L<z?oa(.1,L-vc):z;if(m>=0&&(N<z||m<z)){if(!f)return!0;let W=$a(N,m);for(let B of[Np,Pp])for(let C of[W,z])for(let[I,A]of[[R,D],[E,M]]){if(!f.through(b+I*C,B,S+A*C))return!0;let H=$a(1,2*c.near/Bp(C,B-h));if(f.through(b+I*C*H,h+(B-h)*H,S+A*C*H))return!0}}if(m=N,E=R,M=D,T>y+v)return!1}}}var{abs:ms,atan2:ps,ceil:Ip,cos:xc,floor:Wr,max:ja,min:Cp,PI:gc,sin:yc,sqrt:qp}=Math,hs=(e,t)=>qp(e*e+t*t),to=300,Ka=.5,G3=84,Rn=Ip(G3/Ka),U3=.06,V3=.1,wc=.06,Fp=.2,$3=0;function Gp(e,t=.02){let{N:n,x0:o,z0:a,cw:i,ch:r,h:s}=e,p=new Float32Array(to*Rn),x=new Float32Array(to),d=NaN,c=0,f=0,l=0,u=2*gc/to,b=0,h=!0,S=0,y=new Float64Array(n*n).fill(-9);for(let M=0;M<n-1;M++)for(let T=0;T<n-1;T++){let R=M*n+T;y[R]=Cp(s[R],s[R+1],s[R+n],s[R+n+1])}let g=new Float64Array(Rn),v=new Float64Array(Rn),w=new Int32Array(to);function _(M){w[M]=S;let T=n-1,R=t+U3,D=xc(l+M*u),L=yc(l+M*u),N=-1/0,W=h,B=0;for(let C=0,I=M*Rn;C<Rn;C++,I++){let A=g[C],H=Wr((d+D*A-o)/i-.5),F=Wr((f+L*A-a)/r-.5),P=H<0||F<0||H>=T||F>=T?-9:y[F*n+H];if(P<R)N=-1/0,W=!1;else{let G=(P-V3-c)/v[C];G>N&&(N=G),W&&(B=v[C])}p[I]=N}x[M]=B}function k(M){if(!(M.y<t-.2))return!1;if(ms(M.x-d)+ms(M.y-c)+ms(M.z-f)<wc)return!0;d=M.x,c=M.y,f=M.z,S=++$3;let T=o+n*i,R=a+n*r;if(b=Wr(hs(ja(o-d,0,d-T),ja(a-f,0,f-R))/Ka)*Ka,h=b<4,l=-gc,u=2*gc/to,!h){let D=ps((a+R)/2-f,(o+T)/2-d),L=xc(D),N=yc(D),W=0;for(let B of[o-d,T-d])for(let C of[a-f,R-f])W=ja(W,ms(ps(L*C-N*B,L*B+N*C)));l=D-W,u=2*W/(to-1)}for(let D=0;D<Rn;D++)g[D]=b+(D+.5)*Ka,v[D]=b+(D+1)*Ka;return!0}function z(M){return M.bank>>1!==S&&(M.bank=S*2+(E(M)?1:0)),(M.bank&1)===1}let m={hides(M){return M.rim>>1!==S&&(M.rim=S*2+(E(M,Fp)?1:0)),(M.rim&1)===1}};function E({min:M,max:T},R=0){let D=ja(M.x-d,0,d-T.x),L=ja(M.z-f,0,f-T.z),N=hs(D,L)-wc,W=Wr((N-b)/Ka)-2;if(W<0||W>=Rn)return!1;let B=(M.x+T.x)/2-d,C=(M.z+T.z)/2-f,I=ps(C,B),A=hs(T.x-M.x,T.z-M.z)/2,H=hs(B,C);if(H<2*A)return!1;let F=A/qp(H*H-A*A),P=H+A,G=t-c,U=Cp(P,P*G/(G+ja(0,M.y-Fp-t))+1.5),$=(T.y+R-c+wc)/N,ae=h?I-l:ps(yc(I-l-u*to/2),xc(I-l-u*to/2))+u*to/2,Z=Wr((ae-F)/u)-1,J=Ip((ae+F)/u)+1;if(!h&&(Z<0||J>=to))return!1;for(let re=Z;re<=J;re++){let te=(re%to+to)%to;if(w[te]!==S&&_(te),!(p[te*Rn+W]>$)||x[te]&&U>x[te]-1)return!1}return!0}return{from:k,hides:z,things:m}}function j3(e,t){let n=e.index.array,o=n.length/3,a=new Float32Array(o);for(let d=0;d<o;d++)a[d]=t(n[d*3]);let i=4096,r=new Uint32Array(i+1),s=d=>Math.min(i-1,Math.max(0,d*i|0));for(let d=0;d<o;d++)r[s(a[d])+1]++;for(let d=0;d<i;d++)r[d+1]+=r[d];let p=new(e.attributes.position.count>65535?Uint32Array:Uint16Array)(n.length),x=new Float32Array(o);for(let d=0;d<o;d++){let c=r[s(a[d])]++;p[c*3]=n[d*3],p[c*3+1]=n[d*3+1],p[c*3+2]=n[d*3+2],x[c]=a[d]}return e.setIndex(new we(p,1)),x}var K3=(e,t)=>{let n=0,o=e.length;for(;n<o;){let a=n+o>>1;e[a]>t?o=a:n=a+1}return n*3},Nr=(e,t,n)=>{let o=Math.min(Math.max((n-e)/(t-e),0),1);return o*o*(3-2*o)};function Up({keep:e=.76,mirrorKeep:t=.76,scale:n=1,mirrorScale:o=1,far:a=null}){let i={uLeafKeep:{value:e},uLeafScale:{value:n}},r=null,s=null,p=e,x=n,d=null,c=0,f=null;function l(h,S,y=!1,g=null){f=g;let v=h.geometry.index.count;if(d=y?Uu(h.geometry,S,e):null,s=d?null:j3(h.geometry,S),r=h,u(p,x),d){let w=null,_=h.geometry;h.onBeforeShadow=()=>{w={..._.drawRange},Rl(_,d,p,1,!0)},h.onAfterShadow=()=>{w&&_.setDrawRange(w.start,w.count),w=null}}console.info(`leaf cards: ${v/3} triangles sorted by seed; the main pass draws ${(h.geometry.drawRange.count/v*100).toFixed(0)} %`)}function u(h,S,y=!1){i.uLeafKeep.value=h,i.uLeafScale.value=S,d?Rl(r.geometry,d,h,c,y):r&&r.geometry.setDrawRange(0,K3(s,h))}function b(h,S=0){if(c=a?Nr(10,17,h)+Nr(18,30,h):Nr(Math.max(10,.017*S),Math.max(18,.034*S),h)+Nr(Math.max(28,.049*S),Math.max(52,.096*S),h),x=n*(1+.15*Math.min(c,1)+.33*Math.max(c-1,0)),a){let y=Nr(a.from,a.to,h);p=e+(a.keep-e)*y,x=Math.min(x,1.5)*(1+((a.scale||1)-1)*y)}return p}return{uniforms:i,attach:l,update:b,main:()=>{u(p,x),f&&(f.mesh.visible=f.on,f.on&&r.geometry.setDrawRange(0,0))},mirror:()=>{f&&(f.mesh.visible=!1),u(Math.min(t,p*(t/e)),a?x:o,!0)},keep:e}}var Vp=!1;function mn(e,t=!0){t&&!Vp&&(Vp=!0,wt({type:"error",message:e}));let n=document.getElementById("loading");n||(n=document.createElement("div"),n.id="loading",document.body.appendChild(n)),n.style.opacity=1,n.classList.add("failed"),n.textContent=e+" ";let o=document.createElement("button");o.textContent="Try again",o.style.font="inherit",o.style.marginLeft="8px",o.addEventListener("click",()=>location.reload()),n.appendChild(o)}function $p(){let e=document.getElementById("loading");return!!e&&e.isConnected&&e.style.opacity!=="0"}function jp(e,t=()=>!1){addEventListener("error",()=>{$p()&&mn("The island could not load.")}),addEventListener("unhandledrejection",()=>{$p()&&mn("The island could not load.")}),e.domElement.addEventListener("webglcontextlost",n=>{n.preventDefault(),mn("The graphics context was lost.",!t())}),e.domElement.addEventListener("webglcontextrestored",()=>{location.reload()})}function Kp(e,t=6e3){let n=document.createElement("div");n.textContent=e,Object.assign(n.style,{position:"fixed",left:"50%",bottom:"18px",transform:"translateX(-50%)",color:"#efe9dc",font:"12px ui-monospace, Menlo, monospace",opacity:"0.85",pointerEvents:"none",textShadow:"0 1px 3px rgba(20,20,40,.7)",transition:"opacity .6s"}),document.body.appendChild(n),setTimeout(()=>{n.style.opacity="0",setTimeout(()=>n.remove(),700)},t)}function Xp(e,{phone:t,still:n,off:o,plain:a,ktx2Code:i,withTextures:r,decodeWorkers:s,room:p,letGo:x}){let d=t?2131392:2154508,c,f=!1;e.prefetch=()=>{if(f||n||!window.caches||document.hidden||navigator.connection?.saveData)return;f=!0;let l=f1(t);t&&i().catch(()=>{}),c=caches.open("isola-world").then(async u=>{if(await u.match(l))return null;let b=await fetch(l,{priority:"low"});if(!b.ok)return null;let h=0,y=await(b.body&&typeof TransformStream=="function"?new Response(b.body.pipeThrough(new TransformStream({transform(g,v){h+=g.byteLength,e.state==="loading"&&(e.progress=Math.max(e.progress||0,.55*Math.min(h/d,1))),v.enqueue(g)}}))):b).blob();return y.size!==d?null:(u.put(l,new Response(y)).catch(()=>{}),y)}).catch(()=>null),c.then(()=>setTimeout(()=>{c=null},15e3))},e.load=async()=>{if(e.state!=="idle"||o)return;e.state="loading",e.t0=performance.now();let l=e.T={};e.progress=0;let u=c;c=null;let b,h=a;try{b=s();let S=import("./interior-J5INBVC4.js");S.catch(()=>{}),t&&(h=await r());let{loadInterior:y}=await S;await y({...p(),approaching:u,loader:h,phone:t,marks:l,onProgress:g=>{e.T===l&&e.state==="loading"&&(e.progress=Math.max(e.progress,g))}}),e.state="ready",window.INTERIOR_READY=!0,console.info(`house: in ${Math.round(performance.now()-e.t0)} ms`),e.pending&&(Wo().show("100%",null),window.HOUSE_WALK.enter())}catch(S){e.state="failed",Wo().hide(),console.error("the house failed to load",S)}finally{e.pending&&(e.pending=!1,x()),b?.(),h!==a&&h.ktx2Loader.dispose()}}}var vs=8,bc=6,Z3=1.8,Q3=14,J3=.36,Yp=2.8,e5=.4;function Zp({groundY:e,every:t=e5,radius:n=.7,fade:o=Yp}){let a=Array.from({length:vs},()=>new Ze(0,0,-1e4,0)),i={uPart:{value:a},uPartNow:{value:0},uPartOn:{value:1},uPartBox:{value:new Ze(1,1,-1,-1)}},r=Array.from({length:bc},()=>({v:new Ze,who:null,on:!1,age:9,from:0,force:0}));i.uBirdMark={value:r.map(S=>S.v)},i.uBirdMarkBox={value:new Ze(1e9,1e9,-1e9,-1e9)};let s=-1e9,p=NaN,x=NaN,d=NaN,c=!1;function f(S){if(c)for(let y of r)y.on&&y.who===S&&(y.on=!1,y.age=0,y.from=y.v.z)}function l(S,y,g,v,w=1){if(Math.hypot(y-p,g-x)>Q3){f(S);return}let _=null,k=null;for(let m of r)m.who===S&&m.v.z>0&&Math.hypot(m.v.x-y,m.v.y-g)<.3*v&&(!_||m.on)&&(_=m),!m.on&&(!k||m.v.z<k.v.z)&&(k=m);if(_?.on)return;f(S);let z=_||k;z&&(z!==_&&z.v.set(y,g,0,v),z.who=S,z.on=c=!0,z.age=0,z.force=w)}function u(S){let y=i.uBirdMarkBox.value;if(y.set(1e9,1e9,-1e9,-1e9),!!c){c=!1;for(let g of r){g.age+=S;let v=g.v;if(g.on)v.z+=(g.force*(1+.35*Math.exp(-g.age/.15))-v.z)*(1-Math.exp(-S/.065));else{let w=Math.min(1,g.age/Z3);v.z=g.from*(1-w*w*(3-2*w))}if(v.z<.002&&!g.on){v.z=0;continue}c=!0,y.x=Math.min(y.x,v.x-v.w),y.y=Math.min(y.y,v.y-v.w),y.z=Math.max(y.z,v.x+v.w),y.w=Math.max(y.w,v.y+v.w)}}}let b=()=>{for(let S of a)S.set(0,0,-1e4,0);s=-1e9};function h(S,y){i.uPartNow.value=y;let g=Math.min(.1,Math.max(0,y-d))||0;if(d=y,Math.hypot(S.x-p,S.z-x)>2.5&&b(),p=S.x,x=S.z,u(g),S.y-e(S.x,S.z)>2.6)a[0].w=0;else{if(y-s>t&&a[0].w>0&&Math.hypot(S.x-a[1].x,S.z-a[1].y)>.05){for(let w=vs-1;w>1;w--)a[w].copy(a[w-1]);a[1].set(S.x,S.z,y,1),s=y}a[0].set(S.x,S.z,y,1)}let v=i.uPartBox.value;v.set(1e9,1e9,-1e9,-1e9);for(let w of a)w.w>0&&y-w.z<o&&(v.x=Math.min(v.x,w.x-n),v.y=Math.min(v.y,w.y-n),v.z=Math.max(v.z,w.x+n),v.w=Math.max(v.w,w.y+n))}return{uniforms:i,update:h,clear:b,tread:l,lift:f,marks:r,on:i.uPartOn}}var xs=(e=.7,t=Yp)=>`
uniform vec4 uPart[${vs}]; uniform float uPartNow, uPartOn; uniform vec4 uPartBox, uBirdMark[${bc}], uBirdMarkBox;
vec2 walkerPush(vec2 xz) {
  if (uPartOn < .5 || any(lessThan(xz, uPartBox.xy)) || any(greaterThan(xz, uPartBox.zw))) return vec2(0.);
  vec2 push = vec2(0.); float best = 0.;
  for (int i = 0; i < ${vs-1}; i++) {
    vec4 a = uPart[i], b = uPart[i + 1];
    if (a.w < .5) continue;
    if (b.w < .5) b = a;
    vec2 ab = b.xy - a.xy; float t = clamp(dot(xz - a.xy, ab) / max(dot(ab, ab), 1e-6), 0., 1.);
    vec2 d = xz - (a.xy + ab * t); float r = length(d);
    float w = (1. - smoothstep(.12, ${e.toFixed(2)}, r)) * (1. - smoothstep(0., ${t.toFixed(2)}, uPartNow - mix(a.z, b.z, t)));
    if (w > best) { best = w; push = (r > 1e-4 ? d / r : vec2(0.)) * w * ${J3.toFixed(2)}; }
  }
  return push;
}
vec2 partPush(vec2 xz) {
  vec2 push = walkerPush(xz);
  if (uPartOn < .5 || any(lessThan(xz, uBirdMarkBox.xy)) || any(greaterThan(xz, uBirdMarkBox.zw))) return push;
  for (int i = 0; i < ${bc}; i++) { vec4 m = uBirdMark[i]; vec2 d = xz - m.xy; float r = length(d); if (m.z > 0. && r < m.w) push += d / max(r, .004) * m.z * (1. - smoothstep(.22 * m.w, m.w, r)); }
  return push * min(1., 1.25 / max(length(push), 1e-4));
}
`;var Qp=3,pt=1,Sc={desk:4,phone:4.4},th={desk:1.45,phone:1.18},Ec=(e,t="desk")=>Math.pow(Sc[t]/Math.max(e,Sc[t]),th[t]),_c=26,t5={desk:[[2.4,6],[3.8,5],[6,4],[9,4],[13,3],[18,3],[26,2]],phone:[[2.5,5],[4.4,4],[5.8,3],[7.6,3],[10.5,2],[16,2],[25,2]]},Mc={desk:2600,phone:1650},na=32,Jp=8192,oo={desk:1200,phone:1e3,near:3.2,far:7.2},oh=.33,eh=(e,t)=>Math.ceil(oo[t]*Ec(Math.max(0,e-.12),t)/na),o5=(e,t,n)=>Math.ceil(Math.min(t.blades,Math.ceil(Mc[n]*Ec(Math.max(0,e-.12),n)))/na),n5=(e,t)=>{let n=Math.min(1,Math.max(0,(e-.12-oo.near)/(oo.far-oo.near)));return Math.ceil(oo[t]*Math.min(1,1.6*(1-n*n*(3-2*n)))/na)},a5=e=>t5[e].map(([t,n],o,a)=>{let i=o?a[o-1][0]:0;return{to:t,pairs:n,from:i,blades:Math.ceil(Mc[e]*Ec(i,e))}});function nh(e,t,n,o=320){let a=new Uint16Array(o*o*4),i=rr.toHalfFloat;for(let s=0,p=0;s<o;s++)for(let x=0;x<o;x++){let d=e.x+(x+.5)/o*e.z,c=e.y+(s+.5)/o*e.w,f=t(d,c);a[p++]=i(f),a[p++]=i(f>-.06?Math.max(-.5,Math.min(1,n(d,c))):-.5),a[p++]=i(Zf(d,c)[0]),a[p++]=i(Qf(d,c))}let r=new yo(a,o,o,jo,Ho);return r.magFilter=r.minFilter=$t,r.generateMipmaps=!1,r.needsUpdate=!0,r.name="turf-map",r}var r5={x:[3.04,6.36],z:[.8,1.62]},i5={x:[.44,1.3],z:[.8,1.35]},s5=`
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

  // blades in five stand loose, and the rest belong to one of the square's ${_c} tufts, which lie anywhere, over its edge too: a few broad and full, most small.
  ivec2 plot=ivec2(aSquare.xy); vec3 h=lots(ivec3(n,plot)), g=lots(ivec3(n,plot)+ivec3(0,911,377));
  int whose=int(g.x*g.x*${_c}.); vec3 tuft=lots(ivec3(whose,plot)+ivec3(5003,0,0)), t2=lots(ivec3(whose,plot)+ivec3(7001,0,0));
  vec2 heart=aSquare.xy+fract(aSquare.z*1.37+(float(whose)+1.)*vec2(.7548776662,.5698402910))+.34*(t2.xy-.5), from; float wide=mix(.135,.040,sqrt(float(whose)/${_c}.))*(.6+.8*t2.z), turn=6.2831853*g.y;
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
  if(in_>-.40){ vec2 cell_=(root-uWalkStoneBox.xy)/${wi.toFixed(2)}-.5; for(int k_=0;k_<4;k_++){ vec2 c_=floor(cell_)+vec2(k_-2*(k_/2),k_/2)+.5; vec4 st_=texture2D(uWalkStones,c_*${wi.toFixed(2)}/uWalkStoneBox.zw); if(st_.b>0.){ vec2 o_=root-uWalkStoneBox.xy-c_*${wi.toFixed(2)}-(st_.rg*2.-1.)*${o1.toFixed(2)}; float r_=st_.b*${n1.toFixed(2)}, d_=length(o_); if(d_<r_+.010)return; float p_=1.-smoothstep(r_,r_+.34,d_); nigh_=max(nigh_,1.-smoothstep(r_*1.3,r_+.34,d_)); if(p_>rock_){ rock_=p_; away_=o_/max(d_,1e-4); } } } }


  float hang_=in_>-.36?smoothstep(.56,.72,gpNoise(root*.85+131.)+.10*(gpNoise(root*3.1+17.)-.5))*(1.-nigh_):0.;
  float verge_=0., step_=0.; if(in_>-.36){ verge_=vergeAt(root,in_); if(verge_>.01&&vergeBare(root,verge_)>.61-.16*h.y)return; step_=smoothstep(-.25,.015,in_+.09*(gpNoise(root*2.7+61.)-.5)); if(h.z>1.-.10*step_*step_*(1.-hang_))return; held=mix(1.,mix(.33,.92,hang_),step_)*(.80+.40*tuft.y); sink=-.022*smoothstep(.45,1.,verge_); }
  else if(worn>.002){ held=max(held,.70*(.80+.40*tuft.y)); sink=0.; }
  float rim=turfRim(root,soil.r,tuft.y); if(rim<.05)return;

  float mass=turfMass(stand,.10);
  float day_=greenSun(stand); mass=mix(mass,1.,.82*day_);

  

  float swell=soil.b, hill=sceneTurfHill(root);
  float L=(.150+.120*h.x*h.x+.02*h.y)*(.76+.46*swell)*mix(.86,1.12,hill)*(.80+.42*smoothstep(.30,.72,gpNoise(root*1.7+13.)))*held*(1.-.12*over_)*smoothstep(.0,.07,soil.g)*mix(mix(.46,1.16,tuft.x*tuft.x),1.,smoothstep(.10,.42,soil.g))*mix(.94,1.,smoothstep(.05,.36,soil.r))*mix(.86,1.06,rim*(2.-rim));

  vec2 home_=vec2(.6436*root.x-.7654*(root.y+1.),.7654*root.x+.6436*(root.y+1.)); float bank_=max(${[r5,i5].map(({x:e,z:t})=>`min(min(home_.x-(${e[0].toFixed(2)}),${e[1].toFixed(2)}-home_.x),min(${t[1].toFixed(2)}-home_.y,home_.y-${(t[0]-.4).toFixed(2)}))`)});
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

  float a=${Jf.toFixed(3)}+.42*sin(.21*root.x+.13*root.y)+.30*sin(.37*root.y-.16*root.x+1.7)+2.6*(h.z-.5)+.9*(gpNoise(root*.9+41.)-.5); vec2 own=vec2(cos(a),sin(a)), out_=from/max(length(from),.001), way=normalize(own+.22*out_*smoothstep(.0,.05,length(from))+.001);
  float bend=.16+.44*h.y*h.y;

  if(over_>0.){ way=normalize(mix(way,off_,.30*over_)+.001); bend*=1.-.35*over_; bend+=.50*step_*h.x; way=normalize(mix(way,off_,.55*step_)+.001); }


  if(rock_>.01){ way=normalize(mix(way,away_,.85*rock_)+.001); bend=mix(bend,.85+.45*h.y,rock_); }
  if(hang_>.01&&over_>0.){ float near_=smoothstep(-.30,-.03,in_)*hang_; way=normalize(mix(way,off_,.85*near_)+.001); bend=mix(bend,.62+.38*h.y,near_); }
  float lay_=0.; if(over_>0.&&in_>-.355){ float reach_=.17+.17*gpNoise(root*.55+71.); lay_=smoothstep(-reach_-.02,-reach_+.13,in_)*(1.-smoothstep(-.06,-.005,in_))*smoothstep(.26,.50,gpNoise(root*1.45+83.)+.18*(tuft.y-.5))*(1.-hang_)*(1.-nigh_);
    if(lay_>.01){ vec2 pass_=vec2(-off_.y,off_.x)*(gpNoise(root*.38+9.)>.5?1.:-1.); float a_=.55*(h.z-.5)+.35*(tuft.x-.5); vec2 lie_=normalize(-.62*off_+.80*pass_+.001); lie_=vec2(cos(a_)*lie_.x-sin(a_)*lie_.y,sin(a_)*lie_.x+cos(a_)*lie_.y);
      way=normalize(mix(way,lie_,lay_)+.001); bend=mix(bend,.95+.55*h.y,lay_); } }

  if(soil.g<.34){ vec2 e=vec2(.16,0.), free=vec2(texture2D(uTurf,(root+e.xy-uGroundBox.xy)/uGroundBox.zw).g,texture2D(uTurf,(root+e.yx-uGroundBox.xy)/uGroundBox.zw).g)-soil.g; float near_=1.-smoothstep(.12,.34,soil.g); way=normalize(mix(way,free/max(length(free),1e-4),.80*near_)+.001); }

  vec4 air=texture2D(uGrassTex,(root-uGrassMin)/uGrassSize); float speed=air.b;
  float along=dot(root,uGustDir.xy), over=dot(root,vec2(-uGustDir.y,uGustDir.x)), run=along-uGustDir.z;
  float crest=.5+.5*sin(.400*run+1.35*sin(.19*over+.6*sin(.05*run))+.8*sin(.083*over-.021*uGustDir.z+1.7)); crest*=crest*(1.5-.5*crest);
  float gust=crest*smoothstep(.45,1.05,speed/max(uWindMean*.62,.25))*smoothstep(.3,1.2,uWindMean)*min(uGrassLean*.1,1.);
  vec2 blown=air.rg*uGrassLean*(1.04+.68*h.y)*(1.+.7*gust); blown*=inversesqrt(1.+dot(blown,blown)/(.36*.36));

  float beat=uWt*(1.5+h.x)+6.2831853*h.y; blown+=(uGustDir.xy*sin(beat)+vec2(-uGustDir.y,uGustDir.x)*.25*sin(beat*.79+1.3))*min(uGrassFlut*speed,.12)*.24*(.15+1.1*gust)+partPush(root)*.62;
  blown*=min(1.,.80/max(length(blown),1e-4));
  if(wk_>.01){ vec2 wy_=walkWay(root); wy_*=sign(dot(wy_,way)+1e-4); way=normalize(mix(way,wy_,.50*wk_)+.001); bend=mix(bend,.75+.35*h.y,.70*wk_); }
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
  { float l_=dot(c,vec3(.2126,.7152,.0722)); c*=mix(vec3(1.),vec3(1.20,1.15,.82),.55*wk_*byDay()); }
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
`,l5=`
varying vec3 vC; varying float vAcross;
void main(){
  gl_FragColor=vec4(vC*(1.-.10*smoothstep(-.35,.35,-vAcross)),1.);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}
`,c5=[],gs=[],f5=(e,t)=>e.d<t.d?-1:e.d>t.d?1:0;function u5(e,t,n,o,a){for(let i=0;i<e.length;i++){let{normal:r,constant:s}=e[i];if(!(r.x*(t+(r.x>0?pt+.35:-.35))+r.y*(r.y>0?a+.35:o)+r.z*(n+(r.z>0?pt+.35:-.35))+s>0))return!1}return!0}function d5(e,t){let n=e.image.width,o=e.image.data,a=rr.fromHalfFloat,i=l=>Math.floor((t.x+(l+.5)/n*t.z)/pt),r=l=>Math.floor((t.y+(l+.5)/n*t.w)/pt),s=i(0),p=r(0),x=i(n-1)-s+1,d=r(n-1)-p+1,c=new Float64Array(x*d).fill(1/0),f=new Float64Array(x*d).fill(-1/0);for(let l=0;l<n;l++)for(let u=0;u<n;u++){let b=(l*n+u)*4,h=a(o[b]);if(a(o[b+1])<=0||h<.05)continue;let S=(i(u)-s)*d+r(l)-p;c[S]=Math.min(c[S],h),f[S]=Math.max(f[S],h)}return{a:s,c:p,w:x,h:d,low:c,high:f}}function m5(e,t,n,o,a){let{a:i,c:r,w:s,h:p,low:x,high:d}=o,c=n.at(-1).to,f=0,l=Math.max(i,Math.floor((e.x-c)/pt)),u=Math.min(i+s-1,Math.floor((e.x+c)/pt)),b=Math.max(r,Math.floor((e.z-c)/pt)),h=Math.min(r+p-1,Math.floor((e.z+c)/pt));for(let S=l;S<=u;S++)for(let y=b;y<=h;y++){let g=S*pt,v=y*pt,w=Math.max(g-e.x,0,e.x-g-pt),_=Math.max(v-e.z,0,e.z-v-pt);if(w*w+_*_>c*c*1.0001)continue;let k=(S-i)*p+y-r,z=x[k],m=d[k];if(m<z)continue;let E=Math.max(z-e.y,0,e.y-m),M=Math.sqrt(w*w+E*E+_*_);if(M>=c||t&&!u5(t,g,v,z,m))continue;let T=c5[f]||={x:.5,z:.5,d:.5,level:0},R=0;for(;R<n.length&&!(M<n[R].to);)R++;T.x=g,T.z=v,T.d=M,T.level=R,gs[f++]=T}gs.length=f,gs.sort(f5);for(let S=0;S<f;S++)a(gs[S]);return f}var p5=(e,{from:t,to:n})=>{let o=Math.max(t,.4*n),a=Math.min(1,Math.max(0,(e-o)/(.99*n-o)));return a*a*(3-2*a)};function h5(e,t,n){let o=new Uint8Array(e.w*e.h),{width:a,height:i,data:r}=t?.image||{};if(!r||!n)return o;for(let s=0,p=2;s<i;s++)for(let x=0;x<a;x++,p+=4){let d=(r[p]/255-.5)*2*Yf;if(d<-oh||d>.06)continue;let c=Math.floor((n.x+(x+.5)/a*n.z)/pt)-e.a,f=Math.floor((n.y+(s+.5)/i*n.w)/pt)-e.c;c>=0&&f>=0&&c<e.w&&f<e.h&&(o[c*e.h+f]=1)}return o}function ah(e,t,n,o){t.uTurf.value=n;let a=a5(e),i=new qn,r=new Te,s=new Pt,p=new Se;i.name="fine_turf";let x=new vt({side:ct,defines:{SHADE_AT_POINTS:1,LOW_FROM:Jp,LOW_MOST:oo[e].toFixed(1),LOW_NEAR:oo.near.toFixed(1),LOW_FAR:oo.far.toFixed(1),EDGE_IN:oh.toFixed(2),TURF_FALL:th[e].toFixed(3),DAY_REACH:e==="phone"?".55":".68",...e==="phone"?{EASED:1}:{}},vertexShader:bn+Zo+vi+xs()+Fa+Fd+Yi+s5,fragmentShader:l5,uniforms:{...t,uMost:{value:Mc[e]},uReach:{value:a.at(-1).to},uFull:{value:Sc[e]},uPx:{value:.001}}});x.name="fine turf";let d=d5(n,o),c=(v,w)=>(Math.round(v/pt)-d.a)*d.h+Math.round(w/pt)-d.c,f=h5(d,t.uTread?.value,t.uTreadFrame?.value),l=f.reduce((v,w)=>v+w,0),u=[...a,{from:0,to:oo.far,pairs:e==="phone"?2:3,blades:oo[e]}].map((v,w)=>{let _=new Q0,k=w<a.length?a[w+1]:null,z=v.pairs+(k&&k.pairs<v.pairs?10*k.pairs:0),m=[],E=[],M=Math.ceil(v.blades/na)*Math.ceil(Math.PI*((v.to/pt+1.5)**2-Math.max(0,v.from/pt-1)**2))+(w<a.length?0:l*eh(oo.far,e));for(let D=0,L=0;D<na;D++,L+=v.pairs*2)for(let N=0;N<v.pairs;N++)m.push(N,-1,z,N,1,z),N&&(E.push(L+N*2-2,L+N*2-1,L+N*2),N<v.pairs-1&&E.push(L+N*2-1,L+N*2+1,L+N*2));_.setAttribute("position",new St(m,3)),_.setIndex(E);let T=new V0(new Float32Array(M*4),4);T.setUsage(ni),_.setAttribute("aSquare",T),_.instanceCount=0;let R=new We(_,x);return R.name="fine_turf",R.frustumCulled=R.castShadow=R.matrixAutoUpdate=!1,R.raycast=()=>{},R.renderOrder=-1,R.layers.set(Qp),i.add(R),{m:R,g:_,squares:T,most:M,count:0}}),b=()=>{for(let v of u)v.m.visible=v.count>0,v.g.instanceCount=v.count,v.count&&(v.squares.clearUpdateRanges(),v.squares.addUpdateRange(0,v.count*4),v.squares.needsUpdate=!0)},h=({x:v,z:w,d:_,level:k})=>{let z=u[k],m=Math.sin(v*12.9898+w*78.233)*43758.5453,E=z.squares.array,M=.99*p5(_,a[k]);for(let R=0,D=Math.min(o5(_,a[k],e),z.most-z.count);R<D;R++){let L=z.count++*4;E[L]=v,E[L+1]=w,E[L+2]=m-Math.floor(m),E[L+3]=R*na+M}let T=f[c(v,w)];if(T||_<oo.far){let R=u.at(-1),D=R.squares.array,L=Math.max(_<oo.far?n5(_,e):0,T?eh(_,e):0);for(let N=0,W=Math.min(L,R.most-R.count);N<W;N++){let B=R.count++*4;D[B]=v,D[B+1]=w,D[B+2]=m-Math.floor(m),D[B+3]=Jp+N*na}}},S=new Map,y=(v,w)=>{let _=c(v,w),k=S.get(_);return k||S.set(_,k=new Ye(new K(v-.35,d.low[_]-.05,w-.35),new K(v+pt+.35,d.high[_]+.5,w+pt+.35))),k},g={group:i,levels:a,material:x,on:!0,squares:0,update(v,w){if(i.visible=g.on&&v.position.y<24,!!i.visible){v.layers.enable(Qp),v.updateMatrixWorld(),s.setFromProjectionMatrix(r.multiplyMatrices(v.projectionMatrix,v.matrixWorldInverse)),w.getDrawingBufferSize(p),x.uniforms.uPx.value=2/(v.projectionMatrix.elements[5]*p.y);for(let _ of u)_.count=0;g.squares=m5(v.position,s.planes,a,d,h),b()}},cut(v){if(!v||!i.visible)return;let w=NaN,_=NaN,k=!1;g.squares=0;for(let z of u){let m=z.squares.array,E=0;w=NaN;for(let M=0;M<z.count;M++){let T=M*4;(m[T]!==w||m[T+1]!==_)&&(w=m[T],_=m[T+1],k=v.hides(y(w,_)),!k&&z!==u.at(-1)&&g.squares++),!k&&(E!==M&&m.copyWithin(E*4,T,T+4),E++)}z.count=E}b()}};return g}function v5(e){let t={},n=[];for(let[o,[a,i,r]]of Object.entries(xp)){let s=a*i,p=r==="b",x=new Uint8Array((p?e.nb:e.nv)*s);n.push({name:o,dst:x,stride:s,blade:p}),t[o]=x.buffer}return{views:t,put(o,a){let i=e.segments[o];for(let{name:r,dst:s,stride:p,blade:x}of n)s.set(new Uint8Array(a[r]),(x?i.b0:i.v0)*p)}}}var rh=e=>e&&{rans:e.rans.slice(),bits:e.bits.slice()};async function x5(e,t,{workerUrl:n,workers:o=4,twins:a=!1}={}){let i=hp(e),r=i.segments,s=Math.min(r.length,o),p=v5(i),x=async()=>{let f=pp(mc(i,e));for(let[l,u]of r.entries()){await new Promise(S=>setTimeout(S,0));let{a:b,b:h}=dc(i,e,t,u);p.put(l,vp(f,i.params,u,b,h,a))}return{header:i,views:p.views}};if(!n||s<1||typeof Worker>"u")return x();let d=[],c;try{await new Promise((f,l)=>{let u=0,b=0;c=Ei(15,()=>l(new Error("the workers say nothing")));let h=S=>{if(u>=r.length)return;let y=u++,{a:g,b:v}=dc(i,e,t,r[y]),w={i:y,seg:r[y],params:i.params,twins:a,a:rh(g),b:rh(v)};S.tables||(w.tables=mc(i,e).slice(),S.tables=!0),S.postMessage(w,[w.a.rans.buffer,w.a.bits.buffer,...w.b?[w.b.rans.buffer,w.b.bits.buffer]:[],...w.tables?[w.tables.buffer]:[]])};for(let S=0;S<s;S++){let y=new Worker(n,{type:"module"});y.onmessage=({data:g})=>{if(c.heard(),g.error){l(new Error("meadow worker: "+g.error));return}try{p.put(g.i,g.views)}catch(v){l(v);return}++b===r.length?f():h(y)},y.onerror=g=>l(g.error||new Error("meadow worker: "+(g.message||"failed to start"))),d.push(y),h(y)}})}catch(f){return console.warn("meadow: decoding on the main thread ("+f.message+")"),x()}finally{c?.end();for(let f of d)f.terminate()}return{header:i,views:p.views}}var ys=class{constructor(t,n){this.name=uc,this.parser=t,this.opts=n,this.decoded=null,this.ms=0}loadBufferView(t){let n=this.parser.json.bufferViews[t].extensions?.[uc];return n?(this.decoded||(this.decoded=this.parser.getDependency("buffer",n.buffer).then(o=>{let a=performance.now();return x5(o,this.opts.rest,this.opts).then(i=>(this.ms=performance.now()-a,i))})),this.decoded.then(o=>o.views[n.stream])):null}};var An=e=>+(e/1048576).toFixed(1),ws="isola-visit";function ih(e){let t=e.isInterleavedBufferAttribute?e.data:e;return t.array?t.array.BYTES_PER_ELEMENT:t.userData&&t.userData.bpe||(e.normalized?2:4)}function g5(e){let t=new Set,n=0,o={};return e.traverse(a=>{if(!a.isMesh||!a.geometry)return;let i=a.geometry,r=0;for(let p of Object.values(i.attributes)){let x=p.isInterleavedBufferAttribute?p.data:p;t.has(x)||(t.add(x),r+=(p.isInterleavedBufferAttribute?x.stride*x.count:p.count*p.itemSize)*ih(p))}i.index&&!t.has(i.index)&&(t.add(i.index),r+=i.index.count*ih(i.index)),n+=r;let s=a.name.replace(/_c\d+(_c\d+)?$/,"")||a.material&&a.material.name||"?";o[s]=(o[s]||0)+r}),{bytes:n,by:o}}function y5(e,t=[]){let n=new Set,o=0,a=[],i=r=>{if(!r||!r.isTexture||r.isRenderTargetTexture||n.has(r)||!r.image)return;n.add(r);let s=r.image,p=s.width||0,x=s.height||0;if(!p||!x)return;let d=p*x*(r.isCompressedTexture?1:4)*(r.generateMipmaps||r.isCompressedTexture&&r.mipmaps&&r.mipmaps.length>1?4/3:1);o+=d,a.push({name:r.name||(s.src||"").split("/").pop().replace(/\?.*$/,"")||"unnamed",w:p,h:x,mb:An(d)})};e.traverse(r=>{let s=r.material?[].concat(r.material):[];for(let p of s){for(let x of["map","alphaMap","emissiveMap","normalMap","roughnessMap"])i(p[x]);if(p.uniforms)for(let x of Object.values(p.uniforms))i(x&&x.value)}});for(let r of t)i(r);return a.sort((r,s)=>s.mb-r.mb),{bytes:o,list:a}}function sh(e){let{renderer:t,scene:n}=e,o=[],a=!1,i=null;try{let d=localStorage.getItem(ws);(d==="loading"||d==="ready")&&(i="died while "+d),localStorage.setItem(ws,"loading")}catch{}addEventListener("pagehide",()=>{try{localStorage.setItem(ws,"left")}catch{}});let r=null,s=-1e9,p=(d=!0)=>{let c=performance.now();(d||!r||c-s>1e4)&&(r={geo:g5(n),tex:y5(n,e.extraTextures||[])},s=c);let{geo:f,tex:l}=r,u=(e.targets?e.targets():[]).map(_=>({..._,mb:An(_.w*_.h*_.bpp)})),b=+u.reduce((_,k)=>_+k.mb,0).toFixed(1),h=o.slice().sort((_,k)=>_-k),S=h.length?{median:+h[h.length>>1].toFixed(1),p90:+h[Math.floor(h.length*.9)].toFixed(1),n:h.length}:null,y=performance.memory?An(performance.memory.usedJSHeapSize):null,g=e.load?e.load():{},v=_=>g[_]===void 0?null:Math.round(g[_]-g.t0),w=t.domElement;return{build:e.build,ua:navigator.userAgent,tier:e.tier?e.tier():null,dpr:+t.getPixelRatio().toFixed(2),canvas:[w.width,w.height],css:[innerWidth,innerHeight],geometryMB:An(f.bytes),geometryBy:Object.fromEntries(Object.entries(f.by).sort((_,k)=>k[1]-_[1]).slice(0,12).map(([_,k])=>[_,An(k)])),texturesMB:An(l.bytes),textures:l.list.slice(0,12),targetsMB:b,targets:u,totalMB:+(An(f.bytes)+An(l.bytes)+b+(y||0)).toFixed(0),heapMB:y,frame:S,programs:(t.info.programs||[]).length,load:{fetched:v("fetched"),parsed:v("parsed"),meadow:v("meadow"),visited:v("visited"),ready:v("ready"),meadowFetched:v("meadowFetched"),meadowReady:v("meadowReady")},ready:a,lastVisit:i}};window.STATS=()=>p(!0);let x=null;if(e.overlay){x=document.createElement("pre"),x.id="stats",x.style.cssText="position:fixed;left:calc(8px + env(safe-area-inset-left,0px));top:calc(8px + env(safe-area-inset-top,0px));z-index:50;margin:0;padding:6px 8px;font:11px/1.35 ui-monospace,Menlo,monospace;color:#f4efe3;background:rgba(20,22,36,.62);border-radius:6px;pointer-events:none;white-space:pre;",document.body.appendChild(x);let d=()=>{let c=p(!1),f=c.tier||{};x.textContent=[`${c.build}  ${f.memory?"phone tier":"desktop tier"}${f.touch?" touch":""}  dpr ${c.dpr}  ${c.canvas[0]}x${c.canvas[1]}`,`gpu  geo ${c.geometryMB} + tex ${c.texturesMB} + targets ${c.targetsMB}${c.heapMB!=null?" + heap "+c.heapMB:""} = ${c.totalMB} MB`,`frame ${c.frame?c.frame.median+" ms (p90 "+c.frame.p90+")":"-"}  programs ${c.programs}${f.applied&&f.applied.length?"  ladder "+JSON.stringify(f.applied):""}`,`load  fetch ${c.load.fetched}  parse ${c.load.parsed}  build ${c.load.visited}  ready ${c.load.ready} ms  meadow ${c.load.meadowReady} ms`,c.lastVisit?`last visit: ${c.lastVisit}`:""].filter(Boolean).join(`
`)};setInterval(d,1e3),setTimeout(d,100)}return{frame(d){d>0&&d<500&&(o.push(d),o.length>240&&o.shift())},ready(){a=!0;try{localStorage.setItem(ws,"ready")}catch{}},snapshot:p}}var w5=.7,ch=.7,fh=1.3,b5=1.5,kc=.25,_5=[2,3],S5=.1,lh=.62,E5=4;function uh({camera:e,grid:t,eye:n=1.8,pad:o=w5}){let a={grid:t,boxes:[],lines:[],trunk:null,eye:n,pad:o,room:1,close:!1,hold:!1};function i(h){let y=h.geometry.attributes.position;h.updateWorldMatrix(!0,!1);let g=new K,v=new Ye().setFromObject(h),w={N:112,x0:v.min.x,z0:v.min.z,cw:(v.max.x-v.min.x)/112,ch:(v.max.z-v.min.z)/112,h:new Float32Array(12544).fill(-1e9)};for(let _=0;_<y.count;_++){g.fromBufferAttribute(y,_).applyMatrix4(h.matrixWorld);let k=Math.min(111,Math.max(0,Math.floor((g.x-w.x0)/w.cw))),m=Math.min(111,Math.max(0,Math.floor((g.z-w.z0)/w.ch)))*112+k;g.y>w.h[m]&&(w.h[m]=g.y)}for(let _=0;_<6;_++){let k=w.h.slice();for(let z=0;z<112;z++)for(let m=0;m<112;m++){let E=z*112+m;if(k[E]>-1e8)continue;let M=-1e9;for(let[T,R]of[[1,0],[-1,0],[0,1],[0,-1]]){let D=m+T,L=z+R;if(D<0||L<0||D>=112||L>=112)continue;let N=k[L*112+D];N>M&&(M=N)}M>-1e8&&(w.h[E]=M)}}for(let _=0;_<12544;_++)w.h[_]<-1e8&&(w.h[_]=0);a.grid=w}function r(h,S){let y=a.grid;if(!y)return 0;let g=(h-y.x0)/y.cw-.5,v=(S-y.z0)/y.ch-.5;if(g<-1||v<-1||g>y.N||v>y.N)return 0;let w=Math.min(y.N-2,Math.max(0,Math.floor(g))),_=Math.min(y.N-2,Math.max(0,Math.floor(v))),k=Math.min(1,Math.max(0,g-w)),z=Math.min(1,Math.max(0,v-_)),m=y.h,E=y.N,M=m[_*E+w]*(1-k)+m[_*E+w+1]*k,T=m[(_+1)*E+w]*(1-k)+m[(_+1)*E+w+1]*k;return M*(1-z)+T*z}let s=new K,p=new K;function x(h,S,y){h.updateWorldMatrix(!0,!1),h.geometry.computeBoundingBox();let g=new K;h.matrixWorld.decompose(new K,new Dt,g);let v=h.geometry.boundingBox.clone();v.min.x-=S/g.x,v.max.x+=S/g.x,v.min.y-=S/g.y,v.max.y+=S/g.y,v.min.z-=S/g.z,v.max.z+=S/g.z,a.boxes.push({mat:h.matrixWorld.clone(),inv:h.matrixWorld.clone().invert(),bb:v,tag:y})}function d(h,S,y=[]){h.updateWorldMatrix(!0,!1);let g=h.geometry.attributes.position,v=new K,w=[],_=0,k=0,z=-1e9;for(let W=0;W<g.count;W+=Math.max(1,Math.floor(g.count/2e3)))v.fromBufferAttribute(g,W).applyMatrix4(h.matrixWorld),w.push([v.x,v.z]),_+=v.x,k+=v.z,z=Math.max(z,v.y);_/=w.length,k/=w.length;let m=0,E=0,M=0;for(let[W,B]of w)m+=(W-_)**2,E+=(W-_)*(B-k),M+=(B-k)**2;let T=.5*Math.atan2(2*E,m-M),R=Math.cos(T),D=Math.sin(T),L=1e9,N=-1e9;for(let[W,B]of w){let C=(W-_)*R+(B-k)*D;L=Math.min(L,C),N=Math.max(N,C)}a.lines.push({ax:_+R*L,az:k+D*L,bx:_+R*N,bz:k+D*N,r:S,top:z+S,gaps:y.map(([W,B])=>(W-_)*R+(B-k)*D-L),long:N-L})}let c={r:0,slope:0,to:0};function f(h,S){let y=1e9;for(let w of h.gaps)Math.abs(w-S)<Math.abs(y)&&(y=w-S);let g=Math.abs(y),v=Math.min(1,Math.max(0,(g-S5)/lh));return c.r=h.r*v*v*(3-2*v),c.slope=h.r*6*v*(1-v)/lh,c.to=g>1e8||g<.02?0:Math.sign(y),c}function l(h,S){let y=h.dot(S);y<0&&h.addScaledVector(S,-y)}function u(h){let S=1e9;for(let g of a.boxes)S=Math.min(S,g.bb.clampPoint(s.copy(h).applyMatrix4(g.inv),s).applyMatrix4(g.mat).distanceTo(h));for(let g of a.lines){let v=g.bx-g.ax,w=g.bz-g.az,_=Math.min(1,Math.max(0,((h.x-g.ax)*v+(h.z-g.az)*w)/(v*v+w*w||1)));S=Math.min(S,Math.hypot(Math.max(0,Math.hypot(h.x-g.ax-_*v,h.z-g.az-_*w)-g.r),Math.max(0,h.y-g.top)))}let y=a.trunk;return y&&(S=Math.min(S,Math.hypot(Math.max(0,Math.hypot(h.x-y.x,h.z-y.z)-y.r),Math.max(0,h.y-y.top)))),S}function b(h,S=!1){let y=e.position;if(!S)for(let k of a.boxes){if(s.copy(y).applyMatrix4(k.inv),!k.bb.containsPoint(s))continue;let z=[s.x-k.bb.min.x,k.bb.max.x-s.x,1/0,k.bb.max.y-s.y,s.z-k.bb.min.z,k.bb.max.z-s.z],m=0;for(let E=1;E<6;E++)z[E]<z[m]&&(m=E);m===0?s.x=k.bb.min.x:m===1?s.x=k.bb.max.x:m===3?s.y=k.bb.max.y:m===4?s.z=k.bb.min.z:s.z=k.bb.max.z,y.copy(s.applyMatrix4(k.mat)),h&&(p.set(m===0?-1:m===1?1:0,m===3?1:0,m===4?-1:m===5?1:0).transformDirection(k.mat),l(h,p))}for(let k of a.lines){if(y.y>k.top)continue;let z=k.bx-k.ax,m=k.bz-k.az,E=z*z+m*m||1,M=Math.min(1,Math.max(0,((y.x-k.ax)*z+(y.z-k.az)*m)/E)),T=y.x-(k.ax+M*z),R=y.z-(k.az+M*m),D=Math.hypot(T,R),L=k.gaps?.length?f(k,M*k.long):(c.r=k.r,c.slope=c.to=0,c);if(D<L.r){let N=L.r/Math.max(D,1e-4);if(y.x=k.ax+M*z+T*N,y.z=k.az+M*m+R*N,h&&D>1e-4){let W=z/k.long*L.to,B=m/k.long*L.to,C=1/Math.hypot(1,L.slope),I=Math.min(0,h.x*T/D+h.z*R/D);l(h,p.set((T/D+W*L.slope)*C,0,(R/D+B*L.slope)*C)),h.x-=W*I*.8,h.z-=B*I*.8}}}let g=a.trunk;if(g&&y.y<g.top){let k=y.x-g.x,z=y.z-g.z,m=Math.hypot(k,z);if(m<g.r){let E=g.r/Math.max(m,1e-4);y.x=g.x+k*E,y.z=g.z+z*E,h&&m>1e-4&&l(h,p.set(k/m,0,z/m))}}if(S)return;let v=u(y);a.close=v<_5[a.close?1:0];let w=a.close?Math.min(e.near,kc):a.was&&!a.hold?b5:e.near;a.was=a.close,w!==e.near&&(e.near=w,e.updateProjectionMatrix());let _=Math.max(0,r(y.x,y.z))+a.eye;y.y<_?(y.y=_,h&&h.y<0&&(h.y=0)):h&&h.y<0&&(h.y=Math.max(h.y,-E5*(y.y-_)))}return{COLLIDE:a,solid:u,groundY:r,registerBox:x,registerLine:d,buildGroundGrid:i,collideCamera:b}}function M5(e,t){e?.addEventListener("animationend",n=>{n.animationName==="tip-fade"&&e.classList.add("gone")}),t?.addEventListener?.("change",()=>{t.matches&&e?.classList.remove("gone")})}var k5=[[0,1],[3,1],[5,1],[7,.8],[9,.6],[11,.4],[13,.2]],z5=[...Array(8)].map((e,t)=>[Math.cos(t*Math.PI/4),Math.sin(t*Math.PI/4)]);function L5(e,t,n){let o=0;for(let[a,i]of k5){if(i<=o)break;for(let[r,s]of z5){let p=Math.min(1,Math.max(0,(e(t+a*r,n+a*s)+.1)/.25));if(o=Math.max(o,i*p*p*(3-2*p)),!a)break}}return o}function T5(){let t=0,n=0,o=!1;return(a,i,r,s)=>{if(a)return o=!0,t=n=0,r;let p=r-i;if(o&&(o=!1,t=p>0&&p<.6?p:0,n=0,t))return r-t;if(!(t>.001))return t=0,r;let x=n+6*t,d=Math.exp(-6*s),c=(t+x*s)*d;return n=(n-6*x*s)*d,t=Math.max(0,Math.min(c,p)),r-t}}function dh({camera:e,controls:t,canvas:n,hud:o,stickEl:a,collideCamera:i,fov0:r,touchFirst:s,onHeroKey:p,groundY:x=null,locked:d=()=>!1}){let c=o,f=0,l={on:!0,vel:new K,yaw:0,pitch:0,roll:0,lookX:0,lookY:0,drag:!1,lastX:0,lastY:0,fov0:r,push:{f:0,r:0}};function u(){let B=new K;e.getWorldDirection(B),l.pitch=Math.asin(io.clamp(B.y,-1,1)),l.yaw=Math.atan2(-B.x,-B.z),l.roll=0,l.vel.set(0,0,0),l.lookX=l.lookY=0}let b={f:0,r:0},h=!1;function S(){document.body.classList.contains("touch")||(document.body.classList.add("touch"),h=!0,c.setAttribute("aria-label","Drag to look around. Use the stick to move."),M5(document.getElementById?.("turn"),globalThis.matchMedia?.("(orientation: landscape)")))}let y=B=>{B.pointerId===l.dragId&&(l.drag=!1,document.body.classList.remove("dragging"))};n.addEventListener("pointerdown",B=>{if(!(d()||!l.on||B.button>1)&&(B.pointerType==="touch"&&S(),!l.drag)){l.drag=!0,l.dragId=B.pointerId,l.lastX=B.clientX,l.lastY=B.clientY,document.body.classList.add("dragging");try{n.setPointerCapture(B.pointerId)}catch{}}}),addEventListener("pointermove",B=>{if(d()||!l.on||!l.drag||B.pointerId!==l.dragId)return;let C=B.pointerType==="touch"?.003:.0016,I=A=>Math.max(-150,Math.min(150,A));l.lookX-=I(B.clientX-l.lastX)*C,l.lookY-=I(B.clientY-l.lastY)*C,l.lastX=B.clientX,l.lastY=B.clientY}),addEventListener("pointerup",y),addEventListener("pointercancel",y),n.addEventListener("lostpointercapture",y),n.addEventListener("contextmenu",B=>{B.preventDefault(),l.drag&&y({pointerId:l.dragId})});let g=a.querySelector(".knob"),v={id:-1,cx:0,cy:0,R:40};function w(B){let C=B.clientX-v.cx,I=B.clientY-v.cy,A=Math.hypot(C,I),H=Math.min(A/v.R,1),F=A>0?C/A:0,P=A>0?I/A:0,G=H<.12?0:(H-.12)/.88;b.r=F*G,b.f=-P*G,g.style.transform=`translate(${(F*H*v.R).toFixed(1)}px, ${(P*H*v.R).toFixed(1)}px)`}function _(B){B&&B.pointerId!==v.id||(v.id=-1,b.f=b.r=0,a.classList.remove("live"),g.style.transform="")}a.addEventListener("pointerdown",B=>{if(d()||v.id>=0)return;S();let C=a.getBoundingClientRect();v.cx=C.left+C.width/2,v.cy=C.top+C.height/2,v.id=B.pointerId,a.classList.add("live");try{a.setPointerCapture(B.pointerId)}catch{}w(B),B.preventDefault()}),a.addEventListener("pointermove",B=>{B.pointerId===v.id&&w(B)}),a.addEventListener("pointerup",_),a.addEventListener("pointercancel",_),a.addEventListener("lostpointercapture",_),s&&S();let k=T5();function z(B){if(d())return;let I=B>0&&Math.abs(l.lookX)+Math.abs(l.lookY)<1e-7&&!W()?1:1-Math.exp(-B*14),A=l.lookX*I,H=l.lookY*I;l.lookX-=A,l.lookY-=H,l.yaw+=A,l.pitch=io.clamp(l.pitch+H,-1.25,1.25);let F=l.yaw,P=l.pitch,G=Math.cos(P);l.push.f=(M.w?1:0)-(M.s?1:0)+b.f,l.push.r=(M.d?1:0)-(M.a?1:0)+b.r;let U=l.ground,$=U&&U.update(e.position,B),ae=!!($&&$.walk),Z=ae?R.set(-Math.sin(F),0,-Math.cos(F)):R.set(-Math.sin(F)*G,Math.sin(P),-Math.cos(F)*G),J=D.set(Math.cos(F),0,-Math.sin(F)),re=L.set(0,0,0);M.w&&re.add(Z),M.s&&re.sub(Z),M.d&&re.add(J),M.a&&re.sub(J),(b.f||b.r)&&re.addScaledVector(Z,b.f).addScaledVector(J,b.r);let te=re.lengthSq()>0,ne=x?Math.max(0,x(e.position.x,e.position.z)):0,ve=x?L5(x,e.position.x,e.position.z)*(1-Math.min(1,Math.max(0,(e.position.y-ne-6)/14))):0,X=$?$.speed:18,Y=X+(Math.min(X,9)-X)*ve;if(te){let ce=re.length();re.multiplyScalar(Y*Math.min(ce,1)/ce)}let ee=te?4:6;if(te&&(f+=B,f>=.65&&c.classList.add("used")),l.vel.lerp(re,1-Math.exp(-B*ee)),!te&&l.vel.lengthSq()<1e-4&&l.vel.set(0,0,0),e.position.addScaledVector(l.vel,B),ae)U.constrain(e.position,l.vel,B);else{e.position.y<1.2&&(e.position.y=1.2,l.vel.y<0&&(l.vel.y=0));let ce=e.position.x-14.5,pe=e.position.z,ge=Math.hypot(ce,pe);ge>300&&(e.position.x=14.5+ce*300/ge,e.position.z=pe*300/ge)}l.roll=0,e.rotation.set(P,F,0,"YXZ");let Q=e.position.y;U?.guiding||i(l.vel,ae),e.position.y=k(ae,Q,e.position.y,B),t.target.copy(e.position).addScaledVector(Z,60)}let m=new Set(["w","a","s","d"]);function E(B){return B instanceof Element&&!!B.closest('input, select, textarea, [contenteditable="true"]')}addEventListener("keydown",B=>{if(d()||B.repeat||B.isComposing||B.metaKey||B.ctrlKey||B.altKey||E(B.target))return;let C=B.key.toLowerCase();if(C==="h"){l.ground?.guiding||p();return}m.has(C)&&(M[C]=!0,c.querySelector(`[data-key="${C}"]`).classList.add("held"),B.preventDefault())}),addEventListener("keyup",B=>{let C=B.key.toLowerCase();m.has(C)&&(M[C]=!1,c.querySelector(`[data-key="${C}"]`).classList.remove("held"))});let M={w:!1,a:!1,s:!1,d:!1};function T(){for(let B in M)M[B]=!1;c.querySelectorAll(".held").forEach(B=>B.classList.remove("held")),l.drag=!1,document.body.classList.remove("dragging"),l.lookX=l.lookY=0,l.vel.set(0,0,0),_()}addEventListener("blur",T),addEventListener("focusin",B=>{E(B.target)&&T()}),addEventListener("visibilitychange",()=>{document.hidden&&T()});let R=new K,D=new K,L=new K;function N(B){if(d()||!(M.w||M.a||M.s||M.d)||(e.getWorldDirection(R),R.y=0,R.lengthSq()<1e-6))return;R.normalize(),D.set(-R.z,0,R.x);let C=Math.max(t.getDistance(),8)*.2*B;L.set(0,0,0),M.w&&L.addScaledVector(R,C),M.s&&L.addScaledVector(R,-C),M.d&&L.addScaledVector(D,C),M.a&&L.addScaledVector(D,-C),e.position.add(L),t.target.add(L);let I=t.target.x-14.5,A=t.target.z,H=Math.hypot(I,A);if(H>260){let F=260/H,P=new K(I*(F-1),0,A*(F-1));t.target.add(P),e.position.add(P)}}function W(){return M.w||M.a||M.s||M.d||!!(b.f||b.r)||l.drag||l.vel.lengthSq()>1e-4||Math.abs(l.lookX)+Math.abs(l.lookY)>1e-4}return{FLY:l,MOVE:b,KEYS:M,syncFromCamera:u,fly:z,walk:N,releaseMovement:T,enableTouch:S,active:W,get touchActive(){return h}}}function mh({renderer:e,q:t,touchFirst:n,dev:o,knobs:a,mirrorTarget:i,onDprChange:r,light:s=!1,hooks:p={}}){let x=n||t.get("tier")==="phone"||s;x&&(a.shadow=2048),o&&t.get("shadow")&&(a.shadow=+t.get("shadow"));let d=L=>Math.min(L,s?1:x?1.5:2),c=d(devicePixelRatio),f=()=>t.get("dpr")?Math.max(.5,Math.min(+t.get("dpr")||c,c)):c,l=f(),u=x?2e6:42e5,b=L=>{let N=innerWidth*innerHeight*L*L;return N>u?L*Math.sqrt(u/N):L},h={on:!t.has("capture")&&t.get("tier")!=="full"&&!t.get("dpr"),readyAt:0,t0:performance.now(),dts:[],span:0,period:1/0,late:0,calm:0,lastDown:0,lastStepUp:0,step:0,applied:[],undo:[],ups:[],ladder:x?[{dpr:1.25},{dpr:1},{kuwHalf:!0},{shadow:1024},{shadowHold:!0}]:[{dpr:1.5},{dpr:1.25},{mirror:256},{shadow:2048},{shadow:1024},{mirrorHalf:!0},{samples:0},{bladeNear:.5},{dpr:1}]},S=1/0;function y(){e.setDrawingBufferSize(innerWidth,innerHeight,b(l)),r()}function g(L){l=L,y()}let v,w=!1;function _(){clearTimeout(v),w=!1,v=setTimeout(()=>{w=innerWidth>0&&innerHeight>0},100)}function k(){return w?(w=!1,y(),!0):!1}function z(){typeof matchMedia=="function"&&matchMedia(`(resolution: ${devicePixelRatio}dppx)`).addEventListener("change",()=>{c=d(devicePixelRatio),l=Math.min(f(),S),_(),z()},{once:!0})}z();function m(L){let N=[];if(L.dpr!==void 0){if(L.dpr>=l)return null;let W=S;S=L.dpr,g(Math.min(l,S)),N.push(()=>{S=W,g(Math.min(f(),S))})}if(L.mirror){let W=i();if(!W)return null;let B=W.width;W.setSize(L.mirror,L.mirror),N.push(()=>W.setSize(B,B))}if(L.shadow){let W=a.shadow;a.shadow=Math.min(a.shadow||4096,L.shadow),N.push(()=>{a.shadow=W})}if(L.mirrorHalf){let W=a.mirrorHalf;a.mirrorHalf=!0,N.push(()=>{a.mirrorHalf=W})}if(L.shadowHold){let W=a.shadowHold;a.shadowHold=!0,N.push(()=>{a.shadowHold=W})}if(L.kuwHalf&&p.kuwHalf){let W=p.kuwHalf(!0);N.push(()=>p.kuwHalf(W))}if(L.samples!==void 0&&p.samples){let W=p.samples(L.samples);N.push(()=>p.samples(W))}if(L.bladeNear!==void 0&&p.bladeNear){let W=p.bladeNear(L.bladeNear);N.push(()=>p.bladeNear(W))}return h.applied.push(L),console.info("tier: "+JSON.stringify(L)+" (late frames)"),()=>{for(let W of N)W();h.applied.splice(h.applied.lastIndexOf(L),1),console.info("tier: back from "+JSON.stringify(L))}}let E=2e3,M=1e4;function T(L){return L.sort((N,W)=>N-W),L[Math.floor(L.length*.1)]}if(h.on&&typeof requestAnimationFrame=="function"){let L=[],N=0,W=performance.now(),B=C=>{let I=C-W;W=C,I>0&&I<200&&(L.push(I),N+=I),N>=E&&L.length>=30&&(h.period=Math.min(h.period,T(L)),L.length=0,N=0),!h.readyAt&&performance.now()-h.t0<6e4&&requestAnimationFrame(B)};requestAnimationFrame(C=>{W=C,requestAnimationFrame(B)})}function R(L,N,W=20){if(L>=200||(h.dts.push(L),h.span+=L,h.span<E||h.dts.length<30))return;let B=h.dts;h.dts=[],h.span=0,h.period=Math.min(h.period,T(B));let C=Math.max(1.5*h.period,W),I=0;for(let H of B)H>C&&I++;if(h.late=I/B.length,h.late>.2){if(h.calm=0,N-h.lastDown<4e3&&h.lastStepUp<h.lastDown)return;for(;h.step<h.ladder.length;){let H=h.step++,F=m(h.ladder[H]);if(F){h.undo.push({i:H,undo:F}),h.lastDown=N;break}}return}h.calm=h.late<.02?h.calm+E:0;let A=h.undo[h.undo.length-1];h.calm<M||!A||(h.ups[A.i]||0)>=2||(h.undo.pop(),A.undo(),h.step=A.i,h.ups[A.i]=(h.ups[A.i]||0)+1,h.calm=0,h.lastStepUp=N)}return{memory:x,light:s,TIER:h,get dpr(){return l},fitDpr:b,applyDpr:g,tierApply:m,tierStep:R,wholeLadder:()=>{for(let L of h.ladder)m(L);h.step=h.ladder.length},requestResize:_,resizeForFrame:k,get resizePending(){return w}}}function zc(e,t){let n=e.capabilities.getMaxAnisotropy();e.capabilities.getMaxAnisotropy=()=>Math.min(t,n)}function ph(e){let n=new Uint8Array(131072),o=30263;function a(c,f){let l=new Float32Array(c*f);for(let u=0;u<l.length;u++)o=Math.imul(o,1664525)+1013904223>>>0,l[u]=o/4294967296-.5;return(u,b)=>{let h=u*c/256,S=b*f/256,y=Math.floor(h),g=Math.floor(S),v=h-y,w=S-g,_=k=>l[k*c+y]*(1-v)+l[k*c+(y+1)%c]*v;return _(g)*(1-w)+_((g+1)%f)*w}}let i=a(256,256),r=a(108,132),s=a(36,95),p=a(21,18),x=c=>Math.min(255,Math.max(0,Math.round(127.5+255*c)));for(let c=0;c<256;c++)for(let f=0;f<256;f++){let l=2*(c*256+f),u=s(f,c);n[l]=x(.54*i(f,c)+.67*r(f,c)+.38*u),n[l+1]=x(1.08*p(f,c)+.46*u)}let d=new e.DataTexture(n,256,256,e.RGFormat);return d.wrapS=d.wrapT=e.RepeatWrapping,d.minFilter=d.magFilter=e.LinearFilter,d.needsUpdate=!0,d}var Lc=8,Tc=12,R5=2;function A5(e,t,n=0,o=0,a=t){return e?Math.min(t,Math.ceil(t*(1-e/Tc))+1+Math.ceil((n*1.3+o/4)*a)):t}var Rc=(e,t=0)=>e+R5+2+t;function hh(e,t){let n=!!e.createQuery,o=e.ANY_SAMPLES_PASSED,a=new vt({name:"skyline",depthTest:!1,depthWrite:!1,colorWrite:!1,uniforms:t,vertexShader:"void main(){ gl_Position = vec4(position.xy, 0.0, 1.0); }",fragmentShader:`precision highp float; uniform sampler2D tDepth; uniform float uNear, uFar;
      void main(){ float dz = texelFetch(tDepth, ivec2(gl_FragCoord.xy), 0).r; if (uNear*uFar/(uFar-dz*(uFar-uNear)) >= 2100.) discard; gl_FragColor = vec4(1.0); }`}),i=new go,r=[],s=new Te,p=new Te,x=new K,d=new K,c=new Dt,f=new Dt,l=new K,u=0,b=0,h=!1,S=!1,y=new Te,g=new Te;for(let v=0;n&&v<Lc;v++){let w=new We(new xo(2,2/Tc).translate(0,1-(2*v+1)/Tc,0),a);w.frustumCulled=!1,w.renderOrder=v,w.onBeforeRender=()=>{e.beginQuery(o,r[v]||=e.createQuery())},w.onAfterRender=()=>e.endQuery(o),i.add(w)}return{scene:i,get clear(){return u},line(v,w){if(!n)return w;if(h&&e.getQueryParameter(r[Lc-1],e.QUERY_RESULT_AVAILABLE)){for(h=!1,u=0;!S&&u<Lc&&!e.getQueryParameter(r[u],e.QUERY_RESULT);)u++;s.copy(y),p.copy(g),b=u?4:20}if(!u)return w;s.decompose(x,c,l),v.matrixWorld.decompose(d,f,l);let _=c.angleTo(f),k=x.distanceTo(d),z=.5*w*Math.abs(v.projectionMatrix.elements[5]);return _>.2||k>2||!p.equals(v.projectionMatrix)?(u=0,S=h,b=Math.min(b,4),w):A5(u,w,_,k,z)},ask(v){return!n||h||e.isContextLost()||b-- >0?!1:(h=!0,S=!1,y.copy(v.matrixWorld),g.copy(v.projectionMatrix),!0)}}}function vh({renderer:e,samples:t,halfKuwahara:n=!1,lean:o=!1}){let a=new Ko(2,2,{minFilter:$t,magFilter:$t,colorSpace:ho,samples:t});a.depthTexture=new ri(2,2),a.depthTexture.type=R0;let i=new go,r=new I0(-1,1,1,-1,0,1),s=new vt({defines:{FAST:1,CEL:0},uniforms:{tPaper:{value:ph(Ae)},tDiffuse:{value:a.texture},tDepth:{value:a.depthTexture},tBox:{value:null},uRes:{value:new Se(2,2)},uRadius:{value:4},uGrain:{value:.04},uMix:{value:.12},uEdge:{value:.35},uSat:{value:1.1},uCel:{value:0},uSepia:{value:.1},uTime:{value:0},uNear:{value:.5},uFar:{value:6e3}},vertexShader:`varying vec2 vUv;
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
      }`});i.add(new We(new xo(2,2),s));let p=new vt({defines:{FAST:0,CEL:0},uniforms:s.uniforms,vertexShader:s.vertexShader,fragmentShader:s.fragmentShader}),x=new go;x.add(new We(new xo(2,2),p));let d=hh(e.getContext(),{tDepth:s.uniforms.tDepth,uNear:s.uniforms.uNear,uFar:s.uniforms.uFar}),c=0;function f(P,G,U){let $=e.autoClear;P.scissorTest=!1,e.setRenderTarget(P),e.clear(),P.scissor.set(0,0,P.width,Math.min(U,P.height)),P.scissorTest=!0,e.setRenderTarget(P),e.autoClear=!1,e.render(G,r),e.autoClear=$,P.scissorTest=!1}let l=n,u=o,b,h,S=()=>u&&!l;function y(){let P=l?$t:po,G={type:Ho,minFilter:P,magFilter:P,depthBuffer:!1,generateMipmaps:!1};if(b?.dispose(),h?.dispose(),S()){let U={type:Bo,colorSpace:ho,depthBuffer:!1,generateMipmaps:!1},$=ae=>new Ko(2,2,{...U,minFilter:ae,magFilter:ae});b=$($t),h=$(po)}else b=new Ko(2,2,{...G,minFilter:po,magFilter:po}),h=new Ko(2,2,G);for(let U of[s,g,v])!!U.defines.LEAN!==S()&&(S()?U.defines.LEAN=1:delete U.defines.LEAN,U.needsUpdate=!0)}let g=new vt({glslVersion:ar,defines:{LEAN_VAR:"1.20"},uniforms:{tA:{value:null},uStep:{value:new Se}},vertexShader:`varying vec2 vUv;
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
      }`}),v=new vt({glslVersion:ar,defines:{LEAN_VAR:"1.20"},uniforms:{tA:{value:null},uStep:{value:new Se}},vertexShader:g.vertexShader,fragmentShader:`precision highp float;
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
      }`});y();let w=new go,_=new go;w.add(new We(new xo(2,2),g)),_.add(new We(new xo(2,2),v));let k=(()=>{let P=e.getContext();return!!(P.getExtension("EXT_color_buffer_float")||P.getExtension("EXT_color_buffer_half_float"))})();k||console.warn("post: no float colour buffers - Kuwahara keeps the 100-tap loop");function z(){let P=e.getPixelRatio(),G=Math.floor(innerWidth*P),U=Math.floor(innerHeight*P);a.setSize(G,U);let $=l?.5:1;b.setSize(Math.ceil(G*$),Math.ceil(U*$)),h.setSize(b.width,b.height),s.uniforms.tDepth.value=a.depthTexture,s.uniforms.uRes.value.set(G,U)}z();let m=null,E=P=>{m=P},M=null,T=P=>{M=P},R=[],D=P=>{R.push(P)};function L(P,G,U){N(P,G,U),M?.(a,G);for(let $ of R)$(a,G)}function N(P,G,U){s.uniforms.uNear.value=G.near,s.uniforms.uFar.value=G.far,e.setRenderTarget(a),e.render(P,G);let $=m?m(a,G):a.texture;s.uniforms.tDiffuse.value=$;let ae=k&&!U.kuwLoop&&s.uniforms.uRadius.value===4&&s.uniforms.uMix.value>.001,Z=s.uniforms.uCel.value>.001?1:0,J=ae&&!l&&!Z&&U.skyline!==!1,re=J?d.line(G,a.height):a.height,te=c===2?re:a.height,ne=te<a.height;if(L.line=te/a.height,ae){let Q=g.uniforms;Q.tA.value=$,Q.uStep.value.set(1/a.width,0),ne?f(b,w,Rc(te,3)):(e.setRenderTarget(b),e.render(w,r)),v.uniforms.tA.value=b.texture,v.uniforms.uStep.value.set(0,1/b.height),ne?f(h,_,Rc(te)):(e.setRenderTarget(h),e.render(_,r)),s.uniforms.tBox.value=h.texture}let ve=s.defines;(ve.FAST!==+ae||ve.CEL!==Z)&&(ve.FAST=+ae,ve.CEL=Z,s.needsUpdate=!0),e.setRenderTarget(null),re<a.height&&!c&&(c=1,e.compileAsync(x,r).then(()=>{c=2},()=>{}));let X=J&&d.ask(G);if(!ne&&!X)return e.render(i,r);let Y=e.autoClear,ee=e.getPixelRatio();e.clear(),e.autoClear=!1,X&&e.render(d.scene,r),ne&&(e.setScissorTest(!0),e.setScissor(0,0,a.width,(te+.5)/ee)),e.render(i,r),ne&&(e.setScissor(0,(te+.5)/ee,a.width,a.height),e.render(x,r),e.setScissorTest(!1)),e.autoClear=Y}async function W(P,G,U=null,$=[]){let ae=e.getRenderTarget(),Z=P.fog;try{e.setRenderTarget(a);let J=U?e.compileAsync(B(U),G,P):e.compileAsync(P,G),re=null;try{P.fog=null,re=$.length&&e.compileAsync(B($),G,P)}finally{P.fog=Z}let te=k&&Promise.all([w,_].map(ve=>e.compileAsync(ve,r)));e.setRenderTarget(null),s.defines.FAST=+k;let ne=e.compileAsync(i,r);await Promise.all([J,re,te,ne])}finally{e.setRenderTarget(ae)}}let B=P=>({traverse:G=>P.forEach(G),traverseVisible(){}});function C(P,G,U){let $=e.getRenderTarget();try{e.setRenderTarget(a),e.compile(B([P]),U,G)}finally{e.setRenderTarget($)}}function I(P){a.samples!==P&&(a.samples=P,a.dispose())}function A(P){l!==!!P&&(l=!!P,y(),z())}function H(P){u!==!!P&&(u=!!P,y(),z())}return{material:s,skyline:d,resize:z,render:L,setDay:E,setOver:T,addOver:D,prepare:W,prepareOne:C,targets:()=>[{name:"painterly "+a.samples+"x",w:a.width,h:a.height,bpp:8*(a.samples+1)},{name:"kuwahara",w:b.width,h:b.height,bpp:S()?8:16}],setSamples:I,setKuwaharaHalf:A,setLean:H,get kuwaharaHalf(){return l},get samples(){return a.samples},get target(){return a}}}function bs(e,t,n){let o=Math.max(0,Math.min(1,(n-e)/(t-e)));return o*o*(3-2*o)}function xh(e,t){let n=e?.uniforms?.uGroundBox?.value;if(!n)return 0;let o=Math.max(n.x-t.x,0,t.x-n.x-n.z),a=Math.max(n.y-t.z,0,t.z-n.y-n.w),i=Math.hypot(o,a);return i<=8?1:1-bs(8,32,i)*(1-bs(.06,.16,(t.y-.02)/i))}function gh(e,t,n,o){let a=e?.tex?.image,i=e?.uniforms?.uGroundBox?.value;if(!a?.data||!i||t.y>10||t.y<.5)return n;let{width:r,height:s,data:p}=a,x=(t.x-i.x)*r/i.z-1,d=(t.z-i.y)*s/i.w-1;if(!(x>=-.5&&d>=-.5&&x<r-1&&d<s-1))return n;let c=Math.max(0,x),f=Math.max(0,d),l=Math.floor(c),u=Math.floor(f),b=c-l,h=f-u,S=4*(l+u*r)+3,y=S+4*r,g=p[S]+(p[S+4]-p[S])*b,v=p[y]+(p[y+4]-p[y])*b,w=8-(g+(v-g)*h)*(16/255),_=bs(2.9,6.3,w)*(1-bs(5.5,10,t.y));return n+(Math.min(o?.085:.13,n)-n)*_}var Pr=class e extends We{constructor(t,n={}){super(t),this.isReflector=!0,this.type="Reflector",this.camera=new ai;let o=this,a=n.color!==void 0?new jt(n.color):new jt(8355711),i=n.textureWidth||512,r=n.textureHeight||512,s=n.clipBias||0,p=n.shader||e.ReflectorShader,x=n.multisample!==void 0?n.multisample:4,d=new C0,c=new K,f=new K,l=new K,u=new Te,b=new K(0,0,-1),h=new Ze,S=new K,y=new K,g=new Ze,v=new Te,w=new Te,_=this.camera,k=new Ko(i,r,{samples:x,type:Ho}),z=new Te;this.projectionInverse=z,n.soft&&(k.texture.generateMipmaps=!0,k.texture.minFilter=ha,k.depthTexture=new ri(i,r));let m=new vt({name:p.name!==void 0?p.name:"unspecified",uniforms:P0.clone(p.uniforms),fragmentShader:p.fragmentShader,vertexShader:p.vertexShader});m.uniforms.tDiffuse.value=k.texture,m.uniforms.color.value=a,m.uniforms.textureMatrix.value=v,this.material=m,this.onBeforeRender=function(E,M,T){if(o.holdAll&&!o.holdDirection||(f.setFromMatrixPosition(o.matrixWorld),l.setFromMatrixPosition(T.matrixWorld),u.extractRotation(o.matrixWorld),c.set(0,0,1),c.applyMatrix4(u),S.subVectors(f,l),S.dot(c)>0))return;if(S.reflect(c).negate(),S.add(f),u.extractRotation(T.matrixWorld),b.set(0,0,-1),b.applyMatrix4(u),b.add(l),y.subVectors(f,b),y.reflect(c).negate(),y.add(f),_.position.copy(S),o.holdAll){_.updateMatrixWorld(),v.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),v.multiply(w),v.multiply(_.matrixWorldInverse),v.multiply(o.matrixWorld);return}if(_.up.set(0,1,0),_.up.applyMatrix4(u),_.up.reflect(c),_.lookAt(y),_.far=T.far,_.updateMatrixWorld(),_.projectionMatrix.copy(T.projectionMatrix),_.projectionMatrix.elements[8]*=-1,o.margin>1){let B=_.projectionMatrix.elements,C=o.margin;B[0]/=C,B[5]/=C,B[8]/=C,B[9]/=C}{let B=_.projectionMatrix.elements,C=B[14]/(B[10]-1),I=6e4;B[10]=-(I+C)/(I-C),B[14]=-2*I*C/(I-C)}w.copy(_.projectionMatrix),v.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),v.multiply(_.projectionMatrix),v.multiply(_.matrixWorldInverse),v.multiply(o.matrixWorld),d.setFromNormalAndCoplanarPoint(c,f),d.applyMatrix4(_.matrixWorldInverse),h.set(d.normal.x,d.normal.y,d.normal.z,d.constant);let R=_.projectionMatrix;if(g.x=(Math.sign(h.x)+R.elements[8])/R.elements[0],g.y=(Math.sign(h.y)+R.elements[9])/R.elements[5],g.z=-1,g.w=(1+R.elements[10])/R.elements[14],h.multiplyScalar(2/h.dot(g)),R.elements[2]=h.x,R.elements[6]=h.y,R.elements[10]=h.z+1-s,R.elements[14]=h.w,o.holdTexture)return;z.copy(R).invert(),o.visible=!1;let D=E.getRenderTarget(),L=E.xr.enabled,N=E.shadowMap.autoUpdate;E.xr.enabled=!1,E.shadowMap.autoUpdate=!1,E.setRenderTarget(k),E.state.buffers.depth.setMask(!0),E.autoClear===!1&&E.clear(),E.render(M,_),E.xr.enabled=L,E.shadowMap.autoUpdate=N,E.setRenderTarget(D);let W=T.viewport;W!==void 0&&E.state.viewport(W),o.visible=!0},this.getRenderTarget=function(){return k},this.dispose=function(){k.dispose(),o.material.dispose()}}};Pr.ReflectorShader={name:"ReflectorShader",uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null}},vertexShader:`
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

		}`};function yh(e){let t=null,n=!1,o=!1,a=!1,i=0,r=e.ANY_SAMPLES_PASSED_CONSERVATIVE;return{update(s){return s||(o=a=!1,i=0),t&&!n&&e.getQueryParameter(t,e.QUERY_RESULT_AVAILABLE)&&(a=o&&!e.getQueryParameter(t,e.QUERY_RESULT),e.deleteQuery(t),t=null),a},begin(s){t||s<i||!e.createQuery||e.isContextLost()||(t=e.createQuery(),t&&(o=n=!0,e.beginQuery(r,t),i=s+(a?75:240)))},end(){n&&(e.endQuery(r),n=!1)}}}function wh(e,t,n,o,a=!1){return e&&n>=0&&n<(t?330:a?125:o?63:32)}function bh({renderer:e,camera:t,scene:n,memoryTier:o,time:a,shadow:i,boatWaterline:r,sun:s,dev:p=[],ground:x=null,seen:d=null,mirror:{MIRROR:c,MIRROR_KEEP:f,LOD:l,knobs:u,applyBladeLod:b,skip:h=[],leaf:S=null,holdFrame:y=null,lods:g=null}}){let v=new Pr(new K0(2620,72),{clipBias:0,textureWidth:512,textureHeight:512,color:16777215,soft:!0,multisample:o&&!(typeof location<"u"&&/[?&]mmsaa=4/.test(location.search))?0:4});v.margin=o?1.12:1;{let W=e.getContext();!W.getExtension("EXT_color_buffer_float")&&!W.getExtension("EXT_color_buffer_half_float")&&(v.getRenderTarget().texture.type=Bo)}v.rotation.x=-Math.PI/2,v.position.set(14.5,.02,0);let w=v.material;w.uniforms.uSwell={value:new Ze};let _=v.userData.swell=N1(w.uniforms.uSwell.value);w.uniforms.uTime=a,w.uniforms.uAway={value:0},w.uniforms.uClean={value:1},Object.assign(w.uniforms,{uShMatrix:i.matrix,uShMap:i.map,uShNear:i.near,uShSize:i.size,uShOn:i.on,uShLite:i.lite}),w.uniforms.uBoatPointCount={value:0},w.uniforms.uBoatPlanes={value:Array.from({length:32},()=>new K)},w.uniforms.uBoatCenter={value:new Se},r.then(W=>{D5(W).forEach((B,C)=>w.uniforms.uBoatPlanes.value[C].set(...B)),w.uniforms.uBoatCenter.value.set(...W.center),w.uniforms.uBoatPointCount.value=W.polygon.length}).catch(W=>console.error(W));let k=v.getRenderTarget();v.userData.mirror={width:512,setSize(W){this.width=W,this.shape()},shape(){let W=o?Math.sqrt(io.clamp(t.aspect,.4,2.5)):1,B=4*Math.round(this.width*W/4),C=4*Math.round(this.width/W/4);(B!==k.width||C!==k.height)&&k.setSize(B,C)}};let z=yh(e.getContext()),m=-1/0;Object.assign(w.uniforms,{tMirrorDepth:{value:k.depthTexture},uMirrorProjInv:{value:v.projectionInverse},uMirrorRad:{value:new Se(1,1)},uMirrorSize:{value:new Se(k.width,k.height)},uSoft:{value:new Se(.008,1)}}),w.uniforms.uSun=s,w.uniforms.uGlitter={value:new Ze(.1,1.05,.14,.78)},Object.assign(w.uniforms,{uBoatAxis:$e.axis,uBoatHeave:$e.heave,uBoatRoll:$e.roll,uBoatPitch:$e.pitch}),w.uniforms.uCamF={value:new Se(0,-1)},w.uniforms.uVfov={value:io.degToRad(t.fov)},w.uniforms.uCamPitch={value:0},x&&Object.assign(w.uniforms,x.uniforms,{uBedTile:ya.bed}),o&&(w.defines=Object.assign(w.defines||{},{CHEAP_WATER:""}));for(let W of p)w.defines=Object.assign(w.defines||{},{["WDEV_"+W.toUpperCase()]:""});v.updateMatrixWorld(!0),w.uniforms.uSeaWorldInverse={value:v.matrixWorld.clone().invert()},w.polygonOffset=!1,x&&(w.blending=M0,w.blendSrcAlpha=k0,w.blendDstAlpha=z0),w.vertexShader=`
    uniform mat4 uShMatrix; varying vec4 vShCoord;
    varying vec4 vWaterShadow;
    ${x?"uniform vec4 uGroundBox; uniform vec2 uShSize;":""}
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
      ${x?`



      vec2 halfGrid=.5*uGroundBox.zw, mid=uGroundBox.xy+halfGrid;
      vec2 centre=(uShMatrix*vec4(mid.x,15.,mid.y,1.)).xy;
      vec2 radius=abs(uShMatrix[0].xy)*halfGrid.x+abs(uShMatrix[2].xy)*halfGrid.y+abs(uShMatrix[1].xy)*17.;
      radius+=vec2(1.52/${(2*Yt.half).toFixed(1)})+1.1/max(vec2(1.),uShSize);
      vWaterShadow=vec4(max(vec2(0.),centre-radius),min(vec2(1.),centre+radius));`:"vWaterShadow=vec4(0.,0.,1.,1.);"}
      gl_Position = projectionMatrix * viewMatrix * wp;
    }`,w.fragmentShader=`
    ${It}
    ${x?`#define WATER_GROUND
`+Zo+wf:""}
    ${yu}
    ${Nf}
    uniform sampler2D tDiffuse;
    uniform sampler2D tMirrorDepth;
    uniform mat4 uShMatrix;
    ${Mr}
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
    ${P1}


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
          const float BOX = ${(2*Yt.half).toFixed(1)};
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
    }`;{let W=v.onBeforeRender,B=new Pt,C=new Te,I=[],A=v.userData.mirrored={seen:!0};v.drawMirror=function(...F){if(u.noMirror)return;let P=u.mirrorHoldMode!=="texture";v.holdAll=M&&P,v.holdDirection=u.mirrorHoldMode==="direction",v.holdTexture=M&&!P,M||v.userData.mirror.shape();let G=()=>{W.apply(this,F);let Z=v.camera.projectionMatrix.elements;w.uniforms.uMirrorRad.value.set(Z[0]/2,Z[5]/2),w.uniforms.uMirrorSize.value.set(k.width,k.height)};if(M){(!v.holdAll||v.holdDirection)&&G();return}T.copy(t.matrixWorld),R.copy(t.projectionMatrix),m=performance.now(),g&&g.mirror(),c.value=1;let U=i.lite.value;U&&u.mirrorPlain!==!1&&(i.lite.value=2);let $=f.value;u.mirrorKeep===void 0&&(f.value=gh(x,t.position,$,o));let ae=u.mirrorKeep===void 0?xh(x,t.position):0;b(t,f.value,l.value>=.5,u.lodRangeOff,!0,ae),S&&S.mirror();for(let Z of h)I.push(Z.visible),Z.visible=!1;try{G()}finally{c.value=0,i.lite.value=U,f.value=$;for(let Z=h.length-1;Z>=0;Z--)h[Z].visible=I.pop();S&&S.main(),g&&g.main(),b(t,1,l.value>=.5,u.lodRangeOff)}};let H=n.onAfterShadows;n.onAfterShadows=function(F,P,G){H&&H.apply(this,arguments),!(G!==t||!v.visible)&&(C.multiplyMatrices(G.projectionMatrix,G.matrixWorldInverse),B.setFromProjectionMatrix(C),(!v.frustumCulled||B.intersectsObject(v))&&(!d||(A.seen=d(G)))&&v.drawMirror(F,P,G))},v.onBeforeRender=function(F,P,G){G===t&&z.begin(performance.now())},v.onAfterRender=function(F,P,G){G===t&&z.end()}}v.renderOrder=1,n.add(v);let E=new K,M=!1,T=new Te,R=new Te,D=()=>u.mirrorHold!==void 0&&u.mirrorHold!==null?!!u.mirrorHold:(u.mirrorHalf!==void 0?u.mirrorHalf:o)&&!u.mirrorEveryFrame&&!!(y?y():(L++&1)===1),L=0;function N(W,B,C=!1,I=null){let A=I?Math.hypot(W.position.x-I.x,W.position.z-I.z):1/0,H=C?0:io.smoothstep(A,3.2,6.4);B.value=v.position.y=.02+H*(Hf(w.uniforms.uTime.value)-.02)+_.tick(w.uniforms.uTime.value),v.updateMatrixWorld(),w.uniforms.uSeaWorldInverse.value.copy(v.matrixWorld).invert(),W.updateWorldMatrix(!0,!1);let F=T.equals(W.matrixWorld)&&R.equals(W.projectionMatrix),P=z.update(F),G=performance.now()-m;u.mirrorHold!=null||u.mirrorEveryFrame||u.mirrorHalf===!1?M=D()&&(u.mirrorHold!=null||F):M=wh(F,P,G,o,D()),!(M&&u.mirrorHoldMode!=="texture")&&(W.getWorldDirection(E),v.material.uniforms.uCamPitch.value=Math.min(Math.max(-E.y,0),1),v.material.uniforms.uVfov.value=io.degToRad(W.fov),E.y=0,E.lengthSq()>1e-6&&(E.normalize(),v.material.uniforms.uCamF.value.set(E.x,E.z)))}return{mesh:v,updateCamera:N,swell:_}}function D5({polygon:e,center:t}){return e.map(([n,o],a)=>{let[i,r]=e[(a+1)%e.length],s=Math.hypot(i-n,r-o);if(!s)return[0,0,1];let p=(r-o)/s,x=(n-i)/s;return[p,x,p*(n-t[0])+x*(o-t[1])]})}var _s=.008333333333333333,Ac=e=>{let t=Math.sin(e*127.1+37.7)*43758.5453;return t-Math.floor(t)};function _h(e,t,n,o){return{d:[0,0],v:[0,0],a:[0,0],w:2*Math.PI*e,damping:t,drag:n,stiffening:o}}function Eh(){return{remainder:0,trunk:_h(.29,.38,.45,1.8),branches:Array.from({length:6},(e,t)=>_h(.38*(.53+.3*Ac(t)),.6+.12*Ac(t+9),.1444*(.95+.35*Ac(t+3)),2.2))}}function Sh(e,t,n,o){let a=Math.hypot(...t),i=e.drag*a/(1+a*a/36),r=e.w*e.w*(1+e.stiffening*(e.d[0]**2+e.d[1]**2));for(let s=0;s<2;s++)e.a[s]=i*t[s]-r*e.d[s]-2*e.damping*e.w*e.v[s]-.24*(n?.[s]||0),e.v[s]+=e.a[s]*o,e.d[s]+=e.v[s]*o}function Mh(e,t,n,o){if(!(!Number.isFinite(t)||t<=0))for(e.remainder+=Math.min(t,.1);e.remainder+1e-10>=_s;)Sh(e.trunk,n,null,_s),e.branches.forEach((a,i)=>Sh(a,o[i],e.trunk.a,_s)),e.remainder-=_s}var Or={centers:[[28.627,9.169,-3.422],[29.807,11.739,-3.172],[30.407,10.414,-3.072],[32.167,10.289,-3.572],[31.942,8.319,-2.247],[33.517,13.904,-2.997]],radii:[[2.328,1.654,2.207],[2.25,1.576,1.722],[1.911,1.843,3.371],[1.484,2.013,2.255],[2.527,1.159,1.746],[2.047,2.124,1.406]],right:[1,0,0],depth:[0,0,1]};function kh({wind:e,collide:t}){let n={base:3,height:17,cx:24,cz:3,tmp:new Se,bbox:null,dynamics:Eh(),uTrunk:{value:new Se},uBranch:{value:Array.from({length:6},()=>new Se)},uBase:{value:3},uHeight:{value:17},uFlutter:{value:0},uCentre:{value:new Se},uWidth:{value:12},init(r){this.bbox?this.bbox.union(r):this.bbox=r.clone(),r=this.bbox,this.base=r.min.y,this.height=r.max.y-r.min.y,this.cx=(r.min.x+r.max.x)/2,this.cz=(r.min.z+r.max.z)/2,this.uBase.value=this.base,this.uHeight.value=this.height,this.uCentre.value.set(this.cx,this.cz),this.uWidth.value=Math.max(r.max.x-r.min.x,r.max.z-r.min.z),t.trunk&&(t.trunk.top=this.base+.55*this.height)},step(r){let s=e();s.at(this.cx,this.base+this.height*.78,this.cz,this.tmp);let p=this.tmp.toArray();this.uFlutter.value=this.tmp.length();let x=Array.from({length:6},(d,c)=>{let f=c*2.39996323;return s.at(this.cx+Math.cos(f)*this.uWidth.value*.3,this.base+this.height*(.42+c*.095),this.cz+Math.sin(f)*this.uWidth.value*.3,this.tmp),this.tmp.toArray()});Mh(this.dynamics,r,p,x),this.uTrunk.value.fromArray(this.dynamics.trunk.d),this.uBranch.value.forEach((d,c)=>d.fromArray(this.dynamics.branches[c].d))}},o={centers:{value:Or.centers.map(r=>new K(r[0],r[1],r[2]))},radii:{value:Or.radii.map(r=>new K(...r))},right:{value:new K(...Or.right)},depth:{value:new K(...Or.depth)}};return{Tree:n,TREE_VOLUME:o,BARK_DECL:`attribute float _girth; attribute vec3 _grain; varying float vGirth;
#define WOOD_REST (_girth > 0. ? _grain : position)
`,BARK_GIRTH:`
 vGirth = _girth > 0. ? _girth : 1.;
`}}function zh({scene:e,oilSun:t,plasterLive:n,visibleSunOn:o,shadow:a,knobs:i}){let r=new qn,s={base:new K(-.84,-.242,-.485).normalize(),light:null,t:.5};{let f=new Z0("#ffedd2",.55);f.castShadow=!0,f.shadow.mapSize.set(4096,4096);let l=f.shadow.camera;l.left=-Yt.half,l.right=Yt.half,l.top=Yt.half,l.bottom=-Yt.half,l.near=Yt.near,l.far=Yt.far,f.shadow.bias=-8e-5,f.shadow.normalBias=.055;let u=new va;u.position.set(8,2,0),r.add(u),f.target=u,r.add(f),r.add(new Y0("#f4f2e8","#aeb492",.45)),s.light=f,p(.5)}function p(f){s.t=f;let l=(f-.5)*Math.PI*.85,u=s.base.clone().applyAxisAngle(new K(0,1,0),l);t.value.copy(u).negate(),s.light.position.copy(u.multiplyScalar(-420)).add(s.light.target.position)}function x(f){n.value=f?1:0,o.value=f?1:0,f?e.add(r):e.remove(r)}function d(){if(!s.light)return;let f=i.shadow||4096;if(f!==s.light.shadow.mapSize.x){s.light.shadow.mapSize.set(f,f),s.light.shadow.map&&(s.light.shadow.map.dispose(),s.light.shadow.map=null);let l=4096/f;s.light.shadow.bias=-8e-5*l,s.light.shadow.normalBias=.055*l}}function c(){s.light&&(s.light.shadow.map&&(a.map.value=s.light.shadow.map.texture,a.matrix.value.copy(s.light.shadow.matrix),a.size.value.copy(s.light.shadow.mapSize)),a.on.value=r.parent===e&&s.light.shadow.map?a.strength??1:0)}return{SUN:s,sunRig:r,placeSun:p,setLiveLight:x,updateShadowMapSize:d,updateShadowUniforms:c}}var H5=18/36;function Ss(e){return 2*Math.atan(H5/Math.min(Math.max(e,1),2.4))*180/Math.PI}console.assert(Math.abs(Ss(2.4)-23.5366)<.001,"heroFov(2.4) must be the hero lens, 36 mm on 36 mm at 2.4:1");var Lh=-.135;function W5(e){let t=Math.min(Math.max((e-2.4)/1.1555555555555554,0),1),n=Math.min(Math.max((e-1)/.6,0),1);return(Lh+t*(-.2068-Lh))*n}var N5=.122;function Th({canvas:e}){let t=new ai(Ss(innerWidth/innerHeight),innerWidth/innerHeight,1.5,6e3),n={shift:N5,hold:1};function o(){t.setViewOffset(innerWidth,innerHeight,W5(innerWidth/innerHeight)*innerWidth*n.hold,-n.shift*innerHeight*n.hold,innerWidth,innerHeight)}o();let a=new K(3,4.45,120),i=new K(8,4.45,0);t.position.copy(a);let r=null,s=null,p={target:i.clone(),update(){r?.update()},getDistance:()=>t.position.distanceTo(p.target)};e.style.touchAction="none";let x=()=>s||=import("./OrbitControls-LCSJER3Z.js").then(({OrbitControls:y})=>{let g=new y(t,e);g.target=p.target,g.enableDamping=!0,g.dampingFactor=.06,g.minDistance=6,g.maxDistance=320,g.maxPolarAngle=Math.PI*.495,g.enabled=!d.on,r=g}),d=null,c=()=>{};function f(y){d=y.FLY,c=()=>y.syncFromCamera()}function l(y,g,v,w,_,k){return t.position.set(y,g,v),t.lookAt(w,_,k),c(),{eye:t.position.toArray(),yaw:d.yaw,pitch:d.pitch}}function u(y){if(d.on=y==="fly",d.on)p.update(),c(),r&&(r.enabled=!1);else{let v=new K;t.getWorldDirection(v),p.target.copy(t.position).addScaledVector(v,60),t.rotation.z=0,t.fov=d.fov0,o(),r?(r.enabled=!0,r.update()):x().catch(w=>{s=null,console.error("the orbit camera did not load",w)})}let g=document.getElementById("c-cam");g&&g.value!==y&&(g.value=y)}function b(){r&&(r.enabled=!1),t.position.copy(a),p.target.copy(i),t.up.set(0,1,0),t.lookAt(i),t.rotation.z=0,t.aspect=innerWidth/innerHeight,t.fov=d.fov0=Ss(t.aspect),o(),t.updateProjectionMatrix(),d.on=!0,c();let y=document.getElementById("c-cam");y&&(y.value="fly")}let h=1.33;function S(){b(),t.position.lerpVectors(i,a,h),p.target.copy(i)}return{camera:t,controls:p,heroFov:Ss,HORIZON:n,applyHorizon:o,HERO_POS:a,HERO_TARGET:i,DEFAULT_PULLBACK:h,LOOKAT:l,setCamMode:u,restoreHero:b,restoreDefault:S,bindFly:f}}var Es=.125,P5=.1,Dc=[.1,.26],aa=14;function O5(e,t){let n=e.attributes.position,o=new K,a=new Uint8Array(n.count);for(let i=0;i<n.count;i++)o.fromBufferAttribute(n,i).applyMatrix4(t),a[i]=pf.some(([r,s,p,x,d])=>Math.hypot(o.x-r-p*(o.y-d),o.z-s-x*(o.y-d))<.125)?1:0;return i=>{let r=i.array,s=[];for(let p=0;p<r.length;p+=3)a[r[p]]&&a[r[p+1]]&&a[r[p+2]]&&s.push(r[p],r[p+1],r[p+2]);return new we(new r.constructor(s),1)}}function Rh(e){let t,n=new Promise(a=>{t=a}),o={mesh:null,pending:null,worker:null,sim:null,inFlight:!1,clock:0,shown:0,asked:0,newest:0,fresh:!0,pace:1,late:Es,states:new Array(aa).fill(null),beats:new Float64Array(aa),back:[],eye:null,who:[0,0,0,0,0],start(){if(o.begun)return;if(o.begun=!0,!e.url||typeof Worker>"u")return void o.onPage();let a;try{a=new Worker(e.url,{type:"module"})}catch(i){return console.warn("no cloth worker, solving on the page",i),void o.onPage()}a.onmessage=({data:i})=>{i.type==="ready"?t(i):o.known(i.beat,new Float32Array(i.data))},a.onerror=i=>{console.warn("the cloth worker failed, solving on the page",i.message||i),o.worker=null,o.inFlight=!1,o.onPage()},a.postMessage({type:"init",dir:e.dir,top:e.top}),o.worker=a},async onPage(){let{createBeats:a}=await xt(()=>import("./cloth-sim-27URABRA.js"),"the washing");o.clock=o.shown=o.asked=o.newest=0,o.states.fill(null),o.sim=a(e,(i,r)=>o.known(i,r)),t(o.sim.sim.shape())},async prepare(a){o.start();let i=await n;return a.updateWorldMatrix(!0,!1),o.hang(a,i)},hang(a,{near:i,far:r,farther:s,lies:p,sewn:x,folds:d,first:c}){let f=new Qe,l=c.length/df,u=new Float32Array(l*3),b=new Float32Array(l*3);f.setAttribute("position",new we(u,3)),f.setAttribute("normal",new we(b,3)),f.setAttribute("aCloth",new we(p,4)),f.setAttribute("aSewn",new we(x,4)),f.setAttribute("aFold",new we(d,3,!0)),f.setIndex(new we(i,1)),f.boundingSphere=new vo(new K(ft.mid[0],Un(0)-.5,ft.mid[1]),3.7);let h=o.mesh=new We(f,a.material);return h.name="The washing",h.userData={keepPainted:!0,shadowDynamic:!0,dynamic:!0,lod:{near:f.index,far:new we(r,1),sun:new we(s,1),on:"near"}},o.levels=[{error:.0045,from:20,index:h.userData.lod.far}],o.count=l,o.first=c,o.show(c),o.posts=O5(a.geometry,a.matrixWorld),a.geometry.index&&a.geometry.setIndex(o.posts(a.geometry.index)),h},show(a){let i=o.mesh.geometry.attributes.position,r=o.mesh.geometry.attributes.normal,s=i.array,p=r.array;for(let x=0,d=0;d<s.length;x+=6,d+=3)s[d]=a[x],s[d+1]=a[x+1],s[d+2]=a[x+2],p[d]=a[x+3],p[d+1]=a[x+4],p[d+2]=a[x+5];i.needsUpdate=r.needsUpdate=!0},known(a,i){let r=Math.floor(o.shown/Gn)-1;for(let s=0;s<aa;s++)o.states[s]&&(o.beats[s]<r||s===a%aa)&&(o.back.push(o.states[s].buffer),o.states[s]=null);o.states[a%aa]=i,o.beats[a%aa]=a,o.newest=a,a>=o.asked&&(o.inFlight=!1)},at(a){return a>0?o.states[a%aa]:o.first},passer(a){let i=o.who,r=o.eye;if(!r||!(a>0))return;let s=r.x-ft.mid[0],p=r.z-ft.mid[1],x=Math.max(0,Math.abs(s*ft.along[0]+p*ft.along[1])-2.6),d=Math.hypot(x,s*ft.across[0]+p*ft.across[1]),c=r.y>Un(0)+1.2?0:Math.min(1,Math.max(0,(2.4-d)/.9)),f=Math.min(1,a*6),l=i[4]>.01?(r.x-i[0])/a:0,u=i[4]>.01?(r.z-i[1])/a:0,b=Math.max(1,Math.hypot(l,u)/2.2);i[2]+=(l/b-i[2])*f,i[3]+=(u/b-i[3])*f,i[0]=r.x,i[1]=r.z,i[4]+=(c-i[4])*f,i[4]<.002&&(i[4]=0)},step(a){if(!o.mesh||!(o.worker||o.sim))return;a=Math.min(a,P5),o.passer(a);let i=!!o.seen&&!o.seen();if(i&&o.clock>8){o.fresh=!0;return}let r=(Dc[1]-(o.clock-o.newest*Gn))/(Dc[1]-Dc[0]);o.pace+=((r>1?1:r<0?0:r)-o.pace)*Math.min(1,a*4),o.pace>.995&&(o.pace=1),a*=o.pace,o.clock+=a;let s=Math.floor(o.clock/Gn+1e-6);if(!o.inFlight&&s>o.asked){let[M,T]=e.state(),R=o.who,D=o.back;o.back=[],o.asked=Math.min(s,o.asked+3),o.inFlight=!0;let L={type:"beat",to:o.asked,now:o.clock,U:M,adv:T,who:[R[0]+R[2]*o.late,R[1]+R[3]*o.late,R[2],R[3],R[4]],back:D,fresh:o.fresh};o.fresh=!1,o.worker?o.worker.postMessage(L,D):o.sim.ask(L)}let p=(o.newest-1)*Gn,x=o.clock-p;x>o.late?o.late=Math.min(x+.012,.34):o.late+=(Es-o.late)*a*.04,o.late-Es<5e-4&&(o.late=Es);let d=o.clock-o.late-o.shown-a;if(o.shown=Math.max(o.shown,Math.min(p,Math.abs(d)<1e-4?o.clock-o.late:o.shown+a*(1+Math.max(-.35,Math.min(.2,d*2))))),i||!(o.shown>0))return;let c=Math.min(Math.floor(o.shown/Gn+1e-9),o.newest-2),f=o.shown/Gn-c,l=o.at(c-1),u=o.at(c),b=o.at(c+1),h=o.at(c+2);if(!l||!u||!b||!h)return;let S=f*f,y=S*f,g=-.5*y+S-.5*f,v=1.5*y-2.5*S+1,w=-1.5*y+2*S+.5*f,_=.5*y-.5*S,k=o.mesh.geometry.attributes.position,z=o.mesh.geometry.attributes.normal,m=k.array,E=z.array;for(let M=0,T=0;T<m.length;M+=6,T+=3)m[T]=l[M]*g+u[M]*v+b[M]*w+h[M]*_,m[T+1]=l[M+1]*g+u[M+1]*v+b[M+1]*w+h[M+1]*_,m[T+2]=l[M+2]*g+u[M+2]*v+b[M+2]*w+h[M+2]*_,E[T]=u[M+3]+(b[M+3]-u[M+3])*f,E[T+1]=u[M+4]+(b[M+4]-u[M+4])*f,E[T+2]=u[M+5]+(b[M+5]-u[M+5])*f;k.needsUpdate=z.needsUpdate=!0}};return o}function Ah({islandTop:e,clothWorkerUrl:t,syncCloth:n,field:o=[160,80]}){let a={t:{value:0},on:!0,spd:{value:1.8},gust:{value:new K(.9207,.3903,0)}},i=e;function r(g,v){let w=Math.sin(g*127.1+v*311.7)*43758.5453;return w-Math.floor(w)}let s=new Float64Array(256*6).fill(NaN);function p(g,v,w){s[g]=v,s[g+1]=w,s[g+2]=r(v,w),s[g+3]=r(v+1,w),s[g+4]=r(v,w+1),s[g+5]=r(v+1,w+1)}function x(g,v){let w=((v&15)*16+(g&15))*6;return(s[w]!==g||s[w+1]!==v)&&p(w,g,v),w+2}function d(g,v){let w=Math.floor(g),_=Math.floor(v),k=g-w,z=v-_;k=k*k*(3-2*k),z=z*z*(3-2*z);let m=x(w,_),E=s[m],M=s[m+1],T=s[m+2],R=s[m+3];return(E*(1-k)+M*k)*(1-z)+(T*(1-k)+R*k)*z}let c=new Float64Array(8),f=(g,v)=>{c[g]=s[v],c[g+1]=s[v+1],c[g+2]=s[v+2],c[g+3]=s[v+3]},l=rr.toHalfFloat;function u(){let g=0,v=0;for(;g===0;)g=Math.random();for(;v===0;)v=Math.random();return Math.sqrt(-2*Math.log(g))*Math.cos(2*Math.PI*v)}let b={x:NaN,y:NaN,z:NaN},h={dir:new Se(.92,.39).normalize(),mean:1.8,U:1.8,adv:0,step(g){let w=.42*Math.sqrt(Math.max(this.mean,.3)/3);this.U+=.18*(this.mean-this.U)*g+w*Math.sqrt(g)*u(),this.U=Math.max(0,Math.min(this.U,this.mean*1.6+.5)),this.adv+=this.U*.85*g,a.spd.value=this.U,a.gust.value.set(this.dir.x,this.dir.y,this.adv*1.7)},at(g,v,w,_){return b.x=g,b.y=v,b.z=w,this.atPoint(b,_)},atPoint({x:g,y:v,z:w},_){let k=this.dir,z=g*k.x+w*k.y-this.adv,m=-g*k.y+w*k.x,E=d(z*.04,m*.1),M=d(z*.17+7.3,m*.24-3.1),T=.45+1*E+.35*(M-.5),R=.55+.45*Math.min(Math.max((v-i+.4)/5,0),1),D=this.U*T*R,L=(M-.5)*.45,N=Math.cos(L),W=Math.sin(L);return _.x=D*(k.x*N-k.y*W),_.y=D*(k.x*W+k.y*N),_}},S={W:o[0],H:o[1],box:null,tex:null,d:null,v:null,w0:null,uMin:{value:new Se},uSize:{value:new Se(1,1)},uTex:{value:null},uLean:{value:10},uFlut:{value:.03},init(g){this.box=g;let v=this.W*this.H;this.d=new Float32Array(v*2),this.v=new Float32Array(v*2),this.w0=new Float32Array(v);for(let w=0;w<this.H;w++)for(let _=0;_<this.W;_++)this.w0[w*this.W+_]=2*Math.PI*(1.15+.09*(d(_*.11,w*.13)-.5));this.data=new Uint16Array(v*4),this.tex=new yo(this.data,this.W,this.H,jo,Ho),this.tex.minFilter=this.tex.magFilter=$t,this.tex.wrapS=this.tex.wrapT=ei,this.tex.needsUpdate=!0,this.uTex.value=this.tex,this.uMin.value.set(g.min.x,g.min.z),this.uSize.value.set(g.max.x-g.min.x,g.max.z-g.min.z)},step(g){if(!this.box)return;let{W:v,H:w,d:_,v:k,w0:z,data:m}=this,E=this.uSize.value.x/v,M=this.uSize.value.y/w,T=this.uMin.value.x,R=this.uMin.value.y,D=.38,L=.7,N=.16,W=3,B=h.dir.x,C=h.dir.y,I=h.adv,A=h.U,H=.55+.45*Math.min(Math.max((i+.4-i+.4)/5,0),1),F=.35,P=(1-F)*1.05*h.mean*h.mean*H*H,G=L*P*B,U=L*P*C,$=L*F,ae=NaN,Z=NaN,J=NaN,re=NaN;for(let te=0;te<w;te++){let ne=R+(te+.5)*M,ve=ne*C,X=ne*B;for(let Y=0;Y<v;Y++){let ee=te*v+Y,Q=ee*2,ce=T+(Y+.5)*E,pe=ce*B+ve-I,ge=-ce*C+X,de=pe*.04,j=ge*.1,oe=Math.floor(de),ie=Math.floor(j);de-=oe,j-=ie,de=de*de*(3-2*de),j=j*j*(3-2*j),(oe!==ae||ie!==Z)&&(ae=oe,Z=ie,f(0,x(oe,ie)));let ke=(c[0]*(1-de)+c[1]*de)*(1-j)+(c[2]*(1-de)+c[3]*de)*j;de=pe*.17+7.3,j=ge*.24-3.1,oe=Math.floor(de),ie=Math.floor(j),de-=oe,j-=ie,de=de*de*(3-2*de),j=j*j*(3-2*j),(oe!==J||ie!==re)&&(J=oe,re=ie,f(4,x(oe,ie)));let ye=(c[4]*(1-de)+c[5]*de)*(1-j)+(c[6]*(1-de)+c[7]*de)*j,He=A*(.45+1*ke+.35*(ye-.5))*H,Le=(ye-.5)*.45,Ee=Math.cos(Le),ze=Math.sin(Le),Re=He*(B*Ee-C*ze),Ue=He*(B*ze+C*Ee),Ge=Math.sqrt(Re*Re+Ue*Ue),Ke=z[ee],Ut=Y>0?Q-2:Q,lt=Y<v-1?Q+2:Q,Nt=te>0?Q-2*v:Q,Vt=te<w-1?Q+2*v:Q,Do=_[Ut]+_[lt]+_[Nt]+_[Vt]-4*_[Q],On=_[Ut+1]+_[lt+1]+_[Nt+1]+_[Vt+1]-4*_[Q+1],Cn=G+$*Ge*Re-Ke*Ke*_[Q]-2*D*Ke*k[Q]+W*Do,gn=U+$*Ge*Ue-Ke*Ke*_[Q+1]-2*D*Ke*k[Q+1]+W*On;k[Q]+=Cn*g,k[Q+1]+=gn*g,_[Q]+=k[Q]*g,_[Q+1]+=k[Q+1]*g;let $o=Math.sqrt(_[Q]*_[Q]+_[Q+1]*_[Q+1]);$o>N&&(_[Q]*=N/$o,_[Q+1]*=N/$o),m[ee*4]=l(_[Q]),m[ee*4+1]=l(_[Q+1]),m[ee*4+2]=l(Ge)}}this.tex.needsUpdate=!0}},y=Rh({url:n?null:t,dir:h.dir.toArray(),top:i,state:()=>[h.U,h.adv]});return{WIND:a,Wind:h,Grass:S,Cloth:y}}function Dh({onReport:e,onEnd:t}){let n=document.getElementById("loading"),o=n&&n.querySelector(".fill"),a=n&&n.querySelector(".pct"),i=-1,r=0,s=0,p=0,x="loading",d=l=>{if(!Number.isFinite(l))return;r=Math.max(r,Math.min(1,l));let u=r===1?100:Math.min(99,Math.round(r*100));u!==i&&(i=u,n?.report?.(u),o&&(o.style.transform="scaleX("+u/100+")"),a&&(a.textContent=u+"%"),n&&n.setAttribute("aria-valuenow",String(u)))},c=l=>{Number.isFinite(l)&&(s=Math.max(s,l),d(s))},f=l=>{clearInterval(p),p=setInterval(()=>{if(r>=l-5e-4){clearInterval(p);return}d(Math.max(s,r+(l-r)*.08))},120)};return d(.02),e(l=>{if(l.type==="progress"&&l.total)c(.02+.43*Math.min(1,l.loaded/l.total));else if(l.type==="stage"){let u={decoding:[.45,.6],building:[.6,.76],expanding:[.78,.803],warming:[.76,.99]}[l.stage];u&&typeof l.frac=="number"?(clearInterval(p),c(u[0]+(u[1]-u[0])*Math.min(1,l.frac))):u&&(c(u[0]),f(l.stage==="warming"?.855:u[1]))}else l.type==="ready"&&(clearInterval(p),c(1))}),addEventListener("message",l=>{l.origin!==location.origin||l.source!==window.parent||!l.data||x==="done"||l.data.isola==="progress"&&typeof l.data.f=="number"&&c(Math.min(.99,l.data.f))}),{ready(){x!=="done"&&(x="done",clearInterval(p),t())},get state(){return x}}}var Bh=e=>(e=Math.min(1,Math.max(0,e)),e*e*(3-2*e)),Bc=e=>Math.atan2(Math.sin(e),Math.cos(e)),C5=1.9;function Hh({camera:e,canvas:t,FLY:n,moving:o,groundY:a,trunk:i,onChange:r,enabled:s,lens:p=()=>{}}){let x={up:1.2,ahead:.1,lean:.46,dip:.2,nod:.09,wide:{fov:48,pitch:.052},tall:{fov:64,pitch:.067},open:40.2,near:.12,down:-1.15,high:.75},d=(X=innerWidth/innerHeight)=>{let Y=Bh((X-.5)/1.1),ee=x.tall,Q=x.wide,ce=ee.fov+(Q.fov-ee.fov)*Y,pe=2*Math.atan(Math.tan(x.open*Math.PI/180)/X)*180/Math.PI;return{fov:Math.min(ce,Math.max(32,pe)),pitch:ee.pitch+(Q.pitch-ee.pitch)*Y}},c=0,f=null,l=()=>f?f.lens(innerWidth/innerHeight):d(),u=X=>{X===c&&!X||(c=X,p(X,l().fov,x.near))},b=null,h=[],S="free",y=null,g=new J0,v=new Se;function w(X){X.updateWorldMatrix(!0,!1);let Y=X.geometry;Y.boundingBox||Y.computeBoundingBox();let ee=Y.boundingBox.clone(),Q=Y.attributes.position,ce=-1/0,pe=new K,ge=(ee.max.x-ee.min.x)*.2,de=(ee.min.z+ee.max.z)/2;if(Q&&Q.array)for(let ke=0;ke<Q.count;ke++)pe.fromBufferAttribute(Q,ke),Math.abs(pe.x)<ge&&pe.z>de&&pe.y>ce&&(ce=pe.y);Number.isFinite(ce)||(ce=ee.min.y+(ee.max.y-ee.min.y)*.4);let j=X.matrixWorld.clone(),oe=new K(0,ce,de+(ee.max.z-de)*.15).applyMatrix4(j),ie=new K().setFromMatrixColumn(j,2);ie.y=0,ie.normalize(),b={mat:j,inv:j.clone().invert(),bb:ee,seat:oe,fwd:ie}}function _(X,Y=0){X.updateWorldMatrix(!0,!1);let ee=X.geometry;ee.boundingBox||ee.computeBoundingBox();let Q=ee.boundingBox.clone();Y&&Q.expandByScalar(-Y),h.push({inv:X.matrixWorld.clone().invert(),bb:Q})}let k=new K,z=new K,m=new Ye,E=new W0,M=new K;function T(X,Y,ee,Q,ce){if(k.copy(ee.origin).applyMatrix4(X),z.copy(ee.direction).transformDirection(X),m.copy(Y),Q){let pe=new K().setFromMatrixColumn(ce,0).length(),ge=new K().setFromMatrixColumn(ce,1).length(),de=new K().setFromMatrixColumn(ce,2).length();m.min.x-=Q/pe,m.max.x+=Q/pe,m.min.y-=Q/ge,m.max.y+=Q/ge,m.min.z-=Q/de,m.max.z+=Q/de}return E.set(k,z),E.intersectBox(m,M)?M.applyMatrix4(X.clone().invert()).distanceTo(ee.origin):1/0}function R(X,Y,ee){if(!b||!s())return!1;let Q=t.getBoundingClientRect();v.set((X-Q.left)/Q.width*2-1,-((Y-Q.top)/Q.height)*2+1),e.updateMatrixWorld(),g.setFromCamera(v,e);let ce=g.ray,pe=b.seat.distanceTo(ce.origin),ge=Q.height/2/Math.tan(e.fov*Math.PI/360),de=Math.max(.05,(ee?14:4)*pe/ge),j=T(b.inv,b.bb,ce,de,b.mat);if(!Number.isFinite(j))return!1;for(let oe of h)if(T(oe.inv,oe.bb,ce,0,null)<j-.3)return!1;if(i()){let oe=i(),ie=ce.origin.x-oe.x,ke=ce.origin.z-oe.z,ye=ce.direction.x,He=ce.direction.z,Le=ye*ye+He*He,Ee=2*(ie*ye+ke*He),ze=ie*ie+ke*ke-.6*.6,Re=Ee*Ee-4*Le*ze;if(Le>1e-9&&Re>0){let Ue=(-Ee-Math.sqrt(Re))/(2*Le);if(Ue>0&&Ue<j-.3&&ce.origin.y+ce.direction.y*Ue<oe.top)return!1}}return!0}let D=(X,Y,ee,Q=new K)=>Q.set(b.seat.x+b.fwd.x*ee-b.fwd.z*X,b.seat.y+Y,b.seat.z+b.fwd.z*ee+b.fwd.x*X),L=()=>Math.atan2(-b.fwd.x,-b.fwd.z);function N(X,Y,ee=new K){D(0,x.up+Math.sin(Y)*x.nod,x.ahead,ee);let Q=x.lean+x.dip*Bh((-Y-.15)/.75);return ee.x+=Math.sin(X)*Q,ee.z+=Math.cos(X)*Q,ee}let W=()=>{let X=L(),{pitch:Y}=d();return{pos:N(X,Y),yaw:X,pitch:Y}};function B(){let X=new K;b.mat.decompose(new K,new Dt,X);let Y=b.seat.clone().applyMatrix4(b.inv),ee=D(0,0,(b.bb.max.z-Y.z)*X.z+C5+.35),Q=i();if(Q){let ce=ee.x-Q.x,pe=ee.z-Q.z,ge=Math.hypot(ce,pe);if(ge<Q.r+.2){let de=(Q.r+.2)/Math.max(ge,.001);ee.x=Q.x+ce*de,ee.z=Q.z+pe*de}}return ee.y=Math.max(1.2,a(ee.x,ee.z)+1.8),{pos:ee,yaw:n.yaw,pitch:Math.max(-.1,Math.min(.2,n.pitch))}}let C=X=>(X=Math.pow(X,.85),X*X*X*(X*(6*X-15)+10));function I(X){let Y=0;for(let de=1;de<X.length;de++)Y+=Math.hypot(X[de].x-X[de-1].x,X[de].z-X[de-1].z);let ee=Math.min(600,Math.max(8,Math.ceil(Y/.08))),Q=Y/ee,ce=[X[0]],pe=1,ge=0;for(let de=1;de<ee;de++){let j=X[pe-1],oe=X[pe],ie=Math.hypot(oe.x-j.x,oe.z-j.z);for(;de*Q-ge>ie&&pe<X.length-1;)ge+=ie,pe++,j=oe,oe=X[pe],ie=Math.hypot(oe.x-j.x,oe.z-j.z);let ke=(de*Q-ge)/(ie||1);ce.push({x:j.x+(oe.x-j.x)*ke,z:j.z+(oe.z-j.z)*ke})}if(ce.push(X.at(-1)),X.length>2)for(let de=Math.ceil(2*(.4/Q)**2)+6;de--;){let j=ce[0];for(let oe=1;oe<ee;oe++){let ie=ce[oe];ce[oe]={x:ie.x*.5+(j.x+ce[oe+1].x)*.25,z:ie.z*.5+(j.z+ce[oe+1].z)*.25},j=ie}}return{p:ce,L:Y}}let A=.8,H=new K;function F(X,Y,ee,Q,ce=Bc(Y.yaw-n.yaw)){let pe=(Q==="seated"?n.vel:H).clone().setY(0).clampLength(0,3);H.set(0,0,0),y={lens:c,T:ee,from:{y:e.position.y,yaw:n.yaw,pitch:n.pitch},turn:ce,end:Y,way:ee?I([{x:e.position.x,z:e.position.z},...X,{x:Y.pos.x,z:Y.pos.z}]):null,coast:pe,t:0,next:Q}}function P(X){let Y=X.x-b.seat.x,ee=X.z-b.seat.z,Q=b.fwd,ce=-Y*Q.z+ee*Q.x,pe=Y*Q.x+ee*Q.z,ge=i(),de=ce<0?-1:1,j=[];if(pe<.9&&!(Math.abs(ce)<1.2&&pe>.2)){if(ge){let oe=D(de*2.1,0,-.3),ie=oe.x-X.x,ke=oe.z-X.z,ye=Math.min(1,Math.max(0,((ge.x-X.x)*ie+(ge.z-X.z)*ke)/(ie*ie+ke*ke||1)));Math.hypot(X.x+ie*ye-ge.x,X.z+ke*ye-ge.z)<1.1&&(de=-de)}(Math.abs(ce)<1.6||pe<-.6)&&j.push(D(de*2.15,0,-.3)),j.push(D(de*1.35,0,.95))}else pe>1.1&&j.push(D(Math.max(-.5,Math.min(.5,ce)),0,.9));return{list:j,way:de}}function G(){let{list:X,way:Y}=P(e.position),ee=W(),Q=Bc(ee.yaw-n.yaw);Math.abs(Q)>2.6&&Q*Y>0&&(Q-=Y*2*Math.PI);let ce=0,pe=e.position;for(let ge of[...X,ee.pos])ce+=Math.hypot(ge.x-pe.x,ge.z-pe.z),pe=ge;F(X,ee,Math.min(7.2,Math.max(2.9,1.6+.85*Math.pow(ce,.62),2.2+.75*Math.abs(Q))),"seated",Q)}function U(X,Y=null){if(!(!(b||Y)||S==="in"||S==="seated")){if(f=Y,S="in",r(!0),f){let ee=f.pose(innerWidth/innerHeight),Q=Bc(ee.yaw-n.yaw);F([],ee,X?0:f.lasts(e.position.distanceTo(ee.pos),Math.abs(Q)),"seated",Q),X&&ae(0);return}X?(F([],W(),0,"seated"),ae(0)):G()}}function $(){if(S!=="seated"&&S!=="in")return;if(f){F([],f.out(n),f.up,"free"),S="out",r(!1);return}let X=S==="seated"||e.position.distanceTo(b.seat)<1.6,Y=B(),ee=X?[]:P(e.position).list;F(ee,Y,X?1.7:2.2,"free"),S="out",r(!1)}function ae(X){if(S!=="free"){if((S==="seated"||S==="in")&&o()&&$(),n.vel.set(0,0,0),y){let Y=y;Y.t=Math.min(Y.T,Y.t+X);let ee=Y.T>0?Y.t/Y.T:1,Q=C(ee),{from:ce,end:pe}=Y;if(ee<1){let{p:ge}=Y.way,de=Y.t<A?Y.t*(1-Y.t/A)**3:0,j=Q*(ge.length-1),oe=Math.min(ge.length-2,Math.floor(j)),ie=j-oe;H.copy(e.position),e.position.set(ge[oe].x+(ge[oe+1].x-ge[oe].x)*ie+Y.coast.x*de,ce.y+(pe.pos.y-ce.y)*Q,ge[oe].z+(ge[oe+1].z-ge[oe].z)*ie+Y.coast.z*de),X>0&&H.subVectors(e.position,H).divideScalar(X),n.yaw=ce.yaw+Y.turn*Q,n.pitch=ce.pitch+(pe.pitch-ce.pitch)*Q}else e.position.copy(pe.pos),n.yaw=ce.yaw+Y.turn,n.pitch=pe.pitch,H.set(0,0,0);n.lookX=n.lookY=0,u(Y.lens+((Y.next==="seated"?1:0)-Y.lens)*Q),e.rotation.set(n.pitch,n.yaw,0,"YXZ"),Y.t>=Y.T&&(S=Y.next,y=null,f&&(S==="free"?f=null:f.settle()));return}S==="seated"&&(u(1),f?f.keep(n,X,e.position):(n.pitch=Math.max(x.down,Math.min(x.high,n.pitch)),N(n.yaw,n.pitch,e.position)),e.rotation.set(n.pitch,n.yaw,0,"YXZ"))}}let Z=null,J=null,re=0,te=0,ne=!1;t.addEventListener("pointerdown",X=>{X.isPrimary&&X.button===0&&(J={id:X.pointerId,x:X.clientX,y:X.clientY,t:performance.now()})}),addEventListener("pointerup",X=>{let Y=J;if(J=null,!Y||X.pointerId!==Y.id)return;let ee=X.pointerType!=="mouse",Q=ee?12:6;Math.hypot(X.clientX-Y.x,X.clientY-Y.y)>Q||performance.now()-Y.t>600||(S==="free"&&R(X.clientX,X.clientY,ee)?U(!1):S==="free"&&Z&&(v.set(X.clientX/innerWidth*2-1,1-X.clientY/innerHeight*2),e.updateMatrixWorld(),g.setFromCamera(v,e),Z.hit(g.ray)&&U(!1,Z)))}),t.addEventListener("pointermove",X=>{if(X.pointerType!=="mouse"||X.buttons){ne&&ve(!1);return}let Y=X.clientX,ee=X.clientY,Q=()=>{re=performance.now(),ve(S==="free"&&R(Y,ee,!1))};clearTimeout(te),performance.now()-re>60?Q():te=setTimeout(Q,60)}),t.addEventListener("pointerleave",()=>ve(!1));function ve(X){X!==ne&&(ne=X,document.body.classList.toggle("over-bench",X))}return{addBench:w,addOccluder:_,get offer(){return Z},set offer(X){Z=X},tick:ae,sit:U,stand:$,pose:W,headAt:N,holds:()=>S!=="free",release(){S!=="free"&&(S="free",y=null,u(0),r(!1),f=null)},refit(){c&&p(c,l().fov,x.near)},lens:d,get state(){return S},get place(){return f},ready:()=>!!b&&s(),far:X=>b?Math.hypot(X.x-b.seat.x,X.z-b.seat.z):1/0,get info(){return b&&{seat:b.seat.toArray(),fwd:b.fwd.toArray(),ground:a(b.seat.x,b.seat.z)}},LOOK:x}}function Wh(e,t){let n=e.matrixWorld.clone().invert(),o=new Te,a=Ti(n),i=new Pt,r=new Ye,s=new K,p=new K,x=[],d=new WeakMap;function c(h){if(!h.isPerspectiveCamera||h.isArrayCamera||!e.visible)return 0;h.updateWorldMatrix(!0,!1),o.multiplyMatrices(n,h.matrixWorld),s.setFromMatrixPosition(o);let S=s.z>t.z[1]?1:s.z<t.z[0]?-1:0;if(!S||s.y<.2||s.y>3.2)return 0;let y=t.z[S>0?1:0];if(Math.abs(s.z-y)>5)return 0;o.multiply(h.projectionMatrixInverse);for(let g=0;g<4;g++)if(p.set(g&1?1:-1,g&2?1:-1,-1).applyMatrix4(o),(p.z-y)*S<.1||(p.sub(s),p.z*S>=0)||(p.multiplyScalar((y-.4*S-s.z)/p.z).add(s),!(p.x>t.x[0]+.6&&p.x<t.x[1]-.6&&p.y>-.35&&p.y<3.3)))return 0;return S}function f(h){h?.visible&&(h.visible=!1,x.push(h))}function l(h,S){if(!h.visible||h.castShadow||!h.geometry.boundingBox)return;let y=d.get(h);y||(h.updateWorldMatrix(!0,!1),y=h.geometry.boundingBox.clone().applyMatrix4(o.multiplyMatrices(n,h.matrixWorld)),d.set(h,y)),(S>0?y.max.z<t.z[1]-1.5:y.min.z>t.z[0]+1.5)&&f(h)}function u(h,S,y,g){let v=c(h);if(v){if(f(S),g){o.multiplyMatrices(h.projectionMatrix,h.matrixWorldInverse).multiply(e.matrixWorld),i.setFromProjectionMatrix(o);let w=t.z[v>0?1:0],_=(k,z)=>{!k.visible||!k.geometry.boundingBox||(r.copy(a.local(k,z)),v>0?r.min.z=Math.max(r.min.z,w-.45):r.max.z=Math.min(r.max.z,w+.45),(r.isEmpty()||!i.intersectsBox(r))&&a.omit(k))};for(let{mesh:k,drift:z}of g)_(k,z);for(let k of y)_(k.mesh,1.05);return}for(let w of y)l(w.mesh,v)}}function b(){for(a.end();x.length;)x.pop().visible=!0}return{covered:c,begin:u,end:b}}var Nh=[.003,.006],Hc=6e3;function Ph({camera:e,size:t=512,share:n=.05,knobs:o={}}){let a=[],i=[],r=new K,s=new K;function p(c,f=0){c.geometry.boundingSphere||c.geometry.computeBoundingSphere(),a.some(l=>l.o===c)||a.push({o:c,least:f})}function x(){if(o.lakeLevels===!1)return;let c=.5*t*Math.abs(e.projectionMatrix.elements[5])/n;for(let{o:f,least:l}of a){let u=f.geometry,b=u.index,h=u.boundingSphere;f.getWorldScale(s);let S=r.copy(h.center).applyMatrix4(f.matrixWorld).distanceTo(e.position)-h.radius*Math.max(s.x,s.y,s.z),y=b;for(let{error:g,index:v}of f.userData.lod?.fine||[])v.count<y.count&&(g<=l||S>g*c)&&(y=v);y!==b&&(i.push(f,b),u.setIndex(y))}}function d(){for(;i.length;){let c=i.pop();i.pop().geometry.setIndex(c)}}return{add:p,mirror:x,main:d,list:a}}var Wc=5e4,Oh=e=>e.isInterleavedBufferAttribute?e.data:e,Nc=e=>{let t=e.getWorldScale(new K);return Math.max(t.x,t.y,t.z)||1};function Ch(e,t){let n=new Set;for(let a of t){for(let i of Object.values(a.geometry.attributes))n.add(Oh(i));a.geometry.index&&n.add(a.geometry.index)}let o=[];return e.traverse(a=>{a.isMesh&&a.geometry&&Object.values(a.geometry.attributes).some(i=>n.has(Oh(i)))&&o.push(a)}),o}function Fh(e,t,{workerUrl:n,ratio:o=.2,error:a=.03,far:i=null,farOnly:r=[],keep:s=new Set}){return new Promise((p,x)=>{let d;try{d=new Worker(n,{type:"module"})}catch(h){x(h);return}let c=[],f=performance.now(),l=0,u=(h,S,y,g)=>{let v=h.geometry,w=v.index,_=v.attributes.position;if(!w||!w.array||!_||v.groups.length)return;let k=_.count,z=new Float32Array(k*3);for(let E=0;E<k;E++)z[E*3]=_.getX(E),z[E*3+1]=_.getY(E),z[E*3+2]=_.getZ(E);let m=new Uint32Array(w.array);c.push({id:l,o:h,level:S,before:m.length/3,n:k}),d.postMessage({id:l++,index:m,positions:z,target:Math.max(3,Math.floor(m.length*y/3)*3),error:g/Nc(h),lock:S==="near"},[m.buffer,z.buffer])};for(let h of e)u(h,"near",h.userData.lightenRatio||o,h.userData.lightenError||a),i&&u(h,"far",i.ratio,i.error);if(i)for(let h of r)u(h,"far",i.ratio,i.error);if(!c.length){d.terminate(),p([]);return}let b=new Map;d.onerror=h=>{d.terminate(),x(h.error||new Error(h.message))},d.onmessage=({data:{id:h,index:S}})=>{if(b.set(h,S),b.size<c.length)return;d.terminate();for(let v of t)v.geometry.dispose();let y=new Map;for(let v of c){let w=b.get(v.id),_=new we(v.n<=65536?new Uint16Array(w):w,1),k=v.o.userData.lod||(v.o.userData.lod={near:v.o.geometry.index,far:null,on:"near"});v.level==="near"?(v.o.geometry.setIndex(_),k.near=_):k.far=_;let z=y.get(v.o)||y.set(v.o,[v.o.name,v.before,v.before,v.before]).get(v.o);z[v.level==="near"?2:3]=w.length/3}for(let v of t)s.has(v.geometry)||Ea(v,new Set);let g=[...y.values()];g.forEach(v=>v.push(Math.round(performance.now()-f))),p(g)}})}function Ms(e){return e.filter(t=>t.geometry.index&&t.geometry.index.array&&t.geometry.attributes.position&&!t.geometry.groups.length).map(t=>{let n=t.geometry.attributes.position,o=n.count,a=new Float32Array(o*3);for(let i=0;i<o;i++)a[i*3]=n.getX(i),a[i*3+1]=n.getY(i),a[i*3+2]=n.getZ(i);return{o:t,positions:a,index:new Uint32Array(t.geometry.index.array),n:o,scale:Nc(t)}})}function Ih(e,{workerUrl:t,ratio:n=.04,error:o=.4,fine:a=null,later:i=r=>r()}){return new Promise((r,s)=>{let p;try{p=new Worker(t,{type:"module"})}catch(l){s(l);return}let x=performance.now(),d=new Map,c=[];for(let l of e)if(l.before=l.index.length/3,n&&c.push({j:l,ratio:n,error:o}),a)for(let u of a.errors)c.push({j:l,ratio:0,error:u,fine:!0});let f=c.length;if(!f){p.terminate(),r([]);return}p.onerror=l=>{p.terminate(),s(l.error||new Error(l.message))},p.onmessage=({data:{id:l,index:u}})=>{let{j:b,error:h,fine:S}=c[l],y=new we(b.n<=65536?new Uint16Array(u):u,1),g=d.get(b)||d.set(b,[b.o.name,b.before,0]).get(b),v=b.o.userData.lod||(b.o.userData.lod={near:b.o.geometry.index,far:null,on:"near"});if(S?((g.fine||={})[h]=u.length/3,u.length<v.near.count/2&&((v.fine||=[]).push({error:h,index:y}),v.fine.sort((w,_)=>w.error-_.error))):(v.far=y,g[2]=u.length/3),--f===0){if(p.terminate(),a)for(let{o:_}of e){let{near:k,fine:z}=_.userData.lod;z&&i(()=>Cc(_,a.moving.includes(_)?z.at(-1).index:k))}let w=[...d.values()];w.forEach(_=>_.push(Math.round(performance.now()-x))),r(w)}},c.forEach(({j:l,ratio:u,error:b},h)=>{let S=c[h+1]?.j!==l,y=S?l.index:l.index.slice(),g=S?l.positions:l.positions.slice();p.postMessage({id:h,index:y,positions:g,target:Math.max(3,Math.floor(l.before*u)*3),error:b/l.scale,lock:!1},[y.buffer,g.buffer]),S&&(l.index=l.positions=null)})})}var F5=e=>{let t=e.getWorldScale(new K),n=Math.max(t.x,t.y,t.z);return n/Math.min(t.x,t.y,t.z)<1.01?null:t.toArray().map(o=>o/n)};function Pc(e){return e.filter(t=>(t.userData.lod?.near||t.geometry.index)?.array&&t.geometry.attributes.position&&!t.geometry.groups.length).map(t=>{let n=t.geometry,o=n.attributes.position.count,a=i=>{let r=new Float32Array(o*i.itemSize);for(let s=0,p=0;s<o;s++)for(let x=0;x<i.itemSize;x++)r[p++]=i.getComponent(s,x);return r};return{o:t,n:o,index:new Uint32Array((t.userData.lod?.near||n.index).array),positions:a(n.attributes.position),scale:Nc(t),stretch:F5(t),attributes:Object.keys(n.attributes).filter(i=>i!=="position"&&!/^(_tree_id|_height|_phase|aDye|aCloth)$/.test(i)).map(i=>({name:i,size:n.attributes[i].itemSize,array:a(n.attributes[i])}))}})}function Cr(e,t=3e3,n=()=>!1){let o=new Map,a=[];e.traverse(r=>{r.isMesh&&o.set(r.geometry,(o.get(r.geometry)||0)+1)});let i=r=>{for(;r;r=r.parent)if(r.userData.graded)return!0;return!1};return e.traverse(r=>{let s=r.geometry;!r.isMesh||!r.frustumCulled||/grass/.test(r.name)||r.isSkinnedMesh||r.isInstancedMesh||r.isBatchedMesh||s.isInstancedBufferGeometry||Array.isArray(r.material)||!s.index||(r.userData.lod?.near||s.index).count<t*3||s.groups.length||s.morphAttributes.position||s.drawRange.start||s.drawRange.count!==1/0||r.onBeforeRender!==va.prototype.onBeforeRender||o.get(s)>1||s.userData.dynamic||r.userData.dynamic||r.userData.lod?.fine||Object.values(s.attributes).some(p=>p.isInstancedBufferAttribute||p.usage===ni)||i(r)||n(r)||a.push(r)}),a}function Oc(e,{workerUrl:t,errors:n=[.003,.006,.01,.02],each:o=()=>{}}){return new Promise((a,i)=>{if(!e.length){a([]);return}let r;try{r=new Worker(t,{type:"module"})}catch(c){i(c);return}let s=[],p=performance.now(),x=0,d=()=>{let{o:c,index:f,positions:l,attributes:u,scale:b,stretch:h}=e[x];r.postMessage({mesh:{index:f,positions:l,attributes:u,scale:b,stretch:h,errors:n,keep:c.userData.keepThin??.5}})};r.onerror=c=>{r.terminate(),i(c.error||new Error(c.message))},r.onmessage=({data:c})=>{let f=e[x],l=f.o.userData.lod||={near:f.o.geometry.index,far:null,on:"near"},u=l.near.count,b=[f.o.name,f.index.length/3,u/3];c.forEach((h,S)=>{h.length>u/1.5||(u=h.length,b.push(u/3),(l.fine||=[]).push({error:n[S],index:new we(f.n<=65536?new Uint16Array(h):h,1)}))}),s.push(b),o(f),f.index=f.positions=f.attributes=null,++x<e.length?d():(r.terminate(),s.ms=Math.round(performance.now()-p),a(s))},d()})}function Cc(e,t){let n=null;e.userData.castIndex=t,e.onBeforeShadow=()=>{n=e.geometry.index,e.geometry.setIndex(t)},e.onAfterShadow=()=>{n&&e.geometry.setIndex(n),n=null}}function qh(e=!1){let t=[],n=new Float64Array(16);return{add:o=>{t.push(o)},get waiting(){return t.length},look({matrixWorld:{elements:o}}){let a=0;for(let i=0;i<16;i++)a=Math.max(a,Math.abs(o[i]-n[i])),n[i]=o[i];if(e||a>.002)for(;t.length;)t.shift()()}}}function Dn({at:e=80,back:t=65}){let n=[],o=new K,a=new K;function i(f){f.geometry.boundingSphere||f.geometry.computeBoundingSphere(),n.push(f)}let r=!1;function s(f){r=!1;for(let l of n){let u=l.userData.lod;if(!u||!u.far)continue;o.copy(l.geometry.boundingSphere.center).applyMatrix4(l.matrixWorld),l.getWorldScale(a);let b=o.distanceTo(f.position)-l.geometry.boundingSphere.radius*Math.max(a.x,a.y,a.z);u.on==="near"&&b>(u.at??e)?(l.geometry.setIndex(u.far),u.on="far",r=!0):u.on==="far"&&b<(u.back??t)&&(l.geometry.setIndex(u.near),u.on="near",r=!0)}}function p(f){return s(f),r}function x(){for(let f of n){let l=f.userData.lod;l&&l.far&&l.on==="near"&&f.geometry.setIndex(l.far)}}function d(){for(let f of n){let l=f.userData.lod;if(l&&l.far&&l.on==="near"){let u=l.drawn||l.near;f.geometry.index!==u&&f.geometry.setIndex(u)}}}function c(f,l,u=1/3){for(let b of n){let h=b.userData.lod;if(!h.fine)continue;o.copy(b.geometry.boundingSphere.center).applyMatrix4(b.matrixWorld),b.getWorldScale(a);let S=o.distanceTo(f.position)-b.geometry.boundingSphere.radius*Math.max(a.x,a.y,a.z),y=h.on==="far"?h.far:h.near;for(let{error:g,index:v,from:w=0}of h.fine)v.count<y.count&&S>(h.drawn===v?.9:1)*Math.max(w,g*l/u)&&(y=v);h.drawn=y,b.geometry.index!==y&&b.geometry.setIndex(y)}}return{add:i,update:p,meshes:n,mirror:x,main:d,eye:c}}var xn=typeof WebAssembly=="object"&&ol.supported,Lo=xn?ol:(await import("./meshopt_decoder_reference.module-4HGMMLP2.js")).MeshoptDecoder;xn||console.warn("WebAssembly is unavailable here: the world decodes in plain JS (slower)");var fo="v982",i0="9f83aca2",a2,I5=new Promise(e=>{a2=e}),Be=new URLSearchParams(location.search).has("dev");Be&&document.body.classList.add("dev");var r2=Promise.resolve(lm).then(gu),_e=new URLSearchParams(location.search),no=matchMedia("(hover: none) and (pointer: coarse)").matches,Oe={lodOff:!1,lodRangeOff:!1,mirrorKeep:void 0,kuwLoop:!1,shadow:0,noMirror:!1,mirrorEveryFrame:!1,shadowEveryFrame:void 0,shadowHold:!1,mirrorHold:void 0,mirrorHoldMode:"direction",shadowCache:!0};window.KNOBS=Oe;Oe.slim=ll;var ca=_e.has("capture")?null:vm(),s0=Ji&&!ca;ca&&dm();var{WORLD_URL:i2,GLB_URL:s2,GLB_ABS:$c,GLB_BYTES:Gh,halfMeadow:q5,MEADOW_URL:G5,MEADOW_ABS:U5,MEADOW_SOURCE:Us,MEADOW_REST_URL:V5,MEADOW_REST_ABS:l2}=u1(_e,Be,no&&xn);window.WORLD_URL=i2;var da=Dh({onReport:fm,onEnd:()=>{To.readyAt||(To.readyAt=performance.now()),setTimeout(()=>document.body.classList.add("ready"),Ji?1800:300)}}),l0,c2=new Promise(e=>{l0=e}),f2=async e=>{let t=s0?await mm($c,fo,Gh):null;return xt(()=>Mi({url:s2,abs:$c,blob:t,size:Gh,asked:e,cache:!i2&&!Be&&!t?"background":!1},(n,o)=>{wt({type:"progress",loaded:n,total:o}),o-n<25e4&&l0()}),"the island",pi)},u2=e=>(console.error("island_world.glb failed to load",e),mn("The island could not load."),null),$5=performance.now(),d2=null,Uh=s0?null:new Promise(e=>{d2=e}),c0=s0?null:f2(d2).catch(u2),m2=Rf(fo),j5=no&&!(Be&&_e.has("phonesky"))?Df(!0,i0):null;Uh&&await Promise.race([Uh,new Promise(e=>setTimeout(e,100))]);var he=(()=>{try{return new q0({powerPreference:no?"high-performance":"default",antialias:_e.has("aa"),preserveDrawingBuffer:_e.has("capture")})}catch(e){throw mn("This browser could not start WebGL 2 for the island."),e}})();he.debug.checkShaderErrors=Be;c0||=f2().catch(u2);var jc=()=>xt(nl(()=>import("./ktx2-loader-BCE3HQLV.js"),"the texture reader"),"the texture reader",pi),p2=/island_world_phone/.test(s2),Os=bu(he),h2=async(e,t)=>Os?new Bi:Object.assign(new(await e).KTX2Loader().setWorkerLimit(Zs).setTranscoderPath(new URL("./basis/",location.href).href).detectSupport(he),{early:t}),f0=p2&&!Os?jc():null,K5=f0&&Af();for(let e of[f0,window.GRIDS_FETCH])e?.catch(()=>{});no&&zc(he,4);gf(he,{size:no?512:1024});_f(he,no?512:1024);bf(he);jp(he,()=>da.state!=="done"?!1:(Jc.last&&!(ca&&performance.now()-be.ready<6e4)&&hm({...Jc.last,hour:mo?.turn??0,bench:qe.state!=="free"&&!qe.place}),!0));he.shadowMap.enabled=!0;he.shadowMap.type=b0;var X5=e=>xt(()=>import("./detect-gpu-N7LOP73L.js"),"the table of GPUs").then(t=>t.getGPUTier(e)),vn=!no&&!_e.get("tier")&&!_e.has("capture")?await ba(X5({glContext:he.getContext(),benchmarksURL:"./gpu-benchmarks"}).catch(()=>null),"the table of GPUs",4e3):null,u0=!!(vn&&vn.type==="BENCHMARK"&&vn.tier<=1),Y5=u0||!xn;xn||console.info("no WebAssembly (the JavaScript optimizer is blocked here): the light tier");vn&&console.info(`gpu: ${vn.gpu||"?"} rank ${vn.tier} (${vn.type})${vn.fps?" (~"+vn.fps+" fps in the table)":""}${u0?" - the light tier":""}`);var v2=!1,Ao=mh({renderer:he,q:_e,touchFirst:no,dev:Be,knobs:Oe,mirrorTarget:()=>uo&&uo.userData.mirror,onDprChange:()=>{v2&&_t.resize()},light:Y5,hooks:{samples:e=>{let t=_t.samples;return _t.setSamples(e),t},kuwHalf:e=>{let t=_t.kuwaharaHalf;return _t.setKuwaharaHalf(e),t},bladeNear:e=>{let t=Xr.value;return Xr.value=e,zi({near:e,far:Ks.value,from:ua.value.x,to:ua.value.y,feet:Xs.value}),t}}}),me=Ao.memory,To=Ao.TIER;me&&zc(he,4);window.TIER=To;window.applyDpr=Ao.applyDpr;Object.assign(he.domElement.style,{display:"block",width:"100%",height:"100%",objectFit:"cover"});he.setDrawingBufferSize(innerWidth,innerHeight,Ao.fitDpr(Ao.dpr));addEventListener("resize",Ao.requestResize);he.toneMapping=L0;he.outputColorSpace=ho;document.getElementById("app").appendChild(he.domElement);var xe=new go;_e.has("noorder")||k1(Ae,he,xe);var Kc=null,Lt=Lp(),x2=e=>{let t=window.HOUSE_WALK;return t?.ajar?t.windows?.glass(e)||null:sa?.from(e.position)?sa:null},Z5=Km(xe,Qo,Oe,x2,()=>t0,Lt,e=>Oe.storeys!==!1&&window.HOUSE_WALK?.ajar&&window.HOUSE_WALK.storeys?.from(e)||null,e=>Kc?.from(e.position)?Kc:null);xe.background=new jt("#8b95ab");xe.fog=new G0("#98a0b2",900,3400);var Xc={value:null},Yr={value:new K(.84,.242,.485).normalize()},d0={value:1},Vh=window.GRIDS_FETCH,Pn=await xt(nl(async()=>{let e=Vh||fetch("./world-grids.bin?v="+fo);Vh=null;let t=await e;if(!t.ok)throw new Error("world-grids.bin "+t.status);return xu(await t.arrayBuffer())},"the ground"),"the ground",pi).catch(e=>{throw mn("The island could not load."),e});Kc=Gp(Pn.island);var Q5=Op(Pn.island),tr={...Pn.profile,originalGround:Pn.ground},Je=e1?t1(Pn.island,.02,{trunk:Yo}):null,g2=tr.offsets[se.nodes.house],Ce={state:"idle",pending:!1,door:null,load:()=>{}},Mt={value:1};for(let e of Object.values(Qi.views))for(let t of["eye","target"])e[t][1]+=g2;var fa=[],Vs={value:Tf(new X0,"./interior-warm.webp?v="+i0,"the room's paint")};me&&(Vs.value.userData.halved=!0);fa.push(Vs.value);Vs.value.colorSpace=ho;var ma=_e.has("capture")||matchMedia("(prefers-reduced-motion: reduce)").matches,J5=!me&&(!ma||Be||_e.has("capture")),Gt=Bf({scene:xe,build:i0,plate:j5,phone:me&&!(Be&&_e.get("phonesky")==="0"),visibleSun:Yr,visibleSunOn:d0,billow:J5,still:ma,halve:e=>{me?Ai(e,1024):Be&&_e.get("sky")==="half"&&Ai(e,1024)}});fa.push(Gt.panoTex);Gt.billowTex&&fa.push(Gt.billowTex);Xc.value=Gt.panoTex;window.SKY=Gt;var y2=Th({canvas:he.domElement}),{camera:ue,controls:m0,heroFov:w2,HORIZON:p0,applyHorizon:$s,LOOKAT:Cs,setCamMode:b2,restoreHero:h0,restoreDefault:_2}=y2,v0=e=>(...t)=>(qe.release(),e(...t));window.LOOKAT=v0(Cs);window.restoreHero=v0(h0);window.restoreDefault=v0(_2);var{COLLIDE:co,groundY:at,registerBox:$h,registerLine:eg,buildGroundGrid:tg,collideCamera:S2}=uh({camera:ue,grid:Pn.island}),or=Zp({groundY:at});window.COLLIDE=co;window.groundY=at;var Ro=dh({camera:ue,controls:m0,groundY:at,locked:()=>Ce.pending,canvas:he.domElement,hud:document.getElementById("hud"),stickEl:document.getElementById("stick"),collideCamera:(e,t)=>{qe.holds()||S2(e,t)},fov0:w2(innerWidth/innerHeight),touchFirst:no,onHeroKey:()=>{qe.release(),h0()}});y2.bindFly(Ro);var{FLY:Wt,MOVE:Yc,fly:E2,walk:M2}=Ro;await new Promise(e=>setTimeout(e,0));var qt=Wu({scene:xe,camera:ue,groundY:at,still:ma,lightTier:me,wind:()=>ht.gust.value});window.LIFE=qt;await new Promise(e=>setTimeout(e,0));var k2=[],$r=null,Fc=(e,...t)=>{$r?$r[e](...t):k2.push([e,t])},og=()=>xt(()=>import("./songbird-SZHBEV47.js"),"the goldfinch").then(async({createSongbird:e})=>{let t=e({scene:xe,camera:ue,groundY:at,obstacles:co,still:_e.has("capture"),calm:ma&&!_e.has("capture"),sunward:Yr,visitor:()=>({seated:qe.state==="seated"&&!qe.place||rt?.seated,indoors:!!window.HOUSE_WALK?.walking,free:da.state==="done"}),hour:()=>mo?.dark?1:0});for(let[n,o]of k2)t[n](...o);t.root.visible=t.shade.visible=!1;{let n=[];for(let o of[t.root,t.shade])o.traverse(a=>a.isMesh&&n.push(a));await _t.prepare(xe,ue,n)}window.SONGBIRD=$r=t}).catch(e=>console.warn("the goldfinch did not come",e));window.MOVE=Yc;var z2=()=>Ro.KEYS.w||Ro.KEYS.a||Ro.KEYS.s||Ro.KEYS.d||!!(Yc.f||Yc.r),qe=Hh({camera:ue,canvas:he.domElement,FLY:Wt,groundY:at,trunk:()=>co.trunk,moving:z2,enabled:()=>da.state==="done"&&Wt.on&&!Ce.pending,lens:(e,t,n)=>{p0.hold=1-e;{let o=window.HOUSE_WALK?.within?.08:co.close?kc:1.5;ue.near=o+(n-o)*Math.min(1,e*2.4)}ue.fov=Wt.fov0+(t-Wt.fov0)*e,$s()},onChange:e=>{document.body.classList.toggle("seated",e),qe.place?(qe.place.dim(e),ag()):ng(e)}});Be&&(window.OPENING=da,window.SEAT=qe);var mo=null,Zc=null;function ng(e){mo?mo.sit(e):e&&x0()}function x0(){return Wn?Zc||=xt(()=>import("./hours-LDSVMPSP.js"),"the hours").then(({createHours:e})=>{let t=[];return xe.traverse(n=>{n.material?.name?.startsWith(se.prefixes.houseWindow)&&n.geometry.attributes.position.count===4&&t.push(n)}),e({renderer:he,scene:xe,camera:ue,sky:Gt,sea:uo,sun:Nn,oilSun:st,shadow:Pe,post:_t,seat:qe,groundY:at,panes:t,home:xe.getObjectByName(se.nodes.house),house:()=>window.HOUSE_WALK,warpAt:Jt.has("warp")?n=>N2(n,Ur):null,life:qt,phone:me,still:ma})}).then(e=>(mo=e,Be&&(window.HOURS=e),e.sit(!qe.place&&(qe.state==="in"||qe.state==="seated")),e)).catch(e=>{Zc=null,console.warn("the hours did not load",e)}):null}var Fs=null,jh=null;function ag(){let e=qe.place;Wn&&(jh||=xt(()=>import("./loft-sights-VCDZOIAS.js"),"the loft's sights").then(({createLoftSights:t})=>{Fs=t({renderer:he,scene:xe,camera:ue,sea:uo,post:_t,groundY:at,still:ma,pose:e.pose(innerWidth/innerHeight),hour:()=>mo?.turn??0,sails:()=>((mo?.on?mo.U.uDrift.value:0)+Gt.shift.value)*2*Math.PI,swell:Gt.grown,plate:Gt.panoTex,phone:me}),Be&&(window.LOFTDAY=Fs)}).catch(t=>{jh=null,console.warn("the loft's sights did not load",t)}))}var Ic=null,Kh=!1,qc=null,Xh=!1;function rg(){let e=window.HOUSE_WALK?.foot>2.6;e&&!Xh&&(Xh=!0,xt(()=>import("./loft-seat-4GP2ZGKX.js"),"the seat in the loft").then(o=>{qc=o.loftSeat({walk:window.HOUSE_WALK,still:ma,free:()=>da.state==="done"&&!Ce.pending,taken:()=>!!rt?.busy||Wo().asks}),Be&&(window.LOFTSEAT=qc)}).catch(o=>console.warn("no cushions to sit on",o)));let t=qe.place||(e?qc:null),n=(t||qe).far(ue.position);if(!t&&n<16&&!Zc&&qe.ready()&&!_e.has("capture")&&x0(),Ic)return Ic.near(n,t,ue.position);Kh||!(t||n<16&&qe.ready())||(Kh=!0,xt(()=>import("./bench-prompt-CTMAQKX2.js"),"the words by the bench").then(({createBenchPrompt:o})=>{Ic=o({seat:qe,touch:no,taken:()=>!!rt?.busy||!!window.HOUSE_WALK?.walking||Wo().asks||!!document.querySelector(".seat-chip.on")})}).catch(o=>console.warn("no words by the bench",o)))}var Qc=!1,Jc=xm({camera:ue,fly:Wt,free:()=>da.state==="done"&&Wt.on&&qe.state==="free"&&!rt?.busy&&!Ce.pending&&!window.SCROLL?.busy&&!window.HOUSE_WALK?.guiding&&!window.HOUSE_WALK?.climbing}),Hs=null,Ws=null,Vo=null,ks=[],Tt=[qt.insects.mesh,qt.insects.wings],e0,t0=[],sa=null,zs=null,pn=Dn({at:38,back:32}),qr=Dn({at:54,back:51}),L2=Dn({at:34,back:28}),Ns=Dn(me?{at:45,back:40}:{at:90,back:80}),Go=me&&xn&&!_e.has("fulldetail")?[]:null,ig=me&&xn&&!_e.has("fulldetail"),la=!me&&xn&&!(Be&&_e.get("mirrorlod")==="0")?[]:null,Ls=la?Ph({camera:ue,knobs:Oe}):null,Yh=[.003,.01],T2=la?Dn({at:1/0,back:-1/0}):null,js=me&&!_e.has("fullmeadow"),Qt=[],uo=null,Wn=null,R2=Wi(2.45,tr),{WIND:ht,Wind:jr,Grass:bt,Cloth:Ie}=Ah({islandTop:R2,clothWorkerUrl:new URL("./cloth-worker.js?v="+fo,import.meta.url).href,syncCloth:_e.has("syncCloth"),field:me?[96,48]:[160,80]});Ie.eye=ue.position;Ie.start();var{Tree:Rt,TREE_VOLUME:sg,BARK_DECL:lg,BARK_GIRTH:cg}=kh({wind:()=>jr,collide:co}),fg=m2.crown,ug=m2.foot,dg={value:new jt(.269,.1863,.1262)},Zh=null,Uo=null,A2=null,Is=null,Kr=Up(me?{keep:.4,mirrorKeep:.3,scale:1.38,mirrorScale:1.38,far:{keep:.22,from:28,to:44,scale:1.4}}:{keep:1,mirrorKeep:.56,scale:1.1,mirrorScale:1.75}),Ks={value:me?.06:.25},ua={value:new Se(me?6:5,me?60:38)},Xr={value:me?.2:1},D2={value:me?2.04:1e3},Xs={value:me?.26:0};zi({near:Xr.value,far:Ks.value,from:ua.value.x,to:ua.value.y,feet:Xs.value});var Ys=m1[me?"phone":"desk"],B2={value:new Se(...Ys.bare)},H2={value:new Ze(...Ys.kin)},mg={value:new Se(...Ys.rise)};sl(Ys.bare);me&&(ll.eye=15);Be&&(window.NEARGRASS={BARE:B2,KIN:H2,setBare:sl,near:e=>{Xr.value=e,zi({near:e,far:Ks.value,from:ua.value.x,to:ua.value.y,feet:Xs.value})}});var hn=me?Dn({at:80,back:65}):null,Za=me?Dn({at:1/0,back:-1/0}):null,Fr=null,Gr=qh(_e.has("capture"));window.CROWN=Uo;Be&&(window.CROWNVIEW={get view(){return Is},K:De});var Hn={level:{value:.02}};Nm(r2,Hn.level);var Ur=new Ye,st=Yr,Pe={map:{value:null},near:{value:null},matrix:{value:new Te},size:{value:new Se(2048,2048)},on:{value:0},lite:{value:me&&!_e.has("fulldetail")&&!(Be&&_e.get("shlite")==="0")?1:0}},W2={value:0},qs={value:1},g0={value:me?.35:.25},o0={c:{value:new K},h:{value:new K(1,1,1)}},Qa=null,zo={c:{value:new Ze(0,0,1,0)},half:{value:new Se(0,0)},hc:{value:new Ze(0,0,1,0)},hh:{value:new Se(0,0)}};function N2(e,t){let n=[.6436,-.7654],o=[-.7654,-.6436],a=e.x+1.75,i=e.z+4.387,r=a*n[0]+i*n[1],s=a*o[0]+i*o[1],p=t.max.y-t.min.y,x=Math.min(1,Math.max(0,(e.y-t.min.y)/p)),d=(g,v,w)=>{let _=Math.min(1,Math.max(0,(w-g)/(v-g)));return _*_*(3-2*_)},c=r/6.87,f=s/4.63,l=g=>Math.min(1.2,Math.max(-1.2,g)),u=-.16*(1-c*c)*d(.45,1,x)+.045*Math.sin(c*5.1+1.3)*d(.4,.62,x),b=.055*x*(.6+.4*Math.sin(c*2.3+.7))*l(f),h=.04*x*(.6+.4*Math.sin(f*2.9+2.1))*l(c),S=o[0]*b+n[0]*h+.018*Math.sin(e.y*1.7+r*.9)*x,y=o[1]*b+n[1]*h+.018*Math.sin(e.y*1.3+s*1.1)*x;return new K(S,u,y)}var pg={value:Jn.points.slice(0,-1).map((e,t)=>new Ze(...e,...Jn.points[t+1]))},hg=`
  varying vec2 vEntryRest;
  varying float vBladeH;

  uniform mat4 uShMatrix;
  varying vec4 vShCoord;
  ${Mr}
  ${Yi}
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
  const float ISLAND_TOP = ${R2.toFixed(2)};
  float whash(vec2 p){ return fract(sin(dot(p, vec2(127.1,311.7)))*43758.5453); }
  float wnoise(vec2 p){
    vec2 i = floor(p), f = fract(p);
    f = f*f*(3.0-2.0*f);
    return mix(mix(whash(i), whash(i+vec2(1,0)), f.x),
               mix(whash(i+vec2(0,1)), whash(i+vec2(1,1)), f.x), f.y);
  }

  float stw(float x){ float t = abs(fract(x + 0.5) * 2.0 - 1.0); return t * t * (3.0 - 2.0 * t); }
`,Qh=`varying float vBladeSide, vBladeNear, vBladeAlong, vGust; varying vec3 vBladeW, vDeep;
`,vg=`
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
  #endif`,xg=me?`
  vDeep=mix(mix(vec3(1.14,1.16,1.12),vec3(.68,.74,.74),clamp(vBladeH,0.,1.)),vec3(.90,.92,.93),smoothstep(45.,110.,length(cameraPosition.xz-vEntryRest)))*mix(mix(vec3(.38,.58,.54),vec3(1.10,1.24,.92),turfMass(vEntryRest,.10)),vec3(1.),smoothstep(58.,86.,length(cameraPosition.xz-vEntryRest)));`:`
  { float off_=length(cameraPosition.xz-vEntryRest), near_=1.-smoothstep(16.,40.,off_), here_=1.-smoothstep(58.,86.,off_); vDeep=vec3(.90,.92,.93);
  if(near_>0.){ vec2 q=vEntryRest; float hill=turfMass(q,.10), open_=smoothstep(.02,mix(.92,.56,hill),clamp(vBladeH,0.,1.));
    vDeep=mix(vDeep,mix(mix(mix(vec3(.66,.78,.84),vec3(.38,.51,.58),hill),vec3(.94,.97,.97),smoothstep(.22,.46,(cameraPosition.y-1.)/max(off_,1.))),mix(vec3(.96,.98,.97),vec3(1.04,1.06,1.03),hill),open_)*mix(.93,1.06,smoothstep(4.,27.,off_)),near_); }
  if(here_>0.){ float mass_=turfMass(vEntryRest,.10); vDeep*=mix(vec3(1.),mix(vec3(.38,.58,.54),vec3(1.44,1.48,.95),mass_)*turfAir(vEntryRest,mass_),here_); } }`,gg=`
  { float off_=length(cameraPosition.xz-vEntryRest), above_=smoothstep(.10,.26,(cameraPosition.y-3.4)/max(off_,6.)); vDeep*=mix(1.,${me?".75":".93"}/mix(.74,1.24,clamp(vBladeH,0.,1.)),above_); }`,yg="diffuseColor.rgb *= 1. + vGust * vec3(.62, .52, .30) * (.30 + .70 * smoothstep(.10, .80, vBladeH));";function Xa(e,t,n=!1,o=[1,1,1],a=!1,i=!1,r=!1,s=null){let[p,x,d]=o.map(c=>c.toFixed(4));e.onBeforeCompile=c=>{if((t==="blade"||t==="tree")&&(c.uniforms.uGardenBrush=Xo()),c.uniforms.uWt=ht.t,t==="blade"&&(c.uniforms.uWindMean=ht.spd,c.uniforms.uGustDir=ht.gust,c.vertexShader=`uniform float uWindMean; uniform vec3 uGustDir;
`+c.vertexShader),t==="tree"&&s&&Object.assign(c.uniforms,s),c.uniforms.uMirror=W2,c.uniforms.uLod=qs,c.uniforms.uLodFar=Ks,c.uniforms.uLodNear=Xr,c.uniforms.uLodFeet=Xs,c.uniforms.uLodRamp=ua,c.uniforms.uWidenMax=D2,c.uniforms.uBare=B2,c.uniforms.uKin=H2,c.uniforms.uRise=mg,c.uniforms.uMirrorKeep=g0,c.uniforms.uMirrorScale=v1,c.uniforms.uStepC=zo.c,c.uniforms.uStepHalf=zo.half,c.uniforms.uHouseC=zo.hc,c.uniforms.uHouseHalf=zo.hh,Je&&t==="blade"&&(Object.assign(c.uniforms,Je.uniforms),c.vertexShader=bn+Zo+vi+c.vertexShader,c.fragmentShader=bn+Zo+c.fragmentShader),t==="tree"&&(c.vertexShader=c.vertexShader.replace("#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )","#if 1")),t==="tree"&&n&&(c.vertexShader=ud+c.vertexShader.replace("#include <beginnormal_vertex>",`#include <beginnormal_vertex>
 objectNormal=leafMotion()*objectNormal;`)),t==="tree"&&(c.vertexShader=Nu+c.vertexShader.replace("#include <defaultnormal_vertex>",`objectNormal=trunkRotation(treeAnchor(${n?"_leaf_pivot":"position"}).y)*boughRotation()*shootRotation()*objectNormal;
#include <defaultnormal_vertex>`)),t==="blade"&&n&&(c.vertexShader=`#define HAS_HEIGHT
attribute float _height;
`+c.vertexShader),t==="cut"){let f=me?`#define SHADE_AT_POINTS
`:"";c.uniforms.uGustDir=ht.gust,c.vertexShader=f+(f&&Fa)+Vo.CUT_VERT+c.vertexShader,Je&&(c.uniforms.uHourAt=Je.uniforms.uHourAt),c.fragmentShader=f+Vo.CUT_FRAG+Vo.CUT_GLSL+c.fragmentShader.replace("#include <map_fragment>","")}t==="blade"&&a&&(c.vertexShader=`#define HAS_PHASE
attribute float _phase;
`+c.vertexShader),t==="blade"&&i&&r?(c.vertexShader=`#define HAS_ROOT
#define ROOT_REL
attribute vec4 _root3q;
uniform vec3 uRootC, uRootH;
#define _root3 (uRootC + uRootH * _root3q.xyz)
#define _root (_root3.xz)
`+c.vertexShader,c.uniforms.uRootC=o0.c,c.uniforms.uRootH=o0.h,c.vertexShader=c.vertexShader.replace("attribute float _height;",`attribute vec4 _height4;
#define _height (_height4.x)`)):t==="blade"&&i&&(c.vertexShader=`#define HAS_ROOT
attribute vec2 _root;
`+c.vertexShader),c.uniforms.uGrassLean=bt.uLean,c.uniforms.uGrassFlut=bt.uFlut,c.uniforms.uGrassTex=bt.uTex,c.uniforms.uGrassMin=bt.uMin,c.uniforms.uGrassSize=bt.uSize,c.uniforms.uTrunk=Rt.uTrunk,c.uniforms.uBranch=Rt.uBranch,t==="tree"&&(c.uniforms.uGustDir=ht.gust),c.uniforms.uTreeBase=Rt.uBase,c.uniforms.uTreeH=Rt.uHeight,c.uniforms.uFlutter=Rt.uFlutter,c.uniforms.uTreeC=Rt.uCentre,c.uniforms.uTreeW=Rt.uWidth,c.uniforms.uLeafScale=Kr.uniforms.uLeafScale,c.uniforms.uShMatrix=Pe.matrix,c.uniforms.uShMap=Pe.map,c.uniforms.uShNear=Pe.near,c.uniforms.uShSize=Pe.size,c.uniforms.uShOn=Pe.on,c.uniforms.uShLite=Pe.lite,(t==="blade"||t==="cut")&&(Object.assign(c.uniforms,or.uniforms),c.vertexShader=`#define HAS_PART
`+xs()+c.vertexShader),t==="blade"&&(c.uniforms.uBladeSun=st,c.vertexShader=`#ifndef BLADE_FAR
#define BLADE_NEAR
#endif
`+Qh+Fa+c.vertexShader,c.fragmentShader=Qh+`uniform vec3 uBladeSun;
#ifdef SHADE_AT_POINTS
varying float vShade;
#endif
`+c.fragmentShader),t!=="tree"&&(c.uniforms.uRearEntry=pg,c.uniforms.uRearEntryBounds={value:new Ze(Math.min(...Jn.points.map(f=>f[0]))-.6,Math.min(...Jn.points.map(f=>f[1]))-.6,Math.max(...Jn.points.map(f=>f[0]))+.6,Math.max(...Jn.points.map(f=>f[1]))+.6)},c.vertexShader=`uniform vec4 uRearEntry[8];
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
         ${vg}
         diffuseColor.rgb*=vDeep;
         ${yg}
         `:""} ${t==="cut"?"":`{
#ifdef SHADE_AT_POINTS
 float msh = vShade;
#else
 float msh = meadowShadow();
#endif
 diffuseColor.rgb *= sceneTurfLight(msh) * sceneTurfTint(msh); ${t==="blade"?"diffuseColor.rgb = sceneTurfSoft(diffuseColor.rgb);":""} }`}`)),c.vertexShader=hg+c.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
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

        vBladeAlong=length(transformed*vec3(${p}, ${x}, ${d}))*(1.+.78*(1.-hem));
        #endif
        #ifdef LOOK_GROUND
        transformed.y += footSink / ${x};
        #endif
        transformed += _root3 / vec3(${p}, ${x}, ${d});
        #endif
        vec3 wpos = (modelMatrix * vec4(transformed, 1.0)).xyz;
        vEntryRest = wpos.xz;
        ${t==="tree"?`vec3 anchor=treeAnchor(${n?"_leaf_pivot":"wpos"});
             ${n?"transformed.xyz = _leaf_pivot + 1.06 * uLeafScale * (leafMotion()*(wpos-_leaf_pivot));":""}
             transformed.xyz=moveTrunk(moveBranch(transformed.xyz),anchor);`:`vec4 fld = texture2D(uGrassTex, (wpos.xz - uGrassMin) / uGrassSize);
             vec2 lean = fld.rg;
             float spd = fld.b;





             ${t==="cut"?Vo.cutSway(p,x,d):`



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
                 transformed.y-=hf*.72*.78*compressed/${x};
                 hf*=1.-.78*compressed;

                 vec2 homeDelta=wpos.xz-vec2(-1.75014,-4.38657);
                 vec2 homeLocal=vec2(dot(homeDelta,vec2(.6436,-.7654)),dot(homeDelta,vec2(-.7654,-.6436)));
                 vec2 outside=max(abs(homeLocal)-vec2(6.45,4.26),vec2(0.));
                 float foundation=1.-smoothstep(.25,2.4,length(outside));
                 transformed.y-=hf*.72*.43*foundation/${x};
                 hf*=1.-.43*foundation;
                 #endif
                 vBladeH = hf;
                 ${t==="blade"?xg+gg:""}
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
                   keep = mix(1.0, mix(uLodFeet, keep, smoothstep(${il[0].toFixed(1)}, ${il[1].toFixed(1)}, lodDist)), uLod);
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


                 float grow = uMirror < .5 || fade>0. ? smoothstep(0., max(.0001,min(fade,${me?".36":".18"}*keep)), keep-r1) : 1.;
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
                 transformed.x += fromRoot.x / ${p};
                 transformed.z += fromRoot.y / ${d};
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
                 transformed.y -= (hgt - sqrt(max(hgt * hgt - dot(dspW, dspW), 0.0))) / ${x};
                 vec2 dsp = dspW / vec2(${p}, ${d});`}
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
      }`)},t==="blade"&&(e.alphaToCoverage=!0),e.needsUpdate=!0}var Zs=Math.min(2,Math.max(1,Math.floor((navigator.hardwareConcurrency||4)/4)));Lo.useWorkers?.(Zs);var n0=1,wg=()=>{n0++===0&&Lo.useWorkers?.(Zs);let e=!0;return()=>{e&&--n0===0&&Lo.useWorkers?.(0),e=!1}},P2=new MessageChannel,O2=[];P2.port1.onmessage=()=>O2.shift()();var Bn=()=>new Promise(e=>{O2.push(e),P2.port2.postMessage(0)}),a0=0,Ts=async e=>{performance.now()-a0<4||(e&&wt(e),await Bn(),a0=performance.now())},be={t0:$5,tiles:0};if(Be){let e=(t,n,o)=>{let a=t[n];a&&(t[n]=function(...i){let r=performance.now();be[o+"First"]||(be[o+"First"]=r),be[o+"N"]=(be[o+"N"]||0)+1;let s=a.apply(this,i);return s&&s.then?s.then(p=>(be[o+"Last"]=performance.now(),p)):s})};e(Lo,"decodeGltfBufferAsync","meshopt"),e(window,"createImageBitmap","bitmap")}var Gs=new mi().setMeshoptDecoder(Lo),Ja=p2?await h2(f0,K5):null;Ja&&(Gs.setKTX2Loader(Ja),Ja.init&&Lf(Ja));var je=_e.get("fish")!=="0"?Kf({scene:xe,light:e=>Eo(e,st,Pe,Mt)}):null;je&&Tt.push(je.group);var rt=null,bg=Be&&_e.has("meadowrest")&&!Us&&!js,C2=js&&!Us?q5():{url:G5,abs:U5},F2=()=>Promise.all([Mi({...C2,cache:"background"},()=>{}),bg?Mi({url:V5,abs:l2,cache:"background"},()=>{}):null]);async function Jh([e,t],n){be.meadowFetched=performance.now();let o={rest:t,twins:t?0:js?us:65536,workerUrl:new URL("./meadow-worker.js?v="+fo,import.meta.url).href,workers:n},a=Us?Gs:new mi().register(i=>o.plugin=new ys(i,o));try{let i=await a.parseAsync(e,"./");return o.plugin&&(be.meadowDecode=Math.round(o.plugin.ms)),be.meadowParsed=performance.now(),i}finally{o.rest=null}}var Rs,er=null;c2.then(()=>{er=F2(),er.catch(()=>{})});var Ps=await c0;c0=null;wt({type:"stage",stage:"decoding"});be.fetched=performance.now();Ps&&(l0(),await c2);Ps&&Gs.parse(Ps,"./",async e=>{Ps=null,be.parsed=performance.now(),!Us&&typeof Worker<"u"&&navigator.hardwareConcurrency>=4&&(navigator.deviceMemory||4)>=4&&!_e.has("interior")&&!navigator.connection?.saveData&&(Rs=er.then(m=>Jh(m,1)),Rs.catch(()=>{}),er=null),await I5,wt({type:"stage",stage:"building",frac:0}),await Bn();let t=e.scene;e=null,Pu(t,Ae,tr);let n=t.getObjectByName(se.nodes.house);n?.updateWorldMatrix(!0,!1);let o=n?.matrixWorld.clone().invert().elements,a={},i=new Map;{let m=[];t.traverse(E=>{E.isMesh&&E.userData.lodOf!==void 0&&m.push(E)});for(let E of m){let M=i.get(E.userData.lodOf)||{};E.userData.error?(M.fine||=[]).push({error:E.userData.error,index:E.geometry.index}):M[E.userData.lodLevel]=E.geometry.index,i.set(E.userData.lodOf,M),E.removeFromParent()}m.length&&console.info(`phone levels: ${i.size} meshes baked in the file - no simplifier`)}let r=m=>{let E=m;for(;E.parent;)E=E.parent;return E},s=async m=>{if(!m.isMesh)return;let E=m.geometry.userData&&m.geometry.userData.quant;if(E&&!m.geometry.userData.dequantized){m.geometry.userData.dequantized=!0;let Z=performance.now();for(let[te,ne]of Object.entries(E)){let ve=performance.now(),X=te==="POSITION"?"position":te==="TEXCOORD_0"?"uv":te.startsWith("TEXCOORD_")?"uv"+te.slice(9):te.toLowerCase(),Y=m.geometry.attributes[X];if(!Y)continue;let ee=Y.isInterleavedBufferAttribute?Y.data.array:Y.array;if(!(ee instanceof Int16Array))continue;let Q=Y.itemSize,ce=Y.count,pe=new Float32Array(ce*Q),ge=Y.isInterleavedBufferAttribute?Y.data.stride:Q,de=Y.isInterleavedBufferAttribute?Y.offset:0,j=ne.c,oe=ne.h.map(ie=>ie/32767);for(let ie=0;ie<ce;ie+=16384){ie&&await Ts();let ke=Math.min(ce,ie+16384);for(let ye=ie,He=de+ie*ge;ye<ke;ye++,He+=ge)for(let Le=0;Le<Q;Le++){let Ee=ee[He+Le];pe[ye*Q+Le]=j[Le]+oe[Le]*(Ee<-32767?-32767:Ee)}}m.geometry.setAttribute(X,new we(pe,Q)),Be&&(be.dequantDetail=be.dequantDetail||[]).push([m.name,te,+(performance.now()-ve).toFixed(1),Y.isInterleavedBufferAttribute?"IL":"BA"])}let J=m.material?.name;if(J===se.materials.houseRoofBoards&&wd(m.geometry.attributes.position),J===se.materials.houseRoofBoards&&(jd(m.geometry),$d(m.geometry)),(J===se.materials.houseRoofBoards||J===se.materials.houseRoofEdgeTrim||J?.startsWith(se.prefixes.housePlaster))&&Vd(m.geometry.attributes.position),J?.startsWith(se.prefixes.housePlaster)){let te=sm(m.geometry);Be&&te&&(be.posts=te),im(m.geometry,we)}let re=performance.now();m.geometry.boundingBox=null,m.geometry.boundingSphere=null,m.geometry.attributes._tree_id||m.geometry.computeBoundingSphere(),Be&&(be.dequant=be.dequant||[]).push([m.name,Math.round(performance.now()-Z),"sphere",Math.round(performance.now()-re)])}if(m.material?.name?.endsWith(se.substrings.oil)){if(!Uo){m.visible=!1;return}m.geometry=m.material.name.includes(se.substrings.leaf)?Uo.leaf:Uo.wood;for(let Z=m;Z&&Z!==t;Z=Z.parent)Z.position.set(0,0,0),Z.quaternion.identity(),Z.scale.set(1,1,1),Z.updateMatrix();m.updateWorldMatrix(!0,!1)}if(m.name.includes(se.substrings.clothes)){let Z=m.geometry.attributes.normal;if(Z&&!(Z.array instanceof Float32Array)){let J=new Float32Array(Z.count*3);for(let re=0;re<Z.count;re++)for(let te=0;te<3;te++)J[re*3+te]=Z.getComponent(re,te);m.geometry.setAttribute("normal",new we(J,3))}}if(m.name.includes(se.substrings.bench)){m.position.set(26.8,m.position.y,-2.3),m.updateWorldMatrix(!0,!1),m.geometry.dispose();let Z=m.matrixWorld.elements,J=m.scale;m.geometry=pd(J,me,(re,te)=>at(Z[0]*re/J.x+Z[8]*te/J.z+Z[12],Z[2]*re/J.x+Z[10]*te/J.z+Z[14])-Z[13])}m.name.includes(se.substrings.clothes)&&Gm(m,at),m.material?.name===se.materials.pier&&(m.geometry.dispose(),m.geometry=Im(me)),m.material?.name===se.materials.boat&&(m.geometry.dispose(),m.geometry=Hm(me));let M=m.material,T=M&&(M.emissiveMap||M.map)||null;T&&(T.colorSpace=ho,m.userData.uniformPlaster=!!M?.name?.startsWith(se.prefixes.housePlaster),M?.name?.startsWith(se.prefixes.housePart)&&(T.anisotropy=Math.min(8,he.capabilities.getMaxAnisotropy()))),Jt.has("warp")&&M?.name?.startsWith(se.prefixes.housePart)&&(m.userData.houseWarp=!0,m.updateWorldMatrix(!0,!1),m.geometry.boundingBox||m.geometry.computeBoundingBox(),Ur.union(m.geometry.boundingBox.clone().applyMatrix4(m.matrixWorld))),m.geometry.attributes.color_1&&(m.geometry.setAttribute("color",m.geometry.attributes.color_1),m.geometry.deleteAttribute("color_1"));let R=!!m.geometry.attributes.color,D=!!M?.name?.includes(se.substrings.bark),L=!!M?.name?.includes(se.substrings.leaf),N=!!M?.name?.endsWith(se.substrings.oil)&&(D||L);N&&L&&(T=null);let W=Object.keys(se.pictures).find(Z=>T?.name===se.pictures[Z]);W&&(T=ld(W),T.anisotropy=Math.min(8,he.capabilities.getMaxAnisotropy()));let B=L;if(!B&&M?.name?.includes(se.substrings.petal)){m.visible=!1;return}if(m.name===se.nodes.water){Wn=bh({renderer:he,camera:ue,scene:xe,memoryTier:me,time:ht.t,shadow:Pe,boatWaterline:r2,sun:st,dev:Be&&_e.get("wdev")?_e.get("wdev").split(","):[],ground:Je,seen:Z=>Oe.lakeSeen===!1||Q5(Z,!window.HOUSE_WALK?.ajar&&sa?.from(Z.position)?sa:null),mirror:{MIRROR:W2,MIRROR_KEEP:g0,LOD:qs,knobs:Oe,applyBladeLod:cl,skip:Qt,leaf:Kr,holdFrame:()=>(r0&1)===1,lods:hn||Ls}}),uo=Wn.mesh,m.visible=!1,m.userData.replaced=!0;return}let C=new so({map:T,vertexColors:B||D?R:R&&!T,side:ct,fog:!0});C.name=M?.name||"",M?.name===se.materials.pier&&qm(C,Hn.level),M?.userData.tint&&C.color.setRGB(...M.userData.tint);let I=M?.name===se.materials.housePaintRetint||M?.name===se.materials.houseRearDoor;if((I||M?.name?.startsWith(se.prefixes.houseWindow)&&m.geometry.attributes.position.count===4)&&(m.geometry.boundingBox||m.geometry.computeBoundingBox(),tu(m.geometry.boundingBox,I)),(M?.name===se.materials.boat||M?.name===se.materials.rope)&&Om(C,m,M.name===se.materials.rope),M?.name===se.materials.rope&&Qt.push(m),!T&&!R&&M&&C.color.copy(M.emissive&&M.emissive.getHex()?M.emissive:M.color),B&&(m.renderOrder=1),B&&(m.userData.treeCards=!0),D&&(m.userData.treeBark=!0),M?.name?.startsWith(se.prefixes.houseWindow)){m.geometry.boundingBox||m.geometry.computeBoundingBox();let Z=Q1(m.geometry.boundingBox);m.geometry.attributes.position.count>4&&(C.polygonOffset=!0,C.polygonOffsetFactor=1,C.polygonOffsetUnits=0,m.renderOrder=.5),C.onBeforeCompile=J=>{J.uniforms.uWindowSky=Xc,J.uniforms.uSkyShift=Gt.shift,J.uniforms.uSkyNear=Gt.near,J.uniforms.uVisibleSun=Yr,J.uniforms.uVisibleSunOn=d0;let re=Qi.materials[M.name]||{reflection:1,blur:1};J.uniforms.uGlazing={value:new Se(re.reflection,re.blur)},J.uniforms.uRoomPaint=Vs,J.uniforms.uWoodTile=it,J.uniforms.uDrape={value:Z},J.uniforms.uRoomSettings={value:new Se(re.interior||0,re.roomVariation||0)},J.uniforms.uBlindOpening={value:re.blindOpening||0},J.uniforms.uFrontDaylight={value:re.frontDaylight||0},J.uniforms.uRoomSun=st,J.uniforms.uFrontGlazing={value:re.frontGlazing||0},J.uniforms.uSideCurtains={value:re.sideCurtains||0},J.uniforms.uGlazingLift={value:re.lift||0},J.vertexShader=`varying vec3 vGlassWorld; varying vec3 vGlassNormal; varying vec2 vGlassUv;
`+J.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
          vGlassWorld = (modelMatrix * vec4(position, 1.0)).xyz;
          vGlassNormal = inverseTransformDirection(normalize(normalMatrix * normal), viewMatrix);
          vGlassUv = uv;`),J.fragmentShader=zf+hi+eu+zt+`float wcNoise(vec2 p){ vec2 i=floor(p), f=fract(p); f=f*f*(3.-2.*f); float a=fract(sin(dot(i,vec2(12.9898,78.233)))*43758.5453), b=fract(sin(dot(i+vec2(1.,0.),vec2(12.9898,78.233)))*43758.5453), c=fract(sin(dot(i+vec2(0.,1.),vec2(12.9898,78.233)))*43758.5453), d=fract(sin(dot(i+vec2(1.,1.),vec2(12.9898,78.233)))*43758.5453); return mix(mix(a,b,f.x),mix(c,d,f.x),f.y); }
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
          ${Jt.has("house")?`{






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
            ${J1}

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
          #include <opaque_fragment>`)},C.customProgramCacheKey=()=>"painted-window-glass-v368d",La(C)}m.userData.uniformPlaster&&Gd(C,Ae,Yl,st,Pe,It,Mt);let A=!!M?.name?.startsWith(se.prefixes.houseChimney),H=!!M?.name?.startsWith(se.prefixes.houseFlashing);A&&(m.geometry.dispose(),m.geometry=Ff(me)),(A||H)&&Ld(C,Ae,st,Pe,It,Mt,H);let F=m.name.includes(se.substrings.bench);F&&vd(C,st,Pe,It,Mt);let P=!!M?.name?.startsWith(se.prefixes.houseGarden);if(P&&Vi(C,st,Pe,It,Mt,null,M.name===se.materials.doorStep),M?.name?.startsWith(se.materials.houseSillFlowers)&&(m.visible=!1,m.userData.replaced=!0),m.material=C,m.userData.basic=C,m.userData.oilTree=N,m.userData.keepPainted=P||F||A||H||m.userData.uniformPlaster||R&&!T||!N&&(D||L),ks.push(m),Cd(m.name,M?.name)){if(m.castShadow=!(me&&(D||m.name.includes(se.substrings.clothes))),m.receiveShadow=!0,me&&(D||m.name.includes(se.substrings.clothes))&&Qt.push(m),me&&D&&(m.userData.lightenRatio=.1,m.userData.lightenError=.06),me&&m.name.includes(se.substrings.clothes)&&(m.userData.lightenRatio=.3),m.name.includes(se.substrings.house)?($h(m,co.pad,"house"),qe.addOccluder(m)):m.name.includes(se.substrings.bench)&&$h(m,co.pad),m.name.includes(se.substrings.bench)){let Z=new K(1,0,0).transformDirection(m.matrixWorld),J=new K(0,0,1).transformDirection(m.matrixWorld),re=m.geometry.boundingBox.getCenter(new K).applyMatrix4(m.matrixWorld),te=m.geometry.attributes.position,ne=new K,ve=-1e9;for(let Y=0;Y<te.count;Y++)ve=Math.max(ve,ne.fromBufferAttribute(te,Y).applyMatrix4(m.matrixWorld).y);let X=new Map;for(let Y=0;Y<te.count;Y++){if(ne.fromBufferAttribute(te,Y).applyMatrix4(m.matrixWorld),ne.y<ve-.12)continue;let ee=ne.clone().sub(re).dot(Z),Q=Math.round(ee/.05),ce=X.get(Q);(!ce||ne.y>ce.y)&&X.set(Q,{a:Q*.05,y:ne.y,f:ne.clone().sub(re).dot(J)})}Fc("setPerch",{c:re,along:Z,front:J,bins:[...X.values()].sort((Y,ee)=>Y.a-ee.a)})}else m.name.includes(se.substrings.clothes)&&eg(m,ch,hf);m.name.includes(se.substrings.bench)&&qe.addBench(m)}else m.receiveShadow=!0;if(N&&L&&(m.receiveShadow=!0),m.name===se.nodes.meadow||m.parent?.name===se.nodes.meadow){let Z=r(m).getObjectByName(se.nodes.meadowTable);if(!(Z&&(Z.geometry||Z.children[0]?.geometry))){console.warn("meadow repack: no WEB_meadow_table");return}return gp({o:m,mat:C,name:M?.name,table:Z,meshes:ks,homeInverse:o,groundY:at,ground:Je,footprint:je?.footprint,half:js,maxWidth:D2.value,knobs:Oe,rootQuant:o0,windify:Xa,breathe:Ts,expanded:()=>{be.meadow=performance.now()}})}if(m.name===se.nodes.meadowTable||m.parent?.name===se.nodes.meadowTable){m.visible=!1;return}if(m.parent&&m.parent.name===se.nodes.island&&T){if(Je){let Z=l1(m,o,Pn.island,Hn.level.value,Je.wear);if(Je.wear.stones?.length){let J=a1(Je.wear.stones);Je.uniforms.uWalkStones.value=J.texture,Je.uniforms.uWalkStoneBox.value.copy(J.box)}Eo(Z.material,st,Pe,Mt,{leafy:!0,low:!0}),xe.add(Z),Tt.push(Z)}je&&je.sampleGround(m),co.grid||setTimeout(()=>{co.grid||tg(m)},1500)}else if(m.name===se.nodes.tree||D){Rt.init(Uo.box),co.trunk={x:Yo[0]+.2,z:Yo[2]+.03,r:fh,top:Rt.base+.55*Rt.height};let Z=zl(m.geometry);Xa(C,"tree",!1,[1,1,1],!1,!1,!1,Z);let J=new ii({depthPacking:oi,side:ct});Xa(J,"tree",!1,[1,1,1],!1,!1,!1,Z),J.customProgramCacheKey=()=>"wood-depth-v755";{let re=C.onBeforeCompile;C.onBeforeCompile=te=>{re(te),te.uniforms.uBarkFlat=dg,te.vertexShader=lg+te.vertexShader.replace("#include <project_vertex>",cg+"#include <project_vertex>"),te.fragmentShader=`#define HAS_GIRTH
uniform vec3 uBarkFlat; varying float vGirth;
`+te.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
 diffuseColor.rgb = mix(uBarkFlat, diffuseColor.rgb, smoothstep(0.012, 0.035, vGirth));`)}}m.customDepthMaterial=J}else if(B){let Z=zl(m.geometry);Xa(C,"tree",kl(m.geometry,"_leaf_pivot"),[1,1,1],!1,!1,!1,Z);let J=C.onBeforeCompile;if(C.onBeforeCompile=re=>{J(re),N&&id(re,{volume:sg,sun:st,live:Mt,points:me,read:It,asked:Fa})},N){let re=new ii({depthPacking:oi,side:ct});Xa(re,"tree",kl(m.geometry,"_leaf_pivot"),[1,1,1],!1,!1,!1,Z),re.customProgramCacheKey=()=>"leaf-depth-"+m.name,m.customDepthMaterial=re}C.customProgramCacheKey=()=>"treecards-"+m.name,console.log(`tree cards: ${m.geometry.attributes.position.count} verts, tint ${R?"COLOR_0":"none"}, canopy ${Rt.height.toFixed(1)} m x ${Rt.uWidth.value.toFixed(1)} m`)}else m.name.includes(se.substrings.clothes)&&(I1(C),Ie.pending=m);let G=R&&!T&&!P&&!(M?.name||"").startsWith(se.prefixes.housePart),U=m.userData.uniformPlaster||A||H||F||P||B||G;U||Eo(C,st,Pe,Mt,{wind:m.name===se.nodes.tree||D,turf:m.parent?.name===se.nodes.island,glass:!!M?.name?.startsWith(se.prefixes.houseWindow),roof:M?.name===se.materials.roofPaint1||M?.name===se.materials.roofPaint2,bark:D,soft:m.name.includes(se.substrings.clothes),stiff:me&&m.name.includes(se.substrings.clothes),skim:M?.name===se.materials.boat||M?.name===se.materials.pier,returns:M?.name===se.materials.houseEavesFront,trim:M?.name===se.materials.houseRoofEdgeTrim,houseCentre:new K(...Yl.center),ground:m.parent?.name===se.nodes.island?Je:null,bank:{level:Hn.level,time:ht.t},sward:me,breeze:ht}),m.userData.keepPainted=!0,m.userData.shadowRole={material:M?.name,cast:m.castShadow,receive:m.receiveShadow,response:B?"translucent canopy":G?"meadow":U?"authored sun/fill":"shared sun/fill"};let $=m.geometry.userData.lod&&i.get(m.geometry.userData.lod.id),ae=m.userData.uniformPlaster?"walls":M?.name===se.materials.roofPaint1?"roof":null;if(ae){a[ae]=m;let Z=m.geometry.attributes.position;for(let J of new Set([m.geometry.index,$?.near,$?.far]))J?.array&&E1(J.array,re=>Z.getZ(re)+3.52)}S1(a.roof,a.walls),M?.name===se.materials.ground&&C.side===ct&&(C.side=_0,C.shadowSide=ct,M1(m,C,Ae)),$&&hn?$.near?m.userData.lodPending={near:$.near,far:$.far||null,fine:$.fine}:$.far&&(m.userData.lod={near:m.geometry.index,far:$.far,on:"near"},hn.add(m)):Go&&!$&&!G&&!B&&m.geometry.index&&m.geometry.index.count>=Wc*3&&Go.push(m),la&&!G&&!B&&m!==Ie.pending&&m.geometry.index&&m.geometry.index.count>=Wc*3&&la.push(m)},p=await ba(fg,"the crown's wood");p&&await Lo.ready,Uo=p&&Yu(Xu(Lo,p),{keep:me?Il(he)?De.keep:De.least:1,phone:me});let x=[];t.traverse(m=>{m.isMesh&&x.push(m)});let d=[],c=performance.now();for(let m=0;m<x.length;m++){let E=x[m];performance.now()-c>4&&(wt({type:"stage",stage:"building",frac:m/x.length}),await Bn(),c=performance.now()),a0=performance.now();let M=performance.now();await s(E),Be&&d.push([E.name,Math.round(performance.now()-M)])}Be&&(be.visits=d.sort((m,E)=>E[1]-m[1]).slice(0,8)),be.visited=performance.now(),xe.add(t),Tt.push(t),Ce.doors=(()=>{let m=t.getObjectByName(se.nodes.house);return m?bo.map(E=>m.localToWorld(new K(...E.at))):[]})(),n&&(Ce.view=Wh(n,Et)),Ce.door=Ce.doors[0]||null;{let m=t.getObjectByName(se.nodes.house);if(m){m.updateWorldMatrix(!0,!1);let E=m.matrixWorld.clone().invert(),M=new K;qt.setKeepOut((T,R)=>(M.set(T,m.matrixWorld.elements[13],R).applyMatrix4(E),M.x>-5.3&&M.x<8.32&&M.z>-8.18&&M.z<1.16))}}Xp(Ce,{phone:ig,still:_e.has("capture"),off:_e.has("nohouse"),plain:Gs,ktx2Code:()=>Os?Promise.resolve():jc(),decodeWorkers:wg,letGo:()=>Ro.releaseMovement(),withTextures:async()=>new mi().setMeshoptDecoder(Lo).setKTX2Loader(await h2(Os||jc())),room:()=>({yieldTask:Bn,THREE:Ae,scene:xe,still:Lt,levelsWorker:_e.has("nolevels")?null:new URL("./simplify-worker.js?v="+fo,import.meta.url).href,root:t,collide:co,memoryTier:me,lookat:Cs,pose:_e.get("interior"),renderer:he,camera:ue,fly:Wt,clipAlso:[se.nodes.meadow,se.nodes.island],roof:{box:Ur,names:se}})}),(_e.has("interior")||Be&&_e.has("scroll"))&&Ce.load();let f=()=>{--n0===0&&Lo.useWorkers?.(0),Ja&&Ja.dispose()},l=async()=>{let m=M=>wt({type:"stage",stage:"warming",frac:M}),E;for(let M=0;M<2;M++)try{m(.035),E=await(Rs||(er||F2()).then(T=>Jh(T,Zs)));break}catch(T){console.warn("meadow load",T),await Promise.allSettled([ki(C2.abs),ki(l2)])}finally{Rs=er=null}if(f(),!E){Kp("The meadow could not load.");return}{m(.09);let M=E.scene;E=null,M.userData.terrainProfile!==tr.version&&console.warn("meadow: terrain profile "+M.userData.terrainProfile+" vs the core's "+tr.version);let T=[];M.traverse(R=>{R.isMesh&&T.push(R)});for(let R of T)await Ts(),await s(R);if(m(.19),je&&je.clearMeadow(M,x1),Ea(M,new Set),Qo.length&&!_e.has("capture")){M.updateMatrixWorld(!0);let R=Qo[0].mesh,D=g1().filter(L=>L!==R.material).map(L=>z1(R,L));await Ri(Ae,he,xe,M,D,"meadow",null,L=>m(.19+.19*L)).catch(L=>console.warn("meadow staging",L)),W1(M)}xe.add(M),Tt.push(M),be.meadowReady=performance.now(),d1().then(R=>{R&&console.info(`cache: ${R} old world file${R>1?"s":""} removed`)})}};{let m=null,E=null;if(t.traverse(T=>{T.isMesh&&T.userData.treeBark&&(m=T),T.isMesh&&T.userData.treeCards&&(E=T)}),E&&Uo){let T=Fu(E.geometry,"_leaf_seed");me&&Il(he)?Is=fd(E):A2=ed(E),Kr.attach(E,R=>T.getX(R),!0,Is)}m&&Uo&&(m.userData.lod={near:m.geometry.index,far:Uo.far,on:"near"},pn.add(m),Cc(m,Uo.far));let M=m&&await ba(ug,"the tree's foot");if(M&&(await Lo.ready,Zh=jf(m,$f(Lo,M),me)),m&&!m.castShadow){let T=X1(m.geometry.attributes.position,[31.38,Gf+.5,-3.01],10.5);T&&(xe.add(T),Qt.push(T))}}be.twigs=performance.now(),await Bn();let u=qf(t,se);if(u){if(Jt.has("warp"))for(let m of u.spots)m.add(N2(m,Ur));Fc("setRoof",u.spots,u.yaw)}t.traverse(m=>{m.isMesh&&m.material?.name===se.materials.chimneyFlue&&m.material.color.setHex(1971729)});{let m=t.getObjectByName(se.nodes.house),E=null;if(t.traverse(M=>{M.isMesh&&M.material?.name===se.materials.doorStep&&(E=M)}),m){m.updateWorldMatrix(!0,!1);let M,T,R=[];m.traverse(P=>{P.material?.name?.startsWith(se.prefixes.houseWindow)&&P.geometry.attributes.position.count===4&&R.push(P),P.material?.name===se.materials.houseRearDoor&&(M=P),P.material?.name===se.materials.housePaintRetint&&(T=P)}),Sp(t,se,m);let D=Md(),L=zs=C1();for(let P of[D,L])Vi(P.material,st,Pe,It,Mt,null,P===L),P.userData.houseWarp=!0,P.castShadow=!0,P.userData.keepPainted=!0,m.add(P),pn.add(P);D.userData.seenThrough=()=>!!window.HOUSE_WALK?.ajar,kd(D.material);let N=P=>Eo(P,st,Pe,Mt);Kd(Ae,N,m,R,!0);{let P=m.getObjectByName("window_beads");P&&kr(P.geometry)}[T,M].forEach((P,G)=>{if(P)for(let U of nm(P,bo[G],N,m,{uWindowSky:Xc,uSkyShift:Gt.shift,uSkyNear:Gt.near}))Za?.add(U)});let{w:W,d:B}=_i,C=m.localToWorld(new K(_i.x,0,_i.z)),I=new K(1,0,0).transformDirection(m.matrixWorld),A=new K(0,0,1).transformDirection(m.matrixWorld),H=new Se(I.x,I.z).normalize();zo.c.value.set(C.x,C.z,H.x,H.y),zo.half.value.set(W/2+.06,B/2+.06),Je&&(Je.uniforms.uStoneFrame.value.copy(zo.c.value),Je.uniforms.uStoneHalf.value.set(W/2,B/2));let F=m.localToWorld(new K((Et.x[0]+Et.x[1])/2,0,(Et.z[0]+Et.z[1])/2));zo.hc.value.set(F.x,F.z,H.x,H.y),zo.hh.value.set((Et.x[1]-Et.x[0])/2-.42,(Et.z[1]-Et.z[0])/2-.42),Je&&(Je.uniforms.uHomeFrame.value.copy(zo.hc.value),Je.uniforms.uHomeHalf.value.copy(zo.hh.value)),E&&rm({planks:E,house:m,slab:{w:W,d:B,at:C,x:I,z:A},light:P=>Vi(P,st,Pe,It,Mt),rear:bo.find(P=>P.tint&&P.frame===se.materials.doorStep)})}}Be&&console.info("shadow audit "+JSON.stringify(ks.map(m=>({name:m.name,...m.userData.shadowRole,movingDepth:!!m.customDepthMaterial}))));{let m=t.getObjectByName(se.nodes.island),E=new Ye().setFromObject(m||t);bt.init(E)}if(window.S=xe,window.RENDERER=he,window.CAM=ue,window.CTRL=m0,window.PHYS={Wind:jr,Grass:bt,Tree:Rt,Cloth:Ie,Part:or},U2(!0),be.halve0=performance.now(),me){let m=[];dl(xe,E=>m.push(E),fa);for(let E of m)Ai(E,1024)&&await Ts()}be.halve=performance.now();let b=Go&&Go.length?Ch(xe,Go):[],h=la&&la.length?Ms(la):null,S=m=>!!m.material?.name?.includes(se.substrings.bark),y=m=>!!m.userData.sashRanges||(m.name===se.nodes.island||m.parent?.name===se.nodes.island)&&!m.userData.lod?.far||!!m.geometry.attributes._leaf_pivot||!!m.geometry.attributes._root3q||m===Ie.mesh||m===Ie.pending;if(hn&&xn&&!_e.has("fulldetail")){Fr=Pc(Cr(xe,1500,y));for(let{o:m}of Fr)(S(m)||m.name===se.nodes.island||m.parent?.name===se.nodes.island)&&(m.userData.keepThin=0)}let g=m=>!(m.userData.sashRanges||m.userData.lod||m.userData.within||Hr(m,se)>.25||m.name.includes(se.substrings.bench)||["_leaf_pivot","_root3q","_flower_root"].some(E=>m.geometry.attributes[E])||m===Ie.mesh||m===Ie.pending),v=Ls?Ms(Cr(xe,Hc,m=>!g(m))):null;e0=b1(ks,se),t0=[...e0],zs&&(zs.geometry.computeBoundingBox(),t0.push({mesh:zs,drift:.35}));{let m=t.getObjectByName(se.nodes.house);m&&(m.updateWorldMatrix(!0,!1),sa=yi(m.matrixWorld))}xe.traverse(m=>{let E=Hr(m,se);E&&Lt.add(m,E)});let w=Ea(xe,new Set([(Ie.mesh||Ie.pending)&&(Ie.mesh||Ie.pending).geometry,...b.map(m=>m.geometry)]));if(console.info(`memory: ${(w/1048576).toFixed(0)} MB of CPU geometry copies released after upload`),be.release=performance.now(),Jt.has("warp")){let m=Ur,E={uHB0:{value:m.min.clone()},uHB1:{value:m.max.clone()}},M=R=>{Object.assign(R.uniforms,E);let D=/uniform mat4 uShMatrix/.test(R.vertexShader)&&/vShCoord\s*=/.test(R.vertexShader);R.vertexShader=`uniform vec3 uHB0, uHB1;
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
          #include <project_vertex>`)},T=R=>{if(R.userData.warped)return;R.userData.warped=!0;let D=R.onBeforeCompile,L=R.customProgramCacheKey.bind(R);R.onBeforeCompile=(N,W)=>{D&&D(N,W),M(N)},R.customProgramCacheKey=()=>L()+"-warp",R.needsUpdate=!0};xe.traverse(R=>{if(!(!R.isMesh||!R.userData.houseWarp)){for(let D of Array.isArray(R.material)?R.material:[R.material])T(D);R.castShadow&&(R.customDepthMaterial?T(R.customDepthMaterial):(R.customDepthMaterial=new ii({depthPacking:oi}),T(R.customDepthMaterial),R.userData.shadowStatic=!0))}})}let _=Zh;_&&(xe.add(_),Tt.push(_),Lt.add(_,1),pn.add(_));let k=null,z=null;if(Je&&Jt.has("grass")){let m=c1(at,bt,o,je?.footprint,Pn.island);if(Eo(m.material,st,Pe,Mt,{leafy:!0}),xe.add(m),Tt.push(m),Lt.add(m,Hr(m,se)),z=xt(()=>import("./walk-plants-R2TZIYQA.js"),"the grass along the walk",3).catch(E=>(console.warn("the grass along the walk did not load",E),null)),_e.get("turf")!=="0"){let E=Je.uniforms.uGroundBox.value;Qa=ah(me?"phone":"desk",{...Je.uniforms,...or.uniforms,uGardenBrush:Xo(),uTurfSun:st,uWt:ht.t,uWindMean:ht.spd,uGustDir:ht.gust,uGrassLean:bt.uLean,uGrassFlut:bt.uFlut,uGrassTex:bt.uTex,uGrassMin:bt.uMin,uGrassSize:bt.uSize,uShMatrix:Pe.matrix,uShMap:Pe.map,uShNear:Pe.near,uShSize:Pe.size,uShOn:Pe.on,uShLite:Pe.lite},nh(E,at,(M,T)=>Si(M,T,o,je?.footprint)),E),xe.add(Qa.group),Tt.push(Qa.group),Be&&(window.TURF=Qa)}o&&(k=xt(()=>import("./door-corner-BC4FCABF.js"),"the flowers by the door",3).catch(E=>(console.warn("the flowers by the door did not load",E),null)));{let E=r1(at,Hn.level.value,(M,T,R)=>Si(M,T,o,je?.footprint)<R,me,je?.SEAT);Eo(E.material,st,Pe,Mt),xe.add(E),Tt.push(E),Lt.add(E,.05),me&&Qt.push(E)}{let E=Du(at,{level:Hn.level,time:ht.t},me);Eo(E.material,st,Pe,Mt,{leafy:!0}),xe.add(E),Tt.push(E),E.userData.lod={near:E.geometry.index,far:new we(new E.geometry.index.array.constructor(0),1),on:"near"},qr.add(E),Qt.push(E);let M=Bu(at,{level:Hn.level},me);M.userData.lod={near:M.geometry.index,far:E.userData.lod.far,on:"near"},xe.add(M),Tt.push(M),qr.add(M),Qt.push(M)}}(async()=>{wt({type:"stage",stage:"warming"});let m=Promise.resolve(null);je&&(m=je.build().catch(A=>(console.error("station failed",A),null)));let E=()=>(hn&&!_e.has("fulldetail")?jm(xe):[]).filter(A=>rc(A,ue.position,.5*he.domElement.height*Math.abs(ue.projectionMatrix.elements[5])));pn.update(ue),Ns.update(ue),qr.update(ue);try{_t.prepare(xe,ue,fl(Ae,xe,ue,{without:E()}).now.filter(A=>A!==qt.insects.mesh&&A!==qt.insects.wings),ul(he,xe,Nn.light)).then(()=>{be.ahead=performance.now()},A=>console.warn("shaders ahead",A))}catch(A){console.warn("shaders ahead",A)}be.askedAhead=performance.now();try{await l()}catch(A){console.error("meadow",A),mn("The meadow could not load.");return}{let A=await ba(z,"the grass along the walk");A&&(_&&A.dampRoots(_,at),[o&&A.wallFoot(at,bt,o,me,!0,ff.map(F=>F.foot)),_&&A.rootGrass(_,at,bt,me),je&&A.campGrass((F,P)=>je?.ground(F,P)??at(F,P),bt,me,Je&&{image:Je.tex.image,box:Je.uniforms.uGroundBox.value})].forEach((F,P)=>{F&&(Eo(F.material,st,Pe,Mt,{turf:!0}),xe.add(F),Tt.push(F),Ns.add(F),Lt.add(F,Hr(F,se)),me&&P&&Qt.push(F))}));for(let H of A?[A.lipGrass]:[]){let F=H(at,bt,Je.wear,(P,G,U)=>Si(P,G,o,je?.footprint)<U,me);Eo(F.material,st,Pe,Mt,{turf:!0}),xe.add(F),Tt.push(F),Lt.add(F,.2),Qt.push(F)}}if(Vo=await ba(k,"the flowers by the door")){Hs=Vo.doorCorner(o,at,me,()=>!!window.HOUSE_WALK?.ajar);let[A]=Hs.meshes;Xa(A.material,"cut"),xe.add(A),Tt.push(A),Be&&(window.CORNER=Hs),Ws=Vo.meadowDrifts(at,A.material,{light:me,local:o,camp:je?.footprint});let[H]=Ws.meshes;xe.add(H),Tt.push(H),Be&&Object.assign(window,{DRIFTS:Ws,FLOWERS:Vo.flowersStanding}),await Promise.race([xt(()=>import("./perches-DASZQCZD.js"),"where a butterfly sits").then(F=>F.flowersFor(qt,Vo.flowersStanding(),bt,ht.t,ht.gust)).catch(F=>console.warn("no bee sits on the flowers",F)),new Promise(F=>setTimeout(F,1500))])}let M=await m;je&&M&&(pn.add(je.picnic),pn.add(je.seat)),await Bn(),pn.update(ue),Ns.update(ue),qr.update(ue);let T=E(),R=fl(Ae,xe,ue,{hides:sa?.from(ue.position)?(A,H)=>!H.userData.houseWarp&&sa.hides(A):null,boxes:A=>Lt.boxesNow(A),without:T});try{await _t.prepare(xe,ue,R.now,ul(he,xe,Nn.light))}catch(A){console.warn("compileAsync",A)}be.compiled=performance.now();let D=[];if(dl(xe,A=>{!A.isDataTexture&&!A.isVideoTexture&&!A.isCubeTexture&&A.version&&A.image?.width&&A.image?.height&&A.image.complete!==!1&&D.push(A)}),await T1(he,D,A=>wt({type:"stage",stage:"warming",frac:.415+.15*A})),be.uploaded=performance.now(),be.programs=await D1(he,Bn),be.bindings=performance.now(),!_e.has("capture")){let A=x.filter(H=>H.visible&&!H.isSkinnedMesh&&!H.geometry.userData.dynamic&&!Array.isArray(H.material)&&H.geometry.attributes.position?.count>=16e3);if(A.length){let H=F=>wt({type:"stage",stage:"warming",frac:.565+.185*F});await Ri(Ae,he,xe,new qn,A,"island",null,H).catch(F=>console.warn("island staging",F))}}be.staged=performance.now(),wt({type:"stage",stage:"warming",frac:.75}),document.hidden||await new Promise(A=>requestAnimationFrame(A));let L=performance.now();y0(),be.warm=[Math.round(performance.now()-L)],wt({type:"stage",stage:"warming",frac:.94});let N=R1(he.getContext());if(Ie.pending){let A=Ie.pending,H=await Ie.prepare(A);Ie.pending=null,xe.add(H),Tt.push(H),H.receiveShadow=!0,H.castShadow=!me,me&&(Qt.push(H),A.castShadow=!0),Za&&(H.userData.lod.fine=Ie.levels),_e.has("fulldetail")||(Za||L2).add(H);let F=K1(G=>Eo(G,st,Pe,Mt));if(await _t.prepare(xe,ue,[F]),xe.add(F),Tt.push(F),pn.add(F),me&&(F.castShadow=!1,Qt.push(F)),me){let G=Y1(H);xe.add(G),Qt.push(G)}let P=A.userData.lodPending;if(P&&hn){A.userData.lodPending=null;for(let U of["near","far"])P[U]&&(P[U]=Ie.posts(P[U]));let G=_e.has("fulldetail")?null:P.fine?.map(({error:U,index:$})=>({error:U,index:Ie.posts($)}));A.userData.lod={near:P.near,far:P.far,on:"near",...G&&{fine:G}},A.geometry.setIndex(P.near),hn.add(A),G&&Za?.add(A)}}await N,wt({type:"stage",stage:"warming",frac:1}),await Bn(),be.warmed=performance.now(),ml(xe,he,fa),setTimeout(()=>ml(xe,he,fa),15e3),be.ready=performance.now(),setTimeout(()=>fu(he,no?512:1024).catch(A=>console.warn("the bark",A)).then(()=>(be.bark=performance.now(),qt.sow().then(A=>A1(he,[...R.later,A].filter(Boolean),H=>_t.prepareOne(H,xe,ue))))).then(A=>{be.allPrograms=[A,performance.now()]},A=>console.warn("later shaders",A)).then(()=>T.length&&Ri(Ae,he,xe,new qn,T,"far off")).then(()=>hu(he,no?512:1024)).catch(A=>console.warn("the close tiles",A)).then(()=>{be.tiles=performance.now()}),250),!_e.has("capture")&&!navigator.connection?.saveData&&setTimeout(()=>{let A=document.querySelector("meta[name=rooms]")?.getAttribute("content");A&&!_e.has("src")&&document.head.append(Object.assign(document.createElement("link"),{rel:"modulepreload",href:A,fetchPriority:"low"}))},4e3),je&&je.layout&&Fc("setCamp",je.SEAT,je.layout),og(),je&&M&&xt(()=>import("./host-5B2PIU2B.js"),"the fishing seat").then(({createSeat:A})=>{rt=A({renderer:he,camera:ue,scene:xe,station:je,sea:uo,pano:Gt.panoTex,warm:H=>_t.prepare(xe,ue,H),hours:()=>mo,moving:z2,lens:(H,F,P)=>{p0.hold=1-H,ue.near=1.5+(P-1.5)*H,ue.fov=Wt.fov0+(F-Wt.fov0)*H,$s()},onChange:H=>{qt.setQuiet(H),H?Ro.releaseMovement():Ro.syncFromCamera()}}),rt&&Qt.push(rt.root),Be&&(window.FISHSEAT=rt),rt&&_e.get("fish")==="seat"&&rt.sit()}).catch(A=>console.warn("the fishing seat did not load",A)),je&&Be&&(window.STATION=je);let W=(A,H)=>Math.round(be[H]-be[A]);console.info(`load: fetch ${W("t0","fetched")} ms, parse ${W("fetched","parsed")} ms, build ${W("parsed","visited")} ms, finish ${W("visited","ready")} ms (warm-up included)`),window.T_LOAD=be,Qc=!!ca;let B=ca&&await gm(ca,{lookat:Cs,house:Ce,hours:x0});Qc=!1;let C=document.getElementById("loading");if(C.style.opacity=0,setTimeout(()=>C.remove(),700),wt({type:"ready"}),q2.ready(),da.ready(),B&&ca.bench&&qe.sit(!0),Be&&_e.get("off")){let A=new Set(_e.get("off").split(","));if(A.has("post")&&G2(!1),A.has("mirror")&&(Oe.noMirror=!0),A.has("shadow")&&(he.shadowMap.enabled=!1),A.has("meadow"))for(let{mesh:H}of Qo)H.visible=!1;A.has("tree")&&xe.traverse(H=>{H.isMesh&&H.geometry.attributes._tree_id&&(H.visible=!1)}),A.has("water")&&uo&&(uo.visible=!1),console.info("off: "+[...A].join(", "))}if(h){for(let A of h)Lt.has(A.o)&&(A.corners=A.positions.slice());be.lightenPending=!0,Ih(h,{workerUrl:new URL("./simplify-worker.js?v="+fo,import.meta.url).href,ratio:0,later:Gr.add,fine:{errors:Yh,moving:[Ie.mesh,Ie.pending]}}).then(A=>{be.mirrorFar=A;for(let H of h)H.o.userData.lod&&(Ls.add(H.o,Yh.at(-1)),Gr.add(()=>T2.add(H.o))),H.corners&&(Lt.levelsOf(H.o,H.corners),H.corners=null);console.info("mirror levels (desktop): "+A.map(H=>`${H[0]} ${H[1]} -> ${H[2]}`).join("; ")+` in ${A[0]?A[0][3]:0} ms`)},A=>console.warn("mirror levels failed; the mirror keeps every triangle",A)).then(()=>{let A=Ms(Cr(xe,Hc,H=>!g(H)||v.some(F=>F.o===H)).filter(H=>H.geometry.attributes.position.array));return Oc([...v,...A].map(H=>({...H,attributes:[]})),{errors:Nh,workerUrl:new URL("./simplify-worker.js?v="+fo,import.meta.url).href,each:H=>{Lt.has(H.o)&&Lt.levelsOf(H.o,H.positions),H.o.userData.lod.fine&&Ls.add(H.o)}})}).then(A=>{be.lake=A,console.info("the lake's levels (desktop): "+A.map(H=>H.join(" ")).join("; ")+` in ${A.ms} ms`)},A=>console.warn("no levels for the lake; it keeps every triangle",A)).finally(()=>{be.lightenPending=!1})}let I=()=>{if(!Fr)return;let A=Cr(xe,1500,H=>y(H)||Fr.some(F=>F.o===H)).filter(H=>H.geometry.attributes.position.array);Oc([...Fr,...Pc(A)],{workerUrl:new URL("./simplify-worker.js?v="+fo,import.meta.url).href,each:H=>{H.o.userData.lod.fine&&Gr.add(()=>Za.add(H.o)),Lt.has(H.o)&&Lt.levelsOf(H.o,H.positions)}}).then(H=>{be.eyeLevels=H,console.info("eye levels (phone): "+H.map(F=>F.join(" ")).join("; ")+` in ${H.ms} ms`)},H=>console.warn("no eye levels; the near ones stay",H))};if(Go?.length||I(),Go&&Go.length){be.lightenPending=!0;let A=(Ie.mesh||Ie.pending)&&(Ie.mesh||Ie.pending).geometry;Fh(Go,b,{workerUrl:new URL("./simplify-worker.js?v="+fo,import.meta.url).href,far:{ratio:.04,error:.4},keep:new Set([A])}).then(H=>{be.lightened=H;for(let F of Go)F.userData.lod&&(Gr.add(()=>hn.add(F)),Lt.levelsOf(F));console.info("lightened (phone): "+H.map(F=>`${F[0]} ${F[1]} -> ${F[2]} near / ${F[3]} far tris`).join("; ")+` in ${H[0]?H[0][4]:0} ms`)},H=>{console.warn("lightening failed; the phone keeps every triangle",H),Ea(xe,new Set([(Ie.mesh||Ie.pending)&&(Ie.mesh||Ie.pending).geometry]))}).finally(()=>{be.lightenPending=!1,be.lighten=performance.now(),I()})}if(To.readyAt||(To.readyAt=performance.now()),me){let A=new Pt,H=new Te,F=new vo;Ie.seen=()=>{let P=Ie.mesh;return!P||P.castShadow||!P.visible?!!P&&P.castShadow:(P.geometry.boundingSphere||P.geometry.computeBoundingSphere(),F.copy(P.geometry.boundingSphere).applyMatrix4(P.matrixWorld),F.radius+=1,H.multiplyMatrices(ue.projectionMatrix,ue.matrixWorldInverse),A.setFromProjectionMatrix(H),A.intersectsSphere(F))}}_e.get("tier")==="phone"&&Ao.wholeLadder()})()},e=>{ki($c),console.error("island_world.glb failed to parse",e),mn("The island could not load.")});var I2=!0,_t=vh({renderer:he,samples:Be&&+_e.get("msaa")||(me&&!u0?4:2),halfKuwahara:!1,lean:me});v2=!0;L1(_t.target);qt.overPost({renderer:he,post:_t});Be&&(window.POST=_t);var q2=sh({renderer:he,scene:xe,extraTextures:fa,build:fo,overlay:_e.has("stats"),tier:()=>({memory:me,touch:document.body.classList.contains("touch"),applied:To.applied,ladderOn:To.on}),load:()=>be,targets:()=>{let e=he.domElement,t=[{name:"canvas",w:e.width,h:e.height,bpp:8}];if(t.push(..._t.targets()),uo){let n=uo.getRenderTarget();t.push({name:"mirror",w:n.width,h:n.height,bpp:8})}return Nn.light&&Nn.light.shadow.map&&t.push({name:"shadow",w:Nn.light.shadow.mapSize.x,h:Nn.light.shadow.mapSize.y,bpp:8}),Vr.cache&&t.push({name:"shadow cache",w:Vr.cache.width,h:Vr.cache.height,bpp:8}),t}});matchMedia("(prefers-reduced-motion: reduce)").matches&&(ht.on=!1);_2();function G2(e){I2=e}var{SUN:Nn,placeSun:_g,setLiveLight:U2,updateShadowMapSize:Sg,updateShadowUniforms:Eg}=zh({scene:xe,oilSun:st,plasterLive:Mt,visibleSunOn:d0,shadow:Pe,knobs:Oe}),Vr=xf({renderer:he,light:Nn.light,knobs:Oe,on:Pe.on,near:Pe.near,lite:Pe.lite.value>.5});Be&&(window.SHADOW_CACHE=Vr);{let e=he.shadowMap,t=e.render,n=Rt,o=new Se,a=n.uBranch.value.map(()=>new Se);e.render=function(...i){if(!(me&&Oe.shadowHold&&Oe.shadowEveryFrame!==!0)||!this.autoUpdate&&!this.needsUpdate)return t.apply(this,i);let r=n.uFlutter.value,s=[$e.heave.value,$e.roll.value,$e.pitch.value];o.copy(n.uTrunk.value),n.uTrunk.value.set(0,0),n.uBranch.value.forEach((p,x)=>{a[x].copy(p),p.set(0,0)}),n.uFlutter.value=0,$e.heave.value=$e.roll.value=$e.pitch.value=0;try{return t.apply(this,i)}finally{n.uTrunk.value.copy(o),n.uBranch.value.forEach((p,x)=>p.copy(a[x])),n.uFlutter.value=r,[$e.heave.value,$e.roll.value,$e.pitch.value]=s}}}if(Be){let{installDevPanel:e}=await import("./dev-panel-STLPR57B.js");await e({Vector3:K,MathUtils:io,camera:ue,FLY:Wt,setCamMode:b2,restoreHero:h0,LOOKAT:Cs,HOME_DROP:g2,postMat:_t.material,Wind:jr,WIND:ht,placeSun:_g,HORIZON:p0,applyHorizon:$s,COLLIDE:co,groundY:at,windowVariants:Qi,TERRAIN_PROFILE:tr,setPainterly:G2,setLiveLight:U2,VISIBLE_SUN:Yr,BUILD:fo})}var Mg=document.getElementById("fps"),Gc=0,Uc=performance.now(),ia=performance.now(),ra=0,Ir=0,Ya=no;for(let e of["pointerdown","pointermove","touchstart","keydown","wheel"])addEventListener(e,()=>{ia=performance.now()},{passive:!0});var e2=0,As=performance.now(),Vc=new K;function V2(){if(!Ce.door||Ce.state==="ready"||Ce.pending||_e.has("nohouse"))return;ue.getWorldDirection(Vc);let e=!1;for(let t of Ce.doors){let n=t.x-ue.position.x,o=t.z-ue.position.z,a=Math.hypot(n,o);a>30||Math.abs(ue.position.y-t.y)>3||(Ce.state==="idle"&&a<20&&Ce.prefetch(),a<4.5&&n*Vc.x+o*Vc.z>.35*a&&(e=!0))}Ce.byDoor=e,e?Wo().show(Ce.state==="failed"?"try again":Ef.in,()=>{Wt.on||b2("fly"),Ro.releaseMovement(),Ce.pending=!0,Wo().show("0%",null),Ce.state==="failed"&&(Ce.state="idle"),Ce.load()}):Wo().hide()}var Ds=B1(he.getContext()),t2={position:new K,rotation:new Dt,projection:new Te,w:0,h:0,remember(){this.position.copy(ue.position),this.rotation.copy(ue.quaternion),this.projection.copy(ue.projectionMatrix),this.w=he.domElement.width,this.h=he.domElement.height},unchanged(){return this.w===he.domElement.width&&this.h===he.domElement.height&&this.position.distanceToSquared(ue.position)<1e-8&&1-Math.abs(this.rotation.dot(ue.quaternion))<1e-10&&this.projection.equals(ue.projectionMatrix)}};he.setAnimationLoop(H1(e=>{if(!be.ready||Qc)return;let t=window.SCROLL;if(t?.busy&&(ia=performance.now(),t.inside)){Ir=ra=0,As=ia,t.frame(e);return}let n=Ds.ready(),o=performance.now(),a=Ce.pending&&Ce.state==="loading";if(a&&(Wo().show(Math.min(99,Math.round(100*Ce.progress))+"%",null),(!n||!Ao.resizePending)&&t2.unchanged()&&(Ds.slow||Ce.view?.covered(ue)))){Ir=ra=0,As=o;return}(Ro.active()||rt&&rt.moving)&&(ia=o);let i=!(rt&&rt.busy)&&!mo?.busy&&!Fs?.day.on&&o-ia>(Ya?2e4:2e3),r=Oe.dragFps!==!1&&o-ia<400,p=i&&window.HOUSE_WALK?.cat?.inAction()?Ya?1e3/30:1e3/60:Ya?1e3/20:1e3/30,x=a?1e3/12:i?p:Ya&&!r?1e3/30:0;if(Be&&(window.__rest={idle:i,minInterval:x,sinceInput:Math.round(o-ia),touch:Ya}),e>0||(e=o),x||(ra=0),x){if(e<ra-4)return;ra=e-ra>x?e+x:ra+x}let d=performance.now(),c=Ir?e-Ir:d-As;Ir=e;let f=c/1e3,l=Math.min(f,1/15),u=Math.min(f,.1);To.on&&To.readyAt&&d-To.readyAt>3e3&&!i&&!a&&Ao.tierStep(c,d,Ya?40:20),To.readyAt&&q2.frame(c),As=d,ht.on&&(e2+=l,jr.step(l),bt.step(l),Rt.step(l),Ie.step(l)),ht.t.value=e2,Gt.update(u),qt.parts.flock.others=qe.state!=="free"||!!mo?.busy,qt.update(u),$r?.update(u),n&&$2(),rt&&rt.busy?rt.tick(u):(Wt.on?E2(u):M2(u),V2(),qe.tick(u)),Jc.step(),mo?.tick(u),Fs?.tick(u,qe.place?qe.state:"free");{let b=$r?.footing;b?or.tread("finch",b[0],b[2],.25,1.1):or.lift("finch")}or.update(ue.position,d/1e3),d-Uc>=500&&(Mg.textContent=`${Math.round(Gc*1e3/(d-Uc))} fps \xB7 wind ${jr.U.toFixed(1)} m/s`,Gc=0,Uc=d),!Wt.on&&!(rt&&rt.busy)&&(m0.update(),S2(null)),rt&&rt.near(ue.position),rg(),n&&(Gc++,y0(e),t?.busy&&t.after(l),Ce.state==="loading"||Ce.state==="idle"&&Ce.byDoor?(t2.remember(),Ds.submitted()):Ds.clear())}));var Bs=!0,o2=-1,n2=0,r0=0;function $2(){Ao.resizeForFrame()&&(ue.aspect=innerWidth/innerHeight,Wt.fov0=w2(ue.aspect),rt?.busy||(ue.fov=Wt.fov0),$s(),qe.refit())}function y0(e=performance.now()){Ao.resizePending&&$2(),window.HOUSE_WALK?.cat?.advance(e),r0++,Gr.look(ue);let t=.5*he.domElement.height*Math.abs(ue.projectionMatrix.elements[5]),n=Kr.update(Math.hypot(ue.position.x-Rt.cx,ue.position.z-Rt.cz),t);if(Is?.update(ue,he),Kr.main(),A2?.update(ue),me){let r=hn.update(ue),s=performance.now();(Oe.shadowHold&&Oe.shadowEveryFrame!==!0?r||Vr.stats.away||Math.abs(n-o2)>.05||s-n2>4e3:Oe.shadowEveryFrame!==!1||(r0&1)===1)&&(Bs=!0,o2=n,n2=s),he.shadowMap.autoUpdate=!1,he.shadowMap.needsUpdate=Bs,Bs=!1}pn.update(ue)&&(Bs=!0),Oe.eyeLevel!==!1&&(T2||Za)?.eye(ue,t,Oe.eyePx),Ns.update(ue),qr.update(ue),L2.update(ue),Oe.insectSight!==!1?qt.insects.look(ue):qt.insects.show(),Hs?.update(ue,t),Ws?.update(ue,t),Wn&&(Wn.swell.want=qe.place?.swell&&(qe.state==="seated"||qe.state==="in")?1:0),Wn&&Wn.updateCamera(ue,Hn.level,rt?.busy,rt&&je.SEAT),Sg(),Eg(),Pm(ht.t.value),qs.value=Oe.lodOff?0:1,Oe.mirrorKeep!==void 0&&(g0.value=Oe.mirrorKeep),cl(ue,1,qs.value>=.5,Oe.lodRangeOff),Qa?.update(ue,he);let o=window.HOUSE_WALK,a=(o?o.byClosedWall:Ce.byDoor)&&Oe.doorView!==!1&&Ce.view,i=Oe.roomView!==!1&&o?.windows;o?.glass?.draw(ue,Oe.glass!==!1);try{let r=Oe.sightLines===!1?null:e0;a&&a.begin(ue,uo,Qo,r),i&&i.begin(ue,o.doors,he.shadowMap,Tt,uo,Qo,Oe.roomInMirror?null:Qt,Oe.roomRanges!==!1,r,Ce.view,Oe.storeys!==!1?o.storeys:null),Oe.turfCut!==!1&&Qa?.cut(x2(ue)),I2?_t.render(xe,ue,Oe):he.render(xe,ue)}finally{Z5(),i&&i.end(),a&&a.end()}}window.RENDER_ONCE=y0;Be&&(window.BODIES=Lt);window.STEP=e=>{Wt.on?E2(e):M2(e),V2()};window.HOUSE=Ce;a2();
