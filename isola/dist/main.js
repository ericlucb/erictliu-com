import{a as rn,b as z1,c as L1,d as T1,e as R1,f as A1,i as D1,j as j1}from"./chunk-7CLOQU3Q.js";import{a as Bs,b as El,c as B1}from"./chunk-XEZVQF72.js";import{a as zs}from"./chunk-EPTKEVQR.js";import"./chunk-ZMGEGSCP.js";import{a as gl,b as er,c as jf}from"./chunk-W2QW5VA4.js";import{a as pt,b as tr,c as Kf,d as Xf,e as Yf}from"./chunk-FHT5FSEO.js";import{a as w1}from"./chunk-2XYARAY5.js";import{a as Vf,c as $f,d as k1,e as G1,g as $1}from"./chunk-Z5FLUZBM.js";import{A as U1,B as Os,D as V1,a as o1,b as ao,f as H1,h as N1,i as W1,k as O1,n as P1,o as C1,s as Dn,t as an,u as Hs,v as F1,w as I1,x as q1,y as Ws}from"./chunk-QNW7LMD6.js";import{b as wu,c as bu}from"./chunk-AAEIPFEF.js";import{a as wl}from"./chunk-7BJK746O.js";import{e as h1,f as nt,g as v1,h as x1,i as Ts,j as g1,k as y1}from"./chunk-NXZV3RCW.js";import{a as Wf,b as Of,c as Pf,d as Cf,e as Ff,f as If,g as qf,h as Gf,i as Uf,j as Rr,k as Ar,l as wa,m as s1,n as i1,o as l1,p as u1,q as m1,r as d1,s as Ls,v as p1,x as E1,y as M1,z as _l}from"./chunk-EROTSPHB.js";import{A as tu,B as ou,C as Ll,D as nu,E as ru,F as au,G as Gs,J as su,N as iu,O as lu,P as cu,R as fu,T as Hr,U as yu,V as Al,W as Vs,X as Dl,a as ft,b as n1,c as r1,d as An,e as Dr,f as Br,g as As,i as Ds,j as Ns,k as K1,l as X1,m as Ps,n as Cs,o as Y1,p as Fs,q as sn,r as Ml,s as Z1,t as kl,u as Is,v as qs,w as Q1,x as J1,y as zl,z as eu}from"./chunk-FOM2TA7F.js";import{a as zo,c as bs}from"./chunk-Z5SBSBY5.js";import{a as nn,b as Ms}from"./chunk-VEGBX3Z5.js";import{b as uu,d as mu,f as Us,g as du,h as pu,i as Tl,j as Rl,k as hu,l as vu,m as xu,n as gu}from"./chunk-S4TO55OX.js";import{a as Zf,b as Qf,c as Tr,d as ya,e as Jf,f as ks,g as e1,h as t1,i as yl,j as Lo,k as Tt,l as a1,m as Vo}from"./chunk-3HXOJCDH.js";import{a as b1,b as Rs,c as S1,f as Sl,j as _1}from"./chunk-OAPBGAHC.js";import{i as Es}from"./chunk-JGX6IF5S.js";import{a as $e,b as Rn,c as or,d as bl,e as c1,f as f1}from"./chunk-3U6JVE7L.js";import{b as Tn,c as zr,e as Lt,f as Lr,g as Ss,h as _s}from"./chunk-Y5GF4VMM.js";import{a as De}from"./chunk-ML3HZVJS.js";import{$ as vf,$a as ga,$b as Nf,Aa as at,B as Qt,Ca as Ot,D as Mr,Da as xa,E as Go,Ea as we,F as mf,Fa as gf,G as hs,Ga as dt,H as Uo,Ha as Ve,I as tn,Ia as Re,J as df,K as pf,Ka as yf,La as St,Ma as wf,Na as gs,Oa as bf,Pa as It,Q as hf,Qa as Eo,Ra as Sf,Rb as Af,Ta as _f,Tb as Df,Ua as ys,Va as ws,Wa as Jn,Wb as Bf,Xa as Ef,Ya as Mf,Yb as Hf,Za as Mo,_ as vs,_a as kf,aa as So,c as of,db as ko,e as nf,fa as xs,fb as zf,g as ct,ga as va,h as rf,i as af,ia as fo,ja as Me,l as sf,oa as ot,ob as Lf,p as lf,pa as on,r as cf,ra as Wt,rb as Tf,sa as j,ta as et,u as ff,ua as _o,v as uf,va as xf,w as ps,wa as Le,wb as Rf,y as bo,ya as kr}from"./chunk-JSTL4IB7.js";import"./chunk-WOT6VMZA.js";var{sin:Nr,cos:ba,abs:Uv,PI:Su}=Math,Sa={x:1.466,y:2.511,z:-8.026,pitch:.36},Bl={x:[3.966,5.366],old:(e,t,o)=>(e>3.92&&e<4.01||e>5.32&&e<5.41)&&t>.64&&t<.87&&o>-8.09&&o<-7.8};function _u(){let e=bs({lod:!0}),t=5260085,o=8743241;function n(a,i,h,x,p,c,u,l=0){let v=[];for(let y of[-1,1])for(let w of[-1,1])for(let m of[-1,1]){let g=w*p*.5,d=m*c*.5;v.push(zo(a+y*x*.5,i+g*ba(l)-d*Nr(l),h+d*ba(l)+g*Nr(l)))}function S(y,w,m,g,d){let b=e.point(v[y],u,d),_=e.point(v[w],u,d);e.face(b,_,e.point(v[m],u,d),e.point(v[g],u,d))}S(0,2,4,6,1),S(1,5,3,7,.68),S(0,1,2,3,.61),S(4,6,5,7,.84),S(2,3,6,7,1.23),S(0,4,1,5,.45)}let r=[8685940,8292471,8555900,7898229,8884603];for(let a of Wf)for(let i of[-1,1]){let h=a+i*Of,x=qf(h);for(let p=0;p<5;p++){let[c,u]=Gf(h,p),l=x+c,v=Cf+u-c;n(h+(p-2)*Pf,l+v*.5,Ff+.0305,.097,v,.061,r[(p+(i===1?2:0))%5])}for(let p of If){let c=x+p;n(h,c,-7.901,.5,.079,.039,7633766),n(h,c+.038,-7.926,.5,.009,.009,10921346),n(h-i*.117,c,-7.926,.31,.028,.011,t),e.tube(zo(h-i*.267,c-.038,-7.92),zo(h-i*.267,c+.038,-7.92),.014,.014,t,7);for(let u of[0,.19])e.blob(h-i*u,c,-7.935,.01,.01,.005,10059869,0,4)}}let s=Sa.x;for(let a of[-1,1]){let i=s+.643*a;n(i,2.33,-7.837,.063,.394,.081,6902584),n(i,2.449,-8.046,.058,.062,.47,8020550,-Sa.pitch),n(i,2.321,-8.036,.064,.063,.428,o,.56)}for(let a=0;a<10;a++){let i=s+(a-4.5)*.165,h=.011*ba(a*1.35)-.016*Nr(a*Su/9);n(i,Sa.y+h*.4,Sa.z,.163,.044,.598+.016*Nr(a*3),[8744275,9599835,9008734][a%3],-Sa.pitch)}n(s,2.373,-8.289,1.683,.079,.054,7757896),n(s,2.417,-8.302,1.695,.019,.058,10127725);for(let a of Bl.x){n(a,.706,-7.806,.062,.3,.052,6046258),n(a,.836,-7.964,.056,.04,.3,6703670);let i=7,h=.021,x=[];for(let p=0;p<=i;p++){let c=p/i*Su/2,u=.232,l=.594+u*Nr(c),v=-7.826-.25*(1-ba(c)),S=zo(0,.25*Nr(c),u*ba(c)).normalize(),y=.019+.007*Uv(2*p/i-1);x.push([-1,1].map(w=>[-1,1].map(m=>zo(a+m*h,l+w*y*S.y,v+w*y*S.z))))}for(let p=0;p<i;p++){let[c,u]=[x[p],x[p+1]],l=6440757,v=.62+.4*p/i,S=(y,w,m,g,d)=>e.face(e.point(y,l,d),e.point(w,l,d),e.point(m,l,d),e.point(g,l,d));S(c[0][0],c[0][1],u[0][0],u[0][1],1.25-v*.5),S(c[1][1],c[1][0],u[1][1],u[1][0],v),S(c[0][1],c[1][1],u[0][1],u[1][1],.88),S(c[1][0],c[0][0],u[1][0],u[0][0],.88)}}return e.finish("Weathered shutters and rain board")}var Vv=`
varying highp vec4 vCloth; varying highp vec4 vSewn; varying vec3 vFold, vAcross, vDown;
float wHash(vec2 p) { p = fract(p * vec2(.1031, .1030)); p += dot(p, p.yx + 33.33); return fract((p.x + p.y) * p.x); }
float wNoise(vec2 p) { vec2 i = floor(p), u = fract(p); u = u * u * (3. - 2. * u); return mix(mix(wHash(i), wHash(i + vec2(1., 0.)), u.x), mix(wHash(i + vec2(0., 1.)), wHash(i + 1.), u.x), u.y); }
float wBand(float v, float at, float half_, float px) { return clamp((half_ - abs(v - at)) / max(px, .0002) + .5, 0., 1.) * min(1., 2. * half_ / max(px, .0002)); }
${$f}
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
`,$v="-.04, .58",jv=".85",Kv=".34",Xv=".6",Eu=".34",Yv=1,Zv=25*5e-4,Qv=`
uniform float uWashNight, uWashGold;

vec3 wHeld() { return wIs(2.) ? vec3(.040, .430, .92) : wIs(3.) ? vec3(.030, .570, .70) : wIs(4.) ? vec3(.025, .545, .50) : wIs(5.) ? vec3(.074, 1.115, 1.08) : wIs(6.) ? vec3(.030, .370, .90) : wIs(7.) ? vec3(.030, .630, .74) : vec3(.055, .285, .90); }
float wWide() { return wIs(2.) ? .47 : wIs(3.) ? .62 : wIs(4.) ? .57 : wIs(5.) ? 1.18 : wIs(6.) ? .40 : wIs(7.) ? .66 : .415; }
vec3 washingLight(vec3 col, vec3 n, vec3 look, vec3 sun, float lit) {
  if (vCloth.w > 1.5) lit = mix(lit, 1., uWashNight);

  float face = vSewn.w > .5 ? 1. : -1.; n = normalize(n);
  if (vCloth.w > 1.5) { vec3 T = vAcross - n * dot(n, vAcross); T *= inversesqrt(max(dot(T, T), 1e-8)); vec3 B = vDown - n * dot(n, vDown) - T * dot(T, vDown); B *= inversesqrt(max(dot(B, B), 1e-8));
    n = normalize(n + face * ${1.27*Yv} * (vFold.x * T + vFold.y * B)); }
  float f = smoothstep(-.12, .8, dot(n, sun)) * lit; if (vCloth.w < 1.5) return col * (.80 + .28 * f) * mix(.86, 1., smoothstep(0., .85, f));
  vec2 p = vCloth.xy; vec3 along = vec3(.97815, 0., .20791); if (!gl_FrontFacing) n = -n; float px = length(fwidth(p)), dyed = wIs(2.) || wIs(6.) ? 1. : 0., facing = dot(n, sun), side = sign(dot(sun, along));


  float own = vCloth.w; vec3 held = wHeld(); float h = held.z, hem = vSewn.x; vec3 toEye = n; if (dot(toEye, look) > 0.) toEye = -toEye;
  float turn = dot(toEye, along) * side, plane = smoothstep(-.4, .4, turn), fa = dot(toEye, sun);
  float shade = (1. - smoothstep(${$v}, fa)) * ${jv}, deep = (1. - smoothstep(-.16, .34, fa)) * smoothstep(-.70, -.10, fa) * ${Kv};

  float stood = vFold.z * face * ${(127*Zv).toFixed(4)}, hollow = smoothstep(.06, .62, -stood), crest = smoothstep(.05, .40, stood); shade = max(shade, hollow * ${Eu} * mix(1., .38, dyed));
  vec3 high = mix(vec3(1.205, 1.160, 1.095), vec3(1.15, 1.14, 1.08), dyed), low = mix(vec3(.605, .630, .880), vec3(.72, .63, .60), dyed), core = mix(vec3(.330, .320, .495), vec3(.50, .40, .42), dyed);

  float moonward = 1. - smoothstep(.0, .055, side > 0. ? wWide() - p.x : p.x); vec3 moon = mix(vec3(1.62, .93, .84), wIs(6.) ? vec3(1.62, 1.00, 1.02) : vec3(1.22, .84, 1.60), dyed) * (1. + .20 * moonward);
  high = mix(high, moon, uWashNight); low = mix(low, moon * vec3(.70, .76, .86), uWashNight); core = mix(core, moon * vec3(.43, .50, .62), uWashNight);
  vec3 c = col * mix(mix(high, low, shade * mix(1., .9, dyed)), core, deep);
  c *= mix(vec3(.80, .84, .96), vec3(1.), lit) * (1. + .07 * crest * ${Eu});
  float foot_ = smoothstep(.70, 1., p.y / h); c *= mix(vec3(1.), vec3(.97, 1.02, .90), foot_ * (.35 + .65 * shade) * (1. - dyed));

  float through = mix(smoothstep(.02, .62, -fa), smoothstep(-.10, 1., -fa), ${Xv}) * lit * (1. - .45 * (1. - smoothstep(.0175, .0205, hem))) * (wIs(3.) || wIs(6.) || wIs(7.) ? .72 : wIs(2.) || wIs(8.) ? .80 : 1.) * (.50 + .30 * smoothstep(.45, 1., p.y / h) + .16 * smoothstep(.10, .45, abs(n.y)));
  c *= mix(vec3(1.), mix(vec3(1.72, 1.58, 1.34), vec3(1.60, 1.66, 1.12), foot_ * .7) * mix(1., .80, shade) * mix(.80, 1., plane), through * (1. - uWashNight));

  c *= mix(vec3(1.), own < 2.5 ? vec3(.92, .90, 1.10) : dyed > .5 ? vec3(.70, .92, 1.55) : mix(vec3(.76, .80, 1.42), vec3(.80, .875, 1.42), plane), uWashGold);
  return c;
}
`;function Mu(e){let t=e.onBeforeCompile,o=e.customProgramCacheKey?.bind(e);return e.onBeforeCompile=(n,r)=>{t?.call(e,n,r),n.uniforms.uWashNight=Lt,n.uniforms.uWashGold=_s,n.vertexShader=`attribute vec4 aCloth, aSewn; attribute vec3 aFold, aAcross, aDown; varying highp vec4 vCloth; varying highp vec4 vSewn; varying vec3 vFold, vAcross, vDown; 
`+n.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vCloth = vec4(aCloth.w < 1.5 ? (modelMatrix * vec4(position, 1.)).xyz : vec3(aCloth.xy * ${1e-4}, length(normal) - 1.), aCloth.w); vSewn = vec4(aSewn.xyz * ${1e-4}, aSewn.w); vFold = aFold; vAcross = aAcross; vDown = aDown;
 if (dot(transformedNormal, transformedNormal) < 1e-8) transformedNormal = vec3(0., 1., 0.);
 if (aCloth.w < 1.5 && vCloth.y < 1.17) { transformed.y -= .12 / length(modelMatrix[1].xyz); vCloth.y -= .12; }`),n.fragmentShader=Vv+Qv+n.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
 diffuseColor.rgb = washed(vCloth, vSewn);`)},e.customProgramCacheKey=()=>(o?o():"")+"-washing-cut",e}var{sin:nr,cos:Wr,PI:Tu,min:Ru,max:Au,asin:Jv}=Math,Hl=Tu*2,ex=(e,t,o)=>{let n=Ru(1,Au(0,(o-e)/(t-e)));return n*n*(3-2*n)},rr={head:.046,crotch:.0066,foot:-.07,r:.0086,nip:.0032},ku=(e,t,o)=>[pt.mid[0]+e*pt.along[0]+(t+pt.off)*pt.across[0],o+tr(e),pt.mid[1]+e*pt.along[1]+(t+pt.off)*pt.across[1]],zu=0,Lu=1,tx=2,ox=3;function nx(){let e=Es(),t=rr.r,o=a=>{let i=a?13:6;Kf.forEach(([p,c,u],l)=>{e.id=l;let v=1+.05*nr(l*5.1),S=Wr(c),y=nr(c),w=Wr(u),m=nr(u);e.shift=([b,_,E])=>{let k=b*S-E*y,z=b*y+E*S;return ku(p+k,_*w-z*m,_*m+z*w+tr(p)-tr(p+k))};let g=rr.head*v,d=a?[[g,1e-4],[g-6e-4,.004],[g-.0024,.0073],[g-.0054,.0094],[g-.0086,.0098],[g-.0118,.0088],[g-.0142,.007],[g-.0162,.0064],[g-.0184,.0067],[g-.022,.008],[.019,t],[.015,t],[rr.crotch,t]]:[[g,1e-4],[g-.004,.0088],[g-.01,.0096],[g-.016,.0064],[rr.crotch,t]];e.net(d.length-1,i,(b,_,E,k)=>{let[z,f]=d[k],M=b*Hl;e.put([f*Wr(M),f*nr(M),z],b,z,zu)}),a&&e.net(3,i,(b,_,E,k)=>{let z=b*Hl,f=t+[2e-4,.001,.001,2e-4][k];e.put([f*Wr(z),f*nr(z),[.0108,.011,.0182,.0184][k]],b,k/3,tx)});for(let b of[-1,1]){let _=a?[0,.1,.3,.55,.78,.92,.975,1]:[0,.5,1],E=(k,z)=>{let f=rr.crotch+(rr.foot*v-rr.crotch)*k,M=t*(1-.1*k)*(k>.9?Math.sqrt(Au(.1,1-((k-.9)/.108)**2)):1),L=.004+.003*ex(.55,1,k),R=Jv(Ru(.94,.003/M)),A=R+(Tu-2*R)*z;return[M*Wr(A),b*(L+M*nr(A)-.003),f]};e.net(_.length-1,a?10:4,(k,z,f,M)=>e.put(E(_[M],k),.5+b*(.05+.4*k),E(_[M],k)[2],zu)),e.net(_.length-1,1,(k,z,f,M)=>e.put(E(_[M],k),k,E(_[M],k)[2],Lu)),a&&e.net(1,10,(k,z)=>{let f=E(1,k),M=E(1,.5);e.put(z?[0,(f[1]+M[1])/2,f[2]-8e-4]:f,k,z,Lu)})}}),e.shift=p=>p,e.id=20;let h=a?140:40,x=a?9:4;e.net(h,x,(p,c)=>{let u=pt.end*(2*c-1),l=p*Hl;e.put(ku(u,pt.r*Wr(l),pt.r*nr(l)),p,u,ox)})};o(!0);let n=e.index.length;o(!1);let r=e.mesh("","",null,"","").geometry,s=r.index.array;return{geometry:r,near:new we(s.slice(0,n),1),far:new we(s.slice(n),1)}}var rx=`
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
`;function Du(e){let{geometry:t,near:o,far:n}=nx(),r=new Ot({side:ct,fog:!0});t.setIndex(o),t.computeBoundingSphere(),r.name="line-pegs",e(r);let s=r.onBeforeCompile,a=r.customProgramCacheKey.bind(r);r.onBeforeCompile=(h,x)=>{s.call(r,h,x),h.vertexShader=`attribute vec3 made; attribute float own; varying vec4 vPeg; varying vec3 vPegAt;
`+h.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vPeg = vec4(made, own); vPegAt = position;`),h.fragmentShader=`varying vec4 vPeg; varying vec3 vPegAt;
`+rx+h.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
 diffuseColor.rgb = linePegs(vPegAt, vPeg);`)},r.customProgramCacheKey=()=>a()+"|line-pegs";let i=new Re(t,r);return i.name="The line and its pegs",i.castShadow=!0,i.receiveShadow=!1,i.userData.keepPainted=!0,i.userData.lod={near:o,far:n,on:"near"},i}var $s=.5,Bn=8;function ax(e,t,o){let[n,r,s]=t,a=Array.from({length:Math.ceil((o-r)/$s)},()=>[]);for(let c=0;c<e.count;c++){let u=e.getY(c);if(u<=r||u>=o)continue;let l=e.getX(c),v=e.getZ(c);Math.hypot(l-n,v-s)<4&&a[Math.floor((u-r)/$s)]?.push(l,v)}let i=[],h=n,x=s,p=1;return a.forEach((c,u)=>{for(let l=0;l<4;l++){let v=[];for(let w=0;w<c.length;w+=2)Math.hypot(c[w]-h,c[w+1]-x)<p*1.45+.08&&v.push(c[w],c[w+1]);if(v.length<16)return;let S=w=>{let m=v.filter((g,d)=>d%2===w).sort((g,d)=>g-d);return(m[Math.floor(m.length*.03)]+m[Math.floor(m.length*.97)])/2};h=S(0),x=S(1);let y=[];for(let w=0;w<v.length;w+=2)y.push(Math.hypot(v[w]-h,v[w+1]-x));p=y.sort((w,m)=>w-m)[y.length>>1]}i.push([h,r+(u+.5)*$s,x,p])}),i}function Bu(e,t,o){let n=ax(e,t,o);if(n.length<4)return null;let[r,s]=[n[0],n[n.length-1]];n.unshift([r[0],r[1]-1,r[2],r[3]*1.15]),n.push([s[0],s[1]+$s,s[2],s[3]*.8]);let a=[],i=[];return n.forEach(([h,x,p,c],u)=>{for(let l=0;l<Bn;l++){let v=l/Bn*Math.PI*2;if(a.push(h+c*Math.cos(v),x,p+c*Math.sin(v)),!u)continue;let S=(u-1)*Bn+l,y=(u-1)*Bn+(l+1)%Bn;i.push(S,S+Bn,y,y,S+Bn,y+Bn)}}),sx("Trunk shade",a,i)}function Hu(e){let t=new Ve,{geometry:o}=e;t.setAttribute("position",o.attributes.position),t.setIndex(e.userData.lod.sun||e.userData.lod.far),t.boundingSphere=o.boundingSphere;let n=Nu("Laundry shade",t);return n.userData.shadowDynamic=n.userData.dynamic=!0,n}function sx(e,t,o){let n=new Ve;n.setAttribute("position",new dt(t,3)),n.setIndex(o);let r=Nu(e,n);return r.userData.shadowStatic=!0,r}function Nu(e,t){let o=new Re(t,new Ot({colorWrite:!1,depthWrite:!1,side:ct}));return o.name=e,o.castShadow=!0,o.layers.set(Zf),o}function Wu(e){return e.max.z-e.min.z>3?-1:e.max.z-e.min.z>e.max.x-e.min.x?3:e.max.y+e.min.y>4.9?1:e.min.z<-3.52?2:0}var Ou=`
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
`;var Pu=`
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
`,ar=16,qt={rect:{value:Array.from({length:ar},()=>new ot(0,0,-1,-1))},no:{value:new Float32Array(ar)},span:{value:Array.from({length:4},()=>new Me(0,0))},kind:{value:new Float32Array(ar)},n:0},_a=[];function Cu(e,t=!1,o=-3.52,n=1.47){if(qt.n>=ar)return;let r=e.max.x-e.min.x,s=e.max.z-e.min.z,a={rect:null,wall:0,kind:t?1:0,no:qt.n++};s<r?(a.rect=[e.min.x,e.min.y,e.max.x,e.max.y],a.wall=e.min.z>o?0:1):(a.rect=[-e.max.z,e.min.y,-e.min.z,e.max.y],a.wall=e.min.x<n?2:3),_a.push(a),_a.sort((i,h)=>i.wall-h.wall||i.no-h.no),_a.forEach((i,h)=>{qt.rect.value[h].fromArray(i.rect),qt.kind.value[h]=i.kind,qt.no.value[h]=i.no}),qt.span.value.forEach((i,h)=>i.set(_a.filter(x=>x.wall<h).length,_a.filter(x=>x.wall<=h).length))}var Fu=`uniform vec4 uHwOpen[${ar}]; uniform vec2 uHwOpenSpan[4]; uniform float uHwOpenNo[${ar}], uHwOpenKind[${ar}];
`,Iu=`{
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
}`,qu=`{

  float tile=1.-smoothstep(.25,.80,length(fwidth(vec2((u+5.246)/.2685,vRoofLocal.y/.377))));
  #ifdef USE_MAP
  vec3 baseTile=sampledDiffuseColor.rgb*diffuse;
  washed_=mix(vec3(1.),softPic(map,vMapUv,5.).rgb*diffuse/max(baseTile,vec3(.018)),1.-.25*tile); outgoingLight*=washed_;
  #endif
}`,Gu=`{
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
}`,Uu=`{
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
}`;var Ea={sun:{value:null},live:{value:0}},ix="vec3(.765,0.,.644)",Or=wa.front,Vu=.744,ht=e=>{let t=String(+e.toFixed(4)),o=/\./.test(t)?t:t+".";return e<0?`(${o})`:o},$u={day:[-.86,-1.42],low:[1.15,-.52]},To={rafter:-6.91+(Lo[0].x[0]+Lo[0].x[1])/2,bay:.558,half:.043,under:4.218,out:.25,tiles:4.4,lip:.255},Nl=`

float thrown(vec2 p, vec4 r, float a, float b, vec2 lean){
  if(a>=b) return -1.;
  vec2 u=(p-r.xy)/lean, v=(p-r.zw)/lean, lo=min(u,v), hi=max(u,v); return (min(min(hi.x,hi.y),b)-max(max(lo.x,lo.y),a))*min(abs(lean.x),abs(lean.y)); }

float leafShade(vec2 p, float size, vec2 heart, vec2 r){ vec2 q=p/size, c=floor(q); float in_=-1.;
  for(int j=-1;j<=1;j++) for(int i=-1;i<=1;i++){ vec2 o=c+vec2(float(i),float(j)); float a=hwHash(o+3.7), b=hwHash(o+19.1); vec2 e=((o+.5)*size-heart)/r; if(b>1.45*(1.-dot(e,e))) continue;
    vec2 d=q-o-.5-.7*(vec2(hwHash(o+41.),hwHash(o+67.))-.5); float w=a*6.283, s=sin(w), k=cos(w); d=vec2(d.x*k+d.y*s,d.y*k-d.x*s)/mix(.75,1.15,b); float half_=.34*(1.-d.x*d.x/.52)*(1.+.35*d.x); in_=max(in_,min(half_-abs(d.y),.72-abs(d.x))); }
  return in_*size; }

float lampShade(vec2 p, vec2 lean, float soft){
  vec2 top=vec2(${ht(Or.x)},${ht(Or.y+.457)}), tip=top+lean*${ht(Or.z-Vu)}, q=p-vec2(${ht(Or.x)},${ht(Or.y)})-lean*${ht(Or.z-Vu)}; if(max(abs(q.x-.10*sign(top.x-tip.x)),abs(q.y-.37))>.47) return 0.;
  float x=abs(q.x), y=q.y, w=y<.0?mix(.028,.087,smoothstep(-.052,-.004,y)):y<.237?.074+.123*y:y<.317?mix(.134,.043,pow((y-.237)/.080,.62)):y<.340?.030:mix(.054,.007,clamp((y-.340)/.034,0.,1.));
  float in_=min(w-x,min(y+.052,.376-y)), bars=min(min(w-.012-x,abs(x-.5*w)-.0045),min(min(y-.006,.226-y),abs(y-.165)-.0045));
  float s=smoothstep(-soft,soft,in_)*(1.-.2*smoothstep(-soft,soft,bars)*step(.0,y)*step(y,.237));
  vec2 d=tip-top; float rod=min(length(p-top-d*clamp(dot(p-top,d)/dot(d,d),0.,1.))-.0085,max(abs(p.x-tip.x)-.0050,max(p.y-tip.y,tip.y-.090-p.y))); return max(s,smoothstep(soft,-soft,rod)); }

float castShade(vec2 p, float z, float px, float low){
  vec2 lean=mix(vec2(${$u.day.map(ht)}),vec2(${$u.low.map(ht)}),low); float down=-lean.y;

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
`;function Pr(e,t=.744,o="1.",n="vCastAt"){let r=e.onBeforeCompile,s=e.customProgramCacheKey.bind(e);return e.onBeforeCompile=(a,i)=>{r.call(e,a,i),Object.assign(a.uniforms,{uCastSun:Ea.sun,uCastLive:Ea.live,uCastLow:Tn,uCastNone:Lt,...a.uniforms.uHwOpen?{}:{uHwOpen:qt.rect,uHwOpenSpan:qt.span,uHwOpenKind:qt.kind}}),a.vertexShader=`varying vec3 vCastAt;
`+a.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vCastAt=position;`),a.fragmentShader=`varying vec3 vCastAt; uniform vec3 uCastSun; uniform float uCastLive, uCastLow, uCastNone; uniform vec4 uHwOpen[16]; uniform vec2 uHwOpenSpan[4]; uniform float uHwOpenKind[16];
`+(/float hwNoise/.test(a.fragmentShader)?"":ln)+Nl+a.fragmentShader.replace("#include <opaque_fragment>",`
      { vec3 way_=normalize(cross(dFdx(vCastAt),dFdy(vCastAt))); if(vCastAt.z>${ht(t)}-.30&&abs(way_.z)>.35){ float px_=max(length(dFdx(vCastAt)),length(dFdy(vCastAt))), sun_=smoothstep(.10,.62,dot(${ix},normalize(mix(vec3(.840,.242,.485),uCastSun,uCastLive))))*(1.-uCastNone)*${o};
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
`;var Nn={tile:{value:null},on:{value:0},dusk:Lt,hour:Lr,day:Ss},lx=`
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
`;async function Ku(e,t){let o=ya(e,lx,t,"bark");await e.compileAsync(o.scene,o.camera),Nn.tile.value=o.paint(!0,t<1024?2:8).texture,Nn.on.value=1}var Cr={behind:[.3,.42],wide:[.66,.36],from:[1.25,1.75],to:[2.2,2.7]},Fr=e=>e.toFixed(2),Xu=`
float trunkShade(vec3 p, vec3 sun) {
  float level = max(length(sun.xz), .05); vec2 s = sun.xz / level, b = p.xz - vec2(29.507, -3.097);
  float behind = -dot(b, s), meets = p.y + behind * sun.y / level, wide = mix(${Fr(Cr.wide[0])}, ${Fr(Cr.wide[1])}, smoothstep(${Fr(Cr.from[0])}, ${Fr(Cr.from[1])}, meets));
  return smoothstep(${Cr.behind.map(Fr)}, behind) * (1. - smoothstep(wide - .08, wide, abs(dot(b, vec2(-s.y, s.x))))) * (1. - smoothstep(${Cr.to.map(Fr)}, meets)) * smoothstep(.96, .985, dot(s, vec2(.866, .500)));
}
`,Yu=`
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
`,Wl={side:[-.921,.391],dusk:{dark:[.125,.078,.076],middle:[.36,.212,.186],lit:[.8,.4,.37],grass:[.085,.12,.06],edge:[.392,.162,.195],quiet:[.275,.117,.162]},night:{dark:[.072,.052,.06],middle:[.16,.118,.118],lit:[.66,.5,.57],grass:[.04,.075,.04],edge:[.205,.314,.418],quiet:[.125,.2,.28]}},ju={far:[.4,.34,.42],near:[.66,.5,.57]},$o=e=>e.toFixed(3),cn=e=>`vec3(${e.map(t=>t.toFixed(3))})`,Ir=e=>`mix(${cn(Wl.dusk[e])}, ${cn(Wl.night[e])}, night)`,qr={toward:2.92,half:.8,near:3.22},Zu=`
uniform float uBarkHour; vec3 barkEdge = vec3(0.); float barkShine = 0.;
vec4 moonHash(vec2 p) { return fract(sin(vec4(dot(p, vec2(127.1, 311.7)), dot(p, vec2(269.5, 183.3)), dot(p, vec2(419.2, 371.9)), dot(p, vec2(77.3, 157.1)))) * 43758.5453); }
float moonSway(vec2 p, vec2 n, float seed) { vec2 i = floor(p), f = fract(p); f = f * f * f * (f * (f * 6. - 15.) + 10.); return mix(mix(moonHash(mod(i, n) + seed).x, moonHash(mod(i + vec2(1., 0.), n) + seed).x, f.x), mix(moonHash(mod(i + vec2(0., 1.), n) + seed).x, moonHash(mod(i + 1., n) + seed).x, f.x), f.y) - .5; }
vec2 moonStrokes(float r, float one) {
  vec2 w = barkAt + vec2(.115, 0.) * moonSway(barkAt * vec2(2., 3.), vec2(2., 3.), 301.) + vec2(.052, .012) * moonSway(barkAt * vec2(5., 8.), vec2(5., 8.), 307.), n = vec2(7., 3.), q = w * n, c = floor(vec2(q.x - .5, q.y)), got = vec2(0.);
  for (int j = -1; j <= 1; j++) for (int i = 0; i <= 1; i++) {
    vec2 o = c + vec2(float(i), float(j)); vec4 h = moonHash(mod(o, n) + 341.); vec2 at_ = o + .5 + (h.xy - .5) * vec2(.72, .95), to = q - at_;
    float there = mod(3.14159 * (at_.x / 7. - .0245 * at_.y), 6.28318); if (abs(there - ${$o(qr.toward)}) > ${$o(qr.half)} || abs(to.y) > .643 || abs(to.x) > .30) continue;
    vec4 k = moonHash(mod(o, vec2(14., 97.)) + 577.); if (k.z > .92) continue;
    float a = to.y * .7 / mix(.20, .45, k.x), across = abs(to.x * .4488 * r + .012 * sin(to.y * 4. + 6. * k.y)), wide = mix(.006, .015, k.w) * max(0., 1. - a * a), on_ = clamp((wide - across) / one + .5, 0., 1.) * min(1., 2. * wide / one);
    if (on_ > got.x) got = vec2(on_, smoothstep(${$o(qr.near)}, ${$o(qr.near+.06)}, there)); }
  return got;
}
vec4 barkEve(vec3 p, vec3 px, vec3 py, vec3 n, vec3 look, vec3 key, vec3 q, vec4 stroke, float own) {
  float night = smoothstep(.31, .42, uBarkHour) * (1. - smoothstep(.66, .74, uBarkHour)), one = length(abs(px) + abs(py)), w = clamp(9. * one, .012, .20);
  vec2 R, k = normalize(key.xz), side = vec2(${Wl.side.map($o)}); float r, out_; vec4 s = barkTile(p, px, py, n, own, R, r, out_); s = mix(vec4(.5, .5, 0., 0.), s, uBarkOn);
  vec2 round_ = own > .5 ? normalize(n.xz + 1e-4) : normalize(mix(R, n.xz, .42)); vec3 t = q + vec3(.10, 0., .06) * q.y;
  float long_ = mossNoise(t * vec3(8.5, .62, 8.5) + 5.), pull = mossNoise(t * vec3(11., .50, 11.) + 23.), torn = .20 * (s.r - .5) + .16 * (s.g - .5);
  float lie = dot(round_, side) + .60 * (long_ - .5) + .36 * (s.r - .5) + .18 * (s.g - .5), dark = 1. - smoothstep(.46 - w, .46 + w, lie);

  float sunk = (1. - own) * max(1. - smoothstep(1.28, 1.78, p.y + .22 * (long_ - .5)), .9 * smoothstep(.80, 1.45, r));
  float laid_ = night < 1. ? mossNoise(t * vec3(25., 1.0, 25.) + 53.) + .22 * (s.g - .5) + .34 * (s.r - .5) : 0., need = mix(.84, .53, smoothstep(.42, 1.06, lie)) + .06 - .10 * smoothstep(1.9, 2.8, p.y) + .30 * sunk, lit = (1. - night) * (1. - dark) * smoothstep(need - .5 * w, need + .5 * w, laid_) * (1. - smoothstep(.1, .4, s.b));
  vec3 c = mix(${Ir("middle")} * mix(.72, 1.22, smoothstep(.44 - w, .44 + w, s.r)), ${Ir("dark")}, dark);

  float up = smoothstep(.60 - w, .60 + w, pull + torn), down = 1. - smoothstep(.40 - w, .40 + w, pull + torn);
  c *= 1. + (.22 + .24 * dark) * up - .30 * down + (.16 + .50 * dark) * (s.r - .5) + .26 * (s.g - .5); c = mix(c, ${Ir("lit")} * (1. + .22 * (s.g - .5)), lit);
  if (night > 0. && own < .5 && out_ < 1. && dot(R, vec2(${$o(Math.cos(qr.toward))}, ${$o(Math.sin(qr.toward))})) > .42) { vec2 m = moonStrokes(r, one); c = mix(c, mix(${cn(ju.far)}, ${cn(ju.near)}, m.y) * (1. + .16 * (s.g - .5)), m.x * night * (1. - out_) * (1. - .75 * smoothstep(.3, .7, s.b)) * uBarkOn); }

  float some = smoothstep(.44, .56, mossNoise(q * vec3(3.3, .75, 3.3) + 41.)), ends = 1. - smoothstep(.36, .44, pull);
  c *= 1. - .70 * s.b * max(ends, mix(.42, some, dark));

  float ro = max(smoothstep(.46, .95, r) * (1. - smoothstep(1.5, 2.5, p.y)), own), turn_ = .21 * (1. - night), over = abs(mix(dot(vec3(R.x, 0., R.y), look), dot(n, look), ro)), skin_ = abs(dot(n, look)); vec2 across = normalize(vec2(-look.z, look.x) + 1e-4), at_ = vec2(k.x - turn_ * k.y, k.y + turn_ * k.x); float hand = dot(across, at_), way = smoothstep(.04, .20, abs(hand)) * mix(smoothstep(.50, .74, dot(R, across) * sign(hand)), smoothstep(-.1, .2, dot(n.xz, at_)), ro);
  float in_ = max(max(mix(.30, .11, ro) * (1. - sqrt(max(0., 1. - over * over))), mix(.20, .40, ro) * over * one / max(fwidth(over), 1e-5)), .11 * (1. - sqrt(max(0., 1. - skin_ * skin_))) + .5 * step(.55, skin_)), dab = mossNoise(vec3(q.x * 1.5, q.y * 2.6, q.z * 1.5) + 77.) + .10 * (s.g - .5) + .08 * (s.r - .5);
  float wide = mix(.042, .030, ro) * smoothstep(.28, .74, dab) * (.7 + .6 * s.g) * way, e = smoothstep(.002, .008, wide) * (1. - smoothstep(wide - .7 * one - .002, wide + .7 * one + .002, in_)) * (1. - .45 * smoothstep(.15, .45, s.b));
  c = mix(c, ${Ir("grass")} * (.75 + .5 * s.g), sunk * mix(.50, .72, night)); e *= .66 * (1. - night);
  barkEdge = mix(${Ir("quiet")}, ${Ir("edge")}, smoothstep(1.70, 2.05, p.y));
  return vec4(c, e);
}
`,Hn={from:[.055,.114],to:[.88,.93],side:[-.866,.5],dark:[.17,.098,.14],middle:[.265,.125,.078],gold:[.415,.285,.165],green:[.15,.165,.03]},Qu=`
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
`;var Ma={tile:{value:null},on:{value:0}},cx=`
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
`,fx=`
vec4 at(ivec2 p) { ivec2 n = textureSize(uFrom, 0); return texelFetch(uFrom, (p + n) % n, 0); }
float up(ivec2 p) { vec4 a = at(p); return (a.r + a.g / 255.) * 5.; }
vec4 paint(vec2 uv) {
  ivec2 p = ivec2(gl_FragCoord.xy), i = ivec2(2, 0); float m = 4. * 3. / float(textureSize(uFrom, 0).x); vec4 a = at(p);
  return vec4(clamp(.5 + .5 * .008 * vec2(up(p + i) - up(p - i), up(p + i.yx) - up(p - i.yx)) / m, 0., 1.), a.b, a.a);
}
`;async function Ju(e,t){let o=ya(e,cx,t,"coat-height");await e.compileAsync(o.scene,o.camera);let n=o.paint(!1),r=ya(e,fx,t,"trowel",n.texture);await e.compileAsync(r.scene,r.camera),Ma.tile.value=r.paint().texture,n.dispose(),Ma.on.value=1}function em(e,t,o=0){let n=new Int32Array(t*t),r=n.length,s=0,a=0,i=0;for(;i<r;){for(;a<24;)s|=(e[o++]|0)<<24-a,a+=8;let h=s>>>28,x=i+16<r?i+16:r;for(s<<=4,a-=4;i<x;i++){let p=0,c;for(;a<24;)s|=(e[o++]|0)<<24-a,a+=8;for(;(c=Math.clz32(~s))>=a;)for(p+=a,s=a=0;a<24;)s|=(e[o++]|0)<<24-a,a+=8;for(p+=c,s=s<<c<<1,a-=c+1;a<24;)s|=(e[o++]|0)<<24-a,a+=8;let u=h?p<<h|s>>>32-h:p;s<<=h,a-=h;let l=i%t;n[i]=(u&1?-(u+1>>1):u>>1)+(i<t?l?n[i-1]:0:l?n[i-1]+n[i-t]-n[i-t-1]:n[i-t])}}return n}function tm(e){let t=new DataView(e).getUint32(0,!0),o=JSON.parse(new TextDecoder().decode(new Uint8Array(e,4,t)).trimEnd()),n=new Uint8Array(e,4+t),r=em(n,o.island.N),s=em(n,o.ground.N,o.island.bytes),a=({N:i,x0:h,z0:x,cw:p,ch:c},u)=>{let l=new Float32Array(r.length);for(let v=0;v<l.length;v++)l[v]=(r[v]+(u?u[v]:0))/o.scale;return{N:i,x0:h,z0:x,cw:p,ch:c,h:l}};return{island:a(o.island),ground:a(o.ground,s),profile:o.profile}}function om(e){let t=e?.polygon;if(!Array.isArray(t)||t.length<3||t.length>32||!t.every(o=>Array.isArray(o)&&o.length===2&&o.every(Number.isFinite))||!Array.isArray(e.center)||e.center.length!==2||!e.center.every(Number.isFinite))throw new Error("Invalid boat waterline");if(!ux(e.center,t)||t.some(o=>Math.hypot(o[0]-e.center[0],o[1]-e.center[1])>2))throw new Error("Boat waterline exceeds shader bounds or has invalid winding");return e}function ux(e,t){return t.every((o,n)=>{let r=t[(n+1)%t.length];return(r[0]-o[0])*(e[1]-o[1])-(r[1]-o[1])*(e[0]-o[0])>=-1e-7})}var nm=`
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
`;var am=e=>e.extensions.has("WEBGL_compressed_texture_etc")&&!e.extensions.has("EXT_texture_compression_bptc");function rm(e){let t=new Uint8Array(e),o=new DataView(e),n=T=>o.getUint32(T,!0),r=n(48),s=n(64);if(n(12)||n(44)!==1||t[r+12]!==163||o.getUint16(r+10,!0)!==40||n(32)>1||n(36)!==1)throw new Error("not an opaque ETC1S picture");let a=n(20),i=n(24),h=n(40),x=0,p=0,c=0,u=0,l=(T,W)=>{x=T,p=T+W,c=u=0},v=T=>{for(;u<T;)c|=(x<p?t[x++]:0)<<u,u+=8;let W=c&(1<<T)-1;return c>>>=T,u-=T,W},S=T=>{for(;u<16;)c|=(x<p?t[x++]:0)<<u,u+=8;let W=T.of[c&T.mask],B=W>>>16;return c>>>=B,u-=B,W&65535},y=T=>{let W=0,B=0,N;do N=v(T+1),W|=(N&(1<<T)-1)<<B,B+=T;while(N>>T);return W},w=T=>{let W=Math.max(1,...T),B=new Uint32Array(1<<W),N=new Uint32Array(18),F=new Uint32Array(18);for(let O of T)O&&N[O]++;for(let O=1;O<17;O++)F[O+1]=F[O]+N[O]<<1;return T.forEach((O,I)=>{if(!O)return;let U=F[O]++,$=0;for(let H=0;H<O;H++)$=$<<1|U&1,U>>=1;for(;$<B.length;$+=1<<O)B[$]=O<<16|I}),{of:B,mask:B.length-1}},m=()=>{let T=v(14);if(!T)return null;let W=new Array(21).fill(0),B=[17,18,19,20,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15,16],N=v(5);for(let I=0;I<N;I++)W[B[I]]=v(3);let F=w(W),O=new Array(T).fill(0);for(let I=0;I<T;){let U=S(F);if(U<17)O[I++]=U;else if(U===17)I+=v(3)+3;else if(U===18)I+=v(7)+11;else{let $=U===19?v(2)+3:v(7)+7,H=O[I-1];for(;$-- >0;)O[I++]=H}}return w(O)},g=o.getUint16(s,!0),d=o.getUint16(s+2,!0),b=[n(s+4),n(s+8),n(s+12)],_=s+20+20*h,E=new Uint32Array(g),k=new Uint32Array(d);l(_,b[0]);{let T=[m(),m(),m()],W=m(),B=v(1),N=[16,16,16],F=0;for(let O=0;O<g;O++){F=F+S(W)&7;for(let I=0;I<(B?1:3);I++)N[I]=N[I]+S(T[N[I]<=9?0:N[I]<=21?1:2])&31;B&&(N[1]=N[2]=N[0]),E[O]=(N[0]<<3|N[1]<<11|N[2]<<19|(F<<5|F<<2|3)<<24)>>>0}}l(_+b[0],b[1]);{if(v(2))throw new Error("a shared palette");let T=v(1),W=T?null:m(),B=[0,0,0,0],N=[3,2,0,1];for(let F=0;F<d;F++){let O=0;for(let I=0;I<4;I++){let U=B[I]=T||!F?v(8):S(W)^B[I];for(let $=0;$<4;$++){let H=N[U>>2*$&3],D=4*$+I,C=D&7,V=D>>3;O|=(H&1)<<8*(3-V)+C|H>>1<<8*(1-V)+C}}k[F]=O>>>0}}l(_+b[0]+b[1],b[2]);let z=m(),f=m(),M=m(),L=m(),R=v(13),A=[];for(let T=0;T<h;T++){let W=Math.max(1,a>>T),B=Math.max(1,i>>T),N=W+3>>2,F=B+3>>2,O=new Uint32Array(2*N*F),I=new Uint32Array(R),U=s+20+20*T,$=R>>1,H=0,D=0,C=0,V=0,ee=0,ae=new Uint16Array(N),X=new Uint8Array(N+1);l(n(80+24*T)+n(U+4),n(U+8));for(let ne=0,J=0;ne<F;ne++){let oe=0;for(let he=0;he<N;he++){he&1||(ne&1?D=X[he]:(V?(V--,D=C):(D=S(z),D===256?(V=y(4)+2,D=C):C=D),X[he]=D>>4));let Z=D&3,te=ae[he];D>>=2,Z===1?ee=te:Z===2?ee=oe:Z===3&&(ee+=S(f),ee>=g&&(ee-=g)),oe=te,ae[he]=ee;let Y;if(H)H--,Y=d;else if(Y=S(M),Y===d+R){let Q=S(L);H=(Q===63?y(7):Q)+2,Y=d}if(Y>=d){let Q=Y-d;Y=I[Q],Q&&(I[Q]=I[Q>>1],I[Q>>1]=Y)}else I[$++]=Y,$===R&&($=R>>1);O[J++]=E[ee],O[J++]=k[Y]}}A.push({data:new Uint8Array(O.buffer),width:W,height:B})}return{width:a,height:i,levels:A,srgb:t[r+13]===1&&t[r+14]===2}}var js=class{#e=null;#t="";#o=[];#n=typeof Worker>"u";#r(t){return this.#n?new Promise(o=>o(rm(t))):(this.#e||(this.#t=URL.createObjectURL(new Blob([`const etcOf=${rm.toString()};onmessage=({data})=>{try{const p=etcOf(data);postMessage(p,p.levels.map((l)=>l.data.buffer))}catch(e){postMessage({wrong:e.message})}}`],{type:"text/javascript"})),this.#e=new Worker(this.#t),this.#e.onmessage=({data:o})=>{let[n,r]=this.#o.shift();o.wrong?r(new Error(o.wrong)):n(o)},this.#e.onerror=o=>{for(let[,n]of this.#o.splice(0))n(new Error(o.message||"the pictures' worker stopped"))}),new Promise((o,n)=>{this.#o.push([o,n]),this.#e.postMessage(t,[t])}))}async _createTexture(t){let{width:o,height:n,levels:r,srgb:s}=await this.#r(t),a=new Lf(r,o,n,hf,Go);return a.minFilter=r.length>1?Mr:Qt,a.magFilter=Qt,a.generateMipmaps=!1,a.needsUpdate=!0,a.colorSpace=s?So:vf,a}load(t,o,n,r){fetch(t).then(s=>{if(!s.ok)throw new Error(t+" "+s.status);return s.arrayBuffer()}).then(s=>this._createTexture(s)).then(s=>o?.(s)).catch(s=>r?.(s))}dispose(){this.#e?.terminate(),this.#t&&URL.revokeObjectURL(this.#t),this.#e=null,this.#t="";for(let[,t]of this.#o.splice(0))t(new Error("let go"))}};var{sin:uo,cos:un,PI:fn,min:po,max:mo,hypot:sm,abs:Pl,sqrt:mx}=Math,Ks=2*fn,Ol=(e,t,o)=>e+(t-e)*o,dx=.4,px=.02,hx=1.15,vx=new Le;var mn=7,im=[.9,1.02,1.08,1.04,.92,.66],Cl=.088,lm={full:[0,3,1,4,0,2,5,mn,mn],light:[0,3,1,4,2,mn,mn]},xx=[[0,.045],[.25,.25],[.5,.435],[.75,.58],[.91,.64],[.985,.61],[.99,.52],[.955,.4],[.915,.27],[.87,.135],[.815,.02],[.755,-.045],[.5,-.05],[.25,-.035],[0,-.03]],gx=[[0,.02],[.25,.065],[.5,.065],[.67,.02],[.755,-.09],[.768,-.23],[.725,-.375],[.635,-.5],[.505,-.59],[.355,-.62],[.215,-.575],[.105,-.45],[.045,-.29],[0,-.11]],yx=(e,t)=>{let o=e.length-1,n=po(o-1e-6,mo(0,t*o)),r=Math.floor(n),s=n-r,a=i=>e[mo(0,po(o,i))];return[0,1].map(i=>{let h=a(r-1)[i],x=a(r)[i],p=a(r+1)[i],c=a(r+2)[i];return .5*(2*x+(p-h)*s+(2*h-5*x+4*p-c)*s*s+(3*x-h-3*p+c)*s*s*s)})};function wx(e,t,o){let n=yx(t?gx:xx,o),r=(i,h)=>mo(0,1-Pl(o-i)/h),s=mo(0,po(1,(n[0]-.35)/.3)),a=1;return e===1&&(a+=t?.13*r(.5,.09):.1*r(.34,.07)-.05*r(.46,.12)),e>=2&&e<=4&&(a+=s*(t?-.024*un(o*Ks*12)+(e===2?0:.1*r(.5,.06)):-.018*un(o*Ks*12)+.055*r(.41,.05)-.045*r(.56,.1))),e===5&&(a-=t?.05:.03*r(.4,.2)),[n[0]*a,n[1]*a]}var Xs={fly:[.0022,.003],dragon:[.0034,.0078]},Fl=4;function bx(e){let t={pos:[],nor:[],part:[],ink:[],index:[]},o={pos:[],nor:[],part:[],ink:[],index:[],ghost:[]},n=(a,i,h,x,p)=>(a.pos.push(...i),a.nor.push(...h),a.part.push(...x),a.ink.push(...p),a.pos.length/3-1);e.forEach((a,i)=>{let h=(c,u,l=0)=>c.forEach(([v,S,y,w,m],g)=>{let d=c[mo(0,g-1)],b=c[po(c.length-1,g+1)],_=-(b[1]-d[1])/(Pl(b[0]-d[0])+1e-6);for(let E=0;E<u;E++){let k=E/u*Ks,z=sm(1,_),f=n(t,[S*un(k),w+y*uo(k),v],[un(k)/z,uo(k)/z,_/z],[i,0,l,a],l?[m,uo(k),un(k)]:m);if(g){let M=f-u,L=f-E+(E+1)%u;t.index.push(M,L-u,f,L-u,L,f)}}}),x=([c,u,l],[v,S,y],w,m,g,d=0)=>{let b=t.pos.length/3;for(let _=0;_<=m;_++)for(let E=0;E<w;E++){let k=fn*_/m,z=E/w*Ks,f=[uo(k)*un(z),un(k),uo(k)*uo(z)];if(n(t,[c+v*f[0],u+S*f[1],l+y*f[2]],[f[0]/v,f[1]/S,f[2]/y].map((M,L,R)=>M/sm(...R)),[i,0,d,a],g),_){let M=b+_*w+E,L=b+_*w+(E+1)%w;_>1&&t.index.push(M-w,L-w,M),_<m&&t.index.push(L-w,L,M)}}},p=(c,u,l)=>c.forEach((v,S)=>{let y=u*(1-.45*S/(c.length-1)),w=n(t,[v[0]-y,v[1],v[2]],[0,1,0],[i,0,0,a],l);n(t,[v[0]+y,v[1]+y,v[2]],[0,1,0],[i,0,0,a],l),S&&t.index.push(w-2,w-1,w,w-1,w+1,w)});if(a<6){let c=Cl*im[a],u=[[.42,.4,.34],[.34,.32,.12],[.075,.05,.038],[.19,.07,.03],[.26,.13,.045],[.21,.24,.4]][a],l=u.map((m,g)=>m*.3+[.01,.008,.008][g]),v=u.map((m,g)=>m*.62+[.02,.014,.008][g]),S=im[a],y=m=>m.map(g=>g*S),w=[[-.0282,4e-4,4e-4,4e-4,l],[-.0274,.0022,.0021,5e-4,l],[-.025,.0029,.0028,6e-4,u],[-.0226,.0024,.0024,6e-4,l],[-.0206,.0036,.0037,8e-4,u],[-.0165,.0055,.0058,.001,u],[-.011,.0062,.0065,.001,u],[-.0055,.0055,.0056,6e-4,u],[-.0016,.0037,.0037,2e-4,l]];for(let m=0;m<6;m++){let g=.0012+m*.0052,d=[.0039,.0043,.0043,.0039,.0031,.0018][m],b=-42e-5*m*(1+.12*m);w.push([g,d*.9,d*.88,b,l],[g+.0024,d,d,b-1e-4,v])}w.push([.0318,3e-4,3e-4,-.0046,l]),h(w.map(([m,g,d,b,_])=>[m*S,g*S,d*S,b*S,_]),7);for(let m of[-1,1]){x(y([m*.0023,.0011,-.0262]),y([.0013,.0017,.0017]),6,4,[.03,.022,.018],1),p([[m*.001,.0024,-.0268],[m*.0052,.0062,-.035],[m*.0092,.0088,-.0425],[m*.0118,.0096,-.048]].map(y),62e-5*S,[.1,.075,.055]),x(y([m*.0122,.0097,-.0492]),y([.001,.001,.0024]),5,3,[.16,.1,.05]);for(let g of[-.017,-.011,-.006])p([[m*.003,-.003,g],[m*.0088,-.0052,g-.002],[m*.0108,-.0138,g]].map(y),6e-4*S,[.1,.075,.055])}for(let m=0;m<28;m++){let g=-.5+m*.618%1*(fn+1),d=-.0215+.0185*(m*.382%1),b=.0052+.001*uo((d+.0215)/.0185*fn),_=[un(g),uo(g),0],E=[_[0]*b*.92,.001+_[1]*b*.95,d],k=.0013+4e-4*(m%3),z=u.map(M=>M*(.75+.16*(m%5))),f=[[-_[1]*k,_[0]*k,0],[_[1]*k,-_[0]*k,0],[_[0]*.0016,_[1]*.0016,.0046]].map(M=>n(t,y(E.map((L,R)=>L+M[R])),_,[i,0,0,a],z));t.index.push(...f)}{let m=[[-1,-1],[1,-1],[-1,1],[1,1]].map(([g,d])=>(o.ghost.push(0),n(o,[g*.088*S-.006,-.005,d*.072*S+.012],[0,1,0],[i,0,0,a],[g,d,0])));o.index.push(m[0],m[2],m[1],m[1],m[2],m[3])}for(let m of[-1,1])for(let g of[1,0]){let _=(g?-.0052:-.0105)*S,[E,k]=Xs.fly,z=[i,m*(1+g)],f=(T,W,B)=>{let N=W/B,[F,O]=wx(a,g,N).map(U=>U*T),I=.06*uo(po(1,F)*fn)*(1-.4*g)+(g?-.008:.01);return n(t,[m*(E+F*c),k+I*c,_-O*c],[-m*.18*un(po(1,F)*fn),1,0],[...z,T,a],[F,O,N])},M=n(t,[m*E,k,_],[0,1,0],[...z,0,a],[0,0,0]),L=Array.from({length:13},(T,W)=>f(.4,W,12)),R=Array.from({length:13},(T,W)=>f(.74,W,12)),A=Array.from({length:37},(T,W)=>f(1,W,36));for(let T=0;T<12;T++){t.index.push(M,L[T],L[T+1],L[T],R[T],L[T+1],L[T+1],R[T],R[T+1]);for(let W=0;W<3;W++)t.index.push(W<2?R[T]:R[T+1],A[T*3+W],A[T*3+W+1]);t.index.push(R[T],A[T*3+2],R[T+1])}}}else{let c=[.03,.04,.026],u=[.3,.42,.08];for(let g of[-1,1])x([g*.0034,.0012,-.0292],[.004,.0044,.0043],10,7,[.045,.2,.165],1);x([0,-.0016,-.0318],[.003,.003,.0026],7,5,u),x([0,.0036,-.0316],[.0013,.0011,.0012],5,3,u),h([[-.0252,.0016,.0016,0,0],[-.024,.0028,.003,0,.04],[-.0215,.005,.0058,-4e-4,.15],[-.017,.0064,.0078,2e-4,.35],[-.011,.0067,.0082,.001,.6],[-.0055,.0056,.0066,.0012,.82],[-.0018,.0036,.004,.001,.97],[-4e-4,.0028,.0028,8e-4,1]],12,3);let l=[.0034,.004,.0027,.0025,.0026,.0028,.0031,.0032,.0029,.0022],v=[.6,.9,1.2,1.2,1.2,1.15,1.05,.8,.7,.55],S=v.reduce((g,d)=>g+d,0),y=[],w=-8e-4,m=g=>{let d=g/.08;return 8e-4+.003*uo(d*fn*.8)-.0062*d*d};l.forEach((g,d)=>{let b=.08*v[d]/S,_=l[d+1]??.0016;for(let[E,k]of[[0,.84],[.12,1],[.9,1.02]]){let z=w+b*E,f=Ol(g,_,mo(0,E-.1)/.9)*k;y.push([z,f,f*.92,m(z),d+po(.999,E)])}w+=b}),y.push([w,9e-4,9e-4,m(w),9.999]),h(y,8,2);for(let g of[-1,1]){p([[g*8e-4,m(w)+2e-4,w-6e-4],[g*.0022,m(w)+4e-4,w+.004],[g*.0019,m(w),w+.0078]],.001,c);for(let[d,b]of[-.0225,-.0195,-.0165].entries())p([[g*.003,-.0048,b],[g*.0062,-.0092,b-.003],[g*.0026,-.012,b-.007+.001*d]],45e-5,c)}for(let g=0;g<Fl;g++)for(let d of[-1,1])for(let b of[1,0])r(i,d,b,.066,a,g)}});function r(a,i,h,x,p,c){let[l,v]=Xs.dragon,S=h?-.0068:-.0142,y=m=>{let g=mx(mo(0,1-mo(0,(m-.8)/.2)**2)),d=(.0022+.0016*uo(m*fn)-6e-4*mo(0,1-Pl(m-.47)/.05))*g,b=(h?Ol(.006,.0165,po(1,m/.16)**.7)*(1-.34*mo(0,m-.22)/.78):Ol(.003,.0122,po(1,m/.34)**.8)*(1-.1*mo(0,m-.5)/.5))*g;return[d,-b]},w=-1;for(let m=0;m<=10;m++){let g=1-(1-m/10)**1.35,d=(h?.05:-.075)*x*g,[b,_]=y(g),E=[b,_*.45,_].map((k,z)=>{let f=n(o,[i*(l+g*x),v+.03*x*uo(g*fn)-(z===1?5e-4:0),S+d-k],[z===0?.1:0,1,z===0?-.25:.12],[a,i*(1+h),g,p],[g*x,k,z===0?0:(b-k)/(b-_)]);return o.ghost.push(c),f});w>=0&&o.index.push(w,w+1,E[0],w+1,E[1],E[0],w+1,w+2,E[1],w+2,E[2],E[1]),w=E[0]}}let s=a=>{let i=new Ve;for(let[h,x,p]of[["position",3,a.pos],["normal",3,a.nor],["part",4,a.part],["ink",3,a.ink],...a.ghost?[["ghost",1,a.ghost]]:[]])i.setAttribute(h,new dt(p,x));return i.setIndex(a.index),i.boundingSphere=new _o(new j,1e4),i};return{solid:s(t),clear:s(o)}}var cm=e=>e.map(t=>t.toFixed(4)).join(", "),Sx=e=>`attribute vec4 part; attribute vec3 ink; uniform vec4 flyAt[${e}], flyHow[${e}]; uniform vec3 flyGive[${e}]; uniform float flyClock, flyAll; varying vec4 vPart; varying vec3 vInk, vFace, vAt, vOwn; varying vec2 vShow;
#ifdef GHOSTS
attribute float ghost;
#endif
vec3 about(vec3 v, vec3 lean, float yaw) { float s = sin(lean.x), c = cos(lean.x); v = vec3(c * v.x - s * v.y, s * v.x + c * v.y, v.z); s = sin(lean.y); c = cos(lean.y); v = vec3(v.x, c * v.y - s * v.z, s * v.y + c * v.z); s = sin(yaw); c = cos(yaw); return vec3(c * v.x + s * v.z, v.y, c * v.z - s * v.x); }
void main() {
  int k = int(part.x + .5); vec4 a = flyAt[k], h = flyHow[k]; h.w *= flyAll; vec3 give = flyGive[k]; vec3 p = position, n = normal; vPart = part; vInk = ink; vShow = vec2(1., 0.);
  if (part.y != 0.) {
    float side = sign(part.y), hind = abs(part.y) - 1., up, more = 0., swing = 0.; vec2 hinge = part.w > 5.5 ? vec2(${cm(Xs.dragon)}) : vec2(${cm(Xs.fly)});
    float x = abs(p.x) - hinge.x, y = p.y - hinge.y, r = x / ${(Cl*1).toFixed(3)};
    #ifdef GHOSTS

      float q = ghost / ${(Fl-1).toFixed(1)} * 3.14159; up = mix(.05 - .10 * hind, .13 + (.60 - .10 * hind) * cos(q) + .055 * sin(flyClock * 23. + ghost * 1.7 + hind * 2.2 + part.x), h.z); swing = .42 * (up - .13) * h.z; vShow = vec2(mix(step(ghost, .5), .30 + .34 * abs(cos(q)), h.z), h.z); more = .10 * sin(up * 2.) * h.z;
    #else

      up = h.z * (1. - .10 * hind) + give.x * .30 * hind; more = give.x * (.62 * r + .95 * clamp(p.z / ${Cl.toFixed(3)} + .10, -.25, .7) * smoothstep(.05, .5, r)); swing = .10 * give.x;
    #endif
    float mean = up + .5 * more, t = sin(mean), u = cos(mean), tn = sin(up + more), un = cos(up + more), nx = n.x * side; p = vec3(side * (hinge.x + x * u - y * t), hinge.y + x * t + y * u, p.z + x * swing); n = vec3(side * (nx * un - n.y * tn), nx * tn + n.y * un, n.z);
  }
  #ifdef GHOSTS
  else if (part.w < 5.5) { vShow = vec2(give.z, 2.); h.w *= step(.01, give.z); }
  #endif
  else if (part.z > 1.5 && part.z < 2.5) { float z = max(0., p.z); p.y += give.y * z * z * 5.; n.z -= give.y * z * 10. * n.y; }
  vOwn = p; p = about(p * h.w, h.xyz, a.w) + a.xyz; vFace = about(n, h.xyz, a.w); vAt = p; vec4 e = viewMatrix * vec4(p, 1.); if (vShow.y > 1.5) e.xyz *= 1. - .005 / length(e.xyz); gl_Position = h.w < .01 ? vec4(2., 2., 2., 1.) : projectionMatrix * e;
}`,fm=`const vec3 SUN = vec3(.840, .242, .485);

vec3 daylight(vec3 n, float thin) { float d = dot(n, SUN), through = thin * smoothstep(.02, .30, -d), lit = smoothstep(-.02, .13, d), high = smoothstep(.70, .80, d); vec3 c = mix(vec3(.44, .47, .69), vec3(1.18, 1.05, .86), lit); c = mix(c, vec3(1.30, 1.20, 1.02), high * .8); return mix(c, vec3(1.22, 1.00, .66), .80 * through) * (.90 + .10 * n.y); }`,_x=`float wpSpot(vec2 q, vec2 at, vec2 r, float px) { float d = length((q - at) / r); return 1. - smoothstep(1. - px / r.x, 1. + px / r.x, d); }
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
}`,Ex=`varying vec4 vPart; varying vec3 vInk, vFace, vAt, vOwn; varying vec2 vShow; ${fm}
${_x}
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
}`.replace("part_wing(vPart.y)","abs(vPart.y) > .5"),Mx=`varying vec4 vPart; varying vec3 vInk, vFace, vAt, vOwn; varying vec2 vShow; ${fm}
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
}`;function um({scene:e,phone:t=!1}){let o=t?lm.light:lm.full,n=o.length,r=Array.from({length:n},()=>new ot),s=Array.from({length:n},()=>new ot),a=Array.from({length:n},()=>new j),i=new Float64Array(n).fill(-9),h={value:0},x={value:1},{solid:p,clear:c}=bx(o),u={flyAt:{value:r},flyHow:{value:s},flyGive:{value:a},flyClock:h,flyAll:x},l=(E,k,z)=>{let f=new Re(E,new St({uniforms:u,vertexShader:Sx(n),fragmentShader:k,side:ct,fog:!1,...z}));return f.frustumCulled=!1,f.visible=!1,f.matrixAutoUpdate=!1,e.add(f),f},v=l(p,Ex,{}),S=l(c,Mx,{transparent:!0,depthWrite:!1,defines:{GHOSTS:Fl}});v.name="insects",S.name="insect_wings",S.renderOrder=3;let y=E=>o.flatMap((k,z)=>(E==="butterfly"?k<6:k===E)?[z]:[]);function w(E,k,z,f,M,L,R,A,T=1,W=0){let B=h.value-i[E],N=s[E],F=a[E];if(i[E]=h.value,B>.12||B<0||!(N.w>0))F.x=F.y=0;else if(B>0){let O=po(1,B*42),I=(U,$)=>mo(-$,po($,U));o[E]<6&&(F.x+=(I((N.z-A)/B*.026,.46)-F.x)*O),F.y+=(I((N.y-R)/B*.1,.4)-F.y)*po(1,B*14)}F.z=W,r[E].set(k,z,f,M),s[E].set(L,R,A,T)}let m=new Le,g=new It,d=new _o,b=E=>(d.radius=dx,d.center.set(E.x,E.y,E.z),g.intersectsSphere(d)?!0:(d.center.y=2*px-E.y,g.intersectsSphere(d)));function _(E){let k=!1,z=!1;if(x.value>0){E.updateWorldMatrix(!0,!1);let f=m.copy(E.projectionMatrix).elements;for(let M of[0,5,8,9])f[M]/=hx;g.setFromProjectionMatrix(m.multiply(vx.copy(E.matrixWorld).invert()));for(let M=0;M<n&&!(k&&z);M++)s[M].w>0&&!(k&&o[M]<mn&&!(a[M].z>.01))&&b(r[M])&&(k=!0,z||=o[M]===mn||a[M].z>.01)}v.visible=k,S.visible=z}return{mesh:v,wings:S,roll:o,of:y,pose:w,at:r,how:s,give:a,clock:h,all:x,held:!1,away:E=>{s[E].w=0},look:_,show(){let E=x.value>0;v.visible=E&&s.some(k=>k.w>0),S.visible=E&&o.some((k,z)=>(k===mn||a[z].z>.01)&&s[z].w>0)}}}var{sin:Jt,cos:dn,PI:ql,min:kx,max:pm,abs:Gl,hypot:mm,sqrt:hm}=Math,Wn=2*ql,zx=(e,t,o)=>e+(t-e)*o,Ys=[36,52],Ro=.02,Ul=[{at:[-14.6,-14.2],r:1.5,pads:7},{at:[23.2,20.6],r:1.3,pads:5}],Lx=[[10.75,15.08,2.5],[-8.9,-18.1,2.4]],Tx=(e,t)=>{let o=e-nt.centre[0],n=t-nt.centre[1];return Gl(o*nt.axis[0]+n*nt.axis[1])<5.5&&Gl(n*nt.axis[0]-o*nt.axis[1])<2.4},dm=[-.72,-.17];function vm(e){let t=5190,o=()=>(t=Math.imul(t,1664525)+1013904223>>>0)/4294967296,n=[];for(let r of Ul){let s=[];for(let a=0;a<9e3&&s.length<r.pads;a++){let i=o()*Wn,h=r.r*hm(o()),x=r.at[0]+dn(i)*h*1.25,p=r.at[1]+Jt(i)*h,c=o()*Wn,u=o(),l=e(x,p);if(l==null||l<dm[0]||l>dm[1]||Lx.some(([S,y,w])=>mm(x-S,p-y)<w)||Tx(x,p))continue;let v=.085+.085*u**1.3;s.some(S=>mm(S[0]-x,S[2]-p)<.98*(S[3]+v))||s.push([x,l,p,v,c,u])}n.push(...s)}return{pads:n}}function xm(e,{level:t,time:o},n=!1){let r=vm(e).pads,s=[],a=[],i=[],h=[],x=n?16:22,p=(S,y,w)=>(s.push(...S),a.push(y[0],y[1]),i.push(...w),s.length/3-1);for(let[S,,y,w,m,g]of r){let d=g>.82?.02:.004,b=[0,.5,.86,1],_=s.length/3;b.forEach((E,k)=>{for(let z=0;z<=x;z++){let f=m+.2+(Wn-.4)*z/x,M=1+.03*Jt(f*5+g*30)+.02*Jt(f*9),L=w*E*(k?M:0),R=k?1:0;p([S+dn(f)*L*R,Ro+.007+d*E**4*(1+.5*Jt(f*3+g*9))+.0025*E*E*Jt(f*4+g*20),y+Jt(f)*L*R],[S,y],[g*.9,(f-m)/Wn,E])}});{let E=s.length/3,k=pm(4,Math.round(Wn*w/.23));for(let z=0;z<=x;z++)for(let f of[0,1]){let M=m+Wn*z/x,L=w*1.03+.075*f;p([S+dn(M)*L,Ro+.012,y+Jt(M)*L],[S,y],[4+g*.9,z/x*k,f])}for(let z=0;z<x;z++){let f=E+z*2;h.push(f,f+2,f+1,f+1,f+2,f+3)}}for(let E=0;E<b.length-1;E++)for(let k=0;k<x;k++){let z=_+E*(x+1)+k;E&&h.push(z,z+1,z+x+1),h.push(z+1,z+x+2,z+x+1)}}let c=r.filter((S,y)=>y%4===1&&S[5]<.8);c.forEach(([S,,y,w,m,g],d)=>{let b=m+3,_=S+dn(b)*w*1.05,E=y+Jt(b)*w*1.05,k=.07+.02*(g*7.3%1),z=d%4===3?.55:1;if([[5,1,.16,.024,1],[7,.94,.42,.021,2],[6,.74,.78,.017,2],[5,.5,1.12,.012,2]].forEach(([M,L,R,A,T],W)=>{for(let B=0;B<M;B++){let N=m+(B+W*.37)/M*Wn,F=k*L,O=zx(1.35,R,z),I=dn(N),U=Jt(N),$=s.length/3;for(let H=0;H<=3;H++)for(let D=-1;D<=1;D++){let C=H/3,V=A/.024*.3*k*Jt(ql*kx(1,.12+C*.8))**.8*(H===3?.1:1)*D,ee=F*Jt(O)*C+F*.22*C*C-F*.16*(1-Gl(D))*Jt(ql*C);p([_+I*(F*dn(O)*C+.006)-U*V,Ro+.012+.004*W+ee,E+U*(F*dn(O)*C+.006)+I*V],[S,y],[T+g*.9,D,C])}for(let H=0;H<3;H++)for(let D=0;D<2;D++){let C=$+H*3+D;h.push(C,C+1,C+3,C+1,C+4,C+3)}}}),z===1)for(let M=0;M<14;M++){let L=M*2.4,R=.004+.016*hm(M/14),A=dn(L),T=Jt(L),W=Ro+.03+.014*(1-M/20),B=s.length/3;p([_+A*R*.5-T*.002,Ro+.018,E+T*R*.5+A*.002],[S,y],[3,0,0]),p([_+A*R*.5+T*.002,Ro+.018,E+T*R*.5-A*.002],[S,y],[3,0,0]),p([_+A*R*1.3,W,E+T*R*1.3],[S,y],[3,0,1]),h.push(B,B+1,B+2)}});let u=new Ve;u.setAttribute("position",new dt(s,3)),u.setAttribute("floats",new dt(a,2)),u.setAttribute("made",new dt(i,3)),u.setIndex(h),u.computeVertexNormals();{let S=u.attributes.normal;for(let y=0;y<S.count;y++)S.getY(y)<0&&S.setXYZ(y,-S.getX(y),-S.getY(y),-S.getZ(y))}let l=new Ot({side:ct});l.name="water_lilies",l.customProgramCacheKey=()=>"water-lilies",l.onBeforeCompile=S=>{Object.assign(S.uniforms,{lilyLevel:t,lilyTime:o}),S.vertexShader=`attribute vec2 floats; attribute vec3 made; uniform float lilyLevel, lilyTime; varying vec3 vLily;
`+S.vertexShader.replace("#include <begin_vertex>",`vec3 transformed = position; vLily = made;
      { vec2 arm = position.xz - floats; float a = lilyTime * .62 + floats.x * 1.9 + floats.y * 1.3; transformed.y += lilyLevel - ${Ro.toFixed(3)} + .0016 * sin(a * 1.7) + dot(arm, vec2(sin(a), cos(a * .83))) * .018; transformed.xz += .012 * vec2(sin(a * .57), cos(a * .43)); transformed = mix(transformed, vec3(floats.x, ${(Ro-.05).toFixed(3)}, floats.y), smoothstep(${Ys[0].toFixed(1)}, ${Ys[1].toFixed(1)}, distance(cameraPosition.xz, floats))); }`),S.fragmentShader=`varying vec3 vLily;
`+S.fragmentShader.replace("#include <color_fragment>",Rx)};let v=new Re(u,l);return v.name="water_lilies",v.userData.pads=r.length,v.userData.flowers=c.length,u.computeBoundingSphere(),v}var Il={toward:[-.866,-.5],run:1.02};function gm(e,{level:t},o=!1){let n=o?9:14,r=[],s=[],a=[];for(let[p,,c,u,l]of vm(e).pads){let v=pm(.03,Ro-e(p,c)),S=v*Il.run;for(let[y,w,m,g,d,b]of[[-.012,-.008,1.02,1.2,0,.34],[Il.toward[0]*S,Il.toward[1]*S,.84,1.1+.35*v,v/1.33,.52*Math.exp(-v*.9)]]){let _=r.length/3,E=p+y,k=c+w,z=(f,M,L)=>{r.push(E+dn(M)*u*f,Ro+.0035,k+Jt(M)*u*f),s.push(d,L)};z(0,0,b);for(let[f,M]of[[m*.82,b],[m*g,0]])for(let L=0;L<n;L++)z(f,l+L/n*Wn,M);for(let f=0;f<n;f++){let M=_+1+f,L=_+1+(f+1)%n;a.push(_,L,M,M,L,M+n,L,L+n,M+n)}}}let i=new Ve;i.setAttribute("position",new dt(r,3)),i.setAttribute("shade",new dt(s,2)),i.setIndex(a),i.computeBoundingSphere();let h=new St({uniforms:{lilyLevel:t},transparent:!0,depthWrite:!1,fog:!1,side:ct,vertexShader:`attribute vec2 shade; uniform float lilyLevel; varying float vShade; void main() { vec3 p = position; p.y += lilyLevel - ${Ro.toFixed(3)}; float far = distance(cameraPosition.xz, p.xz); vShade = shade.y * (1. - smoothstep(${(Ys[0]*.7).toFixed(1)}, ${Ys[0].toFixed(1)}, far)); p.xz += (cameraPosition.xz - p.xz) * shade.x / (shade.x + max(.05, cameraPosition.y - p.y)); gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.); }`,fragmentShader:`varying float vShade; void main() { gl_FragColor = vec4(.010, .034, .040, vShade);
      #include <colorspace_fragment>
    }`}),x=new Re(i,h);return x.name="lily_shade",x.renderOrder=2,x}var Rx=`
{ float kind = floor(vLily.x + .0001), id = (vLily.x - kind) / .9; vec3 c;
  if (kind < .5) { float k = vLily.z, a = vLily.y * 6.28318, foot = fwidth(vLily.z), near = 1. - smoothstep(.05, .20, foot); float vein = abs(fract(vLily.y * 17. + .5) - .5) * 2.; vein = smoothstep(.16 + .10 * k, .02, vein) * smoothstep(.05, .3, k); float web = smoothstep(.30, .0, abs(fract(k * 7. + .25 * sin(a * 17.)) - .5)) * .3 * smoothstep(.2, .6, k);
    c = mix(vec3(.062, .170, .040), vec3(.185, .330, .070), fract(id * 7.31)); c = mix(c, vec3(.340, .390, .090), .55 * step(.86, fract(id * 13.7))); c *= .84 + .22 * k + .10 * sin(a * 3. + id * 20.); c = mix(c, c * 1.55 + .015, vein * .62 * near + web * near * .4); c = mix(c, vec3(.300, .110, .045), .70 * smoothstep(.90, 1., k + .03 * sin(a * 6. + id * 40.))); c = mix(c, vec3(.330, .245, .070), .6 * smoothstep(.55, .9, sin(a * 2. + id * 31.) * sin(k * 5. + id * 17.)));
    if (!gl_FrontFacing) c = mix(c, vec3(.260, .090, .060), .0); }
  else if (kind < 1.5) { c = mix(vec3(.360, .420, .190), vec3(.880, .760, .700), smoothstep(.05, .7, vLily.z)); }
  else if (kind < 2.5) { c = mix(vec3(.860, .610, .520), vec3(.960, .930, .850), smoothstep(.0, .55, vLily.z)); c *= .93 + .07 * sin(vLily.y * 14.) * (1. - smoothstep(.1, .4, fwidth(vLily.y))); c *= mix(.72, 1.06, smoothstep(.0, .5, vLily.z)); }
  else if (kind > 3.5) { float cell = floor(vLily.y), a = fract(sin(cell * 12.9 + id * 78.2) * 43758.5), b = fract(sin(cell * 39.3 + id * 11.1) * 24634.6), x = (fract(vLily.y) - .5) / mix(.22, .42, b); if (a > .36 || abs(x) > 1. || abs(vLily.z - .45 - .3 * (b - .5) + .15 * x * x) > .5 * max(.30, .8 * fwidth(vLily.z)) * (1. - x * x) || fwidth(vLily.z) > .55) discard; c = vec3(.300, .420, .440); }
  else c = mix(vec3(.760, .370, .030), vec3(.980, .720, .110), vLily.z);
  diffuseColor.rgb = c; }
`;var Vl=.02,Gr={c:new j(31.3,11.5,-3.2),r:3.4,y0:8.5,y1:14.5};function ym(e){let t=e>>>0;return()=>{t=t+1831565813>>>0;let o=t;return o=Math.imul(o^o>>>15,o|1),o^=o+Math.imul(o^o>>>7,o|61),((o^o>>>14)>>>0)/4294967296}}var On=(e,t,o)=>{let n=Math.min(1,Math.max(0,(o-e)/(t-e)));return n*n*(3-2*n)};function Ax(e,t={},{side:o=ct,blending:n=af}={}){return new St({uniforms:{uColor:{value:new at},uColor2:{value:new at},uAlpha:{value:1},uT:{value:0},...t},vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`uniform vec3 uColor, uColor2; uniform float uAlpha, uT; varying vec2 vUv;
      void main(){ vec2 p = vUv; float aa = fwidth(p.x) + fwidth(p.y); vec4 o = vec4(0.); ${e}
        o.a *= uAlpha; if (o.a < 0.02) discard; gl_FragColor = o;
        #include <colorspace_fragment>
      }`,transparent:!0,depthWrite:!1,side:o,blending:n,fog:!1})}function wm({scene:e,camera:t,groundY:o,still:n=!1,lightTier:r=!1,wind:s=null,seed:a=Math.random()*1e9|0}){let i=ym(a),h=(P,q)=>P+(q-P)*i(),x=0,p=new j,c=new j;function u(P,q,G=.7){t.getWorldDirection(p),p.y=0,p.lengthSq()<1e-6&&p.set(0,0,-1),p.normalize();let ie=Math.atan2(p.x,p.z)+(i()-.5)*G,me=h(P,q);return new j(t.position.x+Math.sin(ie)*me,0,t.position.z+Math.cos(ie)*me)}let l=um({scene:e,phone:r}),v=l.of("butterfly").map(P=>({id:P,ph:i()*10,pos:new j,vel:new j,goal:null,rest:0,h:.85,yaw:i()*6.28,perch:null,sat:0,stay:0,off:0,open:1,shown:!1,beat:i()*6.28,pace:[26,21,23,21,25,31][l.roll[P]],lift:0,nod:0,bank:0,up:0,glide:0,calm:h(1,4),kick:0,next:0,sink:0})),S={x:0,z:0,c:0};function y(P,q){let G=s?.();return S.c=G?w1(P,q,G.x,G.y,G.z):0,S.x=G?G.x*(.08+.42*S.c):0,S.z=G?G.y*(.08+.42*S.c):0,S}function w(P,q,G){let ie=l.roll[P.id],me=ie===1||ie>1&&ie<5;P.calm-=q,me&&P.calm<0&&G<.6&&(P.glide=h(.3,.8),P.calm=h(1.6,5)+P.glide),P.glide=Math.max(0,P.glide-q),P.glide||(P.beat+=q*P.pace*(.82+.45*G+.1*Math.sin(x*1.3+P.ph)));let ze=Math.sin(P.beat+.55*Math.sin(P.beat)),We=P.glide>0,je=.8+.26*Math.sin(P.beat/6.283*2.4+P.ph)*(1-G)+.2*G,bt=We?.34+.05*Math.sin(x*9+P.ph)+.1*S.c:.66-.06*je+.7*je*ze;return P.open+=(bt-P.open)*(We?Math.min(1,q*14):Math.min(1,q*60)),P.sink+=((We?1:0)-P.sink)*Math.min(1,q*5),P.lift=We?0:-.013*je*Math.sin(P.beat+.55*Math.sin(P.beat)-.5),P.nod=We?-.05:.1*je*Math.cos(P.beat),ze}let m=new Le,g=[],d={x0:-14,x1:38,z0:-20,z1:18},b=(P,q)=>(P-29.7)**2+(q+3.07)**2<1.9,_=b;function E(P,q,G){for(let ie=0;ie<30;ie++){let me=P?new j(P.x+h(-G,G),0,P.z+h(-G,G)):new j(h(d.x0,d.x1),0,h(d.z0,d.z1));if(!(P&&Math.hypot(me.x-P.x,me.z-P.z)<q)&&o(me.x,me.z)>.25&&!_(me.x,me.z))return me}return null}let k=!1,z=!1,f=h(15,35);function M(P){let q=v[0],G=P?new j(P.x,0,P.z):E(u(5,8,.3),0,1.5);return G?(q.pos.set(G.x,o(G.x,G.z)+q.h,G.z),q.goal=E(G,1,3),z=!0,!0):!1}let L=(P,q)=>(P[0]-q[0])**2+(P[1]-q[1])**2+(P[2]-q[2])**2,R=P=>P.stay>1e5,A=null,T=null,W=h(60,150);function B(P,q,G){return L([t.position.x,t.position.y,t.position.z],P)>G*G?!1:(N.set(P[0],P[1],P[2]).applyMatrix4(m),N.z<1&&Math.abs(N.x)<q&&Math.abs(N.y)<q)}let N=new j,F=()=>{t.updateMatrixWorld(),m.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse)};function O(P,q,G){let ie=Math.hypot(G[0]-P,G[2]-q);for(let me=0;me<ie-.9;me+=.3)if(_(P+(G[0]-P)*me/ie,q+(G[2]-q)*me/ie))return!1;return!0}let I=P=>v.some(q=>q!==P&&q.pos.distanceToSquared(t.position)<64);function U(P,q){A=P,P.perch=q,P.sat=0,P.stay=h(3,6)}function $(P){let q=P.sat>0;P.perch=null,P.sat=P.stay=P.rest=0,P.off=2.5,P.lift=P.nod=0,P.beat=1.2,P.up=.9,A===P&&(A=T=null,W=x+(q?h(150,300):h(15,40)));let G=null;for(let me=0;me<12&&(G=E(P.pos,3,7),!(G&&O(G.x,G.z,[P.pos.x,0,P.pos.z])));me++);P.goal=G||E()||P.goal;let ie=Math.atan2(P.goal.z-P.pos.z,P.goal.x-P.pos.x);P.vel.set(.6*Math.cos(ie),0,.6*Math.sin(ie))}function H(){if(W=x+3,_(t.position.x,t.position.z))return;F();let P=g.filter(me=>me[3]>1&&L([t.position.x,t.position.y,t.position.z],me)>1&&B(me,.8,8)&&O(t.position.x,t.position.z,me));if(!P.length)return;let q=P[Math.floor(i()*P.length)],G=null,ie=1/0;for(let me of T?[T]:v){let ze=L([me.pos.x,0,me.pos.z],[q[0],0,q[2]]);ze<ie&&O(me.pos.x,me.pos.z,q)&&(ie=ze,G=me)}if(!G){T=null;return}T=G,ie<25?U(G,q):(G.goal=new j(q[0],0,q[2]),W=x+6)}let D=[0,1,0],C={lean:0,pitch:0};function V([P,q,G],ie){let me=Math.cos(ie),ze=Math.sin(ie);return C.lean=-Math.asin(Math.max(-1,Math.min(1,me*P-ze*G))),C.pitch=Math.atan2(ze*P+me*G,q),C}function ee(P,q,G,ie){let me=P.perch,ze=me[4]?.n||D,We=me[0]+.013*ze[0],je=me[1]+.013*ze[1],bt=me[2]+.013*ze[2],mt=c.set(We-P.pos.x,0,bt-P.pos.z),Je=mt.length(),en=0,Fo=0,Io=0;if(y(P.pos.x,P.pos.z),P.sat){P.sat+=q,P.pos.lerp(c.set(We,je,bt),Math.min(1,q*5)),Io=1,P.sat>P.shift&&(P.turn=P.yaw+h(-1.1,1.1),P.shift=P.sat+h(2.5,7)),ae(P,P.turn??P.yaw,q*1.6);let Ft=.16+1.3*On(-.1,.75,Math.sin(G*.55)+.35*Math.sin(G*1.9))*(1-.75*On(.55,.95,S.c));P.open+=(Ft-P.open)*Math.min(1,q*3.2),(P.sat>P.stay||t.position.distanceToSquared(P.pos)<.12)&&$(P)}else{let Ft=Math.min(1.1,.22+Je*.9),ha=Math.atan2(mt.z,mt.x)+Math.min(1,Je)*(.8*Math.sin(G*.9)+.5*Math.sin(G*2.3));P.vel.lerp(c.set(Math.cos(ha)*Ft,0,Math.sin(ha)*Ft),Math.min(1,q*4)),Je<.25?(P.pos.x+=(We-P.pos.x)*Math.min(1,q*3.5),P.pos.z+=(bt-P.pos.z)*Math.min(1,q*3.5)):(P.pos.addScaledVector(P.vel,q),P.pos.x+=.5*S.x*q,P.pos.z+=.5*S.z*q);let ms=je+Math.min(.7,Je*.6)+.06*Math.sin(G*3.1)*Math.min(1,Je);P.pos.y+=(ms-P.pos.y)*Math.min(1,q*3),P.vel.lengthSq()>1e-4&&Je>.12&&ae(P,Math.atan2(-P.vel.x,-P.vel.z),q*7),P.glide=0,P.calm=Math.max(P.calm,.5),w(P,q,.5);let Qn=Math.min(1,Je*6);en=P.lift*Qn,Fo=P.nod*Qn+.22*(1-Qn),Io=1-On(.02,.25,Je+Math.abs(je-P.pos.y)),Je<.02&&Math.abs(je-P.pos.y)<.02&&(P.sat=.001,P.turn=P.yaw,P.shift=h(2,5))}let qo=On(.12,0,Math.hypot(We-P.pos.x,bt-P.pos.z)+Math.abs(je-P.pos.y)),Zn=V(ze,P.yaw);l.sit?.(P.id,P.perch&&me[4]?.root?me[4]:null,Io),l.pose(P.id,P.pos.x,P.pos.y+en,P.pos.z,P.yaw,qo*Zn.lean+.03*Math.sin(G*1.3),qo*Zn.pitch+(1-qo)*(.1+Fo),P.open,ie,P.perch?qo*(.55+.45*Math.cos(P.open)):0)}let ae=(P,q,G)=>{P.yaw+=Math.atan2(Math.sin(q-P.yaw),Math.cos(q-P.yaw))*Math.min(1,G)},X=new j;function ne(P){if(k||(k=!0,v.forEach(q=>{let G=E();G&&(q.pos.set(G.x,o(G.x,G.z)+.85,G.z),q.goal=E(G,2,8))})),n&&!z){v.forEach(q=>l.away(q.id));return}if(!n&&x>=f&&I(null)&&(f=x+10),!n&&x>=f){let q=v[Math.floor(i()*v.length)],G=E(u(4,9,.5),0,1.5);G&&(q.goal=G),f=x+h(30,70)}!n&&g.length&&!A&&x>=W&&H(),A&&!R(A)&&(F(),B(A.perch,1.15,11)||$(A)),v.forEach((q,G)=>{if(!q.goal)return;let ie=x+q.ph,me=q.perch,ze=!n||q===v[0]||R(q)?1:0;if(me){ee(q,P,ie,ze);return}y(q.pos.x,q.pos.z),l.sit?.(q.id,null);let We=c.set(q.goal.x-q.pos.x,0,q.goal.z-q.pos.z),je=We.length();je<.6&&(q.rest+=P,q.rest>h(.5,3)&&(q.goal=(I(q)?E(t.position,10,22):i()<.75?E(q.pos,2,7):E())||q.goal,q.rest=0)),(q.next-=P)<0&&(q.next=h(.25,1.3),q.kick=h(-1,1),q.up=h(-.1,.28));let bt=Math.atan2(We.z,We.x)+(q.off>0?.3:1)*(.8*Math.sin(ie*.9)+.5*Math.sin(ie*2.3+G)+q.kick),mt=(je<.6?.35:1.1)*(.75+.35*Math.sin(ie*3.1));if(q.vel.lerp(X.set(Math.cos(bt)*mt+S.x,0,Math.sin(bt)*mt+S.z),Math.min(1,P*3.6)),q.off=Math.max(0,q.off-P),q.off>0)q.pos.addScaledVector(q.vel,P);else if(_(q.pos.x,q.pos.z)){let Ft=E();Ft&&(q.pos.set(Ft.x,o(Ft.x,Ft.z)+q.h,Ft.z),q.goal=E(Ft,2,8)||Ft)}else _(q.pos.x+q.vel.x*P,q.pos.z+q.vel.z*P)?(q.vel.multiplyScalar(-.6),q.goal=E(q.pos,2,7)||E()||q.goal):q.pos.addScaledVector(q.vel,P);_(q.goal.x,q.goal.z)&&(q.goal=E(q.pos,2,7)||E()||q.goal);let Je=o(q.pos.x,q.pos.z);!(Je>.1)&&q.goal&&(q.goal=E(q.pos,0,4)||E());let Fo=Math.max(Je,.02)+q.h+.26*Math.sin(ie*.8+G)+(q.up||0)-.22*q.sink,Io=Fo-q.pos.y;w(q,P,On(-.15,.45,Io)),q.pos.y+=Io*Math.min(1,P*(q.glide?1.6:3.4));let qo=q.yaw;q.vel.lengthSq()>.001&&ae(q,Math.atan2(-(q.vel.x-S.x),-(q.vel.z-S.z)),P*9);let Zn=Math.max(-.6,Math.min(.6,Math.atan2(Math.sin(q.yaw-qo),Math.cos(q.yaw-qo))/Math.max(P,.004)*.16));q.bank=(q.bank||0)+(Zn-(q.bank||0))*Math.min(1,P*7),l.pose(q.id,q.pos.x,q.pos.y+q.lift,q.pos.z,q.yaw,q.bank+.06*Math.sin(ie*1.7),.12+q.nod+.25*Math.max(-.4,Math.min(.6,Io)),q.open,ze)})}let J=l.of(mn).map(P=>({id:P,pos:new j,yaw:0,from:new j,to:new j,t0:0,hold:0,was:new j(0,-99,0),vx:0,vz:0,old:0,bank:0,tip:0})),oe=null,he=h(8,18);function Z(){t.getWorldDirection(p);let P=Ul.filter(({at:[q,G]})=>{let ie=q-t.position.x,me=G-t.position.z,ze=Math.hypot(ie,me);return ze>2&&ze<24&&(ie*p.x+me*p.z)/ze>.3});if(P.length){let{at:[q,G]}=P[Math.floor(i()*P.length)];return new j(q,Vl,G)}for(let q=0;q<24;q++){let G=u(3,16,1.1),ie=o(G.x,G.z);if(ie>-.25&&ie<.18)return G.y=Math.max(ie,Vl),G}return null}function te(P){let q=P||Z();if(!q)return!1;let G=i()<.6?1:2;return oe={t0:x,dur:h(26,48),c:q,n:G},J.forEach((ie,me)=>{let ze=h(0,6.283);ie.to.set(q.x+h(-1,1),q.y+h(.9,1.4),q.z+h(-1,1)),ie.from.set(ie.to.x+7*Math.cos(ze),ie.to.y+1.2,ie.to.z+7*Math.sin(ze)),ie.t0=x,ie.dur=1.3,ie.hold=h(.6,2),ie.pos.copy(ie.from),ie.yaw=Math.atan2(ie.from.x-ie.to.x,ie.from.z-ie.to.z),ie.look=0,ie.was.y=-99,ie.vx=ie.vz=ie.bank=ie.tip=0,me>=G&&l.away(ie.id)}),!0}let Y=0;function Q(){let P=Math.min(.1,Math.max(0,x-Y));if(Y=x,!oe){!n&&x>=he&&!te()&&(he=x+10);return}let q=x-oe.t0;if(q>oe.dur){oe=null,J.forEach(G=>l.away(G.id)),he=x+h(14,40);return}J.forEach((G,ie)=>{if(ie>=oe.n)return;let me=(x-G.t0)/G.dur;if(me>=1&&x-G.t0>G.dur+G.hold){G.from.copy(G.pos);let Je=oe.c;G.to.set(Je.x+h(-2.2,2.2),0,Je.z+h(-2.2,2.2)),G.to.y=Math.max(o(G.to.x,G.to.z),Vl)+h(.85,1.5),q>oe.dur-2&&(G.to.y+=6),G.t0=x,G.dur=.24+.1*G.to.distanceTo(G.from),G.hold=i()<.3?h(.12,.4):h(.7,2.6),G.look=h(-1.1,1.1)}let ze=1-Math.pow(1-Math.min(1,me),2.4),We=On(1,1.6,me);G.pos.lerpVectors(G.from,G.to,ze),y(G.pos.x,G.pos.z);let je=x*(1.3+.23*ie)+ie*2.1;G.pos.x+=We*(.1*S.x+.05*Math.sin(je)),G.pos.z+=We*(.1*S.z+.05*Math.sin(je*.81+1)),G.pos.y+=We*(.035*Math.sin(je*1.37)+.008*Math.sin(x*11+ie));let bt=G.to.x-G.from.x,mt=G.to.z-G.from.z;if(bt*bt+mt*mt>1e-6){let Je=Math.atan2(-bt,-mt)+(me>1.35?G.look:0);G.yaw+=Math.atan2(Math.sin(Je-G.yaw),Math.cos(Je-G.yaw))*(1-Math.exp(-P*(me>1?5:14)))}if(P>1e-4){let Je=1/P,en=(G.pos.x-G.was.x)*Je,Fo=(G.pos.z-G.was.z)*Je,Io=Math.cos(G.yaw),qo=Math.sin(G.yaw),Zn=(Qn,ds)=>Math.max(-ds,Math.min(ds,Qn)),Ft=(en-G.vx)*Je,ha=(Fo-G.vz)*Je,ms=Math.min(1,P*11);if(G.was.y>-50){let Qn=-(Ft*qo+ha*Io),ds=Ft*Io-ha*qo,Gv=Math.atan2(Math.sin(G.yaw-G.old),Math.cos(G.yaw-G.old))*Je;G.tip+=(Zn(-.02*Qn,.55)+.05*Math.sin(x*1.7+ie)*We-G.tip)*ms,G.bank+=(Zn(-.022*ds+.09*Gv,.75)+.1*Math.sin(x*2.1+ie)*We-G.bank)*ms}G.vx=en,G.vz=Fo,G.old=G.yaw,G.was.copy(G.pos)}l.pose(G.id,G.pos.x,G.pos.y,G.pos.z,G.yaw,G.bank,G.tip,1,Math.max(0,Math.min(1,q/.25,(oe.dur-q)/.8)))})}let se=!1;function de(P){se=P}let ve=`
    vec2 q = (p - .5) * 2.; float saw = abs(fract(q.y * 7. + abs(q.x) * 1.5) - .5), rib = q.x - .10 * sin(q.y * 2.2), lit = step(0., rib);
    float d = abs(rib) / (.60 * (1. - q.y * q.y) * (1. - .25 * q.y) + .07 * saw + .001), stem = step(q.y, -.80) * (1. - smoothstep(.03, .03 + 2. * aa, abs(rib)));
    o.a = max((1. - smoothstep(1. - aa * 4., 1. + aa * 4., d)) * step(-.90, q.y), stem);
    float fine = 1. - smoothstep(.02, .10, aa), vein = max(1. - smoothstep(.02, .06, abs(rib)), .5 * (1. - smoothstep(.03, .10, abs(fract(q.y * 3.5 - abs(rib) * 1.6) - .5)))) * fine;
    float dry = step(1.15, d + .55 * sin(q.y * 9. + rib * 5.) * .5 + .4 * q.y);
    o.rgb = uColor * mix(vec3(.62, .66, .74), vec3(1.22, 1.16, .98), lit); o.rgb = mix(o.rgb, o.rgb * vec3(1.25, .72, .45), .8 * dry); o.rgb = mix(o.rgb, uColor * 1.5, .55 * vein);`,fe=Array.from({length:5},()=>{let P=Ax(ve),q=new Re(new Eo(.13,.21),P);return q.visible=!1,e.add(q),{l:q,m:P,st:null}}),K=h(60,180);function re(P){let q=fe.find(ze=>!ze.st);if(!q)return;let G=h(0,Math.PI*2),ie=Gr.r*Math.sqrt(i()),me=P||new j(Gr.c.x+Math.cos(G)*ie,h(Gr.y0,Gr.y1),Gr.c.z+Math.sin(G)*ie);q.st={t0:x,p0:me.clone(),fall:h(.55,.85),sway:h(.25,.5),per:h(1.3,2.2),ph:h(0,6),a:h(0,6.283),turn:h(-1.1,1.1),tilt:h(.7,1.15),drift:new Me(h(-.1,.12),h(-.12,.12)),gone:new Me,landed:-1,lie:new Wt},q.m.uniforms.uColor.value.set(i()<.6?"#7d9a3c":i()<.5?"#b7a640":"#a7863a"),q.l.visible=!0,q.l.position.copy(me)}let ce=0,be=new j,Se=new j(0,1,0),Ne=new Wt,Te=new Wt().setFromAxisAngle(new j(1,0,0),-Math.PI/2);function ke(){let P=Math.min(.1,Math.max(0,x-ce));ce=x,!n&&x>=K&&(t.position.distanceTo(Gr.c)<70&&re(),K=x+h(120,300)),fe.forEach(q=>{let G=q.st;if(!G)return;let ie=x-G.t0;if(G.landed<0){let me=G.p0.y-G.fall*ie;y(q.l.position.x,q.l.position.z),G.gone.x+=(G.drift.x+1.5*S.x)*P,G.gone.y+=(G.drift.y+1.5*S.z)*P;let ze=ie*6.283/G.per+G.ph,We=Math.sin(ze),je=On(0,.8,ie),bt=Math.cos(G.a+.25*ie*G.turn),mt=Math.sin(G.a+.25*ie*G.turn),Je=G.p0.x+G.gone.x+G.sway*je*We*bt,en=G.p0.z+G.gone.y+G.sway*je*We*mt,Fo=o(Je,en)+.03;me+=.45*G.sway*je*We*We,q.l.position.set(Je,Math.max(me,Fo),en),q.l.quaternion.setFromAxisAngle(be.set(-mt,0,bt),G.tilt*je*(We+.18*Math.sin(ze*2.7))).multiply(Ne.setFromAxisAngle(Se,G.ph+G.turn*ie+.5*We)).multiply(Te),me<=Fo&&(G.landed=x,G.lie.setFromAxisAngle(be,h(-.25,.25)).multiply(Ne).multiply(Te))}else{let me=(x-G.landed)/6;q.l.quaternion.slerp(G.lie,1-Math.exp(-P*9)),q.m.uniforms.uAlpha.value=1-On(.5,1,me),me>1&&(q.st=null,q.l.visible=!1,q.m.uniforms.uAlpha.value=1)}})}let ye=null,Ae=null,Ze=null,Ge=!1,Qe=!1,Zt=!1,wt=h(6,12),zt={get flying(){return Ge},get gulls(){return ye},others:!1,day(P){ye?.day(P)},lit(P){zt.by=P,ye?.lit(P)},by:null},ro=()=>{Ae||=$e(()=>import("./island-gulls-XW7FMY2C.js"),"the gulls").then(({createIslandGulls:P})=>{ye=P({scene:e,camera:t,phone:r,rand:i,...Ze}),ye.lit(zt.by)}).catch(P=>console.warn("the gulls did not load; none fly",P))};function Ln(){if(!(!Ze||n&&!Zt)){if(!ye){(Qe||x>wt-4)&&ro();return}!Ge&&ye.ready&&(Qe||x>=wt&&!se&&!zt.others)&&(Qe=!1,Ge=!0,ye.start(x)),!ye.update(x,zt.others)&&Ge&&(Ge=!1,wt=x+h(25,50))}}for(let P of[l.mesh,l.wings])P.userData.soon=!0;let wo=null,Er=null,Yn=!1;function Co(){let P=t.position,q=(!n||Yn)&&!se&&P.x>0&&P.x<42&&P.y<9&&Math.abs(P.z)<21;q&&da(),wo?.update(x,q)}function da(){return Er||=$e(()=>import("./seeds-GWU4HUGW.js"),"the seeds").then(({createSeeds:P,SEEDS:q})=>{let G=ym(361),ie=[];for(let me=0;me<q[r?"light":"full"];me++){let ze=12+17*G(),We=15*G()-8,je=o(ze,We);je>.2&&ie.push(ze,je+.22,We)}return ie.length?(wo=P(ie,{wind:s,all:l.all}),wo.points.visible=!1,e.add(wo.points),wo.points):null}).catch(P=>(console.warn("no seeds fly",P),null))}function pa(P){l.held||(l.clock.value=x%512,ne(P),Q(),l.show())}function xl(P){n||(x+=P),Co(),pa(P),ke(),Ln()}function fs(P,q){P==="seeds"?(Yn=!0,Co()):P==="butterflies"?M(q&&new j(...q)):P==="settle"?v.forEach((G,ie)=>{let me=g.filter(We=>We[3]>1);q&&me.sort((We,je)=>L(We,q)-L(je,q));let ze=me.at((ie*5+3)%11);ze&&(z=!0,G.goal=new j(ze[0],ze[1],ze[2]),G.pos.set(ze[0],ze[1]+.012,ze[2]),G.yaw=ie*2.1,U(G,ze),G.sat=.001,G.stay=1e6,G.pos.y=ze[1])}):P==="dragonflies"?te(q&&new j(...q)):P==="leaf"?re(q&&new j(...q)):P==="flock"?(Qe=Zt=!0,Ln()):P==="gull"&&(Zt=!0,ro(),ye?.visit.now(x))}function us(P){x+=P,Co(),pa(P),ke(),Ln()}return{update:xl,show:fs,step:us,sow:da,setQuiet:de,overPost(P){Ze=P},setKeepOut(P){_=(q,G)=>b(q,G)||P(q,G)},setPerches(P){g=P},insects:l,get t(){return x},parts:{flies:v,darters:J,leaves:fe,flock:zt}}}var bm=`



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
`;function Zs(e,t){let[o,n]=t.transition,r=Math.max(0,Math.min(1,(e-o)/(n-o)));return e*(1-t.reduction*r*r*(3-2*r))}function Dx(e,t,o){let n=o.originalGround,r=Math.max(0,Math.min(n.N-1,(e-n.x0)/n.cw-.5)),s=Math.max(0,Math.min(n.N-1,(t-n.z0)/n.ch-.5)),a=Math.min(n.N-2,Math.floor(r)),i=Math.min(n.N-2,Math.floor(s)),h=r-a,x=s-i,p=n.h[i*n.N+a],c=n.h[i*n.N+a+1],u=n.h[(i+1)*n.N+a],l=n.h[(i+1)*n.N+a+1];return(p+(c-p)*h)*(1-x)+(u+(l-u)*h)*x}function Sm(e,t,o){if(e.userData.terrainProfile===o.version){console.info("terrain: baked profile "+o.version);return}e.updateMatrixWorld(!0);for(let[s,a]of Object.entries(o.offsets)){let i=e.getObjectByName(s);if(!i)throw Error("Missing grounded landmark: "+s);let h=new t.Vector3(0,a,0);if(i.parent){let x=i.parent.matrixWorld.clone().invert();h.applyMatrix3(new t.Matrix3().setFromMatrix4(x))}i.position.add(h)}e.updateMatrixWorld(!0);let n=e.getObjectByName("WEB_island");if(!n)throw Error("Missing island");let r=new t.Vector3;n.traverse(s=>{if(!s.isMesh)return;let a=s.material.name==="WEB_island_mat",i=s.matrixWorld.clone().invert(),h=s.geometry.attributes.position;for(let x=0;x<h.count;x++){if(r.fromBufferAttribute(h,x).applyMatrix4(s.matrixWorld),a)r.y=Zs(r.y,o);else{let p=Dx(r.x,r.z,o);r.y+=Zs(p,o)-p}r.applyMatrix4(i),h.setXYZ(x,r.x,r.y,r.z)}h.needsUpdate=!0,a&&s.geometry.computeVertexNormals(),s.geometry.computeBoundingBox(),s.geometry.computeBoundingSphere()}),e.userData.terrainProfile=o.version}var $l={_broot:0,_bmeta:3,_sroot:6,_smeta:9,_leaf_pivot:12,_leaf_axis:15,_leaf_seed:18},jl=new Map,Kl=(e,t)=>!!(e.attributes[t]||e.userData.treeRows&&t in $l);function _m(e,t){let o=e.attributes[t],n=e.userData.treeRows;if(o)return o;if(!n||!(t in $l))return null;let r=$l[t],{rows:s,ids:a}=n,i=(h,x)=>s[a.getX(h)*20+r+x];return{count:a.count,getX:h=>i(h,0),getY:h=>i(h,1),getZ:h=>i(h,2)}}function Em(e,t,o){if(jl.get(t)?.rows!==o){let r=Math.ceil(o.length/4/1024),s=new Float32Array(1024*r*4);s.set(o);let a=new ko(s,1024,r,tn,hs);a.magFilter=a.minFilter=bo,a.needsUpdate=!0,jl.set(t,{rows:o,uniforms:{uTreeTab:{value:a},uTreeTabW:{value:1024}}})}e.userData.treeTable=t,e.userData.treeRows={rows:o,ids:e.attributes._tree_id}}var Xl=e=>e.userData.treeRows?jl.get(e.userData.treeTable).uniforms:null;var Yl=[0,2,3,0,3,4,0,4,1,0,6,5,0,7,6,0,1,7],Bx=[0,3,4,0,4,1,0,7,6,0,1,7],Hx=[0,3,1,0,1,6],Zl=.72,jo=[Yl,Bx,Hx],pn=Yl.length,Mm=pn/3;function km(e,t){let o=0,n=e.length*Mm;for(;o<n;){let r=o+n>>1;e[r/Mm|0]>t?n=r:o=r+1}return o*3}function zm(e,t,o){let n=e.index.array,r=n.length/pn;if(!r||r>65536||!Number.isInteger(r))return null;let s=new Uint32Array(r),a=new Float32Array(r);for(let v=0;v<r;v++){let S=v*pn,y=n[S];for(let m=1;m<pn;m++)if(n[S+m]!==y+Yl[m])return null;let w=Math.min(4095,Math.max(0,t(y)*4096|0));s[v]=w<<16|v}s.sort();for(let v=0;v<r;v++)a[v]=t(n[(s[v]&65535)*pn]);let i=km(a,o),h=i/pn,x=[],p=0,c=Math.ceil(h*Zl),u=v=>v===2?c:h;jo.forEach((v,S)=>{x.push(p),p+=u(S)*v.length});let l=new n.constructor(p);for(let v=0;v<h;v++){let S=n[(s[v]&65535)*pn];jo.forEach((y,w)=>{if(v<u(w))for(let m=0;m<y.length;m++)l[x[w]+v*y.length+m]=S+y[m]})}return e.setIndex(new e.index.constructor(l,1)),{split:i,seeds:a,at:x,lasts:c}}function Ql(e,{split:t,seeds:o,at:n,lasts:r},s,a,i){let h=km(o,s)/pn,x=i?2:Math.min(2,Math.floor(a)),p=jo[x].length,c=x<2&&h*pn===t?Math.floor(h*(a-x)):0;x===2?e.setDrawRange(n[2],Math.min(h,r)*p):e.setDrawRange(n[x]+c*p,(h-c)*p+(c?Math.min(c,x===1?r:c)*jo[x+1].length:0))}var{sin:sr,cos:Qs,min:ei,max:Vr,abs:t0,hypot:ti,PI:Lm,exp:Nx,log:Uw,floor:Tm,round:ka}=Math,oi=(e,t=0,o=1)=>ei(o,Vr(t,e)),hn=(e,t,o)=>e+(t-e)*o,Jl=1/2048,e0=[[7,9],[6,8],[6,8]],Rm=[.165,.285],Wx=e=>()=>{e=e+1831565813|0;let t=Math.imul(e^e>>>15,1|e);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296},za=(e,t)=>[e[1]*t[2]-e[2]*t[1],e[2]*t[0]-e[0]*t[2],e[0]*t[1]-e[1]*t[0]],La=(e,t)=>e[0]*t[0]+e[1]*t[1]+e[2]*t[2],Gt=e=>{let t=ti(e[0],e[1],e[2])||1;return[e[0]/t,e[1]/t,e[2]/t]};function Am(e,t){let o=new DataView(t).getUint32(0,!0),n=JSON.parse(new TextDecoder().decode(new Uint8Array(t,4,o))),r=new Uint8Array(n.points*8),s=new Uint8Array(n.chains*8);e.decodeVertexBuffer(r,n.points,8,new Uint8Array(t,4+o,n.a)),e.decodeVertexBuffer(s,n.chains,8,new Uint8Array(t,4+o+n.a,n.b));let a=new Int16Array(r.buffer),i=new Uint16Array(s.buffer),h=[],x=0;for(let p=0;p<n.chains;p++){let c=[];for(let u=0;u<i[p*4];u++,x++)c.push([a[x*4]*Jl+rn[0]+1.5,a[x*4+1]*Jl+rn[1]+9,a[x*4+2]*Jl+rn[2],.001*Nx(a[x*4+3]/4096)]);h.push({P:c,row:i[p*4+1],leafy:i[p*4+2]>0,hand:i[p*4+2]-1,lobe:i[p*4+3]})}return{lobes:n.lobes,rows:n.rows,chains:h}}var Ur=Gt([.84,.242,.485]);function Ox(e,t,o,n,r){let s=Wx(n*7919+17),a=e.P,i=a.length,h=a[i-1],x=l=>{let v=ei(l*(i-1),i-1.001),S=Tm(v);return[0,1,2].map(y=>hn(a[S][y],a[S+1][y],v-S))},p=s()<.5?1:-1,c=Gt([(h[0]-t[0])/t[3]**2,(h[1]-t[1])/t[4]**2,(h[2]-t[2])/t[5]**2]),u=hn(.82,1.18,s());for(let l=0;l<3;l++){let v=l>0,S=e0[l][0]+Tm(s()*(e0[l][1]-e0[l][0]+1)),y=v?hn(.16,.44,s())+.3*(l-1):.3,w=x(y),m=v?w:x(.7),g=v?h:x(1),d=Gt([0,1,2].map(A=>(m[A]-o[A])/o[3])),b=Gt([0,1,2].map(A=>d[A]*.7+c[A]*.7)),_=Gt([0,1,2].map(A=>b[A]+Ur[A]*.22+(A===1?.42:0)+(s()-.5)*.5)),E=Gt([0,1,2].map(A=>g[A]-w[A])),k=[0,1,2].map(A=>E[A]*(v?.35:1)+b[A]*.25+(A===1?-.42:0)+(A===0?.16:0)),f=(A=>{let T=La(A,_);return Gt(A.map((W,B)=>W-_[B]*T))})(k),M=za(_,f),L=v?Gt(f.map((A,T)=>A*.55+M[T]*p*(l===1?.85:-.85))):f,R=za(_,L);for(let A=0;A<S;A++){let T=A===S-1,W=A/(S-1),B=T?0:A%2?1:-1,N=v?(W-.5)*2.1:B*hn(1.02,.52,W),F=v?w.map((V,ee)=>V+L[ee]*.035*s()):x(hn(y,1,W)),O=(s()-.5)*.75,I=Qs(N+(s()-.5)*.26),U=sr(N+(s()-.5)*.26),$=Gt([0,1,2].map(V=>L[V]*I+R[V]*U+_[V]*(.04+.1*s())+(V===1?-.16:0))),H=[0,1,2].map(V=>_[V]-R[V]*(B*.12+O)+(s()-.5)*.22),D=La(H,$),C=Gt(H.map((V,ee)=>V-$[ee]*D));r({at:F,axis:$,normal:C,long:hn(Rm[0],Rm[1],s())*u*(T?1.15:1-.16*t0(W-.45)),wide:hn(.28,.37,s()),seed:s(),bend:hn(.15,.6,s()),fold:hn(.06,.26,s()),out:b,mid:m})}}}var Js=Gt([Ur[0],Ur[1]+.75,Ur[2]]),Px=(e,t)=>{let o=9;for(let n of t)o=ei(o,ti((e[0]-n[0])/n[3],(e[1]-n[1])/n[4],(e[2]-n[2])/n[5]));return oi((.9-o)/.34)},Cx=(e,t,o)=>{let n=[(e[0]-t[0])/t[3],(e[1]-t[1])/t[4],(e[2]-t[2])/t[5]],r=o?[0,1,2].map(s=>(e[s]-o[s])/o[3]):[0,0,0];return oi(La(n,Js)*.85+La(r,Js)*.72,-1,1)},o0=Gt([-.7,.7,-.1]),Fx=(e,t)=>oi(La([0,1,2].map(o=>(e[o]-t[o])/t[o+3]),o0),-1,1),Ix=(e,t)=>ka((t*.5+.5)*255)*4+e,vn={along:[0,1,.12,.4,.74,.12,.4,.74,.04,.25,.58,.88,.04,.25,.58,.88],across:[0,0,-.62,-1,-.64,.62,1,.64,-.36,-.9,-.9,-.36,.36,.9,.9,.36]};function qx(e,t){let o=[];for(let n of e)if(n.leafy){let r=o[n.hand]||={s:[0,0,0],n:0,tips:[],lobe:t[n.lobe]},s=n.P.at(-1);for(let a=0;a<3;a++)r.s[a]+=s[a];r.n++,r.tips.push(s)}return o.map(n=>{let r=n.s.map(h=>h/n.n),s=n.lobe,a=Gt([0,1,2].map(h=>(r[h]-s[h])/s[h+3]**2)),i=.3;for(let h of n.tips)i=Vr(i,ti(h[0]-r[0],h[1]-r[1],h[2]-r[2]));return[...r.map((h,x)=>h-a[x]*.22*i-(x===1?.06:0)),i+.06]})}function Gx({chains:e,lobes:t,rows:o},n=1){let r=[],s=qx(e,t);e.forEach((S,y)=>{S.leafy&&Ox(S,t[S.lobe],s[S.hand],y,w=>{w.seed<=n&&r.push({...w,row:S.row,lobe:t[S.lobe],hand:s[S.hand]})})});let a=r.length,i=jo[0],h=vn.along.length,x=new Float32Array(a*h*3),p=new Int8Array(a*h*4),c=new Uint16Array(a*h*2),u=new Uint16Array(a*h),l=new Uint32Array(a*i.length),v=new Float32Array((o.length+a)*20);return o.forEach((S,y)=>v.set(S,y*20)),r.forEach((S,y)=>{let{at:w,axis:m,normal:g,long:d,wide:b,bend:_,fold:E}=S,k=za(m,g),z=o.length+y,f=z*20,M=Px(S.mid,t);v.set(o[S.row],f),v.set(w,f+12),v.set(m,f+15),v[f+18]=S.seed,v[f+19]=Ix(Vr(-1,Cx(S.mid,S.lobe,S.hand)-.95*M),Vr(-1,Fx(S.mid,S.lobe)-.55*M));for(let L=0;L<h;L++){let R=y*h+L,A=vn.along[L],T=vn.across[L],W=_*A,B=Qs(W),N=sr(W),F=d*b*t0(T),O=Math.sign(T);for(let I=0;I<3;I++)x[R*3+I]=w[I]+d*A*(m[I]*B-g[I]*N*.55)+k[I]*O*F*Qs(E)+g[I]*F*sr(E),p[R*4+I]=ka(oi((g[I]*B+m[I]*N)*.94-k[I]*O*sr(E),-1,1)*127);c[R*2]=ka((T*.5+.5)*65535),c[R*2+1]=ka(A*65535),u[R]=z}for(let L=0;L<i.length;L++)l[y*i.length+L]=y*h+i[L]}),{n:a,position:x,normal:p,uv:c,id:u,index:l,table:v}}function Ux({chains:e},t=!1){let o=[],n=[],r=[],s=[],a=[],i=[],h=[],x=[],p=0;for(let c of e){let u=c.P[0][3],l=t?u>.1?9:u>.045?6:u>.016?4:3:u>.1?14:u>.045?9:u>.016?6:3,v=t&&c.leafy?[c.P[0],c.P.at(-1)]:c.P,S=v.length,y=null,w=0;for(let m=0;m<S;m++){let g=v[Vr(0,m-1)],d=v[ei(S-1,m+1)],b=Gt([d[0]-g[0],d[1]-g[1],d[2]-g[2]]);y||(y=t0(b[1])<.9?[0,1,0]:[1,0,0]);let _=Gt(za(b,y)),E=za(_,b);y=E,m&&(w+=ti(v[m][0]-v[m-1][0],v[m][1]-v[m-1][1],v[m][2]-v[m-1][2]));for(let k=0;k<=l;k++){let z=k/l*2*Lm,f=Qs(z),M=sr(z),L=v[m][3]*(u>.045?1+.07*sr(3*z+w*1.7)+.05*sr(5*z-w*2.3):1);for(let R=0;R<3;R++){let A=_[R]*f+E[R]*M;o.push(v[m][R]+A*L),n.push(ka(A*127))}n.push(0),r.push(k/l*2*Lm*Vr(.05,u)*.97,w*.16),s.push(c.row),a.push(v[m][3]),i.push(36+f*u,9.6+w*1.05+c.row*1.3,M*u)}if(m)for(let k=0;k<l;k++){let z=p+(m-1)*(l+1)+k,f=z+l+1,M=[z,z+1,f,f,z+1,f+1];h.push(...M),u>.02&&x.push(...M)}}p+=S*(l+1)}return{position:Float32Array.from(o),normal:Int8Array.from(n),uv:Float32Array.from(r),id:Uint16Array.from(s),girth:Float32Array.from(a),grain:Float32Array.from(i),near:Uint32Array.from(h),far:Uint32Array.from(x)}}function Dm(e,{keep:t,phone:o}){let n=Gx(e,t),r=Ux(e,o),s=new Ve,a=new Ve,i=(h,x,p,c,u=!1)=>h.setAttribute(x,new we(p,c,u));i(s,"position",r.position,3),i(s,"normal",r.normal,4,!0),i(s,"uv",r.uv,2),i(s,"_tree_id",r.id,1),i(s,"_girth",r.girth,1),i(s,"color",Uint8Array.from({length:r.girth.length*4},(h,x)=>x%4===3?255:L1[x%4]*255*T1(r.position[(x>>2)*3+1])),4,!0),i(s,"_grain",r.grain,3),s.setIndex(new we(r.near,1)),i(a,"position",n.position,3),i(a,"normal",n.normal,4,!0),i(a,"uv",n.uv,2,!0),i(a,"_tree_id",n.id,1),a.setIndex(new we(n.index,1));for(let h of[s,a])Em(h,"crown",n.table),h.computeBoundingBox(),h.computeBoundingSphere();return{wood:s,leaf:a,far:new we(r.far,1),box:new et(new j(...rn)).union(s.boundingBox).union(a.boundingBox),leaves:n.n}}var n0=e=>`vec3(${e.map(t=>t.toFixed(4))})`,$r={full:-.015,phone:-.05,view:-.1},Vx=[[.1,10.1,.62],[1.2,9.05,.6],[1.75,10.3,.56],[-.8,9.15,.56],[.85,8,.56]],r0=`float crownPatch(vec3 p){ return clamp(.5+.30*sin(1.15*p.x+.70*p.y+1.3*sin(.80*p.z+.50*p.y))+.30*sin(1.40*p.z-.90*p.y+1.1*sin(.90*p.x+2.)),0.,1.); }
`,Bm=r0+`
float crownTurn=0.; vec2 crownFrom=vec2(.8665,.4992);
float crownUnderSun(vec3 sun,float clump,float sky){
  crownTurn=1.-smoothstep(.20,.90,dot(sun,${n0(Ur)})); crownFrom=normalize(sun.xz+vec2(1e-4,0.)); if(crownTurn<=0.) return clump;
  vec3 key=normalize(sun+vec3(0.,.75,0.)); vec2 by=vec2(dot(key,${n0(Js)}),dot(key,${n0(o0)}));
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
  ${Vx.map(([e,t,o])=>`{ vec2 q=(at-vec2(${e.toFixed(2)},${t.toFixed(2)}))/${o.toFixed(2)}; q=vec2(.82*q.x-.57*q.y,1.5*(.57*q.x+.82*q.y)); best=min(best,dot(q,q)); }`).join(`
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
`,Hm=`
vec3 crownTone(vec3 belly,float lit,float patch_){

  vec3 c=mix(mix(vec3(.0050,.0135,.0095),belly,smoothstep(-.90,-.66,lit)),mix(vec3(.050,.106,.043),vec3(.096,.116,.026),smoothstep(-.24,-.10,lit)),smoothstep(-.38,-.24,lit));
  c=mix(c,vec3(.268,.290,.044),smoothstep(-.02,.12,lit));

  float high=lit+.30*(patch_-.5);
  c=mix(c,vec3(.322,.376,.054),smoothstep(.34,.44,high)); c=mix(c,vec3(.462,.444,.060),smoothstep(.70,.80,high)); c=mix(c,vec3(.575,.540,.110),smoothstep(1.02,1.14,high));
  return c*mix(vec3(1.),mix(vec3(.80,.98,1.10),vec3(1.10,1.,.90),patch_),smoothstep(-.10,.20,lit));
}
`;var jr=[2,0,8,3,2,9,4,3,10,1,4,11,0,5,12,5,6,13,6,7,14,7,1,15],Nm=4.5,Wm=2600,ni=jr.reduce((e,t,o)=>{if(o%3||o>=12)return e;let[n,r,s]=jr.slice(o,o+3),a=i=>((i[n]+i[r])/2/i[s]).toFixed(4);return e.push(`${a(vn.across)},${a(vn.along)}`),e},[]);function $x(e,t,o,n){let r=e.length/3,s=[],a=new Uint32Array(33),i=o,h=x=>{let p=e[x*3]-t.x,c=e[x*3+1]-t.y,u=e[x*3+2]-t.z;return p*p+c*c+u*u};for(let x=0;x<r;x++){let p=Math.sqrt(h(x))/o;p<1&&a[Math.floor(p*32)+1]++}for(let x=1,p=0;x<33;x++){if(p+a[x]>n){i=o*(x-1+(n-p)/a[x])/32;break}p+=a[x]}for(let x=0;x<r&&s.length<n;x++)h(x)<i*i&&s.push(x);return s.reach=i,s}var a0={value:0},Om=`uniform float uLeafRim;
vec3 leafRim(int id,vec3 p,vec3 at,vec3 axis){
  int c=id&15; if(c<8) return p;
  c&=3; vec2 k=c==0?vec2(${ni[0]}):c==1?vec2(${ni[1]}):c==2?vec2(${ni[2]}):vec2(${ni[3]});
  k=mix(k,vec2(1.),1.-smoothstep(.6,1.,distance(at,cameraPosition)/max(uLeafRim,.01)));
  vec3 v=p-at, a=axis*dot(v,axis); return at+a*k.y+(v-a)*k.x;
}
`;function Pm(e,t=a0){let o=e.geometry,n=vn.along.length,{rows:r,ids:s}=o.userData.treeRows,a=s.count/n,i=new Float32Array(a*3);for(let v=0;v<a;v++){let S=s.getX(v*n)*20+12;for(let y=0;y<3;y++)i[v*3+y]=r[S+y]}let h=new Ve,x=new we(new Uint32Array(Wm*jr.length),1);Object.assign(h.attributes,o.attributes),h.userData={...o.userData,dynamic:!0},h.setIndex(x),h.boundingSphere=o.boundingSphere,h.boundingBox=o.boundingBox,h.setDrawRange(0,0);let p=new Re(h,e.material),c=new j,u=new j(1e6,0,0);p.name="leaf rims",p.visible=!1,p.castShadow=!1,p.receiveShadow=e.receiveShadow,p.renderOrder=e.renderOrder,e.add(p);let l=0;return{mesh:p,update(v){if(e.worldToLocal(c.copy(v.position)),c.distanceTo(h.boundingSphere.center)>h.boundingSphere.radius+Nm){p.visible=!1,u.x=1e6,t.value=0;return}let S=u.x===1e6;if(c.distanceToSquared(u)<.04){t.value+=(l-t.value)*(l<t.value?1:.1);return}u.copy(c);let y=$x(i,c,Nm,Wm),w=x.array,m=0;for(let g of y)for(let d of jr)w[m++]=g*n+d;l=y.reach-.2,t.value=S?l:Math.min(l,t.value+.1*Math.max(0,l-t.value)),h.setDrawRange(0,m),p.visible=m>0,x.clearUpdateRanges(),x.addUpdateRange(0,m),x.needsUpdate=!0}}}var Ta=e=>{let t=String(+e.toFixed(4));return t.includes(".")?t:t+"."},Ra={from:.1,leaves:.78,light:.7,first:.18};var Zw=[[-.37,.78,.5],[-1.12,.98,.48],[-.72,.78,.44]].map(([e,t,o])=>[Math.cos(t)*Math.cos(e),Math.sin(t),Math.cos(t)*Math.sin(e),o]),Cm=`float inUnder(){ float hem=8.1-cameraPosition.y; return smoothstep(.10,.21,hem/length(vec3(cameraPosition.x-30.2,hem,cameraPosition.z+3.))); }
`,Fm=Cm+`
float leafUnder(vec3 at){
  float steep=smoothstep(${Ta(Ra.from)},${Ta(Ra.leaves)},normalize(at-cameraPosition).y)*inUnder();
  return 1.-.24*steep*(1.-smoothstep(7.5,8.9,at.y));
}
`,Im=`float crownThrough(float thin,float shell,float clump,float sky,float stroke,float r2){ return clamp(.50*thin+.34*shell+.26*clump+.14*sky+.80*(stroke-.5)+.07*(r2-.5)-.02,0.,1.); }
`,qm=Cm+`
vec3 crownUnder(vec3 col,float value,float up,float through_,float r1,float r2){
  float in_=inUnder(), steep=smoothstep(${Ta(Ra.from)},${Ta(Ra.light)},up)*in_;
  vec3 lit=mix(vec3(.0085,.0260,.0165),mix(vec3(.040,.104,.040),vec3(.092,.126,.022),smoothstep(.36,.42,through_)),smoothstep(.22,.30,through_)); lit=mix(lit,vec3(.262,.318,.046),smoothstep(.46,.60,through_))*(.90+.20*r1);
  col=mix(col,max(col,lit),mix(${Ta(Ra.first)}*in_,1.,steep)*(1.-smoothstep(.30,.70,value)));
  return mix(col,vec3(.285,.360,.052)*(.86+.28*r2),.88*steep*smoothstep(.42,.80,value));
}
`;var Kr={shade:[30,84,74],middle:[92,160,66],lit:[208,214,84],much:[.6,.55],lift:.14},s0=e=>{let t=e.map(n=>((n/255+.055)/1.055)**2.4),o=.2126*t[0]+.7152*t[1]+.0722*t[2];return`vec3(${t.map(n=>(n/o).toFixed(4))})`},Gm=`varying vec4 vLeafShade, vLeafThrough, vLeafOwn, vLeafLie;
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
`,i0="near=1.-smoothstep(14.,56.,away)",Kx=e=>typeof e=="number"?e.toFixed(3):e,l0=(e,t)=>`{
  vec3 at=_leaf_pivot, turned=inverseTransformDirection(normalize(transformedNormal),viewMatrix);
  vec3 sunDir=normalize(mix(vec3(.840,.242,.485),uOilSun,uOilLive)), key=normalize(sunDir+vec3(0.,.6,0.)), way=normalize(at-cameraPosition);
  float seed=_leaf_seed, r1=fract(seed*13.37), r2=fract(seed*47.11+.31), away=distance(at,cameraPosition), ${i0}, against=smoothstep(.30,.88,dot(way,sunDir));

  float both=treeRow(4).w, step_=floor((both+2.)*.25), clump=both-4.*step_, sky=step_/127.5-1.;
  clump=crownUnderSun(sunDir,clump,sky);

  float side=dot(normalize(at-vec3(uTreeC.x,uTreeBase+.72*uTreeH,uTreeC.y)),normalize(sunDir+vec3(0.,.8,0.)));
  float shell=1.,fine=0.,back=0.,skin=0.,skyFace=smoothstep(-.57,.63,turned.y); vec4 paint=textureLod(uGardenBrush,vec2(at.x+.48*at.z,at.y-.31*at.z)*.24,1.);
  if(near>0.||against>0.) shell=pow(canopyTransmission(at,sunDir),.7);
  if(near>0.) {
    float facing=clamp(dot(turned,key)*.5+.5,0.,1.);
    fine=near*(.40*(facing-.5)+.24*(shell-.5)+.12*(skyFace-.5)+.10*(paint.r-.5)+.07*(r1-.5)+.13*smoothstep(.20,.62,way.y)+(${Kx(e)})+(.26*near*near-.10)*crownTurn);
    back=near*smoothstep(.02,.50,dot(turned,way)); skin=canopySkin(at)*skyFace*skyFace*(.3+1.4*r1);
  }
  vLeafShade=vec4(crownBelly(at,side,clump,sky,r2),crownLit(at,side,clump,r2,fine));
  float thin=way.y>-.2||against>0.?crownThin(at,way):0.;
  vLeafThrough=vec4(near>0.&&way.y>-.2?min(crownThrough(thin,shell,clump,sky,paint.r,r2),1.-.58*crownHold(at)):0.,way.y,clamp(smoothstep(-.10,1.02,thin)+.42*(paint.r-.5)+.30*(r2-.5)+.36*clump,0.,1.),against);
  vLeafOwn=vec4(uv.x*2.-1.,uv.y,.5+seed+2.*crownFound(at,r1)+4.*floor(crownPatch(at)*15.99),treeGust(at,0.));
  vLeafLie=vec4(back,near,skin,1.);
${t?`  if(away<80.) vLeafLie.w=pointShadeFast(vShCoord.xyz/vShCoord.w);      // (past it the painting has it)
`:""}}
`,Xx=e=>`{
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

  if(uLeafDay>0.) { float l=dot(col,vec3(.2126,.7152,.0722)); vec3 film=mix(mix(${s0(Kr.shade)},${s0(Kr.middle)},smoothstep(.055,.13,l)),${s0(Kr.lit)},smoothstep(.16,.30,l)); col=mix(col,l*film,uLeafDay*mix(${Kr.much[0].toFixed(2)},${Kr.much[1].toFixed(2)},smoothstep(.07,.20,l)))*(1.+${Kr.lift.toFixed(2)}*uLeafDay*smoothstep(.10,.28,l)); }
  outgoingLight=col;
}
`;function Um(e,{volume:t,sun:o,live:n,points:r,read:s,asked:a}){Object.assign(e.uniforms,{uLeafRim:a0,uLeafDusk:Lt,uLeafGold:_s,uLeafDay:Ss,uOilSun:o,uOilLive:n,uCanopyC:t.centers,uCanopyR:t.radii,uCanopyRight:t.right,uCanopyDepth:t.depth}),e.vertexShader=(r?`#define SHADE_AT_POINTS
`:"")+`uniform vec3 uOilSun; uniform float uOilLive; uniform sampler2D uGardenBrush;
`+Gm+jx+Bm+Fm+Im+Om+(r?a:"")+e.vertexShader.replace("1.06 * uLeafScale *",()=>"1.06 * uLeafScale * leafUnder(_leaf_pivot) *").replace("(wpos-_leaf_pivot)",()=>"(leafRim(gl_VertexID,wpos,_leaf_pivot,_leaf_axis)-_leaf_pivot)").replace("#include <project_vertex>",()=>l0(r?$r.phone:$r.full,r)+`
#include <project_vertex>`),e.fragmentShader=(r?"":`#define LEAF_NEAR
`)+`uniform float uLeafDusk, uLeafGold, uLeafDay;
`+(r?"":s)+Gm+Hm+qm+e.fragmentShader.replace("#include <opaque_fragment>",()=>Xx(r)+`
#include <opaque_fragment>`)}var Ut=512,Yx={oak:{ground:"92,79,70",tones:["52,42,36","72,60,52","92,79,70","116,101,89","134,117,103","106,95,92","120,95,72"],knots:[[104,98,15],[432,268,12],[72,384,10]],cracks:[[330,44,300],[390,118,190],[250,168,250],[110,282,240],[330,414,260]]},timber:{ground:"165,140,101",tones:["138,117,83","153,130,93","165,140,101","173,147,107","157,136,99","180,153,112","146,127,92"],knots:[],cracks:[],worn:46,bare:["212,168,121","198,156,112","224,184,138","118,96,68"]}},Zx=[[150,150,330,7,15,.3],[560,90,250,2,4.5,.42],[1700,40,170,.6,1.5,.55]],Vm=e=>e-Ut*Math.round(e/Ut);function Qx(e,t){let{ground:o,tones:n,knots:r,cracks:s,worn:a=0,bare:i}=Yx[t],h=756,x=()=>(h=Math.imul(h,1664525)+1013904223>>>0)/4294967296,p=(l,v)=>l+(v-l)*x(),c=(l,v)=>{let S=v;for(let[y,w,m]of r){let g=Vm(l-y)/(m*3.4),d=Vm(v-w);S+=Math.sign(d||1)*m*1.05*Math.exp(-g*g)*Math.exp(-Math.abs(d)/(m*1.7))}return S},u=(l,v,S)=>{for(let y of[-Ut,0,Ut])for(let w of[-Ut,0,Ut])if(!(l.every(([m,g])=>m+y<-20||g+w<-20)||l.every(([m])=>m+y>Ut+20)||l.every(([,m])=>m+w>Ut+20))){e.beginPath(),l.forEach(([m,g],d)=>e.lineTo(m+y,g+w-v(d)/2));for(let m=l.length-1;m>=0;m--)e.lineTo(l[m][0]+y,l[m][1]+w+v(m)/2*S);e.fill()}};e.fillStyle=`rgb(${o})`,e.fillRect(0,0,Ut,Ut);for(let[l,v,S,y,w,m]of Zx)for(let g=0;g<l;g++){let d=x()*Ut,b=x()*Ut,_=p(v,S),E=p(y,w),k=(x()-.5)*5,z=9;e.fillStyle=`rgba(${n[Math.floor(x()*n.length)]},${(m*p(.55,1)).toFixed(2)})`,u(Array.from({length:z+1},(f,M)=>{let L=d+(M/z-.5)*_;return[L,c(L,b+k*(M/z-.5))]}),f=>E*Math.sin(Math.PI*(.06+.88*f/z))**.6,1)}for(let l=0;l<a;l++){let v=x()*Ut,S=x()*Ut,y=p(40,120),w=p(3,14);for(let m=0;m<26;m++){let g=x()+x()-1,d=x()+x()-1,b=p(10,62)*(1-.5*Math.abs(d)),_=p(.5,1.7),E=v+g*y,k=S+d*w;e.fillStyle=`rgba(${i[Math.floor(x()*i.length)]},${p(.35,.8).toFixed(2)})`,u(Array.from({length:6},(z,f)=>[E+(f/5-.5)*b,k+(x()-.5)*.7]),z=>_*Math.sin(Math.PI*(.08+.84*z/5)),1)}}for(let[l,v,S]of r)for(let y=5;y>0;y--)e.fillStyle=y>1?"rgba(52,41,35,.26)":"rgba(38,30,26,.6)",e.beginPath(),e.ellipse(l+y*.4,v,S*y*.22,S*y*.135,.06,0,7),e.fill();e.fillStyle="rgba(34,27,24,.86)";for(let[l,v,S]of s){let y=0,w=26,m=Array.from({length:w+1},(d,b)=>{let _=l+(b/w-.5)*S;return x()<.34&&(y+=(x()-.5)*3.4),[_,c(_,v+y+(b/w-.5)*9)]}),g=m.map((d,b)=>Math.max(.35,Math.sin(Math.PI*b/w)*p(.8,2.5)));u(m,d=>g[d],1)}}var c0={};function $m(e){if(c0[e])return c0[e];let t=document.createElement("canvas");t.width=t.height=Ut,Qx(t.getContext("2d"),e);let o=c0[e]=new Tf(t);return o.name="painted "+e,o.wrapS=o.wrapT=uf,o.colorSpace=So,o}var Be={keep:.8,least:.4,own:1.14,near:17,far:26,middle:[30.5,9.6,-3],round:[8,13],deep:[4.2,2.2],grown:.08,edge:[.03,.2],clear:[.07,.19]},Jx=[...jo[0],...jr],e3=[0,9,13,9,14,13,9,10,14,10,15,14,10,11,15,11,1,15],t3=[Jx,e3,jo[1],jo[2]],Aa=12,eo=256,_t=e=>{let t=String(e);return t.includes(".")?t:t+"."},f0=e=>{let t=e>>2,o=t%(eo/2)*2+(e&1);return(Math.floor(t/(eo/2))*2+(e>>1&1))*eo+o},o3=`ivec2(((i>>2)%${eo/2})*2+(i&1),((i>>2)/${eo/2})*2+((i>>1)&1))`,Da=(e,t,o)=>{let n=Math.min(Math.max((o-e)/(t-e),0),1);return n*n*(3-2*n)},n3=`uniform vec3 uLeafView;
float leafSize(vec3 at,float seed,vec3 eye){
  float share=mix(uLeafView.x,${_t(Be.least)},smoothstep(uLeafView.y,uLeafView.z,distance(at,eye))), more=(share-${_t(Be.least)})/${_t(+(Be.keep-Be.least).toFixed(3))};
  return mix(uLeafScale,${_t(Be.own)},more)*(seed<${_t(Be.least)}?1.:clamp((share-seed)/${_t(Be.grown)},0.,1.));
}
`;function r3(e){let t=Math.max(e-4.6,1.5)+Be.deep[0];return{near:Be.keep+(Be.least-Be.keep)*Da(Be.near,Be.far,e),from:t,to:t+Be.deep[1]}}var a3=(e,t)=>e.replace(/^[ \t]*#include <(?!common>)[^>]*>/gm,"").replace("#include <common>",()=>Sf.common).replace(/\b(attribute|varying) /g,"")+n3+`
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
${l0(t,!0).replace(/^\{/,"").replace(/\}\s*$/,"")}
  A=vec4(vec3(m[1][2]-m[2][1],m[2][0]-m[0][2],m[0][1]-m[1][0])/(4.*w),w)*sqrt(size); B=vec4(now-pivot,vLeafLie.w); C=vLeafShade;
  D=vec4(vLeafThrough.x,mod(vLeafOwn.z,4.)>2.?-1.-vLeafThrough.z:vLeafThrough.z,vLeafLie.x,floor(clamp(vLeafOwn.w,0.,1.)*63.)+min(vLeafLie.z*.5,.98));
}
`,s3=`#include <common>
#include <fog_pars_vertex>
attribute float _tree_id; varying vec4 vLeafShade, vLeafThrough, vLeafOwn, vLeafLie;
uniform highp sampler2D uLeafRest, uLeafSeat, uLeafA, uLeafB, uLeafC, uLeafD; uniform float uLeafFirst, uOilLive; uniform vec3 uOilSun;
${r0}void main(){
  int i=int(_tree_id-uLeafFirst+.5); ivec2 c=${o3}; vec4 seat=texelFetch(uLeafSeat,c,0), a=texelFetch(uLeafA,c,0), b=texelFetch(uLeafB,c,0), d=texelFetch(uLeafD,c,0);
  vec3 v=position-seat.xyz, to=seat.xyz-cameraPosition; float away=length(to), ${i0}, found=step(d.y,-.5); to/=away;
  vec3 transformed=seat.xyz+b.xyz+v*(a.w*a.w-dot(a.xyz,a.xyz))+2.*(a.xyz*dot(a.xyz,v)+a.w*cross(a.xyz,v));
  vLeafShade=texelFetch(uLeafC,c,0); vLeafThrough=vec4(d.x,to.y,found>.5?-1.-d.y:d.y,smoothstep(.30,.88,dot(to,normalize(mix(vec3(.840,.242,.485),uOilSun,uOilLive)))));
  vLeafOwn=vec4(uv.x*2.-1.,uv.y,.5+seat.w+2.*found+4.*floor(crownPatch(seat.xyz)*15.99),floor(d.w)/63.); vLeafLie=vec4(d.z,near,2.*fract(d.w),b.w);
  vec4 mvPosition=modelViewMatrix*vec4(transformed,1.); gl_Position=projectionMatrix*mvPosition;
  #include <fog_vertex>
}
`,jm=(e,t,o)=>{let n=new ko(e,t,o,tn,hs);return n.magFilter=n.minFilter=bo,n.needsUpdate=!0,n},u0=new WeakMap;function m0(e){if(u0.has(e))return u0.get(e);let t=i3(e.getContext());return u0.set(e,t),t}function i3(e){if(!(e.getExtension("EXT_color_buffer_float")||e.getExtension("EXT_color_buffer_half_float"))||e.getParameter(e.MAX_DRAW_BUFFERS)<4)return!1;let t=e.getParameter(e.FRAMEBUFFER_BINDING),o=e.getParameter(e.TEXTURE_BINDING_2D),n=e.createFramebuffer(),r=[];e.bindFramebuffer(e.FRAMEBUFFER,n);for(let a=0;a<4;a++){let i=e.createTexture();r.push(i),e.bindTexture(e.TEXTURE_2D,i),e.texStorage2D(e.TEXTURE_2D,1,e.RGBA16F,4,4),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+a,e.TEXTURE_2D,i,0)}let s=e.checkFramebufferStatus(e.FRAMEBUFFER)===e.FRAMEBUFFER_COMPLETE;e.bindFramebuffer(e.FRAMEBUFFER,t),e.bindTexture(e.TEXTURE_2D,o),e.deleteFramebuffer(n);for(let a of r)e.deleteTexture(a);return s}function Km(e){let t=vn.along.length,o=e.geometry,{rows:n,ids:r}=o.userData.treeRows,s=r.count/t,a=r.getX(0),i=2*Math.ceil(s/(2*eo)),h=new Float32Array(s*4),x=new Float32Array(eo*i*4),p=new Float32Array(eo*i*4),c=Math.ceil(s/Aa),u=new Float32Array(c*4),l=o.attributes.normal;for(let V=0;V<s;V++){let ee=(a+V)*20+12,ae=Math.hypot(l.getX(V*t),l.getY(V*t),l.getZ(V*t))||1,X=[n[ee],n[ee+1],n[ee+2],n[ee+6]];h.set(X,V*4),x.set(X,f0(V)*4),p.set([l.getX(V*t)/ae,l.getY(V*t)/ae,l.getZ(V*t)/ae,0],f0(V)*4)}for(let V=0;V<c;V++){let ee=V*Aa,ae=Math.min(s,ee+Aa),X=[0,0,0],ne=0;for(let J=ee;J<ae;J++)for(let oe=0;oe<3;oe++)X[oe]+=h[J*4+oe]/(ae-ee);for(let J=ee;J<ae;J++)ne=Math.max(ne,Math.hypot(h[J*4]-X[0],h[J*4+1]-X[1],h[J*4+2]-X[2]));u.set([...X,ne+.45],V*4)}let v=new Uint8Array(eo*i).fill(255),S=new ko(v,eo,i,df,Go);S.needsUpdate=!0;let y=new Ve,w=new we(new Uint32Array(s*30),1);for(let V of["position","uv","_tree_id"])y.setAttribute(V,o.attributes[V]);y.setIndex(w),y.userData.dynamic=!0,y.boundingSphere=o.boundingSphere,y.boundingBox=o.boundingBox,y.setDrawRange(0,0);let m=new on(eo,i,{count:4,type:Uo,format:tn,minFilter:bo,magFilter:bo,depthBuffer:!1}),[g,d,b,_]=m.textures,E={uLeafRest:{value:jm(p,eo,i)},uLeafSeat:{value:jm(x,eo,i)},uLeafWanted:{value:S},uLeafFirst:{value:a},uLeafA:{value:g},uLeafB:{value:d},uLeafC:{value:b},uLeafD:{value:_},uLeafEye:{value:new j},uLeafView:{value:new j}},k=e.material.clone(),z=new Mo,f=new wf,M=new Re(new Eo(2,2));M.frustumCulled=!1,z.add(M);let L=null,R=!1;k.name="crown view",k.customProgramCacheKey=()=>"crown-view",k.onBeforeCompile=(V,ee)=>{e.material.onBeforeCompile(V,ee);let ae=V.vertexShader.slice(0,V.vertexShader.indexOf("void main() {"));Object.assign(V.uniforms,E),L||=new St({glslVersion:va,uniforms:V.uniforms,vertexShader:"void main(){ gl_Position=vec4(position.xy,0.,1.); }",fragmentShader:a3(ae,`mix(${_t($r.phone)},${_t($r.view)},(uLeafView.x-${_t(Be.least)})/${_t(+(Be.keep-Be.least).toFixed(3))})`),depthTest:!1,depthWrite:!1,blending:rf}),M.material=L,V.vertexShader=s3,V.fragmentShader=`#define LEAF_NEAR
`+V.fragmentShader};let A=new Re(y,k);A.name="crown view",A.visible=!1,A.castShadow=!1,A.renderOrder=e.renderOrder,e.add(A);let T=new j,W=new j(1e6,0,0),B=new j,N=new j,F=new Float32Array(c),O=new Uint32Array(c),I=new Uint32Array(66),U=new ot,$=new Me,H={mesh:A,paper:m,uniforms:E,on:!1,leaves:0,built:0,update:C};function D(V){if(!L)return;let ee=V.getRenderTarget(),ae=V.autoClear;V.getViewport(U),V.getSize($),V.autoClear=!1;try{V.setRenderTarget(m),V.render(z,f),R=!0}finally{V.setRenderTarget(ee),V.autoClear=ae}}function C(V,ee){e.worldToLocal(T.copy(V.position));let[ae,X,ne]=Be.middle,J=Math.hypot(T.x-ae,T.y-X,T.z-ne),oe=r3(J);if(H.on=!!L&&J<Be.far,E.uLeafEye.value.copy(T),E.uLeafView.value.set(oe.near,oe.from,oe.to),R||D(ee),!H.on)return W.x=1e6,!1;V.getWorldDirection(B);let he=V.projectionMatrix.elements,Z=he[5]+7*he[0];if(T.distanceToSquared(W)<.06&&B.dot(N)>.9962&&Z===H.lens)return H.leaves&&D(ee),!0;W.copy(T),N.copy(B),H.lens=Z,H.built++,V.updateMatrixWorld();let te=V.matrixWorldInverse.elements,Y=[he[0],he[5]].map(re=>{let ce=Math.min(Math.atan(1/re)+.157,1.5);return[Math.cos(ce),Math.sin(ce)]}),Q=Math.max(J-6.5,0),se=64/13,de=0;I.fill(0);for(let re=0;re<c;re++){let ce=u[re*4],be=u[re*4+1],Se=u[re*4+2],Ne=u[re*4+3],Te=Math.hypot(ce-T.x,be-T.y,Se-T.z);if(F[re]=-1,Te>Ne+1.2){let ye=Math.abs(te[0]*ce+te[4]*be+te[8]*Se+te[12]),Ae=Math.abs(te[1]*ce+te[5]*be+te[9]*Se+te[13]),Ze=-(te[2]*ce+te[6]*be+te[10]*Se+te[14]);if(ye*Y[0][0]-Ze*Y[0][1]>Ne||Ae*Y[1][0]-Ze*Y[1][1]>Ne)continue}let ke=Math.min(63,Math.max(0,(Te-Q)*se|0));F[re]=ke,I[ke+1]++}for(let re=0;re<64;re++)I[re+1]+=I[re];let ve=I[64];for(let re=0;re<c;re++)F[re]>=0&&(O[I[F[re]]++]=re);let fe=w.array,K=Da(20,Be.far-.5,J);H.leaves=0,v.fill(0),S.needsUpdate=!0;for(let re=0;re<ve;re++)for(let ce=O[re]*Aa,be=Math.min(s,ce+Aa);ce<be;ce++){let Se=h[ce*4+3];if(Se>oe.near+.03)continue;let Ne=h[ce*4]-T.x,Te=h[ce*4+1]-T.y,ke=h[ce*4+2]-T.z,ye=Math.sqrt(Ne*Ne+Te*Te+ke*ke),Ae=oe.near+(Be.least-oe.near)*Da(oe.from,oe.to,ye-.3);if(Se>Ae+.012)continue;let Ze=ye+(J-ye)*K,Ge=Se/Ae,Qe=Da(14,21,Ze)+Da(18,30,Ze),Zt=Qe>Ge?Qe-1>Ge?3:2:ye<Be.round[0]+(Be.round[1]-Be.round[0])*Ge?0:1;if(Zt===3&&Ge>Zl&&K>.5)continue;let wt=t3[Zt],zt=ce*t;for(let ro=0;ro<wt.length;ro++)fe[de++]=zt+wt[ro];v[f0(ce)]=255,H.leaves++}return y.setDrawRange(0,de),w.clearUpdateRanges(),w.addUpdateRange(0,de),w.needsUpdate=!0,H.leaves&&D(ee),!0}return H}var Xm=`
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
`;var{sin:Ym,cos:d0,tan:p0,abs:h0,min:Ba,max:Zm}=Math,Oe=(e,t,o)=>new j(e,t,o),Pn=.3176,Ha=[[.0149,.0735],[.1634,.0662],[.3711,.1197]].map(([e,t])=>({y:-.1575,z:e,w:t,t:.0605,l:1.0776})),Qm=[{y:.673,z:-.39,w:.1425,t:.04},{y:.362,z:-.289,w:.1375,t:.039},{y:.106,z:-.208,w:.098,t:.0375}].map((e,t)=>({...e,l:1.063-.004*t})),Bt={x:.8797,w:.065,t:.0665,z0:-.237,y:[-.296,.8125]},Vt={x:.858,w:.051,y:-.2602,t:.0423,z:[-.15,.47]},st={x:.8925,w:.057,t:.0605,top:-.226,foot:-.839,z:[[-.0075,-.373],[.313,.373]],from:-.3},$t={x:.8945,w:.0355,y:-.6145,t:.0585,z:[-.135,.44]},l3=90,c3=An;function Jm(e=Oe(1,1,1),t=!1,o=()=>st.foot,n=null){let{piece:r,laid:s,iron:a,bolt:i,mesh:h}=Dr(e,t,l3),x=["","seat0","seat1","seat2","slat0","slat1","slat2","upright0","upright1","rail0","rail1","leg0","leg1","leg2","leg3","stretcher0","stretcher1"],p=(w,m,g,d,b,_,E)=>n?.[x[w]]?s(w,m,g,d,n[x[w]],b,_,E):r(w,m,g,d,b,_,E),c=Oe(1,0,0),u=Oe(0,d0(Pn),-Ym(Pn));Ha.forEach((w,m)=>p(1+m,Oe(-w.l+.004*m,w.y,w.z),Oe(w.l-.003*m,w.y,w.z),Oe(0,0,1),w.w,w.t,{r:.014,rows:26,dark:(g,d,b,_)=>{let E=_>.3?m<2:_<-.3?m>0:!1,k=(d+w.t)/(2*w.t);return(E?1-.72*Ba(1,k*1.8):1)*(d>0?.72:1)}})),Qm.forEach((w,m)=>p(4+m,Oe(-w.l,w.y,w.z),Oe(w.l,w.y,w.z),u,w.w,w.t,{r:.014,rows:m?26:46,dark:(g,d,b,_)=>_<-.3&&m<2?.62:_>.3&&m>0?.8:1}));for(let w of[-1,1]){let m=p0(Pn),g=d=>Oe(w*Bt.x,d,Bt.z0-m*1.013*d);p(w>0?7:8,g(Bt.y[0]),g(Bt.y[1]),c,Bt.w,Bt.t,{rows:14,r:.013,dark:(d,b,_,E,k)=>((Bt.y[0]+Bt.y[1])/2+_*d0(Pn)<-.1?.72:1)*(k<-.3||k>.3?1:.94)}),p(w>0?9:10,Oe(w*Vt.x,Vt.y,Vt.z[0]),Oe(w*Vt.x,Vt.y,Vt.z[1]),c,Vt.w,Vt.t,{rows:8,dark:()=>.62}),st.z.forEach(([d,b],_)=>{let E=M=>Oe(w*st.x,M,d+b*(st.from-M)),k=()=>{let M=st.foot;for(let L=0;L<4;L++)M=Zm(st.foot-.6,Ba(st.foot,o(w*st.x,d+b*(st.from-M))-.05));return M},z=k(),f=E(st.top).distanceTo(E(z))/2;p(11+_*2+(w>0?0:1),E(st.top),E(z),c,st.w,st.t,{rows:8,r:.013,dark:(M,L,R)=>.66+.34*Ba(1,(R+f)/.1)})}),p(w>0?15:16,Oe(w*$t.x,$t.y,$t.z[0]),Oe(w*$t.x,$t.y,$t.z[1]),c,$t.w,$t.t,{rows:7,r:.01,caps:[0,0],dark:(d,b,_)=>h0(_)>.3?.6+.34*Ba(1,Zm(0,(h0(_)-.342+.373*b)/.01)):.7+.3*Ba(1,(.2875-h0(_)-.055)/.05)})}let l=(w,m,g,d=0)=>{if(!n?.bolt)return i(w,m,g);a(w,m,g,n.bolt),d&&a(w.clone().addScaledVector(m,-d),m.clone().negate(),g+40,n.nut)},v=0,S=Oe(0,Ym(Pn),d0(Pn));for(let w of[-1,1]){for(let[m,g]of[[0,[0]],[1,[0]],[2,[-.048,.046]]])for(let d of g)l(Oe(w*(.872+.006*c3(v)),Ha[m].y+Ha[m].t-4e-4,Ha[m].z+d),Oe(0,1,0),v++,2*Ha[m].t+2*Vt.t-8e-4);Qm.forEach((m,g)=>{for(let d of g<2?[-.055,.055]:[0]){let b=Oe(w*Bt.x,m.y,m.z).addScaledVector(u,d).addScaledVector(S,m.t-4e-4),_=Oe(w*Bt.x,b.y,Bt.z0-p0(Pn)*1.013*b.y);l(b,S,v++,Bt.t-_.sub(b).dot(S))}});for(let m of[-.288])for(let[g,d]of st.z)l(Oe(w*(st.x+st.w-4e-4),m,g+d*(st.from-m)),Oe(w,0,0),v++,st.x+st.w-Vt.x+Vt.w-8e-4);if(n)l(Oe(w*(Bt.x+Bt.w-4e-4),Vt.y,Bt.z0-p0(Pn)*1.013*Vt.y),Oe(w,0,0),v++,Bt.x+Bt.w-Vt.x+Vt.w-8e-4);else for(let m of[-.119,.426])l(Oe(w*(st.x+st.w-4e-4),$t.y,m),Oe(w,0,0),v++)}n?.peg&&m3(n,s);let y=h();return y.computeBoundingSphere(),y.boundingBox=new et(Oe(-1.081,-.841,-.567),Oe(1.08,.839,.564)).applyMatrix4(new Le().makeScale(1/e.x,1/e.y,1/e.z)),y}var f3=17,u3=21;function m3(e,t){let o=0,n=($t.z[0]+$t.z[1])/2,r=e.stretcher0.marks.tenon;for(let s of[-1,1])st.z.forEach(([a,i],h)=>{let x=Oe(s*st.x,$t.y,a+i*(st.from-$t.y)),p=Oe(0,-1,i).normalize(),c=Oe(0,0,h?1:-1),u=e.peg.hl;t(f3+o,x.clone().add(Oe(-u,0,0)),x.clone().add(Oe(u,0,0)),Oe(0,1,0),e.peg,.0112,.0112,{dark:(w,m)=>Math.hypot(w,m)>.0088?.55:.94});let l=Oe(s*$t.x,$t.y,n+r[h]),v=e.wedge.hl,S=Oe(1,0,0).cross(p).normalize(),y=l.clone().addScaledVector(S.dot(c)>0?S:S.negate(),.0015-.0075);t(u3+o,y.clone().addScaledVector(p,-v),y.clone().addScaledVector(p,v),Oe(1,0,0),e.wedge,.0021,.0075,{dark:()=>.8}),o++})}var ed=Br+`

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
`;function td(e,t,o,n,r){e.onBeforeCompile=s=>{Object.assign(s.uniforms,{uBenchSun:t,uBenchLive:r,uShMatrix:o.matrix,uShMap:o.map,uShNear:o.near,uShSize:o.size,uShOn:o.on,uShLite:o.lite}),s.vertexShader=`uniform mat4 uShMatrix; uniform vec3 uBenchSun; uniform float uBenchLive; attribute vec4 oak, oakHalf; varying vec3 vBenchNormal; varying vec4 vShCoord, vOak, vOakHalf;
`+s.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
      vBenchNormal=inverseTransformDirection(normalize(normalMatrix*normal),viewMatrix);
      vOak=oak; vOakHalf=oakHalf;
      vec3 benchWorld=(modelMatrix*vec4(position,1.)).xyz;

      float skim=1.-clamp(dot(vBenchNormal,normalize(mix(vec3(.840,.242,.485),uBenchSun,uBenchLive))),0.,1.);
      vShCoord=uShMatrix*vec4(benchWorld+vBenchNormal*mix(.015,.055,skim),1.);`),s.fragmentShader=`uniform vec3 uBenchSun; uniform float uBenchLive; varying vec3 vBenchNormal; varying vec4 vOak, vOakHalf;
`+ed+n+s.fragmentShader.replace("#include <opaque_fragment>",`
      vec3 key=normalize(mix(vec3(.840,.242,.485),uBenchSun,uBenchLive));
      float facing=sceneFacing(vBenchNormal,key);
      shFaces=facing; float visibility=mix(1.,meadowShadow(),uBenchLive);
      float sunlight=facing*visibility;
      vec3 wood=benchOak(vOak,vOakHalf,vBenchNormal,smoothstep(.08,.78,sunlight));

      vec3 around=mix(vec3(.88,.96,.70),vec3(1.38,1.56,1.80),smoothstep(-.6,1.,vBenchNormal.y));
      outgoingLight=wood*mix(.60*around,vec3(1.48),pow(sunlight,1.12))*sceneShadowContrast(sunlight);
      outgoingLight=mix(outgoingLight,vec3(.46,.315,.175)*mix(.50,1.12,max(sunlight,.55*visibility)),.72*benchEdge(vOak,vOakHalf));
      #include <opaque_fragment>`)},e.customProgramCacheKey=()=>"bench-oak-laid"}var d3={desk:"8d1b91e0",light:"3a88e2ae"};function p3(e,t){let o=new DataView(t).getUint32(0,!0),n=JSON.parse(new TextDecoder().decode(new Uint8Array(t,4,o))),r=([a,i])=>new Uint8Array(t,4+o+a,i),s={};for(let[a,i]of Object.entries(n)){let h=new Uint8Array(i.count*8);e.decodeVertexBuffer(h,i.count,8,r(i.at[0]));let x=new Uint16Array(h.buffer),p=new Uint8Array(i.count*4);e.decodeVertexBuffer(p,i.count,4,r(i.at[1]));let c=new Int8Array(p.buffer),u=new Uint8Array(i.tris*6);e.decodeIndexBuffer(u,i.tris*3,2,r(i.at[2]));let l=new Float32Array(i.count*3),v=new Float32Array(i.count*3),S=new Float32Array(i.count);for(let y=0;y<i.count;y++){for(let w=0;w<3;w++)l[y*3+w]=i.box[w][0]+x[y*4+w]/65535*i.box[w][1],v[y*3+w]=c[y*4+w]/127;S[y]=x[y*4+3]/65535*i.far}s[a]={pos:l,nor:v,end:S,index:new Uint16Array(u.buffer),hl:i.hl,marks:i.marks||{},tris:i.tris}}return s}function od(e,t="./"){let o=e?"bench-light.bin":"bench.bin",n=d3[e?"light":"desk"];return(async()=>{let{MeshoptDecoder:r}=await $e(()=>import("./meshopt_decoder.module-4EC74L3S.js"),"the bench's reader",Rn),s=typeof WebAssembly=="object"&&r.supported?r:(await $e(()=>import("./meshopt_decoder_reference.module-4HGMMLP2.js"),"the bench's reader",Rn)).MeshoptDecoder,a=await $e(()=>fetch(`${t}${o}?v=${n}`).then(i=>{if(!i.ok)throw new Error(`${o} ${i.status}`);return i.arrayBuffer()}),"the bench",Rn);return await s.ready,p3(s,a)})().catch(r=>(console.warn("the bench stays as it was cut:",r),null))}var{abs:ir,sin:ri,cos:nd,pow:rd,max:Xr}=Math;function sd(e){let t=0;for(let o=0;o<e.count;o++){if(ir(e.getY(o))>.002)continue;let n=e.getX(o),r=e.getZ(o),s=Tt.x[n<0?0:1],a=Tt.z[r<0?0:1];ir(n-s)>.17||ir(r-a)>.13||(e.setX(o,s+(n<0?.082:-.082)),e.setZ(o,a+(r<0?.082:-.082)),t++)}return t&&(e.needsUpdate=!0),t}var id={reach:.215,drop:.046},h3=(e,t)=>Xr(0,1+(e*.83+t*1.17)/id.reach);function ld(e,t,o){let a=[],i=[];function h(l,v,S,y,w){let m=l*e*.5,g=v*o*.5,d=ir(m),b=ir(g),_=.082,E=Xr(0,d-e*.5+_),k=Xr(0,b-o*.5+_),z=1-_/Xr(_,Math.sqrt(E*E+k*k)),f=Math.exp(-10*(m-.034)*(m-.034)),M=rd(Xr(0,v),6),L=(O,I)=>Xr(0,1-ir(m-O)/I),R=M*(.023*L(-.49,.094)+.012*L(-.254,.042)+.027*L(.49,.061)+.009*L(.394,.092)),A=.0016*ri(17*m+7*g)+.0012*ri(4*m-22*g+.7),T=rd(ir(l),6),W=t*.5-y+A-.007*f-.003*M-R*w-id.drop*h3(m-e*.5,g-o*.5)*(y<.1?1:0),B=.001*nd(32*m+3*g)+.001*ri(12*m+7*g),N=m-l*(S+E*z)-l*T*(.006+.003*nd(14*g)+.001*ri(19*g+W*74)),F=g-v*(S+k*z)-M*(.006+.01*f+B+R*w*.69);return a.push(N,W,F),a.length/3-1}for(let l=0;l<=16;l++)for(let v=0;v<=36;v++){let S=h(2*v/36-1,2*l/16-1,.034,0,0);!v||!l||(v===1&&l===1||v===36&&l===16?i.push(S-37-1,S-1,S,S-37-1,S,S-37):i.push(S-37-1,S-1,S-37,S-37,S-1,S))}let x=[];for(let l=0;l<36;l++)x.push(l);for(let l=0;l<16;l++)x.push(l*37+36);for(let l=36;l>0;l--)x.push(592+l);for(let l=16;l>0;l--)x.push(l*37);let p=x;for(let[l,v,S]of[[.012,.004,.42],[.003,.013,.94],[0,.029,.81],[-.003,.071,.17],[-.014,.153,0],[-.014,t,0]]){let y=x.map(w=>h(2*(w%37)/36-1,2*Math.floor(w/37)/16-1,l,v,S));for(let w=0;w<y.length;w++){let m=(w+1)%y.length;i.push(p[w],p[m],y[w],p[m],y[m],y[w])}p=y}let c=h(0,0,0,t,0);for(let l=0;l<p.length;l++)i.push(p[l],p[(l+1)%p.length],c);let u=new Ve;return u.setAttribute("position",new dt(a,3)),u.setIndex(i),u.computeVertexNormals(),u}var ad=e=>`vec3[${e.length}](${e.map(t=>`vec3(${t.map(o=>{let n=String(o);return/\./.test(n)?n:n+"."}).join(",")})`).join(",")})`,v3=[[-.6,-.16,.34],[-.5,.16,.78],[-.22,-.19,.6],[-.15,.2,.98],[.17,-.17,.42],[.27,.19,.74],[.5,-.12,.92],[.6,.13,.5]],x3=[[-.62,-.1,.62],[-.4,-.03,.22],[-.33,-.17,.48],[-.08,-.07,.8],[.16,-.16,.3],[.29,-.04,.56],[.5,-.13,.9],[.64,-.05,.34]];function cd(e){let t=e.onBeforeCompile,o=e.customProgramCacheKey.bind(e);e.map=null,e.vertexColors=!1,e.color.set(16777215),e.onBeforeCompile=n=>{t(n),n.vertexShader=`varying vec3 vStone;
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
        const vec3 TREAD[8]=${ad(v3)}, FRONT[8]=${ad(x3)};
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
      `)},e.customProgramCacheKey=()=>o()+"-limestone"}var fd=`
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
}`;var g3=`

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
}`,y3=`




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
bool shutterAt(vec3 p){ return p.z< -7.7&&p.y>2.7&&p.y<4.112&&min(abs(abs(p.x-4.6655)-.857),abs(abs(p.x+1.6345)-.857))<.262; }`;function ai(e,t,o,n,r,s=null,a=!1){e.onBeforeCompile=i=>{Object.assign(i.uniforms,{uGardenSun:t,uGardenLive:r,uShMatrix:o.matrix,uShMap:o.map,uShNear:o.near,uShSize:o.size,uShOn:o.on,uShLite:o.lite}),a&&(i.uniforms.uTimber=As(),i.uniforms.uWoodTile=ft,i.uniforms.uLanternOn=Rr,i.vertexShader=`varying vec3 vPlank;
`+i.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vPlank=position;`),i.fragmentShader=`uniform mat4 modelMatrix;
`+Ar+Ds+y3+g3+Dt+fd+Uf+`varying vec3 vPlank;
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
      #include <opaque_fragment>`)},e.customProgramCacheKey=()=>"garden-paint-v924-"+!!s+"-"+a}var{cos:w3,sin:si,PI:b3}=Math,S3=1.09;function ud(){let e=bs({lod:!0}),t=[],o=new at,n=new at,r=zo(0,0,0),s=(u,l,v)=>o.set(u).lerp(n.set(l),v),a=[{vertex:0,near:0,far:0}],i=0,h=0;function x(u,l,v=1,S=0,y=0,w=0,m=0){let g=e.point(r.set(u.x+i,u.y-h,u.z),l,v);return t.push(Math.round(127*S),Math.round(127*y),w,Math.round(125*si(m*19.3))),g}e.grid(3,24,(u,l)=>{x(zo(3.71+1.91*u,S3+.007*si(b3*l)+.0035*si(41*u+4*l)+.003*w3(29*l+23*u),-8.178+.332*l),s(4140828,5915949,Math.min(1,l*1.55)),.62+.17*si(31*u+6*l),2*u-1,l,-85,0)},[3,3]);for(let[u,l]of[[El,0],[5.838,.043]])a.push(e.mark()),i=u-El,h=l,B1(e,x,s);let p=e.finish("The boxes under the windows");return p.geometry.setAttribute("floret",new gf(new Int8Array(t),4,!0)),_3(p,a,e.mark()),p}function _3(e,t,o){let n=e.geometry,r=n.attributes.position,s=zo(0,0,0),a=zo(0,0,0),{near:i,far:h}=e.userData.lod,x=new Le,p=new It;for(let v=0;v<t.length;v++){let S=t[v],y=(t[v+1]??o).vertex;S.box=new et;for(let w=S.vertex;w<y;w++)S.box.expandByPoint(s.fromBufferAttribute(r,w));S.box.expandByScalar(.1),S.wide=S.box.clone().expandByScalar(.15)}let c=!1,u=!1,l=null;e.onBeforeRender=(v,S,y)=>{if(n.drawRange.start||n.drawRange.count!==1/0||y.isArrayCamera||n.index!==i&&n.index!==h)return;a.setFromMatrixPosition(y.matrixWorld);let w=n.index===i?"near":"far";w==="near"&&t.every(E=>E.box.getCenter(s).applyMatrix4(e.matrixWorld).distanceToSquared(a)>36)&&(w="far",n.setIndex(h),u=!0),x.multiplyMatrices(y.projectionMatrix,y.matrixWorldInverse).multiply(e.matrixWorld),p.setFromProjectionMatrix(x);let m=0,g=t.length;l||=Bs(new Le);let d=!e.userData.seenThrough?.()&&l.from(s.copy(a).applyMatrix4(x.copy(e.matrixWorld).invert())),b=E=>!p.intersectsBox(E.box)||d&&l.self.hides(E.wide);for(;m<g&&b(t[m]);)m++;for(;g>m+1&&b(t[g-1]);)g--;if(!m&&g===t.length)return;let _=(t[m]??o)[w];n.setDrawRange(_,(t[g]??o)[w]-_),c=!0},e.onAfterRender=()=>{u&&n.setIndex(i),c&&n.setDrawRange(0,1/0),u=c=!1}}function md(e){let t=e.onBeforeCompile,o=e.customProgramCacheKey.bind(e);e.onBeforeCompile=n=>{t(n),n.uniforms.uGardenBrush=nn(),n.uniforms.uWoodTile=ft,n.vertexShader=`attribute vec4 floret; varying vec4 vFloret;
`+n.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vFloret=floret;`),n.fragmentShader=Ms+Dt+`varying vec4 vFloret;
`+n.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>

    diffuseColor.rgb=clamp(diffuseColor.rgb,0.,1.5);
    if(vFloret.z<-.1){
      if(vFloret.z>-.5){
        diffuseColor.rgb=woodPaint(diffuseColor.rgb,vFloret.xy,vFloret.w,0.,max(length(dFdx(vFloret.xy)),length(dFdy(vFloret.xy))));
      }else{
        vec4 wash=texture2D(uGardenBrush,vFloret.xy*vec2(2.056,1.29));
        diffuseColor.rgb*=.58+.91*wash.r+.51*wash.g+.41*wash.b;
      }
    }`)},e.customProgramCacheKey=()=>o()+"-window-box"}var dd=ao.has("house");function pd(e,t,o,n,r,s,a=!1){let i=h=>new t.Color(...h.map(x=>x/255)).convertSRGBToLinear();e.onBeforeCompile=h=>{Object.assign(h.uniforms,{uTrowelTile:Ma.tile,uTrowelOn:Ma.on,uStackTile:ft,uNoSun:Lt,uStackHour:Lr,uChimneySun:o,uChimneyLive:s,uChimneyLit:{value:i(a?[103,106,98]:dd?[152,120,92]:[169,155,128])},uChimneyShade:{value:i(a?[43,47,43]:dd?[54,41,26]:[49,54,45])},uChimneyMedian:{value:i(a?[147,151,149]:[197,177,151])},uShMatrix:n.matrix,uShMap:n.map,uShNear:n.near,uShSize:n.size,uShOn:n.on,uShLite:n.lite}),h.vertexShader=`uniform mat4 uShMatrix; varying vec4 vShCoord; varying vec3 vChimneyNormal; varying vec3 vChimneyLocal;
`+h.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
   vec3 world=(modelMatrix*vec4(position,1.)).xyz;
   vChimneyLocal=position;
   vChimneyNormal=inverseTransformDirection(normalize(normalMatrix*normal),viewMatrix);
   vShCoord=uShMatrix*vec4(world+vChimneyNormal*.055,1.);`),h.fragmentShader=`uniform vec3 uChimneySun,uChimneyLit,uChimneyShade,uChimneyMedian; uniform float uChimneyLive,uNoSun,uStackHour; varying vec3 vChimneyNormal; varying vec3 vChimneyLocal;
`+ln+(a?"":M1)+r+h.fragmentShader.replace("#include <opaque_fragment>",`
   vec3 n=normalize(vChimneyNormal);
   vec3 key=normalize(mix(vec3(.840,.242,.485),uChimneySun,uChimneyLive));
   float facing=smoothstep(-.025,.72,dot(n,key))*(1.-.72*uNoSun);
   shFaces=facing; float visibility=mix(1.,meadowShadow(),uChimneyLive);
   vec3 pigment=mix(vec3(1.),clamp(diffuseColor.rgb/uChimneyMedian,vec3(.48),vec3(1.48)),${a?".94":".22"});
   outgoingLight=mix(mix(uChimneyShade,uChimneyLit,.09),uChimneyLit,facing*visibility)*pigment*sceneShadowContrast(facing*visibility);

   outgoingLight*=mix(vec3(1.),mix(vec3(1.75,2.0,2.65)*(.90+.16*n.y),vec3(.80,.84,.98),smoothstep(0.,.08,min(uStackHour,1.-uStackHour))),smoothstep(.25,.8,dot(n.xz,vec2(-.765,-.644)))*(1.-facing*visibility)*uChimneyLive);
   ${a?"":Uu+`
   outgoingLight*=stackLime(vChimneyLocal,n,key,facing*visibility,1./gl_FragCoord.w);
   outgoingLight*=mix(vec3(1.),vec3(1.70,1.95,2.45),(1.-facing*visibility)*uChimneyLive*(1.-smoothstep(0.,.08,min(uStackHour,1.-uStackHour))));      // (by day: lime in the shade and not brown wood)`}
   #include <opaque_fragment>`)},e.customProgramCacheKey=()=>"laid-chimney-"+a}var hd=`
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
`;var vd=`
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
`;var ii=4,li=[128,64],E3=.68,{min:Na,max:v0}=Math;function M3(){let[e,t]=li,o=e*ii,n=new Uint8Array(o*t*2),r=977,s=()=>(r=Math.imul(r,1664525)+1013904223>>>0)/4294967296;for(let a=0;a<ii;a++){let i=new Float32Array(e*t),h=new Float32Array(e*t),x=26,p=Array.from({length:x},(c,u)=>{let l=(u+.5)/x-.5;return{order:s(),x:.5+.54*l+.05*(s()-.5),h:(1-1.5*l*l)*(.48+.47*s()),lean:.32*l+.14*(s()-.5),w:.01+.007*s(),g:s()}}).sort((c,u)=>c.order-u.order);for(let c of p)for(let u=0;u<t;u++){let l=(u+.5)/t,v=l/c.h;if(v>=1)break;let S=(c.x+c.lean*v*v)*e,y=c.w*e*(1-v**2.2)*(.7+.3*Na(1,v*4)),w=Na(1,v0(0,(.06+.84*v)*(.72+.5*c.g)*(.35+.65*c.h/.9)));for(let m=v0(0,Math.floor(S-y-1));m<=Na(e-1,Math.ceil(S+y+1));m++){let g=Na(1,v0(0,y+.5-Math.abs(m+.5-S)))*Na(1,.15+5*v),d=u*e+m;i[d]=i[d]*(1-g)+w*g,h[d]+=(1-h[d])*g}}for(let c=0;c<t;c++)for(let u=0;u<e;u++){let l=(c*o+a*e+u)*2;n[l]=Math.round(255*i[c*e+u]),n[l+1]=Math.round(255*h[c*e+u])}}return n}var x0=null;function yd(){if(x0)return x0;let e=new ko(M3(),li[0]*ii,li[1],pf,Go);return e.wrapS=e.wrapT=ps,e.magFilter=Qt,e.minFilter=Mr,e.generateMipmaps=!0,e.needsUpdate=!0,e.name="sward",x0={value:e}}var g0=.37,xd=.145,gd=.56,y0=2,wd=`
uniform sampler2D uSward;
vec2 swardBend(vec2 a){ return .36*abs(fract(a.yx*vec2(.71,.83)+vec2(.2,.7))-.5); }

vec3 sward(vec2 p,vec3 n,vec3 eye,float crest){
  vec2 dx=dFdx(p),dy=dFdy(p); float px=length(abs(dx)+abs(dy)),come=smoothstep(.005,.016,px)*(1.-smoothstep(.24,.62,px));
  if(come<.01)return vec3(1.);
  float far=max(length(eye.xz),.01); vec2 to=eye.xz/far, side=vec2(-to.y,to.x);
  float rate=max(eye.y/far+dot(n.xz,to)/max(n.y,.3),.035), reach=min(${xd.toFixed(3)}/rate,${(g0*y0).toFixed(3)});

  vec2 q=mat2(.891,.454,-.454,.891)*p, tq=mat2(.891,.454,-.454,.891)*to, sq=vec2(-tq.y,tq.x);
  float lod=max(0.,log2(length(vec2(dot(dx,side),dot(dy,side)))*${(li[0]/gd).toFixed(1)})+.2), lit=0.,left=1.,sway=2.4*crest,over=smoothstep(.10,.32,rate),tone=.28-.24*over;
  for(int k=${y0-1};k>=0;k--){
    vec2 a=q+tq*((float(k)+.5)*${(1/y0).toFixed(4)}*reach),c=floor((a+swardBend(a))*${(1/g0).toFixed(5)});
    vec3 h=fract(sin(dot(c,vec2(12.71,31.17)))*vec3(43758.55,22578.15,19642.35));
    vec2 v=(c+.5+(h.xy-.5)*.80)*${g0.toFixed(3)}; v-=swardBend(v)+q; float up=dot(v,tq)*rate, size=.70+.55*h.z, y=up/(${xd.toFixed(3)}*size), x=(dot(v,sq)+.020*y*y*sway)/(${gd.toFixed(3)}*size);
    if(up<=0.||y>=1.||abs(x)>=.5)continue;
    vec2 s=textureLod(uSward,vec2((floor(h.x*3.99)+.5+(h.y>.5?x:-x)*.97)*${(1/ii).toFixed(4)},y),min(lod,5.)).rg*smoothstep(1.,.8,y);
    lit+=left*(s.y*.54+.80*s.x)*(1.+tone*(h.y-.5)); left*=1.-s.y; if(left<.03)break;
  }
  float v=mix((lit+left*.54)*${(1/E3).toFixed(4)},1.,.66*over);
  return mix(vec3(1.),v*mix(vec3(.93,1.,1.12),vec3(1.05,1.01,.92),smoothstep(.72,1.35,v))*(1.+crest*vec3(.40,.34,.19)),come);
}
`,bd=`
uniform vec3 uGustDir; uniform float uWindMean; varying float vCrest;
float meadowCrest(vec2 at){
  float along=dot(at,uGustDir.xy),over=dot(at,vec2(-uGustDir.y,uGustDir.x)),run=along-uGustDir.z;
  float crest=.5+.5*sin(.400*run+1.35*sin(.19*over+.6*sin(.05*run))+.8*sin(.083*over-.021*uGustDir.z+1.7));
  return crest*crest*(1.5-.5*crest)*smoothstep(.3,1.2,uWindMean);
}
`;var to={half:55,near:200,far:700},Sd={tan:.012,max:.5},ci=e=>e.toFixed(4),_d=.85,Wa="vec2 shadeWander(vec2 p){return .30*vec2(sin(p.x*1.7+1.9*sin(p.y*.83)),sin(p.y*1.9+1.7*sin(p.x*.71+2.)));}",Ed=`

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
// The same of a wider disc, so wide of the map to either side of a place in it (the lake's shade, water.js): asked at its four corners, each of which answers for ${_d.toFixed(2)} m round it. Its

float sceneSureWide(vec3 c,vec2 at,float wide){
 vec2 o=vec2(max(0.,wide-${(_d/(2*to.half)).toFixed(7)}));bool light=c.z<.99,shade=true;
 for(int i=0;i<4;i++){vec3 cell=sceneCell(at+o);light=light&&cell.z>0.;shade=shade&&c.z-.0038>cell.y;if(o.x==0.||!light&&!shade)break;o=i==1?vec2(o.x,-o.y):-o;}
 return light?1.:shade?0.:-1.;
}
float scenePcf(vec3 c,vec2 slope,float k){float sure=sceneSure(c,slope);return sure<0.?sceneFilter(c,slope,k):sure;}
#ifdef LOOK_SOFT




float sceneSoft(vec3 c,vec2 slope){
 float sure=sceneSure(c,slope);if(sure>=0.)return sure;
 float shK=4096./uShSize.x,texM=${ci(2*to.half)}/uShSize.x,rFar=${ci(Sd.max)}/texM;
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


  float w=mix(dmin,dz/n,.25)*${ci(to.far-to.near)}*${ci(Sd.tan)}/texM;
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
`,jt=Dn+Ms+`
uniform sampler2D uShMap, uShNear;
uniform vec2 uShSize;
uniform float uShOn;
uniform float uShLite;
varying vec4 vShCoord;
${Ed}vec3 sceneShadeTint(float lit){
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
`,k3=`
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
`,z3=`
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
${Ed}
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
`;function Ao(e,t,o,n,{wind:r=!1,turf:s=!1,glass:a=!1,roof:i=!1,bark:h=!1,soft:x=!1,stiff:p=!1,skim:c=!1,trim:u=!1,returns:l=!1,leafy:v=!1,low:S=!1,houseCentre:y=null,bank:w=null,ground:m=null,sward:g=!1,breeze:d=null}={}){g&&=!!(s&&m&&w&&d);let b=!!e.userData.glints,_=e.onBeforeCompile,E=e.customProgramCacheKey.bind(e);e.onBeforeCompile=k=>{_(k),(s||h||u)&&(k.uniforms.uGardenBrush=nn()),i&&(k.uniforms.uLimeTile=Tr.lime),i&&(k.uniforms.uWoodTile=ft),k.vertexShader=k.vertexShader.replace("#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )","#if 1"),i&&(k.uniforms.uCleanDay=zr),Object.assign(k.uniforms,{uSceneSun:t,uSceneLive:n,uShMatrix:o.matrix,uShMap:o.map,uShNear:o.near,uShSize:o.size,uShOn:o.on,uShLite:o.lite}),u&&(k.uniforms.uHouseCentre={value:y},k.uniforms.uTimber=As()),s&&m&&Object.assign(k.uniforms,m.uniforms),g&&(k.uniforms.uSward=yd(),k.uniforms.uGustDir=d.gust,k.uniforms.uWindMean=d.spd),s&&m&&w&&Object.assign(k.uniforms,{uSea:w.level,uBankTime:w.time,uBankLight:g1});let z=c&&w;z&&Object.assign(k.uniforms,{uSkimSea:w.level,uSkimTime:w.time});let f=s&&m&&!r;k.vertexShader=(g?bd:"")+(f?`uniform vec4 uHomeFrame; uniform vec2 uHomeHalf, uTreeFoot;
`+Wa+`
`:"")+`varying vec2 vSceneGround; varying vec3 vSceneNormal; varying vec3 vSceneWorld;
`+(i?`varying vec3 vRoofLocal, vSlopeNormal;
`:"")+(r?"":`uniform mat4 uShMatrix; varying vec4 vShCoord;
`)+k.vertexShader.replace("#include <project_vertex>",`${i?"vRoofLocal=position; vSlopeNormal=inverseTransformDirection(normalize(normalMatrix*vec3(0.,1.,position.z>-3.52?.886:-.886)),viewMatrix);":""}
   vSceneWorld=(modelMatrix*vec4(transformed,1.)).xyz;
   vSceneGround=vSceneWorld.xz;${g?" vCrest=meadowCrest(vSceneGround);":""}
   vSceneNormal=inverseTransformDirection(normalize(transformedNormal),viewMatrix);
   ${r?"":`vShCoord=uShMatrix*vec4((modelMatrix*vec4(transformed,1.)).xyz+vSceneNormal*${i?".012":c?"mix(.025,.062,1.-clamp(dot(vSceneNormal,uSceneSun),0.,1.))":".025"}${p?"+uSceneSun*.9":""},1.);`}
   ${f?`{
     vec2 d=vSceneGround-uHomeFrame.xy, out_=max(abs(vec2(dot(d,uHomeFrame.zw),dot(d,vec2(-uHomeFrame.w,uHomeFrame.z))))-uHomeHalf,0.);
     vec2 w=shadeWander(vSceneGround)*smoothstep(.9,2.4,length(out_))*smoothstep(1.,3.,distance(vSceneGround,uTreeFoot));
     vShCoord+=uShMatrix*vec4(w.x,0.,w.y,0.); }`:""}
   #include <project_vertex>`),(p||c)&&(k.vertexShader=`uniform vec3 uSceneSun;
`+k.vertexShader),h&&(k.vertexShader=`varying vec3 vWoodRest;
`+k.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
#ifndef WOOD_REST
#define WOOD_REST position
#endif
 vWoodRest=WOOD_REST;`),k.fragmentShader=`varying vec3 vWoodRest;
`+k3+z3+Yu+Zu+Qu+Xu+k.fragmentShader,k.fragmentShader=k.fragmentShader.replace("#include <colorspace_fragment>",`#include <colorspace_fragment>
 gl_FragColor.a*=1.-barkShine;`),k.uniforms.uBarkTile=Nn.tile,k.uniforms.uBarkOn=Nn.on,k.uniforms.uBarkDusk=Nn.dusk,k.uniforms.uBarkDay=Nn.day,k.uniforms.uBarkHour=Nn.hour);let M=s&&m?`uniform mat4 uShMatrix;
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
`:h?`uniform mat4 uShMatrix;
  float barkSoftShade(){
    vec3 c=vShCoord.xyz/vShCoord.w; if(uShOn<.01||c.x<0.||c.x>1.||c.y<0.||c.y>1.||c.z<0.||c.z>1.)return 1.;
    vec3 n=vSceneNormal,g=n.x*cross(uShMatrix[1].xyz,uShMatrix[2].xyz)+n.y*cross(uShMatrix[2].xyz,uShMatrix[0].xyz)+n.z*cross(uShMatrix[0].xyz,uShMatrix[1].xyz);
    return sceneFilter(c,abs(g.z)>1e-9?clamp(-g.xy/g.z,-.6,.6):vec2(0.),uShLite>.5?1.6:3.);
  }
`:"",R=`
   ${s&&m?`


   if(cameraPosition.y<0.&&!gl_FrontFacing&&vSceneWorld.y>.9&&distance(cameraPosition,vSceneWorld)<32.){ gl_FragColor=linearToOutputTexel(vec4(outgoingLight*.55,diffuseColor.a)); return; }`:""}
   vec3 sceneKey=normalize(mix(vec3(.840,.242,.485),uSceneSun,uSceneLive));
   ${h?`{ vec3 skin=normalize(vSceneNormal),look=normalize(vSceneWorld-cameraPosition); if(dot(skin,look)>0.)skin=-skin;
     shFaces=max(sceneFacing(vSceneNormal,sceneKey),smoothstep(-.42,.12,dot(skin,sceneKey))*max(0.,dot(look,sceneKey))); }`:""}
   ${s||h||v||b?"":`shFaces=${i?"max(sceneFacing(vSlopeNormal,sceneKey),sceneFacing(vSceneNormal,sceneKey))":"sceneFacing(vSceneNormal,sceneKey)"};`}
   ${i?"shNear=1.;":""}
   float sceneVisibility=mix(1.,${s&&m?"apronShadow(vSceneGround)":c?"timberShadow()":h||p?"meadowShadowFast()":"meadowShadow()"},uSceneLive);
   ${s?"outgoingLight=sceneMeadowPigment(outgoingLight,vSceneGround);":""}
   ${g?"outgoingLight*=sward(vSceneGround,normalize(vSceneNormal),cameraPosition-vSceneWorld,vCrest);":""}
   ${s&&m?"earthEye=cameraPosition-vSceneWorld;earthHigh=vSceneWorld.y;strawFine=smoothstep(.16,.60,length(fwidth(vSceneGround)));earthSun=mix(1.,sceneVisibility,uSceneLive);outgoingLight=gardenContact(wallFoot(groundDirt(turfDepth(groundPaint(outgoingLight,vSceneGround),vSceneGround,dot(footTraffic(vSceneGround),vec2(.69,.31)),length(fwidth(vSceneGround))),vSceneGround,length(fwidth(vSceneGround))),vSceneGround,length(fwidth(vSceneGround))),vSceneGround);":""}
   ${s&&m?"outgoingLight=campDusk(vSceneGround,sodDusk(vSceneGround,outgoingLight));":""}
   ${s&&m&&w?"outgoingLight=paintBank(outgoingLight,vSceneWorld,length(fwidth(vSceneGround)));":""}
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
      outgoingLight+=rim*(1.-eve)*(.30+1.2*splitBark.g)*vec3(.74,.37,.10); outgoingLight=mix(outgoingLight,barkEdge,barkShine); }`:x?"outgoingLight=mix(outgoingLight,washingLight(outgoingLight,vSceneNormal,vSceneWorld-cameraPosition,sceneKey,sceneVisibility),uSceneLive);":v?`{
      float up=sceneFacing(vSceneNormal,sceneKey);${S?" up=mix(sceneFacing(vec3(0.,1.,0.),sceneKey),up,mix(.25,1.,sceneVisibility));":""}
      vec3 sunlit=sceneSurfaceLight(up,1.)*sceneShadeTint(up);
      vec3 sunk=sceneTurfLight(sceneVisibility)*sceneTurfTint(sceneVisibility)/(sceneTurfLight(1.)*sceneTurfTint(1.));

      float against=max(0.,dot(normalize(vSceneWorld-cameraPosition),sceneKey));
      float through=against*against*against*sceneVisibility;
      outgoingLight*=mix(vec3(1.),sunlit*mix(vec3(1.),sunk,.86)*(1.+through*vec3(.46,.42,.22))${S?"*mix(vec3(1.08,.99,.93),vec3(1.),sceneVisibility)":""},uSceneLive); }`:`outgoingLight *= mix(1.,${s?"sceneTurfLight(sceneVisibility)":"sceneSurfaceLight(sceneFacing(vSceneNormal,sceneKey),sceneVisibility)"},uSceneLive);
      outgoingLight *= mix(vec3(1.),${s?"sceneTurfTint(sceneVisibility)":"sceneShadeTint(sceneFacing(vSceneNormal,sceneKey)*sceneVisibility)"},uSceneLive);
      ${s&&m?"outgoingLight*=mix(vec3(1.),vec3(1.24,.965,.78),earthLaid*(1.-earthSun));      // (V781: earth in shade goes umber; by the grass's own cool tint it was wet cement)":""}`}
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
    ${ao.has("house")?qu:""}

    ${Gu}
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
  `,A=a?"vec2 q = vGlassUv;":"#include <opaque_fragment>";k.fragmentShader=(g?`#define TURF_THIN 1.
varying float vCrest;
`:"")+"uniform vec3 uSceneSun; uniform float uSceneLive; varying vec2 vSceneGround; varying vec3 vSceneNormal; varying vec3 vSceneWorld;"+(u?Ds+" uniform vec3 uHouseCentre;":"")+(i?" varying vec3 vRoofLocal, vSlopeNormal; uniform float uCleanDay;"+Ns+ln+ks+e1+Dt:"")+(l&&!i?ln:"")+`
`+jt+(s&&m?an+vd:"")+(s&&m&&w?y1:"")+(g?wd:"")+(z?hd:"")+M+L+k.fragmentShader.replace(A,R+A)},e.customProgramCacheKey=()=>E()+"-scene-light-v713b-"+(i?"hw-":"")+(p?"stiff-":"")+(c?"skim-":"")+(v?"leafy-":"")+(S?"low-":"")+(b?"glints-":"")+(g?"sward-":"")+(l?"returns-":"")+[r,s,a,i,h,x,u,!!m,!!(s&&m&&w)].join("-"),e.needsUpdate=!0}function Md(e,t=""){return/home|tree|bench|clothes/.test(e)||/^WEB_HM_(home|bench|clothes|shore)_/.test(t)||/^WEB_Illustrated(Bark|Leaf)/.test(t)||/^WEB_petal_/.test(t)}var fi=`float sceneTurfHill(vec2 q){ return .5+.5*sin(2.3*q.x+1.7*sin(1.1*q.y+.6*q.x))*sin(2.6*q.y-1.4*sin(.9*q.x-.7*q.y)); }
`,kd=jt.slice(jt.indexOf("vec3 sceneTurfTint("),jt.indexOf("float sceneFacing("));var zd=`


float sideDabs(vec2 p, float px) {
  vec2 at = (p - vec2(5.35, 1.95)) / vec2(1.75, 1.70); at = vec2(at.x + .30 * at.y, at.y); float heap = exp(-dot(at, at));
  float way = .5 * (hwNoise(p * .9 + vec2(0., 4.)) - .5), cloud = .62 * hwNoise(vec2(p.x * .62 + way, p.y * .95 - way)) + .38 * hwNoise(vec2(p.x * 1.7 + 9., p.y * 2.3 + way));
  return (.032 + .37 * heap) * (.35 + 1.3 * cloud) * smoothstep(.10, .45, p.y);
}
`;var L3=ao.has("house"),Ld={front:4.24,rear:4.28};function Td(e,t,o,n,r,s,a){let i=x=>new t.Color(...x.map(p=>p/255)).convertSRGBToLinear(),h={uPlasterCenter:{value:new t.Vector3(...o.center)},uPlasterLit:{value:i(o.lit_srgb)},uFrontLit:{value:i(o.front_lit_srgb||o.lit_srgb)},uPlasterShade:{value:i(o.shade_srgb)},uRearShade:{value:i(o.rear_shade_srgb)},uPlasterMedian:{value:i(o.source_median_srgb)},uWearBounds:{value:new t.Vector4(...o.weathered_corners)},uSideTextureStrength:{value:o.side_texture_strength??.22},uGablePaint:{value:e.name.startsWith("WEB_HM_home_plaster_38")?1:0},uGableMedian:{value:i([127,128,110])},uPlasterSun:n,uPlasterLive:a,uWallSun:Tn,uNoSun:Lt,uLanternOn:Rr,uCleanDay:zr,uLimeTile:Tr.lime,uWallTile:ft,uShMatrix:r.matrix,uShMap:r.map,uShNear:r.near,uShSize:r.size,uShOn:r.on,uShLite:r.lite,uHwOpen:qt.rect,uHwOpenSpan:qt.span,uHwOpenNo:qt.no,uHwOpenKind:qt.kind};Ea.sun=n,Ea.live=a,e.onBeforeCompile=x=>{Object.assign(x.uniforms,h),x.vertexShader=`uniform mat4 uShMatrix; uniform vec4 uWearBounds; varying float vQuietSide; uniform vec3 uPlasterCenter; varying vec4 vShCoord;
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
`+Ns+ks+ln+Fu+Ar+zd+r1+Nl+s.replaceAll("vShCoord.xyz/vShCoord.w","plasterSh.xyz/plasterSh.w")+x.fragmentShader.replace("#include <opaque_fragment>",`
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
      ${Iu}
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
      ${L3?`{




        float zb=vPlasterLocal.z, fw=max(.007,fwidth(zb));
        float eaveEdge=mix(mix(${Ld.rear},${Ld.front},front),4.16,smoothstep(.055,.14,fw));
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
      #include <opaque_fragment>`)},e.customProgramCacheKey=()=>"limewash-relief"}var T3={z:.958,top:4.55},R3={z:.99,top:4.538};function Rd({v:e,tri:t,grain:o}){let n=Lo[0],r=(n.x[0]+n.x[1])/2,s=9794382,a=7096885,i=(u,l,v,S,y)=>{t(u,l,v,y),t(u,v,S,y)};function h(u,l,v,S,y,w,m,g,d,b,_=!1){let E=f=>[[-1,-1],[1,-1],[1,1],[-1,1]].map(([M,L])=>{let R=M*y/2,A=L*w/2,T=u(l+R,v+A,S+f);return T.uv=_?[A+v,R+l+f,.8]:[R+l,A+v+f,.8],T}),k=E(0),z=E(m);o(f=>f.uv),i(...z,g),i(...k.slice().reverse(),d);for(let f=0;f<4;f++){let M=(f+1)%4;i(k[f],k[M],z[M],z[f],f===2?b:d)}o(null)}function x(u,l){let v=-6.91+.558*l,S=4.218,y=.683*l,w=(k,z=0)=>{let f=.043-z;return[u(v-f,S+z,k),u(v+f,S+z,k),u(v+f,S+.144,k),u(v-f,S+.144,k)]},m=w(.01),g=w(.244),d=w(.25,.005);for(let k of[0,1,3]){let z=(k+1)%4;o(f=>[f.z+y,(k?f.y:f.x)+.59*y,.8]),i(m[k],m[z],g[z],g[k],a),i(g[k],g[z],d[z],d[k],s)}let b=.33*Math.sin(l*2.64);o(k=>{let z=k.x-r-v,f=z/.038+b;return[y+1.6*z,.37*y+.87*(k.y-S)-.016*f*f,.9]});let _=d[0],E=d[3];for(let k=1;k<=4;k++){let z=d[0].clone().lerp(d[1],k/4),f=d[3].clone().lerp(d[2],k/4);i(_,z,f,E,s),_=z,E=f}o(null)}function p(){let u=(l,v,S)=>e(r+l,v,n.hinge[1]+S);for(let l=0;l<23;l++)x(u,l);c(e,T3)}function c(u,{z:l,top:v}){let S=-5.355,y=0;for(;S<8.285;){let w=Math.min(.36+.13*(.5+.5*Math.sin(y*2.39)),8.285-S),m=v+.006*Math.sin(y*1.73),g=.004*Math.sin(y*3.1+.6);h(u,S+w/2,(m+v-.08)/2,l-.03+g,w+.001,m-v+.08,.03,[10324588,10982517,9732452][y%3],8219731,11574396),S+=w,y++}h(u,1.465,v-.041,l-.1,13.2,.16,.012,3023128,3023128,3023128)}return{porch:p,rear:()=>c((u,l,v)=>e(2.93-u,l,-7.025-v),R3)}}function Ad(e){for(let t=0;t<e.count;t++){let o=e.getZ(t),n=e.getY(t),r=Math.min(5.36-.8167*o,11.108+.8167*o)-.085;n>r&&n>4.3&&e.setY(t,r)}}var xn={y:[4.25,4.48],z:[-8.11,-7.76],x:[-4.89,7.82]},Yr={v:.508,height:.056,run:.42};function Dd(e){let{position:t,uv:o}=e.attributes,n=e.index,r=new Set,s=new Set;for(let i=0;i<n.count;i+=3){let h=[n.getX(i),n.getX(i+1),n.getX(i+2)],x=h.every(p=>(t.getX(p)<-4.95||t.getX(p)>7.87)&&t.getY(p)>4.3&&o.getY(p)>.74&&o.getY(p)<.775);h.forEach(p=>(x?r:s).add(p))}let a=0;for(let i of r)if(!s.has(i)){let h=t.getX(i),x=t.getY(i),p=t.getZ(i),c=x+.8167*Math.abs(p+3.5125)-8.057,u=Math.min(1,Math.max(0,h<0?-4.98-h:h-7.91)/.4);o.setXY(i,p*Yr.run,Yr.v+Yr.height*Math.min(1,Math.max(0,u>.9?.5+c*3.2:u*.5))),a++}return{count:a,shared:r.size-a}}function Bd(e){let{position:t,uv:o}=e.attributes,n=e.index,r=u=>{let l=t.getX(u),v=t.getY(u),S=t.getZ(u);return(l<xn.x[0]||l>xn.x[1])&&v>xn.y[0]&&v<xn.y[1]&&S>xn.z[0]&&S<xn.z[1]},s=u=>t.getX(u)>7.89&&t.getY(u)>.004&&t.getY(u)<.09&&t.getZ(u)>-5.85&&t.getZ(u)<-4.57,a=u=>t.getX(u)>7.88&&t.getX(u)<7.915&&t.getZ(u)>.705&&t.getZ(u)<.74&&t.getY(u)>3.9&&t.getY(u)<4.74,i=new Set,h=new Set,x=0,p=0;for(let u=0;u<n.count;u+=3){let l=[n.getX(u),n.getX(u+1),n.getX(u+2)];if(l.every(s)){for(let S=1;S<3;S++)n.setX(u+S,l[0]);x++}if(l.every(a)){for(let S=1;S<3;S++)n.setX(u+S,l[0]);p++}let v=l.every(r)?i:h;l.forEach(S=>v.add(S))}let c=0;for(let u of i)if(!h.has(u)){let l=t.getX(u),v=t.getY(u),S=t.getZ(u);o.setXY(u,(l+S)*Yr.run,Yr.v+Yr.height*(v-xn.y[0])/(xn.y[1]-xn.y[0])),c++}return{count:c,shared:i.size-c,planks:x,ribbons:p}}var A3="cd7d6df9",{sin:S0,PI:Hd,max:D3,min:B3}=Math,Nd=(e,t)=>{let o=S0(e*127.1+t*311.7)*43758.5453;return o-Math.floor(o)},Fn=(e,t,o)=>{let n=B3(1,D3(0,(o-e)/(t-e)));return n*n*(3-2*n)},H3=new at(12612940),N3=new at(10114616),w0=new at(3812391),W3=new at(12761252),O3=new at(9406070),Wd=new at(3423032),b0=new at(7027234),P3=new at(1447958),Zr=new at;function C3(e,t,o,n){let r=Nd(n[0]*31+n[2]*7,n[1]*13),s=.5+.5*S0(t*2*Hd*3+n[0]);switch(Math.round(e)){case 1:return Zr.copy(H3).lerp(N3,.35*r+.25*s*Fn(.1,.6,o)).lerp(w0,.7*Fn(.95,1.03,o)+.22*Fn(.7,1,o)*Fn(.55,1,.5+.5*S0(t*2*Hd*5+1.7*r)));case 2:return Zr.copy(w0).multiplyScalar(.55+.3*r);case 3:return Zr.copy(W3).lerp(O3,.45*r+.3*Fn(.6,1,o)).lerp(w0,.18*Fn(.75,1,o));case 4:return Zr.copy(Wd).lerp(b0,.55*Fn(.62,.95,Nd(Math.floor(n[0]*1.25),3))*Fn(.3,.9,o)+.2*r*r);case 5:return Zr.copy(P3).lerp(b0,.25*r);default:return Zr.copy(Wd).lerp(b0,.4*r)}}function F3(e){let t=e.reduce((x,p)=>x+p.pos.length/3,0),o=new Float32Array(t*3),n=new Float32Array(t*3),r=new(t<65536?Uint16Array:Uint32Array)(e.reduce((x,p)=>x+p.index.length,0)),s=new Float32Array(t*3),a=0,i=0;for(let x of e){o.set(x.pos,a*3),n.set(x.made,a*3);for(let p=0;p<x.index.length;p++)r[i+p]=x.index[p]+a;a+=x.pos.length/3,i+=x.index.length}for(let x=0;x<t;x++){let p=C3(n[x*3+2],n[x*3],n[x*3+1],[o[x*3],o[x*3+1],o[x*3+2]]);s.set([p.r,p.g,p.b],x*3)}let h=new Ve;return h.setAttribute("position",new we(o,3)),h.setAttribute("color",new we(s,3)),h.setIndex(new we(r,1)),h.computeVertexNormals(),h.computeBoundingBox(),h.computeBoundingSphere(),h}var _0={value:null},I3=null;function E0(e="./interior/",t=A3){return I3??=(async()=>{let{MeshoptDecoder:o}=await $e(()=>import("./meshopt_decoder.module-4EC74L3S.js"),"the outside's reader"),n=typeof WebAssembly=="object"&&o.supported?o:(await $e(()=>import("./meshopt_decoder_reference.module-4HGMMLP2.js"),"the outside's reader")).MeshoptDecoder,r=await $e(()=>fetch(e+"outside.bin?v="+t).then(s=>{if(!s.ok)throw new Error("outside.bin "+s.status);return s.arrayBuffer()}),"the outside's pieces");return await n.ready,_0.value=Rs(n,r)})().catch(o=>(console.warn("the outside's made pieces are not laid:",o),null))}function Od(e,t,o){return E0().then(n=>{if(!n)return[];let r=new Ot({vertexColors:!0,name:"the outside made"});t(r);let s=["pots","gutter","pipe"].map(i=>n[o?i:i+"_far"]||n[i]).filter(Boolean),a=new Re(F3(s),r);return a.name="IQ_made_outside",a.castShadow=a.receiveShadow=!0,a.matrixAutoUpdate=!1,a.userData.houseWarp=!0,e.add(a),[a]})}function Pd(e,t,o,n=[],r=!1,s=!0){let a=(k,z,f)=>new e.Vector3(k,z,f),i=[],h=[],x=[],p=null;function c(k,z,f,M){let L=new e.Color(M);for(let R of[k,z,f])i.push(R.x,R.y,R.z),h.push(L.r,L.g,L.b),p?x.push(...p(R)):x.push(0,0,0)}function u(k,z,f,M){let L=z.clone().sub(k).normalize(),R=L.clone().cross(Math.abs(L.z)<.9?a(0,0,1):a(0,1,0)).normalize(),A=L.clone().cross(R),T=W=>R.clone().multiplyScalar(f*Math.cos(W*Math.PI/3)).addScaledVector(A,f*Math.sin(W*Math.PI/3));for(let W=0;W<6;W++){let B=T(W),N=T(W+1),F=k.clone().add(B),O=z.clone().add(B),I=k.clone().add(N),U=z.clone().add(N);c(F,I,O,M),c(I,U,O,M),c(z,O,U,M)}}function l(k){let z=new e.BufferGeometry;z.setAttribute("position",new e.Float32BufferAttribute(i,3)),z.setAttribute("color",new e.Float32BufferAttribute(h,3)),z.computeVertexNormals(),z.computeBoundingBox(),z.computeBoundingSphere();let f=new e.MeshBasicMaterial({vertexColors:!0,side:e.DoubleSide});z.setAttribute("mill",new e.Float32BufferAttribute(x,3)),f.customProgramCacheKey=()=>"painted-sills",f.onBeforeCompile=L=>{L.uniforms.uWoodTile=ft,L.vertexShader=`attribute vec3 mill; varying vec3 vMill;
`+L.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vMill=vec3(mill.xy,mill.z*mix(.12,1.,smoothstep(-.8,-.3,normal.y)));      // (hardly any brush on an underside: its pale coat was a smear in the deepest shade)`),L.fragmentShader=Dt+`varying vec3 vMill;
`+L.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>

        float pxMill=max(length(dFdx(vMill)),length(dFdy(vMill))); vec3 oldWood=woodPaint(diffuseColor.rgb*vec3(1.55,1.46,1.26),vMill.xy,0.,.30,pxMill);
        vec3 worn=oldWood*vec3(.70,.60,.50); float mid=max(dot(diffuseColor.rgb,vec3(.62,.60,.22)),.004); worn*=clamp(pow(max(dot(worn,vec3(.36,.52,.12)),.0005)/mid,.75)*1.12,.22,1.45);
        oldWood=mix(worn,oldWood,smoothstep(.010,.045,pxMill));
        diffuseColor.rgb=mix(diffuseColor.rgb,oldWood,vMill.z);`)},t(f),Pr(f);let M=new e.Mesh(z,f);return M.name=k,M.userData.doorHardware=!1,M.userData.houseWarp=!0,M.userData.keepPainted=!0,M.receiveShadow=!0,o.add(M),M}let v=k=>{let z=k.geometry.boundingBox;return z.max.x-z.min.x<z.max.z-z.min.z?"gable":z.min.z>-3.52?"front":"rear"},S=0;function y(k,z,f,{door:M,pair:L,wall:R,underEave:A,sunk:T=0}){let W=z/2,B=f/2,N=M?.092:.066,F=[4601385,11045210,7760717,11835493,5589042];function O(H,D,C,V,ee,ae,X,ne=F){let J=ee/2,oe=Math.min(.011,J*.42),he=[[-J,ae],[-J,X-oe],[-J+oe,X],[J-oe,X],[J,X-oe],[J,ae]],Z=++S*.381;function te(se){return he.map(([de,ve])=>{let fe=H?k(D+de,C+se,ve):k(D+se,C+de,ve);return fe.boardUV=[se+Z,de+ve*.46+Z*.37,1],fe})}let Y=te((H?-1:1)*V/2),Q=te((H?1:-1)*V/2);p=se=>se.boardUV;for(let se=0;se<5;se++)c(Y[se],Y[se+1],Q[se],ne[se]),c(Q[se],Y[se+1],Q[se+1],ne[se]),se>0&&se<5&&(c(Y[0],Y[se],Y[se+1],6047541),c(Q[0],Q[se],Q[se+1],7559744));p=null}let I=[3615524,7821113,5325358,8874305,4272676],U=W+(M?.006:-.025),$=2*(U+N);for(let H of[-1,1]){let D=H*(U+N/2);O(!0,D,0,f,N,-.028,.053-T),O(!0,H*(U+.008),0,f,.016,.049,.067,I);for(let C of[B-.072,.082-B])u(k(D,C,.05),k(D,C,.058),.007,5193004)}if(A)R==="front"?(O(!1,0,B+.028,$,.056,-.026,.065),S+=2,O(!1,0,B+.064,$+.056,.022,.008,.094,I)):(S+=3,O(!1,0,B+.069,$+.104,.022,.008,.118,I));else{if(O(!1,0,B+.031,$,.062,-.026,.064),O(!1,0,B+.069,$+.044,.018,-.019,.077,I),O(!1,0,B+.095,$+.106,.034,-.025,M?.16:.108),L&&O(!0,0,0,f,.082,-.012,.063),M||L)return;O(!1,0,B+.117,$+.119,.013,.008,.116,I)}for(let H of[-B*.685,B*.67]){let D=U-.011;u(k(D,H-.042,.071),k(D,H+.042,.071),.012,5784622),u(k(D,H+.028,.071),k(D,H+.043,.071),.013,12095838)}if(R==="front"){O(!1,0,-B-.026,$,.055,-.026,.053);return}O(!1,0,-B-.063,$-.071,.072,-.032,.054,I),O(!1,0,-B-.015,$+.102,.049,-.036,.157),O(!1,0,-B-.047,$+.067,.017,.021,.135,I);for(let H of[-1,1]){let D=H*(W-.053),C=[[-.055,.04],[-.055,.13],[-.082,.13],[-.11,.084],[-.178,.061],[-.178,-.016]],V=X=>C.map(([ne,J])=>k(D+X*.025,ne-B,J)),ee=V(-1),ae=V(1);for(let X=1;X<ee.length;X++)c(ee[X-1],ae[X-1],ee[X],5323305),c(ae[X],ae[X-1],ee[X],6769974),X>1&&(c(ee[0],ee[X-1],ee[X],5654063),c(ae[0],ae[X-1],ae[X],8480330))}}let w={front:"front",rear:"back"};function m(k,z){let f=_1.findIndex(([M,L,R,A,T])=>{let W=k==="gable"?z.z:z.x;return(k==="gable"?(M==="east"||M==="west")&&M==="east"==z.x>1.47:M===w[k])&&W>L-.01&&W<R+.01&&z.y>A&&z.y<T});return f<0?null:_0.value?.["casing_"+f+(s?"":"_far")]??null}let g={11:[4601385,9072976,11835493],12:[3812643,6047541,7297600],13:[4864555,9072976,10783328],14:[4075558,9072976,11046498],15:[4601385,9072976,11835493],16:[4864555,8021064,11046498]};function d({pos:k,made:z,index:f}){let M=A=>{let T=a(k[A*3],k[A*3+1],k[A*3+2]);return T.boardUV=[z[A*3],z[A*3+1]*2.2,1],T},L=a(),R=a();p=A=>A.boardUV;for(let A=0;A<f.length;A+=3){let T=M(f[A]),W=M(f[A+1]),B=M(f[A+2]),N=L.subVectors(W,T).cross(R.subVectors(B,T)).normalize(),F=Math.round(z[f[A]*3+2]),[O,I,U]=g[F]??g[11],$=new e.Color(N.y<-.55?O:N.y>.55?U:I);N.y>-.55&&N.y<.55&&$.lerp(new e.Color(O),.35*Math.max(0,-N.y)/.55).lerp(new e.Color(U),.25*Math.max(0,N.y)/.55),c(T,W,B,$.getHex())}p=null}function b(k,z,f){let M=z/2,L=f/2,R=M-.025-.011;for(let A of[-L*.685,L*.67])u(k(R,A-.042,.071),k(R,A+.042,.071),.012,5784622),u(k(R,A+.028,.071),k(R,A+.043,.071),.013,12095838)}let _=Rd({v:a,tri:c,grain:k=>{p=k}}),E={};for(let k of[...n].sort((z,f)=>v(z).localeCompare(v(f)))){let F=function(U,$,H,D,C){let V=H*.5,ee=[[-D,-.003],[-D,C-.005],[-D*.65,C],[D*.65,C],[D,C-.005],[D,-.003]],ae=ee.map(([J,oe])=>U?N($+J,-V,oe):N(-V,$+J,oe)),X=ee.map(([J,oe])=>U?N($+J,V,oe):N(V,$+J,oe)),ne=U?[5850677,11963478,8875340,7689017,4732968]:[4732968,6900789,9466704,13609586,9598543];for(let J=0;J<5;J++)c(ae[J],ae[J+1],X[J],ne[J]),c(X[J],ae[J+1],X[J+1],ne[J])},z=v(k),f=E[z]??={start:i.length/3,count:0};if(!f.count&&r&&z!=="gable"){z==="front"?_.porch():_.rear();let U=Lo[z==="front"?0:1];y(($,H,D)=>a((U.x[0]+U.x[1])/2+U.side*$,(U.y[0]+U.y[1])/2+H,U.hinge[1]+U.side*D),U.x[1]-U.x[0],U.y[1]-U.y[0],{door:!0,sunk:z==="rear"?.035:0})}let M=k.geometry.boundingBox,L=M.getCenter(a()),R=M.getSize(a()),A=R.z>R.x,T=A?a(Math.sign(L.x-1.47),0,0):a(0,0,Math.sign(L.z+3.52)),W=a(0,1,0).cross(T),B=Math.max(R.x,R.z),N=(U,$,H)=>L.clone().addScaledVector(W,U).addScaledVector(T,H).setY(L.y+$);u(N(-.038,.005,.036),N(.022,.005,.036),.009,6705206),u(N(.018,.005,.036),N(.03,.028,.04),.01,11962696),F(!0,0,.94*R.y,.016*B,.026),F(!1,0,.91*B,.009*R.y,.02);for(let U of[-1,1])F(!0,U*.452*B,.94*R.y,.012*B,.022),F(!1,U*.462*R.y,.92*B,.008*R.y,.023);let O=z==="rear"&&L.y<2.4&&L.x>3,I=m(z,L);I?(O?L.x<4.666&&d(I):b(N,B,R.y),O||d(I)):O?L.x<4.666&&y((U,$,H)=>N(U-B*.5,$,H),2*B,R.y,{pair:!0}):y(N,B,R.y,{wall:z,underEave:!A&&L.y>2.4}),f.count=i.length/3-f.start}i.length&&(l("window_beads").userData.sashRanges=E)}var{sin:Do,cos:lr,PI:Ko,min:Qr,max:ui,hypot:Cd}=Math,M0=2*Ko,qd=100,Gd=200,q3={wood:0,arris:1,end:2,iron:3,pane:4,turned:5,brass:6,dark:7,lamp:8,copper:9,sill:10},Ie=q3,k0={front:{planks:[.212,.222,.236,.216,.206],straps:[.268,1.622],ledge:.062,light:_l.front,hand:[.962,.985],ring:!0,pale:[.59,.388,.184],deep:[.328,.178,.068]},rear:{planks:[.214,.226,.22,.232,.208],straps:[.268,1.622],ledge:.066,light:_l.rear,hand:[.968,.985],ring:!1,pale:[.455,.228,.094],deep:[.232,.098,.038]}},Ud=e=>[e.x[1]-e.x[0],e.y[1]-e.y[0]];function Vd(e,t){let[o,n]=Ud(t),r=(x,p,c)=>[t.x[0]+x,t.y[0]+p,t.hinge[1]+t.side*c],s=[],a=e.count;e.shift=x=>{let p=r(...x);return s.push(p),p};function i(x,p){let c=e.index.length,u=r(...x);p();let l=0;for(let v=c;v<e.index.length;v+=3){let[S,y,w]=[0,1,2].map(m=>s[e.index[v+m]-a].map((g,d)=>g-u[d]));l+=S[0]*(y[1]*w[2]-y[2]*w[1])+S[1]*(y[2]*w[0]-y[0]*w[2])+S[2]*(y[0]*w[1]-y[1]*w[0])}if(l<0)for(let v=c;v<e.index.length;v+=3){let S=e.index[v+1];e.index[v+1]=e.index[v+2],e.index[v+2]=S}}function h(x,[p,c],u,l,{r:v=.005,id:S=1,kind:y=Ie.wood,edges:w=[y,y],rows:m=4,dip:g=0,ends:d=!0}={}){let b=(u[0]+u[1])/2,_=(u[1]-u[0])/2,E=(p+c)/2,k=(A,T)=>g&&T>b?g*ui(0,1-((A-E)/(.4*(c-p)))**2)**2:0,z=(A,T,W)=>{let B=T-k(A,T);return x==="y"?[T,A,W]:[A,B,W]},f=v>0,M=f?[[[u[0]+v,l[1]],[u[1]-v,l[1]],y],[[u[1]-v,l[1]],[u[1],l[1]-v],Ie.arris],[[u[1],l[1]-v],[u[1],l[0]+v],w[1]],[[u[1],l[0]+v],[u[1]-v,l[0]],Ie.arris],[[u[1]-v,l[0]],[u[0]+v,l[0]],y],[[u[0]+v,l[0]],[u[0],l[0]+v],Ie.arris],[[u[0],l[0]+v],[u[0],l[1]-v],w[0]],[[u[0],l[1]-v],[u[0]+v,l[1]],Ie.arris]]:[[[u[0],l[1]],[u[1],l[1]],y],[[u[1],l[1]],[u[1],l[0]],w[1]],[[u[1],l[0]],[u[0],l[0]],y],[[u[0],l[0]],[u[0],l[1]],w[0]]],L=([A,T])=>[Qr(u[1]-v,ui(u[0]+v,A)),Qr(l[1]-v,ui(l[0]+v,T))],R=f?[[p,p+v,1,0],[p+v,c-v,m],[c-v,c,1,1]]:[[p,c,m]];e.id=S,i(z(E,b,(l[0]+l[1])/2),()=>{for(let[A,T,W]of M)for(let[B,N,F,O]of R)e.net(F,1,(I,U)=>{let $=[A[0]+(T[0]-A[0])*I,A[1]+(T[1]-A[1])*I],H=B+(N-B)*U;(O===0&&U===0||O===1&&U===1)&&($=L($)),e.put(z(H,...$),H-E,$[0]-b,O===void 0?W:Ie.arris)});if(d)for(let A of[p,c])e.net(1,1,(T,W)=>e.put(z(A,u[0]+v+T*2*(_-v),l[0]+v+W*(l[1]-l[0]-2*v)),T*2*_,W*(l[1]-l[0]),Ie.end));if(d){let A=e.index.length;for(let T=A-6;T<A;T+=3){let W=e.index[T+1];e.index[T+1]=e.index[T+2],e.index[T+2]=W}}})}return{W:o,H:n,at:r,solid:i,stock:h}}function Fd(e,t,o){let{a:n,y:r,w:s,tall:a}=e,i=s+o;if(!a)return Array.from({length:t+1},(p,c)=>[n+i*lr(c/t*M0),r+i*Do(c/t*M0)]);let h=Array.from({length:t-5},(p,c)=>[n+i*lr(c/(t-6)*Ko),r+.04+i*Do(c/(t-6)*Ko)]),x=r-a-o;return[...h,h.at(-1),[n-i,x],[n-i,x],[n+i,x],[n+i,x],h[0]]}function G3(e,t,o){let n=k0[t.id],{W:r,H:s,solid:a,stock:i}=Vd(e,t),h=-yl,x=0;n.planks.forEach((w,m)=>{let g=m===n.planks.length-1,d=g?r:x+w,b=.0011*Do(m*2.4+1);i("y",[.004,s],[x,d],[h-b,b],{r:o?.0058:0,id:m+1,edges:[m?Ie.dark:Ie.wood,g?Ie.wood:Ie.dark],rows:4}),x=d});for(let[w,m]of n.straps.entries()){let g=(n.ledges||n.straps)[w];i("a",[.046,r-.046],[g-n.ledge,g+n.ledge],[h-.03,h+.001],{r:o?.009:0,id:8+w,rows:4});let d=[[0,.01806],[.012,.02494],[.04,.02451],[.08,.02107],[.128,.01591],[.162,.01075],[.172,.00903],[.18,.01161],[.1888,.01935],[.1984,.02451],[.2088,.02236],[.2192,.01419],[.2288,.005332],[.2336,688e-6]],b=o?d:d.filter((_,E)=>[0,1,4,6,9,11,13].includes(E));if(e.id=20+w,a([.11,m,-.002],()=>{for(let _=0;_<(o?4:1);_++)e.net(b.length-1,1,(E,k,z,f)=>{let[M,L]=b[f],R=Qr(.0042,L*.45),A=.0062-.0016*M/.23,T=o?[[-L,-.002],[-L+R,A],[0,A+(M>.176?.0036:.0012)],[L-R,A],[L,-.002]][_+z]:[z?L:-L,.005];e.put([M,m+T[0],T[1]],M,T[0],Ie.iron)})}),a([0,m,0],()=>e.turned([0,m,0],[0,1,0],o?[[-.071,0],[-.065,.0105],[-.057,.007],[-.055,.0128],[-.019,.0128],[-.019,.0116],[.019,.0116],[.019,.0128],[.055,.0128],[.057,.007],[.065,.0105],[.071,0]]:[[-.066,0],[-.066,.012],[.066,.012],[.066,0]],Ie.iron,o?8:5)),o)for(let _ of[.046,.118])a([_,m,.004],()=>e.turned([_,m,.004],[0,0,1],[[0,.0088],[.0048,.007],[.007,0]],Ie.iron,7));if(o)for(let _=0;_<5;_++){let E=.105+_*(r-.21)/4;a([E,g,h-.029],()=>e.turned([E,g,h-.029],[0,0,-1],[[0,.008],[.0046,0]],Ie.iron,6))}}let{light:p}=n,c=o?p.tall?30:28:14;for(let[w,m]of[[.001,1],[h-.001,-1]]){e.id=30+m;let g=o?[[0,0],[0,.0175],[.005,.0228],[.0115,.0232],[.0185,.0155],[.026,.0133],[.0315,0]]:[[0,0],[.004,.022],[.022,.02],[.0315,0]],d=0,b=g.map(([z])=>Fd(p,c,z));a([p.a,p.y,w],()=>e.net(g.length-1,b[0].length-1,(z,f,M,L)=>{M||(d=L?d+Cd(g[L][0]-g[L-1][0],g[L][1]-g[L-1][1]):0),e.put([...b[L][M],w+m*g[L][1]],z*(p.tall?1.05:.75),d,Ie.turned)}));let _=Fd(p,c,.001),E=w+m*.003;a([p.a,p.y,w-m*.02],()=>{let z=e.put([p.a,p.y,E],0,0,Ie.pane),f=_.map(([M,L])=>e.put([M,L,E],M-p.a,L-p.y,Ie.pane));for(let M=1;M<f.length;M++)e.index.push(z,f[M-1],f[M])});let k=(z,f,M)=>i(z,f,[M-.0055,M+.0055],m>0?[E-.002,E+.0105]:[E-.0105,E+.002],{r:o?.003:0,id:40,kind:Ie.turned,rows:1,ends:!1});p.tall?(k("y",[p.y-p.tall,p.y+.04+p.w],p.a),k("a",[p.a-p.w,p.a+p.w],p.y+.012)):(k("y",[p.y-p.w,p.y+p.w],p.a),k("a",[p.a-p.w,p.a+p.w],p.y))}let[u,l]=n.hand,v=o&&b1.value;for(let[w,m]of[[.001,1],[h-.001,-1]]){e.id=50;let g=(b,_)=>a(_,()=>S1(v[b],([E,k,z])=>[u+E,l+k,w+m*z],e.put,e.index)),d=(b,_)=>1+(_<.45?(n.ring?.115:.05)*lr((n.ring?4:6)*b):0);if(v?g(n.ring?"rose4":"rose6",[u,l,w+m*.004]):a([u,l,w],()=>e.turned([u,l,w],[0,0,m],o?[[0,.046],[.0034,.046],[.0062,.041],[.008,.029],[.0145,.0212],[.0205,.0195]]:[[0,.046],[.006,.04],[.0205,.019]],Ie.iron,o?20:8,d)),o){let b=l-.118;a([u,b,w],()=>e.turned([u,b,w],[0,0,m],[[0,.026],[.0028,.025],[.004,.021],[.0044,0]],Ie.iron,18,_=>1/Cd(lr(_)/.62,Do(_)/1.25)*1)),a([u,b,w],()=>e.turned([u,b+.006,w+m*.0046],[0,0,m],[[0,.0058],[2e-4,0]],Ie.dark,10)),a([u,b,w],()=>e.net(1,1,(_,E)=>e.put([u+(_-.5)*(.004+.004*(1-E)),b-.013+E*.018,w+m*.0048],0,0,Ie.dark)))}if(e.id=50+qd,v)g("boss",[u,l,w+m*.033]),n.ring?g("ring",[u,l-.04,w+m*.028]):g("lever",[u-.07,l,w+m*.04]);else if(a([u,l,w+m*.019],()=>e.turned([u,l,w+m*.019],[0,0,m],o?[[0,.0165],[.006,.0165],[.0085,.0145],[.0165,.0162],[.0245,.013],[.028,0]]:[[0,.016],[.026,.012],[.028,0]],Ie.iron,o?12:6)),n.ring){let _=o?20:10,E=Array.from({length:_+1},(k,z)=>{let f=z/_*M0+Ko/2;return[u+.046*lr(f),l-.046+.006+.046*Do(f),w+m*(.03-.012*(1-Do(f)))]});a([u,l-.046,w+m*.03],()=>e.cord(E,k=>.0056+.0026*Do(Ko*k)**4,Ie.iron,o?6:4,null,[0,0,1]))}else{let b=o?15:6,_=Array.from({length:b+1},(E,k)=>{let z=k/b,f=ui(0,z-.8)/.2;return[u-.15*Qr(z/.8,1)-.013*Do(f*Ko*.9),l+.01*Do(z*Ko)-.005*z-.016*(1-lr(f*Ko*.9)),w+m*(.034+.01*Do(Qr(1,z*2.2)*Ko/2))]});a([u-.07,l,w+m*.04],()=>e.cord(_,E=>E<.001||E>.999?4e-4:.0118-.0052*E+.0022*Do(Ko*Qr(1,E/.8))**2,Ie.iron,o?8:5,E=>1+.16*lr(2*E),[0,0,1]))}}let S=h-.003,y=l+.064;if(i("a",[r-.315,r-.031],[y-.0085,y+.0085],[S-.0085,S],{r:o?.0022:0,id:60+Gd,kind:Ie.iron,rows:2}),e.id=61,o){a([r-.315,y,h],()=>e.turned([r-.305,y,h],[0,0,-1],[[0,.017],[.0125,.017],[.0155,.013],[.0165,0]],Ie.iron,12));let w=r-.165;a([w,y+.012,h-.008],()=>e.cord([[w,y-.024,h+.002],[w,y-.024,h-.012],[w,y-.016,h-.0185],[w,y+.032,h-.0185],[w,y+.04,h-.012],[w,y+.04,h+.002]],.0048,Ie.iron,6,null,[1,0,0]))}}function U3(e,t,o){let n=k0[t.id],{W:r,solid:s,stock:a}=Vd(e,t),i=-yl,h=n.hand[1]+.064;a("a",[-.055,r+.055],[-.052,-.0015],[-.118,t.side>0?.03:.034],{r:o?.008:.004,id:70,kind:Ie.sill,rows:o?16:6,dip:o?.0085:.006}),o&&(e.id=71,a("y",[h-.038,h+.034],[r-.0275,r-.024],[i-.036,i-.004],{r:.001,id:71,kind:Ie.iron,rows:1}),a("y",[h-.02,h-.009],[r-.04,r-.026],[i-.03,i-.003],{r:.002,id:71,kind:Ie.iron,rows:1}),s([r-.038,h,i-.016],()=>e.cord([[r-.036,h-.014,i-.016],[r-.043,h-.008,i-.016],[r-.046,h+.006,i-.016]],p=>.0045-.0015*p,Ie.iron,5,null,[0,0,1])));let x=wa[t.id];e.shift=p=>p,s1(e,x,t.side,o)}function $d(e,t,o){let n=Es();t(n,e,!0);let r=n.index.length;t(n,e,!1);let s=n.geometry(),a=s.index.array,i=new we(a.slice(0,r),1),h=new we(a.slice(r),1);return s.setIndex(i),s.computeBoundingBox(),s.computeBoundingSphere(),{geometry:s,lod:{near:i,far:null,on:"near",fine:[{error:o,index:h}]}}}var V3=e=>$d(e,G3,.006),$3=e=>$d(e,U3,.006),j3=`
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
${i1}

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

`;function Id(e,t,o,n,r=null,s={}){let a=k0[e.id],[i,h]=Ud(e),x=wa[e.id],p=(S,y,w,m)=>({value:new ot(S,y,w,m)}),c=new Ot({name:o?"door "+e.id+" still":e.paint}),u={uDoorAt:p(e.x[0],e.y[0],e.hinge[1],e.side),uDoorSize:{value:new Me(i,h)},uDoorLight:p(a.light.a,a.light.y,a.light.w,a.light.tall),uDoorHand:p(...a.hand,a.ring?1:0,a.ledge),uDoorStraps:{value:new Me(...a.straps)},uDoorLedges:{value:new Me(...a.ledges||a.straps)},uDoorPale:{value:new j(...a.pale)},uDoorDeep:{value:new j(...a.deep)},uDoorLamp:{value:new j(x.x,x.y,x.z)},uDoorMoves:n,uLanternOn:Rr,uDoorHome:{value:new Le},uWindowSky:{value:null},uSkyShift:{value:0},uSkyNear:{value:0},...s};c.onBeforeCompile=S=>{r&&(r.updateWorldMatrix(!0,!1),u.uDoorHome.value.copy(r.matrixWorld).invert()),Object.assign(S.uniforms,u,{uWoodTile:ft}),S.vertexShader=`attribute vec3 made; attribute float own; uniform vec4 uDoorAt; uniform vec2 uDoorSize; uniform vec4 uDoorHand; uniform vec3 uDoorMoves; varying vec4 vDoor; varying vec3 vDoorP, vDoorN, vDoorEye, vDoorWorld;
vec3 drTurn(vec3 v,float a){ float s=sin(a),c=cos(a); return vec3(c*v.x-s*v.y,s*v.x+c*v.y,v.z); }
`+S.vertexShader.replace("#include <beginnormal_vertex>",`#include <beginnormal_vertex>
      float drPart=own<50.?0.:own<${qd}.?0.:own<${Gd}.?1.:2.;
      float drAngle=drPart<.5?0.:drPart<1.5?uDoorMoves.y*(uDoorHand.z>.5?-.95:.50):uDoorMoves.y*.20;
      if(drPart>.5)objectNormal=drTurn(objectNormal,drAngle);`).replace("#include <begin_vertex>",`#include <begin_vertex>
      vDoorP=vec3(position.xy-uDoorAt.xy,(position.z-uDoorAt.z)*uDoorAt.w);
      if(drPart>.5){ vec2 c=uDoorAt.xy+(drPart<1.5?uDoorHand.xy:vec2(uDoorSize.x-.305,uDoorHand.y+.064)); transformed=vec3(c,0.)+drTurn(transformed-vec3(c,0.),drAngle); }
      vDoor=vec4(made,own-drPart*100.); vDoorN=objectNormal;
      vDoorWorld=(modelMatrix*vec4(transformed,1.)).xyz; vDoorEye=(cameraPosition-vDoorWorld)*mat3(modelMatrix);`),S.fragmentShader=Ar+Dt+Ls+j3+S.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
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
      #include <opaque_fragment>`)},c.customProgramCacheKey=()=>v()+"-doors",Pr(c,.744,"(1.-smoothstep(.45,.95,uDoorMoves.x))*smoothstep(-.030,-.012,vDoorP.z)","(uDoorHome*vec4(vDoorWorld,1.))"),c}function jd(e,t,o,n,r){let s={value:new j},a=V3(t),i=$3(t);e.geometry.dispose(),e.geometry=a.geometry,e.material=Id(t,o,!1,s,n,r);let h=new Re(i.geometry,Id(t,o,!0,s,n,r));h.name="IQ_door_"+t.id;for(let[x,p]of[[e,a.lod],[h,i.lod]])Object.assign(x.userData,{lod:p,houseWarp:!0,keepPainted:!0,basic:x.material,doorMoves:s.value,doorHardware:x!==e}),x.receiveShadow=!0;return e.userData.beside=h,n.add(h),[e,h]}var K3="2cfa7caf",di={value:null},mi=null;function z0(e="./interior/",t=K3){return mi||(mi=(async()=>{let{MeshoptDecoder:o}=await $e(()=>import("./meshopt_decoder.module-4EC74L3S.js"),"the shore's reader"),n=typeof WebAssembly=="object"&&o.supported?o:(await $e(()=>import("./meshopt_decoder_reference.module-4HGMMLP2.js"),"the shore's reader")).MeshoptDecoder,r=await $e(()=>fetch(e+"shore.bin?v="+t).then(s=>{if(!s.ok)throw new Error("shore.bin "+s.status);return s.arrayBuffer()}),"the shore's things");return await n.ready,di.value=Rs(n,r),di.value})().catch(o=>(console.warn("the shore's things stay as they were drawn:",o),null)),mi)}var{sin:Pa,cos:X3,PI:Kd}=Math,Y3={low:{top:.135,half:.918,from:8.1,pitch:.19666},high:{top:.25,half:.757,from:7.67,pitch:.18},x:1.466,thick:.045,gap:.007,set:.028,ground:-.85};function Z3(e,t,o){let r=[[e-.003,0]];if(o>0)for(let s=0;s<=4;s++){let a=s/4*Kd/2;r.push([o-o*Pa(a),o-o*X3(a)])}else r.push([.003,0],[0,.003]);return r.push([0,t-.004],[.004,t],[e-.003,t],[e,t-.003],[e,.003]),r}function Q3(e,t,o,n,r,s,a,i,h,x=6){let p=Z3(r,a,i),c=p.length,u=[];for(let l=0;l<=x;l++){let v=l/x,S=t+(o-t)*v,y=.0024*Pa(Kd*v)+9e-4*Pa(h*3.1)+.0011*(v-.5)*Pa(h*5.3);u.push(p.map(([w,m])=>[S,s-m-y*(1-w/r*.4)-.0012*(w/r)*Pa(h*7.7),-(n-w)]))}for(let l=0;l<x;l++)for(let v=0;v<c;v++){let S=u[l][v],y=u[l][(v+1)%c],w=u[l+1][(v+1)%c],m=u[l+1][v];e.push(S,y,w,S,w,m)}for(let[l,v]of[[u[0],!0],[u[x],!1]])for(let S=1;S<c-1;S++)e.push(...v?[l[0],l[S+1],l[S]]:[l[0],l[S],l[S+1]])}function Oa(e,[t,o,n],[r,s,a]){let i=[t,r],h=[o,s],x=[n,a],p=(u,l,v)=>[i[u],h[l],x[v]],c=[[[0,0,0],[0,1,0],[1,1,0],[1,0,0]],[[0,0,1],[1,0,1],[1,1,1],[0,1,1]],[[0,0,0],[0,0,1],[0,1,1],[0,1,0]],[[1,0,0],[1,1,0],[1,1,1],[1,0,1]],[[0,1,0],[0,1,1],[1,1,1],[1,1,0]],[[0,0,0],[1,0,0],[1,0,1],[0,0,1]]];for(let u of c){let l=u.map(([v,S,y])=>p(v,S,y));e.push(l[0],l[1],l[2],l[0],l[2],l[3])}}function J3(e,t){let o=[0,1,2].map(n=>e.slice(t).reduce((r,s)=>r+s[n],0)/(e.length-t));for(let n=t;n<e.length;n+=3){let[r,s,a]=[e[n],e[n+1],e[n+2]],i=r.map((p,c)=>s[c]-p),h=r.map((p,c)=>a[c]-p);[i[1]*h[2]-i[2]*h[1],i[2]*h[0]-i[0]*h[2],i[0]*h[1]-i[1]*h[0]].reduce((p,c,u)=>p+c*(r[u]+s[u]+a[u]-3*o[u]),0)<0&&(e[n+1]=a,e[n+2]=s)}}function Xd(){let e=[],t=Y3,o=n=>{let r=e.length;n(),J3(e,r)};for(let[n,r]of[["low",t.ground],["high",t.low.top]]){let s=t[n],a=t.x-s.half,i=t.x+s.half,h=s.from+3*s.pitch;for(let l=0;l<3;l++){let v=s.from+l*s.pitch+(l?t.gap/2:0),S=s.from+(l+1)*s.pitch-(l<2?t.gap/2:0);o(()=>Q3(e,a,i,S,S-v,s.top,t.thick,l===2?.017:0,l+(n==="high"?4:0)))}let x=-(h-t.set),p=s.top-t.thick,c=-7.62,u=-t.low.from;o(()=>Oa(e,[a+.012,r,x],[i-.012,p,x+.022]));for(let l of[a+.006,i-.046])n==="low"?o(()=>Oa(e,[l,r,x],[l+.04,p,c])):(o(()=>Oa(e,[l,t.ground,u+.002],[l+.04,p,c])),o(()=>Oa(e,[l,r,x],[l+.04,p,u+.002])));if(n==="low")for(let[l,v]of[[a+.006,t.x-t.high.half+.006],[t.x+t.high.half-.006,i-.006]])o(()=>Oa(e,[l,p,u+.002],[v,s.top-.002,c]))}return e}function Ca(e){let t=Object.entries(e.attributes),o=e.attributes.position?.count||0;if(e.index||o<6||e.groups.length||Object.keys(e.morphAttributes).length||t.some(([,x])=>x.isInterleavedBufferAttribute||x.isInstancedBufferAttribute||x.isGLBufferAttribute||!x.array||x.count!==o))return e;let n=t.map(([,x])=>({bytes:new Uint8Array(x.array.buffer,x.array.byteOffset,x.array.byteLength),size:x.itemSize*x.array.BYTES_PER_ELEMENT})),r=new Int32Array(2**Math.ceil(Math.log2(o*2))).fill(-1),s=r.length-1,a=new(o>65535?Uint32Array:Uint16Array)(o),i=[],h=(x,p)=>{for(let{bytes:c,size:u}of n)for(let l=0,v=x*u,S=p*u;l<u;l++)if(c[v+l]!==c[S+l])return!1;return!0};for(let x=0;x<o;x++){let p=2166136261;for(let{bytes:u,size:l}of n)for(let v=x*l,S=v+l;v<S;v++)p=Math.imul(p^u[v],16777619);let c=(p^p>>>15)&s;for(;r[c]>=0&&!h(x,i[r[c]]);)c=c+1&s;r[c]<0&&(r[c]=i.length,i.push(x)),a[x]=r[c]}if(i.length>o*.9)return e;for(let[x,p]of t){let c=new p.array.constructor(i.length*p.itemSize);i.forEach((u,l)=>c.set(p.array.subarray(u*p.itemSize,(u+1)*p.itemSize),l*p.itemSize)),e.setAttribute(x,new we(c,p.itemSize,p.normalized))}return e.setIndex(new we(a,1)),e}function pi(e,t){let o=new Ve;for(let[n,r]of Object.entries(e.attributes)){let s=r.itemSize,a=new r.array.constructor(t.length*3*s);t.forEach((i,h)=>a.set(r.array.subarray(i*s,(i+3)*s),h*3*s)),o.setAttribute(n,new we(a,s,r.normalized))}return o}function L0(e,t,o,n){let r=new Re(t,o);r.name=n,r.castShadow=e.castShadow,r.receiveShadow=e.receiveShadow,r.userData={...e.userData},r.position.copy(e.position),r.quaternion.copy(e.quaternion),r.scale.copy(e.scale),e.parent.add(r)}function Yd({planks:e,house:t,slab:o,light:n,rear:r}){e.updateWorldMatrix(!0,!1);let s=t.matrixWorld.clone().invert().multiply(e.matrixWorld),a=new j;i(),r&&(x(),h()),Ca(e.geometry);function i(){let p=e.geometry.index?e.geometry.toNonIndexed():e.geometry.clone(),c=p.attributes.position,u=[],l=-1e9,v=1e9;for(let m=0;m<c.count;m+=3){if([0,1,2].every(b=>(a.fromBufferAttribute(c,m+b).applyMatrix4(s),Bl.old(a.x,a.y,a.z))))continue;let g=0,d=0;for(let b=0;b<3;b++)a.fromBufferAttribute(c,m+b).applyMatrix4(s),g+=a.x/3,d+=a.z/3;if(!(g>1.3&&g<3.16&&d>.62&&d<1.56)){u.push(m);continue}for(let b=0;b<3;b++)a.fromBufferAttribute(c,m+b).applyMatrix4(e.matrixWorld),l=Math.max(l,a.y),v=Math.min(v,a.y)}if(l<=-1e8)return;e.geometry.dispose(),e.geometry=pi(p,u),v-=.23;let S=l-v,y=ld(o.w,S,o.d);y.applyMatrix4(new Le().makeBasis(o.x,new j(0,1,0),o.z).setPosition(o.at.x,v+S/2,o.at.z)),y.applyMatrix4(e.matrixWorld.clone().invert());let w=e.material.clone();n(w),cd(w),L0(e,y,w,"IQ_door_step_stone")}function h(){let p=e.geometry.index?e.geometry.toNonIndexed():e.geometry,c=p.attributes.position,u=[],l=-1;for(let w=0;w<c.count;w+=3){let m=0,g=0,d=0;for(let b=0;b<3;b++)a.fromBufferAttribute(c,w+b).applyMatrix4(s),m+=a.x/3,g+=a.y/3,d+=a.z/3;if(m>.45&&m<2.5&&d<-7.62&&d>-8.8&&g<.3&&g>-.95){l<0&&(l=w);continue}u.push(w)}if(l<0)return;let v=Xd(),S=new Ve,y=s.clone().invert();for(let[w,m]of Object.entries(p.attributes)){if(w==="normal")continue;let g=m.itemSize,d=new Float32Array(v.length*g);v.forEach((b,_)=>{if(w==="position")a.set(...b).applyMatrix4(y),d.set([a.x,a.y,a.z],_*3);else for(let E=0;E<g;E++)d[_*g+E]=m.getComponent(l,E)}),S.setAttribute(w,new we(d,g))}S.computeVertexNormals(),e.geometry.dispose(),e.geometry=pi(p,u),L0(e,S,e.material,"IQ_back_steps")}function x(){let p=e.geometry.index?e.geometry.toNonIndexed():e.geometry,c=p.attributes.position,u=[],l=[];for(let w=0;w<c.count;w+=3){let m=0,g=0,d=0,b=1e9;for(let E=0;E<3;E++)a.fromBufferAttribute(c,w+E).applyMatrix4(s),m+=a.x/3,g+=a.y/3,d+=a.z/3,b=Math.min(b,a.y);(m>r.x[0]-.08&&m<r.x[1]+.08&&d>r.hinge[1]-.105&&d<r.hinge[1]+.035&&b>r.y[0]-.025&&g>r.y[0]+.01?l:u).push(w)}if(!l.length)return;let v=pi(p,u),S=pi(p,l);for(let w of[v,S])w.computeBoundingSphere(),w.computeBoundingBox();p!==e.geometry&&p.dispose(),e.geometry.dispose(),e.geometry=v;let y=e.material.clone();y.onBeforeCompile=e.material.onBeforeCompile,y.customProgramCacheKey=e.material.customProgramCacheKey,y.color.multiply(new at(...r.tint)),y.name=e.material.name+"_frame",L0(e,S,y,"IQ_rear_door_frame"),Ca(S)}}function Zd(e,t){let o=e.index,n=e.attributes.position;if(!o)return 0;let r=new Map,s=[],a=new Int32Array(n.count);for(let g=0;g<n.count;g++){let d=[n.getX(g),n.getY(g),n.getZ(g)],b=d.map(_=>Math.round(_*1e4)).join();r.has(b)||(r.set(b,s.length),s.push(d)),a[g]=r.get(b)}let i=s.length,h=(g,d)=>g<d?g*i+d:d*i+g,x=new Map;for(let g=0;g<o.count;g+=3)for(let d=0;d<3;d++){let b=a[o.getX(g+d)],_=a[o.getX(g+(d+1)%3)];b!==_&&x.set(h(b,_),(x.get(h(b,_))||0)+1)}let p=[...x].filter(([,g])=>g===1).map(([g])=>[Math.floor(g/i),g%i]),c=[...new Set(p.flat())],u=new Map;for(let[g,d]of p){let b=s[g],_=s[d].map((z,f)=>z-b[f]),E=Math.hypot(..._);if(E<2*.004)continue;let k=[];for(let z of c){let f=[s[z][0]-b[0],s[z][1]-b[1],s[z][2]-b[2]],M=(f[0]*_[0]+f[1]*_[1]+f[2]*_[2])/E/E;M*E<.004||(1-M)*E<.004||Math.hypot(f[0]-M*_[0],f[1]-M*_[1],f[2]-M*_[2])<.001&&k.push(z)}k.length&&u.set(h(g,d),k)}if(!u.size)return 0;let l=[],v=[...a],S=[],y=g=>s[v[g]],w=g=>{for(let d=0;d<3;d++){let b=g[d],_=g[(d+1)%3],E=g[(d+2)%3],k=y(b),z=y(_),f=u.get(h(v[b],v[_]))||u.get(g.cut?.[d]);if(!f)continue;let M=z.map((I,U)=>I-k[U]),L=M[0]**2+M[1]**2+M[2]**2,R=I=>((s[I][0]-k[0])*M[0]+(s[I][1]-k[1])*M[1]+(s[I][2]-k[2])*M[2])/L,A=f.map(I=>[R(I),I]).filter(([I])=>I>1e-4&&I<1-1e-4).sort((I,U)=>I[0]-U[0]);if(!A.length)continue;let[T,W]=A[A.length>>1],B=n.count+l.length,N=g.cut?.[d]??h(v[b],v[_]);l.push([b,_,T]),v.push(W);let F=[b,B,E],O=[B,_,E];F.cut=[N,void 0,g.cut?.[(d+2)%3]],O.cut=[N,g.cut?.[(d+1)%3],void 0],w(F),w(O);return}S.push(g[0],g[1],g[2])};for(let g=0;g<o.count;g+=3)w([o.getX(g),o.getX(g+1),o.getX(g+2)]);let m=n.count+l.length;for(let[g,d]of Object.entries(e.attributes)){let b=d.itemSize,_=new t(new d.array.constructor(m*b),b,d.normalized);for(let E=0;E<n.count;E++)for(let k=0;k<b;k++)_.setComponent(E,k,d.getComponent(E,k));l.forEach(([E,k,z],f)=>{let M=n.count+f;for(let L=0;L<b;L++)_.setComponent(M,L,g==="position"?s[v[M]][L]:_.getComponent(E,L)*(1-z)+_.getComponent(k,L)*z)}),e.setAttribute(g,_)}return e.setIndex(new t(new(m>65535?Uint32Array:Uint16Array)(S),1)),l.length}function Qd(e){let t=e.index,o=e.attributes.position;if(!t)return 0;let n=new Map,r=Int32Array.from({length:o.count},(p,c)=>c),s=p=>{for(;r[p]!==p;)p=r[p]=r[r[p]];return p};for(let p=0;p<o.count;p++){let c=[o.getX(p),o.getY(p),o.getZ(p)].map(u=>Math.round(u*1e3)).join();n.has(c)?r[s(p)]=s(n.get(c)):n.set(c,p)}for(let p=0;p<t.count;p+=3){let c=s(t.getX(p));r[s(t.getX(p+1))]=c,r[s(t.getX(p+2))]=c}let a=new Map;for(let p=0;p<t.count;p+=3){let c=s(t.getX(p)),u=a.get(c)||a.set(c,{n:0,lo:[1e9,1e9,1e9],hi:[-1e9,-1e9,-1e9]}).get(c);u.n++;for(let l=0;l<3;l++){let v=t.getX(p+l);[o.getX(v),o.getY(v),o.getZ(v)].forEach((S,y)=>{u.lo[y]=Math.min(u.lo[y],S),u.hi[y]=Math.max(u.hi[y],S)})}}let i=p=>{let c=a.get(p),[u,l,v]=c.hi.map((S,y)=>S-c.lo[y]);return c.n<=24&&u<.4&&v<.4&&u>.1&&v>.1&&l>4},h=[];for(let p=0;p<t.count;p+=3)i(s(t.getX(p)))||h.push(t.getX(p),t.getX(p+1),t.getX(p+2));let x=(t.count-h.length)/3;return x&&e.setIndex(new t.constructor(new t.array.constructor(h),1)),x}var Jd={waterLevel:.02,polygon:[[-7.987894694399442,-22.549935341269553],[-7.9771248615490435,-22.70002537855673],[-7.956132778892359,-22.841797932956577],[-7.9154523742137695,-22.997999377431473],[-7.867172068752532,-23.131831141397704],[-7.828849046631001,-23.2164294842829],[-7.75160247476648,-23.35458339250706],[-7.641948295944461,-23.51343848504676],[-7.514208167223112,-23.64982440836896],[-7.336780399498208,-23.79168626844341],[-7.107035874805265,-23.949429633356683],[-7.078409245022858,-23.94180337429376],[-6.99611732992006,-23.680307416175722],[-6.972159842021256,-23.593489317509714],[-6.940715121485183,-23.44358450252468],[-6.92589407647665,-23.26455149443727],[-6.929736836264584,-23.168526754231056],[-6.942886506066648,-23.032273676371776],[-6.973367385879903,-22.868357359752338],[-7.001719549127445,-22.77114103295838],[-7.043137963754038,-22.65590984496234],[-7.0871245666938485,-22.557976906402487],[-7.173073877334716,-22.406881644748765],[-7.240863331073182,-22.306325083134613],[-7.3325329328049635,-22.195155241179748],[-7.388805444456387,-22.138347527698798],[-7.519572131189774,-22.02806122001669],[-7.8229065805350695,-21.796120778863962],[-7.845394800355291,-21.80435338801289],[-7.94134316677993,-22.177827766216243],[-7.9742718719461765,-22.335138472207138],[-7.987497899897865,-22.462030493944205]],center:[-7.456798273348511,-22.890403912711033]};var T0={center:[-1.7501424551010132,3.8930039405822754,-4.386573791503906],lit_srgb:[231,212,193],shade_srgb:[65,69,61],source_median_srgb:[241,236,227],changed_foot_faces:[0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31,32,33,34,35,36,37,38,39,40,41,42,43,44,45,46,47,48,49,50,51,52,53,54,55,56,57,58,59,60,61,62,63,64,65,66,67,68,69,70,71,72,73,74,75,76,77,78,79,80,81,82,83,84,85,86,87,88,89,90,91,92,93,94,95,96,97,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,114,115,116,117,118,119,120,121,122,123,124,125,126,127,128,129,130,131,132,133,134,135,136,137,138,139,140,141,142,143,144,145,146,147,148,149,150,151,152,153,154,155,156,157,158,159,160,161,162,163,164,165,166,167,168,169,2908,2909,2910,2911,2912,2913,2914,2915,2916,2917,2918,2919,2920,2921,2922,2923,2924,2925,2926,2927,2928,2929,2930,2931,2932,2933,2934,2935,2936,2937,2938,2939,2940,4063,4067,4068,4072,4073,4077,4223,4224,4225,4226,4227,4229,4230,4231,4234,4235,4236,4414,4415,19439,19440,19441],weathered_corners:[-4.984452296074341,-.7439188854702072,7.915547703925659,7.7821],texture_source:"reference/textures/facade/whole-house-oil-v171.png",rear_shade_srgb:[124,119,103],front_lit_srgb:[222,190,165],side_texture_strength:.22};var hi={materials:{WEB_HM_home_window_4:{reflection:.94,blur:1},WEB_HM_home_window_18:{reflection:1.02,blur:.92},WEB_HM_home_window_19:{reflection:.52,blur:1.25,interior:0},WEB_HM_home_window_20:{reflection:1.05,blur:.8,interior:0,frontDaylight:1,frontGlazing:1,sideCurtains:0},WEB_HM_home_window_21:{reflection:1.05,blur:.8,interior:0,frontDaylight:1,frontGlazing:1,sideCurtains:0},WEB_HM_home_window_22:{reflection:1.05,blur:.8,interior:0,roomVariation:.045,blindOpening:0,frontDaylight:1,frontGlazing:1,sideCurtains:0},WEB_HM_home_window_23:{reflection:1.05,blur:.8,interior:0,roomVariation:.045,blindOpening:0,frontDaylight:1,frontGlazing:1,sideCurtains:0},WEB_HM_home_window_24:{reflection:1.05,blur:1,frontGlazing:1,frontDaylight:0,interior:0,blindOpening:0,sideCurtains:0,roomVariation:0,lift:.6},WEB_HM_home_window_25:{reflection:.84,blur:1.45},WEB_HM_home_window_32:{reflection:1.05,blur:.8,interior:0,roomVariation:.045,blindOpening:0,frontDaylight:1,frontGlazing:1,sideCurtains:0},WEB_HM_home_window_33:{reflection:1.05,blur:.8,interior:0,roomVariation:.045,blindOpening:0,frontDaylight:1,frontGlazing:1,sideCurtains:0},WEB_HM_home_window_34:{reflection:1.05,blur:.8,interior:0,roomVariation:.045,blindOpening:0,frontDaylight:1,frontGlazing:1,sideCurtains:0},WEB_HM_home_window_35:{reflection:1.05,blur:.8,interior:.94,roomVariation:-.025,blindOpening:0,frontDaylight:1,frontGlazing:1,sideCurtains:1},WEB_HM_home_window_36:{reflection:1.05,blur:.8,interior:.94,roomVariation:.045,blindOpening:0,frontDaylight:1,frontGlazing:1,sideCurtains:1}},views:{original:{label:"Front upper left \u2014 closed curtains",eye:[1.3976149559020996,5.089506149291992,2.7602779865264893],target:[-.7384145855903625,5.089506149291992,.9640572667121887],fov:50},gathered:{label:"Front upper middle \u2014 closed curtains",eye:[4.105578891932964,5.188506126403809,-.45997825264930725],target:[1.969549410045147,5.188506126403809,-2.256199389696121],fov:50},closed:{label:"Front upper right \u2014 closed curtains",eye:[6.437035083770752,5.152506351470947,-3.2324986457824707],target:[4.3010053634643555,5.152506351470947,-5.028719902038574],fov:50},cafe:{label:"Front lower left \u2014 parted curtains",eye:[1.4343006610870361,3.1015024185180664,2.7166526317596436],target:[-.7017291188240051,3.1015024185180664,.9204317927360535],fov:50},swept:{label:"Front lower right \u2014 parted curtains",eye:[6.428346157073975,3.058502435684204,-3.2221665382385254],target:[4.292316436767578,3.058502435684204,-5.018387317657471],fov:50},roller:{label:"Rear upper left \u2014 roller",eye:[-8.710698127746582,5.148006439208984,-7.430671691894531],target:[-6.3545379638671875,5.148006439208984,-5.449339389801025],fov:50},roman:{label:"Rear upper right \u2014 roman",eye:[-5.94320011138916,5.148006439208984,-10.721724510192871],target:[-3.587040424346924,5.148006439208984,-8.740392684936523],fov:50},privacy:{label:"Small side window \u2014 privacy",eye:[-5.303554058074951,5.439507007598877,3.4764301776885986],target:[-4.0807085037231445,5.439507007598877,2.022246837615967],fov:50},attic:{label:"Attic window \u2014 centered",eye:[4.003900057220459,7.463011093139649,-11.229307524108886],target:[2.372250324630737,7.463011093139649,-9.288982740783691],fov:50}}};var cr={points:[[-5.089419841766357,-7.194624722003937],[-5.43648081715508,-7.290950428933904],[-5.748990816535627,-7.428363466648519],[-6.038466831910721,-7.593168058219567],[-6.316425855283091,-7.771668426718831],[-6.558851281868285,-8.02407998877454],[-6.7608025342595734,-8.366365001993307],[-6.978364302466784,-8.68938999367238],[-7.22227557895765,-8.97978026500778]],width:.48,door_shift_local_x:-.7634999960743412,moved_vertices:1336};var le={about:"The Blender names the viewer depends on, by the role each plays. main.js reads them as M.* and carries no name of its own; tests/world-manifest.test.mjs checks every entry against web/island_world.glb, so a rename in Blender fails a test instead of the look.",nodes:{island:"WEB_island",meadow:"WEB_meadow",meadowTable:"WEB_meadow_table",house:"WEB_HM_home",tree:"WEB_HM_tree_og",water:"WEB_water"},materials:{housePaintRetint:"WEB_HM_home_paint_8",houseRearDoor:"WEB_HM_home_paint_9",houseRoofBoards:"WEB_HM_home_paint_0",houseRoofEdgeTrim:"WEB_HM_home_paint_39",houseEavesFront:"WEB_HM_home_paint_26",houseSillFlowers:"WEB_HM_home_garden_37",doorStep:"WEB_HM_home_garden_27",chimneyFlue:"WEB_HM_home_paint_17",pier:"WEB_HM_shore_paint_1",boat:"WEB_HM_shore_paint_0",rope:"WEB_HM_shore_paint_2",ground:"WEB_island_mat",roofPaint1:"WEB_HM_home_paint_1",roofPaint2:"WEB_HM_home_paint_2"},pictures:{oak:"aged-oak",timber:"oil_EaveTimber"},prefixes:{housePart:"WEB_HM_home_",houseWindow:"WEB_HM_home_window_",housePlaster:"WEB_HM_home_plaster_",houseGarden:"WEB_HM_home_garden_",houseFlashing:"WEB_HM_home_flashing_",houseChimney:"WEB_HM_home_chimney_"},substrings:{house:"home",bench:"HM_bench",clothes:"clothes",bark:"IllustratedBark",leaf:"IllustratedLeaf",oil:"_Oil",petal:"petal"},optional:{about:"roles a world file may lack, the viewer handling both: the shipped crown's leaf cards leave the core with blender/scripts/remove_old_crown.py (V288; the grown tree's atlas is then web/tree-leaf-atlas.*)",substrings:["leaf"]}};var vi=new URLSearchParams(location.search).has("embed")&&window.parent!==window,ep=[],tp=e=>{ep.push(e)},op=!1,np=()=>{op=!0},Et=e=>{for(let t of ep)t(e);vi&&!op&&window.parent.postMessage({isola:"v1",...e},location.origin)},a5={opening:!1};function rp(e,t,o){return new Promise(n=>{let r=null,s=!1,a=()=>{clearTimeout(i),removeEventListener("message",h),n(r)},i=setTimeout(()=>{s||a()},2500);function h(x){x.origin!==location.origin||!x.data||(x.data.isola==="ack"?(s=!0,a5.opening=!!x.data.opening):x.data.isola==="go"&&(x.data.world instanceof Blob&&(r=x.data.world),a()))}addEventListener("message",h),Et({type:"hello",glb:e,build:t,bytes:o})})}var A0="isola-back",s5=10*6e4,ap=()=>{try{return globalThis.sessionStorage}catch{return null}},R0=e=>Math.round(e*1e4)/1e4,xi=(e,t)=>Array.isArray(e)&&e.length===t&&e.every(Number.isFinite);function sp(e,t=ap(),o=Date.now()){if(!xi(e?.eye,3)||!xi([e.yaw,e.pitch],2))return!1;try{return t.setItem(A0,JSON.stringify({...e,eye:e.eye.map(R0),yaw:R0(e.yaw),pitch:R0(e.pitch),t:o})),!0}catch{return!1}}function ip(e=ap(),t=Date.now()){let o=null;try{o=JSON.parse(e.getItem(A0)),e.removeItem(A0)}catch{return null}return o&&xi(o.eye,3)&&xi([o.yaw,o.pitch],2)&&t-o.t>=0&&t-o.t<s5?{eye:o.eye,yaw:o.yaw,pitch:o.pitch,hour:Number.isFinite(o.hour)?o.hour:0,inside:!!o.inside,bench:!!o.bench}:null}function lp({camera:e,fly:t,free:o}){let n=null;return{step(){if(!o())return;let r=e.position;n||={eye:[0,0,0]},n.eye[0]=r.x,n.eye[1]=r.y,n.eye[2]=r.z,n.yaw=t.yaw,n.pitch=t.pitch,n.inside=!!globalThis.HOUSE_WALK?.within},get last(){return n}}}async function cp(e,{lookat:t,house:o,hours:n,stall:r=60,second:s=1e3}){let a=!1,i,h,x=async()=>{if(e.inside&&(await o.load(),a||o.state!=="ready"))return!1;let[c,u,l]=e.eye,v=Math.cos(e.pitch);if(t(c,u,l,c-Math.sin(e.yaw)*v,u+Math.sin(e.pitch),l-Math.cos(e.yaw)*v),e.hour){let S=await n();if(a)return!0;S?.set(e.hour)}return!0},p=new Promise(c=>{i=Ps(r,()=>c(!1),s);let u=-1;h=setInterval(()=>{o.progress!==u&&(u=o.progress,i.heard())},s/4)});try{return await Promise.race([x(),p])}catch(c){return console.warn("not back where one was",c),!1}finally{a=!0,clearInterval(h),i.end()}}function fp(e){let t=e.geometry,{position:o,uv:n}=t.attributes;if(n?.count!==288||o.count!==n.count)return null;let r=Array.from({length:32},()=>new j),s=new Uint8Array(32),a=new j,i=new we(new Float32Array(n.count*3),3);for(let v=0;v<n.count;v++){let S=Math.round(31*n.getX(v));if(S<0||S>31)return null;n.getY(v)<.99&&(r[S].add(a.fromBufferAttribute(o,v).applyMatrix4(e.matrixWorld)),s[S]++)}if(s.some(v=>v!==8))return null;let h=new j(.006,0,.06),x=new Float32Array(32),p=new j,c=0,u=0,l=0;for(let v=0;v<r.length;v++){let S=Math.max(0,(v-2)/29),y=4*S*(1-S);r[v].multiplyScalar(1/s[v]).addScaledVector(h,fo.smoothstep(S,.9,1)),v&&(a.subVectors(r[v],r[v-1]),x[v]=x[v-1]+a.length(),a.normalize(),p.addScaledVector(a,S-u),c+=a.y*(y-l)),u=S,l=y}if(Math.abs(c)<.01)return null;for(let v=0;v<n.count;v++){let S=Math.round(31*n.getX(v));i.setXYZ(v,Math.max(0,(S-2)/29),x[S],n.getY(v))}return t.setAttribute("cord",i),{eye:r[2],sag:p.divideScalar(c),tie:h}}var up=`
  vLay=cord;
  float t=cord.x;
  vec3 shift=cross(spin,uEye-uBoatC)+vec3(0.,uBoatHeave,0.);
  if(t==0.) rB+=cross(spin,rB)+vec3(0.,uBoatHeave,0.);
  else {
    rB+=shift*(1.-t)+uTie*smoothstep(.9,1.,t);
    rB.y+=4.*t*(1.-t)*dot(uSag,shift);
  }
`,mp=`
  {
    float lay=vLay.y*30.-3.*vLay.z, k=fwidth(lay), st=abs(fract(lay)-.5)*2., w=max(.03,1.2*k), far_=smoothstep(.22,.60,k);
    float wrap=1.-smoothstep(.018,.048,min(vLay.x,1.-vLay.x)), fine=1.-smoothstep(.09,.4,fwidth(vLay.y)*88.);
    float yarn=.5+.25*sin(vLay.y*611.+vLay.z*37.)+.25*sin(vLay.y*283.-vLay.z*61.);
    vec3 cord_=mix(vec3(.215,.132,.064),vec3(.370,.250,.135),.8*smoothstep(.52-w,.52+w,st+.10*(yarn-.5)))*(.90+.20*mix(.5,yarn,fine));
    cord_=mix(cord_,vec3(.052,.031,.022),.9*(1.-smoothstep(.10,.10+w,st)));
    outgoingLight=mix(cord_,vec3(.225,.143,.074),far_);
    outgoingLight*=1.-wrap*(.32+.27*fine*sin(6.2831853*88.*vLay.y));
  }
`;var dp="textureGrad(uWoodTile,at,clamp(dFdx(g),-px,px)*s,clamp(dFdy(g),-px,px)*s)";if(!Dt.includes(dp))throw new Error("shore-wood: the read in wood-brush.js has changed");var pp=Dt.replace(dp,()=>"textureLod(uWoodTile,at,log2(max(1.,px*.76*float(textureSize(uWoodTile,0).x))))");var{sin:fr,cos:gi,PI:Fa,abs:ho,min:vt,max:rt,hypot:Ia,floor:B0,sign:i5}=Math,Ke=(e,t,o)=>new j(e,t,o),hp={c:[-7.45679827,-22.89040391],axis:[.3278029,-.94474613]},l5=1,c5=2,vp=3,f5=4,xp=5,u5=6,gp=7,yp=8,wp=9,bp=10,m5=11,d5=[[[.026,-.117],[.125,-.1072],[.226,-.106],[.32,-.1045],[.402,-.074],[.464,-.012],[.4985,.1]],[[.026,-.117],[.123,-.1065],[.221,-.105],[.313,-.1015],[.3925,-.071],[.4535,-.011],[.4862,.1016]],[[.026,-.113],[.1175,-.102],[.21,-.099],[.2965,-.0905],[.3695,-.0555],[.424,.0035],[.458,.1075]],[[.025,-.1025],[.1075,-.09],[.192,-.0855],[.269,-.07],[.332,-.031],[.378,.0255],[.412,.118]],[[.025,-.087],[.0955,-.0715],[.1675,-.0595],[.231,-.034],[.2785,.0105],[.311,.067],[.346,.136]],[[.028,-.06],[.0775,-.0365],[.127,-.01],[.163,.027],[.19,.0675],[.214,.11],[.25,.1635]]],p5={1:[[.985,-.054],[1.046,-.024],[1.098,.016],[1.143,.064],[1.18,.118],[1.211,.18],[1.238,.262]],"-1":[[-1,-.054],[-1.062,-.026],[-1.114,.008],[-1.16,.05],[-1.202,.098],[-1.236,.15],[-1.274,.215]]},Jr=e=>e<=0?0:e>=12?13:e+.5,h5=[-1,...Array.from({length:11},(e,t)=>(t-5)*.19),1],Sp=(e,t,o,n,r)=>t+.5*r*(o-e+r*(2*e-5*t+4*o-n+r*(3*(t-o)+n-e))),Ga=(e,t)=>{if(e<0){let n=Ga(0,t),r=Ga(1,t);return n.map((s,a)=>2*s-r[a])}if(e>12){let n=Ga(12,t),r=Ga(11,t);return n.map((s,a)=>2*s-r[a])}if(e===0||e===12){let n=p5[e?1:-1][t];return[n[0],.0175,n[1]]}let o=d5[ho(e-6)][t];return[h5[e],o[0],o[1]]},v5=Array.from({length:7},(e,t)=>Array.from({length:15},(o,n)=>Ga(n-1,t))),Bo=(e,t)=>{let o=vt(12.99999,rt(0,t*13)),n=vt(11,rt(0,o<1.5?0:B0(o-.5))),r=Jr(n),s=Jr(n+1),a=s-r,i=(o-r)/a,h=v5[e],x=(p,c)=>{let u=p?Jr(p)-Jr(p-1):1.5,l=p<12?Jr(p+1)-Jr(p):1.5,v=(h[p+1][c]-h[p][c])/u,S=(h[p+2][c]-h[p+1][c])/l;return(v*l+S*u)/(u+l)};return[0,1,2].map(p=>{let c=h[n+1][p],u=h[n+2][p],l=x(n,p)*a,v=x(n+1,p)*a,S=i*i,y=S*i;return(2*y-3*S+1)*c+(y-2*S+i)*l+(3*S-2*y)*u+(y-S)*v})},x5=(e,t)=>e<0?Bo(0,t).map((o,n)=>2*o-Bo(1,t)[n]):e>6?Bo(6,t).map((o,n)=>2*o-Bo(5,t)[n]):Bo(e,t),yn=(e,t)=>{let o=vt(5,B0(t)),n=t-o,r=[-1,0,1,2].map(s=>x5(o+s,e));return[0,1,2].map(s=>Sp(r[0][s],r[1][s],r[2][s],r[3][s],n))},Ua=(e,t)=>{let n=yn(rt(0,e-.004),t),r=yn(vt(1,e+.004),t),s=yn(e,rt(0,t-.05)),a=yn(e,vt(6,t+.05)),i=Ke(r[0]-n[0],r[2]-n[2],r[1]-n[1]);return Ke(a[0]-s[0],a[2]-s[2],a[1]-s[1]).cross(i).normalize().multiplyScalar(-1)},D0=e=>{let t=0,o=1;for(let n=0;n<24;n++){let r=(t+o)/2;Bo(4,r)[0]<e?t=r:o=r}return(t+o)/2},ur=.027,yi=(e,t,o=ur)=>{let n=yn(e,t),r=Ua(e,t);return Ke(n[0]-r.x*o,n[2]-r.y*o,rt(.004,n[1]-r.z*o))},qa=e=>{let t=0,o=1;for(let n=0;n<24;n++){let r=(t+o)/2;Bo(6,r)[0]<e?t=r:o=r}return Bo(6,(t+o)/2)},xt={x:.48,w:.05,y:.058,t:.0175},_p=[[-.84,.055,.87,.15],[-.8,-.118,.89,-.07]],Ep=xt.y+xt.t+.018;function Mp(e=!1){let{put:t,index:o,mesh:n}=Dr(Ke(1,1,1),e,900),[r,s]=hp.c,[a,i]=hp.axis,h=(m,g)=>g?Ke(m.x*a-m.z*i,m.y,m.x*i+m.z*a):Ke(r+m.x*a-m.z*i,.02+m.y,s+m.x*i+m.z*a),x=(m,g,d,b,_)=>_?o.push(m,d,g,m,b,d):o.push(m,g,d,m,d,b),p=(m,g)=>m*20+g,c=(m,g,d=0)=>{let b=rt(0,vt(1,(qa(rt(-1.2,vt(1.2,m)))[2]-g)/.2)),_=g<xt.y-.01?.3*rt(0,1-rt(0,ho(ho(m)-xt.x)-xt.w)/.07):0,E=.26*rt(0,vt(1,(ho(m)-.8)/.25));return rt(.25,1-.38*b-_-E*(.4+.6*b))},u=e?26:46,l=.0062;for(let m of[1,-1])for(let g=0;g<6;g++)for(let d of[0,1]){let b=e?[0,.5,1]:[0,.33,.67,1],_=[],E=d?[...b.map(k=>[k,-ur-l*.8*(1-k),0]),[1,-ur-l*.8,1]]:[[0,-.001,1],[0,l-.0014,1],...b.map(k=>[k+(k?0:.02),l*(1-k),0])];for(let[k,z,f]of E){let M=[];for(let L=0;L<=u;L++){let R=L/u,A=R,T=vt(6,g+k),W=yn(A,T),B=Ua(A,T),N=vt(1,vt(A,1-A)*14),F=d?z:z*N,O=Ke(W[0]+B.x*F,W[2]+B.y*F,rt(d?.003:0,W[1]+B.z*F)),I=Ke(0,1,0).addScaledVector(B,-B.y).normalize(),U=d?f?I.clone():B.clone().multiplyScalar(-1):f?I.clone().multiplyScalar(-1).addScaledVector(B,.35):B.clone();U.normalize(),O.z*=m,U.z*=m;let $=W[0],H=(k-.5)*2,D=Ia(...Bo(g+1,A).map((C,V)=>C-Bo(g,A)[V]))/2;M.push(t(h(O),h(U,1),[$,H*D,f?1:0,p(d?c5:l5,g+(m<0?6:0))],[D,1,1.2,d?c($,W[2])*(f?.62:1):f?.5:1]))}_.push(M)}for(let k=0;k+1<_.length;k++){if(!d&&k===1)continue;let z=d&&k===_.length-2?m>0:m>0!=!!d;for(let f=0;f<u;f++)x(_[k][f],_[k+1][f],_[k+1][f+1],_[k][f+1],z)}}function v(m,g,d,b,_,{r:E=.004,caps:k=[1,1],shade:z=()=>1,h:f=null}={}){let M=e?1:2,L=4*(M+1),R=[],A=[];for(let O=0;O<=g;O++)A.push(d(O/g));let T=0,W=A.map(([O,I],U)=>{let $=A[rt(0,U-1)][0],H=A[vt(g,U+1)][0],D=H.clone().sub($).normalize(),C=I.clone().addScaledVector(D,-I.dot(D)).normalize();return[O,D,C,D.clone().cross(C)]}),B=A.reduce((O,I,U)=>O+(U?I[0].distanceTo(A[U-1][0]):0),0),N=(O,I)=>{let[U,$,H,D]=W[O],[C,V]=f?f(O/g):[b,_],ee=[],ae=vt(E,C*.8,V*.8),X=I?ae*.45:0;for(let ne=0;ne<4;ne++)for(let J=0;J<=M;J++){let oe=(ne+J/M)*Fa/2,he=[1,-1,-1,1][ne],Z=[1,1,-1,-1][ne],te=gi(oe),Y=fr(oe),Q=he*(C-ae-X)+te*ae,se=Z*(V-ae-X)+Y*ae,de=U.clone().addScaledVector(H,Q).addScaledVector(D,se),ve=H.clone().multiplyScalar(te).addScaledVector(D,Y).addScaledVector($,I*.8).normalize();ee.push(t(h(de),h(ve,1),[T-B/2,Q,se,m],[C,V,B/2,z(de,ve)]))}return ee},F=vt(.0035,B/g*.3);for(let O=0;O<=g;O++)if(O&&(T+=A[O][0].distanceTo(A[O-1][0])),O===0&&k[0])R.push(N(0,-1)),W[0][0]=W[0][0].clone().addScaledVector(W[0][1],F),R.push(N(0,0));else if(O===g&&k[1]){let I=W[g][0].clone();W[g][0]=I.clone().addScaledVector(W[g][1],-F),R.push(N(g,0)),W[g][0]=I,R.push(N(g,1))}else R.push(N(O,0));for(let O=0;O+1<R.length;O++)for(let I=0;I<L;I++)x(R[O][I],R[O][(I+1)%L],R[O+1][(I+1)%L],R[O+1][I]);for(let O of[0,1])if(k[O]){let I=R[O?R.length-1:0],[U,$]=W[O?g:0],H=$.clone().multiplyScalar(O?1:-1),D=t(h(U),h(H,1),[(O?1:-1)*B/2,0,0,m],[b,_,B/2,z(U,H)]);for(let C=0;C<L;C++)O?o.push(D,I[C],I[(C+1)%L]):o.push(D,I[(C+1)%L],I[C])}}let S=Ke(0,0,1),y=Ke(0,1,0);{let m=[[-1.293,.292],[-1.288,.24],[-1.27,.18],[-1.236,.092],[-1.18,.008],[-1.1,-.048],[-1,-.084],[-.86,-.112],[-.66,-.138],[-.44,-.158],[-.22,-.172],[0,-.178],[.22,-.172],[.44,-.158],[.66,-.138],[.84,-.114],[.96,-.092],[1.052,-.052],[1.128,.012],[1.194,.102],[1.24,.19],[1.272,.27],[1.29,.335],[1.3,.392]],g=m.length-1,d=E=>{let k=vt(g-1e-6,E*g),z=B0(k),f=k-z,M=R=>m[rt(0,vt(g,R))];return[0,1].map(R=>Sp(M(z-1)[R],M(z)[R],M(z+1)[R],M(z+2)[R],f))},b=E=>.026+.012*rt(0,vt(1,(ho(E)-.8)/.3)),_=E=>{let k=d(rt(0,E-.01)),z=d(vt(1,E+.01)),f=Ia(z[0]-k[0],z[1]-k[1]);return[-(z[1]-k[1])/f,(z[0]-k[0])/f]};v(p(gp,0),e?40:70,E=>{let k=d(E),z=_(E),f=b(k[0]);return[Ke(k[0]+z[0]*f,k[1]+z[1]*f,0),S]},.0175,.03,{r:.006,h:E=>[.0175+.002*rt(0,ho(E-.5)*2-.93)/.07,b(d(E)[0])]});for(let E of[1,-1])v(p(gp,E>0?1:2),9,k=>{let z=E>0?1:0,f=k*5.9+.05,M=yn(z,f);return[Ke(M[0]-E*(.04-.006*k),M[2]+.012*(1-k),0),S]},.023,.016,{r:.004,shade:k=>c(k.x,k.y)})}[-.855,-.665,-.475,-.285,-.095,.095,.285,.475,.665,.855].forEach((m,g)=>{let d=D0(m);v(p(vp,g),e?18:30,b=>{let _=b*2-1,E=ho(_)*5.88,k=yi(d,E,ur+.0085);if(E<.9){let z=yi(d,.9,ur+.0085);k.y=rt(k.y,z.y)}return k.z*=i5(_)||1,ho(_)<.02&&(k.z=0),[k,Ke(1,0,0)]},.0115,.0062,{r:.003,caps:[0,0],shade:b=>c(b.x,b.y)})}),[[0,.83],[.106,.7],[-.106,.69],[.212,.47],[-.212,.48]].forEach(([m,g],d)=>{let b=_=>-.0585+.078*_*_+.002*fr(d*2.1);v(p(f5,d),e?6:12,_=>{let E=(_*2-1)*g;return[Ke(E+.008*fr(d*3),b(E),m*(1-.1*(E/g)**2)),S]},.048,.0065,{r:.0035,shade:(_,E)=>c(_.x,_.y+.03)*(E.y<-.3?.5:1)*(1-.22*rt(0,(ho(_.z)-.2)/.06))})});for(let m of[1,-1])v(p(vp,m>0?10:11),e?10:18,g=>{let d=(g*2-1)*.74,b=D0(d),_=3,E=6;for(let z=0;z<18;z++){let f=(_+E)/2;yn(b,f)[2]<.029?_=f:E=f}let k=yi(b,_,ur+.021);return k.y=.029,k.z*=m,[k,y]},.0125,.0065,{r:.003,shade:g=>c(g.x,g.y)});for(let m of[1,-1]){let g=D0(m*xt.x),d=4,b=6;for(let E=0;E<18;E++){let k=(d+b)/2;yn(g,k)[2]<xt.y?d=k:b=k}let _=yi(g,d,ur+.004).z;v(p(yp,m>0?1:0),12,E=>[Ke(m*xt.x,xt.y+.003*gi((E-.5)*Fa),(E*2-1)*_),Ke(1,0,0)],xt.w,xt.t,{r:.006,shade:(E,k)=>(k.y<-.3?.42:1)*(1-.34*rt(0,(ho(E.z)-.28)/.13))});for(let E of[1,-1]){let k=qa(m*xt.x);v(p(yp,2+(m>0?2:0)+(E>0?1:0)),6,z=>{let f=z*Fa/2,M=k[2]-xt.y-.012;return[Ke(m*xt.x,xt.y+xt.t+.004+M*(1-gi(f))*.92,E*(_-.004-.07*(1-fr(f))+.01*z)),Ke(1,0,0)]},.0095,.009,{r:.003,h:z=>[.0095,.007+.009*fr(z*Fa)],shade:()=>.86})}}for(let m of[1,-1]){let g=(d,b,_)=>{let E=d,k=Bo(6,E),z=Ua(E,5.9),f=Ia(z.x,z.z)||1,M=Ke(z.x/f,0,z.z/f);return Ke(k[0]+M.x*b,k[2]+_,rt(.012,k[1]+M.z*b)*m)};v(p(xp,m>0?0:1),e?30:54,d=>{let b=Ua(d,5.9),_=Ia(b.x,b.z)||1;return[g(d,-.0145,.0275),Ke(b.x/_,.12,m*b.z/_)]},.0295,.0265,{r:.007,shade:(d,b)=>{let _=b.z*m<-.3;return b.y<-.4?.5:_?.74:1}}),v(p(u5,m>0?0:1),e?30:54,d=>{let b=Ua(d,5.8),_=Ia(b.x,b.z)||1;return[g(d,.0065,-.0165),Ke(0,1,0).addScaledVector(Ke(b.x/_,0,m*b.z/_),-.12)]},.0125,.0085,{r:.006,shade:(d,b)=>b.y<-.4?.72:1})}for(let[m,g,d]of[[1,.945,1.225],[-1,.93,1.262]]){let b=e?5:9,_=e?4:8,E=f=>rt(.003,qa(m*f)[1]-.03),k=(f,M)=>qa(m*f)[2]+.03+.008*(1-M*M),z=[];for(let f=0;f<=b;f++){let M=g+(d-g)*f/b,L=[];for(let R=0;R<=_;R++){let A=R/_*2-1,T=f===0?.035*(1-A*A):.035*(1-A*A)*(1-f/b)**2;L.push(t(h(Ke(m*(M+T),k(M,A),A*E(M))),h(Ke(0,1,.06*A).normalize(),1),[m*(M+T),A*E(M),0,p(wp,m>0?0:1)],[E(M),1,1.3,1-.3*rt(0,ho(A)-.72)/.28]))}z.push(L)}for(let f=0;f<b;f++)for(let M=0;M<_;M++)x(z[f][M],z[f][M+1],z[f+1][M+1],z[f+1][M],m<0);v(p(wp,m>0?2:3),e?6:12,f=>{let M=f*2-1;return[Ke(m*(g+.035*(1-M*M)),k(g,M)-.01,M*(E(g)+.006)),y]},.0125,.007,{r:.004,shade:(f,M)=>M.y<-.3?.5:.95})}for(let m of[1,-1]){let d=qa(.15),b=d[2]+.054,_=m*(d[1]-.016);v(p(xp,m>0?2:3),4,k=>[Ke(.15+(k-.5)*.17,b+.0045,_),S],.023,.0085,{r:.005});let E=k=>{let z=(k-.5)*1.36*Fa;return Ke(.15+.024*fr(z)*(1+.1*ho(k-.5)*2),b+.052-.03*gi(z),_)};v(p(bp,0),e?9:16,k=>[E(k),S],.0052,.0046,{r:.0044}),v(p(bp,1),2,k=>[Ke(.15,b+.008+.016*k,_),S],.0064,.0064,{r:.006})}return _p.forEach(([m,g,d,b],_)=>v(p(m5,_),e?9:22,E=>[Ke(m+(d-m)*E,Ep+.002*fr(E*3.1),g+(b-g)*E),S],.015,.015,{r:.0145,shade:(E,k)=>k.y<-.5?.55:1,h:E=>{let k=rt(0,vt(1,(E-.7)/.13)),z=k*k*(3-2*k),f=rt(0,(E-.965)/.035);return[(.0125+.0025*vt(1,E/.08))*(1-z)+.05*z*(1-.22*f*f),.015*(1-z)+.0052*z]}})),n()}var gn=e=>{let t=String(+e.toFixed(5));return e<0?"("+(/\./.test(t)?t:t+".")+")":/\./.test(t)?t:t+"."},g5=[.17,-.92],kp=pp+`
uniform float uBoatLow, uBoatNone;
float halfBreadth(float x){ float q=max(0.,1.-x*x/1.5876); return .4985*pow(q,.8); }

float shadeInBoat(vec3 at,float kind){
  vec2 lean=vec2(${g5.map(gn)}), wave=.0050*(vec2(bnNoise(at.xz*17.),bnNoise(at.zx*15.+7.))-.5)+.0024*(vec2(bnNoise(at.xz*61.+3.),bnNoise(at.zx*57.+11.))-.5), p=at.xz+wave; float in_=-1.;
  float top=.150+.070*at.x*at.x, up=top-at.y; if(up>.012&&kind!=1.&&kind!=5.&&kind!=9.){ vec2 q=p-lean*up; in_=max(in_,q.y-(halfBreadth(q.x)-.046)); }
  up=${gn(xt.y+xt.t)}-at.y; if(up>.030&&kind!=1.){ vec2 q=p-lean*up; in_=max(in_,min(${gn(xt.w)}-abs(abs(q.x)-${gn(xt.x)}),halfBreadth(q.x)-abs(q.y))); }
  up=.150+.110*at.x*at.x-at.y; if(up>.030&&kind!=1.&&kind!=5.&&kind!=9.){ vec2 q=p-lean*up; float w=q.y/max(.05,halfBreadth(q.x)); in_=max(in_,abs(q.x)-.935-.035*(1.-w*w)); }
  up=${gn(Ep)}-at.y; if(up>.006&&kind!=11.&&kind!=1.){ vec2 q=p-lean*up;
    ${_p.map(([e,t,o,n])=>`{ float f=(q.x-(${gn(e)}))/${gn(o-e)}; if(f>.0&&f<1.) in_=max(in_,mix(.0135,.049,smoothstep(.70,.83,f))-abs(q.y-(${gn(t)})-(${gn(n-t)})*f)); }`).join(`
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
`;var Xe={c:{value:new j(0,.02,0)},axis:{value:new Me(1,0)},level:{value:.02},heave:{value:0},roll:{value:0},pitch:{value:0},ready:!1};function zp(e,t={value:.02}){Xe.level=t,e.then(o=>{Xe.c.value.set(o.center[0],.02,o.center[1]);let n=0,r=[1,0];for(let s of o.polygon)for(let a of o.polygon){let i=a[0]-s[0],h=a[1]-s[1],x=i*i+h*h;x>n&&(n=x,r=[i,h])}Xe.axis.value.set(r[0],r[1]).normalize(),Xe.ready=!0}).catch(()=>{})}var ea=e=>2*Math.PI/e;function Lp(e,t=Xe.level.value){Xe.heave.value=t-.02+.02*Math.sin(e*ea(4.3))+.008*Math.sin(e*ea(3.1)+1.3),Xe.roll.value=.021*Math.sin(e*ea(4.7)+.7)+.009*Math.sin(e*ea(3.3)),Xe.pitch.value=.012*Math.sin(e*ea(3.9)+2)+.005*Math.sin(e*ea(5)+.4)}function Tp(e,t,o){t.updateWorldMatrix(!0,!1);let n=o&&fp(t),r={value:t.matrixWorld.clone().invert()},s=e.onBeforeCompile;e.onBeforeCompile=a=>{s&&s.call(e,a),Object.assign(a.uniforms,{uBoatC:Xe.c,uBoatAxis:Xe.axis,uBoatHeave:Xe.heave,uBoatRoll:Xe.roll,uBoatPitch:Xe.pitch,uBoatInv:r}),n&&Object.assign(a.uniforms,{uEye:{value:n.eye},uSag:{value:n.sag},uTie:{value:n.tie}}),o||Object.assign(a.uniforms,{uBoatSea:Xe.level,uWoodTile:ft,uBoatLow:Tn,uBoatNone:Lt});let i=n?"varying vec3 vLay;":o?"":"varying vec4 vHull, vOak, vOakHalf; varying vec3 vPlank;";a.vertexShader=i+(n?"attribute vec3 cord; uniform vec3 uEye,uSag,uTie;":o?"":"attribute vec4 oak, oakHalf; uniform float uBoatSea;")+`uniform vec3 uBoatC; uniform vec2 uBoatAxis; uniform float uBoatHeave, uBoatRoll, uBoatPitch; uniform mat4 uBoatInv;
`+a.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
      {
        vec3 wpB = (modelMatrix * vec4(transformed, 1.0)).xyz;
        vec3 rB = wpB - uBoatC;
        vec2 across=vec2(-uBoatAxis.y,uBoatAxis.x);
        vec3 spin=vec3(uBoatRoll*uBoatAxis+uBoatPitch*across,0.).xzy;
        ${n?up:o?`
          rB+=(cross(spin,rB)+vec3(0.,uBoatHeave,0.))*(1.-smoothstep(.9,2.4,length(rB.xz)));`:`
          vHull.xy=vec2(dot(rB.xz,uBoatAxis),dot(rB.xz,across));
          vHull.w=rB.y; vOak=oak; vOakHalf=oakHalf;
          { vec3 nB=mat3(modelMatrix)*normal; vPlank=vec3(dot(nB.xz,uBoatAxis),nB.y,dot(nB.xz,across)); }
          rB+=cross(spin,rB)+vec3(0.,uBoatHeave,0.);
          vHull.z=rB.y+uBoatC.y-uBoatSea;
          transformedNormal+=cross(mat3(viewMatrix)*spin,transformedNormal);`}
        transformed = (uBoatInv * vec4(rB + uBoatC, 1.0)).xyz;
      }`),a.fragmentShader=i+(o?"":Br+kp)+a.fragmentShader.replace("#include <opaque_fragment>",(n?mp:o?"":"outgoingLight=boatPaint(vOak,vOakHalf,vHull,normalize(vPlank));")+`
#include <opaque_fragment>`)},e.customProgramCacheKey=()=>"boat-worn-"+(n?"mooring":o?"rope":"hull-brushed")}var{sin:wn,cos:wi,PI:y5,abs:bi,min:w5,max:b5}=Math,Kt=(e,t,o)=>new j(e,t,o),H0=y5*2,oo={s:[-2.735,2.7],t:.446,top:.342,thick:.058},Xo={t:.335,w:.083,y:[.118,.283]},Pt={t:.372,w:.078,y:[.34,.418]},Yo={r:.086,top:.876,foot:-1.25},Zo={r:.097,top:.868,tie:.735},N0={s:.092,t:.052,foot:-1.15},so={s:.128,w:.04,y:[.04,.116],t:.7},In={s:-2.894,w:.146,t:.392,top:.186},Ap=200,Si=150,W0=100,S5=()=>{let e=[],[t,o]=oo.s,n=29,r=t,s=Array.from({length:n},(h,x)=>.15+.062*An(x+3)),a=Array.from({length:n-1},(h,x)=>.007+.01*An(x+71)),i=(o-t-a.reduce((h,x)=>h+x,0))/s.reduce((h,x)=>h+x,0);return s.forEach((h,x)=>{e.push({s:r+h*i/2,w:h*i/2,k:x}),r+=h*i+(a[x]||0)}),e};function Dp(e=!1){let{piece:t,bolt:o,put:n,index:r,mesh:s}=Dr(Kt(1,1,1),e,Ap),[a,i]=nt.centre,[h,x]=nt.axis,p=Kt(h,0,x),c=Kt(-x,0,h),u=Kt(0,1,0),l=(d,b,_)=>Kt(a+h*d-x*b,_,i+x*d+h*b),v=1;for(let d of[-1,1])t(v++,l(oo.s[0]+.035,d*Xo.t,(Xo.y[0]+Xo.y[1])/2),l(oo.s[1]-.04,d*Xo.t,(Xo.y[0]+Xo.y[1])/2),u,(Xo.y[1]-Xo.y[0])/2,Xo.w,{rows:14,r:.012,dark:(b,_)=>b>.02?.62:_*d>0?.8:.92});v=10;for(let{s:d,w:b,k:_}of S5()){let E=f=>An(_*7+f)-.5,k=oo.top-oo.thick/2+.004*E(1),z=oo.t;t(v++,l(d+.006*E(2),-z+.02*E(3),k+.003*E(4)),l(d-.006*E(2),z+.02*E(5),k-.003*E(4)),p,b,oo.thick/2,{rows:6,r:.009,dark:(f,M,L,R)=>bi(L)>z-.014?.5:(bi(R)>.5?.5:1)*(M>0?.55:1)})}v=50;for(let d of[-1,1]){let b=d<0?.42:-.36,_=(Pt.y[0]+Pt.y[1])/2;for(let[E,k]of[[oo.s[0]-.012,b-.004],[b+.004,oo.s[1]+.012]]){let z=An(v*3)-.5;t(v++,l(E,d*Pt.t+.006*z,_),l(k,d*Pt.t-.006*z,_+.003*z),c,Pt.w,(Pt.y[1]-Pt.y[0])/2,{rows:16,r:.013,dark:(M,L)=>L>.01?.66:1});let f=Math.round((k-E)/.85);for(let M=0;M<f;M++)o(l(E+(k-E)*(M+.5)/f+.05*(An(v*5+M)-.5),d*Pt.t,Pt.y[1]-6e-4),u,v*9+M-450)}}v=60;for(let d of[-1,1])for(let b of[-1,1])t(v++,l(d*nt.end[0],b*nt.end[1],N0.foot),l(d*nt.end[0],b*nt.end[1],Xo.y[0]+.004),p,N0.s,N0.t,{rows:6,r:.012,dark:(_,E,k)=>k>.52?.62:1});for(let d of[-1,1])t(v++,l(d*so.s,-so.t-.012*d,(so.y[0]+so.y[1])/2),l(d*so.s,so.t-.01*d,(so.y[0]+so.y[1])/2),p,so.w,(so.y[1]-so.y[0])/2,{rows:9,r:.01,dark:(b,_,E)=>bi(E)<.44?.52:1});let S=60;for(let d of[-1,1])for(let b of[-1,1])o(l(d*(so.s+so.w-4e-4),b*nt.middle,.078),p.clone().multiplyScalar(d),S++);v=66,t(v++,l(oo.s[0]+.023,-.417,.112),l(oo.s[0]+.023,.417,.112),u,.171,.02,{rows:4,r:.006,dark:d=>d>.15?.5:d<-.02?.7:.88}),t(v++,l(In.s,-In.t,In.top-.12),l(In.s-.008,In.t-.012,In.top-.124),p,In.w,.12,{rows:4,r:.01,wear:1.1,dark:(d,b)=>d>In.w-.03?.56:b>.02?.74:1}),v=W0;let y=[[.01,-.006],[-.008,.01]];[-1,1].forEach((d,b)=>t(v++,l(0,d*nt.middle,Yo.foot),l(y[b][0],d*nt.middle+y[b][1],Yo.top-.02*b),p,Yo.r,Yo.r,{round:!0,taper:.045,rows:14,r:.014,dark:(_,E,k)=>{let z=(Yo.foot+Yo.top)/2+k;return z<.42&&z>.1&&E*d<0?.74:1}}));let[w,m]=nt.mooring;t(v++,l(w,m,Yo.foot),l(w-.004,m+.006,Zo.top),p,Zo.r,Zo.r,{round:!0,taper:.03,rows:14,r:.016,dark:(d,b,_)=>{let E=(Yo.foot+Zo.top)/2+_;return bi(E-Zo.tie+.03)<.075?.66:1}});let g=di.value?.[e?"hitch_light":"hitch"];if(g){let{pos:d,made:b,index:_,seams:E}=g,k=d.length/3,z=new Float32Array(k*3),f=Kt(0,0,0),M=Kt(0,0,0),L=Kt(0,0,0),R=Kt(0,0,0);for(let T=0;T<_.length;T+=3){let[W,B,N]=[_[T],_[T+1],_[T+2]];f.fromArray(d,W*3),M.fromArray(d,B*3).sub(f),L.fromArray(d,N*3).sub(f),R.crossVectors(M,L);for(let F of[W,B,N])for(let O=0;O<3;O++)z[F*3+O]+=R.getComponent(O)}for(let T=0;T<E.length;T+=2)for(let W=0;W<3;W++){let B=z[E[T]*3+W]+z[E[T+1]*3+W];z[E[T]*3+W]=z[E[T+1]*3+W]=B}let A=[];for(let T=0;T<k;T++){let[W,B,N]=[d[T*3],d[T*3+1],d[T*3+2]],[F,O,I]=[z[T*3],z[T*3+1],z[T*3+2]];A.push(n(l(w+W,m+N,B),Kt(h*F-x*I,O,x*F+h*I),[b[T*3],b[T*3+1],0,Si],[.0135,.0135,1,b[T*3+2]]))}for(let T=0;T<_.length;T++)r.push(A[_[T]]);return s()}{let b=e?40:76,_=e?5:8,E=Zo.r*.985+.0135*.82,k=2.62,z=Math.atan2(.48-m,2.645-w),f=[],M=0,L=null,R=null;for(let W=0;W<=b;W++){let B=W/b,N=z-B*k*H0,F=Kt(w+wi(N)*(E+.004*wn(B*40)),m+wn(N)*(E+.004*wn(B*40)),Zo.tie-.003-B*k*.0135*1.92+.004*wn(N*2+1));f.push(F)}{let W=f[b],B=z-k*H0,N=Kt(wi(B),wn(B),0),F=Kt(wn(B),-wi(B),0);for(let O=1;O<=10;O++){let I=O/10;f.push(W.clone().addScaledVector(N,.016*wn(I*2.4)).addScaledVector(F,.04*wn(I*1.6)).add(Kt(0,0,-.19*I*(.45+.55*I))))}}let A=[];f.forEach((W,B)=>{let N=l(W.x,W.y,W.z),F=f[w5(B+1,f.length-1)],O=f[b5(B-1,0)],I=l(F.x,F.y,F.z).sub(l(O.x,O.y,O.z)).normalize(),U=Kt(0,0,0);R=(R||u.clone()).addScaledVector(I,-(R||u).dot(I)).normalize(),U.crossVectors(I,R),L&&(M+=N.distanceTo(L)),L=N;let $=B===f.length-1,H=B>f.length-3?1.22:1;for(let D=0;D<_;D++){let C=D/_*H0,V=R.clone().multiplyScalar(wi(C)).addScaledVector(U,wn(C));A.push(n(N.clone().addScaledVector(V,.0135*($?.55:H)),V,[M,C,0,Si],[.0135,.0135,1,B<b?.86:1]))}});for(let W=0;W+1<f.length;W++)for(let B=0;B<_;B++){let N=A[W*_+B],F=A[W*_+(B+1)%_],O=A[(W+1)*_+B],I=A[(W+1)*_+(B+1)%_];r.push(N,F,O,F,I,O)}let T=(f.length-1)*_;for(let W=1;W+1<_;W++)r.push(A[T],A[T+W+1],A[T+W])}return s()}var Rp=[.04,-.92],_5=`
uniform sampler2D uWoodTile; uniform float uPierLow, uPierNone, uPierHour;

float shadeOnBoards(vec2 q,float y){
  const vec2 lean=vec2(${Rp[0]},${Rp[1].toFixed(3)}); q+=.007*(vec2(bnNoise(q*13.),bnNoise(q.yx*11.+5.))-.5)+.003*(vec2(bnNoise(q*47.),bnNoise(q.yx*43.+5.))-.5);
  float up=${Pt.y[1].toFixed(3)}-y,in_=-1.; if(up>.010) in_=min(q.y-(${(Pt.t-Pt.w).toFixed(4)}+lean.y*up),${(Pt.t-Pt.w).toFixed(4)}-q.y);

  vec2 a=q-vec2(0.,${nt.middle}); float t=clamp(dot(a,lean)/dot(lean,lean),0.,max(0.,${(Yo.top-.02).toFixed(3)}-y)); if(q.y<${nt.middle}) in_=max(in_,${Yo.r}-length(a-lean*t));
  a=q-vec2(${nt.mooring}); t=clamp(dot(a,lean)/dot(lean,lean),0.,max(0.,${Zo.top.toFixed(3)}-y)); if(q.y<${nt.mooring[1]}) in_=max(in_,${Zo.r}+.012*step(abs(t-${(Zo.tie-oo.top-.03).toFixed(3)}),.05)-length(a-lean*t));
  return in_;
}
vec3 pierWood(vec4 o,vec4 h,vec3 n,vec3 at,float sea){
  float id=floor(o.w+.5),px=max(length(dFdx(o.xyz)),length(dFdy(o.xyz))),near=1.-smoothstep(.0012,.0060,px),fine=1.-smoothstep(.0025,.0090,px),soft=max(.0008,.6*px),shade=mix(.42,1.,smoothstep(.2,1.,h.w));
  if(id>${Ap-.5}){
    float a=o.z,rust=smoothstep(.52,.58,bnNoise(vec2(cos(a),sin(a))*o.y*150.+id*7.)),rim=smoothstep(.0190,.0200,o.y)*(1.-smoothstep(.0205,.0225,o.y));
    vec3 c=mix(vec3(.088,.070,.054),vec3(.104,.062,.036),rust)*(1.30-.40*smoothstep(.0,.020,o.y)); c=mix(c,vec3(.300,.215,.150),.6*near*smoothstep(.80,.86,dot(normalize(n),normalize(vec3(.62,.64,.45))))*step(o.y,.0180)); return c*(1.-.66*rim);
  }
  if(id>${Si-.5}&&id<${Si+.5}){
    float lay=(o.x*150.+o.y*3.)/6.2832+.34*bnNoise(vec2(o.x*21.,o.y*2.)),k=fwidth(lay),st=abs(fract(lay)-.5)*2.,far=smoothstep(.22,.60,k),w=max(.03,1.2*k),yarn=bnNoise(vec2(lay*9.+o.y*4.,o.y*7.-o.x*60.));
    float cleft=1.-smoothstep(.10,.10+w,st), back=smoothstep(.52-w,.52+w,st+.13*(yarn-.5)); vec3 c=vec3(.215,.132,.064)*(.84+.32*yarn); c=mix(c,vec3(.370,.250,.135)*(.88+.26*yarn),back*.8); c=mix(c,vec3(.052,.031,.022),cleft*.9);
    return mix(c,vec3(.225,.143,.074),far)*shade;
  }
  bool round_=id>${W0-.5}&&id<${W0+9.5}, plank=id>9.5&&id<49.5, kerb=id>49.5&&id<59.5;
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
`;function Bp(e,t){let o=e.onBeforeCompile;e.onBeforeCompile=n=>{o.call(e,n),Object.assign(n.uniforms,{uPierSea:t,uWoodTile:ft,uPierLow:Tn,uPierNone:Lt,uPierHour:Lr}),n.vertexShader=`attribute vec4 oak, oakHalf; varying vec4 vOak, vOakHalf;
`+n.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vOak=oak; vOakHalf=oakHalf;`),n.fragmentShader=`uniform float uPierSea; varying vec4 vOak, vOakHalf;
`+v1+Br+_5+n.fragmentShader.replace("#include <opaque_fragment>",`outgoingLight=pierWood(vOak,vOakHalf,vSceneNormal,vSceneWorld,uPierSea);
#include <opaque_fragment>`)},e.customProgramCacheKey=()=>"pier-cut-planes"}function Hp(e,t){let{geometry:o}=e,{position:n,normal:r}=o.attributes;e.updateWorldMatrix(!0,!1);let s=e.matrixWorld.elements;if(Math.abs(s[1])+Math.abs(s[9])+Math.abs(s[4])+Math.abs(s[6])>.001||s[5]<=0)return;let a=1.538,i=.31,h=a+i,x=0;for(let p=0;p<n.count;p++){let c=n.getY(p)*s[5]+s[13];if(c>h||c<a-.002)continue;let u=n.getX(p)*s[0]+n.getZ(p)*s[8]+s[12],l=n.getX(p)*s[2]+n.getZ(p)*s[10]+s[14],v=a-t(u,l)+.045;if(!(v<=0||v>.61)){if(n.setY(p,n.getY(p)-v*(h-c)/(i*s[5])),r){let S=r.getX(p),y=r.getY(p)/(1+v/i),w=r.getZ(p),m=1/Math.max(1e-4,Math.sqrt(S*S+y*y+w*w));r.setXYZ(p,S*m,y*m,w*m)}x++}}return x&&(n.needsUpdate=!0,r&&(r.needsUpdate=!0),o.boundingBox=null,o.computeBoundingSphere()),x}function Wp(e,t,o,n,r,s){let a=e.position,i=e._root3q,h=n.elements,x=a.array,p=i.array;if(!(x instanceof Int16Array&&a.normalized&&p instanceof Int16Array))return()=>null;let c=a.isInterleavedBufferAttribute?a.data.stride:a.itemSize,u=a.offset||0,l=o.x/32767,v=o.y/32767,S=o.z/32767,y=h[0]/32767,w=h[5]/32767,m=h[10]/32767,g=r<=2.04?[2.04]:[1,4,8];function d(b,_,E,k,z,f,M){for(let L=b;L<_;L++){let R=t[L],A=t[L+1];if(R===A)continue;let T=p[R*4+3]*(8/32767);if(!T)continue;let W=h[12]+p[R*4]*y,B=h[13]+p[R*4+1]*w,N=h[14]+p[R*4+2]*m,F=(p[4*R]+32768>>11)*32+(p[4*R+2]+32768>>11),O=E[F];if(!O){O=new Float64Array(2+g.length*4);for(let ee=0;ee<O.length;ee+=2)O[ee]=1/0,O[ee+1]=-1/0;E[F]=O,O.number=k.push(O)-1}M[L-b]=O.number,z[0]=Math.min(z[0],W),z[2]=Math.min(z[2],N),f[0]=Math.max(f[0],W),f[2]=Math.max(f[2],N);let I=0,U=0,$=0,H=0,D=0,C=0;for(let ee=R*c+u,ae=A*c+u;ee<ae;ee+=c){let X=x[ee],ne=x[ee+2];I=Math.min(I,X),U=Math.max(U,X),$=Math.min($,ne),H=Math.max(H,ne);let J=x[ee+1];D=Math.min(D,J),C=Math.max(C,J)}let V=v*Math.min(1,T);O[0]=Math.min(O[0],B+D*V),O[1]=Math.max(O[1],B+C*V);for(let ee=0;ee<g.length;ee++){let ae=Math.min(T,g[ee]),X=2+ee*4;O[X]=Math.min(O[X],W+I*l*ae),O[X+1]=Math.max(O[X+1],W+U*l*ae),O[X+2]=Math.min(O[X+2],N+$*S*ae),O[X+3]=Math.max(O[X+3],N+H*S*ae)}}}return(b,_)=>{let E=[],k=g.map(()=>[]),z=[1/0,0,1/0],f=[-1/0,0,-1/0],M=new Uint16Array(_-b);d(b,_,[],E,z,f,M);for(let L of E)for(let R=0;R<g.length;R++){let A=new et,T=2+R*4;A.min.set(L[T]-.39,L[0]-.19,L[T+2]-.39),A.max.set(L[T+1]+.39,L[1]+.02,L[T+3]+.39),k[R].push(A)}return{min:z,max:f,groups:k,knobs:s,tileOf:M}}}var Np=e=>/^WEB_island_mat$|^WEB_HM_shore_/.test(e.material.name)||/^path_|step_stone$/.test(e.name),Op={path_shale:.08,path_grass:.07,rod_fittings:.08},Va=[],ta=new _o;function Pp(e){return Va.length=0,e.traverse(t=>{t.isMesh&&(Op[t.name]||t.userData.within)&&Va.push(t)}),Va}function O0(e,t,o){let n=e.geometry;return n.boundingSphere||n.computeBoundingSphere(),ta.copy(n.boundingSphere).applyMatrix4(e.matrixWorld),e.userData.within?Math.hypot(ta.center.x-t.x,ta.center.z-t.z)-ta.radius>e.userData.within:ta.center.distanceTo(t)-ta.radius>Op[e.name]*o}function Cp(e,t,o,n=()=>null,r=()=>[],s=null,a=()=>null,i=()=>null){let h=new Le,x=new It,p=[],c=new Le,u=new It,l=new j,v=new Me,S=0,y=[];function w(f,M,L,R){let A=y[S-1]||={at:new Le().makeScale(0,0,0),look:null,block:null,bank:null,n:0};return M&&A.look&&A.at.equals(f)&&A.block===L&&A.bank===R&&(!L||L.solid)||(A.n++,A.at.copy(f),A.look=M,A.block=L,A.bank=R),A.n}let m=Gs(new Le),g=new Map;function d(f,M){if(!f||!M)return f||M||null;let L=g.get(M);return(!L||L.bank!==f)&&g.set(M,L={bank:f,hides:R=>f.hides(R)||M.hides(R)}),L}function b(){for(;p.length;)p.pop().isolaOccluded=!1}function _(f,M=!1){if(s)for(let L of s.bodies)L.mesh.isolaRanges=!M&&f>0&&L.shown?.[f-1]||null;for(let L of t)L.mesh.isolaRanges=f>0&&L.runs?.[f-1]?.live?L.runs[f-1]:null}let E=e.onBeforeRender,k=e.onAfterShadows,z=e.onAfterRender;return e.onBeforeRender=function(f,M,L){E.apply(this,arguments),S++;let R=o.bladeView!==!1&&!o.lodRangeOff&&L.isPerspectiveCamera&&!L.isArrayCamera;R&&x.setFromProjectionMatrix(h.multiplyMatrices(L.projectionMatrix,L.matrixWorldInverse));let A=R&&o.houseHides!==!1?n(L):null,T=R&&o.bankHides!==!1?i(L):null,W=d(T,A),B=o.bankBodies!==!1&&T?.things||null,N=R&&s?a(L):null,F=w(h,R,A,T);for(let U of t){let{mesh:$,c:H,width:D}=U;if(!H.cells)continue;let C=(U.runs||=[])[S-1]||={starts:new Int32Array(H.cells.first.length),counts:new Int32Array(H.cells.first.length),count:0,live:!1};if(C.live=!o.lodRangeOff,!C.live||!$.visible||$.isolaOccluded)continue;let V=H.cells.groups[D];(C.sight!==F||C.boxes!==V||C.culled!==$.frustumCulled||!nu(C.pass,U.pass))&&(ru(U,V,R&&$.frustumCulled?x:null,$.frustumCulled?W:null,C),C.sight=F,C.boxes=V,C.culled=$.frustumCulled,C.pass=U.pass),!C.count&&R&&$.frustumCulled&&($.isolaOccluded=!0,p.push($))}let O=null;if(s)for(let U of s.bodies){let{mesh:$}=U,H=U.shown||=[];R&&U.frame&&U.frame!==O&&(O=U.frame,u.setFromProjectionMatrix(c.copy(U.frame).invert().premultiply(h)),f?.getDrawingBufferSize&&o.roomLevels!==!1?(l.setFromMatrixPosition(L.matrixWorld).applyMatrix4(U.frame),l.grain=su.px/(.5*L.projectionMatrix.elements[5]*f.getDrawingBufferSize(v).y)):l.grain=0),R&&$.userData.early&&$.visible&&$.onBeforeRender(f,M,L);let D=R&&o.bodyRuns!==!1&&$.visible&&!$.isolaOccluded?s.pass(U,S-1,U.frame?u:x,U.indoors?N:d(U.frame||Np($)?null:B,U.house&&A?.solid?o.houseSelf===!1?null:A.self||null:A),U.frame?l:null,N||A&&!A.solid?0:F):null;H[S-1]=D,D&&!D.count&&($.isolaOccluded=!0,p.push($))}if(R&&Va.length&&f?.getDrawingBufferSize&&o.faint!==!1){l.setFromMatrixPosition(L.matrixWorld);let U=.5*Math.abs(L.projectionMatrix.elements[5])*(f.getRenderTarget()?.height||f.getDrawingBufferSize(v).y);for(let $ of Va)$.visible&&!$.isolaOccluded&&O0($,l,U)&&($.isolaOccluded=!0,p.push($))}let I=d(B,A?.solid?A:null);if(I)for(let{mesh:U,drift:$}of r())(I===A||!Np(U))&&U.visible&&!U.isolaOccluded&&U.geometry.boundingBox&&I.hides(m.local(U,$))&&(U.isolaOccluded=!0,p.push(U));_(S,!0)},e.onAfterShadows=function(){b(),_(S),k&&k.apply(this,arguments)},e.onAfterRender=function(){z&&z.apply(this,arguments),S=Math.max(0,S-1),_(S)},()=>{b(),S=0,_(0)}}var E5=e=>e!==0&&(e&1)===0,Fp=(e,t)=>e?t?Math.max(2,e&-2):e|1:0,Ip=(e,t,o)=>(e===4||e===6)&&t.length===(e-2)*3&&o.startsWith(t.join()+",");function qp(e,t,o,n,r,s){if(e.getY(t+o-1)===e.getY(t)&&e.getX(t+o-1)===e.getX(t))return 0;let a=n+Math.min(e.getY(t),e.getY(t+1))*s.y-r;if(!(a>.05&&a<.8))return 0;for(let i=t;i<t+2;i++)e.setY(i,e.getY(i)-(a+.02)/s.y);return a}function Gp(e,t,o,n,r){let s=1/0,a=-1/0;for(let h=t;h<t+o;h++){let x=e.getY(h);x<s&&(s=x),x>a&&(a=x)}let i=n+s*r;return i>.03&&i<1&&(a-s)*r>.02?i+.02:0}function Up(e,t,o,n,r){if(!(n>.05&&n<1))return 0;let s=1/0,a=-1/0;for(let i=t;i<t+o;i++){let h=e.getY(i);h<s&&(s=h),h>a&&(a=h)}if(n+s*r>.06||(a-s)*r<.02)return 0;for(let i=t;i<t+o;i++)e.setY(i,e.getY(i)+n/r);return n}function Vp(e,t,o){let n=r=>Math.max(-32767,Math.min(32767,Math.round(r)));for(let r=0;r<t.length;r++){let s=3*(t[r]+o[r]-2),a=s+3,i=s-6,h=s-3,x=0,p=0;for(let u=0;u<3;u++){let l=e[s+u]+e[a+u]-e[i+u]-e[h+u],v=e[a+u]-e[s+u];x+=l*l/4,p+=v*v}let c=Math.min(.8,.9*Math.sqrt(p)/Math.max(1,Math.sqrt(x)));for(let u=0;u<3;u++){let l=(e[s+u]+e[a+u])/2,v=l+c*(l-(e[i+u]+e[h+u])/2),S=.03*(e[a+u]-e[s+u]);e[s+u]=n(v-S),e[a+u]=n(v+S)}}}var M5=.27,k5=.23,P0=.22;function $p(e,t,o,n){let r=0,s=[0,0,0,0];for(let a=o;a<n;){if(!E5(t[a*4+3])){a++;continue}let i=a*3;a+=8;let h=0,x=0,p=!1,c=0,u=0,l=0,v=0,S=0,y=0;for(let b=0;b<4;b++){let _=i+b*6,E=e[_+3]-e[_],k=e[_+4]-e[_+1],z=e[_+5]-e[_+2],f=(e[_]+e[_+3])/2,M=(e[_+1]+e[_+4])/2,L=(e[_+2]+e[_+5])/2;s[b]=Math.sqrt(E*E+k*k+z*z),s[b]>x&&(x=s[b]),b&&(h+=Math.sqrt((f-v)**2+(M-S)**2+(L-y)**2),E*c+k*u+z*l<0&&(p=!0)),c=E,u=k,l=z,v=f,S=M,y=L}if(!h||!p&&x<=M5*h&&s[3]<=P0*1.6*x)continue;r++;let w=Math.min(1,k5*h/x),m=0,g=0,d=0;for(let b=0;b<4;b++){let _=i+b*6,E=(e[_+3]-e[_])*m+(e[_+4]-e[_+1])*g+(e[_+5]-e[_+2])*d<0?-1:1,k=E*.5*w*(b===3&&s[3]>P0*x?P0*x/s[3]:1);for(let z=0;z<3;z++){let f=(e[_+z]+e[_+z+3])/2,M=k*(e[_+z+3]-e[_+z]);e[_+z]=Math.round(f-M),e[_+z+3]=Math.round(f+M)}m=e[_+3]-e[_],g=e[_+4]-e[_+1],d=e[_+5]-e[_+2]}}return r}async function jp(e,t,o,n){let r=new Uint32Array(e.count+1),s=new Uint16Array(e.count),a=0;for(let i=0;i<e.count;i++){i&&!(i&16383)&&await n();let h=e.getX(i);r[i+1]=r[i]+h,s[i]=Math.round(t.getX(i)*65535),(!o||s[i]<32768||s[i]===65535)&&(a+=h)}return{fileStart:r,bph:s,capacity:a}}async function Kp(e,t,o,n,r=!1){let s=e.position,a=e.color,i=e._height4;if(Object.keys(e).length!==3||!s?.normalized||!a?.normalized||!i?.normalized||s.itemSize!==3||a.itemSize!==3||i.itemSize!==4||s.data?.stride!==4||a.data?.stride!==4||s.offset||a.offset||i.isInterleavedBufferAttribute||s.count!==a.count||s.count!==i.count||!(s.array instanceof Int16Array&&a.array instanceof Uint8Array&&i.array instanceof Uint8Array))return null;let h=s.array,x=a.array,p=i.array,c=t.length-1,u=t[c],l=r||u===s.count,v=l?h:new Int16Array(3*u),S=l?x:new Uint8Array(4*u);function y(w,m){let g=3*t[w],d=4*t[w];for(let b=w;b<m;b++){let _=4*t[b+1];for(let E=4*o[b];d<_;E+=4)v[g++]=h[E],v[g++]=h[E+1],v[g++]=h[E+2],S[d++]=x[E],S[d++]=x[E+1],S[d++]=x[E+2],S[d++]=p[E]}}for(let w=0;w<c;w+=8192)w&&await n(),y(w,Math.min(w+8192,c));return{position:new we(v.subarray(0,3*u),3,!0),paint(w,m,g){let d=new kf(S.subarray(4*m,4*g),4);w.setAttribute("color",new ga(d,3,0,!0)),w.setAttribute("_height4",new ga(d,1,3,!0))}}}var z5=2.823529411764706,L5=2,T5=130,C0=e=>(e=Math.imul(e^e>>>15,739982445),e=Math.imul(e^e>>>12,695872825),((e^e>>>15)>>>0)/4294967296);function Xp(e,t,o=0,n=65536){let{nb:r,cnt:s,pat:a,root:i,phase:h,pos:x,hf:p,col:c}=e,u=new Uint32Array(r+1),l=new Map,v=new Map;for(let b=0;b<r;b++)u[b+1]=u[b]+s[b];let S=b=>a[b]*16+s[b],y=(b,_)=>(b+512)*1024+_+512,w=b=>[i[b*3]*1,i[b*3+2]*.68];for(let b=0;b<r;b++)if(h[b]<t){let[_,E]=w(b),k=y(Math.floor(_/256),Math.floor(E/256)),z=l.get(k);z||l.set(k,z=[]),z.push(b),z=v.get(S(b)),z||v.set(S(b),z=[]),z.push(b)}let m=new Float32Array(r);for(let b=0;b<r;b++)if(h[b]<t){let _=255;for(let E=u[b];E<u[b+1];E++)_=Math.min(_,p[E*4]);m[b]=_*z5}let g=(b,_,E)=>{let k=i[b*3+1]*.033,z=Math.floor(_/256),f=Math.floor(E/256),M=0,L=0;for(let R=z-1;R<=z+1;R++)for(let A=f-1;A<=f+1;A++)for(let T of l.get(y(R,A))||[]){if(m[T]>600)continue;let W=i[T*3]*1-_,B=i[T*3+2]*.68-E,N=1/(W*W+B*B+900);M+=N*(i[T*3+1]*.033-m[T]),L+=N}return L?k-M/L:0},d=0;for(let b=0;b<r;b++){if(h[b]<t||h[b]>=n)continue;let[_,E]=w(b),k=C0(o+b),z=C0(o+b+1540483477),f=k*6.283185307179586,M=380+380*z,L=_+M*Math.cos(f),R=E+M*Math.sin(f),A=S(b),T=-1,W=1/0,B=Math.floor(L/256),N=Math.floor(R/256),F=g(b,_,E);if(F>T5)continue;for(let C=0;C<=3&&(C-1)*256<W;C++)for(let V=B-C;V<=B+C;V++)for(let ee=N-C;ee<=N+C;ee++)if(Math.max(Math.abs(V-B),Math.abs(ee-N))===C)for(let ae of l.get(y(V,ee))||[]){if(S(ae)!==A)continue;let X=Math.hypot(i[ae*3]*1-L,i[ae*3+2]*.68-R)+L5*Math.abs(m[ae]-F);X<W&&(W=X,T=ae)}if(T<0){let C=v.get(A);if(!C)continue;T=C[Math.floor(z*C.length)]}let O=(C0(o+b+461845907)-.5)*.9,I=Math.cos(O),U=Math.sin(O),$=u[b]*4,H=u[T]*4,D=s[b]*4;for(let C=0;C<D;C+=4){let V=x[H+C],ee=x[H+C+2];x[$+C]=Math.round(I*V+U*ee),x[$+C+1]=x[H+C+1],x[$+C+2]=Math.round(I*ee-U*V),p[$+C]=p[H+C],c[$+C]=c[H+C],c[$+C+1]=c[H+C+1],c[$+C+2]=c[H+C+2]}d++}return d}var G0="ISOLA_meadow_codec",R5=843271497,I0=11,_i=1<<I0,Yp=1<<23,Ei=64,q0=Ei+88,A5=0,D5=1,B5=11,H5=12,N5=13,W5=14,O5=24,eh=32,th=eh+128,oh=th+64,nh=oh+48,Zp=nh+8;var Qp=e=>e>>>1^-(e&1),P5=255/720,rh=8192,Ti=32768,C5=e=>{let t=Math.imul(e^e>>>16^1013904242,73244475);return t=Math.imul(t^t>>>15,739982445),t^=t>>>14,(t>>>8)%65535};function Mi(e,t,o){e[t]=o-.5,e[t+1]=o+.5}function zi(e,t,o,n){return Math.round((o-(e[t]+e[t+1])*.5)*n)}function ki(e,t,o,n,r){let s=zi(e,t,o,r),a=o-.5-s*n,i=o+.5-s*n,h=a>e[t]?a:e[t],x=i<e[t+1]?i:e[t+1];return h<x?(e[t]=h,e[t+1]=x,!0):(e[t]=a,e[t+1]=i,!1)}var F5=(e,t)=>e>>t&1&&e>>t+1===0;function F0(e,t,o,n,r,s,a){let i=new Float64Array(2),h=!1;for(let x=0;x<o;x++){if(F5(a,x))continue;if(!h){Mi(i,0,e[(t+x)*4+n]),h=!0;continue}let p=e[(t+x)*4+n],c=zi(i,0,p,s),u=Math.round(c*r+i[0]),l=Math.round(c*r+i[1]);if(p!==u&&(p!==l||l===u)||!ki(i,0,p,r,s))return 0}return 1}function I5(e,t,o){let n=255;for(let s=0;s<o;s++)e[(t+s)*4]<n&&(n=e[(t+s)*4]);let r=0;for(let s=0;s<o;s++)e[(t+s)*4]===n&&(r|=1<<s);return r}function q5(e,t,o,n){let{nb:r,cnt:s,pat:a,root:i}=o,h=0,x=0,p=0;for(let u=0;u<r;u++){if(n.upTo&&o.phase[u]>=n.upTo)continue;let l=s[u]=e.res(A5,8,s[u]);a[u]=e.res(D5+(l<9?l:9),0,a[u]),h=i[u*3]=e.res(B5,h,i[u*3]),x=i[u*3+1]=e.res(H5,x,i[u*3+1]),p=i[u*3+2]=e.res(N5,p,i[u*3+2])}let c=new Uint32Array(r+1);for(let u=0;u<r;u++)c[u+1]=c[u]+s[u];Jp(e,o,n,c,!0),t&&Jp(t,o,n,c,!1)}function Jp(e,t,o,n,r){let{nb:s,cnt:a,pat:i,phase:h,pos:x,hf:p,col:c}=t,u=e.enc,l=o.w,v=o.cw,S=o.cs,y=[o.step[0],o.step[2],o.step[1]],w=y.map(f=>1/f),m=new Float64Array(24),g=new Float64Array(32),d=new Float64Array(6),b=new Float64Array(3),_=[];for(let f of Object.keys(l)){let M=new Float64Array(256);l[f].forEach((L,R)=>{L&&L.forEach((A,T)=>A.forEach((W,B)=>{M[(R*4+T)*8+B]=W}))}),_[f]=M}let E=128,k=128,z=128;for(let f=0;f<s;f++){if(h[f]<rh!==r)continue;let M=n[f],L=a[f],R=i[f],A=R===0&&L===8?0:1,T=_[R],W=v[R],B=e.res(W5+(L<9?L:9),3,u?I5(p,M,L):0),N=e.res(O5+A,5,u?F0(x,M,L,0,y[0],w[0],B)|F0(x,M,L,1,y[1],w[1],B)<<1|F0(x,M,L,2,y[2],w[2],B)<<2:0),F=0,O=0,I=0,U=!1;for(let D=0;D<L;D++){let C=(M+D)*4,V=B>>D&1,ee=V&&B>>D+1===0,ae=eh+(A*8+(D<7?D:7))*8;if(ee)x[C]=e.res(ae+6,-F,x[C]),x[C+2]=e.res(ae+6,-I,x[C+2]),x[C+1]=e.res(ae+6,-O,x[C+1]);else{if(D===0)b[0]=0,b[1]=0,b[2]=0;else if(T){let oe=m[0],he=m[1],Z=m[2],te=D*32;for(let Y=1;Y<D;Y++){let Q=g[Y*4],se=g[Y*4+1],de=g[Y*4+2],ve=T[te+Y-1],fe=T[te+8+Y-1];oe+=ve*Q-fe*de,Z+=ve*de+fe*Q,he+=T[te+16+Y-1]*se+T[te+24+Y-1]*g[Y*4+3]}b[0]=oe,b[1]=he,b[2]=Z}else b[0]=m[(D-1)*3],b[1]=m[(D-1)*3+1],b[2]=m[(D-1)*3+2];for(let oe=0;oe<3;oe++){let he=C+oe;if(U&&N>>oe&1){let Z=y[oe],te=e.res(ae+3+oe,zi(d,oe*2,b[oe],w[oe]),u?zi(d,oe*2,x[he],w[oe]):0),Y=te*Z+d[oe*2],Q=te*Z+d[oe*2+1],se=Math.round(Y),de=Math.round(Q);if(se===de)x[he]=se;else{let ve=(se+.5-Y)/(Q-Y),fe=ve<0?0:ve>=1?7:Math.floor(ve*8);x[he]=se+e.res(nh+fe,0,x[he]-se)}}else x[he]=e.res(ae+oe,Math.round(b[oe]),x[he])}}let X=x[C],ne=x[C+1],J=x[C+2];if(m[D*3]=X,m[D*3+1]=ne,m[D*3+2]=J,D){let oe=X-m[0],he=J-m[2];g[D*4]=oe,g[D*4+1]=ne-m[1],g[D*4+2]=he,g[D*4+3]=Math.sqrt(oe*oe+he*he)}V&&(F+=X,O+=ne,I+=J),!ee&&(U?(N&1&&ki(d,0,X,y[0],w[0]),N&2&&ki(d,2,ne,y[1],w[1]),N&4&&ki(d,4,J,y[2],w[2])):(Mi(d,0,X),Mi(d,2,ne),Mi(d,4,J),U=!0))}let $=-1;for(let D=0;D<L;D++){let C=(M+D)*4,V=B>>D&1,ee=th+(A*8+(D<7?D:7))*4,ae;if(V&&$>=0)ae=e.res(ee,$,p[C]);else{let X=-1,ne=-1;for(let oe=D-1;oe>=0;oe--){let he=p[(M+oe)*4];if(he>0&&he<255){X=oe;break}ne<0&&(ne=oe)}let J=X>=0?1:2;if(X<0&&(X=ne),X>=0){let oe=Math.round(p[(M+X)*4]+P5*(m[D*3+1]-m[X*3+1]));oe=oe<0?0:oe>255?255:oe,ae=e.res(ee+J,oe,p[C])}else ae=e.res(ee+3,0,p[C])}p[C]=ae,V&&$<0&&($=ae)}let H=M*4;for(let D=0;D<L;D++){let C=(M+D)*4,V=A*8+(D<7?D:7),ee=oh+V*3,ae=W&&W[D],X,ne,J;if(D===0)X=k,ne=E,J=z;else if(ae){let Q=c[H],se=c[H+1],de=c[H+2],ve=ae[0],fe=ae[1],K=ae[2];ne=Q+ve[D-1],X=se+fe[D-1],J=de+K[D-1];for(let re=1;re<D;re++){let ce=H+re*4;ne+=ve[re-1]*(c[ce]-Q),X+=fe[re-1]*(c[ce+1]-se),J+=K[re-1]*(c[ce+2]-de)}}else ne=c[C-4],X=c[C-3],J=c[C-2];let oe=e.res(ee+1,Math.round(X),c[C+1]),he=oe-X,Z=S[V],te=e.res(ee,Math.round(ne+Z[0]*he),c[C]),Y=e.res(ee+2,Math.round(J+Z[1]*he),c[C+2]);c[C]=te,c[C+1]=oe,c[C+2]=Y,D===0&&(E=te,k=oe,z=Y)}}}function ah(e){let t=0,o=()=>{let a=0,i=0,h;do h=e[t++],a+=(h&127)*2**i,i+=7;while(h&128);return a},n=new Uint32Array(Zp*q0),r=new Uint8Array(Zp*_i),s=o();for(let a=0;a<s;a++){let i=o(),h=o(),x=0,p=0;for(let c=0;c<h;c++){x+=o();let u=o();n[i*q0+x]=u|p<<16,r.fill(x,i*_i+p,i*_i+p+u),p+=u}}return{fc:n,lut:r}}var Li=class{constructor(t,o,n){this.enc=!1,this.fc=t.fc,this.lut=t.lut,this.buf=o,this.p=4,this.x=(o[0]|o[1]<<8|o[2]<<16|o[3]<<24)>>>0,this.bits=n,this.bp=0,this.acc=0,this.nacc=0}raw(t){for(;this.nacc<t;)this.acc|=(this.bits[this.bp++]|0)<<this.nacc,this.nacc+=8;let o=this.acc&(1<<t)-1;return this.acc>>>=t,this.nacc-=t,o}res(t,o){let n=this.x,r=n&_i-1,s=this.lut[t<<I0|r],a=this.fc[t*q0+s];if(n=(a&65535)*(n>>>I0)+r-(a>>>16),n<Yp){let x=this.buf;do n=(n<<8|x[this.p++])>>>0;while(n<Yp)}if(this.x=n,s<Ei)return o+Qp(s);let i=s-Ei,h=i>>2;return o+Qp(((4|i&3)<<h|this.raw(h))+Ei-4)}};function sh(e){let t=e instanceof Uint8Array?e:new Uint8Array(e),o=new DataView(t.buffer,t.byteOffset,t.byteLength);if(o.getUint32(0,!0)!==R5)throw new Error("meadow codec: not a packed meadow (or an older one)");let n=o.getUint32(4,!0),r=JSON.parse(new TextDecoder().decode(t.subarray(8,8+n)));return r.body=8+n,r}function G5(e,t){return{nb:e,nv:t,cnt:new Uint8Array(e),pat:new Uint8Array(e),root:new Int16Array(e*3),phase:new Uint16Array(e),pos:new Int16Array(t*4),hf:new Uint8Array(t*4),col:new Uint8Array(t*4)}}function ih(e,t,o,n,r,s=!1){let a=G5(o.nb,o.nv);for(let i=0;i<o.nb;i++)a.phase[i]=C5(o.b0+i);return q5(new Li(e,n.rans,n.bits),r?new Li(e,r.rans,r.bits):null,a,t),s&&!r&&Xp(a,rh,o.b0,s===!0?65536:s),U5(a)}var lh={position:[4,2,"v"],height:[4,1,"v"],color:[4,1,"v"],root:[4,2,"b"],phase:[2,2,"b"],count:[4,1,"b"],pattern:[4,1,"b"]};function U5(e){let{nb:t}=e,o=new Int16Array(t*4),n=new Uint16Array(t*2),r=new Uint8Array(t*4),s=new Uint8Array(t*4);for(let a=0;a<t;a++)o[a*4]=e.root[a*3],o[a*4+1]=e.root[a*3+1],o[a*4+2]=e.root[a*3+2],n[a*2]=e.phase[a],r[a*4]=e.cnt[a],s[a*4]=e.pat[a];return{position:e.pos.buffer,height:e.hf.buffer,color:e.col.buffer,root:o.buffer,phase:n.buffer,count:r.buffer,pattern:s.buffer}}function U0(e,t,o,n){let r=t instanceof Uint8Array?t:new Uint8Array(t),s=e.body+e.tablesLength+n.a,a={rans:r.subarray(s,s+n.aRans),bits:r.subarray(s+n.aRans,s+n.aRans+n.aBits)},i=null;if(o){let h=o instanceof Uint8Array?o:new Uint8Array(o);i={rans:h.subarray(n.b,n.b+n.bRans),bits:h.subarray(n.b+n.bRans,n.b+n.bRans+n.bBits)}}return{a,b:i}}function V0(e,t){return(t instanceof Uint8Array?t:new Uint8Array(t)).subarray(e.body,e.body+e.tablesLength)}async function ch({o:e,mat:t,name:o,table:n,meshes:r,homeInverse:s,groundY:a,ground:i,footprint:h,half:x,maxWidth:p,knobs:c,rootQuant:u,windify:l,breathe:v,expanded:S}){let y=e.geometry,w=n.geometry||n.children[0]?.geometry,m=y.userData||{};Et({type:"stage",stage:"expanding"});let g=m.patterns||[],d={root:w.attributes.position,col:w.attributes.color||null,ph:w.attributes._phase,cnt:w.attributes._count,pat:w.attributes._pattern},b=!!y.attributes.color,_=d.root.count,E=y.attributes.position.count,k=performance.now();n.updateWorldMatrix(!0,!1);let z=(n.geometry?n:n.children[0]).matrixWorld,f=new j,M=Uint16Array.from({length:_},(K,re)=>d.pat.getX(re)),L=g.map(K=>K.join()===qs),R=g.map(K=>K.length/3),A=g.map(K=>K.join()===qs?x?J1:Q1:K),T=V1(y,e.scale,s,i,h),W=x,{fileStart:B,bph:N,capacity:F}=await jp(d.cnt,d.ph,W,v),O=new Int16Array(F*4),I=b?null:new Uint8Array(F*3),U=new Uint16Array(F),$=0,H=g.map(K=>Ip(Math.max(...K)+1,K,qs)),D=[],C=[],V=new Uint32Array(_+1),ee=new Float32Array(_*3);for(let K=0;K<_;K++){(K&16383)===0&&K&&await v({type:"stage",stage:"expanding",frac:.6*K/_});let re=Math.round(d.root.getX(K)*32767),ce=Math.round(d.root.getY(K)*32767),be=Math.round(d.root.getZ(K)*32767);f.set(re,ce,be).divideScalar(32767).applyMatrix4(z),ee[K*3]=f.x,ee[K*3+1]=f.y,ee[K*3+2]=f.z;let Se=B[K+1]-B[K],Ne=N[K];if(V[K]=$,N[K]=Ne===65535?0:Ne,W&&N[K]>=Ti)continue;let Te=T(f.x,f.y,f.z,B[K],Se,N[K]/65535),ke=Te?Se:W?0:Se&1;if(!ke)continue;let ye=Te?U1(f.x,f.y,f.z,s,a,y.attributes.position,B[K],e.scale):0;Te&&!H[M[K]]&&(ye-=Gp(y.attributes.position,B[K],Se,f.y+ye-a(f.x,f.z),e.scale.y)),Te&&H[M[K]]&&(D.push($),C.push(Se),qp(y.attributes.position,B[K],Se,f.y,a(f.x,f.z),e.scale)),Te&&(ye-=Up(y.attributes.position,B[K],Se,f.y+ye-a(f.x,f.z),e.scale.y));let Ae=ce+Math.round(ye*(32767/z.elements[5])),Ze=Fp(Te,Se===8&&L[M[K]]);for(let Ge=0;Ge<ke;Ge++){let Qe=($+Ge)*4;O[Qe]=re,O[Qe+1]=Ae,O[Qe+2]=be,O[Qe+3]=Ze,U[$+Ge]=Ne}if(I){let Ge=Math.round(d.col.getX(K)*255),Qe=Math.round(d.col.getY(K)*255),Zt=Math.round(d.col.getZ(K)*255);for(let wt=0;wt<ke;wt++)I[($+wt)*3]=Ge,I[($+wt)*3+1]=Qe,I[($+wt)*3+2]=Zt}$+=ke}V[_]=$,B[_]!==E&&console.warn("meadow repack: vertex count mismatch",B[_],E);let ae=K=>V[K+1]>V[K]&&O[V[K]*4+3]!==0;{let K=new j,re=new Wt,ce=new j;z.decompose(K,re,ce),Math.abs(re.w)<.9999&&console.warn("meadow repack: the table node is rotated; roots will be off"),u.c.value.copy(K),u.h.value.copy(ce)}y.attributes._height&&!y.attributes._height4&&(y.setAttribute("_height4",y.attributes._height),y.deleteAttribute("_height"));let X={},ne=K=>{let re=K.isInterleavedBufferAttribute?K.data.array:K.array,ce=K.itemSize,be=K.isInterleavedBufferAttribute?K.data.stride:ce,Se=K.isInterleavedBufferAttribute?K.offset:0,Ne=new re.constructor($*ce);for(let Te=0;Te<_;Te++){let ke=V[Te+1]-V[Te];if(!ke)continue;let ye=V[Te]*ce,Ae=B[Te]*be+Se;for(let Ze=0;Ze<ke;Ze++,ye+=ce,Ae+=be)for(let Ge=0;Ge<ce;Ge++)Ne[ye+Ge]=re[Ae+Ge]}return new we(Ne,ce,K.normalized)},J=await Kp(y.attributes,V,B,v,!W);if(J){X.position=J.position,Vp(J.position.array,D,C);for(let K=0;K<_;K+=32768)$p(J.position.array,O,V[K],V[Math.min(_,K+32768)]),await v()}else for(let[K,re]of Object.entries(y.attributes))X[K]=$<E?ne(re):re;W&&await v(),X._root3q=new we(O.subarray(0,$*4),4,!0),X._phase=new we(U.subarray(0,$),1,!0),I&&(X.color=new we(I.subarray(0,$*3),3,!0));let oe=(K,re,ce)=>K.isInterleavedBufferAttribute?new ga(K.data,K.itemSize,K.offset+re*K.data.stride,K.normalized):new we(K.array.subarray(re*K.itemSize,ce*K.itemSize),K.itemSize,K.normalized),he=w.userData||{},Z=Wp(X,V,e.scale,z,p,c),te=he.bladeChunks&&he.bladeChunks.length?he.bladeChunks:[{bladeStart:0,bladeCount:_}],Y=(K,re)=>f.set(K[re],K[re+1],K[re+2]).divideScalar(32767).applyMatrix4(z).toArray().map(Math.fround),Q=(K,re,ce)=>{if(!K.runs)return se(re,ce);let be=Math.ceil(K.bladeCount/4),Se=K.runs.slice(Math.floor((re-K.bladeStart)/be),Math.ceil((ce-K.bladeStart)/be)),Ne=Se.map(ke=>Y(ke,0)),Te=Se.map(ke=>Y(ke,3));return{min:[0,1,2].map(ke=>Math.min(...Ne.map(ye=>ye[ke]))),max:[0,1,2].map(ke=>Math.max(...Te.map(ye=>ye[ke])))}};function se(K,re){let ce=1/0,be=1/0,Se=1/0,Ne=-1/0,Te=-1/0,ke=-1/0;for(let ye=K*3;ye<re*3;ye+=3){let Ae=ee[ye],Ze=ee[ye+1],Ge=ee[ye+2];ce=Math.min(ce,Ae),be=Math.min(be,Ze),Se=Math.min(Se,Ge),Ne=Math.max(Ne,Ae),Te=Math.max(Te,Ze),ke=Math.max(ke,Ge)}return{min:[ce,be,Se],max:[Ne,Te,ke]}}let de=[];for(let K=0;K<te.length;K++){let re=te[K],ce=re.bladeStart+re.bladeCount,{min:be,max:Se}=Q(re,re.bladeStart,ce),Ne=re.max?[0,1,2].map(Ae=>Math.max(re.max[Ae]-Se[Ae],be[Ae]-re.min[Ae],0)):[1,1,1],Te=Math.ceil(re.bladeCount/4),ke=W?V:B,ye=re.bladeStart;for(;ye<ce;){let Ae=ye,Ze=0;for(;Ae<ce&&Ae-ye<Te;){let ie=ke[Ae+1]-ke[Ae];if(Ze+ie>65535)break;Ze+=ie,Ae++}Ae===ye&&(Ae=ye+1);let Ge=1048576,Qe=Z(ye,Ae),{tileOf:Zt}=Qe,wt=new Float64Array(Ae-ye),zt=0,ro=0,Ln=0;for(let ie=ye;ie<Ae;ie++)ae(ie)&&(wt[zt++]=(Zt[ie-ye]*65536+N[ie])*Ge+(ie-ye),ro+=R[M[ie]]||0,Ln+=A[M[ie]]?.length||0);wt.subarray(0,zt).sort();let wo=new Uint16Array(ro*3+Ln),Er=new Float32Array(zt),Yn=new Uint32Array(zt),Co=new Uint32Array(zt),da=ro*3,pa=V[ye],xl=V[Ae],fs=0,us=0,P=da;Qe.first=new Uint32Array(Qe.groups[0].length+1).fill(zt),delete Qe.tileOf;for(let ie=0;ie<zt;ie++){let me=ye+wt[ie]%Ge,ze=N[me];for(;us<=Zt[me-ye];)Qe.first[us++]=ie;let We=g[M[me]],je=V[me]-pa;for(let mt=0;mt<We.length;mt++)wo[fs++]=je+We[mt];Er[ie]=Math.fround(ze/65535),Yn[ie]=fs;let bt=A[M[me]];for(let mt=0;mt<bt.length;mt++)wo[P++]=je+bt[mt];Co[ie]=P}let{min:q,max:G}=Q(re,ye,Ae);for(let ie=0;ie<3;ie++)q[ie]-=Ne[ie],G[ie]+=Ne[ie];de.push({vA:pa,vB:xl,index:wo,min:q,max:G,lodR1:Er,lodEnd:Yn,slimEnd:Co,whole:da,cells:Qe}),ye=Ae}await v({type:"stage",stage:"expanding",frac:.6+.4*(K+1)/te.length})}n.removeFromParent(),w.dispose(),S(),console.info(`meadow repack: ${_} blades, ${$+" of "+E+(W?" verts (phone: half the blades)":" verts")}, ${g.length} patterns, ${de.length} sub-chunks (uint16) expanded in ${(performance.now()-k).toFixed(0)} ms`),e.updateWorldMatrix(!0,!1);let ve=new j;e.matrixWorld.decompose(new j,new Wt,ve),t.vertexColors=!0,t.needsUpdate=!0,l(t,"blade",!0,ve.toArray(),!0,!0,!0);let fe=[];de.forEach((K,re)=>{let ce=new Ve;for(let[Ne,Te]of Object.entries(X))ce.setAttribute(Ne,oe(Te,K.vA,K.vB));J&&J.paint(ce,K.vA,K.vB),ce.setIndex(new we(K.index,1)),K.index=null;let be=new et;be.min.set(...K.min).divide(e.scale),be.max.set(...K.max).divide(e.scale),ce.boundingBox=be,ce.boundingSphere=be.getBoundingSphere(new _o),ce.userData=y.userData;let Se;re===0?(Se=e,e.geometry=ce):(Se=new Re(ce,e.material),Se.name=e.name+"_c"+re,Se.userData=e.userData,Se.castShadow=e.castShadow,Se.receiveShadow=e.receiveShadow,e.parent.add(Se),Se.position.copy(e.position),Se.quaternion.copy(e.quaternion),Se.scale.copy(e.scale),r.push(Se)),fe.push(Se),sn.push({mesh:Se,c:K})}),y.dispose(),console.info(`blades: ${fe.length} frustum-culled sub-chunks`),e.userData.keepPainted=!0,e.userData.shadowRole={material:o,cast:!1,receive:!0,response:"meadow"}}var $a=-3.52,fh=.812,Ri=.28,V5=.015,{abs:$5,floor:uh,max:j5,min:mh,round:dh}=Math;function K5(e){let t=Tt.x[0]+.12,o=Tt.x[1]-.12,n=mh($a-Tt.z[0],Tt.z[1]-$a)-.12,r=dh((o-t)/Ri),s=dh((n-.06)/Ri),a=new j,i=[],h=[],x=[0,1].map(()=>new Float32Array((r+1)*(s+1)).fill(1/0));for(let[p,c]of e)for(let u=0;u<p.count;u++){a.fromBufferAttribute(p,u).applyMatrix4(c);let l=$5(a.z-$a),v=uh((a.x-t)/Ri),S=uh((l-.06)/Ri),y=a.y+fh*l,w=x[a.z>$a?1:0];for(let m of[v,v+1])for(let g of[S,S+1])m>=0&&m<=r&&g>=0&&g<=s&&(w[g*(r+1)+m]=mh(w[g*(r+1)+m],y))}return x.forEach((p,c)=>{let u=i.length/3,l=0;for(let v of p)v<1/0&&(l=j5(l,v));if(l)for(let v=0;v<=s;v++)for(let S=0;S<=r;S++){let y=p[v*(r+1)+S],w=.06+(n-.06)*v/s;if(i.push(t+(o-t)*S/r,(y<1/0?y:l-.25)-fh*w-V5,$a+(c?w:-w)),S&&v){let m=u+v*(r+1)+S;h.push(m,m-1,m-r-1,m-1,m-r-2,m-r-1)}}}),{pos:i,index:h}}function ph(e,t,o){let n=new Le().copy(o.matrixWorld).invert(),r=[];e.traverse(x=>{let p=x.material?.name,c=x.isMesh&&x.geometry.attributes.position;c&&(p===t.materials.roofPaint1||p===t.materials.roofPaint2)&&(c.array||c.data?.array)&&(x.updateWorldMatrix(!0,!1),r.push([c,n.clone().multiply(x.matrixWorld)]))});let{pos:s,index:a}=K5(r);if(!a.length)return null;let i=new Ve;i.setAttribute("position",new dt(s,3)),i.setAttribute("normal",new dt(s.map((x,p)=>p%3===1?1:0),3)),i.setIndex(a);let h=new Re(i,new Ot({color:3809557,side:ct}));return h.name="The boards under the tiles",h.userData.houseWarp=h.userData.keepPainted=!0,o.add(h),h}var X5=({planes:e},{min:t,max:o})=>!!e&&e.every(({normal:{x:n,y:r,z:s},constant:a})=>n*(n>0?t.x:o.x)+r*(r>0?t.y:o.y)+s*(s>0?t.z:o.z)+a>=1e-6),$0=128,gh=2400,hh=2;function Y5(e,t=gh){let o=e.geometry,n=o?.attributes.position,r=e.material;return!!(e.isMesh&&!e.isSkinnedMesh&&!e.isInstancedMesh&&!e.isBatchedMesh&&!o.isInstancedBufferGeometry&&e.frustumCulled&&!Array.isArray(r)&&!o.groups.length&&!o.morphAttributes.position&&!o.userData.dynamic&&!e.userData.dynamic&&n&&!n.isGLBufferAttribute&&(n.isInterleavedBufferAttribute?n.data.array:n.array)&&(!o.index||o.index.array)&&(o.index?o.index.count:n.count)>=t*3)}var Z5=new Le;function vh(e,t,o,n=e.geometry.attributes.position,r=null){let s=(r?Z5.multiplyMatrices(r,e.matrixWorld):e.matrixWorld).elements,a=t?t.length:n.count,i=n.isInterleavedBufferAttribute?n.data.array:n.array,h=n.isInterleavedBufferAttribute?n.data.stride:n.itemSize,x=n.offset||0,p=n.normalized?i instanceof Int16Array?1/32767:i instanceof Uint16Array?1/65535:i instanceof Int8Array?1/127:1/255:1,c=[];for(let u=0;u<a;u+=$0*3){let l=new et,{min:v,max:S}=l;for(let y=u,w=Math.min(a,u+$0*3);y<w;y++){let m=(t?t[y]:y)*h+x,g=i[m]*p,d=i[m+1]*p,b=i[m+2]*p,_=s[0]*g+s[4]*d+s[8]*b+s[12],E=s[1]*g+s[5]*d+s[9]*b+s[13],k=s[2]*g+s[6]*d+s[10]*b+s[14];_<v.x&&(v.x=_),_>S.x&&(S.x=_),E<v.y&&(v.y=E),E>S.y&&(S.y=E),k<v.z&&(v.z=k),k>S.z&&(S.z=k)}c.push(l.expandByScalar(o))}return c}function yh(){let e=[],t=new WeakSet,o=[],n={};function r(c,u=.02,l=!1){if(t.has(c)||!Y5(c,l||c.userData.houseWarp?1:gh))return null;t.add(c),c.updateWorldMatrix(!0,!1);let v=c.geometry,S=new Map,y=c.matrixWorld.clone(),w=l?.isMatrix4?o.find(g=>g.equals(l))||o[o.push(l.clone())-1]:null;for(let g of new Set([v.index,c.userData.lod?.near,c.userData.lod?.far,...(c.userData.lod?.fine||[]).map(d=>d.index)])){if(g===void 0||g&&!g.array)continue;let d=vh(c,g?g.array:null,u,void 0,w),b=new et;for(let _ of d)b.union(_),w&&(_.room=!0,_.slack=Math.max(0,u-.02));S.set(g||n,{boxes:d,all:b,bytes:g?g.array.BYTES_PER_ELEMENT:1,count:g?g.count:v.attributes.position.count})}let m={mesh:c,g:v,at:y,levels:S,runs:[],stray:u,indoors:!!l,frame:w,house:!!c.userData.houseWarp,own:c.onBeforeRender!==kr.prototype.onBeforeRender&&!c.userData.early,most:Math.max(...[...S.values()].map(g=>g.boxes.length))};return e.push(m),m}function s(c,u=null){let l=e.find(w=>w.mesh===c),v=c.userData.lod,S=c.geometry.attributes.position;if(!l||!v||!l.at.equals(c.matrixWorld))return;let y=u?{array:u,itemSize:3,count:u.length/3}:S;if(y.isInterleavedBufferAttribute?y.data.array:y.array){for(let w of[v.near,v.far,...(v.fine||[]).map(m=>m.index)])if(w?.array&&!l.levels.has(w)){let m=vh(c,w.array,l.stray,y,l.frame),g=new et;for(let d of m)g.union(d),l.frame&&(d.room=!0,d.slack=Math.max(0,l.stray-.02));l.levels.set(w,{boxes:m,all:g,bytes:w.array.BYTES_PER_ELEMENT,count:w.count}),m.length>l.most&&(l.most=m.length,l.runs.length=0)}}}function a(c,u,{whole:l,ranges:v,boxes:S,levels:y},w){let m=e.find(b=>b.mesh===c);if(!m||!m.frame||m.own||!m.levels.has(c.geometry.index))return!1;let g=[],d=new et;for(let b=0;b<S.length;b+=6){let _=new et;_.min.fromArray(S,b),_.max.fromArray(S,b+3),_.expandByScalar(m.stray),_.room=!0,_.slack=Math.max(0,m.stray-.02),g.push(_),d.union(_)}return m.levels.set(u,{boxes:g,all:d,bytes:u.array.BYTES_PER_ELEMENT,count:l,ranges:v,levels:y,errors:w}),g.length>m.most&&(m.most=g.length,m.runs.length=0),c.geometry.setIndex(u),c.geometry.setDrawRange(0,l),!0}let i={starts:new Int32Array(1),counts:new Int32Array(1),count:0,drawn:0};function h(c,u,l,v,S=null,y=0){let{mesh:w,g:m,at:g}=c,d=w.geometry===m?c.levels.get(m.index||n):null;if(!d||!w.frustumCulled||!g.equals(w.matrixWorld))return null;let{count:b}=d,_=c.runs[u]||={starts:new Int32Array(c.most),counts:new Int32Array(c.most),count:0,drawn:0},E=Math.max(0,m.drawRange.start),k=Math.min(b,E+m.drawRange.count),z=S?S.grain:0;return y&&_.sight===y&&_.level===d&&_.block===v&&_.grain===z&&_.from===E&&_.upto===k?_.said:(_.sight=y,_.level=d,_.block=v,_.grain=z,_.from=E,_.upto=k,_.said=x(c,d,_,l,v,S,E,k))}function x(c,u,l,v,S,y,w,m){let{boxes:g,bytes:d}=u;if(l.count=l.drawn=0,!v.intersectsBox(u.all))return l;let b=X5(v,u.all);if(S?.apart?.(u.all)&&(S=null),c.own)return g.some(f=>(b||v.intersectsBox(f))&&!(S&&S.hides(f)))?null:i;if(u.ranges){let{ranges:f,levels:M,errors:L}=u,R=0,A=-1;for(let T=0;T<g.length;T++){let W=g[T];if(!(b||v.intersectsBox(W))||S&&S.hides(W))continue;let B=0;if(y){let O=Math.max(W.min.x-y.x,0,y.x-W.max.x),I=Math.max(W.min.y-y.y,0,y.y-W.max.y),U=Math.max(W.min.z-y.z,0,y.z-W.max.z),$=Math.sqrt(O*O+I*I+U*U)*y.grain;for(;B<L.length&&L[B]<=$;)B++}let N=f[(T*M+B)*2],F=f[(T*M+B)*2+1];F&&(N===A?l.counts[R-1]+=F:(l.starts[R]=N*d,l.counts[R++]=F),A=N+F,l.drawn+=F)}return l.count=R,l}let _=$0*3,E=0,k=-hh-2,z=0;for(let f=Math.floor(w/_),M=Math.min(g.length,Math.ceil(m/_));f<M;f++){if(!(b||v.intersectsBox(g[f]))||S&&S.hides(g[f]))continue;let L=Math.max(w,f*_),R=Math.min(m,(f+1)*_);E&&f-k<=hh+1?l.counts[E-1]+=R-z:(l.starts[E]=L*d,l.counts[E++]=R-L),k=f,z=R}l.count=E;for(let f=0;f<E;f++)l.drawn+=l.counts[f];return l}return{add:r,boxesNow:c=>e.find(l=>l.mesh===c&&!l.frame)?.levels.get(c.geometry.index||n)?.boxes||null,has:c=>e.some(u=>u.mesh===c),levelsOf:s,graded:a,pass:h,bodies:e}}var xh={path_shale:.3,"The log store":.05,"The garden tools":.05,"The boat gear":.05,path_grass:1,wall_grass:1,front_border:1};function ja(e,t){if(!e.isMesh)return 0;if(e.name.startsWith("seedheads_")||e.name.startsWith("reedbed_"))return 1;if(xh[e.name])return xh[e.name];let o=e.material?.name||"";return e.userData.houseWarp?.22:o===t.materials.pier||o==="WEB_island_mat"?.15:e.name.includes(t.substrings.bench)?.06:0}var{PI:qn,abs:wh,asin:bh,atan2:Sh,cos:Q5,floor:_h,hypot:Eh,max:mr,min:oa,sin:J5,tan:Mh}=Math,j0=.5*qn/180,K0=.4,eg=.3,kh=3200,zh=-.4,Lh=.3;function Th(e){let{N:t,x0:o,z0:n,cw:r,ch:s,h:a}=e,i=new Float32Array(t*t).fill(-9);for(let p=0;p<t-1;p++)for(let c=0;c<t-1;c++){let u=p*t+c;i[u]=oa(a[u],a[u+1],a[u+t],a[u+t+1])}let h=o+t*r,x=n+t*s;return function(c,u){let l=c.matrixWorld.elements,v=c.projectionMatrixInverse.elements,S=l[12],y=l[13],w=l[14],m=Sh(-l[10],-l[8]),g=0,d=0,b=-qn/2,_=qn/2;if(!(y>1))return!0;for(let L=0;L<16;L++){let R=L%4/2-1,A=[R,1,-R,-1][L>>2],T=[-1,R,1,-R][L>>2],W=v[0]*A+v[8]*1+v[12],B=v[5]*T+v[9]*1+v[13],N=l[0]*W+l[4]*B-l[8],F=l[1]*W+l[5]*B-l[9],O=l[2]*W+l[6]*B-l[10],I=bh(F/Eh(N,F,O));if(wh(I)>1.35)return!0;let U=Sh(O,N)-m;U>qn&&(U-=2*qn),U<-qn&&(U+=2*qn),g=oa(g,U),d=mr(d,U),b=mr(b,I),_=oa(_,I)}if(wh(bh(-l[9]))>1.2||d-g>qn)return!0;if(_=mr(_-.06,-1.5),b+=.06,g-=j0,d+=j0,_>=0)return!1;let E=mr(0,(y-Lh)/Mh(-_)-K0),k=b<-.002?oa(kh,(y-zh)/Mh(-b)):kh,z=-1,f=0,M=0;for(let L=m+g;;L+=j0){let R=Q5(L),A=J5(L),T=E;for(;T<k;T+=K0){let B=S+R*T,N=w+A*T;if(B<o||N<n||B>=h||N>=x||!(i[mr(0,_h((N-n)/s-.5))*t+mr(0,_h((B-o)/r-.5))]>eg))break}let W=T<k?mr(.1,T-K0):k;if(z>=0&&(W<k||z<k)){if(!u)return!0;let B=oa(W,z);for(let N of[zh,Lh])for(let F of[B,k])for(let[O,I]of[[R,A],[f,M]]){if(!u.through(S+O*F,N,w+I*F))return!0;let U=oa(1,2*c.near/Eh(F,N-y));if(u.through(S+O*F*U,y+(N-y)*U,w+I*F*U))return!0}}if(z=W,f=R,M=A,L>m+d)return!1}}}var{abs:Ai,atan2:Di,ceil:Dh,cos:X0,floor:Ka,max:na,min:Rh,PI:Y0,sin:Z0,sqrt:Bh}=Math,Bi=(e,t)=>Bh(e*e+t*t),io=300,ra=.5,tg=84,Gn=Dh(tg/ra),og=.06,ng=.1,Q0=.06,Ah=.2,rg=0;function Hh(e,t=.02){let{N:o,x0:n,z0:r,cw:s,ch:a,h:i}=e,h=new Float32Array(io*Gn),x=new Float32Array(io),p=NaN,c=0,u=0,l=0,v=2*Y0/io,S=0,y=!0,w=0,m=new Float64Array(o*o).fill(-9);for(let M=0;M<o-1;M++)for(let L=0;L<o-1;L++){let R=M*o+L;m[R]=Rh(i[R],i[R+1],i[R+o],i[R+o+1])}let g=new Float64Array(Gn),d=new Float64Array(Gn),b=new Int32Array(io);function _(M){b[M]=w;let L=o-1,R=t+og,A=X0(l+M*v),T=Z0(l+M*v),W=-1/0,B=y,N=0;for(let F=0,O=M*Gn;F<Gn;F++,O++){let I=g[F],U=Ka((p+A*I-n)/s-.5),$=Ka((u+T*I-r)/a-.5),H=U<0||$<0||U>=L||$>=L?-9:m[$*o+U];if(H<R)W=-1/0,B=!1;else{let D=(H-ng-c)/d[F];D>W&&(W=D),B&&(N=d[F])}h[O]=W}x[M]=N}function E(M){if(!(M.y<t-.2))return!1;if(Ai(M.x-p)+Ai(M.y-c)+Ai(M.z-u)<Q0)return!0;p=M.x,c=M.y,u=M.z,w=++rg;let L=n+o*s,R=r+o*a;if(S=Ka(Bi(na(n-p,0,p-L),na(r-u,0,u-R))/ra)*ra,y=S<4,l=-Y0,v=2*Y0/io,!y){let A=Di((r+R)/2-u,(n+L)/2-p),T=X0(A),W=Z0(A),B=0;for(let N of[n-p,L-p])for(let F of[r-u,R-u])B=na(B,Ai(Di(T*F-W*N,T*N+W*F)));l=A-B,v=2*B/(io-1)}for(let A=0;A<Gn;A++)g[A]=S+(A+.5)*ra,d[A]=S+(A+1)*ra;return!0}function k(M){return M.bank>>1!==w&&(M.bank=w*2+(f(M)?1:0)),(M.bank&1)===1}let z={hides(M){return M.rim>>1!==w&&(M.rim=w*2+(f(M,Ah)?1:0)),(M.rim&1)===1}};function f({min:M,max:L},R=0){let A=na(M.x-p,0,p-L.x),T=na(M.z-u,0,u-L.z),W=Bi(A,T)-Q0,B=Ka((W-S)/ra)-2;if(B<0||B>=Gn)return!1;let N=(M.x+L.x)/2-p,F=(M.z+L.z)/2-u,O=Di(F,N),I=Bi(L.x-M.x,L.z-M.z)/2,U=Bi(N,F);if(U<2*I)return!1;let $=I/Bh(U*U-I*I),H=U+I,D=t-c,C=Rh(H,H*D/(D+na(0,M.y-Ah-t))+1.5),V=(L.y+R-c+Q0)/W,ee=y?O-l:Di(Z0(O-l-v*io/2),X0(O-l-v*io/2))+v*io/2,ae=Ka((ee-$)/v)-1,X=Dh((ee+$)/v)+1;if(!y&&(ae<0||X>=io))return!1;for(let ne=ae;ne<=X;ne++){let J=(ne%io+io)%io;if(b[J]!==w&&_(J),!(h[J*Gn+B]>V)||x[J]&&C>x[J]-1)return!1}return!0}return{from:E,hides:k,things:z}}var ag=.07,Nh=.05,sg=.14,ig=.05,lg=.05,Wh={x:-9,z:-3,r:13,up:.15},Oh={x:29.5,z:-3.1,r:19,up:.08},J0={x:6.5,z:16.5,r:7},ec={x:42.45,z:-12.6,r:7},Ph=(e,t,o)=>Math.exp(-((e-o.x)**2+(t-o.z)**2)/(o.r*o.r));function tc(e,t){let o=ig+lg*cg(e*.35,t*.35)+Wh.up*Ph(e,t,Wh)+Oh.up*Ph(e,t,Oh),n=Math.hypot(e-J0.x,t-J0.z)/J0.r,r=Math.hypot(e-ec.x,t-ec.z)/ec.r;return o*Math.min(1,Math.max(0,(n-.55)/.45))*Math.min(1,Math.max(0,(r-.55)/.45))}var Hi=(e,t)=>{let o=Math.sin(e*12.9898+t*78.233)*43758.5453;return o-Math.floor(o)};function cg(e,t){let o=Math.floor(e),n=Math.floor(t),r=e-o,s=t-n,a=Hi(o,n),i=Hi(o+1,n),h=Hi(o,n+1),x=Hi(o+1,n+1),p=r*r*(3-2*r),c=s*s*(3-2*s);return a+(i-a)*p+(h-a)*c+(a-i-h+x)*p*c}function fg({N:e,x0:t,z0:o,cw:n,ch:r,h:s},a){let i=(y,w)=>s[Math.min(e-1,Math.max(0,w))*e+Math.min(e-1,Math.max(0,y))],h=(y,w)=>{let m=(y-t)/n-.5,g=(w-o)/r-.5,d=Math.floor(m),b=Math.floor(g),_=m-d,E=g-b;return(i(d,b)*(1-_)+i(d+1,b)*_)*(1-E)+(i(d,b+1)*(1-_)+i(d+1,b+1)*_)*E},x=[],p=[],c=a+.004,u=(y,w,m)=>{let g=h(y+.35,w)-h(y-.35,w),d=h(y,w+.35)-h(y,w-.35),b=Math.hypot(g,d)||1;g/=b,d/=b;let _=tc(y,w),E=-g,k=-d,z=sg*Math.min(1,_/.08),f=m?y-E*z:y+E*Nh,M=m?w-k*z:w+k*Nh,L=m?a+_-.012:a-ag;x.push(f,L,M),p.push(m,_)},l=(y,w,m,g)=>{if(tc(y,w)<.004&&tc(m,g)<.004)return;let d=[[y,w,0],[m,g,0],[m,g,1],[y,w,0],[m,g,1],[y,w,1]],b=(y+m)/2,_=(w+g)/2,E=h(b+.3,_)-h(b-.3,_),k=h(b,_+.3)-h(b,_-.3),z=(m-y)*k-(g-w)*E;for(let[f,M,L]of z>0?d:[d[0],d[2],d[1],d[3],d[5],d[4]])u(f,M,L)},v=(y,w,m,g,d,b)=>{let _=(c-m)/(b-m);return[y+(g-y)*_,w+(d-w)*_]};for(let y=0;y<e-1;y++)for(let w=0;w<e-1;w++){let m=t+(w+.5)*n,g=o+(y+.5)*r,d=[i(w,y),i(w+1,y),i(w+1,y+1),i(w,y+1)],b=[[m,g],[m+n,g],[m+n,g+r],[m,g+r]],_=d[0]>c|(d[1]>c)<<1|(d[2]>c)<<2|(d[3]>c)<<3;if(_===0||_===15)continue;let E=[];for(let k=0;k<4;k++){let z=(k+1)%4;d[k]>c!=d[z]>c&&E.push(v(b[k][0],b[k][1],d[k],b[z][0],b[z][1],d[z]))}E.length===2?l(E[0][0],E[0][1],E[1][0],E[1][1]):E.length===4&&(l(E[0][0],E[0][1],E[1][0],E[1][1]),l(E[2][0],E[2][1],E[3][0],E[3][1]))}let S=new Ve;return S.setAttribute("position",new dt(x,3)),S.setAttribute("lip",new dt(p,2)),S.computeBoundingSphere(),S}var ug=`attribute vec2 lip; varying vec2 vLip; varying vec3 vLipAt;
`,mg=`vLip = lip; vLipAt = (modelMatrix * vec4(transformed, 1.)).xyz;
`,dg=e=>`
  { float s_ = ${e.toFixed(3)}; vec2 w_ = vLipAt.xz;
    float n1 = lipNoise(w_*1.3), n2 = lipNoise(w_*5.1 + 7.), tuft = lipNoise(w_*23. + 3.);
    float y_ = vLipAt.y - s_, top_ = vLip.x;
    vec3 earth = mix(vec3(.200,.185,.088), vec3(.250,.225,.110), n1) * (.94 + .12*n2);
    vec3 grass = mix(vec3(.180,.270,.070), vec3(.225,.315,.085), n2);

    vec3 c = mix(earth, grass, smoothstep(.0, .22, top_ - (.52 + .30*tuft)));

    c *= mix(.80, 1., smoothstep(.0, .03 + .015*n2, y_));
    diffuseColor.rgb = c; }
`,pg=`float lipHash(vec2 p){ return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); }
float lipNoise(vec2 p){ vec2 i = floor(p), f = fract(p), u = f*f*(3. - 2.*f); return mix(mix(lipHash(i), lipHash(i + vec2(1., 0.)), u.x), mix(lipHash(i + vec2(0., 1.)), lipHash(i + 1.), u.x), u.y); }
`;function Ch(e,t,o){let n=new Ot({color:16777215,side:ct});o&&(n.defines={SHADE_AT_POINTS:1}),n.onBeforeCompile=s=>{let a=mg,i=dg(t);o&&(Object.assign(s.uniforms,{uShMatrix:o.matrix,uShMap:o.map,uShNear:o.near,uShSize:o.size,uShOn:o.on,uShLite:o.lite}),s.vertexShader=`uniform mat4 uShMatrix;
`+Cn+s.vertexShader,a+=`{ vec4 s_ = uShMatrix * vec4(vLipAt + vec3(0., .03, 0.), 1.); vShade = pointShade(s_.xyz / s_.w); }
`,i=i.replace("diffuseColor.rgb = c; }","diffuseColor.rgb = c * mix(vec3(.56, .60, .70), vec3(1.), vShade); }"),s.fragmentShader=`varying float vShade;
`+s.fragmentShader),s.vertexShader=ug+s.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
`+a),s.fragmentShader=`varying vec2 vLip; varying vec3 vLipAt;
`+pg+s.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
`+i)},n.customProgramCacheKey=()=>"the shore lip"+(o?", shaded":"");let r=new Re(fg(e,t),n);return r.name="the shore lip",r.frustumCulled=!0,r.matrixAutoUpdate=!1,r.updateMatrix(),r}function hg(e,t){let o=e.index.array,n=o.length/3,r=new Float32Array(n);for(let p=0;p<n;p++)r[p]=t(o[p*3]);let s=4096,a=new Uint32Array(s+1),i=p=>Math.min(s-1,Math.max(0,p*s|0));for(let p=0;p<n;p++)a[i(r[p])+1]++;for(let p=0;p<s;p++)a[p+1]+=a[p];let h=new(e.attributes.position.count>65535?Uint32Array:Uint16Array)(o.length),x=new Float32Array(n);for(let p=0;p<n;p++){let c=a[i(r[p])]++;h[c*3]=o[p*3],h[c*3+1]=o[p*3+1],h[c*3+2]=o[p*3+2],x[c]=r[p]}return e.setIndex(new we(h,1)),x}var vg=(e,t)=>{let o=0,n=e.length;for(;o<n;){let r=o+n>>1;e[r]>t?n=r:o=r+1}return o*3},Xa=(e,t,o)=>{let n=Math.min(Math.max((o-e)/(t-e),0),1);return n*n*(3-2*n)};function Fh({keep:e=.76,mirrorKeep:t=.76,scale:o=1,mirrorScale:n=1,far:r=null}){let s={uLeafKeep:{value:e},uLeafScale:{value:o}},a=null,i=null,h=e,x=o,p=null,c=0,u=null;function l(y,w,m=!1,g=null){u=g;let d=y.geometry.index.count;if(p=m?zm(y.geometry,w,e):null,i=p?null:hg(y.geometry,w),a=y,v(h,x),p){let b=null,_=y.geometry;y.onBeforeShadow=()=>{b={..._.drawRange},Ql(_,p,h,1,!0)},y.onAfterShadow=()=>{b&&_.setDrawRange(b.start,b.count),b=null}}console.info(`leaf cards: ${d/3} triangles sorted by seed; the main pass draws ${(y.geometry.drawRange.count/d*100).toFixed(0)} %`)}function v(y,w,m=!1){s.uLeafKeep.value=y,s.uLeafScale.value=w,p?Ql(a.geometry,p,y,c,m):a&&a.geometry.setDrawRange(0,vg(i,y))}function S(y,w=0){if(c=r?Xa(10,17,y)+Xa(18,30,y):Xa(Math.max(10,.017*w),Math.max(18,.034*w),y)+Xa(Math.max(28,.049*w),Math.max(52,.096*w),y),x=o*(1+.15*Math.min(c,1)+.33*Math.max(c-1,0)),r){let m=Xa(r.from,r.to,y);h=e+(r.keep-e)*m,x=Math.min(x,1.5)*(1+((r.scale||1)-1)*m)}return h}return{uniforms:s,attach:l,update:S,main:()=>{v(h,x),u&&(u.mesh.visible=u.on,u.on&&a.geometry.setDrawRange(0,0))},mirror:()=>{u&&(u.mesh.visible=!1),v(Math.min(t,h*(t/e)),r?x:n,!0)},keep:e}}var Ih=!1;function bn(e,t=!0){t&&!Ih&&(Ih=!0,Et({type:"error",message:e}));let o=document.getElementById("loading");o||(o=document.createElement("div"),o.id="loading",document.body.appendChild(o)),o.style.opacity=1,o.classList.add("failed"),o.textContent=e+" ";let n=document.createElement("button");n.textContent="Try again",n.style.font="inherit",n.style.marginLeft="8px",n.addEventListener("click",()=>location.reload()),o.appendChild(n)}function qh(){let e=document.getElementById("loading");return!!e&&e.isConnected&&e.style.opacity!=="0"}function Gh(e,t=()=>!1){addEventListener("error",()=>{qh()&&bn("The island could not load.")}),addEventListener("unhandledrejection",()=>{qh()&&bn("The island could not load.")}),e.domElement.addEventListener("webglcontextlost",o=>{o.preventDefault(),bn("The graphics context was lost.",!t())}),e.domElement.addEventListener("webglcontextrestored",()=>{location.reload()})}function Uh(e,t=6e3){let o=document.createElement("div");o.textContent=e,Object.assign(o.style,{position:"fixed",left:"50%",bottom:"18px",transform:"translateX(-50%)",color:"#efe9dc",font:"12px ui-monospace, Menlo, monospace",opacity:"0.85",pointerEvents:"none",textShadow:"0 1px 3px rgba(20,20,40,.7)",transition:"opacity .6s"}),document.body.appendChild(o),setTimeout(()=>{o.style.opacity="0",setTimeout(()=>o.remove(),700)},t)}function Vh(e,{phone:t,still:o,off:n,plain:r,ktx2Code:s,withTextures:a,decodeWorkers:i,room:h,letGo:x}){let p=t?2132760:2160296,c,u=!1;e.prefetch=()=>{if(u||o||!window.caches||document.hidden||navigator.connection?.saveData)return;u=!0;let l=K1(t);t&&s().catch(()=>{}),c=caches.open("isola-world").then(async v=>{if(await v.match(l))return null;let S=await fetch(l,{priority:"low"});if(!S.ok)return null;let y=0,m=await(S.body&&typeof TransformStream=="function"?new Response(S.body.pipeThrough(new TransformStream({transform(g,d){y+=g.byteLength,e.state==="loading"&&(e.progress=Math.max(e.progress||0,.55*Math.min(y/p,1))),d.enqueue(g)}}))):S).blob();return m.size!==p?null:(v.put(l,new Response(m)).catch(()=>{}),m)}).catch(()=>null),c.then(()=>setTimeout(()=>{c=null},15e3))},e.load=async()=>{if(e.state!=="idle"||n)return;e.state="loading",e.t0=performance.now();let l=e.T={};e.progress=0;let v=c;c=null;let S,y=r;try{S=i();let w=import("./interior-VCT5I3OG.js");w.catch(()=>{}),t&&(y=await a());let{loadInterior:m}=await w;await m({...h(),approaching:v,loader:y,phone:t,marks:l,onProgress:g=>{e.T===l&&e.state==="loading"&&(e.progress=Math.max(e.progress,g))}}),e.state="ready",window.INTERIOR_READY=!0,console.info(`house: in ${Math.round(performance.now()-e.t0)} ms`),e.pending&&(Vo().show("100%",null),window.HOUSE_WALK.enter())}catch(w){e.state="failed",Vo().hide(),console.error("the house failed to load",w)}finally{e.pending&&(e.pending=!1,x()),S?.(),y!==r&&y.ktx2Loader.dispose()}}}var Ni=8,oc=6,yg=1.8,wg=14,bg=.36,$h=2.8,Sg=.4;function jh({groundY:e,every:t=Sg,radius:o=.7,fade:n=$h}){let r=Array.from({length:Ni},()=>new ot(0,0,-1e4,0)),s={uPart:{value:r},uPartNow:{value:0},uPartOn:{value:1},uPartBox:{value:new ot(1,1,-1,-1)}},a=Array.from({length:oc},()=>({v:new ot,who:null,on:!1,age:9,from:0,force:0}));s.uBirdMark={value:a.map(w=>w.v)},s.uBirdMarkBox={value:new ot(1e9,1e9,-1e9,-1e9)};let i=-1e9,h=NaN,x=NaN,p=NaN,c=!1;function u(w){if(c)for(let m of a)m.on&&m.who===w&&(m.on=!1,m.age=0,m.from=m.v.z)}function l(w,m,g,d,b=1){if(Math.hypot(m-h,g-x)>wg){u(w);return}let _=null,E=null;for(let z of a)z.who===w&&z.v.z>0&&Math.hypot(z.v.x-m,z.v.y-g)<.3*d&&(!_||z.on)&&(_=z),!z.on&&(!E||z.v.z<E.v.z)&&(E=z);if(_?.on)return;u(w);let k=_||E;k&&(k!==_&&k.v.set(m,g,0,d),k.who=w,k.on=c=!0,k.age=0,k.force=b)}function v(w){let m=s.uBirdMarkBox.value;if(m.set(1e9,1e9,-1e9,-1e9),!!c){c=!1;for(let g of a){g.age+=w;let d=g.v;if(g.on)d.z+=(g.force*(1+.35*Math.exp(-g.age/.15))-d.z)*(1-Math.exp(-w/.065));else{let b=Math.min(1,g.age/yg);d.z=g.from*(1-b*b*(3-2*b))}if(d.z<.002&&!g.on){d.z=0;continue}c=!0,m.x=Math.min(m.x,d.x-d.w),m.y=Math.min(m.y,d.y-d.w),m.z=Math.max(m.z,d.x+d.w),m.w=Math.max(m.w,d.y+d.w)}}}let S=()=>{for(let w of r)w.set(0,0,-1e4,0);i=-1e9};function y(w,m){s.uPartNow.value=m;let g=Math.min(.1,Math.max(0,m-p))||0;if(p=m,Math.hypot(w.x-h,w.z-x)>2.5&&S(),h=w.x,x=w.z,v(g),w.y-e(w.x,w.z)>2.6)r[0].w=0;else{if(m-i>t&&r[0].w>0&&Math.hypot(w.x-r[1].x,w.z-r[1].y)>.05){for(let b=Ni-1;b>1;b--)r[b].copy(r[b-1]);r[1].set(w.x,w.z,m,1),i=m}r[0].set(w.x,w.z,m,1)}let d=s.uPartBox.value;d.set(1e9,1e9,-1e9,-1e9);for(let b of r)b.w>0&&m-b.z<n&&(d.x=Math.min(d.x,b.x-o),d.y=Math.min(d.y,b.y-o),d.z=Math.max(d.z,b.x+o),d.w=Math.max(d.w,b.y+o))}return{uniforms:s,update:y,clear:S,tread:l,lift:u,marks:a,on:s.uPartOn}}var Wi=(e=.7,t=$h)=>`
uniform vec4 uPart[${Ni}]; uniform float uPartNow, uPartOn; uniform vec4 uPartBox, uBirdMark[${oc}], uBirdMarkBox;
vec2 walkerPush(vec2 xz) {
  if (uPartOn < .5 || any(lessThan(xz, uPartBox.xy)) || any(greaterThan(xz, uPartBox.zw))) return vec2(0.);
  vec2 push = vec2(0.); float best = 0.;
  for (int i = 0; i < ${Ni-1}; i++) {
    vec4 a = uPart[i], b = uPart[i + 1];
    if (a.w < .5) continue;
    if (b.w < .5) b = a;
    vec2 ab = b.xy - a.xy; float t = clamp(dot(xz - a.xy, ab) / max(dot(ab, ab), 1e-6), 0., 1.);
    vec2 d = xz - (a.xy + ab * t); float r = length(d);
    float w = (1. - smoothstep(.12, ${e.toFixed(2)}, r)) * (1. - smoothstep(0., ${t.toFixed(2)}, uPartNow - mix(a.z, b.z, t)));
    if (w > best) { best = w; push = (r > 1e-4 ? d / r : vec2(0.)) * w * ${bg.toFixed(2)}; }
  }
  return push;
}
vec2 partPush(vec2 xz) {
  vec2 push = walkerPush(xz);
  if (uPartOn < .5 || any(lessThan(xz, uBirdMarkBox.xy)) || any(greaterThan(xz, uBirdMarkBox.zw))) return push;
  for (int i = 0; i < ${oc}; i++) { vec4 m = uBirdMark[i]; vec2 d = xz - m.xy; float r = length(d); if (m.z > 0. && r < m.w) push += d / max(r, .004) * m.z * (1. - smoothstep(.22 * m.w, m.w, r)); }
  return push * min(1., 1.25 / max(length(push), 1e-4));
}
`;var Kh=3,gt=1,rc={desk:4,phone:4.4},Zh={desk:1.45,phone:1.18},ac=(e,t="desk")=>Math.pow(rc[t]/Math.max(e,rc[t]),Zh[t]),nc=26,_g={desk:[[2.4,6],[3.8,5],[6,4],[9,4],[13,3],[18,3],[26,2]],phone:[[2.5,5],[4.4,4],[5.8,3],[7.6,3],[10.5,2],[16,2],[25,2]]},sc={desk:2600,phone:1650},dr=32,Xh=8192,lo={desk:1200,phone:1e3,near:3.2,far:7.2},Qh=.33,Yh=(e,t)=>Math.ceil(lo[t]*ac(Math.max(0,e-.12),t)/dr),Eg=(e,t,o)=>Math.ceil(Math.min(t.blades,Math.ceil(sc[o]*ac(Math.max(0,e-.12),o)))/dr),Mg=(e,t)=>{let o=Math.min(1,Math.max(0,(e-.12-lo.near)/(lo.far-lo.near)));return Math.ceil(lo[t]*Math.min(1,1.6*(1-o*o*(3-2*o)))/dr)},kg=e=>_g[e].map(([t,o],n,r)=>{let s=n?r[n-1][0]:0;return{to:t,pairs:o,from:s,blades:Math.ceil(sc[e]*ac(s,e))}});function Jh(e,t,o,n=320){let r=new Uint16Array(n*n*4),s=xa.toHalfFloat;for(let i=0,h=0;i<n;i++)for(let x=0;x<n;x++){let p=e.x+(x+.5)/n*e.z,c=e.y+(i+.5)/n*e.w,u=t(p,c);r[h++]=s(u),r[h++]=s(u>-.06?Math.max(-.5,Math.min(1,o(p,c))):-.5),r[h++]=s(N1(p,c)[0]),r[h++]=s(W1(p,c))}let a=new ko(r,n,n,tn,Uo);return a.magFilter=a.minFilter=Qt,a.generateMipmaps=!1,a.needsUpdate=!0,a.name="turf-map",a}var zg={x:[3.04,6.36],z:[.8,1.62]},Lg={x:[.44,1.3],z:[.8,1.35]},Tg=`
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

  // blades in five stand loose, and the rest belong to one of the square's ${nc} tufts, which lie anywhere, over its edge too: a few broad and full, most small.
  ivec2 plot=ivec2(aSquare.xy); vec3 h=lots(ivec3(n,plot)), g=lots(ivec3(n,plot)+ivec3(0,911,377));
  int whose=int(g.x*g.x*${nc}.); vec3 tuft=lots(ivec3(whose,plot)+ivec3(5003,0,0)), t2=lots(ivec3(whose,plot)+ivec3(7001,0,0));
  vec2 heart=aSquare.xy+fract(aSquare.z*1.37+(float(whose)+1.)*vec2(.7548776662,.5698402910))+.34*(t2.xy-.5), from; float wide=mix(.135,.040,sqrt(float(whose)/${nc}.))*(.6+.8*t2.z), turn=6.2831853*g.y;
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
  if(in_>-.40){ vec2 cell_=(root-uWalkStoneBox.xy)/${Hs.toFixed(2)}-.5; for(int k_=0;k_<4;k_++){ vec2 c_=floor(cell_)+vec2(k_-2*(k_/2),k_/2)+.5; vec4 st_=texture2D(uWalkStones,c_*${Hs.toFixed(2)}/uWalkStoneBox.zw); if(st_.b>0.){ vec2 o_=root-uWalkStoneBox.xy-c_*${Hs.toFixed(2)}-(st_.rg*2.-1.)*${F1.toFixed(2)}; float r_=st_.b*${I1.toFixed(2)}, d_=length(o_); if(d_<r_+.010)return; float p_=1.-smoothstep(r_,r_+.34,d_); nigh_=max(nigh_,1.-smoothstep(r_*1.3,r_+.34,d_)); if(p_>rock_){ rock_=p_; away_=o_/max(d_,1e-4); } } } }


  float hang_=in_>-.36?smoothstep(.56,.72,gpNoise(root*.85+131.)+.10*(gpNoise(root*3.1+17.)-.5))*(1.-nigh_):0.;
  float verge_=0., step_=0.; if(in_>-.36){ verge_=vergeAt(root,in_); if(verge_>.01&&vergeBare(root,verge_)>.61-.16*h.y)return; step_=smoothstep(-.25,.015,in_+.09*(gpNoise(root*2.7+61.)-.5)); if(h.z>1.-.10*step_*step_*(1.-hang_))return; held=mix(1.,mix(.33,.92,hang_),step_)*(.80+.40*tuft.y); sink=-.022*smoothstep(.45,1.,verge_); }
  else if(worn>.002){ held=max(held,.70*(.80+.40*tuft.y)); sink=0.; }
  float rim=turfRim(root,soil.r,tuft.y); if(rim<.05)return;

  float mass=turfMass(stand,.10);
  float day_=greenSun(stand); mass=mix(mass,1.,.82*day_);

  

  float swell=soil.b, hill=sceneTurfHill(root);
  float L=(.150+.120*h.x*h.x+.02*h.y)*(.76+.46*swell)*mix(.86,1.12,hill)*(.80+.42*smoothstep(.30,.72,gpNoise(root*1.7+13.)))*held*(1.-.12*over_)*smoothstep(.0,.07,soil.g)*mix(mix(.46,1.16,tuft.x*tuft.x),1.,smoothstep(.10,.42,soil.g))*mix(.94,1.,smoothstep(.05,.36,soil.r))*mix(.86,1.06,rim*(2.-rim));

  vec2 home_=vec2(.6436*root.x-.7654*(root.y+1.),.7654*root.x+.6436*(root.y+1.)); float bank_=max(${[zg,Lg].map(({x:e,z:t})=>`min(min(home_.x-(${e[0].toFixed(2)}),${e[1].toFixed(2)}-home_.x),min(${t[1].toFixed(2)}-home_.y,home_.y-${(t[0]-.4).toFixed(2)}))`)});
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

  float a=${O1.toFixed(3)}+.42*sin(.21*root.x+.13*root.y)+.30*sin(.37*root.y-.16*root.x+1.7)+2.6*(h.z-.5)+.9*(gpNoise(root*.9+41.)-.5); vec2 own=vec2(cos(a),sin(a)), out_=from/max(length(from),.001), way=normalize(own+.22*out_*smoothstep(.0,.05,length(from))+.001);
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
`,Rg=`
varying vec3 vC; varying float vAcross;
void main(){
  gl_FragColor=vec4(vC*(1.-.10*smoothstep(-.35,.35,-vAcross)),1.);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}
`,Ag=[],Oi=[],Dg=(e,t)=>e.d<t.d?-1:e.d>t.d?1:0;function Bg(e,t,o,n,r){for(let s=0;s<e.length;s++){let{normal:a,constant:i}=e[s];if(!(a.x*(t+(a.x>0?gt+.35:-.35))+a.y*(a.y>0?r+.35:n)+a.z*(o+(a.z>0?gt+.35:-.35))+i>0))return!1}return!0}function Hg(e,t){let o=e.image.width,n=e.image.data,r=xa.fromHalfFloat,s=l=>Math.floor((t.x+(l+.5)/o*t.z)/gt),a=l=>Math.floor((t.y+(l+.5)/o*t.w)/gt),i=s(0),h=a(0),x=s(o-1)-i+1,p=a(o-1)-h+1,c=new Float64Array(x*p).fill(1/0),u=new Float64Array(x*p).fill(-1/0);for(let l=0;l<o;l++)for(let v=0;v<o;v++){let S=(l*o+v)*4,y=r(n[S]);if(r(n[S+1])<=0||y<.05)continue;let w=(s(v)-i)*p+a(l)-h;c[w]=Math.min(c[w],y),u[w]=Math.max(u[w],y)}return{a:i,c:h,w:x,h:p,low:c,high:u}}function Ng(e,t,o,n,r){let{a:s,c:a,w:i,h,low:x,high:p}=n,c=o.at(-1).to,u=0,l=Math.max(s,Math.floor((e.x-c)/gt)),v=Math.min(s+i-1,Math.floor((e.x+c)/gt)),S=Math.max(a,Math.floor((e.z-c)/gt)),y=Math.min(a+h-1,Math.floor((e.z+c)/gt));for(let w=l;w<=v;w++)for(let m=S;m<=y;m++){let g=w*gt,d=m*gt,b=Math.max(g-e.x,0,e.x-g-gt),_=Math.max(d-e.z,0,e.z-d-gt);if(b*b+_*_>c*c*1.0001)continue;let E=(w-s)*h+m-a,k=x[E],z=p[E];if(z<k)continue;let f=Math.max(k-e.y,0,e.y-z),M=Math.sqrt(b*b+f*f+_*_);if(M>=c||t&&!Bg(t,g,d,k,z))continue;let L=Ag[u]||={x:.5,z:.5,d:.5,level:0},R=0;for(;R<o.length&&!(M<o[R].to);)R++;L.x=g,L.z=d,L.d=M,L.level=R,Oi[u++]=L}Oi.length=u,Oi.sort(Dg);for(let w=0;w<u;w++)r(Oi[w]);return u}var Wg=(e,{from:t,to:o})=>{let n=Math.max(t,.4*o),r=Math.min(1,Math.max(0,(e-n)/(.99*o-n)));return r*r*(3-2*r)};function Og(e,t,o){let n=new Uint8Array(e.w*e.h),{width:r,height:s,data:a}=t?.image||{};if(!a||!o)return n;for(let i=0,h=2;i<s;i++)for(let x=0;x<r;x++,h+=4){let p=(a[h]/255-.5)*2*H1;if(p<-Qh||p>.06)continue;let c=Math.floor((o.x+(x+.5)/r*o.z)/gt)-e.a,u=Math.floor((o.y+(i+.5)/s*o.w)/gt)-e.c;c>=0&&u>=0&&c<e.w&&u<e.h&&(n[c*e.h+u]=1)}return n}function e2(e,t,o,n){t.uTurf.value=o;let r=kg(e),s=new Jn,a=new Le,i=new It,h=new Me;s.name="fine_turf";let x=new St({side:ct,defines:{SHADE_AT_POINTS:1,LOW_FROM:Xh,LOW_MOST:lo[e].toFixed(1),LOW_NEAR:lo.near.toFixed(1),LOW_FAR:lo.far.toFixed(1),EDGE_IN:Qh.toFixed(2),TURF_FALL:Zh[e].toFixed(3),DAY_REACH:e==="phone"?".55":".68",...e==="phone"?{EASED:1}:{}},vertexShader:Dn+an+Ts+Wi()+Cn+kd+fi+Tg,fragmentShader:Rg,uniforms:{...t,uMost:{value:sc[e]},uReach:{value:r.at(-1).to},uFull:{value:rc[e]},uPx:{value:.001}}});x.name="fine turf";let p=Hg(o,n),c=(d,b)=>(Math.round(d/gt)-p.a)*p.h+Math.round(b/gt)-p.c,u=Og(p,t.uTread?.value,t.uTreadFrame?.value),l=u.reduce((d,b)=>d+b,0),v=[...r,{from:0,to:lo.far,pairs:e==="phone"?2:3,blades:lo[e]}].map((d,b)=>{let _=new Hf,E=b<r.length?r[b+1]:null,k=d.pairs+(E&&E.pairs<d.pairs?10*E.pairs:0),z=[],f=[],M=Math.ceil(d.blades/dr)*Math.ceil(Math.PI*((d.to/gt+1.5)**2-Math.max(0,d.from/gt-1)**2))+(b<r.length?0:l*Yh(lo.far,e));for(let A=0,T=0;A<dr;A++,T+=d.pairs*2)for(let W=0;W<d.pairs;W++)z.push(W,-1,k,W,1,k),W&&(f.push(T+W*2-2,T+W*2-1,T+W*2),W<d.pairs-1&&f.push(T+W*2-1,T+W*2+1,T+W*2));_.setAttribute("position",new dt(z,3)),_.setIndex(f);let L=new zf(new Float32Array(M*4),4);L.setUsage(xs),_.setAttribute("aSquare",L),_.instanceCount=0;let R=new Re(_,x);return R.name="fine_turf",R.frustumCulled=R.castShadow=R.matrixAutoUpdate=!1,R.raycast=()=>{},R.renderOrder=-1,R.layers.set(Kh),s.add(R),{m:R,g:_,squares:L,most:M,count:0}}),S=()=>{for(let d of v)d.m.visible=d.count>0,d.g.instanceCount=d.count,d.count&&(d.squares.clearUpdateRanges(),d.squares.addUpdateRange(0,d.count*4),d.squares.needsUpdate=!0)},y=({x:d,z:b,d:_,level:E})=>{let k=v[E],z=Math.sin(d*12.9898+b*78.233)*43758.5453,f=k.squares.array,M=.99*Wg(_,r[E]);for(let R=0,A=Math.min(Eg(_,r[E],e),k.most-k.count);R<A;R++){let T=k.count++*4;f[T]=d,f[T+1]=b,f[T+2]=z-Math.floor(z),f[T+3]=R*dr+M}let L=u[c(d,b)];if(L||_<lo.far){let R=v.at(-1),A=R.squares.array,T=Math.max(_<lo.far?Mg(_,e):0,L?Yh(_,e):0);for(let W=0,B=Math.min(T,R.most-R.count);W<B;W++){let N=R.count++*4;A[N]=d,A[N+1]=b,A[N+2]=z-Math.floor(z),A[N+3]=Xh+W*dr}}},w=new Map,m=(d,b)=>{let _=c(d,b),E=w.get(_);return E||w.set(_,E=new et(new j(d-.35,p.low[_]-.05,b-.35),new j(d+gt+.35,p.high[_]+.5,b+gt+.35))),E},g={group:s,levels:r,material:x,on:!0,squares:0,update(d,b){if(s.visible=g.on&&d.position.y<24,!!s.visible){d.layers.enable(Kh),d.updateMatrixWorld(),i.setFromProjectionMatrix(a.multiplyMatrices(d.projectionMatrix,d.matrixWorldInverse)),b.getDrawingBufferSize(h),x.uniforms.uPx.value=2/(d.projectionMatrix.elements[5]*h.y);for(let _ of v)_.count=0;g.squares=Ng(d.position,i.planes,r,p,y),S()}},cut(d){if(!d||!s.visible)return;let b=NaN,_=NaN,E=!1;g.squares=0;for(let k of v){let z=k.squares.array,f=0;b=NaN;for(let M=0;M<k.count;M++){let L=M*4;(z[L]!==b||z[L+1]!==_)&&(b=z[L],_=z[L+1],E=d.hides(m(b,_)),!E&&k!==v.at(-1)&&g.squares++),!E&&(f!==M&&z.copyWithin(f*4,L,L+4),f++)}k.count=f}S()}};return g}function Pg(e){let t={},o=[];for(let[n,[r,s,a]]of Object.entries(lh)){let i=r*s,h=a==="b",x=new Uint8Array((h?e.nb:e.nv)*i);o.push({name:n,dst:x,stride:i,blade:h}),t[n]=x.buffer}return{views:t,put(n,r){let s=e.segments[n];for(let{name:a,dst:i,stride:h,blade:x}of o)i.set(new Uint8Array(r[a]),(x?s.b0:s.v0)*h)}}}var t2=e=>e&&{rans:e.rans.slice(),bits:e.bits.slice()};async function Cg(e,t,{workerUrl:o,workers:n=4,twins:r=!1}={}){let s=sh(e),a=s.segments,i=Math.min(a.length,n),h=Pg(s),x=async()=>{let u=ah(V0(s,e));for(let[l,v]of a.entries()){await new Promise(w=>setTimeout(w,0));let{a:S,b:y}=U0(s,e,t,v);h.put(l,ih(u,s.params,v,S,y,r))}return{header:s,views:h.views}};if(!o||i<1||typeof Worker>"u")return x();let p=[],c;try{await new Promise((u,l)=>{let v=0,S=0;c=Ps(15,()=>l(new Error("the workers say nothing")));let y=w=>{if(v>=a.length)return;let m=v++,{a:g,b:d}=U0(s,e,t,a[m]),b={i:m,seg:a[m],params:s.params,twins:r,a:t2(g),b:t2(d)};w.tables||(b.tables=V0(s,e).slice(),w.tables=!0),w.postMessage(b,[b.a.rans.buffer,b.a.bits.buffer,...b.b?[b.b.rans.buffer,b.b.bits.buffer]:[],...b.tables?[b.tables.buffer]:[]])};for(let w=0;w<i;w++){let m=new Worker(o,{type:"module"});m.onmessage=({data:g})=>{if(c.heard(),g.error){l(new Error("meadow worker: "+g.error));return}try{h.put(g.i,g.views)}catch(d){l(d);return}++S===a.length?u():y(m)},m.onerror=g=>l(g.error||new Error("meadow worker: "+(g.message||"failed to start"))),p.push(m),y(m)}})}catch(u){return console.warn("meadow: decoding on the main thread ("+u.message+")"),x()}finally{c?.end();for(let u of p)u.terminate()}return{header:s,views:h.views}}var Pi=class{constructor(t,o){this.name=G0,this.parser=t,this.opts=o,this.decoded=null,this.ms=0}loadBufferView(t){let o=this.parser.json.bufferViews[t].extensions?.[G0];return o?(this.decoded||(this.decoded=this.parser.getDependency("buffer",o.buffer).then(n=>{let r=performance.now();return Cg(n,this.opts.rest,this.opts).then(s=>(this.ms=performance.now()-r,s))})),this.decoded.then(n=>n.views[o.stream])):null}};var Un=e=>+(e/1048576).toFixed(1),Ci="isola-visit";function o2(e){let t=e.isInterleavedBufferAttribute?e.data:e;return t.array?t.array.BYTES_PER_ELEMENT:t.userData&&t.userData.bpe||(e.normalized?2:4)}function Fg(e){let t=new Set,o=0,n={};return e.traverse(r=>{if(!r.isMesh||!r.geometry)return;let s=r.geometry,a=0;for(let h of Object.values(s.attributes)){let x=h.isInterleavedBufferAttribute?h.data:h;t.has(x)||(t.add(x),a+=(h.isInterleavedBufferAttribute?x.stride*x.count:h.count*h.itemSize)*o2(h))}s.index&&!t.has(s.index)&&(t.add(s.index),a+=s.index.count*o2(s.index)),o+=a;let i=r.name.replace(/_c\d+(_c\d+)?$/,"")||r.material&&r.material.name||"?";n[i]=(n[i]||0)+a}),{bytes:o,by:n}}function Ig(e,t=[]){let o=new Set,n=0,r=[],s=a=>{if(!a||!a.isTexture||a.isRenderTargetTexture||o.has(a)||!a.image)return;o.add(a);let i=a.image,h=i.width||0,x=i.height||0;if(!h||!x)return;let p=h*x*(a.isCompressedTexture?1:4)*(a.generateMipmaps||a.isCompressedTexture&&a.mipmaps&&a.mipmaps.length>1?4/3:1);n+=p,r.push({name:a.name||(i.src||"").split("/").pop().replace(/\?.*$/,"")||"unnamed",w:h,h:x,mb:Un(p)})};e.traverse(a=>{let i=a.material?[].concat(a.material):[];for(let h of i){for(let x of["map","alphaMap","emissiveMap","normalMap","roughnessMap"])s(h[x]);if(h.uniforms)for(let x of Object.values(h.uniforms))s(x&&x.value)}});for(let a of t)s(a);return r.sort((a,i)=>i.mb-a.mb),{bytes:n,list:r}}function n2(e){let{renderer:t,scene:o}=e,n=[],r=!1,s=null;try{let p=localStorage.getItem(Ci);(p==="loading"||p==="ready")&&(s="died while "+p),localStorage.setItem(Ci,"loading")}catch{}addEventListener("pagehide",()=>{try{localStorage.setItem(Ci,"left")}catch{}});let a=null,i=-1e9,h=(p=!0)=>{let c=performance.now();(p||!a||c-i>1e4)&&(a={geo:Fg(o),tex:Ig(o,e.extraTextures||[])},i=c);let{geo:u,tex:l}=a,v=(e.targets?e.targets():[]).map(_=>({..._,mb:Un(_.w*_.h*_.bpp)})),S=+v.reduce((_,E)=>_+E.mb,0).toFixed(1),y=n.slice().sort((_,E)=>_-E),w=y.length?{median:+y[y.length>>1].toFixed(1),p90:+y[Math.floor(y.length*.9)].toFixed(1),n:y.length}:null,m=performance.memory?Un(performance.memory.usedJSHeapSize):null,g=e.load?e.load():{},d=_=>g[_]===void 0?null:Math.round(g[_]-g.t0),b=t.domElement;return{build:e.build,ua:navigator.userAgent,tier:e.tier?e.tier():null,dpr:+t.getPixelRatio().toFixed(2),canvas:[b.width,b.height],css:[innerWidth,innerHeight],geometryMB:Un(u.bytes),geometryBy:Object.fromEntries(Object.entries(u.by).sort((_,E)=>E[1]-_[1]).slice(0,12).map(([_,E])=>[_,Un(E)])),texturesMB:Un(l.bytes),textures:l.list.slice(0,12),targetsMB:S,targets:v,totalMB:+(Un(u.bytes)+Un(l.bytes)+S+(m||0)).toFixed(0),heapMB:m,frame:w,programs:(t.info.programs||[]).length,load:{fetched:d("fetched"),parsed:d("parsed"),meadow:d("meadow"),visited:d("visited"),ready:d("ready"),meadowFetched:d("meadowFetched"),meadowReady:d("meadowReady")},ready:r,lastVisit:s}};window.STATS=()=>h(!0);let x=null;if(e.overlay){x=document.createElement("pre"),x.id="stats",x.style.cssText="position:fixed;left:calc(8px + env(safe-area-inset-left,0px));top:calc(8px + env(safe-area-inset-top,0px));z-index:50;margin:0;padding:6px 8px;font:11px/1.35 ui-monospace,Menlo,monospace;color:#f4efe3;background:rgba(20,22,36,.62);border-radius:6px;pointer-events:none;white-space:pre;",document.body.appendChild(x);let p=()=>{let c=h(!1),u=c.tier||{};x.textContent=[`${c.build}  ${u.memory?"phone tier":"desktop tier"}${u.touch?" touch":""}  dpr ${c.dpr}  ${c.canvas[0]}x${c.canvas[1]}`,`gpu  geo ${c.geometryMB} + tex ${c.texturesMB} + targets ${c.targetsMB}${c.heapMB!=null?" + heap "+c.heapMB:""} = ${c.totalMB} MB`,`frame ${c.frame?c.frame.median+" ms (p90 "+c.frame.p90+")":"-"}  programs ${c.programs}${u.applied&&u.applied.length?"  ladder "+JSON.stringify(u.applied):""}`,`load  fetch ${c.load.fetched}  parse ${c.load.parsed}  build ${c.load.visited}  ready ${c.load.ready} ms  meadow ${c.load.meadowReady} ms`,c.lastVisit?`last visit: ${c.lastVisit}`:""].filter(Boolean).join(`
`)};setInterval(p,1e3),setTimeout(p,100)}return{frame(p){p>0&&p<500&&(n.push(p),n.length>240&&n.shift())},ready(){r=!0;try{localStorage.setItem(Ci,"ready")}catch{}},snapshot:h}}var qg=.7,a2=.7,s2=1.3,Gg=1.5,ic=.25,Ug=[2,3],Vg=.1,r2=.62,$g=4;function i2({camera:e,grid:t,eye:o=1.8,pad:n=qg}){let r={grid:t,boxes:[],lines:[],trunk:null,eye:o,pad:n,room:1,close:!1,hold:!1};function s(y){let m=y.geometry.attributes.position;y.updateWorldMatrix(!0,!1);let g=new j,d=new et().setFromObject(y),b={N:112,x0:d.min.x,z0:d.min.z,cw:(d.max.x-d.min.x)/112,ch:(d.max.z-d.min.z)/112,h:new Float32Array(12544).fill(-1e9)};for(let _=0;_<m.count;_++){g.fromBufferAttribute(m,_).applyMatrix4(y.matrixWorld);let E=Math.min(111,Math.max(0,Math.floor((g.x-b.x0)/b.cw))),z=Math.min(111,Math.max(0,Math.floor((g.z-b.z0)/b.ch)))*112+E;g.y>b.h[z]&&(b.h[z]=g.y)}for(let _=0;_<6;_++){let E=b.h.slice();for(let k=0;k<112;k++)for(let z=0;z<112;z++){let f=k*112+z;if(E[f]>-1e8)continue;let M=-1e9;for(let[L,R]of[[1,0],[-1,0],[0,1],[0,-1]]){let A=z+L,T=k+R;if(A<0||T<0||A>=112||T>=112)continue;let W=E[T*112+A];W>M&&(M=W)}M>-1e8&&(b.h[f]=M)}}for(let _=0;_<12544;_++)b.h[_]<-1e8&&(b.h[_]=0);r.grid=b}function a(y,w){let m=r.grid;if(!m)return 0;let g=(y-m.x0)/m.cw-.5,d=(w-m.z0)/m.ch-.5;if(g<-1||d<-1||g>m.N||d>m.N)return 0;let b=Math.min(m.N-2,Math.max(0,Math.floor(g))),_=Math.min(m.N-2,Math.max(0,Math.floor(d))),E=Math.min(1,Math.max(0,g-b)),k=Math.min(1,Math.max(0,d-_)),z=m.h,f=m.N,M=z[_*f+b]*(1-E)+z[_*f+b+1]*E,L=z[(_+1)*f+b]*(1-E)+z[(_+1)*f+b+1]*E;return M*(1-k)+L*k}let i=new j,h=new j;function x(y,w,m){y.updateWorldMatrix(!0,!1),y.geometry.computeBoundingBox();let g=new j;y.matrixWorld.decompose(new j,new Wt,g);let d=y.geometry.boundingBox.clone();d.min.x-=w/g.x,d.max.x+=w/g.x,d.min.y-=w/g.y,d.max.y+=w/g.y,d.min.z-=w/g.z,d.max.z+=w/g.z,r.boxes.push({mat:y.matrixWorld.clone(),inv:y.matrixWorld.clone().invert(),bb:d,tag:m})}function p(y,w,m=[]){y.updateWorldMatrix(!0,!1);let g=y.geometry.attributes.position,d=new j,b=[],_=0,E=0,k=-1e9;for(let B=0;B<g.count;B+=Math.max(1,Math.floor(g.count/2e3)))d.fromBufferAttribute(g,B).applyMatrix4(y.matrixWorld),b.push([d.x,d.z]),_+=d.x,E+=d.z,k=Math.max(k,d.y);_/=b.length,E/=b.length;let z=0,f=0,M=0;for(let[B,N]of b)z+=(B-_)**2,f+=(B-_)*(N-E),M+=(N-E)**2;let L=.5*Math.atan2(2*f,z-M),R=Math.cos(L),A=Math.sin(L),T=1e9,W=-1e9;for(let[B,N]of b){let F=(B-_)*R+(N-E)*A;T=Math.min(T,F),W=Math.max(W,F)}r.lines.push({ax:_+R*T,az:E+A*T,bx:_+R*W,bz:E+A*W,r:w,top:k+w,gaps:m.map(([B,N])=>(B-_)*R+(N-E)*A-T),long:W-T})}let c={r:0,slope:0,to:0};function u(y,w){let m=1e9;for(let b of y.gaps)Math.abs(b-w)<Math.abs(m)&&(m=b-w);let g=Math.abs(m),d=Math.min(1,Math.max(0,(g-Vg)/r2));return c.r=y.r*d*d*(3-2*d),c.slope=y.r*6*d*(1-d)/r2,c.to=g>1e8||g<.02?0:Math.sign(m),c}function l(y,w){let m=y.dot(w);m<0&&y.addScaledVector(w,-m)}function v(y){let w=1e9;for(let g of r.boxes)w=Math.min(w,g.bb.clampPoint(i.copy(y).applyMatrix4(g.inv),i).applyMatrix4(g.mat).distanceTo(y));for(let g of r.lines){let d=g.bx-g.ax,b=g.bz-g.az,_=Math.min(1,Math.max(0,((y.x-g.ax)*d+(y.z-g.az)*b)/(d*d+b*b||1)));w=Math.min(w,Math.hypot(Math.max(0,Math.hypot(y.x-g.ax-_*d,y.z-g.az-_*b)-g.r),Math.max(0,y.y-g.top)))}let m=r.trunk;return m&&(w=Math.min(w,Math.hypot(Math.max(0,Math.hypot(y.x-m.x,y.z-m.z)-m.r),Math.max(0,y.y-m.top)))),w}function S(y,w=!1){let m=e.position;if(!w)for(let E of r.boxes){if(i.copy(m).applyMatrix4(E.inv),!E.bb.containsPoint(i))continue;let k=[i.x-E.bb.min.x,E.bb.max.x-i.x,1/0,E.bb.max.y-i.y,i.z-E.bb.min.z,E.bb.max.z-i.z],z=0;for(let f=1;f<6;f++)k[f]<k[z]&&(z=f);z===0?i.x=E.bb.min.x:z===1?i.x=E.bb.max.x:z===3?i.y=E.bb.max.y:z===4?i.z=E.bb.min.z:i.z=E.bb.max.z,m.copy(i.applyMatrix4(E.mat)),y&&(h.set(z===0?-1:z===1?1:0,z===3?1:0,z===4?-1:z===5?1:0).transformDirection(E.mat),l(y,h))}for(let E of r.lines){if(m.y>E.top)continue;let k=E.bx-E.ax,z=E.bz-E.az,f=k*k+z*z||1,M=Math.min(1,Math.max(0,((m.x-E.ax)*k+(m.z-E.az)*z)/f)),L=m.x-(E.ax+M*k),R=m.z-(E.az+M*z),A=Math.hypot(L,R),T=E.gaps?.length?u(E,M*E.long):(c.r=E.r,c.slope=c.to=0,c);if(A<T.r){let W=T.r/Math.max(A,1e-4);if(m.x=E.ax+M*k+L*W,m.z=E.az+M*z+R*W,y&&A>1e-4){let B=k/E.long*T.to,N=z/E.long*T.to,F=1/Math.hypot(1,T.slope),O=Math.min(0,y.x*L/A+y.z*R/A);l(y,h.set((L/A+B*T.slope)*F,0,(R/A+N*T.slope)*F)),y.x-=B*O*.8,y.z-=N*O*.8}}}let g=r.trunk;if(g&&m.y<g.top){let E=m.x-g.x,k=m.z-g.z,z=Math.hypot(E,k);if(z<g.r){let f=g.r/Math.max(z,1e-4);m.x=g.x+E*f,m.z=g.z+k*f,y&&z>1e-4&&l(y,h.set(E/z,0,k/z))}}if(w)return;let d=v(m);r.close=d<Ug[r.close?1:0];let b=r.close?Math.min(e.near,ic):r.was&&!r.hold?Gg:e.near;r.was=r.close,b!==e.near&&(e.near=b,e.updateProjectionMatrix());let _=Math.max(0,a(m.x,m.z))+r.eye;m.y<_?(m.y=_,y&&y.y<0&&(y.y=0)):y&&y.y<0&&(y.y=Math.max(y.y,-$g*(m.y-_)))}return{COLLIDE:r,solid:v,groundY:a,registerBox:x,registerLine:p,buildGroundGrid:s,collideCamera:S}}function jg(e,t){e?.addEventListener("animationend",o=>{o.animationName==="tip-fade"&&e.classList.add("gone")}),t?.addEventListener?.("change",()=>{t.matches&&e?.classList.remove("gone")})}var Kg=[[0,1],[3,1],[5,1],[7,.8],[9,.6],[11,.4],[13,.2]],Xg=[...Array(8)].map((e,t)=>[Math.cos(t*Math.PI/4),Math.sin(t*Math.PI/4)]);function Yg(e,t,o){let n=0;for(let[r,s]of Kg){if(s<=n)break;for(let[a,i]of Xg){let h=Math.min(1,Math.max(0,(e(t+r*a,o+r*i)+.1)/.25));if(n=Math.max(n,s*h*h*(3-2*h)),!r)break}}return n}function Zg(){let t=0,o=0,n=!1;return(r,s,a,i)=>{if(r)return n=!0,t=o=0,a;let h=a-s;if(n&&(n=!1,t=h>0&&h<.6?h:0,o=0,t))return a-t;if(!(t>.001))return t=0,a;let x=o+6*t,p=Math.exp(-6*i),c=(t+x*i)*p;return o=(o-6*x*i)*p,t=Math.max(0,Math.min(c,h)),a-t}}function l2({camera:e,controls:t,canvas:o,hud:n,stickEl:r,collideCamera:s,fov0:a,touchFirst:i,onHeroKey:h,groundY:x=null,locked:p=()=>!1}){let c=n,u=0,l={on:!0,vel:new j,yaw:0,pitch:0,roll:0,lookX:0,lookY:0,drag:!1,lastX:0,lastY:0,fov0:a,push:{f:0,r:0}};function v(){let N=new j;e.getWorldDirection(N),l.pitch=Math.asin(fo.clamp(N.y,-1,1)),l.yaw=Math.atan2(-N.x,-N.z),l.roll=0,l.vel.set(0,0,0),l.lookX=l.lookY=0}let S={f:0,r:0},y=!1;function w(){document.body.classList.contains("touch")||(document.body.classList.add("touch"),y=!0,c.setAttribute("aria-label","Drag to look around. Use the stick to move."),jg(document.getElementById?.("turn"),globalThis.matchMedia?.("(orientation: landscape)")))}let m=N=>{N.pointerId===l.dragId&&(l.drag=!1,document.body.classList.remove("dragging"))};o.addEventListener("pointerdown",N=>{if(!(p()||!l.on||N.button>1)&&(N.pointerType==="touch"&&w(),!l.drag)){l.drag=!0,l.dragId=N.pointerId,l.lastX=N.clientX,l.lastY=N.clientY,document.body.classList.add("dragging");try{o.setPointerCapture(N.pointerId)}catch{}}}),addEventListener("pointermove",N=>{if(p()||!l.on||!l.drag||N.pointerId!==l.dragId)return;let F=N.pointerType==="touch"?.003:.0016,O=I=>Math.max(-150,Math.min(150,I));l.lookX-=O(N.clientX-l.lastX)*F,l.lookY-=O(N.clientY-l.lastY)*F,l.lastX=N.clientX,l.lastY=N.clientY}),addEventListener("pointerup",m),addEventListener("pointercancel",m),o.addEventListener("lostpointercapture",m),o.addEventListener("contextmenu",N=>{N.preventDefault(),l.drag&&m({pointerId:l.dragId})});let g=r.querySelector(".knob"),d={id:-1,cx:0,cy:0,R:40};function b(N){let F=N.clientX-d.cx,O=N.clientY-d.cy,I=Math.hypot(F,O),U=Math.min(I/d.R,1),$=I>0?F/I:0,H=I>0?O/I:0,D=U<.12?0:(U-.12)/.88;S.r=$*D,S.f=-H*D,g.style.transform=`translate(${($*U*d.R).toFixed(1)}px, ${(H*U*d.R).toFixed(1)}px)`}function _(N){N&&N.pointerId!==d.id||(d.id=-1,S.f=S.r=0,r.classList.remove("live"),g.style.transform="")}r.addEventListener("pointerdown",N=>{if(p()||d.id>=0)return;w();let F=r.getBoundingClientRect();d.cx=F.left+F.width/2,d.cy=F.top+F.height/2,d.id=N.pointerId,r.classList.add("live");try{r.setPointerCapture(N.pointerId)}catch{}b(N),N.preventDefault()}),r.addEventListener("pointermove",N=>{N.pointerId===d.id&&b(N)}),r.addEventListener("pointerup",_),r.addEventListener("pointercancel",_),r.addEventListener("lostpointercapture",_),i&&w();let E=Zg();function k(N){if(p())return;let O=N>0&&Math.abs(l.lookX)+Math.abs(l.lookY)<1e-7&&!B()?1:1-Math.exp(-N*14),I=l.lookX*O,U=l.lookY*O;l.lookX-=I,l.lookY-=U,l.yaw+=I,l.pitch=fo.clamp(l.pitch+U,-1.25,1.25);let $=l.yaw,H=l.pitch,D=Math.cos(H);l.push.f=(M.w?1:0)-(M.s?1:0)+S.f,l.push.r=(M.d?1:0)-(M.a?1:0)+S.r;let C=l.ground,V=C&&C.update(e.position,N),ee=!!(V&&V.walk),ae=ee?R.set(-Math.sin($),0,-Math.cos($)):R.set(-Math.sin($)*D,Math.sin(H),-Math.cos($)*D),X=A.set(Math.cos($),0,-Math.sin($)),ne=T.set(0,0,0);M.w&&ne.add(ae),M.s&&ne.sub(ae),M.d&&ne.add(X),M.a&&ne.sub(X),(S.f||S.r)&&ne.addScaledVector(ae,S.f).addScaledVector(X,S.r);let J=ne.lengthSq()>0,oe=x?Math.max(0,x(e.position.x,e.position.z)):0,he=x?Yg(x,e.position.x,e.position.z)*(1-Math.min(1,Math.max(0,(e.position.y-oe-6)/14))):0,Z=V?V.speed:18,te=Z+(Math.min(Z,9)-Z)*he;if(J){let se=ne.length();ne.multiplyScalar(te*Math.min(se,1)/se)}let Y=J?4:6;if(J&&(u+=N,u>=.65&&c.classList.add("used")),l.vel.lerp(ne,1-Math.exp(-N*Y)),!J&&l.vel.lengthSq()<1e-4&&l.vel.set(0,0,0),e.position.addScaledVector(l.vel,N),ee)C.constrain(e.position,l.vel,N);else{e.position.y<1.2&&(e.position.y=1.2,l.vel.y<0&&(l.vel.y=0));let se=e.position.x-14.5,de=e.position.z,ve=Math.hypot(se,de);ve>300&&(e.position.x=14.5+se*300/ve,e.position.z=de*300/ve)}l.roll=0,e.rotation.set(H,$,0,"YXZ");let Q=e.position.y;C?.guiding||s(l.vel,ee),e.position.y=E(ee,Q,e.position.y,N),t.target.copy(e.position).addScaledVector(ae,60)}let z=new Set(["w","a","s","d"]);function f(N){return N instanceof Element&&!!N.closest('input, select, textarea, [contenteditable="true"]')}addEventListener("keydown",N=>{if(p()||N.repeat||N.isComposing||N.metaKey||N.ctrlKey||N.altKey||f(N.target))return;let F=N.key.toLowerCase();if(F==="h"){l.ground?.guiding||h();return}z.has(F)&&(M[F]=!0,c.querySelector(`[data-key="${F}"]`).classList.add("held"),N.preventDefault())}),addEventListener("keyup",N=>{let F=N.key.toLowerCase();z.has(F)&&(M[F]=!1,c.querySelector(`[data-key="${F}"]`).classList.remove("held"))});let M={w:!1,a:!1,s:!1,d:!1};function L(){for(let N in M)M[N]=!1;c.querySelectorAll(".held").forEach(N=>N.classList.remove("held")),l.drag=!1,document.body.classList.remove("dragging"),l.lookX=l.lookY=0,l.vel.set(0,0,0),_()}addEventListener("blur",L),addEventListener("focusin",N=>{f(N.target)&&L()}),addEventListener("visibilitychange",()=>{document.hidden&&L()});let R=new j,A=new j,T=new j;function W(N){if(p()||!(M.w||M.a||M.s||M.d)||(e.getWorldDirection(R),R.y=0,R.lengthSq()<1e-6))return;R.normalize(),A.set(-R.z,0,R.x);let F=Math.max(t.getDistance(),8)*.2*N;T.set(0,0,0),M.w&&T.addScaledVector(R,F),M.s&&T.addScaledVector(R,-F),M.d&&T.addScaledVector(A,F),M.a&&T.addScaledVector(A,-F),e.position.add(T),t.target.add(T);let O=t.target.x-14.5,I=t.target.z,U=Math.hypot(O,I);if(U>260){let $=260/U,H=new j(O*($-1),0,I*($-1));t.target.add(H),e.position.add(H)}}function B(){return M.w||M.a||M.s||M.d||!!(S.f||S.r)||l.drag||l.vel.lengthSq()>1e-4||Math.abs(l.lookX)+Math.abs(l.lookY)>1e-4}return{FLY:l,MOVE:S,KEYS:M,syncFromCamera:v,fly:k,walk:W,releaseMovement:L,enableTouch:w,active:B,get touchActive(){return y}}}function c2({renderer:e,q:t,touchFirst:o,dev:n,knobs:r,mirrorTarget:s,onDprChange:a,light:i=!1,hooks:h={}}){let x=o||t.get("tier")==="phone"||i;x&&(r.shadow=2048),n&&t.get("shadow")&&(r.shadow=+t.get("shadow"));let p=T=>Math.min(T,i?1:x?1.5:2),c=p(devicePixelRatio),u=()=>t.get("dpr")?Math.max(.5,Math.min(+t.get("dpr")||c,c)):c,l=u(),v=x?2e6:42e5,S=T=>{let W=innerWidth*innerHeight*T*T;return W>v?T*Math.sqrt(v/W):T},y={on:!t.has("capture")&&t.get("tier")!=="full"&&!t.get("dpr"),readyAt:0,t0:performance.now(),dts:[],span:0,period:1/0,late:0,calm:0,lastDown:0,lastStepUp:0,step:0,applied:[],undo:[],ups:[],ladder:x?[{dpr:1.25},{dpr:1},{kuwHalf:!0},{shadow:1024},{shadowHold:!0}]:[{dpr:1.5},{dpr:1.25},{mirror:256},{shadow:2048},{shadow:1024},{mirrorHalf:!0},{samples:0},{bladeNear:.5},{dpr:1}]},w=1/0;function m(){e.setDrawingBufferSize(innerWidth,innerHeight,S(l)),a()}function g(T){l=T,m()}let d,b=!1;function _(){clearTimeout(d),b=!1,d=setTimeout(()=>{b=innerWidth>0&&innerHeight>0},100)}function E(){return b?(b=!1,m(),!0):!1}function k(){typeof matchMedia=="function"&&matchMedia(`(resolution: ${devicePixelRatio}dppx)`).addEventListener("change",()=>{c=p(devicePixelRatio),l=Math.min(u(),w),_(),k()},{once:!0})}k();function z(T){let W=[];if(T.dpr!==void 0){if(T.dpr>=l)return null;let B=w;w=T.dpr,g(Math.min(l,w)),W.push(()=>{w=B,g(Math.min(u(),w))})}if(T.mirror){let B=s();if(!B)return null;let N=B.width;B.setSize(T.mirror,T.mirror),W.push(()=>B.setSize(N,N))}if(T.shadow){let B=r.shadow;r.shadow=Math.min(r.shadow||4096,T.shadow),W.push(()=>{r.shadow=B})}if(T.mirrorHalf){let B=r.mirrorHalf;r.mirrorHalf=!0,W.push(()=>{r.mirrorHalf=B})}if(T.shadowHold){let B=r.shadowHold;r.shadowHold=!0,W.push(()=>{r.shadowHold=B})}if(T.kuwHalf&&h.kuwHalf){let B=h.kuwHalf(!0);W.push(()=>h.kuwHalf(B))}if(T.samples!==void 0&&h.samples){let B=h.samples(T.samples);W.push(()=>h.samples(B))}if(T.bladeNear!==void 0&&h.bladeNear){let B=h.bladeNear(T.bladeNear);W.push(()=>h.bladeNear(B))}return y.applied.push(T),console.info("tier: "+JSON.stringify(T)+" (late frames)"),()=>{for(let B of W)B();y.applied.splice(y.applied.lastIndexOf(T),1),console.info("tier: back from "+JSON.stringify(T))}}let f=2e3,M=1e4;function L(T){return T.sort((W,B)=>W-B),T[Math.floor(T.length*.1)]}if(y.on&&typeof requestAnimationFrame=="function"){let T=[],W=0,B=performance.now(),N=F=>{let O=F-B;B=F,O>0&&O<200&&(T.push(O),W+=O),W>=f&&T.length>=30&&(y.period=Math.min(y.period,L(T)),T.length=0,W=0),!y.readyAt&&performance.now()-y.t0<6e4&&requestAnimationFrame(N)};requestAnimationFrame(F=>{B=F,requestAnimationFrame(N)})}function R(T,W,B=20){if(T>=200||(y.dts.push(T),y.span+=T,y.span<f||y.dts.length<30))return;let N=y.dts;y.dts=[],y.span=0,y.period=Math.min(y.period,L(N));let F=Math.max(1.5*y.period,B),O=0;for(let U of N)U>F&&O++;if(y.late=O/N.length,y.late>.2){if(y.calm=0,W-y.lastDown<4e3&&y.lastStepUp<y.lastDown)return;for(;y.step<y.ladder.length;){let U=y.step++,$=z(y.ladder[U]);if($){y.undo.push({i:U,undo:$}),y.lastDown=W;break}}return}y.calm=y.late<.02?y.calm+f:0;let I=y.undo[y.undo.length-1];y.calm<M||!I||(y.ups[I.i]||0)>=2||(y.undo.pop(),I.undo(),y.step=I.i,y.ups[I.i]=(y.ups[I.i]||0)+1,y.calm=0,y.lastStepUp=W)}return{memory:x,light:i,TIER:y,get dpr(){return l},fitDpr:S,applyDpr:g,tierApply:z,tierStep:R,wholeLadder:()=>{for(let T of y.ladder)z(T);y.step=y.ladder.length},requestResize:_,resizeForFrame:E,get resizePending(){return b}}}function lc(e,t){let o=e.capabilities.getMaxAnisotropy();e.capabilities.getMaxAnisotropy=()=>Math.min(t,o)}function f2(e){let o=new Uint8Array(131072),n=30263;function r(c,u){let l=new Float32Array(c*u);for(let v=0;v<l.length;v++)n=Math.imul(n,1664525)+1013904223>>>0,l[v]=n/4294967296-.5;return(v,S)=>{let y=v*c/256,w=S*u/256,m=Math.floor(y),g=Math.floor(w),d=y-m,b=w-g,_=E=>l[E*c+m]*(1-d)+l[E*c+(m+1)%c]*d;return _(g)*(1-b)+_((g+1)%u)*b}}let s=r(256,256),a=r(108,132),i=r(36,95),h=r(21,18),x=c=>Math.min(255,Math.max(0,Math.round(127.5+255*c)));for(let c=0;c<256;c++)for(let u=0;u<256;u++){let l=2*(c*256+u),v=i(u,c);o[l]=x(.54*s(u,c)+.67*a(u,c)+.38*v),o[l+1]=x(1.08*h(u,c)+.46*v)}let p=new e.DataTexture(o,256,256,e.RGFormat);return p.wrapS=p.wrapT=e.RepeatWrapping,p.minFilter=p.magFilter=e.LinearFilter,p.needsUpdate=!0,p}var cc=8,fc=12,Qg=2;function Jg(e,t,o=0,n=0,r=t){return e?Math.min(t,Math.ceil(t*(1-e/fc))+1+Math.ceil((o*1.3+n/4)*r)):t}var uc=(e,t=0)=>e+Qg+2+t;function u2(e,t){let o=!!e.createQuery,n=e.ANY_SAMPLES_PASSED,r=new St({name:"skyline",depthTest:!1,depthWrite:!1,colorWrite:!1,uniforms:t,vertexShader:"void main(){ gl_Position = vec4(position.xy, 0.0, 1.0); }",fragmentShader:`precision highp float; uniform sampler2D tDepth; uniform float uNear, uFar;
      void main(){ float dz = texelFetch(tDepth, ivec2(gl_FragCoord.xy), 0).r; if (uNear*uFar/(uFar-dz*(uFar-uNear)) >= 2100.) discard; gl_FragColor = vec4(1.0); }`}),s=new Mo,a=[],i=new Le,h=new Le,x=new j,p=new j,c=new Wt,u=new Wt,l=new j,v=0,S=0,y=!1,w=!1,m=new Le,g=new Le;for(let d=0;o&&d<cc;d++){let b=new Re(new Eo(2,2/fc).translate(0,1-(2*d+1)/fc,0),r);b.frustumCulled=!1,b.renderOrder=d,b.onBeforeRender=()=>{e.beginQuery(n,a[d]||=e.createQuery())},b.onAfterRender=()=>e.endQuery(n),s.add(b)}return{scene:s,get clear(){return v},line(d,b){if(!o)return b;if(y&&e.getQueryParameter(a[cc-1],e.QUERY_RESULT_AVAILABLE)){for(y=!1,v=0;!w&&v<cc&&!e.getQueryParameter(a[v],e.QUERY_RESULT);)v++;i.copy(m),h.copy(g),S=v?4:20}if(!v)return b;i.decompose(x,c,l),d.matrixWorld.decompose(p,u,l);let _=c.angleTo(u),E=x.distanceTo(p),k=.5*b*Math.abs(d.projectionMatrix.elements[5]);return _>.2||E>2||!h.equals(d.projectionMatrix)?(v=0,w=y,S=Math.min(S,4),b):Jg(v,b,_,E,k)},ask(d){return!o||y||e.isContextLost()||S-- >0?!1:(y=!0,w=!1,m.copy(d.matrixWorld),g.copy(d.projectionMatrix),!0)}}}function m2({renderer:e,samples:t,halfKuwahara:o=!1,lean:n=!1}){let r=new on(2,2,{minFilter:Qt,magFilter:Qt,colorSpace:So,samples:t});r.depthTexture=new ys(2,2),r.depthTexture.type=mf;let s=new Mo,a=new _f(-1,1,1,-1,0,1),i=new St({defines:{FAST:1,CEL:0},uniforms:{tPaper:{value:f2(De)},tDiffuse:{value:r.texture},tDepth:{value:r.depthTexture},tBox:{value:null},uRes:{value:new Me(2,2)},uRadius:{value:4},uGrain:{value:.04},uMix:{value:.12},uEdge:{value:.35},uSat:{value:1.1},uCel:{value:0},uSepia:{value:.1},uTime:{value:0},uNear:{value:.5},uFar:{value:6e3}},vertexShader:`varying vec2 vUv;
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
      }`});s.add(new Re(new Eo(2,2),i));let h=new St({defines:{FAST:0,CEL:0},uniforms:i.uniforms,vertexShader:i.vertexShader,fragmentShader:i.fragmentShader}),x=new Mo;x.add(new Re(new Eo(2,2),h));let p=u2(e.getContext(),{tDepth:i.uniforms.tDepth,uNear:i.uniforms.uNear,uFar:i.uniforms.uFar}),c=0;function u(H,D,C){let V=e.autoClear;H.scissorTest=!1,e.setRenderTarget(H),e.clear(),H.scissor.set(0,0,H.width,Math.min(C,H.height)),H.scissorTest=!0,e.setRenderTarget(H),e.autoClear=!1,e.render(D,a),e.autoClear=V,H.scissorTest=!1}let l=o,v=n,S,y,w=()=>v&&!l;function m(){let H=l?Qt:bo,D={type:Uo,minFilter:H,magFilter:H,depthBuffer:!1,generateMipmaps:!1};if(S?.dispose(),y?.dispose(),w()){let C={type:Go,colorSpace:So,depthBuffer:!1,generateMipmaps:!1},V=ee=>new on(2,2,{...C,minFilter:ee,magFilter:ee});S=V(Qt),y=V(bo)}else S=new on(2,2,{...D,minFilter:bo,magFilter:bo}),y=new on(2,2,D);for(let C of[i,g,d])!!C.defines.LEAN!==w()&&(w()?C.defines.LEAN=1:delete C.defines.LEAN,C.needsUpdate=!0)}let g=new St({glslVersion:va,defines:{LEAN_VAR:"1.20"},uniforms:{tA:{value:null},uStep:{value:new Me}},vertexShader:`varying vec2 vUv;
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
      }`}),d=new St({glslVersion:va,defines:{LEAN_VAR:"1.20"},uniforms:{tA:{value:null},uStep:{value:new Me}},vertexShader:g.vertexShader,fragmentShader:`precision highp float;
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
      }`});m();let b=new Mo,_=new Mo;b.add(new Re(new Eo(2,2),g)),_.add(new Re(new Eo(2,2),d));let E=(()=>{let H=e.getContext();return!!(H.getExtension("EXT_color_buffer_float")||H.getExtension("EXT_color_buffer_half_float"))})();E||console.warn("post: no float colour buffers - Kuwahara keeps the 100-tap loop");function k(){let H=e.getPixelRatio(),D=Math.floor(innerWidth*H),C=Math.floor(innerHeight*H);r.setSize(D,C);let V=l?.5:1;S.setSize(Math.ceil(D*V),Math.ceil(C*V)),y.setSize(S.width,S.height),i.uniforms.tDepth.value=r.depthTexture,i.uniforms.uRes.value.set(D,C)}k();let z=null,f=H=>{z=H},M=null,L=H=>{M=H},R=[],A=H=>{R.push(H)};function T(H,D,C){W(H,D,C),M?.(r,D);for(let V of R)V(r,D)}function W(H,D,C){i.uniforms.uNear.value=D.near,i.uniforms.uFar.value=D.far,e.setRenderTarget(r),e.render(H,D);let V=z?z(r,D):r.texture;i.uniforms.tDiffuse.value=V;let ee=E&&!C.kuwLoop&&i.uniforms.uRadius.value===4&&i.uniforms.uMix.value>.001,ae=i.uniforms.uCel.value>.001?1:0,X=ee&&!l&&!ae&&C.skyline!==!1,ne=X?p.line(D,r.height):r.height,J=c===2?ne:r.height,oe=J<r.height;if(T.line=J/r.height,ee){let Q=g.uniforms;Q.tA.value=V,Q.uStep.value.set(1/r.width,0),oe?u(S,b,uc(J,3)):(e.setRenderTarget(S),e.render(b,a)),d.uniforms.tA.value=S.texture,d.uniforms.uStep.value.set(0,1/S.height),oe?u(y,_,uc(J)):(e.setRenderTarget(y),e.render(_,a)),i.uniforms.tBox.value=y.texture}let he=i.defines;(he.FAST!==+ee||he.CEL!==ae)&&(he.FAST=+ee,he.CEL=ae,i.needsUpdate=!0),e.setRenderTarget(null),ne<r.height&&!c&&(c=1,e.compileAsync(x,a).then(()=>{c=2},()=>{}));let Z=X&&p.ask(D);if(!oe&&!Z)return e.render(s,a);let te=e.autoClear,Y=e.getPixelRatio();e.clear(),e.autoClear=!1,Z&&e.render(p.scene,a),oe&&(e.setScissorTest(!0),e.setScissor(0,0,r.width,(J+.5)/Y)),e.render(s,a),oe&&(e.setScissor(0,(J+.5)/Y,r.width,r.height),e.render(x,a),e.setScissorTest(!1)),e.autoClear=te}async function B(H,D,C=null,V=[]){let ee=e.getRenderTarget(),ae=H.fog;try{e.setRenderTarget(r);let X=C?e.compileAsync(N(C),D,H):e.compileAsync(H,D),ne=null;try{H.fog=null,ne=V.length&&e.compileAsync(N(V),D,H)}finally{H.fog=ae}let J=E&&Promise.all([b,_].map(he=>e.compileAsync(he,a)));e.setRenderTarget(null),i.defines.FAST=+E;let oe=e.compileAsync(s,a);await Promise.all([X,ne,J,oe])}finally{e.setRenderTarget(ee)}}let N=H=>({traverse:D=>H.forEach(D),traverseVisible(){}});function F(H,D,C){let V=e.getRenderTarget();try{e.setRenderTarget(r),e.compile(N([H]),C,D)}finally{e.setRenderTarget(V)}}function O(H){r.samples!==H&&(r.samples=H,r.dispose())}function I(H){l!==!!H&&(l=!!H,m(),k())}function U(H){v!==!!H&&(v=!!H,m(),k())}return{material:i,skyline:p,resize:k,render:T,setDay:f,setOver:L,addOver:A,prepare:B,prepareOne:F,targets:()=>[{name:"painterly "+r.samples+"x",w:r.width,h:r.height,bpp:8*(r.samples+1)},{name:"kuwahara",w:S.width,h:S.height,bpp:w()?8:16}],setSamples:O,setKuwaharaHalf:I,setLean:U,get kuwaharaHalf(){return l},get samples(){return r.samples},get target(){return r}}}function Fi(e,t,o){let n=Math.max(0,Math.min(1,(o-e)/(t-e)));return n*n*(3-2*n)}function d2(e,t){let o=e?.uniforms?.uGroundBox?.value;if(!o)return 0;let n=Math.max(o.x-t.x,0,t.x-o.x-o.z),r=Math.max(o.y-t.z,0,t.z-o.y-o.w),s=Math.hypot(n,r);return s<=8?1:1-Fi(8,32,s)*(1-Fi(.06,.16,(t.y-.02)/s))}function p2(e,t,o,n){let r=e?.tex?.image,s=e?.uniforms?.uGroundBox?.value;if(!r?.data||!s||t.y>10||t.y<.5)return o;let{width:a,height:i,data:h}=r,x=(t.x-s.x)*a/s.z-1,p=(t.z-s.y)*i/s.w-1;if(!(x>=-.5&&p>=-.5&&x<a-1&&p<i-1))return o;let c=Math.max(0,x),u=Math.max(0,p),l=Math.floor(c),v=Math.floor(u),S=c-l,y=u-v,w=4*(l+v*a)+3,m=w+4*a,g=h[w]+(h[w+4]-h[w])*S,d=h[m]+(h[m+4]-h[m])*S,b=8-(g+(d-g)*y)*(16/255),_=Fi(2.9,6.3,b)*(1-Fi(5.5,10,t.y));return o+(Math.min(n?.085:.13,o)-o)*_}var Ya=class e extends Re{constructor(t,o={}){super(t),this.isReflector=!0,this.type="Reflector",this.camera=new gs;let n=this,r=o.color!==void 0?new at(o.color):new at(8355711),s=o.textureWidth||512,a=o.textureHeight||512,i=o.clipBias||0,h=o.shader||e.ReflectorShader,x=o.multisample!==void 0?o.multisample:4,p=new bf,c=new j,u=new j,l=new j,v=new Le,S=new j(0,0,-1),y=new ot,w=new j,m=new j,g=new ot,d=new Le,b=new Le,_=this.camera,E=new on(s,a,{samples:x,type:Uo}),k=new Le;this.projectionInverse=k,o.soft&&(E.texture.generateMipmaps=!0,E.texture.minFilter=Mr,E.depthTexture=new ys(s,a));let z=new St({name:h.name!==void 0?h.name:"unspecified",uniforms:yf.clone(h.uniforms),fragmentShader:h.fragmentShader,vertexShader:h.vertexShader});z.uniforms.tDiffuse.value=E.texture,z.uniforms.color.value=r,z.uniforms.textureMatrix.value=d,this.material=z,this.onBeforeRender=function(f,M,L){if(n.holdAll&&!n.holdDirection||(u.setFromMatrixPosition(n.matrixWorld),l.setFromMatrixPosition(L.matrixWorld),v.extractRotation(n.matrixWorld),c.set(0,0,1),c.applyMatrix4(v),w.subVectors(u,l),w.dot(c)>0))return;if(w.reflect(c).negate(),w.add(u),v.extractRotation(L.matrixWorld),S.set(0,0,-1),S.applyMatrix4(v),S.add(l),m.subVectors(u,S),m.reflect(c).negate(),m.add(u),_.position.copy(w),n.holdAll){_.updateMatrixWorld(),d.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),d.multiply(b),d.multiply(_.matrixWorldInverse),d.multiply(n.matrixWorld);return}if(_.up.set(0,1,0),_.up.applyMatrix4(v),_.up.reflect(c),_.lookAt(m),_.far=L.far,_.updateMatrixWorld(),_.projectionMatrix.copy(L.projectionMatrix),_.projectionMatrix.elements[8]*=-1,n.margin>1){let N=_.projectionMatrix.elements,F=n.margin;N[0]/=F,N[5]/=F,N[8]/=F,N[9]/=F}{let N=_.projectionMatrix.elements,F=N[14]/(N[10]-1),O=6e4;N[10]=-(O+F)/(O-F),N[14]=-2*O*F/(O-F)}b.copy(_.projectionMatrix),d.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),d.multiply(_.projectionMatrix),d.multiply(_.matrixWorldInverse),d.multiply(n.matrixWorld),p.setFromNormalAndCoplanarPoint(c,u),p.applyMatrix4(_.matrixWorldInverse),y.set(p.normal.x,p.normal.y,p.normal.z,p.constant);let R=_.projectionMatrix;if(g.x=(Math.sign(y.x)+R.elements[8])/R.elements[0],g.y=(Math.sign(y.y)+R.elements[9])/R.elements[5],g.z=-1,g.w=(1+R.elements[10])/R.elements[14],y.multiplyScalar(2/y.dot(g)),R.elements[2]=y.x,R.elements[6]=y.y,R.elements[10]=y.z+1-i,R.elements[14]=y.w,n.holdTexture)return;k.copy(R).invert(),n.visible=!1;let A=f.getRenderTarget(),T=f.xr.enabled,W=f.shadowMap.autoUpdate;f.xr.enabled=!1,f.shadowMap.autoUpdate=!1,f.setRenderTarget(E),f.state.buffers.depth.setMask(!0),f.autoClear===!1&&f.clear(),f.render(M,_),f.xr.enabled=T,f.shadowMap.autoUpdate=W,f.setRenderTarget(A);let B=L.viewport;B!==void 0&&f.state.viewport(B),n.visible=!0},this.getRenderTarget=function(){return E},this.dispose=function(){E.dispose(),n.material.dispose()}}};Ya.ReflectorShader={name:"ReflectorShader",uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null}},vertexShader:`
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

		}`};function h2(e){let t=null,o=!1,n=!1,r=!1,s=0,a=e.ANY_SAMPLES_PASSED_CONSERVATIVE;return{update(i){return i||(n=r=!1,s=0),t&&!o&&e.getQueryParameter(t,e.QUERY_RESULT_AVAILABLE)&&(r=n&&!e.getQueryParameter(t,e.QUERY_RESULT),e.deleteQuery(t),t=null),r},begin(i){t||i<s||!e.createQuery||e.isContextLost()||(t=e.createQuery(),t&&(n=o=!0,e.beginQuery(a,t),s=i+(r?75:240)))},end(){o&&(e.endQuery(a),o=!1)}}}function v2(e,t,o,n,r=!1){return e&&o>=0&&o<(t?330:r?125:n?63:32)}function x2({renderer:e,camera:t,scene:o,memoryTier:n,time:r,shadow:s,boatWaterline:a,sun:i,dev:h=[],ground:x=null,seen:p=null,mirror:{MIRROR:c,MIRROR_KEEP:u,LOD:l,knobs:v,applyBladeLod:S,skip:y=[],leaf:w=null,holdFrame:m=null,lods:g=null}}){let d=new Ya(new Rf(2620,72),{clipBias:0,textureWidth:512,textureHeight:512,color:16777215,soft:!0,multisample:n&&!(typeof location<"u"&&/[?&]mmsaa=4/.test(location.search))?0:4});d.margin=n?1.12:1;{let B=e.getContext();!B.getExtension("EXT_color_buffer_float")&&!B.getExtension("EXT_color_buffer_half_float")&&(d.getRenderTarget().texture.type=Go)}d.rotation.x=-Math.PI/2,d.position.set(14.5,.02,0);let b=d.material;b.uniforms.uSwell={value:new ot};let _=d.userData.swell=wu(b.uniforms.uSwell.value);b.uniforms.uTime=r,b.uniforms.uAway={value:0},b.uniforms.uClean={value:1},Object.assign(b.uniforms,{uShMatrix:s.matrix,uShMap:s.map,uShNear:s.near,uShSize:s.size,uShOn:s.on,uShLite:s.lite}),b.uniforms.uBoatPointCount={value:0},b.uniforms.uBoatPlanes={value:Array.from({length:32},()=>new j)},b.uniforms.uBoatCenter={value:new Me},a.then(B=>{ey(B).forEach((N,F)=>b.uniforms.uBoatPlanes.value[F].set(...N)),b.uniforms.uBoatCenter.value.set(...B.center),b.uniforms.uBoatPointCount.value=B.polygon.length}).catch(B=>console.error(B));let E=d.getRenderTarget();d.userData.mirror={width:512,setSize(B){this.width=B,this.shape()},shape(){let B=n?Math.sqrt(fo.clamp(t.aspect,.4,2.5)):1,N=4*Math.round(this.width*B/4),F=4*Math.round(this.width/B/4);(N!==E.width||F!==E.height)&&E.setSize(N,F)}};let k=h2(e.getContext()),z=-1/0;Object.assign(b.uniforms,{tMirrorDepth:{value:E.depthTexture},uMirrorProjInv:{value:d.projectionInverse},uMirrorRad:{value:new Me(1,1)},uMirrorSize:{value:new Me(E.width,E.height)},uSoft:{value:new Me(.008,1)}}),b.uniforms.uSun=i,b.uniforms.uGlitter={value:new ot(.1,1.05,.14,.78)},Object.assign(b.uniforms,{uBoatAxis:Xe.axis,uBoatHeave:Xe.heave,uBoatRoll:Xe.roll,uBoatPitch:Xe.pitch}),b.uniforms.uCamF={value:new Me(0,-1)},b.uniforms.uVfov={value:fo.degToRad(t.fov)},b.uniforms.uCamPitch={value:0},x&&Object.assign(b.uniforms,x.uniforms,{uBedTile:Tr.bed}),n&&(b.defines=Object.assign(b.defines||{},{CHEAP_WATER:""}));for(let B of h)b.defines=Object.assign(b.defines||{},{["WDEV_"+B.toUpperCase()]:""});d.updateMatrixWorld(!0),b.uniforms.uSeaWorldInverse={value:d.matrixWorld.clone().invert()},b.polygonOffset=!1,x&&(b.blending=sf,b.blendSrcAlpha=lf,b.blendDstAlpha=cf),b.vertexShader=`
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
`+an+t1:""}
    ${nm}
    ${x1}
    uniform sampler2D tDiffuse;
    uniform sampler2D tMirrorDepth;
    uniform mat4 uShMatrix;
    ${Wa}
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
    ${bu}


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
    }`;{let B=d.onBeforeRender,N=new It,F=new Le,O=[],I=d.userData.mirrored={seen:!0};d.drawMirror=function(...$){if(v.noMirror)return;let H=v.mirrorHoldMode!=="texture";d.holdAll=M&&H,d.holdDirection=v.mirrorHoldMode==="direction",d.holdTexture=M&&!H,M||d.userData.mirror.shape();let D=()=>{B.apply(this,$);let ae=d.camera.projectionMatrix.elements;b.uniforms.uMirrorRad.value.set(ae[0]/2,ae[5]/2),b.uniforms.uMirrorSize.value.set(E.width,E.height)};if(M){(!d.holdAll||d.holdDirection)&&D();return}L.copy(t.matrixWorld),R.copy(t.projectionMatrix),z=performance.now(),g&&g.mirror(),c.value=1;let C=s.lite.value;C&&v.mirrorPlain!==!1&&(s.lite.value=2);let V=u.value;v.mirrorKeep===void 0&&(u.value=p2(x,t.position,V,n));let ee=v.mirrorKeep===void 0?d2(x,t.position):0;S(t,u.value,l.value>=.5,v.lodRangeOff,!0,ee),w&&w.mirror();for(let ae of y)O.push(ae.visible),ae.visible=!1;try{D()}finally{c.value=0,s.lite.value=C,u.value=V;for(let ae=y.length-1;ae>=0;ae--)y[ae].visible=O.pop();w&&w.main(),g&&g.main(),S(t,1,l.value>=.5,v.lodRangeOff)}};let U=o.onAfterShadows;o.onAfterShadows=function($,H,D){U&&U.apply(this,arguments),!(D!==t||!d.visible)&&(F.multiplyMatrices(D.projectionMatrix,D.matrixWorldInverse),N.setFromProjectionMatrix(F),(!d.frustumCulled||N.intersectsObject(d))&&(!p||(I.seen=p(D)))&&d.drawMirror($,H,D))},d.onBeforeRender=function($,H,D){D===t&&k.begin(performance.now())},d.onAfterRender=function($,H,D){D===t&&k.end()}}d.renderOrder=1,o.add(d);let f=new j,M=!1,L=new Le,R=new Le,A=()=>v.mirrorHold!==void 0&&v.mirrorHold!==null?!!v.mirrorHold:(v.mirrorHalf!==void 0?v.mirrorHalf:n)&&!v.mirrorEveryFrame&&!!(m?m():(T++&1)===1),T=0;function W(B,N,F=!1,O=null){let I=O?Math.hypot(B.position.x-O.x,B.position.z-O.z):1/0,U=F?0:fo.smoothstep(I,3.2,6.4);N.value=d.position.y=.02+U*(h1(b.uniforms.uTime.value)-.02)+_.tick(b.uniforms.uTime.value),d.updateMatrixWorld(),b.uniforms.uSeaWorldInverse.value.copy(d.matrixWorld).invert(),B.updateWorldMatrix(!0,!1);let $=L.equals(B.matrixWorld)&&R.equals(B.projectionMatrix),H=k.update($),D=performance.now()-z;v.mirrorHold!=null||v.mirrorEveryFrame||v.mirrorHalf===!1?M=A()&&(v.mirrorHold!=null||$):M=v2($,H,D,n,A()),!(M&&v.mirrorHoldMode!=="texture")&&(B.getWorldDirection(f),d.material.uniforms.uCamPitch.value=Math.min(Math.max(-f.y,0),1),d.material.uniforms.uVfov.value=fo.degToRad(B.fov),f.y=0,f.lengthSq()>1e-6&&(f.normalize(),d.material.uniforms.uCamF.value.set(f.x,f.z)))}return{mesh:d,updateCamera:W,swell:_}}function ey({polygon:e,center:t}){return e.map(([o,n],r)=>{let[s,a]=e[(r+1)%e.length],i=Math.hypot(s-o,a-n);if(!i)return[0,0,1];let h=(a-n)/i,x=(o-s)/i;return[h,x,h*(o-t[0])+x*(n-t[1])]})}var Ii=.008333333333333333,mc=e=>{let t=Math.sin(e*127.1+37.7)*43758.5453;return t-Math.floor(t)};function g2(e,t,o,n){return{d:[0,0],v:[0,0],a:[0,0],w:2*Math.PI*e,damping:t,drag:o,stiffening:n}}function w2(){return{remainder:0,trunk:g2(.29,.38,.45,1.8),branches:Array.from({length:6},(e,t)=>g2(.38*(.53+.3*mc(t)),.6+.12*mc(t+9),.1444*(.95+.35*mc(t+3)),2.2))}}function y2(e,t,o,n){let r=Math.hypot(...t),s=e.drag*r/(1+r*r/36),a=e.w*e.w*(1+e.stiffening*(e.d[0]**2+e.d[1]**2));for(let i=0;i<2;i++)e.a[i]=s*t[i]-a*e.d[i]-2*e.damping*e.w*e.v[i]-.24*(o?.[i]||0),e.v[i]+=e.a[i]*n,e.d[i]+=e.v[i]*n}function b2(e,t,o,n){if(!(!Number.isFinite(t)||t<=0))for(e.remainder+=Math.min(t,.1);e.remainder+1e-10>=Ii;)y2(e.trunk,o,null,Ii),e.branches.forEach((r,s)=>y2(r,n[s],e.trunk.a,Ii)),e.remainder-=Ii}var Za={centers:[[28.627,9.169,-3.422],[29.807,11.739,-3.172],[30.407,10.414,-3.072],[32.167,10.289,-3.572],[31.942,8.319,-2.247],[33.517,13.904,-2.997]],radii:[[2.328,1.654,2.207],[2.25,1.576,1.722],[1.911,1.843,3.371],[1.484,2.013,2.255],[2.527,1.159,1.746],[2.047,2.124,1.406]],right:[1,0,0],depth:[0,0,1]};function S2({wind:e,collide:t}){let o={base:3,height:17,cx:24,cz:3,tmp:new Me,bbox:null,dynamics:w2(),uTrunk:{value:new Me},uBranch:{value:Array.from({length:6},()=>new Me)},uBase:{value:3},uHeight:{value:17},uFlutter:{value:0},uCentre:{value:new Me},uWidth:{value:12},init(a){this.bbox?this.bbox.union(a):this.bbox=a.clone(),a=this.bbox,this.base=a.min.y,this.height=a.max.y-a.min.y,this.cx=(a.min.x+a.max.x)/2,this.cz=(a.min.z+a.max.z)/2,this.uBase.value=this.base,this.uHeight.value=this.height,this.uCentre.value.set(this.cx,this.cz),this.uWidth.value=Math.max(a.max.x-a.min.x,a.max.z-a.min.z),t.trunk&&(t.trunk.top=this.base+.55*this.height)},step(a){let i=e();i.at(this.cx,this.base+this.height*.78,this.cz,this.tmp);let h=this.tmp.toArray();this.uFlutter.value=this.tmp.length();let x=Array.from({length:6},(p,c)=>{let u=c*2.39996323;return i.at(this.cx+Math.cos(u)*this.uWidth.value*.3,this.base+this.height*(.42+c*.095),this.cz+Math.sin(u)*this.uWidth.value*.3,this.tmp),this.tmp.toArray()});b2(this.dynamics,a,h,x),this.uTrunk.value.fromArray(this.dynamics.trunk.d),this.uBranch.value.forEach((p,c)=>p.fromArray(this.dynamics.branches[c].d))}},n={centers:{value:Za.centers.map(a=>new j(a[0],a[1],a[2]))},radii:{value:Za.radii.map(a=>new j(...a))},right:{value:new j(...Za.right)},depth:{value:new j(...Za.depth)}};return{Tree:o,TREE_VOLUME:n,BARK_DECL:`attribute float _girth; attribute vec3 _grain; varying float vGirth;
#define WOOD_REST (_girth > 0. ? _grain : position)
`,BARK_GIRTH:`
 vGirth = _girth > 0. ? _girth : 1.;
`}}function _2({scene:e,oilSun:t,plasterLive:o,visibleSunOn:n,shadow:r,knobs:s}){let a=new Jn,i={base:new j(-.84,-.242,-.485).normalize(),light:null,t:.5};{let u=new Bf("#ffedd2",.55);u.castShadow=!0,u.shadow.mapSize.set(4096,4096);let l=u.shadow.camera;l.left=-to.half,l.right=to.half,l.top=to.half,l.bottom=-to.half,l.near=to.near,l.far=to.far,u.shadow.bias=-8e-5,u.shadow.normalBias=.055;let v=new kr;v.position.set(8,2,0),a.add(v),u.target=v,a.add(u),a.add(new Df("#f4f2e8","#aeb492",.45)),i.light=u,h(.5)}function h(u){i.t=u;let l=(u-.5)*Math.PI*.85,v=i.base.clone().applyAxisAngle(new j(0,1,0),l);t.value.copy(v).negate(),i.light.position.copy(v.multiplyScalar(-420)).add(i.light.target.position)}function x(u){o.value=u?1:0,n.value=u?1:0,u?e.add(a):e.remove(a)}function p(){if(!i.light)return;let u=s.shadow||4096;if(u!==i.light.shadow.mapSize.x){i.light.shadow.mapSize.set(u,u),i.light.shadow.map&&(i.light.shadow.map.dispose(),i.light.shadow.map=null);let l=4096/u;i.light.shadow.bias=-8e-5*l,i.light.shadow.normalBias=.055*l}}function c(){i.light&&(i.light.shadow.map&&(r.map.value=i.light.shadow.map.texture,r.matrix.value.copy(i.light.shadow.matrix),r.size.value.copy(i.light.shadow.mapSize)),r.on.value=a.parent===e&&i.light.shadow.map?r.strength??1:0)}return{SUN:i,sunRig:a,placeSun:h,setLiveLight:x,updateShadowMapSize:p,updateShadowUniforms:c}}var oy=18/36;function qi(e){return 2*Math.atan(oy/Math.min(Math.max(e,1),2.4))*180/Math.PI}console.assert(Math.abs(qi(2.4)-23.5366)<.001,"heroFov(2.4) must be the hero lens, 36 mm on 36 mm at 2.4:1");var E2=-.135;function ny(e){let t=Math.min(Math.max((e-2.4)/1.1555555555555554,0),1),o=Math.min(Math.max((e-1)/.6,0),1);return(E2+t*(-.2068-E2))*o}var ry=.122;function M2({canvas:e}){let t=new gs(qi(innerWidth/innerHeight),innerWidth/innerHeight,1.5,6e3),o={shift:ry,hold:1};function n(){t.setViewOffset(innerWidth,innerHeight,ny(innerWidth/innerHeight)*innerWidth*o.hold,-o.shift*innerHeight*o.hold,innerWidth,innerHeight)}n();let r=new j(3,4.45,120),s=new j(8,4.45,0);t.position.copy(r);let a=null,i=null,h={target:s.clone(),update(){a?.update()},getDistance:()=>t.position.distanceTo(h.target)};e.style.touchAction="none";let x=()=>i||=import("./OrbitControls-LCSJER3Z.js").then(({OrbitControls:m})=>{let g=new m(t,e);g.target=h.target,g.enableDamping=!0,g.dampingFactor=.06,g.minDistance=6,g.maxDistance=320,g.maxPolarAngle=Math.PI*.495,g.enabled=!p.on,a=g}),p=null,c=()=>{};function u(m){p=m.FLY,c=()=>m.syncFromCamera()}function l(m,g,d,b,_,E){return t.position.set(m,g,d),t.lookAt(b,_,E),c(),{eye:t.position.toArray(),yaw:p.yaw,pitch:p.pitch}}function v(m){if(p.on=m==="fly",p.on)h.update(),c(),a&&(a.enabled=!1);else{let d=new j;t.getWorldDirection(d),h.target.copy(t.position).addScaledVector(d,60),t.rotation.z=0,t.fov=p.fov0,n(),a?(a.enabled=!0,a.update()):x().catch(b=>{i=null,console.error("the orbit camera did not load",b)})}let g=document.getElementById("c-cam");g&&g.value!==m&&(g.value=m)}function S(){a&&(a.enabled=!1),t.position.copy(r),h.target.copy(s),t.up.set(0,1,0),t.lookAt(s),t.rotation.z=0,t.aspect=innerWidth/innerHeight,t.fov=p.fov0=qi(t.aspect),n(),t.updateProjectionMatrix(),p.on=!0,c();let m=document.getElementById("c-cam");m&&(m.value="fly")}let y=1.33;function w(){S(),t.position.lerpVectors(s,r,y),h.target.copy(s)}return{camera:t,controls:h,heroFov:qi,HORIZON:o,applyHorizon:n,HERO_POS:r,HERO_TARGET:s,DEFAULT_PULLBACK:y,LOOKAT:l,setCamMode:v,restoreHero:S,restoreDefault:w,bindFly:u}}var Gi=.125,ay=.1,dc=[.1,.26],pr=14;function sy(e,t){let o=e.attributes.position,n=new j,r=new Uint8Array(o.count);for(let s=0;s<o.count;s++)n.fromBufferAttribute(o,s).applyMatrix4(t),r[s]=Xf.some(([a,i,h,x,p])=>Math.hypot(n.x-a-h*(n.y-p),n.z-i-x*(n.y-p))<.125)?1:0;return s=>{let a=s.array,i=[];for(let h=0;h<a.length;h+=3)r[a[h]]&&r[a[h+1]]&&r[a[h+2]]&&i.push(a[h],a[h+1],a[h+2]);return new we(new a.constructor(i),1)}}function k2(e){let t,o=new Promise(r=>{t=r}),n={mesh:null,pending:null,worker:null,sim:null,inFlight:!1,clock:0,shown:0,asked:0,newest:0,fresh:!0,pace:1,late:Gi,states:new Array(pr).fill(null),beats:new Float64Array(pr),back:[],eye:null,who:[0,0,0,0,0],start(){if(n.begun)return;if(n.begun=!0,!e.url||typeof Worker>"u")return void n.onPage();let r;try{r=new Worker(e.url,{type:"module"})}catch(s){return console.warn("no cloth worker, solving on the page",s),void n.onPage()}r.onmessage=({data:s})=>{s.type==="ready"?t(s):n.known(s.beat,new Float32Array(s.data))},r.onerror=s=>{console.warn("the cloth worker failed, solving on the page",s.message||s),n.worker=null,n.inFlight=!1,n.onPage()},r.postMessage({type:"init",dir:e.dir,top:e.top}),n.worker=r},async onPage(){let{createBeats:r}=await $e(()=>import("./cloth-sim-6VVV37NH.js"),"the washing");n.clock=n.shown=n.asked=n.newest=0,n.states.fill(null),n.sim=r(e,(s,a)=>n.known(s,a)),t(n.sim.sim.shape())},async prepare(r){n.start();let s=await o;return r.updateWorldMatrix(!0,!1),n.hang(r,s)},hang(r,{near:s,far:a,farther:i,lies:h,sewn:x,folds:p,across:c,down:u,first:l}){let v=new Ve,S=l.length/jf,y=new Float32Array(S*3),w=new Float32Array(S*3);v.setAttribute("position",new we(y,3)),v.setAttribute("normal",new we(w,3)),v.setAttribute("aCloth",new we(h,4)),v.setAttribute("aSewn",new we(x,4)),v.setAttribute("aFold",new we(p,3,!0)),v.setAttribute("aAcross",new we(c,3,!0)),v.setAttribute("aDown",new we(u,3,!0)),v.setIndex(new we(s,1)),v.boundingSphere=new _o(new j(pt.mid[0],tr(0)-.5,pt.mid[1]),3.7);let m=n.mesh=new Re(v,r.material);return m.name="The washing",m.userData={keepPainted:!0,shadowDynamic:!0,dynamic:!0,lod:{near:v.index,far:new we(a,1),sun:new we(i,1),on:"near"}},n.levels=[{error:.0045,from:20,index:m.userData.lod.far}],n.count=S,n.first=l,n.show(l),n.posts=sy(r.geometry,r.matrixWorld),r.geometry.index&&r.geometry.setIndex(n.posts(r.geometry.index)),m},show(r){let s=n.mesh.geometry.attributes.position,a=n.mesh.geometry.attributes.normal,i=s.array,h=a.array;for(let x=0,p=0;p<i.length;x+=6,p+=3)i[p]=r[x],i[p+1]=r[x+1],i[p+2]=r[x+2],h[p]=r[x+3],h[p+1]=r[x+4],h[p+2]=r[x+5];s.needsUpdate=a.needsUpdate=!0},known(r,s){let a=Math.floor(n.shown/er)-1;for(let i=0;i<pr;i++)n.states[i]&&(n.beats[i]<a||i===r%pr)&&(n.back.push(n.states[i].buffer),n.states[i]=null);n.states[r%pr]=s,n.beats[r%pr]=r,n.newest=r,r>=n.asked&&(n.inFlight=!1)},at(r){return r>0?n.states[r%pr]:n.first},passer(r){let s=n.who,a=n.eye;if(!a||!(r>0))return;let i=a.x-pt.mid[0],h=a.z-pt.mid[1],x=Math.max(0,Math.abs(i*pt.along[0]+h*pt.along[1])-2.6),p=Math.hypot(x,i*pt.across[0]+h*pt.across[1]),c=a.y>tr(0)+1.2?0:Math.min(1,Math.max(0,(2.4-p)/.9)),u=Math.min(1,r*6),l=s[4]>.01?(a.x-s[0])/r:0,v=s[4]>.01?(a.z-s[1])/r:0,S=Math.max(1,Math.hypot(l,v)/2.2);s[2]+=(l/S-s[2])*u,s[3]+=(v/S-s[3])*u,s[0]=a.x,s[1]=a.z,s[4]+=(c-s[4])*u,s[4]<.002&&(s[4]=0)},step(r){if(!n.mesh||!(n.worker||n.sim))return;r=Math.min(r,ay),n.passer(r);let s=!!n.seen&&!n.seen();if(s&&n.clock>8){n.fresh=!0;return}let a=(dc[1]-(n.clock-n.newest*er))/(dc[1]-dc[0]);n.pace+=((a>1?1:a<0?0:a)-n.pace)*Math.min(1,r*4),n.pace>.995&&(n.pace=1),r*=n.pace,n.clock+=r;let i=Math.floor(n.clock/er+1e-6);if(!n.inFlight&&i>n.asked){let[M,L]=e.state(),R=n.who,A=n.back;n.back=[],n.asked=Math.min(i,n.asked+3),n.inFlight=!0;let T={type:"beat",to:n.asked,now:n.clock,U:M,adv:L,who:[R[0]+R[2]*n.late,R[1]+R[3]*n.late,R[2],R[3],R[4]],back:A,fresh:n.fresh};n.fresh=!1,n.worker?n.worker.postMessage(T,A):n.sim.ask(T)}let h=(n.newest-1)*er,x=n.clock-h;x>n.late?n.late=Math.min(x+.012,.34):n.late+=(Gi-n.late)*r*.04,n.late-Gi<5e-4&&(n.late=Gi);let p=n.clock-n.late-n.shown-r;if(n.shown=Math.max(n.shown,Math.min(h,Math.abs(p)<1e-4?n.clock-n.late:n.shown+r*(1+Math.max(-.35,Math.min(.2,p*2))))),s||!(n.shown>0))return;let c=Math.min(Math.floor(n.shown/er+1e-9),n.newest-2),u=n.shown/er-c,l=n.at(c-1),v=n.at(c),S=n.at(c+1),y=n.at(c+2);if(!l||!v||!S||!y)return;let w=u*u,m=w*u,g=-.5*m+w-.5*u,d=1.5*m-2.5*w+1,b=-1.5*m+2*w+.5*u,_=.5*m-.5*w,E=n.mesh.geometry.attributes.position,k=n.mesh.geometry.attributes.normal,z=E.array,f=k.array;for(let M=0,L=0;L<z.length;M+=6,L+=3)z[L]=l[M]*g+v[M]*d+S[M]*b+y[M]*_,z[L+1]=l[M+1]*g+v[M+1]*d+S[M+1]*b+y[M+1]*_,z[L+2]=l[M+2]*g+v[M+2]*d+S[M+2]*b+y[M+2]*_,f[L]=v[M+3]+(S[M+3]-v[M+3])*u,f[L+1]=v[M+4]+(S[M+4]-v[M+4])*u,f[L+2]=v[M+5]+(S[M+5]-v[M+5])*u;E.needsUpdate=k.needsUpdate=!0}};return n}function z2({islandTop:e,clothWorkerUrl:t,syncCloth:o,field:n=[160,80]}){let r={t:{value:0},on:!0,spd:{value:1.8},gust:{value:new j(.9207,.3903,0)}},s=e;function a(g,d){let b=Math.sin(g*127.1+d*311.7)*43758.5453;return b-Math.floor(b)}let i=new Float64Array(256*6).fill(NaN);function h(g,d,b){i[g]=d,i[g+1]=b,i[g+2]=a(d,b),i[g+3]=a(d+1,b),i[g+4]=a(d,b+1),i[g+5]=a(d+1,b+1)}function x(g,d){let b=((d&15)*16+(g&15))*6;return(i[b]!==g||i[b+1]!==d)&&h(b,g,d),b+2}function p(g,d){let b=Math.floor(g),_=Math.floor(d),E=g-b,k=d-_;E=E*E*(3-2*E),k=k*k*(3-2*k);let z=x(b,_),f=i[z],M=i[z+1],L=i[z+2],R=i[z+3];return(f*(1-E)+M*E)*(1-k)+(L*(1-E)+R*E)*k}let c=new Float64Array(8),u=(g,d)=>{c[g]=i[d],c[g+1]=i[d+1],c[g+2]=i[d+2],c[g+3]=i[d+3]},l=xa.toHalfFloat;function v(){let g=0,d=0;for(;g===0;)g=Math.random();for(;d===0;)d=Math.random();return Math.sqrt(-2*Math.log(g))*Math.cos(2*Math.PI*d)}let S={x:NaN,y:NaN,z:NaN},y={dir:new Me(.92,.39).normalize(),mean:1.8,U:1.8,adv:0,step(g){let b=.42*Math.sqrt(Math.max(this.mean,.3)/3);this.U+=.18*(this.mean-this.U)*g+b*Math.sqrt(g)*v(),this.U=Math.max(0,Math.min(this.U,this.mean*1.6+.5)),this.adv+=this.U*.85*g,r.spd.value=this.U,r.gust.value.set(this.dir.x,this.dir.y,this.adv*1.7)},at(g,d,b,_){return S.x=g,S.y=d,S.z=b,this.atPoint(S,_)},atPoint({x:g,y:d,z:b},_){let E=this.dir,k=g*E.x+b*E.y-this.adv,z=-g*E.y+b*E.x,f=p(k*.04,z*.1),M=p(k*.17+7.3,z*.24-3.1),L=.45+1*f+.35*(M-.5),R=.55+.45*Math.min(Math.max((d-s+.4)/5,0),1),A=this.U*L*R,T=(M-.5)*.45,W=Math.cos(T),B=Math.sin(T);return _.x=A*(E.x*W-E.y*B),_.y=A*(E.x*B+E.y*W),_}},w={W:n[0],H:n[1],box:null,tex:null,d:null,v:null,w0:null,uMin:{value:new Me},uSize:{value:new Me(1,1)},uTex:{value:null},uLean:{value:10},uFlut:{value:.03},init(g){this.box=g;let d=this.W*this.H;this.d=new Float32Array(d*2),this.v=new Float32Array(d*2),this.w0=new Float32Array(d);for(let b=0;b<this.H;b++)for(let _=0;_<this.W;_++)this.w0[b*this.W+_]=2*Math.PI*(1.15+.09*(p(_*.11,b*.13)-.5));this.data=new Uint16Array(d*4),this.tex=new ko(this.data,this.W,this.H,tn,Uo),this.tex.minFilter=this.tex.magFilter=Qt,this.tex.wrapS=this.tex.wrapT=ps,this.tex.needsUpdate=!0,this.uTex.value=this.tex,this.uMin.value.set(g.min.x,g.min.z),this.uSize.value.set(g.max.x-g.min.x,g.max.z-g.min.z)},step(g){if(!this.box)return;let{W:d,H:b,d:_,v:E,w0:k,data:z}=this,f=this.uSize.value.x/d,M=this.uSize.value.y/b,L=this.uMin.value.x,R=this.uMin.value.y,A=.38,T=.7,W=.16,B=3,N=y.dir.x,F=y.dir.y,O=y.adv,I=y.U,U=.55+.45*Math.min(Math.max((s+.4-s+.4)/5,0),1),$=.35,H=(1-$)*1.05*y.mean*y.mean*U*U,D=T*H*N,C=T*H*F,V=T*$,ee=NaN,ae=NaN,X=NaN,ne=NaN;for(let J=0;J<b;J++){let oe=R+(J+.5)*M,he=oe*F,Z=oe*N;for(let te=0;te<d;te++){let Y=J*d+te,Q=Y*2,se=L+(te+.5)*f,de=se*N+he-O,ve=-se*F+Z,fe=de*.04,K=ve*.1,re=Math.floor(fe),ce=Math.floor(K);fe-=re,K-=ce,fe=fe*fe*(3-2*fe),K=K*K*(3-2*K),(re!==ee||ce!==ae)&&(ee=re,ae=ce,u(0,x(re,ce)));let be=(c[0]*(1-fe)+c[1]*fe)*(1-K)+(c[2]*(1-fe)+c[3]*fe)*K;fe=de*.17+7.3,K=ve*.24-3.1,re=Math.floor(fe),ce=Math.floor(K),fe-=re,K-=ce,fe=fe*fe*(3-2*fe),K=K*K*(3-2*K),(re!==X||ce!==ne)&&(X=re,ne=ce,u(4,x(re,ce)));let Se=(c[4]*(1-fe)+c[5]*fe)*(1-K)+(c[6]*(1-fe)+c[7]*fe)*K,Ne=I*(.45+1*be+.35*(Se-.5))*U,Te=(Se-.5)*.45,ke=Math.cos(Te),ye=Math.sin(Te),Ae=Ne*(N*ke-F*ye),Ze=Ne*(N*ye+F*ke),Ge=Math.sqrt(Ae*Ae+Ze*Ze),Qe=k[Y],Zt=te>0?Q-2:Q,wt=te<d-1?Q+2:Q,zt=J>0?Q-2*d:Q,ro=J<b-1?Q+2*d:Q,Ln=_[Zt]+_[wt]+_[zt]+_[ro]-4*_[Q],wo=_[Zt+1]+_[wt+1]+_[zt+1]+_[ro+1]-4*_[Q+1],Er=D+V*Ge*Ae-Qe*Qe*_[Q]-2*A*Qe*E[Q]+B*Ln,Yn=C+V*Ge*Ze-Qe*Qe*_[Q+1]-2*A*Qe*E[Q+1]+B*wo;E[Q]+=Er*g,E[Q+1]+=Yn*g,_[Q]+=E[Q]*g,_[Q+1]+=E[Q+1]*g;let Co=Math.sqrt(_[Q]*_[Q]+_[Q+1]*_[Q+1]);Co>W&&(_[Q]*=W/Co,_[Q+1]*=W/Co),z[Y*4]=l(_[Q]),z[Y*4+1]=l(_[Q+1]),z[Y*4+2]=l(Ge)}}this.tex.needsUpdate=!0}},m=k2({url:o?null:t,dir:y.dir.toArray(),top:s,state:()=>[y.U,y.adv]});return{WIND:r,Wind:y,Grass:w,Cloth:m}}function L2({onReport:e,onEnd:t}){let o=document.getElementById("loading"),n=o&&o.querySelector(".fill"),r=o&&o.querySelector(".pct"),s=-1,a=0,i=0,h=0,x="loading",p=l=>{if(!Number.isFinite(l))return;a=Math.max(a,Math.min(1,l));let v=a===1?100:Math.min(99,Math.round(a*100));v!==s&&(s=v,o?.report?.(v),n&&(n.style.transform="scaleX("+v/100+")"),r&&(r.textContent=v+"%"),o&&o.setAttribute("aria-valuenow",String(v)))},c=l=>{Number.isFinite(l)&&(i=Math.max(i,l),p(i))},u=l=>{clearInterval(h),h=setInterval(()=>{if(a>=l-5e-4){clearInterval(h);return}p(Math.max(i,a+(l-a)*.08))},120)};return p(.02),e(l=>{if(l.type==="progress"&&l.total)c(.02+.43*Math.min(1,l.loaded/l.total));else if(l.type==="stage"){let v={decoding:[.45,.6],building:[.6,.76],expanding:[.78,.803],warming:[.76,.99]}[l.stage];v&&typeof l.frac=="number"?(clearInterval(h),c(v[0]+(v[1]-v[0])*Math.min(1,l.frac))):v&&(c(v[0]),u(l.stage==="warming"?.855:v[1]))}else l.type==="ready"&&(clearInterval(h),c(1))}),addEventListener("message",l=>{l.origin!==location.origin||l.source!==window.parent||!l.data||x==="done"||l.data.isola==="progress"&&typeof l.data.f=="number"&&c(Math.min(.99,l.data.f))}),{ready(){x!=="done"&&(x="done",clearInterval(h),t())},get state(){return x}}}var T2=e=>(e=Math.min(1,Math.max(0,e)),e*e*(3-2*e)),pc=e=>Math.atan2(Math.sin(e),Math.cos(e)),iy=1.9;function R2({camera:e,canvas:t,FLY:o,moving:n,groundY:r,trunk:s,onChange:a,enabled:i,lens:h=()=>{}}){let x={up:1.2,ahead:.1,lean:.46,dip:.2,nod:.09,wide:{fov:48,pitch:.052},tall:{fov:64,pitch:.067},open:40.2,near:.12,down:-1.15,high:.75},p=(Z=innerWidth/innerHeight)=>{let te=T2((Z-.5)/1.1),Y=x.tall,Q=x.wide,se=Y.fov+(Q.fov-Y.fov)*te,de=2*Math.atan(Math.tan(x.open*Math.PI/180)/Z)*180/Math.PI;return{fov:Math.min(se,Math.max(32,de)),pitch:Y.pitch+(Q.pitch-Y.pitch)*te}},c=0,u=null,l=()=>u?u.lens(innerWidth/innerHeight):p(),v=Z=>{Z===c&&!Z||(c=Z,h(Z,l().fov,x.near))},S=null,y=[],w="free",m=null,g=new Nf,d=new Me;function b(Z){Z.updateWorldMatrix(!0,!1);let te=Z.geometry;te.boundingBox||te.computeBoundingBox();let Y=te.boundingBox.clone(),Q=te.attributes.position,se=-1/0,de=new j,ve=(Y.max.x-Y.min.x)*.2,fe=(Y.min.z+Y.max.z)/2;if(Q&&Q.array)for(let be=0;be<Q.count;be++)de.fromBufferAttribute(Q,be),Math.abs(de.x)<ve&&de.z>fe&&de.y>se&&(se=de.y);Number.isFinite(se)||(se=Y.min.y+(Y.max.y-Y.min.y)*.4);let K=Z.matrixWorld.clone(),re=new j(0,se,fe+(Y.max.z-fe)*.15).applyMatrix4(K),ce=new j().setFromMatrixColumn(K,2);ce.y=0,ce.normalize(),S={mat:K,inv:K.clone().invert(),bb:Y,seat:re,fwd:ce}}function _(Z,te=0){Z.updateWorldMatrix(!0,!1);let Y=Z.geometry;Y.boundingBox||Y.computeBoundingBox();let Q=Y.boundingBox.clone();te&&Q.expandByScalar(-te),y.push({inv:Z.matrixWorld.clone().invert(),bb:Q})}let E=new j,k=new j,z=new et,f=new xf,M=new j;function L(Z,te,Y,Q,se){if(E.copy(Y.origin).applyMatrix4(Z),k.copy(Y.direction).transformDirection(Z),z.copy(te),Q){let de=new j().setFromMatrixColumn(se,0).length(),ve=new j().setFromMatrixColumn(se,1).length(),fe=new j().setFromMatrixColumn(se,2).length();z.min.x-=Q/de,z.max.x+=Q/de,z.min.y-=Q/ve,z.max.y+=Q/ve,z.min.z-=Q/fe,z.max.z+=Q/fe}return f.set(E,k),f.intersectBox(z,M)?M.applyMatrix4(Z.clone().invert()).distanceTo(Y.origin):1/0}function R(Z,te,Y){if(!S||!i())return!1;let Q=t.getBoundingClientRect();d.set((Z-Q.left)/Q.width*2-1,-((te-Q.top)/Q.height)*2+1),e.updateMatrixWorld(),g.setFromCamera(d,e);let se=g.ray,de=S.seat.distanceTo(se.origin),ve=Q.height/2/Math.tan(e.fov*Math.PI/360),fe=Math.max(.05,(Y?14:4)*de/ve),K=L(S.inv,S.bb,se,fe,S.mat);if(!Number.isFinite(K))return!1;for(let re of y)if(L(re.inv,re.bb,se,0,null)<K-.3)return!1;if(s()){let re=s(),ce=se.origin.x-re.x,be=se.origin.z-re.z,Se=se.direction.x,Ne=se.direction.z,Te=Se*Se+Ne*Ne,ke=2*(ce*Se+be*Ne),ye=ce*ce+be*be-.6*.6,Ae=ke*ke-4*Te*ye;if(Te>1e-9&&Ae>0){let Ze=(-ke-Math.sqrt(Ae))/(2*Te);if(Ze>0&&Ze<K-.3&&se.origin.y+se.direction.y*Ze<re.top)return!1}}return!0}let A=(Z,te,Y,Q=new j)=>Q.set(S.seat.x+S.fwd.x*Y-S.fwd.z*Z,S.seat.y+te,S.seat.z+S.fwd.z*Y+S.fwd.x*Z),T=()=>Math.atan2(-S.fwd.x,-S.fwd.z);function W(Z,te,Y=new j){A(0,x.up+Math.sin(te)*x.nod,x.ahead,Y);let Q=x.lean+x.dip*T2((-te-.15)/.75);return Y.x+=Math.sin(Z)*Q,Y.z+=Math.cos(Z)*Q,Y}let B=()=>{let Z=T(),{pitch:te}=p();return{pos:W(Z,te),yaw:Z,pitch:te}};function N(){let Z=new j;S.mat.decompose(new j,new Wt,Z);let te=S.seat.clone().applyMatrix4(S.inv),Y=A(0,0,(S.bb.max.z-te.z)*Z.z+iy+.35),Q=s();if(Q){let se=Y.x-Q.x,de=Y.z-Q.z,ve=Math.hypot(se,de);if(ve<Q.r+.2){let fe=(Q.r+.2)/Math.max(ve,.001);Y.x=Q.x+se*fe,Y.z=Q.z+de*fe}}return Y.y=Math.max(1.2,r(Y.x,Y.z)+1.8),{pos:Y,yaw:o.yaw,pitch:Math.max(-.1,Math.min(.2,o.pitch))}}let F=Z=>(Z=Math.pow(Z,.85),Z*Z*Z*(Z*(6*Z-15)+10));function O(Z){let te=0;for(let fe=1;fe<Z.length;fe++)te+=Math.hypot(Z[fe].x-Z[fe-1].x,Z[fe].z-Z[fe-1].z);let Y=Math.min(600,Math.max(8,Math.ceil(te/.08))),Q=te/Y,se=[Z[0]],de=1,ve=0;for(let fe=1;fe<Y;fe++){let K=Z[de-1],re=Z[de],ce=Math.hypot(re.x-K.x,re.z-K.z);for(;fe*Q-ve>ce&&de<Z.length-1;)ve+=ce,de++,K=re,re=Z[de],ce=Math.hypot(re.x-K.x,re.z-K.z);let be=(fe*Q-ve)/(ce||1);se.push({x:K.x+(re.x-K.x)*be,z:K.z+(re.z-K.z)*be})}if(se.push(Z.at(-1)),Z.length>2)for(let fe=Math.ceil(2*(.4/Q)**2)+6;fe--;){let K=se[0];for(let re=1;re<Y;re++){let ce=se[re];se[re]={x:ce.x*.5+(K.x+se[re+1].x)*.25,z:ce.z*.5+(K.z+se[re+1].z)*.25},K=ce}}return{p:se,L:te}}let I=.8,U=new j;function $(Z,te,Y,Q,se=pc(te.yaw-o.yaw)){let de=(Q==="seated"?o.vel:U).clone().setY(0).clampLength(0,3);U.set(0,0,0),m={lens:c,T:Y,from:{y:e.position.y,yaw:o.yaw,pitch:o.pitch},turn:se,end:te,way:Y?O([{x:e.position.x,z:e.position.z},...Z,{x:te.pos.x,z:te.pos.z}]):null,coast:de,t:0,next:Q}}function H(Z){let te=Z.x-S.seat.x,Y=Z.z-S.seat.z,Q=S.fwd,se=-te*Q.z+Y*Q.x,de=te*Q.x+Y*Q.z,ve=s(),fe=se<0?-1:1,K=[];if(de<.9&&!(Math.abs(se)<1.2&&de>.2)){if(ve){let re=A(fe*2.1,0,-.3),ce=re.x-Z.x,be=re.z-Z.z,Se=Math.min(1,Math.max(0,((ve.x-Z.x)*ce+(ve.z-Z.z)*be)/(ce*ce+be*be||1)));Math.hypot(Z.x+ce*Se-ve.x,Z.z+be*Se-ve.z)<1.1&&(fe=-fe)}(Math.abs(se)<1.6||de<-.6)&&K.push(A(fe*2.15,0,-.3)),K.push(A(fe*1.35,0,.95))}else de>1.1&&K.push(A(Math.max(-.5,Math.min(.5,se)),0,.9));return{list:K,way:fe}}function D(){let{list:Z,way:te}=H(e.position),Y=B(),Q=pc(Y.yaw-o.yaw);Math.abs(Q)>2.6&&Q*te>0&&(Q-=te*2*Math.PI);let se=0,de=e.position;for(let ve of[...Z,Y.pos])se+=Math.hypot(ve.x-de.x,ve.z-de.z),de=ve;$(Z,Y,Math.min(7.2,Math.max(2.9,1.6+.85*Math.pow(se,.62),2.2+.75*Math.abs(Q))),"seated",Q)}function C(Z,te=null){if(!(!(S||te)||w==="in"||w==="seated")){if(u=te,w="in",a(!0),u){let Y=u.pose(innerWidth/innerHeight),Q=pc(Y.yaw-o.yaw);$([],Y,Z?0:u.lasts(e.position.distanceTo(Y.pos),Math.abs(Q)),"seated",Q),Z&&ee(0);return}Z?($([],B(),0,"seated"),ee(0)):D()}}function V(){if(w!=="seated"&&w!=="in")return;if(u){$([],u.out(o),u.up,"free"),w="out",a(!1);return}let Z=w==="seated"||e.position.distanceTo(S.seat)<1.6,te=N(),Y=Z?[]:H(e.position).list;$(Y,te,Z?1.7:2.2,"free"),w="out",a(!1)}function ee(Z){if(w!=="free"){if((w==="seated"||w==="in")&&n()&&V(),o.vel.set(0,0,0),m){let te=m;te.t=Math.min(te.T,te.t+Z);let Y=te.T>0?te.t/te.T:1,Q=F(Y),{from:se,end:de}=te;if(Y<1){let{p:ve}=te.way,fe=te.t<I?te.t*(1-te.t/I)**3:0,K=Q*(ve.length-1),re=Math.min(ve.length-2,Math.floor(K)),ce=K-re;U.copy(e.position),e.position.set(ve[re].x+(ve[re+1].x-ve[re].x)*ce+te.coast.x*fe,se.y+(de.pos.y-se.y)*Q,ve[re].z+(ve[re+1].z-ve[re].z)*ce+te.coast.z*fe),Z>0&&U.subVectors(e.position,U).divideScalar(Z),o.yaw=se.yaw+te.turn*Q,o.pitch=se.pitch+(de.pitch-se.pitch)*Q}else e.position.copy(de.pos),o.yaw=se.yaw+te.turn,o.pitch=de.pitch,U.set(0,0,0);o.lookX=o.lookY=0,v(te.lens+((te.next==="seated"?1:0)-te.lens)*Q),e.rotation.set(o.pitch,o.yaw,0,"YXZ"),te.t>=te.T&&(w=te.next,m=null,u&&(w==="free"?u=null:u.settle()));return}w==="seated"&&(v(1),u?u.keep(o,Z,e.position):(o.pitch=Math.max(x.down,Math.min(x.high,o.pitch)),W(o.yaw,o.pitch,e.position)),e.rotation.set(o.pitch,o.yaw,0,"YXZ"))}}let ae=null,X=null,ne=0,J=0,oe=!1;t.addEventListener("pointerdown",Z=>{Z.isPrimary&&Z.button===0&&(X={id:Z.pointerId,x:Z.clientX,y:Z.clientY,t:performance.now()})}),addEventListener("pointerup",Z=>{let te=X;if(X=null,!te||Z.pointerId!==te.id)return;let Y=Z.pointerType!=="mouse",Q=Y?12:6;Math.hypot(Z.clientX-te.x,Z.clientY-te.y)>Q||performance.now()-te.t>600||(w==="free"&&R(Z.clientX,Z.clientY,Y)?C(!1):w==="free"&&ae&&(d.set(Z.clientX/innerWidth*2-1,1-Z.clientY/innerHeight*2),e.updateMatrixWorld(),g.setFromCamera(d,e),ae.hit(g.ray)&&C(!1,ae)))}),t.addEventListener("pointermove",Z=>{if(Z.pointerType!=="mouse"||Z.buttons){oe&&he(!1);return}let te=Z.clientX,Y=Z.clientY,Q=()=>{ne=performance.now(),he(w==="free"&&R(te,Y,!1))};clearTimeout(J),performance.now()-ne>60?Q():J=setTimeout(Q,60)}),t.addEventListener("pointerleave",()=>he(!1));function he(Z){Z!==oe&&(oe=Z,document.body.classList.toggle("over-bench",Z))}return{addBench:b,addOccluder:_,get offer(){return ae},set offer(Z){ae=Z},tick:ee,sit:C,stand:V,pose:B,headAt:W,holds:()=>w!=="free",release(){w!=="free"&&(w="free",m=null,v(0),a(!1),u=null)},refit(){c&&h(c,l().fov,x.near)},lens:p,get state(){return w},get place(){return u},ready:()=>!!S&&i(),far:Z=>S?Math.hypot(Z.x-S.seat.x,Z.z-S.seat.z):1/0,get info(){return S&&{seat:S.seat.toArray(),fwd:S.fwd.toArray(),ground:r(S.seat.x,S.seat.z)}},LOOK:x}}function A2(e,t){let o=e.matrixWorld.clone().invert(),n=new Le,r=Gs(o),s=new It,a=new et,i=new j,h=new j,x=[],p=new WeakMap;function c(y){if(!y.isPerspectiveCamera||y.isArrayCamera||!e.visible)return 0;y.updateWorldMatrix(!0,!1),n.multiplyMatrices(o,y.matrixWorld),i.setFromMatrixPosition(n);let w=i.z>t.z[1]?1:i.z<t.z[0]?-1:0;if(!w||i.y<.2||i.y>3.2)return 0;let m=t.z[w>0?1:0];if(Math.abs(i.z-m)>5)return 0;n.multiply(y.projectionMatrixInverse);for(let g=0;g<4;g++)if(h.set(g&1?1:-1,g&2?1:-1,-1).applyMatrix4(n),(h.z-m)*w<.1||(h.sub(i),h.z*w>=0)||(h.multiplyScalar((m-.4*w-i.z)/h.z).add(i),!(h.x>t.x[0]+.6&&h.x<t.x[1]-.6&&h.y>-.35&&h.y<3.3)))return 0;return w}function u(y){y?.visible&&(y.visible=!1,x.push(y))}function l(y,w){if(!y.visible||y.castShadow||!y.geometry.boundingBox)return;let m=p.get(y);m||(y.updateWorldMatrix(!0,!1),m=y.geometry.boundingBox.clone().applyMatrix4(n.multiplyMatrices(o,y.matrixWorld)),p.set(y,m)),(w>0?m.max.z<t.z[1]-1.5:m.min.z>t.z[0]+1.5)&&u(y)}function v(y,w,m,g){let d=c(y);if(d){if(u(w),g){n.multiplyMatrices(y.projectionMatrix,y.matrixWorldInverse).multiply(e.matrixWorld),s.setFromProjectionMatrix(n);let b=t.z[d>0?1:0],_=(E,k)=>{!E.visible||!E.geometry.boundingBox||(a.copy(r.local(E,k)),d>0?a.min.z=Math.max(a.min.z,b-.45):a.max.z=Math.min(a.max.z,b+.45),(a.isEmpty()||!s.intersectsBox(a))&&r.omit(E))};for(let{mesh:E,drift:k}of g)_(E,k);for(let E of m)_(E.mesh,1.05);return}for(let b of m)l(b.mesh,d)}}function S(){for(r.end();x.length;)x.pop().visible=!0}return{covered:c,begin:v,end:S}}var D2=[.003,.006],hc=6e3;function B2({camera:e,size:t=512,share:o=.05,knobs:n={}}){let r=[],s=[],a=new j,i=new j;function h(c,u=0){c.geometry.boundingSphere||c.geometry.computeBoundingSphere(),r.some(l=>l.o===c)||r.push({o:c,least:u})}function x(){if(n.lakeLevels===!1)return;let c=.5*t*Math.abs(e.projectionMatrix.elements[5])/o;for(let{o:u,least:l}of r){let v=u.geometry,S=v.index,y=v.boundingSphere;u.getWorldScale(i);let w=a.copy(y.center).applyMatrix4(u.matrixWorld).distanceTo(e.position)-y.radius*Math.max(i.x,i.y,i.z),m=S;for(let{error:g,index:d}of u.userData.lod?.fine||[])d.count<m.count&&(g<=l||w>g*c)&&(m=d);m!==S&&(s.push(u,S),v.setIndex(m))}}function p(){for(;s.length;){let c=s.pop();s.pop().geometry.setIndex(c)}}return{add:h,mirror:x,main:p,list:r}}var vc=5e4,H2=e=>e.isInterleavedBufferAttribute?e.data:e,xc=e=>{let t=e.getWorldScale(new j);return Math.max(t.x,t.y,t.z)||1};function N2(e,t){let o=new Set;for(let r of t){for(let s of Object.values(r.geometry.attributes))o.add(H2(s));r.geometry.index&&o.add(r.geometry.index)}let n=[];return e.traverse(r=>{r.isMesh&&r.geometry&&Object.values(r.geometry.attributes).some(s=>o.has(H2(s)))&&n.push(r)}),n}function W2(e,t,{workerUrl:o,ratio:n=.2,error:r=.03,far:s=null,farOnly:a=[],keep:i=new Set}){return new Promise((h,x)=>{let p;try{p=new Worker(o,{type:"module"})}catch(y){x(y);return}let c=[],u=performance.now(),l=0,v=(y,w,m,g)=>{let d=y.geometry,b=d.index,_=d.attributes.position;if(!b||!b.array||!_||d.groups.length)return;let E=_.count,k=new Float32Array(E*3);for(let f=0;f<E;f++)k[f*3]=_.getX(f),k[f*3+1]=_.getY(f),k[f*3+2]=_.getZ(f);let z=new Uint32Array(b.array);c.push({id:l,o:y,level:w,before:z.length/3,n:E}),p.postMessage({id:l++,index:z,positions:k,target:Math.max(3,Math.floor(z.length*m/3)*3),error:g/xc(y),lock:w==="near"},[z.buffer,k.buffer])};for(let y of e)v(y,"near",y.userData.lightenRatio||n,y.userData.lightenError||r),s&&v(y,"far",s.ratio,s.error);if(s)for(let y of a)v(y,"far",s.ratio,s.error);if(!c.length){p.terminate(),h([]);return}let S=new Map;p.onerror=y=>{p.terminate(),x(y.error||new Error(y.message))},p.onmessage=({data:{id:y,index:w}})=>{if(S.set(y,w),S.size<c.length)return;p.terminate();for(let d of t)d.geometry.dispose();let m=new Map;for(let d of c){let b=S.get(d.id),_=new we(d.n<=65536?new Uint16Array(b):b,1),E=d.o.userData.lod||(d.o.userData.lod={near:d.o.geometry.index,far:null,on:"near"});d.level==="near"?(d.o.geometry.setIndex(_),E.near=_):E.far=_;let k=m.get(d.o)||m.set(d.o,[d.o.name,d.before,d.before,d.before]).get(d.o);k[d.level==="near"?2:3]=b.length/3}for(let d of t)i.has(d.geometry)||Hr(d,new Set);let g=[...m.values()];g.forEach(d=>d.push(Math.round(performance.now()-u))),h(g)}})}function Ui(e){return e.filter(t=>t.geometry.index&&t.geometry.index.array&&t.geometry.attributes.position&&!t.geometry.groups.length).map(t=>{let o=t.geometry.attributes.position,n=o.count,r=new Float32Array(n*3);for(let s=0;s<n;s++)r[s*3]=o.getX(s),r[s*3+1]=o.getY(s),r[s*3+2]=o.getZ(s);return{o:t,positions:r,index:new Uint32Array(t.geometry.index.array),n,scale:xc(t)}})}function O2(e,{workerUrl:t,ratio:o=.04,error:n=.4,fine:r=null,later:s=a=>a()}){return new Promise((a,i)=>{let h;try{h=new Worker(t,{type:"module"})}catch(l){i(l);return}let x=performance.now(),p=new Map,c=[];for(let l of e)if(l.before=l.index.length/3,o&&c.push({j:l,ratio:o,error:n}),r)for(let v of r.errors)c.push({j:l,ratio:0,error:v,fine:!0});let u=c.length;if(!u){h.terminate(),a([]);return}h.onerror=l=>{h.terminate(),i(l.error||new Error(l.message))},h.onmessage=({data:{id:l,index:v}})=>{let{j:S,error:y,fine:w}=c[l],m=new we(S.n<=65536?new Uint16Array(v):v,1),g=p.get(S)||p.set(S,[S.o.name,S.before,0]).get(S),d=S.o.userData.lod||(S.o.userData.lod={near:S.o.geometry.index,far:null,on:"near"});if(w?((g.fine||={})[y]=v.length/3,v.length<d.near.count/2&&((d.fine||=[]).push({error:y,index:m}),d.fine.sort((b,_)=>b.error-_.error))):(d.far=m,g[2]=v.length/3),--u===0){if(h.terminate(),r)for(let{o:_}of e){let{near:E,fine:k}=_.userData.lod;k&&s(()=>wc(_,r.moving.includes(_)?k.at(-1).index:E))}let b=[...p.values()];b.forEach(_=>_.push(Math.round(performance.now()-x))),a(b)}},c.forEach(({j:l,ratio:v,error:S},y)=>{let w=c[y+1]?.j!==l,m=w?l.index:l.index.slice(),g=w?l.positions:l.positions.slice();h.postMessage({id:y,index:m,positions:g,target:Math.max(3,Math.floor(l.before*v)*3),error:S/l.scale,lock:!1},[m.buffer,g.buffer]),w&&(l.index=l.positions=null)})})}var ly=e=>{let t=e.getWorldScale(new j),o=Math.max(t.x,t.y,t.z);return o/Math.min(t.x,t.y,t.z)<1.01?null:t.toArray().map(n=>n/o)};function gc(e){return e.filter(t=>(t.userData.lod?.near||t.geometry.index)?.array&&t.geometry.attributes.position&&!t.geometry.groups.length).map(t=>{let o=t.geometry,n=o.attributes.position.count,r=s=>{let a=new Float32Array(n*s.itemSize);for(let i=0,h=0;i<n;i++)for(let x=0;x<s.itemSize;x++)a[h++]=s.getComponent(i,x);return a};return{o:t,n,index:new Uint32Array((t.userData.lod?.near||o.index).array),positions:r(o.attributes.position),scale:xc(t),stretch:ly(t),attributes:Object.keys(o.attributes).filter(s=>s!=="position"&&!/^(_tree_id|_height|_phase|aDye|aCloth)$/.test(s)).map(s=>({name:s,size:o.attributes[s].itemSize,array:r(o.attributes[s])}))}})}function Qa(e,t=3e3,o=()=>!1){let n=new Map,r=[];e.traverse(a=>{a.isMesh&&n.set(a.geometry,(n.get(a.geometry)||0)+1)});let s=a=>{for(;a;a=a.parent)if(a.userData.graded)return!0;return!1};return e.traverse(a=>{let i=a.geometry;!a.isMesh||!a.frustumCulled||/grass/.test(a.name)||a.isSkinnedMesh||a.isInstancedMesh||a.isBatchedMesh||i.isInstancedBufferGeometry||Array.isArray(a.material)||!i.index||(a.userData.lod?.near||i.index).count<t*3||i.groups.length||i.morphAttributes.position||i.drawRange.start||i.drawRange.count!==1/0||a.onBeforeRender!==kr.prototype.onBeforeRender||n.get(i)>1||i.userData.dynamic||a.userData.dynamic||a.userData.lod?.fine||Object.values(i.attributes).some(h=>h.isInstancedBufferAttribute||h.usage===xs)||s(a)||o(a)||r.push(a)}),r}function yc(e,{workerUrl:t,errors:o=[.003,.006,.01,.02],each:n=()=>{}}){return new Promise((r,s)=>{if(!e.length){r([]);return}let a;try{a=new Worker(t,{type:"module"})}catch(c){s(c);return}let i=[],h=performance.now(),x=0,p=()=>{let{o:c,index:u,positions:l,attributes:v,scale:S,stretch:y}=e[x];a.postMessage({mesh:{index:u,positions:l,attributes:v,scale:S,stretch:y,errors:o,keep:c.userData.keepThin??.5}})};a.onerror=c=>{a.terminate(),s(c.error||new Error(c.message))},a.onmessage=({data:c})=>{let u=e[x],l=u.o.userData.lod||={near:u.o.geometry.index,far:null,on:"near"},v=l.near.count,S=[u.o.name,u.index.length/3,v/3];c.forEach((y,w)=>{y.length>v/1.5||(v=y.length,S.push(v/3),(l.fine||=[]).push({error:o[w],index:new we(u.n<=65536?new Uint16Array(y):y,1)}))}),i.push(S),n(u),u.index=u.positions=u.attributes=null,++x<e.length?p():(a.terminate(),i.ms=Math.round(performance.now()-h),r(i))},p()})}function wc(e,t){let o=null;e.userData.castIndex=t,e.onBeforeShadow=()=>{o=e.geometry.index,e.geometry.setIndex(t)},e.onAfterShadow=()=>{o&&e.geometry.setIndex(o),o=null}}function P2(e=!1){let t=[],o=new Float64Array(16);return{add:n=>{t.push(n)},get waiting(){return t.length},look({matrixWorld:{elements:n}}){let r=0;for(let s=0;s<16;s++)r=Math.max(r,Math.abs(n[s]-o[s])),o[s]=n[s];if(e||r>.002)for(;t.length;)t.shift()()}}}function Vn({at:e=80,back:t=65}){let o=[],n=new j,r=new j;function s(u){u.geometry.boundingSphere||u.geometry.computeBoundingSphere(),o.push(u)}let a=!1;function i(u){a=!1;for(let l of o){let v=l.userData.lod;if(!v||!v.far)continue;n.copy(l.geometry.boundingSphere.center).applyMatrix4(l.matrixWorld),l.getWorldScale(r);let S=n.distanceTo(u.position)-l.geometry.boundingSphere.radius*Math.max(r.x,r.y,r.z);v.on==="near"&&S>(v.at??e)?(l.geometry.setIndex(v.far),v.on="far",a=!0):v.on==="far"&&S<(v.back??t)&&(l.geometry.setIndex(v.near),v.on="near",a=!0)}}function h(u){return i(u),a}function x(){for(let u of o){let l=u.userData.lod;l&&l.far&&l.on==="near"&&u.geometry.setIndex(l.far)}}function p(){for(let u of o){let l=u.userData.lod;if(l&&l.far&&l.on==="near"){let v=l.drawn||l.near;u.geometry.index!==v&&u.geometry.setIndex(v)}}}function c(u,l,v=1/3){for(let S of o){let y=S.userData.lod;if(!y.fine)continue;n.copy(S.geometry.boundingSphere.center).applyMatrix4(S.matrixWorld),S.getWorldScale(r);let w=n.distanceTo(u.position)-S.geometry.boundingSphere.radius*Math.max(r.x,r.y,r.z),m=y.on==="far"?y.far:y.near;for(let{error:g,index:d,from:b=0}of y.fine)d.count<m.count&&w>(y.drawn===d?.9:1)*Math.max(b,g*l/v)&&(m=d);y.drawn=m,S.geometry.index!==m&&S.geometry.setIndex(m)}}return{add:s,update:h,meshes:o,mirror:x,main:p,eye:c}}var zn=typeof WebAssembly=="object"&&wl.supported,No=zn?wl:(await import("./meshopt_decoder_reference.module-4HGMMLP2.js")).MeshoptDecoder;zn||console.warn("WebAssembly is unavailable here: the world decodes in plain JS (slower)");Sl();z0();var xo="v1004",qc="9f83aca2",ev,cy=new Promise(e=>{ev=e}),He=new URLSearchParams(location.search).has("dev");He&&document.body.classList.add("dev");var tv=Promise.resolve(Jd).then(om),_e=new URLSearchParams(location.search),co=matchMedia("(hover: none) and (pointer: coarse)").matches,Ce={lodOff:!1,lodRangeOff:!1,mirrorKeep:void 0,kuwLoop:!1,shadow:0,noMirror:!1,mirrorEveryFrame:!1,shadowEveryFrame:void 0,shadowHold:!1,mirrorHold:void 0,mirrorHoldMode:"direction",shadowCache:!0};window.KNOBS=Ce;Ce.slim=zl;var yr=_e.has("capture")?null:ip(),Gc=vi&&!yr;yr&&np();var{WORLD_URL:ov,GLB_URL:nv,GLB_ABS:Lc,GLB_BYTES:C2,halfMeadow:fy,MEADOW_URL:uy,MEADOW_ABS:my,MEADOW_SOURCE:cl,MEADOW_REST_URL:dy,MEADOW_REST_ABS:rv}=X1(_e,He,co&&zn);window.WORLD_URL=ov;var Sr=L2({onReport:tp,onEnd:()=>{Wo.readyAt||(Wo.readyAt=performance.now()),setTimeout(()=>document.body.classList.add("ready"),vi?1800:300)}}),Uc,av=new Promise(e=>{Uc=e}),sv=async e=>{let t=Gc?await rp(Lc,xo,C2):null;return $e(()=>Cs({url:nv,abs:Lc,blob:t,size:C2,asked:e,cache:!ov&&!He&&!t?"background":!1},(o,n)=>{Et({type:"progress",loaded:o,total:n}),n-o<25e4&&Uc()}),"the island",Rn)},iv=e=>(console.error("island_world.glb failed to load",e),bn("The island could not load."),null),py=performance.now(),lv=null,F2=Gc?null:new Promise(e=>{lv=e}),Vc=Gc?null:sv(lv).catch(iv),cv=u1(xo),hy=co&&!(He&&_e.has("phonesky"))?d1(!0,qc):null;F2&&await Promise.race([F2,new Promise(e=>setTimeout(e,100))]);var ge=(()=>{try{return new Ef({powerPreference:co?"high-performance":"default",antialias:_e.has("aa"),preserveDrawingBuffer:_e.has("capture")})}catch(e){throw bn("This browser could not start WebGL 2 for the island."),e}})();ge.debug.checkShaderErrors=He;Vc||=sv().catch(iv);var Tc=()=>$e(bl(()=>import("./ktx2-loader-BCE3HQLV.js"),"the texture reader"),"the texture reader",Rn),fv=/island_world_phone/.test(nv),nl=am(ge),uv=async(e,t)=>nl?new js:Object.assign(new(await e).KTX2Loader().setWorkerLimit(vl).setTranscoderPath(new URL("./basis/",location.href).href).detectSupport(ge),{early:t}),$c=fv&&!nl?Tc():null,vy=$c&&m1();for(let e of[$c,window.GRIDS_FETCH])e?.catch(()=>{});co&&lc(ge,4);var xy=Promise.all([Jf(ge,{size:co?512:1024}),n1(ge,co?512:1024),o1(ge)]);Gh(ge,()=>Sr.state!=="done"?!1:(Nc.last&&!(yr&&performance.now()-Ee.ready<6e4)&&sp({...Nc.last,hour:yo?.turn??0,bench:Ue.state!=="free"&&!Ue.place}),!0));ge.shadowMap.enabled=!0;ge.shadowMap.type=of;var gy=e=>$e(()=>import("./detect-gpu-N7LOP73L.js"),"the table of GPUs").then(t=>t.getGPUTier(e)),Mn=!co&&!_e.get("tier")&&!_e.has("capture")?await or(gy({glContext:ge.getContext(),benchmarksURL:"./gpu-benchmarks"}).catch(()=>null),"the table of GPUs",4e3):null,jc=!!(Mn&&Mn.type==="BENCHMARK"&&Mn.tier<=1),yy=jc||!zn;zn||console.info("no WebAssembly (the JavaScript optimizer is blocked here): the light tier");Mn&&console.info(`gpu: ${Mn.gpu||"?"} rank ${Mn.tier} (${Mn.type})${Mn.fps?" (~"+Mn.fps+" fps in the table)":""}${jc?" - the light tier":""}`);var mv=!1,bc=null,Po=c2({renderer:ge,q:_e,touchFirst:co,dev:He,knobs:Ce,mirrorTarget:()=>go&&go.userData.mirror,onDprChange:()=>{mv&&kt.resize()},light:yy,hooks:{samples:e=>{let t=kt.samples;return kt.setSamples(e),t},kuwHalf:e=>{let t=kt.kuwaharaHalf;return kt.setKuwaharaHalf(e),t},bladeNear:e=>{let t=ls.value;return ls.value=e,Is({near:e,far:dl.value,from:br.value.x,to:br.value.y,feet:pl.value}),t}}}),pe=Po.memory,Wo=Po.TIER,wy=_e.get("bench")==="cut"?Promise.resolve(null):od(pe);pe&&lc(ge,4);window.TIER=Wo;window.applyDpr=Po.applyDpr;Object.assign(ge.domElement.style,{display:"block",width:"100%",height:"100%",objectFit:"cover"});ge.setDrawingBufferSize(innerWidth,innerHeight,Po.fitDpr(Po.dpr));addEventListener("resize",Po.requestResize);ge.toneMapping=ff;ge.outputColorSpace=So;document.getElementById("app").appendChild(ge.domElement);var xe=new Mo;_e.has("noorder")||fu(De,ge,xe);var Rc=null,Ht=yh(),dv=e=>{let t=window.HOUSE_WALK;return t?.ajar?t.windows?.glass(e)||null:xr?.from(e.position)?xr:null},by=Cp(xe,sn,Ce,dv,()=>Oc,Ht,e=>Ce.storeys!==!1&&window.HOUSE_WALK?.ajar&&window.HOUSE_WALK.storeys?.from(e)||null,e=>Rc?.from(e.position)?Rc:null);xe.background=new at("#8b95ab");xe.fog=new Mf("#98a0b2",900,3400);var Ac={value:null},cs={value:new j(.84,.242,.485).normalize()},Kc={value:1},I2=window.GRIDS_FETCH,kn=await $e(bl(async()=>{let e=I2||fetch("./world-grids.bin?v="+xo);I2=null;let t=await e;if(!t.ok)throw new Error("world-grids.bin "+t.status);return tm(await t.arrayBuffer())},"the ground"),"the ground",Rn).catch(e=>{throw bn("The island could not load."),e});Rc=Hh(kn.island);var Sy=Th(kn.island),ua={...kn.profile,originalGround:kn.ground},tt=P1?C1(kn.island,.02,{trunk:rn}):null,pv=ua.offsets[le.nodes.house],Fe={state:"idle",pending:!1,door:null,load:()=>{}},Rt={value:1};for(let e of Object.values(hi.views))for(let t of["eye","target"])e[t][1]+=pv;var wr=[],fl={value:f1(new Af,"./interior-warm.webp?v="+qc,"the room's paint")};pe&&(fl.value.userData.halved=!0);wr.push(fl.value);fl.value.colorSpace=So;var _r=_e.has("capture")||matchMedia("(prefers-reduced-motion: reduce)").matches,_y=!pe&&(!_r||He||_e.has("capture")),Yt=p1({scene:xe,build:qc,plate:hy,phone:pe&&!(He&&_e.get("phonesky")==="0"),visibleSun:cs,visibleSunOn:Kc,billow:_y,still:_r,halve:e=>{pe?Vs(e,1024):He&&_e.get("sky")==="half"&&Vs(e,1024)}});wr.push(Yt.panoTex);Yt.billowTex&&wr.push(Yt.billowTex);Ac.value=Yt.panoTex;window.SKY=Yt;var hv=M2({canvas:ge.domElement}),{camera:ue,controls:Xc,heroFov:vv,HORIZON:Yc,applyHorizon:ul,LOOKAT:rl,setCamMode:xv,restoreHero:Zc,restoreDefault:gv}=hv,Qc=e=>(...t)=>(Ue.release(),e(...t));window.LOOKAT=Qc(rl);window.restoreHero=Qc(Zc);window.restoreDefault=Qc(gv);var{COLLIDE:vo,groundY:it,registerBox:q2,registerLine:Ey,buildGroundGrid:My,collideCamera:yv}=i2({camera:ue,grid:kn.island}),ma=jh({groundY:it});window.COLLIDE=vo;window.groundY=it;var Oo=l2({camera:ue,controls:Xc,groundY:it,locked:()=>Fe.pending,canvas:ge.domElement,hud:document.getElementById("hud"),stickEl:document.getElementById("stick"),collideCamera:(e,t)=>{Ue.holds()||yv(e,t)},fov0:vv(innerWidth/innerHeight),touchFirst:co,onHeroKey:()=>{Ue.release(),Zc()}});hv.bindFly(Oo);var{FLY:Ct,MOVE:Dc,fly:wv,walk:bv}=Oo;await new Promise(e=>setTimeout(e,0));var Xt=wm({scene:xe,camera:ue,groundY:it,still:_r,lightTier:pe,wind:()=>yt.gust.value});window.LIFE=Xt;await new Promise(e=>setTimeout(e,0));var Sv=[],as=null,Sc=(e,...t)=>{as?as[e](...t):Sv.push([e,t])},ky=()=>$e(()=>import("./songbird-SCPDKYN3.js"),"the goldfinch").then(async({createSongbird:e})=>{let t=e({scene:xe,camera:ue,groundY:it,obstacles:vo,still:_e.has("capture"),calm:_r&&!_e.has("capture"),sunward:cs,visitor:()=>({seated:Ue.state==="seated"&&!Ue.place||lt?.seated,indoors:!!window.HOUSE_WALK?.walking,free:Sr.state==="done"}),hour:()=>yo?.dark?1:0});for(let[o,n]of Sv)t[o](...n);t.root.visible=t.shade.visible=!1;{let o=[];for(let n of[t.root,t.shade])n.traverse(r=>r.isMesh&&o.push(r));await kt.prepare(xe,ue,o)}window.SONGBIRD=as=t}).catch(e=>console.warn("the goldfinch did not come",e));window.MOVE=Dc;var _v=()=>Oo.KEYS.w||Oo.KEYS.a||Oo.KEYS.s||Oo.KEYS.d||!!(Dc.f||Dc.r),Ue=R2({camera:ue,canvas:ge.domElement,FLY:Ct,groundY:it,trunk:()=>vo.trunk,moving:_v,enabled:()=>Sr.state==="done"&&Ct.on&&!Fe.pending,lens:(e,t,o)=>{Yc.hold=1-e;{let n=window.HOUSE_WALK?.within?.08:vo.close?ic:1.5;ue.near=n+(o-n)*Math.min(1,e*2.4)}ue.fov=Ct.fov0+(t-Ct.fov0)*e,ul()},onChange:e=>{document.body.classList.toggle("seated",e),Ue.place?(Ue.place.dim(e),Ly()):zy(e)}});He&&(window.OPENING=Sr,window.SEAT=Ue);var yo=null,Bc=null;function zy(e){yo?yo.sit(e):e&&Jc()}function Jc(){return Kn?Bc||=$e(()=>import("./hours-C3Q5AR7N.js"),"the hours").then(({createHours:e})=>{let t=[];return xe.traverse(o=>{o.material?.name?.startsWith(le.prefixes.houseWindow)&&o.geometry.attributes.position.count===4&&t.push(o)}),e({renderer:ge,scene:xe,camera:ue,sky:Yt,sea:go,sun:Xn,oilSun:ut,shadow:Pe,post:kt,seat:Ue,groundY:it,panes:t,home:xe.getObjectByName(le.nodes.house),house:()=>window.HOUSE_WALK,warpAt:ao.has("warp")?o=>Dv(o,ns):null,life:Xt,phone:pe,still:_r})}).then(e=>(yo=e,He&&(window.HOURS=e),e.sit(!Ue.place&&(Ue.state==="in"||Ue.state==="seated")),e)).catch(e=>{Bc=null,console.warn("the hours did not load",e)}):null}var al=null,G2=null;function Ly(){let e=Ue.place;Kn&&(G2||=$e(()=>import("./loft-sights-UV5OHQP7.js"),"the loft's sights").then(({createLoftSights:t})=>{al=t({renderer:ge,scene:xe,camera:ue,sea:go,post:kt,groundY:it,still:_r,pose:e.pose(innerWidth/innerHeight),hour:()=>yo?.turn??0,sails:()=>((yo?.on?yo.U.uDrift.value:0)+Yt.shift.value)*2*Math.PI,swell:Yt.grown,plate:Yt.panoTex,phone:pe}),He&&(window.LOFTDAY=al)}).catch(t=>{G2=null,console.warn("the loft's sights did not load",t)}))}var _c=null,U2=!1,Ec=null,V2=!1;function Ty(){let e=window.HOUSE_WALK?.foot>2.6;e&&!V2&&(V2=!0,$e(()=>import("./loft-seat-WCZCFKHO.js"),"the seat in the loft").then(n=>{Ec=n.loftSeat({walk:window.HOUSE_WALK,still:_r,free:()=>Sr.state==="done"&&!Fe.pending,taken:()=>!!lt?.busy||Vo().asks}),He&&(window.LOFTSEAT=Ec)}).catch(n=>console.warn("no cushions to sit on",n)));let t=Ue.place||(e?Ec:null),o=(t||Ue).far(ue.position);if(!t&&o<16&&!Bc&&Ue.ready()&&!_e.has("capture")&&Jc(),_c)return _c.near(o,t,ue.position);U2||!(t||o<16&&Ue.ready())||(U2=!0,$e(()=>import("./bench-prompt-CTMAQKX2.js"),"the words by the bench").then(({createBenchPrompt:n})=>{_c=n({seat:Ue,touch:co,taken:()=>!!lt?.busy||!!window.HOUSE_WALK?.walking||Vo().asks||!!document.querySelector(".seat-chip.on")})}).catch(n=>console.warn("no words by the bench",n)))}var Hc=!1,Nc=lp({camera:ue,fly:Ct,free:()=>Sr.state==="done"&&Ct.on&&Ue.state==="free"&&!lt?.busy&&!Fe.pending&&!window.SCROLL?.busy&&!window.HOUSE_WALK?.guiding&&!window.HOUSE_WALK?.climbing}),Ji=null,el=null,jn=null,Vi=[],At=[Xt.insects.mesh,Xt.insects.wings],Wc,Oc=[],xr=null,$i=null,Sn=Vn({at:38,back:32}),ts=Vn({at:54,back:51}),Ev=Vn({at:34,back:28}),tl=Vn(pe?{at:45,back:40}:{at:90,back:80}),Qo=pe&&zn&&!_e.has("fulldetail")?[]:null,Ry=pe&&zn&&!_e.has("fulldetail"),gr=!pe&&zn&&!(He&&_e.get("mirrorlod")==="0")?[]:null,ji=gr?B2({camera:ue,knobs:Ce}):null,$2=[.003,.01],Mv=gr?Vn({at:1/0,back:-1/0}):null,ml=pe&&!_e.has("fullmeadow"),no=[],go=null,Kn=null,kv=Zs(2.45,ua),{WIND:yt,Wind:ss,Grass:Mt,Cloth:qe}=z2({islandTop:kv,clothWorkerUrl:new URL("./cloth-worker.js?v="+xo,import.meta.url).href,syncCloth:_e.has("syncCloth"),field:pe?[96,48]:[160,80]});qe.eye=ue.position;qe.start();var{Tree:Nt,TREE_VOLUME:Ay,BARK_DECL:Dy,BARK_GIRTH:By}=S2({wind:()=>ss,collide:vo}),Hy=cv.crown,Ny=cv.foot,Wy={value:new at(.269,.1863,.1262)},j2=null,Jo=null,zv=null,sl=null,is=Fh(pe?{keep:.4,mirrorKeep:.3,scale:1.38,mirrorScale:1.38,far:{keep:.22,from:28,to:44,scale:1.4}}:{keep:1,mirrorKeep:.56,scale:1.1,mirrorScale:1.75}),dl={value:pe?.06:.25},br={value:new Me(pe?6:5,pe?60:38)},ls={value:pe?.2:1},Lv={value:pe?2.04:1e3},pl={value:pe?.26:0};Is({near:ls.value,far:dl.value,from:br.value.x,to:br.value.y,feet:pl.value});var hl=Z1[pe?"phone":"desk"],Tv={value:new Me(...hl.bare)},Rv={value:new ot(...hl.kin)},Oy={value:new Me(...hl.rise)};kl(hl.bare);pe&&(zl.eye=15);He&&(window.NEARGRASS={BARE:Tv,KIN:Rv,setBare:kl,near:e=>{ls.value=e,Is({near:e,far:dl.value,from:br.value.x,to:br.value.y,feet:pl.value})}});var _n=pe?Vn({at:80,back:65}):null,ia=pe?Vn({at:1/0,back:-1/0}):null,Ja=null,os=P2(_e.has("capture"));window.CROWN=Jo;He&&(window.CROWNVIEW={get view(){return sl},K:Be});var En={level:{value:.02}};zp(tv,En.level);var ns=new et,ut=cs,Pe={map:{value:null},near:{value:null},matrix:{value:new Le},size:{value:new Me(2048,2048)},on:{value:0},lite:{value:pe&&!_e.has("fulldetail")&&!(He&&_e.get("shlite")==="0")?1:0}},Av={value:0},il={value:1},ef={value:pe?.35:.25},Pc={c:{value:new j},h:{value:new j(1,1,1)}},la=null,Ho={c:{value:new ot(0,0,1,0)},half:{value:new Me(0,0)},hc:{value:new ot(0,0,1,0)},hh:{value:new Me(0,0)}};function Dv(e,t){let o=[.6436,-.7654],n=[-.7654,-.6436],r=e.x+1.75,s=e.z+4.387,a=r*o[0]+s*o[1],i=r*n[0]+s*n[1],h=t.max.y-t.min.y,x=Math.min(1,Math.max(0,(e.y-t.min.y)/h)),p=(g,d,b)=>{let _=Math.min(1,Math.max(0,(b-g)/(d-g)));return _*_*(3-2*_)},c=a/6.87,u=i/4.63,l=g=>Math.min(1.2,Math.max(-1.2,g)),v=-.16*(1-c*c)*p(.45,1,x)+.045*Math.sin(c*5.1+1.3)*p(.4,.62,x),S=.055*x*(.6+.4*Math.sin(c*2.3+.7))*l(u),y=.04*x*(.6+.4*Math.sin(u*2.9+2.1))*l(c),w=n[0]*S+o[0]*y+.018*Math.sin(e.y*1.7+a*.9)*x,m=n[1]*S+o[1]*y+.018*Math.sin(e.y*1.3+i*1.1)*x;return new j(w,v,m)}var Py={value:cr.points.slice(0,-1).map((e,t)=>new ot(...e,...cr.points[t+1]))},Cy=`
  varying vec2 vEntryRest;
  varying float vBladeH;

  uniform mat4 uShMatrix;
  varying vec4 vShCoord;
  ${Wa}
  ${fi}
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
  const float ISLAND_TOP = ${kv.toFixed(2)};
  float whash(vec2 p){ return fract(sin(dot(p, vec2(127.1,311.7)))*43758.5453); }
  float wnoise(vec2 p){
    vec2 i = floor(p), f = fract(p);
    f = f*f*(3.0-2.0*f);
    return mix(mix(whash(i), whash(i+vec2(1,0)), f.x),
               mix(whash(i+vec2(0,1)), whash(i+vec2(1,1)), f.x), f.y);
  }

  float stw(float x){ float t = abs(fract(x + 0.5) * 2.0 - 1.0); return t * t * (3.0 - 2.0 * t); }
`,K2=`varying float vBladeSide, vBladeNear, vBladeAlong, vGust; varying vec3 vBladeW, vDeep;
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
  #endif`,Iy=pe?`
  vDeep=mix(mix(vec3(1.14,1.16,1.12),vec3(.68,.74,.74),clamp(vBladeH,0.,1.)),vec3(.90,.92,.93),smoothstep(45.,110.,length(cameraPosition.xz-vEntryRest)))*mix(mix(vec3(.38,.58,.54),vec3(1.10,1.24,.92),turfMass(vEntryRest,.10)),vec3(1.),smoothstep(58.,86.,length(cameraPosition.xz-vEntryRest)));`:`
  { float off_=length(cameraPosition.xz-vEntryRest), near_=1.-smoothstep(16.,40.,off_), here_=1.-smoothstep(58.,86.,off_); vDeep=vec3(.90,.92,.93);
  if(near_>0.){ vec2 q=vEntryRest; float hill=turfMass(q,.10), open_=smoothstep(.02,mix(.92,.56,hill),clamp(vBladeH,0.,1.));
    vDeep=mix(vDeep,mix(mix(mix(vec3(.66,.78,.84),vec3(.38,.51,.58),hill),vec3(.94,.97,.97),smoothstep(.22,.46,(cameraPosition.y-1.)/max(off_,1.))),mix(vec3(.96,.98,.97),vec3(1.04,1.06,1.03),hill),open_)*mix(.93,1.06,smoothstep(4.,27.,off_)),near_); }
  if(here_>0.){ float mass_=turfMass(vEntryRest,.10); vDeep*=mix(vec3(1.),mix(vec3(.38,.58,.54),vec3(1.44,1.48,.95),mass_)*turfAir(vEntryRest,mass_),here_); } }`,qy=`
  { float off_=length(cameraPosition.xz-vEntryRest), above_=smoothstep(.10,.26,(cameraPosition.y-3.4)/max(off_,6.)); vDeep*=mix(1.,${pe?".75":".93"}/mix(.74,1.24,clamp(vBladeH,0.,1.)),above_); }`,Gy="diffuseColor.rgb *= 1. + vGust * vec3(.62, .52, .30) * (.30 + .70 * smoothstep(.10, .80, vBladeH));";function aa(e,t,o=!1,n=[1,1,1],r=!1,s=!1,a=!1,i=null){let[h,x,p]=n.map(c=>c.toFixed(4));e.onBeforeCompile=c=>{if((t==="blade"||t==="tree")&&(c.uniforms.uGardenBrush=nn()),c.uniforms.uWt=yt.t,t==="blade"&&(c.uniforms.uWindMean=yt.spd,c.uniforms.uGustDir=yt.gust,c.vertexShader=`uniform float uWindMean; uniform vec3 uGustDir;
`+c.vertexShader),t==="tree"&&i&&Object.assign(c.uniforms,i),c.uniforms.uMirror=Av,c.uniforms.uLod=il,c.uniforms.uLodFar=dl,c.uniforms.uLodNear=ls,c.uniforms.uLodFeet=pl,c.uniforms.uLodRamp=br,c.uniforms.uWidenMax=Lv,c.uniforms.uBare=Tv,c.uniforms.uKin=Rv,c.uniforms.uRise=Oy,c.uniforms.uMirrorKeep=ef,c.uniforms.uMirrorScale=eu,c.uniforms.uStepC=Ho.c,c.uniforms.uStepHalf=Ho.half,c.uniforms.uHouseC=Ho.hc,c.uniforms.uHouseHalf=Ho.hh,tt&&t==="blade"&&(Object.assign(c.uniforms,tt.uniforms),c.vertexShader=Dn+an+Ts+c.vertexShader,c.fragmentShader=Dn+an+c.fragmentShader),t==="tree"&&(c.vertexShader=c.vertexShader.replace("#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )","#if 1")),t==="tree"&&o&&(c.vertexShader=Xm+c.vertexShader.replace("#include <beginnormal_vertex>",`#include <beginnormal_vertex>
 objectNormal=leafMotion()*objectNormal;`)),t==="tree"&&(c.vertexShader=bm+c.vertexShader.replace("#include <defaultnormal_vertex>",`objectNormal=trunkRotation(treeAnchor(${o?"_leaf_pivot":"position"}).y)*boughRotation()*shootRotation()*objectNormal;
#include <defaultnormal_vertex>`)),t==="blade"&&o&&(c.vertexShader=`#define HAS_HEIGHT
attribute float _height;
`+c.vertexShader),t==="cut"){let u=pe?`#define SHADE_AT_POINTS
`:"";c.uniforms.uGustDir=yt.gust,c.vertexShader=u+(u&&Cn)+jn.CUT_VERT+c.vertexShader,tt&&(c.uniforms.uHourAt=tt.uniforms.uHourAt),c.fragmentShader=u+jn.CUT_FRAG+jn.CUT_GLSL+c.fragmentShader.replace("#include <map_fragment>","")}t==="blade"&&r&&(c.vertexShader=`#define HAS_PHASE
attribute float _phase;
`+c.vertexShader),t==="blade"&&s&&a?(c.vertexShader=`#define HAS_ROOT
#define ROOT_REL
attribute vec4 _root3q;
uniform vec3 uRootC, uRootH;
#define _root3 (uRootC + uRootH * _root3q.xyz)
#define _root (_root3.xz)
`+c.vertexShader,c.uniforms.uRootC=Pc.c,c.uniforms.uRootH=Pc.h,c.vertexShader=c.vertexShader.replace("attribute float _height;",`attribute vec4 _height4;
#define _height (_height4.x)`)):t==="blade"&&s&&(c.vertexShader=`#define HAS_ROOT
attribute vec2 _root;
`+c.vertexShader),c.uniforms.uGrassLean=Mt.uLean,c.uniforms.uGrassFlut=Mt.uFlut,c.uniforms.uGrassTex=Mt.uTex,c.uniforms.uGrassMin=Mt.uMin,c.uniforms.uGrassSize=Mt.uSize,c.uniforms.uTrunk=Nt.uTrunk,c.uniforms.uBranch=Nt.uBranch,t==="tree"&&(c.uniforms.uGustDir=yt.gust),c.uniforms.uTreeBase=Nt.uBase,c.uniforms.uTreeH=Nt.uHeight,c.uniforms.uFlutter=Nt.uFlutter,c.uniforms.uTreeC=Nt.uCentre,c.uniforms.uTreeW=Nt.uWidth,c.uniforms.uLeafScale=is.uniforms.uLeafScale,c.uniforms.uShMatrix=Pe.matrix,c.uniforms.uShMap=Pe.map,c.uniforms.uShNear=Pe.near,c.uniforms.uShSize=Pe.size,c.uniforms.uShOn=Pe.on,c.uniforms.uShLite=Pe.lite,(t==="blade"||t==="cut")&&(Object.assign(c.uniforms,ma.uniforms),c.vertexShader=`#define HAS_PART
`+Wi()+c.vertexShader),t==="blade"&&(c.uniforms.uBladeSun=ut,c.vertexShader=`#ifndef BLADE_FAR
#define BLADE_NEAR
#endif
`+K2+Cn+c.vertexShader,c.fragmentShader=K2+`uniform vec3 uBladeSun;
#ifdef SHADE_AT_POINTS
varying float vShade;
#endif
`+c.fragmentShader),t!=="tree"&&(c.uniforms.uRearEntry=Py,c.uniforms.uRearEntryBounds={value:new ot(Math.min(...cr.points.map(u=>u[0]))-.6,Math.min(...cr.points.map(u=>u[1]))-.6,Math.max(...cr.points.map(u=>u[0]))+.6,Math.max(...cr.points.map(u=>u[1]))+.6)},c.vertexShader=`uniform vec4 uRearEntry[8];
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
         ${Fy}
         diffuseColor.rgb*=vDeep;
         ${Gy}
         `:""} ${t==="cut"?"":`{
#ifdef SHADE_AT_POINTS
 float msh = vShade;
#else
 float msh = meadowShadow();
#endif
 diffuseColor.rgb *= sceneTurfLight(msh) * sceneTurfTint(msh); ${t==="blade"?"diffuseColor.rgb = sceneTurfSoft(diffuseColor.rgb);":""} }`}`)),c.vertexShader=Cy+c.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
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

        vBladeAlong=length(transformed*vec3(${h}, ${x}, ${p}))*(1.+.78*(1.-hem));
        #endif
        #ifdef LOOK_GROUND
        transformed.y += footSink / ${x};
        #endif
        transformed += _root3 / vec3(${h}, ${x}, ${p});
        #endif
        vec3 wpos = (modelMatrix * vec4(transformed, 1.0)).xyz;
        vEntryRest = wpos.xz;
        ${t==="tree"?`vec3 anchor=treeAnchor(${o?"_leaf_pivot":"wpos"});
             ${o?"transformed.xyz = _leaf_pivot + 1.06 * uLeafScale * (leafMotion()*(wpos-_leaf_pivot));":""}
             transformed.xyz=moveTrunk(moveBranch(transformed.xyz),anchor);`:`vec4 fld = texture2D(uGrassTex, (wpos.xz - uGrassMin) / uGrassSize);
             vec2 lean = fld.rg;
             float spd = fld.b;





             ${t==="cut"?jn.cutSway(h,x,p):`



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
                 ${t==="blade"?Iy+qy:""}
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
                   keep = mix(1.0, mix(uLodFeet, keep, smoothstep(${Ml[0].toFixed(1)}, ${Ml[1].toFixed(1)}, lodDist)), uLod);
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
                 transformed.y -= (hgt - sqrt(max(hgt * hgt - dot(dspW, dspW), 0.0))) / ${x};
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
      }`)},t==="blade"&&(e.alphaToCoverage=!0),e.needsUpdate=!0}var vl=Math.min(2,Math.max(1,Math.floor((navigator.hardwareConcurrency||4)/4)));No.useWorkers?.(vl);var Cc=1,Uy=()=>{Cc++===0&&No.useWorkers?.(vl);let e=!0;return()=>{e&&--Cc===0&&No.useWorkers?.(0),e=!1}},Bv=new MessageChannel,Hv=[];Bv.port1.onmessage=()=>Hv.shift()();var $n=()=>new Promise(e=>{Hv.push(e),Bv.port2.postMessage(0)}),Fc=0,Ki=async e=>{performance.now()-Fc<4||(e&&Et(e),await $n(),Fc=performance.now())},Ee={t0:py,tiles:0};if(He){let e=(t,o,n)=>{let r=t[o];r&&(t[o]=function(...s){let a=performance.now();Ee[n+"First"]||(Ee[n+"First"]=a),Ee[n+"N"]=(Ee[n+"N"]||0)+1;let i=r.apply(this,s);return i&&i.then?i.then(h=>(Ee[n+"Last"]=performance.now(),h)):i})};e(No,"decodeGltfBufferAsync","meshopt"),e(window,"createImageBitmap","bitmap")}var ll=new zs().setMeshoptDecoder(No),ca=fv?await uv($c,vy):null;ca&&(ll.setKTX2Loader(ca),ca.init&&c1(ca));var Ye=_e.get("fish")!=="0"?D1({scene:xe,light:e=>Ao(e,ut,Pe,Rt)}):null;Ye&&At.push(Ye.group);var lt=null,Vy=He&&_e.has("meadowrest")&&!cl&&!ml,Nv=ml&&!cl?fy():{url:uy,abs:my},Wv=()=>Promise.all([Cs({...Nv,cache:"background"},()=>{}),Vy?Cs({url:dy,abs:rv,cache:"background"},()=>{}):null]);async function X2([e,t],o){Ee.meadowFetched=performance.now();let n={rest:t,twins:t?0:ml?Ti:65536,workerUrl:new URL("./meadow-worker.js?v="+xo,import.meta.url).href,workers:o},r=cl?ll:new zs().register(s=>n.plugin=new Pi(s,n));try{let s=await r.parseAsync(e,"./");return n.plugin&&(Ee.meadowDecode=Math.round(n.plugin.ms)),Ee.meadowParsed=performance.now(),s}finally{n.rest=null}}var Xi,fa=null;av.then(()=>{fa=Wv(),fa.catch(()=>{})});var ol=await Vc;Vc=null;Et({type:"stage",stage:"decoding"});Ee.fetched=performance.now();ol&&(Uc(),await av);await xy;ol&&ll.parse(ol,"./",async e=>{ol=null,Ee.parsed=performance.now(),!cl&&typeof Worker<"u"&&navigator.hardwareConcurrency>=4&&(navigator.deviceMemory||4)>=4&&!_e.has("interior")&&!navigator.connection?.saveData&&(Xi=fa.then(f=>X2(f,1)),Xi.catch(()=>{}),fa=null),await cy;let[t]=await Promise.all([or(wy,"the bench made in Blender",3e3),Promise.race([z0(),new Promise(f=>setTimeout(f,4e3))])]);Et({type:"stage",stage:"building",frac:0}),await $n();let o=e.scene;e=null,Sm(o,De,ua);let n=o.getObjectByName(le.nodes.house);n?.updateWorldMatrix(!0,!1);let r=n?.matrixWorld.clone().invert().elements,s={},a=new Map;{let f=[];o.traverse(M=>{M.isMesh&&M.userData.lodOf!==void 0&&f.push(M)});for(let M of f){let L=a.get(M.userData.lodOf)||{};M.userData.error?(L.fine||=[]).push({error:M.userData.error,index:M.geometry.index}):L[M.userData.lodLevel]=M.geometry.index,a.set(M.userData.lodOf,L),M.removeFromParent()}f.length&&console.info(`phone levels: ${a.size} meshes baked in the file - no simplifier`)}let i=f=>{let M=f;for(;M.parent;)M=M.parent;return M},h=async f=>{if(!f.isMesh)return;let M=f.geometry.userData&&f.geometry.userData.quant;if(M&&!f.geometry.userData.dequantized){f.geometry.userData.dequantized=!0;let X=performance.now();for(let[oe,he]of Object.entries(M)){let Z=performance.now(),te=oe==="POSITION"?"position":oe==="TEXCOORD_0"?"uv":oe.startsWith("TEXCOORD_")?"uv"+oe.slice(9):oe.toLowerCase(),Y=f.geometry.attributes[te];if(!Y)continue;let Q=Y.isInterleavedBufferAttribute?Y.data.array:Y.array;if(!(Q instanceof Int16Array))continue;let se=Y.itemSize,de=Y.count,ve=new Float32Array(de*se),fe=Y.isInterleavedBufferAttribute?Y.data.stride:se,K=Y.isInterleavedBufferAttribute?Y.offset:0,re=he.c,ce=he.h.map(be=>be/32767);for(let be=0;be<de;be+=16384){be&&await Ki();let Se=Math.min(de,be+16384);for(let Ne=be,Te=K+be*fe;Ne<Se;Ne++,Te+=fe)for(let ke=0;ke<se;ke++){let ye=Q[Te+ke];ve[Ne*se+ke]=re[ke]+ce[ke]*(ye<-32767?-32767:ye)}}f.geometry.setAttribute(te,new we(ve,se)),He&&(Ee.dequantDetail=Ee.dequantDetail||[]).push([f.name,oe,+(performance.now()-Z).toFixed(1),Y.isInterleavedBufferAttribute?"IL":"BA"])}let ne=f.material?.name;if(ne===le.materials.houseRoofBoards&&sd(f.geometry.attributes.position),ne===le.materials.houseRoofBoards&&(Bd(f.geometry),Dd(f.geometry)),(ne===le.materials.houseRoofBoards||ne===le.materials.houseRoofEdgeTrim||ne?.startsWith(le.prefixes.housePlaster))&&Ad(f.geometry.attributes.position),ne?.startsWith(le.prefixes.housePlaster)){let oe=Qd(f.geometry);He&&oe&&(Ee.posts=oe),Zd(f.geometry,we)}let J=performance.now();f.geometry.boundingBox=null,f.geometry.boundingSphere=null,f.geometry.attributes._tree_id||f.geometry.computeBoundingSphere(),He&&(Ee.dequant=Ee.dequant||[]).push([f.name,Math.round(performance.now()-X),"sphere",Math.round(performance.now()-J)])}if(f.material?.name?.endsWith(le.substrings.oil)){if(!Jo){f.visible=!1;return}f.geometry=f.material.name.includes(le.substrings.leaf)?Jo.leaf:Jo.wood;for(let X=f;X&&X!==o;X=X.parent)X.position.set(0,0,0),X.quaternion.identity(),X.scale.set(1,1,1),X.updateMatrix();f.updateWorldMatrix(!0,!1)}if(f.name.includes(le.substrings.clothes)){let X=f.geometry.attributes.normal;if(X&&!(X.array instanceof Float32Array)){let ne=new Float32Array(X.count*3);for(let J=0;J<X.count;J++)for(let oe=0;oe<3;oe++)ne[J*3+oe]=X.getComponent(J,oe);f.geometry.setAttribute("normal",new we(ne,3))}}if(f.name.includes(le.substrings.bench)){f.position.set(26.8,f.position.y,-2.3),f.updateWorldMatrix(!0,!1),f.geometry.dispose();let X=f.matrixWorld.elements,ne=f.scale;f.geometry=Jm(ne,pe,(J,oe)=>it(X[0]*J/ne.x+X[8]*oe/ne.z+X[12],X[2]*J/ne.x+X[10]*oe/ne.z+X[14])-X[13],t)}f.name.includes(le.substrings.clothes)&&Hp(f,it),f.material?.name===le.materials.pier&&(f.geometry.dispose(),f.geometry=Dp(pe)),f.material?.name===le.materials.boat&&(f.geometry.dispose(),f.geometry=Mp(pe));let L=f.material,R=L&&(L.emissiveMap||L.map)||null;R&&(R.colorSpace=So,f.userData.uniformPlaster=!!L?.name?.startsWith(le.prefixes.housePlaster),L?.name?.startsWith(le.prefixes.housePart)&&(R.anisotropy=Math.min(8,ge.capabilities.getMaxAnisotropy()))),ao.has("warp")&&L?.name?.startsWith(le.prefixes.housePart)&&(f.userData.houseWarp=!0,f.updateWorldMatrix(!0,!1),f.geometry.boundingBox||f.geometry.computeBoundingBox(),ns.union(f.geometry.boundingBox.clone().applyMatrix4(f.matrixWorld))),f.geometry.attributes.color_1&&(f.geometry.setAttribute("color",f.geometry.attributes.color_1),f.geometry.deleteAttribute("color_1"));let A=!!f.geometry.attributes.color,T=!!L?.name?.includes(le.substrings.bark),W=!!L?.name?.includes(le.substrings.leaf),B=!!L?.name?.endsWith(le.substrings.oil)&&(T||W);B&&W&&(R=null);let N=Object.keys(le.pictures).find(X=>R?.name===le.pictures[X]);N&&(R=$m(N),R.anisotropy=Math.min(8,ge.capabilities.getMaxAnisotropy()));let F=W;if(!F&&L?.name?.includes(le.substrings.petal)){f.visible=!1;return}if(f.name===le.nodes.water){Kn=x2({renderer:ge,camera:ue,scene:xe,memoryTier:pe,time:yt.t,shadow:Pe,boatWaterline:tv,sun:ut,dev:He&&_e.get("wdev")?_e.get("wdev").split(","):[],ground:tt,seen:X=>Ce.lakeSeen===!1||Sy(X,!window.HOUSE_WALK?.ajar&&xr?.from(X.position)?xr:null),mirror:{MIRROR:Av,MIRROR_KEEP:ef,LOD:il,knobs:Ce,applyBladeLod:Ll,skip:no,leaf:is,holdFrame:()=>(Ic&1)===1,lods:_n||ji}}),go=Kn.mesh,f.visible=!1,f.userData.replaced=!0;return}let O=new Ot({map:R,vertexColors:F||T?A:A&&!R,side:ct,fog:!0});O.name=L?.name||"",L?.name===le.materials.pier&&Bp(O,En.level),L?.userData.tint&&O.color.setRGB(...L.userData.tint);let I=L?.name===le.materials.housePaintRetint||L?.name===le.materials.houseRearDoor;if((I||L?.name?.startsWith(le.prefixes.houseWindow)&&f.geometry.attributes.position.count===4)&&(f.geometry.boundingBox||f.geometry.computeBoundingBox(),Cu(f.geometry.boundingBox,I)),(L?.name===le.materials.boat||L?.name===le.materials.rope)&&Tp(O,f,L.name===le.materials.rope),L?.name===le.materials.rope&&no.push(f),!R&&!A&&L&&O.color.copy(L.emissive&&L.emissive.getHex()?L.emissive:L.color),F&&(f.renderOrder=1),F&&(f.userData.treeCards=!0),T&&(f.userData.treeBark=!0),L?.name?.startsWith(le.prefixes.houseWindow)){f.geometry.boundingBox||f.geometry.computeBoundingBox();let X=Wu(f.geometry.boundingBox);f.geometry.attributes.position.count>4&&(O.polygonOffset=!0,O.polygonOffsetFactor=1,O.polygonOffsetUnits=0,f.renderOrder=.5),O.onBeforeCompile=ne=>{ne.uniforms.uWindowSky=Ac,ne.uniforms.uSkyShift=Yt.shift,ne.uniforms.uSkyNear=Yt.near,ne.uniforms.uVisibleSun=cs,ne.uniforms.uVisibleSunOn=Kc;let J=hi.materials[L.name]||{reflection:1,blur:1};ne.uniforms.uGlazing={value:new Me(J.reflection,J.blur)},ne.uniforms.uRoomPaint=fl,ne.uniforms.uWoodTile=ft,ne.uniforms.uDrape={value:X},ne.uniforms.uRoomSettings={value:new Me(J.interior||0,J.roomVariation||0)},ne.uniforms.uBlindOpening={value:J.blindOpening||0},ne.uniforms.uFrontDaylight={value:J.frontDaylight||0},ne.uniforms.uRoomSun=ut,ne.uniforms.uFrontGlazing={value:J.frontGlazing||0},ne.uniforms.uSideCurtains={value:J.sideCurtains||0},ne.uniforms.uGlazingLift={value:J.lift||0},ne.vertexShader=`varying vec3 vGlassWorld; varying vec3 vGlassNormal; varying vec2 vGlassUv;
`+ne.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
          vGlassWorld = (modelMatrix * vec4(position, 1.0)).xyz;
          vGlassNormal = inverseTransformDirection(normalize(normalMatrix * normal), viewMatrix);
          vGlassUv = uv;`),ne.fragmentShader=l1+Ls+Pu+Dt+`float wcNoise(vec2 p){ vec2 i=floor(p), f=fract(p); f=f*f*(3.-2.*f); float a=fract(sin(dot(i,vec2(12.9898,78.233)))*43758.5453), b=fract(sin(dot(i+vec2(1.,0.),vec2(12.9898,78.233)))*43758.5453), c=fract(sin(dot(i+vec2(0.,1.),vec2(12.9898,78.233)))*43758.5453), d=fract(sin(dot(i+vec2(1.,1.),vec2(12.9898,78.233)))*43758.5453); return mix(mix(a,b,f.x),mix(c,d,f.x),f.y); }
uniform sampler2D uWindowSky,uRoomPaint; uniform vec2 uGlazing,uRoomSettings; uniform float uDrape,uBlindOpening,uFrontDaylight,uFrontGlazing,uSideCurtains,uGlazingLift; uniform vec3 uRoomSun; varying vec3 vGlassWorld; varying vec3 vGlassNormal; varying vec2 vGlassUv;
`+ne.fragmentShader.replace("#include <opaque_fragment>",`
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
            ${Ou}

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
          #include <opaque_fragment>`)},O.customProgramCacheKey=()=>"painted-window-glass-v368d",Pr(O)}f.userData.uniformPlaster&&Td(O,De,T0,ut,Pe,jt,Rt);let U=!!L?.name?.startsWith(le.prefixes.houseChimney),$=!!L?.name?.startsWith(le.prefixes.houseFlashing);U&&(f.geometry.dispose(),f.geometry=E1(pe)),(U||$)&&pd(O,De,ut,Pe,jt,Rt,$);let H=f.name.includes(le.substrings.bench);H&&td(O,ut,Pe,jt,Rt);let D=!!L?.name?.startsWith(le.prefixes.houseGarden);if(D&&ai(O,ut,Pe,jt,Rt,null,L.name===le.materials.doorStep),L?.name?.startsWith(le.materials.houseSillFlowers)&&(f.visible=!1,f.userData.replaced=!0),f.material=O,f.userData.basic=O,f.userData.oilTree=B,f.userData.keepPainted=D||H||U||$||f.userData.uniformPlaster||A&&!R||!B&&(T||W),Vi.push(f),Md(f.name,L?.name)){if(f.castShadow=!(pe&&(T||f.name.includes(le.substrings.clothes))),f.receiveShadow=!0,pe&&(T||f.name.includes(le.substrings.clothes))&&no.push(f),pe&&T&&(f.userData.lightenRatio=.1,f.userData.lightenError=.06),pe&&f.name.includes(le.substrings.clothes)&&(f.userData.lightenRatio=.3),f.name.includes(le.substrings.house)?(q2(f,vo.pad,"house"),Ue.addOccluder(f)):f.name.includes(le.substrings.bench)&&q2(f,vo.pad),f.name.includes(le.substrings.bench)){let X=new j(1,0,0).transformDirection(f.matrixWorld),ne=new j(0,0,1).transformDirection(f.matrixWorld),J=f.geometry.boundingBox.getCenter(new j).applyMatrix4(f.matrixWorld),oe=f.geometry.attributes.position,he=new j,Z=-1e9;for(let Y=0;Y<oe.count;Y++)Z=Math.max(Z,he.fromBufferAttribute(oe,Y).applyMatrix4(f.matrixWorld).y);let te=new Map;for(let Y=0;Y<oe.count;Y++){if(he.fromBufferAttribute(oe,Y).applyMatrix4(f.matrixWorld),he.y<Z-.12)continue;let Q=he.clone().sub(J).dot(X),se=Math.round(Q/.05),de=te.get(se);(!de||he.y>de.y)&&te.set(se,{a:se*.05,y:he.y,f:he.clone().sub(J).dot(ne)})}Sc("setPerch",{c:J,along:X,front:ne,bins:[...te.values()].sort((Y,Q)=>Y.a-Q.a)})}else f.name.includes(le.substrings.clothes)&&Ey(f,a2,Yf);f.name.includes(le.substrings.bench)&&Ue.addBench(f)}else f.receiveShadow=!0;if(B&&W&&(f.receiveShadow=!0),f.name===le.nodes.meadow||f.parent?.name===le.nodes.meadow){let X=i(f).getObjectByName(le.nodes.meadowTable);if(!(X&&(X.geometry||X.children[0]?.geometry))){console.warn("meadow repack: no WEB_meadow_table");return}return ch({o:f,mat:O,name:L?.name,table:X,meshes:Vi,homeInverse:r,groundY:it,ground:tt,footprint:Ye?.footprint,half:ml,maxWidth:Lv.value,knobs:Ce,rootQuant:Pc,windify:aa,breathe:Ki,expanded:()=>{Ee.meadow=performance.now()}})}if(f.name===le.nodes.meadowTable||f.parent?.name===le.nodes.meadowTable){f.visible=!1;return}if(f.parent&&f.parent.name===le.nodes.island&&R){if(tt){let X=$1(f,r,kn.island,En.level.value,tt.wear);if(tt.wear.stones?.length){let ne=q1(tt.wear.stones);tt.uniforms.uWalkStones.value=ne.texture,tt.uniforms.uWalkStoneBox.value.copy(ne.box)}Ao(X.material,ut,Pe,Rt,{leafy:!0,low:!0}),xe.add(X),At.push(X)}Ye&&Ye.sampleGround(f),vo.grid||setTimeout(()=>{vo.grid||My(f)},1500)}else if(f.name===le.nodes.tree||T){Nt.init(Jo.box),vo.trunk={x:rn[0]+.2,z:rn[2]+.03,r:s2,top:Nt.base+.55*Nt.height};let X=Xl(f.geometry);aa(O,"tree",!1,[1,1,1],!1,!1,!1,X);let ne=new ws({depthPacking:vs,side:ct});aa(ne,"tree",!1,[1,1,1],!1,!1,!1,X),ne.customProgramCacheKey=()=>"wood-depth-v755";{let J=O.onBeforeCompile;O.onBeforeCompile=oe=>{J(oe),oe.uniforms.uBarkFlat=Wy,oe.vertexShader=Dy+oe.vertexShader.replace("#include <project_vertex>",By+"#include <project_vertex>"),oe.fragmentShader=`#define HAS_GIRTH
uniform vec3 uBarkFlat; varying float vGirth;
`+oe.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
 diffuseColor.rgb = mix(uBarkFlat, diffuseColor.rgb, smoothstep(0.012, 0.035, vGirth));`)}}f.customDepthMaterial=ne}else if(F){let X=Xl(f.geometry);aa(O,"tree",Kl(f.geometry,"_leaf_pivot"),[1,1,1],!1,!1,!1,X);let ne=O.onBeforeCompile;if(O.onBeforeCompile=J=>{ne(J),B&&Um(J,{volume:Ay,sun:ut,live:Rt,points:pe,read:jt,asked:Cn})},B){let J=new ws({depthPacking:vs,side:ct});aa(J,"tree",Kl(f.geometry,"_leaf_pivot"),[1,1,1],!1,!1,!1,X),J.customProgramCacheKey=()=>"leaf-depth-"+f.name,f.customDepthMaterial=J}O.customProgramCacheKey=()=>"treecards-"+f.name,console.log(`tree cards: ${f.geometry.attributes.position.count} verts, tint ${A?"COLOR_0":"none"}, canopy ${Nt.height.toFixed(1)} m x ${Nt.uWidth.value.toFixed(1)} m`)}else f.name.includes(le.substrings.clothes)&&(Mu(O),qe.pending=f);let C=A&&!R&&!D&&!(L?.name||"").startsWith(le.prefixes.housePart),V=f.userData.uniformPlaster||U||$||H||D||F||C;V||Ao(O,ut,Pe,Rt,{wind:f.name===le.nodes.tree||T,turf:f.parent?.name===le.nodes.island,glass:!!L?.name?.startsWith(le.prefixes.houseWindow),roof:L?.name===le.materials.roofPaint1||L?.name===le.materials.roofPaint2,bark:T,soft:f.name.includes(le.substrings.clothes),stiff:pe&&f.name.includes(le.substrings.clothes),skim:L?.name===le.materials.boat||L?.name===le.materials.pier,returns:L?.name===le.materials.houseEavesFront,trim:L?.name===le.materials.houseRoofEdgeTrim,houseCentre:new j(...T0.center),ground:f.parent?.name===le.nodes.island?tt:null,bank:{level:En.level,time:yt.t},sward:pe,breeze:yt}),f.userData.keepPainted=!0,f.userData.shadowRole={material:L?.name,cast:f.castShadow,receive:f.receiveShadow,response:F?"translucent canopy":C?"meadow":V?"authored sun/fill":"shared sun/fill"};let ee=f.geometry.userData.lod&&a.get(f.geometry.userData.lod.id),ae=f.userData.uniformPlaster?"walls":L?.name===le.materials.roofPaint1?"roof":null;if(ae){s[ae]=f;let X=f.geometry.attributes.position;for(let ne of new Set([f.geometry.index,ee?.near,ee?.far]))ne?.array&&lu(ne.array,J=>X.getZ(J)+3.52)}iu(s.roof,s.walls),L?.name===le.materials.ground&&O.side===ct&&(O.side=nf,O.shadowSide=ct,cu(f,O,De)),ee&&_n?ee.near?f.userData.lodPending={near:ee.near,far:ee.far||null,fine:ee.fine}:ee.far&&(f.userData.lod={near:f.geometry.index,far:ee.far,on:"near"},_n.add(f)):Qo&&!ee&&!C&&!F&&f.geometry.index&&f.geometry.index.count>=vc*3&&Qo.push(f),gr&&!C&&!F&&f!==qe.pending&&f.geometry.index&&f.geometry.index.count>=vc*3&&gr.push(f)},x=await or(Hy,"the crown's wood");x&&await No.ready,Jo=x&&Dm(Am(No,x),{keep:pe?m0(ge)?Be.keep:Be.least:1,phone:pe});let p=[];o.traverse(f=>{f.isMesh&&p.push(f)});let c=[],u=performance.now();for(let f=0;f<p.length;f++){let M=p[f];performance.now()-u>4&&(Et({type:"stage",stage:"building",frac:f/p.length}),await $n(),u=performance.now()),Fc=performance.now();let L=performance.now();await h(M),He&&c.push([M.name,Math.round(performance.now()-L)])}He&&(Ee.visits=c.sort((f,M)=>M[1]-f[1]).slice(0,8)),Ee.visited=performance.now(),xe.add(o),At.push(o),Fe.doors=(()=>{let f=o.getObjectByName(le.nodes.house);return f?Lo.map(M=>f.localToWorld(new j(...M.at))):[]})(),n&&(Fe.view=A2(n,Tt)),Fe.door=Fe.doors[0]||null;{let f=o.getObjectByName(le.nodes.house);if(f){f.updateWorldMatrix(!0,!1);let M=f.matrixWorld.clone().invert(),L=new j;Xt.setKeepOut((R,A)=>(L.set(R,f.matrixWorld.elements[13],A).applyMatrix4(M),L.x>-5.3&&L.x<8.32&&L.z>-8.18&&L.z<1.16))}}Vh(Fe,{phone:Ry,still:_e.has("capture"),off:_e.has("nohouse"),plain:ll,ktx2Code:()=>nl?Promise.resolve():Tc(),decodeWorkers:Uy,letGo:()=>Oo.releaseMovement(),withTextures:async()=>new zs().setMeshoptDecoder(No).setKTX2Loader(await uv(nl||Tc())),room:()=>({yieldTask:$n,THREE:De,scene:xe,still:Ht,levelsWorker:_e.has("nolevels")?null:new URL("./simplify-worker.js?v="+xo,import.meta.url).href,root:o,collide:vo,memoryTier:pe,lookat:rl,pose:_e.get("interior"),renderer:ge,camera:ue,fly:Ct,clipAlso:[le.nodes.meadow,le.nodes.island],roof:{box:ns,names:le}})}),(_e.has("interior")||He&&_e.has("scroll"))&&Fe.load();let l=()=>{--Cc===0&&No.useWorkers?.(0),ca&&ca.dispose()},v=async()=>{let f=L=>Et({type:"stage",stage:"warming",frac:L}),M;for(let L=0;L<2;L++)try{f(.035),M=await(Xi||(fa||Wv()).then(R=>X2(R,vl)));break}catch(R){console.warn("meadow load",R),await Promise.allSettled([Fs(Nv.abs),Fs(rv)])}finally{Xi=fa=null}if(l(),!M){Uh("The meadow could not load.");return}{f(.09);let L=M.scene;M=null,L.userData.terrainProfile!==ua.version&&console.warn("meadow: terrain profile "+L.userData.terrainProfile+" vs the core's "+ua.version);let R=[];L.traverse(A=>{A.isMesh&&R.push(A)});for(let A of R)await Ki(),await h(A);if(f(.19),Ye&&Ye.clearMeadow(L,tu),Hr(L,new Set),sn.length&&!_e.has("capture")){L.updateMatrixWorld(!0);let A=sn[0].mesh,T=ou().filter(W=>W!==A.material).map(W=>uu(A,W));await Us(De,ge,xe,L,T,"meadow",null,W=>f(.19+.19*W)).catch(W=>console.warn("meadow staging",W)),yu(L)}xe.add(L),At.push(L),Ee.meadowReady=performance.now(),Y1().then(A=>{A&&console.info(`cache: ${A} old world file${A>1?"s":""} removed`)})}};{let f=null,M=null;if(o.traverse(R=>{R.isMesh&&R.userData.treeBark&&(f=R),R.isMesh&&R.userData.treeCards&&(M=R)}),M&&Jo){let R=_m(M.geometry,"_leaf_seed");pe&&m0(ge)?sl=Km(M):zv=Pm(M),is.attach(M,A=>R.getX(A),!0,sl)}f&&Jo&&(f.userData.lod={near:f.geometry.index,far:Jo.far,on:"near"},Sn.add(f),wc(f,Jo.far));let L=f&&await or(Ny,"the tree's foot");if(L&&(await No.ready,j2=A1(f,R1(No,L),pe)),f&&!f.castShadow){let R=Bu(f.geometry.attributes.position,[31.38,z1+.5,-3.01],10.5);R&&(xe.add(R),no.push(R))}}Ee.twigs=performance.now(),await $n();let S=k1(o,le);if(S){if(ao.has("warp"))for(let f of S.spots)f.add(Dv(f,ns));Sc("setRoof",S.spots,S.yaw)}o.traverse(f=>{f.isMesh&&f.material?.name===le.materials.chimneyFlue&&f.material.color.setHex(1971729)});{let f=o.getObjectByName(le.nodes.house),M=null;if(o.traverse(L=>{L.isMesh&&L.material?.name===le.materials.doorStep&&(M=L)}),f){f.updateWorldMatrix(!0,!1);let L,R,A=[];f.traverse(D=>{D.material?.name?.startsWith(le.prefixes.houseWindow)&&D.geometry.attributes.position.count===4&&A.push(D),D.material?.name===le.materials.houseRearDoor&&(L=D),D.material?.name===le.materials.housePaintRetint&&(R=D)}),ph(o,le,f);let T=ud(),W=$i=_u();for(let D of[T,W])ai(D.material,ut,Pe,jt,Rt,null,D===W),D.userData.houseWarp=!0,D.castShadow=!0,D.userData.keepPainted=!0,f.add(D),Sn.add(D);T.userData.seenThrough=()=>!!window.HOUSE_WALK?.ajar,md(T.material);let B=D=>Ao(D,ut,Pe,Rt);await Promise.race([E0(),new Promise(D=>setTimeout(D,4e3))]),Pd(De,B,f,A,!0,!pe);{let D=f.getObjectByName("window_beads");D&&Ca(D.geometry)}Od(f,B,!pe).then(D=>{for(let C of D)bc?.(C)}),await Promise.race([Sl(),new Promise(D=>setTimeout(D,4e3))]),[R,L].forEach((D,C)=>{if(D)for(let V of jd(D,Lo[C],B,f,{uWindowSky:Ac,uSkyShift:Yt.shift,uSkyNear:Yt.near}))ia?.add(V)});let{w:N,d:F}=Ws,O=f.localToWorld(new j(Ws.x,0,Ws.z)),I=new j(1,0,0).transformDirection(f.matrixWorld),U=new j(0,0,1).transformDirection(f.matrixWorld),$=new Me(I.x,I.z).normalize();Ho.c.value.set(O.x,O.z,$.x,$.y),Ho.half.value.set(N/2+.06,F/2+.06),tt&&(tt.uniforms.uStoneFrame.value.copy(Ho.c.value),tt.uniforms.uStoneHalf.value.set(N/2,F/2));let H=f.localToWorld(new j((Tt.x[0]+Tt.x[1])/2,0,(Tt.z[0]+Tt.z[1])/2));Ho.hc.value.set(H.x,H.z,$.x,$.y),Ho.hh.value.set((Tt.x[1]-Tt.x[0])/2-.42,(Tt.z[1]-Tt.z[0])/2-.42),tt&&(tt.uniforms.uHomeFrame.value.copy(Ho.hc.value),tt.uniforms.uHomeHalf.value.copy(Ho.hh.value)),M&&Yd({planks:M,house:f,slab:{w:N,d:F,at:O,x:I,z:U},light:D=>ai(D,ut,Pe,jt,Rt),rear:Lo.find(D=>D.tint&&D.frame===le.materials.doorStep)})}}He&&console.info("shadow audit "+JSON.stringify(Vi.map(f=>({name:f.name,...f.userData.shadowRole,movingDepth:!!f.customDepthMaterial}))));{let f=o.getObjectByName(le.nodes.island),M=new et().setFromObject(f||o);Mt.init(M)}if(window.S=xe,window.RENDERER=ge,window.CAM=ue,window.CTRL=Xc,window.PHYS={Wind:ss,Grass:Mt,Tree:Nt,Cloth:qe,Part:ma},Fv(!0),Ee.halve0=performance.now(),pe){let f=[];Al(xe,M=>f.push(M),wr);for(let M of f)Vs(M,1024)&&await Ki()}Ee.halve=performance.now();let y=Qo&&Qo.length?N2(xe,Qo):[],w=gr&&gr.length?Ui(gr):null,m=f=>!!f.material?.name?.includes(le.substrings.bark),g=f=>!!f.userData.sashRanges||(f.name===le.nodes.island||f.parent?.name===le.nodes.island)&&!f.userData.lod?.far||!!f.geometry.attributes._leaf_pivot||!!f.geometry.attributes._root3q||f===qe.mesh||f===qe.pending;if(_n&&zn&&!_e.has("fulldetail")){Ja=gc(Qa(xe,1500,g));for(let{o:f}of Ja)(m(f)||f.name===le.nodes.island||f.parent?.name===le.nodes.island)&&(f.userData.keepThin=0)}let d=f=>!(f.userData.sashRanges||f.userData.lod||f.userData.within||ja(f,le)>.25||f.name.includes(le.substrings.bench)||["_leaf_pivot","_root3q","_flower_root"].some(M=>f.geometry.attributes[M])||f===qe.mesh||f===qe.pending),b=ji?Ui(Qa(xe,hc,f=>!d(f))):null;Wc=au(Vi,le),Oc=[...Wc],$i&&($i.geometry.computeBoundingBox(),Oc.push({mesh:$i,drift:.35}));{let f=o.getObjectByName(le.nodes.house);f&&(f.updateWorldMatrix(!0,!1),xr=Bs(f.matrixWorld))}xe.traverse(f=>{let M=ja(f,le);M&&Ht.add(f,M)});let _=Hr(xe,new Set([(qe.mesh||qe.pending)&&(qe.mesh||qe.pending).geometry,...y.map(f=>f.geometry)]));if(console.info(`memory: ${(_/1048576).toFixed(0)} MB of CPU geometry copies released after upload`),Ee.release=performance.now(),ao.has("warp")){let f=ns,M={uHB0:{value:f.min.clone()},uHB1:{value:f.max.clone()}},L=A=>{Object.assign(A.uniforms,M);let T=/uniform mat4 uShMatrix/.test(A.vertexShader)&&/vShCoord\s*=/.test(A.vertexShader);A.vertexShader=`uniform vec3 uHB0, uHB1;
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
            transformed += inverse(mat3(modelMatrix)) * d;${T?`
            vShCoord += uShMatrix * vec4(d, 0.);   // (the lookup is affine in the point)
`:""} }
          #include <project_vertex>`)},R=A=>{if(A.userData.warped)return;A.userData.warped=!0;let T=A.onBeforeCompile,W=A.customProgramCacheKey.bind(A);A.onBeforeCompile=(B,N)=>{T&&T(B,N),L(B)},A.customProgramCacheKey=()=>W()+"-warp",A.needsUpdate=!0};bc=A=>{if(!(!A.isMesh||!A.userData.houseWarp)){for(let T of Array.isArray(A.material)?A.material:[A.material])R(T);A.castShadow&&(A.customDepthMaterial?R(A.customDepthMaterial):(A.customDepthMaterial=new ws({depthPacking:vs}),R(A.customDepthMaterial),A.userData.shadowStatic=!0))}},xe.traverse(bc)}if(_e.get("lip")==="1"){let f=Ch(kn.island,En.level.value);xe.add(f),At.push(f)}let E=j2;E&&(xe.add(E),At.push(E),Ht.add(E,1),Sn.add(E));let k=null,z=null;if(tt&&ao.has("grass")){let f=j1(it,Mt,r,Ye?.footprint,kn.island);if(Ao(f.material,ut,Pe,Rt,{leafy:!0}),xe.add(f),At.push(f),Ht.add(f,ja(f,le)),z=$e(()=>import("./walk-plants-QFHKSIQC.js"),"the grass along the walk",3).catch(M=>(console.warn("the grass along the walk did not load",M),null)),_e.get("turf")!=="0"){let M=tt.uniforms.uGroundBox.value;la=e2(pe?"phone":"desk",{...tt.uniforms,...ma.uniforms,uGardenBrush:nn(),uTurfSun:ut,uWt:yt.t,uWindMean:yt.spd,uGustDir:yt.gust,uGrassLean:Mt.uLean,uGrassFlut:Mt.uFlut,uGrassTex:Mt.uTex,uGrassMin:Mt.uMin,uGrassSize:Mt.uSize,uShMatrix:Pe.matrix,uShMap:Pe.map,uShNear:Pe.near,uShSize:Pe.size,uShOn:Pe.on,uShLite:Pe.lite},Jh(M,it,(L,R)=>Os(L,R,r,Ye?.footprint)),M),xe.add(la.group),At.push(la.group),He&&(window.TURF=la)}r&&(k=$e(()=>import("./door-corner-6LCELA6A.js"),"the flowers by the door",3).catch(M=>(console.warn("the flowers by the door did not load",M),null)));{let M=G1(it,En.level.value,(L,R,A)=>Os(L,R,r,Ye?.footprint)<A,pe,Ye?.SEAT);Ao(M.material,ut,Pe,Rt),xe.add(M),At.push(M),Ht.add(M,.05),pe&&no.push(M)}{let M=xm(it,{level:En.level,time:yt.t},pe);Ao(M.material,ut,Pe,Rt,{leafy:!0}),xe.add(M),At.push(M),M.userData.lod={near:M.geometry.index,far:new we(new M.geometry.index.array.constructor(0),1),on:"near"},ts.add(M),no.push(M);let L=gm(it,{level:En.level},pe);L.userData.lod={near:L.geometry.index,far:M.userData.lod.far,on:"near"},xe.add(L),At.push(L),ts.add(L),no.push(L)}}(async()=>{Et({type:"stage",stage:"warming"});let f=Promise.resolve(null);Ye&&(f=Ye.build().catch(H=>(console.error("station failed",H),null)));let M=()=>(_n&&!_e.has("fulldetail")?Pp(xe):[]).filter(H=>O0(H,ue.position,.5*ge.domElement.height*Math.abs(ue.projectionMatrix.elements[5])));Sn.update(ue),tl.update(ue),ts.update(ue);try{kt.prepare(xe,ue,Tl(De,xe,ue,{without:M()}).now.filter(H=>H!==Xt.insects.mesh&&H!==Xt.insects.wings),Rl(ge,xe,Xn.light)).then(()=>{Ee.ahead=performance.now()},H=>console.warn("shaders ahead",H))}catch(H){console.warn("shaders ahead",H)}Ee.askedAhead=performance.now();let L=k?.then(H=>{if(!H)return null;let D=H.doorCorner(r,it,pe,()=>!!window.HOUSE_WALK?.ajar),[C]=D.meshes;return aa(C.material,"cut"),{cut:H,corner:D,drifts:H.meadowDrifts(it,C.material,{light:pe,local:r,camp:Ye?.footprint,walk:tt.wear})}});L?.catch(()=>{});try{await v()}catch(H){console.error("meadow",H),bn("The meadow could not load.");return}{let H=await or(z,"the grass along the walk");H&&(E&&H.dampRoots(E,it),[r&&H.wallFoot(it,Mt,r,pe,!0,Vf.map(C=>C.foot)),E&&H.rootGrass(E,it,Mt,pe),Ye&&H.campGrass((C,V)=>Ye?.ground(C,V)??it(C,V),Mt,pe,tt&&{image:tt.tex.image,box:tt.uniforms.uGroundBox.value})].forEach((C,V)=>{C&&(Ao(C.material,ut,Pe,Rt,{turf:!0}),xe.add(C),At.push(C),tl.add(C),Ht.add(C,ja(C,le)),pe&&V&&no.push(C))}));for(let D of H?[H.lipGrass]:[]){let C=D(it,Mt,tt.wear,(V,ee,ae)=>Os(V,ee,r,Ye?.footprint)<ae,pe);Ao(C.material,ut,Pe,Rt,{turf:!0}),xe.add(C),At.push(C),Ht.add(C,.2),no.push(C)}}let R=await or(L,"the flowers by the door");if(jn=R?.cut){Ji=R.corner;let[H]=Ji.meshes;xe.add(H),At.push(H),He&&(window.CORNER=Ji),el=R.drifts;let[D]=el.meshes;xe.add(D),At.push(D),He&&Object.assign(window,{DRIFTS:el,FLOWERS:jn.flowersStanding}),await Promise.race([$e(()=>import("./perches-EMN67QHF.js"),"where a butterfly sits").then(C=>C.flowersFor(Xt,jn.flowersStanding(),Mt,yt.t,yt.gust)).catch(C=>console.warn("no bee sits on the flowers",C)),new Promise(C=>setTimeout(C,1500))])}let A=await f;Ye&&A&&(Sn.add(Ye.picnic),Sn.add(Ye.seat)),await $n(),Sn.update(ue),tl.update(ue),ts.update(ue);let T=M(),W=Tl(De,xe,ue,{hides:xr?.from(ue.position)?(H,D)=>!D.userData.houseWarp&&xr.hides(H):null,boxes:H=>Ht.boxesNow(H),without:T});try{await kt.prepare(xe,ue,W.now,Rl(ge,xe,Xn.light))}catch(H){console.warn("compileAsync",H)}Ee.compiled=performance.now();let B=[];if(Al(xe,H=>{!H.isDataTexture&&!H.isVideoTexture&&!H.isCubeTexture&&H.version&&H.image?.width&&H.image?.height&&H.image.complete!==!1&&B.push(H)}),await du(ge,B,H=>Et({type:"stage",stage:"warming",frac:.415+.15*H})),Ee.uploaded=performance.now(),Ee.programs=await vu(ge,$n),Ee.bindings=performance.now(),!_e.has("capture")){let H=p.filter(D=>D.visible&&!D.isSkinnedMesh&&!D.geometry.userData.dynamic&&!Array.isArray(D.material)&&D.geometry.attributes.position?.count>=16e3);if(H.length){let D=C=>Et({type:"stage",stage:"warming",frac:.565+.185*C});await Us(De,ge,xe,new Jn,H,"island",null,D).catch(C=>console.warn("island staging",C))}}Ee.staged=performance.now(),Et({type:"stage",stage:"warming",frac:.75}),document.hidden||await new Promise(H=>requestAnimationFrame(H));let N=performance.now();tf(),Ee.warm=[Math.round(performance.now()-N)],Et({type:"stage",stage:"warming",frac:.94});let F=pu(ge.getContext());if(qe.pending){let H=qe.pending,D=await qe.prepare(H);qe.pending=null,xe.add(D),At.push(D),D.receiveShadow=!0,D.castShadow=!pe,pe&&(no.push(D),H.castShadow=!0),ia&&(D.userData.lod.fine=qe.levels),_e.has("fulldetail")||(ia||Ev).add(D);let C=Du(ee=>Ao(ee,ut,Pe,Rt));if(await kt.prepare(xe,ue,[C]),xe.add(C),At.push(C),Sn.add(C),pe&&(C.castShadow=!1,no.push(C)),pe){let ee=Hu(D);xe.add(ee),no.push(ee)}let V=H.userData.lodPending;if(V&&_n){H.userData.lodPending=null;for(let ae of["near","far"])V[ae]&&(V[ae]=qe.posts(V[ae]));let ee=_e.has("fulldetail")?null:V.fine?.map(({error:ae,index:X})=>({error:ae,index:qe.posts(X)}));H.userData.lod={near:V.near,far:V.far,on:"near",...ee&&{fine:ee}},H.geometry.setIndex(V.near),_n.add(H),ee&&ia?.add(H)}}await F,Et({type:"stage",stage:"warming",frac:1}),await $n(),Ee.warmed=performance.now(),Dl(xe,ge,wr),setTimeout(()=>Dl(xe,ge,wr),15e3),Ee.ready=performance.now(),setTimeout(()=>Ku(ge,co?512:1024).catch(H=>console.warn("the bark",H)).then(()=>(Ee.bark=performance.now(),Xt.sow().then(H=>hu(ge,[...W.later,H].filter(Boolean),D=>kt.prepareOne(D,xe,ue))))).then(H=>{Ee.allPrograms=[H,performance.now()]},H=>console.warn("later shaders",H)).then(()=>T.length&&Us(De,ge,xe,new Jn,T,"far off")).then(()=>Ju(ge,co?512:1024)).catch(H=>console.warn("the close tiles",H)).then(()=>{Ee.tiles=performance.now()}),250),!_e.has("capture")&&!navigator.connection?.saveData&&setTimeout(()=>{let H=document.querySelector("meta[name=rooms]")?.getAttribute("content");H&&!_e.has("src")&&document.head.append(Object.assign(document.createElement("link"),{rel:"modulepreload",href:H,fetchPriority:"low"}))},4e3),Ye&&Ye.layout&&Sc("setCamp",Ye.SEAT,Ye.layout),ky(),Ye&&A&&$e(()=>import("./host-GKHJBWMP.js"),"the fishing seat").then(({createSeat:H})=>{lt=H({renderer:ge,camera:ue,scene:xe,station:Ye,sea:go,pano:Yt.panoTex,warm:D=>kt.prepare(xe,ue,D),hours:()=>yo,moving:_v,lens:(D,C,V)=>{Yc.hold=1-D,ue.near=1.5+(V-1.5)*D,ue.fov=Ct.fov0+(C-Ct.fov0)*D,ul()},onChange:D=>{Xt.setQuiet(D),D?Oo.releaseMovement():Oo.syncFromCamera()}}),lt&&no.push(lt.root),He&&(window.FISHSEAT=lt),lt&&_e.get("fish")==="seat"&&lt.sit()}).catch(H=>console.warn("the fishing seat did not load",H)),Ye&&He&&(window.STATION=Ye);let O=(H,D)=>Math.round(Ee[D]-Ee[H]);console.info(`load: fetch ${O("t0","fetched")} ms, parse ${O("fetched","parsed")} ms, build ${O("parsed","visited")} ms, finish ${O("visited","ready")} ms (warm-up included)`),window.T_LOAD=Ee,Hc=!!yr;let I=yr&&await cp(yr,{lookat:rl,house:Fe,hours:Jc});Hc=!1;let U=document.getElementById("loading");if(U.style.opacity=0,setTimeout(()=>U.remove(),700),Et({type:"ready"}),Pv.ready(),Sr.ready(),I&&yr.bench&&Ue.sit(!0),He&&_e.get("off")){let H=new Set(_e.get("off").split(","));if(H.has("post")&&Cv(!1),H.has("mirror")&&(Ce.noMirror=!0),H.has("shadow")&&(ge.shadowMap.enabled=!1),H.has("meadow"))for(let{mesh:D}of sn)D.visible=!1;H.has("tree")&&xe.traverse(D=>{D.isMesh&&D.geometry.attributes._tree_id&&(D.visible=!1)}),H.has("water")&&go&&(go.visible=!1),console.info("off: "+[...H].join(", "))}if(w){for(let H of w)Ht.has(H.o)&&(H.corners=H.positions.slice());Ee.lightenPending=!0,O2(w,{workerUrl:new URL("./simplify-worker.js?v="+xo,import.meta.url).href,ratio:0,later:os.add,fine:{errors:$2,moving:[qe.mesh,qe.pending]}}).then(H=>{Ee.mirrorFar=H;for(let D of w)D.o.userData.lod&&(ji.add(D.o,$2.at(-1)),os.add(()=>Mv.add(D.o))),D.corners&&(Ht.levelsOf(D.o,D.corners),D.corners=null);console.info("mirror levels (desktop): "+H.map(D=>`${D[0]} ${D[1]} -> ${D[2]}`).join("; ")+` in ${H[0]?H[0][3]:0} ms`)},H=>console.warn("mirror levels failed; the mirror keeps every triangle",H)).then(()=>{let H=Ui(Qa(xe,hc,D=>!d(D)||b.some(C=>C.o===D)).filter(D=>D.geometry.attributes.position.array));return yc([...b,...H].map(D=>({...D,attributes:[]})),{errors:D2,workerUrl:new URL("./simplify-worker.js?v="+xo,import.meta.url).href,each:D=>{Ht.has(D.o)&&Ht.levelsOf(D.o,D.positions),D.o.userData.lod.fine&&ji.add(D.o)}})}).then(H=>{Ee.lake=H,console.info("the lake's levels (desktop): "+H.map(D=>D.join(" ")).join("; ")+` in ${H.ms} ms`)},H=>console.warn("no levels for the lake; it keeps every triangle",H)).finally(()=>{Ee.lightenPending=!1})}let $=()=>{if(!Ja)return;let H=Qa(xe,1500,D=>g(D)||Ja.some(C=>C.o===D)).filter(D=>D.geometry.attributes.position.array);yc([...Ja,...gc(H)],{workerUrl:new URL("./simplify-worker.js?v="+xo,import.meta.url).href,each:D=>{D.o.userData.lod.fine&&os.add(()=>ia.add(D.o)),Ht.has(D.o)&&Ht.levelsOf(D.o,D.positions)}}).then(D=>{Ee.eyeLevels=D,console.info("eye levels (phone): "+D.map(C=>C.join(" ")).join("; ")+` in ${D.ms} ms`)},D=>console.warn("no eye levels; the near ones stay",D))};if(Qo?.length||$(),Qo&&Qo.length){Ee.lightenPending=!0;let H=(qe.mesh||qe.pending)&&(qe.mesh||qe.pending).geometry;W2(Qo,y,{workerUrl:new URL("./simplify-worker.js?v="+xo,import.meta.url).href,far:{ratio:.04,error:.4},keep:new Set([H])}).then(D=>{Ee.lightened=D;for(let C of Qo)C.userData.lod&&(os.add(()=>_n.add(C)),Ht.levelsOf(C));console.info("lightened (phone): "+D.map(C=>`${C[0]} ${C[1]} -> ${C[2]} near / ${C[3]} far tris`).join("; ")+` in ${D[0]?D[0][4]:0} ms`)},D=>{console.warn("lightening failed; the phone keeps every triangle",D),Hr(xe,new Set([(qe.mesh||qe.pending)&&(qe.mesh||qe.pending).geometry]))}).finally(()=>{Ee.lightenPending=!1,Ee.lighten=performance.now(),$()})}if(Wo.readyAt||(Wo.readyAt=performance.now()),pe){let H=new It,D=new Le,C=new _o;qe.seen=()=>{let V=qe.mesh;return!V||V.castShadow||!V.visible?!!V&&V.castShadow:(V.geometry.boundingSphere||V.geometry.computeBoundingSphere(),C.copy(V.geometry.boundingSphere).applyMatrix4(V.matrixWorld),C.radius+=1,D.multiplyMatrices(ue.projectionMatrix,ue.matrixWorldInverse),H.setFromProjectionMatrix(D),H.intersectsSphere(C))}}_e.get("tier")==="phone"&&Po.wholeLadder()})()},e=>{Fs(Lc),console.error("island_world.glb failed to parse",e),bn("The island could not load.")});var Ov=!0,kt=m2({renderer:ge,samples:He&&+_e.get("msaa")||(pe&&!jc?4:2),halfKuwahara:!1,lean:pe});mv=!0;mu(kt.target);Xt.overPost({renderer:ge,post:kt});He&&(window.POST=kt);var Pv=n2({renderer:ge,scene:xe,extraTextures:wr,build:xo,overlay:_e.has("stats"),tier:()=>({memory:pe,touch:document.body.classList.contains("touch"),applied:Wo.applied,ladderOn:Wo.on}),load:()=>Ee,targets:()=>{let e=ge.domElement,t=[{name:"canvas",w:e.width,h:e.height,bpp:8}];if(t.push(...kt.targets()),go){let o=go.getRenderTarget();t.push({name:"mirror",w:o.width,h:o.height,bpp:8})}return Xn.light&&Xn.light.shadow.map&&t.push({name:"shadow",w:Xn.light.shadow.mapSize.x,h:Xn.light.shadow.mapSize.y,bpp:8}),rs.cache&&t.push({name:"shadow cache",w:rs.cache.width,h:rs.cache.height,bpp:8}),t}});matchMedia("(prefers-reduced-motion: reduce)").matches&&(yt.on=!1);gv();function Cv(e){Ov=e}var{SUN:Xn,placeSun:$y,setLiveLight:Fv,updateShadowMapSize:jy,updateShadowUniforms:Ky}=_2({scene:xe,oilSun:ut,plasterLive:Rt,visibleSunOn:Kc,shadow:Pe,knobs:Ce}),rs=Qf({renderer:ge,light:Xn.light,knobs:Ce,on:Pe.on,near:Pe.near,lite:Pe.lite.value>.5});He&&(window.SHADOW_CACHE=rs);{let e=ge.shadowMap,t=e.render,o=Nt,n=new Me,r=o.uBranch.value.map(()=>new Me);e.render=function(...s){if(!(pe&&Ce.shadowHold&&Ce.shadowEveryFrame!==!0)||!this.autoUpdate&&!this.needsUpdate)return t.apply(this,s);let a=o.uFlutter.value,i=[Xe.heave.value,Xe.roll.value,Xe.pitch.value];n.copy(o.uTrunk.value),o.uTrunk.value.set(0,0),o.uBranch.value.forEach((h,x)=>{r[x].copy(h),h.set(0,0)}),o.uFlutter.value=0,Xe.heave.value=Xe.roll.value=Xe.pitch.value=0;try{return t.apply(this,s)}finally{o.uTrunk.value.copy(n),o.uBranch.value.forEach((h,x)=>h.copy(r[x])),o.uFlutter.value=a,[Xe.heave.value,Xe.roll.value,Xe.pitch.value]=i}}}if(He){let{installDevPanel:e}=await import("./dev-panel-STLPR57B.js");await e({Vector3:j,MathUtils:fo,camera:ue,FLY:Ct,setCamMode:xv,restoreHero:Zc,LOOKAT:rl,HOME_DROP:pv,postMat:kt.material,Wind:ss,WIND:yt,placeSun:$y,HORIZON:Yc,applyHorizon:ul,COLLIDE:vo,groundY:it,windowVariants:hi,TERRAIN_PROFILE:ua,setPainterly:Cv,setLiveLight:Fv,VISIBLE_SUN:cs,BUILD:xo})}var Xy=document.getElementById("fps"),Mc=0,kc=performance.now(),vr=performance.now(),hr=0,es=0,sa=co;for(let e of["pointerdown","pointermove","touchstart","keydown","wheel"])addEventListener(e,()=>{vr=performance.now()},{passive:!0});var Y2=0,Yi=performance.now(),zc=new j;function Iv(){if(!Fe.door||Fe.state==="ready"||Fe.pending||_e.has("nohouse"))return;ue.getWorldDirection(zc);let e=!1;for(let t of Fe.doors){let o=t.x-ue.position.x,n=t.z-ue.position.z,r=Math.hypot(o,n);r>30||Math.abs(ue.position.y-t.y)>3||(Fe.state==="idle"&&r<20&&Fe.prefetch(),r<4.5&&o*zc.x+n*zc.z>.35*r&&(e=!0))}Fe.byDoor=e,e?Vo().show(Fe.state==="failed"?"try again":a1.in,()=>{Ct.on||xv("fly"),Oo.releaseMovement(),Fe.pending=!0,Vo().show("0%",null),Fe.state==="failed"&&(Fe.state="idle"),Fe.load()}):Vo().hide()}var Zi=xu(ge.getContext()),Z2={position:new j,rotation:new Wt,projection:new Le,w:0,h:0,remember(){this.position.copy(ue.position),this.rotation.copy(ue.quaternion),this.projection.copy(ue.projectionMatrix),this.w=ge.domElement.width,this.h=ge.domElement.height},unchanged(){return this.w===ge.domElement.width&&this.h===ge.domElement.height&&this.position.distanceToSquared(ue.position)<1e-8&&1-Math.abs(this.rotation.dot(ue.quaternion))<1e-10&&this.projection.equals(ue.projectionMatrix)}};ge.setAnimationLoop(gu(e=>{if(!Ee.ready||Hc)return;let t=window.SCROLL;if(t?.busy&&(vr=performance.now(),t.inside)){es=hr=0,Yi=vr,t.frame(e);return}let o=Zi.ready(),n=performance.now(),r=Fe.pending&&Fe.state==="loading";if(r&&(Vo().show(Math.min(99,Math.round(100*Fe.progress))+"%",null),(!o||!Po.resizePending)&&Z2.unchanged()&&(Zi.slow||Fe.view?.covered(ue)))){es=hr=0,Yi=n;return}(Oo.active()||lt&&lt.moving)&&(vr=n);let s=!(lt&&lt.busy)&&!yo?.busy&&!al?.day.on&&n-vr>(sa?2e4:2e3),a=Ce.dragFps!==!1&&n-vr<400,h=s&&window.HOUSE_WALK?.cat?.inAction()?sa?1e3/30:1e3/60:sa?1e3/20:1e3/30,x=r?1e3/12:s?h:sa&&!a?1e3/30:0;if(He&&(window.__rest={idle:s,minInterval:x,sinceInput:Math.round(n-vr),touch:sa}),e>0||(e=n),x||(hr=0),x){if(e<hr-4)return;hr=e-hr>x?e+x:hr+x}let p=performance.now(),c=es?e-es:p-Yi;es=e;let u=c/1e3,l=Math.min(u,1/15),v=Math.min(u,.1);Wo.on&&Wo.readyAt&&p-Wo.readyAt>3e3&&!s&&!r&&Po.tierStep(c,p,sa?40:20),Wo.readyAt&&Pv.frame(c),Yi=p,yt.on&&(Y2+=l,ss.step(l),Mt.step(l),Nt.step(l),qe.step(l)),yt.t.value=Y2,Yt.update(v),Xt.parts.flock.others=Ue.state!=="free"||!!yo?.busy,Xt.update(v),as?.update(v),o&&qv(),lt&&lt.busy?lt.tick(v):(Ct.on?wv(v):bv(v),Iv(),Ue.tick(v)),Nc.step(),yo?.tick(v),al?.tick(v,Ue.place?Ue.state:"free");{let S=as?.footing;S?ma.tread("finch",S[0],S[2],.25,1.1):ma.lift("finch")}ma.update(ue.position,p/1e3),p-kc>=500&&(Xy.textContent=`${Math.round(Mc*1e3/(p-kc))} fps \xB7 wind ${ss.U.toFixed(1)} m/s`,Mc=0,kc=p),!Ct.on&&!(lt&&lt.busy)&&(Xc.update(),yv(null)),lt&&lt.near(ue.position),Ty(),o&&(Mc++,tf(e),t?.busy&&t.after(l),Fe.state==="loading"||Fe.state==="idle"&&Fe.byDoor?(Z2.remember(),Zi.submitted()):Zi.clear())}));var Qi=!0,Q2=-1,J2=0,Ic=0;function qv(){Po.resizeForFrame()&&(ue.aspect=innerWidth/innerHeight,Ct.fov0=vv(ue.aspect),lt?.busy||(ue.fov=Ct.fov0),ul(),Ue.refit())}function tf(e=performance.now()){Po.resizePending&&qv(),window.HOUSE_WALK?.cat?.advance(e),Ic++,os.look(ue);let t=.5*ge.domElement.height*Math.abs(ue.projectionMatrix.elements[5]),o=is.update(Math.hypot(ue.position.x-Nt.cx,ue.position.z-Nt.cz),t);if(sl?.update(ue,ge),is.main(),zv?.update(ue),pe){let a=_n.update(ue),i=performance.now();(Ce.shadowHold&&Ce.shadowEveryFrame!==!0?a||rs.stats.away||Math.abs(o-Q2)>.05||i-J2>4e3:Ce.shadowEveryFrame!==!1||(Ic&1)===1)&&(Qi=!0,Q2=o,J2=i),ge.shadowMap.autoUpdate=!1,ge.shadowMap.needsUpdate=Qi,Qi=!1}Sn.update(ue)&&(Qi=!0),Ce.eyeLevel!==!1&&(Mv||ia)?.eye(ue,t,Ce.eyePx),tl.update(ue),ts.update(ue),Ev.update(ue),Ce.insectSight!==!1?Xt.insects.look(ue):Xt.insects.show(),Ji?.update(ue,t),el?.update(ue,t),Kn&&(Kn.swell.want=Ue.place?.swell&&(Ue.state==="seated"||Ue.state==="in")?1:0),Kn&&Kn.updateCamera(ue,En.level,lt?.busy,lt&&Ye.SEAT),jy(),Ky(),Lp(yt.t.value),il.value=Ce.lodOff?0:1,Ce.mirrorKeep!==void 0&&(ef.value=Ce.mirrorKeep),Ll(ue,1,il.value>=.5,Ce.lodRangeOff),la?.update(ue,ge);let n=window.HOUSE_WALK,r=(n?n.byClosedWall:Fe.byDoor)&&Ce.doorView!==!1&&Fe.view,s=Ce.roomView!==!1&&n?.windows;n?.glass?.draw(ue,Ce.glass!==!1);try{let a=Ce.sightLines===!1?null:Wc;r&&r.begin(ue,go,sn,a),s&&s.begin(ue,n.doors,ge.shadowMap,At,go,sn,Ce.roomInMirror?null:no,Ce.roomRanges!==!1,a,Fe.view,Ce.storeys!==!1?n.storeys:null),Ce.turfCut!==!1&&la?.cut(dv(ue)),Ov?kt.render(xe,ue,Ce):ge.render(xe,ue)}finally{by(),s&&s.end(),r&&r.end()}}window.RENDER_ONCE=tf;He&&(window.BODIES=Ht);window.STEP=e=>{Ct.on?wv(e):bv(e),Iv()};window.HOUSE=Fe;ev();
