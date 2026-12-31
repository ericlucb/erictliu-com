import{a as rn,b as A1,c as D1,d as B1,e as H1,f as N1,i as W1,j as Z1}from"./chunk-TNHTCKYX.js";import{a as Hs,b as kl,c as O1}from"./chunk-XEZVQF72.js";import{a as Ts}from"./chunk-EPTKEVQR.js";import"./chunk-ZMGEGSCP.js";import{a as wl,b as er,c as Zf}from"./chunk-W2QW5VA4.js";import{a as pt,b as tr,c as Qf,d as Jf,e as e1}from"./chunk-FHT5FSEO.js";import{a as E1}from"./chunk-2XYARAY5.js";import{a as Xf,c as Yf,d as R1,e as j1,g as Y1}from"./chunk-BBUDYA2Z.js";import{A as K1,B as Ps,D as X1,a as s1,b as ao,f as P1,h as C1,i as F1,k as I1,n as q1,o as G1,s as Dn,t as an,u as Ns,v as U1,w as V1,x as $1,y as Os}from"./chunk-NK6MFDNG.js";import{b as Eu,c as Mu}from"./chunk-AAEIPFEF.js";import{a as Sl}from"./chunk-7BJK746O.js";import{e as y1,f as nt,g as w1,h as b1,i as As,j as S1,k as _1}from"./chunk-NXZV3RCW.js";import{A as Ml,a as Ff,b as If,c as qf,d as Gf,e as Uf,f as Vf,g as $f,h as jf,i as Kf,j as Rr,k as Ar,l as ba,m as f1,n as u1,o as m1,p as h1,q as v1,r as x1,s as Rs,v as g1,x as Sa,y as L1,z as T1}from"./chunk-TDOUWS4Q.js";import{A as au,B as su,C as Rl,D as iu,E as lu,F as cu,G as Us,J as fu,N as uu,O as mu,P as du,R as pu,T as Nr,U as _u,V as Bl,W as $s,X as Hl,a as ft,b as i1,c as l1,d as An,e as Br,f as Hr,g as Ds,i as Bs,j as Ws,k as Q1,l as J1,m as Cs,n as Fs,o as eu,p as Is,q as sn,r as zl,s as tu,t as Ll,u as qs,v as Gs,w as ou,x as nu,y as Tl,z as ru}from"./chunk-FOM2TA7F.js";import{a as zo,c as _s}from"./chunk-Z5SBSBY5.js";import{a as nn,b as zs}from"./chunk-VEGBX3Z5.js";import{b as hu,d as vu,f as Vs,g as xu,h as gu,i as Al,j as Dl,k as yu,l as wu,m as bu,n as Su}from"./chunk-S4TO55OX.js";import{a as t1,b as o1,c as Tr,d as wa,e as n1,f as Ls,g as r1,h as a1,i as bl,j as Lo,k as Tt,l as c1,m as Vo}from"./chunk-3HXOJCDH.js";import{a as M1,b as Dr,c as k1,f as El,j as z1}from"./chunk-OAPBGAHC.js";import{i as ks}from"./chunk-JGX6IF5S.js";import{a as Pe,b as Rn,c as or,d as _l,e as d1,f as p1}from"./chunk-3U6JVE7L.js";import{b as Tn,c as zr,e as Lt,f as Lr,g as Es,h as Ms}from"./chunk-Y5GF4VMM.js";import{a as De}from"./chunk-ML3HZVJS.js";import{$ as wf,$a as ya,$b as Cf,Aa as at,B as Qt,Ca as Ot,D as Mr,Da as ga,E as Go,Ea as we,F as vf,Fa as Sf,G as xs,Ga as dt,H as Uo,Ha as qe,I as tn,Ia as Re,J as xf,K as gf,Ka as _f,La as St,Ma as Ef,Na as ws,Oa as Mf,Pa as It,Q as yf,Qa as Eo,Ra as kf,Rb as Nf,Ta as zf,Tb as Wf,Ua as bs,Va as Ss,Wa as Jn,Wb as Of,Xa as Lf,Ya as Tf,Yb as Pf,Za as Mo,_ as gs,_a as Rf,aa as So,c as sf,db as ko,e as lf,fa as ys,fb as Af,g as ct,ga as xa,h as cf,i as ff,ia as fo,ja as Ee,l as uf,oa as ot,ob as Df,p as mf,pa as on,r as df,ra as Wt,rb as Bf,sa as j,ta as et,u as pf,ua as _o,v as hf,va as bf,w as vs,wa as ze,wb as Hf,y as bo,ya as kr}from"./chunk-JSTL4IB7.js";import"./chunk-WOT6VMZA.js";var{sin:Wr,cos:_a,abs:Xv,PI:ku}=Math,Ea={x:1.466,y:2.511,z:-8.026,pitch:.36},Nl={x:[3.966,5.366],old:(e,t,o)=>(e>3.92&&e<4.01||e>5.32&&e<5.41)&&t>.64&&t<.87&&o>-8.09&&o<-7.8};function zu(){let e=_s({lod:!0}),t=5260085,o=8743241;function n(a,i,d,x,h,c,u,l=0){let v=[];for(let y of[-1,1])for(let w of[-1,1])for(let f of[-1,1]){let g=w*h*.5,m=f*c*.5;v.push(zo(a+y*x*.5,i+g*_a(l)-m*Wr(l),d+m*_a(l)+g*Wr(l)))}function S(y,w,f,g,m){let b=e.point(v[y],u,m),_=e.point(v[w],u,m);e.face(b,_,e.point(v[f],u,m),e.point(v[g],u,m))}S(0,2,4,6,1),S(1,5,3,7,.68),S(0,1,2,3,.61),S(4,6,5,7,.84),S(2,3,6,7,1.23),S(0,4,1,5,.45)}let r=[8685940,8292471,8555900,7898229,8884603];for(let a of Ff)for(let i of[-1,1]){let d=a+i*If,x=$f(d);for(let h=0;h<5;h++){let[c,u]=jf(d,h),l=x+c,v=Gf+u-c;n(d+(h-2)*qf,l+v*.5,Uf+.0305,.097,v,.061,r[(h+(i===1?2:0))%5])}for(let h of Vf){let c=x+h;n(d,c,-7.901,.5,.079,.039,7633766),n(d,c+.038,-7.926,.5,.009,.009,10921346),n(d-i*.117,c,-7.926,.31,.028,.011,t),e.tube(zo(d-i*.267,c-.038,-7.92),zo(d-i*.267,c+.038,-7.92),.014,.014,t,7);for(let u of[0,.19])e.blob(d-i*u,c,-7.935,.01,.01,.005,10059869,0,4)}}let s=Ea.x;for(let a of[-1,1]){let i=s+.643*a;n(i,2.33,-7.837,.063,.394,.081,6902584),n(i,2.449,-8.046,.058,.062,.47,8020550,-Ea.pitch),n(i,2.321,-8.036,.064,.063,.428,o,.56)}for(let a=0;a<10;a++){let i=s+(a-4.5)*.165,d=.011*_a(a*1.35)-.016*Wr(a*ku/9);n(i,Ea.y+d*.4,Ea.z,.163,.044,.598+.016*Wr(a*3),[8744275,9599835,9008734][a%3],-Ea.pitch)}n(s,2.373,-8.289,1.683,.079,.054,7757896),n(s,2.417,-8.302,1.695,.019,.058,10127725);for(let a of Nl.x){n(a,.706,-7.806,.062,.3,.052,6046258),n(a,.836,-7.964,.056,.04,.3,6703670);let i=7,d=.021,x=[];for(let h=0;h<=i;h++){let c=h/i*ku/2,u=.232,l=.594+u*Wr(c),v=-7.826-.25*(1-_a(c)),S=zo(0,.25*Wr(c),u*_a(c)).normalize(),y=.019+.007*Xv(2*h/i-1);x.push([-1,1].map(w=>[-1,1].map(f=>zo(a+f*d,l+w*y*S.y,v+w*y*S.z))))}for(let h=0;h<i;h++){let[c,u]=[x[h],x[h+1]],l=6440757,v=.62+.4*h/i,S=(y,w,f,g,m)=>e.face(e.point(y,l,m),e.point(w,l,m),e.point(f,l,m),e.point(g,l,m));S(c[0][0],c[0][1],u[0][0],u[0][1],1.25-v*.5),S(c[1][1],c[1][0],u[1][1],u[1][0],v),S(c[0][1],c[1][1],u[0][1],u[1][1],.88),S(c[1][0],c[0][0],u[1][0],u[0][0],.88)}}return e.finish("Weathered shutters and rain board")}var Yv=`
varying highp vec4 vCloth; varying highp vec4 vSewn; varying vec3 vFold, vAcross, vDown;
float wHash(vec2 p) { p = fract(p * vec2(.1031, .1030)); p += dot(p, p.yx + 33.33); return fract((p.x + p.y) * p.x); }
float wNoise(vec2 p) { vec2 i = floor(p), u = fract(p); u = u * u * (3. - 2. * u); return mix(mix(wHash(i), wHash(i + vec2(1., 0.)), u.x), mix(wHash(i + vec2(0., 1.)), wHash(i + 1.), u.x), u.y); }
float wBand(float v, float at, float half_, float px) { return clamp((half_ - abs(v - at)) / max(px, .0002) + .5, 0., 1.) * min(1., 2. * half_ / max(px, .0002)); }
${Yf}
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
`,Zv="-.04, .58",Qv=".85",Jv=".34",ex=".6",Lu=".34",tx=1,ox=25*5e-4,nx=`
uniform float uWashNight, uWashGold;

vec3 wHeld() { return wIs(2.) ? vec3(.040, .430, .92) : wIs(3.) ? vec3(.030, .570, .70) : wIs(4.) ? vec3(.025, .545, .50) : wIs(5.) ? vec3(.074, 1.115, 1.08) : wIs(6.) ? vec3(.030, .370, .90) : wIs(7.) ? vec3(.030, .630, .74) : vec3(.055, .285, .90); }
float wWide() { return wIs(2.) ? .47 : wIs(3.) ? .62 : wIs(4.) ? .57 : wIs(5.) ? 1.18 : wIs(6.) ? .40 : wIs(7.) ? .66 : .415; }
vec3 washingLight(vec3 col, vec3 n, vec3 look, vec3 sun, float lit) {
  if (vCloth.w > 1.5) lit = mix(lit, 1., uWashNight);

  float face = vSewn.w > .5 ? 1. : -1.; n = normalize(n);
  if (vCloth.w > 1.5) { vec3 T = vAcross - n * dot(n, vAcross); T *= inversesqrt(max(dot(T, T), 1e-8)); vec3 B = vDown - n * dot(n, vDown) - T * dot(T, vDown); B *= inversesqrt(max(dot(B, B), 1e-8));
    n = normalize(n + face * ${1.27*tx} * (vFold.x * T + vFold.y * B)); }
  float f = smoothstep(-.12, .8, dot(n, sun)) * lit; if (vCloth.w < 1.5) return col * (.80 + .28 * f) * mix(.86, 1., smoothstep(0., .85, f));
  vec2 p = vCloth.xy; vec3 along = vec3(.97815, 0., .20791); if (!gl_FrontFacing) n = -n; float px = length(fwidth(p)), dyed = wIs(2.) || wIs(6.) ? 1. : 0., facing = dot(n, sun), side = sign(dot(sun, along));


  float own = vCloth.w; vec3 held = wHeld(); float h = held.z, hem = vSewn.x; vec3 toEye = n; if (dot(toEye, look) > 0.) toEye = -toEye;
  float turn = dot(toEye, along) * side, plane = smoothstep(-.4, .4, turn), fa = dot(toEye, sun);
  float shade = (1. - smoothstep(${Zv}, fa)) * ${Qv}, deep = (1. - smoothstep(-.16, .34, fa)) * smoothstep(-.70, -.10, fa) * ${Jv};

  float stood = vFold.z * face * ${(127*ox).toFixed(4)}, hollow = smoothstep(.06, .62, -stood), crest = smoothstep(.05, .40, stood); shade = max(shade, hollow * ${Lu} * mix(1., .38, dyed));
  vec3 high = mix(vec3(1.205, 1.160, 1.095), vec3(1.15, 1.14, 1.08), dyed), low = mix(vec3(.605, .630, .880), vec3(.72, .63, .60), dyed), core = mix(vec3(.330, .320, .495), vec3(.50, .40, .42), dyed);

  float moonward = 1. - smoothstep(.0, .055, side > 0. ? wWide() - p.x : p.x); vec3 moon = mix(vec3(1.62, .93, .84), wIs(6.) ? vec3(1.62, 1.00, 1.02) : vec3(1.22, .84, 1.60), dyed) * (1. + .20 * moonward);
  high = mix(high, moon, uWashNight); low = mix(low, moon * vec3(.70, .76, .86), uWashNight); core = mix(core, moon * vec3(.43, .50, .62), uWashNight);
  vec3 c = col * mix(mix(high, low, shade * mix(1., .9, dyed)), core, deep);
  c *= mix(vec3(.80, .84, .96), vec3(1.), lit) * (1. + .07 * crest * ${Lu});
  float foot_ = smoothstep(.70, 1., p.y / h); c *= mix(vec3(1.), vec3(.97, 1.02, .90), foot_ * (.35 + .65 * shade) * (1. - dyed));

  float through = mix(smoothstep(.02, .62, -fa), smoothstep(-.10, 1., -fa), ${ex}) * lit * (1. - .45 * (1. - smoothstep(.0175, .0205, hem))) * (wIs(3.) || wIs(6.) || wIs(7.) ? .72 : wIs(2.) || wIs(8.) ? .80 : 1.) * (.50 + .30 * smoothstep(.45, 1., p.y / h) + .16 * smoothstep(.10, .45, abs(n.y)));
  c *= mix(vec3(1.), mix(vec3(1.72, 1.58, 1.34), vec3(1.60, 1.66, 1.12), foot_ * .7) * mix(1., .80, shade) * mix(.80, 1., plane), through * (1. - uWashNight));

  c *= mix(vec3(1.), own < 2.5 ? vec3(.92, .90, 1.10) : dyed > .5 ? vec3(.70, .92, 1.55) : mix(vec3(.76, .80, 1.42), vec3(.80, .875, 1.42), plane), uWashGold);
  return c;
}
`;function Tu(e){let t=e.onBeforeCompile,o=e.customProgramCacheKey?.bind(e);return e.onBeforeCompile=(n,r)=>{t?.call(e,n,r),n.uniforms.uWashNight=Lt,n.uniforms.uWashGold=Ms,n.vertexShader=`attribute vec4 aCloth, aSewn; attribute vec3 aFold, aAcross, aDown; varying highp vec4 vCloth; varying highp vec4 vSewn; varying vec3 vFold, vAcross, vDown; 
`+n.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vCloth = vec4(aCloth.w < 1.5 ? (modelMatrix * vec4(position, 1.)).xyz : vec3(aCloth.xy * ${1e-4}, length(normal) - 1.), aCloth.w); vSewn = vec4(aSewn.xyz * ${1e-4}, aSewn.w); vFold = aFold; vAcross = aAcross; vDown = aDown;
 if (dot(transformedNormal, transformedNormal) < 1e-8) transformedNormal = vec3(0., 1., 0.);
 if (aCloth.w < 1.5 && vCloth.y < 1.17) { transformed.y -= .12 / length(modelMatrix[1].xyz); vCloth.y -= .12; }`),n.fragmentShader=Yv+nx+n.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
 diffuseColor.rgb = washed(vCloth, vSewn);`)},e.customProgramCacheKey=()=>(o?o():"")+"-washing-cut",e}var{sin:nr,cos:Or,PI:Bu,min:Hu,max:Nu,asin:rx}=Math,Wl=Bu*2,ax=(e,t,o)=>{let n=Hu(1,Nu(0,(o-e)/(t-e)));return n*n*(3-2*n)},rr={head:.046,crotch:.0066,foot:-.07,r:.0086,nip:.0032},Ru=(e,t,o)=>[pt.mid[0]+e*pt.along[0]+(t+pt.off)*pt.across[0],o+tr(e),pt.mid[1]+e*pt.along[1]+(t+pt.off)*pt.across[1]],Au=0,Du=1,sx=2,ix=3;function lx(){let e=ks(),t=rr.r,o=a=>{let i=a?13:6;Qf.forEach(([h,c,u],l)=>{e.id=l;let v=1+.05*nr(l*5.1),S=Or(c),y=nr(c),w=Or(u),f=nr(u);e.shift=([b,_,E])=>{let M=b*S-E*y,z=b*y+E*S;return Ru(h+M,_*w-z*f,_*f+z*w+tr(h)-tr(h+M))};let g=rr.head*v,m=a?[[g,1e-4],[g-6e-4,.004],[g-.0024,.0073],[g-.0054,.0094],[g-.0086,.0098],[g-.0118,.0088],[g-.0142,.007],[g-.0162,.0064],[g-.0184,.0067],[g-.022,.008],[.019,t],[.015,t],[rr.crotch,t]]:[[g,1e-4],[g-.004,.0088],[g-.01,.0096],[g-.016,.0064],[rr.crotch,t]];e.net(m.length-1,i,(b,_,E,M)=>{let[z,k]=m[M],p=b*Wl;e.put([k*Or(p),k*nr(p),z],b,z,Au)}),a&&e.net(3,i,(b,_,E,M)=>{let z=b*Wl,k=t+[2e-4,.001,.001,2e-4][M];e.put([k*Or(z),k*nr(z),[.0108,.011,.0182,.0184][M]],b,M/3,sx)});for(let b of[-1,1]){let _=a?[0,.1,.3,.55,.78,.92,.975,1]:[0,.5,1],E=(M,z)=>{let k=rr.crotch+(rr.foot*v-rr.crotch)*M,p=t*(1-.1*M)*(M>.9?Math.sqrt(Nu(.1,1-((M-.9)/.108)**2)):1),L=.004+.003*ax(.55,1,M),R=rx(Hu(.94,.003/p)),A=R+(Bu-2*R)*z;return[p*Or(A),b*(L+p*nr(A)-.003),k]};e.net(_.length-1,a?10:4,(M,z,k,p)=>e.put(E(_[p],M),.5+b*(.05+.4*M),E(_[p],M)[2],Au)),e.net(_.length-1,1,(M,z,k,p)=>e.put(E(_[p],M),M,E(_[p],M)[2],Du)),a&&e.net(1,10,(M,z)=>{let k=E(1,M),p=E(1,.5);e.put(z?[0,(k[1]+p[1])/2,k[2]-8e-4]:k,M,z,Du)})}}),e.shift=h=>h,e.id=20;let d=a?140:40,x=a?9:4;e.net(d,x,(h,c)=>{let u=pt.end*(2*c-1),l=h*Wl;e.put(Ru(u,pt.r*Or(l),pt.r*nr(l)),h,u,ix)})};o(!0);let n=e.index.length;o(!1);let r=e.mesh("","",null,"","").geometry,s=r.index.array;return{geometry:r,near:new we(s.slice(0,n),1),far:new we(s.slice(n),1)}}var cx=`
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
`;function Wu(e){let{geometry:t,near:o,far:n}=lx(),r=new Ot({side:ct,fog:!0});t.setIndex(o),t.computeBoundingSphere(),r.name="line-pegs",e(r);let s=r.onBeforeCompile,a=r.customProgramCacheKey.bind(r);r.onBeforeCompile=(d,x)=>{s.call(r,d,x),d.vertexShader=`attribute vec3 made; attribute float own; varying vec4 vPeg; varying vec3 vPegAt;
`+d.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vPeg = vec4(made, own); vPegAt = position;`),d.fragmentShader=`varying vec4 vPeg; varying vec3 vPegAt;
`+cx+d.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
 diffuseColor.rgb = linePegs(vPegAt, vPeg);`)},r.customProgramCacheKey=()=>a()+"|line-pegs";let i=new Re(t,r);return i.name="The line and its pegs",i.castShadow=!0,i.receiveShadow=!1,i.userData.keepPainted=!0,i.userData.lod={near:o,far:n,on:"near"},i}var js=.5,Bn=8;function fx(e,t,o){let[n,r,s]=t,a=Array.from({length:Math.ceil((o-r)/js)},()=>[]);for(let c=0;c<e.count;c++){let u=e.getY(c);if(u<=r||u>=o)continue;let l=e.getX(c),v=e.getZ(c);Math.hypot(l-n,v-s)<4&&a[Math.floor((u-r)/js)]?.push(l,v)}let i=[],d=n,x=s,h=1;return a.forEach((c,u)=>{for(let l=0;l<4;l++){let v=[];for(let w=0;w<c.length;w+=2)Math.hypot(c[w]-d,c[w+1]-x)<h*1.45+.08&&v.push(c[w],c[w+1]);if(v.length<16)return;let S=w=>{let f=v.filter((g,m)=>m%2===w).sort((g,m)=>g-m);return(f[Math.floor(f.length*.03)]+f[Math.floor(f.length*.97)])/2};d=S(0),x=S(1);let y=[];for(let w=0;w<v.length;w+=2)y.push(Math.hypot(v[w]-d,v[w+1]-x));h=y.sort((w,f)=>w-f)[y.length>>1]}i.push([d,r+(u+.5)*js,x,h])}),i}function Ou(e,t,o){let n=fx(e,t,o);if(n.length<4)return null;let[r,s]=[n[0],n[n.length-1]];n.unshift([r[0],r[1]-1,r[2],r[3]*1.15]),n.push([s[0],s[1]+js,s[2],s[3]*.8]);let a=[],i=[];return n.forEach(([d,x,h,c],u)=>{for(let l=0;l<Bn;l++){let v=l/Bn*Math.PI*2;if(a.push(d+c*Math.cos(v),x,h+c*Math.sin(v)),!u)continue;let S=(u-1)*Bn+l,y=(u-1)*Bn+(l+1)%Bn;i.push(S,S+Bn,y,y,S+Bn,y+Bn)}}),ux("Trunk shade",a,i)}function Pu(e){let t=new qe,{geometry:o}=e;t.setAttribute("position",o.attributes.position),t.setIndex(e.userData.lod.sun||e.userData.lod.far),t.boundingSphere=o.boundingSphere;let n=Cu("Laundry shade",t);return n.userData.shadowDynamic=n.userData.dynamic=!0,n}function ux(e,t,o){let n=new qe;n.setAttribute("position",new dt(t,3)),n.setIndex(o);let r=Cu(e,n);return r.userData.shadowStatic=!0,r}function Cu(e,t){let o=new Re(t,new Ot({colorWrite:!1,depthWrite:!1,side:ct}));return o.name=e,o.castShadow=!0,o.layers.set(t1),o}function Fu(e){return e.max.z-e.min.z>3?-1:e.max.z-e.min.z>e.max.x-e.min.x?3:e.max.y+e.min.y>4.9?1:e.min.z<-3.52?2:0}var Iu=`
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
`;var qu=`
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
`;var ln=`
float hwHash(vec2 p){ p=fract(p*vec2(123.34,456.21)); p+=dot(p,p+45.32); return fract(p.x*p.y); }
float hwNoise(vec2 p){ vec2 i=floor(p), f=fract(p); f=f*f*(3.-2.*f);
  return mix(mix(hwHash(i),hwHash(i+vec2(1.,0.)),f.x),mix(hwHash(i+vec2(0.,1.)),hwHash(i+vec2(1.)),f.x),f.y); }
float hwFbm(vec2 p){ return .55*hwNoise(p)+.30*hwNoise(p*2.07+vec2(7.1,3.3))+.15*hwNoise(p*4.13+vec2(1.7,9.2)); }
`,ar=16,qt={rect:{value:Array.from({length:ar},()=>new ot(0,0,-1,-1))},no:{value:new Float32Array(ar)},span:{value:Array.from({length:4},()=>new Ee(0,0))},kind:{value:new Float32Array(ar)},n:0},Ma=[];function Gu(e,t=!1,o=-3.52,n=1.47){if(qt.n>=ar)return;let r=e.max.x-e.min.x,s=e.max.z-e.min.z,a={rect:null,wall:0,kind:t?1:0,no:qt.n++};s<r?(a.rect=[e.min.x,e.min.y,e.max.x,e.max.y],a.wall=e.min.z>o?0:1):(a.rect=[-e.max.z,e.min.y,-e.min.z,e.max.y],a.wall=e.min.x<n?2:3),Ma.push(a),Ma.sort((i,d)=>i.wall-d.wall||i.no-d.no),Ma.forEach((i,d)=>{qt.rect.value[d].fromArray(i.rect),qt.kind.value[d]=i.kind,qt.no.value[d]=i.no}),qt.span.value.forEach((i,d)=>i.set(Ma.filter(x=>x.wall<d).length,Ma.filter(x=>x.wall<=d).length))}var Uu=`uniform vec4 uHwOpen[${ar}]; uniform vec2 uHwOpenSpan[4]; uniform float uHwOpenNo[${ar}], uHwOpenKind[${ar}];
`,Vu=`{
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
}`,$u=`{

  float tile=1.-smoothstep(.25,.80,length(fwidth(vec2((u+5.246)/.2685,vRoofLocal.y/.377))));
  #ifdef USE_MAP
  vec3 baseTile=sampledDiffuseColor.rgb*diffuse;
  washed_=mix(vec3(1.),softPic(map,vMapUv,5.).rgb*diffuse/max(baseTile,vec3(.018)),1.-.25*tile); outgoingLight*=washed_;
  #endif
}`,ju=`{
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
}`,Ku=`{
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
}`;var ka={sun:{value:null},live:{value:0}},mx="vec3(.765,0.,.644)",Pr=ba.front,Xu=.744,ht=e=>{let t=String(+e.toFixed(4)),o=/\./.test(t)?t:t+".";return e<0?`(${o})`:o},Yu={day:[-.86,-1.42],low:[1.15,-.52]},To={rafter:-6.91+(Lo[0].x[0]+Lo[0].x[1])/2,bay:.558,half:.043,under:4.218,out:.25,tiles:4.4,lip:.255},Ol=`

float thrown(vec2 p, vec4 r, float a, float b, vec2 lean){
  if(a>=b) return -1.;
  vec2 u=(p-r.xy)/lean, v=(p-r.zw)/lean, lo=min(u,v), hi=max(u,v); return (min(min(hi.x,hi.y),b)-max(max(lo.x,lo.y),a))*min(abs(lean.x),abs(lean.y)); }

float leafShade(vec2 p, float size, vec2 heart, vec2 r){ vec2 q=p/size, c=floor(q); float in_=-1.;
  for(int j=-1;j<=1;j++) for(int i=-1;i<=1;i++){ vec2 o=c+vec2(float(i),float(j)); float a=hwHash(o+3.7), b=hwHash(o+19.1); vec2 e=((o+.5)*size-heart)/r; if(b>1.45*(1.-dot(e,e))) continue;
    vec2 d=q-o-.5-.7*(vec2(hwHash(o+41.),hwHash(o+67.))-.5); float w=a*6.283, s=sin(w), k=cos(w); d=vec2(d.x*k+d.y*s,d.y*k-d.x*s)/mix(.75,1.15,b); float half_=.34*(1.-d.x*d.x/.52)*(1.+.35*d.x); in_=max(in_,min(half_-abs(d.y),.72-abs(d.x))); }
  return in_*size; }

float lampShade(vec2 p, vec2 lean, float soft){
  vec2 top=vec2(${ht(Pr.x)},${ht(Pr.y+.457)}), tip=top+lean*${ht(Pr.z-Xu)}, q=p-vec2(${ht(Pr.x)},${ht(Pr.y)})-lean*${ht(Pr.z-Xu)}; if(max(abs(q.x-.10*sign(top.x-tip.x)),abs(q.y-.37))>.47) return 0.;
  float x=abs(q.x), y=q.y, w=y<.0?mix(.028,.087,smoothstep(-.052,-.004,y)):y<.237?.074+.123*y:y<.317?mix(.134,.043,pow((y-.237)/.080,.62)):y<.340?.030:mix(.054,.007,clamp((y-.340)/.034,0.,1.));
  float in_=min(w-x,min(y+.052,.376-y)), bars=min(min(w-.012-x,abs(x-.5*w)-.0045),min(min(y-.006,.226-y),abs(y-.165)-.0045));
  float s=smoothstep(-soft,soft,in_)*(1.-.2*smoothstep(-soft,soft,bars)*step(.0,y)*step(y,.237));
  vec2 d=tip-top; float rod=min(length(p-top-d*clamp(dot(p-top,d)/dot(d,d),0.,1.))-.0085,max(abs(p.x-tip.x)-.0050,max(p.y-tip.y,tip.y-.090-p.y))); return max(s,smoothstep(soft,-soft,rod)); }

float castShade(vec2 p, float z, float px, float low){
  vec2 lean=mix(vec2(${Yu.day.map(ht)}),vec2(${Yu.low.map(ht)}),low); float down=-lean.y;

  p+=.009*(vec2(hwNoise(p*vec2(2.1,3.3)+3.),hwNoise(p*vec2(3.7,1.9)+17.))-.5)+.004*(vec2(hwNoise(p*vec2(13.,11.)+5.),hwNoise(p*vec2(9.,17.)+31.))-.5);
  p+=lean*z; float past=z+.004+.026*smoothstep(.0,.02,z);
  float in_=past>${ht(To.lip)}?-1.:p.y-(${ht(To.tiles)}-${ht(To.lip)}*down)+.020*abs(sin((p.x-lean.x*${ht(To.lip)})*14.6));
  float t=(${ht(To.under)}-p.y)/down; if(t>past&&t<${ht(To.out)}+.02){ float x=(p.x-lean.x*t-${ht(To.rafter)})/${ht(To.bay)}; in_=max(in_,min(${ht(To.half)}-abs(fract(x+.5)-.5)*${ht(To.bay)},(${ht(To.out)}-t)*down)); }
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
`;function Cr(e,t=.744,o="1.",n="vCastAt"){let r=e.onBeforeCompile,s=e.customProgramCacheKey.bind(e);return e.onBeforeCompile=(a,i)=>{r.call(e,a,i),Object.assign(a.uniforms,{uCastSun:ka.sun,uCastLive:ka.live,uCastLow:Tn,uCastNone:Lt,...a.uniforms.uHwOpen?{}:{uHwOpen:qt.rect,uHwOpenSpan:qt.span,uHwOpenKind:qt.kind}}),a.vertexShader=`varying vec3 vCastAt;
`+a.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vCastAt=position;`),a.fragmentShader=`varying vec3 vCastAt; uniform vec3 uCastSun; uniform float uCastLive, uCastLow, uCastNone; uniform vec4 uHwOpen[16]; uniform vec2 uHwOpenSpan[4]; uniform float uHwOpenKind[16];
`+(/float hwNoise/.test(a.fragmentShader)?"":ln)+Ol+a.fragmentShader.replace("#include <opaque_fragment>",`
      { vec3 way_=normalize(cross(dFdx(vCastAt),dFdy(vCastAt))); if(vCastAt.z>${ht(t)}-.30&&abs(way_.z)>.35){ float px_=max(length(dFdx(vCastAt)),length(dFdy(vCastAt))), sun_=smoothstep(.10,.62,dot(${mx},normalize(mix(vec3(.840,.242,.485),uCastSun,uCastLive))))*(1.-uCastNone)*${o};
        if(sun_>.02) outgoingLight*=castTone(castShade(${n}.xy,${n}.z-${ht(t)},px_,uCastLow)*sun_,${n}.y); } }
      #include <opaque_fragment>`)},e.customProgramCacheKey=()=>s()+"-cast",e}var Dt=`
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
`;var Nn={tile:{value:null},on:{value:0},dusk:Lt,hour:Lr,day:Es},dx=`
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
`;async function Qu(e,t){let o=wa(e,dx,t,"bark");await e.compileAsync(o.scene,o.camera),Nn.tile.value=o.paint(!0,t<1024?2:8).texture,Nn.on.value=1}var Fr={behind:[.3,.42],wide:[.66,.36],from:[1.25,1.75],to:[2.2,2.7]},Ir=e=>e.toFixed(2),Ju=`
float trunkShade(vec3 p, vec3 sun) {
  float level = max(length(sun.xz), .05); vec2 s = sun.xz / level, b = p.xz - vec2(29.507, -3.097);
  float behind = -dot(b, s), meets = p.y + behind * sun.y / level, wide = mix(${Ir(Fr.wide[0])}, ${Ir(Fr.wide[1])}, smoothstep(${Ir(Fr.from[0])}, ${Ir(Fr.from[1])}, meets));
  return smoothstep(${Fr.behind.map(Ir)}, behind) * (1. - smoothstep(wide - .08, wide, abs(dot(b, vec2(-s.y, s.x))))) * (1. - smoothstep(${Fr.to.map(Ir)}, meets)) * smoothstep(.96, .985, dot(s, vec2(.866, .500)));
}
`,em=`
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
`,Pl={side:[-.921,.391],dusk:{dark:[.125,.078,.076],middle:[.36,.212,.186],lit:[.8,.4,.37],grass:[.085,.12,.06],edge:[.392,.162,.195],quiet:[.275,.117,.162]},night:{dark:[.072,.052,.06],middle:[.16,.118,.118],lit:[.66,.5,.57],grass:[.04,.075,.04],edge:[.205,.314,.418],quiet:[.125,.2,.28]}},Zu={far:[.4,.34,.42],near:[.66,.5,.57]},$o=e=>e.toFixed(3),cn=e=>`vec3(${e.map(t=>t.toFixed(3))})`,qr=e=>`mix(${cn(Pl.dusk[e])}, ${cn(Pl.night[e])}, night)`,Gr={toward:2.92,half:.8,near:3.22},tm=`
uniform float uBarkHour; vec3 barkEdge = vec3(0.); float barkShine = 0.;
vec4 moonHash(vec2 p) { return fract(sin(vec4(dot(p, vec2(127.1, 311.7)), dot(p, vec2(269.5, 183.3)), dot(p, vec2(419.2, 371.9)), dot(p, vec2(77.3, 157.1)))) * 43758.5453); }
float moonSway(vec2 p, vec2 n, float seed) { vec2 i = floor(p), f = fract(p); f = f * f * f * (f * (f * 6. - 15.) + 10.); return mix(mix(moonHash(mod(i, n) + seed).x, moonHash(mod(i + vec2(1., 0.), n) + seed).x, f.x), mix(moonHash(mod(i + vec2(0., 1.), n) + seed).x, moonHash(mod(i + 1., n) + seed).x, f.x), f.y) - .5; }
vec2 moonStrokes(float r, float one) {
  vec2 w = barkAt + vec2(.115, 0.) * moonSway(barkAt * vec2(2., 3.), vec2(2., 3.), 301.) + vec2(.052, .012) * moonSway(barkAt * vec2(5., 8.), vec2(5., 8.), 307.), n = vec2(7., 3.), q = w * n, c = floor(vec2(q.x - .5, q.y)), got = vec2(0.);
  for (int j = -1; j <= 1; j++) for (int i = 0; i <= 1; i++) {
    vec2 o = c + vec2(float(i), float(j)); vec4 h = moonHash(mod(o, n) + 341.); vec2 at_ = o + .5 + (h.xy - .5) * vec2(.72, .95), to = q - at_;
    float there = mod(3.14159 * (at_.x / 7. - .0245 * at_.y), 6.28318); if (abs(there - ${$o(Gr.toward)}) > ${$o(Gr.half)} || abs(to.y) > .643 || abs(to.x) > .30) continue;
    vec4 k = moonHash(mod(o, vec2(14., 97.)) + 577.); if (k.z > .92) continue;
    float a = to.y * .7 / mix(.20, .45, k.x), across = abs(to.x * .4488 * r + .012 * sin(to.y * 4. + 6. * k.y)), wide = mix(.006, .015, k.w) * max(0., 1. - a * a), on_ = clamp((wide - across) / one + .5, 0., 1.) * min(1., 2. * wide / one);
    if (on_ > got.x) got = vec2(on_, smoothstep(${$o(Gr.near)}, ${$o(Gr.near+.06)}, there)); }
  return got;
}
vec4 barkEve(vec3 p, vec3 px, vec3 py, vec3 n, vec3 look, vec3 key, vec3 q, vec4 stroke, float own) {
  float night = smoothstep(.31, .42, uBarkHour) * (1. - smoothstep(.66, .74, uBarkHour)), one = length(abs(px) + abs(py)), w = clamp(9. * one, .012, .20);
  vec2 R, k = normalize(key.xz), side = vec2(${Pl.side.map($o)}); float r, out_; vec4 s = barkTile(p, px, py, n, own, R, r, out_); s = mix(vec4(.5, .5, 0., 0.), s, uBarkOn);
  vec2 round_ = own > .5 ? normalize(n.xz + 1e-4) : normalize(mix(R, n.xz, .42)); vec3 t = q + vec3(.10, 0., .06) * q.y;
  float long_ = mossNoise(t * vec3(8.5, .62, 8.5) + 5.), pull = mossNoise(t * vec3(11., .50, 11.) + 23.), torn = .20 * (s.r - .5) + .16 * (s.g - .5);
  float lie = dot(round_, side) + .60 * (long_ - .5) + .36 * (s.r - .5) + .18 * (s.g - .5), dark = 1. - smoothstep(.46 - w, .46 + w, lie);

  float sunk = (1. - own) * max(1. - smoothstep(1.28, 1.78, p.y + .22 * (long_ - .5)), .9 * smoothstep(.80, 1.45, r));
  float laid_ = night < 1. ? mossNoise(t * vec3(25., 1.0, 25.) + 53.) + .22 * (s.g - .5) + .34 * (s.r - .5) : 0., need = mix(.84, .53, smoothstep(.42, 1.06, lie)) + .06 - .10 * smoothstep(1.9, 2.8, p.y) + .30 * sunk, lit = (1. - night) * (1. - dark) * smoothstep(need - .5 * w, need + .5 * w, laid_) * (1. - smoothstep(.1, .4, s.b));
  vec3 c = mix(${qr("middle")} * mix(.72, 1.22, smoothstep(.44 - w, .44 + w, s.r)), ${qr("dark")}, dark);

  float up = smoothstep(.60 - w, .60 + w, pull + torn), down = 1. - smoothstep(.40 - w, .40 + w, pull + torn);
  c *= 1. + (.22 + .24 * dark) * up - .30 * down + (.16 + .50 * dark) * (s.r - .5) + .26 * (s.g - .5); c = mix(c, ${qr("lit")} * (1. + .22 * (s.g - .5)), lit);
  if (night > 0. && own < .5 && out_ < 1. && dot(R, vec2(${$o(Math.cos(Gr.toward))}, ${$o(Math.sin(Gr.toward))})) > .42) { vec2 m = moonStrokes(r, one); c = mix(c, mix(${cn(Zu.far)}, ${cn(Zu.near)}, m.y) * (1. + .16 * (s.g - .5)), m.x * night * (1. - out_) * (1. - .75 * smoothstep(.3, .7, s.b)) * uBarkOn); }

  float some = smoothstep(.44, .56, mossNoise(q * vec3(3.3, .75, 3.3) + 41.)), ends = 1. - smoothstep(.36, .44, pull);
  c *= 1. - .70 * s.b * max(ends, mix(.42, some, dark));

  float ro = max(smoothstep(.46, .95, r) * (1. - smoothstep(1.5, 2.5, p.y)), own), turn_ = .21 * (1. - night), over = abs(mix(dot(vec3(R.x, 0., R.y), look), dot(n, look), ro)), skin_ = abs(dot(n, look)); vec2 across = normalize(vec2(-look.z, look.x) + 1e-4), at_ = vec2(k.x - turn_ * k.y, k.y + turn_ * k.x); float hand = dot(across, at_), way = smoothstep(.04, .20, abs(hand)) * mix(smoothstep(.50, .74, dot(R, across) * sign(hand)), smoothstep(-.1, .2, dot(n.xz, at_)), ro);
  float in_ = max(max(mix(.30, .11, ro) * (1. - sqrt(max(0., 1. - over * over))), mix(.20, .40, ro) * over * one / max(fwidth(over), 1e-5)), .11 * (1. - sqrt(max(0., 1. - skin_ * skin_))) + .5 * step(.55, skin_)), dab = mossNoise(vec3(q.x * 1.5, q.y * 2.6, q.z * 1.5) + 77.) + .10 * (s.g - .5) + .08 * (s.r - .5);
  float wide = mix(.042, .030, ro) * smoothstep(.28, .74, dab) * (.7 + .6 * s.g) * way, e = smoothstep(.002, .008, wide) * (1. - smoothstep(wide - .7 * one - .002, wide + .7 * one + .002, in_)) * (1. - .45 * smoothstep(.15, .45, s.b));
  c = mix(c, ${qr("grass")} * (.75 + .5 * s.g), sunk * mix(.50, .72, night)); e *= .66 * (1. - night);
  barkEdge = mix(${qr("quiet")}, ${qr("edge")}, smoothstep(1.70, 2.05, p.y));
  return vec4(c, e);
}
`,Hn={from:[.055,.114],to:[.88,.93],side:[-.866,.5],dark:[.17,.098,.14],middle:[.265,.125,.078],gold:[.415,.285,.165],green:[.15,.165,.03]},om=`
float barkLowSun() { return smoothstep(${Hn.from.map($o)}, uBarkHour) * (1. - smoothstep(${Hn.to.map($o)}, uBarkHour)); }
vec3 barkLow(vec3 p, vec3 px, vec3 py, vec3 n, vec3 q, float seen, float own) {
  vec2 R; float r, out_, a_, one = length(abs(px) + abs(py)), w = clamp(9. * one, .012, .20); vec4 s = mix(vec4(.5, .5, 0., 0.), barkTile(p, px, py, n, own, R, r, out_), uBarkOn);
  vec2 round_ = own > .5 ? normalize(n.xz + 1e-4) : normalize(mix(R, n.xz, .42)); vec3 t = q + vec3(.10, 0., .06) * q.y;
  float long_ = mossNoise(t * vec3(8.5, .62, 8.5) + 5.), pull = mossNoise(t * vec3(11., .50, 11.) + 23.), torn = .20 * (s.r - .5) + .16 * (s.g - .5);
  float lie = dot(round_, vec2(${Hn.side.map($o)})) + .80 * (long_ - .5) + .36 * (s.r - .5) + .18 * (s.g - .5), shut = 1. - smoothstep(-.05, .05, seen - .5 + .34 * (long_ - .5) + .30 * (s.r - .5) + .12 * (s.g - .5)), dark = max(shut, 1. - smoothstep(.42 - w, .42 + w, lie)), lit = smoothstep(.80 - w, .80 + w, lie);
  vec3 c = mix(mix(${cn(Hn.middle)}, ${cn(Hn.gold)}, lit), ${cn(Hn.dark)}, dark);
  float up = smoothstep(.60 - w, .60 + w, pull + torn), down = 1. - smoothstep(.40 - w, .40 + w, pull + torn);
  c *= 1. + (.26 + .22 * dark) * up - (.28 + .10 * dark) * down + (.44 + .36 * dark) * (s.r - .5) + (.24 + .12 * dark) * (s.g - .5);
  float ridge = abs(mossNoise(t * vec3(13., .55, 13.) + 61.) + .10 * (s.g - .5) - .5), wide = .034 * smoothstep(.28, .62, 1. - long_ + .5 * (s.r - .5)), v = clamp(5. * one, .006, .10);
  c *= 1. - .52 * (1. - smoothstep(wide - v, wide + v, ridge)) * smoothstep(.0, .02, wide);
  float some = smoothstep(.50, .60, mossNoise(q * vec3(4., 1.1, 4.) + 41.)), knot = s.b * max(some, .75 * dark), lip = 0.; vec2 b_;
  if (some * s.a > .04 && s.b < .9 && dark < .9) lip = uBarkOn * some * max(0., barkTile(p + vec3(0., .020, 0.), px, py, n, own, b_, a_, a_).b - s.b);
  c *= 1. - .68 * knot; c = mix(c, c * 1.5 + ${cn(Hn.gold.map(e=>e*.12))}, lip * (1. - .5 * dark));
  return mix(c, ${cn(Hn.green)} * (.45 + .75 * lit + .3 * (s.r - .5)), .55 * (1. - own) * (1. - smoothstep(1.30, 1.64, p.y + .16 * (s.r - .5))));
}
`;var za={tile:{value:null},on:{value:0}},px=`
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
`,hx=`
vec4 at(ivec2 p) { ivec2 n = textureSize(uFrom, 0); return texelFetch(uFrom, (p + n) % n, 0); }
float up(ivec2 p) { vec4 a = at(p); return (a.r + a.g / 255.) * 5.; }
vec4 paint(vec2 uv) {
  ivec2 p = ivec2(gl_FragCoord.xy), i = ivec2(2, 0); float m = 4. * 3. / float(textureSize(uFrom, 0).x); vec4 a = at(p);
  return vec4(clamp(.5 + .5 * .008 * vec2(up(p + i) - up(p - i), up(p + i.yx) - up(p - i.yx)) / m, 0., 1.), a.b, a.a);
}
`;async function nm(e,t){let o=wa(e,px,t,"coat-height");await e.compileAsync(o.scene,o.camera);let n=o.paint(!1),r=wa(e,hx,t,"trowel",n.texture);await e.compileAsync(r.scene,r.camera),za.tile.value=r.paint().texture,n.dispose(),za.on.value=1}function rm(e,t,o=0){let n=new Int32Array(t*t),r=n.length,s=0,a=0,i=0;for(;i<r;){for(;a<24;)s|=(e[o++]|0)<<24-a,a+=8;let d=s>>>28,x=i+16<r?i+16:r;for(s<<=4,a-=4;i<x;i++){let h=0,c;for(;a<24;)s|=(e[o++]|0)<<24-a,a+=8;for(;(c=Math.clz32(~s))>=a;)for(h+=a,s=a=0;a<24;)s|=(e[o++]|0)<<24-a,a+=8;for(h+=c,s=s<<c<<1,a-=c+1;a<24;)s|=(e[o++]|0)<<24-a,a+=8;let u=d?h<<d|s>>>32-d:h;s<<=d,a-=d;let l=i%t;n[i]=(u&1?-(u+1>>1):u>>1)+(i<t?l?n[i-1]:0:l?n[i-1]+n[i-t]-n[i-t-1]:n[i-t])}}return n}function am(e){let t=new DataView(e).getUint32(0,!0),o=JSON.parse(new TextDecoder().decode(new Uint8Array(e,4,t)).trimEnd()),n=new Uint8Array(e,4+t),r=rm(n,o.island.N),s=rm(n,o.ground.N,o.island.bytes),a=({N:i,x0:d,z0:x,cw:h,ch:c},u)=>{let l=new Float32Array(r.length);for(let v=0;v<l.length;v++)l[v]=(r[v]+(u?u[v]:0))/o.scale;return{N:i,x0:d,z0:x,cw:h,ch:c,h:l}};return{island:a(o.island),ground:a(o.ground,s),profile:o.profile}}function sm(e){let t=e?.polygon;if(!Array.isArray(t)||t.length<3||t.length>32||!t.every(o=>Array.isArray(o)&&o.length===2&&o.every(Number.isFinite))||!Array.isArray(e.center)||e.center.length!==2||!e.center.every(Number.isFinite))throw new Error("Invalid boat waterline");if(!vx(e.center,t)||t.some(o=>Math.hypot(o[0]-e.center[0],o[1]-e.center[1])>2))throw new Error("Boat waterline exceeds shader bounds or has invalid winding");return e}function vx(e,t){return t.every((o,n)=>{let r=t[(n+1)%t.length];return(r[0]-o[0])*(e[1]-o[1])-(r[1]-o[1])*(e[0]-o[0])>=-1e-7})}var im=`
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
`;var cm=e=>e.extensions.has("WEBGL_compressed_texture_etc")&&!e.extensions.has("EXT_texture_compression_bptc");function lm(e){let t=new Uint8Array(e),o=new DataView(e),n=T=>o.getUint32(T,!0),r=n(48),s=n(64);if(n(12)||n(44)!==1||t[r+12]!==163||o.getUint16(r+10,!0)!==40||n(32)>1||n(36)!==1)throw new Error("not an opaque ETC1S picture");let a=n(20),i=n(24),d=n(40),x=0,h=0,c=0,u=0,l=(T,W)=>{x=T,h=T+W,c=u=0},v=T=>{for(;u<T;)c|=(x<h?t[x++]:0)<<u,u+=8;let W=c&(1<<T)-1;return c>>>=T,u-=T,W},S=T=>{for(;u<16;)c|=(x<h?t[x++]:0)<<u,u+=8;let W=T.of[c&T.mask],B=W>>>16;return c>>>=B,u-=B,W&65535},y=T=>{let W=0,B=0,N;do N=v(T+1),W|=(N&(1<<T)-1)<<B,B+=T;while(N>>T);return W},w=T=>{let W=Math.max(1,...T),B=new Uint32Array(1<<W),N=new Uint32Array(18),I=new Uint32Array(18);for(let O of T)O&&N[O]++;for(let O=1;O<17;O++)I[O+1]=I[O]+N[O]<<1;return T.forEach((O,C)=>{if(!O)return;let U=I[O]++,$=0;for(let V=0;V<O;V++)$=$<<1|U&1,U>>=1;for(;$<B.length;$+=1<<O)B[$]=O<<16|C}),{of:B,mask:B.length-1}},f=()=>{let T=v(14);if(!T)return null;let W=new Array(21).fill(0),B=[17,18,19,20,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15,16],N=v(5);for(let C=0;C<N;C++)W[B[C]]=v(3);let I=w(W),O=new Array(T).fill(0);for(let C=0;C<T;){let U=S(I);if(U<17)O[C++]=U;else if(U===17)C+=v(3)+3;else if(U===18)C+=v(7)+11;else{let $=U===19?v(2)+3:v(7)+7,V=O[C-1];for(;$-- >0;)O[C++]=V}}return w(O)},g=o.getUint16(s,!0),m=o.getUint16(s+2,!0),b=[n(s+4),n(s+8),n(s+12)],_=s+20+20*d,E=new Uint32Array(g),M=new Uint32Array(m);l(_,b[0]);{let T=[f(),f(),f()],W=f(),B=v(1),N=[16,16,16],I=0;for(let O=0;O<g;O++){I=I+S(W)&7;for(let C=0;C<(B?1:3);C++)N[C]=N[C]+S(T[N[C]<=9?0:N[C]<=21?1:2])&31;B&&(N[1]=N[2]=N[0]),E[O]=(N[0]<<3|N[1]<<11|N[2]<<19|(I<<5|I<<2|3)<<24)>>>0}}l(_+b[0],b[1]);{if(v(2))throw new Error("a shared palette");let T=v(1),W=T?null:f(),B=[0,0,0,0],N=[3,2,0,1];for(let I=0;I<m;I++){let O=0;for(let C=0;C<4;C++){let U=B[C]=T||!I?v(8):S(W)^B[C];for(let $=0;$<4;$++){let V=N[U>>2*$&3],H=4*$+C,D=H&7,F=H>>3;O|=(V&1)<<8*(3-F)+D|V>>1<<8*(1-F)+D}}M[I]=O>>>0}}l(_+b[0]+b[1],b[2]);let z=f(),k=f(),p=f(),L=f(),R=v(13),A=[];for(let T=0;T<d;T++){let W=Math.max(1,a>>T),B=Math.max(1,i>>T),N=W+3>>2,I=B+3>>2,O=new Uint32Array(2*N*I),C=new Uint32Array(R),U=s+20+20*T,$=R>>1,V=0,H=0,D=0,F=0,Z=0,ne=new Uint16Array(N),ae=new Uint8Array(N+1);l(n(80+24*T)+n(U+4),n(U+8));for(let oe=0,X=0;oe<I;oe++){let ee=0;for(let fe=0;fe<N;fe++){fe&1||(oe&1?H=ae[fe]:(F?(F--,H=D):(H=S(z),H===256?(F=y(4)+2,H=D):D=H),ae[fe]=H>>4));let Q=H&3,te=ne[fe];H>>=2,Q===1?Z=te:Q===2?Z=ee:Q===3&&(Z+=S(k),Z>=g&&(Z-=g)),ee=te,ne[fe]=Z;let J;if(V)V--,J=m;else if(J=S(p),J===m+R){let Y=S(L);V=(Y===63?y(7):Y)+2,J=m}if(J>=m){let Y=J-m;J=C[Y],Y&&(C[Y]=C[Y>>1],C[Y>>1]=J)}else C[$++]=J,$===R&&($=R>>1);O[X++]=E[Z],O[X++]=M[J]}}A.push({data:new Uint8Array(O.buffer),width:W,height:B})}return{width:a,height:i,levels:A,srgb:t[r+13]===1&&t[r+14]===2}}var Ks=class{#e=null;#t="";#o=[];#n=typeof Worker>"u";#r(t){return this.#n?new Promise(o=>o(lm(t))):(this.#e||(this.#t=URL.createObjectURL(new Blob([`const etcOf=${lm.toString()};onmessage=({data})=>{try{const p=etcOf(data);postMessage(p,p.levels.map((l)=>l.data.buffer))}catch(e){postMessage({wrong:e.message})}}`],{type:"text/javascript"})),this.#e=new Worker(this.#t),this.#e.onmessage=({data:o})=>{let[n,r]=this.#o.shift();o.wrong?r(new Error(o.wrong)):n(o)},this.#e.onerror=o=>{for(let[,n]of this.#o.splice(0))n(new Error(o.message||"the pictures' worker stopped"))}),new Promise((o,n)=>{this.#o.push([o,n]),this.#e.postMessage(t,[t])}))}async _createTexture(t){let{width:o,height:n,levels:r,srgb:s}=await this.#r(t),a=new Df(r,o,n,yf,Go);return a.minFilter=r.length>1?Mr:Qt,a.magFilter=Qt,a.generateMipmaps=!1,a.needsUpdate=!0,a.colorSpace=s?So:wf,a}load(t,o,n,r){fetch(t).then(s=>{if(!s.ok)throw new Error(t+" "+s.status);return s.arrayBuffer()}).then(s=>this._createTexture(s)).then(s=>o?.(s)).catch(s=>r?.(s))}dispose(){this.#e?.terminate(),this.#t&&URL.revokeObjectURL(this.#t),this.#e=null,this.#t="";for(let[,t]of this.#o.splice(0))t(new Error("let go"))}};var{sin:uo,cos:un,PI:fn,min:po,max:mo,hypot:fm,abs:Fl,sqrt:xx}=Math,Xs=2*fn,Cl=(e,t,o)=>e+(t-e)*o,gx=.4,yx=.02,wx=1.15,bx=new ze;var mn=7,um=[.9,1.02,1.08,1.04,.92,.66],Il=.088,mm={full:[0,3,1,4,0,2,5,mn,mn],light:[0,3,1,4,2,mn,mn]},Sx=[[0,.045],[.25,.25],[.5,.435],[.75,.58],[.91,.64],[.985,.61],[.99,.52],[.955,.4],[.915,.27],[.87,.135],[.815,.02],[.755,-.045],[.5,-.05],[.25,-.035],[0,-.03]],_x=[[0,.02],[.25,.065],[.5,.065],[.67,.02],[.755,-.09],[.768,-.23],[.725,-.375],[.635,-.5],[.505,-.59],[.355,-.62],[.215,-.575],[.105,-.45],[.045,-.29],[0,-.11]],Ex=(e,t)=>{let o=e.length-1,n=po(o-1e-6,mo(0,t*o)),r=Math.floor(n),s=n-r,a=i=>e[mo(0,po(o,i))];return[0,1].map(i=>{let d=a(r-1)[i],x=a(r)[i],h=a(r+1)[i],c=a(r+2)[i];return .5*(2*x+(h-d)*s+(2*d-5*x+4*h-c)*s*s+(3*x-d-3*h+c)*s*s*s)})};function Mx(e,t,o){let n=Ex(t?_x:Sx,o),r=(i,d)=>mo(0,1-Fl(o-i)/d),s=mo(0,po(1,(n[0]-.35)/.3)),a=1;return e===1&&(a+=t?.13*r(.5,.09):.1*r(.34,.07)-.05*r(.46,.12)),e>=2&&e<=4&&(a+=s*(t?-.024*un(o*Xs*12)+(e===2?0:.1*r(.5,.06)):-.018*un(o*Xs*12)+.055*r(.41,.05)-.045*r(.56,.1))),e===5&&(a-=t?.05:.03*r(.4,.2)),[n[0]*a,n[1]*a]}var Ys={fly:[.0022,.003],dragon:[.0034,.0078]},ql=4;function kx(e){let t={pos:[],nor:[],part:[],ink:[],index:[]},o={pos:[],nor:[],part:[],ink:[],index:[],ghost:[]},n=(a,i,d,x,h)=>(a.pos.push(...i),a.nor.push(...d),a.part.push(...x),a.ink.push(...h),a.pos.length/3-1);e.forEach((a,i)=>{let d=(c,u,l=0)=>c.forEach(([v,S,y,w,f],g)=>{let m=c[mo(0,g-1)],b=c[po(c.length-1,g+1)],_=-(b[1]-m[1])/(Fl(b[0]-m[0])+1e-6);for(let E=0;E<u;E++){let M=E/u*Xs,z=fm(1,_),k=n(t,[S*un(M),w+y*uo(M),v],[un(M)/z,uo(M)/z,_/z],[i,0,l,a],l?[f,uo(M),un(M)]:f);if(g){let p=k-u,L=k-E+(E+1)%u;t.index.push(p,L-u,k,L-u,L,k)}}}),x=([c,u,l],[v,S,y],w,f,g,m=0)=>{let b=t.pos.length/3;for(let _=0;_<=f;_++)for(let E=0;E<w;E++){let M=fn*_/f,z=E/w*Xs,k=[uo(M)*un(z),un(M),uo(M)*uo(z)];if(n(t,[c+v*k[0],u+S*k[1],l+y*k[2]],[k[0]/v,k[1]/S,k[2]/y].map((p,L,R)=>p/fm(...R)),[i,0,m,a],g),_){let p=b+_*w+E,L=b+_*w+(E+1)%w;_>1&&t.index.push(p-w,L-w,p),_<f&&t.index.push(L-w,L,p)}}},h=(c,u,l)=>c.forEach((v,S)=>{let y=u*(1-.45*S/(c.length-1)),w=n(t,[v[0]-y,v[1],v[2]],[0,1,0],[i,0,0,a],l);n(t,[v[0]+y,v[1]+y,v[2]],[0,1,0],[i,0,0,a],l),S&&t.index.push(w-2,w-1,w,w-1,w+1,w)});if(a<6){let c=Il*um[a],u=[[.42,.4,.34],[.34,.32,.12],[.075,.05,.038],[.19,.07,.03],[.26,.13,.045],[.21,.24,.4]][a],l=u.map((f,g)=>f*.3+[.01,.008,.008][g]),v=u.map((f,g)=>f*.62+[.02,.014,.008][g]),S=um[a],y=f=>f.map(g=>g*S),w=[[-.0282,4e-4,4e-4,4e-4,l],[-.0274,.0022,.0021,5e-4,l],[-.025,.0029,.0028,6e-4,u],[-.0226,.0024,.0024,6e-4,l],[-.0206,.0036,.0037,8e-4,u],[-.0165,.0055,.0058,.001,u],[-.011,.0062,.0065,.001,u],[-.0055,.0055,.0056,6e-4,u],[-.0016,.0037,.0037,2e-4,l]];for(let f=0;f<6;f++){let g=.0012+f*.0052,m=[.0039,.0043,.0043,.0039,.0031,.0018][f],b=-42e-5*f*(1+.12*f);w.push([g,m*.9,m*.88,b,l],[g+.0024,m,m,b-1e-4,v])}w.push([.0318,3e-4,3e-4,-.0046,l]),d(w.map(([f,g,m,b,_])=>[f*S,g*S,m*S,b*S,_]),7);for(let f of[-1,1]){x(y([f*.0023,.0011,-.0262]),y([.0013,.0017,.0017]),6,4,[.03,.022,.018],1),h([[f*.001,.0024,-.0268],[f*.0052,.0062,-.035],[f*.0092,.0088,-.0425],[f*.0118,.0096,-.048]].map(y),62e-5*S,[.1,.075,.055]),x(y([f*.0122,.0097,-.0492]),y([.001,.001,.0024]),5,3,[.16,.1,.05]);for(let g of[-.017,-.011,-.006])h([[f*.003,-.003,g],[f*.0088,-.0052,g-.002],[f*.0108,-.0138,g]].map(y),6e-4*S,[.1,.075,.055])}for(let f=0;f<28;f++){let g=-.5+f*.618%1*(fn+1),m=-.0215+.0185*(f*.382%1),b=.0052+.001*uo((m+.0215)/.0185*fn),_=[un(g),uo(g),0],E=[_[0]*b*.92,.001+_[1]*b*.95,m],M=.0013+4e-4*(f%3),z=u.map(p=>p*(.75+.16*(f%5))),k=[[-_[1]*M,_[0]*M,0],[_[1]*M,-_[0]*M,0],[_[0]*.0016,_[1]*.0016,.0046]].map(p=>n(t,y(E.map((L,R)=>L+p[R])),_,[i,0,0,a],z));t.index.push(...k)}{let f=[[-1,-1],[1,-1],[-1,1],[1,1]].map(([g,m])=>(o.ghost.push(0),n(o,[g*.088*S-.006,-.005,m*.072*S+.012],[0,1,0],[i,0,0,a],[g,m,0])));o.index.push(f[0],f[2],f[1],f[1],f[2],f[3])}for(let f of[-1,1])for(let g of[1,0]){let _=(g?-.0052:-.0105)*S,[E,M]=Ys.fly,z=[i,f*(1+g)],k=(T,W,B)=>{let N=W/B,[I,O]=Mx(a,g,N).map(U=>U*T),C=.06*uo(po(1,I)*fn)*(1-.4*g)+(g?-.008:.01);return n(t,[f*(E+I*c),M+C*c,_-O*c],[-f*.18*un(po(1,I)*fn),1,0],[...z,T,a],[I,O,N])},p=n(t,[f*E,M,_],[0,1,0],[...z,0,a],[0,0,0]),L=Array.from({length:13},(T,W)=>k(.4,W,12)),R=Array.from({length:13},(T,W)=>k(.74,W,12)),A=Array.from({length:37},(T,W)=>k(1,W,36));for(let T=0;T<12;T++){t.index.push(p,L[T],L[T+1],L[T],R[T],L[T+1],L[T+1],R[T],R[T+1]);for(let W=0;W<3;W++)t.index.push(W<2?R[T]:R[T+1],A[T*3+W],A[T*3+W+1]);t.index.push(R[T],A[T*3+2],R[T+1])}}}else{let c=[.03,.04,.026],u=[.3,.42,.08];for(let g of[-1,1])x([g*.0034,.0012,-.0292],[.004,.0044,.0043],10,7,[.045,.2,.165],1);x([0,-.0016,-.0318],[.003,.003,.0026],7,5,u),x([0,.0036,-.0316],[.0013,.0011,.0012],5,3,u),d([[-.0252,.0016,.0016,0,0],[-.024,.0028,.003,0,.04],[-.0215,.005,.0058,-4e-4,.15],[-.017,.0064,.0078,2e-4,.35],[-.011,.0067,.0082,.001,.6],[-.0055,.0056,.0066,.0012,.82],[-.0018,.0036,.004,.001,.97],[-4e-4,.0028,.0028,8e-4,1]],12,3);let l=[.0034,.004,.0027,.0025,.0026,.0028,.0031,.0032,.0029,.0022],v=[.6,.9,1.2,1.2,1.2,1.15,1.05,.8,.7,.55],S=v.reduce((g,m)=>g+m,0),y=[],w=-8e-4,f=g=>{let m=g/.08;return 8e-4+.003*uo(m*fn*.8)-.0062*m*m};l.forEach((g,m)=>{let b=.08*v[m]/S,_=l[m+1]??.0016;for(let[E,M]of[[0,.84],[.12,1],[.9,1.02]]){let z=w+b*E,k=Cl(g,_,mo(0,E-.1)/.9)*M;y.push([z,k,k*.92,f(z),m+po(.999,E)])}w+=b}),y.push([w,9e-4,9e-4,f(w),9.999]),d(y,8,2);for(let g of[-1,1]){h([[g*8e-4,f(w)+2e-4,w-6e-4],[g*.0022,f(w)+4e-4,w+.004],[g*.0019,f(w),w+.0078]],.001,c);for(let[m,b]of[-.0225,-.0195,-.0165].entries())h([[g*.003,-.0048,b],[g*.0062,-.0092,b-.003],[g*.0026,-.012,b-.007+.001*m]],45e-5,c)}for(let g=0;g<ql;g++)for(let m of[-1,1])for(let b of[1,0])r(i,m,b,.066,a,g)}});function r(a,i,d,x,h,c){let[l,v]=Ys.dragon,S=d?-.0068:-.0142,y=f=>{let g=xx(mo(0,1-mo(0,(f-.8)/.2)**2)),m=(.0022+.0016*uo(f*fn)-6e-4*mo(0,1-Fl(f-.47)/.05))*g,b=(d?Cl(.006,.0165,po(1,f/.16)**.7)*(1-.34*mo(0,f-.22)/.78):Cl(.003,.0122,po(1,f/.34)**.8)*(1-.1*mo(0,f-.5)/.5))*g;return[m,-b]},w=-1;for(let f=0;f<=10;f++){let g=1-(1-f/10)**1.35,m=(d?.05:-.075)*x*g,[b,_]=y(g),E=[b,_*.45,_].map((M,z)=>{let k=n(o,[i*(l+g*x),v+.03*x*uo(g*fn)-(z===1?5e-4:0),S+m-M],[z===0?.1:0,1,z===0?-.25:.12],[a,i*(1+d),g,h],[g*x,M,z===0?0:(b-M)/(b-_)]);return o.ghost.push(c),k});w>=0&&o.index.push(w,w+1,E[0],w+1,E[1],E[0],w+1,w+2,E[1],w+2,E[2],E[1]),w=E[0]}}let s=a=>{let i=new qe;for(let[d,x,h]of[["position",3,a.pos],["normal",3,a.nor],["part",4,a.part],["ink",3,a.ink],...a.ghost?[["ghost",1,a.ghost]]:[]])i.setAttribute(d,new dt(h,x));return i.setIndex(a.index),i.boundingSphere=new _o(new j,1e4),i};return{solid:s(t),clear:s(o)}}var dm=e=>e.map(t=>t.toFixed(4)).join(", "),zx=e=>`attribute vec4 part; attribute vec3 ink; uniform vec4 flyAt[${e}], flyHow[${e}]; uniform vec3 flyGive[${e}]; uniform float flyClock, flyAll; varying vec4 vPart; varying vec3 vInk, vFace, vAt, vOwn; varying vec2 vShow;
#ifdef GHOSTS
attribute float ghost;
#endif
vec3 about(vec3 v, vec3 lean, float yaw) { float s = sin(lean.x), c = cos(lean.x); v = vec3(c * v.x - s * v.y, s * v.x + c * v.y, v.z); s = sin(lean.y); c = cos(lean.y); v = vec3(v.x, c * v.y - s * v.z, s * v.y + c * v.z); s = sin(yaw); c = cos(yaw); return vec3(c * v.x + s * v.z, v.y, c * v.z - s * v.x); }
void main() {
  int k = int(part.x + .5); vec4 a = flyAt[k], h = flyHow[k]; h.w *= flyAll; vec3 give = flyGive[k]; vec3 p = position, n = normal; vPart = part; vInk = ink; vShow = vec2(1., 0.);
  if (part.y != 0.) {
    float side = sign(part.y), hind = abs(part.y) - 1., up, more = 0., swing = 0.; vec2 hinge = part.w > 5.5 ? vec2(${dm(Ys.dragon)}) : vec2(${dm(Ys.fly)});
    float x = abs(p.x) - hinge.x, y = p.y - hinge.y, r = x / ${(Il*1).toFixed(3)};
    #ifdef GHOSTS

      float q = ghost / ${(ql-1).toFixed(1)} * 3.14159; up = mix(.05 - .10 * hind, .13 + (.60 - .10 * hind) * cos(q) + .055 * sin(flyClock * 23. + ghost * 1.7 + hind * 2.2 + part.x), h.z); swing = .42 * (up - .13) * h.z; vShow = vec2(mix(step(ghost, .5), .30 + .34 * abs(cos(q)), h.z), h.z); more = .10 * sin(up * 2.) * h.z;
    #else

      up = h.z * (1. - .10 * hind) + give.x * .30 * hind; more = give.x * (.62 * r + .95 * clamp(p.z / ${Il.toFixed(3)} + .10, -.25, .7) * smoothstep(.05, .5, r)); swing = .10 * give.x;
    #endif
    float mean = up + .5 * more, t = sin(mean), u = cos(mean), tn = sin(up + more), un = cos(up + more), nx = n.x * side; p = vec3(side * (hinge.x + x * u - y * t), hinge.y + x * t + y * u, p.z + x * swing); n = vec3(side * (nx * un - n.y * tn), nx * tn + n.y * un, n.z);
  }
  #ifdef GHOSTS
  else if (part.w < 5.5) { vShow = vec2(give.z, 2.); h.w *= step(.01, give.z); }
  #endif
  else if (part.z > 1.5 && part.z < 2.5) { float z = max(0., p.z); p.y += give.y * z * z * 5.; n.z -= give.y * z * 10. * n.y; }
  vOwn = p; p = about(p * h.w, h.xyz, a.w) + a.xyz; vFace = about(n, h.xyz, a.w); vAt = p; vec4 e = viewMatrix * vec4(p, 1.); if (vShow.y > 1.5) e.xyz *= 1. - .005 / length(e.xyz); gl_Position = h.w < .01 ? vec4(2., 2., 2., 1.) : projectionMatrix * e;
}`,pm=`const vec3 SUN = vec3(.840, .242, .485);

vec3 daylight(vec3 n, float thin) { float d = dot(n, SUN), through = thin * smoothstep(.02, .30, -d), lit = smoothstep(-.02, .13, d), high = smoothstep(.70, .80, d); vec3 c = mix(vec3(.44, .47, .69), vec3(1.18, 1.05, .86), lit); c = mix(c, vec3(1.30, 1.20, 1.02), high * .8); return mix(c, vec3(1.22, 1.00, .66), .80 * through) * (.90 + .10 * n.y); }`,Lx=`float wpSpot(vec2 q, vec2 at, vec2 r, float px) { float d = length((q - at) / r); return 1. - smoothstep(1. - px / r.x, 1. + px / r.x, d); }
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
}`,Tx=`varying vec4 vPart; varying vec3 vInk, vFace, vAt, vOwn; varying vec2 vShow; ${pm}
${Lx}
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
}`.replace("part_wing(vPart.y)","abs(vPart.y) > .5"),Rx=`varying vec4 vPart; varying vec3 vInk, vFace, vAt, vOwn; varying vec2 vShow; ${pm}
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
}`;function hm({scene:e,phone:t=!1}){let o=t?mm.light:mm.full,n=o.length,r=Array.from({length:n},()=>new ot),s=Array.from({length:n},()=>new ot),a=Array.from({length:n},()=>new j),i=new Float64Array(n).fill(-9),d={value:0},x={value:1},{solid:h,clear:c}=kx(o),u={flyAt:{value:r},flyHow:{value:s},flyGive:{value:a},flyClock:d,flyAll:x},l=(E,M,z)=>{let k=new Re(E,new St({uniforms:u,vertexShader:zx(n),fragmentShader:M,side:ct,fog:!1,...z}));return k.frustumCulled=!1,k.visible=!1,k.matrixAutoUpdate=!1,e.add(k),k},v=l(h,Tx,{}),S=l(c,Rx,{transparent:!0,depthWrite:!1,defines:{GHOSTS:ql}});v.name="insects",S.name="insect_wings",S.renderOrder=3;let y=E=>o.flatMap((M,z)=>(E==="butterfly"?M<6:M===E)?[z]:[]);function w(E,M,z,k,p,L,R,A,T=1,W=0){let B=d.value-i[E],N=s[E],I=a[E];if(i[E]=d.value,B>.12||B<0||!(N.w>0))I.x=I.y=0;else if(B>0){let O=po(1,B*42),C=(U,$)=>mo(-$,po($,U));o[E]<6&&(I.x+=(C((N.z-A)/B*.026,.46)-I.x)*O),I.y+=(C((N.y-R)/B*.1,.4)-I.y)*po(1,B*14)}I.z=W,r[E].set(M,z,k,p),s[E].set(L,R,A,T)}let f=new ze,g=new It,m=new _o,b=E=>(m.radius=gx,m.center.set(E.x,E.y,E.z),g.intersectsSphere(m)?!0:(m.center.y=2*yx-E.y,g.intersectsSphere(m)));function _(E){let M=!1,z=!1;if(x.value>0){E.updateWorldMatrix(!0,!1);let k=f.copy(E.projectionMatrix).elements;for(let p of[0,5,8,9])k[p]/=wx;g.setFromProjectionMatrix(f.multiply(bx.copy(E.matrixWorld).invert()));for(let p=0;p<n&&!(M&&z);p++)s[p].w>0&&!(M&&o[p]<mn&&!(a[p].z>.01))&&b(r[p])&&(M=!0,z||=o[p]===mn||a[p].z>.01)}v.visible=M,S.visible=z}return{mesh:v,wings:S,roll:o,of:y,pose:w,at:r,how:s,give:a,clock:d,all:x,held:!1,away:E=>{s[E].w=0},look:_,show(){let E=x.value>0;v.visible=E&&s.some(M=>M.w>0),S.visible=E&&o.some((M,z)=>(M===mn||a[z].z>.01)&&s[z].w>0)}}}var{sin:Jt,cos:dn,PI:Ul,min:Ax,max:gm,abs:Vl,hypot:vm,sqrt:ym}=Math,Wn=2*Ul,Dx=(e,t,o)=>e+(t-e)*o,Zs=[36,52],Ro=.02,$l=[{at:[-14.6,-14.2],r:1.5,pads:7},{at:[23.2,20.6],r:1.3,pads:5}],Bx=[[10.75,15.08,2.5],[-8.9,-18.1,2.4]],Hx=(e,t)=>{let o=e-nt.centre[0],n=t-nt.centre[1];return Vl(o*nt.axis[0]+n*nt.axis[1])<5.5&&Vl(n*nt.axis[0]-o*nt.axis[1])<2.4},xm=[-.72,-.17];function wm(e){let t=5190,o=()=>(t=Math.imul(t,1664525)+1013904223>>>0)/4294967296,n=[];for(let r of $l){let s=[];for(let a=0;a<9e3&&s.length<r.pads;a++){let i=o()*Wn,d=r.r*ym(o()),x=r.at[0]+dn(i)*d*1.25,h=r.at[1]+Jt(i)*d,c=o()*Wn,u=o(),l=e(x,h);if(l==null||l<xm[0]||l>xm[1]||Bx.some(([S,y,w])=>vm(x-S,h-y)<w)||Hx(x,h))continue;let v=.085+.085*u**1.3;s.some(S=>vm(S[0]-x,S[2]-h)<.98*(S[3]+v))||s.push([x,l,h,v,c,u])}n.push(...s)}return{pads:n}}function bm(e,{level:t,time:o},n=!1){let r=wm(e).pads,s=[],a=[],i=[],d=[],x=n?16:22,h=(S,y,w)=>(s.push(...S),a.push(y[0],y[1]),i.push(...w),s.length/3-1);for(let[S,,y,w,f,g]of r){let m=g>.82?.02:.004,b=[0,.5,.86,1],_=s.length/3;b.forEach((E,M)=>{for(let z=0;z<=x;z++){let k=f+.2+(Wn-.4)*z/x,p=1+.03*Jt(k*5+g*30)+.02*Jt(k*9),L=w*E*(M?p:0),R=M?1:0;h([S+dn(k)*L*R,Ro+.007+m*E**4*(1+.5*Jt(k*3+g*9))+.0025*E*E*Jt(k*4+g*20),y+Jt(k)*L*R],[S,y],[g*.9,(k-f)/Wn,E])}});{let E=s.length/3,M=gm(4,Math.round(Wn*w/.23));for(let z=0;z<=x;z++)for(let k of[0,1]){let p=f+Wn*z/x,L=w*1.03+.075*k;h([S+dn(p)*L,Ro+.012,y+Jt(p)*L],[S,y],[4+g*.9,z/x*M,k])}for(let z=0;z<x;z++){let k=E+z*2;d.push(k,k+2,k+1,k+1,k+2,k+3)}}for(let E=0;E<b.length-1;E++)for(let M=0;M<x;M++){let z=_+E*(x+1)+M;E&&d.push(z,z+1,z+x+1),d.push(z+1,z+x+2,z+x+1)}}let c=r.filter((S,y)=>y%4===1&&S[5]<.8);c.forEach(([S,,y,w,f,g],m)=>{let b=f+3,_=S+dn(b)*w*1.05,E=y+Jt(b)*w*1.05,M=.07+.02*(g*7.3%1),z=m%4===3?.55:1;if([[5,1,.16,.024,1],[7,.94,.42,.021,2],[6,.74,.78,.017,2],[5,.5,1.12,.012,2]].forEach(([p,L,R,A,T],W)=>{for(let B=0;B<p;B++){let N=f+(B+W*.37)/p*Wn,I=M*L,O=Dx(1.35,R,z),C=dn(N),U=Jt(N),$=s.length/3;for(let V=0;V<=3;V++)for(let H=-1;H<=1;H++){let D=V/3,F=A/.024*.3*M*Jt(Ul*Ax(1,.12+D*.8))**.8*(V===3?.1:1)*H,Z=I*Jt(O)*D+I*.22*D*D-I*.16*(1-Vl(H))*Jt(Ul*D);h([_+C*(I*dn(O)*D+.006)-U*F,Ro+.012+.004*W+Z,E+U*(I*dn(O)*D+.006)+C*F],[S,y],[T+g*.9,H,D])}for(let V=0;V<3;V++)for(let H=0;H<2;H++){let D=$+V*3+H;d.push(D,D+1,D+3,D+1,D+4,D+3)}}}),z===1)for(let p=0;p<14;p++){let L=p*2.4,R=.004+.016*ym(p/14),A=dn(L),T=Jt(L),W=Ro+.03+.014*(1-p/20),B=s.length/3;h([_+A*R*.5-T*.002,Ro+.018,E+T*R*.5+A*.002],[S,y],[3,0,0]),h([_+A*R*.5+T*.002,Ro+.018,E+T*R*.5-A*.002],[S,y],[3,0,0]),h([_+A*R*1.3,W,E+T*R*1.3],[S,y],[3,0,1]),d.push(B,B+1,B+2)}});let u=new qe;u.setAttribute("position",new dt(s,3)),u.setAttribute("floats",new dt(a,2)),u.setAttribute("made",new dt(i,3)),u.setIndex(d),u.computeVertexNormals();{let S=u.attributes.normal;for(let y=0;y<S.count;y++)S.getY(y)<0&&S.setXYZ(y,-S.getX(y),-S.getY(y),-S.getZ(y))}let l=new Ot({side:ct});l.name="water_lilies",l.customProgramCacheKey=()=>"water-lilies",l.onBeforeCompile=S=>{Object.assign(S.uniforms,{lilyLevel:t,lilyTime:o}),S.vertexShader=`attribute vec2 floats; attribute vec3 made; uniform float lilyLevel, lilyTime; varying vec3 vLily;
`+S.vertexShader.replace("#include <begin_vertex>",`vec3 transformed = position; vLily = made;
      { vec2 arm = position.xz - floats; float a = lilyTime * .62 + floats.x * 1.9 + floats.y * 1.3; transformed.y += lilyLevel - ${Ro.toFixed(3)} + .0016 * sin(a * 1.7) + dot(arm, vec2(sin(a), cos(a * .83))) * .018; transformed.xz += .012 * vec2(sin(a * .57), cos(a * .43)); transformed = mix(transformed, vec3(floats.x, ${(Ro-.05).toFixed(3)}, floats.y), smoothstep(${Zs[0].toFixed(1)}, ${Zs[1].toFixed(1)}, distance(cameraPosition.xz, floats))); }`),S.fragmentShader=`varying vec3 vLily;
`+S.fragmentShader.replace("#include <color_fragment>",Nx)};let v=new Re(u,l);return v.name="water_lilies",v.userData.pads=r.length,v.userData.flowers=c.length,u.computeBoundingSphere(),v}var Gl={toward:[-.866,-.5],run:1.02};function Sm(e,{level:t},o=!1){let n=o?9:14,r=[],s=[],a=[];for(let[h,,c,u,l]of wm(e).pads){let v=gm(.03,Ro-e(h,c)),S=v*Gl.run;for(let[y,w,f,g,m,b]of[[-.012,-.008,1.02,1.2,0,.34],[Gl.toward[0]*S,Gl.toward[1]*S,.84,1.1+.35*v,v/1.33,.52*Math.exp(-v*.9)]]){let _=r.length/3,E=h+y,M=c+w,z=(k,p,L)=>{r.push(E+dn(p)*u*k,Ro+.0035,M+Jt(p)*u*k),s.push(m,L)};z(0,0,b);for(let[k,p]of[[f*.82,b],[f*g,0]])for(let L=0;L<n;L++)z(k,l+L/n*Wn,p);for(let k=0;k<n;k++){let p=_+1+k,L=_+1+(k+1)%n;a.push(_,L,p,p,L,p+n,L,L+n,p+n)}}}let i=new qe;i.setAttribute("position",new dt(r,3)),i.setAttribute("shade",new dt(s,2)),i.setIndex(a),i.computeBoundingSphere();let d=new St({uniforms:{lilyLevel:t},transparent:!0,depthWrite:!1,fog:!1,side:ct,vertexShader:`attribute vec2 shade; uniform float lilyLevel; varying float vShade; void main() { vec3 p = position; p.y += lilyLevel - ${Ro.toFixed(3)}; float far = distance(cameraPosition.xz, p.xz); vShade = shade.y * (1. - smoothstep(${(Zs[0]*.7).toFixed(1)}, ${Zs[0].toFixed(1)}, far)); p.xz += (cameraPosition.xz - p.xz) * shade.x / (shade.x + max(.05, cameraPosition.y - p.y)); gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.); }`,fragmentShader:`varying float vShade; void main() { gl_FragColor = vec4(.010, .034, .040, vShade);
      #include <colorspace_fragment>
    }`}),x=new Re(i,d);return x.name="lily_shade",x.renderOrder=2,x}var Nx=`
{ float kind = floor(vLily.x + .0001), id = (vLily.x - kind) / .9; vec3 c;
  if (kind < .5) { float k = vLily.z, a = vLily.y * 6.28318, foot = fwidth(vLily.z), near = 1. - smoothstep(.05, .20, foot); float vein = abs(fract(vLily.y * 17. + .5) - .5) * 2.; vein = smoothstep(.16 + .10 * k, .02, vein) * smoothstep(.05, .3, k); float web = smoothstep(.30, .0, abs(fract(k * 7. + .25 * sin(a * 17.)) - .5)) * .3 * smoothstep(.2, .6, k);
    c = mix(vec3(.062, .170, .040), vec3(.185, .330, .070), fract(id * 7.31)); c = mix(c, vec3(.340, .390, .090), .55 * step(.86, fract(id * 13.7))); c *= .84 + .22 * k + .10 * sin(a * 3. + id * 20.); c = mix(c, c * 1.55 + .015, vein * .62 * near + web * near * .4); c = mix(c, vec3(.300, .110, .045), .70 * smoothstep(.90, 1., k + .03 * sin(a * 6. + id * 40.))); c = mix(c, vec3(.330, .245, .070), .6 * smoothstep(.55, .9, sin(a * 2. + id * 31.) * sin(k * 5. + id * 17.)));
    if (!gl_FrontFacing) c = mix(c, vec3(.260, .090, .060), .0); }
  else if (kind < 1.5) { c = mix(vec3(.360, .420, .190), vec3(.880, .760, .700), smoothstep(.05, .7, vLily.z)); }
  else if (kind < 2.5) { c = mix(vec3(.860, .610, .520), vec3(.960, .930, .850), smoothstep(.0, .55, vLily.z)); c *= .93 + .07 * sin(vLily.y * 14.) * (1. - smoothstep(.1, .4, fwidth(vLily.y))); c *= mix(.72, 1.06, smoothstep(.0, .5, vLily.z)); }
  else if (kind > 3.5) { float cell = floor(vLily.y), a = fract(sin(cell * 12.9 + id * 78.2) * 43758.5), b = fract(sin(cell * 39.3 + id * 11.1) * 24634.6), x = (fract(vLily.y) - .5) / mix(.22, .42, b); if (a > .36 || abs(x) > 1. || abs(vLily.z - .45 - .3 * (b - .5) + .15 * x * x) > .5 * max(.30, .8 * fwidth(vLily.z)) * (1. - x * x) || fwidth(vLily.z) > .55) discard; c = vec3(.300, .420, .440); }
  else c = mix(vec3(.760, .370, .030), vec3(.980, .720, .110), vLily.z);
  diffuseColor.rgb = c; }
`;var jl=.02,Ur={c:new j(31.3,11.5,-3.2),r:3.4,y0:8.5,y1:14.5};function _m(e){let t=e>>>0;return()=>{t=t+1831565813>>>0;let o=t;return o=Math.imul(o^o>>>15,o|1),o^=o+Math.imul(o^o>>>7,o|61),((o^o>>>14)>>>0)/4294967296}}var On=(e,t,o)=>{let n=Math.min(1,Math.max(0,(o-e)/(t-e)));return n*n*(3-2*n)};function Wx(e,t={},{side:o=ct,blending:n=ff}={}){return new St({uniforms:{uColor:{value:new at},uColor2:{value:new at},uAlpha:{value:1},uT:{value:0},...t},vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`uniform vec3 uColor, uColor2; uniform float uAlpha, uT; varying vec2 vUv;
      void main(){ vec2 p = vUv; float aa = fwidth(p.x) + fwidth(p.y); vec4 o = vec4(0.); ${e}
        o.a *= uAlpha; if (o.a < 0.02) discard; gl_FragColor = o;
        #include <colorspace_fragment>
      }`,transparent:!0,depthWrite:!1,side:o,blending:n,fog:!1})}function Em({scene:e,camera:t,groundY:o,still:n=!1,lightTier:r=!1,wind:s=null,seed:a=Math.random()*1e9|0}){let i=_m(a),d=(P,q)=>P+(q-P)*i(),x=0,h=new j,c=new j;function u(P,q,G=.7){t.getWorldDirection(h),h.y=0,h.lengthSq()<1e-6&&h.set(0,0,-1),h.normalize();let se=Math.atan2(h.x,h.z)+(i()-.5)*G,pe=d(P,q);return new j(t.position.x+Math.sin(se)*pe,0,t.position.z+Math.cos(se)*pe)}let l=hm({scene:e,phone:r}),v=l.of("butterfly").map(P=>({id:P,ph:i()*10,pos:new j,vel:new j,goal:null,rest:0,h:.85,yaw:i()*6.28,perch:null,sat:0,stay:0,off:0,open:1,shown:!1,beat:i()*6.28,pace:[26,21,23,21,25,31][l.roll[P]],lift:0,nod:0,bank:0,up:0,glide:0,calm:d(1,4),kick:0,next:0,sink:0})),S={x:0,z:0,c:0};function y(P,q){let G=s?.();return S.c=G?E1(P,q,G.x,G.y,G.z):0,S.x=G?G.x*(.08+.42*S.c):0,S.z=G?G.y*(.08+.42*S.c):0,S}function w(P,q,G){let se=l.roll[P.id],pe=se===1||se>1&&se<5;P.calm-=q,pe&&P.calm<0&&G<.6&&(P.glide=d(.3,.8),P.calm=d(1.6,5)+P.glide),P.glide=Math.max(0,P.glide-q),P.glide||(P.beat+=q*P.pace*(.82+.45*G+.1*Math.sin(x*1.3+P.ph)));let ke=Math.sin(P.beat+.55*Math.sin(P.beat)),Ne=P.glide>0,je=.8+.26*Math.sin(P.beat/6.283*2.4+P.ph)*(1-G)+.2*G,bt=Ne?.34+.05*Math.sin(x*9+P.ph)+.1*S.c:.66-.06*je+.7*je*ke;return P.open+=(bt-P.open)*(Ne?Math.min(1,q*14):Math.min(1,q*60)),P.sink+=((Ne?1:0)-P.sink)*Math.min(1,q*5),P.lift=Ne?0:-.013*je*Math.sin(P.beat+.55*Math.sin(P.beat)-.5),P.nod=Ne?-.05:.1*je*Math.cos(P.beat),ke}let f=new ze,g=[],m={x0:-14,x1:38,z0:-20,z1:18},b=(P,q)=>(P-29.7)**2+(q+3.07)**2<1.9,_=b;function E(P,q,G){for(let se=0;se<30;se++){let pe=P?new j(P.x+d(-G,G),0,P.z+d(-G,G)):new j(d(m.x0,m.x1),0,d(m.z0,m.z1));if(!(P&&Math.hypot(pe.x-P.x,pe.z-P.z)<q)&&o(pe.x,pe.z)>.25&&!_(pe.x,pe.z))return pe}return null}let M=!1,z=!1,k=d(15,35);function p(P){let q=v[0],G=P?new j(P.x,0,P.z):E(u(5,8,.3),0,1.5);return G?(q.pos.set(G.x,o(G.x,G.z)+q.h,G.z),q.goal=E(G,1,3),z=!0,!0):!1}let L=(P,q)=>(P[0]-q[0])**2+(P[1]-q[1])**2+(P[2]-q[2])**2,R=P=>P.stay>1e5,A=null,T=null,W=d(60,150);function B(P,q,G){return L([t.position.x,t.position.y,t.position.z],P)>G*G?!1:(N.set(P[0],P[1],P[2]).applyMatrix4(f),N.z<1&&Math.abs(N.x)<q&&Math.abs(N.y)<q)}let N=new j,I=()=>{t.updateMatrixWorld(),f.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse)};function O(P,q,G){let se=Math.hypot(G[0]-P,G[2]-q);for(let pe=0;pe<se-.9;pe+=.3)if(_(P+(G[0]-P)*pe/se,q+(G[2]-q)*pe/se))return!1;return!0}let C=P=>v.some(q=>q!==P&&q.pos.distanceToSquared(t.position)<64);function U(P,q){A=P,P.perch=q,P.sat=0,P.stay=d(3,6)}function $(P){let q=P.sat>0;P.perch=null,P.sat=P.stay=P.rest=0,P.off=2.5,P.lift=P.nod=0,P.beat=1.2,P.up=.9,A===P&&(A=T=null,W=x+(q?d(150,300):d(15,40)));let G=null;for(let pe=0;pe<12&&(G=E(P.pos,3,7),!(G&&O(G.x,G.z,[P.pos.x,0,P.pos.z])));pe++);P.goal=G||E()||P.goal;let se=Math.atan2(P.goal.z-P.pos.z,P.goal.x-P.pos.x);P.vel.set(.6*Math.cos(se),0,.6*Math.sin(se))}function V(){if(W=x+3,_(t.position.x,t.position.z))return;I();let P=g.filter(pe=>pe[3]>1&&L([t.position.x,t.position.y,t.position.z],pe)>1&&B(pe,.8,8)&&O(t.position.x,t.position.z,pe));if(!P.length)return;let q=P[Math.floor(i()*P.length)],G=null,se=1/0;for(let pe of T?[T]:v){let ke=L([pe.pos.x,0,pe.pos.z],[q[0],0,q[2]]);ke<se&&O(pe.pos.x,pe.pos.z,q)&&(se=ke,G=pe)}if(!G){T=null;return}T=G,se<25?U(G,q):(G.goal=new j(q[0],0,q[2]),W=x+6)}let H=[0,1,0],D={lean:0,pitch:0};function F([P,q,G],se){let pe=Math.cos(se),ke=Math.sin(se);return D.lean=-Math.asin(Math.max(-1,Math.min(1,pe*P-ke*G))),D.pitch=Math.atan2(ke*P+pe*G,q),D}function Z(P,q,G,se){let pe=P.perch,ke=pe[4]?.n||H,Ne=pe[0]+.013*ke[0],je=pe[1]+.013*ke[1],bt=pe[2]+.013*ke[2],mt=c.set(Ne-P.pos.x,0,bt-P.pos.z),Je=mt.length(),en=0,Fo=0,Io=0;if(y(P.pos.x,P.pos.z),P.sat){P.sat+=q,P.pos.lerp(c.set(Ne,je,bt),Math.min(1,q*5)),Io=1,P.sat>P.shift&&(P.turn=P.yaw+d(-1.1,1.1),P.shift=P.sat+d(2.5,7)),ne(P,P.turn??P.yaw,q*1.6);let Ft=.16+1.3*On(-.1,.75,Math.sin(G*.55)+.35*Math.sin(G*1.9))*(1-.75*On(.55,.95,S.c));P.open+=(Ft-P.open)*Math.min(1,q*3.2),(P.sat>P.stay||t.position.distanceToSquared(P.pos)<.12)&&$(P)}else{let Ft=Math.min(1.1,.22+Je*.9),va=Math.atan2(mt.z,mt.x)+Math.min(1,Je)*(.8*Math.sin(G*.9)+.5*Math.sin(G*2.3));P.vel.lerp(c.set(Math.cos(va)*Ft,0,Math.sin(va)*Ft),Math.min(1,q*4)),Je<.25?(P.pos.x+=(Ne-P.pos.x)*Math.min(1,q*3.5),P.pos.z+=(bt-P.pos.z)*Math.min(1,q*3.5)):(P.pos.addScaledVector(P.vel,q),P.pos.x+=.5*S.x*q,P.pos.z+=.5*S.z*q);let ps=je+Math.min(.7,Je*.6)+.06*Math.sin(G*3.1)*Math.min(1,Je);P.pos.y+=(ps-P.pos.y)*Math.min(1,q*3),P.vel.lengthSq()>1e-4&&Je>.12&&ne(P,Math.atan2(-P.vel.x,-P.vel.z),q*7),P.glide=0,P.calm=Math.max(P.calm,.5),w(P,q,.5);let Qn=Math.min(1,Je*6);en=P.lift*Qn,Fo=P.nod*Qn+.22*(1-Qn),Io=1-On(.02,.25,Je+Math.abs(je-P.pos.y)),Je<.02&&Math.abs(je-P.pos.y)<.02&&(P.sat=.001,P.turn=P.yaw,P.shift=d(2,5))}let qo=On(.12,0,Math.hypot(Ne-P.pos.x,bt-P.pos.z)+Math.abs(je-P.pos.y)),Zn=F(ke,P.yaw);l.sit?.(P.id,P.perch&&pe[4]?.root?pe[4]:null,Io),l.pose(P.id,P.pos.x,P.pos.y+en,P.pos.z,P.yaw,qo*Zn.lean+.03*Math.sin(G*1.3),qo*Zn.pitch+(1-qo)*(.1+Fo),P.open,se,P.perch?qo*(.55+.45*Math.cos(P.open)):0)}let ne=(P,q,G)=>{P.yaw+=Math.atan2(Math.sin(q-P.yaw),Math.cos(q-P.yaw))*Math.min(1,G)},ae=new j;function oe(P){if(M||(M=!0,v.forEach(q=>{let G=E();G&&(q.pos.set(G.x,o(G.x,G.z)+.85,G.z),q.goal=E(G,2,8))})),n&&!z){v.forEach(q=>l.away(q.id));return}if(!n&&x>=k&&C(null)&&(k=x+10),!n&&x>=k){let q=v[Math.floor(i()*v.length)],G=E(u(4,9,.5),0,1.5);G&&(q.goal=G),k=x+d(30,70)}!n&&g.length&&!A&&x>=W&&V(),A&&!R(A)&&(I(),B(A.perch,1.15,11)||$(A)),v.forEach((q,G)=>{if(!q.goal)return;let se=x+q.ph,pe=q.perch,ke=!n||q===v[0]||R(q)?1:0;if(pe){Z(q,P,se,ke);return}y(q.pos.x,q.pos.z),l.sit?.(q.id,null);let Ne=c.set(q.goal.x-q.pos.x,0,q.goal.z-q.pos.z),je=Ne.length();je<.6&&(q.rest+=P,q.rest>d(.5,3)&&(q.goal=(C(q)?E(t.position,10,22):i()<.75?E(q.pos,2,7):E())||q.goal,q.rest=0)),(q.next-=P)<0&&(q.next=d(.25,1.3),q.kick=d(-1,1),q.up=d(-.1,.28));let bt=Math.atan2(Ne.z,Ne.x)+(q.off>0?.3:1)*(.8*Math.sin(se*.9)+.5*Math.sin(se*2.3+G)+q.kick),mt=(je<.6?.35:1.1)*(.75+.35*Math.sin(se*3.1));if(q.vel.lerp(ae.set(Math.cos(bt)*mt+S.x,0,Math.sin(bt)*mt+S.z),Math.min(1,P*3.6)),q.off=Math.max(0,q.off-P),q.off>0)q.pos.addScaledVector(q.vel,P);else if(_(q.pos.x,q.pos.z)){let Ft=E();Ft&&(q.pos.set(Ft.x,o(Ft.x,Ft.z)+q.h,Ft.z),q.goal=E(Ft,2,8)||Ft)}else _(q.pos.x+q.vel.x*P,q.pos.z+q.vel.z*P)?(q.vel.multiplyScalar(-.6),q.goal=E(q.pos,2,7)||E()||q.goal):q.pos.addScaledVector(q.vel,P);_(q.goal.x,q.goal.z)&&(q.goal=E(q.pos,2,7)||E()||q.goal);let Je=o(q.pos.x,q.pos.z);!(Je>.1)&&q.goal&&(q.goal=E(q.pos,0,4)||E());let Fo=Math.max(Je,.02)+q.h+.26*Math.sin(se*.8+G)+(q.up||0)-.22*q.sink,Io=Fo-q.pos.y;w(q,P,On(-.15,.45,Io)),q.pos.y+=Io*Math.min(1,P*(q.glide?1.6:3.4));let qo=q.yaw;q.vel.lengthSq()>.001&&ne(q,Math.atan2(-(q.vel.x-S.x),-(q.vel.z-S.z)),P*9);let Zn=Math.max(-.6,Math.min(.6,Math.atan2(Math.sin(q.yaw-qo),Math.cos(q.yaw-qo))/Math.max(P,.004)*.16));q.bank=(q.bank||0)+(Zn-(q.bank||0))*Math.min(1,P*7),l.pose(q.id,q.pos.x,q.pos.y+q.lift,q.pos.z,q.yaw,q.bank+.06*Math.sin(se*1.7),.12+q.nod+.25*Math.max(-.4,Math.min(.6,Io)),q.open,ke)})}let X=l.of(mn).map(P=>({id:P,pos:new j,yaw:0,from:new j,to:new j,t0:0,hold:0,was:new j(0,-99,0),vx:0,vz:0,old:0,bank:0,tip:0})),ee=null,fe=d(8,18);function Q(){t.getWorldDirection(h);let P=$l.filter(({at:[q,G]})=>{let se=q-t.position.x,pe=G-t.position.z,ke=Math.hypot(se,pe);return ke>2&&ke<24&&(se*h.x+pe*h.z)/ke>.3});if(P.length){let{at:[q,G]}=P[Math.floor(i()*P.length)];return new j(q,jl,G)}for(let q=0;q<24;q++){let G=u(3,16,1.1),se=o(G.x,G.z);if(se>-.25&&se<.18)return G.y=Math.max(se,jl),G}return null}function te(P){let q=P||Q();if(!q)return!1;let G=i()<.6?1:2;return ee={t0:x,dur:d(26,48),c:q,n:G},X.forEach((se,pe)=>{let ke=d(0,6.283);se.to.set(q.x+d(-1,1),q.y+d(.9,1.4),q.z+d(-1,1)),se.from.set(se.to.x+7*Math.cos(ke),se.to.y+1.2,se.to.z+7*Math.sin(ke)),se.t0=x,se.dur=1.3,se.hold=d(.6,2),se.pos.copy(se.from),se.yaw=Math.atan2(se.from.x-se.to.x,se.from.z-se.to.z),se.look=0,se.was.y=-99,se.vx=se.vz=se.bank=se.tip=0,pe>=G&&l.away(se.id)}),!0}let J=0;function Y(){let P=Math.min(.1,Math.max(0,x-J));if(J=x,!ee){!n&&x>=fe&&!te()&&(fe=x+10);return}let q=x-ee.t0;if(q>ee.dur){ee=null,X.forEach(G=>l.away(G.id)),fe=x+d(14,40);return}X.forEach((G,se)=>{if(se>=ee.n)return;let pe=(x-G.t0)/G.dur;if(pe>=1&&x-G.t0>G.dur+G.hold){G.from.copy(G.pos);let Je=ee.c;G.to.set(Je.x+d(-2.2,2.2),0,Je.z+d(-2.2,2.2)),G.to.y=Math.max(o(G.to.x,G.to.z),jl)+d(.85,1.5),q>ee.dur-2&&(G.to.y+=6),G.t0=x,G.dur=.24+.1*G.to.distanceTo(G.from),G.hold=i()<.3?d(.12,.4):d(.7,2.6),G.look=d(-1.1,1.1)}let ke=1-Math.pow(1-Math.min(1,pe),2.4),Ne=On(1,1.6,pe);G.pos.lerpVectors(G.from,G.to,ke),y(G.pos.x,G.pos.z);let je=x*(1.3+.23*se)+se*2.1;G.pos.x+=Ne*(.1*S.x+.05*Math.sin(je)),G.pos.z+=Ne*(.1*S.z+.05*Math.sin(je*.81+1)),G.pos.y+=Ne*(.035*Math.sin(je*1.37)+.008*Math.sin(x*11+se));let bt=G.to.x-G.from.x,mt=G.to.z-G.from.z;if(bt*bt+mt*mt>1e-6){let Je=Math.atan2(-bt,-mt)+(pe>1.35?G.look:0);G.yaw+=Math.atan2(Math.sin(Je-G.yaw),Math.cos(Je-G.yaw))*(1-Math.exp(-P*(pe>1?5:14)))}if(P>1e-4){let Je=1/P,en=(G.pos.x-G.was.x)*Je,Fo=(G.pos.z-G.was.z)*Je,Io=Math.cos(G.yaw),qo=Math.sin(G.yaw),Zn=(Qn,hs)=>Math.max(-hs,Math.min(hs,Qn)),Ft=(en-G.vx)*Je,va=(Fo-G.vz)*Je,ps=Math.min(1,P*11);if(G.was.y>-50){let Qn=-(Ft*qo+va*Io),hs=Ft*Io-va*qo,Kv=Math.atan2(Math.sin(G.yaw-G.old),Math.cos(G.yaw-G.old))*Je;G.tip+=(Zn(-.02*Qn,.55)+.05*Math.sin(x*1.7+se)*Ne-G.tip)*ps,G.bank+=(Zn(-.022*hs+.09*Kv,.75)+.1*Math.sin(x*2.1+se)*Ne-G.bank)*ps}G.vx=en,G.vz=Fo,G.old=G.yaw,G.was.copy(G.pos)}l.pose(G.id,G.pos.x,G.pos.y,G.pos.z,G.yaw,G.bank,G.tip,1,Math.max(0,Math.min(1,q/.25,(ee.dur-q)/.8)))})}let ie=!1;function de(P){ie=P}let ve=`
    vec2 q = (p - .5) * 2.; float saw = abs(fract(q.y * 7. + abs(q.x) * 1.5) - .5), rib = q.x - .10 * sin(q.y * 2.2), lit = step(0., rib);
    float d = abs(rib) / (.60 * (1. - q.y * q.y) * (1. - .25 * q.y) + .07 * saw + .001), stem = step(q.y, -.80) * (1. - smoothstep(.03, .03 + 2. * aa, abs(rib)));
    o.a = max((1. - smoothstep(1. - aa * 4., 1. + aa * 4., d)) * step(-.90, q.y), stem);
    float fine = 1. - smoothstep(.02, .10, aa), vein = max(1. - smoothstep(.02, .06, abs(rib)), .5 * (1. - smoothstep(.03, .10, abs(fract(q.y * 3.5 - abs(rib) * 1.6) - .5)))) * fine;
    float dry = step(1.15, d + .55 * sin(q.y * 9. + rib * 5.) * .5 + .4 * q.y);
    o.rgb = uColor * mix(vec3(.62, .66, .74), vec3(1.22, 1.16, .98), lit); o.rgb = mix(o.rgb, o.rgb * vec3(1.25, .72, .45), .8 * dry); o.rgb = mix(o.rgb, uColor * 1.5, .55 * vein);`,ue=Array.from({length:5},()=>{let P=Wx(ve),q=new Re(new Eo(.13,.21),P);return q.visible=!1,e.add(q),{l:q,m:P,st:null}}),K=d(60,180);function re(P){let q=ue.find(ke=>!ke.st);if(!q)return;let G=d(0,Math.PI*2),se=Ur.r*Math.sqrt(i()),pe=P||new j(Ur.c.x+Math.cos(G)*se,d(Ur.y0,Ur.y1),Ur.c.z+Math.sin(G)*se);q.st={t0:x,p0:pe.clone(),fall:d(.55,.85),sway:d(.25,.5),per:d(1.3,2.2),ph:d(0,6),a:d(0,6.283),turn:d(-1.1,1.1),tilt:d(.7,1.15),drift:new Ee(d(-.1,.12),d(-.12,.12)),gone:new Ee,landed:-1,lie:new Wt},q.m.uniforms.uColor.value.set(i()<.6?"#7d9a3c":i()<.5?"#b7a640":"#a7863a"),q.l.visible=!0,q.l.position.copy(pe)}let ce=0,Me=new j,be=new j(0,1,0),We=new Wt,Le=new Wt().setFromAxisAngle(new j(1,0,0),-Math.PI/2);function Ae(){let P=Math.min(.1,Math.max(0,x-ce));ce=x,!n&&x>=K&&(t.position.distanceTo(Ur.c)<70&&re(),K=x+d(120,300)),ue.forEach(q=>{let G=q.st;if(!G)return;let se=x-G.t0;if(G.landed<0){let pe=G.p0.y-G.fall*se;y(q.l.position.x,q.l.position.z),G.gone.x+=(G.drift.x+1.5*S.x)*P,G.gone.y+=(G.drift.y+1.5*S.z)*P;let ke=se*6.283/G.per+G.ph,Ne=Math.sin(ke),je=On(0,.8,se),bt=Math.cos(G.a+.25*se*G.turn),mt=Math.sin(G.a+.25*se*G.turn),Je=G.p0.x+G.gone.x+G.sway*je*Ne*bt,en=G.p0.z+G.gone.y+G.sway*je*Ne*mt,Fo=o(Je,en)+.03;pe+=.45*G.sway*je*Ne*Ne,q.l.position.set(Je,Math.max(pe,Fo),en),q.l.quaternion.setFromAxisAngle(Me.set(-mt,0,bt),G.tilt*je*(Ne+.18*Math.sin(ke*2.7))).multiply(We.setFromAxisAngle(be,G.ph+G.turn*se+.5*Ne)).multiply(Le),pe<=Fo&&(G.landed=x,G.lie.setFromAxisAngle(Me,d(-.25,.25)).multiply(We).multiply(Le))}else{let pe=(x-G.landed)/6;q.l.quaternion.slerp(G.lie,1-Math.exp(-P*9)),q.m.uniforms.uAlpha.value=1-On(.5,1,pe),pe>1&&(q.st=null,q.l.visible=!1,q.m.uniforms.uAlpha.value=1)}})}let ye=null,Te=null,Ze=null,Ve=!1,Qe=!1,Zt=!1,wt=d(6,12),zt={get flying(){return Ve},get gulls(){return ye},others:!1,day(P){ye?.day(P)},lit(P){zt.by=P,ye?.lit(P)},by:null},ro=()=>{Te||=Pe(()=>import("./island-gulls-HJ3VEPPL.js"),"the gulls").then(({createIslandGulls:P})=>{ye=P({scene:e,camera:t,phone:r,rand:i,...Ze}),ye.lit(zt.by)}).catch(P=>console.warn("the gulls did not load; none fly",P))};function Ln(){if(!(!Ze||n&&!Zt)){if(!ye){(Qe||x>wt-4)&&ro();return}!Ve&&ye.ready&&(Qe||x>=wt&&!ie&&!zt.others)&&(Qe=!1,Ve=!0,ye.start(x)),!ye.update(x,zt.others)&&Ve&&(Ve=!1,wt=x+d(25,50))}}for(let P of[l.mesh,l.wings])P.userData.soon=!0;let wo=null,Er=null,Yn=!1;function Co(){let P=t.position,q=(!n||Yn)&&!ie&&P.x>0&&P.x<42&&P.y<9&&Math.abs(P.z)<21;q&&pa(),wo?.update(x,q)}function pa(){return Er||=Pe(()=>import("./seeds-GWU4HUGW.js"),"the seeds").then(({createSeeds:P,SEEDS:q})=>{let G=_m(361),se=[];for(let pe=0;pe<q[r?"light":"full"];pe++){let ke=12+17*G(),Ne=15*G()-8,je=o(ke,Ne);je>.2&&se.push(ke,je+.22,Ne)}return se.length?(wo=P(se,{wind:s,all:l.all}),wo.points.visible=!1,e.add(wo.points),wo.points):null}).catch(P=>(console.warn("no seeds fly",P),null))}function ha(P){l.held||(l.clock.value=x%512,oe(P),Y(),l.show())}function yl(P){n||(x+=P),Co(),ha(P),Ae(),Ln()}function ms(P,q){P==="seeds"?(Yn=!0,Co()):P==="butterflies"?p(q&&new j(...q)):P==="settle"?v.forEach((G,se)=>{let pe=g.filter(Ne=>Ne[3]>1);q&&pe.sort((Ne,je)=>L(Ne,q)-L(je,q));let ke=pe.at((se*5+3)%11);ke&&(z=!0,G.goal=new j(ke[0],ke[1],ke[2]),G.pos.set(ke[0],ke[1]+.012,ke[2]),G.yaw=se*2.1,U(G,ke),G.sat=.001,G.stay=1e6,G.pos.y=ke[1])}):P==="dragonflies"?te(q&&new j(...q)):P==="leaf"?re(q&&new j(...q)):P==="flock"?(Qe=Zt=!0,Ln()):P==="gull"&&(Zt=!0,ro(),ye?.visit.now(x))}function ds(P){x+=P,Co(),ha(P),Ae(),Ln()}return{update:yl,show:ms,step:ds,sow:pa,setQuiet:de,overPost(P){Ze=P},setKeepOut(P){_=(q,G)=>b(q,G)||P(q,G)},setPerches(P){g=P},insects:l,get t(){return x},parts:{flies:v,darters:X,leaves:ue,flock:zt}}}var Mm=`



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
`;function Qs(e,t){let[o,n]=t.transition,r=Math.max(0,Math.min(1,(e-o)/(n-o)));return e*(1-t.reduction*r*r*(3-2*r))}function Ox(e,t,o){let n=o.originalGround,r=Math.max(0,Math.min(n.N-1,(e-n.x0)/n.cw-.5)),s=Math.max(0,Math.min(n.N-1,(t-n.z0)/n.ch-.5)),a=Math.min(n.N-2,Math.floor(r)),i=Math.min(n.N-2,Math.floor(s)),d=r-a,x=s-i,h=n.h[i*n.N+a],c=n.h[i*n.N+a+1],u=n.h[(i+1)*n.N+a],l=n.h[(i+1)*n.N+a+1];return(h+(c-h)*d)*(1-x)+(u+(l-u)*d)*x}function km(e,t,o){if(e.userData.terrainProfile===o.version){console.info("terrain: baked profile "+o.version);return}e.updateMatrixWorld(!0);for(let[s,a]of Object.entries(o.offsets)){let i=e.getObjectByName(s);if(!i)throw Error("Missing grounded landmark: "+s);let d=new t.Vector3(0,a,0);if(i.parent){let x=i.parent.matrixWorld.clone().invert();d.applyMatrix3(new t.Matrix3().setFromMatrix4(x))}i.position.add(d)}e.updateMatrixWorld(!0);let n=e.getObjectByName("WEB_island");if(!n)throw Error("Missing island");let r=new t.Vector3;n.traverse(s=>{if(!s.isMesh)return;let a=s.material.name==="WEB_island_mat",i=s.matrixWorld.clone().invert(),d=s.geometry.attributes.position;for(let x=0;x<d.count;x++){if(r.fromBufferAttribute(d,x).applyMatrix4(s.matrixWorld),a)r.y=Qs(r.y,o);else{let h=Ox(r.x,r.z,o);r.y+=Qs(h,o)-h}r.applyMatrix4(i),d.setXYZ(x,r.x,r.y,r.z)}d.needsUpdate=!0,a&&s.geometry.computeVertexNormals(),s.geometry.computeBoundingBox(),s.geometry.computeBoundingSphere()}),e.userData.terrainProfile=o.version}var Kl={_broot:0,_bmeta:3,_sroot:6,_smeta:9,_leaf_pivot:12,_leaf_axis:15,_leaf_seed:18},Xl=new Map,Yl=(e,t)=>!!(e.attributes[t]||e.userData.treeRows&&t in Kl);function zm(e,t){let o=e.attributes[t],n=e.userData.treeRows;if(o)return o;if(!n||!(t in Kl))return null;let r=Kl[t],{rows:s,ids:a}=n,i=(d,x)=>s[a.getX(d)*20+r+x];return{count:a.count,getX:d=>i(d,0),getY:d=>i(d,1),getZ:d=>i(d,2)}}function Lm(e,t,o){if(Xl.get(t)?.rows!==o){let r=Math.ceil(o.length/4/1024),s=new Float32Array(1024*r*4);s.set(o);let a=new ko(s,1024,r,tn,xs);a.magFilter=a.minFilter=bo,a.needsUpdate=!0,Xl.set(t,{rows:o,uniforms:{uTreeTab:{value:a},uTreeTabW:{value:1024}}})}e.userData.treeTable=t,e.userData.treeRows={rows:o,ids:e.attributes._tree_id}}var Zl=e=>e.userData.treeRows?Xl.get(e.userData.treeTable).uniforms:null;var Ql=[0,2,3,0,3,4,0,4,1,0,6,5,0,7,6,0,1,7],Px=[0,3,4,0,4,1,0,7,6,0,1,7],Cx=[0,3,1,0,1,6],Jl=.72,jo=[Ql,Px,Cx],pn=Ql.length,Tm=pn/3;function Rm(e,t){let o=0,n=e.length*Tm;for(;o<n;){let r=o+n>>1;e[r/Tm|0]>t?n=r:o=r+1}return o*3}function Am(e,t,o){let n=e.index.array,r=n.length/pn;if(!r||r>65536||!Number.isInteger(r))return null;let s=new Uint32Array(r),a=new Float32Array(r);for(let v=0;v<r;v++){let S=v*pn,y=n[S];for(let f=1;f<pn;f++)if(n[S+f]!==y+Ql[f])return null;let w=Math.min(4095,Math.max(0,t(y)*4096|0));s[v]=w<<16|v}s.sort();for(let v=0;v<r;v++)a[v]=t(n[(s[v]&65535)*pn]);let i=Rm(a,o),d=i/pn,x=[],h=0,c=Math.ceil(d*Jl),u=v=>v===2?c:d;jo.forEach((v,S)=>{x.push(h),h+=u(S)*v.length});let l=new n.constructor(h);for(let v=0;v<d;v++){let S=n[(s[v]&65535)*pn];jo.forEach((y,w)=>{if(v<u(w))for(let f=0;f<y.length;f++)l[x[w]+v*y.length+f]=S+y[f]})}return e.setIndex(new e.index.constructor(l,1)),{split:i,seeds:a,at:x,lasts:c}}function e0(e,{split:t,seeds:o,at:n,lasts:r},s,a,i){let d=Rm(o,s)/pn,x=i?2:Math.min(2,Math.floor(a)),h=jo[x].length,c=x<2&&d*pn===t?Math.floor(d*(a-x)):0;x===2?e.setDrawRange(n[2],Math.min(d,r)*h):e.setDrawRange(n[x]+c*h,(d-c)*h+(c?Math.min(c,x===1?r:c)*jo[x+1].length:0))}var{sin:sr,cos:Js,min:ti,max:$r,abs:n0,hypot:oi,PI:Dm,exp:Fx,log:Yw,floor:Bm,round:La}=Math,ni=(e,t=0,o=1)=>ti(o,$r(t,e)),hn=(e,t,o)=>e+(t-e)*o,t0=1/2048,o0=[[7,9],[6,8],[6,8]],Hm=[.165,.285],Ix=e=>()=>{e=e+1831565813|0;let t=Math.imul(e^e>>>15,1|e);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296},Ta=(e,t)=>[e[1]*t[2]-e[2]*t[1],e[2]*t[0]-e[0]*t[2],e[0]*t[1]-e[1]*t[0]],Ra=(e,t)=>e[0]*t[0]+e[1]*t[1]+e[2]*t[2],Gt=e=>{let t=oi(e[0],e[1],e[2])||1;return[e[0]/t,e[1]/t,e[2]/t]};function Nm(e,t){let o=new DataView(t).getUint32(0,!0),n=JSON.parse(new TextDecoder().decode(new Uint8Array(t,4,o))),r=new Uint8Array(n.points*8),s=new Uint8Array(n.chains*8);e.decodeVertexBuffer(r,n.points,8,new Uint8Array(t,4+o,n.a)),e.decodeVertexBuffer(s,n.chains,8,new Uint8Array(t,4+o+n.a,n.b));let a=new Int16Array(r.buffer),i=new Uint16Array(s.buffer),d=[],x=0;for(let h=0;h<n.chains;h++){let c=[];for(let u=0;u<i[h*4];u++,x++)c.push([a[x*4]*t0+rn[0]+1.5,a[x*4+1]*t0+rn[1]+9,a[x*4+2]*t0+rn[2],.001*Fx(a[x*4+3]/4096)]);d.push({P:c,row:i[h*4+1],leafy:i[h*4+2]>0,hand:i[h*4+2]-1,lobe:i[h*4+3]})}return{lobes:n.lobes,rows:n.rows,chains:d}}var Vr=Gt([.84,.242,.485]);function qx(e,t,o,n,r){let s=Ix(n*7919+17),a=e.P,i=a.length,d=a[i-1],x=l=>{let v=ti(l*(i-1),i-1.001),S=Bm(v);return[0,1,2].map(y=>hn(a[S][y],a[S+1][y],v-S))},h=s()<.5?1:-1,c=Gt([(d[0]-t[0])/t[3]**2,(d[1]-t[1])/t[4]**2,(d[2]-t[2])/t[5]**2]),u=hn(.82,1.18,s());for(let l=0;l<3;l++){let v=l>0,S=o0[l][0]+Bm(s()*(o0[l][1]-o0[l][0]+1)),y=v?hn(.16,.44,s())+.3*(l-1):.3,w=x(y),f=v?w:x(.7),g=v?d:x(1),m=Gt([0,1,2].map(A=>(f[A]-o[A])/o[3])),b=Gt([0,1,2].map(A=>m[A]*.7+c[A]*.7)),_=Gt([0,1,2].map(A=>b[A]+Vr[A]*.22+(A===1?.42:0)+(s()-.5)*.5)),E=Gt([0,1,2].map(A=>g[A]-w[A])),M=[0,1,2].map(A=>E[A]*(v?.35:1)+b[A]*.25+(A===1?-.42:0)+(A===0?.16:0)),k=(A=>{let T=Ra(A,_);return Gt(A.map((W,B)=>W-_[B]*T))})(M),p=Ta(_,k),L=v?Gt(k.map((A,T)=>A*.55+p[T]*h*(l===1?.85:-.85))):k,R=Ta(_,L);for(let A=0;A<S;A++){let T=A===S-1,W=A/(S-1),B=T?0:A%2?1:-1,N=v?(W-.5)*2.1:B*hn(1.02,.52,W),I=v?w.map((F,Z)=>F+L[Z]*.035*s()):x(hn(y,1,W)),O=(s()-.5)*.75,C=Js(N+(s()-.5)*.26),U=sr(N+(s()-.5)*.26),$=Gt([0,1,2].map(F=>L[F]*C+R[F]*U+_[F]*(.04+.1*s())+(F===1?-.16:0))),V=[0,1,2].map(F=>_[F]-R[F]*(B*.12+O)+(s()-.5)*.22),H=Ra(V,$),D=Gt(V.map((F,Z)=>F-$[Z]*H));r({at:I,axis:$,normal:D,long:hn(Hm[0],Hm[1],s())*u*(T?1.15:1-.16*n0(W-.45)),wide:hn(.28,.37,s()),seed:s(),bend:hn(.15,.6,s()),fold:hn(.06,.26,s()),out:b,mid:f})}}}var ei=Gt([Vr[0],Vr[1]+.75,Vr[2]]),Gx=(e,t)=>{let o=9;for(let n of t)o=ti(o,oi((e[0]-n[0])/n[3],(e[1]-n[1])/n[4],(e[2]-n[2])/n[5]));return ni((.9-o)/.34)},Ux=(e,t,o)=>{let n=[(e[0]-t[0])/t[3],(e[1]-t[1])/t[4],(e[2]-t[2])/t[5]],r=o?[0,1,2].map(s=>(e[s]-o[s])/o[3]):[0,0,0];return ni(Ra(n,ei)*.85+Ra(r,ei)*.72,-1,1)},r0=Gt([-.7,.7,-.1]),Vx=(e,t)=>ni(Ra([0,1,2].map(o=>(e[o]-t[o])/t[o+3]),r0),-1,1),$x=(e,t)=>La((t*.5+.5)*255)*4+e,vn={along:[0,1,.12,.4,.74,.12,.4,.74,.04,.25,.58,.88,.04,.25,.58,.88],across:[0,0,-.62,-1,-.64,.62,1,.64,-.36,-.9,-.9,-.36,.36,.9,.9,.36]};function jx(e,t){let o=[];for(let n of e)if(n.leafy){let r=o[n.hand]||={s:[0,0,0],n:0,tips:[],lobe:t[n.lobe]},s=n.P.at(-1);for(let a=0;a<3;a++)r.s[a]+=s[a];r.n++,r.tips.push(s)}return o.map(n=>{let r=n.s.map(d=>d/n.n),s=n.lobe,a=Gt([0,1,2].map(d=>(r[d]-s[d])/s[d+3]**2)),i=.3;for(let d of n.tips)i=$r(i,oi(d[0]-r[0],d[1]-r[1],d[2]-r[2]));return[...r.map((d,x)=>d-a[x]*.22*i-(x===1?.06:0)),i+.06]})}function Kx({chains:e,lobes:t,rows:o},n=1){let r=[],s=jx(e,t);e.forEach((S,y)=>{S.leafy&&qx(S,t[S.lobe],s[S.hand],y,w=>{w.seed<=n&&r.push({...w,row:S.row,lobe:t[S.lobe],hand:s[S.hand]})})});let a=r.length,i=jo[0],d=vn.along.length,x=new Float32Array(a*d*3),h=new Int8Array(a*d*4),c=new Uint16Array(a*d*2),u=new Uint16Array(a*d),l=new Uint32Array(a*i.length),v=new Float32Array((o.length+a)*20);return o.forEach((S,y)=>v.set(S,y*20)),r.forEach((S,y)=>{let{at:w,axis:f,normal:g,long:m,wide:b,bend:_,fold:E}=S,M=Ta(f,g),z=o.length+y,k=z*20,p=Gx(S.mid,t);v.set(o[S.row],k),v.set(w,k+12),v.set(f,k+15),v[k+18]=S.seed,v[k+19]=$x($r(-1,Ux(S.mid,S.lobe,S.hand)-.95*p),$r(-1,Vx(S.mid,S.lobe)-.55*p));for(let L=0;L<d;L++){let R=y*d+L,A=vn.along[L],T=vn.across[L],W=_*A,B=Js(W),N=sr(W),I=m*b*n0(T),O=Math.sign(T);for(let C=0;C<3;C++)x[R*3+C]=w[C]+m*A*(f[C]*B-g[C]*N*.55)+M[C]*O*I*Js(E)+g[C]*I*sr(E),h[R*4+C]=La(ni((g[C]*B+f[C]*N)*.94-M[C]*O*sr(E),-1,1)*127);c[R*2]=La((T*.5+.5)*65535),c[R*2+1]=La(A*65535),u[R]=z}for(let L=0;L<i.length;L++)l[y*i.length+L]=y*d+i[L]}),{n:a,position:x,normal:h,uv:c,id:u,index:l,table:v}}function Xx({chains:e},t=!1){let o=[],n=[],r=[],s=[],a=[],i=[],d=[],x=[],h=0;for(let c of e){let u=c.P[0][3],l=t?u>.1?9:u>.045?6:u>.016?4:3:u>.1?14:u>.045?9:u>.016?6:3,v=t&&c.leafy?[c.P[0],c.P.at(-1)]:c.P,S=v.length,y=null,w=0;for(let f=0;f<S;f++){let g=v[$r(0,f-1)],m=v[ti(S-1,f+1)],b=Gt([m[0]-g[0],m[1]-g[1],m[2]-g[2]]);y||(y=n0(b[1])<.9?[0,1,0]:[1,0,0]);let _=Gt(Ta(b,y)),E=Ta(_,b);y=E,f&&(w+=oi(v[f][0]-v[f-1][0],v[f][1]-v[f-1][1],v[f][2]-v[f-1][2]));for(let M=0;M<=l;M++){let z=M/l*2*Dm,k=Js(z),p=sr(z),L=v[f][3]*(u>.045?1+.07*sr(3*z+w*1.7)+.05*sr(5*z-w*2.3):1);for(let R=0;R<3;R++){let A=_[R]*k+E[R]*p;o.push(v[f][R]+A*L),n.push(La(A*127))}n.push(0),r.push(M/l*2*Dm*$r(.05,u)*.97,w*.16),s.push(c.row),a.push(v[f][3]),i.push(36+k*u,9.6+w*1.05+c.row*1.3,p*u)}if(f)for(let M=0;M<l;M++){let z=h+(f-1)*(l+1)+M,k=z+l+1,p=[z,z+1,k,k,z+1,k+1];d.push(...p),u>.02&&x.push(...p)}}h+=S*(l+1)}return{position:Float32Array.from(o),normal:Int8Array.from(n),uv:Float32Array.from(r),id:Uint16Array.from(s),girth:Float32Array.from(a),grain:Float32Array.from(i),near:Uint32Array.from(d),far:Uint32Array.from(x)}}function Wm(e,{keep:t,phone:o}){let n=Kx(e,t),r=Xx(e,o),s=new qe,a=new qe,i=(d,x,h,c,u=!1)=>d.setAttribute(x,new we(h,c,u));i(s,"position",r.position,3),i(s,"normal",r.normal,4,!0),i(s,"uv",r.uv,2),i(s,"_tree_id",r.id,1),i(s,"_girth",r.girth,1),i(s,"color",Uint8Array.from({length:r.girth.length*4},(d,x)=>x%4===3?255:D1[x%4]*255*B1(r.position[(x>>2)*3+1])),4,!0),i(s,"_grain",r.grain,3),s.setIndex(new we(r.near,1)),i(a,"position",n.position,3),i(a,"normal",n.normal,4,!0),i(a,"uv",n.uv,2,!0),i(a,"_tree_id",n.id,1),a.setIndex(new we(n.index,1));for(let d of[s,a])Lm(d,"crown",n.table),d.computeBoundingBox(),d.computeBoundingSphere();return{wood:s,leaf:a,far:new we(r.far,1),box:new et(new j(...rn)).union(s.boundingBox).union(a.boundingBox),leaves:n.n}}var a0=e=>`vec3(${e.map(t=>t.toFixed(4))})`,jr={full:-.015,phone:-.05,view:-.1},Yx=[[.1,10.1,.62],[1.2,9.05,.6],[1.75,10.3,.56],[-.8,9.15,.56],[.85,8,.56]],s0=`float crownPatch(vec3 p){ return clamp(.5+.30*sin(1.15*p.x+.70*p.y+1.3*sin(.80*p.z+.50*p.y))+.30*sin(1.40*p.z-.90*p.y+1.1*sin(.90*p.x+2.)),0.,1.); }
`,Om=s0+`
float crownTurn=0.; vec2 crownFrom=vec2(.8665,.4992);
float crownUnderSun(vec3 sun,float clump,float sky){
  crownTurn=1.-smoothstep(.20,.90,dot(sun,${a0(Vr)})); crownFrom=normalize(sun.xz+vec2(1e-4,0.)); if(crownTurn<=0.) return clump;
  vec3 key=normalize(sun+vec3(0.,.75,0.)); vec2 by=vec2(dot(key,${a0(ei)}),dot(key,${a0(r0)}));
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
  ${Yx.map(([e,t,o])=>`{ vec2 q=(at-vec2(${e.toFixed(2)},${t.toFixed(2)}))/${o.toFixed(2)}; q=vec2(.82*q.x-.57*q.y,1.5*(.57*q.x+.82*q.y)); best=min(best,dot(q,q)); }`).join(`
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
`,Pm=`
vec3 crownTone(vec3 belly,float lit,float patch_){

  vec3 c=mix(mix(vec3(.0050,.0135,.0095),belly,smoothstep(-.90,-.66,lit)),mix(vec3(.050,.106,.043),vec3(.096,.116,.026),smoothstep(-.24,-.10,lit)),smoothstep(-.38,-.24,lit));
  c=mix(c,vec3(.268,.290,.044),smoothstep(-.02,.12,lit));

  float high=lit+.30*(patch_-.5);
  c=mix(c,vec3(.322,.376,.054),smoothstep(.34,.44,high)); c=mix(c,vec3(.462,.444,.060),smoothstep(.70,.80,high)); c=mix(c,vec3(.575,.540,.110),smoothstep(1.02,1.14,high));
  return c*mix(vec3(1.),mix(vec3(.80,.98,1.10),vec3(1.10,1.,.90),patch_),smoothstep(-.10,.20,lit));
}
`;var Kr=[2,0,8,3,2,9,4,3,10,1,4,11,0,5,12,5,6,13,6,7,14,7,1,15],Cm=4.5,Fm=2600,ri=Kr.reduce((e,t,o)=>{if(o%3||o>=12)return e;let[n,r,s]=Kr.slice(o,o+3),a=i=>((i[n]+i[r])/2/i[s]).toFixed(4);return e.push(`${a(vn.across)},${a(vn.along)}`),e},[]);function Zx(e,t,o,n){let r=e.length/3,s=[],a=new Uint32Array(33),i=o,d=x=>{let h=e[x*3]-t.x,c=e[x*3+1]-t.y,u=e[x*3+2]-t.z;return h*h+c*c+u*u};for(let x=0;x<r;x++){let h=Math.sqrt(d(x))/o;h<1&&a[Math.floor(h*32)+1]++}for(let x=1,h=0;x<33;x++){if(h+a[x]>n){i=o*(x-1+(n-h)/a[x])/32;break}h+=a[x]}for(let x=0;x<r&&s.length<n;x++)d(x)<i*i&&s.push(x);return s.reach=i,s}var i0={value:0},Im=`uniform float uLeafRim;
vec3 leafRim(int id,vec3 p,vec3 at,vec3 axis){
  int c=id&15; if(c<8) return p;
  c&=3; vec2 k=c==0?vec2(${ri[0]}):c==1?vec2(${ri[1]}):c==2?vec2(${ri[2]}):vec2(${ri[3]});
  k=mix(k,vec2(1.),1.-smoothstep(.6,1.,distance(at,cameraPosition)/max(uLeafRim,.01)));
  vec3 v=p-at, a=axis*dot(v,axis); return at+a*k.y+(v-a)*k.x;
}
`;function qm(e,t=i0){let o=e.geometry,n=vn.along.length,{rows:r,ids:s}=o.userData.treeRows,a=s.count/n,i=new Float32Array(a*3);for(let v=0;v<a;v++){let S=s.getX(v*n)*20+12;for(let y=0;y<3;y++)i[v*3+y]=r[S+y]}let d=new qe,x=new we(new Uint32Array(Fm*Kr.length),1);Object.assign(d.attributes,o.attributes),d.userData={...o.userData,dynamic:!0},d.setIndex(x),d.boundingSphere=o.boundingSphere,d.boundingBox=o.boundingBox,d.setDrawRange(0,0);let h=new Re(d,e.material),c=new j,u=new j(1e6,0,0);h.name="leaf rims",h.visible=!1,h.castShadow=!1,h.receiveShadow=e.receiveShadow,h.renderOrder=e.renderOrder,e.add(h);let l=0;return{mesh:h,update(v){if(e.worldToLocal(c.copy(v.position)),c.distanceTo(d.boundingSphere.center)>d.boundingSphere.radius+Cm){h.visible=!1,u.x=1e6,t.value=0;return}let S=u.x===1e6;if(c.distanceToSquared(u)<.04){t.value+=(l-t.value)*(l<t.value?1:.1);return}u.copy(c);let y=Zx(i,c,Cm,Fm),w=x.array,f=0;for(let g of y)for(let m of Kr)w[f++]=g*n+m;l=y.reach-.2,t.value=S?l:Math.min(l,t.value+.1*Math.max(0,l-t.value)),d.setDrawRange(0,f),h.visible=f>0,x.clearUpdateRanges(),x.addUpdateRange(0,f),x.needsUpdate=!0}}}var Aa=e=>{let t=String(+e.toFixed(4));return t.includes(".")?t:t+"."},Da={from:.1,leaves:.78,light:.7,first:.18};var n4=[[-.37,.78,.5],[-1.12,.98,.48],[-.72,.78,.44]].map(([e,t,o])=>[Math.cos(t)*Math.cos(e),Math.sin(t),Math.cos(t)*Math.sin(e),o]),Gm=`float inUnder(){ float hem=8.1-cameraPosition.y; return smoothstep(.10,.21,hem/length(vec3(cameraPosition.x-30.2,hem,cameraPosition.z+3.))); }
`,Um=Gm+`
float leafUnder(vec3 at){
  float steep=smoothstep(${Aa(Da.from)},${Aa(Da.leaves)},normalize(at-cameraPosition).y)*inUnder();
  return 1.-.24*steep*(1.-smoothstep(7.5,8.9,at.y));
}
`,Vm=`float crownThrough(float thin,float shell,float clump,float sky,float stroke,float r2){ return clamp(.50*thin+.34*shell+.26*clump+.14*sky+.80*(stroke-.5)+.07*(r2-.5)-.02,0.,1.); }
`,$m=Gm+`
vec3 crownUnder(vec3 col,float value,float up,float through_,float r1,float r2){
  float in_=inUnder(), steep=smoothstep(${Aa(Da.from)},${Aa(Da.light)},up)*in_;
  vec3 lit=mix(vec3(.0085,.0260,.0165),mix(vec3(.040,.104,.040),vec3(.092,.126,.022),smoothstep(.36,.42,through_)),smoothstep(.22,.30,through_)); lit=mix(lit,vec3(.262,.318,.046),smoothstep(.46,.60,through_))*(.90+.20*r1);
  col=mix(col,max(col,lit),mix(${Aa(Da.first)}*in_,1.,steep)*(1.-smoothstep(.30,.70,value)));
  return mix(col,vec3(.285,.360,.052)*(.86+.28*r2),.88*steep*smoothstep(.42,.80,value));
}
`;var Xr={shade:[30,84,74],middle:[92,160,66],lit:[208,214,84],much:[.6,.55],lift:.14},l0=e=>{let t=e.map(n=>((n/255+.055)/1.055)**2.4),o=.2126*t[0]+.7152*t[1]+.0722*t[2];return`vec3(${t.map(n=>(n/o).toFixed(4))})`},jm=`varying vec4 vLeafShade, vLeafThrough, vLeafOwn, vLeafLie;
`,Qx=`uniform vec3 uCanopyC[6]; uniform vec3 uCanopyR[6]; uniform vec3 uCanopyRight; uniform vec3 uCanopyDepth;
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
`,c0="near=1.-smoothstep(14.,56.,away)",Jx=e=>typeof e=="number"?e.toFixed(3):e,f0=(e,t)=>`{
  vec3 at=_leaf_pivot, turned=inverseTransformDirection(normalize(transformedNormal),viewMatrix);
  vec3 sunDir=normalize(mix(vec3(.840,.242,.485),uOilSun,uOilLive)), key=normalize(sunDir+vec3(0.,.6,0.)), way=normalize(at-cameraPosition);
  float seed=_leaf_seed, r1=fract(seed*13.37), r2=fract(seed*47.11+.31), away=distance(at,cameraPosition), ${c0}, against=smoothstep(.30,.88,dot(way,sunDir));

  float both=treeRow(4).w, step_=floor((both+2.)*.25), clump=both-4.*step_, sky=step_/127.5-1.;
  clump=crownUnderSun(sunDir,clump,sky);

  float side=dot(normalize(at-vec3(uTreeC.x,uTreeBase+.72*uTreeH,uTreeC.y)),normalize(sunDir+vec3(0.,.8,0.)));
  float shell=1.,fine=0.,back=0.,skin=0.,skyFace=smoothstep(-.57,.63,turned.y); vec4 paint=textureLod(uGardenBrush,vec2(at.x+.48*at.z,at.y-.31*at.z)*.24,1.);
  if(near>0.||against>0.) shell=pow(canopyTransmission(at,sunDir),.7);
  if(near>0.) {
    float facing=clamp(dot(turned,key)*.5+.5,0.,1.);
    fine=near*(.40*(facing-.5)+.24*(shell-.5)+.12*(skyFace-.5)+.10*(paint.r-.5)+.07*(r1-.5)+.13*smoothstep(.20,.62,way.y)+(${Jx(e)})+(.26*near*near-.10)*crownTurn);
    back=near*smoothstep(.02,.50,dot(turned,way)); skin=canopySkin(at)*skyFace*skyFace*(.3+1.4*r1);
  }
  vLeafShade=vec4(crownBelly(at,side,clump,sky,r2),crownLit(at,side,clump,r2,fine));
  float thin=way.y>-.2||against>0.?crownThin(at,way):0.;
  vLeafThrough=vec4(near>0.&&way.y>-.2?min(crownThrough(thin,shell,clump,sky,paint.r,r2),1.-.58*crownHold(at)):0.,way.y,clamp(smoothstep(-.10,1.02,thin)+.42*(paint.r-.5)+.30*(r2-.5)+.36*clump,0.,1.),against);
  vLeafOwn=vec4(uv.x*2.-1.,uv.y,.5+seed+2.*crownFound(at,r1)+4.*floor(crownPatch(at)*15.99),treeGust(at,0.));
  vLeafLie=vec4(back,near,skin,1.);
${t?`  if(away<80.) vLeafLie.w=pointShadeFast(vShCoord.xyz/vShCoord.w);      // (past it the painting has it)
`:""}}
`,e3=e=>`{
  float across=vLeafOwn.x, along=vLeafOwn.y, step_=floor(vLeafOwn.z*.25), patch_=step_/15., of_=vLeafOwn.z-4.*step_, found=step(2.,of_), seed=of_-2.*found-.5, near=vLeafLie.y, r1=fract(seed*13.37), r2=fract(seed*47.11+.31), r3=fract(seed*91.7+.13), px=max(fwidth(along),.0005), lit=vLeafShade.w;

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
  col*=mix(vec3(1.),mix(vec3(.98,.98,1.5),vec3(1.02,.965,2.3),smoothstep(.17,.30,level)),uLeafGold*smoothstep(.05,.12,level));
  if(uLeafDusk>0.) { vec3 blue=mix(vec3(.26,1.16,1.12),vec3(.40,1.17,.74),smoothstep(.015,.12,level)); blue=mix(blue,vec3(1.02,.95,1.25),.7*step(.89,r1)*smoothstep(.06,.16,level)); col=mix(col,level*blue,uLeafDusk*.92); }

  if(uLeafDay>0.) { float l=dot(col,vec3(.2126,.7152,.0722)); vec3 film=mix(mix(${l0(Xr.shade)},${l0(Xr.middle)},smoothstep(.055,.13,l)),${l0(Xr.lit)},smoothstep(.16,.30,l)); col=mix(col,l*film,uLeafDay*mix(${Xr.much[0].toFixed(2)},${Xr.much[1].toFixed(2)},smoothstep(.07,.20,l)))*(1.+${Xr.lift.toFixed(2)}*uLeafDay*smoothstep(.10,.28,l)); }
  outgoingLight=col;
}
`;function Km(e,{volume:t,sun:o,live:n,points:r,read:s,asked:a}){Object.assign(e.uniforms,{uLeafRim:i0,uLeafDusk:Lt,uLeafGold:Ms,uLeafDay:Es,uOilSun:o,uOilLive:n,uCanopyC:t.centers,uCanopyR:t.radii,uCanopyRight:t.right,uCanopyDepth:t.depth}),e.vertexShader=(r?`#define SHADE_AT_POINTS
`:"")+`uniform vec3 uOilSun; uniform float uOilLive; uniform sampler2D uGardenBrush;
`+jm+Qx+Om+Um+Vm+Im+(r?a:"")+e.vertexShader.replace("1.06 * uLeafScale *",()=>"1.06 * uLeafScale * leafUnder(_leaf_pivot) *").replace("(wpos-_leaf_pivot)",()=>"(leafRim(gl_VertexID,wpos,_leaf_pivot,_leaf_axis)-_leaf_pivot)").replace("#include <project_vertex>",()=>f0(r?jr.phone:jr.full,r)+`
#include <project_vertex>`),e.fragmentShader=(r?"":`#define LEAF_NEAR
`)+`uniform float uLeafDusk, uLeafGold, uLeafDay;
`+(r?"":s)+jm+Pm+$m+e.fragmentShader.replace("#include <opaque_fragment>",()=>e3(r)+`
#include <opaque_fragment>`)}var Ut=512,t3={oak:{ground:"92,79,70",tones:["52,42,36","72,60,52","92,79,70","116,101,89","134,117,103","106,95,92","120,95,72"],knots:[[104,98,15],[432,268,12],[72,384,10]],cracks:[[330,44,300],[390,118,190],[250,168,250],[110,282,240],[330,414,260]]},timber:{ground:"165,140,101",tones:["138,117,83","153,130,93","165,140,101","173,147,107","157,136,99","180,153,112","146,127,92"],knots:[],cracks:[],worn:46,bare:["212,168,121","198,156,112","224,184,138","118,96,68"]}},o3=[[150,150,330,7,15,.3],[560,90,250,2,4.5,.42],[1700,40,170,.6,1.5,.55]],Xm=e=>e-Ut*Math.round(e/Ut);function n3(e,t){let{ground:o,tones:n,knots:r,cracks:s,worn:a=0,bare:i}=t3[t],d=756,x=()=>(d=Math.imul(d,1664525)+1013904223>>>0)/4294967296,h=(l,v)=>l+(v-l)*x(),c=(l,v)=>{let S=v;for(let[y,w,f]of r){let g=Xm(l-y)/(f*3.4),m=Xm(v-w);S+=Math.sign(m||1)*f*1.05*Math.exp(-g*g)*Math.exp(-Math.abs(m)/(f*1.7))}return S},u=(l,v,S)=>{for(let y of[-Ut,0,Ut])for(let w of[-Ut,0,Ut])if(!(l.every(([f,g])=>f+y<-20||g+w<-20)||l.every(([f])=>f+y>Ut+20)||l.every(([,f])=>f+w>Ut+20))){e.beginPath(),l.forEach(([f,g],m)=>e.lineTo(f+y,g+w-v(m)/2));for(let f=l.length-1;f>=0;f--)e.lineTo(l[f][0]+y,l[f][1]+w+v(f)/2*S);e.fill()}};e.fillStyle=`rgb(${o})`,e.fillRect(0,0,Ut,Ut);for(let[l,v,S,y,w,f]of o3)for(let g=0;g<l;g++){let m=x()*Ut,b=x()*Ut,_=h(v,S),E=h(y,w),M=(x()-.5)*5,z=9;e.fillStyle=`rgba(${n[Math.floor(x()*n.length)]},${(f*h(.55,1)).toFixed(2)})`,u(Array.from({length:z+1},(k,p)=>{let L=m+(p/z-.5)*_;return[L,c(L,b+M*(p/z-.5))]}),k=>E*Math.sin(Math.PI*(.06+.88*k/z))**.6,1)}for(let l=0;l<a;l++){let v=x()*Ut,S=x()*Ut,y=h(40,120),w=h(3,14);for(let f=0;f<26;f++){let g=x()+x()-1,m=x()+x()-1,b=h(10,62)*(1-.5*Math.abs(m)),_=h(.5,1.7),E=v+g*y,M=S+m*w;e.fillStyle=`rgba(${i[Math.floor(x()*i.length)]},${h(.35,.8).toFixed(2)})`,u(Array.from({length:6},(z,k)=>[E+(k/5-.5)*b,M+(x()-.5)*.7]),z=>_*Math.sin(Math.PI*(.08+.84*z/5)),1)}}for(let[l,v,S]of r)for(let y=5;y>0;y--)e.fillStyle=y>1?"rgba(52,41,35,.26)":"rgba(38,30,26,.6)",e.beginPath(),e.ellipse(l+y*.4,v,S*y*.22,S*y*.135,.06,0,7),e.fill();e.fillStyle="rgba(34,27,24,.86)";for(let[l,v,S]of s){let y=0,w=26,f=Array.from({length:w+1},(m,b)=>{let _=l+(b/w-.5)*S;return x()<.34&&(y+=(x()-.5)*3.4),[_,c(_,v+y+(b/w-.5)*9)]}),g=f.map((m,b)=>Math.max(.35,Math.sin(Math.PI*b/w)*h(.8,2.5)));u(f,m=>g[m],1)}}var u0={};function Ym(e){if(u0[e])return u0[e];let t=document.createElement("canvas");t.width=t.height=Ut,n3(t.getContext("2d"),e);let o=u0[e]=new Bf(t);return o.name="painted "+e,o.wrapS=o.wrapT=hf,o.colorSpace=So,o}var Be={keep:.8,least:.4,own:1.14,near:17,far:26,middle:[30.5,9.6,-3],round:[8,13],deep:[4.2,2.2],grown:.08,edge:[.03,.2],clear:[.07,.19]},r3=[...jo[0],...Kr],a3=[0,9,13,9,14,13,9,10,14,10,15,14,10,11,15,11,1,15],s3=[r3,a3,jo[1],jo[2]],Ba=12,eo=256,_t=e=>{let t=String(e);return t.includes(".")?t:t+"."},m0=e=>{let t=e>>2,o=t%(eo/2)*2+(e&1);return(Math.floor(t/(eo/2))*2+(e>>1&1))*eo+o},i3=`ivec2(((i>>2)%${eo/2})*2+(i&1),((i>>2)/${eo/2})*2+((i>>1)&1))`,Ha=(e,t,o)=>{let n=Math.min(Math.max((o-e)/(t-e),0),1);return n*n*(3-2*n)},l3=`uniform vec3 uLeafView;
float leafSize(vec3 at,float seed,vec3 eye){
  float share=mix(uLeafView.x,${_t(Be.least)},smoothstep(uLeafView.y,uLeafView.z,distance(at,eye))), more=(share-${_t(Be.least)})/${_t(+(Be.keep-Be.least).toFixed(3))};
  return mix(uLeafScale,${_t(Be.own)},more)*(seed<${_t(Be.least)}?1.:clamp((share-seed)/${_t(Be.grown)},0.,1.));
}
`;function c3(e){let t=Math.max(e-4.6,1.5)+Be.deep[0];return{near:Be.keep+(Be.least-Be.keep)*Ha(Be.near,Be.far,e),from:t,to:t+Be.deep[1]}}var f3=(e,t)=>e.replace(/^[ \t]*#include <(?!common>)[^>]*>/gm,"").replace("#include <common>",()=>kf.common).replace(/\b(attribute|varying) /g,"")+l3+`
layout(location=0) out highp vec4 A; layout(location=1) out highp vec4 B; layout(location=2) out highp vec4 C; layout(location=3) out highp vec4 D;
uniform sampler2D uLeafRest, uLeafWanted; uniform vec3 uLeafEye; uniform float uLeafFirst;
#define cameraPosition uLeafEye
#define inverseTransformDirection(v,m) (v)
void main(){
  ivec2 c=ivec2(gl_FragCoord.xy);

  if(texelFetch(uLeafWanted,c,0).r<.5){ A=B=C=D=vec4(0.); return; }
  _tree_id=uLeafFirst+float(((c.y>>1)*${eo/2}+(c.x>>1))*4+(c.y&1)*2+(c.x&1)); vec2 uv=vec2(.5); vec4 rest=texelFetch(uLeafRest,c,0);
  vec3 pivot=_leaf_pivot, anchor=treeAnchor(pivot); mat3 m=trunkRotation(anchor.y)*boughRotation()*shootRotation()*leafMotion(); vec3 now=moveTrunk(moveBranch(pivot),anchor), transformedNormal=m*rest.xyz;
  float w=.5*sqrt(max(.04,1.+m[0][0]+m[1][1]+m[2][2])), size=1.06*leafSize(pivot,_leaf_seed,uLeafEye)*leafUnder(pivot);

  float front=(mix(uLeafView.x,${_t(Be.least)},smoothstep(uLeafView.y,uLeafView.z,distance(pivot,uLeafEye)))-${_t(Be.least)})/${_t(+(Be.keep-Be.least).toFixed(3))};
  size*=mix(1.,smoothstep(${Be.edge.map(_t)},abs(dot(rest.xyz,normalize(uLeafEye-pivot)))),front);

  float half_=(uLeafView.x-${_t(Be.least)})/${_t(+(Be.keep-Be.least).toFixed(3))}, off=4.*half_*(1.-half_)*step(fract(_leaf_seed*91.7),${_t(Be.clear[0])})*smoothstep(.45,.8,canopySkin(pivot));
  now+=off*${_t(Be.clear[1])}*(.5+fract(_leaf_seed*37.3))*normalize(pivot-vec3(${Be.middle.map(_t)}));
  vShCoord=uShMatrix*vec4(now+m*normalize(_leaf_axis)*.12,1.);
${f0(t,!0).replace(/^\{/,"").replace(/\}\s*$/,"")}
  A=vec4(vec3(m[1][2]-m[2][1],m[2][0]-m[0][2],m[0][1]-m[1][0])/(4.*w),w)*sqrt(size); B=vec4(now-pivot,vLeafLie.w); C=vLeafShade;
  D=vec4(vLeafThrough.x,mod(vLeafOwn.z,4.)>2.?-1.-vLeafThrough.z:vLeafThrough.z,vLeafLie.x,floor(clamp(vLeafOwn.w,0.,1.)*63.)+min(vLeafLie.z*.5,.98));
}
`,u3=`#include <common>
#include <fog_pars_vertex>
attribute float _tree_id; varying vec4 vLeafShade, vLeafThrough, vLeafOwn, vLeafLie;
uniform highp sampler2D uLeafRest, uLeafSeat, uLeafA, uLeafB, uLeafC, uLeafD; uniform float uLeafFirst, uOilLive; uniform vec3 uOilSun;
${s0}void main(){
  int i=int(_tree_id-uLeafFirst+.5); ivec2 c=${i3}; vec4 seat=texelFetch(uLeafSeat,c,0), a=texelFetch(uLeafA,c,0), b=texelFetch(uLeafB,c,0), d=texelFetch(uLeafD,c,0);
  vec3 v=position-seat.xyz, to=seat.xyz-cameraPosition; float away=length(to), ${c0}, found=step(d.y,-.5); to/=away;
  vec3 transformed=seat.xyz+b.xyz+v*(a.w*a.w-dot(a.xyz,a.xyz))+2.*(a.xyz*dot(a.xyz,v)+a.w*cross(a.xyz,v));
  vLeafShade=texelFetch(uLeafC,c,0); vLeafThrough=vec4(d.x,to.y,found>.5?-1.-d.y:d.y,smoothstep(.30,.88,dot(to,normalize(mix(vec3(.840,.242,.485),uOilSun,uOilLive)))));
  vLeafOwn=vec4(uv.x*2.-1.,uv.y,.5+seat.w+2.*found+4.*floor(crownPatch(seat.xyz)*15.99),floor(d.w)/63.); vLeafLie=vec4(d.z,near,2.*fract(d.w),b.w);
  vec4 mvPosition=modelViewMatrix*vec4(transformed,1.); gl_Position=projectionMatrix*mvPosition;
  #include <fog_vertex>
}
`,Zm=(e,t,o)=>{let n=new ko(e,t,o,tn,xs);return n.magFilter=n.minFilter=bo,n.needsUpdate=!0,n},d0=new WeakMap;function p0(e){if(d0.has(e))return d0.get(e);let t=m3(e.getContext());return d0.set(e,t),t}function m3(e){if(!(e.getExtension("EXT_color_buffer_float")||e.getExtension("EXT_color_buffer_half_float"))||e.getParameter(e.MAX_DRAW_BUFFERS)<4)return!1;let t=e.getParameter(e.FRAMEBUFFER_BINDING),o=e.getParameter(e.TEXTURE_BINDING_2D),n=e.createFramebuffer(),r=[];e.bindFramebuffer(e.FRAMEBUFFER,n);for(let a=0;a<4;a++){let i=e.createTexture();r.push(i),e.bindTexture(e.TEXTURE_2D,i),e.texStorage2D(e.TEXTURE_2D,1,e.RGBA16F,4,4),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+a,e.TEXTURE_2D,i,0)}let s=e.checkFramebufferStatus(e.FRAMEBUFFER)===e.FRAMEBUFFER_COMPLETE;e.bindFramebuffer(e.FRAMEBUFFER,t),e.bindTexture(e.TEXTURE_2D,o),e.deleteFramebuffer(n);for(let a of r)e.deleteTexture(a);return s}function Qm(e){let t=vn.along.length,o=e.geometry,{rows:n,ids:r}=o.userData.treeRows,s=r.count/t,a=r.getX(0),i=2*Math.ceil(s/(2*eo)),d=new Float32Array(s*4),x=new Float32Array(eo*i*4),h=new Float32Array(eo*i*4),c=Math.ceil(s/Ba),u=new Float32Array(c*4),l=o.attributes.normal;for(let F=0;F<s;F++){let Z=(a+F)*20+12,ne=Math.hypot(l.getX(F*t),l.getY(F*t),l.getZ(F*t))||1,ae=[n[Z],n[Z+1],n[Z+2],n[Z+6]];d.set(ae,F*4),x.set(ae,m0(F)*4),h.set([l.getX(F*t)/ne,l.getY(F*t)/ne,l.getZ(F*t)/ne,0],m0(F)*4)}for(let F=0;F<c;F++){let Z=F*Ba,ne=Math.min(s,Z+Ba),ae=[0,0,0],oe=0;for(let X=Z;X<ne;X++)for(let ee=0;ee<3;ee++)ae[ee]+=d[X*4+ee]/(ne-Z);for(let X=Z;X<ne;X++)oe=Math.max(oe,Math.hypot(d[X*4]-ae[0],d[X*4+1]-ae[1],d[X*4+2]-ae[2]));u.set([...ae,oe+.45],F*4)}let v=new Uint8Array(eo*i).fill(255),S=new ko(v,eo,i,xf,Go);S.needsUpdate=!0;let y=new qe,w=new we(new Uint32Array(s*30),1);for(let F of["position","uv","_tree_id"])y.setAttribute(F,o.attributes[F]);y.setIndex(w),y.userData.dynamic=!0,y.boundingSphere=o.boundingSphere,y.boundingBox=o.boundingBox,y.setDrawRange(0,0);let f=new on(eo,i,{count:4,type:Uo,format:tn,minFilter:bo,magFilter:bo,depthBuffer:!1}),[g,m,b,_]=f.textures,E={uLeafRest:{value:Zm(h,eo,i)},uLeafSeat:{value:Zm(x,eo,i)},uLeafWanted:{value:S},uLeafFirst:{value:a},uLeafA:{value:g},uLeafB:{value:m},uLeafC:{value:b},uLeafD:{value:_},uLeafEye:{value:new j},uLeafView:{value:new j}},M=e.material.clone(),z=new Mo,k=new Ef,p=new Re(new Eo(2,2));p.frustumCulled=!1,z.add(p);let L=null,R=!1;M.name="crown view",M.customProgramCacheKey=()=>"crown-view",M.onBeforeCompile=(F,Z)=>{e.material.onBeforeCompile(F,Z);let ne=F.vertexShader.slice(0,F.vertexShader.indexOf("void main() {"));Object.assign(F.uniforms,E),L||=new St({glslVersion:xa,uniforms:F.uniforms,vertexShader:"void main(){ gl_Position=vec4(position.xy,0.,1.); }",fragmentShader:f3(ne,`mix(${_t(jr.phone)},${_t(jr.view)},(uLeafView.x-${_t(Be.least)})/${_t(+(Be.keep-Be.least).toFixed(3))})`),depthTest:!1,depthWrite:!1,blending:cf}),p.material=L,F.vertexShader=u3,F.fragmentShader=`#define LEAF_NEAR
`+F.fragmentShader};let A=new Re(y,M);A.name="crown view",A.visible=!1,A.castShadow=!1,A.renderOrder=e.renderOrder,e.add(A);let T=new j,W=new j(1e6,0,0),B=new j,N=new j,I=new Float32Array(c),O=new Uint32Array(c),C=new Uint32Array(66),U=new ot,$=new Ee,V={mesh:A,paper:f,uniforms:E,on:!1,leaves:0,built:0,update:D};function H(F){if(!L)return;let Z=F.getRenderTarget(),ne=F.autoClear;F.getViewport(U),F.getSize($),F.autoClear=!1;try{F.setRenderTarget(f),F.render(z,k),R=!0}finally{F.setRenderTarget(Z),F.autoClear=ne}}function D(F,Z){e.worldToLocal(T.copy(F.position));let[ne,ae,oe]=Be.middle,X=Math.hypot(T.x-ne,T.y-ae,T.z-oe),ee=c3(X);if(V.on=!!L&&X<Be.far,E.uLeafEye.value.copy(T),E.uLeafView.value.set(ee.near,ee.from,ee.to),R||H(Z),!V.on)return W.x=1e6,!1;F.getWorldDirection(B);let fe=F.projectionMatrix.elements,Q=fe[5]+7*fe[0];if(T.distanceToSquared(W)<.06&&B.dot(N)>.9962&&Q===V.lens)return V.leaves&&H(Z),!0;W.copy(T),N.copy(B),V.lens=Q,V.built++,F.updateMatrixWorld();let te=F.matrixWorldInverse.elements,J=[fe[0],fe[5]].map(re=>{let ce=Math.min(Math.atan(1/re)+.157,1.5);return[Math.cos(ce),Math.sin(ce)]}),Y=Math.max(X-6.5,0),ie=64/13,de=0;C.fill(0);for(let re=0;re<c;re++){let ce=u[re*4],Me=u[re*4+1],be=u[re*4+2],We=u[re*4+3],Le=Math.hypot(ce-T.x,Me-T.y,be-T.z);if(I[re]=-1,Le>We+1.2){let ye=Math.abs(te[0]*ce+te[4]*Me+te[8]*be+te[12]),Te=Math.abs(te[1]*ce+te[5]*Me+te[9]*be+te[13]),Ze=-(te[2]*ce+te[6]*Me+te[10]*be+te[14]);if(ye*J[0][0]-Ze*J[0][1]>We||Te*J[1][0]-Ze*J[1][1]>We)continue}let Ae=Math.min(63,Math.max(0,(Le-Y)*ie|0));I[re]=Ae,C[Ae+1]++}for(let re=0;re<64;re++)C[re+1]+=C[re];let ve=C[64];for(let re=0;re<c;re++)I[re]>=0&&(O[C[I[re]]++]=re);let ue=w.array,K=Ha(20,Be.far-.5,X);V.leaves=0,v.fill(0),S.needsUpdate=!0;for(let re=0;re<ve;re++)for(let ce=O[re]*Ba,Me=Math.min(s,ce+Ba);ce<Me;ce++){let be=d[ce*4+3];if(be>ee.near+.03)continue;let We=d[ce*4]-T.x,Le=d[ce*4+1]-T.y,Ae=d[ce*4+2]-T.z,ye=Math.sqrt(We*We+Le*Le+Ae*Ae),Te=ee.near+(Be.least-ee.near)*Ha(ee.from,ee.to,ye-.3);if(be>Te+.012)continue;let Ze=ye+(X-ye)*K,Ve=be/Te,Qe=Ha(14,21,Ze)+Ha(18,30,Ze),Zt=Qe>Ve?Qe-1>Ve?3:2:ye<Be.round[0]+(Be.round[1]-Be.round[0])*Ve?0:1;if(Zt===3&&Ve>Jl&&K>.5)continue;let wt=s3[Zt],zt=ce*t;for(let ro=0;ro<wt.length;ro++)ue[de++]=zt+wt[ro];v[m0(ce)]=255,V.leaves++}return y.setDrawRange(0,de),w.clearUpdateRanges(),w.addUpdateRange(0,de),w.needsUpdate=!0,V.leaves&&H(Z),!0}return V}var Jm=`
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
`;var{sin:ed,cos:h0,tan:v0,abs:x0,min:Na,max:td}=Math,Oe=(e,t,o)=>new j(e,t,o),Pn=.3176,Wa=[[.0149,.0735],[.1634,.0662],[.3711,.1197]].map(([e,t])=>({y:-.1575,z:e,w:t,t:.0605,l:1.0776})),od=[{y:.673,z:-.39,w:.1425,t:.04},{y:.362,z:-.289,w:.1375,t:.039},{y:.106,z:-.208,w:.098,t:.0375}].map((e,t)=>({...e,l:1.063-.004*t})),Bt={x:.8797,w:.065,t:.0665,z0:-.237,y:[-.296,.8125]},Vt={x:.858,w:.051,y:-.2602,t:.0423,z:[-.15,.47]},st={x:.8925,w:.057,t:.0605,top:-.226,foot:-.839,z:[[-.0075,-.373],[.313,.373]],from:-.3},$t={x:.8945,w:.0355,y:-.6145,t:.0585,z:[-.135,.44]},d3=90,p3=An;function nd(e=Oe(1,1,1),t=!1,o=()=>st.foot,n=null){let{piece:r,laid:s,iron:a,bolt:i,mesh:d}=Br(e,t,d3),x=["","seat0","seat1","seat2","slat0","slat1","slat2","upright0","upright1","rail0","rail1","leg0","leg1","leg2","leg3","stretcher0","stretcher1"],h=(w,f,g,m,b,_,E)=>n?.[x[w]]?s(w,f,g,m,n[x[w]],b,_,E):r(w,f,g,m,b,_,E),c=Oe(1,0,0),u=Oe(0,h0(Pn),-ed(Pn));Wa.forEach((w,f)=>h(1+f,Oe(-w.l+.004*f,w.y,w.z),Oe(w.l-.003*f,w.y,w.z),Oe(0,0,1),w.w,w.t,{r:.014,rows:26,dark:(g,m,b,_)=>{let E=_>.3?f<2:_<-.3?f>0:!1,M=(m+w.t)/(2*w.t);return(E?1-.72*Na(1,M*1.8):1)*(m>0?.72:1)}})),od.forEach((w,f)=>h(4+f,Oe(-w.l,w.y,w.z),Oe(w.l,w.y,w.z),u,w.w,w.t,{r:.014,rows:f?26:46,dark:(g,m,b,_)=>_<-.3&&f<2?.62:_>.3&&f>0?.8:1}));for(let w of[-1,1]){let f=v0(Pn),g=m=>Oe(w*Bt.x,m,Bt.z0-f*1.013*m);h(w>0?7:8,g(Bt.y[0]),g(Bt.y[1]),c,Bt.w,Bt.t,{rows:14,r:.013,dark:(m,b,_,E,M)=>((Bt.y[0]+Bt.y[1])/2+_*h0(Pn)<-.1?.72:1)*(M<-.3||M>.3?1:.94)}),h(w>0?9:10,Oe(w*Vt.x,Vt.y,Vt.z[0]),Oe(w*Vt.x,Vt.y,Vt.z[1]),c,Vt.w,Vt.t,{rows:8,dark:()=>.62}),st.z.forEach(([m,b],_)=>{let E=p=>Oe(w*st.x,p,m+b*(st.from-p)),M=()=>{let p=st.foot;for(let L=0;L<4;L++)p=td(st.foot-.6,Na(st.foot,o(w*st.x,m+b*(st.from-p))-.05));return p},z=M(),k=E(st.top).distanceTo(E(z))/2;h(11+_*2+(w>0?0:1),E(st.top),E(z),c,st.w,st.t,{rows:8,r:.013,dark:(p,L,R)=>.66+.34*Na(1,(R+k)/.1)})}),h(w>0?15:16,Oe(w*$t.x,$t.y,$t.z[0]),Oe(w*$t.x,$t.y,$t.z[1]),c,$t.w,$t.t,{rows:7,r:.01,caps:[0,0],dark:(m,b,_)=>x0(_)>.3?.6+.34*Na(1,td(0,(x0(_)-.342+.373*b)/.01)):.7+.3*Na(1,(.2875-x0(_)-.055)/.05)})}let l=(w,f,g,m=0)=>{if(!n?.bolt)return i(w,f,g);a(w,f,g,n.bolt),m&&a(w.clone().addScaledVector(f,-m),f.clone().negate(),g+40,n.nut)},v=0,S=Oe(0,ed(Pn),h0(Pn));for(let w of[-1,1]){for(let[f,g]of[[0,[0]],[1,[0]],[2,[-.048,.046]]])for(let m of g)l(Oe(w*(.872+.006*p3(v)),Wa[f].y+Wa[f].t-4e-4,Wa[f].z+m),Oe(0,1,0),v++,2*Wa[f].t+2*Vt.t-8e-4);od.forEach((f,g)=>{for(let m of g<2?[-.055,.055]:[0]){let b=Oe(w*Bt.x,f.y,f.z).addScaledVector(u,m).addScaledVector(S,f.t-4e-4),_=Oe(w*Bt.x,b.y,Bt.z0-v0(Pn)*1.013*b.y);l(b,S,v++,Bt.t-_.sub(b).dot(S))}});for(let f of[-.288])for(let[g,m]of st.z)l(Oe(w*(st.x+st.w-4e-4),f,g+m*(st.from-f)),Oe(w,0,0),v++,st.x+st.w-Vt.x+Vt.w-8e-4);if(n)l(Oe(w*(Bt.x+Bt.w-4e-4),Vt.y,Bt.z0-v0(Pn)*1.013*Vt.y),Oe(w,0,0),v++,Bt.x+Bt.w-Vt.x+Vt.w-8e-4);else for(let f of[-.119,.426])l(Oe(w*(st.x+st.w-4e-4),$t.y,f),Oe(w,0,0),v++)}n?.peg&&x3(n,s);let y=d();return y.computeBoundingSphere(),y.boundingBox=new et(Oe(-1.081,-.841,-.567),Oe(1.08,.839,.564)).applyMatrix4(new ze().makeScale(1/e.x,1/e.y,1/e.z)),y}var h3=17,v3=21;function x3(e,t){let o=0,n=($t.z[0]+$t.z[1])/2,r=e.stretcher0.marks.tenon;for(let s of[-1,1])st.z.forEach(([a,i],d)=>{let x=Oe(s*st.x,$t.y,a+i*(st.from-$t.y)),h=Oe(0,-1,i).normalize(),c=Oe(0,0,d?1:-1),u=e.peg.hl;t(h3+o,x.clone().add(Oe(-u,0,0)),x.clone().add(Oe(u,0,0)),Oe(0,1,0),e.peg,.0112,.0112,{dark:(w,f)=>Math.hypot(w,f)>.0088?.55:.94});let l=Oe(s*$t.x,$t.y,n+r[d]),v=e.wedge.hl,S=Oe(1,0,0).cross(h).normalize(),y=l.clone().addScaledVector(S.dot(c)>0?S:S.negate(),.0015-.0075);t(v3+o,y.clone().addScaledVector(h,-v),y.clone().addScaledVector(h,v),Oe(1,0,0),e.wedge,.0021,.0075,{dark:()=>.8}),o++})}var rd=Hr+`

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
`;function ad(e,t,o,n,r){e.onBeforeCompile=s=>{Object.assign(s.uniforms,{uBenchSun:t,uBenchLive:r,uShMatrix:o.matrix,uShMap:o.map,uShNear:o.near,uShSize:o.size,uShOn:o.on,uShLite:o.lite}),s.vertexShader=`uniform mat4 uShMatrix; uniform vec3 uBenchSun; uniform float uBenchLive; attribute vec4 oak, oakHalf; varying vec3 vBenchNormal; varying vec4 vShCoord, vOak, vOakHalf;
`+s.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
      vBenchNormal=inverseTransformDirection(normalize(normalMatrix*normal),viewMatrix);
      vOak=oak; vOakHalf=oakHalf;
      vec3 benchWorld=(modelMatrix*vec4(position,1.)).xyz;

      float skim=1.-clamp(dot(vBenchNormal,normalize(mix(vec3(.840,.242,.485),uBenchSun,uBenchLive))),0.,1.);
      vShCoord=uShMatrix*vec4(benchWorld+vBenchNormal*mix(.015,.055,skim),1.);`),s.fragmentShader=`uniform vec3 uBenchSun; uniform float uBenchLive; varying vec3 vBenchNormal; varying vec4 vOak, vOakHalf;
`+rd+n+s.fragmentShader.replace("#include <opaque_fragment>",`
      vec3 key=normalize(mix(vec3(.840,.242,.485),uBenchSun,uBenchLive));
      float facing=sceneFacing(vBenchNormal,key);
      shFaces=facing; float visibility=mix(1.,meadowShadow(),uBenchLive);
      float sunlight=facing*visibility;
      vec3 wood=benchOak(vOak,vOakHalf,vBenchNormal,smoothstep(.08,.78,sunlight));

      vec3 around=mix(vec3(.88,.96,.70),vec3(1.38,1.56,1.80),smoothstep(-.6,1.,vBenchNormal.y));
      outgoingLight=wood*mix(.60*around,vec3(1.48),pow(sunlight,1.12))*sceneShadowContrast(sunlight);
      outgoingLight=mix(outgoingLight,vec3(.46,.315,.175)*mix(.50,1.12,max(sunlight,.55*visibility)),.72*benchEdge(vOak,vOakHalf));
      #include <opaque_fragment>`)},e.customProgramCacheKey=()=>"bench-oak-laid"}var g3={desk:"8d1b91e0",light:"3a88e2ae"};function y3(e,t){let o=new DataView(t).getUint32(0,!0),n=JSON.parse(new TextDecoder().decode(new Uint8Array(t,4,o))),r=([a,i])=>new Uint8Array(t,4+o+a,i),s={};for(let[a,i]of Object.entries(n)){let d=new Uint8Array(i.count*8);e.decodeVertexBuffer(d,i.count,8,r(i.at[0]));let x=new Uint16Array(d.buffer),h=new Uint8Array(i.count*4);e.decodeVertexBuffer(h,i.count,4,r(i.at[1]));let c=new Int8Array(h.buffer),u=new Uint8Array(i.tris*6);e.decodeIndexBuffer(u,i.tris*3,2,r(i.at[2]));let l=new Float32Array(i.count*3),v=new Float32Array(i.count*3),S=new Float32Array(i.count);for(let y=0;y<i.count;y++){for(let w=0;w<3;w++)l[y*3+w]=i.box[w][0]+x[y*4+w]/65535*i.box[w][1],v[y*3+w]=c[y*4+w]/127;S[y]=x[y*4+3]/65535*i.far}s[a]={pos:l,nor:v,end:S,index:new Uint16Array(u.buffer),hl:i.hl,marks:i.marks||{},tris:i.tris}}return s}function sd(e,t="./"){let o=e?"bench-light.bin":"bench.bin",n=g3[e?"light":"desk"];return(async()=>{let{MeshoptDecoder:r}=await Pe(()=>import("./meshopt_decoder.module-4EC74L3S.js"),"the bench's reader",Rn),s=typeof WebAssembly=="object"&&r.supported?r:(await Pe(()=>import("./meshopt_decoder_reference.module-4HGMMLP2.js"),"the bench's reader",Rn)).MeshoptDecoder,a=await Pe(()=>fetch(`${t}${o}?v=${n}`).then(i=>{if(!i.ok)throw new Error(`${o} ${i.status}`);return i.arrayBuffer()}),"the bench",Rn);return await s.ready,y3(s,a)})().catch(r=>(console.warn("the bench stays as it was cut:",r),null))}var{abs:ir,sin:ai,cos:id,pow:ld,max:Yr}=Math;function fd(e){let t=0;for(let o=0;o<e.count;o++){if(ir(e.getY(o))>.002)continue;let n=e.getX(o),r=e.getZ(o),s=Tt.x[n<0?0:1],a=Tt.z[r<0?0:1];ir(n-s)>.17||ir(r-a)>.13||(e.setX(o,s+(n<0?.082:-.082)),e.setZ(o,a+(r<0?.082:-.082)),t++)}return t&&(e.needsUpdate=!0),t}var ud={reach:.215,drop:.046},w3=(e,t)=>Yr(0,1+(e*.83+t*1.17)/ud.reach);function md(e,t,o){let a=[],i=[];function d(l,v,S,y,w){let f=l*e*.5,g=v*o*.5,m=ir(f),b=ir(g),_=.082,E=Yr(0,m-e*.5+_),M=Yr(0,b-o*.5+_),z=1-_/Yr(_,Math.sqrt(E*E+M*M)),k=Math.exp(-10*(f-.034)*(f-.034)),p=ld(Yr(0,v),6),L=(O,C)=>Yr(0,1-ir(f-O)/C),R=p*(.023*L(-.49,.094)+.012*L(-.254,.042)+.027*L(.49,.061)+.009*L(.394,.092)),A=.0016*ai(17*f+7*g)+.0012*ai(4*f-22*g+.7),T=ld(ir(l),6),W=t*.5-y+A-.007*k-.003*p-R*w-ud.drop*w3(f-e*.5,g-o*.5)*(y<.1?1:0),B=.001*id(32*f+3*g)+.001*ai(12*f+7*g),N=f-l*(S+E*z)-l*T*(.006+.003*id(14*g)+.001*ai(19*g+W*74)),I=g-v*(S+M*z)-p*(.006+.01*k+B+R*w*.69);return a.push(N,W,I),a.length/3-1}for(let l=0;l<=16;l++)for(let v=0;v<=36;v++){let S=d(2*v/36-1,2*l/16-1,.034,0,0);!v||!l||(v===1&&l===1||v===36&&l===16?i.push(S-37-1,S-1,S,S-37-1,S,S-37):i.push(S-37-1,S-1,S-37,S-37,S-1,S))}let x=[];for(let l=0;l<36;l++)x.push(l);for(let l=0;l<16;l++)x.push(l*37+36);for(let l=36;l>0;l--)x.push(592+l);for(let l=16;l>0;l--)x.push(l*37);let h=x;for(let[l,v,S]of[[.012,.004,.42],[.003,.013,.94],[0,.029,.81],[-.003,.071,.17],[-.014,.153,0],[-.014,t,0]]){let y=x.map(w=>d(2*(w%37)/36-1,2*Math.floor(w/37)/16-1,l,v,S));for(let w=0;w<y.length;w++){let f=(w+1)%y.length;i.push(h[w],h[f],y[w],h[f],y[f],y[w])}h=y}let c=d(0,0,0,t,0);for(let l=0;l<h.length;l++)i.push(h[l],h[(l+1)%h.length],c);let u=new qe;return u.setAttribute("position",new dt(a,3)),u.setIndex(i),u.computeVertexNormals(),u}var cd=e=>`vec3[${e.length}](${e.map(t=>`vec3(${t.map(o=>{let n=String(o);return/\./.test(n)?n:n+"."}).join(",")})`).join(",")})`,b3=[[-.6,-.16,.34],[-.5,.16,.78],[-.22,-.19,.6],[-.15,.2,.98],[.17,-.17,.42],[.27,.19,.74],[.5,-.12,.92],[.6,.13,.5]],S3=[[-.62,-.1,.62],[-.4,-.03,.22],[-.33,-.17,.48],[-.08,-.07,.8],[.16,-.16,.3],[.29,-.04,.56],[.5,-.13,.9],[.64,-.05,.34]];function dd(e){let t=e.onBeforeCompile,o=e.customProgramCacheKey.bind(e);e.map=null,e.vertexColors=!1,e.color.set(16777215),e.onBeforeCompile=n=>{t(n),n.vertexShader=`varying vec3 vStone;
`+n.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vStone=position;`),n.uniforms.uWoodTile=ft,n.uniforms.uCleanDay=zr,n.uniforms.uNoSun=Lt,n.fragmentShader=Dt+`varying vec3 vStone; uniform float uCleanDay, uNoSun;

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
        const vec3 TREAD[8]=${cd(b3)}, FRONT[8]=${cd(S3)};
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
      `)},e.customProgramCacheKey=()=>o()+"-limestone"}var pd=`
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
}`;var _3=`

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
}`,E3=`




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
bool shutterAt(vec3 p){ return p.z< -7.7&&p.y>2.7&&p.y<4.112&&min(abs(abs(p.x-4.6655)-.857),abs(abs(p.x+1.6345)-.857))<.262; }`;function si(e,t,o,n,r,s=null,a=!1){e.onBeforeCompile=i=>{Object.assign(i.uniforms,{uGardenSun:t,uGardenLive:r,uShMatrix:o.matrix,uShMap:o.map,uShNear:o.near,uShSize:o.size,uShOn:o.on,uShLite:o.lite}),a&&(i.uniforms.uTimber=Ds(),i.uniforms.uWoodTile=ft,i.uniforms.uLanternOn=Rr,i.vertexShader=`varying vec3 vPlank;
`+i.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vPlank=position;`),i.fragmentShader=`uniform mat4 modelMatrix;
`+Ar+Bs+E3+_3+Dt+pd+Kf+`varying vec3 vPlank;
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
        }`)),a&&(i.uniforms.uGardenBrush=nn()),s&&(i.uniforms.uSillFlowerDetail={value:s},i.vertexShader=`varying vec2 vSillUv; varying float vSillHeight;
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
      #include <opaque_fragment>`)},e.customProgramCacheKey=()=>"garden-paint-v924-"+!!s+"-"+a}var{cos:M3,sin:ii,PI:k3}=Math,z3=1.09;function hd(){let e=_s({lod:!0}),t=[],o=new at,n=new at,r=zo(0,0,0),s=(u,l,v)=>o.set(u).lerp(n.set(l),v),a=[{vertex:0,near:0,far:0}],i=0,d=0;function x(u,l,v=1,S=0,y=0,w=0,f=0){let g=e.point(r.set(u.x+i,u.y-d,u.z),l,v);return t.push(Math.round(127*S),Math.round(127*y),w,Math.round(125*ii(f*19.3))),g}e.grid(3,24,(u,l)=>{x(zo(3.71+1.91*u,z3+.007*ii(k3*l)+.0035*ii(41*u+4*l)+.003*M3(29*l+23*u),-8.178+.332*l),s(4140828,5915949,Math.min(1,l*1.55)),.62+.17*ii(31*u+6*l),2*u-1,l,-85,0)},[3,3]);for(let[u,l]of[[kl,0],[5.838,.043]])a.push(e.mark()),i=u-kl,d=l,O1(e,x,s);let h=e.finish("The boxes under the windows");return h.geometry.setAttribute("floret",new Sf(new Int8Array(t),4,!0)),L3(h,a,e.mark()),h}function L3(e,t,o){let n=e.geometry,r=n.attributes.position,s=zo(0,0,0),a=zo(0,0,0),{near:i,far:d}=e.userData.lod,x=new ze,h=new It;for(let v=0;v<t.length;v++){let S=t[v],y=(t[v+1]??o).vertex;S.box=new et;for(let w=S.vertex;w<y;w++)S.box.expandByPoint(s.fromBufferAttribute(r,w));S.box.expandByScalar(.1),S.wide=S.box.clone().expandByScalar(.15)}let c=!1,u=!1,l=null;e.onBeforeRender=(v,S,y)=>{if(n.drawRange.start||n.drawRange.count!==1/0||y.isArrayCamera||n.index!==i&&n.index!==d)return;a.setFromMatrixPosition(y.matrixWorld);let w=n.index===i?"near":"far";w==="near"&&t.every(E=>E.box.getCenter(s).applyMatrix4(e.matrixWorld).distanceToSquared(a)>36)&&(w="far",n.setIndex(d),u=!0),x.multiplyMatrices(y.projectionMatrix,y.matrixWorldInverse).multiply(e.matrixWorld),h.setFromProjectionMatrix(x);let f=0,g=t.length;l||=Hs(new ze);let m=!e.userData.seenThrough?.()&&l.from(s.copy(a).applyMatrix4(x.copy(e.matrixWorld).invert())),b=E=>!h.intersectsBox(E.box)||m&&l.self.hides(E.wide);for(;f<g&&b(t[f]);)f++;for(;g>f+1&&b(t[g-1]);)g--;if(!f&&g===t.length)return;let _=(t[f]??o)[w];n.setDrawRange(_,(t[g]??o)[w]-_),c=!0},e.onAfterRender=()=>{u&&n.setIndex(i),c&&n.setDrawRange(0,1/0),u=c=!1}}function vd(e){let t=e.onBeforeCompile,o=e.customProgramCacheKey.bind(e);e.onBeforeCompile=n=>{t(n),n.uniforms.uGardenBrush=nn(),n.uniforms.uWoodTile=ft,n.vertexShader=`attribute vec4 floret; varying vec4 vFloret;
`+n.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vFloret=floret;`),n.fragmentShader=zs+Dt+`varying vec4 vFloret;
`+n.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>

    diffuseColor.rgb=clamp(diffuseColor.rgb,0.,1.5);
    if(vFloret.z<-.1){
      if(vFloret.z>-.5){
        diffuseColor.rgb=woodPaint(diffuseColor.rgb,vFloret.xy,vFloret.w,0.,max(length(dFdx(vFloret.xy)),length(dFdy(vFloret.xy))));
      }else{
        vec4 wash=texture2D(uGardenBrush,vFloret.xy*vec2(2.056,1.29));
        diffuseColor.rgb*=.58+.91*wash.r+.51*wash.g+.41*wash.b;
      }
    }`)},e.customProgramCacheKey=()=>o()+"-window-box"}var xd=ao.has("house");function gd(e,t,o,n,r,s,a=!1){let i=d=>new t.Color(...d.map(x=>x/255)).convertSRGBToLinear();e.onBeforeCompile=d=>{Object.assign(d.uniforms,{uTrowelTile:za.tile,uTrowelOn:za.on,uStackTile:ft,uNoSun:Lt,uStackHour:Lr,uStackPot:Sa,uChimneySun:o,uChimneyLive:s,uChimneyLit:{value:i(a?[103,106,98]:xd?[152,120,92]:[169,155,128])},uChimneyShade:{value:i(a?[43,47,43]:xd?[54,41,26]:[49,54,45])},uChimneyMedian:{value:i(a?[147,151,149]:[197,177,151])},uShMatrix:n.matrix,uShMap:n.map,uShNear:n.near,uShSize:n.size,uShOn:n.on,uShLite:n.lite}),d.vertexShader=`uniform mat4 uShMatrix; varying vec4 vShCoord; varying vec3 vChimneyNormal; varying vec3 vChimneyLocal;
`+d.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
   vec3 world=(modelMatrix*vec4(position,1.)).xyz;
   vChimneyLocal=position;
   vChimneyNormal=inverseTransformDirection(normalize(normalMatrix*normal),viewMatrix);
   vShCoord=uShMatrix*vec4(world+vChimneyNormal*.055,1.);`),d.fragmentShader=`uniform vec3 uChimneySun,uChimneyLit,uChimneyShade,uChimneyMedian; uniform float uChimneyLive,uNoSun,uStackHour; varying vec3 vChimneyNormal; varying vec3 vChimneyLocal;
`+ln+(a?"":T1)+r+d.fragmentShader.replace("#include <opaque_fragment>",`
   vec3 n=normalize(vChimneyNormal);
   vec3 key=normalize(mix(vec3(.840,.242,.485),uChimneySun,uChimneyLive));
   float facing=smoothstep(-.025,.72,dot(n,key))*(1.-.72*uNoSun);
   shFaces=facing; float visibility=mix(1.,meadowShadow(),uChimneyLive);
   vec3 pigment=mix(vec3(1.),clamp(diffuseColor.rgb/uChimneyMedian,vec3(.48),vec3(1.48)),${a?".94":".22"});
   outgoingLight=mix(mix(uChimneyShade,uChimneyLit,.09),uChimneyLit,facing*visibility)*pigment*sceneShadowContrast(facing*visibility);

   outgoingLight*=mix(vec3(1.),mix(vec3(1.75,2.0,2.65)*(.90+.16*n.y),vec3(.80,.84,.98),smoothstep(0.,.08,min(uStackHour,1.-uStackHour))),smoothstep(.25,.8,dot(n.xz,vec2(-.765,-.644)))*(1.-facing*visibility)*uChimneyLive);
   ${a?"":Ku+`
   outgoingLight*=stackLime(vChimneyLocal,n,key,facing*visibility,1./gl_FragCoord.w);
   outgoingLight*=mix(vec3(1.),vec3(1.70,1.95,2.45),(1.-facing*visibility)*uChimneyLive*(1.-smoothstep(0.,.08,min(uStackHour,1.-uStackHour))));      // (by day: lime in the shade and not brown wood)`}
   #include <opaque_fragment>`)},e.customProgramCacheKey=()=>"laid-chimney-"+a}var yd=`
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
`;var wd=`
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
`;var li=4,ci=[128,64],T3=.68,{min:Oa,max:g0}=Math;function R3(){let[e,t]=ci,o=e*li,n=new Uint8Array(o*t*2),r=977,s=()=>(r=Math.imul(r,1664525)+1013904223>>>0)/4294967296;for(let a=0;a<li;a++){let i=new Float32Array(e*t),d=new Float32Array(e*t),x=26,h=Array.from({length:x},(c,u)=>{let l=(u+.5)/x-.5;return{order:s(),x:.5+.54*l+.05*(s()-.5),h:(1-1.5*l*l)*(.48+.47*s()),lean:.32*l+.14*(s()-.5),w:.01+.007*s(),g:s()}}).sort((c,u)=>c.order-u.order);for(let c of h)for(let u=0;u<t;u++){let l=(u+.5)/t,v=l/c.h;if(v>=1)break;let S=(c.x+c.lean*v*v)*e,y=c.w*e*(1-v**2.2)*(.7+.3*Oa(1,v*4)),w=Oa(1,g0(0,(.06+.84*v)*(.72+.5*c.g)*(.35+.65*c.h/.9)));for(let f=g0(0,Math.floor(S-y-1));f<=Oa(e-1,Math.ceil(S+y+1));f++){let g=Oa(1,g0(0,y+.5-Math.abs(f+.5-S)))*Oa(1,.15+5*v),m=u*e+f;i[m]=i[m]*(1-g)+w*g,d[m]+=(1-d[m])*g}}for(let c=0;c<t;c++)for(let u=0;u<e;u++){let l=(c*o+a*e+u)*2;n[l]=Math.round(255*i[c*e+u]),n[l+1]=Math.round(255*d[c*e+u])}}return n}var y0=null;function _d(){if(y0)return y0;let e=new ko(R3(),ci[0]*li,ci[1],gf,Go);return e.wrapS=e.wrapT=vs,e.magFilter=Qt,e.minFilter=Mr,e.generateMipmaps=!0,e.needsUpdate=!0,e.name="sward",y0={value:e}}var w0=.37,bd=.145,Sd=.56,b0=2,Ed=`
uniform sampler2D uSward;
vec2 swardBend(vec2 a){ return .36*abs(fract(a.yx*vec2(.71,.83)+vec2(.2,.7))-.5); }

vec3 sward(vec2 p,vec3 n,vec3 eye,float crest){
  vec2 dx=dFdx(p),dy=dFdy(p); float px=length(abs(dx)+abs(dy)),come=smoothstep(.005,.016,px)*(1.-smoothstep(.24,.62,px));
  if(come<.01)return vec3(1.);
  float far=max(length(eye.xz),.01); vec2 to=eye.xz/far, side=vec2(-to.y,to.x);
  float rate=max(eye.y/far+dot(n.xz,to)/max(n.y,.3),.035), reach=min(${bd.toFixed(3)}/rate,${(w0*b0).toFixed(3)});

  vec2 q=mat2(.891,.454,-.454,.891)*p, tq=mat2(.891,.454,-.454,.891)*to, sq=vec2(-tq.y,tq.x);
  float lod=max(0.,log2(length(vec2(dot(dx,side),dot(dy,side)))*${(ci[0]/Sd).toFixed(1)})+.2), lit=0.,left=1.,sway=2.4*crest,over=smoothstep(.10,.32,rate),tone=.28-.24*over;
  for(int k=${b0-1};k>=0;k--){
    vec2 a=q+tq*((float(k)+.5)*${(1/b0).toFixed(4)}*reach),c=floor((a+swardBend(a))*${(1/w0).toFixed(5)});
    vec3 h=fract(sin(dot(c,vec2(12.71,31.17)))*vec3(43758.55,22578.15,19642.35));
    vec2 v=(c+.5+(h.xy-.5)*.80)*${w0.toFixed(3)}; v-=swardBend(v)+q; float up=dot(v,tq)*rate, size=.70+.55*h.z, y=up/(${bd.toFixed(3)}*size), x=(dot(v,sq)+.020*y*y*sway)/(${Sd.toFixed(3)}*size);
    if(up<=0.||y>=1.||abs(x)>=.5)continue;
    vec2 s=textureLod(uSward,vec2((floor(h.x*3.99)+.5+(h.y>.5?x:-x)*.97)*${(1/li).toFixed(4)},y),min(lod,5.)).rg*smoothstep(1.,.8,y);
    lit+=left*(s.y*.54+.80*s.x)*(1.+tone*(h.y-.5)); left*=1.-s.y; if(left<.03)break;
  }
  float v=mix((lit+left*.54)*${(1/T3).toFixed(4)},1.,.66*over);
  return mix(vec3(1.),v*mix(vec3(.93,1.,1.12),vec3(1.05,1.01,.92),smoothstep(.72,1.35,v))*(1.+crest*vec3(.40,.34,.19)),come);
}
`,Md=`
uniform vec3 uGustDir; uniform float uWindMean; varying float vCrest;
float meadowCrest(vec2 at){
  float along=dot(at,uGustDir.xy),over=dot(at,vec2(-uGustDir.y,uGustDir.x)),run=along-uGustDir.z;
  float crest=.5+.5*sin(.400*run+1.35*sin(.19*over+.6*sin(.05*run))+.8*sin(.083*over-.021*uGustDir.z+1.7));
  return crest*crest*(1.5-.5*crest)*smoothstep(.3,1.2,uWindMean);
}
`;var to={half:55,near:200,far:700},kd={tan:.012,max:.5},fi=e=>e.toFixed(4),zd=.85,Pa="vec2 shadeWander(vec2 p){return .30*vec2(sin(p.x*1.7+1.9*sin(p.y*.83)),sin(p.y*1.9+1.7*sin(p.x*.71+2.)));}",Ld=`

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
// The same of a wider disc, so wide of the map to either side of a place in it (the lake's shade, water.js): asked at its four corners, each of which answers for ${zd.toFixed(2)} m round it. Its

float sceneSureWide(vec3 c,vec2 at,float wide){
 vec2 o=vec2(max(0.,wide-${(zd/(2*to.half)).toFixed(7)}));bool light=c.z<.99,shade=true;
 for(int i=0;i<4;i++){vec3 cell=sceneCell(at+o);light=light&&cell.z>0.;shade=shade&&c.z-.0038>cell.y;if(o.x==0.||!light&&!shade)break;o=i==1?vec2(o.x,-o.y):-o;}
 return light?1.:shade?0.:-1.;
}
float scenePcf(vec3 c,vec2 slope,float k){float sure=sceneSure(c,slope);return sure<0.?sceneFilter(c,slope,k):sure;}
#ifdef LOOK_SOFT




float sceneSoft(vec3 c,vec2 slope){
 float sure=sceneSure(c,slope);if(sure>=0.)return sure;
 float shK=4096./uShSize.x,texM=${fi(2*to.half)}/uShSize.x,rFar=${fi(kd.max)}/texM;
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


  float w=mix(dmin,dz/n,.25)*${fi(to.far-to.near)}*${fi(kd.tan)}/texM;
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
`,jt=Dn+zs+`
uniform sampler2D uShMap, uShNear;
uniform vec2 uShSize;
uniform float uShOn;
uniform float uShLite;
varying vec4 vShCoord;
${Ld}vec3 sceneShadeTint(float lit){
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
`,A3=`
float mossHash(vec3 p) { p = fract(p * .1031); p += dot(p, p.zyx + 31.32); return fract((p.x + p.y) * p.z); }
float mossNoise(vec3 p) { vec3 i = floor(p), u = fract(p); u = u * u * (3. - 2. * u);
  return mix(mix(mix(mossHash(i), mossHash(i + vec3(1., 0., 0.)), u.x), mix(mossHash(i + vec3(0., 1., 0.)), mossHash(i + vec3(1., 1., 0.)), u.x), u.y),
    mix(mix(mossHash(i + vec3(0., 0., 1.)), mossHash(i + vec3(1., 0., 1.)), u.x), mix(mossHash(i + vec3(0., 1., 1.)), mossHash(i + 1.), u.x), u.y), u.z); }
vec4 barkMoss(vec3 p, vec3 n, float shade, float low, float foot, float grain, float cleft) {
  float patches = mossNoise(p * vec3(3.1, 1.7, 3.1)), up = smoothstep(-.10, .75, n.y); if (.55 * patches + .56 * low - .60 * up + .40 * (shade - .56) + .16 * cleft < .72) return vec4(0.);
  float lobes = mossNoise(p * vec3(12., 6., 12.) + 7.), torn = mossNoise(p * vec3(47., 30., 47.)), fine = 1. - smoothstep(.004, .014, foot);
  float bed = .55 * patches + .56 * low - .60 * up + .40 * (shade - .56) + .16 * cleft + .13 * (lobes - .5) + .12 * fine * (torn - .5) + .10 * (grain - .5);

  float nap = mossNoise(p * vec3(30., 13., 30.) + 5.), hold = bed + .10 * (nap - .5) - .80, w = max(.010, 1.5 * foot);
  float on = smoothstep(-w, w, hold), fringe = 1. - smoothstep(.075 - w, .075 + w, hold + .10 * (torn - .5) - .05 * lobes);
  float mass = smoothstep(.5 - 2. * w, .5 + 2. * w, .55 * lobes + .27 * nap + .18 * grain + .60 * (.74 - low) + .5 * (.13 - hold));
  vec3 c = mix(vec3(.028, .056, .030), vec3(.074, .120, .032), mass); c = mix(c, vec3(.158, .206, .046), fringe * (.45 + .55 * step(.42, nap)));
  return vec4(c, on);
}

vec4 barkSod(vec3 p, float high, float grain, float foot) {
  float soft = max(.03, 5. * foot), torn = mossNoise(p * vec3(15., 5., 15.)), nap = mix(.5, mossNoise(p * vec3(52., 13., 52.)), 1. - smoothstep(.006, .016, foot));
  float edge = high + .34 * (torn - .5) + .30 * (nap - .5) + .12 * (grain - .5) - .10;
  return vec4(mix(vec3(.060, .104, .028), vec3(.128, .186, .042), smoothstep(.5 - soft, .5 + soft, .55 * nap + .45 * torn + .5 * (.8 - high))), smoothstep(.5 - 2. * soft, .5 + 2. * soft, edge));
}
`,D3=`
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
`,Cn=`
#ifdef SHADE_AT_POINTS
${Dn}
uniform sampler2D uShMap, uShNear; uniform vec2 uShSize; uniform float uShOn, uShLite; varying float vShade;
${Ld}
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
`;function Ao(e,t,o,n,{wind:r=!1,turf:s=!1,glass:a=!1,roof:i=!1,bark:d=!1,soft:x=!1,stiff:h=!1,skim:c=!1,trim:u=!1,returns:l=!1,leafy:v=!1,low:S=!1,houseCentre:y=null,bank:w=null,ground:f=null,sward:g=!1,breeze:m=null}={}){g&&=!!(s&&f&&w&&m);let b=!!e.userData.glints,_=e.onBeforeCompile,E=e.customProgramCacheKey.bind(e);e.onBeforeCompile=M=>{_(M),(s||d||u)&&(M.uniforms.uGardenBrush=nn()),i&&(M.uniforms.uLimeTile=Tr.lime),i&&(M.uniforms.uWoodTile=ft),M.vertexShader=M.vertexShader.replace("#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )","#if 1"),i&&(M.uniforms.uCleanDay=zr),Object.assign(M.uniforms,{uSceneSun:t,uSceneLive:n,uShMatrix:o.matrix,uShMap:o.map,uShNear:o.near,uShSize:o.size,uShOn:o.on,uShLite:o.lite}),u&&(M.uniforms.uHouseCentre={value:y},M.uniforms.uTimber=Ds()),s&&f&&Object.assign(M.uniforms,f.uniforms),g&&(M.uniforms.uSward=_d(),M.uniforms.uGustDir=m.gust,M.uniforms.uWindMean=m.spd),s&&f&&w&&Object.assign(M.uniforms,{uSea:w.level,uBankTime:w.time,uBankLight:S1});let z=c&&w;z&&Object.assign(M.uniforms,{uSkimSea:w.level,uSkimTime:w.time});let k=s&&f&&!r;M.vertexShader=(g?Md:"")+(k?`uniform vec4 uHomeFrame; uniform vec2 uHomeHalf, uTreeFoot;
`+Pa+`
`:"")+`varying vec2 vSceneGround; varying vec3 vSceneNormal; varying vec3 vSceneWorld;
`+(i?`varying vec3 vRoofLocal, vSlopeNormal;
`:"")+(r?"":`uniform mat4 uShMatrix; varying vec4 vShCoord;
`)+M.vertexShader.replace("#include <project_vertex>",`${i?"vRoofLocal=position; vSlopeNormal=inverseTransformDirection(normalize(normalMatrix*vec3(0.,1.,position.z>-3.52?.886:-.886)),viewMatrix);":""}
   vSceneWorld=(modelMatrix*vec4(transformed,1.)).xyz;
   vSceneGround=vSceneWorld.xz;${g?" vCrest=meadowCrest(vSceneGround);":""}
   vSceneNormal=inverseTransformDirection(normalize(transformedNormal),viewMatrix);
   ${r?"":`vShCoord=uShMatrix*vec4((modelMatrix*vec4(transformed,1.)).xyz+vSceneNormal*${i?".012":c?"mix(.025,.062,1.-clamp(dot(vSceneNormal,uSceneSun),0.,1.))":".025"}${h?"+uSceneSun*.9":""},1.);`}
   ${k?`{
     vec2 d=vSceneGround-uHomeFrame.xy, out_=max(abs(vec2(dot(d,uHomeFrame.zw),dot(d,vec2(-uHomeFrame.w,uHomeFrame.z))))-uHomeHalf,0.);
     vec2 w=shadeWander(vSceneGround)*smoothstep(.9,2.4,length(out_))*smoothstep(1.,3.,distance(vSceneGround,uTreeFoot));
     vShCoord+=uShMatrix*vec4(w.x,0.,w.y,0.); }`:""}
   #include <project_vertex>`),(h||c)&&(M.vertexShader=`uniform vec3 uSceneSun;
`+M.vertexShader),d&&(M.vertexShader=`varying vec3 vWoodRest;
`+M.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
#ifndef WOOD_REST
#define WOOD_REST position
#endif
 vWoodRest=WOOD_REST;`),M.fragmentShader=`varying vec3 vWoodRest;
`+A3+D3+em+tm+om+Ju+M.fragmentShader,M.fragmentShader=M.fragmentShader.replace("#include <colorspace_fragment>",`#include <colorspace_fragment>
 gl_FragColor.a*=1.-barkShine;`),M.uniforms.uBarkTile=Nn.tile,M.uniforms.uBarkOn=Nn.on,M.uniforms.uBarkDusk=Nn.dusk,M.uniforms.uBarkDay=Nn.day,M.uniforms.uBarkHour=Nn.hour);let p=s&&f?`uniform mat4 uShMatrix;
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
`:d?`uniform mat4 uShMatrix;
  float barkSoftShade(){
    vec3 c=vShCoord.xyz/vShCoord.w; if(uShOn<.01||c.x<0.||c.x>1.||c.y<0.||c.y>1.||c.z<0.||c.z>1.)return 1.;
    vec3 n=vSceneNormal,g=n.x*cross(uShMatrix[1].xyz,uShMatrix[2].xyz)+n.y*cross(uShMatrix[2].xyz,uShMatrix[0].xyz)+n.z*cross(uShMatrix[0].xyz,uShMatrix[1].xyz);
    return sceneFilter(c,abs(g.z)>1e-9?clamp(-g.xy/g.z,-.6,.6):vec2(0.),uShLite>.5?1.6:3.);
  }
`:"",R=`
   ${s&&f?`


   if(cameraPosition.y<0.&&!gl_FrontFacing&&vSceneWorld.y>.9&&distance(cameraPosition,vSceneWorld)<32.){ gl_FragColor=linearToOutputTexel(vec4(outgoingLight*.55,diffuseColor.a)); return; }`:""}
   vec3 sceneKey=normalize(mix(vec3(.840,.242,.485),uSceneSun,uSceneLive));
   ${d?`{ vec3 skin=normalize(vSceneNormal),look=normalize(vSceneWorld-cameraPosition); if(dot(skin,look)>0.)skin=-skin;
     shFaces=max(sceneFacing(vSceneNormal,sceneKey),smoothstep(-.42,.12,dot(skin,sceneKey))*max(0.,dot(look,sceneKey))); }`:""}
   ${s||d||v||b?"":`shFaces=${i?"max(sceneFacing(vSlopeNormal,sceneKey),sceneFacing(vSceneNormal,sceneKey))":"sceneFacing(vSceneNormal,sceneKey)"};`}
   ${i?"shNear=1.;":""}
   float sceneVisibility=mix(1.,${s&&f?"apronShadow(vSceneGround)":c?"timberShadow()":d||h?"meadowShadowFast()":"meadowShadow()"},uSceneLive);
   ${s?"outgoingLight=sceneMeadowPigment(outgoingLight,vSceneGround);":""}
   ${g?"outgoingLight*=sward(vSceneGround,normalize(vSceneNormal),cameraPosition-vSceneWorld,vCrest);":""}
   ${s&&f?"earthEye=cameraPosition-vSceneWorld;earthHigh=vSceneWorld.y;strawFine=smoothstep(.16,.60,length(fwidth(vSceneGround)));earthSun=mix(1.,sceneVisibility,uSceneLive);outgoingLight=gardenContact(wallFoot(groundDirt(turfDepth(groundPaint(outgoingLight,vSceneGround),vSceneGround,dot(footTraffic(vSceneGround),vec2(.69,.31)),length(fwidth(vSceneGround))),vSceneGround,length(fwidth(vSceneGround))),vSceneGround,length(fwidth(vSceneGround))),vSceneGround);":""}
   ${s&&f?"outgoingLight=campDusk(vSceneGround,sodDusk(vSceneGround,outgoingLight));":""}
   ${s&&f&&w?"outgoingLight=paintBank(outgoingLight,vSceneWorld,length(fwidth(vSceneGround)));":""}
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
      outgoingLight+=rim*(1.-eve)*(.30+1.2*splitBark.g)*vec3(.74,.37,.10); outgoingLight=mix(outgoingLight,barkEdge,barkShine); }`:x?"outgoingLight=mix(outgoingLight,washingLight(outgoingLight,vSceneNormal,vSceneWorld-cameraPosition,sceneKey,sceneVisibility),uSceneLive);":v?`{
      float up=sceneFacing(vSceneNormal,sceneKey);${S?" up=mix(sceneFacing(vec3(0.,1.,0.),sceneKey),up,mix(.25,1.,sceneVisibility));":""}
      vec3 sunlit=sceneSurfaceLight(up,1.)*sceneShadeTint(up);
      vec3 sunk=sceneTurfLight(sceneVisibility)*sceneTurfTint(sceneVisibility)/(sceneTurfLight(1.)*sceneTurfTint(1.));

      float against=max(0.,dot(normalize(vSceneWorld-cameraPosition),sceneKey));
      float through=against*against*against*sceneVisibility;
      outgoingLight*=mix(vec3(1.),sunlit*mix(vec3(1.),sunk,.86)*(1.+through*vec3(.46,.42,.22))${S?"*mix(vec3(1.08,.99,.93),vec3(1.),sceneVisibility)":""},uSceneLive); }`:`outgoingLight *= mix(1.,${s?"sceneTurfLight(sceneVisibility)":"sceneSurfaceLight(sceneFacing(vSceneNormal,sceneKey),sceneVisibility)"},uSceneLive);
      outgoingLight *= mix(vec3(1.),${s?"sceneTurfTint(sceneVisibility)":"sceneShadeTint(sceneFacing(vSceneNormal,sceneKey)*sceneVisibility)"},uSceneLive);
      ${s&&f?"outgoingLight*=mix(vec3(1.),vec3(1.24,.965,.78),earthLaid*(1.-earthSun));      // (V781: earth in shade goes umber; by the grass's own cool tint it was wet cement)":""}`}
   ${l?`{ vec3 en_=normalize(vSceneNormal); float along_=dot(vSceneWorld.xz-vec2(0.,-1.),vec2(.644,-.765)), end_=max(smoothstep(.6,.8,abs(dot(en_,vec3(.644,0.,-.765)))),.75*smoothstep(.5,.9,-en_.y)*smoothstep(6.30,6.44,abs(along_-1.466))); outgoingLight*=mix(vec3(1.),vec3(.45,.42,.45),end_*(1.-smoothstep(.05,.45,sceneFacing(vSceneNormal,sceneKey)*sceneVisibility))*uSceneLive); 

      vec2 run_=vec2(along_,vSceneWorld.y+.3*dot(vSceneWorld.xz,vec2(.765,.644))); float pull_=hwNoise(run_*vec2(1.7,31.))*.65+hwNoise(run_*vec2(4.3,83.))*.35;
      outgoingLight*=mix(vec3(1.),mix(vec3(.42,.32,.25),vec3(.20,.145,.11),smoothstep(.44,.56,pull_)),1.-smoothstep(.007,.036,length(fwidth(run_)))); }`:""}
   ${u?`{ vec3 tn=normalize(vSceneNormal);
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
    ${ao.has("house")?$u:""}

    ${ju}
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
  `,A=a?"vec2 q = vGlassUv;":"#include <opaque_fragment>";M.fragmentShader=(g?`#define TURF_THIN 1.
varying float vCrest;
`:"")+"uniform vec3 uSceneSun; uniform float uSceneLive; varying vec2 vSceneGround; varying vec3 vSceneNormal; varying vec3 vSceneWorld;"+(u?Bs+" uniform vec3 uHouseCentre;":"")+(i?" varying vec3 vRoofLocal, vSlopeNormal; uniform float uCleanDay;"+Ws+ln+Ls+r1+Dt:"")+(l&&!i?ln:"")+`
`+jt+(s&&f?an+wd:"")+(s&&f&&w?_1:"")+(g?Ed:"")+(z?yd:"")+p+L+M.fragmentShader.replace(A,R+A)},e.customProgramCacheKey=()=>E()+"-scene-light-v713b-"+(i?"hw-":"")+(h?"stiff-":"")+(c?"skim-":"")+(v?"leafy-":"")+(S?"low-":"")+(b?"glints-":"")+(g?"sward-":"")+(l?"returns-":"")+[r,s,a,i,d,x,u,!!f,!!(s&&f&&w)].join("-"),e.needsUpdate=!0}function Td(e,t=""){return/home|tree|bench|clothes/.test(e)||/^WEB_HM_(home|bench|clothes|shore)_/.test(t)||/^WEB_Illustrated(Bark|Leaf)/.test(t)||/^WEB_petal_/.test(t)}var ui=`float sceneTurfHill(vec2 q){ return .5+.5*sin(2.3*q.x+1.7*sin(1.1*q.y+.6*q.x))*sin(2.6*q.y-1.4*sin(.9*q.x-.7*q.y)); }
`,Rd=jt.slice(jt.indexOf("vec3 sceneTurfTint("),jt.indexOf("float sceneFacing("));var Ad=`


float sideDabs(vec2 p, float px) {
  vec2 at = (p - vec2(5.35, 1.95)) / vec2(1.75, 1.70); at = vec2(at.x + .30 * at.y, at.y); float heap = exp(-dot(at, at));
  float way = .5 * (hwNoise(p * .9 + vec2(0., 4.)) - .5), cloud = .62 * hwNoise(vec2(p.x * .62 + way, p.y * .95 - way)) + .38 * hwNoise(vec2(p.x * 1.7 + 9., p.y * 2.3 + way));
  return (.032 + .37 * heap) * (.35 + 1.3 * cloud) * smoothstep(.10, .45, p.y);
}
`;var B3=ao.has("house"),Dd={front:4.24,rear:4.28};function Bd(e,t,o,n,r,s,a){let i=x=>new t.Color(...x.map(h=>h/255)).convertSRGBToLinear(),d={uPlasterCenter:{value:new t.Vector3(...o.center)},uPlasterLit:{value:i(o.lit_srgb)},uFrontLit:{value:i(o.front_lit_srgb||o.lit_srgb)},uPlasterShade:{value:i(o.shade_srgb)},uRearShade:{value:i(o.rear_shade_srgb)},uPlasterMedian:{value:i(o.source_median_srgb)},uWearBounds:{value:new t.Vector4(...o.weathered_corners)},uSideTextureStrength:{value:o.side_texture_strength??.22},uGablePaint:{value:e.name.startsWith("WEB_HM_home_plaster_38")?1:0},uGableMedian:{value:i([127,128,110])},uPlasterSun:n,uPlasterLive:a,uWallSun:Tn,uNoSun:Lt,uLanternOn:Rr,uCleanDay:zr,uLimeTile:Tr.lime,uWallTile:ft,uShMatrix:r.matrix,uShMap:r.map,uShNear:r.near,uShSize:r.size,uShOn:r.on,uShLite:r.lite,uHwOpen:qt.rect,uHwOpenSpan:qt.span,uHwOpenNo:qt.no,uHwOpenKind:qt.kind};ka.sun=n,ka.live=a,e.onBeforeCompile=x=>{Object.assign(x.uniforms,d),x.vertexShader=`uniform mat4 uShMatrix; uniform vec4 uWearBounds; varying float vQuietSide; uniform vec3 uPlasterCenter; varying vec4 vShCoord;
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
`+Ws+Ls+ln+Uu+Ar+Ad+l1+Ol+s.replaceAll("vShCoord.xyz/vShCoord.w","plasterSh.xyz/plasterSh.w")+x.fragmentShader.replace("#include <opaque_fragment>",`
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
      ${Vu}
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
      ${B3?`{




        float zb=vPlasterLocal.z, fw=max(.007,fwidth(zb));
        float eaveEdge=mix(mix(${Dd.rear},${Dd.front},front),4.16,smoothstep(.055,.14,fw));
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
      #include <opaque_fragment>`)},e.customProgramCacheKey=()=>"limewash-relief"}var H3={z:.958,top:4.55},N3={z:.99,top:4.538};function Hd({v:e,tri:t,grain:o}){let n=Lo[0],r=(n.x[0]+n.x[1])/2,s=9794382,a=7096885,i=(u,l,v,S,y)=>{t(u,l,v,y),t(u,v,S,y)};function d(u,l,v,S,y,w,f,g,m,b,_=!1){let E=k=>[[-1,-1],[1,-1],[1,1],[-1,1]].map(([p,L])=>{let R=p*y/2,A=L*w/2,T=u(l+R,v+A,S+k);return T.uv=_?[A+v,R+l+k,.8]:[R+l,A+v+k,.8],T}),M=E(0),z=E(f);o(k=>k.uv),i(...z,g),i(...M.slice().reverse(),m);for(let k=0;k<4;k++){let p=(k+1)%4;i(M[k],M[p],z[p],z[k],k===2?b:m)}o(null)}function x(u,l){let v=-6.91+.558*l,S=4.218,y=.683*l,w=(M,z=0)=>{let k=.043-z;return[u(v-k,S+z,M),u(v+k,S+z,M),u(v+k,S+.144,M),u(v-k,S+.144,M)]},f=w(.01),g=w(.244),m=w(.25,.005);for(let M of[0,1,3]){let z=(M+1)%4;o(k=>[k.z+y,(M?k.y:k.x)+.59*y,.8]),i(f[M],f[z],g[z],g[M],a),i(g[M],g[z],m[z],m[M],s)}let b=.33*Math.sin(l*2.64);o(M=>{let z=M.x-r-v,k=z/.038+b;return[y+1.6*z,.37*y+.87*(M.y-S)-.016*k*k,.9]});let _=m[0],E=m[3];for(let M=1;M<=4;M++){let z=m[0].clone().lerp(m[1],M/4),k=m[3].clone().lerp(m[2],M/4);i(_,z,k,E,s),_=z,E=k}o(null)}function h(){let u=(l,v,S)=>e(r+l,v,n.hinge[1]+S);for(let l=0;l<23;l++)x(u,l);c(e,H3)}function c(u,{z:l,top:v}){let S=-5.355,y=0;for(;S<8.285;){let w=Math.min(.36+.13*(.5+.5*Math.sin(y*2.39)),8.285-S),f=v+.006*Math.sin(y*1.73),g=.004*Math.sin(y*3.1+.6);d(u,S+w/2,(f+v-.08)/2,l-.03+g,w+.001,f-v+.08,.03,[10324588,10982517,9732452][y%3],8219731,11574396),S+=w,y++}d(u,1.465,v-.041,l-.1,13.2,.16,.012,3023128,3023128,3023128)}return{porch:h,rear:()=>c((u,l,v)=>e(2.93-u,l,-7.025-v),N3)}}function Nd(e){for(let t=0;t<e.count;t++){let o=e.getZ(t),n=e.getY(t),r=Math.min(5.36-.8167*o,11.108+.8167*o)-.085;n>r&&n>4.3&&e.setY(t,r)}}var xn={y:[4.25,4.48],z:[-8.11,-7.76],x:[-4.89,7.82]},Zr={v:.508,height:.056,run:.42};function Wd(e){let{position:t,uv:o}=e.attributes,n=e.index,r=new Set,s=new Set;for(let i=0;i<n.count;i+=3){let d=[n.getX(i),n.getX(i+1),n.getX(i+2)],x=d.every(h=>(t.getX(h)<-4.95||t.getX(h)>7.87)&&t.getY(h)>4.3&&o.getY(h)>.74&&o.getY(h)<.775);d.forEach(h=>(x?r:s).add(h))}let a=0;for(let i of r)if(!s.has(i)){let d=t.getX(i),x=t.getY(i),h=t.getZ(i),c=x+.8167*Math.abs(h+3.5125)-8.057,u=Math.min(1,Math.max(0,d<0?-4.98-d:d-7.91)/.4);o.setXY(i,h*Zr.run,Zr.v+Zr.height*Math.min(1,Math.max(0,u>.9?.5+c*3.2:u*.5))),a++}return{count:a,shared:r.size-a}}function Od(e){let{position:t,uv:o}=e.attributes,n=e.index,r=u=>{let l=t.getX(u),v=t.getY(u),S=t.getZ(u);return(l<xn.x[0]||l>xn.x[1])&&v>xn.y[0]&&v<xn.y[1]&&S>xn.z[0]&&S<xn.z[1]},s=u=>t.getX(u)>7.89&&t.getY(u)>.004&&t.getY(u)<.09&&t.getZ(u)>-5.85&&t.getZ(u)<-4.57,a=u=>t.getX(u)>7.88&&t.getX(u)<7.915&&t.getZ(u)>.705&&t.getZ(u)<.74&&t.getY(u)>3.9&&t.getY(u)<4.74,i=new Set,d=new Set,x=0,h=0;for(let u=0;u<n.count;u+=3){let l=[n.getX(u),n.getX(u+1),n.getX(u+2)];if(l.every(s)){for(let S=1;S<3;S++)n.setX(u+S,l[0]);x++}if(l.every(a)){for(let S=1;S<3;S++)n.setX(u+S,l[0]);h++}let v=l.every(r)?i:d;l.forEach(S=>v.add(S))}let c=0;for(let u of i)if(!d.has(u)){let l=t.getX(u),v=t.getY(u),S=t.getZ(u);o.setXY(u,(l+S)*Zr.run,Zr.v+Zr.height*(v-xn.y[0])/(xn.y[1]-xn.y[0])),c++}return{count:c,shared:i.size-c,planks:x,ribbons:h}}var W3="cd7d6df9",{sin:E0,PI:Pd,max:O3,min:P3}=Math,Cd=(e,t)=>{let o=E0(e*127.1+t*311.7)*43758.5453;return o-Math.floor(o)},Fn=(e,t,o)=>{let n=P3(1,O3(0,(o-e)/(t-e)));return n*n*(3-2*n)},C3=new at(12612940),F3=new at(10114616),S0=new at(3812391),I3=new at(12761252),q3=new at(9406070),Fd=new at(3423032),_0=new at(7027234),G3=new at(1447958),Qr=new at;function U3(e,t,o,n){let r=Cd(n[0]*31+n[2]*7,n[1]*13),s=.5+.5*E0(t*2*Pd*3+n[0]);switch(Math.round(e)){case 1:return Qr.copy(C3).lerp(F3,.35*r+.25*s*Fn(.1,.6,o)).lerp(S0,.7*Fn(.95,1.03,o)+.22*Fn(.7,1,o)*Fn(.55,1,.5+.5*E0(t*2*Pd*5+1.7*r)));case 2:return Qr.copy(S0).multiplyScalar(.55+.3*r);case 3:return Qr.copy(I3).lerp(q3,.45*r+.3*Fn(.6,1,o)).lerp(S0,.18*Fn(.75,1,o));case 4:return Qr.copy(Fd).lerp(_0,.55*Fn(.62,.95,Cd(Math.floor(n[0]*1.25),3))*Fn(.3,.9,o)+.2*r*r);case 5:return Qr.copy(G3).lerp(_0,.25*r);default:return Qr.copy(Fd).lerp(_0,.4*r)}}function V3(e){let t=e.reduce((x,h)=>x+h.pos.length/3,0),o=new Float32Array(t*3),n=new Float32Array(t*3),r=new(t<65536?Uint16Array:Uint32Array)(e.reduce((x,h)=>x+h.index.length,0)),s=new Float32Array(t*3),a=0,i=0;for(let x of e){o.set(x.pos,a*3),n.set(x.made,a*3);for(let h=0;h<x.index.length;h++)r[i+h]=x.index[h]+a;a+=x.pos.length/3,i+=x.index.length}for(let x=0;x<t;x++){let h=U3(n[x*3+2],n[x*3],n[x*3+1],[o[x*3],o[x*3+1],o[x*3+2]]);s.set([h.r,h.g,h.b],x*3)}let d=new qe;return d.setAttribute("position",new we(o,3)),d.setAttribute("color",new we(s,3)),d.setIndex(new we(r,1)),d.computeVertexNormals(),d.computeBoundingBox(),d.computeBoundingSphere(),d}var M0={value:null},$3=null;function k0(e="./interior/",t=W3){return $3??=(async()=>{let{MeshoptDecoder:o}=await Pe(()=>import("./meshopt_decoder.module-4EC74L3S.js"),"the outside's reader"),n=typeof WebAssembly=="object"&&o.supported?o:(await Pe(()=>import("./meshopt_decoder_reference.module-4HGMMLP2.js"),"the outside's reader")).MeshoptDecoder,r=await Pe(()=>fetch(e+"outside.bin?v="+t).then(s=>{if(!s.ok)throw new Error("outside.bin "+s.status);return s.arrayBuffer()}),"the outside's pieces");return await n.ready,M0.value=Dr(n,r)})().catch(o=>(console.warn("the outside's made pieces are not laid:",o),null))}function Id(e,t,o){return k0().then(n=>{if(!n)return[];let r=new Ot({vertexColors:!0,name:"the outside made"});t(r);let s=["pots","gutter","pipe"].map(i=>n[o?i:i+"_far"]||n[i]).filter(Boolean),a=new Re(V3(s),r);return a.name="IQ_made_outside",a.castShadow=a.receiveShadow=!0,a.matrixAutoUpdate=!1,a.userData.houseWarp=!0,e.add(a),[a]})}function qd(e,t,o,n=[],r=!1,s=!0){let a=(M,z,k)=>new e.Vector3(M,z,k),i=[],d=[],x=[],h=null;function c(M,z,k,p){let L=new e.Color(p);for(let R of[M,z,k])i.push(R.x,R.y,R.z),d.push(L.r,L.g,L.b),h?x.push(...h(R)):x.push(0,0,0)}function u(M,z,k,p){let L=z.clone().sub(M).normalize(),R=L.clone().cross(Math.abs(L.z)<.9?a(0,0,1):a(0,1,0)).normalize(),A=L.clone().cross(R),T=W=>R.clone().multiplyScalar(k*Math.cos(W*Math.PI/3)).addScaledVector(A,k*Math.sin(W*Math.PI/3));for(let W=0;W<6;W++){let B=T(W),N=T(W+1),I=M.clone().add(B),O=z.clone().add(B),C=M.clone().add(N),U=z.clone().add(N);c(I,C,O,p),c(C,U,O,p),c(z,O,U,p)}}function l(M){let z=new e.BufferGeometry;z.setAttribute("position",new e.Float32BufferAttribute(i,3)),z.setAttribute("color",new e.Float32BufferAttribute(d,3)),z.computeVertexNormals(),z.computeBoundingBox(),z.computeBoundingSphere();let k=new e.MeshBasicMaterial({vertexColors:!0,side:e.DoubleSide});z.setAttribute("mill",new e.Float32BufferAttribute(x,3)),k.customProgramCacheKey=()=>"painted-sills",k.onBeforeCompile=L=>{L.uniforms.uWoodTile=ft,L.vertexShader=`attribute vec3 mill; varying vec3 vMill;
`+L.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vMill=vec3(mill.xy,mill.z*mix(.12,1.,smoothstep(-.8,-.3,normal.y)));      // (hardly any brush on an underside: its pale coat was a smear in the deepest shade)`),L.fragmentShader=Dt+`varying vec3 vMill;
`+L.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>

        float pxMill=max(length(dFdx(vMill)),length(dFdy(vMill))); vec3 oldWood=woodPaint(diffuseColor.rgb*vec3(1.55,1.46,1.26),vMill.xy,0.,.30,pxMill);
        vec3 worn=oldWood*vec3(.70,.60,.50); float mid=max(dot(diffuseColor.rgb,vec3(.62,.60,.22)),.004); worn*=clamp(pow(max(dot(worn,vec3(.36,.52,.12)),.0005)/mid,.75)*1.12,.22,1.45);
        oldWood=mix(worn,oldWood,smoothstep(.010,.045,pxMill));
        diffuseColor.rgb=mix(diffuseColor.rgb,oldWood,vMill.z);`)},t(k),Cr(k);let p=new e.Mesh(z,k);return p.name=M,p.userData.doorHardware=!1,p.userData.houseWarp=!0,p.userData.keepPainted=!0,p.receiveShadow=!0,o.add(p),p}let v=M=>{let z=M.geometry.boundingBox;return z.max.x-z.min.x<z.max.z-z.min.z?"gable":z.min.z>-3.52?"front":"rear"},S=0;function y(M,z,k,{door:p,pair:L,wall:R,underEave:A,sunk:T=0}){let W=z/2,B=k/2,N=p?.092:.066,I=[4601385,11045210,7760717,11835493,5589042];function O(V,H,D,F,Z,ne,ae,oe=I){let X=Z/2,ee=Math.min(.011,X*.42),fe=[[-X,ne],[-X,ae-ee],[-X+ee,ae],[X-ee,ae],[X,ae-ee],[X,ne]],Q=++S*.381;function te(ie){return fe.map(([de,ve])=>{let ue=V?M(H+de,D+ie,ve):M(H+ie,D+de,ve);return ue.boardUV=[ie+Q,de+ve*.46+Q*.37,1],ue})}let J=te((V?-1:1)*F/2),Y=te((V?1:-1)*F/2);h=ie=>ie.boardUV;for(let ie=0;ie<5;ie++)c(J[ie],J[ie+1],Y[ie],oe[ie]),c(Y[ie],J[ie+1],Y[ie+1],oe[ie]),ie>0&&ie<5&&(c(J[0],J[ie],J[ie+1],6047541),c(Y[0],Y[ie],Y[ie+1],7559744));h=null}let C=[3615524,7821113,5325358,8874305,4272676],U=W+(p?.006:-.025),$=2*(U+N);for(let V of[-1,1]){let H=V*(U+N/2);O(!0,H,0,k,N,-.028,.053-T),O(!0,V*(U+.008),0,k,.016,.049,.067,C);for(let D of[B-.072,.082-B])u(M(H,D,.05),M(H,D,.058),.007,5193004)}if(A)R==="front"?(O(!1,0,B+.028,$,.056,-.026,.065),S+=2,O(!1,0,B+.064,$+.056,.022,.008,.094,C)):(S+=3,O(!1,0,B+.069,$+.104,.022,.008,.118,C));else{if(O(!1,0,B+.031,$,.062,-.026,.064),O(!1,0,B+.069,$+.044,.018,-.019,.077,C),O(!1,0,B+.095,$+.106,.034,-.025,p?.16:.108),L&&O(!0,0,0,k,.082,-.012,.063),p||L)return;O(!1,0,B+.117,$+.119,.013,.008,.116,C)}for(let V of[-B*.685,B*.67]){let H=U-.011;u(M(H,V-.042,.071),M(H,V+.042,.071),.012,5784622),u(M(H,V+.028,.071),M(H,V+.043,.071),.013,12095838)}if(R==="front"){O(!1,0,-B-.026,$,.055,-.026,.053);return}O(!1,0,-B-.063,$-.071,.072,-.032,.054,C),O(!1,0,-B-.015,$+.102,.049,-.036,.157),O(!1,0,-B-.047,$+.067,.017,.021,.135,C);for(let V of[-1,1]){let H=V*(W-.053),D=[[-.055,.04],[-.055,.13],[-.082,.13],[-.11,.084],[-.178,.061],[-.178,-.016]],F=ae=>D.map(([oe,X])=>M(H+ae*.025,oe-B,X)),Z=F(-1),ne=F(1);for(let ae=1;ae<Z.length;ae++)c(Z[ae-1],ne[ae-1],Z[ae],5323305),c(ne[ae],ne[ae-1],Z[ae],6769974),ae>1&&(c(Z[0],Z[ae-1],Z[ae],5654063),c(ne[0],ne[ae-1],ne[ae],8480330))}}let w={front:"front",rear:"back"};function f(M,z){let k=z1.findIndex(([p,L,R,A,T])=>{let W=M==="gable"?z.z:z.x;return(M==="gable"?(p==="east"||p==="west")&&p==="east"==z.x>1.47:p===w[M])&&W>L-.01&&W<R+.01&&z.y>A&&z.y<T});return k<0?null:M0.value?.["casing_"+k+(s?"":"_far")]??null}let g={11:[4601385,9072976,11835493],12:[3812643,6047541,7297600],13:[4864555,9072976,10783328],14:[4075558,9072976,11046498],15:[4601385,9072976,11835493],16:[4864555,8021064,11046498]};function m({pos:M,made:z,index:k}){let p=A=>{let T=a(M[A*3],M[A*3+1],M[A*3+2]);return T.boardUV=[z[A*3],z[A*3+1]*2.2,1],T},L=a(),R=a();h=A=>A.boardUV;for(let A=0;A<k.length;A+=3){let T=p(k[A]),W=p(k[A+1]),B=p(k[A+2]),N=L.subVectors(W,T).cross(R.subVectors(B,T)).normalize(),I=Math.round(z[k[A]*3+2]),[O,C,U]=g[I]??g[11],$=new e.Color(N.y<-.55?O:N.y>.55?U:C);N.y>-.55&&N.y<.55&&$.lerp(new e.Color(O),.35*Math.max(0,-N.y)/.55).lerp(new e.Color(U),.25*Math.max(0,N.y)/.55),c(T,W,B,$.getHex())}h=null}function b(M,z,k){let p=z/2,L=k/2,R=p-.025-.011;for(let A of[-L*.685,L*.67])u(M(R,A-.042,.071),M(R,A+.042,.071),.012,5784622),u(M(R,A+.028,.071),M(R,A+.043,.071),.013,12095838)}let _=Hd({v:a,tri:c,grain:M=>{h=M}}),E={};for(let M of[...n].sort((z,k)=>v(z).localeCompare(v(k)))){let I=function(U,$,V,H,D){let F=V*.5,Z=[[-H,-.003],[-H,D-.005],[-H*.65,D],[H*.65,D],[H,D-.005],[H,-.003]],ne=Z.map(([X,ee])=>U?N($+X,-F,ee):N(-F,$+X,ee)),ae=Z.map(([X,ee])=>U?N($+X,F,ee):N(F,$+X,ee)),oe=U?[5850677,11963478,8875340,7689017,4732968]:[4732968,6900789,9466704,13609586,9598543];for(let X=0;X<5;X++)c(ne[X],ne[X+1],ae[X],oe[X]),c(ae[X],ne[X+1],ae[X+1],oe[X])},z=v(M),k=E[z]??={start:i.length/3,count:0};if(!k.count&&r&&z!=="gable"){z==="front"?_.porch():_.rear();let U=Lo[z==="front"?0:1];y(($,V,H)=>a((U.x[0]+U.x[1])/2+U.side*$,(U.y[0]+U.y[1])/2+V,U.hinge[1]+U.side*H),U.x[1]-U.x[0],U.y[1]-U.y[0],{door:!0,sunk:z==="rear"?.035:0})}let p=M.geometry.boundingBox,L=p.getCenter(a()),R=p.getSize(a()),A=R.z>R.x,T=A?a(Math.sign(L.x-1.47),0,0):a(0,0,Math.sign(L.z+3.52)),W=a(0,1,0).cross(T),B=Math.max(R.x,R.z),N=(U,$,V)=>L.clone().addScaledVector(W,U).addScaledVector(T,V).setY(L.y+$);u(N(-.038,.005,.036),N(.022,.005,.036),.009,6705206),u(N(.018,.005,.036),N(.03,.028,.04),.01,11962696),I(!0,0,.94*R.y,.016*B,.026),I(!1,0,.91*B,.009*R.y,.02);for(let U of[-1,1])I(!0,U*.452*B,.94*R.y,.012*B,.022),I(!1,U*.462*R.y,.92*B,.008*R.y,.023);let O=z==="rear"&&L.y<2.4&&L.x>3,C=f(z,L);C?(O?L.x<4.666&&m(C):b(N,B,R.y),O||m(C)):O?L.x<4.666&&y((U,$,V)=>N(U-B*.5,$,V),2*B,R.y,{pair:!0}):y(N,B,R.y,{wall:z,underEave:!A&&L.y>2.4}),k.count=i.length/3-k.start}i.length&&(l("window_beads").userData.sashRanges=E)}var{sin:Do,cos:lr,PI:Ko,min:Jr,max:mi,hypot:Gd}=Math,z0=2*Ko,$d=100,jd=200,j3={wood:0,arris:1,end:2,iron:3,pane:4,turned:5,brass:6,dark:7,lamp:8,copper:9,sill:10},Ge=j3,L0={front:{planks:[.212,.222,.236,.216,.206],straps:[.268,1.622],ledge:.062,light:Ml.front,hand:[.962,.985],ring:!0,pale:[.59,.388,.184],deep:[.328,.178,.068]},rear:{planks:[.214,.226,.22,.232,.208],straps:[.268,1.622],ledge:.066,light:Ml.rear,hand:[.968,.985],ring:!1,pale:[.455,.228,.094],deep:[.232,.098,.038]}},Kd=e=>[e.x[1]-e.x[0],e.y[1]-e.y[0]];function Xd(e,t){let[o,n]=Kd(t),r=(x,h,c)=>[t.x[0]+x,t.y[0]+h,t.hinge[1]+t.side*c],s=[],a=e.count;e.shift=x=>{let h=r(...x);return s.push(h),h};function i(x,h){let c=e.index.length,u=r(...x);h();let l=0;for(let v=c;v<e.index.length;v+=3){let[S,y,w]=[0,1,2].map(f=>s[e.index[v+f]-a].map((g,m)=>g-u[m]));l+=S[0]*(y[1]*w[2]-y[2]*w[1])+S[1]*(y[2]*w[0]-y[0]*w[2])+S[2]*(y[0]*w[1]-y[1]*w[0])}if(l<0)for(let v=c;v<e.index.length;v+=3){let S=e.index[v+1];e.index[v+1]=e.index[v+2],e.index[v+2]=S}}function d(x,[h,c],u,l,{r:v=.005,id:S=1,kind:y=Ge.wood,edges:w=[y,y],rows:f=4,dip:g=0,ends:m=!0}={}){let b=(u[0]+u[1])/2,_=(u[1]-u[0])/2,E=(h+c)/2,M=(A,T)=>g&&T>b?g*mi(0,1-((A-E)/(.4*(c-h)))**2)**2:0,z=(A,T,W)=>{let B=T-M(A,T);return x==="y"?[T,A,W]:[A,B,W]},k=v>0,p=k?[[[u[0]+v,l[1]],[u[1]-v,l[1]],y],[[u[1]-v,l[1]],[u[1],l[1]-v],Ge.arris],[[u[1],l[1]-v],[u[1],l[0]+v],w[1]],[[u[1],l[0]+v],[u[1]-v,l[0]],Ge.arris],[[u[1]-v,l[0]],[u[0]+v,l[0]],y],[[u[0]+v,l[0]],[u[0],l[0]+v],Ge.arris],[[u[0],l[0]+v],[u[0],l[1]-v],w[0]],[[u[0],l[1]-v],[u[0]+v,l[1]],Ge.arris]]:[[[u[0],l[1]],[u[1],l[1]],y],[[u[1],l[1]],[u[1],l[0]],w[1]],[[u[1],l[0]],[u[0],l[0]],y],[[u[0],l[0]],[u[0],l[1]],w[0]]],L=([A,T])=>[Jr(u[1]-v,mi(u[0]+v,A)),Jr(l[1]-v,mi(l[0]+v,T))],R=k?[[h,h+v,1,0],[h+v,c-v,f],[c-v,c,1,1]]:[[h,c,f]];e.id=S,i(z(E,b,(l[0]+l[1])/2),()=>{for(let[A,T,W]of p)for(let[B,N,I,O]of R)e.net(I,1,(C,U)=>{let $=[A[0]+(T[0]-A[0])*C,A[1]+(T[1]-A[1])*C],V=B+(N-B)*U;(O===0&&U===0||O===1&&U===1)&&($=L($)),e.put(z(V,...$),V-E,$[0]-b,O===void 0?W:Ge.arris)});if(m)for(let A of[h,c])e.net(1,1,(T,W)=>e.put(z(A,u[0]+v+T*2*(_-v),l[0]+v+W*(l[1]-l[0]-2*v)),T*2*_,W*(l[1]-l[0]),Ge.end));if(m){let A=e.index.length;for(let T=A-6;T<A;T+=3){let W=e.index[T+1];e.index[T+1]=e.index[T+2],e.index[T+2]=W}}})}return{W:o,H:n,at:r,solid:i,stock:d}}function Ud(e,t,o){let{a:n,y:r,w:s,tall:a}=e,i=s+o;if(!a)return Array.from({length:t+1},(h,c)=>[n+i*lr(c/t*z0),r+i*Do(c/t*z0)]);let d=Array.from({length:t-5},(h,c)=>[n+i*lr(c/(t-6)*Ko),r+.04+i*Do(c/(t-6)*Ko)]),x=r-a-o;return[...d,d.at(-1),[n-i,x],[n-i,x],[n+i,x],[n+i,x],d[0]]}function K3(e,t,o){let n=L0[t.id],{W:r,H:s,solid:a,stock:i}=Xd(e,t),d=-bl,x=0;n.planks.forEach((w,f)=>{let g=f===n.planks.length-1,m=g?r:x+w,b=.0011*Do(f*2.4+1);i("y",[.004,s],[x,m],[d-b,b],{r:o?.0058:0,id:f+1,edges:[f?Ge.dark:Ge.wood,g?Ge.wood:Ge.dark],rows:4}),x=m});for(let[w,f]of n.straps.entries()){let g=(n.ledges||n.straps)[w];i("a",[.046,r-.046],[g-n.ledge,g+n.ledge],[d-.03,d+.001],{r:o?.009:0,id:8+w,rows:4});let m=[[0,.01806],[.012,.02494],[.04,.02451],[.08,.02107],[.128,.01591],[.162,.01075],[.172,.00903],[.18,.01161],[.1888,.01935],[.1984,.02451],[.2088,.02236],[.2192,.01419],[.2288,.005332],[.2336,688e-6]],b=o?m:m.filter((_,E)=>[0,1,4,6,9,11,13].includes(E));if(e.id=20+w,a([.11,f,-.002],()=>{for(let _=0;_<(o?4:1);_++)e.net(b.length-1,1,(E,M,z,k)=>{let[p,L]=b[k],R=Jr(.0042,L*.45),A=.0062-.0016*p/.23,T=o?[[-L,-.002],[-L+R,A],[0,A+(p>.176?.0036:.0012)],[L-R,A],[L,-.002]][_+z]:[z?L:-L,.005];e.put([p,f+T[0],T[1]],p,T[0],Ge.iron)})}),a([0,f,0],()=>e.turned([0,f,0],[0,1,0],o?[[-.071,0],[-.065,.0105],[-.057,.007],[-.055,.0128],[-.019,.0128],[-.019,.0116],[.019,.0116],[.019,.0128],[.055,.0128],[.057,.007],[.065,.0105],[.071,0]]:[[-.066,0],[-.066,.012],[.066,.012],[.066,0]],Ge.iron,o?8:5)),o)for(let _ of[.046,.118])a([_,f,.004],()=>e.turned([_,f,.004],[0,0,1],[[0,.0088],[.0048,.007],[.007,0]],Ge.iron,7));if(o)for(let _=0;_<5;_++){let E=.105+_*(r-.21)/4;a([E,g,d-.029],()=>e.turned([E,g,d-.029],[0,0,-1],[[0,.008],[.0046,0]],Ge.iron,6))}}let{light:h}=n,c=o?h.tall?30:28:14;for(let[w,f]of[[.001,1],[d-.001,-1]]){e.id=30+f;let g=o?[[0,0],[0,.0175],[.005,.0228],[.0115,.0232],[.0185,.0155],[.026,.0133],[.0315,0]]:[[0,0],[.004,.022],[.022,.02],[.0315,0]],m=0,b=g.map(([z])=>Ud(h,c,z));a([h.a,h.y,w],()=>e.net(g.length-1,b[0].length-1,(z,k,p,L)=>{p||(m=L?m+Gd(g[L][0]-g[L-1][0],g[L][1]-g[L-1][1]):0),e.put([...b[L][p],w+f*g[L][1]],z*(h.tall?1.05:.75),m,Ge.turned)}));let _=Ud(h,c,.001),E=w+f*.003;a([h.a,h.y,w-f*.02],()=>{let z=e.put([h.a,h.y,E],0,0,Ge.pane),k=_.map(([p,L])=>e.put([p,L,E],p-h.a,L-h.y,Ge.pane));for(let p=1;p<k.length;p++)e.index.push(z,k[p-1],k[p])});let M=(z,k,p)=>i(z,k,[p-.0055,p+.0055],f>0?[E-.002,E+.0105]:[E-.0105,E+.002],{r:o?.003:0,id:40,kind:Ge.turned,rows:1,ends:!1});h.tall?(M("y",[h.y-h.tall,h.y+.04+h.w],h.a),M("a",[h.a-h.w,h.a+h.w],h.y+.012)):(M("y",[h.y-h.w,h.y+h.w],h.a),M("a",[h.a-h.w,h.a+h.w],h.y))}let[u,l]=n.hand,v=o&&M1.value;for(let[w,f]of[[.001,1],[d-.001,-1]]){e.id=50;let g=(b,_)=>a(_,()=>k1(v[b],([E,M,z])=>[u+E,l+M,w+f*z],e.put,e.index)),m=(b,_)=>1+(_<.45?(n.ring?.115:.05)*lr((n.ring?4:6)*b):0);if(v?g(n.ring?"rose4":"rose6",[u,l,w+f*.004]):a([u,l,w],()=>e.turned([u,l,w],[0,0,f],o?[[0,.046],[.0034,.046],[.0062,.041],[.008,.029],[.0145,.0212],[.0205,.0195]]:[[0,.046],[.006,.04],[.0205,.019]],Ge.iron,o?20:8,m)),o){let b=l-.118;a([u,b,w],()=>e.turned([u,b,w],[0,0,f],[[0,.026],[.0028,.025],[.004,.021],[.0044,0]],Ge.iron,18,_=>1/Gd(lr(_)/.62,Do(_)/1.25)*1)),a([u,b,w],()=>e.turned([u,b+.006,w+f*.0046],[0,0,f],[[0,.0058],[2e-4,0]],Ge.dark,10)),a([u,b,w],()=>e.net(1,1,(_,E)=>e.put([u+(_-.5)*(.004+.004*(1-E)),b-.013+E*.018,w+f*.0048],0,0,Ge.dark)))}if(e.id=50+$d,v)g("boss",[u,l,w+f*.033]),n.ring?g("ring",[u,l-.04,w+f*.028]):g("lever",[u-.07,l,w+f*.04]);else if(a([u,l,w+f*.019],()=>e.turned([u,l,w+f*.019],[0,0,f],o?[[0,.0165],[.006,.0165],[.0085,.0145],[.0165,.0162],[.0245,.013],[.028,0]]:[[0,.016],[.026,.012],[.028,0]],Ge.iron,o?12:6)),n.ring){let _=o?20:10,E=Array.from({length:_+1},(M,z)=>{let k=z/_*z0+Ko/2;return[u+.046*lr(k),l-.046+.006+.046*Do(k),w+f*(.03-.012*(1-Do(k)))]});a([u,l-.046,w+f*.03],()=>e.cord(E,M=>.0056+.0026*Do(Ko*M)**4,Ge.iron,o?6:4,null,[0,0,1]))}else{let b=o?15:6,_=Array.from({length:b+1},(E,M)=>{let z=M/b,k=mi(0,z-.8)/.2;return[u-.15*Jr(z/.8,1)-.013*Do(k*Ko*.9),l+.01*Do(z*Ko)-.005*z-.016*(1-lr(k*Ko*.9)),w+f*(.034+.01*Do(Jr(1,z*2.2)*Ko/2))]});a([u-.07,l,w+f*.04],()=>e.cord(_,E=>E<.001||E>.999?4e-4:.0118-.0052*E+.0022*Do(Ko*Jr(1,E/.8))**2,Ge.iron,o?8:5,E=>1+.16*lr(2*E),[0,0,1]))}}let S=d-.003,y=l+.064;if(i("a",[r-.315,r-.031],[y-.0085,y+.0085],[S-.0085,S],{r:o?.0022:0,id:60+jd,kind:Ge.iron,rows:2}),e.id=61,o){a([r-.315,y,d],()=>e.turned([r-.305,y,d],[0,0,-1],[[0,.017],[.0125,.017],[.0155,.013],[.0165,0]],Ge.iron,12));let w=r-.165;a([w,y+.012,d-.008],()=>e.cord([[w,y-.024,d+.002],[w,y-.024,d-.012],[w,y-.016,d-.0185],[w,y+.032,d-.0185],[w,y+.04,d-.012],[w,y+.04,d+.002]],.0048,Ge.iron,6,null,[1,0,0]))}}function X3(e,t,o){let n=L0[t.id],{W:r,solid:s,stock:a}=Xd(e,t),i=-bl,d=n.hand[1]+.064;a("a",[-.055,r+.055],[-.052,-.0015],[-.118,t.side>0?.03:.034],{r:o?.008:.004,id:70,kind:Ge.sill,rows:o?16:6,dip:o?.0085:.006}),o&&(e.id=71,a("y",[d-.038,d+.034],[r-.0275,r-.024],[i-.036,i-.004],{r:.001,id:71,kind:Ge.iron,rows:1}),a("y",[d-.02,d-.009],[r-.04,r-.026],[i-.03,i-.003],{r:.002,id:71,kind:Ge.iron,rows:1}),s([r-.038,d,i-.016],()=>e.cord([[r-.036,d-.014,i-.016],[r-.043,d-.008,i-.016],[r-.046,d+.006,i-.016]],h=>.0045-.0015*h,Ge.iron,5,null,[0,0,1])));let x=ba[t.id];e.shift=h=>h,f1(e,x,t.side,o)}function Yd(e,t,o){let n=ks();t(n,e,!0);let r=n.index.length;t(n,e,!1);let s=n.geometry(),a=s.index.array,i=new we(a.slice(0,r),1),d=new we(a.slice(r),1);return s.setIndex(i),s.computeBoundingBox(),s.computeBoundingSphere(),{geometry:s,lod:{near:i,far:null,on:"near",fine:[{error:o,index:d}]}}}var Y3=e=>Yd(e,K3,.006),Z3=e=>Yd(e,X3,.006),Q3=`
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
${u1}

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

`;function Vd(e,t,o,n,r=null,s={}){let a=L0[e.id],[i,d]=Kd(e),x=ba[e.id],h=(S,y,w,f)=>({value:new ot(S,y,w,f)}),c=new Ot({name:o?"door "+e.id+" still":e.paint}),u={uDoorAt:h(e.x[0],e.y[0],e.hinge[1],e.side),uDoorSize:{value:new Ee(i,d)},uDoorLight:h(a.light.a,a.light.y,a.light.w,a.light.tall),uDoorHand:h(...a.hand,a.ring?1:0,a.ledge),uDoorStraps:{value:new Ee(...a.straps)},uDoorLedges:{value:new Ee(...a.ledges||a.straps)},uDoorPale:{value:new j(...a.pale)},uDoorDeep:{value:new j(...a.deep)},uDoorLamp:{value:new j(x.x,x.y,x.z)},uDoorMoves:n,uLanternOn:Rr,uDoorHome:{value:new ze},uWindowSky:{value:null},uSkyShift:{value:0},uSkyNear:{value:0},...s};c.onBeforeCompile=S=>{r&&(r.updateWorldMatrix(!0,!1),u.uDoorHome.value.copy(r.matrixWorld).invert()),Object.assign(S.uniforms,u,{uWoodTile:ft}),S.vertexShader=`attribute vec3 made; attribute float own; uniform vec4 uDoorAt; uniform vec2 uDoorSize; uniform vec4 uDoorHand; uniform vec3 uDoorMoves; varying vec4 vDoor; varying vec3 vDoorP, vDoorN, vDoorEye, vDoorWorld;
vec3 drTurn(vec3 v,float a){ float s=sin(a),c=cos(a); return vec3(c*v.x-s*v.y,s*v.x+c*v.y,v.z); }
`+S.vertexShader.replace("#include <beginnormal_vertex>",`#include <beginnormal_vertex>
      float drPart=own<50.?0.:own<${$d}.?0.:own<${jd}.?1.:2.;
      float drAngle=drPart<.5?0.:drPart<1.5?uDoorMoves.y*(uDoorHand.z>.5?-.95:.50):uDoorMoves.y*.20;
      if(drPart>.5)objectNormal=drTurn(objectNormal,drAngle);`).replace("#include <begin_vertex>",`#include <begin_vertex>
      vDoorP=vec3(position.xy-uDoorAt.xy,(position.z-uDoorAt.z)*uDoorAt.w);
      if(drPart>.5){ vec2 c=uDoorAt.xy+(drPart<1.5?uDoorHand.xy:vec2(uDoorSize.x-.305,uDoorHand.y+.064)); transformed=vec3(c,0.)+drTurn(transformed-vec3(c,0.),drAngle); }
      vDoor=vec4(made,own-drPart*100.); vDoorN=objectNormal;
      vDoorWorld=(modelMatrix*vec4(transformed,1.)).xyz; vDoorEye=(cameraPosition-vDoorWorld)*mat3(modelMatrix);`),S.fragmentShader=Ar+Dt+Rs+Q3+S.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
      float drShine,drLit; vec3 drN=normalize(vDoorN+vec3(0.,0.,1e-5)); drN.z*=uDoorAt.w; vec3 drE=normalize(vDoorEye); drE.z*=uDoorAt.w;
      diffuseColor.rgb=doorPaint(vDoorP,vDoor,drN,drE,length(fwidth(vDoorP)),drShine,drLit);`)},c.customProgramCacheKey=()=>"the doors",t(c);let l=c.onBeforeCompile,v=c.customProgramCacheKey.bind(c);return c.onBeforeCompile=(S,y)=>{l(S,y),S.fragmentShader=S.fragmentShader.replace("#include <opaque_fragment>",`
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
      #include <opaque_fragment>`)},c.customProgramCacheKey=()=>v()+"-doors",Cr(c,.744,"(1.-smoothstep(.45,.95,uDoorMoves.x))*smoothstep(-.030,-.012,vDoorP.z)","(uDoorHome*vec4(vDoorWorld,1.))"),c}function Zd(e,t,o,n,r){let s={value:new j},a=Y3(t),i=Z3(t);e.geometry.dispose(),e.geometry=a.geometry,e.material=Vd(t,o,!1,s,n,r);let d=new Re(i.geometry,Vd(t,o,!0,s,n,r));d.name="IQ_door_"+t.id;for(let[x,h]of[[e,a.lod],[d,i.lod]])Object.assign(x.userData,{lod:h,houseWarp:!0,keepPainted:!0,basic:x.material,doorMoves:s.value,doorHardware:x!==e}),x.receiveShadow=!0;return e.userData.beside=d,n.add(d),[e,d]}var J3="99191eb0",Qd={value:null},di=null;function T0(e="./",t=J3){return di||(di=(async()=>{let{MeshoptDecoder:o}=await Pe(()=>import("./meshopt_decoder.module-4EC74L3S.js"),"the shell's reader"),n=typeof WebAssembly=="object"&&o.supported?o:(await Pe(()=>import("./meshopt_decoder_reference.module-4HGMMLP2.js"),"the shell's reader")).MeshoptDecoder,r=await Pe(()=>fetch(e+"shell.bin?v="+t).then(s=>{if(!s.ok)throw new Error("shell.bin "+s.status);return s.arrayBuffer()}),"the house's shell");return await n.ready,Qd.value=Dr(n,r),Qd.value})().catch(o=>(console.warn("the house's shell stays as the world file has it:",o),null)),di)}function R0(e,t,o=!1){let n=e?.[o&&e[t+"_lite"]?t+"_lite":t];if(!n)return null;let r=n.pos.length/3,s=new Float32Array(r*2),a=new Uint8Array(r*4).fill(255);for(let d=0;d<r;d++)s[d*2]=n.made[d*3],s[d*2+1]=n.made[d*3+1];let i=new qe;return i.setAttribute("position",new we(new Float32Array(n.pos),3)),i.setAttribute("uv",new we(s,2)),i.setAttribute("color",new we(a,4,!0)),i.setIndex(new we(n.index,1)),i.computeVertexNormals(),i.computeBoundingBox(),i.computeBoundingSphere(),i}var e5="2cfa7caf",hi={value:null},pi=null;function A0(e="./interior/",t=e5){return pi||(pi=(async()=>{let{MeshoptDecoder:o}=await Pe(()=>import("./meshopt_decoder.module-4EC74L3S.js"),"the shore's reader"),n=typeof WebAssembly=="object"&&o.supported?o:(await Pe(()=>import("./meshopt_decoder_reference.module-4HGMMLP2.js"),"the shore's reader")).MeshoptDecoder,r=await Pe(()=>fetch(e+"shore.bin?v="+t).then(s=>{if(!s.ok)throw new Error("shore.bin "+s.status);return s.arrayBuffer()}),"the shore's things");return await n.ready,hi.value=Dr(n,r),hi.value})().catch(o=>(console.warn("the shore's things stay as they were drawn:",o),null)),pi)}var{sin:Fa,cos:t5,PI:Jd}=Math,o5={low:{top:.135,half:.918,from:8.1,pitch:.19666},high:{top:.25,half:.757,from:7.67,pitch:.18},x:1.466,thick:.045,gap:.007,set:.028,ground:-.85};function n5(e,t,o){let r=[[e-.003,0]];if(o>0)for(let s=0;s<=4;s++){let a=s/4*Jd/2;r.push([o-o*Fa(a),o-o*t5(a)])}else r.push([.003,0],[0,.003]);return r.push([0,t-.004],[.004,t],[e-.003,t],[e,t-.003],[e,.003]),r}function r5(e,t,o,n,r,s,a,i,d,x=6){let h=n5(r,a,i),c=h.length,u=[];for(let l=0;l<=x;l++){let v=l/x,S=t+(o-t)*v,y=.0024*Fa(Jd*v)+9e-4*Fa(d*3.1)+.0011*(v-.5)*Fa(d*5.3);u.push(h.map(([w,f])=>[S,s-f-y*(1-w/r*.4)-.0012*(w/r)*Fa(d*7.7),-(n-w)]))}for(let l=0;l<x;l++)for(let v=0;v<c;v++){let S=u[l][v],y=u[l][(v+1)%c],w=u[l+1][(v+1)%c],f=u[l+1][v];e.push(S,y,w,S,w,f)}for(let[l,v]of[[u[0],!0],[u[x],!1]])for(let S=1;S<c-1;S++)e.push(...v?[l[0],l[S+1],l[S]]:[l[0],l[S],l[S+1]])}function Ca(e,[t,o,n],[r,s,a]){let i=[t,r],d=[o,s],x=[n,a],h=(u,l,v)=>[i[u],d[l],x[v]],c=[[[0,0,0],[0,1,0],[1,1,0],[1,0,0]],[[0,0,1],[1,0,1],[1,1,1],[0,1,1]],[[0,0,0],[0,0,1],[0,1,1],[0,1,0]],[[1,0,0],[1,1,0],[1,1,1],[1,0,1]],[[0,1,0],[0,1,1],[1,1,1],[1,1,0]],[[0,0,0],[1,0,0],[1,0,1],[0,0,1]]];for(let u of c){let l=u.map(([v,S,y])=>h(v,S,y));e.push(l[0],l[1],l[2],l[0],l[2],l[3])}}function a5(e,t){let o=[0,1,2].map(n=>e.slice(t).reduce((r,s)=>r+s[n],0)/(e.length-t));for(let n=t;n<e.length;n+=3){let[r,s,a]=[e[n],e[n+1],e[n+2]],i=r.map((h,c)=>s[c]-h),d=r.map((h,c)=>a[c]-h);[i[1]*d[2]-i[2]*d[1],i[2]*d[0]-i[0]*d[2],i[0]*d[1]-i[1]*d[0]].reduce((h,c,u)=>h+c*(r[u]+s[u]+a[u]-3*o[u]),0)<0&&(e[n+1]=a,e[n+2]=s)}}function ep(){let e=[],t=o5,o=n=>{let r=e.length;n(),a5(e,r)};for(let[n,r]of[["low",t.ground],["high",t.low.top]]){let s=t[n],a=t.x-s.half,i=t.x+s.half,d=s.from+3*s.pitch;for(let l=0;l<3;l++){let v=s.from+l*s.pitch+(l?t.gap/2:0),S=s.from+(l+1)*s.pitch-(l<2?t.gap/2:0);o(()=>r5(e,a,i,S,S-v,s.top,t.thick,l===2?.017:0,l+(n==="high"?4:0)))}let x=-(d-t.set),h=s.top-t.thick,c=-7.62,u=-t.low.from;o(()=>Ca(e,[a+.012,r,x],[i-.012,h,x+.022]));for(let l of[a+.006,i-.046])n==="low"?o(()=>Ca(e,[l,r,x],[l+.04,h,c])):(o(()=>Ca(e,[l,t.ground,u+.002],[l+.04,h,c])),o(()=>Ca(e,[l,r,x],[l+.04,h,u+.002])));if(n==="low")for(let[l,v]of[[a+.006,t.x-t.high.half+.006],[t.x+t.high.half-.006,i-.006]])o(()=>Ca(e,[l,h,u+.002],[v,s.top-.002,c]))}return e}function Ia(e){let t=Object.entries(e.attributes),o=e.attributes.position?.count||0;if(e.index||o<6||e.groups.length||Object.keys(e.morphAttributes).length||t.some(([,x])=>x.isInterleavedBufferAttribute||x.isInstancedBufferAttribute||x.isGLBufferAttribute||!x.array||x.count!==o))return e;let n=t.map(([,x])=>({bytes:new Uint8Array(x.array.buffer,x.array.byteOffset,x.array.byteLength),size:x.itemSize*x.array.BYTES_PER_ELEMENT})),r=new Int32Array(2**Math.ceil(Math.log2(o*2))).fill(-1),s=r.length-1,a=new(o>65535?Uint32Array:Uint16Array)(o),i=[],d=(x,h)=>{for(let{bytes:c,size:u}of n)for(let l=0,v=x*u,S=h*u;l<u;l++)if(c[v+l]!==c[S+l])return!1;return!0};for(let x=0;x<o;x++){let h=2166136261;for(let{bytes:u,size:l}of n)for(let v=x*l,S=v+l;v<S;v++)h=Math.imul(h^u[v],16777619);let c=(h^h>>>15)&s;for(;r[c]>=0&&!d(x,i[r[c]]);)c=c+1&s;r[c]<0&&(r[c]=i.length,i.push(x)),a[x]=r[c]}if(i.length>o*.9)return e;for(let[x,h]of t){let c=new h.array.constructor(i.length*h.itemSize);i.forEach((u,l)=>c.set(h.array.subarray(u*h.itemSize,(u+1)*h.itemSize),l*h.itemSize)),e.setAttribute(x,new we(c,h.itemSize,h.normalized))}return e.setIndex(new we(a,1)),e}function vi(e,t){let o=new qe;for(let[n,r]of Object.entries(e.attributes)){let s=r.itemSize,a=new r.array.constructor(t.length*3*s);t.forEach((i,d)=>a.set(r.array.subarray(i*s,(i+3)*s),d*3*s)),o.setAttribute(n,new we(a,s,r.normalized))}return o}function D0(e,t,o,n){let r=new Re(t,o);r.name=n,r.castShadow=e.castShadow,r.receiveShadow=e.receiveShadow,r.userData={...e.userData},r.position.copy(e.position),r.quaternion.copy(e.quaternion),r.scale.copy(e.scale),e.parent.add(r)}function tp({planks:e,house:t,slab:o,light:n,rear:r}){e.updateWorldMatrix(!0,!1);let s=t.matrixWorld.clone().invert().multiply(e.matrixWorld),a=new j;i(),r&&(x(),d()),Ia(e.geometry);function i(){let h=e.geometry.index?e.geometry.toNonIndexed():e.geometry.clone(),c=h.attributes.position,u=[],l=-1e9,v=1e9;for(let f=0;f<c.count;f+=3){if([0,1,2].every(b=>(a.fromBufferAttribute(c,f+b).applyMatrix4(s),Nl.old(a.x,a.y,a.z))))continue;let g=0,m=0;for(let b=0;b<3;b++)a.fromBufferAttribute(c,f+b).applyMatrix4(s),g+=a.x/3,m+=a.z/3;if(!(g>1.3&&g<3.16&&m>.62&&m<1.56)){u.push(f);continue}for(let b=0;b<3;b++)a.fromBufferAttribute(c,f+b).applyMatrix4(e.matrixWorld),l=Math.max(l,a.y),v=Math.min(v,a.y)}if(l<=-1e8)return;e.geometry.dispose(),e.geometry=vi(h,u),v-=.23;let S=l-v,y=md(o.w,S,o.d);y.applyMatrix4(new ze().makeBasis(o.x,new j(0,1,0),o.z).setPosition(o.at.x,v+S/2,o.at.z)),y.applyMatrix4(e.matrixWorld.clone().invert());let w=e.material.clone();n(w),dd(w),D0(e,y,w,"IQ_door_step_stone")}function d(){let h=e.geometry.index?e.geometry.toNonIndexed():e.geometry,c=h.attributes.position,u=[],l=-1;for(let w=0;w<c.count;w+=3){let f=0,g=0,m=0;for(let b=0;b<3;b++)a.fromBufferAttribute(c,w+b).applyMatrix4(s),f+=a.x/3,g+=a.y/3,m+=a.z/3;if(f>.45&&f<2.5&&m<-7.62&&m>-8.8&&g<.3&&g>-.95){l<0&&(l=w);continue}u.push(w)}if(l<0)return;let v=ep(),S=new qe,y=s.clone().invert();for(let[w,f]of Object.entries(h.attributes)){if(w==="normal")continue;let g=f.itemSize,m=new Float32Array(v.length*g);v.forEach((b,_)=>{if(w==="position")a.set(...b).applyMatrix4(y),m.set([a.x,a.y,a.z],_*3);else for(let E=0;E<g;E++)m[_*g+E]=f.getComponent(l,E)}),S.setAttribute(w,new we(m,g))}S.computeVertexNormals(),e.geometry.dispose(),e.geometry=vi(h,u),D0(e,S,e.material,"IQ_back_steps")}function x(){let h=e.geometry.index?e.geometry.toNonIndexed():e.geometry,c=h.attributes.position,u=[],l=[];for(let w=0;w<c.count;w+=3){let f=0,g=0,m=0,b=1e9;for(let E=0;E<3;E++)a.fromBufferAttribute(c,w+E).applyMatrix4(s),f+=a.x/3,g+=a.y/3,m+=a.z/3,b=Math.min(b,a.y);(f>r.x[0]-.08&&f<r.x[1]+.08&&m>r.hinge[1]-.105&&m<r.hinge[1]+.035&&b>r.y[0]-.025&&g>r.y[0]+.01?l:u).push(w)}if(!l.length)return;let v=vi(h,u),S=vi(h,l);for(let w of[v,S])w.computeBoundingSphere(),w.computeBoundingBox();h!==e.geometry&&h.dispose(),e.geometry.dispose(),e.geometry=v;let y=e.material.clone();y.onBeforeCompile=e.material.onBeforeCompile,y.customProgramCacheKey=e.material.customProgramCacheKey,y.color.multiply(new at(...r.tint)),y.name=e.material.name+"_frame",D0(e,S,y,"IQ_rear_door_frame"),Ia(S)}}function op(e,t){let o=e.index,n=e.attributes.position;if(!o)return 0;let r=new Map,s=[],a=new Int32Array(n.count);for(let g=0;g<n.count;g++){let m=[n.getX(g),n.getY(g),n.getZ(g)],b=m.map(_=>Math.round(_*1e4)).join();r.has(b)||(r.set(b,s.length),s.push(m)),a[g]=r.get(b)}let i=s.length,d=(g,m)=>g<m?g*i+m:m*i+g,x=new Map;for(let g=0;g<o.count;g+=3)for(let m=0;m<3;m++){let b=a[o.getX(g+m)],_=a[o.getX(g+(m+1)%3)];b!==_&&x.set(d(b,_),(x.get(d(b,_))||0)+1)}let h=[...x].filter(([,g])=>g===1).map(([g])=>[Math.floor(g/i),g%i]),c=[...new Set(h.flat())],u=new Map;for(let[g,m]of h){let b=s[g],_=s[m].map((z,k)=>z-b[k]),E=Math.hypot(..._);if(E<2*.004)continue;let M=[];for(let z of c){let k=[s[z][0]-b[0],s[z][1]-b[1],s[z][2]-b[2]],p=(k[0]*_[0]+k[1]*_[1]+k[2]*_[2])/E/E;p*E<.004||(1-p)*E<.004||Math.hypot(k[0]-p*_[0],k[1]-p*_[1],k[2]-p*_[2])<.001&&M.push(z)}M.length&&u.set(d(g,m),M)}if(!u.size)return 0;let l=[],v=[...a],S=[],y=g=>s[v[g]],w=g=>{for(let m=0;m<3;m++){let b=g[m],_=g[(m+1)%3],E=g[(m+2)%3],M=y(b),z=y(_),k=u.get(d(v[b],v[_]))||u.get(g.cut?.[m]);if(!k)continue;let p=z.map((C,U)=>C-M[U]),L=p[0]**2+p[1]**2+p[2]**2,R=C=>((s[C][0]-M[0])*p[0]+(s[C][1]-M[1])*p[1]+(s[C][2]-M[2])*p[2])/L,A=k.map(C=>[R(C),C]).filter(([C])=>C>1e-4&&C<1-1e-4).sort((C,U)=>C[0]-U[0]);if(!A.length)continue;let[T,W]=A[A.length>>1],B=n.count+l.length,N=g.cut?.[m]??d(v[b],v[_]);l.push([b,_,T]),v.push(W);let I=[b,B,E],O=[B,_,E];I.cut=[N,void 0,g.cut?.[(m+2)%3]],O.cut=[N,g.cut?.[(m+1)%3],void 0],w(I),w(O);return}S.push(g[0],g[1],g[2])};for(let g=0;g<o.count;g+=3)w([o.getX(g),o.getX(g+1),o.getX(g+2)]);let f=n.count+l.length;for(let[g,m]of Object.entries(e.attributes)){let b=m.itemSize,_=new t(new m.array.constructor(f*b),b,m.normalized);for(let E=0;E<n.count;E++)for(let M=0;M<b;M++)_.setComponent(E,M,m.getComponent(E,M));l.forEach(([E,M,z],k)=>{let p=n.count+k;for(let L=0;L<b;L++)_.setComponent(p,L,g==="position"?s[v[p]][L]:_.getComponent(E,L)*(1-z)+_.getComponent(M,L)*z)}),e.setAttribute(g,_)}return e.setIndex(new t(new(f>65535?Uint32Array:Uint16Array)(S),1)),l.length}function np(e){let t=e.index,o=e.attributes.position;if(!t)return 0;let n=new Map,r=Int32Array.from({length:o.count},(h,c)=>c),s=h=>{for(;r[h]!==h;)h=r[h]=r[r[h]];return h};for(let h=0;h<o.count;h++){let c=[o.getX(h),o.getY(h),o.getZ(h)].map(u=>Math.round(u*1e3)).join();n.has(c)?r[s(h)]=s(n.get(c)):n.set(c,h)}for(let h=0;h<t.count;h+=3){let c=s(t.getX(h));r[s(t.getX(h+1))]=c,r[s(t.getX(h+2))]=c}let a=new Map;for(let h=0;h<t.count;h+=3){let c=s(t.getX(h)),u=a.get(c)||a.set(c,{n:0,lo:[1e9,1e9,1e9],hi:[-1e9,-1e9,-1e9]}).get(c);u.n++;for(let l=0;l<3;l++){let v=t.getX(h+l);[o.getX(v),o.getY(v),o.getZ(v)].forEach((S,y)=>{u.lo[y]=Math.min(u.lo[y],S),u.hi[y]=Math.max(u.hi[y],S)})}}let i=h=>{let c=a.get(h),[u,l,v]=c.hi.map((S,y)=>S-c.lo[y]);return c.n<=24&&u<.4&&v<.4&&u>.1&&v>.1&&l>4},d=[];for(let h=0;h<t.count;h+=3)i(s(t.getX(h)))||d.push(t.getX(h),t.getX(h+1),t.getX(h+2));let x=(t.count-d.length)/3;return x&&e.setIndex(new t.constructor(new t.array.constructor(d),1)),x}var rp={waterLevel:.02,polygon:[[-7.987894694399442,-22.549935341269553],[-7.9771248615490435,-22.70002537855673],[-7.956132778892359,-22.841797932956577],[-7.9154523742137695,-22.997999377431473],[-7.867172068752532,-23.131831141397704],[-7.828849046631001,-23.2164294842829],[-7.75160247476648,-23.35458339250706],[-7.641948295944461,-23.51343848504676],[-7.514208167223112,-23.64982440836896],[-7.336780399498208,-23.79168626844341],[-7.107035874805265,-23.949429633356683],[-7.078409245022858,-23.94180337429376],[-6.99611732992006,-23.680307416175722],[-6.972159842021256,-23.593489317509714],[-6.940715121485183,-23.44358450252468],[-6.92589407647665,-23.26455149443727],[-6.929736836264584,-23.168526754231056],[-6.942886506066648,-23.032273676371776],[-6.973367385879903,-22.868357359752338],[-7.001719549127445,-22.77114103295838],[-7.043137963754038,-22.65590984496234],[-7.0871245666938485,-22.557976906402487],[-7.173073877334716,-22.406881644748765],[-7.240863331073182,-22.306325083134613],[-7.3325329328049635,-22.195155241179748],[-7.388805444456387,-22.138347527698798],[-7.519572131189774,-22.02806122001669],[-7.8229065805350695,-21.796120778863962],[-7.845394800355291,-21.80435338801289],[-7.94134316677993,-22.177827766216243],[-7.9742718719461765,-22.335138472207138],[-7.987497899897865,-22.462030493944205]],center:[-7.456798273348511,-22.890403912711033]};var B0={center:[-1.7501424551010132,3.8930039405822754,-4.386573791503906],lit_srgb:[231,212,193],shade_srgb:[65,69,61],source_median_srgb:[241,236,227],changed_foot_faces:[0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31,32,33,34,35,36,37,38,39,40,41,42,43,44,45,46,47,48,49,50,51,52,53,54,55,56,57,58,59,60,61,62,63,64,65,66,67,68,69,70,71,72,73,74,75,76,77,78,79,80,81,82,83,84,85,86,87,88,89,90,91,92,93,94,95,96,97,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,114,115,116,117,118,119,120,121,122,123,124,125,126,127,128,129,130,131,132,133,134,135,136,137,138,139,140,141,142,143,144,145,146,147,148,149,150,151,152,153,154,155,156,157,158,159,160,161,162,163,164,165,166,167,168,169,2908,2909,2910,2911,2912,2913,2914,2915,2916,2917,2918,2919,2920,2921,2922,2923,2924,2925,2926,2927,2928,2929,2930,2931,2932,2933,2934,2935,2936,2937,2938,2939,2940,4063,4067,4068,4072,4073,4077,4223,4224,4225,4226,4227,4229,4230,4231,4234,4235,4236,4414,4415,19439,19440,19441],weathered_corners:[-4.984452296074341,-.7439188854702072,7.915547703925659,7.7821],texture_source:"reference/textures/facade/whole-house-oil-v171.png",rear_shade_srgb:[124,119,103],front_lit_srgb:[222,190,165],side_texture_strength:.22};var xi={materials:{WEB_HM_home_window_4:{reflection:.94,blur:1},WEB_HM_home_window_18:{reflection:1.02,blur:.92},WEB_HM_home_window_19:{reflection:.52,blur:1.25,interior:0},WEB_HM_home_window_20:{reflection:1.05,blur:.8,interior:0,frontDaylight:1,frontGlazing:1,sideCurtains:0},WEB_HM_home_window_21:{reflection:1.05,blur:.8,interior:0,frontDaylight:1,frontGlazing:1,sideCurtains:0},WEB_HM_home_window_22:{reflection:1.05,blur:.8,interior:0,roomVariation:.045,blindOpening:0,frontDaylight:1,frontGlazing:1,sideCurtains:0},WEB_HM_home_window_23:{reflection:1.05,blur:.8,interior:0,roomVariation:.045,blindOpening:0,frontDaylight:1,frontGlazing:1,sideCurtains:0},WEB_HM_home_window_24:{reflection:1.05,blur:1,frontGlazing:1,frontDaylight:0,interior:0,blindOpening:0,sideCurtains:0,roomVariation:0,lift:.6},WEB_HM_home_window_25:{reflection:.84,blur:1.45},WEB_HM_home_window_32:{reflection:1.05,blur:.8,interior:0,roomVariation:.045,blindOpening:0,frontDaylight:1,frontGlazing:1,sideCurtains:0},WEB_HM_home_window_33:{reflection:1.05,blur:.8,interior:0,roomVariation:.045,blindOpening:0,frontDaylight:1,frontGlazing:1,sideCurtains:0},WEB_HM_home_window_34:{reflection:1.05,blur:.8,interior:0,roomVariation:.045,blindOpening:0,frontDaylight:1,frontGlazing:1,sideCurtains:0},WEB_HM_home_window_35:{reflection:1.05,blur:.8,interior:.94,roomVariation:-.025,blindOpening:0,frontDaylight:1,frontGlazing:1,sideCurtains:1},WEB_HM_home_window_36:{reflection:1.05,blur:.8,interior:.94,roomVariation:.045,blindOpening:0,frontDaylight:1,frontGlazing:1,sideCurtains:1}},views:{original:{label:"Front upper left \u2014 closed curtains",eye:[1.3976149559020996,5.089506149291992,2.7602779865264893],target:[-.7384145855903625,5.089506149291992,.9640572667121887],fov:50},gathered:{label:"Front upper middle \u2014 closed curtains",eye:[4.105578891932964,5.188506126403809,-.45997825264930725],target:[1.969549410045147,5.188506126403809,-2.256199389696121],fov:50},closed:{label:"Front upper right \u2014 closed curtains",eye:[6.437035083770752,5.152506351470947,-3.2324986457824707],target:[4.3010053634643555,5.152506351470947,-5.028719902038574],fov:50},cafe:{label:"Front lower left \u2014 parted curtains",eye:[1.4343006610870361,3.1015024185180664,2.7166526317596436],target:[-.7017291188240051,3.1015024185180664,.9204317927360535],fov:50},swept:{label:"Front lower right \u2014 parted curtains",eye:[6.428346157073975,3.058502435684204,-3.2221665382385254],target:[4.292316436767578,3.058502435684204,-5.018387317657471],fov:50},roller:{label:"Rear upper left \u2014 roller",eye:[-8.710698127746582,5.148006439208984,-7.430671691894531],target:[-6.3545379638671875,5.148006439208984,-5.449339389801025],fov:50},roman:{label:"Rear upper right \u2014 roman",eye:[-5.94320011138916,5.148006439208984,-10.721724510192871],target:[-3.587040424346924,5.148006439208984,-8.740392684936523],fov:50},privacy:{label:"Small side window \u2014 privacy",eye:[-5.303554058074951,5.439507007598877,3.4764301776885986],target:[-4.0807085037231445,5.439507007598877,2.022246837615967],fov:50},attic:{label:"Attic window \u2014 centered",eye:[4.003900057220459,7.463011093139649,-11.229307524108886],target:[2.372250324630737,7.463011093139649,-9.288982740783691],fov:50}}};var cr={points:[[-5.089419841766357,-7.194624722003937],[-5.43648081715508,-7.290950428933904],[-5.748990816535627,-7.428363466648519],[-6.038466831910721,-7.593168058219567],[-6.316425855283091,-7.771668426718831],[-6.558851281868285,-8.02407998877454],[-6.7608025342595734,-8.366365001993307],[-6.978364302466784,-8.68938999367238],[-7.22227557895765,-8.97978026500778]],width:.48,door_shift_local_x:-.7634999960743412,moved_vertices:1336};var le={about:"The Blender names the viewer depends on, by the role each plays. main.js reads them as M.* and carries no name of its own; tests/world-manifest.test.mjs checks every entry against web/island_world.glb, so a rename in Blender fails a test instead of the look.",nodes:{island:"WEB_island",meadow:"WEB_meadow",meadowTable:"WEB_meadow_table",house:"WEB_HM_home",tree:"WEB_HM_tree_og",water:"WEB_water"},materials:{housePaintRetint:"WEB_HM_home_paint_8",houseRearDoor:"WEB_HM_home_paint_9",houseRoofBoards:"WEB_HM_home_paint_0",houseRoofEdgeTrim:"WEB_HM_home_paint_39",houseEavesFront:"WEB_HM_home_paint_26",houseSillFlowers:"WEB_HM_home_garden_37",doorStep:"WEB_HM_home_garden_27",chimneyFlue:"WEB_HM_home_paint_17",pier:"WEB_HM_shore_paint_1",boat:"WEB_HM_shore_paint_0",rope:"WEB_HM_shore_paint_2",ground:"WEB_island_mat",roofPaint1:"WEB_HM_home_paint_1",roofPaint2:"WEB_HM_home_paint_2"},pictures:{oak:"aged-oak",timber:"oil_EaveTimber"},prefixes:{housePart:"WEB_HM_home_",houseWindow:"WEB_HM_home_window_",housePlaster:"WEB_HM_home_plaster_",houseGarden:"WEB_HM_home_garden_",houseFlashing:"WEB_HM_home_flashing_",houseChimney:"WEB_HM_home_chimney_"},substrings:{house:"home",bench:"HM_bench",clothes:"clothes",bark:"IllustratedBark",leaf:"IllustratedLeaf",oil:"_Oil",petal:"petal"},optional:{about:"roles a world file may lack, the viewer handling both: the shipped crown's leaf cards leave the core with blender/scripts/remove_old_crown.py (V288; the grown tree's atlas is then web/tree-leaf-atlas.*)",substrings:["leaf"]}};var gi=new URLSearchParams(location.search).has("embed")&&window.parent!==window,ap=[],sp=e=>{ap.push(e)},ip=!1,lp=()=>{ip=!0},Et=e=>{for(let t of ap)t(e);gi&&!ip&&window.parent.postMessage({isola:"v1",...e},location.origin)},u5={opening:!1};function cp(e,t,o){return new Promise(n=>{let r=null,s=!1,a=()=>{clearTimeout(i),removeEventListener("message",d),n(r)},i=setTimeout(()=>{s||a()},2500);function d(x){x.origin!==location.origin||!x.data||(x.data.isola==="ack"?(s=!0,u5.opening=!!x.data.opening):x.data.isola==="go"&&(x.data.world instanceof Blob&&(r=x.data.world),a()))}addEventListener("message",d),Et({type:"hello",glb:e,build:t,bytes:o})})}var N0="isola-back",m5=10*6e4,fp=()=>{try{return globalThis.sessionStorage}catch{return null}},H0=e=>Math.round(e*1e4)/1e4,yi=(e,t)=>Array.isArray(e)&&e.length===t&&e.every(Number.isFinite);function up(e,t=fp(),o=Date.now()){if(!yi(e?.eye,3)||!yi([e.yaw,e.pitch],2))return!1;try{return t.setItem(N0,JSON.stringify({...e,eye:e.eye.map(H0),yaw:H0(e.yaw),pitch:H0(e.pitch),t:o})),!0}catch{return!1}}function mp(e=fp(),t=Date.now()){let o=null;try{o=JSON.parse(e.getItem(N0)),e.removeItem(N0)}catch{return null}return o&&yi(o.eye,3)&&yi([o.yaw,o.pitch],2)&&t-o.t>=0&&t-o.t<m5?{eye:o.eye,yaw:o.yaw,pitch:o.pitch,hour:Number.isFinite(o.hour)?o.hour:0,inside:!!o.inside,bench:!!o.bench}:null}function dp({camera:e,fly:t,free:o}){let n=null;return{step(){if(!o())return;let r=e.position;n||={eye:[0,0,0]},n.eye[0]=r.x,n.eye[1]=r.y,n.eye[2]=r.z,n.yaw=t.yaw,n.pitch=t.pitch,n.inside=!!globalThis.HOUSE_WALK?.within},get last(){return n}}}async function pp(e,{lookat:t,house:o,hours:n,stall:r=60,second:s=1e3}){let a=!1,i,d,x=async()=>{if(e.inside&&(await o.load(),a||o.state!=="ready"))return!1;let[c,u,l]=e.eye,v=Math.cos(e.pitch);if(t(c,u,l,c-Math.sin(e.yaw)*v,u+Math.sin(e.pitch),l-Math.cos(e.yaw)*v),e.hour){let S=await n();if(a)return!0;S?.set(e.hour)}return!0},h=new Promise(c=>{i=Cs(r,()=>c(!1),s);let u=-1;d=setInterval(()=>{o.progress!==u&&(u=o.progress,i.heard())},s/4)});try{return await Promise.race([x(),h])}catch(c){return console.warn("not back where one was",c),!1}finally{a=!0,clearInterval(d),i.end()}}function hp(e){let t=e.geometry,{position:o,uv:n}=t.attributes;if(n?.count!==288||o.count!==n.count)return null;let r=Array.from({length:32},()=>new j),s=new Uint8Array(32),a=new j,i=new we(new Float32Array(n.count*3),3);for(let v=0;v<n.count;v++){let S=Math.round(31*n.getX(v));if(S<0||S>31)return null;n.getY(v)<.99&&(r[S].add(a.fromBufferAttribute(o,v).applyMatrix4(e.matrixWorld)),s[S]++)}if(s.some(v=>v!==8))return null;let d=new j(.006,0,.06),x=new Float32Array(32),h=new j,c=0,u=0,l=0;for(let v=0;v<r.length;v++){let S=Math.max(0,(v-2)/29),y=4*S*(1-S);r[v].multiplyScalar(1/s[v]).addScaledVector(d,fo.smoothstep(S,.9,1)),v&&(a.subVectors(r[v],r[v-1]),x[v]=x[v-1]+a.length(),a.normalize(),h.addScaledVector(a,S-u),c+=a.y*(y-l)),u=S,l=y}if(Math.abs(c)<.01)return null;for(let v=0;v<n.count;v++){let S=Math.round(31*n.getX(v));i.setXYZ(v,Math.max(0,(S-2)/29),x[S],n.getY(v))}return t.setAttribute("cord",i),{eye:r[2],sag:h.divideScalar(c),tie:d}}var vp=`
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
`;var gp="textureGrad(uWoodTile,at,clamp(dFdx(g),-px,px)*s,clamp(dFdy(g),-px,px)*s)";if(!Dt.includes(gp))throw new Error("shore-wood: the read in wood-brush.js has changed");var yp=Dt.replace(gp,()=>"textureLod(uWoodTile,at,log2(max(1.,px*.76*float(textureSize(uWoodTile,0).x))))");var{sin:fr,cos:wi,PI:qa,abs:ho,min:vt,max:rt,hypot:Ga,floor:O0,sign:d5}=Math,Ke=(e,t,o)=>new j(e,t,o),wp={c:[-7.45679827,-22.89040391],axis:[.3278029,-.94474613]},p5=1,h5=2,bp=3,v5=4,Sp=5,x5=6,_p=7,Ep=8,Mp=9,kp=10,g5=11,y5=[[[.026,-.117],[.125,-.1072],[.226,-.106],[.32,-.1045],[.402,-.074],[.464,-.012],[.4985,.1]],[[.026,-.117],[.123,-.1065],[.221,-.105],[.313,-.1015],[.3925,-.071],[.4535,-.011],[.4862,.1016]],[[.026,-.113],[.1175,-.102],[.21,-.099],[.2965,-.0905],[.3695,-.0555],[.424,.0035],[.458,.1075]],[[.025,-.1025],[.1075,-.09],[.192,-.0855],[.269,-.07],[.332,-.031],[.378,.0255],[.412,.118]],[[.025,-.087],[.0955,-.0715],[.1675,-.0595],[.231,-.034],[.2785,.0105],[.311,.067],[.346,.136]],[[.028,-.06],[.0775,-.0365],[.127,-.01],[.163,.027],[.19,.0675],[.214,.11],[.25,.1635]]],w5={1:[[.985,-.054],[1.046,-.024],[1.098,.016],[1.143,.064],[1.18,.118],[1.211,.18],[1.238,.262]],"-1":[[-1,-.054],[-1.062,-.026],[-1.114,.008],[-1.16,.05],[-1.202,.098],[-1.236,.15],[-1.274,.215]]},ea=e=>e<=0?0:e>=12?13:e+.5,b5=[-1,...Array.from({length:11},(e,t)=>(t-5)*.19),1],zp=(e,t,o,n,r)=>t+.5*r*(o-e+r*(2*e-5*t+4*o-n+r*(3*(t-o)+n-e))),Va=(e,t)=>{if(e<0){let n=Va(0,t),r=Va(1,t);return n.map((s,a)=>2*s-r[a])}if(e>12){let n=Va(12,t),r=Va(11,t);return n.map((s,a)=>2*s-r[a])}if(e===0||e===12){let n=w5[e?1:-1][t];return[n[0],.0175,n[1]]}let o=y5[ho(e-6)][t];return[b5[e],o[0],o[1]]},S5=Array.from({length:7},(e,t)=>Array.from({length:15},(o,n)=>Va(n-1,t))),Bo=(e,t)=>{let o=vt(12.99999,rt(0,t*13)),n=vt(11,rt(0,o<1.5?0:O0(o-.5))),r=ea(n),s=ea(n+1),a=s-r,i=(o-r)/a,d=S5[e],x=(h,c)=>{let u=h?ea(h)-ea(h-1):1.5,l=h<12?ea(h+1)-ea(h):1.5,v=(d[h+1][c]-d[h][c])/u,S=(d[h+2][c]-d[h+1][c])/l;return(v*l+S*u)/(u+l)};return[0,1,2].map(h=>{let c=d[n+1][h],u=d[n+2][h],l=x(n,h)*a,v=x(n+1,h)*a,S=i*i,y=S*i;return(2*y-3*S+1)*c+(y-2*S+i)*l+(3*S-2*y)*u+(y-S)*v})},_5=(e,t)=>e<0?Bo(0,t).map((o,n)=>2*o-Bo(1,t)[n]):e>6?Bo(6,t).map((o,n)=>2*o-Bo(5,t)[n]):Bo(e,t),yn=(e,t)=>{let o=vt(5,O0(t)),n=t-o,r=[-1,0,1,2].map(s=>_5(o+s,e));return[0,1,2].map(s=>zp(r[0][s],r[1][s],r[2][s],r[3][s],n))},$a=(e,t)=>{let n=yn(rt(0,e-.004),t),r=yn(vt(1,e+.004),t),s=yn(e,rt(0,t-.05)),a=yn(e,vt(6,t+.05)),i=Ke(r[0]-n[0],r[2]-n[2],r[1]-n[1]);return Ke(a[0]-s[0],a[2]-s[2],a[1]-s[1]).cross(i).normalize().multiplyScalar(-1)},W0=e=>{let t=0,o=1;for(let n=0;n<24;n++){let r=(t+o)/2;Bo(4,r)[0]<e?t=r:o=r}return(t+o)/2},ur=.027,bi=(e,t,o=ur)=>{let n=yn(e,t),r=$a(e,t);return Ke(n[0]-r.x*o,n[2]-r.y*o,rt(.004,n[1]-r.z*o))},Ua=e=>{let t=0,o=1;for(let n=0;n<24;n++){let r=(t+o)/2;Bo(6,r)[0]<e?t=r:o=r}return Bo(6,(t+o)/2)},xt={x:.48,w:.05,y:.058,t:.0175},Lp=[[-.84,.055,.87,.15],[-.8,-.118,.89,-.07]],Tp=xt.y+xt.t+.018;function Rp(e=!1){let{put:t,index:o,mesh:n}=Br(Ke(1,1,1),e,900),[r,s]=wp.c,[a,i]=wp.axis,d=(f,g)=>g?Ke(f.x*a-f.z*i,f.y,f.x*i+f.z*a):Ke(r+f.x*a-f.z*i,.02+f.y,s+f.x*i+f.z*a),x=(f,g,m,b,_)=>_?o.push(f,m,g,f,b,m):o.push(f,g,m,f,m,b),h=(f,g)=>f*20+g,c=(f,g,m=0)=>{let b=rt(0,vt(1,(Ua(rt(-1.2,vt(1.2,f)))[2]-g)/.2)),_=g<xt.y-.01?.3*rt(0,1-rt(0,ho(ho(f)-xt.x)-xt.w)/.07):0,E=.26*rt(0,vt(1,(ho(f)-.8)/.25));return rt(.25,1-.38*b-_-E*(.4+.6*b))},u=e?26:46,l=.0062;for(let f of[1,-1])for(let g=0;g<6;g++)for(let m of[0,1]){let b=e?[0,.5,1]:[0,.33,.67,1],_=[],E=m?[...b.map(M=>[M,-ur-l*.8*(1-M),0]),[1,-ur-l*.8,1]]:[[0,-.001,1],[0,l-.0014,1],...b.map(M=>[M+(M?0:.02),l*(1-M),0])];for(let[M,z,k]of E){let p=[];for(let L=0;L<=u;L++){let R=L/u,A=R,T=vt(6,g+M),W=yn(A,T),B=$a(A,T),N=vt(1,vt(A,1-A)*14),I=m?z:z*N,O=Ke(W[0]+B.x*I,W[2]+B.y*I,rt(m?.003:0,W[1]+B.z*I)),C=Ke(0,1,0).addScaledVector(B,-B.y).normalize(),U=m?k?C.clone():B.clone().multiplyScalar(-1):k?C.clone().multiplyScalar(-1).addScaledVector(B,.35):B.clone();U.normalize(),O.z*=f,U.z*=f;let $=W[0],V=(M-.5)*2,H=Ga(...Bo(g+1,A).map((D,F)=>D-Bo(g,A)[F]))/2;p.push(t(d(O),d(U,1),[$,V*H,k?1:0,h(m?h5:p5,g+(f<0?6:0))],[H,1,1.2,m?c($,W[2])*(k?.62:1):k?.5:1]))}_.push(p)}for(let M=0;M+1<_.length;M++){if(!m&&M===1)continue;let z=m&&M===_.length-2?f>0:f>0!=!!m;for(let k=0;k<u;k++)x(_[M][k],_[M+1][k],_[M+1][k+1],_[M][k+1],z)}}function v(f,g,m,b,_,{r:E=.004,caps:M=[1,1],shade:z=()=>1,h:k=null}={}){let p=e?1:2,L=4*(p+1),R=[],A=[];for(let O=0;O<=g;O++)A.push(m(O/g));let T=0,W=A.map(([O,C],U)=>{let $=A[rt(0,U-1)][0],V=A[vt(g,U+1)][0],H=V.clone().sub($).normalize(),D=C.clone().addScaledVector(H,-C.dot(H)).normalize();return[O,H,D,H.clone().cross(D)]}),B=A.reduce((O,C,U)=>O+(U?C[0].distanceTo(A[U-1][0]):0),0),N=(O,C)=>{let[U,$,V,H]=W[O],[D,F]=k?k(O/g):[b,_],Z=[],ne=vt(E,D*.8,F*.8),ae=C?ne*.45:0;for(let oe=0;oe<4;oe++)for(let X=0;X<=p;X++){let ee=(oe+X/p)*qa/2,fe=[1,-1,-1,1][oe],Q=[1,1,-1,-1][oe],te=wi(ee),J=fr(ee),Y=fe*(D-ne-ae)+te*ne,ie=Q*(F-ne-ae)+J*ne,de=U.clone().addScaledVector(V,Y).addScaledVector(H,ie),ve=V.clone().multiplyScalar(te).addScaledVector(H,J).addScaledVector($,C*.8).normalize();Z.push(t(d(de),d(ve,1),[T-B/2,Y,ie,f],[D,F,B/2,z(de,ve)]))}return Z},I=vt(.0035,B/g*.3);for(let O=0;O<=g;O++)if(O&&(T+=A[O][0].distanceTo(A[O-1][0])),O===0&&M[0])R.push(N(0,-1)),W[0][0]=W[0][0].clone().addScaledVector(W[0][1],I),R.push(N(0,0));else if(O===g&&M[1]){let C=W[g][0].clone();W[g][0]=C.clone().addScaledVector(W[g][1],-I),R.push(N(g,0)),W[g][0]=C,R.push(N(g,1))}else R.push(N(O,0));for(let O=0;O+1<R.length;O++)for(let C=0;C<L;C++)x(R[O][C],R[O][(C+1)%L],R[O+1][(C+1)%L],R[O+1][C]);for(let O of[0,1])if(M[O]){let C=R[O?R.length-1:0],[U,$]=W[O?g:0],V=$.clone().multiplyScalar(O?1:-1),H=t(d(U),d(V,1),[(O?1:-1)*B/2,0,0,f],[b,_,B/2,z(U,V)]);for(let D=0;D<L;D++)O?o.push(H,C[D],C[(D+1)%L]):o.push(H,C[(D+1)%L],C[D])}}let S=Ke(0,0,1),y=Ke(0,1,0);{let f=[[-1.293,.292],[-1.288,.24],[-1.27,.18],[-1.236,.092],[-1.18,.008],[-1.1,-.048],[-1,-.084],[-.86,-.112],[-.66,-.138],[-.44,-.158],[-.22,-.172],[0,-.178],[.22,-.172],[.44,-.158],[.66,-.138],[.84,-.114],[.96,-.092],[1.052,-.052],[1.128,.012],[1.194,.102],[1.24,.19],[1.272,.27],[1.29,.335],[1.3,.392]],g=f.length-1,m=E=>{let M=vt(g-1e-6,E*g),z=O0(M),k=M-z,p=R=>f[rt(0,vt(g,R))];return[0,1].map(R=>zp(p(z-1)[R],p(z)[R],p(z+1)[R],p(z+2)[R],k))},b=E=>.026+.012*rt(0,vt(1,(ho(E)-.8)/.3)),_=E=>{let M=m(rt(0,E-.01)),z=m(vt(1,E+.01)),k=Ga(z[0]-M[0],z[1]-M[1]);return[-(z[1]-M[1])/k,(z[0]-M[0])/k]};v(h(_p,0),e?40:70,E=>{let M=m(E),z=_(E),k=b(M[0]);return[Ke(M[0]+z[0]*k,M[1]+z[1]*k,0),S]},.0175,.03,{r:.006,h:E=>[.0175+.002*rt(0,ho(E-.5)*2-.93)/.07,b(m(E)[0])]});for(let E of[1,-1])v(h(_p,E>0?1:2),9,M=>{let z=E>0?1:0,k=M*5.9+.05,p=yn(z,k);return[Ke(p[0]-E*(.04-.006*M),p[2]+.012*(1-M),0),S]},.023,.016,{r:.004,shade:M=>c(M.x,M.y)})}[-.855,-.665,-.475,-.285,-.095,.095,.285,.475,.665,.855].forEach((f,g)=>{let m=W0(f);v(h(bp,g),e?18:30,b=>{let _=b*2-1,E=ho(_)*5.88,M=bi(m,E,ur+.0085);if(E<.9){let z=bi(m,.9,ur+.0085);M.y=rt(M.y,z.y)}return M.z*=d5(_)||1,ho(_)<.02&&(M.z=0),[M,Ke(1,0,0)]},.0115,.0062,{r:.003,caps:[0,0],shade:b=>c(b.x,b.y)})}),[[0,.83],[.106,.7],[-.106,.69],[.212,.47],[-.212,.48]].forEach(([f,g],m)=>{let b=_=>-.0585+.078*_*_+.002*fr(m*2.1);v(h(v5,m),e?6:12,_=>{let E=(_*2-1)*g;return[Ke(E+.008*fr(m*3),b(E),f*(1-.1*(E/g)**2)),S]},.048,.0065,{r:.0035,shade:(_,E)=>c(_.x,_.y+.03)*(E.y<-.3?.5:1)*(1-.22*rt(0,(ho(_.z)-.2)/.06))})});for(let f of[1,-1])v(h(bp,f>0?10:11),e?10:18,g=>{let m=(g*2-1)*.74,b=W0(m),_=3,E=6;for(let z=0;z<18;z++){let k=(_+E)/2;yn(b,k)[2]<.029?_=k:E=k}let M=bi(b,_,ur+.021);return M.y=.029,M.z*=f,[M,y]},.0125,.0065,{r:.003,shade:g=>c(g.x,g.y)});for(let f of[1,-1]){let g=W0(f*xt.x),m=4,b=6;for(let E=0;E<18;E++){let M=(m+b)/2;yn(g,M)[2]<xt.y?m=M:b=M}let _=bi(g,m,ur+.004).z;v(h(Ep,f>0?1:0),12,E=>[Ke(f*xt.x,xt.y+.003*wi((E-.5)*qa),(E*2-1)*_),Ke(1,0,0)],xt.w,xt.t,{r:.006,shade:(E,M)=>(M.y<-.3?.42:1)*(1-.34*rt(0,(ho(E.z)-.28)/.13))});for(let E of[1,-1]){let M=Ua(f*xt.x);v(h(Ep,2+(f>0?2:0)+(E>0?1:0)),6,z=>{let k=z*qa/2,p=M[2]-xt.y-.012;return[Ke(f*xt.x,xt.y+xt.t+.004+p*(1-wi(k))*.92,E*(_-.004-.07*(1-fr(k))+.01*z)),Ke(1,0,0)]},.0095,.009,{r:.003,h:z=>[.0095,.007+.009*fr(z*qa)],shade:()=>.86})}}for(let f of[1,-1]){let g=(m,b,_)=>{let E=m,M=Bo(6,E),z=$a(E,5.9),k=Ga(z.x,z.z)||1,p=Ke(z.x/k,0,z.z/k);return Ke(M[0]+p.x*b,M[2]+_,rt(.012,M[1]+p.z*b)*f)};v(h(Sp,f>0?0:1),e?30:54,m=>{let b=$a(m,5.9),_=Ga(b.x,b.z)||1;return[g(m,-.0145,.0275),Ke(b.x/_,.12,f*b.z/_)]},.0295,.0265,{r:.007,shade:(m,b)=>{let _=b.z*f<-.3;return b.y<-.4?.5:_?.74:1}}),v(h(x5,f>0?0:1),e?30:54,m=>{let b=$a(m,5.8),_=Ga(b.x,b.z)||1;return[g(m,.0065,-.0165),Ke(0,1,0).addScaledVector(Ke(b.x/_,0,f*b.z/_),-.12)]},.0125,.0085,{r:.006,shade:(m,b)=>b.y<-.4?.72:1})}for(let[f,g,m]of[[1,.945,1.225],[-1,.93,1.262]]){let b=e?5:9,_=e?4:8,E=k=>rt(.003,Ua(f*k)[1]-.03),M=(k,p)=>Ua(f*k)[2]+.03+.008*(1-p*p),z=[];for(let k=0;k<=b;k++){let p=g+(m-g)*k/b,L=[];for(let R=0;R<=_;R++){let A=R/_*2-1,T=k===0?.035*(1-A*A):.035*(1-A*A)*(1-k/b)**2;L.push(t(d(Ke(f*(p+T),M(p,A),A*E(p))),d(Ke(0,1,.06*A).normalize(),1),[f*(p+T),A*E(p),0,h(Mp,f>0?0:1)],[E(p),1,1.3,1-.3*rt(0,ho(A)-.72)/.28]))}z.push(L)}for(let k=0;k<b;k++)for(let p=0;p<_;p++)x(z[k][p],z[k][p+1],z[k+1][p+1],z[k+1][p],f<0);v(h(Mp,f>0?2:3),e?6:12,k=>{let p=k*2-1;return[Ke(f*(g+.035*(1-p*p)),M(g,p)-.01,p*(E(g)+.006)),y]},.0125,.007,{r:.004,shade:(k,p)=>p.y<-.3?.5:.95})}for(let f of[1,-1]){let m=Ua(.15),b=m[2]+.054,_=f*(m[1]-.016);v(h(Sp,f>0?2:3),4,M=>[Ke(.15+(M-.5)*.17,b+.0045,_),S],.023,.0085,{r:.005});let E=M=>{let z=(M-.5)*1.36*qa;return Ke(.15+.024*fr(z)*(1+.1*ho(M-.5)*2),b+.052-.03*wi(z),_)};v(h(kp,0),e?9:16,M=>[E(M),S],.0052,.0046,{r:.0044}),v(h(kp,1),2,M=>[Ke(.15,b+.008+.016*M,_),S],.0064,.0064,{r:.006})}return Lp.forEach(([f,g,m,b],_)=>v(h(g5,_),e?9:22,E=>[Ke(f+(m-f)*E,Tp+.002*fr(E*3.1),g+(b-g)*E),S],.015,.015,{r:.0145,shade:(E,M)=>M.y<-.5?.55:1,h:E=>{let M=rt(0,vt(1,(E-.7)/.13)),z=M*M*(3-2*M),k=rt(0,(E-.965)/.035);return[(.0125+.0025*vt(1,E/.08))*(1-z)+.05*z*(1-.22*k*k),.015*(1-z)+.0052*z]}})),n()}var gn=e=>{let t=String(+e.toFixed(5));return e<0?"("+(/\./.test(t)?t:t+".")+")":/\./.test(t)?t:t+"."},E5=[.17,-.92],Ap=yp+`
uniform float uBoatLow, uBoatNone;
float halfBreadth(float x){ float q=max(0.,1.-x*x/1.5876); return .4985*pow(q,.8); }

float shadeInBoat(vec3 at,float kind){
  vec2 lean=vec2(${E5.map(gn)}), wave=.0050*(vec2(bnNoise(at.xz*17.),bnNoise(at.zx*15.+7.))-.5)+.0024*(vec2(bnNoise(at.xz*61.+3.),bnNoise(at.zx*57.+11.))-.5), p=at.xz+wave; float in_=-1.;
  float top=.150+.070*at.x*at.x, up=top-at.y; if(up>.012&&kind!=1.&&kind!=5.&&kind!=9.){ vec2 q=p-lean*up; in_=max(in_,q.y-(halfBreadth(q.x)-.046)); }
  up=${gn(xt.y+xt.t)}-at.y; if(up>.030&&kind!=1.){ vec2 q=p-lean*up; in_=max(in_,min(${gn(xt.w)}-abs(abs(q.x)-${gn(xt.x)}),halfBreadth(q.x)-abs(q.y))); }
  up=.150+.110*at.x*at.x-at.y; if(up>.030&&kind!=1.&&kind!=5.&&kind!=9.){ vec2 q=p-lean*up; float w=q.y/max(.05,halfBreadth(q.x)); in_=max(in_,abs(q.x)-.935-.035*(1.-w*w)); }
  up=${gn(Tp)}-at.y; if(up>.006&&kind!=11.&&kind!=1.){ vec2 q=p-lean*up;
    ${Lp.map(([e,t,o,n])=>`{ float f=(q.x-(${gn(e)}))/${gn(o-e)}; if(f>.0&&f<1.) in_=max(in_,mix(.0135,.049,smoothstep(.70,.83,f))-abs(q.y-(${gn(t)})-(${gn(n-t)})*f)); }`).join(`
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
`;var Xe={c:{value:new j(0,.02,0)},axis:{value:new Ee(1,0)},level:{value:.02},heave:{value:0},roll:{value:0},pitch:{value:0},ready:!1};function Dp(e,t={value:.02}){Xe.level=t,e.then(o=>{Xe.c.value.set(o.center[0],.02,o.center[1]);let n=0,r=[1,0];for(let s of o.polygon)for(let a of o.polygon){let i=a[0]-s[0],d=a[1]-s[1],x=i*i+d*d;x>n&&(n=x,r=[i,d])}Xe.axis.value.set(r[0],r[1]).normalize(),Xe.ready=!0}).catch(()=>{})}var ta=e=>2*Math.PI/e;function Bp(e,t=Xe.level.value){Xe.heave.value=t-.02+.02*Math.sin(e*ta(4.3))+.008*Math.sin(e*ta(3.1)+1.3),Xe.roll.value=.021*Math.sin(e*ta(4.7)+.7)+.009*Math.sin(e*ta(3.3)),Xe.pitch.value=.012*Math.sin(e*ta(3.9)+2)+.005*Math.sin(e*ta(5)+.4)}function Hp(e,t,o){t.updateWorldMatrix(!0,!1);let n=o&&hp(t),r={value:t.matrixWorld.clone().invert()},s=e.onBeforeCompile;e.onBeforeCompile=a=>{s&&s.call(e,a),Object.assign(a.uniforms,{uBoatC:Xe.c,uBoatAxis:Xe.axis,uBoatHeave:Xe.heave,uBoatRoll:Xe.roll,uBoatPitch:Xe.pitch,uBoatInv:r}),n&&Object.assign(a.uniforms,{uEye:{value:n.eye},uSag:{value:n.sag},uTie:{value:n.tie}}),o||Object.assign(a.uniforms,{uBoatSea:Xe.level,uWoodTile:ft,uBoatLow:Tn,uBoatNone:Lt});let i=n?"varying vec3 vLay;":o?"":"varying vec4 vHull, vOak, vOakHalf; varying vec3 vPlank;";a.vertexShader=i+(n?"attribute vec3 cord; uniform vec3 uEye,uSag,uTie;":o?"":"attribute vec4 oak, oakHalf; uniform float uBoatSea;")+`uniform vec3 uBoatC; uniform vec2 uBoatAxis; uniform float uBoatHeave, uBoatRoll, uBoatPitch; uniform mat4 uBoatInv;
`+a.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
      {
        vec3 wpB = (modelMatrix * vec4(transformed, 1.0)).xyz;
        vec3 rB = wpB - uBoatC;
        vec2 across=vec2(-uBoatAxis.y,uBoatAxis.x);
        vec3 spin=vec3(uBoatRoll*uBoatAxis+uBoatPitch*across,0.).xzy;
        ${n?vp:o?`
          rB+=(cross(spin,rB)+vec3(0.,uBoatHeave,0.))*(1.-smoothstep(.9,2.4,length(rB.xz)));`:`
          vHull.xy=vec2(dot(rB.xz,uBoatAxis),dot(rB.xz,across));
          vHull.w=rB.y; vOak=oak; vOakHalf=oakHalf;
          { vec3 nB=mat3(modelMatrix)*normal; vPlank=vec3(dot(nB.xz,uBoatAxis),nB.y,dot(nB.xz,across)); }
          rB+=cross(spin,rB)+vec3(0.,uBoatHeave,0.);
          vHull.z=rB.y+uBoatC.y-uBoatSea;
          transformedNormal+=cross(mat3(viewMatrix)*spin,transformedNormal);`}
        transformed = (uBoatInv * vec4(rB + uBoatC, 1.0)).xyz;
      }`),a.fragmentShader=i+(o?"":Hr+Ap)+a.fragmentShader.replace("#include <opaque_fragment>",(n?xp:o?"":"outgoingLight=boatPaint(vOak,vOakHalf,vHull,normalize(vPlank));")+`
#include <opaque_fragment>`)},e.customProgramCacheKey=()=>"boat-worn-"+(n?"mooring":o?"rope":"hull-brushed")}var{sin:wn,cos:Si,PI:M5,abs:_i,min:k5,max:z5}=Math,Kt=(e,t,o)=>new j(e,t,o),P0=M5*2,oo={s:[-2.735,2.7],t:.446,top:.342,thick:.058},Xo={t:.335,w:.083,y:[.118,.283]},Pt={t:.372,w:.078,y:[.34,.418]},Yo={r:.086,top:.876,foot:-1.25},Zo={r:.097,top:.868,tie:.735},C0={s:.092,t:.052,foot:-1.15},so={s:.128,w:.04,y:[.04,.116],t:.7},In={s:-2.894,w:.146,t:.392,top:.186},Wp=200,Ei=150,F0=100,L5=()=>{let e=[],[t,o]=oo.s,n=29,r=t,s=Array.from({length:n},(d,x)=>.15+.062*An(x+3)),a=Array.from({length:n-1},(d,x)=>.007+.01*An(x+71)),i=(o-t-a.reduce((d,x)=>d+x,0))/s.reduce((d,x)=>d+x,0);return s.forEach((d,x)=>{e.push({s:r+d*i/2,w:d*i/2,k:x}),r+=d*i+(a[x]||0)}),e};function Op(e=!1){let{piece:t,bolt:o,put:n,index:r,mesh:s}=Br(Kt(1,1,1),e,Wp),[a,i]=nt.centre,[d,x]=nt.axis,h=Kt(d,0,x),c=Kt(-x,0,d),u=Kt(0,1,0),l=(m,b,_)=>Kt(a+d*m-x*b,_,i+x*m+d*b),v=1;for(let m of[-1,1])t(v++,l(oo.s[0]+.035,m*Xo.t,(Xo.y[0]+Xo.y[1])/2),l(oo.s[1]-.04,m*Xo.t,(Xo.y[0]+Xo.y[1])/2),u,(Xo.y[1]-Xo.y[0])/2,Xo.w,{rows:14,r:.012,dark:(b,_)=>b>.02?.62:_*m>0?.8:.92});v=10;for(let{s:m,w:b,k:_}of L5()){let E=k=>An(_*7+k)-.5,M=oo.top-oo.thick/2+.004*E(1),z=oo.t;t(v++,l(m+.006*E(2),-z+.02*E(3),M+.003*E(4)),l(m-.006*E(2),z+.02*E(5),M-.003*E(4)),h,b,oo.thick/2,{rows:6,r:.009,dark:(k,p,L,R)=>_i(L)>z-.014?.5:(_i(R)>.5?.5:1)*(p>0?.55:1)})}v=50;for(let m of[-1,1]){let b=m<0?.42:-.36,_=(Pt.y[0]+Pt.y[1])/2;for(let[E,M]of[[oo.s[0]-.012,b-.004],[b+.004,oo.s[1]+.012]]){let z=An(v*3)-.5;t(v++,l(E,m*Pt.t+.006*z,_),l(M,m*Pt.t-.006*z,_+.003*z),c,Pt.w,(Pt.y[1]-Pt.y[0])/2,{rows:16,r:.013,dark:(p,L)=>L>.01?.66:1});let k=Math.round((M-E)/.85);for(let p=0;p<k;p++)o(l(E+(M-E)*(p+.5)/k+.05*(An(v*5+p)-.5),m*Pt.t,Pt.y[1]-6e-4),u,v*9+p-450)}}v=60;for(let m of[-1,1])for(let b of[-1,1])t(v++,l(m*nt.end[0],b*nt.end[1],C0.foot),l(m*nt.end[0],b*nt.end[1],Xo.y[0]+.004),h,C0.s,C0.t,{rows:6,r:.012,dark:(_,E,M)=>M>.52?.62:1});for(let m of[-1,1])t(v++,l(m*so.s,-so.t-.012*m,(so.y[0]+so.y[1])/2),l(m*so.s,so.t-.01*m,(so.y[0]+so.y[1])/2),h,so.w,(so.y[1]-so.y[0])/2,{rows:9,r:.01,dark:(b,_,E)=>_i(E)<.44?.52:1});let S=60;for(let m of[-1,1])for(let b of[-1,1])o(l(m*(so.s+so.w-4e-4),b*nt.middle,.078),h.clone().multiplyScalar(m),S++);v=66,t(v++,l(oo.s[0]+.023,-.417,.112),l(oo.s[0]+.023,.417,.112),u,.171,.02,{rows:4,r:.006,dark:m=>m>.15?.5:m<-.02?.7:.88}),t(v++,l(In.s,-In.t,In.top-.12),l(In.s-.008,In.t-.012,In.top-.124),h,In.w,.12,{rows:4,r:.01,wear:1.1,dark:(m,b)=>m>In.w-.03?.56:b>.02?.74:1}),v=F0;let y=[[.01,-.006],[-.008,.01]];[-1,1].forEach((m,b)=>t(v++,l(0,m*nt.middle,Yo.foot),l(y[b][0],m*nt.middle+y[b][1],Yo.top-.02*b),h,Yo.r,Yo.r,{round:!0,taper:.045,rows:14,r:.014,dark:(_,E,M)=>{let z=(Yo.foot+Yo.top)/2+M;return z<.42&&z>.1&&E*m<0?.74:1}}));let[w,f]=nt.mooring;t(v++,l(w,f,Yo.foot),l(w-.004,f+.006,Zo.top),h,Zo.r,Zo.r,{round:!0,taper:.03,rows:14,r:.016,dark:(m,b,_)=>{let E=(Yo.foot+Zo.top)/2+_;return _i(E-Zo.tie+.03)<.075?.66:1}});let g=hi.value?.[e?"hitch_light":"hitch"];if(g){let{pos:m,made:b,index:_,seams:E}=g,M=m.length/3,z=new Float32Array(M*3),k=Kt(0,0,0),p=Kt(0,0,0),L=Kt(0,0,0),R=Kt(0,0,0);for(let T=0;T<_.length;T+=3){let[W,B,N]=[_[T],_[T+1],_[T+2]];k.fromArray(m,W*3),p.fromArray(m,B*3).sub(k),L.fromArray(m,N*3).sub(k),R.crossVectors(p,L);for(let I of[W,B,N])for(let O=0;O<3;O++)z[I*3+O]+=R.getComponent(O)}for(let T=0;T<E.length;T+=2)for(let W=0;W<3;W++){let B=z[E[T]*3+W]+z[E[T+1]*3+W];z[E[T]*3+W]=z[E[T+1]*3+W]=B}let A=[];for(let T=0;T<M;T++){let[W,B,N]=[m[T*3],m[T*3+1],m[T*3+2]],[I,O,C]=[z[T*3],z[T*3+1],z[T*3+2]];A.push(n(l(w+W,f+N,B),Kt(d*I-x*C,O,x*I+d*C),[b[T*3],b[T*3+1],0,Ei],[.0135,.0135,1,b[T*3+2]]))}for(let T=0;T<_.length;T++)r.push(A[_[T]]);return s()}{let b=e?40:76,_=e?5:8,E=Zo.r*.985+.0135*.82,M=2.62,z=Math.atan2(.48-f,2.645-w),k=[],p=0,L=null,R=null;for(let W=0;W<=b;W++){let B=W/b,N=z-B*M*P0,I=Kt(w+Si(N)*(E+.004*wn(B*40)),f+wn(N)*(E+.004*wn(B*40)),Zo.tie-.003-B*M*.0135*1.92+.004*wn(N*2+1));k.push(I)}{let W=k[b],B=z-M*P0,N=Kt(Si(B),wn(B),0),I=Kt(wn(B),-Si(B),0);for(let O=1;O<=10;O++){let C=O/10;k.push(W.clone().addScaledVector(N,.016*wn(C*2.4)).addScaledVector(I,.04*wn(C*1.6)).add(Kt(0,0,-.19*C*(.45+.55*C))))}}let A=[];k.forEach((W,B)=>{let N=l(W.x,W.y,W.z),I=k[k5(B+1,k.length-1)],O=k[z5(B-1,0)],C=l(I.x,I.y,I.z).sub(l(O.x,O.y,O.z)).normalize(),U=Kt(0,0,0);R=(R||u.clone()).addScaledVector(C,-(R||u).dot(C)).normalize(),U.crossVectors(C,R),L&&(p+=N.distanceTo(L)),L=N;let $=B===k.length-1,V=B>k.length-3?1.22:1;for(let H=0;H<_;H++){let D=H/_*P0,F=R.clone().multiplyScalar(Si(D)).addScaledVector(U,wn(D));A.push(n(N.clone().addScaledVector(F,.0135*($?.55:V)),F,[p,D,0,Ei],[.0135,.0135,1,B<b?.86:1]))}});for(let W=0;W+1<k.length;W++)for(let B=0;B<_;B++){let N=A[W*_+B],I=A[W*_+(B+1)%_],O=A[(W+1)*_+B],C=A[(W+1)*_+(B+1)%_];r.push(N,I,O,I,C,O)}let T=(k.length-1)*_;for(let W=1;W+1<_;W++)r.push(A[T],A[T+W+1],A[T+W])}return s()}var Np=[.04,-.92],T5=`
uniform sampler2D uWoodTile; uniform float uPierLow, uPierNone, uPierHour;

float shadeOnBoards(vec2 q,float y){
  const vec2 lean=vec2(${Np[0]},${Np[1].toFixed(3)}); q+=.007*(vec2(bnNoise(q*13.),bnNoise(q.yx*11.+5.))-.5)+.003*(vec2(bnNoise(q*47.),bnNoise(q.yx*43.+5.))-.5);
  float up=${Pt.y[1].toFixed(3)}-y,in_=-1.; if(up>.010) in_=min(q.y-(${(Pt.t-Pt.w).toFixed(4)}+lean.y*up),${(Pt.t-Pt.w).toFixed(4)}-q.y);

  vec2 a=q-vec2(0.,${nt.middle}); float t=clamp(dot(a,lean)/dot(lean,lean),0.,max(0.,${(Yo.top-.02).toFixed(3)}-y)); if(q.y<${nt.middle}) in_=max(in_,${Yo.r}-length(a-lean*t));
  a=q-vec2(${nt.mooring}); t=clamp(dot(a,lean)/dot(lean,lean),0.,max(0.,${Zo.top.toFixed(3)}-y)); if(q.y<${nt.mooring[1]}) in_=max(in_,${Zo.r}+.012*step(abs(t-${(Zo.tie-oo.top-.03).toFixed(3)}),.05)-length(a-lean*t));
  return in_;
}
vec3 pierWood(vec4 o,vec4 h,vec3 n,vec3 at,float sea){
  float id=floor(o.w+.5),px=max(length(dFdx(o.xyz)),length(dFdy(o.xyz))),near=1.-smoothstep(.0012,.0060,px),fine=1.-smoothstep(.0025,.0090,px),soft=max(.0008,.6*px),shade=mix(.42,1.,smoothstep(.2,1.,h.w));
  if(id>${Wp-.5}){
    float a=o.z,rust=smoothstep(.52,.58,bnNoise(vec2(cos(a),sin(a))*o.y*150.+id*7.)),rim=smoothstep(.0190,.0200,o.y)*(1.-smoothstep(.0205,.0225,o.y));
    vec3 c=mix(vec3(.088,.070,.054),vec3(.104,.062,.036),rust)*(1.30-.40*smoothstep(.0,.020,o.y)); c=mix(c,vec3(.300,.215,.150),.6*near*smoothstep(.80,.86,dot(normalize(n),normalize(vec3(.62,.64,.45))))*step(o.y,.0180)); return c*(1.-.66*rim);
  }
  if(id>${Ei-.5}&&id<${Ei+.5}){
    float lay=(o.x*150.+o.y*3.)/6.2832+.34*bnNoise(vec2(o.x*21.,o.y*2.)),k=fwidth(lay),st=abs(fract(lay)-.5)*2.,far=smoothstep(.22,.60,k),w=max(.03,1.2*k),yarn=bnNoise(vec2(lay*9.+o.y*4.,o.y*7.-o.x*60.));
    float cleft=1.-smoothstep(.10,.10+w,st), back=smoothstep(.52-w,.52+w,st+.13*(yarn-.5)); vec3 c=vec3(.215,.132,.064)*(.84+.32*yarn); c=mix(c,vec3(.370,.250,.135)*(.88+.26*yarn),back*.8); c=mix(c,vec3(.052,.031,.022),cleft*.9);
    return mix(c,vec3(.225,.143,.074),far)*shade;
  }
  bool round_=id>${F0-.5}&&id<${F0+9.5}, plank=id>9.5&&id<49.5, kerb=id>49.5&&id<59.5;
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
  if(at.y<${(oo.top+.012).toFixed(3)}&&at.y>${(oo.top-.02).toFixed(3)}||kerb){ float in_=shadeOnBoards(q,at.y); lit*=1.-smoothstep(-soft,soft,in_); }
  c*=mix(vec3(1.),mix(round_?vec3(.500,.470,.550):vec3(.455,.430,.560),vec3(1.17,1.11,.99),lit),day);

  float last=smoothstep(.19,.24,uPierHour)*(1.-smoothstep(.31,.38,uPierHour)); if(last>0.&&(kerb||round_)){ float west=dot(normalize(n),normalize(vec3(-.90,.12,-.42))),e_=round_?smoothstep(.70-fw,.70+fw,west+.22*(slow-.5)):smoothstep(.42-fw,.42+fw,west)*.75+step(.5,n.y)*(1.-smoothstep(.010+.012*slow-soft,.010+.012*slow+soft,arris));
    c=mix(c,c*vec3(2.60,1.50,1.05)+vec3(.120,.040,.016),.80*last*min(1.,e_)*(1.-.75*end)*smoothstep(.30,.38,bnNoise(vec2(o.x*2.3+id,3.)))); }
  if(plank) c*=1.-.55*step(.5,n.y)*(1.-smoothstep(.006-soft,.006+soft,${(Pt.t-Pt.w).toFixed(4)}-abs(q.y)+.006*(slow-.5)));



  float dry=id>65.5&&id<67.5?1.:0.;
  float low=(round_?smoothstep(.46,.20,at.y):smoothstep(.30,.10,at.y))+.35*(1.-h.w)+.25*smoothstep(.2,.9,-n.z),moss=smoothstep(.70,.72+soft*3.,bnNoise(vec2(o.x*5.,s*37.)+id)*.50+rag*.22+.42*low)*step(n.y,.35)*(1.-end);
  c=mix(c,vec3(.150,.168,.056)*(.75+.5*rag),moss*.50*fine*(1.-.6*dry));

  float soak=at.y-sea+.040*(coarse-.5)+.012*(rag-.5),tall=round_?.190:.092,k=soft+.0015,wet=1.-smoothstep(tall-k,tall+k,soak);
  c=mix(c,silver*1.24,.55*(1.-smoothstep(tall+.013-k,tall+.013+k,soak))*(1.-wet)*smoothstep(.36,.42,slow)*(1.-dry));
  wet*=1.-dry; c=mix(c,c*vec3(.50,.52,.53),wet); float weed=1.-smoothstep(tall*.46-k,tall*.46+k,soak+.050*(bnNoise(vec2(s*24.,id))-.5)); c=mix(c,mix(vec3(.022,.034,.022),vec3(.066,.090,.036),smoothstep(.56,.62,rag)),weed*.78*(1.-dry));
  c=mix(c,vec3(.200,.225,.215),near*(1.-smoothstep(.0012,.0030,abs(at.y-sea-.010-.004*(coarse-.5))))*smoothstep(.40,.46,slow)*.7*(1.-dry));
  return c*shade;
}
`;function Pp(e,t){let o=e.onBeforeCompile;e.onBeforeCompile=n=>{o.call(e,n),Object.assign(n.uniforms,{uPierSea:t,uWoodTile:ft,uPierLow:Tn,uPierNone:Lt,uPierHour:Lr}),n.vertexShader=`attribute vec4 oak, oakHalf; varying vec4 vOak, vOakHalf;
`+n.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vOak=oak; vOakHalf=oakHalf;`),n.fragmentShader=`uniform float uPierSea; varying vec4 vOak, vOakHalf;
`+w1+Hr+T5+n.fragmentShader.replace("#include <opaque_fragment>",`outgoingLight=pierWood(vOak,vOakHalf,vSceneNormal,vSceneWorld,uPierSea);
#include <opaque_fragment>`)},e.customProgramCacheKey=()=>"pier-cut-planes"}function Cp(e,t){let{geometry:o}=e,{position:n,normal:r}=o.attributes;e.updateWorldMatrix(!0,!1);let s=e.matrixWorld.elements;if(Math.abs(s[1])+Math.abs(s[9])+Math.abs(s[4])+Math.abs(s[6])>.001||s[5]<=0)return;let a=1.538,i=.31,d=a+i,x=0;for(let h=0;h<n.count;h++){let c=n.getY(h)*s[5]+s[13];if(c>d||c<a-.002)continue;let u=n.getX(h)*s[0]+n.getZ(h)*s[8]+s[12],l=n.getX(h)*s[2]+n.getZ(h)*s[10]+s[14],v=a-t(u,l)+.045;if(!(v<=0||v>.61)){if(n.setY(h,n.getY(h)-v*(d-c)/(i*s[5])),r){let S=r.getX(h),y=r.getY(h)/(1+v/i),w=r.getZ(h),f=1/Math.max(1e-4,Math.sqrt(S*S+y*y+w*w));r.setXYZ(h,S*f,y*f,w*f)}x++}}return x&&(n.needsUpdate=!0,r&&(r.needsUpdate=!0),o.boundingBox=null,o.computeBoundingSphere()),x}function Ip(e,t,o,n,r,s){let a=e.position,i=e._root3q,d=n.elements,x=a.array,h=i.array;if(!(x instanceof Int16Array&&a.normalized&&h instanceof Int16Array))return()=>null;let c=a.isInterleavedBufferAttribute?a.data.stride:a.itemSize,u=a.offset||0,l=o.x/32767,v=o.y/32767,S=o.z/32767,y=d[0]/32767,w=d[5]/32767,f=d[10]/32767,g=r<=2.04?[2.04]:[1,4,8];function m(b,_,E,M,z,k,p){for(let L=b;L<_;L++){let R=t[L],A=t[L+1];if(R===A)continue;let T=h[R*4+3]*(8/32767);if(!T)continue;let W=d[12]+h[R*4]*y,B=d[13]+h[R*4+1]*w,N=d[14]+h[R*4+2]*f,I=(h[4*R]+32768>>11)*32+(h[4*R+2]+32768>>11),O=E[I];if(!O){O=new Float64Array(2+g.length*4);for(let Z=0;Z<O.length;Z+=2)O[Z]=1/0,O[Z+1]=-1/0;E[I]=O,O.number=M.push(O)-1}p[L-b]=O.number,z[0]=Math.min(z[0],W),z[2]=Math.min(z[2],N),k[0]=Math.max(k[0],W),k[2]=Math.max(k[2],N);let C=0,U=0,$=0,V=0,H=0,D=0;for(let Z=R*c+u,ne=A*c+u;Z<ne;Z+=c){let ae=x[Z],oe=x[Z+2];C=Math.min(C,ae),U=Math.max(U,ae),$=Math.min($,oe),V=Math.max(V,oe);let X=x[Z+1];H=Math.min(H,X),D=Math.max(D,X)}let F=v*Math.min(1,T);O[0]=Math.min(O[0],B+H*F),O[1]=Math.max(O[1],B+D*F);for(let Z=0;Z<g.length;Z++){let ne=Math.min(T,g[Z]),ae=2+Z*4;O[ae]=Math.min(O[ae],W+C*l*ne),O[ae+1]=Math.max(O[ae+1],W+U*l*ne),O[ae+2]=Math.min(O[ae+2],N+$*S*ne),O[ae+3]=Math.max(O[ae+3],N+V*S*ne)}}}return(b,_)=>{let E=[],M=g.map(()=>[]),z=[1/0,0,1/0],k=[-1/0,0,-1/0],p=new Uint16Array(_-b);m(b,_,[],E,z,k,p);for(let L of E)for(let R=0;R<g.length;R++){let A=new et,T=2+R*4;A.min.set(L[T]-.39,L[0]-.19,L[T+2]-.39),A.max.set(L[T+1]+.39,L[1]+.02,L[T+3]+.39),M[R].push(A)}return{min:z,max:k,groups:M,knobs:s,tileOf:p}}}var Fp=e=>/^WEB_island_mat$|^WEB_HM_shore_/.test(e.material.name)||/^path_|step_stone$/.test(e.name),qp={path_shale:.08,path_grass:.07,rod_fittings:.08},ja=[],oa=new _o;function Gp(e){return ja.length=0,e.traverse(t=>{t.isMesh&&(qp[t.name]||t.userData.within)&&ja.push(t)}),ja}function I0(e,t,o){let n=e.geometry;return n.boundingSphere||n.computeBoundingSphere(),oa.copy(n.boundingSphere).applyMatrix4(e.matrixWorld),e.userData.within?Math.hypot(oa.center.x-t.x,oa.center.z-t.z)-oa.radius>e.userData.within:oa.center.distanceTo(t)-oa.radius>qp[e.name]*o}function Up(e,t,o,n=()=>null,r=()=>[],s=null,a=()=>null,i=()=>null){let d=new ze,x=new It,h=[],c=new ze,u=new It,l=new j,v=new Ee,S=0,y=[];function w(k,p,L,R){let A=y[S-1]||={at:new ze().makeScale(0,0,0),look:null,block:null,bank:null,n:0};return p&&A.look&&A.at.equals(k)&&A.block===L&&A.bank===R&&(!L||L.solid)||(A.n++,A.at.copy(k),A.look=p,A.block=L,A.bank=R),A.n}let f=Us(new ze),g=new Map;function m(k,p){if(!k||!p)return k||p||null;let L=g.get(p);return(!L||L.bank!==k)&&g.set(p,L={bank:k,hides:R=>k.hides(R)||p.hides(R)}),L}function b(){for(;h.length;)h.pop().isolaOccluded=!1}function _(k,p=!1){if(s)for(let L of s.bodies)L.mesh.isolaRanges=!p&&k>0&&L.shown?.[k-1]||null;for(let L of t)L.mesh.isolaRanges=k>0&&L.runs?.[k-1]?.live?L.runs[k-1]:null}let E=e.onBeforeRender,M=e.onAfterShadows,z=e.onAfterRender;return e.onBeforeRender=function(k,p,L){E.apply(this,arguments),S++;let R=o.bladeView!==!1&&!o.lodRangeOff&&L.isPerspectiveCamera&&!L.isArrayCamera;R&&x.setFromProjectionMatrix(d.multiplyMatrices(L.projectionMatrix,L.matrixWorldInverse));let A=R&&o.houseHides!==!1?n(L):null,T=R&&o.bankHides!==!1?i(L):null,W=m(T,A),B=o.bankBodies!==!1&&T?.things||null,N=R&&s?a(L):null,I=w(d,R,A,T);for(let U of t){let{mesh:$,c:V,width:H}=U;if(!V.cells)continue;let D=(U.runs||=[])[S-1]||={starts:new Int32Array(V.cells.first.length),counts:new Int32Array(V.cells.first.length),count:0,live:!1};if(D.live=!o.lodRangeOff,!D.live||!$.visible||$.isolaOccluded)continue;let F=V.cells.groups[H];(D.sight!==I||D.boxes!==F||D.culled!==$.frustumCulled||!iu(D.pass,U.pass))&&(lu(U,F,R&&$.frustumCulled?x:null,$.frustumCulled?W:null,D),D.sight=I,D.boxes=F,D.culled=$.frustumCulled,D.pass=U.pass),!D.count&&R&&$.frustumCulled&&($.isolaOccluded=!0,h.push($))}let O=null;if(s)for(let U of s.bodies){let{mesh:$}=U,V=U.shown||=[];R&&U.frame&&U.frame!==O&&(O=U.frame,u.setFromProjectionMatrix(c.copy(U.frame).invert().premultiply(d)),k?.getDrawingBufferSize&&o.roomLevels!==!1?(l.setFromMatrixPosition(L.matrixWorld).applyMatrix4(U.frame),l.grain=fu.px/(.5*L.projectionMatrix.elements[5]*k.getDrawingBufferSize(v).y)):l.grain=0),R&&$.userData.early&&$.visible&&$.onBeforeRender(k,p,L);let H=R&&o.bodyRuns!==!1&&$.visible&&!$.isolaOccluded?s.pass(U,S-1,U.frame?u:x,U.indoors?N:m(U.frame||Fp($)?null:B,U.house&&A?.solid?o.houseSelf===!1?null:A.self||null:A),U.frame?l:null,N||A&&!A.solid?0:I):null;V[S-1]=H,H&&!H.count&&($.isolaOccluded=!0,h.push($))}if(R&&ja.length&&k?.getDrawingBufferSize&&o.faint!==!1){l.setFromMatrixPosition(L.matrixWorld);let U=.5*Math.abs(L.projectionMatrix.elements[5])*(k.getRenderTarget()?.height||k.getDrawingBufferSize(v).y);for(let $ of ja)$.visible&&!$.isolaOccluded&&I0($,l,U)&&($.isolaOccluded=!0,h.push($))}let C=m(B,A?.solid?A:null);if(C)for(let{mesh:U,drift:$}of r())(C===A||!Fp(U))&&U.visible&&!U.isolaOccluded&&U.geometry.boundingBox&&C.hides(f.local(U,$))&&(U.isolaOccluded=!0,h.push(U));_(S,!0)},e.onAfterShadows=function(){b(),_(S),M&&M.apply(this,arguments)},e.onAfterRender=function(){z&&z.apply(this,arguments),S=Math.max(0,S-1),_(S)},()=>{b(),S=0,_(0)}}var R5=e=>e!==0&&(e&1)===0,Vp=(e,t)=>e?t?Math.max(2,e&-2):e|1:0,$p=(e,t,o)=>(e===4||e===6)&&t.length===(e-2)*3&&o.startsWith(t.join()+",");function jp(e,t,o,n,r,s){if(e.getY(t+o-1)===e.getY(t)&&e.getX(t+o-1)===e.getX(t))return 0;let a=n+Math.min(e.getY(t),e.getY(t+1))*s.y-r;if(!(a>.05&&a<.8))return 0;for(let i=t;i<t+2;i++)e.setY(i,e.getY(i)-(a+.02)/s.y);return a}function Kp(e,t,o,n,r){let s=1/0,a=-1/0;for(let d=t;d<t+o;d++){let x=e.getY(d);x<s&&(s=x),x>a&&(a=x)}let i=n+s*r;return i>.03&&i<1&&(a-s)*r>.02?i+.02:0}function Xp(e,t,o,n,r){if(!(n>.05&&n<1))return 0;let s=1/0,a=-1/0;for(let i=t;i<t+o;i++){let d=e.getY(i);d<s&&(s=d),d>a&&(a=d)}if(n+s*r>.06||(a-s)*r<.02)return 0;for(let i=t;i<t+o;i++)e.setY(i,e.getY(i)+n/r);return n}function Yp(e,t,o){let n=r=>Math.max(-32767,Math.min(32767,Math.round(r)));for(let r=0;r<t.length;r++){let s=3*(t[r]+o[r]-2),a=s+3,i=s-6,d=s-3,x=0,h=0;for(let u=0;u<3;u++){let l=e[s+u]+e[a+u]-e[i+u]-e[d+u],v=e[a+u]-e[s+u];x+=l*l/4,h+=v*v}let c=Math.min(.8,.9*Math.sqrt(h)/Math.max(1,Math.sqrt(x)));for(let u=0;u<3;u++){let l=(e[s+u]+e[a+u])/2,v=l+c*(l-(e[i+u]+e[d+u])/2),S=.03*(e[a+u]-e[s+u]);e[s+u]=n(v-S),e[a+u]=n(v+S)}}}var A5=.27,D5=.23,q0=.22;function Zp(e,t,o,n){let r=0,s=[0,0,0,0];for(let a=o;a<n;){if(!R5(t[a*4+3])){a++;continue}let i=a*3;a+=8;let d=0,x=0,h=!1,c=0,u=0,l=0,v=0,S=0,y=0;for(let b=0;b<4;b++){let _=i+b*6,E=e[_+3]-e[_],M=e[_+4]-e[_+1],z=e[_+5]-e[_+2],k=(e[_]+e[_+3])/2,p=(e[_+1]+e[_+4])/2,L=(e[_+2]+e[_+5])/2;s[b]=Math.sqrt(E*E+M*M+z*z),s[b]>x&&(x=s[b]),b&&(d+=Math.sqrt((k-v)**2+(p-S)**2+(L-y)**2),E*c+M*u+z*l<0&&(h=!0)),c=E,u=M,l=z,v=k,S=p,y=L}if(!d||!h&&x<=A5*d&&s[3]<=q0*1.6*x)continue;r++;let w=Math.min(1,D5*d/x),f=0,g=0,m=0;for(let b=0;b<4;b++){let _=i+b*6,E=(e[_+3]-e[_])*f+(e[_+4]-e[_+1])*g+(e[_+5]-e[_+2])*m<0?-1:1,M=E*.5*w*(b===3&&s[3]>q0*x?q0*x/s[3]:1);for(let z=0;z<3;z++){let k=(e[_+z]+e[_+z+3])/2,p=M*(e[_+z+3]-e[_+z]);e[_+z]=Math.round(k-p),e[_+z+3]=Math.round(k+p)}f=e[_+3]-e[_],g=e[_+4]-e[_+1],m=e[_+5]-e[_+2]}}return r}async function Qp(e,t,o,n){let r=new Uint32Array(e.count+1),s=new Uint16Array(e.count),a=0;for(let i=0;i<e.count;i++){i&&!(i&16383)&&await n();let d=e.getX(i);r[i+1]=r[i]+d,s[i]=Math.round(t.getX(i)*65535),(!o||s[i]<32768||s[i]===65535)&&(a+=d)}return{fileStart:r,bph:s,capacity:a}}async function Jp(e,t,o,n,r=!1){let s=e.position,a=e.color,i=e._height4;if(Object.keys(e).length!==3||!s?.normalized||!a?.normalized||!i?.normalized||s.itemSize!==3||a.itemSize!==3||i.itemSize!==4||s.data?.stride!==4||a.data?.stride!==4||s.offset||a.offset||i.isInterleavedBufferAttribute||s.count!==a.count||s.count!==i.count||!(s.array instanceof Int16Array&&a.array instanceof Uint8Array&&i.array instanceof Uint8Array))return null;let d=s.array,x=a.array,h=i.array,c=t.length-1,u=t[c],l=r||u===s.count,v=l?d:new Int16Array(3*u),S=l?x:new Uint8Array(4*u);function y(w,f){let g=3*t[w],m=4*t[w];for(let b=w;b<f;b++){let _=4*t[b+1];for(let E=4*o[b];m<_;E+=4)v[g++]=d[E],v[g++]=d[E+1],v[g++]=d[E+2],S[m++]=x[E],S[m++]=x[E+1],S[m++]=x[E+2],S[m++]=h[E]}}for(let w=0;w<c;w+=8192)w&&await n(),y(w,Math.min(w+8192,c));return{position:new we(v.subarray(0,3*u),3,!0),paint(w,f,g){let m=new Rf(S.subarray(4*f,4*g),4);w.setAttribute("color",new ya(m,3,0,!0)),w.setAttribute("_height4",new ya(m,1,3,!0))}}}var B5=2.823529411764706,H5=2,N5=130,G0=e=>(e=Math.imul(e^e>>>15,739982445),e=Math.imul(e^e>>>12,695872825),((e^e>>>15)>>>0)/4294967296);function eh(e,t,o=0,n=65536){let{nb:r,cnt:s,pat:a,root:i,phase:d,pos:x,hf:h,col:c}=e,u=new Uint32Array(r+1),l=new Map,v=new Map;for(let b=0;b<r;b++)u[b+1]=u[b]+s[b];let S=b=>a[b]*16+s[b],y=(b,_)=>(b+512)*1024+_+512,w=b=>[i[b*3]*1,i[b*3+2]*.68];for(let b=0;b<r;b++)if(d[b]<t){let[_,E]=w(b),M=y(Math.floor(_/256),Math.floor(E/256)),z=l.get(M);z||l.set(M,z=[]),z.push(b),z=v.get(S(b)),z||v.set(S(b),z=[]),z.push(b)}let f=new Float32Array(r);for(let b=0;b<r;b++)if(d[b]<t){let _=255;for(let E=u[b];E<u[b+1];E++)_=Math.min(_,h[E*4]);f[b]=_*B5}let g=(b,_,E)=>{let M=i[b*3+1]*.033,z=Math.floor(_/256),k=Math.floor(E/256),p=0,L=0;for(let R=z-1;R<=z+1;R++)for(let A=k-1;A<=k+1;A++)for(let T of l.get(y(R,A))||[]){if(f[T]>600)continue;let W=i[T*3]*1-_,B=i[T*3+2]*.68-E,N=1/(W*W+B*B+900);p+=N*(i[T*3+1]*.033-f[T]),L+=N}return L?M-p/L:0},m=0;for(let b=0;b<r;b++){if(d[b]<t||d[b]>=n)continue;let[_,E]=w(b),M=G0(o+b),z=G0(o+b+1540483477),k=M*6.283185307179586,p=380+380*z,L=_+p*Math.cos(k),R=E+p*Math.sin(k),A=S(b),T=-1,W=1/0,B=Math.floor(L/256),N=Math.floor(R/256),I=g(b,_,E);if(I>N5)continue;for(let D=0;D<=3&&(D-1)*256<W;D++)for(let F=B-D;F<=B+D;F++)for(let Z=N-D;Z<=N+D;Z++)if(Math.max(Math.abs(F-B),Math.abs(Z-N))===D)for(let ne of l.get(y(F,Z))||[]){if(S(ne)!==A)continue;let ae=Math.hypot(i[ne*3]*1-L,i[ne*3+2]*.68-R)+H5*Math.abs(f[ne]-I);ae<W&&(W=ae,T=ne)}if(T<0){let D=v.get(A);if(!D)continue;T=D[Math.floor(z*D.length)]}let O=(G0(o+b+461845907)-.5)*.9,C=Math.cos(O),U=Math.sin(O),$=u[b]*4,V=u[T]*4,H=s[b]*4;for(let D=0;D<H;D+=4){let F=x[V+D],Z=x[V+D+2];x[$+D]=Math.round(C*F+U*Z),x[$+D+1]=x[V+D+1],x[$+D+2]=Math.round(C*Z-U*F),h[$+D]=h[V+D],c[$+D]=c[V+D],c[$+D+1]=c[V+D+1],c[$+D+2]=c[V+D+2]}m++}return m}var j0="ISOLA_meadow_codec",W5=843271497,V0=11,Mi=1<<V0,th=1<<23,ki=64,$0=ki+88,O5=0,P5=1,C5=11,F5=12,I5=13,q5=14,G5=24,ah=32,sh=ah+128,ih=sh+64,lh=ih+48,oh=lh+8;var nh=e=>e>>>1^-(e&1),U5=255/720,ch=8192,Ai=32768,V5=e=>{let t=Math.imul(e^e>>>16^1013904242,73244475);return t=Math.imul(t^t>>>15,739982445),t^=t>>>14,(t>>>8)%65535};function zi(e,t,o){e[t]=o-.5,e[t+1]=o+.5}function Ti(e,t,o,n){return Math.round((o-(e[t]+e[t+1])*.5)*n)}function Li(e,t,o,n,r){let s=Ti(e,t,o,r),a=o-.5-s*n,i=o+.5-s*n,d=a>e[t]?a:e[t],x=i<e[t+1]?i:e[t+1];return d<x?(e[t]=d,e[t+1]=x,!0):(e[t]=a,e[t+1]=i,!1)}var $5=(e,t)=>e>>t&1&&e>>t+1===0;function U0(e,t,o,n,r,s,a){let i=new Float64Array(2),d=!1;for(let x=0;x<o;x++){if($5(a,x))continue;if(!d){zi(i,0,e[(t+x)*4+n]),d=!0;continue}let h=e[(t+x)*4+n],c=Ti(i,0,h,s),u=Math.round(c*r+i[0]),l=Math.round(c*r+i[1]);if(h!==u&&(h!==l||l===u)||!Li(i,0,h,r,s))return 0}return 1}function j5(e,t,o){let n=255;for(let s=0;s<o;s++)e[(t+s)*4]<n&&(n=e[(t+s)*4]);let r=0;for(let s=0;s<o;s++)e[(t+s)*4]===n&&(r|=1<<s);return r}function K5(e,t,o,n){let{nb:r,cnt:s,pat:a,root:i}=o,d=0,x=0,h=0;for(let u=0;u<r;u++){if(n.upTo&&o.phase[u]>=n.upTo)continue;let l=s[u]=e.res(O5,8,s[u]);a[u]=e.res(P5+(l<9?l:9),0,a[u]),d=i[u*3]=e.res(C5,d,i[u*3]),x=i[u*3+1]=e.res(F5,x,i[u*3+1]),h=i[u*3+2]=e.res(I5,h,i[u*3+2])}let c=new Uint32Array(r+1);for(let u=0;u<r;u++)c[u+1]=c[u]+s[u];rh(e,o,n,c,!0),t&&rh(t,o,n,c,!1)}function rh(e,t,o,n,r){let{nb:s,cnt:a,pat:i,phase:d,pos:x,hf:h,col:c}=t,u=e.enc,l=o.w,v=o.cw,S=o.cs,y=[o.step[0],o.step[2],o.step[1]],w=y.map(k=>1/k),f=new Float64Array(24),g=new Float64Array(32),m=new Float64Array(6),b=new Float64Array(3),_=[];for(let k of Object.keys(l)){let p=new Float64Array(256);l[k].forEach((L,R)=>{L&&L.forEach((A,T)=>A.forEach((W,B)=>{p[(R*4+T)*8+B]=W}))}),_[k]=p}let E=128,M=128,z=128;for(let k=0;k<s;k++){if(d[k]<ch!==r)continue;let p=n[k],L=a[k],R=i[k],A=R===0&&L===8?0:1,T=_[R],W=v[R],B=e.res(q5+(L<9?L:9),3,u?j5(h,p,L):0),N=e.res(G5+A,5,u?U0(x,p,L,0,y[0],w[0],B)|U0(x,p,L,1,y[1],w[1],B)<<1|U0(x,p,L,2,y[2],w[2],B)<<2:0),I=0,O=0,C=0,U=!1;for(let H=0;H<L;H++){let D=(p+H)*4,F=B>>H&1,Z=F&&B>>H+1===0,ne=ah+(A*8+(H<7?H:7))*8;if(Z)x[D]=e.res(ne+6,-I,x[D]),x[D+2]=e.res(ne+6,-C,x[D+2]),x[D+1]=e.res(ne+6,-O,x[D+1]);else{if(H===0)b[0]=0,b[1]=0,b[2]=0;else if(T){let ee=f[0],fe=f[1],Q=f[2],te=H*32;for(let J=1;J<H;J++){let Y=g[J*4],ie=g[J*4+1],de=g[J*4+2],ve=T[te+J-1],ue=T[te+8+J-1];ee+=ve*Y-ue*de,Q+=ve*de+ue*Y,fe+=T[te+16+J-1]*ie+T[te+24+J-1]*g[J*4+3]}b[0]=ee,b[1]=fe,b[2]=Q}else b[0]=f[(H-1)*3],b[1]=f[(H-1)*3+1],b[2]=f[(H-1)*3+2];for(let ee=0;ee<3;ee++){let fe=D+ee;if(U&&N>>ee&1){let Q=y[ee],te=e.res(ne+3+ee,Ti(m,ee*2,b[ee],w[ee]),u?Ti(m,ee*2,x[fe],w[ee]):0),J=te*Q+m[ee*2],Y=te*Q+m[ee*2+1],ie=Math.round(J),de=Math.round(Y);if(ie===de)x[fe]=ie;else{let ve=(ie+.5-J)/(Y-J),ue=ve<0?0:ve>=1?7:Math.floor(ve*8);x[fe]=ie+e.res(lh+ue,0,x[fe]-ie)}}else x[fe]=e.res(ne+ee,Math.round(b[ee]),x[fe])}}let ae=x[D],oe=x[D+1],X=x[D+2];if(f[H*3]=ae,f[H*3+1]=oe,f[H*3+2]=X,H){let ee=ae-f[0],fe=X-f[2];g[H*4]=ee,g[H*4+1]=oe-f[1],g[H*4+2]=fe,g[H*4+3]=Math.sqrt(ee*ee+fe*fe)}F&&(I+=ae,O+=oe,C+=X),!Z&&(U?(N&1&&Li(m,0,ae,y[0],w[0]),N&2&&Li(m,2,oe,y[1],w[1]),N&4&&Li(m,4,X,y[2],w[2])):(zi(m,0,ae),zi(m,2,oe),zi(m,4,X),U=!0))}let $=-1;for(let H=0;H<L;H++){let D=(p+H)*4,F=B>>H&1,Z=sh+(A*8+(H<7?H:7))*4,ne;if(F&&$>=0)ne=e.res(Z,$,h[D]);else{let ae=-1,oe=-1;for(let ee=H-1;ee>=0;ee--){let fe=h[(p+ee)*4];if(fe>0&&fe<255){ae=ee;break}oe<0&&(oe=ee)}let X=ae>=0?1:2;if(ae<0&&(ae=oe),ae>=0){let ee=Math.round(h[(p+ae)*4]+U5*(f[H*3+1]-f[ae*3+1]));ee=ee<0?0:ee>255?255:ee,ne=e.res(Z+X,ee,h[D])}else ne=e.res(Z+3,0,h[D])}h[D]=ne,F&&$<0&&($=ne)}let V=p*4;for(let H=0;H<L;H++){let D=(p+H)*4,F=A*8+(H<7?H:7),Z=ih+F*3,ne=W&&W[H],ae,oe,X;if(H===0)ae=M,oe=E,X=z;else if(ne){let Y=c[V],ie=c[V+1],de=c[V+2],ve=ne[0],ue=ne[1],K=ne[2];oe=Y+ve[H-1],ae=ie+ue[H-1],X=de+K[H-1];for(let re=1;re<H;re++){let ce=V+re*4;oe+=ve[re-1]*(c[ce]-Y),ae+=ue[re-1]*(c[ce+1]-ie),X+=K[re-1]*(c[ce+2]-de)}}else oe=c[D-4],ae=c[D-3],X=c[D-2];let ee=e.res(Z+1,Math.round(ae),c[D+1]),fe=ee-ae,Q=S[F],te=e.res(Z,Math.round(oe+Q[0]*fe),c[D]),J=e.res(Z+2,Math.round(X+Q[1]*fe),c[D+2]);c[D]=te,c[D+1]=ee,c[D+2]=J,H===0&&(E=te,M=ee,z=J)}}}function fh(e){let t=0,o=()=>{let a=0,i=0,d;do d=e[t++],a+=(d&127)*2**i,i+=7;while(d&128);return a},n=new Uint32Array(oh*$0),r=new Uint8Array(oh*Mi),s=o();for(let a=0;a<s;a++){let i=o(),d=o(),x=0,h=0;for(let c=0;c<d;c++){x+=o();let u=o();n[i*$0+x]=u|h<<16,r.fill(x,i*Mi+h,i*Mi+h+u),h+=u}}return{fc:n,lut:r}}var Ri=class{constructor(t,o,n){this.enc=!1,this.fc=t.fc,this.lut=t.lut,this.buf=o,this.p=4,this.x=(o[0]|o[1]<<8|o[2]<<16|o[3]<<24)>>>0,this.bits=n,this.bp=0,this.acc=0,this.nacc=0}raw(t){for(;this.nacc<t;)this.acc|=(this.bits[this.bp++]|0)<<this.nacc,this.nacc+=8;let o=this.acc&(1<<t)-1;return this.acc>>>=t,this.nacc-=t,o}res(t,o){let n=this.x,r=n&Mi-1,s=this.lut[t<<V0|r],a=this.fc[t*$0+s];if(n=(a&65535)*(n>>>V0)+r-(a>>>16),n<th){let x=this.buf;do n=(n<<8|x[this.p++])>>>0;while(n<th)}if(this.x=n,s<ki)return o+nh(s);let i=s-ki,d=i>>2;return o+nh(((4|i&3)<<d|this.raw(d))+ki-4)}};function uh(e){let t=e instanceof Uint8Array?e:new Uint8Array(e),o=new DataView(t.buffer,t.byteOffset,t.byteLength);if(o.getUint32(0,!0)!==W5)throw new Error("meadow codec: not a packed meadow (or an older one)");let n=o.getUint32(4,!0),r=JSON.parse(new TextDecoder().decode(t.subarray(8,8+n)));return r.body=8+n,r}function X5(e,t){return{nb:e,nv:t,cnt:new Uint8Array(e),pat:new Uint8Array(e),root:new Int16Array(e*3),phase:new Uint16Array(e),pos:new Int16Array(t*4),hf:new Uint8Array(t*4),col:new Uint8Array(t*4)}}function mh(e,t,o,n,r,s=!1){let a=X5(o.nb,o.nv);for(let i=0;i<o.nb;i++)a.phase[i]=V5(o.b0+i);return K5(new Ri(e,n.rans,n.bits),r?new Ri(e,r.rans,r.bits):null,a,t),s&&!r&&eh(a,ch,o.b0,s===!0?65536:s),Y5(a)}var dh={position:[4,2,"v"],height:[4,1,"v"],color:[4,1,"v"],root:[4,2,"b"],phase:[2,2,"b"],count:[4,1,"b"],pattern:[4,1,"b"]};function Y5(e){let{nb:t}=e,o=new Int16Array(t*4),n=new Uint16Array(t*2),r=new Uint8Array(t*4),s=new Uint8Array(t*4);for(let a=0;a<t;a++)o[a*4]=e.root[a*3],o[a*4+1]=e.root[a*3+1],o[a*4+2]=e.root[a*3+2],n[a*2]=e.phase[a],r[a*4]=e.cnt[a],s[a*4]=e.pat[a];return{position:e.pos.buffer,height:e.hf.buffer,color:e.col.buffer,root:o.buffer,phase:n.buffer,count:r.buffer,pattern:s.buffer}}function K0(e,t,o,n){let r=t instanceof Uint8Array?t:new Uint8Array(t),s=e.body+e.tablesLength+n.a,a={rans:r.subarray(s,s+n.aRans),bits:r.subarray(s+n.aRans,s+n.aRans+n.aBits)},i=null;if(o){let d=o instanceof Uint8Array?o:new Uint8Array(o);i={rans:d.subarray(n.b,n.b+n.bRans),bits:d.subarray(n.b+n.bRans,n.b+n.bRans+n.bBits)}}return{a,b:i}}function X0(e,t){return(t instanceof Uint8Array?t:new Uint8Array(t)).subarray(e.body,e.body+e.tablesLength)}async function ph({o:e,mat:t,name:o,table:n,meshes:r,homeInverse:s,groundY:a,ground:i,footprint:d,half:x,maxWidth:h,knobs:c,rootQuant:u,windify:l,breathe:v,expanded:S}){let y=e.geometry,w=n.geometry||n.children[0]?.geometry,f=y.userData||{};Et({type:"stage",stage:"expanding"});let g=f.patterns||[],m={root:w.attributes.position,col:w.attributes.color||null,ph:w.attributes._phase,cnt:w.attributes._count,pat:w.attributes._pattern},b=!!y.attributes.color,_=m.root.count,E=y.attributes.position.count,M=performance.now();n.updateWorldMatrix(!0,!1);let z=(n.geometry?n:n.children[0]).matrixWorld,k=new j,p=Uint16Array.from({length:_},(K,re)=>m.pat.getX(re)),L=g.map(K=>K.join()===Gs),R=g.map(K=>K.length/3),A=g.map(K=>K.join()===Gs?x?nu:ou:K),T=X1(y,e.scale,s,i,d),W=x,{fileStart:B,bph:N,capacity:I}=await Qp(m.cnt,m.ph,W,v),O=new Int16Array(I*4),C=b?null:new Uint8Array(I*3),U=new Uint16Array(I),$=0,V=g.map(K=>$p(Math.max(...K)+1,K,Gs)),H=[],D=[],F=new Uint32Array(_+1),Z=new Float32Array(_*3);for(let K=0;K<_;K++){(K&16383)===0&&K&&await v({type:"stage",stage:"expanding",frac:.6*K/_});let re=Math.round(m.root.getX(K)*32767),ce=Math.round(m.root.getY(K)*32767),Me=Math.round(m.root.getZ(K)*32767);k.set(re,ce,Me).divideScalar(32767).applyMatrix4(z),Z[K*3]=k.x,Z[K*3+1]=k.y,Z[K*3+2]=k.z;let be=B[K+1]-B[K],We=N[K];if(F[K]=$,N[K]=We===65535?0:We,W&&N[K]>=Ai)continue;let Le=T(k.x,k.y,k.z,B[K],be,N[K]/65535),Ae=Le?be:W?0:be&1;if(!Ae)continue;let ye=Le?K1(k.x,k.y,k.z,s,a,y.attributes.position,B[K],e.scale):0;Le&&!V[p[K]]&&(ye-=Kp(y.attributes.position,B[K],be,k.y+ye-a(k.x,k.z),e.scale.y)),Le&&V[p[K]]&&(H.push($),D.push(be),jp(y.attributes.position,B[K],be,k.y,a(k.x,k.z),e.scale)),Le&&(ye-=Xp(y.attributes.position,B[K],be,k.y+ye-a(k.x,k.z),e.scale.y));let Te=ce+Math.round(ye*(32767/z.elements[5])),Ze=Vp(Le,be===8&&L[p[K]]);for(let Ve=0;Ve<Ae;Ve++){let Qe=($+Ve)*4;O[Qe]=re,O[Qe+1]=Te,O[Qe+2]=Me,O[Qe+3]=Ze,U[$+Ve]=We}if(C){let Ve=Math.round(m.col.getX(K)*255),Qe=Math.round(m.col.getY(K)*255),Zt=Math.round(m.col.getZ(K)*255);for(let wt=0;wt<Ae;wt++)C[($+wt)*3]=Ve,C[($+wt)*3+1]=Qe,C[($+wt)*3+2]=Zt}$+=Ae}F[_]=$,B[_]!==E&&console.warn("meadow repack: vertex count mismatch",B[_],E);let ne=K=>F[K+1]>F[K]&&O[F[K]*4+3]!==0;{let K=new j,re=new Wt,ce=new j;z.decompose(K,re,ce),Math.abs(re.w)<.9999&&console.warn("meadow repack: the table node is rotated; roots will be off"),u.c.value.copy(K),u.h.value.copy(ce)}y.attributes._height&&!y.attributes._height4&&(y.setAttribute("_height4",y.attributes._height),y.deleteAttribute("_height"));let ae={},oe=K=>{let re=K.isInterleavedBufferAttribute?K.data.array:K.array,ce=K.itemSize,Me=K.isInterleavedBufferAttribute?K.data.stride:ce,be=K.isInterleavedBufferAttribute?K.offset:0,We=new re.constructor($*ce);for(let Le=0;Le<_;Le++){let Ae=F[Le+1]-F[Le];if(!Ae)continue;let ye=F[Le]*ce,Te=B[Le]*Me+be;for(let Ze=0;Ze<Ae;Ze++,ye+=ce,Te+=Me)for(let Ve=0;Ve<ce;Ve++)We[ye+Ve]=re[Te+Ve]}return new we(We,ce,K.normalized)},X=await Jp(y.attributes,F,B,v,!W);if(X){ae.position=X.position,Yp(X.position.array,H,D);for(let K=0;K<_;K+=32768)Zp(X.position.array,O,F[K],F[Math.min(_,K+32768)]),await v()}else for(let[K,re]of Object.entries(y.attributes))ae[K]=$<E?oe(re):re;W&&await v(),ae._root3q=new we(O.subarray(0,$*4),4,!0),ae._phase=new we(U.subarray(0,$),1,!0),C&&(ae.color=new we(C.subarray(0,$*3),3,!0));let ee=(K,re,ce)=>K.isInterleavedBufferAttribute?new ya(K.data,K.itemSize,K.offset+re*K.data.stride,K.normalized):new we(K.array.subarray(re*K.itemSize,ce*K.itemSize),K.itemSize,K.normalized),fe=w.userData||{},Q=Ip(ae,F,e.scale,z,h,c),te=fe.bladeChunks&&fe.bladeChunks.length?fe.bladeChunks:[{bladeStart:0,bladeCount:_}],J=(K,re)=>k.set(K[re],K[re+1],K[re+2]).divideScalar(32767).applyMatrix4(z).toArray().map(Math.fround),Y=(K,re,ce)=>{if(!K.runs)return ie(re,ce);let Me=Math.ceil(K.bladeCount/4),be=K.runs.slice(Math.floor((re-K.bladeStart)/Me),Math.ceil((ce-K.bladeStart)/Me)),We=be.map(Ae=>J(Ae,0)),Le=be.map(Ae=>J(Ae,3));return{min:[0,1,2].map(Ae=>Math.min(...We.map(ye=>ye[Ae]))),max:[0,1,2].map(Ae=>Math.max(...Le.map(ye=>ye[Ae])))}};function ie(K,re){let ce=1/0,Me=1/0,be=1/0,We=-1/0,Le=-1/0,Ae=-1/0;for(let ye=K*3;ye<re*3;ye+=3){let Te=Z[ye],Ze=Z[ye+1],Ve=Z[ye+2];ce=Math.min(ce,Te),Me=Math.min(Me,Ze),be=Math.min(be,Ve),We=Math.max(We,Te),Le=Math.max(Le,Ze),Ae=Math.max(Ae,Ve)}return{min:[ce,Me,be],max:[We,Le,Ae]}}let de=[];for(let K=0;K<te.length;K++){let re=te[K],ce=re.bladeStart+re.bladeCount,{min:Me,max:be}=Y(re,re.bladeStart,ce),We=re.max?[0,1,2].map(Te=>Math.max(re.max[Te]-be[Te],Me[Te]-re.min[Te],0)):[1,1,1],Le=Math.ceil(re.bladeCount/4),Ae=W?F:B,ye=re.bladeStart;for(;ye<ce;){let Te=ye,Ze=0;for(;Te<ce&&Te-ye<Le;){let se=Ae[Te+1]-Ae[Te];if(Ze+se>65535)break;Ze+=se,Te++}Te===ye&&(Te=ye+1);let Ve=1048576,Qe=Q(ye,Te),{tileOf:Zt}=Qe,wt=new Float64Array(Te-ye),zt=0,ro=0,Ln=0;for(let se=ye;se<Te;se++)ne(se)&&(wt[zt++]=(Zt[se-ye]*65536+N[se])*Ve+(se-ye),ro+=R[p[se]]||0,Ln+=A[p[se]]?.length||0);wt.subarray(0,zt).sort();let wo=new Uint16Array(ro*3+Ln),Er=new Float32Array(zt),Yn=new Uint32Array(zt),Co=new Uint32Array(zt),pa=ro*3,ha=F[ye],yl=F[Te],ms=0,ds=0,P=pa;Qe.first=new Uint32Array(Qe.groups[0].length+1).fill(zt),delete Qe.tileOf;for(let se=0;se<zt;se++){let pe=ye+wt[se]%Ve,ke=N[pe];for(;ds<=Zt[pe-ye];)Qe.first[ds++]=se;let Ne=g[p[pe]],je=F[pe]-ha;for(let mt=0;mt<Ne.length;mt++)wo[ms++]=je+Ne[mt];Er[se]=Math.fround(ke/65535),Yn[se]=ms;let bt=A[p[pe]];for(let mt=0;mt<bt.length;mt++)wo[P++]=je+bt[mt];Co[se]=P}let{min:q,max:G}=Y(re,ye,Te);for(let se=0;se<3;se++)q[se]-=We[se],G[se]+=We[se];de.push({vA:ha,vB:yl,index:wo,min:q,max:G,lodR1:Er,lodEnd:Yn,slimEnd:Co,whole:pa,cells:Qe}),ye=Te}await v({type:"stage",stage:"expanding",frac:.6+.4*(K+1)/te.length})}n.removeFromParent(),w.dispose(),S(),console.info(`meadow repack: ${_} blades, ${$+" of "+E+(W?" verts (phone: half the blades)":" verts")}, ${g.length} patterns, ${de.length} sub-chunks (uint16) expanded in ${(performance.now()-M).toFixed(0)} ms`),e.updateWorldMatrix(!0,!1);let ve=new j;e.matrixWorld.decompose(new j,new Wt,ve),t.vertexColors=!0,t.needsUpdate=!0,l(t,"blade",!0,ve.toArray(),!0,!0,!0);let ue=[];de.forEach((K,re)=>{let ce=new qe;for(let[We,Le]of Object.entries(ae))ce.setAttribute(We,ee(Le,K.vA,K.vB));X&&X.paint(ce,K.vA,K.vB),ce.setIndex(new we(K.index,1)),K.index=null;let Me=new et;Me.min.set(...K.min).divide(e.scale),Me.max.set(...K.max).divide(e.scale),ce.boundingBox=Me,ce.boundingSphere=Me.getBoundingSphere(new _o),ce.userData=y.userData;let be;re===0?(be=e,e.geometry=ce):(be=new Re(ce,e.material),be.name=e.name+"_c"+re,be.userData=e.userData,be.castShadow=e.castShadow,be.receiveShadow=e.receiveShadow,e.parent.add(be),be.position.copy(e.position),be.quaternion.copy(e.quaternion),be.scale.copy(e.scale),r.push(be)),ue.push(be),sn.push({mesh:be,c:K})}),y.dispose(),console.info(`blades: ${ue.length} frustum-culled sub-chunks`),e.userData.keepPainted=!0,e.userData.shadowRole={material:o,cast:!1,receive:!0,response:"meadow"}}var Ka=-3.52,hh=.812,Di=.28,Z5=.015,{abs:Q5,floor:vh,max:J5,min:xh,round:gh}=Math;function eg(e){let t=Tt.x[0]+.12,o=Tt.x[1]-.12,n=xh(Ka-Tt.z[0],Tt.z[1]-Ka)-.12,r=gh((o-t)/Di),s=gh((n-.06)/Di),a=new j,i=[],d=[],x=[0,1].map(()=>new Float32Array((r+1)*(s+1)).fill(1/0));for(let[h,c]of e)for(let u=0;u<h.count;u++){a.fromBufferAttribute(h,u).applyMatrix4(c);let l=Q5(a.z-Ka),v=vh((a.x-t)/Di),S=vh((l-.06)/Di),y=a.y+hh*l,w=x[a.z>Ka?1:0];for(let f of[v,v+1])for(let g of[S,S+1])f>=0&&f<=r&&g>=0&&g<=s&&(w[g*(r+1)+f]=xh(w[g*(r+1)+f],y))}return x.forEach((h,c)=>{let u=i.length/3,l=0;for(let v of h)v<1/0&&(l=J5(l,v));if(l)for(let v=0;v<=s;v++)for(let S=0;S<=r;S++){let y=h[v*(r+1)+S],w=.06+(n-.06)*v/s;if(i.push(t+(o-t)*S/r,(y<1/0?y:l-.25)-hh*w-Z5,Ka+(c?w:-w)),S&&v){let f=u+v*(r+1)+S;d.push(f,f-1,f-r-1,f-1,f-r-2,f-r-1)}}}),{pos:i,index:d}}function yh(e,t,o){let n=new ze().copy(o.matrixWorld).invert(),r=[];e.traverse(x=>{let h=x.material?.name,c=x.isMesh&&x.geometry.attributes.position;c&&(h===t.materials.roofPaint1||h===t.materials.roofPaint2)&&(c.array||c.data?.array)&&(x.updateWorldMatrix(!0,!1),r.push([c,n.clone().multiply(x.matrixWorld)]))});let{pos:s,index:a}=eg(r);if(!a.length)return null;let i=new qe;i.setAttribute("position",new dt(s,3)),i.setAttribute("normal",new dt(s.map((x,h)=>h%3===1?1:0),3)),i.setIndex(a);let d=new Re(i,new Ot({color:3809557,side:ct}));return d.name="The boards under the tiles",d.userData.houseWarp=d.userData.keepPainted=!0,o.add(d),d}var tg=({planes:e},{min:t,max:o})=>!!e&&e.every(({normal:{x:n,y:r,z:s},constant:a})=>n*(n>0?t.x:o.x)+r*(r>0?t.y:o.y)+s*(s>0?t.z:o.z)+a>=1e-6),Y0=128,_h=2400,wh=2;function og(e,t=_h){let o=e.geometry,n=o?.attributes.position,r=e.material;return!!(e.isMesh&&!e.isSkinnedMesh&&!e.isInstancedMesh&&!e.isBatchedMesh&&!o.isInstancedBufferGeometry&&e.frustumCulled&&!Array.isArray(r)&&!o.groups.length&&!o.morphAttributes.position&&!o.userData.dynamic&&!e.userData.dynamic&&n&&!n.isGLBufferAttribute&&(n.isInterleavedBufferAttribute?n.data.array:n.array)&&(!o.index||o.index.array)&&(o.index?o.index.count:n.count)>=t*3)}var ng=new ze;function bh(e,t,o,n=e.geometry.attributes.position,r=null){let s=(r?ng.multiplyMatrices(r,e.matrixWorld):e.matrixWorld).elements,a=t?t.length:n.count,i=n.isInterleavedBufferAttribute?n.data.array:n.array,d=n.isInterleavedBufferAttribute?n.data.stride:n.itemSize,x=n.offset||0,h=n.normalized?i instanceof Int16Array?1/32767:i instanceof Uint16Array?1/65535:i instanceof Int8Array?1/127:1/255:1,c=[];for(let u=0;u<a;u+=Y0*3){let l=new et,{min:v,max:S}=l;for(let y=u,w=Math.min(a,u+Y0*3);y<w;y++){let f=(t?t[y]:y)*d+x,g=i[f]*h,m=i[f+1]*h,b=i[f+2]*h,_=s[0]*g+s[4]*m+s[8]*b+s[12],E=s[1]*g+s[5]*m+s[9]*b+s[13],M=s[2]*g+s[6]*m+s[10]*b+s[14];_<v.x&&(v.x=_),_>S.x&&(S.x=_),E<v.y&&(v.y=E),E>S.y&&(S.y=E),M<v.z&&(v.z=M),M>S.z&&(S.z=M)}c.push(l.expandByScalar(o))}return c}function Eh(){let e=[],t=new WeakSet,o=[],n={};function r(c,u=.02,l=!1){if(t.has(c)||!og(c,l||c.userData.houseWarp?1:_h))return null;t.add(c),c.updateWorldMatrix(!0,!1);let v=c.geometry,S=new Map,y=c.matrixWorld.clone(),w=l?.isMatrix4?o.find(g=>g.equals(l))||o[o.push(l.clone())-1]:null;for(let g of new Set([v.index,c.userData.lod?.near,c.userData.lod?.far,...(c.userData.lod?.fine||[]).map(m=>m.index)])){if(g===void 0||g&&!g.array)continue;let m=bh(c,g?g.array:null,u,void 0,w),b=new et;for(let _ of m)b.union(_),w&&(_.room=!0,_.slack=Math.max(0,u-.02));S.set(g||n,{boxes:m,all:b,bytes:g?g.array.BYTES_PER_ELEMENT:1,count:g?g.count:v.attributes.position.count})}let f={mesh:c,g:v,at:y,levels:S,runs:[],stray:u,indoors:!!l,frame:w,house:!!c.userData.houseWarp,own:c.onBeforeRender!==kr.prototype.onBeforeRender&&!c.userData.early,most:Math.max(...[...S.values()].map(g=>g.boxes.length))};return e.push(f),f}function s(c,u=null){let l=e.find(w=>w.mesh===c),v=c.userData.lod,S=c.geometry.attributes.position;if(!l||!v||!l.at.equals(c.matrixWorld))return;let y=u?{array:u,itemSize:3,count:u.length/3}:S;if(y.isInterleavedBufferAttribute?y.data.array:y.array){for(let w of[v.near,v.far,...(v.fine||[]).map(f=>f.index)])if(w?.array&&!l.levels.has(w)){let f=bh(c,w.array,l.stray,y,l.frame),g=new et;for(let m of f)g.union(m),l.frame&&(m.room=!0,m.slack=Math.max(0,l.stray-.02));l.levels.set(w,{boxes:f,all:g,bytes:w.array.BYTES_PER_ELEMENT,count:w.count}),f.length>l.most&&(l.most=f.length,l.runs.length=0)}}}function a(c,u,{whole:l,ranges:v,boxes:S,levels:y},w){let f=e.find(b=>b.mesh===c);if(!f||!f.frame||f.own||!f.levels.has(c.geometry.index))return!1;let g=[],m=new et;for(let b=0;b<S.length;b+=6){let _=new et;_.min.fromArray(S,b),_.max.fromArray(S,b+3),_.expandByScalar(f.stray),_.room=!0,_.slack=Math.max(0,f.stray-.02),g.push(_),m.union(_)}return f.levels.set(u,{boxes:g,all:m,bytes:u.array.BYTES_PER_ELEMENT,count:l,ranges:v,levels:y,errors:w}),g.length>f.most&&(f.most=g.length,f.runs.length=0),c.geometry.setIndex(u),c.geometry.setDrawRange(0,l),!0}let i={starts:new Int32Array(1),counts:new Int32Array(1),count:0,drawn:0};function d(c,u,l,v,S=null,y=0){let{mesh:w,g:f,at:g}=c,m=w.geometry===f?c.levels.get(f.index||n):null;if(!m||!w.frustumCulled||!g.equals(w.matrixWorld))return null;let{count:b}=m,_=c.runs[u]||={starts:new Int32Array(c.most),counts:new Int32Array(c.most),count:0,drawn:0},E=Math.max(0,f.drawRange.start),M=Math.min(b,E+f.drawRange.count),z=S?S.grain:0;return y&&_.sight===y&&_.level===m&&_.block===v&&_.grain===z&&_.from===E&&_.upto===M?_.said:(_.sight=y,_.level=m,_.block=v,_.grain=z,_.from=E,_.upto=M,_.said=x(c,m,_,l,v,S,E,M))}function x(c,u,l,v,S,y,w,f){let{boxes:g,bytes:m}=u;if(l.count=l.drawn=0,!v.intersectsBox(u.all))return l;let b=tg(v,u.all);if(S?.apart?.(u.all)&&(S=null),c.own)return g.some(k=>(b||v.intersectsBox(k))&&!(S&&S.hides(k)))?null:i;if(u.ranges){let{ranges:k,levels:p,errors:L}=u,R=0,A=-1;for(let T=0;T<g.length;T++){let W=g[T];if(!(b||v.intersectsBox(W))||S&&S.hides(W))continue;let B=0;if(y){let O=Math.max(W.min.x-y.x,0,y.x-W.max.x),C=Math.max(W.min.y-y.y,0,y.y-W.max.y),U=Math.max(W.min.z-y.z,0,y.z-W.max.z),$=Math.sqrt(O*O+C*C+U*U)*y.grain;for(;B<L.length&&L[B]<=$;)B++}let N=k[(T*p+B)*2],I=k[(T*p+B)*2+1];I&&(N===A?l.counts[R-1]+=I:(l.starts[R]=N*m,l.counts[R++]=I),A=N+I,l.drawn+=I)}return l.count=R,l}let _=Y0*3,E=0,M=-wh-2,z=0;for(let k=Math.floor(w/_),p=Math.min(g.length,Math.ceil(f/_));k<p;k++){if(!(b||v.intersectsBox(g[k]))||S&&S.hides(g[k]))continue;let L=Math.max(w,k*_),R=Math.min(f,(k+1)*_);E&&k-M<=wh+1?l.counts[E-1]+=R-z:(l.starts[E]=L*m,l.counts[E++]=R-L),M=k,z=R}l.count=E;for(let k=0;k<E;k++)l.drawn+=l.counts[k];return l}return{add:r,boxesNow:c=>e.find(l=>l.mesh===c&&!l.frame)?.levels.get(c.geometry.index||n)?.boxes||null,has:c=>e.some(u=>u.mesh===c),levelsOf:s,graded:a,pass:d,bodies:e}}var Sh={path_shale:.3,"The log store":.05,"The garden tools":.05,"The boat gear":.05,path_grass:1,wall_grass:1,front_border:1};function Xa(e,t){if(!e.isMesh)return 0;if(e.name.startsWith("seedheads_")||e.name.startsWith("reedbed_"))return 1;if(Sh[e.name])return Sh[e.name];let o=e.material?.name||"";return e.userData.houseWarp?.22:o===t.materials.pier||o==="WEB_island_mat"?.15:e.name.includes(t.substrings.bench)?.06:0}var{PI:qn,abs:Mh,asin:kh,atan2:zh,cos:rg,floor:Lh,hypot:Th,max:mr,min:na,sin:ag,tan:Rh}=Math,Z0=.5*qn/180,Q0=.4,sg=.3,Ah=3200,Dh=-.4,Bh=.3;function Hh(e){let{N:t,x0:o,z0:n,cw:r,ch:s,h:a}=e,i=new Float32Array(t*t).fill(-9);for(let h=0;h<t-1;h++)for(let c=0;c<t-1;c++){let u=h*t+c;i[u]=na(a[u],a[u+1],a[u+t],a[u+t+1])}let d=o+t*r,x=n+t*s;return function(c,u){let l=c.matrixWorld.elements,v=c.projectionMatrixInverse.elements,S=l[12],y=l[13],w=l[14],f=zh(-l[10],-l[8]),g=0,m=0,b=-qn/2,_=qn/2;if(!(y>1))return!0;for(let L=0;L<16;L++){let R=L%4/2-1,A=[R,1,-R,-1][L>>2],T=[-1,R,1,-R][L>>2],W=v[0]*A+v[8]*1+v[12],B=v[5]*T+v[9]*1+v[13],N=l[0]*W+l[4]*B-l[8],I=l[1]*W+l[5]*B-l[9],O=l[2]*W+l[6]*B-l[10],C=kh(I/Th(N,I,O));if(Mh(C)>1.35)return!0;let U=zh(O,N)-f;U>qn&&(U-=2*qn),U<-qn&&(U+=2*qn),g=na(g,U),m=mr(m,U),b=mr(b,C),_=na(_,C)}if(Mh(kh(-l[9]))>1.2||m-g>qn)return!0;if(_=mr(_-.06,-1.5),b+=.06,g-=Z0,m+=Z0,_>=0)return!1;let E=mr(0,(y-Bh)/Rh(-_)-Q0),M=b<-.002?na(Ah,(y-Dh)/Rh(-b)):Ah,z=-1,k=0,p=0;for(let L=f+g;;L+=Z0){let R=rg(L),A=ag(L),T=E;for(;T<M;T+=Q0){let B=S+R*T,N=w+A*T;if(B<o||N<n||B>=d||N>=x||!(i[mr(0,Lh((N-n)/s-.5))*t+mr(0,Lh((B-o)/r-.5))]>sg))break}let W=T<M?mr(.1,T-Q0):M;if(z>=0&&(W<M||z<M)){if(!u)return!0;let B=na(W,z);for(let N of[Dh,Bh])for(let I of[B,M])for(let[O,C]of[[R,A],[k,p]]){if(!u.through(S+O*I,N,w+C*I))return!0;let U=na(1,2*c.near/Th(I,N-y));if(u.through(S+O*I*U,y+(N-y)*U,w+C*I*U))return!0}}if(z=W,k=R,p=A,L>f+m)return!1}}}var{abs:Bi,atan2:Hi,ceil:Oh,cos:J0,floor:Ya,max:ra,min:Nh,PI:ec,sin:tc,sqrt:Ph}=Math,Ni=(e,t)=>Ph(e*e+t*t),io=300,aa=.5,ig=84,Gn=Oh(ig/aa),lg=.06,cg=.1,oc=.06,Wh=.2,fg=0;function Ch(e,t=.02){let{N:o,x0:n,z0:r,cw:s,ch:a,h:i}=e,d=new Float32Array(io*Gn),x=new Float32Array(io),h=NaN,c=0,u=0,l=0,v=2*ec/io,S=0,y=!0,w=0,f=new Float64Array(o*o).fill(-9);for(let p=0;p<o-1;p++)for(let L=0;L<o-1;L++){let R=p*o+L;f[R]=Nh(i[R],i[R+1],i[R+o],i[R+o+1])}let g=new Float64Array(Gn),m=new Float64Array(Gn),b=new Int32Array(io);function _(p){b[p]=w;let L=o-1,R=t+lg,A=J0(l+p*v),T=tc(l+p*v),W=-1/0,B=y,N=0;for(let I=0,O=p*Gn;I<Gn;I++,O++){let C=g[I],U=Ya((h+A*C-n)/s-.5),$=Ya((u+T*C-r)/a-.5),V=U<0||$<0||U>=L||$>=L?-9:f[$*o+U];if(V<R)W=-1/0,B=!1;else{let H=(V-cg-c)/m[I];H>W&&(W=H),B&&(N=m[I])}d[O]=W}x[p]=N}function E(p){if(!(p.y<t-.2))return!1;if(Bi(p.x-h)+Bi(p.y-c)+Bi(p.z-u)<oc)return!0;h=p.x,c=p.y,u=p.z,w=++fg;let L=n+o*s,R=r+o*a;if(S=Ya(Ni(ra(n-h,0,h-L),ra(r-u,0,u-R))/aa)*aa,y=S<4,l=-ec,v=2*ec/io,!y){let A=Hi((r+R)/2-u,(n+L)/2-h),T=J0(A),W=tc(A),B=0;for(let N of[n-h,L-h])for(let I of[r-u,R-u])B=ra(B,Bi(Hi(T*I-W*N,T*N+W*I)));l=A-B,v=2*B/(io-1)}for(let A=0;A<Gn;A++)g[A]=S+(A+.5)*aa,m[A]=S+(A+1)*aa;return!0}function M(p){return p.bank>>1!==w&&(p.bank=w*2+(k(p)?1:0)),(p.bank&1)===1}let z={hides(p){return p.rim>>1!==w&&(p.rim=w*2+(k(p,Wh)?1:0)),(p.rim&1)===1}};function k({min:p,max:L},R=0){let A=ra(p.x-h,0,h-L.x),T=ra(p.z-u,0,u-L.z),W=Ni(A,T)-oc,B=Ya((W-S)/aa)-2;if(B<0||B>=Gn)return!1;let N=(p.x+L.x)/2-h,I=(p.z+L.z)/2-u,O=Hi(I,N),C=Ni(L.x-p.x,L.z-p.z)/2,U=Ni(N,I);if(U<2*C)return!1;let $=C/Ph(U*U-C*C),V=U+C,H=t-c,D=Nh(V,V*H/(H+ra(0,p.y-Wh-t))+1.5),F=(L.y+R-c+oc)/W,Z=y?O-l:Hi(tc(O-l-v*io/2),J0(O-l-v*io/2))+v*io/2,ne=Ya((Z-$)/v)-1,ae=Oh((Z+$)/v)+1;if(!y&&(ne<0||ae>=io))return!1;for(let oe=ne;oe<=ae;oe++){let X=(oe%io+io)%io;if(b[X]!==w&&_(X),!(d[X*Gn+B]>F)||x[X]&&D>x[X]-1)return!1}return!0}return{from:E,hides:M,things:z}}var ug=.07,Fh=.05,mg=.14,dg=.05,pg=.05,Ih={x:-9,z:-3,r:13,up:.15},qh={x:29.5,z:-3.1,r:19,up:.08},nc={x:6.5,z:16.5,r:7},rc={x:42.45,z:-12.6,r:7},Gh=(e,t,o)=>Math.exp(-((e-o.x)**2+(t-o.z)**2)/(o.r*o.r));function ac(e,t){let o=dg+pg*hg(e*.35,t*.35)+Ih.up*Gh(e,t,Ih)+qh.up*Gh(e,t,qh),n=Math.hypot(e-nc.x,t-nc.z)/nc.r,r=Math.hypot(e-rc.x,t-rc.z)/rc.r;return o*Math.min(1,Math.max(0,(n-.55)/.45))*Math.min(1,Math.max(0,(r-.55)/.45))}var Wi=(e,t)=>{let o=Math.sin(e*12.9898+t*78.233)*43758.5453;return o-Math.floor(o)};function hg(e,t){let o=Math.floor(e),n=Math.floor(t),r=e-o,s=t-n,a=Wi(o,n),i=Wi(o+1,n),d=Wi(o,n+1),x=Wi(o+1,n+1),h=r*r*(3-2*r),c=s*s*(3-2*s);return a+(i-a)*h+(d-a)*c+(a-i-d+x)*h*c}function vg({N:e,x0:t,z0:o,cw:n,ch:r,h:s},a){let i=(y,w)=>s[Math.min(e-1,Math.max(0,w))*e+Math.min(e-1,Math.max(0,y))],d=(y,w)=>{let f=(y-t)/n-.5,g=(w-o)/r-.5,m=Math.floor(f),b=Math.floor(g),_=f-m,E=g-b;return(i(m,b)*(1-_)+i(m+1,b)*_)*(1-E)+(i(m,b+1)*(1-_)+i(m+1,b+1)*_)*E},x=[],h=[],c=a+.004,u=(y,w,f)=>{let g=d(y+.35,w)-d(y-.35,w),m=d(y,w+.35)-d(y,w-.35),b=Math.hypot(g,m)||1;g/=b,m/=b;let _=ac(y,w),E=-g,M=-m,z=mg*Math.min(1,_/.08),k=f?y-E*z:y+E*Fh,p=f?w-M*z:w+M*Fh,L=f?a+_-.012:a-ug;x.push(k,L,p),h.push(f,_)},l=(y,w,f,g)=>{if(ac(y,w)<.004&&ac(f,g)<.004)return;let m=[[y,w,0],[f,g,0],[f,g,1],[y,w,0],[f,g,1],[y,w,1]],b=(y+f)/2,_=(w+g)/2,E=d(b+.3,_)-d(b-.3,_),M=d(b,_+.3)-d(b,_-.3),z=(f-y)*M-(g-w)*E;for(let[k,p,L]of z>0?m:[m[0],m[2],m[1],m[3],m[5],m[4]])u(k,p,L)},v=(y,w,f,g,m,b)=>{let _=(c-f)/(b-f);return[y+(g-y)*_,w+(m-w)*_]};for(let y=0;y<e-1;y++)for(let w=0;w<e-1;w++){let f=t+(w+.5)*n,g=o+(y+.5)*r,m=[i(w,y),i(w+1,y),i(w+1,y+1),i(w,y+1)],b=[[f,g],[f+n,g],[f+n,g+r],[f,g+r]],_=m[0]>c|(m[1]>c)<<1|(m[2]>c)<<2|(m[3]>c)<<3;if(_===0||_===15)continue;let E=[];for(let M=0;M<4;M++){let z=(M+1)%4;m[M]>c!=m[z]>c&&E.push(v(b[M][0],b[M][1],m[M],b[z][0],b[z][1],m[z]))}E.length===2?l(E[0][0],E[0][1],E[1][0],E[1][1]):E.length===4&&(l(E[0][0],E[0][1],E[1][0],E[1][1]),l(E[2][0],E[2][1],E[3][0],E[3][1]))}let S=new qe;return S.setAttribute("position",new dt(x,3)),S.setAttribute("lip",new dt(h,2)),S.computeBoundingSphere(),S}var xg=`attribute vec2 lip; varying vec2 vLip; varying vec3 vLipAt;
`,gg=`vLip = lip; vLipAt = (modelMatrix * vec4(transformed, 1.)).xyz;
`,yg=e=>`
  { float s_ = ${e.toFixed(3)}; vec2 w_ = vLipAt.xz;
    float n1 = lipNoise(w_*1.3), n2 = lipNoise(w_*5.1 + 7.), tuft = lipNoise(w_*23. + 3.);
    float y_ = vLipAt.y - s_, top_ = vLip.x;
    vec3 earth = mix(vec3(.200,.185,.088), vec3(.250,.225,.110), n1) * (.94 + .12*n2);
    vec3 grass = mix(vec3(.180,.270,.070), vec3(.225,.315,.085), n2);

    vec3 c = mix(earth, grass, smoothstep(.0, .22, top_ - (.52 + .30*tuft)));

    c *= mix(.80, 1., smoothstep(.0, .03 + .015*n2, y_));
    diffuseColor.rgb = c; }
`,wg=`float lipHash(vec2 p){ return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); }
float lipNoise(vec2 p){ vec2 i = floor(p), f = fract(p), u = f*f*(3. - 2.*f); return mix(mix(lipHash(i), lipHash(i + vec2(1., 0.)), u.x), mix(lipHash(i + vec2(0., 1.)), lipHash(i + 1.), u.x), u.y); }
`;function Uh(e,t,o){let n=new Ot({color:16777215,side:ct});o&&(n.defines={SHADE_AT_POINTS:1}),n.onBeforeCompile=s=>{let a=gg,i=yg(t);o&&(Object.assign(s.uniforms,{uShMatrix:o.matrix,uShMap:o.map,uShNear:o.near,uShSize:o.size,uShOn:o.on,uShLite:o.lite}),s.vertexShader=`uniform mat4 uShMatrix;
`+Cn+s.vertexShader,a+=`{ vec4 s_ = uShMatrix * vec4(vLipAt + vec3(0., .03, 0.), 1.); vShade = pointShade(s_.xyz / s_.w); }
`,i=i.replace("diffuseColor.rgb = c; }","diffuseColor.rgb = c * mix(vec3(.56, .60, .70), vec3(1.), vShade); }"),s.fragmentShader=`varying float vShade;
`+s.fragmentShader),s.vertexShader=xg+s.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
`+a),s.fragmentShader=`varying vec2 vLip; varying vec3 vLipAt;
`+wg+s.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
`+i)},n.customProgramCacheKey=()=>"the shore lip"+(o?", shaded":"");let r=new Re(vg(e,t),n);return r.name="the shore lip",r.frustumCulled=!0,r.matrixAutoUpdate=!1,r.updateMatrix(),r}function bg(e,t){let o=e.index.array,n=o.length/3,r=new Float32Array(n);for(let h=0;h<n;h++)r[h]=t(o[h*3]);let s=4096,a=new Uint32Array(s+1),i=h=>Math.min(s-1,Math.max(0,h*s|0));for(let h=0;h<n;h++)a[i(r[h])+1]++;for(let h=0;h<s;h++)a[h+1]+=a[h];let d=new(e.attributes.position.count>65535?Uint32Array:Uint16Array)(o.length),x=new Float32Array(n);for(let h=0;h<n;h++){let c=a[i(r[h])]++;d[c*3]=o[h*3],d[c*3+1]=o[h*3+1],d[c*3+2]=o[h*3+2],x[c]=r[h]}return e.setIndex(new we(d,1)),x}var Sg=(e,t)=>{let o=0,n=e.length;for(;o<n;){let r=o+n>>1;e[r]>t?n=r:o=r+1}return o*3},Za=(e,t,o)=>{let n=Math.min(Math.max((o-e)/(t-e),0),1);return n*n*(3-2*n)};function Vh({keep:e=.76,mirrorKeep:t=.76,scale:o=1,mirrorScale:n=1,far:r=null}){let s={uLeafKeep:{value:e},uLeafScale:{value:o}},a=null,i=null,d=e,x=o,h=null,c=0,u=null;function l(y,w,f=!1,g=null){u=g;let m=y.geometry.index.count;if(h=f?Am(y.geometry,w,e):null,i=h?null:bg(y.geometry,w),a=y,v(d,x),h){let b=null,_=y.geometry;y.onBeforeShadow=()=>{b={..._.drawRange},e0(_,h,d,1,!0)},y.onAfterShadow=()=>{b&&_.setDrawRange(b.start,b.count),b=null}}console.info(`leaf cards: ${m/3} triangles sorted by seed; the main pass draws ${(y.geometry.drawRange.count/m*100).toFixed(0)} %`)}function v(y,w,f=!1){s.uLeafKeep.value=y,s.uLeafScale.value=w,h?e0(a.geometry,h,y,c,f):a&&a.geometry.setDrawRange(0,Sg(i,y))}function S(y,w=0){if(c=r?Za(10,17,y)+Za(18,30,y):Za(Math.max(10,.017*w),Math.max(18,.034*w),y)+Za(Math.max(28,.049*w),Math.max(52,.096*w),y),x=o*(1+.15*Math.min(c,1)+.33*Math.max(c-1,0)),r){let f=Za(r.from,r.to,y);d=e+(r.keep-e)*f,x=Math.min(x,1.5)*(1+((r.scale||1)-1)*f)}return d}return{uniforms:s,attach:l,update:S,main:()=>{v(d,x),u&&(u.mesh.visible=u.on,u.on&&a.geometry.setDrawRange(0,0))},mirror:()=>{u&&(u.mesh.visible=!1),v(Math.min(t,d*(t/e)),r?x:n,!0)},keep:e}}var $h=!1;function bn(e,t=!0){t&&!$h&&($h=!0,Et({type:"error",message:e}));let o=document.getElementById("loading");o||(o=document.createElement("div"),o.id="loading",document.body.appendChild(o)),o.style.opacity=1,o.classList.add("failed"),o.textContent=e+" ";let n=document.createElement("button");n.textContent="Try again",n.style.font="inherit",n.style.marginLeft="8px",n.addEventListener("click",()=>location.reload()),o.appendChild(n)}function jh(){let e=document.getElementById("loading");return!!e&&e.isConnected&&e.style.opacity!=="0"}function Kh(e,t=()=>!1){addEventListener("error",()=>{jh()&&bn("The island could not load.")}),addEventListener("unhandledrejection",()=>{jh()&&bn("The island could not load.")}),e.domElement.addEventListener("webglcontextlost",o=>{o.preventDefault(),bn("The graphics context was lost.",!t())}),e.domElement.addEventListener("webglcontextrestored",()=>{location.reload()})}function Xh(e,t=6e3){let o=document.createElement("div");o.textContent=e,Object.assign(o.style,{position:"fixed",left:"50%",bottom:"18px",transform:"translateX(-50%)",color:"#efe9dc",font:"12px ui-monospace, Menlo, monospace",opacity:"0.85",pointerEvents:"none",textShadow:"0 1px 3px rgba(20,20,40,.7)",transition:"opacity .6s"}),document.body.appendChild(o),setTimeout(()=>{o.style.opacity="0",setTimeout(()=>o.remove(),700)},t)}function Yh(e,{phone:t,still:o,off:n,plain:r,ktx2Code:s,withTextures:a,decodeWorkers:i,room:d,letGo:x}){let h=t?2132760:2160296,c,u=!1;e.prefetch=()=>{if(u||o||!window.caches||document.hidden||navigator.connection?.saveData)return;u=!0;let l=Q1(t);t&&s().catch(()=>{}),c=caches.open("isola-world").then(async v=>{if(await v.match(l))return null;let S=await fetch(l,{priority:"low"});if(!S.ok)return null;let y=0,f=await(S.body&&typeof TransformStream=="function"?new Response(S.body.pipeThrough(new TransformStream({transform(g,m){y+=g.byteLength,e.state==="loading"&&(e.progress=Math.max(e.progress||0,.55*Math.min(y/h,1))),m.enqueue(g)}}))):S).blob();return f.size!==h?null:(v.put(l,new Response(f)).catch(()=>{}),f)}).catch(()=>null),c.then(()=>setTimeout(()=>{c=null},15e3))},e.load=async()=>{if(e.state!=="idle"||n)return;e.state="loading",e.t0=performance.now();let l=e.T={};e.progress=0;let v=c;c=null;let S,y=r;try{S=i();let w=import("./interior-VCT5I3OG.js");w.catch(()=>{}),t&&(y=await a());let{loadInterior:f}=await w;await f({...d(),approaching:v,loader:y,phone:t,marks:l,onProgress:g=>{e.T===l&&e.state==="loading"&&(e.progress=Math.max(e.progress,g))}}),e.state="ready",window.INTERIOR_READY=!0,console.info(`house: in ${Math.round(performance.now()-e.t0)} ms`),e.pending&&(Vo().show("100%",null),window.HOUSE_WALK.enter())}catch(w){e.state="failed",Vo().hide(),console.error("the house failed to load",w)}finally{e.pending&&(e.pending=!1,x()),S?.(),y!==r&&y.ktx2Loader.dispose()}}}var Oi=8,sc=6,Mg=1.8,kg=14,zg=.36,Zh=2.8,Lg=.4;function Qh({groundY:e,every:t=Lg,radius:o=.7,fade:n=Zh}){let r=Array.from({length:Oi},()=>new ot(0,0,-1e4,0)),s={uPart:{value:r},uPartNow:{value:0},uPartOn:{value:1},uPartBox:{value:new ot(1,1,-1,-1)}},a=Array.from({length:sc},()=>({v:new ot,who:null,on:!1,age:9,from:0,force:0}));s.uBirdMark={value:a.map(w=>w.v)},s.uBirdMarkBox={value:new ot(1e9,1e9,-1e9,-1e9)};let i=-1e9,d=NaN,x=NaN,h=NaN,c=!1;function u(w){if(c)for(let f of a)f.on&&f.who===w&&(f.on=!1,f.age=0,f.from=f.v.z)}function l(w,f,g,m,b=1){if(Math.hypot(f-d,g-x)>kg){u(w);return}let _=null,E=null;for(let z of a)z.who===w&&z.v.z>0&&Math.hypot(z.v.x-f,z.v.y-g)<.3*m&&(!_||z.on)&&(_=z),!z.on&&(!E||z.v.z<E.v.z)&&(E=z);if(_?.on)return;u(w);let M=_||E;M&&(M!==_&&M.v.set(f,g,0,m),M.who=w,M.on=c=!0,M.age=0,M.force=b)}function v(w){let f=s.uBirdMarkBox.value;if(f.set(1e9,1e9,-1e9,-1e9),!!c){c=!1;for(let g of a){g.age+=w;let m=g.v;if(g.on)m.z+=(g.force*(1+.35*Math.exp(-g.age/.15))-m.z)*(1-Math.exp(-w/.065));else{let b=Math.min(1,g.age/Mg);m.z=g.from*(1-b*b*(3-2*b))}if(m.z<.002&&!g.on){m.z=0;continue}c=!0,f.x=Math.min(f.x,m.x-m.w),f.y=Math.min(f.y,m.y-m.w),f.z=Math.max(f.z,m.x+m.w),f.w=Math.max(f.w,m.y+m.w)}}}let S=()=>{for(let w of r)w.set(0,0,-1e4,0);i=-1e9};function y(w,f){s.uPartNow.value=f;let g=Math.min(.1,Math.max(0,f-h))||0;if(h=f,Math.hypot(w.x-d,w.z-x)>2.5&&S(),d=w.x,x=w.z,v(g),w.y-e(w.x,w.z)>2.6)r[0].w=0;else{if(f-i>t&&r[0].w>0&&Math.hypot(w.x-r[1].x,w.z-r[1].y)>.05){for(let b=Oi-1;b>1;b--)r[b].copy(r[b-1]);r[1].set(w.x,w.z,f,1),i=f}r[0].set(w.x,w.z,f,1)}let m=s.uPartBox.value;m.set(1e9,1e9,-1e9,-1e9);for(let b of r)b.w>0&&f-b.z<n&&(m.x=Math.min(m.x,b.x-o),m.y=Math.min(m.y,b.y-o),m.z=Math.max(m.z,b.x+o),m.w=Math.max(m.w,b.y+o))}return{uniforms:s,update:y,clear:S,tread:l,lift:u,marks:a,on:s.uPartOn}}var Pi=(e=.7,t=Zh)=>`
uniform vec4 uPart[${Oi}]; uniform float uPartNow, uPartOn; uniform vec4 uPartBox, uBirdMark[${sc}], uBirdMarkBox;
vec2 walkerPush(vec2 xz) {
  if (uPartOn < .5 || any(lessThan(xz, uPartBox.xy)) || any(greaterThan(xz, uPartBox.zw))) return vec2(0.);
  vec2 push = vec2(0.); float best = 0.;
  for (int i = 0; i < ${Oi-1}; i++) {
    vec4 a = uPart[i], b = uPart[i + 1];
    if (a.w < .5) continue;
    if (b.w < .5) b = a;
    vec2 ab = b.xy - a.xy; float t = clamp(dot(xz - a.xy, ab) / max(dot(ab, ab), 1e-6), 0., 1.);
    vec2 d = xz - (a.xy + ab * t); float r = length(d);
    float w = (1. - smoothstep(.12, ${e.toFixed(2)}, r)) * (1. - smoothstep(0., ${t.toFixed(2)}, uPartNow - mix(a.z, b.z, t)));
    if (w > best) { best = w; push = (r > 1e-4 ? d / r : vec2(0.)) * w * ${zg.toFixed(2)}; }
  }
  return push;
}
vec2 partPush(vec2 xz) {
  vec2 push = walkerPush(xz);
  if (uPartOn < .5 || any(lessThan(xz, uBirdMarkBox.xy)) || any(greaterThan(xz, uBirdMarkBox.zw))) return push;
  for (int i = 0; i < ${sc}; i++) { vec4 m = uBirdMark[i]; vec2 d = xz - m.xy; float r = length(d); if (m.z > 0. && r < m.w) push += d / max(r, .004) * m.z * (1. - smoothstep(.22 * m.w, m.w, r)); }
  return push * min(1., 1.25 / max(length(push), 1e-4));
}
`;var Jh=3,gt=1,lc={desk:4,phone:4.4},o2={desk:1.45,phone:1.18},cc=(e,t="desk")=>Math.pow(lc[t]/Math.max(e,lc[t]),o2[t]),ic=26,Tg={desk:[[2.4,6],[3.8,5],[6,4],[9,4],[13,3],[18,3],[26,2]],phone:[[2.5,5],[4.4,4],[5.8,3],[7.6,3],[10.5,2],[16,2],[25,2]]},fc={desk:2600,phone:1650},dr=32,e2=8192,lo={desk:1200,phone:1e3,near:3.2,far:7.2},n2=.33,t2=(e,t)=>Math.ceil(lo[t]*cc(Math.max(0,e-.12),t)/dr),Rg=(e,t,o)=>Math.ceil(Math.min(t.blades,Math.ceil(fc[o]*cc(Math.max(0,e-.12),o)))/dr),Ag=(e,t)=>{let o=Math.min(1,Math.max(0,(e-.12-lo.near)/(lo.far-lo.near)));return Math.ceil(lo[t]*Math.min(1,1.6*(1-o*o*(3-2*o)))/dr)},Dg=e=>Tg[e].map(([t,o],n,r)=>{let s=n?r[n-1][0]:0;return{to:t,pairs:o,from:s,blades:Math.ceil(fc[e]*cc(s,e))}});function r2(e,t,o,n=320){let r=new Uint16Array(n*n*4),s=ga.toHalfFloat;for(let i=0,d=0;i<n;i++)for(let x=0;x<n;x++){let h=e.x+(x+.5)/n*e.z,c=e.y+(i+.5)/n*e.w,u=t(h,c);r[d++]=s(u),r[d++]=s(u>-.06?Math.max(-.5,Math.min(1,o(h,c))):-.5),r[d++]=s(C1(h,c)[0]),r[d++]=s(F1(h,c))}let a=new ko(r,n,n,tn,Uo);return a.magFilter=a.minFilter=Qt,a.generateMipmaps=!1,a.needsUpdate=!0,a.name="turf-map",a}var Bg={x:[3.04,6.36],z:[.8,1.62]},Hg={x:[.44,1.3],z:[.8,1.35]},Ng=`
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

  // blades in five stand loose, and the rest belong to one of the square's ${ic} tufts, which lie anywhere, over its edge too: a few broad and full, most small.
  ivec2 plot=ivec2(aSquare.xy); vec3 h=lots(ivec3(n,plot)), g=lots(ivec3(n,plot)+ivec3(0,911,377));
  int whose=int(g.x*g.x*${ic}.); vec3 tuft=lots(ivec3(whose,plot)+ivec3(5003,0,0)), t2=lots(ivec3(whose,plot)+ivec3(7001,0,0));
  vec2 heart=aSquare.xy+fract(aSquare.z*1.37+(float(whose)+1.)*vec2(.7548776662,.5698402910))+.34*(t2.xy-.5), from; float wide=mix(.135,.040,sqrt(float(whose)/${ic}.))*(.6+.8*t2.z), turn=6.2831853*g.y;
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
  if(in_>-.40){ vec2 cell_=(root-uWalkStoneBox.xy)/${Ns.toFixed(2)}-.5; for(int k_=0;k_<4;k_++){ vec2 c_=floor(cell_)+vec2(k_-2*(k_/2),k_/2)+.5; vec4 st_=texture2D(uWalkStones,c_*${Ns.toFixed(2)}/uWalkStoneBox.zw); if(st_.b>0.){ vec2 o_=root-uWalkStoneBox.xy-c_*${Ns.toFixed(2)}-(st_.rg*2.-1.)*${U1.toFixed(2)}; float r_=st_.b*${V1.toFixed(2)}, d_=length(o_); if(d_<r_+.010)return; float p_=1.-smoothstep(r_,r_+.34,d_); nigh_=max(nigh_,1.-smoothstep(r_*1.3,r_+.34,d_)); if(p_>rock_){ rock_=p_; away_=o_/max(d_,1e-4); } } } }


  float hang_=in_>-.36?smoothstep(.56,.72,gpNoise(root*.85+131.)+.10*(gpNoise(root*3.1+17.)-.5))*(1.-nigh_):0.;
  float verge_=0., step_=0.; if(in_>-.36){ verge_=vergeAt(root,in_); if(verge_>.01&&vergeBare(root,verge_)>.61-.16*h.y)return; step_=smoothstep(-.25,.015,in_+.09*(gpNoise(root*2.7+61.)-.5)); if(h.z>1.-.10*step_*step_*(1.-hang_))return; held=mix(1.,mix(.33,.92,hang_),step_)*(.80+.40*tuft.y); sink=-.022*smoothstep(.45,1.,verge_); }
  else if(worn>.002){ held=max(held,.70*(.80+.40*tuft.y)); sink=0.; }
  float rim=turfRim(root,soil.r,tuft.y); if(rim<.05)return;

  float mass=turfMass(stand,.10);
  float day_=greenSun(stand); mass=mix(mass,1.,.82*day_);

  

  float swell=soil.b, hill=sceneTurfHill(root);
  float L=(.150+.120*h.x*h.x+.02*h.y)*(.76+.46*swell)*mix(.86,1.12,hill)*(.80+.42*smoothstep(.30,.72,gpNoise(root*1.7+13.)))*held*(1.-.12*over_)*smoothstep(.0,.07,soil.g)*mix(mix(.46,1.16,tuft.x*tuft.x),1.,smoothstep(.10,.42,soil.g))*mix(.94,1.,smoothstep(.05,.36,soil.r))*mix(.86,1.06,rim*(2.-rim));

  vec2 home_=vec2(.6436*root.x-.7654*(root.y+1.),.7654*root.x+.6436*(root.y+1.)); float bank_=max(${[Bg,Hg].map(({x:e,z:t})=>`min(min(home_.x-(${e[0].toFixed(2)}),${e[1].toFixed(2)}-home_.x),min(${t[1].toFixed(2)}-home_.y,home_.y-${(t[0]-.4).toFixed(2)}))`)});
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

  float a=${I1.toFixed(3)}+.42*sin(.21*root.x+.13*root.y)+.30*sin(.37*root.y-.16*root.x+1.7)+2.6*(h.z-.5)+.9*(gpNoise(root*.9+41.)-.5); vec2 own=vec2(cos(a),sin(a)), out_=from/max(length(from),.001), way=normalize(own+.22*out_*smoothstep(.0,.05,length(from))+.001);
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
`,Wg=`
varying vec3 vC; varying float vAcross;
void main(){
  gl_FragColor=vec4(vC*(1.-.10*smoothstep(-.35,.35,-vAcross)),1.);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}
`,Og=[],Ci=[],Pg=(e,t)=>e.d<t.d?-1:e.d>t.d?1:0;function Cg(e,t,o,n,r){for(let s=0;s<e.length;s++){let{normal:a,constant:i}=e[s];if(!(a.x*(t+(a.x>0?gt+.35:-.35))+a.y*(a.y>0?r+.35:n)+a.z*(o+(a.z>0?gt+.35:-.35))+i>0))return!1}return!0}function Fg(e,t){let o=e.image.width,n=e.image.data,r=ga.fromHalfFloat,s=l=>Math.floor((t.x+(l+.5)/o*t.z)/gt),a=l=>Math.floor((t.y+(l+.5)/o*t.w)/gt),i=s(0),d=a(0),x=s(o-1)-i+1,h=a(o-1)-d+1,c=new Float64Array(x*h).fill(1/0),u=new Float64Array(x*h).fill(-1/0);for(let l=0;l<o;l++)for(let v=0;v<o;v++){let S=(l*o+v)*4,y=r(n[S]);if(r(n[S+1])<=0||y<.05)continue;let w=(s(v)-i)*h+a(l)-d;c[w]=Math.min(c[w],y),u[w]=Math.max(u[w],y)}return{a:i,c:d,w:x,h,low:c,high:u}}function Ig(e,t,o,n,r){let{a:s,c:a,w:i,h:d,low:x,high:h}=n,c=o.at(-1).to,u=0,l=Math.max(s,Math.floor((e.x-c)/gt)),v=Math.min(s+i-1,Math.floor((e.x+c)/gt)),S=Math.max(a,Math.floor((e.z-c)/gt)),y=Math.min(a+d-1,Math.floor((e.z+c)/gt));for(let w=l;w<=v;w++)for(let f=S;f<=y;f++){let g=w*gt,m=f*gt,b=Math.max(g-e.x,0,e.x-g-gt),_=Math.max(m-e.z,0,e.z-m-gt);if(b*b+_*_>c*c*1.0001)continue;let E=(w-s)*d+f-a,M=x[E],z=h[E];if(z<M)continue;let k=Math.max(M-e.y,0,e.y-z),p=Math.sqrt(b*b+k*k+_*_);if(p>=c||t&&!Cg(t,g,m,M,z))continue;let L=Og[u]||={x:.5,z:.5,d:.5,level:0},R=0;for(;R<o.length&&!(p<o[R].to);)R++;L.x=g,L.z=m,L.d=p,L.level=R,Ci[u++]=L}Ci.length=u,Ci.sort(Pg);for(let w=0;w<u;w++)r(Ci[w]);return u}var qg=(e,{from:t,to:o})=>{let n=Math.max(t,.4*o),r=Math.min(1,Math.max(0,(e-n)/(.99*o-n)));return r*r*(3-2*r)};function Gg(e,t,o){let n=new Uint8Array(e.w*e.h),{width:r,height:s,data:a}=t?.image||{};if(!a||!o)return n;for(let i=0,d=2;i<s;i++)for(let x=0;x<r;x++,d+=4){let h=(a[d]/255-.5)*2*P1;if(h<-n2||h>.06)continue;let c=Math.floor((o.x+(x+.5)/r*o.z)/gt)-e.a,u=Math.floor((o.y+(i+.5)/s*o.w)/gt)-e.c;c>=0&&u>=0&&c<e.w&&u<e.h&&(n[c*e.h+u]=1)}return n}function a2(e,t,o,n){t.uTurf.value=o;let r=Dg(e),s=new Jn,a=new ze,i=new It,d=new Ee;s.name="fine_turf";let x=new St({side:ct,defines:{SHADE_AT_POINTS:1,LOW_FROM:e2,LOW_MOST:lo[e].toFixed(1),LOW_NEAR:lo.near.toFixed(1),LOW_FAR:lo.far.toFixed(1),EDGE_IN:n2.toFixed(2),TURF_FALL:o2[e].toFixed(3),DAY_REACH:e==="phone"?".55":".68",...e==="phone"?{EASED:1}:{}},vertexShader:Dn+an+As+Pi()+Cn+Rd+ui+Ng,fragmentShader:Wg,uniforms:{...t,uMost:{value:fc[e]},uReach:{value:r.at(-1).to},uFull:{value:lc[e]},uPx:{value:.001}}});x.name="fine turf";let h=Fg(o,n),c=(m,b)=>(Math.round(m/gt)-h.a)*h.h+Math.round(b/gt)-h.c,u=Gg(h,t.uTread?.value,t.uTreadFrame?.value),l=u.reduce((m,b)=>m+b,0),v=[...r,{from:0,to:lo.far,pairs:e==="phone"?2:3,blades:lo[e]}].map((m,b)=>{let _=new Pf,E=b<r.length?r[b+1]:null,M=m.pairs+(E&&E.pairs<m.pairs?10*E.pairs:0),z=[],k=[],p=Math.ceil(m.blades/dr)*Math.ceil(Math.PI*((m.to/gt+1.5)**2-Math.max(0,m.from/gt-1)**2))+(b<r.length?0:l*t2(lo.far,e));for(let A=0,T=0;A<dr;A++,T+=m.pairs*2)for(let W=0;W<m.pairs;W++)z.push(W,-1,M,W,1,M),W&&(k.push(T+W*2-2,T+W*2-1,T+W*2),W<m.pairs-1&&k.push(T+W*2-1,T+W*2+1,T+W*2));_.setAttribute("position",new dt(z,3)),_.setIndex(k);let L=new Af(new Float32Array(p*4),4);L.setUsage(ys),_.setAttribute("aSquare",L),_.instanceCount=0;let R=new Re(_,x);return R.name="fine_turf",R.frustumCulled=R.castShadow=R.matrixAutoUpdate=!1,R.raycast=()=>{},R.renderOrder=-1,R.layers.set(Jh),s.add(R),{m:R,g:_,squares:L,most:p,count:0}}),S=()=>{for(let m of v)m.m.visible=m.count>0,m.g.instanceCount=m.count,m.count&&(m.squares.clearUpdateRanges(),m.squares.addUpdateRange(0,m.count*4),m.squares.needsUpdate=!0)},y=({x:m,z:b,d:_,level:E})=>{let M=v[E],z=Math.sin(m*12.9898+b*78.233)*43758.5453,k=M.squares.array,p=.99*qg(_,r[E]);for(let R=0,A=Math.min(Rg(_,r[E],e),M.most-M.count);R<A;R++){let T=M.count++*4;k[T]=m,k[T+1]=b,k[T+2]=z-Math.floor(z),k[T+3]=R*dr+p}let L=u[c(m,b)];if(L||_<lo.far){let R=v.at(-1),A=R.squares.array,T=Math.max(_<lo.far?Ag(_,e):0,L?t2(_,e):0);for(let W=0,B=Math.min(T,R.most-R.count);W<B;W++){let N=R.count++*4;A[N]=m,A[N+1]=b,A[N+2]=z-Math.floor(z),A[N+3]=e2+W*dr}}},w=new Map,f=(m,b)=>{let _=c(m,b),E=w.get(_);return E||w.set(_,E=new et(new j(m-.35,h.low[_]-.05,b-.35),new j(m+gt+.35,h.high[_]+.5,b+gt+.35))),E},g={group:s,levels:r,material:x,on:!0,squares:0,update(m,b){if(s.visible=g.on&&m.position.y<24,!!s.visible){m.layers.enable(Jh),m.updateMatrixWorld(),i.setFromProjectionMatrix(a.multiplyMatrices(m.projectionMatrix,m.matrixWorldInverse)),b.getDrawingBufferSize(d),x.uniforms.uPx.value=2/(m.projectionMatrix.elements[5]*d.y);for(let _ of v)_.count=0;g.squares=Ig(m.position,i.planes,r,h,y),S()}},cut(m){if(!m||!s.visible)return;let b=NaN,_=NaN,E=!1;g.squares=0;for(let M of v){let z=M.squares.array,k=0;b=NaN;for(let p=0;p<M.count;p++){let L=p*4;(z[L]!==b||z[L+1]!==_)&&(b=z[L],_=z[L+1],E=m.hides(f(b,_)),!E&&M!==v.at(-1)&&g.squares++),!E&&(k!==p&&z.copyWithin(k*4,L,L+4),k++)}M.count=k}S()}};return g}function Ug(e){let t={},o=[];for(let[n,[r,s,a]]of Object.entries(dh)){let i=r*s,d=a==="b",x=new Uint8Array((d?e.nb:e.nv)*i);o.push({name:n,dst:x,stride:i,blade:d}),t[n]=x.buffer}return{views:t,put(n,r){let s=e.segments[n];for(let{name:a,dst:i,stride:d,blade:x}of o)i.set(new Uint8Array(r[a]),(x?s.b0:s.v0)*d)}}}var s2=e=>e&&{rans:e.rans.slice(),bits:e.bits.slice()};async function Vg(e,t,{workerUrl:o,workers:n=4,twins:r=!1}={}){let s=uh(e),a=s.segments,i=Math.min(a.length,n),d=Ug(s),x=async()=>{let u=fh(X0(s,e));for(let[l,v]of a.entries()){await new Promise(w=>setTimeout(w,0));let{a:S,b:y}=K0(s,e,t,v);d.put(l,mh(u,s.params,v,S,y,r))}return{header:s,views:d.views}};if(!o||i<1||typeof Worker>"u")return x();let h=[],c;try{await new Promise((u,l)=>{let v=0,S=0;c=Cs(15,()=>l(new Error("the workers say nothing")));let y=w=>{if(v>=a.length)return;let f=v++,{a:g,b:m}=K0(s,e,t,a[f]),b={i:f,seg:a[f],params:s.params,twins:r,a:s2(g),b:s2(m)};w.tables||(b.tables=X0(s,e).slice(),w.tables=!0),w.postMessage(b,[b.a.rans.buffer,b.a.bits.buffer,...b.b?[b.b.rans.buffer,b.b.bits.buffer]:[],...b.tables?[b.tables.buffer]:[]])};for(let w=0;w<i;w++){let f=new Worker(o,{type:"module"});f.onmessage=({data:g})=>{if(c.heard(),g.error){l(new Error("meadow worker: "+g.error));return}try{d.put(g.i,g.views)}catch(m){l(m);return}++S===a.length?u():y(f)},f.onerror=g=>l(g.error||new Error("meadow worker: "+(g.message||"failed to start"))),h.push(f),y(f)}})}catch(u){return console.warn("meadow: decoding on the main thread ("+u.message+")"),x()}finally{c?.end();for(let u of h)u.terminate()}return{header:s,views:d.views}}var Fi=class{constructor(t,o){this.name=j0,this.parser=t,this.opts=o,this.decoded=null,this.ms=0}loadBufferView(t){let o=this.parser.json.bufferViews[t].extensions?.[j0];return o?(this.decoded||(this.decoded=this.parser.getDependency("buffer",o.buffer).then(n=>{let r=performance.now();return Vg(n,this.opts.rest,this.opts).then(s=>(this.ms=performance.now()-r,s))})),this.decoded.then(n=>n.views[o.stream])):null}};var Un=e=>+(e/1048576).toFixed(1),Ii="isola-visit";function i2(e){let t=e.isInterleavedBufferAttribute?e.data:e;return t.array?t.array.BYTES_PER_ELEMENT:t.userData&&t.userData.bpe||(e.normalized?2:4)}function $g(e){let t=new Set,o=0,n={};return e.traverse(r=>{if(!r.isMesh||!r.geometry)return;let s=r.geometry,a=0;for(let d of Object.values(s.attributes)){let x=d.isInterleavedBufferAttribute?d.data:d;t.has(x)||(t.add(x),a+=(d.isInterleavedBufferAttribute?x.stride*x.count:d.count*d.itemSize)*i2(d))}s.index&&!t.has(s.index)&&(t.add(s.index),a+=s.index.count*i2(s.index)),o+=a;let i=r.name.replace(/_c\d+(_c\d+)?$/,"")||r.material&&r.material.name||"?";n[i]=(n[i]||0)+a}),{bytes:o,by:n}}function jg(e,t=[]){let o=new Set,n=0,r=[],s=a=>{if(!a||!a.isTexture||a.isRenderTargetTexture||o.has(a)||!a.image)return;o.add(a);let i=a.image,d=i.width||0,x=i.height||0;if(!d||!x)return;let h=d*x*(a.isCompressedTexture?1:4)*(a.generateMipmaps||a.isCompressedTexture&&a.mipmaps&&a.mipmaps.length>1?4/3:1);n+=h,r.push({name:a.name||(i.src||"").split("/").pop().replace(/\?.*$/,"")||"unnamed",w:d,h:x,mb:Un(h)})};e.traverse(a=>{let i=a.material?[].concat(a.material):[];for(let d of i){for(let x of["map","alphaMap","emissiveMap","normalMap","roughnessMap"])s(d[x]);if(d.uniforms)for(let x of Object.values(d.uniforms))s(x&&x.value)}});for(let a of t)s(a);return r.sort((a,i)=>i.mb-a.mb),{bytes:n,list:r}}function l2(e){let{renderer:t,scene:o}=e,n=[],r=!1,s=null;try{let h=localStorage.getItem(Ii);(h==="loading"||h==="ready")&&(s="died while "+h),localStorage.setItem(Ii,"loading")}catch{}addEventListener("pagehide",()=>{try{localStorage.setItem(Ii,"left")}catch{}});let a=null,i=-1e9,d=(h=!0)=>{let c=performance.now();(h||!a||c-i>1e4)&&(a={geo:$g(o),tex:jg(o,e.extraTextures||[])},i=c);let{geo:u,tex:l}=a,v=(e.targets?e.targets():[]).map(_=>({..._,mb:Un(_.w*_.h*_.bpp)})),S=+v.reduce((_,E)=>_+E.mb,0).toFixed(1),y=n.slice().sort((_,E)=>_-E),w=y.length?{median:+y[y.length>>1].toFixed(1),p90:+y[Math.floor(y.length*.9)].toFixed(1),n:y.length}:null,f=performance.memory?Un(performance.memory.usedJSHeapSize):null,g=e.load?e.load():{},m=_=>g[_]===void 0?null:Math.round(g[_]-g.t0),b=t.domElement;return{build:e.build,ua:navigator.userAgent,tier:e.tier?e.tier():null,dpr:+t.getPixelRatio().toFixed(2),canvas:[b.width,b.height],css:[innerWidth,innerHeight],geometryMB:Un(u.bytes),geometryBy:Object.fromEntries(Object.entries(u.by).sort((_,E)=>E[1]-_[1]).slice(0,12).map(([_,E])=>[_,Un(E)])),texturesMB:Un(l.bytes),textures:l.list.slice(0,12),targetsMB:S,targets:v,totalMB:+(Un(u.bytes)+Un(l.bytes)+S+(f||0)).toFixed(0),heapMB:f,frame:w,programs:(t.info.programs||[]).length,load:{fetched:m("fetched"),parsed:m("parsed"),meadow:m("meadow"),visited:m("visited"),ready:m("ready"),meadowFetched:m("meadowFetched"),meadowReady:m("meadowReady")},ready:r,lastVisit:s}};window.STATS=()=>d(!0);let x=null;if(e.overlay){x=document.createElement("pre"),x.id="stats",x.style.cssText="position:fixed;left:calc(8px + env(safe-area-inset-left,0px));top:calc(8px + env(safe-area-inset-top,0px));z-index:50;margin:0;padding:6px 8px;font:11px/1.35 ui-monospace,Menlo,monospace;color:#f4efe3;background:rgba(20,22,36,.62);border-radius:6px;pointer-events:none;white-space:pre;",document.body.appendChild(x);let h=()=>{let c=d(!1),u=c.tier||{};x.textContent=[`${c.build}  ${u.memory?"phone tier":"desktop tier"}${u.touch?" touch":""}  dpr ${c.dpr}  ${c.canvas[0]}x${c.canvas[1]}`,`gpu  geo ${c.geometryMB} + tex ${c.texturesMB} + targets ${c.targetsMB}${c.heapMB!=null?" + heap "+c.heapMB:""} = ${c.totalMB} MB`,`frame ${c.frame?c.frame.median+" ms (p90 "+c.frame.p90+")":"-"}  programs ${c.programs}${u.applied&&u.applied.length?"  ladder "+JSON.stringify(u.applied):""}`,`load  fetch ${c.load.fetched}  parse ${c.load.parsed}  build ${c.load.visited}  ready ${c.load.ready} ms  meadow ${c.load.meadowReady} ms`,c.lastVisit?`last visit: ${c.lastVisit}`:""].filter(Boolean).join(`
`)};setInterval(h,1e3),setTimeout(h,100)}return{frame(h){h>0&&h<500&&(n.push(h),n.length>240&&n.shift())},ready(){r=!0;try{localStorage.setItem(Ii,"ready")}catch{}},snapshot:d}}var Kg=.7,f2=.7,u2=1.3,Xg=1.5,uc=.25,Yg=[2,3],Zg=.1,c2=.62,Qg=4;function m2({camera:e,grid:t,eye:o=1.8,pad:n=Kg}){let r={grid:t,boxes:[],lines:[],trunk:null,eye:o,pad:n,room:1,close:!1,hold:!1};function s(y){let f=y.geometry.attributes.position;y.updateWorldMatrix(!0,!1);let g=new j,m=new et().setFromObject(y),b={N:112,x0:m.min.x,z0:m.min.z,cw:(m.max.x-m.min.x)/112,ch:(m.max.z-m.min.z)/112,h:new Float32Array(12544).fill(-1e9)};for(let _=0;_<f.count;_++){g.fromBufferAttribute(f,_).applyMatrix4(y.matrixWorld);let E=Math.min(111,Math.max(0,Math.floor((g.x-b.x0)/b.cw))),z=Math.min(111,Math.max(0,Math.floor((g.z-b.z0)/b.ch)))*112+E;g.y>b.h[z]&&(b.h[z]=g.y)}for(let _=0;_<6;_++){let E=b.h.slice();for(let M=0;M<112;M++)for(let z=0;z<112;z++){let k=M*112+z;if(E[k]>-1e8)continue;let p=-1e9;for(let[L,R]of[[1,0],[-1,0],[0,1],[0,-1]]){let A=z+L,T=M+R;if(A<0||T<0||A>=112||T>=112)continue;let W=E[T*112+A];W>p&&(p=W)}p>-1e8&&(b.h[k]=p)}}for(let _=0;_<12544;_++)b.h[_]<-1e8&&(b.h[_]=0);r.grid=b}function a(y,w){let f=r.grid;if(!f)return 0;let g=(y-f.x0)/f.cw-.5,m=(w-f.z0)/f.ch-.5;if(g<-1||m<-1||g>f.N||m>f.N)return 0;let b=Math.min(f.N-2,Math.max(0,Math.floor(g))),_=Math.min(f.N-2,Math.max(0,Math.floor(m))),E=Math.min(1,Math.max(0,g-b)),M=Math.min(1,Math.max(0,m-_)),z=f.h,k=f.N,p=z[_*k+b]*(1-E)+z[_*k+b+1]*E,L=z[(_+1)*k+b]*(1-E)+z[(_+1)*k+b+1]*E;return p*(1-M)+L*M}let i=new j,d=new j;function x(y,w,f){y.updateWorldMatrix(!0,!1),y.geometry.computeBoundingBox();let g=new j;y.matrixWorld.decompose(new j,new Wt,g);let m=y.geometry.boundingBox.clone();m.min.x-=w/g.x,m.max.x+=w/g.x,m.min.y-=w/g.y,m.max.y+=w/g.y,m.min.z-=w/g.z,m.max.z+=w/g.z,r.boxes.push({mat:y.matrixWorld.clone(),inv:y.matrixWorld.clone().invert(),bb:m,tag:f})}function h(y,w,f=[]){y.updateWorldMatrix(!0,!1);let g=y.geometry.attributes.position,m=new j,b=[],_=0,E=0,M=-1e9;for(let B=0;B<g.count;B+=Math.max(1,Math.floor(g.count/2e3)))m.fromBufferAttribute(g,B).applyMatrix4(y.matrixWorld),b.push([m.x,m.z]),_+=m.x,E+=m.z,M=Math.max(M,m.y);_/=b.length,E/=b.length;let z=0,k=0,p=0;for(let[B,N]of b)z+=(B-_)**2,k+=(B-_)*(N-E),p+=(N-E)**2;let L=.5*Math.atan2(2*k,z-p),R=Math.cos(L),A=Math.sin(L),T=1e9,W=-1e9;for(let[B,N]of b){let I=(B-_)*R+(N-E)*A;T=Math.min(T,I),W=Math.max(W,I)}r.lines.push({ax:_+R*T,az:E+A*T,bx:_+R*W,bz:E+A*W,r:w,top:M+w,gaps:f.map(([B,N])=>(B-_)*R+(N-E)*A-T),long:W-T})}let c={r:0,slope:0,to:0};function u(y,w){let f=1e9;for(let b of y.gaps)Math.abs(b-w)<Math.abs(f)&&(f=b-w);let g=Math.abs(f),m=Math.min(1,Math.max(0,(g-Zg)/c2));return c.r=y.r*m*m*(3-2*m),c.slope=y.r*6*m*(1-m)/c2,c.to=g>1e8||g<.02?0:Math.sign(f),c}function l(y,w){let f=y.dot(w);f<0&&y.addScaledVector(w,-f)}function v(y){let w=1e9;for(let g of r.boxes)w=Math.min(w,g.bb.clampPoint(i.copy(y).applyMatrix4(g.inv),i).applyMatrix4(g.mat).distanceTo(y));for(let g of r.lines){let m=g.bx-g.ax,b=g.bz-g.az,_=Math.min(1,Math.max(0,((y.x-g.ax)*m+(y.z-g.az)*b)/(m*m+b*b||1)));w=Math.min(w,Math.hypot(Math.max(0,Math.hypot(y.x-g.ax-_*m,y.z-g.az-_*b)-g.r),Math.max(0,y.y-g.top)))}let f=r.trunk;return f&&(w=Math.min(w,Math.hypot(Math.max(0,Math.hypot(y.x-f.x,y.z-f.z)-f.r),Math.max(0,y.y-f.top)))),w}function S(y,w=!1){let f=e.position;if(!w)for(let E of r.boxes){if(i.copy(f).applyMatrix4(E.inv),!E.bb.containsPoint(i))continue;let M=[i.x-E.bb.min.x,E.bb.max.x-i.x,1/0,E.bb.max.y-i.y,i.z-E.bb.min.z,E.bb.max.z-i.z],z=0;for(let k=1;k<6;k++)M[k]<M[z]&&(z=k);z===0?i.x=E.bb.min.x:z===1?i.x=E.bb.max.x:z===3?i.y=E.bb.max.y:z===4?i.z=E.bb.min.z:i.z=E.bb.max.z,f.copy(i.applyMatrix4(E.mat)),y&&(d.set(z===0?-1:z===1?1:0,z===3?1:0,z===4?-1:z===5?1:0).transformDirection(E.mat),l(y,d))}for(let E of r.lines){if(f.y>E.top)continue;let M=E.bx-E.ax,z=E.bz-E.az,k=M*M+z*z||1,p=Math.min(1,Math.max(0,((f.x-E.ax)*M+(f.z-E.az)*z)/k)),L=f.x-(E.ax+p*M),R=f.z-(E.az+p*z),A=Math.hypot(L,R),T=E.gaps?.length?u(E,p*E.long):(c.r=E.r,c.slope=c.to=0,c);if(A<T.r){let W=T.r/Math.max(A,1e-4);if(f.x=E.ax+p*M+L*W,f.z=E.az+p*z+R*W,y&&A>1e-4){let B=M/E.long*T.to,N=z/E.long*T.to,I=1/Math.hypot(1,T.slope),O=Math.min(0,y.x*L/A+y.z*R/A);l(y,d.set((L/A+B*T.slope)*I,0,(R/A+N*T.slope)*I)),y.x-=B*O*.8,y.z-=N*O*.8}}}let g=r.trunk;if(g&&f.y<g.top){let E=f.x-g.x,M=f.z-g.z,z=Math.hypot(E,M);if(z<g.r){let k=g.r/Math.max(z,1e-4);f.x=g.x+E*k,f.z=g.z+M*k,y&&z>1e-4&&l(y,d.set(E/z,0,M/z))}}if(w)return;let m=v(f);r.close=m<Yg[r.close?1:0];let b=r.close?Math.min(e.near,uc):r.was&&!r.hold?Xg:e.near;r.was=r.close,b!==e.near&&(e.near=b,e.updateProjectionMatrix());let _=Math.max(0,a(f.x,f.z))+r.eye;f.y<_?(f.y=_,y&&y.y<0&&(y.y=0)):y&&y.y<0&&(y.y=Math.max(y.y,-Qg*(f.y-_)))}return{COLLIDE:r,solid:v,groundY:a,registerBox:x,registerLine:h,buildGroundGrid:s,collideCamera:S}}function Jg(e,t){e?.addEventListener("animationend",o=>{o.animationName==="tip-fade"&&e.classList.add("gone")}),t?.addEventListener?.("change",()=>{t.matches&&e?.classList.remove("gone")})}var ey=[[0,1],[3,1],[5,1],[7,.8],[9,.6],[11,.4],[13,.2]],ty=[...Array(8)].map((e,t)=>[Math.cos(t*Math.PI/4),Math.sin(t*Math.PI/4)]);function oy(e,t,o){let n=0;for(let[r,s]of ey){if(s<=n)break;for(let[a,i]of ty){let d=Math.min(1,Math.max(0,(e(t+r*a,o+r*i)+.1)/.25));if(n=Math.max(n,s*d*d*(3-2*d)),!r)break}}return n}function ny(){let t=0,o=0,n=!1;return(r,s,a,i)=>{if(r)return n=!0,t=o=0,a;let d=a-s;if(n&&(n=!1,t=d>0&&d<.6?d:0,o=0,t))return a-t;if(!(t>.001))return t=0,a;let x=o+6*t,h=Math.exp(-6*i),c=(t+x*i)*h;return o=(o-6*x*i)*h,t=Math.max(0,Math.min(c,d)),a-t}}function d2({camera:e,controls:t,canvas:o,hud:n,stickEl:r,collideCamera:s,fov0:a,touchFirst:i,onHeroKey:d,groundY:x=null,locked:h=()=>!1}){let c=n,u=0,l={on:!0,vel:new j,yaw:0,pitch:0,roll:0,lookX:0,lookY:0,drag:!1,lastX:0,lastY:0,fov0:a,push:{f:0,r:0}};function v(){let N=new j;e.getWorldDirection(N),l.pitch=Math.asin(fo.clamp(N.y,-1,1)),l.yaw=Math.atan2(-N.x,-N.z),l.roll=0,l.vel.set(0,0,0),l.lookX=l.lookY=0}let S={f:0,r:0},y=!1;function w(){document.body.classList.contains("touch")||(document.body.classList.add("touch"),y=!0,c.setAttribute("aria-label","Drag to look around. Use the stick to move."),Jg(document.getElementById?.("turn"),globalThis.matchMedia?.("(orientation: landscape)")))}let f=N=>{N.pointerId===l.dragId&&(l.drag=!1,document.body.classList.remove("dragging"))};o.addEventListener("pointerdown",N=>{if(!(h()||!l.on||N.button>1)&&(N.pointerType==="touch"&&w(),!l.drag)){l.drag=!0,l.dragId=N.pointerId,l.lastX=N.clientX,l.lastY=N.clientY,document.body.classList.add("dragging");try{o.setPointerCapture(N.pointerId)}catch{}}}),addEventListener("pointermove",N=>{if(h()||!l.on||!l.drag||N.pointerId!==l.dragId)return;let I=N.pointerType==="touch"?.003:.0016,O=C=>Math.max(-150,Math.min(150,C));l.lookX-=O(N.clientX-l.lastX)*I,l.lookY-=O(N.clientY-l.lastY)*I,l.lastX=N.clientX,l.lastY=N.clientY}),addEventListener("pointerup",f),addEventListener("pointercancel",f),o.addEventListener("lostpointercapture",f),o.addEventListener("contextmenu",N=>{N.preventDefault(),l.drag&&f({pointerId:l.dragId})});let g=r.querySelector(".knob"),m={id:-1,cx:0,cy:0,R:40};function b(N){let I=N.clientX-m.cx,O=N.clientY-m.cy,C=Math.hypot(I,O),U=Math.min(C/m.R,1),$=C>0?I/C:0,V=C>0?O/C:0,H=U<.12?0:(U-.12)/.88;S.r=$*H,S.f=-V*H,g.style.transform=`translate(${($*U*m.R).toFixed(1)}px, ${(V*U*m.R).toFixed(1)}px)`}function _(N){N&&N.pointerId!==m.id||(m.id=-1,S.f=S.r=0,r.classList.remove("live"),g.style.transform="")}r.addEventListener("pointerdown",N=>{if(h()||m.id>=0)return;w();let I=r.getBoundingClientRect();m.cx=I.left+I.width/2,m.cy=I.top+I.height/2,m.id=N.pointerId,r.classList.add("live");try{r.setPointerCapture(N.pointerId)}catch{}b(N),N.preventDefault()}),r.addEventListener("pointermove",N=>{N.pointerId===m.id&&b(N)}),r.addEventListener("pointerup",_),r.addEventListener("pointercancel",_),r.addEventListener("lostpointercapture",_),i&&w();let E=ny();function M(N){if(h())return;let O=N>0&&Math.abs(l.lookX)+Math.abs(l.lookY)<1e-7&&!B()?1:1-Math.exp(-N*14),C=l.lookX*O,U=l.lookY*O;l.lookX-=C,l.lookY-=U,l.yaw+=C,l.pitch=fo.clamp(l.pitch+U,-1.25,1.25);let $=l.yaw,V=l.pitch,H=Math.cos(V);l.push.f=(p.w?1:0)-(p.s?1:0)+S.f,l.push.r=(p.d?1:0)-(p.a?1:0)+S.r;let D=l.ground,F=D&&D.update(e.position,N),Z=!!(F&&F.walk),ne=Z?R.set(-Math.sin($),0,-Math.cos($)):R.set(-Math.sin($)*H,Math.sin(V),-Math.cos($)*H),ae=A.set(Math.cos($),0,-Math.sin($)),oe=T.set(0,0,0);p.w&&oe.add(ne),p.s&&oe.sub(ne),p.d&&oe.add(ae),p.a&&oe.sub(ae),(S.f||S.r)&&oe.addScaledVector(ne,S.f).addScaledVector(ae,S.r);let X=oe.lengthSq()>0,ee=x?Math.max(0,x(e.position.x,e.position.z)):0,fe=x?oy(x,e.position.x,e.position.z)*(1-Math.min(1,Math.max(0,(e.position.y-ee-6)/14))):0,Q=F?F.speed:18,te=Q+(Math.min(Q,9)-Q)*fe;if(X){let ie=oe.length();oe.multiplyScalar(te*Math.min(ie,1)/ie)}let J=X?4:6;if(X&&(u+=N,u>=.65&&c.classList.add("used")),l.vel.lerp(oe,1-Math.exp(-N*J)),!X&&l.vel.lengthSq()<1e-4&&l.vel.set(0,0,0),e.position.addScaledVector(l.vel,N),Z)D.constrain(e.position,l.vel,N);else{e.position.y<1.2&&(e.position.y=1.2,l.vel.y<0&&(l.vel.y=0));let ie=e.position.x-14.5,de=e.position.z,ve=Math.hypot(ie,de);ve>300&&(e.position.x=14.5+ie*300/ve,e.position.z=de*300/ve)}l.roll=0,e.rotation.set(V,$,0,"YXZ");let Y=e.position.y;D?.guiding||s(l.vel,Z),e.position.y=E(Z,Y,e.position.y,N),t.target.copy(e.position).addScaledVector(ne,60)}let z=new Set(["w","a","s","d"]);function k(N){return N instanceof Element&&!!N.closest('input, select, textarea, [contenteditable="true"]')}addEventListener("keydown",N=>{if(h()||N.repeat||N.isComposing||N.metaKey||N.ctrlKey||N.altKey||k(N.target))return;let I=N.key.toLowerCase();if(I==="h"){l.ground?.guiding||d();return}z.has(I)&&(p[I]=!0,c.querySelector(`[data-key="${I}"]`).classList.add("held"),N.preventDefault())}),addEventListener("keyup",N=>{let I=N.key.toLowerCase();z.has(I)&&(p[I]=!1,c.querySelector(`[data-key="${I}"]`).classList.remove("held"))});let p={w:!1,a:!1,s:!1,d:!1};function L(){for(let N in p)p[N]=!1;c.querySelectorAll(".held").forEach(N=>N.classList.remove("held")),l.drag=!1,document.body.classList.remove("dragging"),l.lookX=l.lookY=0,l.vel.set(0,0,0),_()}addEventListener("blur",L),addEventListener("focusin",N=>{k(N.target)&&L()}),addEventListener("visibilitychange",()=>{document.hidden&&L()});let R=new j,A=new j,T=new j;function W(N){if(h()||!(p.w||p.a||p.s||p.d)||(e.getWorldDirection(R),R.y=0,R.lengthSq()<1e-6))return;R.normalize(),A.set(-R.z,0,R.x);let I=Math.max(t.getDistance(),8)*.2*N;T.set(0,0,0),p.w&&T.addScaledVector(R,I),p.s&&T.addScaledVector(R,-I),p.d&&T.addScaledVector(A,I),p.a&&T.addScaledVector(A,-I),e.position.add(T),t.target.add(T);let O=t.target.x-14.5,C=t.target.z,U=Math.hypot(O,C);if(U>260){let $=260/U,V=new j(O*($-1),0,C*($-1));t.target.add(V),e.position.add(V)}}function B(){return p.w||p.a||p.s||p.d||!!(S.f||S.r)||l.drag||l.vel.lengthSq()>1e-4||Math.abs(l.lookX)+Math.abs(l.lookY)>1e-4}return{FLY:l,MOVE:S,KEYS:p,syncFromCamera:v,fly:M,walk:W,releaseMovement:L,enableTouch:w,active:B,get touchActive(){return y}}}function p2({renderer:e,q:t,touchFirst:o,dev:n,knobs:r,mirrorTarget:s,onDprChange:a,light:i=!1,hooks:d={}}){let x=o||t.get("tier")==="phone"||i;x&&(r.shadow=2048),n&&t.get("shadow")&&(r.shadow=+t.get("shadow"));let h=T=>Math.min(T,i?1:x?1.5:2),c=h(devicePixelRatio),u=()=>t.get("dpr")?Math.max(.5,Math.min(+t.get("dpr")||c,c)):c,l=u(),v=x?2e6:42e5,S=T=>{let W=innerWidth*innerHeight*T*T;return W>v?T*Math.sqrt(v/W):T},y={on:!t.has("capture")&&t.get("tier")!=="full"&&!t.get("dpr"),readyAt:0,t0:performance.now(),dts:[],span:0,period:1/0,late:0,calm:0,lastDown:0,lastStepUp:0,step:0,applied:[],undo:[],ups:[],ladder:x?[{dpr:1.25},{dpr:1},{kuwHalf:!0},{shadow:1024},{shadowHold:!0}]:[{dpr:1.5},{dpr:1.25},{mirror:256},{shadow:2048},{shadow:1024},{mirrorHalf:!0},{samples:0},{bladeNear:.5},{dpr:1}]},w=1/0;function f(){e.setDrawingBufferSize(innerWidth,innerHeight,S(l)),a()}function g(T){l=T,f()}let m,b=!1;function _(){clearTimeout(m),b=!1,m=setTimeout(()=>{b=innerWidth>0&&innerHeight>0},100)}function E(){return b?(b=!1,f(),!0):!1}function M(){typeof matchMedia=="function"&&matchMedia(`(resolution: ${devicePixelRatio}dppx)`).addEventListener("change",()=>{c=h(devicePixelRatio),l=Math.min(u(),w),_(),M()},{once:!0})}M();function z(T){let W=[];if(T.dpr!==void 0){if(T.dpr>=l)return null;let B=w;w=T.dpr,g(Math.min(l,w)),W.push(()=>{w=B,g(Math.min(u(),w))})}if(T.mirror){let B=s();if(!B)return null;let N=B.width;B.setSize(T.mirror,T.mirror),W.push(()=>B.setSize(N,N))}if(T.shadow){let B=r.shadow;r.shadow=Math.min(r.shadow||4096,T.shadow),W.push(()=>{r.shadow=B})}if(T.mirrorHalf){let B=r.mirrorHalf;r.mirrorHalf=!0,W.push(()=>{r.mirrorHalf=B})}if(T.shadowHold){let B=r.shadowHold;r.shadowHold=!0,W.push(()=>{r.shadowHold=B})}if(T.kuwHalf&&d.kuwHalf){let B=d.kuwHalf(!0);W.push(()=>d.kuwHalf(B))}if(T.samples!==void 0&&d.samples){let B=d.samples(T.samples);W.push(()=>d.samples(B))}if(T.bladeNear!==void 0&&d.bladeNear){let B=d.bladeNear(T.bladeNear);W.push(()=>d.bladeNear(B))}return y.applied.push(T),console.info("tier: "+JSON.stringify(T)+" (late frames)"),()=>{for(let B of W)B();y.applied.splice(y.applied.lastIndexOf(T),1),console.info("tier: back from "+JSON.stringify(T))}}let k=2e3,p=1e4;function L(T){return T.sort((W,B)=>W-B),T[Math.floor(T.length*.1)]}if(y.on&&typeof requestAnimationFrame=="function"){let T=[],W=0,B=performance.now(),N=I=>{let O=I-B;B=I,O>0&&O<200&&(T.push(O),W+=O),W>=k&&T.length>=30&&(y.period=Math.min(y.period,L(T)),T.length=0,W=0),!y.readyAt&&performance.now()-y.t0<6e4&&requestAnimationFrame(N)};requestAnimationFrame(I=>{B=I,requestAnimationFrame(N)})}function R(T,W,B=20){if(T>=200||(y.dts.push(T),y.span+=T,y.span<k||y.dts.length<30))return;let N=y.dts;y.dts=[],y.span=0,y.period=Math.min(y.period,L(N));let I=Math.max(1.5*y.period,B),O=0;for(let U of N)U>I&&O++;if(y.late=O/N.length,y.late>.2){if(y.calm=0,W-y.lastDown<4e3&&y.lastStepUp<y.lastDown)return;for(;y.step<y.ladder.length;){let U=y.step++,$=z(y.ladder[U]);if($){y.undo.push({i:U,undo:$}),y.lastDown=W;break}}return}y.calm=y.late<.02?y.calm+k:0;let C=y.undo[y.undo.length-1];y.calm<p||!C||(y.ups[C.i]||0)>=2||(y.undo.pop(),C.undo(),y.step=C.i,y.ups[C.i]=(y.ups[C.i]||0)+1,y.calm=0,y.lastStepUp=W)}return{memory:x,light:i,TIER:y,get dpr(){return l},fitDpr:S,applyDpr:g,tierApply:z,tierStep:R,wholeLadder:()=>{for(let T of y.ladder)z(T);y.step=y.ladder.length},requestResize:_,resizeForFrame:E,get resizePending(){return b}}}function mc(e,t){let o=e.capabilities.getMaxAnisotropy();e.capabilities.getMaxAnisotropy=()=>Math.min(t,o)}function h2(e){let o=new Uint8Array(131072),n=30263;function r(c,u){let l=new Float32Array(c*u);for(let v=0;v<l.length;v++)n=Math.imul(n,1664525)+1013904223>>>0,l[v]=n/4294967296-.5;return(v,S)=>{let y=v*c/256,w=S*u/256,f=Math.floor(y),g=Math.floor(w),m=y-f,b=w-g,_=E=>l[E*c+f]*(1-m)+l[E*c+(f+1)%c]*m;return _(g)*(1-b)+_((g+1)%u)*b}}let s=r(256,256),a=r(108,132),i=r(36,95),d=r(21,18),x=c=>Math.min(255,Math.max(0,Math.round(127.5+255*c)));for(let c=0;c<256;c++)for(let u=0;u<256;u++){let l=2*(c*256+u),v=i(u,c);o[l]=x(.54*s(u,c)+.67*a(u,c)+.38*v),o[l+1]=x(1.08*d(u,c)+.46*v)}let h=new e.DataTexture(o,256,256,e.RGFormat);return h.wrapS=h.wrapT=e.RepeatWrapping,h.minFilter=h.magFilter=e.LinearFilter,h.needsUpdate=!0,h}var dc=8,pc=12,ry=2;function ay(e,t,o=0,n=0,r=t){return e?Math.min(t,Math.ceil(t*(1-e/pc))+1+Math.ceil((o*1.3+n/4)*r)):t}var hc=(e,t=0)=>e+ry+2+t;function v2(e,t){let o=!!e.createQuery,n=e.ANY_SAMPLES_PASSED,r=new St({name:"skyline",depthTest:!1,depthWrite:!1,colorWrite:!1,uniforms:t,vertexShader:"void main(){ gl_Position = vec4(position.xy, 0.0, 1.0); }",fragmentShader:`precision highp float; uniform sampler2D tDepth; uniform float uNear, uFar;
      void main(){ float dz = texelFetch(tDepth, ivec2(gl_FragCoord.xy), 0).r; if (uNear*uFar/(uFar-dz*(uFar-uNear)) >= 2100.) discard; gl_FragColor = vec4(1.0); }`}),s=new Mo,a=[],i=new ze,d=new ze,x=new j,h=new j,c=new Wt,u=new Wt,l=new j,v=0,S=0,y=!1,w=!1,f=new ze,g=new ze;for(let m=0;o&&m<dc;m++){let b=new Re(new Eo(2,2/pc).translate(0,1-(2*m+1)/pc,0),r);b.frustumCulled=!1,b.renderOrder=m,b.onBeforeRender=()=>{e.beginQuery(n,a[m]||=e.createQuery())},b.onAfterRender=()=>e.endQuery(n),s.add(b)}return{scene:s,get clear(){return v},line(m,b){if(!o)return b;if(y&&e.getQueryParameter(a[dc-1],e.QUERY_RESULT_AVAILABLE)){for(y=!1,v=0;!w&&v<dc&&!e.getQueryParameter(a[v],e.QUERY_RESULT);)v++;i.copy(f),d.copy(g),S=v?4:20}if(!v)return b;i.decompose(x,c,l),m.matrixWorld.decompose(h,u,l);let _=c.angleTo(u),E=x.distanceTo(h),M=.5*b*Math.abs(m.projectionMatrix.elements[5]);return _>.2||E>2||!d.equals(m.projectionMatrix)?(v=0,w=y,S=Math.min(S,4),b):ay(v,b,_,E,M)},ask(m){return!o||y||e.isContextLost()||S-- >0?!1:(y=!0,w=!1,f.copy(m.matrixWorld),g.copy(m.projectionMatrix),!0)}}}function x2({renderer:e,samples:t,halfKuwahara:o=!1,lean:n=!1}){let r=new on(2,2,{minFilter:Qt,magFilter:Qt,colorSpace:So,samples:t});r.depthTexture=new bs(2,2),r.depthTexture.type=vf;let s=new Mo,a=new zf(-1,1,1,-1,0,1),i=new St({defines:{FAST:1,CEL:0},uniforms:{tPaper:{value:h2(De)},tDiffuse:{value:r.texture},tDepth:{value:r.depthTexture},tBox:{value:null},uRes:{value:new Ee(2,2)},uRadius:{value:4},uGrain:{value:.04},uMix:{value:.12},uEdge:{value:.35},uSat:{value:1.1},uCel:{value:0},uSepia:{value:.1},uTime:{value:0},uNear:{value:.5},uFar:{value:6e3}},vertexShader:`varying vec2 vUv;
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
      }`});s.add(new Re(new Eo(2,2),i));let d=new St({defines:{FAST:0,CEL:0},uniforms:i.uniforms,vertexShader:i.vertexShader,fragmentShader:i.fragmentShader}),x=new Mo;x.add(new Re(new Eo(2,2),d));let h=v2(e.getContext(),{tDepth:i.uniforms.tDepth,uNear:i.uniforms.uNear,uFar:i.uniforms.uFar}),c=0;function u(V,H,D){let F=e.autoClear;V.scissorTest=!1,e.setRenderTarget(V),e.clear(),V.scissor.set(0,0,V.width,Math.min(D,V.height)),V.scissorTest=!0,e.setRenderTarget(V),e.autoClear=!1,e.render(H,a),e.autoClear=F,V.scissorTest=!1}let l=o,v=n,S,y,w=()=>v&&!l;function f(){let V=l?Qt:bo,H={type:Uo,minFilter:V,magFilter:V,depthBuffer:!1,generateMipmaps:!1};if(S?.dispose(),y?.dispose(),w()){let D={type:Go,colorSpace:So,depthBuffer:!1,generateMipmaps:!1},F=Z=>new on(2,2,{...D,minFilter:Z,magFilter:Z});S=F(Qt),y=F(bo)}else S=new on(2,2,{...H,minFilter:bo,magFilter:bo}),y=new on(2,2,H);for(let D of[i,g,m])!!D.defines.LEAN!==w()&&(w()?D.defines.LEAN=1:delete D.defines.LEAN,D.needsUpdate=!0)}let g=new St({glslVersion:xa,defines:{LEAN_VAR:"1.20"},uniforms:{tA:{value:null},uStep:{value:new Ee}},vertexShader:`varying vec2 vUv;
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
      }`}),m=new St({glslVersion:xa,defines:{LEAN_VAR:"1.20"},uniforms:{tA:{value:null},uStep:{value:new Ee}},vertexShader:g.vertexShader,fragmentShader:`precision highp float;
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
      }`});f();let b=new Mo,_=new Mo;b.add(new Re(new Eo(2,2),g)),_.add(new Re(new Eo(2,2),m));let E=(()=>{let V=e.getContext();return!!(V.getExtension("EXT_color_buffer_float")||V.getExtension("EXT_color_buffer_half_float"))})();E||console.warn("post: no float colour buffers - Kuwahara keeps the 100-tap loop");function M(){let V=e.getPixelRatio(),H=Math.floor(innerWidth*V),D=Math.floor(innerHeight*V);r.setSize(H,D);let F=l?.5:1;S.setSize(Math.ceil(H*F),Math.ceil(D*F)),y.setSize(S.width,S.height),i.uniforms.tDepth.value=r.depthTexture,i.uniforms.uRes.value.set(H,D)}M();let z=null,k=V=>{z=V},p=null,L=V=>{p=V},R=[],A=V=>{R.push(V)};function T(V,H,D){W(V,H,D),p?.(r,H);for(let F of R)F(r,H)}function W(V,H,D){i.uniforms.uNear.value=H.near,i.uniforms.uFar.value=H.far,e.setRenderTarget(r),e.render(V,H);let F=z?z(r,H):r.texture;i.uniforms.tDiffuse.value=F;let Z=E&&!D.kuwLoop&&i.uniforms.uRadius.value===4&&i.uniforms.uMix.value>.001,ne=i.uniforms.uCel.value>.001?1:0,ae=Z&&!l&&!ne&&D.skyline!==!1,oe=ae?h.line(H,r.height):r.height,X=c===2?oe:r.height,ee=X<r.height;if(T.line=X/r.height,Z){let Y=g.uniforms;Y.tA.value=F,Y.uStep.value.set(1/r.width,0),ee?u(S,b,hc(X,3)):(e.setRenderTarget(S),e.render(b,a)),m.uniforms.tA.value=S.texture,m.uniforms.uStep.value.set(0,1/S.height),ee?u(y,_,hc(X)):(e.setRenderTarget(y),e.render(_,a)),i.uniforms.tBox.value=y.texture}let fe=i.defines;(fe.FAST!==+Z||fe.CEL!==ne)&&(fe.FAST=+Z,fe.CEL=ne,i.needsUpdate=!0),e.setRenderTarget(null),oe<r.height&&!c&&(c=1,e.compileAsync(x,a).then(()=>{c=2},()=>{}));let Q=ae&&h.ask(H);if(!ee&&!Q)return e.render(s,a);let te=e.autoClear,J=e.getPixelRatio();e.clear(),e.autoClear=!1,Q&&e.render(h.scene,a),ee&&(e.setScissorTest(!0),e.setScissor(0,0,r.width,(X+.5)/J)),e.render(s,a),ee&&(e.setScissor(0,(X+.5)/J,r.width,r.height),e.render(x,a),e.setScissorTest(!1)),e.autoClear=te}async function B(V,H,D=null,F=[]){let Z=e.getRenderTarget(),ne=V.fog;try{e.setRenderTarget(r);let ae=D?e.compileAsync(N(D),H,V):e.compileAsync(V,H),oe=null;try{V.fog=null,oe=F.length&&e.compileAsync(N(F),H,V)}finally{V.fog=ne}let X=E&&Promise.all([b,_].map(fe=>e.compileAsync(fe,a)));e.setRenderTarget(null),i.defines.FAST=+E;let ee=e.compileAsync(s,a);await Promise.all([ae,oe,X,ee])}finally{e.setRenderTarget(Z)}}let N=V=>({traverse:H=>V.forEach(H),traverseVisible(){}});function I(V,H,D){let F=e.getRenderTarget();try{e.setRenderTarget(r),e.compile(N([V]),D,H)}finally{e.setRenderTarget(F)}}function O(V){r.samples!==V&&(r.samples=V,r.dispose())}function C(V){l!==!!V&&(l=!!V,f(),M())}function U(V){v!==!!V&&(v=!!V,f(),M())}return{material:i,skyline:h,resize:M,render:T,setDay:k,setOver:L,addOver:A,prepare:B,prepareOne:I,targets:()=>[{name:"painterly "+r.samples+"x",w:r.width,h:r.height,bpp:8*(r.samples+1)},{name:"kuwahara",w:S.width,h:S.height,bpp:w()?8:16}],setSamples:O,setKuwaharaHalf:C,setLean:U,get kuwaharaHalf(){return l},get samples(){return r.samples},get target(){return r}}}function qi(e,t,o){let n=Math.max(0,Math.min(1,(o-e)/(t-e)));return n*n*(3-2*n)}function g2(e,t){let o=e?.uniforms?.uGroundBox?.value;if(!o)return 0;let n=Math.max(o.x-t.x,0,t.x-o.x-o.z),r=Math.max(o.y-t.z,0,t.z-o.y-o.w),s=Math.hypot(n,r);return s<=8?1:1-qi(8,32,s)*(1-qi(.06,.16,(t.y-.02)/s))}function y2(e,t,o,n){let r=e?.tex?.image,s=e?.uniforms?.uGroundBox?.value;if(!r?.data||!s||t.y>10||t.y<.5)return o;let{width:a,height:i,data:d}=r,x=(t.x-s.x)*a/s.z-1,h=(t.z-s.y)*i/s.w-1;if(!(x>=-.5&&h>=-.5&&x<a-1&&h<i-1))return o;let c=Math.max(0,x),u=Math.max(0,h),l=Math.floor(c),v=Math.floor(u),S=c-l,y=u-v,w=4*(l+v*a)+3,f=w+4*a,g=d[w]+(d[w+4]-d[w])*S,m=d[f]+(d[f+4]-d[f])*S,b=8-(g+(m-g)*y)*(16/255),_=qi(2.9,6.3,b)*(1-qi(5.5,10,t.y));return o+(Math.min(n?.085:.13,o)-o)*_}var Qa=class e extends Re{constructor(t,o={}){super(t),this.isReflector=!0,this.type="Reflector",this.camera=new ws;let n=this,r=o.color!==void 0?new at(o.color):new at(8355711),s=o.textureWidth||512,a=o.textureHeight||512,i=o.clipBias||0,d=o.shader||e.ReflectorShader,x=o.multisample!==void 0?o.multisample:4,h=new Mf,c=new j,u=new j,l=new j,v=new ze,S=new j(0,0,-1),y=new ot,w=new j,f=new j,g=new ot,m=new ze,b=new ze,_=this.camera,E=new on(s,a,{samples:x,type:Uo}),M=new ze;this.projectionInverse=M,o.soft&&(E.texture.generateMipmaps=!0,E.texture.minFilter=Mr,E.depthTexture=new bs(s,a));let z=new St({name:d.name!==void 0?d.name:"unspecified",uniforms:_f.clone(d.uniforms),fragmentShader:d.fragmentShader,vertexShader:d.vertexShader});z.uniforms.tDiffuse.value=E.texture,z.uniforms.color.value=r,z.uniforms.textureMatrix.value=m,this.material=z,this.onBeforeRender=function(k,p,L){if(n.holdAll&&!n.holdDirection||(u.setFromMatrixPosition(n.matrixWorld),l.setFromMatrixPosition(L.matrixWorld),v.extractRotation(n.matrixWorld),c.set(0,0,1),c.applyMatrix4(v),w.subVectors(u,l),w.dot(c)>0))return;if(w.reflect(c).negate(),w.add(u),v.extractRotation(L.matrixWorld),S.set(0,0,-1),S.applyMatrix4(v),S.add(l),f.subVectors(u,S),f.reflect(c).negate(),f.add(u),_.position.copy(w),n.holdAll){_.updateMatrixWorld(),m.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),m.multiply(b),m.multiply(_.matrixWorldInverse),m.multiply(n.matrixWorld);return}if(_.up.set(0,1,0),_.up.applyMatrix4(v),_.up.reflect(c),_.lookAt(f),_.far=L.far,_.updateMatrixWorld(),_.projectionMatrix.copy(L.projectionMatrix),_.projectionMatrix.elements[8]*=-1,n.margin>1){let N=_.projectionMatrix.elements,I=n.margin;N[0]/=I,N[5]/=I,N[8]/=I,N[9]/=I}{let N=_.projectionMatrix.elements,I=N[14]/(N[10]-1),O=6e4;N[10]=-(O+I)/(O-I),N[14]=-2*O*I/(O-I)}b.copy(_.projectionMatrix),m.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),m.multiply(_.projectionMatrix),m.multiply(_.matrixWorldInverse),m.multiply(n.matrixWorld),h.setFromNormalAndCoplanarPoint(c,u),h.applyMatrix4(_.matrixWorldInverse),y.set(h.normal.x,h.normal.y,h.normal.z,h.constant);let R=_.projectionMatrix;if(g.x=(Math.sign(y.x)+R.elements[8])/R.elements[0],g.y=(Math.sign(y.y)+R.elements[9])/R.elements[5],g.z=-1,g.w=(1+R.elements[10])/R.elements[14],y.multiplyScalar(2/y.dot(g)),R.elements[2]=y.x,R.elements[6]=y.y,R.elements[10]=y.z+1-i,R.elements[14]=y.w,n.holdTexture)return;M.copy(R).invert(),n.visible=!1;let A=k.getRenderTarget(),T=k.xr.enabled,W=k.shadowMap.autoUpdate;k.xr.enabled=!1,k.shadowMap.autoUpdate=!1,k.setRenderTarget(E),k.state.buffers.depth.setMask(!0),k.autoClear===!1&&k.clear(),k.render(p,_),k.xr.enabled=T,k.shadowMap.autoUpdate=W,k.setRenderTarget(A);let B=L.viewport;B!==void 0&&k.state.viewport(B),n.visible=!0},this.getRenderTarget=function(){return E},this.dispose=function(){E.dispose(),n.material.dispose()}}};Qa.ReflectorShader={name:"ReflectorShader",uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null}},vertexShader:`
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

		}`};function w2(e){let t=null,o=!1,n=!1,r=!1,s=0,a=e.ANY_SAMPLES_PASSED_CONSERVATIVE;return{update(i){return i||(n=r=!1,s=0),t&&!o&&e.getQueryParameter(t,e.QUERY_RESULT_AVAILABLE)&&(r=n&&!e.getQueryParameter(t,e.QUERY_RESULT),e.deleteQuery(t),t=null),r},begin(i){t||i<s||!e.createQuery||e.isContextLost()||(t=e.createQuery(),t&&(n=o=!0,e.beginQuery(a,t),s=i+(r?75:240)))},end(){o&&(e.endQuery(a),o=!1)}}}function b2(e,t,o,n,r=!1){return e&&o>=0&&o<(t?330:r?125:n?63:32)}function S2({renderer:e,camera:t,scene:o,memoryTier:n,time:r,shadow:s,boatWaterline:a,sun:i,dev:d=[],ground:x=null,seen:h=null,mirror:{MIRROR:c,MIRROR_KEEP:u,LOD:l,knobs:v,applyBladeLod:S,skip:y=[],leaf:w=null,holdFrame:f=null,lods:g=null}}){let m=new Qa(new Hf(2620,72),{clipBias:0,textureWidth:512,textureHeight:512,color:16777215,soft:!0,multisample:n&&!(typeof location<"u"&&/[?&]mmsaa=4/.test(location.search))?0:4});m.margin=n?1.12:1;{let B=e.getContext();!B.getExtension("EXT_color_buffer_float")&&!B.getExtension("EXT_color_buffer_half_float")&&(m.getRenderTarget().texture.type=Go)}m.rotation.x=-Math.PI/2,m.position.set(14.5,.02,0);let b=m.material;b.uniforms.uSwell={value:new ot};let _=m.userData.swell=Eu(b.uniforms.uSwell.value);b.uniforms.uTime=r,b.uniforms.uAway={value:0},b.uniforms.uClean={value:1},Object.assign(b.uniforms,{uShMatrix:s.matrix,uShMap:s.map,uShNear:s.near,uShSize:s.size,uShOn:s.on,uShLite:s.lite}),b.uniforms.uBoatPointCount={value:0},b.uniforms.uBoatPlanes={value:Array.from({length:32},()=>new j)},b.uniforms.uBoatCenter={value:new Ee},a.then(B=>{sy(B).forEach((N,I)=>b.uniforms.uBoatPlanes.value[I].set(...N)),b.uniforms.uBoatCenter.value.set(...B.center),b.uniforms.uBoatPointCount.value=B.polygon.length}).catch(B=>console.error(B));let E=m.getRenderTarget();m.userData.mirror={width:512,setSize(B){this.width=B,this.shape()},shape(){let B=n?Math.sqrt(fo.clamp(t.aspect,.4,2.5)):1,N=4*Math.round(this.width*B/4),I=4*Math.round(this.width/B/4);(N!==E.width||I!==E.height)&&E.setSize(N,I)}};let M=w2(e.getContext()),z=-1/0;Object.assign(b.uniforms,{tMirrorDepth:{value:E.depthTexture},uMirrorProjInv:{value:m.projectionInverse},uMirrorRad:{value:new Ee(1,1)},uMirrorSize:{value:new Ee(E.width,E.height)},uSoft:{value:new Ee(.008,1)}}),b.uniforms.uSun=i,b.uniforms.uGlitter={value:new ot(.1,1.05,.14,.78)},Object.assign(b.uniforms,{uBoatAxis:Xe.axis,uBoatHeave:Xe.heave,uBoatRoll:Xe.roll,uBoatPitch:Xe.pitch}),b.uniforms.uCamF={value:new Ee(0,-1)},b.uniforms.uVfov={value:fo.degToRad(t.fov)},b.uniforms.uCamPitch={value:0},x&&Object.assign(b.uniforms,x.uniforms,{uBedTile:Tr.bed}),n&&(b.defines=Object.assign(b.defines||{},{CHEAP_WATER:""}));for(let B of d)b.defines=Object.assign(b.defines||{},{["WDEV_"+B.toUpperCase()]:""});m.updateMatrixWorld(!0),b.uniforms.uSeaWorldInverse={value:m.matrixWorld.clone().invert()},b.polygonOffset=!1,x&&(b.blending=uf,b.blendSrcAlpha=mf,b.blendDstAlpha=df),b.vertexShader=`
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
      radius+=vec2(1.52/${(2*to.half).toFixed(1)})+1.1/max(vec2(1.),uShSize);
      vWaterShadow=vec4(max(vec2(0.),centre-radius),min(vec2(1.),centre+radius));`:"vWaterShadow=vec4(0.,0.,1.,1.);"}
      gl_Position = projectionMatrix * viewMatrix * wp;
    }`,b.fragmentShader=`
    ${jt}
    ${x?`#define WATER_GROUND
`+an+a1:""}
    ${im}
    ${b1}
    uniform sampler2D tDiffuse;
    uniform sampler2D tMirrorDepth;
    uniform mat4 uShMatrix;
    ${Pa}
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
    ${Mu}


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
          const float BOX = ${(2*to.half).toFixed(1)};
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
    }`;{let B=m.onBeforeRender,N=new It,I=new ze,O=[],C=m.userData.mirrored={seen:!0};m.drawMirror=function(...$){if(v.noMirror)return;let V=v.mirrorHoldMode!=="texture";m.holdAll=p&&V,m.holdDirection=v.mirrorHoldMode==="direction",m.holdTexture=p&&!V,p||m.userData.mirror.shape();let H=()=>{B.apply(this,$);let ne=m.camera.projectionMatrix.elements;b.uniforms.uMirrorRad.value.set(ne[0]/2,ne[5]/2),b.uniforms.uMirrorSize.value.set(E.width,E.height)};if(p){(!m.holdAll||m.holdDirection)&&H();return}L.copy(t.matrixWorld),R.copy(t.projectionMatrix),z=performance.now(),g&&g.mirror(),c.value=1;let D=s.lite.value;D&&v.mirrorPlain!==!1&&(s.lite.value=2);let F=u.value;v.mirrorKeep===void 0&&(u.value=y2(x,t.position,F,n));let Z=v.mirrorKeep===void 0?g2(x,t.position):0;S(t,u.value,l.value>=.5,v.lodRangeOff,!0,Z),w&&w.mirror();for(let ne of y)O.push(ne.visible),ne.visible=!1;try{H()}finally{c.value=0,s.lite.value=D,u.value=F;for(let ne=y.length-1;ne>=0;ne--)y[ne].visible=O.pop();w&&w.main(),g&&g.main(),S(t,1,l.value>=.5,v.lodRangeOff)}};let U=o.onAfterShadows;o.onAfterShadows=function($,V,H){U&&U.apply(this,arguments),!(H!==t||!m.visible)&&(I.multiplyMatrices(H.projectionMatrix,H.matrixWorldInverse),N.setFromProjectionMatrix(I),(!m.frustumCulled||N.intersectsObject(m))&&(!h||(C.seen=h(H)))&&m.drawMirror($,V,H))},m.onBeforeRender=function($,V,H){H===t&&M.begin(performance.now())},m.onAfterRender=function($,V,H){H===t&&M.end()}}m.renderOrder=1,o.add(m);let k=new j,p=!1,L=new ze,R=new ze,A=()=>v.mirrorHold!==void 0&&v.mirrorHold!==null?!!v.mirrorHold:(v.mirrorHalf!==void 0?v.mirrorHalf:n)&&!v.mirrorEveryFrame&&!!(f?f():(T++&1)===1),T=0;function W(B,N,I=!1,O=null){let C=O?Math.hypot(B.position.x-O.x,B.position.z-O.z):1/0,U=I?0:fo.smoothstep(C,3.2,6.4);N.value=m.position.y=.02+U*(y1(b.uniforms.uTime.value)-.02)+_.tick(b.uniforms.uTime.value),m.updateMatrixWorld(),b.uniforms.uSeaWorldInverse.value.copy(m.matrixWorld).invert(),B.updateWorldMatrix(!0,!1);let $=L.equals(B.matrixWorld)&&R.equals(B.projectionMatrix),V=M.update($),H=performance.now()-z;v.mirrorHold!=null||v.mirrorEveryFrame||v.mirrorHalf===!1?p=A()&&(v.mirrorHold!=null||$):p=b2($,V,H,n,A()),!(p&&v.mirrorHoldMode!=="texture")&&(B.getWorldDirection(k),m.material.uniforms.uCamPitch.value=Math.min(Math.max(-k.y,0),1),m.material.uniforms.uVfov.value=fo.degToRad(B.fov),k.y=0,k.lengthSq()>1e-6&&(k.normalize(),m.material.uniforms.uCamF.value.set(k.x,k.z)))}return{mesh:m,updateCamera:W,swell:_}}function sy({polygon:e,center:t}){return e.map(([o,n],r)=>{let[s,a]=e[(r+1)%e.length],i=Math.hypot(s-o,a-n);if(!i)return[0,0,1];let d=(a-n)/i,x=(o-s)/i;return[d,x,d*(o-t[0])+x*(n-t[1])]})}var Gi=.008333333333333333,vc=e=>{let t=Math.sin(e*127.1+37.7)*43758.5453;return t-Math.floor(t)};function _2(e,t,o,n){return{d:[0,0],v:[0,0],a:[0,0],w:2*Math.PI*e,damping:t,drag:o,stiffening:n}}function M2(){return{remainder:0,trunk:_2(.29,.38,.45,1.8),branches:Array.from({length:6},(e,t)=>_2(.38*(.53+.3*vc(t)),.6+.12*vc(t+9),.1444*(.95+.35*vc(t+3)),2.2))}}function E2(e,t,o,n){let r=Math.hypot(...t),s=e.drag*r/(1+r*r/36),a=e.w*e.w*(1+e.stiffening*(e.d[0]**2+e.d[1]**2));for(let i=0;i<2;i++)e.a[i]=s*t[i]-a*e.d[i]-2*e.damping*e.w*e.v[i]-.24*(o?.[i]||0),e.v[i]+=e.a[i]*n,e.d[i]+=e.v[i]*n}function k2(e,t,o,n){if(!(!Number.isFinite(t)||t<=0))for(e.remainder+=Math.min(t,.1);e.remainder+1e-10>=Gi;)E2(e.trunk,o,null,Gi),e.branches.forEach((r,s)=>E2(r,n[s],e.trunk.a,Gi)),e.remainder-=Gi}var Ja={centers:[[28.627,9.169,-3.422],[29.807,11.739,-3.172],[30.407,10.414,-3.072],[32.167,10.289,-3.572],[31.942,8.319,-2.247],[33.517,13.904,-2.997]],radii:[[2.328,1.654,2.207],[2.25,1.576,1.722],[1.911,1.843,3.371],[1.484,2.013,2.255],[2.527,1.159,1.746],[2.047,2.124,1.406]],right:[1,0,0],depth:[0,0,1]};function z2({wind:e,collide:t}){let o={base:3,height:17,cx:24,cz:3,tmp:new Ee,bbox:null,dynamics:M2(),uTrunk:{value:new Ee},uBranch:{value:Array.from({length:6},()=>new Ee)},uBase:{value:3},uHeight:{value:17},uFlutter:{value:0},uCentre:{value:new Ee},uWidth:{value:12},init(a){this.bbox?this.bbox.union(a):this.bbox=a.clone(),a=this.bbox,this.base=a.min.y,this.height=a.max.y-a.min.y,this.cx=(a.min.x+a.max.x)/2,this.cz=(a.min.z+a.max.z)/2,this.uBase.value=this.base,this.uHeight.value=this.height,this.uCentre.value.set(this.cx,this.cz),this.uWidth.value=Math.max(a.max.x-a.min.x,a.max.z-a.min.z),t.trunk&&(t.trunk.top=this.base+.55*this.height)},step(a){let i=e();i.at(this.cx,this.base+this.height*.78,this.cz,this.tmp);let d=this.tmp.toArray();this.uFlutter.value=this.tmp.length();let x=Array.from({length:6},(h,c)=>{let u=c*2.39996323;return i.at(this.cx+Math.cos(u)*this.uWidth.value*.3,this.base+this.height*(.42+c*.095),this.cz+Math.sin(u)*this.uWidth.value*.3,this.tmp),this.tmp.toArray()});k2(this.dynamics,a,d,x),this.uTrunk.value.fromArray(this.dynamics.trunk.d),this.uBranch.value.forEach((h,c)=>h.fromArray(this.dynamics.branches[c].d))}},n={centers:{value:Ja.centers.map(a=>new j(a[0],a[1],a[2]))},radii:{value:Ja.radii.map(a=>new j(...a))},right:{value:new j(...Ja.right)},depth:{value:new j(...Ja.depth)}};return{Tree:o,TREE_VOLUME:n,BARK_DECL:`attribute float _girth; attribute vec3 _grain; varying float vGirth;
#define WOOD_REST (_girth > 0. ? _grain : position)
`,BARK_GIRTH:`
 vGirth = _girth > 0. ? _girth : 1.;
`}}function L2({scene:e,oilSun:t,plasterLive:o,visibleSunOn:n,shadow:r,knobs:s}){let a=new Jn,i={base:new j(-.84,-.242,-.485).normalize(),light:null,t:.5};{let u=new Of("#ffedd2",.55);u.castShadow=!0,u.shadow.mapSize.set(4096,4096);let l=u.shadow.camera;l.left=-to.half,l.right=to.half,l.top=to.half,l.bottom=-to.half,l.near=to.near,l.far=to.far,u.shadow.bias=-8e-5,u.shadow.normalBias=.055;let v=new kr;v.position.set(8,2,0),a.add(v),u.target=v,a.add(u),a.add(new Wf("#f4f2e8","#aeb492",.45)),i.light=u,d(.5)}function d(u){i.t=u;let l=(u-.5)*Math.PI*.85,v=i.base.clone().applyAxisAngle(new j(0,1,0),l);t.value.copy(v).negate(),i.light.position.copy(v.multiplyScalar(-420)).add(i.light.target.position)}function x(u){o.value=u?1:0,n.value=u?1:0,u?e.add(a):e.remove(a)}function h(){if(!i.light)return;let u=s.shadow||4096;if(u!==i.light.shadow.mapSize.x){i.light.shadow.mapSize.set(u,u),i.light.shadow.map&&(i.light.shadow.map.dispose(),i.light.shadow.map=null);let l=4096/u;i.light.shadow.bias=-8e-5*l,i.light.shadow.normalBias=.055*l}}function c(){i.light&&(i.light.shadow.map&&(r.map.value=i.light.shadow.map.texture,r.matrix.value.copy(i.light.shadow.matrix),r.size.value.copy(i.light.shadow.mapSize)),r.on.value=a.parent===e&&i.light.shadow.map?r.strength??1:0)}return{SUN:i,sunRig:a,placeSun:d,setLiveLight:x,updateShadowMapSize:h,updateShadowUniforms:c}}var ly=18/36;function Ui(e){return 2*Math.atan(ly/Math.min(Math.max(e,1),2.4))*180/Math.PI}console.assert(Math.abs(Ui(2.4)-23.5366)<.001,"heroFov(2.4) must be the hero lens, 36 mm on 36 mm at 2.4:1");var T2=-.135;function cy(e){let t=Math.min(Math.max((e-2.4)/1.1555555555555554,0),1),o=Math.min(Math.max((e-1)/.6,0),1);return(T2+t*(-.2068-T2))*o}var fy=.122;function R2({canvas:e}){let t=new ws(Ui(innerWidth/innerHeight),innerWidth/innerHeight,1.5,6e3),o={shift:fy,hold:1};function n(){t.setViewOffset(innerWidth,innerHeight,cy(innerWidth/innerHeight)*innerWidth*o.hold,-o.shift*innerHeight*o.hold,innerWidth,innerHeight)}n();let r=new j(3,4.45,120),s=new j(8,4.45,0);t.position.copy(r);let a=null,i=null,d={target:s.clone(),update(){a?.update()},getDistance:()=>t.position.distanceTo(d.target)};e.style.touchAction="none";let x=()=>i||=import("./OrbitControls-LCSJER3Z.js").then(({OrbitControls:f})=>{let g=new f(t,e);g.target=d.target,g.enableDamping=!0,g.dampingFactor=.06,g.minDistance=6,g.maxDistance=320,g.maxPolarAngle=Math.PI*.495,g.enabled=!h.on,a=g}),h=null,c=()=>{};function u(f){h=f.FLY,c=()=>f.syncFromCamera()}function l(f,g,m,b,_,E){return t.position.set(f,g,m),t.lookAt(b,_,E),c(),{eye:t.position.toArray(),yaw:h.yaw,pitch:h.pitch}}function v(f){if(h.on=f==="fly",h.on)d.update(),c(),a&&(a.enabled=!1);else{let m=new j;t.getWorldDirection(m),d.target.copy(t.position).addScaledVector(m,60),t.rotation.z=0,t.fov=h.fov0,n(),a?(a.enabled=!0,a.update()):x().catch(b=>{i=null,console.error("the orbit camera did not load",b)})}let g=document.getElementById("c-cam");g&&g.value!==f&&(g.value=f)}function S(){a&&(a.enabled=!1),t.position.copy(r),d.target.copy(s),t.up.set(0,1,0),t.lookAt(s),t.rotation.z=0,t.aspect=innerWidth/innerHeight,t.fov=h.fov0=Ui(t.aspect),n(),t.updateProjectionMatrix(),h.on=!0,c();let f=document.getElementById("c-cam");f&&(f.value="fly")}let y=1.33;function w(){S(),t.position.lerpVectors(s,r,y),d.target.copy(s)}return{camera:t,controls:d,heroFov:Ui,HORIZON:o,applyHorizon:n,HERO_POS:r,HERO_TARGET:s,DEFAULT_PULLBACK:y,LOOKAT:l,setCamMode:v,restoreHero:S,restoreDefault:w,bindFly:u}}var Vi=.125,uy=.1,xc=[.1,.26],pr=14;function my(e,t){let o=e.attributes.position,n=new j,r=new Uint8Array(o.count);for(let s=0;s<o.count;s++)n.fromBufferAttribute(o,s).applyMatrix4(t),r[s]=Jf.some(([a,i,d,x,h])=>Math.hypot(n.x-a-d*(n.y-h),n.z-i-x*(n.y-h))<.125)?1:0;return s=>{let a=s.array,i=[];for(let d=0;d<a.length;d+=3)r[a[d]]&&r[a[d+1]]&&r[a[d+2]]&&i.push(a[d],a[d+1],a[d+2]);return new we(new a.constructor(i),1)}}function A2(e){let t,o=new Promise(r=>{t=r}),n={mesh:null,pending:null,worker:null,sim:null,inFlight:!1,clock:0,shown:0,asked:0,newest:0,fresh:!0,pace:1,late:Vi,states:new Array(pr).fill(null),beats:new Float64Array(pr),back:[],eye:null,who:[0,0,0,0,0],start(){if(n.begun)return;if(n.begun=!0,!e.url||typeof Worker>"u")return void n.onPage();let r;try{r=new Worker(e.url,{type:"module"})}catch(s){return console.warn("no cloth worker, solving on the page",s),void n.onPage()}r.onmessage=({data:s})=>{s.type==="ready"?t(s):n.known(s.beat,new Float32Array(s.data))},r.onerror=s=>{console.warn("the cloth worker failed, solving on the page",s.message||s),n.worker=null,n.inFlight=!1,n.onPage()},r.postMessage({type:"init",dir:e.dir,top:e.top}),n.worker=r},async onPage(){let{createBeats:r}=await Pe(()=>import("./cloth-sim-6VVV37NH.js"),"the washing");n.clock=n.shown=n.asked=n.newest=0,n.states.fill(null),n.sim=r(e,(s,a)=>n.known(s,a)),t(n.sim.sim.shape())},async prepare(r){n.start();let s=await o;return r.updateWorldMatrix(!0,!1),n.hang(r,s)},hang(r,{near:s,far:a,farther:i,lies:d,sewn:x,folds:h,across:c,down:u,first:l}){let v=new qe,S=l.length/Zf,y=new Float32Array(S*3),w=new Float32Array(S*3);v.setAttribute("position",new we(y,3)),v.setAttribute("normal",new we(w,3)),v.setAttribute("aCloth",new we(d,4)),v.setAttribute("aSewn",new we(x,4)),v.setAttribute("aFold",new we(h,3,!0)),v.setAttribute("aAcross",new we(c,3,!0)),v.setAttribute("aDown",new we(u,3,!0)),v.setIndex(new we(s,1)),v.boundingSphere=new _o(new j(pt.mid[0],tr(0)-.5,pt.mid[1]),3.7);let f=n.mesh=new Re(v,r.material);return f.name="The washing",f.userData={keepPainted:!0,shadowDynamic:!0,dynamic:!0,lod:{near:v.index,far:new we(a,1),sun:new we(i,1),on:"near"}},n.levels=[{error:.0045,from:20,index:f.userData.lod.far}],n.count=S,n.first=l,n.show(l),n.posts=my(r.geometry,r.matrixWorld),r.geometry.index&&r.geometry.setIndex(n.posts(r.geometry.index)),f},show(r){let s=n.mesh.geometry.attributes.position,a=n.mesh.geometry.attributes.normal,i=s.array,d=a.array;for(let x=0,h=0;h<i.length;x+=6,h+=3)i[h]=r[x],i[h+1]=r[x+1],i[h+2]=r[x+2],d[h]=r[x+3],d[h+1]=r[x+4],d[h+2]=r[x+5];s.needsUpdate=a.needsUpdate=!0},known(r,s){let a=Math.floor(n.shown/er)-1;for(let i=0;i<pr;i++)n.states[i]&&(n.beats[i]<a||i===r%pr)&&(n.back.push(n.states[i].buffer),n.states[i]=null);n.states[r%pr]=s,n.beats[r%pr]=r,n.newest=r,r>=n.asked&&(n.inFlight=!1)},at(r){return r>0?n.states[r%pr]:n.first},passer(r){let s=n.who,a=n.eye;if(!a||!(r>0))return;let i=a.x-pt.mid[0],d=a.z-pt.mid[1],x=Math.max(0,Math.abs(i*pt.along[0]+d*pt.along[1])-2.6),h=Math.hypot(x,i*pt.across[0]+d*pt.across[1]),c=a.y>tr(0)+1.2?0:Math.min(1,Math.max(0,(2.4-h)/.9)),u=Math.min(1,r*6),l=s[4]>.01?(a.x-s[0])/r:0,v=s[4]>.01?(a.z-s[1])/r:0,S=Math.max(1,Math.hypot(l,v)/2.2);s[2]+=(l/S-s[2])*u,s[3]+=(v/S-s[3])*u,s[0]=a.x,s[1]=a.z,s[4]+=(c-s[4])*u,s[4]<.002&&(s[4]=0)},step(r){if(!n.mesh||!(n.worker||n.sim))return;r=Math.min(r,uy),n.passer(r);let s=!!n.seen&&!n.seen();if(s&&n.clock>8){n.fresh=!0;return}let a=(xc[1]-(n.clock-n.newest*er))/(xc[1]-xc[0]);n.pace+=((a>1?1:a<0?0:a)-n.pace)*Math.min(1,r*4),n.pace>.995&&(n.pace=1),r*=n.pace,n.clock+=r;let i=Math.floor(n.clock/er+1e-6);if(!n.inFlight&&i>n.asked){let[p,L]=e.state(),R=n.who,A=n.back;n.back=[],n.asked=Math.min(i,n.asked+3),n.inFlight=!0;let T={type:"beat",to:n.asked,now:n.clock,U:p,adv:L,who:[R[0]+R[2]*n.late,R[1]+R[3]*n.late,R[2],R[3],R[4]],back:A,fresh:n.fresh};n.fresh=!1,n.worker?n.worker.postMessage(T,A):n.sim.ask(T)}let d=(n.newest-1)*er,x=n.clock-d;x>n.late?n.late=Math.min(x+.012,.34):n.late+=(Vi-n.late)*r*.04,n.late-Vi<5e-4&&(n.late=Vi);let h=n.clock-n.late-n.shown-r;if(n.shown=Math.max(n.shown,Math.min(d,Math.abs(h)<1e-4?n.clock-n.late:n.shown+r*(1+Math.max(-.35,Math.min(.2,h*2))))),s||!(n.shown>0))return;let c=Math.min(Math.floor(n.shown/er+1e-9),n.newest-2),u=n.shown/er-c,l=n.at(c-1),v=n.at(c),S=n.at(c+1),y=n.at(c+2);if(!l||!v||!S||!y)return;let w=u*u,f=w*u,g=-.5*f+w-.5*u,m=1.5*f-2.5*w+1,b=-1.5*f+2*w+.5*u,_=.5*f-.5*w,E=n.mesh.geometry.attributes.position,M=n.mesh.geometry.attributes.normal,z=E.array,k=M.array;for(let p=0,L=0;L<z.length;p+=6,L+=3)z[L]=l[p]*g+v[p]*m+S[p]*b+y[p]*_,z[L+1]=l[p+1]*g+v[p+1]*m+S[p+1]*b+y[p+1]*_,z[L+2]=l[p+2]*g+v[p+2]*m+S[p+2]*b+y[p+2]*_,k[L]=v[p+3]+(S[p+3]-v[p+3])*u,k[L+1]=v[p+4]+(S[p+4]-v[p+4])*u,k[L+2]=v[p+5]+(S[p+5]-v[p+5])*u;E.needsUpdate=M.needsUpdate=!0}};return n}function D2({islandTop:e,clothWorkerUrl:t,syncCloth:o,field:n=[160,80]}){let r={t:{value:0},on:!0,spd:{value:1.8},gust:{value:new j(.9207,.3903,0)}},s=e;function a(g,m){let b=Math.sin(g*127.1+m*311.7)*43758.5453;return b-Math.floor(b)}let i=new Float64Array(256*6).fill(NaN);function d(g,m,b){i[g]=m,i[g+1]=b,i[g+2]=a(m,b),i[g+3]=a(m+1,b),i[g+4]=a(m,b+1),i[g+5]=a(m+1,b+1)}function x(g,m){let b=((m&15)*16+(g&15))*6;return(i[b]!==g||i[b+1]!==m)&&d(b,g,m),b+2}function h(g,m){let b=Math.floor(g),_=Math.floor(m),E=g-b,M=m-_;E=E*E*(3-2*E),M=M*M*(3-2*M);let z=x(b,_),k=i[z],p=i[z+1],L=i[z+2],R=i[z+3];return(k*(1-E)+p*E)*(1-M)+(L*(1-E)+R*E)*M}let c=new Float64Array(8),u=(g,m)=>{c[g]=i[m],c[g+1]=i[m+1],c[g+2]=i[m+2],c[g+3]=i[m+3]},l=ga.toHalfFloat;function v(){let g=0,m=0;for(;g===0;)g=Math.random();for(;m===0;)m=Math.random();return Math.sqrt(-2*Math.log(g))*Math.cos(2*Math.PI*m)}let S={x:NaN,y:NaN,z:NaN},y={dir:new Ee(.92,.39).normalize(),mean:1.8,U:1.8,adv:0,step(g){let b=.42*Math.sqrt(Math.max(this.mean,.3)/3);this.U+=.18*(this.mean-this.U)*g+b*Math.sqrt(g)*v(),this.U=Math.max(0,Math.min(this.U,this.mean*1.6+.5)),this.adv+=this.U*.85*g,r.spd.value=this.U,r.gust.value.set(this.dir.x,this.dir.y,this.adv*1.7)},at(g,m,b,_){return S.x=g,S.y=m,S.z=b,this.atPoint(S,_)},atPoint({x:g,y:m,z:b},_){let E=this.dir,M=g*E.x+b*E.y-this.adv,z=-g*E.y+b*E.x,k=h(M*.04,z*.1),p=h(M*.17+7.3,z*.24-3.1),L=.45+1*k+.35*(p-.5),R=.55+.45*Math.min(Math.max((m-s+.4)/5,0),1),A=this.U*L*R,T=(p-.5)*.45,W=Math.cos(T),B=Math.sin(T);return _.x=A*(E.x*W-E.y*B),_.y=A*(E.x*B+E.y*W),_}},w={W:n[0],H:n[1],box:null,tex:null,d:null,v:null,w0:null,uMin:{value:new Ee},uSize:{value:new Ee(1,1)},uTex:{value:null},uLean:{value:10},uFlut:{value:.03},init(g){this.box=g;let m=this.W*this.H;this.d=new Float32Array(m*2),this.v=new Float32Array(m*2),this.w0=new Float32Array(m);for(let b=0;b<this.H;b++)for(let _=0;_<this.W;_++)this.w0[b*this.W+_]=2*Math.PI*(1.15+.09*(h(_*.11,b*.13)-.5));this.data=new Uint16Array(m*4),this.tex=new ko(this.data,this.W,this.H,tn,Uo),this.tex.minFilter=this.tex.magFilter=Qt,this.tex.wrapS=this.tex.wrapT=vs,this.tex.needsUpdate=!0,this.uTex.value=this.tex,this.uMin.value.set(g.min.x,g.min.z),this.uSize.value.set(g.max.x-g.min.x,g.max.z-g.min.z)},step(g){if(!this.box)return;let{W:m,H:b,d:_,v:E,w0:M,data:z}=this,k=this.uSize.value.x/m,p=this.uSize.value.y/b,L=this.uMin.value.x,R=this.uMin.value.y,A=.38,T=.7,W=.16,B=3,N=y.dir.x,I=y.dir.y,O=y.adv,C=y.U,U=.55+.45*Math.min(Math.max((s+.4-s+.4)/5,0),1),$=.35,V=(1-$)*1.05*y.mean*y.mean*U*U,H=T*V*N,D=T*V*I,F=T*$,Z=NaN,ne=NaN,ae=NaN,oe=NaN;for(let X=0;X<b;X++){let ee=R+(X+.5)*p,fe=ee*I,Q=ee*N;for(let te=0;te<m;te++){let J=X*m+te,Y=J*2,ie=L+(te+.5)*k,de=ie*N+fe-O,ve=-ie*I+Q,ue=de*.04,K=ve*.1,re=Math.floor(ue),ce=Math.floor(K);ue-=re,K-=ce,ue=ue*ue*(3-2*ue),K=K*K*(3-2*K),(re!==Z||ce!==ne)&&(Z=re,ne=ce,u(0,x(re,ce)));let Me=(c[0]*(1-ue)+c[1]*ue)*(1-K)+(c[2]*(1-ue)+c[3]*ue)*K;ue=de*.17+7.3,K=ve*.24-3.1,re=Math.floor(ue),ce=Math.floor(K),ue-=re,K-=ce,ue=ue*ue*(3-2*ue),K=K*K*(3-2*K),(re!==ae||ce!==oe)&&(ae=re,oe=ce,u(4,x(re,ce)));let be=(c[4]*(1-ue)+c[5]*ue)*(1-K)+(c[6]*(1-ue)+c[7]*ue)*K,We=C*(.45+1*Me+.35*(be-.5))*U,Le=(be-.5)*.45,Ae=Math.cos(Le),ye=Math.sin(Le),Te=We*(N*Ae-I*ye),Ze=We*(N*ye+I*Ae),Ve=Math.sqrt(Te*Te+Ze*Ze),Qe=M[J],Zt=te>0?Y-2:Y,wt=te<m-1?Y+2:Y,zt=X>0?Y-2*m:Y,ro=X<b-1?Y+2*m:Y,Ln=_[Zt]+_[wt]+_[zt]+_[ro]-4*_[Y],wo=_[Zt+1]+_[wt+1]+_[zt+1]+_[ro+1]-4*_[Y+1],Er=H+F*Ve*Te-Qe*Qe*_[Y]-2*A*Qe*E[Y]+B*Ln,Yn=D+F*Ve*Ze-Qe*Qe*_[Y+1]-2*A*Qe*E[Y+1]+B*wo;E[Y]+=Er*g,E[Y+1]+=Yn*g,_[Y]+=E[Y]*g,_[Y+1]+=E[Y+1]*g;let Co=Math.sqrt(_[Y]*_[Y]+_[Y+1]*_[Y+1]);Co>W&&(_[Y]*=W/Co,_[Y+1]*=W/Co),z[J*4]=l(_[Y]),z[J*4+1]=l(_[Y+1]),z[J*4+2]=l(Ve)}}this.tex.needsUpdate=!0}},f=A2({url:o?null:t,dir:y.dir.toArray(),top:s,state:()=>[y.U,y.adv]});return{WIND:r,Wind:y,Grass:w,Cloth:f}}function B2({onReport:e,onEnd:t}){let o=document.getElementById("loading"),n=o&&o.querySelector(".fill"),r=o&&o.querySelector(".pct"),s=-1,a=0,i=0,d=0,x="loading",h=l=>{if(!Number.isFinite(l))return;a=Math.max(a,Math.min(1,l));let v=a===1?100:Math.min(99,Math.round(a*100));v!==s&&(s=v,o?.report?.(v),n&&(n.style.transform="scaleX("+v/100+")"),r&&(r.textContent=v+"%"),o&&o.setAttribute("aria-valuenow",String(v)))},c=l=>{Number.isFinite(l)&&(i=Math.max(i,l),h(i))},u=l=>{clearInterval(d),d=setInterval(()=>{if(a>=l-5e-4){clearInterval(d);return}h(Math.max(i,a+(l-a)*.08))},120)};return h(.02),e(l=>{if(l.type==="progress"&&l.total)c(.02+.43*Math.min(1,l.loaded/l.total));else if(l.type==="stage"){let v={decoding:[.45,.6],building:[.6,.76],expanding:[.78,.803],warming:[.76,.99]}[l.stage];v&&typeof l.frac=="number"?(clearInterval(d),c(v[0]+(v[1]-v[0])*Math.min(1,l.frac))):v&&(c(v[0]),u(l.stage==="warming"?.855:v[1]))}else l.type==="ready"&&(clearInterval(d),c(1))}),addEventListener("message",l=>{l.origin!==location.origin||l.source!==window.parent||!l.data||x==="done"||l.data.isola==="progress"&&typeof l.data.f=="number"&&c(Math.min(.99,l.data.f))}),{ready(){x!=="done"&&(x="done",clearInterval(d),t())},get state(){return x}}}var H2=e=>(e=Math.min(1,Math.max(0,e)),e*e*(3-2*e)),gc=e=>Math.atan2(Math.sin(e),Math.cos(e)),dy=1.9;function N2({camera:e,canvas:t,FLY:o,moving:n,groundY:r,trunk:s,onChange:a,enabled:i,lens:d=()=>{}}){let x={up:1.2,ahead:.1,lean:.46,dip:.2,nod:.09,wide:{fov:48,pitch:.052},tall:{fov:64,pitch:.067},open:40.2,near:.12,down:-1.15,high:.75},h=(Q=innerWidth/innerHeight)=>{let te=H2((Q-.5)/1.1),J=x.tall,Y=x.wide,ie=J.fov+(Y.fov-J.fov)*te,de=2*Math.atan(Math.tan(x.open*Math.PI/180)/Q)*180/Math.PI;return{fov:Math.min(ie,Math.max(32,de)),pitch:J.pitch+(Y.pitch-J.pitch)*te}},c=0,u=null,l=()=>u?u.lens(innerWidth/innerHeight):h(),v=Q=>{Q===c&&!Q||(c=Q,d(Q,l().fov,x.near))},S=null,y=[],w="free",f=null,g=new Cf,m=new Ee;function b(Q){Q.updateWorldMatrix(!0,!1);let te=Q.geometry;te.boundingBox||te.computeBoundingBox();let J=te.boundingBox.clone(),Y=te.attributes.position,ie=-1/0,de=new j,ve=(J.max.x-J.min.x)*.2,ue=(J.min.z+J.max.z)/2;if(Y&&Y.array)for(let Me=0;Me<Y.count;Me++)de.fromBufferAttribute(Y,Me),Math.abs(de.x)<ve&&de.z>ue&&de.y>ie&&(ie=de.y);Number.isFinite(ie)||(ie=J.min.y+(J.max.y-J.min.y)*.4);let K=Q.matrixWorld.clone(),re=new j(0,ie,ue+(J.max.z-ue)*.15).applyMatrix4(K),ce=new j().setFromMatrixColumn(K,2);ce.y=0,ce.normalize(),S={mat:K,inv:K.clone().invert(),bb:J,seat:re,fwd:ce}}function _(Q,te=0){Q.updateWorldMatrix(!0,!1);let J=Q.geometry;J.boundingBox||J.computeBoundingBox();let Y=J.boundingBox.clone();te&&Y.expandByScalar(-te),y.push({inv:Q.matrixWorld.clone().invert(),bb:Y})}let E=new j,M=new j,z=new et,k=new bf,p=new j;function L(Q,te,J,Y,ie){if(E.copy(J.origin).applyMatrix4(Q),M.copy(J.direction).transformDirection(Q),z.copy(te),Y){let de=new j().setFromMatrixColumn(ie,0).length(),ve=new j().setFromMatrixColumn(ie,1).length(),ue=new j().setFromMatrixColumn(ie,2).length();z.min.x-=Y/de,z.max.x+=Y/de,z.min.y-=Y/ve,z.max.y+=Y/ve,z.min.z-=Y/ue,z.max.z+=Y/ue}return k.set(E,M),k.intersectBox(z,p)?p.applyMatrix4(Q.clone().invert()).distanceTo(J.origin):1/0}function R(Q,te,J){if(!S||!i())return!1;let Y=t.getBoundingClientRect();m.set((Q-Y.left)/Y.width*2-1,-((te-Y.top)/Y.height)*2+1),e.updateMatrixWorld(),g.setFromCamera(m,e);let ie=g.ray,de=S.seat.distanceTo(ie.origin),ve=Y.height/2/Math.tan(e.fov*Math.PI/360),ue=Math.max(.05,(J?14:4)*de/ve),K=L(S.inv,S.bb,ie,ue,S.mat);if(!Number.isFinite(K))return!1;for(let re of y)if(L(re.inv,re.bb,ie,0,null)<K-.3)return!1;if(s()){let re=s(),ce=ie.origin.x-re.x,Me=ie.origin.z-re.z,be=ie.direction.x,We=ie.direction.z,Le=be*be+We*We,Ae=2*(ce*be+Me*We),ye=ce*ce+Me*Me-.6*.6,Te=Ae*Ae-4*Le*ye;if(Le>1e-9&&Te>0){let Ze=(-Ae-Math.sqrt(Te))/(2*Le);if(Ze>0&&Ze<K-.3&&ie.origin.y+ie.direction.y*Ze<re.top)return!1}}return!0}let A=(Q,te,J,Y=new j)=>Y.set(S.seat.x+S.fwd.x*J-S.fwd.z*Q,S.seat.y+te,S.seat.z+S.fwd.z*J+S.fwd.x*Q),T=()=>Math.atan2(-S.fwd.x,-S.fwd.z);function W(Q,te,J=new j){A(0,x.up+Math.sin(te)*x.nod,x.ahead,J);let Y=x.lean+x.dip*H2((-te-.15)/.75);return J.x+=Math.sin(Q)*Y,J.z+=Math.cos(Q)*Y,J}let B=()=>{let Q=T(),{pitch:te}=h();return{pos:W(Q,te),yaw:Q,pitch:te}};function N(){let Q=new j;S.mat.decompose(new j,new Wt,Q);let te=S.seat.clone().applyMatrix4(S.inv),J=A(0,0,(S.bb.max.z-te.z)*Q.z+dy+.35),Y=s();if(Y){let ie=J.x-Y.x,de=J.z-Y.z,ve=Math.hypot(ie,de);if(ve<Y.r+.2){let ue=(Y.r+.2)/Math.max(ve,.001);J.x=Y.x+ie*ue,J.z=Y.z+de*ue}}return J.y=Math.max(1.2,r(J.x,J.z)+1.8),{pos:J,yaw:o.yaw,pitch:Math.max(-.1,Math.min(.2,o.pitch))}}let I=Q=>(Q=Math.pow(Q,.85),Q*Q*Q*(Q*(6*Q-15)+10));function O(Q){let te=0;for(let ue=1;ue<Q.length;ue++)te+=Math.hypot(Q[ue].x-Q[ue-1].x,Q[ue].z-Q[ue-1].z);let J=Math.min(600,Math.max(8,Math.ceil(te/.08))),Y=te/J,ie=[Q[0]],de=1,ve=0;for(let ue=1;ue<J;ue++){let K=Q[de-1],re=Q[de],ce=Math.hypot(re.x-K.x,re.z-K.z);for(;ue*Y-ve>ce&&de<Q.length-1;)ve+=ce,de++,K=re,re=Q[de],ce=Math.hypot(re.x-K.x,re.z-K.z);let Me=(ue*Y-ve)/(ce||1);ie.push({x:K.x+(re.x-K.x)*Me,z:K.z+(re.z-K.z)*Me})}if(ie.push(Q.at(-1)),Q.length>2)for(let ue=Math.ceil(2*(.4/Y)**2)+6;ue--;){let K=ie[0];for(let re=1;re<J;re++){let ce=ie[re];ie[re]={x:ce.x*.5+(K.x+ie[re+1].x)*.25,z:ce.z*.5+(K.z+ie[re+1].z)*.25},K=ce}}return{p:ie,L:te}}let C=.8,U=new j;function $(Q,te,J,Y,ie=gc(te.yaw-o.yaw)){let de=(Y==="seated"?o.vel:U).clone().setY(0).clampLength(0,3);U.set(0,0,0),f={lens:c,T:J,from:{y:e.position.y,yaw:o.yaw,pitch:o.pitch},turn:ie,end:te,way:J?O([{x:e.position.x,z:e.position.z},...Q,{x:te.pos.x,z:te.pos.z}]):null,coast:de,t:0,next:Y}}function V(Q){let te=Q.x-S.seat.x,J=Q.z-S.seat.z,Y=S.fwd,ie=-te*Y.z+J*Y.x,de=te*Y.x+J*Y.z,ve=s(),ue=ie<0?-1:1,K=[];if(de<.9&&!(Math.abs(ie)<1.2&&de>.2)){if(ve){let re=A(ue*2.1,0,-.3),ce=re.x-Q.x,Me=re.z-Q.z,be=Math.min(1,Math.max(0,((ve.x-Q.x)*ce+(ve.z-Q.z)*Me)/(ce*ce+Me*Me||1)));Math.hypot(Q.x+ce*be-ve.x,Q.z+Me*be-ve.z)<1.1&&(ue=-ue)}(Math.abs(ie)<1.6||de<-.6)&&K.push(A(ue*2.15,0,-.3)),K.push(A(ue*1.35,0,.95))}else de>1.1&&K.push(A(Math.max(-.5,Math.min(.5,ie)),0,.9));return{list:K,way:ue}}function H(){let{list:Q,way:te}=V(e.position),J=B(),Y=gc(J.yaw-o.yaw);Math.abs(Y)>2.6&&Y*te>0&&(Y-=te*2*Math.PI);let ie=0,de=e.position;for(let ve of[...Q,J.pos])ie+=Math.hypot(ve.x-de.x,ve.z-de.z),de=ve;$(Q,J,Math.min(7.2,Math.max(2.9,1.6+.85*Math.pow(ie,.62),2.2+.75*Math.abs(Y))),"seated",Y)}function D(Q,te=null){if(!(!(S||te)||w==="in"||w==="seated")){if(u=te,w="in",a(!0),u){let J=u.pose(innerWidth/innerHeight),Y=gc(J.yaw-o.yaw);$([],J,Q?0:u.lasts(e.position.distanceTo(J.pos),Math.abs(Y)),"seated",Y),Q&&Z(0);return}Q?($([],B(),0,"seated"),Z(0)):H()}}function F(){if(w!=="seated"&&w!=="in")return;if(u){$([],u.out(o),u.up,"free"),w="out",a(!1);return}let Q=w==="seated"||e.position.distanceTo(S.seat)<1.6,te=N(),J=Q?[]:V(e.position).list;$(J,te,Q?1.7:2.2,"free"),w="out",a(!1)}function Z(Q){if(w!=="free"){if((w==="seated"||w==="in")&&n()&&F(),o.vel.set(0,0,0),f){let te=f;te.t=Math.min(te.T,te.t+Q);let J=te.T>0?te.t/te.T:1,Y=I(J),{from:ie,end:de}=te;if(J<1){let{p:ve}=te.way,ue=te.t<C?te.t*(1-te.t/C)**3:0,K=Y*(ve.length-1),re=Math.min(ve.length-2,Math.floor(K)),ce=K-re;U.copy(e.position),e.position.set(ve[re].x+(ve[re+1].x-ve[re].x)*ce+te.coast.x*ue,ie.y+(de.pos.y-ie.y)*Y,ve[re].z+(ve[re+1].z-ve[re].z)*ce+te.coast.z*ue),Q>0&&U.subVectors(e.position,U).divideScalar(Q),o.yaw=ie.yaw+te.turn*Y,o.pitch=ie.pitch+(de.pitch-ie.pitch)*Y}else e.position.copy(de.pos),o.yaw=ie.yaw+te.turn,o.pitch=de.pitch,U.set(0,0,0);o.lookX=o.lookY=0,v(te.lens+((te.next==="seated"?1:0)-te.lens)*Y),e.rotation.set(o.pitch,o.yaw,0,"YXZ"),te.t>=te.T&&(w=te.next,f=null,u&&(w==="free"?u=null:u.settle()));return}w==="seated"&&(v(1),u?u.keep(o,Q,e.position):(o.pitch=Math.max(x.down,Math.min(x.high,o.pitch)),W(o.yaw,o.pitch,e.position)),e.rotation.set(o.pitch,o.yaw,0,"YXZ"))}}let ne=null,ae=null,oe=0,X=0,ee=!1;t.addEventListener("pointerdown",Q=>{Q.isPrimary&&Q.button===0&&(ae={id:Q.pointerId,x:Q.clientX,y:Q.clientY,t:performance.now()})}),addEventListener("pointerup",Q=>{let te=ae;if(ae=null,!te||Q.pointerId!==te.id)return;let J=Q.pointerType!=="mouse",Y=J?12:6;Math.hypot(Q.clientX-te.x,Q.clientY-te.y)>Y||performance.now()-te.t>600||(w==="free"&&R(Q.clientX,Q.clientY,J)?D(!1):w==="free"&&ne&&(m.set(Q.clientX/innerWidth*2-1,1-Q.clientY/innerHeight*2),e.updateMatrixWorld(),g.setFromCamera(m,e),ne.hit(g.ray)&&D(!1,ne)))}),t.addEventListener("pointermove",Q=>{if(Q.pointerType!=="mouse"||Q.buttons){ee&&fe(!1);return}let te=Q.clientX,J=Q.clientY,Y=()=>{oe=performance.now(),fe(w==="free"&&R(te,J,!1))};clearTimeout(X),performance.now()-oe>60?Y():X=setTimeout(Y,60)}),t.addEventListener("pointerleave",()=>fe(!1));function fe(Q){Q!==ee&&(ee=Q,document.body.classList.toggle("over-bench",Q))}return{addBench:b,addOccluder:_,get offer(){return ne},set offer(Q){ne=Q},tick:Z,sit:D,stand:F,pose:B,headAt:W,holds:()=>w!=="free",release(){w!=="free"&&(w="free",f=null,v(0),a(!1),u=null)},refit(){c&&d(c,l().fov,x.near)},lens:h,get state(){return w},get place(){return u},ready:()=>!!S&&i(),far:Q=>S?Math.hypot(Q.x-S.seat.x,Q.z-S.seat.z):1/0,get info(){return S&&{seat:S.seat.toArray(),fwd:S.fwd.toArray(),ground:r(S.seat.x,S.seat.z)}},LOOK:x}}function W2(e,t){let o=e.matrixWorld.clone().invert(),n=new ze,r=Us(o),s=new It,a=new et,i=new j,d=new j,x=[],h=new WeakMap;function c(y){if(!y.isPerspectiveCamera||y.isArrayCamera||!e.visible)return 0;y.updateWorldMatrix(!0,!1),n.multiplyMatrices(o,y.matrixWorld),i.setFromMatrixPosition(n);let w=i.z>t.z[1]?1:i.z<t.z[0]?-1:0;if(!w||i.y<.2||i.y>3.2)return 0;let f=t.z[w>0?1:0];if(Math.abs(i.z-f)>5)return 0;n.multiply(y.projectionMatrixInverse);for(let g=0;g<4;g++)if(d.set(g&1?1:-1,g&2?1:-1,-1).applyMatrix4(n),(d.z-f)*w<.1||(d.sub(i),d.z*w>=0)||(d.multiplyScalar((f-.4*w-i.z)/d.z).add(i),!(d.x>t.x[0]+.6&&d.x<t.x[1]-.6&&d.y>-.35&&d.y<3.3)))return 0;return w}function u(y){y?.visible&&(y.visible=!1,x.push(y))}function l(y,w){if(!y.visible||y.castShadow||!y.geometry.boundingBox)return;let f=h.get(y);f||(y.updateWorldMatrix(!0,!1),f=y.geometry.boundingBox.clone().applyMatrix4(n.multiplyMatrices(o,y.matrixWorld)),h.set(y,f)),(w>0?f.max.z<t.z[1]-1.5:f.min.z>t.z[0]+1.5)&&u(y)}function v(y,w,f,g){let m=c(y);if(m){if(u(w),g){n.multiplyMatrices(y.projectionMatrix,y.matrixWorldInverse).multiply(e.matrixWorld),s.setFromProjectionMatrix(n);let b=t.z[m>0?1:0],_=(E,M)=>{!E.visible||!E.geometry.boundingBox||(a.copy(r.local(E,M)),m>0?a.min.z=Math.max(a.min.z,b-.45):a.max.z=Math.min(a.max.z,b+.45),(a.isEmpty()||!s.intersectsBox(a))&&r.omit(E))};for(let{mesh:E,drift:M}of g)_(E,M);for(let E of f)_(E.mesh,1.05);return}for(let b of f)l(b.mesh,m)}}function S(){for(r.end();x.length;)x.pop().visible=!0}return{covered:c,begin:v,end:S}}var O2=[.003,.006],yc=6e3;function P2({camera:e,size:t=512,share:o=.05,knobs:n={}}){let r=[],s=[],a=new j,i=new j;function d(c,u=0){c.geometry.boundingSphere||c.geometry.computeBoundingSphere(),r.some(l=>l.o===c)||r.push({o:c,least:u})}function x(){if(n.lakeLevels===!1)return;let c=.5*t*Math.abs(e.projectionMatrix.elements[5])/o;for(let{o:u,least:l}of r){let v=u.geometry,S=v.index,y=v.boundingSphere;u.getWorldScale(i);let w=a.copy(y.center).applyMatrix4(u.matrixWorld).distanceTo(e.position)-y.radius*Math.max(i.x,i.y,i.z),f=S;for(let{error:g,index:m}of u.userData.lod?.fine||[])m.count<f.count&&(g<=l||w>g*c)&&(f=m);f!==S&&(s.push(u,S),v.setIndex(f))}}function h(){for(;s.length;){let c=s.pop();s.pop().geometry.setIndex(c)}}return{add:d,mirror:x,main:h,list:r}}var wc=5e4,C2=e=>e.isInterleavedBufferAttribute?e.data:e,bc=e=>{let t=e.getWorldScale(new j);return Math.max(t.x,t.y,t.z)||1};function F2(e,t){let o=new Set;for(let r of t){for(let s of Object.values(r.geometry.attributes))o.add(C2(s));r.geometry.index&&o.add(r.geometry.index)}let n=[];return e.traverse(r=>{r.isMesh&&r.geometry&&Object.values(r.geometry.attributes).some(s=>o.has(C2(s)))&&n.push(r)}),n}function I2(e,t,{workerUrl:o,ratio:n=.2,error:r=.03,far:s=null,farOnly:a=[],keep:i=new Set}){return new Promise((d,x)=>{let h;try{h=new Worker(o,{type:"module"})}catch(y){x(y);return}let c=[],u=performance.now(),l=0,v=(y,w,f,g)=>{let m=y.geometry,b=m.index,_=m.attributes.position;if(!b||!b.array||!_||m.groups.length)return;let E=_.count,M=new Float32Array(E*3);for(let k=0;k<E;k++)M[k*3]=_.getX(k),M[k*3+1]=_.getY(k),M[k*3+2]=_.getZ(k);let z=new Uint32Array(b.array);c.push({id:l,o:y,level:w,before:z.length/3,n:E}),h.postMessage({id:l++,index:z,positions:M,target:Math.max(3,Math.floor(z.length*f/3)*3),error:g/bc(y),lock:w==="near"},[z.buffer,M.buffer])};for(let y of e)v(y,"near",y.userData.lightenRatio||n,y.userData.lightenError||r),s&&v(y,"far",s.ratio,s.error);if(s)for(let y of a)v(y,"far",s.ratio,s.error);if(!c.length){h.terminate(),d([]);return}let S=new Map;h.onerror=y=>{h.terminate(),x(y.error||new Error(y.message))},h.onmessage=({data:{id:y,index:w}})=>{if(S.set(y,w),S.size<c.length)return;h.terminate();for(let m of t)m.geometry.dispose();let f=new Map;for(let m of c){let b=S.get(m.id),_=new we(m.n<=65536?new Uint16Array(b):b,1),E=m.o.userData.lod||(m.o.userData.lod={near:m.o.geometry.index,far:null,on:"near"});m.level==="near"?(m.o.geometry.setIndex(_),E.near=_):E.far=_;let M=f.get(m.o)||f.set(m.o,[m.o.name,m.before,m.before,m.before]).get(m.o);M[m.level==="near"?2:3]=b.length/3}for(let m of t)i.has(m.geometry)||Nr(m,new Set);let g=[...f.values()];g.forEach(m=>m.push(Math.round(performance.now()-u))),d(g)}})}function $i(e){return e.filter(t=>t.geometry.index&&t.geometry.index.array&&t.geometry.attributes.position&&!t.geometry.groups.length).map(t=>{let o=t.geometry.attributes.position,n=o.count,r=new Float32Array(n*3);for(let s=0;s<n;s++)r[s*3]=o.getX(s),r[s*3+1]=o.getY(s),r[s*3+2]=o.getZ(s);return{o:t,positions:r,index:new Uint32Array(t.geometry.index.array),n,scale:bc(t)}})}function q2(e,{workerUrl:t,ratio:o=.04,error:n=.4,fine:r=null,later:s=a=>a()}){return new Promise((a,i)=>{let d;try{d=new Worker(t,{type:"module"})}catch(l){i(l);return}let x=performance.now(),h=new Map,c=[];for(let l of e)if(l.before=l.index.length/3,o&&c.push({j:l,ratio:o,error:n}),r)for(let v of r.errors)c.push({j:l,ratio:0,error:v,fine:!0});let u=c.length;if(!u){d.terminate(),a([]);return}d.onerror=l=>{d.terminate(),i(l.error||new Error(l.message))},d.onmessage=({data:{id:l,index:v}})=>{let{j:S,error:y,fine:w}=c[l],f=new we(S.n<=65536?new Uint16Array(v):v,1),g=h.get(S)||h.set(S,[S.o.name,S.before,0]).get(S),m=S.o.userData.lod||(S.o.userData.lod={near:S.o.geometry.index,far:null,on:"near"});if(w?((g.fine||={})[y]=v.length/3,v.length<m.near.count/2&&((m.fine||=[]).push({error:y,index:f}),m.fine.sort((b,_)=>b.error-_.error))):(m.far=f,g[2]=v.length/3),--u===0){if(d.terminate(),r)for(let{o:_}of e){let{near:E,fine:M}=_.userData.lod;M&&s(()=>Ec(_,r.moving.includes(_)?M.at(-1).index:E))}let b=[...h.values()];b.forEach(_=>_.push(Math.round(performance.now()-x))),a(b)}},c.forEach(({j:l,ratio:v,error:S},y)=>{let w=c[y+1]?.j!==l,f=w?l.index:l.index.slice(),g=w?l.positions:l.positions.slice();d.postMessage({id:y,index:f,positions:g,target:Math.max(3,Math.floor(l.before*v)*3),error:S/l.scale,lock:!1},[f.buffer,g.buffer]),w&&(l.index=l.positions=null)})})}var py=e=>{let t=e.getWorldScale(new j),o=Math.max(t.x,t.y,t.z);return o/Math.min(t.x,t.y,t.z)<1.01?null:t.toArray().map(n=>n/o)};function Sc(e){return e.filter(t=>(t.userData.lod?.near||t.geometry.index)?.array&&t.geometry.attributes.position&&!t.geometry.groups.length).map(t=>{let o=t.geometry,n=o.attributes.position.count,r=s=>{let a=new Float32Array(n*s.itemSize);for(let i=0,d=0;i<n;i++)for(let x=0;x<s.itemSize;x++)a[d++]=s.getComponent(i,x);return a};return{o:t,n,index:new Uint32Array((t.userData.lod?.near||o.index).array),positions:r(o.attributes.position),scale:bc(t),stretch:py(t),attributes:Object.keys(o.attributes).filter(s=>s!=="position"&&!/^(_tree_id|_height|_phase|aDye|aCloth)$/.test(s)).map(s=>({name:s,size:o.attributes[s].itemSize,array:r(o.attributes[s])}))}})}function es(e,t=3e3,o=()=>!1){let n=new Map,r=[];e.traverse(a=>{a.isMesh&&n.set(a.geometry,(n.get(a.geometry)||0)+1)});let s=a=>{for(;a;a=a.parent)if(a.userData.graded)return!0;return!1};return e.traverse(a=>{let i=a.geometry;!a.isMesh||!a.frustumCulled||/grass/.test(a.name)||a.isSkinnedMesh||a.isInstancedMesh||a.isBatchedMesh||i.isInstancedBufferGeometry||Array.isArray(a.material)||!i.index||(a.userData.lod?.near||i.index).count<t*3||i.groups.length||i.morphAttributes.position||i.drawRange.start||i.drawRange.count!==1/0||a.onBeforeRender!==kr.prototype.onBeforeRender||n.get(i)>1||i.userData.dynamic||a.userData.dynamic||a.userData.lod?.fine||Object.values(i.attributes).some(d=>d.isInstancedBufferAttribute||d.usage===ys)||s(a)||o(a)||r.push(a)}),r}function _c(e,{workerUrl:t,errors:o=[.003,.006,.01,.02],each:n=()=>{}}){return new Promise((r,s)=>{if(!e.length){r([]);return}let a;try{a=new Worker(t,{type:"module"})}catch(c){s(c);return}let i=[],d=performance.now(),x=0,h=()=>{let{o:c,index:u,positions:l,attributes:v,scale:S,stretch:y}=e[x];a.postMessage({mesh:{index:u,positions:l,attributes:v,scale:S,stretch:y,errors:o,keep:c.userData.keepThin??.5}})};a.onerror=c=>{a.terminate(),s(c.error||new Error(c.message))},a.onmessage=({data:c})=>{let u=e[x],l=u.o.userData.lod||={near:u.o.geometry.index,far:null,on:"near"},v=l.near.count,S=[u.o.name,u.index.length/3,v/3];c.forEach((y,w)=>{y.length>v/1.5||(v=y.length,S.push(v/3),(l.fine||=[]).push({error:o[w],index:new we(u.n<=65536?new Uint16Array(y):y,1)}))}),i.push(S),n(u),u.index=u.positions=u.attributes=null,++x<e.length?h():(a.terminate(),i.ms=Math.round(performance.now()-d),r(i))},h()})}function Ec(e,t){let o=null;e.userData.castIndex=t,e.onBeforeShadow=()=>{o=e.geometry.index,e.geometry.setIndex(t)},e.onAfterShadow=()=>{o&&e.geometry.setIndex(o),o=null}}function G2(e=!1){let t=[],o=new Float64Array(16);return{add:n=>{t.push(n)},get waiting(){return t.length},look({matrixWorld:{elements:n}}){let r=0;for(let s=0;s<16;s++)r=Math.max(r,Math.abs(n[s]-o[s])),o[s]=n[s];if(e||r>.002)for(;t.length;)t.shift()()}}}function Vn({at:e=80,back:t=65}){let o=[],n=new j,r=new j;function s(u){u.geometry.boundingSphere||u.geometry.computeBoundingSphere(),o.push(u)}let a=!1;function i(u){a=!1;for(let l of o){let v=l.userData.lod;if(!v||!v.far)continue;n.copy(l.geometry.boundingSphere.center).applyMatrix4(l.matrixWorld),l.getWorldScale(r);let S=n.distanceTo(u.position)-l.geometry.boundingSphere.radius*Math.max(r.x,r.y,r.z);v.on==="near"&&S>(v.at??e)?(l.geometry.setIndex(v.far),v.on="far",a=!0):v.on==="far"&&S<(v.back??t)&&(l.geometry.setIndex(v.near),v.on="near",a=!0)}}function d(u){return i(u),a}function x(){for(let u of o){let l=u.userData.lod;l&&l.far&&l.on==="near"&&u.geometry.setIndex(l.far)}}function h(){for(let u of o){let l=u.userData.lod;if(l&&l.far&&l.on==="near"){let v=l.drawn||l.near;u.geometry.index!==v&&u.geometry.setIndex(v)}}}function c(u,l,v=1/3){for(let S of o){let y=S.userData.lod;if(!y.fine)continue;n.copy(S.geometry.boundingSphere.center).applyMatrix4(S.matrixWorld),S.getWorldScale(r);let w=n.distanceTo(u.position)-S.geometry.boundingSphere.radius*Math.max(r.x,r.y,r.z),f=y.on==="far"?y.far:y.near;for(let{error:g,index:m,from:b=0}of y.fine)m.count<f.count&&w>(y.drawn===m?.9:1)*Math.max(b,g*l/v)&&(f=m);y.drawn=f,S.geometry.index!==f&&S.geometry.setIndex(f)}}return{add:s,update:d,meshes:o,mirror:x,main:h,eye:c}}var zn=typeof WebAssembly=="object"&&Sl.supported,No=zn?Sl:(await import("./meshopt_decoder_reference.module-4HGMMLP2.js")).MeshoptDecoder;zn||console.warn("WebAssembly is unavailable here: the world decodes in plain JS (slower)");El();T0();A0();var xo="v1005",$c="9f83aca2",av,hy=new Promise(e=>{av=e}),He=new URLSearchParams(location.search).has("dev");He&&document.body.classList.add("dev");var sv=Promise.resolve(rp).then(sm),Se=new URLSearchParams(location.search),co=matchMedia("(hover: none) and (pointer: coarse)").matches,Fe={lodOff:!1,lodRangeOff:!1,mirrorKeep:void 0,kuwLoop:!1,shadow:0,noMirror:!1,mirrorEveryFrame:!1,shadowEveryFrame:void 0,shadowHold:!1,mirrorHold:void 0,mirrorHoldMode:"direction",shadowCache:!0};window.KNOBS=Fe;Fe.slim=Tl;var yr=Se.has("capture")?null:mp(),jc=gi&&!yr;yr&&lp();var{WORLD_URL:iv,GLB_URL:lv,GLB_ABS:Dc,GLB_BYTES:U2,halfMeadow:vy,MEADOW_URL:xy,MEADOW_ABS:gy,MEADOW_SOURCE:ul,MEADOW_REST_URL:yy,MEADOW_REST_ABS:cv}=J1(Se,He,co&&zn);window.WORLD_URL=iv;var Sr=B2({onReport:sp,onEnd:()=>{Wo.readyAt||(Wo.readyAt=performance.now()),setTimeout(()=>document.body.classList.add("ready"),gi?1800:300)}}),Kc,fv=new Promise(e=>{Kc=e}),uv=async e=>{let t=jc?await cp(Dc,xo,U2):null;return Pe(()=>Fs({url:lv,abs:Dc,blob:t,size:U2,asked:e,cache:!iv&&!He&&!t?"background":!1},(o,n)=>{Et({type:"progress",loaded:o,total:n}),n-o<25e4&&Kc()}),"the island",Rn)},mv=e=>(console.error("island_world.glb failed to load",e),bn("The island could not load."),null),wy=performance.now(),dv=null,V2=jc?null:new Promise(e=>{dv=e}),Xc=jc?null:uv(dv).catch(mv),pv=h1(xo),by=co&&!(He&&Se.has("phonesky"))?x1(!0,$c):null;V2&&await Promise.race([V2,new Promise(e=>setTimeout(e,100))]);var ge=(()=>{try{return new Lf({powerPreference:co?"high-performance":"default",antialias:Se.has("aa"),preserveDrawingBuffer:Se.has("capture")})}catch(e){throw bn("This browser could not start WebGL 2 for the island."),e}})();ge.debug.checkShaderErrors=He;Xc||=uv().catch(mv);var Bc=()=>Pe(_l(()=>import("./ktx2-loader-BCE3HQLV.js"),"the texture reader"),"the texture reader",Rn),hv=/island_world_phone/.test(lv),al=cm(ge),vv=async(e,t)=>al?new Ks:Object.assign(new(await e).KTX2Loader().setWorkerLimit(gl).setTranscoderPath(new URL("./basis/",location.href).href).detectSupport(ge),{early:t}),Yc=hv&&!al?Bc():null,Sy=Yc&&v1();for(let e of[Yc,window.GRIDS_FETCH])e?.catch(()=>{});co&&mc(ge,4);var _y=Promise.all([n1(ge,{size:co?512:1024}),i1(ge,co?512:1024),s1(ge)]);Kh(ge,()=>Sr.state!=="done"?!1:(Cc.last&&!(yr&&performance.now()-_e.ready<6e4)&&up({...Cc.last,hour:yo?.turn??0,bench:$e.state!=="free"&&!$e.place}),!0));ge.shadowMap.enabled=!0;ge.shadowMap.type=sf;var Ey=e=>Pe(()=>import("./detect-gpu-N7LOP73L.js"),"the table of GPUs").then(t=>t.getGPUTier(e)),Mn=!co&&!Se.get("tier")&&!Se.has("capture")?await or(Ey({glContext:ge.getContext(),benchmarksURL:"./gpu-benchmarks"}).catch(()=>null),"the table of GPUs",4e3):null,Zc=!!(Mn&&Mn.type==="BENCHMARK"&&Mn.tier<=1),My=Zc||!zn;zn||console.info("no WebAssembly (the JavaScript optimizer is blocked here): the light tier");Mn&&console.info(`gpu: ${Mn.gpu||"?"} rank ${Mn.tier} (${Mn.type})${Mn.fps?" (~"+Mn.fps+" fps in the table)":""}${Zc?" - the light tier":""}`);var xv=!1,Mc=null,Po=p2({renderer:ge,q:Se,touchFirst:co,dev:He,knobs:Fe,mirrorTarget:()=>go&&go.userData.mirror,onDprChange:()=>{xv&&kt.resize()},light:My,hooks:{samples:e=>{let t=kt.samples;return kt.setSamples(e),t},kuwHalf:e=>{let t=kt.kuwaharaHalf;return kt.setKuwaharaHalf(e),t},bladeNear:e=>{let t=fs.value;return fs.value=e,qs({near:e,far:hl.value,from:br.value.x,to:br.value.y,feet:vl.value}),t}}}),he=Po.memory,Wo=Po.TIER,ky=Se.get("bench")==="cut"?Promise.resolve(null):sd(he);he&&mc(ge,4);window.TIER=Wo;window.applyDpr=Po.applyDpr;Object.assign(ge.domElement.style,{display:"block",width:"100%",height:"100%",objectFit:"cover"});ge.setDrawingBufferSize(innerWidth,innerHeight,Po.fitDpr(Po.dpr));addEventListener("resize",Po.requestResize);ge.toneMapping=pf;ge.outputColorSpace=So;document.getElementById("app").appendChild(ge.domElement);var xe=new Mo;Se.has("noorder")||pu(De,ge,xe);var Hc=null,Ht=Eh(),gv=e=>{let t=window.HOUSE_WALK;return t?.ajar?t.windows?.glass(e)||null:xr?.from(e.position)?xr:null},zy=Up(xe,sn,Fe,gv,()=>Ic,Ht,e=>Fe.storeys!==!1&&window.HOUSE_WALK?.ajar&&window.HOUSE_WALK.storeys?.from(e)||null,e=>Hc?.from(e.position)?Hc:null);xe.background=new at("#8b95ab");xe.fog=new Tf("#98a0b2",900,3400);var Nc={value:null},us={value:new j(.84,.242,.485).normalize()},Qc={value:1},$2=window.GRIDS_FETCH,kn=await Pe(_l(async()=>{let e=$2||fetch("./world-grids.bin?v="+xo);$2=null;let t=await e;if(!t.ok)throw new Error("world-grids.bin "+t.status);return am(await t.arrayBuffer())},"the ground"),"the ground",Rn).catch(e=>{throw bn("The island could not load."),e});Hc=Ch(kn.island);var Ly=Hh(kn.island),ma={...kn.profile,originalGround:kn.ground},tt=q1?G1(kn.island,.02,{trunk:rn}):null,yv=ma.offsets[le.nodes.house],Ie={state:"idle",pending:!1,door:null,load:()=>{}},Rt={value:1};for(let e of Object.values(xi.views))for(let t of["eye","target"])e[t][1]+=yv;var wr=[],ml={value:p1(new Nf,"./interior-warm.webp?v="+$c,"the room's paint")};he&&(ml.value.userData.halved=!0);wr.push(ml.value);ml.value.colorSpace=So;var _r=Se.has("capture")||matchMedia("(prefers-reduced-motion: reduce)").matches,Ty=!he&&(!_r||He||Se.has("capture")),Yt=g1({scene:xe,build:$c,plate:by,phone:he&&!(He&&Se.get("phonesky")==="0"),visibleSun:us,visibleSunOn:Qc,billow:Ty,still:_r,halve:e=>{he?$s(e,1024):He&&Se.get("sky")==="half"&&$s(e,1024)}});wr.push(Yt.panoTex);Yt.billowTex&&wr.push(Yt.billowTex);Nc.value=Yt.panoTex;window.SKY=Yt;var wv=R2({canvas:ge.domElement}),{camera:me,controls:Jc,heroFov:bv,HORIZON:ef,applyHorizon:dl,LOOKAT:sl,setCamMode:Sv,restoreHero:tf,restoreDefault:_v}=wv,of=e=>(...t)=>($e.release(),e(...t));window.LOOKAT=of(sl);window.restoreHero=of(tf);window.restoreDefault=of(_v);var{COLLIDE:vo,groundY:it,registerBox:j2,registerLine:Ry,buildGroundGrid:Ay,collideCamera:Ev}=m2({camera:me,grid:kn.island}),da=Qh({groundY:it});window.COLLIDE=vo;window.groundY=it;var Oo=d2({camera:me,controls:Jc,groundY:it,locked:()=>Ie.pending,canvas:ge.domElement,hud:document.getElementById("hud"),stickEl:document.getElementById("stick"),collideCamera:(e,t)=>{$e.holds()||Ev(e,t)},fov0:bv(innerWidth/innerHeight),touchFirst:co,onHeroKey:()=>{$e.release(),tf()}});wv.bindFly(Oo);var{FLY:Ct,MOVE:Wc,fly:Mv,walk:kv}=Oo;await new Promise(e=>setTimeout(e,0));var Xt=Em({scene:xe,camera:me,groundY:it,still:_r,lightTier:he,wind:()=>yt.gust.value});window.LIFE=Xt;await new Promise(e=>setTimeout(e,0));var zv=[],is=null,kc=(e,...t)=>{is?is[e](...t):zv.push([e,t])},Dy=()=>Pe(()=>import("./songbird-F7NQBJKM.js"),"the goldfinch").then(async({createSongbird:e})=>{let t=e({scene:xe,camera:me,groundY:it,obstacles:vo,still:Se.has("capture"),calm:_r&&!Se.has("capture"),sunward:us,visitor:()=>({seated:$e.state==="seated"&&!$e.place||lt?.seated,indoors:!!window.HOUSE_WALK?.walking,free:Sr.state==="done"}),hour:()=>yo?.dark?1:0});for(let[o,n]of zv)t[o](...n);t.root.visible=t.shade.visible=!1;{let o=[];for(let n of[t.root,t.shade])n.traverse(r=>r.isMesh&&o.push(r));await kt.prepare(xe,me,o)}window.SONGBIRD=is=t}).catch(e=>console.warn("the goldfinch did not come",e));window.MOVE=Wc;var Lv=()=>Oo.KEYS.w||Oo.KEYS.a||Oo.KEYS.s||Oo.KEYS.d||!!(Wc.f||Wc.r),$e=N2({camera:me,canvas:ge.domElement,FLY:Ct,groundY:it,trunk:()=>vo.trunk,moving:Lv,enabled:()=>Sr.state==="done"&&Ct.on&&!Ie.pending,lens:(e,t,o)=>{ef.hold=1-e;{let n=window.HOUSE_WALK?.within?.08:vo.close?uc:1.5;me.near=n+(o-n)*Math.min(1,e*2.4)}me.fov=Ct.fov0+(t-Ct.fov0)*e,dl()},onChange:e=>{document.body.classList.toggle("seated",e),$e.place?($e.place.dim(e),Hy()):By(e)}});He&&(window.OPENING=Sr,window.SEAT=$e);var yo=null,Oc=null;function By(e){yo?yo.sit(e):e&&nf()}function nf(){return Kn?Oc||=Pe(()=>import("./hours-Z4I35BYX.js"),"the hours").then(({createHours:e})=>{let t=[];return xe.traverse(o=>{o.material?.name?.startsWith(le.prefixes.houseWindow)&&o.geometry.attributes.position.count===4&&t.push(o)}),e({renderer:ge,scene:xe,camera:me,sky:Yt,sea:go,sun:Xn,oilSun:ut,shadow:Ce,post:kt,seat:$e,groundY:it,panes:t,home:xe.getObjectByName(le.nodes.house),house:()=>window.HOUSE_WALK,warpAt:ao.has("warp")?o=>Ov(o,as):null,life:Xt,phone:he,still:_r})}).then(e=>(yo=e,He&&(window.HOURS=e),e.sit(!$e.place&&($e.state==="in"||$e.state==="seated")),e)).catch(e=>{Oc=null,console.warn("the hours did not load",e)}):null}var il=null,K2=null;function Hy(){let e=$e.place;Kn&&(K2||=Pe(()=>import("./loft-sights-5X2CFDYN.js"),"the loft's sights").then(({createLoftSights:t})=>{il=t({renderer:ge,scene:xe,camera:me,sea:go,post:kt,groundY:it,still:_r,pose:e.pose(innerWidth/innerHeight),hour:()=>yo?.turn??0,sails:()=>((yo?.on?yo.U.uDrift.value:0)+Yt.shift.value)*2*Math.PI,swell:Yt.grown,plate:Yt.panoTex,phone:he}),He&&(window.LOFTDAY=il)}).catch(t=>{K2=null,console.warn("the loft's sights did not load",t)}))}var zc=null,X2=!1,Lc=null,Y2=!1;function Ny(){let e=window.HOUSE_WALK?.foot>2.6;e&&!Y2&&(Y2=!0,Pe(()=>import("./loft-seat-WCZCFKHO.js"),"the seat in the loft").then(n=>{Lc=n.loftSeat({walk:window.HOUSE_WALK,still:_r,free:()=>Sr.state==="done"&&!Ie.pending,taken:()=>!!lt?.busy||Vo().asks}),He&&(window.LOFTSEAT=Lc)}).catch(n=>console.warn("no cushions to sit on",n)));let t=$e.place||(e?Lc:null),o=(t||$e).far(me.position);if(!t&&o<16&&!Oc&&$e.ready()&&!Se.has("capture")&&nf(),zc)return zc.near(o,t,me.position);X2||!(t||o<16&&$e.ready())||(X2=!0,Pe(()=>import("./bench-prompt-CTMAQKX2.js"),"the words by the bench").then(({createBenchPrompt:n})=>{zc=n({seat:$e,touch:co,taken:()=>!!lt?.busy||!!window.HOUSE_WALK?.walking||Vo().asks||!!document.querySelector(".seat-chip.on")})}).catch(n=>console.warn("no words by the bench",n)))}var Pc=!1,Cc=dp({camera:me,fly:Ct,free:()=>Sr.state==="done"&&Ct.on&&$e.state==="free"&&!lt?.busy&&!Ie.pending&&!window.SCROLL?.busy&&!window.HOUSE_WALK?.guiding&&!window.HOUSE_WALK?.climbing}),tl=null,ol=null,jn=null,ji=[],At=[Xt.insects.mesh,Xt.insects.wings],Fc,Ic=[],xr=null,Ki=null,Sn=Vn({at:38,back:32}),ns=Vn({at:54,back:51}),Tv=Vn({at:34,back:28}),nl=Vn(he?{at:45,back:40}:{at:90,back:80}),Qo=he&&zn&&!Se.has("fulldetail")?[]:null,Wy=he&&zn&&!Se.has("fulldetail"),gr=!he&&zn&&!(He&&Se.get("mirrorlod")==="0")?[]:null,Xi=gr?P2({camera:me,knobs:Fe}):null,Z2=[.003,.01],Rv=gr?Vn({at:1/0,back:-1/0}):null,pl=he&&!Se.has("fullmeadow"),no=[],go=null,Kn=null,Av=Qs(2.45,ma),{WIND:yt,Wind:ls,Grass:Mt,Cloth:Ue}=D2({islandTop:Av,clothWorkerUrl:new URL("./cloth-worker.js?v="+xo,import.meta.url).href,syncCloth:Se.has("syncCloth"),field:he?[96,48]:[160,80]});Ue.eye=me.position;Ue.start();var{Tree:Nt,TREE_VOLUME:Oy,BARK_DECL:Py,BARK_GIRTH:Cy}=z2({wind:()=>ls,collide:vo}),Fy=pv.crown,Iy=pv.foot,qy={value:new at(.269,.1863,.1262)},Q2=null,Jo=null,Dv=null,ll=null,cs=Vh(he?{keep:.4,mirrorKeep:.3,scale:1.38,mirrorScale:1.38,far:{keep:.22,from:28,to:44,scale:1.4}}:{keep:1,mirrorKeep:.56,scale:1.1,mirrorScale:1.75}),hl={value:he?.06:.25},br={value:new Ee(he?6:5,he?60:38)},fs={value:he?.2:1},Bv={value:he?2.04:1e3},vl={value:he?.26:0};qs({near:fs.value,far:hl.value,from:br.value.x,to:br.value.y,feet:vl.value});var xl=tu[he?"phone":"desk"],Hv={value:new Ee(...xl.bare)},Nv={value:new ot(...xl.kin)},Gy={value:new Ee(...xl.rise)};Ll(xl.bare);he&&(Tl.eye=15);He&&(window.NEARGRASS={BARE:Hv,KIN:Nv,setBare:Ll,near:e=>{fs.value=e,qs({near:e,far:hl.value,from:br.value.x,to:br.value.y,feet:vl.value})}});var _n=he?Vn({at:80,back:65}):null,la=he?Vn({at:1/0,back:-1/0}):null,ts=null,rs=G2(Se.has("capture"));window.CROWN=Jo;He&&(window.CROWNVIEW={get view(){return ll},K:Be});var En={level:{value:.02}};Dp(sv,En.level);var as=new et,ut=us,Ce={map:{value:null},near:{value:null},matrix:{value:new ze},size:{value:new Ee(2048,2048)},on:{value:0},lite:{value:he&&!Se.has("fulldetail")&&!(He&&Se.get("shlite")==="0")?1:0}},Wv={value:0},cl={value:1},rf={value:he?.35:.25},qc={c:{value:new j},h:{value:new j(1,1,1)}},ca=null,Ho={c:{value:new ot(0,0,1,0)},half:{value:new Ee(0,0)},hc:{value:new ot(0,0,1,0)},hh:{value:new Ee(0,0)}};function Ov(e,t){let o=[.6436,-.7654],n=[-.7654,-.6436],r=e.x+1.75,s=e.z+4.387,a=r*o[0]+s*o[1],i=r*n[0]+s*n[1],d=t.max.y-t.min.y,x=Math.min(1,Math.max(0,(e.y-t.min.y)/d)),h=(g,m,b)=>{let _=Math.min(1,Math.max(0,(b-g)/(m-g)));return _*_*(3-2*_)},c=a/6.87,u=i/4.63,l=g=>Math.min(1.2,Math.max(-1.2,g)),v=-.16*(1-c*c)*h(.45,1,x)+.045*Math.sin(c*5.1+1.3)*h(.4,.62,x),S=.055*x*(.6+.4*Math.sin(c*2.3+.7))*l(u),y=.04*x*(.6+.4*Math.sin(u*2.9+2.1))*l(c),w=n[0]*S+o[0]*y+.018*Math.sin(e.y*1.7+a*.9)*x,f=n[1]*S+o[1]*y+.018*Math.sin(e.y*1.3+i*1.1)*x;return new j(w,v,f)}var Uy={value:cr.points.slice(0,-1).map((e,t)=>new ot(...e,...cr.points[t+1]))},Vy=`
  varying vec2 vEntryRest;
  varying float vBladeH;

  uniform mat4 uShMatrix;
  varying vec4 vShCoord;
  ${Pa}
  ${ui}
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
  const float ISLAND_TOP = ${Av.toFixed(2)};
  float whash(vec2 p){ return fract(sin(dot(p, vec2(127.1,311.7)))*43758.5453); }
  float wnoise(vec2 p){
    vec2 i = floor(p), f = fract(p);
    f = f*f*(3.0-2.0*f);
    return mix(mix(whash(i), whash(i+vec2(1,0)), f.x),
               mix(whash(i+vec2(0,1)), whash(i+vec2(1,1)), f.x), f.y);
  }

  float stw(float x){ float t = abs(fract(x + 0.5) * 2.0 - 1.0); return t * t * (3.0 - 2.0 * t); }
`,J2=`varying float vBladeSide, vBladeNear, vBladeAlong, vGust; varying vec3 vBladeW, vDeep;
`,$y=`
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
  #endif`,jy=he?`
  vDeep=mix(mix(vec3(1.14,1.16,1.12),vec3(.68,.74,.74),clamp(vBladeH,0.,1.)),vec3(.90,.92,.93),smoothstep(45.,110.,length(cameraPosition.xz-vEntryRest)))*mix(mix(vec3(.38,.58,.54),vec3(1.10,1.24,.92),turfMass(vEntryRest,.10)),vec3(1.),smoothstep(58.,86.,length(cameraPosition.xz-vEntryRest)));`:`
  { float off_=length(cameraPosition.xz-vEntryRest), near_=1.-smoothstep(16.,40.,off_), here_=1.-smoothstep(58.,86.,off_); vDeep=vec3(.90,.92,.93);
  if(near_>0.){ vec2 q=vEntryRest; float hill=turfMass(q,.10), open_=smoothstep(.02,mix(.92,.56,hill),clamp(vBladeH,0.,1.));
    vDeep=mix(vDeep,mix(mix(mix(vec3(.66,.78,.84),vec3(.38,.51,.58),hill),vec3(.94,.97,.97),smoothstep(.22,.46,(cameraPosition.y-1.)/max(off_,1.))),mix(vec3(.96,.98,.97),vec3(1.04,1.06,1.03),hill),open_)*mix(.93,1.06,smoothstep(4.,27.,off_)),near_); }
  if(here_>0.){ float mass_=turfMass(vEntryRest,.10); vDeep*=mix(vec3(1.),mix(vec3(.38,.58,.54),vec3(1.44,1.48,.95),mass_)*turfAir(vEntryRest,mass_),here_); } }`,Ky=`
  { float off_=length(cameraPosition.xz-vEntryRest), above_=smoothstep(.10,.26,(cameraPosition.y-3.4)/max(off_,6.)); vDeep*=mix(1.,${he?".75":".93"}/mix(.74,1.24,clamp(vBladeH,0.,1.)),above_); }`,Xy="diffuseColor.rgb *= 1. + vGust * vec3(.62, .52, .30) * (.30 + .70 * smoothstep(.10, .80, vBladeH));";function sa(e,t,o=!1,n=[1,1,1],r=!1,s=!1,a=!1,i=null){let[d,x,h]=n.map(c=>c.toFixed(4));e.onBeforeCompile=c=>{if((t==="blade"||t==="tree")&&(c.uniforms.uGardenBrush=nn()),c.uniforms.uWt=yt.t,t==="blade"&&(c.uniforms.uWindMean=yt.spd,c.uniforms.uGustDir=yt.gust,c.vertexShader=`uniform float uWindMean; uniform vec3 uGustDir;
`+c.vertexShader),t==="tree"&&i&&Object.assign(c.uniforms,i),c.uniforms.uMirror=Wv,c.uniforms.uLod=cl,c.uniforms.uLodFar=hl,c.uniforms.uLodNear=fs,c.uniforms.uLodFeet=vl,c.uniforms.uLodRamp=br,c.uniforms.uWidenMax=Bv,c.uniforms.uBare=Hv,c.uniforms.uKin=Nv,c.uniforms.uRise=Gy,c.uniforms.uMirrorKeep=rf,c.uniforms.uMirrorScale=ru,c.uniforms.uStepC=Ho.c,c.uniforms.uStepHalf=Ho.half,c.uniforms.uHouseC=Ho.hc,c.uniforms.uHouseHalf=Ho.hh,tt&&t==="blade"&&(Object.assign(c.uniforms,tt.uniforms),c.vertexShader=Dn+an+As+c.vertexShader,c.fragmentShader=Dn+an+c.fragmentShader),t==="tree"&&(c.vertexShader=c.vertexShader.replace("#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )","#if 1")),t==="tree"&&o&&(c.vertexShader=Jm+c.vertexShader.replace("#include <beginnormal_vertex>",`#include <beginnormal_vertex>
 objectNormal=leafMotion()*objectNormal;`)),t==="tree"&&(c.vertexShader=Mm+c.vertexShader.replace("#include <defaultnormal_vertex>",`objectNormal=trunkRotation(treeAnchor(${o?"_leaf_pivot":"position"}).y)*boughRotation()*shootRotation()*objectNormal;
#include <defaultnormal_vertex>`)),t==="blade"&&o&&(c.vertexShader=`#define HAS_HEIGHT
attribute float _height;
`+c.vertexShader),t==="cut"){let u=he?`#define SHADE_AT_POINTS
`:"";c.uniforms.uGustDir=yt.gust,c.vertexShader=u+(u&&Cn)+jn.CUT_VERT+c.vertexShader,tt&&(c.uniforms.uHourAt=tt.uniforms.uHourAt),c.fragmentShader=u+jn.CUT_FRAG+jn.CUT_GLSL+c.fragmentShader.replace("#include <map_fragment>","")}t==="blade"&&r&&(c.vertexShader=`#define HAS_PHASE
attribute float _phase;
`+c.vertexShader),t==="blade"&&s&&a?(c.vertexShader=`#define HAS_ROOT
#define ROOT_REL
attribute vec4 _root3q;
uniform vec3 uRootC, uRootH;
#define _root3 (uRootC + uRootH * _root3q.xyz)
#define _root (_root3.xz)
`+c.vertexShader,c.uniforms.uRootC=qc.c,c.uniforms.uRootH=qc.h,c.vertexShader=c.vertexShader.replace("attribute float _height;",`attribute vec4 _height4;
#define _height (_height4.x)`)):t==="blade"&&s&&(c.vertexShader=`#define HAS_ROOT
attribute vec2 _root;
`+c.vertexShader),c.uniforms.uGrassLean=Mt.uLean,c.uniforms.uGrassFlut=Mt.uFlut,c.uniforms.uGrassTex=Mt.uTex,c.uniforms.uGrassMin=Mt.uMin,c.uniforms.uGrassSize=Mt.uSize,c.uniforms.uTrunk=Nt.uTrunk,c.uniforms.uBranch=Nt.uBranch,t==="tree"&&(c.uniforms.uGustDir=yt.gust),c.uniforms.uTreeBase=Nt.uBase,c.uniforms.uTreeH=Nt.uHeight,c.uniforms.uFlutter=Nt.uFlutter,c.uniforms.uTreeC=Nt.uCentre,c.uniforms.uTreeW=Nt.uWidth,c.uniforms.uLeafScale=cs.uniforms.uLeafScale,c.uniforms.uShMatrix=Ce.matrix,c.uniforms.uShMap=Ce.map,c.uniforms.uShNear=Ce.near,c.uniforms.uShSize=Ce.size,c.uniforms.uShOn=Ce.on,c.uniforms.uShLite=Ce.lite,(t==="blade"||t==="cut")&&(Object.assign(c.uniforms,da.uniforms),c.vertexShader=`#define HAS_PART
`+Pi()+c.vertexShader),t==="blade"&&(c.uniforms.uBladeSun=ut,c.vertexShader=`#ifndef BLADE_FAR
#define BLADE_NEAR
#endif
`+J2+Cn+c.vertexShader,c.fragmentShader=J2+`uniform vec3 uBladeSun;
#ifdef SHADE_AT_POINTS
varying float vShade;
#endif
`+c.fragmentShader),t!=="tree"&&(c.uniforms.uRearEntry=Uy,c.uniforms.uRearEntryBounds={value:new ot(Math.min(...cr.points.map(u=>u[0]))-.6,Math.min(...cr.points.map(u=>u[1]))-.6,Math.max(...cr.points.map(u=>u[0]))+.6,Math.max(...cr.points.map(u=>u[1]))+.6)},c.vertexShader=`uniform vec4 uRearEntry[8];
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
        ${t==="cut"?jn.CUT_PAINT:""}
        #include <alphatest_fragment>`),c.fragmentShader=jt+c.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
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
         ${$y}
         diffuseColor.rgb*=vDeep;
         ${Xy}
         `:""} ${t==="cut"?"":`{
#ifdef SHADE_AT_POINTS
 float msh = vShade;
#else
 float msh = meadowShadow();
#endif
 diffuseColor.rgb *= sceneTurfLight(msh) * sceneTurfTint(msh); ${t==="blade"?"diffuseColor.rgb = sceneTurfSoft(diffuseColor.rgb);":""} }`}`)),c.vertexShader=Vy+c.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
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

        vBladeAlong=length(transformed*vec3(${d}, ${x}, ${h}))*(1.+.78*(1.-hem));
        #endif
        #ifdef LOOK_GROUND
        transformed.y += footSink / ${x};
        #endif
        transformed += _root3 / vec3(${d}, ${x}, ${h});
        #endif
        vec3 wpos = (modelMatrix * vec4(transformed, 1.0)).xyz;
        vEntryRest = wpos.xz;
        ${t==="tree"?`vec3 anchor=treeAnchor(${o?"_leaf_pivot":"wpos"});
             ${o?"transformed.xyz = _leaf_pivot + 1.06 * uLeafScale * (leafMotion()*(wpos-_leaf_pivot));":""}
             transformed.xyz=moveTrunk(moveBranch(transformed.xyz),anchor);`:`vec4 fld = texture2D(uGrassTex, (wpos.xz - uGrassMin) / uGrassSize);
             vec2 lean = fld.rg;
             float spd = fld.b;





             ${t==="cut"?jn.cutSway(d,x,h):`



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
                 ${t==="blade"?jy+Ky:""}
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
                   keep = mix(1.0, mix(uLodFeet, keep, smoothstep(${zl[0].toFixed(1)}, ${zl[1].toFixed(1)}, lodDist)), uLod);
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


                 float grow = uMirror < .5 || fade>0. ? smoothstep(0., max(.0001,min(fade,${he?".36":".18"}*keep)), keep-r1) : 1.;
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
                 vec2 dsp = dspW / vec2(${d}, ${h});`}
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
      }`)},t==="blade"&&(e.alphaToCoverage=!0),e.needsUpdate=!0}var gl=Math.min(2,Math.max(1,Math.floor((navigator.hardwareConcurrency||4)/4)));No.useWorkers?.(gl);var Gc=1,Yy=()=>{Gc++===0&&No.useWorkers?.(gl);let e=!0;return()=>{e&&--Gc===0&&No.useWorkers?.(0),e=!1}},Pv=new MessageChannel,Cv=[];Pv.port1.onmessage=()=>Cv.shift()();var $n=()=>new Promise(e=>{Cv.push(e),Pv.port2.postMessage(0)}),Uc=0,Yi=async e=>{performance.now()-Uc<4||(e&&Et(e),await $n(),Uc=performance.now())},_e={t0:wy,tiles:0};if(He){let e=(t,o,n)=>{let r=t[o];r&&(t[o]=function(...s){let a=performance.now();_e[n+"First"]||(_e[n+"First"]=a),_e[n+"N"]=(_e[n+"N"]||0)+1;let i=r.apply(this,s);return i&&i.then?i.then(d=>(_e[n+"Last"]=performance.now(),d)):i})};e(No,"decodeGltfBufferAsync","meshopt"),e(window,"createImageBitmap","bitmap")}var fl=new Ts().setMeshoptDecoder(No),fa=hv?await vv(Yc,Sy):null;fa&&(fl.setKTX2Loader(fa),fa.init&&d1(fa));var Ye=Se.get("fish")!=="0"?W1({scene:xe,light:e=>Ao(e,ut,Ce,Rt)}):null;Ye&&At.push(Ye.group);var lt=null,Zy=He&&Se.has("meadowrest")&&!ul&&!pl,Fv=pl&&!ul?vy():{url:xy,abs:gy},Iv=()=>Promise.all([Fs({...Fv,cache:"background"},()=>{}),Zy?Fs({url:yy,abs:cv,cache:"background"},()=>{}):null]);async function ev([e,t],o){_e.meadowFetched=performance.now();let n={rest:t,twins:t?0:pl?Ai:65536,workerUrl:new URL("./meadow-worker.js?v="+xo,import.meta.url).href,workers:o},r=ul?fl:new Ts().register(s=>n.plugin=new Fi(s,n));try{let s=await r.parseAsync(e,"./");return n.plugin&&(_e.meadowDecode=Math.round(n.plugin.ms)),_e.meadowParsed=performance.now(),s}finally{n.rest=null}}var Zi,ua=null;fv.then(()=>{ua=Iv(),ua.catch(()=>{})});var rl=await Xc;Xc=null;Et({type:"stage",stage:"decoding"});_e.fetched=performance.now();rl&&(Kc(),await fv);await _y;rl&&fl.parse(rl,"./",async e=>{rl=null,_e.parsed=performance.now(),!ul&&typeof Worker<"u"&&navigator.hardwareConcurrency>=4&&(navigator.deviceMemory||4)>=4&&!Se.has("interior")&&!navigator.connection?.saveData&&(Zi=ua.then(p=>ev(p,1)),Zi.catch(()=>{}),ua=null),await hy;let[t]=await Promise.all([or(ky,"the bench made in Blender",3e3),Promise.race([A0(),new Promise(p=>setTimeout(p,4e3))])]);Et({type:"stage",stage:"building",frac:0}),await $n();let o=e.scene;e=null,km(o,De,ma);let n=o.getObjectByName(le.nodes.house);n?.updateWorldMatrix(!0,!1);let r=n?.matrixWorld.clone().invert().elements,s={},a=new Map;{let p=[];o.traverse(L=>{L.isMesh&&L.userData.lodOf!==void 0&&p.push(L)});for(let L of p){let R=a.get(L.userData.lodOf)||{};L.userData.error?(R.fine||=[]).push({error:L.userData.error,index:L.geometry.index}):R[L.userData.lodLevel]=L.geometry.index,a.set(L.userData.lodOf,R),L.removeFromParent()}p.length&&console.info(`phone levels: ${a.size} meshes baked in the file - no simplifier`)}let i=p=>{let L=p;for(;L.parent;)L=L.parent;return L},d=async p=>{if(!p.isMesh)return;let L=p.geometry.userData&&p.geometry.userData.quant;if(L&&!p.geometry.userData.dequantized){p.geometry.userData.dequantized=!0;let oe=performance.now();for(let[fe,Q]of Object.entries(L)){let te=performance.now(),J=fe==="POSITION"?"position":fe==="TEXCOORD_0"?"uv":fe.startsWith("TEXCOORD_")?"uv"+fe.slice(9):fe.toLowerCase(),Y=p.geometry.attributes[J];if(!Y)continue;let ie=Y.isInterleavedBufferAttribute?Y.data.array:Y.array;if(!(ie instanceof Int16Array))continue;let de=Y.itemSize,ve=Y.count,ue=new Float32Array(ve*de),K=Y.isInterleavedBufferAttribute?Y.data.stride:de,re=Y.isInterleavedBufferAttribute?Y.offset:0,ce=Q.c,Me=Q.h.map(be=>be/32767);for(let be=0;be<ve;be+=16384){be&&await Yi();let We=Math.min(ve,be+16384);for(let Le=be,Ae=re+be*K;Le<We;Le++,Ae+=K)for(let ye=0;ye<de;ye++){let Te=ie[Ae+ye];ue[Le*de+ye]=ce[ye]+Me[ye]*(Te<-32767?-32767:Te)}}p.geometry.setAttribute(J,new we(ue,de)),He&&(_e.dequantDetail=_e.dequantDetail||[]).push([p.name,fe,+(performance.now()-te).toFixed(1),Y.isInterleavedBufferAttribute?"IL":"BA"])}let X=p.material?.name;if(X===le.materials.houseRoofBoards&&fd(p.geometry.attributes.position),X===le.materials.houseRoofBoards&&(Od(p.geometry),Wd(p.geometry)),(X===le.materials.houseRoofBoards||X===le.materials.houseRoofEdgeTrim||X?.startsWith(le.prefixes.housePlaster))&&Nd(p.geometry.attributes.position),X?.startsWith(le.prefixes.housePlaster)){let fe=np(p.geometry);He&&fe&&(_e.posts=fe),op(p.geometry,we)}let ee=performance.now();p.geometry.boundingBox=null,p.geometry.boundingSphere=null,p.geometry.attributes._tree_id||p.geometry.computeBoundingSphere(),He&&(_e.dequant=_e.dequant||[]).push([p.name,Math.round(performance.now()-oe),"sphere",Math.round(performance.now()-ee)])}if(p.material?.name?.endsWith(le.substrings.oil)){if(!Jo){p.visible=!1;return}p.geometry=p.material.name.includes(le.substrings.leaf)?Jo.leaf:Jo.wood;for(let oe=p;oe&&oe!==o;oe=oe.parent)oe.position.set(0,0,0),oe.quaternion.identity(),oe.scale.set(1,1,1),oe.updateMatrix();p.updateWorldMatrix(!0,!1)}if(p.name.includes(le.substrings.clothes)){let oe=p.geometry.attributes.normal;if(oe&&!(oe.array instanceof Float32Array)){let X=new Float32Array(oe.count*3);for(let ee=0;ee<oe.count;ee++)for(let fe=0;fe<3;fe++)X[ee*3+fe]=oe.getComponent(ee,fe);p.geometry.setAttribute("normal",new we(X,3))}}if(p.name.includes(le.substrings.bench)){p.position.set(26.8,p.position.y,-2.3),p.updateWorldMatrix(!0,!1),p.geometry.dispose();let oe=p.matrixWorld.elements,X=p.scale;p.geometry=nd(X,he,(ee,fe)=>it(oe[0]*ee/X.x+oe[8]*fe/X.z+oe[12],oe[2]*ee/X.x+oe[10]*fe/X.z+oe[14])-oe[13],t)}p.name.includes(le.substrings.clothes)&&Cp(p,it),p.material?.name===le.materials.pier&&(p.geometry.dispose(),p.geometry=Op(he)),p.material?.name===le.materials.boat&&(p.geometry.dispose(),p.geometry=Rp(he));let R=p.material,A=R&&(R.emissiveMap||R.map)||null;A&&(A.colorSpace=So,p.userData.uniformPlaster=!!R?.name?.startsWith(le.prefixes.housePlaster),R?.name?.startsWith(le.prefixes.housePart)&&(A.anisotropy=Math.min(8,ge.capabilities.getMaxAnisotropy()))),ao.has("warp")&&R?.name?.startsWith(le.prefixes.housePart)&&(p.userData.houseWarp=!0,p.updateWorldMatrix(!0,!1),p.geometry.boundingBox||p.geometry.computeBoundingBox(),as.union(p.geometry.boundingBox.clone().applyMatrix4(p.matrixWorld))),p.geometry.attributes.color_1&&(p.geometry.setAttribute("color",p.geometry.attributes.color_1),p.geometry.deleteAttribute("color_1"));let T=!!p.geometry.attributes.color,W=!!R?.name?.includes(le.substrings.bark),B=!!R?.name?.includes(le.substrings.leaf),N=!!R?.name?.endsWith(le.substrings.oil)&&(W||B);N&&B&&(A=null);let I=Object.keys(le.pictures).find(oe=>A?.name===le.pictures[oe]);I&&(A=Ym(I),A.anisotropy=Math.min(8,ge.capabilities.getMaxAnisotropy()));let O=B;if(!O&&R?.name?.includes(le.substrings.petal)){p.visible=!1;return}if(p.name===le.nodes.water){Kn=S2({renderer:ge,camera:me,scene:xe,memoryTier:he,time:yt.t,shadow:Ce,boatWaterline:sv,sun:ut,dev:He&&Se.get("wdev")?Se.get("wdev").split(","):[],ground:tt,seen:oe=>Fe.lakeSeen===!1||Ly(oe,!window.HOUSE_WALK?.ajar&&xr?.from(oe.position)?xr:null),mirror:{MIRROR:Wv,MIRROR_KEEP:rf,LOD:cl,knobs:Fe,applyBladeLod:Rl,skip:no,leaf:cs,holdFrame:()=>(Vc&1)===1,lods:_n||Xi}}),go=Kn.mesh,p.visible=!1,p.userData.replaced=!0;return}let C=new Ot({map:A,vertexColors:O||W?T:T&&!A,side:ct,fog:!0});C.name=R?.name||"",R?.name===le.materials.pier&&Pp(C,En.level),R?.userData.tint&&C.color.setRGB(...R.userData.tint);let U=R?.name===le.materials.housePaintRetint||R?.name===le.materials.houseRearDoor;if((U||R?.name?.startsWith(le.prefixes.houseWindow)&&p.geometry.attributes.position.count===4)&&(p.geometry.boundingBox||p.geometry.computeBoundingBox(),Gu(p.geometry.boundingBox,U)),(R?.name===le.materials.boat||R?.name===le.materials.rope)&&Hp(C,p,R.name===le.materials.rope),R?.name===le.materials.rope&&no.push(p),!A&&!T&&R&&C.color.copy(R.emissive&&R.emissive.getHex()?R.emissive:R.color),O&&(p.renderOrder=1),O&&(p.userData.treeCards=!0),W&&(p.userData.treeBark=!0),R?.name?.startsWith(le.prefixes.houseWindow)){p.geometry.boundingBox||p.geometry.computeBoundingBox();let oe=Fu(p.geometry.boundingBox);p.geometry.attributes.position.count>4&&(C.polygonOffset=!0,C.polygonOffsetFactor=1,C.polygonOffsetUnits=0,p.renderOrder=.5),C.onBeforeCompile=X=>{X.uniforms.uWindowSky=Nc,X.uniforms.uSkyShift=Yt.shift,X.uniforms.uSkyNear=Yt.near,X.uniforms.uVisibleSun=us,X.uniforms.uVisibleSunOn=Qc;let ee=xi.materials[R.name]||{reflection:1,blur:1};X.uniforms.uGlazing={value:new Ee(ee.reflection,ee.blur)},X.uniforms.uRoomPaint=ml,X.uniforms.uWoodTile=ft,X.uniforms.uDrape={value:oe},X.uniforms.uRoomSettings={value:new Ee(ee.interior||0,ee.roomVariation||0)},X.uniforms.uBlindOpening={value:ee.blindOpening||0},X.uniforms.uFrontDaylight={value:ee.frontDaylight||0},X.uniforms.uRoomSun=ut,X.uniforms.uFrontGlazing={value:ee.frontGlazing||0},X.uniforms.uSideCurtains={value:ee.sideCurtains||0},X.uniforms.uGlazingLift={value:ee.lift||0},X.vertexShader=`varying vec3 vGlassWorld; varying vec3 vGlassNormal; varying vec2 vGlassUv;
`+X.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
          vGlassWorld = (modelMatrix * vec4(position, 1.0)).xyz;
          vGlassNormal = inverseTransformDirection(normalize(normalMatrix * normal), viewMatrix);
          vGlassUv = uv;`),X.fragmentShader=m1+Rs+qu+Dt+`float wcNoise(vec2 p){ vec2 i=floor(p), f=fract(p); f=f*f*(3.-2.*f); float a=fract(sin(dot(i,vec2(12.9898,78.233)))*43758.5453), b=fract(sin(dot(i+vec2(1.,0.),vec2(12.9898,78.233)))*43758.5453), c=fract(sin(dot(i+vec2(0.,1.),vec2(12.9898,78.233)))*43758.5453), d=fract(sin(dot(i+vec2(1.,1.),vec2(12.9898,78.233)))*43758.5453); return mix(mix(a,b,f.x),mix(c,d,f.x),f.y); }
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
            ${Iu}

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
          #include <opaque_fragment>`)},C.customProgramCacheKey=()=>"painted-window-glass-v368d",Cr(C)}p.userData.uniformPlaster&&Bd(C,De,B0,ut,Ce,jt,Rt);let $=!!R?.name?.startsWith(le.prefixes.houseChimney),V=!!R?.name?.startsWith(le.prefixes.houseFlashing);if($){p.geometry.dispose();let oe=R0(h,"chimneys",he);Sa.value=oe?1:0,p.geometry=oe||L1(he)}($||V)&&gd(C,De,ut,Ce,jt,Rt,V);let H=p.name.includes(le.substrings.bench);H&&ad(C,ut,Ce,jt,Rt);let D=!!R?.name?.startsWith(le.prefixes.houseGarden);if(D&&si(C,ut,Ce,jt,Rt,null,R.name===le.materials.doorStep),R?.name?.startsWith(le.materials.houseSillFlowers)&&(p.visible=!1,p.userData.replaced=!0),p.material=C,p.userData.basic=C,p.userData.oilTree=N,p.userData.keepPainted=D||H||$||V||p.userData.uniformPlaster||T&&!A||!N&&(W||B),ji.push(p),Td(p.name,R?.name)){if(p.castShadow=!(he&&(W||p.name.includes(le.substrings.clothes))),p.receiveShadow=!0,he&&(W||p.name.includes(le.substrings.clothes))&&no.push(p),he&&W&&(p.userData.lightenRatio=.1,p.userData.lightenError=.06),he&&p.name.includes(le.substrings.clothes)&&(p.userData.lightenRatio=.3),p.name.includes(le.substrings.house)?(j2(p,vo.pad,"house"),$e.addOccluder(p)):p.name.includes(le.substrings.bench)&&j2(p,vo.pad),p.name.includes(le.substrings.bench)){let oe=new j(1,0,0).transformDirection(p.matrixWorld),X=new j(0,0,1).transformDirection(p.matrixWorld),ee=p.geometry.boundingBox.getCenter(new j).applyMatrix4(p.matrixWorld),fe=p.geometry.attributes.position,Q=new j,te=-1e9;for(let Y=0;Y<fe.count;Y++)te=Math.max(te,Q.fromBufferAttribute(fe,Y).applyMatrix4(p.matrixWorld).y);let J=new Map;for(let Y=0;Y<fe.count;Y++){if(Q.fromBufferAttribute(fe,Y).applyMatrix4(p.matrixWorld),Q.y<te-.12)continue;let ie=Q.clone().sub(ee).dot(oe),de=Math.round(ie/.05),ve=J.get(de);(!ve||Q.y>ve.y)&&J.set(de,{a:de*.05,y:Q.y,f:Q.clone().sub(ee).dot(X)})}kc("setPerch",{c:ee,along:oe,front:X,bins:[...J.values()].sort((Y,ie)=>Y.a-ie.a)})}else p.name.includes(le.substrings.clothes)&&Ry(p,f2,e1);p.name.includes(le.substrings.bench)&&$e.addBench(p)}else p.receiveShadow=!0;if(N&&B&&(p.receiveShadow=!0),p.name===le.nodes.meadow||p.parent?.name===le.nodes.meadow){let oe=i(p).getObjectByName(le.nodes.meadowTable);if(!(oe&&(oe.geometry||oe.children[0]?.geometry))){console.warn("meadow repack: no WEB_meadow_table");return}return ph({o:p,mat:C,name:R?.name,table:oe,meshes:ji,homeInverse:r,groundY:it,ground:tt,footprint:Ye?.footprint,half:pl,maxWidth:Bv.value,knobs:Fe,rootQuant:qc,windify:sa,breathe:Yi,expanded:()=>{_e.meadow=performance.now()}})}if(p.name===le.nodes.meadowTable||p.parent?.name===le.nodes.meadowTable){p.visible=!1;return}if(p.parent&&p.parent.name===le.nodes.island&&A){if(tt){let oe=Y1(p,r,kn.island,En.level.value,tt.wear);if(tt.wear.stones?.length){let X=$1(tt.wear.stones);tt.uniforms.uWalkStones.value=X.texture,tt.uniforms.uWalkStoneBox.value.copy(X.box)}Ao(oe.material,ut,Ce,Rt,{leafy:!0,low:!0}),xe.add(oe),At.push(oe)}Ye&&Ye.sampleGround(p),vo.grid||setTimeout(()=>{vo.grid||Ay(p)},1500)}else if(p.name===le.nodes.tree||W){Nt.init(Jo.box),vo.trunk={x:rn[0]+.2,z:rn[2]+.03,r:u2,top:Nt.base+.55*Nt.height};let oe=Zl(p.geometry);sa(C,"tree",!1,[1,1,1],!1,!1,!1,oe);let X=new Ss({depthPacking:gs,side:ct});sa(X,"tree",!1,[1,1,1],!1,!1,!1,oe),X.customProgramCacheKey=()=>"wood-depth-v755";{let ee=C.onBeforeCompile;C.onBeforeCompile=fe=>{ee(fe),fe.uniforms.uBarkFlat=qy,fe.vertexShader=Py+fe.vertexShader.replace("#include <project_vertex>",Cy+"#include <project_vertex>"),fe.fragmentShader=`#define HAS_GIRTH
uniform vec3 uBarkFlat; varying float vGirth;
`+fe.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
 diffuseColor.rgb = mix(uBarkFlat, diffuseColor.rgb, smoothstep(0.012, 0.035, vGirth));`)}}p.customDepthMaterial=X}else if(O){let oe=Zl(p.geometry);sa(C,"tree",Yl(p.geometry,"_leaf_pivot"),[1,1,1],!1,!1,!1,oe);let X=C.onBeforeCompile;if(C.onBeforeCompile=ee=>{X(ee),N&&Km(ee,{volume:Oy,sun:ut,live:Rt,points:he,read:jt,asked:Cn})},N){let ee=new Ss({depthPacking:gs,side:ct});sa(ee,"tree",Yl(p.geometry,"_leaf_pivot"),[1,1,1],!1,!1,!1,oe),ee.customProgramCacheKey=()=>"leaf-depth-"+p.name,p.customDepthMaterial=ee}C.customProgramCacheKey=()=>"treecards-"+p.name,console.log(`tree cards: ${p.geometry.attributes.position.count} verts, tint ${T?"COLOR_0":"none"}, canopy ${Nt.height.toFixed(1)} m x ${Nt.uWidth.value.toFixed(1)} m`)}else p.name.includes(le.substrings.clothes)&&(Tu(C),Ue.pending=p);let F=T&&!A&&!D&&!(R?.name||"").startsWith(le.prefixes.housePart),Z=p.userData.uniformPlaster||$||V||H||D||O||F;Z||Ao(C,ut,Ce,Rt,{wind:p.name===le.nodes.tree||W,turf:p.parent?.name===le.nodes.island,glass:!!R?.name?.startsWith(le.prefixes.houseWindow),roof:R?.name===le.materials.roofPaint1||R?.name===le.materials.roofPaint2,bark:W,soft:p.name.includes(le.substrings.clothes),stiff:he&&p.name.includes(le.substrings.clothes),skim:R?.name===le.materials.boat||R?.name===le.materials.pier,returns:R?.name===le.materials.houseEavesFront,trim:R?.name===le.materials.houseRoofEdgeTrim,houseCentre:new j(...B0.center),ground:p.parent?.name===le.nodes.island?tt:null,bank:{level:En.level,time:yt.t},sward:he,breeze:yt}),p.userData.keepPainted=!0,p.userData.shadowRole={material:R?.name,cast:p.castShadow,receive:p.receiveShadow,response:O?"translucent canopy":F?"meadow":Z?"authored sun/fill":"shared sun/fill"};let ne=p.geometry.userData.lod&&a.get(p.geometry.userData.lod.id),ae=p.userData.uniformPlaster?"walls":R?.name===le.materials.roofPaint1?"roof":null;if(ae){s[ae]=p;let oe=p.geometry.attributes.position;for(let X of new Set([p.geometry.index,ne?.near,ne?.far]))X?.array&&mu(X.array,ee=>oe.getZ(ee)+3.52)}uu(s.roof,s.walls),R?.name===le.materials.ground&&C.side===ct&&(C.side=lf,C.shadowSide=ct,du(p,C,De)),ne&&_n?ne.near?p.userData.lodPending={near:ne.near,far:ne.far||null,fine:ne.fine}:ne.far&&(p.userData.lod={near:p.geometry.index,far:ne.far,on:"near"},_n.add(p)):Qo&&!ne&&!F&&!O&&p.geometry.index&&p.geometry.index.count>=wc*3&&Qo.push(p),gr&&!F&&!O&&p!==Ue.pending&&p.geometry.index&&p.geometry.index.count>=wc*3&&gr.push(p)},x=await or(Fy,"the crown's wood");x&&await No.ready,Jo=x&&Wm(Nm(No,x),{keep:he?p0(ge)?Be.keep:Be.least:1,phone:he});let h=await Promise.race([T0(),new Promise(p=>setTimeout(()=>p(null),4e3))]),c=[];o.traverse(p=>{p.isMesh&&c.push(p)});let u=[],l=performance.now();for(let p=0;p<c.length;p++){let L=c[p];performance.now()-l>4&&(Et({type:"stage",stage:"building",frac:p/c.length}),await $n(),l=performance.now()),Uc=performance.now();let R=performance.now();await d(L),He&&u.push([L.name,Math.round(performance.now()-R)])}He&&(_e.visits=u.sort((p,L)=>L[1]-p[1]).slice(0,8)),_e.visited=performance.now(),xe.add(o),At.push(o),Ie.doors=(()=>{let p=o.getObjectByName(le.nodes.house);return p?Lo.map(L=>p.localToWorld(new j(...L.at))):[]})(),n&&(Ie.view=W2(n,Tt)),Ie.door=Ie.doors[0]||null;{let p=o.getObjectByName(le.nodes.house);if(p){p.updateWorldMatrix(!0,!1);let L=p.matrixWorld.clone().invert(),R=new j;Xt.setKeepOut((A,T)=>(R.set(A,p.matrixWorld.elements[13],T).applyMatrix4(L),R.x>-5.3&&R.x<8.32&&R.z>-8.18&&R.z<1.16))}}Yh(Ie,{phone:Wy,still:Se.has("capture"),off:Se.has("nohouse"),plain:fl,ktx2Code:()=>al?Promise.resolve():Bc(),decodeWorkers:Yy,letGo:()=>Oo.releaseMovement(),withTextures:async()=>new Ts().setMeshoptDecoder(No).setKTX2Loader(await vv(al||Bc())),room:()=>({yieldTask:$n,THREE:De,scene:xe,still:Ht,levelsWorker:Se.has("nolevels")?null:new URL("./simplify-worker.js?v="+xo,import.meta.url).href,root:o,collide:vo,memoryTier:he,lookat:sl,pose:Se.get("interior"),renderer:ge,camera:me,fly:Ct,clipAlso:[le.nodes.meadow,le.nodes.island],roof:{box:as,names:le}})}),(Se.has("interior")||He&&Se.has("scroll"))&&Ie.load();let v=()=>{--Gc===0&&No.useWorkers?.(0),fa&&fa.dispose()},S=async()=>{let p=R=>Et({type:"stage",stage:"warming",frac:R}),L;for(let R=0;R<2;R++)try{p(.035),L=await(Zi||(ua||Iv()).then(A=>ev(A,gl)));break}catch(A){console.warn("meadow load",A),await Promise.allSettled([Is(Fv.abs),Is(cv)])}finally{Zi=ua=null}if(v(),!L){Xh("The meadow could not load.");return}{p(.09);let R=L.scene;L=null,R.userData.terrainProfile!==ma.version&&console.warn("meadow: terrain profile "+R.userData.terrainProfile+" vs the core's "+ma.version);let A=[];R.traverse(T=>{T.isMesh&&A.push(T)});for(let T of A)await Yi(),await d(T);if(p(.19),Ye&&Ye.clearMeadow(R,au),Nr(R,new Set),sn.length&&!Se.has("capture")){R.updateMatrixWorld(!0);let T=sn[0].mesh,W=su().filter(B=>B!==T.material).map(B=>hu(T,B));await Vs(De,ge,xe,R,W,"meadow",null,B=>p(.19+.19*B)).catch(B=>console.warn("meadow staging",B)),_u(R)}xe.add(R),At.push(R),_e.meadowReady=performance.now(),eu().then(T=>{T&&console.info(`cache: ${T} old world file${T>1?"s":""} removed`)})}};{let p=null,L=null;if(o.traverse(A=>{A.isMesh&&A.userData.treeBark&&(p=A),A.isMesh&&A.userData.treeCards&&(L=A)}),L&&Jo){let A=zm(L.geometry,"_leaf_seed");he&&p0(ge)?ll=Qm(L):Dv=qm(L),cs.attach(L,T=>A.getX(T),!0,ll)}p&&Jo&&(p.userData.lod={near:p.geometry.index,far:Jo.far,on:"near"},Sn.add(p),Ec(p,Jo.far));let R=p&&await or(Iy,"the tree's foot");if(R&&(await No.ready,Q2=N1(p,H1(No,R),he)),p&&!p.castShadow){let A=Ou(p.geometry.attributes.position,[31.38,A1+.5,-3.01],10.5);A&&(xe.add(A),no.push(A))}}_e.twigs=performance.now(),await $n();let y=R1(o,le);if(y){if(ao.has("warp"))for(let p of y.spots)p.add(Ov(p,as));kc("setRoof",y.spots,y.yaw)}o.traverse(p=>{p.isMesh&&p.material?.name===le.materials.chimneyFlue&&(p.material.color.setHex(1971729),Sa.value&&(p.visible=!1))});{let p=o.getObjectByName(le.nodes.house),L=null;if(o.traverse(R=>{R.isMesh&&R.material?.name===le.materials.doorStep&&(L=R)}),p){p.updateWorldMatrix(!0,!1);let R,A,T=[];p.traverse(D=>{D.material?.name?.startsWith(le.prefixes.houseWindow)&&D.geometry.attributes.position.count===4&&T.push(D),D.material?.name===le.materials.houseRearDoor&&(R=D),D.material?.name===le.materials.housePaintRetint&&(A=D)}),yh(o,le,p);{let D=Se.get("plinth")==="1"&&R0(h,"plinth"),F=s.walls;if(D&&F){let Z=new Re(D,F.material);Z.name="shell_plinth",Z.castShadow=Z.receiveShadow=!0,Z.userData.houseWarp=!0,Z.userData.keepPainted=!0,Z.userData.uniformPlaster=!0,p.add(Z)}}let W=hd(),B=Ki=zu();for(let D of[W,B])si(D.material,ut,Ce,jt,Rt,null,D===B),D.userData.houseWarp=!0,D.castShadow=!0,D.userData.keepPainted=!0,p.add(D),Sn.add(D);W.userData.seenThrough=()=>!!window.HOUSE_WALK?.ajar,vd(W.material);let N=D=>Ao(D,ut,Ce,Rt);await Promise.race([k0(),new Promise(D=>setTimeout(D,4e3))]),qd(De,N,p,T,!0,!he);{let D=p.getObjectByName("window_beads");D&&Ia(D.geometry)}Id(p,N,!he).then(D=>{for(let F of D)Mc?.(F)}),await Promise.race([El(),new Promise(D=>setTimeout(D,4e3))]),[A,R].forEach((D,F)=>{if(D)for(let Z of Zd(D,Lo[F],N,p,{uWindowSky:Nc,uSkyShift:Yt.shift,uSkyNear:Yt.near}))la?.add(Z)});let{w:I,d:O}=Os,C=p.localToWorld(new j(Os.x,0,Os.z)),U=new j(1,0,0).transformDirection(p.matrixWorld),$=new j(0,0,1).transformDirection(p.matrixWorld),V=new Ee(U.x,U.z).normalize();Ho.c.value.set(C.x,C.z,V.x,V.y),Ho.half.value.set(I/2+.06,O/2+.06),tt&&(tt.uniforms.uStoneFrame.value.copy(Ho.c.value),tt.uniforms.uStoneHalf.value.set(I/2,O/2));let H=p.localToWorld(new j((Tt.x[0]+Tt.x[1])/2,0,(Tt.z[0]+Tt.z[1])/2));Ho.hc.value.set(H.x,H.z,V.x,V.y),Ho.hh.value.set((Tt.x[1]-Tt.x[0])/2-.42,(Tt.z[1]-Tt.z[0])/2-.42),tt&&(tt.uniforms.uHomeFrame.value.copy(Ho.hc.value),tt.uniforms.uHomeHalf.value.copy(Ho.hh.value)),L&&tp({planks:L,house:p,slab:{w:I,d:O,at:C,x:U,z:$},light:D=>si(D,ut,Ce,jt,Rt),rear:Lo.find(D=>D.tint&&D.frame===le.materials.doorStep)})}}He&&console.info("shadow audit "+JSON.stringify(ji.map(p=>({name:p.name,...p.userData.shadowRole,movingDepth:!!p.customDepthMaterial}))));{let p=o.getObjectByName(le.nodes.island),L=new et().setFromObject(p||o);Mt.init(L)}if(window.S=xe,window.RENDERER=ge,window.CAM=me,window.CTRL=Jc,window.PHYS={Wind:ls,Grass:Mt,Tree:Nt,Cloth:Ue,Part:da},Vv(!0),_e.halve0=performance.now(),he){let p=[];Bl(xe,L=>p.push(L),wr);for(let L of p)$s(L,1024)&&await Yi()}_e.halve=performance.now();let w=Qo&&Qo.length?F2(xe,Qo):[],f=gr&&gr.length?$i(gr):null,g=p=>!!p.material?.name?.includes(le.substrings.bark),m=p=>!!p.userData.sashRanges||(p.name===le.nodes.island||p.parent?.name===le.nodes.island)&&!p.userData.lod?.far||!!p.geometry.attributes._leaf_pivot||!!p.geometry.attributes._root3q||p===Ue.mesh||p===Ue.pending;if(_n&&zn&&!Se.has("fulldetail")){ts=Sc(es(xe,1500,m));for(let{o:p}of ts)(g(p)||p.name===le.nodes.island||p.parent?.name===le.nodes.island)&&(p.userData.keepThin=0)}let b=p=>!(p.userData.sashRanges||p.userData.lod||p.userData.within||Xa(p,le)>.25||p.name.includes(le.substrings.bench)||["_leaf_pivot","_root3q","_flower_root"].some(L=>p.geometry.attributes[L])||p===Ue.mesh||p===Ue.pending),_=Xi?$i(es(xe,yc,p=>!b(p))):null;Fc=cu(ji,le),Ic=[...Fc],Ki&&(Ki.geometry.computeBoundingBox(),Ic.push({mesh:Ki,drift:.35}));{let p=o.getObjectByName(le.nodes.house);p&&(p.updateWorldMatrix(!0,!1),xr=Hs(p.matrixWorld))}xe.traverse(p=>{let L=Xa(p,le);L&&Ht.add(p,L)});let E=Nr(xe,new Set([(Ue.mesh||Ue.pending)&&(Ue.mesh||Ue.pending).geometry,...w.map(p=>p.geometry)]));if(console.info(`memory: ${(E/1048576).toFixed(0)} MB of CPU geometry copies released after upload`),_e.release=performance.now(),ao.has("warp")){let p=as,L={uHB0:{value:p.min.clone()},uHB1:{value:p.max.clone()}},R=T=>{Object.assign(T.uniforms,L);let W=/uniform mat4 uShMatrix/.test(T.vertexShader)&&/vShCoord\s*=/.test(T.vertexShader);T.vertexShader=`uniform vec3 uHB0, uHB1;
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
            transformed += inverse(mat3(modelMatrix)) * d;${W?`
            vShCoord += uShMatrix * vec4(d, 0.);   // (the lookup is affine in the point)
`:""} }
          #include <project_vertex>`)},A=T=>{if(T.userData.warped)return;T.userData.warped=!0;let W=T.onBeforeCompile,B=T.customProgramCacheKey.bind(T);T.onBeforeCompile=(N,I)=>{W&&W(N,I),R(N)},T.customProgramCacheKey=()=>B()+"-warp",T.needsUpdate=!0};Mc=T=>{if(!(!T.isMesh||!T.userData.houseWarp)){for(let W of Array.isArray(T.material)?T.material:[T.material])A(W);T.castShadow&&(T.customDepthMaterial?A(T.customDepthMaterial):(T.customDepthMaterial=new Ss({depthPacking:gs}),A(T.customDepthMaterial),T.userData.shadowStatic=!0))}},xe.traverse(Mc)}if(Se.get("lip")==="1"){let p=Uh(kn.island,En.level.value);xe.add(p),At.push(p)}let M=Q2;M&&(xe.add(M),At.push(M),Ht.add(M,1),Sn.add(M));let z=null,k=null;if(tt&&ao.has("grass")){let p=Z1(it,Mt,r,Ye?.footprint,kn.island);if(Ao(p.material,ut,Ce,Rt,{leafy:!0}),xe.add(p),At.push(p),Ht.add(p,Xa(p,le)),k=Pe(()=>import("./walk-plants-FU7QAFKF.js"),"the grass along the walk",3).catch(L=>(console.warn("the grass along the walk did not load",L),null)),Se.get("turf")!=="0"){let L=tt.uniforms.uGroundBox.value;ca=a2(he?"phone":"desk",{...tt.uniforms,...da.uniforms,uGardenBrush:nn(),uTurfSun:ut,uWt:yt.t,uWindMean:yt.spd,uGustDir:yt.gust,uGrassLean:Mt.uLean,uGrassFlut:Mt.uFlut,uGrassTex:Mt.uTex,uGrassMin:Mt.uMin,uGrassSize:Mt.uSize,uShMatrix:Ce.matrix,uShMap:Ce.map,uShNear:Ce.near,uShSize:Ce.size,uShOn:Ce.on,uShLite:Ce.lite},r2(L,it,(R,A)=>Ps(R,A,r,Ye?.footprint)),L),xe.add(ca.group),At.push(ca.group),He&&(window.TURF=ca)}r&&(z=Pe(()=>import("./door-corner-32UF45NU.js"),"the flowers by the door",3).catch(L=>(console.warn("the flowers by the door did not load",L),null)));{let L=j1(it,En.level.value,(R,A,T)=>Ps(R,A,r,Ye?.footprint)<T,he,Ye?.SEAT);Ao(L.material,ut,Ce,Rt),xe.add(L),At.push(L),Ht.add(L,.05),he&&no.push(L)}{let L=bm(it,{level:En.level,time:yt.t},he);Ao(L.material,ut,Ce,Rt,{leafy:!0}),xe.add(L),At.push(L),L.userData.lod={near:L.geometry.index,far:new we(new L.geometry.index.array.constructor(0),1),on:"near"},ns.add(L),no.push(L);let R=Sm(it,{level:En.level},he);R.userData.lod={near:R.geometry.index,far:L.userData.lod.far,on:"near"},xe.add(R),At.push(R),ns.add(R),no.push(R)}}(async()=>{Et({type:"stage",stage:"warming"});let p=Promise.resolve(null);Ye&&(p=Ye.build().catch(H=>(console.error("station failed",H),null)));let L=()=>(_n&&!Se.has("fulldetail")?Gp(xe):[]).filter(H=>I0(H,me.position,.5*ge.domElement.height*Math.abs(me.projectionMatrix.elements[5])));Sn.update(me),nl.update(me),ns.update(me);try{kt.prepare(xe,me,Al(De,xe,me,{without:L()}).now.filter(H=>H!==Xt.insects.mesh&&H!==Xt.insects.wings),Dl(ge,xe,Xn.light)).then(()=>{_e.ahead=performance.now()},H=>console.warn("shaders ahead",H))}catch(H){console.warn("shaders ahead",H)}_e.askedAhead=performance.now();let R=z?.then(H=>{if(!H)return null;let D=H.doorCorner(r,it,he,()=>!!window.HOUSE_WALK?.ajar),[F]=D.meshes;return sa(F.material,"cut"),{cut:H,corner:D,drifts:H.meadowDrifts(it,F.material,{light:he,local:r,camp:Ye?.footprint,walk:tt.wear})}});R?.catch(()=>{});try{await S()}catch(H){console.error("meadow",H),bn("The meadow could not load.");return}{let H=await or(k,"the grass along the walk");H&&(M&&H.dampRoots(M,it),[r&&H.wallFoot(it,Mt,r,he,!0,Xf.map(F=>F.foot)),M&&H.rootGrass(M,it,Mt,he),Ye&&H.campGrass((F,Z)=>Ye?.ground(F,Z)??it(F,Z),Mt,he,tt&&{image:tt.tex.image,box:tt.uniforms.uGroundBox.value})].forEach((F,Z)=>{F&&(Ao(F.material,ut,Ce,Rt,{turf:!0}),xe.add(F),At.push(F),nl.add(F),Ht.add(F,Xa(F,le)),he&&Z&&no.push(F))}));for(let D of H?[H.lipGrass]:[]){let F=D(it,Mt,tt.wear,(Z,ne,ae)=>Ps(Z,ne,r,Ye?.footprint)<ae,he);Ao(F.material,ut,Ce,Rt,{turf:!0}),xe.add(F),At.push(F),Ht.add(F,.2),no.push(F)}}let A=await or(R,"the flowers by the door");if(jn=A?.cut){tl=A.corner;let[H]=tl.meshes;xe.add(H),At.push(H),He&&(window.CORNER=tl),ol=A.drifts;let[D]=ol.meshes;xe.add(D),At.push(D),He&&Object.assign(window,{DRIFTS:ol,FLOWERS:jn.flowersStanding}),await Promise.race([Pe(()=>import("./perches-EMN67QHF.js"),"where a butterfly sits").then(F=>F.flowersFor(Xt,jn.flowersStanding(),Mt,yt.t,yt.gust)).catch(F=>console.warn("no bee sits on the flowers",F)),new Promise(F=>setTimeout(F,1500))])}let T=await p;Ye&&T&&(Sn.add(Ye.picnic),Sn.add(Ye.seat)),await $n(),Sn.update(me),nl.update(me),ns.update(me);let W=L(),B=Al(De,xe,me,{hides:xr?.from(me.position)?(H,D)=>!D.userData.houseWarp&&xr.hides(H):null,boxes:H=>Ht.boxesNow(H),without:W});try{await kt.prepare(xe,me,B.now,Dl(ge,xe,Xn.light))}catch(H){console.warn("compileAsync",H)}_e.compiled=performance.now();let N=[];if(Bl(xe,H=>{!H.isDataTexture&&!H.isVideoTexture&&!H.isCubeTexture&&H.version&&H.image?.width&&H.image?.height&&H.image.complete!==!1&&N.push(H)}),await xu(ge,N,H=>Et({type:"stage",stage:"warming",frac:.415+.15*H})),_e.uploaded=performance.now(),_e.programs=await wu(ge,$n),_e.bindings=performance.now(),!Se.has("capture")){let H=c.filter(D=>D.visible&&!D.isSkinnedMesh&&!D.geometry.userData.dynamic&&!Array.isArray(D.material)&&D.geometry.attributes.position?.count>=16e3);if(H.length){let D=F=>Et({type:"stage",stage:"warming",frac:.565+.185*F});await Vs(De,ge,xe,new Jn,H,"island",null,D).catch(F=>console.warn("island staging",F))}}_e.staged=performance.now(),Et({type:"stage",stage:"warming",frac:.75}),document.hidden||await new Promise(H=>requestAnimationFrame(H));let I=performance.now();af(),_e.warm=[Math.round(performance.now()-I)],Et({type:"stage",stage:"warming",frac:.94});let O=gu(ge.getContext());if(Ue.pending){let H=Ue.pending,D=await Ue.prepare(H);Ue.pending=null,xe.add(D),At.push(D),D.receiveShadow=!0,D.castShadow=!he,he&&(no.push(D),H.castShadow=!0),la&&(D.userData.lod.fine=Ue.levels),Se.has("fulldetail")||(la||Tv).add(D);let F=Wu(ne=>Ao(ne,ut,Ce,Rt));if(await kt.prepare(xe,me,[F]),xe.add(F),At.push(F),Sn.add(F),he&&(F.castShadow=!1,no.push(F)),he){let ne=Pu(D);xe.add(ne),no.push(ne)}let Z=H.userData.lodPending;if(Z&&_n){H.userData.lodPending=null;for(let ae of["near","far"])Z[ae]&&(Z[ae]=Ue.posts(Z[ae]));let ne=Se.has("fulldetail")?null:Z.fine?.map(({error:ae,index:oe})=>({error:ae,index:Ue.posts(oe)}));H.userData.lod={near:Z.near,far:Z.far,on:"near",...ne&&{fine:ne}},H.geometry.setIndex(Z.near),_n.add(H),ne&&la?.add(H)}}await O,Et({type:"stage",stage:"warming",frac:1}),await $n(),_e.warmed=performance.now(),Hl(xe,ge,wr),setTimeout(()=>Hl(xe,ge,wr),15e3),_e.ready=performance.now(),setTimeout(()=>Qu(ge,co?512:1024).catch(H=>console.warn("the bark",H)).then(()=>(_e.bark=performance.now(),Xt.sow().then(H=>yu(ge,[...B.later,H].filter(Boolean),D=>kt.prepareOne(D,xe,me))))).then(H=>{_e.allPrograms=[H,performance.now()]},H=>console.warn("later shaders",H)).then(()=>W.length&&Vs(De,ge,xe,new Jn,W,"far off")).then(()=>nm(ge,co?512:1024)).catch(H=>console.warn("the close tiles",H)).then(()=>{_e.tiles=performance.now()}),250),!Se.has("capture")&&!navigator.connection?.saveData&&setTimeout(()=>{let H=document.querySelector("meta[name=rooms]")?.getAttribute("content");H&&!Se.has("src")&&document.head.append(Object.assign(document.createElement("link"),{rel:"modulepreload",href:H,fetchPriority:"low"}))},4e3),Ye&&Ye.layout&&kc("setCamp",Ye.SEAT,Ye.layout),Dy(),Ye&&T&&Pe(()=>import("./host-YBTHAROL.js"),"the fishing seat").then(({createSeat:H})=>{lt=H({renderer:ge,camera:me,scene:xe,station:Ye,sea:go,pano:Yt.panoTex,warm:D=>kt.prepare(xe,me,D),hours:()=>yo,moving:Lv,lens:(D,F,Z)=>{ef.hold=1-D,me.near=1.5+(Z-1.5)*D,me.fov=Ct.fov0+(F-Ct.fov0)*D,dl()},onChange:D=>{Xt.setQuiet(D),D?Oo.releaseMovement():Oo.syncFromCamera()}}),lt&&no.push(lt.root),He&&(window.FISHSEAT=lt),lt&&Se.get("fish")==="seat"&&lt.sit()}).catch(H=>console.warn("the fishing seat did not load",H)),Ye&&He&&(window.STATION=Ye);let C=(H,D)=>Math.round(_e[D]-_e[H]);console.info(`load: fetch ${C("t0","fetched")} ms, parse ${C("fetched","parsed")} ms, build ${C("parsed","visited")} ms, finish ${C("visited","ready")} ms (warm-up included)`),window.T_LOAD=_e,Pc=!!yr;let U=yr&&await pp(yr,{lookat:sl,house:Ie,hours:nf});Pc=!1;let $=document.getElementById("loading");if($.style.opacity=0,setTimeout(()=>$.remove(),700),Et({type:"ready"}),Gv.ready(),Sr.ready(),U&&yr.bench&&$e.sit(!0),He&&Se.get("off")){let H=new Set(Se.get("off").split(","));if(H.has("post")&&Uv(!1),H.has("mirror")&&(Fe.noMirror=!0),H.has("shadow")&&(ge.shadowMap.enabled=!1),H.has("meadow"))for(let{mesh:D}of sn)D.visible=!1;H.has("tree")&&xe.traverse(D=>{D.isMesh&&D.geometry.attributes._tree_id&&(D.visible=!1)}),H.has("water")&&go&&(go.visible=!1),console.info("off: "+[...H].join(", "))}if(f){for(let H of f)Ht.has(H.o)&&(H.corners=H.positions.slice());_e.lightenPending=!0,q2(f,{workerUrl:new URL("./simplify-worker.js?v="+xo,import.meta.url).href,ratio:0,later:rs.add,fine:{errors:Z2,moving:[Ue.mesh,Ue.pending]}}).then(H=>{_e.mirrorFar=H;for(let D of f)D.o.userData.lod&&(Xi.add(D.o,Z2.at(-1)),rs.add(()=>Rv.add(D.o))),D.corners&&(Ht.levelsOf(D.o,D.corners),D.corners=null);console.info("mirror levels (desktop): "+H.map(D=>`${D[0]} ${D[1]} -> ${D[2]}`).join("; ")+` in ${H[0]?H[0][3]:0} ms`)},H=>console.warn("mirror levels failed; the mirror keeps every triangle",H)).then(()=>{let H=$i(es(xe,yc,D=>!b(D)||_.some(F=>F.o===D)).filter(D=>D.geometry.attributes.position.array));return _c([..._,...H].map(D=>({...D,attributes:[]})),{errors:O2,workerUrl:new URL("./simplify-worker.js?v="+xo,import.meta.url).href,each:D=>{Ht.has(D.o)&&Ht.levelsOf(D.o,D.positions),D.o.userData.lod.fine&&Xi.add(D.o)}})}).then(H=>{_e.lake=H,console.info("the lake's levels (desktop): "+H.map(D=>D.join(" ")).join("; ")+` in ${H.ms} ms`)},H=>console.warn("no levels for the lake; it keeps every triangle",H)).finally(()=>{_e.lightenPending=!1})}let V=()=>{if(!ts)return;let H=es(xe,1500,D=>m(D)||ts.some(F=>F.o===D)).filter(D=>D.geometry.attributes.position.array);_c([...ts,...Sc(H)],{workerUrl:new URL("./simplify-worker.js?v="+xo,import.meta.url).href,each:D=>{D.o.userData.lod.fine&&rs.add(()=>la.add(D.o)),Ht.has(D.o)&&Ht.levelsOf(D.o,D.positions)}}).then(D=>{_e.eyeLevels=D,console.info("eye levels (phone): "+D.map(F=>F.join(" ")).join("; ")+` in ${D.ms} ms`)},D=>console.warn("no eye levels; the near ones stay",D))};if(Qo?.length||V(),Qo&&Qo.length){_e.lightenPending=!0;let H=(Ue.mesh||Ue.pending)&&(Ue.mesh||Ue.pending).geometry;I2(Qo,w,{workerUrl:new URL("./simplify-worker.js?v="+xo,import.meta.url).href,far:{ratio:.04,error:.4},keep:new Set([H])}).then(D=>{_e.lightened=D;for(let F of Qo)F.userData.lod&&(rs.add(()=>_n.add(F)),Ht.levelsOf(F));console.info("lightened (phone): "+D.map(F=>`${F[0]} ${F[1]} -> ${F[2]} near / ${F[3]} far tris`).join("; ")+` in ${D[0]?D[0][4]:0} ms`)},D=>{console.warn("lightening failed; the phone keeps every triangle",D),Nr(xe,new Set([(Ue.mesh||Ue.pending)&&(Ue.mesh||Ue.pending).geometry]))}).finally(()=>{_e.lightenPending=!1,_e.lighten=performance.now(),V()})}if(Wo.readyAt||(Wo.readyAt=performance.now()),he){let H=new It,D=new ze,F=new _o;Ue.seen=()=>{let Z=Ue.mesh;return!Z||Z.castShadow||!Z.visible?!!Z&&Z.castShadow:(Z.geometry.boundingSphere||Z.geometry.computeBoundingSphere(),F.copy(Z.geometry.boundingSphere).applyMatrix4(Z.matrixWorld),F.radius+=1,D.multiplyMatrices(me.projectionMatrix,me.matrixWorldInverse),H.setFromProjectionMatrix(D),H.intersectsSphere(F))}}Se.get("tier")==="phone"&&Po.wholeLadder()})()},e=>{Is(Dc),console.error("island_world.glb failed to parse",e),bn("The island could not load.")});var qv=!0,kt=x2({renderer:ge,samples:He&&+Se.get("msaa")||(he&&!Zc?4:2),halfKuwahara:!1,lean:he});xv=!0;vu(kt.target);Xt.overPost({renderer:ge,post:kt});He&&(window.POST=kt);var Gv=l2({renderer:ge,scene:xe,extraTextures:wr,build:xo,overlay:Se.has("stats"),tier:()=>({memory:he,touch:document.body.classList.contains("touch"),applied:Wo.applied,ladderOn:Wo.on}),load:()=>_e,targets:()=>{let e=ge.domElement,t=[{name:"canvas",w:e.width,h:e.height,bpp:8}];if(t.push(...kt.targets()),go){let o=go.getRenderTarget();t.push({name:"mirror",w:o.width,h:o.height,bpp:8})}return Xn.light&&Xn.light.shadow.map&&t.push({name:"shadow",w:Xn.light.shadow.mapSize.x,h:Xn.light.shadow.mapSize.y,bpp:8}),ss.cache&&t.push({name:"shadow cache",w:ss.cache.width,h:ss.cache.height,bpp:8}),t}});matchMedia("(prefers-reduced-motion: reduce)").matches&&(yt.on=!1);_v();function Uv(e){qv=e}var{SUN:Xn,placeSun:Qy,setLiveLight:Vv,updateShadowMapSize:Jy,updateShadowUniforms:ew}=L2({scene:xe,oilSun:ut,plasterLive:Rt,visibleSunOn:Qc,shadow:Ce,knobs:Fe}),ss=o1({renderer:ge,light:Xn.light,knobs:Fe,on:Ce.on,near:Ce.near,lite:Ce.lite.value>.5});He&&(window.SHADOW_CACHE=ss);{let e=ge.shadowMap,t=e.render,o=Nt,n=new Ee,r=o.uBranch.value.map(()=>new Ee);e.render=function(...s){if(!(he&&Fe.shadowHold&&Fe.shadowEveryFrame!==!0)||!this.autoUpdate&&!this.needsUpdate)return t.apply(this,s);let a=o.uFlutter.value,i=[Xe.heave.value,Xe.roll.value,Xe.pitch.value];n.copy(o.uTrunk.value),o.uTrunk.value.set(0,0),o.uBranch.value.forEach((d,x)=>{r[x].copy(d),d.set(0,0)}),o.uFlutter.value=0,Xe.heave.value=Xe.roll.value=Xe.pitch.value=0;try{return t.apply(this,s)}finally{o.uTrunk.value.copy(n),o.uBranch.value.forEach((d,x)=>d.copy(r[x])),o.uFlutter.value=a,[Xe.heave.value,Xe.roll.value,Xe.pitch.value]=i}}}if(He){let{installDevPanel:e}=await import("./dev-panel-STLPR57B.js");await e({Vector3:j,MathUtils:fo,camera:me,FLY:Ct,setCamMode:Sv,restoreHero:tf,LOOKAT:sl,HOME_DROP:yv,postMat:kt.material,Wind:ls,WIND:yt,placeSun:Qy,HORIZON:ef,applyHorizon:dl,COLLIDE:vo,groundY:it,windowVariants:xi,TERRAIN_PROFILE:ma,setPainterly:Uv,setLiveLight:Vv,VISIBLE_SUN:us,BUILD:xo})}var tw=document.getElementById("fps"),Tc=0,Rc=performance.now(),vr=performance.now(),hr=0,os=0,ia=co;for(let e of["pointerdown","pointermove","touchstart","keydown","wheel"])addEventListener(e,()=>{vr=performance.now()},{passive:!0});var tv=0,Qi=performance.now(),Ac=new j;function $v(){if(!Ie.door||Ie.state==="ready"||Ie.pending||Se.has("nohouse"))return;me.getWorldDirection(Ac);let e=!1;for(let t of Ie.doors){let o=t.x-me.position.x,n=t.z-me.position.z,r=Math.hypot(o,n);r>30||Math.abs(me.position.y-t.y)>3||(Ie.state==="idle"&&r<20&&Ie.prefetch(),r<4.5&&o*Ac.x+n*Ac.z>.35*r&&(e=!0))}Ie.byDoor=e,e?Vo().show(Ie.state==="failed"?"try again":c1.in,()=>{Ct.on||Sv("fly"),Oo.releaseMovement(),Ie.pending=!0,Vo().show("0%",null),Ie.state==="failed"&&(Ie.state="idle"),Ie.load()}):Vo().hide()}var Ji=bu(ge.getContext()),ov={position:new j,rotation:new Wt,projection:new ze,w:0,h:0,remember(){this.position.copy(me.position),this.rotation.copy(me.quaternion),this.projection.copy(me.projectionMatrix),this.w=ge.domElement.width,this.h=ge.domElement.height},unchanged(){return this.w===ge.domElement.width&&this.h===ge.domElement.height&&this.position.distanceToSquared(me.position)<1e-8&&1-Math.abs(this.rotation.dot(me.quaternion))<1e-10&&this.projection.equals(me.projectionMatrix)}};ge.setAnimationLoop(Su(e=>{if(!_e.ready||Pc)return;let t=window.SCROLL;if(t?.busy&&(vr=performance.now(),t.inside)){os=hr=0,Qi=vr,t.frame(e);return}let o=Ji.ready(),n=performance.now(),r=Ie.pending&&Ie.state==="loading";if(r&&(Vo().show(Math.min(99,Math.round(100*Ie.progress))+"%",null),(!o||!Po.resizePending)&&ov.unchanged()&&(Ji.slow||Ie.view?.covered(me)))){os=hr=0,Qi=n;return}(Oo.active()||lt&&lt.moving)&&(vr=n);let s=!(lt&&lt.busy)&&!yo?.busy&&!il?.day.on&&n-vr>(ia?2e4:2e3),a=Fe.dragFps!==!1&&n-vr<400,d=s&&window.HOUSE_WALK?.cat?.inAction()?ia?1e3/30:1e3/60:ia?1e3/20:1e3/30,x=r?1e3/12:s?d:ia&&!a?1e3/30:0;if(He&&(window.__rest={idle:s,minInterval:x,sinceInput:Math.round(n-vr),touch:ia}),e>0||(e=n),x||(hr=0),x){if(e<hr-4)return;hr=e-hr>x?e+x:hr+x}let h=performance.now(),c=os?e-os:h-Qi;os=e;let u=c/1e3,l=Math.min(u,1/15),v=Math.min(u,.1);Wo.on&&Wo.readyAt&&h-Wo.readyAt>3e3&&!s&&!r&&Po.tierStep(c,h,ia?40:20),Wo.readyAt&&Gv.frame(c),Qi=h,yt.on&&(tv+=l,ls.step(l),Mt.step(l),Nt.step(l),Ue.step(l)),yt.t.value=tv,Yt.update(v),Xt.parts.flock.others=$e.state!=="free"||!!yo?.busy,Xt.update(v),is?.update(v),o&&jv(),lt&&lt.busy?lt.tick(v):(Ct.on?Mv(v):kv(v),$v(),$e.tick(v)),Cc.step(),yo?.tick(v),il?.tick(v,$e.place?$e.state:"free");{let S=is?.footing;S?da.tread("finch",S[0],S[2],.25,1.1):da.lift("finch")}da.update(me.position,h/1e3),h-Rc>=500&&(tw.textContent=`${Math.round(Tc*1e3/(h-Rc))} fps \xB7 wind ${ls.U.toFixed(1)} m/s`,Tc=0,Rc=h),!Ct.on&&!(lt&&lt.busy)&&(Jc.update(),Ev(null)),lt&&lt.near(me.position),Ny(),o&&(Tc++,af(e),t?.busy&&t.after(l),Ie.state==="loading"||Ie.state==="idle"&&Ie.byDoor?(ov.remember(),Ji.submitted()):Ji.clear())}));var el=!0,nv=-1,rv=0,Vc=0;function jv(){Po.resizeForFrame()&&(me.aspect=innerWidth/innerHeight,Ct.fov0=bv(me.aspect),lt?.busy||(me.fov=Ct.fov0),dl(),$e.refit())}function af(e=performance.now()){Po.resizePending&&jv(),window.HOUSE_WALK?.cat?.advance(e),Vc++,rs.look(me);let t=.5*ge.domElement.height*Math.abs(me.projectionMatrix.elements[5]),o=cs.update(Math.hypot(me.position.x-Nt.cx,me.position.z-Nt.cz),t);if(ll?.update(me,ge),cs.main(),Dv?.update(me),he){let a=_n.update(me),i=performance.now();(Fe.shadowHold&&Fe.shadowEveryFrame!==!0?a||ss.stats.away||Math.abs(o-nv)>.05||i-rv>4e3:Fe.shadowEveryFrame!==!1||(Vc&1)===1)&&(el=!0,nv=o,rv=i),ge.shadowMap.autoUpdate=!1,ge.shadowMap.needsUpdate=el,el=!1}Sn.update(me)&&(el=!0),Fe.eyeLevel!==!1&&(Rv||la)?.eye(me,t,Fe.eyePx),nl.update(me),ns.update(me),Tv.update(me),Fe.insectSight!==!1?Xt.insects.look(me):Xt.insects.show(),tl?.update(me,t),ol?.update(me,t),Kn&&(Kn.swell.want=$e.place?.swell&&($e.state==="seated"||$e.state==="in")?1:0),Kn&&Kn.updateCamera(me,En.level,lt?.busy,lt&&Ye.SEAT),Jy(),ew(),Bp(yt.t.value),cl.value=Fe.lodOff?0:1,Fe.mirrorKeep!==void 0&&(rf.value=Fe.mirrorKeep),Rl(me,1,cl.value>=.5,Fe.lodRangeOff),ca?.update(me,ge);let n=window.HOUSE_WALK,r=(n?n.byClosedWall:Ie.byDoor)&&Fe.doorView!==!1&&Ie.view,s=Fe.roomView!==!1&&n?.windows;n?.glass?.draw(me,Fe.glass!==!1);try{let a=Fe.sightLines===!1?null:Fc;r&&r.begin(me,go,sn,a),s&&s.begin(me,n.doors,ge.shadowMap,At,go,sn,Fe.roomInMirror?null:no,Fe.roomRanges!==!1,a,Ie.view,Fe.storeys!==!1?n.storeys:null),Fe.turfCut!==!1&&ca?.cut(gv(me)),qv?kt.render(xe,me,Fe):ge.render(xe,me)}finally{zy(),s&&s.end(),r&&r.end()}}window.RENDER_ONCE=af;He&&(window.BODIES=Ht);window.STEP=e=>{Ct.on?Mv(e):kv(e),$v()};window.HOUSE=Ie;av();
