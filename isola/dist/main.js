import{a as jo,b as Wf,c as Nf,d as Pf,e as Of,f as Cf,i as Ff,j as Qf}from"./chunk-W5PAWCJ3.js";import{a as bs,b as sl,c as If}from"./chunk-4P7253IG.js";import{a as hs}from"./chunk-4XZFO4ES.js";import"./chunk-RT6XGDVD.js";import{a as ol,b as Cn,c as nf,d as ct,e as Fn,f as af,g as rf,h as sf,i as Af}from"./chunk-J6I2PUDY.js";import{a as tf,c as of,d as Bf,e as jf,g as Yf}from"./chunk-7FMDXAB7.js";import{a as mf,b as Zt,g as qf,h as Gf,j as Uf,m as Vf,n as $f,r as wn,s as Ko,t as _s,v as Kf,w as Es,y as Xf}from"./chunk-UJQUOINF.js";import{b as E1,c as M1}from"./chunk-AAEIPFEF.js";import{a as al}from"./chunk-7BJK746O.js";import{e as kf,f as ot,g as zf,h as Tf,i as gs,j as Rf,k as Lf}from"./chunk-NXZV3RCW.js";import{a as $c,b as jc,c as Kc,d as Xc,e as Yc,f as Qc,g as Zc,h as Jc,i as ef,j as wa,k as cr,l as xf,m as gf,n as wf,o as Sf,p as _f,q as Ef,r as xs,u as Mf,w as Df,x as Hf}from"./chunk-GEESD3PJ.js";import{A as s1,B as cl,C as i1,D as l1,E as c1,F as Ls,I as f1,M as u1,N as d1,O as m1,Q as p1,S as _a,T as _1,U as dl,V as Ds,W as ml,a as st,b as pf,c as hf,d as gn,e as ba,f as Sa,g as ws,i as ys,j as Ss,k as Zf,l as Jf,m as Ms,n as ks,o as e1,p as zs,q as Xo,r as il,s as t1,t as ll,u as Ts,v as Rs,w as o1,x as n1,y as a1,z as r1}from"./chunk-PTXWGTIZ.js";import{a as po,c as fs}from"./chunk-CEUU3WP6.js";import{a as lf,b as cf,c as $o,d as ms,e as nl,f as ho,g as _t,h as vf,i as Ao}from"./chunk-B57XIO7B.js";import{b as h1,d as v1,f as As,g as x1,h as g1,i as fl,j as ul,k as w1,l as y1,m as b1,n as S1}from"./chunk-FD5H5MO4.js";import"./chunk-4FWFXL7G.js";import{a as dt,b as vs,c as ya,d as rl,e as yf,f as bf}from"./chunk-3U6JVE7L.js";import{a as ga,b as lr,c as ff,d as ps,e as uf,f as df}from"./chunk-S6VOK5HU.js";import{d as ds}from"./chunk-LYDKNKXP.js";import{b as xn,c as Wt,d as xa,e as us}from"./chunk-RIU5VS4J.js";import{a as He}from"./chunk-GBPPVT34.js";import{$ as as,$a as Nc,$b as Uc,Ba as Ut,C as Yt,Da as ro,E as pa,Ea as sr,F as ha,Fa as be,G as Ec,Ga as Rc,H as ns,Ha as ut,I as To,Ia as Ue,J as Vo,Ja as Ae,L as Mc,La as Lc,Ma as et,Na as Ac,Oa as ss,R as kc,Ra as Dc,Sa as Tt,Ta as Qt,Ua as Hc,Ub as Ic,Wa as Bc,Wb as qc,Xa as is,Ya as ls,Za as On,Zb as Gc,_a as Wc,aa as zc,ab as mo,ba as Ro,bb as Pc,c as hc,cb as ir,cc as Vc,e as vc,g as Ze,ga as rs,gb as Lo,h as xc,ha as rr,i as gc,ib as Oc,ja as ao,ka as ze,l as wc,p as yc,pa as Je,qa as vn,r as bc,rb as Cc,sa as ht,ta as X,ua as Ye,ub as Fc,v as Sc,va as uo,w as _c,wa as Tc,x as os,xa as Re,z as zo,za as va,zb as cs}from"./chunk-R64ELLYF.js";import"./chunk-WOT6VMZA.js";var{sin:Ea,cos:fr,abs:B2,PI:k1}=Math,ur={x:1.466,y:2.511,z:-8.026,pitch:.36},pl={x:[3.966,5.366],old:(e,t,n)=>(e>3.92&&e<4.01||e>5.32&&e<5.41)&&t>.64&&t<.87&&n>-8.09&&n<-7.8};function z1(){let e=fs({lod:!0}),t=5260085,n=8743241;function o(r,c,m,h,d,l,f,i=0){let u=[];for(let v of[-1,1])for(let _ of[-1,1])for(let w of[-1,1]){let x=_*d*.5,g=w*l*.5;u.push(po(r+v*h*.5,c+x*fr(i)-g*Ea(i),m+g*fr(i)+x*Ea(i)))}function y(v,_,w,x,g){let b=e.point(u[v],f,g),S=e.point(u[_],f,g);e.face(b,S,e.point(u[w],f,g),e.point(u[x],f,g))}y(0,2,4,6,1),y(1,5,3,7,.68),y(0,1,2,3,.61),y(4,6,5,7,.84),y(2,3,6,7,1.23),y(0,4,1,5,.45)}let a=[8685940,8292471,8555900,7898229,8884603];for(let r of $c)for(let c of[-1,1]){let m=r+c*jc,h=Zc(m);for(let d=0;d<5;d++){let[l,f]=Jc(m,d),i=h+l,u=Xc+f-l;o(m+(d-2)*Kc,i+u*.5,Yc+.0305,.097,u,.061,a[(d+(c===1?2:0))%5])}for(let d of Qc){let l=h+d;o(m,l,-7.901,.5,.079,.039,7633766),o(m,l+.038,-7.926,.5,.009,.009,10921346),o(m-c*.117,l,-7.926,.31,.028,.011,t),e.tube(po(m-c*.267,l-.038,-7.92),po(m-c*.267,l+.038,-7.92),.014,.014,t,7);for(let f of[0,.19])e.blob(m-c*f,l,-7.935,.01,.01,.005,10059869,0,4)}}let s=ur.x;for(let r of[-1,1]){let c=s+.643*r;o(c,2.33,-7.837,.063,.394,.081,6902584),o(c,2.449,-8.046,.058,.062,.47,8020550,-ur.pitch),o(c,2.321,-8.036,.064,.063,.428,n,.56)}for(let r=0;r<10;r++){let c=s+(r-4.5)*.165,m=.011*fr(r*1.35)-.016*Ea(r*k1/9);o(c,ur.y+m*.4,ur.z,.163,.044,.598+.016*Ea(r*3),[8744275,9599835,9008734][r%3],-ur.pitch)}o(s,2.373,-8.289,1.683,.079,.054,7757896),o(s,2.417,-8.302,1.695,.019,.058,10127725);for(let r of pl.x){o(r,.706,-7.806,.062,.3,.052,6046258),o(r,.836,-7.964,.056,.04,.3,6703670);let c=7,m=.021,h=[];for(let d=0;d<=c;d++){let l=d/c*k1/2,f=.232,i=.594+f*Ea(l),u=-7.826-.25*(1-fr(l)),y=po(0,.25*Ea(l),f*fr(l)).normalize(),v=.019+.007*B2(2*d/c-1);h.push([-1,1].map(_=>[-1,1].map(w=>po(r+w*m,i+_*v*y.y,u+_*v*y.z))))}for(let d=0;d<c;d++){let[l,f]=[h[d],h[d+1]],i=6440757,u=.62+.4*d/c,y=(v,_,w,x,g)=>e.face(e.point(v,i,g),e.point(_,i,g),e.point(w,i,g),e.point(x,i,g));y(l[0][0],l[0][1],f[0][0],f[0][1],1.25-u*.5),y(l[1][1],l[1][0],f[1][1],f[1][0],u),y(l[0][1],l[1][1],f[0][1],f[1][1],.88),y(l[1][0],l[0][0],f[1][0],f[0][0],.88)}}return e.finish("Weathered shutters and rain board")}var W2=`
varying highp vec4 vCloth; varying highp vec4 vSewn; 
float wHash(vec2 p) { p = fract(p * vec2(.1031, .1030)); p += dot(p, p.yx + 33.33); return fract((p.x + p.y) * p.x); }
float wNoise(vec2 p) { vec2 i = floor(p), u = fract(p); u = u * u * (3. - 2. * u); return mix(mix(wHash(i), wHash(i + vec2(1., 0.)), u.x), mix(wHash(i + vec2(0., 1.)), wHash(i + 1.), u.x), u.y); }
float wBand(float v, float at, float half_, float px) { return clamp((half_ - abs(v - at)) / max(px, .0002) + .5, 0., 1.) * min(1., 2. * half_ / max(px, .0002)); }
${of}
bool wIs(float n) { return abs(vCloth.w - n) < .5; }
vec3 washed(vec4 q, vec4 sewn) {
  if (q.w < 1.5) return linePosts(vec3(.325, .250, .130), q.xyz);
  float own = floor(q.w + .5); vec2 p = q.xy; float hem = sewn.x, seam = sewn.y, neck = sewn.z, px = max(length(fwidth(p)) * .7, .00005);
  bool towel = own < 2.5 || own > 7.5, shirt = own > 2.5 && own < 3.5 || own > 5.5 && own < 7.5, red = own > 5.5 && own < 6.5, yellow = own < 2.5;
  float wash = wNoise(p * 5.5 + own * 7.) * .65 + wNoise(p * 13. + own) * .35 - .5, fine = 1. - smoothstep(.0009, .0034, px);
  vec3 linen = .725 * mix(vec3(1.000, .995, .975), vec3(1.030, 1.000, .930), smoothstep(.30, .80, .62 + .5 * wash)), k = yellow ? vec3(.840, .570, .100) : red ? vec3(.650, .212, .172) : linen;
  k *= 1. + (yellow || red ? .12 : .04) * wash;

  vec3 blue = vec3(.42, .56, .70); float worn = .62 + .5 * wNoise(p * vec2(9., 21.) + own) - .2 * wNoise(p * 3.);
  if (own > 4.5 && own < 5.5) {
    k = mix(k, k * blue, max(wBand(hem, .066, .0085, px), .8 * wBand(hem, .084, .0022, px)) * min(1., .35 + .8 * worn));

    vec2 m = abs(p - vec2(.985, .865)) - vec2(.066, .060); float in_ = max(m.x, m.y) + .0030 * (wNoise(p * 60.) - .5), on = smoothstep(px, -px, in_), row = max(m.x, m.y) + .009, dash = smoothstep(.34, .42, fract((abs(m.x) < abs(m.y) ? p.x : p.y) / .0210));
    vec2 q2 = abs(fract((p + p.yx * vec2(.05, -.05)) / .0300) - .5); float far = 1. - smoothstep(.006, .014, px), check = .5 * (smoothstep(.22, .28, q2.x) + smoothstep(.22, .28, q2.y));
    k = mix(k, linen * mix(vec3(.72, .80, .88), mix(vec3(.96, .95, .92), vec3(.44, .56, .72), check), far), on * .92); k *= 1. - .22 * exp(-pow(in_ / max(.0016, px), 2.)); k = mix(k, vec3(.13, .19, .33), on * dash * wBand(row, 0., .0020, px) * .9 * (1. - smoothstep(.003, .009, px)));
  }
  if (own > 3.5 && own < 4.5) { float b = wBand(hem, .046, .0022, px); k = mix(k, k * vec3(.86, .50, .42), b * .55 * worn); }
  if (own > 7.5) { float e = min(p.y, .90 - p.y), b = max(max(wBand(e, .100, .013, px), wBand(e, .140, .0045, px)), wBand(e, .060, .0045, px)); k = mix(k, k * vec3(.50, .60, .70), b * .72 * worn); }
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
`,N2=`
uniform float uWashNight, uWashGold;

vec3 wHeld() { return wIs(2.) ? vec3(.040, .430, .92) : wIs(3.) ? vec3(.030, .570, .70) : wIs(4.) ? vec3(.025, .545, .50) : wIs(5.) ? vec3(.074, 1.115, 1.08) : wIs(6.) ? vec3(.030, .370, .90) : wIs(7.) ? vec3(.030, .630, .74) : vec3(.055, .285, .90); }
float wWide() { return wIs(2.) ? .47 : wIs(3.) ? .62 : wIs(4.) ? .57 : wIs(5.) ? 1.18 : wIs(6.) ? .40 : wIs(7.) ? .66 : .415; }

vec2 wFold(vec2 p, float from, vec2 to, float wide, float side, float swell, float px) {
  float t = clamp(p.y / to.y, 0., 1.2), way = from + (to.x - from) * t * (1.25 - .25 * t) + .007 * sin(t * 5. + from * 40.), w = mix(.006, wide, t * (1.6 - .6 * t)) * swell, q = (p.x - way) * side / w, foot = max(.06, px / w);
  float torn = (wNoise(vec2(p.y * 17. + from * 50., p.x * 24.)) - .5) * .45 + (wNoise(vec2(p.y * 6., from * 30.)) - .5) * .5, end_ = t + torn * .22;
  float on = smoothstep(-.5 * foot, .5 * foot, q) * (1. - smoothstep(.42, 1., q + torn * smoothstep(0., .5, q))) * (1. - smoothstep(.70, 1., end_)), core = smoothstep(0., foot, q) * (1. - smoothstep(.14, .34, q + .3 * torn)) * smoothstep(.02, .10, t) * (1. - smoothstep(.45, .80, end_));
  return vec2(on, core);
}
vec3 washingLight(vec3 col, vec3 n, vec3 look, vec3 sun, float lit) {
  if (vCloth.w > 1.5) lit = mix(lit, 1., uWashNight);
  n = normalize(n); float f = smoothstep(-.12, .8, dot(n, sun)) * lit; if (vCloth.w < 1.5) return col * (.80 + .28 * f) * mix(.86, 1., smoothstep(0., .85, f));
  vec2 p = vCloth.xy; vec3 along = vec3(.97815, 0., .20791); if (!gl_FrontFacing) n = -n; float px = length(fwidth(p)), dyed = wIs(2.) || wIs(6.) ? 1. : 0., facing = dot(n, sun), side = sign(dot(sun, along));

  float turn = dot(n, along) * side + .35 * n.y, plane = smoothstep(-.45, .35, turn), swell = mix(1.55, .70, plane);

  vec3 held = wHeld(); float own = vCloth.w, wide = held.y - held.x, h = held.z, s = -side * (gl_FrontFacing ? 1. : -1.); vec2 a = vec2(0.);


  float away = vCloth.z * side * (vSewn.w > .5 ? -1. : 1.) * (gl_FrontFacing ? 1. : -1.), felt = mix(.46, .92, smoothstep(-.34, .34, away)); vec2 g = p; g.x += .07 * vCloth.z * smoothstep(.02, .30, p.y / h) * min(1., wide / .5);
  float A = wHash(vec2(own, 3.)), B = wHash(vec2(own, 8.)), C = wHash(vec2(own, 15.));
  a = max(a, wFold(g, held.x, vec2(held.x + wide * (.42 + .10 * A), h * (.62 + .14 * B)), .034 + .060 * wide, s, swell, px));
  a = max(a, wFold(g, held.x, vec2(held.x + wide * (.12 + .06 * C), h * (.80 + .16 * A)), .026 + .042 * wide, s, swell, px));
  a = max(a, wFold(g, held.y, vec2(held.y - wide * (.30 + .14 * C), h * (.72 + .16 * A)), .034 + .056 * wide, s, swell, px));
  a = max(a, wFold(g, held.y, vec2(held.y - wide * (.36 + .10 * B), h * .24), .016 + .016 * wide, s, swell, px) * .85);
  float shade = a.x * felt, deep = a.y * felt;

  vec3 high = mix(vec3(1.205, 1.160, 1.095), vec3(1.15, 1.14, 1.08), dyed), low = mix(vec3(.605, .630, .880), vec3(.72, .63, .60), dyed), core = mix(vec3(.330, .320, .495), vec3(.50, .40, .42), dyed);

  float moonward = 1. - smoothstep(.0, .055, side > 0. ? wWide() - p.x : p.x); vec3 moon = mix(vec3(1.62, .93, .84), wIs(6.) ? vec3(1.62, 1.00, 1.02) : vec3(1.22, .84, 1.60), dyed) * (1. + .20 * moonward);
  high = mix(high, moon, uWashNight); low = mix(low, moon * vec3(.70, .76, .86), uWashNight); core = mix(core, moon * vec3(.43, .50, .62), uWashNight);
  vec3 c = col * mix(mix(high, low, shade * mix(1., .9, dyed)), core, deep * .85);
  c *= .95 + .08 * smoothstep(0., .85, facing) * lit; c *= mix(vec3(.80, .84, .96), vec3(1.), lit);
  float hem = vSewn.x, foot_ = smoothstep(.70, 1., p.y / h); c *= mix(vec3(1.), vec3(.97, 1.02, .90), foot_ * (.35 + .65 * shade) * (1. - dyed));

  float through = smoothstep(.02, .62, -facing) * lit * (1. - .45 * (1. - smoothstep(.0175, .0205, hem))) * (wIs(3.) || wIs(6.) || wIs(7.) ? .72 : wIs(2.) || wIs(8.) ? .80 : 1.) * (.50 + .30 * smoothstep(.45, 1., p.y / h) + .16 * smoothstep(.10, .45, abs(n.y)));
  vec2 m = (p - vec2(held.x + wide * (.46 + .16 * B), h * .56)) / vec2(.36 * wide + .03, .30 * h); float patch_ = 1. - smoothstep(.35, 1.15, length(m) + .30 * (wNoise(p * vec2(9., 5.) + own) - .5));
  c *= mix(vec3(1.), mix(vec3(1.72, 1.58, 1.34), vec3(1.60, 1.66, 1.12), foot_ * .7) * mix(1., .80, shade) * mix(.80, 1., plane) * mix(vec3(1.), vec3(.98, .80, .70), patch_ * (1. - dyed)), through * mix(1., .30 + .70 * patch_, 1. - dyed) * (1. - uWashNight));

  c *= mix(vec3(1.), own < 2.5 ? vec3(.92, .90, 1.10) : dyed > .5 ? vec3(.70, .92, 1.55) : mix(vec3(.76, .80, 1.42), vec3(.80, .875, 1.42), plane), uWashGold);

  float round_ = p.x + p.y, breaks = smoothstep(.34, .50, wNoise(vec2(round_ * 13., own * 5.))); c *= 1. + .10 * wBand(hem, .0055, .0022, px) * (1. - shade);
  return c * mix(vec3(1.), mix(vec3(.50, .47, .56), vec3(.55, .42, .40), dyed), .85 * breaks * wBand(hem, .0012, .0016, px * .7));
}
`;function T1(e){let t=e.onBeforeCompile,n=e.customProgramCacheKey?.bind(e);return e.onBeforeCompile=(o,a)=>{t?.call(e,o,a),o.uniforms.uWashNight=Wt,o.uniforms.uWashGold=us,o.vertexShader=`attribute vec4 aCloth, aSewn; varying highp vec4 vCloth; varying highp vec4 vSewn; 
`+o.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vCloth = vec4(aCloth.w < 1.5 ? (modelMatrix * vec4(position, 1.)).xyz : vec3(aCloth.xy * ${1e-4}, length(normal) - 1.), aCloth.w); vSewn = vec4(aSewn.xyz * ${1e-4}, aSewn.w);
 if (dot(transformedNormal, transformedNormal) < 1e-8) transformedNormal = vec3(0., 1., 0.);
 if (aCloth.w < 1.5 && vCloth.y < 1.17) { transformed.y -= .12 / length(modelMatrix[1].xyz); vCloth.y -= .12; }`),o.fragmentShader=W2+N2+o.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
 diffuseColor.rgb = washed(vCloth, vSewn);`)},e.customProgramCacheKey=()=>(n?n():"")+"-washing-cut",e}var{sin:In,cos:Ma,PI:D1,min:H1,max:B1,asin:P2}=Math,hl=D1*2,O2=(e,t,n)=>{let o=H1(1,B1(0,(n-e)/(t-e)));return o*o*(3-2*o)},qn={head:.046,crotch:.0066,foot:-.07,r:.0086,nip:.0032},R1=(e,t,n)=>[ct.mid[0]+e*ct.along[0]+(t+ct.off)*ct.across[0],n+Fn(e),ct.mid[1]+e*ct.along[1]+(t+ct.off)*ct.across[1]],L1=0,A1=1,C2=2,F2=3;function I2(){let e=ds(),t=qn.r,n=r=>{let c=r?13:6;af.forEach(([d,l,f],i)=>{e.id=i;let u=1+.05*In(i*5.1),y=Ma(l),v=In(l),_=Ma(f),w=In(f);e.shift=([b,S,k])=>{let z=b*y-k*v,p=b*v+k*y;return R1(d+z,S*_-p*w,S*w+p*_+Fn(d)-Fn(d+z))};let x=qn.head*u,g=r?[[x,1e-4],[x-6e-4,.004],[x-.0024,.0073],[x-.0054,.0094],[x-.0086,.0098],[x-.0118,.0088],[x-.0142,.007],[x-.0162,.0064],[x-.0184,.0067],[x-.022,.008],[.019,t],[.015,t],[qn.crotch,t]]:[[x,1e-4],[x-.004,.0088],[x-.01,.0096],[x-.016,.0064],[qn.crotch,t]];e.net(g.length-1,c,(b,S,k,z)=>{let[p,E]=g[z],M=b*hl;e.put([E*Ma(M),E*In(M),p],b,p,L1)}),r&&e.net(3,c,(b,S,k,z)=>{let p=b*hl,E=t+[2e-4,.001,.001,2e-4][z];e.put([E*Ma(p),E*In(p),[.0108,.011,.0182,.0184][z]],b,z/3,C2)});for(let b of[-1,1]){let S=r?[0,.1,.3,.55,.78,.92,.975,1]:[0,.5,1],k=(z,p)=>{let E=qn.crotch+(qn.foot*u-qn.crotch)*z,M=t*(1-.1*z)*(z>.9?Math.sqrt(B1(.1,1-((z-.9)/.108)**2)):1),T=.004+.003*O2(.55,1,z),A=P2(H1(.94,.003/M)),D=A+(D1-2*A)*p;return[M*Ma(D),b*(T+M*In(D)-.003),E]};e.net(S.length-1,r?10:4,(z,p,E,M)=>e.put(k(S[M],z),.5+b*(.05+.4*z),k(S[M],z)[2],L1)),e.net(S.length-1,1,(z,p,E,M)=>e.put(k(S[M],z),z,k(S[M],z)[2],A1)),r&&e.net(1,10,(z,p)=>{let E=k(1,z),M=k(1,.5);e.put(p?[0,(E[1]+M[1])/2,E[2]-8e-4]:E,z,p,A1)})}}),e.shift=d=>d,e.id=20;let m=r?140:40,h=r?9:4;e.net(m,h,(d,l)=>{let f=ct.end*(2*l-1),i=d*hl;e.put(R1(f,ct.r*Ma(i),ct.r*In(i)),d,f,F2)})};n(!0);let o=e.index.length;n(!1);let a=e.mesh("","",null,"","").geometry,s=a.index.array;return{geometry:a,near:new be(s.slice(0,o),1),far:new be(s.slice(o),1)}}var q2=`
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
`;function W1(e){let{geometry:t,near:n,far:o}=I2(),a=new ro({side:Ze,fog:!0});t.setIndex(n),t.computeBoundingSphere(),a.name="line-pegs",e(a);let s=a.onBeforeCompile,r=a.customProgramCacheKey.bind(a);a.onBeforeCompile=(m,h)=>{s.call(a,m,h),m.vertexShader=`attribute vec3 made; attribute float own; varying vec4 vPeg; varying vec3 vPegAt;
`+m.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vPeg = vec4(made, own); vPegAt = position;`),m.fragmentShader=`varying vec4 vPeg; varying vec3 vPegAt;
`+q2+m.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
 diffuseColor.rgb = linePegs(vPegAt, vPeg);`)},a.customProgramCacheKey=()=>r()+"|line-pegs";let c=new Ae(t,a);return c.name="The line and its pegs",c.castShadow=!0,c.receiveShadow=!1,c.userData.keepPainted=!0,c.userData.lod={near:n,far:o,on:"near"},c}var Hs=.5,yn=8;function G2(e,t,n){let[o,a,s]=t,r=Array.from({length:Math.ceil((n-a)/Hs)},()=>[]);for(let l=0;l<e.count;l++){let f=e.getY(l);if(f<=a||f>=n)continue;let i=e.getX(l),u=e.getZ(l);Math.hypot(i-o,u-s)<4&&r[Math.floor((f-a)/Hs)]?.push(i,u)}let c=[],m=o,h=s,d=1;return r.forEach((l,f)=>{for(let i=0;i<4;i++){let u=[];for(let _=0;_<l.length;_+=2)Math.hypot(l[_]-m,l[_+1]-h)<d*1.45+.08&&u.push(l[_],l[_+1]);if(u.length<16)return;let y=_=>{let w=u.filter((x,g)=>g%2===_).sort((x,g)=>x-g);return(w[Math.floor(w.length*.03)]+w[Math.floor(w.length*.97)])/2};m=y(0),h=y(1);let v=[];for(let _=0;_<u.length;_+=2)v.push(Math.hypot(u[_]-m,u[_+1]-h));d=v.sort((_,w)=>_-w)[v.length>>1]}c.push([m,a+(f+.5)*Hs,h,d])}),c}function N1(e,t,n){let o=G2(e,t,n);if(o.length<4)return null;let[a,s]=[o[0],o[o.length-1]];o.unshift([a[0],a[1]-1,a[2],a[3]*1.15]),o.push([s[0],s[1]+Hs,s[2],s[3]*.8]);let r=[],c=[];return o.forEach(([m,h,d,l],f)=>{for(let i=0;i<yn;i++){let u=i/yn*Math.PI*2;if(r.push(m+l*Math.cos(u),h,d+l*Math.sin(u)),!f)continue;let y=(f-1)*yn+i,v=(f-1)*yn+(i+1)%yn;c.push(y,y+yn,v,v,y+yn,v+yn)}}),U2("Trunk shade",r,c)}function P1(e){let t=new Ue,{geometry:n}=e;t.setAttribute("position",n.attributes.position),t.setIndex(e.userData.lod.sun||e.userData.lod.far),t.boundingSphere=n.boundingSphere;let o=O1("Laundry shade",t);return o.userData.shadowDynamic=o.userData.dynamic=!0,o}function U2(e,t,n){let o=new Ue;o.setAttribute("position",new ut(t,3)),o.setIndex(n);let a=O1(e,o);return a.userData.shadowStatic=!0,a}function O1(e,t){let n=new Ae(t,new ro({colorWrite:!1,depthWrite:!1,side:Ze}));return n.name=e,n.castShadow=!0,n.layers.set(lf),n}function C1(e){return e.max.z-e.min.z>3?-1:e.max.z-e.min.z>e.max.x-e.min.x?3:e.max.y+e.min.y>4.9?1:e.min.z<-3.52?2:0}var F1=`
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
`;var I1=`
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
`;var Yo=`
float hwHash(vec2 p){ p=fract(p*vec2(123.34,456.21)); p+=dot(p,p+45.32); return fract(p.x*p.y); }
float hwNoise(vec2 p){ vec2 i=floor(p), f=fract(p); f=f*f*(3.-2.*f);
  return mix(mix(hwHash(i),hwHash(i+vec2(1.,0.)),f.x),mix(hwHash(i+vec2(0.,1.)),hwHash(i+vec2(1.)),f.x),f.y); }
float hwFbm(vec2 p){ return .55*hwNoise(p)+.30*hwNoise(p*2.07+vec2(7.1,3.3))+.15*hwNoise(p*4.13+vec2(1.7,9.2)); }
`,Gn=16,Ct={rect:{value:Array.from({length:Gn},()=>new Je(0,0,-1,-1))},no:{value:new Float32Array(Gn)},span:{value:Array.from({length:4},()=>new ze(0,0))},kind:{value:new Float32Array(Gn)},n:0},dr=[];function q1(e,t=!1,n=-3.52,o=1.47){if(Ct.n>=Gn)return;let a=e.max.x-e.min.x,s=e.max.z-e.min.z,r={rect:null,wall:0,kind:t?1:0,no:Ct.n++};s<a?(r.rect=[e.min.x,e.min.y,e.max.x,e.max.y],r.wall=e.min.z>n?0:1):(r.rect=[-e.max.z,e.min.y,-e.min.z,e.max.y],r.wall=e.min.x<o?2:3),dr.push(r),dr.sort((c,m)=>c.wall-m.wall||c.no-m.no),dr.forEach((c,m)=>{Ct.rect.value[m].fromArray(c.rect),Ct.kind.value[m]=c.kind,Ct.no.value[m]=c.no}),Ct.span.value.forEach((c,m)=>c.set(dr.filter(h=>h.wall<m).length,dr.filter(h=>h.wall<=m).length))}var G1=`uniform vec4 uHwOpen[${Gn}]; uniform vec2 uHwOpenSpan[4]; uniform float uHwOpenNo[${Gn}], uHwOpenKind[${Gn}];
`,U1=`{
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
}`,V1=`{

  float tile=1.-smoothstep(.25,.80,length(fwidth(vec2((u+5.246)/.2685,vRoofLocal.y/.377))));
  #ifdef USE_MAP
  vec3 baseTile=sampledDiffuseColor.rgb*diffuse;
  outgoingLight*=mix(vec3(1.),softPic(map,vMapUv,5.).rgb*diffuse/max(baseTile,vec3(.018)),1.-.25*tile);
  #endif
}`,$1=`{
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


    vec2 lot=vec2(rl.x*.55,t*.42)+rear*9.; float batch=.62*hwNoise(lot)+.38*hwNoise(lot*2.07+vec2(7.1,3.3));
    vec3 hue=mix(vec3(.727,.308,.115),vec3(.62,.30,.155),smoothstep(.35,.70,batch));
    hue/=dot(hue,vec3(.2126,.7152,.0722));
    R*=mix(vec3(1.),dot(alb,vec3(.2126,.7152,.0722))*hue/alb,.40);



    float kiln=hwNoise(vec2(rl.x*.94+.2*t,t*.73)+rear*13.);
    float glaze=smoothstep(.33,.71,.62*batch+.38*kiln);
    R*=mix(vec3(.79,.53,.52),vec3(1.19,1.06,.91),glaze);
    float foot=1.-smoothstep(.12,.45,fwidth(t)), whole=1.-smoothstep(.25,.80,max(fwidth(t),fwidth(rl.x)/.2685));


    float gx=length(dFdx(rl)), gy=length(dFdy(rl)), px=max(gx,gy), held=1.-smoothstep(.030,.085,px), sx=fract((rl.x+5.246+.134)/.2685);

    vec4 s=vec4(.694,.424,.22,.5); if(held>.0) s=textureLod(uWoodTile,vec2(f*.60,sx*.2685)/1.7+vec2(h1*7.,h2*5.),log2(max(sqrt(gx*gy)*float(textureSize(uWoodTile,0).x)/1.7,1.)));
    float stroke=clamp(.5+1.5*(s.r-.694),0.,1.); if(held<1.) stroke=mix(hwNoise(vec2(rl.x*8.,t*2.6)),stroke,held);
    float hair=(s.a-.5)*(1.-smoothstep(.0015,.0065,px)), kt=px/.0504, seam=f+mix(.075*(stroke-.5),.09*(s.r-.6)+.10*hair,held);
    if(held>.0){ vec3 q=s.rgb+.07*hair; float tone=floor(h1*3.999), wf=max(.008,px*1.6);
      vec3 T=mix(vec3(.90,.86,.88),vec3(1.07,1.055,1.02),woodCoat(q.r,kt,.52))*mix(vec3(1.),vec3(.76,.69,.80),.85*woodCoat(q.g,kt,.34))*mix(vec3(1.),vec3(1.27,1.25,1.16),woodCoat(q.b,kt,.22));
      T*=tone<.5?vec3(1.09,1.01,.90):tone<1.5?vec3(.85,.80,.90):tone<2.5?vec3(1.13,1.12,1.02):vec3(.96,.95,1.02); T*=mix(vec3(1.),vec3(1.20,1.34,1.52),step(.93,h2));
      T*=mix(vec3(1.),vec3(1.30,1.27,1.14),smoothstep(wf,-wf,f-.045-.05*(s.g-.4))*woodCoat(q.r+.18*(h2-.5),kt,.52));
      T*=1.+.07*hair; R*=mix(vec3(1.),T/vec3(.945,.917,.920),held); }


    float across=(rl.x+5.246)/.2685;
    float row=fract(across+.018*(stroke-.5));
    float arc=cos(6.28318*row);
    float edge=smoothstep(.61,.99,abs(row-.5)*2.);
    float rollOff=1.-smoothstep(.22,.94,fwidth(across));
    R*=mix(vec3(1.),vec3(.40,.33,.38),held*rollOff*smoothstep(.86,.96,abs(sx-.5)*2.+.12*(s.g-.42)));
    R*=1.+rollOff*(.102*arc+.067*sin(6.28318*row)-.079*edge)*(.72+.35*kiln);
    { float ws=max(.012,px*2.); R*=mix(mix(vec3(1.),vec3(.66,.599,.68),smoothstep(.76,.998,seam)*foot*(.79+.21*stroke)),mix(vec3(1.),vec3(.56,.47,.62),smoothstep(.850-ws,.850+ws,seam))*mix(vec3(1.),vec3(.52,.45,.54),smoothstep(.945-ws,.945+ws,seam)),held); }
    R+=vec3(.27,.202,.132)*(1.-smoothstep(.01,.124,seam))*foot*(.22+.78*stroke)*(1.-.7*held);
    float clayWash=clamp(.5+.9*(batch-kiln),0.,1.);
    R*=mix(vec3(.91,.85,.84),vec3(1.044,1.039,1.07),smoothstep(.32,.71,clayWash));
    R*=1.+(h1-.5)*.078*whole+(stroke-.5)*.155*foot;
    R*=mix(vec3(1.045,.985,.93),vec3(.95,.975,1.02),mix(.5,h2,whole));

    float lifted=step(.93,h3);
    R*=1.+lifted*(hwHash(id+9.9)-.45)*.34*whole;


    vec2 sp=vec2(rl.x,t*.596);

    if(held>.0){ float family=smoothstep(.66,.90,hwNoise(sp*vec2(.62,.75)+vec2(rear*11.+4.,2.))-.14*kiln);
      if(family>.0){ vec2 cell=floor(sp/.17), cf=fract(sp/.17)-.5; float lh=hwHash(cell+vec2(rear*7.,3.)), rad=.08+.30*hwHash(cell+4.4)*family; vec2 off=cf-.36*(vec2(hwHash(cell+1.7),hwHash(cell+8.3))-.5);
        float in_=rad-length(off)+.30*(s.g-.42)+.22*(s.b-.22)+.3*hair, w=max(.02,px/.17); vec3 crust=mix(vec3(.50,.36,.16),vec3(.40,.35,.20),step(.5,hwHash(cell+6.6)))*(.80+.30*smoothstep(-w,w,s.r-.62))*mix(1.,.42,rear);
        R=mix(R,crust/alb,.62*held*smoothstep(.0,.3,family)*step(lh,.16+.34*family)*smoothstep(-w,w,in_)); } }
    float zone=(1.-smoothstep(.3,2.6,t))+.8*smoothstep(8.4,9.9,t);
    float dens=zone*mix(.50,1.,rear);
    if(dens>=.05){
    float lodge=max(smoothstep(.45,.95,f),1.-smoothstep(.10,.30,min(sx,1.-sx)));
    vec2 bed=sp*vec2(3.3,4.1)+vec2(rear*17.,0.); float clump=.60*hwNoise(bed)+.40*hwNoise(bed*2.07+vec2(7.1,3.3))+.22*lodge;
    float moss=smoothstep(1.01-.30*dens,1.12-.30*dens,clump)*step(.08,dens);
    vec3 mossC=mix(vec3(.060,.070,.018),vec3(.150,.140,.036),stroke);

    vec2 cell=floor(sp/.18), cf=fract(sp/.18);
    float lh=hwHash(cell+vec2(rear*7.,3.));
    vec2 ctr=.3+.4*vec2(hwHash(cell+1.7),hwHash(cell+8.3));
    float rad=.16+.20*hwHash(cell+4.4);
    float rr=length(cf-ctr)+.10*(hwNoise((cell+cf)*7.)-.5);
    float lich=(1.-smoothstep(rad*.55,rad,rr))*step(.985-.14*dens,lh)*step(.05,dens);
    R*=mix(vec3(1.),mix(vec3(1.10,1.32,1.50),vec3(1.0,1.18,1.42),hwHash(cell+6.6)),lich*.32);
    R=mix(R,mossC/alb,moss*.48);
    }
    outgoingLight*=mix(vec3(1.),R,near);
  }
}`,j1=`{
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
}`;var mr={sun:{value:null},live:{value:0}},V2="vec3(.765,0.,.644)",ka=cr.front,K1=.744,ft=e=>{let t=String(+e.toFixed(4)),n=/\./.test(t)?t:t+".";return e<0?`(${n})`:n},X1={day:[-.86,-1.42],low:[1.15,-.52]},vo={rafter:-6.91+(ho[0].x[0]+ho[0].x[1])/2,bay:.558,half:.043,under:4.218,out:.25,tiles:4.4,lip:.255},vl=`

float thrown(vec2 p, vec4 r, float a, float b, vec2 lean){
  if(a>=b) return -1.;
  vec2 u=(p-r.xy)/lean, v=(p-r.zw)/lean, lo=min(u,v), hi=max(u,v); return (min(min(hi.x,hi.y),b)-max(max(lo.x,lo.y),a))*min(abs(lean.x),abs(lean.y)); }

float leafShade(vec2 p, float size, vec2 heart, vec2 r){ vec2 q=p/size, c=floor(q); float in_=-1.;
  for(int j=-1;j<=1;j++) for(int i=-1;i<=1;i++){ vec2 o=c+vec2(float(i),float(j)); float a=hwHash(o+3.7), b=hwHash(o+19.1); vec2 e=((o+.5)*size-heart)/r; if(b>1.45*(1.-dot(e,e))) continue;
    vec2 d=q-o-.5-.7*(vec2(hwHash(o+41.),hwHash(o+67.))-.5); float w=a*6.283, s=sin(w), k=cos(w); d=vec2(d.x*k+d.y*s,d.y*k-d.x*s)/mix(.75,1.15,b); float half_=.34*(1.-d.x*d.x/.52)*(1.+.35*d.x); in_=max(in_,min(half_-abs(d.y),.72-abs(d.x))); }
  return in_*size; }

float lampShade(vec2 p, vec2 lean, float soft){
  vec2 top=vec2(${ft(ka.x)},${ft(ka.y+.457)}), tip=top+lean*${ft(ka.z-K1)}, q=p-vec2(${ft(ka.x)},${ft(ka.y)})-lean*${ft(ka.z-K1)}; if(max(abs(q.x-.10*sign(top.x-tip.x)),abs(q.y-.37))>.47) return 0.;
  float x=abs(q.x), y=q.y, w=y<.0?mix(.028,.087,smoothstep(-.052,-.004,y)):y<.237?.074+.123*y:y<.317?mix(.134,.043,pow((y-.237)/.080,.62)):y<.340?.030:mix(.054,.007,clamp((y-.340)/.034,0.,1.));
  float in_=min(w-x,min(y+.052,.376-y)), bars=min(min(w-.012-x,abs(x-.5*w)-.0045),min(min(y-.006,.226-y),abs(y-.165)-.0045));
  float s=smoothstep(-soft,soft,in_)*(1.-.58*smoothstep(-soft,soft,bars)*step(.0,y)*step(y,.237));
  vec2 d=tip-top; float rod=min(length(p-top-d*clamp(dot(p-top,d)/dot(d,d),0.,1.))-.0085,max(abs(p.x-tip.x)-.0050,max(p.y-tip.y,tip.y-.090-p.y))); return max(s,smoothstep(soft,-soft,rod)); }

float castShade(vec2 p, float z, float px, float low){
  vec2 lean=mix(vec2(${X1.day.map(ft)}),vec2(${X1.low.map(ft)}),low); float down=-lean.y;

  p+=.009*(vec2(hwNoise(p*vec2(2.1,3.3)+3.),hwNoise(p*vec2(3.7,1.9)+17.))-.5)+.004*(vec2(hwNoise(p*vec2(13.,11.)+5.),hwNoise(p*vec2(9.,17.)+31.))-.5);
  p+=lean*z; float past=z+.004+.026*smoothstep(.0,.02,z);
  float in_=past>${ft(vo.lip)}?-1.:p.y-(${ft(vo.tiles)}-${ft(vo.lip)}*down)+.020*abs(sin((p.x-lean.x*${ft(vo.lip)})*14.6));
  float t=(${ft(vo.under)}-p.y)/down; if(t>past&&t<${ft(vo.out)}+.02){ float x=(p.x-lean.x*t-${ft(vo.rafter)})/${ft(vo.bay)}; in_=max(in_,min(${ft(vo.half)}-abs(fract(x+.5)-.5)*${ft(vo.bay)},(${ft(vo.out)}-t)*down)); }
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
`;function za(e,t=.744,n="1.",o="vCastAt"){let a=e.onBeforeCompile,s=e.customProgramCacheKey.bind(e);return e.onBeforeCompile=(r,c)=>{a.call(e,r,c),Object.assign(r.uniforms,{uCastSun:mr.sun,uCastLive:mr.live,uCastLow:xn,uCastNone:Wt,...r.uniforms.uHwOpen?{}:{uHwOpen:Ct.rect,uHwOpenSpan:Ct.span,uHwOpenKind:Ct.kind}}),r.vertexShader=`varying vec3 vCastAt;
`+r.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vCastAt=position;`),r.fragmentShader=`varying vec3 vCastAt; uniform vec3 uCastSun; uniform float uCastLive, uCastLow, uCastNone; uniform vec4 uHwOpen[16]; uniform vec2 uHwOpenSpan[4]; uniform float uHwOpenKind[16];
`+(/float hwNoise/.test(r.fragmentShader)?"":Yo)+vl+r.fragmentShader.replace("#include <opaque_fragment>",`
      { vec3 way_=normalize(cross(dFdx(vCastAt),dFdy(vCastAt))); if(vCastAt.z>${ft(t)}-.30&&abs(way_.z)>.35){ float px_=max(length(dFdx(vCastAt)),length(dFdy(vCastAt))), sun_=smoothstep(.10,.62,dot(${V2},normalize(mix(vec3(.840,.242,.485),uCastSun,uCastLive))))*(1.-uCastNone)*${n};
        if(sun_>.02) outgoingLight*=castTone(castShade(${o}.xy,${o}.z-${ft(t)},px_,uCastLow)*sun_,${o}.y); } }
      #include <opaque_fragment>`)},e.customProgramCacheKey=()=>s()+"-cast",e}var Rt=`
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
`;var Un={tile:{value:null},on:{value:0},dusk:Wt,hour:xa},$2=`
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
`;async function Q1(e,t){let n=lr(e,$2,t,"bark");await e.compileAsync(n.scene,n.camera),Un.tile.value=n.paint(!0,t<1024?2:8).texture,Un.on.value=1}var Ta={behind:[.3,.42],wide:[.66,.36],from:[1.25,1.75],to:[2.2,2.7]},Ra=e=>e.toFixed(2),Z1=`
float trunkShade(vec3 p, vec3 sun) {
  float level = max(length(sun.xz), .05); vec2 s = sun.xz / level, b = p.xz - vec2(29.507, -3.097);
  float behind = -dot(b, s), meets = p.y + behind * sun.y / level, wide = mix(${Ra(Ta.wide[0])}, ${Ra(Ta.wide[1])}, smoothstep(${Ra(Ta.from[0])}, ${Ra(Ta.from[1])}, meets));
  return smoothstep(${Ta.behind.map(Ra)}, behind) * (1. - smoothstep(wide - .08, wide, abs(dot(b, vec2(-s.y, s.x))))) * (1. - smoothstep(${Ta.to.map(Ra)}, meets)) * smoothstep(.96, .985, dot(s, vec2(.866, .500)));
}
`,J1=`
uniform sampler2D uBarkTile; uniform float uBarkOn, uBarkDusk; float barkSun = 0.; vec2 barkAt = vec2(0.);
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
  vec3 light = mix(mix(vec3(.200, .100, .058), vec3(.345, .198, .096), smoothstep(.22, .48, tone)), vec3(.470, .300, .156), smoothstep(.52, .78, tone)); light = mix(light, vec3(.565, .392, .218), high) * (1. - .16 * flood);
  shade += vec3(.004, .040, -.010) * (1. - smoothstep(1.2, 2.6, p.y)) * (1. - own);
  vec3 c = mix(shade, light, in_); float deep = s.b * mix(1., smoothstep(.40, .75, s.b), .8 * flood);
  c = mix(c, mix(vec3(.030, .018, .034), vec3(.066, .030, .030), in_), .94 * deep); barkSun = in_ * (1. - .75 * deep);
  return vec4(c, deep);
}
`,xl={side:[-.921,.391],dusk:{dark:[.125,.078,.076],middle:[.36,.212,.186],lit:[.8,.4,.37],grass:[.085,.12,.06],edge:[.392,.162,.195],quiet:[.275,.117,.162]},night:{dark:[.072,.052,.06],middle:[.16,.118,.118],lit:[.66,.5,.57],grass:[.04,.075,.04],edge:[.205,.314,.418],quiet:[.125,.2,.28]}},Y1={far:[.4,.34,.42],near:[.66,.5,.57]},Do=e=>e.toFixed(3),Qo=e=>`vec3(${e.map(t=>t.toFixed(3))})`,La=e=>`mix(${Qo(xl.dusk[e])}, ${Qo(xl.night[e])}, night)`,Aa={toward:2.92,half:.8,near:3.22},eu=`
uniform float uBarkHour; vec3 barkEdge = vec3(0.); float barkShine = 0.;
vec4 moonHash(vec2 p) { return fract(sin(vec4(dot(p, vec2(127.1, 311.7)), dot(p, vec2(269.5, 183.3)), dot(p, vec2(419.2, 371.9)), dot(p, vec2(77.3, 157.1)))) * 43758.5453); }
float moonSway(vec2 p, vec2 n, float seed) { vec2 i = floor(p), f = fract(p); f = f * f * f * (f * (f * 6. - 15.) + 10.); return mix(mix(moonHash(mod(i, n) + seed).x, moonHash(mod(i + vec2(1., 0.), n) + seed).x, f.x), mix(moonHash(mod(i + vec2(0., 1.), n) + seed).x, moonHash(mod(i + 1., n) + seed).x, f.x), f.y) - .5; }
vec2 moonStrokes(float r, float one) {
  vec2 w = barkAt + vec2(.115, 0.) * moonSway(barkAt * vec2(2., 3.), vec2(2., 3.), 301.) + vec2(.052, .012) * moonSway(barkAt * vec2(5., 8.), vec2(5., 8.), 307.), n = vec2(7., 3.), q = w * n, c = floor(vec2(q.x - .5, q.y)), got = vec2(0.);
  for (int j = -1; j <= 1; j++) for (int i = 0; i <= 1; i++) {
    vec2 o = c + vec2(float(i), float(j)); vec4 h = moonHash(mod(o, n) + 341.); vec2 at_ = o + .5 + (h.xy - .5) * vec2(.72, .95), to = q - at_;
    float there = mod(3.14159 * (at_.x / 7. - .0245 * at_.y), 6.28318); if (abs(there - ${Do(Aa.toward)}) > ${Do(Aa.half)} || abs(to.y) > .643 || abs(to.x) > .30) continue;
    vec4 k = moonHash(mod(o, vec2(14., 97.)) + 577.); if (k.z > .92) continue;
    float a = to.y * .7 / mix(.20, .45, k.x), across = abs(to.x * .4488 * r + .012 * sin(to.y * 4. + 6. * k.y)), wide = mix(.006, .015, k.w) * max(0., 1. - a * a), on_ = clamp((wide - across) / one + .5, 0., 1.) * min(1., 2. * wide / one);
    if (on_ > got.x) got = vec2(on_, smoothstep(${Do(Aa.near)}, ${Do(Aa.near+.06)}, there)); }
  return got;
}
vec4 barkEve(vec3 p, vec3 px, vec3 py, vec3 n, vec3 look, vec3 key, vec3 q, vec4 stroke, float own) {
  float night = smoothstep(.31, .42, uBarkHour) * (1. - smoothstep(.66, .74, uBarkHour)), one = length(abs(px) + abs(py)), w = clamp(9. * one, .012, .20);
  vec2 R, k = normalize(key.xz), side = vec2(${xl.side.map(Do)}); float r, out_; vec4 s = barkTile(p, px, py, n, own, R, r, out_); s = mix(vec4(.5, .5, 0., 0.), s, uBarkOn);
  vec2 round_ = own > .5 ? normalize(n.xz + 1e-4) : normalize(mix(R, n.xz, .42)); vec3 t = q + vec3(.10, 0., .06) * q.y;
  float long_ = mossNoise(t * vec3(8.5, .62, 8.5) + 5.), pull = mossNoise(t * vec3(11., .50, 11.) + 23.), torn = .20 * (s.r - .5) + .16 * (s.g - .5);
  float lie = dot(round_, side) + .60 * (long_ - .5) + .36 * (s.r - .5) + .18 * (s.g - .5), dark = 1. - smoothstep(.46 - w, .46 + w, lie);

  float sunk = (1. - own) * max(1. - smoothstep(1.28, 1.78, p.y + .22 * (long_ - .5)), .9 * smoothstep(.80, 1.45, r));
  float laid_ = night < 1. ? mossNoise(t * vec3(25., 1.0, 25.) + 53.) + .22 * (s.g - .5) + .34 * (s.r - .5) : 0., need = mix(.84, .53, smoothstep(.42, 1.06, lie)) + .06 - .10 * smoothstep(1.9, 2.8, p.y) + .30 * sunk, lit = (1. - night) * (1. - dark) * smoothstep(need - .5 * w, need + .5 * w, laid_) * (1. - smoothstep(.1, .4, s.b));
  vec3 c = mix(${La("middle")} * mix(.72, 1.22, smoothstep(.44 - w, .44 + w, s.r)), ${La("dark")}, dark);

  float up = smoothstep(.60 - w, .60 + w, pull + torn), down = 1. - smoothstep(.40 - w, .40 + w, pull + torn);
  c *= 1. + (.22 + .24 * dark) * up - .30 * down + (.16 + .50 * dark) * (s.r - .5) + .26 * (s.g - .5); c = mix(c, ${La("lit")} * (1. + .22 * (s.g - .5)), lit);
  if (night > 0. && own < .5 && out_ < 1. && dot(R, vec2(${Do(Math.cos(Aa.toward))}, ${Do(Math.sin(Aa.toward))})) > .42) { vec2 m = moonStrokes(r, one); c = mix(c, mix(${Qo(Y1.far)}, ${Qo(Y1.near)}, m.y) * (1. + .16 * (s.g - .5)), m.x * night * (1. - out_) * (1. - .75 * smoothstep(.3, .7, s.b)) * uBarkOn); }

  float some = smoothstep(.44, .56, mossNoise(q * vec3(3.3, .75, 3.3) + 41.)), ends = 1. - smoothstep(.36, .44, pull);
  c *= 1. - .70 * s.b * max(ends, mix(.42, some, dark));

  float turn_ = .21 * (1. - night), over = abs(dot(n, look)); vec2 across = normalize(vec2(-look.z, look.x) + 1e-4), at_ = vec2(k.x - turn_ * k.y, k.y + turn_ * k.x); float hand = dot(across, at_), way = smoothstep(.04, .20, abs(hand)) * mix(smoothstep(.50, .74, dot(R, across) * sign(hand)), smoothstep(-.1, .2, dot(n.xz, at_)), out_);
  float in_ = max(mix(.22, .11, out_) * (1. - sqrt(max(0., 1. - over * over))), mix(.20, .40, out_) * over * one / max(fwidth(over), 1e-5)), dab = mossNoise(vec3(q.x * 1.5, q.y * 4.2, q.z * 1.5) + 77.) + .30 * (s.g - .5) + .22 * (s.r - .5);
  float wide = mix(.060, .030, out_) * smoothstep(.32, .54, dab) * way, e = smoothstep(.002, .008, wide) * (1. - smoothstep(wide - .7 * one - .002, wide + .7 * one + .002, in_)) * (1. - smoothstep(.15, .45, s.b));
  c = mix(c, ${La("grass")} * (.75 + .5 * s.g), sunk * mix(.50, .72, night)); e *= 1. - night;
  barkEdge = mix(${La("quiet")}, ${La("edge")}, smoothstep(1.70, 2.05, p.y));
  return vec4(c, e);
}
`,bn={from:[.055,.114],to:[.88,.93],side:[-.866,.5],dark:[.17,.098,.14],middle:[.265,.125,.078],gold:[.415,.285,.165],green:[.15,.165,.03]},tu=`
float barkLowSun() { return smoothstep(${bn.from.map(Do)}, uBarkHour) * (1. - smoothstep(${bn.to.map(Do)}, uBarkHour)); }
vec3 barkLow(vec3 p, vec3 px, vec3 py, vec3 n, vec3 q, float seen, float own) {
  vec2 R; float r, out_, a_, one = length(abs(px) + abs(py)), w = clamp(9. * one, .012, .20); vec4 s = mix(vec4(.5, .5, 0., 0.), barkTile(p, px, py, n, own, R, r, out_), uBarkOn);
  vec2 round_ = own > .5 ? normalize(n.xz + 1e-4) : normalize(mix(R, n.xz, .42)); vec3 t = q + vec3(.10, 0., .06) * q.y;
  float long_ = mossNoise(t * vec3(8.5, .62, 8.5) + 5.), pull = mossNoise(t * vec3(11., .50, 11.) + 23.), torn = .20 * (s.r - .5) + .16 * (s.g - .5);
  float lie = dot(round_, vec2(${bn.side.map(Do)})) + .80 * (long_ - .5) + .36 * (s.r - .5) + .18 * (s.g - .5) - 1.4 * (1. - smoothstep(.25, .70, seen)), dark = 1. - smoothstep(.42 - w, .42 + w, lie), lit = smoothstep(.80 - w, .80 + w, lie);
  vec3 c = mix(mix(${Qo(bn.middle)}, ${Qo(bn.gold)}, lit), ${Qo(bn.dark)}, dark);
  float up = smoothstep(.60 - w, .60 + w, pull + torn), down = 1. - smoothstep(.40 - w, .40 + w, pull + torn);
  c *= 1. + (.26 + .22 * dark) * up - (.28 + .10 * dark) * down + (.44 + .36 * dark) * (s.r - .5) + (.24 + .12 * dark) * (s.g - .5);
  float ridge = abs(mossNoise(t * vec3(13., .55, 13.) + 61.) + .10 * (s.g - .5) - .5), wide = .034 * smoothstep(.28, .62, 1. - long_ + .5 * (s.r - .5)), v = clamp(5. * one, .006, .10);
  c *= 1. - .52 * (1. - smoothstep(wide - v, wide + v, ridge)) * smoothstep(.0, .02, wide);
  float some = smoothstep(.50, .60, mossNoise(q * vec3(4., 1.1, 4.) + 41.)), knot = s.b * max(some, .75 * dark), lip = 0.; vec2 b_;
  if (some * s.a > .04 && s.b < .9 && dark < .9) lip = uBarkOn * some * max(0., barkTile(p + vec3(0., .020, 0.), px, py, n, own, b_, a_, a_).b - s.b);
  c *= 1. - .68 * knot; c = mix(c, c * 1.5 + ${Qo(bn.gold.map(e=>e*.12))}, lip * (1. - .5 * dark));
  return mix(c, ${Qo(bn.green)} * (.45 + .75 * lit + .3 * (s.r - .5)), .55 * (1. - own) * (1. - smoothstep(1.30, 1.64, p.y + .16 * (s.r - .5))));
}
`;var pr={tile:{value:null},on:{value:0}},j2=`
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
`,K2=`
vec4 at(ivec2 p) { ivec2 n = textureSize(uFrom, 0); return texelFetch(uFrom, (p + n) % n, 0); }
float up(ivec2 p) { vec4 a = at(p); return (a.r + a.g / 255.) * 5.; }
vec4 paint(vec2 uv) {
  ivec2 p = ivec2(gl_FragCoord.xy), i = ivec2(2, 0); float m = 4. * 3. / float(textureSize(uFrom, 0).x); vec4 a = at(p);
  return vec4(clamp(.5 + .5 * .008 * vec2(up(p + i) - up(p - i), up(p + i.yx) - up(p - i.yx)) / m, 0., 1.), a.b, a.a);
}
`;async function ou(e,t){let n=lr(e,j2,t,"coat-height");await e.compileAsync(n.scene,n.camera);let o=n.paint(!1),a=lr(e,K2,t,"trowel",o.texture);await e.compileAsync(a.scene,a.camera),pr.tile.value=a.paint().texture,o.dispose(),pr.on.value=1}function nu(e,t,n=0){let o=new Int32Array(t*t),a=o.length,s=0,r=0,c=0;for(;c<a;){for(;r<24;)s|=(e[n++]|0)<<24-r,r+=8;let m=s>>>28,h=c+16<a?c+16:a;for(s<<=4,r-=4;c<h;c++){let d=0,l;for(;r<24;)s|=(e[n++]|0)<<24-r,r+=8;for(;(l=Math.clz32(~s))>=r;)for(d+=r,s=r=0;r<24;)s|=(e[n++]|0)<<24-r,r+=8;for(d+=l,s=s<<l<<1,r-=l+1;r<24;)s|=(e[n++]|0)<<24-r,r+=8;let f=m?d<<m|s>>>32-m:d;s<<=m,r-=m;let i=c%t;o[c]=(f&1?-(f+1>>1):f>>1)+(c<t?i?o[c-1]:0:i?o[c-1]+o[c-t]-o[c-t-1]:o[c-t])}}return o}function au(e){let t=new DataView(e).getUint32(0,!0),n=JSON.parse(new TextDecoder().decode(new Uint8Array(e,4,t)).trimEnd()),o=new Uint8Array(e,4+t),a=nu(o,n.island.N),s=nu(o,n.ground.N,n.island.bytes),r=({N:c,x0:m,z0:h,cw:d,ch:l},f)=>{let i=new Float32Array(a.length);for(let u=0;u<i.length;u++)i[u]=(a[u]+(f?f[u]:0))/n.scale;return{N:c,x0:m,z0:h,cw:d,ch:l,h:i}};return{island:r(n.island),ground:r(n.ground,s),profile:n.profile}}function ru(e){let t=e?.polygon;if(!Array.isArray(t)||t.length<3||t.length>32||!t.every(n=>Array.isArray(n)&&n.length===2&&n.every(Number.isFinite))||!Array.isArray(e.center)||e.center.length!==2||!e.center.every(Number.isFinite))throw new Error("Invalid boat waterline");if(!X2(e.center,t)||t.some(n=>Math.hypot(n[0]-e.center[0],n[1]-e.center[1])>2))throw new Error("Boat waterline exceeds shader bounds or has invalid winding");return e}function X2(e,t){return t.every((n,o)=>{let a=t[(o+1)%t.length];return(a[0]-n[0])*(e[1]-n[1])-(a[1]-n[1])*(e[0]-n[0])>=-1e-7})}var su=`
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
`;var lu=e=>e.extensions.has("WEBGL_compressed_texture_etc")&&!e.extensions.has("EXT_texture_compression_bptc");function iu(e){let t=new Uint8Array(e),n=new DataView(e),o=L=>n.getUint32(L,!0),a=o(48),s=o(64);if(o(12)||o(44)!==1||t[a+12]!==163||n.getUint16(a+10,!0)!==40||o(32)>1||o(36)!==1)throw new Error("not an opaque ETC1S picture");let r=o(20),c=o(24),m=o(40),h=0,d=0,l=0,f=0,i=(L,P)=>{h=L,d=L+P,l=f=0},u=L=>{for(;f<L;)l|=(h<d?t[h++]:0)<<f,f+=8;let P=l&(1<<L)-1;return l>>>=L,f-=L,P},y=L=>{for(;f<16;)l|=(h<d?t[h++]:0)<<f,f+=8;let P=L.of[l&L.mask],F=P>>>16;return l>>>=F,f-=F,P&65535},v=L=>{let P=0,F=0,H;do H=u(L+1),P|=(H&(1<<L)-1)<<F,F+=L;while(H>>L);return P},_=L=>{let P=Math.max(1,...L),F=new Uint32Array(1<<P),H=new Uint32Array(18),I=new Uint32Array(18);for(let W of L)W&&H[W]++;for(let W=1;W<17;W++)I[W+1]=I[W]+H[W]<<1;return L.forEach((W,R)=>{if(!W)return;let B=I[W]++,q=0;for(let C=0;C<W;C++)q=q<<1|B&1,B>>=1;for(;q<F.length;q+=1<<W)F[q]=W<<16|R}),{of:F,mask:F.length-1}},w=()=>{let L=u(14);if(!L)return null;let P=new Array(21).fill(0),F=[17,18,19,20,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15,16],H=u(5);for(let R=0;R<H;R++)P[F[R]]=u(3);let I=_(P),W=new Array(L).fill(0);for(let R=0;R<L;){let B=y(I);if(B<17)W[R++]=B;else if(B===17)R+=u(3)+3;else if(B===18)R+=u(7)+11;else{let q=B===19?u(2)+3:u(7)+7,C=W[R-1];for(;q-- >0;)W[R++]=C}}return _(W)},x=n.getUint16(s,!0),g=n.getUint16(s+2,!0),b=[o(s+4),o(s+8),o(s+12)],S=s+20+20*m,k=new Uint32Array(x),z=new Uint32Array(g);i(S,b[0]);{let L=[w(),w(),w()],P=w(),F=u(1),H=[16,16,16],I=0;for(let W=0;W<x;W++){I=I+y(P)&7;for(let R=0;R<(F?1:3);R++)H[R]=H[R]+y(L[H[R]<=9?0:H[R]<=21?1:2])&31;F&&(H[1]=H[2]=H[0]),k[W]=(H[0]<<3|H[1]<<11|H[2]<<19|(I<<5|I<<2|3)<<24)>>>0}}i(S+b[0],b[1]);{if(u(2))throw new Error("a shared palette");let L=u(1),P=L?null:w(),F=[0,0,0,0],H=[3,2,0,1];for(let I=0;I<g;I++){let W=0;for(let R=0;R<4;R++){let B=F[R]=L||!I?u(8):y(P)^F[R];for(let q=0;q<4;q++){let C=H[B>>2*q&3],j=4*q+R,U=j&7,oe=j>>3;W|=(C&1)<<8*(3-oe)+U|C>>1<<8*(1-oe)+U}}z[I]=W>>>0}}i(S+b[0]+b[1],b[2]);let p=w(),E=w(),M=w(),T=w(),A=u(13),D=[];for(let L=0;L<m;L++){let P=Math.max(1,r>>L),F=Math.max(1,c>>L),H=P+3>>2,I=F+3>>2,W=new Uint32Array(2*H*I),R=new Uint32Array(A),B=s+20+20*L,q=A>>1,C=0,j=0,U=0,oe=0,re=0,J=new Uint16Array(H),Q=new Uint8Array(H+1);i(o(80+24*L)+o(B+4),o(B+8));for(let se=0,ue=0;se<I;se++){let ae=0;for(let ge=0;ge<H;ge++){ge&1||(se&1?j=Q[ge]:(oe?(oe--,j=U):(j=y(p),j===256?(oe=v(4)+2,j=U):U=j),Q[ge]=j>>4));let Z=j&3,ee=J[ge];j>>=2,Z===1?re=ee:Z===2?re=ae:Z===3&&(re+=y(E),re>=x&&(re-=x)),ae=ee,J[ge]=re;let V;if(C)C--,V=g;else if(V=y(M),V===g+A){let O=y(T);C=(O===63?v(7):O)+2,V=g}if(V>=g){let O=V-g;V=R[O],O&&(R[O]=R[O>>1],R[O>>1]=V)}else R[q++]=V,q===A&&(q=A>>1);W[ue++]=k[re],W[ue++]=z[V]}}D.push({data:new Uint8Array(W.buffer),width:P,height:F})}return{width:r,height:c,levels:D,srgb:t[a+13]===1&&t[a+14]===2}}var Bs=class{#e=null;#t="";#o=[];#n=typeof Worker>"u";#a(t){return this.#n?new Promise(n=>n(iu(t))):(this.#e||(this.#t=URL.createObjectURL(new Blob([`const etcOf=${iu.toString()};onmessage=({data})=>{try{const p=etcOf(data);postMessage(p,p.levels.map((l)=>l.data.buffer))}catch(e){postMessage({wrong:e.message})}}`],{type:"text/javascript"})),this.#e=new Worker(this.#t),this.#e.onmessage=({data:n})=>{let[o,a]=this.#o.shift();n.wrong?a(new Error(n.wrong)):o(n)},this.#e.onerror=n=>{for(let[,o]of this.#o.splice(0))o(new Error(n.message||"the pictures' worker stopped"))}),new Promise((n,o)=>{this.#o.push([n,o]),this.#e.postMessage(t,[t])}))}async _createTexture(t){let{width:n,height:o,levels:a,srgb:s}=await this.#a(t),r=new Cc(a,n,o,kc,ha);return r.minFilter=a.length>1?pa:Yt,r.magFilter=Yt,r.generateMipmaps=!1,r.needsUpdate=!0,r.colorSpace=s?Ro:zc,r}load(t,n,o,a){fetch(t).then(s=>{if(!s.ok)throw new Error(t+" "+s.status);return s.arrayBuffer()}).then(s=>this._createTexture(s)).then(s=>n?.(s)).catch(s=>a?.(s))}dispose(){this.#e?.terminate(),this.#t&&URL.revokeObjectURL(this.#t),this.#e=null,this.#t="";for(let[,t]of this.#o.splice(0))t(new Error("let go"))}};var Sn=.02,Da=9.8,cu=new X(.84,.24,.485).normalize(),Y2=`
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
  }`,Q2=`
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
  }`,fu=`
  float h3(vec3 p) { p = fract(p * .1031); p += dot(p, p.zyx + 31.32); return fract((p.x + p.y) * p.z); }
  float vn3(vec3 p) { vec3 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f);
    return mix(mix(mix(h3(i), h3(i + vec3(1, 0, 0)), f.x), mix(h3(i + vec3(0, 1, 0)), h3(i + vec3(1, 1, 0)), f.x), f.y),
               mix(mix(h3(i + vec3(0, 0, 1)), h3(i + vec3(1, 0, 1)), f.x), mix(h3(i + vec3(0, 1, 1)), h3(i + vec3(1, 1, 1)), f.x), f.y), f.z); }
  float fbm3(vec3 p) { return .55 * vn3(p) + .30 * vn3(p * 2.03 + 7.1) + .15 * vn3(p * 4.11 + 3.3); }`,uu=11,Z2=`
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
    float a = (id + .85 * h1(id)) * 6.2831853 / ${uu.toFixed(1)}, big = h1(id + 20.), V = sqrt(19.6 * uH * mix(.22, 1.15, big * big)), lean = mix(.20, .52, h1(id + 40.)), T = .05 + .07 * h1(id + 60.), late = (1. - v) * min(uS, T), s = uS - late, k = 1. - .72 * late / T;
    vO = vec3(cos(a), 0., sin(a)); float out_ = lean * (.35 + 1.15 * v * v); vec3 go = (vO * out_ + vec3(-vO.z, 0., vO.x) * (h1(id + 80.) - .5) * .5 * v + vec3(0., 1., 0.)) * V * k; p = vO * uR1 * .8 + go * s - vec3(0., 4.9 * s * s, 0.);
    vec4 w = modelViewMatrix * vec4(p, 1.); vec3 run = mat3(modelViewMatrix) * (go - vec3(0., 9.8 * s, 0.) + vO * .001); vec2 n = normalize(vec2(run.y, -run.x) + 1e-5);
    float wide = (.016 + .020 * big) * mix(1., .16, pow(v, .55)) * (1. - .5 * smoothstep(.08, .40, uS)) * (1. + 1.3 * smoothstep(.84, .93, v)) * (1. - smoothstep(.93, 1., v)) * smoothstep(0., .03, uS), least = .8 * uPx * -w.z; vPix = min(1., wide / least); w.xy += n * position.x * max(wide, least);
    vC = vec4(position.x, v, id, p.y); gl_Position = projectionMatrix * w;
  }`,J2=`
  uniform float uS, uSeed; uniform vec3 uSun;
  varying vec4 vC; varying vec3 vO; varying float vPix;
  ${fu}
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
  }`;function ev(){let e=[],t=[],n=(a,s,r)=>{let c=e.length/3;for(let m=0;m<=s;m++)for(let h=0;h<=a;h++)e.push(h/a*2-1,m/s,r);for(let m=0;m<s;m++)for(let h=0;h<a;h++){let d=c+m*(a+1)+h;t.push(d,d+1,d+a+1,d+1,d+a+2,d+a+1)}};n(40,2,-1);for(let a=0;a<uu;a++)n(2,14,a);let o=new Ue;return o.setAttribute("position",new ut(e,3)),o.setIndex(t),o}var tv=`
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
  }`,ov=`
  varying vec2 vQ; varying float vA;
  void main() {
    float d = length(vec2(vQ.x, vQ.y * .9));
    float a = (1. - smoothstep(.55, 1., d)) * vA * .9;
    if (a < .03) discard;
    gl_FragColor = vec4(mix(vec3(.20,.38,.48), vec3(.92,.84,.66), step(-.05, vQ.y + .5 * vQ.x)), a);
    #include <colorspace_fragment>
  }`,nv=`
  uniform float uAge, uOpacity, uDay; varying vec2 vUv;
  void main() { float d = length(vUv - .5) * 2.; float a = (1. - smoothstep(.2, 1., d)) * uOpacity * uDay * (1. - uAge) * min(1., uAge * 8.);
    if (a < .01) discard; gl_FragColor = vec4(.93, .95, .97, a);
    #include <colorspace_fragment>
  }`,av=`
  varying vec3 vW; varying vec2 vQ;
  void main() { vQ = position.xz * 2.; vec4 w = modelMatrix * vec4(position, 1.); vW = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }`,rv=`
  uniform float uAge, uSeed, uOpacity; uniform vec3 uC;
  varying vec3 vW; varying vec2 vQ;
  ${fu}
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
  }`;function du({scene:e,camera:t,rand:n=Math.random}){let o=(V,O)=>V+(O-V)*n(),a=0,s=[0,1,2].map(()=>{let V={uPhase:{value:0},uAmp:{value:.05},uFlex:{value:0},uSun:{value:cu},uSea:{value:Sn},uWet:{value:1}},O=new Ae(new Ue,new et({uniforms:V,vertexShader:Y2,fragmentShader:Q2,side:Ze,fog:!1}));return O.visible=!1,O.frustumCulled=!1,e.add(O),{mesh:O,u:V,leap:null}}),r=s[0].mesh,c=!1;function m(V){for(let O of s)O.mesh.geometry=V;c=!0}let h=ev(),d={value:.001},l=Array.from({length:6},()=>{let V={uS:{value:0},uR0:{value:.1},uR1:{value:.3},uH:{value:.3},uSeed:{value:0},uSun:{value:cu},uPx:d},O=new Ae(h,new et({uniforms:V,vertexShader:Z2,fragmentShader:J2,transparent:!0,depthWrite:!1,side:Ze,fog:!1}));return O.visible=!1,O.frustumCulled=!1,e.add(O),{mesh:O,u:V,t0:-1e9,life:1}}),f=new cs(.5,40).rotateX(-Math.PI/2),i=Array.from({length:6},()=>{let V={uAge:{value:0},uSeed:{value:0},uOpacity:{value:1},uC:{value:new X}},O=new Ae(f,new et({uniforms:V,vertexShader:av,fragmentShader:rv,transparent:!0,depthWrite:!1,fog:!1}));return O.visible=!1,O.frustumCulled=!1,O.renderOrder=-1,e.add(O),{mesh:O,u:V,t0:-1e9,life:1,r:.5}}),u=new Qt(1,1),y={value:1},v=Array.from({length:8},()=>{let V={uAge:{value:0},uOpacity:{value:.2},uDay:y},O=new Ae(u,new et({uniforms:V,vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }",fragmentShader:nv,transparent:!0,depthWrite:!1,fog:!1}));return O.visible=!1,O.frustumCulled=!1,e.add(O),{mesh:O,u:V,t0:-1e9,life:1.3,p:new X,size:.4}}),_=160,w=new Ue,x=new Float32Array(_*12),g=[];for(let V=0;V<_;V++){x.set([-1,-1,0,1,-1,0,1,1,0,-1,1,0],V*12);let O=V*4;g.push(O,O+1,O+2,O,O+2,O+3)}w.setAttribute("position",new be(x,3)),w.setIndex(g),w.userData.dynamic=!0;let b=new be(new Float32Array(_*12),3),S=new be(new Float32Array(_*12),3),k=new be(new Float32Array(_*4).fill(-1e9),1),z=new be(new Float32Array(_*4),1);w.setAttribute("aP0",b),w.setAttribute("aV0",S),w.setAttribute("aT0",k),w.setAttribute("aSize",z);let p={uT:{value:0},uPx:d,uSea:{value:Sn}},E=new Ae(w,new et({uniforms:p,vertexShader:tv,fragmentShader:ov,transparent:!0,depthWrite:!1,side:Ze,fog:!1}));E.frustumCulled=!1,E.visible=!1,e.add(E);let M=0,T=-1;function A(V,O,Y,fe=a){let ie=M;M=(M+1)%_;for(let ne=ie*4;ne<ie*4+4;ne++)b.setXYZ(ne,V.x,V.y,V.z),S.setXYZ(ne,O.x,O.y,O.z),k.setX(ne,fe),z.setX(ne,Y);b.needsUpdate=S.needsUpdate=k.needsUpdate=z.needsUpdate=!0,T=Math.max(T,fe+1.7)}let D=null,L=0,P=[-1e9,-1e9,-1e9,-1e9];function F(V){D=V}let H=V=>V.reduce((O,Y)=>a-Y.t0>Y.life?Y:a-O.t0>a-Y.t0?O:Y,V[0]),I=new X,W=new X;function R(V,O,Y,fe,ie=0){let ne=Y?1+.6*ie:.45,K=Y?.8:.5,te=H(l);te.t0=a,te.life=K,te.mesh.position.set(V,Sn-.01,O),te.mesh.visible=!0,te.u.uR0.value=Y?.08:.04,te.u.uR1.value=Y?.15*ne:.08,te.u.uH.value=Y?o(.29,.38)*ne:o(.17,.24),te.u.uSeed.value=n();let le=H(i);le.t0=a+(Y?.13:.07),le.life=Y?3.2:2,le.r=Y?.55*ne:.3,le.mesh.position.set(V,Sn+.004,O),le.u.uSeed.value=n(),le.u.uC.value.set(V,Sn,O);let Se=Math.round(Y?o(22,34)*Math.min(ne,1.4):o(8,12)),we=te.u.uR1.value;for(let Ee=0;Ee<Se;Ee++){let _e=o(0,Math.PI*2),Te=o(55,80)*Math.PI/180,ye=Y?o(1.5,3):o(1.1,2.2);I.set(V+Math.cos(_e)*we*.8,Sn+o(.02,.12),O+Math.sin(_e)*we*.8),W.set(Math.cos(_e)*Math.cos(Te)*ye+fe.x*.15,Math.sin(Te)*ye,Math.sin(_e)*Math.cos(Te)*ye+fe.z*.15),A(I,W,o(.015,.03),a+(Y?.06:0)+o(0,.05))}if(Y){let Ee=H(v);Ee.t0=a,Ee.life=o(.7,1),Ee.size=o(.35,.5)*ne,Ee.p.set(V,Sn+o(.1,.2),O),Ee.u.uOpacity.value=o(.03,.05)}if(D){let Ee=L;L=(L+1)%4,D[Ee].set(V,O,0,Y?1:.6),P[Ee]=a}}let B=new ht,q=new ht,C=new Re,j=new X(0,1,0),U=new X(0,0,1),oe=new X,re=new X,J=new X;function Q(V,O,Y=o(0,Math.PI*2)){let fe=c&&s.find(De=>!De.leap);if(!fe)return!1;let ie=o(.5,.66),ne=o(.4,.75),K=.55*ie,te=ne+K,le=Math.sqrt(2*te/Da),Se=2*le,we=Da*le,Ee=o(1.7,2.6),_e=Ee/Se,Te=(we-Math.sqrt(we*we-2*Da*K))/Da,ye=n()<.55?o(.6,1):o(0,.3);return fe.leap={t0:a,L:ie,dur:Se,vy:we,vh:_e,dir:new X(Math.cos(Y),0,Math.sin(Y)),x0:V,z0:O,depth:K,tOut:Te,tIn:Se-Te,roll:(n()<.5?-1:1)*(.15+.75*ye),slap:ye,kick:n()<.5?-1:1,phase:o(0,6.28),crossed:0},fe.mesh.scale.setScalar(ie),fe.mesh.visible=!0,!0}let se=[];function ue(V){if(!c)return!1;let O=a,Y=o(0,Math.PI*2),fe=null;for(let ie of V){let ne=ie===fe;fe=ie,ne||(Y=o(0,Math.PI*2)),se.push({at:O,x:ie.x+(ne?o(-1.6,1.6):0),z:ie.z+(ne?o(-1.6,1.6):0),a:Y+o(-.5,.5)}),O+=ne?o(.25,1.1):o(.4,2.2)}return!0}function ae(V,O,Y){return Y.set(V.x0+V.dir.x*V.vh*O,Sn-V.depth+V.vy*O-.5*Da*O*O,V.z0+V.dir.z*V.vh*O)}function ge(V,O){let Y=V.leap,fe=a-Y.t0,ie=V.u;if(fe>Y.dur+.25){V.leap=null,V.mesh.visible=!1;return}ae(Y,fe,V.mesh.position);let ne=Math.max(0,fe-.05);re.set(Y.dir.x*Y.vh,Y.vy-Da*ne,Y.dir.z*Y.vh),C.lookAt(re,oe,j),B.setFromRotationMatrix(C);let K=Math.min(1,Math.max(0,(fe-Y.tOut)/Math.max(Y.tIn-Y.tOut,.01)));B.multiply(q.setFromAxisAngle(U,Y.roll*(K*K*(3-2*K)))),V.mesh.quaternion.copy(B);let te=fe-Y.tOut,le=fe<Y.tOut?1:Math.exp(-Math.max(0,te)/.12);Y.phase+=O*(fe<Y.tOut?8:5)*6.2832,ie.uPhase.value=Y.phase,ie.uAmp.value=.1*le+.012,ie.uFlex.value=Y.kick*.5*(.15*Z(.55,.95,K)-.1*Math.exp(-Math.max(0,te)/.1)*(fe>Y.tOut?1:0)),te>0&&te<.22&&n()<Math.min(1,O*50)&&(V.mesh.localToWorld(J.set(0,0,-.42)),A(J,re.clone().multiplyScalar(.5).add(W.set(o(-.4,.4),o(-.2,.5),o(-.4,.4))),o(.025,.045))),Y.crossed===0&&fe>=Y.tOut&&(Y.crossed=1,ae(Y,Y.tOut,I),R(I.x,I.z,!1,re)),Y.crossed===1&&fe>=Y.tIn&&(Y.crossed=2,ae(Y,Y.tIn,I),R(I.x,I.z,!0,re,Y.slap))}function Z(V,O,Y){let fe=Math.min(1,Math.max(0,(Y-V)/(O-V)));return fe*fe*(3-2*fe)}function ee(V){a+=V;for(let O=se.length-1;O>=0;O--)if(a>=se[O].at){let Y=se.splice(O,1)[0];Q(Y.x,Y.z,Y.a)}for(let O of s)O.leap&&ge(O,V);for(let O of l){let Y=(a-O.t0)/O.life;O.mesh.visible=Y>=0&&Y<=1,O.mesh.visible&&(O.u.uS.value=a-O.t0)}for(let O of i){let Y=(a-O.t0)/O.life;O.mesh.visible=Y>=0&&Y<=1,O.mesh.visible&&(O.u.uAge.value=Y,O.mesh.scale.setScalar(2*O.r*(.45+.55*(1-Math.pow(1-Math.min(1,Y*3),2)))))}for(let O of v){let Y=(a-O.t0)/O.life;O.mesh.visible=Y>=0&&Y<=1,O.mesh.visible&&(O.u.uAge.value=Y,O.mesh.position.copy(O.p).y+=.12*Y*O.life,O.mesh.quaternion.copy(t.quaternion),O.mesh.scale.setScalar(O.size*(.7+.6*Y)))}if(E.visible=a<T,p.uT.value=a,E.visible&&(d.value=2*Math.tan(t.fov*Math.PI/360)/(globalThis.innerHeight||720)),D)for(let O=0;O<4;O++){let Y=a-P[O];Y>4.5?D[O].w=0:D[O].z=Y}}return{fish:r,fishes:s.map(V=>V.mesh),setBody:m,setRipples:F,setDay(V){y.value=V},start:Q,school:ue,update:ee,splash:R,parts:{crowns:l,foams:i,mists:v,drops:E},get active(){return se.length>0||s.some(V=>V.leap)},get ready(){return c}}}var{sin:Ha,cos:hr,PI:Ba,min:Vn,max:$n,hypot:sv,abs:hu}=Math,gl=2*Ba,iv=(e,t,n)=>e+(t-e)*n,lv=.4,cv=.02,fv=1.15,uv=new Re;var Na=6,Wa=7,mu=[.9,1.02,1.08,1.04,.92,.66],dv=.088,pu={full:[0,3,1,4,0,2,5,Wa,Wa],light:[0,3,1,4,2,Wa,Wa]},mv=[[0,.045],[.25,.25],[.5,.435],[.75,.58],[.91,.64],[.985,.61],[.99,.52],[.955,.4],[.915,.27],[.87,.135],[.815,.02],[.755,-.045],[.5,-.05],[.25,-.035],[0,-.03]],pv=[[0,.02],[.25,.065],[.5,.065],[.67,.02],[.755,-.09],[.768,-.23],[.725,-.375],[.635,-.5],[.505,-.59],[.355,-.62],[.215,-.575],[.105,-.45],[.045,-.29],[0,-.11]],hv=(e,t)=>{let n=e.length-1,o=Vn(n-1e-6,$n(0,t*n)),a=Math.floor(o),s=o-a,r=c=>e[$n(0,Vn(n,c))];return[0,1].map(c=>{let m=r(a-1)[c],h=r(a)[c],d=r(a+1)[c],l=r(a+2)[c];return .5*(2*h+(d-m)*s+(2*m-5*h+4*d-l)*s*s+(3*h-m-3*d+l)*s*s*s)})};function vv(e,t,n){let o=hv(t?pv:mv,n),a=(c,m)=>$n(0,1-hu(n-c)/m),s=$n(0,Vn(1,(o[0]-.35)/.3)),r=1;return e===1&&(r+=t?.13*a(.5,.09):.1*a(.34,.07)-.05*a(.46,.12)),e>=2&&e<=4&&(r+=s*(t?.022*hr(n*gl*11)+(e===2?0:.1*a(.5,.06)):.016*hr(n*gl*14)+.055*a(.41,.05)-.045*a(.56,.1))),e===5&&(r-=t?.05:.03*a(.4,.2)),[o[0]*r,o[1]*r]}function xv(e){let t={pos:[],nor:[],part:[],ink:[],index:[]},n={pos:[],nor:[],part:[],ink:[],index:[]},o=(r,c,m,h,d)=>(r.pos.push(...c),r.nor.push(...m),r.part.push(...h),r.ink.push(...d),r.pos.length/3-1);e.forEach((r,c)=>{let m=c*7%10/10,h=(l,f)=>l.forEach(([i,u,y,v,_],w)=>{let x=l[$n(0,w-1)],g=l[Vn(l.length-1,w+1)],b=-(g[1]-x[1])/(hu(g[0]-x[0])+1e-6);for(let S=0;S<f;S++){let k=S/f*gl,z=sv(1,b),p=o(t,[u*hr(k),v+y*Ha(k),i],[hr(k)/z,Ha(k)/z,b/z],[c,0,m,r],_);if(w){let E=p-f,M=p-S+(S+1)%f;t.index.push(E,M-f,p,M-f,M,p)}}}),d=(l,f,i)=>l.forEach((u,y)=>{let v=o(t,[u[0]-f,u[1],u[2]],[0,1,0],[c,0,m,r],i);o(t,[u[0]+f,u[1]+f,u[2]],[0,1,0],[c,0,m,r],i),y&&t.index.push(v-2,v-1,v,v-1,v+1,v)});if(r<6){let l=dv*mu[r],f=[[.3,.28,.24],[.22,.2,.1],[.05,.036,.03],[.105,.042,.022],[.15,.075,.03],[.15,.165,.26]][r],i=f.map(y=>y*.42),u=mu[r];h([[-.03,3e-4,3e-4,0,i],[-.0285,.0026,.0024,0,i],[-.024,.0033,.003,0,i],[-.0205,.0024,.0024,0,i],[-.016,.0044,.0044,4e-4,f],[-.008,.0054,.0052,6e-4,f],[-.001,.004,.004,0,f],[.004,.0032,.0031,0,i],[.014,.0036,.0034,-4e-4,i],[.026,.0026,.0025,-.0012,i],[.035,4e-4,4e-4,-.002,i]].map(([y,v,_,w,x])=>[y*u,v*u,_*u,w*u,x]),8);for(let y of[-1,1]){d([[y*.0014,.002,-.0275],[y*.007,.006,-.0385],[y*.012,.0085,-.048]].map(v=>v.map(_=>_*u)),42e-5*u,[.1,.075,.055]),d([[y*.0118,.0084,-.0476],[y*.013,.009,-.05]].map(v=>v.map(_=>_*u)),.0011*u,[.16,.1,.05]);for(let v of[-.016,-.009,-.003])d([[y*.003,-.003,v],[y*.009,-.004,v-.003],[y*.012,-.013,v-.001]].map(_=>_.map(w=>w*u)),4e-4*u,[.08,.06,.045])}for(let y of[-1,1])for(let v of[1,0]){let w=[.34,.72,1],x=v?5e-4:-.0085,g=o(t,[y*.0028*u,.0016,x*u],[0,1,0],[c,y*(1+v),0,r],[0,0,0]),b=w.map(S=>Array.from({length:27},(k,z)=>{let[p,E]=vv(r,v,z/26).map(T=>T*S),M=.055*Ha(Vn(1,p)*Ba)+(v?0:.01);return o(t,[y*(.0028*u+p*l),.0016+M*l,x*u-E*l],[-y*.16*hr(Vn(1,p)*Ba),1,0],[c,y*(1+v),S,r],[p,E,z/26])}));for(let S=0;S<26;S++){t.index.push(g,b[0][S],b[0][S+1]);for(let k of[0,1])t.index.push(b[k][S],b[k+1][S],b[k][S+1],b[k][S+1],b[k+1][S],b[k+1][S+1])}}}else if(r===Na){let l=[.016,.014,.013],f=[.62,.37,.03],i=[.72,.68,.58];h([[-.018,3e-4,3e-4,-.001,l],[-.0172,.0034,.0032,-.001,l],[-.0135,.0043,.0042,-6e-4,l],[-.0112,.004,.004,0,f],[-.0085,.0068,.0066,8e-4,f],[-.0062,.0077,.0075,.001,l],[-.001,.0076,.0074,8e-4,l],[.0015,.0066,.0064,4e-4,f],[.004,.008,.0076,2e-4,f],[.0058,.0085,.0081,0,l],[.011,.0084,.0079,-8e-4,l],[.0128,.0078,.0074,-.0012,i],[.0168,.0052,.005,-.0024,i],[.019,4e-4,4e-4,-.0032,i]],10);for(let u of[-1,1]){d([[u*.0012,.0016,-.0168],[u*.0036,.0052,-.0205],[u*.0052,.0034,-.0238]],45e-5,l),[-.008,-.004,.001].forEach((y,v)=>d([[u*.0045,-.004,y],[u*.0085,-.0075,y+.001+.002*v],[u*.0075,-.0125,y+.003+.003*v]],v===2?.0013:7e-4,v===2?[.42,.22,.02]:l));for(let y of[0,1])a(c,u,y,y?.0125:.0185,y?.0052:.0068,[u*.0052,.0062,y?-.001:-.004],r,.28)}}else{let l=[.1,.3,.06],f=[.02,.2,.52],i=[.012,.022,.03],u=[.03,.16,.12],y=[[-.033,4e-4,4e-4,0,u],[-.032,.0048,.0036,0,u],[-.0285,.0062,.0046,0,u],[-.025,.005,.004,0,u],[-.0238,.0022,.0022,0,i],[-.0215,.0046,.0048,2e-4,l],[-.014,.0062,.0068,8e-4,l],[-.007,.0052,.0056,4e-4,l],[-.003,.0034,.0034,0,i]];for(let v=0;v<=18;v++){let _=v/18;y.push([_*.078,iv(.0032,.0021,_**.6)*(1+.22*$n(0,_-.8)*5),.0024,-.0016*Ha(_*Ba*.9)-.004*_*_,v%2?f:v%4?[.016,.11,.3]:i])}y.push([.08,3e-4,3e-4,-.004,i]),h(y,8);for(let v of[-1,1]){d([[v*.001,-.004,.078],[v*.0026,-.0042,.0865]],9e-4,i);for(let _ of[0,1])a(c,v,_,.064,_?.0185:.015,[v*.003,.0062,_?-.005:-.015],r,_?-.1:.1)}}});function a(r,c,m,h,d,l,f,i){let u=f===Na?7:12,y=-1;for(let v=0;v<=u;v++){let _=v/u,w=d*(f===Na?Ha(Ba*(.08+.88*_))**.7:Vn(1,.22+3.2*_)**.7*(1-$n(0,(_-.72)/.28)**2.2)**.5*(m?1-.25*_:.78+.22*_)),x=-i*h*_,g=[.38,-.62].map(b=>o(n,[l[0]+c*_*h,l[1]+.04*h*Ha(_*Ba),l[2]+x-b*w],[0,1,0],[r,c*(1+m),_,f],[_*h,b*w,b>0?0:1]));y>=0&&n.index.push(y,y+1,g[0],y+1,g[1],g[0]),y=g[0]}}let s=r=>{let c=new Ue;for(let[m,h,d]of[["position",3,r.pos],["normal",3,r.nor],["part",4,r.part],["ink",3,r.ink]])c.setAttribute(m,new ut(d,h));return c.setIndex(r.index),c.boundingSphere=new uo(new X,1e4),c};return{solid:s(t),clear:s(n)}}var gv=e=>`attribute vec4 part; attribute vec3 ink; uniform vec4 flyAt[${e}], flyHow[${e}]; uniform float flyClock, flyAll; varying vec4 vPart; varying vec3 vInk, vFace, vAt;
vec3 about(vec3 v, vec3 lean, float yaw) { float s = sin(lean.x), c = cos(lean.x); v = vec3(c * v.x - s * v.y, s * v.x + c * v.y, v.z); s = sin(lean.y); c = cos(lean.y); v = vec3(v.x, c * v.y - s * v.z, s * v.y + c * v.z); s = sin(yaw); c = cos(yaw); return vec3(c * v.x + s * v.z, v.y, c * v.z - s * v.x); }
void main() {
  int k = int(part.x + .5); vec4 a = flyAt[k], h = flyHow[k]; h.w *= flyAll; vec3 p = position, n = normal; vPart = part; vInk = ink;
  if (part.y != 0.) {
    float side = sign(part.y), hind = abs(part.y) - 1., up = h.z * (1. - .07 * hind), x = abs(p.x), root = .003, back = 0.;
    if (part.w > 5.5) { float bee = step(part.w, 6.5); up = mix(.10, .16 + mix(.34, .75, bee) * sin(flyClock * mix(47., 131., bee) + part.x * 2. + hind * mix(1.4, .4, bee)), h.z); back = bee * (1. - h.z) * 1.05; }
    float out_ = x - root, s = sin(back), c = cos(back), y0 = p.y, z = p.z; p.x = c * out_; p.z = z + s * out_; float t = sin(up), u = cos(up); x = p.x; p = vec3(side * (root + x * u - (y0 - .0016) * t), .0016 + x * t + (y0 - .0016) * u, p.z); x = abs(n.x) * sign(n.x * side); n = vec3(side * (x * u - n.y * t), x * t + n.y * u, n.z);
  }
  p = about(p * h.w, h.xyz, a.w) + a.xyz; vFace = about(n, h.xyz, a.w); vAt = p; vec4 e = viewMatrix * vec4(p, 1.); gl_Position = h.w < .01 ? vec4(2., 2., 2., 1.) : projectionMatrix * e;
}`,vu=`const vec3 SUN = vec3(.840, .242, .485);

vec3 daylight(vec3 n, float thin) { float d = dot(n, SUN), lit = max(smoothstep(-.02, .13, d), .74 * thin * smoothstep(.02, .20, -d)); return mix(vec3(.47, .52, .70), vec3(1.25, 1.12, .91), lit) * (.93 + .07 * n.y); }`,wv=`float wpSpot(vec2 q, vec2 at, vec2 r, float px) { float d = length((q - at) / r); return 1. - smoothstep(1. - px / r.x, 1. + px / r.x, d); }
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
}`,yv=`varying vec4 vPart; varying vec3 vInk, vFace, vAt; ${vu}
${wv}
void main() { vec3 n = normalize(vFace), look = normalize(cameraPosition - vAt), c; vec3 wide = fwidth(vInk); float thin = 0.;
  if (part_wing(vPart.y)) { float back = step(dot(n, look), 0.); c = wingPaint(vPart.w, vInk.xy, vPart.z, vInk.z, abs(vPart.y) - 1., back, max(wide.x, wide.y)); if (back > .5) n = -n; thin = vPart.w < 1.5 ? .85 : .40; }
  else { c = vInk; float nap = pow(1. - max(dot(n, look), 0.), 2.); c += (c * .8 + .012) * nap; if (vPart.w > 6.5) c += vec3(.05, .09, .10) * pow(max(dot(n, normalize(look + SUN)), 0.), 24.) * 4.; }
  gl_FragColor = vec4(c * daylight(n, thin), 1.);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`.replace("part_wing(vPart.y)","abs(vPart.y) > .5"),bv=`varying vec4 vPart; varying vec3 vInk, vFace, vAt; ${vu}
void main() { vec3 n = normalize(vFace), look = normalize(cameraPosition - vAt); if (dot(n, look) < 0.) n = -n; float px = max(fwidth(vInk.x), fwidth(vInk.y)), t = vPart.z, bee = step(vPart.w, 6.5), x = vInk.x, y = vInk.y, hold = 1. - smoothstep(.0006, .0016, px);
  float lead = 1. - smoothstep(.03, .07, vInk.z), trail = smoothstep(.96, .99, vInk.z), rib = 1. - smoothstep(.00022, .00045 + px, abs(y - .0012 - .10 * x * (1. - bee))), rib2 = 1. - smoothstep(.0002, .0004 + px, abs(y + .0022 + .06 * x)), cell = 0.; vec2 g = vec2(x / .0031 + .5 * mod(floor(y / .0023), 2.), y / .0023), f = abs(fract(g) - .5); cell = smoothstep(.40, .47, max(f.x, f.y)) * hold * (1. - bee);
  float vein = clamp(max(max(lead, trail * .5), max(max(rib, rib2) * .8, cell * .55)), 0., 1.), mark = (1. - bee) * step(.80, t) * step(t, .875) * step(vInk.z, .24); vec3 film = mix(vec3(.60, .66, .62), vec3(.78, .60, .28), (1. - bee) * (.35 + .4 * t)), c = mix(film, vec3(.045, .036, .028), max(vein, mark)); float shine = pow(max(dot(n, normalize(look + SUN)), 0.), 22.) + .25 * pow(1. - max(dot(n, look), 0.), 3.);
  float a = clamp(mix(.16, .17, bee) + vein * mix(.50, .22, bee) + mark * .7 + shine * .55, 0., .92); gl_FragColor = vec4(c * daylight(n, .8) + shine * vec3(.9, .85, .7), a);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`;function xu({scene:e,phone:t=!1}){let n=t?pu.light:pu.full,o=n.length,a=Array.from({length:o},()=>new Je),s=Array.from({length:o},()=>new Je),r={value:0},c={value:1},{solid:m,clear:h}=xv(n),d={flyAt:{value:a},flyHow:{value:s},flyClock:r,flyAll:c},l=(b,S,k)=>{let z=new Ae(b,new et({uniforms:d,vertexShader:gv(o),fragmentShader:S,side:Ze,fog:!1,...k}));return z.frustumCulled=!1,z.visible=!1,z.matrixAutoUpdate=!1,e.add(z),z},f=l(m,yv,{}),i=l(h,bv,{transparent:!0,depthWrite:!1});f.name="insects",i.name="insect_wings",i.renderOrder=3;let u=b=>n.flatMap((S,k)=>(b==="butterfly"?S<6:S===b)?[k]:[]);function y(b,S,k,z,p,E,M,T,A=1){a[b].set(S,k,z,p),s[b].set(E,M,T,A)}let v=new Re,_=new Tt,w=new uo,x=b=>(w.radius=lv,w.center.set(b.x,b.y,b.z),_.intersectsSphere(w)?!0:(w.center.y=2*cv-b.y,_.intersectsSphere(w)));function g(b){let S=!1,k=!1;if(c.value>0){b.updateWorldMatrix(!0,!1);let z=v.copy(b.projectionMatrix).elements;for(let p of[0,5,8,9])z[p]/=fv;_.setFromProjectionMatrix(v.multiply(uv.copy(b.matrixWorld).invert()));for(let p=0;p<o&&!(S&&k);p++)s[p].w>0&&!(S&&n[p]<Na)&&x(a[p])&&(S=!0,k||=n[p]>=Na)}f.visible=S,i.visible=k}return{mesh:f,wings:i,roll:n,of:u,pose:y,at:a,how:s,clock:r,all:c,held:!1,away:b=>{s[b].w=0},look:g,show(){let b=c.value>0;f.visible=b&&s.some(S=>S.w>0),i.visible=b&&n.some((S,k)=>S>=Na&&s[k].w>0)}}}var{sin:Vt,cos:Zo,PI:yl,min:Sv,max:yu,abs:bl,hypot:gu,sqrt:bu}=Math,_n=2*yl,_v=(e,t,n)=>e+(t-e)*n,Ws=[36,52],xo=.02,Sl=[{at:[-14.6,-14.2],r:1.5,pads:7},{at:[23.2,20.6],r:1.3,pads:5}],Ev=[[10.75,15.08,2.5],[-8.9,-18.1,2.4]],Mv=(e,t)=>{let n=e-ot.centre[0],o=t-ot.centre[1];return bl(n*ot.axis[0]+o*ot.axis[1])<5.5&&bl(o*ot.axis[0]-n*ot.axis[1])<2.4},wu=[-.72,-.17];function Su(e){let t=5190,n=()=>(t=Math.imul(t,1664525)+1013904223>>>0)/4294967296,o=[];for(let a of Sl){let s=[];for(let r=0;r<9e3&&s.length<a.pads;r++){let c=n()*_n,m=a.r*bu(n()),h=a.at[0]+Zo(c)*m*1.25,d=a.at[1]+Vt(c)*m,l=n()*_n,f=n(),i=e(h,d);if(i==null||i<wu[0]||i>wu[1]||Ev.some(([y,v,_])=>gu(h-y,d-v)<_)||Mv(h,d))continue;let u=.085+.085*f**1.3;s.some(y=>gu(y[0]-h,y[2]-d)<.98*(y[3]+u))||s.push([h,i,d,u,l,f])}o.push(...s)}return{pads:o}}function _u(e,{level:t,time:n},o=!1){let a=Su(e).pads,s=[],r=[],c=[],m=[],h=o?16:22,d=(y,v,_)=>(s.push(...y),r.push(v[0],v[1]),c.push(..._),s.length/3-1);for(let[y,,v,_,w,x]of a){let g=x>.82?.02:.004,b=[0,.5,.86,1],S=s.length/3;b.forEach((k,z)=>{for(let p=0;p<=h;p++){let E=w+.2+(_n-.4)*p/h,M=1+.03*Vt(E*5+x*30)+.02*Vt(E*9),T=_*k*(z?M:0),A=z?1:0;d([y+Zo(E)*T*A,xo+.007+g*k**4*(1+.5*Vt(E*3+x*9))+.0025*k*k*Vt(E*4+x*20),v+Vt(E)*T*A],[y,v],[x*.9,(E-w)/_n,k])}});{let k=s.length/3,z=yu(4,Math.round(_n*_/.23));for(let p=0;p<=h;p++)for(let E of[0,1]){let M=w+_n*p/h,T=_*1.03+.075*E;d([y+Zo(M)*T,xo+.012,v+Vt(M)*T],[y,v],[4+x*.9,p/h*z,E])}for(let p=0;p<h;p++){let E=k+p*2;m.push(E,E+2,E+1,E+1,E+2,E+3)}}for(let k=0;k<b.length-1;k++)for(let z=0;z<h;z++){let p=S+k*(h+1)+z;k&&m.push(p,p+1,p+h+1),m.push(p+1,p+h+2,p+h+1)}}let l=a.filter((y,v)=>v%4===1&&y[5]<.8);l.forEach(([y,,v,_,w,x],g)=>{let b=w+3,S=y+Zo(b)*_*1.05,k=v+Vt(b)*_*1.05,z=.07+.02*(x*7.3%1),p=g%4===3?.55:1;if([[5,1,.16,.024,1],[7,.94,.42,.021,2],[6,.74,.78,.017,2],[5,.5,1.12,.012,2]].forEach(([M,T,A,D,L],P)=>{for(let F=0;F<M;F++){let H=w+(F+P*.37)/M*_n,I=z*T,W=_v(1.35,A,p),R=Zo(H),B=Vt(H),q=s.length/3;for(let C=0;C<=3;C++)for(let j=-1;j<=1;j++){let U=C/3,oe=D/.024*.3*z*Vt(yl*Sv(1,.12+U*.8))**.8*(C===3?.1:1)*j,re=I*Vt(W)*U+I*.22*U*U-I*.16*(1-bl(j))*Vt(yl*U);d([S+R*(I*Zo(W)*U+.006)-B*oe,xo+.012+.004*P+re,k+B*(I*Zo(W)*U+.006)+R*oe],[y,v],[L+x*.9,j,U])}for(let C=0;C<3;C++)for(let j=0;j<2;j++){let U=q+C*3+j;m.push(U,U+1,U+3,U+1,U+4,U+3)}}}),p===1)for(let M=0;M<14;M++){let T=M*2.4,A=.004+.016*bu(M/14),D=Zo(T),L=Vt(T),P=xo+.03+.014*(1-M/20),F=s.length/3;d([S+D*A*.5-L*.002,xo+.018,k+L*A*.5+D*.002],[y,v],[3,0,0]),d([S+D*A*.5+L*.002,xo+.018,k+L*A*.5-D*.002],[y,v],[3,0,0]),d([S+D*A*1.3,P,k+L*A*1.3],[y,v],[3,0,1]),m.push(F,F+1,F+2)}});let f=new Ue;f.setAttribute("position",new ut(s,3)),f.setAttribute("floats",new ut(r,2)),f.setAttribute("made",new ut(c,3)),f.setIndex(m),f.computeVertexNormals();{let y=f.attributes.normal;for(let v=0;v<y.count;v++)y.getY(v)<0&&y.setXYZ(v,-y.getX(v),-y.getY(v),-y.getZ(v))}let i=new ro({side:Ze});i.name="water_lilies",i.customProgramCacheKey=()=>"water-lilies",i.onBeforeCompile=y=>{Object.assign(y.uniforms,{lilyLevel:t,lilyTime:n}),y.vertexShader=`attribute vec2 floats; attribute vec3 made; uniform float lilyLevel, lilyTime; varying vec3 vLily;
`+y.vertexShader.replace("#include <begin_vertex>",`vec3 transformed = position; vLily = made;
      { vec2 arm = position.xz - floats; float a = lilyTime * .62 + floats.x * 1.9 + floats.y * 1.3; transformed.y += lilyLevel - ${xo.toFixed(3)} + .0016 * sin(a * 1.7) + dot(arm, vec2(sin(a), cos(a * .83))) * .018; transformed.xz += .012 * vec2(sin(a * .57), cos(a * .43)); transformed = mix(transformed, vec3(floats.x, ${(xo-.05).toFixed(3)}, floats.y), smoothstep(${Ws[0].toFixed(1)}, ${Ws[1].toFixed(1)}, distance(cameraPosition.xz, floats))); }`),y.fragmentShader=`varying vec3 vLily;
`+y.fragmentShader.replace("#include <color_fragment>",kv)};let u=new Ae(f,i);return u.name="water_lilies",u.userData.pads=a.length,u.userData.flowers=l.length,f.computeBoundingSphere(),u}var wl={toward:[-.866,-.5],run:1.02};function Eu(e,{level:t},n=!1){let o=n?9:14,a=[],s=[],r=[];for(let[d,,l,f,i]of Su(e).pads){let u=yu(.03,xo-e(d,l)),y=u*wl.run;for(let[v,_,w,x,g,b]of[[-.012,-.008,1.02,1.2,0,.34],[wl.toward[0]*y,wl.toward[1]*y,.84,1.1+.35*u,u/1.33,.52*Math.exp(-u*.9)]]){let S=a.length/3,k=d+v,z=l+_,p=(E,M,T)=>{a.push(k+Zo(M)*f*E,xo+.0035,z+Vt(M)*f*E),s.push(g,T)};p(0,0,b);for(let[E,M]of[[w*.82,b],[w*x,0]])for(let T=0;T<o;T++)p(E,i+T/o*_n,M);for(let E=0;E<o;E++){let M=S+1+E,T=S+1+(E+1)%o;r.push(S,T,M,M,T,M+o,T,T+o,M+o)}}}let c=new Ue;c.setAttribute("position",new ut(a,3)),c.setAttribute("shade",new ut(s,2)),c.setIndex(r),c.computeBoundingSphere();let m=new et({uniforms:{lilyLevel:t},transparent:!0,depthWrite:!1,fog:!1,side:Ze,vertexShader:`attribute vec2 shade; uniform float lilyLevel; varying float vShade; void main() { vec3 p = position; p.y += lilyLevel - ${xo.toFixed(3)}; float far = distance(cameraPosition.xz, p.xz); vShade = shade.y * (1. - smoothstep(${(Ws[0]*.7).toFixed(1)}, ${Ws[0].toFixed(1)}, far)); p.xz += (cameraPosition.xz - p.xz) * shade.x / (shade.x + max(.05, cameraPosition.y - p.y)); gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.); }`,fragmentShader:`varying float vShade; void main() { gl_FragColor = vec4(.010, .034, .040, vShade);
      #include <colorspace_fragment>
    }`}),h=new Ae(c,m);return h.name="lily_shade",h.renderOrder=2,h}var kv=`
{ float kind = floor(vLily.x + .0001), id = (vLily.x - kind) / .9; vec3 c;
  if (kind < .5) { float k = vLily.z, a = vLily.y * 6.28318, foot = fwidth(vLily.z), near = 1. - smoothstep(.05, .20, foot); float vein = abs(fract(vLily.y * 17. + .5) - .5) * 2.; vein = smoothstep(.16 + .10 * k, .02, vein) * smoothstep(.05, .3, k); float web = smoothstep(.30, .0, abs(fract(k * 7. + .25 * sin(a * 17.)) - .5)) * .3 * smoothstep(.2, .6, k);
    c = mix(vec3(.062, .170, .040), vec3(.185, .330, .070), fract(id * 7.31)); c = mix(c, vec3(.340, .390, .090), .55 * step(.86, fract(id * 13.7))); c *= .84 + .22 * k + .10 * sin(a * 3. + id * 20.); c = mix(c, c * 1.55 + .015, vein * .62 * near + web * near * .4); c = mix(c, vec3(.300, .110, .045), .70 * smoothstep(.90, 1., k + .03 * sin(a * 6. + id * 40.))); c = mix(c, vec3(.330, .245, .070), .6 * smoothstep(.55, .9, sin(a * 2. + id * 31.) * sin(k * 5. + id * 17.)));
    if (!gl_FrontFacing) c = mix(c, vec3(.260, .090, .060), .0); }
  else if (kind < 1.5) { c = mix(vec3(.360, .420, .190), vec3(.880, .760, .700), smoothstep(.05, .7, vLily.z)); }
  else if (kind < 2.5) { c = mix(vec3(.860, .610, .520), vec3(.960, .930, .850), smoothstep(.0, .55, vLily.z)); c *= .93 + .07 * sin(vLily.y * 14.) * (1. - smoothstep(.1, .4, fwidth(vLily.y))); c *= mix(.72, 1.06, smoothstep(.0, .5, vLily.z)); }
  else if (kind > 3.5) { float cell = floor(vLily.y), a = fract(sin(cell * 12.9 + id * 78.2) * 43758.5), b = fract(sin(cell * 39.3 + id * 11.1) * 24634.6), x = (fract(vLily.y) - .5) / mix(.22, .42, b); if (a > .36 || abs(x) > 1. || abs(vLily.z - .45 - .3 * (b - .5) + .15 * x * x) > .5 * max(.30, .8 * fwidth(vLily.z)) * (1. - x * x) || fwidth(vLily.z) > .55) discard; c = vec3(.300, .420, .440); }
  else c = mix(vec3(.760, .370, .030), vec3(.980, .720, .110), vLily.z);
  diffuseColor.rgb = c; }
`;var vr=.02,Pa={c:new X(31.3,11.5,-3.2),r:3.4,y0:8.5,y1:14.5};function Mu(e){let t=e>>>0;return()=>{t=t+1831565813>>>0;let n=t;return n=Math.imul(n^n>>>15,n|1),n^=n+Math.imul(n^n>>>7,n|61),((n^n>>>14)>>>0)/4294967296}}var En=(e,t,n)=>{let o=Math.min(1,Math.max(0,(n-e)/(t-e)));return o*o*(3-2*o)};function zv(e,t={},{side:n=Ze,blending:o=gc}={}){return new et({uniforms:{uColor:{value:new Ut},uColor2:{value:new Ut},uAlpha:{value:1},uT:{value:0},...t},vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`uniform vec3 uColor, uColor2; uniform float uAlpha, uT; varying vec2 vUv;
      void main(){ vec2 p = vUv; float aa = fwidth(p.x) + fwidth(p.y); vec4 o = vec4(0.); ${e}
        o.a *= uAlpha; if (o.a < 0.02) discard; gl_FragColor = o;
        #include <colorspace_fragment>
      }`,transparent:!0,depthWrite:!1,side:n,blending:o,fog:!1})}function ku({scene:e,camera:t,groundY:n,still:o=!1,lightTier:a=!1,wind:s=null,seed:r=Math.random()*1e9|0}){let c=Mu(r),m=(N,G)=>N+(G-N)*c(),h=0,d=new X,l=new X;function f(N,G,$=.7){t.getWorldDirection(d),d.y=0,d.lengthSq()<1e-6&&d.set(0,0,-1),d.normalize();let de=Math.atan2(d.x,d.z)+(c()-.5)*$,ve=m(N,G);return new X(t.position.x+Math.sin(de)*ve,0,t.position.z+Math.cos(de)*ve)}let i=xu({scene:e,phone:a}),u=i.of("butterfly").map(N=>({id:N,ph:c()*10,pos:new X,vel:new X,goal:null,rest:0,h:.85,yaw:c()*6.28,perch:null,sat:0,stay:0,open:1,shown:!1,beat:c()*6.28,pace:[26,21,23,21,25,31][i.roll[N]],lift:0,nod:0,bank:0,up:0,glide:0,calm:m(1,4),kick:0,next:0,sink:0})),y={x:0,z:0,c:0};function v(N,G){let $=s?.();return y.c=$?Af(N,G,$.x,$.y,$.z):0,y.x=$?$.x*(.08+.42*y.c):0,y.z=$?$.y*(.08+.42*y.c):0,y}function _(N,G,$){let de=i.roll[N.id],ve=de===1||de>1&&de<5;N.calm-=G,ve&&N.calm<0&&$<.6&&(N.glide=m(.3,.8),N.calm=m(1.6,5)+N.glide),N.glide=Math.max(0,N.glide-G),N.glide||(N.beat+=G*N.pace*(.82+.45*$+.1*Math.sin(h*1.3+N.ph)));let Le=Math.sin(N.beat+.55*Math.sin(N.beat)),Ne=N.glide>0,Xe=Ne?.34+.05*Math.sin(h*9+N.ph)+.1*y.c:.6+.7*Le;return N.open+=(Xe-N.open)*(Ne?Math.min(1,G*14):Math.min(1,G*60)),N.sink+=((Ne?1:0)-N.sink)*Math.min(1,G*5),N.lift=Ne?0:-.013*Math.sin(N.beat+.55*Math.sin(N.beat)-.5),N.nod=Ne?-.05:.09*Math.cos(N.beat),Le}let w=[],x={x0:-14,x1:38,z0:-20,z1:18},g=()=>!1;function b(N,G,$){for(let de=0;de<30;de++){let ve=N?new X(N.x+m(-$,$),0,N.z+m(-$,$)):new X(m(x.x0,x.x1),0,m(x.z0,x.z1));if(!(N&&Math.hypot(ve.x-N.x,ve.z-N.z)<G)&&n(ve.x,ve.z)>.25&&!g(ve.x,ve.z))return ve}return null}let S=!1,k=!1,z=m(15,35);function p(N){let G=u[0],$=N?new X(N.x,0,N.z):b(f(5,8,.3),0,1.5);return $?(G.pos.set($.x,n($.x,$.z)+G.h,$.z),G.goal=b($,1,3),k=!0,!0):!1}let E=(N,G)=>(N[0]-G[0])**2+(N[1]-G[1])**2+(N[2]-G[2])**2;function M(N,G){let $=G?[G]:w.filter(de=>de[3]>1&&(de[0]-N.pos.x)**2+(de[2]-N.pos.z)**2<49&&!u.some(ve=>ve!==N&&ve.perch&&E(ve.perch,de)<.06));return $.length?(N.perch=G||$[Math.floor(c()*$.length)],N.sat=0,N.stay=m(9,26),!0):!1}let T=[0,1,0],A={lean:0,pitch:0};function D([N,G,$],de){let ve=Math.cos(de),Le=Math.sin(de);return A.lean=-Math.asin(Math.max(-1,Math.min(1,ve*N-Le*$))),A.pitch=Math.atan2(Le*N+ve*$,G),A}function L(N,G,$,de){let ve=N.perch,Le=ve[4]?.n||T,Ne=ve[0]+.013*Le[0],Xe=ve[1]+.013*Le[1],lt=ve[2]+.013*Le[2],Xt=l.set(Ne-N.pos.x,0,lt-N.pos.z),zt=Xt.length(),oo=0,Nn=0,Pn=0;if(v(N.pos.x,N.pos.z),N.sat){N.sat+=G,N.pos.lerp(l.set(Ne,Xe,lt),Math.min(1,G*5)),Pn=1,N.sat>N.shift&&(N.turn=N.yaw+m(-1.1,1.1),N.shift=N.sat+m(2.5,7)),P(N,N.turn??N.yaw,G*1.6);let no=.16+1.3*En(-.1,.75,Math.sin($*.55)+.35*Math.sin($*1.9))*(1-.75*En(.55,.95,y.c));N.open+=(no-N.open)*Math.min(1,G*3.2),(N.sat>N.stay||t.position.distanceToSquared(N.pos)<.12)&&(N.perch=null,N.rest=0,N.goal=b(N.pos,2,6)||b()||N.goal,N.vel.set(0,0,.6),N.lift=N.nod=0,N.beat=1.2,N.up=.9)}else{let no=Math.min(1.1,.22+zt*.9),pc=Math.atan2(Xt.z,Xt.x)+Math.min(1,zt)*(.8*Math.sin($*.9)+.5*Math.sin($*2.3));N.vel.lerp(l.set(Math.cos(pc)*no,0,Math.sin(pc)*no),Math.min(1,G*4)),zt<.25?(N.pos.x+=(Ne-N.pos.x)*Math.min(1,G*3.5),N.pos.z+=(lt-N.pos.z)*Math.min(1,G*3.5)):(N.pos.addScaledVector(N.vel,G),N.pos.x+=.5*y.x*G,N.pos.z+=.5*y.z*G);let H2=Xe+Math.min(.7,zt*.6)+.06*Math.sin($*3.1)*Math.min(1,zt);N.pos.y+=(H2-N.pos.y)*Math.min(1,G*3),N.vel.lengthSq()>1e-4&&zt>.12&&P(N,Math.atan2(-N.vel.x,-N.vel.z),G*7),N.glide=0,N.calm=Math.max(N.calm,.5),_(N,G,.5);let tl=Math.min(1,zt*6);oo=N.lift*tl,Nn=N.nod*tl+.22*(1-tl),Pn=1-En(.02,.25,zt+Math.abs(Xe-N.pos.y)),zt<.02&&Math.abs(Xe-N.pos.y)<.02&&(N.sat=.001,N.turn=N.yaw,N.shift=m(2,5))}let ma=En(.12,0,Math.hypot(Ne-N.pos.x,lt-N.pos.z)+Math.abs(Xe-N.pos.y)),ts=D(Le,N.yaw);i.sit?.(N.id,N.perch&&ve[4]?.root?ve[4]:null,Pn),i.pose(N.id,N.pos.x,N.pos.y+oo,N.pos.z,N.yaw,ma*ts.lean+.03*Math.sin($*1.3),ma*ts.pitch+(1-ma)*(.1+Nn),N.open,de)}let P=(N,G,$)=>{N.yaw+=Math.atan2(Math.sin(G-N.yaw),Math.cos(G-N.yaw))*Math.min(1,$)},F=new X;function H(N){if(S||(S=!0,u.forEach(G=>{let $=b();$&&(G.pos.set($.x,n($.x,$.z)+.85,$.z),G.goal=b($,2,8))})),o&&!k){u.forEach(G=>i.away(G.id));return}if(!o&&h>=z){let G=u[Math.floor(c()*u.length)],$=b(f(4,9,.5),0,1.5);$&&(G.goal=$),z=h+m(30,70)}u.forEach((G,$)=>{if(!G.goal)return;let de=h+G.ph,ve=G.perch,Le=!o||G===u[0]||G.stay>1e5?1:0;if(ve){L(G,N,de,Le);return}v(G.pos.x,G.pos.z),i.sit?.(G.id,null);let Ne=l.set(G.goal.x-G.pos.x,0,G.goal.z-G.pos.z),Xe=Ne.length();if(Xe<.6&&(G.rest+=N,G.rest>m(.5,3))){if(w.length&&c()<.3&&M(G))return;G.goal=c()<.75?b(G.pos,2,7)||G.goal:b()||G.goal,G.rest=0}(G.next-=N)<0&&(G.next=m(.25,1.3),G.kick=m(-1,1),G.up=m(-.1,.28));let lt=Math.atan2(Ne.z,Ne.x)+.8*Math.sin(de*.9)+.5*Math.sin(de*2.3+$)+G.kick,Xt=(Xe<.6?.35:1.1)*(.75+.35*Math.sin(de*3.1));if(G.vel.lerp(F.set(Math.cos(lt)*Xt+y.x,0,Math.sin(lt)*Xt+y.z),Math.min(1,N*3.6)),g(G.pos.x,G.pos.z)){let no=b();no&&(G.pos.set(no.x,n(no.x,no.z)+G.h,no.z),G.goal=b(no,2,8)||no)}else g(G.pos.x+G.vel.x*N,G.pos.z+G.vel.z*N)?(G.vel.multiplyScalar(-.6),G.goal=b(G.pos,2,7)||b()||G.goal):G.pos.addScaledVector(G.vel,N);g(G.goal.x,G.goal.z)&&(G.goal=b(G.pos,2,7)||b()||G.goal);let zt=n(G.pos.x,G.pos.z);!(zt>.1)&&G.goal&&(G.goal=b(G.pos,0,4)||b());let Nn=Math.max(zt,.02)+G.h+.26*Math.sin(de*.8+$)+(G.up||0)-.22*G.sink,Pn=Nn-G.pos.y;_(G,N,En(-.15,.45,Pn)),G.pos.y+=Pn*Math.min(1,N*(G.glide?1.6:3.4));let ma=G.yaw;G.vel.lengthSq()>.001&&P(G,Math.atan2(-(G.vel.x-y.x),-(G.vel.z-y.z)),N*9);let ts=Math.max(-.6,Math.min(.6,Math.atan2(Math.sin(G.yaw-ma),Math.cos(G.yaw-ma))/Math.max(N,.004)*.16));G.bank=(G.bank||0)+(ts-(G.bank||0))*Math.min(1,N*7),i.pose(G.id,G.pos.x,G.pos.y+G.lift,G.pos.z,G.yaw,G.bank+.06*Math.sin(de*1.7),.12+G.nod+.25*Math.max(-.4,Math.min(.6,Pn)),G.open,Le)})}let I=i.of(Wa).map(N=>({id:N,pos:new X,yaw:0,from:new X,to:new X,t0:0,hold:0})),W=null,R=m(8,18);function B(){t.getWorldDirection(d);let N=Sl.filter(({at:[G,$]})=>{let de=G-t.position.x,ve=$-t.position.z,Le=Math.hypot(de,ve);return Le>2&&Le<24&&(de*d.x+ve*d.z)/Le>.3});if(N.length){let{at:[G,$]}=N[Math.floor(c()*N.length)];return new X(G,vr,$)}for(let G=0;G<24;G++){let $=f(3,16,1.1),de=n($.x,$.z);if(de>-.25&&de<.18)return $.y=Math.max(de,vr),$}return null}function q(N){let G=N||B();if(!G)return!1;let $=c()<.6?1:2;return W={t0:h,dur:m(26,48),c:G,n:$},I.forEach((de,ve)=>{let Le=m(0,6.283);de.to.set(G.x+m(-1,1),G.y+m(.9,1.4),G.z+m(-1,1)),de.from.set(de.to.x+7*Math.cos(Le),de.to.y+1.2,de.to.z+7*Math.sin(Le)),de.t0=h,de.dur=1.3,de.hold=m(.6,2),de.pos.copy(de.from),de.yaw=Math.atan2(de.from.x-de.to.x,de.from.z-de.to.z),de.look=0,ve>=$&&i.away(de.id)}),!0}let C=0;function j(){let N=Math.min(.1,Math.max(0,h-C));if(C=h,!W){!o&&h>=R&&!q()&&(R=h+10);return}let G=h-W.t0;if(G>W.dur){W=null,I.forEach($=>i.away($.id)),R=h+m(14,40);return}I.forEach(($,de)=>{if(de>=W.n)return;let ve=(h-$.t0)/$.dur;if(ve>=1&&h-$.t0>$.dur+$.hold){$.from.copy($.pos);let oo=W.c;$.to.set(oo.x+m(-2.2,2.2),0,oo.z+m(-2.2,2.2)),$.to.y=Math.max(n($.to.x,$.to.z),vr)+m(.85,1.5),G>W.dur-2&&($.to.y+=6),$.t0=h,$.dur=.24+.1*$.to.distanceTo($.from),$.hold=c()<.3?m(.12,.4):m(.7,2.6),$.look=m(-1.1,1.1)}let Le=1-Math.pow(1-Math.min(1,ve),2.4),Ne=En(1,1.6,ve);$.pos.lerpVectors($.from,$.to,Le),v($.pos.x,$.pos.z);let Xe=h*(1.3+.23*de)+de*2.1;$.pos.x+=Ne*(.1*y.x+.05*Math.sin(Xe)),$.pos.z+=Ne*(.1*y.z+.05*Math.sin(Xe*.81+1)),$.pos.y+=Ne*(.035*Math.sin(Xe*1.37)+.008*Math.sin(h*11+de));let lt=$.to.x-$.from.x,Xt=$.to.z-$.from.z;if(lt*lt+Xt*Xt>1e-6){let oo=Math.atan2(-lt,-Xt)+(ve>1.35?$.look:0);$.yaw+=Math.atan2(Math.sin(oo-$.yaw),Math.cos(oo-$.yaw))*(1-Math.exp(-N*(ve>1?5:14)))}let zt=ve>0&&ve<1.2?Math.sin(ve/1.2*6.283):0;i.pose($.id,$.pos.x,$.pos.y,$.pos.z,$.yaw,.12*Math.sin(h*2.1+de)*Ne,-.3*zt,1,Math.max(0,Math.min(1,G/.25,(W.dur-G)/.8)))})}let U=du({scene:e,camera:t,rand:c}),oe=m(4,7),re=new Tt,J=new Re,Q=new X(10,vr+.4,0),se=(N,G)=>{let $=n(N,G);return $===0||$<-.2},ue=[0,1,2,3,4,5,6,7].map(N=>[7*Math.cos(N*Math.PI/4),7*Math.sin(N*Math.PI/4)]),ae=[10.75,15.08],ge=N=>se(N.x,N.z)&&Math.hypot(N.x-ae[0],N.z-ae[1])>20&&ue.every(([G,$])=>n(N.x+G,N.z+$)<.05),Z=N=>[0,1,2,3,4,5,6,7].some(G=>{let $=G*Math.PI/4;return[11,16,21].some(de=>n(N.x+Math.cos($)*de,N.z+Math.sin($)*de)>.05)});function ee(){for(let N=0;N<80;N++){let G=new X(m(-40,62),vr+.4,m(-38,48)),$=G.distanceTo(t.position);if(re.containsPoint(G)&&$>8&&$<Q.distanceTo(t.position)+4&&ge(G)&&Z(G))return G}for(let N=0;N<24;N++){let G=f(12,40,.8);if(ge(G))return G}return null}function V(N){t.updateMatrixWorld(),J.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),re.setFromProjectionMatrix(J);let G=N||ee();if(!G)return!1;let $=c()<.35?1:c()<.55?2:3,de=[G];for(let ve=1;ve<$;ve++)de.push(c()<.45?de[ve-1]:ee()||de[ve-1]);return U.school(de)}let O=!1;function Y(N){if(O=N,N)for(let G of[...U.fishes,...Object.values(U.parts).flat().map($=>$.mesh)])G&&(G.visible=!1)}function fe(N){O||(U.update(N),!U.active&&!o&&h>=oe&&(oe=h+(V()?m(12,22):2)))}let ie=`
    vec2 q = (p - .5) * 2.; float saw = abs(fract(q.y * 7. + abs(q.x) * 1.5) - .5), rib = q.x - .10 * sin(q.y * 2.2), lit = step(0., rib);
    float d = abs(rib) / (.60 * (1. - q.y * q.y) * (1. - .25 * q.y) + .07 * saw + .001), stem = step(q.y, -.80) * (1. - smoothstep(.03, .03 + 2. * aa, abs(rib)));
    o.a = max((1. - smoothstep(1. - aa * 4., 1. + aa * 4., d)) * step(-.90, q.y), stem);
    float fine = 1. - smoothstep(.02, .10, aa), vein = max(1. - smoothstep(.02, .06, abs(rib)), .5 * (1. - smoothstep(.03, .10, abs(fract(q.y * 3.5 - abs(rib) * 1.6) - .5)))) * fine;
    float dry = step(1.15, d + .55 * sin(q.y * 9. + rib * 5.) * .5 + .4 * q.y);
    o.rgb = uColor * mix(vec3(.62, .66, .74), vec3(1.22, 1.16, .98), lit); o.rgb = mix(o.rgb, o.rgb * vec3(1.25, .72, .45), .8 * dry); o.rgb = mix(o.rgb, uColor * 1.5, .55 * vein);`,ne=Array.from({length:5},()=>{let N=zv(ie),G=new Ae(new Qt(.13,.21),N);return G.visible=!1,e.add(G),{l:G,m:N,st:null}}),K=m(60,180);function te(N){let G=ne.find(Le=>!Le.st);if(!G)return;let $=m(0,Math.PI*2),de=Pa.r*Math.sqrt(c()),ve=N||new X(Pa.c.x+Math.cos($)*de,m(Pa.y0,Pa.y1),Pa.c.z+Math.sin($)*de);G.st={t0:h,p0:ve.clone(),fall:m(.55,.85),sway:m(.25,.5),per:m(1.3,2.2),ph:m(0,6),a:m(0,6.283),turn:m(-1.1,1.1),tilt:m(.7,1.15),drift:new ze(m(-.1,.12),m(-.12,.12)),gone:new ze,landed:-1,lie:new ht},G.m.uniforms.uColor.value.set(c()<.6?"#7d9a3c":c()<.5?"#b7a640":"#a7863a"),G.l.visible=!0,G.l.position.copy(ve)}let le=0,Se=new X,we=new X(0,1,0),Ee=new ht,_e=new ht().setFromAxisAngle(new X(1,0,0),-Math.PI/2);function Te(){let N=Math.min(.1,Math.max(0,h-le));le=h,!o&&h>=K&&(t.position.distanceTo(Pa.c)<70&&te(),K=h+m(120,300)),ne.forEach(G=>{let $=G.st;if(!$)return;let de=h-$.t0;if($.landed<0){let ve=$.p0.y-$.fall*de;v(G.l.position.x,G.l.position.z),$.gone.x+=($.drift.x+1.5*y.x)*N,$.gone.y+=($.drift.y+1.5*y.z)*N;let Le=de*6.283/$.per+$.ph,Ne=Math.sin(Le),Xe=En(0,.8,de),lt=Math.cos($.a+.25*de*$.turn),Xt=Math.sin($.a+.25*de*$.turn),zt=$.p0.x+$.gone.x+$.sway*Xe*Ne*lt,oo=$.p0.z+$.gone.y+$.sway*Xe*Ne*Xt,Nn=n(zt,oo)+.03;ve+=.45*$.sway*Xe*Ne*Ne,G.l.position.set(zt,Math.max(ve,Nn),oo),G.l.quaternion.setFromAxisAngle(Se.set(-Xt,0,lt),$.tilt*Xe*(Ne+.18*Math.sin(Le*2.7))).multiply(Ee.setFromAxisAngle(we,$.ph+$.turn*de+.5*Ne)).multiply(_e),ve<=Nn&&($.landed=h,$.lie.setFromAxisAngle(Se,m(-.25,.25)).multiply(Ee).multiply(_e))}else{let ve=(h-$.landed)/6;G.l.quaternion.slerp($.lie,1-Math.exp(-N*9)),G.m.uniforms.uAlpha.value=1-En(.5,1,ve),ve>1&&(G.st=null,G.l.visible=!1,G.m.uniforms.uAlpha.value=1)}})}let ye=null,De=null,Qe=null,Ge=!1,Ke=!1,Ot=!1,Ht=m(6,12),Bt={get flying(){return Ge},get gulls(){return ye},others:!1,day(N){ye?.day(N)},lit(N){Bt.by=N,ye?.lit(N)},by:null},Go=()=>{De||=dt(()=>import("./island-gulls-2PBEPPR3.js"),"the gulls").then(({createIslandGulls:N})=>{ye=N({scene:e,camera:t,phone:a,rand:c,...Qe}),ye.lit(Bt.by)}).catch(N=>console.warn("the gulls did not load; none fly",N))};function hn(){if(!(!Qe||o&&!Ot)){if(!ye){(Ke||h>Ht-4)&&Go();return}!Ge&&ye.ready&&(Ke||h>=Ht&&!O&&!Bt.others)&&(Ke=!1,Ge=!0,ye.start(h)),!ye.update(h,Bt.others)&&Ge&&(Ge=!1,Ht=h+m(25,50))}}for(let N of[i.mesh,i.wings])N.userData.soon=!0;function Wn(N){U.setRipples(N)}let ko=null,ua=null,Uo=!1;function da(){let N=t.position,G=(!o||Uo)&&!O&&N.x>0&&N.x<42&&N.y<9&&Math.abs(N.z)<21;G&&ar(),ko?.update(h,G)}function ar(){return ua||=dt(()=>import("./seeds-QENTNPKU.js"),"the seeds").then(({createSeeds:N,SEEDS:G})=>{let $=Mu(361),de=[];for(let ve=0;ve<G[a?"light":"full"];ve++){let Le=12+17*$(),Ne=15*$()-8,Xe=n(Le,Ne);Xe>.2&&de.push(Le,Xe+.22,Ne)}return de.length?(ko=N(de,{wind:s,all:i.all}),ko.points.visible=!1,e.add(ko.points),ko.points):null}).catch(N=>(console.warn("no seeds fly",N),null))}function Qr(N){i.held||(i.clock.value=h%512,H(N),j(),i.show())}function Zr(N){o||(h+=N),da(),Qr(N),fe(o?0:N),Te(),hn()}function Jr(N,G){N==="seeds"?(Uo=!0,da()):N==="butterflies"?p(G&&new X(...G)):N==="settle"?u.forEach(($,de)=>{let ve=w.filter(Ne=>Ne[3]>1);G&&ve.sort((Ne,Xe)=>E(Ne,G)-E(Xe,G));let Le=ve.at((de*5+3)%11);Le&&(k=!0,$.goal=new X(Le[0],Le[1],Le[2]),$.pos.set(Le[0],Le[1]+.012,Le[2]),$.yaw=de*2.1,M($,Le),$.sat=.001,$.stay=1e6,$.pos.y=Le[1])}):N==="dragonflies"?q(G&&new X(...G)):N==="fish"?V(G&&new X(...G)):N==="leaf"?te(G&&new X(...G)):N==="flock"?(Ke=Ot=!0,hn()):N==="gull"&&(Ot=!0,Go(),ye?.visit.now(h))}function es(N){h+=N,da(),Qr(N),fe(N),Te(),hn()}return{update:Zr,show:Jr,step:es,sow:ar,setRipples:Wn,setQuiet:Y,overPost(N){Qe=N},setKeepOut(N){g=N},setPerches(N){w=N},insects:i,get t(){return h},leap:U,parts:{flies:u,darters:I,fish:U.fish,leaves:ne,flock:Bt}}}var zu=`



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
`;function Ns(e,t){let[n,o]=t.transition,a=Math.max(0,Math.min(1,(e-n)/(o-n)));return e*(1-t.reduction*a*a*(3-2*a))}function Tv(e,t,n){let o=n.originalGround,a=Math.max(0,Math.min(o.N-1,(e-o.x0)/o.cw-.5)),s=Math.max(0,Math.min(o.N-1,(t-o.z0)/o.ch-.5)),r=Math.min(o.N-2,Math.floor(a)),c=Math.min(o.N-2,Math.floor(s)),m=a-r,h=s-c,d=o.h[c*o.N+r],l=o.h[c*o.N+r+1],f=o.h[(c+1)*o.N+r],i=o.h[(c+1)*o.N+r+1];return(d+(l-d)*m)*(1-h)+(f+(i-f)*m)*h}function Tu(e,t,n){if(e.userData.terrainProfile===n.version){console.info("terrain: baked profile "+n.version);return}e.updateMatrixWorld(!0);for(let[s,r]of Object.entries(n.offsets)){let c=e.getObjectByName(s);if(!c)throw Error("Missing grounded landmark: "+s);let m=new t.Vector3(0,r,0);if(c.parent){let h=c.parent.matrixWorld.clone().invert();m.applyMatrix3(new t.Matrix3().setFromMatrix4(h))}c.position.add(m)}e.updateMatrixWorld(!0);let o=e.getObjectByName("WEB_island");if(!o)throw Error("Missing island");let a=new t.Vector3;o.traverse(s=>{if(!s.isMesh)return;let r=s.material.name==="WEB_island_mat",c=s.matrixWorld.clone().invert(),m=s.geometry.attributes.position;for(let h=0;h<m.count;h++){if(a.fromBufferAttribute(m,h).applyMatrix4(s.matrixWorld),r)a.y=Ns(a.y,n);else{let d=Tv(a.x,a.z,n);a.y+=Ns(d,n)-d}a.applyMatrix4(c),m.setXYZ(h,a.x,a.y,a.z)}m.needsUpdate=!0,r&&s.geometry.computeVertexNormals(),s.geometry.computeBoundingBox(),s.geometry.computeBoundingSphere()}),e.userData.terrainProfile=n.version}var Oa={full:-.015,phone:-.05,view:-.1},Rv=[[.1,10.1,.62],[1.2,9.05,.6],[1.75,10.3,.56],[-.8,9.15,.56],[.85,8,.56]],Ru=`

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
  ${Rv.map(([e,t,n])=>`{ vec2 q=(at-vec2(${e.toFixed(2)},${t.toFixed(2)}))/${n.toFixed(2)}; q=vec2(.82*q.x-.57*q.y,1.5*(.57*q.x+.82*q.y)); best=min(best,dot(q,q)); }`).join(`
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
`,Lu=`
vec3 crownTone(vec3 belly,float lit){

  vec3 c=mix(mix(vec3(.0050,.0135,.0095),belly,smoothstep(-.90,-.66,lit)),mix(vec3(.050,.106,.043),vec3(.096,.116,.026),smoothstep(-.24,-.10,lit)),smoothstep(-.38,-.24,lit));
  c=mix(c,vec3(.268,.290,.044),smoothstep(-.02,.12,lit));
  return mix(c,vec3(.455,.440,.060),smoothstep(.38,.52,lit));
}
`;var xr=e=>{let t=String(+e.toFixed(4));return t.includes(".")?t:t+"."},gr={from:.1,leaves:.78,light:.7,first:.18};var ow=[[-.37,.78,.5],[-1.12,.98,.48],[-.72,.78,.44]].map(([e,t,n])=>[Math.cos(t)*Math.cos(e),Math.sin(t),Math.cos(t)*Math.sin(e),n]),Au=`float inUnder(){ float hem=8.1-cameraPosition.y; return smoothstep(.10,.21,hem/length(vec3(cameraPosition.x-30.2,hem,cameraPosition.z+3.))); }
`,Du=Au+`
float leafUnder(vec3 at){
  float steep=smoothstep(${xr(gr.from)},${xr(gr.leaves)},normalize(at-cameraPosition).y)*inUnder();
  return 1.-.24*steep*(1.-smoothstep(7.5,8.9,at.y));
}
`,Hu=`float crownThrough(float thin,float shell,float clump,float sky,float stroke,float r2){ return clamp(.50*thin+.34*shell+.26*clump+.14*sky+.80*(stroke-.5)+.07*(r2-.5)-.02,0.,1.); }
`,Bu=Au+`
vec3 crownUnder(vec3 col,float value,float up,float through_,float r1,float r2){
  float in_=inUnder(), steep=smoothstep(${xr(gr.from)},${xr(gr.light)},up)*in_;
  vec3 lit=mix(vec3(.0085,.0260,.0165),mix(vec3(.040,.104,.040),vec3(.092,.126,.022),smoothstep(.36,.42,through_)),smoothstep(.22,.30,through_)); lit=mix(lit,vec3(.262,.318,.046),smoothstep(.46,.60,through_))*(.90+.20*r1);
  col=mix(col,max(col,lit),mix(${xr(gr.first)}*in_,1.,steep)*(1.-smoothstep(.30,.70,value)));
  return mix(col,vec3(.285,.360,.052)*(.86+.28*r2),.88*steep*smoothstep(.42,.80,value));
}
`;var Wu=`varying vec4 vLeafShade, vLeafThrough, vLeafOwn, vLeafLie;
`,Lv=`uniform vec3 uCanopyC[6]; uniform vec3 uCanopyR[6]; uniform vec3 uCanopyRight; uniform vec3 uCanopyDepth;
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
`,_l="near=1.-smoothstep(14.,56.,away)",Av=e=>typeof e=="number"?e.toFixed(3):e,El=(e,t)=>`{
  vec3 at=_leaf_pivot, turned=inverseTransformDirection(normalize(transformedNormal),viewMatrix);
  vec3 sunDir=normalize(mix(vec3(.840,.242,.485),uOilSun,uOilLive)), key=normalize(sunDir+vec3(0.,.6,0.)), way=normalize(at-cameraPosition);
  float seed=_leaf_seed, r1=fract(seed*13.37), r2=fract(seed*47.11+.31), away=distance(at,cameraPosition), ${_l}, against=smoothstep(.30,.88,dot(way,sunDir));

  float both=treeRow(4).w, step_=floor((both+2.)*.25), clump=both-4.*step_, sky=step_/127.5-1.;

  float side=dot(normalize(at-vec3(uTreeC.x,uTreeBase+.72*uTreeH,uTreeC.y)),normalize(sunDir+vec3(0.,.8,0.)));
  float shell=1.,fine=0.,back=0.,skin=0.,skyFace=smoothstep(-.57,.63,turned.y); vec4 paint=textureLod(uGardenBrush,vec2(at.x+.48*at.z,at.y-.31*at.z)*.24,1.);
  if(near>0.||against>0.) shell=pow(canopyTransmission(at,sunDir),.7);
  if(near>0.) {
    float facing=clamp(dot(turned,key)*.5+.5,0.,1.);
    fine=near*(.40*(facing-.5)+.24*(shell-.5)+.12*(skyFace-.5)+.10*(paint.r-.5)+.07*(r1-.5)+.13*smoothstep(.20,.62,way.y)+(${Av(e)}));
    back=near*smoothstep(.02,.50,dot(turned,way)); skin=canopySkin(at)*skyFace*skyFace*(.3+1.4*r1);
  }
  vLeafShade=vec4(crownBelly(at,side,clump,sky,r2),crownLit(at,side,clump,r2,fine));
  float thin=way.y>-.2||against>0.?crownThin(at,way):0.;
  vLeafThrough=vec4(near>0.&&way.y>-.2?min(crownThrough(thin,shell,clump,sky,paint.r,r2),1.-.58*crownHold(at)):0.,way.y,clamp(smoothstep(-.10,1.02,thin)+.42*(paint.r-.5)+.30*(r2-.5)+.36*clump,0.,1.),against);
  vLeafOwn=vec4(uv.x*2.-1.,uv.y,seed+2.*crownFound(at,r1),treeGust(at,0.));
  vLeafLie=vec4(back,near,skin,1.);
${t?`  if(away<80.) vLeafLie.w=pointShadeFast(vShCoord.xyz/vShCoord.w);      // (past it the painting has it)
`:""}}
`,Dv=e=>`{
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
    col=mix(col,mix(vec3(.082,.142,.076),vec3(.400,.470,.215),shown),.62*vLeafOwn.w*smoothstep(.55,.92,fract(seed*61.7))*(1.-.45*(1.-near)));
    col*=1.+.24*vLeafOwn.w*shown;
  }

  if(vLeafThrough.w>0.) {
    float thin=vLeafThrough.z; vec3 glow=mix(vec3(.040,.098,.030),vec3(.125,.205,.034),smoothstep(.12,.56,thin)); glow=mix(glow,vec3(.262,.345,.046),smoothstep(.50,.98,thin))*(.72+.36*r1+.30*(pale-.5));
    col=mix(col,max(col,glow),vLeafThrough.w*smoothstep(.05,.45,thin)*(1.-.85*smoothstep(.22,.62,value)));
  }


  float level=dot(col,vec3(.2126,.7152,.0722));
  col*=mix(vec3(1.),mix(vec3(.98,.98,1.5),vec3(1.12,.92,2.9),smoothstep(.17,.30,level)),uLeafGold*smoothstep(.05,.12,level));
  if(uLeafDusk>0.) { vec3 blue=mix(vec3(.26,1.16,1.12),vec3(.40,1.17,.74),smoothstep(.015,.12,level)); blue=mix(blue,vec3(1.02,.95,1.25),.7*step(.89,r1)*smoothstep(.06,.16,level)); col=mix(col,level*blue,uLeafDusk*.92); }
  outgoingLight=col;
}
`;function Nu(e,{volume:t,sun:n,live:o,points:a,read:s,asked:r}){Object.assign(e.uniforms,{uLeafDusk:Wt,uLeafGold:us,uOilSun:n,uOilLive:o,uCanopyC:t.centers,uCanopyR:t.radii,uCanopyRight:t.right,uCanopyDepth:t.depth}),e.vertexShader=(a?`#define SHADE_AT_POINTS
`:"")+`uniform vec3 uOilSun; uniform float uOilLive; uniform sampler2D uGardenBrush;
`+Wu+Lv+Ru+Du+Hu+(a?r:"")+e.vertexShader.replace("1.06 * uLeafScale *",()=>"1.06 * uLeafScale * leafUnder(_leaf_pivot) *").replace("#include <project_vertex>",()=>El(a?Oa.phone:Oa.full,a)+`
#include <project_vertex>`),e.fragmentShader=`uniform float uLeafDusk, uLeafGold;
`+(a?"":s)+Wu+Lu+Bu+e.fragmentShader.replace("#include <opaque_fragment>",()=>Dv(a)+`
#include <opaque_fragment>`)}var Ft=512,Hv={oak:{ground:"92,79,70",tones:["52,42,36","72,60,52","92,79,70","116,101,89","134,117,103","106,95,92","120,95,72"],knots:[[104,98,15],[432,268,12],[72,384,10]],cracks:[[330,44,300],[390,118,190],[250,168,250],[110,282,240],[330,414,260]]},timber:{ground:"165,140,101",tones:["138,117,83","153,130,93","165,140,101","173,147,107","157,136,99","180,153,112","146,127,92"],knots:[],cracks:[],worn:46,bare:["212,168,121","198,156,112","224,184,138","118,96,68"]}},Bv=[[150,150,330,7,15,.3],[560,90,250,2,4.5,.42],[1700,40,170,.6,1.5,.55]],Pu=e=>e-Ft*Math.round(e/Ft);function Wv(e,t){let{ground:n,tones:o,knots:a,cracks:s,worn:r=0,bare:c}=Hv[t],m=756,h=()=>(m=Math.imul(m,1664525)+1013904223>>>0)/4294967296,d=(i,u)=>i+(u-i)*h(),l=(i,u)=>{let y=u;for(let[v,_,w]of a){let x=Pu(i-v)/(w*3.4),g=Pu(u-_);y+=Math.sign(g||1)*w*1.05*Math.exp(-x*x)*Math.exp(-Math.abs(g)/(w*1.7))}return y},f=(i,u,y)=>{for(let v of[-Ft,0,Ft])for(let _ of[-Ft,0,Ft])if(!(i.every(([w,x])=>w+v<-20||x+_<-20)||i.every(([w])=>w+v>Ft+20)||i.every(([,w])=>w+_>Ft+20))){e.beginPath(),i.forEach(([w,x],g)=>e.lineTo(w+v,x+_-u(g)/2));for(let w=i.length-1;w>=0;w--)e.lineTo(i[w][0]+v,i[w][1]+_+u(w)/2*y);e.fill()}};e.fillStyle=`rgb(${n})`,e.fillRect(0,0,Ft,Ft);for(let[i,u,y,v,_,w]of Bv)for(let x=0;x<i;x++){let g=h()*Ft,b=h()*Ft,S=d(u,y),k=d(v,_),z=(h()-.5)*5,p=9;e.fillStyle=`rgba(${o[Math.floor(h()*o.length)]},${(w*d(.55,1)).toFixed(2)})`,f(Array.from({length:p+1},(E,M)=>{let T=g+(M/p-.5)*S;return[T,l(T,b+z*(M/p-.5))]}),E=>k*Math.sin(Math.PI*(.06+.88*E/p))**.6,1)}for(let i=0;i<r;i++){let u=h()*Ft,y=h()*Ft,v=d(40,120),_=d(3,14);for(let w=0;w<26;w++){let x=h()+h()-1,g=h()+h()-1,b=d(10,62)*(1-.5*Math.abs(g)),S=d(.5,1.7),k=u+x*v,z=y+g*_;e.fillStyle=`rgba(${c[Math.floor(h()*c.length)]},${d(.35,.8).toFixed(2)})`,f(Array.from({length:6},(p,E)=>[k+(E/5-.5)*b,z+(h()-.5)*.7]),p=>S*Math.sin(Math.PI*(.08+.84*p/5)),1)}}for(let[i,u,y]of a)for(let v=5;v>0;v--)e.fillStyle=v>1?"rgba(52,41,35,.26)":"rgba(38,30,26,.6)",e.beginPath(),e.ellipse(i+v*.4,u,y*v*.22,y*v*.135,.06,0,7),e.fill();e.fillStyle="rgba(34,27,24,.86)";for(let[i,u,y]of s){let v=0,_=26,w=Array.from({length:_+1},(g,b)=>{let S=i+(b/_-.5)*y;return h()<.34&&(v+=(h()-.5)*3.4),[S,l(S,u+v+(b/_-.5)*9)]}),x=w.map((g,b)=>Math.max(.35,Math.sin(Math.PI*b/_)*d(.8,2.5)));f(w,g=>x[g],1)}}var Ml={};function Ou(e){if(Ml[e])return Ml[e];let t=document.createElement("canvas");t.width=t.height=Ft,Wv(t.getContext("2d"),e);let n=Ml[e]=new Fc(t);return n.name="painted "+e,n.wrapS=n.wrapT=_c,n.colorSpace=Ro,n}var kl={_broot:0,_bmeta:3,_sroot:6,_smeta:9,_leaf_pivot:12,_leaf_axis:15,_leaf_seed:18},zl=new Map,Tl=(e,t)=>!!(e.attributes[t]||e.userData.treeRows&&t in kl);function Cu(e,t){let n=e.attributes[t],o=e.userData.treeRows;if(n)return n;if(!o||!(t in kl))return null;let a=kl[t],{rows:s,ids:r}=o,c=(m,h)=>s[r.getX(m)*20+a+h];return{count:r.count,getX:m=>c(m,0),getY:m=>c(m,1),getZ:m=>c(m,2)}}function Fu(e,t,n){if(zl.get(t)?.rows!==n){let a=Math.ceil(n.length/4/1024),s=new Float32Array(1024*a*4);s.set(n);let r=new Lo(s,1024,a,Vo,ns);r.magFilter=r.minFilter=zo,r.needsUpdate=!0,zl.set(t,{rows:n,uniforms:{uTreeTab:{value:r},uTreeTabW:{value:1024}}})}e.userData.treeTable=t,e.userData.treeRows={rows:n,ids:e.attributes._tree_id}}var Rl=e=>e.userData.treeRows?zl.get(e.userData.treeTable).uniforms:null;var Ll=[0,2,3,0,3,4,0,4,1,0,6,5,0,7,6,0,1,7],Nv=[0,3,4,0,4,1,0,7,6,0,1,7],Pv=[0,3,1,0,1,6],Al=.72,Ho=[Ll,Nv,Pv],Jo=Ll.length,Iu=Jo/3;function qu(e,t){let n=0,o=e.length*Iu;for(;n<o;){let a=n+o>>1;e[a/Iu|0]>t?o=a:n=a+1}return n*3}function Gu(e,t,n){let o=e.index.array,a=o.length/Jo;if(!a||a>65536||!Number.isInteger(a))return null;let s=new Uint32Array(a),r=new Float32Array(a);for(let u=0;u<a;u++){let y=u*Jo,v=o[y];for(let w=1;w<Jo;w++)if(o[y+w]!==v+Ll[w])return null;let _=Math.min(4095,Math.max(0,t(v)*4096|0));s[u]=_<<16|u}s.sort();for(let u=0;u<a;u++)r[u]=t(o[(s[u]&65535)*Jo]);let c=qu(r,n),m=c/Jo,h=[],d=0,l=Math.ceil(m*Al),f=u=>u===2?l:m;Ho.forEach((u,y)=>{h.push(d),d+=f(y)*u.length});let i=new o.constructor(d);for(let u=0;u<m;u++){let y=o[(s[u]&65535)*Jo];Ho.forEach((v,_)=>{if(u<f(_))for(let w=0;w<v.length;w++)i[h[_]+u*v.length+w]=y+v[w]})}return e.setIndex(new e.index.constructor(i,1)),{split:c,seeds:r,at:h,lasts:l}}function Dl(e,{split:t,seeds:n,at:o,lasts:a},s,r,c){let m=qu(n,s)/Jo,h=c?2:Math.min(2,Math.floor(r)),d=Ho[h].length,l=h<2&&m*Jo===t?Math.floor(m*(r-h)):0;h===2?e.setDrawRange(o[2],Math.min(m,a)*d):e.setDrawRange(o[h]+l*d,(m-l)*d+(l?Math.min(l,h===1?a:l)*Ho[h+1].length:0))}var{sin:jn,cos:Os,min:Cs,max:Ca,abs:Wl,hypot:Fs,PI:Uu,exp:Ov,log:vw,floor:Vu,round:wr}=Math,Is=(e,t=0,n=1)=>Cs(n,Ca(t,e)),en=(e,t,n)=>e+(t-e)*n,Hl=1/2048,Bl=[[7,9],[6,8],[6,8]],$u=[.165,.285],Cv=e=>()=>{e=e+1831565813|0;let t=Math.imul(e^e>>>15,1|e);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296},yr=(e,t)=>[e[1]*t[2]-e[2]*t[1],e[2]*t[0]-e[0]*t[2],e[0]*t[1]-e[1]*t[0]],br=(e,t)=>e[0]*t[0]+e[1]*t[1]+e[2]*t[2],It=e=>{let t=Fs(e[0],e[1],e[2])||1;return[e[0]/t,e[1]/t,e[2]/t]};function Ku(e,t){let n=new DataView(t).getUint32(0,!0),o=JSON.parse(new TextDecoder().decode(new Uint8Array(t,4,n))),a=new Uint8Array(o.points*8),s=new Uint8Array(o.chains*8);e.decodeVertexBuffer(a,o.points,8,new Uint8Array(t,4+n,o.a)),e.decodeVertexBuffer(s,o.chains,8,new Uint8Array(t,4+n+o.a,o.b));let r=new Int16Array(a.buffer),c=new Uint16Array(s.buffer),m=[],h=0;for(let d=0;d<o.chains;d++){let l=[];for(let f=0;f<c[d*4];f++,h++)l.push([r[h*4]*Hl+jo[0]+1.5,r[h*4+1]*Hl+jo[1]+9,r[h*4+2]*Hl+jo[2],.001*Ov(r[h*4+3]/4096)]);m.push({P:l,row:c[d*4+1],leafy:c[d*4+2]>0,hand:c[d*4+2]-1,lobe:c[d*4+3]})}return{lobes:o.lobes,rows:o.rows,chains:m}}var Ps=It([.84,.242,.485]);function Fv(e,t,n,o,a){let s=Cv(o*7919+17),r=e.P,c=r.length,m=r[c-1],h=i=>{let u=Cs(i*(c-1),c-1.001),y=Vu(u);return[0,1,2].map(v=>en(r[y][v],r[y+1][v],u-y))},d=s()<.5?1:-1,l=It([(m[0]-t[0])/t[3]**2,(m[1]-t[1])/t[4]**2,(m[2]-t[2])/t[5]**2]),f=en(.82,1.18,s());for(let i=0;i<3;i++){let u=i>0,y=Bl[i][0]+Vu(s()*(Bl[i][1]-Bl[i][0]+1)),v=u?en(.16,.44,s())+.3*(i-1):.3,_=h(v),w=u?_:h(.7),x=u?m:h(1),g=It([0,1,2].map(D=>(w[D]-n[D])/n[3])),b=It([0,1,2].map(D=>g[D]*.7+l[D]*.7)),S=It([0,1,2].map(D=>b[D]+Ps[D]*.22+(D===1?.42:0)+(s()-.5)*.5)),k=It([0,1,2].map(D=>x[D]-_[D])),z=[0,1,2].map(D=>k[D]*(u?.35:1)+b[D]*.25+(D===1?-.42:0)+(D===0?.16:0)),E=(D=>{let L=br(D,S);return It(D.map((P,F)=>P-S[F]*L))})(z),M=yr(S,E),T=u?It(E.map((D,L)=>D*.55+M[L]*d*(i===1?.85:-.85))):E,A=yr(S,T);for(let D=0;D<y;D++){let L=D===y-1,P=D/(y-1),F=L?0:D%2?1:-1,H=u?(P-.5)*2.1:F*en(1.02,.52,P),I=u?_.map((oe,re)=>oe+T[re]*.035*s()):h(en(v,1,P)),W=(s()-.5)*.75,R=Os(H+(s()-.5)*.26),B=jn(H+(s()-.5)*.26),q=It([0,1,2].map(oe=>T[oe]*R+A[oe]*B+S[oe]*(.04+.1*s())+(oe===1?-.16:0))),C=[0,1,2].map(oe=>S[oe]-A[oe]*(F*.12+W)+(s()-.5)*.22),j=br(C,q),U=It(C.map((oe,re)=>oe-q[re]*j));a({at:I,axis:q,normal:U,long:en($u[0],$u[1],s())*f*(L?1.15:1-.16*Wl(P-.45)),wide:en(.28,.37,s()),seed:s(),bend:en(.15,.6,s()),fold:en(.06,.26,s()),out:b,mid:w})}}}var ju=It([Ps[0],Ps[1]+.75,Ps[2]]),Iv=(e,t)=>{let n=9;for(let o of t)n=Cs(n,Fs((e[0]-o[0])/o[3],(e[1]-o[1])/o[4],(e[2]-o[2])/o[5]));return Is((.9-n)/.34)},qv=(e,t,n)=>{let o=[(e[0]-t[0])/t[3],(e[1]-t[1])/t[4],(e[2]-t[2])/t[5]],a=n?[0,1,2].map(s=>(e[s]-n[s])/n[3]):[0,0,0];return Is(br(o,ju)*.85+br(a,ju)*.72,-1,1)},Gv=It([-.7,.7,-.1]),Uv=(e,t)=>Is(br([0,1,2].map(n=>(e[n]-t[n])/t[n+3]),Gv),-1,1),Vv=(e,t)=>wr((t*.5+.5)*255)*4+e,Kn={along:[0,1,.12,.4,.74,.12,.4,.74,.04,.25,.58,.88,.04,.25,.58,.88],across:[0,0,-.62,-1,-.64,.62,1,.64,-.36,-.9,-.9,-.36,.36,.9,.9,.36]};function $v(e,t){let n=[];for(let o of e)if(o.leafy){let a=n[o.hand]||={s:[0,0,0],n:0,tips:[],lobe:t[o.lobe]},s=o.P.at(-1);for(let r=0;r<3;r++)a.s[r]+=s[r];a.n++,a.tips.push(s)}return n.map(o=>{let a=o.s.map(m=>m/o.n),s=o.lobe,r=It([0,1,2].map(m=>(a[m]-s[m])/s[m+3]**2)),c=.3;for(let m of o.tips)c=Ca(c,Fs(m[0]-a[0],m[1]-a[1],m[2]-a[2]));return[...a.map((m,h)=>m-r[h]*.22*c-(h===1?.06:0)),c+.06]})}function jv({chains:e,lobes:t,rows:n},o=1){let a=[],s=$v(e,t);e.forEach((y,v)=>{y.leafy&&Fv(y,t[y.lobe],s[y.hand],v,_=>{_.seed<=o&&a.push({..._,row:y.row,lobe:t[y.lobe],hand:s[y.hand]})})});let r=a.length,c=Ho[0],m=Kn.along.length,h=new Float32Array(r*m*3),d=new Int8Array(r*m*4),l=new Uint16Array(r*m*2),f=new Uint16Array(r*m),i=new Uint32Array(r*c.length),u=new Float32Array((n.length+r)*20);return n.forEach((y,v)=>u.set(y,v*20)),a.forEach((y,v)=>{let{at:_,axis:w,normal:x,long:g,wide:b,bend:S,fold:k}=y,z=yr(w,x),p=n.length+v,E=p*20,M=Iv(y.mid,t);u.set(n[y.row],E),u.set(_,E+12),u.set(w,E+15),u[E+18]=y.seed,u[E+19]=Vv(Ca(-1,qv(y.mid,y.lobe,y.hand)-.95*M),Ca(-1,Uv(y.mid,y.lobe)-.55*M));for(let T=0;T<m;T++){let A=v*m+T,D=Kn.along[T],L=Kn.across[T],P=S*D,F=Os(P),H=jn(P),I=g*b*Wl(L),W=Math.sign(L);for(let R=0;R<3;R++)h[A*3+R]=_[R]+g*D*(w[R]*F-x[R]*H*.55)+z[R]*W*I*Os(k)+x[R]*I*jn(k),d[A*4+R]=wr(Is((x[R]*F+w[R]*H)*.94-z[R]*W*jn(k),-1,1)*127);l[A*2]=wr((L*.5+.5)*65535),l[A*2+1]=wr(D*65535),f[A]=p}for(let T=0;T<c.length;T++)i[v*c.length+T]=v*m+c[T]}),{n:r,position:h,normal:d,uv:l,id:f,index:i,table:u}}function Kv({chains:e},t=!1){let n=[],o=[],a=[],s=[],r=[],c=[],m=[],h=[],d=0;for(let l of e){let f=l.P[0][3],i=t?f>.1?9:f>.045?6:f>.016?4:3:f>.1?14:f>.045?9:f>.016?6:3,u=t&&l.leafy?[l.P[0],l.P.at(-1)]:l.P,y=u.length,v=null,_=0;for(let w=0;w<y;w++){let x=u[Ca(0,w-1)],g=u[Cs(y-1,w+1)],b=It([g[0]-x[0],g[1]-x[1],g[2]-x[2]]);v||(v=Wl(b[1])<.9?[0,1,0]:[1,0,0]);let S=It(yr(b,v)),k=yr(S,b);v=k,w&&(_+=Fs(u[w][0]-u[w-1][0],u[w][1]-u[w-1][1],u[w][2]-u[w-1][2]));for(let z=0;z<=i;z++){let p=z/i*2*Uu,E=Os(p),M=jn(p),T=u[w][3]*(f>.045?1+.07*jn(3*p+_*1.7)+.05*jn(5*p-_*2.3):1);for(let A=0;A<3;A++){let D=S[A]*E+k[A]*M;n.push(u[w][A]+D*T),o.push(wr(D*127))}o.push(0),a.push(z/i*2*Uu*Ca(.05,f)*.97,_*.16),s.push(l.row),r.push(u[w][3]),c.push(36+E*f,9.6+_*1.05+l.row*1.3,M*f)}if(w)for(let z=0;z<i;z++){let p=d+(w-1)*(i+1)+z,E=p+i+1,M=[p,p+1,E,E,p+1,E+1];m.push(...M),f>.02&&h.push(...M)}}d+=y*(i+1)}return{position:Float32Array.from(n),normal:Int8Array.from(o),uv:Float32Array.from(a),id:Uint16Array.from(s),girth:Float32Array.from(r),grain:Float32Array.from(c),near:Uint32Array.from(m),far:Uint32Array.from(h)}}function Xu(e,{keep:t,phone:n}){let o=jv(e,t),a=Kv(e,n),s=new Ue,r=new Ue,c=(m,h,d,l,f=!1)=>m.setAttribute(h,new be(d,l,f));c(s,"position",a.position,3),c(s,"normal",a.normal,4,!0),c(s,"uv",a.uv,2),c(s,"_tree_id",a.id,1),c(s,"_girth",a.girth,1),c(s,"color",Uint8Array.from({length:a.girth.length*4},(m,h)=>h%4===3?255:Nf[h%4]*255*Pf(a.position[(h>>2)*3+1])),4,!0),c(s,"_grain",a.grain,3),s.setIndex(new be(a.near,1)),c(r,"position",o.position,3),c(r,"normal",o.normal,4,!0),c(r,"uv",o.uv,2,!0),c(r,"_tree_id",o.id,1),r.setIndex(new be(o.index,1));for(let m of[s,r])Fu(m,"crown",o.table),m.computeBoundingBox(),m.computeBoundingSphere();return{wood:s,leaf:r,far:new be(a.far,1),box:new Ye(new X(...jo)).union(s.boundingBox).union(r.boundingBox),leaves:o.n}}var qs=[2,0,8,3,2,9,4,3,10,1,4,11,0,5,12,5,6,13,6,7,14,7,1,15],Yu=4.5,Qu=2600;function Xv(e,t,n,o){let a=e.length/3,s=[],r=new Uint32Array(33),c=n,m=h=>{let d=e[h*3]-t.x,l=e[h*3+1]-t.y,f=e[h*3+2]-t.z;return d*d+l*l+f*f};for(let h=0;h<a;h++){let d=Math.sqrt(m(h))/n;d<1&&r[Math.floor(d*32)+1]++}for(let h=1,d=0;h<33;h++)if(d+=r[h],d>o){c=n*(h-1)/32;break}for(let h=0;h<a;h++)m(h)<c*c&&s.push(h);return s}function Zu(e){let t=e.geometry,n=Kn.along.length,{rows:o,ids:a}=t.userData.treeRows,s=a.count/n,r=new Float32Array(s*3);for(let f=0;f<s;f++){let i=a.getX(f*n)*20+12;for(let u=0;u<3;u++)r[f*3+u]=o[i+u]}let c=new Ue,m=new be(new Uint32Array(Qu*qs.length),1);Object.assign(c.attributes,t.attributes),c.userData={...t.userData,dynamic:!0},c.setIndex(m),c.boundingSphere=t.boundingSphere,c.boundingBox=t.boundingBox,c.setDrawRange(0,0);let h=new Ae(c,e.material),d=new X,l=new X(1e6,0,0);return h.name="leaf rims",h.visible=!1,h.castShadow=!1,h.receiveShadow=e.receiveShadow,h.renderOrder=e.renderOrder,e.add(h),{mesh:h,update(f){if(e.worldToLocal(d.copy(f.position)),d.distanceTo(c.boundingSphere.center)>c.boundingSphere.radius+Yu){h.visible=!1,l.x=1e6;return}if(d.distanceToSquared(l)<.04)return;l.copy(d);let i=Xv(r,d,Yu,Qu),u=m.array,y=0;for(let v of i)for(let _ of qs)u[y++]=v*n+_;c.setDrawRange(0,y),h.visible=y>0,m.clearUpdateRanges(),m.addUpdateRange(0,y),m.needsUpdate=!0}}}var Be={keep:.8,least:.4,own:1.14,near:17,far:26,middle:[30.5,9.6,-3],round:[8,13],deep:[4.2,2.2],grown:.08,edge:[.03,.2],clear:[.07,.19]},Yv=[...Ho[0],...qs],Qv=[0,9,13,9,14,13,9,10,14,10,15,14,10,11,15,11,1,15],Zv=[Yv,Qv,Ho[1],Ho[2]],Sr=12,tn=256,vt=e=>{let t=String(e);return t.includes(".")?t:t+"."},_r=(e,t,n)=>{let o=Math.min(Math.max((n-e)/(t-e),0),1);return o*o*(3-2*o)},Jv=`uniform vec3 uLeafView;
float leafSize(vec3 at,float seed,vec3 eye){
  float share=mix(uLeafView.x,${vt(Be.least)},smoothstep(uLeafView.y,uLeafView.z,distance(at,eye))), more=(share-${vt(Be.least)})/${vt(+(Be.keep-Be.least).toFixed(3))};
  return mix(uLeafScale,${vt(Be.own)},more)*(seed<${vt(Be.least)}?1.:clamp((share-seed)/${vt(Be.grown)},0.,1.));
}
`;function ex(e){let t=Math.max(e-4.6,1.5)+Be.deep[0];return{near:Be.keep+(Be.least-Be.keep)*_r(Be.near,Be.far,e),from:t,to:t+Be.deep[1]}}var tx=(e,t)=>e.replace(/^[ \t]*#include <(?!common>)[^>]*>/gm,"").replace("#include <common>",()=>Hc.common).replace(/\b(attribute|varying) /g,"")+Jv+`
layout(location=0) out highp vec4 A; layout(location=1) out highp vec4 B; layout(location=2) out highp vec4 C; layout(location=3) out highp vec4 D;
uniform sampler2D uLeafRest; uniform vec3 uLeafEye; uniform float uLeafFirst;
#define cameraPosition uLeafEye
#define inverseTransformDirection(v,m) (v)
void main(){
  ivec2 c=ivec2(gl_FragCoord.xy); _tree_id=uLeafFirst+float(c.y*${tn}+c.x); vec2 uv=vec2(.5); vec4 rest=texelFetch(uLeafRest,c,0);
  vec3 pivot=_leaf_pivot, anchor=treeAnchor(pivot); mat3 m=trunkRotation(anchor.y)*boughRotation()*shootRotation()*leafMotion(); vec3 now=moveTrunk(moveBranch(pivot),anchor), transformedNormal=m*rest.xyz;
  float w=.5*sqrt(max(.04,1.+m[0][0]+m[1][1]+m[2][2])), size=1.06*leafSize(pivot,_leaf_seed,uLeafEye)*leafUnder(pivot);

  float front=(mix(uLeafView.x,${vt(Be.least)},smoothstep(uLeafView.y,uLeafView.z,distance(pivot,uLeafEye)))-${vt(Be.least)})/${vt(+(Be.keep-Be.least).toFixed(3))};
  size*=mix(1.,smoothstep(${Be.edge.map(vt)},abs(dot(rest.xyz,normalize(uLeafEye-pivot)))),front);

  float half_=(uLeafView.x-${vt(Be.least)})/${vt(+(Be.keep-Be.least).toFixed(3))}, off=4.*half_*(1.-half_)*step(fract(_leaf_seed*91.7),${vt(Be.clear[0])})*smoothstep(.45,.8,canopySkin(pivot));
  now+=off*${vt(Be.clear[1])}*(.5+fract(_leaf_seed*37.3))*normalize(pivot-vec3(${Be.middle.map(vt)}));
  vShCoord=uShMatrix*vec4(now+m*normalize(_leaf_axis)*.12,1.);
${El(t,!0).replace(/^\{/,"").replace(/\}\s*$/,"")}
  A=vec4(vec3(m[1][2]-m[2][1],m[2][0]-m[0][2],m[0][1]-m[1][0])/(4.*w),w)*sqrt(size); B=vec4(now-pivot,vLeafLie.w); C=vLeafShade;
  D=vec4(vLeafThrough.x,vLeafOwn.z>1.5?-1.-vLeafThrough.z:vLeafThrough.z,vLeafLie.x,floor(clamp(vLeafOwn.w,0.,1.)*63.)+min(vLeafLie.z*.5,.98));
}
`,ox=`#include <common>
#include <fog_pars_vertex>
attribute float _tree_id; varying vec4 vLeafShade, vLeafThrough, vLeafOwn, vLeafLie;
uniform highp sampler2D uLeafRest, uLeafSeat, uLeafA, uLeafB, uLeafC, uLeafD; uniform float uLeafFirst, uOilLive; uniform vec3 uOilSun;
void main(){
  int i=int(_tree_id-uLeafFirst+.5); ivec2 c=ivec2(i%${tn},i/${tn}); vec4 seat=texelFetch(uLeafSeat,c,0), a=texelFetch(uLeafA,c,0), b=texelFetch(uLeafB,c,0), d=texelFetch(uLeafD,c,0);
  vec3 v=position-seat.xyz, to=seat.xyz-cameraPosition; float away=length(to), ${_l}, found=step(d.y,-.5); to/=away;
  vec3 transformed=seat.xyz+b.xyz+v*(a.w*a.w-dot(a.xyz,a.xyz))+2.*(a.xyz*dot(a.xyz,v)+a.w*cross(a.xyz,v));
  vLeafShade=texelFetch(uLeafC,c,0); vLeafThrough=vec4(d.x,to.y,found>.5?-1.-d.y:d.y,smoothstep(.30,.88,dot(to,normalize(mix(vec3(.840,.242,.485),uOilSun,uOilLive)))));
  vLeafOwn=vec4(uv.x*2.-1.,uv.y,seat.w+2.*found,floor(d.w)/63.); vLeafLie=vec4(d.z,near,2.*fract(d.w),b.w);
  vec4 mvPosition=modelViewMatrix*vec4(transformed,1.); gl_Position=projectionMatrix*mvPosition;
  #include <fog_vertex>
}
`,Ju=(e,t,n)=>{let o=new Lo(e,t,n,Vo,ns);return o.magFilter=o.minFilter=zo,o.needsUpdate=!0,o},Nl=new WeakMap;function Pl(e){if(Nl.has(e))return Nl.get(e);let t=nx(e.getContext());return Nl.set(e,t),t}function nx(e){if(!(e.getExtension("EXT_color_buffer_float")||e.getExtension("EXT_color_buffer_half_float"))||e.getParameter(e.MAX_DRAW_BUFFERS)<4)return!1;let t=e.getParameter(e.FRAMEBUFFER_BINDING),n=e.getParameter(e.TEXTURE_BINDING_2D),o=e.createFramebuffer(),a=[];e.bindFramebuffer(e.FRAMEBUFFER,o);for(let r=0;r<4;r++){let c=e.createTexture();a.push(c),e.bindTexture(e.TEXTURE_2D,c),e.texStorage2D(e.TEXTURE_2D,1,e.RGBA16F,4,4),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+r,e.TEXTURE_2D,c,0)}let s=e.checkFramebufferStatus(e.FRAMEBUFFER)===e.FRAMEBUFFER_COMPLETE;e.bindFramebuffer(e.FRAMEBUFFER,t),e.bindTexture(e.TEXTURE_2D,n),e.deleteFramebuffer(o);for(let r of a)e.deleteTexture(r);return s}function ed(e){let t=Kn.along.length,n=e.geometry,{rows:o,ids:a}=n.userData.treeRows,s=a.count/t,r=a.getX(0),c=Math.ceil(s/tn),m=new Float32Array(tn*c*4),h=new Float32Array(tn*c*4),d=Math.ceil(s/Sr),l=new Float32Array(d*4),f=n.attributes.normal;for(let C=0;C<s;C++){let j=(r+C)*20+12,U=Math.hypot(f.getX(C*t),f.getY(C*t),f.getZ(C*t))||1;m.set([o[j],o[j+1],o[j+2],o[j+6]],C*4),h.set([f.getX(C*t)/U,f.getY(C*t)/U,f.getZ(C*t)/U,0],C*4)}for(let C=0;C<d;C++){let j=C*Sr,U=Math.min(s,j+Sr),oe=[0,0,0],re=0;for(let J=j;J<U;J++)for(let Q=0;Q<3;Q++)oe[Q]+=m[J*4+Q]/(U-j);for(let J=j;J<U;J++)re=Math.max(re,Math.hypot(m[J*4]-oe[0],m[J*4+1]-oe[1],m[J*4+2]-oe[2]));l.set([...oe,re+.45],C*4)}let i=new Ue,u=new be(new Uint32Array(s*30),1);for(let C of["position","uv","_tree_id"])i.setAttribute(C,n.attributes[C]);i.setIndex(u),i.userData.dynamic=!0,i.boundingSphere=n.boundingSphere,i.boundingBox=n.boundingBox,i.setDrawRange(0,0);let y=new vn(tn,c,{count:4,type:To,format:Vo,minFilter:zo,magFilter:zo,depthBuffer:!1}),[v,_,w,x]=y.textures,g={uLeafRest:{value:Ju(h,tn,c)},uLeafSeat:{value:Ju(m,tn,c)},uLeafFirst:{value:r},uLeafA:{value:v},uLeafB:{value:_},uLeafC:{value:w},uLeafD:{value:x},uLeafEye:{value:new X},uLeafView:{value:new X}},b=e.material.clone(),S=new mo,k=new Ac,z=new Ae(new Qt(2,2));z.frustumCulled=!1,S.add(z);let p=null,E=!1;b.name="crown view",b.customProgramCacheKey=()=>"crown-view",b.onBeforeCompile=(C,j)=>{e.material.onBeforeCompile(C,j);let U=C.vertexShader.slice(0,C.vertexShader.indexOf("void main() {"));Object.assign(C.uniforms,g),p||=new et({glslVersion:rr,uniforms:C.uniforms,vertexShader:"void main(){ gl_Position=vec4(position.xy,0.,1.); }",fragmentShader:tx(U,`mix(${vt(Oa.phone)},${vt(Oa.view)},(uLeafView.x-${vt(Be.least)})/${vt(+(Be.keep-Be.least).toFixed(3))})`),depthTest:!1,depthWrite:!1,blending:xc}),z.material=p,C.vertexShader=ox,C.fragmentShader=`#define LEAF_NEAR
`+C.fragmentShader};let M=new Ae(i,b);M.name="crown view",M.visible=!1,M.castShadow=!1,M.renderOrder=e.renderOrder,e.add(M);let T=new X,A=new X(1e6,0,0),D=new X,L=new X,P=new Float32Array(d),F=new Uint32Array(d),H=new Uint32Array(66),I=new Je,W=new ze,R={mesh:M,paper:y,uniforms:g,on:!1,leaves:0,built:0,update:q};function B(C){if(!p)return;let j=C.getRenderTarget(),U=C.autoClear;C.getViewport(I),C.getSize(W),C.autoClear=!1;try{C.setRenderTarget(y),C.render(S,k),E=!0}finally{C.setRenderTarget(j),C.autoClear=U}}function q(C,j){e.worldToLocal(T.copy(C.position));let[U,oe,re]=Be.middle,J=Math.hypot(T.x-U,T.y-oe,T.z-re),Q=ex(J);if(R.on=!!p&&J<Be.far,g.uLeafEye.value.copy(T),g.uLeafView.value.set(Q.near,Q.from,Q.to),(R.on||!E)&&B(j),!R.on)return A.x=1e6,!1;C.getWorldDirection(D);let se=C.projectionMatrix.elements,ue=se[5]+7*se[0];if(T.distanceToSquared(A)<.06&&D.dot(L)>.9962&&ue===R.lens)return!0;A.copy(T),L.copy(D),R.lens=ue,R.built++,C.updateMatrixWorld();let ae=C.matrixWorldInverse.elements,ge=[se[0],se[5]].map(ie=>{let ne=Math.min(Math.atan(1/ie)+.157,1.5);return[Math.cos(ne),Math.sin(ne)]}),Z=Math.max(J-6.5,0),ee=64/13,V=0;H.fill(0);for(let ie=0;ie<d;ie++){let ne=l[ie*4],K=l[ie*4+1],te=l[ie*4+2],le=l[ie*4+3],Se=Math.hypot(ne-T.x,K-T.y,te-T.z);if(P[ie]=-1,Se>le+1.2){let Ee=Math.abs(ae[0]*ne+ae[4]*K+ae[8]*te+ae[12]),_e=Math.abs(ae[1]*ne+ae[5]*K+ae[9]*te+ae[13]),Te=-(ae[2]*ne+ae[6]*K+ae[10]*te+ae[14]);if(Ee*ge[0][0]-Te*ge[0][1]>le||_e*ge[1][0]-Te*ge[1][1]>le)continue}let we=Math.min(63,Math.max(0,(Se-Z)*ee|0));P[ie]=we,H[we+1]++}for(let ie=0;ie<64;ie++)H[ie+1]+=H[ie];let O=H[64];for(let ie=0;ie<d;ie++)P[ie]>=0&&(F[H[P[ie]]++]=ie);let Y=u.array,fe=_r(20,Be.far-.5,J);R.leaves=0;for(let ie=0;ie<O;ie++)for(let ne=F[ie]*Sr,K=Math.min(s,ne+Sr);ne<K;ne++){let te=m[ne*4+3];if(te>Q.near+.03)continue;let le=m[ne*4]-T.x,Se=m[ne*4+1]-T.y,we=m[ne*4+2]-T.z,Ee=Math.sqrt(le*le+Se*Se+we*we),_e=Q.near+(Be.least-Q.near)*_r(Q.from,Q.to,Ee-.3);if(te>_e+.012)continue;let Te=Ee+(J-Ee)*fe,ye=te/_e,De=_r(14,21,Te)+_r(18,30,Te),Qe=De>ye?De-1>ye?3:2:Ee<Be.round[0]+(Be.round[1]-Be.round[0])*ye?0:1;if(Qe===3&&ye>Al&&fe>.5)continue;let Ge=Zv[Qe],Ke=ne*t;for(let Ot=0;Ot<Ge.length;Ot++)Y[V++]=Ke+Ge[Ot];R.leaves++}return i.setDrawRange(0,V),u.clearUpdateRanges(),u.addUpdateRange(0,V),u.needsUpdate=!0,!0}return R}var td=`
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
`;var{sin:od,cos:Ol,tan:ax,abs:rx,min:Gs,max:sx}=Math,nt=(e,t,n)=>new X(e,t,n),Fa=.3176,Us=[[.0149,.0735],[.1634,.0662],[.3711,.1197]].map(([e,t])=>({y:-.1575,z:e,w:t,t:.0605,l:1.0776})),nd=[{y:.673,z:-.39,w:.1425,t:.04},{y:.362,z:-.289,w:.1375,t:.039},{y:.106,z:-.208,w:.098,t:.0375}].map((e,t)=>({...e,l:1.063-.004*t})),on={x:.8797,w:.065,t:.0665,z0:-.237,y:[-.296,.8125]},Mn={x:.858,w:.051,y:-.2602,t:.0423,z:[-.15,.47]},xt={x:.8925,w:.057,t:.0605,top:-.226,foot:-.839,z:[[-.0075,-.373],[.313,.373]],from:-.3},nn={x:.8945,w:.0355,y:-.6145,t:.0585,z:[-.135,.44]},ix=90,lx=gn;function ad(e=nt(1,1,1),t=!1,n=()=>xt.foot){let{piece:o,bolt:a,mesh:s}=ba(e,t,ix),r=nt(1,0,0),c=nt(0,Ol(Fa),-od(Fa));Us.forEach((l,f)=>o(1+f,nt(-l.l+.004*f,l.y,l.z),nt(l.l-.003*f,l.y,l.z),nt(0,0,1),l.w,l.t,{r:.014,rows:26,dark:(i,u,y,v)=>{let _=v>.3?f<2:v<-.3?f>0:!1,w=(u+l.t)/(2*l.t);return(_?1-.72*Gs(1,w*1.8):1)*(u>0?.72:1)}})),nd.forEach((l,f)=>o(4+f,nt(-l.l,l.y,l.z),nt(l.l,l.y,l.z),c,l.w,l.t,{r:.014,rows:f?26:46,dark:(i,u,y,v)=>v<-.3&&f<2?.62:v>.3&&f>0?.8:1}));for(let l of[-1,1]){let f=ax(Fa),i=u=>nt(l*on.x,u,on.z0-f*1.013*u);o(l>0?7:8,i(on.y[0]),i(on.y[1]),r,on.w,on.t,{rows:14,r:.013,dark:(u,y,v,_,w)=>((on.y[0]+on.y[1])/2+v*Ol(Fa)<-.1?.72:1)*(w<-.3||w>.3?1:.94)}),o(l>0?9:10,nt(l*Mn.x,Mn.y,Mn.z[0]),nt(l*Mn.x,Mn.y,Mn.z[1]),r,Mn.w,Mn.t,{rows:8,dark:()=>.62}),xt.z.forEach(([u,y],v)=>{let _=b=>nt(l*xt.x,b,u+y*(xt.from-b)),w=()=>{let b=xt.foot;for(let S=0;S<4;S++)b=sx(xt.foot-.6,Gs(xt.foot,n(l*xt.x,u+y*(xt.from-b))-.05));return b},x=w(),g=_(xt.top).distanceTo(_(x))/2;o(11+v*2+(l>0?0:1),_(xt.top),_(x),r,xt.w,xt.t,{rows:8,r:.013,dark:(b,S,k)=>.66+.34*Gs(1,(k+g)/.1)})}),o(l>0?15:16,nt(l*nn.x,nn.y,nn.z[0]),nt(l*nn.x,nn.y,nn.z[1]),r,nn.w,nn.t,{rows:7,r:.01,caps:[0,0],dark:(u,y,v)=>.7+.3*Gs(1,(.2875-rx(v)-.055)/.05)})}let m=0,h=nt(0,od(Fa),Ol(Fa));for(let l of[-1,1]){for(let[f,i]of[[0,[0]],[1,[0]],[2,[-.048,.046]]])for(let u of i)a(nt(l*(.872+.006*lx(m)),Us[f].y+Us[f].t-4e-4,Us[f].z+u),nt(0,1,0),m++);nd.forEach((f,i)=>{for(let u of i<2?[-.055,.055]:[0])a(nt(l*on.x,f.y,f.z).addScaledVector(c,u).addScaledVector(h,f.t-4e-4),h,m++)});for(let f of[-.288])for(let[i,u]of xt.z)a(nt(l*(xt.x+xt.w-4e-4),f,i+u*(xt.from-f)),nt(l,0,0),m++);for(let f of[-.119,.426])a(nt(l*(xt.x+xt.w-4e-4),nn.y,f),nt(l,0,0),m++)}let d=s();return d.computeBoundingSphere(),d.boundingBox=new Ye(nt(-1.081,-.841,-.567),nt(1.08,.839,.564)).applyMatrix4(new Re().makeScale(1/e.x,1/e.y,1/e.z)),d}var rd=Sa+`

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
`;function sd(e,t,n,o,a){e.onBeforeCompile=s=>{Object.assign(s.uniforms,{uBenchSun:t,uBenchLive:a,uShMatrix:n.matrix,uShMap:n.map,uShNear:n.near,uShSize:n.size,uShOn:n.on,uShLite:n.lite}),s.vertexShader=`uniform mat4 uShMatrix; uniform vec3 uBenchSun; uniform float uBenchLive; attribute vec4 oak, oakHalf; varying vec3 vBenchNormal; varying vec4 vShCoord, vOak, vOakHalf;
`+s.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
      vBenchNormal=inverseTransformDirection(normalize(normalMatrix*normal),viewMatrix);
      vOak=oak; vOakHalf=oakHalf;
      vec3 benchWorld=(modelMatrix*vec4(position,1.)).xyz;

      float skim=1.-clamp(dot(vBenchNormal,normalize(mix(vec3(.840,.242,.485),uBenchSun,uBenchLive))),0.,1.);
      vShCoord=uShMatrix*vec4(benchWorld+vBenchNormal*mix(.015,.055,skim),1.);`),s.fragmentShader=`uniform vec3 uBenchSun; uniform float uBenchLive; varying vec3 vBenchNormal; varying vec4 vOak, vOakHalf;
`+rd+o+s.fragmentShader.replace("#include <opaque_fragment>",`
      vec3 key=normalize(mix(vec3(.840,.242,.485),uBenchSun,uBenchLive));
      float facing=sceneFacing(vBenchNormal,key);
      shFaces=facing; float visibility=mix(1.,meadowShadow(),uBenchLive);
      float sunlight=facing*visibility;
      vec3 wood=benchOak(vOak,vOakHalf,vBenchNormal,smoothstep(.08,.78,sunlight));

      vec3 around=mix(vec3(.88,.96,.70),vec3(1.38,1.56,1.80),smoothstep(-.6,1.,vBenchNormal.y));
      outgoingLight=wood*mix(.60*around,vec3(1.48),pow(sunlight,1.12))*sceneShadowContrast(sunlight);
      outgoingLight=mix(outgoingLight,vec3(.46,.315,.175)*mix(.50,1.12,max(sunlight,.55*visibility)),.72*benchEdge(vOak,vOakHalf));
      #include <opaque_fragment>`)},e.customProgramCacheKey=()=>"bench-oak-laid"}var{abs:Xn,sin:Vs,cos:id,pow:ld,max:Ia}=Math;function fd(e){let t=0;for(let n=0;n<e.count;n++){if(Xn(e.getY(n))>.002)continue;let o=e.getX(n),a=e.getZ(n),s=_t.x[o<0?0:1],r=_t.z[a<0?0:1];Xn(o-s)>.17||Xn(a-r)>.13||(e.setX(n,s+(o<0?.082:-.082)),e.setZ(n,r+(a<0?.082:-.082)),t++)}return t&&(e.needsUpdate=!0),t}var ud={reach:.215,drop:.046},cx=(e,t)=>Ia(0,1+(e*.83+t*1.17)/ud.reach);function dd(e,t,n){let r=[],c=[];function m(i,u,y,v,_){let w=i*e*.5,x=u*n*.5,g=Xn(w),b=Xn(x),S=.082,k=Ia(0,g-e*.5+S),z=Ia(0,b-n*.5+S),p=1-S/Ia(S,Math.sqrt(k*k+z*z)),E=Math.exp(-10*(w-.034)*(w-.034)),M=ld(Ia(0,u),6),T=(W,R)=>Ia(0,1-Xn(w-W)/R),A=M*(.023*T(-.49,.094)+.012*T(-.254,.042)+.027*T(.49,.061)+.009*T(.394,.092)),D=.0016*Vs(17*w+7*x)+.0012*Vs(4*w-22*x+.7),L=ld(Xn(i),6),P=t*.5-v+D-.007*E-.003*M-A*_-ud.drop*cx(w-e*.5,x-n*.5)*(v<.1?1:0),F=.001*id(32*w+3*x)+.001*Vs(12*w+7*x),H=w-i*(y+k*p)-i*L*(.006+.003*id(14*x)+.001*Vs(19*x+P*74)),I=x-u*(y+z*p)-M*(.006+.01*E+F+A*_*.69);return r.push(H,P,I),r.length/3-1}for(let i=0;i<=16;i++)for(let u=0;u<=36;u++){let y=m(2*u/36-1,2*i/16-1,.034,0,0);!u||!i||(u===1&&i===1||u===36&&i===16?c.push(y-37-1,y-1,y,y-37-1,y,y-37):c.push(y-37-1,y-1,y-37,y-37,y-1,y))}let h=[];for(let i=0;i<36;i++)h.push(i);for(let i=0;i<16;i++)h.push(i*37+36);for(let i=36;i>0;i--)h.push(592+i);for(let i=16;i>0;i--)h.push(i*37);let d=h;for(let[i,u,y]of[[.012,.004,.42],[.003,.013,.94],[0,.029,.81],[-.003,.071,.17],[-.014,.153,0],[-.014,t,0]]){let v=h.map(_=>m(2*(_%37)/36-1,2*Math.floor(_/37)/16-1,i,u,y));for(let _=0;_<v.length;_++){let w=(_+1)%v.length;c.push(d[_],d[w],v[_],d[w],v[w],v[_])}d=v}let l=m(0,0,0,t,0);for(let i=0;i<d.length;i++)c.push(d[i],d[(i+1)%d.length],l);let f=new Ue;return f.setAttribute("position",new ut(r,3)),f.setIndex(c),f.computeVertexNormals(),f}var cd=e=>`vec3[${e.length}](${e.map(t=>`vec3(${t.map(n=>{let o=String(n);return/\./.test(o)?o:o+"."}).join(",")})`).join(",")})`,fx=[[-.6,-.16,.34],[-.5,.16,.78],[-.22,-.19,.6],[-.15,.2,.98],[.17,-.17,.42],[.27,.19,.74],[.5,-.12,.92],[.6,.13,.5]],ux=[[-.62,-.1,.62],[-.4,-.03,.22],[-.33,-.17,.48],[-.08,-.07,.8],[.16,-.16,.3],[.29,-.04,.56],[.5,-.13,.9],[.64,-.05,.34]];function md(e){let t=e.onBeforeCompile,n=e.customProgramCacheKey.bind(e);e.map=null,e.vertexColors=!1,e.color.set(16777215),e.onBeforeCompile=o=>{t(o),o.vertexShader=`varying vec3 vStone;
`+o.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vStone=position;`),o.uniforms.uWoodTile=st,o.fragmentShader=Rt+`varying vec3 vStone;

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
        const vec3 TREAD[8]=${cd(fx)}, FRONT[8]=${cd(ux)};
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
        diffuseColor.rgb=stone;
      `)},e.customProgramCacheKey=()=>n()+"-limestone"}var pd=`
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
}`;var dx=`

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
}`,mx=`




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
bool shutterAt(vec3 p){ return p.z< -7.7&&p.y>2.7&&p.y<4.112&&min(abs(abs(p.x-4.6655)-.857),abs(abs(p.x+1.6345)-.857))<.262; }`;function $s(e,t,n,o,a,s=null,r=!1){e.onBeforeCompile=c=>{Object.assign(c.uniforms,{uGardenSun:t,uGardenLive:a,uShMatrix:n.matrix,uShMap:n.map,uShNear:n.near,uShSize:n.size,uShOn:n.on,uShLite:n.lite}),r&&(c.uniforms.uTimber=ws(),c.uniforms.uWoodTile=st,c.vertexShader=`varying vec3 vPlank;
`+c.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vPlank=position;`),c.fragmentShader=`uniform mat4 modelMatrix;
`+wa+ys+mx+dx+Rt+pd+ef+`varying vec3 vPlank;
`+c.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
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
        }`)),r&&(c.uniforms.uGardenBrush=$o()),s&&(c.uniforms.uSillFlowerDetail={value:s},c.vertexShader=`varying vec2 vSillUv; varying float vSillHeight;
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
      ${r?"if(vPlank.z< -7.)outgoingLight+=diffuseColor.rgb*porchLight(vPlank,vGardenNormal*mat3(modelMatrix),1./gl_FragCoord.w)*1.7;":""}
      ${s?`

      vec3 detail=texture2D(uSillFlowerDetail,vSillUv).rgb;
      float value=max(detail.r,max(detail.g,detail.b));
      float pigmentDetail=.36+.86*smoothstep(.015,.72,value);
      float foliage=smoothstep(1.14,1.19,vSillHeight);
      outgoingLight*=mix(.96,pigmentDetail,foliage);`:""}
      #include <opaque_fragment>`)},e.customProgramCacheKey=()=>"garden-paint-v924-"+!!s+"-"+r}var{cos:px,sin:js,PI:hx}=Math,vx=1.09;function hd(){let e=fs({lod:!0}),t=[],n=new Ut,o=new Ut,a=po(0,0,0),s=(f,i,u)=>n.set(f).lerp(o.set(i),u),r=[{vertex:0,near:0,far:0}],c=0,m=0;function h(f,i,u=1,y=0,v=0,_=0,w=0){let x=e.point(a.set(f.x+c,f.y-m,f.z),i,u);return t.push(Math.round(127*y),Math.round(127*v),_,Math.round(125*js(w*19.3))),x}e.grid(3,24,(f,i)=>{h(po(3.71+1.91*f,vx+.007*js(hx*i)+.0035*js(41*f+4*i)+.003*px(29*i+23*f),-8.178+.332*i),s(4140828,5915949,Math.min(1,i*1.55)),.62+.17*js(31*f+6*i),2*f-1,i,-85,0)},[3,3]);for(let[f,i]of[[sl,0],[5.838,.043]])r.push(e.mark()),c=f-sl,m=i,If(e,h,s);let d=e.finish("The boxes under the windows");return d.geometry.setAttribute("floret",new Rc(new Int8Array(t),4,!0)),xx(d,r,e.mark()),d}function xx(e,t,n){let o=e.geometry,a=o.attributes.position,s=po(0,0,0),r=po(0,0,0),{near:c,far:m}=e.userData.lod,h=new Re,d=new Tt;for(let u=0;u<t.length;u++){let y=t[u],v=(t[u+1]??n).vertex;y.box=new Ye;for(let _=y.vertex;_<v;_++)y.box.expandByPoint(s.fromBufferAttribute(a,_));y.box.expandByScalar(.1),y.wide=y.box.clone().expandByScalar(.15)}let l=!1,f=!1,i=null;e.onBeforeRender=(u,y,v)=>{if(o.drawRange.start||o.drawRange.count!==1/0||v.isArrayCamera||o.index!==c&&o.index!==m)return;r.setFromMatrixPosition(v.matrixWorld);let _=o.index===c?"near":"far";_==="near"&&t.every(k=>k.box.getCenter(s).applyMatrix4(e.matrixWorld).distanceToSquared(r)>36)&&(_="far",o.setIndex(m),f=!0),h.multiplyMatrices(v.projectionMatrix,v.matrixWorldInverse).multiply(e.matrixWorld),d.setFromProjectionMatrix(h);let w=0,x=t.length;i||=bs(new Re);let g=!e.userData.seenThrough?.()&&i.from(s.copy(r).applyMatrix4(h.copy(e.matrixWorld).invert())),b=k=>!d.intersectsBox(k.box)||g&&i.self.hides(k.wide);for(;w<x&&b(t[w]);)w++;for(;x>w+1&&b(t[x-1]);)x--;if(!w&&x===t.length)return;let S=(t[w]??n)[_];o.setDrawRange(S,(t[x]??n)[_]-S),l=!0},e.onAfterRender=()=>{f&&o.setIndex(c),l&&o.setDrawRange(0,1/0),f=l=!1}}function vd(e){let t=e.onBeforeCompile,n=e.customProgramCacheKey.bind(e);e.onBeforeCompile=o=>{t(o),o.uniforms.uGardenBrush=$o(),o.uniforms.uWoodTile=st,o.vertexShader=`attribute vec4 floret; varying vec4 vFloret;
`+o.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vFloret=floret;`),o.fragmentShader=ms+Rt+`varying vec4 vFloret;
`+o.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>

    diffuseColor.rgb=clamp(diffuseColor.rgb,0.,1.5);
    if(vFloret.z<-.1){
      if(vFloret.z>-.5){
        diffuseColor.rgb=woodPaint(diffuseColor.rgb,vFloret.xy,vFloret.w,0.,max(length(dFdx(vFloret.xy)),length(dFdy(vFloret.xy))));
      }else{
        vec4 wash=texture2D(uGardenBrush,vFloret.xy*vec2(2.056,1.29));
        diffuseColor.rgb*=.58+.91*wash.r+.51*wash.g+.41*wash.b;
      }
    }`)},e.customProgramCacheKey=()=>n()+"-window-box"}var xd=Zt.has("house");function gd(e,t,n,o,a,s,r=!1){let c=m=>new t.Color(...m.map(h=>h/255)).convertSRGBToLinear();e.onBeforeCompile=m=>{Object.assign(m.uniforms,{uTrowelTile:pr.tile,uTrowelOn:pr.on,uStackTile:st,uNoSun:Wt,uStackHour:xa,uChimneySun:n,uChimneyLive:s,uChimneyLit:{value:c(r?[103,106,98]:xd?[152,120,92]:[169,155,128])},uChimneyShade:{value:c(r?[43,47,43]:xd?[54,41,26]:[49,54,45])},uChimneyMedian:{value:c(r?[147,151,149]:[197,177,151])},uShMatrix:o.matrix,uShMap:o.map,uShNear:o.near,uShSize:o.size,uShOn:o.on,uShLite:o.lite}),m.vertexShader=`uniform mat4 uShMatrix; varying vec4 vShCoord; varying vec3 vChimneyNormal; varying vec3 vChimneyLocal;
`+m.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
   vec3 world=(modelMatrix*vec4(position,1.)).xyz;
   vChimneyLocal=position;
   vChimneyNormal=inverseTransformDirection(normalize(normalMatrix*normal),viewMatrix);
   vShCoord=uShMatrix*vec4(world+vChimneyNormal*.055,1.);`),m.fragmentShader=`uniform vec3 uChimneySun,uChimneyLit,uChimneyShade,uChimneyMedian; uniform float uChimneyLive,uNoSun,uStackHour; varying vec3 vChimneyNormal; varying vec3 vChimneyLocal;
`+Yo+(r?"":Hf)+a+m.fragmentShader.replace("#include <opaque_fragment>",`
   vec3 n=normalize(vChimneyNormal);
   vec3 key=normalize(mix(vec3(.840,.242,.485),uChimneySun,uChimneyLive));
   float facing=smoothstep(-.025,.72,dot(n,key))*(1.-.72*uNoSun);
   shFaces=facing; float visibility=mix(1.,meadowShadow(),uChimneyLive);
   vec3 pigment=mix(vec3(1.),clamp(diffuseColor.rgb/uChimneyMedian,vec3(.48),vec3(1.48)),${r?".94":".22"});
   outgoingLight=mix(mix(uChimneyShade,uChimneyLit,.09),uChimneyLit,facing*visibility)*pigment*sceneShadowContrast(facing*visibility);

   outgoingLight*=mix(vec3(1.),mix(vec3(1.75,2.0,2.65)*(.90+.16*n.y),vec3(.80,.84,.98),smoothstep(0.,.08,min(uStackHour,1.-uStackHour))),smoothstep(.25,.8,dot(n.xz,vec2(-.765,-.644)))*(1.-facing*visibility)*uChimneyLive);
   ${r?"":j1+`
   outgoingLight*=stackLime(vChimneyLocal,n,key,facing*visibility,1./gl_FragCoord.w);
   outgoingLight*=mix(vec3(1.),vec3(1.70,1.95,2.45),(1.-facing*visibility)*uChimneyLive*(1.-smoothstep(0.,.08,min(uStackHour,1.-uStackHour))));      // (by day: lime in the shade and not brown wood)`}
   #include <opaque_fragment>`)},e.customProgramCacheKey=()=>"laid-chimney-"+r}var wd=`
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
`;var yd=`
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
`;var Ks=4,Xs=[128,64],gx=.68,{min:Er,max:Cl}=Math;function wx(){let[e,t]=Xs,n=e*Ks,o=new Uint8Array(n*t*2),a=977,s=()=>(a=Math.imul(a,1664525)+1013904223>>>0)/4294967296;for(let r=0;r<Ks;r++){let c=new Float32Array(e*t),m=new Float32Array(e*t),h=26,d=Array.from({length:h},(l,f)=>{let i=(f+.5)/h-.5;return{order:s(),x:.5+.54*i+.05*(s()-.5),h:(1-1.5*i*i)*(.48+.47*s()),lean:.32*i+.14*(s()-.5),w:.01+.007*s(),g:s()}}).sort((l,f)=>l.order-f.order);for(let l of d)for(let f=0;f<t;f++){let i=(f+.5)/t,u=i/l.h;if(u>=1)break;let y=(l.x+l.lean*u*u)*e,v=l.w*e*(1-u**2.2)*(.7+.3*Er(1,u*4)),_=Er(1,Cl(0,(.06+.84*u)*(.72+.5*l.g)*(.35+.65*l.h/.9)));for(let w=Cl(0,Math.floor(y-v-1));w<=Er(e-1,Math.ceil(y+v+1));w++){let x=Er(1,Cl(0,v+.5-Math.abs(w+.5-y)))*Er(1,.15+5*u),g=f*e+w;c[g]=c[g]*(1-x)+_*x,m[g]+=(1-m[g])*x}}for(let l=0;l<t;l++)for(let f=0;f<e;f++){let i=(l*n+r*e+f)*2;o[i]=Math.round(255*c[l*e+f]),o[i+1]=Math.round(255*m[l*e+f])}}return o}var Fl=null;function _d(){if(Fl)return Fl;let e=new Lo(wx(),Xs[0]*Ks,Xs[1],Mc,ha);return e.wrapS=e.wrapT=os,e.magFilter=Yt,e.minFilter=pa,e.generateMipmaps=!0,e.needsUpdate=!0,e.name="sward",Fl={value:e}}var Il=.37,bd=.145,Sd=.56,ql=2,Ed=`
uniform sampler2D uSward;
vec2 swardBend(vec2 a){ return .36*abs(fract(a.yx*vec2(.71,.83)+vec2(.2,.7))-.5); }

vec3 sward(vec2 p,vec3 n,vec3 eye,float crest){
  vec2 dx=dFdx(p),dy=dFdy(p); float px=length(abs(dx)+abs(dy)),come=smoothstep(.005,.016,px)*(1.-smoothstep(.24,.62,px));
  if(come<.01)return vec3(1.);
  float far=max(length(eye.xz),.01); vec2 to=eye.xz/far, side=vec2(-to.y,to.x);
  float rate=max(eye.y/far+dot(n.xz,to)/max(n.y,.3),.035), reach=min(${bd.toFixed(3)}/rate,${(Il*ql).toFixed(3)});

  vec2 q=mat2(.891,.454,-.454,.891)*p, tq=mat2(.891,.454,-.454,.891)*to, sq=vec2(-tq.y,tq.x);
  float lod=max(0.,log2(length(vec2(dot(dx,side),dot(dy,side)))*${(Xs[0]/Sd).toFixed(1)})+.2), lit=0.,left=1.,sway=2.4*crest,over=smoothstep(.10,.32,rate),tone=.28-.24*over;
  for(int k=${ql-1};k>=0;k--){
    vec2 a=q+tq*((float(k)+.5)*${(1/ql).toFixed(4)}*reach),c=floor((a+swardBend(a))*${(1/Il).toFixed(5)});
    vec3 h=fract(sin(dot(c,vec2(12.71,31.17)))*vec3(43758.55,22578.15,19642.35));
    vec2 v=(c+.5+(h.xy-.5)*.80)*${Il.toFixed(3)}; v-=swardBend(v)+q; float up=dot(v,tq)*rate, size=.70+.55*h.z, y=up/(${bd.toFixed(3)}*size), x=(dot(v,sq)+.020*y*y*sway)/(${Sd.toFixed(3)}*size);
    if(up<=0.||y>=1.||abs(x)>=.5)continue;
    vec2 s=textureLod(uSward,vec2((floor(h.x*3.99)+.5+(h.y>.5?x:-x)*.97)*${(1/Ks).toFixed(4)},y),min(lod,5.)).rg*smoothstep(1.,.8,y);
    lit+=left*(s.y*.54+.80*s.x)*(1.+tone*(h.y-.5)); left*=1.-s.y; if(left<.03)break;
  }
  float v=mix((lit+left*.54)*${(1/gx).toFixed(4)},1.,.66*over);
  return mix(vec3(1.),v*mix(vec3(.93,1.,1.12),vec3(1.05,1.01,.92),smoothstep(.72,1.35,v))*(1.+crest*vec3(.40,.34,.19)),come);
}
`,Md=`
uniform vec3 uGustDir; uniform float uWindMean; varying float vCrest;
float meadowCrest(vec2 at){
  float along=dot(at,uGustDir.xy),over=dot(at,vec2(-uGustDir.y,uGustDir.x)),run=along-uGustDir.z;
  float crest=.5+.5*sin(.400*run+1.35*sin(.19*over+.6*sin(.05*run))+.8*sin(.083*over-.021*uGustDir.z+1.7));
  return crest*crest*(1.5-.5*crest)*smoothstep(.3,1.2,uWindMean);
}
`;var $t={half:55,near:200,far:700},kd={tan:.012,max:.5},Ys=e=>e.toFixed(4),zd=.85,Mr="vec2 shadeWander(vec2 p){return .30*vec2(sin(p.x*1.7+1.9*sin(p.y*.83)),sin(p.y*1.9+1.7*sin(p.x*.71+2.)));}",Td=`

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



vec3 sceneCell(vec2 at){vec4 q=floor(texelFetch(uShNear,clamp(ivec2(at*vec2(textureSize(uShNear,0))),ivec2(0),textureSize(uShNear,0)-1),0)*255.+.5);float hi=floor(q.g/16.);return vec3((q.r*16.+hi)/4096.,((q.g-16.*hi)*256.+q.b)/4096.,q.a);}
float sceneSure(vec3 c,vec2 slope){
 vec3 cell=sceneCell(c.xy);float lean=abs(slope.x)+abs(slope.y);bool lite=uShLite>.5;
 if(c.z+min(max(lite?.0043:.0061,5.3/uShSize.x),max(lite?.0023:.0046,4.5/uShSize.x)*lean)<cell.x)return 1.;
 return c.z-min(.0066,.006*lean)-.00055>cell.y?1.-uShOn:-1.;
}
// The same of a wider disc, so wide of the map to either side of a place in it (the lake's shade, water.js): asked at its four corners, each of which answers for ${zd.toFixed(2)} m round it. Its

float sceneSureWide(vec3 c,vec2 at,float wide){
 vec2 o=vec2(max(0.,wide-${(zd/(2*$t.half)).toFixed(7)}));bool light=c.z<.99,shade=true;
 for(int i=0;i<4;i++){vec3 cell=sceneCell(at+o);light=light&&cell.z>0.;shade=shade&&c.z-.0038>cell.y;if(o.x==0.||!light&&!shade)break;o=i==1?vec2(o.x,-o.y):-o;}
 return light?1.:shade?0.:-1.;
}
float scenePcf(vec3 c,vec2 slope,float k){float sure=sceneSure(c,slope);return sure<0.?sceneFilter(c,slope,k):sure;}
#ifdef LOOK_SOFT




float sceneSoft(vec3 c,vec2 slope){
 float sure=sceneSure(c,slope);if(sure>=0.)return sure;
 float shK=4096./uShSize.x,texM=${Ys(2*$t.half)}/uShSize.x,rFar=${Ys(kd.max)}/texM;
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


  float w=mix(dmin,dz/n,.25)*${Ys($t.far-$t.near)}*${Ys(kd.tan)}/texM;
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
`,qt=wn+ms+`
uniform sampler2D uShMap, uShNear;
uniform vec2 uShSize;
uniform float uShOn;
uniform float uShLite;
varying vec4 vShCoord;
${Td}vec3 sceneShadeTint(float lit){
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
`,yx=`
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
`,bx=`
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
`,qa=`
#ifdef SHADE_AT_POINTS
${wn}
uniform sampler2D uShMap, uShNear; uniform vec2 uShSize; uniform float uShOn, uShLite; varying float vShade;
${Td}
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
`;function go(e,t,n,o,{wind:a=!1,turf:s=!1,glass:r=!1,roof:c=!1,bark:m=!1,soft:h=!1,stiff:d=!1,skim:l=!1,trim:f=!1,returns:i=!1,leafy:u=!1,low:y=!1,houseCentre:v=null,bank:_=null,ground:w=null,sward:x=!1,breeze:g=null}={}){x&&=!!(s&&w&&_&&g);let b=!!e.userData.glints,S=e.onBeforeCompile,k=e.customProgramCacheKey.bind(e);e.onBeforeCompile=z=>{S(z),(s||m||f)&&(z.uniforms.uGardenBrush=$o()),c&&(z.uniforms.uLimeTile=ga.lime),c&&(z.uniforms.uWoodTile=st),z.vertexShader=z.vertexShader.replace("#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )","#if 1"),Object.assign(z.uniforms,{uSceneSun:t,uSceneLive:o,uShMatrix:n.matrix,uShMap:n.map,uShNear:n.near,uShSize:n.size,uShOn:n.on,uShLite:n.lite}),f&&(z.uniforms.uHouseCentre={value:v},z.uniforms.uTimber=ws()),s&&w&&Object.assign(z.uniforms,w.uniforms),x&&(z.uniforms.uSward=_d(),z.uniforms.uGustDir=g.gust,z.uniforms.uWindMean=g.spd),s&&w&&_&&Object.assign(z.uniforms,{uSea:_.level,uBankTime:_.time,uBankLight:Rf});let p=l&&_;p&&Object.assign(z.uniforms,{uSkimSea:_.level,uSkimTime:_.time});let E=s&&w&&!a;z.vertexShader=(x?Md:"")+(E?`uniform vec4 uHomeFrame; uniform vec2 uHomeHalf, uTreeFoot;
`+Mr+`
`:"")+`varying vec2 vSceneGround; varying vec3 vSceneNormal; varying vec3 vSceneWorld;
`+(c?`varying vec3 vRoofLocal, vSlopeNormal;
`:"")+(a?"":`uniform mat4 uShMatrix; varying vec4 vShCoord;
`)+z.vertexShader.replace("#include <project_vertex>",`${c?"vRoofLocal=position; vSlopeNormal=inverseTransformDirection(normalize(normalMatrix*vec3(0.,1.,position.z>-3.52?.886:-.886)),viewMatrix);":""}
   vSceneWorld=(modelMatrix*vec4(transformed,1.)).xyz;
   vSceneGround=vSceneWorld.xz;${x?" vCrest=meadowCrest(vSceneGround);":""}
   vSceneNormal=inverseTransformDirection(normalize(transformedNormal),viewMatrix);
   ${a?"":`vShCoord=uShMatrix*vec4((modelMatrix*vec4(transformed,1.)).xyz+vSceneNormal*${c?".012":l?"mix(.025,.062,1.-clamp(dot(vSceneNormal,uSceneSun),0.,1.))":".025"}${d?"+uSceneSun*.9":""},1.);`}
   ${E?`{
     vec2 d=vSceneGround-uHomeFrame.xy, out_=max(abs(vec2(dot(d,uHomeFrame.zw),dot(d,vec2(-uHomeFrame.w,uHomeFrame.z))))-uHomeHalf,0.);
     vec2 w=shadeWander(vSceneGround)*smoothstep(.9,2.4,length(out_))*smoothstep(1.,3.,distance(vSceneGround,uTreeFoot));
     vShCoord+=uShMatrix*vec4(w.x,0.,w.y,0.); }`:""}
   #include <project_vertex>`),(d||l)&&(z.vertexShader=`uniform vec3 uSceneSun;
`+z.vertexShader),m&&(z.vertexShader=`varying vec3 vWoodRest;
`+z.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
#ifndef WOOD_REST
#define WOOD_REST position
#endif
 vWoodRest=WOOD_REST;`),z.fragmentShader=`varying vec3 vWoodRest;
`+yx+bx+J1+eu+tu+Z1+z.fragmentShader,z.fragmentShader=z.fragmentShader.replace("#include <colorspace_fragment>",`#include <colorspace_fragment>
 gl_FragColor.a*=1.-barkShine;`),z.uniforms.uBarkTile=Un.tile,z.uniforms.uBarkOn=Un.on,z.uniforms.uBarkDusk=Un.dusk,z.uniforms.uBarkHour=Un.hour);let M=s&&w?`uniform mat4 uShMatrix;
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
`:"",T=l?`uniform mat4 uShMatrix;
  float timberShadow(){
    if(uShOn<.01||shFaces<=0.)return 1.;
    vec3 c=vShCoord.xyz/vShCoord.w;
    if(c.x<0.||c.x>1.||c.y<0.||c.y>1.||c.z<0.||c.z>1.)return 1.;
    vec3 n=vSceneNormal,g=n.x*cross(uShMatrix[1].xyz,uShMatrix[2].xyz)+n.y*cross(uShMatrix[2].xyz,uShMatrix[0].xyz)+n.z*cross(uShMatrix[0].xyz,uShMatrix[1].xyz);
    vec2 slope=abs(g.z)>1e-9?clamp(-g.xy/g.z,-.6,.6):vec2(0.);
    return scenePcf(c,slope,1.6);
  }
`:"",A=`
   vec3 sceneKey=normalize(mix(vec3(.840,.242,.485),uSceneSun,uSceneLive));
   ${m?`{ vec3 skin=normalize(vSceneNormal),look=normalize(vSceneWorld-cameraPosition); if(dot(skin,look)>0.)skin=-skin;
     shFaces=max(sceneFacing(vSceneNormal,sceneKey),smoothstep(-.42,.12,dot(skin,sceneKey))*max(0.,dot(look,sceneKey))); }`:""}
   ${s||m||u||b?"":`shFaces=${c?"max(sceneFacing(vSlopeNormal,sceneKey),sceneFacing(vSceneNormal,sceneKey))":"sceneFacing(vSceneNormal,sceneKey)"};`}
   ${c?"shNear=1.;":""}
   float sceneVisibility=mix(1.,${s&&w?"apronShadow(vSceneGround)":l?"timberShadow()":m||d?"meadowShadowFast()":"meadowShadow()"},uSceneLive);
   ${s?"outgoingLight=sceneMeadowPigment(outgoingLight,vSceneGround);":""}
   ${x?"outgoingLight*=sward(vSceneGround,normalize(vSceneNormal),cameraPosition-vSceneWorld,vCrest);":""}
   ${s&&w?"earthEye=cameraPosition-vSceneWorld;earthHigh=vSceneWorld.y;strawFine=smoothstep(.16,.60,length(fwidth(vSceneGround)));earthSun=mix(1.,sceneVisibility,uSceneLive);outgoingLight=gardenContact(wallFoot(groundDirt(turfDepth(groundPaint(outgoingLight,vSceneGround),vSceneGround,dot(footTraffic(vSceneGround),vec2(.69,.31)),length(fwidth(vSceneGround))),vSceneGround,length(fwidth(vSceneGround))),vSceneGround,length(fwidth(vSceneGround))),vSceneGround);":""}
   ${s&&w?"outgoingLight=campDusk(vSceneGround,sodDusk(vSceneGround,outgoingLight));":""}
   ${s&&w&&_?"outgoingLight=paintBank(outgoingLight,vSceneWorld,length(fwidth(vSceneGround)));":""}
   ${m?`{ sceneVisibility*=1.-uSceneLive*trunkShade(vSceneWorld,sceneKey); float f=sceneFacing(vSceneNormal,sceneKey)*sceneVisibility;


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
      float low_=barkLowSun(); if(laid>0.&&eve<1.&&low_<1.){ vec3 bark=hand<1.?barkPaint(p,sceneKey,length(fwidth(p)),light):vec3(0.);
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
      outgoingLight+=rim*(1.-eve)*(.30+1.2*splitBark.g)*vec3(.74,.37,.10); outgoingLight=mix(outgoingLight,barkEdge,barkShine); }`:h?"outgoingLight=mix(outgoingLight,washingLight(outgoingLight,vSceneNormal,vSceneWorld-cameraPosition,sceneKey,sceneVisibility),uSceneLive);":u?`{
      float up=sceneFacing(vSceneNormal,sceneKey);${y?" up=mix(sceneFacing(vec3(0.,1.,0.),sceneKey),up,mix(.25,1.,sceneVisibility));":""}
      vec3 sunlit=sceneSurfaceLight(up,1.)*sceneShadeTint(up);
      vec3 sunk=sceneTurfLight(sceneVisibility)*sceneTurfTint(sceneVisibility)/(sceneTurfLight(1.)*sceneTurfTint(1.));

      float against=max(0.,dot(normalize(vSceneWorld-cameraPosition),sceneKey));
      float through=against*against*against*sceneVisibility;
      outgoingLight*=mix(vec3(1.),sunlit*mix(vec3(1.),sunk,.86)*(1.+through*vec3(.46,.42,.22))${y?"*mix(vec3(1.08,.99,.93),vec3(1.),sceneVisibility)":""},uSceneLive); }`:`outgoingLight *= mix(1.,${s?"sceneTurfLight(sceneVisibility)":"sceneSurfaceLight(sceneFacing(vSceneNormal,sceneKey),sceneVisibility)"},uSceneLive);
      outgoingLight *= mix(vec3(1.),${s?"sceneTurfTint(sceneVisibility)":"sceneShadeTint(sceneFacing(vSceneNormal,sceneKey)*sceneVisibility)"},uSceneLive);
      ${s&&w?"outgoingLight*=mix(vec3(1.),vec3(1.24,.965,.78),earthLaid*(1.-earthSun));      // (V781: earth in shade goes umber; by the grass's own cool tint it was wet cement)":""}`}
   ${i?`{ vec3 en_=normalize(vSceneNormal); float along_=dot(vSceneWorld.xz-vec2(0.,-1.),vec2(.644,-.765)), end_=max(smoothstep(.6,.8,abs(dot(en_,vec3(.644,0.,-.765)))),.75*smoothstep(.5,.9,-en_.y)*smoothstep(6.30,6.44,abs(along_-1.466))); outgoingLight*=mix(vec3(1.),vec3(.45,.42,.45),end_*(1.-smoothstep(.05,.45,sceneFacing(vSceneNormal,sceneKey)*sceneVisibility))*uSceneLive); 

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
   ${c?`{

    float hewn=1.-smoothstep(.075,.20,length(fwidth(vRoofLocal.xz)));
    float u=vRoofLocal.x, v=vRoofLocal.y*1.56;
    float facingRoof=sceneFacing(vSceneNormal,sceneKey);
    float oldLight=sceneSurfaceLight(facingRoof,sceneVisibility);
    float face=sceneFacing(vSlopeNormal,sceneKey);
    float planeLight=sceneSurfaceLight(face,sceneVisibility);


    float planarShare=mix(.99,.22,hewn)*uSceneLive;
    outgoingLight*=mix(1.,planeLight/max(oldLight,.01),planarShare);
    ${Zt.has("house")?V1:""}

    ${$1}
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
   ${p?"outgoingLight=waterLight(outgoingLight,vSceneWorld,normalize(vSceneNormal),sceneKey,smoothstep(-17.2,-18.6,vSceneWorld.z));":""}
  `,D=r?"vec2 q = vGlassUv;":"#include <opaque_fragment>";z.fragmentShader=(x?`#define TURF_THIN 1.
varying float vCrest;
`:"")+"uniform vec3 uSceneSun; uniform float uSceneLive; varying vec2 vSceneGround; varying vec3 vSceneNormal; varying vec3 vSceneWorld;"+(f?ys+" uniform vec3 uHouseCentre;":"")+(c?" varying vec3 vRoofLocal, vSlopeNormal;"+Ss+Yo+ps+uf+Rt:"")+(i&&!c?Yo:"")+`
`+qt+(s&&w?Ko+yd:"")+(s&&w&&_?Lf:"")+(x?Ed:"")+(p?wd:"")+M+T+z.fragmentShader.replace(D,A+D)},e.customProgramCacheKey=()=>k()+"-scene-light-v713b-"+(c?"hw-":"")+(d?"stiff-":"")+(l?"skim-":"")+(u?"leafy-":"")+(y?"low-":"")+(b?"glints-":"")+(x?"sward-":"")+(i?"returns-":"")+[a,s,r,c,m,h,f,!!w,!!(s&&w&&_)].join("-"),e.needsUpdate=!0}function Rd(e,t=""){return/home|tree|bench|clothes/.test(e)||/^WEB_HM_(home|bench|clothes|shore)_/.test(t)||/^WEB_Illustrated(Bark|Leaf)/.test(t)||/^WEB_petal_/.test(t)}var Qs=`float sceneTurfHill(vec2 q){ return .5+.5*sin(2.3*q.x+1.7*sin(1.1*q.y+.6*q.x))*sin(2.6*q.y-1.4*sin(.9*q.x-.7*q.y)); }
`,Ld=qt.slice(qt.indexOf("vec3 sceneTurfTint("),qt.indexOf("float sceneFacing("));var Ad=`


float sideDabs(vec2 p, float px) {
  vec2 at = (p - vec2(5.35, 1.95)) / vec2(1.75, 1.70); at = vec2(at.x + .30 * at.y, at.y); float heap = exp(-dot(at, at));
  float way = .5 * (hwNoise(p * .9 + vec2(0., 4.)) - .5), cloud = .62 * hwNoise(vec2(p.x * .62 + way, p.y * .95 - way)) + .38 * hwNoise(vec2(p.x * 1.7 + 9., p.y * 2.3 + way));
  return (.032 + .37 * heap) * (.35 + 1.3 * cloud) * smoothstep(.10, .45, p.y);
}
`;var Sx=Zt.has("house"),Dd={front:4.24,rear:4.28};function Hd(e,t,n,o,a,s,r){let c=h=>new t.Color(...h.map(d=>d/255)).convertSRGBToLinear(),m={uPlasterCenter:{value:new t.Vector3(...n.center)},uPlasterLit:{value:c(n.lit_srgb)},uFrontLit:{value:c(n.front_lit_srgb||n.lit_srgb)},uPlasterShade:{value:c(n.shade_srgb)},uRearShade:{value:c(n.rear_shade_srgb)},uPlasterMedian:{value:c(n.source_median_srgb)},uWearBounds:{value:new t.Vector4(...n.weathered_corners)},uSideTextureStrength:{value:n.side_texture_strength??.22},uGablePaint:{value:e.name.startsWith("WEB_HM_home_plaster_38")?1:0},uGableMedian:{value:c([127,128,110])},uPlasterSun:o,uPlasterLive:r,uWallSun:xn,uNoSun:Wt,uLimeTile:ga.lime,uWallTile:st,uShMatrix:a.matrix,uShMap:a.map,uShNear:a.near,uShSize:a.size,uShOn:a.on,uShLite:a.lite,uHwOpen:Ct.rect,uHwOpenSpan:Ct.span,uHwOpenNo:Ct.no,uHwOpenKind:Ct.kind};mr.sun=o,mr.live=r,e.onBeforeCompile=h=>{Object.assign(h.uniforms,m),h.vertexShader=`uniform mat4 uShMatrix; uniform vec4 uWearBounds; varying float vQuietSide; uniform vec3 uPlasterCenter; varying vec4 vShCoord;
      varying vec3 vPlasterWorld; varying vec3 vPlasterNormal; varying vec3 vPlasterLocal; varying float vWallAxis;
`+h.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
      vPlasterWorld=(modelMatrix*vec4(position,1.0)).xyz;
      vPlasterLocal=vec3(position.x,-position.z,position.y);





      vWallAxis=abs(normal.x)>abs(normal.z) ? 1. : 0.;
      vQuietSide=(abs(normal.x)>.75 && position.x<uWearBounds.x+.10) ? 1. : 0.;
      vec3 wallNormal=abs(normal.x)>abs(normal.z) ? vec3(sign(normal.x),0.,0.) : vec3(0.,0.,sign(normal.z));
      if(abs(normal.y)>.9) wallNormal=vec3(0.,sign(normal.y),0.);
      vPlasterNormal=inverseTransformDirection(normalize(normalMatrix*wallNormal),viewMatrix);
      vec3 radial=vec3(vPlasterWorld.x-uPlasterCenter.x,0.,vPlasterWorld.z-uPlasterCenter.z);
      if(dot(vPlasterNormal,radial)<0.)vPlasterNormal=-vPlasterNormal;
      vShCoord=uShMatrix*vec4(vPlasterWorld,1.0);   // (the house's bend is added after this, web/src/main.js)`),h.fragmentShader=h.fragmentShader.replace("#include <map_fragment>",`
      #ifdef USE_MAP


      vec4 paint=plasterPaint(map,vMapUv); float run=max(uGablePaint,step(.5,vWallAxis));
      if(run>0.) paint.rgb=mix(paint.rgb,mix(softPic(map,vMapUv,6.+2.5*uGablePaint).rgb,paint.rgb,.20),run);
      diffuseColor*=paint;
      #endif`),h.fragmentShader=`
      vec4 plasterPaint(sampler2D pigmentMap,vec2 uv){


        return texture2D(pigmentMap,uv);
      }
      uniform mat4 uShMatrix; vec4 plasterSh;
      uniform vec3 uPlasterCenter,uFrontLit,uPlasterLit,uPlasterShade,uRearShade,uPlasterMedian,uPlasterSun;
      uniform float uPlasterLive,uSideTextureStrength,uGablePaint,uWallSun; uniform vec3 uGableMedian; uniform float uNoSun; varying float vQuietSide; uniform vec4 uWearBounds; varying vec3 vPlasterWorld,vPlasterNormal,vPlasterLocal; varying float vWallAxis;
`+Ss+ps+Yo+G1+wa+Ad+hf+vl+s.replaceAll("vShCoord.xyz/vShCoord.w","plasterSh.xyz/plasterSh.w")+h.fragmentShader.replace("#include <opaque_fragment>",`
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


      float meadow=exp(-max(vPlasterLocal.z,0.)*.62), above=smoothstep(.9,5.2,vPlasterLocal.z); above=mix(above,max(above,.62),uNoSun);
      vec3 seen=mix(mix(vec3(1.),vec3(1.15,1.09,.76),meadow*(1.-.5*behind*long_)*(1.-.85*uNoSun)),vec3(.84,.96,1.23),above*(1.-.35*behind*long_));
      fill*=mix(vec3(1.),seen/dot(seen,vec3(.2126,.7152,.0722))*(1.+.10*meadow),.85);


      float wash_=wall*(1.-meld), up_=clamp(vPlasterLocal.z/5.6,0.,1.);
      vec3 clear_=mix(mix(vec3(1.20,1.10,.56),vec3(1.09,.925,1.13),smoothstep(.02,.40,up_)),vec3(.82,.96,1.40),smoothstep(.42,1.,up_)), eye_=vec3(.2126,.7152,.0722);
      fill=mix(fill,dot(fill,eye_)*mix(1.62,1.12,step(.5*(uWearBounds.x+uWearBounds.z),q.x))*clear_/dot(clear_,eye_),.85*wash_);
      outgoingLight=mix(fill,lit,light)*pigment*sceneShadowContrast(light)*eaveOcclusion;

      float rain_=0., worn_=0., crack_=0., under_=9.;
      ${U1}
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

      if(ebb_>0.&&edge_<.45) outgoingLight*=mix(vec3(1.),vec3(.60,.47,.44),ebb_*smoothstep(.0,.35,light)*smoothstep(-.13,.15,(wall>.5?1.:-1.)*max(edge_-.088,0.)+.18*(hwNoise(vec2(vPlasterLocal.z*1.3,3.))-.5)));
      if(cast_>0.) outgoingLight*=castTone(cast_,vPlasterLocal.z);


      outgoingLight=mix(outgoingLight,vec3(.046,.027,.017),behind*longWall*smoothstep(4.44,4.48,vPlasterLocal.z));
      ${Sx?`{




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
      #include <opaque_fragment>`)},e.customProgramCacheKey=()=>"limewash-relief"}var _x={z:.958,top:4.55},Ex={z:.99,top:4.538};function Bd({v:e,tri:t,grain:n}){let o=ho[0],a=(o.x[0]+o.x[1])/2,s=9794382,r=7096885,c=(f,i,u,y,v)=>{t(f,i,u,v),t(f,u,y,v)};function m(f,i,u,y,v,_,w,x,g,b,S=!1){let k=E=>[[-1,-1],[1,-1],[1,1],[-1,1]].map(([M,T])=>{let A=M*v/2,D=T*_/2,L=f(i+A,u+D,y+E);return L.uv=S?[D+u,A+i+E,.8]:[A+i,D+u+E,.8],L}),z=k(0),p=k(w);n(E=>E.uv),c(...p,x),c(...z.slice().reverse(),g);for(let E=0;E<4;E++){let M=(E+1)%4;c(z[E],z[M],p[M],p[E],E===2?b:g)}n(null)}function h(f,i){let u=-6.91+.558*i,y=4.218,v=.683*i,_=(z,p=0)=>{let E=.043-p;return[f(u-E,y+p,z),f(u+E,y+p,z),f(u+E,y+.144,z),f(u-E,y+.144,z)]},w=_(.01),x=_(.244),g=_(.25,.005);for(let z of[0,1,3]){let p=(z+1)%4;n(E=>[E.z+v,(z?E.y:E.x)+.59*v,.8]),c(w[z],w[p],x[p],x[z],r),c(x[z],x[p],g[p],g[z],s)}let b=.33*Math.sin(i*2.64);n(z=>{let p=z.x-a-u,E=p/.038+b;return[v+1.6*p,.37*v+.87*(z.y-y)-.016*E*E,.9]});let S=g[0],k=g[3];for(let z=1;z<=4;z++){let p=g[0].clone().lerp(g[1],z/4),E=g[3].clone().lerp(g[2],z/4);c(S,p,E,k,s),S=p,k=E}n(null)}function d(){let f=(i,u,y)=>e(a+i,u,o.hinge[1]+y);for(let i=0;i<23;i++)h(f,i);l(e,_x)}function l(f,{z:i,top:u}){let y=-5.355,v=0;for(;y<8.285;){let _=Math.min(.36+.13*(.5+.5*Math.sin(v*2.39)),8.285-y),w=u+.006*Math.sin(v*1.73),x=.004*Math.sin(v*3.1+.6);m(f,y+_/2,(w+u-.08)/2,i-.03+x,_+.001,w-u+.08,.03,[10324588,10982517,9732452][v%3],8219731,11574396),y+=_,v++}m(f,1.465,u-.041,i-.1,13.2,.16,.012,3023128,3023128,3023128)}return{porch:d,rear:()=>l((f,i,u)=>e(2.93-f,i,-7.025-u),Ex)}}function Wd(e){for(let t=0;t<e.count;t++){let n=e.getZ(t),o=e.getY(t),a=Math.min(5.36-.8167*n,11.108+.8167*n)-.085;o>a&&o>4.3&&e.setY(t,a)}}var an={y:[4.25,4.48],z:[-8.11,-7.76],x:[-4.89,7.82]},Ga={v:.508,height:.056,run:.42};function Nd(e){let{position:t,uv:n}=e.attributes,o=e.index,a=new Set,s=new Set;for(let c=0;c<o.count;c+=3){let m=[o.getX(c),o.getX(c+1),o.getX(c+2)],h=m.every(d=>(t.getX(d)<-4.95||t.getX(d)>7.87)&&t.getY(d)>4.3&&n.getY(d)>.74&&n.getY(d)<.775);m.forEach(d=>(h?a:s).add(d))}let r=0;for(let c of a)if(!s.has(c)){let m=t.getX(c),h=t.getY(c),d=t.getZ(c),l=h+.8167*Math.abs(d+3.5125)-8.057,f=Math.min(1,Math.max(0,m<0?-4.98-m:m-7.91)/.4);n.setXY(c,d*Ga.run,Ga.v+Ga.height*Math.min(1,Math.max(0,f>.9?.5+l*3.2:f*.5))),r++}return{count:r,shared:a.size-r}}function Pd(e){let{position:t,uv:n}=e.attributes,o=e.index,a=f=>{let i=t.getX(f),u=t.getY(f),y=t.getZ(f);return(i<an.x[0]||i>an.x[1])&&u>an.y[0]&&u<an.y[1]&&y>an.z[0]&&y<an.z[1]},s=f=>t.getX(f)>7.89&&t.getY(f)>.004&&t.getY(f)<.09&&t.getZ(f)>-5.85&&t.getZ(f)<-4.57,r=f=>t.getX(f)>7.88&&t.getX(f)<7.915&&t.getZ(f)>.705&&t.getZ(f)<.74&&t.getY(f)>3.9&&t.getY(f)<4.74,c=new Set,m=new Set,h=0,d=0;for(let f=0;f<o.count;f+=3){let i=[o.getX(f),o.getX(f+1),o.getX(f+2)];if(i.every(s)){for(let y=1;y<3;y++)o.setX(f+y,i[0]);h++}if(i.every(r)){for(let y=1;y<3;y++)o.setX(f+y,i[0]);d++}let u=i.every(a)?c:m;i.forEach(y=>u.add(y))}let l=0;for(let f of c)if(!m.has(f)){let i=t.getX(f),u=t.getY(f),y=t.getZ(f);n.setXY(f,(i+y)*Ga.run,Ga.v+Ga.height*(u-an.y[0])/(an.y[1]-an.y[0])),l++}return{count:l,shared:c.size-l,planks:h,ribbons:d}}function Od(e,t,n,o=[],a=!1){let s=(w,x,g)=>new e.Vector3(w,x,g),r=[],c=[],m=[],h=null;function d(w,x,g,b){let S=new e.Color(b);for(let k of[w,x,g])r.push(k.x,k.y,k.z),c.push(S.r,S.g,S.b),h?m.push(...h(k)):m.push(0,0,0)}function l(w,x,g,b){let S=x.clone().sub(w).normalize(),k=S.clone().cross(Math.abs(S.z)<.9?s(0,0,1):s(0,1,0)).normalize(),z=S.clone().cross(k),p=E=>k.clone().multiplyScalar(g*Math.cos(E*Math.PI/3)).addScaledVector(z,g*Math.sin(E*Math.PI/3));for(let E=0;E<6;E++){let M=p(E),T=p(E+1),A=w.clone().add(M),D=x.clone().add(M),L=w.clone().add(T),P=x.clone().add(T);d(A,L,D,b),d(L,P,D,b),d(x,D,P,b)}}function f(w){let x=new e.BufferGeometry;x.setAttribute("position",new e.Float32BufferAttribute(r,3)),x.setAttribute("color",new e.Float32BufferAttribute(c,3)),x.computeVertexNormals(),x.computeBoundingBox(),x.computeBoundingSphere();let g=new e.MeshBasicMaterial({vertexColors:!0,side:e.DoubleSide});x.setAttribute("mill",new e.Float32BufferAttribute(m,3)),g.customProgramCacheKey=()=>"painted-sills",g.onBeforeCompile=S=>{S.uniforms.uWoodTile=st,S.vertexShader=`attribute vec3 mill; varying vec3 vMill;
`+S.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vMill=vec3(mill.xy,mill.z*mix(.12,1.,smoothstep(-.8,-.3,normal.y)));      // (hardly any brush on an underside: its pale coat was a smear in the deepest shade)`),S.fragmentShader=Rt+`varying vec3 vMill;
`+S.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>

        float pxMill=max(length(dFdx(vMill)),length(dFdy(vMill))); vec3 oldWood=woodPaint(diffuseColor.rgb*vec3(1.55,1.46,1.26),vMill.xy,0.,.30,pxMill);
        vec3 worn=oldWood*vec3(.70,.60,.50); float mid=max(dot(diffuseColor.rgb,vec3(.62,.60,.22)),.004); worn*=clamp(pow(max(dot(worn,vec3(.36,.52,.12)),.0005)/mid,.75)*1.12,.22,1.45);
        oldWood=mix(worn,oldWood,smoothstep(.010,.045,pxMill));
        diffuseColor.rgb=mix(diffuseColor.rgb,oldWood,vMill.z);`)},t(g),za(g);let b=new e.Mesh(x,g);return b.name=w,b.userData.doorHardware=!1,b.userData.houseWarp=!0,b.userData.keepPainted=!0,b.receiveShadow=!0,n.add(b),b}let i=w=>{let x=w.geometry.boundingBox;return x.max.x-x.min.x<x.max.z-x.min.z?"gable":x.min.z>-3.52?"front":"rear"},u=0;function y(w,x,g,{door:b,pair:S,wall:k,underEave:z,sunk:p=0}){let E=x/2,M=g/2,T=b?.092:.066,A=[4601385,11045210,7760717,11835493,5589042];function D(H,I,W,R,B,q,C,j=A){let U=B/2,oe=Math.min(.011,U*.42),re=[[-U,q],[-U,C-oe],[-U+oe,C],[U-oe,C],[U,C-oe],[U,q]],J=++u*.381;function Q(ae){return re.map(([ge,Z])=>{let ee=H?w(I+ge,W+ae,Z):w(I+ae,W+ge,Z);return ee.boardUV=[ae+J,ge+Z*.46+J*.37,1],ee})}let se=Q((H?-1:1)*R/2),ue=Q((H?1:-1)*R/2);h=ae=>ae.boardUV;for(let ae=0;ae<5;ae++)d(se[ae],se[ae+1],ue[ae],j[ae]),d(ue[ae],se[ae+1],ue[ae+1],j[ae]),ae>0&&ae<5&&(d(se[0],se[ae],se[ae+1],6047541),d(ue[0],ue[ae],ue[ae+1],7559744));h=null}let L=[3615524,7821113,5325358,8874305,4272676],P=E+(b?.006:-.025),F=2*(P+T);for(let H of[-1,1]){let I=H*(P+T/2);D(!0,I,0,g,T,-.028,.053-p),D(!0,H*(P+.008),0,g,.016,.049,.067,L);for(let W of[M-.072,.082-M])l(w(I,W,.05),w(I,W,.058),.007,5193004)}if(z)k==="front"?(D(!1,0,M+.028,F,.056,-.026,.065),u+=2,D(!1,0,M+.064,F+.056,.022,.008,.094,L)):(u+=3,D(!1,0,M+.069,F+.104,.022,.008,.118,L));else{if(D(!1,0,M+.031,F,.062,-.026,.064),D(!1,0,M+.069,F+.044,.018,-.019,.077,L),D(!1,0,M+.095,F+.106,.034,-.025,b?.16:.108),S&&D(!0,0,0,g,.082,-.012,.063),b||S)return;D(!1,0,M+.117,F+.119,.013,.008,.116,L)}for(let H of[-M*.685,M*.67]){let I=P-.011;l(w(I,H-.042,.071),w(I,H+.042,.071),.012,5784622),l(w(I,H+.028,.071),w(I,H+.043,.071),.013,12095838)}if(k==="front"){D(!1,0,-M-.026,F,.055,-.026,.053);return}D(!1,0,-M-.063,F-.071,.072,-.032,.054,L),D(!1,0,-M-.015,F+.102,.049,-.036,.157),D(!1,0,-M-.047,F+.067,.017,.021,.135,L);for(let H of[-1,1]){let I=H*(E-.053),W=[[-.055,.04],[-.055,.13],[-.082,.13],[-.11,.084],[-.178,.061],[-.178,-.016]],R=C=>W.map(([j,U])=>w(I+C*.025,j-M,U)),B=R(-1),q=R(1);for(let C=1;C<B.length;C++)d(B[C-1],q[C-1],B[C],5323305),d(q[C],q[C-1],B[C],6769974),C>1&&(d(B[0],B[C-1],B[C],5654063),d(q[0],q[C-1],q[C],8480330))}}let v=Bd({v:s,tri:d,grain:w=>{h=w}}),_={};for(let w of[...o].sort((x,g)=>i(x).localeCompare(i(g)))){let A=function(L,P,F,H,I){let W=F*.5,R=[[-H,-.003],[-H,I-.005],[-H*.65,I],[H*.65,I],[H,I-.005],[H,-.003]],B=R.map(([j,U])=>L?T(P+j,-W,U):T(-W,P+j,U)),q=R.map(([j,U])=>L?T(P+j,W,U):T(W,P+j,U)),C=L?[5850677,11963478,8875340,7689017,4732968]:[4732968,6900789,9466704,13609586,9598543];for(let j=0;j<5;j++)d(B[j],B[j+1],q[j],C[j]),d(q[j],B[j+1],q[j+1],C[j])},x=i(w),g=_[x]??={start:r.length/3,count:0};if(!g.count&&a&&x!=="gable"){x==="front"?v.porch():v.rear();let L=ho[x==="front"?0:1];y((P,F,H)=>s((L.x[0]+L.x[1])/2+L.side*P,(L.y[0]+L.y[1])/2+F,L.hinge[1]+L.side*H),L.x[1]-L.x[0],L.y[1]-L.y[0],{door:!0,sunk:x==="rear"?.035:0})}let b=w.geometry.boundingBox,S=b.getCenter(s()),k=b.getSize(s()),z=k.z>k.x,p=z?s(Math.sign(S.x-1.47),0,0):s(0,0,Math.sign(S.z+3.52)),E=s(0,1,0).cross(p),M=Math.max(k.x,k.z),T=(L,P,F)=>S.clone().addScaledVector(E,L).addScaledVector(p,F).setY(S.y+P);l(T(-.038,.005,.036),T(.022,.005,.036),.009,6705206),l(T(.018,.005,.036),T(.03,.028,.04),.01,11962696),A(!0,0,.94*k.y,.016*M,.026),A(!1,0,.91*M,.009*k.y,.02);for(let L of[-1,1])A(!0,L*.452*M,.94*k.y,.012*M,.022),A(!1,L*.462*k.y,.92*M,.008*k.y,.023);x==="rear"&&S.y<2.4&&S.x>3?S.x<4.666&&y((L,P,F)=>T(L-M*.5,P,F),2*M,k.y,{pair:!0}):y(T,M,k.y,{wall:x,underEave:!z&&S.y>2.4}),g.count=r.length/3-g.start}r.length&&(f("window_beads").userData.sashRanges=_)}var{sin:wo,cos:Yn,PI:Bo,min:Ua,max:Zs,hypot:Cd}=Math,Gl=2*Bo,qd=100,Gd=200,Mx={wood:0,arris:1,end:2,iron:3,pane:4,turned:5,brass:6,dark:7,lamp:8,copper:9,sill:10},Ce=Mx,Ul={front:{planks:[.212,.222,.236,.216,.206],straps:[.232,1.285],ledge:.062,light:{a:.546,y:1.056,w:.104,tall:0},hand:[.962,.8],ring:!0,pale:[.59,.388,.184],deep:[.328,.178,.068]},rear:{planks:[.214,.226,.22,.232,.208],straps:[.268,1.622],ledge:.066,light:{a:.55,y:1.332,w:.118,tall:.15},hand:[.968,.985],ring:!1,pale:[.455,.228,.094],deep:[.232,.098,.038]}},Ud=e=>[e.x[1]-e.x[0],e.y[1]-e.y[0]];function Vd(e,t){let[n,o]=Ud(t),a=(h,d,l)=>[t.x[0]+h,t.y[0]+d,t.hinge[1]+t.side*l],s=[],r=e.count;e.shift=h=>{let d=a(...h);return s.push(d),d};function c(h,d){let l=e.index.length,f=a(...h);d();let i=0;for(let u=l;u<e.index.length;u+=3){let[y,v,_]=[0,1,2].map(w=>s[e.index[u+w]-r].map((x,g)=>x-f[g]));i+=y[0]*(v[1]*_[2]-v[2]*_[1])+y[1]*(v[2]*_[0]-v[0]*_[2])+y[2]*(v[0]*_[1]-v[1]*_[0])}if(i<0)for(let u=l;u<e.index.length;u+=3){let y=e.index[u+1];e.index[u+1]=e.index[u+2],e.index[u+2]=y}}function m(h,[d,l],f,i,{r:u=.005,id:y=1,kind:v=Ce.wood,edges:_=[v,v],rows:w=4,dip:x=0,ends:g=!0}={}){let b=(f[0]+f[1])/2,S=(f[1]-f[0])/2,k=(d+l)/2,z=(D,L)=>x&&L>b?x*Zs(0,1-((D-k)/(.4*(l-d)))**2)**2:0,p=(D,L,P)=>{let F=L-z(D,L);return h==="y"?[L,D,P]:[D,F,P]},E=u>0,M=E?[[[f[0]+u,i[1]],[f[1]-u,i[1]],v],[[f[1]-u,i[1]],[f[1],i[1]-u],Ce.arris],[[f[1],i[1]-u],[f[1],i[0]+u],_[1]],[[f[1],i[0]+u],[f[1]-u,i[0]],Ce.arris],[[f[1]-u,i[0]],[f[0]+u,i[0]],v],[[f[0]+u,i[0]],[f[0],i[0]+u],Ce.arris],[[f[0],i[0]+u],[f[0],i[1]-u],_[0]],[[f[0],i[1]-u],[f[0]+u,i[1]],Ce.arris]]:[[[f[0],i[1]],[f[1],i[1]],v],[[f[1],i[1]],[f[1],i[0]],_[1]],[[f[1],i[0]],[f[0],i[0]],v],[[f[0],i[0]],[f[0],i[1]],_[0]]],T=([D,L])=>[Ua(f[1]-u,Zs(f[0]+u,D)),Ua(i[1]-u,Zs(i[0]+u,L))],A=E?[[d,d+u,1,0],[d+u,l-u,w],[l-u,l,1,1]]:[[d,l,w]];e.id=y,c(p(k,b,(i[0]+i[1])/2),()=>{for(let[D,L,P]of M)for(let[F,H,I,W]of A)e.net(I,1,(R,B)=>{let q=[D[0]+(L[0]-D[0])*R,D[1]+(L[1]-D[1])*R],C=F+(H-F)*B;(W===0&&B===0||W===1&&B===1)&&(q=T(q)),e.put(p(C,...q),C-k,q[0]-b,W===void 0?P:Ce.arris)});if(g)for(let D of[d,l])e.net(1,1,(L,P)=>e.put(p(D,f[0]+u+L*2*(S-u),i[0]+u+P*(i[1]-i[0]-2*u)),L*2*S,P*(i[1]-i[0]),Ce.end));if(g){let D=e.index.length;for(let L=D-6;L<D;L+=3){let P=e.index[L+1];e.index[L+1]=e.index[L+2],e.index[L+2]=P}}})}return{W:n,H:o,at:a,solid:c,stock:m}}function Fd(e,t,n){let{a:o,y:a,w:s,tall:r}=e,c=s+n;if(!r)return Array.from({length:t+1},(d,l)=>[o+c*Yn(l/t*Gl),a+c*wo(l/t*Gl)]);let m=Array.from({length:t-5},(d,l)=>[o+c*Yn(l/(t-6)*Bo),a+.04+c*wo(l/(t-6)*Bo)]),h=a-r-n;return[...m,m.at(-1),[o-c,h],[o-c,h],[o+c,h],[o+c,h],m[0]]}function kx(e,t,n){let o=Ul[t.id],{W:a,H:s,solid:r,stock:c}=Vd(e,t),m=-nl,h=0;o.planks.forEach((v,_)=>{let w=_===o.planks.length-1,x=w?a:h+v,g=.0011*wo(_*2.4+1);c("y",[.004,s],[h,x],[m-g,g],{r:n?.0058:0,id:_+1,edges:[_?Ce.dark:Ce.wood,w?Ce.wood:Ce.dark],rows:4}),h=x});for(let[v,_]of o.straps.entries()){c("a",[.046,a-.046],[_-o.ledge,_+o.ledge],[m-.03,m+.001],{r:n?.009:0,id:8+v,rows:4});let w=[[0,.01806],[.012,.02494],[.04,.02451],[.08,.02107],[.128,.01591],[.162,.01075],[.172,.00903],[.18,.01161],[.1888,.01935],[.1984,.02451],[.2088,.02236],[.2192,.01419],[.2288,.005332],[.2336,688e-6]],x=n?w:w.filter((g,b)=>[0,1,4,6,9,11,13].includes(b));if(e.id=20+v,r([.11,_,-.002],()=>{for(let g=0;g<(n?4:1);g++)e.net(x.length-1,1,(b,S,k,z)=>{let[p,E]=x[z],M=Ua(.0042,E*.45),T=.0062-.0016*p/.23,A=n?[[-E,-.002],[-E+M,T],[0,T+(p>.176?.0036:.0012)],[E-M,T],[E,-.002]][g+k]:[k?E:-E,.005];e.put([p,_+A[0],A[1]],p,A[0],Ce.iron)})}),r([0,_,0],()=>e.turned([0,_,0],[0,1,0],n?[[-.071,0],[-.065,.0105],[-.057,.007],[-.055,.0128],[-.019,.0128],[-.019,.0116],[.019,.0116],[.019,.0128],[.055,.0128],[.057,.007],[.065,.0105],[.071,0]]:[[-.066,0],[-.066,.012],[.066,.012],[.066,0]],Ce.iron,n?8:5)),n)for(let g of[.046,.118])r([g,_,.004],()=>e.turned([g,_,.004],[0,0,1],[[0,.0088],[.0048,.007],[.007,0]],Ce.iron,7));if(n)for(let g=0;g<5;g++){let b=.105+g*(a-.21)/4;r([b,_,m-.029],()=>e.turned([b,_,m-.029],[0,0,-1],[[0,.008],[.0046,0]],Ce.iron,6))}}let{light:d}=o,l=n?d.tall?30:28:14;for(let[v,_]of[[.001,1],[m-.001,-1]]){e.id=30+_;let w=n?[[0,0],[0,.0175],[.005,.0228],[.0115,.0232],[.0185,.0155],[.026,.0133],[.0315,0]]:[[0,0],[.004,.022],[.022,.02],[.0315,0]],x=0,g=w.map(([z])=>Fd(d,l,z));r([d.a,d.y,v],()=>e.net(w.length-1,g[0].length-1,(z,p,E,M)=>{E||(x=M?x+Cd(w[M][0]-w[M-1][0],w[M][1]-w[M-1][1]):0),e.put([...g[M][E],v+_*w[M][1]],z*(d.tall?1.05:.75),x,Ce.turned)}));let b=Fd(d,l,.001),S=v+_*.003;r([d.a,d.y,v-_*.02],()=>{let z=e.put([d.a,d.y,S],0,0,Ce.pane),p=b.map(([E,M])=>e.put([E,M,S],E-d.a,M-d.y,Ce.pane));for(let E=1;E<p.length;E++)e.index.push(z,p[E-1],p[E])});let k=(z,p,E)=>c(z,p,[E-.0055,E+.0055],_>0?[S-.002,S+.0105]:[S-.0105,S+.002],{r:n?.003:0,id:40,kind:Ce.turned,rows:1,ends:!1});d.tall?(k("y",[d.y-d.tall,d.y+.04+d.w],d.a),k("a",[d.a-d.w,d.a+d.w],d.y+.012)):(k("y",[d.y-d.w,d.y+d.w],d.a),k("a",[d.a-d.w,d.a+d.w],d.y))}let[f,i]=o.hand;for(let[v,_]of[[.001,1],[m-.001,-1]]){e.id=50;let w=(x,g)=>1+(g<.45?(o.ring?.115:.05)*Yn((o.ring?4:6)*x):0);if(r([f,i,v],()=>e.turned([f,i,v],[0,0,_],n?[[0,.046],[.0034,.046],[.0062,.041],[.008,.029],[.0145,.0212],[.0205,.0195]]:[[0,.046],[.006,.04],[.0205,.019]],Ce.iron,n?20:8,w)),n){let x=i-.118;r([f,x,v],()=>e.turned([f,x,v],[0,0,_],[[0,.026],[.0028,.025],[.004,.021],[.0044,0]],Ce.iron,18,g=>1/Cd(Yn(g)/.62,wo(g)/1.25)*1)),r([f,x,v],()=>e.turned([f,x+.006,v+_*.0046],[0,0,_],[[0,.0058],[2e-4,0]],Ce.dark,10)),r([f,x,v],()=>e.net(1,1,(g,b)=>e.put([f+(g-.5)*(.004+.004*(1-b)),x-.013+b*.018,v+_*.0048],0,0,Ce.dark)))}if(e.id=50+qd,r([f,i,v+_*.019],()=>e.turned([f,i,v+_*.019],[0,0,_],n?[[0,.0165],[.006,.0165],[.0085,.0145],[.0165,.0162],[.0245,.013],[.028,0]]:[[0,.016],[.026,.012],[.028,0]],Ce.iron,n?12:6)),o.ring){let g=n?20:10,b=Array.from({length:g+1},(S,k)=>{let z=k/g*Gl+Bo/2;return[f+.046*Yn(z),i-.046+.006+.046*wo(z),v+_*(.03-.012*(1-wo(z)))]});r([f,i-.046,v+_*.03],()=>e.cord(b,S=>.0056+.0026*wo(Bo*S)**4,Ce.iron,n?6:4,null,[0,0,1]))}else{let x=n?15:6,g=Array.from({length:x+1},(b,S)=>{let k=S/x,z=Zs(0,k-.8)/.2;return[f-.15*Ua(k/.8,1)-.013*wo(z*Bo*.9),i+.01*wo(k*Bo)-.005*k-.016*(1-Yn(z*Bo*.9)),v+_*(.034+.01*wo(Ua(1,k*2.2)*Bo/2))]});r([f-.07,i,v+_*.04],()=>e.cord(g,b=>b<.001||b>.999?4e-4:.0118-.0052*b+.0022*wo(Bo*Ua(1,b/.8))**2,Ce.iron,n?8:5,b=>1+.16*Yn(2*b),[0,0,1]))}}let u=m-.003,y=i+.064;if(c("a",[a-.315,a-.031],[y-.0085,y+.0085],[u-.0085,u],{r:n?.0022:0,id:60+Gd,kind:Ce.iron,rows:2}),e.id=61,n){r([a-.315,y,m],()=>e.turned([a-.305,y,m],[0,0,-1],[[0,.017],[.0125,.017],[.0155,.013],[.0165,0]],Ce.iron,12));let v=a-.165;r([v,y+.012,m-.008],()=>e.cord([[v,y-.024,m+.002],[v,y-.024,m-.012],[v,y-.016,m-.0185],[v,y+.032,m-.0185],[v,y+.04,m-.012],[v,y+.04,m+.002]],.0048,Ce.iron,6,null,[1,0,0]))}}function zx(e,t,n){let o=Ul[t.id],{W:a,solid:s,stock:r}=Vd(e,t),c=-nl,m=o.hand[1]+.064;r("a",[-.055,a+.055],[-.052,-.0015],[-.118,t.side>0?.03:.034],{r:n?.008:.004,id:70,kind:Ce.sill,rows:n?16:6,dip:n?.0085:.006}),n&&(e.id=71,r("y",[m-.038,m+.034],[a-.0275,a-.024],[c-.036,c-.004],{r:.001,id:71,kind:Ce.iron,rows:1}),r("y",[m-.02,m-.009],[a-.04,a-.026],[c-.03,c-.003],{r:.002,id:71,kind:Ce.iron,rows:1}),s([a-.038,m,c-.016],()=>e.cord([[a-.036,m-.014,c-.016],[a-.043,m-.008,c-.016],[a-.046,m+.006,c-.016]],d=>.0045-.0015*d,Ce.iron,5,null,[0,0,1])));let h=cr[t.id];e.shift=d=>d,xf(e,h,t.side,n)}function $d(e,t,n){let o=ds();t(o,e,!0);let a=o.index.length;t(o,e,!1);let s=o.geometry(),r=s.index.array,c=new be(r.slice(0,a),1),m=new be(r.slice(a),1);return s.setIndex(c),s.computeBoundingBox(),s.computeBoundingSphere(),{geometry:s,lod:{near:c,far:null,on:"near",fine:[{error:n,index:m}]}}}var Tx=e=>$d(e,kx,.006),Rx=e=>$d(e,zx,.006),Lx=`
uniform vec4 uDoorAt; uniform vec2 uDoorSize; uniform vec4 uDoorLight; uniform vec4 uDoorHand; uniform vec2 uDoorStraps; uniform vec3 uDoorPale, uDoorDeep, uDoorMoves, uDoorLamp; uniform sampler2D uWindowSky; uniform mat4 uDoorHome; varying vec3 vDoorWorld;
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
    else k=max(k,.8*(1.-smoothstep(0.,.030,drBox(s-vec2(.5*uDoorSize.x,y),vec2(.5*uDoorSize.x-.046,uDoorHand.w))))); }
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
${gf}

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

`;function Id(e,t,n,o,a=null,s={}){let r=Ul[e.id],[c,m]=Ud(e),h=cr[e.id],d=(y,v,_,w)=>({value:new Je(y,v,_,w)}),l=new ro({name:n?"door "+e.id+" still":e.paint}),f={uDoorAt:d(e.x[0],e.y[0],e.hinge[1],e.side),uDoorSize:{value:new ze(c,m)},uDoorLight:d(r.light.a,r.light.y,r.light.w,r.light.tall),uDoorHand:d(...r.hand,r.ring?1:0,r.ledge),uDoorStraps:{value:new ze(...r.straps)},uDoorPale:{value:new X(...r.pale)},uDoorDeep:{value:new X(...r.deep)},uDoorLamp:{value:new X(h.x,h.y,h.z)},uDoorMoves:o,uDoorHome:{value:new Re},uWindowSky:{value:null},uSkyShift:{value:0},uSkyNear:{value:0},...s};l.onBeforeCompile=y=>{a&&(a.updateWorldMatrix(!0,!1),f.uDoorHome.value.copy(a.matrixWorld).invert()),Object.assign(y.uniforms,f,{uWoodTile:st}),y.vertexShader=`attribute vec3 made; attribute float own; uniform vec4 uDoorAt; uniform vec2 uDoorSize; uniform vec4 uDoorHand; uniform vec3 uDoorMoves; varying vec4 vDoor; varying vec3 vDoorP, vDoorN, vDoorEye, vDoorWorld;
vec3 drTurn(vec3 v,float a){ float s=sin(a),c=cos(a); return vec3(c*v.x-s*v.y,s*v.x+c*v.y,v.z); }
`+y.vertexShader.replace("#include <beginnormal_vertex>",`#include <beginnormal_vertex>
      float drPart=own<50.?0.:own<${qd}.?0.:own<${Gd}.?1.:2.;
      float drAngle=drPart<.5?0.:drPart<1.5?uDoorMoves.y*(uDoorHand.z>.5?-.95:.50):uDoorMoves.y*.20;
      if(drPart>.5)objectNormal=drTurn(objectNormal,drAngle);`).replace("#include <begin_vertex>",`#include <begin_vertex>
      vDoorP=vec3(position.xy-uDoorAt.xy,(position.z-uDoorAt.z)*uDoorAt.w);
      if(drPart>.5){ vec2 c=uDoorAt.xy+(drPart<1.5?uDoorHand.xy:vec2(uDoorSize.x-.305,uDoorHand.y+.064)); transformed=vec3(c,0.)+drTurn(transformed-vec3(c,0.),drAngle); }
      vDoor=vec4(made,own-drPart*100.); vDoorN=objectNormal;
      vDoorWorld=(modelMatrix*vec4(transformed,1.)).xyz; vDoorEye=(cameraPosition-vDoorWorld)*mat3(modelMatrix);`),y.fragmentShader=wa+Rt+xs+Lx+y.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
      float drShine,drLit; vec3 drN=normalize(vDoorN+vec3(0.,0.,1e-5)); drN.z*=uDoorAt.w; vec3 drE=normalize(vDoorEye); drE.z*=uDoorAt.w;
      diffuseColor.rgb=doorPaint(vDoorP,vDoor,drN,drE,length(fwidth(vDoorP)),drShine,drLit);`)},l.customProgramCacheKey=()=>"the doors",t(l);let i=l.onBeforeCompile,u=l.customProgramCacheKey.bind(l);return l.onBeforeCompile=(y,v)=>{i(y,v),y.fragmentShader=y.fragmentShader.replace("#include <opaque_fragment>",`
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
      #include <opaque_fragment>`)},l.customProgramCacheKey=()=>u()+"-doors",za(l,.744,"(1.-smoothstep(.45,.95,uDoorMoves.x))","(uDoorHome*vec4(vDoorWorld,1.))"),l}function jd(e,t,n,o,a){let s={value:new X},r=Tx(t),c=Rx(t);e.geometry.dispose(),e.geometry=r.geometry,e.material=Id(t,n,!1,s,o,a);let m=new Ae(c.geometry,Id(t,n,!0,s,o,a));m.name="IQ_door_"+t.id;for(let[h,d]of[[e,r.lod],[m,c.lod]])Object.assign(h.userData,{lod:d,houseWarp:!0,keepPainted:!0,basic:h.material,doorMoves:s.value,doorHardware:h!==e}),h.receiveShadow=!0;return e.userData.beside=m,o.add(m),[e,m]}function kr(e){let t=Object.entries(e.attributes),n=e.attributes.position?.count||0;if(e.index||n<6||e.groups.length||Object.keys(e.morphAttributes).length||t.some(([,h])=>h.isInterleavedBufferAttribute||h.isInstancedBufferAttribute||h.isGLBufferAttribute||!h.array||h.count!==n))return e;let o=t.map(([,h])=>({bytes:new Uint8Array(h.array.buffer,h.array.byteOffset,h.array.byteLength),size:h.itemSize*h.array.BYTES_PER_ELEMENT})),a=new Int32Array(2**Math.ceil(Math.log2(n*2))).fill(-1),s=a.length-1,r=new(n>65535?Uint32Array:Uint16Array)(n),c=[],m=(h,d)=>{for(let{bytes:l,size:f}of o)for(let i=0,u=h*f,y=d*f;i<f;i++)if(l[u+i]!==l[y+i])return!1;return!0};for(let h=0;h<n;h++){let d=2166136261;for(let{bytes:f,size:i}of o)for(let u=h*i,y=u+i;u<y;u++)d=Math.imul(d^f[u],16777619);let l=(d^d>>>15)&s;for(;a[l]>=0&&!m(h,c[a[l]]);)l=l+1&s;a[l]<0&&(a[l]=c.length,c.push(h)),r[h]=a[l]}if(c.length>n*.9)return e;for(let[h,d]of t){let l=new d.array.constructor(c.length*d.itemSize);c.forEach((f,i)=>l.set(d.array.subarray(f*d.itemSize,(f+1)*d.itemSize),i*d.itemSize)),e.setAttribute(h,new be(l,d.itemSize,d.normalized))}return e.setIndex(new be(r,1)),e}function Vl(e,t){let n=new Ue;for(let[o,a]of Object.entries(e.attributes)){let s=a.itemSize,r=new a.array.constructor(t.length*3*s);t.forEach((c,m)=>r.set(a.array.subarray(c*s,(c+3)*s),m*3*s)),n.setAttribute(o,new be(r,s,a.normalized))}return n}function Kd(e,t,n,o){let a=new Ae(t,n);a.name=o,a.castShadow=e.castShadow,a.receiveShadow=e.receiveShadow,a.userData={...e.userData},a.position.copy(e.position),a.quaternion.copy(e.quaternion),a.scale.copy(e.scale),e.parent.add(a)}function Xd({planks:e,house:t,slab:n,light:o,rear:a}){e.updateWorldMatrix(!0,!1);let s=t.matrixWorld.clone().invert().multiply(e.matrixWorld),r=new X;c(),a&&m(),kr(e.geometry);function c(){let h=e.geometry.index?e.geometry.toNonIndexed():e.geometry.clone(),d=h.attributes.position,l=[],f=-1e9,i=1e9;for(let _=0;_<d.count;_+=3){if([0,1,2].every(g=>(r.fromBufferAttribute(d,_+g).applyMatrix4(s),pl.old(r.x,r.y,r.z))))continue;let w=0,x=0;for(let g=0;g<3;g++)r.fromBufferAttribute(d,_+g).applyMatrix4(s),w+=r.x/3,x+=r.z/3;if(!(w>1.3&&w<3.16&&x>.62&&x<1.56)){l.push(_);continue}for(let g=0;g<3;g++)r.fromBufferAttribute(d,_+g).applyMatrix4(e.matrixWorld),f=Math.max(f,r.y),i=Math.min(i,r.y)}if(f<=-1e8)return;e.geometry.dispose(),e.geometry=Vl(h,l),i-=.23;let u=f-i,y=dd(n.w,u,n.d);y.applyMatrix4(new Re().makeBasis(n.x,new X(0,1,0),n.z).setPosition(n.at.x,i+u/2,n.at.z)),y.applyMatrix4(e.matrixWorld.clone().invert());let v=e.material.clone();o(v),md(v),Kd(e,y,v,"IQ_door_step_stone")}function m(){let h=e.geometry.index?e.geometry.toNonIndexed():e.geometry,d=h.attributes.position,l=[],f=[];for(let v=0;v<d.count;v+=3){let _=0,w=0,x=0,g=1e9;for(let S=0;S<3;S++)r.fromBufferAttribute(d,v+S).applyMatrix4(s),_+=r.x/3,w+=r.y/3,x+=r.z/3,g=Math.min(g,r.y);(_>a.x[0]-.08&&_<a.x[1]+.08&&x>a.hinge[1]-.105&&x<a.hinge[1]+.035&&g>a.y[0]-.025&&w>a.y[0]+.01?f:l).push(v)}if(!f.length)return;let i=Vl(h,l),u=Vl(h,f);for(let v of[i,u])v.computeBoundingSphere(),v.computeBoundingBox();h!==e.geometry&&h.dispose(),e.geometry.dispose(),e.geometry=i;let y=e.material.clone();y.onBeforeCompile=e.material.onBeforeCompile,y.customProgramCacheKey=e.material.customProgramCacheKey,y.color.multiply(new Ut(...a.tint)),y.name=e.material.name+"_frame",Kd(e,u,y,"IQ_rear_door_frame"),kr(u)}}function Yd(e,t){let n=e.index,o=e.attributes.position;if(!n)return 0;let a=new Map,s=[],r=new Int32Array(o.count);for(let x=0;x<o.count;x++){let g=[o.getX(x),o.getY(x),o.getZ(x)],b=g.map(S=>Math.round(S*1e4)).join();a.has(b)||(a.set(b,s.length),s.push(g)),r[x]=a.get(b)}let c=s.length,m=(x,g)=>x<g?x*c+g:g*c+x,h=new Map;for(let x=0;x<n.count;x+=3)for(let g=0;g<3;g++){let b=r[n.getX(x+g)],S=r[n.getX(x+(g+1)%3)];b!==S&&h.set(m(b,S),(h.get(m(b,S))||0)+1)}let d=[...h].filter(([,x])=>x===1).map(([x])=>[Math.floor(x/c),x%c]),l=[...new Set(d.flat())],f=new Map;for(let[x,g]of d){let b=s[x],S=s[g].map((p,E)=>p-b[E]),k=Math.hypot(...S);if(k<2*.004)continue;let z=[];for(let p of l){let E=[s[p][0]-b[0],s[p][1]-b[1],s[p][2]-b[2]],M=(E[0]*S[0]+E[1]*S[1]+E[2]*S[2])/k/k;M*k<.004||(1-M)*k<.004||Math.hypot(E[0]-M*S[0],E[1]-M*S[1],E[2]-M*S[2])<.001&&z.push(p)}z.length&&f.set(m(x,g),z)}if(!f.size)return 0;let i=[],u=[...r],y=[],v=x=>s[u[x]],_=x=>{for(let g=0;g<3;g++){let b=x[g],S=x[(g+1)%3],k=x[(g+2)%3],z=v(b),p=v(S),E=f.get(m(u[b],u[S]))||f.get(x.cut?.[g]);if(!E)continue;let M=p.map((R,B)=>R-z[B]),T=M[0]**2+M[1]**2+M[2]**2,A=R=>((s[R][0]-z[0])*M[0]+(s[R][1]-z[1])*M[1]+(s[R][2]-z[2])*M[2])/T,D=E.map(R=>[A(R),R]).filter(([R])=>R>1e-4&&R<1-1e-4).sort((R,B)=>R[0]-B[0]);if(!D.length)continue;let[L,P]=D[D.length>>1],F=o.count+i.length,H=x.cut?.[g]??m(u[b],u[S]);i.push([b,S,L]),u.push(P);let I=[b,F,k],W=[F,S,k];I.cut=[H,void 0,x.cut?.[(g+2)%3]],W.cut=[H,x.cut?.[(g+1)%3],void 0],_(I),_(W);return}y.push(x[0],x[1],x[2])};for(let x=0;x<n.count;x+=3)_([n.getX(x),n.getX(x+1),n.getX(x+2)]);let w=o.count+i.length;for(let[x,g]of Object.entries(e.attributes)){let b=g.itemSize,S=new t(new g.array.constructor(w*b),b,g.normalized);for(let k=0;k<o.count;k++)for(let z=0;z<b;z++)S.setComponent(k,z,g.getComponent(k,z));i.forEach(([k,z,p],E)=>{let M=o.count+E;for(let T=0;T<b;T++)S.setComponent(M,T,x==="position"?s[u[M]][T]:S.getComponent(k,T)*(1-p)+S.getComponent(z,T)*p)}),e.setAttribute(x,S)}return e.setIndex(new t(new(w>65535?Uint32Array:Uint16Array)(y),1)),i.length}function Qd(e){let t=e.index,n=e.attributes.position;if(!t)return 0;let o=new Map,a=Int32Array.from({length:n.count},(d,l)=>l),s=d=>{for(;a[d]!==d;)d=a[d]=a[a[d]];return d};for(let d=0;d<n.count;d++){let l=[n.getX(d),n.getY(d),n.getZ(d)].map(f=>Math.round(f*1e3)).join();o.has(l)?a[s(d)]=s(o.get(l)):o.set(l,d)}for(let d=0;d<t.count;d+=3){let l=s(t.getX(d));a[s(t.getX(d+1))]=l,a[s(t.getX(d+2))]=l}let r=new Map;for(let d=0;d<t.count;d+=3){let l=s(t.getX(d)),f=r.get(l)||r.set(l,{n:0,lo:[1e9,1e9,1e9],hi:[-1e9,-1e9,-1e9]}).get(l);f.n++;for(let i=0;i<3;i++){let u=t.getX(d+i);[n.getX(u),n.getY(u),n.getZ(u)].forEach((y,v)=>{f.lo[v]=Math.min(f.lo[v],y),f.hi[v]=Math.max(f.hi[v],y)})}}let c=d=>{let l=r.get(d),[f,i,u]=l.hi.map((y,v)=>y-l.lo[v]);return l.n<=24&&f<.4&&u<.4&&f>.1&&u>.1&&i>4},m=[];for(let d=0;d<t.count;d+=3)c(s(t.getX(d)))||m.push(t.getX(d),t.getX(d+1),t.getX(d+2));let h=(t.count-m.length)/3;return h&&e.setIndex(new t.constructor(new t.array.constructor(m),1)),h}var Zd={waterLevel:.02,polygon:[[-7.987894694399442,-22.549935341269553],[-7.9771248615490435,-22.70002537855673],[-7.956132778892359,-22.841797932956577],[-7.9154523742137695,-22.997999377431473],[-7.867172068752532,-23.131831141397704],[-7.828849046631001,-23.2164294842829],[-7.75160247476648,-23.35458339250706],[-7.641948295944461,-23.51343848504676],[-7.514208167223112,-23.64982440836896],[-7.336780399498208,-23.79168626844341],[-7.107035874805265,-23.949429633356683],[-7.078409245022858,-23.94180337429376],[-6.99611732992006,-23.680307416175722],[-6.972159842021256,-23.593489317509714],[-6.940715121485183,-23.44358450252468],[-6.92589407647665,-23.26455149443727],[-6.929736836264584,-23.168526754231056],[-6.942886506066648,-23.032273676371776],[-6.973367385879903,-22.868357359752338],[-7.001719549127445,-22.77114103295838],[-7.043137963754038,-22.65590984496234],[-7.0871245666938485,-22.557976906402487],[-7.173073877334716,-22.406881644748765],[-7.240863331073182,-22.306325083134613],[-7.3325329328049635,-22.195155241179748],[-7.388805444456387,-22.138347527698798],[-7.519572131189774,-22.02806122001669],[-7.8229065805350695,-21.796120778863962],[-7.845394800355291,-21.80435338801289],[-7.94134316677993,-22.177827766216243],[-7.9742718719461765,-22.335138472207138],[-7.987497899897865,-22.462030493944205]],center:[-7.456798273348511,-22.890403912711033]};var $l={center:[-1.7501424551010132,3.8930039405822754,-4.386573791503906],lit_srgb:[231,212,193],shade_srgb:[65,69,61],source_median_srgb:[241,236,227],changed_foot_faces:[0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31,32,33,34,35,36,37,38,39,40,41,42,43,44,45,46,47,48,49,50,51,52,53,54,55,56,57,58,59,60,61,62,63,64,65,66,67,68,69,70,71,72,73,74,75,76,77,78,79,80,81,82,83,84,85,86,87,88,89,90,91,92,93,94,95,96,97,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,114,115,116,117,118,119,120,121,122,123,124,125,126,127,128,129,130,131,132,133,134,135,136,137,138,139,140,141,142,143,144,145,146,147,148,149,150,151,152,153,154,155,156,157,158,159,160,161,162,163,164,165,166,167,168,169,2908,2909,2910,2911,2912,2913,2914,2915,2916,2917,2918,2919,2920,2921,2922,2923,2924,2925,2926,2927,2928,2929,2930,2931,2932,2933,2934,2935,2936,2937,2938,2939,2940,4063,4067,4068,4072,4073,4077,4223,4224,4225,4226,4227,4229,4230,4231,4234,4235,4236,4414,4415,19439,19440,19441],weathered_corners:[-4.984452296074341,-.7439188854702072,7.915547703925659,7.7821],texture_source:"reference/textures/facade/whole-house-oil-v171.png",rear_shade_srgb:[124,119,103],front_lit_srgb:[222,190,165],side_texture_strength:.22};var Js={materials:{WEB_HM_home_window_4:{reflection:.94,blur:1},WEB_HM_home_window_18:{reflection:1.02,blur:.92},WEB_HM_home_window_19:{reflection:.52,blur:1.25,interior:0},WEB_HM_home_window_20:{reflection:1.05,blur:.8,interior:0,frontDaylight:1,frontGlazing:1,sideCurtains:0},WEB_HM_home_window_21:{reflection:1.05,blur:.8,interior:0,frontDaylight:1,frontGlazing:1,sideCurtains:0},WEB_HM_home_window_22:{reflection:1.05,blur:.8,interior:0,roomVariation:.045,blindOpening:0,frontDaylight:1,frontGlazing:1,sideCurtains:0},WEB_HM_home_window_23:{reflection:1.05,blur:.8,interior:0,roomVariation:.045,blindOpening:0,frontDaylight:1,frontGlazing:1,sideCurtains:0},WEB_HM_home_window_24:{reflection:1.05,blur:1,frontGlazing:1,frontDaylight:0,interior:0,blindOpening:0,sideCurtains:0,roomVariation:0,lift:.6},WEB_HM_home_window_25:{reflection:.84,blur:1.45},WEB_HM_home_window_32:{reflection:1.05,blur:.8,interior:0,roomVariation:.045,blindOpening:0,frontDaylight:1,frontGlazing:1,sideCurtains:0},WEB_HM_home_window_33:{reflection:1.05,blur:.8,interior:0,roomVariation:.045,blindOpening:0,frontDaylight:1,frontGlazing:1,sideCurtains:0},WEB_HM_home_window_34:{reflection:1.05,blur:.8,interior:0,roomVariation:.045,blindOpening:0,frontDaylight:1,frontGlazing:1,sideCurtains:0},WEB_HM_home_window_35:{reflection:1.05,blur:.8,interior:.94,roomVariation:-.025,blindOpening:0,frontDaylight:1,frontGlazing:1,sideCurtains:1},WEB_HM_home_window_36:{reflection:1.05,blur:.8,interior:.94,roomVariation:.045,blindOpening:0,frontDaylight:1,frontGlazing:1,sideCurtains:1}},views:{original:{label:"Front upper left \u2014 closed curtains",eye:[1.3976149559020996,5.089506149291992,2.7602779865264893],target:[-.7384145855903625,5.089506149291992,.9640572667121887],fov:50},gathered:{label:"Front upper middle \u2014 closed curtains",eye:[4.105578891932964,5.188506126403809,-.45997825264930725],target:[1.969549410045147,5.188506126403809,-2.256199389696121],fov:50},closed:{label:"Front upper right \u2014 closed curtains",eye:[6.437035083770752,5.152506351470947,-3.2324986457824707],target:[4.3010053634643555,5.152506351470947,-5.028719902038574],fov:50},cafe:{label:"Front lower left \u2014 parted curtains",eye:[1.4343006610870361,3.1015024185180664,2.7166526317596436],target:[-.7017291188240051,3.1015024185180664,.9204317927360535],fov:50},swept:{label:"Front lower right \u2014 parted curtains",eye:[6.428346157073975,3.058502435684204,-3.2221665382385254],target:[4.292316436767578,3.058502435684204,-5.018387317657471],fov:50},roller:{label:"Rear upper left \u2014 roller",eye:[-8.710698127746582,5.148006439208984,-7.430671691894531],target:[-6.3545379638671875,5.148006439208984,-5.449339389801025],fov:50},roman:{label:"Rear upper right \u2014 roman",eye:[-5.94320011138916,5.148006439208984,-10.721724510192871],target:[-3.587040424346924,5.148006439208984,-8.740392684936523],fov:50},privacy:{label:"Small side window \u2014 privacy",eye:[-5.303554058074951,5.439507007598877,3.4764301776885986],target:[-4.0807085037231445,5.439507007598877,2.022246837615967],fov:50},attic:{label:"Attic window \u2014 centered",eye:[4.003900057220459,7.463011093139649,-11.229307524108886],target:[2.372250324630737,7.463011093139649,-9.288982740783691],fov:50}}};var Qn={points:[[-5.089419841766357,-7.194624722003937],[-5.43648081715508,-7.290950428933904],[-5.748990816535627,-7.428363466648519],[-6.038466831910721,-7.593168058219567],[-6.316425855283091,-7.771668426718831],[-6.558851281868285,-8.02407998877454],[-6.7608025342595734,-8.366365001993307],[-6.978364302466784,-8.68938999367238],[-7.22227557895765,-8.97978026500778]],width:.48,door_shift_local_x:-.7634999960743412,moved_vertices:1336};var ce={about:"The Blender names the viewer depends on, by the role each plays. main.js reads them as M.* and carries no name of its own; tests/world-manifest.test.mjs checks every entry against web/island_world.glb, so a rename in Blender fails a test instead of the look.",nodes:{island:"WEB_island",meadow:"WEB_meadow",meadowTable:"WEB_meadow_table",house:"WEB_HM_home",tree:"WEB_HM_tree_og",water:"WEB_water"},materials:{housePaintRetint:"WEB_HM_home_paint_8",houseRearDoor:"WEB_HM_home_paint_9",houseRoofBoards:"WEB_HM_home_paint_0",houseRoofEdgeTrim:"WEB_HM_home_paint_39",houseEavesFront:"WEB_HM_home_paint_26",houseSillFlowers:"WEB_HM_home_garden_37",doorStep:"WEB_HM_home_garden_27",chimneyFlue:"WEB_HM_home_paint_17",pier:"WEB_HM_shore_paint_1",boat:"WEB_HM_shore_paint_0",rope:"WEB_HM_shore_paint_2",ground:"WEB_island_mat",roofPaint1:"WEB_HM_home_paint_1",roofPaint2:"WEB_HM_home_paint_2"},pictures:{oak:"aged-oak",timber:"oil_EaveTimber"},prefixes:{housePart:"WEB_HM_home_",houseWindow:"WEB_HM_home_window_",housePlaster:"WEB_HM_home_plaster_",houseGarden:"WEB_HM_home_garden_",houseFlashing:"WEB_HM_home_flashing_",houseChimney:"WEB_HM_home_chimney_"},substrings:{house:"home",bench:"HM_bench",clothes:"clothes",bark:"IllustratedBark",leaf:"IllustratedLeaf",oil:"_Oil",petal:"petal"},optional:{about:"roles a world file may lack, the viewer handling both: the shipped crown's leaf cards leave the core with blender/scripts/remove_old_crown.py (V288; the grown tree's atlas is then web/tree-leaf-atlas.*)",substrings:["leaf"]}};var ei=new URLSearchParams(location.search).has("embed")&&window.parent!==window,Jd=[],em=e=>{Jd.push(e)},tm=!1,om=()=>{tm=!0},gt=e=>{for(let t of Jd)t(e);ei&&!tm&&window.parent.postMessage({isola:"v1",...e},location.origin)},Nx={opening:!1};function nm(e,t,n){return new Promise(o=>{let a=null,s=!1,r=()=>{clearTimeout(c),removeEventListener("message",m),o(a)},c=setTimeout(()=>{s||r()},2500);function m(h){h.origin!==location.origin||!h.data||(h.data.isola==="ack"?(s=!0,Nx.opening=!!h.data.opening):h.data.isola==="go"&&(h.data.world instanceof Blob&&(a=h.data.world),r()))}addEventListener("message",m),gt({type:"hello",glb:e,build:t,bytes:n})})}var Kl="isola-back",Px=10*6e4,am=()=>{try{return globalThis.sessionStorage}catch{return null}},jl=e=>Math.round(e*1e4)/1e4,ti=(e,t)=>Array.isArray(e)&&e.length===t&&e.every(Number.isFinite);function rm(e,t=am(),n=Date.now()){if(!ti(e?.eye,3)||!ti([e.yaw,e.pitch],2))return!1;try{return t.setItem(Kl,JSON.stringify({...e,eye:e.eye.map(jl),yaw:jl(e.yaw),pitch:jl(e.pitch),t:n})),!0}catch{return!1}}function sm(e=am(),t=Date.now()){let n=null;try{n=JSON.parse(e.getItem(Kl)),e.removeItem(Kl)}catch{return null}return n&&ti(n.eye,3)&&ti([n.yaw,n.pitch],2)&&t-n.t>=0&&t-n.t<Px?{eye:n.eye,yaw:n.yaw,pitch:n.pitch,hour:Number.isFinite(n.hour)?n.hour:0,inside:!!n.inside,bench:!!n.bench}:null}function im({camera:e,fly:t,free:n}){let o=null;return{step(){if(!n())return;let a=e.position;o||={eye:[0,0,0]},o.eye[0]=a.x,o.eye[1]=a.y,o.eye[2]=a.z,o.yaw=t.yaw,o.pitch=t.pitch,o.inside=!!globalThis.HOUSE_WALK?.within},get last(){return o}}}async function lm(e,{lookat:t,house:n,hours:o,stall:a=60,second:s=1e3}){let r=!1,c,m,h=async()=>{if(e.inside&&(await n.load(),r||n.state!=="ready"))return!1;let[l,f,i]=e.eye,u=Math.cos(e.pitch);if(t(l,f,i,l-Math.sin(e.yaw)*u,f+Math.sin(e.pitch),i-Math.cos(e.yaw)*u),e.hour){let y=await o();if(r)return!0;y?.set(e.hour)}return!0},d=new Promise(l=>{c=Ms(a,()=>l(!1),s);let f=-1;m=setInterval(()=>{n.progress!==f&&(f=n.progress,c.heard())},s/4)});try{return await Promise.race([h(),d])}catch(l){return console.warn("not back where one was",l),!1}finally{r=!0,clearInterval(m),c.end()}}function cm(e){let t=e.geometry,{position:n,uv:o}=t.attributes;if(o?.count!==288||n.count!==o.count)return null;let a=Array.from({length:32},()=>new X),s=new Uint8Array(32),r=new X,c=new be(new Float32Array(o.count*3),3);for(let u=0;u<o.count;u++){let y=Math.round(31*o.getX(u));if(y<0||y>31)return null;o.getY(u)<.99&&(a[y].add(r.fromBufferAttribute(n,u).applyMatrix4(e.matrixWorld)),s[y]++)}if(s.some(u=>u!==8))return null;let m=new X(.006,0,.06),h=new Float32Array(32),d=new X,l=0,f=0,i=0;for(let u=0;u<a.length;u++){let y=Math.max(0,(u-2)/29),v=4*y*(1-y);a[u].multiplyScalar(1/s[u]).addScaledVector(m,ao.smoothstep(y,.9,1)),u&&(r.subVectors(a[u],a[u-1]),h[u]=h[u-1]+r.length(),r.normalize(),d.addScaledVector(r,y-f),l+=r.y*(v-i)),f=y,i=v}if(Math.abs(l)<.01)return null;for(let u=0;u<o.count;u++){let y=Math.round(31*o.getX(u));c.setXYZ(u,Math.max(0,(y-2)/29),h[y],o.getY(u))}return t.setAttribute("cord",c),{eye:a[2],sag:d.divideScalar(l),tie:m}}var fm=`
  vLay=cord;
  float t=cord.x;
  vec3 shift=cross(spin,uEye-uBoatC)+vec3(0.,uBoatHeave,0.);
  if(t==0.) rB+=cross(spin,rB)+vec3(0.,uBoatHeave,0.);
  else {
    rB+=shift*(1.-t)+uTie*smoothstep(.9,1.,t);
    rB.y+=4.*t*(1.-t)*dot(uSag,shift);
  }
`,um=`
  {
    float lay=vLay.y*30.-3.*vLay.z, k=fwidth(lay), st=abs(fract(lay)-.5)*2., w=max(.03,1.2*k), far_=smoothstep(.22,.60,k);
    float wrap=1.-smoothstep(.018,.048,min(vLay.x,1.-vLay.x)), fine=1.-smoothstep(.09,.4,fwidth(vLay.y)*88.);
    float yarn=.5+.25*sin(vLay.y*611.+vLay.z*37.)+.25*sin(vLay.y*283.-vLay.z*61.);
    vec3 cord_=mix(vec3(.215,.132,.064),vec3(.370,.250,.135),.8*smoothstep(.52-w,.52+w,st+.10*(yarn-.5)))*(.90+.20*mix(.5,yarn,fine));
    cord_=mix(cord_,vec3(.052,.031,.022),.9*(1.-smoothstep(.10,.10+w,st)));
    outgoingLight=mix(cord_,vec3(.225,.143,.074),far_);
    outgoingLight*=1.-wrap*(.32+.27*fine*sin(6.2831853*88.*vLay.y));
  }
`;var dm="textureGrad(uWoodTile,at,clamp(dFdx(g),-px,px)*s,clamp(dFdy(g),-px,px)*s)";if(!Rt.includes(dm))throw new Error("shore-wood: the read in wood-brush.js has changed");var mm=Rt.replace(dm,()=>"textureLod(uWoodTile,at,log2(max(1.,px*.76*float(textureSize(uWoodTile,0).x))))");var{sin:Zn,cos:oi,PI:zr,abs:so,min:mt,max:tt,hypot:Tr,floor:Yl,sign:Ox}=Math,Ve=(e,t,n)=>new X(e,t,n),pm={c:[-7.45679827,-22.89040391],axis:[.3278029,-.94474613]},Cx=1,Fx=2,hm=3,Ix=4,vm=5,qx=6,xm=7,gm=8,wm=9,ym=10,Gx=11,Ux=[[[.026,-.117],[.125,-.1072],[.226,-.106],[.32,-.1045],[.402,-.074],[.464,-.012],[.4985,.1]],[[.026,-.117],[.123,-.1065],[.221,-.105],[.313,-.1015],[.3925,-.071],[.4535,-.011],[.4862,.1016]],[[.026,-.113],[.1175,-.102],[.21,-.099],[.2965,-.0905],[.3695,-.0555],[.424,.0035],[.458,.1075]],[[.025,-.1025],[.1075,-.09],[.192,-.0855],[.269,-.07],[.332,-.031],[.378,.0255],[.412,.118]],[[.025,-.087],[.0955,-.0715],[.1675,-.0595],[.231,-.034],[.2785,.0105],[.311,.067],[.346,.136]],[[.028,-.06],[.0775,-.0365],[.127,-.01],[.163,.027],[.19,.0675],[.214,.11],[.25,.1635]]],Vx={1:[[.985,-.054],[1.046,-.024],[1.098,.016],[1.143,.064],[1.18,.118],[1.211,.18],[1.238,.262]],"-1":[[-1,-.054],[-1.062,-.026],[-1.114,.008],[-1.16,.05],[-1.202,.098],[-1.236,.15],[-1.274,.215]]},Va=e=>e<=0?0:e>=12?13:e+.5,$x=[-1,...Array.from({length:11},(e,t)=>(t-5)*.19),1],bm=(e,t,n,o,a)=>t+.5*a*(n-e+a*(2*e-5*t+4*n-o+a*(3*(t-n)+o-e))),Lr=(e,t)=>{if(e<0){let o=Lr(0,t),a=Lr(1,t);return o.map((s,r)=>2*s-a[r])}if(e>12){let o=Lr(12,t),a=Lr(11,t);return o.map((s,r)=>2*s-a[r])}if(e===0||e===12){let o=Vx[e?1:-1][t];return[o[0],.0175,o[1]]}let n=Ux[so(e-6)][t];return[$x[e],n[0],n[1]]},jx=Array.from({length:7},(e,t)=>Array.from({length:15},(n,o)=>Lr(o-1,t))),yo=(e,t)=>{let n=mt(12.99999,tt(0,t*13)),o=mt(11,tt(0,n<1.5?0:Yl(n-.5))),a=Va(o),s=Va(o+1),r=s-a,c=(n-a)/r,m=jx[e],h=(d,l)=>{let f=d?Va(d)-Va(d-1):1.5,i=d<12?Va(d+1)-Va(d):1.5,u=(m[d+1][l]-m[d][l])/f,y=(m[d+2][l]-m[d+1][l])/i;return(u*i+y*f)/(f+i)};return[0,1,2].map(d=>{let l=m[o+1][d],f=m[o+2][d],i=h(o,d)*r,u=h(o+1,d)*r,y=c*c,v=y*c;return(2*v-3*y+1)*l+(v-2*y+c)*i+(3*y-2*v)*f+(v-y)*u})},Kx=(e,t)=>e<0?yo(0,t).map((n,o)=>2*n-yo(1,t)[o]):e>6?yo(6,t).map((n,o)=>2*n-yo(5,t)[o]):yo(e,t),sn=(e,t)=>{let n=mt(5,Yl(t)),o=t-n,a=[-1,0,1,2].map(s=>Kx(n+s,e));return[0,1,2].map(s=>bm(a[0][s],a[1][s],a[2][s],a[3][s],o))},Ar=(e,t)=>{let o=sn(tt(0,e-.004),t),a=sn(mt(1,e+.004),t),s=sn(e,tt(0,t-.05)),r=sn(e,mt(6,t+.05)),c=Ve(a[0]-o[0],a[2]-o[2],a[1]-o[1]);return Ve(r[0]-s[0],r[2]-s[2],r[1]-s[1]).cross(c).normalize().multiplyScalar(-1)},Xl=e=>{let t=0,n=1;for(let o=0;o<24;o++){let a=(t+n)/2;yo(4,a)[0]<e?t=a:n=a}return(t+n)/2},Jn=.027,ni=(e,t,n=Jn)=>{let o=sn(e,t),a=Ar(e,t);return Ve(o[0]-a.x*n,o[2]-a.y*n,tt(.004,o[1]-a.z*n))},Rr=e=>{let t=0,n=1;for(let o=0;o<24;o++){let a=(t+n)/2;yo(6,a)[0]<e?t=a:n=a}return yo(6,(t+n)/2)},pt={x:.48,w:.05,y:.058,t:.0175},Sm=[[-.84,.055,.87,.15],[-.8,-.118,.89,-.07]],_m=pt.y+pt.t+.018;function Em(e=!1){let{put:t,index:n,mesh:o}=ba(Ve(1,1,1),e,900),[a,s]=pm.c,[r,c]=pm.axis,m=(w,x)=>x?Ve(w.x*r-w.z*c,w.y,w.x*c+w.z*r):Ve(a+w.x*r-w.z*c,.02+w.y,s+w.x*c+w.z*r),h=(w,x,g,b,S)=>S?n.push(w,g,x,w,b,g):n.push(w,x,g,w,g,b),d=(w,x)=>w*20+x,l=(w,x,g=0)=>{let b=tt(0,mt(1,(Rr(tt(-1.2,mt(1.2,w)))[2]-x)/.2)),S=x<pt.y-.01?.3*tt(0,1-tt(0,so(so(w)-pt.x)-pt.w)/.07):0,k=.26*tt(0,mt(1,(so(w)-.8)/.25));return tt(.25,1-.38*b-S-k*(.4+.6*b))},f=e?26:46,i=.0062;for(let w of[1,-1])for(let x=0;x<6;x++)for(let g of[0,1]){let b=e?[0,.5,1]:[0,.33,.67,1],S=[],k=g?[...b.map(z=>[z,-Jn-i*.8*(1-z),0]),[1,-Jn-i*.8,1]]:[[0,-.001,1],[0,i-.0014,1],...b.map(z=>[z+(z?0:.02),i*(1-z),0])];for(let[z,p,E]of k){let M=[];for(let T=0;T<=f;T++){let A=T/f,D=A,L=mt(6,x+z),P=sn(D,L),F=Ar(D,L),H=mt(1,mt(D,1-D)*14),I=g?p:p*H,W=Ve(P[0]+F.x*I,P[2]+F.y*I,tt(g?.003:0,P[1]+F.z*I)),R=Ve(0,1,0).addScaledVector(F,-F.y).normalize(),B=g?E?R.clone():F.clone().multiplyScalar(-1):E?R.clone().multiplyScalar(-1).addScaledVector(F,.35):F.clone();B.normalize(),W.z*=w,B.z*=w;let q=P[0],C=(z-.5)*2,j=Tr(...yo(x+1,D).map((U,oe)=>U-yo(x,D)[oe]))/2;M.push(t(m(W),m(B,1),[q,C*j,E?1:0,d(g?Fx:Cx,x+(w<0?6:0))],[j,1,1.2,g?l(q,P[2])*(E?.62:1):E?.5:1]))}S.push(M)}for(let z=0;z+1<S.length;z++){if(!g&&z===1)continue;let p=g&&z===S.length-2?w>0:w>0!=!!g;for(let E=0;E<f;E++)h(S[z][E],S[z+1][E],S[z+1][E+1],S[z][E+1],p)}}function u(w,x,g,b,S,{r:k=.004,caps:z=[1,1],shade:p=()=>1,h:E=null}={}){let M=e?1:2,T=4*(M+1),A=[],D=[];for(let W=0;W<=x;W++)D.push(g(W/x));let L=0,P=D.map(([W,R],B)=>{let q=D[tt(0,B-1)][0],C=D[mt(x,B+1)][0],j=C.clone().sub(q).normalize(),U=R.clone().addScaledVector(j,-R.dot(j)).normalize();return[W,j,U,j.clone().cross(U)]}),F=D.reduce((W,R,B)=>W+(B?R[0].distanceTo(D[B-1][0]):0),0),H=(W,R)=>{let[B,q,C,j]=P[W],[U,oe]=E?E(W/x):[b,S],re=[],J=mt(k,U*.8,oe*.8),Q=R?J*.45:0;for(let se=0;se<4;se++)for(let ue=0;ue<=M;ue++){let ae=(se+ue/M)*zr/2,ge=[1,-1,-1,1][se],Z=[1,1,-1,-1][se],ee=oi(ae),V=Zn(ae),O=ge*(U-J-Q)+ee*J,Y=Z*(oe-J-Q)+V*J,fe=B.clone().addScaledVector(C,O).addScaledVector(j,Y),ie=C.clone().multiplyScalar(ee).addScaledVector(j,V).addScaledVector(q,R*.8).normalize();re.push(t(m(fe),m(ie,1),[L-F/2,O,Y,w],[U,oe,F/2,p(fe,ie)]))}return re},I=mt(.0035,F/x*.3);for(let W=0;W<=x;W++)if(W&&(L+=D[W][0].distanceTo(D[W-1][0])),W===0&&z[0])A.push(H(0,-1)),P[0][0]=P[0][0].clone().addScaledVector(P[0][1],I),A.push(H(0,0));else if(W===x&&z[1]){let R=P[x][0].clone();P[x][0]=R.clone().addScaledVector(P[x][1],-I),A.push(H(x,0)),P[x][0]=R,A.push(H(x,1))}else A.push(H(W,0));for(let W=0;W+1<A.length;W++)for(let R=0;R<T;R++)h(A[W][R],A[W][(R+1)%T],A[W+1][(R+1)%T],A[W+1][R]);for(let W of[0,1])if(z[W]){let R=A[W?A.length-1:0],[B,q]=P[W?x:0],C=q.clone().multiplyScalar(W?1:-1),j=t(m(B),m(C,1),[(W?1:-1)*F/2,0,0,w],[b,S,F/2,p(B,C)]);for(let U=0;U<T;U++)W?n.push(j,R[U],R[(U+1)%T]):n.push(j,R[(U+1)%T],R[U])}}let y=Ve(0,0,1),v=Ve(0,1,0);{let w=[[-1.293,.292],[-1.288,.24],[-1.27,.18],[-1.236,.092],[-1.18,.008],[-1.1,-.048],[-1,-.084],[-.86,-.112],[-.66,-.138],[-.44,-.158],[-.22,-.172],[0,-.178],[.22,-.172],[.44,-.158],[.66,-.138],[.84,-.114],[.96,-.092],[1.052,-.052],[1.128,.012],[1.194,.102],[1.24,.19],[1.272,.27],[1.29,.335],[1.3,.392]],x=w.length-1,g=k=>{let z=mt(x-1e-6,k*x),p=Yl(z),E=z-p,M=A=>w[tt(0,mt(x,A))];return[0,1].map(A=>bm(M(p-1)[A],M(p)[A],M(p+1)[A],M(p+2)[A],E))},b=k=>.026+.012*tt(0,mt(1,(so(k)-.8)/.3)),S=k=>{let z=g(tt(0,k-.01)),p=g(mt(1,k+.01)),E=Tr(p[0]-z[0],p[1]-z[1]);return[-(p[1]-z[1])/E,(p[0]-z[0])/E]};u(d(xm,0),e?40:70,k=>{let z=g(k),p=S(k),E=b(z[0]);return[Ve(z[0]+p[0]*E,z[1]+p[1]*E,0),y]},.0175,.03,{r:.006,h:k=>[.0175+.002*tt(0,so(k-.5)*2-.93)/.07,b(g(k)[0])]});for(let k of[1,-1])u(d(xm,k>0?1:2),9,z=>{let p=k>0?1:0,E=z*5.9+.05,M=sn(p,E);return[Ve(M[0]-k*(.04-.006*z),M[2]+.012*(1-z),0),y]},.023,.016,{r:.004,shade:z=>l(z.x,z.y)})}[-.855,-.665,-.475,-.285,-.095,.095,.285,.475,.665,.855].forEach((w,x)=>{let g=Xl(w);u(d(hm,x),e?18:30,b=>{let S=b*2-1,k=so(S)*5.88,z=ni(g,k,Jn+.0085);if(k<.9){let p=ni(g,.9,Jn+.0085);z.y=tt(z.y,p.y)}return z.z*=Ox(S)||1,so(S)<.02&&(z.z=0),[z,Ve(1,0,0)]},.0115,.0062,{r:.003,caps:[0,0],shade:b=>l(b.x,b.y)})}),[[0,.83],[.106,.7],[-.106,.69],[.212,.47],[-.212,.48]].forEach(([w,x],g)=>{let b=S=>-.0585+.078*S*S+.002*Zn(g*2.1);u(d(Ix,g),e?6:12,S=>{let k=(S*2-1)*x;return[Ve(k+.008*Zn(g*3),b(k),w*(1-.1*(k/x)**2)),y]},.048,.0065,{r:.0035,shade:(S,k)=>l(S.x,S.y+.03)*(k.y<-.3?.5:1)*(1-.22*tt(0,(so(S.z)-.2)/.06))})});for(let w of[1,-1])u(d(hm,w>0?10:11),e?10:18,x=>{let g=(x*2-1)*.74,b=Xl(g),S=3,k=6;for(let p=0;p<18;p++){let E=(S+k)/2;sn(b,E)[2]<.029?S=E:k=E}let z=ni(b,S,Jn+.021);return z.y=.029,z.z*=w,[z,v]},.0125,.0065,{r:.003,shade:x=>l(x.x,x.y)});for(let w of[1,-1]){let x=Xl(w*pt.x),g=4,b=6;for(let k=0;k<18;k++){let z=(g+b)/2;sn(x,z)[2]<pt.y?g=z:b=z}let S=ni(x,g,Jn+.004).z;u(d(gm,w>0?1:0),12,k=>[Ve(w*pt.x,pt.y+.003*oi((k-.5)*zr),(k*2-1)*S),Ve(1,0,0)],pt.w,pt.t,{r:.006,shade:(k,z)=>(z.y<-.3?.42:1)*(1-.34*tt(0,(so(k.z)-.28)/.13))});for(let k of[1,-1]){let z=Rr(w*pt.x);u(d(gm,2+(w>0?2:0)+(k>0?1:0)),6,p=>{let E=p*zr/2,M=z[2]-pt.y-.012;return[Ve(w*pt.x,pt.y+pt.t+.004+M*(1-oi(E))*.92,k*(S-.004-.07*(1-Zn(E))+.01*p)),Ve(1,0,0)]},.0095,.009,{r:.003,h:p=>[.0095,.007+.009*Zn(p*zr)],shade:()=>.86})}}for(let w of[1,-1]){let x=(g,b,S)=>{let k=g,z=yo(6,k),p=Ar(k,5.9),E=Tr(p.x,p.z)||1,M=Ve(p.x/E,0,p.z/E);return Ve(z[0]+M.x*b,z[2]+S,tt(.012,z[1]+M.z*b)*w)};u(d(vm,w>0?0:1),e?30:54,g=>{let b=Ar(g,5.9),S=Tr(b.x,b.z)||1;return[x(g,-.0145,.0275),Ve(b.x/S,.12,w*b.z/S)]},.0295,.0265,{r:.007,shade:(g,b)=>{let S=b.z*w<-.3;return b.y<-.4?.5:S?.74:1}}),u(d(qx,w>0?0:1),e?30:54,g=>{let b=Ar(g,5.8),S=Tr(b.x,b.z)||1;return[x(g,.0065,-.0165),Ve(0,1,0).addScaledVector(Ve(b.x/S,0,w*b.z/S),-.12)]},.0125,.0085,{r:.006,shade:(g,b)=>b.y<-.4?.72:1})}for(let[w,x,g]of[[1,.945,1.225],[-1,.93,1.262]]){let b=e?5:9,S=e?4:8,k=E=>tt(.003,Rr(w*E)[1]-.03),z=(E,M)=>Rr(w*E)[2]+.03+.008*(1-M*M),p=[];for(let E=0;E<=b;E++){let M=x+(g-x)*E/b,T=[];for(let A=0;A<=S;A++){let D=A/S*2-1,L=E===0?.035*(1-D*D):.035*(1-D*D)*(1-E/b)**2;T.push(t(m(Ve(w*(M+L),z(M,D),D*k(M))),m(Ve(0,1,.06*D).normalize(),1),[w*(M+L),D*k(M),0,d(wm,w>0?0:1)],[k(M),1,1.3,1-.3*tt(0,so(D)-.72)/.28]))}p.push(T)}for(let E=0;E<b;E++)for(let M=0;M<S;M++)h(p[E][M],p[E][M+1],p[E+1][M+1],p[E+1][M],w<0);u(d(wm,w>0?2:3),e?6:12,E=>{let M=E*2-1;return[Ve(w*(x+.035*(1-M*M)),z(x,M)-.01,M*(k(x)+.006)),v]},.0125,.007,{r:.004,shade:(E,M)=>M.y<-.3?.5:.95})}for(let w of[1,-1]){let g=Rr(.15),b=g[2]+.054,S=w*(g[1]-.016);u(d(vm,w>0?2:3),4,z=>[Ve(.15+(z-.5)*.17,b+.0045,S),y],.023,.0085,{r:.005});let k=z=>{let p=(z-.5)*1.36*zr;return Ve(.15+.024*Zn(p)*(1+.1*so(z-.5)*2),b+.052-.03*oi(p),S)};u(d(ym,0),e?9:16,z=>[k(z),y],.0052,.0046,{r:.0044}),u(d(ym,1),2,z=>[Ve(.15,b+.008+.016*z,S),y],.0064,.0064,{r:.006})}return Sm.forEach(([w,x,g,b],S)=>u(d(Gx,S),e?9:22,k=>[Ve(w+(g-w)*k,_m+.002*Zn(k*3.1),x+(b-x)*k),y],.015,.015,{r:.0145,shade:(k,z)=>z.y<-.5?.55:1,h:k=>{let z=tt(0,mt(1,(k-.7)/.13)),p=z*z*(3-2*z),E=tt(0,(k-.965)/.035);return[(.0125+.0025*mt(1,k/.08))*(1-p)+.05*p*(1-.22*E*E),.015*(1-p)+.0052*p]}})),o()}var rn=e=>{let t=String(+e.toFixed(5));return e<0?"("+(/\./.test(t)?t:t+".")+")":/\./.test(t)?t:t+"."},Xx=[.17,-.92],Mm=mm+`
uniform float uBoatLow, uBoatNone;
float halfBreadth(float x){ float q=max(0.,1.-x*x/1.5876); return .4985*pow(q,.8); }

float shadeInBoat(vec3 at,float kind){
  vec2 lean=vec2(${Xx.map(rn)}), wave=.0050*(vec2(bnNoise(at.xz*17.),bnNoise(at.zx*15.+7.))-.5)+.0024*(vec2(bnNoise(at.xz*61.+3.),bnNoise(at.zx*57.+11.))-.5), p=at.xz+wave; float in_=-1.;
  float top=.150+.070*at.x*at.x, up=top-at.y; if(up>.012&&kind!=1.&&kind!=5.&&kind!=9.){ vec2 q=p-lean*up; in_=max(in_,q.y-(halfBreadth(q.x)-.046)); }
  up=${rn(pt.y+pt.t)}-at.y; if(up>.030&&kind!=1.){ vec2 q=p-lean*up; in_=max(in_,min(${rn(pt.w)}-abs(abs(q.x)-${rn(pt.x)}),halfBreadth(q.x)-abs(q.y))); }
  up=.150+.110*at.x*at.x-at.y; if(up>.030&&kind!=1.&&kind!=5.&&kind!=9.){ vec2 q=p-lean*up; float w=q.y/max(.05,halfBreadth(q.x)); in_=max(in_,abs(q.x)-.935-.035*(1.-w*w)); }
  up=${rn(_m)}-at.y; if(up>.006&&kind!=11.&&kind!=1.){ vec2 q=p-lean*up;
    ${Sm.map(([e,t,n,o])=>`{ float f=(q.x-(${rn(e)}))/${rn(n-e)}; if(f>.0&&f<1.) in_=max(in_,mix(.0135,.049,smoothstep(.70,.83,f))-abs(q.y-(${rn(t)})-(${rn(o-t)})*f)); }`).join(`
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
`;var $e={c:{value:new X(0,.02,0)},axis:{value:new ze(1,0)},level:{value:.02},heave:{value:0},roll:{value:0},pitch:{value:0},ready:!1};function km(e,t={value:.02}){$e.level=t,e.then(n=>{$e.c.value.set(n.center[0],.02,n.center[1]);let o=0,a=[1,0];for(let s of n.polygon)for(let r of n.polygon){let c=r[0]-s[0],m=r[1]-s[1],h=c*c+m*m;h>o&&(o=h,a=[c,m])}$e.axis.value.set(a[0],a[1]).normalize(),$e.ready=!0}).catch(()=>{})}var $a=e=>2*Math.PI/e;function zm(e,t=$e.level.value){$e.heave.value=t-.02+.02*Math.sin(e*$a(4.3))+.008*Math.sin(e*$a(3.1)+1.3),$e.roll.value=.021*Math.sin(e*$a(4.7)+.7)+.009*Math.sin(e*$a(3.3)),$e.pitch.value=.012*Math.sin(e*$a(3.9)+2)+.005*Math.sin(e*$a(5)+.4)}function Tm(e,t,n){t.updateWorldMatrix(!0,!1);let o=n&&cm(t),a={value:t.matrixWorld.clone().invert()},s=e.onBeforeCompile;e.onBeforeCompile=r=>{s&&s.call(e,r),Object.assign(r.uniforms,{uBoatC:$e.c,uBoatAxis:$e.axis,uBoatHeave:$e.heave,uBoatRoll:$e.roll,uBoatPitch:$e.pitch,uBoatInv:a}),o&&Object.assign(r.uniforms,{uEye:{value:o.eye},uSag:{value:o.sag},uTie:{value:o.tie}}),n||Object.assign(r.uniforms,{uBoatSea:$e.level,uWoodTile:st,uBoatLow:xn,uBoatNone:Wt});let c=o?"varying vec3 vLay;":n?"":"varying vec4 vHull, vOak, vOakHalf; varying vec3 vPlank;";r.vertexShader=c+(o?"attribute vec3 cord; uniform vec3 uEye,uSag,uTie;":n?"":"attribute vec4 oak, oakHalf; uniform float uBoatSea;")+`uniform vec3 uBoatC; uniform vec2 uBoatAxis; uniform float uBoatHeave, uBoatRoll, uBoatPitch; uniform mat4 uBoatInv;
`+r.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
      {
        vec3 wpB = (modelMatrix * vec4(transformed, 1.0)).xyz;
        vec3 rB = wpB - uBoatC;
        vec2 across=vec2(-uBoatAxis.y,uBoatAxis.x);
        vec3 spin=vec3(uBoatRoll*uBoatAxis+uBoatPitch*across,0.).xzy;
        ${o?fm:n?`
          rB+=(cross(spin,rB)+vec3(0.,uBoatHeave,0.))*(1.-smoothstep(.9,2.4,length(rB.xz)));`:`
          vHull.xy=vec2(dot(rB.xz,uBoatAxis),dot(rB.xz,across));
          vHull.w=rB.y; vOak=oak; vOakHalf=oakHalf;
          { vec3 nB=mat3(modelMatrix)*normal; vPlank=vec3(dot(nB.xz,uBoatAxis),nB.y,dot(nB.xz,across)); }
          rB+=cross(spin,rB)+vec3(0.,uBoatHeave,0.);
          vHull.z=rB.y+uBoatC.y-uBoatSea;
          transformedNormal+=cross(mat3(viewMatrix)*spin,transformedNormal);`}
        transformed = (uBoatInv * vec4(rB + uBoatC, 1.0)).xyz;
      }`),r.fragmentShader=c+(n?"":Sa+Mm)+r.fragmentShader.replace("#include <opaque_fragment>",(o?um:n?"":"outgoingLight=boatPaint(vOak,vOakHalf,vHull,normalize(vPlank));")+`
#include <opaque_fragment>`)},e.customProgramCacheKey=()=>"boat-worn-"+(o?"mooring":n?"rope":"hull-brushed")}var{sin:ln,cos:ai,PI:Yx,abs:ri,min:Qx,max:Zx}=Math,Wo=(e,t,n)=>new X(e,t,n),Ql=Yx*2,jt={s:[-2.735,2.7],t:.446,top:.342,thick:.058},No={t:.335,w:.083,y:[.118,.283]},Nt={t:.372,w:.078,y:[.34,.418]},Po={r:.086,top:.876,foot:-1.25},Oo={r:.097,top:.868,tie:.735},Zl={s:.092,t:.052,foot:-1.15},Jt={s:.128,w:.04,y:[.04,.116],t:.7},kn={s:-2.894,w:.146,t:.392,top:.186},Lm=200,Jl=150,e0=100,Jx=()=>{let e=[],[t,n]=jt.s,o=29,a=t,s=Array.from({length:o},(m,h)=>.15+.062*gn(h+3)),r=Array.from({length:o-1},(m,h)=>.007+.01*gn(h+71)),c=(n-t-r.reduce((m,h)=>m+h,0))/s.reduce((m,h)=>m+h,0);return s.forEach((m,h)=>{e.push({s:a+m*c/2,w:m*c/2,k:h}),a+=m*c+(r[h]||0)}),e};function Am(e=!1){let{piece:t,bolt:n,put:o,index:a,mesh:s}=ba(Wo(1,1,1),e,Lm),[r,c]=ot.centre,[m,h]=ot.axis,d=Wo(m,0,h),l=Wo(-h,0,m),f=Wo(0,1,0),i=(x,g,b)=>Wo(r+m*x-h*g,b,c+h*x+m*g),u=1;for(let x of[-1,1])t(u++,i(jt.s[0]+.035,x*No.t,(No.y[0]+No.y[1])/2),i(jt.s[1]-.04,x*No.t,(No.y[0]+No.y[1])/2),f,(No.y[1]-No.y[0])/2,No.w,{rows:14,r:.012,dark:(g,b)=>g>.02?.62:b*x>0?.8:.92});u=10;for(let{s:x,w:g,k:b}of Jx()){let S=p=>gn(b*7+p)-.5,k=jt.top-jt.thick/2+.004*S(1),z=jt.t;t(u++,i(x+.006*S(2),-z+.02*S(3),k+.003*S(4)),i(x-.006*S(2),z+.02*S(5),k-.003*S(4)),d,g,jt.thick/2,{rows:9,r:.009,dark:(p,E,M,T)=>ri(M)>z-.014?.5:(ri(T)>.5?.5:1)*(E>0?.55:1)})}u=50;for(let x of[-1,1]){let g=x<0?.42:-.36,b=(Nt.y[0]+Nt.y[1])/2;for(let[S,k]of[[jt.s[0]-.012,g-.004],[g+.004,jt.s[1]+.012]]){let z=gn(u*3)-.5;t(u++,i(S,x*Nt.t+.006*z,b),i(k,x*Nt.t-.006*z,b+.003*z),l,Nt.w,(Nt.y[1]-Nt.y[0])/2,{rows:16,r:.013,dark:(E,M)=>M>.01?.66:1});let p=Math.round((k-S)/.85);for(let E=0;E<p;E++)n(i(S+(k-S)*(E+.5)/p+.05*(gn(u*5+E)-.5),x*Nt.t,Nt.y[1]-6e-4),f,u*9+E-450)}}u=60;for(let x of[-1,1])for(let g of[-1,1])t(u++,i(x*ot.end[0],g*ot.end[1],Zl.foot),i(x*ot.end[0],g*ot.end[1],No.y[0]+.004),d,Zl.s,Zl.t,{rows:6,r:.012,dark:(b,S,k)=>k>.52?.62:1});for(let x of[-1,1])t(u++,i(x*Jt.s,-Jt.t-.012*x,(Jt.y[0]+Jt.y[1])/2),i(x*Jt.s,Jt.t-.01*x,(Jt.y[0]+Jt.y[1])/2),d,Jt.w,(Jt.y[1]-Jt.y[0])/2,{rows:9,r:.01,dark:(g,b,S)=>ri(S)<.44?.52:1});let y=60;for(let x of[-1,1])for(let g of[-1,1])n(i(x*(Jt.s+Jt.w-4e-4),g*ot.middle,.078),d.clone().multiplyScalar(x),y++);u=66,t(u++,i(jt.s[0]+.023,-.417,.112),i(jt.s[0]+.023,.417,.112),f,.171,.02,{rows:4,r:.006,dark:x=>x>.15?.5:x<-.02?.7:.88}),t(u++,i(kn.s,-kn.t,kn.top-.12),i(kn.s-.008,kn.t-.012,kn.top-.124),d,kn.w,.12,{rows:4,r:.017,wear:1.4,dark:(x,g)=>x>kn.w-.03?.56:g>.02?.74:1}),u=e0;let v=[[.01,-.006],[-.008,.01]];[-1,1].forEach((x,g)=>t(u++,i(0,x*ot.middle,Po.foot),i(v[g][0],x*ot.middle+v[g][1],Po.top-.02*g),d,Po.r,Po.r,{round:!0,taper:.045,rows:14,r:.014,dark:(b,S,k)=>{let z=(Po.foot+Po.top)/2+k;return z<.42&&z>.1&&S*x<0?.74:1}}));let[_,w]=ot.mooring;t(u++,i(_,w,Po.foot),i(_-.004,w+.006,Oo.top),d,Oo.r,Oo.r,{round:!0,taper:.03,rows:14,r:.016,dark:(x,g,b)=>{let S=(Po.foot+Oo.top)/2+b;return ri(S-Oo.tie+.03)<.075?.66:1}});{let g=e?40:76,b=e?5:8,S=Oo.r*.985+.0135*.82,k=2.62,z=Math.atan2(.48-w,2.645-_),p=[],E=0,M=null,T=null;for(let L=0;L<=g;L++){let P=L/g,F=z-P*k*Ql,H=Wo(_+ai(F)*(S+.004*ln(P*40)),w+ln(F)*(S+.004*ln(P*40)),Oo.tie-.003-P*k*.0135*1.92+.004*ln(F*2+1));p.push(H)}{let L=p[g],P=z-k*Ql,F=Wo(ai(P),ln(P),0),H=Wo(ln(P),-ai(P),0);for(let I=1;I<=10;I++){let W=I/10;p.push(L.clone().addScaledVector(F,.016*ln(W*2.4)).addScaledVector(H,.04*ln(W*1.6)).add(Wo(0,0,-.19*W*(.45+.55*W))))}}let A=[];p.forEach((L,P)=>{let F=i(L.x,L.y,L.z),H=p[Qx(P+1,p.length-1)],I=p[Zx(P-1,0)],W=i(H.x,H.y,H.z).sub(i(I.x,I.y,I.z)).normalize(),R=Wo(0,0,0);T=(T||f.clone()).addScaledVector(W,-(T||f).dot(W)).normalize(),R.crossVectors(W,T),M&&(E+=F.distanceTo(M)),M=F;let B=P===p.length-1,q=P>p.length-3?1.22:1;for(let C=0;C<b;C++){let j=C/b*Ql,U=T.clone().multiplyScalar(ai(j)).addScaledVector(R,ln(j));A.push(o(F.clone().addScaledVector(U,.0135*(B?.55:q)),U,[E,j,0,Jl],[.0135,.0135,1,P<g?.86:1]))}});for(let L=0;L+1<p.length;L++)for(let P=0;P<b;P++){let F=A[L*b+P],H=A[L*b+(P+1)%b],I=A[(L+1)*b+P],W=A[(L+1)*b+(P+1)%b];a.push(F,H,I,H,W,I)}let D=(p.length-1)*b;for(let L=1;L+1<b;L++)a.push(A[D],A[D+L+1],A[D+L])}return s()}var Rm=[.04,-.92],e3=`
uniform sampler2D uWoodTile; uniform float uPierLow, uPierNone, uPierHour;

float shadeOnBoards(vec2 q,float y){
  const vec2 lean=vec2(${Rm[0]},${Rm[1].toFixed(3)}); q+=.007*(vec2(bnNoise(q*13.),bnNoise(q.yx*11.+5.))-.5)+.003*(vec2(bnNoise(q*47.),bnNoise(q.yx*43.+5.))-.5);
  float up=${Nt.y[1].toFixed(3)}-y,in_=-1.; if(up>.010) in_=min(q.y-(${(Nt.t-Nt.w).toFixed(4)}+lean.y*up),${(Nt.t-Nt.w).toFixed(4)}-q.y);

  vec2 a=q-vec2(0.,${ot.middle}); float t=clamp(dot(a,lean)/dot(lean,lean),0.,max(0.,${(Po.top-.02).toFixed(3)}-y)); if(q.y<${ot.middle}) in_=max(in_,${Po.r}-length(a-lean*t));
  a=q-vec2(${ot.mooring}); t=clamp(dot(a,lean)/dot(lean,lean),0.,max(0.,${Oo.top.toFixed(3)}-y)); if(q.y<${ot.mooring[1]}) in_=max(in_,${Oo.r}+.012*step(abs(t-${(Oo.tie-jt.top-.03).toFixed(3)}),.05)-length(a-lean*t));
  return in_;
}
vec3 pierWood(vec4 o,vec4 h,vec3 n,vec3 at,float sea){
  float id=floor(o.w+.5),px=max(length(dFdx(o.xyz)),length(dFdy(o.xyz))),near=1.-smoothstep(.0012,.0060,px),fine=1.-smoothstep(.0025,.0090,px),soft=max(.0008,.6*px),shade=mix(.42,1.,smoothstep(.2,1.,h.w));
  if(id>${Lm-.5}){
    float a=o.z,rust=smoothstep(.52,.58,bnNoise(vec2(cos(a),sin(a))*o.y*150.+id*7.)),rim=smoothstep(.0190,.0200,o.y)*(1.-smoothstep(.0205,.0225,o.y));
    vec3 c=mix(vec3(.088,.070,.054),vec3(.104,.062,.036),rust)*(1.30-.40*smoothstep(.0,.020,o.y)); c=mix(c,vec3(.300,.215,.150),.6*near*smoothstep(.80,.86,dot(normalize(n),normalize(vec3(.62,.64,.45))))*step(o.y,.0180)); return c*(1.-.66*rim);
  }
  if(id>${Jl-.5}&&id<${Jl+.5}){
    float lay=(o.x*150.+o.y*3.)/6.2832+.34*bnNoise(vec2(o.x*21.,o.y*2.)),k=fwidth(lay),st=abs(fract(lay)-.5)*2.,far=smoothstep(.22,.60,k),w=max(.03,1.2*k),yarn=bnNoise(vec2(lay*9.+o.y*4.,o.y*7.-o.x*60.));
    float cleft=1.-smoothstep(.10,.10+w,st), back=smoothstep(.52-w,.52+w,st+.13*(yarn-.5)); vec3 c=vec3(.215,.132,.064)*(.84+.32*yarn); c=mix(c,vec3(.370,.250,.135)*(.88+.26*yarn),back*.8); c=mix(c,vec3(.052,.031,.022),cleft*.9);
    return mix(c,vec3(.225,.143,.074),far)*shade;
  }
  bool round_=id>${e0-.5}&&id<${e0+9.5}, plank=id>9.5&&id<49.5, kerb=id>49.5&&id<59.5;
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
  if(at.y<${(jt.top+.012).toFixed(3)}&&at.y>${(jt.top-.02).toFixed(3)}||kerb){ float in_=shadeOnBoards(q,at.y); lit*=1.-smoothstep(-soft,soft,in_); }
  c*=mix(vec3(1.),mix(round_?vec3(.500,.470,.550):vec3(.455,.430,.560),vec3(1.17,1.11,.99),lit),day);

  float last=smoothstep(.19,.24,uPierHour)*(1.-smoothstep(.31,.38,uPierHour)); if(last>0.&&(kerb||round_)){ float west=dot(normalize(n),normalize(vec3(-.90,.12,-.42))),e_=round_?smoothstep(.70-fw,.70+fw,west+.22*(slow-.5)):smoothstep(.42-fw,.42+fw,west)*.75+step(.5,n.y)*(1.-smoothstep(.010+.012*slow-soft,.010+.012*slow+soft,arris));
    c=mix(c,c*vec3(2.60,1.50,1.05)+vec3(.120,.040,.016),.80*last*min(1.,e_)*(1.-.75*end)*smoothstep(.30,.38,bnNoise(vec2(o.x*2.3+id,3.)))); }
  if(plank) c*=1.-.55*step(.5,n.y)*(1.-smoothstep(.006-soft,.006+soft,${(Nt.t-Nt.w).toFixed(4)}-abs(q.y)+.006*(slow-.5)));


  float low=(round_?smoothstep(.46,.20,at.y):smoothstep(.30,.10,at.y))+.35*(1.-h.w)+.25*smoothstep(.2,.9,-n.z),moss=smoothstep(.70,.72+soft*3.,bnNoise(vec2(o.x*5.,s*37.)+id)*.50+rag*.22+.42*low)*step(n.y,.35)*(1.-end);
  c=mix(c,vec3(.150,.168,.056)*(.75+.5*rag),moss*.50*fine);

  float soak=at.y-sea+.040*(coarse-.5)+.012*(rag-.5),tall=round_?.190:.092,k=soft+.0015,wet=1.-smoothstep(tall-k,tall+k,soak);
  c=mix(c,silver*1.24,.55*(1.-smoothstep(tall+.013-k,tall+.013+k,soak))*(1.-wet)*smoothstep(.36,.42,slow));
  c=mix(c,c*vec3(.50,.52,.53),wet); float weed=1.-smoothstep(tall*.46-k,tall*.46+k,soak+.050*(bnNoise(vec2(s*24.,id))-.5)); c=mix(c,mix(vec3(.022,.034,.022),vec3(.066,.090,.036),smoothstep(.56,.62,rag)),weed*.78);
  c=mix(c,vec3(.200,.225,.215),near*(1.-smoothstep(.0012,.0030,abs(at.y-sea-.010-.004*(coarse-.5))))*smoothstep(.40,.46,slow)*.7);
  return c*shade;
}
`;function Dm(e,t){let n=e.onBeforeCompile;e.onBeforeCompile=o=>{n.call(e,o),Object.assign(o.uniforms,{uPierSea:t,uWoodTile:st,uPierLow:xn,uPierNone:Wt,uPierHour:xa}),o.vertexShader=`attribute vec4 oak, oakHalf; varying vec4 vOak, vOakHalf;
`+o.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vOak=oak; vOakHalf=oakHalf;`),o.fragmentShader=`uniform float uPierSea; varying vec4 vOak, vOakHalf;
`+zf+Sa+e3+o.fragmentShader.replace("#include <opaque_fragment>",`outgoingLight=pierWood(vOak,vOakHalf,vSceneNormal,vSceneWorld,uPierSea);
#include <opaque_fragment>`)},e.customProgramCacheKey=()=>"pier-cut-planes"}function Hm(e,t){let{geometry:n}=e,{position:o,normal:a}=n.attributes;e.updateWorldMatrix(!0,!1);let s=e.matrixWorld.elements;if(Math.abs(s[1])+Math.abs(s[9])+Math.abs(s[4])+Math.abs(s[6])>.001||s[5]<=0)return;let r=1.538,c=.31,m=r+c,h=0;for(let d=0;d<o.count;d++){let l=o.getY(d)*s[5]+s[13];if(l>m||l<r-.002)continue;let f=o.getX(d)*s[0]+o.getZ(d)*s[8]+s[12],i=o.getX(d)*s[2]+o.getZ(d)*s[10]+s[14],u=r-t(f,i)+.045;if(!(u<=0||u>.61)){if(o.setY(d,o.getY(d)-u*(m-l)/(c*s[5])),a){let y=a.getX(d),v=a.getY(d)/(1+u/c),_=a.getZ(d),w=1/Math.max(1e-4,Math.sqrt(y*y+v*v+_*_));a.setXYZ(d,y*w,v*w,_*w)}h++}}return h&&(o.needsUpdate=!0,a&&(a.needsUpdate=!0),n.boundingBox=null,n.computeBoundingSphere()),h}function Wm(e,t,n,o,a,s){let r=e.position,c=e._root3q,m=o.elements,h=r.array,d=c.array;if(!(h instanceof Int16Array&&r.normalized&&d instanceof Int16Array))return()=>null;let l=r.isInterleavedBufferAttribute?r.data.stride:r.itemSize,f=r.offset||0,i=n.x/32767,u=n.y/32767,y=n.z/32767,v=m[0]/32767,_=m[5]/32767,w=m[10]/32767,x=a<=2.04?[2.04]:[1,4,8];function g(b,S,k,z,p,E,M){for(let T=b;T<S;T++){let A=t[T],D=t[T+1];if(A===D)continue;let L=d[A*4+3]*(8/32767);if(!L)continue;let P=m[12]+d[A*4]*v,F=m[13]+d[A*4+1]*_,H=m[14]+d[A*4+2]*w,I=(d[4*A]+32768>>11)*32+(d[4*A+2]+32768>>11),W=k[I];if(!W){W=new Float64Array(2+x.length*4);for(let re=0;re<W.length;re+=2)W[re]=1/0,W[re+1]=-1/0;k[I]=W,W.number=z.push(W)-1}M[T-b]=W.number,p[0]=Math.min(p[0],P),p[2]=Math.min(p[2],H),E[0]=Math.max(E[0],P),E[2]=Math.max(E[2],H);let R=0,B=0,q=0,C=0,j=0,U=0;for(let re=A*l+f,J=D*l+f;re<J;re+=l){let Q=h[re],se=h[re+2];R=Math.min(R,Q),B=Math.max(B,Q),q=Math.min(q,se),C=Math.max(C,se);let ue=h[re+1];j=Math.min(j,ue),U=Math.max(U,ue)}let oe=u*Math.min(1,L);W[0]=Math.min(W[0],F+j*oe),W[1]=Math.max(W[1],F+U*oe);for(let re=0;re<x.length;re++){let J=Math.min(L,x[re]),Q=2+re*4;W[Q]=Math.min(W[Q],P+R*i*J),W[Q+1]=Math.max(W[Q+1],P+B*i*J),W[Q+2]=Math.min(W[Q+2],H+q*y*J),W[Q+3]=Math.max(W[Q+3],H+C*y*J)}}}return(b,S)=>{let k=[],z=x.map(()=>[]),p=[1/0,0,1/0],E=[-1/0,0,-1/0],M=new Uint16Array(S-b);g(b,S,[],k,p,E,M);for(let T of k)for(let A=0;A<x.length;A++){let D=new Ye,L=2+A*4;D.min.set(T[L]-.39,T[0]-.19,T[L+2]-.39),D.max.set(T[L+1]+.39,T[1]+.02,T[L+3]+.39),z[A].push(D)}return{min:p,max:E,groups:z,knobs:s,tileOf:M}}}var Bm=e=>/^WEB_island_mat$|^WEB_HM_shore_/.test(e.material.name)||/^path_|step_stone$/.test(e.name),Nm={path_shale:.08,path_grass:.07,rod_fittings:.08},Dr=[],ja=new uo;function Pm(e){return Dr.length=0,e.traverse(t=>{t.isMesh&&(Nm[t.name]||t.userData.within)&&Dr.push(t)}),Dr}function t0(e,t,n){let o=e.geometry;return o.boundingSphere||o.computeBoundingSphere(),ja.copy(o.boundingSphere).applyMatrix4(e.matrixWorld),e.userData.within?Math.hypot(ja.center.x-t.x,ja.center.z-t.z)-ja.radius>e.userData.within:ja.center.distanceTo(t)-ja.radius>Nm[e.name]*n}function Om(e,t,n,o=()=>null,a=()=>[],s=null,r=()=>null,c=()=>null){let m=new Re,h=new Tt,d=[],l=new Re,f=new Tt,i=new X,u=new ze,y=0,v=[];function _(E,M,T,A){let D=v[y-1]||={at:new Re().makeScale(0,0,0),look:null,block:null,bank:null,n:0};return M&&D.look&&D.at.equals(E)&&D.block===T&&D.bank===A&&(!T||T.solid)||(D.n++,D.at.copy(E),D.look=M,D.block=T,D.bank=A),D.n}let w=Ls(new Re),x=new Map;function g(E,M){if(!E||!M)return E||M||null;let T=x.get(M);return(!T||T.bank!==E)&&x.set(M,T={bank:E,hides:A=>E.hides(A)||M.hides(A)}),T}function b(){for(;d.length;)d.pop().isolaOccluded=!1}function S(E,M=!1){if(s)for(let T of s.bodies)T.mesh.isolaRanges=!M&&E>0&&T.shown?.[E-1]||null;for(let T of t)T.mesh.isolaRanges=E>0&&T.runs?.[E-1]?.live?T.runs[E-1]:null}let k=e.onBeforeRender,z=e.onAfterShadows,p=e.onAfterRender;return e.onBeforeRender=function(E,M,T){k.apply(this,arguments),y++;let A=n.bladeView!==!1&&!n.lodRangeOff&&T.isPerspectiveCamera&&!T.isArrayCamera;A&&h.setFromProjectionMatrix(m.multiplyMatrices(T.projectionMatrix,T.matrixWorldInverse));let D=A&&n.houseHides!==!1?o(T):null,L=A&&n.bankHides!==!1?c(T):null,P=g(L,D),F=n.bankBodies!==!1&&L?.things||null,H=A&&s?r(T):null,I=_(m,A,D,L);for(let B of t){let{mesh:q,c:C,width:j}=B;if(!C.cells)continue;let U=(B.runs||=[])[y-1]||={starts:new Int32Array(C.cells.first.length),counts:new Int32Array(C.cells.first.length),count:0,live:!1};if(U.live=!n.lodRangeOff,!U.live||!q.visible||q.isolaOccluded)continue;let oe=C.cells.groups[j];(U.sight!==I||U.boxes!==oe||U.culled!==q.frustumCulled||!i1(U.pass,B.pass))&&(l1(B,oe,A&&q.frustumCulled?h:null,q.frustumCulled?P:null,U),U.sight=I,U.boxes=oe,U.culled=q.frustumCulled,U.pass=B.pass),!U.count&&A&&q.frustumCulled&&(q.isolaOccluded=!0,d.push(q))}let W=null;if(s)for(let B of s.bodies){let{mesh:q}=B,C=B.shown||=[];A&&B.frame&&B.frame!==W&&(W=B.frame,f.setFromProjectionMatrix(l.copy(B.frame).invert().premultiply(m)),E?.getDrawingBufferSize&&n.roomLevels!==!1?(i.setFromMatrixPosition(T.matrixWorld).applyMatrix4(B.frame),i.grain=f1.px/(.5*T.projectionMatrix.elements[5]*E.getDrawingBufferSize(u).y)):i.grain=0),A&&q.userData.early&&q.visible&&q.onBeforeRender(E,M,T);let j=A&&n.bodyRuns!==!1&&q.visible&&!q.isolaOccluded?s.pass(B,y-1,B.frame?f:h,B.indoors?H:g(B.frame||Bm(q)?null:F,B.house&&D?.solid?n.houseSelf===!1?null:D.self||null:D),B.frame?i:null,H||D&&!D.solid?0:I):null;C[y-1]=j,j&&!j.count&&(q.isolaOccluded=!0,d.push(q))}if(A&&Dr.length&&E?.getDrawingBufferSize&&n.faint!==!1){i.setFromMatrixPosition(T.matrixWorld);let B=.5*Math.abs(T.projectionMatrix.elements[5])*(E.getRenderTarget()?.height||E.getDrawingBufferSize(u).y);for(let q of Dr)q.visible&&!q.isolaOccluded&&t0(q,i,B)&&(q.isolaOccluded=!0,d.push(q))}let R=g(F,D?.solid?D:null);if(R)for(let{mesh:B,drift:q}of a())(R===D||!Bm(B))&&B.visible&&!B.isolaOccluded&&B.geometry.boundingBox&&R.hides(w.local(B,q))&&(B.isolaOccluded=!0,d.push(B));S(y,!0)},e.onAfterShadows=function(){b(),S(y),z&&z.apply(this,arguments)},e.onAfterRender=function(){p&&p.apply(this,arguments),y=Math.max(0,y-1),S(y)},()=>{b(),y=0,S(0)}}var t3=e=>e!==0&&(e&1)===0,Cm=(e,t)=>e?t?Math.max(2,e&-2):e|1:0,Fm=(e,t,n)=>(e===4||e===6)&&t.length===(e-2)*3&&n.startsWith(t.join()+",");function Im(e,t,n,o,a,s){if(e.getY(t+n-1)===e.getY(t)&&e.getX(t+n-1)===e.getX(t))return 0;let r=o+Math.min(e.getY(t),e.getY(t+1))*s.y-a;if(!(r>.05&&r<.8))return 0;for(let c=t;c<t+2;c++)e.setY(c,e.getY(c)-(r+.02)/s.y);return r}function qm(e,t,n,o,a){let s=1/0,r=-1/0;for(let m=t;m<t+n;m++){let h=e.getY(m);h<s&&(s=h),h>r&&(r=h)}let c=o+s*a;return c>.03&&c<1&&(r-s)*a>.02?c+.02:0}function Gm(e,t,n,o,a){if(!(o>.05&&o<1))return 0;let s=1/0,r=-1/0;for(let c=t;c<t+n;c++){let m=e.getY(c);m<s&&(s=m),m>r&&(r=m)}if(o+s*a>.06||(r-s)*a<.02)return 0;for(let c=t;c<t+n;c++)e.setY(c,e.getY(c)+o/a);return o}function Um(e,t,n){let o=a=>Math.max(-32767,Math.min(32767,Math.round(a)));for(let a=0;a<t.length;a++){let s=3*(t[a]+n[a]-2),r=s+3,c=s-6,m=s-3,h=0,d=0;for(let f=0;f<3;f++){let i=e[s+f]+e[r+f]-e[c+f]-e[m+f],u=e[r+f]-e[s+f];h+=i*i/4,d+=u*u}let l=Math.min(.8,.9*Math.sqrt(d)/Math.max(1,Math.sqrt(h)));for(let f=0;f<3;f++){let i=(e[s+f]+e[r+f])/2,u=i+l*(i-(e[c+f]+e[m+f])/2),y=.03*(e[r+f]-e[s+f]);e[s+f]=o(u-y),e[r+f]=o(u+y)}}}var o3=.27,n3=.23,o0=.22;function Vm(e,t,n,o){let a=0,s=[0,0,0,0];for(let r=n;r<o;){if(!t3(t[r*4+3])){r++;continue}let c=r*3;r+=8;let m=0,h=0,d=!1,l=0,f=0,i=0,u=0,y=0,v=0;for(let b=0;b<4;b++){let S=c+b*6,k=e[S+3]-e[S],z=e[S+4]-e[S+1],p=e[S+5]-e[S+2],E=(e[S]+e[S+3])/2,M=(e[S+1]+e[S+4])/2,T=(e[S+2]+e[S+5])/2;s[b]=Math.sqrt(k*k+z*z+p*p),s[b]>h&&(h=s[b]),b&&(m+=Math.sqrt((E-u)**2+(M-y)**2+(T-v)**2),k*l+z*f+p*i<0&&(d=!0)),l=k,f=z,i=p,u=E,y=M,v=T}if(!m||!d&&h<=o3*m&&s[3]<=o0*1.6*h)continue;a++;let _=Math.min(1,n3*m/h),w=0,x=0,g=0;for(let b=0;b<4;b++){let S=c+b*6,k=(e[S+3]-e[S])*w+(e[S+4]-e[S+1])*x+(e[S+5]-e[S+2])*g<0?-1:1,z=k*.5*_*(b===3&&s[3]>o0*h?o0*h/s[3]:1);for(let p=0;p<3;p++){let E=(e[S+p]+e[S+p+3])/2,M=z*(e[S+p+3]-e[S+p]);e[S+p]=Math.round(E-M),e[S+p+3]=Math.round(E+M)}w=e[S+3]-e[S],x=e[S+4]-e[S+1],g=e[S+5]-e[S+2]}}return a}async function $m(e,t,n,o){let a=new Uint32Array(e.count+1),s=new Uint16Array(e.count),r=0;for(let c=0;c<e.count;c++){c&&!(c&16383)&&await o();let m=e.getX(c);a[c+1]=a[c]+m,s[c]=Math.round(t.getX(c)*65535),(!n||s[c]<32768||s[c]===65535)&&(r+=m)}return{fileStart:a,bph:s,capacity:r}}async function jm(e,t,n,o,a=!1){let s=e.position,r=e.color,c=e._height4;if(Object.keys(e).length!==3||!s?.normalized||!r?.normalized||!c?.normalized||s.itemSize!==3||r.itemSize!==3||c.itemSize!==4||s.data?.stride!==4||r.data?.stride!==4||s.offset||r.offset||c.isInterleavedBufferAttribute||s.count!==r.count||s.count!==c.count||!(s.array instanceof Int16Array&&r.array instanceof Uint8Array&&c.array instanceof Uint8Array))return null;let m=s.array,h=r.array,d=c.array,l=t.length-1,f=t[l],i=a||f===s.count,u=i?m:new Int16Array(3*f),y=i?h:new Uint8Array(4*f);function v(_,w){let x=3*t[_],g=4*t[_];for(let b=_;b<w;b++){let S=4*t[b+1];for(let k=4*n[b];g<S;k+=4)u[x++]=m[k],u[x++]=m[k+1],u[x++]=m[k+2],y[g++]=h[k],y[g++]=h[k+1],y[g++]=h[k+2],y[g++]=d[k]}}for(let _=0;_<l;_+=8192)_&&await o(),v(_,Math.min(_+8192,l));return{position:new be(u.subarray(0,3*f),3,!0),paint(_,w,x){let g=new Pc(y.subarray(4*w,4*x),4);_.setAttribute("color",new ir(g,3,0,!0)),_.setAttribute("_height4",new ir(g,1,3,!0))}}}var a3=2.823529411764706,r3=2,s3=130,n0=e=>(e=Math.imul(e^e>>>15,739982445),e=Math.imul(e^e>>>12,695872825),((e^e>>>15)>>>0)/4294967296);function Km(e,t,n=0,o=65536){let{nb:a,cnt:s,pat:r,root:c,phase:m,pos:h,hf:d,col:l}=e,f=new Uint32Array(a+1),i=new Map,u=new Map;for(let b=0;b<a;b++)f[b+1]=f[b]+s[b];let y=b=>r[b]*16+s[b],v=(b,S)=>(b+512)*1024+S+512,_=b=>[c[b*3]*1,c[b*3+2]*.68];for(let b=0;b<a;b++)if(m[b]<t){let[S,k]=_(b),z=v(Math.floor(S/256),Math.floor(k/256)),p=i.get(z);p||i.set(z,p=[]),p.push(b),p=u.get(y(b)),p||u.set(y(b),p=[]),p.push(b)}let w=new Float32Array(a);for(let b=0;b<a;b++)if(m[b]<t){let S=255;for(let k=f[b];k<f[b+1];k++)S=Math.min(S,d[k*4]);w[b]=S*a3}let x=(b,S,k)=>{let z=c[b*3+1]*.033,p=Math.floor(S/256),E=Math.floor(k/256),M=0,T=0;for(let A=p-1;A<=p+1;A++)for(let D=E-1;D<=E+1;D++)for(let L of i.get(v(A,D))||[]){if(w[L]>600)continue;let P=c[L*3]*1-S,F=c[L*3+2]*.68-k,H=1/(P*P+F*F+900);M+=H*(c[L*3+1]*.033-w[L]),T+=H}return T?z-M/T:0},g=0;for(let b=0;b<a;b++){if(m[b]<t||m[b]>=o)continue;let[S,k]=_(b),z=n0(n+b),p=n0(n+b+1540483477),E=z*6.283185307179586,M=380+380*p,T=S+M*Math.cos(E),A=k+M*Math.sin(E),D=y(b),L=-1,P=1/0,F=Math.floor(T/256),H=Math.floor(A/256),I=x(b,S,k);if(I>s3)continue;for(let U=0;U<=3&&(U-1)*256<P;U++)for(let oe=F-U;oe<=F+U;oe++)for(let re=H-U;re<=H+U;re++)if(Math.max(Math.abs(oe-F),Math.abs(re-H))===U)for(let J of i.get(v(oe,re))||[]){if(y(J)!==D)continue;let Q=Math.hypot(c[J*3]*1-T,c[J*3+2]*.68-A)+r3*Math.abs(w[J]-I);Q<P&&(P=Q,L=J)}if(L<0){let U=u.get(D);if(!U)continue;L=U[Math.floor(p*U.length)]}let W=(n0(n+b+461845907)-.5)*.9,R=Math.cos(W),B=Math.sin(W),q=f[b]*4,C=f[L]*4,j=s[b]*4;for(let U=0;U<j;U+=4){let oe=h[C+U],re=h[C+U+2];h[q+U]=Math.round(R*oe+B*re),h[q+U+1]=h[C+U+1],h[q+U+2]=Math.round(R*re-B*oe),d[q+U]=d[C+U],l[q+U]=l[C+U],l[q+U+1]=l[C+U+1],l[q+U+2]=l[C+U+2]}g++}return g}var i0="ISOLA_meadow_codec",i3=843271497,r0=11,si=1<<r0,Xm=1<<23,ii=64,s0=ii+88,l3=0,c3=1,f3=11,u3=12,d3=13,m3=14,p3=24,Jm=32,ep=Jm+128,tp=ep+64,op=tp+48,Ym=op+8;var Qm=e=>e>>>1^-(e&1),h3=255/720,np=8192,di=32768,v3=e=>{let t=Math.imul(e^e>>>16^1013904242,73244475);return t=Math.imul(t^t>>>15,739982445),t^=t>>>14,(t>>>8)%65535};function li(e,t,n){e[t]=n-.5,e[t+1]=n+.5}function fi(e,t,n,o){return Math.round((n-(e[t]+e[t+1])*.5)*o)}function ci(e,t,n,o,a){let s=fi(e,t,n,a),r=n-.5-s*o,c=n+.5-s*o,m=r>e[t]?r:e[t],h=c<e[t+1]?c:e[t+1];return m<h?(e[t]=m,e[t+1]=h,!0):(e[t]=r,e[t+1]=c,!1)}var x3=(e,t)=>e>>t&1&&e>>t+1===0;function a0(e,t,n,o,a,s,r){let c=new Float64Array(2),m=!1;for(let h=0;h<n;h++){if(x3(r,h))continue;if(!m){li(c,0,e[(t+h)*4+o]),m=!0;continue}let d=e[(t+h)*4+o],l=fi(c,0,d,s),f=Math.round(l*a+c[0]),i=Math.round(l*a+c[1]);if(d!==f&&(d!==i||i===f)||!ci(c,0,d,a,s))return 0}return 1}function g3(e,t,n){let o=255;for(let s=0;s<n;s++)e[(t+s)*4]<o&&(o=e[(t+s)*4]);let a=0;for(let s=0;s<n;s++)e[(t+s)*4]===o&&(a|=1<<s);return a}function w3(e,t,n,o){let{nb:a,cnt:s,pat:r,root:c}=n,m=0,h=0,d=0;for(let f=0;f<a;f++){if(o.upTo&&n.phase[f]>=o.upTo)continue;let i=s[f]=e.res(l3,8,s[f]);r[f]=e.res(c3+(i<9?i:9),0,r[f]),m=c[f*3]=e.res(f3,m,c[f*3]),h=c[f*3+1]=e.res(u3,h,c[f*3+1]),d=c[f*3+2]=e.res(d3,d,c[f*3+2])}let l=new Uint32Array(a+1);for(let f=0;f<a;f++)l[f+1]=l[f]+s[f];Zm(e,n,o,l,!0),t&&Zm(t,n,o,l,!1)}function Zm(e,t,n,o,a){let{nb:s,cnt:r,pat:c,phase:m,pos:h,hf:d,col:l}=t,f=e.enc,i=n.w,u=n.cw,y=n.cs,v=[n.step[0],n.step[2],n.step[1]],_=v.map(E=>1/E),w=new Float64Array(24),x=new Float64Array(32),g=new Float64Array(6),b=new Float64Array(3),S=[];for(let E of Object.keys(i)){let M=new Float64Array(256);i[E].forEach((T,A)=>{T&&T.forEach((D,L)=>D.forEach((P,F)=>{M[(A*4+L)*8+F]=P}))}),S[E]=M}let k=128,z=128,p=128;for(let E=0;E<s;E++){if(m[E]<np!==a)continue;let M=o[E],T=r[E],A=c[E],D=A===0&&T===8?0:1,L=S[A],P=u[A],F=e.res(m3+(T<9?T:9),3,f?g3(d,M,T):0),H=e.res(p3+D,5,f?a0(h,M,T,0,v[0],_[0],F)|a0(h,M,T,1,v[1],_[1],F)<<1|a0(h,M,T,2,v[2],_[2],F)<<2:0),I=0,W=0,R=0,B=!1;for(let j=0;j<T;j++){let U=(M+j)*4,oe=F>>j&1,re=oe&&F>>j+1===0,J=Jm+(D*8+(j<7?j:7))*8;if(re)h[U]=e.res(J+6,-I,h[U]),h[U+2]=e.res(J+6,-R,h[U+2]),h[U+1]=e.res(J+6,-W,h[U+1]);else{if(j===0)b[0]=0,b[1]=0,b[2]=0;else if(L){let ae=w[0],ge=w[1],Z=w[2],ee=j*32;for(let V=1;V<j;V++){let O=x[V*4],Y=x[V*4+1],fe=x[V*4+2],ie=L[ee+V-1],ne=L[ee+8+V-1];ae+=ie*O-ne*fe,Z+=ie*fe+ne*O,ge+=L[ee+16+V-1]*Y+L[ee+24+V-1]*x[V*4+3]}b[0]=ae,b[1]=ge,b[2]=Z}else b[0]=w[(j-1)*3],b[1]=w[(j-1)*3+1],b[2]=w[(j-1)*3+2];for(let ae=0;ae<3;ae++){let ge=U+ae;if(B&&H>>ae&1){let Z=v[ae],ee=e.res(J+3+ae,fi(g,ae*2,b[ae],_[ae]),f?fi(g,ae*2,h[ge],_[ae]):0),V=ee*Z+g[ae*2],O=ee*Z+g[ae*2+1],Y=Math.round(V),fe=Math.round(O);if(Y===fe)h[ge]=Y;else{let ie=(Y+.5-V)/(O-V),ne=ie<0?0:ie>=1?7:Math.floor(ie*8);h[ge]=Y+e.res(op+ne,0,h[ge]-Y)}}else h[ge]=e.res(J+ae,Math.round(b[ae]),h[ge])}}let Q=h[U],se=h[U+1],ue=h[U+2];if(w[j*3]=Q,w[j*3+1]=se,w[j*3+2]=ue,j){let ae=Q-w[0],ge=ue-w[2];x[j*4]=ae,x[j*4+1]=se-w[1],x[j*4+2]=ge,x[j*4+3]=Math.sqrt(ae*ae+ge*ge)}oe&&(I+=Q,W+=se,R+=ue),!re&&(B?(H&1&&ci(g,0,Q,v[0],_[0]),H&2&&ci(g,2,se,v[1],_[1]),H&4&&ci(g,4,ue,v[2],_[2])):(li(g,0,Q),li(g,2,se),li(g,4,ue),B=!0))}let q=-1;for(let j=0;j<T;j++){let U=(M+j)*4,oe=F>>j&1,re=ep+(D*8+(j<7?j:7))*4,J;if(oe&&q>=0)J=e.res(re,q,d[U]);else{let Q=-1,se=-1;for(let ae=j-1;ae>=0;ae--){let ge=d[(M+ae)*4];if(ge>0&&ge<255){Q=ae;break}se<0&&(se=ae)}let ue=Q>=0?1:2;if(Q<0&&(Q=se),Q>=0){let ae=Math.round(d[(M+Q)*4]+h3*(w[j*3+1]-w[Q*3+1]));ae=ae<0?0:ae>255?255:ae,J=e.res(re+ue,ae,d[U])}else J=e.res(re+3,0,d[U])}d[U]=J,oe&&q<0&&(q=J)}let C=M*4;for(let j=0;j<T;j++){let U=(M+j)*4,oe=D*8+(j<7?j:7),re=tp+oe*3,J=P&&P[j],Q,se,ue;if(j===0)Q=z,se=k,ue=p;else if(J){let O=l[C],Y=l[C+1],fe=l[C+2],ie=J[0],ne=J[1],K=J[2];se=O+ie[j-1],Q=Y+ne[j-1],ue=fe+K[j-1];for(let te=1;te<j;te++){let le=C+te*4;se+=ie[te-1]*(l[le]-O),Q+=ne[te-1]*(l[le+1]-Y),ue+=K[te-1]*(l[le+2]-fe)}}else se=l[U-4],Q=l[U-3],ue=l[U-2];let ae=e.res(re+1,Math.round(Q),l[U+1]),ge=ae-Q,Z=y[oe],ee=e.res(re,Math.round(se+Z[0]*ge),l[U]),V=e.res(re+2,Math.round(ue+Z[1]*ge),l[U+2]);l[U]=ee,l[U+1]=ae,l[U+2]=V,j===0&&(k=ee,z=ae,p=V)}}}function ap(e){let t=0,n=()=>{let r=0,c=0,m;do m=e[t++],r+=(m&127)*2**c,c+=7;while(m&128);return r},o=new Uint32Array(Ym*s0),a=new Uint8Array(Ym*si),s=n();for(let r=0;r<s;r++){let c=n(),m=n(),h=0,d=0;for(let l=0;l<m;l++){h+=n();let f=n();o[c*s0+h]=f|d<<16,a.fill(h,c*si+d,c*si+d+f),d+=f}}return{fc:o,lut:a}}var ui=class{constructor(t,n,o){this.enc=!1,this.fc=t.fc,this.lut=t.lut,this.buf=n,this.p=4,this.x=(n[0]|n[1]<<8|n[2]<<16|n[3]<<24)>>>0,this.bits=o,this.bp=0,this.acc=0,this.nacc=0}raw(t){for(;this.nacc<t;)this.acc|=(this.bits[this.bp++]|0)<<this.nacc,this.nacc+=8;let n=this.acc&(1<<t)-1;return this.acc>>>=t,this.nacc-=t,n}res(t,n){let o=this.x,a=o&si-1,s=this.lut[t<<r0|a],r=this.fc[t*s0+s];if(o=(r&65535)*(o>>>r0)+a-(r>>>16),o<Xm){let h=this.buf;do o=(o<<8|h[this.p++])>>>0;while(o<Xm)}if(this.x=o,s<ii)return n+Qm(s);let c=s-ii,m=c>>2;return n+Qm(((4|c&3)<<m|this.raw(m))+ii-4)}};function rp(e){let t=e instanceof Uint8Array?e:new Uint8Array(e),n=new DataView(t.buffer,t.byteOffset,t.byteLength);if(n.getUint32(0,!0)!==i3)throw new Error("meadow codec: not a packed meadow (or an older one)");let o=n.getUint32(4,!0),a=JSON.parse(new TextDecoder().decode(t.subarray(8,8+o)));return a.body=8+o,a}function y3(e,t){return{nb:e,nv:t,cnt:new Uint8Array(e),pat:new Uint8Array(e),root:new Int16Array(e*3),phase:new Uint16Array(e),pos:new Int16Array(t*4),hf:new Uint8Array(t*4),col:new Uint8Array(t*4)}}function sp(e,t,n,o,a,s=!1){let r=y3(n.nb,n.nv);for(let c=0;c<n.nb;c++)r.phase[c]=v3(n.b0+c);return w3(new ui(e,o.rans,o.bits),a?new ui(e,a.rans,a.bits):null,r,t),s&&!a&&Km(r,np,n.b0,s===!0?65536:s),b3(r)}var ip={position:[4,2,"v"],height:[4,1,"v"],color:[4,1,"v"],root:[4,2,"b"],phase:[2,2,"b"],count:[4,1,"b"],pattern:[4,1,"b"]};function b3(e){let{nb:t}=e,n=new Int16Array(t*4),o=new Uint16Array(t*2),a=new Uint8Array(t*4),s=new Uint8Array(t*4);for(let r=0;r<t;r++)n[r*4]=e.root[r*3],n[r*4+1]=e.root[r*3+1],n[r*4+2]=e.root[r*3+2],o[r*2]=e.phase[r],a[r*4]=e.cnt[r],s[r*4]=e.pat[r];return{position:e.pos.buffer,height:e.hf.buffer,color:e.col.buffer,root:n.buffer,phase:o.buffer,count:a.buffer,pattern:s.buffer}}function l0(e,t,n,o){let a=t instanceof Uint8Array?t:new Uint8Array(t),s=e.body+e.tablesLength+o.a,r={rans:a.subarray(s,s+o.aRans),bits:a.subarray(s+o.aRans,s+o.aRans+o.aBits)},c=null;if(n){let m=n instanceof Uint8Array?n:new Uint8Array(n);c={rans:m.subarray(o.b,o.b+o.bRans),bits:m.subarray(o.b+o.bRans,o.b+o.bRans+o.bBits)}}return{a:r,b:c}}function c0(e,t){return(t instanceof Uint8Array?t:new Uint8Array(t)).subarray(e.body,e.body+e.tablesLength)}async function lp({o:e,mat:t,name:n,table:o,meshes:a,homeInverse:s,groundY:r,ground:c,footprint:m,half:h,maxWidth:d,knobs:l,rootQuant:f,windify:i,breathe:u,expanded:y}){let v=e.geometry,_=o.geometry||o.children[0]?.geometry,w=v.userData||{};gt({type:"stage",stage:"expanding"});let x=w.patterns||[],g={root:_.attributes.position,col:_.attributes.color||null,ph:_.attributes._phase,cnt:_.attributes._count,pat:_.attributes._pattern},b=!!v.attributes.color,S=g.root.count,k=v.attributes.position.count,z=performance.now();o.updateWorldMatrix(!0,!1);let p=(o.geometry?o:o.children[0]).matrixWorld,E=new X,M=Uint16Array.from({length:S},(K,te)=>g.pat.getX(te)),T=x.map(K=>K.join()===Rs),A=x.map(K=>K.length/3),D=x.map(K=>K.join()===Rs?o1:K),L=Xf(v,e.scale,s,c,m),P=h,{fileStart:F,bph:H,capacity:I}=await $m(g.cnt,g.ph,P,u),W=new Int16Array(I*4),R=b?null:new Uint8Array(I*3),B=new Uint16Array(I),q=0,C=x.map(K=>Fm(Math.max(...K)+1,K,Rs)),j=[],U=[],oe=new Uint32Array(S+1),re=new Float32Array(S*3);for(let K=0;K<S;K++){(K&16383)===0&&K&&await u({type:"stage",stage:"expanding",frac:.6*K/S});let te=Math.round(g.root.getX(K)*32767),le=Math.round(g.root.getY(K)*32767),Se=Math.round(g.root.getZ(K)*32767);E.set(te,le,Se).divideScalar(32767).applyMatrix4(p),re[K*3]=E.x,re[K*3+1]=E.y,re[K*3+2]=E.z;let we=F[K+1]-F[K],Ee=H[K];if(oe[K]=q,H[K]=Ee===65535?0:Ee,P&&H[K]>=di)continue;let _e=L(E.x,E.y,E.z,F[K],we,H[K]/65535),Te=_e?we:P?0:we&1;if(!Te)continue;let ye=_e?Kf(E.x,E.y,E.z,s,r,v.attributes.position,F[K],e.scale):0;_e&&!C[M[K]]&&(ye-=qm(v.attributes.position,F[K],we,E.y+ye-r(E.x,E.z),e.scale.y)),_e&&C[M[K]]&&(j.push(q),U.push(we),Im(v.attributes.position,F[K],we,E.y,r(E.x,E.z),e.scale)),_e&&(ye-=Gm(v.attributes.position,F[K],we,E.y+ye-r(E.x,E.z),e.scale.y));let De=le+Math.round(ye*(32767/p.elements[5])),Qe=Cm(_e,we===8&&T[M[K]]);for(let Ge=0;Ge<Te;Ge++){let Ke=(q+Ge)*4;W[Ke]=te,W[Ke+1]=De,W[Ke+2]=Se,W[Ke+3]=Qe,B[q+Ge]=Ee}if(R){let Ge=Math.round(g.col.getX(K)*255),Ke=Math.round(g.col.getY(K)*255),Ot=Math.round(g.col.getZ(K)*255);for(let Ht=0;Ht<Te;Ht++)R[(q+Ht)*3]=Ge,R[(q+Ht)*3+1]=Ke,R[(q+Ht)*3+2]=Ot}q+=Te}oe[S]=q,F[S]!==k&&console.warn("meadow repack: vertex count mismatch",F[S],k);let J=K=>oe[K+1]>oe[K]&&W[oe[K]*4+3]!==0;{let K=new X,te=new ht,le=new X;p.decompose(K,te,le),Math.abs(te.w)<.9999&&console.warn("meadow repack: the table node is rotated; roots will be off"),f.c.value.copy(K),f.h.value.copy(le)}v.attributes._height&&!v.attributes._height4&&(v.setAttribute("_height4",v.attributes._height),v.deleteAttribute("_height"));let Q={},se=K=>{let te=K.isInterleavedBufferAttribute?K.data.array:K.array,le=K.itemSize,Se=K.isInterleavedBufferAttribute?K.data.stride:le,we=K.isInterleavedBufferAttribute?K.offset:0,Ee=new te.constructor(q*le);for(let _e=0;_e<S;_e++){let Te=oe[_e+1]-oe[_e];if(!Te)continue;let ye=oe[_e]*le,De=F[_e]*Se+we;for(let Qe=0;Qe<Te;Qe++,ye+=le,De+=Se)for(let Ge=0;Ge<le;Ge++)Ee[ye+Ge]=te[De+Ge]}return new be(Ee,le,K.normalized)},ue=await jm(v.attributes,oe,F,u,!P);if(ue){Q.position=ue.position,Um(ue.position.array,j,U);for(let K=0;K<S;K+=32768)Vm(ue.position.array,W,oe[K],oe[Math.min(S,K+32768)]),await u()}else for(let[K,te]of Object.entries(v.attributes))Q[K]=q<k?se(te):te;P&&await u(),Q._root3q=new be(W.subarray(0,q*4),4,!0),Q._phase=new be(B.subarray(0,q),1,!0),R&&(Q.color=new be(R.subarray(0,q*3),3,!0));let ae=(K,te,le)=>K.isInterleavedBufferAttribute?new ir(K.data,K.itemSize,K.offset+te*K.data.stride,K.normalized):new be(K.array.subarray(te*K.itemSize,le*K.itemSize),K.itemSize,K.normalized),ge=_.userData||{},Z=Wm(Q,oe,e.scale,p,d,l),ee=ge.bladeChunks&&ge.bladeChunks.length?ge.bladeChunks:[{bladeStart:0,bladeCount:S}],V=(K,te)=>E.set(K[te],K[te+1],K[te+2]).divideScalar(32767).applyMatrix4(p).toArray().map(Math.fround),O=(K,te,le)=>{if(!K.runs)return Y(te,le);let Se=Math.ceil(K.bladeCount/4),we=K.runs.slice(Math.floor((te-K.bladeStart)/Se),Math.ceil((le-K.bladeStart)/Se)),Ee=we.map(Te=>V(Te,0)),_e=we.map(Te=>V(Te,3));return{min:[0,1,2].map(Te=>Math.min(...Ee.map(ye=>ye[Te]))),max:[0,1,2].map(Te=>Math.max(..._e.map(ye=>ye[Te])))}};function Y(K,te){let le=1/0,Se=1/0,we=1/0,Ee=-1/0,_e=-1/0,Te=-1/0;for(let ye=K*3;ye<te*3;ye+=3){let De=re[ye],Qe=re[ye+1],Ge=re[ye+2];le=Math.min(le,De),Se=Math.min(Se,Qe),we=Math.min(we,Ge),Ee=Math.max(Ee,De),_e=Math.max(_e,Qe),Te=Math.max(Te,Ge)}return{min:[le,Se,we],max:[Ee,_e,Te]}}let fe=[];for(let K=0;K<ee.length;K++){let te=ee[K],le=te.bladeStart+te.bladeCount,{min:Se,max:we}=O(te,te.bladeStart,le),Ee=te.max?[0,1,2].map(De=>Math.max(te.max[De]-we[De],Se[De]-te.min[De],0)):[1,1,1],_e=Math.ceil(te.bladeCount/4),Te=P?oe:F,ye=te.bladeStart;for(;ye<le;){let De=ye,Qe=0;for(;De<le&&De-ye<_e;){let $=Te[De+1]-Te[De];if(Qe+$>65535)break;Qe+=$,De++}De===ye&&(De=ye+1);let Ge=1048576,Ke=Z(ye,De),{tileOf:Ot}=Ke,Ht=new Float64Array(De-ye),Bt=0,Go=0,hn=0;for(let $=ye;$<De;$++)J($)&&(Ht[Bt++]=(Ot[$-ye]*65536+H[$])*Ge+($-ye),Go+=A[M[$]]||0,hn+=D[M[$]]?.length||0);Ht.subarray(0,Bt).sort();let Wn=new Uint16Array(Go*3+hn),ko=new Float32Array(Bt),ua=new Uint32Array(Bt),Uo=new Uint32Array(Bt),da=Go*3,ar=oe[ye],Qr=oe[De],Zr=0,Jr=0,es=da;Ke.first=new Uint32Array(Ke.groups[0].length+1).fill(Bt),delete Ke.tileOf;for(let $=0;$<Bt;$++){let de=ye+Ht[$]%Ge,ve=H[de];for(;Jr<=Ot[de-ye];)Ke.first[Jr++]=$;let Le=x[M[de]],Ne=oe[de]-ar;for(let lt=0;lt<Le.length;lt++)Wn[Zr++]=Ne+Le[lt];ko[$]=Math.fround(ve/65535),ua[$]=Zr;let Xe=D[M[de]];for(let lt=0;lt<Xe.length;lt++)Wn[es++]=Ne+Xe[lt];Uo[$]=es}let{min:N,max:G}=O(te,ye,De);for(let $=0;$<3;$++)N[$]-=Ee[$],G[$]+=Ee[$];fe.push({vA:ar,vB:Qr,index:Wn,min:N,max:G,lodR1:ko,lodEnd:ua,slimEnd:Uo,whole:da,cells:Ke}),ye=De}await u({type:"stage",stage:"expanding",frac:.6+.4*(K+1)/ee.length})}o.removeFromParent(),_.dispose(),y(),console.info(`meadow repack: ${S} blades, ${q+" of "+k+(P?" verts (phone: half the blades)":" verts")}, ${x.length} patterns, ${fe.length} sub-chunks (uint16) expanded in ${(performance.now()-z).toFixed(0)} ms`),e.updateWorldMatrix(!0,!1);let ie=new X;e.matrixWorld.decompose(new X,new ht,ie),t.vertexColors=!0,t.needsUpdate=!0,i(t,"blade",!0,ie.toArray(),!0,!0,!0);let ne=[];fe.forEach((K,te)=>{let le=new Ue;for(let[Ee,_e]of Object.entries(Q))le.setAttribute(Ee,ae(_e,K.vA,K.vB));ue&&ue.paint(le,K.vA,K.vB),le.setIndex(new be(K.index,1)),K.index=null;let Se=new Ye;Se.min.set(...K.min).divide(e.scale),Se.max.set(...K.max).divide(e.scale),le.boundingBox=Se,le.boundingSphere=Se.getBoundingSphere(new uo),le.userData=v.userData;let we;te===0?(we=e,e.geometry=le):(we=new Ae(le,e.material),we.name=e.name+"_c"+te,we.userData=e.userData,we.castShadow=e.castShadow,we.receiveShadow=e.receiveShadow,e.parent.add(we),we.position.copy(e.position),we.quaternion.copy(e.quaternion),we.scale.copy(e.scale),a.push(we)),ne.push(we),Xo.push({mesh:we,c:K})}),v.dispose(),console.info(`blades: ${ne.length} frustum-culled sub-chunks`),e.userData.keepPainted=!0,e.userData.shadowRole={material:n,cast:!1,receive:!0,response:"meadow"}}var Hr=-3.52,cp=.812,mi=.28,S3=.015,{abs:_3,floor:fp,max:E3,min:up,round:dp}=Math;function M3(e){let t=_t.x[0]+.12,n=_t.x[1]-.12,o=up(Hr-_t.z[0],_t.z[1]-Hr)-.12,a=dp((n-t)/mi),s=dp((o-.06)/mi),r=new X,c=[],m=[],h=[0,1].map(()=>new Float32Array((a+1)*(s+1)).fill(1/0));for(let[d,l]of e)for(let f=0;f<d.count;f++){r.fromBufferAttribute(d,f).applyMatrix4(l);let i=_3(r.z-Hr),u=fp((r.x-t)/mi),y=fp((i-.06)/mi),v=r.y+cp*i,_=h[r.z>Hr?1:0];for(let w of[u,u+1])for(let x of[y,y+1])w>=0&&w<=a&&x>=0&&x<=s&&(_[x*(a+1)+w]=up(_[x*(a+1)+w],v))}return h.forEach((d,l)=>{let f=c.length/3,i=0;for(let u of d)u<1/0&&(i=E3(i,u));if(i)for(let u=0;u<=s;u++)for(let y=0;y<=a;y++){let v=d[u*(a+1)+y],_=.06+(o-.06)*u/s;if(c.push(t+(n-t)*y/a,(v<1/0?v:i-.25)-cp*_-S3,Hr+(l?_:-_)),y&&u){let w=f+u*(a+1)+y;m.push(w,w-1,w-a-1,w-1,w-a-2,w-a-1)}}}),{pos:c,index:m}}function mp(e,t,n){let o=new Re().copy(n.matrixWorld).invert(),a=[];e.traverse(h=>{let d=h.material?.name,l=h.isMesh&&h.geometry.attributes.position;l&&(d===t.materials.roofPaint1||d===t.materials.roofPaint2)&&(l.array||l.data?.array)&&(h.updateWorldMatrix(!0,!1),a.push([l,o.clone().multiply(h.matrixWorld)]))});let{pos:s,index:r}=M3(a);if(!r.length)return null;let c=new Ue;c.setAttribute("position",new ut(s,3)),c.setAttribute("normal",new ut(s.map((h,d)=>d%3===1?1:0),3)),c.setIndex(r);let m=new Ae(c,new ro({color:3809557,side:Ze}));return m.name="The boards under the tiles",m.userData.houseWarp=m.userData.keepPainted=!0,n.add(m),m}var k3=({planes:e},{min:t,max:n})=>!!e&&e.every(({normal:{x:o,y:a,z:s},constant:r})=>o*(o>0?t.x:n.x)+a*(a>0?t.y:n.y)+s*(s>0?t.z:n.z)+r>=1e-6),f0=128,xp=2400,pp=2;function z3(e,t=xp){let n=e.geometry,o=n?.attributes.position,a=e.material;return!!(e.isMesh&&!e.isSkinnedMesh&&!e.isInstancedMesh&&!e.isBatchedMesh&&!n.isInstancedBufferGeometry&&e.frustumCulled&&!Array.isArray(a)&&!n.groups.length&&!n.morphAttributes.position&&!n.userData.dynamic&&!e.userData.dynamic&&o&&!o.isGLBufferAttribute&&(o.isInterleavedBufferAttribute?o.data.array:o.array)&&(!n.index||n.index.array)&&(n.index?n.index.count:o.count)>=t*3)}var T3=new Re;function hp(e,t,n,o=e.geometry.attributes.position,a=null){let s=(a?T3.multiplyMatrices(a,e.matrixWorld):e.matrixWorld).elements,r=t?t.length:o.count,c=o.isInterleavedBufferAttribute?o.data.array:o.array,m=o.isInterleavedBufferAttribute?o.data.stride:o.itemSize,h=o.offset||0,d=o.normalized?c instanceof Int16Array?1/32767:c instanceof Uint16Array?1/65535:c instanceof Int8Array?1/127:1/255:1,l=[];for(let f=0;f<r;f+=f0*3){let i=new Ye,{min:u,max:y}=i;for(let v=f,_=Math.min(r,f+f0*3);v<_;v++){let w=(t?t[v]:v)*m+h,x=c[w]*d,g=c[w+1]*d,b=c[w+2]*d,S=s[0]*x+s[4]*g+s[8]*b+s[12],k=s[1]*x+s[5]*g+s[9]*b+s[13],z=s[2]*x+s[6]*g+s[10]*b+s[14];S<u.x&&(u.x=S),S>y.x&&(y.x=S),k<u.y&&(u.y=k),k>y.y&&(y.y=k),z<u.z&&(u.z=z),z>y.z&&(y.z=z)}l.push(i.expandByScalar(n))}return l}function gp(){let e=[],t=new WeakSet,n=[],o={};function a(l,f=.02,i=!1){if(t.has(l)||!z3(l,i||l.userData.houseWarp?1:xp))return null;t.add(l),l.updateWorldMatrix(!0,!1);let u=l.geometry,y=new Map,v=l.matrixWorld.clone(),_=i?.isMatrix4?n.find(x=>x.equals(i))||n[n.push(i.clone())-1]:null;for(let x of new Set([u.index,l.userData.lod?.near,l.userData.lod?.far,...(l.userData.lod?.fine||[]).map(g=>g.index)])){if(x===void 0||x&&!x.array)continue;let g=hp(l,x?x.array:null,f,void 0,_),b=new Ye;for(let S of g)b.union(S),_&&(S.room=!0,S.slack=Math.max(0,f-.02));y.set(x||o,{boxes:g,all:b,bytes:x?x.array.BYTES_PER_ELEMENT:1,count:x?x.count:u.attributes.position.count})}let w={mesh:l,g:u,at:v,levels:y,runs:[],stray:f,indoors:!!i,frame:_,house:!!l.userData.houseWarp,own:l.onBeforeRender!==va.prototype.onBeforeRender&&!l.userData.early,most:Math.max(...[...y.values()].map(x=>x.boxes.length))};return e.push(w),w}function s(l,f=null){let i=e.find(_=>_.mesh===l),u=l.userData.lod,y=l.geometry.attributes.position;if(!i||!u||!i.at.equals(l.matrixWorld))return;let v=f?{array:f,itemSize:3,count:f.length/3}:y;if(v.isInterleavedBufferAttribute?v.data.array:v.array){for(let _ of[u.near,u.far,...(u.fine||[]).map(w=>w.index)])if(_?.array&&!i.levels.has(_)){let w=hp(l,_.array,i.stray,v,i.frame),x=new Ye;for(let g of w)x.union(g),i.frame&&(g.room=!0,g.slack=Math.max(0,i.stray-.02));i.levels.set(_,{boxes:w,all:x,bytes:_.array.BYTES_PER_ELEMENT,count:_.count}),w.length>i.most&&(i.most=w.length,i.runs.length=0)}}}function r(l,f,{whole:i,ranges:u,boxes:y,levels:v},_){let w=e.find(b=>b.mesh===l);if(!w||!w.frame||w.own||!w.levels.has(l.geometry.index))return!1;let x=[],g=new Ye;for(let b=0;b<y.length;b+=6){let S=new Ye;S.min.fromArray(y,b),S.max.fromArray(y,b+3),S.expandByScalar(w.stray),S.room=!0,S.slack=Math.max(0,w.stray-.02),x.push(S),g.union(S)}return w.levels.set(f,{boxes:x,all:g,bytes:f.array.BYTES_PER_ELEMENT,count:i,ranges:u,levels:v,errors:_}),x.length>w.most&&(w.most=x.length,w.runs.length=0),l.geometry.setIndex(f),l.geometry.setDrawRange(0,i),!0}let c={starts:new Int32Array(1),counts:new Int32Array(1),count:0,drawn:0};function m(l,f,i,u,y=null,v=0){let{mesh:_,g:w,at:x}=l,g=_.geometry===w?l.levels.get(w.index||o):null;if(!g||!_.frustumCulled||!x.equals(_.matrixWorld))return null;let{count:b}=g,S=l.runs[f]||={starts:new Int32Array(l.most),counts:new Int32Array(l.most),count:0,drawn:0},k=Math.max(0,w.drawRange.start),z=Math.min(b,k+w.drawRange.count),p=y?y.grain:0;return v&&S.sight===v&&S.level===g&&S.block===u&&S.grain===p&&S.from===k&&S.upto===z?S.said:(S.sight=v,S.level=g,S.block=u,S.grain=p,S.from=k,S.upto=z,S.said=h(l,g,S,i,u,y,k,z))}function h(l,f,i,u,y,v,_,w){let{boxes:x,bytes:g}=f;if(i.count=i.drawn=0,!u.intersectsBox(f.all))return i;let b=k3(u,f.all);if(y?.apart?.(f.all)&&(y=null),l.own)return x.some(E=>(b||u.intersectsBox(E))&&!(y&&y.hides(E)))?null:c;if(f.ranges){let{ranges:E,levels:M,errors:T}=f,A=0,D=-1;for(let L=0;L<x.length;L++){let P=x[L];if(!(b||u.intersectsBox(P))||y&&y.hides(P))continue;let F=0;if(v){let W=Math.max(P.min.x-v.x,0,v.x-P.max.x),R=Math.max(P.min.y-v.y,0,v.y-P.max.y),B=Math.max(P.min.z-v.z,0,v.z-P.max.z),q=Math.sqrt(W*W+R*R+B*B)*v.grain;for(;F<T.length&&T[F]<=q;)F++}let H=E[(L*M+F)*2],I=E[(L*M+F)*2+1];I&&(H===D?i.counts[A-1]+=I:(i.starts[A]=H*g,i.counts[A++]=I),D=H+I,i.drawn+=I)}return i.count=A,i}let S=f0*3,k=0,z=-pp-2,p=0;for(let E=Math.floor(_/S),M=Math.min(x.length,Math.ceil(w/S));E<M;E++){if(!(b||u.intersectsBox(x[E]))||y&&y.hides(x[E]))continue;let T=Math.max(_,E*S),A=Math.min(w,(E+1)*S);k&&E-z<=pp+1?i.counts[k-1]+=A-p:(i.starts[k]=T*g,i.counts[k++]=A-T),z=E,p=A}i.count=k;for(let E=0;E<k;E++)i.drawn+=i.counts[E];return i}return{add:a,boxesNow:l=>e.find(i=>i.mesh===l&&!i.frame)?.levels.get(l.geometry.index||o)?.boxes||null,has:l=>e.some(f=>f.mesh===l),levelsOf:s,graded:r,pass:m,bodies:e}}var vp={path_shale:.3,"The log store":.05,"The garden tools":.05,"The boat gear":.05,path_grass:1,wall_grass:1,front_border:1};function Br(e,t){if(!e.isMesh)return 0;if(e.name.startsWith("seedheads_")||e.name.startsWith("reedbed_"))return 1;if(vp[e.name])return vp[e.name];let n=e.material?.name||"";return e.userData.houseWarp?.22:n===t.materials.pier||n==="WEB_island_mat"?.15:e.name.includes(t.substrings.bench)?.06:0}var{PI:zn,abs:wp,asin:yp,atan2:bp,cos:R3,floor:Sp,hypot:_p,max:ea,min:Ka,sin:L3,tan:Ep}=Math,u0=.5*zn/180,d0=.4,A3=.3,Mp=3200,kp=-.4,zp=.3;function Tp(e){let{N:t,x0:n,z0:o,cw:a,ch:s,h:r}=e,c=new Float32Array(t*t).fill(-9);for(let d=0;d<t-1;d++)for(let l=0;l<t-1;l++){let f=d*t+l;c[f]=Ka(r[f],r[f+1],r[f+t],r[f+t+1])}let m=n+t*a,h=o+t*s;return function(l,f){let i=l.matrixWorld.elements,u=l.projectionMatrixInverse.elements,y=i[12],v=i[13],_=i[14],w=bp(-i[10],-i[8]),x=0,g=0,b=-zn/2,S=zn/2;if(!(v>1))return!0;for(let T=0;T<16;T++){let A=T%4/2-1,D=[A,1,-A,-1][T>>2],L=[-1,A,1,-A][T>>2],P=u[0]*D+u[8]*1+u[12],F=u[5]*L+u[9]*1+u[13],H=i[0]*P+i[4]*F-i[8],I=i[1]*P+i[5]*F-i[9],W=i[2]*P+i[6]*F-i[10],R=yp(I/_p(H,I,W));if(wp(R)>1.35)return!0;let B=bp(W,H)-w;B>zn&&(B-=2*zn),B<-zn&&(B+=2*zn),x=Ka(x,B),g=ea(g,B),b=ea(b,R),S=Ka(S,R)}if(wp(yp(-i[9]))>1.2||g-x>zn)return!0;if(S=ea(S-.06,-1.5),b+=.06,x-=u0,g+=u0,S>=0)return!1;let k=ea(0,(v-zp)/Ep(-S)-d0),z=b<-.002?Ka(Mp,(v-kp)/Ep(-b)):Mp,p=-1,E=0,M=0;for(let T=w+x;;T+=u0){let A=R3(T),D=L3(T),L=k;for(;L<z;L+=d0){let F=y+A*L,H=_+D*L;if(F<n||H<o||F>=m||H>=h||!(c[ea(0,Sp((H-o)/s-.5))*t+ea(0,Sp((F-n)/a-.5))]>A3))break}let P=L<z?ea(.1,L-d0):z;if(p>=0&&(P<z||p<z)){if(!f)return!0;let F=Ka(P,p);for(let H of[kp,zp])for(let I of[F,z])for(let[W,R]of[[A,D],[E,M]]){if(!f.through(y+W*I,H,_+R*I))return!0;let B=Ka(1,2*l.near/_p(I,H-v));if(f.through(y+W*I*B,v+(H-v)*B,_+R*I*B))return!0}}if(p=P,E=A,M=D,T>w+g)return!1}}}var{abs:pi,atan2:hi,ceil:Rp,cos:m0,floor:Wr,max:Nr,min:D3,PI:p0,sin:h0,sqrt:Lp}=Math,vi=(e,t)=>Lp(e*e+t*t),eo=300,Xa=.5,H3=84,Tn=Rp(H3/Xa),B3=.06,W3=.1,v0=.06,N3=.2,P3=0;function Ap(e,t=.02){let{N:n,x0:o,z0:a,cw:s,ch:r,h:c}=e,m=new Float32Array(eo*Tn),h=new Float32Array(eo),d=NaN,l=0,f=0,i=0,u=2*p0/eo,y=0,v=!0,_=0,w=new Float64Array(n*n).fill(-9);for(let M=0;M<n-1;M++)for(let T=0;T<n-1;T++){let A=M*n+T;w[A]=D3(c[A],c[A+1],c[A+n],c[A+n+1])}let x=new Float64Array(Tn),g=new Float64Array(Tn),b=new Int32Array(eo);function S(M){b[M]=_;let T=n-1,A=t+B3,D=m0(i+M*u),L=h0(i+M*u),P=-1/0,F=v,H=0;for(let I=0,W=M*Tn;I<Tn;I++,W++){let R=x[I],B=Wr((d+D*R-o)/s-.5),q=Wr((f+L*R-a)/r-.5),C=B<0||q<0||B>=T||q>=T?-9:w[q*n+B];if(C<A)P=-1/0,F=!1;else{let j=(C-W3-l)/g[I];j>P&&(P=j),F&&(H=g[I])}m[W]=P}h[M]=H}function k(M){if(!(M.y<t-.2))return!1;if(pi(M.x-d)+pi(M.y-l)+pi(M.z-f)<v0)return!0;d=M.x,l=M.y,f=M.z,_=++P3;let T=o+n*s,A=a+n*r;if(y=Wr(vi(Nr(o-d,0,d-T),Nr(a-f,0,f-A))/Xa)*Xa,v=y<4,i=-p0,u=2*p0/eo,!v){let D=hi((a+A)/2-f,(o+T)/2-d),L=m0(D),P=h0(D),F=0;for(let H of[o-d,T-d])for(let I of[a-f,A-f])F=Nr(F,pi(hi(L*I-P*H,L*H+P*I)));i=D-F,u=2*F/(eo-1)}for(let D=0;D<Tn;D++)x[D]=y+(D+.5)*Xa,g[D]=y+(D+1)*Xa;return!0}function z(M){return M.bank>>1!==_&&(M.bank=_*2+(E(M)?1:0)),(M.bank&1)===1}let p={hides(M){return M.rim>>1!==_&&(M.rim=_*2+(E(M,N3)?1:0)),(M.rim&1)===1}};function E({min:M,max:T},A=0){let D=Nr(M.x-d,0,d-T.x),L=Nr(M.z-f,0,f-T.z),P=vi(D,L)-v0,F=Wr((P-y)/Xa)-2;if(F<0||F>=Tn)return!1;let H=(M.x+T.x)/2-d,I=(M.z+T.z)/2-f,W=hi(I,H),R=vi(T.x-M.x,T.z-M.z)/2,B=vi(H,I);if(B<2*R)return!1;let q=R/Lp(B*B-R*R),C=B+R,j=(T.y+A-l+v0)/P,U=v?W-i:hi(h0(W-i-u*eo/2),m0(W-i-u*eo/2))+u*eo/2,oe=Wr((U-q)/u)-1,re=Rp((U+q)/u)+1;if(!v&&(oe<0||re>=eo))return!1;for(let J=oe;J<=re;J++){let Q=(J%eo+eo)%eo;if(b[Q]!==_&&S(Q),!(m[Q*Tn+F]>j)||h[Q]&&C>h[Q]-1)return!1}return!0}return{from:k,hides:z,things:p}}function O3(e,t){let n=e.index.array,o=n.length/3,a=new Float32Array(o);for(let d=0;d<o;d++)a[d]=t(n[d*3]);let s=4096,r=new Uint32Array(s+1),c=d=>Math.min(s-1,Math.max(0,d*s|0));for(let d=0;d<o;d++)r[c(a[d])+1]++;for(let d=0;d<s;d++)r[d+1]+=r[d];let m=new(e.attributes.position.count>65535?Uint32Array:Uint16Array)(n.length),h=new Float32Array(o);for(let d=0;d<o;d++){let l=r[c(a[d])]++;m[l*3]=n[d*3],m[l*3+1]=n[d*3+1],m[l*3+2]=n[d*3+2],h[l]=a[d]}return e.setIndex(new be(m,1)),h}var C3=(e,t)=>{let n=0,o=e.length;for(;n<o;){let a=n+o>>1;e[a]>t?o=a:n=a+1}return n*3},Pr=(e,t,n)=>{let o=Math.min(Math.max((n-e)/(t-e),0),1);return o*o*(3-2*o)};function Dp({keep:e=.76,mirrorKeep:t=.76,scale:n=1,mirrorScale:o=1,far:a=null}){let s={uLeafKeep:{value:e},uLeafScale:{value:n}},r=null,c=null,m=e,h=n,d=null,l=0,f=null;function i(v,_,w=!1,x=null){f=x;let g=v.geometry.index.count;if(d=w?Gu(v.geometry,_,e):null,c=d?null:O3(v.geometry,_),r=v,u(m,h),d){let b=null,S=v.geometry;v.onBeforeShadow=()=>{b={...S.drawRange},Dl(S,d,m,1,!0)},v.onAfterShadow=()=>{b&&S.setDrawRange(b.start,b.count),b=null}}console.info(`leaf cards: ${g/3} triangles sorted by seed; the main pass draws ${(v.geometry.drawRange.count/g*100).toFixed(0)} %`)}function u(v,_,w=!1){s.uLeafKeep.value=v,s.uLeafScale.value=_,d?Dl(r.geometry,d,v,l,w):r&&r.geometry.setDrawRange(0,C3(c,v))}function y(v,_=0){if(l=a?Pr(10,17,v)+Pr(18,30,v):Pr(Math.max(10,.017*_),Math.max(18,.034*_),v)+Pr(Math.max(28,.049*_),Math.max(52,.096*_),v),h=n*(1+.15*Math.min(l,1)+.33*Math.max(l-1,0)),a){let w=Pr(a.from,a.to,v);m=e+(a.keep-e)*w,h=Math.min(h,1.5)*(1+((a.scale||1)-1)*w)}return m}return{uniforms:s,attach:i,update:y,main:()=>{u(m,h),f&&(f.mesh.visible=f.on,f.on&&r.geometry.setDrawRange(0,0))},mirror:()=>{f&&(f.mesh.visible=!1),u(Math.min(t,m*(t/e)),a?h:o,!0)},keep:e}}var Hp=!1;function cn(e,t=!0){t&&!Hp&&(Hp=!0,gt({type:"error",message:e}));let n=document.getElementById("loading");n||(n=document.createElement("div"),n.id="loading",document.body.appendChild(n)),n.style.opacity=1,n.classList.add("failed"),n.textContent=e+" ";let o=document.createElement("button");o.textContent="Try again",o.style.font="inherit",o.style.marginLeft="8px",o.addEventListener("click",()=>location.reload()),n.appendChild(o)}function Bp(){let e=document.getElementById("loading");return!!e&&e.isConnected&&e.style.opacity!=="0"}function Wp(e,t=()=>!1){addEventListener("error",()=>{Bp()&&cn("The island could not load.")}),addEventListener("unhandledrejection",()=>{Bp()&&cn("The island could not load.")}),e.domElement.addEventListener("webglcontextlost",n=>{n.preventDefault(),cn("The graphics context was lost.",!t())}),e.domElement.addEventListener("webglcontextrestored",()=>{location.reload()})}function Np(e,t=6e3){let n=document.createElement("div");n.textContent=e,Object.assign(n.style,{position:"fixed",left:"50%",bottom:"18px",transform:"translateX(-50%)",color:"#efe9dc",font:"12px ui-monospace, Menlo, monospace",opacity:"0.85",pointerEvents:"none",textShadow:"0 1px 3px rgba(20,20,40,.7)",transition:"opacity .6s"}),document.body.appendChild(n),setTimeout(()=>{n.style.opacity="0",setTimeout(()=>n.remove(),700)},t)}function Pp(e,{phone:t,still:n,off:o,plain:a,ktx2Code:s,withTextures:r,decodeWorkers:c,room:m,letGo:h}){let d=t?2131348:2154468,l,f=!1;e.prefetch=()=>{if(f||n||!window.caches||document.hidden||navigator.connection?.saveData)return;f=!0;let i=Zf(t);t&&s().catch(()=>{}),l=caches.open("isola-world").then(async u=>{if(await u.match(i))return null;let y=await fetch(i,{priority:"low"});if(!y.ok)return null;let v=0,w=await(y.body&&typeof TransformStream=="function"?new Response(y.body.pipeThrough(new TransformStream({transform(x,g){v+=x.byteLength,e.state==="loading"&&(e.progress=Math.max(e.progress||0,.55*Math.min(v/d,1))),g.enqueue(x)}}))):y).blob();return w.size!==d?null:(u.put(i,new Response(w)).catch(()=>{}),w)}).catch(()=>null),l.then(()=>setTimeout(()=>{l=null},15e3))},e.load=async()=>{if(e.state!=="idle"||o)return;e.state="loading",e.t0=performance.now();let i=e.T={};e.progress=0;let u=l;l=null;let y,v=a;try{y=c();let _=import("./interior-HLBV3XSY.js");_.catch(()=>{}),t&&(v=await r());let{loadInterior:w}=await _;await w({...m(),approaching:u,loader:v,phone:t,marks:i,onProgress:x=>{e.T===i&&e.state==="loading"&&(e.progress=Math.max(e.progress,x))}}),e.state="ready",window.INTERIOR_READY=!0,console.info(`house: in ${Math.round(performance.now()-e.t0)} ms`),e.pending&&(Ao().show("100%",null),window.HOUSE_WALK.enter())}catch(_){e.state="failed",Ao().hide(),console.error("the house failed to load",_)}finally{e.pending&&(e.pending=!1,h()),y?.(),v!==a&&v.ktx2Loader.dispose()}}}var xi=8;function Op({groundY:e,every:t=.2,radius:n=.7,fade:o=1.5}){let a=Array.from({length:xi},()=>new Je(0,0,-1e4,0)),s={uPart:{value:a},uPartNow:{value:0},uPartOn:{value:1},uPartBox:{value:new Je(1,1,-1,-1)}},r=-1e9,c=NaN,m=NaN,h=()=>{for(let l of a)l.set(0,0,-1e4,0);r=-1e9};function d(l,f){if(s.uPartNow.value=f,Math.hypot(l.x-c,l.z-m)>2.5&&h(),c=l.x,m=l.z,l.y-e(l.x,l.z)>2.6)a[0].w=0;else{if(f-r>t&&a[0].w>0&&Math.hypot(l.x-a[1].x,l.z-a[1].y)>.05){for(let u=xi-1;u>1;u--)a[u].copy(a[u-1]);a[1].set(l.x,l.z,f,1),r=f}a[0].set(l.x,l.z,f,1)}let i=s.uPartBox.value;i.set(1e9,1e9,-1e9,-1e9);for(let u of a)u.w>0&&f-u.z<o&&(i.x=Math.min(i.x,u.x-n),i.y=Math.min(i.y,u.y-n),i.z=Math.max(i.z,u.x+n),i.w=Math.max(i.w,u.y+n))}return{uniforms:s,update:d,clear:h,on:s.uPartOn}}var gi=(e=.7,t=1.5)=>`
uniform vec4 uPart[${xi}]; uniform float uPartNow, uPartOn; uniform vec4 uPartBox;
vec2 partPush(vec2 xz) {
  if (uPartOn < .5 || any(lessThan(xz, uPartBox.xy)) || any(greaterThan(xz, uPartBox.zw))) return vec2(0.);
  vec2 push = vec2(0.); float best = 0.;
  for (int i = 0; i < ${xi-1}; i++) {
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
`;var Cp=3,Et=1,g0={desk:4,phone:4.4},Ip={desk:1.45,phone:1.18},qp=(e,t="desk")=>Math.pow(g0[t]/Math.max(e,g0[t]),Ip[t]),x0=26,q3={desk:[[2.4,6],[3.8,5],[6,4],[9,4],[13,3],[18,3],[26,2]],phone:[[2.5,5],[4.4,4],[5.8,3],[7.6,3],[10.5,2],[16,2],[25,2]]},w0={desk:2600,phone:1650},Ya=32,Fp=8192,Co={desk:1200,phone:1e3,near:3.2,far:7.2},G3=(e,t,n)=>Math.ceil(Math.min(t.blades,Math.ceil(w0[n]*qp(Math.max(0,e-.12),n)))/Ya),U3=(e,t)=>{let n=Math.min(1,Math.max(0,(e-.12-Co.near)/(Co.far-Co.near)));return Math.ceil(Co[t]*Math.min(1,1.6*(1-n*n*(3-2*n)))/Ya)},V3=e=>q3[e].map(([t,n],o,a)=>{let s=o?a[o-1][0]:0;return{to:t,pairs:n,from:s,blades:Math.ceil(w0[e]*qp(s,e))}});function Gp(e,t,n,o=320){let a=new Uint16Array(o*o*4),s=sr.toHalfFloat;for(let c=0,m=0;c<o;c++)for(let h=0;h<o;h++){let d=e.x+(h+.5)/o*e.z,l=e.y+(c+.5)/o*e.w,f=t(d,l);a[m++]=s(f),a[m++]=s(f>-.06?Math.max(-.5,Math.min(1,n(d,l))):-.5),a[m++]=s(qf(d,l)[0]),a[m++]=s(Gf(d,l))}let r=new Lo(a,o,o,Vo,To);return r.magFilter=r.minFilter=Yt,r.generateMipmaps=!1,r.needsUpdate=!0,r.name="turf-map",r}var $3={x:[3.04,6.36],z:[.8,1.62]},j3={x:[.44,1.3],z:[.8,1.35]},K3=`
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
void main(){



  float next_=floor(position.z*.1), own_=position.z-10.*next_, ease_=next_>1.?fract(aSquare.w)/.99:0.; if(next_<2.)next_=own_;
  float t=mix(pointAt(position.x,own_),pointAt(position.x,next_),ease_), wedge=own_<2.5?1.:next_<2.5?ease_:0., side=position.y; int n=int(aSquare.w)+gl_VertexID/(2*int(own_)); bool low=n>=LOW_FROM; float rank=low?(float(n-LOW_FROM)+.5)/LOW_MOST:(float(n)+.5)/uMost;
  gl_Position=vec4(2.,2.,2.,1.); vC=vec3(0.); vAcross=side;

  // blades in five stand loose, and the rest belong to one of the square's ${x0} tufts, which lie anywhere, over its edge too: a few broad and full, most small.
  ivec2 plot=ivec2(aSquare.xy); vec3 h=lots(ivec3(n,plot)), g=lots(ivec3(n,plot)+ivec3(0,911,377));
  int whose=int(g.x*g.x*${x0}.); vec3 tuft=lots(ivec3(whose,plot)+ivec3(5003,0,0)), t2=lots(ivec3(whose,plot)+ivec3(7001,0,0));
  vec2 heart=aSquare.xy+fract(aSquare.z*1.37+(float(whose)+1.)*vec2(.7548776662,.5698402910))+.34*(t2.xy-.5), from; float wide=mix(.135,.040,sqrt(float(whose)/${x0}.))*(.6+.8*t2.z), turn=6.2831853*g.y;
  vec2 root=aSquare.xy+fract(aSquare.z+(float(n)+1.)*vec2(.7548776662,.5698402910))+.10*(h.xy-.5);
  vec2 stand=root;
  if(g.z>.60){ stand=heart; from=wide*pow(h.x,.62)*vec2(cos(turn),sin(turn)); root=heart+from; } else { from=vec2(0.); tuft=vec3(h.y,h.z,.55*g.x+.15); }
  if(low){ root=aSquare.xy+fract(aSquare.z+(float(n-LOW_FROM)+1.)*vec2(.7548776662,.5698402910))+.04*(h.xy-.5); stand=root; from=vec2(0.); tuft=vec3(h.y,h.z,.5); }
  vec2 off=root-cameraPosition.xz; vec4 soil=texture2D(uTurf,(root-uGroundBox.xy)/uGroundBox.zw);
  float d=length(vec3(off,cameraPosition.y-soil.r)), share=pow(uFull/max(length(vec3(clamp(root,aSquare.xy,aSquare.xy+1.)-cameraPosition.xz,cameraPosition.y-soil.r)),uFull),TURF_FALL), come=low?1.6*(1.-smoothstep(LOW_NEAR,LOW_FAR,length(vec3(clamp(root,aSquare.xy,aSquare.xy+1.)-cameraPosition.xz,cameraPosition.y-soil.r))))+1e-4:share;


  #ifdef EASED
  float grow=clamp((come-rank)/(.90*come),0.,1.)*(1.-smoothstep(.62,1.,d/uReach)), seen=smoothstep(0.,.56,grow);
  #else
  float grow=clamp((come-rank)/(.55*come),0.,1.)*(1.-smoothstep(mix(.55,DAY_REACH,byDay()),1.,d/uReach)), seen=smoothstep(0.,.7,grow);
  #endif
  if(grow<=0.||soil.g<=.01)return;
  float sink, slim, held=groundBladeScale(root,d,sink,slim);

  vec2 trod=footTraffic(root); float worn=dot(trod,vec2(.69,.31)), tough=.55*tuft.y+.45*h.x, over_=0., in_=worn>.002?walkEdge(root):-1.; vec2 off_=vec2(0.);

  if(worn>.004){ vec2 rise_=vec2(dot(footTraffic(root+vec2(.12,0.)),vec2(.69,.31)),dot(footTraffic(root+vec2(0.,.12)),vec2(.69,.31)))-worn; float steep=length(rise_); over_=smoothstep(.004,.030,steep); off_=rise_/max(steep,1e-4); }
  if(in_>-.36){ if(in_>.030*tough-.012)return; held=mix(1.,.62,smoothstep(-.34,-.03,in_))*(.80+.40*tuft.y); sink=0.; }
  else if(worn>.002){ held=max(held,.70*(.80+.40*tuft.y)); sink=0.; }
  float rim=turfRim(root,soil.r,tuft.y); if(rim<.05)return;

  float mass=turfMass(stand,.10);
  float day_=greenSun(stand); mass=mix(mass,1.,.82*day_);

  

  float swell=soil.b, hill=sceneTurfHill(root);
  float L=(.150+.120*h.x*h.x+.02*h.y)*(.76+.46*swell)*mix(.86,1.12,hill)*(.80+.42*smoothstep(.30,.72,gpNoise(root*1.7+13.)))*held*(1.-.34*over_)*smoothstep(.0,.07,soil.g)*mix(mix(.46,1.16,tuft.x*tuft.x),1.,smoothstep(.10,.42,soil.g))*mix(.94,1.,smoothstep(.05,.36,soil.r))*mix(.86,1.06,rim*(2.-rim));

  vec2 home_=vec2(.6436*root.x-.7654*(root.y+1.),.7654*root.x+.6436*(root.y+1.)); float bank_=max(${[$3,j3].map(({x:e,z:t})=>`min(min(home_.x-(${e[0].toFixed(2)}),${e[1].toFixed(2)}-home_.x),min(${t[1].toFixed(2)}-home_.y,home_.y-${(t[0]-.4).toFixed(2)}))`)});
  L*=1.-.57*smoothstep(0.,.17,bank_+.07*(t2.y-.5));
  L*=mix(.90,1.,mass);
  if(low){ sink=0.; L=mix(.070,.120,h.x)*smoothstep(0.,.07,soil.g)*mix(.62,1.,min(held,1.))*rim*(2.-rim); }

  if(L<mix(mix(.045,.022,smoothstep(.55,.95,rim)),.012,smoothstep(.06,.14,soil.r)))return;


  vec4 foot_=projectionMatrix*viewMatrix*vec4(root.x,soil.r+sink,root.y,1.); float far_=2.6*L+.12; vec2 out2_=abs(foot_.xy)-foot_.w-far_*(1.+vec2(length(vec2(projectionMatrix[0][0],projectionMatrix[2][0])),length(vec2(projectionMatrix[1][1],projectionMatrix[2][1]))));
  if(max(out2_.x,out2_.y)>0.)return;

  float a=${Uf.toFixed(3)}+.42*sin(.21*root.x+.13*root.y)+.30*sin(.37*root.y-.16*root.x+1.7)+2.6*(h.z-.5)+.9*(gpNoise(root*.9+41.)-.5); vec2 own=vec2(cos(a),sin(a)), out_=from/max(length(from),.001), way=normalize(own+.22*out_*smoothstep(.0,.05,length(from))+.001);
  float bend=.16+.44*h.y*h.y;

  if(over_>0.){ way=normalize(mix(way,off_,.30*over_)+.001); bend*=1.-.35*over_; }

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

  broad*=mix(mix(1.00,1.56,smoothstep(1.8,4.6,d)),2.15,smoothstep(6.,13.,d))*mix(.62,1.,smoothstep(.07,.25,L));
  #else
  broad*=mix(1.06,1.44,smoothstep(7.,17.,d)*byDay());
  #endif
  broad*=look.x*mix(fullOf(own_),fullOf(next_),ease_);
  broad*=mix(1.,mix(.18,1.,smoothstep(0.,.22,t)),1.-smoothstep(3.6,6.,d));
  broad*=grow*(2.-grow)*(1.+.40*over_)*mix(.38,1.,smoothstep(.03,.17,L));

  float bare=smoothstep(-.02,.05,in_)*(1.-smoothstep(.02,.36,t)); broad*=1.-.25*bare;
  broad=max(broad,.55*uPx*d*(1.-smoothstep(.75,1.,t))*smoothstep(0.,.5,grow));
  if(low)broad*=1.7;
  broad*=mix(low?.60:.30,1.,smoothstep(.35,1.9,d));
  broad=max(broad,.50*uPx*d*(1.-smoothstep(.80,1.,t))*smoothstep(0.,.5,grow));
  at.xz+=normalize(mix(flat_,cross_,.62))*side*broad;
  gl_Position=projectionMatrix*viewMatrix*vec4(at,1.);

  vec3 c=mix(vec3(.205,.375,.100),vec3(.330,.455,.125),.55*h.y+.45*tuft.y); c=mix(c,vec3(.52,.47,.20),step(.990,h.x)*.55*mass*mass);
  vec2 sod_=root-off_*.34*over_; c=groundPaint(sceneMeadowPigment(c,sod_),sod_); c=poolSun(c,day_);

  vec3 body=mix(vec3(.32,.51,.46),vec3(1.22,1.34,.88),mass)*mix(vec3(.70,.80,.82),vec3(1.),smoothstep(3.,13.,d));
  c*=body*mix(vec3(1.),mix(mix(vec3(.40,.54,.46),vec3(.56,.66,.56),smoothstep(3.,9.,d)),mix(vec3(1.26,1.30,1.12),mix(vec3(1.50,1.46,1.08),vec3(1.74,1.64,1.06),1.-smoothstep(3.,9.,d)),mass),smoothstep(0.,.95,t))*(.90+.20*h.z)*mix(mix(1.,.80,t),1.,byDay()),seen); c=mix(c,vec3(.36,.285,.125),.55*bare);
  c*=turfSecond(stand,mass)*turfAir(stand,mass);


  vec3 sun=normalize(uTurfSun); float through=max(0.,dot(normalize(at-cameraPosition),sun));
  c*=1.+vec3(.24,.36,.10)*(1.+day_)*through*through*through*t;
  c+=vec3(.052,.074,.004)*mass*seen*smoothstep(.30,.95,t)*(1.-smoothstep(2.5,7.,d))*.6;
  c*=1.+gust*vec3(.34,.30,.18)*(.2+.8*t);
  vec4 s=uShMatrix*vec4(at,1.); float lit=pointShade(s.xyz/s.w);
  c=campDusk(root,c);
  vC=sceneTurfSoft(c*sceneTurfLight(lit)*sceneTurfTint(lit));


  #ifdef EASED
  const float calm_=1.;
  #else
  vC*=mix(1.,mix(.70,.90,t),day_);
  float calm_=mix(.62,.70,smoothstep(8.,17.,d)*byDay());
  #endif

  vC*=mix(1.,mix(.86,1.20,t)*(.90+.20*h.x),smoothstep(1.5,15.,d)*smoothstep(0.,.30,grow)*calm_);

  float dusk_=atDusk(uHourAt);
  #ifdef EASED
  const float up_=.55;
  #else
  const float up_=.45;
  #endif
  if(dusk_>.003){ float loose=clamp(duskLoose(root)+.5*(tuft.y-.5),0.,1.);
    float deep_=1.-smoothstep(.05,.24,dot(vC,vec3(.2126,.7152,.0722))); vC*=1.+up_*dusk_*seen*(.25+.65*loose+deep_*(1.5+.7*loose))*smoothstep(.10,.55,t); vC=mix(vC,vec3(.235,.285,.375)*(.60+.55*h.y),dusk_*(1.-.75*smoothstep(.10,.24,dot(vC,vec3(.2126,.7152,.0722))))*seen*max(loose,.62*deep_)*smoothstep(.30,.76,t)*step(.36,fract(h.z*9.7+g.x))*(low?0.:.84)); }

  float gone_=sunGone(uHourAt); if(gone_>.003) vC*=1.-.36*gone_*seen*smoothstep(.12,.30,dot(vC,vec3(.2126,.7152,.0722)));
}
`,X3=`
varying vec3 vC; varying float vAcross;
void main(){
  gl_FragColor=vec4(vC*(1.-.10*smoothstep(-.35,.35,-vAcross)),1.);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}
`,Y3=[],wi=[],Q3=(e,t)=>e.d<t.d?-1:e.d>t.d?1:0;function Z3(e,t,n,o,a){for(let s=0;s<e.length;s++){let{normal:r,constant:c}=e[s];if(!(r.x*(t+(r.x>0?Et+.35:-.35))+r.y*(r.y>0?a+.35:o)+r.z*(n+(r.z>0?Et+.35:-.35))+c>0))return!1}return!0}function J3(e,t){let n=e.image.width,o=e.image.data,a=sr.fromHalfFloat,s=i=>Math.floor((t.x+(i+.5)/n*t.z)/Et),r=i=>Math.floor((t.y+(i+.5)/n*t.w)/Et),c=s(0),m=r(0),h=s(n-1)-c+1,d=r(n-1)-m+1,l=new Float64Array(h*d).fill(1/0),f=new Float64Array(h*d).fill(-1/0);for(let i=0;i<n;i++)for(let u=0;u<n;u++){let y=(i*n+u)*4,v=a(o[y]);if(a(o[y+1])<=0||v<.05)continue;let _=(s(u)-c)*d+r(i)-m;l[_]=Math.min(l[_],v),f[_]=Math.max(f[_],v)}return{a:c,c:m,w:h,h:d,low:l,high:f}}function e5(e,t,n,o,a){let{a:s,c:r,w:c,h:m,low:h,high:d}=o,l=n.at(-1).to,f=0,i=Math.max(s,Math.floor((e.x-l)/Et)),u=Math.min(s+c-1,Math.floor((e.x+l)/Et)),y=Math.max(r,Math.floor((e.z-l)/Et)),v=Math.min(r+m-1,Math.floor((e.z+l)/Et));for(let _=i;_<=u;_++)for(let w=y;w<=v;w++){let x=_*Et,g=w*Et,b=Math.max(x-e.x,0,e.x-x-Et),S=Math.max(g-e.z,0,e.z-g-Et);if(b*b+S*S>l*l*1.0001)continue;let k=(_-s)*m+w-r,z=h[k],p=d[k];if(p<z)continue;let E=Math.max(z-e.y,0,e.y-p),M=Math.sqrt(b*b+E*E+S*S);if(M>=l||t&&!Z3(t,x,g,z,p))continue;let T=Y3[f]||={x:.5,z:.5,d:.5,level:0},A=0;for(;A<n.length&&!(M<n[A].to);)A++;T.x=x,T.z=g,T.d=M,T.level=A,wi[f++]=T}wi.length=f,wi.sort(Q3);for(let _=0;_<f;_++)a(wi[_]);return f}var t5=(e,{from:t,to:n})=>{let o=Math.max(t,.4*n),a=Math.min(1,Math.max(0,(e-o)/(.99*n-o)));return a*a*(3-2*a)};function Up(e,t,n,o){t.uTurf.value=n;let a=V3(e),s=new On,r=new Re,c=new Tt,m=new ze;s.name="fine_turf";let h=new et({side:Ze,defines:{SHADE_AT_POINTS:1,LOW_FROM:Fp,LOW_MOST:Co[e].toFixed(1),LOW_NEAR:Co.near.toFixed(1),LOW_FAR:Co.far.toFixed(1),TURF_FALL:Ip[e].toFixed(3),DAY_REACH:e==="phone"?".55":".68",...e==="phone"?{EASED:1}:{}},vertexShader:wn+Ko+gs+gi()+qa+Ld+Qs+K3,fragmentShader:X3,uniforms:{...t,uMost:{value:w0[e]},uReach:{value:a.at(-1).to},uFull:{value:g0[e]},uPx:{value:.001}}});h.name="fine turf";let d=J3(n,o),l=(w,x)=>(Math.round(w/Et)-d.a)*d.h+Math.round(x/Et)-d.c,f=[...a,{from:0,to:Co.far,pairs:3,blades:Co[e]}].map((w,x)=>{let g=new Uc,b=x<a.length?a[x+1]:null,S=w.pairs+(b&&b.pairs<w.pairs?10*b.pairs:0),k=[],z=[],p=Math.ceil(w.blades/Ya)*Math.ceil(Math.PI*((w.to/Et+1.5)**2-Math.max(0,w.from/Et-1)**2));for(let T=0,A=0;T<Ya;T++,A+=w.pairs*2)for(let D=0;D<w.pairs;D++)k.push(D,-1,S,D,1,S),D&&(z.push(A+D*2-2,A+D*2-1,A+D*2),D<w.pairs-1&&z.push(A+D*2-1,A+D*2+1,A+D*2));g.setAttribute("position",new ut(k,3)),g.setIndex(z);let E=new Oc(new Float32Array(p*4),4);E.setUsage(rs),g.setAttribute("aSquare",E),g.instanceCount=0;let M=new Ae(g,h);return M.name="fine_turf",M.frustumCulled=M.castShadow=M.matrixAutoUpdate=!1,M.raycast=()=>{},M.renderOrder=-1,M.layers.set(Cp),s.add(M),{m:M,g,squares:E,most:p,count:0}}),i=()=>{for(let w of f)w.m.visible=w.count>0,w.g.instanceCount=w.count,w.count&&(w.squares.clearUpdateRanges(),w.squares.addUpdateRange(0,w.count*4),w.squares.needsUpdate=!0)},u=({x:w,z:x,d:g,level:b})=>{let S=f[b],k=Math.sin(w*12.9898+x*78.233)*43758.5453,z=S.squares.array,p=.99*t5(g,a[b]);for(let E=0,M=Math.min(G3(g,a[b],e),S.most-S.count);E<M;E++){let T=S.count++*4;z[T]=w,z[T+1]=x,z[T+2]=k-Math.floor(k),z[T+3]=E*Ya+p}if(g<Co.far){let E=f.at(-1),M=E.squares.array;for(let T=0,A=Math.min(U3(g,e),E.most-E.count);T<A;T++){let D=E.count++*4;M[D]=w,M[D+1]=x,M[D+2]=k-Math.floor(k),M[D+3]=Fp+T*Ya}}},y=new Map,v=(w,x)=>{let g=l(w,x),b=y.get(g);return b||y.set(g,b=new Ye(new X(w-.35,d.low[g]-.05,x-.35),new X(w+Et+.35,d.high[g]+.5,x+Et+.35))),b},_={group:s,levels:a,material:h,on:!0,squares:0,update(w,x){if(s.visible=_.on&&w.position.y<24,!!s.visible){w.layers.enable(Cp),w.updateMatrixWorld(),c.setFromProjectionMatrix(r.multiplyMatrices(w.projectionMatrix,w.matrixWorldInverse)),x.getDrawingBufferSize(m),h.uniforms.uPx.value=2/(w.projectionMatrix.elements[5]*m.y);for(let g of f)g.count=0;_.squares=e5(w.position,c.planes,a,d,u),i()}},cut(w){if(!w||!s.visible)return;let x=NaN,g=NaN,b=!1;_.squares=0;for(let S of f){let k=S.squares.array,z=0;x=NaN;for(let p=0;p<S.count;p++){let E=p*4;(k[E]!==x||k[E+1]!==g)&&(x=k[E],g=k[E+1],b=w.hides(v(x,g)),!b&&S!==f.at(-1)&&_.squares++),!b&&(z!==p&&k.copyWithin(z*4,E,E+4),z++)}S.count=z}i()}};return _}function o5(e){let t={},n=[];for(let[o,[a,s,r]]of Object.entries(ip)){let c=a*s,m=r==="b",h=new Uint8Array((m?e.nb:e.nv)*c);n.push({name:o,dst:h,stride:c,blade:m}),t[o]=h.buffer}return{views:t,put(o,a){let s=e.segments[o];for(let{name:r,dst:c,stride:m,blade:h}of n)c.set(new Uint8Array(a[r]),(h?s.b0:s.v0)*m)}}}var Vp=e=>e&&{rans:e.rans.slice(),bits:e.bits.slice()};async function n5(e,t,{workerUrl:n,workers:o=4,twins:a=!1}={}){let s=rp(e),r=s.segments,c=Math.min(r.length,o),m=o5(s),h=async()=>{let f=ap(c0(s,e));for(let[i,u]of r.entries()){await new Promise(_=>setTimeout(_,0));let{a:y,b:v}=l0(s,e,t,u);m.put(i,sp(f,s.params,u,y,v,a))}return{header:s,views:m.views}};if(!n||c<1||typeof Worker>"u")return h();let d=[],l;try{await new Promise((f,i)=>{let u=0,y=0;l=Ms(15,()=>i(new Error("the workers say nothing")));let v=_=>{if(u>=r.length)return;let w=u++,{a:x,b:g}=l0(s,e,t,r[w]),b={i:w,seg:r[w],params:s.params,twins:a,a:Vp(x),b:Vp(g)};_.tables||(b.tables=c0(s,e).slice(),_.tables=!0),_.postMessage(b,[b.a.rans.buffer,b.a.bits.buffer,...b.b?[b.b.rans.buffer,b.b.bits.buffer]:[],...b.tables?[b.tables.buffer]:[]])};for(let _=0;_<c;_++){let w=new Worker(n,{type:"module"});w.onmessage=({data:x})=>{if(l.heard(),x.error){i(new Error("meadow worker: "+x.error));return}try{m.put(x.i,x.views)}catch(g){i(g);return}++y===r.length?f():v(w)},w.onerror=x=>i(x.error||new Error("meadow worker: "+(x.message||"failed to start"))),d.push(w),v(w)}})}catch(f){return console.warn("meadow: decoding on the main thread ("+f.message+")"),h()}finally{l?.end();for(let f of d)f.terminate()}return{header:s,views:m.views}}var yi=class{constructor(t,n){this.name=i0,this.parser=t,this.opts=n,this.decoded=null,this.ms=0}loadBufferView(t){let n=this.parser.json.bufferViews[t].extensions?.[i0];return n?(this.decoded||(this.decoded=this.parser.getDependency("buffer",n.buffer).then(o=>{let a=performance.now();return n5(o,this.opts.rest,this.opts).then(s=>(this.ms=performance.now()-a,s))})),this.decoded.then(o=>o.views[n.stream])):null}};var Rn=e=>+(e/1048576).toFixed(1),bi="isola-visit";function $p(e){let t=e.isInterleavedBufferAttribute?e.data:e;return t.array?t.array.BYTES_PER_ELEMENT:t.userData&&t.userData.bpe||(e.normalized?2:4)}function a5(e){let t=new Set,n=0,o={};return e.traverse(a=>{if(!a.isMesh||!a.geometry)return;let s=a.geometry,r=0;for(let m of Object.values(s.attributes)){let h=m.isInterleavedBufferAttribute?m.data:m;t.has(h)||(t.add(h),r+=(m.isInterleavedBufferAttribute?h.stride*h.count:m.count*m.itemSize)*$p(m))}s.index&&!t.has(s.index)&&(t.add(s.index),r+=s.index.count*$p(s.index)),n+=r;let c=a.name.replace(/_c\d+(_c\d+)?$/,"")||a.material&&a.material.name||"?";o[c]=(o[c]||0)+r}),{bytes:n,by:o}}function r5(e,t=[]){let n=new Set,o=0,a=[],s=r=>{if(!r||!r.isTexture||r.isRenderTargetTexture||n.has(r)||!r.image)return;n.add(r);let c=r.image,m=c.width||0,h=c.height||0;if(!m||!h)return;let d=m*h*(r.isCompressedTexture?1:4)*(r.generateMipmaps||r.isCompressedTexture&&r.mipmaps&&r.mipmaps.length>1?4/3:1);o+=d,a.push({name:r.name||(c.src||"").split("/").pop().replace(/\?.*$/,"")||"unnamed",w:m,h,mb:Rn(d)})};e.traverse(r=>{let c=r.material?[].concat(r.material):[];for(let m of c){for(let h of["map","alphaMap","emissiveMap","normalMap","roughnessMap"])s(m[h]);if(m.uniforms)for(let h of Object.values(m.uniforms))s(h&&h.value)}});for(let r of t)s(r);return a.sort((r,c)=>c.mb-r.mb),{bytes:o,list:a}}function jp(e){let{renderer:t,scene:n}=e,o=[],a=!1,s=null;try{let d=localStorage.getItem(bi);(d==="loading"||d==="ready")&&(s="died while "+d),localStorage.setItem(bi,"loading")}catch{}addEventListener("pagehide",()=>{try{localStorage.setItem(bi,"left")}catch{}});let r=null,c=-1e9,m=(d=!0)=>{let l=performance.now();(d||!r||l-c>1e4)&&(r={geo:a5(n),tex:r5(n,e.extraTextures||[])},c=l);let{geo:f,tex:i}=r,u=(e.targets?e.targets():[]).map(S=>({...S,mb:Rn(S.w*S.h*S.bpp)})),y=+u.reduce((S,k)=>S+k.mb,0).toFixed(1),v=o.slice().sort((S,k)=>S-k),_=v.length?{median:+v[v.length>>1].toFixed(1),p90:+v[Math.floor(v.length*.9)].toFixed(1),n:v.length}:null,w=performance.memory?Rn(performance.memory.usedJSHeapSize):null,x=e.load?e.load():{},g=S=>x[S]===void 0?null:Math.round(x[S]-x.t0),b=t.domElement;return{build:e.build,ua:navigator.userAgent,tier:e.tier?e.tier():null,dpr:+t.getPixelRatio().toFixed(2),canvas:[b.width,b.height],css:[innerWidth,innerHeight],geometryMB:Rn(f.bytes),geometryBy:Object.fromEntries(Object.entries(f.by).sort((S,k)=>k[1]-S[1]).slice(0,12).map(([S,k])=>[S,Rn(k)])),texturesMB:Rn(i.bytes),textures:i.list.slice(0,12),targetsMB:y,targets:u,totalMB:+(Rn(f.bytes)+Rn(i.bytes)+y+(w||0)).toFixed(0),heapMB:w,frame:_,programs:(t.info.programs||[]).length,load:{fetched:g("fetched"),parsed:g("parsed"),meadow:g("meadow"),visited:g("visited"),ready:g("ready"),meadowFetched:g("meadowFetched"),meadowReady:g("meadowReady")},ready:a,lastVisit:s}};window.STATS=()=>m(!0);let h=null;if(e.overlay){h=document.createElement("pre"),h.id="stats",h.style.cssText="position:fixed;left:calc(8px + env(safe-area-inset-left,0px));top:calc(8px + env(safe-area-inset-top,0px));z-index:50;margin:0;padding:6px 8px;font:11px/1.35 ui-monospace,Menlo,monospace;color:#f4efe3;background:rgba(20,22,36,.62);border-radius:6px;pointer-events:none;white-space:pre;",document.body.appendChild(h);let d=()=>{let l=m(!1),f=l.tier||{};h.textContent=[`${l.build}  ${f.memory?"phone tier":"desktop tier"}${f.touch?" touch":""}  dpr ${l.dpr}  ${l.canvas[0]}x${l.canvas[1]}`,`gpu  geo ${l.geometryMB} + tex ${l.texturesMB} + targets ${l.targetsMB}${l.heapMB!=null?" + heap "+l.heapMB:""} = ${l.totalMB} MB`,`frame ${l.frame?l.frame.median+" ms (p90 "+l.frame.p90+")":"-"}  programs ${l.programs}${f.applied&&f.applied.length?"  ladder "+JSON.stringify(f.applied):""}`,`load  fetch ${l.load.fetched}  parse ${l.load.parsed}  build ${l.load.visited}  ready ${l.load.ready} ms  meadow ${l.load.meadowReady} ms`,l.lastVisit?`last visit: ${l.lastVisit}`:""].filter(Boolean).join(`
`)};setInterval(d,1e3),setTimeout(d,100)}return{frame(d){d>0&&d<500&&(o.push(d),o.length>240&&o.shift())},ready(){a=!0;try{localStorage.setItem(bi,"ready")}catch{}},snapshot:m}}var s5=.7,Xp=.7,Yp=1.3,i5=1.5,y0=.25,l5=[2,3],c5=.1,Kp=.62,f5=4;function Qp({camera:e,grid:t,eye:n=1.8,pad:o=s5}){let a={grid:t,boxes:[],lines:[],trunk:null,eye:n,pad:o,room:1,close:!1,hold:!1};function s(v){let w=v.geometry.attributes.position;v.updateWorldMatrix(!0,!1);let x=new X,g=new Ye().setFromObject(v),b={N:112,x0:g.min.x,z0:g.min.z,cw:(g.max.x-g.min.x)/112,ch:(g.max.z-g.min.z)/112,h:new Float32Array(12544).fill(-1e9)};for(let S=0;S<w.count;S++){x.fromBufferAttribute(w,S).applyMatrix4(v.matrixWorld);let k=Math.min(111,Math.max(0,Math.floor((x.x-b.x0)/b.cw))),p=Math.min(111,Math.max(0,Math.floor((x.z-b.z0)/b.ch)))*112+k;x.y>b.h[p]&&(b.h[p]=x.y)}for(let S=0;S<6;S++){let k=b.h.slice();for(let z=0;z<112;z++)for(let p=0;p<112;p++){let E=z*112+p;if(k[E]>-1e8)continue;let M=-1e9;for(let[T,A]of[[1,0],[-1,0],[0,1],[0,-1]]){let D=p+T,L=z+A;if(D<0||L<0||D>=112||L>=112)continue;let P=k[L*112+D];P>M&&(M=P)}M>-1e8&&(b.h[E]=M)}}for(let S=0;S<12544;S++)b.h[S]<-1e8&&(b.h[S]=0);a.grid=b}function r(v,_){let w=a.grid;if(!w)return 0;let x=(v-w.x0)/w.cw-.5,g=(_-w.z0)/w.ch-.5;if(x<-1||g<-1||x>w.N||g>w.N)return 0;let b=Math.min(w.N-2,Math.max(0,Math.floor(x))),S=Math.min(w.N-2,Math.max(0,Math.floor(g))),k=Math.min(1,Math.max(0,x-b)),z=Math.min(1,Math.max(0,g-S)),p=w.h,E=w.N,M=p[S*E+b]*(1-k)+p[S*E+b+1]*k,T=p[(S+1)*E+b]*(1-k)+p[(S+1)*E+b+1]*k;return M*(1-z)+T*z}let c=new X,m=new X;function h(v,_,w){v.updateWorldMatrix(!0,!1),v.geometry.computeBoundingBox();let x=new X;v.matrixWorld.decompose(new X,new ht,x);let g=v.geometry.boundingBox.clone();g.min.x-=_/x.x,g.max.x+=_/x.x,g.min.y-=_/x.y,g.max.y+=_/x.y,g.min.z-=_/x.z,g.max.z+=_/x.z,a.boxes.push({mat:v.matrixWorld.clone(),inv:v.matrixWorld.clone().invert(),bb:g,tag:w})}function d(v,_,w=[]){v.updateWorldMatrix(!0,!1);let x=v.geometry.attributes.position,g=new X,b=[],S=0,k=0,z=-1e9;for(let F=0;F<x.count;F+=Math.max(1,Math.floor(x.count/2e3)))g.fromBufferAttribute(x,F).applyMatrix4(v.matrixWorld),b.push([g.x,g.z]),S+=g.x,k+=g.z,z=Math.max(z,g.y);S/=b.length,k/=b.length;let p=0,E=0,M=0;for(let[F,H]of b)p+=(F-S)**2,E+=(F-S)*(H-k),M+=(H-k)**2;let T=.5*Math.atan2(2*E,p-M),A=Math.cos(T),D=Math.sin(T),L=1e9,P=-1e9;for(let[F,H]of b){let I=(F-S)*A+(H-k)*D;L=Math.min(L,I),P=Math.max(P,I)}a.lines.push({ax:S+A*L,az:k+D*L,bx:S+A*P,bz:k+D*P,r:_,top:z+_,gaps:w.map(([F,H])=>(F-S)*A+(H-k)*D-L),long:P-L})}let l={r:0,slope:0,to:0};function f(v,_){let w=1e9;for(let b of v.gaps)Math.abs(b-_)<Math.abs(w)&&(w=b-_);let x=Math.abs(w),g=Math.min(1,Math.max(0,(x-c5)/Kp));return l.r=v.r*g*g*(3-2*g),l.slope=v.r*6*g*(1-g)/Kp,l.to=x>1e8||x<.02?0:Math.sign(w),l}function i(v,_){let w=v.dot(_);w<0&&v.addScaledVector(_,-w)}function u(v){let _=1e9;for(let x of a.boxes)_=Math.min(_,x.bb.clampPoint(c.copy(v).applyMatrix4(x.inv),c).applyMatrix4(x.mat).distanceTo(v));for(let x of a.lines){let g=x.bx-x.ax,b=x.bz-x.az,S=Math.min(1,Math.max(0,((v.x-x.ax)*g+(v.z-x.az)*b)/(g*g+b*b||1)));_=Math.min(_,Math.hypot(Math.max(0,Math.hypot(v.x-x.ax-S*g,v.z-x.az-S*b)-x.r),Math.max(0,v.y-x.top)))}let w=a.trunk;return w&&(_=Math.min(_,Math.hypot(Math.max(0,Math.hypot(v.x-w.x,v.z-w.z)-w.r),Math.max(0,v.y-w.top)))),_}function y(v,_=!1){let w=e.position;if(!_)for(let k of a.boxes){if(c.copy(w).applyMatrix4(k.inv),!k.bb.containsPoint(c))continue;let z=[c.x-k.bb.min.x,k.bb.max.x-c.x,1/0,k.bb.max.y-c.y,c.z-k.bb.min.z,k.bb.max.z-c.z],p=0;for(let E=1;E<6;E++)z[E]<z[p]&&(p=E);p===0?c.x=k.bb.min.x:p===1?c.x=k.bb.max.x:p===3?c.y=k.bb.max.y:p===4?c.z=k.bb.min.z:c.z=k.bb.max.z,w.copy(c.applyMatrix4(k.mat)),v&&(m.set(p===0?-1:p===1?1:0,p===3?1:0,p===4?-1:p===5?1:0).transformDirection(k.mat),i(v,m))}for(let k of a.lines){if(w.y>k.top)continue;let z=k.bx-k.ax,p=k.bz-k.az,E=z*z+p*p||1,M=Math.min(1,Math.max(0,((w.x-k.ax)*z+(w.z-k.az)*p)/E)),T=w.x-(k.ax+M*z),A=w.z-(k.az+M*p),D=Math.hypot(T,A),L=k.gaps?.length?f(k,M*k.long):(l.r=k.r,l.slope=l.to=0,l);if(D<L.r){let P=L.r/Math.max(D,1e-4);if(w.x=k.ax+M*z+T*P,w.z=k.az+M*p+A*P,v&&D>1e-4){let F=z/k.long*L.to,H=p/k.long*L.to,I=1/Math.hypot(1,L.slope),W=Math.min(0,v.x*T/D+v.z*A/D);i(v,m.set((T/D+F*L.slope)*I,0,(A/D+H*L.slope)*I)),v.x-=F*W*.8,v.z-=H*W*.8}}}let x=a.trunk;if(x&&w.y<x.top){let k=w.x-x.x,z=w.z-x.z,p=Math.hypot(k,z);if(p<x.r){let E=x.r/Math.max(p,1e-4);w.x=x.x+k*E,w.z=x.z+z*E,v&&p>1e-4&&i(v,m.set(k/p,0,z/p))}}if(_)return;let g=u(w);a.close=g<l5[a.close?1:0];let b=a.close?Math.min(e.near,y0):a.was&&!a.hold?i5:e.near;a.was=a.close,b!==e.near&&(e.near=b,e.updateProjectionMatrix());let S=Math.max(0,r(w.x,w.z))+a.eye;w.y<S?(w.y=S,v&&v.y<0&&(v.y=0)):v&&v.y<0&&(v.y=Math.max(v.y,-f5*(w.y-S)))}return{COLLIDE:a,solid:u,groundY:r,registerBox:h,registerLine:d,buildGroundGrid:s,collideCamera:y}}function u5(e,t){e?.addEventListener("animationend",n=>{n.animationName==="tip-fade"&&e.classList.add("gone")}),t?.addEventListener?.("change",()=>{t.matches&&e?.classList.remove("gone")})}var d5=[[0,1],[3,1],[5,1],[7,.8],[9,.6],[11,.4],[13,.2]],m5=[...Array(8)].map((e,t)=>[Math.cos(t*Math.PI/4),Math.sin(t*Math.PI/4)]);function p5(e,t,n){let o=0;for(let[a,s]of d5){if(s<=o)break;for(let[r,c]of m5){let m=Math.min(1,Math.max(0,(e(t+a*r,n+a*c)+.1)/.25));if(o=Math.max(o,s*m*m*(3-2*m)),!a)break}}return o}function h5(){let t=0,n=0,o=!1;return(a,s,r,c)=>{if(a)return o=!0,t=n=0,r;let m=r-s;if(o&&(o=!1,t=m>0&&m<.6?m:0,n=0,t))return r-t;if(!(t>.001))return t=0,r;let h=n+6*t,d=Math.exp(-6*c),l=(t+h*c)*d;return n=(n-6*h*c)*d,t=Math.max(0,Math.min(l,m)),r-t}}function Zp({camera:e,controls:t,canvas:n,hud:o,stickEl:a,collideCamera:s,fov0:r,touchFirst:c,onHeroKey:m,groundY:h=null,locked:d=()=>!1}){let l=o,f=0,i={on:!0,vel:new X,yaw:0,pitch:0,roll:0,lookX:0,lookY:0,drag:!1,lastX:0,lastY:0,fov0:r,push:{f:0,r:0}};function u(){let H=new X;e.getWorldDirection(H),i.pitch=Math.asin(ao.clamp(H.y,-1,1)),i.yaw=Math.atan2(-H.x,-H.z),i.roll=0,i.vel.set(0,0,0),i.lookX=i.lookY=0}let y={f:0,r:0},v=!1;function _(){document.body.classList.contains("touch")||(document.body.classList.add("touch"),v=!0,l.setAttribute("aria-label","Drag to look around. Use the stick to move."),u5(document.getElementById?.("turn"),globalThis.matchMedia?.("(orientation: landscape)")))}let w=H=>{H.pointerId===i.dragId&&(i.drag=!1,document.body.classList.remove("dragging"))};n.addEventListener("pointerdown",H=>{if(!(d()||!i.on||H.button>1)&&(H.pointerType==="touch"&&_(),!i.drag)){i.drag=!0,i.dragId=H.pointerId,i.lastX=H.clientX,i.lastY=H.clientY,document.body.classList.add("dragging");try{n.setPointerCapture(H.pointerId)}catch{}}}),addEventListener("pointermove",H=>{if(d()||!i.on||!i.drag||H.pointerId!==i.dragId)return;let I=H.pointerType==="touch"?.003:.0016,W=R=>Math.max(-150,Math.min(150,R));i.lookX-=W(H.clientX-i.lastX)*I,i.lookY-=W(H.clientY-i.lastY)*I,i.lastX=H.clientX,i.lastY=H.clientY}),addEventListener("pointerup",w),addEventListener("pointercancel",w),n.addEventListener("lostpointercapture",w),n.addEventListener("contextmenu",H=>{H.preventDefault(),i.drag&&w({pointerId:i.dragId})});let x=a.querySelector(".knob"),g={id:-1,cx:0,cy:0,R:40};function b(H){let I=H.clientX-g.cx,W=H.clientY-g.cy,R=Math.hypot(I,W),B=Math.min(R/g.R,1),q=R>0?I/R:0,C=R>0?W/R:0,j=B<.12?0:(B-.12)/.88;y.r=q*j,y.f=-C*j,x.style.transform=`translate(${(q*B*g.R).toFixed(1)}px, ${(C*B*g.R).toFixed(1)}px)`}function S(H){H&&H.pointerId!==g.id||(g.id=-1,y.f=y.r=0,a.classList.remove("live"),x.style.transform="")}a.addEventListener("pointerdown",H=>{if(d()||g.id>=0)return;_();let I=a.getBoundingClientRect();g.cx=I.left+I.width/2,g.cy=I.top+I.height/2,g.id=H.pointerId,a.classList.add("live");try{a.setPointerCapture(H.pointerId)}catch{}b(H),H.preventDefault()}),a.addEventListener("pointermove",H=>{H.pointerId===g.id&&b(H)}),a.addEventListener("pointerup",S),a.addEventListener("pointercancel",S),a.addEventListener("lostpointercapture",S),c&&_();let k=h5();function z(H){if(d())return;let W=H>0&&Math.abs(i.lookX)+Math.abs(i.lookY)<1e-7&&!F()?1:1-Math.exp(-H*14),R=i.lookX*W,B=i.lookY*W;i.lookX-=R,i.lookY-=B,i.yaw+=R,i.pitch=ao.clamp(i.pitch+B,-1.25,1.25);let q=i.yaw,C=i.pitch,j=Math.cos(C);i.push.f=(M.w?1:0)-(M.s?1:0)+y.f,i.push.r=(M.d?1:0)-(M.a?1:0)+y.r;let U=i.ground,oe=U&&U.update(e.position,H),re=!!(oe&&oe.walk),J=re?A.set(-Math.sin(q),0,-Math.cos(q)):A.set(-Math.sin(q)*j,Math.sin(C),-Math.cos(q)*j),Q=D.set(Math.cos(q),0,-Math.sin(q)),se=L.set(0,0,0);M.w&&se.add(J),M.s&&se.sub(J),M.d&&se.add(Q),M.a&&se.sub(Q),(y.f||y.r)&&se.addScaledVector(J,y.f).addScaledVector(Q,y.r);let ue=se.lengthSq()>0,ae=h?Math.max(0,h(e.position.x,e.position.z)):0,ge=h?p5(h,e.position.x,e.position.z)*(1-Math.min(1,Math.max(0,(e.position.y-ae-6)/14))):0,Z=oe?oe.speed:18,ee=Z+(Math.min(Z,9)-Z)*ge;if(ue){let Y=se.length();se.multiplyScalar(ee*Math.min(Y,1)/Y)}let V=ue?4:6;if(ue&&(f+=H,f>=.65&&l.classList.add("used")),i.vel.lerp(se,1-Math.exp(-H*V)),!ue&&i.vel.lengthSq()<1e-4&&i.vel.set(0,0,0),e.position.addScaledVector(i.vel,H),re)U.constrain(e.position,i.vel,H);else{e.position.y<1.2&&(e.position.y=1.2,i.vel.y<0&&(i.vel.y=0));let Y=e.position.x-14.5,fe=e.position.z,ie=Math.hypot(Y,fe);ie>300&&(e.position.x=14.5+Y*300/ie,e.position.z=fe*300/ie)}i.roll=0,e.rotation.set(C,q,0,"YXZ");let O=e.position.y;U?.guiding||s(i.vel,re),e.position.y=k(re,O,e.position.y,H),t.target.copy(e.position).addScaledVector(J,60)}let p=new Set(["w","a","s","d"]);function E(H){return H instanceof Element&&!!H.closest('input, select, textarea, [contenteditable="true"]')}addEventListener("keydown",H=>{if(d()||H.repeat||H.isComposing||H.metaKey||H.ctrlKey||H.altKey||E(H.target))return;let I=H.key.toLowerCase();if(I==="h"){i.ground?.guiding||m();return}p.has(I)&&(M[I]=!0,l.querySelector(`[data-key="${I}"]`).classList.add("held"),H.preventDefault())}),addEventListener("keyup",H=>{let I=H.key.toLowerCase();p.has(I)&&(M[I]=!1,l.querySelector(`[data-key="${I}"]`).classList.remove("held"))});let M={w:!1,a:!1,s:!1,d:!1};function T(){for(let H in M)M[H]=!1;l.querySelectorAll(".held").forEach(H=>H.classList.remove("held")),i.drag=!1,document.body.classList.remove("dragging"),i.lookX=i.lookY=0,i.vel.set(0,0,0),S()}addEventListener("blur",T),addEventListener("focusin",H=>{E(H.target)&&T()}),addEventListener("visibilitychange",()=>{document.hidden&&T()});let A=new X,D=new X,L=new X;function P(H){if(d()||!(M.w||M.a||M.s||M.d)||(e.getWorldDirection(A),A.y=0,A.lengthSq()<1e-6))return;A.normalize(),D.set(-A.z,0,A.x);let I=Math.max(t.getDistance(),8)*.2*H;L.set(0,0,0),M.w&&L.addScaledVector(A,I),M.s&&L.addScaledVector(A,-I),M.d&&L.addScaledVector(D,I),M.a&&L.addScaledVector(D,-I),e.position.add(L),t.target.add(L);let W=t.target.x-14.5,R=t.target.z,B=Math.hypot(W,R);if(B>260){let q=260/B,C=new X(W*(q-1),0,R*(q-1));t.target.add(C),e.position.add(C)}}function F(){return M.w||M.a||M.s||M.d||!!(y.f||y.r)||i.drag||i.vel.lengthSq()>1e-4||Math.abs(i.lookX)+Math.abs(i.lookY)>1e-4}return{FLY:i,MOVE:y,KEYS:M,syncFromCamera:u,fly:z,walk:P,releaseMovement:T,enableTouch:_,active:F,get touchActive(){return v}}}function Jp({renderer:e,q:t,touchFirst:n,dev:o,knobs:a,mirrorTarget:s,onDprChange:r,light:c=!1,hooks:m={}}){let h=n||t.get("tier")==="phone"||c;h&&(a.shadow=2048),o&&t.get("shadow")&&(a.shadow=+t.get("shadow"));let d=L=>Math.min(L,c?1:h?1.5:2),l=d(devicePixelRatio),f=()=>t.get("dpr")?Math.max(.5,Math.min(+t.get("dpr")||l,l)):l,i=f(),u=h?2e6:42e5,y=L=>{let P=innerWidth*innerHeight*L*L;return P>u?L*Math.sqrt(u/P):L},v={on:!t.has("capture")&&t.get("tier")!=="full"&&!t.get("dpr"),readyAt:0,t0:performance.now(),dts:[],span:0,period:1/0,late:0,calm:0,lastDown:0,lastStepUp:0,step:0,applied:[],undo:[],ups:[],ladder:h?[{dpr:1.25},{dpr:1},{kuwHalf:!0},{shadow:1024},{shadowHold:!0}]:[{dpr:1.5},{dpr:1.25},{mirror:256},{shadow:2048},{shadow:1024},{mirrorHalf:!0},{samples:0},{bladeNear:.5},{dpr:1}]},_=1/0;function w(){e.setDrawingBufferSize(innerWidth,innerHeight,y(i)),r()}function x(L){i=L,w()}let g,b=!1;function S(){clearTimeout(g),b=!1,g=setTimeout(()=>{b=innerWidth>0&&innerHeight>0},100)}function k(){return b?(b=!1,w(),!0):!1}function z(){typeof matchMedia=="function"&&matchMedia(`(resolution: ${devicePixelRatio}dppx)`).addEventListener("change",()=>{l=d(devicePixelRatio),i=Math.min(f(),_),S(),z()},{once:!0})}z();function p(L){let P=[];if(L.dpr!==void 0){if(L.dpr>=i)return null;let F=_;_=L.dpr,x(Math.min(i,_)),P.push(()=>{_=F,x(Math.min(f(),_))})}if(L.mirror){let F=s();if(!F)return null;let H=F.width;F.setSize(L.mirror,L.mirror),P.push(()=>F.setSize(H,H))}if(L.shadow){let F=a.shadow;a.shadow=Math.min(a.shadow||4096,L.shadow),P.push(()=>{a.shadow=F})}if(L.mirrorHalf){let F=a.mirrorHalf;a.mirrorHalf=!0,P.push(()=>{a.mirrorHalf=F})}if(L.shadowHold){let F=a.shadowHold;a.shadowHold=!0,P.push(()=>{a.shadowHold=F})}if(L.kuwHalf&&m.kuwHalf){let F=m.kuwHalf(!0);P.push(()=>m.kuwHalf(F))}if(L.samples!==void 0&&m.samples){let F=m.samples(L.samples);P.push(()=>m.samples(F))}if(L.bladeNear!==void 0&&m.bladeNear){let F=m.bladeNear(L.bladeNear);P.push(()=>m.bladeNear(F))}return v.applied.push(L),console.info("tier: "+JSON.stringify(L)+" (late frames)"),()=>{for(let F of P)F();v.applied.splice(v.applied.lastIndexOf(L),1),console.info("tier: back from "+JSON.stringify(L))}}let E=2e3,M=1e4;function T(L){return L.sort((P,F)=>P-F),L[Math.floor(L.length*.1)]}if(v.on&&typeof requestAnimationFrame=="function"){let L=[],P=0,F=performance.now(),H=I=>{let W=I-F;F=I,W>0&&W<200&&(L.push(W),P+=W),P>=E&&L.length>=30&&(v.period=Math.min(v.period,T(L)),L.length=0,P=0),!v.readyAt&&performance.now()-v.t0<6e4&&requestAnimationFrame(H)};requestAnimationFrame(I=>{F=I,requestAnimationFrame(H)})}function A(L,P,F=20){if(L>=200||(v.dts.push(L),v.span+=L,v.span<E||v.dts.length<30))return;let H=v.dts;v.dts=[],v.span=0,v.period=Math.min(v.period,T(H));let I=Math.max(1.5*v.period,F),W=0;for(let B of H)B>I&&W++;if(v.late=W/H.length,v.late>.2){if(v.calm=0,P-v.lastDown<4e3&&v.lastStepUp<v.lastDown)return;for(;v.step<v.ladder.length;){let B=v.step++,q=p(v.ladder[B]);if(q){v.undo.push({i:B,undo:q}),v.lastDown=P;break}}return}v.calm=v.late<.02?v.calm+E:0;let R=v.undo[v.undo.length-1];v.calm<M||!R||(v.ups[R.i]||0)>=2||(v.undo.pop(),R.undo(),v.step=R.i,v.ups[R.i]=(v.ups[R.i]||0)+1,v.calm=0,v.lastStepUp=P)}return{memory:h,light:c,TIER:v,get dpr(){return i},fitDpr:y,applyDpr:x,tierApply:p,tierStep:A,wholeLadder:()=>{for(let L of v.ladder)p(L);v.step=v.ladder.length},requestResize:S,resizeForFrame:k,get resizePending(){return b}}}function b0(e,t){let n=e.capabilities.getMaxAnisotropy();e.capabilities.getMaxAnisotropy=()=>Math.min(t,n)}function eh(e){let n=new Uint8Array(131072),o=30263;function a(l,f){let i=new Float32Array(l*f);for(let u=0;u<i.length;u++)o=Math.imul(o,1664525)+1013904223>>>0,i[u]=o/4294967296-.5;return(u,y)=>{let v=u*l/256,_=y*f/256,w=Math.floor(v),x=Math.floor(_),g=v-w,b=_-x,S=k=>i[k*l+w]*(1-g)+i[k*l+(w+1)%l]*g;return S(x)*(1-b)+S((x+1)%f)*b}}let s=a(256,256),r=a(108,132),c=a(36,95),m=a(21,18),h=l=>Math.min(255,Math.max(0,Math.round(127.5+255*l)));for(let l=0;l<256;l++)for(let f=0;f<256;f++){let i=2*(l*256+f),u=c(f,l);n[i]=h(.54*s(f,l)+.67*r(f,l)+.38*u),n[i+1]=h(1.08*m(f,l)+.46*u)}let d=new e.DataTexture(n,256,256,e.RGFormat);return d.wrapS=d.wrapT=e.RepeatWrapping,d.minFilter=d.magFilter=e.LinearFilter,d.needsUpdate=!0,d}var S0=8,_0=12,v5=2;function x5(e,t,n=0,o=0,a=t){return e?Math.min(t,Math.ceil(t*(1-e/_0))+1+Math.ceil((n*1.3+o/4)*a)):t}var E0=(e,t=0)=>e+v5+2+t;function th(e,t){let n=!!e.createQuery,o=e.ANY_SAMPLES_PASSED,a=new et({name:"skyline",depthTest:!1,depthWrite:!1,colorWrite:!1,uniforms:t,vertexShader:"void main(){ gl_Position = vec4(position.xy, 0.0, 1.0); }",fragmentShader:`precision highp float; uniform sampler2D tDepth; uniform float uNear, uFar;
      void main(){ float dz = texelFetch(tDepth, ivec2(gl_FragCoord.xy), 0).r; if (uNear*uFar/(uFar-dz*(uFar-uNear)) >= 2100.) discard; gl_FragColor = vec4(1.0); }`}),s=new mo,r=[],c=new Re,m=new Re,h=new X,d=new X,l=new ht,f=new ht,i=new X,u=0,y=0,v=!1,_=!1,w=new Re,x=new Re;for(let g=0;n&&g<S0;g++){let b=new Ae(new Qt(2,2/_0).translate(0,1-(2*g+1)/_0,0),a);b.frustumCulled=!1,b.renderOrder=g,b.onBeforeRender=()=>{e.beginQuery(o,r[g]||=e.createQuery())},b.onAfterRender=()=>e.endQuery(o),s.add(b)}return{scene:s,get clear(){return u},line(g,b){if(!n)return b;if(v&&e.getQueryParameter(r[S0-1],e.QUERY_RESULT_AVAILABLE)){for(v=!1,u=0;!_&&u<S0&&!e.getQueryParameter(r[u],e.QUERY_RESULT);)u++;c.copy(w),m.copy(x),y=u?4:20}if(!u)return b;c.decompose(h,l,i),g.matrixWorld.decompose(d,f,i);let S=l.angleTo(f),k=h.distanceTo(d),z=.5*b*Math.abs(g.projectionMatrix.elements[5]);return S>.2||k>2||!m.equals(g.projectionMatrix)?(u=0,_=v,y=Math.min(y,4),b):x5(u,b,S,k,z)},ask(g){return!n||v||e.isContextLost()||y-- >0?!1:(v=!0,_=!1,w.copy(g.matrixWorld),x.copy(g.projectionMatrix),!0)}}}function oh({renderer:e,samples:t,halfKuwahara:n=!1}){let o=new vn(2,2,{minFilter:Yt,magFilter:Yt,colorSpace:Ro,samples:t});o.depthTexture=new is(2,2),o.depthTexture.type=Ec;let a=new mo,s=new Bc(-1,1,1,-1,0,1),r=new et({defines:{FAST:1,CEL:0},uniforms:{tPaper:{value:eh(He)},tDiffuse:{value:o.texture},tDepth:{value:o.depthTexture},tBox:{value:null},uRes:{value:new ze(2,2)},uRadius:{value:4},uGrain:{value:.04},uMix:{value:.12},uEdge:{value:.35},uSat:{value:1.1},uCel:{value:0},uSepia:{value:.1},uTime:{value:0},uNear:{value:.5},uFar:{value:6e3}},vertexShader:`varying vec2 vUv;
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
      }`});a.add(new Ae(new Qt(2,2),r));let c=new et({defines:{FAST:0,CEL:0},uniforms:r.uniforms,vertexShader:r.vertexShader,fragmentShader:r.fragmentShader}),m=new mo;m.add(new Ae(new Qt(2,2),c));let h=th(e.getContext(),{tDepth:r.uniforms.tDepth,uNear:r.uniforms.uNear,uFar:r.uniforms.uFar}),d=0;function l(W,R,B){let q=e.autoClear;W.scissorTest=!1,e.setRenderTarget(W),e.clear(),W.scissor.set(0,0,W.width,Math.min(B,W.height)),W.scissorTest=!0,e.setRenderTarget(W),e.autoClear=!1,e.render(R,s),e.autoClear=q,W.scissorTest=!1}let f=n,i,u;function y(){let W=f?Yt:zo,R={type:To,minFilter:W,magFilter:W,depthBuffer:!1,generateMipmaps:!1};i?.dispose(),u?.dispose(),i=new vn(2,2,{...R,minFilter:zo,magFilter:zo}),u=new vn(2,2,R)}y();let v=new et({glslVersion:rr,uniforms:{tA:{value:null},uStep:{value:new ze}},vertexShader:`varying vec2 vUv;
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
      }`}),_=new et({glslVersion:rr,uniforms:{tA:{value:null},uStep:{value:new ze}},vertexShader:v.vertexShader,fragmentShader:`precision highp float;
      varying vec2 vUv;
      uniform sampler2D tA; uniform vec2 uStep;
      layout(location = 0) out vec4 oBox;
      void main(){
        vec4 row[5], sum = vec4(0.);
        for (int i = 0; i < 5; i++){ row[i] = texture2D(tA, vUv + float(i - 2) * uStep); sum += row[i]; }
        vec3 mean = sum.rgb * .2; float a = sum.a;
        for (int i = 0; i < 5; i++){ vec3 d = row[i].rgb - mean; a += dot(d, d); }
        oBox = vec4(mean, a * .2);
      }`}),w=new mo,x=new mo;w.add(new Ae(new Qt(2,2),v)),x.add(new Ae(new Qt(2,2),_));let g=(()=>{let W=e.getContext();return!!(W.getExtension("EXT_color_buffer_float")||W.getExtension("EXT_color_buffer_half_float"))})();g||console.warn("post: no float colour buffers - Kuwahara keeps the 100-tap loop");function b(){let W=e.getPixelRatio(),R=Math.floor(innerWidth*W),B=Math.floor(innerHeight*W);o.setSize(R,B);let q=f?.5:1;i.setSize(Math.ceil(R*q),Math.ceil(B*q)),u.setSize(i.width,i.height),r.uniforms.tDepth.value=o.depthTexture,r.uniforms.uRes.value.set(R,B)}b();let S=null,k=W=>{S=W},z=null,p=W=>{z=W},E=[],M=W=>{E.push(W)};function T(W,R,B){A(W,R,B),z?.(o,R);for(let q of E)q(o,R)}function A(W,R,B){r.uniforms.uNear.value=R.near,r.uniforms.uFar.value=R.far,e.setRenderTarget(o),e.render(W,R);let q=S?S(o,R):o.texture;r.uniforms.tDiffuse.value=q;let C=g&&!B.kuwLoop&&r.uniforms.uRadius.value===4&&r.uniforms.uMix.value>.001,j=r.uniforms.uCel.value>.001?1:0,U=C&&!f&&!j&&B.skyline!==!1,oe=U?h.line(R,o.height):o.height,re=d===2?oe:o.height,J=re<o.height;if(T.line=re/o.height,C){let ge=v.uniforms;ge.tA.value=q,ge.uStep.value.set(1/o.width,0),J?l(i,w,E0(re,3)):(e.setRenderTarget(i),e.render(w,s)),_.uniforms.tA.value=i.texture,_.uniforms.uStep.value.set(0,1/i.height),J?l(u,x,E0(re)):(e.setRenderTarget(u),e.render(x,s)),r.uniforms.tBox.value=u.texture}let Q=r.defines;(Q.FAST!==+C||Q.CEL!==j)&&(Q.FAST=+C,Q.CEL=j,r.needsUpdate=!0),e.setRenderTarget(null),oe<o.height&&!d&&(d=1,e.compileAsync(m,s).then(()=>{d=2},()=>{}));let se=U&&h.ask(R);if(!J&&!se)return e.render(a,s);let ue=e.autoClear,ae=e.getPixelRatio();e.clear(),e.autoClear=!1,se&&e.render(h.scene,s),J&&(e.setScissorTest(!0),e.setScissor(0,0,o.width,(re+.5)/ae)),e.render(a,s),J&&(e.setScissor(0,(re+.5)/ae,o.width,o.height),e.render(m,s),e.setScissorTest(!1)),e.autoClear=ue}async function D(W,R,B=null,q=[]){let C=e.getRenderTarget(),j=W.fog;try{e.setRenderTarget(o);let U=B?e.compileAsync(L(B),R,W):e.compileAsync(W,R),oe=null;try{W.fog=null,oe=q.length&&e.compileAsync(L(q),R,W)}finally{W.fog=j}let re=g&&Promise.all([w,x].map(Q=>e.compileAsync(Q,s)));e.setRenderTarget(null),r.defines.FAST=+g;let J=e.compileAsync(a,s);await Promise.all([U,oe,re,J])}finally{e.setRenderTarget(C)}}let L=W=>({traverse:R=>W.forEach(R),traverseVisible(){}});function P(W,R,B){let q=e.getRenderTarget();try{e.setRenderTarget(o),e.compile(L([W]),B,R)}finally{e.setRenderTarget(q)}}function F(W){o.samples!==W&&(o.samples=W,o.dispose())}function H(W){f!==!!W&&(f=!!W,y(),b())}return{material:r,skyline:h,resize:b,render:T,setDay:k,setOver:p,addOver:M,prepare:D,prepareOne:P,targets:()=>[{name:"painterly "+o.samples+"x",w:o.width,h:o.height,bpp:8*(o.samples+1)},{name:"kuwahara",w:i.width,h:i.height,bpp:16}],setSamples:F,setKuwaharaHalf:H,get kuwaharaHalf(){return f},get samples(){return o.samples},get target(){return o}}}function Si(e,t,n){let o=Math.max(0,Math.min(1,(n-e)/(t-e)));return o*o*(3-2*o)}function nh(e,t){let n=e?.uniforms?.uGroundBox?.value;if(!n)return 0;let o=Math.max(n.x-t.x,0,t.x-n.x-n.z),a=Math.max(n.y-t.z,0,t.z-n.y-n.w),s=Math.hypot(o,a);return s<=8?1:1-Si(8,32,s)*(1-Si(.06,.16,(t.y-.02)/s))}function ah(e,t,n,o){let a=e?.tex?.image,s=e?.uniforms?.uGroundBox?.value;if(!a?.data||!s||t.y>10||t.y<.5)return n;let{width:r,height:c,data:m}=a,h=(t.x-s.x)*r/s.z-1,d=(t.z-s.y)*c/s.w-1;if(!(h>=-.5&&d>=-.5&&h<r-1&&d<c-1))return n;let l=Math.max(0,h),f=Math.max(0,d),i=Math.floor(l),u=Math.floor(f),y=l-i,v=f-u,_=4*(i+u*r)+3,w=_+4*r,x=m[_]+(m[_+4]-m[_])*y,g=m[w]+(m[w+4]-m[w])*y,b=8-(x+(g-x)*v)*(16/255),S=Si(2.9,6.3,b)*(1-Si(5.5,10,t.y));return n+(Math.min(o?.085:.13,n)-n)*S}var Or=class e extends Ae{constructor(t,n={}){super(t),this.isReflector=!0,this.type="Reflector",this.camera=new ss;let o=this,a=n.color!==void 0?new Ut(n.color):new Ut(8355711),s=n.textureWidth||512,r=n.textureHeight||512,c=n.clipBias||0,m=n.shader||e.ReflectorShader,h=n.multisample!==void 0?n.multisample:4,d=new Dc,l=new X,f=new X,i=new X,u=new Re,y=new X(0,0,-1),v=new Je,_=new X,w=new X,x=new Je,g=new Re,b=new Re,S=this.camera,k=new vn(s,r,{samples:h,type:To}),z=new Re;this.projectionInverse=z,n.soft&&(k.texture.generateMipmaps=!0,k.texture.minFilter=pa,k.depthTexture=new is(s,r));let p=new et({name:m.name!==void 0?m.name:"unspecified",uniforms:Lc.clone(m.uniforms),fragmentShader:m.fragmentShader,vertexShader:m.vertexShader});p.uniforms.tDiffuse.value=k.texture,p.uniforms.color.value=a,p.uniforms.textureMatrix.value=g,this.material=p,this.onBeforeRender=function(E,M,T){if(o.holdAll&&!o.holdDirection||(f.setFromMatrixPosition(o.matrixWorld),i.setFromMatrixPosition(T.matrixWorld),u.extractRotation(o.matrixWorld),l.set(0,0,1),l.applyMatrix4(u),_.subVectors(f,i),_.dot(l)>0))return;if(_.reflect(l).negate(),_.add(f),u.extractRotation(T.matrixWorld),y.set(0,0,-1),y.applyMatrix4(u),y.add(i),w.subVectors(f,y),w.reflect(l).negate(),w.add(f),S.position.copy(_),o.holdAll){S.updateMatrixWorld(),g.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),g.multiply(b),g.multiply(S.matrixWorldInverse),g.multiply(o.matrixWorld);return}if(S.up.set(0,1,0),S.up.applyMatrix4(u),S.up.reflect(l),S.lookAt(w),S.far=T.far,S.updateMatrixWorld(),S.projectionMatrix.copy(T.projectionMatrix),S.projectionMatrix.elements[8]*=-1,o.margin>1){let H=S.projectionMatrix.elements,I=o.margin;H[0]/=I,H[5]/=I,H[8]/=I,H[9]/=I}{let H=S.projectionMatrix.elements,I=H[14]/(H[10]-1),W=6e4;H[10]=-(W+I)/(W-I),H[14]=-2*W*I/(W-I)}b.copy(S.projectionMatrix),g.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),g.multiply(S.projectionMatrix),g.multiply(S.matrixWorldInverse),g.multiply(o.matrixWorld),d.setFromNormalAndCoplanarPoint(l,f),d.applyMatrix4(S.matrixWorldInverse),v.set(d.normal.x,d.normal.y,d.normal.z,d.constant);let A=S.projectionMatrix;if(x.x=(Math.sign(v.x)+A.elements[8])/A.elements[0],x.y=(Math.sign(v.y)+A.elements[9])/A.elements[5],x.z=-1,x.w=(1+A.elements[10])/A.elements[14],v.multiplyScalar(2/v.dot(x)),A.elements[2]=v.x,A.elements[6]=v.y,A.elements[10]=v.z+1-c,A.elements[14]=v.w,o.holdTexture)return;z.copy(A).invert(),o.visible=!1;let D=E.getRenderTarget(),L=E.xr.enabled,P=E.shadowMap.autoUpdate;E.xr.enabled=!1,E.shadowMap.autoUpdate=!1,E.setRenderTarget(k),E.state.buffers.depth.setMask(!0),E.autoClear===!1&&E.clear(),E.render(M,S),E.xr.enabled=L,E.shadowMap.autoUpdate=P,E.setRenderTarget(D);let F=T.viewport;F!==void 0&&E.state.viewport(F),o.visible=!0},this.getRenderTarget=function(){return k},this.dispose=function(){k.dispose(),o.material.dispose()}}};Or.ReflectorShader={name:"ReflectorShader",uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null}},vertexShader:`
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

		}`};function rh(e){let t=null,n=!1,o=!1,a=!1,s=0,r=e.ANY_SAMPLES_PASSED_CONSERVATIVE;return{update(c){return c||(o=a=!1,s=0),t&&!n&&e.getQueryParameter(t,e.QUERY_RESULT_AVAILABLE)&&(a=o&&!e.getQueryParameter(t,e.QUERY_RESULT),e.deleteQuery(t),t=null),a},begin(c){t||c<s||!e.createQuery||e.isContextLost()||(t=e.createQuery(),t&&(o=n=!0,e.beginQuery(r,t),s=c+(a?75:240)))},end(){n&&(e.endQuery(r),n=!1)}}}function sh(e,t,n,o,a=!1){return e&&n>=0&&n<(t?330:a?125:o?63:32)}function ih({renderer:e,camera:t,scene:n,memoryTier:o,time:a,shadow:s,boatWaterline:r,sun:c,dev:m=[],ground:h=null,seen:d=null,mirror:{MIRROR:l,MIRROR_KEEP:f,LOD:i,knobs:u,applyBladeLod:y,skip:v=[],leaf:_=null,holdFrame:w=null,lods:x=null}}){let g=new Or(new cs(2620,72),{clipBias:0,textureWidth:512,textureHeight:512,color:16777215,soft:!0,multisample:o&&!(typeof location<"u"&&/[?&]mmsaa=4/.test(location.search))?0:4});g.margin=o?1.12:1;{let H=e.getContext();!H.getExtension("EXT_color_buffer_float")&&!H.getExtension("EXT_color_buffer_half_float")&&(g.getRenderTarget().texture.type=ha)}g.rotation.x=-Math.PI/2,g.position.set(14.5,.02,0);let b=g.material;b.uniforms.uSwell={value:new Je};let S=g.userData.swell=E1(b.uniforms.uSwell.value);b.uniforms.uTime=a,b.uniforms.uAway={value:0},Object.assign(b.uniforms,{uShMatrix:s.matrix,uShMap:s.map,uShNear:s.near,uShSize:s.size,uShOn:s.on,uShLite:s.lite}),b.uniforms.uBoatPointCount={value:0},b.uniforms.uBoatPlanes={value:Array.from({length:32},()=>new X)},b.uniforms.uBoatCenter={value:new ze},r.then(H=>{g5(H).forEach((I,W)=>b.uniforms.uBoatPlanes.value[W].set(...I)),b.uniforms.uBoatCenter.value.set(...H.center),b.uniforms.uBoatPointCount.value=H.polygon.length}).catch(H=>console.error(H));let k=g.getRenderTarget();g.userData.mirror={width:512,setSize(H){this.width=H,this.shape()},shape(){let H=o?Math.sqrt(ao.clamp(t.aspect,.4,2.5)):1,I=4*Math.round(this.width*H/4),W=4*Math.round(this.width/H/4);(I!==k.width||W!==k.height)&&k.setSize(I,W)}};let z=rh(e.getContext()),p=-1/0;Object.assign(b.uniforms,{tMirrorDepth:{value:k.depthTexture},uMirrorProjInv:{value:g.projectionInverse},uMirrorRad:{value:new ze(1,1)},uMirrorSize:{value:new ze(k.width,k.height)},uSoft:{value:new ze(.008,1)}}),b.uniforms.uSun=c;let E=Array.from({length:6},()=>new Je(0,0,0,0));b.uniforms.uRip={value:E},b.uniforms.uGlitter={value:new Je(.1,1.05,.14,.78)},Object.assign(b.uniforms,{uBoatAxis:$e.axis,uBoatHeave:$e.heave,uBoatRoll:$e.roll,uBoatPitch:$e.pitch}),b.uniforms.uCamF={value:new ze(0,-1)},b.uniforms.uVfov={value:ao.degToRad(t.fov)},b.uniforms.uCamPitch={value:0},h&&Object.assign(b.uniforms,h.uniforms,{uBedTile:ga.bed}),o&&(b.defines=Object.assign(b.defines||{},{CHEAP_WATER:""}));for(let H of m)b.defines=Object.assign(b.defines||{},{["WDEV_"+H.toUpperCase()]:""});g.updateMatrixWorld(!0),b.uniforms.uSeaWorldInverse={value:g.matrixWorld.clone().invert()},b.polygonOffset=!1,h&&(b.blending=wc,b.blendSrcAlpha=yc,b.blendDstAlpha=bc),b.vertexShader=`
    uniform mat4 uShMatrix; varying vec4 vShCoord;
    varying vec4 vWaterShadow;
    ${h?"uniform vec4 uGroundBox; uniform vec2 uShSize;":""}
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
      ${h?`



      vec2 halfGrid=.5*uGroundBox.zw, mid=uGroundBox.xy+halfGrid;
      vec2 centre=(uShMatrix*vec4(mid.x,15.,mid.y,1.)).xy;
      vec2 radius=abs(uShMatrix[0].xy)*halfGrid.x+abs(uShMatrix[2].xy)*halfGrid.y+abs(uShMatrix[1].xy)*17.;
      radius+=vec2(1.52/${(2*$t.half).toFixed(1)})+1.1/max(vec2(1.),uShSize);
      vWaterShadow=vec4(max(vec2(0.),centre-radius),min(vec2(1.),centre+radius));`:"vWaterShadow=vec4(0.,0.,1.,1.);"}
      gl_Position = projectionMatrix * viewMatrix * wp;
    }`,b.fragmentShader=`
    ${qt}
    ${h?`#define WATER_GROUND
`+Ko+df:""}
    ${su}
    ${Tf}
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
    ${M1}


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
          const float BOX = ${(2*$t.half).toFixed(1)};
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
    }`;{let H=g.onBeforeRender,I=new Tt,W=new Re,R=[],B=g.userData.mirrored={seen:!0};g.drawMirror=function(...C){if(u.noMirror)return;let j=u.mirrorHoldMode!=="texture";g.holdAll=T&&j,g.holdDirection=u.mirrorHoldMode==="direction",g.holdTexture=T&&!j,T||g.userData.mirror.shape();let U=()=>{H.apply(this,C);let Q=g.camera.projectionMatrix.elements;b.uniforms.uMirrorRad.value.set(Q[0]/2,Q[5]/2),b.uniforms.uMirrorSize.value.set(k.width,k.height)};if(T){(!g.holdAll||g.holdDirection)&&U();return}A.copy(t.matrixWorld),D.copy(t.projectionMatrix),p=performance.now(),x&&x.mirror(),l.value=1;let oe=s.lite.value;oe&&u.mirrorPlain!==!1&&(s.lite.value=2);let re=f.value;u.mirrorKeep===void 0&&(f.value=ah(h,t.position,re,o));let J=u.mirrorKeep===void 0?nh(h,t.position):0;y(t,f.value,i.value>=.5,u.lodRangeOff,!0,J),_&&_.mirror();for(let Q of v)R.push(Q.visible),Q.visible=!1;try{U()}finally{l.value=0,s.lite.value=oe,f.value=re;for(let Q=v.length-1;Q>=0;Q--)v[Q].visible=R.pop();_&&_.main(),x&&x.main(),y(t,1,i.value>=.5,u.lodRangeOff)}};let q=n.onAfterShadows;n.onAfterShadows=function(C,j,U){q&&q.apply(this,arguments),!(U!==t||!g.visible)&&(W.multiplyMatrices(U.projectionMatrix,U.matrixWorldInverse),I.setFromProjectionMatrix(W),(!g.frustumCulled||I.intersectsObject(g))&&(!d||(B.seen=d(U)))&&g.drawMirror(C,j,U))},g.onBeforeRender=function(C,j,U){U===t&&z.begin(performance.now())},g.onAfterRender=function(C,j,U){U===t&&z.end()}}g.renderOrder=1,n.add(g);let M=new X,T=!1,A=new Re,D=new Re,L=()=>u.mirrorHold!==void 0&&u.mirrorHold!==null?!!u.mirrorHold:(u.mirrorHalf!==void 0?u.mirrorHalf:o)&&!u.mirrorEveryFrame&&!!(w?w():(P++&1)===1),P=0;function F(H,I,W=!1,R=null){let B=R?Math.hypot(H.position.x-R.x,H.position.z-R.z):1/0,q=W?0:ao.smoothstep(B,3.2,6.4);I.value=g.position.y=.02+q*(kf(b.uniforms.uTime.value)-.02)+S.tick(b.uniforms.uTime.value),g.updateMatrixWorld(),b.uniforms.uSeaWorldInverse.value.copy(g.matrixWorld).invert(),H.updateWorldMatrix(!0,!1);let C=A.equals(H.matrixWorld)&&D.equals(H.projectionMatrix),j=z.update(C),U=performance.now()-p;u.mirrorHold!=null||u.mirrorEveryFrame||u.mirrorHalf===!1?T=L()&&(u.mirrorHold!=null||C):T=sh(C,j,U,o,L()),!(T&&u.mirrorHoldMode!=="texture")&&(H.getWorldDirection(M),g.material.uniforms.uCamPitch.value=Math.min(Math.max(-M.y,0),1),g.material.uniforms.uVfov.value=ao.degToRad(H.fov),M.y=0,M.lengthSq()>1e-6&&(M.normalize(),g.material.uniforms.uCamF.value.set(M.x,M.z)))}return{mesh:g,updateCamera:F,ripples:E,swell:S}}function g5({polygon:e,center:t}){return e.map(([n,o],a)=>{let[s,r]=e[(a+1)%e.length],c=Math.hypot(s-n,r-o);if(!c)return[0,0,1];let m=(r-o)/c,h=(n-s)/c;return[m,h,m*(n-t[0])+h*(o-t[1])]})}var _i=.008333333333333333,M0=e=>{let t=Math.sin(e*127.1+37.7)*43758.5453;return t-Math.floor(t)};function lh(e,t,n,o){return{d:[0,0],v:[0,0],a:[0,0],w:2*Math.PI*e,damping:t,drag:n,stiffening:o}}function fh(){return{remainder:0,trunk:lh(.29,.38,.45,1.8),branches:Array.from({length:6},(e,t)=>lh(.56*(.53+.3*M0(t)),.6+.12*M0(t+9),.3136*(.95+.35*M0(t+3)),2.2))}}function ch(e,t,n,o){let a=Math.hypot(...t),s=e.drag*a/(1+a*a/36),r=e.w*e.w*(1+e.stiffening*(e.d[0]**2+e.d[1]**2));for(let c=0;c<2;c++)e.a[c]=s*t[c]-r*e.d[c]-2*e.damping*e.w*e.v[c]-.24*(n?.[c]||0),e.v[c]+=e.a[c]*o,e.d[c]+=e.v[c]*o}function uh(e,t,n,o){if(!(!Number.isFinite(t)||t<=0))for(e.remainder+=Math.min(t,.1);e.remainder+1e-10>=_i;)ch(e.trunk,n,null,_i),e.branches.forEach((a,s)=>ch(a,o[s],e.trunk.a,_i)),e.remainder-=_i}var Cr={centers:[[28.627,9.169,-3.422],[29.807,11.739,-3.172],[30.407,10.414,-3.072],[32.167,10.289,-3.572],[31.942,8.319,-2.247],[33.517,13.904,-2.997]],radii:[[2.328,1.654,2.207],[2.25,1.576,1.722],[1.911,1.843,3.371],[1.484,2.013,2.255],[2.527,1.159,1.746],[2.047,2.124,1.406]],right:[1,0,0],depth:[0,0,1]};function dh({wind:e,collide:t}){let n={base:3,height:17,cx:24,cz:3,tmp:new ze,bbox:null,dynamics:fh(),uTrunk:{value:new ze},uBranch:{value:Array.from({length:6},()=>new ze)},uBase:{value:3},uHeight:{value:17},uFlutter:{value:0},uCentre:{value:new ze},uWidth:{value:12},init(r){this.bbox?this.bbox.union(r):this.bbox=r.clone(),r=this.bbox,this.base=r.min.y,this.height=r.max.y-r.min.y,this.cx=(r.min.x+r.max.x)/2,this.cz=(r.min.z+r.max.z)/2,this.uBase.value=this.base,this.uHeight.value=this.height,this.uCentre.value.set(this.cx,this.cz),this.uWidth.value=Math.max(r.max.x-r.min.x,r.max.z-r.min.z),t.trunk&&(t.trunk.top=this.base+.55*this.height)},step(r){let c=e();c.at(this.cx,this.base+this.height*.78,this.cz,this.tmp);let m=this.tmp.toArray();this.uFlutter.value=this.tmp.length();let h=Array.from({length:6},(d,l)=>{let f=l*2.39996323;return c.at(this.cx+Math.cos(f)*this.uWidth.value*.3,this.base+this.height*(.42+l*.095),this.cz+Math.sin(f)*this.uWidth.value*.3,this.tmp),this.tmp.toArray()});uh(this.dynamics,r,m,h),this.uTrunk.value.fromArray(this.dynamics.trunk.d),this.uBranch.value.forEach((d,l)=>d.fromArray(this.dynamics.branches[l].d))}},o={centers:{value:Cr.centers.map(r=>new X(r[0],r[1],r[2]))},radii:{value:Cr.radii.map(r=>new X(...r))},right:{value:new X(...Cr.right)},depth:{value:new X(...Cr.depth)}};return{Tree:n,TREE_VOLUME:o,BARK_DECL:`attribute float _girth; attribute vec3 _grain; varying float vGirth;
#define WOOD_REST (_girth > 0. ? _grain : position)
`,BARK_GIRTH:`
 vGirth = _girth > 0. ? _girth : 1.;
`}}function mh({scene:e,oilSun:t,plasterLive:n,visibleSunOn:o,shadow:a,knobs:s}){let r=new On,c={base:new X(-.84,-.242,-.485).normalize(),light:null,t:.5};{let f=new Gc("#ffedd2",.55);f.castShadow=!0,f.shadow.mapSize.set(4096,4096);let i=f.shadow.camera;i.left=-$t.half,i.right=$t.half,i.top=$t.half,i.bottom=-$t.half,i.near=$t.near,i.far=$t.far,f.shadow.bias=-8e-5,f.shadow.normalBias=.055;let u=new va;u.position.set(8,2,0),r.add(u),f.target=u,r.add(f),r.add(new qc("#f4f2e8","#aeb492",.45)),c.light=f,m(.5)}function m(f){c.t=f;let i=(f-.5)*Math.PI*.85,u=c.base.clone().applyAxisAngle(new X(0,1,0),i);t.value.copy(u).negate(),c.light.position.copy(u.multiplyScalar(-420)).add(c.light.target.position)}function h(f){n.value=f?1:0,o.value=f?1:0,f?e.add(r):e.remove(r)}function d(){if(!c.light)return;let f=s.shadow||4096;if(f!==c.light.shadow.mapSize.x){c.light.shadow.mapSize.set(f,f),c.light.shadow.map&&(c.light.shadow.map.dispose(),c.light.shadow.map=null);let i=4096/f;c.light.shadow.bias=-8e-5*i,c.light.shadow.normalBias=.055*i}}function l(){c.light&&(c.light.shadow.map&&(a.map.value=c.light.shadow.map.texture,a.matrix.value.copy(c.light.shadow.matrix),a.size.value.copy(c.light.shadow.mapSize)),a.on.value=r.parent===e&&c.light.shadow.map?a.strength??1:0)}return{SUN:c,sunRig:r,placeSun:m,setLiveLight:h,updateShadowMapSize:d,updateShadowUniforms:l}}var y5=18/36;function Ei(e){return 2*Math.atan(y5/Math.min(Math.max(e,1),2.4))*180/Math.PI}console.assert(Math.abs(Ei(2.4)-23.5366)<.001,"heroFov(2.4) must be the hero lens, 36 mm on 36 mm at 2.4:1");var ph=-.135;function b5(e){let t=Math.min(Math.max((e-2.4)/1.1555555555555554,0),1),n=Math.min(Math.max((e-1)/.6,0),1);return(ph+t*(-.2068-ph))*n}var S5=.122;function hh({canvas:e}){let t=new ss(Ei(innerWidth/innerHeight),innerWidth/innerHeight,1.5,6e3),n={shift:S5,hold:1};function o(){t.setViewOffset(innerWidth,innerHeight,b5(innerWidth/innerHeight)*innerWidth*n.hold,-n.shift*innerHeight*n.hold,innerWidth,innerHeight)}o();let a=new X(3,4.45,120),s=new X(8,4.45,0);t.position.copy(a);let r=null,c=null,m={target:s.clone(),update(){r?.update()},getDistance:()=>t.position.distanceTo(m.target)};e.style.touchAction="none";let h=()=>c||=import("./OrbitControls-APQDVT7K.js").then(({OrbitControls:w})=>{let x=new w(t,e);x.target=m.target,x.enableDamping=!0,x.dampingFactor=.06,x.minDistance=6,x.maxDistance=320,x.maxPolarAngle=Math.PI*.495,x.enabled=!d.on,r=x}),d=null,l=()=>{};function f(w){d=w.FLY,l=()=>w.syncFromCamera()}function i(w,x,g,b,S,k){return t.position.set(w,x,g),t.lookAt(b,S,k),l(),{eye:t.position.toArray(),yaw:d.yaw,pitch:d.pitch}}function u(w){if(d.on=w==="fly",d.on)m.update(),l(),r&&(r.enabled=!1);else{let g=new X;t.getWorldDirection(g),m.target.copy(t.position).addScaledVector(g,60),t.rotation.z=0,t.fov=d.fov0,o(),r?(r.enabled=!0,r.update()):h().catch(b=>{c=null,console.error("the orbit camera did not load",b)})}let x=document.getElementById("c-cam");x&&x.value!==w&&(x.value=w)}function y(){r&&(r.enabled=!1),t.position.copy(a),m.target.copy(s),t.up.set(0,1,0),t.lookAt(s),t.rotation.z=0,t.aspect=innerWidth/innerHeight,t.fov=d.fov0=Ei(t.aspect),o(),t.updateProjectionMatrix(),d.on=!0,l();let w=document.getElementById("c-cam");w&&(w.value="fly")}let v=1.33;function _(){y(),t.position.lerpVectors(s,a,v),m.target.copy(s)}return{camera:t,controls:m,heroFov:Ei,HORIZON:n,applyHorizon:o,HERO_POS:a,HERO_TARGET:s,DEFAULT_PULLBACK:v,LOOKAT:i,setCamMode:u,restoreHero:y,restoreDefault:_,bindFly:f}}var Mi=.125,_5=.1,k0=[.1,.26],ta=14;function E5(e,t){let n=e.attributes.position,o=new X,a=new Uint8Array(n.count);for(let s=0;s<n.count;s++)o.fromBufferAttribute(n,s).applyMatrix4(t),a[s]=rf.some(([r,c,m,h,d])=>Math.hypot(o.x-r-m*(o.y-d),o.z-c-h*(o.y-d))<.125)?1:0;return s=>{let r=s.array,c=[];for(let m=0;m<r.length;m+=3)a[r[m]]&&a[r[m+1]]&&a[r[m+2]]&&c.push(r[m],r[m+1],r[m+2]);return new be(new r.constructor(c),1)}}function vh(e){let t,n=new Promise(a=>{t=a}),o={mesh:null,pending:null,worker:null,sim:null,inFlight:!1,clock:0,shown:0,asked:0,newest:0,fresh:!0,pace:1,late:Mi,states:new Array(ta).fill(null),beats:new Float64Array(ta),back:[],eye:null,who:[0,0,0,0,0],start(){if(o.begun)return;if(o.begun=!0,!e.url||typeof Worker>"u")return void o.onPage();let a;try{a=new Worker(e.url,{type:"module"})}catch(s){return console.warn("no cloth worker, solving on the page",s),void o.onPage()}a.onmessage=({data:s})=>{s.type==="ready"?t(s):o.known(s.beat,new Float32Array(s.data))},a.onerror=s=>{console.warn("the cloth worker failed, solving on the page",s.message||s),o.worker=null,o.inFlight=!1,o.onPage()},a.postMessage({type:"init",dir:e.dir,top:e.top}),o.worker=a},async onPage(){let{createBeats:a}=await dt(()=>import("./cloth-sim-OCZKHA73.js"),"the washing");o.clock=o.shown=o.asked=o.newest=0,o.states.fill(null),o.sim=a(e,(s,r)=>o.known(s,r)),t(o.sim.sim.shape())},async prepare(a){o.start();let s=await n;return a.updateWorldMatrix(!0,!1),o.hang(a,s)},hang(a,{near:s,far:r,farther:c,lies:m,sewn:h,first:d}){let l=new Ue,f=d.length/nf,i=new Float32Array(f*3),u=new Float32Array(f*3);l.setAttribute("position",new be(i,3)),l.setAttribute("normal",new be(u,3)),l.setAttribute("aCloth",new be(m,4)),l.setAttribute("aSewn",new be(h,4)),l.setIndex(new be(s,1)),l.boundingSphere=new uo(new X(ct.mid[0],Fn(0)-.5,ct.mid[1]),3.7);let y=o.mesh=new Ae(l,a.material);return y.name="The washing",y.userData={keepPainted:!0,shadowDynamic:!0,dynamic:!0,lod:{near:l.index,far:new be(r,1),sun:new be(c,1),on:"near"}},o.levels=[{error:.0045,from:20,index:y.userData.lod.far}],o.count=f,o.first=d,o.show(d),o.posts=E5(a.geometry,a.matrixWorld),a.geometry.index&&a.geometry.setIndex(o.posts(a.geometry.index)),y},show(a){let s=o.mesh.geometry.attributes.position,r=o.mesh.geometry.attributes.normal,c=s.array,m=r.array;for(let h=0,d=0;d<c.length;h+=6,d+=3)c[d]=a[h],c[d+1]=a[h+1],c[d+2]=a[h+2],m[d]=a[h+3],m[d+1]=a[h+4],m[d+2]=a[h+5];s.needsUpdate=r.needsUpdate=!0},known(a,s){let r=Math.floor(o.shown/Cn)-1;for(let c=0;c<ta;c++)o.states[c]&&(o.beats[c]<r||c===a%ta)&&(o.back.push(o.states[c].buffer),o.states[c]=null);o.states[a%ta]=s,o.beats[a%ta]=a,o.newest=a,a>=o.asked&&(o.inFlight=!1)},at(a){return a>0?o.states[a%ta]:o.first},passer(a){let s=o.who,r=o.eye;if(!r||!(a>0))return;let c=r.x-ct.mid[0],m=r.z-ct.mid[1],h=Math.max(0,Math.abs(c*ct.along[0]+m*ct.along[1])-2.6),d=Math.hypot(h,c*ct.across[0]+m*ct.across[1]),l=r.y>Fn(0)+1.2?0:Math.min(1,Math.max(0,(2.4-d)/.9)),f=Math.min(1,a*6),i=s[4]>.01?(r.x-s[0])/a:0,u=s[4]>.01?(r.z-s[1])/a:0,y=Math.max(1,Math.hypot(i,u)/2.2);s[2]+=(i/y-s[2])*f,s[3]+=(u/y-s[3])*f,s[0]=r.x,s[1]=r.z,s[4]+=(l-s[4])*f,s[4]<.002&&(s[4]=0)},step(a){if(!o.mesh||!(o.worker||o.sim))return;a=Math.min(a,_5),o.passer(a);let s=!!o.seen&&!o.seen();if(s&&o.clock>8){o.fresh=!0;return}let r=(k0[1]-(o.clock-o.newest*Cn))/(k0[1]-k0[0]);o.pace+=((r>1?1:r<0?0:r)-o.pace)*Math.min(1,a*4),o.pace>.995&&(o.pace=1),a*=o.pace,o.clock+=a;let c=Math.floor(o.clock/Cn+1e-6);if(!o.inFlight&&c>o.asked){let[M,T]=e.state(),A=o.who,D=o.back;o.back=[],o.asked=Math.min(c,o.asked+3),o.inFlight=!0;let L={type:"beat",to:o.asked,now:o.clock,U:M,adv:T,who:[A[0]+A[2]*o.late,A[1]+A[3]*o.late,A[2],A[3],A[4]],back:D,fresh:o.fresh};o.fresh=!1,o.worker?o.worker.postMessage(L,D):o.sim.ask(L)}let m=(o.newest-1)*Cn,h=o.clock-m;h>o.late?o.late=Math.min(h+.012,.34):o.late+=(Mi-o.late)*a*.04,o.late-Mi<5e-4&&(o.late=Mi);let d=o.clock-o.late-o.shown-a;if(o.shown=Math.max(o.shown,Math.min(m,Math.abs(d)<1e-4?o.clock-o.late:o.shown+a*(1+Math.max(-.35,Math.min(.2,d*2))))),s||!(o.shown>0))return;let l=Math.min(Math.floor(o.shown/Cn+1e-9),o.newest-2),f=o.shown/Cn-l,i=o.at(l-1),u=o.at(l),y=o.at(l+1),v=o.at(l+2);if(!i||!u||!y||!v)return;let _=f*f,w=_*f,x=-.5*w+_-.5*f,g=1.5*w-2.5*_+1,b=-1.5*w+2*_+.5*f,S=.5*w-.5*_,k=o.mesh.geometry.attributes.position,z=o.mesh.geometry.attributes.normal,p=k.array,E=z.array;for(let M=0,T=0;T<p.length;M+=6,T+=3)p[T]=i[M]*x+u[M]*g+y[M]*b+v[M]*S,p[T+1]=i[M+1]*x+u[M+1]*g+y[M+1]*b+v[M+1]*S,p[T+2]=i[M+2]*x+u[M+2]*g+y[M+2]*b+v[M+2]*S,E[T]=u[M+3]+(y[M+3]-u[M+3])*f,E[T+1]=u[M+4]+(y[M+4]-u[M+4])*f,E[T+2]=u[M+5]+(y[M+5]-u[M+5])*f;k.needsUpdate=z.needsUpdate=!0}};return o}function xh({islandTop:e,clothWorkerUrl:t,syncCloth:n,field:o=[160,80]}){let a={t:{value:0},on:!0,spd:{value:1.8},gust:{value:new X(.9207,.3903,0)}},s=e;function r(x,g){let b=Math.sin(x*127.1+g*311.7)*43758.5453;return b-Math.floor(b)}let c=new Float64Array(256*6).fill(NaN);function m(x,g,b){c[x]=g,c[x+1]=b,c[x+2]=r(g,b),c[x+3]=r(g+1,b),c[x+4]=r(g,b+1),c[x+5]=r(g+1,b+1)}function h(x,g){let b=((g&15)*16+(x&15))*6;return(c[b]!==x||c[b+1]!==g)&&m(b,x,g),b+2}function d(x,g){let b=Math.floor(x),S=Math.floor(g),k=x-b,z=g-S;k=k*k*(3-2*k),z=z*z*(3-2*z);let p=h(b,S),E=c[p],M=c[p+1],T=c[p+2],A=c[p+3];return(E*(1-k)+M*k)*(1-z)+(T*(1-k)+A*k)*z}let l=new Float64Array(8),f=(x,g)=>{l[x]=c[g],l[x+1]=c[g+1],l[x+2]=c[g+2],l[x+3]=c[g+3]},i=sr.toHalfFloat;function u(){let x=0,g=0;for(;x===0;)x=Math.random();for(;g===0;)g=Math.random();return Math.sqrt(-2*Math.log(x))*Math.cos(2*Math.PI*g)}let y={x:NaN,y:NaN,z:NaN},v={dir:new ze(.92,.39).normalize(),mean:1.8,U:1.8,adv:0,step(x){let b=.42*Math.sqrt(Math.max(this.mean,.3)/3);this.U+=.18*(this.mean-this.U)*x+b*Math.sqrt(x)*u(),this.U=Math.max(0,Math.min(this.U,this.mean*1.6+.5)),this.adv+=this.U*.85*x,a.spd.value=this.U,a.gust.value.set(this.dir.x,this.dir.y,this.adv*1.7)},at(x,g,b,S){return y.x=x,y.y=g,y.z=b,this.atPoint(y,S)},atPoint({x,y:g,z:b},S){let k=this.dir,z=x*k.x+b*k.y-this.adv,p=-x*k.y+b*k.x,E=d(z*.04,p*.1),M=d(z*.17+7.3,p*.24-3.1),T=.45+1*E+.35*(M-.5),A=.55+.45*Math.min(Math.max((g-s+.4)/5,0),1),D=this.U*T*A,L=(M-.5)*.45,P=Math.cos(L),F=Math.sin(L);return S.x=D*(k.x*P-k.y*F),S.y=D*(k.x*F+k.y*P),S}},_={W:o[0],H:o[1],box:null,tex:null,d:null,v:null,w0:null,uMin:{value:new ze},uSize:{value:new ze(1,1)},uTex:{value:null},uLean:{value:10},uFlut:{value:.03},init(x){this.box=x;let g=this.W*this.H;this.d=new Float32Array(g*2),this.v=new Float32Array(g*2),this.w0=new Float32Array(g);for(let b=0;b<this.H;b++)for(let S=0;S<this.W;S++)this.w0[b*this.W+S]=2*Math.PI*(1.15+.09*(d(S*.11,b*.13)-.5));this.data=new Uint16Array(g*4),this.tex=new Lo(this.data,this.W,this.H,Vo,To),this.tex.minFilter=this.tex.magFilter=Yt,this.tex.wrapS=this.tex.wrapT=os,this.tex.needsUpdate=!0,this.uTex.value=this.tex,this.uMin.value.set(x.min.x,x.min.z),this.uSize.value.set(x.max.x-x.min.x,x.max.z-x.min.z)},step(x){if(!this.box)return;let{W:g,H:b,d:S,v:k,w0:z,data:p}=this,E=this.uSize.value.x/g,M=this.uSize.value.y/b,T=this.uMin.value.x,A=this.uMin.value.y,D=.38,L=.7,P=.16,F=3,H=v.dir.x,I=v.dir.y,W=v.adv,R=v.U,B=.55+.45*Math.min(Math.max((s+.4-s+.4)/5,0),1),q=.35,C=(1-q)*1.05*v.mean*v.mean*B*B,j=L*C*H,U=L*C*I,oe=L*q,re=NaN,J=NaN,Q=NaN,se=NaN;for(let ue=0;ue<b;ue++){let ae=A+(ue+.5)*M,ge=ae*I,Z=ae*H;for(let ee=0;ee<g;ee++){let V=ue*g+ee,O=V*2,Y=T+(ee+.5)*E,fe=Y*H+ge-W,ie=-Y*I+Z,ne=fe*.04,K=ie*.1,te=Math.floor(ne),le=Math.floor(K);ne-=te,K-=le,ne=ne*ne*(3-2*ne),K=K*K*(3-2*K),(te!==re||le!==J)&&(re=te,J=le,f(0,h(te,le)));let Se=(l[0]*(1-ne)+l[1]*ne)*(1-K)+(l[2]*(1-ne)+l[3]*ne)*K;ne=fe*.17+7.3,K=ie*.24-3.1,te=Math.floor(ne),le=Math.floor(K),ne-=te,K-=le,ne=ne*ne*(3-2*ne),K=K*K*(3-2*K),(te!==Q||le!==se)&&(Q=te,se=le,f(4,h(te,le)));let we=(l[4]*(1-ne)+l[5]*ne)*(1-K)+(l[6]*(1-ne)+l[7]*ne)*K,Ee=R*(.45+1*Se+.35*(we-.5))*B,_e=(we-.5)*.45,Te=Math.cos(_e),ye=Math.sin(_e),De=Ee*(H*Te-I*ye),Qe=Ee*(H*ye+I*Te),Ge=Math.sqrt(De*De+Qe*Qe),Ke=z[V],Ot=ee>0?O-2:O,Ht=ee<g-1?O+2:O,Bt=ue>0?O-2*g:O,Go=ue<b-1?O+2*g:O,hn=S[Ot]+S[Ht]+S[Bt]+S[Go]-4*S[O],Wn=S[Ot+1]+S[Ht+1]+S[Bt+1]+S[Go+1]-4*S[O+1],ko=j+oe*Ge*De-Ke*Ke*S[O]-2*D*Ke*k[O]+F*hn,ua=U+oe*Ge*Qe-Ke*Ke*S[O+1]-2*D*Ke*k[O+1]+F*Wn;k[O]+=ko*x,k[O+1]+=ua*x,S[O]+=k[O]*x,S[O+1]+=k[O+1]*x;let Uo=Math.sqrt(S[O]*S[O]+S[O+1]*S[O+1]);Uo>P&&(S[O]*=P/Uo,S[O+1]*=P/Uo),p[V*4]=i(S[O]),p[V*4+1]=i(S[O+1]),p[V*4+2]=i(Ge)}}this.tex.needsUpdate=!0}},w=vh({url:n?null:t,dir:v.dir.toArray(),top:s,state:()=>[v.U,v.adv]});return{WIND:a,Wind:v,Grass:_,Cloth:w}}function gh({onReport:e,onEnd:t}){let n=document.getElementById("loading"),o=n&&n.querySelector(".fill"),a=n&&n.querySelector(".pct"),s=-1,r=0,c=0,m=0,h="loading",d=i=>{if(!Number.isFinite(i))return;r=Math.max(r,Math.min(1,i));let u=r===1?100:Math.min(99,Math.round(r*100));u!==s&&(s=u,n?.report?.(u),o&&(o.style.transform="scaleX("+u/100+")"),a&&(a.textContent=u+"%"),n&&n.setAttribute("aria-valuenow",String(u)))},l=i=>{Number.isFinite(i)&&(c=Math.max(c,i),d(c))},f=i=>{clearInterval(m),m=setInterval(()=>{if(r>=i-5e-4){clearInterval(m);return}d(Math.max(c,r+(i-r)*.08))},120)};return d(.02),e(i=>{if(i.type==="progress"&&i.total)l(.02+.43*Math.min(1,i.loaded/i.total));else if(i.type==="stage"){let u={decoding:[.45,.6],building:[.6,.76],expanding:[.78,.803],warming:[.76,.99]}[i.stage];u&&typeof i.frac=="number"?(clearInterval(m),l(u[0]+(u[1]-u[0])*Math.min(1,i.frac))):u&&(l(u[0]),f(i.stage==="warming"?.855:u[1]))}else i.type==="ready"&&(clearInterval(m),l(1))}),addEventListener("message",i=>{i.origin!==location.origin||i.source!==window.parent||!i.data||h==="done"||i.data.isola==="progress"&&typeof i.data.f=="number"&&l(Math.min(.99,i.data.f))}),{ready(){h!=="done"&&(h="done",clearInterval(m),t())},get state(){return h}}}var wh=e=>(e=Math.min(1,Math.max(0,e)),e*e*(3-2*e)),z0=e=>Math.atan2(Math.sin(e),Math.cos(e)),M5=1.9;function yh({camera:e,canvas:t,FLY:n,moving:o,groundY:a,trunk:s,onChange:r,enabled:c,lens:m=()=>{}}){let h={up:1.2,ahead:.1,lean:.46,dip:.2,nod:.09,wide:{fov:48,pitch:-.035},tall:{fov:64,pitch:-.02},open:40.2,near:.12,down:-1.15,high:.75},d=(Z=innerWidth/innerHeight)=>{let ee=wh((Z-.5)/1.1),V=h.tall,O=h.wide,Y=V.fov+(O.fov-V.fov)*ee,fe=2*Math.atan(Math.tan(h.open*Math.PI/180)/Z)*180/Math.PI;return{fov:Math.min(Y,Math.max(32,fe)),pitch:V.pitch+(O.pitch-V.pitch)*ee}},l=0,f=null,i=()=>f?f.lens(innerWidth/innerHeight):d(),u=Z=>{Z===l&&!Z||(l=Z,m(Z,i().fov,h.near))},y=null,v=[],_="free",w=null,x=new Vc,g=new ze;function b(Z){Z.updateWorldMatrix(!0,!1);let ee=Z.geometry;ee.boundingBox||ee.computeBoundingBox();let V=ee.boundingBox.clone(),O=ee.attributes.position,Y=-1/0,fe=new X,ie=(V.max.x-V.min.x)*.2,ne=(V.min.z+V.max.z)/2;if(O&&O.array)for(let Se=0;Se<O.count;Se++)fe.fromBufferAttribute(O,Se),Math.abs(fe.x)<ie&&fe.z>ne&&fe.y>Y&&(Y=fe.y);Number.isFinite(Y)||(Y=V.min.y+(V.max.y-V.min.y)*.4);let K=Z.matrixWorld.clone(),te=new X(0,Y,ne+(V.max.z-ne)*.15).applyMatrix4(K),le=new X().setFromMatrixColumn(K,2);le.y=0,le.normalize(),y={mat:K,inv:K.clone().invert(),bb:V,seat:te,fwd:le}}function S(Z,ee=0){Z.updateWorldMatrix(!0,!1);let V=Z.geometry;V.boundingBox||V.computeBoundingBox();let O=V.boundingBox.clone();ee&&O.expandByScalar(-ee),v.push({inv:Z.matrixWorld.clone().invert(),bb:O})}let k=new X,z=new X,p=new Ye,E=new Tc,M=new X;function T(Z,ee,V,O,Y){if(k.copy(V.origin).applyMatrix4(Z),z.copy(V.direction).transformDirection(Z),p.copy(ee),O){let fe=new X().setFromMatrixColumn(Y,0).length(),ie=new X().setFromMatrixColumn(Y,1).length(),ne=new X().setFromMatrixColumn(Y,2).length();p.min.x-=O/fe,p.max.x+=O/fe,p.min.y-=O/ie,p.max.y+=O/ie,p.min.z-=O/ne,p.max.z+=O/ne}return E.set(k,z),E.intersectBox(p,M)?M.applyMatrix4(Z.clone().invert()).distanceTo(V.origin):1/0}function A(Z,ee,V){if(!y||!c())return!1;let O=t.getBoundingClientRect();g.set((Z-O.left)/O.width*2-1,-((ee-O.top)/O.height)*2+1),e.updateMatrixWorld(),x.setFromCamera(g,e);let Y=x.ray,fe=y.seat.distanceTo(Y.origin),ie=O.height/2/Math.tan(e.fov*Math.PI/360),ne=Math.max(.05,(V?14:4)*fe/ie),K=T(y.inv,y.bb,Y,ne,y.mat);if(!Number.isFinite(K))return!1;for(let te of v)if(T(te.inv,te.bb,Y,0,null)<K-.3)return!1;if(s()){let te=s(),le=Y.origin.x-te.x,Se=Y.origin.z-te.z,we=Y.direction.x,Ee=Y.direction.z,_e=we*we+Ee*Ee,Te=2*(le*we+Se*Ee),ye=le*le+Se*Se-.6*.6,De=Te*Te-4*_e*ye;if(_e>1e-9&&De>0){let Qe=(-Te-Math.sqrt(De))/(2*_e);if(Qe>0&&Qe<K-.3&&Y.origin.y+Y.direction.y*Qe<te.top)return!1}}return!0}let D=(Z,ee,V,O=new X)=>O.set(y.seat.x+y.fwd.x*V-y.fwd.z*Z,y.seat.y+ee,y.seat.z+y.fwd.z*V+y.fwd.x*Z),L=()=>Math.atan2(-y.fwd.x,-y.fwd.z);function P(Z,ee,V=new X){D(0,h.up+Math.sin(ee)*h.nod,h.ahead,V);let O=h.lean+h.dip*wh((-ee-.15)/.75);return V.x+=Math.sin(Z)*O,V.z+=Math.cos(Z)*O,V}let F=()=>{let Z=L(),{pitch:ee}=d();return{pos:P(Z,ee),yaw:Z,pitch:ee}};function H(){let Z=new X;y.mat.decompose(new X,new ht,Z);let ee=y.seat.clone().applyMatrix4(y.inv),V=D(0,0,(y.bb.max.z-ee.z)*Z.z+M5+.35),O=s();if(O){let Y=V.x-O.x,fe=V.z-O.z,ie=Math.hypot(Y,fe);if(ie<O.r+.2){let ne=(O.r+.2)/Math.max(ie,.001);V.x=O.x+Y*ne,V.z=O.z+fe*ne}}return V.y=Math.max(1.2,a(V.x,V.z)+1.8),{pos:V,yaw:n.yaw,pitch:Math.max(-.1,Math.min(.2,n.pitch))}}let I=Z=>(Z=Math.pow(Z,.85),Z*Z*Z*(Z*(6*Z-15)+10));function W(Z){let ee=0;for(let ne=1;ne<Z.length;ne++)ee+=Math.hypot(Z[ne].x-Z[ne-1].x,Z[ne].z-Z[ne-1].z);let V=Math.min(600,Math.max(8,Math.ceil(ee/.08))),O=ee/V,Y=[Z[0]],fe=1,ie=0;for(let ne=1;ne<V;ne++){let K=Z[fe-1],te=Z[fe],le=Math.hypot(te.x-K.x,te.z-K.z);for(;ne*O-ie>le&&fe<Z.length-1;)ie+=le,fe++,K=te,te=Z[fe],le=Math.hypot(te.x-K.x,te.z-K.z);let Se=(ne*O-ie)/(le||1);Y.push({x:K.x+(te.x-K.x)*Se,z:K.z+(te.z-K.z)*Se})}if(Y.push(Z.at(-1)),Z.length>2)for(let ne=Math.ceil(2*(.4/O)**2)+6;ne--;){let K=Y[0];for(let te=1;te<V;te++){let le=Y[te];Y[te]={x:le.x*.5+(K.x+Y[te+1].x)*.25,z:le.z*.5+(K.z+Y[te+1].z)*.25},K=le}}return{p:Y,L:ee}}let R=.8,B=new X;function q(Z,ee,V,O,Y=z0(ee.yaw-n.yaw)){let fe=(O==="seated"?n.vel:B).clone().setY(0).clampLength(0,3);B.set(0,0,0),w={lens:l,T:V,from:{y:e.position.y,yaw:n.yaw,pitch:n.pitch},turn:Y,end:ee,way:V?W([{x:e.position.x,z:e.position.z},...Z,{x:ee.pos.x,z:ee.pos.z}]):null,coast:fe,t:0,next:O}}function C(Z){let ee=Z.x-y.seat.x,V=Z.z-y.seat.z,O=y.fwd,Y=-ee*O.z+V*O.x,fe=ee*O.x+V*O.z,ie=s(),ne=Y<0?-1:1,K=[];if(fe<.9&&!(Math.abs(Y)<1.2&&fe>.2)){if(ie){let te=D(ne*2.1,0,-.3),le=te.x-Z.x,Se=te.z-Z.z,we=Math.min(1,Math.max(0,((ie.x-Z.x)*le+(ie.z-Z.z)*Se)/(le*le+Se*Se||1)));Math.hypot(Z.x+le*we-ie.x,Z.z+Se*we-ie.z)<1.1&&(ne=-ne)}(Math.abs(Y)<1.6||fe<-.6)&&K.push(D(ne*2.15,0,-.3)),K.push(D(ne*1.35,0,.95))}else fe>1.1&&K.push(D(Math.max(-.5,Math.min(.5,Y)),0,.9));return{list:K,way:ne}}function j(){let{list:Z,way:ee}=C(e.position),V=F(),O=z0(V.yaw-n.yaw);Math.abs(O)>2.6&&O*ee>0&&(O-=ee*2*Math.PI);let Y=0,fe=e.position;for(let ie of[...Z,V.pos])Y+=Math.hypot(ie.x-fe.x,ie.z-fe.z),fe=ie;q(Z,V,Math.min(7.2,Math.max(2.9,1.6+.85*Math.pow(Y,.62),2.2+.75*Math.abs(O))),"seated",O)}function U(Z,ee=null){if(!(!(y||ee)||_==="in"||_==="seated")){if(f=ee,_="in",r(!0),f){let V=f.pose(innerWidth/innerHeight),O=z0(V.yaw-n.yaw);q([],V,Z?0:f.lasts(e.position.distanceTo(V.pos),Math.abs(O)),"seated",O),Z&&re(0);return}Z?(q([],F(),0,"seated"),re(0)):j()}}function oe(){if(_!=="seated"&&_!=="in")return;if(f){q([],f.out(n),f.up,"free"),_="out",r(!1);return}let Z=_==="seated"||e.position.distanceTo(y.seat)<1.6,ee=H(),V=Z?[]:C(e.position).list;q(V,ee,Z?1.7:2.2,"free"),_="out",r(!1)}function re(Z){if(_!=="free"){if((_==="seated"||_==="in")&&o()&&oe(),n.vel.set(0,0,0),w){let ee=w;ee.t=Math.min(ee.T,ee.t+Z);let V=ee.T>0?ee.t/ee.T:1,O=I(V),{from:Y,end:fe}=ee;if(V<1){let{p:ie}=ee.way,ne=ee.t<R?ee.t*(1-ee.t/R)**3:0,K=O*(ie.length-1),te=Math.min(ie.length-2,Math.floor(K)),le=K-te;B.copy(e.position),e.position.set(ie[te].x+(ie[te+1].x-ie[te].x)*le+ee.coast.x*ne,Y.y+(fe.pos.y-Y.y)*O,ie[te].z+(ie[te+1].z-ie[te].z)*le+ee.coast.z*ne),Z>0&&B.subVectors(e.position,B).divideScalar(Z),n.yaw=Y.yaw+ee.turn*O,n.pitch=Y.pitch+(fe.pitch-Y.pitch)*O}else e.position.copy(fe.pos),n.yaw=Y.yaw+ee.turn,n.pitch=fe.pitch,B.set(0,0,0);n.lookX=n.lookY=0,u(ee.lens+((ee.next==="seated"?1:0)-ee.lens)*O),e.rotation.set(n.pitch,n.yaw,0,"YXZ"),ee.t>=ee.T&&(_=ee.next,w=null,f&&(_==="free"?f=null:f.settle()));return}_==="seated"&&(u(1),f?f.keep(n,Z,e.position):(n.pitch=Math.max(h.down,Math.min(h.high,n.pitch)),P(n.yaw,n.pitch,e.position)),e.rotation.set(n.pitch,n.yaw,0,"YXZ"))}}let J=null,Q=null,se=0,ue=0,ae=!1;t.addEventListener("pointerdown",Z=>{Z.isPrimary&&Z.button===0&&(Q={id:Z.pointerId,x:Z.clientX,y:Z.clientY,t:performance.now()})}),addEventListener("pointerup",Z=>{let ee=Q;if(Q=null,!ee||Z.pointerId!==ee.id)return;let V=Z.pointerType!=="mouse",O=V?12:6;Math.hypot(Z.clientX-ee.x,Z.clientY-ee.y)>O||performance.now()-ee.t>600||(_==="free"&&A(Z.clientX,Z.clientY,V)?U(!1):_==="free"&&J&&(g.set(Z.clientX/innerWidth*2-1,1-Z.clientY/innerHeight*2),e.updateMatrixWorld(),x.setFromCamera(g,e),J.hit(x.ray)&&U(!1,J)))}),t.addEventListener("pointermove",Z=>{if(Z.pointerType!=="mouse"||Z.buttons){ae&&ge(!1);return}let ee=Z.clientX,V=Z.clientY,O=()=>{se=performance.now(),ge(_==="free"&&A(ee,V,!1))};clearTimeout(ue),performance.now()-se>60?O():ue=setTimeout(O,60)}),t.addEventListener("pointerleave",()=>ge(!1));function ge(Z){Z!==ae&&(ae=Z,document.body.classList.toggle("over-bench",Z))}return{addBench:b,addOccluder:S,get offer(){return J},set offer(Z){J=Z},tick:re,sit:U,stand:oe,pose:F,headAt:P,holds:()=>_!=="free",release(){_!=="free"&&(_="free",w=null,u(0),r(!1),f=null)},refit(){l&&m(l,i().fov,h.near)},lens:d,get state(){return _},get place(){return f},ready:()=>!!y&&c(),far:Z=>y?Math.hypot(Z.x-y.seat.x,Z.z-y.seat.z):1/0,get info(){return y&&{seat:y.seat.toArray(),fwd:y.fwd.toArray(),ground:a(y.seat.x,y.seat.z)}},LOOK:h}}function bh(e,t){let n=e.matrixWorld.clone().invert(),o=new Re,a=Ls(n),s=new Tt,r=new Ye,c=new X,m=new X,h=[],d=new WeakMap;function l(v){if(!v.isPerspectiveCamera||v.isArrayCamera||!e.visible)return 0;v.updateWorldMatrix(!0,!1),o.multiplyMatrices(n,v.matrixWorld),c.setFromMatrixPosition(o);let _=c.z>t.z[1]?1:c.z<t.z[0]?-1:0;if(!_||c.y<.2||c.y>3.2)return 0;let w=t.z[_>0?1:0];if(Math.abs(c.z-w)>5)return 0;o.multiply(v.projectionMatrixInverse);for(let x=0;x<4;x++)if(m.set(x&1?1:-1,x&2?1:-1,-1).applyMatrix4(o),(m.z-w)*_<.1||(m.sub(c),m.z*_>=0)||(m.multiplyScalar((w-.4*_-c.z)/m.z).add(c),!(m.x>t.x[0]+.6&&m.x<t.x[1]-.6&&m.y>-.35&&m.y<3.3)))return 0;return _}function f(v){v?.visible&&(v.visible=!1,h.push(v))}function i(v,_){if(!v.visible||v.castShadow||!v.geometry.boundingBox)return;let w=d.get(v);w||(v.updateWorldMatrix(!0,!1),w=v.geometry.boundingBox.clone().applyMatrix4(o.multiplyMatrices(n,v.matrixWorld)),d.set(v,w)),(_>0?w.max.z<t.z[1]-1.5:w.min.z>t.z[0]+1.5)&&f(v)}function u(v,_,w,x){let g=l(v);if(g){if(f(_),x){o.multiplyMatrices(v.projectionMatrix,v.matrixWorldInverse).multiply(e.matrixWorld),s.setFromProjectionMatrix(o);let b=t.z[g>0?1:0],S=(k,z)=>{!k.visible||!k.geometry.boundingBox||(r.copy(a.local(k,z)),g>0?r.min.z=Math.max(r.min.z,b-.45):r.max.z=Math.min(r.max.z,b+.45),(r.isEmpty()||!s.intersectsBox(r))&&a.omit(k))};for(let{mesh:k,drift:z}of x)S(k,z);for(let k of w)S(k.mesh,1.05);return}for(let b of w)i(b.mesh,g)}}function y(){for(a.end();h.length;)h.pop().visible=!0}return{covered:l,begin:u,end:y}}var Sh=[.003,.006],T0=6e3;function _h({camera:e,size:t=512,share:n=.05,knobs:o={}}){let a=[],s=[],r=new X,c=new X;function m(l,f=0){l.geometry.boundingSphere||l.geometry.computeBoundingSphere(),a.some(i=>i.o===l)||a.push({o:l,least:f})}function h(){if(o.lakeLevels===!1)return;let l=.5*t*Math.abs(e.projectionMatrix.elements[5])/n;for(let{o:f,least:i}of a){let u=f.geometry,y=u.index,v=u.boundingSphere;f.getWorldScale(c);let _=r.copy(v.center).applyMatrix4(f.matrixWorld).distanceTo(e.position)-v.radius*Math.max(c.x,c.y,c.z),w=y;for(let{error:x,index:g}of f.userData.lod?.fine||[])g.count<w.count&&(x<=i||_>x*l)&&(w=g);w!==y&&(s.push(f,y),u.setIndex(w))}}function d(){for(;s.length;){let l=s.pop();s.pop().geometry.setIndex(l)}}return{add:m,mirror:h,main:d,list:a}}var R0=5e4,Eh=e=>e.isInterleavedBufferAttribute?e.data:e,L0=e=>{let t=e.getWorldScale(new X);return Math.max(t.x,t.y,t.z)||1};function Mh(e,t){let n=new Set;for(let a of t){for(let s of Object.values(a.geometry.attributes))n.add(Eh(s));a.geometry.index&&n.add(a.geometry.index)}let o=[];return e.traverse(a=>{a.isMesh&&a.geometry&&Object.values(a.geometry.attributes).some(s=>n.has(Eh(s)))&&o.push(a)}),o}function kh(e,t,{workerUrl:n,ratio:o=.2,error:a=.03,far:s=null,farOnly:r=[],keep:c=new Set}){return new Promise((m,h)=>{let d;try{d=new Worker(n,{type:"module"})}catch(v){h(v);return}let l=[],f=performance.now(),i=0,u=(v,_,w,x)=>{let g=v.geometry,b=g.index,S=g.attributes.position;if(!b||!b.array||!S||g.groups.length)return;let k=S.count,z=new Float32Array(k*3);for(let E=0;E<k;E++)z[E*3]=S.getX(E),z[E*3+1]=S.getY(E),z[E*3+2]=S.getZ(E);let p=new Uint32Array(b.array);l.push({id:i,o:v,level:_,before:p.length/3,n:k}),d.postMessage({id:i++,index:p,positions:z,target:Math.max(3,Math.floor(p.length*w/3)*3),error:x/L0(v),lock:_==="near"},[p.buffer,z.buffer])};for(let v of e)u(v,"near",v.userData.lightenRatio||o,v.userData.lightenError||a),s&&u(v,"far",s.ratio,s.error);if(s)for(let v of r)u(v,"far",s.ratio,s.error);if(!l.length){d.terminate(),m([]);return}let y=new Map;d.onerror=v=>{d.terminate(),h(v.error||new Error(v.message))},d.onmessage=({data:{id:v,index:_}})=>{if(y.set(v,_),y.size<l.length)return;d.terminate();for(let g of t)g.geometry.dispose();let w=new Map;for(let g of l){let b=y.get(g.id),S=new be(g.n<=65536?new Uint16Array(b):b,1),k=g.o.userData.lod||(g.o.userData.lod={near:g.o.geometry.index,far:null,on:"near"});g.level==="near"?(g.o.geometry.setIndex(S),k.near=S):k.far=S;let z=w.get(g.o)||w.set(g.o,[g.o.name,g.before,g.before,g.before]).get(g.o);z[g.level==="near"?2:3]=b.length/3}for(let g of t)c.has(g.geometry)||_a(g,new Set);let x=[...w.values()];x.forEach(g=>g.push(Math.round(performance.now()-f))),m(x)}})}function ki(e){return e.filter(t=>t.geometry.index&&t.geometry.index.array&&t.geometry.attributes.position&&!t.geometry.groups.length).map(t=>{let n=t.geometry.attributes.position,o=n.count,a=new Float32Array(o*3);for(let s=0;s<o;s++)a[s*3]=n.getX(s),a[s*3+1]=n.getY(s),a[s*3+2]=n.getZ(s);return{o:t,positions:a,index:new Uint32Array(t.geometry.index.array),n:o,scale:L0(t)}})}function zh(e,{workerUrl:t,ratio:n=.04,error:o=.4,fine:a=null,later:s=r=>r()}){return new Promise((r,c)=>{let m;try{m=new Worker(t,{type:"module"})}catch(i){c(i);return}let h=performance.now(),d=new Map,l=[];for(let i of e)if(i.before=i.index.length/3,n&&l.push({j:i,ratio:n,error:o}),a)for(let u of a.errors)l.push({j:i,ratio:0,error:u,fine:!0});let f=l.length;if(!f){m.terminate(),r([]);return}m.onerror=i=>{m.terminate(),c(i.error||new Error(i.message))},m.onmessage=({data:{id:i,index:u}})=>{let{j:y,error:v,fine:_}=l[i],w=new be(y.n<=65536?new Uint16Array(u):u,1),x=d.get(y)||d.set(y,[y.o.name,y.before,0]).get(y),g=y.o.userData.lod||(y.o.userData.lod={near:y.o.geometry.index,far:null,on:"near"});if(_?((x.fine||={})[v]=u.length/3,u.length<g.near.count/2&&((g.fine||=[]).push({error:v,index:w}),g.fine.sort((b,S)=>b.error-S.error))):(g.far=w,x[2]=u.length/3),--f===0){if(m.terminate(),a)for(let{o:S}of e){let{near:k,fine:z}=S.userData.lod;z&&s(()=>H0(S,a.moving.includes(S)?z.at(-1).index:k))}let b=[...d.values()];b.forEach(S=>S.push(Math.round(performance.now()-h))),r(b)}},l.forEach(({j:i,ratio:u,error:y},v)=>{let _=l[v+1]?.j!==i,w=_?i.index:i.index.slice(),x=_?i.positions:i.positions.slice();m.postMessage({id:v,index:w,positions:x,target:Math.max(3,Math.floor(i.before*u)*3),error:y/i.scale,lock:!1},[w.buffer,x.buffer]),_&&(i.index=i.positions=null)})})}var k5=e=>{let t=e.getWorldScale(new X),n=Math.max(t.x,t.y,t.z);return n/Math.min(t.x,t.y,t.z)<1.01?null:t.toArray().map(o=>o/n)};function A0(e){return e.filter(t=>(t.userData.lod?.near||t.geometry.index)?.array&&t.geometry.attributes.position&&!t.geometry.groups.length).map(t=>{let n=t.geometry,o=n.attributes.position.count,a=s=>{let r=new Float32Array(o*s.itemSize);for(let c=0,m=0;c<o;c++)for(let h=0;h<s.itemSize;h++)r[m++]=s.getComponent(c,h);return r};return{o:t,n:o,index:new Uint32Array((t.userData.lod?.near||n.index).array),positions:a(n.attributes.position),scale:L0(t),stretch:k5(t),attributes:Object.keys(n.attributes).filter(s=>s!=="position"&&!/^(_tree_id|_height|_phase|aDye|aCloth)$/.test(s)).map(s=>({name:s,size:n.attributes[s].itemSize,array:a(n.attributes[s])}))}})}function Fr(e,t=3e3,n=()=>!1){let o=new Map,a=[];e.traverse(r=>{r.isMesh&&o.set(r.geometry,(o.get(r.geometry)||0)+1)});let s=r=>{for(;r;r=r.parent)if(r.userData.graded)return!0;return!1};return e.traverse(r=>{let c=r.geometry;!r.isMesh||!r.frustumCulled||/grass/.test(r.name)||r.isSkinnedMesh||r.isInstancedMesh||r.isBatchedMesh||c.isInstancedBufferGeometry||Array.isArray(r.material)||!c.index||(r.userData.lod?.near||c.index).count<t*3||c.groups.length||c.morphAttributes.position||c.drawRange.start||c.drawRange.count!==1/0||r.onBeforeRender!==va.prototype.onBeforeRender||o.get(c)>1||c.userData.dynamic||r.userData.dynamic||r.userData.lod?.fine||Object.values(c.attributes).some(m=>m.isInstancedBufferAttribute||m.usage===rs)||s(r)||n(r)||a.push(r)}),a}function D0(e,{workerUrl:t,errors:n=[.003,.006,.01,.02],each:o=()=>{}}){return new Promise((a,s)=>{if(!e.length){a([]);return}let r;try{r=new Worker(t,{type:"module"})}catch(l){s(l);return}let c=[],m=performance.now(),h=0,d=()=>{let{o:l,index:f,positions:i,attributes:u,scale:y,stretch:v}=e[h];r.postMessage({mesh:{index:f,positions:i,attributes:u,scale:y,stretch:v,errors:n,keep:l.userData.keepThin??.5}})};r.onerror=l=>{r.terminate(),s(l.error||new Error(l.message))},r.onmessage=({data:l})=>{let f=e[h],i=f.o.userData.lod||={near:f.o.geometry.index,far:null,on:"near"},u=i.near.count,y=[f.o.name,f.index.length/3,u/3];l.forEach((v,_)=>{v.length>u/1.5||(u=v.length,y.push(u/3),(i.fine||=[]).push({error:n[_],index:new be(f.n<=65536?new Uint16Array(v):v,1)}))}),c.push(y),o(f),f.index=f.positions=f.attributes=null,++h<e.length?d():(r.terminate(),c.ms=Math.round(performance.now()-m),a(c))},d()})}function H0(e,t){let n=null;e.userData.castIndex=t,e.onBeforeShadow=()=>{n=e.geometry.index,e.geometry.setIndex(t)},e.onAfterShadow=()=>{n&&e.geometry.setIndex(n),n=null}}function Th(e=!1){let t=[],n=new Float64Array(16);return{add:o=>{t.push(o)},get waiting(){return t.length},look({matrixWorld:{elements:o}}){let a=0;for(let s=0;s<16;s++)a=Math.max(a,Math.abs(o[s]-n[s])),n[s]=o[s];if(e||a>.002)for(;t.length;)t.shift()()}}}function Ln({at:e=80,back:t=65}){let n=[],o=new X,a=new X;function s(f){f.geometry.boundingSphere||f.geometry.computeBoundingSphere(),n.push(f)}let r=!1;function c(f){r=!1;for(let i of n){let u=i.userData.lod;if(!u||!u.far)continue;o.copy(i.geometry.boundingSphere.center).applyMatrix4(i.matrixWorld),i.getWorldScale(a);let y=o.distanceTo(f.position)-i.geometry.boundingSphere.radius*Math.max(a.x,a.y,a.z);u.on==="near"&&y>e?(i.geometry.setIndex(u.far),u.on="far",r=!0):u.on==="far"&&y<t&&(i.geometry.setIndex(u.near),u.on="near",r=!0)}}function m(f){return c(f),r}function h(){for(let f of n){let i=f.userData.lod;i&&i.far&&i.on==="near"&&f.geometry.setIndex(i.far)}}function d(){for(let f of n){let i=f.userData.lod;if(i&&i.far&&i.on==="near"){let u=i.drawn||i.near;f.geometry.index!==u&&f.geometry.setIndex(u)}}}function l(f,i,u=1/3){for(let y of n){let v=y.userData.lod;if(!v.fine)continue;o.copy(y.geometry.boundingSphere.center).applyMatrix4(y.matrixWorld),y.getWorldScale(a);let _=o.distanceTo(f.position)-y.geometry.boundingSphere.radius*Math.max(a.x,a.y,a.z),w=v.on==="far"?v.far:v.near;for(let{error:x,index:g,from:b=0}of v.fine)g.count<w.count&&_>(v.drawn===g?.9:1)*Math.max(b,x*i/u)&&(w=g);v.drawn=w,y.geometry.index!==w&&y.geometry.setIndex(w)}}return{add:s,update:m,meshes:n,mirror:h,main:d,eye:l}}var pn=typeof WebAssembly=="object"&&al.supported,So=pn?al:(await import("./meshopt_decoder_reference.module-4HGMMLP2.js")).MeshoptDecoder;pn||console.warn("WebAssembly is unavailable here: the world decodes in plain JS (slower)");var lo="v929",ec="9f83aca2",Uh,z5=new Promise(e=>{Uh=e}),We=new URLSearchParams(location.search).has("dev");We&&document.body.classList.add("dev");var Vh=Promise.resolve(Zd).then(ru),ke=new URLSearchParams(location.search),to=matchMedia("(hover: none) and (pointer: coarse)").matches,Ie={lodOff:!1,lodRangeOff:!1,mirrorKeep:void 0,kuwLoop:!1,shadow:0,noMirror:!1,mirrorEveryFrame:!1,shadowEveryFrame:void 0,shadowHold:!1,mirrorHold:void 0,mirrorHoldMode:"direction",shadowCache:!0};window.KNOBS=Ie;Ie.slim=n1;var sa=ke.has("capture")?null:sm(),tc=ei&&!sa;sa&&om();var{WORLD_URL:$h,GLB_URL:jh,GLB_ABS:F0,GLB_BYTES:Rh,halfMeadow:T5,MEADOW_URL:R5,MEADOW_ABS:L5,MEADOW_SOURCE:ji,MEADOW_REST_URL:A5,MEADOW_REST_ABS:Kh}=Jf(ke,We,to&&pn);window.WORLD_URL=$h;var ca=gh({onReport:em,onEnd:()=>{_o.readyAt||(_o.readyAt=performance.now()),setTimeout(()=>document.body.classList.add("ready"),ei?1800:300)}}),oc,Xh=new Promise(e=>{oc=e}),Yh=async e=>{let t=tc?await nm(F0,lo,Rh):null;return dt(()=>ks({url:jh,abs:F0,blob:t,size:Rh,asked:e,cache:!$h&&!We&&!t?"background":!1},(n,o)=>{gt({type:"progress",loaded:n,total:o}),o-n<25e4&&oc()}),"the island",vs)},Qh=e=>(console.error("island_world.glb failed to load",e),cn("The island could not load."),null),D5=performance.now(),Zh=null,Lh=tc?null:new Promise(e=>{Zh=e}),nc=tc?null:Yh(Zh).catch(Qh),Jh=Sf(lo),H5=to&&!(We&&ke.has("phonesky"))?Ef(!0,ec):null;Lh&&await Promise.race([Lh,new Promise(e=>setTimeout(e,100))]);var he=(()=>{try{return new Wc({powerPreference:to?"high-performance":"default",antialias:ke.has("aa"),preserveDrawingBuffer:ke.has("capture")})}catch(e){throw cn("This browser could not start WebGL 2 for the island."),e}})();he.debug.checkShaderErrors=We;nc||=Yh().catch(Qh);var I0=()=>dt(rl(()=>import("./ktx2-loader-3FGZJ36M.js"),"the texture reader"),"the texture reader",vs),e2=/island_world_phone/.test(jh),Ci=lu(he),t2=async(e,t)=>Ci?new Bs:Object.assign(new(await e).KTX2Loader().setWorkerLimit(el).setTranscoderPath(new URL("./basis/",location.href).href).detectSupport(he),{early:t}),ac=e2&&!Ci?I0():null,B5=ac&&_f();for(let e of[ac,window.GRIDS_FETCH])e?.catch(()=>{});to&&b0(he,4);ff(he,{size:to?512:1024});pf(he,to?512:1024);mf(he);Wp(he,()=>ca.state!=="done"?!1:(j0.last&&!(sa&&performance.now()-Me.ready<6e4)&&rm({...j0.last,hour:fo?.turn??0,bench:qe.state!=="free"&&!qe.place}),!0));he.shadowMap.enabled=!0;he.shadowMap.type=hc;var W5=e=>dt(()=>import("./detect-gpu-N7LOP73L.js"),"the table of GPUs").then(t=>t.getGPUTier(e)),dn=!to&&!ke.get("tier")&&!ke.has("capture")?await ya(W5({glContext:he.getContext(),benchmarksURL:"./gpu-benchmarks"}).catch(()=>null),"the table of GPUs",4e3):null,rc=!!(dn&&dn.type==="BENCHMARK"&&dn.tier<=1),N5=rc||!pn;pn||console.info("no WebAssembly (the JavaScript optimizer is blocked here): the light tier");dn&&console.info(`gpu: ${dn.gpu||"?"} rank ${dn.tier} (${dn.type})${dn.fps?" (~"+dn.fps+" fps in the table)":""}${rc?" - the light tier":""}`);var o2=!1,Mo=Jp({renderer:he,q:ke,touchFirst:to,dev:We,knobs:Ie,mirrorTarget:()=>co&&co.userData.mirror,onDprChange:()=>{o2&&St.resize()},light:N5,hooks:{samples:e=>{let t=St.samples;return St.setSamples(e),t},kuwHalf:e=>{let t=St.kuwaharaHalf;return St.setKuwaharaHalf(e),t},bladeNear:e=>{let t=Xr.value;return Xr.value=e,Ts({near:e,far:Qi.value,from:la.value.x,to:la.value.y,feet:Zi.value}),t}}}),pe=Mo.memory,_o=Mo.TIER;pe&&b0(he,4);window.TIER=_o;window.applyDpr=Mo.applyDpr;Object.assign(he.domElement.style,{display:"block",width:"100%",height:"100%",objectFit:"cover"});he.setDrawingBufferSize(innerWidth,innerHeight,Mo.fitDpr(Mo.dpr));addEventListener("resize",Mo.requestResize);he.toneMapping=Sc;he.outputColorSpace=Ro;document.getElementById("app").appendChild(he.domElement);var xe=new mo;ke.has("noorder")||p1(He,he,xe);var q0=null,Lt=gp(),n2=e=>{let t=window.HOUSE_WALK;return t?.ajar?t.windows?.glass(e)||null:aa?.from(e.position)?aa:null},P5=Om(xe,Xo,Ie,n2,()=>X0,Lt,e=>Ie.storeys!==!1&&window.HOUSE_WALK?.ajar&&window.HOUSE_WALK.storeys?.from(e)||null,e=>q0?.from(e.position)?q0:null);xe.background=new Ut("#8b95ab");xe.fog=new Nc("#98a0b2",900,3400);var G0={value:null},Yr={value:new X(.84,.242,.485).normalize()},sc={value:1},Ah=window.GRIDS_FETCH,Bn=await dt(rl(async()=>{let e=Ah||fetch("./world-grids.bin?v="+lo);Ah=null;let t=await e;if(!t.ok)throw new Error("world-grids.bin "+t.status);return au(await t.arrayBuffer())},"the ground"),"the ground",vs).catch(e=>{throw cn("The island could not load."),e});q0=Ap(Bn.island);var O5=Tp(Bn.island),nr={...Bn.profile,originalGround:Bn.ground},wt=Vf?$f(Bn.island,.02,{trunk:jo}):null,a2=nr.offsets[ce.nodes.house],Oe={state:"idle",pending:!1,door:null,load:()=>{}},Mt={value:1};for(let e of Object.values(Js.views))for(let t of["eye","target"])e[t][1]+=a2;var ia=[],Ki={value:bf(new Ic,"./interior-warm.webp?v="+ec,"the room's paint")};pe&&(Ki.value.userData.halved=!0);ia.push(Ki.value);Ki.value.colorSpace=Ro;var fa=ke.has("capture")||matchMedia("(prefers-reduced-motion: reduce)").matches,C5=!pe&&(!fa||We||ke.has("capture")),Gt=Mf({scene:xe,build:ec,plate:H5,phone:pe&&!(We&&ke.get("phonesky")==="0"),visibleSun:Yr,visibleSunOn:sc,billow:C5,still:fa,halve:e=>{pe?Ds(e,1024):We&&ke.get("sky")==="half"&&Ds(e,1024)}});ia.push(Gt.panoTex);Gt.billowTex&&ia.push(Gt.billowTex);G0.value=Gt.panoTex;window.SKY=Gt;var r2=hh({canvas:he.domElement}),{camera:me,controls:ic,heroFov:s2,HORIZON:lc,applyHorizon:Xi,LOOKAT:Fi,setCamMode:i2,restoreHero:cc,restoreDefault:l2}=r2,fc=e=>(...t)=>(qe.release(),e(...t));window.LOOKAT=fc(Fi);window.restoreHero=fc(cc);window.restoreDefault=fc(l2);var{COLLIDE:io,groundY:at,registerBox:Dh,registerLine:F5,buildGroundGrid:I5,collideCamera:c2}=Qp({camera:me,grid:Bn.island}),Ii=Op({groundY:at});window.COLLIDE=io;window.groundY=at;var Eo=Zp({camera:me,controls:ic,groundY:at,locked:()=>Oe.pending,canvas:he.domElement,hud:document.getElementById("hud"),stickEl:document.getElementById("stick"),collideCamera:(e,t)=>{qe.holds()||c2(e,t)},fov0:s2(innerWidth/innerHeight),touchFirst:to,onHeroKey:()=>{qe.release(),cc()}});r2.bindFly(Eo);var{FLY:Pt,MOVE:U0,fly:f2,walk:u2}=Eo;await new Promise(e=>setTimeout(e,0));var kt=ku({scene:xe,camera:me,groundY:at,still:fa,lightTier:pe,wind:()=>bt.gust.value});window.LIFE=kt;await new Promise(e=>setTimeout(e,0));var d2=[],qi=null,B0=(e,...t)=>{qi?qi[e](...t):d2.push([e,t])},q5=()=>dt(()=>import("./songbird-NKHNASMX.js"),"the goldfinch").then(async({createSongbird:e})=>{let t=e({scene:xe,camera:me,groundY:at,obstacles:io,still:ke.has("capture"),calm:fa&&!ke.has("capture"),sunward:Yr,visitor:()=>({seated:qe.state==="seated"&&!qe.place||rt?.seated,indoors:!!window.HOUSE_WALK?.walking,free:ca.state==="done"}),hour:()=>fo?.dark?1:0});for(let[n,o]of d2)t[n](...o);t.root.visible=t.shade.visible=!1;{let n=[];for(let o of[t.root,t.shade])o.traverse(a=>a.isMesh&&n.push(a));await St.prepare(xe,me,n)}window.SONGBIRD=qi=t}).catch(e=>console.warn("the goldfinch did not come",e));window.MOVE=U0;var m2=()=>Eo.KEYS.w||Eo.KEYS.a||Eo.KEYS.s||Eo.KEYS.d||!!(U0.f||U0.r),qe=yh({camera:me,canvas:he.domElement,FLY:Pt,groundY:at,trunk:()=>io.trunk,moving:m2,enabled:()=>ca.state==="done"&&Pt.on&&!Oe.pending,lens:(e,t,n)=>{lc.hold=1-e;{let o=window.HOUSE_WALK?.within?.08:io.close?y0:1.5;me.near=o+(n-o)*Math.min(1,e*2.4)}me.fov=Pt.fov0+(t-Pt.fov0)*e,Xi()},onChange:e=>{document.body.classList.toggle("seated",e),qe.place?(qe.place.dim(e),U5()):G5(e)}});We&&(window.OPENING=ca,window.SEAT=qe);var fo=null,V0=null;function G5(e){fo?fo.sit(e):e&&uc()}function uc(){return mn?V0||=dt(()=>import("./hours-XBEGRPBR.js"),"the hours").then(({createHours:e})=>{let t=[];return xe.traverse(n=>{n.material?.name?.startsWith(ce.prefixes.houseWindow)&&n.geometry.attributes.position.count===4&&t.push(n)}),e({renderer:he,scene:xe,camera:me,sky:Gt,sea:co,sun:Hn,oilSun:it,shadow:Pe,post:St,seat:qe,groundY:at,panes:t,home:xe.getObjectByName(ce.nodes.house),house:()=>window.HOUSE_WALK,warpAt:Zt.has("warp")?n=>S2(n,Vr):null,life:kt,phone:pe,still:fa})}).then(e=>(fo=e,We&&(window.HOURS=e),e.sit(!qe.place&&(qe.state==="in"||qe.state==="seated")),e)).catch(e=>{V0=null,console.warn("the hours did not load",e)}):null}var Gi=null,Hh=null;function U5(){let e=qe.place;mn&&(Hh||=dt(()=>import("./loft-sights-J6DJRNFX.js"),"the loft's sights").then(({createLoftSights:t})=>{Gi=t({renderer:he,scene:xe,camera:me,sea:co,post:St,groundY:at,still:fa,pose:e.pose(innerWidth/innerHeight),hour:()=>fo?.turn??0,sails:()=>((fo?.on?fo.U.uDrift.value:0)+Gt.shift.value)*2*Math.PI,swell:Gt.grown,plate:Gt.panoTex,leaper:kt?.leap,phone:pe}),We&&(window.LOFTDAY=Gi)}).catch(t=>{Hh=null,console.warn("the loft's sights did not load",t)}))}var W0=null,Bh=!1,N0=null,Wh=!1;function V5(){let e=window.HOUSE_WALK?.foot>2.6;e&&!Wh&&(Wh=!0,dt(()=>import("./loft-seat-LYR4YN5I.js"),"the seat in the loft").then(o=>{N0=o.loftSeat({walk:window.HOUSE_WALK,still:fa,free:()=>ca.state==="done"&&!Oe.pending,taken:()=>!!rt?.busy||Ao().asks}),We&&(window.LOFTSEAT=N0)}).catch(o=>console.warn("no cushions to sit on",o)));let t=qe.place||(e?N0:null),n=(t||qe).far(me.position);if(!t&&n<16&&!V0&&qe.ready()&&!ke.has("capture")&&uc(),W0)return W0.near(n,t,me.position);Bh||!(t||n<16&&qe.ready())||(Bh=!0,dt(()=>import("./bench-prompt-CTMAQKX2.js"),"the words by the bench").then(({createBenchPrompt:o})=>{W0=o({seat:qe,touch:to,taken:()=>!!rt?.busy||!!window.HOUSE_WALK?.walking||Ao().asks||!!document.querySelector(".seat-chip.on")})}).catch(o=>console.warn("no words by the bench",o)))}var $0=!1,j0=im({camera:me,fly:Pt,free:()=>ca.state==="done"&&Pt.on&&qe.state==="free"&&!rt?.busy&&!Oe.pending&&!window.SCROLL?.busy&&!window.HOUSE_WALK?.guiding&&!window.HOUSE_WALK?.climbing}),Wi=null,Ni=null,qo=null,zi=[],At=[kt.insects.mesh,kt.insects.wings],K0,X0=[],aa=null,Ti=null,fn=Ln({at:38,back:32}),Gr=Ln({at:54,back:51}),p2=Ln({at:34,back:28}),Pi=Ln(pe?{at:45,back:40}:{at:90,back:80}),Fo=pe&&pn&&!ke.has("fulldetail")?[]:null,$5=pe&&pn&&!ke.has("fulldetail"),ra=!pe&&pn&&!(We&&ke.get("mirrorlod")==="0")?[]:null,Ri=ra?_h({camera:me,knobs:Ie}):null,Nh=[.003,.01],h2=ra?Ln({at:1/0,back:-1/0}):null,Yi=pe&&!ke.has("fullmeadow"),Kt=[],co=null,mn=null,v2=Ns(2.45,nr),{WIND:bt,Wind:jr,Grass:yt,Cloth:Fe}=xh({islandTop:v2,clothWorkerUrl:new URL("./cloth-worker.js?v="+lo,import.meta.url).href,syncCloth:ke.has("syncCloth"),field:pe?[96,48]:[160,80]});Fe.eye=me.position;Fe.start();var{Tree:Dt,TREE_VOLUME:j5,BARK_DECL:K5,BARK_GIRTH:X5}=dh({wind:()=>jr,collide:io}),Y5=Jh.crown,Q5=Jh.foot,Z5={value:new Ut(.269,.1863,.1262)},Ph=null,Io=null,x2=null,Ui=null,Kr=Dp(pe?{keep:.4,mirrorKeep:.3,scale:1.38,mirrorScale:1.38,far:{keep:.22,from:28,to:44,scale:1.4}}:{keep:1,mirrorKeep:.56,scale:1.1,mirrorScale:1.75}),Qi={value:pe?.06:.25},la={value:new ze(pe?6:5,pe?60:38)},Xr={value:pe?.2:1},g2={value:pe?2.04:1e3},Zi={value:pe?.26:0};Ts({near:Xr.value,far:Qi.value,from:la.value.x,to:la.value.y,feet:Zi.value});var Ji=t1[pe?"phone":"desk"],w2={value:new ze(...Ji.bare)},y2={value:new Je(...Ji.kin)},J5={value:new ze(...Ji.rise)};ll(Ji.bare);We&&(window.NEARGRASS={BARE:w2,KIN:y2,setBare:ll,near:e=>{Xr.value=e,Ts({near:e,far:Qi.value,from:la.value.x,to:la.value.y,feet:Zi.value})}});var un=pe?Ln({at:80,back:65}):null,Ja=pe?Ln({at:1/0,back:-1/0}):null,Ir=null,Ur=Th(ke.has("capture"));window.CROWN=Io;We&&(window.CROWNVIEW={get view(){return Ui},K:Be});var Dn={level:{value:.02}};km(Vh,Dn.level);var Vr=new Ye,it=Yr,Pe={map:{value:null},near:{value:null},matrix:{value:new Re},size:{value:new ze(2048,2048)},on:{value:0},lite:{value:pe&&!ke.has("fulldetail")&&!(We&&ke.get("shlite")==="0")?1:0}},b2={value:0},Vi={value:1},dc={value:pe?.35:.25},Y0={c:{value:new X},h:{value:new X(1,1,1)}},er=null,bo={c:{value:new Je(0,0,1,0)},half:{value:new ze(0,0)},hc:{value:new Je(0,0,1,0)},hh:{value:new ze(0,0)}};function S2(e,t){let n=[.6436,-.7654],o=[-.7654,-.6436],a=e.x+1.75,s=e.z+4.387,r=a*n[0]+s*n[1],c=a*o[0]+s*o[1],m=t.max.y-t.min.y,h=Math.min(1,Math.max(0,(e.y-t.min.y)/m)),d=(x,g,b)=>{let S=Math.min(1,Math.max(0,(b-x)/(g-x)));return S*S*(3-2*S)},l=r/6.87,f=c/4.63,i=x=>Math.min(1.2,Math.max(-1.2,x)),u=-.16*(1-l*l)*d(.45,1,h)+.045*Math.sin(l*5.1+1.3)*d(.4,.62,h),y=.055*h*(.6+.4*Math.sin(l*2.3+.7))*i(f),v=.04*h*(.6+.4*Math.sin(f*2.9+2.1))*i(l),_=o[0]*y+n[0]*v+.018*Math.sin(e.y*1.7+r*.9)*h,w=o[1]*y+n[1]*v+.018*Math.sin(e.y*1.3+c*1.1)*h;return new X(_,u,w)}var eg={value:Qn.points.slice(0,-1).map((e,t)=>new Je(...e,...Qn.points[t+1]))},tg=`
  varying vec2 vEntryRest;
  varying float vBladeH;

  uniform mat4 uShMatrix;
  varying vec4 vShCoord;
  ${Mr}
  ${Qs}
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
  const float ISLAND_TOP = ${v2.toFixed(2)};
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
`,Oh=`varying float vBladeSide, vBladeNear, vBladeAlong, vGust; varying vec3 vBladeW, vDeep;
`,og=`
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
  #endif`,ng=pe?`
  vDeep=mix(mix(vec3(1.14,1.16,1.12),vec3(.68,.74,.74),clamp(vBladeH,0.,1.)),vec3(.90,.92,.93),smoothstep(45.,110.,length(cameraPosition.xz-vEntryRest)))*mix(mix(vec3(.38,.58,.54),vec3(1.10,1.24,.92),turfMass(vEntryRest,.10)),vec3(1.),smoothstep(58.,86.,length(cameraPosition.xz-vEntryRest)));`:`
  { float off_=length(cameraPosition.xz-vEntryRest), near_=1.-smoothstep(16.,40.,off_), here_=1.-smoothstep(58.,86.,off_); vDeep=vec3(.90,.92,.93);
  if(near_>0.){ vec2 q=vEntryRest; float hill=turfMass(q,.10), open_=smoothstep(.02,mix(.92,.56,hill),clamp(vBladeH,0.,1.));
    vDeep=mix(vDeep,mix(mix(mix(vec3(.66,.78,.84),vec3(.38,.51,.58),hill),vec3(.94,.97,.97),smoothstep(.22,.46,(cameraPosition.y-1.)/max(off_,1.))),mix(vec3(.96,.98,.97),vec3(1.04,1.06,1.03),hill),open_)*mix(.93,1.06,smoothstep(4.,27.,off_)),near_); }
  if(here_>0.){ float mass_=turfMass(vEntryRest,.10); vDeep*=mix(vec3(1.),mix(vec3(.38,.58,.54),vec3(1.44,1.48,.95),mass_)*turfAir(vEntryRest,mass_),here_); } }`,ag="diffuseColor.rgb *= 1. + vGust * vec3(.62, .52, .30) * (.30 + .70 * smoothstep(.10, .80, vBladeH));";function Qa(e,t,n=!1,o=[1,1,1],a=!1,s=!1,r=!1,c=null){let[m,h,d]=o.map(l=>l.toFixed(4));e.onBeforeCompile=l=>{if((t==="blade"||t==="tree")&&(l.uniforms.uGardenBrush=$o()),l.uniforms.uWt=bt.t,t==="blade"&&(l.uniforms.uWindMean=bt.spd,l.uniforms.uGustDir=bt.gust,l.vertexShader=`uniform float uWindMean; uniform vec3 uGustDir;
`+l.vertexShader),t==="tree"&&c&&Object.assign(l.uniforms,c),l.uniforms.uMirror=b2,l.uniforms.uLod=Vi,l.uniforms.uLodFar=Qi,l.uniforms.uLodNear=Xr,l.uniforms.uLodFeet=Zi,l.uniforms.uLodRamp=la,l.uniforms.uWidenMax=g2,l.uniforms.uBare=w2,l.uniforms.uKin=y2,l.uniforms.uRise=J5,l.uniforms.uMirrorKeep=dc,l.uniforms.uMirrorScale=a1,l.uniforms.uStepC=bo.c,l.uniforms.uStepHalf=bo.half,l.uniforms.uHouseC=bo.hc,l.uniforms.uHouseHalf=bo.hh,wt&&t==="blade"&&(Object.assign(l.uniforms,wt.uniforms),l.vertexShader=wn+Ko+gs+l.vertexShader,l.fragmentShader=wn+Ko+l.fragmentShader),t==="tree"&&(l.vertexShader=l.vertexShader.replace("#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )","#if 1")),t==="tree"&&n&&(l.vertexShader=td+l.vertexShader.replace("#include <beginnormal_vertex>",`#include <beginnormal_vertex>
 objectNormal=leafMotion()*objectNormal;`)),t==="tree"&&(l.vertexShader=zu+l.vertexShader.replace("#include <defaultnormal_vertex>",`objectNormal=trunkRotation(treeAnchor(${n?"_leaf_pivot":"position"}).y)*boughRotation()*shootRotation()*objectNormal;
#include <defaultnormal_vertex>`)),t==="blade"&&n&&(l.vertexShader=`#define HAS_HEIGHT
attribute float _height;
`+l.vertexShader),t==="cut"){let f=pe?`#define SHADE_AT_POINTS
`:"";l.vertexShader=f+(f&&qa)+qo.CUT_VERT+l.vertexShader,wt&&(l.uniforms.uHourAt=wt.uniforms.uHourAt),l.fragmentShader=f+qo.CUT_FRAG+qo.CUT_GLSL+l.fragmentShader.replace("#include <map_fragment>","")}t==="blade"&&a&&(l.vertexShader=`#define HAS_PHASE
attribute float _phase;
`+l.vertexShader),t==="blade"&&s&&r?(l.vertexShader=`#define HAS_ROOT
#define ROOT_REL
attribute vec4 _root3q;
uniform vec3 uRootC, uRootH;
#define _root3 (uRootC + uRootH * _root3q.xyz)
#define _root (_root3.xz)
`+l.vertexShader,l.uniforms.uRootC=Y0.c,l.uniforms.uRootH=Y0.h,l.vertexShader=l.vertexShader.replace("attribute float _height;",`attribute vec4 _height4;
#define _height (_height4.x)`)):t==="blade"&&s&&(l.vertexShader=`#define HAS_ROOT
attribute vec2 _root;
`+l.vertexShader),l.uniforms.uGrassLean=yt.uLean,l.uniforms.uGrassFlut=yt.uFlut,l.uniforms.uGrassTex=yt.uTex,l.uniforms.uGrassMin=yt.uMin,l.uniforms.uGrassSize=yt.uSize,l.uniforms.uTrunk=Dt.uTrunk,l.uniforms.uBranch=Dt.uBranch,t==="tree"&&(l.uniforms.uGustDir=bt.gust),l.uniforms.uTreeBase=Dt.uBase,l.uniforms.uTreeH=Dt.uHeight,l.uniforms.uFlutter=Dt.uFlutter,l.uniforms.uTreeC=Dt.uCentre,l.uniforms.uTreeW=Dt.uWidth,l.uniforms.uLeafScale=Kr.uniforms.uLeafScale,l.uniforms.uShMatrix=Pe.matrix,l.uniforms.uShMap=Pe.map,l.uniforms.uShNear=Pe.near,l.uniforms.uShSize=Pe.size,l.uniforms.uShOn=Pe.on,l.uniforms.uShLite=Pe.lite,(t==="blade"||t==="cut")&&(Object.assign(l.uniforms,Ii.uniforms),l.vertexShader=`#define HAS_PART
`+gi()+l.vertexShader),t==="blade"&&(l.uniforms.uBladeSun=it,l.vertexShader=`#ifndef BLADE_FAR
#define BLADE_NEAR
#endif
`+Oh+qa+l.vertexShader,l.fragmentShader=Oh+`uniform vec3 uBladeSun;
#ifdef SHADE_AT_POINTS
varying float vShade;
#endif
`+l.fragmentShader),t!=="tree"&&(l.uniforms.uRearEntry=eg,l.uniforms.uRearEntryBounds={value:new Je(Math.min(...Qn.points.map(f=>f[0]))-.6,Math.min(...Qn.points.map(f=>f[1]))-.6,Math.max(...Qn.points.map(f=>f[0]))+.6,Math.max(...Qn.points.map(f=>f[1]))+.6)},l.vertexShader=`uniform vec4 uRearEntry[8];
`+l.vertexShader,l.fragmentShader=`uniform vec4 uRearEntry[8]; uniform vec4 uRearEntryBounds; varying vec2 vEntryRest; varying float vBladeH;
`+l.fragmentShader.replace("#include <alphatest_fragment>",`


        if(all(greaterThan(vEntryRest,uRearEntryBounds.xy)) && all(lessThan(vEntryRest,uRearEntryBounds.zw))) {
        float entryDistance=1000.0;
        for(int i=0;i<8;i++) {
          vec2 a=uRearEntry[i].xy,b=uRearEntry[i].zw,v=b-a;
          float t=clamp(dot(vEntryRest-a,v)/max(dot(v,v),.00001),0.0,1.0);
          entryDistance=min(entryDistance,length(vEntryRest-(a+t*v)));
        }
        }
        ${t==="cut"?qo.CUT_PAINT:""}
        #include <alphatest_fragment>`),l.fragmentShader=qt+l.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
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
         ${og}
         diffuseColor.rgb*=vDeep;
         ${ag}
         `:""} ${t==="cut"?"":`{
#ifdef SHADE_AT_POINTS
 float msh = vShade;
#else
 float msh = meadowShadow();
#endif
 diffuseColor.rgb *= sceneTurfLight(msh) * sceneTurfTint(msh); ${t==="blade"?"diffuseColor.rgb = sceneTurfSoft(diffuseColor.rgb);":""} }`}`)),l.vertexShader=tg+l.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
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

        vBladeAlong=length(transformed*vec3(${m}, ${h}, ${d}))*(1.+.78*(1.-hem));
        #endif
        #ifdef LOOK_GROUND
        transformed.y += footSink / ${h};
        #endif
        transformed += _root3 / vec3(${m}, ${h}, ${d});
        #endif
        vec3 wpos = (modelMatrix * vec4(transformed, 1.0)).xyz;
        vEntryRest = wpos.xz;
        ${t==="tree"?`vec3 anchor=treeAnchor(${n?"_leaf_pivot":"wpos"});
             ${n?"transformed.xyz = _leaf_pivot + 1.06 * uLeafScale * (leafMotion()*(wpos-_leaf_pivot));":""}
             transformed.xyz=moveTrunk(moveBranch(transformed.xyz),anchor);`:`vec4 fld = texture2D(uGrassTex, (wpos.xz - uGrassMin) / uGrassSize);
             vec2 lean = fld.rg;
             float spd = fld.b;





             ${t==="cut"?qo.cutSway(m,h,d):`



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
                 transformed.y-=hf*.72*.78*compressed/${h};
                 hf*=1.-.78*compressed;

                 vec2 homeDelta=wpos.xz-vec2(-1.75014,-4.38657);
                 vec2 homeLocal=vec2(dot(homeDelta,vec2(.6436,-.7654)),dot(homeDelta,vec2(-.7654,-.6436)));
                 vec2 outside=max(abs(homeLocal)-vec2(6.45,4.26),vec2(0.));
                 float foundation=1.-smoothstep(.25,2.4,length(outside));
                 transformed.y-=hf*.72*.43*foundation/${h};
                 hf*=1.-.43*foundation;
                 #endif
                 vBladeH = hf;
                 ${t==="blade"?ng:""}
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
                 transformed.x += fromRoot.x / ${m};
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
                 transformed.y -= (hgt - sqrt(max(hgt * hgt - dot(dspW, dspW), 0.0))) / ${h};
                 vec2 dsp = dspW / vec2(${m}, ${d});`}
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
      }`)},t==="blade"&&(e.alphaToCoverage=!0),e.needsUpdate=!0}var el=Math.min(2,Math.max(1,Math.floor((navigator.hardwareConcurrency||4)/4)));So.useWorkers?.(el);var Q0=1,rg=()=>{Q0++===0&&So.useWorkers?.(el);let e=!0;return()=>{e&&--Q0===0&&So.useWorkers?.(0),e=!1}},_2=new MessageChannel,E2=[];_2.port1.onmessage=()=>E2.shift()();var An=()=>new Promise(e=>{E2.push(e),_2.port2.postMessage(0)}),Z0=0,Li=async e=>{performance.now()-Z0<4||(e&&gt(e),await An(),Z0=performance.now())},Me={t0:D5,tiles:0};if(We){let e=(t,n,o)=>{let a=t[n];a&&(t[n]=function(...s){let r=performance.now();Me[o+"First"]||(Me[o+"First"]=r),Me[o+"N"]=(Me[o+"N"]||0)+1;let c=a.apply(this,s);return c&&c.then?c.then(m=>(Me[o+"Last"]=performance.now(),m)):c})};e(So,"decodeGltfBufferAsync","meshopt"),e(window,"createImageBitmap","bitmap")}var $i=new hs().setMeshoptDecoder(So),tr=e2?await t2(ac,B5):null;tr&&($i.setKTX2Loader(tr),tr.init&&yf(tr));var je=ke.get("fish")!=="0"?Ff({scene:xe,time:bt.t,light:e=>go(e,it,Pe,Mt)}):null;je&&At.push(je.group);var rt=null,sg=We&&ke.has("meadowrest")&&!ji&&!Yi,M2=Yi&&!ji?T5():{url:R5,abs:L5},k2=()=>Promise.all([ks({...M2,cache:"background"},()=>{}),sg?ks({url:A5,abs:Kh,cache:"background"},()=>{}):null]);async function Ch([e,t],n){Me.meadowFetched=performance.now();let o={rest:t,twins:t?0:Yi?di:65536,workerUrl:new URL("./meadow-worker.js?v="+lo,import.meta.url).href,workers:n},a=ji?$i:new hs().register(s=>o.plugin=new yi(s,o));try{let s=await a.parseAsync(e,"./");return o.plugin&&(Me.meadowDecode=Math.round(o.plugin.ms)),Me.meadowParsed=performance.now(),s}finally{o.rest=null}}var Ai,or=null;Xh.then(()=>{or=k2(),or.catch(()=>{})});var Oi=await nc;nc=null;gt({type:"stage",stage:"decoding"});Me.fetched=performance.now();Oi&&(oc(),await Xh);Oi&&$i.parse(Oi,"./",async e=>{Oi=null,Me.parsed=performance.now(),!ji&&typeof Worker<"u"&&navigator.hardwareConcurrency>=4&&(navigator.deviceMemory||4)>=4&&!ke.has("interior")&&!navigator.connection?.saveData&&(Ai=or.then(p=>Ch(p,1)),Ai.catch(()=>{}),or=null),await z5,gt({type:"stage",stage:"building",frac:0}),await An();let t=e.scene;e=null,Tu(t,He,nr);let n=t.getObjectByName(ce.nodes.house);n?.updateWorldMatrix(!0,!1);let o=n?.matrixWorld.clone().invert().elements,a={},s=new Map;{let p=[];t.traverse(E=>{E.isMesh&&E.userData.lodOf!==void 0&&p.push(E)});for(let E of p){let M=s.get(E.userData.lodOf)||{};E.userData.error?(M.fine||=[]).push({error:E.userData.error,index:E.geometry.index}):M[E.userData.lodLevel]=E.geometry.index,s.set(E.userData.lodOf,M),E.removeFromParent()}p.length&&console.info(`phone levels: ${s.size} meshes baked in the file - no simplifier`)}let r=p=>{let E=p;for(;E.parent;)E=E.parent;return E},c=async p=>{if(!p.isMesh)return;let E=p.geometry.userData&&p.geometry.userData.quant;if(E&&!p.geometry.userData.dequantized){p.geometry.userData.dequantized=!0;let J=performance.now();for(let[ue,ae]of Object.entries(E)){let ge=performance.now(),Z=ue==="POSITION"?"position":ue==="TEXCOORD_0"?"uv":ue.startsWith("TEXCOORD_")?"uv"+ue.slice(9):ue.toLowerCase(),ee=p.geometry.attributes[Z];if(!ee)continue;let V=ee.isInterleavedBufferAttribute?ee.data.array:ee.array;if(!(V instanceof Int16Array))continue;let O=ee.itemSize,Y=ee.count,fe=new Float32Array(Y*O),ie=ee.isInterleavedBufferAttribute?ee.data.stride:O,ne=ee.isInterleavedBufferAttribute?ee.offset:0,K=ae.c,te=ae.h.map(le=>le/32767);for(let le=0;le<Y;le+=16384){le&&await Li();let Se=Math.min(Y,le+16384);for(let we=le,Ee=ne+le*ie;we<Se;we++,Ee+=ie)for(let _e=0;_e<O;_e++){let Te=V[Ee+_e];fe[we*O+_e]=K[_e]+te[_e]*(Te<-32767?-32767:Te)}}p.geometry.setAttribute(Z,new be(fe,O)),We&&(Me.dequantDetail=Me.dequantDetail||[]).push([p.name,ue,+(performance.now()-ge).toFixed(1),ee.isInterleavedBufferAttribute?"IL":"BA"])}let Q=p.material?.name;if(Q===ce.materials.houseRoofBoards&&fd(p.geometry.attributes.position),Q===ce.materials.houseRoofBoards&&(Pd(p.geometry),Nd(p.geometry)),(Q===ce.materials.houseRoofBoards||Q===ce.materials.houseRoofEdgeTrim||Q?.startsWith(ce.prefixes.housePlaster))&&Wd(p.geometry.attributes.position),Q?.startsWith(ce.prefixes.housePlaster)){let ue=Qd(p.geometry);We&&ue&&(Me.posts=ue),Yd(p.geometry,be)}let se=performance.now();p.geometry.boundingBox=null,p.geometry.boundingSphere=null,p.geometry.attributes._tree_id||p.geometry.computeBoundingSphere(),We&&(Me.dequant=Me.dequant||[]).push([p.name,Math.round(performance.now()-J),"sphere",Math.round(performance.now()-se)])}if(p.material?.name?.endsWith(ce.substrings.oil)){if(!Io){p.visible=!1;return}p.geometry=p.material.name.includes(ce.substrings.leaf)?Io.leaf:Io.wood;for(let J=p;J&&J!==t;J=J.parent)J.position.set(0,0,0),J.quaternion.identity(),J.scale.set(1,1,1),J.updateMatrix();p.updateWorldMatrix(!0,!1)}if(p.name.includes(ce.substrings.clothes)){let J=p.geometry.attributes.normal;if(J&&!(J.array instanceof Float32Array)){let Q=new Float32Array(J.count*3);for(let se=0;se<J.count;se++)for(let ue=0;ue<3;ue++)Q[se*3+ue]=J.getComponent(se,ue);p.geometry.setAttribute("normal",new be(Q,3))}}if(p.name.includes(ce.substrings.bench)){p.position.set(26.8,p.position.y,-2.3),p.updateWorldMatrix(!0,!1),p.geometry.dispose();let J=p.matrixWorld.elements,Q=p.scale;p.geometry=ad(Q,pe,(se,ue)=>at(J[0]*se/Q.x+J[8]*ue/Q.z+J[12],J[2]*se/Q.x+J[10]*ue/Q.z+J[14])-J[13])}p.name.includes(ce.substrings.clothes)&&Hm(p,at),p.material?.name===ce.materials.pier&&(p.geometry.dispose(),p.geometry=Am(pe)),p.material?.name===ce.materials.boat&&(p.geometry.dispose(),p.geometry=Em(pe));let M=p.material,T=M&&(M.emissiveMap||M.map)||null;T&&(T.colorSpace=Ro,p.userData.uniformPlaster=!!M?.name?.startsWith(ce.prefixes.housePlaster),M?.name?.startsWith(ce.prefixes.housePart)&&(T.anisotropy=Math.min(8,he.capabilities.getMaxAnisotropy()))),Zt.has("warp")&&M?.name?.startsWith(ce.prefixes.housePart)&&(p.userData.houseWarp=!0,p.updateWorldMatrix(!0,!1),p.geometry.boundingBox||p.geometry.computeBoundingBox(),Vr.union(p.geometry.boundingBox.clone().applyMatrix4(p.matrixWorld))),p.geometry.attributes.color_1&&(p.geometry.setAttribute("color",p.geometry.attributes.color_1),p.geometry.deleteAttribute("color_1"));let A=!!p.geometry.attributes.color,D=!!M?.name?.includes(ce.substrings.bark),L=!!M?.name?.includes(ce.substrings.leaf),P=!!M?.name?.endsWith(ce.substrings.oil)&&(D||L);P&&L&&(T=null);let F=Object.keys(ce.pictures).find(J=>T?.name===ce.pictures[J]);F&&(T=Ou(F),T.anisotropy=Math.min(8,he.capabilities.getMaxAnisotropy()));let H=L;if(!H&&M?.name?.includes(ce.substrings.petal)){p.visible=!1;return}if(p.name===ce.nodes.water){mn=ih({renderer:he,camera:me,scene:xe,memoryTier:pe,time:bt.t,shadow:Pe,boatWaterline:Vh,sun:it,dev:We&&ke.get("wdev")?ke.get("wdev").split(","):[],ground:wt,seen:J=>Ie.lakeSeen===!1||O5(J,!window.HOUSE_WALK?.ajar&&aa?.from(J.position)?aa:null),mirror:{MIRROR:b2,MIRROR_KEEP:dc,LOD:Vi,knobs:Ie,applyBladeLod:cl,skip:Kt,leaf:Kr,holdFrame:()=>(J0&1)===1,lods:un||Ri}}),co=mn.mesh,kt.setRipples(mn.ripples),p.visible=!1,p.userData.replaced=!0;return}let I=new ro({map:T,vertexColors:H||D?A:A&&!T,side:Ze,fog:!0});I.name=M?.name||"",M?.name===ce.materials.pier&&Dm(I,Dn.level),M?.userData.tint&&I.color.setRGB(...M.userData.tint);let W=M?.name===ce.materials.housePaintRetint||M?.name===ce.materials.houseRearDoor;if((W||M?.name?.startsWith(ce.prefixes.houseWindow)&&p.geometry.attributes.position.count===4)&&(p.geometry.boundingBox||p.geometry.computeBoundingBox(),q1(p.geometry.boundingBox,W)),(M?.name===ce.materials.boat||M?.name===ce.materials.rope)&&Tm(I,p,M.name===ce.materials.rope),M?.name===ce.materials.rope&&Kt.push(p),!T&&!A&&M&&I.color.copy(M.emissive&&M.emissive.getHex()?M.emissive:M.color),H&&(p.renderOrder=1),H&&(p.userData.treeCards=!0),D&&(p.userData.treeBark=!0),M?.name?.startsWith(ce.prefixes.houseWindow)){p.geometry.boundingBox||p.geometry.computeBoundingBox();let J=C1(p.geometry.boundingBox);p.geometry.attributes.position.count>4&&(I.polygonOffset=!0,I.polygonOffsetFactor=1,I.polygonOffsetUnits=0,p.renderOrder=.5),I.onBeforeCompile=Q=>{Q.uniforms.uWindowSky=G0,Q.uniforms.uSkyShift=Gt.shift,Q.uniforms.uSkyNear=Gt.near,Q.uniforms.uVisibleSun=Yr,Q.uniforms.uVisibleSunOn=sc;let se=Js.materials[M.name]||{reflection:1,blur:1};Q.uniforms.uGlazing={value:new ze(se.reflection,se.blur)},Q.uniforms.uRoomPaint=Ki,Q.uniforms.uWoodTile=st,Q.uniforms.uDrape={value:J},Q.uniforms.uRoomSettings={value:new ze(se.interior||0,se.roomVariation||0)},Q.uniforms.uBlindOpening={value:se.blindOpening||0},Q.uniforms.uFrontDaylight={value:se.frontDaylight||0},Q.uniforms.uRoomSun=it,Q.uniforms.uFrontGlazing={value:se.frontGlazing||0},Q.uniforms.uSideCurtains={value:se.sideCurtains||0},Q.uniforms.uGlazingLift={value:se.lift||0},Q.vertexShader=`varying vec3 vGlassWorld; varying vec3 vGlassNormal; varying vec2 vGlassUv;
`+Q.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
          vGlassWorld = (modelMatrix * vec4(position, 1.0)).xyz;
          vGlassNormal = inverseTransformDirection(normalize(normalMatrix * normal), viewMatrix);
          vGlassUv = uv;`),Q.fragmentShader=wf+xs+I1+Rt+`float wcNoise(vec2 p){ vec2 i=floor(p), f=fract(p); f=f*f*(3.-2.*f); float a=fract(sin(dot(i,vec2(12.9898,78.233)))*43758.5453), b=fract(sin(dot(i+vec2(1.,0.),vec2(12.9898,78.233)))*43758.5453), c=fract(sin(dot(i+vec2(0.,1.),vec2(12.9898,78.233)))*43758.5453), d=fract(sin(dot(i+vec2(1.,1.),vec2(12.9898,78.233)))*43758.5453); return mix(mix(a,b,f.x),mix(c,d,f.x),f.y); }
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
          ${Zt.has("house")?`{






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
            ${F1}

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
          #include <opaque_fragment>`)},I.customProgramCacheKey=()=>"painted-window-glass-v368d",za(I)}p.userData.uniformPlaster&&Hd(I,He,$l,it,Pe,qt,Mt);let R=!!M?.name?.startsWith(ce.prefixes.houseChimney),B=!!M?.name?.startsWith(ce.prefixes.houseFlashing);R&&(p.geometry.dispose(),p.geometry=Df(pe)),(R||B)&&gd(I,He,it,Pe,qt,Mt,B);let q=p.name.includes(ce.substrings.bench);q&&sd(I,it,Pe,qt,Mt);let C=!!M?.name?.startsWith(ce.prefixes.houseGarden);if(C&&$s(I,it,Pe,qt,Mt,null,M.name===ce.materials.doorStep),M?.name?.startsWith(ce.materials.houseSillFlowers)&&(p.visible=!1,p.userData.replaced=!0),p.material=I,p.userData.basic=I,p.userData.oilTree=P,p.userData.keepPainted=C||q||R||B||p.userData.uniformPlaster||A&&!T||!P&&(D||L),zi.push(p),Rd(p.name,M?.name)){if(p.castShadow=!(pe&&(D||p.name.includes(ce.substrings.clothes))),p.receiveShadow=!0,pe&&(D||p.name.includes(ce.substrings.clothes))&&Kt.push(p),pe&&D&&(p.userData.lightenRatio=.1,p.userData.lightenError=.06),pe&&p.name.includes(ce.substrings.clothes)&&(p.userData.lightenRatio=.3),p.name.includes(ce.substrings.house)?(Dh(p,io.pad,"house"),qe.addOccluder(p)):p.name.includes(ce.substrings.bench)&&Dh(p,io.pad),p.name.includes(ce.substrings.bench)){let J=new X(1,0,0).transformDirection(p.matrixWorld),Q=new X(0,0,1).transformDirection(p.matrixWorld),se=p.geometry.boundingBox.getCenter(new X).applyMatrix4(p.matrixWorld),ue=p.geometry.attributes.position,ae=new X,ge=-1e9;for(let ee=0;ee<ue.count;ee++)ge=Math.max(ge,ae.fromBufferAttribute(ue,ee).applyMatrix4(p.matrixWorld).y);let Z=new Map;for(let ee=0;ee<ue.count;ee++){if(ae.fromBufferAttribute(ue,ee).applyMatrix4(p.matrixWorld),ae.y<ge-.12)continue;let V=ae.clone().sub(se).dot(J),O=Math.round(V/.05),Y=Z.get(O);(!Y||ae.y>Y.y)&&Z.set(O,{a:O*.05,y:ae.y,f:ae.clone().sub(se).dot(Q)})}B0("setPerch",{c:se,along:J,front:Q,bins:[...Z.values()].sort((ee,V)=>ee.a-V.a)})}else p.name.includes(ce.substrings.clothes)&&F5(p,Xp,sf);p.name.includes(ce.substrings.bench)&&qe.addBench(p)}else p.receiveShadow=!0;if(P&&L&&(p.receiveShadow=!0),p.name===ce.nodes.meadow||p.parent?.name===ce.nodes.meadow){let J=r(p).getObjectByName(ce.nodes.meadowTable);if(!(J&&(J.geometry||J.children[0]?.geometry))){console.warn("meadow repack: no WEB_meadow_table");return}return lp({o:p,mat:I,name:M?.name,table:J,meshes:zi,homeInverse:o,groundY:at,ground:wt,footprint:je?.footprint,half:Yi,maxWidth:g2.value,knobs:Ie,rootQuant:Y0,windify:Qa,breathe:Li,expanded:()=>{Me.meadow=performance.now()}})}if(p.name===ce.nodes.meadowTable||p.parent?.name===ce.nodes.meadowTable){p.visible=!1;return}if(p.parent&&p.parent.name===ce.nodes.island&&T){if(wt){let J=Yf(p,o,Bn.island,Dn.level.value,wt.wear);go(J.material,it,Pe,Mt,{leafy:!0,low:!0}),xe.add(J),At.push(J)}je&&je.sampleGround(p),io.grid||setTimeout(()=>{io.grid||I5(p)},1500)}else if(p.name===ce.nodes.tree||D){Dt.init(Io.box),io.trunk={x:jo[0]+.2,z:jo[2]+.03,r:Yp,top:Dt.base+.55*Dt.height};let J=Rl(p.geometry);Qa(I,"tree",!1,[1,1,1],!1,!1,!1,J);let Q=new ls({depthPacking:as,side:Ze});Qa(Q,"tree",!1,[1,1,1],!1,!1,!1,J),Q.customProgramCacheKey=()=>"wood-depth-v755";{let se=I.onBeforeCompile;I.onBeforeCompile=ue=>{se(ue),ue.uniforms.uBarkFlat=Z5,ue.vertexShader=K5+ue.vertexShader.replace("#include <project_vertex>",X5+"#include <project_vertex>"),ue.fragmentShader=`#define HAS_GIRTH
uniform vec3 uBarkFlat; varying float vGirth;
`+ue.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
 diffuseColor.rgb = mix(uBarkFlat, diffuseColor.rgb, smoothstep(0.012, 0.035, vGirth));`)}}p.customDepthMaterial=Q}else if(H){let J=Rl(p.geometry);Qa(I,"tree",Tl(p.geometry,"_leaf_pivot"),[1,1,1],!1,!1,!1,J);let Q=I.onBeforeCompile;if(I.onBeforeCompile=se=>{Q(se),P&&Nu(se,{volume:j5,sun:it,live:Mt,points:pe,read:qt,asked:qa})},P){let se=new ls({depthPacking:as,side:Ze});Qa(se,"tree",Tl(p.geometry,"_leaf_pivot"),[1,1,1],!1,!1,!1,J),se.customProgramCacheKey=()=>"leaf-depth-"+p.name,p.customDepthMaterial=se}I.customProgramCacheKey=()=>"treecards-"+p.name,console.log(`tree cards: ${p.geometry.attributes.position.count} verts, tint ${A?"COLOR_0":"none"}, canopy ${Dt.height.toFixed(1)} m x ${Dt.uWidth.value.toFixed(1)} m`)}else p.name.includes(ce.substrings.clothes)&&(T1(I),Fe.pending=p);let j=A&&!T&&!C&&!(M?.name||"").startsWith(ce.prefixes.housePart),U=p.userData.uniformPlaster||R||B||q||C||H||j;U||go(I,it,Pe,Mt,{wind:p.name===ce.nodes.tree||D,turf:p.parent?.name===ce.nodes.island,glass:!!M?.name?.startsWith(ce.prefixes.houseWindow),roof:M?.name===ce.materials.roofPaint1||M?.name===ce.materials.roofPaint2,bark:D,soft:p.name.includes(ce.substrings.clothes),stiff:pe&&p.name.includes(ce.substrings.clothes),skim:M?.name===ce.materials.boat||M?.name===ce.materials.pier,returns:M?.name===ce.materials.houseEavesFront,trim:M?.name===ce.materials.houseRoofEdgeTrim,houseCentre:new X(...$l.center),ground:p.parent?.name===ce.nodes.island?wt:null,bank:{level:Dn.level,time:bt.t},sward:pe,breeze:bt}),p.userData.keepPainted=!0,p.userData.shadowRole={material:M?.name,cast:p.castShadow,receive:p.receiveShadow,response:H?"translucent canopy":j?"meadow":U?"authored sun/fill":"shared sun/fill"};let oe=p.geometry.userData.lod&&s.get(p.geometry.userData.lod.id),re=p.userData.uniformPlaster?"walls":M?.name===ce.materials.roofPaint1?"roof":null;if(re){a[re]=p;let J=p.geometry.attributes.position;for(let Q of new Set([p.geometry.index,oe?.near,oe?.far]))Q?.array&&d1(Q.array,se=>J.getZ(se)+3.52)}u1(a.roof,a.walls),M?.name===ce.materials.ground&&I.side===Ze&&(I.side=vc,I.shadowSide=Ze,m1(p,I,He)),oe&&un?oe.near?p.userData.lodPending={near:oe.near,far:oe.far||null,fine:oe.fine}:oe.far&&(p.userData.lod={near:p.geometry.index,far:oe.far,on:"near"},un.add(p)):Fo&&!oe&&!j&&!H&&p.geometry.index&&p.geometry.index.count>=R0*3&&Fo.push(p),ra&&!j&&!H&&p!==Fe.pending&&p.geometry.index&&p.geometry.index.count>=R0*3&&ra.push(p)},m=await ya(Y5,"the crown's wood");m&&await So.ready,Io=m&&Xu(Ku(So,m),{keep:pe?Pl(he)?Be.keep:Be.least:1,phone:pe});let h=[];t.traverse(p=>{p.isMesh&&h.push(p)});let d=[],l=performance.now();for(let p=0;p<h.length;p++){let E=h[p];performance.now()-l>4&&(gt({type:"stage",stage:"building",frac:p/h.length}),await An(),l=performance.now()),Z0=performance.now();let M=performance.now();await c(E),We&&d.push([E.name,Math.round(performance.now()-M)])}We&&(Me.visits=d.sort((p,E)=>E[1]-p[1]).slice(0,8)),Me.visited=performance.now(),xe.add(t),At.push(t),Oe.doors=(()=>{let p=t.getObjectByName(ce.nodes.house);return p?ho.map(E=>p.localToWorld(new X(...E.at))):[]})(),n&&(Oe.view=bh(n,_t)),Oe.door=Oe.doors[0]||null;{let p=t.getObjectByName(ce.nodes.house);if(p){p.updateWorldMatrix(!0,!1);let E=p.matrixWorld.clone().invert(),M=new X;kt.setKeepOut((T,A)=>(M.set(T,p.matrixWorld.elements[13],A).applyMatrix4(E),M.x>-5.3&&M.x<8.32&&M.z>-8.18&&M.z<1.16))}}Pp(Oe,{phone:$5,still:ke.has("capture"),off:ke.has("nohouse"),plain:$i,ktx2Code:()=>Ci?Promise.resolve():I0(),decodeWorkers:rg,letGo:()=>Eo.releaseMovement(),withTextures:async()=>new hs().setMeshoptDecoder(So).setKTX2Loader(await t2(Ci||I0())),room:()=>({yieldTask:An,THREE:He,scene:xe,still:Lt,levelsWorker:ke.has("nolevels")?null:new URL("./simplify-worker.js?v="+lo,import.meta.url).href,root:t,collide:io,memoryTier:pe,lookat:Fi,pose:ke.get("interior"),renderer:he,camera:me,fly:Pt,clipAlso:[ce.nodes.meadow,ce.nodes.island],roof:{box:Vr,names:ce}})}),(ke.has("interior")||We&&ke.has("scroll"))&&Oe.load();let f=()=>{--Q0===0&&So.useWorkers?.(0),tr&&tr.dispose()},i=async()=>{let p=M=>gt({type:"stage",stage:"warming",frac:M}),E;for(let M=0;M<2;M++)try{p(.035),E=await(Ai||(or||k2()).then(T=>Ch(T,el)));break}catch(T){console.warn("meadow load",T),await Promise.allSettled([zs(M2.abs),zs(Kh)])}finally{Ai=or=null}if(f(),!E){Np("The meadow could not load.");return}{p(.09);let M=E.scene;E=null,M.userData.terrainProfile!==nr.version&&console.warn("meadow: terrain profile "+M.userData.terrainProfile+" vs the core's "+nr.version);let T=[];M.traverse(A=>{A.isMesh&&T.push(A)});for(let A of T)await Li(),await c(A);if(p(.19),je&&je.clearMeadow(M,r1),_a(M,new Set),Xo.length&&!ke.has("capture")){M.updateMatrixWorld(!0);let A=Xo[0].mesh,D=s1().filter(L=>L!==A.material).map(L=>h1(A,L));await As(He,he,xe,M,D,"meadow",null,L=>p(.19+.19*L)).catch(L=>console.warn("meadow staging",L)),_1(M)}xe.add(M),At.push(M),Me.meadowReady=performance.now(),e1().then(A=>{A&&console.info(`cache: ${A} old world file${A>1?"s":""} removed`)})}};{let p=null,E=null;if(t.traverse(T=>{T.isMesh&&T.userData.treeBark&&(p=T),T.isMesh&&T.userData.treeCards&&(E=T)}),E&&Io){let T=Cu(E.geometry,"_leaf_seed");pe&&Pl(he)?Ui=ed(E):x2=Zu(E),Kr.attach(E,A=>T.getX(A),!0,Ui)}p&&Io&&(p.userData.lod={near:p.geometry.index,far:Io.far,on:"near"},fn.add(p),H0(p,Io.far));let M=p&&await ya(Q5,"the tree's foot");if(M&&(await So.ready,Ph=Cf(p,Of(So,M),pe)),p&&!p.castShadow){let T=N1(p.geometry.attributes.position,[31.38,Wf+.5,-3.01],10.5);T&&(xe.add(T),Kt.push(T))}}Me.twigs=performance.now(),await An();let u=Bf(t,ce);if(u){if(Zt.has("warp"))for(let p of u.spots)p.add(S2(p,Vr));B0("setRoof",u.spots,u.yaw)}t.traverse(p=>{p.isMesh&&p.material?.name===ce.materials.chimneyFlue&&p.material.color.setHex(1971729)});{let p=t.getObjectByName(ce.nodes.house),E=null;if(t.traverse(M=>{M.isMesh&&M.material?.name===ce.materials.doorStep&&(E=M)}),p){p.updateWorldMatrix(!0,!1);let M,T,A=[];p.traverse(C=>{C.material?.name?.startsWith(ce.prefixes.houseWindow)&&C.geometry.attributes.position.count===4&&A.push(C),C.material?.name===ce.materials.houseRearDoor&&(M=C),C.material?.name===ce.materials.housePaintRetint&&(T=C)}),mp(t,ce,p);let D=hd(),L=Ti=z1();for(let C of[D,L])$s(C.material,it,Pe,qt,Mt,null,C===L),C.userData.houseWarp=!0,C.castShadow=!0,C.userData.keepPainted=!0,p.add(C),fn.add(C);D.userData.seenThrough=()=>!!window.HOUSE_WALK?.ajar,vd(D.material);let P=C=>go(C,it,Pe,Mt);Od(He,P,p,A,!0);{let C=p.getObjectByName("window_beads");C&&kr(C.geometry)}[T,M].forEach((C,j)=>{if(C)for(let U of jd(C,ho[j],P,p,{uWindowSky:G0,uSkyShift:Gt.shift,uSkyNear:Gt.near}))Ja?.add(U)});let{w:F,d:H}=_s,I=p.localToWorld(new X(_s.x,0,_s.z)),W=new X(1,0,0).transformDirection(p.matrixWorld),R=new X(0,0,1).transformDirection(p.matrixWorld),B=new ze(W.x,W.z).normalize();bo.c.value.set(I.x,I.z,B.x,B.y),bo.half.value.set(F/2+.06,H/2+.06),wt&&(wt.uniforms.uStoneFrame.value.copy(bo.c.value),wt.uniforms.uStoneHalf.value.set(F/2,H/2));let q=p.localToWorld(new X((_t.x[0]+_t.x[1])/2,0,(_t.z[0]+_t.z[1])/2));bo.hc.value.set(q.x,q.z,B.x,B.y),bo.hh.value.set((_t.x[1]-_t.x[0])/2-.42,(_t.z[1]-_t.z[0])/2-.42),wt&&(wt.uniforms.uHomeFrame.value.copy(bo.hc.value),wt.uniforms.uHomeHalf.value.copy(bo.hh.value)),E&&Xd({planks:E,house:p,slab:{w:F,d:H,at:I,x:W,z:R},light:C=>$s(C,it,Pe,qt,Mt),rear:ho.find(C=>C.tint&&C.frame===ce.materials.doorStep)})}}We&&console.info("shadow audit "+JSON.stringify(zi.map(p=>({name:p.name,...p.userData.shadowRole,movingDepth:!!p.customDepthMaterial}))));{let p=t.getObjectByName(ce.nodes.island),E=new Ye().setFromObject(p||t);yt.init(E)}if(window.S=xe,window.RENDERER=he,window.CAM=me,window.CTRL=ic,window.PHYS={Wind:jr,Grass:yt,Tree:Dt,Cloth:Fe,Part:Ii},L2(!0),Me.halve0=performance.now(),pe){let p=[];dl(xe,E=>p.push(E),ia);for(let E of p)Ds(E,1024)&&await Li()}Me.halve=performance.now();let y=Fo&&Fo.length?Mh(xe,Fo):[],v=ra&&ra.length?ki(ra):null,_=p=>!!p.material?.name?.includes(ce.substrings.bark),w=p=>!!p.userData.sashRanges||(p.name===ce.nodes.island||p.parent?.name===ce.nodes.island)&&!p.userData.lod?.far||!!p.geometry.attributes._leaf_pivot||!!p.geometry.attributes._root3q||p===Fe.mesh||p===Fe.pending;if(un&&pn&&!ke.has("fulldetail")){Ir=A0(Fr(xe,1500,w));for(let{o:p}of Ir)(_(p)||p.name===ce.nodes.island||p.parent?.name===ce.nodes.island)&&(p.userData.keepThin=0)}let x=p=>!(p.userData.sashRanges||p.userData.lod||p.userData.within||Br(p,ce)>.25||p.name.includes(ce.substrings.bench)||["_leaf_pivot","_root3q","_flower_root"].some(E=>p.geometry.attributes[E])||p===Fe.mesh||p===Fe.pending),g=Ri?ki(Fr(xe,T0,p=>!x(p))):null;K0=c1(zi,ce),X0=[...K0],Ti&&(Ti.geometry.computeBoundingBox(),X0.push({mesh:Ti,drift:.35}));{let p=t.getObjectByName(ce.nodes.house);p&&(p.updateWorldMatrix(!0,!1),aa=bs(p.matrixWorld))}xe.traverse(p=>{let E=Br(p,ce);E&&Lt.add(p,E)});let b=_a(xe,new Set([(Fe.mesh||Fe.pending)&&(Fe.mesh||Fe.pending).geometry,...y.map(p=>p.geometry)]));if(console.info(`memory: ${(b/1048576).toFixed(0)} MB of CPU geometry copies released after upload`),Me.release=performance.now(),Zt.has("warp")){let p=Vr,E={uHB0:{value:p.min.clone()},uHB1:{value:p.max.clone()}},M=A=>{Object.assign(A.uniforms,E);let D=/uniform mat4 uShMatrix/.test(A.vertexShader)&&/vShCoord\s*=/.test(A.vertexShader);A.vertexShader=`uniform vec3 uHB0, uHB1;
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
          #include <project_vertex>`)},T=A=>{if(A.userData.warped)return;A.userData.warped=!0;let D=A.onBeforeCompile,L=A.customProgramCacheKey.bind(A);A.onBeforeCompile=(P,F)=>{D&&D(P,F),M(P)},A.customProgramCacheKey=()=>L()+"-warp",A.needsUpdate=!0};xe.traverse(A=>{if(!(!A.isMesh||!A.userData.houseWarp)){for(let D of Array.isArray(A.material)?A.material:[A.material])T(D);A.castShadow&&(A.customDepthMaterial?T(A.customDepthMaterial):(A.customDepthMaterial=new ls({depthPacking:as}),T(A.customDepthMaterial),A.userData.shadowStatic=!0))}})}let S=Ph;S&&(xe.add(S),At.push(S),Lt.add(S,1),fn.add(S));let k=null,z=null;if(wt&&Zt.has("grass")){let p=Qf(at,yt,o,je?.footprint,Bn.island);if(go(p.material,it,Pe,Mt,{leafy:!0}),xe.add(p),At.push(p),Lt.add(p,Br(p,ce)),z=dt(()=>import("./walk-plants-ZNL77PJL.js"),"the grass along the walk",3).catch(E=>(console.warn("the grass along the walk did not load",E),null)),ke.get("turf")!=="0"){let E=wt.uniforms.uGroundBox.value;er=Up(pe?"phone":"desk",{...wt.uniforms,...Ii.uniforms,uGardenBrush:$o(),uTurfSun:it,uWt:bt.t,uWindMean:bt.spd,uGustDir:bt.gust,uGrassLean:yt.uLean,uGrassFlut:yt.uFlut,uGrassTex:yt.uTex,uGrassMin:yt.uMin,uGrassSize:yt.uSize,uShMatrix:Pe.matrix,uShMap:Pe.map,uShNear:Pe.near,uShSize:Pe.size,uShOn:Pe.on,uShLite:Pe.lite},Gp(E,at,(M,T)=>Es(M,T,o,je?.footprint)),E),xe.add(er.group),At.push(er.group),We&&(window.TURF=er)}o&&(k=dt(()=>import("./door-corner-2J5TAADO.js"),"the flowers by the door",3).catch(E=>(console.warn("the flowers by the door did not load",E),null)));{let E=jf(at,Dn.level.value,(M,T,A)=>Es(M,T,o,je?.footprint)<A,pe,je?.SEAT);go(E.material,it,Pe,Mt),xe.add(E),At.push(E),Lt.add(E,.05),pe&&Kt.push(E)}{let E=_u(at,{level:Dn.level,time:bt.t},pe);go(E.material,it,Pe,Mt,{leafy:!0}),xe.add(E),At.push(E),E.userData.lod={near:E.geometry.index,far:new be(new E.geometry.index.array.constructor(0),1),on:"near"},Gr.add(E),Kt.push(E);let M=Eu(at,{level:Dn.level},pe);M.userData.lod={near:M.geometry.index,far:E.userData.lod.far,on:"near"},xe.add(M),At.push(M),Gr.add(M),Kt.push(M)}}(async()=>{gt({type:"stage",stage:"warming"});let p=Promise.resolve(null);je&&(p=je.build().catch(R=>(console.error("station failed",R),null)));let E=()=>(un&&!ke.has("fulldetail")?Pm(xe):[]).filter(R=>t0(R,me.position,.5*he.domElement.height*Math.abs(me.projectionMatrix.elements[5])));fn.update(me),Pi.update(me),Gr.update(me);try{St.prepare(xe,me,fl(He,xe,me,{without:E()}).now.filter(R=>R!==kt.insects.mesh&&R!==kt.insects.wings),ul(he,xe,Hn.light)).then(()=>{Me.ahead=performance.now()},R=>console.warn("shaders ahead",R))}catch(R){console.warn("shaders ahead",R)}Me.askedAhead=performance.now();try{await i()}catch(R){console.error("meadow",R),cn("The meadow could not load.");return}{let R=await ya(z,"the grass along the walk");R&&(S&&R.dampRoots(S,at),[o&&R.wallFoot(at,yt,o,pe,!0,tf.map(q=>q.foot)),S&&R.rootGrass(S,at,yt,pe),je&&R.campGrass((q,C)=>je?.ground(q,C)??at(q,C),yt,pe)].forEach((q,C)=>{q&&(go(q.material,it,Pe,Mt,{turf:!0}),xe.add(q),At.push(q),Pi.add(q),Lt.add(q,Br(q,ce)),pe&&C&&Kt.push(q))}));for(let B of R?[R.lipGrass,R.clover]:[]){let q=B(at,yt,wt.wear,(C,j,U)=>Es(C,j,o,je?.footprint)<U,pe);go(q.material,it,Pe,Mt,{turf:!0}),xe.add(q),At.push(q),Lt.add(q,.2),Kt.push(q)}}if(qo=await ya(k,"the flowers by the door")){Wi=qo.doorCorner(o,at,pe,()=>!!window.HOUSE_WALK?.ajar);let[R]=Wi.meshes;Qa(R.material,"cut"),xe.add(R),At.push(R),We&&(window.CORNER=Wi),Ni=qo.meadowDrifts(at,R.material,{light:pe,local:o,camp:je?.footprint});let[B]=Ni.meshes;xe.add(B),At.push(B),We&&Object.assign(window,{DRIFTS:Ni,FLOWERS:qo.flowersStanding}),await Promise.race([dt(()=>import("./perches-SCWNWNY4.js"),"where a butterfly sits").then(q=>q.flowersFor(kt,qo.flowersStanding(),yt,bt.t)).catch(q=>console.warn("no bee sits on the flowers",q)),new Promise(q=>setTimeout(q,1500))])}let M=await p;je&&M&&(fn.add(je.picnic),fn.add(je.seat)),await An(),fn.update(me),Pi.update(me),Gr.update(me);let T=E(),A=fl(He,xe,me,{hides:aa?.from(me.position)?(R,B)=>!B.userData.houseWarp&&aa.hides(R):null,boxes:R=>Lt.boxesNow(R),without:T});try{await St.prepare(xe,me,A.now,ul(he,xe,Hn.light))}catch(R){console.warn("compileAsync",R)}Me.compiled=performance.now();let D=[];if(dl(xe,R=>{!R.isDataTexture&&!R.isVideoTexture&&!R.isCubeTexture&&R.version&&R.image?.width&&R.image?.height&&R.image.complete!==!1&&D.push(R)}),await x1(he,D,R=>gt({type:"stage",stage:"warming",frac:.415+.15*R})),Me.uploaded=performance.now(),Me.programs=await y1(he,An),Me.bindings=performance.now(),!ke.has("capture")){let R=h.filter(B=>B.visible&&!B.isSkinnedMesh&&!B.geometry.userData.dynamic&&!Array.isArray(B.material)&&B.geometry.attributes.position?.count>=16e3);if(R.length){let B=q=>gt({type:"stage",stage:"warming",frac:.565+.185*q});await As(He,he,xe,new On,R,"island",null,B).catch(q=>console.warn("island staging",q))}}Me.staged=performance.now(),gt({type:"stage",stage:"warming",frac:.75}),document.hidden||await new Promise(R=>requestAnimationFrame(R));let L=performance.now();mc(),Me.warm=[Math.round(performance.now()-L)],gt({type:"stage",stage:"warming",frac:.94});let P=g1(he.getContext());if(Fe.pending){let R=Fe.pending,B=await Fe.prepare(R);Fe.pending=null,xe.add(B),At.push(B),B.receiveShadow=!0,B.castShadow=!pe,pe&&(Kt.push(B),R.castShadow=!0),Ja&&(B.userData.lod.fine=Fe.levels),ke.has("fulldetail")||(Ja||p2).add(B);let q=W1(j=>go(j,it,Pe,Mt));if(await St.prepare(xe,me,[q]),xe.add(q),At.push(q),fn.add(q),pe&&(q.castShadow=!1,Kt.push(q)),pe){let j=P1(B);xe.add(j),Kt.push(j)}let C=R.userData.lodPending;if(C&&un){R.userData.lodPending=null;for(let U of["near","far"])C[U]&&(C[U]=Fe.posts(C[U]));let j=ke.has("fulldetail")?null:C.fine?.map(({error:U,index:oe})=>({error:U,index:Fe.posts(oe)}));R.userData.lod={near:C.near,far:C.far,on:"near",...j&&{fine:j}},R.geometry.setIndex(C.near),un.add(R),j&&Ja?.add(R)}}await P,gt({type:"stage",stage:"warming",frac:1}),await An(),Me.warmed=performance.now(),ml(xe,he,ia),setTimeout(()=>ml(xe,he,ia),15e3),Me.ready=performance.now(),setTimeout(()=>Q1(he,to?512:1024).catch(R=>console.warn("the bark",R)).then(()=>(Me.bark=performance.now(),kt.sow().then(R=>w1(he,[...A.later,R].filter(Boolean),B=>St.prepareOne(B,xe,me))))).then(R=>{Me.allPrograms=[R,performance.now()]},R=>console.warn("later shaders",R)).then(()=>T.length&&As(He,he,xe,new On,T,"far off")).then(()=>ou(he,to?512:1024)).catch(R=>console.warn("the close tiles",R)).then(()=>{Me.tiles=performance.now()}),250),!ke.has("capture")&&!navigator.connection?.saveData&&setTimeout(()=>{let R=document.querySelector("meta[name=rooms]")?.getAttribute("content");R&&!ke.has("src")&&document.head.append(Object.assign(document.createElement("link"),{rel:"modulepreload",href:R,fetchPriority:"low"}))},4e3),je&&je.layout&&B0("setCamp",je.SEAT,je.layout),q5(),je&&M&&dt(()=>import("./host-E4L4JMAL.js"),"the fishing seat").then(({createSeat:R})=>{rt=R({renderer:he,camera:me,scene:xe,station:je,sea:co,pano:Gt.panoTex,warm:B=>St.prepare(xe,me,B),hours:()=>fo,moving:m2,lens:(B,q,C)=>{lc.hold=1-B,me.near=1.5+(C-1.5)*B,me.fov=Pt.fov0+(q-Pt.fov0)*B,Xi()},onChange:B=>{kt.setQuiet(B),B?Eo.releaseMovement():Eo.syncFromCamera()}}),rt&&Kt.push(rt.root),We&&(window.FISHSEAT=rt),rt&&ke.get("fish")==="seat"&&rt.sit()}).catch(R=>console.warn("the fishing seat did not load",R)),je&&We&&(window.STATION=je);let F=(R,B)=>Math.round(Me[B]-Me[R]);console.info(`load: fetch ${F("t0","fetched")} ms, parse ${F("fetched","parsed")} ms, build ${F("parsed","visited")} ms, finish ${F("visited","ready")} ms (warm-up included)`),window.T_LOAD=Me,$0=!!sa;let H=sa&&await lm(sa,{lookat:Fi,house:Oe,hours:uc});$0=!1;let I=document.getElementById("loading");if(I.style.opacity=0,setTimeout(()=>I.remove(),700),gt({type:"ready"}),T2.ready(),ca.ready(),H&&sa.bench&&qe.sit(!0),We&&ke.get("off")){let R=new Set(ke.get("off").split(","));if(R.has("post")&&R2(!1),R.has("mirror")&&(Ie.noMirror=!0),R.has("shadow")&&(he.shadowMap.enabled=!1),R.has("meadow"))for(let{mesh:B}of Xo)B.visible=!1;R.has("tree")&&xe.traverse(B=>{B.isMesh&&B.geometry.attributes._tree_id&&(B.visible=!1)}),R.has("water")&&co&&(co.visible=!1),console.info("off: "+[...R].join(", "))}if(dt(()=>import("./fish-body-PGZK5K2B.js"),"the fish").then(({fishGeometry:R})=>kt.leap.setBody(R())).catch(R=>console.warn("the fish did not load; none leaps",R)),v){for(let R of v)Lt.has(R.o)&&(R.corners=R.positions.slice());Me.lightenPending=!0,zh(v,{workerUrl:new URL("./simplify-worker.js?v="+lo,import.meta.url).href,ratio:0,later:Ur.add,fine:{errors:Nh,moving:[Fe.mesh,Fe.pending]}}).then(R=>{Me.mirrorFar=R;for(let B of v)B.o.userData.lod&&(Ri.add(B.o,Nh.at(-1)),Ur.add(()=>h2.add(B.o))),B.corners&&(Lt.levelsOf(B.o,B.corners),B.corners=null);console.info("mirror levels (desktop): "+R.map(B=>`${B[0]} ${B[1]} -> ${B[2]}`).join("; ")+` in ${R[0]?R[0][3]:0} ms`)},R=>console.warn("mirror levels failed; the mirror keeps every triangle",R)).then(()=>{let R=ki(Fr(xe,T0,B=>!x(B)||g.some(q=>q.o===B)).filter(B=>B.geometry.attributes.position.array));return D0([...g,...R].map(B=>({...B,attributes:[]})),{errors:Sh,workerUrl:new URL("./simplify-worker.js?v="+lo,import.meta.url).href,each:B=>{Lt.has(B.o)&&Lt.levelsOf(B.o,B.positions),B.o.userData.lod.fine&&Ri.add(B.o)}})}).then(R=>{Me.lake=R,console.info("the lake's levels (desktop): "+R.map(B=>B.join(" ")).join("; ")+` in ${R.ms} ms`)},R=>console.warn("no levels for the lake; it keeps every triangle",R)).finally(()=>{Me.lightenPending=!1})}let W=()=>{if(!Ir)return;let R=Fr(xe,1500,B=>w(B)||Ir.some(q=>q.o===B)).filter(B=>B.geometry.attributes.position.array);D0([...Ir,...A0(R)],{workerUrl:new URL("./simplify-worker.js?v="+lo,import.meta.url).href,each:B=>{B.o.userData.lod.fine&&Ur.add(()=>Ja.add(B.o)),Lt.has(B.o)&&Lt.levelsOf(B.o,B.positions)}}).then(B=>{Me.eyeLevels=B,console.info("eye levels (phone): "+B.map(q=>q.join(" ")).join("; ")+` in ${B.ms} ms`)},B=>console.warn("no eye levels; the near ones stay",B))};if(Fo?.length||W(),Fo&&Fo.length){Me.lightenPending=!0;let R=(Fe.mesh||Fe.pending)&&(Fe.mesh||Fe.pending).geometry;kh(Fo,y,{workerUrl:new URL("./simplify-worker.js?v="+lo,import.meta.url).href,far:{ratio:.04,error:.4},keep:new Set([R])}).then(B=>{Me.lightened=B;for(let q of Fo)q.userData.lod&&(Ur.add(()=>un.add(q)),Lt.levelsOf(q));console.info("lightened (phone): "+B.map(q=>`${q[0]} ${q[1]} -> ${q[2]} near / ${q[3]} far tris`).join("; ")+` in ${B[0]?B[0][4]:0} ms`)},B=>{console.warn("lightening failed; the phone keeps every triangle",B),_a(xe,new Set([(Fe.mesh||Fe.pending)&&(Fe.mesh||Fe.pending).geometry]))}).finally(()=>{Me.lightenPending=!1,Me.lighten=performance.now(),W()})}if(_o.readyAt||(_o.readyAt=performance.now()),pe){let R=new Tt,B=new Re,q=new uo;Fe.seen=()=>{let C=Fe.mesh;return!C||C.castShadow||!C.visible?!!C&&C.castShadow:(C.geometry.boundingSphere||C.geometry.computeBoundingSphere(),q.copy(C.geometry.boundingSphere).applyMatrix4(C.matrixWorld),q.radius+=1,B.multiplyMatrices(me.projectionMatrix,me.matrixWorldInverse),R.setFromProjectionMatrix(B),R.intersectsSphere(q))}}ke.get("tier")==="phone"&&Mo.wholeLadder()})()},e=>{zs(F0),console.error("island_world.glb failed to parse",e),cn("The island could not load.")});var z2=!0,St=oh({renderer:he,samples:We&&+ke.get("msaa")||(pe&&!rc?4:2),halfKuwahara:!1});o2=!0;v1(St.target);kt.overPost({renderer:he,post:St});We&&(window.POST=St);var T2=jp({renderer:he,scene:xe,extraTextures:ia,build:lo,overlay:ke.has("stats"),tier:()=>({memory:pe,touch:document.body.classList.contains("touch"),applied:_o.applied,ladderOn:_o.on}),load:()=>Me,targets:()=>{let e=he.domElement,t=[{name:"canvas",w:e.width,h:e.height,bpp:8}];if(t.push(...St.targets()),co){let n=co.getRenderTarget();t.push({name:"mirror",w:n.width,h:n.height,bpp:8})}return Hn.light&&Hn.light.shadow.map&&t.push({name:"shadow",w:Hn.light.shadow.mapSize.x,h:Hn.light.shadow.mapSize.y,bpp:8}),$r.cache&&t.push({name:"shadow cache",w:$r.cache.width,h:$r.cache.height,bpp:8}),t}});matchMedia("(prefers-reduced-motion: reduce)").matches&&(bt.on=!1);l2();function R2(e){z2=e}var{SUN:Hn,placeSun:ig,setLiveLight:L2,updateShadowMapSize:lg,updateShadowUniforms:cg}=mh({scene:xe,oilSun:it,plasterLive:Mt,visibleSunOn:sc,shadow:Pe,knobs:Ie}),$r=cf({renderer:he,light:Hn.light,knobs:Ie,on:Pe.on,near:Pe.near,lite:Pe.lite.value>.5});We&&(window.SHADOW_CACHE=$r);{let e=he.shadowMap,t=e.render,n=Dt,o=new ze,a=n.uBranch.value.map(()=>new ze);e.render=function(...s){if(!(pe&&Ie.shadowHold&&Ie.shadowEveryFrame!==!0)||!this.autoUpdate&&!this.needsUpdate)return t.apply(this,s);let r=n.uFlutter.value,c=[$e.heave.value,$e.roll.value,$e.pitch.value];o.copy(n.uTrunk.value),n.uTrunk.value.set(0,0),n.uBranch.value.forEach((m,h)=>{a[h].copy(m),m.set(0,0)}),n.uFlutter.value=0,$e.heave.value=$e.roll.value=$e.pitch.value=0;try{return t.apply(this,s)}finally{n.uTrunk.value.copy(o),n.uBranch.value.forEach((m,h)=>m.copy(a[h])),n.uFlutter.value=r,[$e.heave.value,$e.roll.value,$e.pitch.value]=c}}}if(We){let{installDevPanel:e}=await import("./dev-panel-STLPR57B.js");await e({Vector3:X,MathUtils:ao,camera:me,FLY:Pt,setCamMode:i2,restoreHero:cc,LOOKAT:Fi,HOME_DROP:a2,postMat:St.material,Wind:jr,WIND:bt,placeSun:ig,HORIZON:lc,applyHorizon:Xi,COLLIDE:io,groundY:at,windowVariants:Js,TERRAIN_PROFILE:nr,setPainterly:R2,setLiveLight:L2,VISIBLE_SUN:Yr,BUILD:lo})}var fg=document.getElementById("fps"),P0=0,O0=performance.now(),na=performance.now(),oa=0,qr=0,Za=to;for(let e of["pointerdown","pointermove","touchstart","keydown","wheel"])addEventListener(e,()=>{na=performance.now()},{passive:!0});var Fh=0,Di=performance.now(),C0=new X;function A2(){if(!Oe.door||Oe.state==="ready"||Oe.pending||ke.has("nohouse"))return;me.getWorldDirection(C0);let e=!1;for(let t of Oe.doors){let n=t.x-me.position.x,o=t.z-me.position.z,a=Math.hypot(n,o);a>30||Math.abs(me.position.y-t.y)>3||(Oe.state==="idle"&&a<20&&Oe.prefetch(),a<4.5&&n*C0.x+o*C0.z>.35*a&&(e=!0))}Oe.byDoor=e,e?Ao().show(Oe.state==="failed"?"try again":vf.in,()=>{Pt.on||i2("fly"),Eo.releaseMovement(),Oe.pending=!0,Ao().show("0%",null),Oe.state==="failed"&&(Oe.state="idle"),Oe.load()}):Ao().hide()}var Hi=b1(he.getContext()),Ih={position:new X,rotation:new ht,projection:new Re,w:0,h:0,remember(){this.position.copy(me.position),this.rotation.copy(me.quaternion),this.projection.copy(me.projectionMatrix),this.w=he.domElement.width,this.h=he.domElement.height},unchanged(){return this.w===he.domElement.width&&this.h===he.domElement.height&&this.position.distanceToSquared(me.position)<1e-8&&1-Math.abs(this.rotation.dot(me.quaternion))<1e-10&&this.projection.equals(me.projectionMatrix)}};he.setAnimationLoop(S1(e=>{if(!Me.ready||$0)return;let t=window.SCROLL;if(t?.busy&&(na=performance.now(),t.inside)){qr=oa=0,Di=na,t.frame(e);return}let n=Hi.ready(),o=performance.now(),a=Oe.pending&&Oe.state==="loading";if(a&&(Ao().show(Math.min(99,Math.round(100*Oe.progress))+"%",null),(!n||!Mo.resizePending)&&Ih.unchanged()&&(Hi.slow||Oe.view?.covered(me)))){qr=oa=0,Di=o;return}(Eo.active()||rt&&rt.moving)&&(na=o);let s=!(rt&&rt.busy)&&!fo?.busy&&!Gi?.day.on&&o-na>(Za?2e4:2e3),r=Ie.dragFps!==!1&&o-na<400,m=s&&window.HOUSE_WALK?.cat?.inAction()?Za?1e3/30:1e3/60:Za?1e3/20:1e3/30,h=a?1e3/12:s?m:Za&&!r?1e3/30:0;if(We&&(window.__rest={idle:s,minInterval:h,sinceInput:Math.round(o-na),touch:Za}),e>0||(e=o),h||(oa=0),h){if(e<oa-4)return;oa=e-oa>h?e+h:oa+h}let d=performance.now(),l=qr?e-qr:d-Di;qr=e;let f=l/1e3,i=Math.min(f,1/15),u=Math.min(f,.1);_o.on&&_o.readyAt&&d-_o.readyAt>3e3&&!s&&!a&&Mo.tierStep(l,d,Za?40:20),_o.readyAt&&T2.frame(l),Di=d,bt.on&&(Fh+=i,jr.step(i),yt.step(i),Dt.step(i),Fe.step(i)),bt.t.value=Fh,Gt.update(u),kt.parts.flock.others=qe.state!=="free"||!!fo?.busy,kt.update(u),qi?.update(u),n&&D2(),rt&&rt.busy?rt.tick(u):(Pt.on?f2(u):u2(u),A2(),qe.tick(u)),j0.step(),fo?.tick(u),Gi?.tick(u,qe.place?qe.state:"free"),Ii.update(me.position,d/1e3),d-O0>=500&&(fg.textContent=`${Math.round(P0*1e3/(d-O0))} fps \xB7 wind ${jr.U.toFixed(1)} m/s`,P0=0,O0=d),!Pt.on&&!(rt&&rt.busy)&&(ic.update(),c2(null)),rt&&rt.near(me.position),V5(),n&&(P0++,mc(e),t?.busy&&t.after(i),Oe.state==="loading"||Oe.state==="idle"&&Oe.byDoor?(Ih.remember(),Hi.submitted()):Hi.clear())}));var Bi=!0,qh=-1,Gh=0,J0=0;function D2(){Mo.resizeForFrame()&&(me.aspect=innerWidth/innerHeight,Pt.fov0=s2(me.aspect),rt?.busy||(me.fov=Pt.fov0),Xi(),qe.refit())}function mc(e=performance.now()){Mo.resizePending&&D2(),window.HOUSE_WALK?.cat?.advance(e),J0++,Ur.look(me);let t=.5*he.domElement.height*Math.abs(me.projectionMatrix.elements[5]),n=Kr.update(Math.hypot(me.position.x-Dt.cx,me.position.z-Dt.cz),t);if(Ui?.update(me,he),Kr.main(),x2?.update(me),pe){let r=un.update(me),c=performance.now();(Ie.shadowHold&&Ie.shadowEveryFrame!==!0?r||$r.stats.away||Math.abs(n-qh)>.05||c-Gh>4e3:Ie.shadowEveryFrame!==!1||(J0&1)===1)&&(Bi=!0,qh=n,Gh=c),he.shadowMap.autoUpdate=!1,he.shadowMap.needsUpdate=Bi,Bi=!1}fn.update(me)&&(Bi=!0),Ie.eyeLevel!==!1&&(h2||Ja)?.eye(me,t,Ie.eyePx),Pi.update(me),Gr.update(me),p2.update(me),Ie.insectSight!==!1?kt.insects.look(me):kt.insects.show(),Wi?.update(me,t),Ni?.update(me,t),mn&&(mn.swell.want=qe.place?.swell&&(qe.state==="seated"||qe.state==="in")?1:0),mn&&mn.updateCamera(me,Dn.level,rt?.busy,rt&&je.SEAT),lg(),cg(),zm(bt.t.value),Vi.value=Ie.lodOff?0:1,Ie.mirrorKeep!==void 0&&(dc.value=Ie.mirrorKeep),cl(me,1,Vi.value>=.5,Ie.lodRangeOff),er?.update(me,he);let o=window.HOUSE_WALK,a=(o?o.byClosedWall:Oe.byDoor)&&Ie.doorView!==!1&&Oe.view,s=Ie.roomView!==!1&&o?.windows;try{let r=Ie.sightLines===!1?null:K0;a&&a.begin(me,co,Xo,r),s&&s.begin(me,o.doors,he.shadowMap,At,co,Xo,Ie.roomInMirror?null:Kt,Ie.roomRanges!==!1,r,Oe.view,Ie.storeys!==!1?o.storeys:null),Ie.turfCut!==!1&&er?.cut(n2(me)),z2?St.render(xe,me,Ie):he.render(xe,me)}finally{P5(),s&&s.end(),a&&a.end()}}window.RENDER_ONCE=mc;We&&(window.BODIES=Lt);window.STEP=e=>{Pt.on?f2(e):u2(e),A2()};window.HOUSE=Oe;Uh();
