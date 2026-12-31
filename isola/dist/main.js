import{a as Fs}from"./chunk-EPTKEVQR.js";import{a as i1,c as l1,d as q1,e as su,g as cu}from"./chunk-57ZHMDAF.js";import{b as Ou,c as Pu}from"./chunk-AAEIPFEF.js";import{a as un,b as G1,c as U1,d as V1,e as $1,f as j1,i as K1,j as fu}from"./chunk-535JQVKP.js";import{a as Vs,b as Fl,c as X1,d as Y1}from"./chunk-Q4MWAB4J.js";import{A as iu,B as Xs,D as lu,a as g1,b as co,f as Z1,h as Q1,i as J1,k as eu,n as tu,o as ou,s as Fn,t as dn,u as $s,v as nu,w as ru,x as au,y as Ks}from"./chunk-FHPAE6OW.js";import{A as gu,B as yu,C as Ul,D as wu,E as bu,F as _u,G as ti,J as Su,N as Eu,O as Mu,P as ku,R as zu,T as Ir,U as Wu,V as jl,W as ni,X as Kl,a as ut,b as y1,c as w1,d as mn,e as Cr,f as Fr,g as Gs,i as Us,j as js,k as uu,l as mu,m as Ys,n as Zs,o as du,p as Qs,q as pn,r as Il,s as pu,t as ql,u as Js,v as ei,w as hu,x as vu,y as Gl,z as xu}from"./chunk-X7ABP54F.js";import{b as Lu,d as Tu,f as oi,g as Au,h as Ru,i as Vl,j as $l,k as Du,l as Bu,m as Nu,n as Hu}from"./chunk-S4TO55OX.js";import{a as fn,b as Ps}from"./chunk-VEGBX3Z5.js";import{a as Nl,b as rr,c as c1}from"./chunk-W2QW5VA4.js";import{a as ht,b as ar,c as f1,d as u1,e as m1}from"./chunk-FHT5FSEO.js";import{a as P1}from"./chunk-2XYARAY5.js";import{a as Wl}from"./chunk-7BJK746O.js";import{A as Cl,a as Qf,b as Jf,c as e1,d as t1,e as o1,f as n1,g as r1,h as a1,i as s1,j as Or,k as Pr,l as ka,m as _1,n as S1,o as E1,p as z1,q as L1,r as T1,s as Is,v as A1,x as La,y as F1,z as I1}from"./chunk-JUL46EW4.js";import{e as B1,f as nt,g as N1,h as H1,i as qs,j as W1,k as O1}from"./chunk-UK5VXGQW.js";import{a as za,c as C1}from"./chunk-EKPHVTLO.js";import{a as d1,b as p1,c as Wr,d as Ma,e as h1,f as Cs,g as v1,h as x1,i as Hl,j as Ao,k as Tt,l as b1,m as Xo}from"./chunk-G2BR5AS4.js";import"./chunk-K3FUW5G4.js";import{d as R1,h as Cn,i as D1,l as Pl}from"./chunk-E2NNPQV5.js";import{a as Re,b as Pn,c as sr,d as Ol,e as M1,f as k1}from"./chunk-3U6JVE7L.js";import"./chunk-ILLF2WU5.js";import{a as To,c as Ns}from"./chunk-Z5SBSBY5.js";import{i as Os}from"./chunk-JGX6IF5S.js";import{b as On,c as Nr,e as Lt,f as Hr,g as Hs,h as Ws}from"./chunk-LLQYM3Q5.js";import{a as Be}from"./chunk-ML3HZVJS.js";import{$ as Df,$a as Ea,$b as Zf,Aa as st,B as eo,Ca as Ft,D as Dr,Da as Sa,E as jo,Ea as we,F as Lf,Fa as Nf,G as Ls,Ga as pt,H as Ko,Ha as qe,I as ln,Ia as Te,J as Tf,K as Af,Ka as Hf,La as St,Ma as Wf,Na as Rs,Oa as Of,Pa as Ut,Q as Rf,Qa as ko,Ra as Pf,Rb as jf,Ta as Cf,Tb as Kf,Ua as Ds,Va as Bs,Wa as nr,Wb as Xf,Xa as Ff,Ya as If,Yb as Yf,Za as zo,_ as Ts,_a as qf,aa as Eo,c as yf,db as Lo,e as wf,fa as As,fb as Gf,g as ft,ga as _a,h as bf,i as _f,ia as xo,ja as Me,l as Sf,oa as ot,ob as Uf,p as Ef,pa as cn,r as Mf,ra as Ct,rb as Vf,sa as K,ta as Je,u as kf,ua as Mo,v as zf,va as Bf,w as zs,wa as Le,wb as $f,y as So,ya as Br}from"./chunk-JSTL4IB7.js";import"./chunk-WOT6VMZA.js";var{sin:qr,cos:Ta,abs:vx,PI:Cu}=Math,Aa={x:1.466,y:2.511,z:-8.026,pitch:.36},Xl={x:[3.966,5.366],old:(e,t,o)=>(e>3.92&&e<4.01||e>5.32&&e<5.41)&&t>.64&&t<.87&&o>-8.09&&o<-7.8};function Fu(){let e=Ns({lod:!0}),t=5260085,o=8743241;function n(s,i,h,d,p,f,v,u=0){let l=[];for(let y of[-1,1])for(let E of[-1,1])for(let g of[-1,1]){let S=E*p*.5,w=g*f*.5;l.push(To(s+y*d*.5,i+S*Ta(u)-w*qr(u),h+w*Ta(u)+S*qr(u)))}function b(y,E,g,S,w){let m=e.point(l[y],v,w),x=e.point(l[E],v,w);e.face(m,x,e.point(l[g],v,w),e.point(l[S],v,w))}b(0,2,4,6,1),b(1,5,3,7,.68),b(0,1,2,3,.61),b(4,6,5,7,.84),b(2,3,6,7,1.23),b(0,4,1,5,.45)}let r=[8685940,8292471,8555900,7898229,8884603];for(let s of Qf)for(let i of[-1,1]){let h=s+i*Jf,d=r1(h);for(let p=0;p<5;p++){let[f,v]=a1(h,p),u=d+f,l=t1+v-f;n(h+(p-2)*e1,u+l*.5,o1+.0305,.097,l,.061,r[(p+(i===1?2:0))%5])}for(let p of n1){let f=d+p;n(h,f,-7.901,.5,.079,.039,7633766),n(h,f+.038,-7.926,.5,.009,.009,10921346),n(h-i*.117,f,-7.926,.31,.028,.011,t),e.tube(To(h-i*.267,f-.038,-7.92),To(h-i*.267,f+.038,-7.92),.014,.014,t,7);for(let v of[0,.19])e.blob(h-i*v,f,-7.935,.01,.01,.005,10059869,0,4)}}let a=Aa.x;for(let s of[-1,1]){let i=a+.643*s;n(i,2.33,-7.837,.063,.394,.081,6902584),n(i,2.449,-8.046,.058,.062,.47,8020550,-Aa.pitch),n(i,2.321,-8.036,.064,.063,.428,o,.56)}for(let s=0;s<10;s++){let i=a+(s-4.5)*.165,h=.011*Ta(s*1.35)-.016*qr(s*Cu/9);n(i,Aa.y+h*.4,Aa.z,.163,.044,.598+.016*qr(s*3),[8744275,9599835,9008734][s%3],-Aa.pitch)}n(a,2.373,-8.289,1.683,.079,.054,7757896),n(a,2.417,-8.302,1.695,.019,.058,10127725);for(let s of Xl.x){n(s,.706,-7.806,.062,.3,.052,6046258),n(s,.836,-7.964,.056,.04,.3,6703670);let i=7,h=.021,d=[];for(let p=0;p<=i;p++){let f=p/i*Cu/2,v=.232,u=.594+v*qr(f),l=-7.826-.25*(1-Ta(f)),b=To(0,.25*qr(f),v*Ta(f)).normalize(),y=.019+.007*vx(2*p/i-1);d.push([-1,1].map(E=>[-1,1].map(g=>To(s+g*h,u+E*y*b.y,l+E*y*b.z))))}for(let p=0;p<i;p++){let[f,v]=[d[p],d[p+1]],u=6440757,l=.62+.4*p/i,b=(y,E,g,S,w)=>e.face(e.point(y,u,w),e.point(E,u,w),e.point(g,u,w),e.point(S,u,w));b(f[0][0],f[0][1],v[0][0],v[0][1],1.25-l*.5),b(f[1][1],f[1][0],v[1][1],v[1][0],l),b(f[0][1],f[1][1],v[0][1],v[1][1],.88),b(f[1][0],f[0][0],v[1][0],v[0][0],.88)}}return e.finish("Weathered shutters and rain board")}var xx=`
varying highp vec4 vCloth; varying highp vec4 vSewn; varying vec3 vFold, vAcross, vDown;
float wHash(vec2 p) { p = fract(p * vec2(.1031, .1030)); p += dot(p, p.yx + 33.33); return fract((p.x + p.y) * p.x); }
float wNoise(vec2 p) { vec2 i = floor(p), u = fract(p); u = u * u * (3. - 2. * u); return mix(mix(wHash(i), wHash(i + vec2(1., 0.)), u.x), mix(wHash(i + vec2(0., 1.)), wHash(i + 1.), u.x), u.y); }
float wBand(float v, float at, float half_, float px) { return clamp((half_ - abs(v - at)) / max(px, .0002) + .5, 0., 1.) * min(1., 2. * half_ / max(px, .0002)); }
${l1}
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
`,gx="-.04, .58",yx=".85",wx=".34",bx=".6",Iu=".34",_x=1,Sx=25*5e-4,Ex=`
uniform float uWashNight, uWashGold;

vec3 wHeld() { return wIs(2.) ? vec3(.040, .430, .92) : wIs(3.) ? vec3(.030, .570, .70) : wIs(4.) ? vec3(.025, .545, .50) : wIs(5.) ? vec3(.074, 1.115, 1.08) : wIs(6.) ? vec3(.030, .370, .90) : wIs(7.) ? vec3(.030, .630, .74) : vec3(.055, .285, .90); }
float wWide() { return wIs(2.) ? .47 : wIs(3.) ? .62 : wIs(4.) ? .57 : wIs(5.) ? 1.18 : wIs(6.) ? .40 : wIs(7.) ? .66 : .415; }
vec3 washingLight(vec3 col, vec3 n, vec3 look, vec3 sun, float lit) {
  if (vCloth.w > 1.5) lit = mix(lit, 1., uWashNight);

  float face = vSewn.w > .5 ? 1. : -1.; n = normalize(n);
  if (vCloth.w > 1.5) { vec3 T = vAcross - n * dot(n, vAcross); T *= inversesqrt(max(dot(T, T), 1e-8)); vec3 B = vDown - n * dot(n, vDown) - T * dot(T, vDown); B *= inversesqrt(max(dot(B, B), 1e-8));
    n = normalize(n + face * ${1.27*_x} * (vFold.x * T + vFold.y * B)); }
  float f = smoothstep(-.12, .8, dot(n, sun)) * lit; if (vCloth.w < 1.5) return col * (.80 + .28 * f) * mix(.86, 1., smoothstep(0., .85, f));
  vec2 p = vCloth.xy; vec3 along = vec3(.97815, 0., .20791); if (!gl_FrontFacing) n = -n; float px = length(fwidth(p)), dyed = wIs(2.) || wIs(6.) ? 1. : 0., facing = dot(n, sun), side = sign(dot(sun, along));


  float own = vCloth.w; vec3 held = wHeld(); float h = held.z, hem = vSewn.x; vec3 toEye = n; if (dot(toEye, look) > 0.) toEye = -toEye;
  float turn = dot(toEye, along) * side, plane = smoothstep(-.4, .4, turn), fa = dot(toEye, sun);
  float shade = (1. - smoothstep(${gx}, fa)) * ${yx}, deep = (1. - smoothstep(-.16, .34, fa)) * smoothstep(-.70, -.10, fa) * ${wx};

  float stood = vFold.z * face * ${(127*Sx).toFixed(4)}, hollow = smoothstep(.06, .62, -stood), crest = smoothstep(.05, .40, stood); shade = max(shade, hollow * ${Iu} * mix(1., .38, dyed));
  vec3 high = mix(vec3(1.205, 1.160, 1.095), vec3(1.15, 1.14, 1.08), dyed), low = mix(vec3(.605, .630, .880), vec3(.72, .63, .60), dyed), core = mix(vec3(.330, .320, .495), vec3(.50, .40, .42), dyed);

  float moonward = 1. - smoothstep(.0, .055, side > 0. ? wWide() - p.x : p.x); vec3 moon = mix(vec3(1.62, .93, .84), wIs(6.) ? vec3(1.62, 1.00, 1.02) : vec3(1.22, .84, 1.60), dyed) * (1. + .20 * moonward);
  high = mix(high, moon, uWashNight); low = mix(low, moon * vec3(.70, .76, .86), uWashNight); core = mix(core, moon * vec3(.43, .50, .62), uWashNight);
  vec3 c = col * mix(mix(high, low, shade * mix(1., .9, dyed)), core, deep);
  c *= mix(vec3(.80, .84, .96), vec3(1.), lit) * (1. + .07 * crest * ${Iu});
  float foot_ = smoothstep(.70, 1., p.y / h); c *= mix(vec3(1.), vec3(.97, 1.02, .90), foot_ * (.35 + .65 * shade) * (1. - dyed));

  float through = mix(smoothstep(.02, .62, -fa), smoothstep(-.10, 1., -fa), ${bx}) * lit * (1. - .45 * (1. - smoothstep(.0175, .0205, hem))) * (wIs(3.) || wIs(6.) || wIs(7.) ? .72 : wIs(2.) || wIs(8.) ? .80 : 1.) * (.50 + .30 * smoothstep(.45, 1., p.y / h) + .16 * smoothstep(.10, .45, abs(n.y)));
  c *= mix(vec3(1.), mix(vec3(1.72, 1.58, 1.34), vec3(1.60, 1.66, 1.12), foot_ * .7) * mix(1., .80, shade) * mix(.80, 1., plane), through * (1. - uWashNight));

  c *= mix(vec3(1.), own < 2.5 ? vec3(.92, .90, 1.10) : dyed > .5 ? vec3(.70, .92, 1.55) : mix(vec3(.76, .80, 1.42), vec3(.80, .875, 1.42), plane), uWashGold);
  return c;
}
`;function qu(e){let t=e.onBeforeCompile,o=e.customProgramCacheKey?.bind(e);return e.onBeforeCompile=(n,r)=>{t?.call(e,n,r),n.uniforms.uWashNight=Lt,n.uniforms.uWashGold=Ws,n.vertexShader=`attribute vec4 aCloth, aSewn; attribute vec3 aFold, aAcross, aDown; varying highp vec4 vCloth; varying highp vec4 vSewn; varying vec3 vFold, vAcross, vDown; 
`+n.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vCloth = vec4(aCloth.w < 1.5 ? (modelMatrix * vec4(position, 1.)).xyz : vec3(aCloth.xy * ${1e-4}, length(normal) - 1.), aCloth.w); vSewn = vec4(aSewn.xyz * ${1e-4}, aSewn.w); vFold = aFold; vAcross = aAcross; vDown = aDown;
 if (dot(transformedNormal, transformedNormal) < 1e-8) transformedNormal = vec3(0., 1., 0.);
 if (aCloth.w < 1.5 && vCloth.y < 1.17) { transformed.y -= .12 / length(modelMatrix[1].xyz); vCloth.y -= .12; }`),n.fragmentShader=xx+Ex+n.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
 diffuseColor.rgb = washed(vCloth, vSewn);`)},e.customProgramCacheKey=()=>(o?o():"")+"-washing-cut",e}var{sin:ir,cos:Gr,PI:$u,min:ju,max:Ku,asin:Mx}=Math,Yl=$u*2,kx=(e,t,o)=>{let n=ju(1,Ku(0,(o-e)/(t-e)));return n*n*(3-2*n)},lr={head:.046,crotch:.0066,foot:-.07,r:.0086,nip:.0032},Gu=(e,t,o)=>[ht.mid[0]+e*ht.along[0]+(t+ht.off)*ht.across[0],o+ar(e),ht.mid[1]+e*ht.along[1]+(t+ht.off)*ht.across[1]],Uu=0,Vu=1,zx=2,Lx=3;function Tx(){let e=Os(),t=lr.r,o=s=>{let i=s?13:6;f1.forEach(([p,f,v],u)=>{e.id=u;let l=1+.05*ir(u*5.1),b=Gr(f),y=ir(f),E=Gr(v),g=ir(v);e.shift=([m,x,M])=>{let _=m*b-M*y,k=m*y+M*b;return Gu(p+_,x*E-k*g,x*g+k*E+ar(p)-ar(p+_))};let S=lr.head*l,w=s?[[S,1e-4],[S-6e-4,.004],[S-.0024,.0073],[S-.0054,.0094],[S-.0086,.0098],[S-.0118,.0088],[S-.0142,.007],[S-.0162,.0064],[S-.0184,.0067],[S-.022,.008],[.019,t],[.015,t],[lr.crotch,t]]:[[S,1e-4],[S-.004,.0088],[S-.01,.0096],[S-.016,.0064],[lr.crotch,t]];e.net(w.length-1,i,(m,x,M,_)=>{let[k,z]=w[_],c=m*Yl;e.put([z*Gr(c),z*ir(c),k],m,k,Uu)}),s&&e.net(3,i,(m,x,M,_)=>{let k=m*Yl,z=t+[2e-4,.001,.001,2e-4][_];e.put([z*Gr(k),z*ir(k),[.0108,.011,.0182,.0184][_]],m,_/3,zx)});for(let m of[-1,1]){let x=s?[0,.1,.3,.55,.78,.92,.975,1]:[0,.5,1],M=(_,k)=>{let z=lr.crotch+(lr.foot*l-lr.crotch)*_,c=t*(1-.1*_)*(_>.9?Math.sqrt(Ku(.1,1-((_-.9)/.108)**2)):1),L=.004+.003*kx(.55,1,_),T=Mx(ju(.94,.003/c)),R=T+($u-2*T)*k;return[c*Gr(R),m*(L+c*ir(R)-.003),z]};e.net(x.length-1,s?10:4,(_,k,z,c)=>e.put(M(x[c],_),.5+m*(.05+.4*_),M(x[c],_)[2],Uu)),e.net(x.length-1,1,(_,k,z,c)=>e.put(M(x[c],_),_,M(x[c],_)[2],Vu)),s&&e.net(1,10,(_,k)=>{let z=M(1,_),c=M(1,.5);e.put(k?[0,(z[1]+c[1])/2,z[2]-8e-4]:z,_,k,Vu)})}}),e.shift=p=>p,e.id=20;let h=s?140:40,d=s?9:4;e.net(h,d,(p,f)=>{let v=ht.end*(2*f-1),u=p*Yl;e.put(Gu(v,ht.r*Gr(u),ht.r*ir(u)),p,v,Lx)})};o(!0);let n=e.index.length;o(!1);let r=e.mesh("","",null,"","").geometry,a=r.index.array;return{geometry:r,near:new we(a.slice(0,n),1),far:new we(a.slice(n),1)}}var Ax=`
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
`;function Xu(e){let{geometry:t,near:o,far:n}=Tx(),r=new Ft({side:ft,fog:!0});t.setIndex(o),t.computeBoundingSphere(),r.name="line-pegs",e(r);let a=r.onBeforeCompile,s=r.customProgramCacheKey.bind(r);r.onBeforeCompile=(h,d)=>{a.call(r,h,d),h.vertexShader=`attribute vec3 made; attribute float own; varying vec4 vPeg; varying vec3 vPegAt;
`+h.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vPeg = vec4(made, own); vPegAt = position;`),h.fragmentShader=`varying vec4 vPeg; varying vec3 vPegAt;
`+Ax+h.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
 diffuseColor.rgb = linePegs(vPegAt, vPeg);`)},r.customProgramCacheKey=()=>s()+"|line-pegs";let i=new Te(t,r);return i.name="The line and its pegs",i.castShadow=!0,i.receiveShadow=!1,i.userData.keepPainted=!0,i.userData.lod={near:o,far:n,on:"near"},i}var ri=.5,In=8;function Rx(e,t,o){let[n,r,a]=t,s=Array.from({length:Math.ceil((o-r)/ri)},()=>[]);for(let f=0;f<e.count;f++){let v=e.getY(f);if(v<=r||v>=o)continue;let u=e.getX(f),l=e.getZ(f);Math.hypot(u-n,l-a)<4&&s[Math.floor((v-r)/ri)]?.push(u,l)}let i=[],h=n,d=a,p=1;return s.forEach((f,v)=>{for(let u=0;u<4;u++){let l=[];for(let E=0;E<f.length;E+=2)Math.hypot(f[E]-h,f[E+1]-d)<p*1.45+.08&&l.push(f[E],f[E+1]);if(l.length<16)return;let b=E=>{let g=l.filter((S,w)=>w%2===E).sort((S,w)=>S-w);return(g[Math.floor(g.length*.03)]+g[Math.floor(g.length*.97)])/2};h=b(0),d=b(1);let y=[];for(let E=0;E<l.length;E+=2)y.push(Math.hypot(l[E]-h,l[E+1]-d));p=y.sort((E,g)=>E-g)[y.length>>1]}i.push([h,r+(v+.5)*ri,d,p])}),i}function Yu(e,t,o){let n=Rx(e,t,o);if(n.length<4)return null;let[r,a]=[n[0],n[n.length-1]];n.unshift([r[0],r[1]-1,r[2],r[3]*1.15]),n.push([a[0],a[1]+ri,a[2],a[3]*.8]);let s=[],i=[];return n.forEach(([h,d,p,f],v)=>{for(let u=0;u<In;u++){let l=u/In*Math.PI*2;if(s.push(h+f*Math.cos(l),d,p+f*Math.sin(l)),!v)continue;let b=(v-1)*In+u,y=(v-1)*In+(u+1)%In;i.push(b,b+In,y,y,b+In,y+In)}}),Dx("Trunk shade",s,i)}function Zu(e){let t=new qe,{geometry:o}=e;t.setAttribute("position",o.attributes.position),t.setIndex(e.userData.lod.sun||e.userData.lod.far),t.boundingSphere=o.boundingSphere;let n=Qu("Laundry shade",t);return n.userData.shadowDynamic=n.userData.dynamic=!0,n}function Dx(e,t,o){let n=new qe;n.setAttribute("position",new pt(t,3)),n.setIndex(o);let r=Qu(e,n);return r.userData.shadowStatic=!0,r}function Qu(e,t){let o=new Te(t,new Ft({colorWrite:!1,depthWrite:!1,side:ft}));return o.name=e,o.castShadow=!0,o.layers.set(d1),o}function Ju(e){return e.max.z-e.min.z>3?-1:e.max.z-e.min.z>e.max.x-e.min.x?3:e.max.y+e.min.y>4.9?1:e.min.z<-3.52?2:0}var em=`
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
`;var tm=`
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
`;var hn=`
float hwHash(vec2 p){ p=fract(p*vec2(123.34,456.21)); p+=dot(p,p+45.32); return fract(p.x*p.y); }
float hwNoise(vec2 p){ vec2 i=floor(p), f=fract(p); f=f*f*(3.-2.*f);
  return mix(mix(hwHash(i),hwHash(i+vec2(1.,0.)),f.x),mix(hwHash(i+vec2(0.,1.)),hwHash(i+vec2(1.)),f.x),f.y); }
float hwFbm(vec2 p){ return .55*hwNoise(p)+.30*hwNoise(p*2.07+vec2(7.1,3.3))+.15*hwNoise(p*4.13+vec2(1.7,9.2)); }
`,cr=16,Vt={rect:{value:Array.from({length:cr},()=>new ot(0,0,-1,-1))},no:{value:new Float32Array(cr)},span:{value:Array.from({length:4},()=>new Me(0,0))},kind:{value:new Float32Array(cr)},n:0},Ra=[];function om(e,t=!1,o=-3.52,n=1.47){if(Vt.n>=cr)return;let r=e.max.x-e.min.x,a=e.max.z-e.min.z,s={rect:null,wall:0,kind:t?1:0,no:Vt.n++};a<r?(s.rect=[e.min.x,e.min.y,e.max.x,e.max.y],s.wall=e.min.z>o?0:1):(s.rect=[-e.max.z,e.min.y,-e.min.z,e.max.y],s.wall=e.min.x<n?2:3),Ra.push(s),Ra.sort((i,h)=>i.wall-h.wall||i.no-h.no),Ra.forEach((i,h)=>{Vt.rect.value[h].fromArray(i.rect),Vt.kind.value[h]=i.kind,Vt.no.value[h]=i.no}),Vt.span.value.forEach((i,h)=>i.set(Ra.filter(d=>d.wall<h).length,Ra.filter(d=>d.wall<=h).length))}var nm=`uniform vec4 uHwOpen[${cr}]; uniform vec2 uHwOpenSpan[4]; uniform float uHwOpenNo[${cr}], uHwOpenKind[${cr}];
`,rm=`{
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
}`,am=`{

  float tile=1.-smoothstep(.25,.80,length(fwidth(vec2((u+5.246)/.2685,vRoofLocal.y/.377))));
  #ifdef USE_MAP
  vec3 baseTile=sampledDiffuseColor.rgb*diffuse;
  washed_=mix(vec3(1.),softPic(map,vMapUv,5.).rgb*diffuse/max(baseTile,vec3(.018)),1.-.25*tile); outgoingLight*=washed_;
  #endif
}`,sm=`{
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
}`,im=`{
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
}`;var Da={sun:{value:null},live:{value:0}},Bx="vec3(.765,0.,.644)",Ur=ka.front,lm=.744,vt=e=>{let t=String(+e.toFixed(4)),o=/\./.test(t)?t:t+".";return e<0?`(${o})`:o},cm={day:[-.86,-1.42],low:[1.15,-.52]},Ro={rafter:-6.91+(Ao[0].x[0]+Ao[0].x[1])/2,bay:.558,half:.043,under:4.218,out:.25,tiles:4.4,lip:.255},Zl=`

float thrown(vec2 p, vec4 r, float a, float b, vec2 lean){
  if(a>=b) return -1.;
  vec2 u=(p-r.xy)/lean, v=(p-r.zw)/lean, lo=min(u,v), hi=max(u,v); return (min(min(hi.x,hi.y),b)-max(max(lo.x,lo.y),a))*min(abs(lean.x),abs(lean.y)); }

float leafShade(vec2 p, float size, vec2 heart, vec2 r){ vec2 q=p/size, c=floor(q); float in_=-1.;
  for(int j=-1;j<=1;j++) for(int i=-1;i<=1;i++){ vec2 o=c+vec2(float(i),float(j)); float a=hwHash(o+3.7), b=hwHash(o+19.1); vec2 e=((o+.5)*size-heart)/r; if(b>1.45*(1.-dot(e,e))) continue;
    vec2 d=q-o-.5-.7*(vec2(hwHash(o+41.),hwHash(o+67.))-.5); float w=a*6.283, s=sin(w), k=cos(w); d=vec2(d.x*k+d.y*s,d.y*k-d.x*s)/mix(.75,1.15,b); float half_=.34*(1.-d.x*d.x/.52)*(1.+.35*d.x); in_=max(in_,min(half_-abs(d.y),.72-abs(d.x))); }
  return in_*size; }

float lampShade(vec2 p, vec2 lean, float soft){
  vec2 top=vec2(${vt(Ur.x)},${vt(Ur.y+.457)}), tip=top+lean*${vt(Ur.z-lm)}, q=p-vec2(${vt(Ur.x)},${vt(Ur.y)})-lean*${vt(Ur.z-lm)}; if(max(abs(q.x-.10*sign(top.x-tip.x)),abs(q.y-.37))>.47) return 0.;
  float x=abs(q.x), y=q.y, w=y<.0?mix(.028,.087,smoothstep(-.052,-.004,y)):y<.237?.074+.123*y:y<.317?mix(.134,.043,pow((y-.237)/.080,.62)):y<.340?.030:mix(.054,.007,clamp((y-.340)/.034,0.,1.));
  float in_=min(w-x,min(y+.052,.376-y)), bars=min(min(w-.012-x,abs(x-.5*w)-.0045),min(min(y-.006,.226-y),abs(y-.165)-.0045));
  float s=smoothstep(-soft,soft,in_)*(1.-.2*smoothstep(-soft,soft,bars)*step(.0,y)*step(y,.237));
  vec2 d=tip-top; float rod=min(length(p-top-d*clamp(dot(p-top,d)/dot(d,d),0.,1.))-.0085,max(abs(p.x-tip.x)-.0050,max(p.y-tip.y,tip.y-.090-p.y))); return max(s,smoothstep(soft,-soft,rod)); }

float castShade(vec2 p, float z, float px, float low){
  vec2 lean=mix(vec2(${cm.day.map(vt)}),vec2(${cm.low.map(vt)}),low); float down=-lean.y;

  p+=.009*(vec2(hwNoise(p*vec2(2.1,3.3)+3.),hwNoise(p*vec2(3.7,1.9)+17.))-.5)+.004*(vec2(hwNoise(p*vec2(13.,11.)+5.),hwNoise(p*vec2(9.,17.)+31.))-.5);
  p+=lean*z; float past=z+.004+.026*smoothstep(.0,.02,z);
  float in_=past>${vt(Ro.lip)}?-1.:p.y-(${vt(Ro.tiles)}-${vt(Ro.lip)}*down)+.020*abs(sin((p.x-lean.x*${vt(Ro.lip)})*14.6));
  float t=(${vt(Ro.under)}-p.y)/down; if(t>past&&t<${vt(Ro.out)}+.02){ float x=(p.x-lean.x*t-${vt(Ro.rafter)})/${vt(Ro.bay)}; in_=max(in_,min(${vt(Ro.half)}-abs(fract(x+.5)-.5)*${vt(Ro.bay)},(${vt(Ro.out)}-t)*down)); }
  vec2 own=uHwOpenSpan[0], here=p-lean*z; float sunk=0.;
  for(int i=int(own.x+.5);i<int(own.y+.5);i++){ vec4 r=uHwOpen[i]; float door=uHwOpenKind[i]; vec2 off=abs(here-.5*(r.xy+r.zw))-.5*(r.zw-r.xy); if(max(off.x,off.y)>.75) continue;
    float jamb=mix(.041,.098,door);
    if(max(off.x,off.y)<.0&&z<.05){ vec2 out_=p-lean*max(.055,-z); in_=max(in_,max(max(r.x-out_.x,out_.x-r.z),out_.y-r.w)); sunk=max(sunk,smoothstep(-.02,-.10,z)); }
    else in_=max(in_,thrown(p,r+vec4(-jamb,-.045,jamb,.06),past,.055,lean));
    in_=max(in_,thrown(p,r+vec4(vec2(-jamb-.057,0.),jamb+.057,.122)+vec4(0.,r.w-r.y+mix(.080,.076,door),0.,0.),past,mix(.112,.162,door),lean));

    if(door<.5&&r.y<1.2){ vec2 c=vec2(.5*(r.x+r.z),r.y), q=p-c;
      in_=max(in_,thrown(q,vec4(-.512,-.250,.512,-.037),past,.315,lean));

      in_=max(in_,max(thrown(vec2(abs(q.x-lean.x*.14)-.322,q.y),vec4(-.018,-.33,.018,-.243),past,.23,vec2(.02,lean.y)),thrown(vec2(abs(q.x-lean.x*.05)-.322,q.y),vec4(-.018,-.456,.018,-.33),past,.07,vec2(.02,lean.y))));
      vec2 heart=lean*.20+vec2(0.,.020), h=(q-heart)/vec2(.66,.27); float heap=1.-dot(h,h); if(heap>-.3&&past<.2) in_=max(in_,max(leafShade(q,.075,heart,vec2(.66,.27)),.10*(heap-.45))); }
  }

  float soft=max(.0022,.62*px)+.030*sunk; return max(smoothstep(-soft,soft,in_)*(1.-.42*sunk),z<.02?lampShade(p,lean,soft):0.)*(1.-smoothstep(.014,.040,px));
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
`;function Vr(e,t=.744,o="1.",n="vCastAt",r=!1){let a=e.onBeforeCompile,s=e.customProgramCacheKey.bind(e);return e.onBeforeCompile=(i,h)=>{a.call(e,i,h),Object.assign(i.uniforms,{uCastSun:Da.sun,uCastLive:Da.live,uCastLow:On,uCastNone:Lt,...i.uniforms.uHwOpen?{}:{uHwOpen:Vt.rect,uHwOpenSpan:Vt.span,uHwOpenKind:Vt.kind}}),i.vertexShader=`varying vec3 vCastAt;
`+i.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vCastAt=position;`),i.fragmentShader=`varying vec3 vCastAt; uniform vec3 uCastSun; uniform float uCastLive, uCastLow, uCastNone; uniform vec4 uHwOpen[16]; uniform vec2 uHwOpenSpan[4]; uniform float uHwOpenKind[16];
`+(/float hwNoise/.test(i.fragmentShader)?"":hn)+Zl+i.fragmentShader.replace("#include <opaque_fragment>",`
      { vec3 way_=normalize(cross(dFdx(vCastAt),dFdy(vCastAt))); if(vCastAt.z>${vt(t)}-.30&&abs(way_.z)>.35){ float px_=max(length(dFdx(vCastAt)),length(dFdy(vCastAt))), sun_=smoothstep(.10,.62,dot(${Bx},normalize(mix(vec3(.840,.242,.485),uCastSun,uCastLive))))*(1.-uCastNone)*${o};
        if(sun_>.02) outgoingLight*=castTone(castShade(${n}.xy,${n}.z-${vt(t)},px_,uCastLow)*sun_,${n}.y); }${r?`

        float wl_=abs(way_.x)>.7?(vCastAt.x<1.47?2.:3.):(vCastAt.z<-3.52&&abs(way_.z)>.7?1.:0.);
        if(wl_>.5){ vec3 nn_=wl_<1.5?vec3(0.,0.,-1.):vec3(wl_>2.5?1.:-1.,0.,0.), aa_=wl_<1.5?vec3(1.,0.,0.):vec3(0.,0.,-1.); float ff_=wl_<1.5?7.782:(wl_>2.5?7.916:4.984);
          vec3 s_=normalize(mix(vec3(.840,.242,.485),uCastSun,uCastLive)), sl_=vec3(.6436*s_.x-.7654*s_.z,s_.y,.7654*s_.x+.6436*s_.z); float so_=dot(sl_,nn_), d_=ff_-dot(vCastAt,nn_);
          if(so_>.05&&d_>.02&&d_<.40){ vec2 q_=vec2(dot(vCastAt,aa_),vCastAt.y)+vec2(dot(sl_,aa_),sl_.y)*d_/so_, here_=vec2(dot(vCastAt,aa_),vCastAt.y); vec2 own_=uHwOpenSpan[int(wl_+.5)]; float in_=-1.;
            for(int i=int(own_.x+.5);i<int(own_.y+.5);i++){ vec4 r=uHwOpen[i]; vec2 off=abs(here_-.5*(r.xy+r.zw))-.5*(r.zw-r.xy); if(max(off.x,off.y)>.05) continue; in_=max(max(r.x-q_.x,q_.x-r.z),max(r.y-q_.y,q_.y-r.w)); }
            float px_=max(length(dFdx(vCastAt)),length(dFdy(vCastAt))), soft_=max(.0022,.62*px_)+.030*smoothstep(.02,.10,d_);
            outgoingLight*=castTone(smoothstep(-soft_,soft_,in_)*.58*smoothstep(.05,.25,so_)*(1.-uCastNone)*${o},vCastAt.y); } }`:""} }
      #include <opaque_fragment>`)},e.customProgramCacheKey=()=>s()+(r?"-cast-sides":"-cast"),e}var Dt=`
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
`;var Gn={tile:{value:null},on:{value:0},dusk:Lt,hour:Hr,day:Hs},Nx=`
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
`;async function um(e,t){let o=Ma(e,Nx,t,"bark");await e.compileAsync(o.scene,o.camera),Gn.tile.value=o.paint(!0,t<1024?2:8).texture,Gn.on.value=1}var $r={behind:[.3,.42],wide:[.66,.36],from:[1.25,1.75],to:[2.2,2.7]},jr=e=>e.toFixed(2),mm=`
float trunkShade(vec3 p, vec3 sun) {
  float level = max(length(sun.xz), .05); vec2 s = sun.xz / level, b = p.xz - vec2(29.507, -3.097);
  float behind = -dot(b, s), meets = p.y + behind * sun.y / level, wide = mix(${jr($r.wide[0])}, ${jr($r.wide[1])}, smoothstep(${jr($r.from[0])}, ${jr($r.from[1])}, meets));
  return smoothstep(${$r.behind.map(jr)}, behind) * (1. - smoothstep(wide - .08, wide, abs(dot(b, vec2(-s.y, s.x))))) * (1. - smoothstep(${$r.to.map(jr)}, meets)) * smoothstep(.96, .985, dot(s, vec2(.866, .500)));
}
`,dm=`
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
  shade = mix(shade, mix(mix(vec3(.082, .074, .190), vec3(.186, .176, .352), smoothstep(.22, .48, tone)), vec3(.340, .346, .560), smoothstep(.52, .78, tone)), .84 * uBarkDay);
  vec3 light = mix(mix(vec3(.200, .100, .058), vec3(.345, .198, .096), smoothstep(.22, .48, tone)), vec3(.470, .300, .156), smoothstep(.52, .78, tone)); light = mix(light, vec3(.565, .392, .218), high) * (1. - .16 * flood);

  float thrown = (1. - own) * smoothstep(-.10, .10, (1.46 - p.y) * .9 + .55 * (s.r - .5) + .30 * (s.g - .5) - .18 * max(dot(n, vec3(0., 1., 0.)), 0.));
  shade = mix(shade, mix(vec3(.050, .104, .074), vec3(.138, .240, .112), smoothstep(.22, .70, tone)), .80 * thrown);
  vec3 c = mix(shade, light, in_); float deep = s.b * mix(1., smoothstep(.40, .75, s.b), .8 * flood);

  float shut = .62 + .38 * smoothstep(.35, .65, s.g + .25 * sin(p.y * 7. + 9. * s.r));
  c = mix(c, mix(mix(vec3(.030, .018, .034), mix(vec3(.066, .050, .128), vec3(.036, .024, .062), smoothstep(.45, .95, deep)), uBarkDay), mix(vec3(.170, .078, .044), vec3(.074, .032, .030), smoothstep(.45, .95, deep)), in_), mix(.94, .94 * shut, max(in_, uBarkDay)) * deep); barkSun = in_ * (1. - .75 * deep);
  return vec4(c, deep);
}
`,Ql={side:[-.921,.391],dusk:{dark:[.125,.078,.076],middle:[.36,.212,.186],lit:[.8,.4,.37],grass:[.085,.12,.06],edge:[.392,.162,.195],quiet:[.275,.117,.162]},night:{dark:[.072,.052,.06],middle:[.16,.118,.118],lit:[.66,.5,.57],grass:[.04,.075,.04],edge:[.205,.314,.418],quiet:[.125,.2,.28]}},fm={far:[.4,.34,.42],near:[.66,.5,.57]},Yo=e=>e.toFixed(3),vn=e=>`vec3(${e.map(t=>t.toFixed(3))})`,Kr=e=>`mix(${vn(Ql.dusk[e])}, ${vn(Ql.night[e])}, night)`,Xr={toward:2.92,half:.8,near:3.22},pm=`
uniform float uBarkHour; vec3 barkEdge = vec3(0.); float barkShine = 0.;
vec4 moonHash(vec2 p) { return fract(sin(vec4(dot(p, vec2(127.1, 311.7)), dot(p, vec2(269.5, 183.3)), dot(p, vec2(419.2, 371.9)), dot(p, vec2(77.3, 157.1)))) * 43758.5453); }
float moonSway(vec2 p, vec2 n, float seed) { vec2 i = floor(p), f = fract(p); f = f * f * f * (f * (f * 6. - 15.) + 10.); return mix(mix(moonHash(mod(i, n) + seed).x, moonHash(mod(i + vec2(1., 0.), n) + seed).x, f.x), mix(moonHash(mod(i + vec2(0., 1.), n) + seed).x, moonHash(mod(i + 1., n) + seed).x, f.x), f.y) - .5; }
vec2 moonStrokes(float r, float one) {
  vec2 w = barkAt + vec2(.115, 0.) * moonSway(barkAt * vec2(2., 3.), vec2(2., 3.), 301.) + vec2(.052, .012) * moonSway(barkAt * vec2(5., 8.), vec2(5., 8.), 307.), n = vec2(7., 3.), q = w * n, c = floor(vec2(q.x - .5, q.y)), got = vec2(0.);
  for (int j = -1; j <= 1; j++) for (int i = 0; i <= 1; i++) {
    vec2 o = c + vec2(float(i), float(j)); vec4 h = moonHash(mod(o, n) + 341.); vec2 at_ = o + .5 + (h.xy - .5) * vec2(.72, .95), to = q - at_;
    float there = mod(3.14159 * (at_.x / 7. - .0245 * at_.y), 6.28318); if (abs(there - ${Yo(Xr.toward)}) > ${Yo(Xr.half)} || abs(to.y) > .643 || abs(to.x) > .30) continue;
    vec4 k = moonHash(mod(o, vec2(14., 97.)) + 577.); if (k.z > .92) continue;
    float a = to.y * .7 / mix(.20, .45, k.x), across = abs(to.x * .4488 * r + .012 * sin(to.y * 4. + 6. * k.y)), wide = mix(.006, .015, k.w) * max(0., 1. - a * a), on_ = clamp((wide - across) / one + .5, 0., 1.) * min(1., 2. * wide / one);
    if (on_ > got.x) got = vec2(on_, smoothstep(${Yo(Xr.near)}, ${Yo(Xr.near+.06)}, there)); }
  return got;
}
vec4 barkEve(vec3 p, vec3 px, vec3 py, vec3 n, vec3 look, vec3 key, vec3 q, vec4 stroke, float own) {
  float night = smoothstep(.31, .42, uBarkHour) * (1. - smoothstep(.66, .74, uBarkHour)), one = length(abs(px) + abs(py)), w = clamp(9. * one, .012, .20);
  vec2 R, k = normalize(key.xz), side = vec2(${Ql.side.map(Yo)}); float r, out_; vec4 s = barkTile(p, px, py, n, own, R, r, out_); s = mix(vec4(.5, .5, 0., 0.), s, uBarkOn);
  vec2 round_ = own > .5 ? normalize(n.xz + 1e-4) : normalize(mix(R, n.xz, .42)); vec3 t = q + vec3(.10, 0., .06) * q.y;
  float long_ = mossNoise(t * vec3(8.5, .62, 8.5) + 5.), pull = mossNoise(t * vec3(11., .50, 11.) + 23.), torn = .20 * (s.r - .5) + .16 * (s.g - .5);
  float lie = dot(round_, side) + .60 * (long_ - .5) + .36 * (s.r - .5) + .18 * (s.g - .5), dark = 1. - smoothstep(.46 - w, .46 + w, lie);

  float sunk = (1. - own) * max(1. - smoothstep(1.28, 1.78, p.y + .22 * (long_ - .5)), .9 * smoothstep(.80, 1.45, r));
  float laid_ = night < 1. ? mossNoise(t * vec3(25., 1.0, 25.) + 53.) + .22 * (s.g - .5) + .34 * (s.r - .5) : 0., need = mix(.84, .53, smoothstep(.42, 1.06, lie)) + .06 - .10 * smoothstep(1.9, 2.8, p.y) + .30 * sunk, lit = (1. - night) * (1. - dark) * smoothstep(need - .5 * w, need + .5 * w, laid_) * (1. - smoothstep(.1, .4, s.b));
  vec3 c = mix(${Kr("middle")} * mix(.72, 1.22, smoothstep(.44 - w, .44 + w, s.r)), ${Kr("dark")}, dark);

  float up = smoothstep(.60 - w, .60 + w, pull + torn), down = 1. - smoothstep(.40 - w, .40 + w, pull + torn);
  c *= 1. + (.22 + .24 * dark) * up - .30 * down + (.16 + .50 * dark) * (s.r - .5) + .26 * (s.g - .5); c = mix(c, ${Kr("lit")} * (1. + .22 * (s.g - .5)), lit);
  if (night > 0. && own < .5 && out_ < 1. && dot(R, vec2(${Yo(Math.cos(Xr.toward))}, ${Yo(Math.sin(Xr.toward))})) > .42) { vec2 m = moonStrokes(r, one); c = mix(c, mix(${vn(fm.far)}, ${vn(fm.near)}, m.y) * (1. + .16 * (s.g - .5)), m.x * night * (1. - out_) * (1. - .75 * smoothstep(.3, .7, s.b)) * uBarkOn); }

  float some = smoothstep(.44, .56, mossNoise(q * vec3(3.3, .75, 3.3) + 41.)), ends = 1. - smoothstep(.36, .44, pull);
  c *= 1. - .70 * s.b * max(ends, mix(.42, some, dark));

  float ro = max(smoothstep(.46, .95, r) * (1. - smoothstep(1.5, 2.5, p.y)), own), turn_ = .21 * (1. - night), over = abs(mix(dot(vec3(R.x, 0., R.y), look), dot(n, look), ro)), skin_ = abs(dot(n, look)); vec2 across = normalize(vec2(-look.z, look.x) + 1e-4), at_ = vec2(k.x - turn_ * k.y, k.y + turn_ * k.x); float hand = dot(across, at_), way = smoothstep(.04, .20, abs(hand)) * mix(smoothstep(.50, .74, dot(R, across) * sign(hand)), smoothstep(-.1, .2, dot(n.xz, at_)), ro);
  float in_ = max(max(mix(.30, .11, ro) * (1. - sqrt(max(0., 1. - over * over))), mix(.20, .40, ro) * over * one / max(fwidth(over), 1e-5)), .11 * (1. - sqrt(max(0., 1. - skin_ * skin_))) + .5 * step(.55, skin_)), dab = mossNoise(vec3(q.x * 1.5, q.y * 2.6, q.z * 1.5) + 77.) + .10 * (s.g - .5) + .08 * (s.r - .5);
  float wide = mix(.042, .030, ro) * smoothstep(.28, .74, dab) * (.7 + .6 * s.g) * way, e = smoothstep(.002, .008, wide) * (1. - smoothstep(wide - .7 * one - .002, wide + .7 * one + .002, in_)) * (1. - .45 * smoothstep(.15, .45, s.b));
  c = mix(c, ${Kr("grass")} * (.75 + .5 * s.g), sunk * mix(.50, .72, night)); e *= .66 * (1. - night);
  barkEdge = mix(${Kr("quiet")}, ${Kr("edge")}, smoothstep(1.70, 2.05, p.y));
  return vec4(c, e);
}
`,qn={from:[.055,.114],to:[.88,.93],side:[-.866,.5],dark:[.17,.098,.14],middle:[.265,.125,.078],gold:[.415,.285,.165],green:[.15,.165,.03]},hm=`
float barkLowSun() { return smoothstep(${qn.from.map(Yo)}, uBarkHour) * (1. - smoothstep(${qn.to.map(Yo)}, uBarkHour)); }
vec3 barkLow(vec3 p, vec3 px, vec3 py, vec3 n, vec3 q, float seen, float own) {
  vec2 R; float r, out_, a_, one = length(abs(px) + abs(py)), w = clamp(9. * one, .012, .20); vec4 s = mix(vec4(.5, .5, 0., 0.), barkTile(p, px, py, n, own, R, r, out_), uBarkOn);
  vec2 round_ = own > .5 ? normalize(n.xz + 1e-4) : normalize(mix(R, n.xz, .42)); vec3 t = q + vec3(.10, 0., .06) * q.y;
  float long_ = mossNoise(t * vec3(8.5, .62, 8.5) + 5.), pull = mossNoise(t * vec3(11., .50, 11.) + 23.), torn = .20 * (s.r - .5) + .16 * (s.g - .5);
  float lie = dot(round_, vec2(${qn.side.map(Yo)})) + .80 * (long_ - .5) + .36 * (s.r - .5) + .18 * (s.g - .5), shut = 1. - smoothstep(-.05, .05, seen - .5 + .34 * (long_ - .5) + .30 * (s.r - .5) + .12 * (s.g - .5)), dark = max(shut, 1. - smoothstep(.42 - w, .42 + w, lie)), lit = smoothstep(.80 - w, .80 + w, lie);
  vec3 c = mix(mix(${vn(qn.middle)}, ${vn(qn.gold)}, lit), ${vn(qn.dark)}, dark);
  float up = smoothstep(.60 - w, .60 + w, pull + torn), down = 1. - smoothstep(.40 - w, .40 + w, pull + torn);
  c *= 1. + (.26 + .22 * dark) * up - (.28 + .10 * dark) * down + (.44 + .36 * dark) * (s.r - .5) + (.24 + .12 * dark) * (s.g - .5);
  float ridge = abs(mossNoise(t * vec3(13., .55, 13.) + 61.) + .10 * (s.g - .5) - .5), wide = .034 * smoothstep(.28, .62, 1. - long_ + .5 * (s.r - .5)), v = clamp(5. * one, .006, .10);
  c *= 1. - .52 * (1. - smoothstep(wide - v, wide + v, ridge)) * smoothstep(.0, .02, wide);
  float some = smoothstep(.50, .60, mossNoise(q * vec3(4., 1.1, 4.) + 41.)), knot = s.b * max(some, .75 * dark), lip = 0.; vec2 b_;
  if (some * s.a > .04 && s.b < .9 && dark < .9) lip = uBarkOn * some * max(0., barkTile(p + vec3(0., .020, 0.), px, py, n, own, b_, a_, a_).b - s.b);
  c *= 1. - .68 * knot; c = mix(c, c * 1.5 + ${vn(qn.gold.map(e=>e*.12))}, lip * (1. - .5 * dark));
  return mix(c, ${vn(qn.green)} * (.45 + .75 * lit + .3 * (s.r - .5)), .55 * (1. - own) * (1. - smoothstep(1.30, 1.64, p.y + .16 * (s.r - .5))));
}
`;var Ba={tile:{value:null},on:{value:0}},Hx=`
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
`,Wx=`
vec4 at(ivec2 p) { ivec2 n = textureSize(uFrom, 0); return texelFetch(uFrom, (p + n) % n, 0); }
float up(ivec2 p) { vec4 a = at(p); return (a.r + a.g / 255.) * 5.; }
vec4 paint(vec2 uv) {
  ivec2 p = ivec2(gl_FragCoord.xy), i = ivec2(2, 0); float m = 4. * 3. / float(textureSize(uFrom, 0).x); vec4 a = at(p);
  return vec4(clamp(.5 + .5 * .008 * vec2(up(p + i) - up(p - i), up(p + i.yx) - up(p - i.yx)) / m, 0., 1.), a.b, a.a);
}
`;async function vm(e,t){let o=Ma(e,Hx,t,"coat-height");await e.compileAsync(o.scene,o.camera);let n=o.paint(!1),r=Ma(e,Wx,t,"trowel",n.texture);await e.compileAsync(r.scene,r.camera),Ba.tile.value=r.paint().texture,n.dispose(),Ba.on.value=1}function xm(e,t,o=0){let n=new Int32Array(t*t),r=n.length,a=0,s=0,i=0;for(;i<r;){for(;s<24;)a|=(e[o++]|0)<<24-s,s+=8;let h=a>>>28,d=i+16<r?i+16:r;for(a<<=4,s-=4;i<d;i++){let p=0,f;for(;s<24;)a|=(e[o++]|0)<<24-s,s+=8;for(;(f=Math.clz32(~a))>=s;)for(p+=s,a=s=0;s<24;)a|=(e[o++]|0)<<24-s,s+=8;for(p+=f,a=a<<f<<1,s-=f+1;s<24;)a|=(e[o++]|0)<<24-s,s+=8;let v=h?p<<h|a>>>32-h:p;a<<=h,s-=h;let u=i%t;n[i]=(v&1?-(v+1>>1):v>>1)+(i<t?u?n[i-1]:0:u?n[i-1]+n[i-t]-n[i-t-1]:n[i-t])}}return n}function gm(e){let t=new DataView(e).getUint32(0,!0),o=JSON.parse(new TextDecoder().decode(new Uint8Array(e,4,t)).trimEnd()),n=new Uint8Array(e,4+t),r=xm(n,o.island.N),a=xm(n,o.ground.N,o.island.bytes),s=({N:i,x0:h,z0:d,cw:p,ch:f},v)=>{let u=new Float32Array(r.length);for(let l=0;l<u.length;l++)u[l]=(r[l]+(v?v[l]:0))/o.scale;return{N:i,x0:h,z0:d,cw:p,ch:f,h:u}};return{island:s(o.island),ground:s(o.ground,a),profile:o.profile}}function ym(e){let t=e?.polygon;if(!Array.isArray(t)||t.length<3||t.length>32||!t.every(o=>Array.isArray(o)&&o.length===2&&o.every(Number.isFinite))||!Array.isArray(e.center)||e.center.length!==2||!e.center.every(Number.isFinite))throw new Error("Invalid boat waterline");if(!Ox(e.center,t)||t.some(o=>Math.hypot(o[0]-e.center[0],o[1]-e.center[1])>2))throw new Error("Boat waterline exceeds shader bounds or has invalid winding");return e}function Ox(e,t){return t.every((o,n)=>{let r=t[(n+1)%t.length];return(r[0]-o[0])*(e[1]-o[1])-(r[1]-o[1])*(e[0]-o[0])>=-1e-7})}var wm=`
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
`;var _m=e=>e.extensions.has("WEBGL_compressed_texture_etc")&&!e.extensions.has("EXT_texture_compression_bptc");function bm(e){let t=new Uint8Array(e),o=new DataView(e),n=A=>o.getUint32(A,!0),r=n(48),a=n(64);if(n(12)||n(44)!==1||t[r+12]!==163||o.getUint16(r+10,!0)!==40||n(32)>1||n(36)!==1)throw new Error("not an opaque ETC1S picture");let s=n(20),i=n(24),h=n(40),d=0,p=0,f=0,v=0,u=(A,D)=>{d=A,p=A+D,f=v=0},l=A=>{for(;v<A;)f|=(d<p?t[d++]:0)<<v,v+=8;let D=f&(1<<A)-1;return f>>>=A,v-=A,D},b=A=>{for(;v<16;)f|=(d<p?t[d++]:0)<<v,v+=8;let D=A.of[f&A.mask],B=D>>>16;return f>>>=B,v-=B,D&65535},y=A=>{let D=0,B=0,P;do P=l(A+1),D|=(P&(1<<A)-1)<<B,B+=A;while(P>>A);return D},E=A=>{let D=Math.max(1,...A),B=new Uint32Array(1<<D),P=new Uint32Array(18),O=new Uint32Array(18);for(let W of A)W&&P[W]++;for(let W=1;W<17;W++)O[W+1]=O[W]+P[W]<<1;return A.forEach((W,C)=>{if(!W)return;let q=O[W]++,$=0;for(let V=0;V<W;V++)$=$<<1|q&1,q>>=1;for(;$<B.length;$+=1<<W)B[$]=W<<16|C}),{of:B,mask:B.length-1}},g=()=>{let A=l(14);if(!A)return null;let D=new Array(21).fill(0),B=[17,18,19,20,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15,16],P=l(5);for(let C=0;C<P;C++)D[B[C]]=l(3);let O=E(D),W=new Array(A).fill(0);for(let C=0;C<A;){let q=b(O);if(q<17)W[C++]=q;else if(q===17)C+=l(3)+3;else if(q===18)C+=l(7)+11;else{let $=q===19?l(2)+3:l(7)+7,V=W[C-1];for(;$-- >0;)W[C++]=V}}return E(W)},S=o.getUint16(a,!0),w=o.getUint16(a+2,!0),m=[n(a+4),n(a+8),n(a+12)],x=a+20+20*h,M=new Uint32Array(S),_=new Uint32Array(w);u(x,m[0]);{let A=[g(),g(),g()],D=g(),B=l(1),P=[16,16,16],O=0;for(let W=0;W<S;W++){O=O+b(D)&7;for(let C=0;C<(B?1:3);C++)P[C]=P[C]+b(A[P[C]<=9?0:P[C]<=21?1:2])&31;B&&(P[1]=P[2]=P[0]),M[W]=(P[0]<<3|P[1]<<11|P[2]<<19|(O<<5|O<<2|3)<<24)>>>0}}u(x+m[0],m[1]);{if(l(2))throw new Error("a shared palette");let A=l(1),D=A?null:g(),B=[0,0,0,0],P=[3,2,0,1];for(let O=0;O<w;O++){let W=0;for(let C=0;C<4;C++){let q=B[C]=A||!O?l(8):b(D)^B[C];for(let $=0;$<4;$++){let V=P[q>>2*$&3],H=4*$+C,N=H&7,I=H>>3;W|=(V&1)<<8*(3-I)+N|V>>1<<8*(1-I)+N}}_[O]=W>>>0}}u(x+m[0]+m[1],m[2]);let k=g(),z=g(),c=g(),L=g(),T=l(13),R=[];for(let A=0;A<h;A++){let D=Math.max(1,s>>A),B=Math.max(1,i>>A),P=D+3>>2,O=B+3>>2,W=new Uint32Array(2*P*O),C=new Uint32Array(T),q=a+20+20*A,$=T>>1,V=0,H=0,N=0,I=0,Z=0,oe=new Uint16Array(P),J=new Uint8Array(P+1);u(n(80+24*A)+n(q+4),n(q+8));for(let re=0,X=0;re<O;re++){let ne=0;for(let ce=0;ce<P;ce++){ce&1||(re&1?H=J[ce]:(I?(I--,H=N):(H=b(k),H===256?(I=y(4)+2,H=N):N=H),J[ce]=H>>4));let Q=H&3,te=oe[ce];H>>=2,Q===1?Z=te:Q===2?Z=ne:Q===3&&(Z+=b(z),Z>=S&&(Z-=S)),ne=te,oe[ce]=Z;let ee;if(V)V--,ee=w;else if(ee=b(c),ee===w+T){let Y=b(L);V=(Y===63?y(7):Y)+2,ee=w}if(ee>=w){let Y=ee-w;ee=C[Y],Y&&(C[Y]=C[Y>>1],C[Y>>1]=ee)}else C[$++]=ee,$===T&&($=T>>1);W[X++]=M[Z],W[X++]=_[ee]}}R.push({data:new Uint8Array(W.buffer),width:D,height:B})}return{width:s,height:i,levels:R,srgb:t[r+13]===1&&t[r+14]===2}}var ai=class{#e=null;#t="";#o=[];#n=typeof Worker>"u";#r(t){return this.#n?new Promise(o=>o(bm(t))):(this.#e||(this.#t=URL.createObjectURL(new Blob([`const etcOf=${bm.toString()};onmessage=({data})=>{try{const p=etcOf(data);postMessage(p,p.levels.map((l)=>l.data.buffer))}catch(e){postMessage({wrong:e.message})}}`],{type:"text/javascript"})),this.#e=new Worker(this.#t),this.#e.onmessage=({data:o})=>{let[n,r]=this.#o.shift();o.wrong?r(new Error(o.wrong)):n(o)},this.#e.onerror=o=>{for(let[,n]of this.#o.splice(0))n(new Error(o.message||"the pictures' worker stopped"))}),new Promise((o,n)=>{this.#o.push([o,n]),this.#e.postMessage(t,[t])}))}async _createTexture(t){let{width:o,height:n,levels:r,srgb:a}=await this.#r(t),s=new Uf(r,o,n,Rf,jo);return s.minFilter=r.length>1?Dr:eo,s.magFilter=eo,s.generateMipmaps=!1,s.needsUpdate=!0,s.colorSpace=a?Eo:Df,s}load(t,o,n,r){fetch(t).then(a=>{if(!a.ok)throw new Error(t+" "+a.status);return a.arrayBuffer()}).then(a=>this._createTexture(a)).then(a=>o?.(a)).catch(a=>r?.(a))}dispose(){this.#e?.terminate(),this.#t&&URL.revokeObjectURL(this.#t),this.#e=null,this.#t="";for(let[,t]of this.#o.splice(0))t(new Error("let go"))}};var Px="6a7fc1c8",Na=null;function Sm(e="./life/",t=Px){return Na||(typeof document>"u"?Na=Promise.resolve(null):(Na=(async()=>{let{MeshoptDecoder:o}=await Re(()=>import("./meshopt_decoder.module-4EC74L3S.js"),"the small life's reader"),n=typeof WebAssembly=="object"&&o.supported?o:(await Re(()=>import("./meshopt_decoder_reference.module-4HGMMLP2.js"),"the small life's reader")).MeshoptDecoder,r=await Re(()=>fetch(e+"small.bin?v="+t).then(a=>{if(!a.ok)throw new Error("small.bin "+a.status);return a.arrayBuffer()}),"the small life");return await n.ready,Cn(n,r)})().catch(o=>(console.warn("the small life stays as it was drawn:",o),null)),Na))}var{sin:go,cos:gn,PI:xn,min:uo,max:fo,hypot:Jl,abs:e0,sqrt:Cx}=Math,ii=2*xn,si=(e,t,o)=>e+(t-e)*o,Fx=.4,Ix=.02,qx=1.15,Gx=new Le;var yn=7,Em=[.9,1.02,1.08,1.04,.92,.66],t0=.088,Mm={full:[0,3,1,4,0,2,5,yn,yn],light:[0,3,1,4,2,yn,yn]},Ux=[[0,.045],[.25,.25],[.5,.435],[.75,.58],[.91,.64],[.985,.61],[.99,.52],[.955,.4],[.915,.27],[.87,.135],[.815,.02],[.755,-.045],[.5,-.05],[.25,-.035],[0,-.03]],Vx=[[0,.02],[.25,.065],[.5,.065],[.67,.02],[.755,-.09],[.768,-.23],[.725,-.375],[.635,-.5],[.505,-.59],[.355,-.62],[.215,-.575],[.105,-.45],[.045,-.29],[0,-.11]],$x=(e,t)=>{let o=e.length-1,n=uo(o-1e-6,fo(0,t*o)),r=Math.floor(n),a=n-r,s=i=>e[fo(0,uo(o,i))];return[0,1].map(i=>{let h=s(r-1)[i],d=s(r)[i],p=s(r+1)[i],f=s(r+2)[i];return .5*(2*d+(p-h)*a+(2*h-5*d+4*p-f)*a*a+(3*d-h-3*p+f)*a*a*a)})};function km(e,t,o){let n=$x(t?Vx:Ux,o),r=(i,h)=>fo(0,1-e0(o-i)/h),a=fo(0,uo(1,(n[0]-.35)/.3)),s=1;return e===1&&(s+=t?.13*r(.5,.09):.1*r(.34,.07)-.05*r(.46,.12)),e>=2&&e<=4&&(s+=a*(t?-.024*gn(o*ii*12)+(e===2?0:.1*r(.5,.06)):-.018*gn(o*ii*12)+.055*r(.41,.05)-.045*r(.56,.1))),e===5&&(s-=t?.05:.03*r(.4,.2)),[n[0]*s,n[1]*s]}var Ha={fly:[.0022,.003],dragon:[.0034,.0078]},o0=4;function zm(e,t=null){let o={pos:[],nor:[],part:[],ink:[],index:[]},n={pos:[],nor:[],part:[],ink:[],index:[],ghost:[]},r=(d,p,f,v,u)=>(d.pos.push(...p),d.nor.push(...f),d.part.push(...v),d.ink.push(...u),d.pos.length/3-1),a=(d,p,f,v,u,l=1)=>{let{pos:b,made:y,index:E}=p,g=b.length/3,S=new Float32Array(g*3),w=d.pos.length/3,m=x=>[b[x*3],b[x*3+1],b[x*3+2]];for(let x=0;x<E.length;x+=3){let[M,_,k]=[0,1,2].map(D=>E[x+D]),z=m(M),c=m(_),L=m(k),T=[0,1,2].map(D=>c[D]-z[D]),R=[0,1,2].map(D=>L[D]-z[D]),A=[T[1]*R[2]-T[2]*R[1],T[2]*R[0]-T[0]*R[2],T[0]*R[1]-T[1]*R[0]];for(let D of[M,_,k])for(let B=0;B<3;B++)S[D*3+B]+=A[B]}for(let x=0;x<g;x++){let[M,_,k]=[0,1,2].map(A=>S[x*3+A]*l),z=Jl(M,_,k)||1,[c,L]=u(y[x*3],y[x*3+1],y[x*3+2]),[T,R]=f(m(x),[M/z,_/z,k/z]);r(d,T,R,v(c,y[x*3],y[x*3+1]),L)}for(let x of E)d.index.push(w+x)},s=({pos:d,index:p})=>{let f=0;for(let v=0;v<p.length;v+=3){let[u,l,b]=[0,1,2].map(y=>p[v+y]*3);f+=(d[l+2]-d[u+2])*(d[b]-d[u])-(d[l]-d[u])*(d[b+2]-d[u+2])}return f<0?-1:1};e.forEach((d,p)=>{let f=(l,b,y=0)=>l.forEach(([E,g,S,w,m],x)=>{let M=l[fo(0,x-1)],_=l[uo(l.length-1,x+1)],k=-(_[1]-M[1])/(e0(_[0]-M[0])+1e-6);for(let z=0;z<b;z++){let c=z/b*ii,L=Jl(1,k),T=r(o,[g*gn(c),w+S*go(c),E],[gn(c)/L,go(c)/L,k/L],[p,0,y,d],y?[m,go(c),gn(c)]:m);if(x){let R=T-b,A=T-z+(z+1)%b;o.index.push(R,A-b,T,A-b,A,T)}}}),v=([l,b,y],[E,g,S],w,m,x,M=0)=>{let _=o.pos.length/3;for(let k=0;k<=m;k++)for(let z=0;z<w;z++){let c=xn*k/m,L=z/w*ii,T=[go(c)*gn(L),gn(c),go(c)*go(L)];if(r(o,[l+E*T[0],b+g*T[1],y+S*T[2]],[T[0]/E,T[1]/g,T[2]/S].map((R,A,D)=>R/Jl(...D)),[p,0,M,d],x),k){let R=_+k*w+z,A=_+k*w+(z+1)%w;k>1&&o.index.push(R-w,A-w,R),k<m&&o.index.push(A-w,A,R)}}},u=(l,b,y)=>l.forEach((E,g)=>{let S=b*(1-.45*g/(l.length-1)),w=r(o,[E[0]-S,E[1],E[2]],[0,1,0],[p,0,0,d],y);r(o,[E[0]+S,E[1]+S,E[2]],[0,1,0],[p,0,0,d],y),g&&o.index.push(w-2,w-1,w,w-1,w+1,w)});if(d<6){let l=t0*Em[d],b=[[.42,.4,.34],[.34,.32,.12],[.075,.05,.038],[.19,.07,.03],[.26,.13,.045],[.21,.24,.4]][d],y=b.map((m,x)=>m*.3+[.01,.008,.008][x]),E=b.map((m,x)=>m*.62+[.02,.014,.008][x]),g=Em[d],S=m=>m.map(x=>x*g),w=[[-.0282,4e-4,4e-4,4e-4,y],[-.0274,.0022,.0021,5e-4,y],[-.025,.0029,.0028,6e-4,b],[-.0226,.0024,.0024,6e-4,y],[-.0206,.0036,.0037,8e-4,b],[-.0165,.0055,.0058,.001,b],[-.011,.0062,.0065,.001,b],[-.0055,.0055,.0056,6e-4,b],[-.0016,.0037,.0037,2e-4,y]];for(let m=0;m<6;m++){let x=.0012+m*.0052,M=[.0039,.0043,.0043,.0039,.0031,.0018][m],_=-42e-5*m*(1+.12*m);w.push([x,M*.9,M*.88,_,y],[x+.0024,M,M,_-1e-4,E])}if(w.push([.0318,3e-4,3e-4,-.0046,y]),t){let m=[.1,.075,.055],x=[.03,.022,.018];a(o,t[d>=2&&d<=4?"fly4":"fly6"],(M,_)=>[S(M),_],M=>[p,0,M,d],(M,_,k)=>k<.5?[0,b]:k<2.5?[0,y.map((z,c)=>si(z,E[c],uo(1,fo(0,k-1))))]:k<3.5?[1,x]:[0,k>5.5?m.map(z=>z*.7):m])}else f(w.map(([m,x,M,_,k])=>[m*g,x*g,M*g,_*g,k]),7);for(let m of[-1,1]){if(t)break;v(S([m*.0023,.0011,-.0262]),S([.0013,.0017,.0017]),6,4,[.03,.022,.018],1),u([[m*.001,.0024,-.0268],[m*.0052,.0062,-.035],[m*.0092,.0088,-.0425],[m*.0118,.0096,-.048]].map(S),62e-5*g,[.1,.075,.055]),v(S([m*.0122,.0097,-.0492]),S([.001,.001,.0024]),5,3,[.16,.1,.05]);for(let x of[-.017,-.011,-.006])u([[m*.003,-.003,x],[m*.0088,-.0052,x-.002],[m*.0108,-.0138,x]].map(S),6e-4*g,[.1,.075,.055])}for(let m=0;m<28;m++){let x=-.5+m*.618%1*(xn+1),M=-.0215+.0185*(m*.382%1),_=.0052+.001*go((M+.0215)/.0185*xn),k=[gn(x),go(x),0],z=[k[0]*_*.92,.001+k[1]*_*.95,M],c=.0013+4e-4*(m%3),L=b.map(R=>R*(.75+.16*(m%5))),T=[[-k[1]*c,k[0]*c,0],[k[1]*c,-k[0]*c,0],[k[0]*.0016,k[1]*.0016,.0046]].map(R=>r(o,S(z.map((A,D)=>A+R[D])),k,[p,0,0,d],L));o.index.push(...T)}{let m=[[-1,-1],[1,-1],[-1,1],[1,1]].map(([x,M])=>(n.ghost.push(0),r(n,[x*.088*g-.006,-.005,M*.072*g+.012],[0,1,0],[p,0,0,d],[x,M,0])));n.index.push(m[0],m[2],m[1],m[1],m[2],m[3])}for(let m of[-1,1])for(let x of[1,0]){if(t){let P=t[`wing${d}${x}`],[O,W]=Ha.fly,C=(x?-.0052:-.0105)*g;a(o,P,([q,$,V],[H,N,I])=>[[m*(O+q*l),W+$*l,C+V*l],[m*H,N,I]],(q,$,V)=>[p,m*(1+x),V,d],(q,$)=>[0,[...km(d,x,q).map(V=>V*$),q]],s(P));continue}let M=12,_=3,k=(x?-.0052:-.0105)*g,[z,c]=Ha.fly,L=[p,m*(1+x)],T=(P,O,W)=>{let C=O/W,[q,$]=km(d,x,C).map(H=>H*P),V=.06*go(uo(1,q)*xn)*(1-.4*x)+(x?-.008:.01);return r(o,[m*(z+q*l),c+V*l,k-$*l],[-m*.18*gn(uo(1,q)*xn),1,0],[...L,P,d],[q,$,C])},R=r(o,[m*z,c,k],[0,1,0],[...L,0,d],[0,0,0]),A=Array.from({length:M+1},(P,O)=>T(.4,O,M)),D=Array.from({length:M+1},(P,O)=>T(.74,O,M)),B=Array.from({length:M*_+1},(P,O)=>T(1,O,M*_));for(let P=0;P<M;P++){o.index.push(R,A[P],A[P+1],A[P],D[P],A[P+1],A[P+1],D[P],D[P+1]);for(let O=0;O<_;O++)o.index.push(O<2?D[P]:D[P+1],B[P*_+O],B[P*_+O+1]);o.index.push(D[P],B[P*_+2],D[P+1])}}}else{let l=[.03,.04,.026],b=[.3,.42,.08];if(t)a(o,t.dragon,(y,E)=>[y,E],(y,E,g)=>[p,0,y,d],(y,E,g)=>g<.5?[0,b]:g<1.5?[1,[.045,.2,.165]]:g<2.5?[2,[y,E,0]]:g<3.5?[3,[y,E,0]]:[0,l]);else{for(let x of[-1,1])v([x*.0034,.0012,-.0292],[.004,.0044,.0043],10,7,[.045,.2,.165],1);v([0,-.0016,-.0318],[.003,.003,.0026],7,5,b),v([0,.0036,-.0316],[.0013,.0011,.0012],5,3,b),f([[-.0252,.0016,.0016,0,0],[-.024,.0028,.003,0,.04],[-.0215,.005,.0058,-4e-4,.15],[-.017,.0064,.0078,2e-4,.35],[-.011,.0067,.0082,.001,.6],[-.0055,.0056,.0066,.0012,.82],[-.0018,.0036,.004,.001,.97],[-4e-4,.0028,.0028,8e-4,1]],12,3);let y=[.0034,.004,.0027,.0025,.0026,.0028,.0031,.0032,.0029,.0022],E=[.6,.9,1.2,1.2,1.2,1.15,1.05,.8,.7,.55],g=E.reduce((x,M)=>x+M,0),S=[],w=-8e-4,m=x=>{let M=x/.08;return 8e-4+.003*go(M*xn*.8)-.0062*M*M};y.forEach((x,M)=>{let _=.08*E[M]/g,k=y[M+1]??.0016;for(let[z,c]of[[0,.84],[.12,1],[.9,1.02]]){let L=w+_*z,T=si(x,k,fo(0,z-.1)/.9)*c;S.push([L,T,T*.92,m(L),M+uo(.999,z)])}w+=_}),S.push([w,9e-4,9e-4,m(w),9.999]),f(S,8,2);for(let x of[-1,1]){u([[x*8e-4,m(w)+2e-4,w-6e-4],[x*.0022,m(w)+4e-4,w+.004],[x*.0019,m(w),w+.0078]],.001,l);for(let[M,_]of[-.0225,-.0195,-.0165].entries())u([[x*.003,-.0048,_],[x*.0062,-.0092,_-.003],[x*.0026,-.012,_-.007+.001*M]],45e-5,l)}}for(let y=0;y<o0;y++)for(let E of[-1,1])for(let g of[1,0])i(p,E,g,.066,d,y)}});function i(d,p,f,v,u,l){let[y,E]=Ha.dragon,g=f?-.0068:-.0142,S=m=>{let x=Cx(fo(0,1-fo(0,(m-.8)/.2)**2)),M=(.0022+.0016*go(m*xn)-6e-4*fo(0,1-e0(m-.47)/.05))*x,_=(f?si(.006,.0165,uo(1,m/.16)**.7)*(1-.34*fo(0,m-.22)/.78):si(.003,.0122,uo(1,m/.34)**.8)*(1-.1*fo(0,m-.5)/.5))*x;return[M,-_]},w=-1;for(let m=0;m<=10;m++){let x=1-(1-m/10)**1.35,M=(f?.05:-.075)*v*x,[_,k]=S(x),z=[_,k*.45,k].map((c,L)=>{let T=r(n,[p*(y+x*v),E+.03*v*go(x*xn)-(L===1?5e-4:0),g+M-c],[L===0?.1:0,1,L===0?-.25:.12],[d,p*(1+f),x,u],[x*v,c,L===0?0:(_-c)/(_-k)]);return n.ghost.push(l),T});w>=0&&n.index.push(w,w+1,z[0],w+1,z[1],z[0],w+1,w+2,z[1],w+2,z[2],z[1]),w=z[0]}}let h=d=>{let p=new qe;for(let[f,v,u]of[["position",3,d.pos],["normal",3,d.nor],["part",4,d.part],["ink",3,d.ink],...d.ghost?[["ghost",1,d.ghost]]:[]])p.setAttribute(f,new pt(u,v));return p.setIndex(d.index),p.boundingSphere=new Mo(new K,1e4),p};return{solid:h(o),clear:h(n)}}var Lm=e=>e.map(t=>t.toFixed(4)).join(", "),jx=e=>`attribute vec4 part; attribute vec3 ink; uniform vec4 flyAt[${e}], flyHow[${e}]; uniform vec3 flyGive[${e}]; uniform float flyClock, flyAll; varying vec4 vPart; varying vec3 vInk, vFace, vAt, vOwn; varying vec2 vShow;
#ifdef GHOSTS
attribute float ghost;
#endif
vec3 about(vec3 v, vec3 lean, float yaw) { float s = sin(lean.x), c = cos(lean.x); v = vec3(c * v.x - s * v.y, s * v.x + c * v.y, v.z); s = sin(lean.y); c = cos(lean.y); v = vec3(v.x, c * v.y - s * v.z, s * v.y + c * v.z); s = sin(yaw); c = cos(yaw); return vec3(c * v.x + s * v.z, v.y, c * v.z - s * v.x); }
void main() {
  int k = int(part.x + .5); vec4 a = flyAt[k], h = flyHow[k]; h.w *= flyAll; vec3 give = flyGive[k]; vec3 p = position, n = normal; vPart = part; vInk = ink; vShow = vec2(1., 0.);
  if (part.y != 0.) {
    float side = sign(part.y), hind = abs(part.y) - 1., up, more = 0., swing = 0.; vec2 hinge = part.w > 5.5 ? vec2(${Lm(Ha.dragon)}) : vec2(${Lm(Ha.fly)});
    float x = abs(p.x) - hinge.x, y = p.y - hinge.y, r = x / ${(t0*1).toFixed(3)};
    #ifdef GHOSTS

      float q = ghost / ${(o0-1).toFixed(1)} * 3.14159; up = mix(.05 - .10 * hind, .13 + (.60 - .10 * hind) * cos(q) + .055 * sin(flyClock * 23. + ghost * 1.7 + hind * 2.2 + part.x), h.z); swing = .42 * (up - .13) * h.z; vShow = vec2(mix(step(ghost, .5), .30 + .34 * abs(cos(q)), h.z), h.z); more = .10 * sin(up * 2.) * h.z;
    #else

      up = h.z * (1. - .10 * hind) + give.x * .30 * hind; more = give.x * (.62 * r + .95 * clamp(p.z / ${t0.toFixed(3)} + .10, -.25, .7) * smoothstep(.05, .5, r)); swing = .10 * give.x;
    #endif
    float mean = up + .5 * more, t = sin(mean), u = cos(mean), tn = sin(up + more), un = cos(up + more), nx = n.x * side; p = vec3(side * (hinge.x + x * u - y * t), hinge.y + x * t + y * u, p.z + x * swing); n = vec3(side * (nx * un - n.y * tn), nx * tn + n.y * un, n.z);
  }
  #ifdef GHOSTS
  else if (part.w < 5.5) { vShow = vec2(give.z, 2.); h.w *= step(.01, give.z); }
  #endif
  else if (part.z > 1.5 && part.z < 2.5) { float z = max(0., p.z); p.y += give.y * z * z * 5.; n.z -= give.y * z * 10. * n.y; }
  vOwn = p; p = about(p * h.w, h.xyz, a.w) + a.xyz; vFace = about(n, h.xyz, a.w); vAt = p; vec4 e = viewMatrix * vec4(p, 1.); if (vShow.y > 1.5) e.xyz *= 1. - .005 / length(e.xyz); gl_Position = h.w < .01 ? vec4(2., 2., 2., 1.) : projectionMatrix * e;
}`,Tm=`const vec3 SUN = vec3(.840, .242, .485);

vec3 daylight(vec3 n, float thin) { float d = dot(n, SUN), through = thin * smoothstep(.02, .30, -d), lit = smoothstep(-.02, .13, d), high = smoothstep(.70, .80, d); vec3 c = mix(vec3(.44, .47, .69), vec3(1.18, 1.05, .86), lit); c = mix(c, vec3(1.30, 1.20, 1.02), high * .8); return mix(c, vec3(1.22, 1.00, .66), .80 * through) * (.90 + .10 * n.y); }`,Kx=`float wpSpot(vec2 q, vec2 at, vec2 r, float px) { float d = length((q - at) / r); return 1. - smoothstep(1. - px / r.x, 1. + px / r.x, d); }
float wpHash(vec2 p) { return fract(sin(dot(p, vec2(27.1, 91.7))) * 43758.5); }

vec2 wpVeins(vec2 q, float hind, float px) {
  vec2 dir = hind < .5 ? vec2(.885, .466) : vec2(.80, -.60), c = q - (hind < .5 ? vec2(.03, .015) : vec2(.02, -.01)); float a = dot(c, dir), b = dot(c, vec2(-dir.y, dir.x)), end = hind < .5 ? .52 : .36, cell = (length(vec2((a - end * .5) / (end * .5), b / (.075 - .030 * hind + .05 * a))) - 1.) * .06;
  vec2 o = q - dir * end * .45; float fan = atan(dot(o, vec2(-dir.y, dir.x)), dot(o, dir)), many = hind < .5 ? 2.5 : 2.2, f = fract(fan * many + .5) - .5, line = abs(f) * length(o) * 6.2832 / (many * 6.2832), out_ = smoothstep(.0, .012, cell), w = .0030 + .0022 * (1. - smoothstep(.2, .9, length(q)));
  float ink = max((1. - smoothstep(w, w + .0025 + px, abs(cell))) * smoothstep(.04, .12, a), (1. - smoothstep(w, w + .0025 + px, line)) * out_); return vec2(ink * (1. - smoothstep(.012, .045, px)), sin(f * 6.2832) * out_ + .6 * clamp(b * 14., -1., 1.) * (1. - out_)); }
vec3 wingPaint(float kind, vec2 q, float r, float u, float hind, float under, float px) {
  float ang = atan(q.y + .10, q.x + .02), vein = wpVeins(q, hind, px).x;
  float dust = mix(.55, 1., 1. - smoothstep(.10 - px, .115 + px, length(q) + .005 * sin(ang * 30.))) * (1. - smoothstep(.185 - px, .200 + px, length(q) + .008 * sin(ang * 23.))), rim = smoothstep(.17, .24, u) * (1. - smoothstep(.76, .82, u)), edge = r * rim, scale = .93 + .14 * wpHash(floor(q * 95.)) * (1. - smoothstep(.004, .012, px)); vec3 c;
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
}`,Xx=`varying vec4 vPart; varying vec3 vInk, vFace, vAt, vOwn; varying vec2 vShow; ${Tm}
${Kx}
void main() { vec3 n = normalize(vFace), look = normalize(cameraPosition - vAt), c; vec3 wide = fwidth(vInk); float thin = 0.;
  if (part_wing(vPart.y)) { float back = step(dot(n, look), 0.), hind = abs(vPart.y) - 1., px = max(wide.x, wide.y); c = wingPaint(vPart.w, vInk.xy, vPart.z, vInk.z, hind, back, px); if (back > .5) n = -n; thin = vPart.w < 1.5 ? .85 : .45;

    float fold = wpVeins(vInk.xy, hind, px).y * smoothstep(.20, .50, length(vInk.xy)) * (1. - smoothstep(.015, .05, px)) * (1. - 2. * back); c *= 1. + .065 * fold; c += (c * .30 + vec3(.010, .011, .016)) * pow(1. - abs(dot(n, look)), 3.); }
  else { float how = vPart.z; c = vInk;
    if (how > 1.5) { float a = vInk.x, up = vInk.y, w = wide.y + .02;
      if (how < 2.5) { float ring = floor(a), t = a - ring; vec3 sky = mix(vec3(.055, .260, .560), vec3(.030, .300, .420), smoothstep(6., 10., a)); sky = mix(vec3(.170, .330, .060), sky, smoothstep(.8, 1.6, a)); sky = mix(sky, sky * vec3(1.35, 1.30, 1.15), smoothstep(-.1 - w, -.1 + w, -up) * .5);
        float line = .80 - .34 * smoothstep(.55, .98, t) - .22 * (1. - smoothstep(.02, .16, t)) - .10 * sin(t * 3.14); c = mix(sky, vec3(.016, .018, .022), max(smoothstep(line - w, line + w, up), max(smoothstep(.955, .975, t), 1. - smoothstep(.015, .035, t)) * .85)); }
      else { float seam = min(abs(a - .36 - .10 * up), abs(a - .66 - .10 * up)); c = mix(vec3(.085, .225, .060), vec3(.215, .400, .130), smoothstep(.1, .5, up)); c = mix(c, vec3(.045, .070, .020), (1. - smoothstep(.018, .040 + wide.x, seam)) * smoothstep(-.7, -.4, up)); c = mix(c, vec3(.080, .130, .035), smoothstep(-.45, -.8, up)); c = mix(c, vec3(.10, .20, .05), smoothstep(.93, .97, up) * .7); } }
    float edge = 1. - max(dot(n, look), 0.), nap = edge * edge, gloss = pow(max(dot(n, normalize(look + SUN)), 0.), 28.); if (vPart.w < 5.5 && how < .5) c += (c * .9 + .012) * nap;
    if (how > .5 && how < 1.5) { c = mix(c, c * .55, smoothstep(.93, .98, dot(n, look)) * step(5.5, vPart.w)); c += vec3(.30, .34, .33) * smoothstep(.72, .84, gloss) + vec3(.05, .09, .10) * nap; } else if (vPart.w > 5.5) c += vec3(.20, .22, .20) * smoothstep(.40, .65, gloss) + c * .5 * nap; }
  gl_FragColor = vec4(c * daylight(n, thin), 1.);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`.replace("part_wing(vPart.y)","abs(vPart.y) > .5"),Yx=`varying vec4 vPart; varying vec3 vInk, vFace, vAt, vOwn; varying vec2 vShow; ${Tm}
void main() {
  if (vShow.y > 1.5) { float r = length(vInk.xy * vec2(1., 1. + .25 * abs(vInk.x))); gl_FragColor = vec4(.055, .045, .110, .46 * vShow.x * (1. - smoothstep(.35, 1., r))); return; }
  vec3 n = normalize(vFace), look = normalize(cameraPosition - vAt); if (dot(n, look) < 0.) n = -n; float px = max(fwidth(vInk.x), fwidth(vInk.y)), t = vPart.z, x = vInk.x, y = vInk.y, hold = 1. - smoothstep(.0006, .0016, px), wz = fwidth(vInk.z);
  float lead = 1. - smoothstep(.05, .07 + wz, vInk.z), trail = smoothstep(.95 - wz, .97, vInk.z), rib = 1. - smoothstep(.00022, .00040 + px, abs(y - .0008 - .010 * x)), rib2 = 1. - smoothstep(.0002, .0004 + px, abs(y + .0020 + .045 * x)), rib3 = 1. - smoothstep(.0002, .0004 + px, abs(y + .0045 + .075 * x));
  vec2 g = vec2(x / .0031 + .5 * mod(floor(y / .0023), 2.), y / .0023), f = abs(fract(g) - .5); float cell = smoothstep(.40, .47, max(f.x, f.y)) * hold, knot = (1. - smoothstep(.006, .012 + wz, abs(t - .47))) * step(vInk.z, .30);
  float vein = clamp(max(max(lead, trail * .5), max(max(max(rib, rib2) * .8, rib3 * .6), max(cell * .55, knot))), 0., 1.), mark = smoothstep(.79, .80, t) * (1. - smoothstep(.875, .885, t)) * (1. - smoothstep(.22, .26, vInk.z)); vein *= 1. - .55 * vShow.y; mark *= 1. - .4 * vShow.y; vec3 c = mix(vec3(.74, .76, .66), vec3(.86, .66, .30), .25 + .45 * (1. - vInk.z)); c = mix(c, vec3(.050, .036, .024), max(vein, mark));

  vec2 h = fract(sin(vec2(dot(floor(g), vec2(12.7, 41.3)), dot(floor(g), vec2(63.1, 9.7)))) * 4375.5) - .5; vec3 m = normalize(n + .16 * vec3(h.x, 0., h.y) * hold); float turned = 1. - max(dot(n, look), 0.), sun = pow(max(dot(m, normalize(look + SUN)), 0.), 26.), sheen = turned * turned * turned;
  float a = clamp(.19 + vein * .52 + mark * .75 + sun * .75 + sheen * .30, 0., .94) * vShow.x * mix(1., smoothstep(.02, .42, 1. - turned), .66 * vShow.y); gl_FragColor = vec4(c * daylight(n, .9) + sun * vec3(1.25, 1.12, .84) + sheen * vec3(.40, .46, .44), a);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`;function Am({scene:e,phone:t=!1}){let o=t?Mm.light:Mm.full,n=o.length,r=Array.from({length:n},()=>new ot),a=Array.from({length:n},()=>new ot),s=Array.from({length:n},()=>new K),i=new Float64Array(n).fill(-9),h={value:0},d={value:1},{solid:p,clear:f}=zm(o),v={flyAt:{value:r},flyHow:{value:a},flyGive:{value:s},flyClock:h,flyAll:d},u=(_,k,z)=>{let c=new Te(_,new St({uniforms:v,vertexShader:jx(n),fragmentShader:k,side:ft,fog:!1,...z}));return c.frustumCulled=!1,c.visible=!1,c.matrixAutoUpdate=!1,e.add(c),c},l=u(p,Xx,{}),b=u(f,Yx,{transparent:!0,depthWrite:!1,defines:{GHOSTS:o0}}),y=Sm().then(_=>{if(!_)return;let k=zm(o,_);for(let[z,c]of[[l,k.solid],[b,k.clear]])z.geometry.dispose(),z.geometry=c}),E=_=>o.flatMap((k,z)=>(_==="butterfly"?k<6:k===_)?[z]:[]);function g(_,k,z,c,L,T,R,A,D=1,B=0){let P=h.value-i[_],O=a[_],W=s[_];if(i[_]=h.value,P>.12||P<0||!(O.w>0))W.x=W.y=0;else if(P>0){let C=uo(1,P*42),q=($,V)=>fo(-V,uo(V,$));o[_]<6&&(W.x+=(q((O.z-A)/P*.026,.46)-W.x)*C),W.y+=(q((O.y-R)/P*.1,.4)-W.y)*uo(1,P*14)}W.z=B,r[_].set(k,z,c,L),a[_].set(T,R,A,D)}let S=new Le,w=new Ut,m=new Mo,x=_=>(m.radius=Fx,m.center.set(_.x,_.y,_.z),w.intersectsSphere(m)?!0:(m.center.y=2*Ix-_.y,w.intersectsSphere(m)));function M(_){let k=!1,z=!1;if(d.value>0){_.updateWorldMatrix(!0,!1);let c=S.copy(_.projectionMatrix).elements;for(let L of[0,5,8,9])c[L]/=qx;w.setFromProjectionMatrix(S.multiply(Gx.copy(_.matrixWorld).invert()));for(let L=0;L<n&&!(k&&z);L++)a[L].w>0&&!(k&&o[L]<yn&&!(s[L].z>.01))&&x(r[L])&&(k=!0,z||=o[L]===yn||s[L].z>.01)}l.visible=k,b.visible=z}return{mesh:l,wings:b,ready:y,roll:o,of:E,pose:g,at:r,how:a,give:s,clock:h,all:d,held:!1,away:_=>{a[_].w=0},look:M,show(){let _=d.value>0;l.visible=_&&a.some(k=>k.w>0),b.visible=_&&o.some((k,z)=>(k===yn||s[z].z>.01)&&a[z].w>0)}}}var{sin:to,cos:wn,PI:r0,min:Zx,max:Bm,abs:a0,hypot:Rm,sqrt:Nm}=Math,Un=2*r0,Qx=(e,t,o)=>e+(t-e)*o,li=[36,52],Do=.02,s0=[{at:[-14.6,-14.2],r:1.5,pads:7},{at:[23.2,20.6],r:1.3,pads:5}],Jx=[[10.75,15.08,2.5],[-8.9,-18.1,2.4]],e3=(e,t)=>{let o=e-nt.centre[0],n=t-nt.centre[1];return a0(o*nt.axis[0]+n*nt.axis[1])<5.5&&a0(n*nt.axis[0]-o*nt.axis[1])<2.4},Dm=[-.72,-.17];function Hm(e){let t=5190,o=()=>(t=Math.imul(t,1664525)+1013904223>>>0)/4294967296,n=[];for(let r of s0){let a=[];for(let s=0;s<9e3&&a.length<r.pads;s++){let i=o()*Un,h=r.r*Nm(o()),d=r.at[0]+wn(i)*h*1.25,p=r.at[1]+to(i)*h,f=o()*Un,v=o(),u=e(d,p);if(u==null||u<Dm[0]||u>Dm[1]||Jx.some(([b,y,E])=>Rm(d-b,p-y)<E)||e3(d,p))continue;let l=.085+.085*v**1.3;a.some(b=>Rm(b[0]-d,b[2]-p)<.98*(b[3]+l))||a.push([d,u,p,l,f,v])}n.push(...a)}return{pads:n}}function Wm(e,{level:t,time:o},n=!1){let r=Hm(e).pads,a=[],s=[],i=[],h=[],d=n?16:22,p=(b,y,E)=>(a.push(...b),s.push(y[0],y[1]),i.push(...E),a.length/3-1);for(let[b,,y,E,g,S]of r){let w=S>.82?.02:.004,m=[0,.5,.86,1],x=a.length/3;m.forEach((M,_)=>{for(let k=0;k<=d;k++){let z=g+.2+(Un-.4)*k/d,c=1+.03*to(z*5+S*30)+.02*to(z*9),L=E*M*(_?c:0),T=_?1:0;p([b+wn(z)*L*T,Do+.007+w*M**4*(1+.5*to(z*3+S*9))+.0025*M*M*to(z*4+S*20),y+to(z)*L*T],[b,y],[S*.9,(z-g)/Un,M])}});{let M=a.length/3,_=Bm(4,Math.round(Un*E/.23));for(let k=0;k<=d;k++)for(let z of[0,1]){let c=g+Un*k/d,L=E*1.03+.075*z;p([b+wn(c)*L,Do+.012,y+to(c)*L],[b,y],[4+S*.9,k/d*_,z])}for(let k=0;k<d;k++){let z=M+k*2;h.push(z,z+2,z+1,z+1,z+2,z+3)}}for(let M=0;M<m.length-1;M++)for(let _=0;_<d;_++){let k=x+M*(d+1)+_;M&&h.push(k,k+1,k+d+1),h.push(k+1,k+d+2,k+d+1)}}let f=r.filter((b,y)=>y%4===1&&b[5]<.8);f.forEach(([b,,y,E,g,S],w)=>{let m=g+3,x=b+wn(m)*E*1.05,M=y+to(m)*E*1.05,_=.07+.02*(S*7.3%1),k=w%4===3?.55:1;if([[5,1,.16,.024,1],[7,.94,.42,.021,2],[6,.74,.78,.017,2],[5,.5,1.12,.012,2]].forEach(([c,L,T,R,A],D)=>{for(let B=0;B<c;B++){let P=g+(B+D*.37)/c*Un,O=_*L,W=Qx(1.35,T,k),C=wn(P),q=to(P),$=a.length/3;for(let V=0;V<=3;V++)for(let H=-1;H<=1;H++){let N=V/3,I=R/.024*.3*_*to(r0*Zx(1,.12+N*.8))**.8*(V===3?.1:1)*H,Z=O*to(W)*N+O*.22*N*N-O*.16*(1-a0(H))*to(r0*N);p([x+C*(O*wn(W)*N+.006)-q*I,Do+.012+.004*D+Z,M+q*(O*wn(W)*N+.006)+C*I],[b,y],[A+S*.9,H,N])}for(let V=0;V<3;V++)for(let H=0;H<2;H++){let N=$+V*3+H;h.push(N,N+1,N+3,N+1,N+4,N+3)}}}),k===1)for(let c=0;c<14;c++){let L=c*2.4,T=.004+.016*Nm(c/14),R=wn(L),A=to(L),D=Do+.03+.014*(1-c/20),B=a.length/3;p([x+R*T*.5-A*.002,Do+.018,M+A*T*.5+R*.002],[b,y],[3,0,0]),p([x+R*T*.5+A*.002,Do+.018,M+A*T*.5-R*.002],[b,y],[3,0,0]),p([x+R*T*1.3,D,M+A*T*1.3],[b,y],[3,0,1]),h.push(B,B+1,B+2)}});let v=new qe;v.setAttribute("position",new pt(a,3)),v.setAttribute("floats",new pt(s,2)),v.setAttribute("made",new pt(i,3)),v.setIndex(h),v.computeVertexNormals();{let b=v.attributes.normal;for(let y=0;y<b.count;y++)b.getY(y)<0&&b.setXYZ(y,-b.getX(y),-b.getY(y),-b.getZ(y))}let u=new Ft({side:ft});u.name="water_lilies",u.customProgramCacheKey=()=>"water-lilies",u.onBeforeCompile=b=>{Object.assign(b.uniforms,{lilyLevel:t,lilyTime:o}),b.vertexShader=`attribute vec2 floats; attribute vec3 made; uniform float lilyLevel, lilyTime; varying vec3 vLily;
`+b.vertexShader.replace("#include <begin_vertex>",`vec3 transformed = position; vLily = made;
      { vec2 arm = position.xz - floats; float a = lilyTime * .62 + floats.x * 1.9 + floats.y * 1.3; transformed.y += lilyLevel - ${Do.toFixed(3)} + .0016 * sin(a * 1.7) + dot(arm, vec2(sin(a), cos(a * .83))) * .018; transformed.xz += .012 * vec2(sin(a * .57), cos(a * .43)); transformed = mix(transformed, vec3(floats.x, ${(Do-.05).toFixed(3)}, floats.y), smoothstep(${li[0].toFixed(1)}, ${li[1].toFixed(1)}, distance(cameraPosition.xz, floats))); }`),b.fragmentShader=`varying vec3 vLily;
`+b.fragmentShader.replace("#include <color_fragment>",t3)};let l=new Te(v,u);return l.name="water_lilies",l.userData.pads=r.length,l.userData.flowers=f.length,v.computeBoundingSphere(),l}var n0={toward:[-.866,-.5],run:1.02};function Om(e,{level:t},o=!1){let n=o?9:14,r=[],a=[],s=[];for(let[p,,f,v,u]of Hm(e).pads){let l=Bm(.03,Do-e(p,f)),b=l*n0.run;for(let[y,E,g,S,w,m]of[[-.012,-.008,1.02,1.2,0,.34],[n0.toward[0]*b,n0.toward[1]*b,.84,1.1+.35*l,l/1.33,.52*Math.exp(-l*.9)]]){let x=r.length/3,M=p+y,_=f+E,k=(z,c,L)=>{r.push(M+wn(c)*v*z,Do+.0035,_+to(c)*v*z),a.push(w,L)};k(0,0,m);for(let[z,c]of[[g*.82,m],[g*S,0]])for(let L=0;L<n;L++)k(z,u+L/n*Un,c);for(let z=0;z<n;z++){let c=x+1+z,L=x+1+(z+1)%n;s.push(x,L,c,c,L,c+n,L,L+n,c+n)}}}let i=new qe;i.setAttribute("position",new pt(r,3)),i.setAttribute("shade",new pt(a,2)),i.setIndex(s),i.computeBoundingSphere();let h=new St({uniforms:{lilyLevel:t},transparent:!0,depthWrite:!1,fog:!1,side:ft,vertexShader:`attribute vec2 shade; uniform float lilyLevel; varying float vShade; void main() { vec3 p = position; p.y += lilyLevel - ${Do.toFixed(3)}; float far = distance(cameraPosition.xz, p.xz); vShade = shade.y * (1. - smoothstep(${(li[0]*.7).toFixed(1)}, ${li[0].toFixed(1)}, far)); p.xz += (cameraPosition.xz - p.xz) * shade.x / (shade.x + max(.05, cameraPosition.y - p.y)); gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.); }`,fragmentShader:`varying float vShade; void main() { gl_FragColor = vec4(.010, .034, .040, vShade);
      #include <colorspace_fragment>
    }`}),d=new Te(i,h);return d.name="lily_shade",d.renderOrder=2,d}var t3=`
{ float kind = floor(vLily.x + .0001), id = (vLily.x - kind) / .9; vec3 c;
  if (kind < .5) { float k = vLily.z, a = vLily.y * 6.28318, foot = fwidth(vLily.z), near = 1. - smoothstep(.05, .20, foot); float vein = abs(fract(vLily.y * 17. + .5) - .5) * 2.; vein = smoothstep(.16 + .10 * k, .02, vein) * smoothstep(.05, .3, k); float web = smoothstep(.30, .0, abs(fract(k * 7. + .25 * sin(a * 17.)) - .5)) * .3 * smoothstep(.2, .6, k);
    c = mix(vec3(.062, .170, .040), vec3(.185, .330, .070), fract(id * 7.31)); c = mix(c, vec3(.340, .390, .090), .55 * step(.86, fract(id * 13.7))); c *= .84 + .22 * k + .10 * sin(a * 3. + id * 20.); c = mix(c, c * 1.55 + .015, vein * .62 * near + web * near * .4); c = mix(c, vec3(.300, .110, .045), .70 * smoothstep(.90, 1., k + .03 * sin(a * 6. + id * 40.))); c = mix(c, vec3(.330, .245, .070), .6 * smoothstep(.55, .9, sin(a * 2. + id * 31.) * sin(k * 5. + id * 17.)));
    if (!gl_FrontFacing) c = mix(c, vec3(.260, .090, .060), .0); }
  else if (kind < 1.5) { c = mix(vec3(.360, .420, .190), vec3(.880, .760, .700), smoothstep(.05, .7, vLily.z)); }
  else if (kind < 2.5) { c = mix(vec3(.860, .610, .520), vec3(.960, .930, .850), smoothstep(.0, .55, vLily.z)); c *= .93 + .07 * sin(vLily.y * 14.) * (1. - smoothstep(.1, .4, fwidth(vLily.y))); c *= mix(.72, 1.06, smoothstep(.0, .5, vLily.z)); }
  else if (kind > 3.5) { float cell = floor(vLily.y), a = fract(sin(cell * 12.9 + id * 78.2) * 43758.5), b = fract(sin(cell * 39.3 + id * 11.1) * 24634.6), x = (fract(vLily.y) - .5) / mix(.22, .42, b); if (a > .36 || abs(x) > 1. || abs(vLily.z - .45 - .3 * (b - .5) + .15 * x * x) > .5 * max(.30, .8 * fwidth(vLily.z)) * (1. - x * x) || fwidth(vLily.z) > .55) discard; c = vec3(.300, .420, .440); }
  else c = mix(vec3(.760, .370, .030), vec3(.980, .720, .110), vLily.z);
  diffuseColor.rgb = c; }
`;var i0=.02,Yr={c:new K(31.3,11.5,-3.2),r:3.4,y0:8.5,y1:14.5};function Pm(e){let t=e>>>0;return()=>{t=t+1831565813>>>0;let o=t;return o=Math.imul(o^o>>>15,o|1),o^=o+Math.imul(o^o>>>7,o|61),((o^o>>>14)>>>0)/4294967296}}var fr=(e,t,o)=>{let n=Math.min(1,Math.max(0,(o-e)/(t-e)));return n*n*(3-2*n)};function o3(e,t={},{side:o=ft,blending:n=_f}={}){return new St({uniforms:{uColor:{value:new st},uColor2:{value:new st},uAlpha:{value:1},uT:{value:0},...t},vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`uniform vec3 uColor, uColor2; uniform float uAlpha, uT; varying vec2 vUv;
      void main(){ vec2 p = vUv; float aa = fwidth(p.x) + fwidth(p.y); vec4 o = vec4(0.); ${e}
        o.a *= uAlpha; if (o.a < 0.02) discard; gl_FragColor = o;
        #include <colorspace_fragment>
      }`,transparent:!0,depthWrite:!1,side:o,blending:n,fog:!1})}function Cm({scene:e,camera:t,groundY:o,still:n=!1,lightTier:r=!1,wind:a=null,seed:s=Math.random()*1e9|0}){let i=Pm(s),h=(F,U)=>F+(U-F)*i(),d=0,p=new K,f=new K;function v(F,U,G=.7){t.getWorldDirection(p),p.y=0,p.lengthSq()<1e-6&&p.set(0,0,-1),p.normalize();let fe=Math.atan2(p.x,p.z)+(i()-.5)*G,ve=h(F,U);return new K(t.position.x+Math.sin(fe)*ve,0,t.position.z+Math.cos(fe)*ve)}let u=Am({scene:e,phone:r}),l=u.of("butterfly").map(F=>({id:F,ph:i()*10,pos:new K,vel:new K,goal:null,rest:0,h:.85,yaw:i()*6.28,perch:null,sat:0,stay:0,off:0,open:1,shown:!1,beat:i()*6.28,pace:[26,21,23,21,25,31][u.roll[F]],lift:0,nod:0,bank:0,up:0,glide:0,calm:h(1,4),kick:0,next:0,sink:0})),b={x:0,z:0,c:0};function y(F,U){let G=a?.();return b.c=G?P1(F,U,G.x,G.y,G.z):0,b.x=G?G.x*(.08+.42*b.c):0,b.z=G?G.y*(.08+.42*b.c):0,b}function E(F,U,G){let fe=u.roll[F.id],ve=fe===1||fe>1&&fe<5;F.calm-=U,ve&&F.calm<0&&G<.6&&(F.glide=h(.3,.8),F.calm=h(1.6,5)+F.glide),F.glide=Math.max(0,F.glide-U),F.glide||(F.beat+=U*F.pace*(.82+.45*G+.1*Math.sin(d*1.3+F.ph)));let ze=Math.sin(F.beat+.55*Math.sin(F.beat)),We=F.glide>0,je=.8+.26*Math.sin(F.beat/6.283*2.4+F.ph)*(1-G)+.2*G,at=We?.34+.05*Math.sin(d*9+F.ph)+.1*b.c:.66-.06*je+.7*je*ze;return F.open+=(at-F.open)*(We?Math.min(1,U*14):Math.min(1,U*60)),F.sink+=((We?1:0)-F.sink)*Math.min(1,U*5),F.lift=We?0:-.013*je*Math.sin(F.beat+.55*Math.sin(F.beat)-.5),F.nod=We?-.05:.1*je*Math.cos(F.beat),ze}let g=new Le,S=[],w={x0:-14,x1:38,z0:-20,z1:18},m=(F,U)=>(F-29.7)**2+(U+3.07)**2<1.9,x=m;function M(F,U,G){for(let fe=0;fe<30;fe++){let ve=F?new K(F.x+h(-G,G),0,F.z+h(-G,G)):new K(h(w.x0,w.x1),0,h(w.z0,w.z1));if(!(F&&Math.hypot(ve.x-F.x,ve.z-F.z)<U)&&o(ve.x,ve.z)>.25&&!x(ve.x,ve.z))return ve}return null}let _=!1,k=!1,z=h(15,35);function c(F){let U=l[0],G=F?new K(F.x,0,F.z):M(v(5,8,.3),0,1.5);return G?(U.pos.set(G.x,o(G.x,G.z)+U.h,G.z),U.goal=M(G,1,3),k=!0,!0):!1}let L=(F,U)=>(F[0]-U[0])**2+(F[1]-U[1])**2+(F[2]-U[2])**2,T=F=>F.stay>1e5,R=null,A=null,D=h(60,150);function B(F,U,G){return L([t.position.x,t.position.y,t.position.z],F)>G*G?!1:(P.set(F[0],F[1],F[2]).applyMatrix4(g),P.z<1&&Math.abs(P.x)<U&&Math.abs(P.y)<U)}let P=new K,O=()=>{t.updateMatrixWorld(),g.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse)};function W(F,U,G){let fe=Math.hypot(G[0]-F,G[2]-U);for(let ve=0;ve<fe-.9;ve+=.3)if(x(F+(G[0]-F)*ve/fe,U+(G[2]-U)*ve/fe))return!1;return!0}let C=F=>l.some(U=>U!==F&&U.pos.distanceToSquared(t.position)<64);function q(F,U){R=F,F.perch=U,F.sat=0,F.stay=h(3,6),F.fanAt=F.fanT=void 0}function $(F){let U=F.sat>0;F.perch=null,F.sat=F.stay=F.rest=0,F.off=2.5,F.lift=F.nod=0,F.beat=1.2,F.up=.9,R===F&&(R=A=null,D=d+(U?h(150,300):h(15,40)));let G=null;for(let ve=0;ve<12&&(G=M(F.pos,3,7),!(G&&W(G.x,G.z,[F.pos.x,0,F.pos.z])));ve++);F.goal=G||M()||F.goal;let fe=Math.atan2(F.goal.z-F.pos.z,F.goal.x-F.pos.x);F.vel.set(.6*Math.cos(fe),0,.6*Math.sin(fe))}function V(){if(D=d+3,x(t.position.x,t.position.z))return;O();let F=S.filter(ve=>ve[3]>1&&L([t.position.x,t.position.y,t.position.z],ve)>1&&B(ve,.8,8)&&W(t.position.x,t.position.z,ve));if(!F.length)return;let U=F[Math.floor(i()*F.length)],G=null,fe=1/0;for(let ve of A?[A]:l){let ze=L([ve.pos.x,0,ve.pos.z],[U[0],0,U[2]]);ze<fe&&W(ve.pos.x,ve.pos.z,U)&&(fe=ze,G=ve)}if(!G){A=null;return}A=G,fe<25?q(G,U):(G.goal=new K(U[0],0,U[2]),D=d+6)}let H=[0,1,0],N={lean:0,pitch:0};function I([F,U,G],fe){let ve=Math.cos(fe),ze=Math.sin(fe);return N.lean=-Math.asin(Math.max(-1,Math.min(1,ve*F-ze*G))),N.pitch=Math.atan2(ze*F+ve*G,U),N}function Z(F,U,G,fe){let ve=F.perch,ze=ve[4]?.n||H,We=ve[0]+.013*ze[0],je=ve[1]+.013*ze[1],at=ve[2]+.013*ze[2],lo=f.set(We-F.pos.x,0,at-F.pos.z),Qe=lo.length(),sn=0,qo=0,Go=0;if(y(F.pos.x,F.pos.z),F.sat){F.sat+=U,F.pos.lerp(f.set(We,je,at),Math.min(1,U*5)),Go=1,F.sat>F.shift&&(F.turn=F.yaw+h(-1.1,1.1),F.shift=F.sat+h(2.5,7)),J(F,F.turn??F.yaw,U*1.6),F.sat>(F.fanAt??=F.sat+h(2,5))&&(F.fanT=F.sat,F.fanAt=F.sat+h(4,9));let _t=F.sat-(F.fanT??-9),Vo=_t<2?Math.sin(_t/2*Math.PI)**2:0,$o=.5+.08*Math.sin(G*.37)+.04*Math.sin(G*1.13),Pt=$o+(1.32-$o)*Math.max(Vo,.9*fr(.55,.95,b.c));F.open+=(Pt-F.open)*Math.min(1,U*3),(F.sat>F.stay||t.position.distanceToSquared(F.pos)<.12)&&$(F)}else{let _t=Math.min(1.1,.22+Qe*.9),Vo=Math.atan2(lo.z,lo.x)+Math.min(1,Qe)*(.8*Math.sin(G*.9)+.5*Math.sin(G*2.3));F.vel.lerp(f.set(Math.cos(Vo)*_t,0,Math.sin(Vo)*_t),Math.min(1,U*4)),Qe<.25?(F.pos.x+=(We-F.pos.x)*Math.min(1,U*3.5),F.pos.z+=(at-F.pos.z)*Math.min(1,U*3.5)):(F.pos.addScaledVector(F.vel,U),F.pos.x+=.5*b.x*U,F.pos.z+=.5*b.z*U);let $o=je+Math.min(.7,Qe*.6)+.06*Math.sin(G*3.1)*Math.min(1,Qe);F.pos.y+=($o-F.pos.y)*Math.min(1,U*3),F.vel.lengthSq()>1e-4&&Qe>.12&&J(F,Math.atan2(-F.vel.x,-F.vel.z),U*7),F.glide=0,F.calm=Math.max(F.calm,.5),E(F,U,.5);let Pt=Math.min(1,Qe*6);sn=F.lift*Pt,qo=F.nod*Pt+.22*(1-Pt),Go=1-fr(.02,.25,Qe+Math.abs(je-F.pos.y)),Qe<.02&&Math.abs(je-F.pos.y)<.02&&(F.sat=.001,F.turn=F.yaw,F.shift=h(2,5))}let Uo=fr(.12,0,Math.hypot(We-F.pos.x,at-F.pos.z)+Math.abs(je-F.pos.y)),or=I(ze,F.yaw);u.sit?.(F.id,F.perch&&ve[4]?.root?ve[4]:null,Go),u.pose(F.id,F.pos.x,F.pos.y+sn,F.pos.z,F.yaw,Uo*or.lean+.03*Math.sin(G*1.3),Uo*or.pitch+(1-Uo)*(.1+qo),F.open,fe,F.perch?Uo*(.55+.45*Math.cos(F.open)):0)}let oe=.8,J=(F,U,G)=>{F.yaw+=Math.atan2(Math.sin(U-F.yaw),Math.cos(U-F.yaw))*Math.min(1,G)},re=new K;function X(F){if(_||(_=!0,l.forEach(U=>{let G=M();G&&(U.pos.set(G.x,o(G.x,G.z)+.85,G.z),U.goal=M(G,2,8))})),n&&!k){l.forEach(U=>u.away(U.id));return}if(!n&&d>=z&&C(null)&&(z=d+10),!n&&d>=z){let U=l[Math.floor(i()*l.length)],G=M(v(4,9,.5),0,1.5);G&&(U.goal=G),z=d+h(30,70)}!n&&S.length&&!R&&d>=D&&V(),R&&!T(R)&&(O(),B(R.perch,1.15,11)||$(R)),l.forEach((U,G)=>{if(!U.goal)return;let fe=d+U.ph,ve=U.perch,ze=!n||U===l[0]||T(U)?1:0;if(ve){Z(U,F,fe,ze);return}y(U.pos.x,U.pos.z),u.sit?.(U.id,null);let We=f.set(U.goal.x-U.pos.x,0,U.goal.z-U.pos.z),je=We.length();je<.6&&(U.rest+=F,U.rest>h(.5,3)&&(U.goal=(C(U)?M(t.position,10,22):i()<.75?M(U.pos,2,7):M())||U.goal,U.rest=0)),(U.next-=F)<0&&(U.next=h(.25,1.3),U.kick=h(-1,1),U.up=h(-.1,.28));let at=Math.atan2(We.z,We.x)+(U.off>0?.3:1)*(.8*Math.sin(fe*.9)+.5*Math.sin(fe*2.3+G)+U.kick),lo=(je<.6?.35:1.1)*(.75+.35*Math.sin(fe*3.1));U.vel.lerp(re.set(Math.cos(at)*lo+b.x,0,Math.sin(at)*lo+b.z),Math.min(1,F*3.6)),U.off=Math.max(0,U.off-F);{let _t=U.pos.x-t.position.x,Vo=U.pos.y-t.position.y,$o=U.pos.z-t.position.z,Pt=Math.hypot(_t,Vo,$o);if(Pt<oe&&Pt>.001){let Wn=(oe-Pt)/oe*3;U.vel.x+=_t/Pt*Wn*F*4,U.vel.z+=$o/Pt*Wn*F*4,U.pos.y+=Vo/Pt*Wn*F*.6}}if(U.off>0)U.pos.addScaledVector(U.vel,F);else if(x(U.pos.x,U.pos.z)){let _t=M();_t&&(U.pos.set(_t.x,o(_t.x,_t.z)+U.h,_t.z),U.goal=M(_t,2,8)||_t)}else x(U.pos.x+U.vel.x*F,U.pos.z+U.vel.z*F)?(U.vel.multiplyScalar(-.6),U.goal=M(U.pos,2,7)||M()||U.goal):U.pos.addScaledVector(U.vel,F);x(U.goal.x,U.goal.z)&&(U.goal=M(U.pos,2,7)||M()||U.goal);let Qe=o(U.pos.x,U.pos.z);!(Qe>.1)&&U.goal&&(U.goal=M(U.pos,0,4)||M());let qo=Math.max(Qe,.02)+U.h+.26*Math.sin(fe*.8+G)+(U.up||0)-.22*U.sink,Go=qo-U.pos.y;E(U,F,fr(-.15,.45,Go)),U.pos.y+=Go*Math.min(1,F*(U.glide?1.6:3.4));let Uo=U.yaw;U.vel.lengthSq()>.001&&J(U,Math.atan2(-(U.vel.x-b.x),-(U.vel.z-b.z)),F*9);let or=Math.max(-.6,Math.min(.6,Math.atan2(Math.sin(U.yaw-Uo),Math.cos(U.yaw-Uo))/Math.max(F,.004)*.16));U.bank=(U.bank||0)+(or-(U.bank||0))*Math.min(1,F*7),u.pose(U.id,U.pos.x,U.pos.y+U.lift,U.pos.z,U.yaw,U.bank+.06*Math.sin(fe*1.7),.12+U.nod+.25*Math.max(-.4,Math.min(.6,Go)),U.open,ze)})}let ne=u.of(yn).map(F=>({id:F,pos:new K,yaw:0,from:new K,to:new K,t0:0,hold:0,was:new K(0,-99,0),vx:0,vz:0,old:0,bank:0,tip:0})),ce=null,Q=h(8,18);function te(){t.getWorldDirection(p);let F=s0.filter(({at:[U,G]})=>{let fe=U-t.position.x,ve=G-t.position.z,ze=Math.hypot(fe,ve);return ze>2&&ze<24&&(fe*p.x+ve*p.z)/ze>.3});if(F.length){let{at:[U,G]}=F[Math.floor(i()*F.length)];return new K(U,i0,G)}for(let U=0;U<24;U++){let G=v(3,16,1.1),fe=o(G.x,G.z);if(fe>-.25&&fe<.18)return G.y=Math.max(fe,i0),G}return null}function ee(F){let U=F||te();if(!U)return!1;let G=i()<.6?1:2;return ce={t0:d,dur:h(26,48),c:U,n:G},ne.forEach((fe,ve)=>{let ze=h(0,6.283);fe.to.set(U.x+h(-1,1),U.y+h(.9,1.4),U.z+h(-1,1)),fe.from.set(fe.to.x+7*Math.cos(ze),fe.to.y+1.2,fe.to.z+7*Math.sin(ze)),fe.t0=d,fe.dur=1.3,fe.hold=h(.6,2),fe.pos.copy(fe.from),fe.yaw=Math.atan2(fe.from.x-fe.to.x,fe.from.z-fe.to.z),fe.look=0,fe.was.y=-99,fe.vx=fe.vz=fe.bank=fe.tip=0,ve>=G&&u.away(fe.id)}),!0}let Y=0;function se(){let F=Math.min(.1,Math.max(0,d-Y));if(Y=d,!ce){!n&&d>=Q&&!ee()&&(Q=d+10);return}let U=d-ce.t0;if(U>ce.dur){ce=null,ne.forEach(G=>u.away(G.id)),Q=d+h(14,40);return}ne.forEach((G,fe)=>{if(fe>=ce.n)return;let ve=(d-G.t0)/G.dur;if(ve>=1&&d-G.t0>G.dur+G.hold){G.from.copy(G.pos);let Qe=ce.c;G.to.set(Qe.x+h(-2.2,2.2),0,Qe.z+h(-2.2,2.2)),G.to.y=Math.max(o(G.to.x,G.to.z),i0)+h(.85,1.5),U>ce.dur-2&&(G.to.y+=6),G.t0=d,G.dur=.24+.1*G.to.distanceTo(G.from),G.hold=i()<.3?h(.12,.4):h(.7,2.6),G.look=h(-1.1,1.1)}let ze=1-Math.pow(1-Math.min(1,ve),2.4),We=fr(1,1.6,ve);G.pos.lerpVectors(G.from,G.to,ze),y(G.pos.x,G.pos.z);let je=d*(1.3+.23*fe)+fe*2.1;G.pos.x+=We*(.1*b.x+.05*Math.sin(je)),G.pos.z+=We*(.1*b.z+.05*Math.sin(je*.81+1)),G.pos.y+=We*(.035*Math.sin(je*1.37)+.008*Math.sin(d*11+fe));let at=G.to.x-G.from.x,lo=G.to.z-G.from.z;if(at*at+lo*lo>1e-6){let Qe=Math.atan2(-at,-lo)+(ve>1.35?G.look:0);G.yaw+=Math.atan2(Math.sin(Qe-G.yaw),Math.cos(Qe-G.yaw))*(1-Math.exp(-F*(ve>1?5:14)))}if(F>1e-4){let Qe=1/F,sn=(G.pos.x-G.was.x)*Qe,qo=(G.pos.z-G.was.z)*Qe,Go=Math.cos(G.yaw),Uo=Math.sin(G.yaw),or=(Pt,Wn)=>Math.max(-Wn,Math.min(Wn,Pt)),_t=(sn-G.vx)*Qe,Vo=(qo-G.vz)*Qe,$o=Math.min(1,F*11);if(G.was.y>-50){let Pt=-(_t*Uo+Vo*Go),Wn=_t*Go-Vo*Uo,hx=Math.atan2(Math.sin(G.yaw-G.old),Math.cos(G.yaw-G.old))*Qe;G.tip+=(or(-.02*Pt,.55)+.05*Math.sin(d*1.7+fe)*We-G.tip)*$o,G.bank+=(or(-.022*Wn+.09*hx,.75)+.1*Math.sin(d*2.1+fe)*We-G.bank)*$o}G.vx=sn,G.vz=qo,G.old=G.yaw,G.was.copy(G.pos)}u.pose(G.id,G.pos.x,G.pos.y,G.pos.z,G.yaw,G.bank,G.tip,1,Math.max(0,Math.min(1,U/.25,(ce.dur-U)/.8)))})}let de=!1;function he(F){de=F}let ue=`
    vec2 q = (p - .5) * 2.; float saw = abs(fract(q.y * 7. + abs(q.x) * 1.5) - .5), rib = q.x - .10 * sin(q.y * 2.2), lit = step(0., rib);
    float d = abs(rib) / (.60 * (1. - q.y * q.y) * (1. - .25 * q.y) + .07 * saw + .001), stem = step(q.y, -.80) * (1. - smoothstep(.03, .03 + 2. * aa, abs(rib)));
    o.a = max((1. - smoothstep(1. - aa * 4., 1. + aa * 4., d)) * step(-.90, q.y), stem);
    float fine = 1. - smoothstep(.02, .10, aa), vein = max(1. - smoothstep(.02, .06, abs(rib)), .5 * (1. - smoothstep(.03, .10, abs(fract(q.y * 3.5 - abs(rib) * 1.6) - .5)))) * fine;
    float dry = step(1.15, d + .55 * sin(q.y * 9. + rib * 5.) * .5 + .4 * q.y);
    o.rgb = uColor * mix(vec3(.62, .66, .74), vec3(1.22, 1.16, .98), lit); o.rgb = mix(o.rgb, o.rgb * vec3(1.25, .72, .45), .8 * dry); o.rgb = mix(o.rgb, uColor * 1.5, .55 * vein);`,j=Array.from({length:5},()=>{let F=o3(ue),U=new Te(new ko(.13,.21),F);return U.visible=!1,e.add(U),{l:U,m:F,st:null}}),ae=h(60,180);function le(F){let U=j.find(ze=>!ze.st);if(!U)return;let G=h(0,Math.PI*2),fe=Yr.r*Math.sqrt(i()),ve=F||new K(Yr.c.x+Math.cos(G)*fe,h(Yr.y0,Yr.y1),Yr.c.z+Math.sin(G)*fe);U.st={t0:d,p0:ve.clone(),fall:h(.55,.85),sway:h(.25,.5),per:h(1.3,2.2),ph:h(0,6),a:h(0,6.283),turn:h(-1.1,1.1),tilt:h(.7,1.15),drift:new Me(h(-.1,.12),h(-.12,.12)),gone:new Me,landed:-1,lie:new Ct},U.m.uniforms.uColor.value.set(i()<.6?"#7d9a3c":i()<.5?"#b7a640":"#a7863a"),U.l.visible=!0,U.l.position.copy(ve)}let ke=0,ye=new K,Pe=new K(0,1,0),Ae=new Ct,De=new Ct().setFromAxisAngle(new K(1,0,0),-Math.PI/2);function _e(){let F=Math.min(.1,Math.max(0,d-ke));ke=d,!n&&d>=ae&&(t.position.distanceTo(Yr.c)<70&&le(),ae=d+h(120,300)),j.forEach(U=>{let G=U.st;if(!G)return;let fe=d-G.t0;if(G.landed<0){let ve=G.p0.y-G.fall*fe;y(U.l.position.x,U.l.position.z),G.gone.x+=(G.drift.x+1.5*b.x)*F,G.gone.y+=(G.drift.y+1.5*b.z)*F;let ze=fe*6.283/G.per+G.ph,We=Math.sin(ze),je=fr(0,.8,fe),at=Math.cos(G.a+.25*fe*G.turn),lo=Math.sin(G.a+.25*fe*G.turn),Qe=G.p0.x+G.gone.x+G.sway*je*We*at,sn=G.p0.z+G.gone.y+G.sway*je*We*lo,qo=o(Qe,sn)+.03;ve+=.45*G.sway*je*We*We,U.l.position.set(Qe,Math.max(ve,qo),sn),U.l.quaternion.setFromAxisAngle(ye.set(-lo,0,at),G.tilt*je*(We+.18*Math.sin(ze*2.7))).multiply(Ae.setFromAxisAngle(Pe,G.ph+G.turn*fe+.5*We)).multiply(De),ve<=qo&&(G.landed=d,G.lie.setFromAxisAngle(ye,h(-.25,.25)).multiply(Ae).multiply(De))}else{let ve=(d-G.landed)/6;U.l.quaternion.slerp(G.lie,1-Math.exp(-F*9)),U.m.uniforms.uAlpha.value=1-fr(.5,1,ve),ve>1&&(U.st=null,U.l.visible=!1,U.m.uniforms.uAlpha.value=1)}})}let Se=null,tt=null,$e=null,Xe=!1,Gt=!1,bt=!1,Wt=h(6,12),Ot={get flying(){return Xe},get gulls(){return Se},others:!1,day(F){Se?.day(F)},lit(F){Ot.by=F,Se?.lit(F)},by:null},tr=()=>{tt||=Re(()=>import("./island-gulls-W5737BXW.js"),"the gulls").then(({createIslandGulls:F})=>{Se=F({scene:e,camera:t,phone:r,rand:i,...$e}),Se.lit(Ot.by)}).catch(F=>console.warn("the gulls did not load; none fly",F))};function rn(){if(!(!$e||n&&!bt)){if(!Se){(Gt||d>Wt-4)&&tr();return}!Xe&&Se.ready&&(Gt||d>=Wt&&!de&&!Ot.others)&&(Gt=!1,Xe=!0,Se.start(d)),!Se.update(d,Ot.others)&&Xe&&(Xe=!1,Wt=d+h(25,50))}}for(let F of[u.mesh,u.wings])F.userData.soon=!0;let Io=null,Ar=null,an=!1;function Rr(){let F=t.position,U=(!n||an)&&!de&&F.x>0&&F.x<42&&F.y<9&&Math.abs(F.z)<21;U&&ba(),Io?.update(d,U)}function ba(){return Ar||=Re(()=>import("./seeds-GWU4HUGW.js"),"the seeds").then(({createSeeds:F,SEEDS:U})=>{let G=Pm(361),fe=[];for(let ve=0;ve<U[r?"light":"full"];ve++){let ze=12+17*G(),We=15*G()-8,je=o(ze,We);je>.2&&fe.push(ze,je+.22,We)}return fe.length?(Io=F(fe,{wind:a,all:u.all}),Io.points.visible=!1,e.add(Io.points),Io.points):null}).catch(F=>(console.warn("no seeds fly",F),null))}function Ss(F){u.held||(u.clock.value=d%512,X(F),se(),u.show())}function Es(F){n||(d+=F),Rr(),Ss(F),_e(),rn()}function Ms(F,U){F==="seeds"?(an=!0,Rr()):F==="butterflies"?c(U&&new K(...U)):F==="settle"?l.slice(0,1).forEach((G,fe)=>{let ve=S.filter(We=>We[3]>1&&L([t.position.x,t.position.y,t.position.z],We)>1);U&&ve.sort((We,je)=>L(We,U)-L(je,U));let ze=ve.at((fe*5+3)%11);ze&&(k=!0,G.goal=new K(ze[0],ze[1],ze[2]),G.pos.set(ze[0],ze[1]+.012,ze[2]),G.yaw=fe*2.1,q(G,ze),G.sat=.001,G.stay=1e6,G.pos.y=ze[1])}):F==="dragonflies"?ee(U&&new K(...U)):F==="leaf"?le(U&&new K(...U)):F==="flock"?(Gt=bt=!0,rn()):F==="gull"&&(bt=!0,tr(),Se?.visit.now(d))}function ks(F){d+=F,Rr(),Ss(F),_e(),rn()}return{update:Es,show:Ms,step:ks,sow:ba,setQuiet:he,overPost(F){$e=F},setKeepOut(F){x=(U,G)=>m(U,G)||F(U,G)},setPerches(F){S=F},insects:u,get t(){return d},parts:{flies:l,darters:ne,leaves:j,flock:Ot}}}var Fm=`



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
`;function ci(e,t){let[o,n]=t.transition,r=Math.max(0,Math.min(1,(e-o)/(n-o)));return e*(1-t.reduction*r*r*(3-2*r))}function n3(e,t,o){let n=o.originalGround,r=Math.max(0,Math.min(n.N-1,(e-n.x0)/n.cw-.5)),a=Math.max(0,Math.min(n.N-1,(t-n.z0)/n.ch-.5)),s=Math.min(n.N-2,Math.floor(r)),i=Math.min(n.N-2,Math.floor(a)),h=r-s,d=a-i,p=n.h[i*n.N+s],f=n.h[i*n.N+s+1],v=n.h[(i+1)*n.N+s],u=n.h[(i+1)*n.N+s+1];return(p+(f-p)*h)*(1-d)+(v+(u-v)*h)*d}function Im(e,t,o){if(e.userData.terrainProfile===o.version){console.info("terrain: baked profile "+o.version);return}e.updateMatrixWorld(!0);for(let[a,s]of Object.entries(o.offsets)){let i=e.getObjectByName(a);if(!i)throw Error("Missing grounded landmark: "+a);let h=new t.Vector3(0,s,0);if(i.parent){let d=i.parent.matrixWorld.clone().invert();h.applyMatrix3(new t.Matrix3().setFromMatrix4(d))}i.position.add(h)}e.updateMatrixWorld(!0);let n=e.getObjectByName("WEB_island");if(!n)throw Error("Missing island");let r=new t.Vector3;n.traverse(a=>{if(!a.isMesh)return;let s=a.material.name==="WEB_island_mat",i=a.matrixWorld.clone().invert(),h=a.geometry.attributes.position;for(let d=0;d<h.count;d++){if(r.fromBufferAttribute(h,d).applyMatrix4(a.matrixWorld),s)r.y=ci(r.y,o);else{let p=n3(r.x,r.z,o);r.y+=ci(p,o)-p}r.applyMatrix4(i),h.setXYZ(d,r.x,r.y,r.z)}h.needsUpdate=!0,s&&a.geometry.computeVertexNormals(),a.geometry.computeBoundingBox(),a.geometry.computeBoundingSphere()}),e.userData.terrainProfile=o.version}var l0={_broot:0,_bmeta:3,_sroot:6,_smeta:9,_leaf_pivot:12,_leaf_axis:15,_leaf_seed:18},c0=new Map,f0=(e,t)=>!!(e.attributes[t]||e.userData.treeRows&&t in l0);function qm(e,t){let o=e.attributes[t],n=e.userData.treeRows;if(o)return o;if(!n||!(t in l0))return null;let r=l0[t],{rows:a,ids:s}=n,i=(h,d)=>a[s.getX(h)*20+r+d];return{count:s.count,getX:h=>i(h,0),getY:h=>i(h,1),getZ:h=>i(h,2)}}function Gm(e,t,o){if(c0.get(t)?.rows!==o){let r=Math.ceil(o.length/4/1024),a=new Float32Array(1024*r*4);a.set(o);let s=new Lo(a,1024,r,ln,Ls);s.magFilter=s.minFilter=So,s.needsUpdate=!0,c0.set(t,{rows:o,uniforms:{uTreeTab:{value:s},uTreeTabW:{value:1024}}})}e.userData.treeTable=t,e.userData.treeRows={rows:o,ids:e.attributes._tree_id}}var u0=e=>e.userData.treeRows?c0.get(e.userData.treeTable).uniforms:null;var m0=[0,2,3,0,3,4,0,4,1,0,6,5,0,7,6,0,1,7],r3=[0,3,4,0,4,1,0,7,6,0,1,7],a3=[0,3,1,0,1,6],d0=.72,Zo=[m0,r3,a3],bn=m0.length,Um=bn/3;function Vm(e,t){let o=0,n=e.length*Um;for(;o<n;){let r=o+n>>1;e[r/Um|0]>t?n=r:o=r+1}return o*3}function $m(e,t,o){let n=e.index.array,r=n.length/bn;if(!r||r>65536||!Number.isInteger(r))return null;let a=new Uint32Array(r),s=new Float32Array(r);for(let l=0;l<r;l++){let b=l*bn,y=n[b];for(let g=1;g<bn;g++)if(n[b+g]!==y+m0[g])return null;let E=Math.min(4095,Math.max(0,t(y)*4096|0));a[l]=E<<16|l}a.sort();for(let l=0;l<r;l++)s[l]=t(n[(a[l]&65535)*bn]);let i=Vm(s,o),h=i/bn,d=[],p=0,f=Math.ceil(h*d0),v=l=>l===2?f:h;Zo.forEach((l,b)=>{d.push(p),p+=v(b)*l.length});let u=new n.constructor(p);for(let l=0;l<h;l++){let b=n[(a[l]&65535)*bn];Zo.forEach((y,E)=>{if(l<v(E))for(let g=0;g<y.length;g++)u[d[E]+l*y.length+g]=b+y[g]})}return e.setIndex(new e.index.constructor(u,1)),{split:i,seeds:s,at:d,lasts:f}}function p0(e,{split:t,seeds:o,at:n,lasts:r},a,s,i){let h=Vm(o,a)/bn,d=i?2:Math.min(2,Math.floor(s)),p=Zo[d].length,f=d<2&&h*bn===t?Math.floor(h*(s-d)):0;d===2?e.setDrawRange(n[2],Math.min(h,r)*p):e.setDrawRange(n[d]+f*p,(h-f)*p+(f?Math.min(f,d===1?r:f)*Zo[d+1].length:0))}var{sin:ur,cos:fi,min:mi,max:Qr,abs:x0,hypot:di,PI:jm,exp:s3,log:B4,floor:Km,round:Wa}=Math,pi=(e,t=0,o=1)=>mi(o,Qr(t,e)),_n=(e,t,o)=>e+(t-e)*o,h0=1/2048,v0=[[7,9],[6,8],[6,8]],Xm=[.165,.285],i3=e=>()=>{e=e+1831565813|0;let t=Math.imul(e^e>>>15,1|e);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296},Oa=(e,t)=>[e[1]*t[2]-e[2]*t[1],e[2]*t[0]-e[0]*t[2],e[0]*t[1]-e[1]*t[0]],Pa=(e,t)=>e[0]*t[0]+e[1]*t[1]+e[2]*t[2],$t=e=>{let t=di(e[0],e[1],e[2])||1;return[e[0]/t,e[1]/t,e[2]/t]};function Ym(e,t){let o=new DataView(t).getUint32(0,!0),n=JSON.parse(new TextDecoder().decode(new Uint8Array(t,4,o))),r=new Uint8Array(n.points*8),a=new Uint8Array(n.chains*8);e.decodeVertexBuffer(r,n.points,8,new Uint8Array(t,4+o,n.a)),e.decodeVertexBuffer(a,n.chains,8,new Uint8Array(t,4+o+n.a,n.b));let s=new Int16Array(r.buffer),i=new Uint16Array(a.buffer),h=[],d=0;for(let p=0;p<n.chains;p++){let f=[];for(let v=0;v<i[p*4];v++,d++)f.push([s[d*4]*h0+un[0]+1.5,s[d*4+1]*h0+un[1]+9,s[d*4+2]*h0+un[2],.001*s3(s[d*4+3]/4096)]);h.push({P:f,row:i[p*4+1],leafy:i[p*4+2]>0,hand:i[p*4+2]-1,lobe:i[p*4+3]})}return{lobes:n.lobes,rows:n.rows,chains:h}}var Zr=$t([.84,.242,.485]);function l3(e,t,o,n,r){let a=i3(n*7919+17),s=e.P,i=s.length,h=s[i-1],d=u=>{let l=mi(u*(i-1),i-1.001),b=Km(l);return[0,1,2].map(y=>_n(s[b][y],s[b+1][y],l-b))},p=a()<.5?1:-1,f=$t([(h[0]-t[0])/t[3]**2,(h[1]-t[1])/t[4]**2,(h[2]-t[2])/t[5]**2]),v=_n(.82,1.18,a());for(let u=0;u<3;u++){let l=u>0,b=v0[u][0]+Km(a()*(v0[u][1]-v0[u][0]+1)),y=l?_n(.16,.44,a())+.3*(u-1):.3,E=d(y),g=l?E:d(.7),S=l?h:d(1),w=$t([0,1,2].map(R=>(g[R]-o[R])/o[3])),m=$t([0,1,2].map(R=>w[R]*.7+f[R]*.7)),x=$t([0,1,2].map(R=>m[R]+Zr[R]*.22+(R===1?.42:0)+(a()-.5)*.5)),M=$t([0,1,2].map(R=>S[R]-E[R])),_=[0,1,2].map(R=>M[R]*(l?.35:1)+m[R]*.25+(R===1?-.42:0)+(R===0?.16:0)),z=(R=>{let A=Pa(R,x);return $t(R.map((D,B)=>D-x[B]*A))})(_),c=Oa(x,z),L=l?$t(z.map((R,A)=>R*.55+c[A]*p*(u===1?.85:-.85))):z,T=Oa(x,L);for(let R=0;R<b;R++){let A=R===b-1,D=R/(b-1),B=A?0:R%2?1:-1,P=l?(D-.5)*2.1:B*_n(1.02,.52,D),O=l?E.map((I,Z)=>I+L[Z]*.035*a()):d(_n(y,1,D)),W=(a()-.5)*.75,C=fi(P+(a()-.5)*.26),q=ur(P+(a()-.5)*.26),$=$t([0,1,2].map(I=>L[I]*C+T[I]*q+x[I]*(.04+.1*a())+(I===1?-.16:0))),V=[0,1,2].map(I=>x[I]-T[I]*(B*.12+W)+(a()-.5)*.22),H=Pa(V,$),N=$t(V.map((I,Z)=>I-$[Z]*H));r({at:O,axis:$,normal:N,long:_n(Xm[0],Xm[1],a())*v*(A?1.15:1-.16*x0(D-.45)),wide:_n(.28,.37,a()),seed:a(),bend:_n(.15,.6,a()),fold:_n(.06,.26,a()),out:m,mid:g})}}}var ui=$t([Zr[0],Zr[1]+.75,Zr[2]]),c3=(e,t)=>{let o=9;for(let n of t)o=mi(o,di((e[0]-n[0])/n[3],(e[1]-n[1])/n[4],(e[2]-n[2])/n[5]));return pi((.9-o)/.34)},f3=(e,t,o)=>{let n=[(e[0]-t[0])/t[3],(e[1]-t[1])/t[4],(e[2]-t[2])/t[5]],r=o?[0,1,2].map(a=>(e[a]-o[a])/o[3]):[0,0,0];return pi(Pa(n,ui)*.85+Pa(r,ui)*.72,-1,1)},g0=$t([-.7,.7,-.1]),u3=(e,t)=>pi(Pa([0,1,2].map(o=>(e[o]-t[o])/t[o+3]),g0),-1,1),m3=(e,t)=>Wa((t*.5+.5)*255)*4+e,Sn={along:[0,1,.12,.4,.74,.12,.4,.74,.04,.25,.58,.88,.04,.25,.58,.88],across:[0,0,-.62,-1,-.64,.62,1,.64,-.36,-.9,-.9,-.36,.36,.9,.9,.36]};function d3(e,t){let o=[];for(let n of e)if(n.leafy){let r=o[n.hand]||={s:[0,0,0],n:0,tips:[],lobe:t[n.lobe]},a=n.P.at(-1);for(let s=0;s<3;s++)r.s[s]+=a[s];r.n++,r.tips.push(a)}return o.map(n=>{let r=n.s.map(h=>h/n.n),a=n.lobe,s=$t([0,1,2].map(h=>(r[h]-a[h])/a[h+3]**2)),i=.3;for(let h of n.tips)i=Qr(i,di(h[0]-r[0],h[1]-r[1],h[2]-r[2]));return[...r.map((h,d)=>h-s[d]*.22*i-(d===1?.06:0)),i+.06]})}function p3({chains:e,lobes:t,rows:o},n=1){let r=[],a=d3(e,t);e.forEach((b,y)=>{b.leafy&&l3(b,t[b.lobe],a[b.hand],y,E=>{E.seed<=n&&r.push({...E,row:b.row,lobe:t[b.lobe],hand:a[b.hand]})})});let s=r.length,i=Zo[0],h=Sn.along.length,d=new Float32Array(s*h*3),p=new Int8Array(s*h*4),f=new Uint16Array(s*h*2),v=new Uint16Array(s*h),u=new Uint32Array(s*i.length),l=new Float32Array((o.length+s)*20);return o.forEach((b,y)=>l.set(b,y*20)),r.forEach((b,y)=>{let{at:E,axis:g,normal:S,long:w,wide:m,bend:x,fold:M}=b,_=Oa(g,S),k=o.length+y,z=k*20,c=c3(b.mid,t);l.set(o[b.row],z),l.set(E,z+12),l.set(g,z+15),l[z+18]=b.seed,l[z+19]=m3(Qr(-1,f3(b.mid,b.lobe,b.hand)-.95*c),Qr(-1,u3(b.mid,b.lobe)-.55*c));for(let L=0;L<h;L++){let T=y*h+L,R=Sn.along[L],A=Sn.across[L],D=x*R,B=fi(D),P=ur(D),O=w*m*x0(A),W=Math.sign(A);for(let C=0;C<3;C++)d[T*3+C]=E[C]+w*R*(g[C]*B-S[C]*P*.55)+_[C]*W*O*fi(M)+S[C]*O*ur(M),p[T*4+C]=Wa(pi((S[C]*B+g[C]*P)*.94-_[C]*W*ur(M),-1,1)*127);f[T*2]=Wa((A*.5+.5)*65535),f[T*2+1]=Wa(R*65535),v[T]=k}for(let L=0;L<i.length;L++)u[y*i.length+L]=y*h+i[L]}),{n:s,position:d,normal:p,uv:f,id:v,index:u,table:l}}function h3({chains:e},t=!1){let o=[],n=[],r=[],a=[],s=[],i=[],h=[],d=[],p=0;for(let f of e){let v=f.P[0][3],u=t?v>.1?9:v>.045?6:v>.016?4:3:v>.1?14:v>.045?9:v>.016?6:3,l=t&&f.leafy?[f.P[0],f.P.at(-1)]:f.P,b=l.length,y=null,E=0;for(let g=0;g<b;g++){let S=l[Qr(0,g-1)],w=l[mi(b-1,g+1)],m=$t([w[0]-S[0],w[1]-S[1],w[2]-S[2]]);y||(y=x0(m[1])<.9?[0,1,0]:[1,0,0]);let x=$t(Oa(m,y)),M=Oa(x,m);y=M,g&&(E+=di(l[g][0]-l[g-1][0],l[g][1]-l[g-1][1],l[g][2]-l[g-1][2]));for(let _=0;_<=u;_++){let k=_/u*2*jm,z=fi(k),c=ur(k),L=l[g][3]*(v>.045?1+.07*ur(3*k+E*1.7)+.05*ur(5*k-E*2.3):1);for(let T=0;T<3;T++){let R=x[T]*z+M[T]*c;o.push(l[g][T]+R*L),n.push(Wa(R*127))}n.push(0),r.push(_/u*2*jm*Qr(.05,v)*.97,E*.16),a.push(f.row),s.push(l[g][3]),i.push(36+z*v,9.6+E*1.05+f.row*1.3,c*v)}if(g)for(let _=0;_<u;_++){let k=p+(g-1)*(u+1)+_,z=k+u+1,c=[k,k+1,z,z,k+1,z+1];h.push(...c),v>.02&&d.push(...c)}}p+=b*(u+1)}return{position:Float32Array.from(o),normal:Int8Array.from(n),uv:Float32Array.from(r),id:Uint16Array.from(a),girth:Float32Array.from(s),grain:Float32Array.from(i),near:Uint32Array.from(h),far:Uint32Array.from(d)}}function Zm(e,{keep:t,phone:o}){let n=p3(e,t),r=h3(e,o),a=new qe,s=new qe,i=(h,d,p,f,v=!1)=>h.setAttribute(d,new we(p,f,v));i(a,"position",r.position,3),i(a,"normal",r.normal,4,!0),i(a,"uv",r.uv,2),i(a,"_tree_id",r.id,1),i(a,"_girth",r.girth,1),i(a,"color",Uint8Array.from({length:r.girth.length*4},(h,d)=>d%4===3?255:U1[d%4]*255*V1(r.position[(d>>2)*3+1])),4,!0),i(a,"_grain",r.grain,3),a.setIndex(new we(r.near,1)),i(s,"position",n.position,3),i(s,"normal",n.normal,4,!0),i(s,"uv",n.uv,2,!0),i(s,"_tree_id",n.id,1),s.setIndex(new we(n.index,1));for(let h of[a,s])Gm(h,"crown",n.table),h.computeBoundingBox(),h.computeBoundingSphere();return{wood:a,leaf:s,far:new we(r.far,1),box:new Je(new K(...un)).union(a.boundingBox).union(s.boundingBox),leaves:n.n}}var y0=e=>`vec3(${e.map(t=>t.toFixed(4))})`,Jr={full:-.015,phone:-.05,view:-.1},v3=[[.1,10.1,.62],[1.2,9.05,.6],[1.75,10.3,.56],[-.8,9.15,.56],[.85,8,.56]],w0=`float crownPatch(vec3 p){ return clamp(.5+.30*sin(1.15*p.x+.70*p.y+1.3*sin(.80*p.z+.50*p.y))+.30*sin(1.40*p.z-.90*p.y+1.1*sin(.90*p.x+2.)),0.,1.); }
`,Qm=w0+`
float crownTurn=0.; vec2 crownFrom=vec2(.8665,.4992);
float crownUnderSun(vec3 sun,float clump,float sky){
  crownTurn=1.-smoothstep(.20,.90,dot(sun,${y0(Zr)})); crownFrom=normalize(sun.xz+vec2(1e-4,0.)); if(crownTurn<=0.) return clump;
  vec3 key=normalize(sun+vec3(0.,.75,0.)); vec2 by=vec2(dot(key,${y0(ui)}),dot(key,${y0(g0)}));
  return mix(clump,clamp(dot(by/max(length(by),.3),vec2(clump,sky)),-1.,1.),crownTurn);
}

float crownWhole(vec3 p){
  float tower=smoothstep(11.7,12.9,p.y);
  vec2 right=mix(vec2(p.x-30.2,p.x-32.7),vec2(dot(p.xz-vec2(30.2,-3.),crownFrom),dot(p.xz-vec2(32.7,-3.),crownFrom)),crownTurn);
  return clamp(mix(.115*right.x+.115*(p.y-9.9),.24*right.y+.15*(p.y-13.7),tower)-.34*(1.-smoothstep(6.8,8.2,p.y)),-.46,.38);
}

float crownHold(vec3 p){
  vec2 o=p.xz-vec2(30.2,-3.); float d=dot(o,vec2(-.633,.774)), u=dot(o,vec2(.774,.633)), h=p.y+.45*(d-1.5);
  float r=length(vec2(u+.5,h-8.6)/vec2(2.9,2.2))+.07*sin(2.9*u+1.7*h);
  return (1.-.55*crownTurn)*(1.-.26*smoothstep(.55,.72,r)-.74*smoothstep(.76,1.,r))*smoothstep(-3.3,-2.3,d);
}

float crownFound(vec3 p,float r){
  vec2 o=p.xz-vec2(30.2,-3.); float d=dot(o,vec2(-.633,.774)); if(d<-.6) return 0.;
  vec2 at=vec2(dot(o,vec2(.774,.633)),p.y+.45*(d-1.5)); float best=9.;
  ${v3.map(([e,t,o])=>`{ vec2 q=(at-vec2(${e.toFixed(2)},${t.toFixed(2)}))/${o.toFixed(2)}; q=vec2(.82*q.x-.57*q.y,1.5*(.57*q.x+.82*q.y)); best=min(best,dot(q,q)); }`).join(`
  `)}
  return step(best+1.25*r,1.05);
}

float crownLit(vec3 p,float side,float clump,float r,float fine){
  vec2 xy=vec2(p.x+.4*p.z,p.y);
  vec4 stroke=textureLod(uGardenBrush,vec2(dot(xy,vec2(.86,-.51))*.060,dot(xy,vec2(.51,.86))*.33),0.);
  float lit=.74*clump+.30*side+crownWhole(p)-.09+1.10*(stroke.r-.5)+.05*(r-.5);
  lit+=fine*(fine>0.?mix(.08,1.,smoothstep(-.62,-.06,lit)):1.);
  lit*=1.-.25*crownTurn*step(lit,0.);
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
`,Jm=`
vec3 crownTone(vec3 belly,float lit,float patch_){

  vec3 c=mix(mix(vec3(.0050,.0135,.0095),belly,smoothstep(-.90,-.66,lit)),mix(vec3(.050,.106,.043),vec3(.096,.116,.026),smoothstep(-.24,-.10,lit)),smoothstep(-.38,-.24,lit));
  c=mix(c,vec3(.268,.290,.044),smoothstep(-.02,.12,lit));

  float high=lit+.30*(patch_-.5);
  c=mix(c,vec3(.322,.376,.054),smoothstep(.34,.44,high)); c=mix(c,vec3(.462,.444,.060),smoothstep(.70,.80,high)); c=mix(c,vec3(.575,.540,.110),smoothstep(1.02,1.14,high));
  return c*mix(vec3(1.),mix(vec3(.80,.98,1.10),vec3(1.10,1.,.90),patch_),smoothstep(-.10,.20,lit));
}
`;var ea=[2,0,8,3,2,9,4,3,10,1,4,11,0,5,12,5,6,13,6,7,14,7,1,15],ed=4.5,td=2600,hi=ea.reduce((e,t,o)=>{if(o%3||o>=12)return e;let[n,r,a]=ea.slice(o,o+3),s=i=>((i[n]+i[r])/2/i[a]).toFixed(4);return e.push(`${s(Sn.across)},${s(Sn.along)}`),e},[]);function x3(e,t,o,n){let r=e.length/3,a=[],s=new Uint32Array(33),i=o,h=d=>{let p=e[d*3]-t.x,f=e[d*3+1]-t.y,v=e[d*3+2]-t.z;return p*p+f*f+v*v};for(let d=0;d<r;d++){let p=Math.sqrt(h(d))/o;p<1&&s[Math.floor(p*32)+1]++}for(let d=1,p=0;d<33;d++){if(p+s[d]>n){i=o*(d-1+(n-p)/s[d])/32;break}p+=s[d]}for(let d=0;d<r&&a.length<n;d++)h(d)<i*i&&a.push(d);return a.reach=i,a}var b0={value:0},od=`uniform float uLeafRim;
vec3 leafRim(int id,vec3 p,vec3 at,vec3 axis){
  int c=id&15; if(c<8) return p;
  c&=3; vec2 k=c==0?vec2(${hi[0]}):c==1?vec2(${hi[1]}):c==2?vec2(${hi[2]}):vec2(${hi[3]});
  k=mix(k,vec2(1.),1.-smoothstep(.6,1.,distance(at,cameraPosition)/max(uLeafRim,.01)));
  vec3 v=p-at, a=axis*dot(v,axis); return at+a*k.y+(v-a)*k.x;
}
`;function nd(e,t=b0){let o=e.geometry,n=Sn.along.length,{rows:r,ids:a}=o.userData.treeRows,s=a.count/n,i=new Float32Array(s*3);for(let l=0;l<s;l++){let b=a.getX(l*n)*20+12;for(let y=0;y<3;y++)i[l*3+y]=r[b+y]}let h=new qe,d=new we(new Uint32Array(td*ea.length),1);Object.assign(h.attributes,o.attributes),h.userData={...o.userData,dynamic:!0},h.setIndex(d),h.boundingSphere=o.boundingSphere,h.boundingBox=o.boundingBox,h.setDrawRange(0,0);let p=new Te(h,e.material),f=new K,v=new K(1e6,0,0);p.name="leaf rims",p.visible=!1,p.castShadow=!1,p.receiveShadow=e.receiveShadow,p.renderOrder=e.renderOrder,e.add(p);let u=0;return{mesh:p,update(l){if(e.worldToLocal(f.copy(l.position)),f.distanceTo(h.boundingSphere.center)>h.boundingSphere.radius+ed){p.visible=!1,v.x=1e6,t.value=0;return}let b=v.x===1e6;if(f.distanceToSquared(v)<.04){t.value+=(u-t.value)*(u<t.value?1:.1);return}v.copy(f);let y=x3(i,f,ed,td),E=d.array,g=0;for(let S of y)for(let w of ea)E[g++]=S*n+w;u=y.reach-.2,t.value=b?u:Math.min(u,t.value+.1*Math.max(0,u-t.value)),h.setDrawRange(0,g),p.visible=g>0,d.clearUpdateRanges(),d.addUpdateRange(0,g),d.needsUpdate=!0}}}var Ca=e=>{let t=String(+e.toFixed(4));return t.includes(".")?t:t+"."},Fa={from:.1,leaves:.78,light:.7,first:.18};var F4=[[-.37,.78,.5],[-1.12,.98,.48],[-.72,.78,.44]].map(([e,t,o])=>[Math.cos(t)*Math.cos(e),Math.sin(t),Math.cos(t)*Math.sin(e),o]),rd=`float inUnder(){ float hem=8.1-cameraPosition.y; return smoothstep(.10,.21,hem/length(vec3(cameraPosition.x-30.2,hem,cameraPosition.z+3.))); }
`,ad=rd+`
float leafUnder(vec3 at){
  float steep=smoothstep(${Ca(Fa.from)},${Ca(Fa.leaves)},normalize(at-cameraPosition).y)*inUnder();
  return 1.-.24*steep*(1.-smoothstep(7.5,8.9,at.y));
}
`,sd=`float crownThrough(float thin,float shell,float clump,float sky,float stroke,float r2){ return clamp(.50*thin+.34*shell+.26*clump+.14*sky+.80*(stroke-.5)+.07*(r2-.5)-.02,0.,1.); }
`,id=rd+`
vec3 crownUnder(vec3 col,float value,float up,float through_,float r1,float r2){
  float in_=inUnder(), steep=smoothstep(${Ca(Fa.from)},${Ca(Fa.light)},up)*in_;
  vec3 lit=mix(vec3(.0085,.0260,.0165),mix(vec3(.040,.104,.040),vec3(.092,.126,.022),smoothstep(.36,.42,through_)),smoothstep(.22,.30,through_)); lit=mix(lit,vec3(.262,.318,.046),smoothstep(.46,.60,through_))*(.90+.20*r1);
  col=mix(col,max(col,lit),mix(${Ca(Fa.first)}*in_,1.,steep)*(1.-smoothstep(.30,.70,value)));
  return mix(col,vec3(.285,.360,.052)*(.86+.28*r2),.88*steep*smoothstep(.42,.80,value));
}
`;var mr={gold:[[26,72,84],[96,150,60],[200,208,76],[228,210,116]],dusk:[[40,62,92],[50,106,108],[150,104,132]]},vi={through:[[40,102,34],[146,176,46]],gold:[142,176,48],cool:[40,96,78]},ta={shade:[30,84,74],middle:[92,160,66],lit:[208,214,84],much:[.6,.55],lift:.14},oo=e=>{let t=e.map(n=>((n/255+.055)/1.055)**2.4),o=.2126*t[0]+.7152*t[1]+.0722*t[2];return`vec3(${t.map(n=>(n/o).toFixed(4))})`},ld=`varying vec4 vLeafShade, vLeafThrough, vLeafOwn, vLeafLie;
`,g3=`uniform vec3 uCanopyC[6]; uniform vec3 uCanopyR[6]; uniform vec3 uCanopyRight; uniform vec3 uCanopyDepth;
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
`,_0="near=1.-smoothstep(14.,56.,away)",y3=e=>typeof e=="number"?e.toFixed(3):e,S0=(e,t)=>`{
  vec3 at=_leaf_pivot, turned=inverseTransformDirection(normalize(transformedNormal),viewMatrix);
  vec3 sunDir=normalize(mix(vec3(.840,.242,.485),uOilSun,uOilLive)), key=normalize(sunDir+vec3(0.,.6,0.)), way=normalize(at-cameraPosition);
  float seed=_leaf_seed, r1=fract(seed*13.37), r2=fract(seed*47.11+.31), away=distance(at,cameraPosition), ${_0}, against=smoothstep(.30,.88,dot(way,sunDir));

  float both=treeRow(4).w, step_=floor((both+2.)*.25), clump=both-4.*step_, sky=step_/127.5-1.;
  clump=crownUnderSun(sunDir,clump,sky);

  float side=dot(normalize(at-vec3(uTreeC.x,uTreeBase+.72*uTreeH,uTreeC.y)),normalize(sunDir+vec3(0.,.8,0.)));
  float shell=1.,fine=0.,back=0.,skin=0.,skyFace=smoothstep(-.57,.63,turned.y); vec4 paint=textureLod(uGardenBrush,vec2(at.x+.48*at.z,at.y-.31*at.z)*.24,1.);
  if(near>0.||against>0.) shell=pow(canopyTransmission(at,sunDir),.7);
  if(near>0.) {
    float facing=clamp(dot(turned,key)*.5+.5,0.,1.);
    fine=near*(.40*(facing-.5)+.24*(shell-.5)+.12*(skyFace-.5)+.10*(paint.r-.5)+.07*(r1-.5)+.13*smoothstep(.20,.62,way.y)+(${y3(e)})+(.26*near*near-.10)*crownTurn);
    back=near*smoothstep(.02,.50,dot(turned,way)); skin=canopySkin(at)*skyFace*skyFace*(.3+1.4*r1);
  }
  vLeafShade=vec4(crownBelly(at,side,clump,sky,r2),crownLit(at,side,clump,r2,fine));
  float thin=way.y>-.2||against>0.?crownThin(at,way):0.;
  vLeafThrough=vec4(near>0.&&way.y>-.2?min(crownThrough(thin,shell,clump,sky,paint.r,r2),1.-.58*crownHold(at)):0.,way.y,clamp(smoothstep(-.10,1.02,thin)+.42*(paint.r-.5)+.30*(r2-.5)+.36*clump,0.,1.),against);
  vLeafOwn=vec4(uv.x*2.-1.,uv.y,.5+seed+2.*crownFound(at,r1)+4.*floor(crownPatch(at)*15.99),treeGust(at,0.));
  vLeafLie=vec4(back,near,skin,1.);
${t?`  if(away<80.) vLeafLie.w=pointShadeFast(vShCoord.xyz/vShCoord.w);      // (past it the painting has it)
`:""}}
`,w3=e=>`{
  float across=vLeafOwn.x, along=vLeafOwn.y, step_=floor(vLeafOwn.z*.25), patch_=step_/15., of_=vLeafOwn.z-4.*step_, found=step(2.,of_), seed=of_-2.*found-.5, near=vLeafLie.y, r1=fract(seed*13.37), r2=fract(seed*47.11+.31), r3=fract(seed*91.7+.13), px=max(fwidth(along),.0005), lit=vLeafShade.w;

  ${e?"float sunny=vLeafLie.w;":"float sunny=1.; if(near>0.) sunny=meadowShadowFast();"}
  lit-=near*.18*(1.-smoothstep(.28,.62,sunny));

  float drawn=1.-smoothstep(.022,.085,px), pale=.5, line=0., edge=0., tuck=0., veins=0.;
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
      lit+=.16*line+rib*.055*vein; veins=rib*vein; }
  }
  vec3 col=crownTone(vLeafShade.rgb,lit,patch_);

  if(uLeafGold>0.) { vec3 g=mix(col,vec3(.118,.134,.034),smoothstep(-.46,-.32,lit)); g=mix(g,vec3(.310,.286,.050),smoothstep(.18,.29,lit)); col=mix(col,mix(g,col,smoothstep(.38,.52,lit)),uLeafGold); }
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

  if(found>0.) col=mix(col,mix(vec3(.128,.196,.040),vec3(.246,.388,.045),smoothstep(.30,.62,.62*r2+.38*pale))*(.80+.20*pale)*(1.-.14*line),uLeafDay);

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


  if(uLeafGold>0.) { vec3 gold=mix(mix(${oo(mr.gold[0])},${oo(mr.gold[1])},smoothstep(.04,.12,level)),${oo(mr.gold[2])},smoothstep(.13,.26,level)); gold=mix(gold,${oo(mr.gold[3])},smoothstep(.30,.48,level)); col=mix(col,level*gold*(1.+.10*smoothstep(.12,.30,level)),uLeafGold*.85); }

  if(uLeafDusk>0.) { float dl=.008+.94*level; vec3 blue=mix(${oo(mr.dusk[0])},${oo(mr.dusk[1])},smoothstep(.02,.10,level)); blue=mix(blue,${oo(mr.dusk[2])},.35*step(.89,r1)*smoothstep(.05,.14,level)); col=mix(col,dl*blue,uLeafDusk*.92); }

  if(uLeafDay>0.) { float l=dot(col,vec3(.2126,.7152,.0722)); vec3 film=mix(mix(${oo(ta.shade)},${oo(ta.middle)},smoothstep(.055,.13,l)),${oo(ta.lit)},smoothstep(.16,.30,l)); col=mix(col,l*film,uLeafDay*mix(${ta.much[0].toFixed(2)},${ta.much[1].toFixed(2)},smoothstep(.07,.20,l)))*(1.+${ta.lift.toFixed(2)}*uLeafDay*smoothstep(.10,.28,l)); }


  float up_=smoothstep(.25,.55,vLeafThrough.y)*max(uLeafDay,uLeafGold);
  if(up_>0.) { float l=dot(col,vec3(.2126,.7152,.0722)), stack=1.-vLeafThrough.z; vec3 clear=mix(${oo(vi.through[1])},${oo(vi.gold)},uLeafGold);
    vec3 through=mix(${oo(vi.through[0])},clear,smoothstep(.08,.22,l))*l*(1.-.24*smoothstep(.18,.40,l))*(1.-.36*stack*smoothstep(.06,.16,l))*(1.-.34*line-.20*veins);
    col=mix(col,mix(${oo(vi.cool)}*l*1.06,through,smoothstep(.05,.13,l)),up_*mix(.88,.60,uLeafGold)); }
  outgoingLight=col;
}
`;function cd(e,{volume:t,sun:o,live:n,points:r,read:a,asked:s}){Object.assign(e.uniforms,{uLeafRim:b0,uLeafDusk:Lt,uLeafGold:Ws,uLeafDay:Hs,uOilSun:o,uOilLive:n,uCanopyC:t.centers,uCanopyR:t.radii,uCanopyRight:t.right,uCanopyDepth:t.depth}),e.vertexShader=(r?`#define SHADE_AT_POINTS
`:"")+`uniform vec3 uOilSun; uniform float uOilLive; uniform sampler2D uGardenBrush;
`+ld+g3+Qm+ad+sd+od+(r?s:"")+e.vertexShader.replace("1.06 * uLeafScale *",()=>"1.06 * uLeafScale * leafUnder(_leaf_pivot) *").replace("(wpos-_leaf_pivot)",()=>"(leafRim(gl_VertexID,wpos,_leaf_pivot,_leaf_axis)-_leaf_pivot)").replace("#include <project_vertex>",()=>S0(r?Jr.phone:Jr.full,r)+`
#include <project_vertex>`),e.fragmentShader=(r?"":`#define LEAF_NEAR
`)+`uniform float uLeafDusk, uLeafGold, uLeafDay;
`+(r?"":a)+ld+Jm+id+e.fragmentShader.replace("#include <opaque_fragment>",()=>w3(r)+`
#include <opaque_fragment>`)}var jt=512,b3={oak:{ground:"92,79,70",tones:["52,42,36","72,60,52","92,79,70","116,101,89","134,117,103","106,95,92","120,95,72"],knots:[[104,98,15],[432,268,12],[72,384,10]],cracks:[[330,44,300],[390,118,190],[250,168,250],[110,282,240],[330,414,260]]},timber:{ground:"165,140,101",tones:["138,117,83","153,130,93","165,140,101","173,147,107","157,136,99","180,153,112","146,127,92"],knots:[],cracks:[],worn:46,bare:["212,168,121","198,156,112","224,184,138","118,96,68"]}},_3=[[150,150,330,7,15,.3],[560,90,250,2,4.5,.42],[1700,40,170,.6,1.5,.55]],fd=e=>e-jt*Math.round(e/jt);function S3(e,t){let{ground:o,tones:n,knots:r,cracks:a,worn:s=0,bare:i}=b3[t],h=756,d=()=>(h=Math.imul(h,1664525)+1013904223>>>0)/4294967296,p=(u,l)=>u+(l-u)*d(),f=(u,l)=>{let b=l;for(let[y,E,g]of r){let S=fd(u-y)/(g*3.4),w=fd(l-E);b+=Math.sign(w||1)*g*1.05*Math.exp(-S*S)*Math.exp(-Math.abs(w)/(g*1.7))}return b},v=(u,l,b)=>{for(let y of[-jt,0,jt])for(let E of[-jt,0,jt])if(!(u.every(([g,S])=>g+y<-20||S+E<-20)||u.every(([g])=>g+y>jt+20)||u.every(([,g])=>g+E>jt+20))){e.beginPath(),u.forEach(([g,S],w)=>e.lineTo(g+y,S+E-l(w)/2));for(let g=u.length-1;g>=0;g--)e.lineTo(u[g][0]+y,u[g][1]+E+l(g)/2*b);e.fill()}};e.fillStyle=`rgb(${o})`,e.fillRect(0,0,jt,jt);for(let[u,l,b,y,E,g]of _3)for(let S=0;S<u;S++){let w=d()*jt,m=d()*jt,x=p(l,b),M=p(y,E),_=(d()-.5)*5,k=9;e.fillStyle=`rgba(${n[Math.floor(d()*n.length)]},${(g*p(.55,1)).toFixed(2)})`,v(Array.from({length:k+1},(z,c)=>{let L=w+(c/k-.5)*x;return[L,f(L,m+_*(c/k-.5))]}),z=>M*Math.sin(Math.PI*(.06+.88*z/k))**.6,1)}for(let u=0;u<s;u++){let l=d()*jt,b=d()*jt,y=p(40,120),E=p(3,14);for(let g=0;g<26;g++){let S=d()+d()-1,w=d()+d()-1,m=p(10,62)*(1-.5*Math.abs(w)),x=p(.5,1.7),M=l+S*y,_=b+w*E;e.fillStyle=`rgba(${i[Math.floor(d()*i.length)]},${p(.35,.8).toFixed(2)})`,v(Array.from({length:6},(k,z)=>[M+(z/5-.5)*m,_+(d()-.5)*.7]),k=>x*Math.sin(Math.PI*(.08+.84*k/5)),1)}}for(let[u,l,b]of r)for(let y=5;y>0;y--)e.fillStyle=y>1?"rgba(52,41,35,.26)":"rgba(38,30,26,.6)",e.beginPath(),e.ellipse(u+y*.4,l,b*y*.22,b*y*.135,.06,0,7),e.fill();e.fillStyle="rgba(34,27,24,.86)";for(let[u,l,b]of a){let y=0,E=26,g=Array.from({length:E+1},(w,m)=>{let x=u+(m/E-.5)*b;return d()<.34&&(y+=(d()-.5)*3.4),[x,f(x,l+y+(m/E-.5)*9)]}),S=g.map((w,m)=>Math.max(.35,Math.sin(Math.PI*m/E)*p(.8,2.5)));v(g,w=>S[w],1)}}var E0={};function ud(e){if(E0[e])return E0[e];let t=document.createElement("canvas");t.width=t.height=jt,S3(t.getContext("2d"),e);let o=E0[e]=new Vf(t);return o.name="painted "+e,o.wrapS=o.wrapT=zf,o.colorSpace=Eo,o}var Ne={keep:.8,least:.4,own:1.14,near:17,far:26,middle:[30.5,9.6,-3],round:[8,13],deep:[4.2,2.2],grown:.08,edge:[.03,.2],clear:[.07,.19]},E3=[...Zo[0],...ea],M3=[0,9,13,9,14,13,9,10,14,10,15,14,10,11,15,11,1,15],k3=[E3,M3,Zo[1],Zo[2]],Ia=12,no=256,Et=e=>{let t=String(e);return t.includes(".")?t:t+"."},M0=e=>{let t=e>>2,o=t%(no/2)*2+(e&1);return(Math.floor(t/(no/2))*2+(e>>1&1))*no+o},z3=`ivec2(((i>>2)%${no/2})*2+(i&1),((i>>2)/${no/2})*2+((i>>1)&1))`,qa=(e,t,o)=>{let n=Math.min(Math.max((o-e)/(t-e),0),1);return n*n*(3-2*n)},L3=`uniform vec3 uLeafView;
float leafSize(vec3 at,float seed,vec3 eye){
  float share=mix(uLeafView.x,${Et(Ne.least)},smoothstep(uLeafView.y,uLeafView.z,distance(at,eye))), more=(share-${Et(Ne.least)})/${Et(+(Ne.keep-Ne.least).toFixed(3))};
  return mix(uLeafScale,${Et(Ne.own)},more)*(seed<${Et(Ne.least)}?1.:clamp((share-seed)/${Et(Ne.grown)},0.,1.));
}
`;function T3(e){let t=Math.max(e-4.6,1.5)+Ne.deep[0];return{near:Ne.keep+(Ne.least-Ne.keep)*qa(Ne.near,Ne.far,e),from:t,to:t+Ne.deep[1]}}var A3=(e,t)=>e.replace(/^[ \t]*#include <(?!common>)[^>]*>/gm,"").replace("#include <common>",()=>Pf.common).replace(/\b(attribute|varying) /g,"")+L3+`
layout(location=0) out highp vec4 A; layout(location=1) out highp vec4 B; layout(location=2) out highp vec4 C; layout(location=3) out highp vec4 D;
uniform sampler2D uLeafRest, uLeafWanted; uniform vec3 uLeafEye; uniform float uLeafFirst;
#define cameraPosition uLeafEye
#define inverseTransformDirection(v,m) (v)
void main(){
  ivec2 c=ivec2(gl_FragCoord.xy);

  if(texelFetch(uLeafWanted,c,0).r<.5){ A=B=C=D=vec4(0.); return; }
  _tree_id=uLeafFirst+float(((c.y>>1)*${no/2}+(c.x>>1))*4+(c.y&1)*2+(c.x&1)); vec2 uv=vec2(.5); vec4 rest=texelFetch(uLeafRest,c,0);
  vec3 pivot=_leaf_pivot, anchor=treeAnchor(pivot); mat3 m=trunkRotation(anchor.y)*boughRotation()*shootRotation()*leafMotion(); vec3 now=moveTrunk(moveBranch(pivot),anchor), transformedNormal=m*rest.xyz;
  float w=.5*sqrt(max(.04,1.+m[0][0]+m[1][1]+m[2][2])), size=1.06*leafSize(pivot,_leaf_seed,uLeafEye)*leafUnder(pivot);

  float front=(mix(uLeafView.x,${Et(Ne.least)},smoothstep(uLeafView.y,uLeafView.z,distance(pivot,uLeafEye)))-${Et(Ne.least)})/${Et(+(Ne.keep-Ne.least).toFixed(3))};
  size*=mix(1.,smoothstep(${Ne.edge.map(Et)},abs(dot(rest.xyz,normalize(uLeafEye-pivot)))),front);

  float half_=(uLeafView.x-${Et(Ne.least)})/${Et(+(Ne.keep-Ne.least).toFixed(3))}, off=4.*half_*(1.-half_)*step(fract(_leaf_seed*91.7),${Et(Ne.clear[0])})*smoothstep(.45,.8,canopySkin(pivot));
  now+=off*${Et(Ne.clear[1])}*(.5+fract(_leaf_seed*37.3))*normalize(pivot-vec3(${Ne.middle.map(Et)}));
  vShCoord=uShMatrix*vec4(now+m*normalize(_leaf_axis)*.12,1.);
${S0(t,!0).replace(/^\{/,"").replace(/\}\s*$/,"")}
  A=vec4(vec3(m[1][2]-m[2][1],m[2][0]-m[0][2],m[0][1]-m[1][0])/(4.*w),w)*sqrt(size); B=vec4(now-pivot,vLeafLie.w); C=vLeafShade;
  D=vec4(vLeafThrough.x,mod(vLeafOwn.z,4.)>2.?-1.-vLeafThrough.z:vLeafThrough.z,vLeafLie.x,floor(clamp(vLeafOwn.w,0.,1.)*63.)+min(vLeafLie.z*.5,.98));
}
`,R3=`#include <common>
#include <fog_pars_vertex>
attribute float _tree_id; varying vec4 vLeafShade, vLeafThrough, vLeafOwn, vLeafLie;
uniform highp sampler2D uLeafRest, uLeafSeat, uLeafA, uLeafB, uLeafC, uLeafD; uniform float uLeafFirst, uOilLive; uniform vec3 uOilSun;
${w0}void main(){
  int i=int(_tree_id-uLeafFirst+.5); ivec2 c=${z3}; vec4 seat=texelFetch(uLeafSeat,c,0), a=texelFetch(uLeafA,c,0), b=texelFetch(uLeafB,c,0), d=texelFetch(uLeafD,c,0);
  vec3 v=position-seat.xyz, to=seat.xyz-cameraPosition; float away=length(to), ${_0}, found=step(d.y,-.5); to/=away;
  vec3 transformed=seat.xyz+b.xyz+v*(a.w*a.w-dot(a.xyz,a.xyz))+2.*(a.xyz*dot(a.xyz,v)+a.w*cross(a.xyz,v));
  vLeafShade=texelFetch(uLeafC,c,0); vLeafThrough=vec4(d.x,to.y,found>.5?-1.-d.y:d.y,smoothstep(.30,.88,dot(to,normalize(mix(vec3(.840,.242,.485),uOilSun,uOilLive)))));
  vLeafOwn=vec4(uv.x*2.-1.,uv.y,.5+seat.w+2.*found+4.*floor(crownPatch(seat.xyz)*15.99),floor(d.w)/63.); vLeafLie=vec4(d.z,near,2.*fract(d.w),b.w);
  vec4 mvPosition=modelViewMatrix*vec4(transformed,1.); gl_Position=projectionMatrix*mvPosition;
  #include <fog_vertex>
}
`,md=(e,t,o)=>{let n=new Lo(e,t,o,ln,Ls);return n.magFilter=n.minFilter=So,n.needsUpdate=!0,n},k0=new WeakMap;function z0(e){if(k0.has(e))return k0.get(e);let t=D3(e.getContext());return k0.set(e,t),t}function D3(e){if(!(e.getExtension("EXT_color_buffer_float")||e.getExtension("EXT_color_buffer_half_float"))||e.getParameter(e.MAX_DRAW_BUFFERS)<4)return!1;let t=e.getParameter(e.FRAMEBUFFER_BINDING),o=e.getParameter(e.TEXTURE_BINDING_2D),n=e.createFramebuffer(),r=[];e.bindFramebuffer(e.FRAMEBUFFER,n);for(let s=0;s<4;s++){let i=e.createTexture();r.push(i),e.bindTexture(e.TEXTURE_2D,i),e.texStorage2D(e.TEXTURE_2D,1,e.RGBA16F,4,4),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+s,e.TEXTURE_2D,i,0)}let a=e.checkFramebufferStatus(e.FRAMEBUFFER)===e.FRAMEBUFFER_COMPLETE;e.bindFramebuffer(e.FRAMEBUFFER,t),e.bindTexture(e.TEXTURE_2D,o),e.deleteFramebuffer(n);for(let s of r)e.deleteTexture(s);return a}function dd(e){let t=Sn.along.length,o=e.geometry,{rows:n,ids:r}=o.userData.treeRows,a=r.count/t,s=r.getX(0),i=2*Math.ceil(a/(2*no)),h=new Float32Array(a*4),d=new Float32Array(no*i*4),p=new Float32Array(no*i*4),f=Math.ceil(a/Ia),v=new Float32Array(f*4),u=o.attributes.normal;for(let I=0;I<a;I++){let Z=(s+I)*20+12,oe=Math.hypot(u.getX(I*t),u.getY(I*t),u.getZ(I*t))||1,J=[n[Z],n[Z+1],n[Z+2],n[Z+6]];h.set(J,I*4),d.set(J,M0(I)*4),p.set([u.getX(I*t)/oe,u.getY(I*t)/oe,u.getZ(I*t)/oe,0],M0(I)*4)}for(let I=0;I<f;I++){let Z=I*Ia,oe=Math.min(a,Z+Ia),J=[0,0,0],re=0;for(let X=Z;X<oe;X++)for(let ne=0;ne<3;ne++)J[ne]+=h[X*4+ne]/(oe-Z);for(let X=Z;X<oe;X++)re=Math.max(re,Math.hypot(h[X*4]-J[0],h[X*4+1]-J[1],h[X*4+2]-J[2]));v.set([...J,re+.45],I*4)}let l=new Uint8Array(no*i).fill(255),b=new Lo(l,no,i,Tf,jo);b.needsUpdate=!0;let y=new qe,E=new we(new Uint32Array(a*30),1);for(let I of["position","uv","_tree_id"])y.setAttribute(I,o.attributes[I]);y.setIndex(E),y.userData.dynamic=!0,y.boundingSphere=o.boundingSphere,y.boundingBox=o.boundingBox,y.setDrawRange(0,0);let g=new cn(no,i,{count:4,type:Ko,format:ln,minFilter:So,magFilter:So,depthBuffer:!1}),[S,w,m,x]=g.textures,M={uLeafRest:{value:md(p,no,i)},uLeafSeat:{value:md(d,no,i)},uLeafWanted:{value:b},uLeafFirst:{value:s},uLeafA:{value:S},uLeafB:{value:w},uLeafC:{value:m},uLeafD:{value:x},uLeafEye:{value:new K},uLeafView:{value:new K}},_=e.material.clone(),k=new zo,z=new Wf,c=new Te(new ko(2,2));c.frustumCulled=!1,k.add(c);let L=null,T=!1;_.name="crown view",_.customProgramCacheKey=()=>"crown-view",_.onBeforeCompile=(I,Z)=>{e.material.onBeforeCompile(I,Z);let oe=I.vertexShader.slice(0,I.vertexShader.indexOf("void main() {"));Object.assign(I.uniforms,M),L||=new St({glslVersion:_a,uniforms:I.uniforms,vertexShader:"void main(){ gl_Position=vec4(position.xy,0.,1.); }",fragmentShader:A3(oe,`mix(${Et(Jr.phone)},${Et(Jr.view)},(uLeafView.x-${Et(Ne.least)})/${Et(+(Ne.keep-Ne.least).toFixed(3))})`),depthTest:!1,depthWrite:!1,blending:bf}),c.material=L,I.vertexShader=R3,I.fragmentShader=`#define LEAF_NEAR
`+I.fragmentShader};let R=new Te(y,_);R.name="crown view",R.visible=!1,R.castShadow=!1,R.renderOrder=e.renderOrder,e.add(R);let A=new K,D=new K(1e6,0,0),B=new K,P=new K,O=new Float32Array(f),W=new Uint32Array(f),C=new Uint32Array(66),q=new ot,$=new Me,V={mesh:R,paper:g,uniforms:M,on:!1,leaves:0,built:0,update:N};function H(I){if(!L)return;let Z=I.getRenderTarget(),oe=I.autoClear;I.getViewport(q),I.getSize($),I.autoClear=!1;try{I.setRenderTarget(g),I.render(k,z),T=!0}finally{I.setRenderTarget(Z),I.autoClear=oe}}function N(I,Z){e.worldToLocal(A.copy(I.position));let[oe,J,re]=Ne.middle,X=Math.hypot(A.x-oe,A.y-J,A.z-re),ne=T3(X);if(V.on=!!L&&X<Ne.far,M.uLeafEye.value.copy(A),M.uLeafView.value.set(ne.near,ne.from,ne.to),T||H(Z),!V.on)return D.x=1e6,!1;I.getWorldDirection(B);let ce=I.projectionMatrix.elements,Q=ce[5]+7*ce[0];if(A.distanceToSquared(D)<.06&&B.dot(P)>.9962&&Q===V.lens)return V.leaves&&H(Z),!0;D.copy(A),P.copy(B),V.lens=Q,V.built++,I.updateMatrixWorld();let te=I.matrixWorldInverse.elements,ee=[ce[0],ce[5]].map(ae=>{let le=Math.min(Math.atan(1/ae)+.157,1.5);return[Math.cos(le),Math.sin(le)]}),Y=Math.max(X-6.5,0),se=64/13,de=0;C.fill(0);for(let ae=0;ae<f;ae++){let le=v[ae*4],ke=v[ae*4+1],ye=v[ae*4+2],Pe=v[ae*4+3],Ae=Math.hypot(le-A.x,ke-A.y,ye-A.z);if(O[ae]=-1,Ae>Pe+1.2){let _e=Math.abs(te[0]*le+te[4]*ke+te[8]*ye+te[12]),Se=Math.abs(te[1]*le+te[5]*ke+te[9]*ye+te[13]),tt=-(te[2]*le+te[6]*ke+te[10]*ye+te[14]);if(_e*ee[0][0]-tt*ee[0][1]>Pe||Se*ee[1][0]-tt*ee[1][1]>Pe)continue}let De=Math.min(63,Math.max(0,(Ae-Y)*se|0));O[ae]=De,C[De+1]++}for(let ae=0;ae<64;ae++)C[ae+1]+=C[ae];let he=C[64];for(let ae=0;ae<f;ae++)O[ae]>=0&&(W[C[O[ae]]++]=ae);let ue=E.array,j=qa(20,Ne.far-.5,X);V.leaves=0,l.fill(0),b.needsUpdate=!0;for(let ae=0;ae<he;ae++)for(let le=W[ae]*Ia,ke=Math.min(a,le+Ia);le<ke;le++){let ye=h[le*4+3];if(ye>ne.near+.03)continue;let Pe=h[le*4]-A.x,Ae=h[le*4+1]-A.y,De=h[le*4+2]-A.z,_e=Math.sqrt(Pe*Pe+Ae*Ae+De*De),Se=ne.near+(Ne.least-ne.near)*qa(ne.from,ne.to,_e-.3);if(ye>Se+.012)continue;let tt=_e+(X-_e)*j,$e=ye/Se,Xe=qa(14,21,tt)+qa(18,30,tt),Gt=Xe>$e?Xe-1>$e?3:2:_e<Ne.round[0]+(Ne.round[1]-Ne.round[0])*$e?0:1;if(Gt===3&&$e>d0&&j>.5)continue;let bt=k3[Gt],Wt=le*t;for(let Ot=0;Ot<bt.length;Ot++)ue[de++]=Wt+bt[Ot];l[M0(le)]=255,V.leaves++}return y.setDrawRange(0,de),E.clearUpdateRanges(),E.addUpdateRange(0,de),E.needsUpdate=!0,V.leaves&&H(Z),!0}return V}var pd=`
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
`;var{sin:hd,cos:L0,tan:T0,abs:A0,min:Ga,max:vd}=Math,Oe=(e,t,o)=>new K(e,t,o),Vn=.3176,Ua=[[.0149,.0735],[.1634,.0662],[.3711,.1197]].map(([e,t])=>({y:-.1575,z:e,w:t,t:.0605,l:1.0776})),xd=[{y:.673,z:-.39,w:.1425,t:.04},{y:.362,z:-.289,w:.1375,t:.039},{y:.106,z:-.208,w:.098,t:.0375}].map((e,t)=>({...e,l:1.063-.004*t})),Bt={x:.8797,w:.065,t:.0665,z0:-.237,y:[-.296,.8125]},Kt={x:.858,w:.051,y:-.2602,t:.0423,z:[-.15,.47]},it={x:.8925,w:.057,t:.0605,top:-.226,foot:-.839,z:[[-.0075,-.373],[.313,.373]],from:-.3},Xt={x:.8945,w:.0355,y:-.6145,t:.0585,z:[-.135,.44]},B3=90,N3=mn;function gd(e=Oe(1,1,1),t=!1,o=()=>it.foot,n=null){let{piece:r,laid:a,iron:s,bolt:i,mesh:h}=Cr(e,t,B3),d=["","seat0","seat1","seat2","slat0","slat1","slat2","upright0","upright1","rail0","rail1","leg0","leg1","leg2","leg3","stretcher0","stretcher1"],p=(E,g,S,w,m,x,M)=>n?.[d[E]]?a(E,g,S,w,n[d[E]],m,x,M):r(E,g,S,w,m,x,M),f=Oe(1,0,0),v=Oe(0,L0(Vn),-hd(Vn));Ua.forEach((E,g)=>p(1+g,Oe(-E.l+.004*g,E.y,E.z),Oe(E.l-.003*g,E.y,E.z),Oe(0,0,1),E.w,E.t,{r:.014,rows:26,dark:(S,w,m,x)=>{let M=x>.3?g<2:x<-.3?g>0:!1,_=(w+E.t)/(2*E.t);return(M?1-.72*Ga(1,_*1.8):1)*(w>0?.72:1)}})),xd.forEach((E,g)=>p(4+g,Oe(-E.l,E.y,E.z),Oe(E.l,E.y,E.z),v,E.w,E.t,{r:.014,rows:g?26:46,dark:(S,w,m,x)=>x<-.3&&g<2?.62:x>.3&&g>0?.8:1}));for(let E of[-1,1]){let g=T0(Vn),S=w=>Oe(E*Bt.x,w,Bt.z0-g*1.013*w);p(E>0?7:8,S(Bt.y[0]),S(Bt.y[1]),f,Bt.w,Bt.t,{rows:14,r:.013,dark:(w,m,x,M,_)=>((Bt.y[0]+Bt.y[1])/2+x*L0(Vn)<-.1?.72:1)*(_<-.3||_>.3?1:.94)}),p(E>0?9:10,Oe(E*Kt.x,Kt.y,Kt.z[0]),Oe(E*Kt.x,Kt.y,Kt.z[1]),f,Kt.w,Kt.t,{rows:8,dark:()=>.62}),it.z.forEach(([w,m],x)=>{let M=c=>Oe(E*it.x,c,w+m*(it.from-c)),_=()=>{let c=it.foot;for(let L=0;L<4;L++)c=vd(it.foot-.6,Ga(it.foot,o(E*it.x,w+m*(it.from-c))-.05));return c},k=_(),z=M(it.top).distanceTo(M(k))/2;p(11+x*2+(E>0?0:1),M(it.top),M(k),f,it.w,it.t,{rows:8,r:.013,dark:(c,L,T)=>.66+.34*Ga(1,(T+z)/.1)})}),p(E>0?15:16,Oe(E*Xt.x,Xt.y,Xt.z[0]),Oe(E*Xt.x,Xt.y,Xt.z[1]),f,Xt.w,Xt.t,{rows:7,r:.01,caps:[0,0],dark:(w,m,x)=>A0(x)>.3?.6+.34*Ga(1,vd(0,(A0(x)-.342+.373*m)/.01)):.7+.3*Ga(1,(.2875-A0(x)-.055)/.05)})}let u=(E,g,S,w=0)=>{if(!n?.bolt)return i(E,g,S);s(E,g,S,n.bolt),w&&s(E.clone().addScaledVector(g,-w),g.clone().negate(),S+40,n.nut)},l=0,b=Oe(0,hd(Vn),L0(Vn));for(let E of[-1,1]){for(let[g,S]of[[0,[0]],[1,[0]],[2,[-.048,.046]]])for(let w of S)u(Oe(E*(.872+.006*N3(l)),Ua[g].y+Ua[g].t-4e-4,Ua[g].z+w),Oe(0,1,0),l++,2*Ua[g].t+2*Kt.t-8e-4);xd.forEach((g,S)=>{for(let w of S<2?[-.055,.055]:[0]){let m=Oe(E*Bt.x,g.y,g.z).addScaledVector(v,w).addScaledVector(b,g.t-4e-4),x=Oe(E*Bt.x,m.y,Bt.z0-T0(Vn)*1.013*m.y);u(m,b,l++,Bt.t-x.sub(m).dot(b))}});for(let g of[-.288])for(let[S,w]of it.z)u(Oe(E*(it.x+it.w-4e-4),g,S+w*(it.from-g)),Oe(E,0,0),l++,it.x+it.w-Kt.x+Kt.w-8e-4);if(n)u(Oe(E*(Bt.x+Bt.w-4e-4),Kt.y,Bt.z0-T0(Vn)*1.013*Kt.y),Oe(E,0,0),l++,Bt.x+Bt.w-Kt.x+Kt.w-8e-4);else for(let g of[-.119,.426])u(Oe(E*(it.x+it.w-4e-4),Xt.y,g),Oe(E,0,0),l++)}n?.peg&&O3(n,a);let y=h();return y.computeBoundingSphere(),y.boundingBox=new Je(Oe(-1.081,-.841,-.567),Oe(1.08,.839,.564)).applyMatrix4(new Le().makeScale(1/e.x,1/e.y,1/e.z)),y}var H3=17,W3=21;function O3(e,t){let o=0,n=(Xt.z[0]+Xt.z[1])/2,r=e.stretcher0.marks.tenon;for(let a of[-1,1])it.z.forEach(([s,i],h)=>{let d=Oe(a*it.x,Xt.y,s+i*(it.from-Xt.y)),p=Oe(0,-1,i).normalize(),f=Oe(0,0,h?1:-1),v=e.peg.hl;t(H3+o,d.clone().add(Oe(-v,0,0)),d.clone().add(Oe(v,0,0)),Oe(0,1,0),e.peg,.0112,.0112,{dark:(E,g)=>Math.hypot(E,g)>.0088?.55:.94});let u=Oe(a*Xt.x,Xt.y,n+r[h]),l=e.wedge.hl,b=Oe(1,0,0).cross(p).normalize(),y=u.clone().addScaledVector(b.dot(f)>0?b:b.negate(),.0015-.0075);t(W3+o,y.clone().addScaledVector(p,-l),y.clone().addScaledVector(p,l),Oe(1,0,0),e.wedge,.0021,.0075,{dark:()=>.8}),o++})}var yd=Fr+`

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
`;function wd(e,t,o,n,r){e.onBeforeCompile=a=>{Object.assign(a.uniforms,{uBenchSun:t,uBenchLive:r,uShMatrix:o.matrix,uShMap:o.map,uShNear:o.near,uShSize:o.size,uShOn:o.on,uShLite:o.lite}),a.vertexShader=`uniform mat4 uShMatrix; uniform vec3 uBenchSun; uniform float uBenchLive; attribute vec4 oak, oakHalf; varying vec3 vBenchNormal; varying vec4 vShCoord, vOak, vOakHalf;
`+a.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
      vBenchNormal=inverseTransformDirection(normalize(normalMatrix*normal),viewMatrix);
      vOak=oak; vOakHalf=oakHalf;
      vec3 benchWorld=(modelMatrix*vec4(position,1.)).xyz;

      float skim=1.-clamp(dot(vBenchNormal,normalize(mix(vec3(.840,.242,.485),uBenchSun,uBenchLive))),0.,1.);
      vShCoord=uShMatrix*vec4(benchWorld+vBenchNormal*mix(.015,.055,skim),1.);`),a.fragmentShader=`uniform vec3 uBenchSun; uniform float uBenchLive; varying vec3 vBenchNormal; varying vec4 vOak, vOakHalf;
`+yd+n+a.fragmentShader.replace("#include <opaque_fragment>",`
      vec3 key=normalize(mix(vec3(.840,.242,.485),uBenchSun,uBenchLive));
      float facing=sceneFacing(vBenchNormal,key);
      shFaces=facing; float visibility=mix(1.,meadowShadow(),uBenchLive);
      float sunlight=facing*visibility;
      vec3 wood=benchOak(vOak,vOakHalf,vBenchNormal,smoothstep(.08,.78,sunlight));

      vec3 around=mix(vec3(.88,.96,.70),vec3(1.38,1.56,1.80),smoothstep(-.6,1.,vBenchNormal.y));
      outgoingLight=wood*mix(.60*around,vec3(1.48),pow(sunlight,1.12))*sceneShadowContrast(sunlight);
      outgoingLight=mix(outgoingLight,vec3(.46,.315,.175)*mix(.50,1.12,max(sunlight,.55*visibility)),.72*benchEdge(vOak,vOakHalf));
      #include <opaque_fragment>`)},e.customProgramCacheKey=()=>"bench-oak-laid"}var P3={desk:"8d1b91e0",light:"3a88e2ae"};function C3(e,t){let o=new DataView(t).getUint32(0,!0),n=JSON.parse(new TextDecoder().decode(new Uint8Array(t,4,o))),r=([s,i])=>new Uint8Array(t,4+o+s,i),a={};for(let[s,i]of Object.entries(n)){let h=new Uint8Array(i.count*8);e.decodeVertexBuffer(h,i.count,8,r(i.at[0]));let d=new Uint16Array(h.buffer),p=new Uint8Array(i.count*4);e.decodeVertexBuffer(p,i.count,4,r(i.at[1]));let f=new Int8Array(p.buffer),v=new Uint8Array(i.tris*6);e.decodeIndexBuffer(v,i.tris*3,2,r(i.at[2]));let u=new Float32Array(i.count*3),l=new Float32Array(i.count*3),b=new Float32Array(i.count);for(let y=0;y<i.count;y++){for(let E=0;E<3;E++)u[y*3+E]=i.box[E][0]+d[y*4+E]/65535*i.box[E][1],l[y*3+E]=f[y*4+E]/127;b[y]=d[y*4+3]/65535*i.far}a[s]={pos:u,nor:l,end:b,index:new Uint16Array(v.buffer),hl:i.hl,marks:i.marks||{},tris:i.tris}}return a}function bd(e,t="./"){let o=e?"bench-light.bin":"bench.bin",n=P3[e?"light":"desk"];return(async()=>{let{MeshoptDecoder:r}=await Re(()=>import("./meshopt_decoder.module-4EC74L3S.js"),"the bench's reader",Pn),a=typeof WebAssembly=="object"&&r.supported?r:(await Re(()=>import("./meshopt_decoder_reference.module-4HGMMLP2.js"),"the bench's reader",Pn)).MeshoptDecoder,s=await Re(()=>fetch(`${t}${o}?v=${n}`).then(i=>{if(!i.ok)throw new Error(`${o} ${i.status}`);return i.arrayBuffer()}),"the bench",Pn);return await a.ready,C3(a,s)})().catch(r=>(console.warn("the bench stays as it was cut:",r),null))}var{abs:dr,sin:xi,cos:_d,pow:Sd,max:oa}=Math;function Md(e){let t=0;for(let o=0;o<e.count;o++){if(dr(e.getY(o))>.002)continue;let n=e.getX(o),r=e.getZ(o),a=Tt.x[n<0?0:1],s=Tt.z[r<0?0:1];dr(n-a)>.17||dr(r-s)>.13||(e.setX(o,a+(n<0?.082:-.082)),e.setZ(o,s+(r<0?.082:-.082)),t++)}return t&&(e.needsUpdate=!0),t}var kd={reach:.215,drop:.046},F3=(e,t)=>oa(0,1+(e*.83+t*1.17)/kd.reach);function zd(e,t,o){let s=[],i=[];function h(u,l,b,y,E){let g=u*e*.5,S=l*o*.5,w=dr(g),m=dr(S),x=.082,M=oa(0,w-e*.5+x),_=oa(0,m-o*.5+x),k=1-x/oa(x,Math.sqrt(M*M+_*_)),z=Math.exp(-10*(g-.034)*(g-.034)),c=Sd(oa(0,l),6),L=(W,C)=>oa(0,1-dr(g-W)/C),T=c*(.023*L(-.49,.094)+.012*L(-.254,.042)+.027*L(.49,.061)+.009*L(.394,.092)),R=.0016*xi(17*g+7*S)+.0012*xi(4*g-22*S+.7),A=Sd(dr(u),6),D=t*.5-y+R-.007*z-.003*c-T*E-kd.drop*F3(g-e*.5,S-o*.5)*(y<.1?1:0),B=.001*_d(32*g+3*S)+.001*xi(12*g+7*S),P=g-u*(b+M*k)-u*A*(.006+.003*_d(14*S)+.001*xi(19*S+D*74)),O=S-l*(b+_*k)-c*(.006+.01*z+B+T*E*.69);return s.push(P,D,O),s.length/3-1}for(let u=0;u<=16;u++)for(let l=0;l<=36;l++){let b=h(2*l/36-1,2*u/16-1,.034,0,0);!l||!u||(l===1&&u===1||l===36&&u===16?i.push(b-37-1,b-1,b,b-37-1,b,b-37):i.push(b-37-1,b-1,b-37,b-37,b-1,b))}let d=[];for(let u=0;u<36;u++)d.push(u);for(let u=0;u<16;u++)d.push(u*37+36);for(let u=36;u>0;u--)d.push(592+u);for(let u=16;u>0;u--)d.push(u*37);let p=d;for(let[u,l,b]of[[.012,.004,.42],[.003,.013,.94],[0,.029,.81],[-.003,.071,.17],[-.014,.153,0],[-.014,t,0]]){let y=d.map(E=>h(2*(E%37)/36-1,2*Math.floor(E/37)/16-1,u,l,b));for(let E=0;E<y.length;E++){let g=(E+1)%y.length;i.push(p[E],p[g],y[E],p[g],y[g],y[E])}p=y}let f=h(0,0,0,t,0);for(let u=0;u<p.length;u++)i.push(p[u],p[(u+1)%p.length],f);let v=new qe;return v.setAttribute("position",new pt(s,3)),v.setIndex(i),v.computeVertexNormals(),v}var Ed=e=>`vec3[${e.length}](${e.map(t=>`vec3(${t.map(o=>{let n=String(o);return/\./.test(n)?n:n+"."}).join(",")})`).join(",")})`,I3=[[-.6,-.16,.34],[-.5,.16,.78],[-.22,-.19,.6],[-.15,.2,.98],[.17,-.17,.42],[.27,.19,.74],[.5,-.12,.92],[.6,.13,.5]],q3=[[-.62,-.1,.62],[-.4,-.03,.22],[-.33,-.17,.48],[-.08,-.07,.8],[.16,-.16,.3],[.29,-.04,.56],[.5,-.13,.9],[.64,-.05,.34]];function Ld(e){let t=e.onBeforeCompile,o=e.customProgramCacheKey.bind(e);e.map=null,e.vertexColors=!1,e.color.set(16777215),e.onBeforeCompile=n=>{t(n),n.vertexShader=`varying vec3 vStone;
`+n.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vStone=position;`),n.uniforms.uWoodTile=ut,n.uniforms.uCleanDay=Nr,n.uniforms.uNoSun=Lt,n.fragmentShader=Dt+`varying vec3 vStone; uniform float uCleanDay, uNoSun;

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
        const vec3 TREAD[8]=${Ed(I3)}, FRONT[8]=${Ed(q3)};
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
      `)},e.customProgramCacheKey=()=>o()+"-limestone"}var Td=`
vec3 stepOak(vec3 p,vec3 c) {
  float x=p.x-1.466, a=abs(x);
  bool high=p.y>.138||p.z> -8.101&&a<.765;
  float top=high?.25:.135;
  float y=top-p.y;
  float pitch=high?.18:.19666;
  float depth=-p.z-(high?7.67:8.1);
  float board=clamp(floor(depth/pitch),high?0.:-3.,2.);
  float across=depth-pitch*(board+.5);
  float gap=pitch*.5-abs(across);
  float end=(high?.757:.918)-a;
  float i=board+(high?4.:3.);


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
  vec3 oak=mix(vec3(.200,.124,.070),vec3(.268,.172,.098),.5+.5*sin(7.7*i));
  oak*=mix(vec3(1.),vec3(.60,.54,.52),deep); oak=mix(oak,oak*vec3(1.42,1.38,1.32),pale*(1.-deep));

  float worn=.60-1.0*a+.22*(t.r-.5)-.9*abs(across+.012)/pitch, hollow=woodCoat(.5+2.2*(worn-.10),1.4*k,.4)*(1.-rim), deepest=woodCoat(.5+2.2*(worn-.42),2.*k,.1);
  oak=mix(oak,vec3(.420,.300,.180)*mix(vec3(1.),vec3(.80,.74,.70),deep)*(1.-.16*deepest),.80*hollow);
  float seam=(1.-smoothstep(.001,.009,gap))*(1.-rim);
  float bright=(1.-smoothstep(.0,.005,abs(gap-.012)))*(1.-rim);
  float front=1.-smoothstep(.008,.021,pitch*.5-across);
  oak*=1.-.64*seam-.29*rim;
  oak+=vec3(.098,.077,.04)*(bright+.53*front)*(.42+.40*t.r);

  float nose=(1.-smoothstep(.0,.016,pitch*.5-across))*smoothstep(.0015,.005,y)*(1.-smoothstep(.011,.019,y))*(1.-apron);
  oak=mix(oak,oak*vec3(2.10,1.92,1.66)+vec3(.075,.052,.028),.90*nose*(.75+.25*t.r));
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

  float crown=mix(.22,.86,smoothstep(-px,px,y-.074-.012*(t.r-.5)));
  vec3 skirt=mix(vec3(.205,.130,.078),vec3(.140,.090,.058),deep);
  oak=mix(oak,skirt*crown,apron);
  float dry=smoothstep(-.050,.060,p.y+.030*(t.r-.5));
  float stop=high?abs(p.z+7.805):length(max(vec2(a-.733,-p.z-8.202),vec2(0.)));

  vec2 boot=max(abs(vec2(p.x-.665,p.z+8.385))-vec2(.070,.105),vec2(0.));
  if(!high)oak*=1.-.62*(1.-smoothstep(.004,.075,length(boot)))*(1.-apron);

  oak=mix(oak*vec3(.52,.50,.44),oak,dry);
  float splash=(1.-smoothstep(-.035,.030,p.y+.035*(t.r-.5)+.02*sin(p.x*41.+p.z*23.)))*(.55+.45*t.a);
  oak=mix(oak,vec3(.150,.120,.082)*(.8+.4*t.g),.70*splash);
  return oak*(.55+.45*smoothstep(.0,.126,stop));
}`;var G3=`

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
}`,U3=`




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
bool shutterAt(vec3 p){ return p.z< -7.7&&p.y>2.7&&p.y<4.112&&min(abs(abs(p.x-4.6655)-.857),abs(abs(p.x+1.6345)-.857))<.262; }`;function gi(e,t,o,n,r,a=null,s=!1){e.onBeforeCompile=i=>{Object.assign(i.uniforms,{uGardenSun:t,uGardenLive:r,uShMatrix:o.matrix,uShMap:o.map,uShNear:o.near,uShSize:o.size,uShOn:o.on,uShLite:o.lite}),s&&(i.uniforms.uTimber=Gs(),i.uniforms.uWoodTile=ut,i.uniforms.uLanternOn=Or,i.vertexShader=`varying vec3 vPlank;
`+i.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vPlank=position;`),i.fragmentShader=`uniform mat4 modelMatrix;
`+Pr+Us+U3+G3+Dt+Td+s1+`varying vec3 vPlank;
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
          vec2 pull=along;
          #ifdef USE_MAP
          if(cut.x<.08&&!(abs(vPlank.x-1.466)<.75&&vPlank.y<2.40))pull=woBox(vPlank)&&vPlank.y>.82&&(vPlank.z<-8.155||woEnd(vPlank))?woRound(vPlank):vMapUv*3.;
          #endif

          { float px=length(fwidth(vPlank)); vec4 t=textureLod(uWoodTile,vec2(pull.x/2.2,pull.y/.55)+.37,log2(max(px*float(textureSize(uWoodTile,0).x)/.55,1.))); vec3 f=t.rgb+.22*(t.a-.5); float k=px/.030;
            diffuseColor.rgb*=vec3(.86,.82,.79)*mix(vec3(1.),vec3(.66,.60,.58),woodCoat(f.g,k,.34))*mix(vec3(1.),vec3(1.28,1.24,1.17),woodCoat(f.b,k,.22)); }
        }`)),s&&(i.uniforms.uGardenBrush=fn()),a&&(i.uniforms.uSillFlowerDetail={value:a},i.vertexShader=`varying vec2 vSillUv; varying float vSillHeight;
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
      ${s?"if(vPlank.z< -7.)outgoingLight+=diffuseColor.rgb*porchLight(vPlank,vGardenNormal*mat3(modelMatrix),1./gl_FragCoord.w)*1.7;":""}
      ${a?`

      vec3 detail=texture2D(uSillFlowerDetail,vSillUv).rgb;
      float value=max(detail.r,max(detail.g,detail.b));
      float pigmentDetail=.36+.86*smoothstep(.015,.72,value);
      float foliage=smoothstep(1.14,1.19,vSillHeight);
      outgoingLight*=mix(.96,pigmentDetail,foliage);`:""}
      #include <opaque_fragment>`)},e.customProgramCacheKey=()=>"garden-paint-v924-"+!!a+"-"+s}var V3="63fabac3",{sin:N0,PI:R0,max:Rd,min:Dd}=Math,$3=.875,Va=(e,t)=>{let o=N0(e*127.1+t*311.7)*43758.5453;return o-Math.floor(o)},En=(e,t,o)=>{let n=Dd(1,Rd(0,(o-e)/(t-e)));return n*n*(3-2*n)},j3=new st(10246718),K3=new st(8275504),D0=new st(3812391),X3=new st(9077624),Y3=new st(7104095),Ad=new st(3423032),B0=new st(7027234),Z3=new st(1447958),na=new st;function Q3(e,t,o,n){let r=Va(n[0]*31+n[2]*7,n[1]*13),a=.5+.5*N0(t*2*R0*3+n[0]);switch(Math.round(e)){case 1:{let s=Math.floor(t*7+.5*Va(n[0],2)),i=Rd(0,Math.cos((t-$3)*2*R0))**1.6,h=.38+.34*Va(s,7),d=En(.25,.85,.5+.5*N0(t*2*R0*7+2.3*Va(s,3)))*En(h,.93,o)*i;return na.copy(j3).lerp(K3,.35*r+.25*a*En(.1,.6,o)).lerp(D0,Dd(.92,.72*En(.95,1.03,o)+.12*En(.75,1,o)+.62*d*(.75+.25*r)))}case 2:return na.copy(D0).multiplyScalar(.55+.3*r);case 3:return na.copy(X3).lerp(Y3,.45*r+.3*En(.6,1,o)).lerp(D0,.18*En(.75,1,o));case 4:return na.copy(Ad).lerp(B0,.55*En(.62,.95,Va(Math.floor(n[0]*1.25),3))*En(.3,.9,o)+.2*r*r);case 5:return na.copy(Z3).lerp(B0,.25*r);default:return na.copy(Ad).lerp(B0,.4*r)}}function J3(e){let t=e.reduce((d,p)=>d+p.pos.length/3,0),o=new Float32Array(t*3),n=new Float32Array(t*3),r=new(t<65536?Uint16Array:Uint32Array)(e.reduce((d,p)=>d+p.index.length,0)),a=new Float32Array(t*3),s=0,i=0;for(let d of e){o.set(d.pos,s*3),n.set(d.made,s*3);for(let p=0;p<d.index.length;p++)r[i+p]=d.index[p]+s;s+=d.pos.length/3,i+=d.index.length}for(let d=0;d<t;d++){let p=Q3(n[d*3+2],n[d*3],n[d*3+1],[o[d*3],o[d*3+1],o[d*3+2]]);a.set([p.r,p.g,p.b],d*3)}let h=new qe;return h.setAttribute("position",new we(o,3)),h.setAttribute("color",new we(a,3)),h.setIndex(new we(r,1)),h.computeVertexNormals(),h.computeBoundingBox(),h.computeBoundingSphere(),h}var yi=.15;function Bd(e){e.boundingBox||e.computeBoundingBox();let t=e.boundingBox,o=t.max.z-t.min.z<t.max.x-t.min.x,n=o?t.min.z:t.min.x,r=o?n>-3.52?za.front+yi:za.back-yi:n>1.47?za.east+yi:za.west-yi;return o?e.translate(0,0,r-n):e.translate(r-n,0,0),e.computeBoundingBox(),e.computeBoundingSphere(),r-n}var $a={value:null},e5=null;function H0(e="./interior/",t=V3){return e5??=(async()=>{let{MeshoptDecoder:o}=await Re(()=>import("./meshopt_decoder.module-4EC74L3S.js"),"the outside's reader"),n=typeof WebAssembly=="object"&&o.supported?o:(await Re(()=>import("./meshopt_decoder_reference.module-4HGMMLP2.js"),"the outside's reader")).MeshoptDecoder,r=await Re(()=>fetch(e+"outside.bin?v="+t).then(a=>{if(!a.ok)throw new Error("outside.bin "+a.status);return a.arrayBuffer()}),"the outside's pieces");return await n.ready,$a.value=Cn(n,r)})().catch(o=>(console.warn("the outside's made pieces are not laid:",o),null))}function Nd(e,t,o){return H0().then(n=>{if(!n)return[];let r=new Ft({vertexColors:!0,name:"the outside made"});t(r);let a=["pots","gutter","pipe"].map(i=>n[o?i:i+"_far"]||n[i]).filter(Boolean),s=new Te(J3(a),r);return s.name="IQ_made_outside",s.castShadow=s.receiveShadow=!0,s.matrixAutoUpdate=!1,s.userData.houseWarp=!0,e.add(s),[s]})}var{cos:t5,sin:wi,PI:o5}=Math,n5=1.09;function Hd(){let e=Ns({lod:!0}),t=[],o=new st,n=new st,r=To(0,0,0),a=(u,l,b)=>o.set(u).lerp(n.set(l),b),s=[{vertex:0,near:0,far:0}],i=0,h=0;function d(u,l,b=1,y=0,E=0,g=0,S=0){let w=e.point(r.set(u.x+i,u.y-h,u.z),l,b);return t.push(Math.round(127*y),Math.round(127*E),g,Math.round(125*wi(S*19.3))),w}e.grid(3,24,(u,l)=>{d(To(3.71+1.91*u,n5+.007*wi(o5*l)+.0035*wi(41*u+4*l)+.003*t5(29*l+23*u),-8.178+.332*l),a(4140828,5915949,Math.min(1,l*1.55)),.62+.17*wi(31*u+6*l),2*u-1,l,-85,0)},[3,3]);let p=$a.value?.wbox;for(let[u,l]of[[Fl,0],[5.838,.043]])s.push(e.mark()),i=u-Fl,h=l,p?Y1(e,d,p):X1(e,d,a);let f=e.finish("The boxes under the windows");return f.geometry.setAttribute("floret",new Nf(new Int8Array(t),4,!0)),r5(f,s,e.mark()),f}function r5(e,t,o){let n=e.geometry,r=n.attributes.position,a=To(0,0,0),s=To(0,0,0),{near:i,far:h}=e.userData.lod,d=new Le,p=new Ut;for(let l=0;l<t.length;l++){let b=t[l],y=(t[l+1]??o).vertex;b.box=new Je;for(let E=b.vertex;E<y;E++)b.box.expandByPoint(a.fromBufferAttribute(r,E));b.box.expandByScalar(.1),b.wide=b.box.clone().expandByScalar(.15)}let f=!1,v=!1,u=null;e.onBeforeRender=(l,b,y)=>{if(n.drawRange.start||n.drawRange.count!==1/0||y.isArrayCamera||n.index!==i&&n.index!==h)return;s.setFromMatrixPosition(y.matrixWorld);let E=n.index===i?"near":"far";E==="near"&&t.every(M=>M.box.getCenter(a).applyMatrix4(e.matrixWorld).distanceToSquared(s)>36)&&(E="far",n.setIndex(h),v=!0),d.multiplyMatrices(y.projectionMatrix,y.matrixWorldInverse).multiply(e.matrixWorld),p.setFromProjectionMatrix(d);let g=0,S=t.length;u||=Vs(new Le);let w=!e.userData.seenThrough?.()&&u.from(a.copy(s).applyMatrix4(d.copy(e.matrixWorld).invert())),m=M=>!p.intersectsBox(M.box)||w&&u.self.hides(M.wide);for(;g<S&&m(t[g]);)g++;for(;S>g+1&&m(t[S-1]);)S--;if(!g&&S===t.length)return;let x=(t[g]??o)[E];n.setDrawRange(x,(t[S]??o)[E]-x),f=!0},e.onAfterRender=()=>{v&&n.setIndex(i),f&&n.setDrawRange(0,1/0),v=f=!1}}function Wd(e){let t=e.onBeforeCompile,o=e.customProgramCacheKey.bind(e);e.onBeforeCompile=n=>{t(n),n.uniforms.uGardenBrush=fn(),n.uniforms.uWoodTile=ut,n.vertexShader=`attribute vec4 floret; varying vec4 vFloret;
`+n.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vFloret=floret;`),n.fragmentShader=Ps+Dt+`varying vec4 vFloret;
`+n.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>

    diffuseColor.rgb=clamp(diffuseColor.rgb,0.,1.5);
    if(vFloret.z<-.1){
      if(vFloret.z>-.5){
        diffuseColor.rgb=woodPaint(diffuseColor.rgb,vFloret.xy,vFloret.w,0.,max(length(dFdx(vFloret.xy)),length(dFdy(vFloret.xy))));
      }else{
        vec4 wash=texture2D(uGardenBrush,vFloret.xy*vec2(2.056,1.29));
        diffuseColor.rgb*=.58+.91*wash.r+.51*wash.g+.41*wash.b;
      }
    }`)},e.customProgramCacheKey=()=>o()+"-window-box"}var Od=co.has("house");function Pd(e,t,o,n,r,a,s=!1){let i=h=>new t.Color(...h.map(d=>d/255)).convertSRGBToLinear();e.onBeforeCompile=h=>{Object.assign(h.uniforms,{uTrowelTile:Ba.tile,uTrowelOn:Ba.on,uStackTile:ut,uNoSun:Lt,uStackHour:Hr,uStackPot:La,uChimneySun:o,uChimneyLive:a,uChimneyLit:{value:i(s?[103,106,98]:Od?[152,120,92]:[169,155,128])},uChimneyShade:{value:i(s?[43,47,43]:Od?[54,41,26]:[49,54,45])},uChimneyMedian:{value:i(s?[147,151,149]:[197,177,151])},uShMatrix:n.matrix,uShMap:n.map,uShNear:n.near,uShSize:n.size,uShOn:n.on,uShLite:n.lite}),h.vertexShader=`uniform mat4 uShMatrix; varying vec4 vShCoord; varying vec3 vChimneyNormal; varying vec3 vChimneyLocal;
`+h.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
   vec3 world=(modelMatrix*vec4(position,1.)).xyz;
   vChimneyLocal=position;
   vChimneyNormal=inverseTransformDirection(normalize(normalMatrix*normal),viewMatrix);
   vShCoord=uShMatrix*vec4(world+vChimneyNormal*.055,1.);`),h.fragmentShader=`uniform vec3 uChimneySun,uChimneyLit,uChimneyShade,uChimneyMedian; uniform float uChimneyLive,uNoSun,uStackHour; varying vec3 vChimneyNormal; varying vec3 vChimneyLocal;
`+hn+(s?"":I1)+r+h.fragmentShader.replace("#include <opaque_fragment>",`
   vec3 n=normalize(vChimneyNormal);
   vec3 key=normalize(mix(vec3(.840,.242,.485),uChimneySun,uChimneyLive));
   float facing=smoothstep(-.025,.72,dot(n,key))*(1.-.72*uNoSun);
   shFaces=facing; float visibility=mix(1.,meadowShadow(),uChimneyLive);
   vec3 pigment=mix(vec3(1.),clamp(diffuseColor.rgb/uChimneyMedian,vec3(.48),vec3(1.48)),${s?".94":".22"});
   outgoingLight=mix(mix(uChimneyShade,uChimneyLit,.09),uChimneyLit,facing*visibility)*pigment*sceneShadowContrast(facing*visibility);

   outgoingLight*=mix(vec3(1.),mix(vec3(1.75,2.0,2.65)*(.90+.16*n.y),vec3(.80,.84,.98),smoothstep(0.,.08,min(uStackHour,1.-uStackHour))),smoothstep(.25,.8,dot(n.xz,vec2(-.765,-.644)))*(1.-facing*visibility)*uChimneyLive);
   ${s?"":im+`
   outgoingLight*=stackLime(vChimneyLocal,n,key,facing*visibility,1./gl_FragCoord.w);
   outgoingLight*=mix(vec3(1.),vec3(1.70,1.95,2.45),(1.-facing*visibility)*uChimneyLive*(1.-smoothstep(0.,.08,min(uStackHour,1.-uStackHour))));      // (by day: lime in the shade and not brown wood)`}
   #include <opaque_fragment>`)},e.customProgramCacheKey=()=>"laid-chimney-"+s}var Cd=`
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
`;var Fd=`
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
`;var bi=4,_i=[128,64],a5=.68,{min:ja,max:W0}=Math;function s5(){let[e,t]=_i,o=e*bi,n=new Uint8Array(o*t*2),r=977,a=()=>(r=Math.imul(r,1664525)+1013904223>>>0)/4294967296;for(let s=0;s<bi;s++){let i=new Float32Array(e*t),h=new Float32Array(e*t),d=26,p=Array.from({length:d},(f,v)=>{let u=(v+.5)/d-.5;return{order:a(),x:.5+.54*u+.05*(a()-.5),h:(1-1.5*u*u)*(.48+.47*a()),lean:.32*u+.14*(a()-.5),w:.01+.007*a(),g:a()}}).sort((f,v)=>f.order-v.order);for(let f of p)for(let v=0;v<t;v++){let u=(v+.5)/t,l=u/f.h;if(l>=1)break;let b=(f.x+f.lean*l*l)*e,y=f.w*e*(1-l**2.2)*(.7+.3*ja(1,l*4)),E=ja(1,W0(0,(.06+.84*l)*(.72+.5*f.g)*(.35+.65*f.h/.9)));for(let g=W0(0,Math.floor(b-y-1));g<=ja(e-1,Math.ceil(b+y+1));g++){let S=ja(1,W0(0,y+.5-Math.abs(g+.5-b)))*ja(1,.15+5*l),w=v*e+g;i[w]=i[w]*(1-S)+E*S,h[w]+=(1-h[w])*S}}for(let f=0;f<t;f++)for(let v=0;v<e;v++){let u=(f*o+s*e+v)*2;n[u]=Math.round(255*i[f*e+v]),n[u+1]=Math.round(255*h[f*e+v])}}return n}var O0=null;function Gd(){if(O0)return O0;let e=new Lo(s5(),_i[0]*bi,_i[1],Af,jo);return e.wrapS=e.wrapT=zs,e.magFilter=eo,e.minFilter=Dr,e.generateMipmaps=!0,e.needsUpdate=!0,e.name="sward",O0={value:e}}var P0=.37,Id=.145,qd=.56,C0=2,Ud=`
uniform sampler2D uSward;
vec2 swardBend(vec2 a){ return .36*abs(fract(a.yx*vec2(.71,.83)+vec2(.2,.7))-.5); }

vec3 sward(vec2 p,vec3 n,vec3 eye,float crest){
  vec2 dx=dFdx(p),dy=dFdy(p); float px=length(abs(dx)+abs(dy)),come=smoothstep(.005,.016,px)*(1.-smoothstep(.24,.62,px));
  if(come<.01)return vec3(1.);
  float far=max(length(eye.xz),.01); vec2 to=eye.xz/far, side=vec2(-to.y,to.x);
  float rate=max(eye.y/far+dot(n.xz,to)/max(n.y,.3),.035), reach=min(${Id.toFixed(3)}/rate,${(P0*C0).toFixed(3)});

  vec2 q=mat2(.891,.454,-.454,.891)*p, tq=mat2(.891,.454,-.454,.891)*to, sq=vec2(-tq.y,tq.x);
  float lod=max(0.,log2(length(vec2(dot(dx,side),dot(dy,side)))*${(_i[0]/qd).toFixed(1)})+.2), lit=0.,left=1.,sway=2.4*crest,over=smoothstep(.10,.32,rate),tone=.28-.24*over;
  for(int k=${C0-1};k>=0;k--){
    vec2 a=q+tq*((float(k)+.5)*${(1/C0).toFixed(4)}*reach),c=floor((a+swardBend(a))*${(1/P0).toFixed(5)});
    vec3 h=fract(sin(dot(c,vec2(12.71,31.17)))*vec3(43758.55,22578.15,19642.35));
    vec2 v=(c+.5+(h.xy-.5)*.80)*${P0.toFixed(3)}; v-=swardBend(v)+q; float up=dot(v,tq)*rate, size=.70+.55*h.z, y=up/(${Id.toFixed(3)}*size), x=(dot(v,sq)+.020*y*y*sway)/(${qd.toFixed(3)}*size);
    if(up<=0.||y>=1.||abs(x)>=.5)continue;
    vec2 s=textureLod(uSward,vec2((floor(h.x*3.99)+.5+(h.y>.5?x:-x)*.97)*${(1/bi).toFixed(4)},y),min(lod,5.)).rg*smoothstep(1.,.8,y);
    lit+=left*(s.y*.54+.80*s.x)*(1.+tone*(h.y-.5)); left*=1.-s.y; if(left<.03)break;
  }
  float v=mix((lit+left*.54)*${(1/a5).toFixed(4)},1.,.66*over);
  return mix(vec3(1.),v*mix(vec3(.93,1.,1.12),vec3(1.05,1.01,.92),smoothstep(.72,1.35,v))*(1.+crest*vec3(.40,.34,.19)),come);
}
`,Vd=`
uniform vec3 uGustDir; uniform float uWindMean; varying float vCrest;
float meadowCrest(vec2 at){
  float along=dot(at,uGustDir.xy),over=dot(at,vec2(-uGustDir.y,uGustDir.x)),run=along-uGustDir.z;
  float crest=.5+.5*sin(.400*run+1.35*sin(.19*over+.6*sin(.05*run))+.8*sin(.083*over-.021*uGustDir.z+1.7));
  return crest*crest*(1.5-.5*crest)*smoothstep(.3,1.2,uWindMean);
}
`;var ro={half:55,near:200,far:700},$d={tan:.012,max:.5},Si=e=>e.toFixed(4),jd=.85,Ka="vec2 shadeWander(vec2 p){return .30*vec2(sin(p.x*1.7+1.9*sin(p.y*.83)),sin(p.y*1.9+1.7*sin(p.x*.71+2.)));}",Kd=`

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
// The same of a wider disc, so wide of the map to either side of a place in it (the lake's shade, water.js): asked at its four corners, each of which answers for ${jd.toFixed(2)} m round it. Its

float sceneSureWide(vec3 c,vec2 at,float wide){
 vec2 o=vec2(max(0.,wide-${(jd/(2*ro.half)).toFixed(7)}));bool light=c.z<.99,shade=true;
 for(int i=0;i<4;i++){vec3 cell=sceneCell(at+o);light=light&&cell.z>0.;shade=shade&&c.z-.0038>cell.y;if(o.x==0.||!light&&!shade)break;o=i==1?vec2(o.x,-o.y):-o;}
 return light?1.:shade?0.:-1.;
}
float scenePcf(vec3 c,vec2 slope,float k){float sure=sceneSure(c,slope);return sure<0.?sceneFilter(c,slope,k):sure;}
#ifdef LOOK_SOFT




float sceneSoft(vec3 c,vec2 slope){
 float sure=sceneSure(c,slope);if(sure>=0.)return sure;
 float shK=4096./uShSize.x,texM=${Si(2*ro.half)}/uShSize.x,rFar=${Si($d.max)}/texM;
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


  float w=mix(dmin,dz/n,.25)*${Si(ro.far-ro.near)}*${Si($d.tan)}/texM;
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
`,Yt=Fn+Ps+`
uniform sampler2D uShMap, uShNear;
uniform vec2 uShSize;
uniform float uShOn;
uniform float uShLite;
varying vec4 vShCoord;
${Kd}vec3 sceneShadeTint(float lit){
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
`,i5=`
float mossHash(vec3 p) { p = fract(p * .1031); p += dot(p, p.zyx + 31.32); return fract((p.x + p.y) * p.z); }
float mossNoise(vec3 p) { vec3 i = floor(p), u = fract(p); u = u * u * (3. - 2. * u);
  return mix(mix(mix(mossHash(i), mossHash(i + vec3(1., 0., 0.)), u.x), mix(mossHash(i + vec3(0., 1., 0.)), mossHash(i + vec3(1., 1., 0.)), u.x), u.y),
    mix(mix(mossHash(i + vec3(0., 0., 1.)), mossHash(i + vec3(1., 0., 1.)), u.x), mix(mossHash(i + vec3(0., 1., 1.)), mossHash(i + 1.), u.x), u.y), u.z); }
vec4 barkMoss(vec3 p, vec3 n, float shade, float low, float foot, float grain, float cleft) {
  float patches = mossNoise(p * vec3(3.1, 1.7, 3.1)), up = smoothstep(-.10, .75, n.y); if (.55 * patches + .56 * low - .60 * up + .40 * (shade - .56) + .16 * cleft < .72) return vec4(0.);
  float lobes = mossNoise(p * vec3(12., 6., 12.) + 7.), torn = mossNoise(p * vec3(47., 30., 47.)), fine = 1. - smoothstep(.004, .014, foot);
  float bed = .55 * patches + .56 * low - .60 * up + .40 * (shade - .56) + .16 * cleft + .13 * (lobes - .5) + .12 * fine * (torn - .5) + .10 * (grain - .5);



  float nap = mossNoise(p * vec3(30., 13., 30.) + 5.), strand = mossNoise(vec3(p.x * 44., p.y * 3.6, p.z * 44.) + 9.), hold = bed + .07 * (nap - .5) + .12 * (strand - .5) - .80, w = max(.012, 2. * foot);
  float on = smoothstep(-w, 1.6 * w, hold), fringe = 1. - smoothstep(.0, .11 + w, hold + .06 * (torn - .5));
  float tone = smoothstep(.20, .80, .40 * lobes + .25 * nap + .35 * strand) * (1. - .45 * low) * (1. - .40 * cleft);
  vec3 c = mix(vec3(.040, .082, .054), vec3(.110, .172, .044), tone); c = mix(c, vec3(.214, .284, .066), fringe * (.45 + .40 * strand) * (1. - .4 * low));
  return vec4(c, on);
}

vec4 barkSod(vec3 p, float high, float grain, float foot) {
  float soft = max(.03, 5. * foot), torn = mossNoise(p * vec3(15., 5., 15.)), nap = mix(.5, mossNoise(p * vec3(52., 13., 52.)), 1. - smoothstep(.006, .016, foot));
  float edge = high + .34 * (torn - .5) + .30 * (nap - .5) + .12 * (grain - .5) - .10;
  return vec4(mix(vec3(.060, .104, .028), vec3(.128, .186, .042), smoothstep(.5 - soft, .5 + soft, .55 * nap + .45 * torn + .5 * (.8 - high))), smoothstep(.5 - 2. * soft, .5 + 2. * soft, edge));
}
`,l5=`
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
`,$n=`
#ifdef SHADE_AT_POINTS
${Fn}
uniform sampler2D uShMap, uShNear; uniform vec2 uShSize; uniform float uShOn, uShLite; varying float vShade;
${Kd}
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
`;function Bo(e,t,o,n,{wind:r=!1,turf:a=!1,glass:s=!1,roof:i=!1,bark:h=!1,soft:d=!1,stiff:p=!1,skim:f=!1,trim:v=!1,returns:u=!1,leafy:l=!1,low:b=!1,houseCentre:y=null,bank:E=null,ground:g=null,sward:S=!1,breeze:w=null}={}){S&&=!!(a&&g&&E&&w);let m=!!e.userData.glints,x=e.onBeforeCompile,M=e.customProgramCacheKey.bind(e);e.onBeforeCompile=_=>{x(_),(a||h||v)&&(_.uniforms.uGardenBrush=fn()),i&&(_.uniforms.uLimeTile=Wr.lime),i&&(_.uniforms.uWoodTile=ut),_.vertexShader=_.vertexShader.replace("#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )","#if 1"),i&&(_.uniforms.uCleanDay=Nr),Object.assign(_.uniforms,{uSceneSun:t,uSceneLive:n,uShMatrix:o.matrix,uShMap:o.map,uShNear:o.near,uShSize:o.size,uShOn:o.on,uShLite:o.lite}),v&&(_.uniforms.uHouseCentre={value:y},_.uniforms.uTimber=Gs()),a&&g&&Object.assign(_.uniforms,g.uniforms),S&&(_.uniforms.uSward=Gd(),_.uniforms.uGustDir=w.gust,_.uniforms.uWindMean=w.spd),a&&g&&E&&Object.assign(_.uniforms,{uSea:E.level,uBankTime:E.time,uBankLight:W1});let k=f&&E;k&&Object.assign(_.uniforms,{uSkimSea:E.level,uSkimTime:E.time});let z=a&&g&&!r;_.vertexShader=(S?Vd:"")+(z?`uniform vec4 uHomeFrame; uniform vec2 uHomeHalf, uTreeFoot;
`+Ka+`
`:"")+`varying vec2 vSceneGround; varying vec3 vSceneNormal; varying vec3 vSceneWorld;
`+(i?`varying vec3 vRoofLocal, vSlopeNormal;
`:"")+(r?"":`uniform mat4 uShMatrix; varying vec4 vShCoord;
`)+_.vertexShader.replace("#include <project_vertex>",`${i?"vRoofLocal=position; vSlopeNormal=inverseTransformDirection(normalize(normalMatrix*vec3(0.,1.,position.z>-3.52?.886:-.886)),viewMatrix);":""}
   vSceneWorld=(modelMatrix*vec4(transformed,1.)).xyz;
   vSceneGround=vSceneWorld.xz;${S?" vCrest=meadowCrest(vSceneGround);":""}
   vSceneNormal=inverseTransformDirection(normalize(transformedNormal),viewMatrix);
   ${r?"":`vShCoord=uShMatrix*vec4((modelMatrix*vec4(transformed,1.)).xyz+vSceneNormal*${i?".012":f?"mix(.025,.062,1.-clamp(dot(vSceneNormal,uSceneSun),0.,1.))":".025"}${p?"+uSceneSun*.9":""},1.);`}
   ${z?`{
     vec2 d=vSceneGround-uHomeFrame.xy, out_=max(abs(vec2(dot(d,uHomeFrame.zw),dot(d,vec2(-uHomeFrame.w,uHomeFrame.z))))-uHomeHalf,0.);
     vec2 w=shadeWander(vSceneGround)*smoothstep(.9,2.4,length(out_))*smoothstep(1.,3.,distance(vSceneGround,uTreeFoot));
     vShCoord+=uShMatrix*vec4(w.x,0.,w.y,0.); }`:""}
   #include <project_vertex>`),(p||f)&&(_.vertexShader=`uniform vec3 uSceneSun;
`+_.vertexShader),h&&(_.vertexShader=`varying vec3 vWoodRest;
`+_.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
#ifndef WOOD_REST
#define WOOD_REST position
#endif
 vWoodRest=WOOD_REST;`),_.fragmentShader=`varying vec3 vWoodRest;
`+i5+l5+dm+pm+hm+mm+_.fragmentShader,_.fragmentShader=_.fragmentShader.replace("#include <colorspace_fragment>",`#include <colorspace_fragment>
 gl_FragColor.a*=1.-barkShine;`),_.uniforms.uBarkTile=Gn.tile,_.uniforms.uBarkOn=Gn.on,_.uniforms.uBarkDusk=Gn.dusk,_.uniforms.uBarkDay=Gn.day,_.uniforms.uBarkHour=Gn.hour);let c=a&&g?`uniform mat4 uShMatrix;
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
`:"",L=f?`uniform mat4 uShMatrix;
  float timberShadow(){
    if(uShOn<.01||shFaces<=0.)return 1.;
    vec3 c=vShCoord.xyz/vShCoord.w;
    if(c.x<0.||c.x>1.||c.y<0.||c.y>1.||c.z<0.||c.z>1.)return 1.;
    vec3 n=vSceneNormal,g=n.x*cross(uShMatrix[1].xyz,uShMatrix[2].xyz)+n.y*cross(uShMatrix[2].xyz,uShMatrix[0].xyz)+n.z*cross(uShMatrix[0].xyz,uShMatrix[1].xyz);
    vec2 slope=abs(g.z)>1e-9?clamp(-g.xy/g.z,-.6,.6):vec2(0.);
    return scenePcf(c,slope,1.6);
  }
`:h?`uniform mat4 uShMatrix;
  float barkSoftShade(){
    vec3 c=vShCoord.xyz/vShCoord.w; if(uShOn<.01||c.x<0.||c.x>1.||c.y<0.||c.y>1.||c.z<0.||c.z>1.)return 1.;
    vec3 n=vSceneNormal,g=n.x*cross(uShMatrix[1].xyz,uShMatrix[2].xyz)+n.y*cross(uShMatrix[2].xyz,uShMatrix[0].xyz)+n.z*cross(uShMatrix[0].xyz,uShMatrix[1].xyz);
    return sceneFilter(c,abs(g.z)>1e-9?clamp(-g.xy/g.z,-.6,.6):vec2(0.),uShLite>.5?1.6:3.);
  }
`:"",T=`
   ${a&&g?`


   if(cameraPosition.y<0.&&!gl_FrontFacing&&vSceneWorld.y>.9&&distance(cameraPosition,vSceneWorld)<32.){ gl_FragColor=linearToOutputTexel(vec4(outgoingLight*.55,diffuseColor.a)); return; }`:""}
   vec3 sceneKey=normalize(mix(vec3(.840,.242,.485),uSceneSun,uSceneLive));
   ${h?`{ vec3 skin=normalize(vSceneNormal),look=normalize(vSceneWorld-cameraPosition); if(dot(skin,look)>0.)skin=-skin;
     shFaces=max(sceneFacing(vSceneNormal,sceneKey),smoothstep(-.42,.12,dot(skin,sceneKey))*max(0.,dot(look,sceneKey))); }`:""}
   ${a||h||l||m?"":`shFaces=${i?"max(sceneFacing(vSlopeNormal,sceneKey),sceneFacing(vSceneNormal,sceneKey))":"sceneFacing(vSceneNormal,sceneKey)"};`}
   ${i?"shNear=1.;":""}
   float sceneVisibility=mix(1.,${a&&g?"apronShadow(vSceneGround)":f?"timberShadow()":h||p?"meadowShadowFast()":"meadowShadow()"},uSceneLive);
   ${a?"outgoingLight=sceneMeadowPigment(outgoingLight,vSceneGround);":""}
   ${S?"outgoingLight*=sward(vSceneGround,normalize(vSceneNormal),cameraPosition-vSceneWorld,vCrest);":""}
   ${a&&g?"earthEye=cameraPosition-vSceneWorld;earthHigh=vSceneWorld.y;strawFine=smoothstep(.16,.60,length(fwidth(vSceneGround)));earthSun=mix(1.,sceneVisibility,uSceneLive);outgoingLight=gardenContact(wallFoot(groundDirt(turfDepth(groundPaint(outgoingLight,vSceneGround),vSceneGround,dot(footTraffic(vSceneGround),vec2(.69,.31)),length(fwidth(vSceneGround))),vSceneGround,length(fwidth(vSceneGround))),vSceneGround,length(fwidth(vSceneGround))),vSceneGround);":""}
   ${a&&g?"outgoingLight=campDusk(vSceneGround,sodDusk(vSceneGround,outgoingLight));":""}
   ${a&&g&&E?"outgoingLight=paintBank(outgoingLight,vSceneWorld,length(fwidth(vSceneGround)));":""}
   ${h?`{ sceneVisibility*=1.-uSceneLive*trunkShade(vSceneWorld,sceneKey); float f=sceneFacing(vSceneNormal,sceneKey)*sceneVisibility;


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

      float low_=barkLowSun(); if(low_>0.&&eve<1.&&hand>0.) sceneVisibility=mix(sceneVisibility,barkSoftShade()*(1.-uSceneLive*trunkShade(vSceneWorld,sceneKey)),low_);

      if(low_<1.&&eve<1.&&hand>0.) sceneVisibility=mix(sceneVisibility,barkSoftShade()*(1.-uSceneLive*trunkShade(vSceneWorld,sceneKey)),hand*(1.-low_));
      if(laid>0.&&eve<1.&&low_<1.){ vec3 bark=hand<1.?barkPaint(p,sceneKey,length(fwidth(p)),light)*mix(vec3(1.),vec3(.78,.96,1.60),uBarkDay*(1.-light)):vec3(0.);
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
      outgoingLight+=rim*(1.-eve)*(.30+1.2*splitBark.g)*vec3(.74,.37,.10); outgoingLight=mix(outgoingLight,barkEdge,barkShine); }`:d?"outgoingLight=mix(outgoingLight,washingLight(outgoingLight,vSceneNormal,vSceneWorld-cameraPosition,sceneKey,sceneVisibility),uSceneLive);":l?`{
      float up=sceneFacing(vSceneNormal,sceneKey);${b?" up=mix(sceneFacing(vec3(0.,1.,0.),sceneKey),up,mix(.25,1.,sceneVisibility));":""}
      vec3 sunlit=sceneSurfaceLight(up,1.)*sceneShadeTint(up);
      vec3 sunk=sceneTurfLight(sceneVisibility)*sceneTurfTint(sceneVisibility)/(sceneTurfLight(1.)*sceneTurfTint(1.));

      float against=max(0.,dot(normalize(vSceneWorld-cameraPosition),sceneKey));
      float through=against*against*against*sceneVisibility;
      outgoingLight*=mix(vec3(1.),sunlit*mix(vec3(1.),sunk,.86)*(1.+through*vec3(.46,.42,.22))${b?"*mix(vec3(1.08,.99,.93),vec3(1.),sceneVisibility)":""},uSceneLive); }`:`outgoingLight *= mix(1.,${a?"sceneTurfLight(sceneVisibility)":"sceneSurfaceLight(sceneFacing(vSceneNormal,sceneKey),sceneVisibility)"},uSceneLive);
      outgoingLight *= mix(vec3(1.),${a?"sceneTurfTint(sceneVisibility)":"sceneShadeTint(sceneFacing(vSceneNormal,sceneKey)*sceneVisibility)"},uSceneLive);
      ${a&&g?"outgoingLight*=mix(vec3(1.),vec3(1.24,.965,.78),earthLaid*(1.-earthSun));      // (V781: earth in shade goes umber; by the grass's own cool tint it was wet cement)":""}`}
   ${u?`{ vec3 en_=normalize(vSceneNormal); float along_=dot(vSceneWorld.xz-vec2(0.,-1.),vec2(.644,-.765)), end_=max(smoothstep(.6,.8,abs(dot(en_,vec3(.644,0.,-.765)))),.75*smoothstep(.5,.9,-en_.y)*smoothstep(6.30,6.44,abs(along_-1.466))); outgoingLight*=mix(vec3(1.),vec3(.45,.42,.45),end_*(1.-smoothstep(.05,.45,sceneFacing(vSceneNormal,sceneKey)*sceneVisibility))*uSceneLive); 

      vec2 run_=vec2(along_,vSceneWorld.y+.3*dot(vSceneWorld.xz,vec2(.765,.644))); float pull_=hwNoise(run_*vec2(1.7,31.))*.65+hwNoise(run_*vec2(4.3,83.))*.35;
      outgoingLight*=mix(vec3(1.),mix(vec3(.42,.32,.25),vec3(.20,.145,.11),smoothstep(.44,.56,pull_)),1.-smoothstep(.007,.036,length(fwidth(run_)))); }`:""}
   ${v?`{ vec3 tn=normalize(vSceneNormal);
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
   ${i?`{

    float hewn=1.-smoothstep(.075,.20,length(fwidth(vRoofLocal.xz)));
    float u=vRoofLocal.x, v=vRoofLocal.y*1.56;
    float facingRoof=sceneFacing(vSceneNormal,sceneKey);
    float oldLight=sceneSurfaceLight(facingRoof,sceneVisibility);
    float face=sceneFacing(vSlopeNormal,sceneKey);
    float planeLight=sceneSurfaceLight(face,sceneVisibility);


    float planarShare=mix(.99,.22,hewn)*uSceneLive;
    outgoingLight*=mix(1.,planeLight/max(oldLight,.01),planarShare);
    vec3 washed_=vec3(1.);
    ${co.has("house")?am:""}

    ${sm}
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
   ${k?"outgoingLight=waterLight(outgoingLight,vSceneWorld,normalize(vSceneNormal),sceneKey,smoothstep(-17.2,-18.6,vSceneWorld.z));":""}
  `,R=s?"vec2 q = vGlassUv;":"#include <opaque_fragment>";_.fragmentShader=(S?`#define TURF_THIN 1.
varying float vCrest;
`:"")+"uniform vec3 uSceneSun; uniform float uSceneLive; varying vec2 vSceneGround; varying vec3 vSceneNormal; varying vec3 vSceneWorld;"+(v?Us+" uniform vec3 uHouseCentre;":"")+(i?" varying vec3 vRoofLocal, vSlopeNormal; uniform float uCleanDay;"+js+hn+Cs+v1+Dt:"")+(u&&!i?hn:"")+`
`+Yt+(a&&g?dn+Fd:"")+(a&&g&&E?O1:"")+(S?Ud:"")+(k?Cd:"")+c+L+_.fragmentShader.replace(R,T+R)},e.customProgramCacheKey=()=>M()+"-scene-light-v713b-"+(i?"hw-":"")+(p?"stiff-":"")+(f?"skim-":"")+(l?"leafy-":"")+(b?"low-":"")+(m?"glints-":"")+(S?"sward-":"")+(u?"returns-":"")+[r,a,s,i,h,d,v,!!g,!!(a&&g&&E)].join("-"),e.needsUpdate=!0}function Xd(e,t=""){return/home|tree|bench|clothes/.test(e)||/^WEB_HM_(home|bench|clothes|shore)_/.test(t)||/^WEB_Illustrated(Bark|Leaf)/.test(t)||/^WEB_petal_/.test(t)}var Ei=`float sceneTurfHill(vec2 q){ return .5+.5*sin(2.3*q.x+1.7*sin(1.1*q.y+.6*q.x))*sin(2.6*q.y-1.4*sin(.9*q.x-.7*q.y)); }
`,Yd=Yt.slice(Yt.indexOf("vec3 sceneTurfTint("),Yt.indexOf("float sceneFacing("));var Zd=`


float sideDabs(vec2 p, float px) {
  vec2 at = (p - vec2(5.35, 1.95)) / vec2(1.75, 1.70); at = vec2(at.x + .30 * at.y, at.y); float heap = exp(-dot(at, at));
  float way = .5 * (hwNoise(p * .9 + vec2(0., 4.)) - .5), cloud = .62 * hwNoise(vec2(p.x * .62 + way, p.y * .95 - way)) + .38 * hwNoise(vec2(p.x * 1.7 + 9., p.y * 2.3 + way));
  return (.032 + .37 * heap) * (.35 + 1.3 * cloud) * smoothstep(.10, .45, p.y);
}
`;var c5=co.has("house"),Qd={front:4.24,rear:4.28};function Jd(e,t,o,n,r,a,s){let i=d=>new t.Color(...d.map(p=>p/255)).convertSRGBToLinear(),h={uPlasterCenter:{value:new t.Vector3(...o.center)},uPlasterLit:{value:i(o.lit_srgb)},uFrontLit:{value:i(o.front_lit_srgb||o.lit_srgb)},uPlasterShade:{value:i(o.shade_srgb)},uRearShade:{value:i(o.rear_shade_srgb)},uPlasterMedian:{value:i(o.source_median_srgb)},uWearBounds:{value:new t.Vector4(...o.weathered_corners)},uSideTextureStrength:{value:o.side_texture_strength??.22},uGablePaint:{value:e.name.startsWith("WEB_HM_home_plaster_38")?1:0},uGableMedian:{value:i([127,128,110])},uPlasterSun:n,uPlasterLive:s,uWallSun:On,uNoSun:Lt,uLanternOn:Or,uCleanDay:Nr,uLimeTile:Wr.lime,uWallTile:ut,uShMatrix:r.matrix,uShMap:r.map,uShNear:r.near,uShSize:r.size,uShOn:r.on,uShLite:r.lite,uHwOpen:Vt.rect,uHwOpenSpan:Vt.span,uHwOpenNo:Vt.no,uHwOpenKind:Vt.kind};Da.sun=n,Da.live=s,e.onBeforeCompile=d=>{Object.assign(d.uniforms,h),d.vertexShader=`uniform mat4 uShMatrix; uniform vec4 uWearBounds; varying float vQuietSide; uniform vec3 uPlasterCenter; varying vec4 vShCoord;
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


      vec4 paint=plasterPaint(map,vMapUv); float run=max(uGablePaint,step(.5,vWallAxis));
      if(run>0.) paint.rgb=mix(paint.rgb,mix(softPic(map,vMapUv,6.+2.5*uGablePaint).rgb,paint.rgb,.20),run);
      diffuseColor*=paint;
      #endif`),d.fragmentShader=`
      vec4 plasterPaint(sampler2D pigmentMap,vec2 uv){


        return texture2D(pigmentMap,uv);
      }
      uniform mat4 uShMatrix; vec4 plasterSh;
      uniform vec3 uPlasterCenter,uFrontLit,uPlasterLit,uPlasterShade,uRearShade,uPlasterMedian,uPlasterSun;
      uniform float uPlasterLive,uSideTextureStrength,uGablePaint,uWallSun; uniform vec3 uGableMedian; uniform float uNoSun,uCleanDay; varying float vQuietSide; uniform vec4 uWearBounds; varying vec3 vPlasterWorld,vPlasterNormal,vPlasterLocal; varying float vWallAxis;
`+js+Cs+hn+nm+Pr+Zd+w1+Zl+a.replaceAll("vShCoord.xyz/vShCoord.w","plasterSh.xyz/plasterSh.w")+d.fragmentShader.replace("#include <opaque_fragment>",`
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
      ${rm}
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
      ${c5?`{




        float zb=vPlasterLocal.z, fw=max(.007,fwidth(zb));
        float eaveEdge=mix(mix(${Qd.rear},${Qd.front},front),4.16,smoothstep(.055,.14,fw));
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
      #include <opaque_fragment>`)},e.customProgramCacheKey=()=>"limewash-relief"}var f5={z:.958,top:4.55},u5={z:.99,top:4.538};function ep({v:e,tri:t,grain:o}){let n=Ao[0],r=(n.x[0]+n.x[1])/2,a=9794382,s=7096885,i=(v,u,l,b,y)=>{t(v,u,l,y),t(v,l,b,y)};function h(v,u,l,b,y,E,g,S,w,m,x=!1){let M=z=>[[-1,-1],[1,-1],[1,1],[-1,1]].map(([c,L])=>{let T=c*y/2,R=L*E/2,A=v(u+T,l+R,b+z);return A.uv=x?[R+l,T+u+z,.8]:[T+u,R+l+z,.8],A}),_=M(0),k=M(g);o(z=>z.uv),i(...k,S),i(..._.slice().reverse(),w);for(let z=0;z<4;z++){let c=(z+1)%4;i(_[z],_[c],k[c],k[z],z===2?m:w)}o(null)}function d(v,u){let l=-6.91+.558*u,b=4.218,y=.683*u,E=(_,k=0)=>{let z=.043-k;return[v(l-z,b+k,_),v(l+z,b+k,_),v(l+z,b+.144,_),v(l-z,b+.144,_)]},g=E(.01),S=E(.244),w=E(.25,.005);for(let _ of[0,1,3]){let k=(_+1)%4;o(z=>[z.z+y,(_?z.y:z.x)+.59*y,.8]),i(g[_],g[k],S[k],S[_],s),i(S[_],S[k],w[k],w[_],a)}let m=.33*Math.sin(u*2.64);o(_=>{let k=_.x-r-l,z=k/.038+m;return[y+1.6*k,.37*y+.87*(_.y-b)-.016*z*z,.9]});let x=w[0],M=w[3];for(let _=1;_<=4;_++){let k=w[0].clone().lerp(w[1],_/4),z=w[3].clone().lerp(w[2],_/4);i(x,k,z,M,a),x=k,M=z}o(null)}function p(){let v=(u,l,b)=>e(r+u,l,n.hinge[1]+b);for(let u=0;u<23;u++)d(v,u);f(e,f5)}function f(v,{z:u,top:l}){let b=-5.355,y=0;for(;b<8.285;){let E=Math.min(.36+.13*(.5+.5*Math.sin(y*2.39)),8.285-b),g=l+.006*Math.sin(y*1.73),S=.004*Math.sin(y*3.1+.6);h(v,b+E/2,(g+l-.08)/2,u-.03+S,E+.001,g-l+.08,.03,[10324588,10982517,9732452][y%3],8219731,11574396),b+=E,y++}h(v,1.465,l-.041,u-.1,13.2,.16,.012,3023128,3023128,3023128)}return{porch:p,rear:()=>f((v,u,l)=>e(2.93-v,u,-7.025-l),u5)}}function tp(e){for(let t=0;t<e.count;t++){let o=e.getZ(t),n=e.getY(t),r=Math.min(5.36-.8167*o,11.108+.8167*o)-.085;n>r&&n>4.3&&e.setY(t,r)}}var Mn={y:[4.25,4.48],z:[-8.11,-7.76],x:[-4.89,7.82]},ra={v:.508,height:.056,run:.42};function op(e){let{position:t,uv:o}=e.attributes,n=e.index,r=new Set,a=new Set;for(let i=0;i<n.count;i+=3){let h=[n.getX(i),n.getX(i+1),n.getX(i+2)],d=h.every(p=>(t.getX(p)<-4.95||t.getX(p)>7.87)&&t.getY(p)>4.3&&o.getY(p)>.74&&o.getY(p)<.775);h.forEach(p=>(d?r:a).add(p))}let s=0;for(let i of r)if(!a.has(i)){let h=t.getX(i),d=t.getY(i),p=t.getZ(i),f=d+.8167*Math.abs(p+3.5125)-8.057,v=Math.min(1,Math.max(0,h<0?-4.98-h:h-7.91)/.4);o.setXY(i,p*ra.run,ra.v+ra.height*Math.min(1,Math.max(0,v>.9?.5+f*3.2:v*.5))),s++}return{count:s,shared:r.size-s}}function np(e){let{position:t,uv:o}=e.attributes,n=e.index,r=v=>{let u=t.getX(v),l=t.getY(v),b=t.getZ(v);return(u<Mn.x[0]||u>Mn.x[1])&&l>Mn.y[0]&&l<Mn.y[1]&&b>Mn.z[0]&&b<Mn.z[1]},a=v=>t.getX(v)>7.89&&t.getY(v)>.004&&t.getY(v)<.09&&t.getZ(v)>-5.85&&t.getZ(v)<-4.57,s=v=>t.getX(v)>7.88&&t.getX(v)<7.915&&t.getZ(v)>.705&&t.getZ(v)<.74&&t.getY(v)>3.9&&t.getY(v)<4.74,i=new Set,h=new Set,d=0,p=0;for(let v=0;v<n.count;v+=3){let u=[n.getX(v),n.getX(v+1),n.getX(v+2)];if(u.every(a)){for(let b=1;b<3;b++)n.setX(v+b,u[0]);d++}if(u.every(s)){for(let b=1;b<3;b++)n.setX(v+b,u[0]);p++}let l=u.every(r)?i:h;u.forEach(b=>l.add(b))}let f=0;for(let v of i)if(!h.has(v)){let u=t.getX(v),l=t.getY(v),b=t.getZ(v);o.setXY(v,(u+b)*ra.run,ra.v+ra.height*(l-Mn.y[0])/(Mn.y[1]-Mn.y[0])),f++}return{count:f,shared:i.size-f,planks:d,ribbons:p}}function rp(e,t,o,n=[],r=!1,a=!0){let s=(_,k,z)=>new e.Vector3(_,k,z),i=[],h=[],d=[],p=null;function f(_,k,z,c){let L=new e.Color(c);for(let T of[_,k,z])i.push(T.x,T.y,T.z),h.push(L.r,L.g,L.b),p?d.push(...p(T)):d.push(0,0,0)}function v(_,k,z,c){let L=k.clone().sub(_).normalize(),T=L.clone().cross(Math.abs(L.z)<.9?s(0,0,1):s(0,1,0)).normalize(),R=L.clone().cross(T),A=D=>T.clone().multiplyScalar(z*Math.cos(D*Math.PI/3)).addScaledVector(R,z*Math.sin(D*Math.PI/3));for(let D=0;D<6;D++){let B=A(D),P=A(D+1),O=_.clone().add(B),W=k.clone().add(B),C=_.clone().add(P),q=k.clone().add(P);f(O,C,W,c),f(C,q,W,c),f(k,W,q,c)}}function u(_){let k=new e.BufferGeometry;k.setAttribute("position",new e.Float32BufferAttribute(i,3)),k.setAttribute("color",new e.Float32BufferAttribute(h,3)),k.computeVertexNormals(),k.computeBoundingBox(),k.computeBoundingSphere();let z=new e.MeshBasicMaterial({vertexColors:!0,side:e.DoubleSide});k.setAttribute("mill",new e.Float32BufferAttribute(d,3)),z.customProgramCacheKey=()=>"painted-sills",z.onBeforeCompile=L=>{L.uniforms.uWoodTile=ut,L.vertexShader=`attribute vec3 mill; varying vec3 vMill;
`+L.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vMill=vec3(mill.xy,mill.z*mix(.12,1.,smoothstep(-.8,-.3,normal.y)));      // (hardly any brush on an underside: its pale coat was a smear in the deepest shade)`),L.fragmentShader=Dt+`varying vec3 vMill;
`+L.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>

        float pxMill=max(length(dFdx(vMill)),length(dFdy(vMill))); vec3 oldWood=woodPaint(diffuseColor.rgb*vec3(1.55,1.46,1.26),vMill.xy,0.,.30,pxMill);
        vec3 worn=oldWood*vec3(.70,.60,.50); float mid=max(dot(diffuseColor.rgb,vec3(.62,.60,.22)),.004); worn*=clamp(pow(max(dot(worn,vec3(.36,.52,.12)),.0005)/mid,.75)*1.12,.22,1.45);
        oldWood=mix(worn,oldWood,smoothstep(.010,.045,pxMill));
        diffuseColor.rgb=mix(diffuseColor.rgb,oldWood,vMill.z);`)},t(z),Vr(z);let c=new e.Mesh(k,z);return c.name=_,c.userData.doorHardware=!1,c.userData.houseWarp=!0,c.userData.keepPainted=!0,c.receiveShadow=!0,o.add(c),c}let l=_=>{let k=_.geometry.boundingBox;return k.max.x-k.min.x<k.max.z-k.min.z?"gable":k.min.z>-3.52?"front":"rear"},b=0;function y(_,k,z,{door:c,pair:L,wall:T,underEave:R,sunk:A=0}){let D=k/2,B=z/2,P=c?.092:.066,O=[4601385,11045210,7760717,11835493,5589042];function W(V,H,N,I,Z,oe,J,re=O){let X=Z/2,ne=Math.min(.011,X*.42),ce=[[-X,oe],[-X,J-ne],[-X+ne,J],[X-ne,J],[X,J-ne],[X,oe]],Q=++b*.381;function te(se){return ce.map(([de,he])=>{let ue=V?_(H+de,N+se,he):_(H+se,N+de,he);return ue.boardUV=[se+Q,de+he*.46+Q*.37,1],ue})}let ee=te((V?-1:1)*I/2),Y=te((V?1:-1)*I/2);p=se=>se.boardUV;for(let se=0;se<5;se++)f(ee[se],ee[se+1],Y[se],re[se]),f(Y[se],ee[se+1],Y[se+1],re[se]),se>0&&se<5&&(f(ee[0],ee[se],ee[se+1],6047541),f(Y[0],Y[se],Y[se+1],7559744));p=null}let C=[3615524,7821113,5325358,8874305,4272676],q=D+(c?.006:-.025),$=2*(q+P);for(let V of[-1,1]){let H=V*(q+P/2);W(!0,H,0,z,P,-.028,.053-A),W(!0,V*(q+.008),0,z,.016,.049,.067,C);for(let N of[B-.072,.082-B])v(_(H,N,.05),_(H,N,.058),.007,5193004)}if(R)T==="front"?(W(!1,0,B+.028,$,.056,-.026,.065),b+=2,W(!1,0,B+.064,$+.056,.022,.008,.094,C)):(b+=3,W(!1,0,B+.069,$+.104,.022,.008,.118,C));else{if(W(!1,0,B+.031,$,.062,-.026,.064),W(!1,0,B+.069,$+.044,.018,-.019,.077,C),W(!1,0,B+.095,$+.106,.034,-.025,c?.16:.108),L&&W(!0,0,0,z,.082,-.012,.063),c||L)return;W(!1,0,B+.117,$+.119,.013,.008,.116,C)}for(let V of[-B*.685,B*.67]){let H=q-.011;v(_(H,V-.042,.071),_(H,V+.042,.071),.012,5784622),v(_(H,V+.028,.071),_(H,V+.043,.071),.013,12095838)}if(T==="front"){W(!1,0,-B-.026,$,.055,-.026,.053);return}W(!1,0,-B-.063,$-.071,.072,-.032,.054,C),W(!1,0,-B-.015,$+.102,.049,-.036,.157),W(!1,0,-B-.047,$+.067,.017,.021,.135,C);for(let V of[-1,1]){let H=V*(D-.053),N=[[-.055,.04],[-.055,.13],[-.082,.13],[-.11,.084],[-.178,.061],[-.178,-.016]],I=J=>N.map(([re,X])=>_(H+J*.025,re-B,X)),Z=I(-1),oe=I(1);for(let J=1;J<Z.length;J++)f(Z[J-1],oe[J-1],Z[J],5323305),f(oe[J],oe[J-1],Z[J],6769974),J>1&&(f(Z[0],Z[J-1],Z[J],5654063),f(oe[0],oe[J-1],oe[J],8480330))}}let E={front:"front",rear:"back"};function g(_,k){let z=C1.findIndex(([c,L,T,R,A])=>{let D=_==="gable"?k.z:k.x;return(_==="gable"?(c==="east"||c==="west")&&c==="east"==k.x>1.47:c===E[_])&&D>L-.01&&D<T+.01&&k.y>R&&k.y<A});return z<0?null:$a.value?.["casing_"+z+(a?"":"_far")]??null}let S={11:[4601385,9072976,11835493],12:[6642800,9076104,10916995],13:[4864555,9072976,10783328],14:[4075558,9072976,11046498],15:[4601385,9072976,11835493],16:[4864555,8021064,11046498]};function w({pos:_,made:k,index:z}){let c=R=>{let A=s(_[R*3],_[R*3+1],_[R*3+2]);return A.boardUV=[k[R*3],k[R*3+1]*2.2,1],A},L=s(),T=s();p=R=>R.boardUV;for(let R=0;R<z.length;R+=3){let A=c(z[R]),D=c(z[R+1]),B=c(z[R+2]),P=L.subVectors(D,A).cross(T.subVectors(B,A)).normalize(),O=Math.round(k[z[R]*3+2]),[W,C,q]=S[O]??S[11],$=new e.Color(P.y<-.55?W:P.y>.55?q:C);P.y>-.55&&P.y<.55&&$.lerp(new e.Color(W),.35*Math.max(0,-P.y)/.55).lerp(new e.Color(q),.25*Math.max(0,P.y)/.55);let V=p;O===12&&(p=null),f(A,D,B,$.getHex()),p=V}p=null}function m(_,k,z){let c=k/2,L=z/2,T=c-.025-.011;for(let R of[-L*.685,L*.67])v(_(T,R-.042,.03),_(T,R+.042,.03),.012,5784622),v(_(T,R+.028,.03),_(T,R+.043,.03),.013,12095838)}let x=ep({v:s,tri:f,grain:_=>{p=_}}),M={};for(let _ of[...n].sort((k,z)=>l(k).localeCompare(l(z)))){let O=function(q,$,V,H,N){let I=V*.5,Z=[[-H,-.003],[-H,N-.005],[-H*.65,N],[H*.65,N],[H,N-.005],[H,-.003]],oe=Z.map(([X,ne])=>q?P($+X,-I,ne):P(-I,$+X,ne)),J=Z.map(([X,ne])=>q?P($+X,I,ne):P(I,$+X,ne)),re=q?[5850677,11963478,8875340,7689017,4732968]:[4732968,6900789,9466704,13609586,9598543];for(let X=0;X<5;X++)f(oe[X],oe[X+1],J[X],re[X]),f(J[X],oe[X+1],J[X+1],re[X])},k=l(_),z=M[k]??={start:i.length/3,count:0};if(!z.count&&r&&k!=="gable"){k==="front"?x.porch():x.rear();let q=Ao[k==="front"?0:1];y(($,V,H)=>s((q.x[0]+q.x[1])/2+q.side*$,(q.y[0]+q.y[1])/2+V,q.hinge[1]+q.side*H),q.x[1]-q.x[0],q.y[1]-q.y[0],{door:!0,sunk:k==="rear"?.035:0})}let c=_.geometry.boundingBox,L=c.getCenter(s()),T=c.getSize(s()),R=T.z>T.x,A=R?s(Math.sign(L.x-1.47),0,0):s(0,0,Math.sign(L.z+3.52)),D=s(0,1,0).cross(A),B=Math.max(T.x,T.z),P=(q,$,V)=>L.clone().addScaledVector(D,q).addScaledVector(A,V).setY(L.y+$);v(P(-.038,.005,.036),P(.022,.005,.036),.009,6705206),v(P(.018,.005,.036),P(.03,.028,.04),.01,11962696),O(!0,0,.94*T.y,.016*B,.026),O(!1,0,.91*B,.009*T.y,.02);for(let q of[-1,1])O(!0,q*.452*B,.94*T.y,.012*B,.022),O(!1,q*.462*T.y,.92*B,.008*T.y,.023);let W=k==="rear"&&L.y<2.4&&L.x>3,C=g(k,L);C?(W?L.x<4.666&&w(C):m(P,B,T.y),W||w(C)):W?L.x<4.666&&y((q,$,V)=>P(q-B*.5,$,V),2*B,T.y,{pair:!0}):y(P,B,T.y,{wall:k,underEave:!R&&L.y>2.4}),z.count=i.length/3-z.start}i.length&&(u("window_beads").userData.sashRanges=M)}var{sin:No,cos:pr,PI:Qo,min:aa,max:Mi,hypot:ap}=Math,F0=2*Qo,lp=100,cp=200,m5={wood:0,arris:1,end:2,iron:3,pane:4,turned:5,brass:6,dark:7,lamp:8,copper:9,sill:10},Ge=m5,I0={front:{planks:[.212,.222,.236,.216,.206],straps:[.268,1.622],ledge:.062,light:Cl.front,hand:[.962,.985],ring:!0,pale:[.59,.388,.184],deep:[.328,.178,.068]},rear:{planks:[.214,.226,.22,.232,.208],straps:[.268,1.622],ledge:.066,light:Cl.rear,hand:[.968,.985],ring:!1,pale:[.455,.228,.094],deep:[.232,.098,.038]}},fp=e=>[e.x[1]-e.x[0],e.y[1]-e.y[0]];function up(e,t){let[o,n]=fp(t),r=(d,p,f)=>[t.x[0]+d,t.y[0]+p,t.hinge[1]+t.side*f],a=[],s=e.count;e.shift=d=>{let p=r(...d);return a.push(p),p};function i(d,p){let f=e.index.length,v=r(...d);p();let u=0;for(let l=f;l<e.index.length;l+=3){let[b,y,E]=[0,1,2].map(g=>a[e.index[l+g]-s].map((S,w)=>S-v[w]));u+=b[0]*(y[1]*E[2]-y[2]*E[1])+b[1]*(y[2]*E[0]-y[0]*E[2])+b[2]*(y[0]*E[1]-y[1]*E[0])}if(u<0)for(let l=f;l<e.index.length;l+=3){let b=e.index[l+1];e.index[l+1]=e.index[l+2],e.index[l+2]=b}}function h(d,[p,f],v,u,{r:l=.005,id:b=1,kind:y=Ge.wood,edges:E=[y,y],rows:g=4,dip:S=0,ends:w=!0}={}){let m=(v[0]+v[1])/2,x=(v[1]-v[0])/2,M=(p+f)/2,_=(R,A)=>S&&A>m?S*Mi(0,1-((R-M)/(.4*(f-p)))**2)**2:0,k=(R,A,D)=>{let B=A-_(R,A);return d==="y"?[A,R,D]:[R,B,D]},z=l>0,c=z?[[[v[0]+l,u[1]],[v[1]-l,u[1]],y],[[v[1]-l,u[1]],[v[1],u[1]-l],Ge.arris],[[v[1],u[1]-l],[v[1],u[0]+l],E[1]],[[v[1],u[0]+l],[v[1]-l,u[0]],Ge.arris],[[v[1]-l,u[0]],[v[0]+l,u[0]],y],[[v[0]+l,u[0]],[v[0],u[0]+l],Ge.arris],[[v[0],u[0]+l],[v[0],u[1]-l],E[0]],[[v[0],u[1]-l],[v[0]+l,u[1]],Ge.arris]]:[[[v[0],u[1]],[v[1],u[1]],y],[[v[1],u[1]],[v[1],u[0]],E[1]],[[v[1],u[0]],[v[0],u[0]],y],[[v[0],u[0]],[v[0],u[1]],E[0]]],L=([R,A])=>[aa(v[1]-l,Mi(v[0]+l,R)),aa(u[1]-l,Mi(u[0]+l,A))],T=z?[[p,p+l,1,0],[p+l,f-l,g],[f-l,f,1,1]]:[[p,f,g]];e.id=b,i(k(M,m,(u[0]+u[1])/2),()=>{for(let[R,A,D]of c)for(let[B,P,O,W]of T)e.net(O,1,(C,q)=>{let $=[R[0]+(A[0]-R[0])*C,R[1]+(A[1]-R[1])*C],V=B+(P-B)*q;(W===0&&q===0||W===1&&q===1)&&($=L($)),e.put(k(V,...$),V-M,$[0]-m,W===void 0?D:Ge.arris)});if(w)for(let R of[p,f])e.net(1,1,(A,D)=>e.put(k(R,v[0]+l+A*2*(x-l),u[0]+l+D*(u[1]-u[0]-2*l)),A*2*x,D*(u[1]-u[0]),Ge.end));if(w){let R=e.index.length;for(let A=R-6;A<R;A+=3){let D=e.index[A+1];e.index[A+1]=e.index[A+2],e.index[A+2]=D}}})}return{W:o,H:n,at:r,solid:i,stock:h}}function sp(e,t,o){let{a:n,y:r,w:a,tall:s}=e,i=a+o;if(!s)return Array.from({length:t+1},(p,f)=>[n+i*pr(f/t*F0),r+i*No(f/t*F0)]);let h=Array.from({length:t-5},(p,f)=>[n+i*pr(f/(t-6)*Qo),r+.04+i*No(f/(t-6)*Qo)]),d=r-s-o;return[...h,h.at(-1),[n-i,d],[n-i,d],[n+i,d],[n+i,d],h[0]]}function d5(e,t,o){let n=I0[t.id],{W:r,H:a,solid:s,stock:i}=up(e,t),h=-Hl,d=0;n.planks.forEach((E,g)=>{let S=g===n.planks.length-1,w=S?r:d+E,m=.0011*No(g*2.4+1);i("y",[.004,a],[d,w],[h-m,m],{r:o?.0058:0,id:g+1,edges:[g?Ge.dark:Ge.wood,S?Ge.wood:Ge.dark],rows:4}),d=w});for(let[E,g]of n.straps.entries()){let S=(n.ledges||n.straps)[E];i("a",[.046,r-.046],[S-n.ledge,S+n.ledge],[h-.03,h+.001],{r:o?.009:0,id:8+E,rows:4});let w=[[0,.01806],[.012,.02494],[.04,.02451],[.08,.02107],[.128,.01591],[.162,.01075],[.172,.00903],[.18,.01161],[.1888,.01935],[.1984,.02451],[.2088,.02236],[.2192,.01419],[.2288,.005332],[.2336,688e-6]],m=o?w:w.filter((x,M)=>[0,1,4,6,9,11,13].includes(M));if(e.id=20+E,s([.11,g,-.002],()=>{for(let x=0;x<(o?4:1);x++)e.net(m.length-1,1,(M,_,k,z)=>{let[c,L]=m[z],T=aa(.0042,L*.45),R=.0062-.0016*c/.23,A=o?[[-L,-.002],[-L+T,R],[0,R+(c>.176?.0036:.0012)],[L-T,R],[L,-.002]][x+k]:[k?L:-L,.005];e.put([c,g+A[0],A[1]],c,A[0],Ge.iron)})}),s([0,g,0],()=>e.turned([0,g,0],[0,1,0],o?[[-.071,0],[-.065,.0105],[-.057,.007],[-.055,.0128],[-.019,.0128],[-.019,.0116],[.019,.0116],[.019,.0128],[.055,.0128],[.057,.007],[.065,.0105],[.071,0]]:[[-.066,0],[-.066,.012],[.066,.012],[.066,0]],Ge.iron,o?8:5)),o)for(let x of[.046,.118])s([x,g,.004],()=>e.turned([x,g,.004],[0,0,1],[[0,.0088],[.0048,.007],[.007,0]],Ge.iron,7));if(o)for(let x=0;x<5;x++){let M=.105+x*(r-.21)/4;s([M,S,h-.029],()=>e.turned([M,S,h-.029],[0,0,-1],[[0,.008],[.0046,0]],Ge.iron,6))}}let{light:p}=n,f=o?p.tall?30:28:14;for(let[E,g]of[[.001,1],[h-.001,-1]]){e.id=30+g;let S=o?[[0,0],[0,.0175],[.005,.0228],[.0115,.0232],[.0185,.0155],[.026,.0133],[.0315,0]]:[[0,0],[.004,.022],[.022,.02],[.0315,0]],w=0,m=S.map(([k])=>sp(p,f,k));s([p.a,p.y,E],()=>e.net(S.length-1,m[0].length-1,(k,z,c,L)=>{c||(w=L?w+ap(S[L][0]-S[L-1][0],S[L][1]-S[L-1][1]):0),e.put([...m[L][c],E+g*S[L][1]],k*(p.tall?1.05:.75),w,Ge.turned)}));let x=sp(p,f,.001),M=E+g*.003;s([p.a,p.y,E-g*.02],()=>{let k=e.put([p.a,p.y,M],0,0,Ge.pane),z=x.map(([c,L])=>e.put([c,L,M],c-p.a,L-p.y,Ge.pane));for(let c=1;c<z.length;c++)e.index.push(k,z[c-1],z[c])});let _=(k,z,c)=>i(k,z,[c-.0055,c+.0055],g>0?[M-.002,M+.0105]:[M-.0105,M+.002],{r:o?.003:0,id:40,kind:Ge.turned,rows:1,ends:!1});p.tall?(_("y",[p.y-p.tall,p.y+.04+p.w],p.a),_("a",[p.a-p.w,p.a+p.w],p.y+.012)):(_("y",[p.y-p.w,p.y+p.w],p.a),_("a",[p.a-p.w,p.a+p.w],p.y))}let[v,u]=n.hand,l=o&&R1.value;for(let[E,g]of[[.001,1],[h-.001,-1]]){e.id=50;let S=(m,x)=>s(x,()=>D1(l[m],([M,_,k])=>[v+M,u+_,E+g*k],e.put,e.index)),w=(m,x)=>1+(x<.45?(n.ring?.115:.05)*pr((n.ring?4:6)*m):0);if(l?S(n.ring?"rose4":"rose6",[v,u,E+g*.004]):s([v,u,E],()=>e.turned([v,u,E],[0,0,g],o?[[0,.046],[.0034,.046],[.0062,.041],[.008,.029],[.0145,.0212],[.0205,.0195]]:[[0,.046],[.006,.04],[.0205,.019]],Ge.iron,o?20:8,w)),o){let m=u-.118;s([v,m,E],()=>e.turned([v,m,E],[0,0,g],[[0,.026],[.0028,.025],[.004,.021],[.0044,0]],Ge.iron,18,x=>1/ap(pr(x)/.62,No(x)/1.25)*1)),s([v,m,E],()=>e.turned([v,m+.006,E+g*.0046],[0,0,g],[[0,.0058],[2e-4,0]],Ge.dark,10)),s([v,m,E],()=>e.net(1,1,(x,M)=>e.put([v+(x-.5)*(.004+.004*(1-M)),m-.013+M*.018,E+g*.0048],0,0,Ge.dark)))}if(e.id=50+lp,l)S("boss",[v,u,E+g*.033]),n.ring?S("ring",[v,u-.04,E+g*.028]):S("lever",[v-.07,u,E+g*.04]);else if(s([v,u,E+g*.019],()=>e.turned([v,u,E+g*.019],[0,0,g],o?[[0,.0165],[.006,.0165],[.0085,.0145],[.0165,.0162],[.0245,.013],[.028,0]]:[[0,.016],[.026,.012],[.028,0]],Ge.iron,o?12:6)),n.ring){let x=o?20:10,M=Array.from({length:x+1},(_,k)=>{let z=k/x*F0+Qo/2;return[v+.046*pr(z),u-.046+.006+.046*No(z),E+g*(.03-.012*(1-No(z)))]});s([v,u-.046,E+g*.03],()=>e.cord(M,_=>.0056+.0026*No(Qo*_)**4,Ge.iron,o?6:4,null,[0,0,1]))}else{let m=o?15:6,x=Array.from({length:m+1},(M,_)=>{let k=_/m,z=Mi(0,k-.8)/.2;return[v-.15*aa(k/.8,1)-.013*No(z*Qo*.9),u+.01*No(k*Qo)-.005*k-.016*(1-pr(z*Qo*.9)),E+g*(.034+.01*No(aa(1,k*2.2)*Qo/2))]});s([v-.07,u,E+g*.04],()=>e.cord(x,M=>M<.001||M>.999?4e-4:.0118-.0052*M+.0022*No(Qo*aa(1,M/.8))**2,Ge.iron,o?8:5,M=>1+.16*pr(2*M),[0,0,1]))}}let b=h-.003,y=u+.064;if(i("a",[r-.315,r-.031],[y-.0085,y+.0085],[b-.0085,b],{r:o?.0022:0,id:60+cp,kind:Ge.iron,rows:2}),e.id=61,o){s([r-.315,y,h],()=>e.turned([r-.305,y,h],[0,0,-1],[[0,.017],[.0125,.017],[.0155,.013],[.0165,0]],Ge.iron,12));let E=r-.165;s([E,y+.012,h-.008],()=>e.cord([[E,y-.024,h+.002],[E,y-.024,h-.012],[E,y-.016,h-.0185],[E,y+.032,h-.0185],[E,y+.04,h-.012],[E,y+.04,h+.002]],.0048,Ge.iron,6,null,[1,0,0]))}}function p5(e,t,o){let n=I0[t.id],{W:r,solid:a,stock:s}=up(e,t),i=-Hl,h=n.hand[1]+.064;s("a",[-.055,r+.055],[-.052,-.0015],[-.118,t.side>0?.03:.034],{r:o?.008:.004,id:70,kind:Ge.sill,rows:o?16:6,dip:o?.0085:.006}),o&&(e.id=71,s("y",[h-.038,h+.034],[r-.0275,r-.024],[i-.036,i-.004],{r:.001,id:71,kind:Ge.iron,rows:1}),s("y",[h-.02,h-.009],[r-.04,r-.026],[i-.03,i-.003],{r:.002,id:71,kind:Ge.iron,rows:1}),a([r-.038,h,i-.016],()=>e.cord([[r-.036,h-.014,i-.016],[r-.043,h-.008,i-.016],[r-.046,h+.006,i-.016]],p=>.0045-.0015*p,Ge.iron,5,null,[0,0,1])));let d=ka[t.id];e.shift=p=>p,_1(e,d,t.side,o)}function mp(e,t,o){let n=Os();t(n,e,!0);let r=n.index.length;t(n,e,!1);let a=n.geometry(),s=a.index.array,i=new we(s.slice(0,r),1),h=new we(s.slice(r),1);return a.setIndex(i),a.computeBoundingBox(),a.computeBoundingSphere(),{geometry:a,lod:{near:i,far:null,on:"near",fine:[{error:o,index:h}]}}}var h5=e=>mp(e,d5,.006),v5=e=>mp(e,p5,.006),x5=`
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
${S1}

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

`;function ip(e,t,o,n,r=null,a={}){let s=I0[e.id],[i,h]=fp(e),d=ka[e.id],p=(b,y,E,g)=>({value:new ot(b,y,E,g)}),f=new Ft({name:o?"door "+e.id+" still":e.paint}),v={uDoorAt:p(e.x[0],e.y[0],e.hinge[1],e.side),uDoorSize:{value:new Me(i,h)},uDoorLight:p(s.light.a,s.light.y,s.light.w,s.light.tall),uDoorHand:p(...s.hand,s.ring?1:0,s.ledge),uDoorStraps:{value:new Me(...s.straps)},uDoorLedges:{value:new Me(...s.ledges||s.straps)},uDoorPale:{value:new K(...s.pale)},uDoorDeep:{value:new K(...s.deep)},uDoorLamp:{value:new K(d.x,d.y,d.z)},uDoorMoves:n,uLanternOn:Or,uDoorHome:{value:new Le},uWindowSky:{value:null},uSkyShift:{value:0},uSkyNear:{value:0},...a};f.onBeforeCompile=b=>{r&&(r.updateWorldMatrix(!0,!1),v.uDoorHome.value.copy(r.matrixWorld).invert()),Object.assign(b.uniforms,v,{uWoodTile:ut}),b.vertexShader=`attribute vec3 made; attribute float own; uniform vec4 uDoorAt; uniform vec2 uDoorSize; uniform vec4 uDoorHand; uniform vec3 uDoorMoves; varying vec4 vDoor; varying vec3 vDoorP, vDoorN, vDoorEye, vDoorWorld;
vec3 drTurn(vec3 v,float a){ float s=sin(a),c=cos(a); return vec3(c*v.x-s*v.y,s*v.x+c*v.y,v.z); }
`+b.vertexShader.replace("#include <beginnormal_vertex>",`#include <beginnormal_vertex>
      float drPart=own<50.?0.:own<${lp}.?0.:own<${cp}.?1.:2.;
      float drAngle=drPart<.5?0.:drPart<1.5?uDoorMoves.y*(uDoorHand.z>.5?-.95:.50):uDoorMoves.y*.20;
      if(drPart>.5)objectNormal=drTurn(objectNormal,drAngle);`).replace("#include <begin_vertex>",`#include <begin_vertex>
      vDoorP=vec3(position.xy-uDoorAt.xy,(position.z-uDoorAt.z)*uDoorAt.w);
      if(drPart>.5){ vec2 c=uDoorAt.xy+(drPart<1.5?uDoorHand.xy:vec2(uDoorSize.x-.305,uDoorHand.y+.064)); transformed=vec3(c,0.)+drTurn(transformed-vec3(c,0.),drAngle); }
      vDoor=vec4(made,own-drPart*100.); vDoorN=objectNormal;
      vDoorWorld=(modelMatrix*vec4(transformed,1.)).xyz; vDoorEye=(cameraPosition-vDoorWorld)*mat3(modelMatrix);`),b.fragmentShader=Pr+Dt+Is+x5+b.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
      float drShine,drLit; vec3 drN=normalize(vDoorN+vec3(0.,0.,1e-5)); drN.z*=uDoorAt.w; vec3 drE=normalize(vDoorEye); drE.z*=uDoorAt.w;
      diffuseColor.rgb=doorPaint(vDoorP,vDoor,drN,drE,length(fwidth(vDoorP)),drShine,drLit);`)},f.customProgramCacheKey=()=>"the doors",t(f);let u=f.onBeforeCompile,l=f.customProgramCacheKey.bind(f);return f.onBeforeCompile=(b,y)=>{u(b,y),b.fragmentShader=b.fragmentShader.replace("#include <opaque_fragment>",`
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
      #include <opaque_fragment>`)},f.customProgramCacheKey=()=>l()+"-doors",Vr(f,.744,"(1.-smoothstep(.45,.95,uDoorMoves.x))*smoothstep(-.030,-.012,vDoorP.z)","(uDoorHome*vec4(vDoorWorld,1.))"),f}function dp(e,t,o,n,r){let a={value:new K},s=h5(t),i=v5(t);e.geometry.dispose(),e.geometry=s.geometry,e.material=ip(t,o,!1,a,n,r);let h=new Te(i.geometry,ip(t,o,!0,a,n,r));h.name="IQ_door_"+t.id;for(let[d,p]of[[e,s.lod],[h,i.lod]])Object.assign(d.userData,{lod:p,houseWarp:!0,keepPainted:!0,basic:d.material,doorMoves:a.value,doorHardware:d!==e}),d.receiveShadow=!0;return e.userData.beside=h,n.add(h),[e,h]}var g5="74a57751",pp={value:null},ki=null;function q0(e="./",t=g5){return ki||(ki=(async()=>{let{MeshoptDecoder:o}=await Re(()=>import("./meshopt_decoder.module-4EC74L3S.js"),"the shell's reader"),n=typeof WebAssembly=="object"&&o.supported?o:(await Re(()=>import("./meshopt_decoder_reference.module-4HGMMLP2.js"),"the shell's reader")).MeshoptDecoder,r=await Re(()=>fetch(e+"shell.bin?v="+t).then(a=>{if(!a.ok)throw new Error("shell.bin "+a.status);return a.arrayBuffer()}),"the house's shell");return await n.ready,pp.value=Cn(n,r),pp.value})().catch(o=>(console.warn("the house's shell stays as the world file has it:",o),null)),ki)}function zi(e,t,o=!1){let n=e?.[o&&e[t+"_lite"]?t+"_lite":t];if(!n)return null;let r=n.pos.length/3,a=new Float32Array(r*2),s=new Uint8Array(r*4).fill(255);for(let h=0;h<r;h++)a[h*2]=n.made[h*3],a[h*2+1]=n.made[h*3+1];let i=new qe;return i.setAttribute("position",new we(new Float32Array(n.pos),3)),i.setAttribute("uv",new we(a,2)),i.setAttribute("color",new we(s,4,!0)),i.setIndex(new we(n.index,1)),i.computeVertexNormals(),i.computeBoundingBox(),i.computeBoundingSphere(),i}var y5=`
      { vec2 at_=vPlasterLocal.xy; float al_=dot(at_,vec2(.83,1.17)), h_=vPlasterLocal.z;
        float edge_=.40+.045*(hwNoise(vec2(al_*1.3,3.1))-.5)+.022*(hwNoise(vec2(al_*5.7,8.3))-.5)+.008*(hwNoise(vec2(al_*23.,h_*9.))-.5);
        float coat_=1.-smoothstep(edge_-.035,edge_+.045,h_);
        outgoingLight*=mix(vec3(1.),vec3(.905,.885,.865)*(.97+.06*hwNoise(at_*vec2(3.1,3.1)+h_*2.)),coat_);
        float lift_=smoothstep(.27+.05*hwNoise(vec2(al_*2.1,1.7)),.0,h_),spot_=smoothstep(.62,.80,hwNoise(vec2(al_*31.,h_*37.))*.65+hwNoise(vec2(al_*7.,h_*9.))*.35+.25*lift_);
        outgoingLight=mix(outgoingLight,outgoingLight*vec3(.80,.71,.60),coat_*lift_*(.30+.45*spot_)); }`;function hp(e){let t=e.clone();return t.name=e.name+" plinth",t.onBeforeCompile=(o,n)=>{e.onBeforeCompile.call(e,o,n);let r=o.fragmentShader.lastIndexOf("#include <opaque_fragment>");if(r<0||!/vPlasterLocal/.test(o.fragmentShader)){console.warn("the plinth's coat has no anchor");return}o.fragmentShader=o.fragmentShader.slice(0,r)+y5+`
`+o.fragmentShader.slice(r)},t.customProgramCacheKey=()=>e.customProgramCacheKey()+"+plinth",t.userData.warped=!0,t}var w5="2cfa7caf",Ti={value:null},Li=null;function G0(e="./interior/",t=w5){return Li||(Li=(async()=>{let{MeshoptDecoder:o}=await Re(()=>import("./meshopt_decoder.module-4EC74L3S.js"),"the shore's reader"),n=typeof WebAssembly=="object"&&o.supported?o:(await Re(()=>import("./meshopt_decoder_reference.module-4HGMMLP2.js"),"the shore's reader")).MeshoptDecoder,r=await Re(()=>fetch(e+"shore.bin?v="+t).then(a=>{if(!a.ok)throw new Error("shore.bin "+a.status);return a.arrayBuffer()}),"the shore's things");return await n.ready,Ti.value=Cn(n,r),Ti.value})().catch(o=>(console.warn("the shore's things stay as they were drawn:",o),null)),Li)}var b5="32921a89",vp={value:null},_5=65535;function S5(e,t){let o=1-Math.abs(e)-Math.abs(t),n=e,r=t;o<0&&(n=(1-Math.abs(t))*Math.sign(e||1),r=(1-Math.abs(e))*Math.sign(t||1));let a=Math.hypot(n,o,r)||1;return[n/a,o/a,r/a]}function E5(e,t){let o=new DataView(t).getUint32(0,!0),n=JSON.parse(new TextDecoder().decode(new Uint8Array(t,4,o))),r=([s,i])=>new Uint8Array(t,4+o+s,i),a={};for(let[s,i]of Object.entries(n)){let h=new Uint8Array(i.count*8),d=new Uint8Array(i.count*4),p=new Uint8Array(i.tris*6);e.decodeVertexBuffer(h,i.count,8,r(i.at[0])),e.decodeVertexBuffer(d,i.count,4,r(i.at[1])),e.decodeIndexBuffer(p,i.tris*3,2,r(i.at[2]));let f=new Uint16Array(h.buffer),v=new Float32Array(i.count*3),u=new Float32Array(i.count*3),l=new Float32Array(i.count),b=new Float32Array(i.count);for(let g=0;g<i.count;g++){for(let S=0;S<3;S++)v[g*3+S]=i.box[S][0]+f[g*4+S]/_5*i.box[S][1];u.set(S5(d[g*4]/127.5-1,d[g*4+1]/127.5-1),g*3),l[g]=d[g*4+2]/255,b[g]=d[g*4+3]/255}let[,y,E]=s.match(/^([a-z]+)\d+([dp])$/);(a[y]??={d:[],p:[]})[E].push({name:s,pos:v,nrm:u,edge:l,crack:b,index:new Uint16Array(p.buffer),tris:i.tris})}for(let s of Object.values(a))for(let i of["d","p"])s[i].sort((h,d)=>h.name<d.name?-1:1);return a}var Ai=null;function Ri(e=!1,t="./",o=b5){return Ai||(Ai=(async()=>{let{MeshoptDecoder:n}=await Re(()=>import("./meshopt_decoder.module-4EC74L3S.js"),"the stones' reader"),r=typeof WebAssembly=="object"&&n.supported?n:(await Re(()=>import("./meshopt_decoder_reference.module-4HGMMLP2.js"),"the stones' reader")).MeshoptDecoder,a=await Re(()=>fetch(t+`shore-rocks-${e?"phone":"desk"}.bin?v=`+o).then(s=>{if(!s.ok)throw new Error("shore-rocks "+s.status);return s.arrayBuffer()}),"the lake's stones");return await r.ready,vp.value=E5(r,a),vp.value})().catch(n=>(console.warn("the lake's stones are carved here instead:",n),null)),Ai)}var{sin:Ya,cos:M5,PI:xp}=Math,k5={low:{top:.135,half:.918,from:8.1,pitch:.19666},high:{top:.25,half:.757,from:7.67,pitch:.18},x:1.466,thick:.045,gap:.007,set:.028,ground:-.85};function z5(e,t,o){let r=[[e-.003,0]];if(o>0)for(let a=0;a<=4;a++){let s=a/4*xp/2;r.push([o-o*Ya(s),o-o*M5(s)])}else r.push([.003,0],[0,.003]);return r.push([0,t-.004],[.004,t],[e-.003,t],[e,t-.003],[e,.003]),r}function L5(e,t,o,n,r,a,s,i,h,d=6){let p=z5(r,s,i),f=p.length,v=[];for(let u=0;u<=d;u++){let l=u/d,b=t+(o-t)*l,y=.0024*Ya(xp*l)+9e-4*Ya(h*3.1)+.0011*(l-.5)*Ya(h*5.3);v.push(p.map(([E,g])=>[b,a-g-y*(1-E/r*.4)-.0012*(E/r)*Ya(h*7.7),-(n-E)]))}for(let u=0;u<d;u++)for(let l=0;l<f;l++){let b=v[u][l],y=v[u][(l+1)%f],E=v[u+1][(l+1)%f],g=v[u+1][l];e.push(b,y,E,b,E,g)}for(let[u,l]of[[v[0],!0],[v[d],!1]])for(let b=1;b<f-1;b++)e.push(...l?[u[0],u[b+1],u[b]]:[u[0],u[b],u[b+1]])}function Xa(e,[t,o,n],[r,a,s]){let i=[t,r],h=[o,a],d=[n,s],p=(v,u,l)=>[i[v],h[u],d[l]],f=[[[0,0,0],[0,1,0],[1,1,0],[1,0,0]],[[0,0,1],[1,0,1],[1,1,1],[0,1,1]],[[0,0,0],[0,0,1],[0,1,1],[0,1,0]],[[1,0,0],[1,1,0],[1,1,1],[1,0,1]],[[0,1,0],[0,1,1],[1,1,1],[1,1,0]],[[0,0,0],[1,0,0],[1,0,1],[0,0,1]]];for(let v of f){let u=v.map(([l,b,y])=>p(l,b,y));e.push(u[0],u[1],u[2],u[0],u[2],u[3])}}function T5(e,t){let o=[0,1,2].map(n=>e.slice(t).reduce((r,a)=>r+a[n],0)/(e.length-t));for(let n=t;n<e.length;n+=3){let[r,a,s]=[e[n],e[n+1],e[n+2]],i=r.map((p,f)=>a[f]-p),h=r.map((p,f)=>s[f]-p);[i[1]*h[2]-i[2]*h[1],i[2]*h[0]-i[0]*h[2],i[0]*h[1]-i[1]*h[0]].reduce((p,f,v)=>p+f*(r[v]+a[v]+s[v]-3*o[v]),0)<0&&(e[n+1]=s,e[n+2]=a)}}function gp(){let e=[],t=k5,o=n=>{let r=e.length;n(),T5(e,r)};for(let[n,r]of[["low",t.ground],["high",t.low.top]]){let a=t[n],s=t.x-a.half,i=t.x+a.half,h=a.from+3*a.pitch;for(let u=0;u<3;u++){let l=a.from+u*a.pitch+(u?t.gap/2:0),b=a.from+(u+1)*a.pitch-(u<2?t.gap/2:0);o(()=>L5(e,s,i,b,b-l,a.top,t.thick,u===2?.017:0,u+(n==="high"?4:0)))}let d=-(h-t.set),p=a.top-t.thick,f=-7.62,v=-t.low.from;o(()=>Xa(e,[s+.012,r,d],[i-.012,p,d+.022]));for(let u of[s+.006,i-.046])n==="low"?o(()=>Xa(e,[u,r,d],[u+.04,p,f])):(o(()=>Xa(e,[u,t.ground,v+.002],[u+.04,p,f])),o(()=>Xa(e,[u,r,d],[u+.04,p,v+.002])));if(n==="low")for(let[u,l]of[[s+.006,t.x-t.high.half+.006],[t.x+t.high.half-.006,i-.006]])o(()=>Xa(e,[u,p,v+.002],[l,a.top-.002,f]))}return e}function Za(e){let t=Object.entries(e.attributes),o=e.attributes.position?.count||0;if(e.index||o<6||e.groups.length||Object.keys(e.morphAttributes).length||t.some(([,d])=>d.isInterleavedBufferAttribute||d.isInstancedBufferAttribute||d.isGLBufferAttribute||!d.array||d.count!==o))return e;let n=t.map(([,d])=>({bytes:new Uint8Array(d.array.buffer,d.array.byteOffset,d.array.byteLength),size:d.itemSize*d.array.BYTES_PER_ELEMENT})),r=new Int32Array(2**Math.ceil(Math.log2(o*2))).fill(-1),a=r.length-1,s=new(o>65535?Uint32Array:Uint16Array)(o),i=[],h=(d,p)=>{for(let{bytes:f,size:v}of n)for(let u=0,l=d*v,b=p*v;u<v;u++)if(f[l+u]!==f[b+u])return!1;return!0};for(let d=0;d<o;d++){let p=2166136261;for(let{bytes:v,size:u}of n)for(let l=d*u,b=l+u;l<b;l++)p=Math.imul(p^v[l],16777619);let f=(p^p>>>15)&a;for(;r[f]>=0&&!h(d,i[r[f]]);)f=f+1&a;r[f]<0&&(r[f]=i.length,i.push(d)),s[d]=r[f]}if(i.length>o*.9)return e;for(let[d,p]of t){let f=new p.array.constructor(i.length*p.itemSize);i.forEach((v,u)=>f.set(p.array.subarray(v*p.itemSize,(v+1)*p.itemSize),u*p.itemSize)),e.setAttribute(d,new we(f,p.itemSize,p.normalized))}return e.setIndex(new we(s,1)),e}function Di(e,t){let o=new qe;for(let[n,r]of Object.entries(e.attributes)){let a=r.itemSize,s=new r.array.constructor(t.length*3*a);t.forEach((i,h)=>s.set(r.array.subarray(i*a,(i+3)*a),h*3*a)),o.setAttribute(n,new we(s,a,r.normalized))}return o}function U0(e,t,o,n){let r=new Te(t,o);r.name=n,r.castShadow=e.castShadow,r.receiveShadow=e.receiveShadow,r.userData={...e.userData},r.position.copy(e.position),r.quaternion.copy(e.quaternion),r.scale.copy(e.scale),e.parent.add(r)}function yp({planks:e,house:t,slab:o,light:n,rear:r}){e.updateWorldMatrix(!0,!1);let a=t.matrixWorld.clone().invert().multiply(e.matrixWorld),s=new K;i(),r&&(d(),h()),Za(e.geometry);function i(){let p=e.geometry.index?e.geometry.toNonIndexed():e.geometry.clone(),f=p.attributes.position,v=[],u=-1e9,l=1e9;for(let g=0;g<f.count;g+=3){if([0,1,2].every(m=>(s.fromBufferAttribute(f,g+m).applyMatrix4(a),Xl.old(s.x,s.y,s.z))))continue;let S=0,w=0;for(let m=0;m<3;m++)s.fromBufferAttribute(f,g+m).applyMatrix4(a),S+=s.x/3,w+=s.z/3;if(!(S>1.3&&S<3.16&&w>.62&&w<1.56)){v.push(g);continue}for(let m=0;m<3;m++)s.fromBufferAttribute(f,g+m).applyMatrix4(e.matrixWorld),u=Math.max(u,s.y),l=Math.min(l,s.y)}if(u<=-1e8)return;e.geometry.dispose(),e.geometry=Di(p,v),l-=.23;let b=u-l,y=zd(o.w,b,o.d);y.applyMatrix4(new Le().makeBasis(o.x,new K(0,1,0),o.z).setPosition(o.at.x,l+b/2,o.at.z)),y.applyMatrix4(e.matrixWorld.clone().invert());let E=e.material.clone();n(E),Ld(E),U0(e,y,E,"IQ_door_step_stone")}function h(){let p=e.geometry.index?e.geometry.toNonIndexed():e.geometry,f=p.attributes.position,v=[],u=-1;for(let E=0;E<f.count;E+=3){let g=0,S=0,w=0;for(let m=0;m<3;m++)s.fromBufferAttribute(f,E+m).applyMatrix4(a),g+=s.x/3,S+=s.y/3,w+=s.z/3;if(g>.45&&g<2.5&&w<-7.62&&w>-8.8&&S<.3&&S>-.95){u<0&&(u=E);continue}v.push(E)}if(u<0)return;let l=gp(),b=new qe,y=a.clone().invert();for(let[E,g]of Object.entries(p.attributes)){if(E==="normal")continue;let S=g.itemSize,w=new Float32Array(l.length*S);l.forEach((m,x)=>{if(E==="position")s.set(...m).applyMatrix4(y),w.set([s.x,s.y,s.z],x*3);else for(let M=0;M<S;M++)w[x*S+M]=g.getComponent(u,M)}),b.setAttribute(E,new we(w,S))}b.computeVertexNormals(),e.geometry.dispose(),e.geometry=Di(p,v),U0(e,b,e.material,"IQ_back_steps")}function d(){let p=e.geometry.index?e.geometry.toNonIndexed():e.geometry,f=p.attributes.position,v=[],u=[];for(let E=0;E<f.count;E+=3){let g=0,S=0,w=0,m=1e9;for(let M=0;M<3;M++)s.fromBufferAttribute(f,E+M).applyMatrix4(a),g+=s.x/3,S+=s.y/3,w+=s.z/3,m=Math.min(m,s.y);(g>r.x[0]-.08&&g<r.x[1]+.08&&w>r.hinge[1]-.105&&w<r.hinge[1]+.035&&m>r.y[0]-.025&&S>r.y[0]+.01?u:v).push(E)}if(!u.length)return;let l=Di(p,v),b=Di(p,u);for(let E of[l,b])E.computeBoundingSphere(),E.computeBoundingBox();p!==e.geometry&&p.dispose(),e.geometry.dispose(),e.geometry=l;let y=e.material.clone();y.onBeforeCompile=e.material.onBeforeCompile,y.customProgramCacheKey=e.material.customProgramCacheKey,y.color.multiply(new st(...r.tint)),y.name=e.material.name+"_frame",U0(e,b,y,"IQ_rear_door_frame"),Za(b)}}function wp(e,t){let o=e.index,n=e.attributes.position;if(!o)return 0;let r=new Map,a=[],s=new Int32Array(n.count);for(let S=0;S<n.count;S++){let w=[n.getX(S),n.getY(S),n.getZ(S)],m=w.map(x=>Math.round(x*1e4)).join();r.has(m)||(r.set(m,a.length),a.push(w)),s[S]=r.get(m)}let i=a.length,h=(S,w)=>S<w?S*i+w:w*i+S,d=new Map;for(let S=0;S<o.count;S+=3)for(let w=0;w<3;w++){let m=s[o.getX(S+w)],x=s[o.getX(S+(w+1)%3)];m!==x&&d.set(h(m,x),(d.get(h(m,x))||0)+1)}let p=[...d].filter(([,S])=>S===1).map(([S])=>[Math.floor(S/i),S%i]),f=[...new Set(p.flat())],v=new Map;for(let[S,w]of p){let m=a[S],x=a[w].map((k,z)=>k-m[z]),M=Math.hypot(...x);if(M<2*.004)continue;let _=[];for(let k of f){let z=[a[k][0]-m[0],a[k][1]-m[1],a[k][2]-m[2]],c=(z[0]*x[0]+z[1]*x[1]+z[2]*x[2])/M/M;c*M<.004||(1-c)*M<.004||Math.hypot(z[0]-c*x[0],z[1]-c*x[1],z[2]-c*x[2])<.001&&_.push(k)}_.length&&v.set(h(S,w),_)}if(!v.size)return 0;let u=[],l=[...s],b=[],y=S=>a[l[S]],E=S=>{for(let w=0;w<3;w++){let m=S[w],x=S[(w+1)%3],M=S[(w+2)%3],_=y(m),k=y(x),z=v.get(h(l[m],l[x]))||v.get(S.cut?.[w]);if(!z)continue;let c=k.map((C,q)=>C-_[q]),L=c[0]**2+c[1]**2+c[2]**2,T=C=>((a[C][0]-_[0])*c[0]+(a[C][1]-_[1])*c[1]+(a[C][2]-_[2])*c[2])/L,R=z.map(C=>[T(C),C]).filter(([C])=>C>1e-4&&C<1-1e-4).sort((C,q)=>C[0]-q[0]);if(!R.length)continue;let[A,D]=R[R.length>>1],B=n.count+u.length,P=S.cut?.[w]??h(l[m],l[x]);u.push([m,x,A]),l.push(D);let O=[m,B,M],W=[B,x,M];O.cut=[P,void 0,S.cut?.[(w+2)%3]],W.cut=[P,S.cut?.[(w+1)%3],void 0],E(O),E(W);return}b.push(S[0],S[1],S[2])};for(let S=0;S<o.count;S+=3)E([o.getX(S),o.getX(S+1),o.getX(S+2)]);let g=n.count+u.length;for(let[S,w]of Object.entries(e.attributes)){let m=w.itemSize,x=new t(new w.array.constructor(g*m),m,w.normalized);for(let M=0;M<n.count;M++)for(let _=0;_<m;_++)x.setComponent(M,_,w.getComponent(M,_));u.forEach(([M,_,k],z)=>{let c=n.count+z;for(let L=0;L<m;L++)x.setComponent(c,L,S==="position"?a[l[c]][L]:x.getComponent(M,L)*(1-k)+x.getComponent(_,L)*k)}),e.setAttribute(S,x)}return e.setIndex(new t(new(g>65535?Uint32Array:Uint16Array)(b),1)),u.length}function bp(e){let t=e.index,o=e.attributes.position;if(!t)return 0;let n=new Map,r=Int32Array.from({length:o.count},(p,f)=>f),a=p=>{for(;r[p]!==p;)p=r[p]=r[r[p]];return p};for(let p=0;p<o.count;p++){let f=[o.getX(p),o.getY(p),o.getZ(p)].map(v=>Math.round(v*1e3)).join();n.has(f)?r[a(p)]=a(n.get(f)):n.set(f,p)}for(let p=0;p<t.count;p+=3){let f=a(t.getX(p));r[a(t.getX(p+1))]=f,r[a(t.getX(p+2))]=f}let s=new Map;for(let p=0;p<t.count;p+=3){let f=a(t.getX(p)),v=s.get(f)||s.set(f,{n:0,lo:[1e9,1e9,1e9],hi:[-1e9,-1e9,-1e9]}).get(f);v.n++;for(let u=0;u<3;u++){let l=t.getX(p+u);[o.getX(l),o.getY(l),o.getZ(l)].forEach((b,y)=>{v.lo[y]=Math.min(v.lo[y],b),v.hi[y]=Math.max(v.hi[y],b)})}}let i=p=>{let f=s.get(p),[v,u,l]=f.hi.map((b,y)=>b-f.lo[y]);return f.n<=24&&v<.4&&l<.4&&v>.1&&l>.1&&u>4},h=[];for(let p=0;p<t.count;p+=3)i(a(t.getX(p)))||h.push(t.getX(p),t.getX(p+1),t.getX(p+2));let d=(t.count-h.length)/3;return d&&e.setIndex(new t.constructor(new t.array.constructor(h),1)),d}var _p={waterLevel:.02,polygon:[[-7.987894694399442,-22.549935341269553],[-7.9771248615490435,-22.70002537855673],[-7.956132778892359,-22.841797932956577],[-7.9154523742137695,-22.997999377431473],[-7.867172068752532,-23.131831141397704],[-7.828849046631001,-23.2164294842829],[-7.75160247476648,-23.35458339250706],[-7.641948295944461,-23.51343848504676],[-7.514208167223112,-23.64982440836896],[-7.336780399498208,-23.79168626844341],[-7.107035874805265,-23.949429633356683],[-7.078409245022858,-23.94180337429376],[-6.99611732992006,-23.680307416175722],[-6.972159842021256,-23.593489317509714],[-6.940715121485183,-23.44358450252468],[-6.92589407647665,-23.26455149443727],[-6.929736836264584,-23.168526754231056],[-6.942886506066648,-23.032273676371776],[-6.973367385879903,-22.868357359752338],[-7.001719549127445,-22.77114103295838],[-7.043137963754038,-22.65590984496234],[-7.0871245666938485,-22.557976906402487],[-7.173073877334716,-22.406881644748765],[-7.240863331073182,-22.306325083134613],[-7.3325329328049635,-22.195155241179748],[-7.388805444456387,-22.138347527698798],[-7.519572131189774,-22.02806122001669],[-7.8229065805350695,-21.796120778863962],[-7.845394800355291,-21.80435338801289],[-7.94134316677993,-22.177827766216243],[-7.9742718719461765,-22.335138472207138],[-7.987497899897865,-22.462030493944205]],center:[-7.456798273348511,-22.890403912711033]};var V0={center:[-1.7501424551010132,3.8930039405822754,-4.386573791503906],lit_srgb:[231,212,193],shade_srgb:[65,69,61],source_median_srgb:[241,236,227],changed_foot_faces:[0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31,32,33,34,35,36,37,38,39,40,41,42,43,44,45,46,47,48,49,50,51,52,53,54,55,56,57,58,59,60,61,62,63,64,65,66,67,68,69,70,71,72,73,74,75,76,77,78,79,80,81,82,83,84,85,86,87,88,89,90,91,92,93,94,95,96,97,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,114,115,116,117,118,119,120,121,122,123,124,125,126,127,128,129,130,131,132,133,134,135,136,137,138,139,140,141,142,143,144,145,146,147,148,149,150,151,152,153,154,155,156,157,158,159,160,161,162,163,164,165,166,167,168,169,2908,2909,2910,2911,2912,2913,2914,2915,2916,2917,2918,2919,2920,2921,2922,2923,2924,2925,2926,2927,2928,2929,2930,2931,2932,2933,2934,2935,2936,2937,2938,2939,2940,4063,4067,4068,4072,4073,4077,4223,4224,4225,4226,4227,4229,4230,4231,4234,4235,4236,4414,4415,19439,19440,19441],weathered_corners:[-4.984452296074341,-.7439188854702072,7.915547703925659,7.7821],texture_source:"reference/textures/facade/whole-house-oil-v171.png",rear_shade_srgb:[124,119,103],front_lit_srgb:[222,190,165],side_texture_strength:.22};var Bi={materials:{WEB_HM_home_window_4:{reflection:.94,blur:1},WEB_HM_home_window_18:{reflection:1.02,blur:.92},WEB_HM_home_window_19:{reflection:.52,blur:1.25,interior:0},WEB_HM_home_window_20:{reflection:1.05,blur:.8,interior:0,frontDaylight:1,frontGlazing:1,sideCurtains:0},WEB_HM_home_window_21:{reflection:1.05,blur:.8,interior:0,frontDaylight:1,frontGlazing:1,sideCurtains:0},WEB_HM_home_window_22:{reflection:1.05,blur:.8,interior:0,roomVariation:.045,blindOpening:0,frontDaylight:1,frontGlazing:1,sideCurtains:0},WEB_HM_home_window_23:{reflection:1.05,blur:.8,interior:0,roomVariation:.045,blindOpening:0,frontDaylight:1,frontGlazing:1,sideCurtains:0},WEB_HM_home_window_24:{reflection:1.05,blur:1,frontGlazing:1,frontDaylight:0,interior:0,blindOpening:0,sideCurtains:0,roomVariation:0,lift:.6},WEB_HM_home_window_25:{reflection:.84,blur:1.45},WEB_HM_home_window_32:{reflection:1.05,blur:.8,interior:0,roomVariation:.045,blindOpening:0,frontDaylight:1,frontGlazing:1,sideCurtains:0},WEB_HM_home_window_33:{reflection:1.05,blur:.8,interior:0,roomVariation:.045,blindOpening:0,frontDaylight:1,frontGlazing:1,sideCurtains:0},WEB_HM_home_window_34:{reflection:1.05,blur:.8,interior:0,roomVariation:.045,blindOpening:0,frontDaylight:1,frontGlazing:1,sideCurtains:0},WEB_HM_home_window_35:{reflection:1.05,blur:.8,interior:.94,roomVariation:-.025,blindOpening:0,frontDaylight:1,frontGlazing:1,sideCurtains:1},WEB_HM_home_window_36:{reflection:1.05,blur:.8,interior:.94,roomVariation:.045,blindOpening:0,frontDaylight:1,frontGlazing:1,sideCurtains:1}},views:{original:{label:"Front upper left \u2014 closed curtains",eye:[1.3976149559020996,5.089506149291992,2.7602779865264893],target:[-.7384145855903625,5.089506149291992,.9640572667121887],fov:50},gathered:{label:"Front upper middle \u2014 closed curtains",eye:[4.105578891932964,5.188506126403809,-.45997825264930725],target:[1.969549410045147,5.188506126403809,-2.256199389696121],fov:50},closed:{label:"Front upper right \u2014 closed curtains",eye:[6.437035083770752,5.152506351470947,-3.2324986457824707],target:[4.3010053634643555,5.152506351470947,-5.028719902038574],fov:50},cafe:{label:"Front lower left \u2014 parted curtains",eye:[1.4343006610870361,3.1015024185180664,2.7166526317596436],target:[-.7017291188240051,3.1015024185180664,.9204317927360535],fov:50},swept:{label:"Front lower right \u2014 parted curtains",eye:[6.428346157073975,3.058502435684204,-3.2221665382385254],target:[4.292316436767578,3.058502435684204,-5.018387317657471],fov:50},roller:{label:"Rear upper left \u2014 roller",eye:[-8.710698127746582,5.148006439208984,-7.430671691894531],target:[-6.3545379638671875,5.148006439208984,-5.449339389801025],fov:50},roman:{label:"Rear upper right \u2014 roman",eye:[-5.94320011138916,5.148006439208984,-10.721724510192871],target:[-3.587040424346924,5.148006439208984,-8.740392684936523],fov:50},privacy:{label:"Small side window \u2014 privacy",eye:[-5.303554058074951,5.439507007598877,3.4764301776885986],target:[-4.0807085037231445,5.439507007598877,2.022246837615967],fov:50},attic:{label:"Attic window \u2014 centered",eye:[4.003900057220459,7.463011093139649,-11.229307524108886],target:[2.372250324630737,7.463011093139649,-9.288982740783691],fov:50}}};var hr={points:[[-5.089419841766357,-7.194624722003937],[-5.43648081715508,-7.290950428933904],[-5.748990816535627,-7.428363466648519],[-6.038466831910721,-7.593168058219567],[-6.316425855283091,-7.771668426718831],[-6.558851281868285,-8.02407998877454],[-6.7608025342595734,-8.366365001993307],[-6.978364302466784,-8.68938999367238],[-7.22227557895765,-8.97978026500778]],width:.48,door_shift_local_x:-.7634999960743412,moved_vertices:1336};var ie={about:"The Blender names the viewer depends on, by the role each plays. main.js reads them as M.* and carries no name of its own; tests/world-manifest.test.mjs checks every entry against web/island_world.glb, so a rename in Blender fails a test instead of the look.",nodes:{island:"WEB_island",meadow:"WEB_meadow",meadowTable:"WEB_meadow_table",house:"WEB_HM_home",tree:"WEB_HM_tree_og",water:"WEB_water"},materials:{housePaintRetint:"WEB_HM_home_paint_8",houseRearDoor:"WEB_HM_home_paint_9",houseRoofBoards:"WEB_HM_home_paint_0",houseRoofEdgeTrim:"WEB_HM_home_paint_39",houseEavesFront:"WEB_HM_home_paint_26",houseSillFlowers:"WEB_HM_home_garden_37",doorStep:"WEB_HM_home_garden_27",chimneyFlue:"WEB_HM_home_paint_17",pier:"WEB_HM_shore_paint_1",boat:"WEB_HM_shore_paint_0",rope:"WEB_HM_shore_paint_2",ground:"WEB_island_mat",roofPaint1:"WEB_HM_home_paint_1",roofPaint2:"WEB_HM_home_paint_2"},pictures:{oak:"aged-oak",timber:"oil_EaveTimber"},prefixes:{housePart:"WEB_HM_home_",houseWindow:"WEB_HM_home_window_",housePlaster:"WEB_HM_home_plaster_",houseGarden:"WEB_HM_home_garden_",houseFlashing:"WEB_HM_home_flashing_",houseChimney:"WEB_HM_home_chimney_"},substrings:{house:"home",bench:"HM_bench",clothes:"clothes",bark:"IllustratedBark",leaf:"IllustratedLeaf",oil:"_Oil",petal:"petal"},optional:{about:"roles a world file may lack, the viewer handling both: the shipped crown's leaf cards leave the core with blender/scripts/remove_old_crown.py (V288; the grown tree's atlas is then web/tree-leaf-atlas.*)",substrings:["leaf"]}};var Ni=new URLSearchParams(location.search).has("embed")&&window.parent!==window,Sp=[],Ep=e=>{Sp.push(e)},Mp=!1,kp=()=>{Mp=!0},Mt=e=>{for(let t of Sp)t(e);Ni&&!Mp&&window.parent.postMessage({isola:"v1",...e},location.origin)},H5={opening:!1};function zp(e,t,o){return new Promise(n=>{let r=null,a=!1,s=()=>{clearTimeout(i),removeEventListener("message",h),n(r)},i=setTimeout(()=>{a||s()},2500);function h(d){d.origin!==location.origin||!d.data||(d.data.isola==="ack"?(a=!0,H5.opening=!!d.data.opening):d.data.isola==="go"&&(d.data.world instanceof Blob&&(r=d.data.world),s()))}addEventListener("message",h),Mt({type:"hello",glb:e,build:t,bytes:o})})}var j0="isola-back",W5=10*6e4,Lp=()=>{try{return globalThis.sessionStorage}catch{return null}},$0=e=>Math.round(e*1e4)/1e4,Hi=(e,t)=>Array.isArray(e)&&e.length===t&&e.every(Number.isFinite);function Tp(e,t=Lp(),o=Date.now()){if(!Hi(e?.eye,3)||!Hi([e.yaw,e.pitch],2))return!1;try{return t.setItem(j0,JSON.stringify({...e,eye:e.eye.map($0),yaw:$0(e.yaw),pitch:$0(e.pitch),t:o})),!0}catch{return!1}}function Ap(e=Lp(),t=Date.now()){let o=null;try{o=JSON.parse(e.getItem(j0)),e.removeItem(j0)}catch{return null}return o&&Hi(o.eye,3)&&Hi([o.yaw,o.pitch],2)&&t-o.t>=0&&t-o.t<W5?{eye:o.eye,yaw:o.yaw,pitch:o.pitch,hour:Number.isFinite(o.hour)?o.hour:0,inside:!!o.inside,bench:!!o.bench}:null}function Rp({camera:e,fly:t,free:o}){let n=null;return{step(){if(!o())return;let r=e.position;n||={eye:[0,0,0]},n.eye[0]=r.x,n.eye[1]=r.y,n.eye[2]=r.z,n.yaw=t.yaw,n.pitch=t.pitch,n.inside=!!globalThis.HOUSE_WALK?.within},get last(){return n}}}async function Dp(e,{lookat:t,house:o,hours:n,stall:r=60,second:a=1e3}){let s=!1,i,h,d=async()=>{if(e.inside&&(await o.load(),s||o.state!=="ready"))return!1;let[f,v,u]=e.eye,l=Math.cos(e.pitch);if(t(f,v,u,f-Math.sin(e.yaw)*l,v+Math.sin(e.pitch),u-Math.cos(e.yaw)*l),e.hour){let b=await n();if(s)return!0;b?.set(e.hour)}return!0},p=new Promise(f=>{i=Ys(r,()=>f(!1),a);let v=-1;h=setInterval(()=>{o.progress!==v&&(v=o.progress,i.heard())},a/4)});try{return await Promise.race([d(),p])}catch(f){return console.warn("not back where one was",f),!1}finally{s=!0,clearInterval(h),i.end()}}function Bp(e){let t=e.geometry,{position:o,uv:n}=t.attributes;if(n?.count!==288||o.count!==n.count)return null;let r=Array.from({length:32},()=>new K),a=new Uint8Array(32),s=new K,i=new we(new Float32Array(n.count*3),3);for(let l=0;l<n.count;l++){let b=Math.round(31*n.getX(l));if(b<0||b>31)return null;n.getY(l)<.99&&(r[b].add(s.fromBufferAttribute(o,l).applyMatrix4(e.matrixWorld)),a[b]++)}if(a.some(l=>l!==8))return null;let h=new K(.006,0,.06),d=new Float32Array(32),p=new K,f=0,v=0,u=0;for(let l=0;l<r.length;l++){let b=Math.max(0,(l-2)/29),y=4*b*(1-b);r[l].multiplyScalar(1/a[l]).addScaledVector(h,xo.smoothstep(b,.9,1)),l&&(s.subVectors(r[l],r[l-1]),d[l]=d[l-1]+s.length(),s.normalize(),p.addScaledVector(s,b-v),f+=s.y*(y-u)),v=b,u=y}if(Math.abs(f)<.01)return null;for(let l=0;l<n.count;l++){let b=Math.round(31*n.getX(l));i.setXYZ(l,Math.max(0,(b-2)/29),d[b],n.getY(l))}return t.setAttribute("cord",i),{eye:r[2],sag:p.divideScalar(f),tie:h}}var Np=`
  vLay=cord;
  float t=cord.x;
  vec3 shift=cross(spin,uEye-uBoatC)+vec3(0.,uBoatHeave,0.);
  if(t==0.) rB+=cross(spin,rB)+vec3(0.,uBoatHeave,0.);
  else {
    rB+=shift*(1.-t)+uTie*smoothstep(.9,1.,t);
    rB.y+=4.*t*(1.-t)*dot(uSag,shift);
  }
`,Hp=`
  {
    float lay=vLay.y*30.-3.*vLay.z, k=fwidth(lay), st=abs(fract(lay)-.5)*2., w=max(.03,1.2*k), far_=smoothstep(.22,.60,k);
    float wrap=1.-smoothstep(.018,.048,min(vLay.x,1.-vLay.x)), fine=1.-smoothstep(.09,.4,fwidth(vLay.y)*88.);
    float yarn=.5+.25*sin(vLay.y*611.+vLay.z*37.)+.25*sin(vLay.y*283.-vLay.z*61.);
    vec3 cord_=mix(vec3(.215,.132,.064),vec3(.370,.250,.135),.8*smoothstep(.52-w,.52+w,st+.10*(yarn-.5)))*(.90+.20*mix(.5,yarn,fine));
    cord_=mix(cord_,vec3(.052,.031,.022),.9*(1.-smoothstep(.10,.10+w,st)));
    outgoingLight=mix(cord_,vec3(.225,.143,.074),far_);
    outgoingLight*=1.-wrap*(.32+.27*fine*sin(6.2831853*88.*vLay.y));
  }
`;var Wp="textureGrad(uWoodTile,at,clamp(dFdx(g),-px,px)*s,clamp(dFdy(g),-px,px)*s)";if(!Dt.includes(Wp))throw new Error("shore-wood: the read in wood-brush.js has changed");var Op=Dt.replace(Wp,()=>"textureLod(uWoodTile,at,log2(max(1.,px*.76*float(textureSize(uWoodTile,0).x))))");var{sin:vr,cos:Wi,PI:Qa,abs:yo,min:xt,max:rt,hypot:Ja,floor:X0,sign:O5}=Math,Ke=(e,t,o)=>new K(e,t,o),Pp={c:[-7.45679827,-22.89040391],axis:[.3278029,-.94474613]},P5=1,C5=2,Cp=3,F5=4,Fp=5,I5=6,Ip=7,qp=8,Gp=9,Up=10,q5=11,G5=[[[.026,-.117],[.125,-.1072],[.226,-.106],[.32,-.1045],[.402,-.074],[.464,-.012],[.4985,.1]],[[.026,-.117],[.123,-.1065],[.221,-.105],[.313,-.1015],[.3925,-.071],[.4535,-.011],[.4862,.1016]],[[.026,-.113],[.1175,-.102],[.21,-.099],[.2965,-.0905],[.3695,-.0555],[.424,.0035],[.458,.1075]],[[.025,-.1025],[.1075,-.09],[.192,-.0855],[.269,-.07],[.332,-.031],[.378,.0255],[.412,.118]],[[.025,-.087],[.0955,-.0715],[.1675,-.0595],[.231,-.034],[.2785,.0105],[.311,.067],[.346,.136]],[[.028,-.06],[.0775,-.0365],[.127,-.01],[.163,.027],[.19,.0675],[.214,.11],[.25,.1635]]],U5={1:[[.985,-.054],[1.046,-.024],[1.098,.016],[1.143,.064],[1.18,.118],[1.211,.18],[1.238,.262]],"-1":[[-1,-.054],[-1.062,-.026],[-1.114,.008],[-1.16,.05],[-1.202,.098],[-1.236,.15],[-1.274,.215]]},sa=e=>e<=0?0:e>=12?13:e+.5,V5=[-1,...Array.from({length:11},(e,t)=>(t-5)*.19),1],Vp=(e,t,o,n,r)=>t+.5*r*(o-e+r*(2*e-5*t+4*o-n+r*(3*(t-o)+n-e))),ts=(e,t)=>{if(e<0){let n=ts(0,t),r=ts(1,t);return n.map((a,s)=>2*a-r[s])}if(e>12){let n=ts(12,t),r=ts(11,t);return n.map((a,s)=>2*a-r[s])}if(e===0||e===12){let n=U5[e?1:-1][t];return[n[0],.0175,n[1]]}let o=G5[yo(e-6)][t];return[V5[e],o[0],o[1]]},$5=Array.from({length:7},(e,t)=>Array.from({length:15},(o,n)=>ts(n-1,t))),Ho=(e,t)=>{let o=xt(12.99999,rt(0,t*13)),n=xt(11,rt(0,o<1.5?0:X0(o-.5))),r=sa(n),a=sa(n+1),s=a-r,i=(o-r)/s,h=$5[e],d=(p,f)=>{let v=p?sa(p)-sa(p-1):1.5,u=p<12?sa(p+1)-sa(p):1.5,l=(h[p+1][f]-h[p][f])/v,b=(h[p+2][f]-h[p+1][f])/u;return(l*u+b*v)/(v+u)};return[0,1,2].map(p=>{let f=h[n+1][p],v=h[n+2][p],u=d(n,p)*s,l=d(n+1,p)*s,b=i*i,y=b*i;return(2*y-3*b+1)*f+(y-2*b+i)*u+(3*b-2*y)*v+(y-b)*l})},j5=(e,t)=>e<0?Ho(0,t).map((o,n)=>2*o-Ho(1,t)[n]):e>6?Ho(6,t).map((o,n)=>2*o-Ho(5,t)[n]):Ho(e,t),zn=(e,t)=>{let o=xt(5,X0(t)),n=t-o,r=[-1,0,1,2].map(a=>j5(o+a,e));return[0,1,2].map(a=>Vp(r[0][a],r[1][a],r[2][a],r[3][a],n))},os=(e,t)=>{let n=zn(rt(0,e-.004),t),r=zn(xt(1,e+.004),t),a=zn(e,rt(0,t-.05)),s=zn(e,xt(6,t+.05)),i=Ke(r[0]-n[0],r[2]-n[2],r[1]-n[1]);return Ke(s[0]-a[0],s[2]-a[2],s[1]-a[1]).cross(i).normalize().multiplyScalar(-1)},K0=e=>{let t=0,o=1;for(let n=0;n<24;n++){let r=(t+o)/2;Ho(4,r)[0]<e?t=r:o=r}return(t+o)/2},xr=.027,Oi=(e,t,o=xr)=>{let n=zn(e,t),r=os(e,t);return Ke(n[0]-r.x*o,n[2]-r.y*o,rt(.004,n[1]-r.z*o))},es=e=>{let t=0,o=1;for(let n=0;n<24;n++){let r=(t+o)/2;Ho(6,r)[0]<e?t=r:o=r}return Ho(6,(t+o)/2)},gt={x:.48,w:.05,y:.058,t:.0175},$p=[[-.84,.055,.87,.15],[-.8,-.118,.89,-.07]],jp=gt.y+gt.t+.018;function Kp(e=!1){let{put:t,index:o,mesh:n}=Cr(Ke(1,1,1),e,900),[r,a]=Pp.c,[s,i]=Pp.axis,h=(g,S)=>S?Ke(g.x*s-g.z*i,g.y,g.x*i+g.z*s):Ke(r+g.x*s-g.z*i,.02+g.y,a+g.x*i+g.z*s),d=(g,S,w,m,x)=>x?o.push(g,w,S,g,m,w):o.push(g,S,w,g,w,m),p=(g,S)=>g*20+S,f=(g,S,w=0)=>{let m=rt(0,xt(1,(es(rt(-1.2,xt(1.2,g)))[2]-S)/.2)),x=S<gt.y-.01?.3*rt(0,1-rt(0,yo(yo(g)-gt.x)-gt.w)/.07):0,M=.26*rt(0,xt(1,(yo(g)-.8)/.25));return rt(.25,1-.38*m-x-M*(.4+.6*m))},v=e?26:46,u=.0062;for(let g of[1,-1])for(let S=0;S<6;S++)for(let w of[0,1]){let m=e?[0,.5,1]:[0,.33,.67,1],x=[],M=w?[...m.map(_=>[_,-xr-u*.8*(1-_),0]),[1,-xr-u*.8,1]]:[[0,-.001,1],[0,u-.0014,1],...m.map(_=>[_+(_?0:.02),u*(1-_),0])];for(let[_,k,z]of M){let c=[];for(let L=0;L<=v;L++){let T=L/v,R=T,A=xt(6,S+_),D=zn(R,A),B=os(R,A),P=xt(1,xt(R,1-R)*14),O=w?k:k*P,W=Ke(D[0]+B.x*O,D[2]+B.y*O,rt(w?.003:0,D[1]+B.z*O)),C=Ke(0,1,0).addScaledVector(B,-B.y).normalize(),q=w?z?C.clone():B.clone().multiplyScalar(-1):z?C.clone().multiplyScalar(-1).addScaledVector(B,.35):B.clone();q.normalize(),W.z*=g,q.z*=g;let $=D[0],V=(_-.5)*2,H=Ja(...Ho(S+1,R).map((N,I)=>N-Ho(S,R)[I]))/2;c.push(t(h(W),h(q,1),[$,V*H,z?1:0,p(w?C5:P5,S+(g<0?6:0))],[H,1,1.2,w?f($,D[2])*(z?.62:1):z?.5:1]))}x.push(c)}for(let _=0;_+1<x.length;_++){if(!w&&_===1)continue;let k=w&&_===x.length-2?g>0:g>0!=!!w;for(let z=0;z<v;z++)d(x[_][z],x[_+1][z],x[_+1][z+1],x[_][z+1],k)}}function l(g,S,w,m,x,{r:M=.004,caps:_=[1,1],shade:k=()=>1,h:z=null}={}){let c=e?1:2,L=4*(c+1),T=[],R=[];for(let W=0;W<=S;W++)R.push(w(W/S));let A=0,D=R.map(([W,C],q)=>{let $=R[rt(0,q-1)][0],V=R[xt(S,q+1)][0],H=V.clone().sub($).normalize(),N=C.clone().addScaledVector(H,-C.dot(H)).normalize();return[W,H,N,H.clone().cross(N)]}),B=R.reduce((W,C,q)=>W+(q?C[0].distanceTo(R[q-1][0]):0),0),P=(W,C)=>{let[q,$,V,H]=D[W],[N,I]=z?z(W/S):[m,x],Z=[],oe=xt(M,N*.8,I*.8),J=C?oe*.45:0;for(let re=0;re<4;re++)for(let X=0;X<=c;X++){let ne=(re+X/c)*Qa/2,ce=[1,-1,-1,1][re],Q=[1,1,-1,-1][re],te=Wi(ne),ee=vr(ne),Y=ce*(N-oe-J)+te*oe,se=Q*(I-oe-J)+ee*oe,de=q.clone().addScaledVector(V,Y).addScaledVector(H,se),he=V.clone().multiplyScalar(te).addScaledVector(H,ee).addScaledVector($,C*.8).normalize();Z.push(t(h(de),h(he,1),[A-B/2,Y,se,g],[N,I,B/2,k(de,he)]))}return Z},O=xt(.0035,B/S*.3);for(let W=0;W<=S;W++)if(W&&(A+=R[W][0].distanceTo(R[W-1][0])),W===0&&_[0])T.push(P(0,-1)),D[0][0]=D[0][0].clone().addScaledVector(D[0][1],O),T.push(P(0,0));else if(W===S&&_[1]){let C=D[S][0].clone();D[S][0]=C.clone().addScaledVector(D[S][1],-O),T.push(P(S,0)),D[S][0]=C,T.push(P(S,1))}else T.push(P(W,0));for(let W=0;W+1<T.length;W++)for(let C=0;C<L;C++)d(T[W][C],T[W][(C+1)%L],T[W+1][(C+1)%L],T[W+1][C]);for(let W of[0,1])if(_[W]){let C=T[W?T.length-1:0],[q,$]=D[W?S:0],V=$.clone().multiplyScalar(W?1:-1),H=t(h(q),h(V,1),[(W?1:-1)*B/2,0,0,g],[m,x,B/2,k(q,V)]);for(let N=0;N<L;N++)W?o.push(H,C[N],C[(N+1)%L]):o.push(H,C[(N+1)%L],C[N])}}let b=Ke(0,0,1),y=Ke(0,1,0);{let g=[[-1.293,.292],[-1.288,.24],[-1.27,.18],[-1.236,.092],[-1.18,.008],[-1.1,-.048],[-1,-.084],[-.86,-.112],[-.66,-.138],[-.44,-.158],[-.22,-.172],[0,-.178],[.22,-.172],[.44,-.158],[.66,-.138],[.84,-.114],[.96,-.092],[1.052,-.052],[1.128,.012],[1.194,.102],[1.24,.19],[1.272,.27],[1.29,.335],[1.3,.392]],S=g.length-1,w=M=>{let _=xt(S-1e-6,M*S),k=X0(_),z=_-k,c=T=>g[rt(0,xt(S,T))];return[0,1].map(T=>Vp(c(k-1)[T],c(k)[T],c(k+1)[T],c(k+2)[T],z))},m=M=>.026+.012*rt(0,xt(1,(yo(M)-.8)/.3)),x=M=>{let _=w(rt(0,M-.01)),k=w(xt(1,M+.01)),z=Ja(k[0]-_[0],k[1]-_[1]);return[-(k[1]-_[1])/z,(k[0]-_[0])/z]};l(p(Ip,0),e?40:70,M=>{let _=w(M),k=x(M),z=m(_[0]);return[Ke(_[0]+k[0]*z,_[1]+k[1]*z,0),b]},.0175,.03,{r:.006,h:M=>[.0175+.002*rt(0,yo(M-.5)*2-.93)/.07,m(w(M)[0])]});for(let M of[1,-1])l(p(Ip,M>0?1:2),9,_=>{let k=M>0?1:0,z=_*5.9+.05,c=zn(k,z);return[Ke(c[0]-M*(.04-.006*_),c[2]+.012*(1-_),0),b]},.023,.016,{r:.004,shade:_=>f(_.x,_.y)})}[-.855,-.665,-.475,-.285,-.095,.095,.285,.475,.665,.855].forEach((g,S)=>{let w=K0(g);l(p(Cp,S),e?18:30,m=>{let x=m*2-1,M=yo(x)*5.88,_=Oi(w,M,xr+.0085);if(M<.9){let k=Oi(w,.9,xr+.0085);_.y=rt(_.y,k.y)}return _.z*=O5(x)||1,yo(x)<.02&&(_.z=0),[_,Ke(1,0,0)]},.0115,.0062,{r:.003,caps:[0,0],shade:m=>f(m.x,m.y)})}),[[0,.83],[.106,.7],[-.106,.69],[.212,.47],[-.212,.48]].forEach(([g,S],w)=>{let m=x=>-.0585+.078*x*x+.002*vr(w*2.1);l(p(F5,w),e?6:12,x=>{let M=(x*2-1)*S;return[Ke(M+.008*vr(w*3),m(M),g*(1-.1*(M/S)**2)),b]},.048,.0065,{r:.0035,shade:(x,M)=>f(x.x,x.y+.03)*(M.y<-.3?.5:1)*(1-.22*rt(0,(yo(x.z)-.2)/.06))})});for(let g of[1,-1])l(p(Cp,g>0?10:11),e?10:18,S=>{let w=(S*2-1)*.74,m=K0(w),x=3,M=6;for(let k=0;k<18;k++){let z=(x+M)/2;zn(m,z)[2]<.029?x=z:M=z}let _=Oi(m,x,xr+.021);return _.y=.029,_.z*=g,[_,y]},.0125,.0065,{r:.003,shade:S=>f(S.x,S.y)});for(let g of[1,-1]){let S=K0(g*gt.x),w=4,m=6;for(let M=0;M<18;M++){let _=(w+m)/2;zn(S,_)[2]<gt.y?w=_:m=_}let x=Oi(S,w,xr+.004).z;l(p(qp,g>0?1:0),12,M=>[Ke(g*gt.x,gt.y+.003*Wi((M-.5)*Qa),(M*2-1)*x),Ke(1,0,0)],gt.w,gt.t,{r:.006,shade:(M,_)=>(_.y<-.3?.42:1)*(1-.34*rt(0,(yo(M.z)-.28)/.13))});for(let M of[1,-1]){let _=es(g*gt.x);l(p(qp,2+(g>0?2:0)+(M>0?1:0)),6,k=>{let z=k*Qa/2,c=_[2]-gt.y-.012;return[Ke(g*gt.x,gt.y+gt.t+.004+c*(1-Wi(z))*.92,M*(x-.004-.07*(1-vr(z))+.01*k)),Ke(1,0,0)]},.0095,.009,{r:.003,h:k=>[.0095,.007+.009*vr(k*Qa)],shade:()=>.86})}}for(let g of[1,-1]){let S=(w,m,x)=>{let M=w,_=Ho(6,M),k=os(M,5.9),z=Ja(k.x,k.z)||1,c=Ke(k.x/z,0,k.z/z);return Ke(_[0]+c.x*m,_[2]+x,rt(.012,_[1]+c.z*m)*g)};l(p(Fp,g>0?0:1),e?30:54,w=>{let m=os(w,5.9),x=Ja(m.x,m.z)||1;return[S(w,-.0145,.0275),Ke(m.x/x,.12,g*m.z/x)]},.0295,.0265,{r:.007,shade:(w,m)=>{let x=m.z*g<-.3;return m.y<-.4?.5:x?.74:1}}),l(p(I5,g>0?0:1),e?30:54,w=>{let m=os(w,5.8),x=Ja(m.x,m.z)||1;return[S(w,.0065,-.0165),Ke(0,1,0).addScaledVector(Ke(m.x/x,0,g*m.z/x),-.12)]},.0125,.0085,{r:.006,shade:(w,m)=>m.y<-.4?.72:1})}for(let[g,S,w]of[[1,.945,1.225],[-1,.93,1.262]]){let m=e?5:9,x=e?4:8,M=z=>rt(.003,es(g*z)[1]-.03),_=(z,c)=>es(g*z)[2]+.03+.008*(1-c*c),k=[];for(let z=0;z<=m;z++){let c=S+(w-S)*z/m,L=[];for(let T=0;T<=x;T++){let R=T/x*2-1,A=z===0?.035*(1-R*R):.035*(1-R*R)*(1-z/m)**2;L.push(t(h(Ke(g*(c+A),_(c,R),R*M(c))),h(Ke(0,1,.06*R).normalize(),1),[g*(c+A),R*M(c),0,p(Gp,g>0?0:1)],[M(c),1,1.3,1-.3*rt(0,yo(R)-.72)/.28]))}k.push(L)}for(let z=0;z<m;z++)for(let c=0;c<x;c++)d(k[z][c],k[z][c+1],k[z+1][c+1],k[z+1][c],g<0);l(p(Gp,g>0?2:3),e?6:12,z=>{let c=z*2-1;return[Ke(g*(S+.035*(1-c*c)),_(S,c)-.01,c*(M(S)+.006)),y]},.0125,.007,{r:.004,shade:(z,c)=>c.y<-.3?.5:.95})}for(let g of[1,-1]){let w=es(.15),m=w[2]+.054,x=g*(w[1]-.016);l(p(Fp,g>0?2:3),4,_=>[Ke(.15+(_-.5)*.17,m+.0045,x),b],.023,.0085,{r:.005});let M=_=>{let k=(_-.5)*1.36*Qa;return Ke(.15+.024*vr(k)*(1+.1*yo(_-.5)*2),m+.052-.03*Wi(k),x)};l(p(Up,0),e?9:16,_=>[M(_),b],.0052,.0046,{r:.0044}),l(p(Up,1),2,_=>[Ke(.15,m+.008+.016*_,x),b],.0064,.0064,{r:.006})}return $p.forEach(([g,S,w,m],x)=>l(p(q5,x),e?9:22,M=>[Ke(g+(w-g)*M,jp+.002*vr(M*3.1),S+(m-S)*M),b],.015,.015,{r:.0145,shade:(M,_)=>_.y<-.5?.55:1,h:M=>{let _=rt(0,xt(1,(M-.7)/.13)),k=_*_*(3-2*_),z=rt(0,(M-.965)/.035);return[(.0125+.0025*xt(1,M/.08))*(1-k)+.05*k*(1-.22*z*z),.015*(1-k)+.0052*k]}})),n()}var kn=e=>{let t=String(+e.toFixed(5));return e<0?"("+(/\./.test(t)?t:t+".")+")":/\./.test(t)?t:t+"."},K5=[.17,-.92],Xp=Op+`
uniform float uBoatLow, uBoatNone;
float halfBreadth(float x){ float q=max(0.,1.-x*x/1.5876); return .4985*pow(q,.8); }

float shadeInBoat(vec3 at,float kind){
  vec2 lean=vec2(${K5.map(kn)}), wave=.0050*(vec2(bnNoise(at.xz*17.),bnNoise(at.zx*15.+7.))-.5)+.0024*(vec2(bnNoise(at.xz*61.+3.),bnNoise(at.zx*57.+11.))-.5), p=at.xz+wave; float in_=-1.;
  float top=.150+.070*at.x*at.x, up=top-at.y; if(up>.012&&kind!=1.&&kind!=5.&&kind!=9.){ vec2 q=p-lean*up; in_=max(in_,q.y-(halfBreadth(q.x)-.046)); }
  up=${kn(gt.y+gt.t)}-at.y; if(up>.030&&kind!=1.){ vec2 q=p-lean*up; in_=max(in_,min(${kn(gt.w)}-abs(abs(q.x)-${kn(gt.x)}),halfBreadth(q.x)-abs(q.y))); }
  up=.150+.110*at.x*at.x-at.y; if(up>.030&&kind!=1.&&kind!=5.&&kind!=9.){ vec2 q=p-lean*up; float w=q.y/max(.05,halfBreadth(q.x)); in_=max(in_,abs(q.x)-.935-.035*(1.-w*w)); }
  up=${kn(jp)}-at.y; if(up>.006&&kind!=11.&&kind!=1.){ vec2 q=p-lean*up;
    ${$p.map(([e,t,o,n])=>`{ float f=(q.x-(${kn(e)}))/${kn(o-e)}; if(f>.0&&f<1.) in_=max(in_,mix(.0135,.049,smoothstep(.70,.83,f))-abs(q.y-(${kn(t)})-(${kn(n-t)})*f)); }`).join(`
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
`;var Ye={c:{value:new K(0,.02,0)},axis:{value:new Me(1,0)},level:{value:.02},heave:{value:0},roll:{value:0},pitch:{value:0},ready:!1};function Yp(e,t={value:.02}){Ye.level=t,e.then(o=>{Ye.c.value.set(o.center[0],.02,o.center[1]);let n=0,r=[1,0];for(let a of o.polygon)for(let s of o.polygon){let i=s[0]-a[0],h=s[1]-a[1],d=i*i+h*h;d>n&&(n=d,r=[i,h])}Ye.axis.value.set(r[0],r[1]).normalize(),Ye.ready=!0}).catch(()=>{})}var ia=e=>2*Math.PI/e;function Zp(e,t=Ye.level.value){Ye.heave.value=t-.02+.02*Math.sin(e*ia(4.3))+.008*Math.sin(e*ia(3.1)+1.3),Ye.roll.value=.021*Math.sin(e*ia(4.7)+.7)+.009*Math.sin(e*ia(3.3)),Ye.pitch.value=.012*Math.sin(e*ia(3.9)+2)+.005*Math.sin(e*ia(5)+.4)}function Qp(e,t,o){t.updateWorldMatrix(!0,!1);let n=o&&Bp(t),r={value:t.matrixWorld.clone().invert()},a=e.onBeforeCompile;e.onBeforeCompile=s=>{a&&a.call(e,s),Object.assign(s.uniforms,{uBoatC:Ye.c,uBoatAxis:Ye.axis,uBoatHeave:Ye.heave,uBoatRoll:Ye.roll,uBoatPitch:Ye.pitch,uBoatInv:r}),n&&Object.assign(s.uniforms,{uEye:{value:n.eye},uSag:{value:n.sag},uTie:{value:n.tie}}),o||Object.assign(s.uniforms,{uBoatSea:Ye.level,uWoodTile:ut,uBoatLow:On,uBoatNone:Lt});let i=n?"varying vec3 vLay;":o?"":"varying vec4 vHull, vOak, vOakHalf; varying vec3 vPlank;";s.vertexShader=i+(n?"attribute vec3 cord; uniform vec3 uEye,uSag,uTie;":o?"":"attribute vec4 oak, oakHalf; uniform float uBoatSea;")+`uniform vec3 uBoatC; uniform vec2 uBoatAxis; uniform float uBoatHeave, uBoatRoll, uBoatPitch; uniform mat4 uBoatInv;
`+s.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
      {
        vec3 wpB = (modelMatrix * vec4(transformed, 1.0)).xyz;
        vec3 rB = wpB - uBoatC;
        vec2 across=vec2(-uBoatAxis.y,uBoatAxis.x);
        vec3 spin=vec3(uBoatRoll*uBoatAxis+uBoatPitch*across,0.).xzy;
        ${n?Np:o?`
          rB+=(cross(spin,rB)+vec3(0.,uBoatHeave,0.))*(1.-smoothstep(.9,2.4,length(rB.xz)));`:`
          vHull.xy=vec2(dot(rB.xz,uBoatAxis),dot(rB.xz,across));
          vHull.w=rB.y; vOak=oak; vOakHalf=oakHalf;
          { vec3 nB=mat3(modelMatrix)*normal; vPlank=vec3(dot(nB.xz,uBoatAxis),nB.y,dot(nB.xz,across)); }
          rB+=cross(spin,rB)+vec3(0.,uBoatHeave,0.);
          vHull.z=rB.y+uBoatC.y-uBoatSea;
          transformedNormal+=cross(mat3(viewMatrix)*spin,transformedNormal);`}
        transformed = (uBoatInv * vec4(rB + uBoatC, 1.0)).xyz;
      }`),s.fragmentShader=i+(o?"":Fr+Xp)+s.fragmentShader.replace("#include <opaque_fragment>",(n?Hp:o?"":"outgoingLight=boatPaint(vOak,vOakHalf,vHull,normalize(vPlank));")+`
#include <opaque_fragment>`)},e.customProgramCacheKey=()=>"boat-worn-"+(n?"mooring":o?"rope":"hull-brushed")}var{sin:Ln,cos:Pi,PI:X5,abs:ns,min:Y5,max:Z5}=Math,Zt=(e,t,o)=>new K(e,t,o),Y0=X5*2,ao={s:[-2.735,2.7],t:.446,top:.342,thick:.058},Jo={t:.335,w:.083,y:[.118,.283]},It={t:.372,w:.078,y:[.34,.418]},en={r:.086,top:.876,foot:-1.25},tn={r:.097,top:.868,tie:.735},Z0={s:.092,t:.052,foot:-1.15},mo={s:.128,w:.04,y:[.04,.116],t:.7},dt={s:-2.894,w:.146,t:.392,board:.072,thick:.016,bear:.265,over:.022,sand:[.038,-.0099,.0484]},Q5=(e,t)=>dt.sand[0]+dt.sand[1]*(e-dt.s)+dt.sand[2]*t,eh=200,Ci=150,Q0=100,J5=()=>{let e=[],[t,o]=ao.s,n=29,r=t,a=Array.from({length:n},(h,d)=>.15+.062*mn(d+3)),s=Array.from({length:n-1},(h,d)=>.007+.01*mn(d+71)),i=(o-t-s.reduce((h,d)=>h+d,0))/a.reduce((h,d)=>h+d,0);return a.forEach((h,d)=>{e.push({s:r+h*i/2,w:h*i/2,k:d}),r+=h*i+(s[d]||0)}),e};function th(e=!1){let{piece:t,bolt:o,put:n,index:r,mesh:a}=Cr(Zt(1,1,1),e,eh),[s,i]=nt.centre,[h,d]=nt.axis,p=Zt(h,0,d),f=Zt(-d,0,h),v=Zt(0,1,0),u=(m,x,M)=>Zt(s+h*m-d*x,M,i+d*m+h*x),l=1;for(let m of[-1,1])t(l++,u(ao.s[0]+.035,m*Jo.t,(Jo.y[0]+Jo.y[1])/2),u(ao.s[1]-.04,m*Jo.t,(Jo.y[0]+Jo.y[1])/2),v,(Jo.y[1]-Jo.y[0])/2,Jo.w,{rows:14,r:.012,dark:(x,M)=>x>.02?.62:M*m>0?.8:.92});l=10;for(let{s:m,w:x,k:M}of J5()){let _=c=>mn(M*7+c)-.5,k=ao.top-ao.thick/2+.004*_(1),z=ao.t;t(l++,u(m+.006*_(2),-z+.02*_(3),k+.003*_(4)),u(m-.006*_(2),z+.02*_(5),k-.003*_(4)),p,x,ao.thick/2,{rows:6,r:.009,dark:(c,L,T,R)=>ns(T)>z-.014?.5:(ns(R)>.5?.5:1)*(L>0?.55:1)})}l=50;for(let m of[-1,1]){let x=m<0?.42:-.36,M=(It.y[0]+It.y[1])/2;for(let[_,k]of[[ao.s[0]-.012,x-.004],[x+.004,ao.s[1]+.012]]){let z=mn(l*3)-.5;t(l++,u(_,m*It.t+.006*z,M),u(k,m*It.t-.006*z,M+.003*z),f,It.w,(It.y[1]-It.y[0])/2,{rows:16,r:.013,dark:(L,T)=>T>.01?.66:1});let c=Math.round((k-_)/.85);for(let L=0;L<c;L++)o(u(_+(k-_)*(L+.5)/c+.05*(mn(l*5+L)-.5),m*It.t,It.y[1]-6e-4),v,l*9+L-450)}}l=60;for(let m of[-1,1])for(let x of[-1,1])t(l++,u(m*nt.end[0],x*nt.end[1],Z0.foot),u(m*nt.end[0],x*nt.end[1],Jo.y[0]+.004),p,Z0.s,Z0.t,{rows:6,r:.012,dark:(M,_,k)=>k>.52?.62:1});for(let m of[-1,1])t(l++,u(m*mo.s,-mo.t-.012*m,(mo.y[0]+mo.y[1])/2),u(m*mo.s,mo.t-.01*m,(mo.y[0]+mo.y[1])/2),p,mo.w,(mo.y[1]-mo.y[0])/2,{rows:9,r:.01,rake:.55,dark:(x,M,_)=>ns(_)<.44?.52:1});let b=60;for(let m of[-1,1])for(let x of[-1,1])o(u(m*(mo.s+mo.w-4e-4),x*nt.middle,.078),p.clone().multiplyScalar(m),b++);l=66,t(l++,u(ao.s[0]+.023,-.417,.112),u(ao.s[0]+.023,.417,.112),v,.171,.02,{rows:4,r:.006,dark:m=>m>.15?.5:m<-.02?.7:.88});let y=(m,x)=>Q5(m,x)+dt.over;for(let m of[-1,1]){let x=dt.s+m*(dt.w-dt.board)-.002*m,M=mn(m+41)-.5,_=k=>y(x,k)+dt.thick;t(l++,u(x,-dt.t+.006*M,_(-dt.t)+.002*M),u(x-.004*m,dt.t-.01*M,_(dt.t)-.002*M),p,dt.board-.006,dt.thick,{rows:4,r:.007,wear:1.1,dark:(k,z,c)=>ns(c)>dt.t-.012?.62:z<-.006?.58:1})}for(let m of[-1,1]){let x=m*dt.bear,M=-.07,_=y(dt.s,x),k=(_-M)/2;t(l++,u(dt.s-dt.w+.02,x,(M+_)/2),u(dt.s+dt.w-.02,x+.004*m,(M+_)/2),f,.052,k,{rows:4,r:.008,dark:(z,c)=>c>k-.006?.5:.42+.18*(c+k)/(2*k)})}l=Q0;let E=[[.01,-.006],[-.008,.01]];[-1,1].forEach((m,x)=>t(l++,u(0,m*nt.middle,en.foot),u(E[x][0],m*nt.middle+E[x][1],en.top-.02*x),p,en.r,en.r,{round:!0,taper:.045,rows:14,r:.014,dark:(M,_,k)=>{let z=(en.foot+en.top)/2+k;return z<.42&&z>.1&&_*m<0?.74:1}}));let[g,S]=nt.mooring;t(l++,u(g,S,en.foot),u(g-.004,S+.006,tn.top),p,tn.r,tn.r,{round:!0,taper:.03,rows:14,r:.016,dark:(m,x,M)=>{let _=(en.foot+tn.top)/2+M;return ns(_-tn.tie+.03)<.075?.66:1}});let w=Ti.value?.[e?"hitch_light":"hitch"];if(w){let{pos:m,made:x,index:M,seams:_}=w,k=m.length/3,z=new Float32Array(k*3),c=Zt(0,0,0),L=Zt(0,0,0),T=Zt(0,0,0),R=Zt(0,0,0);for(let D=0;D<M.length;D+=3){let[B,P,O]=[M[D],M[D+1],M[D+2]];c.fromArray(m,B*3),L.fromArray(m,P*3).sub(c),T.fromArray(m,O*3).sub(c),R.crossVectors(L,T);for(let W of[B,P,O])for(let C=0;C<3;C++)z[W*3+C]+=R.getComponent(C)}for(let D=0;D<_.length;D+=2)for(let B=0;B<3;B++){let P=z[_[D]*3+B]+z[_[D+1]*3+B];z[_[D]*3+B]=z[_[D+1]*3+B]=P}let A=[];for(let D=0;D<k;D++){let[B,P,O]=[m[D*3],m[D*3+1],m[D*3+2]],[W,C,q]=[z[D*3],z[D*3+1],z[D*3+2]];A.push(n(u(g+B,S+O,P),Zt(h*W-d*q,C,d*W+h*q),[x[D*3],x[D*3+1],0,Ci],[.0135,.0135,1,x[D*3+2]]))}for(let D=0;D<M.length;D++)r.push(A[M[D]]);return a()}{let x=e?40:76,M=e?5:8,_=tn.r*.985+.0135*.82,k=2.62,z=Math.atan2(.48-S,2.645-g),c=[],L=0,T=null,R=null;for(let B=0;B<=x;B++){let P=B/x,O=z-P*k*Y0,W=Zt(g+Pi(O)*(_+.004*Ln(P*40)),S+Ln(O)*(_+.004*Ln(P*40)),tn.tie-.003-P*k*.0135*1.92+.004*Ln(O*2+1));c.push(W)}{let B=c[x],P=z-k*Y0,O=Zt(Pi(P),Ln(P),0),W=Zt(Ln(P),-Pi(P),0);for(let C=1;C<=10;C++){let q=C/10;c.push(B.clone().addScaledVector(O,.016*Ln(q*2.4)).addScaledVector(W,.04*Ln(q*1.6)).add(Zt(0,0,-.19*q*(.45+.55*q))))}}let A=[];c.forEach((B,P)=>{let O=u(B.x,B.y,B.z),W=c[Y5(P+1,c.length-1)],C=c[Z5(P-1,0)],q=u(W.x,W.y,W.z).sub(u(C.x,C.y,C.z)).normalize(),$=Zt(0,0,0);R=(R||v.clone()).addScaledVector(q,-(R||v).dot(q)).normalize(),$.crossVectors(q,R),T&&(L+=O.distanceTo(T)),T=O;let V=P===c.length-1,H=P>c.length-3?1.22:1;for(let N=0;N<M;N++){let I=N/M*Y0,Z=R.clone().multiplyScalar(Pi(I)).addScaledVector($,Ln(I));A.push(n(O.clone().addScaledVector(Z,.0135*(V?.55:H)),Z,[L,I,0,Ci],[.0135,.0135,1,P<x?.86:1]))}});for(let B=0;B+1<c.length;B++)for(let P=0;P<M;P++){let O=A[B*M+P],W=A[B*M+(P+1)%M],C=A[(B+1)*M+P],q=A[(B+1)*M+(P+1)%M];r.push(O,W,C,W,q,C)}let D=(c.length-1)*M;for(let B=1;B+1<M;B++)r.push(A[D],A[D+B+1],A[D+B])}return a()}var Jp=[.04,-.92],eg=`
uniform sampler2D uWoodTile; uniform float uPierLow, uPierNone, uPierHour;

float shadeOnBoards(vec2 q,float y){
  const vec2 lean=vec2(${Jp[0]},${Jp[1].toFixed(3)}); q+=.007*(vec2(bnNoise(q*13.),bnNoise(q.yx*11.+5.))-.5)+.003*(vec2(bnNoise(q*47.),bnNoise(q.yx*43.+5.))-.5);
  float up=${It.y[1].toFixed(3)}-y,in_=-1.; if(up>.010) in_=min(q.y-(${(It.t-It.w).toFixed(4)}+lean.y*up),${(It.t-It.w).toFixed(4)}-q.y);

  vec2 a=q-vec2(0.,${nt.middle}); float t=clamp(dot(a,lean)/dot(lean,lean),0.,max(0.,${(en.top-.02).toFixed(3)}-y)); if(q.y<${nt.middle}) in_=max(in_,${en.r}-length(a-lean*t));
  a=q-vec2(${nt.mooring}); t=clamp(dot(a,lean)/dot(lean,lean),0.,max(0.,${tn.top.toFixed(3)}-y)); if(q.y<${nt.mooring[1]}) in_=max(in_,${tn.r}+.012*step(abs(t-${(tn.tie-ao.top-.03).toFixed(3)}),.05)-length(a-lean*t));
  return in_;
}
vec3 pierWood(vec4 o,vec4 h,vec3 n,vec3 at,float sea){
  float id=floor(o.w+.5),px=max(length(dFdx(o.xyz)),length(dFdy(o.xyz))),near=1.-smoothstep(.0012,.0060,px),fine=1.-smoothstep(.0025,.0090,px),soft=max(.0008,.6*px),shade=mix(.42,1.,smoothstep(.2,1.,h.w));
  if(id>${eh-.5}){
    float a=o.z,rust=smoothstep(.52,.58,bnNoise(vec2(cos(a),sin(a))*o.y*150.+id*7.)),rim=smoothstep(.0190,.0200,o.y)*(1.-smoothstep(.0205,.0225,o.y));
    vec3 c=mix(vec3(.088,.070,.054),vec3(.104,.062,.036),rust)*(1.30-.40*smoothstep(.0,.020,o.y)); c=mix(c,vec3(.300,.215,.150),.6*near*smoothstep(.80,.86,dot(normalize(n),normalize(vec3(.62,.64,.45))))*step(o.y,.0180)); return c*(1.-.66*rim);
  }
  if(id>${Ci-.5}&&id<${Ci+.5}){
    float lay=(o.x*150.+o.y*3.)/6.2832+.34*bnNoise(vec2(o.x*21.,o.y*2.)),k=fwidth(lay),st=abs(fract(lay)-.5)*2.,far=smoothstep(.22,.60,k),w=max(.03,1.2*k),yarn=bnNoise(vec2(lay*9.+o.y*4.,o.y*7.-o.x*60.));
    float cleft=1.-smoothstep(.10,.10+w,st), back=smoothstep(.52-w,.52+w,st+.13*(yarn-.5)); vec3 c=vec3(.215,.132,.064)*(.84+.32*yarn); c=mix(c,vec3(.370,.250,.135)*(.88+.26*yarn),back*.8); c=mix(c,vec3(.052,.031,.022),cleft*.9);
    return mix(c,vec3(.225,.143,.074),far)*shade;
  }
  bool round_=id>${Q0-.5}&&id<${Q0+9.5}, plank=id>9.5&&id<49.5, kerb=id>49.5&&id<59.5;
  vec2 own=vec2(bnHash(vec2(id,3.7)),bnHash(vec2(id*1.7,9.1)));
  float endd=h.z-abs(o.x),end=1.-smoothstep(.0004,.0014,endd),turnA=atan(o.z,o.y);
  float arris=round_?endd:min(max(h.x-abs(o.y),h.y-abs(o.z)),max(endd,min(h.x-abs(o.y),h.y-abs(o.z))));

  float s=round_?(abs(turnA)+.42*sin(turnA))*h.x+id*.7:o.y+o.z*1.37+id*.37;
  float slow=bnNoise(vec2(o.x*1.9+id*5.,s*9.)),rag=bnNoise(vec2(o.x*23.+id,s*70.)),coarse=bnNoise(vec2(o.x*2.3+id*5.,s*31.));


  vec3 tan_=vec3(.440,.300,.166),silver=vec3(.385,.345,.275),c=mix(tan_,silver,own.y>.62?.80:own.y>.30?.46:.14)*(plank?(own.x>.66?.98:own.x>.33?.80:.64):round_?.78:.90);

  float bent=round_?s+.060*(bnNoise(vec2(o.x*3.1+id*2.,s*4.))-.5)+.016*(bnNoise(vec2(o.x*13.+id,s*11.))-.5):s;
  vec4 t=textureLod(uWoodTile,vec2(o.x/(round_?4.2:3.2),bent/(round_?.80:1.05))+id*vec2(.371,.617),log2(max(1.,px*.62*float(textureSize(uWoodTile,0).x)))); float w_=clamp(24.*px,.012,.5),flat_=smoothstep(.18,.5,w_);
  float deep_=mix(smoothstep(.47-w_,.47+w_,t.g+.10*(t.a-.5)*fine),.38,flat_),pale_=mix(smoothstep(.50-w_,.50+w_,t.b+.10*(t.a-.5)*fine),.22,flat_);
  c*=mix(vec3(1.),vec3(.64,.57,.55),deep_*(1.-end)); c=mix(c,c*vec3(1.34,1.30,1.22),pale_*(1.-deep_)*(1.-end));

  float late=round_?1.-smoothstep(.27,.30+4.*soft,bnNoise(vec2(o.x*1.9+id,bent*22.))):0.; c*=1.-.30*late*(1.-end)*fine;

  float lane=s*19.+.5*bnNoise(vec2(o.x*2.9,id)),cell=floor(lane),has=bnHash(vec2(cell,id+.5)),mid=(bnHash(vec2(cell+7.,id))-.5)*1.7*h.z,reach=.05+.30*bnHash(vec2(cell,id+2.)),gone=smoothstep(reach,reach*.35,abs(o.x-mid));
  float slit=abs(fract(lane)-.5-.2*(has-.8))/19.,w=.0024*gone; c*=1.-.74*step(.80,has)*(1.-end)*gone*(1.-smoothstep(w,w+.0004+px*.7,slit))/(1.+px*140.);


  float split=1.-smoothstep(.0012,.0036,px);
  if(end>.01){ vec2 heart=round_?h.xy*(own-.5)*.35:h.xy*vec2((own.x-.5)*2.,own.y>.5?1.4+own.x:-1.4-own.x),q=o.yz-heart-.010*vec2(bnNoise(o.yz*21.+id)-.5,bnNoise(o.zy*19.+id+4.)-.5);
    float r=length(q),space=.0095+.0045*own.y,turn=r/space+1.9*bnNoise(vec2(r*38.,id*3.))+.5*bnNoise(o.yz*26.+id),wt=max(.06,1.2*fwidth(turn)),ring=smoothstep(.62-wt,.62+wt,fract(turn))*(1.-smoothstep(.93,1.,fract(turn))); ring=mix(ring,.3,smoothstep(.25,.6,fwidth(turn)));
    vec3 e=mix(tan_,silver,.55+.3*own.y)*(plank?.70:round_?1.02:.92)*(1.-.30*ring*smoothstep(.22,.50,bnNoise(o.yz*vec2(31.,37.)+id*2.)))*(.90+.22*bnNoise(o.yz*vec2(90.,110.)+id));
    float a=atan(q.y,q.x); for(int k=0;k<(round_?6:2);k++){ float f=float(k),b=6.2832*bnHash(vec2(f,id+1.)),off=abs(mod(a-b+3.1416+.05*(bnNoise(vec2(r*46.,f+id))-.5),6.2832)-3.1416)*r,open_=(round_?.0026:.0014)*smoothstep(.0,.06,r)*bnNoise(vec2(r*30.,f*3.+id)); e*=1.-(round_?.72:.52*split)*(1.-smoothstep(open_,open_+.0005+px*.7,off))*step(.30,bnNoise(vec2(r*15.,f*9.+id))); }
    c=mix(c,e,end); }

  if(!round_){ vec2 kc=vec2(floor(o.x*1.7+id*3.3),0.),kd=vec2(o.x-(kc.x+.5-id*3.3+.5*(bnHash(kc+id)-.5))/1.7,o.y-(bnHash(kc+id+4.)-.5)*1.5*h.x); float kr=length(kd*vec2(.72,1.))*(1.+.16*(rag-.5)),big=.008+.010*bnHash(kc+id+9.),has2=step(.66,bnHash(kc+id+2.))*(1.-end)*step(abs(o.z),h.y+.01)*step(h.y-.012,abs(o.z));

    float worn=.30*(bnNoise(kd*95.+id)-.5),heart=length((kd-vec2(.16,-.10)*big)*vec2(.66,1.))/big+worn,crack=abs(kd.y+.30*kd.x+.10*big+.0010*(rag-.5)); float ks=soft/big;
    vec3 kn=mix(vec3(.215,.122,.060),vec3(.080,.047,.032),1.-smoothstep(.50-ks,.50+ks,heart)); kn=mix(kn,vec3(.030,.020,.018),near*(1.-smoothstep(.0005,.0009+.6*px,crack))*step(kr,big*.86));
    c=mix(c,kn,has2*(1.-smoothstep(big-soft,big+soft,kr*(1.+worn)))*.80); c*=1.-.26*has2*step(big,kr)*(1.-smoothstep(big*1.5-soft,big*1.5+soft,kr)); }

  if(!round_){ float wide=.0030+.0085*slow, found=bnNoise(vec2(o.x*3.1+id,o.y*6.+o.z*5.+id)); c=mix(c,mix(vec3(.620,.470,.290),vec3(.560,.500,.390),own.y),(1.-smoothstep(wide-soft,wide+soft,arris))*smoothstep(.34,.40,found)*(kerb?.80:.58)*(1.-.6*end)*step(-.2,n.y)); }

  if(!plank){ float torn=(round_?.034:.030)+(round_?.030:.070)*(t.r-.42)+.010*(rag-.5); c=mix(c,silver*(round_?1.08:1.30),(1.-smoothstep(torn-soft,torn+soft,endd))*(1.-end)*.80); }
  if(round_){ float dim=smoothstep(-soft,soft,.50+.34*(t.r-.5)+.03*(rag-.5)-at.y); c*=mix(vec3(1.),vec3(.60,.60,.56),dim); }

  if(plank){ vec2 nl=vec2(abs(o.x)-.262-.010*(own.x-.5),abs(o.y)-.56*h.x); float d=length(nl),up=step(.5,n.y),tear=(1.-smoothstep(.0030,.0034+soft,abs(nl.y+.001*(rag-.5))+.045*abs(nl.x)))*smoothstep(.0,.004,abs(nl.x)); c*=1.-up*vec3(.18,.34,.44)*tear*fine;
    c=mix(c,vec3(.074,.060,.054),up*(1.-smoothstep(.0044,.0048+px*.6,d))); c=mix(c,vec3(.330,.290,.250),up*near*(1.-smoothstep(.0010,.0016,length(nl*sign(vec2(o.x,o.y))+vec2(.0012,-.0014))))); }


  vec2 q=pierFrame(at.xz-pierCentre); float day=(1.-uPierNone)*(1.-.75*uPierLow)*(1.-.75*smoothstep(.008,.034,px));
  float face=dot(normalize(n),normalize(vec3(.66,.60,.42)))+(round_?.16:.06)*(slow-.5)+.05*(rag-.5)+(round_?.42*(bnNoise(vec2(o.x*6.5+id*3.,s*5.))-.5)+.20*(bnNoise(vec2(o.x*19.+id,s*17.))-.5):0.),fw=max(.012,1.5*fwidth(face)),lit=smoothstep(.16-fw,.16+fw,face); if(round_) lit=.45*lit+.55*smoothstep(.52-fw,.52+fw,face);
  if(at.y<${(ao.top+.012).toFixed(3)}&&at.y>${(ao.top-.02).toFixed(3)}||kerb){ float in_=shadeOnBoards(q,at.y); lit*=1.-smoothstep(-soft,soft,in_); }
  c*=mix(vec3(1.),mix(round_?vec3(.500,.470,.550):vec3(.455,.430,.560),vec3(1.17,1.11,.99),lit),day);

  float last=smoothstep(.19,.24,uPierHour)*(1.-smoothstep(.31,.38,uPierHour)); if(last>0.&&(kerb||round_)){ float west=dot(normalize(n),normalize(vec3(-.90,.12,-.42))),e_=round_?smoothstep(.70-fw,.70+fw,west+.22*(slow-.5)):smoothstep(.42-fw,.42+fw,west)*.75+step(.5,n.y)*(1.-smoothstep(.010+.012*slow-soft,.010+.012*slow+soft,arris));
    c=mix(c,c*vec3(2.60,1.50,1.05)+vec3(.120,.040,.016),.80*last*min(1.,e_)*(1.-.75*end)*smoothstep(.30,.38,bnNoise(vec2(o.x*2.3+id,3.)))); }
  if(plank) c*=1.-.55*step(.5,n.y)*(1.-smoothstep(.006-soft,.006+soft,${(It.t-It.w).toFixed(4)}-abs(q.y)+.006*(slow-.5)));



  float dry=id>65.5&&id<70.5?1.:0.;
  float low=(round_?smoothstep(.46,.20,at.y):smoothstep(.30,.10,at.y))+.35*(1.-h.w)+.25*smoothstep(.2,.9,-n.z),moss=smoothstep(.70,.72+soft*3.,bnNoise(vec2(o.x*5.,s*37.)+id)*.50+rag*.22+.42*low)*step(n.y,.35)*(1.-end);
  c=mix(c,vec3(.150,.168,.056)*(.75+.5*rag),moss*.50*fine*(1.-.6*dry));

  float soak=at.y-sea+.040*(coarse-.5)+.012*(rag-.5),tall=round_?.190:.092,k=soft+.0015,wet=1.-smoothstep(tall-k,tall+k,soak);
  c=mix(c,silver*1.24,.55*(1.-smoothstep(tall+.013-k,tall+.013+k,soak))*(1.-wet)*smoothstep(.36,.42,slow)*(1.-dry));
  wet*=1.-dry; c=mix(c,c*vec3(.50,.52,.53),wet); float weed=1.-smoothstep(tall*.46-k,tall*.46+k,soak+.050*(bnNoise(vec2(s*24.,id))-.5)); c=mix(c,mix(vec3(.022,.034,.022),vec3(.066,.090,.036),smoothstep(.56,.62,rag)),weed*.78*(1.-dry));
  c=mix(c,vec3(.200,.225,.215),near*(1.-smoothstep(.0012,.0030,abs(at.y-sea-.010-.004*(coarse-.5))))*smoothstep(.40,.46,slow)*.7*(1.-dry));
  return c*shade;
}
`;function oh(e,t){let o=e.onBeforeCompile;e.onBeforeCompile=n=>{o.call(e,n),Object.assign(n.uniforms,{uPierSea:t,uWoodTile:ut,uPierLow:On,uPierNone:Lt,uPierHour:Hr}),n.vertexShader=`attribute vec4 oak, oakHalf; varying vec4 vOak, vOakHalf;
`+n.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vOak=oak; vOakHalf=oakHalf;`),n.fragmentShader=`uniform float uPierSea; varying vec4 vOak, vOakHalf;
`+N1+Fr+eg+n.fragmentShader.replace("#include <opaque_fragment>",`outgoingLight=pierWood(vOak,vOakHalf,vSceneNormal,vSceneWorld,uPierSea);
#include <opaque_fragment>`)},e.customProgramCacheKey=()=>"pier-cut-planes"}function nh(e,t){let{geometry:o}=e,{position:n,normal:r}=o.attributes;e.updateWorldMatrix(!0,!1);let a=e.matrixWorld.elements;if(Math.abs(a[1])+Math.abs(a[9])+Math.abs(a[4])+Math.abs(a[6])>.001||a[5]<=0)return;let s=1.538,i=.31,h=s+i,d=0;for(let p=0;p<n.count;p++){let f=n.getY(p)*a[5]+a[13];if(f>h||f<s-.002)continue;let v=n.getX(p)*a[0]+n.getZ(p)*a[8]+a[12],u=n.getX(p)*a[2]+n.getZ(p)*a[10]+a[14],l=s-t(v,u)+.045;if(!(l<=0||l>.61)){if(n.setY(p,n.getY(p)-l*(h-f)/(i*a[5])),r){let b=r.getX(p),y=r.getY(p)/(1+l/i),E=r.getZ(p),g=1/Math.max(1e-4,Math.sqrt(b*b+y*y+E*E));r.setXYZ(p,b*g,y*g,E*g)}d++}}return d&&(n.needsUpdate=!0,r&&(r.needsUpdate=!0),o.boundingBox=null,o.computeBoundingSphere()),d}function ah(e,t,o,n,r,a){let s=e.position,i=e._root3q,h=n.elements,d=s.array,p=i.array;if(!(d instanceof Int16Array&&s.normalized&&p instanceof Int16Array))return()=>null;let f=s.isInterleavedBufferAttribute?s.data.stride:s.itemSize,v=s.offset||0,u=o.x/32767,l=o.y/32767,b=o.z/32767,y=h[0]/32767,E=h[5]/32767,g=h[10]/32767,S=r<=2.04?[2.04]:[1,4,8];function w(m,x,M,_,k,z,c){for(let L=m;L<x;L++){let T=t[L],R=t[L+1];if(T===R)continue;let A=p[T*4+3]*(8/32767);if(!A)continue;let D=h[12]+p[T*4]*y,B=h[13]+p[T*4+1]*E,P=h[14]+p[T*4+2]*g,O=(p[4*T]+32768>>11)*32+(p[4*T+2]+32768>>11),W=M[O];if(!W){W=new Float64Array(2+S.length*4);for(let Z=0;Z<W.length;Z+=2)W[Z]=1/0,W[Z+1]=-1/0;M[O]=W,W.number=_.push(W)-1}c[L-m]=W.number,k[0]=Math.min(k[0],D),k[2]=Math.min(k[2],P),z[0]=Math.max(z[0],D),z[2]=Math.max(z[2],P);let C=0,q=0,$=0,V=0,H=0,N=0;for(let Z=T*f+v,oe=R*f+v;Z<oe;Z+=f){let J=d[Z],re=d[Z+2];C=Math.min(C,J),q=Math.max(q,J),$=Math.min($,re),V=Math.max(V,re);let X=d[Z+1];H=Math.min(H,X),N=Math.max(N,X)}let I=l*Math.min(1,A);W[0]=Math.min(W[0],B+H*I),W[1]=Math.max(W[1],B+N*I);for(let Z=0;Z<S.length;Z++){let oe=Math.min(A,S[Z]),J=2+Z*4;W[J]=Math.min(W[J],D+C*u*oe),W[J+1]=Math.max(W[J+1],D+q*u*oe),W[J+2]=Math.min(W[J+2],P+$*b*oe),W[J+3]=Math.max(W[J+3],P+V*b*oe)}}}return(m,x)=>{let M=[],_=S.map(()=>[]),k=[1/0,0,1/0],z=[-1/0,0,-1/0],c=new Uint16Array(x-m);w(m,x,[],M,k,z,c);for(let L of M)for(let T=0;T<S.length;T++){let R=new Je,A=2+T*4;R.min.set(L[A]-.39,L[0]-.19,L[A+2]-.39),R.max.set(L[A+1]+.39,L[1]+.02,L[A+3]+.39),_[T].push(R)}return{min:k,max:z,groups:_,knobs:a,tileOf:c}}}var rh=e=>/^WEB_island_mat$|^WEB_HM_shore_/.test(e.material.name)||/^path_|step_stone$/.test(e.name),sh={path_shale:.08,path_grass:.07,rod_fittings:.08},rs=[],la=new Mo;function ih(e){return rs.length=0,e.traverse(t=>{t.isMesh&&(sh[t.name]||t.userData.within)&&rs.push(t)}),rs}function J0(e,t,o){let n=e.geometry;return n.boundingSphere||n.computeBoundingSphere(),la.copy(n.boundingSphere).applyMatrix4(e.matrixWorld),e.userData.within?Math.hypot(la.center.x-t.x,la.center.z-t.z)-la.radius>e.userData.within:la.center.distanceTo(t)-la.radius>sh[e.name]*o}function lh(e,t,o,n=()=>null,r=()=>[],a=null,s=()=>null,i=()=>null){let h=new Le,d=new Ut,p=[],f=new Le,v=new Ut,u=new K,l=new Me,b=0,y=[];function E(z,c,L,T){let R=y[b-1]||={at:new Le().makeScale(0,0,0),look:null,block:null,bank:null,n:0};return c&&R.look&&R.at.equals(z)&&R.block===L&&R.bank===T&&(!L||L.solid)||(R.n++,R.at.copy(z),R.look=c,R.block=L,R.bank=T),R.n}let g=ti(new Le),S=new Map;function w(z,c){if(!z||!c)return z||c||null;let L=S.get(c);return(!L||L.bank!==z)&&S.set(c,L={bank:z,hides:T=>z.hides(T)||c.hides(T)}),L}function m(){for(;p.length;)p.pop().isolaOccluded=!1}function x(z,c=!1){if(a)for(let L of a.bodies)L.mesh.isolaRanges=!c&&z>0&&L.shown?.[z-1]||null;for(let L of t)L.mesh.isolaRanges=z>0&&L.runs?.[z-1]?.live?L.runs[z-1]:null}let M=e.onBeforeRender,_=e.onAfterShadows,k=e.onAfterRender;return e.onBeforeRender=function(z,c,L){M.apply(this,arguments),b++;let T=o.bladeView!==!1&&!o.lodRangeOff&&L.isPerspectiveCamera&&!L.isArrayCamera;T&&d.setFromProjectionMatrix(h.multiplyMatrices(L.projectionMatrix,L.matrixWorldInverse));let R=T&&o.houseHides!==!1?n(L):null,A=T&&o.bankHides!==!1?i(L):null,D=w(A,R),B=o.bankBodies!==!1&&A?.things||null,P=T&&a?s(L):null,O=E(h,T,R,A);for(let q of t){let{mesh:$,c:V,width:H}=q;if(!V.cells)continue;let N=(q.runs||=[])[b-1]||={starts:new Int32Array(V.cells.first.length),counts:new Int32Array(V.cells.first.length),count:0,live:!1};if(N.live=!o.lodRangeOff,!N.live||!$.visible||$.isolaOccluded)continue;let I=V.cells.groups[H];(N.sight!==O||N.boxes!==I||N.culled!==$.frustumCulled||!wu(N.pass,q.pass))&&(bu(q,I,T&&$.frustumCulled?d:null,$.frustumCulled?D:null,N),N.sight=O,N.boxes=I,N.culled=$.frustumCulled,N.pass=q.pass),!N.count&&T&&$.frustumCulled&&($.isolaOccluded=!0,p.push($))}let W=null;if(a)for(let q of a.bodies){let{mesh:$}=q,V=q.shown||=[];T&&q.frame&&q.frame!==W&&(W=q.frame,v.setFromProjectionMatrix(f.copy(q.frame).invert().premultiply(h)),z?.getDrawingBufferSize&&o.roomLevels!==!1?(u.setFromMatrixPosition(L.matrixWorld).applyMatrix4(q.frame),u.grain=Su.px/(.5*L.projectionMatrix.elements[5]*z.getDrawingBufferSize(l).y)):u.grain=0),T&&$.userData.early&&$.visible&&$.onBeforeRender(z,c,L);let H=T&&o.bodyRuns!==!1&&$.visible&&!$.isolaOccluded?a.pass(q,b-1,q.frame?v:d,q.indoors?P:w(q.frame||rh($)?null:B,q.house&&R?.solid?o.houseSelf===!1?null:R.self||null:R),q.frame?u:null,P||R&&!R.solid?0:O):null;V[b-1]=H,H&&!H.count&&($.isolaOccluded=!0,p.push($))}if(T&&rs.length&&z?.getDrawingBufferSize&&o.faint!==!1){u.setFromMatrixPosition(L.matrixWorld);let q=.5*Math.abs(L.projectionMatrix.elements[5])*(z.getRenderTarget()?.height||z.getDrawingBufferSize(l).y);for(let $ of rs)$.visible&&!$.isolaOccluded&&J0($,u,q)&&($.isolaOccluded=!0,p.push($))}let C=w(B,R?.solid?R:null);if(C)for(let{mesh:q,drift:$}of r())(C===R||!rh(q))&&q.visible&&!q.isolaOccluded&&q.geometry.boundingBox&&C.hides(g.local(q,$))&&(q.isolaOccluded=!0,p.push(q));x(b,!0)},e.onAfterShadows=function(){m(),x(b),_&&_.apply(this,arguments)},e.onAfterRender=function(){k&&k.apply(this,arguments),b=Math.max(0,b-1),x(b)},()=>{m(),b=0,x(0)}}var tg=e=>e!==0&&(e&1)===0,ch=(e,t)=>e?t?Math.max(2,e&-2):e|1:0,fh=(e,t,o)=>(e===4||e===6)&&t.length===(e-2)*3&&o.startsWith(t.join()+",");function uh(e,t,o,n,r,a){if(e.getY(t+o-1)===e.getY(t)&&e.getX(t+o-1)===e.getX(t))return 0;let s=n+Math.min(e.getY(t),e.getY(t+1))*a.y-r;if(!(s>.05&&s<.8))return 0;for(let i=t;i<t+2;i++)e.setY(i,e.getY(i)-(s+.02)/a.y);return s}function mh(e,t,o,n,r){let a=1/0,s=-1/0;for(let h=t;h<t+o;h++){let d=e.getY(h);d<a&&(a=d),d>s&&(s=d)}let i=n+a*r;return i>.03&&i<1&&(s-a)*r>.02?i+.02:0}function dh(e,t,o,n,r){if(!(n>.05&&n<1))return 0;let a=1/0,s=-1/0;for(let i=t;i<t+o;i++){let h=e.getY(i);h<a&&(a=h),h>s&&(s=h)}if(n+a*r>.06||(s-a)*r<.02)return 0;for(let i=t;i<t+o;i++)e.setY(i,e.getY(i)+n/r);return n}function ph(e,t,o){let n=r=>Math.max(-32767,Math.min(32767,Math.round(r)));for(let r=0;r<t.length;r++){let a=3*(t[r]+o[r]-2),s=a+3,i=a-6,h=a-3,d=0,p=0;for(let v=0;v<3;v++){let u=e[a+v]+e[s+v]-e[i+v]-e[h+v],l=e[s+v]-e[a+v];d+=u*u/4,p+=l*l}let f=Math.min(.8,.9*Math.sqrt(p)/Math.max(1,Math.sqrt(d)));for(let v=0;v<3;v++){let u=(e[a+v]+e[s+v])/2,l=u+f*(u-(e[i+v]+e[h+v])/2),b=.03*(e[s+v]-e[a+v]);e[a+v]=n(l-b),e[s+v]=n(l+b)}}}var og=.27,ng=.23,ec=.22;function hh(e,t,o,n){let r=0,a=[0,0,0,0];for(let s=o;s<n;){if(!tg(t[s*4+3])){s++;continue}let i=s*3;s+=8;let h=0,d=0,p=!1,f=0,v=0,u=0,l=0,b=0,y=0;for(let m=0;m<4;m++){let x=i+m*6,M=e[x+3]-e[x],_=e[x+4]-e[x+1],k=e[x+5]-e[x+2],z=(e[x]+e[x+3])/2,c=(e[x+1]+e[x+4])/2,L=(e[x+2]+e[x+5])/2;a[m]=Math.sqrt(M*M+_*_+k*k),a[m]>d&&(d=a[m]),m&&(h+=Math.sqrt((z-l)**2+(c-b)**2+(L-y)**2),M*f+_*v+k*u<0&&(p=!0)),f=M,v=_,u=k,l=z,b=c,y=L}if(!h||!p&&d<=og*h&&a[3]<=ec*1.6*d)continue;r++;let E=Math.min(1,ng*h/d),g=0,S=0,w=0;for(let m=0;m<4;m++){let x=i+m*6,M=(e[x+3]-e[x])*g+(e[x+4]-e[x+1])*S+(e[x+5]-e[x+2])*w<0?-1:1,_=M*.5*E*(m===3&&a[3]>ec*d?ec*d/a[3]:1);for(let k=0;k<3;k++){let z=(e[x+k]+e[x+k+3])/2,c=_*(e[x+k+3]-e[x+k]);e[x+k]=Math.round(z-c),e[x+k+3]=Math.round(z+c)}g=e[x+3]-e[x],S=e[x+4]-e[x+1],w=e[x+5]-e[x+2]}}return r}async function vh(e,t,o,n){let r=new Uint32Array(e.count+1),a=new Uint16Array(e.count),s=0;for(let i=0;i<e.count;i++){i&&!(i&16383)&&await n();let h=e.getX(i);r[i+1]=r[i]+h,a[i]=Math.round(t.getX(i)*65535),(!o||a[i]<32768||a[i]===65535)&&(s+=h)}return{fileStart:r,bph:a,capacity:s}}async function xh(e,t,o,n,r=!1){let a=e.position,s=e.color,i=e._height4;if(Object.keys(e).length!==3||!a?.normalized||!s?.normalized||!i?.normalized||a.itemSize!==3||s.itemSize!==3||i.itemSize!==4||a.data?.stride!==4||s.data?.stride!==4||a.offset||s.offset||i.isInterleavedBufferAttribute||a.count!==s.count||a.count!==i.count||!(a.array instanceof Int16Array&&s.array instanceof Uint8Array&&i.array instanceof Uint8Array))return null;let h=a.array,d=s.array,p=i.array,f=t.length-1,v=t[f],u=r||v===a.count,l=u?h:new Int16Array(3*v),b=u?d:new Uint8Array(4*v);function y(E,g){let S=3*t[E],w=4*t[E];for(let m=E;m<g;m++){let x=4*t[m+1];for(let M=4*o[m];w<x;M+=4)l[S++]=h[M],l[S++]=h[M+1],l[S++]=h[M+2],b[w++]=d[M],b[w++]=d[M+1],b[w++]=d[M+2],b[w++]=p[M]}}for(let E=0;E<f;E+=8192)E&&await n(),y(E,Math.min(E+8192,f));return{position:new we(l.subarray(0,3*v),3,!0),paint(E,g,S){let w=new qf(b.subarray(4*g,4*S),4);E.setAttribute("color",new Ea(w,3,0,!0)),E.setAttribute("_height4",new Ea(w,1,3,!0))}}}var rg=2.823529411764706,ag=2,sg=130,tc=e=>(e=Math.imul(e^e>>>15,739982445),e=Math.imul(e^e>>>12,695872825),((e^e>>>15)>>>0)/4294967296);function gh(e,t,o=0,n=65536){let{nb:r,cnt:a,pat:s,root:i,phase:h,pos:d,hf:p,col:f}=e,v=new Uint32Array(r+1),u=new Map,l=new Map;for(let m=0;m<r;m++)v[m+1]=v[m]+a[m];let b=m=>s[m]*16+a[m],y=(m,x)=>(m+512)*1024+x+512,E=m=>[i[m*3]*1,i[m*3+2]*.68];for(let m=0;m<r;m++)if(h[m]<t){let[x,M]=E(m),_=y(Math.floor(x/256),Math.floor(M/256)),k=u.get(_);k||u.set(_,k=[]),k.push(m),k=l.get(b(m)),k||l.set(b(m),k=[]),k.push(m)}let g=new Float32Array(r);for(let m=0;m<r;m++)if(h[m]<t){let x=255;for(let M=v[m];M<v[m+1];M++)x=Math.min(x,p[M*4]);g[m]=x*rg}let S=(m,x,M)=>{let _=i[m*3+1]*.033,k=Math.floor(x/256),z=Math.floor(M/256),c=0,L=0;for(let T=k-1;T<=k+1;T++)for(let R=z-1;R<=z+1;R++)for(let A of u.get(y(T,R))||[]){if(g[A]>600)continue;let D=i[A*3]*1-x,B=i[A*3+2]*.68-M,P=1/(D*D+B*B+900);c+=P*(i[A*3+1]*.033-g[A]),L+=P}return L?_-c/L:0},w=0;for(let m=0;m<r;m++){if(h[m]<t||h[m]>=n)continue;let[x,M]=E(m),_=tc(o+m),k=tc(o+m+1540483477),z=_*6.283185307179586,c=380+380*k,L=x+c*Math.cos(z),T=M+c*Math.sin(z),R=b(m),A=-1,D=1/0,B=Math.floor(L/256),P=Math.floor(T/256),O=S(m,x,M);if(O>sg)continue;for(let N=0;N<=3&&(N-1)*256<D;N++)for(let I=B-N;I<=B+N;I++)for(let Z=P-N;Z<=P+N;Z++)if(Math.max(Math.abs(I-B),Math.abs(Z-P))===N)for(let oe of u.get(y(I,Z))||[]){if(b(oe)!==R)continue;let J=Math.hypot(i[oe*3]*1-L,i[oe*3+2]*.68-T)+ag*Math.abs(g[oe]-O);J<D&&(D=J,A=oe)}if(A<0){let N=l.get(R);if(!N)continue;A=N[Math.floor(k*N.length)]}let W=(tc(o+m+461845907)-.5)*.9,C=Math.cos(W),q=Math.sin(W),$=v[m]*4,V=v[A]*4,H=a[m]*4;for(let N=0;N<H;N+=4){let I=d[V+N],Z=d[V+N+2];d[$+N]=Math.round(C*I+q*Z),d[$+N+1]=d[V+N+1],d[$+N+2]=Math.round(C*Z-q*I),p[$+N]=p[V+N],f[$+N]=f[V+N],f[$+N+1]=f[V+N+1],f[$+N+2]=f[V+N+2]}w++}return w}var ac="ISOLA_meadow_codec",ig=843271497,nc=11,Fi=1<<nc,yh=1<<23,Ii=64,rc=Ii+88,lg=0,cg=1,fg=11,ug=12,mg=13,dg=14,pg=24,Sh=32,Eh=Sh+128,Mh=Eh+64,kh=Mh+48,wh=kh+8;var bh=e=>e>>>1^-(e&1),hg=255/720,zh=8192,$i=32768,vg=e=>{let t=Math.imul(e^e>>>16^1013904242,73244475);return t=Math.imul(t^t>>>15,739982445),t^=t>>>14,(t>>>8)%65535};function qi(e,t,o){e[t]=o-.5,e[t+1]=o+.5}function Ui(e,t,o,n){return Math.round((o-(e[t]+e[t+1])*.5)*n)}function Gi(e,t,o,n,r){let a=Ui(e,t,o,r),s=o-.5-a*n,i=o+.5-a*n,h=s>e[t]?s:e[t],d=i<e[t+1]?i:e[t+1];return h<d?(e[t]=h,e[t+1]=d,!0):(e[t]=s,e[t+1]=i,!1)}var xg=(e,t)=>e>>t&1&&e>>t+1===0;function oc(e,t,o,n,r,a,s){let i=new Float64Array(2),h=!1;for(let d=0;d<o;d++){if(xg(s,d))continue;if(!h){qi(i,0,e[(t+d)*4+n]),h=!0;continue}let p=e[(t+d)*4+n],f=Ui(i,0,p,a),v=Math.round(f*r+i[0]),u=Math.round(f*r+i[1]);if(p!==v&&(p!==u||u===v)||!Gi(i,0,p,r,a))return 0}return 1}function gg(e,t,o){let n=255;for(let a=0;a<o;a++)e[(t+a)*4]<n&&(n=e[(t+a)*4]);let r=0;for(let a=0;a<o;a++)e[(t+a)*4]===n&&(r|=1<<a);return r}function yg(e,t,o,n){let{nb:r,cnt:a,pat:s,root:i}=o,h=0,d=0,p=0;for(let v=0;v<r;v++){if(n.upTo&&o.phase[v]>=n.upTo)continue;let u=a[v]=e.res(lg,8,a[v]);s[v]=e.res(cg+(u<9?u:9),0,s[v]),h=i[v*3]=e.res(fg,h,i[v*3]),d=i[v*3+1]=e.res(ug,d,i[v*3+1]),p=i[v*3+2]=e.res(mg,p,i[v*3+2])}let f=new Uint32Array(r+1);for(let v=0;v<r;v++)f[v+1]=f[v]+a[v];_h(e,o,n,f,!0),t&&_h(t,o,n,f,!1)}function _h(e,t,o,n,r){let{nb:a,cnt:s,pat:i,phase:h,pos:d,hf:p,col:f}=t,v=e.enc,u=o.w,l=o.cw,b=o.cs,y=[o.step[0],o.step[2],o.step[1]],E=y.map(z=>1/z),g=new Float64Array(24),S=new Float64Array(32),w=new Float64Array(6),m=new Float64Array(3),x=[];for(let z of Object.keys(u)){let c=new Float64Array(256);u[z].forEach((L,T)=>{L&&L.forEach((R,A)=>R.forEach((D,B)=>{c[(T*4+A)*8+B]=D}))}),x[z]=c}let M=128,_=128,k=128;for(let z=0;z<a;z++){if(h[z]<zh!==r)continue;let c=n[z],L=s[z],T=i[z],R=T===0&&L===8?0:1,A=x[T],D=l[T],B=e.res(dg+(L<9?L:9),3,v?gg(p,c,L):0),P=e.res(pg+R,5,v?oc(d,c,L,0,y[0],E[0],B)|oc(d,c,L,1,y[1],E[1],B)<<1|oc(d,c,L,2,y[2],E[2],B)<<2:0),O=0,W=0,C=0,q=!1;for(let H=0;H<L;H++){let N=(c+H)*4,I=B>>H&1,Z=I&&B>>H+1===0,oe=Sh+(R*8+(H<7?H:7))*8;if(Z)d[N]=e.res(oe+6,-O,d[N]),d[N+2]=e.res(oe+6,-C,d[N+2]),d[N+1]=e.res(oe+6,-W,d[N+1]);else{if(H===0)m[0]=0,m[1]=0,m[2]=0;else if(A){let ne=g[0],ce=g[1],Q=g[2],te=H*32;for(let ee=1;ee<H;ee++){let Y=S[ee*4],se=S[ee*4+1],de=S[ee*4+2],he=A[te+ee-1],ue=A[te+8+ee-1];ne+=he*Y-ue*de,Q+=he*de+ue*Y,ce+=A[te+16+ee-1]*se+A[te+24+ee-1]*S[ee*4+3]}m[0]=ne,m[1]=ce,m[2]=Q}else m[0]=g[(H-1)*3],m[1]=g[(H-1)*3+1],m[2]=g[(H-1)*3+2];for(let ne=0;ne<3;ne++){let ce=N+ne;if(q&&P>>ne&1){let Q=y[ne],te=e.res(oe+3+ne,Ui(w,ne*2,m[ne],E[ne]),v?Ui(w,ne*2,d[ce],E[ne]):0),ee=te*Q+w[ne*2],Y=te*Q+w[ne*2+1],se=Math.round(ee),de=Math.round(Y);if(se===de)d[ce]=se;else{let he=(se+.5-ee)/(Y-ee),ue=he<0?0:he>=1?7:Math.floor(he*8);d[ce]=se+e.res(kh+ue,0,d[ce]-se)}}else d[ce]=e.res(oe+ne,Math.round(m[ne]),d[ce])}}let J=d[N],re=d[N+1],X=d[N+2];if(g[H*3]=J,g[H*3+1]=re,g[H*3+2]=X,H){let ne=J-g[0],ce=X-g[2];S[H*4]=ne,S[H*4+1]=re-g[1],S[H*4+2]=ce,S[H*4+3]=Math.sqrt(ne*ne+ce*ce)}I&&(O+=J,W+=re,C+=X),!Z&&(q?(P&1&&Gi(w,0,J,y[0],E[0]),P&2&&Gi(w,2,re,y[1],E[1]),P&4&&Gi(w,4,X,y[2],E[2])):(qi(w,0,J),qi(w,2,re),qi(w,4,X),q=!0))}let $=-1;for(let H=0;H<L;H++){let N=(c+H)*4,I=B>>H&1,Z=Eh+(R*8+(H<7?H:7))*4,oe;if(I&&$>=0)oe=e.res(Z,$,p[N]);else{let J=-1,re=-1;for(let ne=H-1;ne>=0;ne--){let ce=p[(c+ne)*4];if(ce>0&&ce<255){J=ne;break}re<0&&(re=ne)}let X=J>=0?1:2;if(J<0&&(J=re),J>=0){let ne=Math.round(p[(c+J)*4]+hg*(g[H*3+1]-g[J*3+1]));ne=ne<0?0:ne>255?255:ne,oe=e.res(Z+X,ne,p[N])}else oe=e.res(Z+3,0,p[N])}p[N]=oe,I&&$<0&&($=oe)}let V=c*4;for(let H=0;H<L;H++){let N=(c+H)*4,I=R*8+(H<7?H:7),Z=Mh+I*3,oe=D&&D[H],J,re,X;if(H===0)J=_,re=M,X=k;else if(oe){let Y=f[V],se=f[V+1],de=f[V+2],he=oe[0],ue=oe[1],j=oe[2];re=Y+he[H-1],J=se+ue[H-1],X=de+j[H-1];for(let ae=1;ae<H;ae++){let le=V+ae*4;re+=he[ae-1]*(f[le]-Y),J+=ue[ae-1]*(f[le+1]-se),X+=j[ae-1]*(f[le+2]-de)}}else re=f[N-4],J=f[N-3],X=f[N-2];let ne=e.res(Z+1,Math.round(J),f[N+1]),ce=ne-J,Q=b[I],te=e.res(Z,Math.round(re+Q[0]*ce),f[N]),ee=e.res(Z+2,Math.round(X+Q[1]*ce),f[N+2]);f[N]=te,f[N+1]=ne,f[N+2]=ee,H===0&&(M=te,_=ne,k=ee)}}}function Lh(e){let t=0,o=()=>{let s=0,i=0,h;do h=e[t++],s+=(h&127)*2**i,i+=7;while(h&128);return s},n=new Uint32Array(wh*rc),r=new Uint8Array(wh*Fi),a=o();for(let s=0;s<a;s++){let i=o(),h=o(),d=0,p=0;for(let f=0;f<h;f++){d+=o();let v=o();n[i*rc+d]=v|p<<16,r.fill(d,i*Fi+p,i*Fi+p+v),p+=v}}return{fc:n,lut:r}}var Vi=class{constructor(t,o,n){this.enc=!1,this.fc=t.fc,this.lut=t.lut,this.buf=o,this.p=4,this.x=(o[0]|o[1]<<8|o[2]<<16|o[3]<<24)>>>0,this.bits=n,this.bp=0,this.acc=0,this.nacc=0}raw(t){for(;this.nacc<t;)this.acc|=(this.bits[this.bp++]|0)<<this.nacc,this.nacc+=8;let o=this.acc&(1<<t)-1;return this.acc>>>=t,this.nacc-=t,o}res(t,o){let n=this.x,r=n&Fi-1,a=this.lut[t<<nc|r],s=this.fc[t*rc+a];if(n=(s&65535)*(n>>>nc)+r-(s>>>16),n<yh){let d=this.buf;do n=(n<<8|d[this.p++])>>>0;while(n<yh)}if(this.x=n,a<Ii)return o+bh(a);let i=a-Ii,h=i>>2;return o+bh(((4|i&3)<<h|this.raw(h))+Ii-4)}};function Th(e){let t=e instanceof Uint8Array?e:new Uint8Array(e),o=new DataView(t.buffer,t.byteOffset,t.byteLength);if(o.getUint32(0,!0)!==ig)throw new Error("meadow codec: not a packed meadow (or an older one)");let n=o.getUint32(4,!0),r=JSON.parse(new TextDecoder().decode(t.subarray(8,8+n)));return r.body=8+n,r}function wg(e,t){return{nb:e,nv:t,cnt:new Uint8Array(e),pat:new Uint8Array(e),root:new Int16Array(e*3),phase:new Uint16Array(e),pos:new Int16Array(t*4),hf:new Uint8Array(t*4),col:new Uint8Array(t*4)}}function Ah(e,t,o,n,r,a=!1){let s=wg(o.nb,o.nv);for(let i=0;i<o.nb;i++)s.phase[i]=vg(o.b0+i);return yg(new Vi(e,n.rans,n.bits),r?new Vi(e,r.rans,r.bits):null,s,t),a&&!r&&gh(s,zh,o.b0,a===!0?65536:a),bg(s)}var Rh={position:[4,2,"v"],height:[4,1,"v"],color:[4,1,"v"],root:[4,2,"b"],phase:[2,2,"b"],count:[4,1,"b"],pattern:[4,1,"b"]};function bg(e){let{nb:t}=e,o=new Int16Array(t*4),n=new Uint16Array(t*2),r=new Uint8Array(t*4),a=new Uint8Array(t*4);for(let s=0;s<t;s++)o[s*4]=e.root[s*3],o[s*4+1]=e.root[s*3+1],o[s*4+2]=e.root[s*3+2],n[s*2]=e.phase[s],r[s*4]=e.cnt[s],a[s*4]=e.pat[s];return{position:e.pos.buffer,height:e.hf.buffer,color:e.col.buffer,root:o.buffer,phase:n.buffer,count:r.buffer,pattern:a.buffer}}function sc(e,t,o,n){let r=t instanceof Uint8Array?t:new Uint8Array(t),a=e.body+e.tablesLength+n.a,s={rans:r.subarray(a,a+n.aRans),bits:r.subarray(a+n.aRans,a+n.aRans+n.aBits)},i=null;if(o){let h=o instanceof Uint8Array?o:new Uint8Array(o);i={rans:h.subarray(n.b,n.b+n.bRans),bits:h.subarray(n.b+n.bRans,n.b+n.bRans+n.bBits)}}return{a:s,b:i}}function ic(e,t){return(t instanceof Uint8Array?t:new Uint8Array(t)).subarray(e.body,e.body+e.tablesLength)}async function Dh({o:e,mat:t,name:o,table:n,meshes:r,homeInverse:a,groundY:s,ground:i,footprint:h,half:d,maxWidth:p,knobs:f,rootQuant:v,windify:u,breathe:l,expanded:b}){let y=e.geometry,E=n.geometry||n.children[0]?.geometry,g=y.userData||{};Mt({type:"stage",stage:"expanding"});let S=g.patterns||[],w={root:E.attributes.position,col:E.attributes.color||null,ph:E.attributes._phase,cnt:E.attributes._count,pat:E.attributes._pattern},m=!!y.attributes.color,x=w.root.count,M=y.attributes.position.count,_=performance.now();n.updateWorldMatrix(!0,!1);let k=(n.geometry?n:n.children[0]).matrixWorld,z=new K,c=Uint16Array.from({length:x},(j,ae)=>w.pat.getX(ae)),L=S.map(j=>j.join()===ei),T=S.map(j=>j.length/3),R=S.map(j=>j.join()===ei?d?vu:hu:j),A=lu(y,e.scale,a,i,h),D=d,{fileStart:B,bph:P,capacity:O}=await vh(w.cnt,w.ph,D,l),W=new Int16Array(O*4),C=m?null:new Uint8Array(O*3),q=new Uint16Array(O),$=0,V=S.map(j=>fh(Math.max(...j)+1,j,ei)),H=[],N=[],I=new Uint32Array(x+1),Z=new Float32Array(x*3);for(let j=0;j<x;j++){(j&16383)===0&&j&&await l({type:"stage",stage:"expanding",frac:.6*j/x});let ae=Math.round(w.root.getX(j)*32767),le=Math.round(w.root.getY(j)*32767),ke=Math.round(w.root.getZ(j)*32767);z.set(ae,le,ke).divideScalar(32767).applyMatrix4(k),Z[j*3]=z.x,Z[j*3+1]=z.y,Z[j*3+2]=z.z;let ye=B[j+1]-B[j],Pe=P[j];if(I[j]=$,P[j]=Pe===65535?0:Pe,D&&P[j]>=$i)continue;let Ae=A(z.x,z.y,z.z,B[j],ye,P[j]/65535),De=Ae?ye:D?0:ye&1;if(!De)continue;let _e=Ae?iu(z.x,z.y,z.z,a,s,y.attributes.position,B[j],e.scale):0;Ae&&!V[c[j]]&&(_e-=mh(y.attributes.position,B[j],ye,z.y+_e-s(z.x,z.z),e.scale.y)),Ae&&V[c[j]]&&(H.push($),N.push(ye),uh(y.attributes.position,B[j],ye,z.y,s(z.x,z.z),e.scale)),Ae&&(_e-=dh(y.attributes.position,B[j],ye,z.y+_e-s(z.x,z.z),e.scale.y));let Se=le+Math.round(_e*(32767/k.elements[5])),tt=ch(Ae,ye===8&&L[c[j]]);for(let $e=0;$e<De;$e++){let Xe=($+$e)*4;W[Xe]=ae,W[Xe+1]=Se,W[Xe+2]=ke,W[Xe+3]=tt,q[$+$e]=Pe}if(C){let $e=Math.round(w.col.getX(j)*255),Xe=Math.round(w.col.getY(j)*255),Gt=Math.round(w.col.getZ(j)*255);for(let bt=0;bt<De;bt++)C[($+bt)*3]=$e,C[($+bt)*3+1]=Xe,C[($+bt)*3+2]=Gt}$+=De}I[x]=$,B[x]!==M&&console.warn("meadow repack: vertex count mismatch",B[x],M);let oe=j=>I[j+1]>I[j]&&W[I[j]*4+3]!==0;{let j=new K,ae=new Ct,le=new K;k.decompose(j,ae,le),Math.abs(ae.w)<.9999&&console.warn("meadow repack: the table node is rotated; roots will be off"),v.c.value.copy(j),v.h.value.copy(le)}y.attributes._height&&!y.attributes._height4&&(y.setAttribute("_height4",y.attributes._height),y.deleteAttribute("_height"));let J={},re=j=>{let ae=j.isInterleavedBufferAttribute?j.data.array:j.array,le=j.itemSize,ke=j.isInterleavedBufferAttribute?j.data.stride:le,ye=j.isInterleavedBufferAttribute?j.offset:0,Pe=new ae.constructor($*le);for(let Ae=0;Ae<x;Ae++){let De=I[Ae+1]-I[Ae];if(!De)continue;let _e=I[Ae]*le,Se=B[Ae]*ke+ye;for(let tt=0;tt<De;tt++,_e+=le,Se+=ke)for(let $e=0;$e<le;$e++)Pe[_e+$e]=ae[Se+$e]}return new we(Pe,le,j.normalized)},X=await xh(y.attributes,I,B,l,!D);if(X){J.position=X.position,ph(X.position.array,H,N);for(let j=0;j<x;j+=32768)hh(X.position.array,W,I[j],I[Math.min(x,j+32768)]),await l()}else for(let[j,ae]of Object.entries(y.attributes))J[j]=$<M?re(ae):ae;D&&await l(),J._root3q=new we(W.subarray(0,$*4),4,!0),J._phase=new we(q.subarray(0,$),1,!0),C&&(J.color=new we(C.subarray(0,$*3),3,!0));let ne=(j,ae,le)=>j.isInterleavedBufferAttribute?new Ea(j.data,j.itemSize,j.offset+ae*j.data.stride,j.normalized):new we(j.array.subarray(ae*j.itemSize,le*j.itemSize),j.itemSize,j.normalized),ce=E.userData||{},Q=ah(J,I,e.scale,k,p,f),te=ce.bladeChunks&&ce.bladeChunks.length?ce.bladeChunks:[{bladeStart:0,bladeCount:x}],ee=(j,ae)=>z.set(j[ae],j[ae+1],j[ae+2]).divideScalar(32767).applyMatrix4(k).toArray().map(Math.fround),Y=(j,ae,le)=>{if(!j.runs)return se(ae,le);let ke=Math.ceil(j.bladeCount/4),ye=j.runs.slice(Math.floor((ae-j.bladeStart)/ke),Math.ceil((le-j.bladeStart)/ke)),Pe=ye.map(De=>ee(De,0)),Ae=ye.map(De=>ee(De,3));return{min:[0,1,2].map(De=>Math.min(...Pe.map(_e=>_e[De]))),max:[0,1,2].map(De=>Math.max(...Ae.map(_e=>_e[De])))}};function se(j,ae){let le=1/0,ke=1/0,ye=1/0,Pe=-1/0,Ae=-1/0,De=-1/0;for(let _e=j*3;_e<ae*3;_e+=3){let Se=Z[_e],tt=Z[_e+1],$e=Z[_e+2];le=Math.min(le,Se),ke=Math.min(ke,tt),ye=Math.min(ye,$e),Pe=Math.max(Pe,Se),Ae=Math.max(Ae,tt),De=Math.max(De,$e)}return{min:[le,ke,ye],max:[Pe,Ae,De]}}let de=[];for(let j=0;j<te.length;j++){let ae=te[j],le=ae.bladeStart+ae.bladeCount,{min:ke,max:ye}=Y(ae,ae.bladeStart,le),Pe=ae.max?[0,1,2].map(Se=>Math.max(ae.max[Se]-ye[Se],ke[Se]-ae.min[Se],0)):[1,1,1],Ae=Math.ceil(ae.bladeCount/4),De=D?I:B,_e=ae.bladeStart;for(;_e<le;){let Se=_e,tt=0;for(;Se<le&&Se-_e<Ae;){let G=De[Se+1]-De[Se];if(tt+G>65535)break;tt+=G,Se++}Se===_e&&(Se=_e+1);let $e=1048576,Xe=Q(_e,Se),{tileOf:Gt}=Xe,bt=new Float64Array(Se-_e),Wt=0,Ot=0,tr=0;for(let G=_e;G<Se;G++)oe(G)&&(bt[Wt++]=(Gt[G-_e]*65536+P[G])*$e+(G-_e),Ot+=T[c[G]]||0,tr+=R[c[G]]?.length||0);bt.subarray(0,Wt).sort();let rn=new Uint16Array(Ot*3+tr),Io=new Float32Array(Wt),Ar=new Uint32Array(Wt),an=new Uint32Array(Wt),Rr=Ot*3,ba=I[_e],Ss=I[Se],Es=0,Ms=0,ks=Rr;Xe.first=new Uint32Array(Xe.groups[0].length+1).fill(Wt),delete Xe.tileOf;for(let G=0;G<Wt;G++){let fe=_e+bt[G]%$e,ve=P[fe];for(;Ms<=Gt[fe-_e];)Xe.first[Ms++]=G;let ze=S[c[fe]],We=I[fe]-ba;for(let at=0;at<ze.length;at++)rn[Es++]=We+ze[at];Io[G]=Math.fround(ve/65535),Ar[G]=Es;let je=R[c[fe]];for(let at=0;at<je.length;at++)rn[ks++]=We+je[at];an[G]=ks}let{min:F,max:U}=Y(ae,_e,Se);for(let G=0;G<3;G++)F[G]-=Pe[G],U[G]+=Pe[G];de.push({vA:ba,vB:Ss,index:rn,min:F,max:U,lodR1:Io,lodEnd:Ar,slimEnd:an,whole:Rr,cells:Xe}),_e=Se}await l({type:"stage",stage:"expanding",frac:.6+.4*(j+1)/te.length})}n.removeFromParent(),E.dispose(),b(),console.info(`meadow repack: ${x} blades, ${$+" of "+M+(D?" verts (phone: half the blades)":" verts")}, ${S.length} patterns, ${de.length} sub-chunks (uint16) expanded in ${(performance.now()-_).toFixed(0)} ms`),e.updateWorldMatrix(!0,!1);let he=new K;e.matrixWorld.decompose(new K,new Ct,he),t.vertexColors=!0,t.needsUpdate=!0,u(t,"blade",!0,he.toArray(),!0,!0,!0);let ue=[];de.forEach((j,ae)=>{let le=new qe;for(let[Pe,Ae]of Object.entries(J))le.setAttribute(Pe,ne(Ae,j.vA,j.vB));X&&X.paint(le,j.vA,j.vB),le.setIndex(new we(j.index,1)),j.index=null;let ke=new Je;ke.min.set(...j.min).divide(e.scale),ke.max.set(...j.max).divide(e.scale),le.boundingBox=ke,le.boundingSphere=ke.getBoundingSphere(new Mo),le.userData=y.userData;let ye;ae===0?(ye=e,e.geometry=le):(ye=new Te(le,e.material),ye.name=e.name+"_c"+ae,ye.userData=e.userData,ye.castShadow=e.castShadow,ye.receiveShadow=e.receiveShadow,e.parent.add(ye),ye.position.copy(e.position),ye.quaternion.copy(e.quaternion),ye.scale.copy(e.scale),r.push(ye)),ue.push(ye),pn.push({mesh:ye,c:j})}),y.dispose(),console.info(`blades: ${ue.length} frustum-culled sub-chunks`),e.userData.keepPainted=!0,e.userData.shadowRole={material:o,cast:!1,receive:!0,response:"meadow"}}var as=-3.52,Bh=.812,ji=.28,_g=.015,{abs:Sg,floor:Nh,max:Eg,min:Hh,round:Wh}=Math;function Mg(e){let t=Tt.x[0]+.12,o=Tt.x[1]-.12,n=Hh(as-Tt.z[0],Tt.z[1]-as)-.12,r=Wh((o-t)/ji),a=Wh((n-.06)/ji),s=new K,i=[],h=[],d=[0,1].map(()=>new Float32Array((r+1)*(a+1)).fill(1/0));for(let[p,f]of e)for(let v=0;v<p.count;v++){s.fromBufferAttribute(p,v).applyMatrix4(f);let u=Sg(s.z-as),l=Nh((s.x-t)/ji),b=Nh((u-.06)/ji),y=s.y+Bh*u,E=d[s.z>as?1:0];for(let g of[l,l+1])for(let S of[b,b+1])g>=0&&g<=r&&S>=0&&S<=a&&(E[S*(r+1)+g]=Hh(E[S*(r+1)+g],y))}return d.forEach((p,f)=>{let v=i.length/3,u=0;for(let l of p)l<1/0&&(u=Eg(u,l));if(u)for(let l=0;l<=a;l++)for(let b=0;b<=r;b++){let y=p[l*(r+1)+b],E=.06+(n-.06)*l/a;if(i.push(t+(o-t)*b/r,(y<1/0?y:u-.25)-Bh*E-_g,as+(f?E:-E)),b&&l){let g=v+l*(r+1)+b;h.push(g,g-1,g-r-1,g-1,g-r-2,g-r-1)}}}),{pos:i,index:h}}function Oh(e,t,o){let n=new Le().copy(o.matrixWorld).invert(),r=[];e.traverse(d=>{let p=d.material?.name,f=d.isMesh&&d.geometry.attributes.position;f&&(p===t.materials.roofPaint1||p===t.materials.roofPaint2)&&(f.array||f.data?.array)&&(d.updateWorldMatrix(!0,!1),r.push([f,n.clone().multiply(d.matrixWorld)]))});let{pos:a,index:s}=Mg(r);if(!s.length)return null;let i=new qe;i.setAttribute("position",new pt(a,3)),i.setAttribute("normal",new pt(a.map((d,p)=>p%3===1?1:0),3)),i.setIndex(s);let h=new Te(i,new Ft({color:3809557,side:ft}));return h.name="The boards under the tiles",h.userData.houseWarp=h.userData.keepPainted=!0,o.add(h),h}var kg=({planes:e},{min:t,max:o})=>!!e&&e.every(({normal:{x:n,y:r,z:a},constant:s})=>n*(n>0?t.x:o.x)+r*(r>0?t.y:o.y)+a*(a>0?t.z:o.z)+s>=1e-6),lc=128,Ih=2400,Ph=2;function zg(e,t=Ih){let o=e.geometry,n=o?.attributes.position,r=e.material;return!!(e.isMesh&&!e.isSkinnedMesh&&!e.isInstancedMesh&&!e.isBatchedMesh&&!o.isInstancedBufferGeometry&&e.frustumCulled&&!Array.isArray(r)&&!o.groups.length&&!o.morphAttributes.position&&!o.userData.dynamic&&!e.userData.dynamic&&n&&!n.isGLBufferAttribute&&(n.isInterleavedBufferAttribute?n.data.array:n.array)&&(!o.index||o.index.array)&&(o.index?o.index.count:n.count)>=t*3)}var Lg=new Le;function Ch(e,t,o,n=e.geometry.attributes.position,r=null){let a=(r?Lg.multiplyMatrices(r,e.matrixWorld):e.matrixWorld).elements,s=t?t.length:n.count,i=n.isInterleavedBufferAttribute?n.data.array:n.array,h=n.isInterleavedBufferAttribute?n.data.stride:n.itemSize,d=n.offset||0,p=n.normalized?i instanceof Int16Array?1/32767:i instanceof Uint16Array?1/65535:i instanceof Int8Array?1/127:1/255:1,f=[];for(let v=0;v<s;v+=lc*3){let u=new Je,{min:l,max:b}=u;for(let y=v,E=Math.min(s,v+lc*3);y<E;y++){let g=(t?t[y]:y)*h+d,S=i[g]*p,w=i[g+1]*p,m=i[g+2]*p,x=a[0]*S+a[4]*w+a[8]*m+a[12],M=a[1]*S+a[5]*w+a[9]*m+a[13],_=a[2]*S+a[6]*w+a[10]*m+a[14];x<l.x&&(l.x=x),x>b.x&&(b.x=x),M<l.y&&(l.y=M),M>b.y&&(b.y=M),_<l.z&&(l.z=_),_>b.z&&(b.z=_)}f.push(u.expandByScalar(o))}return f}function qh(){let e=[],t=new WeakSet,o=[],n={};function r(f,v=.02,u=!1){if(t.has(f)||!zg(f,u||f.userData.houseWarp?1:Ih))return null;t.add(f),f.updateWorldMatrix(!0,!1);let l=f.geometry,b=new Map,y=f.matrixWorld.clone(),E=u?.isMatrix4?o.find(S=>S.equals(u))||o[o.push(u.clone())-1]:null;for(let S of new Set([l.index,f.userData.lod?.near,f.userData.lod?.far,...(f.userData.lod?.fine||[]).map(w=>w.index)])){if(S===void 0||S&&!S.array)continue;let w=Ch(f,S?S.array:null,v,void 0,E),m=new Je;for(let x of w)m.union(x),E&&(x.room=!0,x.slack=Math.max(0,v-.02));b.set(S||n,{boxes:w,all:m,bytes:S?S.array.BYTES_PER_ELEMENT:1,count:S?S.count:l.attributes.position.count})}let g={mesh:f,g:l,at:y,levels:b,runs:[],stray:v,indoors:!!u,frame:E,house:!!f.userData.houseWarp,own:f.onBeforeRender!==Br.prototype.onBeforeRender&&!f.userData.early,most:Math.max(...[...b.values()].map(S=>S.boxes.length))};return e.push(g),g}function a(f,v=null){let u=e.find(E=>E.mesh===f),l=f.userData.lod,b=f.geometry.attributes.position;if(!u||!l||!u.at.equals(f.matrixWorld))return;let y=v?{array:v,itemSize:3,count:v.length/3}:b;if(y.isInterleavedBufferAttribute?y.data.array:y.array){for(let E of[l.near,l.far,...(l.fine||[]).map(g=>g.index)])if(E?.array&&!u.levels.has(E)){let g=Ch(f,E.array,u.stray,y,u.frame),S=new Je;for(let w of g)S.union(w),u.frame&&(w.room=!0,w.slack=Math.max(0,u.stray-.02));u.levels.set(E,{boxes:g,all:S,bytes:E.array.BYTES_PER_ELEMENT,count:E.count}),g.length>u.most&&(u.most=g.length,u.runs.length=0)}}}function s(f,v,{whole:u,ranges:l,boxes:b,levels:y},E){let g=e.find(m=>m.mesh===f);if(!g||!g.frame||g.own||!g.levels.has(f.geometry.index))return!1;let S=[],w=new Je;for(let m=0;m<b.length;m+=6){let x=new Je;x.min.fromArray(b,m),x.max.fromArray(b,m+3),x.expandByScalar(g.stray),x.room=!0,x.slack=Math.max(0,g.stray-.02),S.push(x),w.union(x)}return g.levels.set(v,{boxes:S,all:w,bytes:v.array.BYTES_PER_ELEMENT,count:u,ranges:l,levels:y,errors:E}),S.length>g.most&&(g.most=S.length,g.runs.length=0),f.geometry.setIndex(v),f.geometry.setDrawRange(0,u),!0}let i={starts:new Int32Array(1),counts:new Int32Array(1),count:0,drawn:0};function h(f,v,u,l,b=null,y=0){let{mesh:E,g,at:S}=f,w=E.geometry===g?f.levels.get(g.index||n):null;if(!w||!E.frustumCulled||!S.equals(E.matrixWorld))return null;let{count:m}=w,x=f.runs[v]||={starts:new Int32Array(f.most),counts:new Int32Array(f.most),count:0,drawn:0},M=Math.max(0,g.drawRange.start),_=Math.min(m,M+g.drawRange.count),k=b?b.grain:0;return y&&x.sight===y&&x.level===w&&x.block===l&&x.grain===k&&x.from===M&&x.upto===_?x.said:(x.sight=y,x.level=w,x.block=l,x.grain=k,x.from=M,x.upto=_,x.said=d(f,w,x,u,l,b,M,_))}function d(f,v,u,l,b,y,E,g){let{boxes:S,bytes:w}=v;if(u.count=u.drawn=0,!l.intersectsBox(v.all))return u;let m=kg(l,v.all);if(b?.apart?.(v.all)&&(b=null),f.own)return S.some(z=>(m||l.intersectsBox(z))&&!(b&&b.hides(z)))?null:i;if(v.ranges){let{ranges:z,levels:c,errors:L}=v,T=0,R=-1;for(let A=0;A<S.length;A++){let D=S[A];if(!(m||l.intersectsBox(D))||b&&b.hides(D))continue;let B=0;if(y){let W=Math.max(D.min.x-y.x,0,y.x-D.max.x),C=Math.max(D.min.y-y.y,0,y.y-D.max.y),q=Math.max(D.min.z-y.z,0,y.z-D.max.z),$=Math.sqrt(W*W+C*C+q*q)*y.grain;for(;B<L.length&&L[B]<=$;)B++}let P=z[(A*c+B)*2],O=z[(A*c+B)*2+1];O&&(P===R?u.counts[T-1]+=O:(u.starts[T]=P*w,u.counts[T++]=O),R=P+O,u.drawn+=O)}return u.count=T,u}let x=lc*3,M=0,_=-Ph-2,k=0;for(let z=Math.floor(E/x),c=Math.min(S.length,Math.ceil(g/x));z<c;z++){if(!(m||l.intersectsBox(S[z]))||b&&b.hides(S[z]))continue;let L=Math.max(E,z*x),T=Math.min(g,(z+1)*x);M&&z-_<=Ph+1?u.counts[M-1]+=T-k:(u.starts[M]=L*w,u.counts[M++]=T-L),_=z,k=T}u.count=M;for(let z=0;z<M;z++)u.drawn+=u.counts[z];return u}return{add:r,boxesNow:f=>e.find(u=>u.mesh===f&&!u.frame)?.levels.get(f.geometry.index||n)?.boxes||null,has:f=>e.some(v=>v.mesh===f),levelsOf:a,graded:s,pass:h,bodies:e}}var Fh={path_shale:.3,"The log store":.05,"The garden tools":.05,"The boat gear":.05,path_grass:1,wall_grass:1,front_border:1};function ss(e,t){if(!e.isMesh)return 0;if(e.name.startsWith("seedheads_")||e.name.startsWith("reedbed_"))return 1;if(Fh[e.name])return Fh[e.name];let o=e.material?.name||"";return e.userData.houseWarp?.22:o===t.materials.pier||o==="WEB_island_mat"?.15:e.name.includes(t.substrings.bench)?.06:0}var{PI:jn,abs:Gh,asin:Uh,atan2:Vh,cos:Tg,floor:$h,hypot:jh,max:gr,min:ca,sin:Ag,tan:Kh}=Math,cc=.5*jn/180,fc=.4,Rg=.3,Xh=3200,Yh=-.4,Zh=.3;function Qh(e){let{N:t,x0:o,z0:n,cw:r,ch:a,h:s}=e,i=new Float32Array(t*t).fill(-9);for(let p=0;p<t-1;p++)for(let f=0;f<t-1;f++){let v=p*t+f;i[v]=ca(s[v],s[v+1],s[v+t],s[v+t+1])}let h=o+t*r,d=n+t*a;return function(f,v){let u=f.matrixWorld.elements,l=f.projectionMatrixInverse.elements,b=u[12],y=u[13],E=u[14],g=Vh(-u[10],-u[8]),S=0,w=0,m=-jn/2,x=jn/2;if(!(y>1))return!0;for(let L=0;L<16;L++){let T=L%4/2-1,R=[T,1,-T,-1][L>>2],A=[-1,T,1,-T][L>>2],D=l[0]*R+l[8]*1+l[12],B=l[5]*A+l[9]*1+l[13],P=u[0]*D+u[4]*B-u[8],O=u[1]*D+u[5]*B-u[9],W=u[2]*D+u[6]*B-u[10],C=Uh(O/jh(P,O,W));if(Gh(C)>1.35)return!0;let q=Vh(W,P)-g;q>jn&&(q-=2*jn),q<-jn&&(q+=2*jn),S=ca(S,q),w=gr(w,q),m=gr(m,C),x=ca(x,C)}if(Gh(Uh(-u[9]))>1.2||w-S>jn)return!0;if(x=gr(x-.06,-1.5),m+=.06,S-=cc,w+=cc,x>=0)return!1;let M=gr(0,(y-Zh)/Kh(-x)-fc),_=m<-.002?ca(Xh,(y-Yh)/Kh(-m)):Xh,k=-1,z=0,c=0;for(let L=g+S;;L+=cc){let T=Tg(L),R=Ag(L),A=M;for(;A<_;A+=fc){let B=b+T*A,P=E+R*A;if(B<o||P<n||B>=h||P>=d||!(i[gr(0,$h((P-n)/a-.5))*t+gr(0,$h((B-o)/r-.5))]>Rg))break}let D=A<_?gr(.1,A-fc):_;if(k>=0&&(D<_||k<_)){if(!v)return!0;let B=ca(D,k);for(let P of[Yh,Zh])for(let O of[B,_])for(let[W,C]of[[T,R],[z,c]]){if(!v.through(b+W*O,P,E+C*O))return!0;let q=ca(1,2*f.near/jh(O,P-y));if(v.through(b+W*O*q,y+(P-y)*q,E+C*O*q))return!0}}if(k=D,z=T,c=R,L>g+w)return!1}}}var{abs:Ki,atan2:Xi,ceil:t2,cos:uc,floor:is,max:fa,min:Jh,PI:mc,sin:dc,sqrt:o2}=Math,Yi=(e,t)=>o2(e*e+t*t),po=300,ua=.5,Dg=84,Kn=t2(Dg/ua),Bg=.06,Ng=.1,pc=.06,e2=.2,Hg=0;function n2(e,t=.02){let{N:o,x0:n,z0:r,cw:a,ch:s,h:i}=e,h=new Float32Array(po*Kn),d=new Float32Array(po),p=NaN,f=0,v=0,u=0,l=2*mc/po,b=0,y=!0,E=0,g=new Float64Array(o*o).fill(-9);for(let c=0;c<o-1;c++)for(let L=0;L<o-1;L++){let T=c*o+L;g[T]=Jh(i[T],i[T+1],i[T+o],i[T+o+1])}let S=new Float64Array(Kn),w=new Float64Array(Kn),m=new Int32Array(po);function x(c){m[c]=E;let L=o-1,T=t+Bg,R=uc(u+c*l),A=dc(u+c*l),D=-1/0,B=y,P=0;for(let O=0,W=c*Kn;O<Kn;O++,W++){let C=S[O],q=is((p+R*C-n)/a-.5),$=is((v+A*C-r)/s-.5),V=q<0||$<0||q>=L||$>=L?-9:g[$*o+q];if(V<T)D=-1/0,B=!1;else{let H=(V-Ng-f)/w[O];H>D&&(D=H),B&&(P=w[O])}h[W]=D}d[c]=P}function M(c){if(!(c.y<t-.2))return!1;if(Ki(c.x-p)+Ki(c.y-f)+Ki(c.z-v)<pc)return!0;p=c.x,f=c.y,v=c.z,E=++Hg;let L=n+o*a,T=r+o*s;if(b=is(Yi(fa(n-p,0,p-L),fa(r-v,0,v-T))/ua)*ua,y=b<4,u=-mc,l=2*mc/po,!y){let R=Xi((r+T)/2-v,(n+L)/2-p),A=uc(R),D=dc(R),B=0;for(let P of[n-p,L-p])for(let O of[r-v,T-v])B=fa(B,Ki(Xi(A*O-D*P,A*P+D*O)));u=R-B,l=2*B/(po-1)}for(let R=0;R<Kn;R++)S[R]=b+(R+.5)*ua,w[R]=b+(R+1)*ua;return!0}function _(c){return c.bank>>1!==E&&(c.bank=E*2+(z(c)?1:0)),(c.bank&1)===1}let k={hides(c){return c.rim>>1!==E&&(c.rim=E*2+(z(c,e2)?1:0)),(c.rim&1)===1}};function z({min:c,max:L},T=0){let R=fa(c.x-p,0,p-L.x),A=fa(c.z-v,0,v-L.z),D=Yi(R,A)-pc,B=is((D-b)/ua)-2;if(B<0||B>=Kn)return!1;let P=(c.x+L.x)/2-p,O=(c.z+L.z)/2-v,W=Xi(O,P),C=Yi(L.x-c.x,L.z-c.z)/2,q=Yi(P,O);if(q<2*C)return!1;let $=C/o2(q*q-C*C),V=q+C,H=t-f,N=Jh(V,V*H/(H+fa(0,c.y-e2-t))+1.5),I=(L.y+T-f+pc)/D,Z=y?W-u:Xi(dc(W-u-l*po/2),uc(W-u-l*po/2))+l*po/2,oe=is((Z-$)/l)-1,J=t2((Z+$)/l)+1;if(!y&&(oe<0||J>=po))return!1;for(let re=oe;re<=J;re++){let X=(re%po+po)%po;if(m[X]!==E&&x(X),!(h[X*Kn+B]>I)||d[X]&&N>d[X]-1)return!1}return!0}return{from:M,hides:_,things:k}}var Wg=.07,r2=.05,Og=.14,Pg=.05,Cg=.05,a2={x:-9,z:-3,r:13,up:.15},s2={x:29.5,z:-3.1,r:19,up:.08},hc={x:6.5,z:16.5,r:7},vc={x:42.45,z:-12.6,r:7},i2=(e,t,o)=>Math.exp(-((e-o.x)**2+(t-o.z)**2)/(o.r*o.r));function xc(e,t){let o=Pg+Cg*Fg(e*.35,t*.35)+a2.up*i2(e,t,a2)+s2.up*i2(e,t,s2),n=Math.hypot(e-hc.x,t-hc.z)/hc.r,r=Math.hypot(e-vc.x,t-vc.z)/vc.r;return o*Math.min(1,Math.max(0,(n-.55)/.45))*Math.min(1,Math.max(0,(r-.55)/.45))}var Zi=(e,t)=>{let o=Math.sin(e*12.9898+t*78.233)*43758.5453;return o-Math.floor(o)};function Fg(e,t){let o=Math.floor(e),n=Math.floor(t),r=e-o,a=t-n,s=Zi(o,n),i=Zi(o+1,n),h=Zi(o,n+1),d=Zi(o+1,n+1),p=r*r*(3-2*r),f=a*a*(3-2*a);return s+(i-s)*p+(h-s)*f+(s-i-h+d)*p*f}function Ig({N:e,x0:t,z0:o,cw:n,ch:r,h:a},s){let i=(y,E)=>a[Math.min(e-1,Math.max(0,E))*e+Math.min(e-1,Math.max(0,y))],h=(y,E)=>{let g=(y-t)/n-.5,S=(E-o)/r-.5,w=Math.floor(g),m=Math.floor(S),x=g-w,M=S-m;return(i(w,m)*(1-x)+i(w+1,m)*x)*(1-M)+(i(w,m+1)*(1-x)+i(w+1,m+1)*x)*M},d=[],p=[],f=s+.004,v=(y,E,g)=>{let S=h(y+.35,E)-h(y-.35,E),w=h(y,E+.35)-h(y,E-.35),m=Math.hypot(S,w)||1;S/=m,w/=m;let x=xc(y,E),M=-S,_=-w,k=Og*Math.min(1,x/.08),z=g?y-M*k:y+M*r2,c=g?E-_*k:E+_*r2,L=g?s+x-.012:s-Wg;d.push(z,L,c),p.push(g,x)},u=(y,E,g,S)=>{if(xc(y,E)<.004&&xc(g,S)<.004)return;let w=[[y,E,0],[g,S,0],[g,S,1],[y,E,0],[g,S,1],[y,E,1]],m=(y+g)/2,x=(E+S)/2,M=h(m+.3,x)-h(m-.3,x),_=h(m,x+.3)-h(m,x-.3),k=(g-y)*_-(S-E)*M;for(let[z,c,L]of k>0?w:[w[0],w[2],w[1],w[3],w[5],w[4]])v(z,c,L)},l=(y,E,g,S,w,m)=>{let x=(f-g)/(m-g);return[y+(S-y)*x,E+(w-E)*x]};for(let y=0;y<e-1;y++)for(let E=0;E<e-1;E++){let g=t+(E+.5)*n,S=o+(y+.5)*r,w=[i(E,y),i(E+1,y),i(E+1,y+1),i(E,y+1)],m=[[g,S],[g+n,S],[g+n,S+r],[g,S+r]],x=w[0]>f|(w[1]>f)<<1|(w[2]>f)<<2|(w[3]>f)<<3;if(x===0||x===15)continue;let M=[];for(let _=0;_<4;_++){let k=(_+1)%4;w[_]>f!=w[k]>f&&M.push(l(m[_][0],m[_][1],w[_],m[k][0],m[k][1],w[k]))}M.length===2?u(M[0][0],M[0][1],M[1][0],M[1][1]):M.length===4&&(u(M[0][0],M[0][1],M[1][0],M[1][1]),u(M[2][0],M[2][1],M[3][0],M[3][1]))}let b=new qe;return b.setAttribute("position",new pt(d,3)),b.setAttribute("lip",new pt(p,2)),b.computeBoundingSphere(),b}var qg=`attribute vec2 lip; varying vec2 vLip; varying vec3 vLipAt;
`,Gg=`vLip = lip; vLipAt = (modelMatrix * vec4(transformed, 1.)).xyz;
`,Ug=e=>`
  { float s_ = ${e.toFixed(3)}; vec2 w_ = vLipAt.xz;
    float n1 = lipNoise(w_*1.3), n2 = lipNoise(w_*5.1 + 7.), tuft = lipNoise(w_*23. + 3.);
    float y_ = vLipAt.y - s_, top_ = vLip.x;
    vec3 earth = mix(vec3(.200,.185,.088), vec3(.250,.225,.110), n1) * (.94 + .12*n2);
    vec3 grass = mix(vec3(.180,.270,.070), vec3(.225,.315,.085), n2);

    vec3 c = mix(earth, grass, smoothstep(.0, .22, top_ - (.52 + .30*tuft)));

    c *= mix(.80, 1., smoothstep(.0, .03 + .015*n2, y_));
    diffuseColor.rgb = c; }
`,Vg=`float lipHash(vec2 p){ return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); }
float lipNoise(vec2 p){ vec2 i = floor(p), f = fract(p), u = f*f*(3. - 2.*f); return mix(mix(lipHash(i), lipHash(i + vec2(1., 0.)), u.x), mix(lipHash(i + vec2(0., 1.)), lipHash(i + 1.), u.x), u.y); }
`;function l2(e,t,o){let n=new Ft({color:16777215,side:ft});o&&(n.defines={SHADE_AT_POINTS:1}),n.onBeforeCompile=a=>{let s=Gg,i=Ug(t);o&&(Object.assign(a.uniforms,{uShMatrix:o.matrix,uShMap:o.map,uShNear:o.near,uShSize:o.size,uShOn:o.on,uShLite:o.lite}),a.vertexShader=`uniform mat4 uShMatrix;
`+$n+a.vertexShader,s+=`{ vec4 s_ = uShMatrix * vec4(vLipAt + vec3(0., .03, 0.), 1.); vShade = pointShade(s_.xyz / s_.w); }
`,i=i.replace("diffuseColor.rgb = c; }","diffuseColor.rgb = c * mix(vec3(.56, .60, .70), vec3(1.), vShade); }"),a.fragmentShader=`varying float vShade;
`+a.fragmentShader),a.vertexShader=qg+a.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
`+s),a.fragmentShader=`varying vec2 vLip; varying vec3 vLipAt;
`+Vg+a.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
`+i)},n.customProgramCacheKey=()=>"the shore lip"+(o?", shaded":"");let r=new Te(Ig(e,t),n);return r.name="the shore lip",r.frustumCulled=!0,r.matrixAutoUpdate=!1,r.updateMatrix(),r}function $g(e,t){let o=e.index.array,n=o.length/3,r=new Float32Array(n);for(let p=0;p<n;p++)r[p]=t(o[p*3]);let a=4096,s=new Uint32Array(a+1),i=p=>Math.min(a-1,Math.max(0,p*a|0));for(let p=0;p<n;p++)s[i(r[p])+1]++;for(let p=0;p<a;p++)s[p+1]+=s[p];let h=new(e.attributes.position.count>65535?Uint32Array:Uint16Array)(o.length),d=new Float32Array(n);for(let p=0;p<n;p++){let f=s[i(r[p])]++;h[f*3]=o[p*3],h[f*3+1]=o[p*3+1],h[f*3+2]=o[p*3+2],d[f]=r[p]}return e.setIndex(new we(h,1)),d}var jg=(e,t)=>{let o=0,n=e.length;for(;o<n;){let r=o+n>>1;e[r]>t?n=r:o=r+1}return o*3},ls=(e,t,o)=>{let n=Math.min(Math.max((o-e)/(t-e),0),1);return n*n*(3-2*n)};function c2({keep:e=.76,mirrorKeep:t=.76,scale:o=1,mirrorScale:n=1,far:r=null}){let a={uLeafKeep:{value:e},uLeafScale:{value:o}},s=null,i=null,h=e,d=o,p=null,f=0,v=null;function u(y,E,g=!1,S=null){v=S;let w=y.geometry.index.count;if(p=g?$m(y.geometry,E,e):null,i=p?null:$g(y.geometry,E),s=y,l(h,d),p){let m=null,x=y.geometry;y.onBeforeShadow=()=>{m={...x.drawRange},p0(x,p,h,1,!0)},y.onAfterShadow=()=>{m&&x.setDrawRange(m.start,m.count),m=null}}console.info(`leaf cards: ${w/3} triangles sorted by seed; the main pass draws ${(y.geometry.drawRange.count/w*100).toFixed(0)} %`)}function l(y,E,g=!1){a.uLeafKeep.value=y,a.uLeafScale.value=E,p?p0(s.geometry,p,y,f,g):s&&s.geometry.setDrawRange(0,jg(i,y))}function b(y,E=0){if(f=r?ls(10,17,y)+ls(18,30,y):ls(Math.max(10,.017*E),Math.max(18,.034*E),y)+ls(Math.max(28,.049*E),Math.max(52,.096*E),y),d=o*(1+.15*Math.min(f,1)+.33*Math.max(f-1,0)),r){let g=ls(r.from,r.to,y);h=e+(r.keep-e)*g,d=Math.min(d,1.5)*(1+((r.scale||1)-1)*g)}return h}return{uniforms:a,attach:u,update:b,main:()=>{l(h,d),v&&(v.mesh.visible=v.on,v.on&&s.geometry.setDrawRange(0,0))},mirror:()=>{v&&(v.mesh.visible=!1),l(Math.min(t,h*(t/e)),r?d:n,!0)},keep:e}}var f2=!1;function Tn(e,t=!0){t&&!f2&&(f2=!0,Mt({type:"error",message:e}));let o=document.getElementById("loading");o||(o=document.createElement("div"),o.id="loading",document.body.appendChild(o)),o.style.opacity=1,o.classList.add("failed"),o.textContent=e+" ";let n=document.createElement("button");n.textContent="Try again",n.style.font="inherit",n.style.marginLeft="8px",n.addEventListener("click",()=>location.reload()),o.appendChild(n)}function u2(){let e=document.getElementById("loading");return!!e&&e.isConnected&&e.style.opacity!=="0"}function m2(e,t=()=>!1){addEventListener("error",()=>{u2()&&Tn("The island could not load.")}),addEventListener("unhandledrejection",()=>{u2()&&Tn("The island could not load.")}),e.domElement.addEventListener("webglcontextlost",o=>{o.preventDefault(),Tn("The graphics context was lost.",!t())}),e.domElement.addEventListener("webglcontextrestored",()=>{location.reload()})}function d2(e,t=6e3){let o=document.createElement("div");o.textContent=e,Object.assign(o.style,{position:"fixed",left:"50%",bottom:"18px",transform:"translateX(-50%)",color:"#efe9dc",font:"12px ui-monospace, Menlo, monospace",opacity:"0.85",pointerEvents:"none",textShadow:"0 1px 3px rgba(20,20,40,.7)",transition:"opacity .6s"}),document.body.appendChild(o),setTimeout(()=>{o.style.opacity="0",setTimeout(()=>o.remove(),700)},t)}var Yg=["walk.json","fire.json","fire.webp","cat.rig.json","catfloor.json","ballfloor.json"];function Zg(e,t="./interior/"){let o=n=>fetch(t+n,{priority:"low"}).then(r=>r.ok&&r.arrayBuffer()).catch(()=>{});fetch(t+"cabin.json",{priority:"low"}).then(n=>n.ok?n.json():null).then(n=>{if(n)for(let r of[e&&n.lightmap_phone||n.lightmap,...Yg])r&&o(r)}).catch(()=>{})}function p2(e,{phone:t,still:o,off:n,plain:r,ktx2Code:a,withTextures:s,decodeWorkers:i,room:h,letGo:d}){let p=t?2132760:2160296,f,v=!1;e.prefetch=()=>{if(v||o||!window.caches||document.hidden||navigator.connection?.saveData)return;v=!0;let u=uu(t);t&&a().catch(()=>{}),Zg(t),f=caches.open("isola-world").then(async l=>{if(await l.match(u))return null;let b=await fetch(u,{priority:"low"});if(!b.ok)return null;let y=0,g=await(b.body&&typeof TransformStream=="function"?new Response(b.body.pipeThrough(new TransformStream({transform(S,w){y+=S.byteLength,e.state==="loading"&&(e.progress=Math.max(e.progress||0,.55*Math.min(y/p,1))),w.enqueue(S)}}))):b).blob();return g.size!==p?null:(l.put(u,new Response(g)).catch(()=>{}),g)}).catch(()=>null),f.then(()=>setTimeout(()=>{f=null},15e3))},e.load=async()=>{if(e.state!=="idle"||n)return;e.state="loading",e.t0=performance.now();let u=e.T={};e.progress=0;let l=f;f=null;let b,y=r;try{b=i();let E=import("./interior-DDMV4SDR.js");E.catch(()=>{}),t&&(y=await s());let{loadInterior:g}=await E;await g({...h(),approaching:l,loader:y,phone:t,marks:u,onProgress:S=>{e.T===u&&e.state==="loading"&&(e.progress=Math.max(e.progress,S))}}),e.state="ready",window.INTERIOR_READY=!0,console.info(`house: in ${Math.round(performance.now()-e.t0)} ms`),e.pending&&(Xo().show("100%",null),window.HOUSE_WALK.enter())}catch(E){e.state="failed",Xo().hide(),console.error("the house failed to load",E)}finally{e.pending&&(e.pending=!1,d()),b?.(),y!==r&&y.ktx2Loader.dispose()}}}var Qi=8,gc=6,Qg=1.8,Jg=14,ey=.36,h2=2.8,ty=.4;function v2({groundY:e,every:t=ty,radius:o=.7,fade:n=h2}){let r=Array.from({length:Qi},()=>new ot(0,0,-1e4,0)),a={uPart:{value:r},uPartNow:{value:0},uPartOn:{value:1},uPartBox:{value:new ot(1,1,-1,-1)}},s=Array.from({length:gc},()=>({v:new ot,who:null,on:!1,age:9,from:0,force:0}));a.uBirdMark={value:s.map(E=>E.v)},a.uBirdMarkBox={value:new ot(1e9,1e9,-1e9,-1e9)};let i=-1e9,h=NaN,d=NaN,p=NaN,f=!1;function v(E){if(f)for(let g of s)g.on&&g.who===E&&(g.on=!1,g.age=0,g.from=g.v.z)}function u(E,g,S,w,m=1){if(Math.hypot(g-h,S-d)>Jg){v(E);return}let x=null,M=null;for(let k of s)k.who===E&&k.v.z>0&&Math.hypot(k.v.x-g,k.v.y-S)<.3*w&&(!x||k.on)&&(x=k),!k.on&&(!M||k.v.z<M.v.z)&&(M=k);if(x?.on)return;v(E);let _=x||M;_&&(_!==x&&_.v.set(g,S,0,w),_.who=E,_.on=f=!0,_.age=0,_.force=m)}function l(E){let g=a.uBirdMarkBox.value;if(g.set(1e9,1e9,-1e9,-1e9),!!f){f=!1;for(let S of s){S.age+=E;let w=S.v;if(S.on)w.z+=(S.force*(1+.35*Math.exp(-S.age/.15))-w.z)*(1-Math.exp(-E/.065));else{let m=Math.min(1,S.age/Qg);w.z=S.from*(1-m*m*(3-2*m))}if(w.z<.002&&!S.on){w.z=0;continue}f=!0,g.x=Math.min(g.x,w.x-w.w),g.y=Math.min(g.y,w.y-w.w),g.z=Math.max(g.z,w.x+w.w),g.w=Math.max(g.w,w.y+w.w)}}}let b=()=>{for(let E of r)E.set(0,0,-1e4,0);i=-1e9};function y(E,g){a.uPartNow.value=g;let S=Math.min(.1,Math.max(0,g-p))||0;if(p=g,Math.hypot(E.x-h,E.z-d)>2.5&&b(),h=E.x,d=E.z,l(S),E.y-e(E.x,E.z)>2.6)r[0].w=0;else{if(g-i>t&&r[0].w>0&&Math.hypot(E.x-r[1].x,E.z-r[1].y)>.05){for(let m=Qi-1;m>1;m--)r[m].copy(r[m-1]);r[1].set(E.x,E.z,g,1),i=g}r[0].set(E.x,E.z,g,1)}let w=a.uPartBox.value;w.set(1e9,1e9,-1e9,-1e9);for(let m of r)m.w>0&&g-m.z<n&&(w.x=Math.min(w.x,m.x-o),w.y=Math.min(w.y,m.y-o),w.z=Math.max(w.z,m.x+o),w.w=Math.max(w.w,m.y+o))}return{uniforms:a,update:y,clear:b,tread:u,lift:v,marks:s,on:a.uPartOn}}var Ji=(e=.7,t=h2)=>`
uniform vec4 uPart[${Qi}]; uniform float uPartNow, uPartOn; uniform vec4 uPartBox, uBirdMark[${gc}], uBirdMarkBox;
vec2 walkerPush(vec2 xz) {
  if (uPartOn < .5 || any(lessThan(xz, uPartBox.xy)) || any(greaterThan(xz, uPartBox.zw))) return vec2(0.);
  vec2 push = vec2(0.); float best = 0.;
  for (int i = 0; i < ${Qi-1}; i++) {
    vec4 a = uPart[i], b = uPart[i + 1];
    if (a.w < .5) continue;
    if (b.w < .5) b = a;
    vec2 ab = b.xy - a.xy; float t = clamp(dot(xz - a.xy, ab) / max(dot(ab, ab), 1e-6), 0., 1.);
    vec2 d = xz - (a.xy + ab * t); float r = length(d);
    float w = (1. - smoothstep(.12, ${e.toFixed(2)}, r)) * (1. - smoothstep(0., ${t.toFixed(2)}, uPartNow - mix(a.z, b.z, t)));
    if (w > best) { best = w; push = (r > 1e-4 ? d / r : vec2(0.)) * w * ${ey.toFixed(2)}; }
  }
  return push;
}
vec2 partPush(vec2 xz) {
  vec2 push = walkerPush(xz);
  if (uPartOn < .5 || any(lessThan(xz, uBirdMarkBox.xy)) || any(greaterThan(xz, uBirdMarkBox.zw))) return push;
  for (int i = 0; i < ${gc}; i++) { vec4 m = uBirdMark[i]; vec2 d = xz - m.xy; float r = length(d); if (m.z > 0. && r < m.w) push += d / max(r, .004) * m.z * (1. - smoothstep(.22 * m.w, m.w, r)); }
  return push * min(1., 1.25 / max(length(push), 1e-4));
}
`;var x2=3,yt=1,wc={desk:4,phone:4.4},w2={desk:1.45,phone:1.18},bc=(e,t="desk")=>Math.pow(wc[t]/Math.max(e,wc[t]),w2[t]),yc=26,oy={desk:[[2.4,6],[3.8,5],[6,4],[9,4],[13,3],[18,3],[26,2]],phone:[[2.5,5],[4.4,4],[5.8,3],[7.6,3],[10.5,2],[16,2],[25,2]]},_c={desk:2600,phone:1650},yr=32,g2=8192,ho={desk:1200,phone:1e3,near:3.2,far:7.2},b2=.33,y2=(e,t)=>Math.ceil(ho[t]*bc(Math.max(0,e-.12),t)/yr),ny=(e,t,o)=>Math.ceil(Math.min(t.blades,Math.ceil(_c[o]*bc(Math.max(0,e-.12),o)))/yr),ry=(e,t)=>{let o=Math.min(1,Math.max(0,(e-.12-ho.near)/(ho.far-ho.near)));return Math.ceil(ho[t]*Math.min(1,1.6*(1-o*o*(3-2*o)))/yr)},ay=e=>oy[e].map(([t,o],n,r)=>{let a=n?r[n-1][0]:0;return{to:t,pairs:o,from:a,blades:Math.ceil(_c[e]*bc(a,e))}});function _2(e,t,o,n=320){let r=new Uint16Array(n*n*4),a=Sa.toHalfFloat;for(let i=0,h=0;i<n;i++)for(let d=0;d<n;d++){let p=e.x+(d+.5)/n*e.z,f=e.y+(i+.5)/n*e.w,v=t(p,f);r[h++]=a(v),r[h++]=a(v>-.06?Math.max(-.5,Math.min(1,o(p,f))):-.5),r[h++]=a(Q1(p,f)[0]),r[h++]=a(J1(p,f))}let s=new Lo(r,n,n,ln,Ko);return s.magFilter=s.minFilter=eo,s.generateMipmaps=!1,s.needsUpdate=!0,s.name="turf-map",s}var sy={x:[3.04,6.36],z:[.8,1.62]},iy={x:[.44,1.3],z:[.8,1.35]},ly=`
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

  // blades in five stand loose, and the rest belong to one of the square's ${yc} tufts, which lie anywhere, over its edge too: a few broad and full, most small.
  ivec2 plot=ivec2(aSquare.xy); vec3 h=lots(ivec3(n,plot)), g=lots(ivec3(n,plot)+ivec3(0,911,377));
  int whose=int(g.x*g.x*${yc}.); vec3 tuft=lots(ivec3(whose,plot)+ivec3(5003,0,0)), t2=lots(ivec3(whose,plot)+ivec3(7001,0,0));
  vec2 heart=aSquare.xy+fract(aSquare.z*1.37+(float(whose)+1.)*vec2(.7548776662,.5698402910))+.34*(t2.xy-.5), from; float wide=mix(.135,.040,sqrt(float(whose)/${yc}.))*(.6+.8*t2.z), turn=6.2831853*g.y;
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
  if(in_>-.40){ vec2 cell_=(root-uWalkStoneBox.xy)/${$s.toFixed(2)}-.5; for(int k_=0;k_<4;k_++){ vec2 c_=floor(cell_)+vec2(k_-2*(k_/2),k_/2)+.5; vec4 st_=texture2D(uWalkStones,c_*${$s.toFixed(2)}/uWalkStoneBox.zw); if(st_.b>0.){ vec2 o_=root-uWalkStoneBox.xy-c_*${$s.toFixed(2)}-(st_.rg*2.-1.)*${nu.toFixed(2)}; float r_=st_.b*${ru.toFixed(2)}, d_=length(o_); if(d_<r_+.010)return; float p_=1.-smoothstep(r_,r_+.34,d_); nigh_=max(nigh_,1.-smoothstep(r_*1.3,r_+.34,d_)); if(p_>rock_){ rock_=p_; away_=o_/max(d_,1e-4); } } } }


  float hang_=in_>-.36?smoothstep(.56,.72,gpNoise(root*.85+131.)+.10*(gpNoise(root*3.1+17.)-.5))*(1.-nigh_):0.;
  float verge_=0., step_=0.; if(in_>-.36){ verge_=vergeAt(root,in_); if(verge_>.01&&vergeBare(root,verge_)>.61-.16*h.y)return; step_=smoothstep(-.25,.015,in_+.09*(gpNoise(root*2.7+61.)-.5)); if(h.z>1.-.10*step_*step_*(1.-hang_))return; held=mix(1.,mix(.33,.92,hang_),step_)*(.80+.40*tuft.y); sink=-.022*smoothstep(.45,1.,verge_); }
  else if(worn>.002){ held=max(held,.70*(.80+.40*tuft.y)); sink=0.; }


  float lip_=turfLip(root,soil.r), fr_=(1.-smoothstep(.45,.70,soil.r))*smoothstep(-.12,-.40,in_)*(1.-smoothstep(.05,1.30,max(0.,(.5-groundMask(coastPoint(root)).a)*16.)+.50*(gpNoise(root*1.3+41.)-.5)+.20*(gpNoise(root*4.3+5.)-.5)));
  if(fr_>.01&&(t2.y<.55*fr_*fr_||h.z<.38*fr_))return;
  float rim=turfRim(root,soil.r,tuft.y); if(rim<.05&&(lip_<.16||in_>-.40||h.z<.62+.34*smoothstep(.46,.16,lip_)))return;

  float mass=turfMass(stand,.10);
  float day_=greenSun(stand); mass=mix(mass,1.,.82*day_);

  

  float swell=soil.b, hill=sceneTurfHill(root);
  float L=(.150+.120*h.x*h.x+.02*h.y)*(.76+.46*swell)*mix(.86,1.12,hill)*(.80+.42*smoothstep(.30,.72,gpNoise(root*1.7+13.)))*held*(1.-.12*over_)*smoothstep(.0,.07,soil.g)*mix(mix(.46,1.16,tuft.x*tuft.x),1.,smoothstep(.10,.42,soil.g))*mix(.94,1.,smoothstep(.05,.36,soil.r))*mix(.86,1.06,rim*(2.-rim));

  vec2 home_=vec2(.6436*root.x-.7654*(root.y+1.),.7654*root.x+.6436*(root.y+1.)); float bank_=max(${[sy,iy].map(({x:e,z:t})=>`min(min(home_.x-(${e[0].toFixed(2)}),${e[1].toFixed(2)}-home_.x),min(${t[1].toFixed(2)}-home_.y,home_.y-${(t[0]-.4).toFixed(2)}))`)});
  L*=1.-.57*smoothstep(0.,.17,bank_+.07*(t2.y-.5));
  L*=mix(.90,1.,mass);
  L*=mix(1.,.30+.32*tuft.x,fr_*(2.-fr_));
  L*=mix(.32+.30*tuft.x,1.,smoothstep(.52,.90,lip_));
  L*=1.-.62*rock_*(.5+.5*rock_);

  float ramp_=in_>-.85?smoothstep(.02,-.75,in_+.16*(gpNoise(root*2.1+77.)-.5)):1.; L*=mix(.30+.12*h.y,1.,ramp_*ramp_*(3.-2.*ramp_));
  float wk_=in_>-.45?wornBand(root):0.; if(h.x>1.-.40*wk_)return; L*=1.-.50*wk_;
  if(low){ sink=0.; L=mix(.070,.120,h.x)*smoothstep(0.,.07,soil.g)*mix(.62,1.,min(held,1.))*rim*(2.-rim); }

  if(L<(1.-.55*step_)*mix(mix(.045,.022,smoothstep(.55,.95,rim)),.012,smoothstep(.06,.14,soil.r)))return;
  L=mix(L,min(L,.095+.045*h.y),step_*step_*(1.-hang_));


  vec4 foot_=projectionMatrix*viewMatrix*vec4(root.x,soil.r+sink,root.y,1.); float far_=2.6*L+.12; vec2 out2_=abs(foot_.xy)-foot_.w-far_*(1.+vec2(length(vec2(projectionMatrix[0][0],projectionMatrix[2][0])),length(vec2(projectionMatrix[1][1],projectionMatrix[2][1]))));
  if(max(out2_.x,out2_.y)>0.)return;

  float a=${eu.toFixed(3)}+.42*sin(.21*root.x+.13*root.y)+.30*sin(.37*root.y-.16*root.x+1.7)+2.6*(h.z-.5)+.9*(gpNoise(root*.9+41.)-.5); vec2 own=vec2(cos(a),sin(a)), out_=from/max(length(from),.001), way=normalize(own+.22*out_*smoothstep(.0,.05,length(from))+.001);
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
  broad*=mix(.58,1.,smoothstep(.30,1.30,d));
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
  c*=1.+vec3(.22,.26,.12)*(1.+.55*day_)*through*through*through*t;
  c+=vec3(.052,.074,.004)*mass*seen*smoothstep(.30,.95,t)*(1.-smoothstep(2.5,7.,d))*.6;
  c*=1.+gust*vec3(.34,.30,.18)*(.2+.8*t);
  vec4 s=uShMatrix*vec4(at,1.); float lit=pointShade(s.xyz/s.w);

  { float vk_=TURF_VIBE*byDay(), l_=dot(c,vec3(.2126,.7152,.0722)); c*=mix(vec3(1.),vec3(1.24,1.14,.62),vk_*.70*lit*mass*smoothstep(.55,1.,t));
    c=mix(c,l_*vec3(.46,.96,.92),vk_*(.10*(1.-smoothstep(.0,.35,t))+.50*(1.-lit))*mix(.40,1.,smoothstep(.45,1.35,d)));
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
`,cy=`
varying vec3 vC; varying float vAcross;
void main(){
  gl_FragColor=vec4(vC*(1.-.10*smoothstep(-.35,.35,-vAcross)),1.);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}
`,fy=[],el=[],uy=(e,t)=>e.d<t.d?-1:e.d>t.d?1:0;function my(e,t,o,n,r){for(let a=0;a<e.length;a++){let{normal:s,constant:i}=e[a];if(!(s.x*(t+(s.x>0?yt+.35:-.35))+s.y*(s.y>0?r+.35:n)+s.z*(o+(s.z>0?yt+.35:-.35))+i>0))return!1}return!0}function dy(e,t){let o=e.image.width,n=e.image.data,r=Sa.fromHalfFloat,a=u=>Math.floor((t.x+(u+.5)/o*t.z)/yt),s=u=>Math.floor((t.y+(u+.5)/o*t.w)/yt),i=a(0),h=s(0),d=a(o-1)-i+1,p=s(o-1)-h+1,f=new Float64Array(d*p).fill(1/0),v=new Float64Array(d*p).fill(-1/0);for(let u=0;u<o;u++)for(let l=0;l<o;l++){let b=(u*o+l)*4,y=r(n[b]);if(r(n[b+1])<=0||y<.05)continue;let E=(a(l)-i)*p+s(u)-h;f[E]=Math.min(f[E],y),v[E]=Math.max(v[E],y)}return{a:i,c:h,w:d,h:p,low:f,high:v}}function py(e,t,o,n,r){let{a,c:s,w:i,h,low:d,high:p}=n,f=o.at(-1).to,v=0,u=Math.max(a,Math.floor((e.x-f)/yt)),l=Math.min(a+i-1,Math.floor((e.x+f)/yt)),b=Math.max(s,Math.floor((e.z-f)/yt)),y=Math.min(s+h-1,Math.floor((e.z+f)/yt));for(let E=u;E<=l;E++)for(let g=b;g<=y;g++){let S=E*yt,w=g*yt,m=Math.max(S-e.x,0,e.x-S-yt),x=Math.max(w-e.z,0,e.z-w-yt);if(m*m+x*x>f*f*1.0001)continue;let M=(E-a)*h+g-s,_=d[M],k=p[M];if(k<_)continue;let z=Math.max(_-e.y,0,e.y-k),c=Math.sqrt(m*m+z*z+x*x);if(c>=f||t&&!my(t,S,w,_,k))continue;let L=fy[v]||={x:.5,z:.5,d:.5,level:0},T=0;for(;T<o.length&&!(c<o[T].to);)T++;L.x=S,L.z=w,L.d=c,L.level=T,el[v++]=L}el.length=v,el.sort(uy);for(let E=0;E<v;E++)r(el[E]);return v}var hy=(e,{from:t,to:o})=>{let n=Math.max(t,.4*o),r=Math.min(1,Math.max(0,(e-n)/(.99*o-n)));return r*r*(3-2*r)};function vy(e,t,o){let n=new Uint8Array(e.w*e.h),{width:r,height:a,data:s}=t?.image||{};if(!s||!o)return n;for(let i=0,h=2;i<a;i++)for(let d=0;d<r;d++,h+=4){let p=(s[h]/255-.5)*2*Z1;if(p<-b2||p>.06)continue;let f=Math.floor((o.x+(d+.5)/r*o.z)/yt)-e.a,v=Math.floor((o.y+(i+.5)/a*o.w)/yt)-e.c;f>=0&&v>=0&&f<e.w&&v<e.h&&(n[f*e.h+v]=1)}return n}function S2(e,t,o,n){t.uTurf.value=o;let r=ay(e),a=new nr,s=new Le,i=new Ut,h=new Me;a.name="fine_turf";let d=new St({side:ft,defines:{SHADE_AT_POINTS:1,LOW_FROM:g2,LOW_MOST:ho[e].toFixed(1),LOW_NEAR:ho.near.toFixed(1),LOW_FAR:ho.far.toFixed(1),EDGE_IN:b2.toFixed(2),TURF_FALL:w2[e].toFixed(3),DAY_REACH:e==="phone"?".55":".68",...e==="phone"?{EASED:1}:{}},vertexShader:Fn+dn+qs+Ji()+$n+Yd+Ei+ly,fragmentShader:cy,uniforms:{...t,uMost:{value:_c[e]},uReach:{value:r.at(-1).to},uFull:{value:wc[e]},uPx:{value:.001}}});d.name="fine turf";let p=dy(o,n),f=(w,m)=>(Math.round(w/yt)-p.a)*p.h+Math.round(m/yt)-p.c,v=vy(p,t.uTread?.value,t.uTreadFrame?.value),u=v.reduce((w,m)=>w+m,0),l=[...r,{from:0,to:ho.far,pairs:e==="phone"?2:3,blades:ho[e]}].map((w,m)=>{let x=new Yf,M=m<r.length?r[m+1]:null,_=w.pairs+(M&&M.pairs<w.pairs?10*M.pairs:0),k=[],z=[],c=Math.ceil(w.blades/yr)*Math.ceil(Math.PI*((w.to/yt+1.5)**2-Math.max(0,w.from/yt-1)**2))+(m<r.length?0:u*y2(ho.far,e));for(let R=0,A=0;R<yr;R++,A+=w.pairs*2)for(let D=0;D<w.pairs;D++)k.push(D,-1,_,D,1,_),D&&(z.push(A+D*2-2,A+D*2-1,A+D*2),D<w.pairs-1&&z.push(A+D*2-1,A+D*2+1,A+D*2));x.setAttribute("position",new pt(k,3)),x.setIndex(z);let L=new Gf(new Float32Array(c*4),4);L.setUsage(As),x.setAttribute("aSquare",L),x.instanceCount=0;let T=new Te(x,d);return T.name="fine_turf",T.frustumCulled=T.castShadow=T.matrixAutoUpdate=!1,T.raycast=()=>{},T.renderOrder=-1,T.layers.set(x2),a.add(T),{m:T,g:x,squares:L,most:c,count:0}}),b=()=>{for(let w of l)w.m.visible=w.count>0,w.g.instanceCount=w.count,w.count&&(w.squares.clearUpdateRanges(),w.squares.addUpdateRange(0,w.count*4),w.squares.needsUpdate=!0)},y=({x:w,z:m,d:x,level:M})=>{let _=l[M],k=Math.sin(w*12.9898+m*78.233)*43758.5453,z=_.squares.array,c=.99*hy(x,r[M]);for(let T=0,R=Math.min(ny(x,r[M],e),_.most-_.count);T<R;T++){let A=_.count++*4;z[A]=w,z[A+1]=m,z[A+2]=k-Math.floor(k),z[A+3]=T*yr+c}let L=v[f(w,m)];if(L||x<ho.far){let T=l.at(-1),R=T.squares.array,A=Math.max(x<ho.far?ry(x,e):0,L?y2(x,e):0);for(let D=0,B=Math.min(A,T.most-T.count);D<B;D++){let P=T.count++*4;R[P]=w,R[P+1]=m,R[P+2]=k-Math.floor(k),R[P+3]=g2+D*yr}}},E=new Map,g=(w,m)=>{let x=f(w,m),M=E.get(x);return M||E.set(x,M=new Je(new K(w-.35,p.low[x]-.05,m-.35),new K(w+yt+.35,p.high[x]+.5,m+yt+.35))),M},S={group:a,levels:r,material:d,on:!0,squares:0,update(w,m){if(a.visible=S.on&&w.position.y<24,!!a.visible){w.layers.enable(x2),w.updateMatrixWorld(),i.setFromProjectionMatrix(s.multiplyMatrices(w.projectionMatrix,w.matrixWorldInverse)),m.getDrawingBufferSize(h),d.uniforms.uPx.value=2/(w.projectionMatrix.elements[5]*h.y);for(let x of l)x.count=0;S.squares=py(w.position,i.planes,r,p,y),b()}},cut(w){if(!w||!a.visible)return;let m=NaN,x=NaN,M=!1;S.squares=0;for(let _ of l){let k=_.squares.array,z=0;m=NaN;for(let c=0;c<_.count;c++){let L=c*4;(k[L]!==m||k[L+1]!==x)&&(m=k[L],x=k[L+1],M=w.hides(g(m,x)),!M&&_!==l.at(-1)&&S.squares++),!M&&(z!==c&&k.copyWithin(z*4,L,L+4),z++)}_.count=z}b()}};return S}function xy(e){let t={},o=[];for(let[n,[r,a,s]]of Object.entries(Rh)){let i=r*a,h=s==="b",d=new Uint8Array((h?e.nb:e.nv)*i);o.push({name:n,dst:d,stride:i,blade:h}),t[n]=d.buffer}return{views:t,put(n,r){let a=e.segments[n];for(let{name:s,dst:i,stride:h,blade:d}of o)i.set(new Uint8Array(r[s]),(d?a.b0:a.v0)*h)}}}var E2=e=>e&&{rans:e.rans.slice(),bits:e.bits.slice()};async function gy(e,t,{workerUrl:o,workers:n=4,twins:r=!1}={}){let a=Th(e),s=a.segments,i=Math.min(s.length,n),h=xy(a),d=async()=>{let v=Lh(ic(a,e));for(let[u,l]of s.entries()){await new Promise(E=>setTimeout(E,0));let{a:b,b:y}=sc(a,e,t,l);h.put(u,Ah(v,a.params,l,b,y,r))}return{header:a,views:h.views}};if(!o||i<1||typeof Worker>"u")return d();let p=[],f;try{await new Promise((v,u)=>{let l=0,b=0;f=Ys(15,()=>u(new Error("the workers say nothing")));let y=E=>{if(l>=s.length)return;let g=l++,{a:S,b:w}=sc(a,e,t,s[g]),m={i:g,seg:s[g],params:a.params,twins:r,a:E2(S),b:E2(w)};E.tables||(m.tables=ic(a,e).slice(),E.tables=!0),E.postMessage(m,[m.a.rans.buffer,m.a.bits.buffer,...m.b?[m.b.rans.buffer,m.b.bits.buffer]:[],...m.tables?[m.tables.buffer]:[]])};for(let E=0;E<i;E++){let g=new Worker(o,{type:"module"});g.onmessage=({data:S})=>{if(f.heard(),S.error){u(new Error("meadow worker: "+S.error));return}try{h.put(S.i,S.views)}catch(w){u(w);return}++b===s.length?v():y(g)},g.onerror=S=>u(S.error||new Error("meadow worker: "+(S.message||"failed to start"))),p.push(g),y(g)}})}catch(v){return console.warn("meadow: decoding on the main thread ("+v.message+")"),d()}finally{f?.end();for(let v of p)v.terminate()}return{header:a,views:h.views}}var tl=class{constructor(t,o){this.name=ac,this.parser=t,this.opts=o,this.decoded=null,this.ms=0}loadBufferView(t){let o=this.parser.json.bufferViews[t].extensions?.[ac];return o?(this.decoded||(this.decoded=this.parser.getDependency("buffer",o.buffer).then(n=>{let r=performance.now();return gy(n,this.opts.rest,this.opts).then(a=>(this.ms=performance.now()-r,a))})),this.decoded.then(n=>n.views[o.stream])):null}};var Xn=e=>+(e/1048576).toFixed(1),ol="isola-visit";function M2(e){let t=e.isInterleavedBufferAttribute?e.data:e;return t.array?t.array.BYTES_PER_ELEMENT:t.userData&&t.userData.bpe||(e.normalized?2:4)}function yy(e){let t=new Set,o=0,n={};return e.traverse(r=>{if(!r.isMesh||!r.geometry)return;let a=r.geometry,s=0;for(let h of Object.values(a.attributes)){let d=h.isInterleavedBufferAttribute?h.data:h;t.has(d)||(t.add(d),s+=(h.isInterleavedBufferAttribute?d.stride*d.count:h.count*h.itemSize)*M2(h))}a.index&&!t.has(a.index)&&(t.add(a.index),s+=a.index.count*M2(a.index)),o+=s;let i=r.name.replace(/_c\d+(_c\d+)?$/,"")||r.material&&r.material.name||"?";n[i]=(n[i]||0)+s}),{bytes:o,by:n}}function wy(e,t=[]){let o=new Set,n=0,r=[],a=s=>{if(!s||!s.isTexture||s.isRenderTargetTexture||o.has(s)||!s.image)return;o.add(s);let i=s.image,h=i.width||0,d=i.height||0;if(!h||!d)return;let p=h*d*(s.isCompressedTexture?1:4)*(s.generateMipmaps||s.isCompressedTexture&&s.mipmaps&&s.mipmaps.length>1?4/3:1);n+=p,r.push({name:s.name||(i.src||"").split("/").pop().replace(/\?.*$/,"")||"unnamed",w:h,h:d,mb:Xn(p)})};e.traverse(s=>{let i=s.material?[].concat(s.material):[];for(let h of i){for(let d of["map","alphaMap","emissiveMap","normalMap","roughnessMap"])a(h[d]);if(h.uniforms)for(let d of Object.values(h.uniforms))a(d&&d.value)}});for(let s of t)a(s);return r.sort((s,i)=>i.mb-s.mb),{bytes:n,list:r}}function k2(e){let{renderer:t,scene:o}=e,n=[],r=!1,a=null;try{let p=localStorage.getItem(ol);(p==="loading"||p==="ready")&&(a="died while "+p),localStorage.setItem(ol,"loading")}catch{}addEventListener("pagehide",()=>{try{localStorage.setItem(ol,"left")}catch{}});let s=null,i=-1e9,h=(p=!0)=>{let f=performance.now();(p||!s||f-i>1e4)&&(s={geo:yy(o),tex:wy(o,e.extraTextures||[])},i=f);let{geo:v,tex:u}=s,l=(e.targets?e.targets():[]).map(x=>({...x,mb:Xn(x.w*x.h*x.bpp)})),b=+l.reduce((x,M)=>x+M.mb,0).toFixed(1),y=n.slice().sort((x,M)=>x-M),E=y.length?{median:+y[y.length>>1].toFixed(1),p90:+y[Math.floor(y.length*.9)].toFixed(1),n:y.length}:null,g=performance.memory?Xn(performance.memory.usedJSHeapSize):null,S=e.load?e.load():{},w=x=>S[x]===void 0?null:Math.round(S[x]-S.t0),m=t.domElement;return{build:e.build,ua:navigator.userAgent,tier:e.tier?e.tier():null,dpr:+t.getPixelRatio().toFixed(2),canvas:[m.width,m.height],css:[innerWidth,innerHeight],geometryMB:Xn(v.bytes),geometryBy:Object.fromEntries(Object.entries(v.by).sort((x,M)=>M[1]-x[1]).slice(0,12).map(([x,M])=>[x,Xn(M)])),texturesMB:Xn(u.bytes),textures:u.list.slice(0,12),targetsMB:b,targets:l,totalMB:+(Xn(v.bytes)+Xn(u.bytes)+b+(g||0)).toFixed(0),heapMB:g,frame:E,programs:(t.info.programs||[]).length,load:{fetched:w("fetched"),parsed:w("parsed"),meadow:w("meadow"),visited:w("visited"),ready:w("ready"),meadowFetched:w("meadowFetched"),meadowReady:w("meadowReady")},ready:r,lastVisit:a}};window.STATS=()=>h(!0);let d=null;if(e.overlay){d=document.createElement("pre"),d.id="stats",d.style.cssText="position:fixed;left:calc(8px + env(safe-area-inset-left,0px));top:calc(8px + env(safe-area-inset-top,0px));z-index:50;margin:0;padding:6px 8px;font:11px/1.35 ui-monospace,Menlo,monospace;color:#f4efe3;background:rgba(20,22,36,.62);border-radius:6px;pointer-events:none;white-space:pre;",document.body.appendChild(d);let p=()=>{let f=h(!1),v=f.tier||{};d.textContent=[`${f.build}  ${v.memory?"phone tier":"desktop tier"}${v.touch?" touch":""}  dpr ${f.dpr}  ${f.canvas[0]}x${f.canvas[1]}`,`gpu  geo ${f.geometryMB} + tex ${f.texturesMB} + targets ${f.targetsMB}${f.heapMB!=null?" + heap "+f.heapMB:""} = ${f.totalMB} MB`,`frame ${f.frame?f.frame.median+" ms (p90 "+f.frame.p90+")":"-"}  programs ${f.programs}${v.applied&&v.applied.length?"  ladder "+JSON.stringify(v.applied):""}`,`load  fetch ${f.load.fetched}  parse ${f.load.parsed}  build ${f.load.visited}  ready ${f.load.ready} ms  meadow ${f.load.meadowReady} ms`,f.lastVisit?`last visit: ${f.lastVisit}`:""].filter(Boolean).join(`
`)};setInterval(p,1e3),setTimeout(p,100)}return{frame(p){p>0&&p<500&&(n.push(p),n.length>240&&n.shift())},ready(){r=!0;try{localStorage.setItem(ol,"ready")}catch{}},snapshot:h}}var ma=.3,by=.03,_y=16,z2=1.1,Sy=6.5,L2=.35,Ey=.25,My=.3,ky=.7,A2=.7,R2=1.3,zy=1.5,Sc=.25,Ly=[2,3],Ty=.1,T2=.62,Ay=4;function D2({camera:e,grid:t,eye:o=1.8,pad:n=ky}){let r={grid:t,boxes:[],lines:[],trunk:null,eye:o,pad:n,room:1,close:!1,hold:!1,rise:0,slope:0,stood:0,left:NaN,since:9};function a(m){let M=m.geometry.attributes.position;m.updateWorldMatrix(!0,!1);let _=new K,k=new Je().setFromObject(m),z={N:112,x0:k.min.x,z0:k.min.z,cw:(k.max.x-k.min.x)/112,ch:(k.max.z-k.min.z)/112,h:new Float32Array(12544).fill(-1e9)};for(let c=0;c<M.count;c++){_.fromBufferAttribute(M,c).applyMatrix4(m.matrixWorld);let L=Math.min(111,Math.max(0,Math.floor((_.x-z.x0)/z.cw))),R=Math.min(111,Math.max(0,Math.floor((_.z-z.z0)/z.ch)))*112+L;_.y>z.h[R]&&(z.h[R]=_.y)}for(let c=0;c<6;c++){let L=z.h.slice();for(let T=0;T<112;T++)for(let R=0;R<112;R++){let A=T*112+R;if(L[A]>-1e8)continue;let D=-1e9;for(let[B,P]of[[1,0],[-1,0],[0,1],[0,-1]]){let O=R+B,W=T+P;if(O<0||W<0||O>=112||W>=112)continue;let C=L[W*112+O];C>D&&(D=C)}D>-1e8&&(z.h[A]=D)}}for(let c=0;c<12544;c++)z.h[c]<-1e8&&(z.h[c]=0);r.grid=z}function s(m,x){let M=r.grid;if(!M)return 0;let _=(m-M.x0)/M.cw-.5,k=(x-M.z0)/M.ch-.5;if(_<-1||k<-1||_>M.N||k>M.N)return 0;let z=Math.min(M.N-2,Math.max(0,Math.floor(_))),c=Math.min(M.N-2,Math.max(0,Math.floor(k))),L=Math.min(1,Math.max(0,_-z)),T=Math.min(1,Math.max(0,k-c)),R=M.h,A=M.N,D=R[c*A+z]*(1-L)+R[c*A+z+1]*L,B=R[(c+1)*A+z]*(1-L)+R[(c+1)*A+z+1]*L;return D*(1-T)+B*T}let i=new K,h=new K;function d(m,x,M){m.updateWorldMatrix(!0,!1),m.geometry.computeBoundingBox();let _=new K;m.matrixWorld.decompose(new K,new Ct,_);let k=m.geometry.boundingBox.clone();k.min.x-=x/_.x,k.max.x+=x/_.x,k.min.y-=x/_.y,k.max.y+=x/_.y,k.min.z-=x/_.z,k.max.z+=x/_.z,r.boxes.push({mat:m.matrixWorld.clone(),inv:m.matrixWorld.clone().invert(),bb:k,tag:M})}function p(m,x,M=[]){m.updateWorldMatrix(!0,!1);let _=m.geometry.attributes.position,k=new K,z=[],c=0,L=0,T=-1e9;for(let q=0;q<_.count;q+=Math.max(1,Math.floor(_.count/2e3)))k.fromBufferAttribute(_,q).applyMatrix4(m.matrixWorld),z.push([k.x,k.z]),c+=k.x,L+=k.z,T=Math.max(T,k.y);c/=z.length,L/=z.length;let R=0,A=0,D=0;for(let[q,$]of z)R+=(q-c)**2,A+=(q-c)*($-L),D+=($-L)**2;let B=.5*Math.atan2(2*A,R-D),P=Math.cos(B),O=Math.sin(B),W=1e9,C=-1e9;for(let[q,$]of z){let V=(q-c)*P+($-L)*O;W=Math.min(W,V),C=Math.max(C,V)}r.lines.push({ax:c+P*W,az:L+O*W,bx:c+P*C,bz:L+O*C,r:x,top:T+x,gaps:M.map(([q,$])=>(q-c)*P+($-L)*O-W),long:C-W})}let f={r:0,slope:0,to:0};function v(m,x){let M=1e9;for(let z of m.gaps)Math.abs(z-x)<Math.abs(M)&&(M=z-x);let _=Math.abs(M),k=Math.min(1,Math.max(0,(_-Ty)/T2));return f.r=m.r*k*k*(3-2*k),f.slope=m.r*6*k*(1-k)/T2,f.to=_>1e8||_<.02?0:Math.sign(M),f}function u(m,x){let M=m.dot(x);M<0&&m.addScaledVector(x,-M)}function l(m){let x=1e9;for(let _ of r.boxes)x=Math.min(x,_.bb.clampPoint(i.copy(m).applyMatrix4(_.inv),i).applyMatrix4(_.mat).distanceTo(m));for(let _ of r.lines){let k=_.bx-_.ax,z=_.bz-_.az,c=Math.min(1,Math.max(0,((m.x-_.ax)*k+(m.z-_.az)*z)/(k*k+z*z||1)));x=Math.min(x,Math.hypot(Math.max(0,Math.hypot(m.x-_.ax-c*k,m.z-_.az-c*z)-_.r),Math.max(0,m.y-_.top)))}let M=r.trunk;return M&&(x=Math.min(x,Math.hypot(Math.max(0,Math.hypot(m.x-M.x,m.z-M.z)-M.r),Math.max(0,m.y-M.top)))),x}function b(m,x,M){if(!M)for(let k of r.boxes){if(i.copy(m).applyMatrix4(k.inv),!k.bb.containsPoint(i))continue;let z=[i.x-k.bb.min.x,k.bb.max.x-i.x,1/0,k.bb.max.y-i.y,i.z-k.bb.min.z,k.bb.max.z-i.z],c=0;for(let L=1;L<6;L++)z[L]<z[c]&&(c=L);c===0?i.x=k.bb.min.x:c===1?i.x=k.bb.max.x:c===3?i.y=k.bb.max.y:c===4?i.z=k.bb.min.z:i.z=k.bb.max.z,m.copy(i.applyMatrix4(k.mat)),x&&(h.set(c===0?-1:c===1?1:0,c===3?1:0,c===4?-1:c===5?1:0).transformDirection(k.mat),u(x,h))}for(let k of r.lines){if(m.y>k.top)continue;let z=k.bx-k.ax,c=k.bz-k.az,L=z*z+c*c||1,T=Math.min(1,Math.max(0,((m.x-k.ax)*z+(m.z-k.az)*c)/L)),R=m.x-(k.ax+T*z),A=m.z-(k.az+T*c),D=Math.hypot(R,A),B=k.gaps?.length?v(k,T*k.long):(f.r=k.r,f.slope=f.to=0,f);if(D<B.r){let P=B.r/Math.max(D,1e-4);if(m.x=k.ax+T*z+R*P,m.z=k.az+T*c+A*P,x&&D>1e-4){let O=z/k.long*B.to,W=c/k.long*B.to,C=1/Math.hypot(1,B.slope),q=Math.min(0,x.x*R/D+x.z*A/D);u(x,h.set((R/D+O*B.slope)*C,0,(A/D+W*B.slope)*C)),x.x-=O*q*.8,x.z-=W*q*.8}}}let _=r.trunk;if(_&&m.y<_.top){let k=m.x-_.x,z=m.z-_.z,c=Math.hypot(k,z);if(c<_.r){let L=_.r/Math.max(c,1e-4);m.x=_.x+k*L,m.z=_.z+z*L,x&&c>1e-4&&u(x,h.set(k/c,0,z/c))}}}let y=new K;function E(m,x=!1,M=1/60){let _=e.position,k=Math.hypot(m.x,m.z);if(k<1e-6)return;let z=k*ma,c=m.x/k,L=m.z/k,T=Math.max(1,Math.ceil(z/.2)),R=0;for(let O=1;O<=T&&!R;O++){let W=z*O/T;y.set(_.x+c*W,_.y,_.z+L*W),b(y,null,x),Math.abs(y.x-_.x-c*W)+Math.abs(y.z-_.z-L*W)>1e-5&&(R=W)}if(!R)return;if(R<z){let O=y.x,W=y.z;y.set(_.x+m.x*ma,_.y,_.z+m.z*ma),b(y,null,x),(y.x-_.x)*c+(y.z-_.z)*L>(O-_.x)*c+(W-_.z)*L+.01&&y.set(O,_.y,W)}let A=y.x-_.x,D=y.z-_.z,B=Math.hypot(A,D);if(B>1e-9){let O=(B+by)/B;A*=O,D*=O}if(Math.hypot(A,D)/ma<k){let O=1-Math.exp(-_y*M);m.x+=(A/ma-m.x)*O,m.z+=(D/ma-m.z)*O}}function g(m,x=!1,M=1/60){let _=e.position;if(b(_,m,x),x){let D=w(_.x,_.z)+r.eye,B=D-r.stood,P=M>0&&Math.abs(B)<.5;r.slope=P?r.slope+(B/M-r.slope)*(1-Math.exp(-12*M)):0,r.rise=P&&Number.isFinite(r.left)?(_.y-r.left)/M-r.slope:0,r.stood=D,r.left=_.y,r.since=0;return}let k=l(_);r.close=k<Ly[r.close?1:0];let z=r.close?Math.min(e.near,Sc):r.was&&!r.hold?zy:e.near;r.was=r.close,z!==e.near&&(e.near=z,e.updateProjectionMatrix());let c=Math.max(0,s(_.x,_.z))+r.eye;if(!m){_.y<c&&(_.y=c),r.stood=NaN;return}let L=w(_.x,_.z)+r.eye,T=_.y-L,R=m.y>Math.max(Ey,My*Math.hypot(m.x,m.z)),A=L-r.stood;if(r.stood=L,M>0&&(r.slope+=((Math.abs(A)<.5?A/M:0)-r.slope)*(1-Math.exp(-12*M))),!R&&T<z2&&M>0){let D=Math.abs(A)<.5&&Math.abs(_.y-m.y*M-r.left)<.005,B=(D?r.left-L:T-Math.min(0,m.y)*M)+r.slope*M,P=D?r.rise:Math.min(0,m.y),O=Sy*(.4+.6*Math.min(1,(r.since+=M)/.7)**2),W=Math.exp(-O*M),C=P+O*B,q=(B+C*M)*W;r.rise=(P-O*C*M)*W,_.y=L+q,r.left=_.y,m.y<0&&(m.y=0)}else r.rise=0,r.left=NaN;_.y<c-L2&&(_.y=c-L2,m.y<0&&(m.y=0),r.rise<0&&(r.rise=0)),m.y<0&&!(T<z2)&&(m.y=Math.max(m.y,-Ay*(_.y-c)))}let S=[...Array(6)].map((m,x)=>[.7*Math.cos(x*Math.PI/3),.7*Math.sin(x*Math.PI/3)]);function w(m,x){let M=2*Math.max(0,s(m,x));for(let[_,k]of S)M+=Math.max(0,s(m+_,x+k));return M/(S.length+2)}return{COLLIDE:r,solid:l,groundY:s,level:w,pushOut:b,brake:E,registerBox:d,registerLine:p,buildGroundGrid:a,collideCamera:g}}function Ry(e,t){e?.addEventListener("animationend",o=>{o.animationName==="tip-fade"&&e.classList.add("gone")}),t?.addEventListener?.("change",()=>{t.matches&&e?.classList.remove("gone")})}var Dy=[[0,1],[3,1],[5,1],[7,.8],[9,.6],[11,.4],[13,.2]],By=[...Array(8)].map((e,t)=>[Math.cos(t*Math.PI/4),Math.sin(t*Math.PI/4)]);function Ny(e,t,o){let n=0;for(let[r,a]of Dy){if(a<=n)break;for(let[s,i]of By){let h=Math.min(1,Math.max(0,(e(t+r*s,o+r*i)+.1)/.25));if(n=Math.max(n,a*h*h*(3-2*h)),!r)break}}return n}function Hy(){let t=0,o=0,n=!1;return(r,a,s,i)=>{if(r)return n=!0,t=o=0,s;let h=s-a;if(n&&(n=!1,t=h>0&&h<.6?h:0,o=0,t))return s-t;if(!(t>.001))return t=0,s;let d=o+6*t,p=Math.exp(-6*i),f=(t+d*i)*p;return o=(o-6*d*i)*p,t=Math.max(0,Math.min(f,h)),s-t}}var B2={go:7.2,stop:10};function N2({camera:e,controls:t,canvas:o,hud:n,stickEl:r,collideCamera:a,brake:s=()=>{},fov0:i,touchFirst:h,onHeroKey:d,groundY:p=null,locked:f=()=>!1}){let v=n,u=0,l={on:!0,vel:new K,goal:new K,yaw:0,pitch:0,roll:0,lookX:0,lookY:0,drag:!1,lastX:0,lastY:0,fov0:i,push:{f:0,r:0}};function b(){let O=new K;e.getWorldDirection(O),l.pitch=Math.asin(xo.clamp(O.y,-1,1)),l.yaw=Math.atan2(-O.x,-O.z),l.roll=0,l.vel.set(0,0,0),l.goal.set(0,0,0),l.lookX=l.lookY=0}let y={f:0,r:0},E=!1;function g(){document.body.classList.contains("touch")||(document.body.classList.add("touch"),E=!0,v.setAttribute("aria-label","Drag to look around. Use the stick to move."),Ry(document.getElementById?.("turn"),globalThis.matchMedia?.("(orientation: landscape)")))}let S=O=>{O.pointerId===l.dragId&&(l.drag=!1,document.body.classList.remove("dragging"))};o.addEventListener("pointerdown",O=>{if(!(f()||!l.on||O.button>1)&&(O.pointerType==="touch"&&g(),!l.drag)){l.drag=!0,l.dragId=O.pointerId,l.lastX=O.clientX,l.lastY=O.clientY,document.body.classList.add("dragging");try{o.setPointerCapture(O.pointerId)}catch{}}}),addEventListener("pointermove",O=>{if(f()||!l.on||!l.drag||O.pointerId!==l.dragId)return;let W=O.pointerType==="touch"?.003:.0016,C=q=>Math.max(-150,Math.min(150,q));l.lookX-=C(O.clientX-l.lastX)*W,l.lookY-=C(O.clientY-l.lastY)*W,l.lastX=O.clientX,l.lastY=O.clientY}),addEventListener("pointerup",S),addEventListener("pointercancel",S),o.addEventListener("lostpointercapture",S),o.addEventListener("contextmenu",O=>{O.preventDefault(),l.drag&&S({pointerId:l.dragId})});let w=r.querySelector(".knob"),m={id:-1,cx:0,cy:0,R:40};function x(O){let W=O.clientX-m.cx,C=O.clientY-m.cy,q=Math.hypot(W,C),$=Math.min(q/m.R,1),V=q>0?W/q:0,H=q>0?C/q:0,N=$<.12?0:($-.12)/.88;y.r=V*N,y.f=-H*N,w.style.transform=`translate(${(V*$*m.R).toFixed(1)}px, ${(H*$*m.R).toFixed(1)}px)`}function M(O){O&&O.pointerId!==m.id||(m.id=-1,y.f=y.r=0,r.classList.remove("live"),w.style.transform="")}r.addEventListener("pointerdown",O=>{if(f()||m.id>=0)return;g();let W=r.getBoundingClientRect();m.cx=W.left+W.width/2,m.cy=W.top+W.height/2,m.id=O.pointerId,r.classList.add("live");try{r.setPointerCapture(O.pointerId)}catch{}x(O),O.preventDefault()}),r.addEventListener("pointermove",O=>{O.pointerId===m.id&&x(O)}),r.addEventListener("pointerup",M),r.addEventListener("pointercancel",M),r.addEventListener("lostpointercapture",M),h&&g();let _=Hy();function k(O){if(f())return;let C=O>0&&Math.abs(l.lookX)+Math.abs(l.lookY)<1e-7&&!P()?1:1-Math.exp(-O*14),q=l.lookX*C,$=l.lookY*C;l.lookX-=q,l.lookY-=$,l.yaw+=q,l.pitch=xo.clamp(l.pitch+$,-1.25,1.25);let V=l.yaw,H=l.pitch,N=Math.cos(H);l.push.f=(L.w?1:0)-(L.s?1:0)+y.f,l.push.r=(L.d?1:0)-(L.a?1:0)+y.r;let I=l.ground,Z=I&&I.update(e.position,O),oe=!!(Z&&Z.walk),J=oe?R.set(-Math.sin(V),0,-Math.cos(V)):R.set(-Math.sin(V)*N,Math.sin(H),-Math.cos(V)*N),re=A.set(Math.cos(V),0,-Math.sin(V)),X=D.set(0,0,0);L.w&&X.add(J),L.s&&X.sub(J),L.d&&X.add(re),L.a&&X.sub(re),(y.f||y.r)&&X.addScaledVector(J,y.f).addScaledVector(re,y.r);let ne=X.lengthSq()>0,ce=p?Math.max(0,p(e.position.x,e.position.z)):0,Q=p?Ny(p,e.position.x,e.position.z)*(1-Math.min(1,Math.max(0,(e.position.y-ce-6)/14))):0,te=Z?Z.speed:18,ee=te+(Math.min(te,9)-te)*Q;if(ne){let he=X.length();X.multiplyScalar(ee*Math.min(he,1)/he)}let Y=ne?B2.go:B2.stop;ne&&(u+=O,u>=.65&&v.classList.add("used"));let se=!I?.guiding;if(l.goal.lerp(X,1-Math.exp(-O*Y)),se&&s(l.goal,oe,1/0),l.vel.lerp(l.goal,1-Math.exp(-O*Y)),se&&s(l.vel,oe,O),!ne&&l.vel.lengthSq()<1e-4&&l.goal.lengthSq()<1e-4&&(l.vel.set(0,0,0),l.goal.set(0,0,0)),e.position.addScaledVector(l.vel,O),oe)I.constrain(e.position,l.vel,O);else{e.position.y<1.2&&(e.position.y=1.2,l.vel.y<0&&(l.vel.y=0));let he=e.position.x-14.5,ue=e.position.z,j=Math.hypot(he,ue);j>300&&(e.position.x=14.5+he*300/j,e.position.z=ue*300/j)}l.roll=0,e.rotation.set(H,V,0,"YXZ");let de=e.position.y;I?.guiding||a(l.vel,oe,O),e.position.y=_(oe,de,e.position.y,O),t.target.copy(e.position).addScaledVector(J,60)}let z=new Set(["w","a","s","d"]);function c(O){return O instanceof Element&&!!O.closest('input, select, textarea, [contenteditable="true"]')}addEventListener("keydown",O=>{if(f()||O.repeat||O.isComposing||O.metaKey||O.ctrlKey||O.altKey||c(O.target))return;let W=O.key.toLowerCase();if(W==="h"){l.ground?.guiding||d();return}z.has(W)&&(L[W]=!0,v.querySelector(`[data-key="${W}"]`).classList.add("held"),O.preventDefault())}),addEventListener("keyup",O=>{let W=O.key.toLowerCase();z.has(W)&&(L[W]=!1,v.querySelector(`[data-key="${W}"]`).classList.remove("held"))});let L={w:!1,a:!1,s:!1,d:!1};function T(){for(let O in L)L[O]=!1;v.querySelectorAll(".held").forEach(O=>O.classList.remove("held")),l.drag=!1,document.body.classList.remove("dragging"),l.lookX=l.lookY=0,l.vel.set(0,0,0),l.goal.set(0,0,0),M()}addEventListener("blur",T),addEventListener("focusin",O=>{c(O.target)&&T()}),addEventListener("visibilitychange",()=>{document.hidden&&T()});let R=new K,A=new K,D=new K;function B(O){if(f()||!(L.w||L.a||L.s||L.d)||(e.getWorldDirection(R),R.y=0,R.lengthSq()<1e-6))return;R.normalize(),A.set(-R.z,0,R.x);let W=Math.max(t.getDistance(),8)*.2*O;D.set(0,0,0),L.w&&D.addScaledVector(R,W),L.s&&D.addScaledVector(R,-W),L.d&&D.addScaledVector(A,W),L.a&&D.addScaledVector(A,-W),e.position.add(D),t.target.add(D);let C=t.target.x-14.5,q=t.target.z,$=Math.hypot(C,q);if($>260){let V=260/$,H=new K(C*(V-1),0,q*(V-1));t.target.add(H),e.position.add(H)}}function P(){return L.w||L.a||L.s||L.d||!!(y.f||y.r)||l.drag||l.vel.lengthSq()>1e-4||l.goal.lengthSq()>1e-4||Math.abs(l.lookX)+Math.abs(l.lookY)>1e-4}return{FLY:l,MOVE:y,KEYS:L,syncFromCamera:b,fly:k,walk:B,releaseMovement:T,enableTouch:g,active:P,get touchActive(){return E}}}function H2({renderer:e,q:t,touchFirst:o,dev:n,knobs:r,mirrorTarget:a,onDprChange:s,light:i=!1,hooks:h={}}){let d=o||t.get("tier")==="phone"||i;d&&(r.shadow=2048),n&&t.get("shadow")&&(r.shadow=+t.get("shadow"));let p=A=>Math.min(A,i?1:d?1.5:2),f=p(devicePixelRatio),v=()=>t.get("dpr")?Math.max(.5,Math.min(+t.get("dpr")||f,f)):f,u=v(),l=d?2e6:42e5,b=A=>{let D=innerWidth*innerHeight*A*A;return D>l?A*Math.sqrt(l/D):A},y={on:!t.has("capture")&&t.get("tier")!=="full"&&!t.get("dpr"),readyAt:0,t0:performance.now(),dts:[],span:0,period:1/0,late:0,calm:0,lastDown:0,lastStepUp:0,step:0,applied:[],undo:[],ups:[],ladder:d?[{dpr:1.25},{dpr:1},{kuwHalf:!0},{shadow:1024},{shadowHold:!0}]:[{dpr:1.5},{dpr:1.25},{mirror:256},{shadow:2048},{shadow:1024},{mirrorHalf:!0},{samples:0},{bladeNear:.5},{dpr:1}]},E=1/0;function g(){e.setDrawingBufferSize(innerWidth,innerHeight,b(u)),s()}function S(A){u=A,g()}let w,m=!1;function x(){clearTimeout(w),m=!1,w=setTimeout(()=>{m=innerWidth>0&&innerHeight>0},100)}function M(){return m?(m=!1,g(),!0):!1}function _(){typeof matchMedia=="function"&&matchMedia(`(resolution: ${devicePixelRatio}dppx)`).addEventListener("change",()=>{f=p(devicePixelRatio),u=Math.min(v(),E),x(),_()},{once:!0})}_();function k(A){let D=[];if(A.dpr!==void 0){if(A.dpr>=u)return null;let B=E;E=A.dpr,S(Math.min(u,E)),D.push(()=>{E=B,S(Math.min(v(),E))})}if(A.mirror){let B=a();if(!B)return null;let P=B.width;B.setSize(A.mirror,A.mirror),D.push(()=>B.setSize(P,P))}if(A.shadow){let B=r.shadow;r.shadow=Math.min(r.shadow||4096,A.shadow),D.push(()=>{r.shadow=B})}if(A.mirrorHalf){let B=r.mirrorHalf;r.mirrorHalf=!0,D.push(()=>{r.mirrorHalf=B})}if(A.shadowHold){let B=r.shadowHold;r.shadowHold=!0,D.push(()=>{r.shadowHold=B})}if(A.kuwHalf&&h.kuwHalf){let B=h.kuwHalf(!0);D.push(()=>h.kuwHalf(B))}if(A.samples!==void 0&&h.samples){let B=h.samples(A.samples);D.push(()=>h.samples(B))}if(A.bladeNear!==void 0&&h.bladeNear){let B=h.bladeNear(A.bladeNear);D.push(()=>h.bladeNear(B))}return y.applied.push(A),console.info("tier: "+JSON.stringify(A)+" (late frames)"),()=>{for(let B of D)B();y.applied.splice(y.applied.lastIndexOf(A),1),console.info("tier: back from "+JSON.stringify(A))}}let z=2e3,c=1e4;function L(A){return A.sort((D,B)=>D-B),A[Math.floor(A.length*.1)]}if(y.on&&typeof requestAnimationFrame=="function"){let A=[],D=0,B=performance.now(),P=O=>{let W=O-B;B=O,W>0&&W<200&&(A.push(W),D+=W),D>=z&&A.length>=30&&(y.period=Math.min(y.period,L(A)),A.length=0,D=0),!y.readyAt&&performance.now()-y.t0<6e4&&requestAnimationFrame(P)};requestAnimationFrame(O=>{B=O,requestAnimationFrame(P)})}function T(A,D,B=20){if(A>=200||(y.dts.push(A),y.span+=A,y.span<z||y.dts.length<30))return;let P=y.dts;y.dts=[],y.span=0,y.period=Math.min(y.period,L(P));let O=Math.max(1.5*y.period,B),W=0;for(let q of P)q>O&&W++;if(y.late=W/P.length,y.late>.2){if(y.calm=0,D-y.lastDown<4e3&&y.lastStepUp<y.lastDown)return;for(;y.step<y.ladder.length;){let q=y.step++,$=k(y.ladder[q]);if($){y.undo.push({i:q,undo:$}),y.lastDown=D;break}}return}y.calm=y.late<.02?y.calm+z:0;let C=y.undo[y.undo.length-1];y.calm<c||!C||(y.ups[C.i]||0)>=2||(y.undo.pop(),C.undo(),y.step=C.i,y.ups[C.i]=(y.ups[C.i]||0)+1,y.calm=0,y.lastStepUp=D)}return{memory:d,light:i,TIER:y,get dpr(){return u},fitDpr:b,applyDpr:S,tierApply:k,tierStep:T,wholeLadder:()=>{for(let A of y.ladder)k(A);y.step=y.ladder.length},requestResize:x,resizeForFrame:M,get resizePending(){return m}}}function Ec(e,t){let o=e.capabilities.getMaxAnisotropy();e.capabilities.getMaxAnisotropy=()=>Math.min(t,o)}function W2(e){let o=new Uint8Array(131072),n=30263;function r(f,v){let u=new Float32Array(f*v);for(let l=0;l<u.length;l++)n=Math.imul(n,1664525)+1013904223>>>0,u[l]=n/4294967296-.5;return(l,b)=>{let y=l*f/256,E=b*v/256,g=Math.floor(y),S=Math.floor(E),w=y-g,m=E-S,x=M=>u[M*f+g]*(1-w)+u[M*f+(g+1)%f]*w;return x(S)*(1-m)+x((S+1)%v)*m}}let a=r(256,256),s=r(108,132),i=r(36,95),h=r(21,18),d=f=>Math.min(255,Math.max(0,Math.round(127.5+255*f)));for(let f=0;f<256;f++)for(let v=0;v<256;v++){let u=2*(f*256+v),l=i(v,f);o[u]=d(.54*a(v,f)+.67*s(v,f)+.38*l),o[u+1]=d(1.08*h(v,f)+.46*l)}let p=new e.DataTexture(o,256,256,e.RGFormat);return p.wrapS=p.wrapT=e.RepeatWrapping,p.minFilter=p.magFilter=e.LinearFilter,p.needsUpdate=!0,p}var Mc=8,kc=12,Wy=2;function Oy(e,t,o=0,n=0,r=t){return e?Math.min(t,Math.ceil(t*(1-e/kc))+1+Math.ceil((o*1.3+n/4)*r)):t}var zc=(e,t=0)=>e+Wy+2+t;function O2(e,t){let o=!!e.createQuery,n=e.ANY_SAMPLES_PASSED,r=new St({name:"skyline",depthTest:!1,depthWrite:!1,colorWrite:!1,uniforms:t,vertexShader:"void main(){ gl_Position = vec4(position.xy, 0.0, 1.0); }",fragmentShader:`precision highp float; uniform sampler2D tDepth; uniform float uNear, uFar;
      void main(){ float dz = texelFetch(tDepth, ivec2(gl_FragCoord.xy), 0).r; if (uNear*uFar/(uFar-dz*(uFar-uNear)) >= 2100.) discard; gl_FragColor = vec4(1.0); }`}),a=new zo,s=[],i=new Le,h=new Le,d=new K,p=new K,f=new Ct,v=new Ct,u=new K,l=0,b=0,y=!1,E=!1,g=new Le,S=new Le;for(let w=0;o&&w<Mc;w++){let m=new Te(new ko(2,2/kc).translate(0,1-(2*w+1)/kc,0),r);m.frustumCulled=!1,m.renderOrder=w,m.onBeforeRender=()=>{e.beginQuery(n,s[w]||=e.createQuery())},m.onAfterRender=()=>e.endQuery(n),a.add(m)}return{scene:a,get clear(){return l},line(w,m){if(!o)return m;if(y&&e.getQueryParameter(s[Mc-1],e.QUERY_RESULT_AVAILABLE)){for(y=!1,l=0;!E&&l<Mc&&!e.getQueryParameter(s[l],e.QUERY_RESULT);)l++;i.copy(g),h.copy(S),b=l?4:20}if(!l)return m;i.decompose(d,f,u),w.matrixWorld.decompose(p,v,u);let x=f.angleTo(v),M=d.distanceTo(p),_=.5*m*Math.abs(w.projectionMatrix.elements[5]);return x>.2||M>2||!h.equals(w.projectionMatrix)?(l=0,E=y,b=Math.min(b,4),m):Oy(l,m,x,M,_)},ask(w){return!o||y||e.isContextLost()||b-- >0?!1:(y=!0,E=!1,g.copy(w.matrixWorld),S.copy(w.projectionMatrix),!0)}}}function P2({renderer:e,samples:t,halfKuwahara:o=!1,lean:n=!1}){let r=new cn(2,2,{minFilter:eo,magFilter:eo,colorSpace:Eo,samples:t});r.depthTexture=new Ds(2,2),r.depthTexture.type=Lf;let a=new zo,s=new Cf(-1,1,1,-1,0,1),i=new St({defines:{FAST:1,CEL:0},uniforms:{tPaper:{value:W2(Be)},tDiffuse:{value:r.texture},tDepth:{value:r.depthTexture},tBox:{value:null},uRes:{value:new Me(2,2)},uRadius:{value:4},uGrain:{value:.04},uMix:{value:.12},uEdge:{value:.35},uSat:{value:1.1},uCel:{value:0},uSepia:{value:.1},uTime:{value:0},uNear:{value:.5},uFar:{value:6e3}},vertexShader:`varying vec2 vUv;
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
      }`});a.add(new Te(new ko(2,2),i));let h=new St({defines:{FAST:0,CEL:0},uniforms:i.uniforms,vertexShader:i.vertexShader,fragmentShader:i.fragmentShader}),d=new zo;d.add(new Te(new ko(2,2),h));let p=O2(e.getContext(),{tDepth:i.uniforms.tDepth,uNear:i.uniforms.uNear,uFar:i.uniforms.uFar}),f=0;function v(V,H,N){let I=e.autoClear;V.scissorTest=!1,e.setRenderTarget(V),e.clear(),V.scissor.set(0,0,V.width,Math.min(N,V.height)),V.scissorTest=!0,e.setRenderTarget(V),e.autoClear=!1,e.render(H,s),e.autoClear=I,V.scissorTest=!1}let u=o,l=n,b,y,E=()=>l&&!u;function g(){let V=u?eo:So,H={type:Ko,minFilter:V,magFilter:V,depthBuffer:!1,generateMipmaps:!1};if(b?.dispose(),y?.dispose(),E()){let N={type:jo,colorSpace:Eo,depthBuffer:!1,generateMipmaps:!1},I=Z=>new cn(2,2,{...N,minFilter:Z,magFilter:Z});b=I(eo),y=I(So)}else b=new cn(2,2,{...H,minFilter:So,magFilter:So}),y=new cn(2,2,H);for(let N of[i,S,w])!!N.defines.LEAN!==E()&&(E()?N.defines.LEAN=1:delete N.defines.LEAN,N.needsUpdate=!0)}let S=new St({glslVersion:_a,defines:{LEAN_VAR:"1.20"},uniforms:{tA:{value:null},uStep:{value:new Me}},vertexShader:`varying vec2 vUv;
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
      }`}),w=new St({glslVersion:_a,defines:{LEAN_VAR:"1.20"},uniforms:{tA:{value:null},uStep:{value:new Me}},vertexShader:S.vertexShader,fragmentShader:`precision highp float;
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
      }`});g();let m=new zo,x=new zo;m.add(new Te(new ko(2,2),S)),x.add(new Te(new ko(2,2),w));let M=(()=>{let V=e.getContext();return!!(V.getExtension("EXT_color_buffer_float")||V.getExtension("EXT_color_buffer_half_float"))})();M||console.warn("post: no float colour buffers - Kuwahara keeps the 100-tap loop");function _(){let V=e.getPixelRatio(),H=Math.floor(innerWidth*V),N=Math.floor(innerHeight*V);r.setSize(H,N);let I=u?.5:1;b.setSize(Math.ceil(H*I),Math.ceil(N*I)),y.setSize(b.width,b.height),i.uniforms.tDepth.value=r.depthTexture,i.uniforms.uRes.value.set(H,N)}_();let k=null,z=V=>{k=V},c=null,L=V=>{c=V},T=[],R=V=>{T.push(V)};function A(V,H,N){D(V,H,N),c?.(r,H);for(let I of T)I(r,H)}function D(V,H,N){i.uniforms.uNear.value=H.near,i.uniforms.uFar.value=H.far,e.setRenderTarget(r),e.render(V,H);let I=k?k(r,H):r.texture;i.uniforms.tDiffuse.value=I;let Z=M&&!N.kuwLoop&&i.uniforms.uRadius.value===4&&i.uniforms.uMix.value>.001,oe=i.uniforms.uCel.value>.001?1:0,J=Z&&!u&&!oe&&N.skyline!==!1,re=J?p.line(H,r.height):r.height,X=f===2?re:r.height,ne=X<r.height;if(A.line=X/r.height,Z){let Y=S.uniforms;Y.tA.value=I,Y.uStep.value.set(1/r.width,0),ne?v(b,m,zc(X,3)):(e.setRenderTarget(b),e.render(m,s)),w.uniforms.tA.value=b.texture,w.uniforms.uStep.value.set(0,1/b.height),ne?v(y,x,zc(X)):(e.setRenderTarget(y),e.render(x,s)),i.uniforms.tBox.value=y.texture}let ce=i.defines;(ce.FAST!==+Z||ce.CEL!==oe)&&(ce.FAST=+Z,ce.CEL=oe,i.needsUpdate=!0),e.setRenderTarget(null),re<r.height&&!f&&(f=1,e.compileAsync(d,s).then(()=>{f=2},()=>{}));let Q=J&&p.ask(H);if(!ne&&!Q)return e.render(a,s);let te=e.autoClear,ee=e.getPixelRatio();e.clear(),e.autoClear=!1,Q&&e.render(p.scene,s),ne&&(e.setScissorTest(!0),e.setScissor(0,0,r.width,(X+.5)/ee)),e.render(a,s),ne&&(e.setScissor(0,(X+.5)/ee,r.width,r.height),e.render(d,s),e.setScissorTest(!1)),e.autoClear=te}async function B(V,H,N=null,I=[]){let Z=e.getRenderTarget(),oe=V.fog;try{e.setRenderTarget(r);let J=N?e.compileAsync(P(N),H,V):e.compileAsync(V,H),re=null;try{V.fog=null,re=I.length&&e.compileAsync(P(I),H,V)}finally{V.fog=oe}let X=M&&Promise.all([m,x].map(ce=>e.compileAsync(ce,s)));e.setRenderTarget(null),i.defines.FAST=+M;let ne=e.compileAsync(a,s);await Promise.all([J,re,X,ne])}finally{e.setRenderTarget(Z)}}let P=V=>({traverse:H=>V.forEach(H),traverseVisible(){}});function O(V,H,N){let I=e.getRenderTarget();try{e.setRenderTarget(r),e.compile(P([V]),N,H)}finally{e.setRenderTarget(I)}}function W(V){r.samples!==V&&(r.samples=V,r.dispose())}function C(V){u!==!!V&&(u=!!V,g(),_())}function q(V){l!==!!V&&(l=!!V,g(),_())}return{material:i,skyline:p,resize:_,render:A,setDay:z,setOver:L,addOver:R,prepare:B,prepareOne:O,targets:()=>[{name:"painterly "+r.samples+"x",w:r.width,h:r.height,bpp:8*(r.samples+1)},{name:"kuwahara",w:b.width,h:b.height,bpp:E()?8:16}],setSamples:W,setKuwaharaHalf:C,setLean:q,get kuwaharaHalf(){return u},get samples(){return r.samples},get target(){return r}}}function nl(e,t,o){let n=Math.max(0,Math.min(1,(o-e)/(t-e)));return n*n*(3-2*n)}function C2(e,t){let o=e?.uniforms?.uGroundBox?.value;if(!o)return 0;let n=Math.max(o.x-t.x,0,t.x-o.x-o.z),r=Math.max(o.y-t.z,0,t.z-o.y-o.w),a=Math.hypot(n,r);return a<=8?1:1-nl(8,32,a)*(1-nl(.06,.16,(t.y-.02)/a))}function F2(e,t,o,n){let r=e?.tex?.image,a=e?.uniforms?.uGroundBox?.value;if(!r?.data||!a||t.y>10||t.y<.5)return o;let{width:s,height:i,data:h}=r,d=(t.x-a.x)*s/a.z-1,p=(t.z-a.y)*i/a.w-1;if(!(d>=-.5&&p>=-.5&&d<s-1&&p<i-1))return o;let f=Math.max(0,d),v=Math.max(0,p),u=Math.floor(f),l=Math.floor(v),b=f-u,y=v-l,E=4*(u+l*s)+3,g=E+4*s,S=h[E]+(h[E+4]-h[E])*b,w=h[g]+(h[g+4]-h[g])*b,m=8-(S+(w-S)*y)*(16/255),x=nl(2.9,6.3,m)*(1-nl(5.5,10,t.y));return o+(Math.min(n?.085:.13,o)-o)*x}var cs=class e extends Te{constructor(t,o={}){super(t),this.isReflector=!0,this.type="Reflector",this.camera=new Rs;let n=this,r=o.color!==void 0?new st(o.color):new st(8355711),a=o.textureWidth||512,s=o.textureHeight||512,i=o.clipBias||0,h=o.shader||e.ReflectorShader,d=o.multisample!==void 0?o.multisample:4,p=new Of,f=new K,v=new K,u=new K,l=new Le,b=new K(0,0,-1),y=new ot,E=new K,g=new K,S=new ot,w=new Le,m=new Le,x=this.camera,M=new cn(a,s,{samples:d,type:Ko}),_=new Le;this.projectionInverse=_,o.soft&&(M.texture.generateMipmaps=!0,M.texture.minFilter=Dr,M.depthTexture=new Ds(a,s));let k=new St({name:h.name!==void 0?h.name:"unspecified",uniforms:Hf.clone(h.uniforms),fragmentShader:h.fragmentShader,vertexShader:h.vertexShader});k.uniforms.tDiffuse.value=M.texture,k.uniforms.color.value=r,k.uniforms.textureMatrix.value=w,this.material=k,this.onBeforeRender=function(z,c,L){if(n.holdAll&&!n.holdDirection||(v.setFromMatrixPosition(n.matrixWorld),u.setFromMatrixPosition(L.matrixWorld),l.extractRotation(n.matrixWorld),f.set(0,0,1),f.applyMatrix4(l),E.subVectors(v,u),E.dot(f)>0))return;if(E.reflect(f).negate(),E.add(v),l.extractRotation(L.matrixWorld),b.set(0,0,-1),b.applyMatrix4(l),b.add(u),g.subVectors(v,b),g.reflect(f).negate(),g.add(v),x.position.copy(E),n.holdAll){x.updateMatrixWorld(),w.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),w.multiply(m),w.multiply(x.matrixWorldInverse),w.multiply(n.matrixWorld);return}if(x.up.set(0,1,0),x.up.applyMatrix4(l),x.up.reflect(f),x.lookAt(g),x.far=L.far,x.updateMatrixWorld(),x.projectionMatrix.copy(L.projectionMatrix),x.projectionMatrix.elements[8]*=-1,n.margin>1){let P=x.projectionMatrix.elements,O=n.margin;P[0]/=O,P[5]/=O,P[8]/=O,P[9]/=O}{let P=x.projectionMatrix.elements,O=P[14]/(P[10]-1),W=6e4;P[10]=-(W+O)/(W-O),P[14]=-2*W*O/(W-O)}m.copy(x.projectionMatrix),w.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),w.multiply(x.projectionMatrix),w.multiply(x.matrixWorldInverse),w.multiply(n.matrixWorld),p.setFromNormalAndCoplanarPoint(f,v),p.applyMatrix4(x.matrixWorldInverse),y.set(p.normal.x,p.normal.y,p.normal.z,p.constant);let T=x.projectionMatrix;if(S.x=(Math.sign(y.x)+T.elements[8])/T.elements[0],S.y=(Math.sign(y.y)+T.elements[9])/T.elements[5],S.z=-1,S.w=(1+T.elements[10])/T.elements[14],y.multiplyScalar(2/y.dot(S)),T.elements[2]=y.x,T.elements[6]=y.y,T.elements[10]=y.z+1-i,T.elements[14]=y.w,n.holdTexture)return;_.copy(T).invert(),n.visible=!1;let R=z.getRenderTarget(),A=z.xr.enabled,D=z.shadowMap.autoUpdate;z.xr.enabled=!1,z.shadowMap.autoUpdate=!1,z.setRenderTarget(M),z.state.buffers.depth.setMask(!0),z.autoClear===!1&&z.clear(),z.render(c,x),z.xr.enabled=A,z.shadowMap.autoUpdate=D,z.setRenderTarget(R);let B=L.viewport;B!==void 0&&z.state.viewport(B),n.visible=!0},this.getRenderTarget=function(){return M},this.dispose=function(){M.dispose(),n.material.dispose()}}};cs.ReflectorShader={name:"ReflectorShader",uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null}},vertexShader:`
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

		}`};function I2(e){let t=null,o=!1,n=!1,r=!1,a=0,s=e.ANY_SAMPLES_PASSED_CONSERVATIVE;return{update(i){return i||(n=r=!1,a=0),t&&!o&&e.getQueryParameter(t,e.QUERY_RESULT_AVAILABLE)&&(r=n&&!e.getQueryParameter(t,e.QUERY_RESULT),e.deleteQuery(t),t=null),r},begin(i){t||i<a||!e.createQuery||e.isContextLost()||(t=e.createQuery(),t&&(n=o=!0,e.beginQuery(s,t),a=i+(r?75:240)))},end(){o&&(e.endQuery(s),o=!1)}}}function q2(e,t,o,n,r=!1){return e&&o>=0&&o<(t?330:r?125:n?63:32)}function G2({renderer:e,camera:t,scene:o,memoryTier:n,time:r,shadow:a,boatWaterline:s,sun:i,dev:h=[],ground:d=null,seen:p=null,mirror:{MIRROR:f,MIRROR_KEEP:v,LOD:u,knobs:l,applyBladeLod:b,skip:y=[],leaf:E=null,holdFrame:g=null,lods:S=null}}){let w=new cs(new $f(2620,72),{clipBias:0,textureWidth:512,textureHeight:512,color:16777215,soft:!0,multisample:n&&!(typeof location<"u"&&/[?&]mmsaa=4/.test(location.search))?0:4});w.margin=n?1.12:1;{let B=e.getContext();!B.getExtension("EXT_color_buffer_float")&&!B.getExtension("EXT_color_buffer_half_float")&&(w.getRenderTarget().texture.type=jo)}w.rotation.x=-Math.PI/2,w.position.set(14.5,.02,0);let m=w.material;m.uniforms.uSwell={value:new ot};let x=w.userData.swell=Ou(m.uniforms.uSwell.value);m.uniforms.uTime=r,m.uniforms.uAway={value:0},m.uniforms.uClean={value:1},Object.assign(m.uniforms,{uShMatrix:a.matrix,uShMap:a.map,uShNear:a.near,uShSize:a.size,uShOn:a.on,uShLite:a.lite}),m.uniforms.uBoatPointCount={value:0},m.uniforms.uBoatPlanes={value:Array.from({length:32},()=>new K)},m.uniforms.uBoatCenter={value:new Me},s.then(B=>{Py(B).forEach((P,O)=>m.uniforms.uBoatPlanes.value[O].set(...P)),m.uniforms.uBoatCenter.value.set(...B.center),m.uniforms.uBoatPointCount.value=B.polygon.length}).catch(B=>console.error(B));let M=w.getRenderTarget();w.userData.mirror={width:512,setSize(B){this.width=B,this.shape()},shape(){let B=n?Math.sqrt(xo.clamp(t.aspect,.4,2.5)):1,P=4*Math.round(this.width*B/4),O=4*Math.round(this.width/B/4);(P!==M.width||O!==M.height)&&M.setSize(P,O)}};let _=I2(e.getContext()),k=-1/0;Object.assign(m.uniforms,{tMirrorDepth:{value:M.depthTexture},uMirrorProjInv:{value:w.projectionInverse},uMirrorRad:{value:new Me(1,1)},uMirrorSize:{value:new Me(M.width,M.height)},uSoft:{value:new Me(.008,1)}}),m.uniforms.uSun=i,m.uniforms.uGlitter={value:new ot(.1,1.05,.14,.78)},Object.assign(m.uniforms,{uBoatAxis:Ye.axis,uBoatHeave:Ye.heave,uBoatRoll:Ye.roll,uBoatPitch:Ye.pitch}),m.uniforms.uCamF={value:new Me(0,-1)},m.uniforms.uVfov={value:xo.degToRad(t.fov)},m.uniforms.uCamPitch={value:0},d&&Object.assign(m.uniforms,d.uniforms,{uBedTile:Wr.bed}),n&&(m.defines=Object.assign(m.defines||{},{CHEAP_WATER:""}));for(let B of h)m.defines=Object.assign(m.defines||{},{["WDEV_"+B.toUpperCase()]:""});w.updateMatrixWorld(!0),m.uniforms.uSeaWorldInverse={value:w.matrixWorld.clone().invert()},m.polygonOffset=!1,d&&(m.blending=Sf,m.blendSrcAlpha=Ef,m.blendDstAlpha=Mf),m.vertexShader=`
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
      radius+=vec2(1.52/${(2*ro.half).toFixed(1)})+1.1/max(vec2(1.),uShSize);
      vWaterShadow=vec4(max(vec2(0.),centre-radius),min(vec2(1.),centre+radius));`:"vWaterShadow=vec4(0.,0.,1.,1.);"}
      gl_Position = projectionMatrix * viewMatrix * wp;
    }`,m.fragmentShader=`
    ${Yt}
    ${d?`#define WATER_GROUND
`+dn+x1:""}
    ${wm}
    ${H1}
    uniform sampler2D tDiffuse;
    uniform sampler2D tMirrorDepth;
    uniform mat4 uShMatrix;
    ${Ka}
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
    ${Pu}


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

    float brokenLine(float off, float run, float seed, float px, float slim) {
      float o = 0., k = max(.0018, .7*px); if (off > .24 || off < -.03 || px > .05) return 0.;
      for (int i = 0; i < 2; i++) { float f = float(i), u = run*(1. - .23*f) + .022*uTime*(1. - 1.6*f) + 5.3*f, cell = floor(u); vec2 id = vec2(cell, seed + 13.*f); float a = hash(id), b = hash(id.yx + 2.9); if (a > .40 - .14*f) continue;
        float x = (fract(u) - .5)/mix(.24, .46, b), body = 1. - x*x; if (body <= 0.) continue;
        float w = mix(.007, .017, b)*slim*body*(.8 + .2*sin(run*31. + 9.*a)), at_ = .040 + .085*f + .030*(b - .5) + .006*sin(.5*uTime + 6.*a) - .010*x*x; o = max(o, (1. - smoothstep(w - .3*k, w + k, abs(off - at_)))*smoothstep(0., .3, body)); }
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



      float pxA_ = max(fwidth(atan(-toP.y, length(toP.xz))), 1e-5), hE_ = max(-toP.y, .05);
      float farRoom = smoothstep(2.5, 4.5, (atan(hE_ / 1200.) - atan(hE_ / 2620.)) / pxA_);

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
              * (1.0 - 0.5 * farRoom * smoothstep(1200.0, 2500.0, d));
      k = mix(k, 0.60, solid);








      float shoreM = 12.0, litSun = 1.0;
      #if defined(LOOK_SHALLOWS) && defined(WATER_GROUND)
      shoreM = coast;
      #endif
      #ifdef LOOK_SHADE
      if (uShOn > 0.5) {
        vec3 c = vShCoord.xyz / vShCoord.w;
        if (c.x > vWaterShadow.x && c.x < vWaterShadow.z && c.y > vWaterShadow.y && c.y < vWaterShadow.w && c.z > 0.0 && c.z < 1.0) {
          const float BOX = ${(2*ro.half).toFixed(1)};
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
      meltTo = mix(col, meltTo, farRoom);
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
          glint = step(h1, likely * uGlitter.y * mix(0.25, 1.5, row)) * flash * dab * mix(0.45, 1.0, h2) * seam.x * seam.y * smoothstep(0.8, 1.9, ang)
                * smoothstep(0.70, 0.90, dot(normalize(toP.xz + vec2(1e-6, 0.0)), gn));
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

      { float line_ = brokenLine(boatGap - .030, boatRun*3.1, 1., planePx, 1.);

        if (moored > .9) { vec2 q_ = pierFrame(fromPier); bool leg_ = abs(q_.x) > 1.26; vec2 s_ = vec2(q_.x < 0. ? -1. : 1., q_.y < 0. ? -1. : 1.), f_ = q_ - s_*(leg_ ? vec2(${nt.end}) : vec2(0., ${nt.middle})), m_ = q_ - vec2(${nt.mooring});
          vec2 e_ = abs(f_) - vec2(.092, .052); float wood_ = leg_ ? length(max(e_, 0.)) + min(max(e_.x, e_.y), 0.) : length(f_) - .086, pile_ = length(m_) - .097, id_ = 3. + s_.x*(leg_ ? 2. : 0.) + 7.*s_.y, seam_ = smoothstep(.004, .030, abs(wood_ - pile_));
          if (pile_ < wood_) { wood_ = pile_; f_ = m_; id_ = 41.; }
          if (wood_ < .2) line_ = max(line_, seam_*brokenLine(wood_ + .020, (atan(f_.y, f_.x)/6.2831853 + .5)*4., id_, planePx, .50)); }
        col = mix(col, base*1.25 + .23, .90*line_*mix(.72, 1., litSun)); }
      if (inBoat) discard;
      col*=(1.-vec3(.25,.18,.12)*hullShade)*(1.-vec3(.68,.60,.50)*hullWet);
      gl_FragColor = vec4(srgb2lin(col), (1.-transmission)*(1.-uAway*(1.-smoothstep(14.,30.,length(toP.xz)))));
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
    }`;{let B=w.onBeforeRender,P=new Ut,O=new Le,W=[],C=w.userData.mirrored={seen:!0};w.drawMirror=function(...$){if(l.noMirror)return;let V=l.mirrorHoldMode!=="texture";w.holdAll=c&&V,w.holdDirection=l.mirrorHoldMode==="direction",w.holdTexture=c&&!V,c||w.userData.mirror.shape();let H=()=>{B.apply(this,$);let oe=w.camera.projectionMatrix.elements;m.uniforms.uMirrorRad.value.set(oe[0]/2,oe[5]/2),m.uniforms.uMirrorSize.value.set(M.width,M.height)};if(c){(!w.holdAll||w.holdDirection)&&H();return}L.copy(t.matrixWorld),T.copy(t.projectionMatrix),k=performance.now(),S&&S.mirror(),f.value=1;let N=a.lite.value;N&&l.mirrorPlain!==!1&&(a.lite.value=2);let I=v.value;l.mirrorKeep===void 0&&(v.value=F2(d,t.position,I,n));let Z=l.mirrorKeep===void 0?C2(d,t.position):0;b(t,v.value,u.value>=.5,l.lodRangeOff,!0,Z),E&&E.mirror();for(let oe of y)W.push(oe.visible),oe.visible=!1;try{H()}finally{f.value=0,a.lite.value=N,v.value=I;for(let oe=y.length-1;oe>=0;oe--)y[oe].visible=W.pop();E&&E.main(),S&&S.main(),b(t,1,u.value>=.5,l.lodRangeOff)}};let q=o.onAfterShadows;o.onAfterShadows=function($,V,H){q&&q.apply(this,arguments),!(H!==t||!w.visible)&&(O.multiplyMatrices(H.projectionMatrix,H.matrixWorldInverse),P.setFromProjectionMatrix(O),(!w.frustumCulled||P.intersectsObject(w))&&(!p||(C.seen=p(H)))&&w.drawMirror($,V,H))},w.onBeforeRender=function($,V,H){H===t&&_.begin(performance.now())},w.onAfterRender=function($,V,H){H===t&&_.end()}}w.renderOrder=1,o.add(w);let z=new K,c=!1,L=new Le,T=new Le,R=()=>l.mirrorHold!==void 0&&l.mirrorHold!==null?!!l.mirrorHold:(l.mirrorHalf!==void 0?l.mirrorHalf:n)&&!l.mirrorEveryFrame&&!!(g?g():(A++&1)===1),A=0;function D(B,P,O=!1,W=null){let C=W?Math.hypot(B.position.x-W.x,B.position.z-W.z):1/0,q=O?0:xo.smoothstep(C,3.2,6.4);P.value=w.position.y=.02+q*(B1(m.uniforms.uTime.value)-.02)+x.tick(m.uniforms.uTime.value),w.updateMatrixWorld(),m.uniforms.uSeaWorldInverse.value.copy(w.matrixWorld).invert(),B.updateWorldMatrix(!0,!1);let $=L.equals(B.matrixWorld)&&T.equals(B.projectionMatrix),V=_.update($),H=performance.now()-k;l.mirrorHold!=null||l.mirrorEveryFrame||l.mirrorHalf===!1?c=R()&&(l.mirrorHold!=null||$):c=q2($,V,H,n,R()),!(c&&l.mirrorHoldMode!=="texture")&&(B.getWorldDirection(z),w.material.uniforms.uCamPitch.value=Math.min(Math.max(-z.y,0),1),w.material.uniforms.uVfov.value=xo.degToRad(B.fov),z.y=0,z.lengthSq()>1e-6&&(z.normalize(),w.material.uniforms.uCamF.value.set(z.x,z.z)))}return{mesh:w,updateCamera:D,swell:x}}function Py({polygon:e,center:t}){return e.map(([o,n],r)=>{let[a,s]=e[(r+1)%e.length],i=Math.hypot(a-o,s-n);if(!i)return[0,0,1];let h=(s-n)/i,d=(o-a)/i;return[h,d,h*(o-t[0])+d*(n-t[1])]})}var rl=.008333333333333333,Lc=e=>{let t=Math.sin(e*127.1+37.7)*43758.5453;return t-Math.floor(t)};function U2(e,t,o,n){return{d:[0,0],v:[0,0],a:[0,0],w:2*Math.PI*e,damping:t,drag:o,stiffening:n}}function $2(){return{remainder:0,trunk:U2(.29,.38,.45,1.8),branches:Array.from({length:6},(e,t)=>U2(.38*(.53+.3*Lc(t)),.6+.12*Lc(t+9),.1444*(.95+.35*Lc(t+3)),2.2))}}function V2(e,t,o,n){let r=Math.hypot(...t),a=e.drag*r/(1+r*r/36),s=e.w*e.w*(1+e.stiffening*(e.d[0]**2+e.d[1]**2));for(let i=0;i<2;i++)e.a[i]=a*t[i]-s*e.d[i]-2*e.damping*e.w*e.v[i]-.24*(o?.[i]||0),e.v[i]+=e.a[i]*n,e.d[i]+=e.v[i]*n}function j2(e,t,o,n){if(!(!Number.isFinite(t)||t<=0))for(e.remainder+=Math.min(t,.1);e.remainder+1e-10>=rl;)V2(e.trunk,o,null,rl),e.branches.forEach((r,a)=>V2(r,n[a],e.trunk.a,rl)),e.remainder-=rl}var fs={centers:[[28.627,9.169,-3.422],[29.807,11.739,-3.172],[30.407,10.414,-3.072],[32.167,10.289,-3.572],[31.942,8.319,-2.247],[33.517,13.904,-2.997]],radii:[[2.328,1.654,2.207],[2.25,1.576,1.722],[1.911,1.843,3.371],[1.484,2.013,2.255],[2.527,1.159,1.746],[2.047,2.124,1.406]],right:[1,0,0],depth:[0,0,1]};function K2({wind:e,collide:t}){let o={base:3,height:17,cx:24,cz:3,tmp:new Me,bbox:null,dynamics:$2(),uTrunk:{value:new Me},uBranch:{value:Array.from({length:6},()=>new Me)},uBase:{value:3},uHeight:{value:17},uFlutter:{value:0},uCentre:{value:new Me},uWidth:{value:12},init(s){this.bbox?this.bbox.union(s):this.bbox=s.clone(),s=this.bbox,this.base=s.min.y,this.height=s.max.y-s.min.y,this.cx=(s.min.x+s.max.x)/2,this.cz=(s.min.z+s.max.z)/2,this.uBase.value=this.base,this.uHeight.value=this.height,this.uCentre.value.set(this.cx,this.cz),this.uWidth.value=Math.max(s.max.x-s.min.x,s.max.z-s.min.z),t.trunk&&(t.trunk.top=this.base+.55*this.height)},step(s){let i=e();i.at(this.cx,this.base+this.height*.78,this.cz,this.tmp);let h=this.tmp.toArray();this.uFlutter.value=this.tmp.length();let d=Array.from({length:6},(p,f)=>{let v=f*2.39996323;return i.at(this.cx+Math.cos(v)*this.uWidth.value*.3,this.base+this.height*(.42+f*.095),this.cz+Math.sin(v)*this.uWidth.value*.3,this.tmp),this.tmp.toArray()});j2(this.dynamics,s,h,d),this.uTrunk.value.fromArray(this.dynamics.trunk.d),this.uBranch.value.forEach((p,f)=>p.fromArray(this.dynamics.branches[f].d))}},n={centers:{value:fs.centers.map(s=>new K(s[0],s[1],s[2]))},radii:{value:fs.radii.map(s=>new K(...s))},right:{value:new K(...fs.right)},depth:{value:new K(...fs.depth)}};return{Tree:o,TREE_VOLUME:n,BARK_DECL:`attribute float _girth; attribute vec3 _grain; varying float vGirth;
#define WOOD_REST (_girth > 0. ? _grain : position)
`,BARK_GIRTH:`
 vGirth = _girth > 0. ? _girth : 1.;
`}}function X2({scene:e,oilSun:t,plasterLive:o,visibleSunOn:n,shadow:r,knobs:a}){let s=new nr,i={base:new K(-.84,-.242,-.485).normalize(),light:null,t:.5};{let v=new Xf("#ffedd2",.55);v.castShadow=!0,v.shadow.mapSize.set(4096,4096);let u=v.shadow.camera;u.left=-ro.half,u.right=ro.half,u.top=ro.half,u.bottom=-ro.half,u.near=ro.near,u.far=ro.far,v.shadow.bias=-8e-5,v.shadow.normalBias=.055;let l=new Br;l.position.set(8,2,0),s.add(l),v.target=l,s.add(v),s.add(new Kf("#f4f2e8","#aeb492",.45)),i.light=v,h(.5)}function h(v){i.t=v;let u=(v-.5)*Math.PI*.85,l=i.base.clone().applyAxisAngle(new K(0,1,0),u);t.value.copy(l).negate(),i.light.position.copy(l.multiplyScalar(-420)).add(i.light.target.position)}function d(v){o.value=v?1:0,n.value=v?1:0,v?e.add(s):e.remove(s)}function p(){if(!i.light)return;let v=a.shadow||4096;if(v!==i.light.shadow.mapSize.x){i.light.shadow.mapSize.set(v,v),i.light.shadow.map&&(i.light.shadow.map.dispose(),i.light.shadow.map=null);let u=4096/v;i.light.shadow.bias=-8e-5*u,i.light.shadow.normalBias=.055*u}}function f(){i.light&&(i.light.shadow.map&&(r.map.value=i.light.shadow.map.texture,r.matrix.value.copy(i.light.shadow.matrix),r.size.value.copy(i.light.shadow.mapSize)),r.on.value=s.parent===e&&i.light.shadow.map?r.strength??1:0)}return{SUN:i,sunRig:s,placeSun:h,setLiveLight:d,updateShadowMapSize:p,updateShadowUniforms:f}}var Fy=18/36;function al(e){return 2*Math.atan(Fy/Math.min(Math.max(e,1),2.4))*180/Math.PI}console.assert(Math.abs(al(2.4)-23.5366)<.001,"heroFov(2.4) must be the hero lens, 36 mm on 36 mm at 2.4:1");var Y2=-.135;function Iy(e){let t=Math.min(Math.max((e-2.4)/1.1555555555555554,0),1),o=Math.min(Math.max((e-1)/.6,0),1);return(Y2+t*(-.2068-Y2))*o}var qy=.122;function Z2({canvas:e}){let t=new Rs(al(innerWidth/innerHeight),innerWidth/innerHeight,1.5,6e3),o={shift:qy,hold:1};function n(){t.setViewOffset(innerWidth,innerHeight,Iy(innerWidth/innerHeight)*innerWidth*o.hold,-o.shift*innerHeight*o.hold,innerWidth,innerHeight)}n();let r=new K(3,4.45,120),a=new K(8,4.45,0);t.position.copy(r);let s=null,i=null,h={target:a.clone(),update(){s?.update()},getDistance:()=>t.position.distanceTo(h.target)};e.style.touchAction="none";let d=()=>i||=import("./OrbitControls-LCSJER3Z.js").then(({OrbitControls:g})=>{let S=new g(t,e);S.target=h.target,S.enableDamping=!0,S.dampingFactor=.06,S.minDistance=6,S.maxDistance=320,S.maxPolarAngle=Math.PI*.495,S.enabled=!p.on,s=S}),p=null,f=()=>{};function v(g){p=g.FLY,f=()=>g.syncFromCamera()}function u(g,S,w,m,x,M){return t.position.set(g,S,w),t.lookAt(m,x,M),f(),{eye:t.position.toArray(),yaw:p.yaw,pitch:p.pitch}}function l(g){if(p.on=g==="fly",p.on)h.update(),f(),s&&(s.enabled=!1);else{let w=new K;t.getWorldDirection(w),h.target.copy(t.position).addScaledVector(w,60),t.rotation.z=0,t.fov=p.fov0,n(),s?(s.enabled=!0,s.update()):d().catch(m=>{i=null,console.error("the orbit camera did not load",m)})}let S=document.getElementById("c-cam");S&&S.value!==g&&(S.value=g)}function b(){s&&(s.enabled=!1),t.position.copy(r),h.target.copy(a),t.up.set(0,1,0),t.lookAt(a),t.rotation.z=0,t.aspect=innerWidth/innerHeight,t.fov=p.fov0=al(t.aspect),n(),t.updateProjectionMatrix(),p.on=!0,f();let g=document.getElementById("c-cam");g&&(g.value="fly")}let y=1.33;function E(){b(),t.position.lerpVectors(a,r,y),h.target.copy(a)}return{camera:t,controls:h,heroFov:al,HORIZON:o,applyHorizon:n,HERO_POS:r,HERO_TARGET:a,DEFAULT_PULLBACK:y,LOOKAT:u,setCamMode:l,restoreHero:b,restoreDefault:E,bindFly:v}}var sl=.125,Gy=.1,Tc=[.1,.26],wr=14;function Uy(e,t){let o=e.attributes.position,n=new K,r=new Uint8Array(o.count);for(let a=0;a<o.count;a++)n.fromBufferAttribute(o,a).applyMatrix4(t),r[a]=u1.some(([s,i,h,d,p])=>Math.hypot(n.x-s-h*(n.y-p),n.z-i-d*(n.y-p))<.125)?1:0;return a=>{let s=a.array,i=[];for(let h=0;h<s.length;h+=3)r[s[h]]&&r[s[h+1]]&&r[s[h+2]]&&i.push(s[h],s[h+1],s[h+2]);return new we(new s.constructor(i),1)}}function Q2(e){let t,o=new Promise(r=>{t=r}),n={mesh:null,pending:null,worker:null,sim:null,inFlight:!1,clock:0,shown:0,asked:0,newest:0,fresh:!0,pace:1,late:sl,states:new Array(wr).fill(null),beats:new Float64Array(wr),back:[],eye:null,who:[0,0,0,0,0],start(){if(n.begun)return;if(n.begun=!0,!e.url||typeof Worker>"u")return void n.onPage();let r;try{r=new Worker(e.url,{type:"module"})}catch(a){return console.warn("no cloth worker, solving on the page",a),void n.onPage()}r.onmessage=({data:a})=>{a.type==="ready"?t(a):n.known(a.beat,new Float32Array(a.data))},r.onerror=a=>{console.warn("the cloth worker failed, solving on the page",a.message||a),n.worker=null,n.inFlight=!1,n.onPage()},r.postMessage({type:"init",dir:e.dir,top:e.top}),n.worker=r},async onPage(){let{createBeats:r}=await Re(()=>import("./cloth-sim-6VVV37NH.js"),"the washing");n.clock=n.shown=n.asked=n.newest=0,n.states.fill(null),n.sim=r(e,(a,s)=>n.known(a,s)),t(n.sim.sim.shape())},async prepare(r){n.start();let a=await o;return r.updateWorldMatrix(!0,!1),n.hang(r,a)},hang(r,{near:a,far:s,farther:i,lies:h,sewn:d,folds:p,across:f,down:v,first:u}){let l=new qe,b=u.length/c1,y=new Float32Array(b*3),E=new Float32Array(b*3);l.setAttribute("position",new we(y,3)),l.setAttribute("normal",new we(E,3)),l.setAttribute("aCloth",new we(h,4)),l.setAttribute("aSewn",new we(d,4)),l.setAttribute("aFold",new we(p,3,!0)),l.setAttribute("aAcross",new we(f,3,!0)),l.setAttribute("aDown",new we(v,3,!0)),l.setIndex(new we(a,1)),l.boundingSphere=new Mo(new K(ht.mid[0],ar(0)-.5,ht.mid[1]),3.7);let g=n.mesh=new Te(l,r.material);return g.name="The washing",g.userData={keepPainted:!0,shadowDynamic:!0,dynamic:!0,lod:{near:l.index,far:new we(s,1),sun:new we(i,1),on:"near"}},n.levels=[{error:.0045,from:20,index:g.userData.lod.far}],n.count=b,n.first=u,n.show(u),n.posts=Uy(r.geometry,r.matrixWorld),r.geometry.index&&r.geometry.setIndex(n.posts(r.geometry.index)),g},show(r){let a=n.mesh.geometry.attributes.position,s=n.mesh.geometry.attributes.normal,i=a.array,h=s.array;for(let d=0,p=0;p<i.length;d+=6,p+=3)i[p]=r[d],i[p+1]=r[d+1],i[p+2]=r[d+2],h[p]=r[d+3],h[p+1]=r[d+4],h[p+2]=r[d+5];a.needsUpdate=s.needsUpdate=!0},known(r,a){let s=Math.floor(n.shown/rr)-1;for(let i=0;i<wr;i++)n.states[i]&&(n.beats[i]<s||i===r%wr)&&(n.back.push(n.states[i].buffer),n.states[i]=null);n.states[r%wr]=a,n.beats[r%wr]=r,n.newest=r,r>=n.asked&&(n.inFlight=!1)},at(r){return r>0?n.states[r%wr]:n.first},passer(r){let a=n.who,s=n.eye;if(!s||!(r>0))return;let i=s.x-ht.mid[0],h=s.z-ht.mid[1],d=Math.max(0,Math.abs(i*ht.along[0]+h*ht.along[1])-2.6),p=Math.hypot(d,i*ht.across[0]+h*ht.across[1]),f=s.y>ar(0)+1.2?0:Math.min(1,Math.max(0,(2.4-p)/.9)),v=Math.min(1,r*6),u=a[4]>.01?(s.x-a[0])/r:0,l=a[4]>.01?(s.z-a[1])/r:0,b=Math.max(1,Math.hypot(u,l)/2.2);a[2]+=(u/b-a[2])*v,a[3]+=(l/b-a[3])*v,a[0]=s.x,a[1]=s.z,a[4]+=(f-a[4])*v,a[4]<.002&&(a[4]=0)},step(r){if(!n.mesh||!(n.worker||n.sim))return;r=Math.min(r,Gy),n.passer(r);let a=!!n.seen&&!n.seen();if(a&&n.clock>8){n.fresh=!0;return}let s=(Tc[1]-(n.clock-n.newest*rr))/(Tc[1]-Tc[0]);n.pace+=((s>1?1:s<0?0:s)-n.pace)*Math.min(1,r*4),n.pace>.995&&(n.pace=1),r*=n.pace,n.clock+=r;let i=Math.floor(n.clock/rr+1e-6);if(!n.inFlight&&i>n.asked){let[c,L]=e.state(),T=n.who,R=n.back;n.back=[],n.asked=Math.min(i,n.asked+3),n.inFlight=!0;let A={type:"beat",to:n.asked,now:n.clock,U:c,adv:L,who:[T[0]+T[2]*n.late,T[1]+T[3]*n.late,T[2],T[3],T[4]],back:R,fresh:n.fresh};n.fresh=!1,n.worker?n.worker.postMessage(A,R):n.sim.ask(A)}let h=(n.newest-1)*rr,d=n.clock-h;d>n.late?n.late=Math.min(d+.012,.34):n.late+=(sl-n.late)*r*.04,n.late-sl<5e-4&&(n.late=sl);let p=n.clock-n.late-n.shown-r;if(n.shown=Math.max(n.shown,Math.min(h,Math.abs(p)<1e-4?n.clock-n.late:n.shown+r*(1+Math.max(-.35,Math.min(.2,p*2))))),a||!(n.shown>0))return;let f=Math.min(Math.floor(n.shown/rr+1e-9),n.newest-2),v=n.shown/rr-f,u=n.at(f-1),l=n.at(f),b=n.at(f+1),y=n.at(f+2);if(!u||!l||!b||!y)return;let E=v*v,g=E*v,S=-.5*g+E-.5*v,w=1.5*g-2.5*E+1,m=-1.5*g+2*E+.5*v,x=.5*g-.5*E,M=n.mesh.geometry.attributes.position,_=n.mesh.geometry.attributes.normal,k=M.array,z=_.array;for(let c=0,L=0;L<k.length;c+=6,L+=3)k[L]=u[c]*S+l[c]*w+b[c]*m+y[c]*x,k[L+1]=u[c+1]*S+l[c+1]*w+b[c+1]*m+y[c+1]*x,k[L+2]=u[c+2]*S+l[c+2]*w+b[c+2]*m+y[c+2]*x,z[L]=l[c+3]+(b[c+3]-l[c+3])*v,z[L+1]=l[c+4]+(b[c+4]-l[c+4])*v,z[L+2]=l[c+5]+(b[c+5]-l[c+5])*v;M.needsUpdate=_.needsUpdate=!0}};return n}function J2({islandTop:e,clothWorkerUrl:t,syncCloth:o,field:n=[160,80]}){let r={t:{value:0},on:!0,spd:{value:1.8},gust:{value:new K(.9207,.3903,0)}},a=e;function s(S,w){let m=Math.sin(S*127.1+w*311.7)*43758.5453;return m-Math.floor(m)}let i=new Float64Array(256*6).fill(NaN);function h(S,w,m){i[S]=w,i[S+1]=m,i[S+2]=s(w,m),i[S+3]=s(w+1,m),i[S+4]=s(w,m+1),i[S+5]=s(w+1,m+1)}function d(S,w){let m=((w&15)*16+(S&15))*6;return(i[m]!==S||i[m+1]!==w)&&h(m,S,w),m+2}function p(S,w){let m=Math.floor(S),x=Math.floor(w),M=S-m,_=w-x;M=M*M*(3-2*M),_=_*_*(3-2*_);let k=d(m,x),z=i[k],c=i[k+1],L=i[k+2],T=i[k+3];return(z*(1-M)+c*M)*(1-_)+(L*(1-M)+T*M)*_}let f=new Float64Array(8),v=(S,w)=>{f[S]=i[w],f[S+1]=i[w+1],f[S+2]=i[w+2],f[S+3]=i[w+3]},u=Sa.toHalfFloat;function l(){let S=0,w=0;for(;S===0;)S=Math.random();for(;w===0;)w=Math.random();return Math.sqrt(-2*Math.log(S))*Math.cos(2*Math.PI*w)}let b={x:NaN,y:NaN,z:NaN},y={dir:new Me(.92,.39).normalize(),mean:1.8,U:1.8,Us:1.8,adv:0,step(S){let m=.42*Math.sqrt(Math.max(this.mean,.3)/3);this.U+=.18*(this.mean-this.U)*S+m*Math.sqrt(S)*l(),this.U=Math.max(0,Math.min(this.U,this.mean*1.6+.5)),this.adv+=this.U*.85*S,this.Us+=(this.U-this.Us)*Math.min(1,S/2.5),r.spd.value=this.Us,r.gust.value.set(this.dir.x,this.dir.y,this.adv*1.7)},at(S,w,m,x){return b.x=S,b.y=w,b.z=m,this.atPoint(b,x)},atPoint({x:S,y:w,z:m},x){let M=this.dir,_=S*M.x+m*M.y-this.adv,k=-S*M.y+m*M.x,z=p(_*.04,k*.1),c=p(_*.17+7.3,k*.24-3.1),L=.45+1*z+.35*(c-.5),T=.55+.45*Math.min(Math.max((w-a+.4)/5,0),1),R=this.U*L*T,A=(c-.5)*.45,D=Math.cos(A),B=Math.sin(A);return x.x=R*(M.x*D-M.y*B),x.y=R*(M.x*B+M.y*D),x}},E={W:n[0],H:n[1],box:null,tex:null,d:null,v:null,w0:null,uMin:{value:new Me},uSize:{value:new Me(1,1)},uTex:{value:null},uLean:{value:10},uFlut:{value:.03},init(S){this.box=S;let w=this.W*this.H;this.d=new Float32Array(w*2),this.v=new Float32Array(w*2),this.w0=new Float32Array(w);for(let m=0;m<this.H;m++)for(let x=0;x<this.W;x++)this.w0[m*this.W+x]=2*Math.PI*(1.15+.09*(p(x*.11,m*.13)-.5));this.data=new Uint16Array(w*4),this.tex=new Lo(this.data,this.W,this.H,ln,Ko),this.tex.minFilter=this.tex.magFilter=eo,this.tex.wrapS=this.tex.wrapT=zs,this.tex.needsUpdate=!0,this.uTex.value=this.tex,this.uMin.value.set(S.min.x,S.min.z),this.uSize.value.set(S.max.x-S.min.x,S.max.z-S.min.z)},step(S){if(!this.box)return;let{W:w,H:m,d:x,v:M,w0:_,data:k}=this,z=this.uSize.value.x/w,c=this.uSize.value.y/m,L=this.uMin.value.x,T=this.uMin.value.y,R=.38,A=.7,D=.16,B=3,P=y.dir.x,O=y.dir.y,W=y.adv,C=y.Us,q=.55+.45*Math.min(Math.max((a+.4-a+.4)/5,0),1),$=.35,V=(1-$)*1.05*y.mean*y.mean*q*q,H=A*V*P,N=A*V*O,I=A*$,Z=NaN,oe=NaN,J=NaN,re=NaN;for(let X=0;X<m;X++){let ne=T+(X+.5)*c,ce=ne*O,Q=ne*P;for(let te=0;te<w;te++){let ee=X*w+te,Y=ee*2,se=L+(te+.5)*z,de=se*P+ce-W,he=-se*O+Q,ue=de*.04,j=he*.1,ae=Math.floor(ue),le=Math.floor(j);ue-=ae,j-=le,ue=ue*ue*(3-2*ue),j=j*j*(3-2*j),(ae!==Z||le!==oe)&&(Z=ae,oe=le,v(0,d(ae,le)));let ke=(f[0]*(1-ue)+f[1]*ue)*(1-j)+(f[2]*(1-ue)+f[3]*ue)*j;ue=de*.17+7.3,j=he*.24-3.1,ae=Math.floor(ue),le=Math.floor(j),ue-=ae,j-=le,ue=ue*ue*(3-2*ue),j=j*j*(3-2*j),(ae!==J||le!==re)&&(J=ae,re=le,v(4,d(ae,le)));let ye=(f[4]*(1-ue)+f[5]*ue)*(1-j)+(f[6]*(1-ue)+f[7]*ue)*j,Pe=C*(.45+1*ke+.35*(ye-.5))*q,Ae=(ye-.5)*.45,De=Math.cos(Ae),_e=Math.sin(Ae),Se=Pe*(P*De-O*_e),tt=Pe*(P*_e+O*De),$e=Math.sqrt(Se*Se+tt*tt),Xe=_[ee],Gt=te>0?Y-2:Y,bt=te<w-1?Y+2:Y,Wt=X>0?Y-2*w:Y,Ot=X<m-1?Y+2*w:Y,tr=x[Gt]+x[bt]+x[Wt]+x[Ot]-4*x[Y],rn=x[Gt+1]+x[bt+1]+x[Wt+1]+x[Ot+1]-4*x[Y+1],Io=H+I*$e*Se-Xe*Xe*x[Y]-2*R*Xe*M[Y]+B*tr,Ar=N+I*$e*tt-Xe*Xe*x[Y+1]-2*R*Xe*M[Y+1]+B*rn;M[Y]+=Io*S,M[Y+1]+=Ar*S,x[Y]+=M[Y]*S,x[Y+1]+=M[Y+1]*S;let an=Math.sqrt(x[Y]*x[Y]+x[Y+1]*x[Y+1]);an>D&&(x[Y]*=D/an,x[Y+1]*=D/an),k[ee*4]=u(x[Y]),k[ee*4+1]=u(x[Y+1]),k[ee*4+2]=u($e)}}this.tex.needsUpdate=!0}},g=Q2({url:o?null:t,dir:y.dir.toArray(),top:a,state:()=>[y.U,y.adv]});return{WIND:r,Wind:y,Grass:E,Cloth:g}}function ev({onReport:e,onEnd:t}){let o=document.getElementById("loading"),n=o&&o.querySelector(".fill"),r=o&&o.querySelector(".pct"),a=-1,s=0,i=0,h=0,d="loading",p=u=>{if(!Number.isFinite(u))return;s=Math.max(s,Math.min(1,u));let l=s===1?100:Math.min(99,Math.round(s*100));l!==a&&(a=l,o?.report?.(l),n&&(n.style.transform="scaleX("+l/100+")"),r&&(r.textContent=l+"%"),o&&o.setAttribute("aria-valuenow",String(l)))},f=u=>{Number.isFinite(u)&&(i=Math.max(i,u),p(i))},v=u=>{clearInterval(h),h=setInterval(()=>{if(s>=u-5e-4){clearInterval(h);return}p(Math.max(i,s+(u-s)*.08))},120)};return p(.02),e(u=>{if(u.type==="progress"&&u.total)f(.02+.43*Math.min(1,u.loaded/u.total));else if(u.type==="stage"){let l={decoding:[.45,.6],building:[.6,.76],expanding:[.78,.803],warming:[.76,.99]}[u.stage];l&&typeof u.frac=="number"?(clearInterval(h),f(l[0]+(l[1]-l[0])*Math.min(1,u.frac))):l&&(f(l[0]),v(u.stage==="warming"?.855:l[1]))}else u.type==="ready"&&(clearInterval(h),f(1))}),addEventListener("message",u=>{u.origin!==location.origin||u.source!==window.parent||!u.data||d==="done"||u.data.isola==="progress"&&typeof u.data.f=="number"&&f(Math.min(.99,u.data.f))}),{ready(){d!=="done"&&(d="done",clearInterval(h),t())},get state(){return d}}}var tv=e=>(e=Math.min(1,Math.max(0,e)),e*e*(3-2*e)),Ac=e=>Math.atan2(Math.sin(e),Math.cos(e)),Vy=1.9;function ov({camera:e,canvas:t,FLY:o,moving:n,groundY:r,trunk:a,onChange:s,enabled:i,lens:h=()=>{}}){let d={up:1.2,ahead:.1,lean:.46,dip:.2,nod:.09,wide:{fov:48,pitch:.052},tall:{fov:64,pitch:.067},open:40.2,near:.12,down:-1.15,high:.75},p=(Q=innerWidth/innerHeight)=>{let te=tv((Q-.5)/1.1),ee=d.tall,Y=d.wide,se=ee.fov+(Y.fov-ee.fov)*te,de=2*Math.atan(Math.tan(d.open*Math.PI/180)/Q)*180/Math.PI;return{fov:Math.min(se,Math.max(32,de)),pitch:ee.pitch+(Y.pitch-ee.pitch)*te}},f=0,v=null,u=()=>v?v.lens(innerWidth/innerHeight):p(),l=Q=>{Q===f&&!Q||(f=Q,h(Q,u().fov,d.near))},b=null,y=[],E="free",g=null,S=new Zf,w=new Me;function m(Q){Q.updateWorldMatrix(!0,!1);let te=Q.geometry;te.boundingBox||te.computeBoundingBox();let ee=te.boundingBox.clone(),Y=te.attributes.position,se=-1/0,de=new K,he=(ee.max.x-ee.min.x)*.2,ue=(ee.min.z+ee.max.z)/2;if(Y&&Y.array)for(let ke=0;ke<Y.count;ke++)de.fromBufferAttribute(Y,ke),Math.abs(de.x)<he&&de.z>ue&&de.y>se&&(se=de.y);Number.isFinite(se)||(se=ee.min.y+(ee.max.y-ee.min.y)*.4);let j=Q.matrixWorld.clone(),ae=new K(0,se,ue+(ee.max.z-ue)*.15).applyMatrix4(j),le=new K().setFromMatrixColumn(j,2);le.y=0,le.normalize(),b={mat:j,inv:j.clone().invert(),bb:ee,seat:ae,fwd:le}}function x(Q,te=0){Q.updateWorldMatrix(!0,!1);let ee=Q.geometry;ee.boundingBox||ee.computeBoundingBox();let Y=ee.boundingBox.clone();te&&Y.expandByScalar(-te),y.push({inv:Q.matrixWorld.clone().invert(),bb:Y})}let M=new K,_=new K,k=new Je,z=new Bf,c=new K;function L(Q,te,ee,Y,se){if(M.copy(ee.origin).applyMatrix4(Q),_.copy(ee.direction).transformDirection(Q),k.copy(te),Y){let de=new K().setFromMatrixColumn(se,0).length(),he=new K().setFromMatrixColumn(se,1).length(),ue=new K().setFromMatrixColumn(se,2).length();k.min.x-=Y/de,k.max.x+=Y/de,k.min.y-=Y/he,k.max.y+=Y/he,k.min.z-=Y/ue,k.max.z+=Y/ue}return z.set(M,_),z.intersectBox(k,c)?c.applyMatrix4(Q.clone().invert()).distanceTo(ee.origin):1/0}function T(Q,te,ee){if(!b||!i())return!1;let Y=t.getBoundingClientRect();w.set((Q-Y.left)/Y.width*2-1,-((te-Y.top)/Y.height)*2+1),e.updateMatrixWorld(),S.setFromCamera(w,e);let se=S.ray,de=b.seat.distanceTo(se.origin),he=Y.height/2/Math.tan(e.fov*Math.PI/360),ue=Math.max(.05,(ee?14:4)*de/he),j=L(b.inv,b.bb,se,ue,b.mat);if(!Number.isFinite(j))return!1;for(let ae of y)if(L(ae.inv,ae.bb,se,0,null)<j-.3)return!1;if(a()){let ae=a(),le=se.origin.x-ae.x,ke=se.origin.z-ae.z,ye=se.direction.x,Pe=se.direction.z,Ae=ye*ye+Pe*Pe,De=2*(le*ye+ke*Pe),_e=le*le+ke*ke-.6*.6,Se=De*De-4*Ae*_e;if(Ae>1e-9&&Se>0){let tt=(-De-Math.sqrt(Se))/(2*Ae);if(tt>0&&tt<j-.3&&se.origin.y+se.direction.y*tt<ae.top)return!1}}return!0}let R=(Q,te,ee,Y=new K)=>Y.set(b.seat.x+b.fwd.x*ee-b.fwd.z*Q,b.seat.y+te,b.seat.z+b.fwd.z*ee+b.fwd.x*Q),A=()=>Math.atan2(-b.fwd.x,-b.fwd.z);function D(Q,te,ee=new K){R(0,d.up+Math.sin(te)*d.nod,d.ahead,ee);let Y=d.lean+d.dip*tv((-te-.15)/.75);return ee.x+=Math.sin(Q)*Y,ee.z+=Math.cos(Q)*Y,ee}let B=()=>{let Q=A(),{pitch:te}=p();return{pos:D(Q,te),yaw:Q,pitch:te}};function P(){let Q=new K;b.mat.decompose(new K,new Ct,Q);let te=b.seat.clone().applyMatrix4(b.inv),ee=R(0,0,(b.bb.max.z-te.z)*Q.z+Vy+.35),Y=a();if(Y){let se=ee.x-Y.x,de=ee.z-Y.z,he=Math.hypot(se,de);if(he<Y.r+.2){let ue=(Y.r+.2)/Math.max(he,.001);ee.x=Y.x+se*ue,ee.z=Y.z+de*ue}}return ee.y=Math.max(1.2,r(ee.x,ee.z)+1.8),{pos:ee,yaw:o.yaw,pitch:Math.max(-.1,Math.min(.2,o.pitch))}}let O=Q=>(Q=Math.pow(Q,.85),Q*Q*Q*(Q*(6*Q-15)+10));function W(Q){let te=0;for(let ue=1;ue<Q.length;ue++)te+=Math.hypot(Q[ue].x-Q[ue-1].x,Q[ue].z-Q[ue-1].z);let ee=Math.min(600,Math.max(8,Math.ceil(te/.08))),Y=te/ee,se=[Q[0]],de=1,he=0;for(let ue=1;ue<ee;ue++){let j=Q[de-1],ae=Q[de],le=Math.hypot(ae.x-j.x,ae.z-j.z);for(;ue*Y-he>le&&de<Q.length-1;)he+=le,de++,j=ae,ae=Q[de],le=Math.hypot(ae.x-j.x,ae.z-j.z);let ke=(ue*Y-he)/(le||1);se.push({x:j.x+(ae.x-j.x)*ke,z:j.z+(ae.z-j.z)*ke})}if(se.push(Q.at(-1)),Q.length>2)for(let ue=Math.ceil(2*(.4/Y)**2)+6;ue--;){let j=se[0];for(let ae=1;ae<ee;ae++){let le=se[ae];se[ae]={x:le.x*.5+(j.x+se[ae+1].x)*.25,z:le.z*.5+(j.z+se[ae+1].z)*.25},j=le}}return{p:se,L:te}}let C=.8,q=new K;function $(Q,te,ee,Y,se=Ac(te.yaw-o.yaw)){let de=(Y==="seated"?o.vel:q).clone().setY(0).clampLength(0,3);q.set(0,0,0),g={lens:f,T:ee,from:{y:e.position.y,yaw:o.yaw,pitch:o.pitch},turn:se,end:te,way:ee?W([{x:e.position.x,z:e.position.z},...Q,{x:te.pos.x,z:te.pos.z}]):null,coast:de,t:0,next:Y}}function V(Q){let te=Q.x-b.seat.x,ee=Q.z-b.seat.z,Y=b.fwd,se=-te*Y.z+ee*Y.x,de=te*Y.x+ee*Y.z,he=a(),ue=se<0?-1:1,j=[];if(de<.9&&!(Math.abs(se)<1.2&&de>.2)){if(he){let ae=R(ue*2.1,0,-.3),le=ae.x-Q.x,ke=ae.z-Q.z,ye=Math.min(1,Math.max(0,((he.x-Q.x)*le+(he.z-Q.z)*ke)/(le*le+ke*ke||1)));Math.hypot(Q.x+le*ye-he.x,Q.z+ke*ye-he.z)<1.1&&(ue=-ue)}(Math.abs(se)<1.6||de<-.6)&&j.push(R(ue*2.15,0,-.3)),j.push(R(ue*1.35,0,.95))}else de>1.1&&j.push(R(Math.max(-.5,Math.min(.5,se)),0,.9));return{list:j,way:ue}}function H(){let{list:Q,way:te}=V(e.position),ee=B(),Y=Ac(ee.yaw-o.yaw);Math.abs(Y)>2.6&&Y*te>0&&(Y-=te*2*Math.PI);let se=0,de=e.position;for(let he of[...Q,ee.pos])se+=Math.hypot(he.x-de.x,he.z-de.z),de=he;$(Q,ee,Math.min(7.2,Math.max(2.9,1.6+.85*Math.pow(se,.62),2.2+.75*Math.abs(Y))),"seated",Y)}function N(Q,te=null){if(!(!(b||te)||E==="in"||E==="seated")){if(v=te,E="in",s(!0),v){let ee=v.pose(innerWidth/innerHeight),Y=Ac(ee.yaw-o.yaw);$([],ee,Q?0:v.lasts(e.position.distanceTo(ee.pos),Math.abs(Y)),"seated",Y),Q&&Z(0);return}Q?($([],B(),0,"seated"),Z(0)):H()}}function I(){if(E!=="seated"&&E!=="in")return;if(v){$([],v.out(o),v.up,"free"),E="out",s(!1);return}let Q=E==="seated"||e.position.distanceTo(b.seat)<1.6,te=P(),ee=Q?[]:V(e.position).list;$(ee,te,Q?1.7:2.2,"free"),E="out",s(!1)}function Z(Q){if(E!=="free"){if((E==="seated"||E==="in")&&n()&&I(),o.vel.set(0,0,0),o.goal?.set(0,0,0),g){let te=g;te.t=Math.min(te.T,te.t+Q);let ee=te.T>0?te.t/te.T:1,Y=O(ee),{from:se,end:de}=te;if(ee<1){let{p:he}=te.way,ue=te.t<C?te.t*(1-te.t/C)**3:0,j=Y*(he.length-1),ae=Math.min(he.length-2,Math.floor(j)),le=j-ae;q.copy(e.position),e.position.set(he[ae].x+(he[ae+1].x-he[ae].x)*le+te.coast.x*ue,se.y+(de.pos.y-se.y)*Y,he[ae].z+(he[ae+1].z-he[ae].z)*le+te.coast.z*ue),Q>0&&q.subVectors(e.position,q).divideScalar(Q),o.yaw=se.yaw+te.turn*Y,o.pitch=se.pitch+(de.pitch-se.pitch)*Y}else e.position.copy(de.pos),o.yaw=se.yaw+te.turn,o.pitch=de.pitch,q.set(0,0,0);o.lookX=o.lookY=0,l(te.lens+((te.next==="seated"?1:0)-te.lens)*Y),e.rotation.set(o.pitch,o.yaw,0,"YXZ"),te.t>=te.T&&(E=te.next,g=null,v&&(E==="free"?v=null:v.settle()));return}E==="seated"&&(l(1),v?v.keep(o,Q,e.position):(o.pitch=Math.max(d.down,Math.min(d.high,o.pitch)),D(o.yaw,o.pitch,e.position)),e.rotation.set(o.pitch,o.yaw,0,"YXZ"))}}let oe=null,J=null,re=0,X=0,ne=!1;t.addEventListener("pointerdown",Q=>{Q.isPrimary&&Q.button===0&&(J={id:Q.pointerId,x:Q.clientX,y:Q.clientY,t:performance.now()})}),addEventListener("pointerup",Q=>{let te=J;if(J=null,!te||Q.pointerId!==te.id)return;let ee=Q.pointerType!=="mouse",Y=ee?12:6;Math.hypot(Q.clientX-te.x,Q.clientY-te.y)>Y||performance.now()-te.t>600||(E==="free"&&T(Q.clientX,Q.clientY,ee)?N(!1):E==="free"&&oe&&(w.set(Q.clientX/innerWidth*2-1,1-Q.clientY/innerHeight*2),e.updateMatrixWorld(),S.setFromCamera(w,e),oe.hit(S.ray)&&N(!1,oe)))}),t.addEventListener("pointermove",Q=>{if(Q.pointerType!=="mouse"||Q.buttons){ne&&ce(!1);return}let te=Q.clientX,ee=Q.clientY,Y=()=>{re=performance.now(),ce(E==="free"&&T(te,ee,!1))};clearTimeout(X),performance.now()-re>60?Y():X=setTimeout(Y,60)}),t.addEventListener("pointerleave",()=>ce(!1));function ce(Q){Q!==ne&&(ne=Q,document.body.classList.toggle("over-bench",Q))}return{addBench:m,addOccluder:x,get offer(){return oe},set offer(Q){oe=Q},tick:Z,sit:N,stand:I,pose:B,headAt:D,holds:()=>E!=="free",release(){E!=="free"&&(E="free",g=null,l(0),s(!1),v=null)},refit(){f&&h(f,u().fov,d.near)},lens:p,get state(){return E},get place(){return v},ready:()=>!!b&&i(),far:Q=>b?Math.hypot(Q.x-b.seat.x,Q.z-b.seat.z):1/0,get info(){return b&&{seat:b.seat.toArray(),fwd:b.fwd.toArray(),ground:r(b.seat.x,b.seat.z)}},LOOK:d}}function nv(e,t){let o=e.matrixWorld.clone().invert(),n=new Le,r=ti(o),a=new Ut,s=new Je,i=new K,h=new K,d=[],p=new WeakMap;function f(y){if(!y.isPerspectiveCamera||y.isArrayCamera||!e.visible)return 0;y.updateWorldMatrix(!0,!1),n.multiplyMatrices(o,y.matrixWorld),i.setFromMatrixPosition(n);let E=i.z>t.z[1]?1:i.z<t.z[0]?-1:0;if(!E||i.y<.2||i.y>3.2)return 0;let g=t.z[E>0?1:0];if(Math.abs(i.z-g)>5)return 0;n.multiply(y.projectionMatrixInverse);for(let S=0;S<4;S++)if(h.set(S&1?1:-1,S&2?1:-1,-1).applyMatrix4(n),(h.z-g)*E<.1||(h.sub(i),h.z*E>=0)||(h.multiplyScalar((g-.4*E-i.z)/h.z).add(i),!(h.x>t.x[0]+.6&&h.x<t.x[1]-.6&&h.y>-.35&&h.y<3.3)))return 0;return E}function v(y){y?.visible&&(y.visible=!1,d.push(y))}function u(y,E){if(!y.visible||y.castShadow||!y.geometry.boundingBox)return;let g=p.get(y);g||(y.updateWorldMatrix(!0,!1),g=y.geometry.boundingBox.clone().applyMatrix4(n.multiplyMatrices(o,y.matrixWorld)),p.set(y,g)),(E>0?g.max.z<t.z[1]-1.5:g.min.z>t.z[0]+1.5)&&v(y)}function l(y,E,g,S){let w=f(y);if(w){if(v(E),S){n.multiplyMatrices(y.projectionMatrix,y.matrixWorldInverse).multiply(e.matrixWorld),a.setFromProjectionMatrix(n);let m=t.z[w>0?1:0],x=(M,_)=>{!M.visible||!M.geometry.boundingBox||(s.copy(r.local(M,_)),w>0?s.min.z=Math.max(s.min.z,m-.45):s.max.z=Math.min(s.max.z,m+.45),(s.isEmpty()||!a.intersectsBox(s))&&r.omit(M))};for(let{mesh:M,drift:_}of S)x(M,_);for(let M of g)x(M.mesh,1.05);return}for(let m of g)u(m.mesh,w)}}function b(){for(r.end();d.length;)d.pop().visible=!0}return{covered:f,begin:l,end:b}}var rv=[.003,.006],Rc=6e3;function av({camera:e,size:t=512,share:o=.05,knobs:n={}}){let r=[],a=[],s=new K,i=new K;function h(f,v=0){f.geometry.boundingSphere||f.geometry.computeBoundingSphere(),r.some(u=>u.o===f)||r.push({o:f,least:v})}function d(){if(n.lakeLevels===!1)return;let f=.5*t*Math.abs(e.projectionMatrix.elements[5])/o;for(let{o:v,least:u}of r){let l=v.geometry,b=l.index,y=l.boundingSphere;v.getWorldScale(i);let E=s.copy(y.center).applyMatrix4(v.matrixWorld).distanceTo(e.position)-y.radius*Math.max(i.x,i.y,i.z),g=b;for(let{error:S,index:w}of v.userData.lod?.fine||[])w.count<g.count&&(S<=u||E>S*f)&&(g=w);g!==b&&(a.push(v,b),l.setIndex(g))}}function p(){for(;a.length;){let f=a.pop();a.pop().geometry.setIndex(f)}}return{add:h,mirror:d,main:p,list:r}}var Dc=5e4,sv=e=>e.isInterleavedBufferAttribute?e.data:e,Bc=e=>{let t=e.getWorldScale(new K);return Math.max(t.x,t.y,t.z)||1};function iv(e,t){let o=new Set;for(let r of t){for(let a of Object.values(r.geometry.attributes))o.add(sv(a));r.geometry.index&&o.add(r.geometry.index)}let n=[];return e.traverse(r=>{r.isMesh&&r.geometry&&Object.values(r.geometry.attributes).some(a=>o.has(sv(a)))&&n.push(r)}),n}function lv(e,t,{workerUrl:o,ratio:n=.2,error:r=.03,far:a=null,farOnly:s=[],keep:i=new Set}){return new Promise((h,d)=>{let p;try{p=new Worker(o,{type:"module"})}catch(y){d(y);return}let f=[],v=performance.now(),u=0,l=(y,E,g,S)=>{let w=y.geometry,m=w.index,x=w.attributes.position;if(!m||!m.array||!x||w.groups.length)return;let M=x.count,_=new Float32Array(M*3);for(let z=0;z<M;z++)_[z*3]=x.getX(z),_[z*3+1]=x.getY(z),_[z*3+2]=x.getZ(z);let k=new Uint32Array(m.array);f.push({id:u,o:y,level:E,before:k.length/3,n:M}),p.postMessage({id:u++,index:k,positions:_,target:Math.max(3,Math.floor(k.length*g/3)*3),error:S/Bc(y),lock:E==="near"},[k.buffer,_.buffer])};for(let y of e)l(y,"near",y.userData.lightenRatio||n,y.userData.lightenError||r),a&&l(y,"far",a.ratio,a.error);if(a)for(let y of s)l(y,"far",a.ratio,a.error);if(!f.length){p.terminate(),h([]);return}let b=new Map;p.onerror=y=>{p.terminate(),d(y.error||new Error(y.message))},p.onmessage=({data:{id:y,index:E}})=>{if(b.set(y,E),b.size<f.length)return;p.terminate();for(let w of t)w.geometry.dispose();let g=new Map;for(let w of f){let m=b.get(w.id),x=new we(w.n<=65536?new Uint16Array(m):m,1),M=w.o.userData.lod||(w.o.userData.lod={near:w.o.geometry.index,far:null,on:"near"});w.level==="near"?(w.o.geometry.setIndex(x),M.near=x):M.far=x;let _=g.get(w.o)||g.set(w.o,[w.o.name,w.before,w.before,w.before]).get(w.o);_[w.level==="near"?2:3]=m.length/3}for(let w of t)i.has(w.geometry)||Ir(w,new Set);let S=[...g.values()];S.forEach(w=>w.push(Math.round(performance.now()-v))),h(S)}})}function il(e){return e.filter(t=>t.geometry.index&&t.geometry.index.array&&t.geometry.attributes.position&&!t.geometry.groups.length).map(t=>{let o=t.geometry.attributes.position,n=o.count,r=new Float32Array(n*3);for(let a=0;a<n;a++)r[a*3]=o.getX(a),r[a*3+1]=o.getY(a),r[a*3+2]=o.getZ(a);return{o:t,positions:r,index:new Uint32Array(t.geometry.index.array),n,scale:Bc(t)}})}function cv(e,{workerUrl:t,ratio:o=.04,error:n=.4,fine:r=null,later:a=s=>s()}){return new Promise((s,i)=>{let h;try{h=new Worker(t,{type:"module"})}catch(u){i(u);return}let d=performance.now(),p=new Map,f=[];for(let u of e)if(u.before=u.index.length/3,o&&f.push({j:u,ratio:o,error:n}),r)for(let l of r.errors)f.push({j:u,ratio:0,error:l,fine:!0});let v=f.length;if(!v){h.terminate(),s([]);return}h.onerror=u=>{h.terminate(),i(u.error||new Error(u.message))},h.onmessage=({data:{id:u,index:l}})=>{let{j:b,error:y,fine:E}=f[u],g=new we(b.n<=65536?new Uint16Array(l):l,1),S=p.get(b)||p.set(b,[b.o.name,b.before,0]).get(b),w=b.o.userData.lod||(b.o.userData.lod={near:b.o.geometry.index,far:null,on:"near"});if(E?((S.fine||={})[y]=l.length/3,l.length<w.near.count/2&&((w.fine||=[]).push({error:y,index:g}),w.fine.sort((m,x)=>m.error-x.error))):(w.far=g,S[2]=l.length/3),--v===0){if(h.terminate(),r)for(let{o:x}of e){let{near:M,fine:_}=x.userData.lod;_&&a(()=>Wc(x,r.moving.includes(x)?_.at(-1).index:M))}let m=[...p.values()];m.forEach(x=>x.push(Math.round(performance.now()-d))),s(m)}},f.forEach(({j:u,ratio:l,error:b},y)=>{let E=f[y+1]?.j!==u,g=E?u.index:u.index.slice(),S=E?u.positions:u.positions.slice();h.postMessage({id:y,index:g,positions:S,target:Math.max(3,Math.floor(u.before*l)*3),error:b/u.scale,lock:!1},[g.buffer,S.buffer]),E&&(u.index=u.positions=null)})})}var $y=e=>{let t=e.getWorldScale(new K),o=Math.max(t.x,t.y,t.z);return o/Math.min(t.x,t.y,t.z)<1.01?null:t.toArray().map(n=>n/o)};function Nc(e){return e.filter(t=>(t.userData.lod?.near||t.geometry.index)?.array&&t.geometry.attributes.position&&!t.geometry.groups.length).map(t=>{let o=t.geometry,n=o.attributes.position.count,r=a=>{let s=new Float32Array(n*a.itemSize);for(let i=0,h=0;i<n;i++)for(let d=0;d<a.itemSize;d++)s[h++]=a.getComponent(i,d);return s};return{o:t,n,index:new Uint32Array((t.userData.lod?.near||o.index).array),positions:r(o.attributes.position),scale:Bc(t),stretch:$y(t),attributes:Object.keys(o.attributes).filter(a=>a!=="position"&&!/^(_tree_id|_height|_phase|aDye|aCloth)$/.test(a)).map(a=>({name:a,size:o.attributes[a].itemSize,array:r(o.attributes[a])}))}})}function us(e,t=3e3,o=()=>!1){let n=new Map,r=[];e.traverse(s=>{s.isMesh&&n.set(s.geometry,(n.get(s.geometry)||0)+1)});let a=s=>{for(;s;s=s.parent)if(s.userData.graded)return!0;return!1};return e.traverse(s=>{let i=s.geometry;!s.isMesh||!s.frustumCulled||/grass/.test(s.name)||s.isSkinnedMesh||s.isInstancedMesh||s.isBatchedMesh||i.isInstancedBufferGeometry||Array.isArray(s.material)||!i.index||(s.userData.lod?.near||i.index).count<t*3||i.groups.length||i.morphAttributes.position||i.drawRange.start||i.drawRange.count!==1/0||s.onBeforeRender!==Br.prototype.onBeforeRender||n.get(i)>1||i.userData.dynamic||s.userData.dynamic||s.userData.lod?.fine||Object.values(i.attributes).some(h=>h.isInstancedBufferAttribute||h.usage===As)||a(s)||o(s)||r.push(s)}),r}function Hc(e,{workerUrl:t,errors:o=[.003,.006,.01,.02],each:n=()=>{}}){return new Promise((r,a)=>{if(!e.length){r([]);return}let s;try{s=new Worker(t,{type:"module"})}catch(f){a(f);return}let i=[],h=performance.now(),d=0,p=()=>{let{o:f,index:v,positions:u,attributes:l,scale:b,stretch:y}=e[d];s.postMessage({mesh:{index:v,positions:u,attributes:l,scale:b,stretch:y,errors:o,keep:f.userData.keepThin??.5}})};s.onerror=f=>{s.terminate(),a(f.error||new Error(f.message))},s.onmessage=({data:f})=>{let v=e[d],u=v.o.userData.lod||={near:v.o.geometry.index,far:null,on:"near"},l=u.near.count,b=[v.o.name,v.index.length/3,l/3];f.forEach((y,E)=>{y.length>l/1.5||(l=y.length,b.push(l/3),(u.fine||=[]).push({error:o[E],index:new we(v.n<=65536?new Uint16Array(y):y,1)}))}),i.push(b),n(v),v.index=v.positions=v.attributes=null,++d<e.length?p():(s.terminate(),i.ms=Math.round(performance.now()-h),r(i))},p()})}function Wc(e,t){let o=null;e.userData.castIndex=t,e.onBeforeShadow=()=>{o=e.geometry.index,e.geometry.setIndex(t)},e.onAfterShadow=()=>{o&&e.geometry.setIndex(o),o=null}}function fv(e=!1){let t=[],o=new Float64Array(16);return{add:n=>{t.push(n)},get waiting(){return t.length},look({matrixWorld:{elements:n}}){let r=0;for(let a=0;a<16;a++)r=Math.max(r,Math.abs(n[a]-o[a])),o[a]=n[a];if(e||r>.002)for(;t.length;)t.shift()()}}}function Yn({at:e=80,back:t=65}){let o=[],n=new K,r=new K;function a(v){v.geometry.boundingSphere||v.geometry.computeBoundingSphere(),o.push(v)}let s=!1;function i(v){s=!1;for(let u of o){let l=u.userData.lod;if(!l||!l.far)continue;n.copy(u.geometry.boundingSphere.center).applyMatrix4(u.matrixWorld),u.getWorldScale(r);let b=n.distanceTo(v.position)-u.geometry.boundingSphere.radius*Math.max(r.x,r.y,r.z);l.on==="near"&&b>(l.at??e)?(u.geometry.setIndex(l.far),l.on="far",s=!0):l.on==="far"&&b<(l.back??t)&&(u.geometry.setIndex(l.near),l.on="near",s=!0)}}function h(v){return i(v),s}function d(){for(let v of o){let u=v.userData.lod;u&&u.far&&u.on==="near"&&v.geometry.setIndex(u.far)}}function p(){for(let v of o){let u=v.userData.lod;if(u&&u.far&&u.on==="near"){let l=u.drawn||u.near;v.geometry.index!==l&&v.geometry.setIndex(l)}}}function f(v,u,l=1/3){for(let b of o){let y=b.userData.lod;if(!y.fine)continue;n.copy(b.geometry.boundingSphere.center).applyMatrix4(b.matrixWorld),b.getWorldScale(r);let E=n.distanceTo(v.position)-b.geometry.boundingSphere.radius*Math.max(r.x,r.y,r.z),g=y.on==="far"?y.far:y.near;for(let{error:S,index:w,from:m=0}of y.fine)w.count<g.count&&E>(y.drawn===w?.9:1)*Math.max(m,S*u/l)&&(g=w);y.drawn=g,b.geometry.index!==g&&b.geometry.setIndex(g)}}return{add:a,update:h,meshes:o,mirror:d,main:p,eye:f}}var Hn=typeof WebAssembly=="object"&&Wl.supported,Oo=Hn?Wl:(await import("./meshopt_decoder_reference.module-4HGMMLP2.js")).MeshoptDecoder;Hn||console.warn("WebAssembly is unavailable here: the world decodes in plain JS (slower)");Pl();q0();G0();var wo="v1018",rf="9f83aca2",kv,jy=new Promise(e=>{kv=e}),He=new URLSearchParams(location.search).has("dev");He&&document.body.classList.add("dev");var zv=Promise.resolve(_p).then(ym),be=new URLSearchParams(location.search),vo=matchMedia("(hover: none) and (pointer: coarse)").matches,Fe={lodOff:!1,lodRangeOff:!1,mirrorKeep:void 0,kuwLoop:!1,shadow:0,noMirror:!1,mirrorEveryFrame:!1,shadowEveryFrame:void 0,shadowHold:!1,mirrorHold:void 0,mirrorHoldMode:"direction",shadowCache:!0};window.KNOBS=Fe;Fe.slim=Gl;var Mr=be.has("capture")?null:Ap(),af=Ni&&!Mr;Mr&&kp();var{WORLD_URL:Lv,GLB_URL:Tv,GLB_ABS:Uc,GLB_BYTES:uv,halfMeadow:Ky,MEADOW_URL:Xy,MEADOW_ABS:Yy,MEADOW_SOURCE:kl,MEADOW_REST_URL:Zy,MEADOW_REST_ABS:Av}=mu(be,He,vo&&Hn);window.WORLD_URL=Lv;var Lr=ev({onReport:Ep,onEnd:()=>{Po.readyAt||(Po.readyAt=performance.now()),setTimeout(()=>document.body.classList.add("ready"),Ni?1800:300)}}),sf,Rv=new Promise(e=>{sf=e}),Dv=async e=>{let t=af?await zp(Uc,wo,uv):null;return Re(()=>Zs({url:Tv,abs:Uc,blob:t,size:uv,asked:e,cache:!Lv&&!He&&!t?"background":!1},(o,n)=>{Mt({type:"progress",loaded:o,total:n}),n-o<25e4&&sf()}),"the island",Pn)},Bv=e=>(console.error("island_world.glb failed to load",e),Tn("The island could not load."),null),Qy=performance.now(),Nv=null,mv=af?null:new Promise(e=>{Nv=e}),lf=af?null:Dv(Nv).catch(Bv),Hv=z1(wo),Jy=vo&&!(He&&be.has("phonesky"))?T1(!0,rf):null;mv&&await Promise.race([mv,new Promise(e=>setTimeout(e,100))]);var ge=(()=>{try{return new Ff({powerPreference:vo?"high-performance":"default",antialias:be.has("aa"),preserveDrawingBuffer:be.has("capture")})}catch(e){throw Tn("This browser could not start WebGL 2 for the island."),e}})();ge.debug.checkShaderErrors=He;lf||=Dv().catch(Bv);var Vc=()=>Re(Ol(()=>import("./ktx2-loader-BCE3HQLV.js"),"the texture reader"),"the texture reader",Pn),Wv=/island_world_phone/.test(Tv),wl=_m(ge),Ov=async(e,t)=>wl?new ai:Object.assign(new(await e).KTX2Loader().setWorkerLimit(Bl).setTranscoderPath(new URL("./basis/",location.href).href).detectSupport(ge),{early:t}),cf=Wv&&!wl?Vc():null,ew=cf&&L1();for(let e of[cf,window.GRIDS_FETCH])e?.catch(()=>{});vo&&Ec(ge,4);var tw=Promise.all([h1(ge,{size:vo?512:1024}),y1(ge,vo?512:1024),g1(ge)]);m2(ge,()=>Lr.state!=="done"?!1:(Zc.last&&!(Mr&&performance.now()-Ee.ready<6e4)&&Tp({...Zc.last,hour:_o?.turn??0,bench:Ve.state!=="free"&&!Ve.place}),!0));ge.shadowMap.enabled=!0;ge.shadowMap.type=yf;var ow=e=>Re(()=>import("./detect-gpu-N7LOP73L.js"),"the table of GPUs").then(t=>t.getGPUTier(e)),Bn=!vo&&!be.get("tier")&&!be.has("capture")?await sr(ow({glContext:ge.getContext(),benchmarksURL:"./gpu-benchmarks"}).catch(()=>null),"the table of GPUs",4e3):null,ff=!!(Bn&&Bn.type==="BENCHMARK"&&Bn.tier<=1),nw=ff||!Hn;Hn||console.info("no WebAssembly (the JavaScript optimizer is blocked here): the light tier");Bn&&console.info(`gpu: ${Bn.gpu||"?"} rank ${Bn.tier} (${Bn.type})${Bn.fps?" (~"+Bn.fps+" fps in the table)":""}${ff?" - the light tier":""}`);var Pv=!1,Oc=null,Fo=H2({renderer:ge,q:be,touchFirst:vo,dev:He,knobs:Fe,mirrorTarget:()=>bo&&bo.userData.mirror,onDprChange:()=>{Pv&&zt.resize()},light:nw,hooks:{samples:e=>{let t=zt.samples;return zt.setSamples(e),t},kuwHalf:e=>{let t=zt.kuwaharaHalf;return zt.setKuwaharaHalf(e),t},bladeNear:e=>{let t=bs.value;return bs.value=e,Js({near:e,far:Al.value,from:zr.value.x,to:zr.value.y,feet:Rl.value}),t}}}),pe=Fo.memory,Po=Fo.TIER;be.get("rocks")!=="0"&&Ri(pe);var rw=be.get("bench")==="cut"?Promise.resolve(null):bd(pe);pe&&Ec(ge,4);window.TIER=Po;window.applyDpr=Fo.applyDpr;Object.assign(ge.domElement.style,{display:"block",width:"100%",height:"100%",objectFit:"cover"});ge.setDrawingBufferSize(innerWidth,innerHeight,Fo.fitDpr(Fo.dpr));addEventListener("resize",Fo.requestResize);ge.toneMapping=kf;ge.outputColorSpace=Eo;document.getElementById("app").appendChild(ge.domElement);var xe=new zo;be.has("noorder")||zu(Be,ge,xe);var $c=null,Nt=qh(),Cv=e=>{let t=window.HOUSE_WALK;return t?.ajar?t.windows?.glass(e)||null:Sr?.from(e.position)?Sr:null},aw=lh(xe,pn,Fe,Cv,()=>Jc,Nt,e=>Fe.storeys!==!1&&window.HOUSE_WALK?.ajar&&window.HOUSE_WALK.storeys?.from(e)||null,e=>$c?.from(e.position)?$c:null);xe.background=new st("#8b95ab");xe.fog=new If("#98a0b2",900,3400);var jc={value:null},_s={value:new K(.84,.242,.485).normalize()},uf={value:1},dv=window.GRIDS_FETCH,Nn=await Re(Ol(async()=>{let e=dv||fetch("./world-grids.bin?v="+wo);dv=null;let t=await e;if(!t.ok)throw new Error("world-grids.bin "+t.status);return gm(await t.arrayBuffer())},"the ground"),"the ground",Pn).catch(e=>{throw Tn("The island could not load."),e});$c=n2(Nn.island);var sw=Qh(Nn.island),ya={...Nn.profile,originalGround:Nn.ground},et=tu?ou(Nn.island,.02,{trunk:un}):null,Fv=ya.offsets[ie.nodes.house],Ie={state:"idle",pending:!1,door:null,load:()=>{}},At={value:1};for(let e of Object.values(Bi.views))for(let t of["eye","target"])e[t][1]+=Fv;var kr=[],zl={value:k1(new jf,"./interior-warm.webp?v="+rf,"the room's paint")};pe&&(zl.value.userData.halved=!0);kr.push(zl.value);zl.value.colorSpace=Eo;var Tr=be.has("capture")||matchMedia("(prefers-reduced-motion: reduce)").matches,iw=!pe&&(!Tr||He||be.has("capture")),Jt=A1({scene:xe,build:rf,plate:Jy,phone:pe&&!(He&&be.get("phonesky")==="0"),visibleSun:_s,visibleSunOn:uf,billow:iw,still:Tr,halve:e=>{pe?ni(e,1024):He&&be.get("sky")==="half"&&ni(e,1024)}});kr.push(Jt.panoTex);Jt.billowTex&&kr.push(Jt.billowTex);jc.value=Jt.panoTex;window.SKY=Jt;var Iv=Z2({canvas:ge.domElement}),{camera:me,controls:mf,heroFov:qv,HORIZON:df,applyHorizon:Ll,LOOKAT:bl,setCamMode:Gv,restoreHero:pf,restoreDefault:Uv}=Iv,hf=e=>(...t)=>(Ve.release(),e(...t));window.LOOKAT=hf(bl);window.restoreHero=hf(pf);window.restoreDefault=hf(Uv);var{COLLIDE:io,groundY:lt,registerBox:pv,registerLine:lw,buildGroundGrid:cw,collideCamera:Vv,brake:fw}=D2({camera:me,grid:Nn.island}),wa=v2({groundY:lt});window.COLLIDE=io;window.groundY=lt;var Co=N2({camera:me,controls:mf,groundY:lt,locked:()=>Ie.pending,canvas:ge.domElement,hud:document.getElementById("hud"),stickEl:document.getElementById("stick"),collideCamera:(e,t,o)=>{Ve.holds()?(io.rise=0,io.stood=NaN):Vv(e,t,o)},brake:(e,t,o)=>{Ve.holds()||fw(e,t,o)},fov0:qv(innerWidth/innerHeight),touchFirst:vo,onHeroKey:()=>{Ve.release(),pf()}});Iv.bindFly(Co);var{FLY:qt,MOVE:Kc,fly:$v,walk:jv}=Co;await new Promise(e=>setTimeout(e,0));var Qt=Cm({scene:xe,camera:me,groundY:lt,still:Tr,lightTier:pe,wind:()=>wt.gust.value});window.LIFE=Qt;await new Promise(e=>setTimeout(e,0));var Kv=[],gs=null,Pc=(e,...t)=>{gs?gs[e](...t):Kv.push([e,t])},uw=()=>Re(()=>import("./songbird-N44RNBLZ.js"),"the goldfinch").then(async({createSongbird:e})=>{let t=e({scene:xe,camera:me,groundY:lt,obstacles:io,still:be.has("capture"),calm:Tr&&!be.has("capture"),sunward:_s,visitor:()=>({seated:Ve.state==="seated"&&!Ve.place||ct?.seated,indoors:!!window.HOUSE_WALK?.walking,free:Lr.state==="done"}),hour:()=>_o?.dark?1:0});for(let[o,n]of Kv)t[o](...n);t.root.visible=t.shade.visible=!1;{let o=[];for(let n of[t.root,t.shade])n.traverse(r=>r.isMesh&&o.push(r));await zt.prepare(xe,me,o)}window.SONGBIRD=gs=t}).catch(e=>console.warn("the goldfinch did not come",e));window.MOVE=Kc;var Xv=()=>Co.KEYS.w||Co.KEYS.a||Co.KEYS.s||Co.KEYS.d||!!(Kc.f||Kc.r),Ve=ov({camera:me,canvas:ge.domElement,FLY:qt,groundY:lt,trunk:()=>io.trunk,moving:Xv,enabled:()=>Lr.state==="done"&&qt.on&&!Ie.pending,lens:(e,t,o)=>{df.hold=1-e;{let n=window.HOUSE_WALK?.within?.08:io.close?Sc:1.5;me.near=n+(o-n)*Math.min(1,e*2.4)}me.fov=qt.fov0+(t-qt.fov0)*e,Ll()},onChange:e=>{document.body.classList.toggle("seated",e),Ve.place?(Ve.place.dim(e),dw()):mw(e)}});He&&(window.OPENING=Lr,window.SEAT=Ve);var _o=null,Xc=null;function mw(e){_o?_o.sit(e):e&&vf()}function vf(){return Jn?Xc||=Re(()=>import("./hours-7YSB6KOZ.js"),"the hours").then(({createHours:e})=>{let t=[];return xe.traverse(o=>{o.material?.name?.startsWith(ie.prefixes.houseWindow)&&o.geometry.attributes.position.count===4&&t.push(o)}),e({renderer:ge,scene:xe,camera:me,sky:Jt,sea:bo,sun:er,oilSun:mt,shadow:Ce,post:zt,seat:Ve,groundY:lt,panes:t,home:xe.getObjectByName(ie.nodes.house),house:()=>window.HOUSE_WALK,warpAt:co.has("warp")?o=>rx(o,vs):null,life:Qt,phone:pe,still:Tr})}).then(e=>(_o=e,He&&(window.HOURS=e),e.sit(!Ve.place&&(Ve.state==="in"||Ve.state==="seated")),e)).catch(e=>{Xc=null,console.warn("the hours did not load",e)}):null}var _l=null,hv=null;function dw(){let e=Ve.place;Jn&&(hv||=Re(()=>import("./loft-sights-BRWXGDAO.js"),"the loft's sights").then(({createLoftSights:t})=>{_l=t({renderer:ge,scene:xe,camera:me,sea:bo,post:zt,groundY:lt,still:Tr,pose:e.pose(innerWidth/innerHeight),hour:()=>_o?.turn??0,sails:()=>((_o?.on?_o.U.uDrift.value:0)+Jt.shift.value)*2*Math.PI,swell:Jt.grown,plate:Jt.panoTex,phone:pe}),He&&(window.LOFTDAY=_l)}).catch(t=>{hv=null,console.warn("the loft's sights did not load",t)}))}var Cc=null,vv=!1,Fc=null,xv=!1;function pw(){let e=window.HOUSE_WALK?.foot>2.6;e&&!xv&&(xv=!0,Re(()=>import("./loft-seat-IYIF7RAS.js"),"the seat in the loft").then(n=>{Fc=n.loftSeat({walk:window.HOUSE_WALK,still:Tr,free:()=>Lr.state==="done"&&!Ie.pending,taken:()=>!!ct?.busy||Xo().asks}),He&&(window.LOFTSEAT=Fc)}).catch(n=>console.warn("no cushions to sit on",n)));let t=Ve.place||(e?Fc:null),o=(t||Ve).far(me.position);if(!t&&o<16&&!Xc&&Ve.ready()&&!be.has("capture")&&vf(),Cc)return Cc.near(o,t,me.position);vv||!(t||o<16&&Ve.ready())||(vv=!0,Re(()=>import("./bench-prompt-CTMAQKX2.js"),"the words by the bench").then(({createBenchPrompt:n})=>{Cc=n({seat:Ve,touch:vo,taken:()=>!!ct?.busy||!!window.HOUSE_WALK?.walking||Xo().asks||!!document.querySelector(".seat-chip.on")})}).catch(n=>console.warn("no words by the bench",n)))}var Yc=!1,Zc=Rp({camera:me,fly:qt,free:()=>Lr.state==="done"&&qt.on&&Ve.state==="free"&&!ct?.busy&&!Ie.pending&&!window.SCROLL?.busy&&!window.HOUSE_WALK?.guiding&&!window.HOUSE_WALK?.climbing}),vl=null,xl=null,Qn=null,ll=[],Rt=[Qt.insects.mesh,Qt.insects.wings],Qc,Jc=[],Sr=null,cl=null,An=Yn({at:38,back:32}),ps=Yn({at:54,back:51}),Yv=Yn({at:34,back:28}),gl=Yn(pe?{at:45,back:40}:{at:90,back:80}),on=pe&&Hn&&!be.has("fulldetail")?[]:null,hw=pe&&Hn&&!be.has("fulldetail"),Er=!pe&&Hn&&!(He&&be.get("mirrorlod")==="0")?[]:null,fl=Er?av({camera:me,knobs:Fe}):null,gv=[.003,.01],Zv=Er?Yn({at:1/0,back:-1/0}):null,Tl=pe&&!be.has("fullmeadow"),so=[],bo=null,Jn=null,Qv=ci(2.45,ya),{WIND:wt,Wind:ys,Grass:kt,Cloth:Ue}=J2({islandTop:Qv,clothWorkerUrl:new URL("./cloth-worker.js?v="+wo,import.meta.url).href,syncCloth:be.has("syncCloth"),field:pe?[96,48]:[160,80]});Ue.eye=me.position;Ue.start();var{Tree:Ht,TREE_VOLUME:vw,BARK_DECL:xw,BARK_GIRTH:gw}=K2({wind:()=>ys,collide:io}),yw=Hv.crown,ww=Hv.foot,bw={value:new st(.269,.1863,.1262)},yv=null,nn=null,Jv=null,Sl=null,ws=c2(pe?{keep:.4,mirrorKeep:.3,scale:1.38,mirrorScale:1.38,far:{keep:.22,from:28,to:44,scale:1.4}}:{keep:1,mirrorKeep:.56,scale:1.1,mirrorScale:1.75}),Al={value:pe?.06:.25},zr={value:new Me(pe?6:5,pe?60:38)},bs={value:pe?.2:1},ex={value:pe?2.04:1e3},Rl={value:pe?.26:0};Js({near:bs.value,far:Al.value,from:zr.value.x,to:zr.value.y,feet:Rl.value});var Dl=pu[pe?"phone":"desk"],tx={value:new Me(...Dl.bare)},ox={value:new ot(...Dl.kin)},_w={value:new Me(...Dl.rise)};ql(Dl.bare);pe&&(Gl.eye=15);He&&(window.NEARGRASS={BARE:tx,KIN:ox,setBare:ql,near:e=>{bs.value=e,Js({near:e,far:Al.value,from:zr.value.x,to:zr.value.y,feet:Rl.value})}});var Rn=pe?Yn({at:80,back:65}):null,ha=pe?Yn({at:1/0,back:-1/0}):null,ms=null,hs=fv(be.has("capture"));window.CROWN=nn;He&&(window.CROWNVIEW={get view(){return Sl},K:Ne});var Dn={level:{value:.02}};Yp(zv,Dn.level);var vs=new Je,mt=_s,Ce={map:{value:null},near:{value:null},matrix:{value:new Le},size:{value:new Me(2048,2048)},on:{value:0},lite:{value:pe&&!be.has("fulldetail")&&!(He&&be.get("shlite")==="0")?1:0}},nx={value:0},El={value:1},xf={value:pe?.35:.25},ef={c:{value:new K},h:{value:new K(1,1,1)}},va=null,Wo={c:{value:new ot(0,0,1,0)},half:{value:new Me(0,0)},hc:{value:new ot(0,0,1,0)},hh:{value:new Me(0,0)}};function rx(e,t){let o=[.6436,-.7654],n=[-.7654,-.6436],r=e.x+1.75,a=e.z+4.387,s=r*o[0]+a*o[1],i=r*n[0]+a*n[1],h=t.max.y-t.min.y,d=Math.min(1,Math.max(0,(e.y-t.min.y)/h)),p=(S,w,m)=>{let x=Math.min(1,Math.max(0,(m-S)/(w-S)));return x*x*(3-2*x)},f=s/6.87,v=i/4.63,u=S=>Math.min(1.2,Math.max(-1.2,S)),l=-.16*(1-f*f)*p(.45,1,d)+.045*Math.sin(f*5.1+1.3)*p(.4,.62,d),b=.055*d*(.6+.4*Math.sin(f*2.3+.7))*u(v),y=.04*d*(.6+.4*Math.sin(v*2.9+2.1))*u(f),E=n[0]*b+o[0]*y+.018*Math.sin(e.y*1.7+s*.9)*d,g=n[1]*b+o[1]*y+.018*Math.sin(e.y*1.3+i*1.1)*d;return new K(E,l,g)}var Sw={value:hr.points.slice(0,-1).map((e,t)=>new ot(...e,...hr.points[t+1]))},Ew=`
  varying vec2 vEntryRest;
  varying float vBladeH;

  uniform mat4 uShMatrix;
  varying vec4 vShCoord;
  ${Ka}
  ${Ei}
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
  const float ISLAND_TOP = ${Qv.toFixed(2)};
  float whash(vec2 p){ return fract(sin(dot(p, vec2(127.1,311.7)))*43758.5453); }
  float wnoise(vec2 p){
    vec2 i = floor(p), f = fract(p);
    f = f*f*(3.0-2.0*f);
    return mix(mix(whash(i), whash(i+vec2(1,0)), f.x),
               mix(whash(i+vec2(0,1)), whash(i+vec2(1,1)), f.x), f.y);
  }

  float stw(float x){ float t = abs(fract(x + 0.5) * 2.0 - 1.0); return t * t * (3.0 - 2.0 * t); }
`,wv=`varying float vBladeSide, vBladeNear, vBladeAlong, vGust; varying vec3 vBladeW, vDeep;
`,Mw=`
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
  #endif`,kw=pe?`
  vDeep=mix(mix(vec3(1.14,1.16,1.12),vec3(.68,.74,.74),clamp(vBladeH,0.,1.)),vec3(.90,.92,.93),smoothstep(45.,110.,length(cameraPosition.xz-vEntryRest)))*mix(mix(vec3(.38,.58,.54),vec3(1.10,1.24,.92),turfMass(vEntryRest,.10)),vec3(1.),smoothstep(58.,86.,length(cameraPosition.xz-vEntryRest)));`:`
  { float off_=length(cameraPosition.xz-vEntryRest), near_=1.-smoothstep(16.,40.,off_), here_=1.-smoothstep(58.,86.,off_); vDeep=vec3(.90,.92,.93);
  if(near_>0.){ vec2 q=vEntryRest; float hill=turfMass(q,.10), open_=smoothstep(.02,mix(.92,.56,hill),clamp(vBladeH,0.,1.));
    vDeep=mix(vDeep,mix(mix(mix(vec3(.66,.78,.84),vec3(.38,.51,.58),hill),vec3(.94,.97,.97),smoothstep(.22,.46,(cameraPosition.y-1.)/max(off_,1.))),mix(vec3(.96,.98,.97),vec3(1.04,1.06,1.03),hill),open_)*mix(.93,1.06,smoothstep(4.,27.,off_)),near_); }
  if(here_>0.){ float mass_=turfMass(vEntryRest,.10); vDeep*=mix(vec3(1.),mix(vec3(.38,.58,.54),vec3(1.44,1.48,.95),mass_)*turfAir(vEntryRest,mass_),here_); } }`,zw=`
  { float off_=length(cameraPosition.xz-vEntryRest), above_=smoothstep(.10,.26,(cameraPosition.y-3.4)/max(off_,6.)); vDeep*=mix(1.,${pe?".75":".93"}/mix(.74,1.24,clamp(vBladeH,0.,1.)),above_); }`,Lw="diffuseColor.rgb *= 1. + vGust * vec3(.62, .52, .30) * (.30 + .70 * smoothstep(.10, .80, vBladeH));";function da(e,t,o=!1,n=[1,1,1],r=!1,a=!1,s=!1,i=null){let[h,d,p]=n.map(f=>f.toFixed(4));e.onBeforeCompile=f=>{if((t==="blade"||t==="tree")&&(f.uniforms.uGardenBrush=fn()),f.uniforms.uWt=wt.t,t==="blade"&&(f.uniforms.uWindMean=wt.spd,f.uniforms.uGustDir=wt.gust,f.vertexShader=`uniform float uWindMean; uniform vec3 uGustDir;
`+f.vertexShader),t==="tree"&&i&&Object.assign(f.uniforms,i),f.uniforms.uMirror=nx,f.uniforms.uLod=El,f.uniforms.uLodFar=Al,f.uniforms.uLodNear=bs,f.uniforms.uLodFeet=Rl,f.uniforms.uLodRamp=zr,f.uniforms.uWidenMax=ex,f.uniforms.uBare=tx,f.uniforms.uKin=ox,f.uniforms.uRise=_w,f.uniforms.uMirrorKeep=xf,f.uniforms.uMirrorScale=xu,f.uniforms.uStepC=Wo.c,f.uniforms.uStepHalf=Wo.half,f.uniforms.uHouseC=Wo.hc,f.uniforms.uHouseHalf=Wo.hh,et&&t==="blade"&&(Object.assign(f.uniforms,et.uniforms),f.vertexShader=Fn+dn+qs+f.vertexShader,f.fragmentShader=Fn+dn+f.fragmentShader),t==="tree"&&(f.vertexShader=f.vertexShader.replace("#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )","#if 1")),t==="tree"&&o&&(f.vertexShader=pd+f.vertexShader.replace("#include <beginnormal_vertex>",`#include <beginnormal_vertex>
 objectNormal=leafMotion()*objectNormal;`)),t==="tree"&&(f.vertexShader=Fm+f.vertexShader.replace("#include <defaultnormal_vertex>",`objectNormal=trunkRotation(treeAnchor(${o?"_leaf_pivot":"position"}).y)*boughRotation()*shootRotation()*objectNormal;
#include <defaultnormal_vertex>`)),t==="blade"&&o&&(f.vertexShader=`#define HAS_HEIGHT
attribute float _height;
`+f.vertexShader),t==="cut"){let v=pe?`#define SHADE_AT_POINTS
`:"";f.uniforms.uGustDir=wt.gust,f.vertexShader=v+(v&&$n)+Qn.CUT_VERT+f.vertexShader,et&&(f.uniforms.uHourAt=et.uniforms.uHourAt),f.fragmentShader=v+Qn.CUT_FRAG+Qn.CUT_GLSL+f.fragmentShader.replace("#include <map_fragment>","")}t==="blade"&&r&&(f.vertexShader=`#define HAS_PHASE
attribute float _phase;
`+f.vertexShader),t==="blade"&&a&&s?(f.vertexShader=`#define HAS_ROOT
#define ROOT_REL
attribute vec4 _root3q;
uniform vec3 uRootC, uRootH;
#define _root3 (uRootC + uRootH * _root3q.xyz)
#define _root (_root3.xz)
`+f.vertexShader,f.uniforms.uRootC=ef.c,f.uniforms.uRootH=ef.h,f.vertexShader=f.vertexShader.replace("attribute float _height;",`attribute vec4 _height4;
#define _height (_height4.x)`)):t==="blade"&&a&&(f.vertexShader=`#define HAS_ROOT
attribute vec2 _root;
`+f.vertexShader),f.uniforms.uGrassLean=kt.uLean,f.uniforms.uGrassFlut=kt.uFlut,f.uniforms.uGrassTex=kt.uTex,f.uniforms.uGrassMin=kt.uMin,f.uniforms.uGrassSize=kt.uSize,f.uniforms.uTrunk=Ht.uTrunk,f.uniforms.uBranch=Ht.uBranch,t==="tree"&&(f.uniforms.uGustDir=wt.gust),f.uniforms.uTreeBase=Ht.uBase,f.uniforms.uTreeH=Ht.uHeight,f.uniforms.uFlutter=Ht.uFlutter,f.uniforms.uTreeC=Ht.uCentre,f.uniforms.uTreeW=Ht.uWidth,f.uniforms.uLeafScale=ws.uniforms.uLeafScale,f.uniforms.uShMatrix=Ce.matrix,f.uniforms.uShMap=Ce.map,f.uniforms.uShNear=Ce.near,f.uniforms.uShSize=Ce.size,f.uniforms.uShOn=Ce.on,f.uniforms.uShLite=Ce.lite,(t==="blade"||t==="cut")&&(Object.assign(f.uniforms,wa.uniforms),f.vertexShader=`#define HAS_PART
`+Ji()+f.vertexShader),t==="blade"&&(f.uniforms.uBladeSun=mt,f.vertexShader=`#ifndef BLADE_FAR
#define BLADE_NEAR
#endif
`+wv+$n+f.vertexShader,f.fragmentShader=wv+`uniform vec3 uBladeSun;
#ifdef SHADE_AT_POINTS
varying float vShade;
#endif
`+f.fragmentShader),t!=="tree"&&(f.uniforms.uRearEntry=Sw,f.uniforms.uRearEntryBounds={value:new ot(Math.min(...hr.points.map(v=>v[0]))-.6,Math.min(...hr.points.map(v=>v[1]))-.6,Math.max(...hr.points.map(v=>v[0]))+.6,Math.max(...hr.points.map(v=>v[1]))+.6)},f.vertexShader=`uniform vec4 uRearEntry[8];
`+f.vertexShader,f.fragmentShader=`uniform vec4 uRearEntry[8]; uniform vec4 uRearEntryBounds; varying vec2 vEntryRest; varying float vBladeH;
`+f.fragmentShader.replace("#include <alphatest_fragment>",`


        if(all(greaterThan(vEntryRest,uRearEntryBounds.xy)) && all(lessThan(vEntryRest,uRearEntryBounds.zw))) {
        float entryDistance=1000.0;
        for(int i=0;i<8;i++) {
          vec2 a=uRearEntry[i].xy,b=uRearEntry[i].zw,v=b-a;
          float t=clamp(dot(vEntryRest-a,v)/max(dot(v,v),.00001),0.0,1.0);
          entryDistance=min(entryDistance,length(vEntryRest-(a+t*v)));
        }
        }
        ${t==="cut"?Qn.CUT_PAINT:""}
        #include <alphatest_fragment>`),f.fragmentShader=Yt+f.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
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
         ${Mw}
         diffuseColor.rgb*=vDeep;
         ${Lw}
         `:""} ${t==="cut"?"":`{
#ifdef SHADE_AT_POINTS
 float msh = vShade;
#else
 float msh = meadowShadow();
#endif
 diffuseColor.rgb *= sceneTurfLight(msh) * sceneTurfTint(msh); ${t==="blade"?"diffuseColor.rgb = sceneTurfSoft(diffuseColor.rgb);":""} }`}`)),f.vertexShader=Ew+f.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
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

        vBladeAlong=length(transformed*vec3(${h}, ${d}, ${p}))*(1.+.78*(1.-hem));
        #endif
        #ifdef LOOK_GROUND
        transformed.y += footSink / ${d};
        #endif
        transformed += _root3 / vec3(${h}, ${d}, ${p});
        #endif
        vec3 wpos = (modelMatrix * vec4(transformed, 1.0)).xyz;
        vEntryRest = wpos.xz;
        ${t==="tree"?`vec3 anchor=treeAnchor(${o?"_leaf_pivot":"wpos"});
             ${o?"transformed.xyz = _leaf_pivot + 1.06 * uLeafScale * (leafMotion()*(wpos-_leaf_pivot));":""}
             transformed.xyz=moveTrunk(moveBranch(transformed.xyz),anchor);`:`vec4 fld = texture2D(uGrassTex, (wpos.xz - uGrassMin) / uGrassSize);
             vec2 lean = fld.rg;
             float spd = fld.b;





             ${t==="cut"?Qn.cutSway(h,d,p):`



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
                 ${t==="blade"?kw+zw:""}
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
                   keep = mix(1.0, mix(uLodFeet, keep, smoothstep(${Il[0].toFixed(1)}, ${Il[1].toFixed(1)}, lodDist)), uLod);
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


                 float grow = uMirror < .5 || fade>0. ? smoothstep(0., max(.0001,min(fade,${pe?".36":".18"}*keep)), keep-r1) : 1.;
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
                 transformed.x += fromRoot.x / ${h};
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
                 transformed.y -= (hgt - sqrt(max(hgt * hgt - dot(dspW, dspW), 0.0))) / ${d};
                 vec2 dsp = dspW / vec2(${h}, ${p});`}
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
      }`)},t==="blade"&&(e.alphaToCoverage=!0),e.needsUpdate=!0}var Bl=Math.min(2,Math.max(1,Math.floor((navigator.hardwareConcurrency||4)/4)));Oo.useWorkers?.(Bl);var tf=1,Tw=()=>{tf++===0&&Oo.useWorkers?.(Bl);let e=!0;return()=>{e&&--tf===0&&Oo.useWorkers?.(0),e=!1}},ax=new MessageChannel,sx=[];ax.port1.onmessage=()=>sx.shift()();var Zn=()=>new Promise(e=>{sx.push(e),ax.port2.postMessage(0)}),of=0,ul=async e=>{performance.now()-of<4||(e&&Mt(e),await Zn(),of=performance.now())},Ee={t0:Qy,tiles:0};if(He){let e=(t,o,n)=>{let r=t[o];r&&(t[o]=function(...a){let s=performance.now();Ee[n+"First"]||(Ee[n+"First"]=s),Ee[n+"N"]=(Ee[n+"N"]||0)+1;let i=r.apply(this,a);return i&&i.then?i.then(h=>(Ee[n+"Last"]=performance.now(),h)):i})};e(Oo,"decodeGltfBufferAsync","meshopt"),e(window,"createImageBitmap","bitmap")}var Ml=new Fs().setMeshoptDecoder(Oo),xa=Wv?await Ov(cf,ew):null;xa&&(Ml.setKTX2Loader(xa),xa.init&&M1(xa));var Ze=be.get("fish")!=="0"?K1({scene:xe,light:e=>Bo(e,mt,Ce,At)}):null;Ze&&Rt.push(Ze.group);var ct=null,Aw=He&&be.has("meadowrest")&&!kl&&!Tl,ix=Tl&&!kl?Ky():{url:Xy,abs:Yy},lx=()=>Promise.all([Zs({...ix,cache:"background"},()=>{}),Aw?Zs({url:Zy,abs:Av,cache:"background"},()=>{}):null]);async function bv([e,t],o){Ee.meadowFetched=performance.now();let n={rest:t,twins:t?0:Tl?$i:65536,workerUrl:new URL("./meadow-worker.js?v="+wo,import.meta.url).href,workers:o},r=kl?Ml:new Fs().register(a=>n.plugin=new tl(a,n));try{let a=await r.parseAsync(e,"./");return n.plugin&&(Ee.meadowDecode=Math.round(n.plugin.ms)),Ee.meadowParsed=performance.now(),a}finally{n.rest=null}}var ml,ga=null;Rv.then(()=>{ga=lx(),ga.catch(()=>{})});var yl=await lf;lf=null;Mt({type:"stage",stage:"decoding"});Ee.fetched=performance.now();yl&&(sf(),await Rv);await tw;yl&&Ml.parse(yl,"./",async e=>{yl=null,Ee.parsed=performance.now(),!kl&&typeof Worker<"u"&&navigator.hardwareConcurrency>=4&&(navigator.deviceMemory||4)>=4&&!be.has("interior")&&!navigator.connection?.saveData&&(ml=ga.then(c=>bv(c,1)),ml.catch(()=>{}),ga=null),await jy;let[t]=await Promise.all([sr(rw,"the bench made in Blender",3e3),Promise.race([G0(),new Promise(c=>setTimeout(c,4e3))])]);Mt({type:"stage",stage:"building",frac:0}),await Zn();let o=e.scene;e=null,Im(o,Be,ya);let n=o.getObjectByName(ie.nodes.house);n?.updateWorldMatrix(!0,!1);let r=n?.matrixWorld.clone().invert().elements,a={},s=new Map;{let c=[];o.traverse(L=>{L.isMesh&&L.userData.lodOf!==void 0&&c.push(L)});for(let L of c){let T=s.get(L.userData.lodOf)||{};L.userData.error?(T.fine||=[]).push({error:L.userData.error,index:L.geometry.index}):T[L.userData.lodLevel]=L.geometry.index,s.set(L.userData.lodOf,T),L.removeFromParent()}c.length&&console.info(`phone levels: ${s.size} meshes baked in the file - no simplifier`)}let i=c=>{let L=c;for(;L.parent;)L=L.parent;return L},h=async c=>{if(!c.isMesh)return;let L=c.geometry.userData&&c.geometry.userData.quant;if(L&&!c.geometry.userData.dequantized){c.geometry.userData.dequantized=!0;let re=performance.now();for(let[ce,Q]of Object.entries(L)){let te=performance.now(),ee=ce==="POSITION"?"position":ce==="TEXCOORD_0"?"uv":ce.startsWith("TEXCOORD_")?"uv"+ce.slice(9):ce.toLowerCase(),Y=c.geometry.attributes[ee];if(!Y)continue;let se=Y.isInterleavedBufferAttribute?Y.data.array:Y.array;if(!(se instanceof Int16Array))continue;let de=Y.itemSize,he=Y.count,ue=new Float32Array(he*de),j=Y.isInterleavedBufferAttribute?Y.data.stride:de,ae=Y.isInterleavedBufferAttribute?Y.offset:0,le=Q.c,ke=Q.h.map(ye=>ye/32767);for(let ye=0;ye<he;ye+=16384){ye&&await ul();let Pe=Math.min(he,ye+16384);for(let Ae=ye,De=ae+ye*j;Ae<Pe;Ae++,De+=j)for(let _e=0;_e<de;_e++){let Se=se[De+_e];ue[Ae*de+_e]=le[_e]+ke[_e]*(Se<-32767?-32767:Se)}}c.geometry.setAttribute(ee,new we(ue,de)),He&&(Ee.dequantDetail=Ee.dequantDetail||[]).push([c.name,ce,+(performance.now()-te).toFixed(1),Y.isInterleavedBufferAttribute?"IL":"BA"])}let X=c.material?.name;if(X===ie.materials.houseRoofBoards&&Md(c.geometry.attributes.position),X===ie.materials.houseRoofBoards&&(np(c.geometry),op(c.geometry)),(X===ie.materials.houseRoofBoards||X===ie.materials.houseRoofEdgeTrim||X?.startsWith(ie.prefixes.housePlaster))&&tp(c.geometry.attributes.position),X?.startsWith(ie.prefixes.housePlaster)){let ce=bp(c.geometry);He&&ce&&(Ee.posts=ce),wp(c.geometry,we)}let ne=performance.now();c.geometry.boundingBox=null,c.geometry.boundingSphere=null,c.geometry.attributes._tree_id||c.geometry.computeBoundingSphere(),He&&(Ee.dequant=Ee.dequant||[]).push([c.name,Math.round(performance.now()-re),"sphere",Math.round(performance.now()-ne)])}if(c.material?.name?.endsWith(ie.substrings.oil)){if(!nn){c.visible=!1;return}c.geometry=c.material.name.includes(ie.substrings.leaf)?nn.leaf:nn.wood;for(let re=c;re&&re!==o;re=re.parent)re.position.set(0,0,0),re.quaternion.identity(),re.scale.set(1,1,1),re.updateMatrix();c.updateWorldMatrix(!0,!1)}if(c.name.includes(ie.substrings.clothes)){let re=c.geometry.attributes.normal;if(re&&!(re.array instanceof Float32Array)){let X=new Float32Array(re.count*3);for(let ne=0;ne<re.count;ne++)for(let ce=0;ce<3;ce++)X[ne*3+ce]=re.getComponent(ne,ce);c.geometry.setAttribute("normal",new we(X,3))}}if(c.name.includes(ie.substrings.bench)){c.position.set(26.8,c.position.y,-2.3),c.updateWorldMatrix(!0,!1),c.geometry.dispose();let re=c.matrixWorld.elements,X=c.scale;c.geometry=gd(X,pe,(ne,ce)=>lt(re[0]*ne/X.x+re[8]*ce/X.z+re[12],re[2]*ne/X.x+re[10]*ce/X.z+re[14])-re[13],t)}c.name.includes(ie.substrings.clothes)&&nh(c,lt),c.material?.name===ie.materials.pier&&(c.geometry.dispose(),c.geometry=th(pe)),c.material?.name===ie.materials.boat&&(c.geometry.dispose(),c.geometry=Kp(pe));let T=c.material,R=T&&(T.emissiveMap||T.map)||null;R&&(R.colorSpace=Eo,c.userData.uniformPlaster=!!T?.name?.startsWith(ie.prefixes.housePlaster),T?.name?.startsWith(ie.prefixes.housePart)&&(R.anisotropy=Math.min(8,ge.capabilities.getMaxAnisotropy()))),co.has("warp")&&T?.name?.startsWith(ie.prefixes.housePart)&&(c.userData.houseWarp=!0,c.updateWorldMatrix(!0,!1),c.geometry.boundingBox||c.geometry.computeBoundingBox(),vs.union(c.geometry.boundingBox.clone().applyMatrix4(c.matrixWorld))),c.geometry.attributes.color_1&&(c.geometry.setAttribute("color",c.geometry.attributes.color_1),c.geometry.deleteAttribute("color_1"));let A=!!c.geometry.attributes.color,D=!!T?.name?.includes(ie.substrings.bark),B=!!T?.name?.includes(ie.substrings.leaf),P=!!T?.name?.endsWith(ie.substrings.oil)&&(D||B);P&&B&&(R=null);let O=Object.keys(ie.pictures).find(re=>R?.name===ie.pictures[re]);O&&(R=ud(O),R.anisotropy=Math.min(8,ge.capabilities.getMaxAnisotropy()));let W=B;if(!W&&T?.name?.includes(ie.substrings.petal)){c.visible=!1;return}if(c.name===ie.nodes.water){Jn=G2({renderer:ge,camera:me,scene:xe,memoryTier:pe,time:wt.t,shadow:Ce,boatWaterline:zv,sun:mt,dev:He&&be.get("wdev")?be.get("wdev").split(","):[],ground:et,seen:re=>Fe.lakeSeen===!1||sw(re,!window.HOUSE_WALK?.ajar&&Sr?.from(re.position)?Sr:null),mirror:{MIRROR:nx,MIRROR_KEEP:xf,LOD:El,knobs:Fe,applyBladeLod:Ul,skip:so,leaf:ws,holdFrame:()=>(nf&1)===1,lods:Rn||fl}}),bo=Jn.mesh,c.visible=!1,c.userData.replaced=!0;return}let C=new Ft({map:R,vertexColors:W||D?A:A&&!R,side:ft,fog:!0});C.name=T?.name||"",T?.name===ie.materials.pier&&oh(C,Dn.level),T?.userData.tint&&C.color.setRGB(...T.userData.tint);let q=T?.name===ie.materials.housePaintRetint||T?.name===ie.materials.houseRearDoor;if(T?.name?.startsWith(ie.prefixes.houseWindow)&&c.geometry.attributes.position.count===4&&Bd(c.geometry),(q||T?.name?.startsWith(ie.prefixes.houseWindow)&&c.geometry.attributes.position.count===4)&&(c.geometry.boundingBox||c.geometry.computeBoundingBox(),om(c.geometry.boundingBox,q)),(T?.name===ie.materials.boat||T?.name===ie.materials.rope)&&Qp(C,c,T.name===ie.materials.rope),T?.name===ie.materials.rope&&so.push(c),!R&&!A&&T&&C.color.copy(T.emissive&&T.emissive.getHex()?T.emissive:T.color),W&&(c.renderOrder=1),W&&(c.userData.treeCards=!0),D&&(c.userData.treeBark=!0),T?.name?.startsWith(ie.prefixes.houseWindow)){c.geometry.boundingBox||c.geometry.computeBoundingBox();let re=Ju(c.geometry.boundingBox);c.geometry.attributes.position.count>4&&(C.polygonOffset=!0,C.polygonOffsetFactor=1,C.polygonOffsetUnits=0,c.renderOrder=.5),C.onBeforeCompile=X=>{X.uniforms.uWindowSky=jc,X.uniforms.uSkyShift=Jt.shift,X.uniforms.uSkyNear=Jt.near,X.uniforms.uVisibleSun=_s,X.uniforms.uVisibleSunOn=uf;let ne=Bi.materials[T.name]||{reflection:1,blur:1};X.uniforms.uGlazing={value:new Me(ne.reflection,ne.blur)},X.uniforms.uRoomPaint=zl,X.uniforms.uWoodTile=ut,X.uniforms.uDrape={value:re},X.uniforms.uRoomSettings={value:new Me(ne.interior||0,ne.roomVariation||0)},X.uniforms.uBlindOpening={value:ne.blindOpening||0},X.uniforms.uFrontDaylight={value:ne.frontDaylight||0},X.uniforms.uRoomSun=mt,X.uniforms.uFrontGlazing={value:ne.frontGlazing||0},X.uniforms.uSideCurtains={value:ne.sideCurtains||0},X.uniforms.uGlazingLift={value:ne.lift||0},X.vertexShader=`varying vec3 vGlassWorld; varying vec3 vGlassNormal; varying vec2 vGlassUv;
`+X.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
          vGlassWorld = (modelMatrix * vec4(position, 1.0)).xyz;
          vGlassNormal = inverseTransformDirection(normalize(normalMatrix * normal), viewMatrix);
          vGlassUv = uv;`),X.fragmentShader=E1+Is+tm+Dt+`float wcNoise(vec2 p){ vec2 i=floor(p), f=fract(p); f=f*f*(3.-2.*f); float a=fract(sin(dot(i,vec2(12.9898,78.233)))*43758.5453), b=fract(sin(dot(i+vec2(1.,0.),vec2(12.9898,78.233)))*43758.5453), c=fract(sin(dot(i+vec2(0.,1.),vec2(12.9898,78.233)))*43758.5453), d=fract(sin(dot(i+vec2(1.,1.),vec2(12.9898,78.233)))*43758.5453); return mix(mix(a,b,f.x),mix(c,d,f.x),f.y); }
uniform sampler2D uWindowSky,uRoomPaint; uniform vec2 uGlazing,uRoomSettings; uniform float uDrape,uBlindOpening,uFrontDaylight,uFrontGlazing,uSideCurtains,uGlazingLift; uniform vec3 uRoomSun; varying vec3 vGlassWorld; varying vec3 vGlassNormal; varying vec2 vGlassUv;
`+X.fragmentShader.replace("#include <opaque_fragment>",`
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
          ${co.has("house")?`{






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
            ${em}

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
          #include <opaque_fragment>`)},C.customProgramCacheKey=()=>"painted-window-glass-v368d",Vr(C,.744,"1.","vCastAt",!0)}c.userData.uniformPlaster&&Jd(C,Be,V0,mt,Ce,Yt,At);let $=!!T?.name?.startsWith(ie.prefixes.houseChimney),V=!!T?.name?.startsWith(ie.prefixes.houseFlashing);if($){c.geometry.dispose();let re=zi(p,"chimneys",pe);La.value=re?1:0,c.geometry=re||F1(pe)}($||V)&&Pd(C,Be,mt,Ce,Yt,At,V);let H=c.name.includes(ie.substrings.bench);H&&wd(C,mt,Ce,Yt,At);let N=!!T?.name?.startsWith(ie.prefixes.houseGarden);if(N&&gi(C,mt,Ce,Yt,At,null,T.name===ie.materials.doorStep),T?.name?.startsWith(ie.materials.houseSillFlowers)&&(c.visible=!1,c.userData.replaced=!0),c.material=C,c.userData.basic=C,c.userData.oilTree=P,c.userData.keepPainted=N||H||$||V||c.userData.uniformPlaster||A&&!R||!P&&(D||B),ll.push(c),Xd(c.name,T?.name)){if(c.castShadow=!(pe&&(D||c.name.includes(ie.substrings.clothes))),c.receiveShadow=!0,pe&&(D||c.name.includes(ie.substrings.clothes))&&so.push(c),pe&&D&&(c.userData.lightenRatio=.1,c.userData.lightenError=.06),pe&&c.name.includes(ie.substrings.clothes)&&(c.userData.lightenRatio=.3),c.name.includes(ie.substrings.house)?(pv(c,io.pad,"house"),Ve.addOccluder(c)):c.name.includes(ie.substrings.bench)&&pv(c,io.pad),c.name.includes(ie.substrings.bench)){let re=new K(1,0,0).transformDirection(c.matrixWorld),X=new K(0,0,1).transformDirection(c.matrixWorld),ne=c.geometry.boundingBox.getCenter(new K).applyMatrix4(c.matrixWorld),ce=c.geometry.attributes.position,Q=new K,te=-1e9;for(let Y=0;Y<ce.count;Y++)te=Math.max(te,Q.fromBufferAttribute(ce,Y).applyMatrix4(c.matrixWorld).y);let ee=new Map;for(let Y=0;Y<ce.count;Y++){if(Q.fromBufferAttribute(ce,Y).applyMatrix4(c.matrixWorld),Q.y<te-.12)continue;let se=Q.clone().sub(ne).dot(re),de=Math.round(se/.05),he=ee.get(de);(!he||Q.y>he.y)&&ee.set(de,{a:de*.05,y:Q.y,f:Q.clone().sub(ne).dot(X)})}Pc("setPerch",{c:ne,along:re,front:X,bins:[...ee.values()].sort((Y,se)=>Y.a-se.a)})}else c.name.includes(ie.substrings.clothes)&&lw(c,A2,m1);c.name.includes(ie.substrings.bench)&&Ve.addBench(c)}else c.receiveShadow=!0;if(P&&B&&(c.receiveShadow=!0),c.name===ie.nodes.meadow||c.parent?.name===ie.nodes.meadow){let re=i(c).getObjectByName(ie.nodes.meadowTable);if(!(re&&(re.geometry||re.children[0]?.geometry))){console.warn("meadow repack: no WEB_meadow_table");return}return Dh({o:c,mat:C,name:T?.name,table:re,meshes:ll,homeInverse:r,groundY:lt,ground:et,footprint:Ze?.footprint,half:Tl,maxWidth:ex.value,knobs:Fe,rootQuant:ef,windify:da,breathe:ul,expanded:()=>{Ee.meadow=performance.now()}})}if(c.name===ie.nodes.meadowTable||c.parent?.name===ie.nodes.meadowTable){c.visible=!1;return}if(c.parent&&c.parent.name===ie.nodes.island&&R){if(et){let re=cu(c,r,Nn.island,Dn.level.value,et.wear,be.get("rocks")==="0"?null:await Promise.race([Ri(pe),new Promise(X=>setTimeout(X,4e3,null))]));if(et.wear.stones?.length){let X=au(et.wear.stones);et.uniforms.uWalkStones.value=X.texture,et.uniforms.uWalkStoneBox.value.copy(X.box)}Bo(re.material,mt,Ce,At,{leafy:!0,low:!0}),xe.add(re),Rt.push(re)}Ze&&Ze.sampleGround(c),io.grid||setTimeout(()=>{io.grid||cw(c)},1500)}else if(c.name===ie.nodes.tree||D){Ht.init(nn.box),io.trunk={x:un[0]+.2,z:un[2]+.03,r:R2,top:Ht.base+.55*Ht.height};let re=u0(c.geometry);da(C,"tree",!1,[1,1,1],!1,!1,!1,re);let X=new Bs({depthPacking:Ts,side:ft});da(X,"tree",!1,[1,1,1],!1,!1,!1,re),X.customProgramCacheKey=()=>"wood-depth-v755";{let ne=C.onBeforeCompile;C.onBeforeCompile=ce=>{ne(ce),ce.uniforms.uBarkFlat=bw,ce.vertexShader=xw+ce.vertexShader.replace("#include <project_vertex>",gw+"#include <project_vertex>"),ce.fragmentShader=`#define HAS_GIRTH
uniform vec3 uBarkFlat; varying float vGirth;
`+ce.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
 diffuseColor.rgb = mix(uBarkFlat, diffuseColor.rgb, smoothstep(0.012, 0.035, vGirth));`)}}c.customDepthMaterial=X}else if(W){let re=u0(c.geometry);da(C,"tree",f0(c.geometry,"_leaf_pivot"),[1,1,1],!1,!1,!1,re);let X=C.onBeforeCompile;if(C.onBeforeCompile=ne=>{X(ne),P&&cd(ne,{volume:vw,sun:mt,live:At,points:pe,read:Yt,asked:$n})},P){let ne=new Bs({depthPacking:Ts,side:ft});da(ne,"tree",f0(c.geometry,"_leaf_pivot"),[1,1,1],!1,!1,!1,re),ne.customProgramCacheKey=()=>"leaf-depth-"+c.name,c.customDepthMaterial=ne}C.customProgramCacheKey=()=>"treecards-"+c.name,console.log(`tree cards: ${c.geometry.attributes.position.count} verts, tint ${A?"COLOR_0":"none"}, canopy ${Ht.height.toFixed(1)} m x ${Ht.uWidth.value.toFixed(1)} m`)}else c.name.includes(ie.substrings.clothes)&&(qu(C),Ue.pending=c);let I=A&&!R&&!N&&!(T?.name||"").startsWith(ie.prefixes.housePart),Z=c.userData.uniformPlaster||$||V||H||N||W||I;Z||Bo(C,mt,Ce,At,{wind:c.name===ie.nodes.tree||D,turf:c.parent?.name===ie.nodes.island,glass:!!T?.name?.startsWith(ie.prefixes.houseWindow),roof:T?.name===ie.materials.roofPaint1||T?.name===ie.materials.roofPaint2,bark:D,soft:c.name.includes(ie.substrings.clothes),stiff:pe&&c.name.includes(ie.substrings.clothes),skim:T?.name===ie.materials.boat||T?.name===ie.materials.pier,returns:T?.name===ie.materials.houseEavesFront,trim:T?.name===ie.materials.houseRoofEdgeTrim,houseCentre:new K(...V0.center),ground:c.parent?.name===ie.nodes.island?et:null,bank:{level:Dn.level,time:wt.t},sward:pe,breeze:wt}),c.userData.keepPainted=!0,c.userData.shadowRole={material:T?.name,cast:c.castShadow,receive:c.receiveShadow,response:W?"translucent canopy":I?"meadow":Z?"authored sun/fill":"shared sun/fill"};let oe=c.geometry.userData.lod&&s.get(c.geometry.userData.lod.id),J=c.userData.uniformPlaster?"walls":T?.name===ie.materials.roofPaint1?"roof":null;if(J){a[J]=c;let re=c.geometry.attributes.position;for(let X of new Set([c.geometry.index,oe?.near,oe?.far]))X?.array&&Mu(X.array,ne=>re.getZ(ne)+3.52)}Eu(a.roof,a.walls),T?.name===ie.materials.ground&&C.side===ft&&(C.side=wf,C.shadowSide=ft,ku(c,C,Be)),oe&&Rn?oe.near?c.userData.lodPending={near:oe.near,far:oe.far||null,fine:oe.fine}:oe.far&&(c.userData.lod={near:c.geometry.index,far:oe.far,on:"near"},Rn.add(c)):on&&!oe&&!I&&!W&&c.geometry.index&&c.geometry.index.count>=Dc*3&&on.push(c),Er&&!I&&!W&&c!==Ue.pending&&c.geometry.index&&c.geometry.index.count>=Dc*3&&Er.push(c)},d=await sr(yw,"the crown's wood");d&&await Oo.ready,nn=d&&Zm(Ym(Oo,d),{keep:pe?z0(ge)?Ne.keep:Ne.least:1,phone:pe});let p=await Promise.race([q0(),new Promise(c=>setTimeout(()=>c(null),4e3))]),f=[];o.traverse(c=>{c.isMesh&&f.push(c)});let v=[],u=performance.now();for(let c=0;c<f.length;c++){let L=f[c];performance.now()-u>4&&(Mt({type:"stage",stage:"building",frac:c/f.length}),await Zn(),u=performance.now()),of=performance.now();let T=performance.now();await h(L),He&&v.push([L.name,Math.round(performance.now()-T)])}He&&(Ee.visits=v.sort((c,L)=>L[1]-c[1]).slice(0,8)),Ee.visited=performance.now(),xe.add(o),Rt.push(o),Ie.doors=(()=>{let c=o.getObjectByName(ie.nodes.house);return c?Ao.map(L=>c.localToWorld(new K(...L.at))):[]})(),n&&(Ie.view=nv(n,Tt)),Ie.door=Ie.doors[0]||null;{let c=o.getObjectByName(ie.nodes.house);if(c){c.updateWorldMatrix(!0,!1);let L=c.matrixWorld.clone().invert(),T=new K;Qt.setKeepOut((R,A)=>(T.set(R,c.matrixWorld.elements[13],A).applyMatrix4(L),T.x>-5.3&&T.x<8.32&&T.z>-8.18&&T.z<1.16))}}p2(Ie,{phone:hw,still:be.has("capture"),off:be.has("nohouse"),plain:Ml,ktx2Code:()=>wl?Promise.resolve():Vc(),decodeWorkers:Tw,letGo:()=>Co.releaseMovement(),withTextures:async()=>new Fs().setMeshoptDecoder(Oo).setKTX2Loader(await Ov(wl||Vc())),room:()=>({yieldTask:Zn,THREE:Be,scene:xe,still:Nt,levelsWorker:be.has("nolevels")?null:new URL("./simplify-worker.js?v="+wo,import.meta.url).href,root:o,collide:io,memoryTier:pe,lookat:bl,pose:be.get("interior"),renderer:ge,camera:me,fly:qt,clipAlso:[ie.nodes.meadow,ie.nodes.island],roof:{box:vs,names:ie}})}),(be.has("interior")||He&&be.has("scroll"))&&Ie.load();let l=()=>{--tf===0&&Oo.useWorkers?.(0),xa&&xa.dispose()},b=async()=>{let c=T=>Mt({type:"stage",stage:"warming",frac:T}),L;for(let T=0;T<2;T++)try{c(.035),L=await(ml||(ga||lx()).then(R=>bv(R,Bl)));break}catch(R){console.warn("meadow load",R),await Promise.allSettled([Qs(ix.abs),Qs(Av)])}finally{ml=ga=null}if(l(),!L){d2("The meadow could not load.");return}{c(.09);let T=L.scene;L=null,T.userData.terrainProfile!==ya.version&&console.warn("meadow: terrain profile "+T.userData.terrainProfile+" vs the core's "+ya.version);let R=[];T.traverse(A=>{A.isMesh&&R.push(A)});for(let A of R)await ul(),await h(A);if(c(.19),Ze&&Ze.clearMeadow(T,gu),Ir(T,new Set),pn.length&&!be.has("capture")){T.updateMatrixWorld(!0);let A=pn[0].mesh,D=yu().filter(B=>B!==A.material).map(B=>Lu(A,B));await oi(Be,ge,xe,T,D,"meadow",null,B=>c(.19+.19*B)).catch(B=>console.warn("meadow staging",B)),Wu(T)}xe.add(T),Rt.push(T),Ee.meadowReady=performance.now(),du().then(A=>{A&&console.info(`cache: ${A} old world file${A>1?"s":""} removed`)})}};{let c=null,L=null;if(o.traverse(R=>{R.isMesh&&R.userData.treeBark&&(c=R),R.isMesh&&R.userData.treeCards&&(L=R)}),L&&nn){let R=qm(L.geometry,"_leaf_seed");pe&&z0(ge)?Sl=dd(L):Jv=nd(L),ws.attach(L,A=>R.getX(A),!0,Sl)}c&&nn&&(c.userData.lod={near:c.geometry.index,far:nn.far,on:"near"},An.add(c),Wc(c,nn.far));let T=c&&await sr(ww,"the tree's foot");if(T&&(await Oo.ready,yv=j1(c,$1(Oo,T),pe)),c&&!c.castShadow){let R=Yu(c.geometry.attributes.position,[31.38,G1+.5,-3.01],10.5);R&&(xe.add(R),so.push(R))}}Ee.twigs=performance.now(),await Zn();let y=q1(o,ie);if(y){if(co.has("warp"))for(let c of y.spots)c.add(rx(c,vs));Pc("setRoof",y.spots,y.yaw)}o.traverse(c=>{c.isMesh&&c.material?.name===ie.materials.chimneyFlue&&(c.material.color.setHex(1971729),La.value&&(c.visible=!1))});{let c=o.getObjectByName(ie.nodes.house),L=null;if(o.traverse(T=>{T.isMesh&&T.material?.name===ie.materials.doorStep&&(L=T)}),c){c.updateWorldMatrix(!0,!1);let T,R,A=[];c.traverse(N=>{N.material?.name?.startsWith(ie.prefixes.houseWindow)&&N.geometry.attributes.position.count===4&&A.push(N),N.material?.name===ie.materials.houseRearDoor&&(T=N),N.material?.name===ie.materials.housePaintRetint&&(R=N)}),Oh(o,ie,c);{let N=be.get("plinth")!=="0"&&zi(p,"plinth"),I=a.walls;if(N&&I){let J=new Te(N,hp(I.material));J.name="shell_plinth",J.castShadow=J.receiveShadow=!0,J.userData.houseWarp=!0,J.userData.keepPainted=!0,J.userData.uniformPlaster=!0,c.add(J)}let Z=null;c.traverse(J=>{!Z&&J.isMesh&&J.material?.name===ie.materials.houseRoofBoards&&(Z=J)});let oe=Z&&zi(p,"barge",pe);if(oe){let J=new Te(oe,Z.material);J.name="shell_barge",J.castShadow=J.receiveShadow=!0,J.userData.houseWarp=!0,J.userData.keepPainted=!0,c.add(J)}}await Promise.race([H0(),new Promise(N=>setTimeout(N,4e3))]);let D=Hd(),B=cl=Fu();for(let N of[D,B])gi(N.material,mt,Ce,Yt,At,null,N===B),N.userData.houseWarp=!0,N.castShadow=!0,N.userData.keepPainted=!0,c.add(N),An.add(N);D.userData.seenThrough=()=>!!window.HOUSE_WALK?.ajar,Wd(D.material);let P=N=>Bo(N,mt,Ce,At);rp(Be,P,c,A,!0,!pe);{let N=c.getObjectByName("window_beads");N&&Za(N.geometry)}Nd(c,P,!pe).then(N=>{for(let I of N)Oc?.(I)}),await Promise.race([Pl(),new Promise(N=>setTimeout(N,4e3))]),[R,T].forEach((N,I)=>{if(N)for(let Z of dp(N,Ao[I],P,c,{uWindowSky:jc,uSkyShift:Jt.shift,uSkyNear:Jt.near}))ha?.add(Z)});let{w:O,d:W}=Ks,C=c.localToWorld(new K(Ks.x,0,Ks.z)),q=new K(1,0,0).transformDirection(c.matrixWorld),$=new K(0,0,1).transformDirection(c.matrixWorld),V=new Me(q.x,q.z).normalize();Wo.c.value.set(C.x,C.z,V.x,V.y),Wo.half.value.set(O/2+.06,W/2+.06),et&&(et.uniforms.uStoneFrame.value.copy(Wo.c.value),et.uniforms.uStoneHalf.value.set(O/2,W/2));let H=c.localToWorld(new K((Tt.x[0]+Tt.x[1])/2,0,(Tt.z[0]+Tt.z[1])/2));Wo.hc.value.set(H.x,H.z,V.x,V.y),Wo.hh.value.set((Tt.x[1]-Tt.x[0])/2-.42,(Tt.z[1]-Tt.z[0])/2-.42),et&&(et.uniforms.uHomeFrame.value.copy(Wo.hc.value),et.uniforms.uHomeHalf.value.copy(Wo.hh.value)),L&&yp({planks:L,house:c,slab:{w:O,d:W,at:C,x:q,z:$},light:N=>gi(N,mt,Ce,Yt,At),rear:Ao.find(N=>N.tint&&N.frame===ie.materials.doorStep)})}}He&&console.info("shadow audit "+JSON.stringify(ll.map(c=>({name:c.name,...c.userData.shadowRole,movingDepth:!!c.customDepthMaterial}))));{let c=o.getObjectByName(ie.nodes.island),L=new Je().setFromObject(c||o);kt.init(L)}if(window.S=xe,window.RENDERER=ge,window.CAM=me,window.CTRL=mf,window.PHYS={Wind:ys,Grass:kt,Tree:Ht,Cloth:Ue,Part:wa},mx(!0),Ee.halve0=performance.now(),pe){let c=[];jl(xe,L=>c.push(L),kr);for(let L of c)ni(L,1024)&&await ul()}Ee.halve=performance.now();let E=on&&on.length?iv(xe,on):[],g=Er&&Er.length?il(Er):null,S=c=>!!c.material?.name?.includes(ie.substrings.bark),w=c=>!!c.userData.sashRanges||(c.name===ie.nodes.island||c.parent?.name===ie.nodes.island)&&!c.userData.lod?.far||!!c.geometry.attributes._leaf_pivot||!!c.geometry.attributes._root3q||c===Ue.mesh||c===Ue.pending;if(Rn&&Hn&&!be.has("fulldetail")){ms=Nc(us(xe,1500,w));for(let{o:c}of ms)(S(c)||c.name===ie.nodes.island||c.parent?.name===ie.nodes.island)&&(c.userData.keepThin=0)}let m=c=>!(c.userData.sashRanges||c.userData.lod||c.userData.within||ss(c,ie)>.25||c.name.includes(ie.substrings.bench)||["_leaf_pivot","_root3q","_flower_root"].some(L=>c.geometry.attributes[L])||c===Ue.mesh||c===Ue.pending),x=fl?il(us(xe,Rc,c=>!m(c))):null;Qc=_u(ll,ie),Jc=[...Qc],cl&&(cl.geometry.computeBoundingBox(),Jc.push({mesh:cl,drift:.35}));{let c=o.getObjectByName(ie.nodes.house);c&&(c.updateWorldMatrix(!0,!1),Sr=Vs(c.matrixWorld))}xe.traverse(c=>{let L=ss(c,ie);L&&Nt.add(c,L)});let M=Ir(xe,new Set([(Ue.mesh||Ue.pending)&&(Ue.mesh||Ue.pending).geometry,...E.map(c=>c.geometry)]));if(console.info(`memory: ${(M/1048576).toFixed(0)} MB of CPU geometry copies released after upload`),Ee.release=performance.now(),co.has("warp")){let c=vs,L={uHB0:{value:c.min.clone()},uHB1:{value:c.max.clone()}},T=A=>{Object.assign(A.uniforms,L);let D=/uniform mat4 uShMatrix/.test(A.vertexShader)&&/vShCoord\s*=/.test(A.vertexShader);A.vertexShader=`uniform vec3 uHB0, uHB1;
`+A.vertexShader.replace("#include <project_vertex>",`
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
          #include <project_vertex>`)},R=A=>{if(A.userData.warped)return;A.userData.warped=!0;let D=A.onBeforeCompile,B=A.customProgramCacheKey.bind(A);A.onBeforeCompile=(P,O)=>{D&&D(P,O),T(P)},A.customProgramCacheKey=()=>B()+"-warp",A.needsUpdate=!0};Oc=A=>{if(!(!A.isMesh||!A.userData.houseWarp)){for(let D of Array.isArray(A.material)?A.material:[A.material])R(D);A.castShadow&&(A.customDepthMaterial?R(A.customDepthMaterial):(A.customDepthMaterial=new Bs({depthPacking:Ts}),R(A.customDepthMaterial),A.userData.shadowStatic=!0))}},xe.traverse(Oc)}if(be.get("lip")==="1"){let c=l2(Nn.island,Dn.level.value);xe.add(c),Rt.push(c)}let _=yv;_&&(xe.add(_),Rt.push(_),Nt.add(_,1),An.add(_));let k=null,z=null;if(et&&co.has("grass")){let c=fu(lt,kt,r,Ze?.footprint,Nn.island);if(Bo(c.material,mt,Ce,At,{leafy:!0}),xe.add(c),Rt.push(c),Nt.add(c,ss(c,ie)),z=Re(()=>import("./walk-plants-KC3NWCRQ.js"),"the grass along the walk",3).catch(L=>(console.warn("the grass along the walk did not load",L),null)),be.get("turf")!=="0"){let L=et.uniforms.uGroundBox.value;va=S2(pe?"phone":"desk",{...et.uniforms,...wa.uniforms,uGardenBrush:fn(),uTurfSun:mt,uWt:wt.t,uWindMean:wt.spd,uGustDir:wt.gust,uGrassLean:kt.uLean,uGrassFlut:kt.uFlut,uGrassTex:kt.uTex,uGrassMin:kt.uMin,uGrassSize:kt.uSize,uShMatrix:Ce.matrix,uShMap:Ce.map,uShNear:Ce.near,uShSize:Ce.size,uShOn:Ce.on,uShLite:Ce.lite},_2(L,lt,(T,R)=>Xs(T,R,r,Ze?.footprint)),L),xe.add(va.group),Rt.push(va.group),He&&(window.TURF=va)}r&&(k=Re(()=>import("./door-corner-GGYYQVCN.js"),"the flowers by the door",3).catch(L=>(console.warn("the flowers by the door did not load",L),null)));{let L=be.get("rocks")==="0"?null:await Promise.race([Ri(pe),new Promise(R=>setTimeout(R,4e3,null))]),T=su(lt,Dn.level.value,(R,A,D)=>Xs(R,A,r,Ze?.footprint)<D,pe,Ze?.SEAT,L);Bo(T.material,mt,Ce,At),xe.add(T),Rt.push(T),Nt.add(T,.05),pe&&so.push(T)}{let L=Wm(lt,{level:Dn.level,time:wt.t},pe);Bo(L.material,mt,Ce,At,{leafy:!0}),xe.add(L),Rt.push(L),L.userData.lod={near:L.geometry.index,far:new we(new L.geometry.index.array.constructor(0),1),on:"near"},ps.add(L),so.push(L);let T=Om(lt,{level:Dn.level},pe);T.userData.lod={near:T.geometry.index,far:L.userData.lod.far,on:"near"},xe.add(T),Rt.push(T),ps.add(T),so.push(T)}}(async()=>{Mt({type:"stage",stage:"warming"});let c=Promise.resolve(null);Ze&&(c=Ze.build().catch(H=>(console.error("station failed",H),null)));let L=()=>(Rn&&!be.has("fulldetail")?ih(xe):[]).filter(H=>J0(H,me.position,.5*ge.domElement.height*Math.abs(me.projectionMatrix.elements[5])));An.update(me),gl.update(me),ps.update(me);try{zt.prepare(xe,me,Vl(Be,xe,me,{without:L()}).now.filter(H=>H!==Qt.insects.mesh&&H!==Qt.insects.wings),$l(ge,xe,er.light)).then(()=>{Ee.ahead=performance.now()},H=>console.warn("shaders ahead",H))}catch(H){console.warn("shaders ahead",H)}Ee.askedAhead=performance.now();let T=k?.then(H=>{if(!H)return null;let N=H.doorCorner(r,lt,pe,()=>!!window.HOUSE_WALK?.ajar),[I]=N.meshes;return da(I.material,"cut"),{cut:H,corner:N,drifts:H.meadowDrifts(lt,I.material,{light:pe,local:r,camp:Ze?.footprint,walk:et.wear})}});T?.catch(()=>{});try{await b()}catch(H){console.error("meadow",H),Tn("The meadow could not load.");return}{let H=await sr(z,"the grass along the walk");H&&(_&&H.dampRoots(_,lt),[r&&H.wallFoot(lt,kt,r,pe,!0,i1.map(I=>I.foot)),_&&H.rootGrass(_,lt,kt,pe),Ze&&H.campGrass((I,Z)=>Ze?.ground(I,Z)??lt(I,Z),kt,pe,et&&{image:et.tex.image,box:et.uniforms.uGroundBox.value})].forEach((I,Z)=>{I&&(Bo(I.material,mt,Ce,At,{turf:!0}),xe.add(I),Rt.push(I),gl.add(I),Nt.add(I,ss(I,ie)),pe&&Z&&so.push(I))}));for(let N of H?[H.lipGrass]:[]){let I=N(lt,kt,et.wear,(Z,oe,J)=>Xs(Z,oe,r,Ze?.footprint)<J,pe);Bo(I.material,mt,Ce,At,{turf:!0}),xe.add(I),Rt.push(I),Nt.add(I,.2),so.push(I)}}let R=await sr(T,"the flowers by the door");if(Qn=R?.cut){vl=R.corner;let[H]=vl.meshes;xe.add(H),Rt.push(H),He&&(window.CORNER=vl),xl=R.drifts;let[N]=xl.meshes;xe.add(N),Rt.push(N),He&&Object.assign(window,{DRIFTS:xl,FLOWERS:Qn.flowersStanding}),await Promise.race([Re(()=>import("./perches-EMN67QHF.js"),"where a butterfly sits").then(I=>I.flowersFor(Qt,Qn.flowersStanding(),kt,wt.t,wt.gust)).catch(I=>console.warn("no bee sits on the flowers",I)),new Promise(I=>setTimeout(I,1500))])}let A=await c;Ze&&A&&(An.add(Ze.picnic),An.add(Ze.seat)),await Zn(),An.update(me),gl.update(me),ps.update(me);let D=L(),B=Vl(Be,xe,me,{hides:Sr?.from(me.position)?(H,N)=>!N.userData.houseWarp&&Sr.hides(H):null,boxes:H=>Nt.boxesNow(H),without:D});try{await zt.prepare(xe,me,B.now,$l(ge,xe,er.light))}catch(H){console.warn("compileAsync",H)}Ee.compiled=performance.now();let P=[];if(jl(xe,H=>{!H.isDataTexture&&!H.isVideoTexture&&!H.isCubeTexture&&H.version&&H.image?.width&&H.image?.height&&H.image.complete!==!1&&P.push(H)}),await Au(ge,P,H=>Mt({type:"stage",stage:"warming",frac:.415+.15*H})),Ee.uploaded=performance.now(),Ee.programs=await Bu(ge,Zn),Ee.bindings=performance.now(),!be.has("capture")){let H=f.filter(N=>N.visible&&!N.isSkinnedMesh&&!N.geometry.userData.dynamic&&!Array.isArray(N.material)&&N.geometry.attributes.position?.count>=16e3);if(H.length){let N=I=>Mt({type:"stage",stage:"warming",frac:.565+.185*I});await oi(Be,ge,xe,new nr,H,"island",null,N).catch(I=>console.warn("island staging",I))}}Ee.staged=performance.now(),Mt({type:"stage",stage:"warming",frac:.75}),document.hidden||await new Promise(H=>requestAnimationFrame(H));let O=performance.now();gf(),Ee.warm=[Math.round(performance.now()-O)],Mt({type:"stage",stage:"warming",frac:.94});let W=Ru(ge.getContext());if(Ue.pending){let H=Ue.pending,N=await Ue.prepare(H);Ue.pending=null,xe.add(N),Rt.push(N),N.receiveShadow=!0,N.castShadow=!pe,pe&&(so.push(N),H.castShadow=!0),ha&&(N.userData.lod.fine=Ue.levels),be.has("fulldetail")||(ha||Yv).add(N);let I=Xu(oe=>Bo(oe,mt,Ce,At));if(await zt.prepare(xe,me,[I]),xe.add(I),Rt.push(I),An.add(I),pe&&(I.castShadow=!1,so.push(I)),pe){let oe=Zu(N);xe.add(oe),so.push(oe)}let Z=H.userData.lodPending;if(Z&&Rn){H.userData.lodPending=null;for(let J of["near","far"])Z[J]&&(Z[J]=Ue.posts(Z[J]));let oe=be.has("fulldetail")?null:Z.fine?.map(({error:J,index:re})=>({error:J,index:Ue.posts(re)}));H.userData.lod={near:Z.near,far:Z.far,on:"near",...oe&&{fine:oe}},H.geometry.setIndex(Z.near),Rn.add(H),oe&&ha?.add(H)}}await W,Mt({type:"stage",stage:"warming",frac:1}),await Zn(),Ee.warmed=performance.now(),Kl(xe,ge,kr),setTimeout(()=>Kl(xe,ge,kr),15e3),Ee.ready=performance.now(),setTimeout(()=>um(ge,vo?512:1024).catch(H=>console.warn("the bark",H)).then(()=>(Ee.bark=performance.now(),Qt.sow().then(H=>Du(ge,[...B.later,H].filter(Boolean),N=>zt.prepareOne(N,xe,me))))).then(H=>{Ee.allPrograms=[H,performance.now()]},H=>console.warn("later shaders",H)).then(()=>D.length&&oi(Be,ge,xe,new nr,D,"far off")).then(()=>vm(ge,vo?512:1024)).catch(H=>console.warn("the close tiles",H)).then(()=>{Ee.tiles=performance.now()}),250),!be.has("capture")&&!navigator.connection?.saveData&&setTimeout(()=>{let H=document.querySelector("meta[name=rooms]")?.getAttribute("content");H&&!be.has("src")&&document.head.append(Object.assign(document.createElement("link"),{rel:"modulepreload",href:H,fetchPriority:"low"}))},4e3),Ze&&Ze.layout&&Pc("setCamp",Ze.SEAT,Ze.layout),uw(),Ze&&A&&Re(()=>import("./host-KG6BK6WL.js"),"the fishing seat").then(({createSeat:H})=>{ct=H({renderer:ge,camera:me,scene:xe,station:Ze,sea:bo,pano:Jt.panoTex,warm:N=>zt.prepare(xe,me,N),hours:()=>_o,moving:Xv,lens:(N,I,Z)=>{df.hold=1-N,me.near=1.5+(Z-1.5)*N,me.fov=qt.fov0+(I-qt.fov0)*N,Ll()},onChange:N=>{Qt.setQuiet(N),N?Co.releaseMovement():Co.syncFromCamera()}}),ct&&so.push(ct.root),He&&(window.FISHSEAT=ct),ct&&be.get("fish")==="seat"&&ct.sit()}).catch(H=>console.warn("the fishing seat did not load",H)),Ze&&He&&(window.STATION=Ze);let C=(H,N)=>Math.round(Ee[N]-Ee[H]);console.info(`load: fetch ${C("t0","fetched")} ms, parse ${C("fetched","parsed")} ms, build ${C("parsed","visited")} ms, finish ${C("visited","ready")} ms (warm-up included)`),window.T_LOAD=Ee,Yc=!!Mr;let q=Mr&&await Dp(Mr,{lookat:bl,house:Ie,hours:vf});Yc=!1;let $=document.getElementById("loading");if($.style.opacity=0,setTimeout(()=>$.remove(),700),Mt({type:"ready"}),fx.ready(),Lr.ready(),q&&Mr.bench&&Ve.sit(!0),He&&be.get("off")){let H=new Set(be.get("off").split(","));if(H.has("post")&&ux(!1),H.has("mirror")&&(Fe.noMirror=!0),H.has("shadow")&&(ge.shadowMap.enabled=!1),H.has("meadow"))for(let{mesh:N}of pn)N.visible=!1;H.has("tree")&&xe.traverse(N=>{N.isMesh&&N.geometry.attributes._tree_id&&(N.visible=!1)}),H.has("water")&&bo&&(bo.visible=!1),console.info("off: "+[...H].join(", "))}if(g){for(let H of g)Nt.has(H.o)&&(H.corners=H.positions.slice());Ee.lightenPending=!0,cv(g,{workerUrl:new URL("./simplify-worker.js?v="+wo,import.meta.url).href,ratio:0,later:hs.add,fine:{errors:gv,moving:[Ue.mesh,Ue.pending]}}).then(H=>{Ee.mirrorFar=H;for(let N of g)N.o.userData.lod&&(fl.add(N.o,gv.at(-1)),hs.add(()=>Zv.add(N.o))),N.corners&&(Nt.levelsOf(N.o,N.corners),N.corners=null);console.info("mirror levels (desktop): "+H.map(N=>`${N[0]} ${N[1]} -> ${N[2]}`).join("; ")+` in ${H[0]?H[0][3]:0} ms`)},H=>console.warn("mirror levels failed; the mirror keeps every triangle",H)).then(()=>{let H=il(us(xe,Rc,N=>!m(N)||x.some(I=>I.o===N)).filter(N=>N.geometry.attributes.position.array));return Hc([...x,...H].map(N=>({...N,attributes:[]})),{errors:rv,workerUrl:new URL("./simplify-worker.js?v="+wo,import.meta.url).href,each:N=>{Nt.has(N.o)&&Nt.levelsOf(N.o,N.positions),N.o.userData.lod.fine&&fl.add(N.o)}})}).then(H=>{Ee.lake=H,console.info("the lake's levels (desktop): "+H.map(N=>N.join(" ")).join("; ")+` in ${H.ms} ms`)},H=>console.warn("no levels for the lake; it keeps every triangle",H)).finally(()=>{Ee.lightenPending=!1})}let V=()=>{if(!ms)return;let H=us(xe,1500,N=>w(N)||ms.some(I=>I.o===N)).filter(N=>N.geometry.attributes.position.array);Hc([...ms,...Nc(H)],{workerUrl:new URL("./simplify-worker.js?v="+wo,import.meta.url).href,each:N=>{N.o.userData.lod.fine&&hs.add(()=>ha.add(N.o)),Nt.has(N.o)&&Nt.levelsOf(N.o,N.positions)}}).then(N=>{Ee.eyeLevels=N,console.info("eye levels (phone): "+N.map(I=>I.join(" ")).join("; ")+` in ${N.ms} ms`)},N=>console.warn("no eye levels; the near ones stay",N))};if(on?.length||V(),on&&on.length){Ee.lightenPending=!0;let H=(Ue.mesh||Ue.pending)&&(Ue.mesh||Ue.pending).geometry;lv(on,E,{workerUrl:new URL("./simplify-worker.js?v="+wo,import.meta.url).href,far:{ratio:.04,error:.4},keep:new Set([H])}).then(N=>{Ee.lightened=N;for(let I of on)I.userData.lod&&(hs.add(()=>Rn.add(I)),Nt.levelsOf(I));console.info("lightened (phone): "+N.map(I=>`${I[0]} ${I[1]} -> ${I[2]} near / ${I[3]} far tris`).join("; ")+` in ${N[0]?N[0][4]:0} ms`)},N=>{console.warn("lightening failed; the phone keeps every triangle",N),Ir(xe,new Set([(Ue.mesh||Ue.pending)&&(Ue.mesh||Ue.pending).geometry]))}).finally(()=>{Ee.lightenPending=!1,Ee.lighten=performance.now(),V()})}if(Po.readyAt||(Po.readyAt=performance.now()),pe){let H=new Ut,N=new Le,I=new Mo;Ue.seen=()=>{let Z=Ue.mesh;return!Z||Z.castShadow||!Z.visible?!!Z&&Z.castShadow:(Z.geometry.boundingSphere||Z.geometry.computeBoundingSphere(),I.copy(Z.geometry.boundingSphere).applyMatrix4(Z.matrixWorld),I.radius+=1,N.multiplyMatrices(me.projectionMatrix,me.matrixWorldInverse),H.setFromProjectionMatrix(N),H.intersectsSphere(I))}}be.get("tier")==="phone"&&Fo.wholeLadder()})()},e=>{Qs(Uc),console.error("island_world.glb failed to parse",e),Tn("The island could not load.")});var cx=!0,zt=P2({renderer:ge,samples:He&&+be.get("msaa")||(pe&&!ff?4:2),halfKuwahara:!1,lean:pe});Pv=!0;Tu(zt.target);Qt.overPost({renderer:ge,post:zt});He&&(window.POST=zt);var fx=k2({renderer:ge,scene:xe,extraTextures:kr,build:wo,overlay:be.has("stats"),tier:()=>({memory:pe,touch:document.body.classList.contains("touch"),applied:Po.applied,ladderOn:Po.on}),load:()=>Ee,targets:()=>{let e=ge.domElement,t=[{name:"canvas",w:e.width,h:e.height,bpp:8}];if(t.push(...zt.targets()),bo){let o=bo.getRenderTarget();t.push({name:"mirror",w:o.width,h:o.height,bpp:8})}return er.light&&er.light.shadow.map&&t.push({name:"shadow",w:er.light.shadow.mapSize.x,h:er.light.shadow.mapSize.y,bpp:8}),xs.cache&&t.push({name:"shadow cache",w:xs.cache.width,h:xs.cache.height,bpp:8}),t}});matchMedia("(prefers-reduced-motion: reduce)").matches&&(wt.on=!1);Uv();function ux(e){cx=e}var{SUN:er,placeSun:Rw,setLiveLight:mx,updateShadowMapSize:Dw,updateShadowUniforms:Bw}=X2({scene:xe,oilSun:mt,plasterLive:At,visibleSunOn:uf,shadow:Ce,knobs:Fe}),xs=p1({renderer:ge,light:er.light,knobs:Fe,on:Ce.on,near:Ce.near,lite:Ce.lite.value>.5});He&&(window.SHADOW_CACHE=xs);{let e=ge.shadowMap,t=e.render,o=Ht,n=new Me,r=o.uBranch.value.map(()=>new Me);e.render=function(...a){if(!(pe&&Fe.shadowHold&&Fe.shadowEveryFrame!==!0)||!this.autoUpdate&&!this.needsUpdate)return t.apply(this,a);let s=o.uFlutter.value,i=[Ye.heave.value,Ye.roll.value,Ye.pitch.value];n.copy(o.uTrunk.value),o.uTrunk.value.set(0,0),o.uBranch.value.forEach((h,d)=>{r[d].copy(h),h.set(0,0)}),o.uFlutter.value=0,Ye.heave.value=Ye.roll.value=Ye.pitch.value=0;try{return t.apply(this,a)}finally{o.uTrunk.value.copy(n),o.uBranch.value.forEach((h,d)=>h.copy(r[d])),o.uFlutter.value=s,[Ye.heave.value,Ye.roll.value,Ye.pitch.value]=i}}}if(He){let{installDevPanel:e}=await import("./dev-panel-STLPR57B.js");await e({Vector3:K,MathUtils:xo,camera:me,FLY:qt,setCamMode:Gv,restoreHero:pf,LOOKAT:bl,HOME_DROP:Fv,postMat:zt.material,Wind:ys,WIND:wt,placeSun:Rw,HORIZON:df,applyHorizon:Ll,COLLIDE:io,groundY:lt,windowVariants:Bi,TERRAIN_PROFILE:ya,setPainterly:ux,setLiveLight:mx,VISIBLE_SUN:_s,BUILD:wo})}var Nw=document.getElementById("fps"),Ic=0,qc=performance.now(),_r=performance.now(),br=0,ds=0,pa=vo;for(let e of["pointerdown","pointermove","touchstart","keydown","wheel"])addEventListener(e,()=>{_r=performance.now()},{passive:!0});var _v=0,dl=performance.now(),Gc=new K;function dx(){if(!Ie.door||Ie.state==="ready"||Ie.pending||be.has("nohouse"))return;me.getWorldDirection(Gc);let e=!1;for(let t of Ie.doors){let o=t.x-me.position.x,n=t.z-me.position.z,r=Math.hypot(o,n);r>30||Math.abs(me.position.y-t.y)>3||(Ie.state==="idle"&&r<20&&Ie.prefetch(),r<4.5&&o*Gc.x+n*Gc.z>.35*r&&(e=!0))}Ie.byDoor=e,e?Xo().show(Ie.state==="failed"?"try again":b1.in,()=>{qt.on||Gv("fly"),Co.releaseMovement(),Ie.pending=!0,Xo().show("0%",null),Ie.state==="failed"&&(Ie.state="idle"),Ie.load()}):Xo().hide()}var pl=Nu(ge.getContext()),Sv={position:new K,rotation:new Ct,projection:new Le,w:0,h:0,remember(){this.position.copy(me.position),this.rotation.copy(me.quaternion),this.projection.copy(me.projectionMatrix),this.w=ge.domElement.width,this.h=ge.domElement.height},unchanged(){return this.w===ge.domElement.width&&this.h===ge.domElement.height&&this.position.distanceToSquared(me.position)<1e-8&&1-Math.abs(this.rotation.dot(me.quaternion))<1e-10&&this.projection.equals(me.projectionMatrix)}};ge.setAnimationLoop(Hu(e=>{if(!Ee.ready||Yc)return;let t=window.SCROLL;if(t?.busy&&(_r=performance.now(),t.inside)){ds=br=0,dl=_r,t.frame(e);return}let o=pl.ready(),n=performance.now(),r=Ie.pending&&Ie.state==="loading";if(r&&(Xo().show(Math.min(99,Math.round(100*Ie.progress))+"%",null),(!o||!Fo.resizePending)&&Sv.unchanged()&&(pl.slow||Ie.view?.covered(me)))){ds=br=0,dl=n;return}(Co.active()||ct&&ct.moving)&&(_r=n);let a=!(ct&&ct.busy)&&!_o?.busy&&!_l?.day.on&&n-_r>(pa?2e4:2e3),s=Fe.dragFps!==!1&&n-_r<400,h=a&&window.HOUSE_WALK?.cat?.inAction()?pa?1e3/30:1e3/60:pa?1e3/20:1e3/30,d=r?1e3/12:a?h:pa&&!s?1e3/30:0;if(He&&(window.__rest={idle:a,minInterval:d,sinceInput:Math.round(n-_r),touch:pa}),e>0||(e=n),d||(br=0),d){if(e<br-4)return;br=e-br>d?e+d:br+d}let p=performance.now(),f=ds?e-ds:p-dl;ds=e;let v=f/1e3,u=Math.min(v,1/15),l=Math.min(v,.1);Po.on&&Po.readyAt&&p-Po.readyAt>3e3&&!a&&!r&&Fo.tierStep(f,p,pa?40:20),Po.readyAt&&fx.frame(f),dl=p,wt.on&&(_v+=u,ys.step(u),kt.step(u),Ht.step(u),Ue.step(u)),wt.t.value=_v,Jt.update(l),Qt.parts.flock.others=Ve.state!=="free"||!!_o?.busy,Qt.update(l),gs?.update(l),o&&px(),ct&&ct.busy?ct.tick(l):(qt.on?$v(l):jv(l),dx(),Ve.tick(l)),Zc.step(),_o?.tick(l),_l?.tick(l,Ve.place?Ve.state:"free");{let b=gs?.footing;b?wa.tread("finch",b[0],b[2],.25,1.1):wa.lift("finch")}wa.update(me.position,p/1e3),p-qc>=500&&(Nw.textContent=`${Math.round(Ic*1e3/(p-qc))} fps \xB7 wind ${ys.U.toFixed(1)} m/s`,Ic=0,qc=p),!qt.on&&!(ct&&ct.busy)&&(mf.update(),Vv(null)),ct&&ct.near(me.position),pw(),o&&(Ic++,gf(e),t?.busy&&t.after(u),Ie.state==="loading"||Ie.state==="idle"&&Ie.byDoor?(Sv.remember(),pl.submitted()):pl.clear())}));var hl=!0,Ev=-1,Mv=0,nf=0;function px(){Fo.resizeForFrame()&&(me.aspect=innerWidth/innerHeight,qt.fov0=qv(me.aspect),ct?.busy||(me.fov=qt.fov0),Ll(),Ve.refit())}function gf(e=performance.now()){Fo.resizePending&&px(),window.HOUSE_WALK?.cat?.advance(e),nf++,hs.look(me);let t=.5*ge.domElement.height*Math.abs(me.projectionMatrix.elements[5]),o=ws.update(Math.hypot(me.position.x-Ht.cx,me.position.z-Ht.cz),t);if(Sl?.update(me,ge),ws.main(),Jv?.update(me),pe){let s=Rn.update(me),i=performance.now();(Fe.shadowHold&&Fe.shadowEveryFrame!==!0?s||xs.stats.away||Math.abs(o-Ev)>.05||i-Mv>4e3:Fe.shadowEveryFrame!==!1||(nf&1)===1)&&(hl=!0,Ev=o,Mv=i),ge.shadowMap.autoUpdate=!1,ge.shadowMap.needsUpdate=hl,hl=!1}An.update(me)&&(hl=!0),Fe.eyeLevel!==!1&&(Zv||ha)?.eye(me,t,Fe.eyePx),gl.update(me),ps.update(me),Yv.update(me),Fe.insectSight!==!1?Qt.insects.look(me):Qt.insects.show(),vl?.update(me,t),xl?.update(me,t),Jn&&(Jn.swell.want=Ve.place?.swell&&(Ve.state==="seated"||Ve.state==="in")?1:0),Jn&&Jn.updateCamera(me,Dn.level,ct?.busy,ct&&Ze.SEAT),Dw(),Bw(),Zp(wt.t.value),El.value=Fe.lodOff?0:1,Fe.mirrorKeep!==void 0&&(xf.value=Fe.mirrorKeep),Ul(me,1,El.value>=.5,Fe.lodRangeOff),va?.update(me,ge);let n=window.HOUSE_WALK,r=(n?n.byClosedWall:Ie.byDoor)&&Fe.doorView!==!1&&Ie.view,a=Fe.roomView!==!1&&n?.windows;n?.glass?.draw(me,Fe.glass!==!1);try{let s=Fe.sightLines===!1?null:Qc;r&&r.begin(me,bo,pn,s),a&&a.begin(me,n.doors,ge.shadowMap,Rt,bo,pn,Fe.roomInMirror?null:so,Fe.roomRanges!==!1,s,Ie.view,Fe.storeys!==!1?n.storeys:null),Fe.turfCut!==!1&&va?.cut(Cv(me)),cx?zt.render(xe,me,Fe):ge.render(xe,me)}finally{aw(),a&&a.end(),r&&r.end()}}window.RENDER_ONCE=gf;He&&(window.BODIES=Nt);window.STEP=e=>{qt.on?$v(e):jv(e),dx()};window.HOUSE=Ie;kv();
