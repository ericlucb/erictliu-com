import{a as jo,b as Tf,c as Rf,d as Lf,e as Af,f as Hf,i as Df,j as Uf}from"./chunk-WRFQ55QK.js";import{a as ws,b as sl,c as Bf}from"./chunk-SI3GMWJE.js";import{a as ps}from"./chunk-4XZFO4ES.js";import"./chunk-RT6XGDVD.js";import{a as tl,b as ol,c as ct,d as On,e as Qc,f as Zc,g as Jc,h as Ef}from"./chunk-LAS2HJDF.js";import{a as Xc,c as Yc,d as kf,e as Ff,g as Gf}from"./chunk-3HOJGZLD.js";import{a as af,b as eo,g as Wf,h as Nf,j as Pf,l as Of,m as Cf,q as wn,r as Ko,s as Ss,u as If,v as _s,x as qf}from"./chunk-PJ3PNBKT.js";import{b as x1,c as g1}from"./chunk-AAEIPFEF.js";import{a as rl}from"./chunk-7BJK746O.js";import{e as yf,f as it,g as wf,h as bf,i as xs,j as Sf,k as _f}from"./chunk-NXZV3RCW.js";import{a as Fc,b as Ic,c as qc,d as Gc,e as Uc,f as Vc,g as $c,h as jc,i as Kc,j as gr,k as la,l as ff,m as uf,n as mf,o as hf,p as vf,q as xf,r as vs,u as gf,w as Mf,x as zf}from"./chunk-GEESD3PJ.js";import{A as Jf,B as cl,C as e1,D as t1,E as o1,F as Rs,I as n1,M as r1,N as a1,O as s1,Q as i1,S as Sr,T as v1,U as ml,V as As,W as dl,a as nt,b as sf,c as lf,d as yn,e as wr,f as br,g as gs,i as ys,j as bs,k as Vf,l as $f,m as Es,n as Ms,o as jf,p as zs,q as Xo,r as il,s as Kf,t as ll,u as ks,v as Ts,w as Xf,x as Yf,y as Qf,z as Zf}from"./chunk-ED24EOHD.js";import{a as vo,c as cs}from"./chunk-CEUU3WP6.js";import{a as ef,b as tf,c as $o,d as ms,e as nl,f as xo,g as Et,h as cf,i as Ao}from"./chunk-RPHINNLF.js";import{b as l1,d as c1,f as Ls,g as f1,h as u1,i as fl,j as ul,k as m1,l as d1,m as p1,n as h1}from"./chunk-FD5H5MO4.js";import"./chunk-4FWFXL7G.js";import{a as pt,b as hs,c as yr,d as al,e as df,f as pf}from"./chunk-3U6JVE7L.js";import{a as xr,b as ia,c as of,d as ds,e as nf,f as rf}from"./chunk-S6VOK5HU.js";import{d as us}from"./chunk-LYDKNKXP.js";import{b as gn,c as Nt,d as vr,e as fs}from"./chunk-RIU5VS4J.js";import{a as De}from"./chunk-GBPPVT34.js";import{$ as ns,$a as Lc,$b as Oc,Ba as jt,C as Jt,Da as so,E as ur,Ea as aa,F as mr,Fa as be,G as yc,Ga as Mc,H as wc,Ha as dt,I as vn,Ia as je,J as dr,Ja as He,L as bc,La as zc,Ma as ot,Oa as as,R as Sc,Ra as kc,Sa as Lt,Ta as ho,Ub as Wc,Wa as Tc,Wb as Nc,Xa as ss,Ya as is,Za as Pn,Zb as Pc,_a as Rc,aa as _c,ab as Vo,ba as Lo,bb as Ac,c as uc,cb as sa,cc as Cc,e as mc,g as Xe,ga as rs,gb as xn,ha as el,i as dc,ib as Hc,ja as ao,ka as ze,l as pc,p as hc,pa as tt,qa as pr,r as vc,rb as Dc,sa as xt,ta as X,ua as Ke,ub as Bc,v as xc,va as po,w as gc,wa as Ec,x as os,xa as ke,z as fr,za as hr,zb as ls}from"./chunk-R64ELLYF.js";import"./chunk-WOT6VMZA.js";var{sin:_r,cos:ca,abs:z2,PI:y1}=Math,fa={x:1.466,y:2.511,z:-8.026,pitch:.36},pl={x:[3.966,5.366],old:(e,t,n)=>(e>3.92&&e<4.01||e>5.32&&e<5.41)&&t>.64&&t<.87&&n>-8.09&&n<-7.8};function w1(){let e=cs({lod:!0}),t=5260085,n=8743241;function o(a,c,d,p,m,l,f,s=0){let u=[];for(let x of[-1,1])for(let E of[-1,1])for(let w of[-1,1]){let v=E*m*.5,g=w*l*.5;u.push(vo(a+x*p*.5,c+v*ca(s)-g*_r(s),d+g*ca(s)+v*_r(s)))}function y(x,E,w,v,g){let b=e.point(u[x],f,g),S=e.point(u[E],f,g);e.face(b,S,e.point(u[w],f,g),e.point(u[v],f,g))}y(0,2,4,6,1),y(1,5,3,7,.68),y(0,1,2,3,.61),y(4,6,5,7,.84),y(2,3,6,7,1.23),y(0,4,1,5,.45)}let r=[8685940,8292471,8555900,7898229,8884603];for(let a of Fc)for(let c of[-1,1]){let d=a+c*Ic,p=$c(d);for(let m=0;m<5;m++){let[l,f]=jc(d,m),s=p+l,u=Gc+f-l;o(d+(m-2)*qc,s+u*.5,Uc+.0305,.097,u,.061,r[(m+(c===1?2:0))%5])}for(let m of Vc){let l=p+m;o(d,l,-7.901,.5,.079,.039,7633766),o(d,l+.038,-7.926,.5,.009,.009,10921346),o(d-c*.117,l,-7.926,.31,.028,.011,t),e.tube(vo(d-c*.267,l-.038,-7.92),vo(d-c*.267,l+.038,-7.92),.014,.014,t,7);for(let f of[0,.19])e.blob(d-c*f,l,-7.935,.01,.01,.005,10059869,0,4)}}let i=fa.x;for(let a of[-1,1]){let c=i+.643*a;o(c,2.33,-7.837,.063,.394,.081,6902584),o(c,2.449,-8.046,.058,.062,.47,8020550,-fa.pitch),o(c,2.321,-8.036,.064,.063,.428,n,.56)}for(let a=0;a<10;a++){let c=i+(a-4.5)*.165,d=.011*ca(a*1.35)-.016*_r(a*y1/9);o(c,fa.y+d*.4,fa.z,.163,.044,.598+.016*_r(a*3),[8744275,9599835,9008734][a%3],-fa.pitch)}o(i,2.373,-8.289,1.683,.079,.054,7757896),o(i,2.417,-8.302,1.695,.019,.058,10127725);for(let a of pl.x){o(a,.706,-7.806,.062,.3,.052,6046258),o(a,.836,-7.964,.056,.04,.3,6703670);let c=7,d=.021,p=[];for(let m=0;m<=c;m++){let l=m/c*y1/2,f=.232,s=.594+f*_r(l),u=-7.826-.25*(1-ca(l)),y=vo(0,.25*_r(l),f*ca(l)).normalize(),x=.019+.007*z2(2*m/c-1);p.push([-1,1].map(E=>[-1,1].map(w=>vo(a+w*d,s+E*x*y.y,u+E*x*y.z))))}for(let m=0;m<c;m++){let[l,f]=[p[m],p[m+1]],s=6440757,u=.62+.4*m/c,y=(x,E,w,v,g)=>e.face(e.point(x,s,g),e.point(E,s,g),e.point(w,s,g),e.point(v,s,g));y(l[0][0],l[0][1],f[0][0],f[0][1],1.25-u*.5),y(l[1][1],l[1][0],f[1][1],f[1][0],u),y(l[0][1],l[1][1],f[0][1],f[1][1],.88),y(l[1][0],l[0][0],f[1][0],f[0][0],.88)}}return e.finish("Weathered shutters and rain board")}var k2=`
varying highp vec4 vCloth; varying highp vec4 vSewn; 
float wHash(vec2 p) { p = fract(p * vec2(.1031, .1030)); p += dot(p, p.yx + 33.33); return fract((p.x + p.y) * p.x); }
float wNoise(vec2 p) { vec2 i = floor(p), u = fract(p); u = u * u * (3. - 2. * u); return mix(mix(wHash(i), wHash(i + vec2(1., 0.)), u.x), mix(wHash(i + vec2(0., 1.)), wHash(i + 1.), u.x), u.y); }
float wBand(float v, float at, float half_, float px) { return clamp((half_ - abs(v - at)) / max(px, .0002) + .5, 0., 1.) * min(1., 2. * half_ / max(px, .0002)); }
${Yc}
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
`,T2=`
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
  float A = wHash(vec2(own, 3.)), B = wHash(vec2(own, 8.)), C = wHash(vec2(own, 15.));
  a = max(a, wFold(p, held.x, vec2(held.x + wide * (.42 + .10 * A), h * (.62 + .14 * B)), .034 + .060 * wide, s, swell, px));
  a = max(a, wFold(p, held.x, vec2(held.x + wide * (.12 + .06 * C), h * (.80 + .16 * A)), .026 + .042 * wide, s, swell, px));
  a = max(a, wFold(p, held.y, vec2(held.y - wide * (.30 + .14 * C), h * (.72 + .16 * A)), .034 + .056 * wide, s, swell, px));
  a = max(a, wFold(p, held.y, vec2(held.y - wide * (.36 + .10 * B), h * .24), .016 + .016 * wide, s, swell, px) * .85);
  float shade = a.x, deep = a.y;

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
`;function b1(e){let t=e.onBeforeCompile,n=e.customProgramCacheKey?.bind(e);return e.onBeforeCompile=(o,r)=>{t?.call(e,o,r),o.uniforms.uWashNight=Nt,o.uniforms.uWashGold=fs,o.vertexShader=`attribute vec4 aCloth, aSewn; varying highp vec4 vCloth; varying highp vec4 vSewn; 
`+o.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vCloth = vec4(aCloth.w < 1.5 ? (modelMatrix * vec4(position, 1.)).xyz : aCloth.xyz * ${1e-4}, aCloth.w); vSewn = vec4(aSewn.xyz * ${1e-4}, aSewn.w);
 if (dot(transformedNormal, transformedNormal) < 1e-8) transformedNormal = vec3(0., 1., 0.);
 if (aCloth.w < 1.5 && vCloth.y < 1.17) { transformed.y -= .12 / length(modelMatrix[1].xyz); vCloth.y -= .12; }`),o.fragmentShader=k2+T2+o.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
 diffuseColor.rgb = washed(vCloth, vSewn);`)},e.customProgramCacheKey=()=>(n?n():"")+"-washing-cut",e}var{sin:Cn,cos:Er,PI:M1,min:z1,max:k1,asin:R2}=Math,hl=M1*2,L2=(e,t,n)=>{let o=z1(1,k1(0,(n-e)/(t-e)));return o*o*(3-2*o)},Fn={head:.046,crotch:.0066,foot:-.07,r:.0086,nip:.0032},S1=(e,t,n)=>[ct.mid[0]+e*ct.along[0]+(t+ct.off)*ct.across[0],n+On(e),ct.mid[1]+e*ct.along[1]+(t+ct.off)*ct.across[1]],_1=0,E1=1,A2=2,H2=3;function D2(){let e=us(),t=Fn.r,n=a=>{let c=a?13:6;Qc.forEach(([m,l,f],s)=>{e.id=s;let u=1+.05*Cn(s*5.1),y=Er(l),x=Cn(l),E=Er(f),w=Cn(f);e.shift=([b,S,M])=>{let k=b*y-M*x,h=b*x+M*y;return S1(m+k,S*E-h*w,S*w+h*E+On(m)-On(m+k))};let v=Fn.head*u,g=a?[[v,1e-4],[v-6e-4,.004],[v-.0024,.0073],[v-.0054,.0094],[v-.0086,.0098],[v-.0118,.0088],[v-.0142,.007],[v-.0162,.0064],[v-.0184,.0067],[v-.022,.008],[.019,t],[.015,t],[Fn.crotch,t]]:[[v,1e-4],[v-.004,.0088],[v-.01,.0096],[v-.016,.0064],[Fn.crotch,t]];e.net(g.length-1,c,(b,S,M,k)=>{let[h,_]=g[k],z=b*hl;e.put([_*Er(z),_*Cn(z),h],b,h,_1)}),a&&e.net(3,c,(b,S,M,k)=>{let h=b*hl,_=t+[2e-4,.001,.001,2e-4][k];e.put([_*Er(h),_*Cn(h),[.0108,.011,.0182,.0184][k]],b,k/3,A2)});for(let b of[-1,1]){let S=a?[0,.1,.3,.55,.78,.92,.975,1]:[0,.5,1],M=(k,h)=>{let _=Fn.crotch+(Fn.foot*u-Fn.crotch)*k,z=t*(1-.1*k)*(k>.9?Math.sqrt(k1(.1,1-((k-.9)/.108)**2)):1),T=.004+.003*L2(.55,1,k),H=R2(z1(.94,.003/z)),D=H+(M1-2*H)*h;return[z*Er(D),b*(T+z*Cn(D)-.003),_]};e.net(S.length-1,a?10:4,(k,h,_,z)=>e.put(M(S[z],k),.5+b*(.05+.4*k),M(S[z],k)[2],_1)),e.net(S.length-1,1,(k,h,_,z)=>e.put(M(S[z],k),k,M(S[z],k)[2],E1)),a&&e.net(1,10,(k,h)=>{let _=M(1,k),z=M(1,.5);e.put(h?[0,(_[1]+z[1])/2,_[2]-8e-4]:_,k,h,E1)})}}),e.shift=m=>m,e.id=20;let d=a?140:40,p=a?9:4;e.net(d,p,(m,l)=>{let f=ct.end*(2*l-1),s=m*hl;e.put(S1(f,ct.r*Er(s),ct.r*Cn(s)),m,f,H2)})};n(!0);let o=e.index.length;n(!1);let r=e.mesh("","",null,"","").geometry,i=r.index.array;return{geometry:r,near:new be(i.slice(0,o),1),far:new be(i.slice(o),1)}}var B2=`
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
`;function T1(e){let{geometry:t,near:n,far:o}=D2(),r=new so({side:Xe,fog:!0});t.setIndex(n),t.computeBoundingSphere(),r.name="line-pegs",e(r);let i=r.onBeforeCompile,a=r.customProgramCacheKey.bind(r);r.onBeforeCompile=(d,p)=>{i.call(r,d,p),d.vertexShader=`attribute vec3 made; attribute float own; varying vec4 vPeg; varying vec3 vPegAt;
`+d.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vPeg = vec4(made, own); vPegAt = position;`),d.fragmentShader=`varying vec4 vPeg; varying vec3 vPegAt;
`+B2+d.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
 diffuseColor.rgb = linePegs(vPegAt, vPeg);`)},r.customProgramCacheKey=()=>a()+"|line-pegs";let c=new He(t,r);return c.name="The line and its pegs",c.castShadow=!0,c.receiveShadow=!1,c.userData.keepPainted=!0,c.userData.lod={near:n,far:o,on:"near"},c}var Hs=.5,bn=8;function W2(e,t,n){let[o,r,i]=t,a=Array.from({length:Math.ceil((n-r)/Hs)},()=>[]);for(let l=0;l<e.count;l++){let f=e.getY(l);if(f<=r||f>=n)continue;let s=e.getX(l),u=e.getZ(l);Math.hypot(s-o,u-i)<4&&a[Math.floor((f-r)/Hs)]?.push(s,u)}let c=[],d=o,p=i,m=1;return a.forEach((l,f)=>{for(let s=0;s<4;s++){let u=[];for(let E=0;E<l.length;E+=2)Math.hypot(l[E]-d,l[E+1]-p)<m*1.45+.08&&u.push(l[E],l[E+1]);if(u.length<16)return;let y=E=>{let w=u.filter((v,g)=>g%2===E).sort((v,g)=>v-g);return(w[Math.floor(w.length*.03)]+w[Math.floor(w.length*.97)])/2};d=y(0),p=y(1);let x=[];for(let E=0;E<u.length;E+=2)x.push(Math.hypot(u[E]-d,u[E+1]-p));m=x.sort((E,w)=>E-w)[x.length>>1]}c.push([d,r+(f+.5)*Hs,p,m])}),c}function R1(e,t,n){let o=W2(e,t,n);if(o.length<4)return null;let[r,i]=[o[0],o[o.length-1]];o.unshift([r[0],r[1]-1,r[2],r[3]*1.15]),o.push([i[0],i[1]+Hs,i[2],i[3]*.8]);let a=[],c=[];return o.forEach(([d,p,m,l],f)=>{for(let s=0;s<bn;s++){let u=s/bn*Math.PI*2;if(a.push(d+l*Math.cos(u),p,m+l*Math.sin(u)),!f)continue;let y=(f-1)*bn+s,x=(f-1)*bn+(s+1)%bn;c.push(y,y+bn,x,x,y+bn,x+bn)}}),N2("Trunk shade",a,c)}function L1(e){let t=new je,{geometry:n}=e;t.setAttribute("position",n.attributes.position),t.setIndex(e.userData.lod.sun||e.userData.lod.far),t.boundingSphere=n.boundingSphere;let o=A1("Laundry shade",t);return o.userData.shadowDynamic=o.userData.dynamic=!0,o}function N2(e,t,n){let o=new je;o.setAttribute("position",new dt(t,3)),o.setIndex(n);let r=A1(e,o);return r.userData.shadowStatic=!0,r}function A1(e,t){let n=new He(t,new so({colorWrite:!1,depthWrite:!1,side:Xe}));return n.name=e,n.castShadow=!0,n.layers.set(ef),n}function H1(e){return e.max.z-e.min.z>3?-1:e.max.z-e.min.z>e.max.x-e.min.x?3:e.max.y+e.min.y>4.9?1:e.min.z<-3.52?2:0}var D1=`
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
`;var B1=`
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
`,In=16,qt={rect:{value:Array.from({length:In},()=>new tt(0,0,-1,-1))},no:{value:new Float32Array(In)},span:{value:Array.from({length:4},()=>new ze(0,0))},kind:{value:new Float32Array(In)},n:0},ua=[];function W1(e,t=!1,n=-3.52,o=1.47){if(qt.n>=In)return;let r=e.max.x-e.min.x,i=e.max.z-e.min.z,a={rect:null,wall:0,kind:t?1:0,no:qt.n++};i<r?(a.rect=[e.min.x,e.min.y,e.max.x,e.max.y],a.wall=e.min.z>n?0:1):(a.rect=[-e.max.z,e.min.y,-e.min.z,e.max.y],a.wall=e.min.x<o?2:3),ua.push(a),ua.sort((c,d)=>c.wall-d.wall||c.no-d.no),ua.forEach((c,d)=>{qt.rect.value[d].fromArray(c.rect),qt.kind.value[d]=c.kind,qt.no.value[d]=c.no}),qt.span.value.forEach((c,d)=>c.set(ua.filter(p=>p.wall<d).length,ua.filter(p=>p.wall<=d).length))}var N1=`uniform vec4 uHwOpen[${In}]; uniform vec2 uHwOpenSpan[4]; uniform float uHwOpenNo[${In}], uHwOpenKind[${In}];
`,P1=`{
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
      if(uHwOpenKind[i]>.5) continue;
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
}`,O1=`{

  float tile=1.-smoothstep(.25,.80,length(fwidth(vec2((u+5.246)/.2685,vRoofLocal.y/.377))));
  #ifdef USE_MAP
  vec3 baseTile=sampledDiffuseColor.rgb*diffuse;
  outgoingLight*=mix(vec3(1.),softPic(map,vMapUv,5.).rgb*diffuse/max(baseTile,vec3(.018)),1.-.25*tile);
  #endif
}`,C1=`{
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
}`,F1=`{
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
}`;var ma={sun:{value:null},live:{value:0}},P2="vec3(.765,0.,.644)",Mr=la.front,I1=.744,ft=e=>{let t=String(+e.toFixed(4)),n=/\./.test(t)?t:t+".";return e<0?`(${n})`:n},q1={day:[-.86,-1.42],low:[1.15,-.52]},go={rafter:-6.91+(xo[0].x[0]+xo[0].x[1])/2,bay:.558,half:.043,under:4.218,out:.25,tiles:4.4,lip:.255},vl=`

float thrown(vec2 p, vec4 r, float a, float b, vec2 lean){
  if(a>=b) return -1.;
  vec2 u=(p-r.xy)/lean, v=(p-r.zw)/lean, lo=min(u,v), hi=max(u,v); return (min(min(hi.x,hi.y),b)-max(max(lo.x,lo.y),a))*min(abs(lean.x),abs(lean.y)); }

float leafShade(vec2 p, float size, vec2 heart, vec2 r){ vec2 q=p/size, c=floor(q); float in_=-1.;
  for(int j=-1;j<=1;j++) for(int i=-1;i<=1;i++){ vec2 o=c+vec2(float(i),float(j)); float a=hwHash(o+3.7), b=hwHash(o+19.1); vec2 e=((o+.5)*size-heart)/r; if(b>1.45*(1.-dot(e,e))) continue;
    vec2 d=q-o-.5-.7*(vec2(hwHash(o+41.),hwHash(o+67.))-.5); float w=a*6.283, s=sin(w), k=cos(w); d=vec2(d.x*k+d.y*s,d.y*k-d.x*s)/mix(.75,1.15,b); float half_=.34*(1.-d.x*d.x/.52)*(1.+.35*d.x); in_=max(in_,min(half_-abs(d.y),.72-abs(d.x))); }
  return in_*size; }

float lampShade(vec2 p, vec2 lean, float soft){
  vec2 top=vec2(${ft(Mr.x)},${ft(Mr.y+.457)}), tip=top+lean*${ft(Mr.z-I1)}, q=p-vec2(${ft(Mr.x)},${ft(Mr.y)})-lean*${ft(Mr.z-I1)}; if(max(abs(q.x-.10*sign(top.x-tip.x)),abs(q.y-.37))>.47) return 0.;
  float x=abs(q.x), y=q.y, w=y<.0?mix(.028,.087,smoothstep(-.052,-.004,y)):y<.237?.074+.123*y:y<.317?mix(.134,.043,pow((y-.237)/.080,.62)):y<.340?.030:mix(.054,.007,clamp((y-.340)/.034,0.,1.));
  float in_=min(w-x,min(y+.052,.376-y)), bars=min(min(w-.012-x,abs(x-.5*w)-.0045),min(min(y-.006,.226-y),abs(y-.165)-.0045));
  float s=smoothstep(-soft,soft,in_)*(1.-.58*smoothstep(-soft,soft,bars)*step(.0,y)*step(y,.237));
  vec2 d=tip-top; float rod=min(length(p-top-d*clamp(dot(p-top,d)/dot(d,d),0.,1.))-.0085,max(abs(p.x-tip.x)-.0050,max(p.y-tip.y,tip.y-.090-p.y))); return max(s,smoothstep(soft,-soft,rod)); }

float castShade(vec2 p, float z, float px, float low){
  vec2 lean=mix(vec2(${q1.day.map(ft)}),vec2(${q1.low.map(ft)}),low); float down=-lean.y;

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
`;function zr(e,t=.744,n="1.",o="vCastAt"){let r=e.onBeforeCompile,i=e.customProgramCacheKey.bind(e);return e.onBeforeCompile=(a,c)=>{r.call(e,a,c),Object.assign(a.uniforms,{uCastSun:ma.sun,uCastLive:ma.live,uCastLow:gn,uCastNone:Nt,...a.uniforms.uHwOpen?{}:{uHwOpen:qt.rect,uHwOpenSpan:qt.span,uHwOpenKind:qt.kind}}),a.vertexShader=`varying vec3 vCastAt;
`+a.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vCastAt=position;`),a.fragmentShader=`varying vec3 vCastAt; uniform vec3 uCastSun; uniform float uCastLive, uCastLow, uCastNone; uniform vec4 uHwOpen[16]; uniform vec2 uHwOpenSpan[4]; uniform float uHwOpenKind[16];
`+(/float hwNoise/.test(a.fragmentShader)?"":Yo)+vl+a.fragmentShader.replace("#include <opaque_fragment>",`
      { vec3 way_=normalize(cross(dFdx(vCastAt),dFdy(vCastAt))); if(vCastAt.z>${ft(t)}-.30&&abs(way_.z)>.35){ float px_=max(length(dFdx(vCastAt)),length(dFdy(vCastAt))), sun_=smoothstep(.10,.62,dot(${P2},normalize(mix(vec3(.840,.242,.485),uCastSun,uCastLive))))*(1.-uCastNone)*${n};
        if(sun_>.02) outgoingLight*=castTone(castShade(${o}.xy,${o}.z-${ft(t)},px_,uCastLow)*sun_,${o}.y); } }
      #include <opaque_fragment>`)},e.customProgramCacheKey=()=>i()+"-cast",e}var At=`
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
`;var qn={tile:{value:null},on:{value:0},dusk:Nt,hour:vr},O2=`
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
`;async function U1(e,t){let n=ia(e,O2,t,"bark");await e.compileAsync(n.scene,n.camera),qn.tile.value=n.paint(!0,t<1024?2:8).texture,qn.on.value=1}var kr={behind:[.3,.42],wide:[.66,.36],from:[1.25,1.75],to:[2.2,2.7]},Tr=e=>e.toFixed(2),V1=`
float trunkShade(vec3 p, vec3 sun) {
  float level = max(length(sun.xz), .05); vec2 s = sun.xz / level, b = p.xz - vec2(29.507, -3.097);
  float behind = -dot(b, s), meets = p.y + behind * sun.y / level, wide = mix(${Tr(kr.wide[0])}, ${Tr(kr.wide[1])}, smoothstep(${Tr(kr.from[0])}, ${Tr(kr.from[1])}, meets));
  return smoothstep(${kr.behind.map(Tr)}, behind) * (1. - smoothstep(wide - .08, wide, abs(dot(b, vec2(-s.y, s.x))))) * (1. - smoothstep(${kr.to.map(Tr)}, meets)) * smoothstep(.96, .985, dot(s, vec2(.866, .500)));
}
`,$1=`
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
`,xl={side:[-.921,.391],dusk:{dark:[.125,.078,.076],middle:[.36,.212,.186],lit:[.8,.4,.37],grass:[.085,.12,.06],edge:[.392,.162,.195],quiet:[.275,.117,.162]},night:{dark:[.072,.052,.06],middle:[.16,.118,.118],lit:[.66,.5,.57],grass:[.04,.075,.04],edge:[.205,.314,.418],quiet:[.125,.2,.28]}},G1={far:[.4,.34,.42],near:[.66,.5,.57]},Ho=e=>e.toFixed(3),Qo=e=>`vec3(${e.map(t=>t.toFixed(3))})`,Rr=e=>`mix(${Qo(xl.dusk[e])}, ${Qo(xl.night[e])}, night)`,Lr={toward:2.92,half:.8,near:3.22},j1=`
uniform float uBarkHour; vec3 barkEdge = vec3(0.); float barkShine = 0.;
vec4 moonHash(vec2 p) { return fract(sin(vec4(dot(p, vec2(127.1, 311.7)), dot(p, vec2(269.5, 183.3)), dot(p, vec2(419.2, 371.9)), dot(p, vec2(77.3, 157.1)))) * 43758.5453); }
float moonSway(vec2 p, vec2 n, float seed) { vec2 i = floor(p), f = fract(p); f = f * f * f * (f * (f * 6. - 15.) + 10.); return mix(mix(moonHash(mod(i, n) + seed).x, moonHash(mod(i + vec2(1., 0.), n) + seed).x, f.x), mix(moonHash(mod(i + vec2(0., 1.), n) + seed).x, moonHash(mod(i + 1., n) + seed).x, f.x), f.y) - .5; }
vec2 moonStrokes(float r, float one) {
  vec2 w = barkAt + vec2(.115, 0.) * moonSway(barkAt * vec2(2., 3.), vec2(2., 3.), 301.) + vec2(.052, .012) * moonSway(barkAt * vec2(5., 8.), vec2(5., 8.), 307.), n = vec2(7., 3.), q = w * n, c = floor(vec2(q.x - .5, q.y)), got = vec2(0.);
  for (int j = -1; j <= 1; j++) for (int i = 0; i <= 1; i++) {
    vec2 o = c + vec2(float(i), float(j)); vec4 h = moonHash(mod(o, n) + 341.); vec2 at_ = o + .5 + (h.xy - .5) * vec2(.72, .95), to = q - at_;
    float there = mod(3.14159 * (at_.x / 7. - .0245 * at_.y), 6.28318); if (abs(there - ${Ho(Lr.toward)}) > ${Ho(Lr.half)} || abs(to.y) > .643 || abs(to.x) > .30) continue;
    vec4 k = moonHash(mod(o, vec2(14., 97.)) + 577.); if (k.z > .92) continue;
    float a = to.y * .7 / mix(.20, .45, k.x), across = abs(to.x * .4488 * r + .012 * sin(to.y * 4. + 6. * k.y)), wide = mix(.006, .015, k.w) * max(0., 1. - a * a), on_ = clamp((wide - across) / one + .5, 0., 1.) * min(1., 2. * wide / one);
    if (on_ > got.x) got = vec2(on_, smoothstep(${Ho(Lr.near)}, ${Ho(Lr.near+.06)}, there)); }
  return got;
}
vec4 barkEve(vec3 p, vec3 px, vec3 py, vec3 n, vec3 look, vec3 key, vec3 q, vec4 stroke, float own) {
  float night = smoothstep(.31, .42, uBarkHour) * (1. - smoothstep(.66, .74, uBarkHour)), one = length(abs(px) + abs(py)), w = clamp(9. * one, .012, .20);
  vec2 R, k = normalize(key.xz), side = vec2(${xl.side.map(Ho)}); float r, out_; vec4 s = barkTile(p, px, py, n, own, R, r, out_); s = mix(vec4(.5, .5, 0., 0.), s, uBarkOn);
  vec2 round_ = own > .5 ? normalize(n.xz + 1e-4) : normalize(mix(R, n.xz, .42)); vec3 t = q + vec3(.10, 0., .06) * q.y;
  float long_ = mossNoise(t * vec3(8.5, .62, 8.5) + 5.), pull = mossNoise(t * vec3(11., .50, 11.) + 23.), torn = .20 * (s.r - .5) + .16 * (s.g - .5);
  float lie = dot(round_, side) + .60 * (long_ - .5) + .36 * (s.r - .5) + .18 * (s.g - .5), dark = 1. - smoothstep(.46 - w, .46 + w, lie);

  float sunk = (1. - own) * max(1. - smoothstep(1.28, 1.78, p.y + .22 * (long_ - .5)), .9 * smoothstep(.80, 1.45, r));
  float laid_ = night < 1. ? mossNoise(t * vec3(25., 1.0, 25.) + 53.) + .22 * (s.g - .5) + .34 * (s.r - .5) : 0., need = mix(.84, .53, smoothstep(.42, 1.06, lie)) + .06 - .10 * smoothstep(1.9, 2.8, p.y) + .30 * sunk, lit = (1. - night) * (1. - dark) * smoothstep(need - .5 * w, need + .5 * w, laid_) * (1. - smoothstep(.1, .4, s.b));
  vec3 c = mix(${Rr("middle")} * mix(.72, 1.22, smoothstep(.44 - w, .44 + w, s.r)), ${Rr("dark")}, dark);

  float up = smoothstep(.60 - w, .60 + w, pull + torn), down = 1. - smoothstep(.40 - w, .40 + w, pull + torn);
  c *= 1. + (.22 + .24 * dark) * up - .30 * down + (.16 + .50 * dark) * (s.r - .5) + .26 * (s.g - .5); c = mix(c, ${Rr("lit")} * (1. + .22 * (s.g - .5)), lit);
  if (night > 0. && own < .5 && out_ < 1. && dot(R, vec2(${Ho(Math.cos(Lr.toward))}, ${Ho(Math.sin(Lr.toward))})) > .42) { vec2 m = moonStrokes(r, one); c = mix(c, mix(${Qo(G1.far)}, ${Qo(G1.near)}, m.y) * (1. + .16 * (s.g - .5)), m.x * night * (1. - out_) * (1. - .75 * smoothstep(.3, .7, s.b)) * uBarkOn); }

  float some = smoothstep(.44, .56, mossNoise(q * vec3(3.3, .75, 3.3) + 41.)), ends = 1. - smoothstep(.36, .44, pull);
  c *= 1. - .70 * s.b * max(ends, mix(.42, some, dark));

  float turn_ = .21 * (1. - night), over = abs(dot(n, look)); vec2 across = normalize(vec2(-look.z, look.x) + 1e-4), at_ = vec2(k.x - turn_ * k.y, k.y + turn_ * k.x); float hand = dot(across, at_), way = smoothstep(.04, .20, abs(hand)) * mix(smoothstep(.50, .74, dot(R, across) * sign(hand)), smoothstep(-.1, .2, dot(n.xz, at_)), out_);
  float in_ = max(mix(.22, .11, out_) * (1. - sqrt(max(0., 1. - over * over))), mix(.20, .40, out_) * over * one / max(fwidth(over), 1e-5)), dab = mossNoise(vec3(q.x * 1.5, q.y * 4.2, q.z * 1.5) + 77.) + .30 * (s.g - .5) + .22 * (s.r - .5);
  float wide = mix(.060, .030, out_) * smoothstep(.32, .54, dab) * way, e = smoothstep(.002, .008, wide) * (1. - smoothstep(wide - .7 * one - .002, wide + .7 * one + .002, in_)) * (1. - smoothstep(.15, .45, s.b));
  c = mix(c, ${Rr("grass")} * (.75 + .5 * s.g), sunk * mix(.50, .72, night)); e *= 1. - night;
  barkEdge = mix(${Rr("quiet")}, ${Rr("edge")}, smoothstep(1.70, 2.05, p.y));
  return vec4(c, e);
}
`,Sn={from:[.055,.114],to:[.88,.93],side:[-.866,.5],dark:[.17,.098,.14],middle:[.265,.125,.078],gold:[.415,.285,.165],green:[.15,.165,.03]},K1=`
float barkLowSun() { return smoothstep(${Sn.from.map(Ho)}, uBarkHour) * (1. - smoothstep(${Sn.to.map(Ho)}, uBarkHour)); }
vec3 barkLow(vec3 p, vec3 px, vec3 py, vec3 n, vec3 q, float seen, float own) {
  vec2 R; float r, out_, a_, one = length(abs(px) + abs(py)), w = clamp(9. * one, .012, .20); vec4 s = mix(vec4(.5, .5, 0., 0.), barkTile(p, px, py, n, own, R, r, out_), uBarkOn);
  vec2 round_ = own > .5 ? normalize(n.xz + 1e-4) : normalize(mix(R, n.xz, .42)); vec3 t = q + vec3(.10, 0., .06) * q.y;
  float long_ = mossNoise(t * vec3(8.5, .62, 8.5) + 5.), pull = mossNoise(t * vec3(11., .50, 11.) + 23.), torn = .20 * (s.r - .5) + .16 * (s.g - .5);
  float lie = dot(round_, vec2(${Sn.side.map(Ho)})) + .80 * (long_ - .5) + .36 * (s.r - .5) + .18 * (s.g - .5) - 1.4 * (1. - smoothstep(.25, .70, seen)), dark = 1. - smoothstep(.42 - w, .42 + w, lie), lit = smoothstep(.80 - w, .80 + w, lie);
  vec3 c = mix(mix(${Qo(Sn.middle)}, ${Qo(Sn.gold)}, lit), ${Qo(Sn.dark)}, dark);
  float up = smoothstep(.60 - w, .60 + w, pull + torn), down = 1. - smoothstep(.40 - w, .40 + w, pull + torn);
  c *= 1. + (.26 + .22 * dark) * up - (.28 + .10 * dark) * down + (.44 + .36 * dark) * (s.r - .5) + (.24 + .12 * dark) * (s.g - .5);
  float ridge = abs(mossNoise(t * vec3(13., .55, 13.) + 61.) + .10 * (s.g - .5) - .5), wide = .034 * smoothstep(.28, .62, 1. - long_ + .5 * (s.r - .5)), v = clamp(5. * one, .006, .10);
  c *= 1. - .52 * (1. - smoothstep(wide - v, wide + v, ridge)) * smoothstep(.0, .02, wide);
  float some = smoothstep(.50, .60, mossNoise(q * vec3(4., 1.1, 4.) + 41.)), knot = s.b * max(some, .75 * dark), lip = 0.; vec2 b_;
  if (some * s.a > .04 && s.b < .9 && dark < .9) lip = uBarkOn * some * max(0., barkTile(p + vec3(0., .020, 0.), px, py, n, own, b_, a_, a_).b - s.b);
  c *= 1. - .68 * knot; c = mix(c, c * 1.5 + ${Qo(Sn.gold.map(e=>e*.12))}, lip * (1. - .5 * dark));
  return mix(c, ${Qo(Sn.green)} * (.45 + .75 * lit + .3 * (s.r - .5)), .55 * (1. - own) * (1. - smoothstep(1.30, 1.64, p.y + .16 * (s.r - .5))));
}
`;var da={tile:{value:null},on:{value:0}},C2=`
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
`,F2=`
vec4 at(ivec2 p) { ivec2 n = textureSize(uFrom, 0); return texelFetch(uFrom, (p + n) % n, 0); }
float up(ivec2 p) { vec4 a = at(p); return (a.r + a.g / 255.) * 5.; }
vec4 paint(vec2 uv) {
  ivec2 p = ivec2(gl_FragCoord.xy), i = ivec2(2, 0); float m = 4. * 3. / float(textureSize(uFrom, 0).x); vec4 a = at(p);
  return vec4(clamp(.5 + .5 * .008 * vec2(up(p + i) - up(p - i), up(p + i.yx) - up(p - i.yx)) / m, 0., 1.), a.b, a.a);
}
`;async function X1(e,t){let n=ia(e,C2,t,"coat-height");await e.compileAsync(n.scene,n.camera);let o=n.paint(!1),r=ia(e,F2,t,"trowel",o.texture);await e.compileAsync(r.scene,r.camera),da.tile.value=r.paint().texture,o.dispose(),da.on.value=1}function Y1(e,t,n=0){let o=new Int32Array(t*t),r=o.length,i=0,a=0,c=0;for(;c<r;){for(;a<24;)i|=(e[n++]|0)<<24-a,a+=8;let d=i>>>28,p=c+16<r?c+16:r;for(i<<=4,a-=4;c<p;c++){let m=0,l;for(;a<24;)i|=(e[n++]|0)<<24-a,a+=8;for(;(l=Math.clz32(~i))>=a;)for(m+=a,i=a=0;a<24;)i|=(e[n++]|0)<<24-a,a+=8;for(m+=l,i=i<<l<<1,a-=l+1;a<24;)i|=(e[n++]|0)<<24-a,a+=8;let f=d?m<<d|i>>>32-d:m;i<<=d,a-=d;let s=c%t;o[c]=(f&1?-(f+1>>1):f>>1)+(c<t?s?o[c-1]:0:s?o[c-1]+o[c-t]-o[c-t-1]:o[c-t])}}return o}function Q1(e){let t=new DataView(e).getUint32(0,!0),n=JSON.parse(new TextDecoder().decode(new Uint8Array(e,4,t)).trimEnd()),o=new Uint8Array(e,4+t),r=Y1(o,n.island.N),i=Y1(o,n.ground.N,n.island.bytes),a=({N:c,x0:d,z0:p,cw:m,ch:l},f)=>{let s=new Float32Array(r.length);for(let u=0;u<s.length;u++)s[u]=(r[u]+(f?f[u]:0))/n.scale;return{N:c,x0:d,z0:p,cw:m,ch:l,h:s}};return{island:a(n.island),ground:a(n.ground,i),profile:n.profile}}function Z1(e){let t=e?.polygon;if(!Array.isArray(t)||t.length<3||t.length>32||!t.every(n=>Array.isArray(n)&&n.length===2&&n.every(Number.isFinite))||!Array.isArray(e.center)||e.center.length!==2||!e.center.every(Number.isFinite))throw new Error("Invalid boat waterline");if(!I2(e.center,t)||t.some(n=>Math.hypot(n[0]-e.center[0],n[1]-e.center[1])>2))throw new Error("Boat waterline exceeds shader bounds or has invalid winding");return e}function I2(e,t){return t.every((n,o)=>{let r=t[(o+1)%t.length];return(r[0]-n[0])*(e[1]-n[1])-(r[1]-n[1])*(e[0]-n[0])>=-1e-7})}var J1=`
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
`;var tu=e=>e.extensions.has("WEBGL_compressed_texture_etc")&&!e.extensions.has("EXT_texture_compression_bptc");function eu(e){let t=new Uint8Array(e),n=new DataView(e),o=L=>n.getUint32(L,!0),r=o(48),i=o(64);if(o(12)||o(44)!==1||t[r+12]!==163||n.getUint16(r+10,!0)!==40||o(32)>1||o(36)!==1)throw new Error("not an opaque ETC1S picture");let a=o(20),c=o(24),d=o(40),p=0,m=0,l=0,f=0,s=(L,C)=>{p=L,m=L+C,l=f=0},u=L=>{for(;f<L;)l|=(p<m?t[p++]:0)<<f,f+=8;let C=l&(1<<L)-1;return l>>>=L,f-=L,C},y=L=>{for(;f<16;)l|=(p<m?t[p++]:0)<<f,f+=8;let C=L.of[l&L.mask],A=C>>>16;return l>>>=A,f-=A,C&65535},x=L=>{let C=0,A=0,P;do P=u(L+1),C|=(P&(1<<L)-1)<<A,A+=L;while(P>>L);return C},E=L=>{let C=Math.max(1,...L),A=new Uint32Array(1<<C),P=new Uint32Array(18),q=new Uint32Array(18);for(let W of L)W&&P[W]++;for(let W=1;W<17;W++)q[W+1]=q[W]+P[W]<<1;return L.forEach((W,R)=>{if(!W)return;let B=q[W]++,I=0;for(let U=0;U<W;U++)I=I<<1|B&1,B>>=1;for(;I<A.length;I+=1<<W)A[I]=W<<16|R}),{of:A,mask:A.length-1}},w=()=>{let L=u(14);if(!L)return null;let C=new Array(21).fill(0),A=[17,18,19,20,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15,16],P=u(5);for(let R=0;R<P;R++)C[A[R]]=u(3);let q=E(C),W=new Array(L).fill(0);for(let R=0;R<L;){let B=y(q);if(B<17)W[R++]=B;else if(B===17)R+=u(3)+3;else if(B===18)R+=u(7)+11;else{let I=B===19?u(2)+3:u(7)+7,U=W[R-1];for(;I-- >0;)W[R++]=U}}return E(W)},v=n.getUint16(i,!0),g=n.getUint16(i+2,!0),b=[o(i+4),o(i+8),o(i+12)],S=i+20+20*d,M=new Uint32Array(v),k=new Uint32Array(g);s(S,b[0]);{let L=[w(),w(),w()],C=w(),A=u(1),P=[16,16,16],q=0;for(let W=0;W<v;W++){q=q+y(C)&7;for(let R=0;R<(A?1:3);R++)P[R]=P[R]+y(L[P[R]<=9?0:P[R]<=21?1:2])&31;A&&(P[1]=P[2]=P[0]),M[W]=(P[0]<<3|P[1]<<11|P[2]<<19|(q<<5|q<<2|3)<<24)>>>0}}s(S+b[0],b[1]);{if(u(2))throw new Error("a shared palette");let L=u(1),C=L?null:w(),A=[0,0,0,0],P=[3,2,0,1];for(let q=0;q<g;q++){let W=0;for(let R=0;R<4;R++){let B=A[R]=L||!q?u(8):y(C)^A[R];for(let I=0;I<4;I++){let U=P[B>>2*I&3],$=4*I+R,V=$&7,te=$>>3;W|=(U&1)<<8*(3-te)+V|U>>1<<8*(1-te)+V}}k[q]=W>>>0}}s(S+b[0]+b[1],b[2]);let h=w(),_=w(),z=w(),T=w(),H=u(13),D=[];for(let L=0;L<d;L++){let C=Math.max(1,a>>L),A=Math.max(1,c>>L),P=C+3>>2,q=A+3>>2,W=new Uint32Array(2*P*q),R=new Uint32Array(H),B=i+20+20*L,I=H>>1,U=0,$=0,V=0,te=0,ne=0,ee=new Uint16Array(P),Q=new Uint8Array(P+1);s(o(80+24*L)+o(B+4),o(B+8));for(let le=0,ue=0;le<q;le++){let ae=0;for(let he=0;he<P;he++){he&1||(le&1?$=Q[he]:(te?(te--,$=V):($=y(h),$===256?(te=x(4)+2,$=V):V=$),Q[he]=$>>4));let Z=$&3,J=ee[he];$>>=2,Z===1?ne=J:Z===2?ne=ae:Z===3&&(ne+=y(_),ne>=v&&(ne-=v)),ae=J,ee[he]=ne;let G;if(U)U--,G=g;else if(G=y(z),G===g+H){let F=y(T);U=(F===63?x(7):F)+2,G=g}if(G>=g){let F=G-g;G=R[F],F&&(R[F]=R[F>>1],R[F>>1]=G)}else R[I++]=G,I===H&&(I=H>>1);W[ue++]=M[ne],W[ue++]=k[G]}}D.push({data:new Uint8Array(W.buffer),width:C,height:A})}return{width:a,height:c,levels:D,srgb:t[r+13]===1&&t[r+14]===2}}var Ds=class{#e=null;#t="";#o=[];#n=typeof Worker>"u";#r(t){return this.#n?new Promise(n=>n(eu(t))):(this.#e||(this.#t=URL.createObjectURL(new Blob([`const etcOf=${eu.toString()};onmessage=({data})=>{try{const p=etcOf(data);postMessage(p,p.levels.map((l)=>l.data.buffer))}catch(e){postMessage({wrong:e.message})}}`],{type:"text/javascript"})),this.#e=new Worker(this.#t),this.#e.onmessage=({data:n})=>{let[o,r]=this.#o.shift();n.wrong?r(new Error(n.wrong)):o(n)},this.#e.onerror=n=>{for(let[,o]of this.#o.splice(0))o(new Error(n.message||"the pictures' worker stopped"))}),new Promise((n,o)=>{this.#o.push([n,o]),this.#e.postMessage(t,[t])}))}async _createTexture(t){let{width:n,height:o,levels:r,srgb:i}=await this.#r(t),a=new Dc(r,n,o,Sc,mr);return a.minFilter=r.length>1?ur:Jt,a.magFilter=Jt,a.generateMipmaps=!1,a.needsUpdate=!0,a.colorSpace=i?Lo:_c,a}load(t,n,o,r){fetch(t).then(i=>{if(!i.ok)throw new Error(t+" "+i.status);return i.arrayBuffer()}).then(i=>this._createTexture(i)).then(i=>n?.(i)).catch(i=>r?.(i))}dispose(){this.#e?.terminate(),this.#t&&URL.revokeObjectURL(this.#t),this.#e=null,this.#t="";for(let[,t]of this.#o.splice(0))t(new Error("let go"))}};var _n=.02,Ar=9.8,ou=new X(.84,.24,.485).normalize(),q2=`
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
  }`,G2=`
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
  }`,nu=`
  float h3(vec3 p) { p = fract(p * .1031); p += dot(p, p.zyx + 31.32); return fract((p.x + p.y) * p.z); }
  float vn3(vec3 p) { vec3 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f);
    return mix(mix(mix(h3(i), h3(i + vec3(1, 0, 0)), f.x), mix(h3(i + vec3(0, 1, 0)), h3(i + vec3(1, 1, 0)), f.x), f.y),
               mix(mix(h3(i + vec3(0, 0, 1)), h3(i + vec3(1, 0, 1)), f.x), mix(h3(i + vec3(0, 1, 1)), h3(i + vec3(1, 1, 1)), f.x), f.y), f.z); }
  float fbm3(vec3 p) { return .55 * vn3(p) + .30 * vn3(p * 2.03 + 7.1) + .15 * vn3(p * 4.11 + 3.3); }`,ru=11,U2=`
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
    float a = (id + .85 * h1(id)) * 6.2831853 / ${ru.toFixed(1)}, big = h1(id + 20.), V = sqrt(19.6 * uH * mix(.22, 1.15, big * big)), lean = mix(.20, .52, h1(id + 40.)), T = .05 + .07 * h1(id + 60.), late = (1. - v) * min(uS, T), s = uS - late, k = 1. - .72 * late / T;
    vO = vec3(cos(a), 0., sin(a)); float out_ = lean * (.35 + 1.15 * v * v); vec3 go = (vO * out_ + vec3(-vO.z, 0., vO.x) * (h1(id + 80.) - .5) * .5 * v + vec3(0., 1., 0.)) * V * k; p = vO * uR1 * .8 + go * s - vec3(0., 4.9 * s * s, 0.);
    vec4 w = modelViewMatrix * vec4(p, 1.); vec3 run = mat3(modelViewMatrix) * (go - vec3(0., 9.8 * s, 0.) + vO * .001); vec2 n = normalize(vec2(run.y, -run.x) + 1e-5);
    float wide = (.016 + .020 * big) * mix(1., .16, pow(v, .55)) * (1. - .5 * smoothstep(.08, .40, uS)) * (1. + 1.3 * smoothstep(.84, .93, v)) * (1. - smoothstep(.93, 1., v)) * smoothstep(0., .03, uS), least = .8 * uPx * -w.z; vPix = min(1., wide / least); w.xy += n * position.x * max(wide, least);
    vC = vec4(position.x, v, id, p.y); gl_Position = projectionMatrix * w;
  }`,V2=`
  uniform float uS, uSeed; uniform vec3 uSun;
  varying vec4 vC; varying vec3 vO; varying float vPix;
  ${nu}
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
  }`;function $2(){let e=[],t=[],n=(r,i,a)=>{let c=e.length/3;for(let d=0;d<=i;d++)for(let p=0;p<=r;p++)e.push(p/r*2-1,d/i,a);for(let d=0;d<i;d++)for(let p=0;p<r;p++){let m=c+d*(r+1)+p;t.push(m,m+1,m+r+1,m+1,m+r+2,m+r+1)}};n(40,2,-1);for(let r=0;r<ru;r++)n(2,14,r);let o=new je;return o.setAttribute("position",new dt(e,3)),o.setIndex(t),o}var j2=`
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
  }`,K2=`
  varying vec2 vQ; varying float vA;
  void main() {
    float d = length(vec2(vQ.x, vQ.y * .9));
    float a = (1. - smoothstep(.55, 1., d)) * vA * .9;
    if (a < .03) discard;
    gl_FragColor = vec4(mix(vec3(.20,.38,.48), vec3(.92,.84,.66), step(-.05, vQ.y + .5 * vQ.x)), a);
    #include <colorspace_fragment>
  }`,X2=`
  uniform float uAge, uOpacity, uDay; varying vec2 vUv;
  void main() { float d = length(vUv - .5) * 2.; float a = (1. - smoothstep(.2, 1., d)) * uOpacity * uDay * (1. - uAge) * min(1., uAge * 8.);
    if (a < .01) discard; gl_FragColor = vec4(.93, .95, .97, a);
    #include <colorspace_fragment>
  }`,Y2=`
  varying vec3 vW; varying vec2 vQ;
  void main() { vQ = position.xz * 2.; vec4 w = modelMatrix * vec4(position, 1.); vW = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }`,Q2=`
  uniform float uAge, uSeed, uOpacity; uniform vec3 uC;
  varying vec3 vW; varying vec2 vQ;
  ${nu}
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
  }`;function au({scene:e,camera:t,rand:n=Math.random}){let o=(G,F)=>G+(F-G)*n(),r=0,i=[0,1,2].map(()=>{let G={uPhase:{value:0},uAmp:{value:.05},uFlex:{value:0},uSun:{value:ou},uSea:{value:_n},uWet:{value:1}},F=new He(new je,new ot({uniforms:G,vertexShader:q2,fragmentShader:G2,side:Xe,fog:!1}));return F.visible=!1,F.frustumCulled=!1,e.add(F),{mesh:F,u:G,leap:null}}),a=i[0].mesh,c=!1;function d(G){for(let F of i)F.mesh.geometry=G;c=!0}let p=$2(),m={value:.001},l=Array.from({length:6},()=>{let G={uS:{value:0},uR0:{value:.1},uR1:{value:.3},uH:{value:.3},uSeed:{value:0},uSun:{value:ou},uPx:m},F=new He(p,new ot({uniforms:G,vertexShader:U2,fragmentShader:V2,transparent:!0,depthWrite:!1,side:Xe,fog:!1}));return F.visible=!1,F.frustumCulled=!1,e.add(F),{mesh:F,u:G,t0:-1e9,life:1}}),f=new ls(.5,40).rotateX(-Math.PI/2),s=Array.from({length:6},()=>{let G={uAge:{value:0},uSeed:{value:0},uOpacity:{value:1},uC:{value:new X}},F=new He(f,new ot({uniforms:G,vertexShader:Y2,fragmentShader:Q2,transparent:!0,depthWrite:!1,fog:!1}));return F.visible=!1,F.frustumCulled=!1,F.renderOrder=-1,e.add(F),{mesh:F,u:G,t0:-1e9,life:1,r:.5}}),u=new ho(1,1),y={value:1},x=Array.from({length:8},()=>{let G={uAge:{value:0},uOpacity:{value:.2},uDay:y},F=new He(u,new ot({uniforms:G,vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }",fragmentShader:X2,transparent:!0,depthWrite:!1,fog:!1}));return F.visible=!1,F.frustumCulled=!1,e.add(F),{mesh:F,u:G,t0:-1e9,life:1.3,p:new X,size:.4}}),E=160,w=new je,v=new Float32Array(E*12),g=[];for(let G=0;G<E;G++){v.set([-1,-1,0,1,-1,0,1,1,0,-1,1,0],G*12);let F=G*4;g.push(F,F+1,F+2,F,F+2,F+3)}w.setAttribute("position",new be(v,3)),w.setIndex(g),w.userData.dynamic=!0;let b=new be(new Float32Array(E*12),3),S=new be(new Float32Array(E*12),3),M=new be(new Float32Array(E*4).fill(-1e9),1),k=new be(new Float32Array(E*4),1);w.setAttribute("aP0",b),w.setAttribute("aV0",S),w.setAttribute("aT0",M),w.setAttribute("aSize",k);let h={uT:{value:0},uPx:m,uSea:{value:_n}},_=new He(w,new ot({uniforms:h,vertexShader:j2,fragmentShader:K2,transparent:!0,depthWrite:!1,side:Xe,fog:!1}));_.frustumCulled=!1,_.visible=!1,e.add(_);let z=0,T=-1;function H(G,F,Y,fe=r){let pe=z;z=(z+1)%E;for(let ce=pe*4;ce<pe*4+4;ce++)b.setXYZ(ce,G.x,G.y,G.z),S.setXYZ(ce,F.x,F.y,F.z),M.setX(ce,fe),k.setX(ce,Y);b.needsUpdate=S.needsUpdate=M.needsUpdate=k.needsUpdate=!0,T=Math.max(T,fe+1.7)}let D=null,L=0,C=[-1e9,-1e9,-1e9,-1e9];function A(G){D=G}let P=G=>G.reduce((F,Y)=>r-Y.t0>Y.life?Y:r-F.t0>r-Y.t0?F:Y,G[0]),q=new X,W=new X;function R(G,F,Y,fe,pe=0){let ce=Y?1+.6*pe:.45,K=Y?.8:.5,oe=P(l);oe.t0=r,oe.life=K,oe.mesh.position.set(G,_n-.01,F),oe.mesh.visible=!0,oe.u.uR0.value=Y?.08:.04,oe.u.uR1.value=Y?.15*ce:.08,oe.u.uH.value=Y?o(.29,.38)*ce:o(.17,.24),oe.u.uSeed.value=n();let se=P(s);se.t0=r+(Y?.13:.07),se.life=Y?3.2:2,se.r=Y?.55*ce:.3,se.mesh.position.set(G,_n+.004,F),se.u.uSeed.value=n(),se.u.uC.value.set(G,_n,F);let Ee=Math.round(Y?o(22,34)*Math.min(ce,1.4):o(8,12)),we=oe.u.uR1.value;for(let Re=0;Re<Ee;Re++){let Te=o(0,Math.PI*2),Le=o(55,80)*Math.PI/180,Me=Y?o(1.5,3):o(1.1,2.2);q.set(G+Math.cos(Te)*we*.8,_n+o(.02,.12),F+Math.sin(Te)*we*.8),W.set(Math.cos(Te)*Math.cos(Le)*Me+fe.x*.15,Math.sin(Le)*Me,Math.sin(Te)*Math.cos(Le)*Me+fe.z*.15),H(q,W,o(.015,.03),r+(Y?.06:0)+o(0,.05))}if(Y){let Re=P(x);Re.t0=r,Re.life=o(.7,1),Re.size=o(.35,.5)*ce,Re.p.set(G,_n+o(.1,.2),F),Re.u.uOpacity.value=o(.03,.05)}if(D){let Re=L;L=(L+1)%4,D[Re].set(G,F,0,Y?1:.6),C[Re]=r}}let B=new xt,I=new xt,U=new ke,$=new X(0,1,0),V=new X(0,0,1),te=new X,ne=new X,ee=new X;function Q(G,F,Y=o(0,Math.PI*2)){let fe=c&&i.find(Be=>!Be.leap);if(!fe)return!1;let pe=o(.5,.66),ce=o(.4,.75),K=.55*pe,oe=ce+K,se=Math.sqrt(2*oe/Ar),Ee=2*se,we=Ar*se,Re=o(1.7,2.6),Te=Re/Ee,Le=(we-Math.sqrt(we*we-2*Ar*K))/Ar,Me=n()<.55?o(.6,1):o(0,.3);return fe.leap={t0:r,L:pe,dur:Ee,vy:we,vh:Te,dir:new X(Math.cos(Y),0,Math.sin(Y)),x0:G,z0:F,depth:K,tOut:Le,tIn:Ee-Le,roll:(n()<.5?-1:1)*(.15+.75*Me),slap:Me,kick:n()<.5?-1:1,phase:o(0,6.28),crossed:0},fe.mesh.scale.setScalar(pe),fe.mesh.visible=!0,!0}let le=[];function ue(G){if(!c)return!1;let F=r,Y=o(0,Math.PI*2),fe=null;for(let pe of G){let ce=pe===fe;fe=pe,ce||(Y=o(0,Math.PI*2)),le.push({at:F,x:pe.x+(ce?o(-1.6,1.6):0),z:pe.z+(ce?o(-1.6,1.6):0),a:Y+o(-.5,.5)}),F+=ce?o(.25,1.1):o(.4,2.2)}return!0}function ae(G,F,Y){return Y.set(G.x0+G.dir.x*G.vh*F,_n-G.depth+G.vy*F-.5*Ar*F*F,G.z0+G.dir.z*G.vh*F)}function he(G,F){let Y=G.leap,fe=r-Y.t0,pe=G.u;if(fe>Y.dur+.25){G.leap=null,G.mesh.visible=!1;return}ae(Y,fe,G.mesh.position);let ce=Math.max(0,fe-.05);ne.set(Y.dir.x*Y.vh,Y.vy-Ar*ce,Y.dir.z*Y.vh),U.lookAt(ne,te,$),B.setFromRotationMatrix(U);let K=Math.min(1,Math.max(0,(fe-Y.tOut)/Math.max(Y.tIn-Y.tOut,.01)));B.multiply(I.setFromAxisAngle(V,Y.roll*(K*K*(3-2*K)))),G.mesh.quaternion.copy(B);let oe=fe-Y.tOut,se=fe<Y.tOut?1:Math.exp(-Math.max(0,oe)/.12);Y.phase+=F*(fe<Y.tOut?8:5)*6.2832,pe.uPhase.value=Y.phase,pe.uAmp.value=.1*se+.012,pe.uFlex.value=Y.kick*.5*(.15*Z(.55,.95,K)-.1*Math.exp(-Math.max(0,oe)/.1)*(fe>Y.tOut?1:0)),oe>0&&oe<.22&&n()<Math.min(1,F*50)&&(G.mesh.localToWorld(ee.set(0,0,-.42)),H(ee,ne.clone().multiplyScalar(.5).add(W.set(o(-.4,.4),o(-.2,.5),o(-.4,.4))),o(.025,.045))),Y.crossed===0&&fe>=Y.tOut&&(Y.crossed=1,ae(Y,Y.tOut,q),R(q.x,q.z,!1,ne)),Y.crossed===1&&fe>=Y.tIn&&(Y.crossed=2,ae(Y,Y.tIn,q),R(q.x,q.z,!0,ne,Y.slap))}function Z(G,F,Y){let fe=Math.min(1,Math.max(0,(Y-G)/(F-G)));return fe*fe*(3-2*fe)}function J(G){r+=G;for(let F=le.length-1;F>=0;F--)if(r>=le[F].at){let Y=le.splice(F,1)[0];Q(Y.x,Y.z,Y.a)}for(let F of i)F.leap&&he(F,G);for(let F of l){let Y=(r-F.t0)/F.life;F.mesh.visible=Y>=0&&Y<=1,F.mesh.visible&&(F.u.uS.value=r-F.t0)}for(let F of s){let Y=(r-F.t0)/F.life;F.mesh.visible=Y>=0&&Y<=1,F.mesh.visible&&(F.u.uAge.value=Y,F.mesh.scale.setScalar(2*F.r*(.45+.55*(1-Math.pow(1-Math.min(1,Y*3),2)))))}for(let F of x){let Y=(r-F.t0)/F.life;F.mesh.visible=Y>=0&&Y<=1,F.mesh.visible&&(F.u.uAge.value=Y,F.mesh.position.copy(F.p).y+=.12*Y*F.life,F.mesh.quaternion.copy(t.quaternion),F.mesh.scale.setScalar(F.size*(.7+.6*Y)))}if(_.visible=r<T,h.uT.value=r,_.visible&&(m.value=2*Math.tan(t.fov*Math.PI/360)/(globalThis.innerHeight||720)),D)for(let F=0;F<4;F++){let Y=r-C[F];Y>4.5?D[F].w=0:D[F].z=Y}}return{fish:a,fishes:i.map(G=>G.mesh),setBody:d,setRipples:A,setDay(G){y.value=G},start:Q,school:ue,update:J,splash:R,parts:{crowns:l,foams:s,mists:x,drops:_},get active(){return le.length>0||i.some(G=>G.leap)},get ready(){return c}}}var{sin:Hr,cos:pa,PI:Dr,min:Gn,max:Un,hypot:Z2,abs:lu}=Math,gl=2*Dr,J2=(e,t,n)=>e+(t-e)*n,ev=.4,tv=.02,ov=1.15,nv=new ke;var Pt=6,Br=7,su=[.9,1.02,1.08,1.04,.92,.66],rv=.088,iu={full:[0,3,1,4,0,2,5,Pt,Pt,Pt,Pt,Pt,Br,Br],light:[0,3,1,4,2,Pt,Pt,Pt,Br,Br]},av=[[0,.045],[.25,.25],[.5,.435],[.75,.58],[.91,.64],[.985,.61],[.99,.52],[.955,.4],[.915,.27],[.87,.135],[.815,.02],[.755,-.045],[.5,-.05],[.25,-.035],[0,-.03]],sv=[[0,.02],[.25,.065],[.5,.065],[.67,.02],[.755,-.09],[.768,-.23],[.725,-.375],[.635,-.5],[.505,-.59],[.355,-.62],[.215,-.575],[.105,-.45],[.045,-.29],[0,-.11]],iv=(e,t)=>{let n=e.length-1,o=Gn(n-1e-6,Un(0,t*n)),r=Math.floor(o),i=o-r,a=c=>e[Un(0,Gn(n,c))];return[0,1].map(c=>{let d=a(r-1)[c],p=a(r)[c],m=a(r+1)[c],l=a(r+2)[c];return .5*(2*p+(m-d)*i+(2*d-5*p+4*m-l)*i*i+(3*p-d-3*m+l)*i*i*i)})};function lv(e,t,n){let o=iv(t?sv:av,n),r=(c,d)=>Un(0,1-lu(n-c)/d),i=Un(0,Gn(1,(o[0]-.35)/.3)),a=1;return e===1&&(a+=t?.13*r(.5,.09):.1*r(.34,.07)-.05*r(.46,.12)),e>=2&&e<=4&&(a+=i*(t?.022*pa(n*gl*11)+(e===2?0:.1*r(.5,.06)):.016*pa(n*gl*14)+.055*r(.41,.05)-.045*r(.56,.1))),e===5&&(a-=t?.05:.03*r(.4,.2)),[o[0]*a,o[1]*a]}function cv(e){let t={pos:[],nor:[],part:[],ink:[],index:[]},n={pos:[],nor:[],part:[],ink:[],index:[]},o=(a,c,d,p,m)=>(a.pos.push(...c),a.nor.push(...d),a.part.push(...p),a.ink.push(...m),a.pos.length/3-1);e.forEach((a,c)=>{let d=c*7%10/10,p=(l,f)=>l.forEach(([s,u,y,x,E],w)=>{let v=l[Un(0,w-1)],g=l[Gn(l.length-1,w+1)],b=-(g[1]-v[1])/(lu(g[0]-v[0])+1e-6);for(let S=0;S<f;S++){let M=S/f*gl,k=Z2(1,b),h=o(t,[u*pa(M),x+y*Hr(M),s],[pa(M)/k,Hr(M)/k,b/k],[c,0,d,a],E);if(w){let _=h-f,z=h-S+(S+1)%f;t.index.push(_,z-f,h,z-f,z,h)}}}),m=(l,f,s)=>l.forEach((u,y)=>{let x=o(t,[u[0]-f,u[1],u[2]],[0,1,0],[c,0,d,a],s);o(t,[u[0]+f,u[1]+f,u[2]],[0,1,0],[c,0,d,a],s),y&&t.index.push(x-2,x-1,x,x-1,x+1,x)});if(a<6){let l=rv*su[a],f=[[.3,.28,.24],[.22,.2,.1],[.05,.036,.03],[.105,.042,.022],[.15,.075,.03],[.15,.165,.26]][a],s=f.map(y=>y*.42),u=su[a];p([[-.03,3e-4,3e-4,0,s],[-.0285,.0026,.0024,0,s],[-.024,.0033,.003,0,s],[-.0205,.0024,.0024,0,s],[-.016,.0044,.0044,4e-4,f],[-.008,.0054,.0052,6e-4,f],[-.001,.004,.004,0,f],[.004,.0032,.0031,0,s],[.014,.0036,.0034,-4e-4,s],[.026,.0026,.0025,-.0012,s],[.035,4e-4,4e-4,-.002,s]].map(([y,x,E,w,v])=>[y*u,x*u,E*u,w*u,v]),8);for(let y of[-1,1]){m([[y*.0014,.002,-.0275],[y*.007,.006,-.0385],[y*.012,.0085,-.048]].map(x=>x.map(E=>E*u)),42e-5*u,[.1,.075,.055]),m([[y*.0118,.0084,-.0476],[y*.013,.009,-.05]].map(x=>x.map(E=>E*u)),.0011*u,[.16,.1,.05]);for(let x of[-.016,-.009,-.003])m([[y*.003,-.003,x],[y*.009,-.004,x-.003],[y*.012,-.013,x-.001]].map(E=>E.map(w=>w*u)),4e-4*u,[.08,.06,.045])}for(let y of[-1,1])for(let x of[1,0]){let w=[.34,.72,1],v=x?5e-4:-.0085,g=o(t,[y*.0028*u,.0016,v*u],[0,1,0],[c,y*(1+x),0,a],[0,0,0]),b=w.map(S=>Array.from({length:27},(M,k)=>{let[h,_]=lv(a,x,k/26).map(T=>T*S),z=.055*Hr(Gn(1,h)*Dr)+(x?0:.01);return o(t,[y*(.0028*u+h*l),.0016+z*l,v*u-_*l],[-y*.16*pa(Gn(1,h)*Dr),1,0],[c,y*(1+x),S,a],[h,_,k/26])}));for(let S=0;S<26;S++){t.index.push(g,b[0][S],b[0][S+1]);for(let M of[0,1])t.index.push(b[M][S],b[M+1][S],b[M][S+1],b[M][S+1],b[M+1][S],b[M+1][S+1])}}}else if(a===Pt){let l=[.016,.014,.013],f=[.62,.37,.03],s=[.72,.68,.58];p([[-.018,3e-4,3e-4,-.001,l],[-.0172,.0034,.0032,-.001,l],[-.0135,.0043,.0042,-6e-4,l],[-.0112,.004,.004,0,f],[-.0085,.0068,.0066,8e-4,f],[-.0062,.0077,.0075,.001,l],[-.001,.0076,.0074,8e-4,l],[.0015,.0066,.0064,4e-4,f],[.004,.008,.0076,2e-4,f],[.0058,.0085,.0081,0,l],[.011,.0084,.0079,-8e-4,l],[.0128,.0078,.0074,-.0012,s],[.0168,.0052,.005,-.0024,s],[.019,4e-4,4e-4,-.0032,s]],10);for(let u of[-1,1]){m([[u*.0012,.0016,-.0168],[u*.0036,.0052,-.0205],[u*.0052,.0034,-.0238]],45e-5,l),[-.008,-.004,.001].forEach((y,x)=>m([[u*.0045,-.004,y],[u*.0085,-.0075,y+.001+.002*x],[u*.0075,-.0125,y+.003+.003*x]],x===2?.0013:7e-4,x===2?[.42,.22,.02]:l));for(let y of[0,1])r(c,u,y,y?.0125:.0185,y?.0052:.0068,[u*.0052,.0062,y?-.001:-.004],a,.28)}}else{let l=[.1,.3,.06],f=[.02,.2,.52],s=[.012,.022,.03],u=[.03,.16,.12],y=[[-.033,4e-4,4e-4,0,u],[-.032,.0048,.0036,0,u],[-.0285,.0062,.0046,0,u],[-.025,.005,.004,0,u],[-.0238,.0022,.0022,0,s],[-.0215,.0046,.0048,2e-4,l],[-.014,.0062,.0068,8e-4,l],[-.007,.0052,.0056,4e-4,l],[-.003,.0034,.0034,0,s]];for(let x=0;x<=18;x++){let E=x/18;y.push([E*.078,J2(.0032,.0021,E**.6)*(1+.22*Un(0,E-.8)*5),.0024,-.0016*Hr(E*Dr*.9)-.004*E*E,x%2?f:x%4?[.016,.11,.3]:s])}y.push([.08,3e-4,3e-4,-.004,s]),p(y,8);for(let x of[-1,1]){m([[x*.001,-.004,.078],[x*.0026,-.0042,.0865]],9e-4,s);for(let E of[0,1])r(c,x,E,.064,E?.0185:.015,[x*.003,.0062,E?-.005:-.015],a,E?-.1:.1)}}});function r(a,c,d,p,m,l,f,s){let u=f===Pt?7:12,y=-1;for(let x=0;x<=u;x++){let E=x/u,w=m*(f===Pt?Hr(Dr*(.08+.88*E))**.7:Gn(1,.22+3.2*E)**.7*(1-Un(0,(E-.72)/.28)**2.2)**.5*(d?1-.25*E:.78+.22*E)),v=-s*p*E,g=[.38,-.62].map(b=>o(n,[l[0]+c*E*p,l[1]+.04*p*Hr(E*Dr),l[2]+v-b*w],[0,1,0],[a,c*(1+d),E,f],[E*p,b*w,b>0?0:1]));y>=0&&n.index.push(y,y+1,g[0],y+1,g[1],g[0]),y=g[0]}}let i=a=>{let c=new je;for(let[d,p,m]of[["position",3,a.pos],["normal",3,a.nor],["part",4,a.part],["ink",3,a.ink]])c.setAttribute(d,new dt(m,p));return c.setIndex(a.index),c.boundingSphere=new po(new X,1e4),c};return{solid:i(t),clear:i(n)}}var fv=e=>`attribute vec4 part; attribute vec3 ink; uniform vec4 flyAt[${e}], flyHow[${e}]; uniform float flyClock, flyAll; varying vec4 vPart; varying vec3 vInk, vFace, vAt;
vec3 about(vec3 v, vec3 lean, float yaw) { float s = sin(lean.x), c = cos(lean.x); v = vec3(c * v.x - s * v.y, s * v.x + c * v.y, v.z); s = sin(lean.y); c = cos(lean.y); v = vec3(v.x, c * v.y - s * v.z, s * v.y + c * v.z); s = sin(yaw); c = cos(yaw); return vec3(c * v.x + s * v.z, v.y, c * v.z - s * v.x); }
void main() {
  int k = int(part.x + .5); vec4 a = flyAt[k], h = flyHow[k]; h.w *= flyAll; vec3 p = position, n = normal; vPart = part; vInk = ink;
  if (part.y != 0.) {
    float side = sign(part.y), hind = abs(part.y) - 1., up = h.z * (1. - .07 * hind), x = abs(p.x), root = .003, back = 0.;
    if (part.w > 5.5) { float bee = step(part.w, 6.5); up = mix(.10, .16 + mix(.34, .75, bee) * sin(flyClock * mix(47., 131., bee) + part.x * 2. + hind * mix(1.4, .4, bee)), h.z); back = bee * (1. - h.z) * 1.05; }
    float out_ = x - root, s = sin(back), c = cos(back), y0 = p.y, z = p.z; p.x = c * out_; p.z = z + s * out_; float t = sin(up), u = cos(up); x = p.x; p = vec3(side * (root + x * u - (y0 - .0016) * t), .0016 + x * t + (y0 - .0016) * u, p.z); x = abs(n.x) * sign(n.x * side); n = vec3(side * (x * u - n.y * t), x * t + n.y * u, n.z);
  }
  p = about(p * h.w, h.xyz, a.w) + a.xyz; vFace = about(n, h.xyz, a.w); vAt = p; vec4 e = viewMatrix * vec4(p, 1.); gl_Position = h.w < .01 ? vec4(2., 2., 2., 1.) : projectionMatrix * e;
}`,cu=`const vec3 SUN = vec3(.840, .242, .485);

vec3 daylight(vec3 n, float thin) { float d = dot(n, SUN), lit = max(smoothstep(-.02, .13, d), .74 * thin * smoothstep(.02, .20, -d)); return mix(vec3(.47, .52, .70), vec3(1.25, 1.12, .91), lit) * (.93 + .07 * n.y); }`,uv=`float wpSpot(vec2 q, vec2 at, vec2 r, float px) { float d = length((q - at) / r); return 1. - smoothstep(1. - px / r.x, 1. + px / r.x, d); }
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
}`,mv=`varying vec4 vPart; varying vec3 vInk, vFace, vAt; ${cu}
${uv}
void main() { vec3 n = normalize(vFace), look = normalize(cameraPosition - vAt), c; vec3 wide = fwidth(vInk); float thin = 0.;
  if (part_wing(vPart.y)) { float back = step(dot(n, look), 0.); c = wingPaint(vPart.w, vInk.xy, vPart.z, vInk.z, abs(vPart.y) - 1., back, max(wide.x, wide.y)); if (back > .5) n = -n; thin = vPart.w < 1.5 ? .85 : .40; }
  else { c = vInk; float nap = pow(1. - max(dot(n, look), 0.), 2.); c += (c * .8 + .012) * nap; if (vPart.w > 6.5) c += vec3(.05, .09, .10) * pow(max(dot(n, normalize(look + SUN)), 0.), 24.) * 4.; }
  gl_FragColor = vec4(c * daylight(n, thin), 1.);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`.replace("part_wing(vPart.y)","abs(vPart.y) > .5"),dv=`varying vec4 vPart; varying vec3 vInk, vFace, vAt; ${cu}
void main() { vec3 n = normalize(vFace), look = normalize(cameraPosition - vAt); if (dot(n, look) < 0.) n = -n; float px = max(fwidth(vInk.x), fwidth(vInk.y)), t = vPart.z, bee = step(vPart.w, 6.5), x = vInk.x, y = vInk.y, hold = 1. - smoothstep(.0006, .0016, px);
  float lead = 1. - smoothstep(.03, .07, vInk.z), trail = smoothstep(.96, .99, vInk.z), rib = 1. - smoothstep(.00022, .00045 + px, abs(y - .0012 - .10 * x * (1. - bee))), rib2 = 1. - smoothstep(.0002, .0004 + px, abs(y + .0022 + .06 * x)), cell = 0.; vec2 g = vec2(x / .0031 + .5 * mod(floor(y / .0023), 2.), y / .0023), f = abs(fract(g) - .5); cell = smoothstep(.40, .47, max(f.x, f.y)) * hold * (1. - bee);
  float vein = clamp(max(max(lead, trail * .5), max(max(rib, rib2) * .8, cell * .55)), 0., 1.), mark = (1. - bee) * step(.80, t) * step(t, .875) * step(vInk.z, .24); vec3 film = mix(vec3(.60, .66, .62), vec3(.78, .60, .28), (1. - bee) * (.35 + .4 * t)), c = mix(film, vec3(.045, .036, .028), max(vein, mark)); float shine = pow(max(dot(n, normalize(look + SUN)), 0.), 22.) + .25 * pow(1. - max(dot(n, look), 0.), 3.);
  float a = clamp(mix(.16, .17, bee) + vein * mix(.50, .22, bee) + mark * .7 + shine * .55, 0., .92); gl_FragColor = vec4(c * daylight(n, .8) + shine * vec3(.9, .85, .7), a);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`;function fu({scene:e,phone:t=!1}){let n=t?iu.light:iu.full,o=n.length,r=Array.from({length:o},()=>new tt),i=Array.from({length:o},()=>new tt),a={value:0},c={value:1},{solid:d,clear:p}=cv(n),m={flyAt:{value:r},flyHow:{value:i},flyClock:a,flyAll:c},l=(b,S,M)=>{let k=new He(b,new ot({uniforms:m,vertexShader:fv(o),fragmentShader:S,side:Xe,fog:!1,...M}));return k.frustumCulled=!1,k.visible=!1,k.matrixAutoUpdate=!1,e.add(k),k},f=l(d,mv,{}),s=l(p,dv,{transparent:!0,depthWrite:!1});f.name="insects",s.name="insect_wings",s.renderOrder=3;let u=b=>n.flatMap((S,M)=>(b==="butterfly"?S<6:S===b)?[M]:[]);function y(b,S,M,k,h,_,z,T,H=1){r[b].set(S,M,k,h),i[b].set(_,z,T,H)}let x=new ke,E=new Lt,w=new po,v=b=>(w.radius=ev,w.center.set(b.x,b.y,b.z),E.intersectsSphere(w)?!0:(w.center.y=2*tv-b.y,E.intersectsSphere(w)));function g(b){let S=!1,M=!1;if(c.value>0){b.updateWorldMatrix(!0,!1);let k=x.copy(b.projectionMatrix).elements;for(let h of[0,5,8,9])k[h]/=ov;E.setFromProjectionMatrix(x.multiply(nv.copy(b.matrixWorld).invert()));for(let h=0;h<o&&!(S&&M);h++)i[h].w>0&&!(S&&n[h]<Pt)&&v(r[h])&&(S=!0,M||=n[h]>=Pt)}f.visible=S,s.visible=M}return{mesh:f,wings:s,roll:n,of:u,pose:y,at:r,how:i,clock:a,all:c,held:!1,away:b=>{i[b].w=0},look:g,show(){let b=c.value>0;f.visible=b&&i.some(S=>S.w>0),s.visible=b&&n.some((S,M)=>S>=Pt&&i[M].w>0)}}}var{sin:to,cos:En,PI:wl,min:pv,max:hv,abs:bl,hypot:uu,sqrt:du}=Math,Wr=2*wl,vv=(e,t,n)=>e+(t-e)*n,Bs=[36,52],Do=.02,Sl=[{at:[-14.6,-14.2],r:1.5,pads:7},{at:[23.2,20.6],r:1.3,pads:5}],xv=[[10.75,15.08,2.5],[-8.9,-18.1,2.4]],gv=(e,t)=>{let n=e-it.centre[0],o=t-it.centre[1];return bl(n*it.axis[0]+o*it.axis[1])<5.5&&bl(o*it.axis[0]-n*it.axis[1])<2.4},mu=[-.72,-.17];function pu(e){let t=5190,n=()=>(t=Math.imul(t,1664525)+1013904223>>>0)/4294967296,o=[];for(let r of Sl){let i=[];for(let a=0;a<9e3&&i.length<r.pads;a++){let c=n()*Wr,d=r.r*du(n()),p=r.at[0]+En(c)*d*1.25,m=r.at[1]+to(c)*d,l=n()*Wr,f=n(),s=e(p,m);if(s==null||s<mu[0]||s>mu[1]||xv.some(([y,x,E])=>uu(p-y,m-x)<E)||gv(p,m))continue;let u=.085+.085*f**1.3;i.some(y=>uu(y[0]-p,y[2]-m)<.98*(y[3]+u))||i.push([p,s,m,u,l,f])}o.push(...i)}return{pads:o}}function hu(e,{level:t,time:n},o=!1){let r=pu(e).pads,i=[],a=[],c=[],d=[],p=o?16:22,m=(y,x,E)=>(i.push(...y),a.push(x[0],x[1]),c.push(...E),i.length/3-1);for(let[y,,x,E,w,v]of r){let g=v>.82?.02:.004,b=[0,.5,.86,1],S=i.length/3;b.forEach((M,k)=>{for(let h=0;h<=p;h++){let _=w+.2+(Wr-.4)*h/p,z=1+.03*to(_*5+v*30)+.02*to(_*9),T=E*M*(k?z:0),H=k?1:0;m([y+En(_)*T*H,Do+.007+g*M**4*(1+.5*to(_*3+v*9))+.0025*M*M*to(_*4+v*20),x+to(_)*T*H],[y,x],[v*.9,(_-w)/Wr,M])}});for(let M=0;M<b.length-1;M++)for(let k=0;k<p;k++){let h=S+M*(p+1)+k;M&&d.push(h,h+1,h+p+1),d.push(h+1,h+p+2,h+p+1)}}let l=r.filter((y,x)=>x%4===1&&y[5]<.8);l.forEach(([y,,x,E,w,v],g)=>{let b=w+3,S=y+En(b)*E*1.05,M=x+to(b)*E*1.05,k=.07+.02*(v*7.3%1),h=g%4===3?.55:1;if([[5,1,.16,.024,1],[7,.94,.42,.021,2],[6,.74,.78,.017,2],[5,.5,1.12,.012,2]].forEach(([z,T,H,D,L],C)=>{for(let A=0;A<z;A++){let P=w+(A+C*.37)/z*Wr,q=k*T,W=vv(1.35,H,h),R=En(P),B=to(P),I=i.length/3;for(let U=0;U<=3;U++)for(let $=-1;$<=1;$++){let V=U/3,te=D/.024*.3*k*to(wl*pv(1,.12+V*.8))**.8*(U===3?.1:1)*$,ne=q*to(W)*V+q*.22*V*V-q*.16*(1-bl($))*to(wl*V);m([S+R*(q*En(W)*V+.006)-B*te,Do+.012+.004*C+ne,M+B*(q*En(W)*V+.006)+R*te],[y,x],[L+v*.9,$,V])}for(let U=0;U<3;U++)for(let $=0;$<2;$++){let V=I+U*3+$;d.push(V,V+1,V+3,V+1,V+4,V+3)}}}),h===1)for(let z=0;z<14;z++){let T=z*2.4,H=.004+.016*du(z/14),D=En(T),L=to(T),C=Do+.03+.014*(1-z/20),A=i.length/3;m([S+D*H*.5-L*.002,Do+.018,M+L*H*.5+D*.002],[y,x],[3,0,0]),m([S+D*H*.5+L*.002,Do+.018,M+L*H*.5-D*.002],[y,x],[3,0,0]),m([S+D*H*1.3,C,M+L*H*1.3],[y,x],[3,0,1]),d.push(A,A+1,A+2)}});let f=new je;f.setAttribute("position",new dt(i,3)),f.setAttribute("floats",new dt(a,2)),f.setAttribute("made",new dt(c,3)),f.setIndex(d),f.computeVertexNormals();{let y=f.attributes.normal;for(let x=0;x<y.count;x++)y.getY(x)<0&&y.setXYZ(x,-y.getX(x),-y.getY(x),-y.getZ(x))}let s=new so({side:Xe});s.name="water_lilies",s.customProgramCacheKey=()=>"water-lilies",s.onBeforeCompile=y=>{Object.assign(y.uniforms,{lilyLevel:t,lilyTime:n}),y.vertexShader=`attribute vec2 floats; attribute vec3 made; uniform float lilyLevel, lilyTime; varying vec3 vLily;
`+y.vertexShader.replace("#include <begin_vertex>",`vec3 transformed = position; vLily = made;
      { vec2 arm = position.xz - floats; float a = lilyTime * .62 + floats.x * 1.9 + floats.y * 1.3; transformed.y += lilyLevel - ${Do.toFixed(3)} + .0016 * sin(a * 1.7) + dot(arm, vec2(sin(a), cos(a * .83))) * .018; transformed.xz += .012 * vec2(sin(a * .57), cos(a * .43)); transformed = mix(transformed, vec3(floats.x, ${(Do-.05).toFixed(3)}, floats.y), smoothstep(${Bs[0].toFixed(1)}, ${Bs[1].toFixed(1)}, distance(cameraPosition.xz, floats))); }`),y.fragmentShader=`varying vec3 vLily;
`+y.fragmentShader.replace("#include <color_fragment>",yv)};let u=new He(f,s);return u.name="water_lilies",u.userData.pads=r.length,u.userData.flowers=l.length,f.computeBoundingSphere(),u}var yl={toward:[-.866,-.5],run:1.02};function vu(e,{level:t},n=!1){let o=n?9:14,r=[],i=[],a=[];for(let[m,,l,f,s]of pu(e).pads){let u=hv(.03,Do-e(m,l)),y=u*yl.run;for(let[x,E,w,v,g,b]of[[-.012,-.008,1.02,1.2,0,.34],[yl.toward[0]*y,yl.toward[1]*y,.84,1.1+.35*u,u/1.33,.52*Math.exp(-u*.9)]]){let S=r.length/3,M=m+x,k=l+E,h=(_,z,T)=>{r.push(M+En(z)*f*_,Do+.0035,k+to(z)*f*_),i.push(g,T)};h(0,0,b);for(let[_,z]of[[w*.82,b],[w*v,0]])for(let T=0;T<o;T++)h(_,s+T/o*Wr,z);for(let _=0;_<o;_++){let z=S+1+_,T=S+1+(_+1)%o;a.push(S,T,z,z,T,z+o,T,T+o,z+o)}}}let c=new je;c.setAttribute("position",new dt(r,3)),c.setAttribute("shade",new dt(i,2)),c.setIndex(a),c.computeBoundingSphere();let d=new ot({uniforms:{lilyLevel:t},transparent:!0,depthWrite:!1,fog:!1,side:Xe,vertexShader:`attribute vec2 shade; uniform float lilyLevel; varying float vShade; void main() { vec3 p = position; p.y += lilyLevel - ${Do.toFixed(3)}; float far = distance(cameraPosition.xz, p.xz); vShade = shade.y * (1. - smoothstep(${(Bs[0]*.7).toFixed(1)}, ${Bs[0].toFixed(1)}, far)); p.xz += (cameraPosition.xz - p.xz) * shade.x / (shade.x + max(.05, cameraPosition.y - p.y)); gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.); }`,fragmentShader:`varying float vShade; void main() { gl_FragColor = vec4(.010, .034, .040, vShade);
      #include <colorspace_fragment>
    }`}),p=new He(c,d);return p.name="lily_shade",p.renderOrder=2,p}var yv=`
{ float kind = floor(vLily.x + .0001), id = (vLily.x - kind) / .9; vec3 c;
  if (kind < .5) { float k = vLily.z, a = vLily.y * 6.28318, foot = fwidth(vLily.z), near = 1. - smoothstep(.05, .20, foot); float vein = abs(fract(vLily.y * 17. + .5) - .5) * 2.; vein = smoothstep(.16 + .10 * k, .02, vein) * smoothstep(.05, .3, k); float web = smoothstep(.30, .0, abs(fract(k * 7. + .25 * sin(a * 17.)) - .5)) * .3 * smoothstep(.2, .6, k);
    c = mix(vec3(.062, .170, .040), vec3(.185, .330, .070), fract(id * 7.31)); c = mix(c, vec3(.340, .390, .090), .55 * step(.86, fract(id * 13.7))); c *= .84 + .22 * k + .10 * sin(a * 3. + id * 20.); c = mix(c, c * 1.55 + .015, vein * .62 * near + web * near * .4); c = mix(c, vec3(.300, .110, .045), .70 * smoothstep(.90, 1., k + .03 * sin(a * 6. + id * 40.))); c = mix(c, vec3(.330, .245, .070), .6 * smoothstep(.55, .9, sin(a * 2. + id * 31.) * sin(k * 5. + id * 17.)));
    if (!gl_FrontFacing) c = mix(c, vec3(.260, .090, .060), .0); }
  else if (kind < 1.5) { c = mix(vec3(.360, .420, .190), vec3(.880, .760, .700), smoothstep(.05, .7, vLily.z)); }
  else if (kind < 2.5) { c = mix(vec3(.860, .610, .520), vec3(.960, .930, .850), smoothstep(.0, .55, vLily.z)); c *= .93 + .07 * sin(vLily.y * 14.) * (1. - smoothstep(.1, .4, fwidth(vLily.y))); c *= mix(.72, 1.06, smoothstep(.0, .5, vLily.z)); }
  else c = mix(vec3(.760, .370, .030), vec3(.980, .720, .110), vLily.z);
  diffuseColor.rgb = c; }
`;var ha=.02,Nr={c:new X(31.3,11.5,-3.2),r:3.4,y0:8.5,y1:14.5};function xu(e){let t=e>>>0;return()=>{t=t+1831565813>>>0;let n=t;return n=Math.imul(n^n>>>15,n|1),n^=n+Math.imul(n^n>>>7,n|61),((n^n>>>14)>>>0)/4294967296}}var Mt=(e,t,n)=>{let o=Math.min(1,Math.max(0,(n-e)/(t-e)));return o*o*(3-2*o)};function wv(e,t={},{side:n=Xe,blending:o=dc}={}){return new ot({uniforms:{uColor:{value:new jt},uColor2:{value:new jt},uAlpha:{value:1},uT:{value:0},...t},vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`uniform vec3 uColor, uColor2; uniform float uAlpha, uT; varying vec2 vUv;
      void main(){ vec2 p = vUv; float aa = fwidth(p.x) + fwidth(p.y); vec4 o = vec4(0.); ${e}
        o.a *= uAlpha; if (o.a < 0.02) discard; gl_FragColor = o;
        #include <colorspace_fragment>
      }`,transparent:!0,depthWrite:!1,side:n,blending:o,fog:!1})}function gu({scene:e,camera:t,groundY:n,still:o=!1,lightTier:r=!1,wind:i=null,seed:a=Math.random()*1e9|0}){let c=xu(a),d=(N,O)=>N+(O-N)*c(),p=0,m=new X,l=new X;function f(N,O,j=.7){t.getWorldDirection(m),m.y=0,m.lengthSq()<1e-6&&m.set(0,0,-1),m.normalize();let ie=Math.atan2(m.x,m.z)+(c()-.5)*j,de=d(N,O);return new X(t.position.x+Math.sin(ie)*de,0,t.position.z+Math.cos(ie)*de)}let s=fu({scene:e,phone:r}),u=s.of("butterfly").map(N=>({id:N,ph:c()*10,pos:new X,vel:new X,goal:null,rest:0,h:.85,yaw:c()*6.28,perch:null,sat:0,stay:0,open:1,shown:!1,beat:c()*6.28,pace:[26,21,23,21,25,31][s.roll[N]],lift:0,nod:0,bank:0,up:0,glide:0,calm:d(1,4),kick:0,next:0,sink:0})),y={x:0,z:0,c:0};function x(N,O){let j=i?.();return y.c=j?Ef(N,O,j.x,j.y,j.z):0,y.x=j?j.x*(.08+.42*y.c):0,y.z=j?j.y*(.08+.42*y.c):0,y}function E(N,O,j){let ie=s.roll[N.id],de=ie===1||ie>1&&ie<5;N.calm-=O,de&&N.calm<0&&j<.6&&(N.glide=d(.3,.8),N.calm=d(1.6,5)+N.glide),N.glide=Math.max(0,N.glide-O),N.glide||(N.beat+=O*N.pace*(.82+.45*j+.1*Math.sin(p*1.3+N.ph)));let ye=Math.sin(N.beat+.55*Math.sin(N.beat)),Ae=N.glide>0,Ie=Ae?.34+.05*Math.sin(p*9+N.ph)+.1*y.c:.6+.7*ye;return N.open+=(Ie-N.open)*(Ae?Math.min(1,O*14):Math.min(1,O*60)),N.sink+=((Ae?1:0)-N.sink)*Math.min(1,O*5),N.lift=Ae?0:-.013*Math.sin(N.beat+.55*Math.sin(N.beat)-.5),N.nod=Ae?-.05:.09*Math.cos(N.beat),ye}let w=[],v={x0:-14,x1:38,z0:-20,z1:18},g=()=>!1;function b(N,O,j){for(let ie=0;ie<30;ie++){let de=N?new X(N.x+d(-j,j),0,N.z+d(-j,j)):new X(d(v.x0,v.x1),0,d(v.z0,v.z1));if(!(N&&Math.hypot(de.x-N.x,de.z-N.z)<O)&&n(de.x,de.z)>.25&&!g(de.x,de.z))return de}return null}let S=!1,M=!1,k=d(15,35);function h(N){let O=u[0],j=N?new X(N.x,0,N.z):b(f(5,8,.3),0,1.5);return j?(O.pos.set(j.x,n(j.x,j.z)+O.h,j.z),O.goal=b(j,1,3),M=!0,!0):!1}let _=(N,O)=>(N[0]-O[0])**2+(N[1]-O[1])**2+(N[2]-O[2])**2;function z(N,O){let j=O?[O]:w.filter(ie=>ie[3]>1&&(ie[0]-N.pos.x)**2+(ie[2]-N.pos.z)**2<49&&!u.some(de=>de!==N&&de.perch&&_(de.perch,ie)<.06));return j.length?(N.perch=O||j[Math.floor(c()*j.length)],N.sat=0,N.stay=d(9,26),!0):!1}let T=[0,1,0],H={lean:0,pitch:0};function D([N,O,j],ie){let de=Math.cos(ie),ye=Math.sin(ie);return H.lean=-Math.asin(Math.max(-1,Math.min(1,de*N-ye*j))),H.pitch=Math.atan2(ye*N+de*j,O),H}function L(N,O,j,ie){let de=N.perch,ye=de[4]?.n||T,Ae=de[0]+.013*ye[0],Ie=de[1]+.013*ye[1],ut=de[2]+.013*ye[2],_t=l.set(Ae-N.pos.x,0,ut-N.pos.z),st=_t.length(),mt=0,Zt=0,mo=0;if(x(N.pos.x,N.pos.z),N.sat){N.sat+=O,N.pos.lerp(l.set(Ae,Ie,ut),Math.min(1,O*5)),mo=1,N.sat>N.shift&&(N.turn=N.yaw+d(-1.1,1.1),N.shift=N.sat+d(2.5,7)),C(N,N.turn??N.yaw,O*1.6);let It=.16+1.3*Mt(-.1,.75,Math.sin(j*.55)+.35*Math.sin(j*1.9))*(1-.75*Mt(.55,.95,y.c));N.open+=(It-N.open)*Math.min(1,O*3.2),(N.sat>N.stay||t.position.distanceToSquared(N.pos)<.12)&&(N.perch=null,N.rest=0,N.goal=b(N.pos,2,6)||b()||N.goal,N.vel.set(0,0,.6),N.lift=N.nod=0,N.beat=1.2,N.up=.9)}else{let It=Math.min(1.1,.22+st*.9),ra=Math.atan2(_t.z,_t.x)+Math.min(1,st)*(.8*Math.sin(j*.9)+.5*Math.sin(j*2.3));N.vel.lerp(l.set(Math.cos(ra)*It,0,Math.sin(ra)*It),Math.min(1,O*4)),st<.25?(N.pos.x+=(Ae-N.pos.x)*Math.min(1,O*3.5),N.pos.z+=(ut-N.pos.z)*Math.min(1,O*3.5)):(N.pos.addScaledVector(N.vel,O),N.pos.x+=.5*y.x*O,N.pos.z+=.5*y.z*O);let ts=Ie+Math.min(.7,st*.6)+.06*Math.sin(j*3.1)*Math.min(1,st);N.pos.y+=(ts-N.pos.y)*Math.min(1,O*3),N.vel.lengthSq()>1e-4&&st>.12&&C(N,Math.atan2(-N.vel.x,-N.vel.z),O*7),N.glide=0,N.calm=Math.max(N.calm,.5),E(N,O,.5);let Nn=Math.min(1,st*6);mt=N.lift*Nn,Zt=N.nod*Nn+.22*(1-Nn),mo=1-Mt(.02,.25,st+Math.abs(Ie-N.pos.y)),st<.02&&Math.abs(Ie-N.pos.y)<.02&&(N.sat=.001,N.turn=N.yaw,N.shift=d(2,5))}let Uo=Mt(.12,0,Math.hypot(Ae-N.pos.x,ut-N.pos.z)+Math.abs(Ie-N.pos.y)),Wn=D(ye,N.yaw);s.sit?.(N.id,N.perch&&de[4]?.root?de[4]:null,mo),s.pose(N.id,N.pos.x,N.pos.y+mt,N.pos.z,N.yaw,Uo*Wn.lean+.03*Math.sin(j*1.3),Uo*Wn.pitch+(1-Uo)*(.1+Zt),N.open,ie)}let C=(N,O,j)=>{N.yaw+=Math.atan2(Math.sin(O-N.yaw),Math.cos(O-N.yaw))*Math.min(1,j)},A=s.of(Pt).map(N=>({id:N,from:null,to:null,t0:0,fly:1,hold:1,ph:c()*9,yaw:0})),P=14,q=4,W=N=>_([t.position.x,t.position.y,t.position.z],N),R=()=>w[Math.floor(c()*w.length)];function B(N){let O=N.to||R(),j=null;if(!N.to||W(O)>P*P)for(let ie=0;ie<40;ie++){let de=R(),ye=W(de);if(ye>q*q&&ye<P*P){O=de;break}}for(let ie=0;ie<60;ie++){let de=R(),ye=_(de,O);ye>.004&&ye<9&&!A.some(Ae=>Ae.to===de)&&(!j||ye<_(j,O)&&c()<.85)&&(j=de)}N.from=O,N.to=j||O,N.t0=p,N.fly=.7+Math.sqrt(_(N.from,N.to))/.85,N.hold=d(1.2,5)}function I(N){if(!w.length||o&&!U){for(let O of A)s.away(O.id);return}for(let O of A){let j=O.to&&p-O.t0>O.fly&&(t.position.x-O.to[0])**2+(t.position.y-O.to[1])**2+(t.position.z-O.to[2])**2<.16;(!O.to||j||p-O.t0>O.fly+O.hold)&&B(O);let ie=O.from,de=O.to,ye=Math.min(1,(p-O.t0)/O.fly),Ae=Mt(0,.86,ye),Ie=Mt(0,.22,ye)*(1-Mt(.8,1,ye)),ut=p*1.7+O.ph,_t=de[0]-ie[0],st=de[2]-ie[2],mt=ye>=1,Zt=Math.max(0,p-O.t0-O.fly),mo=ie[4]?.n||T,Uo=de[4]?.n||T;!mt&&ye>.04&&ye<.8&&_t*_t+st*st>1e-4&&C(O,Math.atan2(-_t,-st)+.35*Math.sin(ut*2.1),N*7);let Wn=mt?1.1*Math.sin(Zt*.9+O.ph)*Mt(0,1.2,Zt):0,It=mt?1:Mt(.86,1,ye),ra=D(mt||It?Uo:mo,O.yaw+Wn),ts=mt?1:Math.max(It,1-Mt(0,.1,ye)),Nn=[0,1,2].map(Ji=>mo[Ji]+(Uo[Ji]-mo[Ji])*Ae),Zi=.0115+.1*Ie;x(O.to[0],O.to[2]);let cc=Ie*.05,_2=ie[0]+_t*Ae+Nn[0]*Zi+cc*Math.sin(ut*3.1)+Ie*.1*y.x*y.c,E2=ie[1]+(de[1]-ie[1])*Ae+Nn[1]*Zi+Ie*(.03+.035*Math.sin(ut*2.3)),M2=ie[2]+st*Ae+Nn[2]*Zi+cc*Math.cos(ut*2.7)+Ie*.1*y.z*y.c,fc=ye<.5?ie:de;s.sit?.(O.id,fc[4]?.root?fc[4]:null,ye<.5?1-Mt(0,.22,ye):Mt(.75,1,ye)),s.pose(O.id,_2,E2,M2,O.yaw+Wn,ts*ra.lean+Ie*.16*Math.sin(ut*3.1+.8),ts*ra.pitch+(mt?.2+.1*Math.sin(Zt*5.2)*Mt(-.2,.5,Math.sin(Zt*1.3)):-.12*Ie),mt?Mt(.22,0,Zt):1)}}let U=!1,$=new X;function V(N){if(S||(S=!0,u.forEach(O=>{let j=b();j&&(O.pos.set(j.x,n(j.x,j.z)+.85,j.z),O.goal=b(j,2,8))})),o&&!M){u.forEach(O=>s.away(O.id));return}if(!o&&p>=k){let O=u[Math.floor(c()*u.length)],j=b(f(4,9,.5),0,1.5);j&&(O.goal=j),k=p+d(30,70)}u.forEach((O,j)=>{if(!O.goal)return;let ie=p+O.ph,de=O.perch,ye=!o||O===u[0]||O.stay>1e5?1:0;if(de){L(O,N,ie,ye);return}x(O.pos.x,O.pos.z),s.sit?.(O.id,null);let Ae=l.set(O.goal.x-O.pos.x,0,O.goal.z-O.pos.z),Ie=Ae.length();if(Ie<.6&&(O.rest+=N,O.rest>d(.5,3))){if(w.length&&c()<.3&&z(O))return;O.goal=c()<.75?b(O.pos,2,7)||O.goal:b()||O.goal,O.rest=0}(O.next-=N)<0&&(O.next=d(.25,1.3),O.kick=d(-1,1),O.up=d(-.1,.28));let ut=Math.atan2(Ae.z,Ae.x)+.8*Math.sin(ie*.9)+.5*Math.sin(ie*2.3+j)+O.kick,_t=(Ie<.6?.35:1.1)*(.75+.35*Math.sin(ie*3.1));if(O.vel.lerp($.set(Math.cos(ut)*_t+y.x,0,Math.sin(ut)*_t+y.z),Math.min(1,N*3.6)),g(O.pos.x,O.pos.z)){let It=b();It&&(O.pos.set(It.x,n(It.x,It.z)+O.h,It.z),O.goal=b(It,2,8)||It)}else g(O.pos.x+O.vel.x*N,O.pos.z+O.vel.z*N)?(O.vel.multiplyScalar(-.6),O.goal=b(O.pos,2,7)||b()||O.goal):O.pos.addScaledVector(O.vel,N);g(O.goal.x,O.goal.z)&&(O.goal=b(O.pos,2,7)||b()||O.goal);let st=n(O.pos.x,O.pos.z);!(st>.1)&&O.goal&&(O.goal=b(O.pos,0,4)||b());let Zt=Math.max(st,.02)+O.h+.26*Math.sin(ie*.8+j)+(O.up||0)-.22*O.sink,mo=Zt-O.pos.y;E(O,N,Mt(-.15,.45,mo)),O.pos.y+=mo*Math.min(1,N*(O.glide?1.6:3.4));let Uo=O.yaw;O.vel.lengthSq()>.001&&C(O,Math.atan2(-(O.vel.x-y.x),-(O.vel.z-y.z)),N*9);let Wn=Math.max(-.6,Math.min(.6,Math.atan2(Math.sin(O.yaw-Uo),Math.cos(O.yaw-Uo))/Math.max(N,.004)*.16));O.bank=(O.bank||0)+(Wn-(O.bank||0))*Math.min(1,N*7),s.pose(O.id,O.pos.x,O.pos.y+O.lift,O.pos.z,O.yaw,O.bank+.06*Math.sin(ie*1.7),.12+O.nod+.25*Math.max(-.4,Math.min(.6,mo)),O.open,ye)})}let te=s.of(Br).map(N=>({id:N,pos:new X,yaw:0,from:new X,to:new X,t0:0,hold:0})),ne=null,ee=d(8,18);function Q(){t.getWorldDirection(m);let N=Sl.filter(({at:[O,j]})=>{let ie=O-t.position.x,de=j-t.position.z,ye=Math.hypot(ie,de);return ye>2&&ye<24&&(ie*m.x+de*m.z)/ye>.3});if(N.length){let{at:[O,j]}=N[Math.floor(c()*N.length)];return new X(O,ha,j)}for(let O=0;O<24;O++){let j=f(3,16,1.1),ie=n(j.x,j.z);if(ie>-.25&&ie<.18)return j.y=Math.max(ie,ha),j}return null}function le(N){let O=N||Q();if(!O)return!1;let j=c()<.6?1:2;return ne={t0:p,dur:d(26,48),c:O,n:j},te.forEach((ie,de)=>{let ye=d(0,6.283);ie.to.set(O.x+d(-1,1),O.y+d(.9,1.4),O.z+d(-1,1)),ie.from.set(ie.to.x+7*Math.cos(ye),ie.to.y+1.2,ie.to.z+7*Math.sin(ye)),ie.t0=p,ie.dur=1.3,ie.hold=d(.6,2),ie.pos.copy(ie.from),ie.yaw=Math.atan2(ie.from.x-ie.to.x,ie.from.z-ie.to.z),ie.look=0,de>=j&&s.away(ie.id)}),!0}let ue=0;function ae(){let N=Math.min(.1,Math.max(0,p-ue));if(ue=p,!ne){!o&&p>=ee&&!le()&&(ee=p+10);return}let O=p-ne.t0;if(O>ne.dur){ne=null,te.forEach(j=>s.away(j.id)),ee=p+d(14,40);return}te.forEach((j,ie)=>{if(ie>=ne.n)return;let de=(p-j.t0)/j.dur;if(de>=1&&p-j.t0>j.dur+j.hold){j.from.copy(j.pos);let mt=ne.c;j.to.set(mt.x+d(-2.2,2.2),0,mt.z+d(-2.2,2.2)),j.to.y=Math.max(n(j.to.x,j.to.z),ha)+d(.85,1.5),O>ne.dur-2&&(j.to.y+=6),j.t0=p,j.dur=.24+.1*j.to.distanceTo(j.from),j.hold=c()<.3?d(.12,.4):d(.7,2.6),j.look=d(-1.1,1.1)}let ye=1-Math.pow(1-Math.min(1,de),2.4),Ae=Mt(1,1.6,de);j.pos.lerpVectors(j.from,j.to,ye),x(j.pos.x,j.pos.z);let Ie=p*(1.3+.23*ie)+ie*2.1;j.pos.x+=Ae*(.1*y.x+.05*Math.sin(Ie)),j.pos.z+=Ae*(.1*y.z+.05*Math.sin(Ie*.81+1)),j.pos.y+=Ae*(.035*Math.sin(Ie*1.37)+.008*Math.sin(p*11+ie));let ut=j.to.x-j.from.x,_t=j.to.z-j.from.z;if(ut*ut+_t*_t>1e-6){let mt=Math.atan2(-ut,-_t)+(de>1.35?j.look:0);j.yaw+=Math.atan2(Math.sin(mt-j.yaw),Math.cos(mt-j.yaw))*(1-Math.exp(-N*(de>1?5:14)))}let st=de>0&&de<1.2?Math.sin(de/1.2*6.283):0;s.pose(j.id,j.pos.x,j.pos.y,j.pos.z,j.yaw,.12*Math.sin(p*2.1+ie)*Ae,-.3*st,1,Math.max(0,Math.min(1,O/.25,(ne.dur-O)/.8)))})}let he=au({scene:e,camera:t,rand:c}),Z=d(4,7),J=new Lt,G=new ke,F=new X(10,ha+.4,0),Y=(N,O)=>{let j=n(N,O);return j===0||j<-.2},fe=[0,1,2,3,4,5,6,7].map(N=>[7*Math.cos(N*Math.PI/4),7*Math.sin(N*Math.PI/4)]),pe=[10.75,15.08],ce=N=>Y(N.x,N.z)&&Math.hypot(N.x-pe[0],N.z-pe[1])>20&&fe.every(([O,j])=>n(N.x+O,N.z+j)<.05),K=N=>[0,1,2,3,4,5,6,7].some(O=>{let j=O*Math.PI/4;return[11,16,21].some(ie=>n(N.x+Math.cos(j)*ie,N.z+Math.sin(j)*ie)>.05)});function oe(){for(let N=0;N<80;N++){let O=new X(d(-40,62),ha+.4,d(-38,48)),j=O.distanceTo(t.position);if(J.containsPoint(O)&&j>8&&j<F.distanceTo(t.position)+4&&ce(O)&&K(O))return O}for(let N=0;N<24;N++){let O=f(12,40,.8);if(ce(O))return O}return null}function se(N){t.updateMatrixWorld(),G.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),J.setFromProjectionMatrix(G);let O=N||oe();if(!O)return!1;let j=c()<.35?1:c()<.55?2:3,ie=[O];for(let de=1;de<j;de++)ie.push(c()<.45?ie[de-1]:oe()||ie[de-1]);return he.school(ie)}let Ee=!1;function we(N){if(Ee=N,N)for(let O of[...he.fishes,...Object.values(he.parts).flat().map(j=>j.mesh)])O&&(O.visible=!1)}function Re(N){Ee||(he.update(N),!he.active&&!o&&p>=Z&&(Z=p+(se()?d(12,22):2)))}let Te=`
    vec2 q = (p - .5) * 2.; float saw = abs(fract(q.y * 7. + abs(q.x) * 1.5) - .5), rib = q.x - .10 * sin(q.y * 2.2), lit = step(0., rib);
    float d = abs(rib) / (.60 * (1. - q.y * q.y) * (1. - .25 * q.y) + .07 * saw + .001), stem = step(q.y, -.80) * (1. - smoothstep(.03, .03 + 2. * aa, abs(rib)));
    o.a = max((1. - smoothstep(1. - aa * 4., 1. + aa * 4., d)) * step(-.90, q.y), stem);
    float fine = 1. - smoothstep(.02, .10, aa), vein = max(1. - smoothstep(.02, .06, abs(rib)), .5 * (1. - smoothstep(.03, .10, abs(fract(q.y * 3.5 - abs(rib) * 1.6) - .5)))) * fine;
    float dry = step(1.15, d + .55 * sin(q.y * 9. + rib * 5.) * .5 + .4 * q.y);
    o.rgb = uColor * mix(vec3(.62, .66, .74), vec3(1.22, 1.16, .98), lit); o.rgb = mix(o.rgb, o.rgb * vec3(1.25, .72, .45), .8 * dry); o.rgb = mix(o.rgb, uColor * 1.5, .55 * vein);`,Le=Array.from({length:5},()=>{let N=wv(Te),O=new He(new ho(.13,.21),N);return O.visible=!1,e.add(O),{l:O,m:N,st:null}}),Me=d(60,180);function Be(N){let O=Le.find(ye=>!ye.st);if(!O)return;let j=d(0,Math.PI*2),ie=Nr.r*Math.sqrt(c()),de=N||new X(Nr.c.x+Math.cos(j)*ie,d(Nr.y0,Nr.y1),Nr.c.z+Math.sin(j)*ie);O.st={t0:p,p0:de.clone(),fall:d(.55,.85),sway:d(.25,.5),per:d(1.3,2.2),ph:d(0,6),a:d(0,6.283),turn:d(-1.1,1.1),tilt:d(.7,1.15),drift:new ze(d(-.1,.12),d(-.12,.12)),gone:new ze,landed:-1,lie:new xt},O.m.uniforms.uColor.value.set(c()<.6?"#7d9a3c":c()<.5?"#b7a640":"#a7863a"),O.l.visible=!0,O.l.position.copy(de)}let lt=0,Qe=new X,at=new X(0,1,0),ko=new xt,Ft=new xt().setFromAxisAngle(new X(1,0,0),-Math.PI/2);function Qt(){let N=Math.min(.1,Math.max(0,p-lt));lt=p,!o&&p>=Me&&(t.position.distanceTo(Nr.c)<70&&Be(),Me=p+d(120,300)),Le.forEach(O=>{let j=O.st;if(!j)return;let ie=p-j.t0;if(j.landed<0){let de=j.p0.y-j.fall*ie;x(O.l.position.x,O.l.position.z),j.gone.x+=(j.drift.x+1.5*y.x)*N,j.gone.y+=(j.drift.y+1.5*y.z)*N;let ye=ie*6.283/j.per+j.ph,Ae=Math.sin(ye),Ie=Mt(0,.8,ie),ut=Math.cos(j.a+.25*ie*j.turn),_t=Math.sin(j.a+.25*ie*j.turn),st=j.p0.x+j.gone.x+j.sway*Ie*Ae*ut,mt=j.p0.z+j.gone.y+j.sway*Ie*Ae*_t,Zt=n(st,mt)+.03;de+=.45*j.sway*Ie*Ae*Ae,O.l.position.set(st,Math.max(de,Zt),mt),O.l.quaternion.setFromAxisAngle(Qe.set(-_t,0,ut),j.tilt*Ie*(Ae+.18*Math.sin(ye*2.7))).multiply(ko.setFromAxisAngle(at,j.ph+j.turn*ie+.5*Ae)).multiply(Ft),de<=Zt&&(j.landed=p,j.lie.setFromAxisAngle(Qe,d(-.25,.25)).multiply(ko).multiply(Ft))}else{let de=(p-j.landed)/6;O.l.quaternion.slerp(j.lie,1-Math.exp(-N*9)),O.m.uniforms.uAlpha.value=1-Mt(.5,1,de),de>1&&(O.st=null,O.l.visible=!1,O.m.uniforms.uAlpha.value=1)}})}let Rt=null,ir=null,qo=null,To=!1,Go=!1,Ro=!1,lr=d(6,12),dn={get flying(){return To},get gulls(){return Rt},others:!1,day(N){Rt?.day(N)},lit(N){dn.by=N,Rt?.lit(N)},by:null},Ka=()=>{ir||=pt(()=>import("./island-gulls-4Z5HRKWS.js"),"the gulls").then(({createIslandGulls:N})=>{Rt=N({scene:e,camera:t,phone:r,rand:c,...qo}),Rt.lit(dn.by)}).catch(N=>console.warn("the gulls did not load; none fly",N))};function cr(){if(!(!qo||o&&!Ro)){if(!Rt){(Go||p>lr-4)&&Ka();return}!To&&Rt.ready&&(Go||p>=lr&&!Ee&&!dn.others)&&(Go=!1,To=!0,Rt.start(p)),!Rt.update(p,dn.others)&&To&&(To=!1,lr=p+d(25,50))}}for(let N of[s.mesh,s.wings])N.userData.soon=!0;function Xa(N){he.setRipples(N)}let pn=null,Ya=null,na=!1;function Ge(){let N=t.position,O=(!o||na)&&!Ee&&N.x>0&&N.x<42&&N.y<9&&Math.abs(N.z)<21;O&&hn(),pn?.update(p,O)}function hn(){return Ya||=pt(()=>import("./seeds-QENTNPKU.js"),"the seeds").then(({createSeeds:N,SEEDS:O})=>{let j=xu(361),ie=[];for(let de=0;de<O[r?"light":"full"];de++){let ye=12+17*j(),Ae=15*j()-8,Ie=n(ye,Ae);Ie>.2&&ie.push(ye,Ie+.22,Ae)}return ie.length?(pn=N(ie,{wind:i,all:s.all}),pn.points.visible=!1,e.add(pn.points),pn.points):null}).catch(N=>(console.warn("no seeds fly",N),null))}function Qa(N){s.held||(s.clock.value=p%512,V(N),I(N),ae(),s.show())}function Za(N){o||(p+=N),Ge(),Qa(N),Re(o?0:N),Qt(),cr()}function Ja(N,O){N==="seeds"?(na=!0,Ge()):N==="butterflies"?h(O&&new X(...O)):N==="bees"?U=!0:N==="settle"?u.forEach((j,ie)=>{let de=w.filter(Ae=>Ae[3]>1);O&&de.sort((Ae,Ie)=>_(Ae,O)-_(Ie,O));let ye=de.at((ie*5+3)%11);ye&&(M=!0,j.goal=new X(ye[0],ye[1],ye[2]),j.pos.set(ye[0],ye[1]+.012,ye[2]),j.yaw=ie*2.1,z(j,ye),j.sat=.001,j.stay=1e6,j.pos.y=ye[1])}):N==="dragonflies"?le(O&&new X(...O)):N==="fish"?se(O&&new X(...O)):N==="leaf"?Be(O&&new X(...O)):N==="flock"?(Go=Ro=!0,cr()):N==="gull"&&(Ro=!0,Ka(),Rt?.visit.now(p))}function es(N){p+=N,Ge(),Qa(N),Re(N),Qt(),cr()}return{update:Za,show:Ja,step:es,sow:hn,setRipples:Xa,setQuiet:we,overPost(N){qo=N},setKeepOut(N){g=N},setPerches(N){w=N},insects:s,get t(){return p},leap:he,parts:{flies:u,darters:te,bees:A,fish:he.fish,leaves:Le,flock:dn}}}var yu=`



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
`;function Ws(e,t){let[n,o]=t.transition,r=Math.max(0,Math.min(1,(e-n)/(o-n)));return e*(1-t.reduction*r*r*(3-2*r))}function bv(e,t,n){let o=n.originalGround,r=Math.max(0,Math.min(o.N-1,(e-o.x0)/o.cw-.5)),i=Math.max(0,Math.min(o.N-1,(t-o.z0)/o.ch-.5)),a=Math.min(o.N-2,Math.floor(r)),c=Math.min(o.N-2,Math.floor(i)),d=r-a,p=i-c,m=o.h[c*o.N+a],l=o.h[c*o.N+a+1],f=o.h[(c+1)*o.N+a],s=o.h[(c+1)*o.N+a+1];return(m+(l-m)*d)*(1-p)+(f+(s-f)*d)*p}function wu(e,t,n){if(e.userData.terrainProfile===n.version){console.info("terrain: baked profile "+n.version);return}e.updateMatrixWorld(!0);for(let[i,a]of Object.entries(n.offsets)){let c=e.getObjectByName(i);if(!c)throw Error("Missing grounded landmark: "+i);let d=new t.Vector3(0,a,0);if(c.parent){let p=c.parent.matrixWorld.clone().invert();d.applyMatrix3(new t.Matrix3().setFromMatrix4(p))}c.position.add(d)}e.updateMatrixWorld(!0);let o=e.getObjectByName("WEB_island");if(!o)throw Error("Missing island");let r=new t.Vector3;o.traverse(i=>{if(!i.isMesh)return;let a=i.material.name==="WEB_island_mat",c=i.matrixWorld.clone().invert(),d=i.geometry.attributes.position;for(let p=0;p<d.count;p++){if(r.fromBufferAttribute(d,p).applyMatrix4(i.matrixWorld),a)r.y=Ws(r.y,n);else{let m=bv(r.x,r.z,n);r.y+=Ws(m,n)-m}r.applyMatrix4(c),d.setXYZ(p,r.x,r.y,r.z)}d.needsUpdate=!0,a&&i.geometry.computeVertexNormals(),i.geometry.computeBoundingBox(),i.geometry.computeBoundingSphere()}),e.userData.terrainProfile=n.version}var _l={full:-.015,phone:-.05},Sv=[[.1,10.1,.62],[1.2,9.05,.6],[1.75,10.3,.56],[-.8,9.15,.56],[.85,8,.56]],bu=`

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
  ${Sv.map(([e,t,n])=>`{ vec2 q=(at-vec2(${e.toFixed(2)},${t.toFixed(2)}))/${n.toFixed(2)}; q=vec2(.82*q.x-.57*q.y,1.5*(.57*q.x+.82*q.y)); best=min(best,dot(q,q)); }`).join(`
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
`,Su=`
vec3 crownTone(vec3 belly,float lit){

  vec3 c=mix(mix(vec3(.0050,.0135,.0095),belly,smoothstep(-.90,-.66,lit)),mix(vec3(.050,.106,.043),vec3(.096,.116,.026),smoothstep(-.24,-.10,lit)),smoothstep(-.38,-.24,lit));
  c=mix(c,vec3(.268,.290,.044),smoothstep(-.02,.12,lit));
  return mix(c,vec3(.455,.440,.060),smoothstep(.38,.52,lit));
}
`;var va=e=>{let t=String(+e.toFixed(4));return t.includes(".")?t:t+"."},xa={from:.1,leaves:.78,light:.7,first:.18};var Fg=[[-.37,.78,.5],[-1.12,.98,.48],[-.72,.78,.44]].map(([e,t,n])=>[Math.cos(t)*Math.cos(e),Math.sin(t),Math.cos(t)*Math.sin(e),n]),_u=`float inUnder(){ float hem=8.1-cameraPosition.y; return smoothstep(.10,.21,hem/length(vec3(cameraPosition.x-30.2,hem,cameraPosition.z+3.))); }
`,Eu=_u+`
float leafUnder(vec3 at){
  float steep=smoothstep(${va(xa.from)},${va(xa.leaves)},normalize(at-cameraPosition).y)*inUnder();
  return 1.-.24*steep*(1.-smoothstep(7.5,8.9,at.y));
}
`,Mu=`float crownThrough(float thin,float shell,float clump,float sky,float stroke,float r2){ return clamp(.50*thin+.34*shell+.26*clump+.14*sky+.80*(stroke-.5)+.07*(r2-.5)-.02,0.,1.); }
`,zu=_u+`
vec3 crownUnder(vec3 col,float value,float up,float through_,float r1,float r2){
  float in_=inUnder(), steep=smoothstep(${va(xa.from)},${va(xa.light)},up)*in_;
  vec3 lit=mix(vec3(.0085,.0260,.0165),mix(vec3(.040,.104,.040),vec3(.092,.126,.022),smoothstep(.36,.42,through_)),smoothstep(.22,.30,through_)); lit=mix(lit,vec3(.262,.318,.046),smoothstep(.46,.60,through_))*(.90+.20*r1);
  col=mix(col,max(col,lit),mix(${va(xa.first)}*in_,1.,steep)*(1.-smoothstep(.30,.70,value)));
  return mix(col,vec3(.285,.360,.052)*(.86+.28*r2),.88*steep*smoothstep(.42,.80,value));
}
`;var ku=`varying vec4 vLeafShade, vLeafThrough, vLeafOwn, vLeafLie;
`,_v=`uniform vec3 uCanopyC[6]; uniform vec3 uCanopyR[6]; uniform vec3 uCanopyRight; uniform vec3 uCanopyDepth;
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
`,Ev=(e,t)=>`{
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
`,Mv=e=>`{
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
`;function Tu(e,{volume:t,sun:n,live:o,points:r,read:i,asked:a}){Object.assign(e.uniforms,{uLeafDusk:Nt,uLeafGold:fs,uOilSun:n,uOilLive:o,uCanopyC:t.centers,uCanopyR:t.radii,uCanopyRight:t.right,uCanopyDepth:t.depth}),e.vertexShader=(r?`#define SHADE_AT_POINTS
`:"")+`uniform vec3 uOilSun; uniform float uOilLive; uniform sampler2D uGardenBrush;
`+ku+_v+bu+Eu+Mu+(r?a:"")+e.vertexShader.replace("1.06 * uLeafScale *",()=>"1.06 * uLeafScale * leafUnder(_leaf_pivot) *").replace("#include <project_vertex>",()=>Ev(r?_l.phone:_l.full,r)+`
#include <project_vertex>`),e.fragmentShader=`uniform float uLeafDusk, uLeafGold;
`+(r?"":i)+ku+Su+zu+e.fragmentShader.replace("#include <opaque_fragment>",()=>Mv(r)+`
#include <opaque_fragment>`)}var Gt=512,zv={oak:{ground:"92,79,70",tones:["52,42,36","72,60,52","92,79,70","116,101,89","134,117,103","106,95,92","120,95,72"],knots:[[104,98,15],[432,268,12],[72,384,10]],cracks:[[330,44,300],[390,118,190],[250,168,250],[110,282,240],[330,414,260]]},timber:{ground:"165,140,101",tones:["138,117,83","153,130,93","165,140,101","173,147,107","157,136,99","180,153,112","146,127,92"],knots:[],cracks:[],worn:46,bare:["212,168,121","198,156,112","224,184,138","118,96,68"]}},kv=[[150,150,330,7,15,.3],[560,90,250,2,4.5,.42],[1700,40,170,.6,1.5,.55]],Ru=e=>e-Gt*Math.round(e/Gt);function Tv(e,t){let{ground:n,tones:o,knots:r,cracks:i,worn:a=0,bare:c}=zv[t],d=756,p=()=>(d=Math.imul(d,1664525)+1013904223>>>0)/4294967296,m=(s,u)=>s+(u-s)*p(),l=(s,u)=>{let y=u;for(let[x,E,w]of r){let v=Ru(s-x)/(w*3.4),g=Ru(u-E);y+=Math.sign(g||1)*w*1.05*Math.exp(-v*v)*Math.exp(-Math.abs(g)/(w*1.7))}return y},f=(s,u,y)=>{for(let x of[-Gt,0,Gt])for(let E of[-Gt,0,Gt])if(!(s.every(([w,v])=>w+x<-20||v+E<-20)||s.every(([w])=>w+x>Gt+20)||s.every(([,w])=>w+E>Gt+20))){e.beginPath(),s.forEach(([w,v],g)=>e.lineTo(w+x,v+E-u(g)/2));for(let w=s.length-1;w>=0;w--)e.lineTo(s[w][0]+x,s[w][1]+E+u(w)/2*y);e.fill()}};e.fillStyle=`rgb(${n})`,e.fillRect(0,0,Gt,Gt);for(let[s,u,y,x,E,w]of kv)for(let v=0;v<s;v++){let g=p()*Gt,b=p()*Gt,S=m(u,y),M=m(x,E),k=(p()-.5)*5,h=9;e.fillStyle=`rgba(${o[Math.floor(p()*o.length)]},${(w*m(.55,1)).toFixed(2)})`,f(Array.from({length:h+1},(_,z)=>{let T=g+(z/h-.5)*S;return[T,l(T,b+k*(z/h-.5))]}),_=>M*Math.sin(Math.PI*(.06+.88*_/h))**.6,1)}for(let s=0;s<a;s++){let u=p()*Gt,y=p()*Gt,x=m(40,120),E=m(3,14);for(let w=0;w<26;w++){let v=p()+p()-1,g=p()+p()-1,b=m(10,62)*(1-.5*Math.abs(g)),S=m(.5,1.7),M=u+v*x,k=y+g*E;e.fillStyle=`rgba(${c[Math.floor(p()*c.length)]},${m(.35,.8).toFixed(2)})`,f(Array.from({length:6},(h,_)=>[M+(_/5-.5)*b,k+(p()-.5)*.7]),h=>S*Math.sin(Math.PI*(.08+.84*h/5)),1)}}for(let[s,u,y]of r)for(let x=5;x>0;x--)e.fillStyle=x>1?"rgba(52,41,35,.26)":"rgba(38,30,26,.6)",e.beginPath(),e.ellipse(s+x*.4,u,y*x*.22,y*x*.135,.06,0,7),e.fill();e.fillStyle="rgba(34,27,24,.86)";for(let[s,u,y]of i){let x=0,E=26,w=Array.from({length:E+1},(g,b)=>{let S=s+(b/E-.5)*y;return p()<.34&&(x+=(p()-.5)*3.4),[S,l(S,u+x+(b/E-.5)*9)]}),v=w.map((g,b)=>Math.max(.35,Math.sin(Math.PI*b/E)*m(.8,2.5)));f(w,g=>v[g],1)}}var El={};function Lu(e){if(El[e])return El[e];let t=document.createElement("canvas");t.width=t.height=Gt,Tv(t.getContext("2d"),e);let n=El[e]=new Bc(t);return n.name="painted "+e,n.wrapS=n.wrapT=gc,n.colorSpace=Lo,n}var Ml={_broot:0,_bmeta:3,_sroot:6,_smeta:9,_leaf_pivot:12,_leaf_axis:15,_leaf_seed:18},zl=new Map,kl=(e,t)=>!!(e.attributes[t]||e.userData.treeRows&&t in Ml);function Au(e,t){let n=e.attributes[t],o=e.userData.treeRows;if(n)return n;if(!o||!(t in Ml))return null;let r=Ml[t],{rows:i,ids:a}=o,c=(d,p)=>i[a.getX(d)*20+r+p];return{count:a.count,getX:d=>c(d,0),getY:d=>c(d,1),getZ:d=>c(d,2)}}function Hu(e,t,n){if(zl.get(t)?.rows!==n){let r=Math.ceil(n.length/4/1024),i=new Float32Array(1024*r*4);i.set(n);let a=new xn(i,1024,r,dr,wc);a.magFilter=a.minFilter=fr,a.needsUpdate=!0,zl.set(t,{rows:n,uniforms:{uTreeTab:{value:a},uTreeTabW:{value:1024}}})}e.userData.treeTable=t,e.userData.treeRows={rows:n,ids:e.attributes._tree_id}}var Tl=e=>e.userData.treeRows?zl.get(e.userData.treeTable).uniforms:null;var Rl=[0,2,3,0,3,4,0,4,1,0,6,5,0,7,6,0,1,7],Rv=[0,3,4,0,4,1,0,7,6,0,1,7],Lv=[0,3,1,0,1,6],Av=.72,Pr=[Rl,Rv,Lv],Zo=Rl.length,Du=Zo/3;function Bu(e,t){let n=0,o=e.length*Du;for(;n<o;){let r=n+o>>1;e[r/Du|0]>t?o=r:n=r+1}return n*3}function Wu(e,t,n){let o=e.index.array,r=o.length/Zo;if(!r||r>65536||!Number.isInteger(r))return null;let i=new Uint32Array(r),a=new Float32Array(r);for(let u=0;u<r;u++){let y=u*Zo,x=o[y];for(let w=1;w<Zo;w++)if(o[y+w]!==x+Rl[w])return null;let E=Math.min(4095,Math.max(0,t(x)*4096|0));i[u]=E<<16|u}i.sort();for(let u=0;u<r;u++)a[u]=t(o[(i[u]&65535)*Zo]);let c=Bu(a,n),d=c/Zo,p=[],m=0,l=Math.ceil(d*Av),f=u=>u===2?l:d;Pr.forEach((u,y)=>{p.push(m),m+=f(y)*u.length});let s=new o.constructor(m);for(let u=0;u<d;u++){let y=o[(i[u]&65535)*Zo];Pr.forEach((x,E)=>{if(u<f(E))for(let w=0;w<x.length;w++)s[p[E]+u*x.length+w]=y+x[w]})}return e.setIndex(new e.index.constructor(s,1)),{split:c,seeds:a,at:p,lasts:l}}function Ll(e,{split:t,seeds:n,at:o,lasts:r},i,a,c){let d=Bu(n,i)/Zo,p=c?2:Math.min(2,Math.floor(a)),m=Pr[p].length,l=p<2&&d*Zo===t?Math.floor(d*(a-p)):0;p===2?e.setDrawRange(o[2],Math.min(d,r)*m):e.setDrawRange(o[p]+l*m,(d-l)*m+(l?Math.min(l,p===1?r:l)*Pr[p+1].length:0))}var{sin:Vn,cos:Ps,min:Os,max:Or,abs:Dl,hypot:Cs,PI:Nu,exp:Hv,log:ey,floor:Pu,round:ga}=Math,Fs=(e,t=0,n=1)=>Os(n,Or(t,e)),Jo=(e,t,n)=>e+(t-e)*n,Al=1/2048,Hl=[[7,9],[6,8],[6,8]],Ou=[.165,.285],Dv=e=>()=>{e=e+1831565813|0;let t=Math.imul(e^e>>>15,1|e);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296},wa=(e,t)=>[e[1]*t[2]-e[2]*t[1],e[2]*t[0]-e[0]*t[2],e[0]*t[1]-e[1]*t[0]],ba=(e,t)=>e[0]*t[0]+e[1]*t[1]+e[2]*t[2],Ut=e=>{let t=Cs(e[0],e[1],e[2])||1;return[e[0]/t,e[1]/t,e[2]/t]};function Fu(e,t){let n=new DataView(t).getUint32(0,!0),o=JSON.parse(new TextDecoder().decode(new Uint8Array(t,4,n))),r=new Uint8Array(o.points*8),i=new Uint8Array(o.chains*8);e.decodeVertexBuffer(r,o.points,8,new Uint8Array(t,4+n,o.a)),e.decodeVertexBuffer(i,o.chains,8,new Uint8Array(t,4+n+o.a,o.b));let a=new Int16Array(r.buffer),c=new Uint16Array(i.buffer),d=[],p=0;for(let m=0;m<o.chains;m++){let l=[];for(let f=0;f<c[m*4];f++,p++)l.push([a[p*4]*Al+jo[0]+1.5,a[p*4+1]*Al+jo[1]+9,a[p*4+2]*Al+jo[2],.001*Hv(a[p*4+3]/4096)]);d.push({P:l,row:c[m*4+1],leafy:c[m*4+2]>0,hand:c[m*4+2]-1,lobe:c[m*4+3]})}return{lobes:o.lobes,rows:o.rows,chains:d}}var Ns=Ut([.84,.242,.485]);function Bv(e,t,n,o,r){let i=Dv(o*7919+17),a=e.P,c=a.length,d=a[c-1],p=s=>{let u=Os(s*(c-1),c-1.001),y=Pu(u);return[0,1,2].map(x=>Jo(a[y][x],a[y+1][x],u-y))},m=i()<.5?1:-1,l=Ut([(d[0]-t[0])/t[3]**2,(d[1]-t[1])/t[4]**2,(d[2]-t[2])/t[5]**2]),f=Jo(.82,1.18,i());for(let s=0;s<3;s++){let u=s>0,y=Hl[s][0]+Pu(i()*(Hl[s][1]-Hl[s][0]+1)),x=u?Jo(.16,.44,i())+.3*(s-1):.3,E=p(x),w=u?E:p(.7),v=u?d:p(1),g=Ut([0,1,2].map(D=>(w[D]-n[D])/n[3])),b=Ut([0,1,2].map(D=>g[D]*.7+l[D]*.7)),S=Ut([0,1,2].map(D=>b[D]+Ns[D]*.22+(D===1?.42:0)+(i()-.5)*.5)),M=Ut([0,1,2].map(D=>v[D]-E[D])),k=[0,1,2].map(D=>M[D]*(u?.35:1)+b[D]*.25+(D===1?-.42:0)+(D===0?.16:0)),_=(D=>{let L=ba(D,S);return Ut(D.map((C,A)=>C-S[A]*L))})(k),z=wa(S,_),T=u?Ut(_.map((D,L)=>D*.55+z[L]*m*(s===1?.85:-.85))):_,H=wa(S,T);for(let D=0;D<y;D++){let L=D===y-1,C=D/(y-1),A=L?0:D%2?1:-1,P=u?(C-.5)*2.1:A*Jo(1.02,.52,C),q=u?E.map((te,ne)=>te+T[ne]*.035*i()):p(Jo(x,1,C)),W=(i()-.5)*.75,R=Ps(P+(i()-.5)*.26),B=Vn(P+(i()-.5)*.26),I=Ut([0,1,2].map(te=>T[te]*R+H[te]*B+S[te]*(.04+.1*i())+(te===1?-.16:0))),U=[0,1,2].map(te=>S[te]-H[te]*(A*.12+W)+(i()-.5)*.22),$=ba(U,I),V=Ut(U.map((te,ne)=>te-I[ne]*$));r({at:q,axis:I,normal:V,long:Jo(Ou[0],Ou[1],i())*f*(L?1.15:1-.16*Dl(C-.45)),wide:Jo(.28,.37,i()),seed:i(),bend:Jo(.15,.6,i()),fold:Jo(.06,.26,i()),out:b,mid:w})}}}var Cu=Ut([Ns[0],Ns[1]+.75,Ns[2]]),Wv=(e,t)=>{let n=9;for(let o of t)n=Os(n,Cs((e[0]-o[0])/o[3],(e[1]-o[1])/o[4],(e[2]-o[2])/o[5]));return Fs((.9-n)/.34)},Nv=(e,t,n)=>{let o=[(e[0]-t[0])/t[3],(e[1]-t[1])/t[4],(e[2]-t[2])/t[5]],r=n?[0,1,2].map(i=>(e[i]-n[i])/n[3]):[0,0,0];return Fs(ba(o,Cu)*.85+ba(r,Cu)*.72,-1,1)},Pv=Ut([-.7,.7,-.1]),Ov=(e,t)=>Fs(ba([0,1,2].map(n=>(e[n]-t[n])/t[n+3]),Pv),-1,1),Cv=(e,t)=>ga((t*.5+.5)*255)*4+e,ya={along:[0,1,.12,.4,.74,.12,.4,.74,.04,.25,.58,.88,.04,.25,.58,.88],across:[0,0,-.62,-1,-.64,.62,1,.64,-.36,-.9,-.9,-.36,.36,.9,.9,.36]};function Fv(e,t){let n=[];for(let o of e)if(o.leafy){let r=n[o.hand]||={s:[0,0,0],n:0,tips:[],lobe:t[o.lobe]},i=o.P.at(-1);for(let a=0;a<3;a++)r.s[a]+=i[a];r.n++,r.tips.push(i)}return n.map(o=>{let r=o.s.map(d=>d/o.n),i=o.lobe,a=Ut([0,1,2].map(d=>(r[d]-i[d])/i[d+3]**2)),c=.3;for(let d of o.tips)c=Or(c,Cs(d[0]-r[0],d[1]-r[1],d[2]-r[2]));return[...r.map((d,p)=>d-a[p]*.22*c-(p===1?.06:0)),c+.06]})}function Iv({chains:e,lobes:t,rows:n},o=1){let r=[],i=Fv(e,t);e.forEach((y,x)=>{y.leafy&&Bv(y,t[y.lobe],i[y.hand],x,E=>{E.seed<=o&&r.push({...E,row:y.row,lobe:t[y.lobe],hand:i[y.hand]})})});let a=r.length,c=Pr[0],d=ya.along.length,p=new Float32Array(a*d*3),m=new Int8Array(a*d*4),l=new Uint16Array(a*d*2),f=new Uint16Array(a*d),s=new Uint32Array(a*c.length),u=new Float32Array((n.length+a)*20);return n.forEach((y,x)=>u.set(y,x*20)),r.forEach((y,x)=>{let{at:E,axis:w,normal:v,long:g,wide:b,bend:S,fold:M}=y,k=wa(w,v),h=n.length+x,_=h*20,z=Wv(y.mid,t);u.set(n[y.row],_),u.set(E,_+12),u.set(w,_+15),u[_+18]=y.seed,u[_+19]=Cv(Or(-1,Nv(y.mid,y.lobe,y.hand)-.95*z),Or(-1,Ov(y.mid,y.lobe)-.55*z));for(let T=0;T<d;T++){let H=x*d+T,D=ya.along[T],L=ya.across[T],C=S*D,A=Ps(C),P=Vn(C),q=g*b*Dl(L),W=Math.sign(L);for(let R=0;R<3;R++)p[H*3+R]=E[R]+g*D*(w[R]*A-v[R]*P*.55)+k[R]*W*q*Ps(M)+v[R]*q*Vn(M),m[H*4+R]=ga(Fs((v[R]*A+w[R]*P)*.94-k[R]*W*Vn(M),-1,1)*127);l[H*2]=ga((L*.5+.5)*65535),l[H*2+1]=ga(D*65535),f[H]=h}for(let T=0;T<c.length;T++)s[x*c.length+T]=x*d+c[T]}),{n:a,position:p,normal:m,uv:l,id:f,index:s,table:u}}function qv({chains:e},t=!1){let n=[],o=[],r=[],i=[],a=[],c=[],d=[],p=[],m=0;for(let l of e){let f=l.P[0][3],s=t?f>.1?9:f>.045?6:f>.016?4:3:f>.1?14:f>.045?9:f>.016?6:3,u=t&&l.leafy?[l.P[0],l.P.at(-1)]:l.P,y=u.length,x=null,E=0;for(let w=0;w<y;w++){let v=u[Or(0,w-1)],g=u[Os(y-1,w+1)],b=Ut([g[0]-v[0],g[1]-v[1],g[2]-v[2]]);x||(x=Dl(b[1])<.9?[0,1,0]:[1,0,0]);let S=Ut(wa(b,x)),M=wa(S,b);x=M,w&&(E+=Cs(u[w][0]-u[w-1][0],u[w][1]-u[w-1][1],u[w][2]-u[w-1][2]));for(let k=0;k<=s;k++){let h=k/s*2*Nu,_=Ps(h),z=Vn(h),T=u[w][3]*(f>.045?1+.07*Vn(3*h+E*1.7)+.05*Vn(5*h-E*2.3):1);for(let H=0;H<3;H++){let D=S[H]*_+M[H]*z;n.push(u[w][H]+D*T),o.push(ga(D*127))}o.push(0),r.push(k/s*2*Nu*Or(.05,f)*.97,E*.16),i.push(l.row),a.push(u[w][3]),c.push(36+_*f,9.6+E*1.05+l.row*1.3,z*f)}if(w)for(let k=0;k<s;k++){let h=m+(w-1)*(s+1)+k,_=h+s+1,z=[h,h+1,_,_,h+1,_+1];d.push(...z),f>.02&&p.push(...z)}}m+=y*(s+1)}return{position:Float32Array.from(n),normal:Int8Array.from(o),uv:Float32Array.from(r),id:Uint16Array.from(i),girth:Float32Array.from(a),grain:Float32Array.from(c),near:Uint32Array.from(d),far:Uint32Array.from(p)}}function Iu(e,{keep:t,phone:n}){let o=Iv(e,t),r=qv(e,n),i=new je,a=new je,c=(d,p,m,l,f=!1)=>d.setAttribute(p,new be(m,l,f));c(i,"position",r.position,3),c(i,"normal",r.normal,4,!0),c(i,"uv",r.uv,2),c(i,"_tree_id",r.id,1),c(i,"_girth",r.girth,1),c(i,"color",Uint8Array.from({length:r.girth.length*4},(d,p)=>p%4===3?255:Rf[p%4]*255*Lf(r.position[(p>>2)*3+1])),4,!0),c(i,"_grain",r.grain,3),i.setIndex(new be(r.near,1)),c(a,"position",o.position,3),c(a,"normal",o.normal,4,!0),c(a,"uv",o.uv,2,!0),c(a,"_tree_id",o.id,1),a.setIndex(new be(o.index,1));for(let d of[i,a])Hu(d,"crown",o.table),d.computeBoundingBox(),d.computeBoundingSphere();return{wood:i,leaf:a,far:new be(r.far,1),box:new Ke(new X(...jo)).union(i.boundingBox).union(a.boundingBox),leaves:o.n}}var qu=[2,0,8,3,2,9,4,3,10,1,4,11,0,5,12,5,6,13,6,7,14,7,1,15],Gu=4.5,Uu=2600;function Gv(e,t,n,o){let r=e.length/3,i=[],a=new Uint32Array(33),c=n,d=p=>{let m=e[p*3]-t.x,l=e[p*3+1]-t.y,f=e[p*3+2]-t.z;return m*m+l*l+f*f};for(let p=0;p<r;p++){let m=Math.sqrt(d(p))/n;m<1&&a[Math.floor(m*32)+1]++}for(let p=1,m=0;p<33;p++)if(m+=a[p],m>o){c=n*(p-1)/32;break}for(let p=0;p<r;p++)d(p)<c*c&&i.push(p);return i}function Vu(e){let t=e.geometry,n=ya.along.length,{rows:o,ids:r}=t.userData.treeRows,i=r.count/n,a=new Float32Array(i*3);for(let f=0;f<i;f++){let s=r.getX(f*n)*20+12;for(let u=0;u<3;u++)a[f*3+u]=o[s+u]}let c=new je,d=new be(new Uint32Array(Uu*qu.length),1);Object.assign(c.attributes,t.attributes),c.userData={...t.userData,dynamic:!0},c.setIndex(d),c.boundingSphere=t.boundingSphere,c.boundingBox=t.boundingBox,c.setDrawRange(0,0);let p=new He(c,e.material),m=new X,l=new X(1e6,0,0);return p.name="leaf rims",p.visible=!1,p.castShadow=!1,p.receiveShadow=e.receiveShadow,p.renderOrder=e.renderOrder,e.add(p),{mesh:p,update(f){if(e.worldToLocal(m.copy(f.position)),m.distanceTo(c.boundingSphere.center)>c.boundingSphere.radius+Gu){p.visible=!1,l.x=1e6;return}if(m.distanceToSquared(l)<.04)return;l.copy(m);let s=Gv(a,m,Gu,Uu),u=d.array,y=0;for(let x of s)for(let E of qu)u[y++]=x*n+E;c.setDrawRange(0,y),p.visible=y>0,d.clearUpdateRanges(),d.addUpdateRange(0,y),d.needsUpdate=!0}}}var $u=`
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
`;var{sin:ju,cos:Bl,tan:Uv,abs:Vv,min:Is,max:$v}=Math,Ze=(e,t,n)=>new X(e,t,n),Cr=.3176,qs=[[.0149,.0735],[.1634,.0662],[.3711,.1197]].map(([e,t])=>({y:-.1575,z:e,w:t,t:.0605,l:1.0776})),Ku=[{y:.673,z:-.39,w:.1425,t:.04},{y:.362,z:-.289,w:.1375,t:.039},{y:.106,z:-.208,w:.098,t:.0375}].map((e,t)=>({...e,l:1.063-.004*t})),en={x:.8797,w:.065,t:.0665,z0:-.237,y:[-.296,.8125]},Mn={x:.858,w:.051,y:-.2602,t:.0423,z:[-.15,.47]},gt={x:.8925,w:.057,t:.0605,top:-.226,foot:-.839,z:[[-.0075,-.373],[.313,.373]],from:-.3},tn={x:.8945,w:.0355,y:-.6145,t:.0585,z:[-.135,.44]},jv=90,Kv=yn;function Xu(e=Ze(1,1,1),t=!1,n=()=>gt.foot){let{piece:o,bolt:r,mesh:i}=wr(e,t,jv),a=Ze(1,0,0),c=Ze(0,Bl(Cr),-ju(Cr));qs.forEach((l,f)=>o(1+f,Ze(-l.l+.004*f,l.y,l.z),Ze(l.l-.003*f,l.y,l.z),Ze(0,0,1),l.w,l.t,{r:.014,rows:26,dark:(s,u,y,x)=>{let E=x>.3?f<2:x<-.3?f>0:!1,w=(u+l.t)/(2*l.t);return(E?1-.72*Is(1,w*1.8):1)*(u>0?.72:1)}})),Ku.forEach((l,f)=>o(4+f,Ze(-l.l,l.y,l.z),Ze(l.l,l.y,l.z),c,l.w,l.t,{r:.014,rows:f?26:46,dark:(s,u,y,x)=>x<-.3&&f<2?.62:x>.3&&f>0?.8:1}));for(let l of[-1,1]){let f=Uv(Cr),s=u=>Ze(l*en.x,u,en.z0-f*1.013*u);o(l>0?7:8,s(en.y[0]),s(en.y[1]),a,en.w,en.t,{rows:14,r:.013,dark:(u,y,x,E,w)=>((en.y[0]+en.y[1])/2+x*Bl(Cr)<-.1?.72:1)*(w<-.3||w>.3?1:.94)}),o(l>0?9:10,Ze(l*Mn.x,Mn.y,Mn.z[0]),Ze(l*Mn.x,Mn.y,Mn.z[1]),a,Mn.w,Mn.t,{rows:8,dark:()=>.62}),gt.z.forEach(([u,y],x)=>{let E=b=>Ze(l*gt.x,b,u+y*(gt.from-b)),w=()=>{let b=gt.foot;for(let S=0;S<4;S++)b=$v(gt.foot-.6,Is(gt.foot,n(l*gt.x,u+y*(gt.from-b))-.05));return b},v=w(),g=E(gt.top).distanceTo(E(v))/2;o(11+x*2+(l>0?0:1),E(gt.top),E(v),a,gt.w,gt.t,{rows:8,r:.013,dark:(b,S,M)=>.66+.34*Is(1,(M+g)/.1)})}),o(l>0?15:16,Ze(l*tn.x,tn.y,tn.z[0]),Ze(l*tn.x,tn.y,tn.z[1]),a,tn.w,tn.t,{rows:7,r:.01,caps:[0,0],dark:(u,y,x)=>.7+.3*Is(1,(.2875-Vv(x)-.055)/.05)})}let d=0,p=Ze(0,ju(Cr),Bl(Cr));for(let l of[-1,1]){for(let[f,s]of[[0,[0]],[1,[0]],[2,[-.048,.046]]])for(let u of s)r(Ze(l*(.872+.006*Kv(d)),qs[f].y+qs[f].t-4e-4,qs[f].z+u),Ze(0,1,0),d++);Ku.forEach((f,s)=>{for(let u of s<2?[-.055,.055]:[0])r(Ze(l*en.x,f.y,f.z).addScaledVector(c,u).addScaledVector(p,f.t-4e-4),p,d++)});for(let f of[-.288])for(let[s,u]of gt.z)r(Ze(l*(gt.x+gt.w-4e-4),f,s+u*(gt.from-f)),Ze(l,0,0),d++);for(let f of[-.119,.426])r(Ze(l*(gt.x+gt.w-4e-4),tn.y,f),Ze(l,0,0),d++)}let m=i();return m.computeBoundingSphere(),m.boundingBox=new Ke(Ze(-1.081,-.841,-.567),Ze(1.08,.839,.564)).applyMatrix4(new ke().makeScale(1/e.x,1/e.y,1/e.z)),m}var Yu=br+`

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
`;function Qu(e,t,n,o,r){e.onBeforeCompile=i=>{Object.assign(i.uniforms,{uBenchSun:t,uBenchLive:r,uShMatrix:n.matrix,uShMap:n.map,uShNear:n.near,uShSize:n.size,uShOn:n.on,uShLite:n.lite}),i.vertexShader=`uniform mat4 uShMatrix; uniform vec3 uBenchSun; uniform float uBenchLive; attribute vec4 oak, oakHalf; varying vec3 vBenchNormal; varying vec4 vShCoord, vOak, vOakHalf;
`+i.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
      vBenchNormal=inverseTransformDirection(normalize(normalMatrix*normal),viewMatrix);
      vOak=oak; vOakHalf=oakHalf;
      vec3 benchWorld=(modelMatrix*vec4(position,1.)).xyz;

      float skim=1.-clamp(dot(vBenchNormal,normalize(mix(vec3(.840,.242,.485),uBenchSun,uBenchLive))),0.,1.);
      vShCoord=uShMatrix*vec4(benchWorld+vBenchNormal*mix(.015,.055,skim),1.);`),i.fragmentShader=`uniform vec3 uBenchSun; uniform float uBenchLive; varying vec3 vBenchNormal; varying vec4 vOak, vOakHalf;
`+Yu+o+i.fragmentShader.replace("#include <opaque_fragment>",`
      vec3 key=normalize(mix(vec3(.840,.242,.485),uBenchSun,uBenchLive));
      float facing=sceneFacing(vBenchNormal,key);
      shFaces=facing; float visibility=mix(1.,meadowShadow(),uBenchLive);
      float sunlight=facing*visibility;
      vec3 wood=benchOak(vOak,vOakHalf,vBenchNormal,smoothstep(.08,.78,sunlight));

      vec3 around=mix(vec3(.88,.96,.70),vec3(1.38,1.56,1.80),smoothstep(-.6,1.,vBenchNormal.y));
      outgoingLight=wood*mix(.60*around,vec3(1.48),pow(sunlight,1.12))*sceneShadowContrast(sunlight);
      outgoingLight=mix(outgoingLight,vec3(.46,.315,.175)*mix(.50,1.12,max(sunlight,.55*visibility)),.72*benchEdge(vOak,vOakHalf));
      #include <opaque_fragment>`)},e.customProgramCacheKey=()=>"bench-oak-laid"}var{abs:$n,sin:Gs,cos:Zu,pow:Ju,max:Fr}=Math;function tm(e){let t=0;for(let n=0;n<e.count;n++){if($n(e.getY(n))>.002)continue;let o=e.getX(n),r=e.getZ(n),i=Et.x[o<0?0:1],a=Et.z[r<0?0:1];$n(o-i)>.17||$n(r-a)>.13||(e.setX(n,i+(o<0?.082:-.082)),e.setZ(n,a+(r<0?.082:-.082)),t++)}return t&&(e.needsUpdate=!0),t}var om={reach:.215,drop:.046},Xv=(e,t)=>Fr(0,1+(e*.83+t*1.17)/om.reach);function nm(e,t,n){let a=[],c=[];function d(s,u,y,x,E){let w=s*e*.5,v=u*n*.5,g=$n(w),b=$n(v),S=.082,M=Fr(0,g-e*.5+S),k=Fr(0,b-n*.5+S),h=1-S/Fr(S,Math.sqrt(M*M+k*k)),_=Math.exp(-10*(w-.034)*(w-.034)),z=Ju(Fr(0,u),6),T=(W,R)=>Fr(0,1-$n(w-W)/R),H=z*(.023*T(-.49,.094)+.012*T(-.254,.042)+.027*T(.49,.061)+.009*T(.394,.092)),D=.0016*Gs(17*w+7*v)+.0012*Gs(4*w-22*v+.7),L=Ju($n(s),6),C=t*.5-x+D-.007*_-.003*z-H*E-om.drop*Xv(w-e*.5,v-n*.5)*(x<.1?1:0),A=.001*Zu(32*w+3*v)+.001*Gs(12*w+7*v),P=w-s*(y+M*h)-s*L*(.006+.003*Zu(14*v)+.001*Gs(19*v+C*74)),q=v-u*(y+k*h)-z*(.006+.01*_+A+H*E*.69);return a.push(P,C,q),a.length/3-1}for(let s=0;s<=16;s++)for(let u=0;u<=36;u++){let y=d(2*u/36-1,2*s/16-1,.034,0,0);!u||!s||(u===1&&s===1||u===36&&s===16?c.push(y-37-1,y-1,y,y-37-1,y,y-37):c.push(y-37-1,y-1,y-37,y-37,y-1,y))}let p=[];for(let s=0;s<36;s++)p.push(s);for(let s=0;s<16;s++)p.push(s*37+36);for(let s=36;s>0;s--)p.push(592+s);for(let s=16;s>0;s--)p.push(s*37);let m=p;for(let[s,u,y]of[[.012,.004,.42],[.003,.013,.94],[0,.029,.81],[-.003,.071,.17],[-.014,.153,0],[-.014,t,0]]){let x=p.map(E=>d(2*(E%37)/36-1,2*Math.floor(E/37)/16-1,s,u,y));for(let E=0;E<x.length;E++){let w=(E+1)%x.length;c.push(m[E],m[w],x[E],m[w],x[w],x[E])}m=x}let l=d(0,0,0,t,0);for(let s=0;s<m.length;s++)c.push(m[s],m[(s+1)%m.length],l);let f=new je;return f.setAttribute("position",new dt(a,3)),f.setIndex(c),f.computeVertexNormals(),f}var em=e=>`vec3[${e.length}](${e.map(t=>`vec3(${t.map(n=>{let o=String(n);return/\./.test(o)?o:o+"."}).join(",")})`).join(",")})`,Yv=[[-.6,-.16,.34],[-.5,.16,.78],[-.22,-.19,.6],[-.15,.2,.98],[.17,-.17,.42],[.27,.19,.74],[.5,-.12,.92],[.6,.13,.5]],Qv=[[-.62,-.1,.62],[-.4,-.03,.22],[-.33,-.17,.48],[-.08,-.07,.8],[.16,-.16,.3],[.29,-.04,.56],[.5,-.13,.9],[.64,-.05,.34]];function rm(e){let t=e.onBeforeCompile,n=e.customProgramCacheKey.bind(e);e.map=null,e.vertexColors=!1,e.color.set(16777215),e.onBeforeCompile=o=>{t(o),o.vertexShader=`varying vec3 vStone;
`+o.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vStone=position;`),o.uniforms.uWoodTile=nt,o.fragmentShader=At+`varying vec3 vStone;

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
        const vec3 TREAD[8]=${em(Yv)}, FRONT[8]=${em(Qv)};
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
      `)},e.customProgramCacheKey=()=>n()+"-limestone"}var am=`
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
}`;var Zv=`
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

  if(box&&p.y>.82&&p.z>=-7.95){
    float pull=woNoise(vec2(p.x*5.,1.7))*.6+woNoise(vec2(p.x*19.,4.1))*.4, edge=1.088-.034*pull, rub=smoothstep(edge-.0012-px*.7,edge+.0012+px*.7,p.y);
    c*=mix(vec3(1.18,1.16,1.12),vec3(2.35,2.20,1.95),rub); c*=1.+.30*rub*smoothstep(1.103,1.105+px,p.y);
  }
  return c;
}`,Jv=`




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
bool shutterAt(vec3 p){ return p.z< -7.7&&p.y>2.7&&p.y<4.112&&min(abs(abs(p.x-4.6655)-.857),abs(abs(p.x+1.6345)-.857))<.262; }`;function Us(e,t,n,o,r,i=null,a=!1){e.onBeforeCompile=c=>{Object.assign(c.uniforms,{uGardenSun:t,uGardenLive:r,uShMatrix:n.matrix,uShMap:n.map,uShNear:n.near,uShSize:n.size,uShOn:n.on,uShLite:n.lite}),a&&(c.uniforms.uTimber=gs(),c.uniforms.uWoodTile=nt,c.vertexShader=`varying vec3 vPlank;
`+c.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vPlank=position;`),c.fragmentShader=`uniform mat4 modelMatrix;
`+gr+ys+Jv+Zv+At+am+Kc+`varying vec3 vPlank;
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
          if(cut.x<.08&&!(abs(vPlank.x-1.466)<.75&&vPlank.y<2.40))pull=vMapUv*3.;
          #endif

          { float px=length(fwidth(vPlank)); vec4 t=textureLod(uWoodTile,vec2(pull.x/2.2,pull.y/.55)+.37,log2(max(px*float(textureSize(uWoodTile,0).x)/.55,1.))); vec3 f=t.rgb+.22*(t.a-.5); float k=px/.030;
            diffuseColor.rgb*=vec3(.86,.82,.79)*mix(vec3(1.),vec3(.66,.60,.58),woodCoat(f.g,k,.34))*mix(vec3(1.),vec3(1.28,1.24,1.17),woodCoat(f.b,k,.22)); }
        }`)),a&&(c.uniforms.uGardenBrush=$o()),i&&(c.uniforms.uSillFlowerDetail={value:i},c.vertexShader=`varying vec2 vSillUv; varying float vSillHeight;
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
      ${a?"if(vPlank.z< -7.)outgoingLight+=diffuseColor.rgb*porchLight(vPlank,vGardenNormal*mat3(modelMatrix),1./gl_FragCoord.w)*1.7;":""}
      ${i?`

      vec3 detail=texture2D(uSillFlowerDetail,vSillUv).rgb;
      float value=max(detail.r,max(detail.g,detail.b));
      float pigmentDetail=.36+.86*smoothstep(.015,.72,value);
      float foliage=smoothstep(1.14,1.19,vSillHeight);
      outgoingLight*=mix(.96,pigmentDetail,foliage);`:""}
      #include <opaque_fragment>`)},e.customProgramCacheKey=()=>"garden-paint-v896-"+!!i+"-"+a}var{cos:ex,sin:Vs,PI:tx}=Math,ox=1.09;function sm(){let e=cs({lod:!0}),t=[],n=new jt,o=new jt,r=vo(0,0,0),i=(f,s,u)=>n.set(f).lerp(o.set(s),u),a=[{vertex:0,near:0,far:0}],c=0,d=0;function p(f,s,u=1,y=0,x=0,E=0,w=0){let v=e.point(r.set(f.x+c,f.y-d,f.z),s,u);return t.push(Math.round(127*y),Math.round(127*x),E,Math.round(125*Vs(w*19.3))),v}e.grid(3,24,(f,s)=>{p(vo(3.71+1.91*f,ox+.007*Vs(tx*s)+.0035*Vs(41*f+4*s)+.003*ex(29*s+23*f),-8.178+.332*s),i(4140828,5915949,Math.min(1,s*1.55)),.62+.17*Vs(31*f+6*s),2*f-1,s,-85,0)},[3,3]);for(let[f,s]of[[sl,0],[5.838,.043]])a.push(e.mark()),c=f-sl,d=s,Bf(e,p,i);let m=e.finish("The boxes under the windows");return m.geometry.setAttribute("floret",new Mc(new Int8Array(t),4,!0)),nx(m,a,e.mark()),m}function nx(e,t,n){let o=e.geometry,r=o.attributes.position,i=vo(0,0,0),a=vo(0,0,0),{near:c,far:d}=e.userData.lod,p=new ke,m=new Lt;for(let u=0;u<t.length;u++){let y=t[u],x=(t[u+1]??n).vertex;y.box=new Ke;for(let E=y.vertex;E<x;E++)y.box.expandByPoint(i.fromBufferAttribute(r,E));y.box.expandByScalar(.1),y.wide=y.box.clone().expandByScalar(.15)}let l=!1,f=!1,s=null;e.onBeforeRender=(u,y,x)=>{if(o.drawRange.start||o.drawRange.count!==1/0||x.isArrayCamera||o.index!==c&&o.index!==d)return;a.setFromMatrixPosition(x.matrixWorld);let E=o.index===c?"near":"far";E==="near"&&t.every(M=>M.box.getCenter(i).applyMatrix4(e.matrixWorld).distanceToSquared(a)>36)&&(E="far",o.setIndex(d),f=!0),p.multiplyMatrices(x.projectionMatrix,x.matrixWorldInverse).multiply(e.matrixWorld),m.setFromProjectionMatrix(p);let w=0,v=t.length;s||=ws(new ke);let g=!e.userData.seenThrough?.()&&s.from(i.copy(a).applyMatrix4(p.copy(e.matrixWorld).invert())),b=M=>!m.intersectsBox(M.box)||g&&s.self.hides(M.wide);for(;w<v&&b(t[w]);)w++;for(;v>w+1&&b(t[v-1]);)v--;if(!w&&v===t.length)return;let S=(t[w]??n)[E];o.setDrawRange(S,(t[v]??n)[E]-S),l=!0},e.onAfterRender=()=>{f&&o.setIndex(c),l&&o.setDrawRange(0,1/0),f=l=!1}}function im(e){let t=e.onBeforeCompile,n=e.customProgramCacheKey.bind(e);e.onBeforeCompile=o=>{t(o),o.uniforms.uGardenBrush=$o(),o.uniforms.uWoodTile=nt,o.vertexShader=`attribute vec4 floret; varying vec4 vFloret;
`+o.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vFloret=floret;`),o.fragmentShader=ms+At+`varying vec4 vFloret;
`+o.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>

    diffuseColor.rgb=clamp(diffuseColor.rgb,0.,1.5);
    if(vFloret.z<-.1){
      if(vFloret.z>-.5){
        diffuseColor.rgb=woodPaint(diffuseColor.rgb,vFloret.xy,vFloret.w,0.,max(length(dFdx(vFloret.xy)),length(dFdy(vFloret.xy))));
      }else{
        vec4 wash=texture2D(uGardenBrush,vFloret.xy*vec2(2.056,1.29));
        diffuseColor.rgb*=.58+.91*wash.r+.51*wash.g+.41*wash.b;
      }
    }`)},e.customProgramCacheKey=()=>n()+"-window-box"}var lm=eo.has("house");function cm(e,t,n,o,r,i,a=!1){let c=d=>new t.Color(...d.map(p=>p/255)).convertSRGBToLinear();e.onBeforeCompile=d=>{Object.assign(d.uniforms,{uTrowelTile:da.tile,uTrowelOn:da.on,uStackTile:nt,uNoSun:Nt,uStackHour:vr,uChimneySun:n,uChimneyLive:i,uChimneyLit:{value:c(a?[103,106,98]:lm?[152,120,92]:[169,155,128])},uChimneyShade:{value:c(a?[43,47,43]:lm?[54,41,26]:[49,54,45])},uChimneyMedian:{value:c(a?[147,151,149]:[197,177,151])},uShMatrix:o.matrix,uShMap:o.map,uShNear:o.near,uShSize:o.size,uShOn:o.on,uShLite:o.lite}),d.vertexShader=`uniform mat4 uShMatrix; varying vec4 vShCoord; varying vec3 vChimneyNormal; varying vec3 vChimneyLocal;
`+d.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
   vec3 world=(modelMatrix*vec4(position,1.)).xyz;
   vChimneyLocal=position;
   vChimneyNormal=inverseTransformDirection(normalize(normalMatrix*normal),viewMatrix);
   vShCoord=uShMatrix*vec4(world+vChimneyNormal*.055,1.);`),d.fragmentShader=`uniform vec3 uChimneySun,uChimneyLit,uChimneyShade,uChimneyMedian; uniform float uChimneyLive,uNoSun,uStackHour; varying vec3 vChimneyNormal; varying vec3 vChimneyLocal;
`+Yo+(a?"":zf)+r+d.fragmentShader.replace("#include <opaque_fragment>",`
   vec3 n=normalize(vChimneyNormal);
   vec3 key=normalize(mix(vec3(.840,.242,.485),uChimneySun,uChimneyLive));
   float facing=smoothstep(-.025,.72,dot(n,key))*(1.-.72*uNoSun);
   shFaces=facing; float visibility=mix(1.,meadowShadow(),uChimneyLive);
   vec3 pigment=mix(vec3(1.),clamp(diffuseColor.rgb/uChimneyMedian,vec3(.48),vec3(1.48)),${a?".94":".22"});
   outgoingLight=mix(mix(uChimneyShade,uChimneyLit,.09),uChimneyLit,facing*visibility)*pigment*sceneShadowContrast(facing*visibility);

   outgoingLight*=mix(vec3(1.),mix(vec3(1.75,2.0,2.65)*(.90+.16*n.y),vec3(.80,.84,.98),smoothstep(0.,.08,min(uStackHour,1.-uStackHour))),smoothstep(.25,.8,dot(n.xz,vec2(-.765,-.644)))*(1.-facing*visibility)*uChimneyLive);
   ${a?"":F1+`
   outgoingLight*=stackLime(vChimneyLocal,n,key,facing*visibility,1./gl_FragCoord.w);
   outgoingLight*=mix(vec3(1.),vec3(1.70,1.95,2.45),(1.-facing*visibility)*uChimneyLive*(1.-smoothstep(0.,.08,min(uStackHour,1.-uStackHour))));      // (by day: lime in the shade and not brown wood)`}
   #include <opaque_fragment>`)},e.customProgramCacheKey=()=>"laid-chimney-"+a}var fm=`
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
`;var um=`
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
`;var $s=4,js=[128,64],rx=.68,{min:Sa,max:Wl}=Math;function ax(){let[e,t]=js,n=e*$s,o=new Uint8Array(n*t*2),r=977,i=()=>(r=Math.imul(r,1664525)+1013904223>>>0)/4294967296;for(let a=0;a<$s;a++){let c=new Float32Array(e*t),d=new Float32Array(e*t),p=26,m=Array.from({length:p},(l,f)=>{let s=(f+.5)/p-.5;return{order:i(),x:.5+.54*s+.05*(i()-.5),h:(1-1.5*s*s)*(.48+.47*i()),lean:.32*s+.14*(i()-.5),w:.01+.007*i(),g:i()}}).sort((l,f)=>l.order-f.order);for(let l of m)for(let f=0;f<t;f++){let s=(f+.5)/t,u=s/l.h;if(u>=1)break;let y=(l.x+l.lean*u*u)*e,x=l.w*e*(1-u**2.2)*(.7+.3*Sa(1,u*4)),E=Sa(1,Wl(0,(.06+.84*u)*(.72+.5*l.g)*(.35+.65*l.h/.9)));for(let w=Wl(0,Math.floor(y-x-1));w<=Sa(e-1,Math.ceil(y+x+1));w++){let v=Sa(1,Wl(0,x+.5-Math.abs(w+.5-y)))*Sa(1,.15+5*u),g=f*e+w;c[g]=c[g]*(1-v)+E*v,d[g]+=(1-d[g])*v}}for(let l=0;l<t;l++)for(let f=0;f<e;f++){let s=(l*n+a*e+f)*2;o[s]=Math.round(255*c[l*e+f]),o[s+1]=Math.round(255*d[l*e+f])}}return o}var Nl=null;function pm(){if(Nl)return Nl;let e=new xn(ax(),js[0]*$s,js[1],bc,mr);return e.wrapS=e.wrapT=os,e.magFilter=Jt,e.minFilter=ur,e.generateMipmaps=!0,e.needsUpdate=!0,e.name="sward",Nl={value:e}}var Pl=.37,mm=.145,dm=.56,Ol=2,hm=`
uniform sampler2D uSward;
vec2 swardBend(vec2 a){ return .36*abs(fract(a.yx*vec2(.71,.83)+vec2(.2,.7))-.5); }

vec3 sward(vec2 p,vec3 n,vec3 eye,float crest){
  vec2 dx=dFdx(p),dy=dFdy(p); float px=length(abs(dx)+abs(dy)),come=smoothstep(.005,.016,px)*(1.-smoothstep(.24,.62,px));
  if(come<.01)return vec3(1.);
  float far=max(length(eye.xz),.01); vec2 to=eye.xz/far, side=vec2(-to.y,to.x);
  float rate=max(eye.y/far+dot(n.xz,to)/max(n.y,.3),.035), reach=min(${mm.toFixed(3)}/rate,${(Pl*Ol).toFixed(3)});

  vec2 q=mat2(.891,.454,-.454,.891)*p, tq=mat2(.891,.454,-.454,.891)*to, sq=vec2(-tq.y,tq.x);
  float lod=max(0.,log2(length(vec2(dot(dx,side),dot(dy,side)))*${(js[0]/dm).toFixed(1)})+.2), lit=0.,left=1.,sway=2.4*crest,over=smoothstep(.10,.32,rate),tone=.28-.24*over;
  for(int k=${Ol-1};k>=0;k--){
    vec2 a=q+tq*((float(k)+.5)*${(1/Ol).toFixed(4)}*reach),c=floor((a+swardBend(a))*${(1/Pl).toFixed(5)});
    vec3 h=fract(sin(dot(c,vec2(12.71,31.17)))*vec3(43758.55,22578.15,19642.35));
    vec2 v=(c+.5+(h.xy-.5)*.80)*${Pl.toFixed(3)}; v-=swardBend(v)+q; float up=dot(v,tq)*rate, size=.70+.55*h.z, y=up/(${mm.toFixed(3)}*size), x=(dot(v,sq)+.020*y*y*sway)/(${dm.toFixed(3)}*size);
    if(up<=0.||y>=1.||abs(x)>=.5)continue;
    vec2 s=textureLod(uSward,vec2((floor(h.x*3.99)+.5+(h.y>.5?x:-x)*.97)*${(1/$s).toFixed(4)},y),min(lod,5.)).rg*smoothstep(1.,.8,y);
    lit+=left*(s.y*.54+.80*s.x)*(1.+tone*(h.y-.5)); left*=1.-s.y; if(left<.03)break;
  }
  float v=mix((lit+left*.54)*${(1/rx).toFixed(4)},1.,.66*over);
  return mix(vec3(1.),v*mix(vec3(.93,1.,1.12),vec3(1.05,1.01,.92),smoothstep(.72,1.35,v))*(1.+crest*vec3(.40,.34,.19)),come);
}
`,vm=`
uniform vec3 uGustDir; uniform float uWindMean; varying float vCrest;
float meadowCrest(vec2 at){
  float along=dot(at,uGustDir.xy),over=dot(at,vec2(-uGustDir.y,uGustDir.x)),run=along-uGustDir.z;
  float crest=.5+.5*sin(.400*run+1.35*sin(.19*over+.6*sin(.05*run))+.8*sin(.083*over-.021*uGustDir.z+1.7));
  return crest*crest*(1.5-.5*crest)*smoothstep(.3,1.2,uWindMean);
}
`;var Kt={half:55,near:200,far:700},xm={tan:.012,max:.5},Ks=e=>e.toFixed(4),gm=.85,_a="vec2 shadeWander(vec2 p){return .30*vec2(sin(p.x*1.7+1.9*sin(p.y*.83)),sin(p.y*1.9+1.7*sin(p.x*.71+2.)));}",ym=`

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
// The same of a wider disc, so wide of the map to either side of a place in it (the lake's shade, water.js): asked at its four corners, each of which answers for ${gm.toFixed(2)} m round it. Its

float sceneSureWide(vec3 c,vec2 at,float wide){
 vec2 o=vec2(max(0.,wide-${(gm/(2*Kt.half)).toFixed(7)}));bool light=c.z<.99,shade=true;
 for(int i=0;i<4;i++){vec3 cell=sceneCell(at+o);light=light&&cell.z>0.;shade=shade&&c.z-.0038>cell.y;if(o.x==0.||!light&&!shade)break;o=i==1?vec2(o.x,-o.y):-o;}
 return light?1.:shade?0.:-1.;
}
float scenePcf(vec3 c,vec2 slope,float k){float sure=sceneSure(c,slope);return sure<0.?sceneFilter(c,slope,k):sure;}
#ifdef LOOK_SOFT




float sceneSoft(vec3 c,vec2 slope){
 float sure=sceneSure(c,slope);if(sure>=0.)return sure;
 float shK=4096./uShSize.x,texM=${Ks(2*Kt.half)}/uShSize.x,rFar=${Ks(xm.max)}/texM;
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


  float w=mix(dmin,dz/n,.25)*${Ks(Kt.far-Kt.near)}*${Ks(xm.tan)}/texM;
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
`,Vt=wn+ms+`
uniform sampler2D uShMap, uShNear;
uniform vec2 uShSize;
uniform float uShOn;
uniform float uShLite;
varying vec4 vShCoord;
${ym}vec3 sceneShadeTint(float lit){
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
`,sx=`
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
`,ix=`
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
`,Ir=`
#ifdef SHADE_AT_POINTS
${wn}
uniform sampler2D uShMap, uShNear; uniform vec2 uShSize; uniform float uShOn, uShLite; varying float vShade;
${ym}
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
`;function yo(e,t,n,o,{wind:r=!1,turf:i=!1,glass:a=!1,roof:c=!1,bark:d=!1,soft:p=!1,stiff:m=!1,skim:l=!1,trim:f=!1,returns:s=!1,leafy:u=!1,low:y=!1,houseCentre:x=null,bank:E=null,ground:w=null,sward:v=!1,breeze:g=null}={}){v&&=!!(i&&w&&E&&g);let b=!!e.userData.glints,S=e.onBeforeCompile,M=e.customProgramCacheKey.bind(e);e.onBeforeCompile=k=>{S(k),(i||d||f)&&(k.uniforms.uGardenBrush=$o()),c&&(k.uniforms.uLimeTile=xr.lime),c&&(k.uniforms.uWoodTile=nt),k.vertexShader=k.vertexShader.replace("#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )","#if 1"),Object.assign(k.uniforms,{uSceneSun:t,uSceneLive:o,uShMatrix:n.matrix,uShMap:n.map,uShNear:n.near,uShSize:n.size,uShOn:n.on,uShLite:n.lite}),f&&(k.uniforms.uHouseCentre={value:x},k.uniforms.uTimber=gs()),i&&w&&Object.assign(k.uniforms,w.uniforms),v&&(k.uniforms.uSward=pm(),k.uniforms.uGustDir=g.gust,k.uniforms.uWindMean=g.spd),i&&w&&E&&Object.assign(k.uniforms,{uSea:E.level,uBankTime:E.time,uBankLight:Sf});let h=l&&E;h&&Object.assign(k.uniforms,{uSkimSea:E.level,uSkimTime:E.time});let _=i&&w&&!r;k.vertexShader=(v?vm:"")+(_?`uniform vec4 uHomeFrame; uniform vec2 uHomeHalf, uTreeFoot;
`+_a+`
`:"")+`varying vec2 vSceneGround; varying vec3 vSceneNormal; varying vec3 vSceneWorld;
`+(c?`varying vec3 vRoofLocal, vSlopeNormal;
`:"")+(r?"":`uniform mat4 uShMatrix; varying vec4 vShCoord;
`)+k.vertexShader.replace("#include <project_vertex>",`${c?"vRoofLocal=position; vSlopeNormal=inverseTransformDirection(normalize(normalMatrix*vec3(0.,1.,position.z>-3.52?.886:-.886)),viewMatrix);":""}
   vSceneWorld=(modelMatrix*vec4(transformed,1.)).xyz;
   vSceneGround=vSceneWorld.xz;${v?" vCrest=meadowCrest(vSceneGround);":""}
   vSceneNormal=inverseTransformDirection(normalize(transformedNormal),viewMatrix);
   ${r?"":`vShCoord=uShMatrix*vec4((modelMatrix*vec4(transformed,1.)).xyz+vSceneNormal*${c?".012":l?"mix(.025,.062,1.-clamp(dot(vSceneNormal,uSceneSun),0.,1.))":".025"}${m?"+uSceneSun*.9":""},1.);`}
   ${_?`{
     vec2 d=vSceneGround-uHomeFrame.xy, out_=max(abs(vec2(dot(d,uHomeFrame.zw),dot(d,vec2(-uHomeFrame.w,uHomeFrame.z))))-uHomeHalf,0.);
     vec2 w=shadeWander(vSceneGround)*smoothstep(.9,2.4,length(out_))*smoothstep(1.,3.,distance(vSceneGround,uTreeFoot));
     vShCoord+=uShMatrix*vec4(w.x,0.,w.y,0.); }`:""}
   #include <project_vertex>`),(m||l)&&(k.vertexShader=`uniform vec3 uSceneSun;
`+k.vertexShader),d&&(k.vertexShader=`varying vec3 vWoodRest;
`+k.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
#ifndef WOOD_REST
#define WOOD_REST position
#endif
 vWoodRest=WOOD_REST;`),k.fragmentShader=`varying vec3 vWoodRest;
`+sx+ix+$1+j1+K1+V1+k.fragmentShader,k.fragmentShader=k.fragmentShader.replace("#include <colorspace_fragment>",`#include <colorspace_fragment>
 gl_FragColor.a*=1.-barkShine;`),k.uniforms.uBarkTile=qn.tile,k.uniforms.uBarkOn=qn.on,k.uniforms.uBarkDusk=qn.dusk,k.uniforms.uBarkHour=qn.hour);let z=i&&w?`uniform mat4 uShMatrix;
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
`:"",H=`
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
   ${i&&w&&E?"outgoingLight=paintBank(outgoingLight,vSceneWorld,length(fwidth(vSceneGround)));":""}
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
    ${eo.has("house")?O1:""}

    ${C1}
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
  `,D=a?"vec2 q = vGlassUv;":"#include <opaque_fragment>";k.fragmentShader=(v?`#define TURF_THIN 1.
varying float vCrest;
`:"")+"uniform vec3 uSceneSun; uniform float uSceneLive; varying vec2 vSceneGround; varying vec3 vSceneNormal; varying vec3 vSceneWorld;"+(f?ys+" uniform vec3 uHouseCentre;":"")+(c?" varying vec3 vRoofLocal, vSlopeNormal;"+bs+Yo+ds+nf+At:"")+(s&&!c?Yo:"")+`
`+Vt+(i&&w?Ko+um:"")+(i&&w&&E?_f:"")+(v?hm:"")+(h?fm:"")+z+T+k.fragmentShader.replace(D,H+D)},e.customProgramCacheKey=()=>M()+"-scene-light-v713b-"+(c?"hw-":"")+(m?"stiff-":"")+(l?"skim-":"")+(u?"leafy-":"")+(y?"low-":"")+(b?"glints-":"")+(v?"sward-":"")+(s?"returns-":"")+[r,i,a,c,d,p,f,!!w,!!(i&&w&&E)].join("-"),e.needsUpdate=!0}function wm(e,t=""){return/home|tree|bench|clothes/.test(e)||/^WEB_HM_(home|bench|clothes|shore)_/.test(t)||/^WEB_Illustrated(Bark|Leaf)/.test(t)||/^WEB_petal_/.test(t)}var Xs=`float sceneTurfHill(vec2 q){ return .5+.5*sin(2.3*q.x+1.7*sin(1.1*q.y+.6*q.x))*sin(2.6*q.y-1.4*sin(.9*q.x-.7*q.y)); }
`,bm=Vt.slice(Vt.indexOf("vec3 sceneTurfTint("),Vt.indexOf("float sceneFacing("));var Sm=`


float sideDabs(vec2 p, float px) {
  vec2 at = (p - vec2(5.35, 1.95)) / vec2(1.75, 1.70); at = vec2(at.x + .30 * at.y, at.y); float heap = exp(-dot(at, at));
  float way = .5 * (hwNoise(p * .9 + vec2(0., 4.)) - .5), cloud = .62 * hwNoise(vec2(p.x * .62 + way, p.y * .95 - way)) + .38 * hwNoise(vec2(p.x * 1.7 + 9., p.y * 2.3 + way));
  return (.032 + .37 * heap) * (.35 + 1.3 * cloud) * smoothstep(.10, .45, p.y);
}
`;var lx=eo.has("house"),_m={front:4.24,rear:4.28};function Em(e,t,n,o,r,i,a){let c=p=>new t.Color(...p.map(m=>m/255)).convertSRGBToLinear(),d={uPlasterCenter:{value:new t.Vector3(...n.center)},uPlasterLit:{value:c(n.lit_srgb)},uFrontLit:{value:c(n.front_lit_srgb||n.lit_srgb)},uPlasterShade:{value:c(n.shade_srgb)},uRearShade:{value:c(n.rear_shade_srgb)},uPlasterMedian:{value:c(n.source_median_srgb)},uWearBounds:{value:new t.Vector4(...n.weathered_corners)},uSideTextureStrength:{value:n.side_texture_strength??.22},uGablePaint:{value:e.name.startsWith("WEB_HM_home_plaster_38")?1:0},uGableMedian:{value:c([127,128,110])},uPlasterSun:o,uPlasterLive:a,uWallSun:gn,uNoSun:Nt,uLimeTile:xr.lime,uWallTile:nt,uShMatrix:r.matrix,uShMap:r.map,uShNear:r.near,uShSize:r.size,uShOn:r.on,uShLite:r.lite,uHwOpen:qt.rect,uHwOpenSpan:qt.span,uHwOpenNo:qt.no,uHwOpenKind:qt.kind};ma.sun=o,ma.live=a,e.onBeforeCompile=p=>{Object.assign(p.uniforms,d),p.vertexShader=`uniform mat4 uShMatrix; uniform vec4 uWearBounds; varying float vQuietSide; uniform vec3 uPlasterCenter; varying vec4 vShCoord;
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
`+bs+ds+Yo+N1+gr+Sm+lf+vl+i.replaceAll("vShCoord.xyz/vShCoord.w","plasterSh.xyz/plasterSh.w")+p.fragmentShader.replace("#include <opaque_fragment>",`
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
      ${P1}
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
      ${lx?`{




        float zb=vPlasterLocal.z, fw=max(.007,fwidth(zb));
        float eaveEdge=mix(mix(${_m.rear},${_m.front},front),4.16,smoothstep(.055,.14,fw));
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
      #include <opaque_fragment>`)},e.customProgramCacheKey=()=>"limewash-relief"}var cx={z:.958,top:4.55},fx={z:.99,top:4.538};function Mm({v:e,tri:t,grain:n}){let o=xo[0],r=(o.x[0]+o.x[1])/2,i=9794382,a=7096885,c=(f,s,u,y,x)=>{t(f,s,u,x),t(f,u,y,x)};function d(f,s,u,y,x,E,w,v,g,b,S=!1){let M=_=>[[-1,-1],[1,-1],[1,1],[-1,1]].map(([z,T])=>{let H=z*x/2,D=T*E/2,L=f(s+H,u+D,y+_);return L.uv=S?[D+u,H+s+_,.8]:[H+s,D+u+_,.8],L}),k=M(0),h=M(w);n(_=>_.uv),c(...h,v),c(...k.slice().reverse(),g);for(let _=0;_<4;_++){let z=(_+1)%4;c(k[_],k[z],h[z],h[_],_===2?b:g)}n(null)}function p(f,s){let u=-6.91+.558*s,y=4.218,x=.683*s,E=(k,h=0)=>{let _=.043-h;return[f(u-_,y+h,k),f(u+_,y+h,k),f(u+_,y+.144,k),f(u-_,y+.144,k)]},w=E(.01),v=E(.244),g=E(.25,.005);for(let k of[0,1,3]){let h=(k+1)%4;n(_=>[_.z+x,(k?_.y:_.x)+.59*x,.8]),c(w[k],w[h],v[h],v[k],a),c(v[k],v[h],g[h],g[k],i)}let b=.33*Math.sin(s*2.64);n(k=>{let h=k.x-r-u,_=h/.038+b;return[x+1.6*h,.37*x+.87*(k.y-y)-.016*_*_,.9]});let S=g[0],M=g[3];for(let k=1;k<=4;k++){let h=g[0].clone().lerp(g[1],k/4),_=g[3].clone().lerp(g[2],k/4);c(S,h,_,M,i),S=h,M=_}n(null)}function m(){let f=(s,u,y)=>e(r+s,u,o.hinge[1]+y);for(let s=0;s<23;s++)p(f,s);l(e,cx)}function l(f,{z:s,top:u}){let y=-5.355,x=0;for(;y<8.285;){let E=Math.min(.36+.13*(.5+.5*Math.sin(x*2.39)),8.285-y),w=u+.006*Math.sin(x*1.73),v=.004*Math.sin(x*3.1+.6);d(f,y+E/2,(w+u-.08)/2,s-.03+v,E+.001,w-u+.08,.03,[10324588,10982517,9732452][x%3],8219731,11574396),y+=E,x++}d(f,1.465,u-.041,s-.1,13.2,.16,.012,3023128,3023128,3023128)}return{porch:m,rear:()=>l((f,s,u)=>e(2.93-f,s,-7.025-u),fx)}}function zm(e){for(let t=0;t<e.count;t++){let n=e.getZ(t),o=e.getY(t),r=Math.min(5.36-.8167*n,11.108+.8167*n)-.085;o>r&&o>4.3&&e.setY(t,r)}}var on={y:[4.25,4.48],z:[-8.11,-7.76],x:[-4.89,7.82]},qr={v:.508,height:.056,run:.42};function km(e){let{position:t,uv:n}=e.attributes,o=e.index,r=new Set,i=new Set;for(let c=0;c<o.count;c+=3){let d=[o.getX(c),o.getX(c+1),o.getX(c+2)],p=d.every(m=>(t.getX(m)<-4.95||t.getX(m)>7.87)&&t.getY(m)>4.3&&n.getY(m)>.74&&n.getY(m)<.775);d.forEach(m=>(p?r:i).add(m))}let a=0;for(let c of r)if(!i.has(c)){let d=t.getX(c),p=t.getY(c),m=t.getZ(c),l=p+.8167*Math.abs(m+3.5125)-8.057,f=Math.min(1,Math.max(0,d<0?-4.98-d:d-7.91)/.4);n.setXY(c,m*qr.run,qr.v+qr.height*Math.min(1,Math.max(0,f>.9?.5+l*3.2:f*.5))),a++}return{count:a,shared:r.size-a}}function Tm(e){let{position:t,uv:n}=e.attributes,o=e.index,r=f=>{let s=t.getX(f),u=t.getY(f),y=t.getZ(f);return(s<on.x[0]||s>on.x[1])&&u>on.y[0]&&u<on.y[1]&&y>on.z[0]&&y<on.z[1]},i=f=>t.getX(f)>7.89&&t.getY(f)>.004&&t.getY(f)<.09&&t.getZ(f)>-5.85&&t.getZ(f)<-4.57,a=f=>t.getX(f)>7.88&&t.getX(f)<7.915&&t.getZ(f)>.705&&t.getZ(f)<.74&&t.getY(f)>3.9&&t.getY(f)<4.74,c=new Set,d=new Set,p=0,m=0;for(let f=0;f<o.count;f+=3){let s=[o.getX(f),o.getX(f+1),o.getX(f+2)];if(s.every(i)){for(let y=1;y<3;y++)o.setX(f+y,s[0]);p++}if(s.every(a)){for(let y=1;y<3;y++)o.setX(f+y,s[0]);m++}let u=s.every(r)?c:d;s.forEach(y=>u.add(y))}let l=0;for(let f of c)if(!d.has(f)){let s=t.getX(f),u=t.getY(f),y=t.getZ(f);n.setXY(f,(s+y)*qr.run,qr.v+qr.height*(u-on.y[0])/(on.y[1]-on.y[0])),l++}return{count:l,shared:c.size-l,planks:p,ribbons:m}}function Rm(e,t,n,o=[],r=!1){let i=(w,v,g)=>new e.Vector3(w,v,g),a=[],c=[],d=[],p=null;function m(w,v,g,b){let S=new e.Color(b);for(let M of[w,v,g])a.push(M.x,M.y,M.z),c.push(S.r,S.g,S.b),p?d.push(...p(M)):d.push(0,0,0)}function l(w,v,g,b){let S=v.clone().sub(w).normalize(),M=S.clone().cross(Math.abs(S.z)<.9?i(0,0,1):i(0,1,0)).normalize(),k=S.clone().cross(M),h=_=>M.clone().multiplyScalar(g*Math.cos(_*Math.PI/3)).addScaledVector(k,g*Math.sin(_*Math.PI/3));for(let _=0;_<6;_++){let z=h(_),T=h(_+1),H=w.clone().add(z),D=v.clone().add(z),L=w.clone().add(T),C=v.clone().add(T);m(H,L,D,b),m(L,C,D,b),m(v,D,C,b)}}function f(w){let v=new e.BufferGeometry;v.setAttribute("position",new e.Float32BufferAttribute(a,3)),v.setAttribute("color",new e.Float32BufferAttribute(c,3)),v.computeVertexNormals(),v.computeBoundingBox(),v.computeBoundingSphere();let g=new e.MeshBasicMaterial({vertexColors:!0,side:e.DoubleSide});v.setAttribute("mill",new e.Float32BufferAttribute(d,3)),g.customProgramCacheKey=()=>"painted-sills",g.onBeforeCompile=S=>{S.uniforms.uWoodTile=nt,S.vertexShader=`attribute vec3 mill; varying vec3 vMill;
`+S.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vMill=vec3(mill.xy,mill.z*mix(.12,1.,smoothstep(-.8,-.3,normal.y)));      // (hardly any brush on an underside: its pale coat was a smear in the deepest shade)`),S.fragmentShader=At+`varying vec3 vMill;
`+S.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>

        float pxMill=max(length(dFdx(vMill)),length(dFdy(vMill))); vec3 oldWood=woodPaint(diffuseColor.rgb*vec3(1.55,1.46,1.26),vMill.xy,0.,.30,pxMill);
        vec3 worn=oldWood*vec3(.70,.60,.50); float mid=max(dot(diffuseColor.rgb,vec3(.62,.60,.22)),.004); worn*=clamp(pow(max(dot(worn,vec3(.36,.52,.12)),.0005)/mid,.75)*1.12,.22,1.45);
        oldWood=mix(worn,oldWood,smoothstep(.010,.045,pxMill));
        diffuseColor.rgb=mix(diffuseColor.rgb,oldWood,vMill.z);`)},t(g),zr(g);let b=new e.Mesh(v,g);return b.name=w,b.userData.doorHardware=!1,b.userData.houseWarp=!0,b.userData.keepPainted=!0,b.receiveShadow=!0,n.add(b),b}let s=w=>{let v=w.geometry.boundingBox;return v.max.x-v.min.x<v.max.z-v.min.z?"gable":v.min.z>-3.52?"front":"rear"},u=0;function y(w,v,g,{door:b,pair:S,wall:M,underEave:k,sunk:h=0}){let _=v/2,z=g/2,T=b?.092:.066,H=[4601385,11045210,7760717,11835493,5589042];function D(P,q,W,R,B,I,U,$=H){let V=B/2,te=Math.min(.011,V*.42),ne=[[-V,I],[-V,U-te],[-V+te,U],[V-te,U],[V,U-te],[V,I]],ee=++u*.381;function Q(ae){return ne.map(([he,Z])=>{let J=P?w(q+he,W+ae,Z):w(q+ae,W+he,Z);return J.boardUV=[ae+ee,he+Z*.46+ee*.37,1],J})}let le=Q((P?-1:1)*R/2),ue=Q((P?1:-1)*R/2);p=ae=>ae.boardUV;for(let ae=0;ae<5;ae++)m(le[ae],le[ae+1],ue[ae],$[ae]),m(ue[ae],le[ae+1],ue[ae+1],$[ae]),ae>0&&ae<5&&(m(le[0],le[ae],le[ae+1],6047541),m(ue[0],ue[ae],ue[ae+1],7559744));p=null}let L=[3615524,7821113,5325358,8874305,4272676],C=_+(b?.006:-.025),A=2*(C+T);for(let P of[-1,1]){let q=P*(C+T/2);D(!0,q,0,g,T,-.028,.053-h),D(!0,P*(C+.008),0,g,.016,.049,.067,L);for(let W of[z-.072,.082-z])l(w(q,W,.05),w(q,W,.058),.007,5193004)}if(k)M==="front"?(D(!1,0,z+.028,A,.056,-.026,.065),u+=2,D(!1,0,z+.064,A+.056,.022,.008,.094,L)):(u+=3,D(!1,0,z+.069,A+.104,.022,.008,.118,L));else{if(D(!1,0,z+.031,A,.062,-.026,.064),D(!1,0,z+.069,A+.044,.018,-.019,.077,L),D(!1,0,z+.095,A+.106,.034,-.025,b?.16:.108),S&&D(!0,0,0,g,.082,-.012,.063),b||S)return;D(!1,0,z+.117,A+.119,.013,.008,.116,L)}for(let P of[-z*.685,z*.67]){let q=C-.011;l(w(q,P-.042,.071),w(q,P+.042,.071),.012,5784622),l(w(q,P+.028,.071),w(q,P+.043,.071),.013,12095838)}if(M==="front"){D(!1,0,-z-.026,A,.055,-.026,.053);return}D(!1,0,-z-.063,A-.071,.072,-.032,.054,L),D(!1,0,-z-.015,A+.102,.049,-.036,.157),D(!1,0,-z-.047,A+.067,.017,.021,.135,L);for(let P of[-1,1]){let q=P*(_-.053),W=[[-.055,.04],[-.055,.13],[-.082,.13],[-.11,.084],[-.178,.061],[-.178,-.016]],R=U=>W.map(([$,V])=>w(q+U*.025,$-z,V)),B=R(-1),I=R(1);for(let U=1;U<B.length;U++)m(B[U-1],I[U-1],B[U],5323305),m(I[U],I[U-1],B[U],6769974),U>1&&(m(B[0],B[U-1],B[U],5654063),m(I[0],I[U-1],I[U],8480330))}}let x=Mm({v:i,tri:m,grain:w=>{p=w}}),E={};for(let w of[...o].sort((v,g)=>s(v).localeCompare(s(g)))){let H=function(L,C,A,P,q){let W=A*.5,R=[[-P,-.003],[-P,q-.005],[-P*.65,q],[P*.65,q],[P,q-.005],[P,-.003]],B=R.map(([$,V])=>L?T(C+$,-W,V):T(-W,C+$,V)),I=R.map(([$,V])=>L?T(C+$,W,V):T(W,C+$,V)),U=L?[5850677,11963478,8875340,7689017,4732968]:[4732968,6900789,9466704,13609586,9598543];for(let $=0;$<5;$++)m(B[$],B[$+1],I[$],U[$]),m(I[$],B[$+1],I[$+1],U[$])},v=s(w),g=E[v]??={start:a.length/3,count:0};if(!g.count&&r&&v!=="gable"){v==="front"?x.porch():x.rear();let L=xo[v==="front"?0:1];y((C,A,P)=>i((L.x[0]+L.x[1])/2+L.side*C,(L.y[0]+L.y[1])/2+A,L.hinge[1]+L.side*P),L.x[1]-L.x[0],L.y[1]-L.y[0],{door:!0,sunk:v==="rear"?.035:0})}let b=w.geometry.boundingBox,S=b.getCenter(i()),M=b.getSize(i()),k=M.z>M.x,h=k?i(Math.sign(S.x-1.47),0,0):i(0,0,Math.sign(S.z+3.52)),_=i(0,1,0).cross(h),z=Math.max(M.x,M.z),T=(L,C,A)=>S.clone().addScaledVector(_,L).addScaledVector(h,A).setY(S.y+C);l(T(-.038,.005,.036),T(.022,.005,.036),.009,6705206),l(T(.018,.005,.036),T(.03,.028,.04),.01,11962696),H(!0,0,.94*M.y,.016*z,.026),H(!1,0,.91*z,.009*M.y,.02);for(let L of[-1,1])H(!0,L*.452*z,.94*M.y,.012*z,.022),H(!1,L*.462*M.y,.92*z,.008*M.y,.023);v==="rear"&&S.y<2.4&&S.x>3?S.x<4.666&&y((L,C,A)=>T(L-z*.5,C,A),2*z,M.y,{pair:!0}):y(T,z,M.y,{wall:v,underEave:!k&&S.y>2.4}),g.count=a.length/3-g.start}a.length&&(f("window_beads").userData.sashRanges=E)}var{sin:wo,cos:jn,PI:Bo,min:Gr,max:Ys,hypot:Lm}=Math,Cl=2*Bo,Dm=100,Bm=200,ux={wood:0,arris:1,end:2,iron:3,pane:4,turned:5,brass:6,dark:7,lamp:8,copper:9,sill:10},Oe=ux,Fl={front:{planks:[.212,.222,.236,.216,.206],straps:[.232,1.285],ledge:.062,light:{a:.546,y:1.056,w:.104,tall:0},hand:[.962,.8],ring:!0,pale:[.59,.388,.184],deep:[.328,.178,.068]},rear:{planks:[.214,.226,.22,.232,.208],straps:[.268,1.622],ledge:.066,light:{a:.55,y:1.332,w:.118,tall:.15},hand:[.968,.985],ring:!1,pale:[.455,.228,.094],deep:[.232,.098,.038]}},Wm=e=>[e.x[1]-e.x[0],e.y[1]-e.y[0]];function Nm(e,t){let[n,o]=Wm(t),r=(p,m,l)=>[t.x[0]+p,t.y[0]+m,t.hinge[1]+t.side*l],i=[],a=e.count;e.shift=p=>{let m=r(...p);return i.push(m),m};function c(p,m){let l=e.index.length,f=r(...p);m();let s=0;for(let u=l;u<e.index.length;u+=3){let[y,x,E]=[0,1,2].map(w=>i[e.index[u+w]-a].map((v,g)=>v-f[g]));s+=y[0]*(x[1]*E[2]-x[2]*E[1])+y[1]*(x[2]*E[0]-x[0]*E[2])+y[2]*(x[0]*E[1]-x[1]*E[0])}if(s<0)for(let u=l;u<e.index.length;u+=3){let y=e.index[u+1];e.index[u+1]=e.index[u+2],e.index[u+2]=y}}function d(p,[m,l],f,s,{r:u=.005,id:y=1,kind:x=Oe.wood,edges:E=[x,x],rows:w=4,dip:v=0,ends:g=!0}={}){let b=(f[0]+f[1])/2,S=(f[1]-f[0])/2,M=(m+l)/2,k=(D,L)=>v&&L>b?v*Ys(0,1-((D-M)/(.4*(l-m)))**2)**2:0,h=(D,L,C)=>{let A=L-k(D,L);return p==="y"?[L,D,C]:[D,A,C]},_=u>0,z=_?[[[f[0]+u,s[1]],[f[1]-u,s[1]],x],[[f[1]-u,s[1]],[f[1],s[1]-u],Oe.arris],[[f[1],s[1]-u],[f[1],s[0]+u],E[1]],[[f[1],s[0]+u],[f[1]-u,s[0]],Oe.arris],[[f[1]-u,s[0]],[f[0]+u,s[0]],x],[[f[0]+u,s[0]],[f[0],s[0]+u],Oe.arris],[[f[0],s[0]+u],[f[0],s[1]-u],E[0]],[[f[0],s[1]-u],[f[0]+u,s[1]],Oe.arris]]:[[[f[0],s[1]],[f[1],s[1]],x],[[f[1],s[1]],[f[1],s[0]],E[1]],[[f[1],s[0]],[f[0],s[0]],x],[[f[0],s[0]],[f[0],s[1]],E[0]]],T=([D,L])=>[Gr(f[1]-u,Ys(f[0]+u,D)),Gr(s[1]-u,Ys(s[0]+u,L))],H=_?[[m,m+u,1,0],[m+u,l-u,w],[l-u,l,1,1]]:[[m,l,w]];e.id=y,c(h(M,b,(s[0]+s[1])/2),()=>{for(let[D,L,C]of z)for(let[A,P,q,W]of H)e.net(q,1,(R,B)=>{let I=[D[0]+(L[0]-D[0])*R,D[1]+(L[1]-D[1])*R],U=A+(P-A)*B;(W===0&&B===0||W===1&&B===1)&&(I=T(I)),e.put(h(U,...I),U-M,I[0]-b,W===void 0?C:Oe.arris)});if(g)for(let D of[m,l])e.net(1,1,(L,C)=>e.put(h(D,f[0]+u+L*2*(S-u),s[0]+u+C*(s[1]-s[0]-2*u)),L*2*S,C*(s[1]-s[0]),Oe.end));if(g){let D=e.index.length;for(let L=D-6;L<D;L+=3){let C=e.index[L+1];e.index[L+1]=e.index[L+2],e.index[L+2]=C}}})}return{W:n,H:o,at:r,solid:c,stock:d}}function Am(e,t,n){let{a:o,y:r,w:i,tall:a}=e,c=i+n;if(!a)return Array.from({length:t+1},(m,l)=>[o+c*jn(l/t*Cl),r+c*wo(l/t*Cl)]);let d=Array.from({length:t-5},(m,l)=>[o+c*jn(l/(t-6)*Bo),r+.04+c*wo(l/(t-6)*Bo)]),p=r-a-n;return[...d,d.at(-1),[o-c,p],[o-c,p],[o+c,p],[o+c,p],d[0]]}function mx(e,t,n){let o=Fl[t.id],{W:r,H:i,solid:a,stock:c}=Nm(e,t),d=-nl,p=0;o.planks.forEach((x,E)=>{let w=E===o.planks.length-1,v=w?r:p+x,g=.0011*wo(E*2.4+1);c("y",[.004,i],[p,v],[d-g,g],{r:n?.0058:0,id:E+1,edges:[E?Oe.dark:Oe.wood,w?Oe.wood:Oe.dark],rows:4}),p=v});for(let[x,E]of o.straps.entries()){c("a",[.046,r-.046],[E-o.ledge,E+o.ledge],[d-.03,d+.001],{r:n?.009:0,id:8+x,rows:4});let w=[[0,.01806],[.012,.02494],[.04,.02451],[.08,.02107],[.128,.01591],[.162,.01075],[.172,.00903],[.18,.01161],[.1888,.01935],[.1984,.02451],[.2088,.02236],[.2192,.01419],[.2288,.005332],[.2336,688e-6]],v=n?w:w.filter((g,b)=>[0,1,4,6,9,11,13].includes(b));if(e.id=20+x,a([.11,E,-.002],()=>{for(let g=0;g<(n?4:1);g++)e.net(v.length-1,1,(b,S,M,k)=>{let[h,_]=v[k],z=Gr(.0042,_*.45),T=.0062-.0016*h/.23,H=n?[[-_,-.002],[-_+z,T],[0,T+(h>.176?.0036:.0012)],[_-z,T],[_,-.002]][g+M]:[M?_:-_,.005];e.put([h,E+H[0],H[1]],h,H[0],Oe.iron)})}),a([0,E,0],()=>e.turned([0,E,0],[0,1,0],n?[[-.071,0],[-.065,.0105],[-.057,.007],[-.055,.0128],[-.019,.0128],[-.019,.0116],[.019,.0116],[.019,.0128],[.055,.0128],[.057,.007],[.065,.0105],[.071,0]]:[[-.066,0],[-.066,.012],[.066,.012],[.066,0]],Oe.iron,n?8:5)),n)for(let g of[.046,.118])a([g,E,.004],()=>e.turned([g,E,.004],[0,0,1],[[0,.0088],[.0048,.007],[.007,0]],Oe.iron,7));if(n)for(let g=0;g<5;g++){let b=.105+g*(r-.21)/4;a([b,E,d-.029],()=>e.turned([b,E,d-.029],[0,0,-1],[[0,.008],[.0046,0]],Oe.iron,6))}}let{light:m}=o,l=n?m.tall?30:28:14;for(let[x,E]of[[.001,1],[d-.001,-1]]){e.id=30+E;let w=n?[[0,0],[0,.0175],[.005,.0228],[.0115,.0232],[.0185,.0155],[.026,.0133],[.0315,0]]:[[0,0],[.004,.022],[.022,.02],[.0315,0]],v=0,g=w.map(([k])=>Am(m,l,k));a([m.a,m.y,x],()=>e.net(w.length-1,g[0].length-1,(k,h,_,z)=>{_||(v=z?v+Lm(w[z][0]-w[z-1][0],w[z][1]-w[z-1][1]):0),e.put([...g[z][_],x+E*w[z][1]],k*(m.tall?1.05:.75),v,Oe.turned)}));let b=Am(m,l,.001),S=x+E*.003;a([m.a,m.y,x-E*.02],()=>{let k=e.put([m.a,m.y,S],0,0,Oe.pane),h=b.map(([_,z])=>e.put([_,z,S],_-m.a,z-m.y,Oe.pane));for(let _=1;_<h.length;_++)e.index.push(k,h[_-1],h[_])});let M=(k,h,_)=>c(k,h,[_-.0055,_+.0055],E>0?[S-.002,S+.0105]:[S-.0105,S+.002],{r:n?.003:0,id:40,kind:Oe.turned,rows:1,ends:!1});m.tall?(M("y",[m.y-m.tall,m.y+.04+m.w],m.a),M("a",[m.a-m.w,m.a+m.w],m.y+.012)):(M("y",[m.y-m.w,m.y+m.w],m.a),M("a",[m.a-m.w,m.a+m.w],m.y))}let[f,s]=o.hand;for(let[x,E]of[[.001,1],[d-.001,-1]]){e.id=50;let w=(v,g)=>1+(g<.45?(o.ring?.115:.05)*jn((o.ring?4:6)*v):0);if(a([f,s,x],()=>e.turned([f,s,x],[0,0,E],n?[[0,.046],[.0034,.046],[.0062,.041],[.008,.029],[.0145,.0212],[.0205,.0195]]:[[0,.046],[.006,.04],[.0205,.019]],Oe.iron,n?20:8,w)),n){let v=s-.118;a([f,v,x],()=>e.turned([f,v,x],[0,0,E],[[0,.026],[.0028,.025],[.004,.021],[.0044,0]],Oe.iron,18,g=>1/Lm(jn(g)/.62,wo(g)/1.25)*1)),a([f,v,x],()=>e.turned([f,v+.006,x+E*.0046],[0,0,E],[[0,.0058],[2e-4,0]],Oe.dark,10)),a([f,v,x],()=>e.net(1,1,(g,b)=>e.put([f+(g-.5)*(.004+.004*(1-b)),v-.013+b*.018,x+E*.0048],0,0,Oe.dark)))}if(e.id=50+Dm,a([f,s,x+E*.019],()=>e.turned([f,s,x+E*.019],[0,0,E],n?[[0,.0165],[.006,.0165],[.0085,.0145],[.0165,.0162],[.0245,.013],[.028,0]]:[[0,.016],[.026,.012],[.028,0]],Oe.iron,n?12:6)),o.ring){let g=n?20:10,b=Array.from({length:g+1},(S,M)=>{let k=M/g*Cl+Bo/2;return[f+.046*jn(k),s-.046+.006+.046*wo(k),x+E*(.03-.012*(1-wo(k)))]});a([f,s-.046,x+E*.03],()=>e.cord(b,S=>.0056+.0026*wo(Bo*S)**4,Oe.iron,n?6:4,null,[0,0,1]))}else{let v=n?15:6,g=Array.from({length:v+1},(b,S)=>{let M=S/v,k=Ys(0,M-.8)/.2;return[f-.15*Gr(M/.8,1)-.013*wo(k*Bo*.9),s+.01*wo(M*Bo)-.005*M-.016*(1-jn(k*Bo*.9)),x+E*(.034+.01*wo(Gr(1,M*2.2)*Bo/2))]});a([f-.07,s,x+E*.04],()=>e.cord(g,b=>b<.001||b>.999?4e-4:.0118-.0052*b+.0022*wo(Bo*Gr(1,b/.8))**2,Oe.iron,n?8:5,b=>1+.16*jn(2*b),[0,0,1]))}}let u=d-.003,y=s+.064;if(c("a",[r-.315,r-.031],[y-.0085,y+.0085],[u-.0085,u],{r:n?.0022:0,id:60+Bm,kind:Oe.iron,rows:2}),e.id=61,n){a([r-.315,y,d],()=>e.turned([r-.305,y,d],[0,0,-1],[[0,.017],[.0125,.017],[.0155,.013],[.0165,0]],Oe.iron,12));let x=r-.165;a([x,y+.012,d-.008],()=>e.cord([[x,y-.024,d+.002],[x,y-.024,d-.012],[x,y-.016,d-.0185],[x,y+.032,d-.0185],[x,y+.04,d-.012],[x,y+.04,d+.002]],.0048,Oe.iron,6,null,[1,0,0]))}}function dx(e,t,n){let o=Fl[t.id],{W:r,solid:i,stock:a}=Nm(e,t),c=-nl,d=o.hand[1]+.064;a("a",[-.055,r+.055],[-.052,-.0015],[-.118,t.side>0?.03:.034],{r:n?.008:.004,id:70,kind:Oe.sill,rows:n?16:6,dip:n?.0085:.006}),n&&(e.id=71,a("y",[d-.038,d+.034],[r-.0275,r-.024],[c-.036,c-.004],{r:.001,id:71,kind:Oe.iron,rows:1}),a("y",[d-.02,d-.009],[r-.04,r-.026],[c-.03,c-.003],{r:.002,id:71,kind:Oe.iron,rows:1}),i([r-.038,d,c-.016],()=>e.cord([[r-.036,d-.014,c-.016],[r-.043,d-.008,c-.016],[r-.046,d+.006,c-.016]],m=>.0045-.0015*m,Oe.iron,5,null,[0,0,1])));let p=la[t.id];e.shift=m=>m,ff(e,p,t.side,n)}function Pm(e,t,n){let o=us();t(o,e,!0);let r=o.index.length;t(o,e,!1);let i=o.geometry(),a=i.index.array,c=new be(a.slice(0,r),1),d=new be(a.slice(r),1);return i.setIndex(c),i.computeBoundingBox(),i.computeBoundingSphere(),{geometry:i,lod:{near:c,far:null,on:"near",fine:[{error:n,index:d}]}}}var px=e=>Pm(e,mx,.006),hx=e=>Pm(e,dx,.006),vx=`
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
${uf}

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

`;function Hm(e,t,n,o,r=null,i={}){let a=Fl[e.id],[c,d]=Wm(e),p=la[e.id],m=(y,x,E,w)=>({value:new tt(y,x,E,w)}),l=new so({name:n?"door "+e.id+" still":e.paint}),f={uDoorAt:m(e.x[0],e.y[0],e.hinge[1],e.side),uDoorSize:{value:new ze(c,d)},uDoorLight:m(a.light.a,a.light.y,a.light.w,a.light.tall),uDoorHand:m(...a.hand,a.ring?1:0,a.ledge),uDoorStraps:{value:new ze(...a.straps)},uDoorPale:{value:new X(...a.pale)},uDoorDeep:{value:new X(...a.deep)},uDoorLamp:{value:new X(p.x,p.y,p.z)},uDoorMoves:o,uDoorHome:{value:new ke},uWindowSky:{value:null},uSkyShift:{value:0},uSkyNear:{value:0},...i};l.onBeforeCompile=y=>{r&&(r.updateWorldMatrix(!0,!1),f.uDoorHome.value.copy(r.matrixWorld).invert()),Object.assign(y.uniforms,f,{uWoodTile:nt}),y.vertexShader=`attribute vec3 made; attribute float own; uniform vec4 uDoorAt; uniform vec2 uDoorSize; uniform vec4 uDoorHand; uniform vec3 uDoorMoves; varying vec4 vDoor; varying vec3 vDoorP, vDoorN, vDoorEye, vDoorWorld;
vec3 drTurn(vec3 v,float a){ float s=sin(a),c=cos(a); return vec3(c*v.x-s*v.y,s*v.x+c*v.y,v.z); }
`+y.vertexShader.replace("#include <beginnormal_vertex>",`#include <beginnormal_vertex>
      float drPart=own<50.?0.:own<${Dm}.?0.:own<${Bm}.?1.:2.;
      float drAngle=drPart<.5?0.:drPart<1.5?uDoorMoves.y*(uDoorHand.z>.5?-.95:.50):uDoorMoves.y*.20;
      if(drPart>.5)objectNormal=drTurn(objectNormal,drAngle);`).replace("#include <begin_vertex>",`#include <begin_vertex>
      vDoorP=vec3(position.xy-uDoorAt.xy,(position.z-uDoorAt.z)*uDoorAt.w);
      if(drPart>.5){ vec2 c=uDoorAt.xy+(drPart<1.5?uDoorHand.xy:vec2(uDoorSize.x-.305,uDoorHand.y+.064)); transformed=vec3(c,0.)+drTurn(transformed-vec3(c,0.),drAngle); }
      vDoor=vec4(made,own-drPart*100.); vDoorN=objectNormal;
      vDoorWorld=(modelMatrix*vec4(transformed,1.)).xyz; vDoorEye=(cameraPosition-vDoorWorld)*mat3(modelMatrix);`),y.fragmentShader=gr+At+vs+vx+y.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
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
      #include <opaque_fragment>`)},l.customProgramCacheKey=()=>u()+"-doors",zr(l,.744,"(1.-smoothstep(.45,.95,uDoorMoves.x))","(uDoorHome*vec4(vDoorWorld,1.))"),l}function Om(e,t,n,o,r){let i={value:new X},a=px(t),c=hx(t);e.geometry.dispose(),e.geometry=a.geometry,e.material=Hm(t,n,!1,i,o,r);let d=new He(c.geometry,Hm(t,n,!0,i,o,r));d.name="IQ_door_"+t.id;for(let[p,m]of[[e,a.lod],[d,c.lod]])Object.assign(p.userData,{lod:m,houseWarp:!0,keepPainted:!0,basic:p.material,doorMoves:i.value,doorHardware:p!==e}),p.receiveShadow=!0;return e.userData.beside=d,o.add(d),[e,d]}function Ea(e){let t=Object.entries(e.attributes),n=e.attributes.position?.count||0;if(e.index||n<6||e.groups.length||Object.keys(e.morphAttributes).length||t.some(([,p])=>p.isInterleavedBufferAttribute||p.isInstancedBufferAttribute||p.isGLBufferAttribute||!p.array||p.count!==n))return e;let o=t.map(([,p])=>({bytes:new Uint8Array(p.array.buffer,p.array.byteOffset,p.array.byteLength),size:p.itemSize*p.array.BYTES_PER_ELEMENT})),r=new Int32Array(2**Math.ceil(Math.log2(n*2))).fill(-1),i=r.length-1,a=new(n>65535?Uint32Array:Uint16Array)(n),c=[],d=(p,m)=>{for(let{bytes:l,size:f}of o)for(let s=0,u=p*f,y=m*f;s<f;s++)if(l[u+s]!==l[y+s])return!1;return!0};for(let p=0;p<n;p++){let m=2166136261;for(let{bytes:f,size:s}of o)for(let u=p*s,y=u+s;u<y;u++)m=Math.imul(m^f[u],16777619);let l=(m^m>>>15)&i;for(;r[l]>=0&&!d(p,c[r[l]]);)l=l+1&i;r[l]<0&&(r[l]=c.length,c.push(p)),a[p]=r[l]}if(c.length>n*.9)return e;for(let[p,m]of t){let l=new m.array.constructor(c.length*m.itemSize);c.forEach((f,s)=>l.set(m.array.subarray(f*m.itemSize,(f+1)*m.itemSize),s*m.itemSize)),e.setAttribute(p,new be(l,m.itemSize,m.normalized))}return e.setIndex(new be(a,1)),e}function Il(e,t){let n=new je;for(let[o,r]of Object.entries(e.attributes)){let i=r.itemSize,a=new r.array.constructor(t.length*3*i);t.forEach((c,d)=>a.set(r.array.subarray(c*i,(c+3)*i),d*3*i)),n.setAttribute(o,new be(a,i,r.normalized))}return n}function Cm(e,t,n,o){let r=new He(t,n);r.name=o,r.castShadow=e.castShadow,r.receiveShadow=e.receiveShadow,r.userData={...e.userData},r.position.copy(e.position),r.quaternion.copy(e.quaternion),r.scale.copy(e.scale),e.parent.add(r)}function Fm({planks:e,house:t,slab:n,light:o,rear:r}){e.updateWorldMatrix(!0,!1);let i=t.matrixWorld.clone().invert().multiply(e.matrixWorld),a=new X;c(),r&&d(),Ea(e.geometry);function c(){let p=e.geometry.index?e.geometry.toNonIndexed():e.geometry.clone(),m=p.attributes.position,l=[],f=-1e9,s=1e9;for(let E=0;E<m.count;E+=3){if([0,1,2].every(g=>(a.fromBufferAttribute(m,E+g).applyMatrix4(i),pl.old(a.x,a.y,a.z))))continue;let w=0,v=0;for(let g=0;g<3;g++)a.fromBufferAttribute(m,E+g).applyMatrix4(i),w+=a.x/3,v+=a.z/3;if(!(w>1.3&&w<3.16&&v>.62&&v<1.56)){l.push(E);continue}for(let g=0;g<3;g++)a.fromBufferAttribute(m,E+g).applyMatrix4(e.matrixWorld),f=Math.max(f,a.y),s=Math.min(s,a.y)}if(f<=-1e8)return;e.geometry.dispose(),e.geometry=Il(p,l),s-=.23;let u=f-s,y=nm(n.w,u,n.d);y.applyMatrix4(new ke().makeBasis(n.x,new X(0,1,0),n.z).setPosition(n.at.x,s+u/2,n.at.z)),y.applyMatrix4(e.matrixWorld.clone().invert());let x=e.material.clone();o(x),rm(x),Cm(e,y,x,"IQ_door_step_stone")}function d(){let p=e.geometry.index?e.geometry.toNonIndexed():e.geometry,m=p.attributes.position,l=[],f=[];for(let x=0;x<m.count;x+=3){let E=0,w=0,v=0,g=1e9;for(let S=0;S<3;S++)a.fromBufferAttribute(m,x+S).applyMatrix4(i),E+=a.x/3,w+=a.y/3,v+=a.z/3,g=Math.min(g,a.y);(E>r.x[0]-.08&&E<r.x[1]+.08&&v>r.hinge[1]-.105&&v<r.hinge[1]+.035&&g>r.y[0]-.025&&w>r.y[0]+.01?f:l).push(x)}if(!f.length)return;let s=Il(p,l),u=Il(p,f);for(let x of[s,u])x.computeBoundingSphere(),x.computeBoundingBox();p!==e.geometry&&p.dispose(),e.geometry.dispose(),e.geometry=s;let y=e.material.clone();y.onBeforeCompile=e.material.onBeforeCompile,y.customProgramCacheKey=e.material.customProgramCacheKey,y.color.multiply(new jt(...r.tint)),y.name=e.material.name+"_frame",Cm(e,u,y,"IQ_rear_door_frame"),Ea(u)}}function Im(e,t){let n=e.index,o=e.attributes.position;if(!n)return 0;let r=new Map,i=[],a=new Int32Array(o.count);for(let v=0;v<o.count;v++){let g=[o.getX(v),o.getY(v),o.getZ(v)],b=g.map(S=>Math.round(S*1e4)).join();r.has(b)||(r.set(b,i.length),i.push(g)),a[v]=r.get(b)}let c=i.length,d=(v,g)=>v<g?v*c+g:g*c+v,p=new Map;for(let v=0;v<n.count;v+=3)for(let g=0;g<3;g++){let b=a[n.getX(v+g)],S=a[n.getX(v+(g+1)%3)];b!==S&&p.set(d(b,S),(p.get(d(b,S))||0)+1)}let m=[...p].filter(([,v])=>v===1).map(([v])=>[Math.floor(v/c),v%c]),l=[...new Set(m.flat())],f=new Map;for(let[v,g]of m){let b=i[v],S=i[g].map((h,_)=>h-b[_]),M=Math.hypot(...S);if(M<2*.004)continue;let k=[];for(let h of l){let _=[i[h][0]-b[0],i[h][1]-b[1],i[h][2]-b[2]],z=(_[0]*S[0]+_[1]*S[1]+_[2]*S[2])/M/M;z*M<.004||(1-z)*M<.004||Math.hypot(_[0]-z*S[0],_[1]-z*S[1],_[2]-z*S[2])<.001&&k.push(h)}k.length&&f.set(d(v,g),k)}if(!f.size)return 0;let s=[],u=[...a],y=[],x=v=>i[u[v]],E=v=>{for(let g=0;g<3;g++){let b=v[g],S=v[(g+1)%3],M=v[(g+2)%3],k=x(b),h=x(S),_=f.get(d(u[b],u[S]))||f.get(v.cut?.[g]);if(!_)continue;let z=h.map((R,B)=>R-k[B]),T=z[0]**2+z[1]**2+z[2]**2,H=R=>((i[R][0]-k[0])*z[0]+(i[R][1]-k[1])*z[1]+(i[R][2]-k[2])*z[2])/T,D=_.map(R=>[H(R),R]).filter(([R])=>R>1e-4&&R<1-1e-4).sort((R,B)=>R[0]-B[0]);if(!D.length)continue;let[L,C]=D[D.length>>1],A=o.count+s.length,P=v.cut?.[g]??d(u[b],u[S]);s.push([b,S,L]),u.push(C);let q=[b,A,M],W=[A,S,M];q.cut=[P,void 0,v.cut?.[(g+2)%3]],W.cut=[P,v.cut?.[(g+1)%3],void 0],E(q),E(W);return}y.push(v[0],v[1],v[2])};for(let v=0;v<n.count;v+=3)E([n.getX(v),n.getX(v+1),n.getX(v+2)]);let w=o.count+s.length;for(let[v,g]of Object.entries(e.attributes)){let b=g.itemSize,S=new t(new g.array.constructor(w*b),b,g.normalized);for(let M=0;M<o.count;M++)for(let k=0;k<b;k++)S.setComponent(M,k,g.getComponent(M,k));s.forEach(([M,k,h],_)=>{let z=o.count+_;for(let T=0;T<b;T++)S.setComponent(z,T,v==="position"?i[u[z]][T]:S.getComponent(M,T)*(1-h)+S.getComponent(k,T)*h)}),e.setAttribute(v,S)}return e.setIndex(new t(new(w>65535?Uint32Array:Uint16Array)(y),1)),s.length}function qm(e){let t=e.index,n=e.attributes.position;if(!t)return 0;let o=new Map,r=Int32Array.from({length:n.count},(m,l)=>l),i=m=>{for(;r[m]!==m;)m=r[m]=r[r[m]];return m};for(let m=0;m<n.count;m++){let l=[n.getX(m),n.getY(m),n.getZ(m)].map(f=>Math.round(f*1e3)).join();o.has(l)?r[i(m)]=i(o.get(l)):o.set(l,m)}for(let m=0;m<t.count;m+=3){let l=i(t.getX(m));r[i(t.getX(m+1))]=l,r[i(t.getX(m+2))]=l}let a=new Map;for(let m=0;m<t.count;m+=3){let l=i(t.getX(m)),f=a.get(l)||a.set(l,{n:0,lo:[1e9,1e9,1e9],hi:[-1e9,-1e9,-1e9]}).get(l);f.n++;for(let s=0;s<3;s++){let u=t.getX(m+s);[n.getX(u),n.getY(u),n.getZ(u)].forEach((y,x)=>{f.lo[x]=Math.min(f.lo[x],y),f.hi[x]=Math.max(f.hi[x],y)})}}let c=m=>{let l=a.get(m),[f,s,u]=l.hi.map((y,x)=>y-l.lo[x]);return l.n<=24&&f<.4&&u<.4&&f>.1&&u>.1&&s>4},d=[];for(let m=0;m<t.count;m+=3)c(i(t.getX(m)))||d.push(t.getX(m),t.getX(m+1),t.getX(m+2));let p=(t.count-d.length)/3;return p&&e.setIndex(new t.constructor(new t.array.constructor(d),1)),p}var Gm={waterLevel:.02,polygon:[[-7.987894694399442,-22.549935341269553],[-7.9771248615490435,-22.70002537855673],[-7.956132778892359,-22.841797932956577],[-7.9154523742137695,-22.997999377431473],[-7.867172068752532,-23.131831141397704],[-7.828849046631001,-23.2164294842829],[-7.75160247476648,-23.35458339250706],[-7.641948295944461,-23.51343848504676],[-7.514208167223112,-23.64982440836896],[-7.336780399498208,-23.79168626844341],[-7.107035874805265,-23.949429633356683],[-7.078409245022858,-23.94180337429376],[-6.99611732992006,-23.680307416175722],[-6.972159842021256,-23.593489317509714],[-6.940715121485183,-23.44358450252468],[-6.92589407647665,-23.26455149443727],[-6.929736836264584,-23.168526754231056],[-6.942886506066648,-23.032273676371776],[-6.973367385879903,-22.868357359752338],[-7.001719549127445,-22.77114103295838],[-7.043137963754038,-22.65590984496234],[-7.0871245666938485,-22.557976906402487],[-7.173073877334716,-22.406881644748765],[-7.240863331073182,-22.306325083134613],[-7.3325329328049635,-22.195155241179748],[-7.388805444456387,-22.138347527698798],[-7.519572131189774,-22.02806122001669],[-7.8229065805350695,-21.796120778863962],[-7.845394800355291,-21.80435338801289],[-7.94134316677993,-22.177827766216243],[-7.9742718719461765,-22.335138472207138],[-7.987497899897865,-22.462030493944205]],center:[-7.456798273348511,-22.890403912711033]};var ql={center:[-1.7501424551010132,3.8930039405822754,-4.386573791503906],lit_srgb:[231,212,193],shade_srgb:[65,69,61],source_median_srgb:[241,236,227],changed_foot_faces:[0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31,32,33,34,35,36,37,38,39,40,41,42,43,44,45,46,47,48,49,50,51,52,53,54,55,56,57,58,59,60,61,62,63,64,65,66,67,68,69,70,71,72,73,74,75,76,77,78,79,80,81,82,83,84,85,86,87,88,89,90,91,92,93,94,95,96,97,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,114,115,116,117,118,119,120,121,122,123,124,125,126,127,128,129,130,131,132,133,134,135,136,137,138,139,140,141,142,143,144,145,146,147,148,149,150,151,152,153,154,155,156,157,158,159,160,161,162,163,164,165,166,167,168,169,2908,2909,2910,2911,2912,2913,2914,2915,2916,2917,2918,2919,2920,2921,2922,2923,2924,2925,2926,2927,2928,2929,2930,2931,2932,2933,2934,2935,2936,2937,2938,2939,2940,4063,4067,4068,4072,4073,4077,4223,4224,4225,4226,4227,4229,4230,4231,4234,4235,4236,4414,4415,19439,19440,19441],weathered_corners:[-4.984452296074341,-.7439188854702072,7.915547703925659,7.7821],texture_source:"reference/textures/facade/whole-house-oil-v171.png",rear_shade_srgb:[124,119,103],front_lit_srgb:[222,190,165],side_texture_strength:.22};var Qs={materials:{WEB_HM_home_window_4:{reflection:.94,blur:1},WEB_HM_home_window_18:{reflection:1.02,blur:.92},WEB_HM_home_window_19:{reflection:.52,blur:1.25,interior:0},WEB_HM_home_window_20:{reflection:1.05,blur:.8,interior:0,frontDaylight:1,frontGlazing:1,sideCurtains:0},WEB_HM_home_window_21:{reflection:1.05,blur:.8,interior:0,frontDaylight:1,frontGlazing:1,sideCurtains:0},WEB_HM_home_window_22:{reflection:1.05,blur:.8,interior:0,roomVariation:.045,blindOpening:0,frontDaylight:1,frontGlazing:1,sideCurtains:0},WEB_HM_home_window_23:{reflection:1.05,blur:.8,interior:0,roomVariation:.045,blindOpening:0,frontDaylight:1,frontGlazing:1,sideCurtains:0},WEB_HM_home_window_24:{reflection:1.05,blur:1,frontGlazing:1,frontDaylight:0,interior:0,blindOpening:0,sideCurtains:0,roomVariation:0,lift:.6},WEB_HM_home_window_25:{reflection:.84,blur:1.45},WEB_HM_home_window_32:{reflection:1.05,blur:.8,interior:0,roomVariation:.045,blindOpening:0,frontDaylight:1,frontGlazing:1,sideCurtains:0},WEB_HM_home_window_33:{reflection:1.05,blur:.8,interior:0,roomVariation:.045,blindOpening:0,frontDaylight:1,frontGlazing:1,sideCurtains:0},WEB_HM_home_window_34:{reflection:1.05,blur:.8,interior:0,roomVariation:.045,blindOpening:0,frontDaylight:1,frontGlazing:1,sideCurtains:0},WEB_HM_home_window_35:{reflection:1.05,blur:.8,interior:.94,roomVariation:-.025,blindOpening:0,frontDaylight:1,frontGlazing:1,sideCurtains:1},WEB_HM_home_window_36:{reflection:1.05,blur:.8,interior:.94,roomVariation:.045,blindOpening:0,frontDaylight:1,frontGlazing:1,sideCurtains:1}},views:{original:{label:"Front upper left \u2014 closed curtains",eye:[1.3976149559020996,5.089506149291992,2.7602779865264893],target:[-.7384145855903625,5.089506149291992,.9640572667121887],fov:50},gathered:{label:"Front upper middle \u2014 closed curtains",eye:[4.105578891932964,5.188506126403809,-.45997825264930725],target:[1.969549410045147,5.188506126403809,-2.256199389696121],fov:50},closed:{label:"Front upper right \u2014 closed curtains",eye:[6.437035083770752,5.152506351470947,-3.2324986457824707],target:[4.3010053634643555,5.152506351470947,-5.028719902038574],fov:50},cafe:{label:"Front lower left \u2014 parted curtains",eye:[1.4343006610870361,3.1015024185180664,2.7166526317596436],target:[-.7017291188240051,3.1015024185180664,.9204317927360535],fov:50},swept:{label:"Front lower right \u2014 parted curtains",eye:[6.428346157073975,3.058502435684204,-3.2221665382385254],target:[4.292316436767578,3.058502435684204,-5.018387317657471],fov:50},roller:{label:"Rear upper left \u2014 roller",eye:[-8.710698127746582,5.148006439208984,-7.430671691894531],target:[-6.3545379638671875,5.148006439208984,-5.449339389801025],fov:50},roman:{label:"Rear upper right \u2014 roman",eye:[-5.94320011138916,5.148006439208984,-10.721724510192871],target:[-3.587040424346924,5.148006439208984,-8.740392684936523],fov:50},privacy:{label:"Small side window \u2014 privacy",eye:[-5.303554058074951,5.439507007598877,3.4764301776885986],target:[-4.0807085037231445,5.439507007598877,2.022246837615967],fov:50},attic:{label:"Attic window \u2014 centered",eye:[4.003900057220459,7.463011093139649,-11.229307524108886],target:[2.372250324630737,7.463011093139649,-9.288982740783691],fov:50}}};var Kn={points:[[-5.089419841766357,-7.194624722003937],[-5.43648081715508,-7.290950428933904],[-5.748990816535627,-7.428363466648519],[-6.038466831910721,-7.593168058219567],[-6.316425855283091,-7.771668426718831],[-6.558851281868285,-8.02407998877454],[-6.7608025342595734,-8.366365001993307],[-6.978364302466784,-8.68938999367238],[-7.22227557895765,-8.97978026500778]],width:.48,door_shift_local_x:-.7634999960743412,moved_vertices:1336};var re={about:"The Blender names the viewer depends on, by the role each plays. main.js reads them as M.* and carries no name of its own; tests/world-manifest.test.mjs checks every entry against web/island_world.glb, so a rename in Blender fails a test instead of the look.",nodes:{island:"WEB_island",meadow:"WEB_meadow",meadowTable:"WEB_meadow_table",house:"WEB_HM_home",tree:"WEB_HM_tree_og",water:"WEB_water"},materials:{housePaintRetint:"WEB_HM_home_paint_8",houseRearDoor:"WEB_HM_home_paint_9",houseRoofBoards:"WEB_HM_home_paint_0",houseRoofEdgeTrim:"WEB_HM_home_paint_39",houseEavesFront:"WEB_HM_home_paint_26",houseSillFlowers:"WEB_HM_home_garden_37",doorStep:"WEB_HM_home_garden_27",chimneyFlue:"WEB_HM_home_paint_17",pier:"WEB_HM_shore_paint_1",boat:"WEB_HM_shore_paint_0",rope:"WEB_HM_shore_paint_2",ground:"WEB_island_mat",roofPaint1:"WEB_HM_home_paint_1",roofPaint2:"WEB_HM_home_paint_2"},pictures:{oak:"aged-oak",timber:"oil_EaveTimber"},prefixes:{housePart:"WEB_HM_home_",houseWindow:"WEB_HM_home_window_",housePlaster:"WEB_HM_home_plaster_",houseGarden:"WEB_HM_home_garden_",houseFlashing:"WEB_HM_home_flashing_",houseChimney:"WEB_HM_home_chimney_"},substrings:{house:"home",bench:"HM_bench",clothes:"clothes",bark:"IllustratedBark",leaf:"IllustratedLeaf",oil:"_Oil",petal:"petal"},optional:{about:"roles a world file may lack, the viewer handling both: the shipped crown's leaf cards leave the core with blender/scripts/remove_old_crown.py (V288; the grown tree's atlas is then web/tree-leaf-atlas.*)",substrings:["leaf"]}};var Zs=new URLSearchParams(location.search).has("embed")&&window.parent!==window,Um=[],Vm=e=>{Um.push(e)},$m=!1,jm=()=>{$m=!0},yt=e=>{for(let t of Um)t(e);Zs&&!$m&&window.parent.postMessage({isola:"v1",...e},location.origin)},Sx={opening:!1};function Km(e,t,n){return new Promise(o=>{let r=null,i=!1,a=()=>{clearTimeout(c),removeEventListener("message",d),o(r)},c=setTimeout(()=>{i||a()},2500);function d(p){p.origin!==location.origin||!p.data||(p.data.isola==="ack"?(i=!0,Sx.opening=!!p.data.opening):p.data.isola==="go"&&(p.data.world instanceof Blob&&(r=p.data.world),a()))}addEventListener("message",d),yt({type:"hello",glb:e,build:t,bytes:n})})}var Ul="isola-back",_x=10*6e4,Xm=()=>{try{return globalThis.sessionStorage}catch{return null}},Gl=e=>Math.round(e*1e4)/1e4,Js=(e,t)=>Array.isArray(e)&&e.length===t&&e.every(Number.isFinite);function Ym(e,t=Xm(),n=Date.now()){if(!Js(e?.eye,3)||!Js([e.yaw,e.pitch],2))return!1;try{return t.setItem(Ul,JSON.stringify({...e,eye:e.eye.map(Gl),yaw:Gl(e.yaw),pitch:Gl(e.pitch),t:n})),!0}catch{return!1}}function Qm(e=Xm(),t=Date.now()){let n=null;try{n=JSON.parse(e.getItem(Ul)),e.removeItem(Ul)}catch{return null}return n&&Js(n.eye,3)&&Js([n.yaw,n.pitch],2)&&t-n.t>=0&&t-n.t<_x?{eye:n.eye,yaw:n.yaw,pitch:n.pitch,hour:Number.isFinite(n.hour)?n.hour:0,inside:!!n.inside,bench:!!n.bench}:null}function Zm({camera:e,fly:t,free:n}){let o=null;return{step(){if(!n())return;let r=e.position;o||={eye:[0,0,0]},o.eye[0]=r.x,o.eye[1]=r.y,o.eye[2]=r.z,o.yaw=t.yaw,o.pitch=t.pitch,o.inside=!!globalThis.HOUSE_WALK?.within},get last(){return o}}}async function Jm(e,{lookat:t,house:n,hours:o,stall:r=60,second:i=1e3}){let a=!1,c,d,p=async()=>{if(e.inside&&(await n.load(),a||n.state!=="ready"))return!1;let[l,f,s]=e.eye,u=Math.cos(e.pitch);if(t(l,f,s,l-Math.sin(e.yaw)*u,f+Math.sin(e.pitch),s-Math.cos(e.yaw)*u),e.hour){let y=await o();if(a)return!0;y?.set(e.hour)}return!0},m=new Promise(l=>{c=Es(r,()=>l(!1),i);let f=-1;d=setInterval(()=>{n.progress!==f&&(f=n.progress,c.heard())},i/4)});try{return await Promise.race([p(),m])}catch(l){return console.warn("not back where one was",l),!1}finally{a=!0,clearInterval(d),c.end()}}function ed(e){let t=e.geometry,{position:n,uv:o}=t.attributes;if(o?.count!==288||n.count!==o.count)return null;let r=Array.from({length:32},()=>new X),i=new Uint8Array(32),a=new X,c=new be(new Float32Array(o.count*3),3);for(let u=0;u<o.count;u++){let y=Math.round(31*o.getX(u));if(y<0||y>31)return null;o.getY(u)<.99&&(r[y].add(a.fromBufferAttribute(n,u).applyMatrix4(e.matrixWorld)),i[y]++)}if(i.some(u=>u!==8))return null;let d=new X(.006,0,.06),p=new Float32Array(32),m=new X,l=0,f=0,s=0;for(let u=0;u<r.length;u++){let y=Math.max(0,(u-2)/29),x=4*y*(1-y);r[u].multiplyScalar(1/i[u]).addScaledVector(d,ao.smoothstep(y,.9,1)),u&&(a.subVectors(r[u],r[u-1]),p[u]=p[u-1]+a.length(),a.normalize(),m.addScaledVector(a,y-f),l+=a.y*(x-s)),f=y,s=x}if(Math.abs(l)<.01)return null;for(let u=0;u<o.count;u++){let y=Math.round(31*o.getX(u));c.setXYZ(u,Math.max(0,(y-2)/29),p[y],o.getY(u))}return t.setAttribute("cord",c),{eye:r[2],sag:m.divideScalar(l),tie:d}}var td=`
  vLay=cord;
  float t=cord.x;
  vec3 shift=cross(spin,uEye-uBoatC)+vec3(0.,uBoatHeave,0.);
  if(t==0.) rB+=cross(spin,rB)+vec3(0.,uBoatHeave,0.);
  else {
    rB+=shift*(1.-t)+uTie*smoothstep(.9,1.,t);
    rB.y+=4.*t*(1.-t)*dot(uSag,shift);
  }
`,od=`
  {
    float lay=vLay.y*30.-3.*vLay.z, k=fwidth(lay), st=abs(fract(lay)-.5)*2., w=max(.03,1.2*k), far_=smoothstep(.22,.60,k);
    float wrap=1.-smoothstep(.018,.048,min(vLay.x,1.-vLay.x)), fine=1.-smoothstep(.09,.4,fwidth(vLay.y)*88.);
    float yarn=.5+.25*sin(vLay.y*611.+vLay.z*37.)+.25*sin(vLay.y*283.-vLay.z*61.);
    vec3 cord_=mix(vec3(.215,.132,.064),vec3(.370,.250,.135),.8*smoothstep(.52-w,.52+w,st+.10*(yarn-.5)))*(.90+.20*mix(.5,yarn,fine));
    cord_=mix(cord_,vec3(.052,.031,.022),.9*(1.-smoothstep(.10,.10+w,st)));
    outgoingLight=mix(cord_,vec3(.225,.143,.074),far_);
    outgoingLight*=1.-wrap*(.32+.27*fine*sin(6.2831853*88.*vLay.y));
  }
`;var nd="textureGrad(uWoodTile,at,clamp(dFdx(g),-px,px)*s,clamp(dFdy(g),-px,px)*s)";if(!At.includes(nd))throw new Error("shore-wood: the read in wood-brush.js has changed");var rd=At.replace(nd,()=>"textureLod(uWoodTile,at,log2(max(1.,px*.76*float(textureSize(uWoodTile,0).x))))");var{sin:Xn,cos:ei,PI:Ma,abs:io,min:ht,max:Ye,hypot:za,floor:$l,sign:Ex}=Math,Ue=(e,t,n)=>new X(e,t,n),ad={c:[-7.45679827,-22.89040391],axis:[.3278029,-.94474613]},Mx=1,zx=2,sd=3,kx=4,id=5,Tx=6,ld=7,cd=8,fd=9,ud=10,Rx=11,Lx=[[[.026,-.117],[.125,-.1072],[.226,-.106],[.32,-.1045],[.402,-.074],[.464,-.012],[.4985,.1]],[[.026,-.117],[.123,-.1065],[.221,-.105],[.313,-.1015],[.3925,-.071],[.4535,-.011],[.4862,.1016]],[[.026,-.113],[.1175,-.102],[.21,-.099],[.2965,-.0905],[.3695,-.0555],[.424,.0035],[.458,.1075]],[[.025,-.1025],[.1075,-.09],[.192,-.0855],[.269,-.07],[.332,-.031],[.378,.0255],[.412,.118]],[[.025,-.087],[.0955,-.0715],[.1675,-.0595],[.231,-.034],[.2785,.0105],[.311,.067],[.346,.136]],[[.028,-.06],[.0775,-.0365],[.127,-.01],[.163,.027],[.19,.0675],[.214,.11],[.25,.1635]]],Ax={1:[[.985,-.054],[1.046,-.024],[1.098,.016],[1.143,.064],[1.18,.118],[1.211,.18],[1.238,.262]],"-1":[[-1,-.054],[-1.062,-.026],[-1.114,.008],[-1.16,.05],[-1.202,.098],[-1.236,.15],[-1.274,.215]]},Ur=e=>e<=0?0:e>=12?13:e+.5,Hx=[-1,...Array.from({length:11},(e,t)=>(t-5)*.19),1],md=(e,t,n,o,r)=>t+.5*r*(n-e+r*(2*e-5*t+4*n-o+r*(3*(t-n)+o-e))),Ta=(e,t)=>{if(e<0){let o=Ta(0,t),r=Ta(1,t);return o.map((i,a)=>2*i-r[a])}if(e>12){let o=Ta(12,t),r=Ta(11,t);return o.map((i,a)=>2*i-r[a])}if(e===0||e===12){let o=Ax[e?1:-1][t];return[o[0],.0175,o[1]]}let n=Lx[io(e-6)][t];return[Hx[e],n[0],n[1]]},Dx=Array.from({length:7},(e,t)=>Array.from({length:15},(n,o)=>Ta(o-1,t))),bo=(e,t)=>{let n=ht(12.99999,Ye(0,t*13)),o=ht(11,Ye(0,n<1.5?0:$l(n-.5))),r=Ur(o),i=Ur(o+1),a=i-r,c=(n-r)/a,d=Dx[e],p=(m,l)=>{let f=m?Ur(m)-Ur(m-1):1.5,s=m<12?Ur(m+1)-Ur(m):1.5,u=(d[m+1][l]-d[m][l])/f,y=(d[m+2][l]-d[m+1][l])/s;return(u*s+y*f)/(f+s)};return[0,1,2].map(m=>{let l=d[o+1][m],f=d[o+2][m],s=p(o,m)*a,u=p(o+1,m)*a,y=c*c,x=y*c;return(2*x-3*y+1)*l+(x-2*y+c)*s+(3*y-2*x)*f+(x-y)*u})},Bx=(e,t)=>e<0?bo(0,t).map((n,o)=>2*n-bo(1,t)[o]):e>6?bo(6,t).map((n,o)=>2*n-bo(5,t)[o]):bo(e,t),rn=(e,t)=>{let n=ht(5,$l(t)),o=t-n,r=[-1,0,1,2].map(i=>Bx(n+i,e));return[0,1,2].map(i=>md(r[0][i],r[1][i],r[2][i],r[3][i],o))},Ra=(e,t)=>{let o=rn(Ye(0,e-.004),t),r=rn(ht(1,e+.004),t),i=rn(e,Ye(0,t-.05)),a=rn(e,ht(6,t+.05)),c=Ue(r[0]-o[0],r[2]-o[2],r[1]-o[1]);return Ue(a[0]-i[0],a[2]-i[2],a[1]-i[1]).cross(c).normalize().multiplyScalar(-1)},Vl=e=>{let t=0,n=1;for(let o=0;o<24;o++){let r=(t+n)/2;bo(4,r)[0]<e?t=r:n=r}return(t+n)/2},Yn=.027,ti=(e,t,n=Yn)=>{let o=rn(e,t),r=Ra(e,t);return Ue(o[0]-r.x*n,o[2]-r.y*n,Ye(.004,o[1]-r.z*n))},ka=e=>{let t=0,n=1;for(let o=0;o<24;o++){let r=(t+n)/2;bo(6,r)[0]<e?t=r:n=r}return bo(6,(t+n)/2)},vt={x:.48,w:.05,y:.058,t:.0175},dd=[[-.84,.055,.87,.15],[-.8,-.118,.89,-.07]],pd=vt.y+vt.t+.018;function hd(e=!1){let{put:t,index:n,mesh:o}=wr(Ue(1,1,1),e,900),[r,i]=ad.c,[a,c]=ad.axis,d=(w,v)=>v?Ue(w.x*a-w.z*c,w.y,w.x*c+w.z*a):Ue(r+w.x*a-w.z*c,.02+w.y,i+w.x*c+w.z*a),p=(w,v,g,b,S)=>S?n.push(w,g,v,w,b,g):n.push(w,v,g,w,g,b),m=(w,v)=>w*20+v,l=(w,v,g=0)=>{let b=Ye(0,ht(1,(ka(Ye(-1.2,ht(1.2,w)))[2]-v)/.2)),S=v<vt.y-.01?.3*Ye(0,1-Ye(0,io(io(w)-vt.x)-vt.w)/.07):0,M=.26*Ye(0,ht(1,(io(w)-.8)/.25));return Ye(.25,1-.38*b-S-M*(.4+.6*b))},f=e?26:46,s=.0062;for(let w of[1,-1])for(let v=0;v<6;v++)for(let g of[0,1]){let b=e?[0,.5,1]:[0,.33,.67,1],S=[],M=g?[...b.map(k=>[k,-Yn-s*.8*(1-k),0]),[1,-Yn-s*.8,1]]:[[0,-.001,1],[0,s-.0014,1],...b.map(k=>[k+(k?0:.02),s*(1-k),0])];for(let[k,h,_]of M){let z=[];for(let T=0;T<=f;T++){let H=T/f,D=H,L=ht(6,v+k),C=rn(D,L),A=Ra(D,L),P=ht(1,ht(D,1-D)*14),q=g?h:h*P,W=Ue(C[0]+A.x*q,C[2]+A.y*q,Ye(g?.003:0,C[1]+A.z*q)),R=Ue(0,1,0).addScaledVector(A,-A.y).normalize(),B=g?_?R.clone():A.clone().multiplyScalar(-1):_?R.clone().multiplyScalar(-1).addScaledVector(A,.35):A.clone();B.normalize(),W.z*=w,B.z*=w;let I=C[0],U=(k-.5)*2,$=za(...bo(v+1,D).map((V,te)=>V-bo(v,D)[te]))/2;z.push(t(d(W),d(B,1),[I,U*$,_?1:0,m(g?zx:Mx,v+(w<0?6:0))],[$,1,1.2,g?l(I,C[2])*(_?.62:1):_?.5:1]))}S.push(z)}for(let k=0;k+1<S.length;k++){if(!g&&k===1)continue;let h=g&&k===S.length-2?w>0:w>0!=!!g;for(let _=0;_<f;_++)p(S[k][_],S[k+1][_],S[k+1][_+1],S[k][_+1],h)}}function u(w,v,g,b,S,{r:M=.004,caps:k=[1,1],shade:h=()=>1,h:_=null}={}){let z=e?1:2,T=4*(z+1),H=[],D=[];for(let W=0;W<=v;W++)D.push(g(W/v));let L=0,C=D.map(([W,R],B)=>{let I=D[Ye(0,B-1)][0],U=D[ht(v,B+1)][0],$=U.clone().sub(I).normalize(),V=R.clone().addScaledVector($,-R.dot($)).normalize();return[W,$,V,$.clone().cross(V)]}),A=D.reduce((W,R,B)=>W+(B?R[0].distanceTo(D[B-1][0]):0),0),P=(W,R)=>{let[B,I,U,$]=C[W],[V,te]=_?_(W/v):[b,S],ne=[],ee=ht(M,V*.8,te*.8),Q=R?ee*.45:0;for(let le=0;le<4;le++)for(let ue=0;ue<=z;ue++){let ae=(le+ue/z)*Ma/2,he=[1,-1,-1,1][le],Z=[1,1,-1,-1][le],J=ei(ae),G=Xn(ae),F=he*(V-ee-Q)+J*ee,Y=Z*(te-ee-Q)+G*ee,fe=B.clone().addScaledVector(U,F).addScaledVector($,Y),pe=U.clone().multiplyScalar(J).addScaledVector($,G).addScaledVector(I,R*.8).normalize();ne.push(t(d(fe),d(pe,1),[L-A/2,F,Y,w],[V,te,A/2,h(fe,pe)]))}return ne},q=ht(.0035,A/v*.3);for(let W=0;W<=v;W++)if(W&&(L+=D[W][0].distanceTo(D[W-1][0])),W===0&&k[0])H.push(P(0,-1)),C[0][0]=C[0][0].clone().addScaledVector(C[0][1],q),H.push(P(0,0));else if(W===v&&k[1]){let R=C[v][0].clone();C[v][0]=R.clone().addScaledVector(C[v][1],-q),H.push(P(v,0)),C[v][0]=R,H.push(P(v,1))}else H.push(P(W,0));for(let W=0;W+1<H.length;W++)for(let R=0;R<T;R++)p(H[W][R],H[W][(R+1)%T],H[W+1][(R+1)%T],H[W+1][R]);for(let W of[0,1])if(k[W]){let R=H[W?H.length-1:0],[B,I]=C[W?v:0],U=I.clone().multiplyScalar(W?1:-1),$=t(d(B),d(U,1),[(W?1:-1)*A/2,0,0,w],[b,S,A/2,h(B,U)]);for(let V=0;V<T;V++)W?n.push($,R[V],R[(V+1)%T]):n.push($,R[(V+1)%T],R[V])}}let y=Ue(0,0,1),x=Ue(0,1,0);{let w=[[-1.293,.292],[-1.288,.24],[-1.27,.18],[-1.236,.092],[-1.18,.008],[-1.1,-.048],[-1,-.084],[-.86,-.112],[-.66,-.138],[-.44,-.158],[-.22,-.172],[0,-.178],[.22,-.172],[.44,-.158],[.66,-.138],[.84,-.114],[.96,-.092],[1.052,-.052],[1.128,.012],[1.194,.102],[1.24,.19],[1.272,.27],[1.29,.335],[1.3,.392]],v=w.length-1,g=M=>{let k=ht(v-1e-6,M*v),h=$l(k),_=k-h,z=H=>w[Ye(0,ht(v,H))];return[0,1].map(H=>md(z(h-1)[H],z(h)[H],z(h+1)[H],z(h+2)[H],_))},b=M=>.026+.012*Ye(0,ht(1,(io(M)-.8)/.3)),S=M=>{let k=g(Ye(0,M-.01)),h=g(ht(1,M+.01)),_=za(h[0]-k[0],h[1]-k[1]);return[-(h[1]-k[1])/_,(h[0]-k[0])/_]};u(m(ld,0),e?40:70,M=>{let k=g(M),h=S(M),_=b(k[0]);return[Ue(k[0]+h[0]*_,k[1]+h[1]*_,0),y]},.0175,.03,{r:.006,h:M=>[.0175+.002*Ye(0,io(M-.5)*2-.93)/.07,b(g(M)[0])]});for(let M of[1,-1])u(m(ld,M>0?1:2),9,k=>{let h=M>0?1:0,_=k*5.9+.05,z=rn(h,_);return[Ue(z[0]-M*(.04-.006*k),z[2]+.012*(1-k),0),y]},.023,.016,{r:.004,shade:k=>l(k.x,k.y)})}[-.855,-.665,-.475,-.285,-.095,.095,.285,.475,.665,.855].forEach((w,v)=>{let g=Vl(w);u(m(sd,v),e?18:30,b=>{let S=b*2-1,M=io(S)*5.88,k=ti(g,M,Yn+.0085);if(M<.9){let h=ti(g,.9,Yn+.0085);k.y=Ye(k.y,h.y)}return k.z*=Ex(S)||1,io(S)<.02&&(k.z=0),[k,Ue(1,0,0)]},.0115,.0062,{r:.003,caps:[0,0],shade:b=>l(b.x,b.y)})}),[[0,.83],[.106,.7],[-.106,.69],[.212,.47],[-.212,.48]].forEach(([w,v],g)=>{let b=S=>-.0585+.078*S*S+.002*Xn(g*2.1);u(m(kx,g),e?6:12,S=>{let M=(S*2-1)*v;return[Ue(M+.008*Xn(g*3),b(M),w*(1-.1*(M/v)**2)),y]},.048,.0065,{r:.0035,shade:(S,M)=>l(S.x,S.y+.03)*(M.y<-.3?.5:1)*(1-.22*Ye(0,(io(S.z)-.2)/.06))})});for(let w of[1,-1])u(m(sd,w>0?10:11),e?10:18,v=>{let g=(v*2-1)*.74,b=Vl(g),S=3,M=6;for(let h=0;h<18;h++){let _=(S+M)/2;rn(b,_)[2]<.029?S=_:M=_}let k=ti(b,S,Yn+.021);return k.y=.029,k.z*=w,[k,x]},.0125,.0065,{r:.003,shade:v=>l(v.x,v.y)});for(let w of[1,-1]){let v=Vl(w*vt.x),g=4,b=6;for(let M=0;M<18;M++){let k=(g+b)/2;rn(v,k)[2]<vt.y?g=k:b=k}let S=ti(v,g,Yn+.004).z;u(m(cd,w>0?1:0),12,M=>[Ue(w*vt.x,vt.y+.003*ei((M-.5)*Ma),(M*2-1)*S),Ue(1,0,0)],vt.w,vt.t,{r:.006,shade:(M,k)=>(k.y<-.3?.42:1)*(1-.34*Ye(0,(io(M.z)-.28)/.13))});for(let M of[1,-1]){let k=ka(w*vt.x);u(m(cd,2+(w>0?2:0)+(M>0?1:0)),6,h=>{let _=h*Ma/2,z=k[2]-vt.y-.012;return[Ue(w*vt.x,vt.y+vt.t+.004+z*(1-ei(_))*.92,M*(S-.004-.07*(1-Xn(_))+.01*h)),Ue(1,0,0)]},.0095,.009,{r:.003,h:h=>[.0095,.007+.009*Xn(h*Ma)],shade:()=>.86})}}for(let w of[1,-1]){let v=(g,b,S)=>{let M=g,k=bo(6,M),h=Ra(M,5.9),_=za(h.x,h.z)||1,z=Ue(h.x/_,0,h.z/_);return Ue(k[0]+z.x*b,k[2]+S,Ye(.012,k[1]+z.z*b)*w)};u(m(id,w>0?0:1),e?30:54,g=>{let b=Ra(g,5.9),S=za(b.x,b.z)||1;return[v(g,-.0145,.0275),Ue(b.x/S,.12,w*b.z/S)]},.0295,.0265,{r:.007,shade:(g,b)=>{let S=b.z*w<-.3;return b.y<-.4?.5:S?.74:1}}),u(m(Tx,w>0?0:1),e?30:54,g=>{let b=Ra(g,5.8),S=za(b.x,b.z)||1;return[v(g,.0065,-.0165),Ue(0,1,0).addScaledVector(Ue(b.x/S,0,w*b.z/S),-.12)]},.0125,.0085,{r:.006,shade:(g,b)=>b.y<-.4?.72:1})}for(let[w,v,g]of[[1,.945,1.225],[-1,.93,1.262]]){let b=e?5:9,S=e?4:8,M=_=>Ye(.003,ka(w*_)[1]-.03),k=(_,z)=>ka(w*_)[2]+.03+.008*(1-z*z),h=[];for(let _=0;_<=b;_++){let z=v+(g-v)*_/b,T=[];for(let H=0;H<=S;H++){let D=H/S*2-1,L=_===0?.035*(1-D*D):.035*(1-D*D)*(1-_/b)**2;T.push(t(d(Ue(w*(z+L),k(z,D),D*M(z))),d(Ue(0,1,.06*D).normalize(),1),[w*(z+L),D*M(z),0,m(fd,w>0?0:1)],[M(z),1,1.3,1-.3*Ye(0,io(D)-.72)/.28]))}h.push(T)}for(let _=0;_<b;_++)for(let z=0;z<S;z++)p(h[_][z],h[_][z+1],h[_+1][z+1],h[_+1][z],w<0);u(m(fd,w>0?2:3),e?6:12,_=>{let z=_*2-1;return[Ue(w*(v+.035*(1-z*z)),k(v,z)-.01,z*(M(v)+.006)),x]},.0125,.007,{r:.004,shade:(_,z)=>z.y<-.3?.5:.95})}for(let w of[1,-1]){let g=ka(.15),b=g[2]+.054,S=w*(g[1]-.016);u(m(id,w>0?2:3),4,k=>[Ue(.15+(k-.5)*.17,b+.0045,S),y],.023,.0085,{r:.005});let M=k=>{let h=(k-.5)*1.36*Ma;return Ue(.15+.024*Xn(h)*(1+.1*io(k-.5)*2),b+.052-.03*ei(h),S)};u(m(ud,0),e?9:16,k=>[M(k),y],.0052,.0046,{r:.0044}),u(m(ud,1),2,k=>[Ue(.15,b+.008+.016*k,S),y],.0064,.0064,{r:.006})}return dd.forEach(([w,v,g,b],S)=>u(m(Rx,S),e?9:22,M=>[Ue(w+(g-w)*M,pd+.002*Xn(M*3.1),v+(b-v)*M),y],.015,.015,{r:.0145,shade:(M,k)=>k.y<-.5?.55:1,h:M=>{let k=Ye(0,ht(1,(M-.7)/.13)),h=k*k*(3-2*k),_=Ye(0,(M-.965)/.035);return[(.0125+.0025*ht(1,M/.08))*(1-h)+.05*h*(1-.22*_*_),.015*(1-h)+.0052*h]}})),o()}var nn=e=>{let t=String(+e.toFixed(5));return e<0?"("+(/\./.test(t)?t:t+".")+")":/\./.test(t)?t:t+"."},Wx=[.17,-.92],vd=rd+`
uniform float uBoatLow, uBoatNone;
float halfBreadth(float x){ float q=max(0.,1.-x*x/1.5876); return .4985*pow(q,.8); }

float shadeInBoat(vec3 at,float kind){
  vec2 lean=vec2(${Wx.map(nn)}), wave=.0050*(vec2(bnNoise(at.xz*17.),bnNoise(at.zx*15.+7.))-.5)+.0024*(vec2(bnNoise(at.xz*61.+3.),bnNoise(at.zx*57.+11.))-.5), p=at.xz+wave; float in_=-1.;
  float top=.150+.070*at.x*at.x, up=top-at.y; if(up>.012&&kind!=1.&&kind!=5.&&kind!=9.){ vec2 q=p-lean*up; in_=max(in_,q.y-(halfBreadth(q.x)-.046)); }
  up=${nn(vt.y+vt.t)}-at.y; if(up>.030&&kind!=1.){ vec2 q=p-lean*up; in_=max(in_,min(${nn(vt.w)}-abs(abs(q.x)-${nn(vt.x)}),halfBreadth(q.x)-abs(q.y))); }
  up=.150+.110*at.x*at.x-at.y; if(up>.030&&kind!=1.&&kind!=5.&&kind!=9.){ vec2 q=p-lean*up; float w=q.y/max(.05,halfBreadth(q.x)); in_=max(in_,abs(q.x)-.935-.035*(1.-w*w)); }
  up=${nn(pd)}-at.y; if(up>.006&&kind!=11.&&kind!=1.){ vec2 q=p-lean*up;
    ${dd.map(([e,t,n,o])=>`{ float f=(q.x-(${nn(e)}))/${nn(n-e)}; if(f>.0&&f<1.) in_=max(in_,mix(.0135,.049,smoothstep(.70,.83,f))-abs(q.y-(${nn(t)})-(${nn(o-t)})*f)); }`).join(`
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
`;var Ve={c:{value:new X(0,.02,0)},axis:{value:new ze(1,0)},level:{value:.02},heave:{value:0},roll:{value:0},pitch:{value:0},ready:!1};function xd(e,t={value:.02}){Ve.level=t,e.then(n=>{Ve.c.value.set(n.center[0],.02,n.center[1]);let o=0,r=[1,0];for(let i of n.polygon)for(let a of n.polygon){let c=a[0]-i[0],d=a[1]-i[1],p=c*c+d*d;p>o&&(o=p,r=[c,d])}Ve.axis.value.set(r[0],r[1]).normalize(),Ve.ready=!0}).catch(()=>{})}var Vr=e=>2*Math.PI/e;function gd(e,t=Ve.level.value){Ve.heave.value=t-.02+.02*Math.sin(e*Vr(4.3))+.008*Math.sin(e*Vr(3.1)+1.3),Ve.roll.value=.021*Math.sin(e*Vr(4.7)+.7)+.009*Math.sin(e*Vr(3.3)),Ve.pitch.value=.012*Math.sin(e*Vr(3.9)+2)+.005*Math.sin(e*Vr(5)+.4)}function yd(e,t,n){t.updateWorldMatrix(!0,!1);let o=n&&ed(t),r={value:t.matrixWorld.clone().invert()},i=e.onBeforeCompile;e.onBeforeCompile=a=>{i&&i.call(e,a),Object.assign(a.uniforms,{uBoatC:Ve.c,uBoatAxis:Ve.axis,uBoatHeave:Ve.heave,uBoatRoll:Ve.roll,uBoatPitch:Ve.pitch,uBoatInv:r}),o&&Object.assign(a.uniforms,{uEye:{value:o.eye},uSag:{value:o.sag},uTie:{value:o.tie}}),n||Object.assign(a.uniforms,{uBoatSea:Ve.level,uWoodTile:nt,uBoatLow:gn,uBoatNone:Nt});let c=o?"varying vec3 vLay;":n?"":"varying vec4 vHull, vOak, vOakHalf; varying vec3 vPlank;";a.vertexShader=c+(o?"attribute vec3 cord; uniform vec3 uEye,uSag,uTie;":n?"":"attribute vec4 oak, oakHalf; uniform float uBoatSea;")+`uniform vec3 uBoatC; uniform vec2 uBoatAxis; uniform float uBoatHeave, uBoatRoll, uBoatPitch; uniform mat4 uBoatInv;
`+a.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
      {
        vec3 wpB = (modelMatrix * vec4(transformed, 1.0)).xyz;
        vec3 rB = wpB - uBoatC;
        vec2 across=vec2(-uBoatAxis.y,uBoatAxis.x);
        vec3 spin=vec3(uBoatRoll*uBoatAxis+uBoatPitch*across,0.).xzy;
        ${o?td:n?`
          rB+=(cross(spin,rB)+vec3(0.,uBoatHeave,0.))*(1.-smoothstep(.9,2.4,length(rB.xz)));`:`
          vHull.xy=vec2(dot(rB.xz,uBoatAxis),dot(rB.xz,across));
          vHull.w=rB.y; vOak=oak; vOakHalf=oakHalf;
          { vec3 nB=mat3(modelMatrix)*normal; vPlank=vec3(dot(nB.xz,uBoatAxis),nB.y,dot(nB.xz,across)); }
          rB+=cross(spin,rB)+vec3(0.,uBoatHeave,0.);
          vHull.z=rB.y+uBoatC.y-uBoatSea;
          transformedNormal+=cross(mat3(viewMatrix)*spin,transformedNormal);`}
        transformed = (uBoatInv * vec4(rB + uBoatC, 1.0)).xyz;
      }`),a.fragmentShader=c+(n?"":br+vd)+a.fragmentShader.replace("#include <opaque_fragment>",(o?od:n?"":"outgoingLight=boatPaint(vOak,vOakHalf,vHull,normalize(vPlank));")+`
#include <opaque_fragment>`)},e.customProgramCacheKey=()=>"boat-worn-"+(o?"mooring":n?"rope":"hull-brushed")}var{sin:an,cos:oi,PI:Nx,abs:ni,min:Px,max:Ox}=Math,Wo=(e,t,n)=>new X(e,t,n),jl=Nx*2,Xt={s:[-2.735,2.7],t:.446,top:.342,thick:.058},No={t:.335,w:.083,y:[.118,.283]},Ot={t:.372,w:.078,y:[.34,.418]},Po={r:.086,top:.876,foot:-1.25},Oo={r:.097,top:.868,tie:.735},Kl={s:.092,t:.052,foot:-1.15},oo={s:.128,w:.04,y:[.04,.116],t:.7},zn={s:-2.894,w:.146,t:.392,top:.186},bd=200,Xl=150,Yl=100,Cx=()=>{let e=[],[t,n]=Xt.s,o=29,r=t,i=Array.from({length:o},(d,p)=>.15+.062*yn(p+3)),a=Array.from({length:o-1},(d,p)=>.007+.01*yn(p+71)),c=(n-t-a.reduce((d,p)=>d+p,0))/i.reduce((d,p)=>d+p,0);return i.forEach((d,p)=>{e.push({s:r+d*c/2,w:d*c/2,k:p}),r+=d*c+(a[p]||0)}),e};function Sd(e=!1){let{piece:t,bolt:n,put:o,index:r,mesh:i}=wr(Wo(1,1,1),e,bd),[a,c]=it.centre,[d,p]=it.axis,m=Wo(d,0,p),l=Wo(-p,0,d),f=Wo(0,1,0),s=(v,g,b)=>Wo(a+d*v-p*g,b,c+p*v+d*g),u=1;for(let v of[-1,1])t(u++,s(Xt.s[0]+.035,v*No.t,(No.y[0]+No.y[1])/2),s(Xt.s[1]-.04,v*No.t,(No.y[0]+No.y[1])/2),f,(No.y[1]-No.y[0])/2,No.w,{rows:14,r:.012,dark:(g,b)=>g>.02?.62:b*v>0?.8:.92});u=10;for(let{s:v,w:g,k:b}of Cx()){let S=h=>yn(b*7+h)-.5,M=Xt.top-Xt.thick/2+.004*S(1),k=Xt.t;t(u++,s(v+.006*S(2),-k+.02*S(3),M+.003*S(4)),s(v-.006*S(2),k+.02*S(5),M-.003*S(4)),m,g,Xt.thick/2,{rows:9,r:.009,dark:(h,_,z,T)=>ni(z)>k-.014?.5:(ni(T)>.5?.5:1)*(_>0?.55:1)})}u=50;for(let v of[-1,1]){let g=v<0?.42:-.36,b=(Ot.y[0]+Ot.y[1])/2;for(let[S,M]of[[Xt.s[0]-.012,g-.004],[g+.004,Xt.s[1]+.012]]){let k=yn(u*3)-.5;t(u++,s(S,v*Ot.t+.006*k,b),s(M,v*Ot.t-.006*k,b+.003*k),l,Ot.w,(Ot.y[1]-Ot.y[0])/2,{rows:16,r:.013,dark:(_,z)=>z>.01?.66:1});let h=Math.round((M-S)/.85);for(let _=0;_<h;_++)n(s(S+(M-S)*(_+.5)/h+.05*(yn(u*5+_)-.5),v*Ot.t,Ot.y[1]-6e-4),f,u*9+_-450)}}u=60;for(let v of[-1,1])for(let g of[-1,1])t(u++,s(v*it.end[0],g*it.end[1],Kl.foot),s(v*it.end[0],g*it.end[1],No.y[0]+.004),m,Kl.s,Kl.t,{rows:6,r:.012,dark:(b,S,M)=>M>.52?.62:1});for(let v of[-1,1])t(u++,s(v*oo.s,-oo.t-.012*v,(oo.y[0]+oo.y[1])/2),s(v*oo.s,oo.t-.01*v,(oo.y[0]+oo.y[1])/2),m,oo.w,(oo.y[1]-oo.y[0])/2,{rows:9,r:.01,dark:(g,b,S)=>ni(S)<.44?.52:1});let y=60;for(let v of[-1,1])for(let g of[-1,1])n(s(v*(oo.s+oo.w-4e-4),g*it.middle,.078),m.clone().multiplyScalar(v),y++);u=66,t(u++,s(Xt.s[0]+.023,-.417,.112),s(Xt.s[0]+.023,.417,.112),f,.171,.02,{rows:4,r:.006,dark:v=>v>.15?.5:v<-.02?.7:.88}),t(u++,s(zn.s,-zn.t,zn.top-.12),s(zn.s-.008,zn.t-.012,zn.top-.124),m,zn.w,.12,{rows:4,r:.017,wear:1.4,dark:(v,g)=>v>zn.w-.03?.56:g>.02?.74:1}),u=Yl;let x=[[.01,-.006],[-.008,.01]];[-1,1].forEach((v,g)=>t(u++,s(0,v*it.middle,Po.foot),s(x[g][0],v*it.middle+x[g][1],Po.top-.02*g),m,Po.r,Po.r,{round:!0,taper:.045,rows:14,r:.014,dark:(b,S,M)=>{let k=(Po.foot+Po.top)/2+M;return k<.42&&k>.1&&S*v<0?.74:1}}));let[E,w]=it.mooring;t(u++,s(E,w,Po.foot),s(E-.004,w+.006,Oo.top),m,Oo.r,Oo.r,{round:!0,taper:.03,rows:14,r:.016,dark:(v,g,b)=>{let S=(Po.foot+Oo.top)/2+b;return ni(S-Oo.tie+.03)<.075?.66:1}});{let g=e?40:76,b=e?5:8,S=Oo.r*.985+.0135*.82,M=2.62,k=Math.atan2(.48-w,2.645-E),h=[],_=0,z=null,T=null;for(let L=0;L<=g;L++){let C=L/g,A=k-C*M*jl,P=Wo(E+oi(A)*(S+.004*an(C*40)),w+an(A)*(S+.004*an(C*40)),Oo.tie-.003-C*M*.0135*1.92+.004*an(A*2+1));h.push(P)}{let L=h[g],C=k-M*jl,A=Wo(oi(C),an(C),0),P=Wo(an(C),-oi(C),0);for(let q=1;q<=10;q++){let W=q/10;h.push(L.clone().addScaledVector(A,.016*an(W*2.4)).addScaledVector(P,.04*an(W*1.6)).add(Wo(0,0,-.19*W*(.45+.55*W))))}}let H=[];h.forEach((L,C)=>{let A=s(L.x,L.y,L.z),P=h[Px(C+1,h.length-1)],q=h[Ox(C-1,0)],W=s(P.x,P.y,P.z).sub(s(q.x,q.y,q.z)).normalize(),R=Wo(0,0,0);T=(T||f.clone()).addScaledVector(W,-(T||f).dot(W)).normalize(),R.crossVectors(W,T),z&&(_+=A.distanceTo(z)),z=A;let B=C===h.length-1,I=C>h.length-3?1.22:1;for(let U=0;U<b;U++){let $=U/b*jl,V=T.clone().multiplyScalar(oi($)).addScaledVector(R,an($));H.push(o(A.clone().addScaledVector(V,.0135*(B?.55:I)),V,[_,$,0,Xl],[.0135,.0135,1,C<g?.86:1]))}});for(let L=0;L+1<h.length;L++)for(let C=0;C<b;C++){let A=H[L*b+C],P=H[L*b+(C+1)%b],q=H[(L+1)*b+C],W=H[(L+1)*b+(C+1)%b];r.push(A,P,q,P,W,q)}let D=(h.length-1)*b;for(let L=1;L+1<b;L++)r.push(H[D],H[D+L+1],H[D+L])}return i()}var wd=[.04,-.92],Fx=`
uniform sampler2D uWoodTile; uniform float uPierLow, uPierNone, uPierHour;

float shadeOnBoards(vec2 q,float y){
  const vec2 lean=vec2(${wd[0]},${wd[1].toFixed(3)}); q+=.007*(vec2(bnNoise(q*13.),bnNoise(q.yx*11.+5.))-.5)+.003*(vec2(bnNoise(q*47.),bnNoise(q.yx*43.+5.))-.5);
  float up=${Ot.y[1].toFixed(3)}-y,in_=-1.; if(up>.010) in_=min(q.y-(${(Ot.t-Ot.w).toFixed(4)}+lean.y*up),${(Ot.t-Ot.w).toFixed(4)}-q.y);

  vec2 a=q-vec2(0.,${it.middle}); float t=clamp(dot(a,lean)/dot(lean,lean),0.,max(0.,${(Po.top-.02).toFixed(3)}-y)); if(q.y<${it.middle}) in_=max(in_,${Po.r}-length(a-lean*t));
  a=q-vec2(${it.mooring}); t=clamp(dot(a,lean)/dot(lean,lean),0.,max(0.,${Oo.top.toFixed(3)}-y)); if(q.y<${it.mooring[1]}) in_=max(in_,${Oo.r}+.012*step(abs(t-${(Oo.tie-Xt.top-.03).toFixed(3)}),.05)-length(a-lean*t));
  return in_;
}
vec3 pierWood(vec4 o,vec4 h,vec3 n,vec3 at,float sea){
  float id=floor(o.w+.5),px=max(length(dFdx(o.xyz)),length(dFdy(o.xyz))),near=1.-smoothstep(.0012,.0060,px),fine=1.-smoothstep(.0025,.0090,px),soft=max(.0008,.6*px),shade=mix(.42,1.,smoothstep(.2,1.,h.w));
  if(id>${bd-.5}){
    float a=o.z,rust=smoothstep(.52,.58,bnNoise(vec2(cos(a),sin(a))*o.y*150.+id*7.)),rim=smoothstep(.0190,.0200,o.y)*(1.-smoothstep(.0205,.0225,o.y));
    vec3 c=mix(vec3(.088,.070,.054),vec3(.104,.062,.036),rust)*(1.30-.40*smoothstep(.0,.020,o.y)); c=mix(c,vec3(.300,.215,.150),.6*near*smoothstep(.80,.86,dot(normalize(n),normalize(vec3(.62,.64,.45))))*step(o.y,.0180)); return c*(1.-.66*rim);
  }
  if(id>${Xl-.5}&&id<${Xl+.5}){
    float lay=(o.x*150.+o.y*3.)/6.2832+.34*bnNoise(vec2(o.x*21.,o.y*2.)),k=fwidth(lay),st=abs(fract(lay)-.5)*2.,far=smoothstep(.22,.60,k),w=max(.03,1.2*k),yarn=bnNoise(vec2(lay*9.+o.y*4.,o.y*7.-o.x*60.));
    float cleft=1.-smoothstep(.10,.10+w,st), back=smoothstep(.52-w,.52+w,st+.13*(yarn-.5)); vec3 c=vec3(.215,.132,.064)*(.84+.32*yarn); c=mix(c,vec3(.370,.250,.135)*(.88+.26*yarn),back*.8); c=mix(c,vec3(.052,.031,.022),cleft*.9);
    return mix(c,vec3(.225,.143,.074),far)*shade;
  }
  bool round_=id>${Yl-.5}&&id<${Yl+9.5}, plank=id>9.5&&id<49.5, kerb=id>49.5&&id<59.5;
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
`;function _d(e,t){let n=e.onBeforeCompile;e.onBeforeCompile=o=>{n.call(e,o),Object.assign(o.uniforms,{uPierSea:t,uWoodTile:nt,uPierLow:gn,uPierNone:Nt,uPierHour:vr}),o.vertexShader=`attribute vec4 oak, oakHalf; varying vec4 vOak, vOakHalf;
`+o.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vOak=oak; vOakHalf=oakHalf;`),o.fragmentShader=`uniform float uPierSea; varying vec4 vOak, vOakHalf;
`+wf+br+Fx+o.fragmentShader.replace("#include <opaque_fragment>",`outgoingLight=pierWood(vOak,vOakHalf,vSceneNormal,vSceneWorld,uPierSea);
#include <opaque_fragment>`)},e.customProgramCacheKey=()=>"pier-cut-planes"}function Ed(e,t){let{geometry:n}=e,{position:o,normal:r}=n.attributes;e.updateWorldMatrix(!0,!1);let i=e.matrixWorld.elements;if(Math.abs(i[1])+Math.abs(i[9])+Math.abs(i[4])+Math.abs(i[6])>.001||i[5]<=0)return;let a=1.538,c=.31,d=a+c,p=0;for(let m=0;m<o.count;m++){let l=o.getY(m)*i[5]+i[13];if(l>d||l<a-.002)continue;let f=o.getX(m)*i[0]+o.getZ(m)*i[8]+i[12],s=o.getX(m)*i[2]+o.getZ(m)*i[10]+i[14],u=a-t(f,s)+.045;if(!(u<=0||u>.61)){if(o.setY(m,o.getY(m)-u*(d-l)/(c*i[5])),r){let y=r.getX(m),x=r.getY(m)/(1+u/c),E=r.getZ(m),w=1/Math.max(1e-4,Math.sqrt(y*y+x*x+E*E));r.setXYZ(m,y*w,x*w,E*w)}p++}}return p&&(o.needsUpdate=!0,r&&(r.needsUpdate=!0),n.boundingBox=null,n.computeBoundingSphere()),p}function zd(e,t,n,o,r,i){let a=e.position,c=e._root3q,d=o.elements,p=a.array,m=c.array;if(!(p instanceof Int16Array&&a.normalized&&m instanceof Int16Array))return()=>null;let l=a.isInterleavedBufferAttribute?a.data.stride:a.itemSize,f=a.offset||0,s=n.x/32767,u=n.y/32767,y=n.z/32767,x=d[0]/32767,E=d[5]/32767,w=d[10]/32767,v=r<=2.04?[2.04]:[1,4,8];function g(b,S,M,k,h,_,z){for(let T=b;T<S;T++){let H=t[T],D=t[T+1];if(H===D)continue;let L=m[H*4+3]*(8/32767);if(!L)continue;let C=d[12]+m[H*4]*x,A=d[13]+m[H*4+1]*E,P=d[14]+m[H*4+2]*w,q=(m[4*H]+32768>>11)*32+(m[4*H+2]+32768>>11),W=M[q];if(!W){W=new Float64Array(2+v.length*4);for(let ne=0;ne<W.length;ne+=2)W[ne]=1/0,W[ne+1]=-1/0;M[q]=W,W.number=k.push(W)-1}z[T-b]=W.number,h[0]=Math.min(h[0],C),h[2]=Math.min(h[2],P),_[0]=Math.max(_[0],C),_[2]=Math.max(_[2],P);let R=0,B=0,I=0,U=0,$=0,V=0;for(let ne=H*l+f,ee=D*l+f;ne<ee;ne+=l){let Q=p[ne],le=p[ne+2];R=Math.min(R,Q),B=Math.max(B,Q),I=Math.min(I,le),U=Math.max(U,le);let ue=p[ne+1];$=Math.min($,ue),V=Math.max(V,ue)}let te=u*Math.min(1,L);W[0]=Math.min(W[0],A+$*te),W[1]=Math.max(W[1],A+V*te);for(let ne=0;ne<v.length;ne++){let ee=Math.min(L,v[ne]),Q=2+ne*4;W[Q]=Math.min(W[Q],C+R*s*ee),W[Q+1]=Math.max(W[Q+1],C+B*s*ee),W[Q+2]=Math.min(W[Q+2],P+I*y*ee),W[Q+3]=Math.max(W[Q+3],P+U*y*ee)}}}return(b,S)=>{let M=[],k=v.map(()=>[]),h=[1/0,0,1/0],_=[-1/0,0,-1/0],z=new Uint16Array(S-b);g(b,S,[],M,h,_,z);for(let T of M)for(let H=0;H<v.length;H++){let D=new Ke,L=2+H*4;D.min.set(T[L]-.39,T[0]-.19,T[L+2]-.39),D.max.set(T[L+1]+.39,T[1]+.02,T[L+3]+.39),k[H].push(D)}return{min:h,max:_,groups:k,knobs:i,tileOf:z}}}var Md=e=>/^WEB_island_mat$|^WEB_HM_shore_/.test(e.material.name)||/^path_|step_stone$/.test(e.name),kd={path_shale:.08,path_grass:.07,rod_fittings:.08},La=[],$r=new po;function Td(e){return La.length=0,e.traverse(t=>{t.isMesh&&(kd[t.name]||t.userData.within)&&La.push(t)}),La}function Ql(e,t,n){let o=e.geometry;return o.boundingSphere||o.computeBoundingSphere(),$r.copy(o.boundingSphere).applyMatrix4(e.matrixWorld),e.userData.within?Math.hypot($r.center.x-t.x,$r.center.z-t.z)-$r.radius>e.userData.within:$r.center.distanceTo(t)-$r.radius>kd[e.name]*n}function Rd(e,t,n,o=()=>null,r=()=>[],i=null,a=()=>null,c=()=>null){let d=new ke,p=new Lt,m=[],l=new ke,f=new Lt,s=new X,u=new ze,y=0,x=[];function E(_,z,T,H){let D=x[y-1]||={at:new ke().makeScale(0,0,0),look:null,block:null,bank:null,n:0};return z&&D.look&&D.at.equals(_)&&D.block===T&&D.bank===H&&(!T||T.solid)||(D.n++,D.at.copy(_),D.look=z,D.block=T,D.bank=H),D.n}let w=Rs(new ke),v=new Map;function g(_,z){if(!_||!z)return _||z||null;let T=v.get(z);return(!T||T.bank!==_)&&v.set(z,T={bank:_,hides:H=>_.hides(H)||z.hides(H)}),T}function b(){for(;m.length;)m.pop().isolaOccluded=!1}function S(_,z=!1){if(i)for(let T of i.bodies)T.mesh.isolaRanges=!z&&_>0&&T.shown?.[_-1]||null;for(let T of t)T.mesh.isolaRanges=_>0&&T.runs?.[_-1]?.live?T.runs[_-1]:null}let M=e.onBeforeRender,k=e.onAfterShadows,h=e.onAfterRender;return e.onBeforeRender=function(_,z,T){M.apply(this,arguments),y++;let H=n.bladeView!==!1&&!n.lodRangeOff&&T.isPerspectiveCamera&&!T.isArrayCamera;H&&p.setFromProjectionMatrix(d.multiplyMatrices(T.projectionMatrix,T.matrixWorldInverse));let D=H&&n.houseHides!==!1?o(T):null,L=H&&n.bankHides!==!1?c(T):null,C=g(L,D),A=n.bankBodies!==!1&&L?.things||null,P=H&&i?a(T):null,q=E(d,H,D,L);for(let B of t){let{mesh:I,c:U,width:$}=B;if(!U.cells)continue;let V=(B.runs||=[])[y-1]||={starts:new Int32Array(U.cells.first.length),counts:new Int32Array(U.cells.first.length),count:0,live:!1};if(V.live=!n.lodRangeOff,!V.live||!I.visible||I.isolaOccluded)continue;let te=U.cells.groups[$];(V.sight!==q||V.boxes!==te||V.culled!==I.frustumCulled||!e1(V.pass,B.pass))&&(t1(B,te,H&&I.frustumCulled?p:null,I.frustumCulled?C:null,V),V.sight=q,V.boxes=te,V.culled=I.frustumCulled,V.pass=B.pass),!V.count&&H&&I.frustumCulled&&(I.isolaOccluded=!0,m.push(I))}let W=null;if(i)for(let B of i.bodies){let{mesh:I}=B,U=B.shown||=[];H&&B.frame&&B.frame!==W&&(W=B.frame,f.setFromProjectionMatrix(l.copy(B.frame).invert().premultiply(d)),_?.getDrawingBufferSize&&n.roomLevels!==!1?(s.setFromMatrixPosition(T.matrixWorld).applyMatrix4(B.frame),s.grain=n1.px/(.5*T.projectionMatrix.elements[5]*_.getDrawingBufferSize(u).y)):s.grain=0),H&&I.userData.early&&I.visible&&I.onBeforeRender(_,z,T);let $=H&&n.bodyRuns!==!1&&I.visible&&!I.isolaOccluded?i.pass(B,y-1,B.frame?f:p,B.indoors?P:g(B.frame||Md(I)?null:A,B.house&&D?.solid?n.houseSelf===!1?null:D.self||null:D),B.frame?s:null,P||D&&!D.solid?0:q):null;U[y-1]=$,$&&!$.count&&(I.isolaOccluded=!0,m.push(I))}if(H&&La.length&&_?.getDrawingBufferSize&&n.faint!==!1){s.setFromMatrixPosition(T.matrixWorld);let B=.5*Math.abs(T.projectionMatrix.elements[5])*(_.getRenderTarget()?.height||_.getDrawingBufferSize(u).y);for(let I of La)I.visible&&!I.isolaOccluded&&Ql(I,s,B)&&(I.isolaOccluded=!0,m.push(I))}let R=g(A,D?.solid?D:null);if(R)for(let{mesh:B,drift:I}of r())(R===D||!Md(B))&&B.visible&&!B.isolaOccluded&&B.geometry.boundingBox&&R.hides(w.local(B,I))&&(B.isolaOccluded=!0,m.push(B));S(y,!0)},e.onAfterShadows=function(){b(),S(y),k&&k.apply(this,arguments)},e.onAfterRender=function(){h&&h.apply(this,arguments),y=Math.max(0,y-1),S(y)},()=>{b(),y=0,S(0)}}var Ix=e=>e!==0&&(e&1)===0,Ld=(e,t)=>e?t?Math.max(2,e&-2):e|1:0,Ad=(e,t,n)=>(e===4||e===6)&&t.length===(e-2)*3&&n.startsWith(t.join()+",");function Hd(e,t,n,o,r,i){if(e.getY(t+n-1)===e.getY(t)&&e.getX(t+n-1)===e.getX(t))return 0;let a=o+Math.min(e.getY(t),e.getY(t+1))*i.y-r;if(!(a>.05&&a<.8))return 0;for(let c=t;c<t+2;c++)e.setY(c,e.getY(c)-(a+.02)/i.y);return a}function Dd(e,t,n,o,r){let i=1/0,a=-1/0;for(let d=t;d<t+n;d++){let p=e.getY(d);p<i&&(i=p),p>a&&(a=p)}let c=o+i*r;return c>.03&&c<1&&(a-i)*r>.02?c+.02:0}function Bd(e,t,n,o,r){if(!(o>.05&&o<1))return 0;let i=1/0,a=-1/0;for(let c=t;c<t+n;c++){let d=e.getY(c);d<i&&(i=d),d>a&&(a=d)}if(o+i*r>.06||(a-i)*r<.02)return 0;for(let c=t;c<t+n;c++)e.setY(c,e.getY(c)+o/r);return o}function Wd(e,t,n){let o=r=>Math.max(-32767,Math.min(32767,Math.round(r)));for(let r=0;r<t.length;r++){let i=3*(t[r]+n[r]-2),a=i+3,c=i-6,d=i-3,p=0,m=0;for(let f=0;f<3;f++){let s=e[i+f]+e[a+f]-e[c+f]-e[d+f],u=e[a+f]-e[i+f];p+=s*s/4,m+=u*u}let l=Math.min(.8,.9*Math.sqrt(m)/Math.max(1,Math.sqrt(p)));for(let f=0;f<3;f++){let s=(e[i+f]+e[a+f])/2,u=s+l*(s-(e[c+f]+e[d+f])/2),y=.03*(e[a+f]-e[i+f]);e[i+f]=o(u-y),e[a+f]=o(u+y)}}}var qx=.27,Gx=.23,Zl=.22;function Nd(e,t,n,o){let r=0,i=[0,0,0,0];for(let a=n;a<o;){if(!Ix(t[a*4+3])){a++;continue}let c=a*3;a+=8;let d=0,p=0,m=!1,l=0,f=0,s=0,u=0,y=0,x=0;for(let b=0;b<4;b++){let S=c+b*6,M=e[S+3]-e[S],k=e[S+4]-e[S+1],h=e[S+5]-e[S+2],_=(e[S]+e[S+3])/2,z=(e[S+1]+e[S+4])/2,T=(e[S+2]+e[S+5])/2;i[b]=Math.sqrt(M*M+k*k+h*h),i[b]>p&&(p=i[b]),b&&(d+=Math.sqrt((_-u)**2+(z-y)**2+(T-x)**2),M*l+k*f+h*s<0&&(m=!0)),l=M,f=k,s=h,u=_,y=z,x=T}if(!d||!m&&p<=qx*d&&i[3]<=Zl*1.6*p)continue;r++;let E=Math.min(1,Gx*d/p),w=0,v=0,g=0;for(let b=0;b<4;b++){let S=c+b*6,M=(e[S+3]-e[S])*w+(e[S+4]-e[S+1])*v+(e[S+5]-e[S+2])*g<0?-1:1,k=M*.5*E*(b===3&&i[3]>Zl*p?Zl*p/i[3]:1);for(let h=0;h<3;h++){let _=(e[S+h]+e[S+h+3])/2,z=k*(e[S+h+3]-e[S+h]);e[S+h]=Math.round(_-z),e[S+h+3]=Math.round(_+z)}w=e[S+3]-e[S],v=e[S+4]-e[S+1],g=e[S+5]-e[S+2]}}return r}async function Pd(e,t,n,o){let r=new Uint32Array(e.count+1),i=new Uint16Array(e.count),a=0;for(let c=0;c<e.count;c++){c&&!(c&16383)&&await o();let d=e.getX(c);r[c+1]=r[c]+d,i[c]=Math.round(t.getX(c)*65535),(!n||i[c]<32768||i[c]===65535)&&(a+=d)}return{fileStart:r,bph:i,capacity:a}}async function Od(e,t,n,o,r=!1){let i=e.position,a=e.color,c=e._height4;if(Object.keys(e).length!==3||!i?.normalized||!a?.normalized||!c?.normalized||i.itemSize!==3||a.itemSize!==3||c.itemSize!==4||i.data?.stride!==4||a.data?.stride!==4||i.offset||a.offset||c.isInterleavedBufferAttribute||i.count!==a.count||i.count!==c.count||!(i.array instanceof Int16Array&&a.array instanceof Uint8Array&&c.array instanceof Uint8Array))return null;let d=i.array,p=a.array,m=c.array,l=t.length-1,f=t[l],s=r||f===i.count,u=s?d:new Int16Array(3*f),y=s?p:new Uint8Array(4*f);function x(E,w){let v=3*t[E],g=4*t[E];for(let b=E;b<w;b++){let S=4*t[b+1];for(let M=4*n[b];g<S;M+=4)u[v++]=d[M],u[v++]=d[M+1],u[v++]=d[M+2],y[g++]=p[M],y[g++]=p[M+1],y[g++]=p[M+2],y[g++]=m[M]}}for(let E=0;E<l;E+=8192)E&&await o(),x(E,Math.min(E+8192,l));return{position:new be(u.subarray(0,3*f),3,!0),paint(E,w,v){let g=new Ac(y.subarray(4*w,4*v),4);E.setAttribute("color",new sa(g,3,0,!0)),E.setAttribute("_height4",new sa(g,1,3,!0))}}}var Ux=2.823529411764706,Vx=2,$x=130,Jl=e=>(e=Math.imul(e^e>>>15,739982445),e=Math.imul(e^e>>>12,695872825),((e^e>>>15)>>>0)/4294967296);function Cd(e,t,n=0,o=65536){let{nb:r,cnt:i,pat:a,root:c,phase:d,pos:p,hf:m,col:l}=e,f=new Uint32Array(r+1),s=new Map,u=new Map;for(let b=0;b<r;b++)f[b+1]=f[b]+i[b];let y=b=>a[b]*16+i[b],x=(b,S)=>(b+512)*1024+S+512,E=b=>[c[b*3]*1,c[b*3+2]*.68];for(let b=0;b<r;b++)if(d[b]<t){let[S,M]=E(b),k=x(Math.floor(S/256),Math.floor(M/256)),h=s.get(k);h||s.set(k,h=[]),h.push(b),h=u.get(y(b)),h||u.set(y(b),h=[]),h.push(b)}let w=new Float32Array(r);for(let b=0;b<r;b++)if(d[b]<t){let S=255;for(let M=f[b];M<f[b+1];M++)S=Math.min(S,m[M*4]);w[b]=S*Ux}let v=(b,S,M)=>{let k=c[b*3+1]*.033,h=Math.floor(S/256),_=Math.floor(M/256),z=0,T=0;for(let H=h-1;H<=h+1;H++)for(let D=_-1;D<=_+1;D++)for(let L of s.get(x(H,D))||[]){if(w[L]>600)continue;let C=c[L*3]*1-S,A=c[L*3+2]*.68-M,P=1/(C*C+A*A+900);z+=P*(c[L*3+1]*.033-w[L]),T+=P}return T?k-z/T:0},g=0;for(let b=0;b<r;b++){if(d[b]<t||d[b]>=o)continue;let[S,M]=E(b),k=Jl(n+b),h=Jl(n+b+1540483477),_=k*6.283185307179586,z=380+380*h,T=S+z*Math.cos(_),H=M+z*Math.sin(_),D=y(b),L=-1,C=1/0,A=Math.floor(T/256),P=Math.floor(H/256),q=v(b,S,M);if(q>$x)continue;for(let V=0;V<=3&&(V-1)*256<C;V++)for(let te=A-V;te<=A+V;te++)for(let ne=P-V;ne<=P+V;ne++)if(Math.max(Math.abs(te-A),Math.abs(ne-P))===V)for(let ee of s.get(x(te,ne))||[]){if(y(ee)!==D)continue;let Q=Math.hypot(c[ee*3]*1-T,c[ee*3+2]*.68-H)+Vx*Math.abs(w[ee]-q);Q<C&&(C=Q,L=ee)}if(L<0){let V=u.get(D);if(!V)continue;L=V[Math.floor(h*V.length)]}let W=(Jl(n+b+461845907)-.5)*.9,R=Math.cos(W),B=Math.sin(W),I=f[b]*4,U=f[L]*4,$=i[b]*4;for(let V=0;V<$;V+=4){let te=p[U+V],ne=p[U+V+2];p[I+V]=Math.round(R*te+B*ne),p[I+V+1]=p[U+V+1],p[I+V+2]=Math.round(R*ne-B*te),m[I+V]=m[U+V],l[I+V]=l[U+V],l[I+V+1]=l[U+V+1],l[I+V+2]=l[U+V+2]}g++}return g}var n0="ISOLA_meadow_codec",jx=843271497,t0=11,ri=1<<t0,Fd=1<<23,ai=64,o0=ai+88,Kx=0,Xx=1,Yx=11,Qx=12,Zx=13,Jx=14,e3=24,Ud=32,Vd=Ud+128,$d=Vd+64,jd=$d+48,Id=jd+8;var qd=e=>e>>>1^-(e&1),t3=255/720,Kd=8192,fi=32768,o3=e=>{let t=Math.imul(e^e>>>16^1013904242,73244475);return t=Math.imul(t^t>>>15,739982445),t^=t>>>14,(t>>>8)%65535};function si(e,t,n){e[t]=n-.5,e[t+1]=n+.5}function li(e,t,n,o){return Math.round((n-(e[t]+e[t+1])*.5)*o)}function ii(e,t,n,o,r){let i=li(e,t,n,r),a=n-.5-i*o,c=n+.5-i*o,d=a>e[t]?a:e[t],p=c<e[t+1]?c:e[t+1];return d<p?(e[t]=d,e[t+1]=p,!0):(e[t]=a,e[t+1]=c,!1)}var n3=(e,t)=>e>>t&1&&e>>t+1===0;function e0(e,t,n,o,r,i,a){let c=new Float64Array(2),d=!1;for(let p=0;p<n;p++){if(n3(a,p))continue;if(!d){si(c,0,e[(t+p)*4+o]),d=!0;continue}let m=e[(t+p)*4+o],l=li(c,0,m,i),f=Math.round(l*r+c[0]),s=Math.round(l*r+c[1]);if(m!==f&&(m!==s||s===f)||!ii(c,0,m,r,i))return 0}return 1}function r3(e,t,n){let o=255;for(let i=0;i<n;i++)e[(t+i)*4]<o&&(o=e[(t+i)*4]);let r=0;for(let i=0;i<n;i++)e[(t+i)*4]===o&&(r|=1<<i);return r}function a3(e,t,n,o){let{nb:r,cnt:i,pat:a,root:c}=n,d=0,p=0,m=0;for(let f=0;f<r;f++){if(o.upTo&&n.phase[f]>=o.upTo)continue;let s=i[f]=e.res(Kx,8,i[f]);a[f]=e.res(Xx+(s<9?s:9),0,a[f]),d=c[f*3]=e.res(Yx,d,c[f*3]),p=c[f*3+1]=e.res(Qx,p,c[f*3+1]),m=c[f*3+2]=e.res(Zx,m,c[f*3+2])}let l=new Uint32Array(r+1);for(let f=0;f<r;f++)l[f+1]=l[f]+i[f];Gd(e,n,o,l,!0),t&&Gd(t,n,o,l,!1)}function Gd(e,t,n,o,r){let{nb:i,cnt:a,pat:c,phase:d,pos:p,hf:m,col:l}=t,f=e.enc,s=n.w,u=n.cw,y=n.cs,x=[n.step[0],n.step[2],n.step[1]],E=x.map(_=>1/_),w=new Float64Array(24),v=new Float64Array(32),g=new Float64Array(6),b=new Float64Array(3),S=[];for(let _ of Object.keys(s)){let z=new Float64Array(256);s[_].forEach((T,H)=>{T&&T.forEach((D,L)=>D.forEach((C,A)=>{z[(H*4+L)*8+A]=C}))}),S[_]=z}let M=128,k=128,h=128;for(let _=0;_<i;_++){if(d[_]<Kd!==r)continue;let z=o[_],T=a[_],H=c[_],D=H===0&&T===8?0:1,L=S[H],C=u[H],A=e.res(Jx+(T<9?T:9),3,f?r3(m,z,T):0),P=e.res(e3+D,5,f?e0(p,z,T,0,x[0],E[0],A)|e0(p,z,T,1,x[1],E[1],A)<<1|e0(p,z,T,2,x[2],E[2],A)<<2:0),q=0,W=0,R=0,B=!1;for(let $=0;$<T;$++){let V=(z+$)*4,te=A>>$&1,ne=te&&A>>$+1===0,ee=Ud+(D*8+($<7?$:7))*8;if(ne)p[V]=e.res(ee+6,-q,p[V]),p[V+2]=e.res(ee+6,-R,p[V+2]),p[V+1]=e.res(ee+6,-W,p[V+1]);else{if($===0)b[0]=0,b[1]=0,b[2]=0;else if(L){let ae=w[0],he=w[1],Z=w[2],J=$*32;for(let G=1;G<$;G++){let F=v[G*4],Y=v[G*4+1],fe=v[G*4+2],pe=L[J+G-1],ce=L[J+8+G-1];ae+=pe*F-ce*fe,Z+=pe*fe+ce*F,he+=L[J+16+G-1]*Y+L[J+24+G-1]*v[G*4+3]}b[0]=ae,b[1]=he,b[2]=Z}else b[0]=w[($-1)*3],b[1]=w[($-1)*3+1],b[2]=w[($-1)*3+2];for(let ae=0;ae<3;ae++){let he=V+ae;if(B&&P>>ae&1){let Z=x[ae],J=e.res(ee+3+ae,li(g,ae*2,b[ae],E[ae]),f?li(g,ae*2,p[he],E[ae]):0),G=J*Z+g[ae*2],F=J*Z+g[ae*2+1],Y=Math.round(G),fe=Math.round(F);if(Y===fe)p[he]=Y;else{let pe=(Y+.5-G)/(F-G),ce=pe<0?0:pe>=1?7:Math.floor(pe*8);p[he]=Y+e.res(jd+ce,0,p[he]-Y)}}else p[he]=e.res(ee+ae,Math.round(b[ae]),p[he])}}let Q=p[V],le=p[V+1],ue=p[V+2];if(w[$*3]=Q,w[$*3+1]=le,w[$*3+2]=ue,$){let ae=Q-w[0],he=ue-w[2];v[$*4]=ae,v[$*4+1]=le-w[1],v[$*4+2]=he,v[$*4+3]=Math.sqrt(ae*ae+he*he)}te&&(q+=Q,W+=le,R+=ue),!ne&&(B?(P&1&&ii(g,0,Q,x[0],E[0]),P&2&&ii(g,2,le,x[1],E[1]),P&4&&ii(g,4,ue,x[2],E[2])):(si(g,0,Q),si(g,2,le),si(g,4,ue),B=!0))}let I=-1;for(let $=0;$<T;$++){let V=(z+$)*4,te=A>>$&1,ne=Vd+(D*8+($<7?$:7))*4,ee;if(te&&I>=0)ee=e.res(ne,I,m[V]);else{let Q=-1,le=-1;for(let ae=$-1;ae>=0;ae--){let he=m[(z+ae)*4];if(he>0&&he<255){Q=ae;break}le<0&&(le=ae)}let ue=Q>=0?1:2;if(Q<0&&(Q=le),Q>=0){let ae=Math.round(m[(z+Q)*4]+t3*(w[$*3+1]-w[Q*3+1]));ae=ae<0?0:ae>255?255:ae,ee=e.res(ne+ue,ae,m[V])}else ee=e.res(ne+3,0,m[V])}m[V]=ee,te&&I<0&&(I=ee)}let U=z*4;for(let $=0;$<T;$++){let V=(z+$)*4,te=D*8+($<7?$:7),ne=$d+te*3,ee=C&&C[$],Q,le,ue;if($===0)Q=k,le=M,ue=h;else if(ee){let F=l[U],Y=l[U+1],fe=l[U+2],pe=ee[0],ce=ee[1],K=ee[2];le=F+pe[$-1],Q=Y+ce[$-1],ue=fe+K[$-1];for(let oe=1;oe<$;oe++){let se=U+oe*4;le+=pe[oe-1]*(l[se]-F),Q+=ce[oe-1]*(l[se+1]-Y),ue+=K[oe-1]*(l[se+2]-fe)}}else le=l[V-4],Q=l[V-3],ue=l[V-2];let ae=e.res(ne+1,Math.round(Q),l[V+1]),he=ae-Q,Z=y[te],J=e.res(ne,Math.round(le+Z[0]*he),l[V]),G=e.res(ne+2,Math.round(ue+Z[1]*he),l[V+2]);l[V]=J,l[V+1]=ae,l[V+2]=G,$===0&&(M=J,k=ae,h=G)}}}function Xd(e){let t=0,n=()=>{let a=0,c=0,d;do d=e[t++],a+=(d&127)*2**c,c+=7;while(d&128);return a},o=new Uint32Array(Id*o0),r=new Uint8Array(Id*ri),i=n();for(let a=0;a<i;a++){let c=n(),d=n(),p=0,m=0;for(let l=0;l<d;l++){p+=n();let f=n();o[c*o0+p]=f|m<<16,r.fill(p,c*ri+m,c*ri+m+f),m+=f}}return{fc:o,lut:r}}var ci=class{constructor(t,n,o){this.enc=!1,this.fc=t.fc,this.lut=t.lut,this.buf=n,this.p=4,this.x=(n[0]|n[1]<<8|n[2]<<16|n[3]<<24)>>>0,this.bits=o,this.bp=0,this.acc=0,this.nacc=0}raw(t){for(;this.nacc<t;)this.acc|=(this.bits[this.bp++]|0)<<this.nacc,this.nacc+=8;let n=this.acc&(1<<t)-1;return this.acc>>>=t,this.nacc-=t,n}res(t,n){let o=this.x,r=o&ri-1,i=this.lut[t<<t0|r],a=this.fc[t*o0+i];if(o=(a&65535)*(o>>>t0)+r-(a>>>16),o<Fd){let p=this.buf;do o=(o<<8|p[this.p++])>>>0;while(o<Fd)}if(this.x=o,i<ai)return n+qd(i);let c=i-ai,d=c>>2;return n+qd(((4|c&3)<<d|this.raw(d))+ai-4)}};function Yd(e){let t=e instanceof Uint8Array?e:new Uint8Array(e),n=new DataView(t.buffer,t.byteOffset,t.byteLength);if(n.getUint32(0,!0)!==jx)throw new Error("meadow codec: not a packed meadow (or an older one)");let o=n.getUint32(4,!0),r=JSON.parse(new TextDecoder().decode(t.subarray(8,8+o)));return r.body=8+o,r}function s3(e,t){return{nb:e,nv:t,cnt:new Uint8Array(e),pat:new Uint8Array(e),root:new Int16Array(e*3),phase:new Uint16Array(e),pos:new Int16Array(t*4),hf:new Uint8Array(t*4),col:new Uint8Array(t*4)}}function Qd(e,t,n,o,r,i=!1){let a=s3(n.nb,n.nv);for(let c=0;c<n.nb;c++)a.phase[c]=o3(n.b0+c);return a3(new ci(e,o.rans,o.bits),r?new ci(e,r.rans,r.bits):null,a,t),i&&!r&&Cd(a,Kd,n.b0,i===!0?65536:i),i3(a)}var Zd={position:[4,2,"v"],height:[4,1,"v"],color:[4,1,"v"],root:[4,2,"b"],phase:[2,2,"b"],count:[4,1,"b"],pattern:[4,1,"b"]};function i3(e){let{nb:t}=e,n=new Int16Array(t*4),o=new Uint16Array(t*2),r=new Uint8Array(t*4),i=new Uint8Array(t*4);for(let a=0;a<t;a++)n[a*4]=e.root[a*3],n[a*4+1]=e.root[a*3+1],n[a*4+2]=e.root[a*3+2],o[a*2]=e.phase[a],r[a*4]=e.cnt[a],i[a*4]=e.pat[a];return{position:e.pos.buffer,height:e.hf.buffer,color:e.col.buffer,root:n.buffer,phase:o.buffer,count:r.buffer,pattern:i.buffer}}function r0(e,t,n,o){let r=t instanceof Uint8Array?t:new Uint8Array(t),i=e.body+e.tablesLength+o.a,a={rans:r.subarray(i,i+o.aRans),bits:r.subarray(i+o.aRans,i+o.aRans+o.aBits)},c=null;if(n){let d=n instanceof Uint8Array?n:new Uint8Array(n);c={rans:d.subarray(o.b,o.b+o.bRans),bits:d.subarray(o.b+o.bRans,o.b+o.bRans+o.bBits)}}return{a,b:c}}function a0(e,t){return(t instanceof Uint8Array?t:new Uint8Array(t)).subarray(e.body,e.body+e.tablesLength)}async function Jd({o:e,mat:t,name:n,table:o,meshes:r,homeInverse:i,groundY:a,ground:c,footprint:d,half:p,maxWidth:m,knobs:l,rootQuant:f,windify:s,breathe:u,expanded:y}){let x=e.geometry,E=o.geometry||o.children[0]?.geometry,w=x.userData||{};yt({type:"stage",stage:"expanding"});let v=w.patterns||[],g={root:E.attributes.position,col:E.attributes.color||null,ph:E.attributes._phase,cnt:E.attributes._count,pat:E.attributes._pattern},b=!!x.attributes.color,S=g.root.count,M=x.attributes.position.count,k=performance.now();o.updateWorldMatrix(!0,!1);let h=(o.geometry?o:o.children[0]).matrixWorld,_=new X,z=Uint16Array.from({length:S},(K,oe)=>g.pat.getX(oe)),T=v.map(K=>K.join()===Ts),H=v.map(K=>K.length/3),D=v.map(K=>K.join()===Ts?Xf:K),L=qf(x,e.scale,i,c,d),C=p,{fileStart:A,bph:P,capacity:q}=await Pd(g.cnt,g.ph,C,u),W=new Int16Array(q*4),R=b?null:new Uint8Array(q*3),B=new Uint16Array(q),I=0,U=v.map(K=>Ad(Math.max(...K)+1,K,Ts)),$=[],V=[],te=new Uint32Array(S+1),ne=new Float32Array(S*3);for(let K=0;K<S;K++){(K&16383)===0&&K&&await u({type:"stage",stage:"expanding",frac:.6*K/S});let oe=Math.round(g.root.getX(K)*32767),se=Math.round(g.root.getY(K)*32767),Ee=Math.round(g.root.getZ(K)*32767);_.set(oe,se,Ee).divideScalar(32767).applyMatrix4(h),ne[K*3]=_.x,ne[K*3+1]=_.y,ne[K*3+2]=_.z;let we=A[K+1]-A[K],Re=P[K];if(te[K]=I,P[K]=Re===65535?0:Re,C&&P[K]>=fi)continue;let Te=L(_.x,_.y,_.z,A[K],we,P[K]/65535),Le=Te?we:C?0:we&1;if(!Le)continue;let Me=Te?If(_.x,_.y,_.z,i,a,x.attributes.position,A[K],e.scale):0;Te&&!U[z[K]]&&(Me-=Dd(x.attributes.position,A[K],we,_.y+Me-a(_.x,_.z),e.scale.y)),Te&&U[z[K]]&&($.push(I),V.push(we),Hd(x.attributes.position,A[K],we,_.y,a(_.x,_.z),e.scale)),Te&&(Me-=Bd(x.attributes.position,A[K],we,_.y+Me-a(_.x,_.z),e.scale.y));let Be=se+Math.round(Me*(32767/h.elements[5])),lt=Ld(Te,we===8&&T[z[K]]);for(let Qe=0;Qe<Le;Qe++){let at=(I+Qe)*4;W[at]=oe,W[at+1]=Be,W[at+2]=Ee,W[at+3]=lt,B[I+Qe]=Re}if(R){let Qe=Math.round(g.col.getX(K)*255),at=Math.round(g.col.getY(K)*255),ko=Math.round(g.col.getZ(K)*255);for(let Ft=0;Ft<Le;Ft++)R[(I+Ft)*3]=Qe,R[(I+Ft)*3+1]=at,R[(I+Ft)*3+2]=ko}I+=Le}te[S]=I,A[S]!==M&&console.warn("meadow repack: vertex count mismatch",A[S],M);let ee=K=>te[K+1]>te[K]&&W[te[K]*4+3]!==0;{let K=new X,oe=new xt,se=new X;h.decompose(K,oe,se),Math.abs(oe.w)<.9999&&console.warn("meadow repack: the table node is rotated; roots will be off"),f.c.value.copy(K),f.h.value.copy(se)}x.attributes._height&&!x.attributes._height4&&(x.setAttribute("_height4",x.attributes._height),x.deleteAttribute("_height"));let Q={},le=K=>{let oe=K.isInterleavedBufferAttribute?K.data.array:K.array,se=K.itemSize,Ee=K.isInterleavedBufferAttribute?K.data.stride:se,we=K.isInterleavedBufferAttribute?K.offset:0,Re=new oe.constructor(I*se);for(let Te=0;Te<S;Te++){let Le=te[Te+1]-te[Te];if(!Le)continue;let Me=te[Te]*se,Be=A[Te]*Ee+we;for(let lt=0;lt<Le;lt++,Me+=se,Be+=Ee)for(let Qe=0;Qe<se;Qe++)Re[Me+Qe]=oe[Be+Qe]}return new be(Re,se,K.normalized)},ue=await Od(x.attributes,te,A,u,!C);if(ue){Q.position=ue.position,Wd(ue.position.array,$,V);for(let K=0;K<S;K+=32768)Nd(ue.position.array,W,te[K],te[Math.min(S,K+32768)]),await u()}else for(let[K,oe]of Object.entries(x.attributes))Q[K]=I<M?le(oe):oe;C&&await u(),Q._root3q=new be(W.subarray(0,I*4),4,!0),Q._phase=new be(B.subarray(0,I),1,!0),R&&(Q.color=new be(R.subarray(0,I*3),3,!0));let ae=(K,oe,se)=>K.isInterleavedBufferAttribute?new sa(K.data,K.itemSize,K.offset+oe*K.data.stride,K.normalized):new be(K.array.subarray(oe*K.itemSize,se*K.itemSize),K.itemSize,K.normalized),he=E.userData||{},Z=zd(Q,te,e.scale,h,m,l),J=he.bladeChunks&&he.bladeChunks.length?he.bladeChunks:[{bladeStart:0,bladeCount:S}],G=(K,oe)=>_.set(K[oe],K[oe+1],K[oe+2]).divideScalar(32767).applyMatrix4(h).toArray().map(Math.fround),F=(K,oe,se)=>{if(!K.runs)return Y(oe,se);let Ee=Math.ceil(K.bladeCount/4),we=K.runs.slice(Math.floor((oe-K.bladeStart)/Ee),Math.ceil((se-K.bladeStart)/Ee)),Re=we.map(Le=>G(Le,0)),Te=we.map(Le=>G(Le,3));return{min:[0,1,2].map(Le=>Math.min(...Re.map(Me=>Me[Le]))),max:[0,1,2].map(Le=>Math.max(...Te.map(Me=>Me[Le])))}};function Y(K,oe){let se=1/0,Ee=1/0,we=1/0,Re=-1/0,Te=-1/0,Le=-1/0;for(let Me=K*3;Me<oe*3;Me+=3){let Be=ne[Me],lt=ne[Me+1],Qe=ne[Me+2];se=Math.min(se,Be),Ee=Math.min(Ee,lt),we=Math.min(we,Qe),Re=Math.max(Re,Be),Te=Math.max(Te,lt),Le=Math.max(Le,Qe)}return{min:[se,Ee,we],max:[Re,Te,Le]}}let fe=[];for(let K=0;K<J.length;K++){let oe=J[K],se=oe.bladeStart+oe.bladeCount,{min:Ee,max:we}=F(oe,oe.bladeStart,se),Re=oe.max?[0,1,2].map(Be=>Math.max(oe.max[Be]-we[Be],Ee[Be]-oe.min[Be],0)):[1,1,1],Te=Math.ceil(oe.bladeCount/4),Le=C?te:A,Me=oe.bladeStart;for(;Me<se;){let Be=Me,lt=0;for(;Be<se&&Be-Me<Te;){let Ge=Le[Be+1]-Le[Be];if(lt+Ge>65535)break;lt+=Ge,Be++}Be===Me&&(Be=Me+1);let Qe=1048576,at=Z(Me,Be),{tileOf:ko}=at,Ft=new Float64Array(Be-Me),Qt=0,Rt=0,ir=0;for(let Ge=Me;Ge<Be;Ge++)ee(Ge)&&(Ft[Qt++]=(ko[Ge-Me]*65536+P[Ge])*Qe+(Ge-Me),Rt+=H[z[Ge]]||0,ir+=D[z[Ge]]?.length||0);Ft.subarray(0,Qt).sort();let qo=new Uint16Array(Rt*3+ir),To=new Float32Array(Qt),Go=new Uint32Array(Qt),Ro=new Uint32Array(Qt),lr=Rt*3,dn=te[Me],Ka=te[Be],cr=0,Xa=0,pn=lr;at.first=new Uint32Array(at.groups[0].length+1).fill(Qt),delete at.tileOf;for(let Ge=0;Ge<Qt;Ge++){let hn=Me+Ft[Ge]%Qe,Qa=P[hn];for(;Xa<=ko[hn-Me];)at.first[Xa++]=Ge;let Za=v[z[hn]],Ja=te[hn]-dn;for(let N=0;N<Za.length;N++)qo[cr++]=Ja+Za[N];To[Ge]=Math.fround(Qa/65535),Go[Ge]=cr;let es=D[z[hn]];for(let N=0;N<es.length;N++)qo[pn++]=Ja+es[N];Ro[Ge]=pn}let{min:Ya,max:na}=F(oe,Me,Be);for(let Ge=0;Ge<3;Ge++)Ya[Ge]-=Re[Ge],na[Ge]+=Re[Ge];fe.push({vA:dn,vB:Ka,index:qo,min:Ya,max:na,lodR1:To,lodEnd:Go,slimEnd:Ro,whole:lr,cells:at}),Me=Be}await u({type:"stage",stage:"expanding",frac:.6+.4*(K+1)/J.length})}o.removeFromParent(),E.dispose(),y(),console.info(`meadow repack: ${S} blades, ${I+" of "+M+(C?" verts (phone: half the blades)":" verts")}, ${v.length} patterns, ${fe.length} sub-chunks (uint16) expanded in ${(performance.now()-k).toFixed(0)} ms`),e.updateWorldMatrix(!0,!1);let pe=new X;e.matrixWorld.decompose(new X,new xt,pe),t.vertexColors=!0,t.needsUpdate=!0,s(t,"blade",!0,pe.toArray(),!0,!0,!0);let ce=[];fe.forEach((K,oe)=>{let se=new je;for(let[Re,Te]of Object.entries(Q))se.setAttribute(Re,ae(Te,K.vA,K.vB));ue&&ue.paint(se,K.vA,K.vB),se.setIndex(new be(K.index,1)),K.index=null;let Ee=new Ke;Ee.min.set(...K.min).divide(e.scale),Ee.max.set(...K.max).divide(e.scale),se.boundingBox=Ee,se.boundingSphere=Ee.getBoundingSphere(new po),se.userData=x.userData;let we;oe===0?(we=e,e.geometry=se):(we=new He(se,e.material),we.name=e.name+"_c"+oe,we.userData=e.userData,we.castShadow=e.castShadow,we.receiveShadow=e.receiveShadow,e.parent.add(we),we.position.copy(e.position),we.quaternion.copy(e.quaternion),we.scale.copy(e.scale),r.push(we)),ce.push(we),Xo.push({mesh:we,c:K})}),x.dispose(),console.info(`blades: ${ce.length} frustum-culled sub-chunks`),e.userData.keepPainted=!0,e.userData.shadowRole={material:n,cast:!1,receive:!0,response:"meadow"}}var Aa=-3.52,ep=.812,ui=.28,l3=.015,{abs:c3,floor:tp,max:f3,min:op,round:np}=Math;function u3(e){let t=Et.x[0]+.12,n=Et.x[1]-.12,o=op(Aa-Et.z[0],Et.z[1]-Aa)-.12,r=np((n-t)/ui),i=np((o-.06)/ui),a=new X,c=[],d=[],p=[0,1].map(()=>new Float32Array((r+1)*(i+1)).fill(1/0));for(let[m,l]of e)for(let f=0;f<m.count;f++){a.fromBufferAttribute(m,f).applyMatrix4(l);let s=c3(a.z-Aa),u=tp((a.x-t)/ui),y=tp((s-.06)/ui),x=a.y+ep*s,E=p[a.z>Aa?1:0];for(let w of[u,u+1])for(let v of[y,y+1])w>=0&&w<=r&&v>=0&&v<=i&&(E[v*(r+1)+w]=op(E[v*(r+1)+w],x))}return p.forEach((m,l)=>{let f=c.length/3,s=0;for(let u of m)u<1/0&&(s=f3(s,u));if(s)for(let u=0;u<=i;u++)for(let y=0;y<=r;y++){let x=m[u*(r+1)+y],E=.06+(o-.06)*u/i;if(c.push(t+(n-t)*y/r,(x<1/0?x:s-.25)-ep*E-l3,Aa+(l?E:-E)),y&&u){let w=f+u*(r+1)+y;d.push(w,w-1,w-r-1,w-1,w-r-2,w-r-1)}}}),{pos:c,index:d}}function rp(e,t,n){let o=new ke().copy(n.matrixWorld).invert(),r=[];e.traverse(p=>{let m=p.material?.name,l=p.isMesh&&p.geometry.attributes.position;l&&(m===t.materials.roofPaint1||m===t.materials.roofPaint2)&&(l.array||l.data?.array)&&(p.updateWorldMatrix(!0,!1),r.push([l,o.clone().multiply(p.matrixWorld)]))});let{pos:i,index:a}=u3(r);if(!a.length)return null;let c=new je;c.setAttribute("position",new dt(i,3)),c.setAttribute("normal",new dt(i.map((p,m)=>m%3===1?1:0),3)),c.setIndex(a);let d=new He(c,new so({color:3809557,side:Xe}));return d.name="The boards under the tiles",d.userData.houseWarp=d.userData.keepPainted=!0,n.add(d),d}var m3=({planes:e},{min:t,max:n})=>!!e&&e.every(({normal:{x:o,y:r,z:i},constant:a})=>o*(o>0?t.x:n.x)+r*(r>0?t.y:n.y)+i*(i>0?t.z:n.z)+a>=1e-6),s0=128,lp=2400,ap=2;function d3(e,t=lp){let n=e.geometry,o=n?.attributes.position,r=e.material;return!!(e.isMesh&&!e.isSkinnedMesh&&!e.isInstancedMesh&&!e.isBatchedMesh&&!n.isInstancedBufferGeometry&&e.frustumCulled&&!Array.isArray(r)&&!n.groups.length&&!n.morphAttributes.position&&!n.userData.dynamic&&!e.userData.dynamic&&o&&!o.isGLBufferAttribute&&(o.isInterleavedBufferAttribute?o.data.array:o.array)&&(!n.index||n.index.array)&&(n.index?n.index.count:o.count)>=t*3)}var p3=new ke;function sp(e,t,n,o=e.geometry.attributes.position,r=null){let i=(r?p3.multiplyMatrices(r,e.matrixWorld):e.matrixWorld).elements,a=t?t.length:o.count,c=o.isInterleavedBufferAttribute?o.data.array:o.array,d=o.isInterleavedBufferAttribute?o.data.stride:o.itemSize,p=o.offset||0,m=o.normalized?c instanceof Int16Array?1/32767:c instanceof Uint16Array?1/65535:c instanceof Int8Array?1/127:1/255:1,l=[];for(let f=0;f<a;f+=s0*3){let s=new Ke,{min:u,max:y}=s;for(let x=f,E=Math.min(a,f+s0*3);x<E;x++){let w=(t?t[x]:x)*d+p,v=c[w]*m,g=c[w+1]*m,b=c[w+2]*m,S=i[0]*v+i[4]*g+i[8]*b+i[12],M=i[1]*v+i[5]*g+i[9]*b+i[13],k=i[2]*v+i[6]*g+i[10]*b+i[14];S<u.x&&(u.x=S),S>y.x&&(y.x=S),M<u.y&&(u.y=M),M>y.y&&(y.y=M),k<u.z&&(u.z=k),k>y.z&&(y.z=k)}l.push(s.expandByScalar(n))}return l}function cp(){let e=[],t=new WeakSet,n=[],o={};function r(l,f=.02,s=!1){if(t.has(l)||!d3(l,s||l.userData.houseWarp?1:lp))return null;t.add(l),l.updateWorldMatrix(!0,!1);let u=l.geometry,y=new Map,x=l.matrixWorld.clone(),E=s?.isMatrix4?n.find(v=>v.equals(s))||n[n.push(s.clone())-1]:null;for(let v of new Set([u.index,l.userData.lod?.near,l.userData.lod?.far,...(l.userData.lod?.fine||[]).map(g=>g.index)])){if(v===void 0||v&&!v.array)continue;let g=sp(l,v?v.array:null,f,void 0,E),b=new Ke;for(let S of g)b.union(S),E&&(S.room=!0,S.slack=Math.max(0,f-.02));y.set(v||o,{boxes:g,all:b,bytes:v?v.array.BYTES_PER_ELEMENT:1,count:v?v.count:u.attributes.position.count})}let w={mesh:l,g:u,at:x,levels:y,runs:[],stray:f,indoors:!!s,frame:E,house:!!l.userData.houseWarp,own:l.onBeforeRender!==hr.prototype.onBeforeRender&&!l.userData.early,most:Math.max(...[...y.values()].map(v=>v.boxes.length))};return e.push(w),w}function i(l,f=null){let s=e.find(E=>E.mesh===l),u=l.userData.lod,y=l.geometry.attributes.position;if(!s||!u||!s.at.equals(l.matrixWorld))return;let x=f?{array:f,itemSize:3,count:f.length/3}:y;if(x.isInterleavedBufferAttribute?x.data.array:x.array){for(let E of[u.near,u.far,...(u.fine||[]).map(w=>w.index)])if(E?.array&&!s.levels.has(E)){let w=sp(l,E.array,s.stray,x,s.frame),v=new Ke;for(let g of w)v.union(g),s.frame&&(g.room=!0,g.slack=Math.max(0,s.stray-.02));s.levels.set(E,{boxes:w,all:v,bytes:E.array.BYTES_PER_ELEMENT,count:E.count}),w.length>s.most&&(s.most=w.length,s.runs.length=0)}}}function a(l,f,{whole:s,ranges:u,boxes:y,levels:x},E){let w=e.find(b=>b.mesh===l);if(!w||!w.frame||w.own||!w.levels.has(l.geometry.index))return!1;let v=[],g=new Ke;for(let b=0;b<y.length;b+=6){let S=new Ke;S.min.fromArray(y,b),S.max.fromArray(y,b+3),S.expandByScalar(w.stray),S.room=!0,S.slack=Math.max(0,w.stray-.02),v.push(S),g.union(S)}return w.levels.set(f,{boxes:v,all:g,bytes:f.array.BYTES_PER_ELEMENT,count:s,ranges:u,levels:x,errors:E}),v.length>w.most&&(w.most=v.length,w.runs.length=0),l.geometry.setIndex(f),l.geometry.setDrawRange(0,s),!0}let c={starts:new Int32Array(1),counts:new Int32Array(1),count:0,drawn:0};function d(l,f,s,u,y=null,x=0){let{mesh:E,g:w,at:v}=l,g=E.geometry===w?l.levels.get(w.index||o):null;if(!g||!E.frustumCulled||!v.equals(E.matrixWorld))return null;let{count:b}=g,S=l.runs[f]||={starts:new Int32Array(l.most),counts:new Int32Array(l.most),count:0,drawn:0},M=Math.max(0,w.drawRange.start),k=Math.min(b,M+w.drawRange.count),h=y?y.grain:0;return x&&S.sight===x&&S.level===g&&S.block===u&&S.grain===h&&S.from===M&&S.upto===k?S.said:(S.sight=x,S.level=g,S.block=u,S.grain=h,S.from=M,S.upto=k,S.said=p(l,g,S,s,u,y,M,k))}function p(l,f,s,u,y,x,E,w){let{boxes:v,bytes:g}=f;if(s.count=s.drawn=0,!u.intersectsBox(f.all))return s;let b=m3(u,f.all);if(y?.apart?.(f.all)&&(y=null),l.own)return v.some(_=>(b||u.intersectsBox(_))&&!(y&&y.hides(_)))?null:c;if(f.ranges){let{ranges:_,levels:z,errors:T}=f,H=0,D=-1;for(let L=0;L<v.length;L++){let C=v[L];if(!(b||u.intersectsBox(C))||y&&y.hides(C))continue;let A=0;if(x){let W=Math.max(C.min.x-x.x,0,x.x-C.max.x),R=Math.max(C.min.y-x.y,0,x.y-C.max.y),B=Math.max(C.min.z-x.z,0,x.z-C.max.z),I=Math.sqrt(W*W+R*R+B*B)*x.grain;for(;A<T.length&&T[A]<=I;)A++}let P=_[(L*z+A)*2],q=_[(L*z+A)*2+1];q&&(P===D?s.counts[H-1]+=q:(s.starts[H]=P*g,s.counts[H++]=q),D=P+q,s.drawn+=q)}return s.count=H,s}let S=s0*3,M=0,k=-ap-2,h=0;for(let _=Math.floor(E/S),z=Math.min(v.length,Math.ceil(w/S));_<z;_++){if(!(b||u.intersectsBox(v[_]))||y&&y.hides(v[_]))continue;let T=Math.max(E,_*S),H=Math.min(w,(_+1)*S);M&&_-k<=ap+1?s.counts[M-1]+=H-h:(s.starts[M]=T*g,s.counts[M++]=H-T),k=_,h=H}s.count=M;for(let _=0;_<M;_++)s.drawn+=s.counts[_];return s}return{add:r,boxesNow:l=>e.find(s=>s.mesh===l&&!s.frame)?.levels.get(l.geometry.index||o)?.boxes||null,has:l=>e.some(f=>f.mesh===l),levelsOf:i,graded:a,pass:d,bodies:e}}var ip={path_shale:.3,"The log store":.05,"The garden tools":.05,"The boat gear":.05,path_grass:1,wall_grass:1,front_border:1};function Ha(e,t){if(!e.isMesh)return 0;if(e.name.startsWith("seedheads_")||e.name.startsWith("reedbed_"))return 1;if(ip[e.name])return ip[e.name];let n=e.material?.name||"";return e.userData.houseWarp?.22:n===t.materials.pier||n==="WEB_island_mat"?.15:e.name.includes(t.substrings.bench)?.06:0}var{PI:kn,abs:fp,asin:up,atan2:mp,cos:h3,floor:dp,hypot:pp,max:Qn,min:jr,sin:v3,tan:hp}=Math,i0=.5*kn/180,l0=.4,x3=.3,vp=3200,xp=-.4,gp=.3;function yp(e){let{N:t,x0:n,z0:o,cw:r,ch:i,h:a}=e,c=new Float32Array(t*t).fill(-9);for(let m=0;m<t-1;m++)for(let l=0;l<t-1;l++){let f=m*t+l;c[f]=jr(a[f],a[f+1],a[f+t],a[f+t+1])}let d=n+t*r,p=o+t*i;return function(l,f){let s=l.matrixWorld.elements,u=l.projectionMatrixInverse.elements,y=s[12],x=s[13],E=s[14],w=mp(-s[10],-s[8]),v=0,g=0,b=-kn/2,S=kn/2;if(!(x>1))return!0;for(let T=0;T<16;T++){let H=T%4/2-1,D=[H,1,-H,-1][T>>2],L=[-1,H,1,-H][T>>2],C=u[0]*D+u[8]*1+u[12],A=u[5]*L+u[9]*1+u[13],P=s[0]*C+s[4]*A-s[8],q=s[1]*C+s[5]*A-s[9],W=s[2]*C+s[6]*A-s[10],R=up(q/pp(P,q,W));if(fp(R)>1.35)return!0;let B=mp(W,P)-w;B>kn&&(B-=2*kn),B<-kn&&(B+=2*kn),v=jr(v,B),g=Qn(g,B),b=Qn(b,R),S=jr(S,R)}if(fp(up(-s[9]))>1.2||g-v>kn)return!0;if(S=Qn(S-.06,-1.5),b+=.06,v-=i0,g+=i0,S>=0)return!1;let M=Qn(0,(x-gp)/hp(-S)-l0),k=b<-.002?jr(vp,(x-xp)/hp(-b)):vp,h=-1,_=0,z=0;for(let T=w+v;;T+=i0){let H=h3(T),D=v3(T),L=M;for(;L<k;L+=l0){let A=y+H*L,P=E+D*L;if(A<n||P<o||A>=d||P>=p||!(c[Qn(0,dp((P-o)/i-.5))*t+Qn(0,dp((A-n)/r-.5))]>x3))break}let C=L<k?Qn(.1,L-l0):k;if(h>=0&&(C<k||h<k)){if(!f)return!0;let A=jr(C,h);for(let P of[xp,gp])for(let q of[A,k])for(let[W,R]of[[H,D],[_,z]]){if(!f.through(y+W*q,P,E+R*q))return!0;let B=jr(1,2*l.near/pp(q,P-x));if(f.through(y+W*q*B,x+(P-x)*B,E+R*q*B))return!0}}if(h=C,_=H,z=D,T>w+g)return!1}}}var{abs:mi,atan2:di,ceil:wp,cos:c0,floor:Da,max:Ba,min:g3,PI:f0,sin:u0,sqrt:bp}=Math,pi=(e,t)=>bp(e*e+t*t),no=300,Kr=.5,y3=84,Tn=wp(y3/Kr),w3=.06,b3=.1,m0=.06,S3=.2,_3=0;function Sp(e,t=.02){let{N:n,x0:o,z0:r,cw:i,ch:a,h:c}=e,d=new Float32Array(no*Tn),p=new Float32Array(no),m=NaN,l=0,f=0,s=0,u=2*f0/no,y=0,x=!0,E=0,w=new Float64Array(n*n).fill(-9);for(let z=0;z<n-1;z++)for(let T=0;T<n-1;T++){let H=z*n+T;w[H]=g3(c[H],c[H+1],c[H+n],c[H+n+1])}let v=new Float64Array(Tn),g=new Float64Array(Tn),b=new Int32Array(no);function S(z){b[z]=E;let T=n-1,H=t+w3,D=c0(s+z*u),L=u0(s+z*u),C=-1/0,A=x,P=0;for(let q=0,W=z*Tn;q<Tn;q++,W++){let R=v[q],B=Da((m+D*R-o)/i-.5),I=Da((f+L*R-r)/a-.5),U=B<0||I<0||B>=T||I>=T?-9:w[I*n+B];if(U<H)C=-1/0,A=!1;else{let $=(U-b3-l)/g[q];$>C&&(C=$),A&&(P=g[q])}d[W]=C}p[z]=P}function M(z){if(!(z.y<t-.2))return!1;if(mi(z.x-m)+mi(z.y-l)+mi(z.z-f)<m0)return!0;m=z.x,l=z.y,f=z.z,E=++_3;let T=o+n*i,H=r+n*a;if(y=Da(pi(Ba(o-m,0,m-T),Ba(r-f,0,f-H))/Kr)*Kr,x=y<4,s=-f0,u=2*f0/no,!x){let D=di((r+H)/2-f,(o+T)/2-m),L=c0(D),C=u0(D),A=0;for(let P of[o-m,T-m])for(let q of[r-f,H-f])A=Ba(A,mi(di(L*q-C*P,L*P+C*q)));s=D-A,u=2*A/(no-1)}for(let D=0;D<Tn;D++)v[D]=y+(D+.5)*Kr,g[D]=y+(D+1)*Kr;return!0}function k(z){return z.bank>>1!==E&&(z.bank=E*2+(_(z)?1:0)),(z.bank&1)===1}let h={hides(z){return z.rim>>1!==E&&(z.rim=E*2+(_(z,S3)?1:0)),(z.rim&1)===1}};function _({min:z,max:T},H=0){let D=Ba(z.x-m,0,m-T.x),L=Ba(z.z-f,0,f-T.z),C=pi(D,L)-m0,A=Da((C-y)/Kr)-2;if(A<0||A>=Tn)return!1;let P=(z.x+T.x)/2-m,q=(z.z+T.z)/2-f,W=di(q,P),R=pi(T.x-z.x,T.z-z.z)/2,B=pi(P,q);if(B<2*R)return!1;let I=R/bp(B*B-R*R),U=B+R,$=(T.y+H-l+m0)/C,V=x?W-s:di(u0(W-s-u*no/2),c0(W-s-u*no/2))+u*no/2,te=Da((V-I)/u)-1,ne=wp((V+I)/u)+1;if(!x&&(te<0||ne>=no))return!1;for(let ee=te;ee<=ne;ee++){let Q=(ee%no+no)%no;if(b[Q]!==E&&S(Q),!(d[Q*Tn+A]>$)||p[Q]&&U>p[Q]-1)return!1}return!0}return{from:M,hides:k,things:h}}function E3(e,t){let n=e.index.array,o=n.length/3,r=new Float32Array(o);for(let m=0;m<o;m++)r[m]=t(n[m*3]);let i=4096,a=new Uint32Array(i+1),c=m=>Math.min(i-1,Math.max(0,m*i|0));for(let m=0;m<o;m++)a[c(r[m])+1]++;for(let m=0;m<i;m++)a[m+1]+=a[m];let d=new(e.attributes.position.count>65535?Uint32Array:Uint16Array)(n.length),p=new Float32Array(o);for(let m=0;m<o;m++){let l=a[c(r[m])]++;d[l*3]=n[m*3],d[l*3+1]=n[m*3+1],d[l*3+2]=n[m*3+2],p[l]=r[m]}return e.setIndex(new be(d,1)),p}var M3=(e,t)=>{let n=0,o=e.length;for(;n<o;){let r=n+o>>1;e[r]>t?o=r:n=r+1}return n*3},Wa=(e,t,n)=>{let o=Math.min(Math.max((n-e)/(t-e),0),1);return o*o*(3-2*o)};function _p({keep:e=.76,mirrorKeep:t=.76,scale:n=1,mirrorScale:o=1,far:r=null}){let i={uLeafKeep:{value:e},uLeafScale:{value:n}},a=null,c=null,d=e,p=n,m=null,l=0;function f(y,x,E=!1){let w=y.geometry.index.count;if(m=E?Wu(y.geometry,x,e):null,c=m?null:E3(y.geometry,x),a=y,s(d,p),m){let v=null,g=y.geometry;y.onBeforeShadow=()=>{v={...g.drawRange},Ll(g,m,d,1,!0)},y.onAfterShadow=()=>{v&&g.setDrawRange(v.start,v.count),v=null}}console.info(`leaf cards: ${w/3} triangles sorted by seed; the main pass draws ${(y.geometry.drawRange.count/w*100).toFixed(0)} %`)}function s(y,x,E=!1){i.uLeafKeep.value=y,i.uLeafScale.value=x,m?Ll(a.geometry,m,y,l,E):a&&a.geometry.setDrawRange(0,M3(c,y))}function u(y,x=0){if(l=r?Wa(10,17,y)+Wa(18,30,y):Wa(Math.max(10,.017*x),Math.max(18,.034*x),y)+Wa(Math.max(28,.049*x),Math.max(52,.096*x),y),p=n*(1+.15*Math.min(l,1)+.33*Math.max(l-1,0)),r){let E=Wa(r.from,r.to,y);d=e+(r.keep-e)*E,p=Math.min(p,1.5)*(1+((r.scale||1)-1)*E)}return d}return{uniforms:i,attach:f,update:u,main:()=>s(d,p),mirror:()=>s(Math.min(t,d*(t/e)),r?p:o,!0),keep:e}}var Ep=!1;function sn(e,t=!0){t&&!Ep&&(Ep=!0,yt({type:"error",message:e}));let n=document.getElementById("loading");n||(n=document.createElement("div"),n.id="loading",document.body.appendChild(n)),n.style.opacity=1,n.classList.add("failed"),n.textContent=e+" ";let o=document.createElement("button");o.textContent="Try again",o.style.font="inherit",o.style.marginLeft="8px",o.addEventListener("click",()=>location.reload()),n.appendChild(o)}function Mp(){let e=document.getElementById("loading");return!!e&&e.isConnected&&e.style.opacity!=="0"}function zp(e,t=()=>!1){addEventListener("error",()=>{Mp()&&sn("The island could not load.")}),addEventListener("unhandledrejection",()=>{Mp()&&sn("The island could not load.")}),e.domElement.addEventListener("webglcontextlost",n=>{n.preventDefault(),sn("The graphics context was lost.",!t())}),e.domElement.addEventListener("webglcontextrestored",()=>{location.reload()})}function kp(e,t=6e3){let n=document.createElement("div");n.textContent=e,Object.assign(n.style,{position:"fixed",left:"50%",bottom:"18px",transform:"translateX(-50%)",color:"#efe9dc",font:"12px ui-monospace, Menlo, monospace",opacity:"0.85",pointerEvents:"none",textShadow:"0 1px 3px rgba(20,20,40,.7)",transition:"opacity .6s"}),document.body.appendChild(n),setTimeout(()=>{n.style.opacity="0",setTimeout(()=>n.remove(),700)},t)}function Tp(e,{phone:t,still:n,off:o,plain:r,ktx2Code:i,withTextures:a,decodeWorkers:c,room:d,letGo:p}){let m=t?2131348:2154468,l,f=!1;e.prefetch=()=>{if(f||n||!window.caches||document.hidden||navigator.connection?.saveData)return;f=!0;let s=Vf(t);t&&i().catch(()=>{}),l=caches.open("isola-world").then(async u=>{if(await u.match(s))return null;let y=await fetch(s,{priority:"low"});if(!y.ok)return null;let x=0,w=await(y.body&&typeof TransformStream=="function"?new Response(y.body.pipeThrough(new TransformStream({transform(v,g){x+=v.byteLength,e.state==="loading"&&(e.progress=Math.max(e.progress||0,.55*Math.min(x/m,1))),g.enqueue(v)}}))):y).blob();return w.size!==m?null:(u.put(s,new Response(w)).catch(()=>{}),w)}).catch(()=>null),l.then(()=>setTimeout(()=>{l=null},15e3))},e.load=async()=>{if(e.state!=="idle"||o)return;e.state="loading",e.t0=performance.now();let s=e.T={};e.progress=0;let u=l;l=null;let y,x=r;try{y=c();let E=import("./interior-6YNZ7XTW.js");E.catch(()=>{}),t&&(x=await a());let{loadInterior:w}=await E;await w({...d(),approaching:u,loader:x,phone:t,marks:s,onProgress:v=>{e.T===s&&e.state==="loading"&&(e.progress=Math.max(e.progress,v))}}),e.state="ready",window.INTERIOR_READY=!0,console.info(`house: in ${Math.round(performance.now()-e.t0)} ms`),e.pending&&(Ao().show("100%",null),window.HOUSE_WALK.enter())}catch(E){e.state="failed",Ao().hide(),console.error("the house failed to load",E)}finally{e.pending&&(e.pending=!1,p()),y?.(),x!==r&&x.ktx2Loader.dispose()}}}var hi=8;function Rp({groundY:e,every:t=.2,radius:n=.7,fade:o=1.5}){let r=Array.from({length:hi},()=>new tt(0,0,-1e4,0)),i={uPart:{value:r},uPartNow:{value:0},uPartOn:{value:1},uPartBox:{value:new tt(1,1,-1,-1)}},a=-1e9,c=NaN,d=NaN,p=()=>{for(let l of r)l.set(0,0,-1e4,0);a=-1e9};function m(l,f){if(i.uPartNow.value=f,Math.hypot(l.x-c,l.z-d)>2.5&&p(),c=l.x,d=l.z,l.y-e(l.x,l.z)>2.6)r[0].w=0;else{if(f-a>t&&r[0].w>0&&Math.hypot(l.x-r[1].x,l.z-r[1].y)>.05){for(let u=hi-1;u>1;u--)r[u].copy(r[u-1]);r[1].set(l.x,l.z,f,1),a=f}r[0].set(l.x,l.z,f,1)}let s=i.uPartBox.value;s.set(1e9,1e9,-1e9,-1e9);for(let u of r)u.w>0&&f-u.z<o&&(s.x=Math.min(s.x,u.x-n),s.y=Math.min(s.y,u.y-n),s.z=Math.max(s.z,u.x+n),s.w=Math.max(s.w,u.y+n))}return{uniforms:i,update:m,clear:p,on:i.uPartOn}}var vi=(e=.7,t=1.5)=>`
uniform vec4 uPart[${hi}]; uniform float uPartNow, uPartOn; uniform vec4 uPartBox;
vec2 partPush(vec2 xz) {
  if (uPartOn < .5 || any(lessThan(xz, uPartBox.xy)) || any(greaterThan(xz, uPartBox.zw))) return vec2(0.);
  vec2 push = vec2(0.); float best = 0.;
  for (int i = 0; i < ${hi-1}; i++) {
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
`;var Lp=3,zt=1,p0={desk:2.65,phone:4.4},Ap={desk:1.45,phone:1.18},Hp=(e,t="desk")=>Math.pow(p0[t]/Math.max(e,p0[t]),Ap[t]),d0=26,T3={desk:[[2.4,6],[3.8,5],[6,4],[9,4],[13,3],[18,3],[26,2]],phone:[[2.5,5],[4.4,4],[5.8,3],[7.6,3],[10.5,2],[16,2],[25,2]]},h0={desk:2300,phone:2e3},gi=32,R3=(e,t,n)=>Math.ceil(Math.min(t.blades,Math.ceil(h0[n]*Hp(Math.max(0,e-.12),n)))/gi),L3=e=>T3[e].map(([t,n],o,r)=>{let i=o?r[o-1][0]:0;return{to:t,pairs:n,from:i,blades:Math.ceil(h0[e]*Hp(i,e))}});function Dp(e,t,n,o=320){let r=new Uint16Array(o*o*4),i=aa.toHalfFloat;for(let c=0,d=0;c<o;c++)for(let p=0;p<o;p++){let m=e.x+(p+.5)/o*e.z,l=e.y+(c+.5)/o*e.w,f=t(m,l);r[d++]=i(f),r[d++]=i(f>-.06?Math.max(-.5,Math.min(1,n(m,l))):-.5),r[d++]=i(Wf(m,l)[0]),r[d++]=i(Nf(m,l))}let a=new xn(r,o,o,dr,vn);return a.magFilter=a.minFilter=Jt,a.generateMipmaps=!1,a.needsUpdate=!0,a.name="turf-map",a}var A3={x:[3.04,6.36],z:[.8,1.62]},H3={x:[.44,1.3],z:[.8,1.35]},D3=`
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
  float t=mix(pointAt(position.x,own_),pointAt(position.x,next_),ease_), wedge=own_<2.5?1.:next_<2.5?ease_:0., side=position.y; int n=int(aSquare.w)+gl_VertexID/(2*int(own_)); float rank=(float(n)+.5)/uMost;
  gl_Position=vec4(2.,2.,2.,1.); vC=vec3(0.); vEdge=vec2(0.); vAcross=side;

  // blades in five stand loose, and the rest belong to one of the square's ${d0} tufts, which lie anywhere, over its edge too: a few broad and full, most small.
  ivec2 plot=ivec2(aSquare.xy); vec3 h=lots(ivec3(n,plot)), g=lots(ivec3(n,plot)+ivec3(0,911,377));
  int whose=int(g.x*g.x*${d0}.); vec3 tuft=lots(ivec3(whose,plot)+ivec3(5003,0,0)), t2=lots(ivec3(whose,plot)+ivec3(7001,0,0));
  vec2 heart=aSquare.xy+fract(aSquare.z*1.37+(float(whose)+1.)*vec2(.7548776662,.5698402910))+.34*(t2.xy-.5), from; float wide=mix(.135,.040,sqrt(float(whose)/${d0}.))*(.6+.8*t2.z), turn=6.2831853*g.y;
  vec2 root=aSquare.xy+fract(aSquare.z+(float(n)+1.)*vec2(.7548776662,.5698402910))+.10*(h.xy-.5);
  vec2 stand=root;
  if(g.z>.26){ stand=heart; from=wide*pow(h.x,.62)*vec2(cos(turn),sin(turn)); root=heart+from; } else { from=vec2(0.); tuft=vec3(h.y,h.z,.55*g.x+.15); }
  vec2 off=root-cameraPosition.xz; vec4 soil=texture2D(uTurf,(root-uGroundBox.xy)/uGroundBox.zw);
  float d=length(vec3(off,cameraPosition.y-soil.r)), share=pow(uFull/max(length(vec3(clamp(root,aSquare.xy,aSquare.xy+1.)-cameraPosition.xz,cameraPosition.y-soil.r)),uFull),TURF_FALL);


  #ifdef EASED
  float grow=clamp((share-rank)/(.90*share),0.,1.)*(1.-smoothstep(.62,1.,d/uReach)), seen=smoothstep(0.,.56,grow);
  #else
  float grow=clamp((share-rank)/(.55*share),0.,1.)*(1.-smoothstep(mix(.55,DAY_REACH,byDay()),1.,d/uReach)), seen=smoothstep(0.,.7,grow);
  #endif
  if(grow<=0.||soil.g<=.01)return;
  float sink, slim, held=groundBladeScale(root,d,sink,slim);

  vec2 trod=footTraffic(root); float worn=dot(trod,vec2(.69,.31)), tough=.55*tuft.y+.45*h.x, over_=0., in_=worn>.002?walkEdge(root):-1.; vec2 off_=vec2(0.);

  if(worn>.004){ vec2 rise_=vec2(dot(footTraffic(root+vec2(.12,0.)),vec2(.69,.31)),dot(footTraffic(root+vec2(0.,.12)),vec2(.69,.31)))-worn; float steep=length(rise_); over_=smoothstep(.004,.030,steep); off_=rise_/max(steep,1e-4); }
  if(in_>-.36){ if(in_>.030*tough-.012)return; held=mix(1.,.62,smoothstep(-.34,-.03,in_))*(.80+.40*tuft.y); sink=0.; }
  float rim=turfRim(root,soil.r,tuft.y); if(rim<.05)return;

  float mass=turfMass(stand,.10), draw=mix(fract(h.x*7.31+g.y*3.7),fract(tuft.y*5.31+t2.z),TUFT_SAYS);
  float day_=greenSun(stand); mass=mix(mass,1.,.82*day_);

  float kind=fract(t2.y*7.13+t2.x*3.1), fine_=step(.52,kind)*step(kind,.74), arch=step(.74,kind)*step(kind,.86)*(1.-smoothstep(.0,.004,worn)), leaf=step(.93,kind);

  float swell=soil.b, hill=sceneTurfHill(root);
  float L=(.275+.110*h.x)*(.66+.36*tuft.z*tuft.z+.18*tuft.x)*(.70+.50*swell)*mix(.74,1.12,hill)*held*(1.-.34*over_)*smoothstep(.0,.07,soil.g)*mix(mix(.46,1.16,tuft.x*tuft.x),1.,smoothstep(.10,.42,soil.g))*mix(.94,1.,smoothstep(.05,.36,soil.r))*mix(.86,1.06,rim*(2.-rim));

  vec2 home_=vec2(.6436*root.x-.7654*(root.y+1.),.7654*root.x+.6436*(root.y+1.)); float bank_=max(${[A3,H3].map(({x:e,z:t})=>`min(min(home_.x-(${e[0].toFixed(2)}),${e[1].toFixed(2)}-home_.x),min(${t[1].toFixed(2)}-home_.y,home_.y-${(t[0]-.4).toFixed(2)}))`)});
  L*=1.-.57*smoothstep(0.,.17,bank_+.07*(t2.y-.5));
  L*=mix(.54,1.,draw)*(1.-.26*fine_+.30*arch-.52*leaf)*mix(.80,1.,mass);

  float low_=fract(g.z*41.7+h.x*3.1), long_=step(.917,fract(h.y*23.3+g.y*7.7))*(1.-fine_)*(1.-leaf)*(1.-smoothstep(0.,.004,worn));
  #ifdef EASED
  L*=mix(.52,1.,smoothstep(0.,.42,low_));
  #else
  L*=mix(.50,1.,smoothstep(0.,.34,low_));
  #endif
  L*=1.+.24*long_; L*=mix(1.,1.38,smoothstep(.45,.9,held)*(1.-over_)*smoothstep(.30,.60,soil.g));

  if(L<mix(mix(.045,.022,smoothstep(.55,.95,rim)),.012,smoothstep(.06,.14,soil.r)))return;


  vec4 foot_=projectionMatrix*viewMatrix*vec4(root.x,soil.r+sink,root.y,1.); float far_=2.6*L+.12; vec2 out2_=abs(foot_.xy)-foot_.w-far_*(1.+vec2(length(vec2(projectionMatrix[0][0],projectionMatrix[2][0])),length(vec2(projectionMatrix[1][1],projectionMatrix[2][1]))));
  if(max(out2_.x,out2_.y)>0.)return;

  float a=${Pf.toFixed(3)}+.42*sin(.21*root.x+.13*root.y)+.30*sin(.37*root.y-.16*root.x+1.7)+COMBED*(.55*(t2.x-.5)+.95*(h.z-.5))+1.25*(gpNoise(stand*1.55+41.)-.5)+.35*(t2.x-.5); vec2 own=vec2(cos(a),sin(a)), out_=from/max(length(from),.001), way=normalize(own+.22*out_*smoothstep(.0,.05,length(from))+.001);
  float bend=.46+.42*h.y*h.y*COMBED+.22*tuft.x+.26*arch+.22*long_;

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
  broad*=grow*(2.-grow)*(1.+.40*over_)*mix(.38,1.,smoothstep(.03,.17,L));

  float bare=smoothstep(-.02,.05,in_)*(1.-smoothstep(.02,.36,t)); broad*=1.-.25*bare;
  broad=max(broad,.55*uPx*d*(1.-smoothstep(.75,1.,t))*smoothstep(0.,.5,grow));
  broad*=mix(.30,1.,smoothstep(.35,1.9,d));
  at.xz+=normalize(mix(flat_,cross_,.62))*side*broad;
  gl_Position=projectionMatrix*viewMatrix*vec4(at,1.);

  vec3 c=mix(vec3(.205,.375,.100),vec3(.330,.455,.125),.55*h.y+.45*tuft.y); c=mix(c,vec3(.52,.47,.20),step(.990,h.x)*.55*mass*mass);
  vec2 sod_=root-off_*.34*over_; c=groundPaint(sceneMeadowPigment(c,sod_),sod_); c=poolSun(c,day_);

  float light_=smoothstep(.60,.66,mix(.80,1.,mass)*draw), mid_=smoothstep(.39,.45,draw+.06*mass);
  float deep=look.y, thick=smoothstep(.10,.45,held)*(1.-.75*smoothstep(.35,.95,d/uReach)), most=mix(.86,1.,thick)*seen;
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

    vec3 ramp=mix(mix(vec3(.34,.42,.40),mix(vec3(1.02,1.03,1.),vec3(1.24,1.22,1.06),glow_),smoothstep(.10,.56,t)),mix(vec3(1.50,1.50,1.32),mix(vec3(2.02,1.86,1.12),vec3(1.62,1.56,1.14),bank_),glow_),smoothstep(.56,.94,t))*mix(mix(1.08,1.,mid_),.95,max(light_,.7*long_));
    #endif
    vC*=mix(vec3(1.),ramp*(1.-ARCH*arch*mix(.45,1.,up_)),stand_); }
  float afar_=smoothstep(1.5,15.,d)*smoothstep(0.,.30,grow)*calm_, lot_=.7*fract(tuft.x*5.7+t2.y*3.3)+.3*h.x-.35*long_; vC*=mix(vec3(1.),mix(mix(vec3(.48,.54,.60),mix(vec3(.62,.68,.68),vec3(.34,.39,.33),day_),smoothstep(.2,.7,mass)*lit),mix(vec3(2.75,2.45,1.75),mix(vec3(1.42,1.34,1.06),vec3(1.66,1.55,1.15),day_),smoothstep(.2,.7,mass)*lit),smoothstep(.42,.60,lot_))*mix(mix(.70,.90,smoothstep(.2,.7,mass)*lit),1.30,t),afar_);

  float dusk_=atDusk(uHourAt);
  #ifdef EASED
  const float up_=.55;
  #else
  const float up_=.45;
  #endif
  if(dusk_>.003){ float loose=clamp(duskLoose(root)+.5*(tuft.y-.5),0.,1.);
    float deep_=1.-smoothstep(.05,.24,dot(vC,vec3(.2126,.7152,.0722))); vC*=1.+up_*dusk_*seen*(.25+.65*loose+deep_*(1.5+.7*loose))*smoothstep(.10,.55,t); vC=mix(vC,vec3(.45,.385,.54)*(.60+.55*h.y),dusk_*seen*max(loose,.62*deep_)*smoothstep(.30,.76,t)*step(.36,fract(h.z*9.7+g.x))*.84); }
}
`,B3=`
varying vec3 vC; varying vec2 vEdge; varying float vAcross;
void main(){

  float w=max(fwidth(vAcross),1e-4), fold=smoothstep(-w,w,vAcross-.08), rim=smoothstep(-w,w,vAcross-.58);
  float lock=(1.-smoothstep(.10,.30,w))*smoothstep(.30,.52,abs(fract(vAcross*1.45+.30)-.5));
  gl_FragColor=vec4(vC*(1.-.13*vEdge.y*(1.-fold)+.42*vEdge.x*rim)*(1.-.34*lock),1.);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}
`,W3=[],xi=[],N3=(e,t)=>e.d<t.d?-1:e.d>t.d?1:0;function P3(e,t,n,o,r){for(let i=0;i<e.length;i++){let{normal:a,constant:c}=e[i];if(!(a.x*(t+(a.x>0?zt+.35:-.35))+a.y*(a.y>0?r+.35:o)+a.z*(n+(a.z>0?zt+.35:-.35))+c>0))return!1}return!0}function O3(e,t){let n=e.image.width,o=e.image.data,r=aa.fromHalfFloat,i=s=>Math.floor((t.x+(s+.5)/n*t.z)/zt),a=s=>Math.floor((t.y+(s+.5)/n*t.w)/zt),c=i(0),d=a(0),p=i(n-1)-c+1,m=a(n-1)-d+1,l=new Float64Array(p*m).fill(1/0),f=new Float64Array(p*m).fill(-1/0);for(let s=0;s<n;s++)for(let u=0;u<n;u++){let y=(s*n+u)*4,x=r(o[y]);if(r(o[y+1])<=0||x<.05)continue;let E=(i(u)-c)*m+a(s)-d;l[E]=Math.min(l[E],x),f[E]=Math.max(f[E],x)}return{a:c,c:d,w:p,h:m,low:l,high:f}}function C3(e,t,n,o,r){let{a:i,c:a,w:c,h:d,low:p,high:m}=o,l=n.at(-1).to,f=0,s=Math.max(i,Math.floor((e.x-l)/zt)),u=Math.min(i+c-1,Math.floor((e.x+l)/zt)),y=Math.max(a,Math.floor((e.z-l)/zt)),x=Math.min(a+d-1,Math.floor((e.z+l)/zt));for(let E=s;E<=u;E++)for(let w=y;w<=x;w++){let v=E*zt,g=w*zt,b=Math.max(v-e.x,0,e.x-v-zt),S=Math.max(g-e.z,0,e.z-g-zt);if(b*b+S*S>l*l*1.0001)continue;let M=(E-i)*d+w-a,k=p[M],h=m[M];if(h<k)continue;let _=Math.max(k-e.y,0,e.y-h),z=Math.sqrt(b*b+_*_+S*S);if(z>=l||t&&!P3(t,v,g,k,h))continue;let T=W3[f]||={x:.5,z:.5,d:.5,level:0},H=0;for(;H<n.length&&!(z<n[H].to);)H++;T.x=v,T.z=g,T.d=z,T.level=H,xi[f++]=T}xi.length=f,xi.sort(N3);for(let E=0;E<f;E++)r(xi[E]);return f}var F3=(e,{from:t,to:n})=>{let o=Math.max(t,.4*n),r=Math.min(1,Math.max(0,(e-o)/(.99*n-o)));return r*r*(3-2*r)};function Bp(e,t,n,o){t.uTurf.value=n;let r=L3(e),i=new Pn,a=new ke,c=new Lt,d=new ze;i.name="fine_turf";let p=new ot({side:Xe,defines:{SHADE_AT_POINTS:1,TURF_FALL:Ap[e].toFixed(3),FOOT_SUN:e==="phone"?"vec3(.27,.44,.33)":"vec3(.34,.52,.36)",DAY_REACH:e==="phone"?".55":".68",TUFT_SAYS:e==="phone"?".34":".45",ARCH:e==="phone"?".42":".12",COMBED:e==="phone"?".62":"1.",...e==="phone"?{EASED:1}:{}},vertexShader:wn+Ko+xs+vi()+Ir+bm+Xs+D3,fragmentShader:B3,uniforms:{...t,uMost:{value:h0[e]},uReach:{value:r.at(-1).to},uFull:{value:p0[e]},uPx:{value:.001}}});p.name="fine turf";let m=O3(n,o),l=(w,v)=>(Math.round(w/zt)-m.a)*m.h+Math.round(v/zt)-m.c,f=r.map((w,v)=>{let g=new Oc,b=r[v+1],S=w.pairs+(b&&b.pairs<w.pairs?10*b.pairs:0),M=[],k=[],h=Math.ceil(w.blades/gi)*Math.ceil(Math.PI*((w.to/zt+1.5)**2-Math.max(0,w.from/zt-1)**2));for(let T=0,H=0;T<gi;T++,H+=w.pairs*2)for(let D=0;D<w.pairs;D++)M.push(D,-1,S,D,1,S),D&&(k.push(H+D*2-2,H+D*2-1,H+D*2),D<w.pairs-1&&k.push(H+D*2-1,H+D*2+1,H+D*2));g.setAttribute("position",new dt(M,3)),g.setIndex(k);let _=new Hc(new Float32Array(h*4),4);_.setUsage(rs),g.setAttribute("aSquare",_),g.instanceCount=0;let z=new He(g,p);return z.name="fine_turf",z.frustumCulled=z.castShadow=z.matrixAutoUpdate=!1,z.raycast=()=>{},z.renderOrder=-1,z.layers.set(Lp),i.add(z),{m:z,g,squares:_,most:h,count:0}}),s=()=>{for(let w of f)w.m.visible=w.count>0,w.g.instanceCount=w.count,w.count&&(w.squares.clearUpdateRanges(),w.squares.addUpdateRange(0,w.count*4),w.squares.needsUpdate=!0)},u=({x:w,z:v,d:g,level:b})=>{let S=f[b],M=Math.sin(w*12.9898+v*78.233)*43758.5453,k=S.squares.array,h=.99*F3(g,r[b]);for(let _=0,z=Math.min(R3(g,r[b],e),S.most-S.count);_<z;_++){let T=S.count++*4;k[T]=w,k[T+1]=v,k[T+2]=M-Math.floor(M),k[T+3]=_*gi+h}},y=new Map,x=(w,v)=>{let g=l(w,v),b=y.get(g);return b||y.set(g,b=new Ke(new X(w-.35,m.low[g]-.05,v-.35),new X(w+zt+.35,m.high[g]+.5,v+zt+.35))),b},E={group:i,levels:r,material:p,on:!0,squares:0,update(w,v){if(i.visible=E.on&&w.position.y<24,!!i.visible){w.layers.enable(Lp),w.updateMatrixWorld(),c.setFromProjectionMatrix(a.multiplyMatrices(w.projectionMatrix,w.matrixWorldInverse)),v.getDrawingBufferSize(d),p.uniforms.uPx.value=2/(w.projectionMatrix.elements[5]*d.y);for(let g of f)g.count=0;E.squares=C3(w.position,c.planes,r,m,u),s()}},cut(w){if(!w||!i.visible)return;let v=NaN,g=NaN,b=!1;E.squares=0;for(let S of f){let M=S.squares.array,k=0;for(let h=0;h<S.count;h++){let _=h*4;(M[_]!==v||M[_+1]!==g)&&(v=M[_],g=M[_+1],b=w.hides(x(v,g)),b||E.squares++),!b&&(k!==h&&M.copyWithin(k*4,_,_+4),k++)}S.count=k}s()}};return E}function I3(e){let t={},n=[];for(let[o,[r,i,a]]of Object.entries(Zd)){let c=r*i,d=a==="b",p=new Uint8Array((d?e.nb:e.nv)*c);n.push({name:o,dst:p,stride:c,blade:d}),t[o]=p.buffer}return{views:t,put(o,r){let i=e.segments[o];for(let{name:a,dst:c,stride:d,blade:p}of n)c.set(new Uint8Array(r[a]),(p?i.b0:i.v0)*d)}}}var Wp=e=>e&&{rans:e.rans.slice(),bits:e.bits.slice()};async function q3(e,t,{workerUrl:n,workers:o=4,twins:r=!1}={}){let i=Yd(e),a=i.segments,c=Math.min(a.length,o),d=I3(i),p=async()=>{let f=Xd(a0(i,e));for(let[s,u]of a.entries()){await new Promise(E=>setTimeout(E,0));let{a:y,b:x}=r0(i,e,t,u);d.put(s,Qd(f,i.params,u,y,x,r))}return{header:i,views:d.views}};if(!n||c<1||typeof Worker>"u")return p();let m=[],l;try{await new Promise((f,s)=>{let u=0,y=0;l=Es(15,()=>s(new Error("the workers say nothing")));let x=E=>{if(u>=a.length)return;let w=u++,{a:v,b:g}=r0(i,e,t,a[w]),b={i:w,seg:a[w],params:i.params,twins:r,a:Wp(v),b:Wp(g)};E.tables||(b.tables=a0(i,e).slice(),E.tables=!0),E.postMessage(b,[b.a.rans.buffer,b.a.bits.buffer,...b.b?[b.b.rans.buffer,b.b.bits.buffer]:[],...b.tables?[b.tables.buffer]:[]])};for(let E=0;E<c;E++){let w=new Worker(n,{type:"module"});w.onmessage=({data:v})=>{if(l.heard(),v.error){s(new Error("meadow worker: "+v.error));return}try{d.put(v.i,v.views)}catch(g){s(g);return}++y===a.length?f():x(w)},w.onerror=v=>s(v.error||new Error("meadow worker: "+(v.message||"failed to start"))),m.push(w),x(w)}})}catch(f){return console.warn("meadow: decoding on the main thread ("+f.message+")"),p()}finally{l?.end();for(let f of m)f.terminate()}return{header:i,views:d.views}}var yi=class{constructor(t,n){this.name=n0,this.parser=t,this.opts=n,this.decoded=null,this.ms=0}loadBufferView(t){let n=this.parser.json.bufferViews[t].extensions?.[n0];return n?(this.decoded||(this.decoded=this.parser.getDependency("buffer",n.buffer).then(o=>{let r=performance.now();return q3(o,this.opts.rest,this.opts).then(i=>(this.ms=performance.now()-r,i))})),this.decoded.then(o=>o.views[n.stream])):null}};var Rn=e=>+(e/1048576).toFixed(1),wi="isola-visit";function Np(e){let t=e.isInterleavedBufferAttribute?e.data:e;return t.array?t.array.BYTES_PER_ELEMENT:t.userData&&t.userData.bpe||(e.normalized?2:4)}function G3(e){let t=new Set,n=0,o={};return e.traverse(r=>{if(!r.isMesh||!r.geometry)return;let i=r.geometry,a=0;for(let d of Object.values(i.attributes)){let p=d.isInterleavedBufferAttribute?d.data:d;t.has(p)||(t.add(p),a+=(d.isInterleavedBufferAttribute?p.stride*p.count:d.count*d.itemSize)*Np(d))}i.index&&!t.has(i.index)&&(t.add(i.index),a+=i.index.count*Np(i.index)),n+=a;let c=r.name.replace(/_c\d+(_c\d+)?$/,"")||r.material&&r.material.name||"?";o[c]=(o[c]||0)+a}),{bytes:n,by:o}}function U3(e,t=[]){let n=new Set,o=0,r=[],i=a=>{if(!a||!a.isTexture||a.isRenderTargetTexture||n.has(a)||!a.image)return;n.add(a);let c=a.image,d=c.width||0,p=c.height||0;if(!d||!p)return;let m=d*p*(a.isCompressedTexture?1:4)*(a.generateMipmaps||a.isCompressedTexture&&a.mipmaps&&a.mipmaps.length>1?4/3:1);o+=m,r.push({name:a.name||(c.src||"").split("/").pop().replace(/\?.*$/,"")||"unnamed",w:d,h:p,mb:Rn(m)})};e.traverse(a=>{let c=a.material?[].concat(a.material):[];for(let d of c){for(let p of["map","alphaMap","emissiveMap","normalMap","roughnessMap"])i(d[p]);if(d.uniforms)for(let p of Object.values(d.uniforms))i(p&&p.value)}});for(let a of t)i(a);return r.sort((a,c)=>c.mb-a.mb),{bytes:o,list:r}}function Pp(e){let{renderer:t,scene:n}=e,o=[],r=!1,i=null;try{let m=localStorage.getItem(wi);(m==="loading"||m==="ready")&&(i="died while "+m),localStorage.setItem(wi,"loading")}catch{}addEventListener("pagehide",()=>{try{localStorage.setItem(wi,"left")}catch{}});let a=null,c=-1e9,d=(m=!0)=>{let l=performance.now();(m||!a||l-c>1e4)&&(a={geo:G3(n),tex:U3(n,e.extraTextures||[])},c=l);let{geo:f,tex:s}=a,u=(e.targets?e.targets():[]).map(S=>({...S,mb:Rn(S.w*S.h*S.bpp)})),y=+u.reduce((S,M)=>S+M.mb,0).toFixed(1),x=o.slice().sort((S,M)=>S-M),E=x.length?{median:+x[x.length>>1].toFixed(1),p90:+x[Math.floor(x.length*.9)].toFixed(1),n:x.length}:null,w=performance.memory?Rn(performance.memory.usedJSHeapSize):null,v=e.load?e.load():{},g=S=>v[S]===void 0?null:Math.round(v[S]-v.t0),b=t.domElement;return{build:e.build,ua:navigator.userAgent,tier:e.tier?e.tier():null,dpr:+t.getPixelRatio().toFixed(2),canvas:[b.width,b.height],css:[innerWidth,innerHeight],geometryMB:Rn(f.bytes),geometryBy:Object.fromEntries(Object.entries(f.by).sort((S,M)=>M[1]-S[1]).slice(0,12).map(([S,M])=>[S,Rn(M)])),texturesMB:Rn(s.bytes),textures:s.list.slice(0,12),targetsMB:y,targets:u,totalMB:+(Rn(f.bytes)+Rn(s.bytes)+y+(w||0)).toFixed(0),heapMB:w,frame:E,programs:(t.info.programs||[]).length,load:{fetched:g("fetched"),parsed:g("parsed"),meadow:g("meadow"),visited:g("visited"),ready:g("ready"),meadowFetched:g("meadowFetched"),meadowReady:g("meadowReady")},ready:r,lastVisit:i}};window.STATS=()=>d(!0);let p=null;if(e.overlay){p=document.createElement("pre"),p.id="stats",p.style.cssText="position:fixed;left:calc(8px + env(safe-area-inset-left,0px));top:calc(8px + env(safe-area-inset-top,0px));z-index:50;margin:0;padding:6px 8px;font:11px/1.35 ui-monospace,Menlo,monospace;color:#f4efe3;background:rgba(20,22,36,.62);border-radius:6px;pointer-events:none;white-space:pre;",document.body.appendChild(p);let m=()=>{let l=d(!1),f=l.tier||{};p.textContent=[`${l.build}  ${f.memory?"phone tier":"desktop tier"}${f.touch?" touch":""}  dpr ${l.dpr}  ${l.canvas[0]}x${l.canvas[1]}`,`gpu  geo ${l.geometryMB} + tex ${l.texturesMB} + targets ${l.targetsMB}${l.heapMB!=null?" + heap "+l.heapMB:""} = ${l.totalMB} MB`,`frame ${l.frame?l.frame.median+" ms (p90 "+l.frame.p90+")":"-"}  programs ${l.programs}${f.applied&&f.applied.length?"  ladder "+JSON.stringify(f.applied):""}`,`load  fetch ${l.load.fetched}  parse ${l.load.parsed}  build ${l.load.visited}  ready ${l.load.ready} ms  meadow ${l.load.meadowReady} ms`,l.lastVisit?`last visit: ${l.lastVisit}`:""].filter(Boolean).join(`
`)};setInterval(m,1e3),setTimeout(m,100)}return{frame(m){m>0&&m<500&&(o.push(m),o.length>240&&o.shift())},ready(){r=!0;try{localStorage.setItem(wi,"ready")}catch{}},snapshot:d}}var V3=.7,Cp=.7,Fp=1.3,$3=1.5,v0=.25,j3=[2,3],K3=.1,Op=.62,X3=4;function Ip({camera:e,grid:t,eye:n=1.8,pad:o=V3}){let r={grid:t,boxes:[],lines:[],trunk:null,eye:n,pad:o,room:1,close:!1,hold:!1};function i(x){let w=x.geometry.attributes.position;x.updateWorldMatrix(!0,!1);let v=new X,g=new Ke().setFromObject(x),b={N:112,x0:g.min.x,z0:g.min.z,cw:(g.max.x-g.min.x)/112,ch:(g.max.z-g.min.z)/112,h:new Float32Array(12544).fill(-1e9)};for(let S=0;S<w.count;S++){v.fromBufferAttribute(w,S).applyMatrix4(x.matrixWorld);let M=Math.min(111,Math.max(0,Math.floor((v.x-b.x0)/b.cw))),h=Math.min(111,Math.max(0,Math.floor((v.z-b.z0)/b.ch)))*112+M;v.y>b.h[h]&&(b.h[h]=v.y)}for(let S=0;S<6;S++){let M=b.h.slice();for(let k=0;k<112;k++)for(let h=0;h<112;h++){let _=k*112+h;if(M[_]>-1e8)continue;let z=-1e9;for(let[T,H]of[[1,0],[-1,0],[0,1],[0,-1]]){let D=h+T,L=k+H;if(D<0||L<0||D>=112||L>=112)continue;let C=M[L*112+D];C>z&&(z=C)}z>-1e8&&(b.h[_]=z)}}for(let S=0;S<12544;S++)b.h[S]<-1e8&&(b.h[S]=0);r.grid=b}function a(x,E){let w=r.grid;if(!w)return 0;let v=(x-w.x0)/w.cw-.5,g=(E-w.z0)/w.ch-.5;if(v<-1||g<-1||v>w.N||g>w.N)return 0;let b=Math.min(w.N-2,Math.max(0,Math.floor(v))),S=Math.min(w.N-2,Math.max(0,Math.floor(g))),M=Math.min(1,Math.max(0,v-b)),k=Math.min(1,Math.max(0,g-S)),h=w.h,_=w.N,z=h[S*_+b]*(1-M)+h[S*_+b+1]*M,T=h[(S+1)*_+b]*(1-M)+h[(S+1)*_+b+1]*M;return z*(1-k)+T*k}let c=new X,d=new X;function p(x,E,w){x.updateWorldMatrix(!0,!1),x.geometry.computeBoundingBox();let v=new X;x.matrixWorld.decompose(new X,new xt,v);let g=x.geometry.boundingBox.clone();g.min.x-=E/v.x,g.max.x+=E/v.x,g.min.y-=E/v.y,g.max.y+=E/v.y,g.min.z-=E/v.z,g.max.z+=E/v.z,r.boxes.push({mat:x.matrixWorld.clone(),inv:x.matrixWorld.clone().invert(),bb:g,tag:w})}function m(x,E,w=[]){x.updateWorldMatrix(!0,!1);let v=x.geometry.attributes.position,g=new X,b=[],S=0,M=0,k=-1e9;for(let A=0;A<v.count;A+=Math.max(1,Math.floor(v.count/2e3)))g.fromBufferAttribute(v,A).applyMatrix4(x.matrixWorld),b.push([g.x,g.z]),S+=g.x,M+=g.z,k=Math.max(k,g.y);S/=b.length,M/=b.length;let h=0,_=0,z=0;for(let[A,P]of b)h+=(A-S)**2,_+=(A-S)*(P-M),z+=(P-M)**2;let T=.5*Math.atan2(2*_,h-z),H=Math.cos(T),D=Math.sin(T),L=1e9,C=-1e9;for(let[A,P]of b){let q=(A-S)*H+(P-M)*D;L=Math.min(L,q),C=Math.max(C,q)}r.lines.push({ax:S+H*L,az:M+D*L,bx:S+H*C,bz:M+D*C,r:E,top:k+E,gaps:w.map(([A,P])=>(A-S)*H+(P-M)*D-L),long:C-L})}let l={r:0,slope:0,to:0};function f(x,E){let w=1e9;for(let b of x.gaps)Math.abs(b-E)<Math.abs(w)&&(w=b-E);let v=Math.abs(w),g=Math.min(1,Math.max(0,(v-K3)/Op));return l.r=x.r*g*g*(3-2*g),l.slope=x.r*6*g*(1-g)/Op,l.to=v>1e8||v<.02?0:Math.sign(w),l}function s(x,E){let w=x.dot(E);w<0&&x.addScaledVector(E,-w)}function u(x){let E=1e9;for(let v of r.boxes)E=Math.min(E,v.bb.clampPoint(c.copy(x).applyMatrix4(v.inv),c).applyMatrix4(v.mat).distanceTo(x));for(let v of r.lines){let g=v.bx-v.ax,b=v.bz-v.az,S=Math.min(1,Math.max(0,((x.x-v.ax)*g+(x.z-v.az)*b)/(g*g+b*b||1)));E=Math.min(E,Math.hypot(Math.max(0,Math.hypot(x.x-v.ax-S*g,x.z-v.az-S*b)-v.r),Math.max(0,x.y-v.top)))}let w=r.trunk;return w&&(E=Math.min(E,Math.hypot(Math.max(0,Math.hypot(x.x-w.x,x.z-w.z)-w.r),Math.max(0,x.y-w.top)))),E}function y(x,E=!1){let w=e.position;if(!E)for(let M of r.boxes){if(c.copy(w).applyMatrix4(M.inv),!M.bb.containsPoint(c))continue;let k=[c.x-M.bb.min.x,M.bb.max.x-c.x,1/0,M.bb.max.y-c.y,c.z-M.bb.min.z,M.bb.max.z-c.z],h=0;for(let _=1;_<6;_++)k[_]<k[h]&&(h=_);h===0?c.x=M.bb.min.x:h===1?c.x=M.bb.max.x:h===3?c.y=M.bb.max.y:h===4?c.z=M.bb.min.z:c.z=M.bb.max.z,w.copy(c.applyMatrix4(M.mat)),x&&(d.set(h===0?-1:h===1?1:0,h===3?1:0,h===4?-1:h===5?1:0).transformDirection(M.mat),s(x,d))}for(let M of r.lines){if(w.y>M.top)continue;let k=M.bx-M.ax,h=M.bz-M.az,_=k*k+h*h||1,z=Math.min(1,Math.max(0,((w.x-M.ax)*k+(w.z-M.az)*h)/_)),T=w.x-(M.ax+z*k),H=w.z-(M.az+z*h),D=Math.hypot(T,H),L=M.gaps?.length?f(M,z*M.long):(l.r=M.r,l.slope=l.to=0,l);if(D<L.r){let C=L.r/Math.max(D,1e-4);if(w.x=M.ax+z*k+T*C,w.z=M.az+z*h+H*C,x&&D>1e-4){let A=k/M.long*L.to,P=h/M.long*L.to,q=1/Math.hypot(1,L.slope),W=Math.min(0,x.x*T/D+x.z*H/D);s(x,d.set((T/D+A*L.slope)*q,0,(H/D+P*L.slope)*q)),x.x-=A*W*.8,x.z-=P*W*.8}}}let v=r.trunk;if(v&&w.y<v.top){let M=w.x-v.x,k=w.z-v.z,h=Math.hypot(M,k);if(h<v.r){let _=v.r/Math.max(h,1e-4);w.x=v.x+M*_,w.z=v.z+k*_,x&&h>1e-4&&s(x,d.set(M/h,0,k/h))}}if(E)return;let g=u(w);r.close=g<j3[r.close?1:0];let b=r.close?Math.min(e.near,v0):r.was&&!r.hold?$3:e.near;r.was=r.close,b!==e.near&&(e.near=b,e.updateProjectionMatrix());let S=Math.max(0,a(w.x,w.z))+r.eye;w.y<S?(w.y=S,x&&x.y<0&&(x.y=0)):x&&x.y<0&&(x.y=Math.max(x.y,-X3*(w.y-S)))}return{COLLIDE:r,solid:u,groundY:a,registerBox:p,registerLine:m,buildGroundGrid:i,collideCamera:y}}function Y3(e,t){e?.addEventListener("animationend",n=>{n.animationName==="tip-fade"&&e.classList.add("gone")}),t?.addEventListener?.("change",()=>{t.matches&&e?.classList.remove("gone")})}var Q3=[[0,1],[3,1],[5,1],[7,.8],[9,.6],[11,.4],[13,.2]],Z3=[...Array(8)].map((e,t)=>[Math.cos(t*Math.PI/4),Math.sin(t*Math.PI/4)]);function J3(e,t,n){let o=0;for(let[r,i]of Q3){if(i<=o)break;for(let[a,c]of Z3){let d=Math.min(1,Math.max(0,(e(t+r*a,n+r*c)+.1)/.25));if(o=Math.max(o,i*d*d*(3-2*d)),!r)break}}return o}function qp({camera:e,controls:t,canvas:n,hud:o,stickEl:r,collideCamera:i,fov0:a,touchFirst:c,onHeroKey:d,groundY:p=null,locked:m=()=>!1}){let l=o,f=0,s={on:!0,vel:new X,yaw:0,pitch:0,roll:0,lookX:0,lookY:0,drag:!1,lastX:0,lastY:0,fov0:a,push:{f:0,r:0}};function u(){let A=new X;e.getWorldDirection(A),s.pitch=Math.asin(ao.clamp(A.y,-1,1)),s.yaw=Math.atan2(-A.x,-A.z),s.roll=0,s.vel.set(0,0,0),s.lookX=s.lookY=0}let y={f:0,r:0},x=!1;function E(){document.body.classList.contains("touch")||(document.body.classList.add("touch"),x=!0,l.setAttribute("aria-label","Drag to look around. Use the stick to move."),Y3(document.getElementById?.("turn"),globalThis.matchMedia?.("(orientation: landscape)")))}let w=A=>{A.pointerId===s.dragId&&(s.drag=!1,document.body.classList.remove("dragging"))};n.addEventListener("pointerdown",A=>{if(!(m()||!s.on||A.button>1)&&(A.pointerType==="touch"&&E(),!s.drag)){s.drag=!0,s.dragId=A.pointerId,s.lastX=A.clientX,s.lastY=A.clientY,document.body.classList.add("dragging");try{n.setPointerCapture(A.pointerId)}catch{}}}),addEventListener("pointermove",A=>{if(m()||!s.on||!s.drag||A.pointerId!==s.dragId)return;let P=A.pointerType==="touch"?.003:.0016,q=W=>Math.max(-150,Math.min(150,W));s.lookX-=q(A.clientX-s.lastX)*P,s.lookY-=q(A.clientY-s.lastY)*P,s.lastX=A.clientX,s.lastY=A.clientY}),addEventListener("pointerup",w),addEventListener("pointercancel",w),n.addEventListener("lostpointercapture",w),n.addEventListener("contextmenu",A=>{A.preventDefault(),s.drag&&w({pointerId:s.dragId})});let v=r.querySelector(".knob"),g={id:-1,cx:0,cy:0,R:40};function b(A){let P=A.clientX-g.cx,q=A.clientY-g.cy,W=Math.hypot(P,q),R=Math.min(W/g.R,1),B=W>0?P/W:0,I=W>0?q/W:0,U=R<.12?0:(R-.12)/.88;y.r=B*U,y.f=-I*U,v.style.transform=`translate(${(B*R*g.R).toFixed(1)}px, ${(I*R*g.R).toFixed(1)}px)`}function S(A){A&&A.pointerId!==g.id||(g.id=-1,y.f=y.r=0,r.classList.remove("live"),v.style.transform="")}r.addEventListener("pointerdown",A=>{if(m()||g.id>=0)return;E();let P=r.getBoundingClientRect();g.cx=P.left+P.width/2,g.cy=P.top+P.height/2,g.id=A.pointerId,r.classList.add("live");try{r.setPointerCapture(A.pointerId)}catch{}b(A),A.preventDefault()}),r.addEventListener("pointermove",A=>{A.pointerId===g.id&&b(A)}),r.addEventListener("pointerup",S),r.addEventListener("pointercancel",S),r.addEventListener("lostpointercapture",S),c&&E();function M(A){if(m())return;let q=A>0&&Math.abs(s.lookX)+Math.abs(s.lookY)<1e-7&&!C()?1:1-Math.exp(-A*14),W=s.lookX*q,R=s.lookY*q;s.lookX-=W,s.lookY-=R,s.yaw+=W,s.pitch=ao.clamp(s.pitch+R,-1.25,1.25);let B=s.yaw,I=s.pitch,U=Math.cos(I);s.push.f=(_.w?1:0)-(_.s?1:0)+y.f,s.push.r=(_.d?1:0)-(_.a?1:0)+y.r;let $=s.ground,V=$&&$.update(e.position,A),te=!!(V&&V.walk),ne=te?T.set(-Math.sin(B),0,-Math.cos(B)):T.set(-Math.sin(B)*U,Math.sin(I),-Math.cos(B)*U),ee=H.set(Math.cos(B),0,-Math.sin(B)),Q=D.set(0,0,0);_.w&&Q.add(ne),_.s&&Q.sub(ne),_.d&&Q.add(ee),_.a&&Q.sub(ee),(y.f||y.r)&&Q.addScaledVector(ne,y.f).addScaledVector(ee,y.r);let le=Q.lengthSq()>0,ue=p?Math.max(0,p(e.position.x,e.position.z)):0,ae=p?J3(p,e.position.x,e.position.z)*(1-Math.min(1,Math.max(0,(e.position.y-ue-6)/14))):0,he=V?V.speed:18,Z=he+(Math.min(he,9)-he)*ae;if(le){let G=Q.length();Q.multiplyScalar(Z*Math.min(G,1)/G)}let J=le?4:6;if(le&&(f+=A,f>=.65&&l.classList.add("used")),s.vel.lerp(Q,1-Math.exp(-A*J)),!le&&s.vel.lengthSq()<1e-4&&s.vel.set(0,0,0),e.position.addScaledVector(s.vel,A),te)$.constrain(e.position,s.vel,A);else{e.position.y<1.2&&(e.position.y=1.2,s.vel.y<0&&(s.vel.y=0));let G=e.position.x-14.5,F=e.position.z,Y=Math.hypot(G,F);Y>300&&(e.position.x=14.5+G*300/Y,e.position.z=F*300/Y)}s.roll=0,e.rotation.set(I,B,0,"YXZ"),$?.guiding||i(s.vel,te),t.target.copy(e.position).addScaledVector(ne,60)}let k=new Set(["w","a","s","d"]);function h(A){return A instanceof Element&&!!A.closest('input, select, textarea, [contenteditable="true"]')}addEventListener("keydown",A=>{if(m()||A.repeat||A.isComposing||A.metaKey||A.ctrlKey||A.altKey||h(A.target))return;let P=A.key.toLowerCase();if(P==="h"){s.ground?.guiding||d();return}k.has(P)&&(_[P]=!0,l.querySelector(`[data-key="${P}"]`).classList.add("held"),A.preventDefault())}),addEventListener("keyup",A=>{let P=A.key.toLowerCase();k.has(P)&&(_[P]=!1,l.querySelector(`[data-key="${P}"]`).classList.remove("held"))});let _={w:!1,a:!1,s:!1,d:!1};function z(){for(let A in _)_[A]=!1;l.querySelectorAll(".held").forEach(A=>A.classList.remove("held")),s.drag=!1,document.body.classList.remove("dragging"),s.lookX=s.lookY=0,s.vel.set(0,0,0),S()}addEventListener("blur",z),addEventListener("focusin",A=>{h(A.target)&&z()}),addEventListener("visibilitychange",()=>{document.hidden&&z()});let T=new X,H=new X,D=new X;function L(A){if(m()||!(_.w||_.a||_.s||_.d)||(e.getWorldDirection(T),T.y=0,T.lengthSq()<1e-6))return;T.normalize(),H.set(-T.z,0,T.x);let P=Math.max(t.getDistance(),8)*.2*A;D.set(0,0,0),_.w&&D.addScaledVector(T,P),_.s&&D.addScaledVector(T,-P),_.d&&D.addScaledVector(H,P),_.a&&D.addScaledVector(H,-P),e.position.add(D),t.target.add(D);let q=t.target.x-14.5,W=t.target.z,R=Math.hypot(q,W);if(R>260){let B=260/R,I=new X(q*(B-1),0,W*(B-1));t.target.add(I),e.position.add(I)}}function C(){return _.w||_.a||_.s||_.d||!!(y.f||y.r)||s.drag||s.vel.lengthSq()>1e-4||Math.abs(s.lookX)+Math.abs(s.lookY)>1e-4}return{FLY:s,MOVE:y,KEYS:_,syncFromCamera:u,fly:M,walk:L,releaseMovement:z,enableTouch:E,active:C,get touchActive(){return x}}}function Gp({renderer:e,q:t,touchFirst:n,dev:o,knobs:r,mirrorTarget:i,onDprChange:a,light:c=!1,hooks:d={}}){let p=n||t.get("tier")==="phone"||c;p&&(r.shadow=2048),o&&t.get("shadow")&&(r.shadow=+t.get("shadow"));let m=L=>Math.min(L,c?1:p?1.5:2),l=m(devicePixelRatio),f=()=>t.get("dpr")?Math.max(.5,Math.min(+t.get("dpr")||l,l)):l,s=f(),u=p?2e6:42e5,y=L=>{let C=innerWidth*innerHeight*L*L;return C>u?L*Math.sqrt(u/C):L},x={on:!t.has("capture")&&t.get("tier")!=="full"&&!t.get("dpr"),readyAt:0,t0:performance.now(),dts:[],span:0,period:1/0,late:0,calm:0,lastDown:0,lastStepUp:0,step:0,applied:[],undo:[],ups:[],ladder:p?[{dpr:1.25},{dpr:1},{kuwHalf:!0},{shadow:1024},{shadowHold:!0}]:[{dpr:1.5},{dpr:1.25},{mirror:256},{shadow:2048},{shadow:1024},{mirrorHalf:!0},{samples:0},{bladeNear:.5},{dpr:1}]},E=1/0;function w(){e.setDrawingBufferSize(innerWidth,innerHeight,y(s)),a()}function v(L){s=L,w()}let g,b=!1;function S(){clearTimeout(g),b=!1,g=setTimeout(()=>{b=innerWidth>0&&innerHeight>0},100)}function M(){return b?(b=!1,w(),!0):!1}function k(){typeof matchMedia=="function"&&matchMedia(`(resolution: ${devicePixelRatio}dppx)`).addEventListener("change",()=>{l=m(devicePixelRatio),s=Math.min(f(),E),S(),k()},{once:!0})}k();function h(L){let C=[];if(L.dpr!==void 0){if(L.dpr>=s)return null;let A=E;E=L.dpr,v(Math.min(s,E)),C.push(()=>{E=A,v(Math.min(f(),E))})}if(L.mirror){let A=i();if(!A)return null;let P=A.width;A.setSize(L.mirror,L.mirror),C.push(()=>A.setSize(P,P))}if(L.shadow){let A=r.shadow;r.shadow=Math.min(r.shadow||4096,L.shadow),C.push(()=>{r.shadow=A})}if(L.mirrorHalf){let A=r.mirrorHalf;r.mirrorHalf=!0,C.push(()=>{r.mirrorHalf=A})}if(L.shadowHold){let A=r.shadowHold;r.shadowHold=!0,C.push(()=>{r.shadowHold=A})}if(L.kuwHalf&&d.kuwHalf){let A=d.kuwHalf(!0);C.push(()=>d.kuwHalf(A))}if(L.samples!==void 0&&d.samples){let A=d.samples(L.samples);C.push(()=>d.samples(A))}if(L.bladeNear!==void 0&&d.bladeNear){let A=d.bladeNear(L.bladeNear);C.push(()=>d.bladeNear(A))}return x.applied.push(L),console.info("tier: "+JSON.stringify(L)+" (late frames)"),()=>{for(let A of C)A();x.applied.splice(x.applied.lastIndexOf(L),1),console.info("tier: back from "+JSON.stringify(L))}}let _=2e3,z=1e4;function T(L){return L.sort((C,A)=>C-A),L[Math.floor(L.length*.1)]}if(x.on&&typeof requestAnimationFrame=="function"){let L=[],C=0,A=performance.now(),P=q=>{let W=q-A;A=q,W>0&&W<200&&(L.push(W),C+=W),C>=_&&L.length>=30&&(x.period=Math.min(x.period,T(L)),L.length=0,C=0),!x.readyAt&&performance.now()-x.t0<6e4&&requestAnimationFrame(P)};requestAnimationFrame(q=>{A=q,requestAnimationFrame(P)})}function H(L,C,A=20){if(L>=200||(x.dts.push(L),x.span+=L,x.span<_||x.dts.length<30))return;let P=x.dts;x.dts=[],x.span=0,x.period=Math.min(x.period,T(P));let q=Math.max(1.5*x.period,A),W=0;for(let B of P)B>q&&W++;if(x.late=W/P.length,x.late>.2){if(x.calm=0,C-x.lastDown<4e3&&x.lastStepUp<x.lastDown)return;for(;x.step<x.ladder.length;){let B=x.step++,I=h(x.ladder[B]);if(I){x.undo.push({i:B,undo:I}),x.lastDown=C;break}}return}x.calm=x.late<.02?x.calm+_:0;let R=x.undo[x.undo.length-1];x.calm<z||!R||(x.ups[R.i]||0)>=2||(x.undo.pop(),R.undo(),x.step=R.i,x.ups[R.i]=(x.ups[R.i]||0)+1,x.calm=0,x.lastStepUp=C)}return{memory:p,light:c,TIER:x,get dpr(){return s},fitDpr:y,applyDpr:v,tierApply:h,tierStep:H,wholeLadder:()=>{for(let L of x.ladder)h(L);x.step=x.ladder.length},requestResize:S,resizeForFrame:M,get resizePending(){return b}}}function x0(e,t){let n=e.capabilities.getMaxAnisotropy();e.capabilities.getMaxAnisotropy=()=>Math.min(t,n)}function Up(e){let n=new Uint8Array(131072),o=30263;function r(l,f){let s=new Float32Array(l*f);for(let u=0;u<s.length;u++)o=Math.imul(o,1664525)+1013904223>>>0,s[u]=o/4294967296-.5;return(u,y)=>{let x=u*l/256,E=y*f/256,w=Math.floor(x),v=Math.floor(E),g=x-w,b=E-v,S=M=>s[M*l+w]*(1-g)+s[M*l+(w+1)%l]*g;return S(v)*(1-b)+S((v+1)%f)*b}}let i=r(256,256),a=r(108,132),c=r(36,95),d=r(21,18),p=l=>Math.min(255,Math.max(0,Math.round(127.5+255*l)));for(let l=0;l<256;l++)for(let f=0;f<256;f++){let s=2*(l*256+f),u=c(f,l);n[s]=p(.54*i(f,l)+.67*a(f,l)+.38*u),n[s+1]=p(1.08*d(f,l)+.46*u)}let m=new e.DataTexture(n,256,256,e.RGFormat);return m.wrapS=m.wrapT=e.RepeatWrapping,m.minFilter=m.magFilter=e.LinearFilter,m.needsUpdate=!0,m}var g0=8,y0=12,e5=2;function t5(e,t,n=0,o=0,r=t){return e?Math.min(t,Math.ceil(t*(1-e/y0))+1+Math.ceil((n*1.3+o/4)*r)):t}var w0=(e,t=0)=>e+e5+2+t;function Vp(e,t){let n=!!e.createQuery,o=e.ANY_SAMPLES_PASSED,r=new ot({name:"skyline",depthTest:!1,depthWrite:!1,colorWrite:!1,uniforms:t,vertexShader:"void main(){ gl_Position = vec4(position.xy, 0.0, 1.0); }",fragmentShader:`precision highp float; uniform sampler2D tDepth; uniform float uNear, uFar;
      void main(){ float dz = texelFetch(tDepth, ivec2(gl_FragCoord.xy), 0).r; if (uNear*uFar/(uFar-dz*(uFar-uNear)) >= 2100.) discard; gl_FragColor = vec4(1.0); }`}),i=new Vo,a=[],c=new ke,d=new ke,p=new X,m=new X,l=new xt,f=new xt,s=new X,u=0,y=0,x=!1,E=!1,w=new ke,v=new ke;for(let g=0;n&&g<g0;g++){let b=new He(new ho(2,2/y0).translate(0,1-(2*g+1)/y0,0),r);b.frustumCulled=!1,b.renderOrder=g,b.onBeforeRender=()=>{e.beginQuery(o,a[g]||=e.createQuery())},b.onAfterRender=()=>e.endQuery(o),i.add(b)}return{scene:i,get clear(){return u},line(g,b){if(!n)return b;if(x&&e.getQueryParameter(a[g0-1],e.QUERY_RESULT_AVAILABLE)){for(x=!1,u=0;!E&&u<g0&&!e.getQueryParameter(a[u],e.QUERY_RESULT);)u++;c.copy(w),d.copy(v),y=u?4:20}if(!u)return b;c.decompose(p,l,s),g.matrixWorld.decompose(m,f,s);let S=l.angleTo(f),M=p.distanceTo(m),k=.5*b*Math.abs(g.projectionMatrix.elements[5]);return S>.2||M>2||!d.equals(g.projectionMatrix)?(u=0,E=x,y=Math.min(y,4),b):t5(u,b,S,M,k)},ask(g){return!n||x||e.isContextLost()||y-- >0?!1:(x=!0,E=!1,w.copy(g.matrixWorld),v.copy(g.projectionMatrix),!0)}}}function $p({renderer:e,samples:t,halfKuwahara:n=!1}){let o=new pr(2,2,{minFilter:Jt,magFilter:Jt,colorSpace:Lo,samples:t});o.depthTexture=new ss(2,2),o.depthTexture.type=yc;let r=new Vo,i=new Tc(-1,1,1,-1,0,1),a=new ot({defines:{FAST:1,CEL:0},uniforms:{tPaper:{value:Up(De)},tDiffuse:{value:o.texture},tDepth:{value:o.depthTexture},tBox:{value:null},uRes:{value:new ze(2,2)},uRadius:{value:4},uGrain:{value:.04},uMix:{value:.12},uEdge:{value:.35},uSat:{value:1.1},uCel:{value:0},uSepia:{value:.1},uTime:{value:0},uNear:{value:.5},uFar:{value:6e3}},vertexShader:`varying vec2 vUv;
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
      }`});r.add(new He(new ho(2,2),a));let c=new ot({defines:{FAST:0,CEL:0},uniforms:a.uniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),d=new Vo;d.add(new He(new ho(2,2),c));let p=Vp(e.getContext(),{tDepth:a.uniforms.tDepth,uNear:a.uniforms.uNear,uFar:a.uniforms.uFar}),m=0;function l(W,R,B){let I=e.autoClear;W.scissorTest=!1,e.setRenderTarget(W),e.clear(),W.scissor.set(0,0,W.width,Math.min(B,W.height)),W.scissorTest=!0,e.setRenderTarget(W),e.autoClear=!1,e.render(R,i),e.autoClear=I,W.scissorTest=!1}let f=n,s,u;function y(){let W=f?Jt:fr,R={type:vn,minFilter:W,magFilter:W,depthBuffer:!1,generateMipmaps:!1};s?.dispose(),u?.dispose(),s=new pr(2,2,{...R,minFilter:fr,magFilter:fr}),u=new pr(2,2,R)}y();let x=new ot({glslVersion:el,uniforms:{tA:{value:null},uStep:{value:new ze}},vertexShader:`varying vec2 vUv;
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
      }`}),E=new ot({glslVersion:el,uniforms:{tA:{value:null},uStep:{value:new ze}},vertexShader:x.vertexShader,fragmentShader:`precision highp float;
      varying vec2 vUv;
      uniform sampler2D tA; uniform vec2 uStep;
      layout(location = 0) out vec4 oBox;
      void main(){
        vec4 row[5], sum = vec4(0.);
        for (int i = 0; i < 5; i++){ row[i] = texture2D(tA, vUv + float(i - 2) * uStep); sum += row[i]; }
        vec3 mean = sum.rgb * .2; float a = sum.a;
        for (int i = 0; i < 5; i++){ vec3 d = row[i].rgb - mean; a += dot(d, d); }
        oBox = vec4(mean, a * .2);
      }`}),w=new Vo,v=new Vo;w.add(new He(new ho(2,2),x)),v.add(new He(new ho(2,2),E));let g=(()=>{let W=e.getContext();return!!(W.getExtension("EXT_color_buffer_float")||W.getExtension("EXT_color_buffer_half_float"))})();g||console.warn("post: no float colour buffers - Kuwahara keeps the 100-tap loop");function b(){let W=e.getPixelRatio(),R=Math.floor(innerWidth*W),B=Math.floor(innerHeight*W);o.setSize(R,B);let I=f?.5:1;s.setSize(Math.ceil(R*I),Math.ceil(B*I)),u.setSize(s.width,s.height),a.uniforms.tDepth.value=o.depthTexture,a.uniforms.uRes.value.set(R,B)}b();let S=null,M=W=>{S=W},k=null,h=W=>{k=W},_=[],z=W=>{_.push(W)};function T(W,R,B){H(W,R,B),k?.(o,R);for(let I of _)I(o,R)}function H(W,R,B){a.uniforms.uNear.value=R.near,a.uniforms.uFar.value=R.far,e.setRenderTarget(o),e.render(W,R);let I=S?S(o,R):o.texture;a.uniforms.tDiffuse.value=I;let U=g&&!B.kuwLoop&&a.uniforms.uRadius.value===4&&a.uniforms.uMix.value>.001,$=a.uniforms.uCel.value>.001?1:0,V=U&&!f&&!$&&B.skyline!==!1,te=V?p.line(R,o.height):o.height,ne=m===2?te:o.height,ee=ne<o.height;if(T.line=ne/o.height,U){let he=x.uniforms;he.tA.value=I,he.uStep.value.set(1/o.width,0),ee?l(s,w,w0(ne,3)):(e.setRenderTarget(s),e.render(w,i)),E.uniforms.tA.value=s.texture,E.uniforms.uStep.value.set(0,1/s.height),ee?l(u,v,w0(ne)):(e.setRenderTarget(u),e.render(v,i)),a.uniforms.tBox.value=u.texture}let Q=a.defines;(Q.FAST!==+U||Q.CEL!==$)&&(Q.FAST=+U,Q.CEL=$,a.needsUpdate=!0),e.setRenderTarget(null),te<o.height&&!m&&(m=1,e.compileAsync(d,i).then(()=>{m=2},()=>{}));let le=V&&p.ask(R);if(!ee&&!le)return e.render(r,i);let ue=e.autoClear,ae=e.getPixelRatio();e.clear(),e.autoClear=!1,le&&e.render(p.scene,i),ee&&(e.setScissorTest(!0),e.setScissor(0,0,o.width,(ne+.5)/ae)),e.render(r,i),ee&&(e.setScissor(0,(ne+.5)/ae,o.width,o.height),e.render(d,i),e.setScissorTest(!1)),e.autoClear=ue}async function D(W,R,B=null,I=[]){let U=e.getRenderTarget(),$=W.fog;try{e.setRenderTarget(o);let V=B?e.compileAsync(L(B),R,W):e.compileAsync(W,R),te=null;try{W.fog=null,te=I.length&&e.compileAsync(L(I),R,W)}finally{W.fog=$}let ne=g&&Promise.all([w,v].map(Q=>e.compileAsync(Q,i)));e.setRenderTarget(null),a.defines.FAST=+g;let ee=e.compileAsync(r,i);await Promise.all([V,te,ne,ee])}finally{e.setRenderTarget(U)}}let L=W=>({traverse:R=>W.forEach(R),traverseVisible(){}});function C(W,R,B){let I=e.getRenderTarget();try{e.setRenderTarget(o),e.compile(L([W]),B,R)}finally{e.setRenderTarget(I)}}function A(W){o.samples!==W&&(o.samples=W,o.dispose())}function P(W){f!==!!W&&(f=!!W,y(),b())}return{material:a,skyline:p,resize:b,render:T,setDay:M,setOver:h,addOver:z,prepare:D,prepareOne:C,targets:()=>[{name:"painterly "+o.samples+"x",w:o.width,h:o.height,bpp:8*(o.samples+1)},{name:"kuwahara",w:s.width,h:s.height,bpp:16}],setSamples:A,setKuwaharaHalf:P,get kuwaharaHalf(){return f},get samples(){return o.samples},get target(){return o}}}function bi(e,t,n){let o=Math.max(0,Math.min(1,(n-e)/(t-e)));return o*o*(3-2*o)}function jp(e,t){let n=e?.uniforms?.uGroundBox?.value;if(!n)return 0;let o=Math.max(n.x-t.x,0,t.x-n.x-n.z),r=Math.max(n.y-t.z,0,t.z-n.y-n.w),i=Math.hypot(o,r);return i<=8?1:1-bi(8,32,i)*(1-bi(.06,.16,(t.y-.02)/i))}function Kp(e,t,n,o){let r=e?.tex?.image,i=e?.uniforms?.uGroundBox?.value;if(!r?.data||!i||t.y>10||t.y<.5)return n;let{width:a,height:c,data:d}=r,p=(t.x-i.x)*a/i.z-1,m=(t.z-i.y)*c/i.w-1;if(!(p>=-.5&&m>=-.5&&p<a-1&&m<c-1))return n;let l=Math.max(0,p),f=Math.max(0,m),s=Math.floor(l),u=Math.floor(f),y=l-s,x=f-u,E=4*(s+u*a)+3,w=E+4*a,v=d[E]+(d[E+4]-d[E])*y,g=d[w]+(d[w+4]-d[w])*y,b=8-(v+(g-v)*x)*(16/255),S=bi(2.9,6.3,b)*(1-bi(5.5,10,t.y));return n+(Math.min(o?.085:.13,n)-n)*S}var Na=class e extends He{constructor(t,n={}){super(t),this.isReflector=!0,this.type="Reflector",this.camera=new as;let o=this,r=n.color!==void 0?new jt(n.color):new jt(8355711),i=n.textureWidth||512,a=n.textureHeight||512,c=n.clipBias||0,d=n.shader||e.ReflectorShader,p=n.multisample!==void 0?n.multisample:4,m=new kc,l=new X,f=new X,s=new X,u=new ke,y=new X(0,0,-1),x=new tt,E=new X,w=new X,v=new tt,g=new ke,b=new ke,S=this.camera,M=new pr(i,a,{samples:p,type:vn}),k=new ke;this.projectionInverse=k,n.soft&&(M.texture.generateMipmaps=!0,M.texture.minFilter=ur,M.depthTexture=new ss(i,a));let h=new ot({name:d.name!==void 0?d.name:"unspecified",uniforms:zc.clone(d.uniforms),fragmentShader:d.fragmentShader,vertexShader:d.vertexShader});h.uniforms.tDiffuse.value=M.texture,h.uniforms.color.value=r,h.uniforms.textureMatrix.value=g,this.material=h,this.onBeforeRender=function(_,z,T){if(o.holdAll&&!o.holdDirection||(f.setFromMatrixPosition(o.matrixWorld),s.setFromMatrixPosition(T.matrixWorld),u.extractRotation(o.matrixWorld),l.set(0,0,1),l.applyMatrix4(u),E.subVectors(f,s),E.dot(l)>0))return;if(E.reflect(l).negate(),E.add(f),u.extractRotation(T.matrixWorld),y.set(0,0,-1),y.applyMatrix4(u),y.add(s),w.subVectors(f,y),w.reflect(l).negate(),w.add(f),S.position.copy(E),o.holdAll){S.updateMatrixWorld(),g.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),g.multiply(b),g.multiply(S.matrixWorldInverse),g.multiply(o.matrixWorld);return}if(S.up.set(0,1,0),S.up.applyMatrix4(u),S.up.reflect(l),S.lookAt(w),S.far=T.far,S.updateMatrixWorld(),S.projectionMatrix.copy(T.projectionMatrix),S.projectionMatrix.elements[8]*=-1,o.margin>1){let P=S.projectionMatrix.elements,q=o.margin;P[0]/=q,P[5]/=q,P[8]/=q,P[9]/=q}{let P=S.projectionMatrix.elements,q=P[14]/(P[10]-1),W=6e4;P[10]=-(W+q)/(W-q),P[14]=-2*W*q/(W-q)}b.copy(S.projectionMatrix),g.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),g.multiply(S.projectionMatrix),g.multiply(S.matrixWorldInverse),g.multiply(o.matrixWorld),m.setFromNormalAndCoplanarPoint(l,f),m.applyMatrix4(S.matrixWorldInverse),x.set(m.normal.x,m.normal.y,m.normal.z,m.constant);let H=S.projectionMatrix;if(v.x=(Math.sign(x.x)+H.elements[8])/H.elements[0],v.y=(Math.sign(x.y)+H.elements[9])/H.elements[5],v.z=-1,v.w=(1+H.elements[10])/H.elements[14],x.multiplyScalar(2/x.dot(v)),H.elements[2]=x.x,H.elements[6]=x.y,H.elements[10]=x.z+1-c,H.elements[14]=x.w,o.holdTexture)return;k.copy(H).invert(),o.visible=!1;let D=_.getRenderTarget(),L=_.xr.enabled,C=_.shadowMap.autoUpdate;_.xr.enabled=!1,_.shadowMap.autoUpdate=!1,_.setRenderTarget(M),_.state.buffers.depth.setMask(!0),_.autoClear===!1&&_.clear(),_.render(z,S),_.xr.enabled=L,_.shadowMap.autoUpdate=C,_.setRenderTarget(D);let A=T.viewport;A!==void 0&&_.state.viewport(A),o.visible=!0},this.getRenderTarget=function(){return M},this.dispose=function(){M.dispose(),o.material.dispose()}}};Na.ReflectorShader={name:"ReflectorShader",uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null}},vertexShader:`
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

		}`};function Xp(e){let t=null,n=!1,o=!1,r=!1,i=0,a=e.ANY_SAMPLES_PASSED_CONSERVATIVE;return{update(c){return c||(o=r=!1,i=0),t&&!n&&e.getQueryParameter(t,e.QUERY_RESULT_AVAILABLE)&&(r=o&&!e.getQueryParameter(t,e.QUERY_RESULT),e.deleteQuery(t),t=null),r},begin(c){t||c<i||!e.createQuery||e.isContextLost()||(t=e.createQuery(),t&&(o=n=!0,e.beginQuery(a,t),i=c+(r?75:240)))},end(){n&&(e.endQuery(a),n=!1)}}}function Yp(e,t,n,o,r=!1){return e&&n>=0&&n<(t?330:r?125:o?63:32)}function Qp({renderer:e,camera:t,scene:n,memoryTier:o,time:r,shadow:i,boatWaterline:a,sun:c,dev:d=[],ground:p=null,seen:m=null,mirror:{MIRROR:l,MIRROR_KEEP:f,LOD:s,knobs:u,applyBladeLod:y,skip:x=[],leaf:E=null,holdFrame:w=null,lods:v=null}}){let g=new Na(new ls(2620,72),{clipBias:0,textureWidth:512,textureHeight:512,color:16777215,soft:!0,multisample:o&&!(typeof location<"u"&&/[?&]mmsaa=4/.test(location.search))?0:4});g.margin=o?1.12:1;{let P=e.getContext();!P.getExtension("EXT_color_buffer_float")&&!P.getExtension("EXT_color_buffer_half_float")&&(g.getRenderTarget().texture.type=mr)}g.rotation.x=-Math.PI/2,g.position.set(14.5,.02,0);let b=g.material;b.uniforms.uSwell={value:new tt};let S=g.userData.swell=x1(b.uniforms.uSwell.value);b.uniforms.uTime=r,b.uniforms.uAway={value:0},Object.assign(b.uniforms,{uShMatrix:i.matrix,uShMap:i.map,uShNear:i.near,uShSize:i.size,uShOn:i.on,uShLite:i.lite}),b.uniforms.uBoatPointCount={value:0},b.uniforms.uBoatPlanes={value:Array.from({length:32},()=>new X)},b.uniforms.uBoatCenter={value:new ze},a.then(P=>{o5(P).forEach((q,W)=>b.uniforms.uBoatPlanes.value[W].set(...q)),b.uniforms.uBoatCenter.value.set(...P.center),b.uniforms.uBoatPointCount.value=P.polygon.length}).catch(P=>console.error(P));let M=g.getRenderTarget();g.userData.mirror={width:512,setSize(P){this.width=P,this.shape()},shape(){let P=o?Math.sqrt(ao.clamp(t.aspect,.4,2.5)):1,q=4*Math.round(this.width*P/4),W=4*Math.round(this.width/P/4);(q!==M.width||W!==M.height)&&M.setSize(q,W)}};let k=Xp(e.getContext()),h=-1/0;Object.assign(b.uniforms,{tMirrorDepth:{value:M.depthTexture},uMirrorProjInv:{value:g.projectionInverse},uMirrorRad:{value:new ze(1,1)},uMirrorSize:{value:new ze(M.width,M.height)},uSoft:{value:new ze(.008,1)}}),b.uniforms.uSun=c;let _=Array.from({length:6},()=>new tt(0,0,0,0));b.uniforms.uRip={value:_},b.uniforms.uGlitter={value:new tt(.1,1.05,.14,.78)},Object.assign(b.uniforms,{uBoatAxis:Ve.axis,uBoatHeave:Ve.heave,uBoatRoll:Ve.roll,uBoatPitch:Ve.pitch}),b.uniforms.uCamF={value:new ze(0,-1)},b.uniforms.uVfov={value:ao.degToRad(t.fov)},b.uniforms.uCamPitch={value:0},p&&Object.assign(b.uniforms,p.uniforms,{uBedTile:xr.bed}),o&&(b.defines=Object.assign(b.defines||{},{CHEAP_WATER:""}));for(let P of d)b.defines=Object.assign(b.defines||{},{["WDEV_"+P.toUpperCase()]:""});g.updateMatrixWorld(!0),b.uniforms.uSeaWorldInverse={value:g.matrixWorld.clone().invert()},b.polygonOffset=!1,p&&(b.blending=pc,b.blendSrcAlpha=hc,b.blendDstAlpha=vc),b.vertexShader=`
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
`+Ko+rf:""}
    ${J1}
    ${bf}
    uniform sampler2D tDiffuse;
    uniform sampler2D tMirrorDepth;
    uniform mat4 uShMatrix;
    ${_a}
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
    ${g1}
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
    }`;{let P=g.onBeforeRender,q=new Lt,W=new ke,R=[],B=g.userData.mirrored={seen:!0};g.drawMirror=function(...U){if(u.noMirror)return;let $=u.mirrorHoldMode!=="texture";g.holdAll=T&&$,g.holdDirection=u.mirrorHoldMode==="direction",g.holdTexture=T&&!$,T||g.userData.mirror.shape();let V=()=>{P.apply(this,U);let Q=g.camera.projectionMatrix.elements;b.uniforms.uMirrorRad.value.set(Q[0]/2,Q[5]/2),b.uniforms.uMirrorSize.value.set(M.width,M.height)};if(T){(!g.holdAll||g.holdDirection)&&V();return}H.copy(t.matrixWorld),D.copy(t.projectionMatrix),h=performance.now(),v&&v.mirror(),l.value=1;let te=i.lite.value;te&&u.mirrorPlain!==!1&&(i.lite.value=2);let ne=f.value;u.mirrorKeep===void 0&&(f.value=Kp(p,t.position,ne,o));let ee=u.mirrorKeep===void 0?jp(p,t.position):0;y(t,f.value,s.value>=.5,u.lodRangeOff,!0,ee),E&&E.mirror();for(let Q of x)R.push(Q.visible),Q.visible=!1;try{V()}finally{l.value=0,i.lite.value=te,f.value=ne;for(let Q=x.length-1;Q>=0;Q--)x[Q].visible=R.pop();E&&E.main(),v&&v.main(),y(t,1,s.value>=.5,u.lodRangeOff)}};let I=n.onAfterShadows;n.onAfterShadows=function(U,$,V){I&&I.apply(this,arguments),!(V!==t||!g.visible)&&(W.multiplyMatrices(V.projectionMatrix,V.matrixWorldInverse),q.setFromProjectionMatrix(W),(!g.frustumCulled||q.intersectsObject(g))&&(!m||(B.seen=m(V)))&&g.drawMirror(U,$,V))},g.onBeforeRender=function(U,$,V){V===t&&k.begin(performance.now())},g.onAfterRender=function(U,$,V){V===t&&k.end()}}g.renderOrder=1,n.add(g);let z=new X,T=!1,H=new ke,D=new ke,L=()=>u.mirrorHold!==void 0&&u.mirrorHold!==null?!!u.mirrorHold:(u.mirrorHalf!==void 0?u.mirrorHalf:o)&&!u.mirrorEveryFrame&&!!(w?w():(C++&1)===1),C=0;function A(P,q,W=!1,R=null){let B=R?Math.hypot(P.position.x-R.x,P.position.z-R.z):1/0,I=W?0:ao.smoothstep(B,3.2,6.4);q.value=g.position.y=.02+I*(yf(b.uniforms.uTime.value)-.02)+S.tick(b.uniforms.uTime.value),g.updateMatrixWorld(),b.uniforms.uSeaWorldInverse.value.copy(g.matrixWorld).invert(),P.updateWorldMatrix(!0,!1);let U=H.equals(P.matrixWorld)&&D.equals(P.projectionMatrix),$=k.update(U),V=performance.now()-h;u.mirrorHold!=null||u.mirrorEveryFrame||u.mirrorHalf===!1?T=L()&&(u.mirrorHold!=null||U):T=Yp(U,$,V,o,L()),!(T&&u.mirrorHoldMode!=="texture")&&(P.getWorldDirection(z),g.material.uniforms.uCamPitch.value=Math.min(Math.max(-z.y,0),1),g.material.uniforms.uVfov.value=ao.degToRad(P.fov),z.y=0,z.lengthSq()>1e-6&&(z.normalize(),g.material.uniforms.uCamF.value.set(z.x,z.z)))}return{mesh:g,updateCamera:A,ripples:_,swell:S}}function o5({polygon:e,center:t}){return e.map(([n,o],r)=>{let[i,a]=e[(r+1)%e.length],c=Math.hypot(i-n,a-o);if(!c)return[0,0,1];let d=(a-o)/c,p=(n-i)/c;return[d,p,d*(n-t[0])+p*(o-t[1])]})}var Si=.008333333333333333,b0=e=>{let t=Math.sin(e*127.1+37.7)*43758.5453;return t-Math.floor(t)};function Zp(e,t,n,o){return{d:[0,0],v:[0,0],a:[0,0],w:2*Math.PI*e,damping:t,drag:n,stiffening:o}}function eh(){return{remainder:0,trunk:Zp(.29,.38,.45,1.8),branches:Array.from({length:6},(e,t)=>Zp(.56*(.53+.3*b0(t)),.6+.12*b0(t+9),.3136*(.95+.35*b0(t+3)),2.2))}}function Jp(e,t,n,o){let r=Math.hypot(...t),i=e.drag*r/(1+r*r/36),a=e.w*e.w*(1+e.stiffening*(e.d[0]**2+e.d[1]**2));for(let c=0;c<2;c++)e.a[c]=i*t[c]-a*e.d[c]-2*e.damping*e.w*e.v[c]-.24*(n?.[c]||0),e.v[c]+=e.a[c]*o,e.d[c]+=e.v[c]*o}function th(e,t,n,o){if(!(!Number.isFinite(t)||t<=0))for(e.remainder+=Math.min(t,.1);e.remainder+1e-10>=Si;)Jp(e.trunk,n,null,Si),e.branches.forEach((r,i)=>Jp(r,o[i],e.trunk.a,Si)),e.remainder-=Si}var Pa={centers:[[28.627,9.169,-3.422],[29.807,11.739,-3.172],[30.407,10.414,-3.072],[32.167,10.289,-3.572],[31.942,8.319,-2.247],[33.517,13.904,-2.997]],radii:[[2.328,1.654,2.207],[2.25,1.576,1.722],[1.911,1.843,3.371],[1.484,2.013,2.255],[2.527,1.159,1.746],[2.047,2.124,1.406]],right:[1,0,0],depth:[0,0,1]};function oh({wind:e,collide:t}){let n={base:3,height:17,cx:24,cz:3,tmp:new ze,bbox:null,dynamics:eh(),uTrunk:{value:new ze},uBranch:{value:Array.from({length:6},()=>new ze)},uBase:{value:3},uHeight:{value:17},uFlutter:{value:0},uCentre:{value:new ze},uWidth:{value:12},init(a){this.bbox?this.bbox.union(a):this.bbox=a.clone(),a=this.bbox,this.base=a.min.y,this.height=a.max.y-a.min.y,this.cx=(a.min.x+a.max.x)/2,this.cz=(a.min.z+a.max.z)/2,this.uBase.value=this.base,this.uHeight.value=this.height,this.uCentre.value.set(this.cx,this.cz),this.uWidth.value=Math.max(a.max.x-a.min.x,a.max.z-a.min.z),t.trunk&&(t.trunk.top=this.base+.55*this.height)},step(a){let c=e();c.at(this.cx,this.base+this.height*.78,this.cz,this.tmp);let d=this.tmp.toArray();this.uFlutter.value=this.tmp.length();let p=Array.from({length:6},(m,l)=>{let f=l*2.39996323;return c.at(this.cx+Math.cos(f)*this.uWidth.value*.3,this.base+this.height*(.42+l*.095),this.cz+Math.sin(f)*this.uWidth.value*.3,this.tmp),this.tmp.toArray()});th(this.dynamics,a,d,p),this.uTrunk.value.fromArray(this.dynamics.trunk.d),this.uBranch.value.forEach((m,l)=>m.fromArray(this.dynamics.branches[l].d))}},o={centers:{value:Pa.centers.map(a=>new X(a[0],a[1],a[2]))},radii:{value:Pa.radii.map(a=>new X(...a))},right:{value:new X(...Pa.right)},depth:{value:new X(...Pa.depth)}};return{Tree:n,TREE_VOLUME:o,BARK_DECL:`attribute float _girth; attribute vec3 _grain; varying float vGirth;
#define WOOD_REST (_girth > 0. ? _grain : position)
`,BARK_GIRTH:`
 vGirth = _girth > 0. ? _girth : 1.;
`}}function nh({scene:e,oilSun:t,plasterLive:n,visibleSunOn:o,shadow:r,knobs:i}){let a=new Pn,c={base:new X(-.84,-.242,-.485).normalize(),light:null,t:.5};{let f=new Pc("#ffedd2",.55);f.castShadow=!0,f.shadow.mapSize.set(4096,4096);let s=f.shadow.camera;s.left=-Kt.half,s.right=Kt.half,s.top=Kt.half,s.bottom=-Kt.half,s.near=Kt.near,s.far=Kt.far,f.shadow.bias=-8e-5,f.shadow.normalBias=.055;let u=new hr;u.position.set(8,2,0),a.add(u),f.target=u,a.add(f),a.add(new Nc("#f4f2e8","#aeb492",.45)),c.light=f,d(.5)}function d(f){c.t=f;let s=(f-.5)*Math.PI*.85,u=c.base.clone().applyAxisAngle(new X(0,1,0),s);t.value.copy(u).negate(),c.light.position.copy(u.multiplyScalar(-420)).add(c.light.target.position)}function p(f){n.value=f?1:0,o.value=f?1:0,f?e.add(a):e.remove(a)}function m(){if(!c.light)return;let f=i.shadow||4096;if(f!==c.light.shadow.mapSize.x){c.light.shadow.mapSize.set(f,f),c.light.shadow.map&&(c.light.shadow.map.dispose(),c.light.shadow.map=null);let s=4096/f;c.light.shadow.bias=-8e-5*s,c.light.shadow.normalBias=.055*s}}function l(){c.light&&(c.light.shadow.map&&(r.map.value=c.light.shadow.map.texture,r.matrix.value.copy(c.light.shadow.matrix),r.size.value.copy(c.light.shadow.mapSize)),r.on.value=a.parent===e&&c.light.shadow.map?r.strength??1:0)}return{SUN:c,sunRig:a,placeSun:d,setLiveLight:p,updateShadowMapSize:m,updateShadowUniforms:l}}var r5=18/36;function _i(e){return 2*Math.atan(r5/Math.min(Math.max(e,1),2.4))*180/Math.PI}console.assert(Math.abs(_i(2.4)-23.5366)<.001,"heroFov(2.4) must be the hero lens, 36 mm on 36 mm at 2.4:1");var rh=-.135;function a5(e){let t=Math.min(Math.max((e-2.4)/1.1555555555555554,0),1),n=Math.min(Math.max((e-1)/.6,0),1);return(rh+t*(-.2068-rh))*n}var s5=.122;function ah({canvas:e}){let t=new as(_i(innerWidth/innerHeight),innerWidth/innerHeight,1.5,6e3),n={shift:s5,hold:1};function o(){t.setViewOffset(innerWidth,innerHeight,a5(innerWidth/innerHeight)*innerWidth*n.hold,-n.shift*innerHeight*n.hold,innerWidth,innerHeight)}o();let r=new X(3,4.45,120),i=new X(8,4.45,0);t.position.copy(r);let a=null,c=null,d={target:i.clone(),update(){a?.update()},getDistance:()=>t.position.distanceTo(d.target)};e.style.touchAction="none";let p=()=>c||=import("./OrbitControls-APQDVT7K.js").then(({OrbitControls:w})=>{let v=new w(t,e);v.target=d.target,v.enableDamping=!0,v.dampingFactor=.06,v.minDistance=6,v.maxDistance=320,v.maxPolarAngle=Math.PI*.495,v.enabled=!m.on,a=v}),m=null,l=()=>{};function f(w){m=w.FLY,l=()=>w.syncFromCamera()}function s(w,v,g,b,S,M){return t.position.set(w,v,g),t.lookAt(b,S,M),l(),{eye:t.position.toArray(),yaw:m.yaw,pitch:m.pitch}}function u(w){if(m.on=w==="fly",m.on)d.update(),l(),a&&(a.enabled=!1);else{let g=new X;t.getWorldDirection(g),d.target.copy(t.position).addScaledVector(g,60),t.rotation.z=0,t.fov=m.fov0,o(),a?(a.enabled=!0,a.update()):p().catch(b=>{c=null,console.error("the orbit camera did not load",b)})}let v=document.getElementById("c-cam");v&&v.value!==w&&(v.value=w)}function y(){a&&(a.enabled=!1),t.position.copy(r),d.target.copy(i),t.up.set(0,1,0),t.lookAt(i),t.rotation.z=0,t.aspect=innerWidth/innerHeight,t.fov=m.fov0=_i(t.aspect),o(),t.updateProjectionMatrix(),m.on=!0,l();let w=document.getElementById("c-cam");w&&(w.value="fly")}let x=1.33;function E(){y(),t.position.lerpVectors(i,r,x),d.target.copy(i)}return{camera:t,controls:d,heroFov:_i,HORIZON:n,applyHorizon:o,HERO_POS:r,HERO_TARGET:i,DEFAULT_PULLBACK:x,LOOKAT:s,setCamMode:u,restoreHero:y,restoreDefault:E,bindFly:f}}var i5=1/30;function l5(e,t){let n=e.attributes.position,o=new X,r=new Uint8Array(n.count);for(let i=0;i<n.count;i++)o.fromBufferAttribute(n,i).applyMatrix4(t),r[i]=Zc.some(([a,c,d,p,m])=>Math.hypot(o.x-a-d*(o.y-m),o.z-c-p*(o.y-m))<.125)?1:0;return i=>{let a=i.array,c=[];for(let d=0;d<a.length;d+=3)r[a[d]]&&r[a[d+1]]&&r[a[d+2]]&&c.push(a[d],a[d+1],a[d+2]);return new be(new a.constructor(c),1)}}function sh(e){let t,n=new Promise(r=>{t=r}),o={mesh:null,pending:null,worker:null,sim:null,inFlight:!1,pendingDt:0,buffer:null,from:null,to:null,alpha:1,blendDt:0,lastResultAt:0,ran:0,eye:null,who:[0,0,0,0,0],start(){if(o.begun)return;if(o.begun=!0,!e.url||typeof Worker>"u")return void o.onPage();let r;try{r=new Worker(e.url,{type:"module"})}catch(i){return console.warn("no cloth worker, solving on the page",i),void o.onPage()}r.onmessage=({data:i})=>{i.type==="ready"?t(i):o.result(new Float32Array(i.data),i.dt)},r.onerror=i=>{console.warn("the cloth worker failed, solving on the page",i.message||i),o.worker=null,o.inFlight=!1,o.onPage()},r.postMessage({type:"init",dir:e.dir,top:e.top}),o.worker=r},async onPage(){let{createWashing:r}=await pt(()=>import("./cloth-sim-NECGULH3.js"),"the washing");o.sim=r(e),t(o.sim.shape())},async prepare(r){o.start();let i=await n;return r.updateWorldMatrix(!0,!1),o.hang(r,i)},hang(r,{near:i,far:a,farther:c,lies:d,sewn:p,first:m}){let l=new je,f=m.length/6,s=new Float32Array(f*3),u=new Float32Array(f*3);l.setAttribute("position",new be(s,3)),l.setAttribute("normal",new be(u,3)),l.setAttribute("aCloth",new be(d,4)),l.setAttribute("aSewn",new be(p,4)),l.setIndex(new be(i,1)),l.boundingSphere=new po(new X(ct.mid[0],On(0)-.5,ct.mid[1]),3.7);let y=o.mesh=new He(l,r.material);return y.name="The washing",y.userData={keepPainted:!0,shadowDynamic:!0,dynamic:!0,lod:{near:l.index,far:new be(a,1),sun:new be(c,1),on:"near"}},o.levels=[{error:.0045,index:y.userData.lod.far},{error:.02,index:y.userData.lod.sun}],o.count=f,o.first=m,o.show(m),o.posts=l5(r.geometry,r.matrixWorld),r.geometry.index&&r.geometry.setIndex(o.posts(r.geometry.index)),y},show(r){let i=o.mesh.geometry.attributes.position,a=o.mesh.geometry.attributes.normal,c=i.array,d=a.array;for(let p=0,m=0;m<c.length;p+=6,m+=3)c[m]=r[p],c[m+1]=r[p+1],c[m+2]=r[p+2],d[m]=r[p+3],d[m+1]=r[p+4],d[m+2]=r[p+5];i.needsUpdate=a.needsUpdate=!0},result(r,i){let a=o.from;if(!o.to)o.from=r.slice();else if(o.alpha===1)o.from=o.to;else{let p=o.from,m=o.to,l=o.alpha;for(let f=0;f<r.length;f++)p[f]+=(m[f]-p[f])*l;a=m}let c=performance.now(),d=o.lastResultAt?(c-o.lastResultAt)/1e3:0;o.lastResultAt=c,o.to=r,o.alpha=0,o.blendDt=Math.max(i||0,Math.min(d,.25),.001),o.buffer=a?a.buffer:null,o.inFlight=!1},passer(r){let i=o.who,a=o.eye;if(!a||!(r>0))return;let c=a.x-ct.mid[0],d=a.z-ct.mid[1],p=Math.max(0,Math.abs(c*ct.along[0]+d*ct.along[1])-2.6),m=Math.hypot(p,c*ct.across[0]+d*ct.across[1]),l=a.y>On(0)+1.2?0:Math.min(1,Math.max(0,(2.4-m)/.9)),f=Math.min(1,r*6),s=i[4]>.01?(a.x-i[0])/r:0,u=i[4]>.01?(a.z-i[1])/r:0,y=Math.max(1,Math.hypot(s,u)/2.2);i[2]+=(s/y-i[2])*f,i[3]+=(u/y-i[3])*f,i[0]=a.x,i[1]=a.z,i[4]+=(l-i[4])*f,i[4]<.002&&(i[4]=0)},step(r){if(!o.mesh)return;if(o.passer(r),!o.worker){if(!o.sim)return;let[s,u]=e.state();o.sim.step(r,s,u,o.who),o.show(o.sim.write(o.out||=new Float32Array(o.count*6)));return}o.pendingDt=Math.min(o.pendingDt+r,i5);let i=!!o.seen&&!o.seen();if(!o.inFlight&&!(i&&o.ran>8)){let[s,u]=e.state(),y=o.buffer;o.buffer=null,o.worker.postMessage({type:"step",dt:o.pendingDt,U:s,adv:u,who:o.who,buffer:y},y?[y]:[]),o.ran+=o.pendingDt,o.pendingDt=0,o.inFlight=!0}if(!o.to||o.alpha>=1||(o.alpha=Math.min(1,o.alpha+r/o.blendDt),i))return;let a=o.from,c=o.to,d=o.alpha,p=o.mesh.geometry.attributes.position,m=o.mesh.geometry.attributes.normal,l=p.array,f=m.array;for(let s=0,u=0;u<l.length;s+=6,u+=3)l[u]=a[s]+(c[s]-a[s])*d,l[u+1]=a[s+1]+(c[s+1]-a[s+1])*d,l[u+2]=a[s+2]+(c[s+2]-a[s+2])*d,f[u]=a[s+3]+(c[s+3]-a[s+3])*d,f[u+1]=a[s+4]+(c[s+4]-a[s+4])*d,f[u+2]=a[s+5]+(c[s+5]-a[s+5])*d;p.needsUpdate=m.needsUpdate=!0}};return o}function ih({islandTop:e,clothWorkerUrl:t,syncCloth:n,field:o=[160,80]}){let r={t:{value:0},on:!0,spd:{value:1.8},gust:{value:new X(.9207,.3903,0)}},i=e;function a(v,g){let b=Math.sin(v*127.1+g*311.7)*43758.5453;return b-Math.floor(b)}let c=new Float64Array(256*6).fill(NaN);function d(v,g,b){c[v]=g,c[v+1]=b,c[v+2]=a(g,b),c[v+3]=a(g+1,b),c[v+4]=a(g,b+1),c[v+5]=a(g+1,b+1)}function p(v,g){let b=((g&15)*16+(v&15))*6;return(c[b]!==v||c[b+1]!==g)&&d(b,v,g),b+2}function m(v,g){let b=Math.floor(v),S=Math.floor(g),M=v-b,k=g-S;M=M*M*(3-2*M),k=k*k*(3-2*k);let h=p(b,S),_=c[h],z=c[h+1],T=c[h+2],H=c[h+3];return(_*(1-M)+z*M)*(1-k)+(T*(1-M)+H*M)*k}let l=new Float64Array(8),f=(v,g)=>{l[v]=c[g],l[v+1]=c[g+1],l[v+2]=c[g+2],l[v+3]=c[g+3]},s=aa.toHalfFloat;function u(){let v=0,g=0;for(;v===0;)v=Math.random();for(;g===0;)g=Math.random();return Math.sqrt(-2*Math.log(v))*Math.cos(2*Math.PI*g)}let y={x:NaN,y:NaN,z:NaN},x={dir:new ze(.92,.39).normalize(),mean:1.8,U:1.8,adv:0,step(v){let b=.42*Math.sqrt(Math.max(this.mean,.3)/3);this.U+=.18*(this.mean-this.U)*v+b*Math.sqrt(v)*u(),this.U=Math.max(0,Math.min(this.U,this.mean*1.6+.5)),this.adv+=this.U*.85*v,r.spd.value=this.U,r.gust.value.set(this.dir.x,this.dir.y,this.adv*1.7)},at(v,g,b,S){return y.x=v,y.y=g,y.z=b,this.atPoint(y,S)},atPoint({x:v,y:g,z:b},S){let M=this.dir,k=v*M.x+b*M.y-this.adv,h=-v*M.y+b*M.x,_=m(k*.04,h*.1),z=m(k*.17+7.3,h*.24-3.1),T=.45+1*_+.35*(z-.5),H=.55+.45*Math.min(Math.max((g-i+.4)/5,0),1),D=this.U*T*H,L=(z-.5)*.45,C=Math.cos(L),A=Math.sin(L);return S.x=D*(M.x*C-M.y*A),S.y=D*(M.x*A+M.y*C),S}},E={W:o[0],H:o[1],box:null,tex:null,d:null,v:null,w0:null,uMin:{value:new ze},uSize:{value:new ze(1,1)},uTex:{value:null},uLean:{value:10},uFlut:{value:.03},init(v){this.box=v;let g=this.W*this.H;this.d=new Float32Array(g*2),this.v=new Float32Array(g*2),this.w0=new Float32Array(g);for(let b=0;b<this.H;b++)for(let S=0;S<this.W;S++)this.w0[b*this.W+S]=2*Math.PI*(1.15+.09*(m(S*.11,b*.13)-.5));this.data=new Uint16Array(g*4),this.tex=new xn(this.data,this.W,this.H,dr,vn),this.tex.minFilter=this.tex.magFilter=Jt,this.tex.wrapS=this.tex.wrapT=os,this.tex.needsUpdate=!0,this.uTex.value=this.tex,this.uMin.value.set(v.min.x,v.min.z),this.uSize.value.set(v.max.x-v.min.x,v.max.z-v.min.z)},step(v){if(!this.box)return;let{W:g,H:b,d:S,v:M,w0:k,data:h}=this,_=this.uSize.value.x/g,z=this.uSize.value.y/b,T=this.uMin.value.x,H=this.uMin.value.y,D=.38,L=.7,C=.16,A=3,P=x.dir.x,q=x.dir.y,W=x.adv,R=x.U,B=.55+.45*Math.min(Math.max((i+.4-i+.4)/5,0),1),I=.35,U=(1-I)*1.05*x.mean*x.mean*B*B,$=L*U*P,V=L*U*q,te=L*I,ne=NaN,ee=NaN,Q=NaN,le=NaN;for(let ue=0;ue<b;ue++){let ae=H+(ue+.5)*z,he=ae*q,Z=ae*P;for(let J=0;J<g;J++){let G=ue*g+J,F=G*2,Y=T+(J+.5)*_,fe=Y*P+he-W,pe=-Y*q+Z,ce=fe*.04,K=pe*.1,oe=Math.floor(ce),se=Math.floor(K);ce-=oe,K-=se,ce=ce*ce*(3-2*ce),K=K*K*(3-2*K),(oe!==ne||se!==ee)&&(ne=oe,ee=se,f(0,p(oe,se)));let Ee=(l[0]*(1-ce)+l[1]*ce)*(1-K)+(l[2]*(1-ce)+l[3]*ce)*K;ce=fe*.17+7.3,K=pe*.24-3.1,oe=Math.floor(ce),se=Math.floor(K),ce-=oe,K-=se,ce=ce*ce*(3-2*ce),K=K*K*(3-2*K),(oe!==Q||se!==le)&&(Q=oe,le=se,f(4,p(oe,se)));let we=(l[4]*(1-ce)+l[5]*ce)*(1-K)+(l[6]*(1-ce)+l[7]*ce)*K,Re=R*(.45+1*Ee+.35*(we-.5))*B,Te=(we-.5)*.45,Le=Math.cos(Te),Me=Math.sin(Te),Be=Re*(P*Le-q*Me),lt=Re*(P*Me+q*Le),Qe=Math.sqrt(Be*Be+lt*lt),at=k[G],ko=J>0?F-2:F,Ft=J<g-1?F+2:F,Qt=ue>0?F-2*g:F,Rt=ue<b-1?F+2*g:F,ir=S[ko]+S[Ft]+S[Qt]+S[Rt]-4*S[F],qo=S[ko+1]+S[Ft+1]+S[Qt+1]+S[Rt+1]-4*S[F+1],To=$+te*Qe*Be-at*at*S[F]-2*D*at*M[F]+A*ir,Go=V+te*Qe*lt-at*at*S[F+1]-2*D*at*M[F+1]+A*qo;M[F]+=To*v,M[F+1]+=Go*v,S[F]+=M[F]*v,S[F+1]+=M[F+1]*v;let Ro=Math.sqrt(S[F]*S[F]+S[F+1]*S[F+1]);Ro>C&&(S[F]*=C/Ro,S[F+1]*=C/Ro),h[G*4]=s(S[F]),h[G*4+1]=s(S[F+1]),h[G*4+2]=s(Qe)}}this.tex.needsUpdate=!0}},w=sh({url:n?null:t,dir:x.dir.toArray(),top:i,state:()=>[x.U,x.adv]});return{WIND:r,Wind:x,Grass:E,Cloth:w}}function lh({onReport:e,onEnd:t}){let n=document.getElementById("loading"),o=n&&n.querySelector(".fill"),r=n&&n.querySelector(".pct"),i=-1,a=0,c=0,d=0,p="loading",m=s=>{if(!Number.isFinite(s))return;a=Math.max(a,Math.min(1,s));let u=a===1?100:Math.min(99,Math.round(a*100));u!==i&&(i=u,n?.report?.(u),o&&(o.style.transform="scaleX("+u/100+")"),r&&(r.textContent=u+"%"),n&&n.setAttribute("aria-valuenow",String(u)))},l=s=>{Number.isFinite(s)&&(c=Math.max(c,s),m(c))},f=s=>{clearInterval(d),d=setInterval(()=>{if(a>=s-5e-4){clearInterval(d);return}m(Math.max(c,a+(s-a)*.08))},120)};return m(.02),e(s=>{if(s.type==="progress"&&s.total)l(.02+.43*Math.min(1,s.loaded/s.total));else if(s.type==="stage"){let u={decoding:[.45,.6],building:[.6,.76],expanding:[.78,.803],warming:[.76,.99]}[s.stage];u&&typeof s.frac=="number"?(clearInterval(d),l(u[0]+(u[1]-u[0])*Math.min(1,s.frac))):u&&(l(u[0]),f(s.stage==="warming"?.855:u[1]))}else s.type==="ready"&&(clearInterval(d),l(1))}),addEventListener("message",s=>{s.origin!==location.origin||s.source!==window.parent||!s.data||p==="done"||s.data.isola==="progress"&&typeof s.data.f=="number"&&l(Math.min(.99,s.data.f))}),{ready(){p!=="done"&&(p="done",clearInterval(d),t())},get state(){return p}}}var ch=e=>(e=Math.min(1,Math.max(0,e)),e*e*(3-2*e)),S0=e=>Math.atan2(Math.sin(e),Math.cos(e)),c5=1.9;function fh({camera:e,canvas:t,FLY:n,moving:o,groundY:r,trunk:i,onChange:a,enabled:c,lens:d=()=>{}}){let p={up:1.2,ahead:.1,lean:.46,dip:.2,nod:.09,wide:{fov:48,pitch:-.035},tall:{fov:64,pitch:-.02},open:40.2,near:.12,down:-1.15,high:.75},m=(Z=innerWidth/innerHeight)=>{let J=ch((Z-.5)/1.1),G=p.tall,F=p.wide,Y=G.fov+(F.fov-G.fov)*J,fe=2*Math.atan(Math.tan(p.open*Math.PI/180)/Z)*180/Math.PI;return{fov:Math.min(Y,Math.max(32,fe)),pitch:G.pitch+(F.pitch-G.pitch)*J}},l=0,f=null,s=()=>f?f.lens(innerWidth/innerHeight):m(),u=Z=>{Z===l&&!Z||(l=Z,d(Z,s().fov,p.near))},y=null,x=[],E="free",w=null,v=new Cc,g=new ze;function b(Z){Z.updateWorldMatrix(!0,!1);let J=Z.geometry;J.boundingBox||J.computeBoundingBox();let G=J.boundingBox.clone(),F=J.attributes.position,Y=-1/0,fe=new X,pe=(G.max.x-G.min.x)*.2,ce=(G.min.z+G.max.z)/2;if(F&&F.array)for(let Ee=0;Ee<F.count;Ee++)fe.fromBufferAttribute(F,Ee),Math.abs(fe.x)<pe&&fe.z>ce&&fe.y>Y&&(Y=fe.y);Number.isFinite(Y)||(Y=G.min.y+(G.max.y-G.min.y)*.4);let K=Z.matrixWorld.clone(),oe=new X(0,Y,ce+(G.max.z-ce)*.15).applyMatrix4(K),se=new X().setFromMatrixColumn(K,2);se.y=0,se.normalize(),y={mat:K,inv:K.clone().invert(),bb:G,seat:oe,fwd:se}}function S(Z,J=0){Z.updateWorldMatrix(!0,!1);let G=Z.geometry;G.boundingBox||G.computeBoundingBox();let F=G.boundingBox.clone();J&&F.expandByScalar(-J),x.push({inv:Z.matrixWorld.clone().invert(),bb:F})}let M=new X,k=new X,h=new Ke,_=new Ec,z=new X;function T(Z,J,G,F,Y){if(M.copy(G.origin).applyMatrix4(Z),k.copy(G.direction).transformDirection(Z),h.copy(J),F){let fe=new X().setFromMatrixColumn(Y,0).length(),pe=new X().setFromMatrixColumn(Y,1).length(),ce=new X().setFromMatrixColumn(Y,2).length();h.min.x-=F/fe,h.max.x+=F/fe,h.min.y-=F/pe,h.max.y+=F/pe,h.min.z-=F/ce,h.max.z+=F/ce}return _.set(M,k),_.intersectBox(h,z)?z.applyMatrix4(Z.clone().invert()).distanceTo(G.origin):1/0}function H(Z,J,G){if(!y||!c())return!1;let F=t.getBoundingClientRect();g.set((Z-F.left)/F.width*2-1,-((J-F.top)/F.height)*2+1),e.updateMatrixWorld(),v.setFromCamera(g,e);let Y=v.ray,fe=y.seat.distanceTo(Y.origin),pe=F.height/2/Math.tan(e.fov*Math.PI/360),ce=Math.max(.05,(G?14:4)*fe/pe),K=T(y.inv,y.bb,Y,ce,y.mat);if(!Number.isFinite(K))return!1;for(let oe of x)if(T(oe.inv,oe.bb,Y,0,null)<K-.3)return!1;if(i()){let oe=i(),se=Y.origin.x-oe.x,Ee=Y.origin.z-oe.z,we=Y.direction.x,Re=Y.direction.z,Te=we*we+Re*Re,Le=2*(se*we+Ee*Re),Me=se*se+Ee*Ee-.6*.6,Be=Le*Le-4*Te*Me;if(Te>1e-9&&Be>0){let lt=(-Le-Math.sqrt(Be))/(2*Te);if(lt>0&&lt<K-.3&&Y.origin.y+Y.direction.y*lt<oe.top)return!1}}return!0}let D=(Z,J,G,F=new X)=>F.set(y.seat.x+y.fwd.x*G-y.fwd.z*Z,y.seat.y+J,y.seat.z+y.fwd.z*G+y.fwd.x*Z),L=()=>Math.atan2(-y.fwd.x,-y.fwd.z);function C(Z,J,G=new X){D(0,p.up+Math.sin(J)*p.nod,p.ahead,G);let F=p.lean+p.dip*ch((-J-.15)/.75);return G.x+=Math.sin(Z)*F,G.z+=Math.cos(Z)*F,G}let A=()=>{let Z=L(),{pitch:J}=m();return{pos:C(Z,J),yaw:Z,pitch:J}};function P(){let Z=new X;y.mat.decompose(new X,new xt,Z);let J=y.seat.clone().applyMatrix4(y.inv),G=D(0,0,(y.bb.max.z-J.z)*Z.z+c5+.35),F=i();if(F){let Y=G.x-F.x,fe=G.z-F.z,pe=Math.hypot(Y,fe);if(pe<F.r+.2){let ce=(F.r+.2)/Math.max(pe,.001);G.x=F.x+Y*ce,G.z=F.z+fe*ce}}return G.y=Math.max(1.2,r(G.x,G.z)+1.8),{pos:G,yaw:n.yaw,pitch:Math.max(-.1,Math.min(.2,n.pitch))}}let q=Z=>(Z=Math.pow(Z,.85),Z*Z*Z*(Z*(6*Z-15)+10));function W(Z){let J=0;for(let ce=1;ce<Z.length;ce++)J+=Math.hypot(Z[ce].x-Z[ce-1].x,Z[ce].z-Z[ce-1].z);let G=Math.min(600,Math.max(8,Math.ceil(J/.08))),F=J/G,Y=[Z[0]],fe=1,pe=0;for(let ce=1;ce<G;ce++){let K=Z[fe-1],oe=Z[fe],se=Math.hypot(oe.x-K.x,oe.z-K.z);for(;ce*F-pe>se&&fe<Z.length-1;)pe+=se,fe++,K=oe,oe=Z[fe],se=Math.hypot(oe.x-K.x,oe.z-K.z);let Ee=(ce*F-pe)/(se||1);Y.push({x:K.x+(oe.x-K.x)*Ee,z:K.z+(oe.z-K.z)*Ee})}if(Y.push(Z.at(-1)),Z.length>2)for(let ce=Math.ceil(2*(.4/F)**2)+6;ce--;){let K=Y[0];for(let oe=1;oe<G;oe++){let se=Y[oe];Y[oe]={x:se.x*.5+(K.x+Y[oe+1].x)*.25,z:se.z*.5+(K.z+Y[oe+1].z)*.25},K=se}}return{p:Y,L:J}}let R=.8,B=new X;function I(Z,J,G,F,Y=S0(J.yaw-n.yaw)){let fe=(F==="seated"?n.vel:B).clone().setY(0).clampLength(0,3);B.set(0,0,0),w={lens:l,T:G,from:{y:e.position.y,yaw:n.yaw,pitch:n.pitch},turn:Y,end:J,way:G?W([{x:e.position.x,z:e.position.z},...Z,{x:J.pos.x,z:J.pos.z}]):null,coast:fe,t:0,next:F}}function U(Z){let J=Z.x-y.seat.x,G=Z.z-y.seat.z,F=y.fwd,Y=-J*F.z+G*F.x,fe=J*F.x+G*F.z,pe=i(),ce=Y<0?-1:1,K=[];if(fe<.9&&!(Math.abs(Y)<1.2&&fe>.2)){if(pe){let oe=D(ce*2.1,0,-.3),se=oe.x-Z.x,Ee=oe.z-Z.z,we=Math.min(1,Math.max(0,((pe.x-Z.x)*se+(pe.z-Z.z)*Ee)/(se*se+Ee*Ee||1)));Math.hypot(Z.x+se*we-pe.x,Z.z+Ee*we-pe.z)<1.1&&(ce=-ce)}(Math.abs(Y)<1.6||fe<-.6)&&K.push(D(ce*2.15,0,-.3)),K.push(D(ce*1.35,0,.95))}else fe>1.1&&K.push(D(Math.max(-.5,Math.min(.5,Y)),0,.9));return{list:K,way:ce}}function $(){let{list:Z,way:J}=U(e.position),G=A(),F=S0(G.yaw-n.yaw);Math.abs(F)>2.6&&F*J>0&&(F-=J*2*Math.PI);let Y=0,fe=e.position;for(let pe of[...Z,G.pos])Y+=Math.hypot(pe.x-fe.x,pe.z-fe.z),fe=pe;I(Z,G,Math.min(7.2,Math.max(2.9,1.6+.85*Math.pow(Y,.62),2.2+.75*Math.abs(F))),"seated",F)}function V(Z,J=null){if(!(!(y||J)||E==="in"||E==="seated")){if(f=J,E="in",a(!0),f){let G=f.pose(innerWidth/innerHeight),F=S0(G.yaw-n.yaw);I([],G,Z?0:f.lasts(e.position.distanceTo(G.pos),Math.abs(F)),"seated",F),Z&&ne(0);return}Z?(I([],A(),0,"seated"),ne(0)):$()}}function te(){if(E!=="seated"&&E!=="in")return;if(f){I([],f.out(n),f.up,"free"),E="out",a(!1);return}let Z=E==="seated"||e.position.distanceTo(y.seat)<1.6,J=P(),G=Z?[]:U(e.position).list;I(G,J,Z?1.7:2.2,"free"),E="out",a(!1)}function ne(Z){if(E!=="free"){if((E==="seated"||E==="in")&&o()&&te(),n.vel.set(0,0,0),w){let J=w;J.t=Math.min(J.T,J.t+Z);let G=J.T>0?J.t/J.T:1,F=q(G),{from:Y,end:fe}=J;if(G<1){let{p:pe}=J.way,ce=J.t<R?J.t*(1-J.t/R)**3:0,K=F*(pe.length-1),oe=Math.min(pe.length-2,Math.floor(K)),se=K-oe;B.copy(e.position),e.position.set(pe[oe].x+(pe[oe+1].x-pe[oe].x)*se+J.coast.x*ce,Y.y+(fe.pos.y-Y.y)*F,pe[oe].z+(pe[oe+1].z-pe[oe].z)*se+J.coast.z*ce),Z>0&&B.subVectors(e.position,B).divideScalar(Z),n.yaw=Y.yaw+J.turn*F,n.pitch=Y.pitch+(fe.pitch-Y.pitch)*F}else e.position.copy(fe.pos),n.yaw=Y.yaw+J.turn,n.pitch=fe.pitch,B.set(0,0,0);n.lookX=n.lookY=0,u(J.lens+((J.next==="seated"?1:0)-J.lens)*F),e.rotation.set(n.pitch,n.yaw,0,"YXZ"),J.t>=J.T&&(E=J.next,w=null,f&&(E==="free"?f=null:f.settle()));return}E==="seated"&&(u(1),f?f.keep(n,Z,e.position):(n.pitch=Math.max(p.down,Math.min(p.high,n.pitch)),C(n.yaw,n.pitch,e.position)),e.rotation.set(n.pitch,n.yaw,0,"YXZ"))}}let ee=null,Q=null,le=0,ue=0,ae=!1;t.addEventListener("pointerdown",Z=>{Z.isPrimary&&Z.button===0&&(Q={id:Z.pointerId,x:Z.clientX,y:Z.clientY,t:performance.now()})}),addEventListener("pointerup",Z=>{let J=Q;if(Q=null,!J||Z.pointerId!==J.id)return;let G=Z.pointerType!=="mouse",F=G?12:6;Math.hypot(Z.clientX-J.x,Z.clientY-J.y)>F||performance.now()-J.t>600||(E==="free"&&H(Z.clientX,Z.clientY,G)?V(!1):E==="free"&&ee&&(g.set(Z.clientX/innerWidth*2-1,1-Z.clientY/innerHeight*2),e.updateMatrixWorld(),v.setFromCamera(g,e),ee.hit(v.ray)&&V(!1,ee)))}),t.addEventListener("pointermove",Z=>{if(Z.pointerType!=="mouse"||Z.buttons){ae&&he(!1);return}let J=Z.clientX,G=Z.clientY,F=()=>{le=performance.now(),he(E==="free"&&H(J,G,!1))};clearTimeout(ue),performance.now()-le>60?F():ue=setTimeout(F,60)}),t.addEventListener("pointerleave",()=>he(!1));function he(Z){Z!==ae&&(ae=Z,document.body.classList.toggle("over-bench",Z))}return{addBench:b,addOccluder:S,get offer(){return ee},set offer(Z){ee=Z},tick:ne,sit:V,stand:te,pose:A,headAt:C,holds:()=>E!=="free",release(){E!=="free"&&(E="free",w=null,u(0),a(!1),f=null)},refit(){l&&d(l,s().fov,p.near)},lens:m,get state(){return E},get place(){return f},ready:()=>!!y&&c(),far:Z=>y?Math.hypot(Z.x-y.seat.x,Z.z-y.seat.z):1/0,get info(){return y&&{seat:y.seat.toArray(),fwd:y.fwd.toArray(),ground:r(y.seat.x,y.seat.z)}},LOOK:p}}function uh(e,t){let n=e.matrixWorld.clone().invert(),o=new ke,r=Rs(n),i=new Lt,a=new Ke,c=new X,d=new X,p=[],m=new WeakMap;function l(x){if(!x.isPerspectiveCamera||x.isArrayCamera||!e.visible)return 0;x.updateWorldMatrix(!0,!1),o.multiplyMatrices(n,x.matrixWorld),c.setFromMatrixPosition(o);let E=c.z>t.z[1]?1:c.z<t.z[0]?-1:0;if(!E||c.y<.2||c.y>3.2)return 0;let w=t.z[E>0?1:0];if(Math.abs(c.z-w)>5)return 0;o.multiply(x.projectionMatrixInverse);for(let v=0;v<4;v++)if(d.set(v&1?1:-1,v&2?1:-1,-1).applyMatrix4(o),(d.z-w)*E<.1||(d.sub(c),d.z*E>=0)||(d.multiplyScalar((w-.4*E-c.z)/d.z).add(c),!(d.x>t.x[0]+.6&&d.x<t.x[1]-.6&&d.y>-.35&&d.y<3.3)))return 0;return E}function f(x){x?.visible&&(x.visible=!1,p.push(x))}function s(x,E){if(!x.visible||x.castShadow||!x.geometry.boundingBox)return;let w=m.get(x);w||(x.updateWorldMatrix(!0,!1),w=x.geometry.boundingBox.clone().applyMatrix4(o.multiplyMatrices(n,x.matrixWorld)),m.set(x,w)),(E>0?w.max.z<t.z[1]-1.5:w.min.z>t.z[0]+1.5)&&f(x)}function u(x,E,w,v){let g=l(x);if(g){if(f(E),v){o.multiplyMatrices(x.projectionMatrix,x.matrixWorldInverse).multiply(e.matrixWorld),i.setFromProjectionMatrix(o);let b=t.z[g>0?1:0],S=(M,k)=>{!M.visible||!M.geometry.boundingBox||(a.copy(r.local(M,k)),g>0?a.min.z=Math.max(a.min.z,b-.45):a.max.z=Math.min(a.max.z,b+.45),(a.isEmpty()||!i.intersectsBox(a))&&r.omit(M))};for(let{mesh:M,drift:k}of v)S(M,k);for(let M of w)S(M.mesh,1.05);return}for(let b of w)s(b.mesh,g)}}function y(){for(r.end();p.length;)p.pop().visible=!0}return{covered:l,begin:u,end:y}}var mh=[.003,.006],_0=6e3;function dh({camera:e,size:t=512,share:n=.05,knobs:o={}}){let r=[],i=[],a=new X,c=new X;function d(l,f=0){l.geometry.boundingSphere||l.geometry.computeBoundingSphere(),r.some(s=>s.o===l)||r.push({o:l,least:f})}function p(){if(o.lakeLevels===!1)return;let l=.5*t*Math.abs(e.projectionMatrix.elements[5])/n;for(let{o:f,least:s}of r){let u=f.geometry,y=u.index,x=u.boundingSphere;f.getWorldScale(c);let E=a.copy(x.center).applyMatrix4(f.matrixWorld).distanceTo(e.position)-x.radius*Math.max(c.x,c.y,c.z),w=y;for(let{error:v,index:g}of f.userData.lod?.fine||[])g.count<w.count&&(v<=s||E>v*l)&&(w=g);w!==y&&(i.push(f,y),u.setIndex(w))}}function m(){for(;i.length;){let l=i.pop();i.pop().geometry.setIndex(l)}}return{add:d,mirror:p,main:m,list:r}}var E0=5e4,ph=e=>e.isInterleavedBufferAttribute?e.data:e,M0=e=>{let t=e.getWorldScale(new X);return Math.max(t.x,t.y,t.z)||1};function hh(e,t){let n=new Set;for(let r of t){for(let i of Object.values(r.geometry.attributes))n.add(ph(i));r.geometry.index&&n.add(r.geometry.index)}let o=[];return e.traverse(r=>{r.isMesh&&r.geometry&&Object.values(r.geometry.attributes).some(i=>n.has(ph(i)))&&o.push(r)}),o}function vh(e,t,{workerUrl:n,ratio:o=.2,error:r=.03,far:i=null,farOnly:a=[],keep:c=new Set}){return new Promise((d,p)=>{let m;try{m=new Worker(n,{type:"module"})}catch(x){p(x);return}let l=[],f=performance.now(),s=0,u=(x,E,w,v)=>{let g=x.geometry,b=g.index,S=g.attributes.position;if(!b||!b.array||!S||g.groups.length)return;let M=S.count,k=new Float32Array(M*3);for(let _=0;_<M;_++)k[_*3]=S.getX(_),k[_*3+1]=S.getY(_),k[_*3+2]=S.getZ(_);let h=new Uint32Array(b.array);l.push({id:s,o:x,level:E,before:h.length/3,n:M}),m.postMessage({id:s++,index:h,positions:k,target:Math.max(3,Math.floor(h.length*w/3)*3),error:v/M0(x),lock:E==="near"},[h.buffer,k.buffer])};for(let x of e)u(x,"near",x.userData.lightenRatio||o,x.userData.lightenError||r),i&&u(x,"far",i.ratio,i.error);if(i)for(let x of a)u(x,"far",i.ratio,i.error);if(!l.length){m.terminate(),d([]);return}let y=new Map;m.onerror=x=>{m.terminate(),p(x.error||new Error(x.message))},m.onmessage=({data:{id:x,index:E}})=>{if(y.set(x,E),y.size<l.length)return;m.terminate();for(let g of t)g.geometry.dispose();let w=new Map;for(let g of l){let b=y.get(g.id),S=new be(g.n<=65536?new Uint16Array(b):b,1),M=g.o.userData.lod||(g.o.userData.lod={near:g.o.geometry.index,far:null,on:"near"});g.level==="near"?(g.o.geometry.setIndex(S),M.near=S):M.far=S;let k=w.get(g.o)||w.set(g.o,[g.o.name,g.before,g.before,g.before]).get(g.o);k[g.level==="near"?2:3]=b.length/3}for(let g of t)c.has(g.geometry)||Sr(g,new Set);let v=[...w.values()];v.forEach(g=>g.push(Math.round(performance.now()-f))),d(v)}})}function Ei(e){return e.filter(t=>t.geometry.index&&t.geometry.index.array&&t.geometry.attributes.position&&!t.geometry.groups.length).map(t=>{let n=t.geometry.attributes.position,o=n.count,r=new Float32Array(o*3);for(let i=0;i<o;i++)r[i*3]=n.getX(i),r[i*3+1]=n.getY(i),r[i*3+2]=n.getZ(i);return{o:t,positions:r,index:new Uint32Array(t.geometry.index.array),n:o,scale:M0(t)}})}function xh(e,{workerUrl:t,ratio:n=.04,error:o=.4,fine:r=null,later:i=a=>a()}){return new Promise((a,c)=>{let d;try{d=new Worker(t,{type:"module"})}catch(s){c(s);return}let p=performance.now(),m=new Map,l=[];for(let s of e)if(s.before=s.index.length/3,n&&l.push({j:s,ratio:n,error:o}),r)for(let u of r.errors)l.push({j:s,ratio:0,error:u,fine:!0});let f=l.length;if(!f){d.terminate(),a([]);return}d.onerror=s=>{d.terminate(),c(s.error||new Error(s.message))},d.onmessage=({data:{id:s,index:u}})=>{let{j:y,error:x,fine:E}=l[s],w=new be(y.n<=65536?new Uint16Array(u):u,1),v=m.get(y)||m.set(y,[y.o.name,y.before,0]).get(y),g=y.o.userData.lod||(y.o.userData.lod={near:y.o.geometry.index,far:null,on:"near"});if(E?((v.fine||={})[x]=u.length/3,u.length<g.near.count/2&&((g.fine||=[]).push({error:x,index:w}),g.fine.sort((b,S)=>b.error-S.error))):(g.far=w,v[2]=u.length/3),--f===0){if(d.terminate(),r)for(let{o:S}of e){let{near:M,fine:k}=S.userData.lod;k&&i(()=>T0(S,r.moving.includes(S)?k.at(-1).index:M))}let b=[...m.values()];b.forEach(S=>S.push(Math.round(performance.now()-p))),a(b)}},l.forEach(({j:s,ratio:u,error:y},x)=>{let E=l[x+1]?.j!==s,w=E?s.index:s.index.slice(),v=E?s.positions:s.positions.slice();d.postMessage({id:x,index:w,positions:v,target:Math.max(3,Math.floor(s.before*u)*3),error:y/s.scale,lock:!1},[w.buffer,v.buffer]),E&&(s.index=s.positions=null)})})}var f5=e=>{let t=e.getWorldScale(new X),n=Math.max(t.x,t.y,t.z);return n/Math.min(t.x,t.y,t.z)<1.01?null:t.toArray().map(o=>o/n)};function z0(e){return e.filter(t=>(t.userData.lod?.near||t.geometry.index)?.array&&t.geometry.attributes.position&&!t.geometry.groups.length).map(t=>{let n=t.geometry,o=n.attributes.position.count,r=i=>{let a=new Float32Array(o*i.itemSize);for(let c=0,d=0;c<o;c++)for(let p=0;p<i.itemSize;p++)a[d++]=i.getComponent(c,p);return a};return{o:t,n:o,index:new Uint32Array((t.userData.lod?.near||n.index).array),positions:r(n.attributes.position),scale:M0(t),stretch:f5(t),attributes:Object.keys(n.attributes).filter(i=>i!=="position"&&!/^(_tree_id|_height|_phase|aDye|aCloth)$/.test(i)).map(i=>({name:i,size:n.attributes[i].itemSize,array:r(n.attributes[i])}))}})}function Oa(e,t=3e3,n=()=>!1){let o=new Map,r=[];e.traverse(a=>{a.isMesh&&o.set(a.geometry,(o.get(a.geometry)||0)+1)});let i=a=>{for(;a;a=a.parent)if(a.userData.graded)return!0;return!1};return e.traverse(a=>{let c=a.geometry;!a.isMesh||!a.frustumCulled||/grass/.test(a.name)||a.isSkinnedMesh||a.isInstancedMesh||a.isBatchedMesh||c.isInstancedBufferGeometry||Array.isArray(a.material)||!c.index||(a.userData.lod?.near||c.index).count<t*3||c.groups.length||c.morphAttributes.position||c.drawRange.start||c.drawRange.count!==1/0||a.onBeforeRender!==hr.prototype.onBeforeRender||o.get(c)>1||c.userData.dynamic||a.userData.dynamic||a.userData.lod?.fine||Object.values(c.attributes).some(d=>d.isInstancedBufferAttribute||d.usage===rs)||i(a)||n(a)||r.push(a)}),r}function k0(e,{workerUrl:t,errors:n=[.003,.006,.01,.02],each:o=()=>{}}){return new Promise((r,i)=>{if(!e.length){r([]);return}let a;try{a=new Worker(t,{type:"module"})}catch(l){i(l);return}let c=[],d=performance.now(),p=0,m=()=>{let{o:l,index:f,positions:s,attributes:u,scale:y,stretch:x}=e[p];a.postMessage({mesh:{index:f,positions:s,attributes:u,scale:y,stretch:x,errors:n,keep:l.userData.keepThin??.5}})};a.onerror=l=>{a.terminate(),i(l.error||new Error(l.message))},a.onmessage=({data:l})=>{let f=e[p],s=f.o.userData.lod||={near:f.o.geometry.index,far:null,on:"near"},u=s.near.count,y=[f.o.name,f.index.length/3,u/3];l.forEach((x,E)=>{x.length>u/1.5||(u=x.length,y.push(u/3),(s.fine||=[]).push({error:n[E],index:new be(f.n<=65536?new Uint16Array(x):x,1)}))}),c.push(y),o(f),f.index=f.positions=f.attributes=null,++p<e.length?m():(a.terminate(),c.ms=Math.round(performance.now()-d),r(c))},m()})}function T0(e,t){let n=null;e.userData.castIndex=t,e.onBeforeShadow=()=>{n=e.geometry.index,e.geometry.setIndex(t)},e.onAfterShadow=()=>{n&&e.geometry.setIndex(n),n=null}}function gh(e=!1){let t=[],n=new Float64Array(16);return{add:o=>{t.push(o)},get waiting(){return t.length},look({matrixWorld:{elements:o}}){let r=0;for(let i=0;i<16;i++)r=Math.max(r,Math.abs(o[i]-n[i])),n[i]=o[i];if(e||r>.002)for(;t.length;)t.shift()()}}}function Ln({at:e=80,back:t=65}){let n=[],o=new X,r=new X;function i(f){f.geometry.boundingSphere||f.geometry.computeBoundingSphere(),n.push(f)}let a=!1;function c(f){a=!1;for(let s of n){let u=s.userData.lod;if(!u||!u.far)continue;o.copy(s.geometry.boundingSphere.center).applyMatrix4(s.matrixWorld),s.getWorldScale(r);let y=o.distanceTo(f.position)-s.geometry.boundingSphere.radius*Math.max(r.x,r.y,r.z);u.on==="near"&&y>e?(s.geometry.setIndex(u.far),u.on="far",a=!0):u.on==="far"&&y<t&&(s.geometry.setIndex(u.near),u.on="near",a=!0)}}function d(f){return c(f),a}function p(){for(let f of n){let s=f.userData.lod;s&&s.far&&s.on==="near"&&f.geometry.setIndex(s.far)}}function m(){for(let f of n){let s=f.userData.lod;if(s&&s.far&&s.on==="near"){let u=s.drawn||s.near;f.geometry.index!==u&&f.geometry.setIndex(u)}}}function l(f,s,u=1/3){for(let y of n){let x=y.userData.lod;if(!x.fine)continue;o.copy(y.geometry.boundingSphere.center).applyMatrix4(y.matrixWorld),y.getWorldScale(r);let E=o.distanceTo(f.position)-y.geometry.boundingSphere.radius*Math.max(r.x,r.y,r.z),w=x.on==="far"?x.far:x.near;for(let{error:v,index:g}of x.fine)g.count<w.count&&E>(x.drawn===g?.9:1)*v*s/u&&(w=g);x.drawn=w,y.geometry.index!==w&&y.geometry.setIndex(w)}}return{add:i,update:d,meshes:n,mirror:p,main:m,eye:l}}var mn=typeof WebAssembly=="object"&&rl.supported,_o=mn?rl:(await import("./meshopt_decoder_reference.module-4HGMMLP2.js")).MeshoptDecoder;mn||console.warn("WebAssembly is unavailable here: the world decodes in plain JS (slower)");var co="v923",X0="9f83aca2",Bh,u5=new Promise(e=>{Bh=e}),We=new URLSearchParams(location.search).has("dev");We&&document.body.classList.add("dev");var Wh=Promise.resolve(Gm).then(Z1),_e=new URLSearchParams(location.search),ro=matchMedia("(hover: none) and (pointer: coarse)").matches,Fe={lodOff:!1,lodRangeOff:!1,mirrorKeep:void 0,kuwLoop:!1,shadow:0,noMirror:!1,mirrorEveryFrame:!1,shadowEveryFrame:void 0,shadowHold:!1,mirrorHold:void 0,mirrorHoldMode:"direction",shadowCache:!0};window.KNOBS=Fe;Fe.slim=Yf;var or=_e.has("capture")?null:Qm(),Y0=Zs&&!or;or&&jm();var{WORLD_URL:Nh,GLB_URL:Ph,GLB_ABS:W0,GLB_BYTES:yh,halfMeadow:m5,MEADOW_URL:d5,MEADOW_ABS:p5,MEADOW_SOURCE:Ui,MEADOW_REST_URL:h5,MEADOW_REST_ABS:Oh}=$f(_e,We,ro&&mn);window.WORLD_URL=Nh;var ar=lh({onReport:Vm,onEnd:()=>{Eo.readyAt||(Eo.readyAt=performance.now()),setTimeout(()=>document.body.classList.add("ready"),Zs?1800:300)}}),Q0,Ch=new Promise(e=>{Q0=e}),Fh=async e=>{let t=Y0?await Km(W0,co,yh):null;return pt(()=>Ms({url:Ph,abs:W0,blob:t,size:yh,asked:e,cache:!Nh&&!We&&!t?"background":!1},(n,o)=>{yt({type:"progress",loaded:n,total:o}),o-n<25e4&&Q0()}),"the island",hs)},Ih=e=>(console.error("island_world.glb failed to load",e),sn("The island could not load."),null),v5=performance.now(),qh=null,wh=Y0?null:new Promise(e=>{qh=e}),Z0=Y0?null:Fh(qh).catch(Ih),Gh=hf(co),x5=ro&&!(We&&_e.has("phonesky"))?xf(!0,X0):null;wh&&await Promise.race([wh,new Promise(e=>setTimeout(e,100))]);var ge=(()=>{try{return new Rc({powerPreference:ro?"high-performance":"default",antialias:_e.has("aa"),preserveDrawingBuffer:_e.has("capture")})}catch(e){throw sn("This browser could not start WebGL 2 for the island."),e}})();ge.debug.checkShaderErrors=We;Z0||=Fh().catch(Ih);var N0=()=>pt(al(()=>import("./ktx2-loader-3FGZJ36M.js"),"the texture reader"),"the texture reader",hs),Uh=/island_world_phone/.test(Ph),Pi=tu(ge),Vh=async(e,t)=>Pi?new Ds:Object.assign(new(await e).KTX2Loader().setWorkerLimit(Qi).setTranscoderPath(new URL("./basis/",location.href).href).detectSupport(ge),{early:t}),J0=Uh&&!Pi?N0():null,g5=J0&&vf();for(let e of[J0,window.GRIDS_FETCH])e?.catch(()=>{});ro&&x0(ge,4);of(ge,{size:ro?512:1024});sf(ge,ro?512:1024);af(ge);zp(ge,()=>ar.state!=="done"?!1:(q0.last&&!(or&&performance.now()-Se.ready<6e4)&&Ym({...q0.last,hour:uo?.turn??0,bench:qe.state!=="free"&&!qe.place}),!0));ge.shadowMap.enabled=!0;ge.shadowMap.type=uc;var y5=e=>pt(()=>import("./detect-gpu-N7LOP73L.js"),"the table of GPUs").then(t=>t.getGPUTier(e)),fn=!ro&&!_e.get("tier")&&!_e.has("capture")?await yr(y5({glContext:ge.getContext(),benchmarksURL:"./gpu-benchmarks"}).catch(()=>null),"the table of GPUs",4e3):null,ec=!!(fn&&fn.type==="BENCHMARK"&&fn.tier<=1),w5=ec||!mn;mn||console.info("no WebAssembly (the JavaScript optimizer is blocked here): the light tier");fn&&console.info(`gpu: ${fn.gpu||"?"} rank ${fn.tier} (${fn.type})${fn.fps?" (~"+fn.fps+" fps in the table)":""}${ec?" - the light tier":""}`);var $h=!1,zo=Gp({renderer:ge,q:_e,touchFirst:ro,dev:We,knobs:Fe,mirrorTarget:()=>fo&&fo.userData.mirror,onDprChange:()=>{$h&&St.resize()},light:w5,hooks:{samples:e=>{let t=St.samples;return St.setSamples(e),t},kuwHalf:e=>{let t=St.kuwaharaHalf;return St.setKuwaharaHalf(e),t},bladeNear:e=>{let t=$a.value;return $a.value=e,ks({near:e,far:Ki.value,from:rr.value.x,to:rr.value.y,feet:Xi.value}),t}}}),ve=zo.memory,Eo=zo.TIER;ve&&x0(ge,4);window.TIER=Eo;window.applyDpr=zo.applyDpr;Object.assign(ge.domElement.style,{display:"block",width:"100%",height:"100%",objectFit:"cover"});ge.setDrawingBufferSize(innerWidth,innerHeight,zo.fitDpr(zo.dpr));addEventListener("resize",zo.requestResize);ge.toneMapping=xc;ge.outputColorSpace=Lo;document.getElementById("app").appendChild(ge.domElement);var xe=new Vo;_e.has("noorder")||i1(De,ge,xe);var P0=null,Ht=cp(),jh=e=>{let t=window.HOUSE_WALK;return t?.ajar?t.windows?.glass(e)||null:er?.from(e.position)?er:null},b5=Rd(xe,Xo,Fe,jh,()=>U0,Ht,e=>Fe.storeys!==!1&&window.HOUSE_WALK?.ajar&&window.HOUSE_WALK.storeys?.from(e)||null,e=>P0?.from(e.position)?P0:null);xe.background=new jt("#8b95ab");xe.fog=new Lc("#98a0b2",900,3400);var O0={value:null},ja={value:new X(.84,.242,.485).normalize()},tc={value:1},bh=window.GRIDS_FETCH,Bn=await pt(al(async()=>{let e=bh||fetch("./world-grids.bin?v="+co);bh=null;let t=await e;if(!t.ok)throw new Error("world-grids.bin "+t.status);return Q1(await t.arrayBuffer())},"the ground"),"the ground",hs).catch(e=>{throw sn("The island could not load."),e});P0=Sp(Bn.island);var S5=yp(Bn.island),ta={...Bn.profile,originalGround:Bn.ground},Dt=Of?Cf(Bn.island,.02,{trunk:jo}):null,Kh=ta.offsets[re.nodes.house],Pe={state:"idle",pending:!1,door:null,load:()=>{}},kt={value:1};for(let e of Object.values(Qs.views))for(let t of["eye","target"])e[t][1]+=Kh;var nr=[],Vi={value:pf(new Wc,"./interior-warm.webp?v="+X0,"the room's paint")};ve&&(Vi.value.userData.halved=!0);nr.push(Vi.value);Vi.value.colorSpace=Lo;var sr=_e.has("capture")||matchMedia("(prefers-reduced-motion: reduce)").matches,_5=!ve&&(!sr||We||_e.has("capture")),$t=gf({scene:xe,build:X0,plate:x5,phone:ve&&!(We&&_e.get("phonesky")==="0"),visibleSun:ja,visibleSunOn:tc,billow:_5,still:sr,halve:e=>{ve?As(e,1024):We&&_e.get("sky")==="half"&&As(e,1024)}});nr.push($t.panoTex);$t.billowTex&&nr.push($t.billowTex);O0.value=$t.panoTex;window.SKY=$t;var Xh=ah({canvas:ge.domElement}),{camera:me,controls:oc,heroFov:Yh,HORIZON:nc,applyHorizon:$i,LOOKAT:Oi,setCamMode:Qh,restoreHero:rc,restoreDefault:Zh}=Xh,ac=e=>(...t)=>(qe.release(),e(...t));window.LOOKAT=ac(Oi);window.restoreHero=ac(rc);window.restoreDefault=ac(Zh);var{COLLIDE:lo,groundY:Je,registerBox:Sh,registerLine:E5,buildGroundGrid:M5,collideCamera:Jh}=Ip({camera:me,grid:Bn.island}),Ci=Rp({groundY:Je});window.COLLIDE=lo;window.groundY=Je;var Mo=qp({camera:me,controls:oc,groundY:Je,locked:()=>Pe.pending,canvas:ge.domElement,hud:document.getElementById("hud"),stickEl:document.getElementById("stick"),collideCamera:(e,t)=>{qe.holds()||Jh(e,t)},fov0:Yh(innerWidth/innerHeight),touchFirst:ro,onHeroKey:()=>{qe.release(),rc()}});Xh.bindFly(Mo);var{FLY:Ct,MOVE:C0,fly:e2,walk:t2}=Mo;await new Promise(e=>setTimeout(e,0));var Tt=gu({scene:xe,camera:me,groundY:Je,still:sr,lightTier:ve,wind:()=>bt.gust.value});window.LIFE=Tt;await new Promise(e=>setTimeout(e,0));var o2=[],Fi=null,R0=(e,...t)=>{Fi?Fi[e](...t):o2.push([e,t])},z5=()=>pt(()=>import("./songbird-JA3GTSQ5.js"),"the goldfinch").then(async({createSongbird:e})=>{let t=e({scene:xe,camera:me,groundY:Je,obstacles:lo,still:_e.has("capture"),calm:sr&&!_e.has("capture"),sunward:ja,visitor:()=>({seated:qe.state==="seated"&&!qe.place||et?.seated,indoors:!!window.HOUSE_WALK?.walking,free:ar.state==="done"}),hour:()=>uo?.dark?1:0});for(let[n,o]of o2)t[n](...o);t.root.visible=t.shade.visible=!1;{let n=[];for(let o of[t.root,t.shade])o.traverse(r=>r.isMesh&&n.push(r));await St.prepare(xe,me,n)}window.SONGBIRD=Fi=t}).catch(e=>console.warn("the goldfinch did not come",e));window.MOVE=C0;var n2=()=>Mo.KEYS.w||Mo.KEYS.a||Mo.KEYS.s||Mo.KEYS.d||!!(C0.f||C0.r),qe=fh({camera:me,canvas:ge.domElement,FLY:Ct,groundY:Je,trunk:()=>lo.trunk,moving:n2,enabled:()=>ar.state==="done"&&Ct.on&&!Pe.pending,lens:(e,t,n)=>{nc.hold=1-e;{let o=window.HOUSE_WALK?.within?.08:lo.close?v0:1.5;me.near=o+(n-o)*Math.min(1,e*2.4)}me.fov=Ct.fov0+(t-Ct.fov0)*e,$i()},onChange:e=>{document.body.classList.toggle("seated",e),qe.place?(qe.place.dim(e),T5()):k5(e)}});We&&(window.OPENING=ar,window.SEAT=qe);var uo=null,F0=null;function k5(e){uo?uo.sit(e):e&&sc()}function sc(){return un?F0||=pt(()=>import("./hours-HYVOHXP5.js"),"the hours").then(({createHours:e})=>{let t=[];return xe.traverse(n=>{n.material?.name?.startsWith(re.prefixes.houseWindow)&&n.geometry.attributes.position.count===4&&t.push(n)}),e({renderer:ge,scene:xe,camera:me,sky:$t,sea:fo,sun:Dn,oilSun:rt,shadow:Ne,post:St,seat:qe,groundY:Je,panes:t,home:xe.getObjectByName(re.nodes.house),house:()=>window.HOUSE_WALK,warpAt:eo.has("warp")?n=>m2(n,Ga):null,life:Tt,phone:ve,still:sr})}).then(e=>(uo=e,We&&(window.HOURS=e),e.sit(!qe.place&&(qe.state==="in"||qe.state==="seated")),e)).catch(e=>{F0=null,console.warn("the hours did not load",e)}):null}var Ii=null,_h=null;function T5(){let e=qe.place;un&&(_h||=pt(()=>import("./loft-sights-YVG2XQII.js"),"the loft's sights").then(({createLoftSights:t})=>{Ii=t({renderer:ge,scene:xe,camera:me,sea:fo,post:St,groundY:Je,still:sr,pose:e.pose(innerWidth/innerHeight),hour:()=>uo?.turn??0,sails:()=>((uo?.on?uo.U.uDrift.value:0)+$t.shift.value)*2*Math.PI,swell:$t.grown,plate:$t.panoTex,leaper:Tt?.leap,phone:ve}),We&&(window.LOFTDAY=Ii)}).catch(t=>{_h=null,console.warn("the loft's sights did not load",t)}))}var L0=null,Eh=!1,A0=null,Mh=!1;function R5(){let e=window.HOUSE_WALK?.foot>2.6;e&&!Mh&&(Mh=!0,pt(()=>import("./loft-seat-LYR4YN5I.js"),"the seat in the loft").then(o=>{A0=o.loftSeat({walk:window.HOUSE_WALK,still:sr,free:()=>ar.state==="done"&&!Pe.pending,taken:()=>!!et?.busy||Ao().asks}),We&&(window.LOFTSEAT=A0)}).catch(o=>console.warn("no cushions to sit on",o)));let t=qe.place||(e?A0:null),n=(t||qe).far(me.position);if(!t&&n<16&&!F0&&qe.ready()&&!_e.has("capture")&&sc(),L0)return L0.near(n,t,me.position);Eh||!(t||n<16&&qe.ready())||(Eh=!0,pt(()=>import("./bench-prompt-CTMAQKX2.js"),"the words by the bench").then(({createBenchPrompt:o})=>{L0=o({seat:qe,touch:ro,taken:()=>!!et?.busy||!!window.HOUSE_WALK?.walking||Ao().asks||!!document.querySelector(".seat-chip.on")})}).catch(o=>console.warn("no words by the bench",o)))}var I0=!1,q0=Zm({camera:me,fly:Ct,free:()=>ar.state==="done"&&Ct.on&&qe.state==="free"&&!et?.busy&&!Pe.pending&&!window.SCROLL?.busy&&!window.HOUSE_WALK?.guiding&&!window.HOUSE_WALK?.climbing}),Di=null,Bi=null,Io=null,Mi=[],Bt=[Tt.insects.mesh,Tt.insects.wings],G0,U0=[],er=null,zi=null,ln=Ln({at:38,back:32}),Ia=Ln({at:54,back:51}),r2=Ln({at:34,back:28}),Wi=Ln(ve?{at:45,back:40}:{at:90,back:80}),Co=ve&&mn&&!_e.has("fulldetail")?[]:null,L5=ve&&mn&&!_e.has("fulldetail"),tr=!ve&&mn&&!(We&&_e.get("mirrorlod")==="0")?[]:null,ki=tr?dh({camera:me,knobs:Fe}):null,zh=[.003,.01],a2=tr?Ln({at:1/0,back:-1/0}):null,ji=ve&&!_e.has("fullmeadow"),Yt=[],fo=null,un=null,s2=Ws(2.45,ta),{WIND:bt,Wind:Va,Grass:wt,Cloth:Ce}=ih({islandTop:s2,clothWorkerUrl:new URL("./cloth-worker.js?v="+co,import.meta.url).href,syncCloth:_e.has("syncCloth"),field:ve?[96,48]:[160,80]});Ce.eye=me.position;Ce.start();var{Tree:Wt,TREE_VOLUME:A5,BARK_DECL:H5,BARK_GIRTH:D5}=oh({wind:()=>Va,collide:lo}),B5=Gh.crown,W5=Gh.foot,N5={value:new jt(.269,.1863,.1262)},kh=null,Fo=null,i2=null,oa=_p(ve?{keep:.4,mirrorKeep:.3,scale:1.38,mirrorScale:1.38,far:{keep:.22,from:28,to:44,scale:1.4}}:{keep:1,mirrorKeep:.56,scale:1.1,mirrorScale:1.75}),Ki={value:ve?.06:.25},rr={value:new ze(ve?6:5,ve?60:38)},$a={value:ve?.2:1},l2={value:ve?2.04:1e3},Xi={value:ve?.26:0};ks({near:$a.value,far:Ki.value,from:rr.value.x,to:rr.value.y,feet:Xi.value});var Yi=Kf[ve?"phone":"desk"],c2={value:new ze(...Yi.bare)},f2={value:new tt(...Yi.kin)},P5={value:new ze(...Yi.rise)};ll(Yi.bare);We&&(window.NEARGRASS={BARE:c2,KIN:f2,setBare:ll,near:e=>{$a.value=e,ks({near:e,far:Ki.value,from:rr.value.x,to:rr.value.y,feet:Xi.value})}});var cn=ve?Ln({at:80,back:65}):null,Qr=ve?Ln({at:1/0,back:-1/0}):null,Ca=null,qa=gh(_e.has("capture"));window.CROWN=Fo;var Hn={level:{value:.02}};xd(Wh,Hn.level);var Ga=new Ke,rt=ja,Ne={map:{value:null},near:{value:null},matrix:{value:new ke},size:{value:new ze(2048,2048)},on:{value:0},lite:{value:ve&&!_e.has("fulldetail")&&!(We&&_e.get("shlite")==="0")?1:0}},u2={value:0},qi={value:1},ic={value:ve?.35:.25},V0={c:{value:new X},h:{value:new X(1,1,1)}},Zr=null,So={c:{value:new tt(0,0,1,0)},half:{value:new ze(0,0)},hc:{value:new tt(0,0,1,0)},hh:{value:new ze(0,0)}};function m2(e,t){let n=[.6436,-.7654],o=[-.7654,-.6436],r=e.x+1.75,i=e.z+4.387,a=r*n[0]+i*n[1],c=r*o[0]+i*o[1],d=t.max.y-t.min.y,p=Math.min(1,Math.max(0,(e.y-t.min.y)/d)),m=(v,g,b)=>{let S=Math.min(1,Math.max(0,(b-v)/(g-v)));return S*S*(3-2*S)},l=a/6.87,f=c/4.63,s=v=>Math.min(1.2,Math.max(-1.2,v)),u=-.16*(1-l*l)*m(.45,1,p)+.045*Math.sin(l*5.1+1.3)*m(.4,.62,p),y=.055*p*(.6+.4*Math.sin(l*2.3+.7))*s(f),x=.04*p*(.6+.4*Math.sin(f*2.9+2.1))*s(l),E=o[0]*y+n[0]*x+.018*Math.sin(e.y*1.7+a*.9)*p,w=o[1]*y+n[1]*x+.018*Math.sin(e.y*1.3+c*1.1)*p;return new X(E,u,w)}var O5={value:Kn.points.slice(0,-1).map((e,t)=>new tt(...e,...Kn.points[t+1]))},C5=`
  varying vec2 vEntryRest;
  varying float vBladeH;

  uniform mat4 uShMatrix;
  varying vec4 vShCoord;
  ${_a}
  ${Xs}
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
  const float ISLAND_TOP = ${s2.toFixed(2)};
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
`,Th=`varying float vBladeSide, vBladeNear, vBladeAlong, vGust; varying vec3 vBladeW, vDeep;
`,F5=`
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
  #endif`,I5=ve?`
  vDeep=mix(mix(vec3(1.26,1.27,1.24),vec3(.99,1.01,.95),clamp(vBladeH,0.,1.)),vec3(.90,.92,.93),smoothstep(45.,110.,length(cameraPosition.xz-vEntryRest)))*mix(mix(vec3(.38,.58,.54),vec3(1.44,1.48,.95),turfMass(vEntryRest,.10)),vec3(1.),smoothstep(58.,86.,length(cameraPosition.xz-vEntryRest)));`:`
  { float off_=length(cameraPosition.xz-vEntryRest), near_=1.-smoothstep(16.,40.,off_), here_=1.-smoothstep(58.,86.,off_); vDeep=vec3(.90,.92,.93);
  if(near_>0.){ vec2 q=vEntryRest; float hill=turfMass(q,.10), open_=smoothstep(.02,mix(.92,.56,hill),clamp(vBladeH,0.,1.));
    vDeep=mix(vDeep,mix(mix(mix(vec3(.66,.78,.84),vec3(.38,.51,.58),hill),vec3(.94,.97,.97),smoothstep(.22,.46,(cameraPosition.y-1.)/max(off_,1.))),mix(vec3(.96,.98,.97),vec3(1.04,1.06,1.03),hill),open_)*mix(.93,1.30,smoothstep(4.,27.,off_)),near_); }
  if(here_>0.){ float mass_=turfMass(vEntryRest,.10); vDeep*=mix(vec3(1.),mix(vec3(.38,.58,.54),vec3(1.44,1.48,.95),mass_)*turfAir(vEntryRest,mass_),here_); } }`,q5="diffuseColor.rgb *= 1. + vGust * vec3(.62, .52, .30) * (.30 + .70 * smoothstep(.10, .80, vBladeH));";function Xr(e,t,n=!1,o=[1,1,1],r=!1,i=!1,a=!1,c=null){let[d,p,m]=o.map(l=>l.toFixed(4));e.onBeforeCompile=l=>{if((t==="blade"||t==="tree")&&(l.uniforms.uGardenBrush=$o()),l.uniforms.uWt=bt.t,t==="blade"&&(l.uniforms.uWindMean=bt.spd,l.uniforms.uGustDir=bt.gust,l.vertexShader=`uniform float uWindMean; uniform vec3 uGustDir;
`+l.vertexShader),t==="tree"&&c&&Object.assign(l.uniforms,c),l.uniforms.uMirror=u2,l.uniforms.uLod=qi,l.uniforms.uLodFar=Ki,l.uniforms.uLodNear=$a,l.uniforms.uLodFeet=Xi,l.uniforms.uLodRamp=rr,l.uniforms.uWidenMax=l2,l.uniforms.uBare=c2,l.uniforms.uKin=f2,l.uniforms.uRise=P5,l.uniforms.uMirrorKeep=ic,l.uniforms.uMirrorScale=Qf,l.uniforms.uStepC=So.c,l.uniforms.uStepHalf=So.half,l.uniforms.uHouseC=So.hc,l.uniforms.uHouseHalf=So.hh,Dt&&t==="blade"&&(Object.assign(l.uniforms,Dt.uniforms),l.vertexShader=wn+Ko+xs+l.vertexShader,l.fragmentShader=wn+Ko+l.fragmentShader),t==="tree"&&(l.vertexShader=l.vertexShader.replace("#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )","#if 1")),t==="tree"&&n&&(l.vertexShader=$u+l.vertexShader.replace("#include <beginnormal_vertex>",`#include <beginnormal_vertex>
 objectNormal=leafMotion()*objectNormal;`)),t==="tree"&&(l.vertexShader=yu+l.vertexShader.replace("#include <defaultnormal_vertex>",`objectNormal=trunkRotation(treeAnchor(${n?"_leaf_pivot":"position"}).y)*boughRotation()*shootRotation()*objectNormal;
#include <defaultnormal_vertex>`)),t==="blade"&&n&&(l.vertexShader=`#define HAS_HEIGHT
attribute float _height;
`+l.vertexShader),t==="cut"){let f=ve?`#define SHADE_AT_POINTS
`:"";l.vertexShader=f+(f&&Ir)+Io.CUT_VERT+l.vertexShader,l.fragmentShader=f+Io.CUT_FRAG+Io.CUT_GLSL+l.fragmentShader.replace("#include <map_fragment>","")}t==="blade"&&r&&(l.vertexShader=`#define HAS_PHASE
attribute float _phase;
`+l.vertexShader),t==="blade"&&i&&a?(l.vertexShader=`#define HAS_ROOT
#define ROOT_REL
attribute vec4 _root3q;
uniform vec3 uRootC, uRootH;
#define _root3 (uRootC + uRootH * _root3q.xyz)
#define _root (_root3.xz)
`+l.vertexShader,l.uniforms.uRootC=V0.c,l.uniforms.uRootH=V0.h,l.vertexShader=l.vertexShader.replace("attribute float _height;",`attribute vec4 _height4;
#define _height (_height4.x)`)):t==="blade"&&i&&(l.vertexShader=`#define HAS_ROOT
attribute vec2 _root;
`+l.vertexShader),l.uniforms.uGrassLean=wt.uLean,l.uniforms.uGrassFlut=wt.uFlut,l.uniforms.uGrassTex=wt.uTex,l.uniforms.uGrassMin=wt.uMin,l.uniforms.uGrassSize=wt.uSize,l.uniforms.uTrunk=Wt.uTrunk,l.uniforms.uBranch=Wt.uBranch,t==="tree"&&(l.uniforms.uGustDir=bt.gust),l.uniforms.uTreeBase=Wt.uBase,l.uniforms.uTreeH=Wt.uHeight,l.uniforms.uFlutter=Wt.uFlutter,l.uniforms.uTreeC=Wt.uCentre,l.uniforms.uTreeW=Wt.uWidth,l.uniforms.uLeafScale=oa.uniforms.uLeafScale,l.uniforms.uShMatrix=Ne.matrix,l.uniforms.uShMap=Ne.map,l.uniforms.uShNear=Ne.near,l.uniforms.uShSize=Ne.size,l.uniforms.uShOn=Ne.on,l.uniforms.uShLite=Ne.lite,(t==="blade"||t==="cut")&&(Object.assign(l.uniforms,Ci.uniforms),l.vertexShader=`#define HAS_PART
`+vi()+l.vertexShader),t==="blade"&&(l.uniforms.uBladeSun=rt,l.vertexShader=`#ifndef BLADE_FAR
#define BLADE_NEAR
#endif
`+Th+Ir+l.vertexShader,l.fragmentShader=Th+`uniform vec3 uBladeSun;
#ifdef SHADE_AT_POINTS
varying float vShade;
#endif
`+l.fragmentShader),t!=="tree"&&(l.uniforms.uRearEntry=O5,l.uniforms.uRearEntryBounds={value:new tt(Math.min(...Kn.points.map(f=>f[0]))-.6,Math.min(...Kn.points.map(f=>f[1]))-.6,Math.max(...Kn.points.map(f=>f[0]))+.6,Math.max(...Kn.points.map(f=>f[1]))+.6)},l.vertexShader=`uniform vec4 uRearEntry[8];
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
        ${t==="cut"?Io.CUT_PAINT:""}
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
         ${F5}
         diffuseColor.rgb*=vDeep;
         ${q5}
         `:""} ${t==="cut"?"":`{
#ifdef SHADE_AT_POINTS
 float msh = vShade;
#else
 float msh = meadowShadow();
#endif
 diffuseColor.rgb *= sceneTurfLight(msh) * sceneTurfTint(msh); ${t==="blade"?"diffuseColor.rgb = sceneTurfSoft(diffuseColor.rgb);":""} }`}`)),l.vertexShader=C5+l.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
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





             ${t==="cut"?Io.cutSway(d,p,m):`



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
                 ${t==="blade"?I5:""}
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


                 float grow = uMirror < .5 || fade>0. ? smoothstep(0., max(.0001,min(fade,${ve?".36":".18"}*keep)), keep-r1) : 1.;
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
      }`)},t==="blade"&&(e.alphaToCoverage=!0),e.needsUpdate=!0}var Qi=Math.min(2,Math.max(1,Math.floor((navigator.hardwareConcurrency||4)/4)));_o.useWorkers?.(Qi);var $0=1,G5=()=>{$0++===0&&_o.useWorkers?.(Qi);let e=!0;return()=>{e&&--$0===0&&_o.useWorkers?.(0),e=!1}},d2=new MessageChannel,p2=[];d2.port1.onmessage=()=>p2.shift()();var An=()=>new Promise(e=>{p2.push(e),d2.port2.postMessage(0)}),j0=0,Ti=async e=>{performance.now()-j0<4||(e&&yt(e),await An(),j0=performance.now())},Se={t0:v5,tiles:0};if(We){let e=(t,n,o)=>{let r=t[n];r&&(t[n]=function(...i){let a=performance.now();Se[o+"First"]||(Se[o+"First"]=a),Se[o+"N"]=(Se[o+"N"]||0)+1;let c=r.apply(this,i);return c&&c.then?c.then(d=>(Se[o+"Last"]=performance.now(),d)):c})};e(_o,"decodeGltfBufferAsync","meshopt"),e(window,"createImageBitmap","bitmap")}var Gi=new ps().setMeshoptDecoder(_o),Jr=Uh?await Vh(J0,g5):null;Jr&&(Gi.setKTX2Loader(Jr),Jr.init&&df(Jr));var $e=_e.get("fish")!=="0"?Df({scene:xe,time:bt.t,light:e=>yo(e,rt,Ne,kt)}):null;$e&&Bt.push($e.group);var et=null,U5=We&&_e.has("meadowrest")&&!Ui&&!ji,h2=ji&&!Ui?m5():{url:d5,abs:p5},v2=()=>Promise.all([Ms({...h2,cache:"background"},()=>{}),U5?Ms({url:h5,abs:Oh,cache:"background"},()=>{}):null]);async function Rh([e,t],n){Se.meadowFetched=performance.now();let o={rest:t,twins:t?0:ji?fi:65536,workerUrl:new URL("./meadow-worker.js?v="+co,import.meta.url).href,workers:n},r=Ui?Gi:new ps().register(i=>o.plugin=new yi(i,o));try{let i=await r.parseAsync(e,"./");return o.plugin&&(Se.meadowDecode=Math.round(o.plugin.ms)),Se.meadowParsed=performance.now(),i}finally{o.rest=null}}var Ri,ea=null;Ch.then(()=>{ea=v2(),ea.catch(()=>{})});var Ni=await Z0;Z0=null;yt({type:"stage",stage:"decoding"});Se.fetched=performance.now();Ni&&(Q0(),await Ch);Ni&&Gi.parse(Ni,"./",async e=>{Ni=null,Se.parsed=performance.now(),!Ui&&typeof Worker<"u"&&navigator.hardwareConcurrency>=4&&(navigator.deviceMemory||4)>=4&&!_e.has("interior")&&!navigator.connection?.saveData&&(Ri=ea.then(h=>Rh(h,1)),Ri.catch(()=>{}),ea=null),await u5,yt({type:"stage",stage:"building",frac:0}),await An();let t=e.scene;e=null,wu(t,De,ta);let n=t.getObjectByName(re.nodes.house);n?.updateWorldMatrix(!0,!1);let o=n?.matrixWorld.clone().invert().elements,r={},i=new Map;{let h=[];t.traverse(_=>{_.isMesh&&_.userData.lodOf!==void 0&&h.push(_)});for(let _ of h){let z=i.get(_.userData.lodOf)||{};_.userData.error?(z.fine||=[]).push({error:_.userData.error,index:_.geometry.index}):z[_.userData.lodLevel]=_.geometry.index,i.set(_.userData.lodOf,z),_.removeFromParent()}h.length&&console.info(`phone levels: ${i.size} meshes baked in the file - no simplifier`)}let a=h=>{let _=h;for(;_.parent;)_=_.parent;return _},c=async h=>{if(!h.isMesh)return;let _=h.geometry.userData&&h.geometry.userData.quant;if(_&&!h.geometry.userData.dequantized){h.geometry.userData.dequantized=!0;let ee=performance.now();for(let[ue,ae]of Object.entries(_)){let he=performance.now(),Z=ue==="POSITION"?"position":ue==="TEXCOORD_0"?"uv":ue.startsWith("TEXCOORD_")?"uv"+ue.slice(9):ue.toLowerCase(),J=h.geometry.attributes[Z];if(!J)continue;let G=J.isInterleavedBufferAttribute?J.data.array:J.array;if(!(G instanceof Int16Array))continue;let F=J.itemSize,Y=J.count,fe=new Float32Array(Y*F),pe=J.isInterleavedBufferAttribute?J.data.stride:F,ce=J.isInterleavedBufferAttribute?J.offset:0,K=ae.c,oe=ae.h.map(se=>se/32767);for(let se=0;se<Y;se+=16384){se&&await Ti();let Ee=Math.min(Y,se+16384);for(let we=se,Re=ce+se*pe;we<Ee;we++,Re+=pe)for(let Te=0;Te<F;Te++){let Le=G[Re+Te];fe[we*F+Te]=K[Te]+oe[Te]*(Le<-32767?-32767:Le)}}h.geometry.setAttribute(Z,new be(fe,F)),We&&(Se.dequantDetail=Se.dequantDetail||[]).push([h.name,ue,+(performance.now()-he).toFixed(1),J.isInterleavedBufferAttribute?"IL":"BA"])}let Q=h.material?.name;if(Q===re.materials.houseRoofBoards&&tm(h.geometry.attributes.position),Q===re.materials.houseRoofBoards&&(Tm(h.geometry),km(h.geometry)),(Q===re.materials.houseRoofBoards||Q===re.materials.houseRoofEdgeTrim||Q?.startsWith(re.prefixes.housePlaster))&&zm(h.geometry.attributes.position),Q?.startsWith(re.prefixes.housePlaster)){let ue=qm(h.geometry);We&&ue&&(Se.posts=ue),Im(h.geometry,be)}let le=performance.now();h.geometry.boundingBox=null,h.geometry.boundingSphere=null,h.geometry.attributes._tree_id||h.geometry.computeBoundingSphere(),We&&(Se.dequant=Se.dequant||[]).push([h.name,Math.round(performance.now()-ee),"sphere",Math.round(performance.now()-le)])}if(h.material?.name?.endsWith(re.substrings.oil)){if(!Fo){h.visible=!1;return}h.geometry=h.material.name.includes(re.substrings.leaf)?Fo.leaf:Fo.wood;for(let ee=h;ee&&ee!==t;ee=ee.parent)ee.position.set(0,0,0),ee.quaternion.identity(),ee.scale.set(1,1,1),ee.updateMatrix();h.updateWorldMatrix(!0,!1)}if(h.name.includes(re.substrings.clothes)){let ee=h.geometry.attributes.normal;if(ee&&!(ee.array instanceof Float32Array)){let Q=new Float32Array(ee.count*3);for(let le=0;le<ee.count;le++)for(let ue=0;ue<3;ue++)Q[le*3+ue]=ee.getComponent(le,ue);h.geometry.setAttribute("normal",new be(Q,3))}}if(h.name.includes(re.substrings.bench)){h.position.set(26.8,h.position.y,-2.3),h.updateWorldMatrix(!0,!1),h.geometry.dispose();let ee=h.matrixWorld.elements,Q=h.scale;h.geometry=Xu(Q,ve,(le,ue)=>Je(ee[0]*le/Q.x+ee[8]*ue/Q.z+ee[12],ee[2]*le/Q.x+ee[10]*ue/Q.z+ee[14])-ee[13])}h.name.includes(re.substrings.clothes)&&Ed(h,Je),h.material?.name===re.materials.pier&&(h.geometry.dispose(),h.geometry=Sd(ve)),h.material?.name===re.materials.boat&&(h.geometry.dispose(),h.geometry=hd(ve));let z=h.material,T=z&&(z.emissiveMap||z.map)||null;T&&(T.colorSpace=Lo,h.userData.uniformPlaster=!!z?.name?.startsWith(re.prefixes.housePlaster),z?.name?.startsWith(re.prefixes.housePart)&&(T.anisotropy=Math.min(8,ge.capabilities.getMaxAnisotropy()))),eo.has("warp")&&z?.name?.startsWith(re.prefixes.housePart)&&(h.userData.houseWarp=!0,h.updateWorldMatrix(!0,!1),h.geometry.boundingBox||h.geometry.computeBoundingBox(),Ga.union(h.geometry.boundingBox.clone().applyMatrix4(h.matrixWorld))),h.geometry.attributes.color_1&&(h.geometry.setAttribute("color",h.geometry.attributes.color_1),h.geometry.deleteAttribute("color_1"));let H=!!h.geometry.attributes.color,D=!!z?.name?.includes(re.substrings.bark),L=!!z?.name?.includes(re.substrings.leaf),C=!!z?.name?.endsWith(re.substrings.oil)&&(D||L);C&&L&&(T=null);let A=Object.keys(re.pictures).find(ee=>T?.name===re.pictures[ee]);A&&(T=Lu(A),T.anisotropy=Math.min(8,ge.capabilities.getMaxAnisotropy()));let P=L;if(!P&&z?.name?.includes(re.substrings.petal)){h.visible=!1;return}if(h.name===re.nodes.water){un=Qp({renderer:ge,camera:me,scene:xe,memoryTier:ve,time:bt.t,shadow:Ne,boatWaterline:Wh,sun:rt,dev:We&&_e.get("wdev")?_e.get("wdev").split(","):[],ground:Dt,seen:ee=>Fe.lakeSeen===!1||S5(ee,!window.HOUSE_WALK?.ajar&&er?.from(ee.position)?er:null),mirror:{MIRROR:u2,MIRROR_KEEP:ic,LOD:qi,knobs:Fe,applyBladeLod:cl,skip:Yt,leaf:oa,holdFrame:()=>(K0&1)===1,lods:cn||ki}}),fo=un.mesh,Tt.setRipples(un.ripples),h.visible=!1,h.userData.replaced=!0;return}let q=new so({map:T,vertexColors:P||D?H:H&&!T,side:Xe,fog:!0});q.name=z?.name||"",z?.name===re.materials.pier&&_d(q,Hn.level),z?.userData.tint&&q.color.setRGB(...z.userData.tint);let W=z?.name===re.materials.housePaintRetint||z?.name===re.materials.houseRearDoor;if((W||z?.name?.startsWith(re.prefixes.houseWindow)&&h.geometry.attributes.position.count===4)&&(h.geometry.boundingBox||h.geometry.computeBoundingBox(),W1(h.geometry.boundingBox,W)),(z?.name===re.materials.boat||z?.name===re.materials.rope)&&yd(q,h,z.name===re.materials.rope),z?.name===re.materials.rope&&Yt.push(h),!T&&!H&&z&&q.color.copy(z.emissive&&z.emissive.getHex()?z.emissive:z.color),P&&(h.renderOrder=1),P&&(h.userData.treeCards=!0),D&&(h.userData.treeBark=!0),z?.name?.startsWith(re.prefixes.houseWindow)){h.geometry.boundingBox||h.geometry.computeBoundingBox();let ee=H1(h.geometry.boundingBox);h.geometry.attributes.position.count>4&&(q.polygonOffset=!0,q.polygonOffsetFactor=1,q.polygonOffsetUnits=0,h.renderOrder=.5),q.onBeforeCompile=Q=>{Q.uniforms.uWindowSky=O0,Q.uniforms.uSkyShift=$t.shift,Q.uniforms.uSkyNear=$t.near,Q.uniforms.uVisibleSun=ja,Q.uniforms.uVisibleSunOn=tc;let le=Qs.materials[z.name]||{reflection:1,blur:1};Q.uniforms.uGlazing={value:new ze(le.reflection,le.blur)},Q.uniforms.uRoomPaint=Vi,Q.uniforms.uWoodTile=nt,Q.uniforms.uDrape={value:ee},Q.uniforms.uRoomSettings={value:new ze(le.interior||0,le.roomVariation||0)},Q.uniforms.uBlindOpening={value:le.blindOpening||0},Q.uniforms.uFrontDaylight={value:le.frontDaylight||0},Q.uniforms.uRoomSun=rt,Q.uniforms.uFrontGlazing={value:le.frontGlazing||0},Q.uniforms.uSideCurtains={value:le.sideCurtains||0},Q.uniforms.uGlazingLift={value:le.lift||0},Q.vertexShader=`varying vec3 vGlassWorld; varying vec3 vGlassNormal; varying vec2 vGlassUv;
`+Q.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
          vGlassWorld = (modelMatrix * vec4(position, 1.0)).xyz;
          vGlassNormal = inverseTransformDirection(normalize(normalMatrix * normal), viewMatrix);
          vGlassUv = uv;`),Q.fragmentShader=mf+vs+B1+At+`float wcNoise(vec2 p){ vec2 i=floor(p), f=fract(p); f=f*f*(3.-2.*f); float a=fract(sin(dot(i,vec2(12.9898,78.233)))*43758.5453), b=fract(sin(dot(i+vec2(1.,0.),vec2(12.9898,78.233)))*43758.5453), c=fract(sin(dot(i+vec2(0.,1.),vec2(12.9898,78.233)))*43758.5453), d=fract(sin(dot(i+vec2(1.,1.),vec2(12.9898,78.233)))*43758.5453); return mix(mix(a,b,f.x),mix(c,d,f.x),f.y); }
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
            ${D1}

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
          #include <opaque_fragment>`)},q.customProgramCacheKey=()=>"painted-window-glass-v368d",zr(q)}h.userData.uniformPlaster&&Em(q,De,ql,rt,Ne,Vt,kt);let R=!!z?.name?.startsWith(re.prefixes.houseChimney),B=!!z?.name?.startsWith(re.prefixes.houseFlashing);R&&(h.geometry.dispose(),h.geometry=Mf(ve)),(R||B)&&cm(q,De,rt,Ne,Vt,kt,B);let I=h.name.includes(re.substrings.bench);I&&Qu(q,rt,Ne,Vt,kt);let U=!!z?.name?.startsWith(re.prefixes.houseGarden);if(U&&Us(q,rt,Ne,Vt,kt,null,z.name===re.materials.doorStep),z?.name?.startsWith(re.materials.houseSillFlowers)&&(h.visible=!1,h.userData.replaced=!0),h.material=q,h.userData.basic=q,h.userData.oilTree=C,h.userData.keepPainted=U||I||R||B||h.userData.uniformPlaster||H&&!T||!C&&(D||L),Mi.push(h),wm(h.name,z?.name)){if(h.castShadow=!(ve&&(D||h.name.includes(re.substrings.clothes))),h.receiveShadow=!0,ve&&(D||h.name.includes(re.substrings.clothes))&&Yt.push(h),ve&&D&&(h.userData.lightenRatio=.1,h.userData.lightenError=.06),ve&&h.name.includes(re.substrings.clothes)&&(h.userData.lightenRatio=.3),h.name.includes(re.substrings.house)?(Sh(h,lo.pad,"house"),qe.addOccluder(h)):h.name.includes(re.substrings.bench)&&Sh(h,lo.pad),h.name.includes(re.substrings.bench)){let ee=new X(1,0,0).transformDirection(h.matrixWorld),Q=new X(0,0,1).transformDirection(h.matrixWorld),le=h.geometry.boundingBox.getCenter(new X).applyMatrix4(h.matrixWorld),ue=h.geometry.attributes.position,ae=new X,he=-1e9;for(let J=0;J<ue.count;J++)he=Math.max(he,ae.fromBufferAttribute(ue,J).applyMatrix4(h.matrixWorld).y);let Z=new Map;for(let J=0;J<ue.count;J++){if(ae.fromBufferAttribute(ue,J).applyMatrix4(h.matrixWorld),ae.y<he-.12)continue;let G=ae.clone().sub(le).dot(ee),F=Math.round(G/.05),Y=Z.get(F);(!Y||ae.y>Y.y)&&Z.set(F,{a:F*.05,y:ae.y,f:ae.clone().sub(le).dot(Q)})}R0("setPerch",{c:le,along:ee,front:Q,bins:[...Z.values()].sort((J,G)=>J.a-G.a)})}else h.name.includes(re.substrings.clothes)&&E5(h,Cp,Jc);h.name.includes(re.substrings.bench)&&qe.addBench(h)}else h.receiveShadow=!0;if(C&&L&&(h.receiveShadow=!0),h.name===re.nodes.meadow||h.parent?.name===re.nodes.meadow){let ee=a(h).getObjectByName(re.nodes.meadowTable);if(!(ee&&(ee.geometry||ee.children[0]?.geometry))){console.warn("meadow repack: no WEB_meadow_table");return}return Jd({o:h,mat:q,name:z?.name,table:ee,meshes:Mi,homeInverse:o,groundY:Je,ground:Dt,footprint:$e?.footprint,half:ji,maxWidth:l2.value,knobs:Fe,rootQuant:V0,windify:Xr,breathe:Ti,expanded:()=>{Se.meadow=performance.now()}})}if(h.name===re.nodes.meadowTable||h.parent?.name===re.nodes.meadowTable){h.visible=!1;return}if(h.parent&&h.parent.name===re.nodes.island&&T){if(Dt){let ee=Gf(h,o,Bn.island,Hn.level.value,Dt.wear);yo(ee.material,rt,Ne,kt,{leafy:!0,low:!0}),xe.add(ee),Bt.push(ee)}$e&&$e.sampleGround(h),lo.grid||setTimeout(()=>{lo.grid||M5(h)},1500)}else if(h.name===re.nodes.tree||D){Wt.init(Fo.box),lo.trunk={x:jo[0]+.2,z:jo[2]+.03,r:Fp,top:Wt.base+.55*Wt.height};let ee=Tl(h.geometry);Xr(q,"tree",!1,[1,1,1],!1,!1,!1,ee);let Q=new is({depthPacking:ns,side:Xe});Xr(Q,"tree",!1,[1,1,1],!1,!1,!1,ee),Q.customProgramCacheKey=()=>"wood-depth-v755";{let le=q.onBeforeCompile;q.onBeforeCompile=ue=>{le(ue),ue.uniforms.uBarkFlat=N5,ue.vertexShader=H5+ue.vertexShader.replace("#include <project_vertex>",D5+"#include <project_vertex>"),ue.fragmentShader=`#define HAS_GIRTH
uniform vec3 uBarkFlat; varying float vGirth;
`+ue.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
 diffuseColor.rgb = mix(uBarkFlat, diffuseColor.rgb, smoothstep(0.012, 0.035, vGirth));`)}}h.customDepthMaterial=Q}else if(P){let ee=Tl(h.geometry);Xr(q,"tree",kl(h.geometry,"_leaf_pivot"),[1,1,1],!1,!1,!1,ee);let Q=q.onBeforeCompile;if(q.onBeforeCompile=le=>{Q(le),C&&Tu(le,{volume:A5,sun:rt,live:kt,points:ve,read:Vt,asked:Ir})},C){let le=new is({depthPacking:ns,side:Xe});Xr(le,"tree",kl(h.geometry,"_leaf_pivot"),[1,1,1],!1,!1,!1,ee),le.customProgramCacheKey=()=>"leaf-depth-"+h.name,h.customDepthMaterial=le}q.customProgramCacheKey=()=>"treecards-"+h.name,console.log(`tree cards: ${h.geometry.attributes.position.count} verts, tint ${H?"COLOR_0":"none"}, canopy ${Wt.height.toFixed(1)} m x ${Wt.uWidth.value.toFixed(1)} m`)}else h.name.includes(re.substrings.clothes)&&(b1(q),Ce.pending=h);let $=H&&!T&&!U&&!(z?.name||"").startsWith(re.prefixes.housePart),V=h.userData.uniformPlaster||R||B||I||U||P||$;V||yo(q,rt,Ne,kt,{wind:h.name===re.nodes.tree||D,turf:h.parent?.name===re.nodes.island,glass:!!z?.name?.startsWith(re.prefixes.houseWindow),roof:z?.name===re.materials.roofPaint1||z?.name===re.materials.roofPaint2,bark:D,soft:h.name.includes(re.substrings.clothes),stiff:ve&&h.name.includes(re.substrings.clothes),skim:z?.name===re.materials.boat||z?.name===re.materials.pier,returns:z?.name===re.materials.houseEavesFront,trim:z?.name===re.materials.houseRoofEdgeTrim,houseCentre:new X(...ql.center),ground:h.parent?.name===re.nodes.island?Dt:null,bank:{level:Hn.level,time:bt.t},sward:ve,breeze:bt}),h.userData.keepPainted=!0,h.userData.shadowRole={material:z?.name,cast:h.castShadow,receive:h.receiveShadow,response:P?"translucent canopy":$?"meadow":V?"authored sun/fill":"shared sun/fill"};let te=h.geometry.userData.lod&&i.get(h.geometry.userData.lod.id),ne=h.userData.uniformPlaster?"walls":z?.name===re.materials.roofPaint1?"roof":null;if(ne){r[ne]=h;let ee=h.geometry.attributes.position;for(let Q of new Set([h.geometry.index,te?.near,te?.far]))Q?.array&&a1(Q.array,le=>ee.getZ(le)+3.52)}r1(r.roof,r.walls),z?.name===re.materials.ground&&q.side===Xe&&(q.side=mc,q.shadowSide=Xe,s1(h,q,De)),te&&cn?te.near?h.userData.lodPending={near:te.near,far:te.far||null,fine:te.fine}:te.far&&(h.userData.lod={near:h.geometry.index,far:te.far,on:"near"},cn.add(h)):Co&&!te&&!$&&!P&&h.geometry.index&&h.geometry.index.count>=E0*3&&Co.push(h),tr&&!$&&!P&&h!==Ce.pending&&h.geometry.index&&h.geometry.index.count>=E0*3&&tr.push(h)},d=await yr(B5,"the crown's wood");d&&await _o.ready,Fo=d&&Iu(Fu(_o,d),{keep:ve?oa.keep:1,phone:ve});let p=[];t.traverse(h=>{h.isMesh&&p.push(h)});let m=[],l=performance.now();for(let h=0;h<p.length;h++){let _=p[h];performance.now()-l>4&&(yt({type:"stage",stage:"building",frac:h/p.length}),await An(),l=performance.now()),j0=performance.now();let z=performance.now();await c(_),We&&m.push([_.name,Math.round(performance.now()-z)])}We&&(Se.visits=m.sort((h,_)=>_[1]-h[1]).slice(0,8)),Se.visited=performance.now(),xe.add(t),Bt.push(t),Pe.doors=(()=>{let h=t.getObjectByName(re.nodes.house);return h?xo.map(_=>h.localToWorld(new X(..._.at))):[]})(),n&&(Pe.view=uh(n,Et)),Pe.door=Pe.doors[0]||null;{let h=t.getObjectByName(re.nodes.house);if(h){h.updateWorldMatrix(!0,!1);let _=h.matrixWorld.clone().invert(),z=new X;Tt.setKeepOut((T,H)=>(z.set(T,h.matrixWorld.elements[13],H).applyMatrix4(_),z.x>-5.3&&z.x<8.32&&z.z>-8.18&&z.z<1.16))}}Tp(Pe,{phone:L5,still:_e.has("capture"),off:_e.has("nohouse"),plain:Gi,ktx2Code:()=>Pi?Promise.resolve():N0(),decodeWorkers:G5,letGo:()=>Mo.releaseMovement(),withTextures:async()=>new ps().setMeshoptDecoder(_o).setKTX2Loader(await Vh(Pi||N0())),room:()=>({yieldTask:An,THREE:De,scene:xe,still:Ht,levelsWorker:_e.has("nolevels")?null:new URL("./simplify-worker.js?v="+co,import.meta.url).href,root:t,collide:lo,memoryTier:ve,lookat:Oi,pose:_e.get("interior"),renderer:ge,camera:me,fly:Ct,clipAlso:[re.nodes.meadow,re.nodes.island],roof:{box:Ga,names:re}})}),(_e.has("interior")||We&&_e.has("scroll"))&&Pe.load();let f=()=>{--$0===0&&_o.useWorkers?.(0),Jr&&Jr.dispose()},s=async()=>{let h=z=>yt({type:"stage",stage:"warming",frac:z}),_;for(let z=0;z<2;z++)try{h(.035),_=await(Ri||(ea||v2()).then(T=>Rh(T,Qi)));break}catch(T){console.warn("meadow load",T),await Promise.allSettled([zs(h2.abs),zs(Oh)])}finally{Ri=ea=null}if(f(),!_){kp("The meadow could not load.");return}{h(.09);let z=_.scene;_=null,z.userData.terrainProfile!==ta.version&&console.warn("meadow: terrain profile "+z.userData.terrainProfile+" vs the core's "+ta.version);let T=[];z.traverse(H=>{H.isMesh&&T.push(H)});for(let H of T)await Ti(),await c(H);if(h(.19),$e&&$e.clearMeadow(z,Zf),Sr(z,new Set),Xo.length&&!_e.has("capture")){z.updateMatrixWorld(!0);let H=Xo[0].mesh,D=Jf().filter(L=>L!==H.material).map(L=>l1(H,L));await Ls(De,ge,xe,z,D,"meadow",null,L=>h(.19+.19*L)).catch(L=>console.warn("meadow staging",L)),v1(z)}xe.add(z),Bt.push(z),Se.meadowReady=performance.now(),jf().then(H=>{H&&console.info(`cache: ${H} old world file${H>1?"s":""} removed`)})}};{let h=null,_=null;if(t.traverse(T=>{T.isMesh&&T.userData.treeBark&&(h=T),T.isMesh&&T.userData.treeCards&&(_=T)}),_&&Fo){let T=Au(_.geometry,"_leaf_seed");oa.attach(_,H=>T.getX(H),!0),i2=Vu(_)}h&&Fo&&(h.userData.lod={near:h.geometry.index,far:Fo.far,on:"near"},ln.add(h),T0(h,Fo.far));let z=h&&await yr(W5,"the tree's foot");if(z&&(await _o.ready,kh=Hf(h,Af(_o,z),ve)),h&&!h.castShadow){let T=R1(h.geometry.attributes.position,[31.38,Tf+.5,-3.01],10.5);T&&(xe.add(T),Yt.push(T))}}Se.twigs=performance.now(),await An();let u=kf(t,re);if(u){if(eo.has("warp"))for(let h of u.spots)h.add(m2(h,Ga));R0("setRoof",u.spots,u.yaw)}t.traverse(h=>{h.isMesh&&h.material?.name===re.materials.chimneyFlue&&h.material.color.setHex(1971729)});{let h=t.getObjectByName(re.nodes.house),_=null;if(t.traverse(z=>{z.isMesh&&z.material?.name===re.materials.doorStep&&(_=z)}),h){h.updateWorldMatrix(!0,!1);let z,T,H=[];h.traverse(U=>{U.material?.name?.startsWith(re.prefixes.houseWindow)&&U.geometry.attributes.position.count===4&&H.push(U),U.material?.name===re.materials.houseRearDoor&&(z=U),U.material?.name===re.materials.housePaintRetint&&(T=U)}),rp(t,re,h);let D=sm(),L=zi=w1();for(let U of[D,L])Us(U.material,rt,Ne,Vt,kt,null,U===L),U.userData.houseWarp=!0,U.castShadow=!0,U.userData.keepPainted=!0,h.add(U),ln.add(U);D.userData.seenThrough=()=>!!window.HOUSE_WALK?.ajar,im(D.material);let C=U=>yo(U,rt,Ne,kt);Rm(De,C,h,H,!0);{let U=h.getObjectByName("window_beads");U&&Ea(U.geometry)}[T,z].forEach((U,$)=>{if(U)for(let V of Om(U,xo[$],C,h,{uWindowSky:O0,uSkyShift:$t.shift,uSkyNear:$t.near}))Qr?.add(V)});let{w:A,d:P}=Ss,q=h.localToWorld(new X(Ss.x,0,Ss.z)),W=new X(1,0,0).transformDirection(h.matrixWorld),R=new X(0,0,1).transformDirection(h.matrixWorld),B=new ze(W.x,W.z).normalize();So.c.value.set(q.x,q.z,B.x,B.y),So.half.value.set(A/2+.06,P/2+.06),Dt&&(Dt.uniforms.uStoneFrame.value.copy(So.c.value),Dt.uniforms.uStoneHalf.value.set(A/2,P/2));let I=h.localToWorld(new X((Et.x[0]+Et.x[1])/2,0,(Et.z[0]+Et.z[1])/2));So.hc.value.set(I.x,I.z,B.x,B.y),So.hh.value.set((Et.x[1]-Et.x[0])/2-.42,(Et.z[1]-Et.z[0])/2-.42),Dt&&(Dt.uniforms.uHomeFrame.value.copy(So.hc.value),Dt.uniforms.uHomeHalf.value.copy(So.hh.value)),_&&Fm({planks:_,house:h,slab:{w:A,d:P,at:q,x:W,z:R},light:U=>Us(U,rt,Ne,Vt,kt),rear:xo.find(U=>U.tint&&U.frame===re.materials.doorStep)})}}We&&console.info("shadow audit "+JSON.stringify(Mi.map(h=>({name:h.name,...h.userData.shadowRole,movingDepth:!!h.customDepthMaterial}))));{let h=t.getObjectByName(re.nodes.island),_=new Ke().setFromObject(h||t);wt.init(_)}if(window.S=xe,window.RENDERER=ge,window.CAM=me,window.CTRL=oc,window.PHYS={Wind:Va,Grass:wt,Tree:Wt,Cloth:Ce,Part:Ci},w2(!0),Se.halve0=performance.now(),ve){let h=[];ml(xe,_=>h.push(_),nr);for(let _ of h)As(_,1024)&&await Ti()}Se.halve=performance.now();let y=Co&&Co.length?hh(xe,Co):[],x=tr&&tr.length?Ei(tr):null,E=h=>!!h.material?.name?.includes(re.substrings.bark),w=h=>!!h.userData.sashRanges||(h.name===re.nodes.island||h.parent?.name===re.nodes.island)&&!h.userData.lod?.far||!!h.geometry.attributes._leaf_pivot||!!h.geometry.attributes._root3q||h===Ce.mesh||h===Ce.pending;if(cn&&mn&&!_e.has("fulldetail")){Ca=z0(Oa(xe,1500,w));for(let{o:h}of Ca)(E(h)||h.name===re.nodes.island||h.parent?.name===re.nodes.island)&&(h.userData.keepThin=0)}let v=h=>!(h.userData.sashRanges||h.userData.lod||h.userData.within||Ha(h,re)>.25||h.name.includes(re.substrings.bench)||["_leaf_pivot","_root3q","_flower_root"].some(_=>h.geometry.attributes[_])||h===Ce.mesh||h===Ce.pending),g=ki?Ei(Oa(xe,_0,h=>!v(h))):null;G0=o1(Mi,re),U0=[...G0],zi&&(zi.geometry.computeBoundingBox(),U0.push({mesh:zi,drift:.35}));{let h=t.getObjectByName(re.nodes.house);h&&(h.updateWorldMatrix(!0,!1),er=ws(h.matrixWorld))}xe.traverse(h=>{let _=Ha(h,re);_&&Ht.add(h,_)});let b=Sr(xe,new Set([(Ce.mesh||Ce.pending)&&(Ce.mesh||Ce.pending).geometry,...y.map(h=>h.geometry)]));if(console.info(`memory: ${(b/1048576).toFixed(0)} MB of CPU geometry copies released after upload`),Se.release=performance.now(),eo.has("warp")){let h=Ga,_={uHB0:{value:h.min.clone()},uHB1:{value:h.max.clone()}},z=H=>{Object.assign(H.uniforms,_);let D=/uniform mat4 uShMatrix/.test(H.vertexShader)&&/vShCoord\s*=/.test(H.vertexShader);H.vertexShader=`uniform vec3 uHB0, uHB1;
`+H.vertexShader.replace("#include <project_vertex>",`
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
          #include <project_vertex>`)},T=H=>{if(H.userData.warped)return;H.userData.warped=!0;let D=H.onBeforeCompile,L=H.customProgramCacheKey.bind(H);H.onBeforeCompile=(C,A)=>{D&&D(C,A),z(C)},H.customProgramCacheKey=()=>L()+"-warp",H.needsUpdate=!0};xe.traverse(H=>{if(!(!H.isMesh||!H.userData.houseWarp)){for(let D of Array.isArray(H.material)?H.material:[H.material])T(D);H.castShadow&&(H.customDepthMaterial?T(H.customDepthMaterial):(H.customDepthMaterial=new is({depthPacking:ns}),T(H.customDepthMaterial),H.userData.shadowStatic=!0))}})}let S=kh;S&&(xe.add(S),Bt.push(S),Ht.add(S,1),ln.add(S));let M=null,k=null;if(Dt&&eo.has("grass")){let h=Uf(Je,wt,o,$e?.footprint,Bn.island);if(yo(h.material,rt,Ne,kt,{leafy:!0}),xe.add(h),Bt.push(h),Ht.add(h,Ha(h,re)),k=pt(()=>import("./walk-plants-E5IFZQUB.js"),"the grass along the walk",3).catch(_=>(console.warn("the grass along the walk did not load",_),null)),_e.get("turf")!=="0"){let _=Dt.uniforms.uGroundBox.value;Zr=Bp(ve?"phone":"desk",{...Dt.uniforms,...Ci.uniforms,uGardenBrush:$o(),uTurfSun:rt,uWt:bt.t,uWindMean:bt.spd,uGustDir:bt.gust,uGrassLean:wt.uLean,uGrassFlut:wt.uFlut,uGrassTex:wt.uTex,uGrassMin:wt.uMin,uGrassSize:wt.uSize,uShMatrix:Ne.matrix,uShMap:Ne.map,uShNear:Ne.near,uShSize:Ne.size,uShOn:Ne.on,uShLite:Ne.lite},Dp(_,Je,(z,T)=>_s(z,T,o,$e?.footprint)),_),xe.add(Zr.group),Bt.push(Zr.group),We&&(window.TURF=Zr)}o&&(M=pt(()=>import("./door-corner-Q7BDFQGP.js"),"the flowers by the door",3).catch(_=>(console.warn("the flowers by the door did not load",_),null)));{let _=Ff(Je,Hn.level.value,(z,T,H)=>_s(z,T,o,$e?.footprint)<H,ve,$e?.SEAT);yo(_.material,rt,Ne,kt),xe.add(_),Bt.push(_),Ht.add(_,.05),ve&&Yt.push(_)}{let _=hu(Je,{level:Hn.level,time:bt.t},ve);yo(_.material,rt,Ne,kt,{leafy:!0}),xe.add(_),Bt.push(_),_.userData.lod={near:_.geometry.index,far:new be(new _.geometry.index.array.constructor(0),1),on:"near"},Ia.add(_),Yt.push(_);let z=vu(Je,{level:Hn.level},ve);z.userData.lod={near:z.geometry.index,far:_.userData.lod.far,on:"near"},xe.add(z),Bt.push(z),Ia.add(z),Yt.push(z)}}(async()=>{yt({type:"stage",stage:"warming"});let h=Promise.resolve(null);$e&&(h=$e.build().catch(R=>(console.error("station failed",R),null)));let _=()=>(cn&&!_e.has("fulldetail")?Td(xe):[]).filter(R=>Ql(R,me.position,.5*ge.domElement.height*Math.abs(me.projectionMatrix.elements[5])));ln.update(me),Wi.update(me),Ia.update(me);try{St.prepare(xe,me,fl(De,xe,me,{without:_()}).now.filter(R=>R!==Tt.insects.mesh&&R!==Tt.insects.wings),ul(ge,xe,Dn.light)).then(()=>{Se.ahead=performance.now()},R=>console.warn("shaders ahead",R))}catch(R){console.warn("shaders ahead",R)}Se.askedAhead=performance.now();try{await s()}catch(R){console.error("meadow",R),sn("The meadow could not load.");return}{let R=await yr(k,"the grass along the walk");R&&(S&&R.dampRoots(S,Je),[o&&R.wallFoot(Je,wt,o,ve,!0,Xc.map(I=>I.foot)),S&&R.rootGrass(S,Je,wt,ve),$e&&R.campGrass((I,U)=>$e?.ground(I,U)??Je(I,U),wt,ve)].forEach((I,U)=>{I&&(yo(I.material,rt,Ne,kt,{turf:!0}),xe.add(I),Bt.push(I),Wi.add(I),Ht.add(I,Ha(I,re)),ve&&U&&Yt.push(I))}));for(let B of R?[R.lipGrass,R.clover]:[]){let I=B(Je,wt,Dt.wear,(U,$,V)=>_s(U,$,o,$e?.footprint)<V,ve);yo(I.material,rt,Ne,kt,{turf:!0}),xe.add(I),Bt.push(I),Ht.add(I,.2),Yt.push(I)}}if(Io=await yr(M,"the flowers by the door")){Di=Io.doorCorner(o,Je,ve,()=>!!window.HOUSE_WALK?.ajar);let[R]=Di.meshes;Xr(R.material,"cut"),xe.add(R),Bt.push(R),We&&(window.CORNER=Di),Bi=Io.meadowDrifts(Je,R.material,{light:ve,local:o,camp:$e?.footprint});let[B]=Bi.meshes;xe.add(B),Bt.push(B),We&&Object.assign(window,{DRIFTS:Bi,FLOWERS:Io.flowersStanding}),await Promise.race([pt(()=>import("./perches-6UHULSFD.js"),"where the bees sit").then(I=>I.flowersFor(Tt,Io.flowersStanding(),wt,bt.t)).catch(I=>console.warn("no bee sits on the flowers",I)),new Promise(I=>setTimeout(I,1500))])}let z=await h;$e&&z&&(ln.add($e.picnic),ln.add($e.seat)),await An(),ln.update(me),Wi.update(me),Ia.update(me);let T=_(),H=fl(De,xe,me,{hides:er?.from(me.position)?(R,B)=>!B.userData.houseWarp&&er.hides(R):null,boxes:R=>Ht.boxesNow(R),without:T});try{await St.prepare(xe,me,H.now,ul(ge,xe,Dn.light))}catch(R){console.warn("compileAsync",R)}Se.compiled=performance.now();let D=[];if(ml(xe,R=>{!R.isDataTexture&&!R.isVideoTexture&&!R.isCubeTexture&&R.version&&R.image?.width&&R.image?.height&&R.image.complete!==!1&&D.push(R)}),await f1(ge,D,R=>yt({type:"stage",stage:"warming",frac:.415+.15*R})),Se.uploaded=performance.now(),Se.programs=await d1(ge,An),Se.bindings=performance.now(),!_e.has("capture")){let R=p.filter(B=>B.visible&&!B.isSkinnedMesh&&!B.geometry.userData.dynamic&&!Array.isArray(B.material)&&B.geometry.attributes.position?.count>=16e3);if(R.length){let B=I=>yt({type:"stage",stage:"warming",frac:.565+.185*I});await Ls(De,ge,xe,new Pn,R,"island",null,B).catch(I=>console.warn("island staging",I))}}Se.staged=performance.now(),yt({type:"stage",stage:"warming",frac:.75}),document.hidden||await new Promise(R=>requestAnimationFrame(R));let L=performance.now();lc(),Se.warm=[Math.round(performance.now()-L)],yt({type:"stage",stage:"warming",frac:.94});let C=u1(ge.getContext());if(Ce.pending){let R=Ce.pending,B=await Ce.prepare(R);Ce.pending=null,xe.add(B),Bt.push(B),B.receiveShadow=!0,B.castShadow=!ve,ve&&(Yt.push(B),R.castShadow=!0),Qr&&(B.userData.lod.fine=Ce.levels),_e.has("fulldetail")||(Qr||r2).add(B);let I=T1($=>yo($,rt,Ne,kt));if(await St.prepare(xe,me,[I]),xe.add(I),Bt.push(I),ln.add(I),ve&&(I.castShadow=!1,Yt.push(I)),ve){let $=L1(B);xe.add($),Yt.push($)}let U=R.userData.lodPending;if(U&&cn){R.userData.lodPending=null;for(let V of["near","far"])U[V]&&(U[V]=Ce.posts(U[V]));let $=_e.has("fulldetail")?null:U.fine?.map(({error:V,index:te})=>({error:V,index:Ce.posts(te)}));R.userData.lod={near:U.near,far:U.far,on:"near",...$&&{fine:$}},R.geometry.setIndex(U.near),cn.add(R),$&&Qr?.add(R)}}await C,yt({type:"stage",stage:"warming",frac:1}),await An(),Se.warmed=performance.now(),dl(xe,ge,nr),setTimeout(()=>dl(xe,ge,nr),15e3),Se.ready=performance.now(),setTimeout(()=>U1(ge,ro?512:1024).catch(R=>console.warn("the bark",R)).then(()=>(Se.bark=performance.now(),Tt.sow().then(R=>m1(ge,[...H.later,R].filter(Boolean),B=>St.prepareOne(B,xe,me))))).then(R=>{Se.allPrograms=[R,performance.now()]},R=>console.warn("later shaders",R)).then(()=>T.length&&Ls(De,ge,xe,new Pn,T,"far off")).then(()=>X1(ge,ro?512:1024)).catch(R=>console.warn("the close tiles",R)).then(()=>{Se.tiles=performance.now()}),250),!_e.has("capture")&&!navigator.connection?.saveData&&setTimeout(()=>{let R=document.querySelector("meta[name=rooms]")?.getAttribute("content");R&&!_e.has("src")&&document.head.append(Object.assign(document.createElement("link"),{rel:"modulepreload",href:R,fetchPriority:"low"}))},4e3),$e&&$e.layout&&R0("setCamp",$e.SEAT,$e.layout),z5(),$e&&z&&pt(()=>import("./host-GKYUAGMS.js"),"the fishing seat").then(({createSeat:R})=>{et=R({renderer:ge,camera:me,scene:xe,station:$e,sea:fo,pano:$t.panoTex,warm:B=>St.prepare(xe,me,B),hours:()=>uo,moving:n2,lens:(B,I,U)=>{nc.hold=1-B,me.near=1.5+(U-1.5)*B,me.fov=Ct.fov0+(I-Ct.fov0)*B,$i()},onChange:B=>{Tt.setQuiet(B),B?Mo.releaseMovement():Mo.syncFromCamera()}}),et&&Yt.push(et.root),We&&(window.FISHSEAT=et),et&&_e.get("fish")==="seat"&&et.sit()}).catch(R=>console.warn("the fishing seat did not load",R)),$e&&We&&(window.STATION=$e);let A=(R,B)=>Math.round(Se[B]-Se[R]);console.info(`load: fetch ${A("t0","fetched")} ms, parse ${A("fetched","parsed")} ms, build ${A("parsed","visited")} ms, finish ${A("visited","ready")} ms (warm-up included)`),window.T_LOAD=Se,I0=!!or;let P=or&&await Jm(or,{lookat:Oi,house:Pe,hours:sc});I0=!1;let q=document.getElementById("loading");if(q.style.opacity=0,setTimeout(()=>q.remove(),700),yt({type:"ready"}),g2.ready(),ar.ready(),P&&or.bench&&qe.sit(!0),We&&_e.get("off")){let R=new Set(_e.get("off").split(","));if(R.has("post")&&y2(!1),R.has("mirror")&&(Fe.noMirror=!0),R.has("shadow")&&(ge.shadowMap.enabled=!1),R.has("meadow"))for(let{mesh:B}of Xo)B.visible=!1;R.has("tree")&&xe.traverse(B=>{B.isMesh&&B.geometry.attributes._tree_id&&(B.visible=!1)}),R.has("water")&&fo&&(fo.visible=!1),console.info("off: "+[...R].join(", "))}if(pt(()=>import("./fish-body-PGZK5K2B.js"),"the fish").then(({fishGeometry:R})=>Tt.leap.setBody(R())).catch(R=>console.warn("the fish did not load; none leaps",R)),x){for(let R of x)Ht.has(R.o)&&(R.corners=R.positions.slice());Se.lightenPending=!0,xh(x,{workerUrl:new URL("./simplify-worker.js?v="+co,import.meta.url).href,ratio:0,later:qa.add,fine:{errors:zh,moving:[Ce.mesh,Ce.pending]}}).then(R=>{Se.mirrorFar=R;for(let B of x)B.o.userData.lod&&(ki.add(B.o,zh.at(-1)),qa.add(()=>a2.add(B.o))),B.corners&&(Ht.levelsOf(B.o,B.corners),B.corners=null);console.info("mirror levels (desktop): "+R.map(B=>`${B[0]} ${B[1]} -> ${B[2]}`).join("; ")+` in ${R[0]?R[0][3]:0} ms`)},R=>console.warn("mirror levels failed; the mirror keeps every triangle",R)).then(()=>{let R=Ei(Oa(xe,_0,B=>!v(B)||g.some(I=>I.o===B)).filter(B=>B.geometry.attributes.position.array));return k0([...g,...R].map(B=>({...B,attributes:[]})),{errors:mh,workerUrl:new URL("./simplify-worker.js?v="+co,import.meta.url).href,each:B=>{Ht.has(B.o)&&Ht.levelsOf(B.o,B.positions),B.o.userData.lod.fine&&ki.add(B.o)}})}).then(R=>{Se.lake=R,console.info("the lake's levels (desktop): "+R.map(B=>B.join(" ")).join("; ")+` in ${R.ms} ms`)},R=>console.warn("no levels for the lake; it keeps every triangle",R)).finally(()=>{Se.lightenPending=!1})}let W=()=>{if(!Ca)return;let R=Oa(xe,1500,B=>w(B)||Ca.some(I=>I.o===B)).filter(B=>B.geometry.attributes.position.array);k0([...Ca,...z0(R)],{workerUrl:new URL("./simplify-worker.js?v="+co,import.meta.url).href,each:B=>{B.o.userData.lod.fine&&qa.add(()=>Qr.add(B.o)),Ht.has(B.o)&&Ht.levelsOf(B.o,B.positions)}}).then(B=>{Se.eyeLevels=B,console.info("eye levels (phone): "+B.map(I=>I.join(" ")).join("; ")+` in ${B.ms} ms`)},B=>console.warn("no eye levels; the near ones stay",B))};if(Co?.length||W(),Co&&Co.length){Se.lightenPending=!0;let R=(Ce.mesh||Ce.pending)&&(Ce.mesh||Ce.pending).geometry;vh(Co,y,{workerUrl:new URL("./simplify-worker.js?v="+co,import.meta.url).href,far:{ratio:.04,error:.4},keep:new Set([R])}).then(B=>{Se.lightened=B;for(let I of Co)I.userData.lod&&(qa.add(()=>cn.add(I)),Ht.levelsOf(I));console.info("lightened (phone): "+B.map(I=>`${I[0]} ${I[1]} -> ${I[2]} near / ${I[3]} far tris`).join("; ")+` in ${B[0]?B[0][4]:0} ms`)},B=>{console.warn("lightening failed; the phone keeps every triangle",B),Sr(xe,new Set([(Ce.mesh||Ce.pending)&&(Ce.mesh||Ce.pending).geometry]))}).finally(()=>{Se.lightenPending=!1,Se.lighten=performance.now(),W()})}if(Eo.readyAt||(Eo.readyAt=performance.now()),ve){let R=new Lt,B=new ke,I=new po;Ce.seen=()=>{let U=Ce.mesh;return!U||U.castShadow||!U.visible?!!U&&U.castShadow:(U.geometry.boundingSphere||U.geometry.computeBoundingSphere(),I.copy(U.geometry.boundingSphere).applyMatrix4(U.matrixWorld),I.radius+=1,B.multiplyMatrices(me.projectionMatrix,me.matrixWorldInverse),R.setFromProjectionMatrix(B),R.intersectsSphere(I))}}_e.get("tier")==="phone"&&zo.wholeLadder()})()},e=>{zs(W0),console.error("island_world.glb failed to parse",e),sn("The island could not load.")});var x2=!0,St=$p({renderer:ge,samples:We&&+_e.get("msaa")||(ve&&!ec?4:2),halfKuwahara:!1});$h=!0;c1(St.target);Tt.overPost({renderer:ge,post:St});We&&(window.POST=St);var g2=Pp({renderer:ge,scene:xe,extraTextures:nr,build:co,overlay:_e.has("stats"),tier:()=>({memory:ve,touch:document.body.classList.contains("touch"),applied:Eo.applied,ladderOn:Eo.on}),load:()=>Se,targets:()=>{let e=ge.domElement,t=[{name:"canvas",w:e.width,h:e.height,bpp:8}];if(t.push(...St.targets()),fo){let n=fo.getRenderTarget();t.push({name:"mirror",w:n.width,h:n.height,bpp:8})}return Dn.light&&Dn.light.shadow.map&&t.push({name:"shadow",w:Dn.light.shadow.mapSize.x,h:Dn.light.shadow.mapSize.y,bpp:8}),Ua.cache&&t.push({name:"shadow cache",w:Ua.cache.width,h:Ua.cache.height,bpp:8}),t}});matchMedia("(prefers-reduced-motion: reduce)").matches&&(bt.on=!1);Zh();function y2(e){x2=e}var{SUN:Dn,placeSun:V5,setLiveLight:w2,updateShadowMapSize:$5,updateShadowUniforms:j5}=nh({scene:xe,oilSun:rt,plasterLive:kt,visibleSunOn:tc,shadow:Ne,knobs:Fe}),Ua=tf({renderer:ge,light:Dn.light,knobs:Fe,on:Ne.on,near:Ne.near,lite:Ne.lite.value>.5});We&&(window.SHADOW_CACHE=Ua);{let e=ge.shadowMap,t=e.render,n=Wt,o=new ze,r=n.uBranch.value.map(()=>new ze);e.render=function(...i){if(!(ve&&Fe.shadowHold&&Fe.shadowEveryFrame!==!0)||!this.autoUpdate&&!this.needsUpdate)return t.apply(this,i);let a=n.uFlutter.value,c=[Ve.heave.value,Ve.roll.value,Ve.pitch.value];o.copy(n.uTrunk.value),n.uTrunk.value.set(0,0),n.uBranch.value.forEach((d,p)=>{r[p].copy(d),d.set(0,0)}),n.uFlutter.value=0,Ve.heave.value=Ve.roll.value=Ve.pitch.value=0;try{return t.apply(this,i)}finally{n.uTrunk.value.copy(o),n.uBranch.value.forEach((d,p)=>d.copy(r[p])),n.uFlutter.value=a,[Ve.heave.value,Ve.roll.value,Ve.pitch.value]=c}}}if(We){let{installDevPanel:e}=await import("./dev-panel-STLPR57B.js");await e({Vector3:X,MathUtils:ao,camera:me,FLY:Ct,setCamMode:Qh,restoreHero:rc,LOOKAT:Oi,HOME_DROP:Kh,postMat:St.material,Wind:Va,WIND:bt,placeSun:V5,HORIZON:nc,applyHorizon:$i,COLLIDE:lo,groundY:Je,windowVariants:Qs,TERRAIN_PROFILE:ta,setPainterly:y2,setLiveLight:w2,VISIBLE_SUN:ja,BUILD:co})}var K5=document.getElementById("fps"),H0=0,D0=performance.now(),Jn=performance.now(),Zn=0,Fa=0,Yr=ro;for(let e of["pointerdown","pointermove","touchstart","keydown","wheel"])addEventListener(e,()=>{Jn=performance.now()},{passive:!0});var Lh=0,Li=performance.now(),B0=new X;function b2(){if(!Pe.door||Pe.state==="ready"||Pe.pending||_e.has("nohouse"))return;me.getWorldDirection(B0);let e=!1;for(let t of Pe.doors){let n=t.x-me.position.x,o=t.z-me.position.z,r=Math.hypot(n,o);r>30||Math.abs(me.position.y-t.y)>3||(Pe.state==="idle"&&r<20&&Pe.prefetch(),r<4.5&&n*B0.x+o*B0.z>.35*r&&(e=!0))}Pe.byDoor=e,e?Ao().show(Pe.state==="failed"?"try again":cf.in,()=>{Ct.on||Qh("fly"),Mo.releaseMovement(),Pe.pending=!0,Ao().show("0%",null),Pe.state==="failed"&&(Pe.state="idle"),Pe.load()}):Ao().hide()}var Ai=p1(ge.getContext()),Ah={position:new X,rotation:new xt,projection:new ke,w:0,h:0,remember(){this.position.copy(me.position),this.rotation.copy(me.quaternion),this.projection.copy(me.projectionMatrix),this.w=ge.domElement.width,this.h=ge.domElement.height},unchanged(){return this.w===ge.domElement.width&&this.h===ge.domElement.height&&this.position.distanceToSquared(me.position)<1e-8&&1-Math.abs(this.rotation.dot(me.quaternion))<1e-10&&this.projection.equals(me.projectionMatrix)}};ge.setAnimationLoop(h1(e=>{if(!Se.ready||I0)return;let t=window.SCROLL;if(t?.busy&&(Jn=performance.now(),t.inside)){Fa=Zn=0,Li=Jn,t.frame(e);return}let n=Ai.ready(),o=performance.now(),r=Pe.pending&&Pe.state==="loading";if(r&&(Ao().show(Math.min(99,Math.round(100*Pe.progress))+"%",null),(!n||!zo.resizePending)&&Ah.unchanged()&&(Ai.slow||Pe.view?.covered(me)))){Fa=Zn=0,Li=o;return}(Mo.active()||et&&et.moving)&&(Jn=o);let i=!(et&&et.busy)&&!uo?.busy&&!Ii?.day.on&&o-Jn>(Yr?2e4:2e3),a=Fe.dragFps!==!1&&o-Jn<400,d=i&&window.HOUSE_WALK?.cat?.inAction()?Yr?1e3/30:1e3/60:Yr?1e3/20:1e3/30,p=r?1e3/12:i?d:Yr&&!a?1e3/30:0;if(We&&(window.__rest={idle:i,minInterval:p,sinceInput:Math.round(o-Jn),touch:Yr}),e>0||(e=o),p||(Zn=0),p){if(e<Zn-4)return;Zn=e-Zn>p?e+p:Zn+p}let m=performance.now(),l=Fa?e-Fa:m-Li;Fa=e;let f=l/1e3,s=Math.min(f,i?1/15:1/30),u=Math.min(f,.1);Eo.on&&Eo.readyAt&&m-Eo.readyAt>3e3&&!i&&!r&&zo.tierStep(l,m,Yr?40:20),Eo.readyAt&&g2.frame(l),Li=m,bt.on&&(Lh+=s,Va.step(s),wt.step(s),Wt.step(s),Ce.step(s)),bt.t.value=Lh,$t.update(u),Tt.parts.flock.others=qe.state!=="free"||!!uo?.busy,Tt.update(u),Fi?.update(u),n&&S2(),et&&et.busy?et.tick(u):(Ct.on?e2(u):t2(u),b2(),qe.tick(u)),q0.step(),uo?.tick(u),Ii?.tick(u,qe.place?qe.state:"free"),Ci.update(me.position,m/1e3),m-D0>=500&&(K5.textContent=`${Math.round(H0*1e3/(m-D0))} fps \xB7 wind ${Va.U.toFixed(1)} m/s`,H0=0,D0=m),!Ct.on&&!(et&&et.busy)&&(oc.update(),Jh(null)),et&&et.near(me.position),R5(),n&&(H0++,lc(e),t?.busy&&t.after(s),Pe.state==="loading"||Pe.state==="idle"&&Pe.byDoor?(Ah.remember(),Ai.submitted()):Ai.clear())}));var Hi=!0,Hh=-1,Dh=0,K0=0;function S2(){zo.resizeForFrame()&&(me.aspect=innerWidth/innerHeight,Ct.fov0=Yh(me.aspect),et?.busy||(me.fov=Ct.fov0),$i(),qe.refit())}function lc(e=performance.now()){zo.resizePending&&S2(),window.HOUSE_WALK?.cat?.advance(e),K0++,qa.look(me);let t=.5*ge.domElement.height*Math.abs(me.projectionMatrix.elements[5]),n=oa.update(Math.hypot(me.position.x-Wt.cx,me.position.z-Wt.cz),t);if(oa.main(),i2?.update(me),ve){let a=cn.update(me),c=performance.now();(Fe.shadowHold&&Fe.shadowEveryFrame!==!0?a||Ua.stats.away||Math.abs(n-Hh)>.05||c-Dh>4e3:Fe.shadowEveryFrame!==!1||(K0&1)===1)&&(Hi=!0,Hh=n,Dh=c),ge.shadowMap.autoUpdate=!1,ge.shadowMap.needsUpdate=Hi,Hi=!1}ln.update(me)&&(Hi=!0),Fe.eyeLevel!==!1&&(a2||Qr)?.eye(me,t,Fe.eyePx),Wi.update(me),Ia.update(me),r2.update(me),Fe.insectSight!==!1?Tt.insects.look(me):Tt.insects.show(),Di?.update(me,t),Bi?.update(me,t),un&&(un.swell.want=qe.place?.swell&&(qe.state==="seated"||qe.state==="in")?1:0),un&&un.updateCamera(me,Hn.level,et?.busy,et&&$e.SEAT),$5(),j5(),gd(bt.t.value),qi.value=Fe.lodOff?0:1,Fe.mirrorKeep!==void 0&&(ic.value=Fe.mirrorKeep),cl(me,1,qi.value>=.5,Fe.lodRangeOff),Zr?.update(me,ge);let o=window.HOUSE_WALK,r=(o?o.byClosedWall:Pe.byDoor)&&Fe.doorView!==!1&&Pe.view,i=Fe.roomView!==!1&&o?.windows;try{let a=Fe.sightLines===!1?null:G0;r&&r.begin(me,fo,Xo,a),i&&i.begin(me,o.doors,ge.shadowMap,Bt,fo,Xo,Fe.roomInMirror?null:Yt,Fe.roomRanges!==!1,a,Pe.view,Fe.storeys!==!1?o.storeys:null),Fe.turfCut!==!1&&Zr?.cut(jh(me)),x2?St.render(xe,me,Fe):ge.render(xe,me)}finally{b5(),i&&i.end(),r&&r.end()}}window.RENDER_ONCE=lc;We&&(window.BODIES=Ht);window.STEP=e=>{Ct.on?e2(e):t2(e),b2()};window.HOUSE=Pe;Bh();
