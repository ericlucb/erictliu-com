import{a as Ko,b as Df,c as Bf,d as Wf,e as Nf,f as Pf,i as Of,j as Yf}from"./chunk-ARHKWQ67.js";import{a as Es,b as cl,c as Cf}from"./chunk-4P7253IG.js";import{a as gs}from"./chunk-4XZFO4ES.js";import"./chunk-RT6XGDVD.js";import{a as rl,b as Cn,c as tf,d as ct,e as Fn,f as of,g as nf,h as af,i as Rf}from"./chunk-J6I2PUDY.js";import{a as Jc,c as ef,d as Hf,e as $f,g as Xf}from"./chunk-5ULEWGO4.js";import{a as uf,b as eo,g as Ff,h as If,j as qf,l as Gf,m as Uf,n as Vf,r as bn,s as Xo,t as ks,v as jf,w as zs,y as Kf}from"./chunk-RZBAYKD6.js";import{b as _1,c as E1}from"./chunk-AAEIPFEF.js";import{a as il}from"./chunk-7BJK746O.js";import{e as Ef,f as it,g as Mf,h as kf,i as bs,j as zf,k as Tf}from"./chunk-NXZV3RCW.js";import{a as Uc,b as Vc,c as $c,d as jc,e as Kc,f as Xc,g as Yc,h as Qc,i as Zc,j as ba,k as mr,l as hf,m as vf,n as xf,o as yf,p as bf,q as Sf,r as ys,u as _f,w as Lf,x as Af}from"./chunk-GEESD3PJ.js";import{A as r1,B as ml,C as s1,D as i1,E as l1,F as Ds,I as c1,M as f1,N as u1,O as m1,Q as d1,S as Ma,T as S1,U as hl,V as Ws,W as vl,a as nt,b as mf,c as df,d as yn,e as _a,f as Ea,g as Ss,i as _s,j as Ms,k as Qf,l as Zf,m as Ts,n as Rs,o as Jf,p as Ls,q as Yo,r as fl,s as e1,t as ul,u as As,v as Hs,w as t1,x as o1,y as n1,z as a1}from"./chunk-ED24EOHD.js";import{a as vo,c as ds}from"./chunk-CEUU3WP6.js";import{a as rf,b as sf,c as jo,d as vs,e as sl,f as xo,g as Mt,h as pf,i as Ao}from"./chunk-B57XIO7B.js";import{b as p1,d as h1,f as Bs,g as v1,h as x1,i as dl,j as pl,k as g1,l as w1,m as y1,n as b1}from"./chunk-FD5H5MO4.js";import"./chunk-4FWFXL7G.js";import{a as pt,b as ws,c as Sa,d as ll,e as gf,f as wf}from"./chunk-3U6JVE7L.js";import{a as ya,b as ur,c as lf,d as xs,e as cf,f as ff}from"./chunk-S6VOK5HU.js";import{d as hs}from"./chunk-LYDKNKXP.js";import{b as wn,c as Nt,d as wa,e as ps}from"./chunk-RIU5VS4J.js";import{a as De}from"./chunk-GBPPVT34.js";import{$ as is,$a as Bc,$b as qc,Ba as jt,C as Jt,Da as so,E as pa,Ea as cr,F as ha,Fa as be,G as _c,Ga as Rc,H as Ec,Ha as dt,I as xn,Ia as je,J as va,Ja as He,L as Mc,La as Lc,Ma as ot,Oa as cs,R as kc,Ra as Ac,Sa as At,Ta as ho,Ub as Cc,Wa as Hc,Wb as Fc,Xa as fs,Ya as us,Za as On,Zb as Ic,_a as Dc,aa as zc,ab as $o,ba as Lo,bb as Wc,c as hc,cb as fr,cc as Gc,e as vc,g as Xe,ga as ls,gb as gn,ha as al,i as xc,ib as Nc,ja as ro,ka as ke,l as gc,p as wc,pa as tt,qa as xa,r as yc,rb as Pc,sa as xt,ta as X,ua as Ke,ub as Oc,v as bc,va as po,w as Sc,wa as Tc,x as ss,xa as ze,z as da,za as ga,zb as ms}from"./chunk-R64ELLYF.js";import"./chunk-WOT6VMZA.js";var{sin:ka,cos:dr,abs:D2,PI:M1}=Math,pr={x:1.466,y:2.511,z:-8.026,pitch:.36},xl={x:[3.966,5.366],old:(e,t,n)=>(e>3.92&&e<4.01||e>5.32&&e<5.41)&&t>.64&&t<.87&&n>-8.09&&n<-7.8};function k1(){let e=ds({lod:!0}),t=5260085,n=8743241;function o(r,c,d,p,m,l,f,s=0){let u=[];for(let x of[-1,1])for(let _ of[-1,1])for(let w of[-1,1]){let v=_*m*.5,g=w*l*.5;u.push(vo(r+x*p*.5,c+v*dr(s)-g*ka(s),d+g*dr(s)+v*ka(s)))}function y(x,_,w,v,g){let b=e.point(u[x],f,g),S=e.point(u[_],f,g);e.face(b,S,e.point(u[w],f,g),e.point(u[v],f,g))}y(0,2,4,6,1),y(1,5,3,7,.68),y(0,1,2,3,.61),y(4,6,5,7,.84),y(2,3,6,7,1.23),y(0,4,1,5,.45)}let a=[8685940,8292471,8555900,7898229,8884603];for(let r of Uc)for(let c of[-1,1]){let d=r+c*Vc,p=Yc(d);for(let m=0;m<5;m++){let[l,f]=Qc(d,m),s=p+l,u=jc+f-l;o(d+(m-2)*$c,s+u*.5,Kc+.0305,.097,u,.061,a[(m+(c===1?2:0))%5])}for(let m of Xc){let l=p+m;o(d,l,-7.901,.5,.079,.039,7633766),o(d,l+.038,-7.926,.5,.009,.009,10921346),o(d-c*.117,l,-7.926,.31,.028,.011,t),e.tube(vo(d-c*.267,l-.038,-7.92),vo(d-c*.267,l+.038,-7.92),.014,.014,t,7);for(let f of[0,.19])e.blob(d-c*f,l,-7.935,.01,.01,.005,10059869,0,4)}}let i=pr.x;for(let r of[-1,1]){let c=i+.643*r;o(c,2.33,-7.837,.063,.394,.081,6902584),o(c,2.449,-8.046,.058,.062,.47,8020550,-pr.pitch),o(c,2.321,-8.036,.064,.063,.428,n,.56)}for(let r=0;r<10;r++){let c=i+(r-4.5)*.165,d=.011*dr(r*1.35)-.016*ka(r*M1/9);o(c,pr.y+d*.4,pr.z,.163,.044,.598+.016*ka(r*3),[8744275,9599835,9008734][r%3],-pr.pitch)}o(i,2.373,-8.289,1.683,.079,.054,7757896),o(i,2.417,-8.302,1.695,.019,.058,10127725);for(let r of xl.x){o(r,.706,-7.806,.062,.3,.052,6046258),o(r,.836,-7.964,.056,.04,.3,6703670);let c=7,d=.021,p=[];for(let m=0;m<=c;m++){let l=m/c*M1/2,f=.232,s=.594+f*ka(l),u=-7.826-.25*(1-dr(l)),y=vo(0,.25*ka(l),f*dr(l)).normalize(),x=.019+.007*D2(2*m/c-1);p.push([-1,1].map(_=>[-1,1].map(w=>vo(r+w*d,s+_*x*y.y,u+_*x*y.z))))}for(let m=0;m<c;m++){let[l,f]=[p[m],p[m+1]],s=6440757,u=.62+.4*m/c,y=(x,_,w,v,g)=>e.face(e.point(x,s,g),e.point(_,s,g),e.point(w,s,g),e.point(v,s,g));y(l[0][0],l[0][1],f[0][0],f[0][1],1.25-u*.5),y(l[1][1],l[1][0],f[1][1],f[1][0],u),y(l[0][1],l[1][1],f[0][1],f[1][1],.88),y(l[1][0],l[0][0],f[1][0],f[0][0],.88)}}return e.finish("Weathered shutters and rain board")}var B2=`
varying highp vec4 vCloth; varying highp vec4 vSewn; 
float wHash(vec2 p) { p = fract(p * vec2(.1031, .1030)); p += dot(p, p.yx + 33.33); return fract((p.x + p.y) * p.x); }
float wNoise(vec2 p) { vec2 i = floor(p), u = fract(p); u = u * u * (3. - 2. * u); return mix(mix(wHash(i), wHash(i + vec2(1., 0.)), u.x), mix(wHash(i + vec2(0., 1.)), wHash(i + 1.), u.x), u.y); }
float wBand(float v, float at, float half_, float px) { return clamp((half_ - abs(v - at)) / max(px, .0002) + .5, 0., 1.) * min(1., 2. * half_ / max(px, .0002)); }
${ef}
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
`,W2=`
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


  float away = vCloth.z * side * (vSewn.w > .5 ? -1. : 1.) * (gl_FrontFacing ? 1. : -1.), felt = mix(.42, 1., smoothstep(-.10, .22, away)); vec2 g = p; g.x += .16 * vCloth.z * smoothstep(.02, .30, p.y / h) * min(1., wide / .5);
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
`;function z1(e){let t=e.onBeforeCompile,n=e.customProgramCacheKey?.bind(e);return e.onBeforeCompile=(o,a)=>{t?.call(e,o,a),o.uniforms.uWashNight=Nt,o.uniforms.uWashGold=ps,o.vertexShader=`attribute vec4 aCloth, aSewn; varying highp vec4 vCloth; varying highp vec4 vSewn; 
`+o.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vCloth = vec4(aCloth.w < 1.5 ? (modelMatrix * vec4(position, 1.)).xyz : vec3(aCloth.xy * ${1e-4}, length(normal) - 1.), aCloth.w); vSewn = vec4(aSewn.xyz * ${1e-4}, aSewn.w);
 if (dot(transformedNormal, transformedNormal) < 1e-8) transformedNormal = vec3(0., 1., 0.);
 if (aCloth.w < 1.5 && vCloth.y < 1.17) { transformed.y -= .12 / length(modelMatrix[1].xyz); vCloth.y -= .12; }`),o.fragmentShader=B2+W2+o.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
 diffuseColor.rgb = washed(vCloth, vSewn);`)},e.customProgramCacheKey=()=>(n?n():"")+"-washing-cut",e}var{sin:In,cos:za,PI:A1,min:H1,max:D1,asin:N2}=Math,gl=A1*2,P2=(e,t,n)=>{let o=H1(1,D1(0,(n-e)/(t-e)));return o*o*(3-2*o)},qn={head:.046,crotch:.0066,foot:-.07,r:.0086,nip:.0032},T1=(e,t,n)=>[ct.mid[0]+e*ct.along[0]+(t+ct.off)*ct.across[0],n+Fn(e),ct.mid[1]+e*ct.along[1]+(t+ct.off)*ct.across[1]],R1=0,L1=1,O2=2,C2=3;function F2(){let e=hs(),t=qn.r,n=r=>{let c=r?13:6;of.forEach(([m,l,f],s)=>{e.id=s;let u=1+.05*In(s*5.1),y=za(l),x=In(l),_=za(f),w=In(f);e.shift=([b,S,k])=>{let z=b*y-k*x,h=b*x+k*y;return T1(m+z,S*_-h*w,S*w+h*_+Fn(m)-Fn(m+z))};let v=qn.head*u,g=r?[[v,1e-4],[v-6e-4,.004],[v-.0024,.0073],[v-.0054,.0094],[v-.0086,.0098],[v-.0118,.0088],[v-.0142,.007],[v-.0162,.0064],[v-.0184,.0067],[v-.022,.008],[.019,t],[.015,t],[qn.crotch,t]]:[[v,1e-4],[v-.004,.0088],[v-.01,.0096],[v-.016,.0064],[qn.crotch,t]];e.net(g.length-1,c,(b,S,k,z)=>{let[h,E]=g[z],M=b*gl;e.put([E*za(M),E*In(M),h],b,h,R1)}),r&&e.net(3,c,(b,S,k,z)=>{let h=b*gl,E=t+[2e-4,.001,.001,2e-4][z];e.put([E*za(h),E*In(h),[.0108,.011,.0182,.0184][z]],b,z/3,O2)});for(let b of[-1,1]){let S=r?[0,.1,.3,.55,.78,.92,.975,1]:[0,.5,1],k=(z,h)=>{let E=qn.crotch+(qn.foot*u-qn.crotch)*z,M=t*(1-.1*z)*(z>.9?Math.sqrt(D1(.1,1-((z-.9)/.108)**2)):1),T=.004+.003*P2(.55,1,z),A=N2(H1(.94,.003/M)),H=A+(A1-2*A)*h;return[M*za(H),b*(T+M*In(H)-.003),E]};e.net(S.length-1,r?10:4,(z,h,E,M)=>e.put(k(S[M],z),.5+b*(.05+.4*z),k(S[M],z)[2],R1)),e.net(S.length-1,1,(z,h,E,M)=>e.put(k(S[M],z),z,k(S[M],z)[2],L1)),r&&e.net(1,10,(z,h)=>{let E=k(1,z),M=k(1,.5);e.put(h?[0,(E[1]+M[1])/2,E[2]-8e-4]:E,z,h,L1)})}}),e.shift=m=>m,e.id=20;let d=r?140:40,p=r?9:4;e.net(d,p,(m,l)=>{let f=ct.end*(2*l-1),s=m*gl;e.put(T1(f,ct.r*za(s),ct.r*In(s)),m,f,C2)})};n(!0);let o=e.index.length;n(!1);let a=e.mesh("","",null,"","").geometry,i=a.index.array;return{geometry:a,near:new be(i.slice(0,o),1),far:new be(i.slice(o),1)}}var I2=`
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
`;function B1(e){let{geometry:t,near:n,far:o}=F2(),a=new so({side:Xe,fog:!0});t.setIndex(n),t.computeBoundingSphere(),a.name="line-pegs",e(a);let i=a.onBeforeCompile,r=a.customProgramCacheKey.bind(a);a.onBeforeCompile=(d,p)=>{i.call(a,d,p),d.vertexShader=`attribute vec3 made; attribute float own; varying vec4 vPeg; varying vec3 vPegAt;
`+d.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vPeg = vec4(made, own); vPegAt = position;`),d.fragmentShader=`varying vec4 vPeg; varying vec3 vPegAt;
`+I2+d.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
 diffuseColor.rgb = linePegs(vPegAt, vPeg);`)},a.customProgramCacheKey=()=>r()+"|line-pegs";let c=new He(t,a);return c.name="The line and its pegs",c.castShadow=!0,c.receiveShadow=!1,c.userData.keepPainted=!0,c.userData.lod={near:n,far:o,on:"near"},c}var Ns=.5,Sn=8;function q2(e,t,n){let[o,a,i]=t,r=Array.from({length:Math.ceil((n-a)/Ns)},()=>[]);for(let l=0;l<e.count;l++){let f=e.getY(l);if(f<=a||f>=n)continue;let s=e.getX(l),u=e.getZ(l);Math.hypot(s-o,u-i)<4&&r[Math.floor((f-a)/Ns)]?.push(s,u)}let c=[],d=o,p=i,m=1;return r.forEach((l,f)=>{for(let s=0;s<4;s++){let u=[];for(let _=0;_<l.length;_+=2)Math.hypot(l[_]-d,l[_+1]-p)<m*1.45+.08&&u.push(l[_],l[_+1]);if(u.length<16)return;let y=_=>{let w=u.filter((v,g)=>g%2===_).sort((v,g)=>v-g);return(w[Math.floor(w.length*.03)]+w[Math.floor(w.length*.97)])/2};d=y(0),p=y(1);let x=[];for(let _=0;_<u.length;_+=2)x.push(Math.hypot(u[_]-d,u[_+1]-p));m=x.sort((_,w)=>_-w)[x.length>>1]}c.push([d,a+(f+.5)*Ns,p,m])}),c}function W1(e,t,n){let o=q2(e,t,n);if(o.length<4)return null;let[a,i]=[o[0],o[o.length-1]];o.unshift([a[0],a[1]-1,a[2],a[3]*1.15]),o.push([i[0],i[1]+Ns,i[2],i[3]*.8]);let r=[],c=[];return o.forEach(([d,p,m,l],f)=>{for(let s=0;s<Sn;s++){let u=s/Sn*Math.PI*2;if(r.push(d+l*Math.cos(u),p,m+l*Math.sin(u)),!f)continue;let y=(f-1)*Sn+s,x=(f-1)*Sn+(s+1)%Sn;c.push(y,y+Sn,x,x,y+Sn,x+Sn)}}),G2("Trunk shade",r,c)}function N1(e){let t=new je,{geometry:n}=e;t.setAttribute("position",n.attributes.position),t.setIndex(e.userData.lod.sun||e.userData.lod.far),t.boundingSphere=n.boundingSphere;let o=P1("Laundry shade",t);return o.userData.shadowDynamic=o.userData.dynamic=!0,o}function G2(e,t,n){let o=new je;o.setAttribute("position",new dt(t,3)),o.setIndex(n);let a=P1(e,o);return a.userData.shadowStatic=!0,a}function P1(e,t){let n=new He(t,new so({colorWrite:!1,depthWrite:!1,side:Xe}));return n.name=e,n.castShadow=!0,n.layers.set(rf),n}function O1(e){return e.max.z-e.min.z>3?-1:e.max.z-e.min.z>e.max.x-e.min.x?3:e.max.y+e.min.y>4.9?1:e.min.z<-3.52?2:0}var C1=`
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
`;var F1=`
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
`;var Qo=`
float hwHash(vec2 p){ p=fract(p*vec2(123.34,456.21)); p+=dot(p,p+45.32); return fract(p.x*p.y); }
float hwNoise(vec2 p){ vec2 i=floor(p), f=fract(p); f=f*f*(3.-2.*f);
  return mix(mix(hwHash(i),hwHash(i+vec2(1.,0.)),f.x),mix(hwHash(i+vec2(0.,1.)),hwHash(i+vec2(1.)),f.x),f.y); }
float hwFbm(vec2 p){ return .55*hwNoise(p)+.30*hwNoise(p*2.07+vec2(7.1,3.3))+.15*hwNoise(p*4.13+vec2(1.7,9.2)); }
`,Gn=16,qt={rect:{value:Array.from({length:Gn},()=>new tt(0,0,-1,-1))},no:{value:new Float32Array(Gn)},span:{value:Array.from({length:4},()=>new ke(0,0))},kind:{value:new Float32Array(Gn)},n:0},hr=[];function I1(e,t=!1,n=-3.52,o=1.47){if(qt.n>=Gn)return;let a=e.max.x-e.min.x,i=e.max.z-e.min.z,r={rect:null,wall:0,kind:t?1:0,no:qt.n++};i<a?(r.rect=[e.min.x,e.min.y,e.max.x,e.max.y],r.wall=e.min.z>n?0:1):(r.rect=[-e.max.z,e.min.y,-e.min.z,e.max.y],r.wall=e.min.x<o?2:3),hr.push(r),hr.sort((c,d)=>c.wall-d.wall||c.no-d.no),hr.forEach((c,d)=>{qt.rect.value[d].fromArray(c.rect),qt.kind.value[d]=c.kind,qt.no.value[d]=c.no}),qt.span.value.forEach((c,d)=>c.set(hr.filter(p=>p.wall<d).length,hr.filter(p=>p.wall<=d).length))}var q1=`uniform vec4 uHwOpen[${Gn}]; uniform vec2 uHwOpenSpan[4]; uniform float uHwOpenNo[${Gn}], uHwOpenKind[${Gn}];
`,G1=`{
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
}`,U1=`{

  float tile=1.-smoothstep(.25,.80,length(fwidth(vec2((u+5.246)/.2685,vRoofLocal.y/.377))));
  #ifdef USE_MAP
  vec3 baseTile=sampledDiffuseColor.rgb*diffuse;
  outgoingLight*=mix(vec3(1.),softPic(map,vMapUv,5.).rgb*diffuse/max(baseTile,vec3(.018)),1.-.25*tile);
  #endif
}`,V1=`{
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
}`,$1=`{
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
}`;var vr={sun:{value:null},live:{value:0}},U2="vec3(.765,0.,.644)",Ta=mr.front,j1=.744,ft=e=>{let t=String(+e.toFixed(4)),n=/\./.test(t)?t:t+".";return e<0?`(${n})`:n},K1={day:[-.86,-1.42],low:[1.15,-.52]},go={rafter:-6.91+(xo[0].x[0]+xo[0].x[1])/2,bay:.558,half:.043,under:4.218,out:.25,tiles:4.4,lip:.255},wl=`

float thrown(vec2 p, vec4 r, float a, float b, vec2 lean){
  if(a>=b) return -1.;
  vec2 u=(p-r.xy)/lean, v=(p-r.zw)/lean, lo=min(u,v), hi=max(u,v); return (min(min(hi.x,hi.y),b)-max(max(lo.x,lo.y),a))*min(abs(lean.x),abs(lean.y)); }

float leafShade(vec2 p, float size, vec2 heart, vec2 r){ vec2 q=p/size, c=floor(q); float in_=-1.;
  for(int j=-1;j<=1;j++) for(int i=-1;i<=1;i++){ vec2 o=c+vec2(float(i),float(j)); float a=hwHash(o+3.7), b=hwHash(o+19.1); vec2 e=((o+.5)*size-heart)/r; if(b>1.45*(1.-dot(e,e))) continue;
    vec2 d=q-o-.5-.7*(vec2(hwHash(o+41.),hwHash(o+67.))-.5); float w=a*6.283, s=sin(w), k=cos(w); d=vec2(d.x*k+d.y*s,d.y*k-d.x*s)/mix(.75,1.15,b); float half_=.34*(1.-d.x*d.x/.52)*(1.+.35*d.x); in_=max(in_,min(half_-abs(d.y),.72-abs(d.x))); }
  return in_*size; }

float lampShade(vec2 p, vec2 lean, float soft){
  vec2 top=vec2(${ft(Ta.x)},${ft(Ta.y+.457)}), tip=top+lean*${ft(Ta.z-j1)}, q=p-vec2(${ft(Ta.x)},${ft(Ta.y)})-lean*${ft(Ta.z-j1)}; if(max(abs(q.x-.10*sign(top.x-tip.x)),abs(q.y-.37))>.47) return 0.;
  float x=abs(q.x), y=q.y, w=y<.0?mix(.028,.087,smoothstep(-.052,-.004,y)):y<.237?.074+.123*y:y<.317?mix(.134,.043,pow((y-.237)/.080,.62)):y<.340?.030:mix(.054,.007,clamp((y-.340)/.034,0.,1.));
  float in_=min(w-x,min(y+.052,.376-y)), bars=min(min(w-.012-x,abs(x-.5*w)-.0045),min(min(y-.006,.226-y),abs(y-.165)-.0045));
  float s=smoothstep(-soft,soft,in_)*(1.-.58*smoothstep(-soft,soft,bars)*step(.0,y)*step(y,.237));
  vec2 d=tip-top; float rod=min(length(p-top-d*clamp(dot(p-top,d)/dot(d,d),0.,1.))-.0085,max(abs(p.x-tip.x)-.0050,max(p.y-tip.y,tip.y-.090-p.y))); return max(s,smoothstep(soft,-soft,rod)); }

float castShade(vec2 p, float z, float px, float low){
  vec2 lean=mix(vec2(${K1.day.map(ft)}),vec2(${K1.low.map(ft)}),low); float down=-lean.y;

  p+=.009*(vec2(hwNoise(p*vec2(2.1,3.3)+3.),hwNoise(p*vec2(3.7,1.9)+17.))-.5)+.004*(vec2(hwNoise(p*vec2(13.,11.)+5.),hwNoise(p*vec2(9.,17.)+31.))-.5);
  p+=lean*z; float past=z+.004+.026*smoothstep(.0,.02,z);
  float in_=past>${ft(go.lip)}?-1.:p.y-(${ft(go.tiles)}-${ft(go.lip)}*down)+.020*abs(sin((p.x-lean.x*${ft(go.lip)})*14.6));
  float t=(${ft(go.under)}-p.y)/down; if(t>past&&t<${ft(go.out)}+.02){ float x=(p.x-lean.x*t-${ft(go.rafter)})/${ft(go.bay)}; in_=max(in_,min(${ft(go.half)}-abs(fract(x+.5)-.5)*${ft(go.bay)},(${ft(go.out)}-t)*down)); }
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
`;function Ra(e,t=.744,n="1.",o="vCastAt"){let a=e.onBeforeCompile,i=e.customProgramCacheKey.bind(e);return e.onBeforeCompile=(r,c)=>{a.call(e,r,c),Object.assign(r.uniforms,{uCastSun:vr.sun,uCastLive:vr.live,uCastLow:wn,uCastNone:Nt,...r.uniforms.uHwOpen?{}:{uHwOpen:qt.rect,uHwOpenSpan:qt.span,uHwOpenKind:qt.kind}}),r.vertexShader=`varying vec3 vCastAt;
`+r.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vCastAt=position;`),r.fragmentShader=`varying vec3 vCastAt; uniform vec3 uCastSun; uniform float uCastLive, uCastLow, uCastNone; uniform vec4 uHwOpen[16]; uniform vec2 uHwOpenSpan[4]; uniform float uHwOpenKind[16];
`+(/float hwNoise/.test(r.fragmentShader)?"":Qo)+wl+r.fragmentShader.replace("#include <opaque_fragment>",`
      { vec3 way_=normalize(cross(dFdx(vCastAt),dFdy(vCastAt))); if(vCastAt.z>${ft(t)}-.30&&abs(way_.z)>.35){ float px_=max(length(dFdx(vCastAt)),length(dFdy(vCastAt))), sun_=smoothstep(.10,.62,dot(${U2},normalize(mix(vec3(.840,.242,.485),uCastSun,uCastLive))))*(1.-uCastNone)*${n};
        if(sun_>.02) outgoingLight*=castTone(castShade(${o}.xy,${o}.z-${ft(t)},px_,uCastLow)*sun_,${o}.y); } }
      #include <opaque_fragment>`)},e.customProgramCacheKey=()=>i()+"-cast",e}var Ht=`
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
`;var Un={tile:{value:null},on:{value:0},dusk:Nt,hour:wa},V2=`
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
`;async function Y1(e,t){let n=ur(e,V2,t,"bark");await e.compileAsync(n.scene,n.camera),Un.tile.value=n.paint(!0,t<1024?2:8).texture,Un.on.value=1}var La={behind:[.3,.42],wide:[.66,.36],from:[1.25,1.75],to:[2.2,2.7]},Aa=e=>e.toFixed(2),Q1=`
float trunkShade(vec3 p, vec3 sun) {
  float level = max(length(sun.xz), .05); vec2 s = sun.xz / level, b = p.xz - vec2(29.507, -3.097);
  float behind = -dot(b, s), meets = p.y + behind * sun.y / level, wide = mix(${Aa(La.wide[0])}, ${Aa(La.wide[1])}, smoothstep(${Aa(La.from[0])}, ${Aa(La.from[1])}, meets));
  return smoothstep(${La.behind.map(Aa)}, behind) * (1. - smoothstep(wide - .08, wide, abs(dot(b, vec2(-s.y, s.x))))) * (1. - smoothstep(${La.to.map(Aa)}, meets)) * smoothstep(.96, .985, dot(s, vec2(.866, .500)));
}
`,Z1=`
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
`,yl={side:[-.921,.391],dusk:{dark:[.125,.078,.076],middle:[.36,.212,.186],lit:[.8,.4,.37],grass:[.085,.12,.06],edge:[.392,.162,.195],quiet:[.275,.117,.162]},night:{dark:[.072,.052,.06],middle:[.16,.118,.118],lit:[.66,.5,.57],grass:[.04,.075,.04],edge:[.205,.314,.418],quiet:[.125,.2,.28]}},X1={far:[.4,.34,.42],near:[.66,.5,.57]},Ho=e=>e.toFixed(3),Zo=e=>`vec3(${e.map(t=>t.toFixed(3))})`,Ha=e=>`mix(${Zo(yl.dusk[e])}, ${Zo(yl.night[e])}, night)`,Da={toward:2.92,half:.8,near:3.22},J1=`
uniform float uBarkHour; vec3 barkEdge = vec3(0.); float barkShine = 0.;
vec4 moonHash(vec2 p) { return fract(sin(vec4(dot(p, vec2(127.1, 311.7)), dot(p, vec2(269.5, 183.3)), dot(p, vec2(419.2, 371.9)), dot(p, vec2(77.3, 157.1)))) * 43758.5453); }
float moonSway(vec2 p, vec2 n, float seed) { vec2 i = floor(p), f = fract(p); f = f * f * f * (f * (f * 6. - 15.) + 10.); return mix(mix(moonHash(mod(i, n) + seed).x, moonHash(mod(i + vec2(1., 0.), n) + seed).x, f.x), mix(moonHash(mod(i + vec2(0., 1.), n) + seed).x, moonHash(mod(i + 1., n) + seed).x, f.x), f.y) - .5; }
vec2 moonStrokes(float r, float one) {
  vec2 w = barkAt + vec2(.115, 0.) * moonSway(barkAt * vec2(2., 3.), vec2(2., 3.), 301.) + vec2(.052, .012) * moonSway(barkAt * vec2(5., 8.), vec2(5., 8.), 307.), n = vec2(7., 3.), q = w * n, c = floor(vec2(q.x - .5, q.y)), got = vec2(0.);
  for (int j = -1; j <= 1; j++) for (int i = 0; i <= 1; i++) {
    vec2 o = c + vec2(float(i), float(j)); vec4 h = moonHash(mod(o, n) + 341.); vec2 at_ = o + .5 + (h.xy - .5) * vec2(.72, .95), to = q - at_;
    float there = mod(3.14159 * (at_.x / 7. - .0245 * at_.y), 6.28318); if (abs(there - ${Ho(Da.toward)}) > ${Ho(Da.half)} || abs(to.y) > .643 || abs(to.x) > .30) continue;
    vec4 k = moonHash(mod(o, vec2(14., 97.)) + 577.); if (k.z > .92) continue;
    float a = to.y * .7 / mix(.20, .45, k.x), across = abs(to.x * .4488 * r + .012 * sin(to.y * 4. + 6. * k.y)), wide = mix(.006, .015, k.w) * max(0., 1. - a * a), on_ = clamp((wide - across) / one + .5, 0., 1.) * min(1., 2. * wide / one);
    if (on_ > got.x) got = vec2(on_, smoothstep(${Ho(Da.near)}, ${Ho(Da.near+.06)}, there)); }
  return got;
}
vec4 barkEve(vec3 p, vec3 px, vec3 py, vec3 n, vec3 look, vec3 key, vec3 q, vec4 stroke, float own) {
  float night = smoothstep(.31, .42, uBarkHour) * (1. - smoothstep(.66, .74, uBarkHour)), one = length(abs(px) + abs(py)), w = clamp(9. * one, .012, .20);
  vec2 R, k = normalize(key.xz), side = vec2(${yl.side.map(Ho)}); float r, out_; vec4 s = barkTile(p, px, py, n, own, R, r, out_); s = mix(vec4(.5, .5, 0., 0.), s, uBarkOn);
  vec2 round_ = own > .5 ? normalize(n.xz + 1e-4) : normalize(mix(R, n.xz, .42)); vec3 t = q + vec3(.10, 0., .06) * q.y;
  float long_ = mossNoise(t * vec3(8.5, .62, 8.5) + 5.), pull = mossNoise(t * vec3(11., .50, 11.) + 23.), torn = .20 * (s.r - .5) + .16 * (s.g - .5);
  float lie = dot(round_, side) + .60 * (long_ - .5) + .36 * (s.r - .5) + .18 * (s.g - .5), dark = 1. - smoothstep(.46 - w, .46 + w, lie);

  float sunk = (1. - own) * max(1. - smoothstep(1.28, 1.78, p.y + .22 * (long_ - .5)), .9 * smoothstep(.80, 1.45, r));
  float laid_ = night < 1. ? mossNoise(t * vec3(25., 1.0, 25.) + 53.) + .22 * (s.g - .5) + .34 * (s.r - .5) : 0., need = mix(.84, .53, smoothstep(.42, 1.06, lie)) + .06 - .10 * smoothstep(1.9, 2.8, p.y) + .30 * sunk, lit = (1. - night) * (1. - dark) * smoothstep(need - .5 * w, need + .5 * w, laid_) * (1. - smoothstep(.1, .4, s.b));
  vec3 c = mix(${Ha("middle")} * mix(.72, 1.22, smoothstep(.44 - w, .44 + w, s.r)), ${Ha("dark")}, dark);

  float up = smoothstep(.60 - w, .60 + w, pull + torn), down = 1. - smoothstep(.40 - w, .40 + w, pull + torn);
  c *= 1. + (.22 + .24 * dark) * up - .30 * down + (.16 + .50 * dark) * (s.r - .5) + .26 * (s.g - .5); c = mix(c, ${Ha("lit")} * (1. + .22 * (s.g - .5)), lit);
  if (night > 0. && own < .5 && out_ < 1. && dot(R, vec2(${Ho(Math.cos(Da.toward))}, ${Ho(Math.sin(Da.toward))})) > .42) { vec2 m = moonStrokes(r, one); c = mix(c, mix(${Zo(X1.far)}, ${Zo(X1.near)}, m.y) * (1. + .16 * (s.g - .5)), m.x * night * (1. - out_) * (1. - .75 * smoothstep(.3, .7, s.b)) * uBarkOn); }

  float some = smoothstep(.44, .56, mossNoise(q * vec3(3.3, .75, 3.3) + 41.)), ends = 1. - smoothstep(.36, .44, pull);
  c *= 1. - .70 * s.b * max(ends, mix(.42, some, dark));

  float turn_ = .21 * (1. - night), over = abs(dot(n, look)); vec2 across = normalize(vec2(-look.z, look.x) + 1e-4), at_ = vec2(k.x - turn_ * k.y, k.y + turn_ * k.x); float hand = dot(across, at_), way = smoothstep(.04, .20, abs(hand)) * mix(smoothstep(.50, .74, dot(R, across) * sign(hand)), smoothstep(-.1, .2, dot(n.xz, at_)), out_);
  float in_ = max(mix(.22, .11, out_) * (1. - sqrt(max(0., 1. - over * over))), mix(.20, .40, out_) * over * one / max(fwidth(over), 1e-5)), dab = mossNoise(vec3(q.x * 1.5, q.y * 4.2, q.z * 1.5) + 77.) + .30 * (s.g - .5) + .22 * (s.r - .5);
  float wide = mix(.060, .030, out_) * smoothstep(.32, .54, dab) * way, e = smoothstep(.002, .008, wide) * (1. - smoothstep(wide - .7 * one - .002, wide + .7 * one + .002, in_)) * (1. - smoothstep(.15, .45, s.b));
  c = mix(c, ${Ha("grass")} * (.75 + .5 * s.g), sunk * mix(.50, .72, night)); e *= 1. - night;
  barkEdge = mix(${Ha("quiet")}, ${Ha("edge")}, smoothstep(1.70, 2.05, p.y));
  return vec4(c, e);
}
`,_n={from:[.055,.114],to:[.88,.93],side:[-.866,.5],dark:[.17,.098,.14],middle:[.265,.125,.078],gold:[.415,.285,.165],green:[.15,.165,.03]},eu=`
float barkLowSun() { return smoothstep(${_n.from.map(Ho)}, uBarkHour) * (1. - smoothstep(${_n.to.map(Ho)}, uBarkHour)); }
vec3 barkLow(vec3 p, vec3 px, vec3 py, vec3 n, vec3 q, float seen, float own) {
  vec2 R; float r, out_, a_, one = length(abs(px) + abs(py)), w = clamp(9. * one, .012, .20); vec4 s = mix(vec4(.5, .5, 0., 0.), barkTile(p, px, py, n, own, R, r, out_), uBarkOn);
  vec2 round_ = own > .5 ? normalize(n.xz + 1e-4) : normalize(mix(R, n.xz, .42)); vec3 t = q + vec3(.10, 0., .06) * q.y;
  float long_ = mossNoise(t * vec3(8.5, .62, 8.5) + 5.), pull = mossNoise(t * vec3(11., .50, 11.) + 23.), torn = .20 * (s.r - .5) + .16 * (s.g - .5);
  float lie = dot(round_, vec2(${_n.side.map(Ho)})) + .80 * (long_ - .5) + .36 * (s.r - .5) + .18 * (s.g - .5) - 1.4 * (1. - smoothstep(.25, .70, seen)), dark = 1. - smoothstep(.42 - w, .42 + w, lie), lit = smoothstep(.80 - w, .80 + w, lie);
  vec3 c = mix(mix(${Zo(_n.middle)}, ${Zo(_n.gold)}, lit), ${Zo(_n.dark)}, dark);
  float up = smoothstep(.60 - w, .60 + w, pull + torn), down = 1. - smoothstep(.40 - w, .40 + w, pull + torn);
  c *= 1. + (.26 + .22 * dark) * up - (.28 + .10 * dark) * down + (.44 + .36 * dark) * (s.r - .5) + (.24 + .12 * dark) * (s.g - .5);
  float ridge = abs(mossNoise(t * vec3(13., .55, 13.) + 61.) + .10 * (s.g - .5) - .5), wide = .034 * smoothstep(.28, .62, 1. - long_ + .5 * (s.r - .5)), v = clamp(5. * one, .006, .10);
  c *= 1. - .52 * (1. - smoothstep(wide - v, wide + v, ridge)) * smoothstep(.0, .02, wide);
  float some = smoothstep(.50, .60, mossNoise(q * vec3(4., 1.1, 4.) + 41.)), knot = s.b * max(some, .75 * dark), lip = 0.; vec2 b_;
  if (some * s.a > .04 && s.b < .9 && dark < .9) lip = uBarkOn * some * max(0., barkTile(p + vec3(0., .020, 0.), px, py, n, own, b_, a_, a_).b - s.b);
  c *= 1. - .68 * knot; c = mix(c, c * 1.5 + ${Zo(_n.gold.map(e=>e*.12))}, lip * (1. - .5 * dark));
  return mix(c, ${Zo(_n.green)} * (.45 + .75 * lit + .3 * (s.r - .5)), .55 * (1. - own) * (1. - smoothstep(1.30, 1.64, p.y + .16 * (s.r - .5))));
}
`;var xr={tile:{value:null},on:{value:0}},$2=`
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
`,j2=`
vec4 at(ivec2 p) { ivec2 n = textureSize(uFrom, 0); return texelFetch(uFrom, (p + n) % n, 0); }
float up(ivec2 p) { vec4 a = at(p); return (a.r + a.g / 255.) * 5.; }
vec4 paint(vec2 uv) {
  ivec2 p = ivec2(gl_FragCoord.xy), i = ivec2(2, 0); float m = 4. * 3. / float(textureSize(uFrom, 0).x); vec4 a = at(p);
  return vec4(clamp(.5 + .5 * .008 * vec2(up(p + i) - up(p - i), up(p + i.yx) - up(p - i.yx)) / m, 0., 1.), a.b, a.a);
}
`;async function tu(e,t){let n=ur(e,$2,t,"coat-height");await e.compileAsync(n.scene,n.camera);let o=n.paint(!1),a=ur(e,j2,t,"trowel",o.texture);await e.compileAsync(a.scene,a.camera),xr.tile.value=a.paint().texture,o.dispose(),xr.on.value=1}function ou(e,t,n=0){let o=new Int32Array(t*t),a=o.length,i=0,r=0,c=0;for(;c<a;){for(;r<24;)i|=(e[n++]|0)<<24-r,r+=8;let d=i>>>28,p=c+16<a?c+16:a;for(i<<=4,r-=4;c<p;c++){let m=0,l;for(;r<24;)i|=(e[n++]|0)<<24-r,r+=8;for(;(l=Math.clz32(~i))>=r;)for(m+=r,i=r=0;r<24;)i|=(e[n++]|0)<<24-r,r+=8;for(m+=l,i=i<<l<<1,r-=l+1;r<24;)i|=(e[n++]|0)<<24-r,r+=8;let f=d?m<<d|i>>>32-d:m;i<<=d,r-=d;let s=c%t;o[c]=(f&1?-(f+1>>1):f>>1)+(c<t?s?o[c-1]:0:s?o[c-1]+o[c-t]-o[c-t-1]:o[c-t])}}return o}function nu(e){let t=new DataView(e).getUint32(0,!0),n=JSON.parse(new TextDecoder().decode(new Uint8Array(e,4,t)).trimEnd()),o=new Uint8Array(e,4+t),a=ou(o,n.island.N),i=ou(o,n.ground.N,n.island.bytes),r=({N:c,x0:d,z0:p,cw:m,ch:l},f)=>{let s=new Float32Array(a.length);for(let u=0;u<s.length;u++)s[u]=(a[u]+(f?f[u]:0))/n.scale;return{N:c,x0:d,z0:p,cw:m,ch:l,h:s}};return{island:r(n.island),ground:r(n.ground,i),profile:n.profile}}function au(e){let t=e?.polygon;if(!Array.isArray(t)||t.length<3||t.length>32||!t.every(n=>Array.isArray(n)&&n.length===2&&n.every(Number.isFinite))||!Array.isArray(e.center)||e.center.length!==2||!e.center.every(Number.isFinite))throw new Error("Invalid boat waterline");if(!K2(e.center,t)||t.some(n=>Math.hypot(n[0]-e.center[0],n[1]-e.center[1])>2))throw new Error("Boat waterline exceeds shader bounds or has invalid winding");return e}function K2(e,t){return t.every((n,o)=>{let a=t[(o+1)%t.length];return(a[0]-n[0])*(e[1]-n[1])-(a[1]-n[1])*(e[0]-n[0])>=-1e-7})}var ru=`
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
`;var iu=e=>e.extensions.has("WEBGL_compressed_texture_etc")&&!e.extensions.has("EXT_texture_compression_bptc");function su(e){let t=new Uint8Array(e),n=new DataView(e),o=L=>n.getUint32(L,!0),a=o(48),i=o(64);if(o(12)||o(44)!==1||t[a+12]!==163||n.getUint16(a+10,!0)!==40||o(32)>1||o(36)!==1)throw new Error("not an opaque ETC1S picture");let r=o(20),c=o(24),d=o(40),p=0,m=0,l=0,f=0,s=(L,O)=>{p=L,m=L+O,l=f=0},u=L=>{for(;f<L;)l|=(p<m?t[p++]:0)<<f,f+=8;let O=l&(1<<L)-1;return l>>>=L,f-=L,O},y=L=>{for(;f<16;)l|=(p<m?t[p++]:0)<<f,f+=8;let O=L.of[l&L.mask],C=O>>>16;return l>>>=C,f-=C,O&65535},x=L=>{let O=0,C=0,D;do D=u(L+1),O|=(D&(1<<L)-1)<<C,C+=L;while(D>>L);return O},_=L=>{let O=Math.max(1,...L),C=new Uint32Array(1<<O),D=new Uint32Array(18),I=new Uint32Array(18);for(let W of L)W&&D[W]++;for(let W=1;W<17;W++)I[W+1]=I[W]+D[W]<<1;return L.forEach((W,R)=>{if(!W)return;let B=I[W]++,q=0;for(let G=0;G<W;G++)q=q<<1|B&1,B>>=1;for(;q<C.length;q+=1<<W)C[q]=W<<16|R}),{of:C,mask:C.length-1}},w=()=>{let L=u(14);if(!L)return null;let O=new Array(21).fill(0),C=[17,18,19,20,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15,16],D=u(5);for(let R=0;R<D;R++)O[C[R]]=u(3);let I=_(O),W=new Array(L).fill(0);for(let R=0;R<L;){let B=y(I);if(B<17)W[R++]=B;else if(B===17)R+=u(3)+3;else if(B===18)R+=u(7)+11;else{let q=B===19?u(2)+3:u(7)+7,G=W[R-1];for(;q-- >0;)W[R++]=G}}return _(W)},v=n.getUint16(i,!0),g=n.getUint16(i+2,!0),b=[o(i+4),o(i+8),o(i+12)],S=i+20+20*d,k=new Uint32Array(v),z=new Uint32Array(g);s(S,b[0]);{let L=[w(),w(),w()],O=w(),C=u(1),D=[16,16,16],I=0;for(let W=0;W<v;W++){I=I+y(O)&7;for(let R=0;R<(C?1:3);R++)D[R]=D[R]+y(L[D[R]<=9?0:D[R]<=21?1:2])&31;C&&(D[1]=D[2]=D[0]),k[W]=(D[0]<<3|D[1]<<11|D[2]<<19|(I<<5|I<<2|3)<<24)>>>0}}s(S+b[0],b[1]);{if(u(2))throw new Error("a shared palette");let L=u(1),O=L?null:w(),C=[0,0,0,0],D=[3,2,0,1];for(let I=0;I<g;I++){let W=0;for(let R=0;R<4;R++){let B=C[R]=L||!I?u(8):y(O)^C[R];for(let q=0;q<4;q++){let G=D[B>>2*q&3],$=4*q+R,V=$&7,te=$>>3;W|=(G&1)<<8*(3-te)+V|G>>1<<8*(1-te)+V}}z[I]=W>>>0}}s(S+b[0]+b[1],b[2]);let h=w(),E=w(),M=w(),T=w(),A=u(13),H=[];for(let L=0;L<d;L++){let O=Math.max(1,r>>L),C=Math.max(1,c>>L),D=O+3>>2,I=C+3>>2,W=new Uint32Array(2*D*I),R=new Uint32Array(A),B=i+20+20*L,q=A>>1,G=0,$=0,V=0,te=0,ne=0,ee=new Uint16Array(D),Z=new Uint8Array(D+1);s(o(80+24*L)+o(B+4),o(B+8));for(let re=0,ue=0;re<I;re++){let se=0;for(let ve=0;ve<D;ve++){ve&1||(re&1?$=Z[ve]:(te?(te--,$=V):($=y(h),$===256?(te=x(4)+2,$=V):V=$),Z[ve]=$>>4));let Q=$&3,J=ee[ve];$>>=2,Q===1?ne=J:Q===2?ne=se:Q===3&&(ne+=y(E),ne>=v&&(ne-=v)),se=J,ee[ve]=ne;let U;if(G)G--,U=g;else if(U=y(M),U===g+A){let F=y(T);G=(F===63?x(7):F)+2,U=g}if(U>=g){let F=U-g;U=R[F],F&&(R[F]=R[F>>1],R[F>>1]=U)}else R[q++]=U,q===A&&(q=A>>1);W[ue++]=k[ne],W[ue++]=z[U]}}H.push({data:new Uint8Array(W.buffer),width:O,height:C})}return{width:r,height:c,levels:H,srgb:t[a+13]===1&&t[a+14]===2}}var Ps=class{#e=null;#t="";#o=[];#n=typeof Worker>"u";#a(t){return this.#n?new Promise(n=>n(su(t))):(this.#e||(this.#t=URL.createObjectURL(new Blob([`const etcOf=${su.toString()};onmessage=({data})=>{try{const p=etcOf(data);postMessage(p,p.levels.map((l)=>l.data.buffer))}catch(e){postMessage({wrong:e.message})}}`],{type:"text/javascript"})),this.#e=new Worker(this.#t),this.#e.onmessage=({data:n})=>{let[o,a]=this.#o.shift();n.wrong?a(new Error(n.wrong)):o(n)},this.#e.onerror=n=>{for(let[,o]of this.#o.splice(0))o(new Error(n.message||"the pictures' worker stopped"))}),new Promise((n,o)=>{this.#o.push([n,o]),this.#e.postMessage(t,[t])}))}async _createTexture(t){let{width:n,height:o,levels:a,srgb:i}=await this.#a(t),r=new Pc(a,n,o,kc,ha);return r.minFilter=a.length>1?pa:Jt,r.magFilter=Jt,r.generateMipmaps=!1,r.needsUpdate=!0,r.colorSpace=i?Lo:zc,r}load(t,n,o,a){fetch(t).then(i=>{if(!i.ok)throw new Error(t+" "+i.status);return i.arrayBuffer()}).then(i=>this._createTexture(i)).then(i=>n?.(i)).catch(i=>a?.(i))}dispose(){this.#e?.terminate(),this.#t&&URL.revokeObjectURL(this.#t),this.#e=null,this.#t="";for(let[,t]of this.#o.splice(0))t(new Error("let go"))}};var En=.02,Ba=9.8,lu=new X(.84,.24,.485).normalize(),X2=`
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
  }`,Y2=`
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
  }`,cu=`
  float h3(vec3 p) { p = fract(p * .1031); p += dot(p, p.zyx + 31.32); return fract((p.x + p.y) * p.z); }
  float vn3(vec3 p) { vec3 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f);
    return mix(mix(mix(h3(i), h3(i + vec3(1, 0, 0)), f.x), mix(h3(i + vec3(0, 1, 0)), h3(i + vec3(1, 1, 0)), f.x), f.y),
               mix(mix(h3(i + vec3(0, 0, 1)), h3(i + vec3(1, 0, 1)), f.x), mix(h3(i + vec3(0, 1, 1)), h3(i + vec3(1, 1, 1)), f.x), f.y), f.z); }
  float fbm3(vec3 p) { return .55 * vn3(p) + .30 * vn3(p * 2.03 + 7.1) + .15 * vn3(p * 4.11 + 3.3); }`,fu=11,Q2=`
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
    float a = (id + .85 * h1(id)) * 6.2831853 / ${fu.toFixed(1)}, big = h1(id + 20.), V = sqrt(19.6 * uH * mix(.22, 1.15, big * big)), lean = mix(.20, .52, h1(id + 40.)), T = .05 + .07 * h1(id + 60.), late = (1. - v) * min(uS, T), s = uS - late, k = 1. - .72 * late / T;
    vO = vec3(cos(a), 0., sin(a)); float out_ = lean * (.35 + 1.15 * v * v); vec3 go = (vO * out_ + vec3(-vO.z, 0., vO.x) * (h1(id + 80.) - .5) * .5 * v + vec3(0., 1., 0.)) * V * k; p = vO * uR1 * .8 + go * s - vec3(0., 4.9 * s * s, 0.);
    vec4 w = modelViewMatrix * vec4(p, 1.); vec3 run = mat3(modelViewMatrix) * (go - vec3(0., 9.8 * s, 0.) + vO * .001); vec2 n = normalize(vec2(run.y, -run.x) + 1e-5);
    float wide = (.016 + .020 * big) * mix(1., .16, pow(v, .55)) * (1. - .5 * smoothstep(.08, .40, uS)) * (1. + 1.3 * smoothstep(.84, .93, v)) * (1. - smoothstep(.93, 1., v)) * smoothstep(0., .03, uS), least = .8 * uPx * -w.z; vPix = min(1., wide / least); w.xy += n * position.x * max(wide, least);
    vC = vec4(position.x, v, id, p.y); gl_Position = projectionMatrix * w;
  }`,Z2=`
  uniform float uS, uSeed; uniform vec3 uSun;
  varying vec4 vC; varying vec3 vO; varying float vPix;
  ${cu}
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
  }`;function J2(){let e=[],t=[],n=(a,i,r)=>{let c=e.length/3;for(let d=0;d<=i;d++)for(let p=0;p<=a;p++)e.push(p/a*2-1,d/i,r);for(let d=0;d<i;d++)for(let p=0;p<a;p++){let m=c+d*(a+1)+p;t.push(m,m+1,m+a+1,m+1,m+a+2,m+a+1)}};n(40,2,-1);for(let a=0;a<fu;a++)n(2,14,a);let o=new je;return o.setAttribute("position",new dt(e,3)),o.setIndex(t),o}var ev=`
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
  }`,tv=`
  varying vec2 vQ; varying float vA;
  void main() {
    float d = length(vec2(vQ.x, vQ.y * .9));
    float a = (1. - smoothstep(.55, 1., d)) * vA * .9;
    if (a < .03) discard;
    gl_FragColor = vec4(mix(vec3(.20,.38,.48), vec3(.92,.84,.66), step(-.05, vQ.y + .5 * vQ.x)), a);
    #include <colorspace_fragment>
  }`,ov=`
  uniform float uAge, uOpacity, uDay; varying vec2 vUv;
  void main() { float d = length(vUv - .5) * 2.; float a = (1. - smoothstep(.2, 1., d)) * uOpacity * uDay * (1. - uAge) * min(1., uAge * 8.);
    if (a < .01) discard; gl_FragColor = vec4(.93, .95, .97, a);
    #include <colorspace_fragment>
  }`,nv=`
  varying vec3 vW; varying vec2 vQ;
  void main() { vQ = position.xz * 2.; vec4 w = modelMatrix * vec4(position, 1.); vW = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }`,av=`
  uniform float uAge, uSeed, uOpacity; uniform vec3 uC;
  varying vec3 vW; varying vec2 vQ;
  ${cu}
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
  }`;function uu({scene:e,camera:t,rand:n=Math.random}){let o=(U,F)=>U+(F-U)*n(),a=0,i=[0,1,2].map(()=>{let U={uPhase:{value:0},uAmp:{value:.05},uFlex:{value:0},uSun:{value:lu},uSea:{value:En},uWet:{value:1}},F=new He(new je,new ot({uniforms:U,vertexShader:X2,fragmentShader:Y2,side:Xe,fog:!1}));return F.visible=!1,F.frustumCulled=!1,e.add(F),{mesh:F,u:U,leap:null}}),r=i[0].mesh,c=!1;function d(U){for(let F of i)F.mesh.geometry=U;c=!0}let p=J2(),m={value:.001},l=Array.from({length:6},()=>{let U={uS:{value:0},uR0:{value:.1},uR1:{value:.3},uH:{value:.3},uSeed:{value:0},uSun:{value:lu},uPx:m},F=new He(p,new ot({uniforms:U,vertexShader:Q2,fragmentShader:Z2,transparent:!0,depthWrite:!1,side:Xe,fog:!1}));return F.visible=!1,F.frustumCulled=!1,e.add(F),{mesh:F,u:U,t0:-1e9,life:1}}),f=new ms(.5,40).rotateX(-Math.PI/2),s=Array.from({length:6},()=>{let U={uAge:{value:0},uSeed:{value:0},uOpacity:{value:1},uC:{value:new X}},F=new He(f,new ot({uniforms:U,vertexShader:nv,fragmentShader:av,transparent:!0,depthWrite:!1,fog:!1}));return F.visible=!1,F.frustumCulled=!1,F.renderOrder=-1,e.add(F),{mesh:F,u:U,t0:-1e9,life:1,r:.5}}),u=new ho(1,1),y={value:1},x=Array.from({length:8},()=>{let U={uAge:{value:0},uOpacity:{value:.2},uDay:y},F=new He(u,new ot({uniforms:U,vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }",fragmentShader:ov,transparent:!0,depthWrite:!1,fog:!1}));return F.visible=!1,F.frustumCulled=!1,e.add(F),{mesh:F,u:U,t0:-1e9,life:1.3,p:new X,size:.4}}),_=160,w=new je,v=new Float32Array(_*12),g=[];for(let U=0;U<_;U++){v.set([-1,-1,0,1,-1,0,1,1,0,-1,1,0],U*12);let F=U*4;g.push(F,F+1,F+2,F,F+2,F+3)}w.setAttribute("position",new be(v,3)),w.setIndex(g),w.userData.dynamic=!0;let b=new be(new Float32Array(_*12),3),S=new be(new Float32Array(_*12),3),k=new be(new Float32Array(_*4).fill(-1e9),1),z=new be(new Float32Array(_*4),1);w.setAttribute("aP0",b),w.setAttribute("aV0",S),w.setAttribute("aT0",k),w.setAttribute("aSize",z);let h={uT:{value:0},uPx:m,uSea:{value:En}},E=new He(w,new ot({uniforms:h,vertexShader:ev,fragmentShader:tv,transparent:!0,depthWrite:!1,side:Xe,fog:!1}));E.frustumCulled=!1,E.visible=!1,e.add(E);let M=0,T=-1;function A(U,F,Y,fe=a){let me=M;M=(M+1)%_;for(let ce=me*4;ce<me*4+4;ce++)b.setXYZ(ce,U.x,U.y,U.z),S.setXYZ(ce,F.x,F.y,F.z),k.setX(ce,fe),z.setX(ce,Y);b.needsUpdate=S.needsUpdate=k.needsUpdate=z.needsUpdate=!0,T=Math.max(T,fe+1.7)}let H=null,L=0,O=[-1e9,-1e9,-1e9,-1e9];function C(U){H=U}let D=U=>U.reduce((F,Y)=>a-Y.t0>Y.life?Y:a-F.t0>a-Y.t0?F:Y,U[0]),I=new X,W=new X;function R(U,F,Y,fe,me=0){let ce=Y?1+.6*me:.45,K=Y?.8:.5,oe=D(l);oe.t0=a,oe.life=K,oe.mesh.position.set(U,En-.01,F),oe.mesh.visible=!0,oe.u.uR0.value=Y?.08:.04,oe.u.uR1.value=Y?.15*ce:.08,oe.u.uH.value=Y?o(.29,.38)*ce:o(.17,.24),oe.u.uSeed.value=n();let ie=D(s);ie.t0=a+(Y?.13:.07),ie.life=Y?3.2:2,ie.r=Y?.55*ce:.3,ie.mesh.position.set(U,En+.004,F),ie.u.uSeed.value=n(),ie.u.uC.value.set(U,En,F);let Ee=Math.round(Y?o(22,34)*Math.min(ce,1.4):o(8,12)),ye=oe.u.uR1.value;for(let Re=0;Re<Ee;Re++){let Te=o(0,Math.PI*2),Le=o(55,80)*Math.PI/180,Me=Y?o(1.5,3):o(1.1,2.2);I.set(U+Math.cos(Te)*ye*.8,En+o(.02,.12),F+Math.sin(Te)*ye*.8),W.set(Math.cos(Te)*Math.cos(Le)*Me+fe.x*.15,Math.sin(Le)*Me,Math.sin(Te)*Math.cos(Le)*Me+fe.z*.15),A(I,W,o(.015,.03),a+(Y?.06:0)+o(0,.05))}if(Y){let Re=D(x);Re.t0=a,Re.life=o(.7,1),Re.size=o(.35,.5)*ce,Re.p.set(U,En+o(.1,.2),F),Re.u.uOpacity.value=o(.03,.05)}if(H){let Re=L;L=(L+1)%4,H[Re].set(U,F,0,Y?1:.6),O[Re]=a}}let B=new xt,q=new xt,G=new ze,$=new X(0,1,0),V=new X(0,0,1),te=new X,ne=new X,ee=new X;function Z(U,F,Y=o(0,Math.PI*2)){let fe=c&&i.find(Be=>!Be.leap);if(!fe)return!1;let me=o(.5,.66),ce=o(.4,.75),K=.55*me,oe=ce+K,ie=Math.sqrt(2*oe/Ba),Ee=2*ie,ye=Ba*ie,Re=o(1.7,2.6),Te=Re/Ee,Le=(ye-Math.sqrt(ye*ye-2*Ba*K))/Ba,Me=n()<.55?o(.6,1):o(0,.3);return fe.leap={t0:a,L:me,dur:Ee,vy:ye,vh:Te,dir:new X(Math.cos(Y),0,Math.sin(Y)),x0:U,z0:F,depth:K,tOut:Le,tIn:Ee-Le,roll:(n()<.5?-1:1)*(.15+.75*Me),slap:Me,kick:n()<.5?-1:1,phase:o(0,6.28),crossed:0},fe.mesh.scale.setScalar(me),fe.mesh.visible=!0,!0}let re=[];function ue(U){if(!c)return!1;let F=a,Y=o(0,Math.PI*2),fe=null;for(let me of U){let ce=me===fe;fe=me,ce||(Y=o(0,Math.PI*2)),re.push({at:F,x:me.x+(ce?o(-1.6,1.6):0),z:me.z+(ce?o(-1.6,1.6):0),a:Y+o(-.5,.5)}),F+=ce?o(.25,1.1):o(.4,2.2)}return!0}function se(U,F,Y){return Y.set(U.x0+U.dir.x*U.vh*F,En-U.depth+U.vy*F-.5*Ba*F*F,U.z0+U.dir.z*U.vh*F)}function ve(U,F){let Y=U.leap,fe=a-Y.t0,me=U.u;if(fe>Y.dur+.25){U.leap=null,U.mesh.visible=!1;return}se(Y,fe,U.mesh.position);let ce=Math.max(0,fe-.05);ne.set(Y.dir.x*Y.vh,Y.vy-Ba*ce,Y.dir.z*Y.vh),G.lookAt(ne,te,$),B.setFromRotationMatrix(G);let K=Math.min(1,Math.max(0,(fe-Y.tOut)/Math.max(Y.tIn-Y.tOut,.01)));B.multiply(q.setFromAxisAngle(V,Y.roll*(K*K*(3-2*K)))),U.mesh.quaternion.copy(B);let oe=fe-Y.tOut,ie=fe<Y.tOut?1:Math.exp(-Math.max(0,oe)/.12);Y.phase+=F*(fe<Y.tOut?8:5)*6.2832,me.uPhase.value=Y.phase,me.uAmp.value=.1*ie+.012,me.uFlex.value=Y.kick*.5*(.15*Q(.55,.95,K)-.1*Math.exp(-Math.max(0,oe)/.1)*(fe>Y.tOut?1:0)),oe>0&&oe<.22&&n()<Math.min(1,F*50)&&(U.mesh.localToWorld(ee.set(0,0,-.42)),A(ee,ne.clone().multiplyScalar(.5).add(W.set(o(-.4,.4),o(-.2,.5),o(-.4,.4))),o(.025,.045))),Y.crossed===0&&fe>=Y.tOut&&(Y.crossed=1,se(Y,Y.tOut,I),R(I.x,I.z,!1,ne)),Y.crossed===1&&fe>=Y.tIn&&(Y.crossed=2,se(Y,Y.tIn,I),R(I.x,I.z,!0,ne,Y.slap))}function Q(U,F,Y){let fe=Math.min(1,Math.max(0,(Y-U)/(F-U)));return fe*fe*(3-2*fe)}function J(U){a+=U;for(let F=re.length-1;F>=0;F--)if(a>=re[F].at){let Y=re.splice(F,1)[0];Z(Y.x,Y.z,Y.a)}for(let F of i)F.leap&&ve(F,U);for(let F of l){let Y=(a-F.t0)/F.life;F.mesh.visible=Y>=0&&Y<=1,F.mesh.visible&&(F.u.uS.value=a-F.t0)}for(let F of s){let Y=(a-F.t0)/F.life;F.mesh.visible=Y>=0&&Y<=1,F.mesh.visible&&(F.u.uAge.value=Y,F.mesh.scale.setScalar(2*F.r*(.45+.55*(1-Math.pow(1-Math.min(1,Y*3),2)))))}for(let F of x){let Y=(a-F.t0)/F.life;F.mesh.visible=Y>=0&&Y<=1,F.mesh.visible&&(F.u.uAge.value=Y,F.mesh.position.copy(F.p).y+=.12*Y*F.life,F.mesh.quaternion.copy(t.quaternion),F.mesh.scale.setScalar(F.size*(.7+.6*Y)))}if(E.visible=a<T,h.uT.value=a,E.visible&&(m.value=2*Math.tan(t.fov*Math.PI/360)/(globalThis.innerHeight||720)),H)for(let F=0;F<4;F++){let Y=a-O[F];Y>4.5?H[F].w=0:H[F].z=Y}}return{fish:r,fishes:i.map(U=>U.mesh),setBody:d,setRipples:C,setDay(U){y.value=U},start:Z,school:ue,update:J,splash:R,parts:{crowns:l,foams:s,mists:x,drops:E},get active(){return re.length>0||i.some(U=>U.leap)},get ready(){return c}}}var{sin:Wa,cos:gr,PI:Na,min:Vn,max:$n,hypot:rv,abs:pu}=Math,bl=2*Na,sv=(e,t,n)=>e+(t-e)*n,iv=.4,lv=.02,cv=1.15,fv=new ze;var Pt=6,Pa=7,mu=[.9,1.02,1.08,1.04,.92,.66],uv=.088,du={full:[0,3,1,4,0,2,5,Pt,Pt,Pt,Pt,Pt,Pa,Pa],light:[0,3,1,4,2,Pt,Pt,Pt,Pa,Pa]},mv=[[0,.045],[.25,.25],[.5,.435],[.75,.58],[.91,.64],[.985,.61],[.99,.52],[.955,.4],[.915,.27],[.87,.135],[.815,.02],[.755,-.045],[.5,-.05],[.25,-.035],[0,-.03]],dv=[[0,.02],[.25,.065],[.5,.065],[.67,.02],[.755,-.09],[.768,-.23],[.725,-.375],[.635,-.5],[.505,-.59],[.355,-.62],[.215,-.575],[.105,-.45],[.045,-.29],[0,-.11]],pv=(e,t)=>{let n=e.length-1,o=Vn(n-1e-6,$n(0,t*n)),a=Math.floor(o),i=o-a,r=c=>e[$n(0,Vn(n,c))];return[0,1].map(c=>{let d=r(a-1)[c],p=r(a)[c],m=r(a+1)[c],l=r(a+2)[c];return .5*(2*p+(m-d)*i+(2*d-5*p+4*m-l)*i*i+(3*p-d-3*m+l)*i*i*i)})};function hv(e,t,n){let o=pv(t?dv:mv,n),a=(c,d)=>$n(0,1-pu(n-c)/d),i=$n(0,Vn(1,(o[0]-.35)/.3)),r=1;return e===1&&(r+=t?.13*a(.5,.09):.1*a(.34,.07)-.05*a(.46,.12)),e>=2&&e<=4&&(r+=i*(t?.022*gr(n*bl*11)+(e===2?0:.1*a(.5,.06)):.016*gr(n*bl*14)+.055*a(.41,.05)-.045*a(.56,.1))),e===5&&(r-=t?.05:.03*a(.4,.2)),[o[0]*r,o[1]*r]}function vv(e){let t={pos:[],nor:[],part:[],ink:[],index:[]},n={pos:[],nor:[],part:[],ink:[],index:[]},o=(r,c,d,p,m)=>(r.pos.push(...c),r.nor.push(...d),r.part.push(...p),r.ink.push(...m),r.pos.length/3-1);e.forEach((r,c)=>{let d=c*7%10/10,p=(l,f)=>l.forEach(([s,u,y,x,_],w)=>{let v=l[$n(0,w-1)],g=l[Vn(l.length-1,w+1)],b=-(g[1]-v[1])/(pu(g[0]-v[0])+1e-6);for(let S=0;S<f;S++){let k=S/f*bl,z=rv(1,b),h=o(t,[u*gr(k),x+y*Wa(k),s],[gr(k)/z,Wa(k)/z,b/z],[c,0,d,r],_);if(w){let E=h-f,M=h-S+(S+1)%f;t.index.push(E,M-f,h,M-f,M,h)}}}),m=(l,f,s)=>l.forEach((u,y)=>{let x=o(t,[u[0]-f,u[1],u[2]],[0,1,0],[c,0,d,r],s);o(t,[u[0]+f,u[1]+f,u[2]],[0,1,0],[c,0,d,r],s),y&&t.index.push(x-2,x-1,x,x-1,x+1,x)});if(r<6){let l=uv*mu[r],f=[[.3,.28,.24],[.22,.2,.1],[.05,.036,.03],[.105,.042,.022],[.15,.075,.03],[.15,.165,.26]][r],s=f.map(y=>y*.42),u=mu[r];p([[-.03,3e-4,3e-4,0,s],[-.0285,.0026,.0024,0,s],[-.024,.0033,.003,0,s],[-.0205,.0024,.0024,0,s],[-.016,.0044,.0044,4e-4,f],[-.008,.0054,.0052,6e-4,f],[-.001,.004,.004,0,f],[.004,.0032,.0031,0,s],[.014,.0036,.0034,-4e-4,s],[.026,.0026,.0025,-.0012,s],[.035,4e-4,4e-4,-.002,s]].map(([y,x,_,w,v])=>[y*u,x*u,_*u,w*u,v]),8);for(let y of[-1,1]){m([[y*.0014,.002,-.0275],[y*.007,.006,-.0385],[y*.012,.0085,-.048]].map(x=>x.map(_=>_*u)),42e-5*u,[.1,.075,.055]),m([[y*.0118,.0084,-.0476],[y*.013,.009,-.05]].map(x=>x.map(_=>_*u)),.0011*u,[.16,.1,.05]);for(let x of[-.016,-.009,-.003])m([[y*.003,-.003,x],[y*.009,-.004,x-.003],[y*.012,-.013,x-.001]].map(_=>_.map(w=>w*u)),4e-4*u,[.08,.06,.045])}for(let y of[-1,1])for(let x of[1,0]){let w=[.34,.72,1],v=x?5e-4:-.0085,g=o(t,[y*.0028*u,.0016,v*u],[0,1,0],[c,y*(1+x),0,r],[0,0,0]),b=w.map(S=>Array.from({length:27},(k,z)=>{let[h,E]=hv(r,x,z/26).map(T=>T*S),M=.055*Wa(Vn(1,h)*Na)+(x?0:.01);return o(t,[y*(.0028*u+h*l),.0016+M*l,v*u-E*l],[-y*.16*gr(Vn(1,h)*Na),1,0],[c,y*(1+x),S,r],[h,E,z/26])}));for(let S=0;S<26;S++){t.index.push(g,b[0][S],b[0][S+1]);for(let k of[0,1])t.index.push(b[k][S],b[k+1][S],b[k][S+1],b[k][S+1],b[k+1][S],b[k+1][S+1])}}}else if(r===Pt){let l=[.016,.014,.013],f=[.62,.37,.03],s=[.72,.68,.58];p([[-.018,3e-4,3e-4,-.001,l],[-.0172,.0034,.0032,-.001,l],[-.0135,.0043,.0042,-6e-4,l],[-.0112,.004,.004,0,f],[-.0085,.0068,.0066,8e-4,f],[-.0062,.0077,.0075,.001,l],[-.001,.0076,.0074,8e-4,l],[.0015,.0066,.0064,4e-4,f],[.004,.008,.0076,2e-4,f],[.0058,.0085,.0081,0,l],[.011,.0084,.0079,-8e-4,l],[.0128,.0078,.0074,-.0012,s],[.0168,.0052,.005,-.0024,s],[.019,4e-4,4e-4,-.0032,s]],10);for(let u of[-1,1]){m([[u*.0012,.0016,-.0168],[u*.0036,.0052,-.0205],[u*.0052,.0034,-.0238]],45e-5,l),[-.008,-.004,.001].forEach((y,x)=>m([[u*.0045,-.004,y],[u*.0085,-.0075,y+.001+.002*x],[u*.0075,-.0125,y+.003+.003*x]],x===2?.0013:7e-4,x===2?[.42,.22,.02]:l));for(let y of[0,1])a(c,u,y,y?.0125:.0185,y?.0052:.0068,[u*.0052,.0062,y?-.001:-.004],r,.28)}}else{let l=[.1,.3,.06],f=[.02,.2,.52],s=[.012,.022,.03],u=[.03,.16,.12],y=[[-.033,4e-4,4e-4,0,u],[-.032,.0048,.0036,0,u],[-.0285,.0062,.0046,0,u],[-.025,.005,.004,0,u],[-.0238,.0022,.0022,0,s],[-.0215,.0046,.0048,2e-4,l],[-.014,.0062,.0068,8e-4,l],[-.007,.0052,.0056,4e-4,l],[-.003,.0034,.0034,0,s]];for(let x=0;x<=18;x++){let _=x/18;y.push([_*.078,sv(.0032,.0021,_**.6)*(1+.22*$n(0,_-.8)*5),.0024,-.0016*Wa(_*Na*.9)-.004*_*_,x%2?f:x%4?[.016,.11,.3]:s])}y.push([.08,3e-4,3e-4,-.004,s]),p(y,8);for(let x of[-1,1]){m([[x*.001,-.004,.078],[x*.0026,-.0042,.0865]],9e-4,s);for(let _ of[0,1])a(c,x,_,.064,_?.0185:.015,[x*.003,.0062,_?-.005:-.015],r,_?-.1:.1)}}});function a(r,c,d,p,m,l,f,s){let u=f===Pt?7:12,y=-1;for(let x=0;x<=u;x++){let _=x/u,w=m*(f===Pt?Wa(Na*(.08+.88*_))**.7:Vn(1,.22+3.2*_)**.7*(1-$n(0,(_-.72)/.28)**2.2)**.5*(d?1-.25*_:.78+.22*_)),v=-s*p*_,g=[.38,-.62].map(b=>o(n,[l[0]+c*_*p,l[1]+.04*p*Wa(_*Na),l[2]+v-b*w],[0,1,0],[r,c*(1+d),_,f],[_*p,b*w,b>0?0:1]));y>=0&&n.index.push(y,y+1,g[0],y+1,g[1],g[0]),y=g[0]}}let i=r=>{let c=new je;for(let[d,p,m]of[["position",3,r.pos],["normal",3,r.nor],["part",4,r.part],["ink",3,r.ink]])c.setAttribute(d,new dt(m,p));return c.setIndex(r.index),c.boundingSphere=new po(new X,1e4),c};return{solid:i(t),clear:i(n)}}var xv=e=>`attribute vec4 part; attribute vec3 ink; uniform vec4 flyAt[${e}], flyHow[${e}]; uniform float flyClock, flyAll; varying vec4 vPart; varying vec3 vInk, vFace, vAt;
vec3 about(vec3 v, vec3 lean, float yaw) { float s = sin(lean.x), c = cos(lean.x); v = vec3(c * v.x - s * v.y, s * v.x + c * v.y, v.z); s = sin(lean.y); c = cos(lean.y); v = vec3(v.x, c * v.y - s * v.z, s * v.y + c * v.z); s = sin(yaw); c = cos(yaw); return vec3(c * v.x + s * v.z, v.y, c * v.z - s * v.x); }
void main() {
  int k = int(part.x + .5); vec4 a = flyAt[k], h = flyHow[k]; h.w *= flyAll; vec3 p = position, n = normal; vPart = part; vInk = ink;
  if (part.y != 0.) {
    float side = sign(part.y), hind = abs(part.y) - 1., up = h.z * (1. - .07 * hind), x = abs(p.x), root = .003, back = 0.;
    if (part.w > 5.5) { float bee = step(part.w, 6.5); up = mix(.10, .16 + mix(.34, .75, bee) * sin(flyClock * mix(47., 131., bee) + part.x * 2. + hind * mix(1.4, .4, bee)), h.z); back = bee * (1. - h.z) * 1.05; }
    float out_ = x - root, s = sin(back), c = cos(back), y0 = p.y, z = p.z; p.x = c * out_; p.z = z + s * out_; float t = sin(up), u = cos(up); x = p.x; p = vec3(side * (root + x * u - (y0 - .0016) * t), .0016 + x * t + (y0 - .0016) * u, p.z); x = abs(n.x) * sign(n.x * side); n = vec3(side * (x * u - n.y * t), x * t + n.y * u, n.z);
  }
  p = about(p * h.w, h.xyz, a.w) + a.xyz; vFace = about(n, h.xyz, a.w); vAt = p; vec4 e = viewMatrix * vec4(p, 1.); gl_Position = h.w < .01 ? vec4(2., 2., 2., 1.) : projectionMatrix * e;
}`,hu=`const vec3 SUN = vec3(.840, .242, .485);

vec3 daylight(vec3 n, float thin) { float d = dot(n, SUN), lit = max(smoothstep(-.02, .13, d), .74 * thin * smoothstep(.02, .20, -d)); return mix(vec3(.47, .52, .70), vec3(1.25, 1.12, .91), lit) * (.93 + .07 * n.y); }`,gv=`float wpSpot(vec2 q, vec2 at, vec2 r, float px) { float d = length((q - at) / r); return 1. - smoothstep(1. - px / r.x, 1. + px / r.x, d); }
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
}`,wv=`varying vec4 vPart; varying vec3 vInk, vFace, vAt; ${hu}
${gv}
void main() { vec3 n = normalize(vFace), look = normalize(cameraPosition - vAt), c; vec3 wide = fwidth(vInk); float thin = 0.;
  if (part_wing(vPart.y)) { float back = step(dot(n, look), 0.); c = wingPaint(vPart.w, vInk.xy, vPart.z, vInk.z, abs(vPart.y) - 1., back, max(wide.x, wide.y)); if (back > .5) n = -n; thin = vPart.w < 1.5 ? .85 : .40; }
  else { c = vInk; float nap = pow(1. - max(dot(n, look), 0.), 2.); c += (c * .8 + .012) * nap; if (vPart.w > 6.5) c += vec3(.05, .09, .10) * pow(max(dot(n, normalize(look + SUN)), 0.), 24.) * 4.; }
  gl_FragColor = vec4(c * daylight(n, thin), 1.);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`.replace("part_wing(vPart.y)","abs(vPart.y) > .5"),yv=`varying vec4 vPart; varying vec3 vInk, vFace, vAt; ${hu}
void main() { vec3 n = normalize(vFace), look = normalize(cameraPosition - vAt); if (dot(n, look) < 0.) n = -n; float px = max(fwidth(vInk.x), fwidth(vInk.y)), t = vPart.z, bee = step(vPart.w, 6.5), x = vInk.x, y = vInk.y, hold = 1. - smoothstep(.0006, .0016, px);
  float lead = 1. - smoothstep(.03, .07, vInk.z), trail = smoothstep(.96, .99, vInk.z), rib = 1. - smoothstep(.00022, .00045 + px, abs(y - .0012 - .10 * x * (1. - bee))), rib2 = 1. - smoothstep(.0002, .0004 + px, abs(y + .0022 + .06 * x)), cell = 0.; vec2 g = vec2(x / .0031 + .5 * mod(floor(y / .0023), 2.), y / .0023), f = abs(fract(g) - .5); cell = smoothstep(.40, .47, max(f.x, f.y)) * hold * (1. - bee);
  float vein = clamp(max(max(lead, trail * .5), max(max(rib, rib2) * .8, cell * .55)), 0., 1.), mark = (1. - bee) * step(.80, t) * step(t, .875) * step(vInk.z, .24); vec3 film = mix(vec3(.60, .66, .62), vec3(.78, .60, .28), (1. - bee) * (.35 + .4 * t)), c = mix(film, vec3(.045, .036, .028), max(vein, mark)); float shine = pow(max(dot(n, normalize(look + SUN)), 0.), 22.) + .25 * pow(1. - max(dot(n, look), 0.), 3.);
  float a = clamp(mix(.16, .17, bee) + vein * mix(.50, .22, bee) + mark * .7 + shine * .55, 0., .92); gl_FragColor = vec4(c * daylight(n, .8) + shine * vec3(.9, .85, .7), a);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`;function vu({scene:e,phone:t=!1}){let n=t?du.light:du.full,o=n.length,a=Array.from({length:o},()=>new tt),i=Array.from({length:o},()=>new tt),r={value:0},c={value:1},{solid:d,clear:p}=vv(n),m={flyAt:{value:a},flyHow:{value:i},flyClock:r,flyAll:c},l=(b,S,k)=>{let z=new He(b,new ot({uniforms:m,vertexShader:xv(o),fragmentShader:S,side:Xe,fog:!1,...k}));return z.frustumCulled=!1,z.visible=!1,z.matrixAutoUpdate=!1,e.add(z),z},f=l(d,wv,{}),s=l(p,yv,{transparent:!0,depthWrite:!1});f.name="insects",s.name="insect_wings",s.renderOrder=3;let u=b=>n.flatMap((S,k)=>(b==="butterfly"?S<6:S===b)?[k]:[]);function y(b,S,k,z,h,E,M,T,A=1){a[b].set(S,k,z,h),i[b].set(E,M,T,A)}let x=new ze,_=new At,w=new po,v=b=>(w.radius=iv,w.center.set(b.x,b.y,b.z),_.intersectsSphere(w)?!0:(w.center.y=2*lv-b.y,_.intersectsSphere(w)));function g(b){let S=!1,k=!1;if(c.value>0){b.updateWorldMatrix(!0,!1);let z=x.copy(b.projectionMatrix).elements;for(let h of[0,5,8,9])z[h]/=cv;_.setFromProjectionMatrix(x.multiply(fv.copy(b.matrixWorld).invert()));for(let h=0;h<o&&!(S&&k);h++)i[h].w>0&&!(S&&n[h]<Pt)&&v(a[h])&&(S=!0,k||=n[h]>=Pt)}f.visible=S,s.visible=k}return{mesh:f,wings:s,roll:n,of:u,pose:y,at:a,how:i,clock:r,all:c,held:!1,away:b=>{i[b].w=0},look:g,show(){let b=c.value>0;f.visible=b&&i.some(S=>S.w>0),s.visible=b&&n.some((S,k)=>S>=Pt&&i[k].w>0)}}}var{sin:to,cos:Mn,PI:_l,min:bv,max:Sv,abs:El,hypot:xu,sqrt:wu}=Math,Oa=2*_l,_v=(e,t,n)=>e+(t-e)*n,Os=[36,52],Do=.02,Ml=[{at:[-14.6,-14.2],r:1.5,pads:7},{at:[23.2,20.6],r:1.3,pads:5}],Ev=[[10.75,15.08,2.5],[-8.9,-18.1,2.4]],Mv=(e,t)=>{let n=e-it.centre[0],o=t-it.centre[1];return El(n*it.axis[0]+o*it.axis[1])<5.5&&El(o*it.axis[0]-n*it.axis[1])<2.4},gu=[-.72,-.17];function yu(e){let t=5190,n=()=>(t=Math.imul(t,1664525)+1013904223>>>0)/4294967296,o=[];for(let a of Ml){let i=[];for(let r=0;r<9e3&&i.length<a.pads;r++){let c=n()*Oa,d=a.r*wu(n()),p=a.at[0]+Mn(c)*d*1.25,m=a.at[1]+to(c)*d,l=n()*Oa,f=n(),s=e(p,m);if(s==null||s<gu[0]||s>gu[1]||Ev.some(([y,x,_])=>xu(p-y,m-x)<_)||Mv(p,m))continue;let u=.085+.085*f**1.3;i.some(y=>xu(y[0]-p,y[2]-m)<.98*(y[3]+u))||i.push([p,s,m,u,l,f])}o.push(...i)}return{pads:o}}function bu(e,{level:t,time:n},o=!1){let a=yu(e).pads,i=[],r=[],c=[],d=[],p=o?16:22,m=(y,x,_)=>(i.push(...y),r.push(x[0],x[1]),c.push(..._),i.length/3-1);for(let[y,,x,_,w,v]of a){let g=v>.82?.02:.004,b=[0,.5,.86,1],S=i.length/3;b.forEach((k,z)=>{for(let h=0;h<=p;h++){let E=w+.2+(Oa-.4)*h/p,M=1+.03*to(E*5+v*30)+.02*to(E*9),T=_*k*(z?M:0),A=z?1:0;m([y+Mn(E)*T*A,Do+.007+g*k**4*(1+.5*to(E*3+v*9))+.0025*k*k*to(E*4+v*20),x+to(E)*T*A],[y,x],[v*.9,(E-w)/Oa,k])}});for(let k=0;k<b.length-1;k++)for(let z=0;z<p;z++){let h=S+k*(p+1)+z;k&&d.push(h,h+1,h+p+1),d.push(h+1,h+p+2,h+p+1)}}let l=a.filter((y,x)=>x%4===1&&y[5]<.8);l.forEach(([y,,x,_,w,v],g)=>{let b=w+3,S=y+Mn(b)*_*1.05,k=x+to(b)*_*1.05,z=.07+.02*(v*7.3%1),h=g%4===3?.55:1;if([[5,1,.16,.024,1],[7,.94,.42,.021,2],[6,.74,.78,.017,2],[5,.5,1.12,.012,2]].forEach(([M,T,A,H,L],O)=>{for(let C=0;C<M;C++){let D=w+(C+O*.37)/M*Oa,I=z*T,W=_v(1.35,A,h),R=Mn(D),B=to(D),q=i.length/3;for(let G=0;G<=3;G++)for(let $=-1;$<=1;$++){let V=G/3,te=H/.024*.3*z*to(_l*bv(1,.12+V*.8))**.8*(G===3?.1:1)*$,ne=I*to(W)*V+I*.22*V*V-I*.16*(1-El($))*to(_l*V);m([S+R*(I*Mn(W)*V+.006)-B*te,Do+.012+.004*O+ne,k+B*(I*Mn(W)*V+.006)+R*te],[y,x],[L+v*.9,$,V])}for(let G=0;G<3;G++)for(let $=0;$<2;$++){let V=q+G*3+$;d.push(V,V+1,V+3,V+1,V+4,V+3)}}}),h===1)for(let M=0;M<14;M++){let T=M*2.4,A=.004+.016*wu(M/14),H=Mn(T),L=to(T),O=Do+.03+.014*(1-M/20),C=i.length/3;m([S+H*A*.5-L*.002,Do+.018,k+L*A*.5+H*.002],[y,x],[3,0,0]),m([S+H*A*.5+L*.002,Do+.018,k+L*A*.5-H*.002],[y,x],[3,0,0]),m([S+H*A*1.3,O,k+L*A*1.3],[y,x],[3,0,1]),d.push(C,C+1,C+2)}});let f=new je;f.setAttribute("position",new dt(i,3)),f.setAttribute("floats",new dt(r,2)),f.setAttribute("made",new dt(c,3)),f.setIndex(d),f.computeVertexNormals();{let y=f.attributes.normal;for(let x=0;x<y.count;x++)y.getY(x)<0&&y.setXYZ(x,-y.getX(x),-y.getY(x),-y.getZ(x))}let s=new so({side:Xe});s.name="water_lilies",s.customProgramCacheKey=()=>"water-lilies",s.onBeforeCompile=y=>{Object.assign(y.uniforms,{lilyLevel:t,lilyTime:n}),y.vertexShader=`attribute vec2 floats; attribute vec3 made; uniform float lilyLevel, lilyTime; varying vec3 vLily;
`+y.vertexShader.replace("#include <begin_vertex>",`vec3 transformed = position; vLily = made;
      { vec2 arm = position.xz - floats; float a = lilyTime * .62 + floats.x * 1.9 + floats.y * 1.3; transformed.y += lilyLevel - ${Do.toFixed(3)} + .0016 * sin(a * 1.7) + dot(arm, vec2(sin(a), cos(a * .83))) * .018; transformed.xz += .012 * vec2(sin(a * .57), cos(a * .43)); transformed = mix(transformed, vec3(floats.x, ${(Do-.05).toFixed(3)}, floats.y), smoothstep(${Os[0].toFixed(1)}, ${Os[1].toFixed(1)}, distance(cameraPosition.xz, floats))); }`),y.fragmentShader=`varying vec3 vLily;
`+y.fragmentShader.replace("#include <color_fragment>",kv)};let u=new He(f,s);return u.name="water_lilies",u.userData.pads=a.length,u.userData.flowers=l.length,f.computeBoundingSphere(),u}var Sl={toward:[-.866,-.5],run:1.02};function Su(e,{level:t},n=!1){let o=n?9:14,a=[],i=[],r=[];for(let[m,,l,f,s]of yu(e).pads){let u=Sv(.03,Do-e(m,l)),y=u*Sl.run;for(let[x,_,w,v,g,b]of[[-.012,-.008,1.02,1.2,0,.34],[Sl.toward[0]*y,Sl.toward[1]*y,.84,1.1+.35*u,u/1.33,.52*Math.exp(-u*.9)]]){let S=a.length/3,k=m+x,z=l+_,h=(E,M,T)=>{a.push(k+Mn(M)*f*E,Do+.0035,z+to(M)*f*E),i.push(g,T)};h(0,0,b);for(let[E,M]of[[w*.82,b],[w*v,0]])for(let T=0;T<o;T++)h(E,s+T/o*Oa,M);for(let E=0;E<o;E++){let M=S+1+E,T=S+1+(E+1)%o;r.push(S,T,M,M,T,M+o,T,T+o,M+o)}}}let c=new je;c.setAttribute("position",new dt(a,3)),c.setAttribute("shade",new dt(i,2)),c.setIndex(r),c.computeBoundingSphere();let d=new ot({uniforms:{lilyLevel:t},transparent:!0,depthWrite:!1,fog:!1,side:Xe,vertexShader:`attribute vec2 shade; uniform float lilyLevel; varying float vShade; void main() { vec3 p = position; p.y += lilyLevel - ${Do.toFixed(3)}; float far = distance(cameraPosition.xz, p.xz); vShade = shade.y * (1. - smoothstep(${(Os[0]*.7).toFixed(1)}, ${Os[0].toFixed(1)}, far)); p.xz += (cameraPosition.xz - p.xz) * shade.x / (shade.x + max(.05, cameraPosition.y - p.y)); gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.); }`,fragmentShader:`varying float vShade; void main() { gl_FragColor = vec4(.010, .034, .040, vShade);
      #include <colorspace_fragment>
    }`}),p=new He(c,d);return p.name="lily_shade",p.renderOrder=2,p}var kv=`
{ float kind = floor(vLily.x + .0001), id = (vLily.x - kind) / .9; vec3 c;
  if (kind < .5) { float k = vLily.z, a = vLily.y * 6.28318, foot = fwidth(vLily.z), near = 1. - smoothstep(.05, .20, foot); float vein = abs(fract(vLily.y * 17. + .5) - .5) * 2.; vein = smoothstep(.16 + .10 * k, .02, vein) * smoothstep(.05, .3, k); float web = smoothstep(.30, .0, abs(fract(k * 7. + .25 * sin(a * 17.)) - .5)) * .3 * smoothstep(.2, .6, k);
    c = mix(vec3(.062, .170, .040), vec3(.185, .330, .070), fract(id * 7.31)); c = mix(c, vec3(.340, .390, .090), .55 * step(.86, fract(id * 13.7))); c *= .84 + .22 * k + .10 * sin(a * 3. + id * 20.); c = mix(c, c * 1.55 + .015, vein * .62 * near + web * near * .4); c = mix(c, vec3(.300, .110, .045), .70 * smoothstep(.90, 1., k + .03 * sin(a * 6. + id * 40.))); c = mix(c, vec3(.330, .245, .070), .6 * smoothstep(.55, .9, sin(a * 2. + id * 31.) * sin(k * 5. + id * 17.)));
    if (!gl_FrontFacing) c = mix(c, vec3(.260, .090, .060), .0); }
  else if (kind < 1.5) { c = mix(vec3(.360, .420, .190), vec3(.880, .760, .700), smoothstep(.05, .7, vLily.z)); }
  else if (kind < 2.5) { c = mix(vec3(.860, .610, .520), vec3(.960, .930, .850), smoothstep(.0, .55, vLily.z)); c *= .93 + .07 * sin(vLily.y * 14.) * (1. - smoothstep(.1, .4, fwidth(vLily.y))); c *= mix(.72, 1.06, smoothstep(.0, .5, vLily.z)); }
  else c = mix(vec3(.760, .370, .030), vec3(.980, .720, .110), vLily.z);
  diffuseColor.rgb = c; }
`;var wr=.02,Ca={c:new X(31.3,11.5,-3.2),r:3.4,y0:8.5,y1:14.5};function _u(e){let t=e>>>0;return()=>{t=t+1831565813>>>0;let n=t;return n=Math.imul(n^n>>>15,n|1),n^=n+Math.imul(n^n>>>7,n|61),((n^n>>>14)>>>0)/4294967296}}var kt=(e,t,n)=>{let o=Math.min(1,Math.max(0,(n-e)/(t-e)));return o*o*(3-2*o)};function zv(e,t={},{side:n=Xe,blending:o=xc}={}){return new ot({uniforms:{uColor:{value:new jt},uColor2:{value:new jt},uAlpha:{value:1},uT:{value:0},...t},vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`uniform vec3 uColor, uColor2; uniform float uAlpha, uT; varying vec2 vUv;
      void main(){ vec2 p = vUv; float aa = fwidth(p.x) + fwidth(p.y); vec4 o = vec4(0.); ${e}
        o.a *= uAlpha; if (o.a < 0.02) discard; gl_FragColor = o;
        #include <colorspace_fragment>
      }`,transparent:!0,depthWrite:!1,side:n,blending:o,fog:!1})}function Eu({scene:e,camera:t,groundY:n,still:o=!1,lightTier:a=!1,wind:i=null,seed:r=Math.random()*1e9|0}){let c=_u(r),d=(N,P)=>N+(P-N)*c(),p=0,m=new X,l=new X;function f(N,P,j=.7){t.getWorldDirection(m),m.y=0,m.lengthSq()<1e-6&&m.set(0,0,-1),m.normalize();let le=Math.atan2(m.x,m.z)+(c()-.5)*j,pe=d(N,P);return new X(t.position.x+Math.sin(le)*pe,0,t.position.z+Math.cos(le)*pe)}let s=vu({scene:e,phone:a}),u=s.of("butterfly").map(N=>({id:N,ph:c()*10,pos:new X,vel:new X,goal:null,rest:0,h:.85,yaw:c()*6.28,perch:null,sat:0,stay:0,open:1,shown:!1,beat:c()*6.28,pace:[26,21,23,21,25,31][s.roll[N]],lift:0,nod:0,bank:0,up:0,glide:0,calm:d(1,4),kick:0,next:0,sink:0})),y={x:0,z:0,c:0};function x(N,P){let j=i?.();return y.c=j?Rf(N,P,j.x,j.y,j.z):0,y.x=j?j.x*(.08+.42*y.c):0,y.z=j?j.y*(.08+.42*y.c):0,y}function _(N,P,j){let le=s.roll[N.id],pe=le===1||le>1&&le<5;N.calm-=P,pe&&N.calm<0&&j<.6&&(N.glide=d(.3,.8),N.calm=d(1.6,5)+N.glide),N.glide=Math.max(0,N.glide-P),N.glide||(N.beat+=P*N.pace*(.82+.45*j+.1*Math.sin(p*1.3+N.ph)));let we=Math.sin(N.beat+.55*Math.sin(N.beat)),Ae=N.glide>0,Ie=Ae?.34+.05*Math.sin(p*9+N.ph)+.1*y.c:.6+.7*we;return N.open+=(Ie-N.open)*(Ae?Math.min(1,P*14):Math.min(1,P*60)),N.sink+=((Ae?1:0)-N.sink)*Math.min(1,P*5),N.lift=Ae?0:-.013*Math.sin(N.beat+.55*Math.sin(N.beat)-.5),N.nod=Ae?-.05:.09*Math.cos(N.beat),we}let w=[],v={x0:-14,x1:38,z0:-20,z1:18},g=()=>!1;function b(N,P,j){for(let le=0;le<30;le++){let pe=N?new X(N.x+d(-j,j),0,N.z+d(-j,j)):new X(d(v.x0,v.x1),0,d(v.z0,v.z1));if(!(N&&Math.hypot(pe.x-N.x,pe.z-N.z)<P)&&n(pe.x,pe.z)>.25&&!g(pe.x,pe.z))return pe}return null}let S=!1,k=!1,z=d(15,35);function h(N){let P=u[0],j=N?new X(N.x,0,N.z):b(f(5,8,.3),0,1.5);return j?(P.pos.set(j.x,n(j.x,j.z)+P.h,j.z),P.goal=b(j,1,3),k=!0,!0):!1}let E=(N,P)=>(N[0]-P[0])**2+(N[1]-P[1])**2+(N[2]-P[2])**2;function M(N,P){let j=P?[P]:w.filter(le=>le[3]>1&&(le[0]-N.pos.x)**2+(le[2]-N.pos.z)**2<49&&!u.some(pe=>pe!==N&&pe.perch&&E(pe.perch,le)<.06));return j.length?(N.perch=P||j[Math.floor(c()*j.length)],N.sat=0,N.stay=d(9,26),!0):!1}let T=[0,1,0],A={lean:0,pitch:0};function H([N,P,j],le){let pe=Math.cos(le),we=Math.sin(le);return A.lean=-Math.asin(Math.max(-1,Math.min(1,pe*N-we*j))),A.pitch=Math.atan2(we*N+pe*j,P),A}function L(N,P,j,le){let pe=N.perch,we=pe[4]?.n||T,Ae=pe[0]+.013*we[0],Ie=pe[1]+.013*we[1],ut=pe[2]+.013*we[2],Et=l.set(Ae-N.pos.x,0,ut-N.pos.z),st=Et.length(),mt=0,Zt=0,mo=0;if(x(N.pos.x,N.pos.z),N.sat){N.sat+=P,N.pos.lerp(l.set(Ae,Ie,ut),Math.min(1,P*5)),mo=1,N.sat>N.shift&&(N.turn=N.yaw+d(-1.1,1.1),N.shift=N.sat+d(2.5,7)),O(N,N.turn??N.yaw,P*1.6);let It=.16+1.3*kt(-.1,.75,Math.sin(j*.55)+.35*Math.sin(j*1.9))*(1-.75*kt(.55,.95,y.c));N.open+=(It-N.open)*Math.min(1,P*3.2),(N.sat>N.stay||t.position.distanceToSquared(N.pos)<.12)&&(N.perch=null,N.rest=0,N.goal=b(N.pos,2,6)||b()||N.goal,N.vel.set(0,0,.6),N.lift=N.nod=0,N.beat=1.2,N.up=.9)}else{let It=Math.min(1.1,.22+st*.9),lr=Math.atan2(Et.z,Et.x)+Math.min(1,st)*(.8*Math.sin(j*.9)+.5*Math.sin(j*2.3));N.vel.lerp(l.set(Math.cos(lr)*It,0,Math.sin(lr)*It),Math.min(1,P*4)),st<.25?(N.pos.x+=(Ae-N.pos.x)*Math.min(1,P*3.5),N.pos.z+=(ut-N.pos.z)*Math.min(1,P*3.5)):(N.pos.addScaledVector(N.vel,P),N.pos.x+=.5*y.x*P,N.pos.z+=.5*y.z*P);let rs=Ie+Math.min(.7,st*.6)+.06*Math.sin(j*3.1)*Math.min(1,st);N.pos.y+=(rs-N.pos.y)*Math.min(1,P*3),N.vel.lengthSq()>1e-4&&st>.12&&O(N,Math.atan2(-N.vel.x,-N.vel.z),P*7),N.glide=0,N.calm=Math.max(N.calm,.5),_(N,P,.5);let Pn=Math.min(1,st*6);mt=N.lift*Pn,Zt=N.nod*Pn+.22*(1-Pn),mo=1-kt(.02,.25,st+Math.abs(Ie-N.pos.y)),st<.02&&Math.abs(Ie-N.pos.y)<.02&&(N.sat=.001,N.turn=N.yaw,N.shift=d(2,5))}let Vo=kt(.12,0,Math.hypot(Ae-N.pos.x,ut-N.pos.z)+Math.abs(Ie-N.pos.y)),Nn=H(we,N.yaw);s.sit?.(N.id,N.perch&&pe[4]?.root?pe[4]:null,mo),s.pose(N.id,N.pos.x,N.pos.y+mt,N.pos.z,N.yaw,Vo*Nn.lean+.03*Math.sin(j*1.3),Vo*Nn.pitch+(1-Vo)*(.1+Zt),N.open,le)}let O=(N,P,j)=>{N.yaw+=Math.atan2(Math.sin(P-N.yaw),Math.cos(P-N.yaw))*Math.min(1,j)},C=s.of(Pt).map(N=>({id:N,from:null,to:null,t0:0,fly:1,hold:1,ph:c()*9,yaw:0})),D=14,I=4,W=N=>E([t.position.x,t.position.y,t.position.z],N),R=()=>w[Math.floor(c()*w.length)];function B(N){let P=N.to||R(),j=null;if(!N.to||W(P)>D*D)for(let le=0;le<40;le++){let pe=R(),we=W(pe);if(we>I*I&&we<D*D){P=pe;break}}for(let le=0;le<60;le++){let pe=R(),we=E(pe,P);we>.004&&we<9&&!C.some(Ae=>Ae.to===pe)&&(!j||we<E(j,P)&&c()<.85)&&(j=pe)}N.from=P,N.to=j||P,N.t0=p,N.fly=.7+Math.sqrt(E(N.from,N.to))/.85,N.hold=d(1.2,5)}function q(N){if(!w.length||o&&!G){for(let P of C)s.away(P.id);return}for(let P of C){let j=P.to&&p-P.t0>P.fly&&(t.position.x-P.to[0])**2+(t.position.y-P.to[1])**2+(t.position.z-P.to[2])**2<.16;(!P.to||j||p-P.t0>P.fly+P.hold)&&B(P);let le=P.from,pe=P.to,we=Math.min(1,(p-P.t0)/P.fly),Ae=kt(0,.86,we),Ie=kt(0,.22,we)*(1-kt(.8,1,we)),ut=p*1.7+P.ph,Et=pe[0]-le[0],st=pe[2]-le[2],mt=we>=1,Zt=Math.max(0,p-P.t0-P.fly),mo=le[4]?.n||T,Vo=pe[4]?.n||T;!mt&&we>.04&&we<.8&&Et*Et+st*st>1e-4&&O(P,Math.atan2(-Et,-st)+.35*Math.sin(ut*2.1),N*7);let Nn=mt?1.1*Math.sin(Zt*.9+P.ph)*kt(0,1.2,Zt):0,It=mt?1:kt(.86,1,we),lr=H(mt||It?Vo:mo,P.yaw+Nn),rs=mt?1:Math.max(It,1-kt(0,.1,we)),Pn=[0,1,2].map(nl=>mo[nl]+(Vo[nl]-mo[nl])*Ae),ol=.0115+.1*Ie;x(P.to[0],P.to[2]);let dc=Ie*.05,L2=le[0]+Et*Ae+Pn[0]*ol+dc*Math.sin(ut*3.1)+Ie*.1*y.x*y.c,A2=le[1]+(pe[1]-le[1])*Ae+Pn[1]*ol+Ie*(.03+.035*Math.sin(ut*2.3)),H2=le[2]+st*Ae+Pn[2]*ol+dc*Math.cos(ut*2.7)+Ie*.1*y.z*y.c,pc=we<.5?le:pe;s.sit?.(P.id,pc[4]?.root?pc[4]:null,we<.5?1-kt(0,.22,we):kt(.75,1,we)),s.pose(P.id,L2,A2,H2,P.yaw+Nn,rs*lr.lean+Ie*.16*Math.sin(ut*3.1+.8),rs*lr.pitch+(mt?.2+.1*Math.sin(Zt*5.2)*kt(-.2,.5,Math.sin(Zt*1.3)):-.12*Ie),mt?kt(.22,0,Zt):1)}}let G=!1,$=new X;function V(N){if(S||(S=!0,u.forEach(P=>{let j=b();j&&(P.pos.set(j.x,n(j.x,j.z)+.85,j.z),P.goal=b(j,2,8))})),o&&!k){u.forEach(P=>s.away(P.id));return}if(!o&&p>=z){let P=u[Math.floor(c()*u.length)],j=b(f(4,9,.5),0,1.5);j&&(P.goal=j),z=p+d(30,70)}u.forEach((P,j)=>{if(!P.goal)return;let le=p+P.ph,pe=P.perch,we=!o||P===u[0]||P.stay>1e5?1:0;if(pe){L(P,N,le,we);return}x(P.pos.x,P.pos.z),s.sit?.(P.id,null);let Ae=l.set(P.goal.x-P.pos.x,0,P.goal.z-P.pos.z),Ie=Ae.length();if(Ie<.6&&(P.rest+=N,P.rest>d(.5,3))){if(w.length&&c()<.3&&M(P))return;P.goal=c()<.75?b(P.pos,2,7)||P.goal:b()||P.goal,P.rest=0}(P.next-=N)<0&&(P.next=d(.25,1.3),P.kick=d(-1,1),P.up=d(-.1,.28));let ut=Math.atan2(Ae.z,Ae.x)+.8*Math.sin(le*.9)+.5*Math.sin(le*2.3+j)+P.kick,Et=(Ie<.6?.35:1.1)*(.75+.35*Math.sin(le*3.1));if(P.vel.lerp($.set(Math.cos(ut)*Et+y.x,0,Math.sin(ut)*Et+y.z),Math.min(1,N*3.6)),g(P.pos.x,P.pos.z)){let It=b();It&&(P.pos.set(It.x,n(It.x,It.z)+P.h,It.z),P.goal=b(It,2,8)||It)}else g(P.pos.x+P.vel.x*N,P.pos.z+P.vel.z*N)?(P.vel.multiplyScalar(-.6),P.goal=b(P.pos,2,7)||b()||P.goal):P.pos.addScaledVector(P.vel,N);g(P.goal.x,P.goal.z)&&(P.goal=b(P.pos,2,7)||b()||P.goal);let st=n(P.pos.x,P.pos.z);!(st>.1)&&P.goal&&(P.goal=b(P.pos,0,4)||b());let Zt=Math.max(st,.02)+P.h+.26*Math.sin(le*.8+j)+(P.up||0)-.22*P.sink,mo=Zt-P.pos.y;_(P,N,kt(-.15,.45,mo)),P.pos.y+=mo*Math.min(1,N*(P.glide?1.6:3.4));let Vo=P.yaw;P.vel.lengthSq()>.001&&O(P,Math.atan2(-(P.vel.x-y.x),-(P.vel.z-y.z)),N*9);let Nn=Math.max(-.6,Math.min(.6,Math.atan2(Math.sin(P.yaw-Vo),Math.cos(P.yaw-Vo))/Math.max(N,.004)*.16));P.bank=(P.bank||0)+(Nn-(P.bank||0))*Math.min(1,N*7),s.pose(P.id,P.pos.x,P.pos.y+P.lift,P.pos.z,P.yaw,P.bank+.06*Math.sin(le*1.7),.12+P.nod+.25*Math.max(-.4,Math.min(.6,mo)),P.open,we)})}let te=s.of(Pa).map(N=>({id:N,pos:new X,yaw:0,from:new X,to:new X,t0:0,hold:0})),ne=null,ee=d(8,18);function Z(){t.getWorldDirection(m);let N=Ml.filter(({at:[P,j]})=>{let le=P-t.position.x,pe=j-t.position.z,we=Math.hypot(le,pe);return we>2&&we<24&&(le*m.x+pe*m.z)/we>.3});if(N.length){let{at:[P,j]}=N[Math.floor(c()*N.length)];return new X(P,wr,j)}for(let P=0;P<24;P++){let j=f(3,16,1.1),le=n(j.x,j.z);if(le>-.25&&le<.18)return j.y=Math.max(le,wr),j}return null}function re(N){let P=N||Z();if(!P)return!1;let j=c()<.6?1:2;return ne={t0:p,dur:d(26,48),c:P,n:j},te.forEach((le,pe)=>{let we=d(0,6.283);le.to.set(P.x+d(-1,1),P.y+d(.9,1.4),P.z+d(-1,1)),le.from.set(le.to.x+7*Math.cos(we),le.to.y+1.2,le.to.z+7*Math.sin(we)),le.t0=p,le.dur=1.3,le.hold=d(.6,2),le.pos.copy(le.from),le.yaw=Math.atan2(le.from.x-le.to.x,le.from.z-le.to.z),le.look=0,pe>=j&&s.away(le.id)}),!0}let ue=0;function se(){let N=Math.min(.1,Math.max(0,p-ue));if(ue=p,!ne){!o&&p>=ee&&!re()&&(ee=p+10);return}let P=p-ne.t0;if(P>ne.dur){ne=null,te.forEach(j=>s.away(j.id)),ee=p+d(14,40);return}te.forEach((j,le)=>{if(le>=ne.n)return;let pe=(p-j.t0)/j.dur;if(pe>=1&&p-j.t0>j.dur+j.hold){j.from.copy(j.pos);let mt=ne.c;j.to.set(mt.x+d(-2.2,2.2),0,mt.z+d(-2.2,2.2)),j.to.y=Math.max(n(j.to.x,j.to.z),wr)+d(.85,1.5),P>ne.dur-2&&(j.to.y+=6),j.t0=p,j.dur=.24+.1*j.to.distanceTo(j.from),j.hold=c()<.3?d(.12,.4):d(.7,2.6),j.look=d(-1.1,1.1)}let we=1-Math.pow(1-Math.min(1,pe),2.4),Ae=kt(1,1.6,pe);j.pos.lerpVectors(j.from,j.to,we),x(j.pos.x,j.pos.z);let Ie=p*(1.3+.23*le)+le*2.1;j.pos.x+=Ae*(.1*y.x+.05*Math.sin(Ie)),j.pos.z+=Ae*(.1*y.z+.05*Math.sin(Ie*.81+1)),j.pos.y+=Ae*(.035*Math.sin(Ie*1.37)+.008*Math.sin(p*11+le));let ut=j.to.x-j.from.x,Et=j.to.z-j.from.z;if(ut*ut+Et*Et>1e-6){let mt=Math.atan2(-ut,-Et)+(pe>1.35?j.look:0);j.yaw+=Math.atan2(Math.sin(mt-j.yaw),Math.cos(mt-j.yaw))*(1-Math.exp(-N*(pe>1?5:14)))}let st=pe>0&&pe<1.2?Math.sin(pe/1.2*6.283):0;s.pose(j.id,j.pos.x,j.pos.y,j.pos.z,j.yaw,.12*Math.sin(p*2.1+le)*Ae,-.3*st,1,Math.max(0,Math.min(1,P/.25,(ne.dur-P)/.8)))})}let ve=uu({scene:e,camera:t,rand:c}),Q=d(4,7),J=new At,U=new ze,F=new X(10,wr+.4,0),Y=(N,P)=>{let j=n(N,P);return j===0||j<-.2},fe=[0,1,2,3,4,5,6,7].map(N=>[7*Math.cos(N*Math.PI/4),7*Math.sin(N*Math.PI/4)]),me=[10.75,15.08],ce=N=>Y(N.x,N.z)&&Math.hypot(N.x-me[0],N.z-me[1])>20&&fe.every(([P,j])=>n(N.x+P,N.z+j)<.05),K=N=>[0,1,2,3,4,5,6,7].some(P=>{let j=P*Math.PI/4;return[11,16,21].some(le=>n(N.x+Math.cos(j)*le,N.z+Math.sin(j)*le)>.05)});function oe(){for(let N=0;N<80;N++){let P=new X(d(-40,62),wr+.4,d(-38,48)),j=P.distanceTo(t.position);if(J.containsPoint(P)&&j>8&&j<F.distanceTo(t.position)+4&&ce(P)&&K(P))return P}for(let N=0;N<24;N++){let P=f(12,40,.8);if(ce(P))return P}return null}function ie(N){t.updateMatrixWorld(),U.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),J.setFromProjectionMatrix(U);let P=N||oe();if(!P)return!1;let j=c()<.35?1:c()<.55?2:3,le=[P];for(let pe=1;pe<j;pe++)le.push(c()<.45?le[pe-1]:oe()||le[pe-1]);return ve.school(le)}let Ee=!1;function ye(N){if(Ee=N,N)for(let P of[...ve.fishes,...Object.values(ve.parts).flat().map(j=>j.mesh)])P&&(P.visible=!1)}function Re(N){Ee||(ve.update(N),!ve.active&&!o&&p>=Q&&(Q=p+(ie()?d(12,22):2)))}let Te=`
    vec2 q = (p - .5) * 2.; float saw = abs(fract(q.y * 7. + abs(q.x) * 1.5) - .5), rib = q.x - .10 * sin(q.y * 2.2), lit = step(0., rib);
    float d = abs(rib) / (.60 * (1. - q.y * q.y) * (1. - .25 * q.y) + .07 * saw + .001), stem = step(q.y, -.80) * (1. - smoothstep(.03, .03 + 2. * aa, abs(rib)));
    o.a = max((1. - smoothstep(1. - aa * 4., 1. + aa * 4., d)) * step(-.90, q.y), stem);
    float fine = 1. - smoothstep(.02, .10, aa), vein = max(1. - smoothstep(.02, .06, abs(rib)), .5 * (1. - smoothstep(.03, .10, abs(fract(q.y * 3.5 - abs(rib) * 1.6) - .5)))) * fine;
    float dry = step(1.15, d + .55 * sin(q.y * 9. + rib * 5.) * .5 + .4 * q.y);
    o.rgb = uColor * mix(vec3(.62, .66, .74), vec3(1.22, 1.16, .98), lit); o.rgb = mix(o.rgb, o.rgb * vec3(1.25, .72, .45), .8 * dry); o.rgb = mix(o.rgb, uColor * 1.5, .55 * vein);`,Le=Array.from({length:5},()=>{let N=zv(Te),P=new He(new ho(.13,.21),N);return P.visible=!1,e.add(P),{l:P,m:N,st:null}}),Me=d(60,180);function Be(N){let P=Le.find(we=>!we.st);if(!P)return;let j=d(0,Math.PI*2),le=Ca.r*Math.sqrt(c()),pe=N||new X(Ca.c.x+Math.cos(j)*le,d(Ca.y0,Ca.y1),Ca.c.z+Math.sin(j)*le);P.st={t0:p,p0:pe.clone(),fall:d(.55,.85),sway:d(.25,.5),per:d(1.3,2.2),ph:d(0,6),a:d(0,6.283),turn:d(-1.1,1.1),tilt:d(.7,1.15),drift:new ke(d(-.1,.12),d(-.12,.12)),gone:new ke,landed:-1,lie:new xt},P.m.uniforms.uColor.value.set(c()<.6?"#7d9a3c":c()<.5?"#b7a640":"#a7863a"),P.l.visible=!0,P.l.position.copy(pe)}let lt=0,Qe=new X,rt=new X(0,1,0),zo=new xt,Ft=new xt().setFromAxisAngle(new X(1,0,0),-Math.PI/2);function Qt(){let N=Math.min(.1,Math.max(0,p-lt));lt=p,!o&&p>=Me&&(t.position.distanceTo(Ca.c)<70&&Be(),Me=p+d(120,300)),Le.forEach(P=>{let j=P.st;if(!j)return;let le=p-j.t0;if(j.landed<0){let pe=j.p0.y-j.fall*le;x(P.l.position.x,P.l.position.z),j.gone.x+=(j.drift.x+1.5*y.x)*N,j.gone.y+=(j.drift.y+1.5*y.z)*N;let we=le*6.283/j.per+j.ph,Ae=Math.sin(we),Ie=kt(0,.8,le),ut=Math.cos(j.a+.25*le*j.turn),Et=Math.sin(j.a+.25*le*j.turn),st=j.p0.x+j.gone.x+j.sway*Ie*Ae*ut,mt=j.p0.z+j.gone.y+j.sway*Ie*Ae*Et,Zt=n(st,mt)+.03;pe+=.45*j.sway*Ie*Ae*Ae,P.l.position.set(st,Math.max(pe,Zt),mt),P.l.quaternion.setFromAxisAngle(Qe.set(-Et,0,ut),j.tilt*Ie*(Ae+.18*Math.sin(we*2.7))).multiply(zo.setFromAxisAngle(rt,j.ph+j.turn*le+.5*Ae)).multiply(Ft),pe<=Zt&&(j.landed=p,j.lie.setFromAxisAngle(Qe,d(-.25,.25)).multiply(zo).multiply(Ft))}else{let pe=(p-j.landed)/6;P.l.quaternion.slerp(j.lie,1-Math.exp(-N*9)),P.m.uniforms.uAlpha.value=1-kt(.5,1,pe),pe>1&&(P.st=null,P.l.visible=!1,P.m.uniforms.uAlpha.value=1)}})}let Lt=null,fa=null,Go=null,To=!1,Uo=!1,Ro=!1,ua=d(6,12),pn={get flying(){return To},get gulls(){return Lt},others:!1,day(N){Lt?.day(N)},lit(N){pn.by=N,Lt?.lit(N)},by:null},Zr=()=>{fa||=pt(()=>import("./island-gulls-2PBEPPR3.js"),"the gulls").then(({createIslandGulls:N})=>{Lt=N({scene:e,camera:t,phone:a,rand:c,...Go}),Lt.lit(pn.by)}).catch(N=>console.warn("the gulls did not load; none fly",N))};function ma(){if(!(!Go||o&&!Ro)){if(!Lt){(Uo||p>ua-4)&&Zr();return}!To&&Lt.ready&&(Uo||p>=ua&&!Ee&&!pn.others)&&(Uo=!1,To=!0,Lt.start(p)),!Lt.update(p,pn.others)&&To&&(To=!1,ua=p+d(25,50))}}for(let N of[s.mesh,s.wings])N.userData.soon=!0;function Jr(N){ve.setRipples(N)}let hn=null,es=null,ir=!1;function Ge(){let N=t.position,P=(!o||ir)&&!Ee&&N.x>0&&N.x<42&&N.y<9&&Math.abs(N.z)<21;P&&vn(),hn?.update(p,P)}function vn(){return es||=pt(()=>import("./seeds-QENTNPKU.js"),"the seeds").then(({createSeeds:N,SEEDS:P})=>{let j=_u(361),le=[];for(let pe=0;pe<P[a?"light":"full"];pe++){let we=12+17*j(),Ae=15*j()-8,Ie=n(we,Ae);Ie>.2&&le.push(we,Ie+.22,Ae)}return le.length?(hn=N(le,{wind:i,all:s.all}),hn.points.visible=!1,e.add(hn.points),hn.points):null}).catch(N=>(console.warn("no seeds fly",N),null))}function ts(N){s.held||(s.clock.value=p%512,V(N),q(N),se(),s.show())}function os(N){o||(p+=N),Ge(),ts(N),Re(o?0:N),Qt(),ma()}function ns(N,P){N==="seeds"?(ir=!0,Ge()):N==="butterflies"?h(P&&new X(...P)):N==="bees"?G=!0:N==="settle"?u.forEach((j,le)=>{let pe=w.filter(Ae=>Ae[3]>1);P&&pe.sort((Ae,Ie)=>E(Ae,P)-E(Ie,P));let we=pe.at((le*5+3)%11);we&&(k=!0,j.goal=new X(we[0],we[1],we[2]),j.pos.set(we[0],we[1]+.012,we[2]),j.yaw=le*2.1,M(j,we),j.sat=.001,j.stay=1e6,j.pos.y=we[1])}):N==="dragonflies"?re(P&&new X(...P)):N==="fish"?ie(P&&new X(...P)):N==="leaf"?Be(P&&new X(...P)):N==="flock"?(Uo=Ro=!0,ma()):N==="gull"&&(Ro=!0,Zr(),Lt?.visit.now(p))}function as(N){p+=N,Ge(),ts(N),Re(N),Qt(),ma()}return{update:os,show:ns,step:as,sow:vn,setRipples:Jr,setQuiet:ye,overPost(N){Go=N},setKeepOut(N){g=N},setPerches(N){w=N},insects:s,get t(){return p},leap:ve,parts:{flies:u,darters:te,bees:C,fish:ve.fish,leaves:Le,flock:pn}}}var Mu=`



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
`;function Cs(e,t){let[n,o]=t.transition,a=Math.max(0,Math.min(1,(e-n)/(o-n)));return e*(1-t.reduction*a*a*(3-2*a))}function Tv(e,t,n){let o=n.originalGround,a=Math.max(0,Math.min(o.N-1,(e-o.x0)/o.cw-.5)),i=Math.max(0,Math.min(o.N-1,(t-o.z0)/o.ch-.5)),r=Math.min(o.N-2,Math.floor(a)),c=Math.min(o.N-2,Math.floor(i)),d=a-r,p=i-c,m=o.h[c*o.N+r],l=o.h[c*o.N+r+1],f=o.h[(c+1)*o.N+r],s=o.h[(c+1)*o.N+r+1];return(m+(l-m)*d)*(1-p)+(f+(s-f)*d)*p}function ku(e,t,n){if(e.userData.terrainProfile===n.version){console.info("terrain: baked profile "+n.version);return}e.updateMatrixWorld(!0);for(let[i,r]of Object.entries(n.offsets)){let c=e.getObjectByName(i);if(!c)throw Error("Missing grounded landmark: "+i);let d=new t.Vector3(0,r,0);if(c.parent){let p=c.parent.matrixWorld.clone().invert();d.applyMatrix3(new t.Matrix3().setFromMatrix4(p))}c.position.add(d)}e.updateMatrixWorld(!0);let o=e.getObjectByName("WEB_island");if(!o)throw Error("Missing island");let a=new t.Vector3;o.traverse(i=>{if(!i.isMesh)return;let r=i.material.name==="WEB_island_mat",c=i.matrixWorld.clone().invert(),d=i.geometry.attributes.position;for(let p=0;p<d.count;p++){if(a.fromBufferAttribute(d,p).applyMatrix4(i.matrixWorld),r)a.y=Cs(a.y,n);else{let m=Tv(a.x,a.z,n);a.y+=Cs(m,n)-m}a.applyMatrix4(c),d.setXYZ(p,a.x,a.y,a.z)}d.needsUpdate=!0,r&&i.geometry.computeVertexNormals(),i.geometry.computeBoundingBox(),i.geometry.computeBoundingSphere()}),e.userData.terrainProfile=n.version}var kl={full:-.015,phone:-.05},Rv=[[.1,10.1,.62],[1.2,9.05,.6],[1.75,10.3,.56],[-.8,9.15,.56],[.85,8,.56]],zu=`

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
`,Tu=`
vec3 crownTone(vec3 belly,float lit){

  vec3 c=mix(mix(vec3(.0050,.0135,.0095),belly,smoothstep(-.90,-.66,lit)),mix(vec3(.050,.106,.043),vec3(.096,.116,.026),smoothstep(-.24,-.10,lit)),smoothstep(-.38,-.24,lit));
  c=mix(c,vec3(.268,.290,.044),smoothstep(-.02,.12,lit));
  return mix(c,vec3(.455,.440,.060),smoothstep(.38,.52,lit));
}
`;var yr=e=>{let t=String(+e.toFixed(4));return t.includes(".")?t:t+"."},br={from:.1,leaves:.78,light:.7,first:.18};var Xg=[[-.37,.78,.5],[-1.12,.98,.48],[-.72,.78,.44]].map(([e,t,n])=>[Math.cos(t)*Math.cos(e),Math.sin(t),Math.cos(t)*Math.sin(e),n]),Ru=`float inUnder(){ float hem=8.1-cameraPosition.y; return smoothstep(.10,.21,hem/length(vec3(cameraPosition.x-30.2,hem,cameraPosition.z+3.))); }
`,Lu=Ru+`
float leafUnder(vec3 at){
  float steep=smoothstep(${yr(br.from)},${yr(br.leaves)},normalize(at-cameraPosition).y)*inUnder();
  return 1.-.24*steep*(1.-smoothstep(7.5,8.9,at.y));
}
`,Au=`float crownThrough(float thin,float shell,float clump,float sky,float stroke,float r2){ return clamp(.50*thin+.34*shell+.26*clump+.14*sky+.80*(stroke-.5)+.07*(r2-.5)-.02,0.,1.); }
`,Hu=Ru+`
vec3 crownUnder(vec3 col,float value,float up,float through_,float r1,float r2){
  float in_=inUnder(), steep=smoothstep(${yr(br.from)},${yr(br.light)},up)*in_;
  vec3 lit=mix(vec3(.0085,.0260,.0165),mix(vec3(.040,.104,.040),vec3(.092,.126,.022),smoothstep(.36,.42,through_)),smoothstep(.22,.30,through_)); lit=mix(lit,vec3(.262,.318,.046),smoothstep(.46,.60,through_))*(.90+.20*r1);
  col=mix(col,max(col,lit),mix(${yr(br.first)}*in_,1.,steep)*(1.-smoothstep(.30,.70,value)));
  return mix(col,vec3(.285,.360,.052)*(.86+.28*r2),.88*steep*smoothstep(.42,.80,value));
}
`;var Du=`varying vec4 vLeafShade, vLeafThrough, vLeafOwn, vLeafLie;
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
`,Av=(e,t)=>`{
  vec3 at=_leaf_pivot, turned=inverseTransformDirection(normalize(transformedNormal),viewMatrix);
  vec3 sunDir=normalize(mix(vec3(.840,.242,.485),uOilSun,uOilLive)), key=normalize(sunDir+vec3(0.,.6,0.)), way=normalize(at-cameraPosition);
  float seed=_leaf_seed, r1=fract(seed*13.37), r2=fract(seed*47.11+.31), away=distance(at,cameraPosition), near=1.-smoothstep(14.,56.,away), against=smoothstep(.30,.88,dot(way,sunDir));

  float both=treeRow(4).w, step_=floor((both+2.)*.25), clump=both-4.*step_, sky=step_/127.5-1.;

  float side=dot(normalize(at-vec3(uTreeC.x,uTreeBase+.72*uTreeH,uTreeC.y)),normalize(sunDir+vec3(0.,.8,0.)));
  float shell=1.,fine=0.,back=0.,skin=0.,skyFace=smoothstep(-.57,.63,turned.y); vec4 paint=textureLod(uGardenBrush,vec2(at.x+.48*at.z,at.y-.31*at.z)*.24,1.);
  if(near>0.||against>0.) shell=pow(canopyTransmission(at,sunDir),.7);
  if(near>0.) {
    float facing=clamp(dot(turned,key)*.5+.5,0.,1.);
    fine=near*(.40*(facing-.5)+.24*(shell-.5)+.12*(skyFace-.5)+.10*(paint.r-.5)+.07*(r1-.5)+.13*smoothstep(.20,.62,way.y)+(${e.toFixed(3)}));
    back=near*smoothstep(.02,.50,dot(turned,way)); skin=canopySkin(at)*skyFace*skyFace*(.3+1.4*r1);
  }
  vLeafShade=vec4(crownBelly(at,side,clump,sky,r2),crownLit(at,side,clump,r2,fine));
  float thin=way.y>-.2||against>0.?crownThin(at,way):0.;
  vLeafThrough=vec4(near>0.&&way.y>-.2?min(crownThrough(thin,shell,clump,sky,paint.r,r2),1.-.58*crownHold(at)):0.,way.y,clamp(smoothstep(-.10,1.02,thin)+.42*(paint.r-.5)+.30*(r2-.5)+.36*clump,0.,1.),against);
  vLeafOwn=vec4(uv.x*2.-1.,uv.y,seed+2.*crownFound(at,r1),treeGust(at,0.));
  vLeafLie=vec4(back,near,skin,1.);
${t?`  if(away<80.) vLeafLie.w=pointShadeFast(vShCoord.xyz/vShCoord.w);      // (past it the painting has it)
`:""}}
`,Hv=e=>`{
  float across=vLeafOwn.x, along=vLeafOwn.y, found=step(1.5,vLeafOwn.z), seed=vLeafOwn.z-2.*found, near=vLeafLie.y, r1=fract(seed*13.37), r2=fract(seed*47.11+.31), r3=fract(seed*91.7+.13), px=max(fwidth(along),.0005), lit=vLeafShade.w;

  ${e?"float sunny=vLeafLie.w;":"float sunny=1.; if(near>0.) sunny=meadowShadowFast();"}
  lit-=near*.18*(1.-smoothstep(.28,.62,sunny));

  float drawn=1.-smoothstep(.022,.085,px), pale=.5, line=0.;
  if(drawn>0.) {
    float hand=r3<.5?-1.:1., wave=.10*sin(along*(7.+6.*r2)+across*2.6+seed*61.)+.045*sin(along*23.+across*5.+seed*29.)*(.3+r1)+.016*sin(along*61.-across*9.);
    pale=mix(.5,smoothstep(-1.6*px-.02,1.6*px+.02,hand*across*(.30+.40*r1)+(along-.40-.30*r2)*(1.7*r3-.55)+wave),drawn);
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
    col*=mix(vec3(1.),mix(vec3(.84,.97,1.02),vec3(1.10,1.06,.84),pale),near);
    col*=1.+near*(1.-smoothstep(-.50,-.05,lit))*(.42*(pale-.5)+.36*(r1-.5)+.34*line);

    col=mix(col,mix(vec3(.030,.052,.010),vec3(.345,.372,.044),smoothstep(.25,.85,value))*(.80+.36*r2),vLeafLie.x*smoothstep(.10,.50,value)*.45);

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
`;function Bu(e,{volume:t,sun:n,live:o,points:a,read:i,asked:r}){Object.assign(e.uniforms,{uLeafDusk:Nt,uLeafGold:ps,uOilSun:n,uOilLive:o,uCanopyC:t.centers,uCanopyR:t.radii,uCanopyRight:t.right,uCanopyDepth:t.depth}),e.vertexShader=(a?`#define SHADE_AT_POINTS
`:"")+`uniform vec3 uOilSun; uniform float uOilLive; uniform sampler2D uGardenBrush;
`+Du+Lv+zu+Lu+Au+(a?r:"")+e.vertexShader.replace("1.06 * uLeafScale *",()=>"1.06 * uLeafScale * leafUnder(_leaf_pivot) *").replace("#include <project_vertex>",()=>Av(a?kl.phone:kl.full,a)+`
#include <project_vertex>`),e.fragmentShader=`uniform float uLeafDusk, uLeafGold;
`+(a?"":i)+Du+Tu+Hu+e.fragmentShader.replace("#include <opaque_fragment>",()=>Hv(a)+`
#include <opaque_fragment>`)}var Gt=512,Dv={oak:{ground:"92,79,70",tones:["52,42,36","72,60,52","92,79,70","116,101,89","134,117,103","106,95,92","120,95,72"],knots:[[104,98,15],[432,268,12],[72,384,10]],cracks:[[330,44,300],[390,118,190],[250,168,250],[110,282,240],[330,414,260]]},timber:{ground:"165,140,101",tones:["138,117,83","153,130,93","165,140,101","173,147,107","157,136,99","180,153,112","146,127,92"],knots:[],cracks:[],worn:46,bare:["212,168,121","198,156,112","224,184,138","118,96,68"]}},Bv=[[150,150,330,7,15,.3],[560,90,250,2,4.5,.42],[1700,40,170,.6,1.5,.55]],Wu=e=>e-Gt*Math.round(e/Gt);function Wv(e,t){let{ground:n,tones:o,knots:a,cracks:i,worn:r=0,bare:c}=Dv[t],d=756,p=()=>(d=Math.imul(d,1664525)+1013904223>>>0)/4294967296,m=(s,u)=>s+(u-s)*p(),l=(s,u)=>{let y=u;for(let[x,_,w]of a){let v=Wu(s-x)/(w*3.4),g=Wu(u-_);y+=Math.sign(g||1)*w*1.05*Math.exp(-v*v)*Math.exp(-Math.abs(g)/(w*1.7))}return y},f=(s,u,y)=>{for(let x of[-Gt,0,Gt])for(let _ of[-Gt,0,Gt])if(!(s.every(([w,v])=>w+x<-20||v+_<-20)||s.every(([w])=>w+x>Gt+20)||s.every(([,w])=>w+_>Gt+20))){e.beginPath(),s.forEach(([w,v],g)=>e.lineTo(w+x,v+_-u(g)/2));for(let w=s.length-1;w>=0;w--)e.lineTo(s[w][0]+x,s[w][1]+_+u(w)/2*y);e.fill()}};e.fillStyle=`rgb(${n})`,e.fillRect(0,0,Gt,Gt);for(let[s,u,y,x,_,w]of Bv)for(let v=0;v<s;v++){let g=p()*Gt,b=p()*Gt,S=m(u,y),k=m(x,_),z=(p()-.5)*5,h=9;e.fillStyle=`rgba(${o[Math.floor(p()*o.length)]},${(w*m(.55,1)).toFixed(2)})`,f(Array.from({length:h+1},(E,M)=>{let T=g+(M/h-.5)*S;return[T,l(T,b+z*(M/h-.5))]}),E=>k*Math.sin(Math.PI*(.06+.88*E/h))**.6,1)}for(let s=0;s<r;s++){let u=p()*Gt,y=p()*Gt,x=m(40,120),_=m(3,14);for(let w=0;w<26;w++){let v=p()+p()-1,g=p()+p()-1,b=m(10,62)*(1-.5*Math.abs(g)),S=m(.5,1.7),k=u+v*x,z=y+g*_;e.fillStyle=`rgba(${c[Math.floor(p()*c.length)]},${m(.35,.8).toFixed(2)})`,f(Array.from({length:6},(h,E)=>[k+(E/5-.5)*b,z+(p()-.5)*.7]),h=>S*Math.sin(Math.PI*(.08+.84*h/5)),1)}}for(let[s,u,y]of a)for(let x=5;x>0;x--)e.fillStyle=x>1?"rgba(52,41,35,.26)":"rgba(38,30,26,.6)",e.beginPath(),e.ellipse(s+x*.4,u,y*x*.22,y*x*.135,.06,0,7),e.fill();e.fillStyle="rgba(34,27,24,.86)";for(let[s,u,y]of i){let x=0,_=26,w=Array.from({length:_+1},(g,b)=>{let S=s+(b/_-.5)*y;return p()<.34&&(x+=(p()-.5)*3.4),[S,l(S,u+x+(b/_-.5)*9)]}),v=w.map((g,b)=>Math.max(.35,Math.sin(Math.PI*b/_)*m(.8,2.5)));f(w,g=>v[g],1)}}var zl={};function Nu(e){if(zl[e])return zl[e];let t=document.createElement("canvas");t.width=t.height=Gt,Wv(t.getContext("2d"),e);let n=zl[e]=new Oc(t);return n.name="painted "+e,n.wrapS=n.wrapT=Sc,n.colorSpace=Lo,n}var Tl={_broot:0,_bmeta:3,_sroot:6,_smeta:9,_leaf_pivot:12,_leaf_axis:15,_leaf_seed:18},Rl=new Map,Ll=(e,t)=>!!(e.attributes[t]||e.userData.treeRows&&t in Tl);function Pu(e,t){let n=e.attributes[t],o=e.userData.treeRows;if(n)return n;if(!o||!(t in Tl))return null;let a=Tl[t],{rows:i,ids:r}=o,c=(d,p)=>i[r.getX(d)*20+a+p];return{count:r.count,getX:d=>c(d,0),getY:d=>c(d,1),getZ:d=>c(d,2)}}function Ou(e,t,n){if(Rl.get(t)?.rows!==n){let a=Math.ceil(n.length/4/1024),i=new Float32Array(1024*a*4);i.set(n);let r=new gn(i,1024,a,va,Ec);r.magFilter=r.minFilter=da,r.needsUpdate=!0,Rl.set(t,{rows:n,uniforms:{uTreeTab:{value:r},uTreeTabW:{value:1024}}})}e.userData.treeTable=t,e.userData.treeRows={rows:n,ids:e.attributes._tree_id}}var Al=e=>e.userData.treeRows?Rl.get(e.userData.treeTable).uniforms:null;var Hl=[0,2,3,0,3,4,0,4,1,0,6,5,0,7,6,0,1,7],Nv=[0,3,4,0,4,1,0,7,6,0,1,7],Pv=[0,3,1,0,1,6],Ov=.72,Fa=[Hl,Nv,Pv],Jo=Hl.length,Cu=Jo/3;function Fu(e,t){let n=0,o=e.length*Cu;for(;n<o;){let a=n+o>>1;e[a/Cu|0]>t?o=a:n=a+1}return n*3}function Iu(e,t,n){let o=e.index.array,a=o.length/Jo;if(!a||a>65536||!Number.isInteger(a))return null;let i=new Uint32Array(a),r=new Float32Array(a);for(let u=0;u<a;u++){let y=u*Jo,x=o[y];for(let w=1;w<Jo;w++)if(o[y+w]!==x+Hl[w])return null;let _=Math.min(4095,Math.max(0,t(x)*4096|0));i[u]=_<<16|u}i.sort();for(let u=0;u<a;u++)r[u]=t(o[(i[u]&65535)*Jo]);let c=Fu(r,n),d=c/Jo,p=[],m=0,l=Math.ceil(d*Ov),f=u=>u===2?l:d;Fa.forEach((u,y)=>{p.push(m),m+=f(y)*u.length});let s=new o.constructor(m);for(let u=0;u<d;u++){let y=o[(i[u]&65535)*Jo];Fa.forEach((x,_)=>{if(u<f(_))for(let w=0;w<x.length;w++)s[p[_]+u*x.length+w]=y+x[w]})}return e.setIndex(new e.index.constructor(s,1)),{split:c,seeds:r,at:p,lasts:l}}function Dl(e,{split:t,seeds:n,at:o,lasts:a},i,r,c){let d=Fu(n,i)/Jo,p=c?2:Math.min(2,Math.floor(r)),m=Fa[p].length,l=p<2&&d*Jo===t?Math.floor(d*(r-p)):0;p===2?e.setDrawRange(o[2],Math.min(d,a)*m):e.setDrawRange(o[p]+l*m,(d-l)*m+(l?Math.min(l,p===1?a:l)*Fa[p+1].length:0))}var{sin:jn,cos:Is,min:qs,max:Ia,abs:Nl,hypot:Gs,PI:qu,exp:Cv,log:cw,floor:Gu,round:Sr}=Math,Us=(e,t=0,n=1)=>qs(n,Ia(t,e)),en=(e,t,n)=>e+(t-e)*n,Bl=1/2048,Wl=[[7,9],[6,8],[6,8]],Uu=[.165,.285],Fv=e=>()=>{e=e+1831565813|0;let t=Math.imul(e^e>>>15,1|e);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296},Er=(e,t)=>[e[1]*t[2]-e[2]*t[1],e[2]*t[0]-e[0]*t[2],e[0]*t[1]-e[1]*t[0]],Mr=(e,t)=>e[0]*t[0]+e[1]*t[1]+e[2]*t[2],Ut=e=>{let t=Gs(e[0],e[1],e[2])||1;return[e[0]/t,e[1]/t,e[2]/t]};function $u(e,t){let n=new DataView(t).getUint32(0,!0),o=JSON.parse(new TextDecoder().decode(new Uint8Array(t,4,n))),a=new Uint8Array(o.points*8),i=new Uint8Array(o.chains*8);e.decodeVertexBuffer(a,o.points,8,new Uint8Array(t,4+n,o.a)),e.decodeVertexBuffer(i,o.chains,8,new Uint8Array(t,4+n+o.a,o.b));let r=new Int16Array(a.buffer),c=new Uint16Array(i.buffer),d=[],p=0;for(let m=0;m<o.chains;m++){let l=[];for(let f=0;f<c[m*4];f++,p++)l.push([r[p*4]*Bl+Ko[0]+1.5,r[p*4+1]*Bl+Ko[1]+9,r[p*4+2]*Bl+Ko[2],.001*Cv(r[p*4+3]/4096)]);d.push({P:l,row:c[m*4+1],leafy:c[m*4+2]>0,hand:c[m*4+2]-1,lobe:c[m*4+3]})}return{lobes:o.lobes,rows:o.rows,chains:d}}var Fs=Ut([.84,.242,.485]);function Iv(e,t,n,o,a){let i=Fv(o*7919+17),r=e.P,c=r.length,d=r[c-1],p=s=>{let u=qs(s*(c-1),c-1.001),y=Gu(u);return[0,1,2].map(x=>en(r[y][x],r[y+1][x],u-y))},m=i()<.5?1:-1,l=Ut([(d[0]-t[0])/t[3]**2,(d[1]-t[1])/t[4]**2,(d[2]-t[2])/t[5]**2]),f=en(.82,1.18,i());for(let s=0;s<3;s++){let u=s>0,y=Wl[s][0]+Gu(i()*(Wl[s][1]-Wl[s][0]+1)),x=u?en(.16,.44,i())+.3*(s-1):.3,_=p(x),w=u?_:p(.7),v=u?d:p(1),g=Ut([0,1,2].map(H=>(w[H]-n[H])/n[3])),b=Ut([0,1,2].map(H=>g[H]*.7+l[H]*.7)),S=Ut([0,1,2].map(H=>b[H]+Fs[H]*.22+(H===1?.42:0)+(i()-.5)*.5)),k=Ut([0,1,2].map(H=>v[H]-_[H])),z=[0,1,2].map(H=>k[H]*(u?.35:1)+b[H]*.25+(H===1?-.42:0)+(H===0?.16:0)),E=(H=>{let L=Mr(H,S);return Ut(H.map((O,C)=>O-S[C]*L))})(z),M=Er(S,E),T=u?Ut(E.map((H,L)=>H*.55+M[L]*m*(s===1?.85:-.85))):E,A=Er(S,T);for(let H=0;H<y;H++){let L=H===y-1,O=H/(y-1),C=L?0:H%2?1:-1,D=u?(O-.5)*2.1:C*en(1.02,.52,O),I=u?_.map((te,ne)=>te+T[ne]*.035*i()):p(en(x,1,O)),W=(i()-.5)*.75,R=Is(D+(i()-.5)*.26),B=jn(D+(i()-.5)*.26),q=Ut([0,1,2].map(te=>T[te]*R+A[te]*B+S[te]*(.04+.1*i())+(te===1?-.16:0))),G=[0,1,2].map(te=>S[te]-A[te]*(C*.12+W)+(i()-.5)*.22),$=Mr(G,q),V=Ut(G.map((te,ne)=>te-q[ne]*$));a({at:I,axis:q,normal:V,long:en(Uu[0],Uu[1],i())*f*(L?1.15:1-.16*Nl(O-.45)),wide:en(.28,.37,i()),seed:i(),bend:en(.15,.6,i()),fold:en(.06,.26,i()),out:b,mid:w})}}}var Vu=Ut([Fs[0],Fs[1]+.75,Fs[2]]),qv=(e,t)=>{let n=9;for(let o of t)n=qs(n,Gs((e[0]-o[0])/o[3],(e[1]-o[1])/o[4],(e[2]-o[2])/o[5]));return Us((.9-n)/.34)},Gv=(e,t,n)=>{let o=[(e[0]-t[0])/t[3],(e[1]-t[1])/t[4],(e[2]-t[2])/t[5]],a=n?[0,1,2].map(i=>(e[i]-n[i])/n[3]):[0,0,0];return Us(Mr(o,Vu)*.85+Mr(a,Vu)*.72,-1,1)},Uv=Ut([-.7,.7,-.1]),Vv=(e,t)=>Us(Mr([0,1,2].map(n=>(e[n]-t[n])/t[n+3]),Uv),-1,1),$v=(e,t)=>Sr((t*.5+.5)*255)*4+e,_r={along:[0,1,.12,.4,.74,.12,.4,.74,.04,.25,.58,.88,.04,.25,.58,.88],across:[0,0,-.62,-1,-.64,.62,1,.64,-.36,-.9,-.9,-.36,.36,.9,.9,.36]};function jv(e,t){let n=[];for(let o of e)if(o.leafy){let a=n[o.hand]||={s:[0,0,0],n:0,tips:[],lobe:t[o.lobe]},i=o.P.at(-1);for(let r=0;r<3;r++)a.s[r]+=i[r];a.n++,a.tips.push(i)}return n.map(o=>{let a=o.s.map(d=>d/o.n),i=o.lobe,r=Ut([0,1,2].map(d=>(a[d]-i[d])/i[d+3]**2)),c=.3;for(let d of o.tips)c=Ia(c,Gs(d[0]-a[0],d[1]-a[1],d[2]-a[2]));return[...a.map((d,p)=>d-r[p]*.22*c-(p===1?.06:0)),c+.06]})}function Kv({chains:e,lobes:t,rows:n},o=1){let a=[],i=jv(e,t);e.forEach((y,x)=>{y.leafy&&Iv(y,t[y.lobe],i[y.hand],x,_=>{_.seed<=o&&a.push({..._,row:y.row,lobe:t[y.lobe],hand:i[y.hand]})})});let r=a.length,c=Fa[0],d=_r.along.length,p=new Float32Array(r*d*3),m=new Int8Array(r*d*4),l=new Uint16Array(r*d*2),f=new Uint16Array(r*d),s=new Uint32Array(r*c.length),u=new Float32Array((n.length+r)*20);return n.forEach((y,x)=>u.set(y,x*20)),a.forEach((y,x)=>{let{at:_,axis:w,normal:v,long:g,wide:b,bend:S,fold:k}=y,z=Er(w,v),h=n.length+x,E=h*20,M=qv(y.mid,t);u.set(n[y.row],E),u.set(_,E+12),u.set(w,E+15),u[E+18]=y.seed,u[E+19]=$v(Ia(-1,Gv(y.mid,y.lobe,y.hand)-.95*M),Ia(-1,Vv(y.mid,y.lobe)-.55*M));for(let T=0;T<d;T++){let A=x*d+T,H=_r.along[T],L=_r.across[T],O=S*H,C=Is(O),D=jn(O),I=g*b*Nl(L),W=Math.sign(L);for(let R=0;R<3;R++)p[A*3+R]=_[R]+g*H*(w[R]*C-v[R]*D*.55)+z[R]*W*I*Is(k)+v[R]*I*jn(k),m[A*4+R]=Sr(Us((v[R]*C+w[R]*D)*.94-z[R]*W*jn(k),-1,1)*127);l[A*2]=Sr((L*.5+.5)*65535),l[A*2+1]=Sr(H*65535),f[A]=h}for(let T=0;T<c.length;T++)s[x*c.length+T]=x*d+c[T]}),{n:r,position:p,normal:m,uv:l,id:f,index:s,table:u}}function Xv({chains:e},t=!1){let n=[],o=[],a=[],i=[],r=[],c=[],d=[],p=[],m=0;for(let l of e){let f=l.P[0][3],s=t?f>.1?9:f>.045?6:f>.016?4:3:f>.1?14:f>.045?9:f>.016?6:3,u=t&&l.leafy?[l.P[0],l.P.at(-1)]:l.P,y=u.length,x=null,_=0;for(let w=0;w<y;w++){let v=u[Ia(0,w-1)],g=u[qs(y-1,w+1)],b=Ut([g[0]-v[0],g[1]-v[1],g[2]-v[2]]);x||(x=Nl(b[1])<.9?[0,1,0]:[1,0,0]);let S=Ut(Er(b,x)),k=Er(S,b);x=k,w&&(_+=Gs(u[w][0]-u[w-1][0],u[w][1]-u[w-1][1],u[w][2]-u[w-1][2]));for(let z=0;z<=s;z++){let h=z/s*2*qu,E=Is(h),M=jn(h),T=u[w][3]*(f>.045?1+.07*jn(3*h+_*1.7)+.05*jn(5*h-_*2.3):1);for(let A=0;A<3;A++){let H=S[A]*E+k[A]*M;n.push(u[w][A]+H*T),o.push(Sr(H*127))}o.push(0),a.push(z/s*2*qu*Ia(.05,f)*.97,_*.16),i.push(l.row),r.push(u[w][3]),c.push(36+E*f,9.6+_*1.05+l.row*1.3,M*f)}if(w)for(let z=0;z<s;z++){let h=m+(w-1)*(s+1)+z,E=h+s+1,M=[h,h+1,E,E,h+1,E+1];d.push(...M),f>.02&&p.push(...M)}}m+=y*(s+1)}return{position:Float32Array.from(n),normal:Int8Array.from(o),uv:Float32Array.from(a),id:Uint16Array.from(i),girth:Float32Array.from(r),grain:Float32Array.from(c),near:Uint32Array.from(d),far:Uint32Array.from(p)}}function ju(e,{keep:t,phone:n}){let o=Kv(e,t),a=Xv(e,n),i=new je,r=new je,c=(d,p,m,l,f=!1)=>d.setAttribute(p,new be(m,l,f));c(i,"position",a.position,3),c(i,"normal",a.normal,4,!0),c(i,"uv",a.uv,2),c(i,"_tree_id",a.id,1),c(i,"_girth",a.girth,1),c(i,"color",Uint8Array.from({length:a.girth.length*4},(d,p)=>p%4===3?255:Bf[p%4]*255*Wf(a.position[(p>>2)*3+1])),4,!0),c(i,"_grain",a.grain,3),i.setIndex(new be(a.near,1)),c(r,"position",o.position,3),c(r,"normal",o.normal,4,!0),c(r,"uv",o.uv,2,!0),c(r,"_tree_id",o.id,1),r.setIndex(new be(o.index,1));for(let d of[i,r])Ou(d,"crown",o.table),d.computeBoundingBox(),d.computeBoundingSphere();return{wood:i,leaf:r,far:new be(a.far,1),box:new Ke(new X(...Ko)).union(i.boundingBox).union(r.boundingBox),leaves:o.n}}var Ku=[2,0,8,3,2,9,4,3,10,1,4,11,0,5,12,5,6,13,6,7,14,7,1,15],Xu=4.5,Yu=2600;function Yv(e,t,n,o){let a=e.length/3,i=[],r=new Uint32Array(33),c=n,d=p=>{let m=e[p*3]-t.x,l=e[p*3+1]-t.y,f=e[p*3+2]-t.z;return m*m+l*l+f*f};for(let p=0;p<a;p++){let m=Math.sqrt(d(p))/n;m<1&&r[Math.floor(m*32)+1]++}for(let p=1,m=0;p<33;p++)if(m+=r[p],m>o){c=n*(p-1)/32;break}for(let p=0;p<a;p++)d(p)<c*c&&i.push(p);return i}function Qu(e){let t=e.geometry,n=_r.along.length,{rows:o,ids:a}=t.userData.treeRows,i=a.count/n,r=new Float32Array(i*3);for(let f=0;f<i;f++){let s=a.getX(f*n)*20+12;for(let u=0;u<3;u++)r[f*3+u]=o[s+u]}let c=new je,d=new be(new Uint32Array(Yu*Ku.length),1);Object.assign(c.attributes,t.attributes),c.userData={...t.userData,dynamic:!0},c.setIndex(d),c.boundingSphere=t.boundingSphere,c.boundingBox=t.boundingBox,c.setDrawRange(0,0);let p=new He(c,e.material),m=new X,l=new X(1e6,0,0);return p.name="leaf rims",p.visible=!1,p.castShadow=!1,p.receiveShadow=e.receiveShadow,p.renderOrder=e.renderOrder,e.add(p),{mesh:p,update(f){if(e.worldToLocal(m.copy(f.position)),m.distanceTo(c.boundingSphere.center)>c.boundingSphere.radius+Xu){p.visible=!1,l.x=1e6;return}if(m.distanceToSquared(l)<.04)return;l.copy(m);let s=Yv(r,m,Xu,Yu),u=d.array,y=0;for(let x of s)for(let _ of Ku)u[y++]=x*n+_;c.setDrawRange(0,y),p.visible=y>0,d.clearUpdateRanges(),d.addUpdateRange(0,y),d.needsUpdate=!0}}}var Zu=`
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
`;var{sin:Ju,cos:Pl,tan:Qv,abs:Zv,min:Vs,max:Jv}=Math,Ze=(e,t,n)=>new X(e,t,n),qa=.3176,$s=[[.0149,.0735],[.1634,.0662],[.3711,.1197]].map(([e,t])=>({y:-.1575,z:e,w:t,t:.0605,l:1.0776})),em=[{y:.673,z:-.39,w:.1425,t:.04},{y:.362,z:-.289,w:.1375,t:.039},{y:.106,z:-.208,w:.098,t:.0375}].map((e,t)=>({...e,l:1.063-.004*t})),tn={x:.8797,w:.065,t:.0665,z0:-.237,y:[-.296,.8125]},kn={x:.858,w:.051,y:-.2602,t:.0423,z:[-.15,.47]},gt={x:.8925,w:.057,t:.0605,top:-.226,foot:-.839,z:[[-.0075,-.373],[.313,.373]],from:-.3},on={x:.8945,w:.0355,y:-.6145,t:.0585,z:[-.135,.44]},ex=90,tx=yn;function tm(e=Ze(1,1,1),t=!1,n=()=>gt.foot){let{piece:o,bolt:a,mesh:i}=_a(e,t,ex),r=Ze(1,0,0),c=Ze(0,Pl(qa),-Ju(qa));$s.forEach((l,f)=>o(1+f,Ze(-l.l+.004*f,l.y,l.z),Ze(l.l-.003*f,l.y,l.z),Ze(0,0,1),l.w,l.t,{r:.014,rows:26,dark:(s,u,y,x)=>{let _=x>.3?f<2:x<-.3?f>0:!1,w=(u+l.t)/(2*l.t);return(_?1-.72*Vs(1,w*1.8):1)*(u>0?.72:1)}})),em.forEach((l,f)=>o(4+f,Ze(-l.l,l.y,l.z),Ze(l.l,l.y,l.z),c,l.w,l.t,{r:.014,rows:f?26:46,dark:(s,u,y,x)=>x<-.3&&f<2?.62:x>.3&&f>0?.8:1}));for(let l of[-1,1]){let f=Qv(qa),s=u=>Ze(l*tn.x,u,tn.z0-f*1.013*u);o(l>0?7:8,s(tn.y[0]),s(tn.y[1]),r,tn.w,tn.t,{rows:14,r:.013,dark:(u,y,x,_,w)=>((tn.y[0]+tn.y[1])/2+x*Pl(qa)<-.1?.72:1)*(w<-.3||w>.3?1:.94)}),o(l>0?9:10,Ze(l*kn.x,kn.y,kn.z[0]),Ze(l*kn.x,kn.y,kn.z[1]),r,kn.w,kn.t,{rows:8,dark:()=>.62}),gt.z.forEach(([u,y],x)=>{let _=b=>Ze(l*gt.x,b,u+y*(gt.from-b)),w=()=>{let b=gt.foot;for(let S=0;S<4;S++)b=Jv(gt.foot-.6,Vs(gt.foot,n(l*gt.x,u+y*(gt.from-b))-.05));return b},v=w(),g=_(gt.top).distanceTo(_(v))/2;o(11+x*2+(l>0?0:1),_(gt.top),_(v),r,gt.w,gt.t,{rows:8,r:.013,dark:(b,S,k)=>.66+.34*Vs(1,(k+g)/.1)})}),o(l>0?15:16,Ze(l*on.x,on.y,on.z[0]),Ze(l*on.x,on.y,on.z[1]),r,on.w,on.t,{rows:7,r:.01,caps:[0,0],dark:(u,y,x)=>.7+.3*Vs(1,(.2875-Zv(x)-.055)/.05)})}let d=0,p=Ze(0,Ju(qa),Pl(qa));for(let l of[-1,1]){for(let[f,s]of[[0,[0]],[1,[0]],[2,[-.048,.046]]])for(let u of s)a(Ze(l*(.872+.006*tx(d)),$s[f].y+$s[f].t-4e-4,$s[f].z+u),Ze(0,1,0),d++);em.forEach((f,s)=>{for(let u of s<2?[-.055,.055]:[0])a(Ze(l*tn.x,f.y,f.z).addScaledVector(c,u).addScaledVector(p,f.t-4e-4),p,d++)});for(let f of[-.288])for(let[s,u]of gt.z)a(Ze(l*(gt.x+gt.w-4e-4),f,s+u*(gt.from-f)),Ze(l,0,0),d++);for(let f of[-.119,.426])a(Ze(l*(gt.x+gt.w-4e-4),on.y,f),Ze(l,0,0),d++)}let m=i();return m.computeBoundingSphere(),m.boundingBox=new Ke(Ze(-1.081,-.841,-.567),Ze(1.08,.839,.564)).applyMatrix4(new ze().makeScale(1/e.x,1/e.y,1/e.z)),m}var om=Ea+`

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
`;function nm(e,t,n,o,a){e.onBeforeCompile=i=>{Object.assign(i.uniforms,{uBenchSun:t,uBenchLive:a,uShMatrix:n.matrix,uShMap:n.map,uShNear:n.near,uShSize:n.size,uShOn:n.on,uShLite:n.lite}),i.vertexShader=`uniform mat4 uShMatrix; uniform vec3 uBenchSun; uniform float uBenchLive; attribute vec4 oak, oakHalf; varying vec3 vBenchNormal; varying vec4 vShCoord, vOak, vOakHalf;
`+i.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
      vBenchNormal=inverseTransformDirection(normalize(normalMatrix*normal),viewMatrix);
      vOak=oak; vOakHalf=oakHalf;
      vec3 benchWorld=(modelMatrix*vec4(position,1.)).xyz;

      float skim=1.-clamp(dot(vBenchNormal,normalize(mix(vec3(.840,.242,.485),uBenchSun,uBenchLive))),0.,1.);
      vShCoord=uShMatrix*vec4(benchWorld+vBenchNormal*mix(.015,.055,skim),1.);`),i.fragmentShader=`uniform vec3 uBenchSun; uniform float uBenchLive; varying vec3 vBenchNormal; varying vec4 vOak, vOakHalf;
`+om+o+i.fragmentShader.replace("#include <opaque_fragment>",`
      vec3 key=normalize(mix(vec3(.840,.242,.485),uBenchSun,uBenchLive));
      float facing=sceneFacing(vBenchNormal,key);
      shFaces=facing; float visibility=mix(1.,meadowShadow(),uBenchLive);
      float sunlight=facing*visibility;
      vec3 wood=benchOak(vOak,vOakHalf,vBenchNormal,smoothstep(.08,.78,sunlight));

      vec3 around=mix(vec3(.88,.96,.70),vec3(1.38,1.56,1.80),smoothstep(-.6,1.,vBenchNormal.y));
      outgoingLight=wood*mix(.60*around,vec3(1.48),pow(sunlight,1.12))*sceneShadowContrast(sunlight);
      outgoingLight=mix(outgoingLight,vec3(.46,.315,.175)*mix(.50,1.12,max(sunlight,.55*visibility)),.72*benchEdge(vOak,vOakHalf));
      #include <opaque_fragment>`)},e.customProgramCacheKey=()=>"bench-oak-laid"}var{abs:Kn,sin:js,cos:am,pow:rm,max:Ga}=Math;function im(e){let t=0;for(let n=0;n<e.count;n++){if(Kn(e.getY(n))>.002)continue;let o=e.getX(n),a=e.getZ(n),i=Mt.x[o<0?0:1],r=Mt.z[a<0?0:1];Kn(o-i)>.17||Kn(a-r)>.13||(e.setX(n,i+(o<0?.082:-.082)),e.setZ(n,r+(a<0?.082:-.082)),t++)}return t&&(e.needsUpdate=!0),t}var lm={reach:.215,drop:.046},ox=(e,t)=>Ga(0,1+(e*.83+t*1.17)/lm.reach);function cm(e,t,n){let r=[],c=[];function d(s,u,y,x,_){let w=s*e*.5,v=u*n*.5,g=Kn(w),b=Kn(v),S=.082,k=Ga(0,g-e*.5+S),z=Ga(0,b-n*.5+S),h=1-S/Ga(S,Math.sqrt(k*k+z*z)),E=Math.exp(-10*(w-.034)*(w-.034)),M=rm(Ga(0,u),6),T=(W,R)=>Ga(0,1-Kn(w-W)/R),A=M*(.023*T(-.49,.094)+.012*T(-.254,.042)+.027*T(.49,.061)+.009*T(.394,.092)),H=.0016*js(17*w+7*v)+.0012*js(4*w-22*v+.7),L=rm(Kn(s),6),O=t*.5-x+H-.007*E-.003*M-A*_-lm.drop*ox(w-e*.5,v-n*.5)*(x<.1?1:0),C=.001*am(32*w+3*v)+.001*js(12*w+7*v),D=w-s*(y+k*h)-s*L*(.006+.003*am(14*v)+.001*js(19*v+O*74)),I=v-u*(y+z*h)-M*(.006+.01*E+C+A*_*.69);return r.push(D,O,I),r.length/3-1}for(let s=0;s<=16;s++)for(let u=0;u<=36;u++){let y=d(2*u/36-1,2*s/16-1,.034,0,0);!u||!s||(u===1&&s===1||u===36&&s===16?c.push(y-37-1,y-1,y,y-37-1,y,y-37):c.push(y-37-1,y-1,y-37,y-37,y-1,y))}let p=[];for(let s=0;s<36;s++)p.push(s);for(let s=0;s<16;s++)p.push(s*37+36);for(let s=36;s>0;s--)p.push(592+s);for(let s=16;s>0;s--)p.push(s*37);let m=p;for(let[s,u,y]of[[.012,.004,.42],[.003,.013,.94],[0,.029,.81],[-.003,.071,.17],[-.014,.153,0],[-.014,t,0]]){let x=p.map(_=>d(2*(_%37)/36-1,2*Math.floor(_/37)/16-1,s,u,y));for(let _=0;_<x.length;_++){let w=(_+1)%x.length;c.push(m[_],m[w],x[_],m[w],x[w],x[_])}m=x}let l=d(0,0,0,t,0);for(let s=0;s<m.length;s++)c.push(m[s],m[(s+1)%m.length],l);let f=new je;return f.setAttribute("position",new dt(r,3)),f.setIndex(c),f.computeVertexNormals(),f}var sm=e=>`vec3[${e.length}](${e.map(t=>`vec3(${t.map(n=>{let o=String(n);return/\./.test(o)?o:o+"."}).join(",")})`).join(",")})`,nx=[[-.6,-.16,.34],[-.5,.16,.78],[-.22,-.19,.6],[-.15,.2,.98],[.17,-.17,.42],[.27,.19,.74],[.5,-.12,.92],[.6,.13,.5]],ax=[[-.62,-.1,.62],[-.4,-.03,.22],[-.33,-.17,.48],[-.08,-.07,.8],[.16,-.16,.3],[.29,-.04,.56],[.5,-.13,.9],[.64,-.05,.34]];function fm(e){let t=e.onBeforeCompile,n=e.customProgramCacheKey.bind(e);e.map=null,e.vertexColors=!1,e.color.set(16777215),e.onBeforeCompile=o=>{t(o),o.vertexShader=`varying vec3 vStone;
`+o.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vStone=position;`),o.uniforms.uWoodTile=nt,o.fragmentShader=Ht+`varying vec3 vStone;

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
        const vec3 TREAD[8]=${sm(nx)}, FRONT[8]=${sm(ax)};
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
      `)},e.customProgramCacheKey=()=>n()+"-limestone"}var um=`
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
}`;var rx=`

bool woBox(vec3 p){ return p.x>3.62&&p.x<5.72&&p.y>.50&&p.y<1.115&&(p.z<-7.8255||p.z<-7.766&&(p.y<.857||p.x>3.74&&p.x<5.593)); }
bool woEnd(vec3 p){ vec3 n=cross(dFdx(p),dFdy(p)); return p.y>.82&&abs(p.x-4.665)>.94&&woBox(p)&&abs(n.x)>.55*length(n); }
float woHash(vec2 p){ p=fract(p*vec2(.1031,.1030)); p+=dot(p,p.yx+33.33); return fract((p.x+p.y)*p.x); }
float woNoise(vec2 p){ vec2 i=floor(p),u=fract(p); u=u*u*(3.-2.*u); return mix(mix(woHash(i),woHash(i+vec2(1.,0.)),u.x),mix(woHash(i+vec2(0.,1.)),woHash(i+1.),u.x),u.y); }
vec3 wornOak(vec3 crisp,vec3 soft,vec2 uv,vec3 p,vec3 n){
  float px=length(fwidth(p)), near=1.-smoothstep(.003,.014,px);
  vec3 c=mix(soft,crisp,.34);

  bool box=woBox(p), end=woEnd(p), knee=box&&p.y<.82; float seam=0.;
  if(box){
    float cut=knee?floor(p.x*2.)*.37:step(.957,p.y)*.61+step(1.080,p.y)*.23; uv=(knee?vec2(p.y-.55*p.z,p.x+.35*p.z):end?vec2(p.z+cut*7.+step(4.7,p.x),p.y+.02*p.z):vec2(p.x+cut*7.,p.y+.8*p.z))/3.+cut;
    c=mix(vec3(.072,.041,.025),mix(soft,crisp,.12),knee||end?0.:.55);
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
}`,sx=`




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
bool shutterAt(vec3 p){ return p.z< -7.7&&p.y>2.7&&p.y<4.112&&min(abs(abs(p.x-4.6655)-.857),abs(abs(p.x+1.6345)-.857))<.262; }`;function Ks(e,t,n,o,a,i=null,r=!1){e.onBeforeCompile=c=>{Object.assign(c.uniforms,{uGardenSun:t,uGardenLive:a,uShMatrix:n.matrix,uShMap:n.map,uShNear:n.near,uShSize:n.size,uShOn:n.on,uShLite:n.lite}),r&&(c.uniforms.uTimber=Ss(),c.uniforms.uWoodTile=nt,c.vertexShader=`varying vec3 vPlank;
`+c.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vPlank=position;`),c.fragmentShader=`uniform mat4 modelMatrix;
`+ba+_s+sx+rx+Ht+um+Zc+`varying vec3 vPlank;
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
          if(cut.x<.08&&!(abs(vPlank.x-1.466)<.75&&vPlank.y<2.40))pull=woEnd(vPlank)?vPlank.zy:vMapUv*3.;
          #endif

          { float px=length(fwidth(vPlank)); vec4 t=textureLod(uWoodTile,vec2(pull.x/2.2,pull.y/.55)+.37,log2(max(px*float(textureSize(uWoodTile,0).x)/.55,1.))); vec3 f=t.rgb+.22*(t.a-.5); float k=px/.030;
            diffuseColor.rgb*=vec3(.86,.82,.79)*mix(vec3(1.),vec3(.66,.60,.58),woodCoat(f.g,k,.34))*mix(vec3(1.),vec3(1.28,1.24,1.17),woodCoat(f.b,k,.22)); }
        }`)),r&&(c.uniforms.uGardenBrush=jo()),i&&(c.uniforms.uSillFlowerDetail={value:i},c.vertexShader=`varying vec2 vSillUv; varying float vSillHeight;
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
      ${i?`

      vec3 detail=texture2D(uSillFlowerDetail,vSillUv).rgb;
      float value=max(detail.r,max(detail.g,detail.b));
      float pigmentDetail=.36+.86*smoothstep(.015,.72,value);
      float foliage=smoothstep(1.14,1.19,vSillHeight);
      outgoingLight*=mix(.96,pigmentDetail,foliage);`:""}
      #include <opaque_fragment>`)},e.customProgramCacheKey=()=>"garden-paint-v924-"+!!i+"-"+r}var{cos:ix,sin:Xs,PI:lx}=Math,cx=1.09;function mm(){let e=ds({lod:!0}),t=[],n=new jt,o=new jt,a=vo(0,0,0),i=(f,s,u)=>n.set(f).lerp(o.set(s),u),r=[{vertex:0,near:0,far:0}],c=0,d=0;function p(f,s,u=1,y=0,x=0,_=0,w=0){let v=e.point(a.set(f.x+c,f.y-d,f.z),s,u);return t.push(Math.round(127*y),Math.round(127*x),_,Math.round(125*Xs(w*19.3))),v}e.grid(3,24,(f,s)=>{p(vo(3.71+1.91*f,cx+.007*Xs(lx*s)+.0035*Xs(41*f+4*s)+.003*ix(29*s+23*f),-8.178+.332*s),i(4140828,5915949,Math.min(1,s*1.55)),.62+.17*Xs(31*f+6*s),2*f-1,s,-85,0)},[3,3]);for(let[f,s]of[[cl,0],[5.838,.043]])r.push(e.mark()),c=f-cl,d=s,Cf(e,p,i);let m=e.finish("The boxes under the windows");return m.geometry.setAttribute("floret",new Rc(new Int8Array(t),4,!0)),fx(m,r,e.mark()),m}function fx(e,t,n){let o=e.geometry,a=o.attributes.position,i=vo(0,0,0),r=vo(0,0,0),{near:c,far:d}=e.userData.lod,p=new ze,m=new At;for(let u=0;u<t.length;u++){let y=t[u],x=(t[u+1]??n).vertex;y.box=new Ke;for(let _=y.vertex;_<x;_++)y.box.expandByPoint(i.fromBufferAttribute(a,_));y.box.expandByScalar(.1),y.wide=y.box.clone().expandByScalar(.15)}let l=!1,f=!1,s=null;e.onBeforeRender=(u,y,x)=>{if(o.drawRange.start||o.drawRange.count!==1/0||x.isArrayCamera||o.index!==c&&o.index!==d)return;r.setFromMatrixPosition(x.matrixWorld);let _=o.index===c?"near":"far";_==="near"&&t.every(k=>k.box.getCenter(i).applyMatrix4(e.matrixWorld).distanceToSquared(r)>36)&&(_="far",o.setIndex(d),f=!0),p.multiplyMatrices(x.projectionMatrix,x.matrixWorldInverse).multiply(e.matrixWorld),m.setFromProjectionMatrix(p);let w=0,v=t.length;s||=Es(new ze);let g=!e.userData.seenThrough?.()&&s.from(i.copy(r).applyMatrix4(p.copy(e.matrixWorld).invert())),b=k=>!m.intersectsBox(k.box)||g&&s.self.hides(k.wide);for(;w<v&&b(t[w]);)w++;for(;v>w+1&&b(t[v-1]);)v--;if(!w&&v===t.length)return;let S=(t[w]??n)[_];o.setDrawRange(S,(t[v]??n)[_]-S),l=!0},e.onAfterRender=()=>{f&&o.setIndex(c),l&&o.setDrawRange(0,1/0),f=l=!1}}function dm(e){let t=e.onBeforeCompile,n=e.customProgramCacheKey.bind(e);e.onBeforeCompile=o=>{t(o),o.uniforms.uGardenBrush=jo(),o.uniforms.uWoodTile=nt,o.vertexShader=`attribute vec4 floret; varying vec4 vFloret;
`+o.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vFloret=floret;`),o.fragmentShader=vs+Ht+`varying vec4 vFloret;
`+o.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>

    diffuseColor.rgb=clamp(diffuseColor.rgb,0.,1.5);
    if(vFloret.z<-.1){
      if(vFloret.z>-.5){
        diffuseColor.rgb=woodPaint(diffuseColor.rgb,vFloret.xy,vFloret.w,0.,max(length(dFdx(vFloret.xy)),length(dFdy(vFloret.xy))));
      }else{
        vec4 wash=texture2D(uGardenBrush,vFloret.xy*vec2(2.056,1.29));
        diffuseColor.rgb*=.58+.91*wash.r+.51*wash.g+.41*wash.b;
      }
    }`)},e.customProgramCacheKey=()=>n()+"-window-box"}var pm=eo.has("house");function hm(e,t,n,o,a,i,r=!1){let c=d=>new t.Color(...d.map(p=>p/255)).convertSRGBToLinear();e.onBeforeCompile=d=>{Object.assign(d.uniforms,{uTrowelTile:xr.tile,uTrowelOn:xr.on,uStackTile:nt,uNoSun:Nt,uStackHour:wa,uChimneySun:n,uChimneyLive:i,uChimneyLit:{value:c(r?[103,106,98]:pm?[152,120,92]:[169,155,128])},uChimneyShade:{value:c(r?[43,47,43]:pm?[54,41,26]:[49,54,45])},uChimneyMedian:{value:c(r?[147,151,149]:[197,177,151])},uShMatrix:o.matrix,uShMap:o.map,uShNear:o.near,uShSize:o.size,uShOn:o.on,uShLite:o.lite}),d.vertexShader=`uniform mat4 uShMatrix; varying vec4 vShCoord; varying vec3 vChimneyNormal; varying vec3 vChimneyLocal;
`+d.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
   vec3 world=(modelMatrix*vec4(position,1.)).xyz;
   vChimneyLocal=position;
   vChimneyNormal=inverseTransformDirection(normalize(normalMatrix*normal),viewMatrix);
   vShCoord=uShMatrix*vec4(world+vChimneyNormal*.055,1.);`),d.fragmentShader=`uniform vec3 uChimneySun,uChimneyLit,uChimneyShade,uChimneyMedian; uniform float uChimneyLive,uNoSun,uStackHour; varying vec3 vChimneyNormal; varying vec3 vChimneyLocal;
`+Qo+(r?"":Af)+a+d.fragmentShader.replace("#include <opaque_fragment>",`
   vec3 n=normalize(vChimneyNormal);
   vec3 key=normalize(mix(vec3(.840,.242,.485),uChimneySun,uChimneyLive));
   float facing=smoothstep(-.025,.72,dot(n,key))*(1.-.72*uNoSun);
   shFaces=facing; float visibility=mix(1.,meadowShadow(),uChimneyLive);
   vec3 pigment=mix(vec3(1.),clamp(diffuseColor.rgb/uChimneyMedian,vec3(.48),vec3(1.48)),${r?".94":".22"});
   outgoingLight=mix(mix(uChimneyShade,uChimneyLit,.09),uChimneyLit,facing*visibility)*pigment*sceneShadowContrast(facing*visibility);

   outgoingLight*=mix(vec3(1.),mix(vec3(1.75,2.0,2.65)*(.90+.16*n.y),vec3(.80,.84,.98),smoothstep(0.,.08,min(uStackHour,1.-uStackHour))),smoothstep(.25,.8,dot(n.xz,vec2(-.765,-.644)))*(1.-facing*visibility)*uChimneyLive);
   ${r?"":$1+`
   outgoingLight*=stackLime(vChimneyLocal,n,key,facing*visibility,1./gl_FragCoord.w);
   outgoingLight*=mix(vec3(1.),vec3(1.70,1.95,2.45),(1.-facing*visibility)*uChimneyLive*(1.-smoothstep(0.,.08,min(uStackHour,1.-uStackHour))));      // (by day: lime in the shade and not brown wood)`}
   #include <opaque_fragment>`)},e.customProgramCacheKey=()=>"laid-chimney-"+r}var vm=`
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
`;var xm=`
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
`;var Ys=4,Qs=[128,64],ux=.68,{min:kr,max:Ol}=Math;function mx(){let[e,t]=Qs,n=e*Ys,o=new Uint8Array(n*t*2),a=977,i=()=>(a=Math.imul(a,1664525)+1013904223>>>0)/4294967296;for(let r=0;r<Ys;r++){let c=new Float32Array(e*t),d=new Float32Array(e*t),p=26,m=Array.from({length:p},(l,f)=>{let s=(f+.5)/p-.5;return{order:i(),x:.5+.54*s+.05*(i()-.5),h:(1-1.5*s*s)*(.48+.47*i()),lean:.32*s+.14*(i()-.5),w:.01+.007*i(),g:i()}}).sort((l,f)=>l.order-f.order);for(let l of m)for(let f=0;f<t;f++){let s=(f+.5)/t,u=s/l.h;if(u>=1)break;let y=(l.x+l.lean*u*u)*e,x=l.w*e*(1-u**2.2)*(.7+.3*kr(1,u*4)),_=kr(1,Ol(0,(.06+.84*u)*(.72+.5*l.g)*(.35+.65*l.h/.9)));for(let w=Ol(0,Math.floor(y-x-1));w<=kr(e-1,Math.ceil(y+x+1));w++){let v=kr(1,Ol(0,x+.5-Math.abs(w+.5-y)))*kr(1,.15+5*u),g=f*e+w;c[g]=c[g]*(1-v)+_*v,d[g]+=(1-d[g])*v}}for(let l=0;l<t;l++)for(let f=0;f<e;f++){let s=(l*n+r*e+f)*2;o[s]=Math.round(255*c[l*e+f]),o[s+1]=Math.round(255*d[l*e+f])}}return o}var Cl=null;function ym(){if(Cl)return Cl;let e=new gn(mx(),Qs[0]*Ys,Qs[1],Mc,ha);return e.wrapS=e.wrapT=ss,e.magFilter=Jt,e.minFilter=pa,e.generateMipmaps=!0,e.needsUpdate=!0,e.name="sward",Cl={value:e}}var Fl=.37,gm=.145,wm=.56,Il=2,bm=`
uniform sampler2D uSward;
vec2 swardBend(vec2 a){ return .36*abs(fract(a.yx*vec2(.71,.83)+vec2(.2,.7))-.5); }

vec3 sward(vec2 p,vec3 n,vec3 eye,float crest){
  vec2 dx=dFdx(p),dy=dFdy(p); float px=length(abs(dx)+abs(dy)),come=smoothstep(.005,.016,px)*(1.-smoothstep(.24,.62,px));
  if(come<.01)return vec3(1.);
  float far=max(length(eye.xz),.01); vec2 to=eye.xz/far, side=vec2(-to.y,to.x);
  float rate=max(eye.y/far+dot(n.xz,to)/max(n.y,.3),.035), reach=min(${gm.toFixed(3)}/rate,${(Fl*Il).toFixed(3)});

  vec2 q=mat2(.891,.454,-.454,.891)*p, tq=mat2(.891,.454,-.454,.891)*to, sq=vec2(-tq.y,tq.x);
  float lod=max(0.,log2(length(vec2(dot(dx,side),dot(dy,side)))*${(Qs[0]/wm).toFixed(1)})+.2), lit=0.,left=1.,sway=2.4*crest,over=smoothstep(.10,.32,rate),tone=.28-.24*over;
  for(int k=${Il-1};k>=0;k--){
    vec2 a=q+tq*((float(k)+.5)*${(1/Il).toFixed(4)}*reach),c=floor((a+swardBend(a))*${(1/Fl).toFixed(5)});
    vec3 h=fract(sin(dot(c,vec2(12.71,31.17)))*vec3(43758.55,22578.15,19642.35));
    vec2 v=(c+.5+(h.xy-.5)*.80)*${Fl.toFixed(3)}; v-=swardBend(v)+q; float up=dot(v,tq)*rate, size=.70+.55*h.z, y=up/(${gm.toFixed(3)}*size), x=(dot(v,sq)+.020*y*y*sway)/(${wm.toFixed(3)}*size);
    if(up<=0.||y>=1.||abs(x)>=.5)continue;
    vec2 s=textureLod(uSward,vec2((floor(h.x*3.99)+.5+(h.y>.5?x:-x)*.97)*${(1/Ys).toFixed(4)},y),min(lod,5.)).rg*smoothstep(1.,.8,y);
    lit+=left*(s.y*.54+.80*s.x)*(1.+tone*(h.y-.5)); left*=1.-s.y; if(left<.03)break;
  }
  float v=mix((lit+left*.54)*${(1/ux).toFixed(4)},1.,.66*over);
  return mix(vec3(1.),v*mix(vec3(.93,1.,1.12),vec3(1.05,1.01,.92),smoothstep(.72,1.35,v))*(1.+crest*vec3(.40,.34,.19)),come);
}
`,Sm=`
uniform vec3 uGustDir; uniform float uWindMean; varying float vCrest;
float meadowCrest(vec2 at){
  float along=dot(at,uGustDir.xy),over=dot(at,vec2(-uGustDir.y,uGustDir.x)),run=along-uGustDir.z;
  float crest=.5+.5*sin(.400*run+1.35*sin(.19*over+.6*sin(.05*run))+.8*sin(.083*over-.021*uGustDir.z+1.7));
  return crest*crest*(1.5-.5*crest)*smoothstep(.3,1.2,uWindMean);
}
`;var Kt={half:55,near:200,far:700},_m={tan:.012,max:.5},Zs=e=>e.toFixed(4),Em=.85,zr="vec2 shadeWander(vec2 p){return .30*vec2(sin(p.x*1.7+1.9*sin(p.y*.83)),sin(p.y*1.9+1.7*sin(p.x*.71+2.)));}",Mm=`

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
// The same of a wider disc, so wide of the map to either side of a place in it (the lake's shade, water.js): asked at its four corners, each of which answers for ${Em.toFixed(2)} m round it. Its

float sceneSureWide(vec3 c,vec2 at,float wide){
 vec2 o=vec2(max(0.,wide-${(Em/(2*Kt.half)).toFixed(7)}));bool light=c.z<.99,shade=true;
 for(int i=0;i<4;i++){vec3 cell=sceneCell(at+o);light=light&&cell.z>0.;shade=shade&&c.z-.0038>cell.y;if(o.x==0.||!light&&!shade)break;o=i==1?vec2(o.x,-o.y):-o;}
 return light?1.:shade?0.:-1.;
}
float scenePcf(vec3 c,vec2 slope,float k){float sure=sceneSure(c,slope);return sure<0.?sceneFilter(c,slope,k):sure;}
#ifdef LOOK_SOFT




float sceneSoft(vec3 c,vec2 slope){
 float sure=sceneSure(c,slope);if(sure>=0.)return sure;
 float shK=4096./uShSize.x,texM=${Zs(2*Kt.half)}/uShSize.x,rFar=${Zs(_m.max)}/texM;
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


  float w=mix(dmin,dz/n,.25)*${Zs(Kt.far-Kt.near)}*${Zs(_m.tan)}/texM;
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
`,Vt=bn+vs+`
uniform sampler2D uShMap, uShNear;
uniform vec2 uShSize;
uniform float uShOn;
uniform float uShLite;
varying vec4 vShCoord;
${Mm}vec3 sceneShadeTint(float lit){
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
`,dx=`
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
`,px=`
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
`,Ua=`
#ifdef SHADE_AT_POINTS
${bn}
uniform sampler2D uShMap, uShNear; uniform vec2 uShSize; uniform float uShOn, uShLite; varying float vShade;
${Mm}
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
`;function wo(e,t,n,o,{wind:a=!1,turf:i=!1,glass:r=!1,roof:c=!1,bark:d=!1,soft:p=!1,stiff:m=!1,skim:l=!1,trim:f=!1,returns:s=!1,leafy:u=!1,low:y=!1,houseCentre:x=null,bank:_=null,ground:w=null,sward:v=!1,breeze:g=null}={}){v&&=!!(i&&w&&_&&g);let b=!!e.userData.glints,S=e.onBeforeCompile,k=e.customProgramCacheKey.bind(e);e.onBeforeCompile=z=>{S(z),(i||d||f)&&(z.uniforms.uGardenBrush=jo()),c&&(z.uniforms.uLimeTile=ya.lime),c&&(z.uniforms.uWoodTile=nt),z.vertexShader=z.vertexShader.replace("#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )","#if 1"),Object.assign(z.uniforms,{uSceneSun:t,uSceneLive:o,uShMatrix:n.matrix,uShMap:n.map,uShNear:n.near,uShSize:n.size,uShOn:n.on,uShLite:n.lite}),f&&(z.uniforms.uHouseCentre={value:x},z.uniforms.uTimber=Ss()),i&&w&&Object.assign(z.uniforms,w.uniforms),v&&(z.uniforms.uSward=ym(),z.uniforms.uGustDir=g.gust,z.uniforms.uWindMean=g.spd),i&&w&&_&&Object.assign(z.uniforms,{uSea:_.level,uBankTime:_.time,uBankLight:zf});let h=l&&_;h&&Object.assign(z.uniforms,{uSkimSea:_.level,uSkimTime:_.time});let E=i&&w&&!a;z.vertexShader=(v?Sm:"")+(E?`uniform vec4 uHomeFrame; uniform vec2 uHomeHalf, uTreeFoot;
`+zr+`
`:"")+`varying vec2 vSceneGround; varying vec3 vSceneNormal; varying vec3 vSceneWorld;
`+(c?`varying vec3 vRoofLocal, vSlopeNormal;
`:"")+(a?"":`uniform mat4 uShMatrix; varying vec4 vShCoord;
`)+z.vertexShader.replace("#include <project_vertex>",`${c?"vRoofLocal=position; vSlopeNormal=inverseTransformDirection(normalize(normalMatrix*vec3(0.,1.,position.z>-3.52?.886:-.886)),viewMatrix);":""}
   vSceneWorld=(modelMatrix*vec4(transformed,1.)).xyz;
   vSceneGround=vSceneWorld.xz;${v?" vCrest=meadowCrest(vSceneGround);":""}
   vSceneNormal=inverseTransformDirection(normalize(transformedNormal),viewMatrix);
   ${a?"":`vShCoord=uShMatrix*vec4((modelMatrix*vec4(transformed,1.)).xyz+vSceneNormal*${c?".012":l?"mix(.025,.062,1.-clamp(dot(vSceneNormal,uSceneSun),0.,1.))":".025"}${m?"+uSceneSun*.9":""},1.);`}
   ${E?`{
     vec2 d=vSceneGround-uHomeFrame.xy, out_=max(abs(vec2(dot(d,uHomeFrame.zw),dot(d,vec2(-uHomeFrame.w,uHomeFrame.z))))-uHomeHalf,0.);
     vec2 w=shadeWander(vSceneGround)*smoothstep(.9,2.4,length(out_))*smoothstep(1.,3.,distance(vSceneGround,uTreeFoot));
     vShCoord+=uShMatrix*vec4(w.x,0.,w.y,0.); }`:""}
   #include <project_vertex>`),(m||l)&&(z.vertexShader=`uniform vec3 uSceneSun;
`+z.vertexShader),d&&(z.vertexShader=`varying vec3 vWoodRest;
`+z.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
#ifndef WOOD_REST
#define WOOD_REST position
#endif
 vWoodRest=WOOD_REST;`),z.fragmentShader=`varying vec3 vWoodRest;
`+dx+px+Z1+J1+eu+Q1+z.fragmentShader,z.fragmentShader=z.fragmentShader.replace("#include <colorspace_fragment>",`#include <colorspace_fragment>
 gl_FragColor.a*=1.-barkShine;`),z.uniforms.uBarkTile=Un.tile,z.uniforms.uBarkOn=Un.on,z.uniforms.uBarkDusk=Un.dusk,z.uniforms.uBarkHour=Un.hour);let M=i&&w?`uniform mat4 uShMatrix;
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
   ${d?`{ vec3 skin=normalize(vSceneNormal),look=normalize(vSceneWorld-cameraPosition); if(dot(skin,look)>0.)skin=-skin;
     shFaces=max(sceneFacing(vSceneNormal,sceneKey),smoothstep(-.42,.12,dot(skin,sceneKey))*max(0.,dot(look,sceneKey))); }`:""}
   ${i||d||u||b?"":`shFaces=${c?"max(sceneFacing(vSlopeNormal,sceneKey),sceneFacing(vSceneNormal,sceneKey))":"sceneFacing(vSceneNormal,sceneKey)"};`}
   ${c?"shNear=1.;":""}
   float sceneVisibility=mix(1.,${i&&w?"apronShadow(vSceneGround)":l?"timberShadow()":d||m?"meadowShadowFast()":"meadowShadow()"},uSceneLive);
   ${i?"outgoingLight=sceneMeadowPigment(outgoingLight,vSceneGround);":""}
   ${v?"outgoingLight*=sward(vSceneGround,normalize(vSceneNormal),cameraPosition-vSceneWorld,vCrest);":""}
   ${i&&w?"earthEye=cameraPosition-vSceneWorld;earthHigh=vSceneWorld.y;strawFine=smoothstep(.16,.60,length(fwidth(vSceneGround)));earthSun=mix(1.,sceneVisibility,uSceneLive);outgoingLight=gardenContact(wallFoot(groundDirt(turfDepth(groundPaint(outgoingLight,vSceneGround),vSceneGround,dot(footTraffic(vSceneGround),vec2(.69,.31)),length(fwidth(vSceneGround))),vSceneGround,length(fwidth(vSceneGround))),vSceneGround,length(fwidth(vSceneGround))),vSceneGround);":""}
   ${i&&w?"outgoingLight=campDusk(vSceneGround,sodDusk(vSceneGround,outgoingLight));":""}
   ${i&&w&&_?"outgoingLight=paintBank(outgoingLight,vSceneWorld,length(fwidth(vSceneGround)));":""}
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
      outgoingLight+=rim*(1.-eve)*(.30+1.2*splitBark.g)*vec3(.74,.37,.10); outgoingLight=mix(outgoingLight,barkEdge,barkShine); }`:p?"outgoingLight=mix(outgoingLight,washingLight(outgoingLight,vSceneNormal,vSceneWorld-cameraPosition,sceneKey,sceneVisibility),uSceneLive);":u?`{
      float up=sceneFacing(vSceneNormal,sceneKey);${y?" up=mix(sceneFacing(vec3(0.,1.,0.),sceneKey),up,mix(.25,1.,sceneVisibility));":""}
      vec3 sunlit=sceneSurfaceLight(up,1.)*sceneShadeTint(up);
      vec3 sunk=sceneTurfLight(sceneVisibility)*sceneTurfTint(sceneVisibility)/(sceneTurfLight(1.)*sceneTurfTint(1.));

      float against=max(0.,dot(normalize(vSceneWorld-cameraPosition),sceneKey));
      float through=against*against*against*sceneVisibility;
      outgoingLight*=mix(vec3(1.),sunlit*mix(vec3(1.),sunk,.86)*(1.+through*vec3(.46,.42,.22))${y?"*mix(vec3(1.08,.99,.93),vec3(1.),sceneVisibility)":""},uSceneLive); }`:`outgoingLight *= mix(1.,${i?"sceneTurfLight(sceneVisibility)":"sceneSurfaceLight(sceneFacing(vSceneNormal,sceneKey),sceneVisibility)"},uSceneLive);
      outgoingLight *= mix(vec3(1.),${i?"sceneTurfTint(sceneVisibility)":"sceneShadeTint(sceneFacing(vSceneNormal,sceneKey)*sceneVisibility)"},uSceneLive);
      ${i&&w?"outgoingLight*=mix(vec3(1.),vec3(1.24,.965,.78),earthLaid*(1.-earthSun));      // (V781: earth in shade goes umber; by the grass's own cool tint it was wet cement)":""}`}
   ${s?`{ vec3 en_=normalize(vSceneNormal); float along_=dot(vSceneWorld.xz-vec2(0.,-1.),vec2(.644,-.765)), end_=max(smoothstep(.6,.8,abs(dot(en_,vec3(.644,0.,-.765)))),.75*smoothstep(.5,.9,-en_.y)*smoothstep(6.30,6.44,abs(along_-1.466))); outgoingLight*=mix(vec3(1.),vec3(.45,.42,.45),end_*(1.-smoothstep(.05,.45,sceneFacing(vSceneNormal,sceneKey)*sceneVisibility))*uSceneLive); 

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
    ${eo.has("house")?U1:""}

    ${V1}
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
   ${h?"outgoingLight=waterLight(outgoingLight,vSceneWorld,normalize(vSceneNormal),sceneKey,smoothstep(-17.2,-18.6,vSceneWorld.z));":""}
  `,H=r?"vec2 q = vGlassUv;":"#include <opaque_fragment>";z.fragmentShader=(v?`#define TURF_THIN 1.
varying float vCrest;
`:"")+"uniform vec3 uSceneSun; uniform float uSceneLive; varying vec2 vSceneGround; varying vec3 vSceneNormal; varying vec3 vSceneWorld;"+(f?_s+" uniform vec3 uHouseCentre;":"")+(c?" varying vec3 vRoofLocal, vSlopeNormal;"+Ms+Qo+xs+cf+Ht:"")+(s&&!c?Qo:"")+`
`+Vt+(i&&w?Xo+xm:"")+(i&&w&&_?Tf:"")+(v?bm:"")+(h?vm:"")+M+T+z.fragmentShader.replace(H,A+H)},e.customProgramCacheKey=()=>k()+"-scene-light-v713b-"+(c?"hw-":"")+(m?"stiff-":"")+(l?"skim-":"")+(u?"leafy-":"")+(y?"low-":"")+(b?"glints-":"")+(v?"sward-":"")+(s?"returns-":"")+[a,i,r,c,d,p,f,!!w,!!(i&&w&&_)].join("-"),e.needsUpdate=!0}function km(e,t=""){return/home|tree|bench|clothes/.test(e)||/^WEB_HM_(home|bench|clothes|shore)_/.test(t)||/^WEB_Illustrated(Bark|Leaf)/.test(t)||/^WEB_petal_/.test(t)}var Js=`float sceneTurfHill(vec2 q){ return .5+.5*sin(2.3*q.x+1.7*sin(1.1*q.y+.6*q.x))*sin(2.6*q.y-1.4*sin(.9*q.x-.7*q.y)); }
`,zm=Vt.slice(Vt.indexOf("vec3 sceneTurfTint("),Vt.indexOf("float sceneFacing("));var Tm=`


float sideDabs(vec2 p, float px) {
  vec2 at = (p - vec2(5.35, 1.95)) / vec2(1.75, 1.70); at = vec2(at.x + .30 * at.y, at.y); float heap = exp(-dot(at, at));
  float way = .5 * (hwNoise(p * .9 + vec2(0., 4.)) - .5), cloud = .62 * hwNoise(vec2(p.x * .62 + way, p.y * .95 - way)) + .38 * hwNoise(vec2(p.x * 1.7 + 9., p.y * 2.3 + way));
  return (.032 + .37 * heap) * (.35 + 1.3 * cloud) * smoothstep(.10, .45, p.y);
}
`;var hx=eo.has("house"),Rm={front:4.24,rear:4.28};function Lm(e,t,n,o,a,i,r){let c=p=>new t.Color(...p.map(m=>m/255)).convertSRGBToLinear(),d={uPlasterCenter:{value:new t.Vector3(...n.center)},uPlasterLit:{value:c(n.lit_srgb)},uFrontLit:{value:c(n.front_lit_srgb||n.lit_srgb)},uPlasterShade:{value:c(n.shade_srgb)},uRearShade:{value:c(n.rear_shade_srgb)},uPlasterMedian:{value:c(n.source_median_srgb)},uWearBounds:{value:new t.Vector4(...n.weathered_corners)},uSideTextureStrength:{value:n.side_texture_strength??.22},uGablePaint:{value:e.name.startsWith("WEB_HM_home_plaster_38")?1:0},uGableMedian:{value:c([127,128,110])},uPlasterSun:o,uPlasterLive:r,uWallSun:wn,uNoSun:Nt,uLimeTile:ya.lime,uWallTile:nt,uShMatrix:a.matrix,uShMap:a.map,uShNear:a.near,uShSize:a.size,uShOn:a.on,uShLite:a.lite,uHwOpen:qt.rect,uHwOpenSpan:qt.span,uHwOpenNo:qt.no,uHwOpenKind:qt.kind};vr.sun=o,vr.live=r,e.onBeforeCompile=p=>{Object.assign(p.uniforms,d),p.vertexShader=`uniform mat4 uShMatrix; uniform vec4 uWearBounds; varying float vQuietSide; uniform vec3 uPlasterCenter; varying vec4 vShCoord;
      varying vec3 vPlasterWorld; varying vec3 vPlasterNormal; varying vec3 vPlasterLocal; varying float vWallAxis;
`+p.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
      vPlasterWorld=(modelMatrix*vec4(position,1.0)).xyz;
      vPlasterLocal=vec3(position.x,-position.z,position.y);





      vWallAxis=abs(normal.x)>abs(normal.z) ? 1. : 0.;
      vQuietSide=(abs(normal.x)>.75 && position.x<uWearBounds.x+.10) ? 1. : 0.;
      vec3 wallNormal=abs(normal.x)>abs(normal.z) ? vec3(sign(normal.x),0.,0.) : vec3(0.,0.,sign(normal.z));
      if(abs(normal.y)>.9) wallNormal=vec3(0.,sign(normal.y),0.);
      vPlasterNormal=inverseTransformDirection(normalize(normalMatrix*wallNormal),viewMatrix);
      vec3 radial=vec3(vPlasterWorld.x-uPlasterCenter.x,0.,vPlasterWorld.z-uPlasterCenter.z);
      if(dot(vPlasterNormal,radial)<0.)vPlasterNormal=-vPlasterNormal;
      vShCoord=uShMatrix*vec4(vPlasterWorld,1.0);   // (the house's bend is added after this, web/src/main.js)`),p.fragmentShader=p.fragmentShader.replace("#include <map_fragment>",`
      #ifdef USE_MAP


      vec4 paint=plasterPaint(map,vMapUv); float run=max(uGablePaint,step(.5,vWallAxis));
      if(run>0.) paint.rgb=mix(paint.rgb,mix(softPic(map,vMapUv,6.+2.5*uGablePaint).rgb,paint.rgb,.20),run);
      diffuseColor*=paint;
      #endif`),p.fragmentShader=`
      vec4 plasterPaint(sampler2D pigmentMap,vec2 uv){


        return texture2D(pigmentMap,uv);
      }
      uniform mat4 uShMatrix; vec4 plasterSh;
      uniform vec3 uPlasterCenter,uFrontLit,uPlasterLit,uPlasterShade,uRearShade,uPlasterMedian,uPlasterSun;
      uniform float uPlasterLive,uSideTextureStrength,uGablePaint,uWallSun; uniform vec3 uGableMedian; uniform float uNoSun; varying float vQuietSide; uniform vec4 uWearBounds; varying vec3 vPlasterWorld,vPlasterNormal,vPlasterLocal; varying float vWallAxis;
`+Ms+xs+Qo+q1+ba+Tm+df+wl+i.replaceAll("vShCoord.xyz/vShCoord.w","plasterSh.xyz/plasterSh.w")+p.fragmentShader.replace("#include <opaque_fragment>",`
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
      ${G1}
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
      ${hx?`{




        float zb=vPlasterLocal.z, fw=max(.007,fwidth(zb));
        float eaveEdge=mix(mix(${Rm.rear},${Rm.front},front),4.16,smoothstep(.055,.14,fw));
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
      #include <opaque_fragment>`)},e.customProgramCacheKey=()=>"limewash-relief"}var vx={z:.958,top:4.55},xx={z:.99,top:4.538};function Am({v:e,tri:t,grain:n}){let o=xo[0],a=(o.x[0]+o.x[1])/2,i=9794382,r=7096885,c=(f,s,u,y,x)=>{t(f,s,u,x),t(f,u,y,x)};function d(f,s,u,y,x,_,w,v,g,b,S=!1){let k=E=>[[-1,-1],[1,-1],[1,1],[-1,1]].map(([M,T])=>{let A=M*x/2,H=T*_/2,L=f(s+A,u+H,y+E);return L.uv=S?[H+u,A+s+E,.8]:[A+s,H+u+E,.8],L}),z=k(0),h=k(w);n(E=>E.uv),c(...h,v),c(...z.slice().reverse(),g);for(let E=0;E<4;E++){let M=(E+1)%4;c(z[E],z[M],h[M],h[E],E===2?b:g)}n(null)}function p(f,s){let u=-6.91+.558*s,y=4.218,x=.683*s,_=(z,h=0)=>{let E=.043-h;return[f(u-E,y+h,z),f(u+E,y+h,z),f(u+E,y+.144,z),f(u-E,y+.144,z)]},w=_(.01),v=_(.244),g=_(.25,.005);for(let z of[0,1,3]){let h=(z+1)%4;n(E=>[E.z+x,(z?E.y:E.x)+.59*x,.8]),c(w[z],w[h],v[h],v[z],r),c(v[z],v[h],g[h],g[z],i)}let b=.33*Math.sin(s*2.64);n(z=>{let h=z.x-a-u,E=h/.038+b;return[x+1.6*h,.37*x+.87*(z.y-y)-.016*E*E,.9]});let S=g[0],k=g[3];for(let z=1;z<=4;z++){let h=g[0].clone().lerp(g[1],z/4),E=g[3].clone().lerp(g[2],z/4);c(S,h,E,k,i),S=h,k=E}n(null)}function m(){let f=(s,u,y)=>e(a+s,u,o.hinge[1]+y);for(let s=0;s<23;s++)p(f,s);l(e,vx)}function l(f,{z:s,top:u}){let y=-5.355,x=0;for(;y<8.285;){let _=Math.min(.36+.13*(.5+.5*Math.sin(x*2.39)),8.285-y),w=u+.006*Math.sin(x*1.73),v=.004*Math.sin(x*3.1+.6);d(f,y+_/2,(w+u-.08)/2,s-.03+v,_+.001,w-u+.08,.03,[10324588,10982517,9732452][x%3],8219731,11574396),y+=_,x++}d(f,1.465,u-.041,s-.1,13.2,.16,.012,3023128,3023128,3023128)}return{porch:m,rear:()=>l((f,s,u)=>e(2.93-f,s,-7.025-u),xx)}}function Hm(e){for(let t=0;t<e.count;t++){let n=e.getZ(t),o=e.getY(t),a=Math.min(5.36-.8167*n,11.108+.8167*n)-.085;o>a&&o>4.3&&e.setY(t,a)}}var nn={y:[4.25,4.48],z:[-8.11,-7.76],x:[-4.89,7.82]},Va={v:.508,height:.056,run:.42};function Dm(e){let{position:t,uv:n}=e.attributes,o=e.index,a=new Set,i=new Set;for(let c=0;c<o.count;c+=3){let d=[o.getX(c),o.getX(c+1),o.getX(c+2)],p=d.every(m=>(t.getX(m)<-4.95||t.getX(m)>7.87)&&t.getY(m)>4.3&&n.getY(m)>.74&&n.getY(m)<.775);d.forEach(m=>(p?a:i).add(m))}let r=0;for(let c of a)if(!i.has(c)){let d=t.getX(c),p=t.getY(c),m=t.getZ(c),l=p+.8167*Math.abs(m+3.5125)-8.057,f=Math.min(1,Math.max(0,d<0?-4.98-d:d-7.91)/.4);n.setXY(c,m*Va.run,Va.v+Va.height*Math.min(1,Math.max(0,f>.9?.5+l*3.2:f*.5))),r++}return{count:r,shared:a.size-r}}function Bm(e){let{position:t,uv:n}=e.attributes,o=e.index,a=f=>{let s=t.getX(f),u=t.getY(f),y=t.getZ(f);return(s<nn.x[0]||s>nn.x[1])&&u>nn.y[0]&&u<nn.y[1]&&y>nn.z[0]&&y<nn.z[1]},i=f=>t.getX(f)>7.89&&t.getY(f)>.004&&t.getY(f)<.09&&t.getZ(f)>-5.85&&t.getZ(f)<-4.57,r=f=>t.getX(f)>7.88&&t.getX(f)<7.915&&t.getZ(f)>.705&&t.getZ(f)<.74&&t.getY(f)>3.9&&t.getY(f)<4.74,c=new Set,d=new Set,p=0,m=0;for(let f=0;f<o.count;f+=3){let s=[o.getX(f),o.getX(f+1),o.getX(f+2)];if(s.every(i)){for(let y=1;y<3;y++)o.setX(f+y,s[0]);p++}if(s.every(r)){for(let y=1;y<3;y++)o.setX(f+y,s[0]);m++}let u=s.every(a)?c:d;s.forEach(y=>u.add(y))}let l=0;for(let f of c)if(!d.has(f)){let s=t.getX(f),u=t.getY(f),y=t.getZ(f);n.setXY(f,(s+y)*Va.run,Va.v+Va.height*(u-nn.y[0])/(nn.y[1]-nn.y[0])),l++}return{count:l,shared:c.size-l,planks:p,ribbons:m}}function Wm(e,t,n,o=[],a=!1){let i=(w,v,g)=>new e.Vector3(w,v,g),r=[],c=[],d=[],p=null;function m(w,v,g,b){let S=new e.Color(b);for(let k of[w,v,g])r.push(k.x,k.y,k.z),c.push(S.r,S.g,S.b),p?d.push(...p(k)):d.push(0,0,0)}function l(w,v,g,b){let S=v.clone().sub(w).normalize(),k=S.clone().cross(Math.abs(S.z)<.9?i(0,0,1):i(0,1,0)).normalize(),z=S.clone().cross(k),h=E=>k.clone().multiplyScalar(g*Math.cos(E*Math.PI/3)).addScaledVector(z,g*Math.sin(E*Math.PI/3));for(let E=0;E<6;E++){let M=h(E),T=h(E+1),A=w.clone().add(M),H=v.clone().add(M),L=w.clone().add(T),O=v.clone().add(T);m(A,L,H,b),m(L,O,H,b),m(v,H,O,b)}}function f(w){let v=new e.BufferGeometry;v.setAttribute("position",new e.Float32BufferAttribute(r,3)),v.setAttribute("color",new e.Float32BufferAttribute(c,3)),v.computeVertexNormals(),v.computeBoundingBox(),v.computeBoundingSphere();let g=new e.MeshBasicMaterial({vertexColors:!0,side:e.DoubleSide});v.setAttribute("mill",new e.Float32BufferAttribute(d,3)),g.customProgramCacheKey=()=>"painted-sills",g.onBeforeCompile=S=>{S.uniforms.uWoodTile=nt,S.vertexShader=`attribute vec3 mill; varying vec3 vMill;
`+S.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vMill=vec3(mill.xy,mill.z*mix(.12,1.,smoothstep(-.8,-.3,normal.y)));      // (hardly any brush on an underside: its pale coat was a smear in the deepest shade)`),S.fragmentShader=Ht+`varying vec3 vMill;
`+S.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>

        float pxMill=max(length(dFdx(vMill)),length(dFdy(vMill))); vec3 oldWood=woodPaint(diffuseColor.rgb*vec3(1.55,1.46,1.26),vMill.xy,0.,.30,pxMill);
        vec3 worn=oldWood*vec3(.70,.60,.50); float mid=max(dot(diffuseColor.rgb,vec3(.62,.60,.22)),.004); worn*=clamp(pow(max(dot(worn,vec3(.36,.52,.12)),.0005)/mid,.75)*1.12,.22,1.45);
        oldWood=mix(worn,oldWood,smoothstep(.010,.045,pxMill));
        diffuseColor.rgb=mix(diffuseColor.rgb,oldWood,vMill.z);`)},t(g),Ra(g);let b=new e.Mesh(v,g);return b.name=w,b.userData.doorHardware=!1,b.userData.houseWarp=!0,b.userData.keepPainted=!0,b.receiveShadow=!0,n.add(b),b}let s=w=>{let v=w.geometry.boundingBox;return v.max.x-v.min.x<v.max.z-v.min.z?"gable":v.min.z>-3.52?"front":"rear"},u=0;function y(w,v,g,{door:b,pair:S,wall:k,underEave:z,sunk:h=0}){let E=v/2,M=g/2,T=b?.092:.066,A=[4601385,11045210,7760717,11835493,5589042];function H(D,I,W,R,B,q,G,$=A){let V=B/2,te=Math.min(.011,V*.42),ne=[[-V,q],[-V,G-te],[-V+te,G],[V-te,G],[V,G-te],[V,q]],ee=++u*.381;function Z(se){return ne.map(([ve,Q])=>{let J=D?w(I+ve,W+se,Q):w(I+se,W+ve,Q);return J.boardUV=[se+ee,ve+Q*.46+ee*.37,1],J})}let re=Z((D?-1:1)*R/2),ue=Z((D?1:-1)*R/2);p=se=>se.boardUV;for(let se=0;se<5;se++)m(re[se],re[se+1],ue[se],$[se]),m(ue[se],re[se+1],ue[se+1],$[se]),se>0&&se<5&&(m(re[0],re[se],re[se+1],6047541),m(ue[0],ue[se],ue[se+1],7559744));p=null}let L=[3615524,7821113,5325358,8874305,4272676],O=E+(b?.006:-.025),C=2*(O+T);for(let D of[-1,1]){let I=D*(O+T/2);H(!0,I,0,g,T,-.028,.053-h),H(!0,D*(O+.008),0,g,.016,.049,.067,L);for(let W of[M-.072,.082-M])l(w(I,W,.05),w(I,W,.058),.007,5193004)}if(z)k==="front"?(H(!1,0,M+.028,C,.056,-.026,.065),u+=2,H(!1,0,M+.064,C+.056,.022,.008,.094,L)):(u+=3,H(!1,0,M+.069,C+.104,.022,.008,.118,L));else{if(H(!1,0,M+.031,C,.062,-.026,.064),H(!1,0,M+.069,C+.044,.018,-.019,.077,L),H(!1,0,M+.095,C+.106,.034,-.025,b?.16:.108),S&&H(!0,0,0,g,.082,-.012,.063),b||S)return;H(!1,0,M+.117,C+.119,.013,.008,.116,L)}for(let D of[-M*.685,M*.67]){let I=O-.011;l(w(I,D-.042,.071),w(I,D+.042,.071),.012,5784622),l(w(I,D+.028,.071),w(I,D+.043,.071),.013,12095838)}if(k==="front"){H(!1,0,-M-.026,C,.055,-.026,.053);return}H(!1,0,-M-.063,C-.071,.072,-.032,.054,L),H(!1,0,-M-.015,C+.102,.049,-.036,.157),H(!1,0,-M-.047,C+.067,.017,.021,.135,L);for(let D of[-1,1]){let I=D*(E-.053),W=[[-.055,.04],[-.055,.13],[-.082,.13],[-.11,.084],[-.178,.061],[-.178,-.016]],R=G=>W.map(([$,V])=>w(I+G*.025,$-M,V)),B=R(-1),q=R(1);for(let G=1;G<B.length;G++)m(B[G-1],q[G-1],B[G],5323305),m(q[G],q[G-1],B[G],6769974),G>1&&(m(B[0],B[G-1],B[G],5654063),m(q[0],q[G-1],q[G],8480330))}}let x=Am({v:i,tri:m,grain:w=>{p=w}}),_={};for(let w of[...o].sort((v,g)=>s(v).localeCompare(s(g)))){let A=function(L,O,C,D,I){let W=C*.5,R=[[-D,-.003],[-D,I-.005],[-D*.65,I],[D*.65,I],[D,I-.005],[D,-.003]],B=R.map(([$,V])=>L?T(O+$,-W,V):T(-W,O+$,V)),q=R.map(([$,V])=>L?T(O+$,W,V):T(W,O+$,V)),G=L?[5850677,11963478,8875340,7689017,4732968]:[4732968,6900789,9466704,13609586,9598543];for(let $=0;$<5;$++)m(B[$],B[$+1],q[$],G[$]),m(q[$],B[$+1],q[$+1],G[$])},v=s(w),g=_[v]??={start:r.length/3,count:0};if(!g.count&&a&&v!=="gable"){v==="front"?x.porch():x.rear();let L=xo[v==="front"?0:1];y((O,C,D)=>i((L.x[0]+L.x[1])/2+L.side*O,(L.y[0]+L.y[1])/2+C,L.hinge[1]+L.side*D),L.x[1]-L.x[0],L.y[1]-L.y[0],{door:!0,sunk:v==="rear"?.035:0})}let b=w.geometry.boundingBox,S=b.getCenter(i()),k=b.getSize(i()),z=k.z>k.x,h=z?i(Math.sign(S.x-1.47),0,0):i(0,0,Math.sign(S.z+3.52)),E=i(0,1,0).cross(h),M=Math.max(k.x,k.z),T=(L,O,C)=>S.clone().addScaledVector(E,L).addScaledVector(h,C).setY(S.y+O);l(T(-.038,.005,.036),T(.022,.005,.036),.009,6705206),l(T(.018,.005,.036),T(.03,.028,.04),.01,11962696),A(!0,0,.94*k.y,.016*M,.026),A(!1,0,.91*M,.009*k.y,.02);for(let L of[-1,1])A(!0,L*.452*M,.94*k.y,.012*M,.022),A(!1,L*.462*k.y,.92*M,.008*k.y,.023);v==="rear"&&S.y<2.4&&S.x>3?S.x<4.666&&y((L,O,C)=>T(L-M*.5,O,C),2*M,k.y,{pair:!0}):y(T,M,k.y,{wall:v,underEave:!z&&S.y>2.4}),g.count=r.length/3-g.start}r.length&&(f("window_beads").userData.sashRanges=_)}var{sin:yo,cos:Xn,PI:Bo,min:$a,max:ei,hypot:Nm}=Math,ql=2*Bo,Cm=100,Fm=200,gx={wood:0,arris:1,end:2,iron:3,pane:4,turned:5,brass:6,dark:7,lamp:8,copper:9,sill:10},Oe=gx,Gl={front:{planks:[.212,.222,.236,.216,.206],straps:[.232,1.285],ledge:.062,light:{a:.546,y:1.056,w:.104,tall:0},hand:[.962,.8],ring:!0,pale:[.59,.388,.184],deep:[.328,.178,.068]},rear:{planks:[.214,.226,.22,.232,.208],straps:[.268,1.622],ledge:.066,light:{a:.55,y:1.332,w:.118,tall:.15},hand:[.968,.985],ring:!1,pale:[.455,.228,.094],deep:[.232,.098,.038]}},Im=e=>[e.x[1]-e.x[0],e.y[1]-e.y[0]];function qm(e,t){let[n,o]=Im(t),a=(p,m,l)=>[t.x[0]+p,t.y[0]+m,t.hinge[1]+t.side*l],i=[],r=e.count;e.shift=p=>{let m=a(...p);return i.push(m),m};function c(p,m){let l=e.index.length,f=a(...p);m();let s=0;for(let u=l;u<e.index.length;u+=3){let[y,x,_]=[0,1,2].map(w=>i[e.index[u+w]-r].map((v,g)=>v-f[g]));s+=y[0]*(x[1]*_[2]-x[2]*_[1])+y[1]*(x[2]*_[0]-x[0]*_[2])+y[2]*(x[0]*_[1]-x[1]*_[0])}if(s<0)for(let u=l;u<e.index.length;u+=3){let y=e.index[u+1];e.index[u+1]=e.index[u+2],e.index[u+2]=y}}function d(p,[m,l],f,s,{r:u=.005,id:y=1,kind:x=Oe.wood,edges:_=[x,x],rows:w=4,dip:v=0,ends:g=!0}={}){let b=(f[0]+f[1])/2,S=(f[1]-f[0])/2,k=(m+l)/2,z=(H,L)=>v&&L>b?v*ei(0,1-((H-k)/(.4*(l-m)))**2)**2:0,h=(H,L,O)=>{let C=L-z(H,L);return p==="y"?[L,H,O]:[H,C,O]},E=u>0,M=E?[[[f[0]+u,s[1]],[f[1]-u,s[1]],x],[[f[1]-u,s[1]],[f[1],s[1]-u],Oe.arris],[[f[1],s[1]-u],[f[1],s[0]+u],_[1]],[[f[1],s[0]+u],[f[1]-u,s[0]],Oe.arris],[[f[1]-u,s[0]],[f[0]+u,s[0]],x],[[f[0]+u,s[0]],[f[0],s[0]+u],Oe.arris],[[f[0],s[0]+u],[f[0],s[1]-u],_[0]],[[f[0],s[1]-u],[f[0]+u,s[1]],Oe.arris]]:[[[f[0],s[1]],[f[1],s[1]],x],[[f[1],s[1]],[f[1],s[0]],_[1]],[[f[1],s[0]],[f[0],s[0]],x],[[f[0],s[0]],[f[0],s[1]],_[0]]],T=([H,L])=>[$a(f[1]-u,ei(f[0]+u,H)),$a(s[1]-u,ei(s[0]+u,L))],A=E?[[m,m+u,1,0],[m+u,l-u,w],[l-u,l,1,1]]:[[m,l,w]];e.id=y,c(h(k,b,(s[0]+s[1])/2),()=>{for(let[H,L,O]of M)for(let[C,D,I,W]of A)e.net(I,1,(R,B)=>{let q=[H[0]+(L[0]-H[0])*R,H[1]+(L[1]-H[1])*R],G=C+(D-C)*B;(W===0&&B===0||W===1&&B===1)&&(q=T(q)),e.put(h(G,...q),G-k,q[0]-b,W===void 0?O:Oe.arris)});if(g)for(let H of[m,l])e.net(1,1,(L,O)=>e.put(h(H,f[0]+u+L*2*(S-u),s[0]+u+O*(s[1]-s[0]-2*u)),L*2*S,O*(s[1]-s[0]),Oe.end));if(g){let H=e.index.length;for(let L=H-6;L<H;L+=3){let O=e.index[L+1];e.index[L+1]=e.index[L+2],e.index[L+2]=O}}})}return{W:n,H:o,at:a,solid:c,stock:d}}function Pm(e,t,n){let{a:o,y:a,w:i,tall:r}=e,c=i+n;if(!r)return Array.from({length:t+1},(m,l)=>[o+c*Xn(l/t*ql),a+c*yo(l/t*ql)]);let d=Array.from({length:t-5},(m,l)=>[o+c*Xn(l/(t-6)*Bo),a+.04+c*yo(l/(t-6)*Bo)]),p=a-r-n;return[...d,d.at(-1),[o-c,p],[o-c,p],[o+c,p],[o+c,p],d[0]]}function wx(e,t,n){let o=Gl[t.id],{W:a,H:i,solid:r,stock:c}=qm(e,t),d=-sl,p=0;o.planks.forEach((x,_)=>{let w=_===o.planks.length-1,v=w?a:p+x,g=.0011*yo(_*2.4+1);c("y",[.004,i],[p,v],[d-g,g],{r:n?.0058:0,id:_+1,edges:[_?Oe.dark:Oe.wood,w?Oe.wood:Oe.dark],rows:4}),p=v});for(let[x,_]of o.straps.entries()){c("a",[.046,a-.046],[_-o.ledge,_+o.ledge],[d-.03,d+.001],{r:n?.009:0,id:8+x,rows:4});let w=[[0,.01806],[.012,.02494],[.04,.02451],[.08,.02107],[.128,.01591],[.162,.01075],[.172,.00903],[.18,.01161],[.1888,.01935],[.1984,.02451],[.2088,.02236],[.2192,.01419],[.2288,.005332],[.2336,688e-6]],v=n?w:w.filter((g,b)=>[0,1,4,6,9,11,13].includes(b));if(e.id=20+x,r([.11,_,-.002],()=>{for(let g=0;g<(n?4:1);g++)e.net(v.length-1,1,(b,S,k,z)=>{let[h,E]=v[z],M=$a(.0042,E*.45),T=.0062-.0016*h/.23,A=n?[[-E,-.002],[-E+M,T],[0,T+(h>.176?.0036:.0012)],[E-M,T],[E,-.002]][g+k]:[k?E:-E,.005];e.put([h,_+A[0],A[1]],h,A[0],Oe.iron)})}),r([0,_,0],()=>e.turned([0,_,0],[0,1,0],n?[[-.071,0],[-.065,.0105],[-.057,.007],[-.055,.0128],[-.019,.0128],[-.019,.0116],[.019,.0116],[.019,.0128],[.055,.0128],[.057,.007],[.065,.0105],[.071,0]]:[[-.066,0],[-.066,.012],[.066,.012],[.066,0]],Oe.iron,n?8:5)),n)for(let g of[.046,.118])r([g,_,.004],()=>e.turned([g,_,.004],[0,0,1],[[0,.0088],[.0048,.007],[.007,0]],Oe.iron,7));if(n)for(let g=0;g<5;g++){let b=.105+g*(a-.21)/4;r([b,_,d-.029],()=>e.turned([b,_,d-.029],[0,0,-1],[[0,.008],[.0046,0]],Oe.iron,6))}}let{light:m}=o,l=n?m.tall?30:28:14;for(let[x,_]of[[.001,1],[d-.001,-1]]){e.id=30+_;let w=n?[[0,0],[0,.0175],[.005,.0228],[.0115,.0232],[.0185,.0155],[.026,.0133],[.0315,0]]:[[0,0],[.004,.022],[.022,.02],[.0315,0]],v=0,g=w.map(([z])=>Pm(m,l,z));r([m.a,m.y,x],()=>e.net(w.length-1,g[0].length-1,(z,h,E,M)=>{E||(v=M?v+Nm(w[M][0]-w[M-1][0],w[M][1]-w[M-1][1]):0),e.put([...g[M][E],x+_*w[M][1]],z*(m.tall?1.05:.75),v,Oe.turned)}));let b=Pm(m,l,.001),S=x+_*.003;r([m.a,m.y,x-_*.02],()=>{let z=e.put([m.a,m.y,S],0,0,Oe.pane),h=b.map(([E,M])=>e.put([E,M,S],E-m.a,M-m.y,Oe.pane));for(let E=1;E<h.length;E++)e.index.push(z,h[E-1],h[E])});let k=(z,h,E)=>c(z,h,[E-.0055,E+.0055],_>0?[S-.002,S+.0105]:[S-.0105,S+.002],{r:n?.003:0,id:40,kind:Oe.turned,rows:1,ends:!1});m.tall?(k("y",[m.y-m.tall,m.y+.04+m.w],m.a),k("a",[m.a-m.w,m.a+m.w],m.y+.012)):(k("y",[m.y-m.w,m.y+m.w],m.a),k("a",[m.a-m.w,m.a+m.w],m.y))}let[f,s]=o.hand;for(let[x,_]of[[.001,1],[d-.001,-1]]){e.id=50;let w=(v,g)=>1+(g<.45?(o.ring?.115:.05)*Xn((o.ring?4:6)*v):0);if(r([f,s,x],()=>e.turned([f,s,x],[0,0,_],n?[[0,.046],[.0034,.046],[.0062,.041],[.008,.029],[.0145,.0212],[.0205,.0195]]:[[0,.046],[.006,.04],[.0205,.019]],Oe.iron,n?20:8,w)),n){let v=s-.118;r([f,v,x],()=>e.turned([f,v,x],[0,0,_],[[0,.026],[.0028,.025],[.004,.021],[.0044,0]],Oe.iron,18,g=>1/Nm(Xn(g)/.62,yo(g)/1.25)*1)),r([f,v,x],()=>e.turned([f,v+.006,x+_*.0046],[0,0,_],[[0,.0058],[2e-4,0]],Oe.dark,10)),r([f,v,x],()=>e.net(1,1,(g,b)=>e.put([f+(g-.5)*(.004+.004*(1-b)),v-.013+b*.018,x+_*.0048],0,0,Oe.dark)))}if(e.id=50+Cm,r([f,s,x+_*.019],()=>e.turned([f,s,x+_*.019],[0,0,_],n?[[0,.0165],[.006,.0165],[.0085,.0145],[.0165,.0162],[.0245,.013],[.028,0]]:[[0,.016],[.026,.012],[.028,0]],Oe.iron,n?12:6)),o.ring){let g=n?20:10,b=Array.from({length:g+1},(S,k)=>{let z=k/g*ql+Bo/2;return[f+.046*Xn(z),s-.046+.006+.046*yo(z),x+_*(.03-.012*(1-yo(z)))]});r([f,s-.046,x+_*.03],()=>e.cord(b,S=>.0056+.0026*yo(Bo*S)**4,Oe.iron,n?6:4,null,[0,0,1]))}else{let v=n?15:6,g=Array.from({length:v+1},(b,S)=>{let k=S/v,z=ei(0,k-.8)/.2;return[f-.15*$a(k/.8,1)-.013*yo(z*Bo*.9),s+.01*yo(k*Bo)-.005*k-.016*(1-Xn(z*Bo*.9)),x+_*(.034+.01*yo($a(1,k*2.2)*Bo/2))]});r([f-.07,s,x+_*.04],()=>e.cord(g,b=>b<.001||b>.999?4e-4:.0118-.0052*b+.0022*yo(Bo*$a(1,b/.8))**2,Oe.iron,n?8:5,b=>1+.16*Xn(2*b),[0,0,1]))}}let u=d-.003,y=s+.064;if(c("a",[a-.315,a-.031],[y-.0085,y+.0085],[u-.0085,u],{r:n?.0022:0,id:60+Fm,kind:Oe.iron,rows:2}),e.id=61,n){r([a-.315,y,d],()=>e.turned([a-.305,y,d],[0,0,-1],[[0,.017],[.0125,.017],[.0155,.013],[.0165,0]],Oe.iron,12));let x=a-.165;r([x,y+.012,d-.008],()=>e.cord([[x,y-.024,d+.002],[x,y-.024,d-.012],[x,y-.016,d-.0185],[x,y+.032,d-.0185],[x,y+.04,d-.012],[x,y+.04,d+.002]],.0048,Oe.iron,6,null,[1,0,0]))}}function yx(e,t,n){let o=Gl[t.id],{W:a,solid:i,stock:r}=qm(e,t),c=-sl,d=o.hand[1]+.064;r("a",[-.055,a+.055],[-.052,-.0015],[-.118,t.side>0?.03:.034],{r:n?.008:.004,id:70,kind:Oe.sill,rows:n?16:6,dip:n?.0085:.006}),n&&(e.id=71,r("y",[d-.038,d+.034],[a-.0275,a-.024],[c-.036,c-.004],{r:.001,id:71,kind:Oe.iron,rows:1}),r("y",[d-.02,d-.009],[a-.04,a-.026],[c-.03,c-.003],{r:.002,id:71,kind:Oe.iron,rows:1}),i([a-.038,d,c-.016],()=>e.cord([[a-.036,d-.014,c-.016],[a-.043,d-.008,c-.016],[a-.046,d+.006,c-.016]],m=>.0045-.0015*m,Oe.iron,5,null,[0,0,1])));let p=mr[t.id];e.shift=m=>m,hf(e,p,t.side,n)}function Gm(e,t,n){let o=hs();t(o,e,!0);let a=o.index.length;t(o,e,!1);let i=o.geometry(),r=i.index.array,c=new be(r.slice(0,a),1),d=new be(r.slice(a),1);return i.setIndex(c),i.computeBoundingBox(),i.computeBoundingSphere(),{geometry:i,lod:{near:c,far:null,on:"near",fine:[{error:n,index:d}]}}}var bx=e=>Gm(e,wx,.006),Sx=e=>Gm(e,yx,.006),_x=`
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
${vf}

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

`;function Om(e,t,n,o,a=null,i={}){let r=Gl[e.id],[c,d]=Im(e),p=mr[e.id],m=(y,x,_,w)=>({value:new tt(y,x,_,w)}),l=new so({name:n?"door "+e.id+" still":e.paint}),f={uDoorAt:m(e.x[0],e.y[0],e.hinge[1],e.side),uDoorSize:{value:new ke(c,d)},uDoorLight:m(r.light.a,r.light.y,r.light.w,r.light.tall),uDoorHand:m(...r.hand,r.ring?1:0,r.ledge),uDoorStraps:{value:new ke(...r.straps)},uDoorPale:{value:new X(...r.pale)},uDoorDeep:{value:new X(...r.deep)},uDoorLamp:{value:new X(p.x,p.y,p.z)},uDoorMoves:o,uDoorHome:{value:new ze},uWindowSky:{value:null},uSkyShift:{value:0},uSkyNear:{value:0},...i};l.onBeforeCompile=y=>{a&&(a.updateWorldMatrix(!0,!1),f.uDoorHome.value.copy(a.matrixWorld).invert()),Object.assign(y.uniforms,f,{uWoodTile:nt}),y.vertexShader=`attribute vec3 made; attribute float own; uniform vec4 uDoorAt; uniform vec2 uDoorSize; uniform vec4 uDoorHand; uniform vec3 uDoorMoves; varying vec4 vDoor; varying vec3 vDoorP, vDoorN, vDoorEye, vDoorWorld;
vec3 drTurn(vec3 v,float a){ float s=sin(a),c=cos(a); return vec3(c*v.x-s*v.y,s*v.x+c*v.y,v.z); }
`+y.vertexShader.replace("#include <beginnormal_vertex>",`#include <beginnormal_vertex>
      float drPart=own<50.?0.:own<${Cm}.?0.:own<${Fm}.?1.:2.;
      float drAngle=drPart<.5?0.:drPart<1.5?uDoorMoves.y*(uDoorHand.z>.5?-.95:.50):uDoorMoves.y*.20;
      if(drPart>.5)objectNormal=drTurn(objectNormal,drAngle);`).replace("#include <begin_vertex>",`#include <begin_vertex>
      vDoorP=vec3(position.xy-uDoorAt.xy,(position.z-uDoorAt.z)*uDoorAt.w);
      if(drPart>.5){ vec2 c=uDoorAt.xy+(drPart<1.5?uDoorHand.xy:vec2(uDoorSize.x-.305,uDoorHand.y+.064)); transformed=vec3(c,0.)+drTurn(transformed-vec3(c,0.),drAngle); }
      vDoor=vec4(made,own-drPart*100.); vDoorN=objectNormal;
      vDoorWorld=(modelMatrix*vec4(transformed,1.)).xyz; vDoorEye=(cameraPosition-vDoorWorld)*mat3(modelMatrix);`),y.fragmentShader=ba+Ht+ys+_x+y.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
      float drShine,drLit; vec3 drN=normalize(vDoorN+vec3(0.,0.,1e-5)); drN.z*=uDoorAt.w; vec3 drE=normalize(vDoorEye); drE.z*=uDoorAt.w;
      diffuseColor.rgb=doorPaint(vDoorP,vDoor,drN,drE,length(fwidth(vDoorP)),drShine,drLit);`)},l.customProgramCacheKey=()=>"the doors",t(l);let s=l.onBeforeCompile,u=l.customProgramCacheKey.bind(l);return l.onBeforeCompile=(y,x)=>{s(y,x),y.fragmentShader=y.fragmentShader.replace("#include <opaque_fragment>",`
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
      #include <opaque_fragment>`)},l.customProgramCacheKey=()=>u()+"-doors",Ra(l,.744,"(1.-smoothstep(.45,.95,uDoorMoves.x))","(uDoorHome*vec4(vDoorWorld,1.))"),l}function Um(e,t,n,o,a){let i={value:new X},r=bx(t),c=Sx(t);e.geometry.dispose(),e.geometry=r.geometry,e.material=Om(t,n,!1,i,o,a);let d=new He(c.geometry,Om(t,n,!0,i,o,a));d.name="IQ_door_"+t.id;for(let[p,m]of[[e,r.lod],[d,c.lod]])Object.assign(p.userData,{lod:m,houseWarp:!0,keepPainted:!0,basic:p.material,doorMoves:i.value,doorHardware:p!==e}),p.receiveShadow=!0;return e.userData.beside=d,o.add(d),[e,d]}function Tr(e){let t=Object.entries(e.attributes),n=e.attributes.position?.count||0;if(e.index||n<6||e.groups.length||Object.keys(e.morphAttributes).length||t.some(([,p])=>p.isInterleavedBufferAttribute||p.isInstancedBufferAttribute||p.isGLBufferAttribute||!p.array||p.count!==n))return e;let o=t.map(([,p])=>({bytes:new Uint8Array(p.array.buffer,p.array.byteOffset,p.array.byteLength),size:p.itemSize*p.array.BYTES_PER_ELEMENT})),a=new Int32Array(2**Math.ceil(Math.log2(n*2))).fill(-1),i=a.length-1,r=new(n>65535?Uint32Array:Uint16Array)(n),c=[],d=(p,m)=>{for(let{bytes:l,size:f}of o)for(let s=0,u=p*f,y=m*f;s<f;s++)if(l[u+s]!==l[y+s])return!1;return!0};for(let p=0;p<n;p++){let m=2166136261;for(let{bytes:f,size:s}of o)for(let u=p*s,y=u+s;u<y;u++)m=Math.imul(m^f[u],16777619);let l=(m^m>>>15)&i;for(;a[l]>=0&&!d(p,c[a[l]]);)l=l+1&i;a[l]<0&&(a[l]=c.length,c.push(p)),r[p]=a[l]}if(c.length>n*.9)return e;for(let[p,m]of t){let l=new m.array.constructor(c.length*m.itemSize);c.forEach((f,s)=>l.set(m.array.subarray(f*m.itemSize,(f+1)*m.itemSize),s*m.itemSize)),e.setAttribute(p,new be(l,m.itemSize,m.normalized))}return e.setIndex(new be(r,1)),e}function Ul(e,t){let n=new je;for(let[o,a]of Object.entries(e.attributes)){let i=a.itemSize,r=new a.array.constructor(t.length*3*i);t.forEach((c,d)=>r.set(a.array.subarray(c*i,(c+3)*i),d*3*i)),n.setAttribute(o,new be(r,i,a.normalized))}return n}function Vm(e,t,n,o){let a=new He(t,n);a.name=o,a.castShadow=e.castShadow,a.receiveShadow=e.receiveShadow,a.userData={...e.userData},a.position.copy(e.position),a.quaternion.copy(e.quaternion),a.scale.copy(e.scale),e.parent.add(a)}function $m({planks:e,house:t,slab:n,light:o,rear:a}){e.updateWorldMatrix(!0,!1);let i=t.matrixWorld.clone().invert().multiply(e.matrixWorld),r=new X;c(),a&&d(),Tr(e.geometry);function c(){let p=e.geometry.index?e.geometry.toNonIndexed():e.geometry.clone(),m=p.attributes.position,l=[],f=-1e9,s=1e9;for(let _=0;_<m.count;_+=3){if([0,1,2].every(g=>(r.fromBufferAttribute(m,_+g).applyMatrix4(i),xl.old(r.x,r.y,r.z))))continue;let w=0,v=0;for(let g=0;g<3;g++)r.fromBufferAttribute(m,_+g).applyMatrix4(i),w+=r.x/3,v+=r.z/3;if(!(w>1.3&&w<3.16&&v>.62&&v<1.56)){l.push(_);continue}for(let g=0;g<3;g++)r.fromBufferAttribute(m,_+g).applyMatrix4(e.matrixWorld),f=Math.max(f,r.y),s=Math.min(s,r.y)}if(f<=-1e8)return;e.geometry.dispose(),e.geometry=Ul(p,l),s-=.23;let u=f-s,y=cm(n.w,u,n.d);y.applyMatrix4(new ze().makeBasis(n.x,new X(0,1,0),n.z).setPosition(n.at.x,s+u/2,n.at.z)),y.applyMatrix4(e.matrixWorld.clone().invert());let x=e.material.clone();o(x),fm(x),Vm(e,y,x,"IQ_door_step_stone")}function d(){let p=e.geometry.index?e.geometry.toNonIndexed():e.geometry,m=p.attributes.position,l=[],f=[];for(let x=0;x<m.count;x+=3){let _=0,w=0,v=0,g=1e9;for(let S=0;S<3;S++)r.fromBufferAttribute(m,x+S).applyMatrix4(i),_+=r.x/3,w+=r.y/3,v+=r.z/3,g=Math.min(g,r.y);(_>a.x[0]-.08&&_<a.x[1]+.08&&v>a.hinge[1]-.105&&v<a.hinge[1]+.035&&g>a.y[0]-.025&&w>a.y[0]+.01?f:l).push(x)}if(!f.length)return;let s=Ul(p,l),u=Ul(p,f);for(let x of[s,u])x.computeBoundingSphere(),x.computeBoundingBox();p!==e.geometry&&p.dispose(),e.geometry.dispose(),e.geometry=s;let y=e.material.clone();y.onBeforeCompile=e.material.onBeforeCompile,y.customProgramCacheKey=e.material.customProgramCacheKey,y.color.multiply(new jt(...a.tint)),y.name=e.material.name+"_frame",Vm(e,u,y,"IQ_rear_door_frame"),Tr(u)}}function jm(e,t){let n=e.index,o=e.attributes.position;if(!n)return 0;let a=new Map,i=[],r=new Int32Array(o.count);for(let v=0;v<o.count;v++){let g=[o.getX(v),o.getY(v),o.getZ(v)],b=g.map(S=>Math.round(S*1e4)).join();a.has(b)||(a.set(b,i.length),i.push(g)),r[v]=a.get(b)}let c=i.length,d=(v,g)=>v<g?v*c+g:g*c+v,p=new Map;for(let v=0;v<n.count;v+=3)for(let g=0;g<3;g++){let b=r[n.getX(v+g)],S=r[n.getX(v+(g+1)%3)];b!==S&&p.set(d(b,S),(p.get(d(b,S))||0)+1)}let m=[...p].filter(([,v])=>v===1).map(([v])=>[Math.floor(v/c),v%c]),l=[...new Set(m.flat())],f=new Map;for(let[v,g]of m){let b=i[v],S=i[g].map((h,E)=>h-b[E]),k=Math.hypot(...S);if(k<2*.004)continue;let z=[];for(let h of l){let E=[i[h][0]-b[0],i[h][1]-b[1],i[h][2]-b[2]],M=(E[0]*S[0]+E[1]*S[1]+E[2]*S[2])/k/k;M*k<.004||(1-M)*k<.004||Math.hypot(E[0]-M*S[0],E[1]-M*S[1],E[2]-M*S[2])<.001&&z.push(h)}z.length&&f.set(d(v,g),z)}if(!f.size)return 0;let s=[],u=[...r],y=[],x=v=>i[u[v]],_=v=>{for(let g=0;g<3;g++){let b=v[g],S=v[(g+1)%3],k=v[(g+2)%3],z=x(b),h=x(S),E=f.get(d(u[b],u[S]))||f.get(v.cut?.[g]);if(!E)continue;let M=h.map((R,B)=>R-z[B]),T=M[0]**2+M[1]**2+M[2]**2,A=R=>((i[R][0]-z[0])*M[0]+(i[R][1]-z[1])*M[1]+(i[R][2]-z[2])*M[2])/T,H=E.map(R=>[A(R),R]).filter(([R])=>R>1e-4&&R<1-1e-4).sort((R,B)=>R[0]-B[0]);if(!H.length)continue;let[L,O]=H[H.length>>1],C=o.count+s.length,D=v.cut?.[g]??d(u[b],u[S]);s.push([b,S,L]),u.push(O);let I=[b,C,k],W=[C,S,k];I.cut=[D,void 0,v.cut?.[(g+2)%3]],W.cut=[D,v.cut?.[(g+1)%3],void 0],_(I),_(W);return}y.push(v[0],v[1],v[2])};for(let v=0;v<n.count;v+=3)_([n.getX(v),n.getX(v+1),n.getX(v+2)]);let w=o.count+s.length;for(let[v,g]of Object.entries(e.attributes)){let b=g.itemSize,S=new t(new g.array.constructor(w*b),b,g.normalized);for(let k=0;k<o.count;k++)for(let z=0;z<b;z++)S.setComponent(k,z,g.getComponent(k,z));s.forEach(([k,z,h],E)=>{let M=o.count+E;for(let T=0;T<b;T++)S.setComponent(M,T,v==="position"?i[u[M]][T]:S.getComponent(k,T)*(1-h)+S.getComponent(z,T)*h)}),e.setAttribute(v,S)}return e.setIndex(new t(new(w>65535?Uint32Array:Uint16Array)(y),1)),s.length}function Km(e){let t=e.index,n=e.attributes.position;if(!t)return 0;let o=new Map,a=Int32Array.from({length:n.count},(m,l)=>l),i=m=>{for(;a[m]!==m;)m=a[m]=a[a[m]];return m};for(let m=0;m<n.count;m++){let l=[n.getX(m),n.getY(m),n.getZ(m)].map(f=>Math.round(f*1e3)).join();o.has(l)?a[i(m)]=i(o.get(l)):o.set(l,m)}for(let m=0;m<t.count;m+=3){let l=i(t.getX(m));a[i(t.getX(m+1))]=l,a[i(t.getX(m+2))]=l}let r=new Map;for(let m=0;m<t.count;m+=3){let l=i(t.getX(m)),f=r.get(l)||r.set(l,{n:0,lo:[1e9,1e9,1e9],hi:[-1e9,-1e9,-1e9]}).get(l);f.n++;for(let s=0;s<3;s++){let u=t.getX(m+s);[n.getX(u),n.getY(u),n.getZ(u)].forEach((y,x)=>{f.lo[x]=Math.min(f.lo[x],y),f.hi[x]=Math.max(f.hi[x],y)})}}let c=m=>{let l=r.get(m),[f,s,u]=l.hi.map((y,x)=>y-l.lo[x]);return l.n<=24&&f<.4&&u<.4&&f>.1&&u>.1&&s>4},d=[];for(let m=0;m<t.count;m+=3)c(i(t.getX(m)))||d.push(t.getX(m),t.getX(m+1),t.getX(m+2));let p=(t.count-d.length)/3;return p&&e.setIndex(new t.constructor(new t.array.constructor(d),1)),p}var Xm={waterLevel:.02,polygon:[[-7.987894694399442,-22.549935341269553],[-7.9771248615490435,-22.70002537855673],[-7.956132778892359,-22.841797932956577],[-7.9154523742137695,-22.997999377431473],[-7.867172068752532,-23.131831141397704],[-7.828849046631001,-23.2164294842829],[-7.75160247476648,-23.35458339250706],[-7.641948295944461,-23.51343848504676],[-7.514208167223112,-23.64982440836896],[-7.336780399498208,-23.79168626844341],[-7.107035874805265,-23.949429633356683],[-7.078409245022858,-23.94180337429376],[-6.99611732992006,-23.680307416175722],[-6.972159842021256,-23.593489317509714],[-6.940715121485183,-23.44358450252468],[-6.92589407647665,-23.26455149443727],[-6.929736836264584,-23.168526754231056],[-6.942886506066648,-23.032273676371776],[-6.973367385879903,-22.868357359752338],[-7.001719549127445,-22.77114103295838],[-7.043137963754038,-22.65590984496234],[-7.0871245666938485,-22.557976906402487],[-7.173073877334716,-22.406881644748765],[-7.240863331073182,-22.306325083134613],[-7.3325329328049635,-22.195155241179748],[-7.388805444456387,-22.138347527698798],[-7.519572131189774,-22.02806122001669],[-7.8229065805350695,-21.796120778863962],[-7.845394800355291,-21.80435338801289],[-7.94134316677993,-22.177827766216243],[-7.9742718719461765,-22.335138472207138],[-7.987497899897865,-22.462030493944205]],center:[-7.456798273348511,-22.890403912711033]};var Vl={center:[-1.7501424551010132,3.8930039405822754,-4.386573791503906],lit_srgb:[231,212,193],shade_srgb:[65,69,61],source_median_srgb:[241,236,227],changed_foot_faces:[0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31,32,33,34,35,36,37,38,39,40,41,42,43,44,45,46,47,48,49,50,51,52,53,54,55,56,57,58,59,60,61,62,63,64,65,66,67,68,69,70,71,72,73,74,75,76,77,78,79,80,81,82,83,84,85,86,87,88,89,90,91,92,93,94,95,96,97,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,114,115,116,117,118,119,120,121,122,123,124,125,126,127,128,129,130,131,132,133,134,135,136,137,138,139,140,141,142,143,144,145,146,147,148,149,150,151,152,153,154,155,156,157,158,159,160,161,162,163,164,165,166,167,168,169,2908,2909,2910,2911,2912,2913,2914,2915,2916,2917,2918,2919,2920,2921,2922,2923,2924,2925,2926,2927,2928,2929,2930,2931,2932,2933,2934,2935,2936,2937,2938,2939,2940,4063,4067,4068,4072,4073,4077,4223,4224,4225,4226,4227,4229,4230,4231,4234,4235,4236,4414,4415,19439,19440,19441],weathered_corners:[-4.984452296074341,-.7439188854702072,7.915547703925659,7.7821],texture_source:"reference/textures/facade/whole-house-oil-v171.png",rear_shade_srgb:[124,119,103],front_lit_srgb:[222,190,165],side_texture_strength:.22};var ti={materials:{WEB_HM_home_window_4:{reflection:.94,blur:1},WEB_HM_home_window_18:{reflection:1.02,blur:.92},WEB_HM_home_window_19:{reflection:.52,blur:1.25,interior:0},WEB_HM_home_window_20:{reflection:1.05,blur:.8,interior:0,frontDaylight:1,frontGlazing:1,sideCurtains:0},WEB_HM_home_window_21:{reflection:1.05,blur:.8,interior:0,frontDaylight:1,frontGlazing:1,sideCurtains:0},WEB_HM_home_window_22:{reflection:1.05,blur:.8,interior:0,roomVariation:.045,blindOpening:0,frontDaylight:1,frontGlazing:1,sideCurtains:0},WEB_HM_home_window_23:{reflection:1.05,blur:.8,interior:0,roomVariation:.045,blindOpening:0,frontDaylight:1,frontGlazing:1,sideCurtains:0},WEB_HM_home_window_24:{reflection:1.05,blur:1,frontGlazing:1,frontDaylight:0,interior:0,blindOpening:0,sideCurtains:0,roomVariation:0,lift:.6},WEB_HM_home_window_25:{reflection:.84,blur:1.45},WEB_HM_home_window_32:{reflection:1.05,blur:.8,interior:0,roomVariation:.045,blindOpening:0,frontDaylight:1,frontGlazing:1,sideCurtains:0},WEB_HM_home_window_33:{reflection:1.05,blur:.8,interior:0,roomVariation:.045,blindOpening:0,frontDaylight:1,frontGlazing:1,sideCurtains:0},WEB_HM_home_window_34:{reflection:1.05,blur:.8,interior:0,roomVariation:.045,blindOpening:0,frontDaylight:1,frontGlazing:1,sideCurtains:0},WEB_HM_home_window_35:{reflection:1.05,blur:.8,interior:.94,roomVariation:-.025,blindOpening:0,frontDaylight:1,frontGlazing:1,sideCurtains:1},WEB_HM_home_window_36:{reflection:1.05,blur:.8,interior:.94,roomVariation:.045,blindOpening:0,frontDaylight:1,frontGlazing:1,sideCurtains:1}},views:{original:{label:"Front upper left \u2014 closed curtains",eye:[1.3976149559020996,5.089506149291992,2.7602779865264893],target:[-.7384145855903625,5.089506149291992,.9640572667121887],fov:50},gathered:{label:"Front upper middle \u2014 closed curtains",eye:[4.105578891932964,5.188506126403809,-.45997825264930725],target:[1.969549410045147,5.188506126403809,-2.256199389696121],fov:50},closed:{label:"Front upper right \u2014 closed curtains",eye:[6.437035083770752,5.152506351470947,-3.2324986457824707],target:[4.3010053634643555,5.152506351470947,-5.028719902038574],fov:50},cafe:{label:"Front lower left \u2014 parted curtains",eye:[1.4343006610870361,3.1015024185180664,2.7166526317596436],target:[-.7017291188240051,3.1015024185180664,.9204317927360535],fov:50},swept:{label:"Front lower right \u2014 parted curtains",eye:[6.428346157073975,3.058502435684204,-3.2221665382385254],target:[4.292316436767578,3.058502435684204,-5.018387317657471],fov:50},roller:{label:"Rear upper left \u2014 roller",eye:[-8.710698127746582,5.148006439208984,-7.430671691894531],target:[-6.3545379638671875,5.148006439208984,-5.449339389801025],fov:50},roman:{label:"Rear upper right \u2014 roman",eye:[-5.94320011138916,5.148006439208984,-10.721724510192871],target:[-3.587040424346924,5.148006439208984,-8.740392684936523],fov:50},privacy:{label:"Small side window \u2014 privacy",eye:[-5.303554058074951,5.439507007598877,3.4764301776885986],target:[-4.0807085037231445,5.439507007598877,2.022246837615967],fov:50},attic:{label:"Attic window \u2014 centered",eye:[4.003900057220459,7.463011093139649,-11.229307524108886],target:[2.372250324630737,7.463011093139649,-9.288982740783691],fov:50}}};var Yn={points:[[-5.089419841766357,-7.194624722003937],[-5.43648081715508,-7.290950428933904],[-5.748990816535627,-7.428363466648519],[-6.038466831910721,-7.593168058219567],[-6.316425855283091,-7.771668426718831],[-6.558851281868285,-8.02407998877454],[-6.7608025342595734,-8.366365001993307],[-6.978364302466784,-8.68938999367238],[-7.22227557895765,-8.97978026500778]],width:.48,door_shift_local_x:-.7634999960743412,moved_vertices:1336};var ae={about:"The Blender names the viewer depends on, by the role each plays. main.js reads them as M.* and carries no name of its own; tests/world-manifest.test.mjs checks every entry against web/island_world.glb, so a rename in Blender fails a test instead of the look.",nodes:{island:"WEB_island",meadow:"WEB_meadow",meadowTable:"WEB_meadow_table",house:"WEB_HM_home",tree:"WEB_HM_tree_og",water:"WEB_water"},materials:{housePaintRetint:"WEB_HM_home_paint_8",houseRearDoor:"WEB_HM_home_paint_9",houseRoofBoards:"WEB_HM_home_paint_0",houseRoofEdgeTrim:"WEB_HM_home_paint_39",houseEavesFront:"WEB_HM_home_paint_26",houseSillFlowers:"WEB_HM_home_garden_37",doorStep:"WEB_HM_home_garden_27",chimneyFlue:"WEB_HM_home_paint_17",pier:"WEB_HM_shore_paint_1",boat:"WEB_HM_shore_paint_0",rope:"WEB_HM_shore_paint_2",ground:"WEB_island_mat",roofPaint1:"WEB_HM_home_paint_1",roofPaint2:"WEB_HM_home_paint_2"},pictures:{oak:"aged-oak",timber:"oil_EaveTimber"},prefixes:{housePart:"WEB_HM_home_",houseWindow:"WEB_HM_home_window_",housePlaster:"WEB_HM_home_plaster_",houseGarden:"WEB_HM_home_garden_",houseFlashing:"WEB_HM_home_flashing_",houseChimney:"WEB_HM_home_chimney_"},substrings:{house:"home",bench:"HM_bench",clothes:"clothes",bark:"IllustratedBark",leaf:"IllustratedLeaf",oil:"_Oil",petal:"petal"},optional:{about:"roles a world file may lack, the viewer handling both: the shipped crown's leaf cards leave the core with blender/scripts/remove_old_crown.py (V288; the grown tree's atlas is then web/tree-leaf-atlas.*)",substrings:["leaf"]}};var oi=new URLSearchParams(location.search).has("embed")&&window.parent!==window,Ym=[],Qm=e=>{Ym.push(e)},Zm=!1,Jm=()=>{Zm=!0},wt=e=>{for(let t of Ym)t(e);oi&&!Zm&&window.parent.postMessage({isola:"v1",...e},location.origin)},Rx={opening:!1};function ed(e,t,n){return new Promise(o=>{let a=null,i=!1,r=()=>{clearTimeout(c),removeEventListener("message",d),o(a)},c=setTimeout(()=>{i||r()},2500);function d(p){p.origin!==location.origin||!p.data||(p.data.isola==="ack"?(i=!0,Rx.opening=!!p.data.opening):p.data.isola==="go"&&(p.data.world instanceof Blob&&(a=p.data.world),r()))}addEventListener("message",d),wt({type:"hello",glb:e,build:t,bytes:n})})}var jl="isola-back",Lx=10*6e4,td=()=>{try{return globalThis.sessionStorage}catch{return null}},$l=e=>Math.round(e*1e4)/1e4,ni=(e,t)=>Array.isArray(e)&&e.length===t&&e.every(Number.isFinite);function od(e,t=td(),n=Date.now()){if(!ni(e?.eye,3)||!ni([e.yaw,e.pitch],2))return!1;try{return t.setItem(jl,JSON.stringify({...e,eye:e.eye.map($l),yaw:$l(e.yaw),pitch:$l(e.pitch),t:n})),!0}catch{return!1}}function nd(e=td(),t=Date.now()){let n=null;try{n=JSON.parse(e.getItem(jl)),e.removeItem(jl)}catch{return null}return n&&ni(n.eye,3)&&ni([n.yaw,n.pitch],2)&&t-n.t>=0&&t-n.t<Lx?{eye:n.eye,yaw:n.yaw,pitch:n.pitch,hour:Number.isFinite(n.hour)?n.hour:0,inside:!!n.inside,bench:!!n.bench}:null}function ad({camera:e,fly:t,free:n}){let o=null;return{step(){if(!n())return;let a=e.position;o||={eye:[0,0,0]},o.eye[0]=a.x,o.eye[1]=a.y,o.eye[2]=a.z,o.yaw=t.yaw,o.pitch=t.pitch,o.inside=!!globalThis.HOUSE_WALK?.within},get last(){return o}}}async function rd(e,{lookat:t,house:n,hours:o,stall:a=60,second:i=1e3}){let r=!1,c,d,p=async()=>{if(e.inside&&(await n.load(),r||n.state!=="ready"))return!1;let[l,f,s]=e.eye,u=Math.cos(e.pitch);if(t(l,f,s,l-Math.sin(e.yaw)*u,f+Math.sin(e.pitch),s-Math.cos(e.yaw)*u),e.hour){let y=await o();if(r)return!0;y?.set(e.hour)}return!0},m=new Promise(l=>{c=Ts(a,()=>l(!1),i);let f=-1;d=setInterval(()=>{n.progress!==f&&(f=n.progress,c.heard())},i/4)});try{return await Promise.race([p(),m])}catch(l){return console.warn("not back where one was",l),!1}finally{r=!0,clearInterval(d),c.end()}}function sd(e){let t=e.geometry,{position:n,uv:o}=t.attributes;if(o?.count!==288||n.count!==o.count)return null;let a=Array.from({length:32},()=>new X),i=new Uint8Array(32),r=new X,c=new be(new Float32Array(o.count*3),3);for(let u=0;u<o.count;u++){let y=Math.round(31*o.getX(u));if(y<0||y>31)return null;o.getY(u)<.99&&(a[y].add(r.fromBufferAttribute(n,u).applyMatrix4(e.matrixWorld)),i[y]++)}if(i.some(u=>u!==8))return null;let d=new X(.006,0,.06),p=new Float32Array(32),m=new X,l=0,f=0,s=0;for(let u=0;u<a.length;u++){let y=Math.max(0,(u-2)/29),x=4*y*(1-y);a[u].multiplyScalar(1/i[u]).addScaledVector(d,ro.smoothstep(y,.9,1)),u&&(r.subVectors(a[u],a[u-1]),p[u]=p[u-1]+r.length(),r.normalize(),m.addScaledVector(r,y-f),l+=r.y*(x-s)),f=y,s=x}if(Math.abs(l)<.01)return null;for(let u=0;u<o.count;u++){let y=Math.round(31*o.getX(u));c.setXYZ(u,Math.max(0,(y-2)/29),p[y],o.getY(u))}return t.setAttribute("cord",c),{eye:a[2],sag:m.divideScalar(l),tie:d}}var id=`
  vLay=cord;
  float t=cord.x;
  vec3 shift=cross(spin,uEye-uBoatC)+vec3(0.,uBoatHeave,0.);
  if(t==0.) rB+=cross(spin,rB)+vec3(0.,uBoatHeave,0.);
  else {
    rB+=shift*(1.-t)+uTie*smoothstep(.9,1.,t);
    rB.y+=4.*t*(1.-t)*dot(uSag,shift);
  }
`,ld=`
  {
    float lay=vLay.y*30.-3.*vLay.z, k=fwidth(lay), st=abs(fract(lay)-.5)*2., w=max(.03,1.2*k), far_=smoothstep(.22,.60,k);
    float wrap=1.-smoothstep(.018,.048,min(vLay.x,1.-vLay.x)), fine=1.-smoothstep(.09,.4,fwidth(vLay.y)*88.);
    float yarn=.5+.25*sin(vLay.y*611.+vLay.z*37.)+.25*sin(vLay.y*283.-vLay.z*61.);
    vec3 cord_=mix(vec3(.215,.132,.064),vec3(.370,.250,.135),.8*smoothstep(.52-w,.52+w,st+.10*(yarn-.5)))*(.90+.20*mix(.5,yarn,fine));
    cord_=mix(cord_,vec3(.052,.031,.022),.9*(1.-smoothstep(.10,.10+w,st)));
    outgoingLight=mix(cord_,vec3(.225,.143,.074),far_);
    outgoingLight*=1.-wrap*(.32+.27*fine*sin(6.2831853*88.*vLay.y));
  }
`;var cd="textureGrad(uWoodTile,at,clamp(dFdx(g),-px,px)*s,clamp(dFdy(g),-px,px)*s)";if(!Ht.includes(cd))throw new Error("shore-wood: the read in wood-brush.js has changed");var fd=Ht.replace(cd,()=>"textureLod(uWoodTile,at,log2(max(1.,px*.76*float(textureSize(uWoodTile,0).x))))");var{sin:Qn,cos:ai,PI:Rr,abs:io,min:ht,max:Ye,hypot:Lr,floor:Xl,sign:Ax}=Math,Ue=(e,t,n)=>new X(e,t,n),ud={c:[-7.45679827,-22.89040391],axis:[.3278029,-.94474613]},Hx=1,Dx=2,md=3,Bx=4,dd=5,Wx=6,pd=7,hd=8,vd=9,xd=10,Nx=11,Px=[[[.026,-.117],[.125,-.1072],[.226,-.106],[.32,-.1045],[.402,-.074],[.464,-.012],[.4985,.1]],[[.026,-.117],[.123,-.1065],[.221,-.105],[.313,-.1015],[.3925,-.071],[.4535,-.011],[.4862,.1016]],[[.026,-.113],[.1175,-.102],[.21,-.099],[.2965,-.0905],[.3695,-.0555],[.424,.0035],[.458,.1075]],[[.025,-.1025],[.1075,-.09],[.192,-.0855],[.269,-.07],[.332,-.031],[.378,.0255],[.412,.118]],[[.025,-.087],[.0955,-.0715],[.1675,-.0595],[.231,-.034],[.2785,.0105],[.311,.067],[.346,.136]],[[.028,-.06],[.0775,-.0365],[.127,-.01],[.163,.027],[.19,.0675],[.214,.11],[.25,.1635]]],Ox={1:[[.985,-.054],[1.046,-.024],[1.098,.016],[1.143,.064],[1.18,.118],[1.211,.18],[1.238,.262]],"-1":[[-1,-.054],[-1.062,-.026],[-1.114,.008],[-1.16,.05],[-1.202,.098],[-1.236,.15],[-1.274,.215]]},ja=e=>e<=0?0:e>=12?13:e+.5,Cx=[-1,...Array.from({length:11},(e,t)=>(t-5)*.19),1],gd=(e,t,n,o,a)=>t+.5*a*(n-e+a*(2*e-5*t+4*n-o+a*(3*(t-n)+o-e))),Hr=(e,t)=>{if(e<0){let o=Hr(0,t),a=Hr(1,t);return o.map((i,r)=>2*i-a[r])}if(e>12){let o=Hr(12,t),a=Hr(11,t);return o.map((i,r)=>2*i-a[r])}if(e===0||e===12){let o=Ox[e?1:-1][t];return[o[0],.0175,o[1]]}let n=Px[io(e-6)][t];return[Cx[e],n[0],n[1]]},Fx=Array.from({length:7},(e,t)=>Array.from({length:15},(n,o)=>Hr(o-1,t))),bo=(e,t)=>{let n=ht(12.99999,Ye(0,t*13)),o=ht(11,Ye(0,n<1.5?0:Xl(n-.5))),a=ja(o),i=ja(o+1),r=i-a,c=(n-a)/r,d=Fx[e],p=(m,l)=>{let f=m?ja(m)-ja(m-1):1.5,s=m<12?ja(m+1)-ja(m):1.5,u=(d[m+1][l]-d[m][l])/f,y=(d[m+2][l]-d[m+1][l])/s;return(u*s+y*f)/(f+s)};return[0,1,2].map(m=>{let l=d[o+1][m],f=d[o+2][m],s=p(o,m)*r,u=p(o+1,m)*r,y=c*c,x=y*c;return(2*x-3*y+1)*l+(x-2*y+c)*s+(3*y-2*x)*f+(x-y)*u})},Ix=(e,t)=>e<0?bo(0,t).map((n,o)=>2*n-bo(1,t)[o]):e>6?bo(6,t).map((n,o)=>2*n-bo(5,t)[o]):bo(e,t),rn=(e,t)=>{let n=ht(5,Xl(t)),o=t-n,a=[-1,0,1,2].map(i=>Ix(n+i,e));return[0,1,2].map(i=>gd(a[0][i],a[1][i],a[2][i],a[3][i],o))},Dr=(e,t)=>{let o=rn(Ye(0,e-.004),t),a=rn(ht(1,e+.004),t),i=rn(e,Ye(0,t-.05)),r=rn(e,ht(6,t+.05)),c=Ue(a[0]-o[0],a[2]-o[2],a[1]-o[1]);return Ue(r[0]-i[0],r[2]-i[2],r[1]-i[1]).cross(c).normalize().multiplyScalar(-1)},Kl=e=>{let t=0,n=1;for(let o=0;o<24;o++){let a=(t+n)/2;bo(4,a)[0]<e?t=a:n=a}return(t+n)/2},Zn=.027,ri=(e,t,n=Zn)=>{let o=rn(e,t),a=Dr(e,t);return Ue(o[0]-a.x*n,o[2]-a.y*n,Ye(.004,o[1]-a.z*n))},Ar=e=>{let t=0,n=1;for(let o=0;o<24;o++){let a=(t+n)/2;bo(6,a)[0]<e?t=a:n=a}return bo(6,(t+n)/2)},vt={x:.48,w:.05,y:.058,t:.0175},wd=[[-.84,.055,.87,.15],[-.8,-.118,.89,-.07]],yd=vt.y+vt.t+.018;function bd(e=!1){let{put:t,index:n,mesh:o}=_a(Ue(1,1,1),e,900),[a,i]=ud.c,[r,c]=ud.axis,d=(w,v)=>v?Ue(w.x*r-w.z*c,w.y,w.x*c+w.z*r):Ue(a+w.x*r-w.z*c,.02+w.y,i+w.x*c+w.z*r),p=(w,v,g,b,S)=>S?n.push(w,g,v,w,b,g):n.push(w,v,g,w,g,b),m=(w,v)=>w*20+v,l=(w,v,g=0)=>{let b=Ye(0,ht(1,(Ar(Ye(-1.2,ht(1.2,w)))[2]-v)/.2)),S=v<vt.y-.01?.3*Ye(0,1-Ye(0,io(io(w)-vt.x)-vt.w)/.07):0,k=.26*Ye(0,ht(1,(io(w)-.8)/.25));return Ye(.25,1-.38*b-S-k*(.4+.6*b))},f=e?26:46,s=.0062;for(let w of[1,-1])for(let v=0;v<6;v++)for(let g of[0,1]){let b=e?[0,.5,1]:[0,.33,.67,1],S=[],k=g?[...b.map(z=>[z,-Zn-s*.8*(1-z),0]),[1,-Zn-s*.8,1]]:[[0,-.001,1],[0,s-.0014,1],...b.map(z=>[z+(z?0:.02),s*(1-z),0])];for(let[z,h,E]of k){let M=[];for(let T=0;T<=f;T++){let A=T/f,H=A,L=ht(6,v+z),O=rn(H,L),C=Dr(H,L),D=ht(1,ht(H,1-H)*14),I=g?h:h*D,W=Ue(O[0]+C.x*I,O[2]+C.y*I,Ye(g?.003:0,O[1]+C.z*I)),R=Ue(0,1,0).addScaledVector(C,-C.y).normalize(),B=g?E?R.clone():C.clone().multiplyScalar(-1):E?R.clone().multiplyScalar(-1).addScaledVector(C,.35):C.clone();B.normalize(),W.z*=w,B.z*=w;let q=O[0],G=(z-.5)*2,$=Lr(...bo(v+1,H).map((V,te)=>V-bo(v,H)[te]))/2;M.push(t(d(W),d(B,1),[q,G*$,E?1:0,m(g?Dx:Hx,v+(w<0?6:0))],[$,1,1.2,g?l(q,O[2])*(E?.62:1):E?.5:1]))}S.push(M)}for(let z=0;z+1<S.length;z++){if(!g&&z===1)continue;let h=g&&z===S.length-2?w>0:w>0!=!!g;for(let E=0;E<f;E++)p(S[z][E],S[z+1][E],S[z+1][E+1],S[z][E+1],h)}}function u(w,v,g,b,S,{r:k=.004,caps:z=[1,1],shade:h=()=>1,h:E=null}={}){let M=e?1:2,T=4*(M+1),A=[],H=[];for(let W=0;W<=v;W++)H.push(g(W/v));let L=0,O=H.map(([W,R],B)=>{let q=H[Ye(0,B-1)][0],G=H[ht(v,B+1)][0],$=G.clone().sub(q).normalize(),V=R.clone().addScaledVector($,-R.dot($)).normalize();return[W,$,V,$.clone().cross(V)]}),C=H.reduce((W,R,B)=>W+(B?R[0].distanceTo(H[B-1][0]):0),0),D=(W,R)=>{let[B,q,G,$]=O[W],[V,te]=E?E(W/v):[b,S],ne=[],ee=ht(k,V*.8,te*.8),Z=R?ee*.45:0;for(let re=0;re<4;re++)for(let ue=0;ue<=M;ue++){let se=(re+ue/M)*Rr/2,ve=[1,-1,-1,1][re],Q=[1,1,-1,-1][re],J=ai(se),U=Qn(se),F=ve*(V-ee-Z)+J*ee,Y=Q*(te-ee-Z)+U*ee,fe=B.clone().addScaledVector(G,F).addScaledVector($,Y),me=G.clone().multiplyScalar(J).addScaledVector($,U).addScaledVector(q,R*.8).normalize();ne.push(t(d(fe),d(me,1),[L-C/2,F,Y,w],[V,te,C/2,h(fe,me)]))}return ne},I=ht(.0035,C/v*.3);for(let W=0;W<=v;W++)if(W&&(L+=H[W][0].distanceTo(H[W-1][0])),W===0&&z[0])A.push(D(0,-1)),O[0][0]=O[0][0].clone().addScaledVector(O[0][1],I),A.push(D(0,0));else if(W===v&&z[1]){let R=O[v][0].clone();O[v][0]=R.clone().addScaledVector(O[v][1],-I),A.push(D(v,0)),O[v][0]=R,A.push(D(v,1))}else A.push(D(W,0));for(let W=0;W+1<A.length;W++)for(let R=0;R<T;R++)p(A[W][R],A[W][(R+1)%T],A[W+1][(R+1)%T],A[W+1][R]);for(let W of[0,1])if(z[W]){let R=A[W?A.length-1:0],[B,q]=O[W?v:0],G=q.clone().multiplyScalar(W?1:-1),$=t(d(B),d(G,1),[(W?1:-1)*C/2,0,0,w],[b,S,C/2,h(B,G)]);for(let V=0;V<T;V++)W?n.push($,R[V],R[(V+1)%T]):n.push($,R[(V+1)%T],R[V])}}let y=Ue(0,0,1),x=Ue(0,1,0);{let w=[[-1.293,.292],[-1.288,.24],[-1.27,.18],[-1.236,.092],[-1.18,.008],[-1.1,-.048],[-1,-.084],[-.86,-.112],[-.66,-.138],[-.44,-.158],[-.22,-.172],[0,-.178],[.22,-.172],[.44,-.158],[.66,-.138],[.84,-.114],[.96,-.092],[1.052,-.052],[1.128,.012],[1.194,.102],[1.24,.19],[1.272,.27],[1.29,.335],[1.3,.392]],v=w.length-1,g=k=>{let z=ht(v-1e-6,k*v),h=Xl(z),E=z-h,M=A=>w[Ye(0,ht(v,A))];return[0,1].map(A=>gd(M(h-1)[A],M(h)[A],M(h+1)[A],M(h+2)[A],E))},b=k=>.026+.012*Ye(0,ht(1,(io(k)-.8)/.3)),S=k=>{let z=g(Ye(0,k-.01)),h=g(ht(1,k+.01)),E=Lr(h[0]-z[0],h[1]-z[1]);return[-(h[1]-z[1])/E,(h[0]-z[0])/E]};u(m(pd,0),e?40:70,k=>{let z=g(k),h=S(k),E=b(z[0]);return[Ue(z[0]+h[0]*E,z[1]+h[1]*E,0),y]},.0175,.03,{r:.006,h:k=>[.0175+.002*Ye(0,io(k-.5)*2-.93)/.07,b(g(k)[0])]});for(let k of[1,-1])u(m(pd,k>0?1:2),9,z=>{let h=k>0?1:0,E=z*5.9+.05,M=rn(h,E);return[Ue(M[0]-k*(.04-.006*z),M[2]+.012*(1-z),0),y]},.023,.016,{r:.004,shade:z=>l(z.x,z.y)})}[-.855,-.665,-.475,-.285,-.095,.095,.285,.475,.665,.855].forEach((w,v)=>{let g=Kl(w);u(m(md,v),e?18:30,b=>{let S=b*2-1,k=io(S)*5.88,z=ri(g,k,Zn+.0085);if(k<.9){let h=ri(g,.9,Zn+.0085);z.y=Ye(z.y,h.y)}return z.z*=Ax(S)||1,io(S)<.02&&(z.z=0),[z,Ue(1,0,0)]},.0115,.0062,{r:.003,caps:[0,0],shade:b=>l(b.x,b.y)})}),[[0,.83],[.106,.7],[-.106,.69],[.212,.47],[-.212,.48]].forEach(([w,v],g)=>{let b=S=>-.0585+.078*S*S+.002*Qn(g*2.1);u(m(Bx,g),e?6:12,S=>{let k=(S*2-1)*v;return[Ue(k+.008*Qn(g*3),b(k),w*(1-.1*(k/v)**2)),y]},.048,.0065,{r:.0035,shade:(S,k)=>l(S.x,S.y+.03)*(k.y<-.3?.5:1)*(1-.22*Ye(0,(io(S.z)-.2)/.06))})});for(let w of[1,-1])u(m(md,w>0?10:11),e?10:18,v=>{let g=(v*2-1)*.74,b=Kl(g),S=3,k=6;for(let h=0;h<18;h++){let E=(S+k)/2;rn(b,E)[2]<.029?S=E:k=E}let z=ri(b,S,Zn+.021);return z.y=.029,z.z*=w,[z,x]},.0125,.0065,{r:.003,shade:v=>l(v.x,v.y)});for(let w of[1,-1]){let v=Kl(w*vt.x),g=4,b=6;for(let k=0;k<18;k++){let z=(g+b)/2;rn(v,z)[2]<vt.y?g=z:b=z}let S=ri(v,g,Zn+.004).z;u(m(hd,w>0?1:0),12,k=>[Ue(w*vt.x,vt.y+.003*ai((k-.5)*Rr),(k*2-1)*S),Ue(1,0,0)],vt.w,vt.t,{r:.006,shade:(k,z)=>(z.y<-.3?.42:1)*(1-.34*Ye(0,(io(k.z)-.28)/.13))});for(let k of[1,-1]){let z=Ar(w*vt.x);u(m(hd,2+(w>0?2:0)+(k>0?1:0)),6,h=>{let E=h*Rr/2,M=z[2]-vt.y-.012;return[Ue(w*vt.x,vt.y+vt.t+.004+M*(1-ai(E))*.92,k*(S-.004-.07*(1-Qn(E))+.01*h)),Ue(1,0,0)]},.0095,.009,{r:.003,h:h=>[.0095,.007+.009*Qn(h*Rr)],shade:()=>.86})}}for(let w of[1,-1]){let v=(g,b,S)=>{let k=g,z=bo(6,k),h=Dr(k,5.9),E=Lr(h.x,h.z)||1,M=Ue(h.x/E,0,h.z/E);return Ue(z[0]+M.x*b,z[2]+S,Ye(.012,z[1]+M.z*b)*w)};u(m(dd,w>0?0:1),e?30:54,g=>{let b=Dr(g,5.9),S=Lr(b.x,b.z)||1;return[v(g,-.0145,.0275),Ue(b.x/S,.12,w*b.z/S)]},.0295,.0265,{r:.007,shade:(g,b)=>{let S=b.z*w<-.3;return b.y<-.4?.5:S?.74:1}}),u(m(Wx,w>0?0:1),e?30:54,g=>{let b=Dr(g,5.8),S=Lr(b.x,b.z)||1;return[v(g,.0065,-.0165),Ue(0,1,0).addScaledVector(Ue(b.x/S,0,w*b.z/S),-.12)]},.0125,.0085,{r:.006,shade:(g,b)=>b.y<-.4?.72:1})}for(let[w,v,g]of[[1,.945,1.225],[-1,.93,1.262]]){let b=e?5:9,S=e?4:8,k=E=>Ye(.003,Ar(w*E)[1]-.03),z=(E,M)=>Ar(w*E)[2]+.03+.008*(1-M*M),h=[];for(let E=0;E<=b;E++){let M=v+(g-v)*E/b,T=[];for(let A=0;A<=S;A++){let H=A/S*2-1,L=E===0?.035*(1-H*H):.035*(1-H*H)*(1-E/b)**2;T.push(t(d(Ue(w*(M+L),z(M,H),H*k(M))),d(Ue(0,1,.06*H).normalize(),1),[w*(M+L),H*k(M),0,m(vd,w>0?0:1)],[k(M),1,1.3,1-.3*Ye(0,io(H)-.72)/.28]))}h.push(T)}for(let E=0;E<b;E++)for(let M=0;M<S;M++)p(h[E][M],h[E][M+1],h[E+1][M+1],h[E+1][M],w<0);u(m(vd,w>0?2:3),e?6:12,E=>{let M=E*2-1;return[Ue(w*(v+.035*(1-M*M)),z(v,M)-.01,M*(k(v)+.006)),x]},.0125,.007,{r:.004,shade:(E,M)=>M.y<-.3?.5:.95})}for(let w of[1,-1]){let g=Ar(.15),b=g[2]+.054,S=w*(g[1]-.016);u(m(dd,w>0?2:3),4,z=>[Ue(.15+(z-.5)*.17,b+.0045,S),y],.023,.0085,{r:.005});let k=z=>{let h=(z-.5)*1.36*Rr;return Ue(.15+.024*Qn(h)*(1+.1*io(z-.5)*2),b+.052-.03*ai(h),S)};u(m(xd,0),e?9:16,z=>[k(z),y],.0052,.0046,{r:.0044}),u(m(xd,1),2,z=>[Ue(.15,b+.008+.016*z,S),y],.0064,.0064,{r:.006})}return wd.forEach(([w,v,g,b],S)=>u(m(Nx,S),e?9:22,k=>[Ue(w+(g-w)*k,yd+.002*Qn(k*3.1),v+(b-v)*k),y],.015,.015,{r:.0145,shade:(k,z)=>z.y<-.5?.55:1,h:k=>{let z=Ye(0,ht(1,(k-.7)/.13)),h=z*z*(3-2*z),E=Ye(0,(k-.965)/.035);return[(.0125+.0025*ht(1,k/.08))*(1-h)+.05*h*(1-.22*E*E),.015*(1-h)+.0052*h]}})),o()}var an=e=>{let t=String(+e.toFixed(5));return e<0?"("+(/\./.test(t)?t:t+".")+")":/\./.test(t)?t:t+"."},qx=[.17,-.92],Sd=fd+`
uniform float uBoatLow, uBoatNone;
float halfBreadth(float x){ float q=max(0.,1.-x*x/1.5876); return .4985*pow(q,.8); }

float shadeInBoat(vec3 at,float kind){
  vec2 lean=vec2(${qx.map(an)}), wave=.0050*(vec2(bnNoise(at.xz*17.),bnNoise(at.zx*15.+7.))-.5)+.0024*(vec2(bnNoise(at.xz*61.+3.),bnNoise(at.zx*57.+11.))-.5), p=at.xz+wave; float in_=-1.;
  float top=.150+.070*at.x*at.x, up=top-at.y; if(up>.012&&kind!=1.&&kind!=5.&&kind!=9.){ vec2 q=p-lean*up; in_=max(in_,q.y-(halfBreadth(q.x)-.046)); }
  up=${an(vt.y+vt.t)}-at.y; if(up>.030&&kind!=1.){ vec2 q=p-lean*up; in_=max(in_,min(${an(vt.w)}-abs(abs(q.x)-${an(vt.x)}),halfBreadth(q.x)-abs(q.y))); }
  up=.150+.110*at.x*at.x-at.y; if(up>.030&&kind!=1.&&kind!=5.&&kind!=9.){ vec2 q=p-lean*up; float w=q.y/max(.05,halfBreadth(q.x)); in_=max(in_,abs(q.x)-.935-.035*(1.-w*w)); }
  up=${an(yd)}-at.y; if(up>.006&&kind!=11.&&kind!=1.){ vec2 q=p-lean*up;
    ${wd.map(([e,t,n,o])=>`{ float f=(q.x-(${an(e)}))/${an(n-e)}; if(f>.0&&f<1.) in_=max(in_,mix(.0135,.049,smoothstep(.70,.83,f))-abs(q.y-(${an(t)})-(${an(o-t)})*f)); }`).join(`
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
`;var Ve={c:{value:new X(0,.02,0)},axis:{value:new ke(1,0)},level:{value:.02},heave:{value:0},roll:{value:0},pitch:{value:0},ready:!1};function _d(e,t={value:.02}){Ve.level=t,e.then(n=>{Ve.c.value.set(n.center[0],.02,n.center[1]);let o=0,a=[1,0];for(let i of n.polygon)for(let r of n.polygon){let c=r[0]-i[0],d=r[1]-i[1],p=c*c+d*d;p>o&&(o=p,a=[c,d])}Ve.axis.value.set(a[0],a[1]).normalize(),Ve.ready=!0}).catch(()=>{})}var Ka=e=>2*Math.PI/e;function Ed(e,t=Ve.level.value){Ve.heave.value=t-.02+.02*Math.sin(e*Ka(4.3))+.008*Math.sin(e*Ka(3.1)+1.3),Ve.roll.value=.021*Math.sin(e*Ka(4.7)+.7)+.009*Math.sin(e*Ka(3.3)),Ve.pitch.value=.012*Math.sin(e*Ka(3.9)+2)+.005*Math.sin(e*Ka(5)+.4)}function Md(e,t,n){t.updateWorldMatrix(!0,!1);let o=n&&sd(t),a={value:t.matrixWorld.clone().invert()},i=e.onBeforeCompile;e.onBeforeCompile=r=>{i&&i.call(e,r),Object.assign(r.uniforms,{uBoatC:Ve.c,uBoatAxis:Ve.axis,uBoatHeave:Ve.heave,uBoatRoll:Ve.roll,uBoatPitch:Ve.pitch,uBoatInv:a}),o&&Object.assign(r.uniforms,{uEye:{value:o.eye},uSag:{value:o.sag},uTie:{value:o.tie}}),n||Object.assign(r.uniforms,{uBoatSea:Ve.level,uWoodTile:nt,uBoatLow:wn,uBoatNone:Nt});let c=o?"varying vec3 vLay;":n?"":"varying vec4 vHull, vOak, vOakHalf; varying vec3 vPlank;";r.vertexShader=c+(o?"attribute vec3 cord; uniform vec3 uEye,uSag,uTie;":n?"":"attribute vec4 oak, oakHalf; uniform float uBoatSea;")+`uniform vec3 uBoatC; uniform vec2 uBoatAxis; uniform float uBoatHeave, uBoatRoll, uBoatPitch; uniform mat4 uBoatInv;
`+r.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
      {
        vec3 wpB = (modelMatrix * vec4(transformed, 1.0)).xyz;
        vec3 rB = wpB - uBoatC;
        vec2 across=vec2(-uBoatAxis.y,uBoatAxis.x);
        vec3 spin=vec3(uBoatRoll*uBoatAxis+uBoatPitch*across,0.).xzy;
        ${o?id:n?`
          rB+=(cross(spin,rB)+vec3(0.,uBoatHeave,0.))*(1.-smoothstep(.9,2.4,length(rB.xz)));`:`
          vHull.xy=vec2(dot(rB.xz,uBoatAxis),dot(rB.xz,across));
          vHull.w=rB.y; vOak=oak; vOakHalf=oakHalf;
          { vec3 nB=mat3(modelMatrix)*normal; vPlank=vec3(dot(nB.xz,uBoatAxis),nB.y,dot(nB.xz,across)); }
          rB+=cross(spin,rB)+vec3(0.,uBoatHeave,0.);
          vHull.z=rB.y+uBoatC.y-uBoatSea;
          transformedNormal+=cross(mat3(viewMatrix)*spin,transformedNormal);`}
        transformed = (uBoatInv * vec4(rB + uBoatC, 1.0)).xyz;
      }`),r.fragmentShader=c+(n?"":Ea+Sd)+r.fragmentShader.replace("#include <opaque_fragment>",(o?ld:n?"":"outgoingLight=boatPaint(vOak,vOakHalf,vHull,normalize(vPlank));")+`
#include <opaque_fragment>`)},e.customProgramCacheKey=()=>"boat-worn-"+(o?"mooring":n?"rope":"hull-brushed")}var{sin:sn,cos:si,PI:Gx,abs:ii,min:Ux,max:Vx}=Math,Wo=(e,t,n)=>new X(e,t,n),Yl=Gx*2,Xt={s:[-2.735,2.7],t:.446,top:.342,thick:.058},No={t:.335,w:.083,y:[.118,.283]},Ot={t:.372,w:.078,y:[.34,.418]},Po={r:.086,top:.876,foot:-1.25},Oo={r:.097,top:.868,tie:.735},Ql={s:.092,t:.052,foot:-1.15},oo={s:.128,w:.04,y:[.04,.116],t:.7},zn={s:-2.894,w:.146,t:.392,top:.186},zd=200,Zl=150,Jl=100,$x=()=>{let e=[],[t,n]=Xt.s,o=29,a=t,i=Array.from({length:o},(d,p)=>.15+.062*yn(p+3)),r=Array.from({length:o-1},(d,p)=>.007+.01*yn(p+71)),c=(n-t-r.reduce((d,p)=>d+p,0))/i.reduce((d,p)=>d+p,0);return i.forEach((d,p)=>{e.push({s:a+d*c/2,w:d*c/2,k:p}),a+=d*c+(r[p]||0)}),e};function Td(e=!1){let{piece:t,bolt:n,put:o,index:a,mesh:i}=_a(Wo(1,1,1),e,zd),[r,c]=it.centre,[d,p]=it.axis,m=Wo(d,0,p),l=Wo(-p,0,d),f=Wo(0,1,0),s=(v,g,b)=>Wo(r+d*v-p*g,b,c+p*v+d*g),u=1;for(let v of[-1,1])t(u++,s(Xt.s[0]+.035,v*No.t,(No.y[0]+No.y[1])/2),s(Xt.s[1]-.04,v*No.t,(No.y[0]+No.y[1])/2),f,(No.y[1]-No.y[0])/2,No.w,{rows:14,r:.012,dark:(g,b)=>g>.02?.62:b*v>0?.8:.92});u=10;for(let{s:v,w:g,k:b}of $x()){let S=h=>yn(b*7+h)-.5,k=Xt.top-Xt.thick/2+.004*S(1),z=Xt.t;t(u++,s(v+.006*S(2),-z+.02*S(3),k+.003*S(4)),s(v-.006*S(2),z+.02*S(5),k-.003*S(4)),m,g,Xt.thick/2,{rows:9,r:.009,dark:(h,E,M,T)=>ii(M)>z-.014?.5:(ii(T)>.5?.5:1)*(E>0?.55:1)})}u=50;for(let v of[-1,1]){let g=v<0?.42:-.36,b=(Ot.y[0]+Ot.y[1])/2;for(let[S,k]of[[Xt.s[0]-.012,g-.004],[g+.004,Xt.s[1]+.012]]){let z=yn(u*3)-.5;t(u++,s(S,v*Ot.t+.006*z,b),s(k,v*Ot.t-.006*z,b+.003*z),l,Ot.w,(Ot.y[1]-Ot.y[0])/2,{rows:16,r:.013,dark:(E,M)=>M>.01?.66:1});let h=Math.round((k-S)/.85);for(let E=0;E<h;E++)n(s(S+(k-S)*(E+.5)/h+.05*(yn(u*5+E)-.5),v*Ot.t,Ot.y[1]-6e-4),f,u*9+E-450)}}u=60;for(let v of[-1,1])for(let g of[-1,1])t(u++,s(v*it.end[0],g*it.end[1],Ql.foot),s(v*it.end[0],g*it.end[1],No.y[0]+.004),m,Ql.s,Ql.t,{rows:6,r:.012,dark:(b,S,k)=>k>.52?.62:1});for(let v of[-1,1])t(u++,s(v*oo.s,-oo.t-.012*v,(oo.y[0]+oo.y[1])/2),s(v*oo.s,oo.t-.01*v,(oo.y[0]+oo.y[1])/2),m,oo.w,(oo.y[1]-oo.y[0])/2,{rows:9,r:.01,dark:(g,b,S)=>ii(S)<.44?.52:1});let y=60;for(let v of[-1,1])for(let g of[-1,1])n(s(v*(oo.s+oo.w-4e-4),g*it.middle,.078),m.clone().multiplyScalar(v),y++);u=66,t(u++,s(Xt.s[0]+.023,-.417,.112),s(Xt.s[0]+.023,.417,.112),f,.171,.02,{rows:4,r:.006,dark:v=>v>.15?.5:v<-.02?.7:.88}),t(u++,s(zn.s,-zn.t,zn.top-.12),s(zn.s-.008,zn.t-.012,zn.top-.124),m,zn.w,.12,{rows:4,r:.017,wear:1.4,dark:(v,g)=>v>zn.w-.03?.56:g>.02?.74:1}),u=Jl;let x=[[.01,-.006],[-.008,.01]];[-1,1].forEach((v,g)=>t(u++,s(0,v*it.middle,Po.foot),s(x[g][0],v*it.middle+x[g][1],Po.top-.02*g),m,Po.r,Po.r,{round:!0,taper:.045,rows:14,r:.014,dark:(b,S,k)=>{let z=(Po.foot+Po.top)/2+k;return z<.42&&z>.1&&S*v<0?.74:1}}));let[_,w]=it.mooring;t(u++,s(_,w,Po.foot),s(_-.004,w+.006,Oo.top),m,Oo.r,Oo.r,{round:!0,taper:.03,rows:14,r:.016,dark:(v,g,b)=>{let S=(Po.foot+Oo.top)/2+b;return ii(S-Oo.tie+.03)<.075?.66:1}});{let g=e?40:76,b=e?5:8,S=Oo.r*.985+.0135*.82,k=2.62,z=Math.atan2(.48-w,2.645-_),h=[],E=0,M=null,T=null;for(let L=0;L<=g;L++){let O=L/g,C=z-O*k*Yl,D=Wo(_+si(C)*(S+.004*sn(O*40)),w+sn(C)*(S+.004*sn(O*40)),Oo.tie-.003-O*k*.0135*1.92+.004*sn(C*2+1));h.push(D)}{let L=h[g],O=z-k*Yl,C=Wo(si(O),sn(O),0),D=Wo(sn(O),-si(O),0);for(let I=1;I<=10;I++){let W=I/10;h.push(L.clone().addScaledVector(C,.016*sn(W*2.4)).addScaledVector(D,.04*sn(W*1.6)).add(Wo(0,0,-.19*W*(.45+.55*W))))}}let A=[];h.forEach((L,O)=>{let C=s(L.x,L.y,L.z),D=h[Ux(O+1,h.length-1)],I=h[Vx(O-1,0)],W=s(D.x,D.y,D.z).sub(s(I.x,I.y,I.z)).normalize(),R=Wo(0,0,0);T=(T||f.clone()).addScaledVector(W,-(T||f).dot(W)).normalize(),R.crossVectors(W,T),M&&(E+=C.distanceTo(M)),M=C;let B=O===h.length-1,q=O>h.length-3?1.22:1;for(let G=0;G<b;G++){let $=G/b*Yl,V=T.clone().multiplyScalar(si($)).addScaledVector(R,sn($));A.push(o(C.clone().addScaledVector(V,.0135*(B?.55:q)),V,[E,$,0,Zl],[.0135,.0135,1,O<g?.86:1]))}});for(let L=0;L+1<h.length;L++)for(let O=0;O<b;O++){let C=A[L*b+O],D=A[L*b+(O+1)%b],I=A[(L+1)*b+O],W=A[(L+1)*b+(O+1)%b];a.push(C,D,I,D,W,I)}let H=(h.length-1)*b;for(let L=1;L+1<b;L++)a.push(A[H],A[H+L+1],A[H+L])}return i()}var kd=[.04,-.92],jx=`
uniform sampler2D uWoodTile; uniform float uPierLow, uPierNone, uPierHour;

float shadeOnBoards(vec2 q,float y){
  const vec2 lean=vec2(${kd[0]},${kd[1].toFixed(3)}); q+=.007*(vec2(bnNoise(q*13.),bnNoise(q.yx*11.+5.))-.5)+.003*(vec2(bnNoise(q*47.),bnNoise(q.yx*43.+5.))-.5);
  float up=${Ot.y[1].toFixed(3)}-y,in_=-1.; if(up>.010) in_=min(q.y-(${(Ot.t-Ot.w).toFixed(4)}+lean.y*up),${(Ot.t-Ot.w).toFixed(4)}-q.y);

  vec2 a=q-vec2(0.,${it.middle}); float t=clamp(dot(a,lean)/dot(lean,lean),0.,max(0.,${(Po.top-.02).toFixed(3)}-y)); if(q.y<${it.middle}) in_=max(in_,${Po.r}-length(a-lean*t));
  a=q-vec2(${it.mooring}); t=clamp(dot(a,lean)/dot(lean,lean),0.,max(0.,${Oo.top.toFixed(3)}-y)); if(q.y<${it.mooring[1]}) in_=max(in_,${Oo.r}+.012*step(abs(t-${(Oo.tie-Xt.top-.03).toFixed(3)}),.05)-length(a-lean*t));
  return in_;
}
vec3 pierWood(vec4 o,vec4 h,vec3 n,vec3 at,float sea){
  float id=floor(o.w+.5),px=max(length(dFdx(o.xyz)),length(dFdy(o.xyz))),near=1.-smoothstep(.0012,.0060,px),fine=1.-smoothstep(.0025,.0090,px),soft=max(.0008,.6*px),shade=mix(.42,1.,smoothstep(.2,1.,h.w));
  if(id>${zd-.5}){
    float a=o.z,rust=smoothstep(.52,.58,bnNoise(vec2(cos(a),sin(a))*o.y*150.+id*7.)),rim=smoothstep(.0190,.0200,o.y)*(1.-smoothstep(.0205,.0225,o.y));
    vec3 c=mix(vec3(.088,.070,.054),vec3(.104,.062,.036),rust)*(1.30-.40*smoothstep(.0,.020,o.y)); c=mix(c,vec3(.300,.215,.150),.6*near*smoothstep(.80,.86,dot(normalize(n),normalize(vec3(.62,.64,.45))))*step(o.y,.0180)); return c*(1.-.66*rim);
  }
  if(id>${Zl-.5}&&id<${Zl+.5}){
    float lay=(o.x*150.+o.y*3.)/6.2832+.34*bnNoise(vec2(o.x*21.,o.y*2.)),k=fwidth(lay),st=abs(fract(lay)-.5)*2.,far=smoothstep(.22,.60,k),w=max(.03,1.2*k),yarn=bnNoise(vec2(lay*9.+o.y*4.,o.y*7.-o.x*60.));
    float cleft=1.-smoothstep(.10,.10+w,st), back=smoothstep(.52-w,.52+w,st+.13*(yarn-.5)); vec3 c=vec3(.215,.132,.064)*(.84+.32*yarn); c=mix(c,vec3(.370,.250,.135)*(.88+.26*yarn),back*.8); c=mix(c,vec3(.052,.031,.022),cleft*.9);
    return mix(c,vec3(.225,.143,.074),far)*shade;
  }
  bool round_=id>${Jl-.5}&&id<${Jl+9.5}, plank=id>9.5&&id<49.5, kerb=id>49.5&&id<59.5;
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
  if(at.y<${(Xt.top+.012).toFixed(3)}&&at.y>${(Xt.top-.02).toFixed(3)}||kerb){ float in_=shadeOnBoards(q,at.y); lit*=1.-smoothstep(-soft,soft,in_); }
  c*=mix(vec3(1.),mix(round_?vec3(.500,.470,.550):vec3(.455,.430,.560),vec3(1.17,1.11,.99),lit),day);

  float last=smoothstep(.19,.24,uPierHour)*(1.-smoothstep(.31,.38,uPierHour)); if(last>0.&&(kerb||round_)){ float west=dot(normalize(n),normalize(vec3(-.90,.12,-.42))),e_=round_?smoothstep(.70-fw,.70+fw,west+.22*(slow-.5)):smoothstep(.42-fw,.42+fw,west)*.75+step(.5,n.y)*(1.-smoothstep(.010+.012*slow-soft,.010+.012*slow+soft,arris));
    c=mix(c,c*vec3(2.60,1.50,1.05)+vec3(.120,.040,.016),.80*last*min(1.,e_)*(1.-.75*end)*smoothstep(.30,.38,bnNoise(vec2(o.x*2.3+id,3.)))); }
  if(plank) c*=1.-.55*step(.5,n.y)*(1.-smoothstep(.006-soft,.006+soft,${(Ot.t-Ot.w).toFixed(4)}-abs(q.y)+.006*(slow-.5)));


  float low=(round_?smoothstep(.46,.20,at.y):smoothstep(.30,.10,at.y))+.35*(1.-h.w)+.25*smoothstep(.2,.9,-n.z),moss=smoothstep(.70,.72+soft*3.,bnNoise(vec2(o.x*5.,s*37.)+id)*.50+rag*.22+.42*low)*step(n.y,.35)*(1.-end);
  c=mix(c,vec3(.150,.168,.056)*(.75+.5*rag),moss*.50*fine);

  float soak=at.y-sea+.040*(coarse-.5)+.012*(rag-.5),tall=round_?.190:.092,k=soft+.0015,wet=1.-smoothstep(tall-k,tall+k,soak);
  c=mix(c,silver*1.24,.55*(1.-smoothstep(tall+.013-k,tall+.013+k,soak))*(1.-wet)*smoothstep(.36,.42,slow));
  c=mix(c,c*vec3(.50,.52,.53),wet); float weed=1.-smoothstep(tall*.46-k,tall*.46+k,soak+.050*(bnNoise(vec2(s*24.,id))-.5)); c=mix(c,mix(vec3(.022,.034,.022),vec3(.066,.090,.036),smoothstep(.56,.62,rag)),weed*.78);
  c=mix(c,vec3(.200,.225,.215),near*(1.-smoothstep(.0012,.0030,abs(at.y-sea-.010-.004*(coarse-.5))))*smoothstep(.40,.46,slow)*.7);
  return c*shade;
}
`;function Rd(e,t){let n=e.onBeforeCompile;e.onBeforeCompile=o=>{n.call(e,o),Object.assign(o.uniforms,{uPierSea:t,uWoodTile:nt,uPierLow:wn,uPierNone:Nt,uPierHour:wa}),o.vertexShader=`attribute vec4 oak, oakHalf; varying vec4 vOak, vOakHalf;
`+o.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vOak=oak; vOakHalf=oakHalf;`),o.fragmentShader=`uniform float uPierSea; varying vec4 vOak, vOakHalf;
`+Mf+Ea+jx+o.fragmentShader.replace("#include <opaque_fragment>",`outgoingLight=pierWood(vOak,vOakHalf,vSceneNormal,vSceneWorld,uPierSea);
#include <opaque_fragment>`)},e.customProgramCacheKey=()=>"pier-cut-planes"}function Ld(e,t){let{geometry:n}=e,{position:o,normal:a}=n.attributes;e.updateWorldMatrix(!0,!1);let i=e.matrixWorld.elements;if(Math.abs(i[1])+Math.abs(i[9])+Math.abs(i[4])+Math.abs(i[6])>.001||i[5]<=0)return;let r=1.538,c=.31,d=r+c,p=0;for(let m=0;m<o.count;m++){let l=o.getY(m)*i[5]+i[13];if(l>d||l<r-.002)continue;let f=o.getX(m)*i[0]+o.getZ(m)*i[8]+i[12],s=o.getX(m)*i[2]+o.getZ(m)*i[10]+i[14],u=r-t(f,s)+.045;if(!(u<=0||u>.61)){if(o.setY(m,o.getY(m)-u*(d-l)/(c*i[5])),a){let y=a.getX(m),x=a.getY(m)/(1+u/c),_=a.getZ(m),w=1/Math.max(1e-4,Math.sqrt(y*y+x*x+_*_));a.setXYZ(m,y*w,x*w,_*w)}p++}}return p&&(o.needsUpdate=!0,a&&(a.needsUpdate=!0),n.boundingBox=null,n.computeBoundingSphere()),p}function Hd(e,t,n,o,a,i){let r=e.position,c=e._root3q,d=o.elements,p=r.array,m=c.array;if(!(p instanceof Int16Array&&r.normalized&&m instanceof Int16Array))return()=>null;let l=r.isInterleavedBufferAttribute?r.data.stride:r.itemSize,f=r.offset||0,s=n.x/32767,u=n.y/32767,y=n.z/32767,x=d[0]/32767,_=d[5]/32767,w=d[10]/32767,v=a<=2.04?[2.04]:[1,4,8];function g(b,S,k,z,h,E,M){for(let T=b;T<S;T++){let A=t[T],H=t[T+1];if(A===H)continue;let L=m[A*4+3]*(8/32767);if(!L)continue;let O=d[12]+m[A*4]*x,C=d[13]+m[A*4+1]*_,D=d[14]+m[A*4+2]*w,I=(m[4*A]+32768>>11)*32+(m[4*A+2]+32768>>11),W=k[I];if(!W){W=new Float64Array(2+v.length*4);for(let ne=0;ne<W.length;ne+=2)W[ne]=1/0,W[ne+1]=-1/0;k[I]=W,W.number=z.push(W)-1}M[T-b]=W.number,h[0]=Math.min(h[0],O),h[2]=Math.min(h[2],D),E[0]=Math.max(E[0],O),E[2]=Math.max(E[2],D);let R=0,B=0,q=0,G=0,$=0,V=0;for(let ne=A*l+f,ee=H*l+f;ne<ee;ne+=l){let Z=p[ne],re=p[ne+2];R=Math.min(R,Z),B=Math.max(B,Z),q=Math.min(q,re),G=Math.max(G,re);let ue=p[ne+1];$=Math.min($,ue),V=Math.max(V,ue)}let te=u*Math.min(1,L);W[0]=Math.min(W[0],C+$*te),W[1]=Math.max(W[1],C+V*te);for(let ne=0;ne<v.length;ne++){let ee=Math.min(L,v[ne]),Z=2+ne*4;W[Z]=Math.min(W[Z],O+R*s*ee),W[Z+1]=Math.max(W[Z+1],O+B*s*ee),W[Z+2]=Math.min(W[Z+2],D+q*y*ee),W[Z+3]=Math.max(W[Z+3],D+G*y*ee)}}}return(b,S)=>{let k=[],z=v.map(()=>[]),h=[1/0,0,1/0],E=[-1/0,0,-1/0],M=new Uint16Array(S-b);g(b,S,[],k,h,E,M);for(let T of k)for(let A=0;A<v.length;A++){let H=new Ke,L=2+A*4;H.min.set(T[L]-.39,T[0]-.19,T[L+2]-.39),H.max.set(T[L+1]+.39,T[1]+.02,T[L+3]+.39),z[A].push(H)}return{min:h,max:E,groups:z,knobs:i,tileOf:M}}}var Ad=e=>/^WEB_island_mat$|^WEB_HM_shore_/.test(e.material.name)||/^path_|step_stone$/.test(e.name),Dd={path_shale:.08,path_grass:.07,rod_fittings:.08},Br=[],Xa=new po;function Bd(e){return Br.length=0,e.traverse(t=>{t.isMesh&&(Dd[t.name]||t.userData.within)&&Br.push(t)}),Br}function e0(e,t,n){let o=e.geometry;return o.boundingSphere||o.computeBoundingSphere(),Xa.copy(o.boundingSphere).applyMatrix4(e.matrixWorld),e.userData.within?Math.hypot(Xa.center.x-t.x,Xa.center.z-t.z)-Xa.radius>e.userData.within:Xa.center.distanceTo(t)-Xa.radius>Dd[e.name]*n}function Wd(e,t,n,o=()=>null,a=()=>[],i=null,r=()=>null,c=()=>null){let d=new ze,p=new At,m=[],l=new ze,f=new At,s=new X,u=new ke,y=0,x=[];function _(E,M,T,A){let H=x[y-1]||={at:new ze().makeScale(0,0,0),look:null,block:null,bank:null,n:0};return M&&H.look&&H.at.equals(E)&&H.block===T&&H.bank===A&&(!T||T.solid)||(H.n++,H.at.copy(E),H.look=M,H.block=T,H.bank=A),H.n}let w=Ds(new ze),v=new Map;function g(E,M){if(!E||!M)return E||M||null;let T=v.get(M);return(!T||T.bank!==E)&&v.set(M,T={bank:E,hides:A=>E.hides(A)||M.hides(A)}),T}function b(){for(;m.length;)m.pop().isolaOccluded=!1}function S(E,M=!1){if(i)for(let T of i.bodies)T.mesh.isolaRanges=!M&&E>0&&T.shown?.[E-1]||null;for(let T of t)T.mesh.isolaRanges=E>0&&T.runs?.[E-1]?.live?T.runs[E-1]:null}let k=e.onBeforeRender,z=e.onAfterShadows,h=e.onAfterRender;return e.onBeforeRender=function(E,M,T){k.apply(this,arguments),y++;let A=n.bladeView!==!1&&!n.lodRangeOff&&T.isPerspectiveCamera&&!T.isArrayCamera;A&&p.setFromProjectionMatrix(d.multiplyMatrices(T.projectionMatrix,T.matrixWorldInverse));let H=A&&n.houseHides!==!1?o(T):null,L=A&&n.bankHides!==!1?c(T):null,O=g(L,H),C=n.bankBodies!==!1&&L?.things||null,D=A&&i?r(T):null,I=_(d,A,H,L);for(let B of t){let{mesh:q,c:G,width:$}=B;if(!G.cells)continue;let V=(B.runs||=[])[y-1]||={starts:new Int32Array(G.cells.first.length),counts:new Int32Array(G.cells.first.length),count:0,live:!1};if(V.live=!n.lodRangeOff,!V.live||!q.visible||q.isolaOccluded)continue;let te=G.cells.groups[$];(V.sight!==I||V.boxes!==te||V.culled!==q.frustumCulled||!s1(V.pass,B.pass))&&(i1(B,te,A&&q.frustumCulled?p:null,q.frustumCulled?O:null,V),V.sight=I,V.boxes=te,V.culled=q.frustumCulled,V.pass=B.pass),!V.count&&A&&q.frustumCulled&&(q.isolaOccluded=!0,m.push(q))}let W=null;if(i)for(let B of i.bodies){let{mesh:q}=B,G=B.shown||=[];A&&B.frame&&B.frame!==W&&(W=B.frame,f.setFromProjectionMatrix(l.copy(B.frame).invert().premultiply(d)),E?.getDrawingBufferSize&&n.roomLevels!==!1?(s.setFromMatrixPosition(T.matrixWorld).applyMatrix4(B.frame),s.grain=c1.px/(.5*T.projectionMatrix.elements[5]*E.getDrawingBufferSize(u).y)):s.grain=0),A&&q.userData.early&&q.visible&&q.onBeforeRender(E,M,T);let $=A&&n.bodyRuns!==!1&&q.visible&&!q.isolaOccluded?i.pass(B,y-1,B.frame?f:p,B.indoors?D:g(B.frame||Ad(q)?null:C,B.house&&H?.solid?n.houseSelf===!1?null:H.self||null:H),B.frame?s:null,D||H&&!H.solid?0:I):null;G[y-1]=$,$&&!$.count&&(q.isolaOccluded=!0,m.push(q))}if(A&&Br.length&&E?.getDrawingBufferSize&&n.faint!==!1){s.setFromMatrixPosition(T.matrixWorld);let B=.5*Math.abs(T.projectionMatrix.elements[5])*(E.getRenderTarget()?.height||E.getDrawingBufferSize(u).y);for(let q of Br)q.visible&&!q.isolaOccluded&&e0(q,s,B)&&(q.isolaOccluded=!0,m.push(q))}let R=g(C,H?.solid?H:null);if(R)for(let{mesh:B,drift:q}of a())(R===H||!Ad(B))&&B.visible&&!B.isolaOccluded&&B.geometry.boundingBox&&R.hides(w.local(B,q))&&(B.isolaOccluded=!0,m.push(B));S(y,!0)},e.onAfterShadows=function(){b(),S(y),z&&z.apply(this,arguments)},e.onAfterRender=function(){h&&h.apply(this,arguments),y=Math.max(0,y-1),S(y)},()=>{b(),y=0,S(0)}}var Kx=e=>e!==0&&(e&1)===0,Nd=(e,t)=>e?t?Math.max(2,e&-2):e|1:0,Pd=(e,t,n)=>(e===4||e===6)&&t.length===(e-2)*3&&n.startsWith(t.join()+",");function Od(e,t,n,o,a,i){if(e.getY(t+n-1)===e.getY(t)&&e.getX(t+n-1)===e.getX(t))return 0;let r=o+Math.min(e.getY(t),e.getY(t+1))*i.y-a;if(!(r>.05&&r<.8))return 0;for(let c=t;c<t+2;c++)e.setY(c,e.getY(c)-(r+.02)/i.y);return r}function Cd(e,t,n,o,a){let i=1/0,r=-1/0;for(let d=t;d<t+n;d++){let p=e.getY(d);p<i&&(i=p),p>r&&(r=p)}let c=o+i*a;return c>.03&&c<1&&(r-i)*a>.02?c+.02:0}function Fd(e,t,n,o,a){if(!(o>.05&&o<1))return 0;let i=1/0,r=-1/0;for(let c=t;c<t+n;c++){let d=e.getY(c);d<i&&(i=d),d>r&&(r=d)}if(o+i*a>.06||(r-i)*a<.02)return 0;for(let c=t;c<t+n;c++)e.setY(c,e.getY(c)+o/a);return o}function Id(e,t,n){let o=a=>Math.max(-32767,Math.min(32767,Math.round(a)));for(let a=0;a<t.length;a++){let i=3*(t[a]+n[a]-2),r=i+3,c=i-6,d=i-3,p=0,m=0;for(let f=0;f<3;f++){let s=e[i+f]+e[r+f]-e[c+f]-e[d+f],u=e[r+f]-e[i+f];p+=s*s/4,m+=u*u}let l=Math.min(.8,.9*Math.sqrt(m)/Math.max(1,Math.sqrt(p)));for(let f=0;f<3;f++){let s=(e[i+f]+e[r+f])/2,u=s+l*(s-(e[c+f]+e[d+f])/2),y=.03*(e[r+f]-e[i+f]);e[i+f]=o(u-y),e[r+f]=o(u+y)}}}var Xx=.27,Yx=.23,t0=.22;function qd(e,t,n,o){let a=0,i=[0,0,0,0];for(let r=n;r<o;){if(!Kx(t[r*4+3])){r++;continue}let c=r*3;r+=8;let d=0,p=0,m=!1,l=0,f=0,s=0,u=0,y=0,x=0;for(let b=0;b<4;b++){let S=c+b*6,k=e[S+3]-e[S],z=e[S+4]-e[S+1],h=e[S+5]-e[S+2],E=(e[S]+e[S+3])/2,M=(e[S+1]+e[S+4])/2,T=(e[S+2]+e[S+5])/2;i[b]=Math.sqrt(k*k+z*z+h*h),i[b]>p&&(p=i[b]),b&&(d+=Math.sqrt((E-u)**2+(M-y)**2+(T-x)**2),k*l+z*f+h*s<0&&(m=!0)),l=k,f=z,s=h,u=E,y=M,x=T}if(!d||!m&&p<=Xx*d&&i[3]<=t0*1.6*p)continue;a++;let _=Math.min(1,Yx*d/p),w=0,v=0,g=0;for(let b=0;b<4;b++){let S=c+b*6,k=(e[S+3]-e[S])*w+(e[S+4]-e[S+1])*v+(e[S+5]-e[S+2])*g<0?-1:1,z=k*.5*_*(b===3&&i[3]>t0*p?t0*p/i[3]:1);for(let h=0;h<3;h++){let E=(e[S+h]+e[S+h+3])/2,M=z*(e[S+h+3]-e[S+h]);e[S+h]=Math.round(E-M),e[S+h+3]=Math.round(E+M)}w=e[S+3]-e[S],v=e[S+4]-e[S+1],g=e[S+5]-e[S+2]}}return a}async function Gd(e,t,n,o){let a=new Uint32Array(e.count+1),i=new Uint16Array(e.count),r=0;for(let c=0;c<e.count;c++){c&&!(c&16383)&&await o();let d=e.getX(c);a[c+1]=a[c]+d,i[c]=Math.round(t.getX(c)*65535),(!n||i[c]<32768||i[c]===65535)&&(r+=d)}return{fileStart:a,bph:i,capacity:r}}async function Ud(e,t,n,o,a=!1){let i=e.position,r=e.color,c=e._height4;if(Object.keys(e).length!==3||!i?.normalized||!r?.normalized||!c?.normalized||i.itemSize!==3||r.itemSize!==3||c.itemSize!==4||i.data?.stride!==4||r.data?.stride!==4||i.offset||r.offset||c.isInterleavedBufferAttribute||i.count!==r.count||i.count!==c.count||!(i.array instanceof Int16Array&&r.array instanceof Uint8Array&&c.array instanceof Uint8Array))return null;let d=i.array,p=r.array,m=c.array,l=t.length-1,f=t[l],s=a||f===i.count,u=s?d:new Int16Array(3*f),y=s?p:new Uint8Array(4*f);function x(_,w){let v=3*t[_],g=4*t[_];for(let b=_;b<w;b++){let S=4*t[b+1];for(let k=4*n[b];g<S;k+=4)u[v++]=d[k],u[v++]=d[k+1],u[v++]=d[k+2],y[g++]=p[k],y[g++]=p[k+1],y[g++]=p[k+2],y[g++]=m[k]}}for(let _=0;_<l;_+=8192)_&&await o(),x(_,Math.min(_+8192,l));return{position:new be(u.subarray(0,3*f),3,!0),paint(_,w,v){let g=new Wc(y.subarray(4*w,4*v),4);_.setAttribute("color",new fr(g,3,0,!0)),_.setAttribute("_height4",new fr(g,1,3,!0))}}}var Qx=2.823529411764706,Zx=2,Jx=130,o0=e=>(e=Math.imul(e^e>>>15,739982445),e=Math.imul(e^e>>>12,695872825),((e^e>>>15)>>>0)/4294967296);function Vd(e,t,n=0,o=65536){let{nb:a,cnt:i,pat:r,root:c,phase:d,pos:p,hf:m,col:l}=e,f=new Uint32Array(a+1),s=new Map,u=new Map;for(let b=0;b<a;b++)f[b+1]=f[b]+i[b];let y=b=>r[b]*16+i[b],x=(b,S)=>(b+512)*1024+S+512,_=b=>[c[b*3]*1,c[b*3+2]*.68];for(let b=0;b<a;b++)if(d[b]<t){let[S,k]=_(b),z=x(Math.floor(S/256),Math.floor(k/256)),h=s.get(z);h||s.set(z,h=[]),h.push(b),h=u.get(y(b)),h||u.set(y(b),h=[]),h.push(b)}let w=new Float32Array(a);for(let b=0;b<a;b++)if(d[b]<t){let S=255;for(let k=f[b];k<f[b+1];k++)S=Math.min(S,m[k*4]);w[b]=S*Qx}let v=(b,S,k)=>{let z=c[b*3+1]*.033,h=Math.floor(S/256),E=Math.floor(k/256),M=0,T=0;for(let A=h-1;A<=h+1;A++)for(let H=E-1;H<=E+1;H++)for(let L of s.get(x(A,H))||[]){if(w[L]>600)continue;let O=c[L*3]*1-S,C=c[L*3+2]*.68-k,D=1/(O*O+C*C+900);M+=D*(c[L*3+1]*.033-w[L]),T+=D}return T?z-M/T:0},g=0;for(let b=0;b<a;b++){if(d[b]<t||d[b]>=o)continue;let[S,k]=_(b),z=o0(n+b),h=o0(n+b+1540483477),E=z*6.283185307179586,M=380+380*h,T=S+M*Math.cos(E),A=k+M*Math.sin(E),H=y(b),L=-1,O=1/0,C=Math.floor(T/256),D=Math.floor(A/256),I=v(b,S,k);if(I>Jx)continue;for(let V=0;V<=3&&(V-1)*256<O;V++)for(let te=C-V;te<=C+V;te++)for(let ne=D-V;ne<=D+V;ne++)if(Math.max(Math.abs(te-C),Math.abs(ne-D))===V)for(let ee of s.get(x(te,ne))||[]){if(y(ee)!==H)continue;let Z=Math.hypot(c[ee*3]*1-T,c[ee*3+2]*.68-A)+Zx*Math.abs(w[ee]-I);Z<O&&(O=Z,L=ee)}if(L<0){let V=u.get(H);if(!V)continue;L=V[Math.floor(h*V.length)]}let W=(o0(n+b+461845907)-.5)*.9,R=Math.cos(W),B=Math.sin(W),q=f[b]*4,G=f[L]*4,$=i[b]*4;for(let V=0;V<$;V+=4){let te=p[G+V],ne=p[G+V+2];p[q+V]=Math.round(R*te+B*ne),p[q+V+1]=p[G+V+1],p[q+V+2]=Math.round(R*ne-B*te),m[q+V]=m[G+V],l[q+V]=l[G+V],l[q+V+1]=l[G+V+1],l[q+V+2]=l[G+V+2]}g++}return g}var s0="ISOLA_meadow_codec",e3=843271497,a0=11,li=1<<a0,$d=1<<23,ci=64,r0=ci+88,t3=0,o3=1,n3=11,a3=12,r3=13,s3=14,i3=24,Yd=32,Qd=Yd+128,Zd=Qd+64,Jd=Zd+48,jd=Jd+8;var Kd=e=>e>>>1^-(e&1),l3=255/720,ep=8192,pi=32768,c3=e=>{let t=Math.imul(e^e>>>16^1013904242,73244475);return t=Math.imul(t^t>>>15,739982445),t^=t>>>14,(t>>>8)%65535};function fi(e,t,n){e[t]=n-.5,e[t+1]=n+.5}function mi(e,t,n,o){return Math.round((n-(e[t]+e[t+1])*.5)*o)}function ui(e,t,n,o,a){let i=mi(e,t,n,a),r=n-.5-i*o,c=n+.5-i*o,d=r>e[t]?r:e[t],p=c<e[t+1]?c:e[t+1];return d<p?(e[t]=d,e[t+1]=p,!0):(e[t]=r,e[t+1]=c,!1)}var f3=(e,t)=>e>>t&1&&e>>t+1===0;function n0(e,t,n,o,a,i,r){let c=new Float64Array(2),d=!1;for(let p=0;p<n;p++){if(f3(r,p))continue;if(!d){fi(c,0,e[(t+p)*4+o]),d=!0;continue}let m=e[(t+p)*4+o],l=mi(c,0,m,i),f=Math.round(l*a+c[0]),s=Math.round(l*a+c[1]);if(m!==f&&(m!==s||s===f)||!ui(c,0,m,a,i))return 0}return 1}function u3(e,t,n){let o=255;for(let i=0;i<n;i++)e[(t+i)*4]<o&&(o=e[(t+i)*4]);let a=0;for(let i=0;i<n;i++)e[(t+i)*4]===o&&(a|=1<<i);return a}function m3(e,t,n,o){let{nb:a,cnt:i,pat:r,root:c}=n,d=0,p=0,m=0;for(let f=0;f<a;f++){if(o.upTo&&n.phase[f]>=o.upTo)continue;let s=i[f]=e.res(t3,8,i[f]);r[f]=e.res(o3+(s<9?s:9),0,r[f]),d=c[f*3]=e.res(n3,d,c[f*3]),p=c[f*3+1]=e.res(a3,p,c[f*3+1]),m=c[f*3+2]=e.res(r3,m,c[f*3+2])}let l=new Uint32Array(a+1);for(let f=0;f<a;f++)l[f+1]=l[f]+i[f];Xd(e,n,o,l,!0),t&&Xd(t,n,o,l,!1)}function Xd(e,t,n,o,a){let{nb:i,cnt:r,pat:c,phase:d,pos:p,hf:m,col:l}=t,f=e.enc,s=n.w,u=n.cw,y=n.cs,x=[n.step[0],n.step[2],n.step[1]],_=x.map(E=>1/E),w=new Float64Array(24),v=new Float64Array(32),g=new Float64Array(6),b=new Float64Array(3),S=[];for(let E of Object.keys(s)){let M=new Float64Array(256);s[E].forEach((T,A)=>{T&&T.forEach((H,L)=>H.forEach((O,C)=>{M[(A*4+L)*8+C]=O}))}),S[E]=M}let k=128,z=128,h=128;for(let E=0;E<i;E++){if(d[E]<ep!==a)continue;let M=o[E],T=r[E],A=c[E],H=A===0&&T===8?0:1,L=S[A],O=u[A],C=e.res(s3+(T<9?T:9),3,f?u3(m,M,T):0),D=e.res(i3+H,5,f?n0(p,M,T,0,x[0],_[0],C)|n0(p,M,T,1,x[1],_[1],C)<<1|n0(p,M,T,2,x[2],_[2],C)<<2:0),I=0,W=0,R=0,B=!1;for(let $=0;$<T;$++){let V=(M+$)*4,te=C>>$&1,ne=te&&C>>$+1===0,ee=Yd+(H*8+($<7?$:7))*8;if(ne)p[V]=e.res(ee+6,-I,p[V]),p[V+2]=e.res(ee+6,-R,p[V+2]),p[V+1]=e.res(ee+6,-W,p[V+1]);else{if($===0)b[0]=0,b[1]=0,b[2]=0;else if(L){let se=w[0],ve=w[1],Q=w[2],J=$*32;for(let U=1;U<$;U++){let F=v[U*4],Y=v[U*4+1],fe=v[U*4+2],me=L[J+U-1],ce=L[J+8+U-1];se+=me*F-ce*fe,Q+=me*fe+ce*F,ve+=L[J+16+U-1]*Y+L[J+24+U-1]*v[U*4+3]}b[0]=se,b[1]=ve,b[2]=Q}else b[0]=w[($-1)*3],b[1]=w[($-1)*3+1],b[2]=w[($-1)*3+2];for(let se=0;se<3;se++){let ve=V+se;if(B&&D>>se&1){let Q=x[se],J=e.res(ee+3+se,mi(g,se*2,b[se],_[se]),f?mi(g,se*2,p[ve],_[se]):0),U=J*Q+g[se*2],F=J*Q+g[se*2+1],Y=Math.round(U),fe=Math.round(F);if(Y===fe)p[ve]=Y;else{let me=(Y+.5-U)/(F-U),ce=me<0?0:me>=1?7:Math.floor(me*8);p[ve]=Y+e.res(Jd+ce,0,p[ve]-Y)}}else p[ve]=e.res(ee+se,Math.round(b[se]),p[ve])}}let Z=p[V],re=p[V+1],ue=p[V+2];if(w[$*3]=Z,w[$*3+1]=re,w[$*3+2]=ue,$){let se=Z-w[0],ve=ue-w[2];v[$*4]=se,v[$*4+1]=re-w[1],v[$*4+2]=ve,v[$*4+3]=Math.sqrt(se*se+ve*ve)}te&&(I+=Z,W+=re,R+=ue),!ne&&(B?(D&1&&ui(g,0,Z,x[0],_[0]),D&2&&ui(g,2,re,x[1],_[1]),D&4&&ui(g,4,ue,x[2],_[2])):(fi(g,0,Z),fi(g,2,re),fi(g,4,ue),B=!0))}let q=-1;for(let $=0;$<T;$++){let V=(M+$)*4,te=C>>$&1,ne=Qd+(H*8+($<7?$:7))*4,ee;if(te&&q>=0)ee=e.res(ne,q,m[V]);else{let Z=-1,re=-1;for(let se=$-1;se>=0;se--){let ve=m[(M+se)*4];if(ve>0&&ve<255){Z=se;break}re<0&&(re=se)}let ue=Z>=0?1:2;if(Z<0&&(Z=re),Z>=0){let se=Math.round(m[(M+Z)*4]+l3*(w[$*3+1]-w[Z*3+1]));se=se<0?0:se>255?255:se,ee=e.res(ne+ue,se,m[V])}else ee=e.res(ne+3,0,m[V])}m[V]=ee,te&&q<0&&(q=ee)}let G=M*4;for(let $=0;$<T;$++){let V=(M+$)*4,te=H*8+($<7?$:7),ne=Zd+te*3,ee=O&&O[$],Z,re,ue;if($===0)Z=z,re=k,ue=h;else if(ee){let F=l[G],Y=l[G+1],fe=l[G+2],me=ee[0],ce=ee[1],K=ee[2];re=F+me[$-1],Z=Y+ce[$-1],ue=fe+K[$-1];for(let oe=1;oe<$;oe++){let ie=G+oe*4;re+=me[oe-1]*(l[ie]-F),Z+=ce[oe-1]*(l[ie+1]-Y),ue+=K[oe-1]*(l[ie+2]-fe)}}else re=l[V-4],Z=l[V-3],ue=l[V-2];let se=e.res(ne+1,Math.round(Z),l[V+1]),ve=se-Z,Q=y[te],J=e.res(ne,Math.round(re+Q[0]*ve),l[V]),U=e.res(ne+2,Math.round(ue+Q[1]*ve),l[V+2]);l[V]=J,l[V+1]=se,l[V+2]=U,$===0&&(k=J,z=se,h=U)}}}function tp(e){let t=0,n=()=>{let r=0,c=0,d;do d=e[t++],r+=(d&127)*2**c,c+=7;while(d&128);return r},o=new Uint32Array(jd*r0),a=new Uint8Array(jd*li),i=n();for(let r=0;r<i;r++){let c=n(),d=n(),p=0,m=0;for(let l=0;l<d;l++){p+=n();let f=n();o[c*r0+p]=f|m<<16,a.fill(p,c*li+m,c*li+m+f),m+=f}}return{fc:o,lut:a}}var di=class{constructor(t,n,o){this.enc=!1,this.fc=t.fc,this.lut=t.lut,this.buf=n,this.p=4,this.x=(n[0]|n[1]<<8|n[2]<<16|n[3]<<24)>>>0,this.bits=o,this.bp=0,this.acc=0,this.nacc=0}raw(t){for(;this.nacc<t;)this.acc|=(this.bits[this.bp++]|0)<<this.nacc,this.nacc+=8;let n=this.acc&(1<<t)-1;return this.acc>>>=t,this.nacc-=t,n}res(t,n){let o=this.x,a=o&li-1,i=this.lut[t<<a0|a],r=this.fc[t*r0+i];if(o=(r&65535)*(o>>>a0)+a-(r>>>16),o<$d){let p=this.buf;do o=(o<<8|p[this.p++])>>>0;while(o<$d)}if(this.x=o,i<ci)return n+Kd(i);let c=i-ci,d=c>>2;return n+Kd(((4|c&3)<<d|this.raw(d))+ci-4)}};function op(e){let t=e instanceof Uint8Array?e:new Uint8Array(e),n=new DataView(t.buffer,t.byteOffset,t.byteLength);if(n.getUint32(0,!0)!==e3)throw new Error("meadow codec: not a packed meadow (or an older one)");let o=n.getUint32(4,!0),a=JSON.parse(new TextDecoder().decode(t.subarray(8,8+o)));return a.body=8+o,a}function d3(e,t){return{nb:e,nv:t,cnt:new Uint8Array(e),pat:new Uint8Array(e),root:new Int16Array(e*3),phase:new Uint16Array(e),pos:new Int16Array(t*4),hf:new Uint8Array(t*4),col:new Uint8Array(t*4)}}function np(e,t,n,o,a,i=!1){let r=d3(n.nb,n.nv);for(let c=0;c<n.nb;c++)r.phase[c]=c3(n.b0+c);return m3(new di(e,o.rans,o.bits),a?new di(e,a.rans,a.bits):null,r,t),i&&!a&&Vd(r,ep,n.b0,i===!0?65536:i),p3(r)}var ap={position:[4,2,"v"],height:[4,1,"v"],color:[4,1,"v"],root:[4,2,"b"],phase:[2,2,"b"],count:[4,1,"b"],pattern:[4,1,"b"]};function p3(e){let{nb:t}=e,n=new Int16Array(t*4),o=new Uint16Array(t*2),a=new Uint8Array(t*4),i=new Uint8Array(t*4);for(let r=0;r<t;r++)n[r*4]=e.root[r*3],n[r*4+1]=e.root[r*3+1],n[r*4+2]=e.root[r*3+2],o[r*2]=e.phase[r],a[r*4]=e.cnt[r],i[r*4]=e.pat[r];return{position:e.pos.buffer,height:e.hf.buffer,color:e.col.buffer,root:n.buffer,phase:o.buffer,count:a.buffer,pattern:i.buffer}}function i0(e,t,n,o){let a=t instanceof Uint8Array?t:new Uint8Array(t),i=e.body+e.tablesLength+o.a,r={rans:a.subarray(i,i+o.aRans),bits:a.subarray(i+o.aRans,i+o.aRans+o.aBits)},c=null;if(n){let d=n instanceof Uint8Array?n:new Uint8Array(n);c={rans:d.subarray(o.b,o.b+o.bRans),bits:d.subarray(o.b+o.bRans,o.b+o.bRans+o.bBits)}}return{a:r,b:c}}function l0(e,t){return(t instanceof Uint8Array?t:new Uint8Array(t)).subarray(e.body,e.body+e.tablesLength)}async function rp({o:e,mat:t,name:n,table:o,meshes:a,homeInverse:i,groundY:r,ground:c,footprint:d,half:p,maxWidth:m,knobs:l,rootQuant:f,windify:s,breathe:u,expanded:y}){let x=e.geometry,_=o.geometry||o.children[0]?.geometry,w=x.userData||{};wt({type:"stage",stage:"expanding"});let v=w.patterns||[],g={root:_.attributes.position,col:_.attributes.color||null,ph:_.attributes._phase,cnt:_.attributes._count,pat:_.attributes._pattern},b=!!x.attributes.color,S=g.root.count,k=x.attributes.position.count,z=performance.now();o.updateWorldMatrix(!0,!1);let h=(o.geometry?o:o.children[0]).matrixWorld,E=new X,M=Uint16Array.from({length:S},(K,oe)=>g.pat.getX(oe)),T=v.map(K=>K.join()===Hs),A=v.map(K=>K.length/3),H=v.map(K=>K.join()===Hs?t1:K),L=Kf(x,e.scale,i,c,d),O=p,{fileStart:C,bph:D,capacity:I}=await Gd(g.cnt,g.ph,O,u),W=new Int16Array(I*4),R=b?null:new Uint8Array(I*3),B=new Uint16Array(I),q=0,G=v.map(K=>Pd(Math.max(...K)+1,K,Hs)),$=[],V=[],te=new Uint32Array(S+1),ne=new Float32Array(S*3);for(let K=0;K<S;K++){(K&16383)===0&&K&&await u({type:"stage",stage:"expanding",frac:.6*K/S});let oe=Math.round(g.root.getX(K)*32767),ie=Math.round(g.root.getY(K)*32767),Ee=Math.round(g.root.getZ(K)*32767);E.set(oe,ie,Ee).divideScalar(32767).applyMatrix4(h),ne[K*3]=E.x,ne[K*3+1]=E.y,ne[K*3+2]=E.z;let ye=C[K+1]-C[K],Re=D[K];if(te[K]=q,D[K]=Re===65535?0:Re,O&&D[K]>=pi)continue;let Te=L(E.x,E.y,E.z,C[K],ye,D[K]/65535),Le=Te?ye:O?0:ye&1;if(!Le)continue;let Me=Te?jf(E.x,E.y,E.z,i,r,x.attributes.position,C[K],e.scale):0;Te&&!G[M[K]]&&(Me-=Cd(x.attributes.position,C[K],ye,E.y+Me-r(E.x,E.z),e.scale.y)),Te&&G[M[K]]&&($.push(q),V.push(ye),Od(x.attributes.position,C[K],ye,E.y,r(E.x,E.z),e.scale)),Te&&(Me-=Fd(x.attributes.position,C[K],ye,E.y+Me-r(E.x,E.z),e.scale.y));let Be=ie+Math.round(Me*(32767/h.elements[5])),lt=Nd(Te,ye===8&&T[M[K]]);for(let Qe=0;Qe<Le;Qe++){let rt=(q+Qe)*4;W[rt]=oe,W[rt+1]=Be,W[rt+2]=Ee,W[rt+3]=lt,B[q+Qe]=Re}if(R){let Qe=Math.round(g.col.getX(K)*255),rt=Math.round(g.col.getY(K)*255),zo=Math.round(g.col.getZ(K)*255);for(let Ft=0;Ft<Le;Ft++)R[(q+Ft)*3]=Qe,R[(q+Ft)*3+1]=rt,R[(q+Ft)*3+2]=zo}q+=Le}te[S]=q,C[S]!==k&&console.warn("meadow repack: vertex count mismatch",C[S],k);let ee=K=>te[K+1]>te[K]&&W[te[K]*4+3]!==0;{let K=new X,oe=new xt,ie=new X;h.decompose(K,oe,ie),Math.abs(oe.w)<.9999&&console.warn("meadow repack: the table node is rotated; roots will be off"),f.c.value.copy(K),f.h.value.copy(ie)}x.attributes._height&&!x.attributes._height4&&(x.setAttribute("_height4",x.attributes._height),x.deleteAttribute("_height"));let Z={},re=K=>{let oe=K.isInterleavedBufferAttribute?K.data.array:K.array,ie=K.itemSize,Ee=K.isInterleavedBufferAttribute?K.data.stride:ie,ye=K.isInterleavedBufferAttribute?K.offset:0,Re=new oe.constructor(q*ie);for(let Te=0;Te<S;Te++){let Le=te[Te+1]-te[Te];if(!Le)continue;let Me=te[Te]*ie,Be=C[Te]*Ee+ye;for(let lt=0;lt<Le;lt++,Me+=ie,Be+=Ee)for(let Qe=0;Qe<ie;Qe++)Re[Me+Qe]=oe[Be+Qe]}return new be(Re,ie,K.normalized)},ue=await Ud(x.attributes,te,C,u,!O);if(ue){Z.position=ue.position,Id(ue.position.array,$,V);for(let K=0;K<S;K+=32768)qd(ue.position.array,W,te[K],te[Math.min(S,K+32768)]),await u()}else for(let[K,oe]of Object.entries(x.attributes))Z[K]=q<k?re(oe):oe;O&&await u(),Z._root3q=new be(W.subarray(0,q*4),4,!0),Z._phase=new be(B.subarray(0,q),1,!0),R&&(Z.color=new be(R.subarray(0,q*3),3,!0));let se=(K,oe,ie)=>K.isInterleavedBufferAttribute?new fr(K.data,K.itemSize,K.offset+oe*K.data.stride,K.normalized):new be(K.array.subarray(oe*K.itemSize,ie*K.itemSize),K.itemSize,K.normalized),ve=_.userData||{},Q=Hd(Z,te,e.scale,h,m,l),J=ve.bladeChunks&&ve.bladeChunks.length?ve.bladeChunks:[{bladeStart:0,bladeCount:S}],U=(K,oe)=>E.set(K[oe],K[oe+1],K[oe+2]).divideScalar(32767).applyMatrix4(h).toArray().map(Math.fround),F=(K,oe,ie)=>{if(!K.runs)return Y(oe,ie);let Ee=Math.ceil(K.bladeCount/4),ye=K.runs.slice(Math.floor((oe-K.bladeStart)/Ee),Math.ceil((ie-K.bladeStart)/Ee)),Re=ye.map(Le=>U(Le,0)),Te=ye.map(Le=>U(Le,3));return{min:[0,1,2].map(Le=>Math.min(...Re.map(Me=>Me[Le]))),max:[0,1,2].map(Le=>Math.max(...Te.map(Me=>Me[Le])))}};function Y(K,oe){let ie=1/0,Ee=1/0,ye=1/0,Re=-1/0,Te=-1/0,Le=-1/0;for(let Me=K*3;Me<oe*3;Me+=3){let Be=ne[Me],lt=ne[Me+1],Qe=ne[Me+2];ie=Math.min(ie,Be),Ee=Math.min(Ee,lt),ye=Math.min(ye,Qe),Re=Math.max(Re,Be),Te=Math.max(Te,lt),Le=Math.max(Le,Qe)}return{min:[ie,Ee,ye],max:[Re,Te,Le]}}let fe=[];for(let K=0;K<J.length;K++){let oe=J[K],ie=oe.bladeStart+oe.bladeCount,{min:Ee,max:ye}=F(oe,oe.bladeStart,ie),Re=oe.max?[0,1,2].map(Be=>Math.max(oe.max[Be]-ye[Be],Ee[Be]-oe.min[Be],0)):[1,1,1],Te=Math.ceil(oe.bladeCount/4),Le=O?te:C,Me=oe.bladeStart;for(;Me<ie;){let Be=Me,lt=0;for(;Be<ie&&Be-Me<Te;){let Ge=Le[Be+1]-Le[Be];if(lt+Ge>65535)break;lt+=Ge,Be++}Be===Me&&(Be=Me+1);let Qe=1048576,rt=Q(Me,Be),{tileOf:zo}=rt,Ft=new Float64Array(Be-Me),Qt=0,Lt=0,fa=0;for(let Ge=Me;Ge<Be;Ge++)ee(Ge)&&(Ft[Qt++]=(zo[Ge-Me]*65536+D[Ge])*Qe+(Ge-Me),Lt+=A[M[Ge]]||0,fa+=H[M[Ge]]?.length||0);Ft.subarray(0,Qt).sort();let Go=new Uint16Array(Lt*3+fa),To=new Float32Array(Qt),Uo=new Uint32Array(Qt),Ro=new Uint32Array(Qt),ua=Lt*3,pn=te[Me],Zr=te[Be],ma=0,Jr=0,hn=ua;rt.first=new Uint32Array(rt.groups[0].length+1).fill(Qt),delete rt.tileOf;for(let Ge=0;Ge<Qt;Ge++){let vn=Me+Ft[Ge]%Qe,ts=D[vn];for(;Jr<=zo[vn-Me];)rt.first[Jr++]=Ge;let os=v[M[vn]],ns=te[vn]-pn;for(let N=0;N<os.length;N++)Go[ma++]=ns+os[N];To[Ge]=Math.fround(ts/65535),Uo[Ge]=ma;let as=H[M[vn]];for(let N=0;N<as.length;N++)Go[hn++]=ns+as[N];Ro[Ge]=hn}let{min:es,max:ir}=F(oe,Me,Be);for(let Ge=0;Ge<3;Ge++)es[Ge]-=Re[Ge],ir[Ge]+=Re[Ge];fe.push({vA:pn,vB:Zr,index:Go,min:es,max:ir,lodR1:To,lodEnd:Uo,slimEnd:Ro,whole:ua,cells:rt}),Me=Be}await u({type:"stage",stage:"expanding",frac:.6+.4*(K+1)/J.length})}o.removeFromParent(),_.dispose(),y(),console.info(`meadow repack: ${S} blades, ${q+" of "+k+(O?" verts (phone: half the blades)":" verts")}, ${v.length} patterns, ${fe.length} sub-chunks (uint16) expanded in ${(performance.now()-z).toFixed(0)} ms`),e.updateWorldMatrix(!0,!1);let me=new X;e.matrixWorld.decompose(new X,new xt,me),t.vertexColors=!0,t.needsUpdate=!0,s(t,"blade",!0,me.toArray(),!0,!0,!0);let ce=[];fe.forEach((K,oe)=>{let ie=new je;for(let[Re,Te]of Object.entries(Z))ie.setAttribute(Re,se(Te,K.vA,K.vB));ue&&ue.paint(ie,K.vA,K.vB),ie.setIndex(new be(K.index,1)),K.index=null;let Ee=new Ke;Ee.min.set(...K.min).divide(e.scale),Ee.max.set(...K.max).divide(e.scale),ie.boundingBox=Ee,ie.boundingSphere=Ee.getBoundingSphere(new po),ie.userData=x.userData;let ye;oe===0?(ye=e,e.geometry=ie):(ye=new He(ie,e.material),ye.name=e.name+"_c"+oe,ye.userData=e.userData,ye.castShadow=e.castShadow,ye.receiveShadow=e.receiveShadow,e.parent.add(ye),ye.position.copy(e.position),ye.quaternion.copy(e.quaternion),ye.scale.copy(e.scale),a.push(ye)),ce.push(ye),Yo.push({mesh:ye,c:K})}),x.dispose(),console.info(`blades: ${ce.length} frustum-culled sub-chunks`),e.userData.keepPainted=!0,e.userData.shadowRole={material:n,cast:!1,receive:!0,response:"meadow"}}var Wr=-3.52,sp=.812,hi=.28,h3=.015,{abs:v3,floor:ip,max:x3,min:lp,round:cp}=Math;function g3(e){let t=Mt.x[0]+.12,n=Mt.x[1]-.12,o=lp(Wr-Mt.z[0],Mt.z[1]-Wr)-.12,a=cp((n-t)/hi),i=cp((o-.06)/hi),r=new X,c=[],d=[],p=[0,1].map(()=>new Float32Array((a+1)*(i+1)).fill(1/0));for(let[m,l]of e)for(let f=0;f<m.count;f++){r.fromBufferAttribute(m,f).applyMatrix4(l);let s=v3(r.z-Wr),u=ip((r.x-t)/hi),y=ip((s-.06)/hi),x=r.y+sp*s,_=p[r.z>Wr?1:0];for(let w of[u,u+1])for(let v of[y,y+1])w>=0&&w<=a&&v>=0&&v<=i&&(_[v*(a+1)+w]=lp(_[v*(a+1)+w],x))}return p.forEach((m,l)=>{let f=c.length/3,s=0;for(let u of m)u<1/0&&(s=x3(s,u));if(s)for(let u=0;u<=i;u++)for(let y=0;y<=a;y++){let x=m[u*(a+1)+y],_=.06+(o-.06)*u/i;if(c.push(t+(n-t)*y/a,(x<1/0?x:s-.25)-sp*_-h3,Wr+(l?_:-_)),y&&u){let w=f+u*(a+1)+y;d.push(w,w-1,w-a-1,w-1,w-a-2,w-a-1)}}}),{pos:c,index:d}}function fp(e,t,n){let o=new ze().copy(n.matrixWorld).invert(),a=[];e.traverse(p=>{let m=p.material?.name,l=p.isMesh&&p.geometry.attributes.position;l&&(m===t.materials.roofPaint1||m===t.materials.roofPaint2)&&(l.array||l.data?.array)&&(p.updateWorldMatrix(!0,!1),a.push([l,o.clone().multiply(p.matrixWorld)]))});let{pos:i,index:r}=g3(a);if(!r.length)return null;let c=new je;c.setAttribute("position",new dt(i,3)),c.setAttribute("normal",new dt(i.map((p,m)=>m%3===1?1:0),3)),c.setIndex(r);let d=new He(c,new so({color:3809557,side:Xe}));return d.name="The boards under the tiles",d.userData.houseWarp=d.userData.keepPainted=!0,n.add(d),d}var w3=({planes:e},{min:t,max:n})=>!!e&&e.every(({normal:{x:o,y:a,z:i},constant:r})=>o*(o>0?t.x:n.x)+a*(a>0?t.y:n.y)+i*(i>0?t.z:n.z)+r>=1e-6),c0=128,pp=2400,up=2;function y3(e,t=pp){let n=e.geometry,o=n?.attributes.position,a=e.material;return!!(e.isMesh&&!e.isSkinnedMesh&&!e.isInstancedMesh&&!e.isBatchedMesh&&!n.isInstancedBufferGeometry&&e.frustumCulled&&!Array.isArray(a)&&!n.groups.length&&!n.morphAttributes.position&&!n.userData.dynamic&&!e.userData.dynamic&&o&&!o.isGLBufferAttribute&&(o.isInterleavedBufferAttribute?o.data.array:o.array)&&(!n.index||n.index.array)&&(n.index?n.index.count:o.count)>=t*3)}var b3=new ze;function mp(e,t,n,o=e.geometry.attributes.position,a=null){let i=(a?b3.multiplyMatrices(a,e.matrixWorld):e.matrixWorld).elements,r=t?t.length:o.count,c=o.isInterleavedBufferAttribute?o.data.array:o.array,d=o.isInterleavedBufferAttribute?o.data.stride:o.itemSize,p=o.offset||0,m=o.normalized?c instanceof Int16Array?1/32767:c instanceof Uint16Array?1/65535:c instanceof Int8Array?1/127:1/255:1,l=[];for(let f=0;f<r;f+=c0*3){let s=new Ke,{min:u,max:y}=s;for(let x=f,_=Math.min(r,f+c0*3);x<_;x++){let w=(t?t[x]:x)*d+p,v=c[w]*m,g=c[w+1]*m,b=c[w+2]*m,S=i[0]*v+i[4]*g+i[8]*b+i[12],k=i[1]*v+i[5]*g+i[9]*b+i[13],z=i[2]*v+i[6]*g+i[10]*b+i[14];S<u.x&&(u.x=S),S>y.x&&(y.x=S),k<u.y&&(u.y=k),k>y.y&&(y.y=k),z<u.z&&(u.z=z),z>y.z&&(y.z=z)}l.push(s.expandByScalar(n))}return l}function hp(){let e=[],t=new WeakSet,n=[],o={};function a(l,f=.02,s=!1){if(t.has(l)||!y3(l,s||l.userData.houseWarp?1:pp))return null;t.add(l),l.updateWorldMatrix(!0,!1);let u=l.geometry,y=new Map,x=l.matrixWorld.clone(),_=s?.isMatrix4?n.find(v=>v.equals(s))||n[n.push(s.clone())-1]:null;for(let v of new Set([u.index,l.userData.lod?.near,l.userData.lod?.far,...(l.userData.lod?.fine||[]).map(g=>g.index)])){if(v===void 0||v&&!v.array)continue;let g=mp(l,v?v.array:null,f,void 0,_),b=new Ke;for(let S of g)b.union(S),_&&(S.room=!0,S.slack=Math.max(0,f-.02));y.set(v||o,{boxes:g,all:b,bytes:v?v.array.BYTES_PER_ELEMENT:1,count:v?v.count:u.attributes.position.count})}let w={mesh:l,g:u,at:x,levels:y,runs:[],stray:f,indoors:!!s,frame:_,house:!!l.userData.houseWarp,own:l.onBeforeRender!==ga.prototype.onBeforeRender&&!l.userData.early,most:Math.max(...[...y.values()].map(v=>v.boxes.length))};return e.push(w),w}function i(l,f=null){let s=e.find(_=>_.mesh===l),u=l.userData.lod,y=l.geometry.attributes.position;if(!s||!u||!s.at.equals(l.matrixWorld))return;let x=f?{array:f,itemSize:3,count:f.length/3}:y;if(x.isInterleavedBufferAttribute?x.data.array:x.array){for(let _ of[u.near,u.far,...(u.fine||[]).map(w=>w.index)])if(_?.array&&!s.levels.has(_)){let w=mp(l,_.array,s.stray,x,s.frame),v=new Ke;for(let g of w)v.union(g),s.frame&&(g.room=!0,g.slack=Math.max(0,s.stray-.02));s.levels.set(_,{boxes:w,all:v,bytes:_.array.BYTES_PER_ELEMENT,count:_.count}),w.length>s.most&&(s.most=w.length,s.runs.length=0)}}}function r(l,f,{whole:s,ranges:u,boxes:y,levels:x},_){let w=e.find(b=>b.mesh===l);if(!w||!w.frame||w.own||!w.levels.has(l.geometry.index))return!1;let v=[],g=new Ke;for(let b=0;b<y.length;b+=6){let S=new Ke;S.min.fromArray(y,b),S.max.fromArray(y,b+3),S.expandByScalar(w.stray),S.room=!0,S.slack=Math.max(0,w.stray-.02),v.push(S),g.union(S)}return w.levels.set(f,{boxes:v,all:g,bytes:f.array.BYTES_PER_ELEMENT,count:s,ranges:u,levels:x,errors:_}),v.length>w.most&&(w.most=v.length,w.runs.length=0),l.geometry.setIndex(f),l.geometry.setDrawRange(0,s),!0}let c={starts:new Int32Array(1),counts:new Int32Array(1),count:0,drawn:0};function d(l,f,s,u,y=null,x=0){let{mesh:_,g:w,at:v}=l,g=_.geometry===w?l.levels.get(w.index||o):null;if(!g||!_.frustumCulled||!v.equals(_.matrixWorld))return null;let{count:b}=g,S=l.runs[f]||={starts:new Int32Array(l.most),counts:new Int32Array(l.most),count:0,drawn:0},k=Math.max(0,w.drawRange.start),z=Math.min(b,k+w.drawRange.count),h=y?y.grain:0;return x&&S.sight===x&&S.level===g&&S.block===u&&S.grain===h&&S.from===k&&S.upto===z?S.said:(S.sight=x,S.level=g,S.block=u,S.grain=h,S.from=k,S.upto=z,S.said=p(l,g,S,s,u,y,k,z))}function p(l,f,s,u,y,x,_,w){let{boxes:v,bytes:g}=f;if(s.count=s.drawn=0,!u.intersectsBox(f.all))return s;let b=w3(u,f.all);if(y?.apart?.(f.all)&&(y=null),l.own)return v.some(E=>(b||u.intersectsBox(E))&&!(y&&y.hides(E)))?null:c;if(f.ranges){let{ranges:E,levels:M,errors:T}=f,A=0,H=-1;for(let L=0;L<v.length;L++){let O=v[L];if(!(b||u.intersectsBox(O))||y&&y.hides(O))continue;let C=0;if(x){let W=Math.max(O.min.x-x.x,0,x.x-O.max.x),R=Math.max(O.min.y-x.y,0,x.y-O.max.y),B=Math.max(O.min.z-x.z,0,x.z-O.max.z),q=Math.sqrt(W*W+R*R+B*B)*x.grain;for(;C<T.length&&T[C]<=q;)C++}let D=E[(L*M+C)*2],I=E[(L*M+C)*2+1];I&&(D===H?s.counts[A-1]+=I:(s.starts[A]=D*g,s.counts[A++]=I),H=D+I,s.drawn+=I)}return s.count=A,s}let S=c0*3,k=0,z=-up-2,h=0;for(let E=Math.floor(_/S),M=Math.min(v.length,Math.ceil(w/S));E<M;E++){if(!(b||u.intersectsBox(v[E]))||y&&y.hides(v[E]))continue;let T=Math.max(_,E*S),A=Math.min(w,(E+1)*S);k&&E-z<=up+1?s.counts[k-1]+=A-h:(s.starts[k]=T*g,s.counts[k++]=A-T),z=E,h=A}s.count=k;for(let E=0;E<k;E++)s.drawn+=s.counts[E];return s}return{add:a,boxesNow:l=>e.find(s=>s.mesh===l&&!s.frame)?.levels.get(l.geometry.index||o)?.boxes||null,has:l=>e.some(f=>f.mesh===l),levelsOf:i,graded:r,pass:d,bodies:e}}var dp={path_shale:.3,"The log store":.05,"The garden tools":.05,"The boat gear":.05,path_grass:1,wall_grass:1,front_border:1};function Nr(e,t){if(!e.isMesh)return 0;if(e.name.startsWith("seedheads_")||e.name.startsWith("reedbed_"))return 1;if(dp[e.name])return dp[e.name];let n=e.material?.name||"";return e.userData.houseWarp?.22:n===t.materials.pier||n==="WEB_island_mat"?.15:e.name.includes(t.substrings.bench)?.06:0}var{PI:Tn,abs:vp,asin:xp,atan2:gp,cos:S3,floor:wp,hypot:yp,max:Jn,min:Ya,sin:_3,tan:bp}=Math,f0=.5*Tn/180,u0=.4,E3=.3,Sp=3200,_p=-.4,Ep=.3;function Mp(e){let{N:t,x0:n,z0:o,cw:a,ch:i,h:r}=e,c=new Float32Array(t*t).fill(-9);for(let m=0;m<t-1;m++)for(let l=0;l<t-1;l++){let f=m*t+l;c[f]=Ya(r[f],r[f+1],r[f+t],r[f+t+1])}let d=n+t*a,p=o+t*i;return function(l,f){let s=l.matrixWorld.elements,u=l.projectionMatrixInverse.elements,y=s[12],x=s[13],_=s[14],w=gp(-s[10],-s[8]),v=0,g=0,b=-Tn/2,S=Tn/2;if(!(x>1))return!0;for(let T=0;T<16;T++){let A=T%4/2-1,H=[A,1,-A,-1][T>>2],L=[-1,A,1,-A][T>>2],O=u[0]*H+u[8]*1+u[12],C=u[5]*L+u[9]*1+u[13],D=s[0]*O+s[4]*C-s[8],I=s[1]*O+s[5]*C-s[9],W=s[2]*O+s[6]*C-s[10],R=xp(I/yp(D,I,W));if(vp(R)>1.35)return!0;let B=gp(W,D)-w;B>Tn&&(B-=2*Tn),B<-Tn&&(B+=2*Tn),v=Ya(v,B),g=Jn(g,B),b=Jn(b,R),S=Ya(S,R)}if(vp(xp(-s[9]))>1.2||g-v>Tn)return!0;if(S=Jn(S-.06,-1.5),b+=.06,v-=f0,g+=f0,S>=0)return!1;let k=Jn(0,(x-Ep)/bp(-S)-u0),z=b<-.002?Ya(Sp,(x-_p)/bp(-b)):Sp,h=-1,E=0,M=0;for(let T=w+v;;T+=f0){let A=S3(T),H=_3(T),L=k;for(;L<z;L+=u0){let C=y+A*L,D=_+H*L;if(C<n||D<o||C>=d||D>=p||!(c[Jn(0,wp((D-o)/i-.5))*t+Jn(0,wp((C-n)/a-.5))]>E3))break}let O=L<z?Jn(.1,L-u0):z;if(h>=0&&(O<z||h<z)){if(!f)return!0;let C=Ya(O,h);for(let D of[_p,Ep])for(let I of[C,z])for(let[W,R]of[[A,H],[E,M]]){if(!f.through(y+W*I,D,_+R*I))return!0;let B=Ya(1,2*l.near/yp(I,D-x));if(f.through(y+W*I*B,x+(D-x)*B,_+R*I*B))return!0}}if(h=O,E=A,M=H,T>w+g)return!1}}}var{abs:vi,atan2:xi,ceil:kp,cos:m0,floor:Pr,max:Or,min:M3,PI:d0,sin:p0,sqrt:zp}=Math,gi=(e,t)=>zp(e*e+t*t),no=300,Qa=.5,k3=84,Rn=kp(k3/Qa),z3=.06,T3=.1,h0=.06,R3=.2,L3=0;function Tp(e,t=.02){let{N:n,x0:o,z0:a,cw:i,ch:r,h:c}=e,d=new Float32Array(no*Rn),p=new Float32Array(no),m=NaN,l=0,f=0,s=0,u=2*d0/no,y=0,x=!0,_=0,w=new Float64Array(n*n).fill(-9);for(let M=0;M<n-1;M++)for(let T=0;T<n-1;T++){let A=M*n+T;w[A]=M3(c[A],c[A+1],c[A+n],c[A+n+1])}let v=new Float64Array(Rn),g=new Float64Array(Rn),b=new Int32Array(no);function S(M){b[M]=_;let T=n-1,A=t+z3,H=m0(s+M*u),L=p0(s+M*u),O=-1/0,C=x,D=0;for(let I=0,W=M*Rn;I<Rn;I++,W++){let R=v[I],B=Pr((m+H*R-o)/i-.5),q=Pr((f+L*R-a)/r-.5),G=B<0||q<0||B>=T||q>=T?-9:w[q*n+B];if(G<A)O=-1/0,C=!1;else{let $=(G-T3-l)/g[I];$>O&&(O=$),C&&(D=g[I])}d[W]=O}p[M]=D}function k(M){if(!(M.y<t-.2))return!1;if(vi(M.x-m)+vi(M.y-l)+vi(M.z-f)<h0)return!0;m=M.x,l=M.y,f=M.z,_=++L3;let T=o+n*i,A=a+n*r;if(y=Pr(gi(Or(o-m,0,m-T),Or(a-f,0,f-A))/Qa)*Qa,x=y<4,s=-d0,u=2*d0/no,!x){let H=xi((a+A)/2-f,(o+T)/2-m),L=m0(H),O=p0(H),C=0;for(let D of[o-m,T-m])for(let I of[a-f,A-f])C=Or(C,vi(xi(L*I-O*D,L*D+O*I)));s=H-C,u=2*C/(no-1)}for(let H=0;H<Rn;H++)v[H]=y+(H+.5)*Qa,g[H]=y+(H+1)*Qa;return!0}function z(M){return M.bank>>1!==_&&(M.bank=_*2+(E(M)?1:0)),(M.bank&1)===1}let h={hides(M){return M.rim>>1!==_&&(M.rim=_*2+(E(M,R3)?1:0)),(M.rim&1)===1}};function E({min:M,max:T},A=0){let H=Or(M.x-m,0,m-T.x),L=Or(M.z-f,0,f-T.z),O=gi(H,L)-h0,C=Pr((O-y)/Qa)-2;if(C<0||C>=Rn)return!1;let D=(M.x+T.x)/2-m,I=(M.z+T.z)/2-f,W=xi(I,D),R=gi(T.x-M.x,T.z-M.z)/2,B=gi(D,I);if(B<2*R)return!1;let q=R/zp(B*B-R*R),G=B+R,$=(T.y+A-l+h0)/O,V=x?W-s:xi(p0(W-s-u*no/2),m0(W-s-u*no/2))+u*no/2,te=Pr((V-q)/u)-1,ne=kp((V+q)/u)+1;if(!x&&(te<0||ne>=no))return!1;for(let ee=te;ee<=ne;ee++){let Z=(ee%no+no)%no;if(b[Z]!==_&&S(Z),!(d[Z*Rn+C]>$)||p[Z]&&G>p[Z]-1)return!1}return!0}return{from:k,hides:z,things:h}}function A3(e,t){let n=e.index.array,o=n.length/3,a=new Float32Array(o);for(let m=0;m<o;m++)a[m]=t(n[m*3]);let i=4096,r=new Uint32Array(i+1),c=m=>Math.min(i-1,Math.max(0,m*i|0));for(let m=0;m<o;m++)r[c(a[m])+1]++;for(let m=0;m<i;m++)r[m+1]+=r[m];let d=new(e.attributes.position.count>65535?Uint32Array:Uint16Array)(n.length),p=new Float32Array(o);for(let m=0;m<o;m++){let l=r[c(a[m])]++;d[l*3]=n[m*3],d[l*3+1]=n[m*3+1],d[l*3+2]=n[m*3+2],p[l]=a[m]}return e.setIndex(new be(d,1)),p}var H3=(e,t)=>{let n=0,o=e.length;for(;n<o;){let a=n+o>>1;e[a]>t?o=a:n=a+1}return n*3},Cr=(e,t,n)=>{let o=Math.min(Math.max((n-e)/(t-e),0),1);return o*o*(3-2*o)};function Rp({keep:e=.76,mirrorKeep:t=.76,scale:n=1,mirrorScale:o=1,far:a=null}){let i={uLeafKeep:{value:e},uLeafScale:{value:n}},r=null,c=null,d=e,p=n,m=null,l=0;function f(y,x,_=!1){let w=y.geometry.index.count;if(m=_?Iu(y.geometry,x,e):null,c=m?null:A3(y.geometry,x),r=y,s(d,p),m){let v=null,g=y.geometry;y.onBeforeShadow=()=>{v={...g.drawRange},Dl(g,m,d,1,!0)},y.onAfterShadow=()=>{v&&g.setDrawRange(v.start,v.count),v=null}}console.info(`leaf cards: ${w/3} triangles sorted by seed; the main pass draws ${(y.geometry.drawRange.count/w*100).toFixed(0)} %`)}function s(y,x,_=!1){i.uLeafKeep.value=y,i.uLeafScale.value=x,m?Dl(r.geometry,m,y,l,_):r&&r.geometry.setDrawRange(0,H3(c,y))}function u(y,x=0){if(l=a?Cr(10,17,y)+Cr(18,30,y):Cr(Math.max(10,.017*x),Math.max(18,.034*x),y)+Cr(Math.max(28,.049*x),Math.max(52,.096*x),y),p=n*(1+.15*Math.min(l,1)+.33*Math.max(l-1,0)),a){let _=Cr(a.from,a.to,y);d=e+(a.keep-e)*_,p=Math.min(p,1.5)*(1+((a.scale||1)-1)*_)}return d}return{uniforms:i,attach:f,update:u,main:()=>s(d,p),mirror:()=>s(Math.min(t,d*(t/e)),a?p:o,!0),keep:e}}var Lp=!1;function ln(e,t=!0){t&&!Lp&&(Lp=!0,wt({type:"error",message:e}));let n=document.getElementById("loading");n||(n=document.createElement("div"),n.id="loading",document.body.appendChild(n)),n.style.opacity=1,n.classList.add("failed"),n.textContent=e+" ";let o=document.createElement("button");o.textContent="Try again",o.style.font="inherit",o.style.marginLeft="8px",o.addEventListener("click",()=>location.reload()),n.appendChild(o)}function Ap(){let e=document.getElementById("loading");return!!e&&e.isConnected&&e.style.opacity!=="0"}function Hp(e,t=()=>!1){addEventListener("error",()=>{Ap()&&ln("The island could not load.")}),addEventListener("unhandledrejection",()=>{Ap()&&ln("The island could not load.")}),e.domElement.addEventListener("webglcontextlost",n=>{n.preventDefault(),ln("The graphics context was lost.",!t())}),e.domElement.addEventListener("webglcontextrestored",()=>{location.reload()})}function Dp(e,t=6e3){let n=document.createElement("div");n.textContent=e,Object.assign(n.style,{position:"fixed",left:"50%",bottom:"18px",transform:"translateX(-50%)",color:"#efe9dc",font:"12px ui-monospace, Menlo, monospace",opacity:"0.85",pointerEvents:"none",textShadow:"0 1px 3px rgba(20,20,40,.7)",transition:"opacity .6s"}),document.body.appendChild(n),setTimeout(()=>{n.style.opacity="0",setTimeout(()=>n.remove(),700)},t)}function Bp(e,{phone:t,still:n,off:o,plain:a,ktx2Code:i,withTextures:r,decodeWorkers:c,room:d,letGo:p}){let m=t?2131348:2154468,l,f=!1;e.prefetch=()=>{if(f||n||!window.caches||document.hidden||navigator.connection?.saveData)return;f=!0;let s=Qf(t);t&&i().catch(()=>{}),l=caches.open("isola-world").then(async u=>{if(await u.match(s))return null;let y=await fetch(s,{priority:"low"});if(!y.ok)return null;let x=0,w=await(y.body&&typeof TransformStream=="function"?new Response(y.body.pipeThrough(new TransformStream({transform(v,g){x+=v.byteLength,e.state==="loading"&&(e.progress=Math.max(e.progress||0,.55*Math.min(x/m,1))),g.enqueue(v)}}))):y).blob();return w.size!==m?null:(u.put(s,new Response(w)).catch(()=>{}),w)}).catch(()=>null),l.then(()=>setTimeout(()=>{l=null},15e3))},e.load=async()=>{if(e.state!=="idle"||o)return;e.state="loading",e.t0=performance.now();let s=e.T={};e.progress=0;let u=l;l=null;let y,x=a;try{y=c();let _=import("./interior-NNJ45DS2.js");_.catch(()=>{}),t&&(x=await r());let{loadInterior:w}=await _;await w({...d(),approaching:u,loader:x,phone:t,marks:s,onProgress:v=>{e.T===s&&e.state==="loading"&&(e.progress=Math.max(e.progress,v))}}),e.state="ready",window.INTERIOR_READY=!0,console.info(`house: in ${Math.round(performance.now()-e.t0)} ms`),e.pending&&(Ao().show("100%",null),window.HOUSE_WALK.enter())}catch(_){e.state="failed",Ao().hide(),console.error("the house failed to load",_)}finally{e.pending&&(e.pending=!1,p()),y?.(),x!==a&&x.ktx2Loader.dispose()}}}var wi=8;function Wp({groundY:e,every:t=.2,radius:n=.7,fade:o=1.5}){let a=Array.from({length:wi},()=>new tt(0,0,-1e4,0)),i={uPart:{value:a},uPartNow:{value:0},uPartOn:{value:1},uPartBox:{value:new tt(1,1,-1,-1)}},r=-1e9,c=NaN,d=NaN,p=()=>{for(let l of a)l.set(0,0,-1e4,0);r=-1e9};function m(l,f){if(i.uPartNow.value=f,Math.hypot(l.x-c,l.z-d)>2.5&&p(),c=l.x,d=l.z,l.y-e(l.x,l.z)>2.6)a[0].w=0;else{if(f-r>t&&a[0].w>0&&Math.hypot(l.x-a[1].x,l.z-a[1].y)>.05){for(let u=wi-1;u>1;u--)a[u].copy(a[u-1]);a[1].set(l.x,l.z,f,1),r=f}a[0].set(l.x,l.z,f,1)}let s=i.uPartBox.value;s.set(1e9,1e9,-1e9,-1e9);for(let u of a)u.w>0&&f-u.z<o&&(s.x=Math.min(s.x,u.x-n),s.y=Math.min(s.y,u.y-n),s.z=Math.max(s.z,u.x+n),s.w=Math.max(s.w,u.y+n))}return{uniforms:i,update:m,clear:p,on:i.uPartOn}}var yi=(e=.7,t=1.5)=>`
uniform vec4 uPart[${wi}]; uniform float uPartNow, uPartOn; uniform vec4 uPartBox;
vec2 partPush(vec2 xz) {
  if (uPartOn < .5 || any(lessThan(xz, uPartBox.xy)) || any(greaterThan(xz, uPartBox.zw))) return vec2(0.);
  vec2 push = vec2(0.); float best = 0.;
  for (int i = 0; i < ${wi-1}; i++) {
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
`;var Np=3,zt=1,x0={desk:4,phone:4.4},Op={desk:1.45,phone:1.18},Cp=(e,t="desk")=>Math.pow(x0[t]/Math.max(e,x0[t]),Op[t]),v0=26,W3={desk:[[2.4,6],[3.8,5],[6,4],[9,4],[13,3],[18,3],[26,2]],phone:[[2.5,5],[4.4,4],[5.8,3],[7.6,3],[10.5,2],[16,2],[25,2]]},g0={desk:3600,phone:2e3},Za=32,Pp=8192,Co={desk:1600,phone:1250,near:3.2,far:7.2},N3=(e,t,n)=>Math.ceil(Math.min(t.blades,Math.ceil(g0[n]*Cp(Math.max(0,e-.12),n)))/Za),P3=(e,t)=>{let n=Math.min(1,Math.max(0,(e-.12-Co.near)/(Co.far-Co.near)));return Math.ceil(Co[t]*Math.min(1,1.6*(1-n*n*(3-2*n)))/Za)},O3=e=>W3[e].map(([t,n],o,a)=>{let i=o?a[o-1][0]:0;return{to:t,pairs:n,from:i,blades:Math.ceil(g0[e]*Cp(i,e))}});function Fp(e,t,n,o=320){let a=new Uint16Array(o*o*4),i=cr.toHalfFloat;for(let c=0,d=0;c<o;c++)for(let p=0;p<o;p++){let m=e.x+(p+.5)/o*e.z,l=e.y+(c+.5)/o*e.w,f=t(m,l);a[d++]=i(f),a[d++]=i(f>-.06?Math.max(-.5,Math.min(1,n(m,l))):-.5),a[d++]=i(Ff(m,l)[0]),a[d++]=i(If(m,l))}let r=new gn(a,o,o,va,xn);return r.magFilter=r.minFilter=Jt,r.generateMipmaps=!1,r.needsUpdate=!0,r.name="turf-map",r}var C3={x:[3.04,6.36],z:[.8,1.62]},F3={x:[.44,1.3],z:[.8,1.35]},I3=`
uniform float uMost, uReach, uPx, uFull;
uniform sampler2D uGrassTex; uniform vec2 uGrassMin, uGrassSize; uniform float uGrassLean, uGrassFlut, uWt, uWindMean; uniform vec3 uGustDir, uTurfSun;
uniform mat4 uShMatrix; attribute vec4 aSquare; varying vec3 vC; varying vec2 vEdge; varying float vAcross;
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
  gl_Position=vec4(2.,2.,2.,1.); vC=vec3(0.); vEdge=vec2(0.); vAcross=side;

  // blades in five stand loose, and the rest belong to one of the square's ${v0} tufts, which lie anywhere, over its edge too: a few broad and full, most small.
  ivec2 plot=ivec2(aSquare.xy); vec3 h=lots(ivec3(n,plot)), g=lots(ivec3(n,plot)+ivec3(0,911,377));
  int whose=int(g.x*g.x*${v0}.); vec3 tuft=lots(ivec3(whose,plot)+ivec3(5003,0,0)), t2=lots(ivec3(whose,plot)+ivec3(7001,0,0));
  vec2 heart=aSquare.xy+fract(aSquare.z*1.37+(float(whose)+1.)*vec2(.7548776662,.5698402910))+.34*(t2.xy-.5), from; float wide=mix(.135,.040,sqrt(float(whose)/${v0}.))*(.6+.8*t2.z), turn=6.2831853*g.y;
  vec2 root=aSquare.xy+fract(aSquare.z+(float(n)+1.)*vec2(.7548776662,.5698402910))+.10*(h.xy-.5);
  vec2 stand=root;
  if(g.z>.26){ stand=heart; from=wide*pow(h.x,.62)*vec2(cos(turn),sin(turn)); root=heart+from; } else { from=vec2(0.); tuft=vec3(h.y,h.z,.55*g.x+.15); }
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

  float mass=turfMass(stand,.10), draw=mix(fract(h.x*7.31+g.y*3.7),fract(tuft.y*5.31+t2.z),TUFT_SAYS);
  float day_=greenSun(stand); mass=mix(mass,1.,.82*day_);

  float kind=fract(t2.y*7.13+t2.x*3.1), fine_=step(.52,kind)*step(kind,.74), arch=step(.74,kind)*step(kind,.86)*(1.-smoothstep(.0,.004,worn)), leaf=step(.93,kind);
  if(low){ fine_=0.; arch=0.; leaf=0.; draw=.30+.22*h.x; }

  float swell=soil.b, hill=sceneTurfHill(root);
  float L=(.275+.110*h.x)*(.66+.36*tuft.z*tuft.z+.18*tuft.x)*(.70+.50*swell)*mix(.74,1.12,hill)*held*(1.-.34*over_)*smoothstep(.0,.07,soil.g)*mix(mix(.46,1.16,tuft.x*tuft.x),1.,smoothstep(.10,.42,soil.g))*mix(.94,1.,smoothstep(.05,.36,soil.r))*mix(.86,1.06,rim*(2.-rim));

  vec2 home_=vec2(.6436*root.x-.7654*(root.y+1.),.7654*root.x+.6436*(root.y+1.)); float bank_=max(${[C3,F3].map(({x:e,z:t})=>`min(min(home_.x-(${e[0].toFixed(2)}),${e[1].toFixed(2)}-home_.x),min(${t[1].toFixed(2)}-home_.y,home_.y-${(t[0]-.4).toFixed(2)}))`)});
  L*=1.-.57*smoothstep(0.,.17,bank_+.07*(t2.y-.5));
  L*=mix(.54,1.,draw)*(1.-.26*fine_+.30*arch-.52*leaf)*mix(.80,1.,mass);

  float low_=fract(g.z*41.7+h.x*3.1), long_=step(.917,fract(h.y*23.3+g.y*7.7))*(1.-fine_)*(1.-leaf)*(1.-smoothstep(0.,.004,worn));
  #ifdef EASED
  L*=mix(.52,1.,smoothstep(0.,.42,low_));
  #else
  L*=mix(.50,1.,smoothstep(0.,.34,low_));
  #endif
  L*=1.+.24*long_; L*=mix(1.,${Gf},smoothstep(.45,.9,held)*(1.-over_)*smoothstep(.36,.92,soil.g));
  if(low){ long_=0.; sink=0.; L=mix(.060,.112,h.x)*smoothstep(0.,.07,soil.g)*mix(.62,1.,min(held,1.))*rim*(2.-rim); }

  if(L<mix(mix(.045,.022,smoothstep(.55,.95,rim)),.012,smoothstep(.06,.14,soil.r)))return;


  vec4 foot_=projectionMatrix*viewMatrix*vec4(root.x,soil.r+sink,root.y,1.); float far_=2.6*L+.12; vec2 out2_=abs(foot_.xy)-foot_.w-far_*(1.+vec2(length(vec2(projectionMatrix[0][0],projectionMatrix[2][0])),length(vec2(projectionMatrix[1][1],projectionMatrix[2][1]))));
  if(max(out2_.x,out2_.y)>0.)return;

  float a=${qf.toFixed(3)}+.42*sin(.21*root.x+.13*root.y)+.30*sin(.37*root.y-.16*root.x+1.7)+COMBED*(.55*(t2.x-.5)+.95*(h.z-.5))+1.25*(gpNoise(stand*1.55+41.)-.5)+(low?1.6*(h.z-.5):.80*(t2.x-.5)+.55*(h.x-.5)); vec2 own=vec2(cos(a),sin(a)), out_=from/max(length(from),.001), way=normalize(own+.22*out_*smoothstep(.0,.05,length(from))+.001);
  float bend=.46+.42*h.y*h.y*COMBED+.22*tuft.x+.26*arch+.22*long_; bend*=low?.62:mix(.50,1.,smoothstep(.15,.45,mix(t2.y,h.z,.65)));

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
  float broad=max(.0040*(.62+.62*h.z*h.z+.26*tuft.y)*(1.-.34*fine_+.12*arch+.75*leaf)*min(inversesqrt(share),2.3),.58*uPx*d);
  float stand_=standing(stand)*(1.-smoothstep(6.,9.8,d))*seen;
  #ifdef EASED
  broad*=mix(1.,(1.+(.62+.38*(1.-smoothstep(1.8,5.5,d)))*smoothstep(.08,.22,L))*(1.-.55*smoothstep(.20,.92,t)),stand_);
  broad*=mix(mix(1.00,1.56,smoothstep(1.8,4.6,d)),2.15,smoothstep(6.,13.,d))*mix(.62,1.,smoothstep(.07,.25,L));
  #else
  broad*=1.-.25*stand_*smoothstep(.45,.95,t); broad*=mix(1.06,1.44,smoothstep(7.,17.,d)*byDay());
  #endif
  broad*=mix(look.x,2.*sqrt(max(t*(1.-t),0.)),leaf*(1.-wedge))*mix(fullOf(own_),fullOf(next_),ease_);
  broad*=mix(1.,mix(.18,1.,smoothstep(0.,.22,t)),1.-smoothstep(3.6,6.,d));
  broad*=grow*(2.-grow)*(1.+.40*over_)*mix(.38,1.,smoothstep(.03,.17,L));

  float bare=smoothstep(-.02,.05,in_)*(1.-smoothstep(.02,.36,t)); broad*=1.-.25*bare;
  broad=max(broad,.55*uPx*d*(1.-smoothstep(.75,1.,t))*smoothstep(0.,.5,grow));
  if(low)broad*=mix(1.30,2.5,TURF_THIN);
  broad*=mix(low?.60:.30,1.,smoothstep(.35,1.9,d));
  at.xz+=normalize(mix(flat_,cross_,.62))*side*broad;
  gl_Position=projectionMatrix*viewMatrix*vec4(at,1.);

  vec3 c=mix(vec3(.205,.375,.100),vec3(.330,.455,.125),.55*h.y+.45*tuft.y); c=mix(c,vec3(.52,.47,.20),step(.990,h.x)*.55*mass*mass);
  vec2 sod_=root-off_*.34*over_; c=groundPaint(sceneMeadowPigment(c,sod_),sod_); c=poolSun(c,day_);

  float light_=smoothstep(.60,.66,mix(.80,1.,mass)*draw), mid_=smoothstep(.39,.45,draw+.06*mass);
  if(low){ light_=0.; mid_=.55; } float deep=look.y, thick=smoothstep(.10,.45,held)*(1.-.75*smoothstep(.35,.95,d/uReach)), tall_=mix(smoothstep(mix(.09,.04,TURF_THIN),mix(.26,.15,TURF_THIN),L),1.,low?1.:smoothstep(3.6,6.5,d)), most=mix(.86,1.,thick)*seen*mix(mix(.20,.45,TURF_THIN),1.,tall_);
  vec3 tone=mix(mix(mix(vec3(.25,.42,.31),vec3(.76,.95,.56),mass),mix(vec3(.62,.80,.44),vec3(1.34,1.52,.80),mass),mid_),mix(vec3(1.62,1.72,.86),vec3(2.02,2.10,1.02),mass),max(light_,.8*long_*(1.-mass)))*mix(1.,mix(.62,mix(1.04,1.66,light_),mid_),day_);

  c*=mix(mix(vec3(.32,.51,.46),vec3(1.22,1.34,.88),mass)*mix(vec3(.70,.80,.82),vec3(1.),smoothstep(3.,13.,d)),mix(mix(mix(vec3(.11,.23,.27),FOOT_SUN,mass),vec3(.26,.36,.15),day_),tone,deep),most); c=mix(c,vec3(.36,.285,.125),.55*bare);
  c*=turfSecond(stand,mass)*turfAir(stand,mass);
  c+=vec3(.034,.040,.010)*light_*mass*t*t*seen;
  vEdge=vec2(step(.72,fract(h.y*5.17+h.z))*light_,.55+.45*light_)*seen*smoothstep(.12,.40,t);
  vec3 sun=normalize(uTurfSun); float through=max(0.,dot(normalize(at-cameraPosition),sun));
  c*=1.+vec3(.24,.36,.10)*(1.+day_)*through*through*through*t;
  c+=vec3(.052,.074,.004)*mass*seen*smoothstep(.30,.95,t)*(1.-smoothstep(2.5,7.,d))*(.45+.55*mid_);
  c*=1.+gust*vec3(.62,.52,.30)*(.2+.8*t);
  vec4 s=uShMatrix*vec4(at,1.); float lit=pointShade(s.xyz/s.w);
  c=campDusk(root,c);
  vC=sceneTurfSoft(c*sceneTurfLight(lit)*sceneTurfTint(lit));


  #ifdef EASED
  const float calm_=1.;
  #else
  vC*=mix(1.,mix(.70,.90,t),day_);
  float calm_=mix(.62,.70,smoothstep(8.,17.,d)*byDay());
  #endif


  if(stand_>.003){ float glow_=smoothstep(-.35,.85,dot(normalize(off+vec2(1e-4)),normalize(sun.xz))), up_=smoothstep(.62,.98,t), bank_=smoothstep(.55,.92,length((root-vec2(14.,-1.))*vec2(.0357,.0588)));
    #ifdef EASED
    vec3 ramp=mix(mix(vec3(.24,.32,.28),mix(vec3(.80,.86,.80),mix(vec3(1.12,1.14,.92),vec3(1.00,1.02,.92),bank_),glow_),smoothstep(.06,.62,t)),mix(vec3(1.40,1.42,1.24),mix(vec3(2.05,1.88,1.02),vec3(1.50,1.44,1.08),bank_),glow_)*mix(.84,1.,smoothstep(2.,4.5,d))*mix(.94,1.04,mid_),up_)*mix(mix(1.46,1.,mid_),.66,max(light_,.7*long_));
    #else

    vec3 ramp=mix(mix(vec3(.22,.30,.28),mix(vec3(.80,.85,.80),vec3(1.00,1.03,.90),glow_),smoothstep(.10,.66,t)),mix(vec3(1.32,1.36,1.20),mix(vec3(1.80,1.72,1.04),vec3(1.62,1.56,1.14),bank_),glow_),smoothstep(.56,.94,t))*mix(mix(1.08,1.,mid_),.95,max(light_,.7*long_));
    #endif
    if(low)ramp=mix(vec3(.34,.42,.36),mix(vec3(1.02,1.08,.90),vec3(1.90,1.94,1.40),TURF_THIN),smoothstep(.05,.90,t));
    vC*=mix(vec3(1.),ramp*(1.-ARCH*arch*mix(.45,1.,up_)),stand_*mix(mix(.15,.40,TURF_THIN),1.,tall_)); }
  float afar_=smoothstep(1.5,15.,d)*smoothstep(0.,.30,grow)*calm_, lot_=.7*fract(tuft.x*5.7+t2.y*3.3)+.3*h.x-.35*long_; vC*=mix(vec3(1.),mix(mix(vec3(.48,.54,.60),mix(vec3(.62,.68,.68),vec3(.34,.39,.33),day_),smoothstep(.2,.7,mass)*lit),mix(vec3(2.75,2.45,1.75),mix(vec3(1.42,1.34,1.06),vec3(1.66,1.55,1.15),day_),smoothstep(.2,.7,mass)*lit),smoothstep(.42,.60,lot_))*mix(mix(.70,.90,smoothstep(.2,.7,mass)*lit),1.30,t),afar_);

  float dusk_=atDusk(uHourAt);
  #ifdef EASED
  const float up_=.55;
  #else
  const float up_=.45;
  #endif
  if(dusk_>.003){ float loose=clamp(duskLoose(root)+.5*(tuft.y-.5),0.,1.);
    float deep_=1.-smoothstep(.05,.24,dot(vC,vec3(.2126,.7152,.0722))); vC*=1.+up_*dusk_*seen*(.25+.65*loose+deep_*(1.5+.7*loose))*smoothstep(.10,.55,t); vC=mix(vC,vec3(.45,.385,.54)*(.60+.55*h.y),dusk_*seen*max(loose,.62*deep_)*smoothstep(.30,.76,t)*step(.36,fract(h.z*9.7+g.x))*(low?0.:.84)); }
}
`,q3=`
varying vec3 vC; varying vec2 vEdge; varying float vAcross;
void main(){

  float w=max(fwidth(vAcross),1e-4), fold=smoothstep(-w,w,vAcross-.08), rim=smoothstep(-w,w,vAcross-.58);
  float lock=(1.-smoothstep(.10,.30,w))*smoothstep(.30,.52,abs(fract(vAcross*1.45+.30)-.5));
  gl_FragColor=vec4(vC*(1.-.13*vEdge.y*(1.-fold)+.42*vEdge.x*rim)*(1.-.34*lock),1.);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}
`,G3=[],bi=[],U3=(e,t)=>e.d<t.d?-1:e.d>t.d?1:0;function V3(e,t,n,o,a){for(let i=0;i<e.length;i++){let{normal:r,constant:c}=e[i];if(!(r.x*(t+(r.x>0?zt+.35:-.35))+r.y*(r.y>0?a+.35:o)+r.z*(n+(r.z>0?zt+.35:-.35))+c>0))return!1}return!0}function $3(e,t){let n=e.image.width,o=e.image.data,a=cr.fromHalfFloat,i=s=>Math.floor((t.x+(s+.5)/n*t.z)/zt),r=s=>Math.floor((t.y+(s+.5)/n*t.w)/zt),c=i(0),d=r(0),p=i(n-1)-c+1,m=r(n-1)-d+1,l=new Float64Array(p*m).fill(1/0),f=new Float64Array(p*m).fill(-1/0);for(let s=0;s<n;s++)for(let u=0;u<n;u++){let y=(s*n+u)*4,x=a(o[y]);if(a(o[y+1])<=0||x<.05)continue;let _=(i(u)-c)*m+r(s)-d;l[_]=Math.min(l[_],x),f[_]=Math.max(f[_],x)}return{a:c,c:d,w:p,h:m,low:l,high:f}}function j3(e,t,n,o,a){let{a:i,c:r,w:c,h:d,low:p,high:m}=o,l=n.at(-1).to,f=0,s=Math.max(i,Math.floor((e.x-l)/zt)),u=Math.min(i+c-1,Math.floor((e.x+l)/zt)),y=Math.max(r,Math.floor((e.z-l)/zt)),x=Math.min(r+d-1,Math.floor((e.z+l)/zt));for(let _=s;_<=u;_++)for(let w=y;w<=x;w++){let v=_*zt,g=w*zt,b=Math.max(v-e.x,0,e.x-v-zt),S=Math.max(g-e.z,0,e.z-g-zt);if(b*b+S*S>l*l*1.0001)continue;let k=(_-i)*d+w-r,z=p[k],h=m[k];if(h<z)continue;let E=Math.max(z-e.y,0,e.y-h),M=Math.sqrt(b*b+E*E+S*S);if(M>=l||t&&!V3(t,v,g,z,h))continue;let T=G3[f]||={x:.5,z:.5,d:.5,level:0},A=0;for(;A<n.length&&!(M<n[A].to);)A++;T.x=v,T.z=g,T.d=M,T.level=A,bi[f++]=T}bi.length=f,bi.sort(U3);for(let _=0;_<f;_++)a(bi[_]);return f}var K3=(e,{from:t,to:n})=>{let o=Math.max(t,.4*n),a=Math.min(1,Math.max(0,(e-o)/(.99*n-o)));return a*a*(3-2*a)};function Ip(e,t,n,o){t.uTurf.value=n;let a=O3(e),i=new On,r=new ze,c=new At,d=new ke;i.name="fine_turf";let p=new ot({side:Xe,defines:{SHADE_AT_POINTS:1,LOW_FROM:Pp,LOW_MOST:Co[e].toFixed(1),LOW_NEAR:Co.near.toFixed(1),LOW_FAR:Co.far.toFixed(1),TURF_FALL:Op[e].toFixed(3),FOOT_SUN:e==="phone"?"vec3(.27,.44,.33)":"vec3(.34,.52,.36)",DAY_REACH:e==="phone"?".55":".68",TUFT_SAYS:e==="phone"?".34":".45",ARCH:e==="phone"?".42":".12",COMBED:e==="phone"?".62":".70",...e==="phone"?{EASED:1}:{}},vertexShader:bn+Xo+bs+yi()+Ua+zm+Js+I3,fragmentShader:q3,uniforms:{...t,uMost:{value:g0[e]},uReach:{value:a.at(-1).to},uFull:{value:x0[e]},uPx:{value:.001}}});p.name="fine turf";let m=$3(n,o),l=(w,v)=>(Math.round(w/zt)-m.a)*m.h+Math.round(v/zt)-m.c,f=[...a,{from:0,to:Co.far,pairs:3,blades:Co[e]}].map((w,v)=>{let g=new qc,b=v<a.length?a[v+1]:null,S=w.pairs+(b&&b.pairs<w.pairs?10*b.pairs:0),k=[],z=[],h=Math.ceil(w.blades/Za)*Math.ceil(Math.PI*((w.to/zt+1.5)**2-Math.max(0,w.from/zt-1)**2));for(let T=0,A=0;T<Za;T++,A+=w.pairs*2)for(let H=0;H<w.pairs;H++)k.push(H,-1,S,H,1,S),H&&(z.push(A+H*2-2,A+H*2-1,A+H*2),H<w.pairs-1&&z.push(A+H*2-1,A+H*2+1,A+H*2));g.setAttribute("position",new dt(k,3)),g.setIndex(z);let E=new Nc(new Float32Array(h*4),4);E.setUsage(ls),g.setAttribute("aSquare",E),g.instanceCount=0;let M=new He(g,p);return M.name="fine_turf",M.frustumCulled=M.castShadow=M.matrixAutoUpdate=!1,M.raycast=()=>{},M.renderOrder=-1,M.layers.set(Np),i.add(M),{m:M,g,squares:E,most:h,count:0}}),s=()=>{for(let w of f)w.m.visible=w.count>0,w.g.instanceCount=w.count,w.count&&(w.squares.clearUpdateRanges(),w.squares.addUpdateRange(0,w.count*4),w.squares.needsUpdate=!0)},u=({x:w,z:v,d:g,level:b})=>{let S=f[b],k=Math.sin(w*12.9898+v*78.233)*43758.5453,z=S.squares.array,h=.99*K3(g,a[b]);for(let E=0,M=Math.min(N3(g,a[b],e),S.most-S.count);E<M;E++){let T=S.count++*4;z[T]=w,z[T+1]=v,z[T+2]=k-Math.floor(k),z[T+3]=E*Za+h}if(g<Co.far){let E=f.at(-1),M=E.squares.array;for(let T=0,A=Math.min(P3(g,e),E.most-E.count);T<A;T++){let H=E.count++*4;M[H]=w,M[H+1]=v,M[H+2]=k-Math.floor(k),M[H+3]=Pp+T*Za}}},y=new Map,x=(w,v)=>{let g=l(w,v),b=y.get(g);return b||y.set(g,b=new Ke(new X(w-.35,m.low[g]-.05,v-.35),new X(w+zt+.35,m.high[g]+.5,v+zt+.35))),b},_={group:i,levels:a,material:p,on:!0,squares:0,update(w,v){if(i.visible=_.on&&w.position.y<24,!!i.visible){w.layers.enable(Np),w.updateMatrixWorld(),c.setFromProjectionMatrix(r.multiplyMatrices(w.projectionMatrix,w.matrixWorldInverse)),v.getDrawingBufferSize(d),p.uniforms.uPx.value=2/(w.projectionMatrix.elements[5]*d.y);for(let g of f)g.count=0;_.squares=j3(w.position,c.planes,a,m,u),s()}},cut(w){if(!w||!i.visible)return;let v=NaN,g=NaN,b=!1;_.squares=0;for(let S of f){let k=S.squares.array,z=0;v=NaN;for(let h=0;h<S.count;h++){let E=h*4;(k[E]!==v||k[E+1]!==g)&&(v=k[E],g=k[E+1],b=w.hides(x(v,g)),!b&&S!==f.at(-1)&&_.squares++),!b&&(z!==h&&k.copyWithin(z*4,E,E+4),z++)}S.count=z}s()}};return _}function X3(e){let t={},n=[];for(let[o,[a,i,r]]of Object.entries(ap)){let c=a*i,d=r==="b",p=new Uint8Array((d?e.nb:e.nv)*c);n.push({name:o,dst:p,stride:c,blade:d}),t[o]=p.buffer}return{views:t,put(o,a){let i=e.segments[o];for(let{name:r,dst:c,stride:d,blade:p}of n)c.set(new Uint8Array(a[r]),(p?i.b0:i.v0)*d)}}}var qp=e=>e&&{rans:e.rans.slice(),bits:e.bits.slice()};async function Y3(e,t,{workerUrl:n,workers:o=4,twins:a=!1}={}){let i=op(e),r=i.segments,c=Math.min(r.length,o),d=X3(i),p=async()=>{let f=tp(l0(i,e));for(let[s,u]of r.entries()){await new Promise(_=>setTimeout(_,0));let{a:y,b:x}=i0(i,e,t,u);d.put(s,np(f,i.params,u,y,x,a))}return{header:i,views:d.views}};if(!n||c<1||typeof Worker>"u")return p();let m=[],l;try{await new Promise((f,s)=>{let u=0,y=0;l=Ts(15,()=>s(new Error("the workers say nothing")));let x=_=>{if(u>=r.length)return;let w=u++,{a:v,b:g}=i0(i,e,t,r[w]),b={i:w,seg:r[w],params:i.params,twins:a,a:qp(v),b:qp(g)};_.tables||(b.tables=l0(i,e).slice(),_.tables=!0),_.postMessage(b,[b.a.rans.buffer,b.a.bits.buffer,...b.b?[b.b.rans.buffer,b.b.bits.buffer]:[],...b.tables?[b.tables.buffer]:[]])};for(let _=0;_<c;_++){let w=new Worker(n,{type:"module"});w.onmessage=({data:v})=>{if(l.heard(),v.error){s(new Error("meadow worker: "+v.error));return}try{d.put(v.i,v.views)}catch(g){s(g);return}++y===r.length?f():x(w)},w.onerror=v=>s(v.error||new Error("meadow worker: "+(v.message||"failed to start"))),m.push(w),x(w)}})}catch(f){return console.warn("meadow: decoding on the main thread ("+f.message+")"),p()}finally{l?.end();for(let f of m)f.terminate()}return{header:i,views:d.views}}var Si=class{constructor(t,n){this.name=s0,this.parser=t,this.opts=n,this.decoded=null,this.ms=0}loadBufferView(t){let n=this.parser.json.bufferViews[t].extensions?.[s0];return n?(this.decoded||(this.decoded=this.parser.getDependency("buffer",n.buffer).then(o=>{let a=performance.now();return Y3(o,this.opts.rest,this.opts).then(i=>(this.ms=performance.now()-a,i))})),this.decoded.then(o=>o.views[n.stream])):null}};var Ln=e=>+(e/1048576).toFixed(1),_i="isola-visit";function Gp(e){let t=e.isInterleavedBufferAttribute?e.data:e;return t.array?t.array.BYTES_PER_ELEMENT:t.userData&&t.userData.bpe||(e.normalized?2:4)}function Q3(e){let t=new Set,n=0,o={};return e.traverse(a=>{if(!a.isMesh||!a.geometry)return;let i=a.geometry,r=0;for(let d of Object.values(i.attributes)){let p=d.isInterleavedBufferAttribute?d.data:d;t.has(p)||(t.add(p),r+=(d.isInterleavedBufferAttribute?p.stride*p.count:d.count*d.itemSize)*Gp(d))}i.index&&!t.has(i.index)&&(t.add(i.index),r+=i.index.count*Gp(i.index)),n+=r;let c=a.name.replace(/_c\d+(_c\d+)?$/,"")||a.material&&a.material.name||"?";o[c]=(o[c]||0)+r}),{bytes:n,by:o}}function Z3(e,t=[]){let n=new Set,o=0,a=[],i=r=>{if(!r||!r.isTexture||r.isRenderTargetTexture||n.has(r)||!r.image)return;n.add(r);let c=r.image,d=c.width||0,p=c.height||0;if(!d||!p)return;let m=d*p*(r.isCompressedTexture?1:4)*(r.generateMipmaps||r.isCompressedTexture&&r.mipmaps&&r.mipmaps.length>1?4/3:1);o+=m,a.push({name:r.name||(c.src||"").split("/").pop().replace(/\?.*$/,"")||"unnamed",w:d,h:p,mb:Ln(m)})};e.traverse(r=>{let c=r.material?[].concat(r.material):[];for(let d of c){for(let p of["map","alphaMap","emissiveMap","normalMap","roughnessMap"])i(d[p]);if(d.uniforms)for(let p of Object.values(d.uniforms))i(p&&p.value)}});for(let r of t)i(r);return a.sort((r,c)=>c.mb-r.mb),{bytes:o,list:a}}function Up(e){let{renderer:t,scene:n}=e,o=[],a=!1,i=null;try{let m=localStorage.getItem(_i);(m==="loading"||m==="ready")&&(i="died while "+m),localStorage.setItem(_i,"loading")}catch{}addEventListener("pagehide",()=>{try{localStorage.setItem(_i,"left")}catch{}});let r=null,c=-1e9,d=(m=!0)=>{let l=performance.now();(m||!r||l-c>1e4)&&(r={geo:Q3(n),tex:Z3(n,e.extraTextures||[])},c=l);let{geo:f,tex:s}=r,u=(e.targets?e.targets():[]).map(S=>({...S,mb:Ln(S.w*S.h*S.bpp)})),y=+u.reduce((S,k)=>S+k.mb,0).toFixed(1),x=o.slice().sort((S,k)=>S-k),_=x.length?{median:+x[x.length>>1].toFixed(1),p90:+x[Math.floor(x.length*.9)].toFixed(1),n:x.length}:null,w=performance.memory?Ln(performance.memory.usedJSHeapSize):null,v=e.load?e.load():{},g=S=>v[S]===void 0?null:Math.round(v[S]-v.t0),b=t.domElement;return{build:e.build,ua:navigator.userAgent,tier:e.tier?e.tier():null,dpr:+t.getPixelRatio().toFixed(2),canvas:[b.width,b.height],css:[innerWidth,innerHeight],geometryMB:Ln(f.bytes),geometryBy:Object.fromEntries(Object.entries(f.by).sort((S,k)=>k[1]-S[1]).slice(0,12).map(([S,k])=>[S,Ln(k)])),texturesMB:Ln(s.bytes),textures:s.list.slice(0,12),targetsMB:y,targets:u,totalMB:+(Ln(f.bytes)+Ln(s.bytes)+y+(w||0)).toFixed(0),heapMB:w,frame:_,programs:(t.info.programs||[]).length,load:{fetched:g("fetched"),parsed:g("parsed"),meadow:g("meadow"),visited:g("visited"),ready:g("ready"),meadowFetched:g("meadowFetched"),meadowReady:g("meadowReady")},ready:a,lastVisit:i}};window.STATS=()=>d(!0);let p=null;if(e.overlay){p=document.createElement("pre"),p.id="stats",p.style.cssText="position:fixed;left:calc(8px + env(safe-area-inset-left,0px));top:calc(8px + env(safe-area-inset-top,0px));z-index:50;margin:0;padding:6px 8px;font:11px/1.35 ui-monospace,Menlo,monospace;color:#f4efe3;background:rgba(20,22,36,.62);border-radius:6px;pointer-events:none;white-space:pre;",document.body.appendChild(p);let m=()=>{let l=d(!1),f=l.tier||{};p.textContent=[`${l.build}  ${f.memory?"phone tier":"desktop tier"}${f.touch?" touch":""}  dpr ${l.dpr}  ${l.canvas[0]}x${l.canvas[1]}`,`gpu  geo ${l.geometryMB} + tex ${l.texturesMB} + targets ${l.targetsMB}${l.heapMB!=null?" + heap "+l.heapMB:""} = ${l.totalMB} MB`,`frame ${l.frame?l.frame.median+" ms (p90 "+l.frame.p90+")":"-"}  programs ${l.programs}${f.applied&&f.applied.length?"  ladder "+JSON.stringify(f.applied):""}`,`load  fetch ${l.load.fetched}  parse ${l.load.parsed}  build ${l.load.visited}  ready ${l.load.ready} ms  meadow ${l.load.meadowReady} ms`,l.lastVisit?`last visit: ${l.lastVisit}`:""].filter(Boolean).join(`
`)};setInterval(m,1e3),setTimeout(m,100)}return{frame(m){m>0&&m<500&&(o.push(m),o.length>240&&o.shift())},ready(){a=!0;try{localStorage.setItem(_i,"ready")}catch{}},snapshot:d}}var J3=.7,$p=.7,jp=1.3,e5=1.5,w0=.25,t5=[2,3],o5=.1,Vp=.62,n5=4;function Kp({camera:e,grid:t,eye:n=1.8,pad:o=J3}){let a={grid:t,boxes:[],lines:[],trunk:null,eye:n,pad:o,room:1,close:!1,hold:!1};function i(x){let w=x.geometry.attributes.position;x.updateWorldMatrix(!0,!1);let v=new X,g=new Ke().setFromObject(x),b={N:112,x0:g.min.x,z0:g.min.z,cw:(g.max.x-g.min.x)/112,ch:(g.max.z-g.min.z)/112,h:new Float32Array(12544).fill(-1e9)};for(let S=0;S<w.count;S++){v.fromBufferAttribute(w,S).applyMatrix4(x.matrixWorld);let k=Math.min(111,Math.max(0,Math.floor((v.x-b.x0)/b.cw))),h=Math.min(111,Math.max(0,Math.floor((v.z-b.z0)/b.ch)))*112+k;v.y>b.h[h]&&(b.h[h]=v.y)}for(let S=0;S<6;S++){let k=b.h.slice();for(let z=0;z<112;z++)for(let h=0;h<112;h++){let E=z*112+h;if(k[E]>-1e8)continue;let M=-1e9;for(let[T,A]of[[1,0],[-1,0],[0,1],[0,-1]]){let H=h+T,L=z+A;if(H<0||L<0||H>=112||L>=112)continue;let O=k[L*112+H];O>M&&(M=O)}M>-1e8&&(b.h[E]=M)}}for(let S=0;S<12544;S++)b.h[S]<-1e8&&(b.h[S]=0);a.grid=b}function r(x,_){let w=a.grid;if(!w)return 0;let v=(x-w.x0)/w.cw-.5,g=(_-w.z0)/w.ch-.5;if(v<-1||g<-1||v>w.N||g>w.N)return 0;let b=Math.min(w.N-2,Math.max(0,Math.floor(v))),S=Math.min(w.N-2,Math.max(0,Math.floor(g))),k=Math.min(1,Math.max(0,v-b)),z=Math.min(1,Math.max(0,g-S)),h=w.h,E=w.N,M=h[S*E+b]*(1-k)+h[S*E+b+1]*k,T=h[(S+1)*E+b]*(1-k)+h[(S+1)*E+b+1]*k;return M*(1-z)+T*z}let c=new X,d=new X;function p(x,_,w){x.updateWorldMatrix(!0,!1),x.geometry.computeBoundingBox();let v=new X;x.matrixWorld.decompose(new X,new xt,v);let g=x.geometry.boundingBox.clone();g.min.x-=_/v.x,g.max.x+=_/v.x,g.min.y-=_/v.y,g.max.y+=_/v.y,g.min.z-=_/v.z,g.max.z+=_/v.z,a.boxes.push({mat:x.matrixWorld.clone(),inv:x.matrixWorld.clone().invert(),bb:g,tag:w})}function m(x,_,w=[]){x.updateWorldMatrix(!0,!1);let v=x.geometry.attributes.position,g=new X,b=[],S=0,k=0,z=-1e9;for(let C=0;C<v.count;C+=Math.max(1,Math.floor(v.count/2e3)))g.fromBufferAttribute(v,C).applyMatrix4(x.matrixWorld),b.push([g.x,g.z]),S+=g.x,k+=g.z,z=Math.max(z,g.y);S/=b.length,k/=b.length;let h=0,E=0,M=0;for(let[C,D]of b)h+=(C-S)**2,E+=(C-S)*(D-k),M+=(D-k)**2;let T=.5*Math.atan2(2*E,h-M),A=Math.cos(T),H=Math.sin(T),L=1e9,O=-1e9;for(let[C,D]of b){let I=(C-S)*A+(D-k)*H;L=Math.min(L,I),O=Math.max(O,I)}a.lines.push({ax:S+A*L,az:k+H*L,bx:S+A*O,bz:k+H*O,r:_,top:z+_,gaps:w.map(([C,D])=>(C-S)*A+(D-k)*H-L),long:O-L})}let l={r:0,slope:0,to:0};function f(x,_){let w=1e9;for(let b of x.gaps)Math.abs(b-_)<Math.abs(w)&&(w=b-_);let v=Math.abs(w),g=Math.min(1,Math.max(0,(v-o5)/Vp));return l.r=x.r*g*g*(3-2*g),l.slope=x.r*6*g*(1-g)/Vp,l.to=v>1e8||v<.02?0:Math.sign(w),l}function s(x,_){let w=x.dot(_);w<0&&x.addScaledVector(_,-w)}function u(x){let _=1e9;for(let v of a.boxes)_=Math.min(_,v.bb.clampPoint(c.copy(x).applyMatrix4(v.inv),c).applyMatrix4(v.mat).distanceTo(x));for(let v of a.lines){let g=v.bx-v.ax,b=v.bz-v.az,S=Math.min(1,Math.max(0,((x.x-v.ax)*g+(x.z-v.az)*b)/(g*g+b*b||1)));_=Math.min(_,Math.hypot(Math.max(0,Math.hypot(x.x-v.ax-S*g,x.z-v.az-S*b)-v.r),Math.max(0,x.y-v.top)))}let w=a.trunk;return w&&(_=Math.min(_,Math.hypot(Math.max(0,Math.hypot(x.x-w.x,x.z-w.z)-w.r),Math.max(0,x.y-w.top)))),_}function y(x,_=!1){let w=e.position;if(!_)for(let k of a.boxes){if(c.copy(w).applyMatrix4(k.inv),!k.bb.containsPoint(c))continue;let z=[c.x-k.bb.min.x,k.bb.max.x-c.x,1/0,k.bb.max.y-c.y,c.z-k.bb.min.z,k.bb.max.z-c.z],h=0;for(let E=1;E<6;E++)z[E]<z[h]&&(h=E);h===0?c.x=k.bb.min.x:h===1?c.x=k.bb.max.x:h===3?c.y=k.bb.max.y:h===4?c.z=k.bb.min.z:c.z=k.bb.max.z,w.copy(c.applyMatrix4(k.mat)),x&&(d.set(h===0?-1:h===1?1:0,h===3?1:0,h===4?-1:h===5?1:0).transformDirection(k.mat),s(x,d))}for(let k of a.lines){if(w.y>k.top)continue;let z=k.bx-k.ax,h=k.bz-k.az,E=z*z+h*h||1,M=Math.min(1,Math.max(0,((w.x-k.ax)*z+(w.z-k.az)*h)/E)),T=w.x-(k.ax+M*z),A=w.z-(k.az+M*h),H=Math.hypot(T,A),L=k.gaps?.length?f(k,M*k.long):(l.r=k.r,l.slope=l.to=0,l);if(H<L.r){let O=L.r/Math.max(H,1e-4);if(w.x=k.ax+M*z+T*O,w.z=k.az+M*h+A*O,x&&H>1e-4){let C=z/k.long*L.to,D=h/k.long*L.to,I=1/Math.hypot(1,L.slope),W=Math.min(0,x.x*T/H+x.z*A/H);s(x,d.set((T/H+C*L.slope)*I,0,(A/H+D*L.slope)*I)),x.x-=C*W*.8,x.z-=D*W*.8}}}let v=a.trunk;if(v&&w.y<v.top){let k=w.x-v.x,z=w.z-v.z,h=Math.hypot(k,z);if(h<v.r){let E=v.r/Math.max(h,1e-4);w.x=v.x+k*E,w.z=v.z+z*E,x&&h>1e-4&&s(x,d.set(k/h,0,z/h))}}if(_)return;let g=u(w);a.close=g<t5[a.close?1:0];let b=a.close?Math.min(e.near,w0):a.was&&!a.hold?e5:e.near;a.was=a.close,b!==e.near&&(e.near=b,e.updateProjectionMatrix());let S=Math.max(0,r(w.x,w.z))+a.eye;w.y<S?(w.y=S,x&&x.y<0&&(x.y=0)):x&&x.y<0&&(x.y=Math.max(x.y,-n5*(w.y-S)))}return{COLLIDE:a,solid:u,groundY:r,registerBox:p,registerLine:m,buildGroundGrid:i,collideCamera:y}}function a5(e,t){e?.addEventListener("animationend",n=>{n.animationName==="tip-fade"&&e.classList.add("gone")}),t?.addEventListener?.("change",()=>{t.matches&&e?.classList.remove("gone")})}var r5=[[0,1],[3,1],[5,1],[7,.8],[9,.6],[11,.4],[13,.2]],s5=[...Array(8)].map((e,t)=>[Math.cos(t*Math.PI/4),Math.sin(t*Math.PI/4)]);function i5(e,t,n){let o=0;for(let[a,i]of r5){if(i<=o)break;for(let[r,c]of s5){let d=Math.min(1,Math.max(0,(e(t+a*r,n+a*c)+.1)/.25));if(o=Math.max(o,i*d*d*(3-2*d)),!a)break}}return o}function l5(){let t=0,n=0,o=!1;return(a,i,r,c)=>{if(a)return o=!0,t=n=0,r;let d=r-i;if(o&&(o=!1,t=d>0&&d<.6?d:0,n=0,t))return r-t;if(!(t>.001))return t=0,r;let p=n+6*t,m=Math.exp(-6*c),l=(t+p*c)*m;return n=(n-6*p*c)*m,t=Math.max(0,Math.min(l,d)),r-t}}function Xp({camera:e,controls:t,canvas:n,hud:o,stickEl:a,collideCamera:i,fov0:r,touchFirst:c,onHeroKey:d,groundY:p=null,locked:m=()=>!1}){let l=o,f=0,s={on:!0,vel:new X,yaw:0,pitch:0,roll:0,lookX:0,lookY:0,drag:!1,lastX:0,lastY:0,fov0:r,push:{f:0,r:0}};function u(){let D=new X;e.getWorldDirection(D),s.pitch=Math.asin(ro.clamp(D.y,-1,1)),s.yaw=Math.atan2(-D.x,-D.z),s.roll=0,s.vel.set(0,0,0),s.lookX=s.lookY=0}let y={f:0,r:0},x=!1;function _(){document.body.classList.contains("touch")||(document.body.classList.add("touch"),x=!0,l.setAttribute("aria-label","Drag to look around. Use the stick to move."),a5(document.getElementById?.("turn"),globalThis.matchMedia?.("(orientation: landscape)")))}let w=D=>{D.pointerId===s.dragId&&(s.drag=!1,document.body.classList.remove("dragging"))};n.addEventListener("pointerdown",D=>{if(!(m()||!s.on||D.button>1)&&(D.pointerType==="touch"&&_(),!s.drag)){s.drag=!0,s.dragId=D.pointerId,s.lastX=D.clientX,s.lastY=D.clientY,document.body.classList.add("dragging");try{n.setPointerCapture(D.pointerId)}catch{}}}),addEventListener("pointermove",D=>{if(m()||!s.on||!s.drag||D.pointerId!==s.dragId)return;let I=D.pointerType==="touch"?.003:.0016,W=R=>Math.max(-150,Math.min(150,R));s.lookX-=W(D.clientX-s.lastX)*I,s.lookY-=W(D.clientY-s.lastY)*I,s.lastX=D.clientX,s.lastY=D.clientY}),addEventListener("pointerup",w),addEventListener("pointercancel",w),n.addEventListener("lostpointercapture",w),n.addEventListener("contextmenu",D=>{D.preventDefault(),s.drag&&w({pointerId:s.dragId})});let v=a.querySelector(".knob"),g={id:-1,cx:0,cy:0,R:40};function b(D){let I=D.clientX-g.cx,W=D.clientY-g.cy,R=Math.hypot(I,W),B=Math.min(R/g.R,1),q=R>0?I/R:0,G=R>0?W/R:0,$=B<.12?0:(B-.12)/.88;y.r=q*$,y.f=-G*$,v.style.transform=`translate(${(q*B*g.R).toFixed(1)}px, ${(G*B*g.R).toFixed(1)}px)`}function S(D){D&&D.pointerId!==g.id||(g.id=-1,y.f=y.r=0,a.classList.remove("live"),v.style.transform="")}a.addEventListener("pointerdown",D=>{if(m()||g.id>=0)return;_();let I=a.getBoundingClientRect();g.cx=I.left+I.width/2,g.cy=I.top+I.height/2,g.id=D.pointerId,a.classList.add("live");try{a.setPointerCapture(D.pointerId)}catch{}b(D),D.preventDefault()}),a.addEventListener("pointermove",D=>{D.pointerId===g.id&&b(D)}),a.addEventListener("pointerup",S),a.addEventListener("pointercancel",S),a.addEventListener("lostpointercapture",S),c&&_();let k=l5();function z(D){if(m())return;let W=D>0&&Math.abs(s.lookX)+Math.abs(s.lookY)<1e-7&&!C()?1:1-Math.exp(-D*14),R=s.lookX*W,B=s.lookY*W;s.lookX-=R,s.lookY-=B,s.yaw+=R,s.pitch=ro.clamp(s.pitch+B,-1.25,1.25);let q=s.yaw,G=s.pitch,$=Math.cos(G);s.push.f=(M.w?1:0)-(M.s?1:0)+y.f,s.push.r=(M.d?1:0)-(M.a?1:0)+y.r;let V=s.ground,te=V&&V.update(e.position,D),ne=!!(te&&te.walk),ee=ne?A.set(-Math.sin(q),0,-Math.cos(q)):A.set(-Math.sin(q)*$,Math.sin(G),-Math.cos(q)*$),Z=H.set(Math.cos(q),0,-Math.sin(q)),re=L.set(0,0,0);M.w&&re.add(ee),M.s&&re.sub(ee),M.d&&re.add(Z),M.a&&re.sub(Z),(y.f||y.r)&&re.addScaledVector(ee,y.f).addScaledVector(Z,y.r);let ue=re.lengthSq()>0,se=p?Math.max(0,p(e.position.x,e.position.z)):0,ve=p?i5(p,e.position.x,e.position.z)*(1-Math.min(1,Math.max(0,(e.position.y-se-6)/14))):0,Q=te?te.speed:18,J=Q+(Math.min(Q,9)-Q)*ve;if(ue){let Y=re.length();re.multiplyScalar(J*Math.min(Y,1)/Y)}let U=ue?4:6;if(ue&&(f+=D,f>=.65&&l.classList.add("used")),s.vel.lerp(re,1-Math.exp(-D*U)),!ue&&s.vel.lengthSq()<1e-4&&s.vel.set(0,0,0),e.position.addScaledVector(s.vel,D),ne)V.constrain(e.position,s.vel,D);else{e.position.y<1.2&&(e.position.y=1.2,s.vel.y<0&&(s.vel.y=0));let Y=e.position.x-14.5,fe=e.position.z,me=Math.hypot(Y,fe);me>300&&(e.position.x=14.5+Y*300/me,e.position.z=fe*300/me)}s.roll=0,e.rotation.set(G,q,0,"YXZ");let F=e.position.y;V?.guiding||i(s.vel,ne),e.position.y=k(ne,F,e.position.y,D),t.target.copy(e.position).addScaledVector(ee,60)}let h=new Set(["w","a","s","d"]);function E(D){return D instanceof Element&&!!D.closest('input, select, textarea, [contenteditable="true"]')}addEventListener("keydown",D=>{if(m()||D.repeat||D.isComposing||D.metaKey||D.ctrlKey||D.altKey||E(D.target))return;let I=D.key.toLowerCase();if(I==="h"){s.ground?.guiding||d();return}h.has(I)&&(M[I]=!0,l.querySelector(`[data-key="${I}"]`).classList.add("held"),D.preventDefault())}),addEventListener("keyup",D=>{let I=D.key.toLowerCase();h.has(I)&&(M[I]=!1,l.querySelector(`[data-key="${I}"]`).classList.remove("held"))});let M={w:!1,a:!1,s:!1,d:!1};function T(){for(let D in M)M[D]=!1;l.querySelectorAll(".held").forEach(D=>D.classList.remove("held")),s.drag=!1,document.body.classList.remove("dragging"),s.lookX=s.lookY=0,s.vel.set(0,0,0),S()}addEventListener("blur",T),addEventListener("focusin",D=>{E(D.target)&&T()}),addEventListener("visibilitychange",()=>{document.hidden&&T()});let A=new X,H=new X,L=new X;function O(D){if(m()||!(M.w||M.a||M.s||M.d)||(e.getWorldDirection(A),A.y=0,A.lengthSq()<1e-6))return;A.normalize(),H.set(-A.z,0,A.x);let I=Math.max(t.getDistance(),8)*.2*D;L.set(0,0,0),M.w&&L.addScaledVector(A,I),M.s&&L.addScaledVector(A,-I),M.d&&L.addScaledVector(H,I),M.a&&L.addScaledVector(H,-I),e.position.add(L),t.target.add(L);let W=t.target.x-14.5,R=t.target.z,B=Math.hypot(W,R);if(B>260){let q=260/B,G=new X(W*(q-1),0,R*(q-1));t.target.add(G),e.position.add(G)}}function C(){return M.w||M.a||M.s||M.d||!!(y.f||y.r)||s.drag||s.vel.lengthSq()>1e-4||Math.abs(s.lookX)+Math.abs(s.lookY)>1e-4}return{FLY:s,MOVE:y,KEYS:M,syncFromCamera:u,fly:z,walk:O,releaseMovement:T,enableTouch:_,active:C,get touchActive(){return x}}}function Yp({renderer:e,q:t,touchFirst:n,dev:o,knobs:a,mirrorTarget:i,onDprChange:r,light:c=!1,hooks:d={}}){let p=n||t.get("tier")==="phone"||c;p&&(a.shadow=2048),o&&t.get("shadow")&&(a.shadow=+t.get("shadow"));let m=L=>Math.min(L,c?1:p?1.5:2),l=m(devicePixelRatio),f=()=>t.get("dpr")?Math.max(.5,Math.min(+t.get("dpr")||l,l)):l,s=f(),u=p?2e6:42e5,y=L=>{let O=innerWidth*innerHeight*L*L;return O>u?L*Math.sqrt(u/O):L},x={on:!t.has("capture")&&t.get("tier")!=="full"&&!t.get("dpr"),readyAt:0,t0:performance.now(),dts:[],span:0,period:1/0,late:0,calm:0,lastDown:0,lastStepUp:0,step:0,applied:[],undo:[],ups:[],ladder:p?[{dpr:1.25},{dpr:1},{kuwHalf:!0},{shadow:1024},{shadowHold:!0}]:[{dpr:1.5},{dpr:1.25},{mirror:256},{shadow:2048},{shadow:1024},{mirrorHalf:!0},{samples:0},{bladeNear:.5},{dpr:1}]},_=1/0;function w(){e.setDrawingBufferSize(innerWidth,innerHeight,y(s)),r()}function v(L){s=L,w()}let g,b=!1;function S(){clearTimeout(g),b=!1,g=setTimeout(()=>{b=innerWidth>0&&innerHeight>0},100)}function k(){return b?(b=!1,w(),!0):!1}function z(){typeof matchMedia=="function"&&matchMedia(`(resolution: ${devicePixelRatio}dppx)`).addEventListener("change",()=>{l=m(devicePixelRatio),s=Math.min(f(),_),S(),z()},{once:!0})}z();function h(L){let O=[];if(L.dpr!==void 0){if(L.dpr>=s)return null;let C=_;_=L.dpr,v(Math.min(s,_)),O.push(()=>{_=C,v(Math.min(f(),_))})}if(L.mirror){let C=i();if(!C)return null;let D=C.width;C.setSize(L.mirror,L.mirror),O.push(()=>C.setSize(D,D))}if(L.shadow){let C=a.shadow;a.shadow=Math.min(a.shadow||4096,L.shadow),O.push(()=>{a.shadow=C})}if(L.mirrorHalf){let C=a.mirrorHalf;a.mirrorHalf=!0,O.push(()=>{a.mirrorHalf=C})}if(L.shadowHold){let C=a.shadowHold;a.shadowHold=!0,O.push(()=>{a.shadowHold=C})}if(L.kuwHalf&&d.kuwHalf){let C=d.kuwHalf(!0);O.push(()=>d.kuwHalf(C))}if(L.samples!==void 0&&d.samples){let C=d.samples(L.samples);O.push(()=>d.samples(C))}if(L.bladeNear!==void 0&&d.bladeNear){let C=d.bladeNear(L.bladeNear);O.push(()=>d.bladeNear(C))}return x.applied.push(L),console.info("tier: "+JSON.stringify(L)+" (late frames)"),()=>{for(let C of O)C();x.applied.splice(x.applied.lastIndexOf(L),1),console.info("tier: back from "+JSON.stringify(L))}}let E=2e3,M=1e4;function T(L){return L.sort((O,C)=>O-C),L[Math.floor(L.length*.1)]}if(x.on&&typeof requestAnimationFrame=="function"){let L=[],O=0,C=performance.now(),D=I=>{let W=I-C;C=I,W>0&&W<200&&(L.push(W),O+=W),O>=E&&L.length>=30&&(x.period=Math.min(x.period,T(L)),L.length=0,O=0),!x.readyAt&&performance.now()-x.t0<6e4&&requestAnimationFrame(D)};requestAnimationFrame(I=>{C=I,requestAnimationFrame(D)})}function A(L,O,C=20){if(L>=200||(x.dts.push(L),x.span+=L,x.span<E||x.dts.length<30))return;let D=x.dts;x.dts=[],x.span=0,x.period=Math.min(x.period,T(D));let I=Math.max(1.5*x.period,C),W=0;for(let B of D)B>I&&W++;if(x.late=W/D.length,x.late>.2){if(x.calm=0,O-x.lastDown<4e3&&x.lastStepUp<x.lastDown)return;for(;x.step<x.ladder.length;){let B=x.step++,q=h(x.ladder[B]);if(q){x.undo.push({i:B,undo:q}),x.lastDown=O;break}}return}x.calm=x.late<.02?x.calm+E:0;let R=x.undo[x.undo.length-1];x.calm<M||!R||(x.ups[R.i]||0)>=2||(x.undo.pop(),R.undo(),x.step=R.i,x.ups[R.i]=(x.ups[R.i]||0)+1,x.calm=0,x.lastStepUp=O)}return{memory:p,light:c,TIER:x,get dpr(){return s},fitDpr:y,applyDpr:v,tierApply:h,tierStep:A,wholeLadder:()=>{for(let L of x.ladder)h(L);x.step=x.ladder.length},requestResize:S,resizeForFrame:k,get resizePending(){return b}}}function y0(e,t){let n=e.capabilities.getMaxAnisotropy();e.capabilities.getMaxAnisotropy=()=>Math.min(t,n)}function Qp(e){let n=new Uint8Array(131072),o=30263;function a(l,f){let s=new Float32Array(l*f);for(let u=0;u<s.length;u++)o=Math.imul(o,1664525)+1013904223>>>0,s[u]=o/4294967296-.5;return(u,y)=>{let x=u*l/256,_=y*f/256,w=Math.floor(x),v=Math.floor(_),g=x-w,b=_-v,S=k=>s[k*l+w]*(1-g)+s[k*l+(w+1)%l]*g;return S(v)*(1-b)+S((v+1)%f)*b}}let i=a(256,256),r=a(108,132),c=a(36,95),d=a(21,18),p=l=>Math.min(255,Math.max(0,Math.round(127.5+255*l)));for(let l=0;l<256;l++)for(let f=0;f<256;f++){let s=2*(l*256+f),u=c(f,l);n[s]=p(.54*i(f,l)+.67*r(f,l)+.38*u),n[s+1]=p(1.08*d(f,l)+.46*u)}let m=new e.DataTexture(n,256,256,e.RGFormat);return m.wrapS=m.wrapT=e.RepeatWrapping,m.minFilter=m.magFilter=e.LinearFilter,m.needsUpdate=!0,m}var b0=8,S0=12,c5=2;function f5(e,t,n=0,o=0,a=t){return e?Math.min(t,Math.ceil(t*(1-e/S0))+1+Math.ceil((n*1.3+o/4)*a)):t}var _0=(e,t=0)=>e+c5+2+t;function Zp(e,t){let n=!!e.createQuery,o=e.ANY_SAMPLES_PASSED,a=new ot({name:"skyline",depthTest:!1,depthWrite:!1,colorWrite:!1,uniforms:t,vertexShader:"void main(){ gl_Position = vec4(position.xy, 0.0, 1.0); }",fragmentShader:`precision highp float; uniform sampler2D tDepth; uniform float uNear, uFar;
      void main(){ float dz = texelFetch(tDepth, ivec2(gl_FragCoord.xy), 0).r; if (uNear*uFar/(uFar-dz*(uFar-uNear)) >= 2100.) discard; gl_FragColor = vec4(1.0); }`}),i=new $o,r=[],c=new ze,d=new ze,p=new X,m=new X,l=new xt,f=new xt,s=new X,u=0,y=0,x=!1,_=!1,w=new ze,v=new ze;for(let g=0;n&&g<b0;g++){let b=new He(new ho(2,2/S0).translate(0,1-(2*g+1)/S0,0),a);b.frustumCulled=!1,b.renderOrder=g,b.onBeforeRender=()=>{e.beginQuery(o,r[g]||=e.createQuery())},b.onAfterRender=()=>e.endQuery(o),i.add(b)}return{scene:i,get clear(){return u},line(g,b){if(!n)return b;if(x&&e.getQueryParameter(r[b0-1],e.QUERY_RESULT_AVAILABLE)){for(x=!1,u=0;!_&&u<b0&&!e.getQueryParameter(r[u],e.QUERY_RESULT);)u++;c.copy(w),d.copy(v),y=u?4:20}if(!u)return b;c.decompose(p,l,s),g.matrixWorld.decompose(m,f,s);let S=l.angleTo(f),k=p.distanceTo(m),z=.5*b*Math.abs(g.projectionMatrix.elements[5]);return S>.2||k>2||!d.equals(g.projectionMatrix)?(u=0,_=x,y=Math.min(y,4),b):f5(u,b,S,k,z)},ask(g){return!n||x||e.isContextLost()||y-- >0?!1:(x=!0,_=!1,w.copy(g.matrixWorld),v.copy(g.projectionMatrix),!0)}}}function Jp({renderer:e,samples:t,halfKuwahara:n=!1}){let o=new xa(2,2,{minFilter:Jt,magFilter:Jt,colorSpace:Lo,samples:t});o.depthTexture=new fs(2,2),o.depthTexture.type=_c;let a=new $o,i=new Hc(-1,1,1,-1,0,1),r=new ot({defines:{FAST:1,CEL:0},uniforms:{tPaper:{value:Qp(De)},tDiffuse:{value:o.texture},tDepth:{value:o.depthTexture},tBox:{value:null},uRes:{value:new ke(2,2)},uRadius:{value:4},uGrain:{value:.04},uMix:{value:.12},uEdge:{value:.35},uSat:{value:1.1},uCel:{value:0},uSepia:{value:.1},uTime:{value:0},uNear:{value:.5},uFar:{value:6e3}},vertexShader:`varying vec2 vUv;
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
      }`});a.add(new He(new ho(2,2),r));let c=new ot({defines:{FAST:0,CEL:0},uniforms:r.uniforms,vertexShader:r.vertexShader,fragmentShader:r.fragmentShader}),d=new $o;d.add(new He(new ho(2,2),c));let p=Zp(e.getContext(),{tDepth:r.uniforms.tDepth,uNear:r.uniforms.uNear,uFar:r.uniforms.uFar}),m=0;function l(W,R,B){let q=e.autoClear;W.scissorTest=!1,e.setRenderTarget(W),e.clear(),W.scissor.set(0,0,W.width,Math.min(B,W.height)),W.scissorTest=!0,e.setRenderTarget(W),e.autoClear=!1,e.render(R,i),e.autoClear=q,W.scissorTest=!1}let f=n,s,u;function y(){let W=f?Jt:da,R={type:xn,minFilter:W,magFilter:W,depthBuffer:!1,generateMipmaps:!1};s?.dispose(),u?.dispose(),s=new xa(2,2,{...R,minFilter:da,magFilter:da}),u=new xa(2,2,R)}y();let x=new ot({glslVersion:al,uniforms:{tA:{value:null},uStep:{value:new ke}},vertexShader:`varying vec2 vUv;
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
      }`}),_=new ot({glslVersion:al,uniforms:{tA:{value:null},uStep:{value:new ke}},vertexShader:x.vertexShader,fragmentShader:`precision highp float;
      varying vec2 vUv;
      uniform sampler2D tA; uniform vec2 uStep;
      layout(location = 0) out vec4 oBox;
      void main(){
        vec4 row[5], sum = vec4(0.);
        for (int i = 0; i < 5; i++){ row[i] = texture2D(tA, vUv + float(i - 2) * uStep); sum += row[i]; }
        vec3 mean = sum.rgb * .2; float a = sum.a;
        for (int i = 0; i < 5; i++){ vec3 d = row[i].rgb - mean; a += dot(d, d); }
        oBox = vec4(mean, a * .2);
      }`}),w=new $o,v=new $o;w.add(new He(new ho(2,2),x)),v.add(new He(new ho(2,2),_));let g=(()=>{let W=e.getContext();return!!(W.getExtension("EXT_color_buffer_float")||W.getExtension("EXT_color_buffer_half_float"))})();g||console.warn("post: no float colour buffers - Kuwahara keeps the 100-tap loop");function b(){let W=e.getPixelRatio(),R=Math.floor(innerWidth*W),B=Math.floor(innerHeight*W);o.setSize(R,B);let q=f?.5:1;s.setSize(Math.ceil(R*q),Math.ceil(B*q)),u.setSize(s.width,s.height),r.uniforms.tDepth.value=o.depthTexture,r.uniforms.uRes.value.set(R,B)}b();let S=null,k=W=>{S=W},z=null,h=W=>{z=W},E=[],M=W=>{E.push(W)};function T(W,R,B){A(W,R,B),z?.(o,R);for(let q of E)q(o,R)}function A(W,R,B){r.uniforms.uNear.value=R.near,r.uniforms.uFar.value=R.far,e.setRenderTarget(o),e.render(W,R);let q=S?S(o,R):o.texture;r.uniforms.tDiffuse.value=q;let G=g&&!B.kuwLoop&&r.uniforms.uRadius.value===4&&r.uniforms.uMix.value>.001,$=r.uniforms.uCel.value>.001?1:0,V=G&&!f&&!$&&B.skyline!==!1,te=V?p.line(R,o.height):o.height,ne=m===2?te:o.height,ee=ne<o.height;if(T.line=ne/o.height,G){let ve=x.uniforms;ve.tA.value=q,ve.uStep.value.set(1/o.width,0),ee?l(s,w,_0(ne,3)):(e.setRenderTarget(s),e.render(w,i)),_.uniforms.tA.value=s.texture,_.uniforms.uStep.value.set(0,1/s.height),ee?l(u,v,_0(ne)):(e.setRenderTarget(u),e.render(v,i)),r.uniforms.tBox.value=u.texture}let Z=r.defines;(Z.FAST!==+G||Z.CEL!==$)&&(Z.FAST=+G,Z.CEL=$,r.needsUpdate=!0),e.setRenderTarget(null),te<o.height&&!m&&(m=1,e.compileAsync(d,i).then(()=>{m=2},()=>{}));let re=V&&p.ask(R);if(!ee&&!re)return e.render(a,i);let ue=e.autoClear,se=e.getPixelRatio();e.clear(),e.autoClear=!1,re&&e.render(p.scene,i),ee&&(e.setScissorTest(!0),e.setScissor(0,0,o.width,(ne+.5)/se)),e.render(a,i),ee&&(e.setScissor(0,(ne+.5)/se,o.width,o.height),e.render(d,i),e.setScissorTest(!1)),e.autoClear=ue}async function H(W,R,B=null,q=[]){let G=e.getRenderTarget(),$=W.fog;try{e.setRenderTarget(o);let V=B?e.compileAsync(L(B),R,W):e.compileAsync(W,R),te=null;try{W.fog=null,te=q.length&&e.compileAsync(L(q),R,W)}finally{W.fog=$}let ne=g&&Promise.all([w,v].map(Z=>e.compileAsync(Z,i)));e.setRenderTarget(null),r.defines.FAST=+g;let ee=e.compileAsync(a,i);await Promise.all([V,te,ne,ee])}finally{e.setRenderTarget(G)}}let L=W=>({traverse:R=>W.forEach(R),traverseVisible(){}});function O(W,R,B){let q=e.getRenderTarget();try{e.setRenderTarget(o),e.compile(L([W]),B,R)}finally{e.setRenderTarget(q)}}function C(W){o.samples!==W&&(o.samples=W,o.dispose())}function D(W){f!==!!W&&(f=!!W,y(),b())}return{material:r,skyline:p,resize:b,render:T,setDay:k,setOver:h,addOver:M,prepare:H,prepareOne:O,targets:()=>[{name:"painterly "+o.samples+"x",w:o.width,h:o.height,bpp:8*(o.samples+1)},{name:"kuwahara",w:s.width,h:s.height,bpp:16}],setSamples:C,setKuwaharaHalf:D,get kuwaharaHalf(){return f},get samples(){return o.samples},get target(){return o}}}function Ei(e,t,n){let o=Math.max(0,Math.min(1,(n-e)/(t-e)));return o*o*(3-2*o)}function eh(e,t){let n=e?.uniforms?.uGroundBox?.value;if(!n)return 0;let o=Math.max(n.x-t.x,0,t.x-n.x-n.z),a=Math.max(n.y-t.z,0,t.z-n.y-n.w),i=Math.hypot(o,a);return i<=8?1:1-Ei(8,32,i)*(1-Ei(.06,.16,(t.y-.02)/i))}function th(e,t,n,o){let a=e?.tex?.image,i=e?.uniforms?.uGroundBox?.value;if(!a?.data||!i||t.y>10||t.y<.5)return n;let{width:r,height:c,data:d}=a,p=(t.x-i.x)*r/i.z-1,m=(t.z-i.y)*c/i.w-1;if(!(p>=-.5&&m>=-.5&&p<r-1&&m<c-1))return n;let l=Math.max(0,p),f=Math.max(0,m),s=Math.floor(l),u=Math.floor(f),y=l-s,x=f-u,_=4*(s+u*r)+3,w=_+4*r,v=d[_]+(d[_+4]-d[_])*y,g=d[w]+(d[w+4]-d[w])*y,b=8-(v+(g-v)*x)*(16/255),S=Ei(2.9,6.3,b)*(1-Ei(5.5,10,t.y));return n+(Math.min(o?.085:.13,n)-n)*S}var Fr=class e extends He{constructor(t,n={}){super(t),this.isReflector=!0,this.type="Reflector",this.camera=new cs;let o=this,a=n.color!==void 0?new jt(n.color):new jt(8355711),i=n.textureWidth||512,r=n.textureHeight||512,c=n.clipBias||0,d=n.shader||e.ReflectorShader,p=n.multisample!==void 0?n.multisample:4,m=new Ac,l=new X,f=new X,s=new X,u=new ze,y=new X(0,0,-1),x=new tt,_=new X,w=new X,v=new tt,g=new ze,b=new ze,S=this.camera,k=new xa(i,r,{samples:p,type:xn}),z=new ze;this.projectionInverse=z,n.soft&&(k.texture.generateMipmaps=!0,k.texture.minFilter=pa,k.depthTexture=new fs(i,r));let h=new ot({name:d.name!==void 0?d.name:"unspecified",uniforms:Lc.clone(d.uniforms),fragmentShader:d.fragmentShader,vertexShader:d.vertexShader});h.uniforms.tDiffuse.value=k.texture,h.uniforms.color.value=a,h.uniforms.textureMatrix.value=g,this.material=h,this.onBeforeRender=function(E,M,T){if(o.holdAll&&!o.holdDirection||(f.setFromMatrixPosition(o.matrixWorld),s.setFromMatrixPosition(T.matrixWorld),u.extractRotation(o.matrixWorld),l.set(0,0,1),l.applyMatrix4(u),_.subVectors(f,s),_.dot(l)>0))return;if(_.reflect(l).negate(),_.add(f),u.extractRotation(T.matrixWorld),y.set(0,0,-1),y.applyMatrix4(u),y.add(s),w.subVectors(f,y),w.reflect(l).negate(),w.add(f),S.position.copy(_),o.holdAll){S.updateMatrixWorld(),g.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),g.multiply(b),g.multiply(S.matrixWorldInverse),g.multiply(o.matrixWorld);return}if(S.up.set(0,1,0),S.up.applyMatrix4(u),S.up.reflect(l),S.lookAt(w),S.far=T.far,S.updateMatrixWorld(),S.projectionMatrix.copy(T.projectionMatrix),S.projectionMatrix.elements[8]*=-1,o.margin>1){let D=S.projectionMatrix.elements,I=o.margin;D[0]/=I,D[5]/=I,D[8]/=I,D[9]/=I}{let D=S.projectionMatrix.elements,I=D[14]/(D[10]-1),W=6e4;D[10]=-(W+I)/(W-I),D[14]=-2*W*I/(W-I)}b.copy(S.projectionMatrix),g.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),g.multiply(S.projectionMatrix),g.multiply(S.matrixWorldInverse),g.multiply(o.matrixWorld),m.setFromNormalAndCoplanarPoint(l,f),m.applyMatrix4(S.matrixWorldInverse),x.set(m.normal.x,m.normal.y,m.normal.z,m.constant);let A=S.projectionMatrix;if(v.x=(Math.sign(x.x)+A.elements[8])/A.elements[0],v.y=(Math.sign(x.y)+A.elements[9])/A.elements[5],v.z=-1,v.w=(1+A.elements[10])/A.elements[14],x.multiplyScalar(2/x.dot(v)),A.elements[2]=x.x,A.elements[6]=x.y,A.elements[10]=x.z+1-c,A.elements[14]=x.w,o.holdTexture)return;z.copy(A).invert(),o.visible=!1;let H=E.getRenderTarget(),L=E.xr.enabled,O=E.shadowMap.autoUpdate;E.xr.enabled=!1,E.shadowMap.autoUpdate=!1,E.setRenderTarget(k),E.state.buffers.depth.setMask(!0),E.autoClear===!1&&E.clear(),E.render(M,S),E.xr.enabled=L,E.shadowMap.autoUpdate=O,E.setRenderTarget(H);let C=T.viewport;C!==void 0&&E.state.viewport(C),o.visible=!0},this.getRenderTarget=function(){return k},this.dispose=function(){k.dispose(),o.material.dispose()}}};Fr.ReflectorShader={name:"ReflectorShader",uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null}},vertexShader:`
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

		}`};function oh(e){let t=null,n=!1,o=!1,a=!1,i=0,r=e.ANY_SAMPLES_PASSED_CONSERVATIVE;return{update(c){return c||(o=a=!1,i=0),t&&!n&&e.getQueryParameter(t,e.QUERY_RESULT_AVAILABLE)&&(a=o&&!e.getQueryParameter(t,e.QUERY_RESULT),e.deleteQuery(t),t=null),a},begin(c){t||c<i||!e.createQuery||e.isContextLost()||(t=e.createQuery(),t&&(o=n=!0,e.beginQuery(r,t),i=c+(a?75:240)))},end(){n&&(e.endQuery(r),n=!1)}}}function nh(e,t,n,o,a=!1){return e&&n>=0&&n<(t?330:a?125:o?63:32)}function ah({renderer:e,camera:t,scene:n,memoryTier:o,time:a,shadow:i,boatWaterline:r,sun:c,dev:d=[],ground:p=null,seen:m=null,mirror:{MIRROR:l,MIRROR_KEEP:f,LOD:s,knobs:u,applyBladeLod:y,skip:x=[],leaf:_=null,holdFrame:w=null,lods:v=null}}){let g=new Fr(new ms(2620,72),{clipBias:0,textureWidth:512,textureHeight:512,color:16777215,soft:!0,multisample:o&&!(typeof location<"u"&&/[?&]mmsaa=4/.test(location.search))?0:4});g.margin=o?1.12:1;{let D=e.getContext();!D.getExtension("EXT_color_buffer_float")&&!D.getExtension("EXT_color_buffer_half_float")&&(g.getRenderTarget().texture.type=ha)}g.rotation.x=-Math.PI/2,g.position.set(14.5,.02,0);let b=g.material;b.uniforms.uSwell={value:new tt};let S=g.userData.swell=_1(b.uniforms.uSwell.value);b.uniforms.uTime=a,b.uniforms.uAway={value:0},Object.assign(b.uniforms,{uShMatrix:i.matrix,uShMap:i.map,uShNear:i.near,uShSize:i.size,uShOn:i.on,uShLite:i.lite}),b.uniforms.uBoatPointCount={value:0},b.uniforms.uBoatPlanes={value:Array.from({length:32},()=>new X)},b.uniforms.uBoatCenter={value:new ke},r.then(D=>{u5(D).forEach((I,W)=>b.uniforms.uBoatPlanes.value[W].set(...I)),b.uniforms.uBoatCenter.value.set(...D.center),b.uniforms.uBoatPointCount.value=D.polygon.length}).catch(D=>console.error(D));let k=g.getRenderTarget();g.userData.mirror={width:512,setSize(D){this.width=D,this.shape()},shape(){let D=o?Math.sqrt(ro.clamp(t.aspect,.4,2.5)):1,I=4*Math.round(this.width*D/4),W=4*Math.round(this.width/D/4);(I!==k.width||W!==k.height)&&k.setSize(I,W)}};let z=oh(e.getContext()),h=-1/0;Object.assign(b.uniforms,{tMirrorDepth:{value:k.depthTexture},uMirrorProjInv:{value:g.projectionInverse},uMirrorRad:{value:new ke(1,1)},uMirrorSize:{value:new ke(k.width,k.height)},uSoft:{value:new ke(.008,1)}}),b.uniforms.uSun=c;let E=Array.from({length:6},()=>new tt(0,0,0,0));b.uniforms.uRip={value:E},b.uniforms.uGlitter={value:new tt(.1,1.05,.14,.78)},Object.assign(b.uniforms,{uBoatAxis:Ve.axis,uBoatHeave:Ve.heave,uBoatRoll:Ve.roll,uBoatPitch:Ve.pitch}),b.uniforms.uCamF={value:new ke(0,-1)},b.uniforms.uVfov={value:ro.degToRad(t.fov)},b.uniforms.uCamPitch={value:0},p&&Object.assign(b.uniforms,p.uniforms,{uBedTile:ya.bed}),o&&(b.defines=Object.assign(b.defines||{},{CHEAP_WATER:""}));for(let D of d)b.defines=Object.assign(b.defines||{},{["WDEV_"+D.toUpperCase()]:""});g.updateMatrixWorld(!0),b.uniforms.uSeaWorldInverse={value:g.matrixWorld.clone().invert()},b.polygonOffset=!1,p&&(b.blending=gc,b.blendSrcAlpha=wc,b.blendDstAlpha=yc),b.vertexShader=`
    uniform mat4 uShMatrix; varying vec4 vShCoord;
    varying vec4 vWaterShadow;
    ${p?"uniform vec4 uGroundBox; uniform vec2 uShSize;":""}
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
      ${p?`



      vec2 halfGrid=.5*uGroundBox.zw, mid=uGroundBox.xy+halfGrid;
      vec2 centre=(uShMatrix*vec4(mid.x,15.,mid.y,1.)).xy;
      vec2 radius=abs(uShMatrix[0].xy)*halfGrid.x+abs(uShMatrix[2].xy)*halfGrid.y+abs(uShMatrix[1].xy)*17.;
      radius+=vec2(1.52/${(2*Kt.half).toFixed(1)})+1.1/max(vec2(1.),uShSize);
      vWaterShadow=vec4(max(vec2(0.),centre-radius),min(vec2(1.),centre+radius));`:"vWaterShadow=vec4(0.,0.,1.,1.);"}
      gl_Position = projectionMatrix * viewMatrix * wp;
    }`,b.fragmentShader=`
    ${Vt}
    ${p?`#define WATER_GROUND
`+Xo+ff:""}
    ${ru}
    ${kf}
    uniform sampler2D tDiffuse;
    uniform sampler2D tMirrorDepth;
    uniform mat4 uShMatrix;
    ${zr}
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
    ${E1}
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
          if (ang > 9. && dPx < .045 && coast > .8 && wn > 0.) {
            vec2 u = vec2(rest.y*.50, rest.x*3.3 + .5*sin(rest.y*.83 + 1.7*sin(rest.x*.61 + kf))) + 5.3*kf;
            float mark_ = .88*vnoise(u) + .06 + .05*sin(9.*u.x + 4.*sin(5.*u.y)) + .06*sin(.27*uTime + 5.*sin(rest.y*.37 + rest.x*.9)), soft_ = .03 + 4.*dPx;
            layNear += wn*smoothstep(9., 17., ang)*(1. - smoothstep(.020, .045, dPx))*smoothstep(.8, 4.5, coast)*(.15*smoothstep(.58 - soft_, .58 + soft_, mark_) - .24*(1. - smoothstep(.43 - soft_, .43 + soft_, mark_)));
          }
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
          const float BOX = ${(2*Kt.half).toFixed(1)};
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

        vec2 at_ = vec2(across*4.6 - .05*uTime, depth*17. + 1.6*vnoise(vec2(across*3.7, depth*2.1)));
        float torn = .8*vnoise(at_) + .2*vnoise(at_*vec2(2.7, 2.1) + 7.), edge_ = max(.11, 9.*fwidth(depth)), high = smoothstep(.0, .42, tall), cut_ = mix(-.02, .74, high);
        torn = smoothstep(cut_ - edge_, cut_ + edge_, torn);
        col = mix(col, mix(thing*mix(.96, .74, smoothstep(.42, .78, dot(thing, vec3(.3,.59,.11)))), base, .14), near_*by*mix(.86, .58, high)*mix(mix(.70, .06, high), 1., torn));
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
      if (inBoat) discard;
      col*=(1.-vec3(.25,.18,.12)*hullShade)*(1.-vec3(.68,.60,.50)*hullWet);
      gl_FragColor = vec4(srgb2lin(col), (1.-transmission)*(1.-uAway*(1.-smoothstep(14.,30.,length(toP.xz)))));
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
    }`;{let D=g.onBeforeRender,I=new At,W=new ze,R=[],B=g.userData.mirrored={seen:!0};g.drawMirror=function(...G){if(u.noMirror)return;let $=u.mirrorHoldMode!=="texture";g.holdAll=T&&$,g.holdDirection=u.mirrorHoldMode==="direction",g.holdTexture=T&&!$,T||g.userData.mirror.shape();let V=()=>{D.apply(this,G);let Z=g.camera.projectionMatrix.elements;b.uniforms.uMirrorRad.value.set(Z[0]/2,Z[5]/2),b.uniforms.uMirrorSize.value.set(k.width,k.height)};if(T){(!g.holdAll||g.holdDirection)&&V();return}A.copy(t.matrixWorld),H.copy(t.projectionMatrix),h=performance.now(),v&&v.mirror(),l.value=1;let te=i.lite.value;te&&u.mirrorPlain!==!1&&(i.lite.value=2);let ne=f.value;u.mirrorKeep===void 0&&(f.value=th(p,t.position,ne,o));let ee=u.mirrorKeep===void 0?eh(p,t.position):0;y(t,f.value,s.value>=.5,u.lodRangeOff,!0,ee),_&&_.mirror();for(let Z of x)R.push(Z.visible),Z.visible=!1;try{V()}finally{l.value=0,i.lite.value=te,f.value=ne;for(let Z=x.length-1;Z>=0;Z--)x[Z].visible=R.pop();_&&_.main(),v&&v.main(),y(t,1,s.value>=.5,u.lodRangeOff)}};let q=n.onAfterShadows;n.onAfterShadows=function(G,$,V){q&&q.apply(this,arguments),!(V!==t||!g.visible)&&(W.multiplyMatrices(V.projectionMatrix,V.matrixWorldInverse),I.setFromProjectionMatrix(W),(!g.frustumCulled||I.intersectsObject(g))&&(!m||(B.seen=m(V)))&&g.drawMirror(G,$,V))},g.onBeforeRender=function(G,$,V){V===t&&z.begin(performance.now())},g.onAfterRender=function(G,$,V){V===t&&z.end()}}g.renderOrder=1,n.add(g);let M=new X,T=!1,A=new ze,H=new ze,L=()=>u.mirrorHold!==void 0&&u.mirrorHold!==null?!!u.mirrorHold:(u.mirrorHalf!==void 0?u.mirrorHalf:o)&&!u.mirrorEveryFrame&&!!(w?w():(O++&1)===1),O=0;function C(D,I,W=!1,R=null){let B=R?Math.hypot(D.position.x-R.x,D.position.z-R.z):1/0,q=W?0:ro.smoothstep(B,3.2,6.4);I.value=g.position.y=.02+q*(Ef(b.uniforms.uTime.value)-.02)+S.tick(b.uniforms.uTime.value),g.updateMatrixWorld(),b.uniforms.uSeaWorldInverse.value.copy(g.matrixWorld).invert(),D.updateWorldMatrix(!0,!1);let G=A.equals(D.matrixWorld)&&H.equals(D.projectionMatrix),$=z.update(G),V=performance.now()-h;u.mirrorHold!=null||u.mirrorEveryFrame||u.mirrorHalf===!1?T=L()&&(u.mirrorHold!=null||G):T=nh(G,$,V,o,L()),!(T&&u.mirrorHoldMode!=="texture")&&(D.getWorldDirection(M),g.material.uniforms.uCamPitch.value=Math.min(Math.max(-M.y,0),1),g.material.uniforms.uVfov.value=ro.degToRad(D.fov),M.y=0,M.lengthSq()>1e-6&&(M.normalize(),g.material.uniforms.uCamF.value.set(M.x,M.z)))}return{mesh:g,updateCamera:C,ripples:E,swell:S}}function u5({polygon:e,center:t}){return e.map(([n,o],a)=>{let[i,r]=e[(a+1)%e.length],c=Math.hypot(i-n,r-o);if(!c)return[0,0,1];let d=(r-o)/c,p=(n-i)/c;return[d,p,d*(n-t[0])+p*(o-t[1])]})}var Mi=.008333333333333333,E0=e=>{let t=Math.sin(e*127.1+37.7)*43758.5453;return t-Math.floor(t)};function rh(e,t,n,o){return{d:[0,0],v:[0,0],a:[0,0],w:2*Math.PI*e,damping:t,drag:n,stiffening:o}}function ih(){return{remainder:0,trunk:rh(.29,.38,.45,1.8),branches:Array.from({length:6},(e,t)=>rh(.56*(.53+.3*E0(t)),.6+.12*E0(t+9),.3136*(.95+.35*E0(t+3)),2.2))}}function sh(e,t,n,o){let a=Math.hypot(...t),i=e.drag*a/(1+a*a/36),r=e.w*e.w*(1+e.stiffening*(e.d[0]**2+e.d[1]**2));for(let c=0;c<2;c++)e.a[c]=i*t[c]-r*e.d[c]-2*e.damping*e.w*e.v[c]-.24*(n?.[c]||0),e.v[c]+=e.a[c]*o,e.d[c]+=e.v[c]*o}function lh(e,t,n,o){if(!(!Number.isFinite(t)||t<=0))for(e.remainder+=Math.min(t,.1);e.remainder+1e-10>=Mi;)sh(e.trunk,n,null,Mi),e.branches.forEach((a,i)=>sh(a,o[i],e.trunk.a,Mi)),e.remainder-=Mi}var Ir={centers:[[28.627,9.169,-3.422],[29.807,11.739,-3.172],[30.407,10.414,-3.072],[32.167,10.289,-3.572],[31.942,8.319,-2.247],[33.517,13.904,-2.997]],radii:[[2.328,1.654,2.207],[2.25,1.576,1.722],[1.911,1.843,3.371],[1.484,2.013,2.255],[2.527,1.159,1.746],[2.047,2.124,1.406]],right:[1,0,0],depth:[0,0,1]};function ch({wind:e,collide:t}){let n={base:3,height:17,cx:24,cz:3,tmp:new ke,bbox:null,dynamics:ih(),uTrunk:{value:new ke},uBranch:{value:Array.from({length:6},()=>new ke)},uBase:{value:3},uHeight:{value:17},uFlutter:{value:0},uCentre:{value:new ke},uWidth:{value:12},init(r){this.bbox?this.bbox.union(r):this.bbox=r.clone(),r=this.bbox,this.base=r.min.y,this.height=r.max.y-r.min.y,this.cx=(r.min.x+r.max.x)/2,this.cz=(r.min.z+r.max.z)/2,this.uBase.value=this.base,this.uHeight.value=this.height,this.uCentre.value.set(this.cx,this.cz),this.uWidth.value=Math.max(r.max.x-r.min.x,r.max.z-r.min.z),t.trunk&&(t.trunk.top=this.base+.55*this.height)},step(r){let c=e();c.at(this.cx,this.base+this.height*.78,this.cz,this.tmp);let d=this.tmp.toArray();this.uFlutter.value=this.tmp.length();let p=Array.from({length:6},(m,l)=>{let f=l*2.39996323;return c.at(this.cx+Math.cos(f)*this.uWidth.value*.3,this.base+this.height*(.42+l*.095),this.cz+Math.sin(f)*this.uWidth.value*.3,this.tmp),this.tmp.toArray()});lh(this.dynamics,r,d,p),this.uTrunk.value.fromArray(this.dynamics.trunk.d),this.uBranch.value.forEach((m,l)=>m.fromArray(this.dynamics.branches[l].d))}},o={centers:{value:Ir.centers.map(r=>new X(r[0],r[1],r[2]))},radii:{value:Ir.radii.map(r=>new X(...r))},right:{value:new X(...Ir.right)},depth:{value:new X(...Ir.depth)}};return{Tree:n,TREE_VOLUME:o,BARK_DECL:`attribute float _girth; attribute vec3 _grain; varying float vGirth;
#define WOOD_REST (_girth > 0. ? _grain : position)
`,BARK_GIRTH:`
 vGirth = _girth > 0. ? _girth : 1.;
`}}function fh({scene:e,oilSun:t,plasterLive:n,visibleSunOn:o,shadow:a,knobs:i}){let r=new On,c={base:new X(-.84,-.242,-.485).normalize(),light:null,t:.5};{let f=new Ic("#ffedd2",.55);f.castShadow=!0,f.shadow.mapSize.set(4096,4096);let s=f.shadow.camera;s.left=-Kt.half,s.right=Kt.half,s.top=Kt.half,s.bottom=-Kt.half,s.near=Kt.near,s.far=Kt.far,f.shadow.bias=-8e-5,f.shadow.normalBias=.055;let u=new ga;u.position.set(8,2,0),r.add(u),f.target=u,r.add(f),r.add(new Fc("#f4f2e8","#aeb492",.45)),c.light=f,d(.5)}function d(f){c.t=f;let s=(f-.5)*Math.PI*.85,u=c.base.clone().applyAxisAngle(new X(0,1,0),s);t.value.copy(u).negate(),c.light.position.copy(u.multiplyScalar(-420)).add(c.light.target.position)}function p(f){n.value=f?1:0,o.value=f?1:0,f?e.add(r):e.remove(r)}function m(){if(!c.light)return;let f=i.shadow||4096;if(f!==c.light.shadow.mapSize.x){c.light.shadow.mapSize.set(f,f),c.light.shadow.map&&(c.light.shadow.map.dispose(),c.light.shadow.map=null);let s=4096/f;c.light.shadow.bias=-8e-5*s,c.light.shadow.normalBias=.055*s}}function l(){c.light&&(c.light.shadow.map&&(a.map.value=c.light.shadow.map.texture,a.matrix.value.copy(c.light.shadow.matrix),a.size.value.copy(c.light.shadow.mapSize)),a.on.value=r.parent===e&&c.light.shadow.map?a.strength??1:0)}return{SUN:c,sunRig:r,placeSun:d,setLiveLight:p,updateShadowMapSize:m,updateShadowUniforms:l}}var d5=18/36;function ki(e){return 2*Math.atan(d5/Math.min(Math.max(e,1),2.4))*180/Math.PI}console.assert(Math.abs(ki(2.4)-23.5366)<.001,"heroFov(2.4) must be the hero lens, 36 mm on 36 mm at 2.4:1");var uh=-.135;function p5(e){let t=Math.min(Math.max((e-2.4)/1.1555555555555554,0),1),n=Math.min(Math.max((e-1)/.6,0),1);return(uh+t*(-.2068-uh))*n}var h5=.122;function mh({canvas:e}){let t=new cs(ki(innerWidth/innerHeight),innerWidth/innerHeight,1.5,6e3),n={shift:h5,hold:1};function o(){t.setViewOffset(innerWidth,innerHeight,p5(innerWidth/innerHeight)*innerWidth*n.hold,-n.shift*innerHeight*n.hold,innerWidth,innerHeight)}o();let a=new X(3,4.45,120),i=new X(8,4.45,0);t.position.copy(a);let r=null,c=null,d={target:i.clone(),update(){r?.update()},getDistance:()=>t.position.distanceTo(d.target)};e.style.touchAction="none";let p=()=>c||=import("./OrbitControls-APQDVT7K.js").then(({OrbitControls:w})=>{let v=new w(t,e);v.target=d.target,v.enableDamping=!0,v.dampingFactor=.06,v.minDistance=6,v.maxDistance=320,v.maxPolarAngle=Math.PI*.495,v.enabled=!m.on,r=v}),m=null,l=()=>{};function f(w){m=w.FLY,l=()=>w.syncFromCamera()}function s(w,v,g,b,S,k){return t.position.set(w,v,g),t.lookAt(b,S,k),l(),{eye:t.position.toArray(),yaw:m.yaw,pitch:m.pitch}}function u(w){if(m.on=w==="fly",m.on)d.update(),l(),r&&(r.enabled=!1);else{let g=new X;t.getWorldDirection(g),d.target.copy(t.position).addScaledVector(g,60),t.rotation.z=0,t.fov=m.fov0,o(),r?(r.enabled=!0,r.update()):p().catch(b=>{c=null,console.error("the orbit camera did not load",b)})}let v=document.getElementById("c-cam");v&&v.value!==w&&(v.value=w)}function y(){r&&(r.enabled=!1),t.position.copy(a),d.target.copy(i),t.up.set(0,1,0),t.lookAt(i),t.rotation.z=0,t.aspect=innerWidth/innerHeight,t.fov=m.fov0=ki(t.aspect),o(),t.updateProjectionMatrix(),m.on=!0,l();let w=document.getElementById("c-cam");w&&(w.value="fly")}let x=1.33;function _(){y(),t.position.lerpVectors(i,a,x),d.target.copy(i)}return{camera:t,controls:d,heroFov:ki,HORIZON:n,applyHorizon:o,HERO_POS:a,HERO_TARGET:i,DEFAULT_PULLBACK:x,LOOKAT:s,setCamMode:u,restoreHero:y,restoreDefault:_,bindFly:f}}var zi=.125,v5=.1,M0=[.1,.26],ea=14;function x5(e,t){let n=e.attributes.position,o=new X,a=new Uint8Array(n.count);for(let i=0;i<n.count;i++)o.fromBufferAttribute(n,i).applyMatrix4(t),a[i]=nf.some(([r,c,d,p,m])=>Math.hypot(o.x-r-d*(o.y-m),o.z-c-p*(o.y-m))<.125)?1:0;return i=>{let r=i.array,c=[];for(let d=0;d<r.length;d+=3)a[r[d]]&&a[r[d+1]]&&a[r[d+2]]&&c.push(r[d],r[d+1],r[d+2]);return new be(new r.constructor(c),1)}}function dh(e){let t,n=new Promise(a=>{t=a}),o={mesh:null,pending:null,worker:null,sim:null,inFlight:!1,clock:0,shown:0,asked:0,newest:0,fresh:!0,pace:1,late:zi,states:new Array(ea).fill(null),beats:new Float64Array(ea),back:[],eye:null,who:[0,0,0,0,0],start(){if(o.begun)return;if(o.begun=!0,!e.url||typeof Worker>"u")return void o.onPage();let a;try{a=new Worker(e.url,{type:"module"})}catch(i){return console.warn("no cloth worker, solving on the page",i),void o.onPage()}a.onmessage=({data:i})=>{i.type==="ready"?t(i):o.known(i.beat,new Float32Array(i.data))},a.onerror=i=>{console.warn("the cloth worker failed, solving on the page",i.message||i),o.worker=null,o.inFlight=!1,o.onPage()},a.postMessage({type:"init",dir:e.dir,top:e.top}),o.worker=a},async onPage(){let{createBeats:a}=await pt(()=>import("./cloth-sim-OCZKHA73.js"),"the washing");o.clock=o.shown=o.asked=o.newest=0,o.states.fill(null),o.sim=a(e,(i,r)=>o.known(i,r)),t(o.sim.sim.shape())},async prepare(a){o.start();let i=await n;return a.updateWorldMatrix(!0,!1),o.hang(a,i)},hang(a,{near:i,far:r,farther:c,lies:d,sewn:p,first:m}){let l=new je,f=m.length/tf,s=new Float32Array(f*3),u=new Float32Array(f*3);l.setAttribute("position",new be(s,3)),l.setAttribute("normal",new be(u,3)),l.setAttribute("aCloth",new be(d,4)),l.setAttribute("aSewn",new be(p,4)),l.setIndex(new be(i,1)),l.boundingSphere=new po(new X(ct.mid[0],Fn(0)-.5,ct.mid[1]),3.7);let y=o.mesh=new He(l,a.material);return y.name="The washing",y.userData={keepPainted:!0,shadowDynamic:!0,dynamic:!0,lod:{near:l.index,far:new be(r,1),sun:new be(c,1),on:"near"}},o.levels=[{error:.0045,from:20,index:y.userData.lod.far}],o.count=f,o.first=m,o.show(m),o.posts=x5(a.geometry,a.matrixWorld),a.geometry.index&&a.geometry.setIndex(o.posts(a.geometry.index)),y},show(a){let i=o.mesh.geometry.attributes.position,r=o.mesh.geometry.attributes.normal,c=i.array,d=r.array;for(let p=0,m=0;m<c.length;p+=6,m+=3)c[m]=a[p],c[m+1]=a[p+1],c[m+2]=a[p+2],d[m]=a[p+3],d[m+1]=a[p+4],d[m+2]=a[p+5];i.needsUpdate=r.needsUpdate=!0},known(a,i){let r=Math.floor(o.shown/Cn)-1;for(let c=0;c<ea;c++)o.states[c]&&(o.beats[c]<r||c===a%ea)&&(o.back.push(o.states[c].buffer),o.states[c]=null);o.states[a%ea]=i,o.beats[a%ea]=a,o.newest=a,a>=o.asked&&(o.inFlight=!1)},at(a){return a>0?o.states[a%ea]:o.first},passer(a){let i=o.who,r=o.eye;if(!r||!(a>0))return;let c=r.x-ct.mid[0],d=r.z-ct.mid[1],p=Math.max(0,Math.abs(c*ct.along[0]+d*ct.along[1])-2.6),m=Math.hypot(p,c*ct.across[0]+d*ct.across[1]),l=r.y>Fn(0)+1.2?0:Math.min(1,Math.max(0,(2.4-m)/.9)),f=Math.min(1,a*6),s=i[4]>.01?(r.x-i[0])/a:0,u=i[4]>.01?(r.z-i[1])/a:0,y=Math.max(1,Math.hypot(s,u)/2.2);i[2]+=(s/y-i[2])*f,i[3]+=(u/y-i[3])*f,i[0]=r.x,i[1]=r.z,i[4]+=(l-i[4])*f,i[4]<.002&&(i[4]=0)},step(a){if(!o.mesh||!(o.worker||o.sim))return;a=Math.min(a,v5),o.passer(a);let i=!!o.seen&&!o.seen();if(i&&o.clock>8){o.fresh=!0;return}let r=(M0[1]-(o.clock-o.newest*Cn))/(M0[1]-M0[0]);o.pace+=((r>1?1:r<0?0:r)-o.pace)*Math.min(1,a*4),o.pace>.995&&(o.pace=1),a*=o.pace,o.clock+=a;let c=Math.floor(o.clock/Cn+1e-6);if(!o.inFlight&&c>o.asked){let[M,T]=e.state(),A=o.who,H=o.back;o.back=[],o.asked=Math.min(c,o.asked+3),o.inFlight=!0;let L={type:"beat",to:o.asked,now:o.clock,U:M,adv:T,who:[A[0]+A[2]*o.late,A[1]+A[3]*o.late,A[2],A[3],A[4]],back:H,fresh:o.fresh};o.fresh=!1,o.worker?o.worker.postMessage(L,H):o.sim.ask(L)}let d=(o.newest-1)*Cn,p=o.clock-d;p>o.late?o.late=Math.min(p+.012,.34):o.late+=(zi-o.late)*a*.04,o.late-zi<5e-4&&(o.late=zi);let m=o.clock-o.late-o.shown-a;if(o.shown=Math.max(o.shown,Math.min(d,Math.abs(m)<1e-4?o.clock-o.late:o.shown+a*(1+Math.max(-.35,Math.min(.2,m*2))))),i||!(o.shown>0))return;let l=Math.min(Math.floor(o.shown/Cn+1e-9),o.newest-2),f=o.shown/Cn-l,s=o.at(l-1),u=o.at(l),y=o.at(l+1),x=o.at(l+2);if(!s||!u||!y||!x)return;let _=f*f,w=_*f,v=-.5*w+_-.5*f,g=1.5*w-2.5*_+1,b=-1.5*w+2*_+.5*f,S=.5*w-.5*_,k=o.mesh.geometry.attributes.position,z=o.mesh.geometry.attributes.normal,h=k.array,E=z.array;for(let M=0,T=0;T<h.length;M+=6,T+=3)h[T]=s[M]*v+u[M]*g+y[M]*b+x[M]*S,h[T+1]=s[M+1]*v+u[M+1]*g+y[M+1]*b+x[M+1]*S,h[T+2]=s[M+2]*v+u[M+2]*g+y[M+2]*b+x[M+2]*S,E[T]=u[M+3]+(y[M+3]-u[M+3])*f,E[T+1]=u[M+4]+(y[M+4]-u[M+4])*f,E[T+2]=u[M+5]+(y[M+5]-u[M+5])*f;k.needsUpdate=z.needsUpdate=!0}};return o}function ph({islandTop:e,clothWorkerUrl:t,syncCloth:n,field:o=[160,80]}){let a={t:{value:0},on:!0,spd:{value:1.8},gust:{value:new X(.9207,.3903,0)}},i=e;function r(v,g){let b=Math.sin(v*127.1+g*311.7)*43758.5453;return b-Math.floor(b)}let c=new Float64Array(256*6).fill(NaN);function d(v,g,b){c[v]=g,c[v+1]=b,c[v+2]=r(g,b),c[v+3]=r(g+1,b),c[v+4]=r(g,b+1),c[v+5]=r(g+1,b+1)}function p(v,g){let b=((g&15)*16+(v&15))*6;return(c[b]!==v||c[b+1]!==g)&&d(b,v,g),b+2}function m(v,g){let b=Math.floor(v),S=Math.floor(g),k=v-b,z=g-S;k=k*k*(3-2*k),z=z*z*(3-2*z);let h=p(b,S),E=c[h],M=c[h+1],T=c[h+2],A=c[h+3];return(E*(1-k)+M*k)*(1-z)+(T*(1-k)+A*k)*z}let l=new Float64Array(8),f=(v,g)=>{l[v]=c[g],l[v+1]=c[g+1],l[v+2]=c[g+2],l[v+3]=c[g+3]},s=cr.toHalfFloat;function u(){let v=0,g=0;for(;v===0;)v=Math.random();for(;g===0;)g=Math.random();return Math.sqrt(-2*Math.log(v))*Math.cos(2*Math.PI*g)}let y={x:NaN,y:NaN,z:NaN},x={dir:new ke(.92,.39).normalize(),mean:1.8,U:1.8,adv:0,step(v){let b=.42*Math.sqrt(Math.max(this.mean,.3)/3);this.U+=.18*(this.mean-this.U)*v+b*Math.sqrt(v)*u(),this.U=Math.max(0,Math.min(this.U,this.mean*1.6+.5)),this.adv+=this.U*.85*v,a.spd.value=this.U,a.gust.value.set(this.dir.x,this.dir.y,this.adv*1.7)},at(v,g,b,S){return y.x=v,y.y=g,y.z=b,this.atPoint(y,S)},atPoint({x:v,y:g,z:b},S){let k=this.dir,z=v*k.x+b*k.y-this.adv,h=-v*k.y+b*k.x,E=m(z*.04,h*.1),M=m(z*.17+7.3,h*.24-3.1),T=.45+1*E+.35*(M-.5),A=.55+.45*Math.min(Math.max((g-i+.4)/5,0),1),H=this.U*T*A,L=(M-.5)*.45,O=Math.cos(L),C=Math.sin(L);return S.x=H*(k.x*O-k.y*C),S.y=H*(k.x*C+k.y*O),S}},_={W:o[0],H:o[1],box:null,tex:null,d:null,v:null,w0:null,uMin:{value:new ke},uSize:{value:new ke(1,1)},uTex:{value:null},uLean:{value:10},uFlut:{value:.03},init(v){this.box=v;let g=this.W*this.H;this.d=new Float32Array(g*2),this.v=new Float32Array(g*2),this.w0=new Float32Array(g);for(let b=0;b<this.H;b++)for(let S=0;S<this.W;S++)this.w0[b*this.W+S]=2*Math.PI*(1.15+.09*(m(S*.11,b*.13)-.5));this.data=new Uint16Array(g*4),this.tex=new gn(this.data,this.W,this.H,va,xn),this.tex.minFilter=this.tex.magFilter=Jt,this.tex.wrapS=this.tex.wrapT=ss,this.tex.needsUpdate=!0,this.uTex.value=this.tex,this.uMin.value.set(v.min.x,v.min.z),this.uSize.value.set(v.max.x-v.min.x,v.max.z-v.min.z)},step(v){if(!this.box)return;let{W:g,H:b,d:S,v:k,w0:z,data:h}=this,E=this.uSize.value.x/g,M=this.uSize.value.y/b,T=this.uMin.value.x,A=this.uMin.value.y,H=.38,L=.7,O=.16,C=3,D=x.dir.x,I=x.dir.y,W=x.adv,R=x.U,B=.55+.45*Math.min(Math.max((i+.4-i+.4)/5,0),1),q=.35,G=(1-q)*1.05*x.mean*x.mean*B*B,$=L*G*D,V=L*G*I,te=L*q,ne=NaN,ee=NaN,Z=NaN,re=NaN;for(let ue=0;ue<b;ue++){let se=A+(ue+.5)*M,ve=se*I,Q=se*D;for(let J=0;J<g;J++){let U=ue*g+J,F=U*2,Y=T+(J+.5)*E,fe=Y*D+ve-W,me=-Y*I+Q,ce=fe*.04,K=me*.1,oe=Math.floor(ce),ie=Math.floor(K);ce-=oe,K-=ie,ce=ce*ce*(3-2*ce),K=K*K*(3-2*K),(oe!==ne||ie!==ee)&&(ne=oe,ee=ie,f(0,p(oe,ie)));let Ee=(l[0]*(1-ce)+l[1]*ce)*(1-K)+(l[2]*(1-ce)+l[3]*ce)*K;ce=fe*.17+7.3,K=me*.24-3.1,oe=Math.floor(ce),ie=Math.floor(K),ce-=oe,K-=ie,ce=ce*ce*(3-2*ce),K=K*K*(3-2*K),(oe!==Z||ie!==re)&&(Z=oe,re=ie,f(4,p(oe,ie)));let ye=(l[4]*(1-ce)+l[5]*ce)*(1-K)+(l[6]*(1-ce)+l[7]*ce)*K,Re=R*(.45+1*Ee+.35*(ye-.5))*B,Te=(ye-.5)*.45,Le=Math.cos(Te),Me=Math.sin(Te),Be=Re*(D*Le-I*Me),lt=Re*(D*Me+I*Le),Qe=Math.sqrt(Be*Be+lt*lt),rt=z[U],zo=J>0?F-2:F,Ft=J<g-1?F+2:F,Qt=ue>0?F-2*g:F,Lt=ue<b-1?F+2*g:F,fa=S[zo]+S[Ft]+S[Qt]+S[Lt]-4*S[F],Go=S[zo+1]+S[Ft+1]+S[Qt+1]+S[Lt+1]-4*S[F+1],To=$+te*Qe*Be-rt*rt*S[F]-2*H*rt*k[F]+C*fa,Uo=V+te*Qe*lt-rt*rt*S[F+1]-2*H*rt*k[F+1]+C*Go;k[F]+=To*v,k[F+1]+=Uo*v,S[F]+=k[F]*v,S[F+1]+=k[F+1]*v;let Ro=Math.sqrt(S[F]*S[F]+S[F+1]*S[F+1]);Ro>O&&(S[F]*=O/Ro,S[F+1]*=O/Ro),h[U*4]=s(S[F]),h[U*4+1]=s(S[F+1]),h[U*4+2]=s(Qe)}}this.tex.needsUpdate=!0}},w=dh({url:n?null:t,dir:x.dir.toArray(),top:i,state:()=>[x.U,x.adv]});return{WIND:a,Wind:x,Grass:_,Cloth:w}}function hh({onReport:e,onEnd:t}){let n=document.getElementById("loading"),o=n&&n.querySelector(".fill"),a=n&&n.querySelector(".pct"),i=-1,r=0,c=0,d=0,p="loading",m=s=>{if(!Number.isFinite(s))return;r=Math.max(r,Math.min(1,s));let u=r===1?100:Math.min(99,Math.round(r*100));u!==i&&(i=u,n?.report?.(u),o&&(o.style.transform="scaleX("+u/100+")"),a&&(a.textContent=u+"%"),n&&n.setAttribute("aria-valuenow",String(u)))},l=s=>{Number.isFinite(s)&&(c=Math.max(c,s),m(c))},f=s=>{clearInterval(d),d=setInterval(()=>{if(r>=s-5e-4){clearInterval(d);return}m(Math.max(c,r+(s-r)*.08))},120)};return m(.02),e(s=>{if(s.type==="progress"&&s.total)l(.02+.43*Math.min(1,s.loaded/s.total));else if(s.type==="stage"){let u={decoding:[.45,.6],building:[.6,.76],expanding:[.78,.803],warming:[.76,.99]}[s.stage];u&&typeof s.frac=="number"?(clearInterval(d),l(u[0]+(u[1]-u[0])*Math.min(1,s.frac))):u&&(l(u[0]),f(s.stage==="warming"?.855:u[1]))}else s.type==="ready"&&(clearInterval(d),l(1))}),addEventListener("message",s=>{s.origin!==location.origin||s.source!==window.parent||!s.data||p==="done"||s.data.isola==="progress"&&typeof s.data.f=="number"&&l(Math.min(.99,s.data.f))}),{ready(){p!=="done"&&(p="done",clearInterval(d),t())},get state(){return p}}}var vh=e=>(e=Math.min(1,Math.max(0,e)),e*e*(3-2*e)),k0=e=>Math.atan2(Math.sin(e),Math.cos(e)),g5=1.9;function xh({camera:e,canvas:t,FLY:n,moving:o,groundY:a,trunk:i,onChange:r,enabled:c,lens:d=()=>{}}){let p={up:1.2,ahead:.1,lean:.46,dip:.2,nod:.09,wide:{fov:48,pitch:-.035},tall:{fov:64,pitch:-.02},open:40.2,near:.12,down:-1.15,high:.75},m=(Q=innerWidth/innerHeight)=>{let J=vh((Q-.5)/1.1),U=p.tall,F=p.wide,Y=U.fov+(F.fov-U.fov)*J,fe=2*Math.atan(Math.tan(p.open*Math.PI/180)/Q)*180/Math.PI;return{fov:Math.min(Y,Math.max(32,fe)),pitch:U.pitch+(F.pitch-U.pitch)*J}},l=0,f=null,s=()=>f?f.lens(innerWidth/innerHeight):m(),u=Q=>{Q===l&&!Q||(l=Q,d(Q,s().fov,p.near))},y=null,x=[],_="free",w=null,v=new Gc,g=new ke;function b(Q){Q.updateWorldMatrix(!0,!1);let J=Q.geometry;J.boundingBox||J.computeBoundingBox();let U=J.boundingBox.clone(),F=J.attributes.position,Y=-1/0,fe=new X,me=(U.max.x-U.min.x)*.2,ce=(U.min.z+U.max.z)/2;if(F&&F.array)for(let Ee=0;Ee<F.count;Ee++)fe.fromBufferAttribute(F,Ee),Math.abs(fe.x)<me&&fe.z>ce&&fe.y>Y&&(Y=fe.y);Number.isFinite(Y)||(Y=U.min.y+(U.max.y-U.min.y)*.4);let K=Q.matrixWorld.clone(),oe=new X(0,Y,ce+(U.max.z-ce)*.15).applyMatrix4(K),ie=new X().setFromMatrixColumn(K,2);ie.y=0,ie.normalize(),y={mat:K,inv:K.clone().invert(),bb:U,seat:oe,fwd:ie}}function S(Q,J=0){Q.updateWorldMatrix(!0,!1);let U=Q.geometry;U.boundingBox||U.computeBoundingBox();let F=U.boundingBox.clone();J&&F.expandByScalar(-J),x.push({inv:Q.matrixWorld.clone().invert(),bb:F})}let k=new X,z=new X,h=new Ke,E=new Tc,M=new X;function T(Q,J,U,F,Y){if(k.copy(U.origin).applyMatrix4(Q),z.copy(U.direction).transformDirection(Q),h.copy(J),F){let fe=new X().setFromMatrixColumn(Y,0).length(),me=new X().setFromMatrixColumn(Y,1).length(),ce=new X().setFromMatrixColumn(Y,2).length();h.min.x-=F/fe,h.max.x+=F/fe,h.min.y-=F/me,h.max.y+=F/me,h.min.z-=F/ce,h.max.z+=F/ce}return E.set(k,z),E.intersectBox(h,M)?M.applyMatrix4(Q.clone().invert()).distanceTo(U.origin):1/0}function A(Q,J,U){if(!y||!c())return!1;let F=t.getBoundingClientRect();g.set((Q-F.left)/F.width*2-1,-((J-F.top)/F.height)*2+1),e.updateMatrixWorld(),v.setFromCamera(g,e);let Y=v.ray,fe=y.seat.distanceTo(Y.origin),me=F.height/2/Math.tan(e.fov*Math.PI/360),ce=Math.max(.05,(U?14:4)*fe/me),K=T(y.inv,y.bb,Y,ce,y.mat);if(!Number.isFinite(K))return!1;for(let oe of x)if(T(oe.inv,oe.bb,Y,0,null)<K-.3)return!1;if(i()){let oe=i(),ie=Y.origin.x-oe.x,Ee=Y.origin.z-oe.z,ye=Y.direction.x,Re=Y.direction.z,Te=ye*ye+Re*Re,Le=2*(ie*ye+Ee*Re),Me=ie*ie+Ee*Ee-.6*.6,Be=Le*Le-4*Te*Me;if(Te>1e-9&&Be>0){let lt=(-Le-Math.sqrt(Be))/(2*Te);if(lt>0&&lt<K-.3&&Y.origin.y+Y.direction.y*lt<oe.top)return!1}}return!0}let H=(Q,J,U,F=new X)=>F.set(y.seat.x+y.fwd.x*U-y.fwd.z*Q,y.seat.y+J,y.seat.z+y.fwd.z*U+y.fwd.x*Q),L=()=>Math.atan2(-y.fwd.x,-y.fwd.z);function O(Q,J,U=new X){H(0,p.up+Math.sin(J)*p.nod,p.ahead,U);let F=p.lean+p.dip*vh((-J-.15)/.75);return U.x+=Math.sin(Q)*F,U.z+=Math.cos(Q)*F,U}let C=()=>{let Q=L(),{pitch:J}=m();return{pos:O(Q,J),yaw:Q,pitch:J}};function D(){let Q=new X;y.mat.decompose(new X,new xt,Q);let J=y.seat.clone().applyMatrix4(y.inv),U=H(0,0,(y.bb.max.z-J.z)*Q.z+g5+.35),F=i();if(F){let Y=U.x-F.x,fe=U.z-F.z,me=Math.hypot(Y,fe);if(me<F.r+.2){let ce=(F.r+.2)/Math.max(me,.001);U.x=F.x+Y*ce,U.z=F.z+fe*ce}}return U.y=Math.max(1.2,a(U.x,U.z)+1.8),{pos:U,yaw:n.yaw,pitch:Math.max(-.1,Math.min(.2,n.pitch))}}let I=Q=>(Q=Math.pow(Q,.85),Q*Q*Q*(Q*(6*Q-15)+10));function W(Q){let J=0;for(let ce=1;ce<Q.length;ce++)J+=Math.hypot(Q[ce].x-Q[ce-1].x,Q[ce].z-Q[ce-1].z);let U=Math.min(600,Math.max(8,Math.ceil(J/.08))),F=J/U,Y=[Q[0]],fe=1,me=0;for(let ce=1;ce<U;ce++){let K=Q[fe-1],oe=Q[fe],ie=Math.hypot(oe.x-K.x,oe.z-K.z);for(;ce*F-me>ie&&fe<Q.length-1;)me+=ie,fe++,K=oe,oe=Q[fe],ie=Math.hypot(oe.x-K.x,oe.z-K.z);let Ee=(ce*F-me)/(ie||1);Y.push({x:K.x+(oe.x-K.x)*Ee,z:K.z+(oe.z-K.z)*Ee})}if(Y.push(Q.at(-1)),Q.length>2)for(let ce=Math.ceil(2*(.4/F)**2)+6;ce--;){let K=Y[0];for(let oe=1;oe<U;oe++){let ie=Y[oe];Y[oe]={x:ie.x*.5+(K.x+Y[oe+1].x)*.25,z:ie.z*.5+(K.z+Y[oe+1].z)*.25},K=ie}}return{p:Y,L:J}}let R=.8,B=new X;function q(Q,J,U,F,Y=k0(J.yaw-n.yaw)){let fe=(F==="seated"?n.vel:B).clone().setY(0).clampLength(0,3);B.set(0,0,0),w={lens:l,T:U,from:{y:e.position.y,yaw:n.yaw,pitch:n.pitch},turn:Y,end:J,way:U?W([{x:e.position.x,z:e.position.z},...Q,{x:J.pos.x,z:J.pos.z}]):null,coast:fe,t:0,next:F}}function G(Q){let J=Q.x-y.seat.x,U=Q.z-y.seat.z,F=y.fwd,Y=-J*F.z+U*F.x,fe=J*F.x+U*F.z,me=i(),ce=Y<0?-1:1,K=[];if(fe<.9&&!(Math.abs(Y)<1.2&&fe>.2)){if(me){let oe=H(ce*2.1,0,-.3),ie=oe.x-Q.x,Ee=oe.z-Q.z,ye=Math.min(1,Math.max(0,((me.x-Q.x)*ie+(me.z-Q.z)*Ee)/(ie*ie+Ee*Ee||1)));Math.hypot(Q.x+ie*ye-me.x,Q.z+Ee*ye-me.z)<1.1&&(ce=-ce)}(Math.abs(Y)<1.6||fe<-.6)&&K.push(H(ce*2.15,0,-.3)),K.push(H(ce*1.35,0,.95))}else fe>1.1&&K.push(H(Math.max(-.5,Math.min(.5,Y)),0,.9));return{list:K,way:ce}}function $(){let{list:Q,way:J}=G(e.position),U=C(),F=k0(U.yaw-n.yaw);Math.abs(F)>2.6&&F*J>0&&(F-=J*2*Math.PI);let Y=0,fe=e.position;for(let me of[...Q,U.pos])Y+=Math.hypot(me.x-fe.x,me.z-fe.z),fe=me;q(Q,U,Math.min(7.2,Math.max(2.9,1.6+.85*Math.pow(Y,.62),2.2+.75*Math.abs(F))),"seated",F)}function V(Q,J=null){if(!(!(y||J)||_==="in"||_==="seated")){if(f=J,_="in",r(!0),f){let U=f.pose(innerWidth/innerHeight),F=k0(U.yaw-n.yaw);q([],U,Q?0:f.lasts(e.position.distanceTo(U.pos),Math.abs(F)),"seated",F),Q&&ne(0);return}Q?(q([],C(),0,"seated"),ne(0)):$()}}function te(){if(_!=="seated"&&_!=="in")return;if(f){q([],f.out(n),f.up,"free"),_="out",r(!1);return}let Q=_==="seated"||e.position.distanceTo(y.seat)<1.6,J=D(),U=Q?[]:G(e.position).list;q(U,J,Q?1.7:2.2,"free"),_="out",r(!1)}function ne(Q){if(_!=="free"){if((_==="seated"||_==="in")&&o()&&te(),n.vel.set(0,0,0),w){let J=w;J.t=Math.min(J.T,J.t+Q);let U=J.T>0?J.t/J.T:1,F=I(U),{from:Y,end:fe}=J;if(U<1){let{p:me}=J.way,ce=J.t<R?J.t*(1-J.t/R)**3:0,K=F*(me.length-1),oe=Math.min(me.length-2,Math.floor(K)),ie=K-oe;B.copy(e.position),e.position.set(me[oe].x+(me[oe+1].x-me[oe].x)*ie+J.coast.x*ce,Y.y+(fe.pos.y-Y.y)*F,me[oe].z+(me[oe+1].z-me[oe].z)*ie+J.coast.z*ce),Q>0&&B.subVectors(e.position,B).divideScalar(Q),n.yaw=Y.yaw+J.turn*F,n.pitch=Y.pitch+(fe.pitch-Y.pitch)*F}else e.position.copy(fe.pos),n.yaw=Y.yaw+J.turn,n.pitch=fe.pitch,B.set(0,0,0);n.lookX=n.lookY=0,u(J.lens+((J.next==="seated"?1:0)-J.lens)*F),e.rotation.set(n.pitch,n.yaw,0,"YXZ"),J.t>=J.T&&(_=J.next,w=null,f&&(_==="free"?f=null:f.settle()));return}_==="seated"&&(u(1),f?f.keep(n,Q,e.position):(n.pitch=Math.max(p.down,Math.min(p.high,n.pitch)),O(n.yaw,n.pitch,e.position)),e.rotation.set(n.pitch,n.yaw,0,"YXZ"))}}let ee=null,Z=null,re=0,ue=0,se=!1;t.addEventListener("pointerdown",Q=>{Q.isPrimary&&Q.button===0&&(Z={id:Q.pointerId,x:Q.clientX,y:Q.clientY,t:performance.now()})}),addEventListener("pointerup",Q=>{let J=Z;if(Z=null,!J||Q.pointerId!==J.id)return;let U=Q.pointerType!=="mouse",F=U?12:6;Math.hypot(Q.clientX-J.x,Q.clientY-J.y)>F||performance.now()-J.t>600||(_==="free"&&A(Q.clientX,Q.clientY,U)?V(!1):_==="free"&&ee&&(g.set(Q.clientX/innerWidth*2-1,1-Q.clientY/innerHeight*2),e.updateMatrixWorld(),v.setFromCamera(g,e),ee.hit(v.ray)&&V(!1,ee)))}),t.addEventListener("pointermove",Q=>{if(Q.pointerType!=="mouse"||Q.buttons){se&&ve(!1);return}let J=Q.clientX,U=Q.clientY,F=()=>{re=performance.now(),ve(_==="free"&&A(J,U,!1))};clearTimeout(ue),performance.now()-re>60?F():ue=setTimeout(F,60)}),t.addEventListener("pointerleave",()=>ve(!1));function ve(Q){Q!==se&&(se=Q,document.body.classList.toggle("over-bench",Q))}return{addBench:b,addOccluder:S,get offer(){return ee},set offer(Q){ee=Q},tick:ne,sit:V,stand:te,pose:C,headAt:O,holds:()=>_!=="free",release(){_!=="free"&&(_="free",w=null,u(0),r(!1),f=null)},refit(){l&&d(l,s().fov,p.near)},lens:m,get state(){return _},get place(){return f},ready:()=>!!y&&c(),far:Q=>y?Math.hypot(Q.x-y.seat.x,Q.z-y.seat.z):1/0,get info(){return y&&{seat:y.seat.toArray(),fwd:y.fwd.toArray(),ground:a(y.seat.x,y.seat.z)}},LOOK:p}}function gh(e,t){let n=e.matrixWorld.clone().invert(),o=new ze,a=Ds(n),i=new At,r=new Ke,c=new X,d=new X,p=[],m=new WeakMap;function l(x){if(!x.isPerspectiveCamera||x.isArrayCamera||!e.visible)return 0;x.updateWorldMatrix(!0,!1),o.multiplyMatrices(n,x.matrixWorld),c.setFromMatrixPosition(o);let _=c.z>t.z[1]?1:c.z<t.z[0]?-1:0;if(!_||c.y<.2||c.y>3.2)return 0;let w=t.z[_>0?1:0];if(Math.abs(c.z-w)>5)return 0;o.multiply(x.projectionMatrixInverse);for(let v=0;v<4;v++)if(d.set(v&1?1:-1,v&2?1:-1,-1).applyMatrix4(o),(d.z-w)*_<.1||(d.sub(c),d.z*_>=0)||(d.multiplyScalar((w-.4*_-c.z)/d.z).add(c),!(d.x>t.x[0]+.6&&d.x<t.x[1]-.6&&d.y>-.35&&d.y<3.3)))return 0;return _}function f(x){x?.visible&&(x.visible=!1,p.push(x))}function s(x,_){if(!x.visible||x.castShadow||!x.geometry.boundingBox)return;let w=m.get(x);w||(x.updateWorldMatrix(!0,!1),w=x.geometry.boundingBox.clone().applyMatrix4(o.multiplyMatrices(n,x.matrixWorld)),m.set(x,w)),(_>0?w.max.z<t.z[1]-1.5:w.min.z>t.z[0]+1.5)&&f(x)}function u(x,_,w,v){let g=l(x);if(g){if(f(_),v){o.multiplyMatrices(x.projectionMatrix,x.matrixWorldInverse).multiply(e.matrixWorld),i.setFromProjectionMatrix(o);let b=t.z[g>0?1:0],S=(k,z)=>{!k.visible||!k.geometry.boundingBox||(r.copy(a.local(k,z)),g>0?r.min.z=Math.max(r.min.z,b-.45):r.max.z=Math.min(r.max.z,b+.45),(r.isEmpty()||!i.intersectsBox(r))&&a.omit(k))};for(let{mesh:k,drift:z}of v)S(k,z);for(let k of w)S(k.mesh,1.05);return}for(let b of w)s(b.mesh,g)}}function y(){for(a.end();p.length;)p.pop().visible=!0}return{covered:l,begin:u,end:y}}var wh=[.003,.006],z0=6e3;function yh({camera:e,size:t=512,share:n=.05,knobs:o={}}){let a=[],i=[],r=new X,c=new X;function d(l,f=0){l.geometry.boundingSphere||l.geometry.computeBoundingSphere(),a.some(s=>s.o===l)||a.push({o:l,least:f})}function p(){if(o.lakeLevels===!1)return;let l=.5*t*Math.abs(e.projectionMatrix.elements[5])/n;for(let{o:f,least:s}of a){let u=f.geometry,y=u.index,x=u.boundingSphere;f.getWorldScale(c);let _=r.copy(x.center).applyMatrix4(f.matrixWorld).distanceTo(e.position)-x.radius*Math.max(c.x,c.y,c.z),w=y;for(let{error:v,index:g}of f.userData.lod?.fine||[])g.count<w.count&&(v<=s||_>v*l)&&(w=g);w!==y&&(i.push(f,y),u.setIndex(w))}}function m(){for(;i.length;){let l=i.pop();i.pop().geometry.setIndex(l)}}return{add:d,mirror:p,main:m,list:a}}var T0=5e4,bh=e=>e.isInterleavedBufferAttribute?e.data:e,R0=e=>{let t=e.getWorldScale(new X);return Math.max(t.x,t.y,t.z)||1};function Sh(e,t){let n=new Set;for(let a of t){for(let i of Object.values(a.geometry.attributes))n.add(bh(i));a.geometry.index&&n.add(a.geometry.index)}let o=[];return e.traverse(a=>{a.isMesh&&a.geometry&&Object.values(a.geometry.attributes).some(i=>n.has(bh(i)))&&o.push(a)}),o}function _h(e,t,{workerUrl:n,ratio:o=.2,error:a=.03,far:i=null,farOnly:r=[],keep:c=new Set}){return new Promise((d,p)=>{let m;try{m=new Worker(n,{type:"module"})}catch(x){p(x);return}let l=[],f=performance.now(),s=0,u=(x,_,w,v)=>{let g=x.geometry,b=g.index,S=g.attributes.position;if(!b||!b.array||!S||g.groups.length)return;let k=S.count,z=new Float32Array(k*3);for(let E=0;E<k;E++)z[E*3]=S.getX(E),z[E*3+1]=S.getY(E),z[E*3+2]=S.getZ(E);let h=new Uint32Array(b.array);l.push({id:s,o:x,level:_,before:h.length/3,n:k}),m.postMessage({id:s++,index:h,positions:z,target:Math.max(3,Math.floor(h.length*w/3)*3),error:v/R0(x),lock:_==="near"},[h.buffer,z.buffer])};for(let x of e)u(x,"near",x.userData.lightenRatio||o,x.userData.lightenError||a),i&&u(x,"far",i.ratio,i.error);if(i)for(let x of r)u(x,"far",i.ratio,i.error);if(!l.length){m.terminate(),d([]);return}let y=new Map;m.onerror=x=>{m.terminate(),p(x.error||new Error(x.message))},m.onmessage=({data:{id:x,index:_}})=>{if(y.set(x,_),y.size<l.length)return;m.terminate();for(let g of t)g.geometry.dispose();let w=new Map;for(let g of l){let b=y.get(g.id),S=new be(g.n<=65536?new Uint16Array(b):b,1),k=g.o.userData.lod||(g.o.userData.lod={near:g.o.geometry.index,far:null,on:"near"});g.level==="near"?(g.o.geometry.setIndex(S),k.near=S):k.far=S;let z=w.get(g.o)||w.set(g.o,[g.o.name,g.before,g.before,g.before]).get(g.o);z[g.level==="near"?2:3]=b.length/3}for(let g of t)c.has(g.geometry)||Ma(g,new Set);let v=[...w.values()];v.forEach(g=>g.push(Math.round(performance.now()-f))),d(v)}})}function Ti(e){return e.filter(t=>t.geometry.index&&t.geometry.index.array&&t.geometry.attributes.position&&!t.geometry.groups.length).map(t=>{let n=t.geometry.attributes.position,o=n.count,a=new Float32Array(o*3);for(let i=0;i<o;i++)a[i*3]=n.getX(i),a[i*3+1]=n.getY(i),a[i*3+2]=n.getZ(i);return{o:t,positions:a,index:new Uint32Array(t.geometry.index.array),n:o,scale:R0(t)}})}function Eh(e,{workerUrl:t,ratio:n=.04,error:o=.4,fine:a=null,later:i=r=>r()}){return new Promise((r,c)=>{let d;try{d=new Worker(t,{type:"module"})}catch(s){c(s);return}let p=performance.now(),m=new Map,l=[];for(let s of e)if(s.before=s.index.length/3,n&&l.push({j:s,ratio:n,error:o}),a)for(let u of a.errors)l.push({j:s,ratio:0,error:u,fine:!0});let f=l.length;if(!f){d.terminate(),r([]);return}d.onerror=s=>{d.terminate(),c(s.error||new Error(s.message))},d.onmessage=({data:{id:s,index:u}})=>{let{j:y,error:x,fine:_}=l[s],w=new be(y.n<=65536?new Uint16Array(u):u,1),v=m.get(y)||m.set(y,[y.o.name,y.before,0]).get(y),g=y.o.userData.lod||(y.o.userData.lod={near:y.o.geometry.index,far:null,on:"near"});if(_?((v.fine||={})[x]=u.length/3,u.length<g.near.count/2&&((g.fine||=[]).push({error:x,index:w}),g.fine.sort((b,S)=>b.error-S.error))):(g.far=w,v[2]=u.length/3),--f===0){if(d.terminate(),a)for(let{o:S}of e){let{near:k,fine:z}=S.userData.lod;z&&i(()=>H0(S,a.moving.includes(S)?z.at(-1).index:k))}let b=[...m.values()];b.forEach(S=>S.push(Math.round(performance.now()-p))),r(b)}},l.forEach(({j:s,ratio:u,error:y},x)=>{let _=l[x+1]?.j!==s,w=_?s.index:s.index.slice(),v=_?s.positions:s.positions.slice();d.postMessage({id:x,index:w,positions:v,target:Math.max(3,Math.floor(s.before*u)*3),error:y/s.scale,lock:!1},[w.buffer,v.buffer]),_&&(s.index=s.positions=null)})})}var w5=e=>{let t=e.getWorldScale(new X),n=Math.max(t.x,t.y,t.z);return n/Math.min(t.x,t.y,t.z)<1.01?null:t.toArray().map(o=>o/n)};function L0(e){return e.filter(t=>(t.userData.lod?.near||t.geometry.index)?.array&&t.geometry.attributes.position&&!t.geometry.groups.length).map(t=>{let n=t.geometry,o=n.attributes.position.count,a=i=>{let r=new Float32Array(o*i.itemSize);for(let c=0,d=0;c<o;c++)for(let p=0;p<i.itemSize;p++)r[d++]=i.getComponent(c,p);return r};return{o:t,n:o,index:new Uint32Array((t.userData.lod?.near||n.index).array),positions:a(n.attributes.position),scale:R0(t),stretch:w5(t),attributes:Object.keys(n.attributes).filter(i=>i!=="position"&&!/^(_tree_id|_height|_phase|aDye|aCloth)$/.test(i)).map(i=>({name:i,size:n.attributes[i].itemSize,array:a(n.attributes[i])}))}})}function qr(e,t=3e3,n=()=>!1){let o=new Map,a=[];e.traverse(r=>{r.isMesh&&o.set(r.geometry,(o.get(r.geometry)||0)+1)});let i=r=>{for(;r;r=r.parent)if(r.userData.graded)return!0;return!1};return e.traverse(r=>{let c=r.geometry;!r.isMesh||!r.frustumCulled||/grass/.test(r.name)||r.isSkinnedMesh||r.isInstancedMesh||r.isBatchedMesh||c.isInstancedBufferGeometry||Array.isArray(r.material)||!c.index||(r.userData.lod?.near||c.index).count<t*3||c.groups.length||c.morphAttributes.position||c.drawRange.start||c.drawRange.count!==1/0||r.onBeforeRender!==ga.prototype.onBeforeRender||o.get(c)>1||c.userData.dynamic||r.userData.dynamic||r.userData.lod?.fine||Object.values(c.attributes).some(d=>d.isInstancedBufferAttribute||d.usage===ls)||i(r)||n(r)||a.push(r)}),a}function A0(e,{workerUrl:t,errors:n=[.003,.006,.01,.02],each:o=()=>{}}){return new Promise((a,i)=>{if(!e.length){a([]);return}let r;try{r=new Worker(t,{type:"module"})}catch(l){i(l);return}let c=[],d=performance.now(),p=0,m=()=>{let{o:l,index:f,positions:s,attributes:u,scale:y,stretch:x}=e[p];r.postMessage({mesh:{index:f,positions:s,attributes:u,scale:y,stretch:x,errors:n,keep:l.userData.keepThin??.5}})};r.onerror=l=>{r.terminate(),i(l.error||new Error(l.message))},r.onmessage=({data:l})=>{let f=e[p],s=f.o.userData.lod||={near:f.o.geometry.index,far:null,on:"near"},u=s.near.count,y=[f.o.name,f.index.length/3,u/3];l.forEach((x,_)=>{x.length>u/1.5||(u=x.length,y.push(u/3),(s.fine||=[]).push({error:n[_],index:new be(f.n<=65536?new Uint16Array(x):x,1)}))}),c.push(y),o(f),f.index=f.positions=f.attributes=null,++p<e.length?m():(r.terminate(),c.ms=Math.round(performance.now()-d),a(c))},m()})}function H0(e,t){let n=null;e.userData.castIndex=t,e.onBeforeShadow=()=>{n=e.geometry.index,e.geometry.setIndex(t)},e.onAfterShadow=()=>{n&&e.geometry.setIndex(n),n=null}}function Mh(e=!1){let t=[],n=new Float64Array(16);return{add:o=>{t.push(o)},get waiting(){return t.length},look({matrixWorld:{elements:o}}){let a=0;for(let i=0;i<16;i++)a=Math.max(a,Math.abs(o[i]-n[i])),n[i]=o[i];if(e||a>.002)for(;t.length;)t.shift()()}}}function An({at:e=80,back:t=65}){let n=[],o=new X,a=new X;function i(f){f.geometry.boundingSphere||f.geometry.computeBoundingSphere(),n.push(f)}let r=!1;function c(f){r=!1;for(let s of n){let u=s.userData.lod;if(!u||!u.far)continue;o.copy(s.geometry.boundingSphere.center).applyMatrix4(s.matrixWorld),s.getWorldScale(a);let y=o.distanceTo(f.position)-s.geometry.boundingSphere.radius*Math.max(a.x,a.y,a.z);u.on==="near"&&y>e?(s.geometry.setIndex(u.far),u.on="far",r=!0):u.on==="far"&&y<t&&(s.geometry.setIndex(u.near),u.on="near",r=!0)}}function d(f){return c(f),r}function p(){for(let f of n){let s=f.userData.lod;s&&s.far&&s.on==="near"&&f.geometry.setIndex(s.far)}}function m(){for(let f of n){let s=f.userData.lod;if(s&&s.far&&s.on==="near"){let u=s.drawn||s.near;f.geometry.index!==u&&f.geometry.setIndex(u)}}}function l(f,s,u=1/3){for(let y of n){let x=y.userData.lod;if(!x.fine)continue;o.copy(y.geometry.boundingSphere.center).applyMatrix4(y.matrixWorld),y.getWorldScale(a);let _=o.distanceTo(f.position)-y.geometry.boundingSphere.radius*Math.max(a.x,a.y,a.z),w=x.on==="far"?x.far:x.near;for(let{error:v,index:g,from:b=0}of x.fine)g.count<w.count&&_>(x.drawn===g?.9:1)*Math.max(b,v*s/u)&&(w=g);x.drawn=w,y.geometry.index!==w&&y.geometry.setIndex(w)}}return{add:i,update:d,meshes:n,mirror:p,main:m,eye:l}}var dn=typeof WebAssembly=="object"&&il.supported,_o=dn?il:(await import("./meshopt_decoder_reference.module-4HGMMLP2.js")).MeshoptDecoder;dn||console.warn("WebAssembly is unavailable here: the world decodes in plain JS (slower)");var co="v926",J0="9f83aca2",Ih,y5=new Promise(e=>{Ih=e}),We=new URLSearchParams(location.search).has("dev");We&&document.body.classList.add("dev");var qh=Promise.resolve(Xm).then(au),_e=new URLSearchParams(location.search),ao=matchMedia("(hover: none) and (pointer: coarse)").matches,Fe={lodOff:!1,lodRangeOff:!1,mirrorKeep:void 0,kuwLoop:!1,shadow:0,noMirror:!1,mirrorEveryFrame:!1,shadowEveryFrame:void 0,shadowHold:!1,mirrorHold:void 0,mirrorHoldMode:"direction",shadowCache:!0};window.KNOBS=Fe;Fe.slim=o1;var ra=_e.has("capture")?null:nd(),ec=oi&&!ra;ra&&Jm();var{WORLD_URL:Gh,GLB_URL:Uh,GLB_ABS:C0,GLB_BYTES:kh,halfMeadow:b5,MEADOW_URL:S5,MEADOW_ABS:_5,MEADOW_SOURCE:Ki,MEADOW_REST_URL:E5,MEADOW_REST_ABS:Vh}=Zf(_e,We,ao&&dn);window.WORLD_URL=Gh;var la=hh({onReport:Qm,onEnd:()=>{Eo.readyAt||(Eo.readyAt=performance.now()),setTimeout(()=>document.body.classList.add("ready"),oi?1800:300)}}),tc,$h=new Promise(e=>{tc=e}),jh=async e=>{let t=ec?await ed(C0,co,kh):null;return pt(()=>Rs({url:Uh,abs:C0,blob:t,size:kh,asked:e,cache:!Gh&&!We&&!t?"background":!1},(n,o)=>{wt({type:"progress",loaded:n,total:o}),o-n<25e4&&tc()}),"the island",ws)},Kh=e=>(console.error("island_world.glb failed to load",e),ln("The island could not load."),null),M5=performance.now(),Xh=null,zh=ec?null:new Promise(e=>{Xh=e}),oc=ec?null:jh(Xh).catch(Kh),Yh=yf(co),k5=ao&&!(We&&_e.has("phonesky"))?Sf(!0,J0):null;zh&&await Promise.race([zh,new Promise(e=>setTimeout(e,100))]);var ge=(()=>{try{return new Dc({powerPreference:ao?"high-performance":"default",antialias:_e.has("aa"),preserveDrawingBuffer:_e.has("capture")})}catch(e){throw ln("This browser could not start WebGL 2 for the island."),e}})();ge.debug.checkShaderErrors=We;oc||=jh().catch(Kh);var F0=()=>pt(ll(()=>import("./ktx2-loader-3FGZJ36M.js"),"the texture reader"),"the texture reader",ws),Qh=/island_world_phone/.test(Uh),Ii=iu(ge),Zh=async(e,t)=>Ii?new Ps:Object.assign(new(await e).KTX2Loader().setWorkerLimit(tl).setTranscoderPath(new URL("./basis/",location.href).href).detectSupport(ge),{early:t}),nc=Qh&&!Ii?F0():null,z5=nc&&bf();for(let e of[nc,window.GRIDS_FETCH])e?.catch(()=>{});ao&&y0(ge,4);lf(ge,{size:ao?512:1024});mf(ge,ao?512:1024);uf(ge);Hp(ge,()=>la.state!=="done"?!1:($0.last&&!(ra&&performance.now()-Se.ready<6e4)&&od({...$0.last,hour:uo?.turn??0,bench:qe.state!=="free"&&!qe.place}),!0));ge.shadowMap.enabled=!0;ge.shadowMap.type=hc;var T5=e=>pt(()=>import("./detect-gpu-N7LOP73L.js"),"the table of GPUs").then(t=>t.getGPUTier(e)),un=!ao&&!_e.get("tier")&&!_e.has("capture")?await Sa(T5({glContext:ge.getContext(),benchmarksURL:"./gpu-benchmarks"}).catch(()=>null),"the table of GPUs",4e3):null,ac=!!(un&&un.type==="BENCHMARK"&&un.tier<=1),R5=ac||!dn;dn||console.info("no WebAssembly (the JavaScript optimizer is blocked here): the light tier");un&&console.info(`gpu: ${un.gpu||"?"} rank ${un.tier} (${un.type})${un.fps?" (~"+un.fps+" fps in the table)":""}${ac?" - the light tier":""}`);var Jh=!1,ko=Yp({renderer:ge,q:_e,touchFirst:ao,dev:We,knobs:Fe,mirrorTarget:()=>fo&&fo.userData.mirror,onDprChange:()=>{Jh&&_t.resize()},light:R5,hooks:{samples:e=>{let t=_t.samples;return _t.setSamples(e),t},kuwHalf:e=>{let t=_t.kuwaharaHalf;return _t.setKuwaharaHalf(e),t},bladeNear:e=>{let t=Yr.value;return Yr.value=e,As({near:e,far:Zi.value,from:ia.value.x,to:ia.value.y,feet:Ji.value}),t}}}),he=ko.memory,Eo=ko.TIER;he&&y0(ge,4);window.TIER=Eo;window.applyDpr=ko.applyDpr;Object.assign(ge.domElement.style,{display:"block",width:"100%",height:"100%",objectFit:"cover"});ge.setDrawingBufferSize(innerWidth,innerHeight,ko.fitDpr(ko.dpr));addEventListener("resize",ko.requestResize);ge.toneMapping=bc;ge.outputColorSpace=Lo;document.getElementById("app").appendChild(ge.domElement);var xe=new $o;_e.has("noorder")||d1(De,ge,xe);var I0=null,Dt=hp(),e2=e=>{let t=window.HOUSE_WALK;return t?.ajar?t.windows?.glass(e)||null:na?.from(e.position)?na:null},L5=Wd(xe,Yo,Fe,e2,()=>K0,Dt,e=>Fe.storeys!==!1&&window.HOUSE_WALK?.ajar&&window.HOUSE_WALK.storeys?.from(e)||null,e=>I0?.from(e.position)?I0:null);xe.background=new jt("#8b95ab");xe.fog=new Bc("#98a0b2",900,3400);var q0={value:null},Qr={value:new X(.84,.242,.485).normalize()},rc={value:1},Th=window.GRIDS_FETCH,Wn=await pt(ll(async()=>{let e=Th||fetch("./world-grids.bin?v="+co);Th=null;let t=await e;if(!t.ok)throw new Error("world-grids.bin "+t.status);return nu(await t.arrayBuffer())},"the ground"),"the ground",ws).catch(e=>{throw ln("The island could not load."),e});I0=Tp(Wn.island);var A5=Mp(Wn.island),rr={...Wn.profile,originalGround:Wn.ground},yt=Uf?Vf(Wn.island,.02,{trunk:Ko}):null,t2=rr.offsets[ae.nodes.house],Pe={state:"idle",pending:!1,door:null,load:()=>{}},Tt={value:1};for(let e of Object.values(ti.views))for(let t of["eye","target"])e[t][1]+=t2;var sa=[],Xi={value:wf(new Cc,"./interior-warm.webp?v="+J0,"the room's paint")};he&&(Xi.value.userData.halved=!0);sa.push(Xi.value);Xi.value.colorSpace=Lo;var ca=_e.has("capture")||matchMedia("(prefers-reduced-motion: reduce)").matches,H5=!he&&(!ca||We||_e.has("capture")),$t=_f({scene:xe,build:J0,plate:k5,phone:he&&!(We&&_e.get("phonesky")==="0"),visibleSun:Qr,visibleSunOn:rc,billow:H5,still:ca,halve:e=>{he?Ws(e,1024):We&&_e.get("sky")==="half"&&Ws(e,1024)}});sa.push($t.panoTex);$t.billowTex&&sa.push($t.billowTex);q0.value=$t.panoTex;window.SKY=$t;var o2=mh({canvas:ge.domElement}),{camera:de,controls:sc,heroFov:n2,HORIZON:ic,applyHorizon:Yi,LOOKAT:qi,setCamMode:a2,restoreHero:lc,restoreDefault:r2}=o2,cc=e=>(...t)=>(qe.release(),e(...t));window.LOOKAT=cc(qi);window.restoreHero=cc(lc);window.restoreDefault=cc(r2);var{COLLIDE:lo,groundY:Je,registerBox:Rh,registerLine:D5,buildGroundGrid:B5,collideCamera:s2}=Kp({camera:de,grid:Wn.island}),Gi=Wp({groundY:Je});window.COLLIDE=lo;window.groundY=Je;var Mo=Xp({camera:de,controls:sc,groundY:Je,locked:()=>Pe.pending,canvas:ge.domElement,hud:document.getElementById("hud"),stickEl:document.getElementById("stick"),collideCamera:(e,t)=>{qe.holds()||s2(e,t)},fov0:n2(innerWidth/innerHeight),touchFirst:ao,onHeroKey:()=>{qe.release(),lc()}});o2.bindFly(Mo);var{FLY:Ct,MOVE:G0,fly:i2,walk:l2}=Mo;await new Promise(e=>setTimeout(e,0));var Rt=Eu({scene:xe,camera:de,groundY:Je,still:ca,lightTier:he,wind:()=>St.gust.value});window.LIFE=Rt;await new Promise(e=>setTimeout(e,0));var c2=[],Ui=null,D0=(e,...t)=>{Ui?Ui[e](...t):c2.push([e,t])},W5=()=>pt(()=>import("./songbird-XNXGHOUL.js"),"the goldfinch").then(async({createSongbird:e})=>{let t=e({scene:xe,camera:de,groundY:Je,obstacles:lo,still:_e.has("capture"),calm:ca&&!_e.has("capture"),sunward:Qr,visitor:()=>({seated:qe.state==="seated"&&!qe.place||et?.seated,indoors:!!window.HOUSE_WALK?.walking,free:la.state==="done"}),hour:()=>uo?.dark?1:0});for(let[n,o]of c2)t[n](...o);t.root.visible=t.shade.visible=!1;{let n=[];for(let o of[t.root,t.shade])o.traverse(a=>a.isMesh&&n.push(a));await _t.prepare(xe,de,n)}window.SONGBIRD=Ui=t}).catch(e=>console.warn("the goldfinch did not come",e));window.MOVE=G0;var f2=()=>Mo.KEYS.w||Mo.KEYS.a||Mo.KEYS.s||Mo.KEYS.d||!!(G0.f||G0.r),qe=xh({camera:de,canvas:ge.domElement,FLY:Ct,groundY:Je,trunk:()=>lo.trunk,moving:f2,enabled:()=>la.state==="done"&&Ct.on&&!Pe.pending,lens:(e,t,n)=>{ic.hold=1-e;{let o=window.HOUSE_WALK?.within?.08:lo.close?w0:1.5;de.near=o+(n-o)*Math.min(1,e*2.4)}de.fov=Ct.fov0+(t-Ct.fov0)*e,Yi()},onChange:e=>{document.body.classList.toggle("seated",e),qe.place?(qe.place.dim(e),P5()):N5(e)}});We&&(window.OPENING=la,window.SEAT=qe);var uo=null,U0=null;function N5(e){uo?uo.sit(e):e&&fc()}function fc(){return mn?U0||=pt(()=>import("./hours-XBEGRPBR.js"),"the hours").then(({createHours:e})=>{let t=[];return xe.traverse(n=>{n.material?.name?.startsWith(ae.prefixes.houseWindow)&&n.geometry.attributes.position.count===4&&t.push(n)}),e({renderer:ge,scene:xe,camera:de,sky:$t,sea:fo,sun:Bn,oilSun:at,shadow:Ne,post:_t,seat:qe,groundY:Je,panes:t,home:xe.getObjectByName(ae.nodes.house),house:()=>window.HOUSE_WALK,warpAt:eo.has("warp")?n=>w2(n,jr):null,life:Rt,phone:he,still:ca})}).then(e=>(uo=e,We&&(window.HOURS=e),e.sit(!qe.place&&(qe.state==="in"||qe.state==="seated")),e)).catch(e=>{U0=null,console.warn("the hours did not load",e)}):null}var Vi=null,Lh=null;function P5(){let e=qe.place;mn&&(Lh||=pt(()=>import("./loft-sights-J6DJRNFX.js"),"the loft's sights").then(({createLoftSights:t})=>{Vi=t({renderer:ge,scene:xe,camera:de,sea:fo,post:_t,groundY:Je,still:ca,pose:e.pose(innerWidth/innerHeight),hour:()=>uo?.turn??0,sails:()=>((uo?.on?uo.U.uDrift.value:0)+$t.shift.value)*2*Math.PI,swell:$t.grown,plate:$t.panoTex,leaper:Rt?.leap,phone:he}),We&&(window.LOFTDAY=Vi)}).catch(t=>{Lh=null,console.warn("the loft's sights did not load",t)}))}var B0=null,Ah=!1,W0=null,Hh=!1;function O5(){let e=window.HOUSE_WALK?.foot>2.6;e&&!Hh&&(Hh=!0,pt(()=>import("./loft-seat-LYR4YN5I.js"),"the seat in the loft").then(o=>{W0=o.loftSeat({walk:window.HOUSE_WALK,still:ca,free:()=>la.state==="done"&&!Pe.pending,taken:()=>!!et?.busy||Ao().asks}),We&&(window.LOFTSEAT=W0)}).catch(o=>console.warn("no cushions to sit on",o)));let t=qe.place||(e?W0:null),n=(t||qe).far(de.position);if(!t&&n<16&&!U0&&qe.ready()&&!_e.has("capture")&&fc(),B0)return B0.near(n,t,de.position);Ah||!(t||n<16&&qe.ready())||(Ah=!0,pt(()=>import("./bench-prompt-CTMAQKX2.js"),"the words by the bench").then(({createBenchPrompt:o})=>{B0=o({seat:qe,touch:ao,taken:()=>!!et?.busy||!!window.HOUSE_WALK?.walking||Ao().asks||!!document.querySelector(".seat-chip.on")})}).catch(o=>console.warn("no words by the bench",o)))}var V0=!1,$0=ad({camera:de,fly:Ct,free:()=>la.state==="done"&&Ct.on&&qe.state==="free"&&!et?.busy&&!Pe.pending&&!window.SCROLL?.busy&&!window.HOUSE_WALK?.guiding&&!window.HOUSE_WALK?.climbing}),Pi=null,Oi=null,qo=null,Ri=[],Bt=[Rt.insects.mesh,Rt.insects.wings],j0,K0=[],na=null,Li=null,cn=An({at:38,back:32}),Vr=An({at:54,back:51}),u2=An({at:34,back:28}),Ci=An(he?{at:45,back:40}:{at:90,back:80}),Fo=he&&dn&&!_e.has("fulldetail")?[]:null,C5=he&&dn&&!_e.has("fulldetail"),aa=!he&&dn&&!(We&&_e.get("mirrorlod")==="0")?[]:null,Ai=aa?yh({camera:de,knobs:Fe}):null,Dh=[.003,.01],m2=aa?An({at:1/0,back:-1/0}):null,Qi=he&&!_e.has("fullmeadow"),Yt=[],fo=null,mn=null,d2=Cs(2.45,rr),{WIND:St,Wind:Xr,Grass:bt,Cloth:Ce}=ph({islandTop:d2,clothWorkerUrl:new URL("./cloth-worker.js?v="+co,import.meta.url).href,syncCloth:_e.has("syncCloth"),field:he?[96,48]:[160,80]});Ce.eye=de.position;Ce.start();var{Tree:Wt,TREE_VOLUME:F5,BARK_DECL:I5,BARK_GIRTH:q5}=ch({wind:()=>Xr,collide:lo}),G5=Yh.crown,U5=Yh.foot,V5={value:new jt(.269,.1863,.1262)},Bh=null,Io=null,p2=null,sr=Rp(he?{keep:.4,mirrorKeep:.3,scale:1.38,mirrorScale:1.38,far:{keep:.22,from:28,to:44,scale:1.4}}:{keep:1,mirrorKeep:.56,scale:1.1,mirrorScale:1.75}),Zi={value:he?.06:.25},ia={value:new ke(he?6:5,he?60:38)},Yr={value:he?.2:1},h2={value:he?2.04:1e3},Ji={value:he?.26:0};As({near:Yr.value,far:Zi.value,from:ia.value.x,to:ia.value.y,feet:Ji.value});var el=e1[he?"phone":"desk"],v2={value:new ke(...el.bare)},x2={value:new tt(...el.kin)},$5={value:new ke(...el.rise)};ul(el.bare);We&&(window.NEARGRASS={BARE:v2,KIN:x2,setBare:ul,near:e=>{Yr.value=e,As({near:e,far:Zi.value,from:ia.value.x,to:ia.value.y,feet:Ji.value})}});var fn=he?An({at:80,back:65}):null,tr=he?An({at:1/0,back:-1/0}):null,Gr=null,$r=Mh(_e.has("capture"));window.CROWN=Io;var Dn={level:{value:.02}};_d(qh,Dn.level);var jr=new Ke,at=Qr,Ne={map:{value:null},near:{value:null},matrix:{value:new ze},size:{value:new ke(2048,2048)},on:{value:0},lite:{value:he&&!_e.has("fulldetail")&&!(We&&_e.get("shlite")==="0")?1:0}},g2={value:0},$i={value:1},uc={value:he?.35:.25},X0={c:{value:new X},h:{value:new X(1,1,1)}},or=null,So={c:{value:new tt(0,0,1,0)},half:{value:new ke(0,0)},hc:{value:new tt(0,0,1,0)},hh:{value:new ke(0,0)}};function w2(e,t){let n=[.6436,-.7654],o=[-.7654,-.6436],a=e.x+1.75,i=e.z+4.387,r=a*n[0]+i*n[1],c=a*o[0]+i*o[1],d=t.max.y-t.min.y,p=Math.min(1,Math.max(0,(e.y-t.min.y)/d)),m=(v,g,b)=>{let S=Math.min(1,Math.max(0,(b-v)/(g-v)));return S*S*(3-2*S)},l=r/6.87,f=c/4.63,s=v=>Math.min(1.2,Math.max(-1.2,v)),u=-.16*(1-l*l)*m(.45,1,p)+.045*Math.sin(l*5.1+1.3)*m(.4,.62,p),y=.055*p*(.6+.4*Math.sin(l*2.3+.7))*s(f),x=.04*p*(.6+.4*Math.sin(f*2.9+2.1))*s(l),_=o[0]*y+n[0]*x+.018*Math.sin(e.y*1.7+r*.9)*p,w=o[1]*y+n[1]*x+.018*Math.sin(e.y*1.3+c*1.1)*p;return new X(_,u,w)}var j5={value:Yn.points.slice(0,-1).map((e,t)=>new tt(...e,...Yn.points[t+1]))},K5=`
  varying vec2 vEntryRest;
  varying float vBladeH;

  uniform mat4 uShMatrix;
  varying vec4 vShCoord;
  ${zr}
  ${Js}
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
  const float ISLAND_TOP = ${d2.toFixed(2)};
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
`,Wh=`varying float vBladeSide, vBladeNear, vBladeAlong, vGust; varying vec3 vBladeW, vDeep;
`,X5=`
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
  #endif`,Y5=he?`
  vDeep=mix(mix(vec3(1.26,1.27,1.24),vec3(.99,1.01,.95),clamp(vBladeH,0.,1.)),vec3(.90,.92,.93),smoothstep(45.,110.,length(cameraPosition.xz-vEntryRest)))*mix(mix(vec3(.38,.58,.54),vec3(1.44,1.48,.95),turfMass(vEntryRest,.10)),vec3(1.),smoothstep(58.,86.,length(cameraPosition.xz-vEntryRest)));`:`
  { float off_=length(cameraPosition.xz-vEntryRest), near_=1.-smoothstep(16.,40.,off_), here_=1.-smoothstep(58.,86.,off_); vDeep=vec3(.90,.92,.93);
  if(near_>0.){ vec2 q=vEntryRest; float hill=turfMass(q,.10), open_=smoothstep(.02,mix(.92,.56,hill),clamp(vBladeH,0.,1.));
    vDeep=mix(vDeep,mix(mix(mix(vec3(.66,.78,.84),vec3(.38,.51,.58),hill),vec3(.94,.97,.97),smoothstep(.22,.46,(cameraPosition.y-1.)/max(off_,1.))),mix(vec3(.96,.98,.97),vec3(1.04,1.06,1.03),hill),open_)*mix(.93,1.30,smoothstep(4.,27.,off_)),near_); }
  if(here_>0.){ float mass_=turfMass(vEntryRest,.10); vDeep*=mix(vec3(1.),mix(vec3(.38,.58,.54),vec3(1.44,1.48,.95),mass_)*turfAir(vEntryRest,mass_),here_); } }`,Q5="diffuseColor.rgb *= 1. + vGust * vec3(.62, .52, .30) * (.30 + .70 * smoothstep(.10, .80, vBladeH));";function Ja(e,t,n=!1,o=[1,1,1],a=!1,i=!1,r=!1,c=null){let[d,p,m]=o.map(l=>l.toFixed(4));e.onBeforeCompile=l=>{if((t==="blade"||t==="tree")&&(l.uniforms.uGardenBrush=jo()),l.uniforms.uWt=St.t,t==="blade"&&(l.uniforms.uWindMean=St.spd,l.uniforms.uGustDir=St.gust,l.vertexShader=`uniform float uWindMean; uniform vec3 uGustDir;
`+l.vertexShader),t==="tree"&&c&&Object.assign(l.uniforms,c),l.uniforms.uMirror=g2,l.uniforms.uLod=$i,l.uniforms.uLodFar=Zi,l.uniforms.uLodNear=Yr,l.uniforms.uLodFeet=Ji,l.uniforms.uLodRamp=ia,l.uniforms.uWidenMax=h2,l.uniforms.uBare=v2,l.uniforms.uKin=x2,l.uniforms.uRise=$5,l.uniforms.uMirrorKeep=uc,l.uniforms.uMirrorScale=n1,l.uniforms.uStepC=So.c,l.uniforms.uStepHalf=So.half,l.uniforms.uHouseC=So.hc,l.uniforms.uHouseHalf=So.hh,yt&&t==="blade"&&(Object.assign(l.uniforms,yt.uniforms),l.vertexShader=bn+Xo+bs+l.vertexShader,l.fragmentShader=bn+Xo+l.fragmentShader),t==="tree"&&(l.vertexShader=l.vertexShader.replace("#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )","#if 1")),t==="tree"&&n&&(l.vertexShader=Zu+l.vertexShader.replace("#include <beginnormal_vertex>",`#include <beginnormal_vertex>
 objectNormal=leafMotion()*objectNormal;`)),t==="tree"&&(l.vertexShader=Mu+l.vertexShader.replace("#include <defaultnormal_vertex>",`objectNormal=trunkRotation(treeAnchor(${n?"_leaf_pivot":"position"}).y)*boughRotation()*shootRotation()*objectNormal;
#include <defaultnormal_vertex>`)),t==="blade"&&n&&(l.vertexShader=`#define HAS_HEIGHT
attribute float _height;
`+l.vertexShader),t==="cut"){let f=he?`#define SHADE_AT_POINTS
`:"";l.vertexShader=f+(f&&Ua)+qo.CUT_VERT+l.vertexShader,yt&&(l.uniforms.uHourAt=yt.uniforms.uHourAt),l.fragmentShader=f+qo.CUT_FRAG+qo.CUT_GLSL+l.fragmentShader.replace("#include <map_fragment>","")}t==="blade"&&a&&(l.vertexShader=`#define HAS_PHASE
attribute float _phase;
`+l.vertexShader),t==="blade"&&i&&r?(l.vertexShader=`#define HAS_ROOT
#define ROOT_REL
attribute vec4 _root3q;
uniform vec3 uRootC, uRootH;
#define _root3 (uRootC + uRootH * _root3q.xyz)
#define _root (_root3.xz)
`+l.vertexShader,l.uniforms.uRootC=X0.c,l.uniforms.uRootH=X0.h,l.vertexShader=l.vertexShader.replace("attribute float _height;",`attribute vec4 _height4;
#define _height (_height4.x)`)):t==="blade"&&i&&(l.vertexShader=`#define HAS_ROOT
attribute vec2 _root;
`+l.vertexShader),l.uniforms.uGrassLean=bt.uLean,l.uniforms.uGrassFlut=bt.uFlut,l.uniforms.uGrassTex=bt.uTex,l.uniforms.uGrassMin=bt.uMin,l.uniforms.uGrassSize=bt.uSize,l.uniforms.uTrunk=Wt.uTrunk,l.uniforms.uBranch=Wt.uBranch,t==="tree"&&(l.uniforms.uGustDir=St.gust),l.uniforms.uTreeBase=Wt.uBase,l.uniforms.uTreeH=Wt.uHeight,l.uniforms.uFlutter=Wt.uFlutter,l.uniforms.uTreeC=Wt.uCentre,l.uniforms.uTreeW=Wt.uWidth,l.uniforms.uLeafScale=sr.uniforms.uLeafScale,l.uniforms.uShMatrix=Ne.matrix,l.uniforms.uShMap=Ne.map,l.uniforms.uShNear=Ne.near,l.uniforms.uShSize=Ne.size,l.uniforms.uShOn=Ne.on,l.uniforms.uShLite=Ne.lite,(t==="blade"||t==="cut")&&(Object.assign(l.uniforms,Gi.uniforms),l.vertexShader=`#define HAS_PART
`+yi()+l.vertexShader),t==="blade"&&(l.uniforms.uBladeSun=at,l.vertexShader=`#ifndef BLADE_FAR
#define BLADE_NEAR
#endif
`+Wh+Ua+l.vertexShader,l.fragmentShader=Wh+`uniform vec3 uBladeSun;
#ifdef SHADE_AT_POINTS
varying float vShade;
#endif
`+l.fragmentShader),t!=="tree"&&(l.uniforms.uRearEntry=j5,l.uniforms.uRearEntryBounds={value:new tt(Math.min(...Yn.points.map(f=>f[0]))-.6,Math.min(...Yn.points.map(f=>f[1]))-.6,Math.max(...Yn.points.map(f=>f[0]))+.6,Math.max(...Yn.points.map(f=>f[1]))+.6)},l.vertexShader=`uniform vec4 uRearEntry[8];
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
        #include <alphatest_fragment>`),l.fragmentShader=Vt+l.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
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
         ${X5}
         diffuseColor.rgb*=vDeep;
         ${Q5}
         `:""} ${t==="cut"?"":`{
#ifdef SHADE_AT_POINTS
 float msh = vShade;
#else
 float msh = meadowShadow();
#endif
 diffuseColor.rgb *= sceneTurfLight(msh) * sceneTurfTint(msh); ${t==="blade"?"diffuseColor.rgb = sceneTurfSoft(diffuseColor.rgb);":""} }`}`)),l.vertexShader=K5+l.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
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

        vBladeAlong=length(transformed*vec3(${d}, ${p}, ${m}))*(1.+.78*(1.-hem));
        #endif
        #ifdef LOOK_GROUND
        transformed.y += footSink / ${p};
        #endif
        transformed += _root3 / vec3(${d}, ${p}, ${m});
        #endif
        vec3 wpos = (modelMatrix * vec4(transformed, 1.0)).xyz;
        vEntryRest = wpos.xz;
        ${t==="tree"?`vec3 anchor=treeAnchor(${n?"_leaf_pivot":"wpos"});
             ${n?"transformed.xyz = _leaf_pivot + 1.06 * uLeafScale * (leafMotion()*(wpos-_leaf_pivot));":""}
             transformed.xyz=moveTrunk(moveBranch(transformed.xyz),anchor);`:`vec4 fld = texture2D(uGrassTex, (wpos.xz - uGrassMin) / uGrassSize);
             vec2 lean = fld.rg;
             float spd = fld.b;





             ${t==="cut"?qo.cutSway(d,p,m):`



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
                 transformed.y-=hf*.72*.78*compressed/${p};
                 hf*=1.-.78*compressed;

                 vec2 homeDelta=wpos.xz-vec2(-1.75014,-4.38657);
                 vec2 homeLocal=vec2(dot(homeDelta,vec2(.6436,-.7654)),dot(homeDelta,vec2(-.7654,-.6436)));
                 vec2 outside=max(abs(homeLocal)-vec2(6.45,4.26),vec2(0.));
                 float foundation=1.-smoothstep(.25,2.4,length(outside));
                 transformed.y-=hf*.72*.43*foundation/${p};
                 hf*=1.-.43*foundation;
                 #endif
                 vBladeH = hf;
                 ${t==="blade"?Y5:""}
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
                   keep = mix(1.0, mix(uLodFeet, keep, smoothstep(${fl[0].toFixed(1)}, ${fl[1].toFixed(1)}, lodDist)), uLod);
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
                 transformed.z += fromRoot.y / ${m};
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
                 transformed.y -= (hgt - sqrt(max(hgt * hgt - dot(dspW, dspW), 0.0))) / ${p};
                 vec2 dsp = dspW / vec2(${d}, ${m});`}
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
      }`)},t==="blade"&&(e.alphaToCoverage=!0),e.needsUpdate=!0}var tl=Math.min(2,Math.max(1,Math.floor((navigator.hardwareConcurrency||4)/4)));_o.useWorkers?.(tl);var Y0=1,Z5=()=>{Y0++===0&&_o.useWorkers?.(tl);let e=!0;return()=>{e&&--Y0===0&&_o.useWorkers?.(0),e=!1}},y2=new MessageChannel,b2=[];y2.port1.onmessage=()=>b2.shift()();var Hn=()=>new Promise(e=>{b2.push(e),y2.port2.postMessage(0)}),Q0=0,Hi=async e=>{performance.now()-Q0<4||(e&&wt(e),await Hn(),Q0=performance.now())},Se={t0:M5,tiles:0};if(We){let e=(t,n,o)=>{let a=t[n];a&&(t[n]=function(...i){let r=performance.now();Se[o+"First"]||(Se[o+"First"]=r),Se[o+"N"]=(Se[o+"N"]||0)+1;let c=a.apply(this,i);return c&&c.then?c.then(d=>(Se[o+"Last"]=performance.now(),d)):c})};e(_o,"decodeGltfBufferAsync","meshopt"),e(window,"createImageBitmap","bitmap")}var ji=new gs().setMeshoptDecoder(_o),nr=Qh?await Zh(nc,z5):null;nr&&(ji.setKTX2Loader(nr),nr.init&&gf(nr));var $e=_e.get("fish")!=="0"?Of({scene:xe,time:St.t,light:e=>wo(e,at,Ne,Tt)}):null;$e&&Bt.push($e.group);var et=null,J5=We&&_e.has("meadowrest")&&!Ki&&!Qi,S2=Qi&&!Ki?b5():{url:S5,abs:_5},_2=()=>Promise.all([Rs({...S2,cache:"background"},()=>{}),J5?Rs({url:E5,abs:Vh,cache:"background"},()=>{}):null]);async function Nh([e,t],n){Se.meadowFetched=performance.now();let o={rest:t,twins:t?0:Qi?pi:65536,workerUrl:new URL("./meadow-worker.js?v="+co,import.meta.url).href,workers:n},a=Ki?ji:new gs().register(i=>o.plugin=new Si(i,o));try{let i=await a.parseAsync(e,"./");return o.plugin&&(Se.meadowDecode=Math.round(o.plugin.ms)),Se.meadowParsed=performance.now(),i}finally{o.rest=null}}var Di,ar=null;$h.then(()=>{ar=_2(),ar.catch(()=>{})});var Fi=await oc;oc=null;wt({type:"stage",stage:"decoding"});Se.fetched=performance.now();Fi&&(tc(),await $h);Fi&&ji.parse(Fi,"./",async e=>{Fi=null,Se.parsed=performance.now(),!Ki&&typeof Worker<"u"&&navigator.hardwareConcurrency>=4&&(navigator.deviceMemory||4)>=4&&!_e.has("interior")&&!navigator.connection?.saveData&&(Di=ar.then(h=>Nh(h,1)),Di.catch(()=>{}),ar=null),await y5,wt({type:"stage",stage:"building",frac:0}),await Hn();let t=e.scene;e=null,ku(t,De,rr);let n=t.getObjectByName(ae.nodes.house);n?.updateWorldMatrix(!0,!1);let o=n?.matrixWorld.clone().invert().elements,a={},i=new Map;{let h=[];t.traverse(E=>{E.isMesh&&E.userData.lodOf!==void 0&&h.push(E)});for(let E of h){let M=i.get(E.userData.lodOf)||{};E.userData.error?(M.fine||=[]).push({error:E.userData.error,index:E.geometry.index}):M[E.userData.lodLevel]=E.geometry.index,i.set(E.userData.lodOf,M),E.removeFromParent()}h.length&&console.info(`phone levels: ${i.size} meshes baked in the file - no simplifier`)}let r=h=>{let E=h;for(;E.parent;)E=E.parent;return E},c=async h=>{if(!h.isMesh)return;let E=h.geometry.userData&&h.geometry.userData.quant;if(E&&!h.geometry.userData.dequantized){h.geometry.userData.dequantized=!0;let ee=performance.now();for(let[ue,se]of Object.entries(E)){let ve=performance.now(),Q=ue==="POSITION"?"position":ue==="TEXCOORD_0"?"uv":ue.startsWith("TEXCOORD_")?"uv"+ue.slice(9):ue.toLowerCase(),J=h.geometry.attributes[Q];if(!J)continue;let U=J.isInterleavedBufferAttribute?J.data.array:J.array;if(!(U instanceof Int16Array))continue;let F=J.itemSize,Y=J.count,fe=new Float32Array(Y*F),me=J.isInterleavedBufferAttribute?J.data.stride:F,ce=J.isInterleavedBufferAttribute?J.offset:0,K=se.c,oe=se.h.map(ie=>ie/32767);for(let ie=0;ie<Y;ie+=16384){ie&&await Hi();let Ee=Math.min(Y,ie+16384);for(let ye=ie,Re=ce+ie*me;ye<Ee;ye++,Re+=me)for(let Te=0;Te<F;Te++){let Le=U[Re+Te];fe[ye*F+Te]=K[Te]+oe[Te]*(Le<-32767?-32767:Le)}}h.geometry.setAttribute(Q,new be(fe,F)),We&&(Se.dequantDetail=Se.dequantDetail||[]).push([h.name,ue,+(performance.now()-ve).toFixed(1),J.isInterleavedBufferAttribute?"IL":"BA"])}let Z=h.material?.name;if(Z===ae.materials.houseRoofBoards&&im(h.geometry.attributes.position),Z===ae.materials.houseRoofBoards&&(Bm(h.geometry),Dm(h.geometry)),(Z===ae.materials.houseRoofBoards||Z===ae.materials.houseRoofEdgeTrim||Z?.startsWith(ae.prefixes.housePlaster))&&Hm(h.geometry.attributes.position),Z?.startsWith(ae.prefixes.housePlaster)){let ue=Km(h.geometry);We&&ue&&(Se.posts=ue),jm(h.geometry,be)}let re=performance.now();h.geometry.boundingBox=null,h.geometry.boundingSphere=null,h.geometry.attributes._tree_id||h.geometry.computeBoundingSphere(),We&&(Se.dequant=Se.dequant||[]).push([h.name,Math.round(performance.now()-ee),"sphere",Math.round(performance.now()-re)])}if(h.material?.name?.endsWith(ae.substrings.oil)){if(!Io){h.visible=!1;return}h.geometry=h.material.name.includes(ae.substrings.leaf)?Io.leaf:Io.wood;for(let ee=h;ee&&ee!==t;ee=ee.parent)ee.position.set(0,0,0),ee.quaternion.identity(),ee.scale.set(1,1,1),ee.updateMatrix();h.updateWorldMatrix(!0,!1)}if(h.name.includes(ae.substrings.clothes)){let ee=h.geometry.attributes.normal;if(ee&&!(ee.array instanceof Float32Array)){let Z=new Float32Array(ee.count*3);for(let re=0;re<ee.count;re++)for(let ue=0;ue<3;ue++)Z[re*3+ue]=ee.getComponent(re,ue);h.geometry.setAttribute("normal",new be(Z,3))}}if(h.name.includes(ae.substrings.bench)){h.position.set(26.8,h.position.y,-2.3),h.updateWorldMatrix(!0,!1),h.geometry.dispose();let ee=h.matrixWorld.elements,Z=h.scale;h.geometry=tm(Z,he,(re,ue)=>Je(ee[0]*re/Z.x+ee[8]*ue/Z.z+ee[12],ee[2]*re/Z.x+ee[10]*ue/Z.z+ee[14])-ee[13])}h.name.includes(ae.substrings.clothes)&&Ld(h,Je),h.material?.name===ae.materials.pier&&(h.geometry.dispose(),h.geometry=Td(he)),h.material?.name===ae.materials.boat&&(h.geometry.dispose(),h.geometry=bd(he));let M=h.material,T=M&&(M.emissiveMap||M.map)||null;T&&(T.colorSpace=Lo,h.userData.uniformPlaster=!!M?.name?.startsWith(ae.prefixes.housePlaster),M?.name?.startsWith(ae.prefixes.housePart)&&(T.anisotropy=Math.min(8,ge.capabilities.getMaxAnisotropy()))),eo.has("warp")&&M?.name?.startsWith(ae.prefixes.housePart)&&(h.userData.houseWarp=!0,h.updateWorldMatrix(!0,!1),h.geometry.boundingBox||h.geometry.computeBoundingBox(),jr.union(h.geometry.boundingBox.clone().applyMatrix4(h.matrixWorld))),h.geometry.attributes.color_1&&(h.geometry.setAttribute("color",h.geometry.attributes.color_1),h.geometry.deleteAttribute("color_1"));let A=!!h.geometry.attributes.color,H=!!M?.name?.includes(ae.substrings.bark),L=!!M?.name?.includes(ae.substrings.leaf),O=!!M?.name?.endsWith(ae.substrings.oil)&&(H||L);O&&L&&(T=null);let C=Object.keys(ae.pictures).find(ee=>T?.name===ae.pictures[ee]);C&&(T=Nu(C),T.anisotropy=Math.min(8,ge.capabilities.getMaxAnisotropy()));let D=L;if(!D&&M?.name?.includes(ae.substrings.petal)){h.visible=!1;return}if(h.name===ae.nodes.water){mn=ah({renderer:ge,camera:de,scene:xe,memoryTier:he,time:St.t,shadow:Ne,boatWaterline:qh,sun:at,dev:We&&_e.get("wdev")?_e.get("wdev").split(","):[],ground:yt,seen:ee=>Fe.lakeSeen===!1||A5(ee,!window.HOUSE_WALK?.ajar&&na?.from(ee.position)?na:null),mirror:{MIRROR:g2,MIRROR_KEEP:uc,LOD:$i,knobs:Fe,applyBladeLod:ml,skip:Yt,leaf:sr,holdFrame:()=>(Z0&1)===1,lods:fn||Ai}}),fo=mn.mesh,Rt.setRipples(mn.ripples),h.visible=!1,h.userData.replaced=!0;return}let I=new so({map:T,vertexColors:D||H?A:A&&!T,side:Xe,fog:!0});I.name=M?.name||"",M?.name===ae.materials.pier&&Rd(I,Dn.level),M?.userData.tint&&I.color.setRGB(...M.userData.tint);let W=M?.name===ae.materials.housePaintRetint||M?.name===ae.materials.houseRearDoor;if((W||M?.name?.startsWith(ae.prefixes.houseWindow)&&h.geometry.attributes.position.count===4)&&(h.geometry.boundingBox||h.geometry.computeBoundingBox(),I1(h.geometry.boundingBox,W)),(M?.name===ae.materials.boat||M?.name===ae.materials.rope)&&Md(I,h,M.name===ae.materials.rope),M?.name===ae.materials.rope&&Yt.push(h),!T&&!A&&M&&I.color.copy(M.emissive&&M.emissive.getHex()?M.emissive:M.color),D&&(h.renderOrder=1),D&&(h.userData.treeCards=!0),H&&(h.userData.treeBark=!0),M?.name?.startsWith(ae.prefixes.houseWindow)){h.geometry.boundingBox||h.geometry.computeBoundingBox();let ee=O1(h.geometry.boundingBox);h.geometry.attributes.position.count>4&&(I.polygonOffset=!0,I.polygonOffsetFactor=1,I.polygonOffsetUnits=0,h.renderOrder=.5),I.onBeforeCompile=Z=>{Z.uniforms.uWindowSky=q0,Z.uniforms.uSkyShift=$t.shift,Z.uniforms.uSkyNear=$t.near,Z.uniforms.uVisibleSun=Qr,Z.uniforms.uVisibleSunOn=rc;let re=ti.materials[M.name]||{reflection:1,blur:1};Z.uniforms.uGlazing={value:new ke(re.reflection,re.blur)},Z.uniforms.uRoomPaint=Xi,Z.uniforms.uWoodTile=nt,Z.uniforms.uDrape={value:ee},Z.uniforms.uRoomSettings={value:new ke(re.interior||0,re.roomVariation||0)},Z.uniforms.uBlindOpening={value:re.blindOpening||0},Z.uniforms.uFrontDaylight={value:re.frontDaylight||0},Z.uniforms.uRoomSun=at,Z.uniforms.uFrontGlazing={value:re.frontGlazing||0},Z.uniforms.uSideCurtains={value:re.sideCurtains||0},Z.uniforms.uGlazingLift={value:re.lift||0},Z.vertexShader=`varying vec3 vGlassWorld; varying vec3 vGlassNormal; varying vec2 vGlassUv;
`+Z.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
          vGlassWorld = (modelMatrix * vec4(position, 1.0)).xyz;
          vGlassNormal = inverseTransformDirection(normalize(normalMatrix * normal), viewMatrix);
          vGlassUv = uv;`),Z.fragmentShader=xf+ys+F1+Ht+`float wcNoise(vec2 p){ vec2 i=floor(p), f=fract(p); f=f*f*(3.-2.*f); float a=fract(sin(dot(i,vec2(12.9898,78.233)))*43758.5453), b=fract(sin(dot(i+vec2(1.,0.),vec2(12.9898,78.233)))*43758.5453), c=fract(sin(dot(i+vec2(0.,1.),vec2(12.9898,78.233)))*43758.5453), d=fract(sin(dot(i+vec2(1.,1.),vec2(12.9898,78.233)))*43758.5453); return mix(mix(a,b,f.x),mix(c,d,f.x),f.y); }
uniform sampler2D uWindowSky,uRoomPaint; uniform vec2 uGlazing,uRoomSettings; uniform float uDrape,uBlindOpening,uFrontDaylight,uFrontGlazing,uSideCurtains,uGlazingLift; uniform vec3 uRoomSun; varying vec3 vGlassWorld; varying vec3 vGlassNormal; varying vec2 vGlassUv;
`+Z.fragmentShader.replace("#include <opaque_fragment>",`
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
            ${C1}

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
          #include <opaque_fragment>`)},I.customProgramCacheKey=()=>"painted-window-glass-v368d",Ra(I)}h.userData.uniformPlaster&&Lm(I,De,Vl,at,Ne,Vt,Tt);let R=!!M?.name?.startsWith(ae.prefixes.houseChimney),B=!!M?.name?.startsWith(ae.prefixes.houseFlashing);R&&(h.geometry.dispose(),h.geometry=Lf(he)),(R||B)&&hm(I,De,at,Ne,Vt,Tt,B);let q=h.name.includes(ae.substrings.bench);q&&nm(I,at,Ne,Vt,Tt);let G=!!M?.name?.startsWith(ae.prefixes.houseGarden);if(G&&Ks(I,at,Ne,Vt,Tt,null,M.name===ae.materials.doorStep),M?.name?.startsWith(ae.materials.houseSillFlowers)&&(h.visible=!1,h.userData.replaced=!0),h.material=I,h.userData.basic=I,h.userData.oilTree=O,h.userData.keepPainted=G||q||R||B||h.userData.uniformPlaster||A&&!T||!O&&(H||L),Ri.push(h),km(h.name,M?.name)){if(h.castShadow=!(he&&(H||h.name.includes(ae.substrings.clothes))),h.receiveShadow=!0,he&&(H||h.name.includes(ae.substrings.clothes))&&Yt.push(h),he&&H&&(h.userData.lightenRatio=.1,h.userData.lightenError=.06),he&&h.name.includes(ae.substrings.clothes)&&(h.userData.lightenRatio=.3),h.name.includes(ae.substrings.house)?(Rh(h,lo.pad,"house"),qe.addOccluder(h)):h.name.includes(ae.substrings.bench)&&Rh(h,lo.pad),h.name.includes(ae.substrings.bench)){let ee=new X(1,0,0).transformDirection(h.matrixWorld),Z=new X(0,0,1).transformDirection(h.matrixWorld),re=h.geometry.boundingBox.getCenter(new X).applyMatrix4(h.matrixWorld),ue=h.geometry.attributes.position,se=new X,ve=-1e9;for(let J=0;J<ue.count;J++)ve=Math.max(ve,se.fromBufferAttribute(ue,J).applyMatrix4(h.matrixWorld).y);let Q=new Map;for(let J=0;J<ue.count;J++){if(se.fromBufferAttribute(ue,J).applyMatrix4(h.matrixWorld),se.y<ve-.12)continue;let U=se.clone().sub(re).dot(ee),F=Math.round(U/.05),Y=Q.get(F);(!Y||se.y>Y.y)&&Q.set(F,{a:F*.05,y:se.y,f:se.clone().sub(re).dot(Z)})}D0("setPerch",{c:re,along:ee,front:Z,bins:[...Q.values()].sort((J,U)=>J.a-U.a)})}else h.name.includes(ae.substrings.clothes)&&D5(h,$p,af);h.name.includes(ae.substrings.bench)&&qe.addBench(h)}else h.receiveShadow=!0;if(O&&L&&(h.receiveShadow=!0),h.name===ae.nodes.meadow||h.parent?.name===ae.nodes.meadow){let ee=r(h).getObjectByName(ae.nodes.meadowTable);if(!(ee&&(ee.geometry||ee.children[0]?.geometry))){console.warn("meadow repack: no WEB_meadow_table");return}return rp({o:h,mat:I,name:M?.name,table:ee,meshes:Ri,homeInverse:o,groundY:Je,ground:yt,footprint:$e?.footprint,half:Qi,maxWidth:h2.value,knobs:Fe,rootQuant:X0,windify:Ja,breathe:Hi,expanded:()=>{Se.meadow=performance.now()}})}if(h.name===ae.nodes.meadowTable||h.parent?.name===ae.nodes.meadowTable){h.visible=!1;return}if(h.parent&&h.parent.name===ae.nodes.island&&T){if(yt){let ee=Xf(h,o,Wn.island,Dn.level.value,yt.wear);wo(ee.material,at,Ne,Tt,{leafy:!0,low:!0}),xe.add(ee),Bt.push(ee)}$e&&$e.sampleGround(h),lo.grid||setTimeout(()=>{lo.grid||B5(h)},1500)}else if(h.name===ae.nodes.tree||H){Wt.init(Io.box),lo.trunk={x:Ko[0]+.2,z:Ko[2]+.03,r:jp,top:Wt.base+.55*Wt.height};let ee=Al(h.geometry);Ja(I,"tree",!1,[1,1,1],!1,!1,!1,ee);let Z=new us({depthPacking:is,side:Xe});Ja(Z,"tree",!1,[1,1,1],!1,!1,!1,ee),Z.customProgramCacheKey=()=>"wood-depth-v755";{let re=I.onBeforeCompile;I.onBeforeCompile=ue=>{re(ue),ue.uniforms.uBarkFlat=V5,ue.vertexShader=I5+ue.vertexShader.replace("#include <project_vertex>",q5+"#include <project_vertex>"),ue.fragmentShader=`#define HAS_GIRTH
uniform vec3 uBarkFlat; varying float vGirth;
`+ue.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
 diffuseColor.rgb = mix(uBarkFlat, diffuseColor.rgb, smoothstep(0.012, 0.035, vGirth));`)}}h.customDepthMaterial=Z}else if(D){let ee=Al(h.geometry);Ja(I,"tree",Ll(h.geometry,"_leaf_pivot"),[1,1,1],!1,!1,!1,ee);let Z=I.onBeforeCompile;if(I.onBeforeCompile=re=>{Z(re),O&&Bu(re,{volume:F5,sun:at,live:Tt,points:he,read:Vt,asked:Ua})},O){let re=new us({depthPacking:is,side:Xe});Ja(re,"tree",Ll(h.geometry,"_leaf_pivot"),[1,1,1],!1,!1,!1,ee),re.customProgramCacheKey=()=>"leaf-depth-"+h.name,h.customDepthMaterial=re}I.customProgramCacheKey=()=>"treecards-"+h.name,console.log(`tree cards: ${h.geometry.attributes.position.count} verts, tint ${A?"COLOR_0":"none"}, canopy ${Wt.height.toFixed(1)} m x ${Wt.uWidth.value.toFixed(1)} m`)}else h.name.includes(ae.substrings.clothes)&&(z1(I),Ce.pending=h);let $=A&&!T&&!G&&!(M?.name||"").startsWith(ae.prefixes.housePart),V=h.userData.uniformPlaster||R||B||q||G||D||$;V||wo(I,at,Ne,Tt,{wind:h.name===ae.nodes.tree||H,turf:h.parent?.name===ae.nodes.island,glass:!!M?.name?.startsWith(ae.prefixes.houseWindow),roof:M?.name===ae.materials.roofPaint1||M?.name===ae.materials.roofPaint2,bark:H,soft:h.name.includes(ae.substrings.clothes),stiff:he&&h.name.includes(ae.substrings.clothes),skim:M?.name===ae.materials.boat||M?.name===ae.materials.pier,returns:M?.name===ae.materials.houseEavesFront,trim:M?.name===ae.materials.houseRoofEdgeTrim,houseCentre:new X(...Vl.center),ground:h.parent?.name===ae.nodes.island?yt:null,bank:{level:Dn.level,time:St.t},sward:he,breeze:St}),h.userData.keepPainted=!0,h.userData.shadowRole={material:M?.name,cast:h.castShadow,receive:h.receiveShadow,response:D?"translucent canopy":$?"meadow":V?"authored sun/fill":"shared sun/fill"};let te=h.geometry.userData.lod&&i.get(h.geometry.userData.lod.id),ne=h.userData.uniformPlaster?"walls":M?.name===ae.materials.roofPaint1?"roof":null;if(ne){a[ne]=h;let ee=h.geometry.attributes.position;for(let Z of new Set([h.geometry.index,te?.near,te?.far]))Z?.array&&u1(Z.array,re=>ee.getZ(re)+3.52)}f1(a.roof,a.walls),M?.name===ae.materials.ground&&I.side===Xe&&(I.side=vc,I.shadowSide=Xe,m1(h,I,De)),te&&fn?te.near?h.userData.lodPending={near:te.near,far:te.far||null,fine:te.fine}:te.far&&(h.userData.lod={near:h.geometry.index,far:te.far,on:"near"},fn.add(h)):Fo&&!te&&!$&&!D&&h.geometry.index&&h.geometry.index.count>=T0*3&&Fo.push(h),aa&&!$&&!D&&h!==Ce.pending&&h.geometry.index&&h.geometry.index.count>=T0*3&&aa.push(h)},d=await Sa(G5,"the crown's wood");d&&await _o.ready,Io=d&&ju($u(_o,d),{keep:he?sr.keep:1,phone:he});let p=[];t.traverse(h=>{h.isMesh&&p.push(h)});let m=[],l=performance.now();for(let h=0;h<p.length;h++){let E=p[h];performance.now()-l>4&&(wt({type:"stage",stage:"building",frac:h/p.length}),await Hn(),l=performance.now()),Q0=performance.now();let M=performance.now();await c(E),We&&m.push([E.name,Math.round(performance.now()-M)])}We&&(Se.visits=m.sort((h,E)=>E[1]-h[1]).slice(0,8)),Se.visited=performance.now(),xe.add(t),Bt.push(t),Pe.doors=(()=>{let h=t.getObjectByName(ae.nodes.house);return h?xo.map(E=>h.localToWorld(new X(...E.at))):[]})(),n&&(Pe.view=gh(n,Mt)),Pe.door=Pe.doors[0]||null;{let h=t.getObjectByName(ae.nodes.house);if(h){h.updateWorldMatrix(!0,!1);let E=h.matrixWorld.clone().invert(),M=new X;Rt.setKeepOut((T,A)=>(M.set(T,h.matrixWorld.elements[13],A).applyMatrix4(E),M.x>-5.3&&M.x<8.32&&M.z>-8.18&&M.z<1.16))}}Bp(Pe,{phone:C5,still:_e.has("capture"),off:_e.has("nohouse"),plain:ji,ktx2Code:()=>Ii?Promise.resolve():F0(),decodeWorkers:Z5,letGo:()=>Mo.releaseMovement(),withTextures:async()=>new gs().setMeshoptDecoder(_o).setKTX2Loader(await Zh(Ii||F0())),room:()=>({yieldTask:Hn,THREE:De,scene:xe,still:Dt,levelsWorker:_e.has("nolevels")?null:new URL("./simplify-worker.js?v="+co,import.meta.url).href,root:t,collide:lo,memoryTier:he,lookat:qi,pose:_e.get("interior"),renderer:ge,camera:de,fly:Ct,clipAlso:[ae.nodes.meadow,ae.nodes.island],roof:{box:jr,names:ae}})}),(_e.has("interior")||We&&_e.has("scroll"))&&Pe.load();let f=()=>{--Y0===0&&_o.useWorkers?.(0),nr&&nr.dispose()},s=async()=>{let h=M=>wt({type:"stage",stage:"warming",frac:M}),E;for(let M=0;M<2;M++)try{h(.035),E=await(Di||(ar||_2()).then(T=>Nh(T,tl)));break}catch(T){console.warn("meadow load",T),await Promise.allSettled([Ls(S2.abs),Ls(Vh)])}finally{Di=ar=null}if(f(),!E){Dp("The meadow could not load.");return}{h(.09);let M=E.scene;E=null,M.userData.terrainProfile!==rr.version&&console.warn("meadow: terrain profile "+M.userData.terrainProfile+" vs the core's "+rr.version);let T=[];M.traverse(A=>{A.isMesh&&T.push(A)});for(let A of T)await Hi(),await c(A);if(h(.19),$e&&$e.clearMeadow(M,a1),Ma(M,new Set),Yo.length&&!_e.has("capture")){M.updateMatrixWorld(!0);let A=Yo[0].mesh,H=r1().filter(L=>L!==A.material).map(L=>p1(A,L));await Bs(De,ge,xe,M,H,"meadow",null,L=>h(.19+.19*L)).catch(L=>console.warn("meadow staging",L)),S1(M)}xe.add(M),Bt.push(M),Se.meadowReady=performance.now(),Jf().then(A=>{A&&console.info(`cache: ${A} old world file${A>1?"s":""} removed`)})}};{let h=null,E=null;if(t.traverse(T=>{T.isMesh&&T.userData.treeBark&&(h=T),T.isMesh&&T.userData.treeCards&&(E=T)}),E&&Io){let T=Pu(E.geometry,"_leaf_seed");sr.attach(E,A=>T.getX(A),!0),p2=Qu(E)}h&&Io&&(h.userData.lod={near:h.geometry.index,far:Io.far,on:"near"},cn.add(h),H0(h,Io.far));let M=h&&await Sa(U5,"the tree's foot");if(M&&(await _o.ready,Bh=Pf(h,Nf(_o,M),he)),h&&!h.castShadow){let T=W1(h.geometry.attributes.position,[31.38,Df+.5,-3.01],10.5);T&&(xe.add(T),Yt.push(T))}}Se.twigs=performance.now(),await Hn();let u=Hf(t,ae);if(u){if(eo.has("warp"))for(let h of u.spots)h.add(w2(h,jr));D0("setRoof",u.spots,u.yaw)}t.traverse(h=>{h.isMesh&&h.material?.name===ae.materials.chimneyFlue&&h.material.color.setHex(1971729)});{let h=t.getObjectByName(ae.nodes.house),E=null;if(t.traverse(M=>{M.isMesh&&M.material?.name===ae.materials.doorStep&&(E=M)}),h){h.updateWorldMatrix(!0,!1);let M,T,A=[];h.traverse(G=>{G.material?.name?.startsWith(ae.prefixes.houseWindow)&&G.geometry.attributes.position.count===4&&A.push(G),G.material?.name===ae.materials.houseRearDoor&&(M=G),G.material?.name===ae.materials.housePaintRetint&&(T=G)}),fp(t,ae,h);let H=mm(),L=Li=k1();for(let G of[H,L])Ks(G.material,at,Ne,Vt,Tt,null,G===L),G.userData.houseWarp=!0,G.castShadow=!0,G.userData.keepPainted=!0,h.add(G),cn.add(G);H.userData.seenThrough=()=>!!window.HOUSE_WALK?.ajar,dm(H.material);let O=G=>wo(G,at,Ne,Tt);Wm(De,O,h,A,!0);{let G=h.getObjectByName("window_beads");G&&Tr(G.geometry)}[T,M].forEach((G,$)=>{if(G)for(let V of Um(G,xo[$],O,h,{uWindowSky:q0,uSkyShift:$t.shift,uSkyNear:$t.near}))tr?.add(V)});let{w:C,d:D}=ks,I=h.localToWorld(new X(ks.x,0,ks.z)),W=new X(1,0,0).transformDirection(h.matrixWorld),R=new X(0,0,1).transformDirection(h.matrixWorld),B=new ke(W.x,W.z).normalize();So.c.value.set(I.x,I.z,B.x,B.y),So.half.value.set(C/2+.06,D/2+.06),yt&&(yt.uniforms.uStoneFrame.value.copy(So.c.value),yt.uniforms.uStoneHalf.value.set(C/2,D/2));let q=h.localToWorld(new X((Mt.x[0]+Mt.x[1])/2,0,(Mt.z[0]+Mt.z[1])/2));So.hc.value.set(q.x,q.z,B.x,B.y),So.hh.value.set((Mt.x[1]-Mt.x[0])/2-.42,(Mt.z[1]-Mt.z[0])/2-.42),yt&&(yt.uniforms.uHomeFrame.value.copy(So.hc.value),yt.uniforms.uHomeHalf.value.copy(So.hh.value)),E&&$m({planks:E,house:h,slab:{w:C,d:D,at:I,x:W,z:R},light:G=>Ks(G,at,Ne,Vt,Tt),rear:xo.find(G=>G.tint&&G.frame===ae.materials.doorStep)})}}We&&console.info("shadow audit "+JSON.stringify(Ri.map(h=>({name:h.name,...h.userData.shadowRole,movingDepth:!!h.customDepthMaterial}))));{let h=t.getObjectByName(ae.nodes.island),E=new Ke().setFromObject(h||t);bt.init(E)}if(window.S=xe,window.RENDERER=ge,window.CAM=de,window.CTRL=sc,window.PHYS={Wind:Xr,Grass:bt,Tree:Wt,Cloth:Ce,Part:Gi},z2(!0),Se.halve0=performance.now(),he){let h=[];hl(xe,E=>h.push(E),sa);for(let E of h)Ws(E,1024)&&await Hi()}Se.halve=performance.now();let y=Fo&&Fo.length?Sh(xe,Fo):[],x=aa&&aa.length?Ti(aa):null,_=h=>!!h.material?.name?.includes(ae.substrings.bark),w=h=>!!h.userData.sashRanges||(h.name===ae.nodes.island||h.parent?.name===ae.nodes.island)&&!h.userData.lod?.far||!!h.geometry.attributes._leaf_pivot||!!h.geometry.attributes._root3q||h===Ce.mesh||h===Ce.pending;if(fn&&dn&&!_e.has("fulldetail")){Gr=L0(qr(xe,1500,w));for(let{o:h}of Gr)(_(h)||h.name===ae.nodes.island||h.parent?.name===ae.nodes.island)&&(h.userData.keepThin=0)}let v=h=>!(h.userData.sashRanges||h.userData.lod||h.userData.within||Nr(h,ae)>.25||h.name.includes(ae.substrings.bench)||["_leaf_pivot","_root3q","_flower_root"].some(E=>h.geometry.attributes[E])||h===Ce.mesh||h===Ce.pending),g=Ai?Ti(qr(xe,z0,h=>!v(h))):null;j0=l1(Ri,ae),K0=[...j0],Li&&(Li.geometry.computeBoundingBox(),K0.push({mesh:Li,drift:.35}));{let h=t.getObjectByName(ae.nodes.house);h&&(h.updateWorldMatrix(!0,!1),na=Es(h.matrixWorld))}xe.traverse(h=>{let E=Nr(h,ae);E&&Dt.add(h,E)});let b=Ma(xe,new Set([(Ce.mesh||Ce.pending)&&(Ce.mesh||Ce.pending).geometry,...y.map(h=>h.geometry)]));if(console.info(`memory: ${(b/1048576).toFixed(0)} MB of CPU geometry copies released after upload`),Se.release=performance.now(),eo.has("warp")){let h=jr,E={uHB0:{value:h.min.clone()},uHB1:{value:h.max.clone()}},M=A=>{Object.assign(A.uniforms,E);let H=/uniform mat4 uShMatrix/.test(A.vertexShader)&&/vShCoord\s*=/.test(A.vertexShader);A.vertexShader=`uniform vec3 uHB0, uHB1;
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
            transformed += inverse(mat3(modelMatrix)) * d;${H?`
            vShCoord += uShMatrix * vec4(d, 0.);   // (the lookup is affine in the point)
`:""} }
          #include <project_vertex>`)},T=A=>{if(A.userData.warped)return;A.userData.warped=!0;let H=A.onBeforeCompile,L=A.customProgramCacheKey.bind(A);A.onBeforeCompile=(O,C)=>{H&&H(O,C),M(O)},A.customProgramCacheKey=()=>L()+"-warp",A.needsUpdate=!0};xe.traverse(A=>{if(!(!A.isMesh||!A.userData.houseWarp)){for(let H of Array.isArray(A.material)?A.material:[A.material])T(H);A.castShadow&&(A.customDepthMaterial?T(A.customDepthMaterial):(A.customDepthMaterial=new us({depthPacking:is}),T(A.customDepthMaterial),A.userData.shadowStatic=!0))}})}let S=Bh;S&&(xe.add(S),Bt.push(S),Dt.add(S,1),cn.add(S));let k=null,z=null;if(yt&&eo.has("grass")){let h=Yf(Je,bt,o,$e?.footprint,Wn.island);if(wo(h.material,at,Ne,Tt,{leafy:!0}),xe.add(h),Bt.push(h),Dt.add(h,Nr(h,ae)),z=pt(()=>import("./walk-plants-4TGQB5EY.js"),"the grass along the walk",3).catch(E=>(console.warn("the grass along the walk did not load",E),null)),_e.get("turf")!=="0"){let E=yt.uniforms.uGroundBox.value;or=Ip(he?"phone":"desk",{...yt.uniforms,...Gi.uniforms,uGardenBrush:jo(),uTurfSun:at,uWt:St.t,uWindMean:St.spd,uGustDir:St.gust,uGrassLean:bt.uLean,uGrassFlut:bt.uFlut,uGrassTex:bt.uTex,uGrassMin:bt.uMin,uGrassSize:bt.uSize,uShMatrix:Ne.matrix,uShMap:Ne.map,uShNear:Ne.near,uShSize:Ne.size,uShOn:Ne.on,uShLite:Ne.lite},Fp(E,Je,(M,T)=>zs(M,T,o,$e?.footprint)),E),xe.add(or.group),Bt.push(or.group),We&&(window.TURF=or)}o&&(k=pt(()=>import("./door-corner-QG3LJO7Z.js"),"the flowers by the door",3).catch(E=>(console.warn("the flowers by the door did not load",E),null)));{let E=$f(Je,Dn.level.value,(M,T,A)=>zs(M,T,o,$e?.footprint)<A,he,$e?.SEAT);wo(E.material,at,Ne,Tt),xe.add(E),Bt.push(E),Dt.add(E,.05),he&&Yt.push(E)}{let E=bu(Je,{level:Dn.level,time:St.t},he);wo(E.material,at,Ne,Tt,{leafy:!0}),xe.add(E),Bt.push(E),E.userData.lod={near:E.geometry.index,far:new be(new E.geometry.index.array.constructor(0),1),on:"near"},Vr.add(E),Yt.push(E);let M=Su(Je,{level:Dn.level},he);M.userData.lod={near:M.geometry.index,far:E.userData.lod.far,on:"near"},xe.add(M),Bt.push(M),Vr.add(M),Yt.push(M)}}(async()=>{wt({type:"stage",stage:"warming"});let h=Promise.resolve(null);$e&&(h=$e.build().catch(R=>(console.error("station failed",R),null)));let E=()=>(fn&&!_e.has("fulldetail")?Bd(xe):[]).filter(R=>e0(R,de.position,.5*ge.domElement.height*Math.abs(de.projectionMatrix.elements[5])));cn.update(de),Ci.update(de),Vr.update(de);try{_t.prepare(xe,de,dl(De,xe,de,{without:E()}).now.filter(R=>R!==Rt.insects.mesh&&R!==Rt.insects.wings),pl(ge,xe,Bn.light)).then(()=>{Se.ahead=performance.now()},R=>console.warn("shaders ahead",R))}catch(R){console.warn("shaders ahead",R)}Se.askedAhead=performance.now();try{await s()}catch(R){console.error("meadow",R),ln("The meadow could not load.");return}{let R=await Sa(z,"the grass along the walk");R&&(S&&R.dampRoots(S,Je),[o&&R.wallFoot(Je,bt,o,he,!0,Jc.map(q=>q.foot)),S&&R.rootGrass(S,Je,bt,he),$e&&R.campGrass((q,G)=>$e?.ground(q,G)??Je(q,G),bt,he)].forEach((q,G)=>{q&&(wo(q.material,at,Ne,Tt,{turf:!0}),xe.add(q),Bt.push(q),Ci.add(q),Dt.add(q,Nr(q,ae)),he&&G&&Yt.push(q))}));for(let B of R?[R.lipGrass,R.clover]:[]){let q=B(Je,bt,yt.wear,(G,$,V)=>zs(G,$,o,$e?.footprint)<V,he);wo(q.material,at,Ne,Tt,{turf:!0}),xe.add(q),Bt.push(q),Dt.add(q,.2),Yt.push(q)}}if(qo=await Sa(k,"the flowers by the door")){Pi=qo.doorCorner(o,Je,he,()=>!!window.HOUSE_WALK?.ajar);let[R]=Pi.meshes;Ja(R.material,"cut"),xe.add(R),Bt.push(R),We&&(window.CORNER=Pi),Oi=qo.meadowDrifts(Je,R.material,{light:he,local:o,camp:$e?.footprint});let[B]=Oi.meshes;xe.add(B),Bt.push(B),We&&Object.assign(window,{DRIFTS:Oi,FLOWERS:qo.flowersStanding}),await Promise.race([pt(()=>import("./perches-6UHULSFD.js"),"where the bees sit").then(q=>q.flowersFor(Rt,qo.flowersStanding(),bt,St.t)).catch(q=>console.warn("no bee sits on the flowers",q)),new Promise(q=>setTimeout(q,1500))])}let M=await h;$e&&M&&(cn.add($e.picnic),cn.add($e.seat)),await Hn(),cn.update(de),Ci.update(de),Vr.update(de);let T=E(),A=dl(De,xe,de,{hides:na?.from(de.position)?(R,B)=>!B.userData.houseWarp&&na.hides(R):null,boxes:R=>Dt.boxesNow(R),without:T});try{await _t.prepare(xe,de,A.now,pl(ge,xe,Bn.light))}catch(R){console.warn("compileAsync",R)}Se.compiled=performance.now();let H=[];if(hl(xe,R=>{!R.isDataTexture&&!R.isVideoTexture&&!R.isCubeTexture&&R.version&&R.image?.width&&R.image?.height&&R.image.complete!==!1&&H.push(R)}),await v1(ge,H,R=>wt({type:"stage",stage:"warming",frac:.415+.15*R})),Se.uploaded=performance.now(),Se.programs=await w1(ge,Hn),Se.bindings=performance.now(),!_e.has("capture")){let R=p.filter(B=>B.visible&&!B.isSkinnedMesh&&!B.geometry.userData.dynamic&&!Array.isArray(B.material)&&B.geometry.attributes.position?.count>=16e3);if(R.length){let B=q=>wt({type:"stage",stage:"warming",frac:.565+.185*q});await Bs(De,ge,xe,new On,R,"island",null,B).catch(q=>console.warn("island staging",q))}}Se.staged=performance.now(),wt({type:"stage",stage:"warming",frac:.75}),document.hidden||await new Promise(R=>requestAnimationFrame(R));let L=performance.now();mc(),Se.warm=[Math.round(performance.now()-L)],wt({type:"stage",stage:"warming",frac:.94});let O=x1(ge.getContext());if(Ce.pending){let R=Ce.pending,B=await Ce.prepare(R);Ce.pending=null,xe.add(B),Bt.push(B),B.receiveShadow=!0,B.castShadow=!he,he&&(Yt.push(B),R.castShadow=!0),tr&&(B.userData.lod.fine=Ce.levels),_e.has("fulldetail")||(tr||u2).add(B);let q=B1($=>wo($,at,Ne,Tt));if(await _t.prepare(xe,de,[q]),xe.add(q),Bt.push(q),cn.add(q),he&&(q.castShadow=!1,Yt.push(q)),he){let $=N1(B);xe.add($),Yt.push($)}let G=R.userData.lodPending;if(G&&fn){R.userData.lodPending=null;for(let V of["near","far"])G[V]&&(G[V]=Ce.posts(G[V]));let $=_e.has("fulldetail")?null:G.fine?.map(({error:V,index:te})=>({error:V,index:Ce.posts(te)}));R.userData.lod={near:G.near,far:G.far,on:"near",...$&&{fine:$}},R.geometry.setIndex(G.near),fn.add(R),$&&tr?.add(R)}}await O,wt({type:"stage",stage:"warming",frac:1}),await Hn(),Se.warmed=performance.now(),vl(xe,ge,sa),setTimeout(()=>vl(xe,ge,sa),15e3),Se.ready=performance.now(),setTimeout(()=>Y1(ge,ao?512:1024).catch(R=>console.warn("the bark",R)).then(()=>(Se.bark=performance.now(),Rt.sow().then(R=>g1(ge,[...A.later,R].filter(Boolean),B=>_t.prepareOne(B,xe,de))))).then(R=>{Se.allPrograms=[R,performance.now()]},R=>console.warn("later shaders",R)).then(()=>T.length&&Bs(De,ge,xe,new On,T,"far off")).then(()=>tu(ge,ao?512:1024)).catch(R=>console.warn("the close tiles",R)).then(()=>{Se.tiles=performance.now()}),250),!_e.has("capture")&&!navigator.connection?.saveData&&setTimeout(()=>{let R=document.querySelector("meta[name=rooms]")?.getAttribute("content");R&&!_e.has("src")&&document.head.append(Object.assign(document.createElement("link"),{rel:"modulepreload",href:R,fetchPriority:"low"}))},4e3),$e&&$e.layout&&D0("setCamp",$e.SEAT,$e.layout),W5(),$e&&M&&pt(()=>import("./host-E4L4JMAL.js"),"the fishing seat").then(({createSeat:R})=>{et=R({renderer:ge,camera:de,scene:xe,station:$e,sea:fo,pano:$t.panoTex,warm:B=>_t.prepare(xe,de,B),hours:()=>uo,moving:f2,lens:(B,q,G)=>{ic.hold=1-B,de.near=1.5+(G-1.5)*B,de.fov=Ct.fov0+(q-Ct.fov0)*B,Yi()},onChange:B=>{Rt.setQuiet(B),B?Mo.releaseMovement():Mo.syncFromCamera()}}),et&&Yt.push(et.root),We&&(window.FISHSEAT=et),et&&_e.get("fish")==="seat"&&et.sit()}).catch(R=>console.warn("the fishing seat did not load",R)),$e&&We&&(window.STATION=$e);let C=(R,B)=>Math.round(Se[B]-Se[R]);console.info(`load: fetch ${C("t0","fetched")} ms, parse ${C("fetched","parsed")} ms, build ${C("parsed","visited")} ms, finish ${C("visited","ready")} ms (warm-up included)`),window.T_LOAD=Se,V0=!!ra;let D=ra&&await rd(ra,{lookat:qi,house:Pe,hours:fc});V0=!1;let I=document.getElementById("loading");if(I.style.opacity=0,setTimeout(()=>I.remove(),700),wt({type:"ready"}),M2.ready(),la.ready(),D&&ra.bench&&qe.sit(!0),We&&_e.get("off")){let R=new Set(_e.get("off").split(","));if(R.has("post")&&k2(!1),R.has("mirror")&&(Fe.noMirror=!0),R.has("shadow")&&(ge.shadowMap.enabled=!1),R.has("meadow"))for(let{mesh:B}of Yo)B.visible=!1;R.has("tree")&&xe.traverse(B=>{B.isMesh&&B.geometry.attributes._tree_id&&(B.visible=!1)}),R.has("water")&&fo&&(fo.visible=!1),console.info("off: "+[...R].join(", "))}if(pt(()=>import("./fish-body-PGZK5K2B.js"),"the fish").then(({fishGeometry:R})=>Rt.leap.setBody(R())).catch(R=>console.warn("the fish did not load; none leaps",R)),x){for(let R of x)Dt.has(R.o)&&(R.corners=R.positions.slice());Se.lightenPending=!0,Eh(x,{workerUrl:new URL("./simplify-worker.js?v="+co,import.meta.url).href,ratio:0,later:$r.add,fine:{errors:Dh,moving:[Ce.mesh,Ce.pending]}}).then(R=>{Se.mirrorFar=R;for(let B of x)B.o.userData.lod&&(Ai.add(B.o,Dh.at(-1)),$r.add(()=>m2.add(B.o))),B.corners&&(Dt.levelsOf(B.o,B.corners),B.corners=null);console.info("mirror levels (desktop): "+R.map(B=>`${B[0]} ${B[1]} -> ${B[2]}`).join("; ")+` in ${R[0]?R[0][3]:0} ms`)},R=>console.warn("mirror levels failed; the mirror keeps every triangle",R)).then(()=>{let R=Ti(qr(xe,z0,B=>!v(B)||g.some(q=>q.o===B)).filter(B=>B.geometry.attributes.position.array));return A0([...g,...R].map(B=>({...B,attributes:[]})),{errors:wh,workerUrl:new URL("./simplify-worker.js?v="+co,import.meta.url).href,each:B=>{Dt.has(B.o)&&Dt.levelsOf(B.o,B.positions),B.o.userData.lod.fine&&Ai.add(B.o)}})}).then(R=>{Se.lake=R,console.info("the lake's levels (desktop): "+R.map(B=>B.join(" ")).join("; ")+` in ${R.ms} ms`)},R=>console.warn("no levels for the lake; it keeps every triangle",R)).finally(()=>{Se.lightenPending=!1})}let W=()=>{if(!Gr)return;let R=qr(xe,1500,B=>w(B)||Gr.some(q=>q.o===B)).filter(B=>B.geometry.attributes.position.array);A0([...Gr,...L0(R)],{workerUrl:new URL("./simplify-worker.js?v="+co,import.meta.url).href,each:B=>{B.o.userData.lod.fine&&$r.add(()=>tr.add(B.o)),Dt.has(B.o)&&Dt.levelsOf(B.o,B.positions)}}).then(B=>{Se.eyeLevels=B,console.info("eye levels (phone): "+B.map(q=>q.join(" ")).join("; ")+` in ${B.ms} ms`)},B=>console.warn("no eye levels; the near ones stay",B))};if(Fo?.length||W(),Fo&&Fo.length){Se.lightenPending=!0;let R=(Ce.mesh||Ce.pending)&&(Ce.mesh||Ce.pending).geometry;_h(Fo,y,{workerUrl:new URL("./simplify-worker.js?v="+co,import.meta.url).href,far:{ratio:.04,error:.4},keep:new Set([R])}).then(B=>{Se.lightened=B;for(let q of Fo)q.userData.lod&&($r.add(()=>fn.add(q)),Dt.levelsOf(q));console.info("lightened (phone): "+B.map(q=>`${q[0]} ${q[1]} -> ${q[2]} near / ${q[3]} far tris`).join("; ")+` in ${B[0]?B[0][4]:0} ms`)},B=>{console.warn("lightening failed; the phone keeps every triangle",B),Ma(xe,new Set([(Ce.mesh||Ce.pending)&&(Ce.mesh||Ce.pending).geometry]))}).finally(()=>{Se.lightenPending=!1,Se.lighten=performance.now(),W()})}if(Eo.readyAt||(Eo.readyAt=performance.now()),he){let R=new At,B=new ze,q=new po;Ce.seen=()=>{let G=Ce.mesh;return!G||G.castShadow||!G.visible?!!G&&G.castShadow:(G.geometry.boundingSphere||G.geometry.computeBoundingSphere(),q.copy(G.geometry.boundingSphere).applyMatrix4(G.matrixWorld),q.radius+=1,B.multiplyMatrices(de.projectionMatrix,de.matrixWorldInverse),R.setFromProjectionMatrix(B),R.intersectsSphere(q))}}_e.get("tier")==="phone"&&ko.wholeLadder()})()},e=>{Ls(C0),console.error("island_world.glb failed to parse",e),ln("The island could not load.")});var E2=!0,_t=Jp({renderer:ge,samples:We&&+_e.get("msaa")||(he&&!ac?4:2),halfKuwahara:!1});Jh=!0;h1(_t.target);Rt.overPost({renderer:ge,post:_t});We&&(window.POST=_t);var M2=Up({renderer:ge,scene:xe,extraTextures:sa,build:co,overlay:_e.has("stats"),tier:()=>({memory:he,touch:document.body.classList.contains("touch"),applied:Eo.applied,ladderOn:Eo.on}),load:()=>Se,targets:()=>{let e=ge.domElement,t=[{name:"canvas",w:e.width,h:e.height,bpp:8}];if(t.push(..._t.targets()),fo){let n=fo.getRenderTarget();t.push({name:"mirror",w:n.width,h:n.height,bpp:8})}return Bn.light&&Bn.light.shadow.map&&t.push({name:"shadow",w:Bn.light.shadow.mapSize.x,h:Bn.light.shadow.mapSize.y,bpp:8}),Kr.cache&&t.push({name:"shadow cache",w:Kr.cache.width,h:Kr.cache.height,bpp:8}),t}});matchMedia("(prefers-reduced-motion: reduce)").matches&&(St.on=!1);r2();function k2(e){E2=e}var{SUN:Bn,placeSun:eg,setLiveLight:z2,updateShadowMapSize:tg,updateShadowUniforms:og}=fh({scene:xe,oilSun:at,plasterLive:Tt,visibleSunOn:rc,shadow:Ne,knobs:Fe}),Kr=sf({renderer:ge,light:Bn.light,knobs:Fe,on:Ne.on,near:Ne.near,lite:Ne.lite.value>.5});We&&(window.SHADOW_CACHE=Kr);{let e=ge.shadowMap,t=e.render,n=Wt,o=new ke,a=n.uBranch.value.map(()=>new ke);e.render=function(...i){if(!(he&&Fe.shadowHold&&Fe.shadowEveryFrame!==!0)||!this.autoUpdate&&!this.needsUpdate)return t.apply(this,i);let r=n.uFlutter.value,c=[Ve.heave.value,Ve.roll.value,Ve.pitch.value];o.copy(n.uTrunk.value),n.uTrunk.value.set(0,0),n.uBranch.value.forEach((d,p)=>{a[p].copy(d),d.set(0,0)}),n.uFlutter.value=0,Ve.heave.value=Ve.roll.value=Ve.pitch.value=0;try{return t.apply(this,i)}finally{n.uTrunk.value.copy(o),n.uBranch.value.forEach((d,p)=>d.copy(a[p])),n.uFlutter.value=r,[Ve.heave.value,Ve.roll.value,Ve.pitch.value]=c}}}if(We){let{installDevPanel:e}=await import("./dev-panel-STLPR57B.js");await e({Vector3:X,MathUtils:ro,camera:de,FLY:Ct,setCamMode:a2,restoreHero:lc,LOOKAT:qi,HOME_DROP:t2,postMat:_t.material,Wind:Xr,WIND:St,placeSun:eg,HORIZON:ic,applyHorizon:Yi,COLLIDE:lo,groundY:Je,windowVariants:ti,TERRAIN_PROFILE:rr,setPainterly:k2,setLiveLight:z2,VISIBLE_SUN:Qr,BUILD:co})}var ng=document.getElementById("fps"),N0=0,P0=performance.now(),oa=performance.now(),ta=0,Ur=0,er=ao;for(let e of["pointerdown","pointermove","touchstart","keydown","wheel"])addEventListener(e,()=>{oa=performance.now()},{passive:!0});var Ph=0,Bi=performance.now(),O0=new X;function T2(){if(!Pe.door||Pe.state==="ready"||Pe.pending||_e.has("nohouse"))return;de.getWorldDirection(O0);let e=!1;for(let t of Pe.doors){let n=t.x-de.position.x,o=t.z-de.position.z,a=Math.hypot(n,o);a>30||Math.abs(de.position.y-t.y)>3||(Pe.state==="idle"&&a<20&&Pe.prefetch(),a<4.5&&n*O0.x+o*O0.z>.35*a&&(e=!0))}Pe.byDoor=e,e?Ao().show(Pe.state==="failed"?"try again":pf.in,()=>{Ct.on||a2("fly"),Mo.releaseMovement(),Pe.pending=!0,Ao().show("0%",null),Pe.state==="failed"&&(Pe.state="idle"),Pe.load()}):Ao().hide()}var Wi=y1(ge.getContext()),Oh={position:new X,rotation:new xt,projection:new ze,w:0,h:0,remember(){this.position.copy(de.position),this.rotation.copy(de.quaternion),this.projection.copy(de.projectionMatrix),this.w=ge.domElement.width,this.h=ge.domElement.height},unchanged(){return this.w===ge.domElement.width&&this.h===ge.domElement.height&&this.position.distanceToSquared(de.position)<1e-8&&1-Math.abs(this.rotation.dot(de.quaternion))<1e-10&&this.projection.equals(de.projectionMatrix)}};ge.setAnimationLoop(b1(e=>{if(!Se.ready||V0)return;let t=window.SCROLL;if(t?.busy&&(oa=performance.now(),t.inside)){Ur=ta=0,Bi=oa,t.frame(e);return}let n=Wi.ready(),o=performance.now(),a=Pe.pending&&Pe.state==="loading";if(a&&(Ao().show(Math.min(99,Math.round(100*Pe.progress))+"%",null),(!n||!ko.resizePending)&&Oh.unchanged()&&(Wi.slow||Pe.view?.covered(de)))){Ur=ta=0,Bi=o;return}(Mo.active()||et&&et.moving)&&(oa=o);let i=!(et&&et.busy)&&!uo?.busy&&!Vi?.day.on&&o-oa>(er?2e4:2e3),r=Fe.dragFps!==!1&&o-oa<400,d=i&&window.HOUSE_WALK?.cat?.inAction()?er?1e3/30:1e3/60:er?1e3/20:1e3/30,p=a?1e3/12:i?d:er&&!r?1e3/30:0;if(We&&(window.__rest={idle:i,minInterval:p,sinceInput:Math.round(o-oa),touch:er}),e>0||(e=o),p||(ta=0),p){if(e<ta-4)return;ta=e-ta>p?e+p:ta+p}let m=performance.now(),l=Ur?e-Ur:m-Bi;Ur=e;let f=l/1e3,s=Math.min(f,1/15),u=Math.min(f,.1);Eo.on&&Eo.readyAt&&m-Eo.readyAt>3e3&&!i&&!a&&ko.tierStep(l,m,er?40:20),Eo.readyAt&&M2.frame(l),Bi=m,St.on&&(Ph+=s,Xr.step(s),bt.step(s),Wt.step(s),Ce.step(s)),St.t.value=Ph,$t.update(u),Rt.parts.flock.others=qe.state!=="free"||!!uo?.busy,Rt.update(u),Ui?.update(u),n&&R2(),et&&et.busy?et.tick(u):(Ct.on?i2(u):l2(u),T2(),qe.tick(u)),$0.step(),uo?.tick(u),Vi?.tick(u,qe.place?qe.state:"free"),Gi.update(de.position,m/1e3),m-P0>=500&&(ng.textContent=`${Math.round(N0*1e3/(m-P0))} fps \xB7 wind ${Xr.U.toFixed(1)} m/s`,N0=0,P0=m),!Ct.on&&!(et&&et.busy)&&(sc.update(),s2(null)),et&&et.near(de.position),O5(),n&&(N0++,mc(e),t?.busy&&t.after(s),Pe.state==="loading"||Pe.state==="idle"&&Pe.byDoor?(Oh.remember(),Wi.submitted()):Wi.clear())}));var Ni=!0,Ch=-1,Fh=0,Z0=0;function R2(){ko.resizeForFrame()&&(de.aspect=innerWidth/innerHeight,Ct.fov0=n2(de.aspect),et?.busy||(de.fov=Ct.fov0),Yi(),qe.refit())}function mc(e=performance.now()){ko.resizePending&&R2(),window.HOUSE_WALK?.cat?.advance(e),Z0++,$r.look(de);let t=.5*ge.domElement.height*Math.abs(de.projectionMatrix.elements[5]),n=sr.update(Math.hypot(de.position.x-Wt.cx,de.position.z-Wt.cz),t);if(sr.main(),p2?.update(de),he){let r=fn.update(de),c=performance.now();(Fe.shadowHold&&Fe.shadowEveryFrame!==!0?r||Kr.stats.away||Math.abs(n-Ch)>.05||c-Fh>4e3:Fe.shadowEveryFrame!==!1||(Z0&1)===1)&&(Ni=!0,Ch=n,Fh=c),ge.shadowMap.autoUpdate=!1,ge.shadowMap.needsUpdate=Ni,Ni=!1}cn.update(de)&&(Ni=!0),Fe.eyeLevel!==!1&&(m2||tr)?.eye(de,t,Fe.eyePx),Ci.update(de),Vr.update(de),u2.update(de),Fe.insectSight!==!1?Rt.insects.look(de):Rt.insects.show(),Pi?.update(de,t),Oi?.update(de,t),mn&&(mn.swell.want=qe.place?.swell&&(qe.state==="seated"||qe.state==="in")?1:0),mn&&mn.updateCamera(de,Dn.level,et?.busy,et&&$e.SEAT),tg(),og(),Ed(St.t.value),$i.value=Fe.lodOff?0:1,Fe.mirrorKeep!==void 0&&(uc.value=Fe.mirrorKeep),ml(de,1,$i.value>=.5,Fe.lodRangeOff),or?.update(de,ge);let o=window.HOUSE_WALK,a=(o?o.byClosedWall:Pe.byDoor)&&Fe.doorView!==!1&&Pe.view,i=Fe.roomView!==!1&&o?.windows;try{let r=Fe.sightLines===!1?null:j0;a&&a.begin(de,fo,Yo,r),i&&i.begin(de,o.doors,ge.shadowMap,Bt,fo,Yo,Fe.roomInMirror?null:Yt,Fe.roomRanges!==!1,r,Pe.view,Fe.storeys!==!1?o.storeys:null),Fe.turfCut!==!1&&or?.cut(e2(de)),E2?_t.render(xe,de,Fe):ge.render(xe,de)}finally{L5(),i&&i.end(),a&&a.end()}}window.RENDER_ONCE=mc;We&&(window.BODIES=Dt);window.STEP=e=>{Ct.on?i2(e):l2(e),T2()};window.HOUSE=Pe;Ih();
