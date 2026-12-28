import{a as $o,b as wf,c as bf,d as Sf,e as _f,f as Ef,i as Mf,j as Pf}from"./chunk-AB77TKKW.js";import{a as ps,b as tl,c as zf}from"./chunk-BII67HYK.js";import{a as ls}from"./chunk-4XZFO4ES.js";import"./chunk-RT6XGDVD.js";import{a as Yi,b as Qi,c as ct,d as Wn,e as Uc,f as Vc,g as $c,h as vf}from"./chunk-LAS2HJDF.js";import{a as qc,c as Gc,d as yf,e as Hf,g as Wf}from"./chunk-66L3BKSP.js";import{a as Yc,b as eo,g as kf,h as Tf,j as Rf,l as Lf,m as Af,q as gn,r as jo,s as vs,u as Df,v as xs,x as Bf}from"./chunk-3QINOUHT.js";import{b as c1,c as f1}from"./chunk-AAEIPFEF.js";import{a as Ji}from"./chunk-7BJK746O.js";import{e as uf,f as it,g as df,h as mf,i as us,j as pf,k as hf}from"./chunk-7C4WLYOT.js";import{a as Dc,b as Bc,c as Wc,d as Pc,e as Nc,f as Oc,g as Cc,h as Fc,i as Ic,j as hr,k as oa,l as tf,m as of,n as nf,o as sf,p as lf,q as cf,r as fs,u as ff,w as xf,x as gf}from"./chunk-GEESD3PJ.js";import{A as Vf,B as rl,C as $f,D as jf,E as Kf,F as _s,I as Xf,M as Yf,N as Qf,O as Zf,Q as Jf,S as yr,T as l1,U as il,V as Ms,W as ll,a as nt,b as Qc,c as Zc,d as xn,e as xr,f as gr,g as ds,i as ms,j as hs,k as Nf,l as Of,m as gs,n as ys,o as Cf,p as ws,q as Ko,r as ol,s as Ff,t as nl,u as bs,v as Ss,w as If,x as qf,y as Gf,z as Uf}from"./chunk-P3SC62WK.js";import{a as vo,c as ns}from"./chunk-CEUU3WP6.js";import{a as Vo,b as ss,c as Jc,d as Zi,e as xo,f as Et,g as ef,h as Ao}from"./chunk-U37RUZJ5.js";import{b as e1,d as t1,f as Es,g as o1,h as n1,i as al,j as sl,k as r1,l as a1,m as s1,n as i1}from"./chunk-VKGYSRG6.js";import{a as pt,b as cs,c as vr,d as el,e as rf,f as af}from"./chunk-3U6JVE7L.js";import{a as pr,b as ta,c as jc,d as is,e as Kc,f as Xc}from"./chunk-S6VOK5HU.js";import{d as as}from"./chunk-LYDKNKXP.js";import{b as vn,c as Pt,d as mr,e as rs}from"./chunk-4743C32Z.js";import{a as De}from"./chunk-GBPPVT34.js";import{$ as Qa,$a as _c,$b as Ac,Ba as jt,C as Jt,Da as so,E as lr,Ea as Jr,F as cr,Fa as be,G as dc,Ga as gc,H as mc,Ha as mt,I as pn,Ia as je,J as fr,Ja as He,L as pc,La as yc,Ma as ot,Oa as Ja,R as hc,Ra as wc,Sa as Lt,Ta as ho,Ub as Tc,Wa as bc,Wb as Rc,Xa as es,Ya as ts,Za as Bn,Zb as Lc,_a as Sc,aa as vc,ab as Uo,ba as Lo,bb as Ec,c as rc,cb as ea,cc as Hc,e as ac,g as Xe,ga as Za,gb as hn,ha as Xi,i as sc,ib as Mc,ja as ao,ka as ze,l as ic,p as lc,pa as tt,qa as ur,r as cc,rb as zc,sa as xt,ta as X,ua as Ke,ub as kc,v as fc,va as po,w as uc,wa as xc,x as Ya,xa as ke,z as ir,za as dr,zb as os}from"./chunk-R64ELLYF.js";import"./chunk-WOT6VMZA.js";var{sin:wr,cos:na,abs:v2,PI:u1}=Math,ra={x:1.466,y:2.511,z:-8.026,pitch:.36},cl={x:[3.966,5.366],old:(e,t,n)=>(e>3.92&&e<4.01||e>5.32&&e<5.41)&&t>.64&&t<.87&&n>-8.09&&n<-7.8};function d1(){let e=ns({lod:!0}),t=5260085,n=8743241;function o(s,c,m,p,d,l,f,a=0){let u=[];for(let x of[-1,1])for(let E of[-1,1])for(let y of[-1,1]){let v=E*d*.5,g=y*l*.5;u.push(vo(s+x*p*.5,c+v*na(a)-g*wr(a),m+g*na(a)+v*wr(a)))}function w(x,E,y,v,g){let b=e.point(u[x],f,g),S=e.point(u[E],f,g);e.face(b,S,e.point(u[y],f,g),e.point(u[v],f,g))}w(0,2,4,6,1),w(1,5,3,7,.68),w(0,1,2,3,.61),w(4,6,5,7,.84),w(2,3,6,7,1.23),w(0,4,1,5,.45)}let r=[8685940,8292471,8555900,7898229,8884603];for(let s of Dc)for(let c of[-1,1]){let m=s+c*Bc,p=Cc(m);for(let d=0;d<5;d++){let[l,f]=Fc(m,d),a=p+l,u=Pc+f-l;o(m+(d-2)*Wc,a+u*.5,Nc+.0305,.097,u,.061,r[(d+(c===1?2:0))%5])}for(let d of Oc){let l=p+d;o(m,l,-7.901,.5,.079,.039,7633766),o(m,l+.038,-7.926,.5,.009,.009,10921346),o(m-c*.117,l,-7.926,.31,.028,.011,t),e.tube(vo(m-c*.267,l-.038,-7.92),vo(m-c*.267,l+.038,-7.92),.014,.014,t,7);for(let f of[0,.19])e.blob(m-c*f,l,-7.935,.01,.01,.005,10059869,0,4)}}let i=ra.x;for(let s of[-1,1]){let c=i+.643*s;o(c,2.33,-7.837,.063,.394,.081,6902584),o(c,2.449,-8.046,.058,.062,.47,8020550,-ra.pitch),o(c,2.321,-8.036,.064,.063,.428,n,.56)}for(let s=0;s<10;s++){let c=i+(s-4.5)*.165,m=.011*na(s*1.35)-.016*wr(s*u1/9);o(c,ra.y+m*.4,ra.z,.163,.044,.598+.016*wr(s*3),[8744275,9599835,9008734][s%3],-ra.pitch)}o(i,2.373,-8.289,1.683,.079,.054,7757896),o(i,2.417,-8.302,1.695,.019,.058,10127725);for(let s of cl.x){o(s,.706,-7.806,.062,.3,.052,6046258),o(s,.836,-7.964,.056,.04,.3,6703670);let c=7,m=.021,p=[];for(let d=0;d<=c;d++){let l=d/c*u1/2,f=.232,a=.594+f*wr(l),u=-7.826-.25*(1-na(l)),w=vo(0,.25*wr(l),f*na(l)).normalize(),x=.019+.007*v2(2*d/c-1);p.push([-1,1].map(E=>[-1,1].map(y=>vo(s+y*m,a+E*x*w.y,u+E*x*w.z))))}for(let d=0;d<c;d++){let[l,f]=[p[d],p[d+1]],a=6440757,u=.62+.4*d/c,w=(x,E,y,v,g)=>e.face(e.point(x,a,g),e.point(E,a,g),e.point(y,a,g),e.point(v,a,g));w(l[0][0],l[0][1],f[0][0],f[0][1],1.25-u*.5),w(l[1][1],l[1][0],f[1][1],f[1][0],u),w(l[0][1],l[1][1],f[0][1],f[1][1],.88),w(l[1][0],l[0][0],f[1][0],f[0][0],.88)}}return e.finish("Weathered shutters and rain board")}var x2=`
varying highp vec4 vCloth; varying highp vec4 vSewn; 
float wHash(vec2 p) { p = fract(p * vec2(.1031, .1030)); p += dot(p, p.yx + 33.33); return fract((p.x + p.y) * p.x); }
float wNoise(vec2 p) { vec2 i = floor(p), u = fract(p); u = u * u * (3. - 2. * u); return mix(mix(wHash(i), wHash(i + vec2(1., 0.)), u.x), mix(wHash(i + vec2(0., 1.)), wHash(i + 1.), u.x), u.y); }
float wBand(float v, float at, float half_, float px) { return clamp((half_ - abs(v - at)) / max(px, .0002) + .5, 0., 1.) * min(1., 2. * half_ / max(px, .0002)); }
${Gc}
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
`,g2=`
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
`;function m1(e){let t=e.onBeforeCompile,n=e.customProgramCacheKey?.bind(e);return e.onBeforeCompile=(o,r)=>{t?.call(e,o,r),o.uniforms.uWashNight=Pt,o.uniforms.uWashGold=rs,o.vertexShader=`attribute vec4 aCloth, aSewn; varying highp vec4 vCloth; varying highp vec4 vSewn; 
`+o.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vCloth = vec4(aCloth.w < 1.5 ? (modelMatrix * vec4(position, 1.)).xyz : aCloth.xyz * ${1e-4}, aCloth.w); vSewn = vec4(aSewn.xyz * ${1e-4}, aSewn.w);
 if (dot(transformedNormal, transformedNormal) < 1e-8) transformedNormal = vec3(0., 1., 0.);
 if (aCloth.w < 1.5 && vCloth.y < 1.17) { transformed.y -= .12 / length(modelMatrix[1].xyz); vCloth.y -= .12; }`),o.fragmentShader=x2+g2+o.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
 diffuseColor.rgb = washed(vCloth, vSewn);`)},e.customProgramCacheKey=()=>(n?n():"")+"-washing-cut",e}var{sin:Pn,cos:br,PI:x1,min:g1,max:y1,asin:y2}=Math,fl=x1*2,w2=(e,t,n)=>{let o=g1(1,y1(0,(n-e)/(t-e)));return o*o*(3-2*o)},Nn={head:.046,crotch:.0066,foot:-.07,r:.0086,nip:.0032},p1=(e,t,n)=>[ct.mid[0]+e*ct.along[0]+(t+ct.off)*ct.across[0],n+Wn(e),ct.mid[1]+e*ct.along[1]+(t+ct.off)*ct.across[1]],h1=0,v1=1,b2=2,S2=3;function _2(){let e=as(),t=Nn.r,n=s=>{let c=s?13:6;Uc.forEach(([d,l,f],a)=>{e.id=a;let u=1+.05*Pn(a*5.1),w=br(l),x=Pn(l),E=br(f),y=Pn(f);e.shift=([b,S,M])=>{let k=b*w-M*x,h=b*x+M*w;return p1(d+k,S*E-h*y,S*y+h*E+Wn(d)-Wn(d+k))};let v=Nn.head*u,g=s?[[v,1e-4],[v-6e-4,.004],[v-.0024,.0073],[v-.0054,.0094],[v-.0086,.0098],[v-.0118,.0088],[v-.0142,.007],[v-.0162,.0064],[v-.0184,.0067],[v-.022,.008],[.019,t],[.015,t],[Nn.crotch,t]]:[[v,1e-4],[v-.004,.0088],[v-.01,.0096],[v-.016,.0064],[Nn.crotch,t]];e.net(g.length-1,c,(b,S,M,k)=>{let[h,_]=g[k],z=b*fl;e.put([_*br(z),_*Pn(z),h],b,h,h1)}),s&&e.net(3,c,(b,S,M,k)=>{let h=b*fl,_=t+[2e-4,.001,.001,2e-4][k];e.put([_*br(h),_*Pn(h),[.0108,.011,.0182,.0184][k]],b,k/3,b2)});for(let b of[-1,1]){let S=s?[0,.1,.3,.55,.78,.92,.975,1]:[0,.5,1],M=(k,h)=>{let _=Nn.crotch+(Nn.foot*u-Nn.crotch)*k,z=t*(1-.1*k)*(k>.9?Math.sqrt(y1(.1,1-((k-.9)/.108)**2)):1),R=.004+.003*w2(.55,1,k),D=y2(g1(.94,.003/z)),B=D+(x1-2*D)*h;return[z*br(B),b*(R+z*Pn(B)-.003),_]};e.net(S.length-1,s?10:4,(k,h,_,z)=>e.put(M(S[z],k),.5+b*(.05+.4*k),M(S[z],k)[2],h1)),e.net(S.length-1,1,(k,h,_,z)=>e.put(M(S[z],k),k,M(S[z],k)[2],v1)),s&&e.net(1,10,(k,h)=>{let _=M(1,k),z=M(1,.5);e.put(h?[0,(_[1]+z[1])/2,_[2]-8e-4]:_,k,h,v1)})}}),e.shift=d=>d,e.id=20;let m=s?140:40,p=s?9:4;e.net(m,p,(d,l)=>{let f=ct.end*(2*l-1),a=d*fl;e.put(p1(f,ct.r*br(a),ct.r*Pn(a)),d,f,S2)})};n(!0);let o=e.index.length;n(!1);let r=e.mesh("","",null,"","").geometry,i=r.index.array;return{geometry:r,near:new be(i.slice(0,o),1),far:new be(i.slice(o),1)}}var E2=`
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
`;function w1(e){let{geometry:t,near:n,far:o}=_2(),r=new so({side:Xe,fog:!0});t.setIndex(n),t.computeBoundingSphere(),r.name="line-pegs",e(r);let i=r.onBeforeCompile,s=r.customProgramCacheKey.bind(r);r.onBeforeCompile=(m,p)=>{i.call(r,m,p),m.vertexShader=`attribute vec3 made; attribute float own; varying vec4 vPeg; varying vec3 vPegAt;
`+m.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vPeg = vec4(made, own); vPegAt = position;`),m.fragmentShader=`varying vec4 vPeg; varying vec3 vPegAt;
`+E2+m.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
 diffuseColor.rgb = linePegs(vPegAt, vPeg);`)},r.customProgramCacheKey=()=>s()+"|line-pegs";let c=new He(t,r);return c.name="The line and its pegs",c.castShadow=!0,c.receiveShadow=!1,c.userData.keepPainted=!0,c.userData.lod={near:n,far:o,on:"near"},c}var zs=.5,yn=8;function M2(e,t,n){let[o,r,i]=t,s=Array.from({length:Math.ceil((n-r)/zs)},()=>[]);for(let l=0;l<e.count;l++){let f=e.getY(l);if(f<=r||f>=n)continue;let a=e.getX(l),u=e.getZ(l);Math.hypot(a-o,u-i)<4&&s[Math.floor((f-r)/zs)]?.push(a,u)}let c=[],m=o,p=i,d=1;return s.forEach((l,f)=>{for(let a=0;a<4;a++){let u=[];for(let E=0;E<l.length;E+=2)Math.hypot(l[E]-m,l[E+1]-p)<d*1.45+.08&&u.push(l[E],l[E+1]);if(u.length<16)return;let w=E=>{let y=u.filter((v,g)=>g%2===E).sort((v,g)=>v-g);return(y[Math.floor(y.length*.03)]+y[Math.floor(y.length*.97)])/2};m=w(0),p=w(1);let x=[];for(let E=0;E<u.length;E+=2)x.push(Math.hypot(u[E]-m,u[E+1]-p));d=x.sort((E,y)=>E-y)[x.length>>1]}c.push([m,r+(f+.5)*zs,p,d])}),c}function b1(e,t,n){let o=M2(e,t,n);if(o.length<4)return null;let[r,i]=[o[0],o[o.length-1]];o.unshift([r[0],r[1]-1,r[2],r[3]*1.15]),o.push([i[0],i[1]+zs,i[2],i[3]*.8]);let s=[],c=[];return o.forEach(([m,p,d,l],f)=>{for(let a=0;a<yn;a++){let u=a/yn*Math.PI*2;if(s.push(m+l*Math.cos(u),p,d+l*Math.sin(u)),!f)continue;let w=(f-1)*yn+a,x=(f-1)*yn+(a+1)%yn;c.push(w,w+yn,x,x,w+yn,x+yn)}}),z2("Trunk shade",s,c)}function S1(e){let t=new je,{geometry:n}=e;t.setAttribute("position",n.attributes.position),t.setIndex(e.userData.lod.far),t.boundingSphere=n.boundingSphere;let o=_1("Laundry shade",t);return o.userData.shadowDynamic=o.userData.dynamic=!0,o}function z2(e,t,n){let o=new je;o.setAttribute("position",new mt(t,3)),o.setIndex(n);let r=_1(e,o);return r.userData.shadowStatic=!0,r}function _1(e,t){let n=new He(t,new so({colorWrite:!1,depthWrite:!1,side:Xe}));return n.name=e,n.castShadow=!0,n}function E1(e){return e.max.z-e.min.z>3?-1:e.max.z-e.min.z>e.max.x-e.min.x?3:e.max.y+e.min.y>4.9?1:e.min.z<-3.52?2:0}var M1=`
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
`;var z1=`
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
`;var Xo=`
float hwHash(vec2 p){ p=fract(p*vec2(123.34,456.21)); p+=dot(p,p+45.32); return fract(p.x*p.y); }
float hwNoise(vec2 p){ vec2 i=floor(p), f=fract(p); f=f*f*(3.-2.*f);
  return mix(mix(hwHash(i),hwHash(i+vec2(1.,0.)),f.x),mix(hwHash(i+vec2(0.,1.)),hwHash(i+vec2(1.)),f.x),f.y); }
float hwFbm(vec2 p){ return .55*hwNoise(p)+.30*hwNoise(p*2.07+vec2(7.1,3.3))+.15*hwNoise(p*4.13+vec2(1.7,9.2)); }
`,On=16,qt={rect:{value:Array.from({length:On},()=>new tt(0,0,-1,-1))},no:{value:new Float32Array(On)},span:{value:Array.from({length:4},()=>new ze(0,0))},kind:{value:new Float32Array(On)},n:0},aa=[];function k1(e,t=!1,n=-3.52,o=1.47){if(qt.n>=On)return;let r=e.max.x-e.min.x,i=e.max.z-e.min.z,s={rect:null,wall:0,kind:t?1:0,no:qt.n++};i<r?(s.rect=[e.min.x,e.min.y,e.max.x,e.max.y],s.wall=e.min.z>n?0:1):(s.rect=[-e.max.z,e.min.y,-e.min.z,e.max.y],s.wall=e.min.x<o?2:3),aa.push(s),aa.sort((c,m)=>c.wall-m.wall||c.no-m.no),aa.forEach((c,m)=>{qt.rect.value[m].fromArray(c.rect),qt.kind.value[m]=c.kind,qt.no.value[m]=c.no}),qt.span.value.forEach((c,m)=>c.set(aa.filter(p=>p.wall<m).length,aa.filter(p=>p.wall<=m).length))}var T1=`uniform vec4 uHwOpen[${On}]; uniform vec2 uHwOpenSpan[4]; uniform float uHwOpenNo[${On}], uHwOpenKind[${On}];
`,R1=`{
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
}`,L1=`{

  float tile=1.-smoothstep(.25,.80,length(fwidth(vec2((u+5.246)/.2685,vRoofLocal.y/.377))));
  #ifdef USE_MAP
  vec3 baseTile=sampledDiffuseColor.rgb*diffuse;
  outgoingLight*=mix(vec3(1.),softPic(map,vMapUv,5.).rgb*diffuse/max(baseTile,vec3(.018)),1.-.25*tile);
  #endif
}`,A1=`{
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
}`,H1=`{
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
}`;var sa={sun:{value:null},live:{value:0}},k2="vec3(.765,0.,.644)",Sr=oa.front,D1=.744,ft=e=>{let t=String(+e.toFixed(4)),n=/\./.test(t)?t:t+".";return e<0?`(${n})`:n},B1={day:[-.86,-1.42],low:[1.15,-.52]},go={rafter:-6.91+(xo[0].x[0]+xo[0].x[1])/2,bay:.558,half:.043,under:4.218,out:.25,tiles:4.4,lip:.255},ul=`

float thrown(vec2 p, vec4 r, float a, float b, vec2 lean){
  if(a>=b) return -1.;
  vec2 u=(p-r.xy)/lean, v=(p-r.zw)/lean, lo=min(u,v), hi=max(u,v); return (min(min(hi.x,hi.y),b)-max(max(lo.x,lo.y),a))*min(abs(lean.x),abs(lean.y)); }

float leafShade(vec2 p, float size, vec2 heart, vec2 r){ vec2 q=p/size, c=floor(q); float in_=-1.;
  for(int j=-1;j<=1;j++) for(int i=-1;i<=1;i++){ vec2 o=c+vec2(float(i),float(j)); float a=hwHash(o+3.7), b=hwHash(o+19.1); vec2 e=((o+.5)*size-heart)/r; if(b>1.45*(1.-dot(e,e))) continue;
    vec2 d=q-o-.5-.7*(vec2(hwHash(o+41.),hwHash(o+67.))-.5); float w=a*6.283, s=sin(w), k=cos(w); d=vec2(d.x*k+d.y*s,d.y*k-d.x*s)/mix(.75,1.15,b); float half_=.34*(1.-d.x*d.x/.52)*(1.+.35*d.x); in_=max(in_,min(half_-abs(d.y),.72-abs(d.x))); }
  return in_*size; }

float lampShade(vec2 p, vec2 lean, float soft){
  vec2 top=vec2(${ft(Sr.x)},${ft(Sr.y+.457)}), tip=top+lean*${ft(Sr.z-D1)}, q=p-vec2(${ft(Sr.x)},${ft(Sr.y)})-lean*${ft(Sr.z-D1)}; if(max(abs(q.x-.10*sign(top.x-tip.x)),abs(q.y-.37))>.47) return 0.;
  float x=abs(q.x), y=q.y, w=y<.0?mix(.028,.087,smoothstep(-.052,-.004,y)):y<.237?.074+.123*y:y<.317?mix(.134,.043,pow((y-.237)/.080,.62)):y<.340?.030:mix(.054,.007,clamp((y-.340)/.034,0.,1.));
  float in_=min(w-x,min(y+.052,.376-y)), bars=min(min(w-.012-x,abs(x-.5*w)-.0045),min(min(y-.006,.226-y),abs(y-.165)-.0045));
  float s=smoothstep(-soft,soft,in_)*(1.-.58*smoothstep(-soft,soft,bars)*step(.0,y)*step(y,.237));
  vec2 d=tip-top; float rod=min(length(p-top-d*clamp(dot(p-top,d)/dot(d,d),0.,1.))-.0085,max(abs(p.x-tip.x)-.0050,max(p.y-tip.y,tip.y-.090-p.y))); return max(s,smoothstep(soft,-soft,rod)); }

float castShade(vec2 p, float z, float px, float low){
  vec2 lean=mix(vec2(${B1.day.map(ft)}),vec2(${B1.low.map(ft)}),low); float down=-lean.y;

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
`;function _r(e,t=.744,n="1."){let o=e.onBeforeCompile,r=e.customProgramCacheKey.bind(e);return e.onBeforeCompile=(i,s)=>{o.call(e,i,s),Object.assign(i.uniforms,{uCastSun:sa.sun,uCastLive:sa.live,uCastLow:vn,uCastNone:Pt,...i.uniforms.uHwOpen?{}:{uHwOpen:qt.rect,uHwOpenSpan:qt.span,uHwOpenKind:qt.kind}}),i.vertexShader=`varying vec3 vCastAt;
`+i.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vCastAt=position;`),i.fragmentShader=`varying vec3 vCastAt; uniform vec3 uCastSun; uniform float uCastLive, uCastLow, uCastNone; uniform vec4 uHwOpen[16]; uniform vec2 uHwOpenSpan[4]; uniform float uHwOpenKind[16];
`+(/float hwNoise/.test(i.fragmentShader)?"":Xo)+ul+i.fragmentShader.replace("#include <opaque_fragment>",`
      { vec3 way_=normalize(cross(dFdx(vCastAt),dFdy(vCastAt))); if(vCastAt.z>${ft(t)}-.30&&abs(way_.z)>.35){ float px_=max(length(dFdx(vCastAt)),length(dFdy(vCastAt))), sun_=smoothstep(.10,.62,dot(${k2},normalize(mix(vec3(.840,.242,.485),uCastSun,uCastLive))))*(1.-uCastNone)*${n};
        if(sun_>.02) outgoingLight*=castTone(castShade(vCastAt.xy,vCastAt.z-${ft(t)},px_,uCastLow)*sun_,vCastAt.y); } }
      #include <opaque_fragment>`)},e.customProgramCacheKey=()=>r()+"-cast",e}var At=`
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
`;var Cn={tile:{value:null},on:{value:0},dusk:Pt,hour:mr},T2=`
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
`;async function N1(e,t){let n=ta(e,T2,t,"bark");await e.compileAsync(n.scene,n.camera),Cn.tile.value=n.paint(!0,t<1024?2:8).texture,Cn.on.value=1}var Er={behind:[.3,.42],wide:[.66,.36],from:[1.25,1.75],to:[2.2,2.7]},Mr=e=>e.toFixed(2),O1=`
float trunkShade(vec3 p, vec3 sun) {
  float level = max(length(sun.xz), .05); vec2 s = sun.xz / level, b = p.xz - vec2(29.507, -3.097);
  float behind = -dot(b, s), meets = p.y + behind * sun.y / level, wide = mix(${Mr(Er.wide[0])}, ${Mr(Er.wide[1])}, smoothstep(${Mr(Er.from[0])}, ${Mr(Er.from[1])}, meets));
  return smoothstep(${Er.behind.map(Mr)}, behind) * (1. - smoothstep(wide - .08, wide, abs(dot(b, vec2(-s.y, s.x))))) * (1. - smoothstep(${Er.to.map(Mr)}, meets)) * smoothstep(.96, .985, dot(s, vec2(.866, .500)));
}
`,C1=`
uniform sampler2D uBarkTile; uniform float uBarkOn, uBarkDusk; float barkSun = 0.;
vec4 barkRead(vec2 at, vec2 gx, vec2 gy) { return textureGrad(uBarkTile, at, gx, gy); }

vec4 barkTile(vec3 p, vec3 px, vec3 py, vec3 n, float own, out vec2 R, out float out_) {
  float bend = max(p.y - 4.55, 0.); bend = bend * bend / (bend + .55); vec2 d = p.xz - (own > .5 ? vec2(36., 0.) : vec2(29.366 + .1173 * p.y + .5557 * bend, -3.074 - .0151 * p.y + .1805 * bend));
  float r = max(length(d), .02), low = own > .5 ? 0. : 1. - smoothstep(1.5, 2.5, p.y), turns = own > .5 ? 1. : 2.; R = d / r; vec2 T = vec2(-R.y, R.x), scale = vec2(turns / (6.2831853 * r), 1. / 2.1);
  vec2 at = vec2(turns * atan(d.y, d.x) / 6.2831853 + .035 * p.y, (p.y - low * (r - .36)) / 2.1), gx = scale * vec2(dot(T, px.xz), px.y - low * dot(R, px.xz)), gy = scale * vec2(dot(T, py.xz), py.y - low * dot(R, py.xz));
  bool lite = uShLite > .5; out_ = low * (lite ? smoothstep(.49, .55, r) : smoothstep(.50, .57, r));
  vec4 s = out_ < 1. ? barkRead(at, gx, gy) : vec4(.5);
  if (out_ > 0.) {
    float flank = lite ? smoothstep(.54, .60, abs(dot(n.xz, T))) * smoothstep(.74, .80, r) : smoothstep(.42, .72, abs(dot(n.xz, T))) * smoothstep(.62, .92, r);
    vec4 a = flank < 1. ? barkRead(at * vec2(2., .7) + vec2(.37, .11), gx * vec2(2., .7), gy * vec2(2., .7)) : vec4(.5);
    if (flank > 0.) a = mix(a, barkRead(vec2(p.y / 1.05, -r / 2.1) + .53, vec2(px.y / 1.05, -dot(R, px.xz) / 2.1), vec2(py.y / 1.05, -dot(R, py.xz) / 2.1)), flank);
    s = mix(s, a, out_); }
  return s;
}
vec4 barkSkin(vec3 p, vec3 px, vec3 py, vec3 n, vec3 sun, float facing, float seen, float own, float away) {
  vec2 R; float out_; vec4 s = barkTile(p, px, py, n, own, R, out_);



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
`,W1={dusk:{dark:[.165,.104,.092],middle:[.42,.25,.21],lit:[.68,.345,.29],edge:[.392,.162,.195]},night:{dark:[.082,.064,.07],middle:[.155,.118,.114],lit:[.225,.178,.168],edge:[.205,.314,.418]}},P1=e=>`vec3(${e.map(t=>t.toFixed(3))})`,ks=e=>`mix(${P1(W1.dusk[e])}, ${P1(W1.night[e])}, night)`,F1=`
uniform float uBarkHour; vec3 barkEdge = vec3(0.); float barkShine = 0.;
vec4 barkEve(vec3 p, vec3 px, vec3 py, vec3 n, vec3 look, vec3 key, vec3 q, vec4 stroke, float own) {
  float night = smoothstep(.31, .42, uBarkHour) * (1. - smoothstep(.66, .74, uBarkHour)), one = length(abs(px) + abs(py)), w = clamp(9. * one, .012, .20);
  vec2 R, k = normalize(key.xz), side = vec2(k.x * .966 - k.y * .259, k.x * .259 + k.y * .966); float out_; vec4 s = barkTile(p, px, py, n, own, R, out_); s = mix(vec4(.5, .5, 0., 0.), s, uBarkOn);
  vec2 round_ = own > .5 ? normalize(n.xz + 1e-4) : normalize(mix(R, n.xz, .42)); vec3 t = q + vec3(.10, 0., .06) * q.y;
  float long_ = mossNoise(t * vec3(8.5, .62, 8.5) + 5.), pull = mossNoise(t * vec3(11., .50, 11.) + 23.), torn = .20 * (s.r - .5) + .16 * (s.g - .5);
  float lie = dot(round_, side) + .95 * (long_ - .5) + .42 * (s.r - .5) + .20 * (s.g - .5), dark = 1. - smoothstep(-.14 - w, -.14 + w, lie), lit = smoothstep(.50 - w, .50 + w, lie);
  vec3 c = mix(mix(${ks("middle")}, ${ks("lit")}, lit), ${ks("dark")}, dark);

  float up = smoothstep(.60 - w, .60 + w, pull + torn), down = 1. - smoothstep(.40 - w, .40 + w, pull + torn);
  c *= 1. + .40 * up - .36 * down + .62 * (s.r - .5) + .30 * (s.g - .5);

  float some = smoothstep(.44, .56, mossNoise(q * vec3(3.3, .75, 3.3) + 41.)), ends = 1. - smoothstep(.36, .44, pull);
  c *= 1. - .70 * s.b * max(ends, mix(.42, some, dark));
  float graze = 1. - abs(dot(round_, normalize(look.xz + 1e-4))), e = smoothstep(-.06, .10, dot(round_, k)) * smoothstep(.54 - w, .54 + w, graze + .34 * (mossNoise(q * vec3(31., 1.7, 31.) + 9.) - .5) + .70 * (long_ - .5) + .20 * (stroke.g - .5));
  barkEdge = ${ks("edge")};
  return vec4(c, e);
}
`;var ia={tile:{value:null},on:{value:0}},R2=`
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
`,L2=`
vec4 at(ivec2 p) { ivec2 n = textureSize(uFrom, 0); return texelFetch(uFrom, (p + n) % n, 0); }
float up(ivec2 p) { vec4 a = at(p); return (a.r + a.g / 255.) * 5.; }
vec4 paint(vec2 uv) {
  ivec2 p = ivec2(gl_FragCoord.xy), i = ivec2(2, 0); float m = 4. * 3. / float(textureSize(uFrom, 0).x); vec4 a = at(p);
  return vec4(clamp(.5 + .5 * .008 * vec2(up(p + i) - up(p - i), up(p + i.yx) - up(p - i.yx)) / m, 0., 1.), a.b, a.a);
}
`;async function I1(e,t){let n=ta(e,R2,t,"coat-height");await e.compileAsync(n.scene,n.camera);let o=n.paint(!1),r=ta(e,L2,t,"trowel",o.texture);await e.compileAsync(r.scene,r.camera),ia.tile.value=r.paint().texture,o.dispose(),ia.on.value=1}function q1(e,t,n=0){let o=new Int32Array(t*t),r=o.length,i=0,s=0,c=0;for(;c<r;){for(;s<24;)i|=(e[n++]|0)<<24-s,s+=8;let m=i>>>28,p=c+16<r?c+16:r;for(i<<=4,s-=4;c<p;c++){let d=0,l;for(;s<24;)i|=(e[n++]|0)<<24-s,s+=8;for(;(l=Math.clz32(~i))>=s;)for(d+=s,i=s=0;s<24;)i|=(e[n++]|0)<<24-s,s+=8;for(d+=l,i=i<<l<<1,s-=l+1;s<24;)i|=(e[n++]|0)<<24-s,s+=8;let f=m?d<<m|i>>>32-m:d;i<<=m,s-=m;let a=c%t;o[c]=(f&1?-(f+1>>1):f>>1)+(c<t?a?o[c-1]:0:a?o[c-1]+o[c-t]-o[c-t-1]:o[c-t])}}return o}function G1(e){let t=new DataView(e).getUint32(0,!0),n=JSON.parse(new TextDecoder().decode(new Uint8Array(e,4,t)).trimEnd()),o=new Uint8Array(e,4+t),r=q1(o,n.island.N),i=q1(o,n.ground.N,n.island.bytes),s=({N:c,x0:m,z0:p,cw:d,ch:l},f)=>{let a=new Float32Array(r.length);for(let u=0;u<a.length;u++)a[u]=(r[u]+(f?f[u]:0))/n.scale;return{N:c,x0:m,z0:p,cw:d,ch:l,h:a}};return{island:s(n.island),ground:s(n.ground,i),profile:n.profile}}function U1(e){let t=e?.polygon;if(!Array.isArray(t)||t.length<3||t.length>32||!t.every(n=>Array.isArray(n)&&n.length===2&&n.every(Number.isFinite))||!Array.isArray(e.center)||e.center.length!==2||!e.center.every(Number.isFinite))throw new Error("Invalid boat waterline");if(!A2(e.center,t)||t.some(n=>Math.hypot(n[0]-e.center[0],n[1]-e.center[1])>2))throw new Error("Boat waterline exceeds shader bounds or has invalid winding");return e}function A2(e,t){return t.every((n,o)=>{let r=t[(o+1)%t.length];return(r[0]-n[0])*(e[1]-n[1])-(r[1]-n[1])*(e[0]-n[0])>=-1e-7})}var V1=`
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
`;var j1=e=>e.extensions.has("WEBGL_compressed_texture_etc")&&!e.extensions.has("EXT_texture_compression_bptc");function $1(e){let t=new Uint8Array(e),n=new DataView(e),o=L=>n.getUint32(L,!0),r=o(48),i=o(64);if(o(12)||o(44)!==1||t[r+12]!==163||n.getUint16(r+10,!0)!==40||o(32)>1||o(36)!==1)throw new Error("not an opaque ETC1S picture");let s=o(20),c=o(24),m=o(40),p=0,d=0,l=0,f=0,a=(L,O)=>{p=L,d=L+O,l=f=0},u=L=>{for(;f<L;)l|=(p<d?t[p++]:0)<<f,f+=8;let O=l&(1<<L)-1;return l>>>=L,f-=L,O},w=L=>{for(;f<16;)l|=(p<d?t[p++]:0)<<f,f+=8;let O=L.of[l&L.mask],H=O>>>16;return l>>>=H,f-=H,O&65535},x=L=>{let O=0,H=0,P;do P=u(L+1),O|=(P&(1<<L)-1)<<H,H+=L;while(P>>L);return O},E=L=>{let O=Math.max(1,...L),H=new Uint32Array(1<<O),P=new Uint32Array(18),I=new Uint32Array(18);for(let T of L)T&&P[T]++;for(let T=1;T<17;T++)I[T+1]=I[T]+P[T]<<1;return L.forEach((T,A)=>{if(!T)return;let N=I[T]++,q=0;for(let V=0;V<T;V++)q=q<<1|N&1,N>>=1;for(;q<H.length;q+=1<<T)H[q]=T<<16|A}),{of:H,mask:H.length-1}},y=()=>{let L=u(14);if(!L)return null;let O=new Array(21).fill(0),H=[17,18,19,20,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15,16],P=u(5);for(let A=0;A<P;A++)O[H[A]]=u(3);let I=E(O),T=new Array(L).fill(0);for(let A=0;A<L;){let N=w(I);if(N<17)T[A++]=N;else if(N===17)A+=u(3)+3;else if(N===18)A+=u(7)+11;else{let q=N===19?u(2)+3:u(7)+7,V=T[A-1];for(;q-- >0;)T[A++]=V}}return E(T)},v=n.getUint16(i,!0),g=n.getUint16(i+2,!0),b=[o(i+4),o(i+8),o(i+12)],S=i+20+20*m,M=new Uint32Array(v),k=new Uint32Array(g);a(S,b[0]);{let L=[y(),y(),y()],O=y(),H=u(1),P=[16,16,16],I=0;for(let T=0;T<v;T++){I=I+w(O)&7;for(let A=0;A<(H?1:3);A++)P[A]=P[A]+w(L[P[A]<=9?0:P[A]<=21?1:2])&31;H&&(P[1]=P[2]=P[0]),M[T]=(P[0]<<3|P[1]<<11|P[2]<<19|(I<<5|I<<2|3)<<24)>>>0}}a(S+b[0],b[1]);{if(u(2))throw new Error("a shared palette");let L=u(1),O=L?null:y(),H=[0,0,0,0],P=[3,2,0,1];for(let I=0;I<g;I++){let T=0;for(let A=0;A<4;A++){let N=H[A]=L||!I?u(8):w(O)^H[A];for(let q=0;q<4;q++){let V=P[N>>2*q&3],j=4*q+A,U=j&7,oe=j>>3;T|=(V&1)<<8*(3-oe)+U|V>>1<<8*(1-oe)+U}}k[I]=T>>>0}}a(S+b[0]+b[1],b[2]);let h=y(),_=y(),z=y(),R=y(),D=u(13),B=[];for(let L=0;L<m;L++){let O=Math.max(1,s>>L),H=Math.max(1,c>>L),P=O+3>>2,I=H+3>>2,T=new Uint32Array(2*P*I),A=new Uint32Array(D),N=i+20+20*L,q=D>>1,V=0,j=0,U=0,oe=0,ne=0,ee=new Uint16Array(P),Q=new Uint8Array(P+1);a(o(80+24*L)+o(N+4),o(N+8));for(let le=0,ue=0;le<I;le++){let ae=0;for(let ve=0;ve<P;ve++){ve&1||(le&1?j=Q[ve]:(oe?(oe--,j=U):(j=w(h),j===256?(oe=x(4)+2,j=U):U=j),Q[ve]=j>>4));let Z=j&3,J=ee[ve];j>>=2,Z===1?ne=J:Z===2?ne=ae:Z===3&&(ne+=w(_),ne>=v&&(ne-=v)),ae=J,ee[ve]=ne;let G;if(V)V--,G=g;else if(G=w(z),G===g+D){let F=w(R);V=(F===63?x(7):F)+2,G=g}if(G>=g){let F=G-g;G=A[F],F&&(A[F]=A[F>>1],A[F>>1]=G)}else A[q++]=G,q===D&&(q=D>>1);T[ue++]=M[ne],T[ue++]=k[G]}}B.push({data:new Uint8Array(T.buffer),width:O,height:H})}return{width:s,height:c,levels:B,srgb:t[r+13]===1&&t[r+14]===2}}var Ts=class{#e=null;#t="";#o=[];#n=typeof Worker>"u";#r(t){return this.#n?new Promise(n=>n($1(t))):(this.#e||(this.#t=URL.createObjectURL(new Blob([`const etcOf=${$1.toString()};onmessage=({data})=>{try{const p=etcOf(data);postMessage(p,p.levels.map((l)=>l.data.buffer))}catch(e){postMessage({wrong:e.message})}}`],{type:"text/javascript"})),this.#e=new Worker(this.#t),this.#e.onmessage=({data:n})=>{let[o,r]=this.#o.shift();n.wrong?r(new Error(n.wrong)):o(n)},this.#e.onerror=n=>{for(let[,o]of this.#o.splice(0))o(new Error(n.message||"the pictures' worker stopped"))}),new Promise((n,o)=>{this.#o.push([n,o]),this.#e.postMessage(t,[t])}))}async _createTexture(t){let{width:n,height:o,levels:r,srgb:i}=await this.#r(t),s=new zc(r,n,o,hc,cr);return s.minFilter=r.length>1?lr:Jt,s.magFilter=Jt,s.generateMipmaps=!1,s.needsUpdate=!0,s.colorSpace=i?Lo:vc,s}load(t,n,o,r){fetch(t).then(i=>{if(!i.ok)throw new Error(t+" "+i.status);return i.arrayBuffer()}).then(i=>this._createTexture(i)).then(i=>n?.(i)).catch(i=>r?.(i))}dispose(){this.#e?.terminate(),this.#t&&URL.revokeObjectURL(this.#t),this.#e=null,this.#t="";for(let[,t]of this.#o.splice(0))t(new Error("let go"))}};var wn=.02,zr=9.8,K1=new X(.84,.24,.485).normalize(),H2=`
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
  }`,D2=`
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
  }`,X1=`
  float h3(vec3 p) { p = fract(p * .1031); p += dot(p, p.zyx + 31.32); return fract((p.x + p.y) * p.z); }
  float vn3(vec3 p) { vec3 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f);
    return mix(mix(mix(h3(i), h3(i + vec3(1, 0, 0)), f.x), mix(h3(i + vec3(0, 1, 0)), h3(i + vec3(1, 1, 0)), f.x), f.y),
               mix(mix(h3(i + vec3(0, 0, 1)), h3(i + vec3(1, 0, 1)), f.x), mix(h3(i + vec3(0, 1, 1)), h3(i + vec3(1, 1, 1)), f.x), f.y), f.z); }
  float fbm3(vec3 p) { return .55 * vn3(p) + .30 * vn3(p * 2.03 + 7.1) + .15 * vn3(p * 4.11 + 3.3); }`,Y1=11,B2=`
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
    float a = (id + .85 * h1(id)) * 6.2831853 / ${Y1.toFixed(1)}, big = h1(id + 20.), V = sqrt(19.6 * uH * mix(.22, 1.15, big * big)), lean = mix(.20, .52, h1(id + 40.)), T = .05 + .07 * h1(id + 60.), late = (1. - v) * min(uS, T), s = uS - late, k = 1. - .72 * late / T;
    vO = vec3(cos(a), 0., sin(a)); float out_ = lean * (.35 + 1.15 * v * v); vec3 go = (vO * out_ + vec3(-vO.z, 0., vO.x) * (h1(id + 80.) - .5) * .5 * v + vec3(0., 1., 0.)) * V * k; p = vO * uR1 * .8 + go * s - vec3(0., 4.9 * s * s, 0.);
    vec4 w = modelViewMatrix * vec4(p, 1.); vec3 run = mat3(modelViewMatrix) * (go - vec3(0., 9.8 * s, 0.) + vO * .001); vec2 n = normalize(vec2(run.y, -run.x) + 1e-5);
    float wide = (.016 + .020 * big) * mix(1., .16, pow(v, .55)) * (1. - .5 * smoothstep(.08, .40, uS)) * (1. + 1.3 * smoothstep(.84, .93, v)) * (1. - smoothstep(.93, 1., v)) * smoothstep(0., .03, uS), least = .8 * uPx * -w.z; vPix = min(1., wide / least); w.xy += n * position.x * max(wide, least);
    vC = vec4(position.x, v, id, p.y); gl_Position = projectionMatrix * w;
  }`,W2=`
  uniform float uS, uSeed; uniform vec3 uSun;
  varying vec4 vC; varying vec3 vO; varying float vPix;
  ${X1}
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
  }`;function P2(){let e=[],t=[],n=(r,i,s)=>{let c=e.length/3;for(let m=0;m<=i;m++)for(let p=0;p<=r;p++)e.push(p/r*2-1,m/i,s);for(let m=0;m<i;m++)for(let p=0;p<r;p++){let d=c+m*(r+1)+p;t.push(d,d+1,d+r+1,d+1,d+r+2,d+r+1)}};n(40,2,-1);for(let r=0;r<Y1;r++)n(2,14,r);let o=new je;return o.setAttribute("position",new mt(e,3)),o.setIndex(t),o}var N2=`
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
  }`,O2=`
  varying vec2 vQ; varying float vA;
  void main() {
    float d = length(vec2(vQ.x, vQ.y * .9));
    float a = (1. - smoothstep(.55, 1., d)) * vA * .9;
    if (a < .03) discard;
    gl_FragColor = vec4(mix(vec3(.20,.38,.48), vec3(.92,.84,.66), step(-.05, vQ.y + .5 * vQ.x)), a);
    #include <colorspace_fragment>
  }`,C2=`
  uniform float uAge, uOpacity, uDay; varying vec2 vUv;
  void main() { float d = length(vUv - .5) * 2.; float a = (1. - smoothstep(.2, 1., d)) * uOpacity * uDay * (1. - uAge) * min(1., uAge * 8.);
    if (a < .01) discard; gl_FragColor = vec4(.93, .95, .97, a);
    #include <colorspace_fragment>
  }`,F2=`
  varying vec3 vW; varying vec2 vQ;
  void main() { vQ = position.xz * 2.; vec4 w = modelMatrix * vec4(position, 1.); vW = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }`,I2=`
  uniform float uAge, uSeed, uOpacity; uniform vec3 uC;
  varying vec3 vW; varying vec2 vQ;
  ${X1}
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
  }`;function Q1({scene:e,camera:t,rand:n=Math.random}){let o=(G,F)=>G+(F-G)*n(),r=0,i=[0,1,2].map(()=>{let G={uPhase:{value:0},uAmp:{value:.05},uFlex:{value:0},uSun:{value:K1},uSea:{value:wn},uWet:{value:1}},F=new He(new je,new ot({uniforms:G,vertexShader:H2,fragmentShader:D2,side:Xe,fog:!1}));return F.visible=!1,F.frustumCulled=!1,e.add(F),{mesh:F,u:G,leap:null}}),s=i[0].mesh,c=!1;function m(G){for(let F of i)F.mesh.geometry=G;c=!0}let p=P2(),d={value:.001},l=Array.from({length:6},()=>{let G={uS:{value:0},uR0:{value:.1},uR1:{value:.3},uH:{value:.3},uSeed:{value:0},uSun:{value:K1},uPx:d},F=new He(p,new ot({uniforms:G,vertexShader:B2,fragmentShader:W2,transparent:!0,depthWrite:!1,side:Xe,fog:!1}));return F.visible=!1,F.frustumCulled=!1,e.add(F),{mesh:F,u:G,t0:-1e9,life:1}}),f=new os(.5,40).rotateX(-Math.PI/2),a=Array.from({length:6},()=>{let G={uAge:{value:0},uSeed:{value:0},uOpacity:{value:1},uC:{value:new X}},F=new He(f,new ot({uniforms:G,vertexShader:F2,fragmentShader:I2,transparent:!0,depthWrite:!1,fog:!1}));return F.visible=!1,F.frustumCulled=!1,F.renderOrder=-1,e.add(F),{mesh:F,u:G,t0:-1e9,life:1,r:.5}}),u=new ho(1,1),w={value:1},x=Array.from({length:8},()=>{let G={uAge:{value:0},uOpacity:{value:.2},uDay:w},F=new He(u,new ot({uniforms:G,vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }",fragmentShader:C2,transparent:!0,depthWrite:!1,fog:!1}));return F.visible=!1,F.frustumCulled=!1,e.add(F),{mesh:F,u:G,t0:-1e9,life:1.3,p:new X,size:.4}}),E=160,y=new je,v=new Float32Array(E*12),g=[];for(let G=0;G<E;G++){v.set([-1,-1,0,1,-1,0,1,1,0,-1,1,0],G*12);let F=G*4;g.push(F,F+1,F+2,F,F+2,F+3)}y.setAttribute("position",new be(v,3)),y.setIndex(g),y.userData.dynamic=!0;let b=new be(new Float32Array(E*12),3),S=new be(new Float32Array(E*12),3),M=new be(new Float32Array(E*4).fill(-1e9),1),k=new be(new Float32Array(E*4),1);y.setAttribute("aP0",b),y.setAttribute("aV0",S),y.setAttribute("aT0",M),y.setAttribute("aSize",k);let h={uT:{value:0},uPx:d,uSea:{value:wn}},_=new He(y,new ot({uniforms:h,vertexShader:N2,fragmentShader:O2,transparent:!0,depthWrite:!1,side:Xe,fog:!1}));_.frustumCulled=!1,_.visible=!1,e.add(_);let z=0,R=-1;function D(G,F,Y,fe=r){let pe=z;z=(z+1)%E;for(let ce=pe*4;ce<pe*4+4;ce++)b.setXYZ(ce,G.x,G.y,G.z),S.setXYZ(ce,F.x,F.y,F.z),M.setX(ce,fe),k.setX(ce,Y);b.needsUpdate=S.needsUpdate=M.needsUpdate=k.needsUpdate=!0,R=Math.max(R,fe+1.7)}let B=null,L=0,O=[-1e9,-1e9,-1e9,-1e9];function H(G){B=G}let P=G=>G.reduce((F,Y)=>r-Y.t0>Y.life?Y:r-F.t0>r-Y.t0?F:Y,G[0]),I=new X,T=new X;function A(G,F,Y,fe,pe=0){let ce=Y?1+.6*pe:.45,K=Y?.8:.5,te=P(l);te.t0=r,te.life=K,te.mesh.position.set(G,wn-.01,F),te.mesh.visible=!0,te.u.uR0.value=Y?.08:.04,te.u.uR1.value=Y?.15*ce:.08,te.u.uH.value=Y?o(.29,.38)*ce:o(.17,.24),te.u.uSeed.value=n();let se=P(a);se.t0=r+(Y?.13:.07),se.life=Y?3.2:2,se.r=Y?.55*ce:.3,se.mesh.position.set(G,wn+.004,F),se.u.uSeed.value=n(),se.u.uC.value.set(G,wn,F);let _e=Math.round(Y?o(22,34)*Math.min(ce,1.4):o(8,12)),we=te.u.uR1.value;for(let Re=0;Re<_e;Re++){let Te=o(0,Math.PI*2),Le=o(55,80)*Math.PI/180,Me=Y?o(1.5,3):o(1.1,2.2);I.set(G+Math.cos(Te)*we*.8,wn+o(.02,.12),F+Math.sin(Te)*we*.8),T.set(Math.cos(Te)*Math.cos(Le)*Me+fe.x*.15,Math.sin(Le)*Me,Math.sin(Te)*Math.cos(Le)*Me+fe.z*.15),D(I,T,o(.015,.03),r+(Y?.06:0)+o(0,.05))}if(Y){let Re=P(x);Re.t0=r,Re.life=o(.7,1),Re.size=o(.35,.5)*ce,Re.p.set(G,wn+o(.1,.2),F),Re.u.uOpacity.value=o(.03,.05)}if(B){let Re=L;L=(L+1)%4,B[Re].set(G,F,0,Y?1:.6),O[Re]=r}}let N=new xt,q=new xt,V=new ke,j=new X(0,1,0),U=new X(0,0,1),oe=new X,ne=new X,ee=new X;function Q(G,F,Y=o(0,Math.PI*2)){let fe=c&&i.find(Be=>!Be.leap);if(!fe)return!1;let pe=o(.5,.66),ce=o(.4,.75),K=.55*pe,te=ce+K,se=Math.sqrt(2*te/zr),_e=2*se,we=zr*se,Re=o(1.7,2.6),Te=Re/_e,Le=(we-Math.sqrt(we*we-2*zr*K))/zr,Me=n()<.55?o(.6,1):o(0,.3);return fe.leap={t0:r,L:pe,dur:_e,vy:we,vh:Te,dir:new X(Math.cos(Y),0,Math.sin(Y)),x0:G,z0:F,depth:K,tOut:Le,tIn:_e-Le,roll:(n()<.5?-1:1)*(.15+.75*Me),slap:Me,kick:n()<.5?-1:1,phase:o(0,6.28),crossed:0},fe.mesh.scale.setScalar(pe),fe.mesh.visible=!0,!0}let le=[];function ue(G){if(!c)return!1;let F=r,Y=o(0,Math.PI*2),fe=null;for(let pe of G){let ce=pe===fe;fe=pe,ce||(Y=o(0,Math.PI*2)),le.push({at:F,x:pe.x+(ce?o(-1.6,1.6):0),z:pe.z+(ce?o(-1.6,1.6):0),a:Y+o(-.5,.5)}),F+=ce?o(.25,1.1):o(.4,2.2)}return!0}function ae(G,F,Y){return Y.set(G.x0+G.dir.x*G.vh*F,wn-G.depth+G.vy*F-.5*zr*F*F,G.z0+G.dir.z*G.vh*F)}function ve(G,F){let Y=G.leap,fe=r-Y.t0,pe=G.u;if(fe>Y.dur+.25){G.leap=null,G.mesh.visible=!1;return}ae(Y,fe,G.mesh.position);let ce=Math.max(0,fe-.05);ne.set(Y.dir.x*Y.vh,Y.vy-zr*ce,Y.dir.z*Y.vh),V.lookAt(ne,oe,j),N.setFromRotationMatrix(V);let K=Math.min(1,Math.max(0,(fe-Y.tOut)/Math.max(Y.tIn-Y.tOut,.01)));N.multiply(q.setFromAxisAngle(U,Y.roll*(K*K*(3-2*K)))),G.mesh.quaternion.copy(N);let te=fe-Y.tOut,se=fe<Y.tOut?1:Math.exp(-Math.max(0,te)/.12);Y.phase+=F*(fe<Y.tOut?8:5)*6.2832,pe.uPhase.value=Y.phase,pe.uAmp.value=.1*se+.012,pe.uFlex.value=Y.kick*.5*(.15*Z(.55,.95,K)-.1*Math.exp(-Math.max(0,te)/.1)*(fe>Y.tOut?1:0)),te>0&&te<.22&&n()<Math.min(1,F*50)&&(G.mesh.localToWorld(ee.set(0,0,-.42)),D(ee,ne.clone().multiplyScalar(.5).add(T.set(o(-.4,.4),o(-.2,.5),o(-.4,.4))),o(.025,.045))),Y.crossed===0&&fe>=Y.tOut&&(Y.crossed=1,ae(Y,Y.tOut,I),A(I.x,I.z,!1,ne)),Y.crossed===1&&fe>=Y.tIn&&(Y.crossed=2,ae(Y,Y.tIn,I),A(I.x,I.z,!0,ne,Y.slap))}function Z(G,F,Y){let fe=Math.min(1,Math.max(0,(Y-G)/(F-G)));return fe*fe*(3-2*fe)}function J(G){r+=G;for(let F=le.length-1;F>=0;F--)if(r>=le[F].at){let Y=le.splice(F,1)[0];Q(Y.x,Y.z,Y.a)}for(let F of i)F.leap&&ve(F,G);for(let F of l){let Y=(r-F.t0)/F.life;F.mesh.visible=Y>=0&&Y<=1,F.mesh.visible&&(F.u.uS.value=r-F.t0)}for(let F of a){let Y=(r-F.t0)/F.life;F.mesh.visible=Y>=0&&Y<=1,F.mesh.visible&&(F.u.uAge.value=Y,F.mesh.scale.setScalar(2*F.r*(.45+.55*(1-Math.pow(1-Math.min(1,Y*3),2)))))}for(let F of x){let Y=(r-F.t0)/F.life;F.mesh.visible=Y>=0&&Y<=1,F.mesh.visible&&(F.u.uAge.value=Y,F.mesh.position.copy(F.p).y+=.12*Y*F.life,F.mesh.quaternion.copy(t.quaternion),F.mesh.scale.setScalar(F.size*(.7+.6*Y)))}if(_.visible=r<R,h.uT.value=r,_.visible&&(d.value=2*Math.tan(t.fov*Math.PI/360)/(globalThis.innerHeight||720)),B)for(let F=0;F<4;F++){let Y=r-O[F];Y>4.5?B[F].w=0:B[F].z=Y}}return{fish:s,fishes:i.map(G=>G.mesh),setBody:m,setRipples:H,setDay(G){w.value=G},start:Q,school:ue,update:J,splash:A,parts:{crowns:l,foams:a,mists:x,drops:_},get active(){return le.length>0||i.some(G=>G.leap)},get ready(){return c}}}var{sin:kr,cos:la,PI:Tr,min:Fn,max:In,hypot:q2,abs:eu}=Math,dl=2*Tr,G2=(e,t,n)=>e+(t-e)*n,U2=.4,V2=.02,$2=1.15,j2=new ke;var Nt=6,Rr=7,Z1=[.9,1.02,1.08,1.04,.92,.66],K2=.088,J1={full:[0,3,1,4,0,2,5,Nt,Nt,Nt,Nt,Nt,Rr,Rr],light:[0,3,1,4,2,Nt,Nt,Nt,Rr,Rr]},X2=[[0,.045],[.25,.25],[.5,.435],[.75,.58],[.91,.64],[.985,.61],[.99,.52],[.955,.4],[.915,.27],[.87,.135],[.815,.02],[.755,-.045],[.5,-.05],[.25,-.035],[0,-.03]],Y2=[[0,.02],[.25,.065],[.5,.065],[.67,.02],[.755,-.09],[.768,-.23],[.725,-.375],[.635,-.5],[.505,-.59],[.355,-.62],[.215,-.575],[.105,-.45],[.045,-.29],[0,-.11]],Q2=(e,t)=>{let n=e.length-1,o=Fn(n-1e-6,In(0,t*n)),r=Math.floor(o),i=o-r,s=c=>e[In(0,Fn(n,c))];return[0,1].map(c=>{let m=s(r-1)[c],p=s(r)[c],d=s(r+1)[c],l=s(r+2)[c];return .5*(2*p+(d-m)*i+(2*m-5*p+4*d-l)*i*i+(3*p-m-3*d+l)*i*i*i)})};function Z2(e,t,n){let o=Q2(t?Y2:X2,n),r=(c,m)=>In(0,1-eu(n-c)/m),i=In(0,Fn(1,(o[0]-.35)/.3)),s=1;return e===1&&(s+=t?.13*r(.5,.09):.1*r(.34,.07)-.05*r(.46,.12)),e>=2&&e<=4&&(s+=i*(t?.022*la(n*dl*11)+(e===2?0:.1*r(.5,.06)):.016*la(n*dl*14)+.055*r(.41,.05)-.045*r(.56,.1))),e===5&&(s-=t?.05:.03*r(.4,.2)),[o[0]*s,o[1]*s]}function J2(e){let t={pos:[],nor:[],part:[],ink:[],index:[]},n={pos:[],nor:[],part:[],ink:[],index:[]},o=(s,c,m,p,d)=>(s.pos.push(...c),s.nor.push(...m),s.part.push(...p),s.ink.push(...d),s.pos.length/3-1);e.forEach((s,c)=>{let m=c*7%10/10,p=(l,f)=>l.forEach(([a,u,w,x,E],y)=>{let v=l[In(0,y-1)],g=l[Fn(l.length-1,y+1)],b=-(g[1]-v[1])/(eu(g[0]-v[0])+1e-6);for(let S=0;S<f;S++){let M=S/f*dl,k=q2(1,b),h=o(t,[u*la(M),x+w*kr(M),a],[la(M)/k,kr(M)/k,b/k],[c,0,m,s],E);if(y){let _=h-f,z=h-S+(S+1)%f;t.index.push(_,z-f,h,z-f,z,h)}}}),d=(l,f,a)=>l.forEach((u,w)=>{let x=o(t,[u[0]-f,u[1],u[2]],[0,1,0],[c,0,m,s],a);o(t,[u[0]+f,u[1]+f,u[2]],[0,1,0],[c,0,m,s],a),w&&t.index.push(x-2,x-1,x,x-1,x+1,x)});if(s<6){let l=K2*Z1[s],f=[[.3,.28,.24],[.22,.2,.1],[.05,.036,.03],[.105,.042,.022],[.15,.075,.03],[.15,.165,.26]][s],a=f.map(w=>w*.42),u=Z1[s];p([[-.03,3e-4,3e-4,0,a],[-.0285,.0026,.0024,0,a],[-.024,.0033,.003,0,a],[-.0205,.0024,.0024,0,a],[-.016,.0044,.0044,4e-4,f],[-.008,.0054,.0052,6e-4,f],[-.001,.004,.004,0,f],[.004,.0032,.0031,0,a],[.014,.0036,.0034,-4e-4,a],[.026,.0026,.0025,-.0012,a],[.035,4e-4,4e-4,-.002,a]].map(([w,x,E,y,v])=>[w*u,x*u,E*u,y*u,v]),8);for(let w of[-1,1]){d([[w*.0014,.002,-.0275],[w*.007,.006,-.0385],[w*.012,.0085,-.048]].map(x=>x.map(E=>E*u)),42e-5*u,[.1,.075,.055]),d([[w*.0118,.0084,-.0476],[w*.013,.009,-.05]].map(x=>x.map(E=>E*u)),.0011*u,[.16,.1,.05]);for(let x of[-.016,-.009,-.003])d([[w*.003,-.003,x],[w*.009,-.004,x-.003],[w*.012,-.013,x-.001]].map(E=>E.map(y=>y*u)),4e-4*u,[.08,.06,.045])}for(let w of[-1,1])for(let x of[1,0]){let y=[.34,.72,1],v=x?5e-4:-.0085,g=o(t,[w*.0028*u,.0016,v*u],[0,1,0],[c,w*(1+x),0,s],[0,0,0]),b=y.map(S=>Array.from({length:27},(M,k)=>{let[h,_]=Z2(s,x,k/26).map(R=>R*S),z=.055*kr(Fn(1,h)*Tr)+(x?0:.01);return o(t,[w*(.0028*u+h*l),.0016+z*l,v*u-_*l],[-w*.16*la(Fn(1,h)*Tr),1,0],[c,w*(1+x),S,s],[h,_,k/26])}));for(let S=0;S<26;S++){t.index.push(g,b[0][S],b[0][S+1]);for(let M of[0,1])t.index.push(b[M][S],b[M+1][S],b[M][S+1],b[M][S+1],b[M+1][S],b[M+1][S+1])}}}else if(s===Nt){let l=[.016,.014,.013],f=[.62,.37,.03],a=[.72,.68,.58];p([[-.018,3e-4,3e-4,-.001,l],[-.0172,.0034,.0032,-.001,l],[-.0135,.0043,.0042,-6e-4,l],[-.0112,.004,.004,0,f],[-.0085,.0068,.0066,8e-4,f],[-.0062,.0077,.0075,.001,l],[-.001,.0076,.0074,8e-4,l],[.0015,.0066,.0064,4e-4,f],[.004,.008,.0076,2e-4,f],[.0058,.0085,.0081,0,l],[.011,.0084,.0079,-8e-4,l],[.0128,.0078,.0074,-.0012,a],[.0168,.0052,.005,-.0024,a],[.019,4e-4,4e-4,-.0032,a]],10);for(let u of[-1,1]){d([[u*.0012,.0016,-.0168],[u*.0036,.0052,-.0205],[u*.0052,.0034,-.0238]],45e-5,l),[-.008,-.004,.001].forEach((w,x)=>d([[u*.0045,-.004,w],[u*.0085,-.0075,w+.001+.002*x],[u*.0075,-.0125,w+.003+.003*x]],x===2?.0013:7e-4,x===2?[.42,.22,.02]:l));for(let w of[0,1])r(c,u,w,w?.0125:.0185,w?.0052:.0068,[u*.0052,.0062,w?-.001:-.004],s,.28)}}else{let l=[.1,.3,.06],f=[.02,.2,.52],a=[.012,.022,.03],u=[.03,.16,.12],w=[[-.033,4e-4,4e-4,0,u],[-.032,.0048,.0036,0,u],[-.0285,.0062,.0046,0,u],[-.025,.005,.004,0,u],[-.0238,.0022,.0022,0,a],[-.0215,.0046,.0048,2e-4,l],[-.014,.0062,.0068,8e-4,l],[-.007,.0052,.0056,4e-4,l],[-.003,.0034,.0034,0,a]];for(let x=0;x<=18;x++){let E=x/18;w.push([E*.078,G2(.0032,.0021,E**.6)*(1+.22*In(0,E-.8)*5),.0024,-.0016*kr(E*Tr*.9)-.004*E*E,x%2?f:x%4?[.016,.11,.3]:a])}w.push([.08,3e-4,3e-4,-.004,a]),p(w,8);for(let x of[-1,1]){d([[x*.001,-.004,.078],[x*.0026,-.0042,.0865]],9e-4,a);for(let E of[0,1])r(c,x,E,.064,E?.0185:.015,[x*.003,.0062,E?-.005:-.015],s,E?-.1:.1)}}});function r(s,c,m,p,d,l,f,a){let u=f===Nt?7:12,w=-1;for(let x=0;x<=u;x++){let E=x/u,y=d*(f===Nt?kr(Tr*(.08+.88*E))**.7:Fn(1,.22+3.2*E)**.7*(1-In(0,(E-.72)/.28)**2.2)**.5*(m?1-.25*E:.78+.22*E)),v=-a*p*E,g=[.38,-.62].map(b=>o(n,[l[0]+c*E*p,l[1]+.04*p*kr(E*Tr),l[2]+v-b*y],[0,1,0],[s,c*(1+m),E,f],[E*p,b*y,b>0?0:1]));w>=0&&n.index.push(w,w+1,g[0],w+1,g[1],g[0]),w=g[0]}}let i=s=>{let c=new je;for(let[m,p,d]of[["position",3,s.pos],["normal",3,s.nor],["part",4,s.part],["ink",3,s.ink]])c.setAttribute(m,new mt(d,p));return c.setIndex(s.index),c.boundingSphere=new po(new X,1e4),c};return{solid:i(t),clear:i(n)}}var ev=e=>`attribute vec4 part; attribute vec3 ink; uniform vec4 flyAt[${e}], flyHow[${e}]; uniform float flyClock, flyAll; varying vec4 vPart; varying vec3 vInk, vFace, vAt;
vec3 about(vec3 v, vec3 lean, float yaw) { float s = sin(lean.x), c = cos(lean.x); v = vec3(c * v.x - s * v.y, s * v.x + c * v.y, v.z); s = sin(lean.y); c = cos(lean.y); v = vec3(v.x, c * v.y - s * v.z, s * v.y + c * v.z); s = sin(yaw); c = cos(yaw); return vec3(c * v.x + s * v.z, v.y, c * v.z - s * v.x); }
void main() {
  int k = int(part.x + .5); vec4 a = flyAt[k], h = flyHow[k]; h.w *= flyAll; vec3 p = position, n = normal; vPart = part; vInk = ink;
  if (part.y != 0.) {
    float side = sign(part.y), hind = abs(part.y) - 1., up = h.z * (1. - .07 * hind), x = abs(p.x), root = .003, back = 0.;
    if (part.w > 5.5) { float bee = step(part.w, 6.5); up = mix(.10, .16 + mix(.34, .75, bee) * sin(flyClock * mix(47., 131., bee) + part.x * 2. + hind * mix(1.4, .4, bee)), h.z); back = bee * (1. - h.z) * 1.05; }
    float out_ = x - root, s = sin(back), c = cos(back), y0 = p.y, z = p.z; p.x = c * out_; p.z = z + s * out_; float t = sin(up), u = cos(up); x = p.x; p = vec3(side * (root + x * u - (y0 - .0016) * t), .0016 + x * t + (y0 - .0016) * u, p.z); x = abs(n.x) * sign(n.x * side); n = vec3(side * (x * u - n.y * t), x * t + n.y * u, n.z);
  }
  p = about(p * h.w, h.xyz, a.w) + a.xyz; vFace = about(n, h.xyz, a.w); vAt = p; vec4 e = viewMatrix * vec4(p, 1.); gl_Position = h.w < .01 ? vec4(2., 2., 2., 1.) : projectionMatrix * e;
}`,tu=`const vec3 SUN = vec3(.840, .242, .485);

vec3 daylight(vec3 n, float thin) { float d = dot(n, SUN), lit = max(smoothstep(-.02, .13, d), .74 * thin * smoothstep(.02, .20, -d)); return mix(vec3(.47, .52, .70), vec3(1.25, 1.12, .91), lit) * (.93 + .07 * n.y); }`,tv=`float wpSpot(vec2 q, vec2 at, vec2 r, float px) { float d = length((q - at) / r); return 1. - smoothstep(1. - px / r.x, 1. + px / r.x, d); }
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
}`,ov=`varying vec4 vPart; varying vec3 vInk, vFace, vAt; ${tu}
${tv}
void main() { vec3 n = normalize(vFace), look = normalize(cameraPosition - vAt), c; vec3 wide = fwidth(vInk); float thin = 0.;
  if (part_wing(vPart.y)) { float back = step(dot(n, look), 0.); c = wingPaint(vPart.w, vInk.xy, vPart.z, vInk.z, abs(vPart.y) - 1., back, max(wide.x, wide.y)); if (back > .5) n = -n; thin = vPart.w < 1.5 ? .85 : .40; }
  else { c = vInk; float nap = pow(1. - max(dot(n, look), 0.), 2.); c += (c * .8 + .012) * nap; if (vPart.w > 6.5) c += vec3(.05, .09, .10) * pow(max(dot(n, normalize(look + SUN)), 0.), 24.) * 4.; }
  gl_FragColor = vec4(c * daylight(n, thin), 1.);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`.replace("part_wing(vPart.y)","abs(vPart.y) > .5"),nv=`varying vec4 vPart; varying vec3 vInk, vFace, vAt; ${tu}
void main() { vec3 n = normalize(vFace), look = normalize(cameraPosition - vAt); if (dot(n, look) < 0.) n = -n; float px = max(fwidth(vInk.x), fwidth(vInk.y)), t = vPart.z, bee = step(vPart.w, 6.5), x = vInk.x, y = vInk.y, hold = 1. - smoothstep(.0006, .0016, px);
  float lead = 1. - smoothstep(.03, .07, vInk.z), trail = smoothstep(.96, .99, vInk.z), rib = 1. - smoothstep(.00022, .00045 + px, abs(y - .0012 - .10 * x * (1. - bee))), rib2 = 1. - smoothstep(.0002, .0004 + px, abs(y + .0022 + .06 * x)), cell = 0.; vec2 g = vec2(x / .0031 + .5 * mod(floor(y / .0023), 2.), y / .0023), f = abs(fract(g) - .5); cell = smoothstep(.40, .47, max(f.x, f.y)) * hold * (1. - bee);
  float vein = clamp(max(max(lead, trail * .5), max(max(rib, rib2) * .8, cell * .55)), 0., 1.), mark = (1. - bee) * step(.80, t) * step(t, .875) * step(vInk.z, .24); vec3 film = mix(vec3(.60, .66, .62), vec3(.78, .60, .28), (1. - bee) * (.35 + .4 * t)), c = mix(film, vec3(.045, .036, .028), max(vein, mark)); float shine = pow(max(dot(n, normalize(look + SUN)), 0.), 22.) + .25 * pow(1. - max(dot(n, look), 0.), 3.);
  float a = clamp(mix(.16, .17, bee) + vein * mix(.50, .22, bee) + mark * .7 + shine * .55, 0., .92); gl_FragColor = vec4(c * daylight(n, .8) + shine * vec3(.9, .85, .7), a);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`;function ou({scene:e,phone:t=!1}){let n=t?J1.light:J1.full,o=n.length,r=Array.from({length:o},()=>new tt),i=Array.from({length:o},()=>new tt),s={value:0},c={value:1},{solid:m,clear:p}=J2(n),d={flyAt:{value:r},flyHow:{value:i},flyClock:s,flyAll:c},l=(b,S,M)=>{let k=new He(b,new ot({uniforms:d,vertexShader:ev(o),fragmentShader:S,side:Xe,fog:!1,...M}));return k.frustumCulled=!1,k.visible=!1,k.matrixAutoUpdate=!1,e.add(k),k},f=l(m,ov,{}),a=l(p,nv,{transparent:!0,depthWrite:!1});f.name="insects",a.name="insect_wings",a.renderOrder=3;let u=b=>n.flatMap((S,M)=>(b==="butterfly"?S<6:S===b)?[M]:[]);function w(b,S,M,k,h,_,z,R,D=1){r[b].set(S,M,k,h),i[b].set(_,z,R,D)}let x=new ke,E=new Lt,y=new po,v=b=>(y.radius=U2,y.center.set(b.x,b.y,b.z),E.intersectsSphere(y)?!0:(y.center.y=2*V2-b.y,E.intersectsSphere(y)));function g(b){let S=!1,M=!1;if(c.value>0){b.updateWorldMatrix(!0,!1);let k=x.copy(b.projectionMatrix).elements;for(let h of[0,5,8,9])k[h]/=$2;E.setFromProjectionMatrix(x.multiply(j2.copy(b.matrixWorld).invert()));for(let h=0;h<o&&!(S&&M);h++)i[h].w>0&&!(S&&n[h]<Nt)&&v(r[h])&&(S=!0,M||=n[h]>=Nt)}f.visible=S,a.visible=M}return{mesh:f,wings:a,roll:n,of:u,pose:w,at:r,how:i,clock:s,all:c,held:!1,away:b=>{i[b].w=0},look:g,show(){let b=c.value>0;f.visible=b&&i.some(S=>S.w>0),a.visible=b&&n.some((S,M)=>S>=Nt&&i[M].w>0)}}}var{sin:to,cos:bn,PI:pl,min:rv,max:av,abs:hl,hypot:nu,sqrt:au}=Math,Lr=2*pl,sv=(e,t,n)=>e+(t-e)*n,Rs=[36,52],Ho=.02,vl=[{at:[-14.6,-14.2],r:1.5,pads:7},{at:[23.2,20.6],r:1.3,pads:5}],iv=[[10.75,15.08,2.5],[-8.9,-18.1,2.4]],lv=(e,t)=>{let n=e-it.centre[0],o=t-it.centre[1];return hl(n*it.axis[0]+o*it.axis[1])<5.5&&hl(o*it.axis[0]-n*it.axis[1])<2.4},ru=[-.72,-.17];function su(e){let t=5190,n=()=>(t=Math.imul(t,1664525)+1013904223>>>0)/4294967296,o=[];for(let r of vl){let i=[];for(let s=0;s<9e3&&i.length<r.pads;s++){let c=n()*Lr,m=r.r*au(n()),p=r.at[0]+bn(c)*m*1.25,d=r.at[1]+to(c)*m,l=n()*Lr,f=n(),a=e(p,d);if(a==null||a<ru[0]||a>ru[1]||iv.some(([w,x,E])=>nu(p-w,d-x)<E)||lv(p,d))continue;let u=.085+.085*f**1.3;i.some(w=>nu(w[0]-p,w[2]-d)<.98*(w[3]+u))||i.push([p,a,d,u,l,f])}o.push(...i)}return{pads:o}}function iu(e,{level:t,time:n},o=!1){let r=su(e).pads,i=[],s=[],c=[],m=[],p=o?16:22,d=(w,x,E)=>(i.push(...w),s.push(x[0],x[1]),c.push(...E),i.length/3-1);for(let[w,,x,E,y,v]of r){let g=v>.82?.02:.004,b=[0,.5,.86,1],S=i.length/3;b.forEach((M,k)=>{for(let h=0;h<=p;h++){let _=y+.2+(Lr-.4)*h/p,z=1+.03*to(_*5+v*30)+.02*to(_*9),R=E*M*(k?z:0),D=k?1:0;d([w+bn(_)*R*D,Ho+.007+g*M**4*(1+.5*to(_*3+v*9))+.0025*M*M*to(_*4+v*20),x+to(_)*R*D],[w,x],[v*.9,(_-y)/Lr,M])}});for(let M=0;M<b.length-1;M++)for(let k=0;k<p;k++){let h=S+M*(p+1)+k;M&&m.push(h,h+1,h+p+1),m.push(h+1,h+p+2,h+p+1)}}let l=r.filter((w,x)=>x%4===1&&w[5]<.8);l.forEach(([w,,x,E,y,v],g)=>{let b=y+3,S=w+bn(b)*E*1.05,M=x+to(b)*E*1.05,k=.07+.02*(v*7.3%1),h=g%4===3?.55:1;if([[5,1,.16,.024,1],[7,.94,.42,.021,2],[6,.74,.78,.017,2],[5,.5,1.12,.012,2]].forEach(([z,R,D,B,L],O)=>{for(let H=0;H<z;H++){let P=y+(H+O*.37)/z*Lr,I=k*R,T=sv(1.35,D,h),A=bn(P),N=to(P),q=i.length/3;for(let V=0;V<=3;V++)for(let j=-1;j<=1;j++){let U=V/3,oe=B/.024*.3*k*to(pl*rv(1,.12+U*.8))**.8*(V===3?.1:1)*j,ne=I*to(T)*U+I*.22*U*U-I*.16*(1-hl(j))*to(pl*U);d([S+A*(I*bn(T)*U+.006)-N*oe,Ho+.012+.004*O+ne,M+N*(I*bn(T)*U+.006)+A*oe],[w,x],[L+v*.9,j,U])}for(let V=0;V<3;V++)for(let j=0;j<2;j++){let U=q+V*3+j;m.push(U,U+1,U+3,U+1,U+4,U+3)}}}),h===1)for(let z=0;z<14;z++){let R=z*2.4,D=.004+.016*au(z/14),B=bn(R),L=to(R),O=Ho+.03+.014*(1-z/20),H=i.length/3;d([S+B*D*.5-L*.002,Ho+.018,M+L*D*.5+B*.002],[w,x],[3,0,0]),d([S+B*D*.5+L*.002,Ho+.018,M+L*D*.5-B*.002],[w,x],[3,0,0]),d([S+B*D*1.3,O,M+L*D*1.3],[w,x],[3,0,1]),m.push(H,H+1,H+2)}});let f=new je;f.setAttribute("position",new mt(i,3)),f.setAttribute("floats",new mt(s,2)),f.setAttribute("made",new mt(c,3)),f.setIndex(m),f.computeVertexNormals();{let w=f.attributes.normal;for(let x=0;x<w.count;x++)w.getY(x)<0&&w.setXYZ(x,-w.getX(x),-w.getY(x),-w.getZ(x))}let a=new so({side:Xe});a.name="water_lilies",a.customProgramCacheKey=()=>"water-lilies",a.onBeforeCompile=w=>{Object.assign(w.uniforms,{lilyLevel:t,lilyTime:n}),w.vertexShader=`attribute vec2 floats; attribute vec3 made; uniform float lilyLevel, lilyTime; varying vec3 vLily;
`+w.vertexShader.replace("#include <begin_vertex>",`vec3 transformed = position; vLily = made;
      { vec2 arm = position.xz - floats; float a = lilyTime * .62 + floats.x * 1.9 + floats.y * 1.3; transformed.y += lilyLevel - ${Ho.toFixed(3)} + .0016 * sin(a * 1.7) + dot(arm, vec2(sin(a), cos(a * .83))) * .018; transformed.xz += .012 * vec2(sin(a * .57), cos(a * .43)); transformed = mix(transformed, vec3(floats.x, ${(Ho-.05).toFixed(3)}, floats.y), smoothstep(${Rs[0].toFixed(1)}, ${Rs[1].toFixed(1)}, distance(cameraPosition.xz, floats))); }`),w.fragmentShader=`varying vec3 vLily;
`+w.fragmentShader.replace("#include <color_fragment>",cv)};let u=new He(f,a);return u.name="water_lilies",u.userData.pads=r.length,u.userData.flowers=l.length,f.computeBoundingSphere(),u}var ml={toward:[-.866,-.5],run:1.02};function lu(e,{level:t},n=!1){let o=n?9:14,r=[],i=[],s=[];for(let[d,,l,f,a]of su(e).pads){let u=av(.03,Ho-e(d,l)),w=u*ml.run;for(let[x,E,y,v,g,b]of[[-.012,-.008,1.02,1.2,0,.34],[ml.toward[0]*w,ml.toward[1]*w,.84,1.1+.35*u,u/1.33,.52*Math.exp(-u*.9)]]){let S=r.length/3,M=d+x,k=l+E,h=(_,z,R)=>{r.push(M+bn(z)*f*_,Ho+.0035,k+to(z)*f*_),i.push(g,R)};h(0,0,b);for(let[_,z]of[[y*.82,b],[y*v,0]])for(let R=0;R<o;R++)h(_,a+R/o*Lr,z);for(let _=0;_<o;_++){let z=S+1+_,R=S+1+(_+1)%o;s.push(S,R,z,z,R,z+o,R,R+o,z+o)}}}let c=new je;c.setAttribute("position",new mt(r,3)),c.setAttribute("shade",new mt(i,2)),c.setIndex(s),c.computeBoundingSphere();let m=new ot({uniforms:{lilyLevel:t},transparent:!0,depthWrite:!1,fog:!1,side:Xe,vertexShader:`attribute vec2 shade; uniform float lilyLevel; varying float vShade; void main() { vec3 p = position; p.y += lilyLevel - ${Ho.toFixed(3)}; float far = distance(cameraPosition.xz, p.xz); vShade = shade.y * (1. - smoothstep(${(Rs[0]*.7).toFixed(1)}, ${Rs[0].toFixed(1)}, far)); p.xz += (cameraPosition.xz - p.xz) * shade.x / (shade.x + max(.05, cameraPosition.y - p.y)); gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.); }`,fragmentShader:`varying float vShade; void main() { gl_FragColor = vec4(.010, .034, .040, vShade);
      #include <colorspace_fragment>
    }`}),p=new He(c,m);return p.name="lily_shade",p.renderOrder=2,p}var cv=`
{ float kind = floor(vLily.x + .0001), id = (vLily.x - kind) / .9; vec3 c;
  if (kind < .5) { float k = vLily.z, a = vLily.y * 6.28318, foot = fwidth(vLily.z), near = 1. - smoothstep(.05, .20, foot); float vein = abs(fract(vLily.y * 17. + .5) - .5) * 2.; vein = smoothstep(.16 + .10 * k, .02, vein) * smoothstep(.05, .3, k); float web = smoothstep(.30, .0, abs(fract(k * 7. + .25 * sin(a * 17.)) - .5)) * .3 * smoothstep(.2, .6, k);
    c = mix(vec3(.062, .170, .040), vec3(.185, .330, .070), fract(id * 7.31)); c = mix(c, vec3(.340, .390, .090), .55 * step(.86, fract(id * 13.7))); c *= .84 + .22 * k + .10 * sin(a * 3. + id * 20.); c = mix(c, c * 1.55 + .015, vein * .62 * near + web * near * .4); c = mix(c, vec3(.300, .110, .045), .70 * smoothstep(.90, 1., k + .03 * sin(a * 6. + id * 40.))); c = mix(c, vec3(.330, .245, .070), .6 * smoothstep(.55, .9, sin(a * 2. + id * 31.) * sin(k * 5. + id * 17.)));
    if (!gl_FrontFacing) c = mix(c, vec3(.260, .090, .060), .0); }
  else if (kind < 1.5) { c = mix(vec3(.360, .420, .190), vec3(.880, .760, .700), smoothstep(.05, .7, vLily.z)); }
  else if (kind < 2.5) { c = mix(vec3(.860, .610, .520), vec3(.960, .930, .850), smoothstep(.0, .55, vLily.z)); c *= .93 + .07 * sin(vLily.y * 14.) * (1. - smoothstep(.1, .4, fwidth(vLily.y))); c *= mix(.72, 1.06, smoothstep(.0, .5, vLily.z)); }
  else c = mix(vec3(.760, .370, .030), vec3(.980, .720, .110), vLily.z);
  diffuseColor.rgb = c; }
`;var ca=.02,Ar={c:new X(31.3,11.5,-3.2),r:3.4,y0:8.5,y1:14.5};function cu(e){let t=e>>>0;return()=>{t=t+1831565813>>>0;let n=t;return n=Math.imul(n^n>>>15,n|1),n^=n+Math.imul(n^n>>>7,n|61),((n^n>>>14)>>>0)/4294967296}}var Mt=(e,t,n)=>{let o=Math.min(1,Math.max(0,(n-e)/(t-e)));return o*o*(3-2*o)};function fv(e,t={},{side:n=Xe,blending:o=sc}={}){return new ot({uniforms:{uColor:{value:new jt},uColor2:{value:new jt},uAlpha:{value:1},uT:{value:0},...t},vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`uniform vec3 uColor, uColor2; uniform float uAlpha, uT; varying vec2 vUv;
      void main(){ vec2 p = vUv; float aa = fwidth(p.x) + fwidth(p.y); vec4 o = vec4(0.); ${e}
        o.a *= uAlpha; if (o.a < 0.02) discard; gl_FragColor = o;
        #include <colorspace_fragment>
      }`,transparent:!0,depthWrite:!1,side:n,blending:o,fog:!1})}function fu({scene:e,camera:t,groundY:n,still:o=!1,lightTier:r=!1,wind:i=null,seed:s=Math.random()*1e9|0}){let c=cu(s),m=(W,C)=>W+(C-W)*c(),p=0,d=new X,l=new X;function f(W,C,$=.7){t.getWorldDirection(d),d.y=0,d.lengthSq()<1e-6&&d.set(0,0,-1),d.normalize();let ie=Math.atan2(d.x,d.z)+(c()-.5)*$,me=m(W,C);return new X(t.position.x+Math.sin(ie)*me,0,t.position.z+Math.cos(ie)*me)}let a=ou({scene:e,phone:r}),u=a.of("butterfly").map(W=>({id:W,ph:c()*10,pos:new X,vel:new X,goal:null,rest:0,h:.85,yaw:c()*6.28,perch:null,sat:0,stay:0,open:1,shown:!1,beat:c()*6.28,pace:[26,21,23,21,25,31][a.roll[W]],lift:0,nod:0,bank:0,up:0,glide:0,calm:m(1,4),kick:0,next:0,sink:0})),w={x:0,z:0,c:0};function x(W,C){let $=i?.();return w.c=$?vf(W,C,$.x,$.y,$.z):0,w.x=$?$.x*(.08+.42*w.c):0,w.z=$?$.y*(.08+.42*w.c):0,w}function E(W,C,$){let ie=a.roll[W.id],me=ie===1||ie>1&&ie<5;W.calm-=C,me&&W.calm<0&&$<.6&&(W.glide=m(.3,.8),W.calm=m(1.6,5)+W.glide),W.glide=Math.max(0,W.glide-C),W.glide||(W.beat+=C*W.pace*(.82+.45*$+.1*Math.sin(p*1.3+W.ph)));let ye=Math.sin(W.beat+.55*Math.sin(W.beat)),Ae=W.glide>0,Fe=Ae?.34+.05*Math.sin(p*9+W.ph)+.1*w.c:.6+.7*ye;return W.open+=(Fe-W.open)*(Ae?Math.min(1,C*14):Math.min(1,C*60)),W.sink+=((Ae?1:0)-W.sink)*Math.min(1,C*5),W.lift=Ae?0:-.013*Math.sin(W.beat+.55*Math.sin(W.beat)-.5),W.nod=Ae?-.05:.09*Math.cos(W.beat),ye}let y=[],v={x0:-14,x1:38,z0:-20,z1:18},g=()=>!1;function b(W,C,$){for(let ie=0;ie<30;ie++){let me=W?new X(W.x+m(-$,$),0,W.z+m(-$,$)):new X(m(v.x0,v.x1),0,m(v.z0,v.z1));if(!(W&&Math.hypot(me.x-W.x,me.z-W.z)<C)&&n(me.x,me.z)>.25&&!g(me.x,me.z))return me}return null}let S=!1,M=!1,k=m(15,35);function h(W){let C=u[0],$=W?new X(W.x,0,W.z):b(f(5,8,.3),0,1.5);return $?(C.pos.set($.x,n($.x,$.z)+C.h,$.z),C.goal=b($,1,3),M=!0,!0):!1}let _=(W,C)=>(W[0]-C[0])**2+(W[1]-C[1])**2+(W[2]-C[2])**2;function z(W,C){let $=C?[C]:y.filter(ie=>ie[3]>1&&(ie[0]-W.pos.x)**2+(ie[2]-W.pos.z)**2<49&&!u.some(me=>me!==W&&me.perch&&_(me.perch,ie)<.06));return $.length?(W.perch=C||$[Math.floor(c()*$.length)],W.sat=0,W.stay=m(9,26),!0):!1}let R=[0,1,0],D={lean:0,pitch:0};function B([W,C,$],ie){let me=Math.cos(ie),ye=Math.sin(ie);return D.lean=-Math.asin(Math.max(-1,Math.min(1,me*W-ye*$))),D.pitch=Math.atan2(ye*W+me*$,C),D}function L(W,C,$,ie){let me=W.perch,ye=me[4]?.n||R,Ae=me[0]+.013*ye[0],Fe=me[1]+.013*ye[1],ut=me[2]+.013*ye[2],_t=l.set(Ae-W.pos.x,0,ut-W.pos.z),st=_t.length(),dt=0,Zt=0,mo=0;if(x(W.pos.x,W.pos.z),W.sat){W.sat+=C,W.pos.lerp(l.set(Ae,Fe,ut),Math.min(1,C*5)),mo=1,W.sat>W.shift&&(W.turn=W.yaw+m(-1.1,1.1),W.shift=W.sat+m(2.5,7)),O(W,W.turn??W.yaw,C*1.6);let It=.16+1.3*Mt(-.1,.75,Math.sin($*.55)+.35*Math.sin($*1.9))*(1-.75*Mt(.55,.95,w.c));W.open+=(It-W.open)*Math.min(1,C*3.2),(W.sat>W.stay||t.position.distanceToSquared(W.pos)<.12)&&(W.perch=null,W.rest=0,W.goal=b(W.pos,2,6)||b()||W.goal,W.vel.set(0,0,.6),W.lift=W.nod=0,W.beat=1.2,W.up=.9)}else{let It=Math.min(1.1,.22+st*.9),Zr=Math.atan2(_t.z,_t.x)+Math.min(1,st)*(.8*Math.sin($*.9)+.5*Math.sin($*2.3));W.vel.lerp(l.set(Math.cos(Zr)*It,0,Math.sin(Zr)*It),Math.min(1,C*4)),st<.25?(W.pos.x+=(Ae-W.pos.x)*Math.min(1,C*3.5),W.pos.z+=(ut-W.pos.z)*Math.min(1,C*3.5)):(W.pos.addScaledVector(W.vel,C),W.pos.x+=.5*w.x*C,W.pos.z+=.5*w.z*C);let Xa=Fe+Math.min(.7,st*.6)+.06*Math.sin($*3.1)*Math.min(1,st);W.pos.y+=(Xa-W.pos.y)*Math.min(1,C*3),W.vel.lengthSq()>1e-4&&st>.12&&O(W,Math.atan2(-W.vel.x,-W.vel.z),C*7),W.glide=0,W.calm=Math.max(W.calm,.5),E(W,C,.5);let Dn=Math.min(1,st*6);dt=W.lift*Dn,Zt=W.nod*Dn+.22*(1-Dn),mo=1-Mt(.02,.25,st+Math.abs(Fe-W.pos.y)),st<.02&&Math.abs(Fe-W.pos.y)<.02&&(W.sat=.001,W.turn=W.yaw,W.shift=m(2,5))}let Go=Mt(.12,0,Math.hypot(Ae-W.pos.x,ut-W.pos.z)+Math.abs(Fe-W.pos.y)),Hn=B(ye,W.yaw);a.sit?.(W.id,W.perch&&me[4]?.root?me[4]:null,mo),a.pose(W.id,W.pos.x,W.pos.y+dt,W.pos.z,W.yaw,Go*Hn.lean+.03*Math.sin($*1.3),Go*Hn.pitch+(1-Go)*(.1+Zt),W.open,ie)}let O=(W,C,$)=>{W.yaw+=Math.atan2(Math.sin(C-W.yaw),Math.cos(C-W.yaw))*Math.min(1,$)},H=a.of(Nt).map(W=>({id:W,from:null,to:null,t0:0,fly:1,hold:1,ph:c()*9,yaw:0})),P=14,I=4,T=W=>_([t.position.x,t.position.y,t.position.z],W),A=()=>y[Math.floor(c()*y.length)];function N(W){let C=W.to||A(),$=null;if(!W.to||T(C)>P*P)for(let ie=0;ie<40;ie++){let me=A(),ye=T(me);if(ye>I*I&&ye<P*P){C=me;break}}for(let ie=0;ie<60;ie++){let me=A(),ye=_(me,C);ye>.004&&ye<9&&!H.some(Ae=>Ae.to===me)&&(!$||ye<_($,C)&&c()<.85)&&($=me)}W.from=C,W.to=$||C,W.t0=p,W.fly=.7+Math.sqrt(_(W.from,W.to))/.85,W.hold=m(1.2,5)}function q(W){if(!y.length||o&&!V){for(let C of H)a.away(C.id);return}for(let C of H){let $=C.to&&p-C.t0>C.fly&&(t.position.x-C.to[0])**2+(t.position.y-C.to[1])**2+(t.position.z-C.to[2])**2<.16;(!C.to||$||p-C.t0>C.fly+C.hold)&&N(C);let ie=C.from,me=C.to,ye=Math.min(1,(p-C.t0)/C.fly),Ae=Mt(0,.86,ye),Fe=Mt(0,.22,ye)*(1-Mt(.8,1,ye)),ut=p*1.7+C.ph,_t=me[0]-ie[0],st=me[2]-ie[2],dt=ye>=1,Zt=Math.max(0,p-C.t0-C.fly),mo=ie[4]?.n||R,Go=me[4]?.n||R;!dt&&ye>.04&&ye<.8&&_t*_t+st*st>1e-4&&O(C,Math.atan2(-_t,-st)+.35*Math.sin(ut*2.1),W*7);let Hn=dt?1.1*Math.sin(Zt*.9+C.ph)*Mt(0,1.2,Zt):0,It=dt?1:Mt(.86,1,ye),Zr=B(dt||It?Go:mo,C.yaw+Hn),Xa=dt?1:Math.max(It,1-Mt(0,.1,ye)),Dn=[0,1,2].map(Ki=>mo[Ki]+(Go[Ki]-mo[Ki])*Ae),ji=.0115+.1*Fe;x(C.to[0],C.to[2]);let oc=Fe*.05,m2=ie[0]+_t*Ae+Dn[0]*ji+oc*Math.sin(ut*3.1)+Fe*.1*w.x*w.c,p2=ie[1]+(me[1]-ie[1])*Ae+Dn[1]*ji+Fe*(.03+.035*Math.sin(ut*2.3)),h2=ie[2]+st*Ae+Dn[2]*ji+oc*Math.cos(ut*2.7)+Fe*.1*w.z*w.c,nc=ye<.5?ie:me;a.sit?.(C.id,nc[4]?.root?nc[4]:null,ye<.5?1-Mt(0,.22,ye):Mt(.75,1,ye)),a.pose(C.id,m2,p2,h2,C.yaw+Hn,Xa*Zr.lean+Fe*.16*Math.sin(ut*3.1+.8),Xa*Zr.pitch+(dt?.2+.1*Math.sin(Zt*5.2)*Mt(-.2,.5,Math.sin(Zt*1.3)):-.12*Fe),dt?Mt(.22,0,Zt):1)}}let V=!1,j=new X;function U(W){if(S||(S=!0,u.forEach(C=>{let $=b();$&&(C.pos.set($.x,n($.x,$.z)+.85,$.z),C.goal=b($,2,8))})),o&&!M){u.forEach(C=>a.away(C.id));return}if(!o&&p>=k){let C=u[Math.floor(c()*u.length)],$=b(f(4,9,.5),0,1.5);$&&(C.goal=$),k=p+m(30,70)}u.forEach((C,$)=>{if(!C.goal)return;let ie=p+C.ph,me=C.perch,ye=!o||C===u[0]||C.stay>1e5?1:0;if(me){L(C,W,ie,ye);return}x(C.pos.x,C.pos.z),a.sit?.(C.id,null);let Ae=l.set(C.goal.x-C.pos.x,0,C.goal.z-C.pos.z),Fe=Ae.length();if(Fe<.6&&(C.rest+=W,C.rest>m(.5,3))){if(y.length&&c()<.3&&z(C))return;C.goal=c()<.75?b(C.pos,2,7)||C.goal:b()||C.goal,C.rest=0}(C.next-=W)<0&&(C.next=m(.25,1.3),C.kick=m(-1,1),C.up=m(-.1,.28));let ut=Math.atan2(Ae.z,Ae.x)+.8*Math.sin(ie*.9)+.5*Math.sin(ie*2.3+$)+C.kick,_t=(Fe<.6?.35:1.1)*(.75+.35*Math.sin(ie*3.1));if(C.vel.lerp(j.set(Math.cos(ut)*_t+w.x,0,Math.sin(ut)*_t+w.z),Math.min(1,W*3.6)),g(C.pos.x,C.pos.z)){let It=b();It&&(C.pos.set(It.x,n(It.x,It.z)+C.h,It.z),C.goal=b(It,2,8)||It)}else g(C.pos.x+C.vel.x*W,C.pos.z+C.vel.z*W)?(C.vel.multiplyScalar(-.6),C.goal=b(C.pos,2,7)||b()||C.goal):C.pos.addScaledVector(C.vel,W);g(C.goal.x,C.goal.z)&&(C.goal=b(C.pos,2,7)||b()||C.goal);let st=n(C.pos.x,C.pos.z);!(st>.1)&&C.goal&&(C.goal=b(C.pos,0,4)||b());let Zt=Math.max(st,.02)+C.h+.26*Math.sin(ie*.8+$)+(C.up||0)-.22*C.sink,mo=Zt-C.pos.y;E(C,W,Mt(-.15,.45,mo)),C.pos.y+=mo*Math.min(1,W*(C.glide?1.6:3.4));let Go=C.yaw;C.vel.lengthSq()>.001&&O(C,Math.atan2(-(C.vel.x-w.x),-(C.vel.z-w.z)),W*9);let Hn=Math.max(-.6,Math.min(.6,Math.atan2(Math.sin(C.yaw-Go),Math.cos(C.yaw-Go))/Math.max(W,.004)*.16));C.bank=(C.bank||0)+(Hn-(C.bank||0))*Math.min(1,W*7),a.pose(C.id,C.pos.x,C.pos.y+C.lift,C.pos.z,C.yaw,C.bank+.06*Math.sin(ie*1.7),.12+C.nod+.25*Math.max(-.4,Math.min(.6,mo)),C.open,ye)})}let oe=a.of(Rr).map(W=>({id:W,pos:new X,yaw:0,from:new X,to:new X,t0:0,hold:0})),ne=null,ee=m(8,18);function Q(){t.getWorldDirection(d);let W=vl.filter(({at:[C,$]})=>{let ie=C-t.position.x,me=$-t.position.z,ye=Math.hypot(ie,me);return ye>2&&ye<24&&(ie*d.x+me*d.z)/ye>.3});if(W.length){let{at:[C,$]}=W[Math.floor(c()*W.length)];return new X(C,ca,$)}for(let C=0;C<24;C++){let $=f(3,16,1.1),ie=n($.x,$.z);if(ie>-.25&&ie<.18)return $.y=Math.max(ie,ca),$}return null}function le(W){let C=W||Q();if(!C)return!1;let $=c()<.6?1:2;return ne={t0:p,dur:m(26,48),c:C,n:$},oe.forEach((ie,me)=>{let ye=m(0,6.283);ie.to.set(C.x+m(-1,1),C.y+m(.9,1.4),C.z+m(-1,1)),ie.from.set(ie.to.x+7*Math.cos(ye),ie.to.y+1.2,ie.to.z+7*Math.sin(ye)),ie.t0=p,ie.dur=1.3,ie.hold=m(.6,2),ie.pos.copy(ie.from),ie.yaw=Math.atan2(ie.from.x-ie.to.x,ie.from.z-ie.to.z),ie.look=0,me>=$&&a.away(ie.id)}),!0}let ue=0;function ae(){let W=Math.min(.1,Math.max(0,p-ue));if(ue=p,!ne){!o&&p>=ee&&!le()&&(ee=p+10);return}let C=p-ne.t0;if(C>ne.dur){ne=null,oe.forEach($=>a.away($.id)),ee=p+m(14,40);return}oe.forEach(($,ie)=>{if(ie>=ne.n)return;let me=(p-$.t0)/$.dur;if(me>=1&&p-$.t0>$.dur+$.hold){$.from.copy($.pos);let dt=ne.c;$.to.set(dt.x+m(-2.2,2.2),0,dt.z+m(-2.2,2.2)),$.to.y=Math.max(n($.to.x,$.to.z),ca)+m(.85,1.5),C>ne.dur-2&&($.to.y+=6),$.t0=p,$.dur=.24+.1*$.to.distanceTo($.from),$.hold=c()<.3?m(.12,.4):m(.7,2.6),$.look=m(-1.1,1.1)}let ye=1-Math.pow(1-Math.min(1,me),2.4),Ae=Mt(1,1.6,me);$.pos.lerpVectors($.from,$.to,ye),x($.pos.x,$.pos.z);let Fe=p*(1.3+.23*ie)+ie*2.1;$.pos.x+=Ae*(.1*w.x+.05*Math.sin(Fe)),$.pos.z+=Ae*(.1*w.z+.05*Math.sin(Fe*.81+1)),$.pos.y+=Ae*(.035*Math.sin(Fe*1.37)+.008*Math.sin(p*11+ie));let ut=$.to.x-$.from.x,_t=$.to.z-$.from.z;if(ut*ut+_t*_t>1e-6){let dt=Math.atan2(-ut,-_t)+(me>1.35?$.look:0);$.yaw+=Math.atan2(Math.sin(dt-$.yaw),Math.cos(dt-$.yaw))*(1-Math.exp(-W*(me>1?5:14)))}let st=me>0&&me<1.2?Math.sin(me/1.2*6.283):0;a.pose($.id,$.pos.x,$.pos.y,$.pos.z,$.yaw,.12*Math.sin(p*2.1+ie)*Ae,-.3*st,1,Math.max(0,Math.min(1,C/.25,(ne.dur-C)/.8)))})}let ve=Q1({scene:e,camera:t,rand:c}),Z=m(4,7),J=new Lt,G=new ke,F=new X(10,ca+.4,0),Y=(W,C)=>{let $=n(W,C);return $===0||$<-.2},fe=[0,1,2,3,4,5,6,7].map(W=>[7*Math.cos(W*Math.PI/4),7*Math.sin(W*Math.PI/4)]),pe=[10.75,15.08],ce=W=>Y(W.x,W.z)&&Math.hypot(W.x-pe[0],W.z-pe[1])>20&&fe.every(([C,$])=>n(W.x+C,W.z+$)<.05),K=W=>[0,1,2,3,4,5,6,7].some(C=>{let $=C*Math.PI/4;return[11,16,21].some(ie=>n(W.x+Math.cos($)*ie,W.z+Math.sin($)*ie)>.05)});function te(){for(let W=0;W<80;W++){let C=new X(m(-40,62),ca+.4,m(-38,48)),$=C.distanceTo(t.position);if(J.containsPoint(C)&&$>8&&$<F.distanceTo(t.position)+4&&ce(C)&&K(C))return C}for(let W=0;W<24;W++){let C=f(12,40,.8);if(ce(C))return C}return null}function se(W){t.updateMatrixWorld(),G.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),J.setFromProjectionMatrix(G);let C=W||te();if(!C)return!1;let $=c()<.35?1:c()<.55?2:3,ie=[C];for(let me=1;me<$;me++)ie.push(c()<.45?ie[me-1]:te()||ie[me-1]);return ve.school(ie)}let _e=!1;function we(W){if(_e=W,W)for(let C of[...ve.fishes,...Object.values(ve.parts).flat().map($=>$.mesh)])C&&(C.visible=!1)}function Re(W){_e||(ve.update(W),!ve.active&&!o&&p>=Z&&(Z=p+(se()?m(12,22):2)))}let Te=`
    vec2 q = (p - .5) * 2.; float saw = abs(fract(q.y * 7. + abs(q.x) * 1.5) - .5), rib = q.x - .10 * sin(q.y * 2.2), lit = step(0., rib);
    float d = abs(rib) / (.60 * (1. - q.y * q.y) * (1. - .25 * q.y) + .07 * saw + .001), stem = step(q.y, -.80) * (1. - smoothstep(.03, .03 + 2. * aa, abs(rib)));
    o.a = max((1. - smoothstep(1. - aa * 4., 1. + aa * 4., d)) * step(-.90, q.y), stem);
    float fine = 1. - smoothstep(.02, .10, aa), vein = max(1. - smoothstep(.02, .06, abs(rib)), .5 * (1. - smoothstep(.03, .10, abs(fract(q.y * 3.5 - abs(rib) * 1.6) - .5)))) * fine;
    float dry = step(1.15, d + .55 * sin(q.y * 9. + rib * 5.) * .5 + .4 * q.y);
    o.rgb = uColor * mix(vec3(.62, .66, .74), vec3(1.22, 1.16, .98), lit); o.rgb = mix(o.rgb, o.rgb * vec3(1.25, .72, .45), .8 * dry); o.rgb = mix(o.rgb, uColor * 1.5, .55 * vein);`,Le=Array.from({length:5},()=>{let W=fv(Te),C=new He(new ho(.13,.21),W);return C.visible=!1,e.add(C),{l:C,m:W,st:null}}),Me=m(60,180);function Be(W){let C=Le.find(ye=>!ye.st);if(!C)return;let $=m(0,Math.PI*2),ie=Ar.r*Math.sqrt(c()),me=W||new X(Ar.c.x+Math.cos($)*ie,m(Ar.y0,Ar.y1),Ar.c.z+Math.sin($)*ie);C.st={t0:p,p0:me.clone(),fall:m(.55,.85),sway:m(.25,.5),per:m(1.3,2.2),ph:m(0,6),a:m(0,6.283),turn:m(-1.1,1.1),tilt:m(.7,1.15),drift:new ze(m(-.1,.12),m(-.12,.12)),gone:new ze,landed:-1,lie:new xt},C.m.uniforms.uColor.value.set(c()<.6?"#7d9a3c":c()<.5?"#b7a640":"#a7863a"),C.l.visible=!0,C.l.position.copy(me)}let lt=0,Qe=new X,at=new X(0,1,0),ko=new xt,Ft=new xt().setFromAxisAngle(new X(1,0,0),-Math.PI/2);function Qt(){let W=Math.min(.1,Math.max(0,p-lt));lt=p,!o&&p>=Me&&(t.position.distanceTo(Ar.c)<70&&Be(),Me=p+m(120,300)),Le.forEach(C=>{let $=C.st;if(!$)return;let ie=p-$.t0;if($.landed<0){let me=$.p0.y-$.fall*ie;x(C.l.position.x,C.l.position.z),$.gone.x+=($.drift.x+1.5*w.x)*W,$.gone.y+=($.drift.y+1.5*w.z)*W;let ye=ie*6.283/$.per+$.ph,Ae=Math.sin(ye),Fe=Mt(0,.8,ie),ut=Math.cos($.a+.25*ie*$.turn),_t=Math.sin($.a+.25*ie*$.turn),st=$.p0.x+$.gone.x+$.sway*Fe*Ae*ut,dt=$.p0.z+$.gone.y+$.sway*Fe*Ae*_t,Zt=n(st,dt)+.03;me+=.45*$.sway*Fe*Ae*Ae,C.l.position.set(st,Math.max(me,Zt),dt),C.l.quaternion.setFromAxisAngle(Qe.set(-_t,0,ut),$.tilt*Fe*(Ae+.18*Math.sin(ye*2.7))).multiply(ko.setFromAxisAngle(at,$.ph+$.turn*ie+.5*Ae)).multiply(Ft),me<=Zt&&($.landed=p,$.lie.setFromAxisAngle(Qe,m(-.25,.25)).multiply(ko).multiply(Ft))}else{let me=(p-$.landed)/6;C.l.quaternion.slerp($.lie,1-Math.exp(-W*9)),C.m.uniforms.uAlpha.value=1-Mt(.5,1,me),me>1&&(C.st=null,C.l.visible=!1,C.m.uniforms.uAlpha.value=1)}})}let Rt=null,rr=null,Io=null,To=!1,qo=!1,Ro=!1,ar=m(6,12),un={get flying(){return To},get gulls(){return Rt},others:!1,day(W){Rt?.day(W)},lit(W){un.by=W,Rt?.lit(W)},by:null},qa=()=>{rr||=pt(()=>import("./island-gulls-TBEMP24P.js"),"the gulls").then(({createIslandGulls:W})=>{Rt=W({scene:e,camera:t,phone:r,rand:c,...Io}),Rt.lit(un.by)}).catch(W=>console.warn("the gulls did not load; none fly",W))};function sr(){if(!(!Io||o&&!Ro)){if(!Rt){(qo||p>ar-4)&&qa();return}!To&&Rt.ready&&(qo||p>=ar&&!_e&&!un.others)&&(qo=!1,To=!0,Rt.start(p)),!Rt.update(p,un.others)&&To&&(To=!1,ar=p+m(25,50))}}for(let W of[a.mesh,a.wings])W.userData.soon=!0;function Ga(W){ve.setRipples(W)}let dn=null,Ua=null,Qr=!1;function Ge(){let W=t.position,C=(!o||Qr)&&!_e&&W.x>0&&W.x<42&&W.y<9&&Math.abs(W.z)<21;C&&mn(),dn?.update(p,C)}function mn(){return Ua||=pt(()=>import("./seeds-QENTNPKU.js"),"the seeds").then(({createSeeds:W,SEEDS:C})=>{let $=cu(361),ie=[];for(let me=0;me<C[r?"light":"full"];me++){let ye=12+17*$(),Ae=15*$()-8,Fe=n(ye,Ae);Fe>.2&&ie.push(ye,Fe+.22,Ae)}return ie.length?(dn=W(ie,{wind:i,all:a.all}),dn.points.visible=!1,e.add(dn.points),dn.points):null}).catch(W=>(console.warn("no seeds fly",W),null))}function Va(W){a.held||(a.clock.value=p%512,U(W),q(W),ae(),a.show())}function $a(W){o||(p+=W),Ge(),Va(W),Re(o?0:W),Qt(),sr()}function ja(W,C){W==="seeds"?(Qr=!0,Ge()):W==="butterflies"?h(C&&new X(...C)):W==="bees"?V=!0:W==="settle"?u.forEach(($,ie)=>{let me=y.filter(Ae=>Ae[3]>1);C&&me.sort((Ae,Fe)=>_(Ae,C)-_(Fe,C));let ye=me.at((ie*5+3)%11);ye&&(M=!0,$.goal=new X(ye[0],ye[1],ye[2]),$.pos.set(ye[0],ye[1]+.012,ye[2]),$.yaw=ie*2.1,z($,ye),$.sat=.001,$.stay=1e6,$.pos.y=ye[1])}):W==="dragonflies"?le(C&&new X(...C)):W==="fish"?se(C&&new X(...C)):W==="leaf"?Be(C&&new X(...C)):W==="flock"?(qo=Ro=!0,sr()):W==="gull"&&(Ro=!0,qa(),Rt?.visit.now(p))}function Ka(W){p+=W,Ge(),Va(W),Re(W),Qt(),sr()}return{update:$a,show:ja,step:Ka,sow:mn,setRipples:Ga,setQuiet:we,overPost(W){Io=W},setKeepOut(W){g=W},setPerches(W){y=W},insects:a,get t(){return p},leap:ve,parts:{flies:u,darters:oe,bees:H,fish:ve.fish,leaves:Le,flock:un}}}var uu=`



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
`;function Ls(e,t){let[n,o]=t.transition,r=Math.max(0,Math.min(1,(e-n)/(o-n)));return e*(1-t.reduction*r*r*(3-2*r))}function uv(e,t,n){let o=n.originalGround,r=Math.max(0,Math.min(o.N-1,(e-o.x0)/o.cw-.5)),i=Math.max(0,Math.min(o.N-1,(t-o.z0)/o.ch-.5)),s=Math.min(o.N-2,Math.floor(r)),c=Math.min(o.N-2,Math.floor(i)),m=r-s,p=i-c,d=o.h[c*o.N+s],l=o.h[c*o.N+s+1],f=o.h[(c+1)*o.N+s],a=o.h[(c+1)*o.N+s+1];return(d+(l-d)*m)*(1-p)+(f+(a-f)*m)*p}function du(e,t,n){if(e.userData.terrainProfile===n.version){console.info("terrain: baked profile "+n.version);return}e.updateMatrixWorld(!0);for(let[i,s]of Object.entries(n.offsets)){let c=e.getObjectByName(i);if(!c)throw Error("Missing grounded landmark: "+i);let m=new t.Vector3(0,s,0);if(c.parent){let p=c.parent.matrixWorld.clone().invert();m.applyMatrix3(new t.Matrix3().setFromMatrix4(p))}c.position.add(m)}e.updateMatrixWorld(!0);let o=e.getObjectByName("WEB_island");if(!o)throw Error("Missing island");let r=new t.Vector3;o.traverse(i=>{if(!i.isMesh)return;let s=i.material.name==="WEB_island_mat",c=i.matrixWorld.clone().invert(),m=i.geometry.attributes.position;for(let p=0;p<m.count;p++){if(r.fromBufferAttribute(m,p).applyMatrix4(i.matrixWorld),s)r.y=Ls(r.y,n);else{let d=uv(r.x,r.z,n);r.y+=Ls(d,n)-d}r.applyMatrix4(c),m.setXYZ(p,r.x,r.y,r.z)}m.needsUpdate=!0,s&&i.geometry.computeVertexNormals(),i.geometry.computeBoundingBox(),i.geometry.computeBoundingSphere()}),e.userData.terrainProfile=n.version}var xl={full:-.015,phone:-.05},dv=[[.1,10.1,.62],[1.2,9.05,.6],[1.75,10.3,.56],[-.8,9.15,.56],[.85,8,.56]],mu=`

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
  ${dv.map(([e,t,n])=>`{ vec2 q=(at-vec2(${e.toFixed(2)},${t.toFixed(2)}))/${n.toFixed(2)}; q=vec2(.82*q.x-.57*q.y,1.5*(.57*q.x+.82*q.y)); best=min(best,dot(q,q)); }`).join(`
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
`,pu=`
vec3 crownTone(vec3 belly,float lit){

  vec3 c=mix(mix(vec3(.0050,.0135,.0095),belly,smoothstep(-.90,-.66,lit)),mix(vec3(.050,.106,.043),vec3(.096,.116,.026),smoothstep(-.24,-.10,lit)),smoothstep(-.38,-.24,lit));
  c=mix(c,vec3(.268,.290,.044),smoothstep(-.02,.12,lit));
  return mix(c,vec3(.455,.440,.060),smoothstep(.38,.52,lit));
}
`;var fa=e=>{let t=String(+e.toFixed(4));return t.includes(".")?t:t+"."},ua={from:.1,leaves:.78,light:.7,first:.18};var Mg=[[-.37,.78,.5],[-1.12,.98,.48],[-.72,.78,.44]].map(([e,t,n])=>[Math.cos(t)*Math.cos(e),Math.sin(t),Math.cos(t)*Math.sin(e),n]),hu=`float inUnder(){ float hem=8.1-cameraPosition.y; return smoothstep(.10,.21,hem/length(vec3(cameraPosition.x-30.2,hem,cameraPosition.z+3.))); }
`,vu=hu+`
float leafUnder(vec3 at){
  float steep=smoothstep(${fa(ua.from)},${fa(ua.leaves)},normalize(at-cameraPosition).y)*inUnder();
  return 1.-.24*steep*(1.-smoothstep(7.5,8.9,at.y));
}
`,xu=`float crownThrough(float thin,float shell,float clump,float sky,float stroke,float r2){ return clamp(.50*thin+.34*shell+.26*clump+.14*sky+.80*(stroke-.5)+.07*(r2-.5)-.02,0.,1.); }
`,gu=hu+`
vec3 crownUnder(vec3 col,float value,float up,float through_,float r1,float r2){
  float in_=inUnder(), steep=smoothstep(${fa(ua.from)},${fa(ua.light)},up)*in_;
  vec3 lit=mix(vec3(.0085,.0260,.0165),mix(vec3(.040,.104,.040),vec3(.092,.126,.022),smoothstep(.36,.42,through_)),smoothstep(.22,.30,through_)); lit=mix(lit,vec3(.262,.318,.046),smoothstep(.46,.60,through_))*(.90+.20*r1);
  col=mix(col,max(col,lit),mix(${fa(ua.first)}*in_,1.,steep)*(1.-smoothstep(.30,.70,value)));
  return mix(col,vec3(.285,.360,.052)*(.86+.28*r2),.88*steep*smoothstep(.42,.80,value));
}
`;var yu=`varying vec4 vLeafShade, vLeafThrough, vLeafOwn, vLeafLie;
`,mv=`uniform vec3 uCanopyC[6]; uniform vec3 uCanopyR[6]; uniform vec3 uCanopyRight; uniform vec3 uCanopyDepth;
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
`,pv=(e,t)=>`{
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
`,hv=e=>`{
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
`;function wu(e,{volume:t,sun:n,live:o,points:r,read:i,asked:s}){Object.assign(e.uniforms,{uLeafDusk:Pt,uLeafGold:rs,uOilSun:n,uOilLive:o,uCanopyC:t.centers,uCanopyR:t.radii,uCanopyRight:t.right,uCanopyDepth:t.depth}),e.vertexShader=(r?`#define SHADE_AT_POINTS
`:"")+`uniform vec3 uOilSun; uniform float uOilLive; uniform sampler2D uGardenBrush;
`+yu+mv+mu+vu+xu+(r?s:"")+e.vertexShader.replace("1.06 * uLeafScale *",()=>"1.06 * uLeafScale * leafUnder(_leaf_pivot) *").replace("#include <project_vertex>",()=>pv(r?xl.phone:xl.full,r)+`
#include <project_vertex>`),e.fragmentShader=`uniform float uLeafDusk, uLeafGold;
`+(r?"":i)+yu+pu+gu+e.fragmentShader.replace("#include <opaque_fragment>",()=>hv(r)+`
#include <opaque_fragment>`)}var Gt=512,vv={oak:{ground:"92,79,70",tones:["52,42,36","72,60,52","92,79,70","116,101,89","134,117,103","106,95,92","120,95,72"],knots:[[104,98,15],[432,268,12],[72,384,10]],cracks:[[330,44,300],[390,118,190],[250,168,250],[110,282,240],[330,414,260]]},timber:{ground:"165,140,101",tones:["138,117,83","153,130,93","165,140,101","173,147,107","157,136,99","180,153,112","146,127,92"],knots:[],cracks:[],worn:46,bare:["212,168,121","198,156,112","224,184,138","118,96,68"]}},xv=[[150,150,330,7,15,.3],[560,90,250,2,4.5,.42],[1700,40,170,.6,1.5,.55]],bu=e=>e-Gt*Math.round(e/Gt);function gv(e,t){let{ground:n,tones:o,knots:r,cracks:i,worn:s=0,bare:c}=vv[t],m=756,p=()=>(m=Math.imul(m,1664525)+1013904223>>>0)/4294967296,d=(a,u)=>a+(u-a)*p(),l=(a,u)=>{let w=u;for(let[x,E,y]of r){let v=bu(a-x)/(y*3.4),g=bu(u-E);w+=Math.sign(g||1)*y*1.05*Math.exp(-v*v)*Math.exp(-Math.abs(g)/(y*1.7))}return w},f=(a,u,w)=>{for(let x of[-Gt,0,Gt])for(let E of[-Gt,0,Gt])if(!(a.every(([y,v])=>y+x<-20||v+E<-20)||a.every(([y])=>y+x>Gt+20)||a.every(([,y])=>y+E>Gt+20))){e.beginPath(),a.forEach(([y,v],g)=>e.lineTo(y+x,v+E-u(g)/2));for(let y=a.length-1;y>=0;y--)e.lineTo(a[y][0]+x,a[y][1]+E+u(y)/2*w);e.fill()}};e.fillStyle=`rgb(${n})`,e.fillRect(0,0,Gt,Gt);for(let[a,u,w,x,E,y]of xv)for(let v=0;v<a;v++){let g=p()*Gt,b=p()*Gt,S=d(u,w),M=d(x,E),k=(p()-.5)*5,h=9;e.fillStyle=`rgba(${o[Math.floor(p()*o.length)]},${(y*d(.55,1)).toFixed(2)})`,f(Array.from({length:h+1},(_,z)=>{let R=g+(z/h-.5)*S;return[R,l(R,b+k*(z/h-.5))]}),_=>M*Math.sin(Math.PI*(.06+.88*_/h))**.6,1)}for(let a=0;a<s;a++){let u=p()*Gt,w=p()*Gt,x=d(40,120),E=d(3,14);for(let y=0;y<26;y++){let v=p()+p()-1,g=p()+p()-1,b=d(10,62)*(1-.5*Math.abs(g)),S=d(.5,1.7),M=u+v*x,k=w+g*E;e.fillStyle=`rgba(${c[Math.floor(p()*c.length)]},${d(.35,.8).toFixed(2)})`,f(Array.from({length:6},(h,_)=>[M+(_/5-.5)*b,k+(p()-.5)*.7]),h=>S*Math.sin(Math.PI*(.08+.84*h/5)),1)}}for(let[a,u,w]of r)for(let x=5;x>0;x--)e.fillStyle=x>1?"rgba(52,41,35,.26)":"rgba(38,30,26,.6)",e.beginPath(),e.ellipse(a+x*.4,u,w*x*.22,w*x*.135,.06,0,7),e.fill();e.fillStyle="rgba(34,27,24,.86)";for(let[a,u,w]of i){let x=0,E=26,y=Array.from({length:E+1},(g,b)=>{let S=a+(b/E-.5)*w;return p()<.34&&(x+=(p()-.5)*3.4),[S,l(S,u+x+(b/E-.5)*9)]}),v=y.map((g,b)=>Math.max(.35,Math.sin(Math.PI*b/E)*d(.8,2.5)));f(y,g=>v[g],1)}}var gl={};function Su(e){if(gl[e])return gl[e];let t=document.createElement("canvas");t.width=t.height=Gt,gv(t.getContext("2d"),e);let n=gl[e]=new kc(t);return n.name="painted "+e,n.wrapS=n.wrapT=uc,n.colorSpace=Lo,n}var yl={_broot:0,_bmeta:3,_sroot:6,_smeta:9,_leaf_pivot:12,_leaf_axis:15,_leaf_seed:18},wl=new Map,bl=(e,t)=>!!(e.attributes[t]||e.userData.treeRows&&t in yl);function _u(e,t){let n=e.attributes[t],o=e.userData.treeRows;if(n)return n;if(!o||!(t in yl))return null;let r=yl[t],{rows:i,ids:s}=o,c=(m,p)=>i[s.getX(m)*20+r+p];return{count:s.count,getX:m=>c(m,0),getY:m=>c(m,1),getZ:m=>c(m,2)}}function Eu(e,t,n){if(wl.get(t)?.rows!==n){let r=Math.ceil(n.length/4/1024),i=new Float32Array(1024*r*4);i.set(n);let s=new hn(i,1024,r,fr,mc);s.magFilter=s.minFilter=ir,s.needsUpdate=!0,wl.set(t,{rows:n,uniforms:{uTreeTab:{value:s},uTreeTabW:{value:1024}}})}e.userData.treeTable=t,e.userData.treeRows={rows:n,ids:e.attributes._tree_id}}var Sl=e=>e.userData.treeRows?wl.get(e.userData.treeTable).uniforms:null;var _l=[0,2,3,0,3,4,0,4,1,0,6,5,0,7,6,0,1,7],yv=[0,3,4,0,4,1,0,7,6,0,1,7],wv=[0,3,1,0,1,6],bv=.72,Hr=[_l,yv,wv],Yo=_l.length,Mu=Yo/3;function zu(e,t){let n=0,o=e.length*Mu;for(;n<o;){let r=n+o>>1;e[r/Mu|0]>t?o=r:n=r+1}return n*3}function ku(e,t,n){let o=e.index.array,r=o.length/Yo;if(!r||r>65536||!Number.isInteger(r))return null;let i=new Uint32Array(r),s=new Float32Array(r);for(let u=0;u<r;u++){let w=u*Yo,x=o[w];for(let y=1;y<Yo;y++)if(o[w+y]!==x+_l[y])return null;let E=Math.min(4095,Math.max(0,t(x)*4096|0));i[u]=E<<16|u}i.sort();for(let u=0;u<r;u++)s[u]=t(o[(i[u]&65535)*Yo]);let c=zu(s,n),m=c/Yo,p=[],d=0,l=Math.ceil(m*bv),f=u=>u===2?l:m;Hr.forEach((u,w)=>{p.push(d),d+=f(w)*u.length});let a=new o.constructor(d);for(let u=0;u<m;u++){let w=o[(i[u]&65535)*Yo];Hr.forEach((x,E)=>{if(u<f(E))for(let y=0;y<x.length;y++)a[p[E]+u*x.length+y]=w+x[y]})}return e.setIndex(new e.index.constructor(a,1)),{split:c,seeds:s,at:p,lasts:l}}function El(e,{split:t,seeds:n,at:o,lasts:r},i,s,c){let m=zu(n,i)/Yo,p=c?2:Math.min(2,Math.floor(s)),d=Hr[p].length,l=p<2&&m*Yo===t?Math.floor(m*(s-p)):0;p===2?e.setDrawRange(o[2],Math.min(m,r)*d):e.setDrawRange(o[p]+l*d,(m-l)*d+(l?Math.min(l,p===1?r:l)*Hr[p+1].length:0))}var{sin:qn,cos:Hs,min:Ds,max:Dr,abs:kl,hypot:Bs,PI:Tu,exp:Sv,log:Cg,floor:Ru,round:da}=Math,Ws=(e,t=0,n=1)=>Ds(n,Dr(t,e)),Qo=(e,t,n)=>e+(t-e)*n,Ml=1/2048,zl=[[7,9],[6,8],[6,8]],Lu=[.165,.285],_v=e=>()=>{e=e+1831565813|0;let t=Math.imul(e^e>>>15,1|e);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296},pa=(e,t)=>[e[1]*t[2]-e[2]*t[1],e[2]*t[0]-e[0]*t[2],e[0]*t[1]-e[1]*t[0]],ha=(e,t)=>e[0]*t[0]+e[1]*t[1]+e[2]*t[2],Ut=e=>{let t=Bs(e[0],e[1],e[2])||1;return[e[0]/t,e[1]/t,e[2]/t]};function Hu(e,t){let n=new DataView(t).getUint32(0,!0),o=JSON.parse(new TextDecoder().decode(new Uint8Array(t,4,n))),r=new Uint8Array(o.points*8),i=new Uint8Array(o.chains*8);e.decodeVertexBuffer(r,o.points,8,new Uint8Array(t,4+n,o.a)),e.decodeVertexBuffer(i,o.chains,8,new Uint8Array(t,4+n+o.a,o.b));let s=new Int16Array(r.buffer),c=new Uint16Array(i.buffer),m=[],p=0;for(let d=0;d<o.chains;d++){let l=[];for(let f=0;f<c[d*4];f++,p++)l.push([s[p*4]*Ml+$o[0]+1.5,s[p*4+1]*Ml+$o[1]+9,s[p*4+2]*Ml+$o[2],.001*Sv(s[p*4+3]/4096)]);m.push({P:l,row:c[d*4+1],leafy:c[d*4+2]>0,hand:c[d*4+2]-1,lobe:c[d*4+3]})}return{lobes:o.lobes,rows:o.rows,chains:m}}var As=Ut([.84,.242,.485]);function Ev(e,t,n,o,r){let i=_v(o*7919+17),s=e.P,c=s.length,m=s[c-1],p=a=>{let u=Ds(a*(c-1),c-1.001),w=Ru(u);return[0,1,2].map(x=>Qo(s[w][x],s[w+1][x],u-w))},d=i()<.5?1:-1,l=Ut([(m[0]-t[0])/t[3]**2,(m[1]-t[1])/t[4]**2,(m[2]-t[2])/t[5]**2]),f=Qo(.82,1.18,i());for(let a=0;a<3;a++){let u=a>0,w=zl[a][0]+Ru(i()*(zl[a][1]-zl[a][0]+1)),x=u?Qo(.16,.44,i())+.3*(a-1):.3,E=p(x),y=u?E:p(.7),v=u?m:p(1),g=Ut([0,1,2].map(B=>(y[B]-n[B])/n[3])),b=Ut([0,1,2].map(B=>g[B]*.7+l[B]*.7)),S=Ut([0,1,2].map(B=>b[B]+As[B]*.22+(B===1?.42:0)+(i()-.5)*.5)),M=Ut([0,1,2].map(B=>v[B]-E[B])),k=[0,1,2].map(B=>M[B]*(u?.35:1)+b[B]*.25+(B===1?-.42:0)+(B===0?.16:0)),_=(B=>{let L=ha(B,S);return Ut(B.map((O,H)=>O-S[H]*L))})(k),z=pa(S,_),R=u?Ut(_.map((B,L)=>B*.55+z[L]*d*(a===1?.85:-.85))):_,D=pa(S,R);for(let B=0;B<w;B++){let L=B===w-1,O=B/(w-1),H=L?0:B%2?1:-1,P=u?(O-.5)*2.1:H*Qo(1.02,.52,O),I=u?E.map((oe,ne)=>oe+R[ne]*.035*i()):p(Qo(x,1,O)),T=(i()-.5)*.75,A=Hs(P+(i()-.5)*.26),N=qn(P+(i()-.5)*.26),q=Ut([0,1,2].map(oe=>R[oe]*A+D[oe]*N+S[oe]*(.04+.1*i())+(oe===1?-.16:0))),V=[0,1,2].map(oe=>S[oe]-D[oe]*(H*.12+T)+(i()-.5)*.22),j=ha(V,q),U=Ut(V.map((oe,ne)=>oe-q[ne]*j));r({at:I,axis:q,normal:U,long:Qo(Lu[0],Lu[1],i())*f*(L?1.15:1-.16*kl(O-.45)),wide:Qo(.28,.37,i()),seed:i(),bend:Qo(.15,.6,i()),fold:Qo(.06,.26,i()),out:b,mid:y})}}}var Au=Ut([As[0],As[1]+.75,As[2]]),Mv=(e,t)=>{let n=9;for(let o of t)n=Ds(n,Bs((e[0]-o[0])/o[3],(e[1]-o[1])/o[4],(e[2]-o[2])/o[5]));return Ws((.9-n)/.34)},zv=(e,t,n)=>{let o=[(e[0]-t[0])/t[3],(e[1]-t[1])/t[4],(e[2]-t[2])/t[5]],r=n?[0,1,2].map(i=>(e[i]-n[i])/n[3]):[0,0,0];return Ws(ha(o,Au)*.85+ha(r,Au)*.72,-1,1)},kv=Ut([-.7,.7,-.1]),Tv=(e,t)=>Ws(ha([0,1,2].map(n=>(e[n]-t[n])/t[n+3]),kv),-1,1),Rv=(e,t)=>da((t*.5+.5)*255)*4+e,ma={along:[0,1,.12,.4,.74,.12,.4,.74,.04,.25,.58,.88,.04,.25,.58,.88],across:[0,0,-.62,-1,-.64,.62,1,.64,-.36,-.9,-.9,-.36,.36,.9,.9,.36]};function Lv(e,t){let n=[];for(let o of e)if(o.leafy){let r=n[o.hand]||={s:[0,0,0],n:0,tips:[],lobe:t[o.lobe]},i=o.P.at(-1);for(let s=0;s<3;s++)r.s[s]+=i[s];r.n++,r.tips.push(i)}return n.map(o=>{let r=o.s.map(m=>m/o.n),i=o.lobe,s=Ut([0,1,2].map(m=>(r[m]-i[m])/i[m+3]**2)),c=.3;for(let m of o.tips)c=Dr(c,Bs(m[0]-r[0],m[1]-r[1],m[2]-r[2]));return[...r.map((m,p)=>m-s[p]*.22*c-(p===1?.06:0)),c+.06]})}function Av({chains:e,lobes:t,rows:n},o=1){let r=[],i=Lv(e,t);e.forEach((w,x)=>{w.leafy&&Ev(w,t[w.lobe],i[w.hand],x,E=>{E.seed<=o&&r.push({...E,row:w.row,lobe:t[w.lobe],hand:i[w.hand]})})});let s=r.length,c=Hr[0],m=ma.along.length,p=new Float32Array(s*m*3),d=new Int8Array(s*m*4),l=new Uint16Array(s*m*2),f=new Uint16Array(s*m),a=new Uint32Array(s*c.length),u=new Float32Array((n.length+s)*20);return n.forEach((w,x)=>u.set(w,x*20)),r.forEach((w,x)=>{let{at:E,axis:y,normal:v,long:g,wide:b,bend:S,fold:M}=w,k=pa(y,v),h=n.length+x,_=h*20,z=Mv(w.mid,t);u.set(n[w.row],_),u.set(E,_+12),u.set(y,_+15),u[_+18]=w.seed,u[_+19]=Rv(Dr(-1,zv(w.mid,w.lobe,w.hand)-.95*z),Dr(-1,Tv(w.mid,w.lobe)-.55*z));for(let R=0;R<m;R++){let D=x*m+R,B=ma.along[R],L=ma.across[R],O=S*B,H=Hs(O),P=qn(O),I=g*b*kl(L),T=Math.sign(L);for(let A=0;A<3;A++)p[D*3+A]=E[A]+g*B*(y[A]*H-v[A]*P*.55)+k[A]*T*I*Hs(M)+v[A]*I*qn(M),d[D*4+A]=da(Ws((v[A]*H+y[A]*P)*.94-k[A]*T*qn(M),-1,1)*127);l[D*2]=da((L*.5+.5)*65535),l[D*2+1]=da(B*65535),f[D]=h}for(let R=0;R<c.length;R++)a[x*c.length+R]=x*m+c[R]}),{n:s,position:p,normal:d,uv:l,id:f,index:a,table:u}}function Hv({chains:e},t=!1){let n=[],o=[],r=[],i=[],s=[],c=[],m=[],p=[],d=0;for(let l of e){let f=l.P[0][3],a=t?f>.1?9:f>.045?6:f>.016?4:3:f>.1?14:f>.045?9:f>.016?6:3,u=t&&l.leafy?[l.P[0],l.P.at(-1)]:l.P,w=u.length,x=null,E=0;for(let y=0;y<w;y++){let v=u[Dr(0,y-1)],g=u[Ds(w-1,y+1)],b=Ut([g[0]-v[0],g[1]-v[1],g[2]-v[2]]);x||(x=kl(b[1])<.9?[0,1,0]:[1,0,0]);let S=Ut(pa(b,x)),M=pa(S,b);x=M,y&&(E+=Bs(u[y][0]-u[y-1][0],u[y][1]-u[y-1][1],u[y][2]-u[y-1][2]));for(let k=0;k<=a;k++){let h=k/a*2*Tu,_=Hs(h),z=qn(h),R=u[y][3]*(f>.045?1+.07*qn(3*h+E*1.7)+.05*qn(5*h-E*2.3):1);for(let D=0;D<3;D++){let B=S[D]*_+M[D]*z;n.push(u[y][D]+B*R),o.push(da(B*127))}o.push(0),r.push(k/a*2*Tu*Dr(.05,f)*.97,E*.16),i.push(l.row),s.push(u[y][3]),c.push(36+_*f,9.6+E*1.05+l.row*1.3,z*f)}if(y)for(let k=0;k<a;k++){let h=d+(y-1)*(a+1)+k,_=h+a+1,z=[h,h+1,_,_,h+1,_+1];m.push(...z),f>.02&&p.push(...z)}}d+=w*(a+1)}return{position:Float32Array.from(n),normal:Int8Array.from(o),uv:Float32Array.from(r),id:Uint16Array.from(i),girth:Float32Array.from(s),grain:Float32Array.from(c),near:Uint32Array.from(m),far:Uint32Array.from(p)}}function Du(e,{keep:t,phone:n}){let o=Av(e,t),r=Hv(e,n),i=new je,s=new je,c=(m,p,d,l,f=!1)=>m.setAttribute(p,new be(d,l,f));c(i,"position",r.position,3),c(i,"normal",r.normal,4,!0),c(i,"uv",r.uv,2),c(i,"_tree_id",r.id,1),c(i,"_girth",r.girth,1),c(i,"color",Uint8Array.from({length:r.girth.length*4},(m,p)=>p%4===3?255:bf[p%4]*255*Sf(r.position[(p>>2)*3+1])),4,!0),c(i,"_grain",r.grain,3),i.setIndex(new be(r.near,1)),c(s,"position",o.position,3),c(s,"normal",o.normal,4,!0),c(s,"uv",o.uv,2,!0),c(s,"_tree_id",o.id,1),s.setIndex(new be(o.index,1));for(let m of[i,s])Eu(m,"crown",o.table),m.computeBoundingBox(),m.computeBoundingSphere();return{wood:i,leaf:s,far:new be(r.far,1),box:new Ke(new X(...$o)).union(i.boundingBox).union(s.boundingBox),leaves:o.n}}var Bu=[2,0,8,3,2,9,4,3,10,1,4,11,0,5,12,5,6,13,6,7,14,7,1,15],Wu=4.5,Pu=2600;function Dv(e,t,n,o){let r=e.length/3,i=[],s=new Uint32Array(33),c=n,m=p=>{let d=e[p*3]-t.x,l=e[p*3+1]-t.y,f=e[p*3+2]-t.z;return d*d+l*l+f*f};for(let p=0;p<r;p++){let d=Math.sqrt(m(p))/n;d<1&&s[Math.floor(d*32)+1]++}for(let p=1,d=0;p<33;p++)if(d+=s[p],d>o){c=n*(p-1)/32;break}for(let p=0;p<r;p++)m(p)<c*c&&i.push(p);return i}function Nu(e){let t=e.geometry,n=ma.along.length,{rows:o,ids:r}=t.userData.treeRows,i=r.count/n,s=new Float32Array(i*3);for(let f=0;f<i;f++){let a=r.getX(f*n)*20+12;for(let u=0;u<3;u++)s[f*3+u]=o[a+u]}let c=new je,m=new be(new Uint32Array(Pu*Bu.length),1);Object.assign(c.attributes,t.attributes),c.userData={...t.userData,dynamic:!0},c.setIndex(m),c.boundingSphere=t.boundingSphere,c.boundingBox=t.boundingBox,c.setDrawRange(0,0);let p=new He(c,e.material),d=new X,l=new X(1e6,0,0);return p.name="leaf rims",p.visible=!1,p.castShadow=!1,p.receiveShadow=e.receiveShadow,p.renderOrder=e.renderOrder,e.add(p),{mesh:p,update(f){if(e.worldToLocal(d.copy(f.position)),d.distanceTo(c.boundingSphere.center)>c.boundingSphere.radius+Wu){p.visible=!1,l.x=1e6;return}if(d.distanceToSquared(l)<.04)return;l.copy(d);let a=Dv(s,d,Wu,Pu),u=m.array,w=0;for(let x of a)for(let E of Bu)u[w++]=x*n+E;c.setDrawRange(0,w),p.visible=w>0,m.clearUpdateRanges(),m.addUpdateRange(0,w),m.needsUpdate=!0}}}var Ou=`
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
`;var{sin:Cu,cos:Tl,tan:Bv,abs:Wv,min:Ps,max:Pv}=Math,Ze=(e,t,n)=>new X(e,t,n),Br=.3176,Ns=[[.0149,.0735],[.1634,.0662],[.3711,.1197]].map(([e,t])=>({y:-.1575,z:e,w:t,t:.0605,l:1.0776})),Fu=[{y:.673,z:-.39,w:.1425,t:.04},{y:.362,z:-.289,w:.1375,t:.039},{y:.106,z:-.208,w:.098,t:.0375}].map((e,t)=>({...e,l:1.063-.004*t})),Zo={x:.8797,w:.065,t:.0665,z0:-.237,y:[-.296,.8125]},Sn={x:.858,w:.051,y:-.2602,t:.0423,z:[-.15,.47]},gt={x:.8925,w:.057,t:.0605,top:-.226,foot:-.839,z:[[-.0075,-.373],[.313,.373]],from:-.3},Jo={x:.8945,w:.0355,y:-.6145,t:.0585,z:[-.135,.44]},Nv=90,Ov=xn;function Iu(e=Ze(1,1,1),t=!1,n=()=>gt.foot){let{piece:o,bolt:r,mesh:i}=xr(e,t,Nv),s=Ze(1,0,0),c=Ze(0,Tl(Br),-Cu(Br));Ns.forEach((l,f)=>o(1+f,Ze(-l.l+.004*f,l.y,l.z),Ze(l.l-.003*f,l.y,l.z),Ze(0,0,1),l.w,l.t,{r:.014,rows:26,dark:(a,u,w,x)=>{let E=x>.3?f<2:x<-.3?f>0:!1,y=(u+l.t)/(2*l.t);return(E?1-.72*Ps(1,y*1.8):1)*(u>0?.72:1)}})),Fu.forEach((l,f)=>o(4+f,Ze(-l.l,l.y,l.z),Ze(l.l,l.y,l.z),c,l.w,l.t,{r:.014,rows:f?26:46,dark:(a,u,w,x)=>x<-.3&&f<2?.62:x>.3&&f>0?.8:1}));for(let l of[-1,1]){let f=Bv(Br),a=u=>Ze(l*Zo.x,u,Zo.z0-f*1.013*u);o(l>0?7:8,a(Zo.y[0]),a(Zo.y[1]),s,Zo.w,Zo.t,{rows:14,r:.013,dark:(u,w,x,E,y)=>((Zo.y[0]+Zo.y[1])/2+x*Tl(Br)<-.1?.72:1)*(y<-.3||y>.3?1:.94)}),o(l>0?9:10,Ze(l*Sn.x,Sn.y,Sn.z[0]),Ze(l*Sn.x,Sn.y,Sn.z[1]),s,Sn.w,Sn.t,{rows:8,dark:()=>.62}),gt.z.forEach(([u,w],x)=>{let E=b=>Ze(l*gt.x,b,u+w*(gt.from-b)),y=()=>{let b=gt.foot;for(let S=0;S<4;S++)b=Pv(gt.foot-.6,Ps(gt.foot,n(l*gt.x,u+w*(gt.from-b))-.05));return b},v=y(),g=E(gt.top).distanceTo(E(v))/2;o(11+x*2+(l>0?0:1),E(gt.top),E(v),s,gt.w,gt.t,{rows:8,r:.013,dark:(b,S,M)=>.66+.34*Ps(1,(M+g)/.1)})}),o(l>0?15:16,Ze(l*Jo.x,Jo.y,Jo.z[0]),Ze(l*Jo.x,Jo.y,Jo.z[1]),s,Jo.w,Jo.t,{rows:7,r:.01,caps:[0,0],dark:(u,w,x)=>.7+.3*Ps(1,(.2875-Wv(x)-.055)/.05)})}let m=0,p=Ze(0,Cu(Br),Tl(Br));for(let l of[-1,1]){for(let[f,a]of[[0,[0]],[1,[0]],[2,[-.048,.046]]])for(let u of a)r(Ze(l*(.872+.006*Ov(m)),Ns[f].y+Ns[f].t-4e-4,Ns[f].z+u),Ze(0,1,0),m++);Fu.forEach((f,a)=>{for(let u of a<2?[-.055,.055]:[0])r(Ze(l*Zo.x,f.y,f.z).addScaledVector(c,u).addScaledVector(p,f.t-4e-4),p,m++)});for(let f of[-.288])for(let[a,u]of gt.z)r(Ze(l*(gt.x+gt.w-4e-4),f,a+u*(gt.from-f)),Ze(l,0,0),m++);for(let f of[-.119,.426])r(Ze(l*(gt.x+gt.w-4e-4),Jo.y,f),Ze(l,0,0),m++)}let d=i();return d.computeBoundingSphere(),d.boundingBox=new Ke(Ze(-1.081,-.841,-.567),Ze(1.08,.839,.564)).applyMatrix4(new ke().makeScale(1/e.x,1/e.y,1/e.z)),d}var qu=gr+`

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
`;function Gu(e,t,n,o,r){e.onBeforeCompile=i=>{Object.assign(i.uniforms,{uBenchSun:t,uBenchLive:r,uShMatrix:n.matrix,uShMap:n.map,uShNear:n.near,uShSize:n.size,uShOn:n.on,uShLite:n.lite}),i.vertexShader=`uniform mat4 uShMatrix; uniform vec3 uBenchSun; uniform float uBenchLive; attribute vec4 oak, oakHalf; varying vec3 vBenchNormal; varying vec4 vShCoord, vOak, vOakHalf;
`+i.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
      vBenchNormal=inverseTransformDirection(normalize(normalMatrix*normal),viewMatrix);
      vOak=oak; vOakHalf=oakHalf;
      vec3 benchWorld=(modelMatrix*vec4(position,1.)).xyz;

      float skim=1.-clamp(dot(vBenchNormal,normalize(mix(vec3(.840,.242,.485),uBenchSun,uBenchLive))),0.,1.);
      vShCoord=uShMatrix*vec4(benchWorld+vBenchNormal*mix(.015,.055,skim),1.);`),i.fragmentShader=`uniform vec3 uBenchSun; uniform float uBenchLive; varying vec3 vBenchNormal; varying vec4 vOak, vOakHalf;
`+qu+o+i.fragmentShader.replace("#include <opaque_fragment>",`
      vec3 key=normalize(mix(vec3(.840,.242,.485),uBenchSun,uBenchLive));
      float facing=sceneFacing(vBenchNormal,key);
      shFaces=facing; float visibility=mix(1.,meadowShadow(),uBenchLive);
      float sunlight=facing*visibility;
      vec3 wood=benchOak(vOak,vOakHalf,vBenchNormal,smoothstep(.08,.78,sunlight));

      vec3 around=mix(vec3(.88,.96,.70),vec3(1.38,1.56,1.80),smoothstep(-.6,1.,vBenchNormal.y));
      outgoingLight=wood*mix(.60*around,vec3(1.48),pow(sunlight,1.12))*sceneShadowContrast(sunlight);
      outgoingLight=mix(outgoingLight,vec3(.46,.315,.175)*mix(.50,1.12,max(sunlight,.55*visibility)),.72*benchEdge(vOak,vOakHalf));
      #include <opaque_fragment>`)},e.customProgramCacheKey=()=>"bench-oak-laid"}var{abs:Gn,sin:Os,cos:Uu,pow:Vu,max:Wr}=Math;function ju(e){let t=0;for(let n=0;n<e.count;n++){if(Gn(e.getY(n))>.002)continue;let o=e.getX(n),r=e.getZ(n),i=Et.x[o<0?0:1],s=Et.z[r<0?0:1];Gn(o-i)>.17||Gn(r-s)>.13||(e.setX(n,i+(o<0?.082:-.082)),e.setZ(n,s+(r<0?.082:-.082)),t++)}return t&&(e.needsUpdate=!0),t}var Ku={reach:.215,drop:.046},Cv=(e,t)=>Wr(0,1+(e*.83+t*1.17)/Ku.reach);function Xu(e,t,n){let s=[],c=[];function m(a,u,w,x,E){let y=a*e*.5,v=u*n*.5,g=Gn(y),b=Gn(v),S=.082,M=Wr(0,g-e*.5+S),k=Wr(0,b-n*.5+S),h=1-S/Wr(S,Math.sqrt(M*M+k*k)),_=Math.exp(-10*(y-.034)*(y-.034)),z=Vu(Wr(0,u),6),R=(T,A)=>Wr(0,1-Gn(y-T)/A),D=z*(.023*R(-.49,.094)+.012*R(-.254,.042)+.027*R(.49,.061)+.009*R(.394,.092)),B=.0016*Os(17*y+7*v)+.0012*Os(4*y-22*v+.7),L=Vu(Gn(a),6),O=t*.5-x+B-.007*_-.003*z-D*E-Ku.drop*Cv(y-e*.5,v-n*.5)*(x<.1?1:0),H=.001*Uu(32*y+3*v)+.001*Os(12*y+7*v),P=y-a*(w+M*h)-a*L*(.006+.003*Uu(14*v)+.001*Os(19*v+O*74)),I=v-u*(w+k*h)-z*(.006+.01*_+H+D*E*.69);return s.push(P,O,I),s.length/3-1}for(let a=0;a<=16;a++)for(let u=0;u<=36;u++){let w=m(2*u/36-1,2*a/16-1,.034,0,0);!u||!a||(u===1&&a===1||u===36&&a===16?c.push(w-37-1,w-1,w,w-37-1,w,w-37):c.push(w-37-1,w-1,w-37,w-37,w-1,w))}let p=[];for(let a=0;a<36;a++)p.push(a);for(let a=0;a<16;a++)p.push(a*37+36);for(let a=36;a>0;a--)p.push(592+a);for(let a=16;a>0;a--)p.push(a*37);let d=p;for(let[a,u,w]of[[.012,.004,.42],[.003,.013,.94],[0,.029,.81],[-.003,.071,.17],[-.014,.153,0],[-.014,t,0]]){let x=p.map(E=>m(2*(E%37)/36-1,2*Math.floor(E/37)/16-1,a,u,w));for(let E=0;E<x.length;E++){let y=(E+1)%x.length;c.push(d[E],d[y],x[E],d[y],x[y],x[E])}d=x}let l=m(0,0,0,t,0);for(let a=0;a<d.length;a++)c.push(d[a],d[(a+1)%d.length],l);let f=new je;return f.setAttribute("position",new mt(s,3)),f.setIndex(c),f.computeVertexNormals(),f}var $u=e=>`vec3[${e.length}](${e.map(t=>`vec3(${t.map(n=>{let o=String(n);return/\./.test(o)?o:o+"."}).join(",")})`).join(",")})`,Fv=[[-.6,-.16,.34],[-.5,.16,.78],[-.22,-.19,.6],[-.15,.2,.98],[.17,-.17,.42],[.27,.19,.74],[.5,-.12,.92],[.6,.13,.5]],Iv=[[-.62,-.1,.62],[-.4,-.03,.22],[-.33,-.17,.48],[-.08,-.07,.8],[.16,-.16,.3],[.29,-.04,.56],[.5,-.13,.9],[.64,-.05,.34]];function Yu(e){let t=e.onBeforeCompile,n=e.customProgramCacheKey.bind(e);e.map=null,e.vertexColors=!1,e.color.set(16777215),e.onBeforeCompile=o=>{t(o),o.vertexShader=`varying vec3 vStone;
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
        const vec3 TREAD[8]=${$u(Fv)}, FRONT[8]=${$u(Iv)};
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
      `)},e.customProgramCacheKey=()=>n()+"-limestone"}var Qu=`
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
}`;var qv=`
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
}`,Gv=`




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
bool shutterAt(vec3 p){ return p.z< -7.7&&p.y>2.7&&p.y<4.112&&min(abs(abs(p.x-4.6655)-.857),abs(abs(p.x+1.6345)-.857))<.262; }`;function Cs(e,t,n,o,r,i=null,s=!1){e.onBeforeCompile=c=>{Object.assign(c.uniforms,{uGardenSun:t,uGardenLive:r,uShMatrix:n.matrix,uShMap:n.map,uShNear:n.near,uShSize:n.size,uShOn:n.on,uShLite:n.lite}),s&&(c.uniforms.uTimber=ds(),c.uniforms.uWoodTile=nt,c.vertexShader=`varying vec3 vPlank;
`+c.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vPlank=position;`),c.fragmentShader=`uniform mat4 modelMatrix;
`+hr+ms+Gv+qv+At+Qu+Ic+`varying vec3 vPlank;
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
        }`)),s&&(c.uniforms.uGardenBrush=Vo()),i&&(c.uniforms.uSillFlowerDetail={value:i},c.vertexShader=`varying vec2 vSillUv; varying float vSillHeight;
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
      ${s?"if(vPlank.z< -7.)outgoingLight+=diffuseColor.rgb*porchLight(vPlank,vGardenNormal*mat3(modelMatrix),1./gl_FragCoord.w)*1.7;":""}
      ${i?`

      vec3 detail=texture2D(uSillFlowerDetail,vSillUv).rgb;
      float value=max(detail.r,max(detail.g,detail.b));
      float pigmentDetail=.36+.86*smoothstep(.015,.72,value);
      float foliage=smoothstep(1.14,1.19,vSillHeight);
      outgoingLight*=mix(.96,pigmentDetail,foliage);`:""}
      #include <opaque_fragment>`)},e.customProgramCacheKey=()=>"garden-paint-v896-"+!!i+"-"+s}var{cos:Uv,sin:Fs,PI:Vv}=Math,$v=1.09;function Zu(){let e=ns({lod:!0}),t=[],n=new jt,o=new jt,r=vo(0,0,0),i=(f,a,u)=>n.set(f).lerp(o.set(a),u),s=[{vertex:0,near:0,far:0}],c=0,m=0;function p(f,a,u=1,w=0,x=0,E=0,y=0){let v=e.point(r.set(f.x+c,f.y-m,f.z),a,u);return t.push(Math.round(127*w),Math.round(127*x),E,Math.round(125*Fs(y*19.3))),v}e.grid(3,24,(f,a)=>{p(vo(3.71+1.91*f,$v+.007*Fs(Vv*a)+.0035*Fs(41*f+4*a)+.003*Uv(29*a+23*f),-8.178+.332*a),i(4140828,5915949,Math.min(1,a*1.55)),.62+.17*Fs(31*f+6*a),2*f-1,a,-85,0)},[3,3]);for(let[f,a]of[[tl,0],[5.838,.043]])s.push(e.mark()),c=f-tl,m=a,zf(e,p,i);let d=e.finish("The boxes under the windows");return d.geometry.setAttribute("floret",new gc(new Int8Array(t),4,!0)),jv(d,s,e.mark()),d}function jv(e,t,n){let o=e.geometry,r=o.attributes.position,i=vo(0,0,0),s=vo(0,0,0),{near:c,far:m}=e.userData.lod,p=new ke,d=new Lt;for(let u=0;u<t.length;u++){let w=t[u],x=(t[u+1]??n).vertex;w.box=new Ke;for(let E=w.vertex;E<x;E++)w.box.expandByPoint(i.fromBufferAttribute(r,E));w.box.expandByScalar(.1),w.wide=w.box.clone().expandByScalar(.15)}let l=!1,f=!1,a=null;e.onBeforeRender=(u,w,x)=>{if(o.drawRange.start||o.drawRange.count!==1/0||x.isArrayCamera||o.index!==c&&o.index!==m)return;s.setFromMatrixPosition(x.matrixWorld);let E=o.index===c?"near":"far";E==="near"&&t.every(M=>M.box.getCenter(i).applyMatrix4(e.matrixWorld).distanceToSquared(s)>36)&&(E="far",o.setIndex(m),f=!0),p.multiplyMatrices(x.projectionMatrix,x.matrixWorldInverse).multiply(e.matrixWorld),d.setFromProjectionMatrix(p);let y=0,v=t.length;a||=ps(new ke);let g=!e.userData.seenThrough?.()&&a.from(i.copy(s).applyMatrix4(p.copy(e.matrixWorld).invert())),b=M=>!d.intersectsBox(M.box)||g&&a.self.hides(M.wide);for(;y<v&&b(t[y]);)y++;for(;v>y+1&&b(t[v-1]);)v--;if(!y&&v===t.length)return;let S=(t[y]??n)[E];o.setDrawRange(S,(t[v]??n)[E]-S),l=!0},e.onAfterRender=()=>{f&&o.setIndex(c),l&&o.setDrawRange(0,1/0),f=l=!1}}function Ju(e){let t=e.onBeforeCompile,n=e.customProgramCacheKey.bind(e);e.onBeforeCompile=o=>{t(o),o.uniforms.uGardenBrush=Vo(),o.uniforms.uWoodTile=nt,o.vertexShader=`attribute vec4 floret; varying vec4 vFloret;
`+o.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vFloret=floret;`),o.fragmentShader=ss+At+`varying vec4 vFloret;
`+o.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>

    diffuseColor.rgb=clamp(diffuseColor.rgb,0.,1.5);
    if(vFloret.z<-.1){
      if(vFloret.z>-.5){
        diffuseColor.rgb=woodPaint(diffuseColor.rgb,vFloret.xy,vFloret.w,0.,max(length(dFdx(vFloret.xy)),length(dFdy(vFloret.xy))));
      }else{
        vec4 wash=texture2D(uGardenBrush,vFloret.xy*vec2(2.056,1.29));
        diffuseColor.rgb*=.58+.91*wash.r+.51*wash.g+.41*wash.b;
      }
    }`)},e.customProgramCacheKey=()=>n()+"-window-box"}var ed=eo.has("house");function td(e,t,n,o,r,i,s=!1){let c=m=>new t.Color(...m.map(p=>p/255)).convertSRGBToLinear();e.onBeforeCompile=m=>{Object.assign(m.uniforms,{uTrowelTile:ia.tile,uTrowelOn:ia.on,uStackTile:nt,uNoSun:Pt,uStackHour:mr,uChimneySun:n,uChimneyLive:i,uChimneyLit:{value:c(s?[103,106,98]:ed?[152,120,92]:[169,155,128])},uChimneyShade:{value:c(s?[43,47,43]:ed?[54,41,26]:[49,54,45])},uChimneyMedian:{value:c(s?[147,151,149]:[197,177,151])},uShMatrix:o.matrix,uShMap:o.map,uShNear:o.near,uShSize:o.size,uShOn:o.on,uShLite:o.lite}),m.vertexShader=`uniform mat4 uShMatrix; varying vec4 vShCoord; varying vec3 vChimneyNormal; varying vec3 vChimneyLocal;
`+m.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
   vec3 world=(modelMatrix*vec4(position,1.)).xyz;
   vChimneyLocal=position;
   vChimneyNormal=inverseTransformDirection(normalize(normalMatrix*normal),viewMatrix);
   vShCoord=uShMatrix*vec4(world+vChimneyNormal*.055,1.);`),m.fragmentShader=`uniform vec3 uChimneySun,uChimneyLit,uChimneyShade,uChimneyMedian; uniform float uChimneyLive,uNoSun,uStackHour; varying vec3 vChimneyNormal; varying vec3 vChimneyLocal;
`+Xo+(s?"":gf)+r+m.fragmentShader.replace("#include <opaque_fragment>",`
   vec3 n=normalize(vChimneyNormal);
   vec3 key=normalize(mix(vec3(.840,.242,.485),uChimneySun,uChimneyLive));
   float facing=smoothstep(-.025,.72,dot(n,key))*(1.-.72*uNoSun);
   shFaces=facing; float visibility=mix(1.,meadowShadow(),uChimneyLive);
   vec3 pigment=mix(vec3(1.),clamp(diffuseColor.rgb/uChimneyMedian,vec3(.48),vec3(1.48)),${s?".94":".22"});
   outgoingLight=mix(mix(uChimneyShade,uChimneyLit,.09),uChimneyLit,facing*visibility)*pigment*sceneShadowContrast(facing*visibility);

   outgoingLight*=mix(vec3(1.),mix(vec3(1.75,2.0,2.65)*(.90+.16*n.y),vec3(.80,.84,.98),smoothstep(0.,.08,min(uStackHour,1.-uStackHour))),smoothstep(.25,.8,dot(n.xz,vec2(-.765,-.644)))*(1.-facing*visibility)*uChimneyLive);
   ${s?"":H1+`
   outgoingLight*=stackLime(vChimneyLocal,n,key,facing*visibility,1./gl_FragCoord.w);`}
   #include <opaque_fragment>`)},e.customProgramCacheKey=()=>"laid-chimney-"+s}var od=`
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
`;var nd=`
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
`;var Is=4,qs=[128,64],Kv=.68,{min:va,max:Rl}=Math;function Xv(){let[e,t]=qs,n=e*Is,o=new Uint8Array(n*t*2),r=977,i=()=>(r=Math.imul(r,1664525)+1013904223>>>0)/4294967296;for(let s=0;s<Is;s++){let c=new Float32Array(e*t),m=new Float32Array(e*t),p=26,d=Array.from({length:p},(l,f)=>{let a=(f+.5)/p-.5;return{order:i(),x:.5+.54*a+.05*(i()-.5),h:(1-1.5*a*a)*(.48+.47*i()),lean:.32*a+.14*(i()-.5),w:.01+.007*i(),g:i()}}).sort((l,f)=>l.order-f.order);for(let l of d)for(let f=0;f<t;f++){let a=(f+.5)/t,u=a/l.h;if(u>=1)break;let w=(l.x+l.lean*u*u)*e,x=l.w*e*(1-u**2.2)*(.7+.3*va(1,u*4)),E=va(1,Rl(0,(.06+.84*u)*(.72+.5*l.g)*(.35+.65*l.h/.9)));for(let y=Rl(0,Math.floor(w-x-1));y<=va(e-1,Math.ceil(w+x+1));y++){let v=va(1,Rl(0,x+.5-Math.abs(y+.5-w)))*va(1,.15+5*u),g=f*e+y;c[g]=c[g]*(1-v)+E*v,m[g]+=(1-m[g])*v}}for(let l=0;l<t;l++)for(let f=0;f<e;f++){let a=(l*n+s*e+f)*2;o[a]=Math.round(255*c[l*e+f]),o[a+1]=Math.round(255*m[l*e+f])}}return o}var Ll=null;function sd(){if(Ll)return Ll;let e=new hn(Xv(),qs[0]*Is,qs[1],pc,cr);return e.wrapS=e.wrapT=Ya,e.magFilter=Jt,e.minFilter=lr,e.generateMipmaps=!0,e.needsUpdate=!0,e.name="sward",Ll={value:e}}var Al=.37,rd=.145,ad=.56,Hl=2,id=`
uniform sampler2D uSward;
vec2 swardBend(vec2 a){ return .36*abs(fract(a.yx*vec2(.71,.83)+vec2(.2,.7))-.5); }

vec3 sward(vec2 p,vec3 n,vec3 eye,float crest){
  vec2 dx=dFdx(p),dy=dFdy(p); float px=length(abs(dx)+abs(dy)),come=smoothstep(.005,.016,px)*(1.-smoothstep(.24,.62,px));
  if(come<.01)return vec3(1.);
  float far=max(length(eye.xz),.01); vec2 to=eye.xz/far, side=vec2(-to.y,to.x);
  float rate=max(eye.y/far+dot(n.xz,to)/max(n.y,.3),.035), reach=min(${rd.toFixed(3)}/rate,${(Al*Hl).toFixed(3)});

  vec2 q=mat2(.891,.454,-.454,.891)*p, tq=mat2(.891,.454,-.454,.891)*to, sq=vec2(-tq.y,tq.x);
  float lod=max(0.,log2(length(vec2(dot(dx,side),dot(dy,side)))*${(qs[0]/ad).toFixed(1)})+.2), lit=0.,left=1.,sway=2.4*crest,over=smoothstep(.10,.32,rate),tone=.28-.24*over;
  for(int k=${Hl-1};k>=0;k--){
    vec2 a=q+tq*((float(k)+.5)*${(1/Hl).toFixed(4)}*reach),c=floor((a+swardBend(a))*${(1/Al).toFixed(5)});
    vec3 h=fract(sin(dot(c,vec2(12.71,31.17)))*vec3(43758.55,22578.15,19642.35));
    vec2 v=(c+.5+(h.xy-.5)*.80)*${Al.toFixed(3)}; v-=swardBend(v)+q; float up=dot(v,tq)*rate, size=.70+.55*h.z, y=up/(${rd.toFixed(3)}*size), x=(dot(v,sq)+.020*y*y*sway)/(${ad.toFixed(3)}*size);
    if(up<=0.||y>=1.||abs(x)>=.5)continue;
    vec2 s=textureLod(uSward,vec2((floor(h.x*3.99)+.5+(h.y>.5?x:-x)*.97)*${(1/Is).toFixed(4)},y),min(lod,5.)).rg*smoothstep(1.,.8,y);
    lit+=left*(s.y*.54+.80*s.x)*(1.+tone*(h.y-.5)); left*=1.-s.y; if(left<.03)break;
  }
  float v=mix((lit+left*.54)*${(1/Kv).toFixed(4)},1.,.66*over);
  return mix(vec3(1.),v*mix(vec3(.93,1.,1.12),vec3(1.05,1.01,.92),smoothstep(.72,1.35,v))*(1.+crest*vec3(.40,.34,.19)),come);
}
`,ld=`
uniform vec3 uGustDir; uniform float uWindMean; varying float vCrest;
float meadowCrest(vec2 at){
  float along=dot(at,uGustDir.xy),over=dot(at,vec2(-uGustDir.y,uGustDir.x)),run=along-uGustDir.z;
  float crest=.5+.5*sin(.400*run+1.35*sin(.19*over+.6*sin(.05*run))+.8*sin(.083*over-.021*uGustDir.z+1.7));
  return crest*crest*(1.5-.5*crest)*smoothstep(.3,1.2,uWindMean);
}
`;var Kt={half:55,near:200,far:700},cd={tan:.012,max:.5},Gs=e=>e.toFixed(4),fd=.85,xa="vec2 shadeWander(vec2 p){return .30*vec2(sin(p.x*1.7+1.9*sin(p.y*.83)),sin(p.y*1.9+1.7*sin(p.x*.71+2.)));}",ud=`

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
// The same of a wider disc, so wide of the map to either side of a place in it (the lake's shade, water.js): asked at its four corners, each of which answers for ${fd.toFixed(2)} m round it. Its

float sceneSureWide(vec3 c,vec2 at,float wide){
 vec2 o=vec2(max(0.,wide-${(fd/(2*Kt.half)).toFixed(7)}));bool light=c.z<.99,shade=true;
 for(int i=0;i<4;i++){vec3 cell=sceneCell(at+o);light=light&&cell.z>0.;shade=shade&&c.z-.0038>cell.y;if(o.x==0.||!light&&!shade)break;o=i==1?vec2(o.x,-o.y):-o;}
 return light?1.:shade?0.:-1.;
}
float scenePcf(vec3 c,vec2 slope,float k){float sure=sceneSure(c,slope);return sure<0.?sceneFilter(c,slope,k):sure;}
#ifdef LOOK_SOFT




float sceneSoft(vec3 c,vec2 slope){
 float sure=sceneSure(c,slope);if(sure>=0.)return sure;
 float shK=4096./uShSize.x,texM=${Gs(2*Kt.half)}/uShSize.x,rFar=${Gs(cd.max)}/texM;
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


  float w=mix(dmin,dz/n,.25)*${Gs(Kt.far-Kt.near)}*${Gs(cd.tan)}/texM;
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
`,Vt=gn+ss+`
uniform sampler2D uShMap, uShNear;
uniform vec2 uShSize;
uniform float uShOn;
uniform float uShLite;
varying vec4 vShCoord;
${ud}vec3 sceneShadeTint(float lit){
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
`,Yv=`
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
`,Qv=`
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
`,Pr=`
#ifdef SHADE_AT_POINTS
${gn}
uniform sampler2D uShMap, uShNear; uniform vec2 uShSize; uniform float uShOn, uShLite; varying float vShade;
${ud}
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
`;function yo(e,t,n,o,{wind:r=!1,turf:i=!1,glass:s=!1,roof:c=!1,bark:m=!1,soft:p=!1,stiff:d=!1,skim:l=!1,trim:f=!1,returns:a=!1,leafy:u=!1,low:w=!1,houseCentre:x=null,bank:E=null,ground:y=null,sward:v=!1,breeze:g=null}={}){v&&=!!(i&&y&&E&&g);let b=!!e.userData.glints,S=e.onBeforeCompile,M=e.customProgramCacheKey.bind(e);e.onBeforeCompile=k=>{S(k),(i||m||f)&&(k.uniforms.uGardenBrush=Vo()),c&&(k.uniforms.uLimeTile=pr.lime),c&&(k.uniforms.uWoodTile=nt),k.vertexShader=k.vertexShader.replace("#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )","#if 1"),Object.assign(k.uniforms,{uSceneSun:t,uSceneLive:o,uShMatrix:n.matrix,uShMap:n.map,uShNear:n.near,uShSize:n.size,uShOn:n.on,uShLite:n.lite}),f&&(k.uniforms.uHouseCentre={value:x},k.uniforms.uTimber=ds()),i&&y&&Object.assign(k.uniforms,y.uniforms),v&&(k.uniforms.uSward=sd(),k.uniforms.uGustDir=g.gust,k.uniforms.uWindMean=g.spd),i&&y&&E&&Object.assign(k.uniforms,{uSea:E.level,uBankTime:E.time,uBankLight:pf});let h=l&&E;h&&Object.assign(k.uniforms,{uSkimSea:E.level,uSkimTime:E.time});let _=i&&y&&!r;k.vertexShader=(v?ld:"")+(_?`uniform vec4 uHomeFrame; uniform vec2 uHomeHalf, uTreeFoot;
`+xa+`
`:"")+`varying vec2 vSceneGround; varying vec3 vSceneNormal; varying vec3 vSceneWorld;
`+(c?`varying vec3 vRoofLocal, vSlopeNormal;
`:"")+(r?"":`uniform mat4 uShMatrix; varying vec4 vShCoord;
`)+k.vertexShader.replace("#include <project_vertex>",`${c?"vRoofLocal=position; vSlopeNormal=inverseTransformDirection(normalize(normalMatrix*vec3(0.,1.,position.z>-3.52?.886:-.886)),viewMatrix);":""}
   vSceneWorld=(modelMatrix*vec4(transformed,1.)).xyz;
   vSceneGround=vSceneWorld.xz;${v?" vCrest=meadowCrest(vSceneGround);":""}
   vSceneNormal=inverseTransformDirection(normalize(transformedNormal),viewMatrix);
   ${r?"":`vShCoord=uShMatrix*vec4((modelMatrix*vec4(transformed,1.)).xyz+vSceneNormal*${c?".012":l?"mix(.025,.062,1.-clamp(dot(vSceneNormal,uSceneSun),0.,1.))":".025"}${d?"+uSceneSun*.9":""},1.);`}
   ${_?`{
     vec2 d=vSceneGround-uHomeFrame.xy, out_=max(abs(vec2(dot(d,uHomeFrame.zw),dot(d,vec2(-uHomeFrame.w,uHomeFrame.z))))-uHomeHalf,0.);
     vec2 w=shadeWander(vSceneGround)*smoothstep(.9,2.4,length(out_))*smoothstep(1.,3.,distance(vSceneGround,uTreeFoot));
     vShCoord+=uShMatrix*vec4(w.x,0.,w.y,0.); }`:""}
   #include <project_vertex>`),(d||l)&&(k.vertexShader=`uniform vec3 uSceneSun;
`+k.vertexShader),m&&(k.vertexShader=`varying vec3 vWoodRest;
`+k.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
#ifndef WOOD_REST
#define WOOD_REST position
#endif
 vWoodRest=WOOD_REST;`),k.fragmentShader=`varying vec3 vWoodRest;
`+Yv+Qv+C1+F1+O1+k.fragmentShader,k.fragmentShader=k.fragmentShader.replace("#include <colorspace_fragment>",`#include <colorspace_fragment>
 gl_FragColor.a*=1.-barkShine;`),k.uniforms.uBarkTile=Cn.tile,k.uniforms.uBarkOn=Cn.on,k.uniforms.uBarkDusk=Cn.dusk,k.uniforms.uBarkHour=Cn.hour);let z=i&&y?`uniform mat4 uShMatrix;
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
`:"",R=l?`uniform mat4 uShMatrix;
  float timberShadow(){
    if(uShOn<.01||shFaces<=0.)return 1.;
    vec3 c=vShCoord.xyz/vShCoord.w;
    if(c.x<0.||c.x>1.||c.y<0.||c.y>1.||c.z<0.||c.z>1.)return 1.;
    vec3 n=vSceneNormal,g=n.x*cross(uShMatrix[1].xyz,uShMatrix[2].xyz)+n.y*cross(uShMatrix[2].xyz,uShMatrix[0].xyz)+n.z*cross(uShMatrix[0].xyz,uShMatrix[1].xyz);
    vec2 slope=abs(g.z)>1e-9?clamp(-g.xy/g.z,-.6,.6):vec2(0.);
    return scenePcf(c,slope,1.6);
  }
`:"",D=`
   vec3 sceneKey=normalize(mix(vec3(.840,.242,.485),uSceneSun,uSceneLive));
   ${m?`{ vec3 skin=normalize(vSceneNormal),look=normalize(vSceneWorld-cameraPosition); if(dot(skin,look)>0.)skin=-skin;
     shFaces=max(sceneFacing(vSceneNormal,sceneKey),smoothstep(-.42,.12,dot(skin,sceneKey))*max(0.,dot(look,sceneKey))); }`:""}
   ${i||m||u||b?"":`shFaces=${c?"max(sceneFacing(vSlopeNormal,sceneKey),sceneFacing(vSceneNormal,sceneKey))":"sceneFacing(vSceneNormal,sceneKey)"};`}
   ${c?"shNear=1.;":""}
   float sceneVisibility=mix(1.,${i&&y?"apronShadow(vSceneGround)":l?"timberShadow()":m||d?"meadowShadowFast()":"meadowShadow()"},uSceneLive);
   ${i?"outgoingLight=sceneMeadowPigment(outgoingLight,vSceneGround);":""}
   ${v?"outgoingLight*=sward(vSceneGround,normalize(vSceneNormal),cameraPosition-vSceneWorld,vCrest);":""}
   ${i&&y?"earthEye=cameraPosition-vSceneWorld;earthHigh=vSceneWorld.y;strawFine=smoothstep(.16,.60,length(fwidth(vSceneGround)));earthSun=mix(1.,sceneVisibility,uSceneLive);outgoingLight=gardenContact(wallFoot(groundDirt(turfDepth(groundPaint(outgoingLight,vSceneGround),vSceneGround,dot(footTraffic(vSceneGround),vec2(.69,.31)),length(fwidth(vSceneGround))),vSceneGround,length(fwidth(vSceneGround))),vSceneGround,length(fwidth(vSceneGround))),vSceneGround);":""}
   ${i&&y&&E?"outgoingLight=paintBank(outgoingLight,vSceneWorld,length(fwidth(vSceneGround)));":""}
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
      if(laid>0.&&eve<1.){ vec3 bark=hand<1.?barkPaint(p,sceneKey,length(fwidth(p)),light):vec3(0.);
        if(hand>0.){ vec4 hewn=barkSkin(p,px_,py_,normalize(vSceneNormal),sceneKey,sceneFacing(vSceneNormal,sceneKey),sceneVisibility,own,away_); bark=mix(bark,hewn.rgb,hand); deep=hewn.a*hand; f=mix(f,barkSun,hand); }
        outgoingLight=mix(outgoingLight,mix(bark*vec3(1.10,1.06,1.)*mix(vec3(1.),glaze,.80*(1.-hand)),vec3(.178,.158,.063),foot*.30*(1.-hand)),laid); }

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
      float up=sceneFacing(vSceneNormal,sceneKey);${w?" up=mix(sceneFacing(vec3(0.,1.,0.),sceneKey),up,mix(.25,1.,sceneVisibility));":""}
      vec3 sunlit=sceneSurfaceLight(up,1.)*sceneShadeTint(up);
      vec3 sunk=sceneTurfLight(sceneVisibility)*sceneTurfTint(sceneVisibility)/(sceneTurfLight(1.)*sceneTurfTint(1.));

      float against=max(0.,dot(normalize(vSceneWorld-cameraPosition),sceneKey));
      float through=against*against*against*sceneVisibility;
      outgoingLight*=mix(vec3(1.),sunlit*mix(vec3(1.),sunk,.86)*(1.+through*vec3(.46,.42,.22))${w?"*mix(vec3(1.08,.99,.93),vec3(1.),sceneVisibility)":""},uSceneLive); }`:`outgoingLight *= mix(1.,${i?"sceneTurfLight(sceneVisibility)":"sceneSurfaceLight(sceneFacing(vSceneNormal,sceneKey),sceneVisibility)"},uSceneLive);
      outgoingLight *= mix(vec3(1.),${i?"sceneTurfTint(sceneVisibility)":"sceneShadeTint(sceneFacing(vSceneNormal,sceneKey)*sceneVisibility)"},uSceneLive);
      ${i&&y?"outgoingLight*=mix(vec3(1.),vec3(1.24,.965,.78),earthLaid*(1.-earthSun));      // (V781: earth in shade goes umber; by the grass's own cool tint it was wet cement)":""}`}
   ${a?`{ vec3 en_=normalize(vSceneNormal); float along_=dot(vSceneWorld.xz-vec2(0.,-1.),vec2(.644,-.765)), end_=max(smoothstep(.6,.8,abs(dot(en_,vec3(.644,0.,-.765)))),.75*smoothstep(.5,.9,-en_.y)*smoothstep(6.30,6.44,abs(along_-1.466))); outgoingLight*=mix(vec3(1.),vec3(.45,.42,.45),end_*(1.-smoothstep(.05,.45,sceneFacing(vSceneNormal,sceneKey)*sceneVisibility))*uSceneLive); 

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
    ${eo.has("house")?L1:""}

    ${A1}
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
  `,B=s?"vec2 q = vGlassUv;":"#include <opaque_fragment>";k.fragmentShader=(v?`#define TURF_THIN 1.
varying float vCrest;
`:"")+"uniform vec3 uSceneSun; uniform float uSceneLive; varying vec2 vSceneGround; varying vec3 vSceneNormal; varying vec3 vSceneWorld;"+(f?ms+" uniform vec3 uHouseCentre;":"")+(c?" varying vec3 vRoofLocal, vSlopeNormal;"+hs+Xo+is+Kc+At:"")+(a&&!c?Xo:"")+`
`+Vt+(i&&y?jo+nd:"")+(i&&y&&E?hf:"")+(v?id:"")+(h?od:"")+z+R+k.fragmentShader.replace(B,D+B)},e.customProgramCacheKey=()=>M()+"-scene-light-v713b-"+(c?"hw-":"")+(d?"stiff-":"")+(l?"skim-":"")+(u?"leafy-":"")+(w?"low-":"")+(b?"glints-":"")+(v?"sward-":"")+(a?"returns-":"")+[r,i,s,c,m,p,f,!!y,!!(i&&y&&E)].join("-"),e.needsUpdate=!0}function dd(e,t=""){return/home|tree|bench|clothes/.test(e)||/^WEB_HM_(home|bench|clothes|shore)_/.test(t)||/^WEB_Illustrated(Bark|Leaf)/.test(t)||/^WEB_petal_/.test(t)}var Us=`float sceneTurfHill(vec2 q){ return .5+.5*sin(2.3*q.x+1.7*sin(1.1*q.y+.6*q.x))*sin(2.6*q.y-1.4*sin(.9*q.x-.7*q.y)); }
`,md=Vt.slice(Vt.indexOf("vec3 sceneTurfTint("),Vt.indexOf("float sceneFacing("));var pd=`


float sideDabs(vec2 p, float px) {
  vec2 at = (p - vec2(5.35, 1.95)) / vec2(1.75, 1.70); at = vec2(at.x + .30 * at.y, at.y); float heap = exp(-dot(at, at));
  float way = .5 * (hwNoise(p * .9 + vec2(0., 4.)) - .5), cloud = .62 * hwNoise(vec2(p.x * .62 + way, p.y * .95 - way)) + .38 * hwNoise(vec2(p.x * 1.7 + 9., p.y * 2.3 + way));
  return (.032 + .37 * heap) * (.35 + 1.3 * cloud) * smoothstep(.10, .45, p.y);
}
`;var Zv=eo.has("house"),hd={front:4.24,rear:4.28};function vd(e,t,n,o,r,i,s){let c=p=>new t.Color(...p.map(d=>d/255)).convertSRGBToLinear(),m={uPlasterCenter:{value:new t.Vector3(...n.center)},uPlasterLit:{value:c(n.lit_srgb)},uFrontLit:{value:c(n.front_lit_srgb||n.lit_srgb)},uPlasterShade:{value:c(n.shade_srgb)},uRearShade:{value:c(n.rear_shade_srgb)},uPlasterMedian:{value:c(n.source_median_srgb)},uWearBounds:{value:new t.Vector4(...n.weathered_corners)},uSideTextureStrength:{value:n.side_texture_strength??.22},uGablePaint:{value:e.name.startsWith("WEB_HM_home_plaster_38")?1:0},uGableMedian:{value:c([127,128,110])},uPlasterSun:o,uPlasterLive:s,uWallSun:vn,uNoSun:Pt,uLimeTile:pr.lime,uWallTile:nt,uShMatrix:r.matrix,uShMap:r.map,uShNear:r.near,uShSize:r.size,uShOn:r.on,uShLite:r.lite,uHwOpen:qt.rect,uHwOpenSpan:qt.span,uHwOpenNo:qt.no,uHwOpenKind:qt.kind};sa.sun=o,sa.live=s,e.onBeforeCompile=p=>{Object.assign(p.uniforms,m),p.vertexShader=`uniform mat4 uShMatrix; uniform vec4 uWearBounds; varying float vQuietSide; uniform vec3 uPlasterCenter; varying vec4 vShCoord;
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
`+hs+is+Xo+T1+hr+pd+Zc+ul+i.replaceAll("vShCoord.xyz/vShCoord.w","plasterSh.xyz/plasterSh.w")+p.fragmentShader.replace("#include <opaque_fragment>",`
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


      float dim_=uNoSun, back_=0., ebb_;
      { float mine_=smoothstep(-.04,.72,dot(square,key)), next_=smoothstep(-.04,.72,dot(corner45*1.41421-square,key)); back_=behind*(1.-smoothstep(.02,.22,max(mine_,next_))); dim_=max(uNoSun,back_); ebb_=(1.-behind)*(1.-uNoSun)*(1.-smoothstep(.40,.75,wall>.5?mine_:next_)); facing=mix(facing,mix(mine_,next_,.5*meld),dim_);
        meld=mix(meld,1.-smoothstep(.088,.30,edge_),back_); }





      vec2 toEdge=.5*(uWearBounds.zw-uWearBounds.xy)-abs(vPlasterLocal.xy-.5*(uWearBounds.xy+uWearBounds.zw));
      float turn=(1.-smoothstep(.10,.50,toEdge.x))*(1.-smoothstep(.10,.50,toEdge.y));


      float skim=1.-smoothstep(.20,.45,abs(dot(square,key))), texel=1./(length(vec3(uShMatrix[0].x,uShMatrix[1].x,uShMatrix[2].x))*float(textureSize(uShMap,0).x));
      plasterSh=vShCoord+uShMatrix*vec4(n*max(.025,4.*texel*skim)+corner45*.12*turn,0.);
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
      ${R1}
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


      if(uShLite<1.5) outgoingLight*=paintedWall(coat_,vec2(dot(key,vec3(n.z,0.,-n.x)),key.y),light*(1.-.7*cast_)*(1.-uNoSun),max(length(dFdx(vPlasterLocal)),length(dFdy(vPlasterLocal))),rain_*(1.-.45*uNoSun),worn_,crack_,vec4(wall*(1.-meld)*(1.-.62*uNoSun),.85*behind*long_*(1.-smoothstep(.0,.05,dot(lamp_,eye_))),under_,uNoSun*(1.-behind)*long_*(1.-smoothstep(.0,.05,dot(lamp_,eye_)))));

      if(slate_>0.) outgoingLight=mix(outgoingLight,dot(outgoingLight,eye_)*vec3(1.035,.985,1.),.36*slate_*(1.-light)*(1.-uNoSun)*smoothstep(.003,.012,pxl_));

      if(ebb_>0.&&edge_<.45) outgoingLight*=mix(vec3(1.),vec3(.60,.47,.44),ebb_*smoothstep(.0,.35,light)*smoothstep(-.13,.15,(wall>.5?1.:-1.)*max(edge_-.088,0.)+.18*(hwNoise(vec2(vPlasterLocal.z*1.3,3.))-.5)));
      if(cast_>0.) outgoingLight*=castTone(cast_,vPlasterLocal.z);


      outgoingLight=mix(outgoingLight,vec3(.046,.027,.017),behind*longWall*smoothstep(4.44,4.48,vPlasterLocal.z));
      ${Zv?`{




        float zb=vPlasterLocal.z, fw=max(.007,fwidth(zb));
        float eaveEdge=mix(mix(${hd.rear},${hd.front},front),4.16,smoothstep(.055,.14,fw));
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
      #include <opaque_fragment>`)},e.customProgramCacheKey=()=>"limewash-relief"}var Jv={z:.958,top:4.55},ex={z:.99,top:4.538};function xd({v:e,tri:t,grain:n}){let o=xo[0],r=(o.x[0]+o.x[1])/2,i=9794382,s=7096885,c=(f,a,u,w,x)=>{t(f,a,u,x),t(f,u,w,x)};function m(f,a,u,w,x,E,y,v,g,b,S=!1){let M=_=>[[-1,-1],[1,-1],[1,1],[-1,1]].map(([z,R])=>{let D=z*x/2,B=R*E/2,L=f(a+D,u+B,w+_);return L.uv=S?[B+u,D+a+_,.8]:[D+a,B+u+_,.8],L}),k=M(0),h=M(y);n(_=>_.uv),c(...h,v),c(...k.slice().reverse(),g);for(let _=0;_<4;_++){let z=(_+1)%4;c(k[_],k[z],h[z],h[_],_===2?b:g)}n(null)}function p(f,a){let u=-6.91+.558*a,w=4.218,x=.683*a,E=(k,h=0)=>{let _=.043-h;return[f(u-_,w+h,k),f(u+_,w+h,k),f(u+_,w+.144,k),f(u-_,w+.144,k)]},y=E(.01),v=E(.244),g=E(.25,.005);for(let k of[0,1,3]){let h=(k+1)%4;n(_=>[_.z+x,(k?_.y:_.x)+.59*x,.8]),c(y[k],y[h],v[h],v[k],s),c(v[k],v[h],g[h],g[k],i)}let b=.33*Math.sin(a*2.64);n(k=>{let h=k.x-r-u,_=h/.038+b;return[x+1.6*h,.37*x+.87*(k.y-w)-.016*_*_,.9]});let S=g[0],M=g[3];for(let k=1;k<=4;k++){let h=g[0].clone().lerp(g[1],k/4),_=g[3].clone().lerp(g[2],k/4);c(S,h,_,M,i),S=h,M=_}n(null)}function d(){let f=(a,u,w)=>e(r+a,u,o.hinge[1]+w);for(let a=0;a<23;a++)p(f,a);l(e,Jv)}function l(f,{z:a,top:u}){let w=-5.355,x=0;for(;w<8.285;){let E=Math.min(.36+.13*(.5+.5*Math.sin(x*2.39)),8.285-w),y=u+.006*Math.sin(x*1.73),v=.004*Math.sin(x*3.1+.6);m(f,w+E/2,(y+u-.08)/2,a-.03+v,E+.001,y-u+.08,.03,[10324588,10982517,9732452][x%3],8219731,11574396),w+=E,x++}m(f,1.465,u-.041,a-.1,13.2,.16,.012,3023128,3023128,3023128)}return{porch:d,rear:()=>l((f,a,u)=>e(2.93-f,a,-7.025-u),ex)}}function gd(e){for(let t=0;t<e.count;t++){let n=e.getZ(t),o=e.getY(t),r=Math.min(5.36-.8167*n,11.108+.8167*n)-.085;o>r&&o>4.3&&e.setY(t,r)}}var en={y:[4.25,4.48],z:[-8.11,-7.76],x:[-4.89,7.82]},Nr={v:.508,height:.056,run:.42};function yd(e){let{position:t,uv:n}=e.attributes,o=e.index,r=new Set,i=new Set;for(let c=0;c<o.count;c+=3){let m=[o.getX(c),o.getX(c+1),o.getX(c+2)],p=m.every(d=>(t.getX(d)<-4.95||t.getX(d)>7.87)&&t.getY(d)>4.3&&n.getY(d)>.74&&n.getY(d)<.775);m.forEach(d=>(p?r:i).add(d))}let s=0;for(let c of r)if(!i.has(c)){let m=t.getX(c),p=t.getY(c),d=t.getZ(c),l=p+.8167*Math.abs(d+3.5125)-8.057,f=Math.min(1,Math.max(0,m<0?-4.98-m:m-7.91)/.4);n.setXY(c,d*Nr.run,Nr.v+Nr.height*Math.min(1,Math.max(0,f>.9?.5+l*3.2:f*.5))),s++}return{count:s,shared:r.size-s}}function wd(e){let{position:t,uv:n}=e.attributes,o=e.index,r=f=>{let a=t.getX(f),u=t.getY(f),w=t.getZ(f);return(a<en.x[0]||a>en.x[1])&&u>en.y[0]&&u<en.y[1]&&w>en.z[0]&&w<en.z[1]},i=f=>t.getX(f)>7.89&&t.getY(f)>.004&&t.getY(f)<.09&&t.getZ(f)>-5.85&&t.getZ(f)<-4.57,s=f=>t.getX(f)>7.88&&t.getX(f)<7.915&&t.getZ(f)>.705&&t.getZ(f)<.74&&t.getY(f)>3.9&&t.getY(f)<4.74,c=new Set,m=new Set,p=0,d=0;for(let f=0;f<o.count;f+=3){let a=[o.getX(f),o.getX(f+1),o.getX(f+2)];if(a.every(i)){for(let w=1;w<3;w++)o.setX(f+w,a[0]);p++}if(a.every(s)){for(let w=1;w<3;w++)o.setX(f+w,a[0]);d++}let u=a.every(r)?c:m;a.forEach(w=>u.add(w))}let l=0;for(let f of c)if(!m.has(f)){let a=t.getX(f),u=t.getY(f),w=t.getZ(f);n.setXY(f,(a+w)*Nr.run,Nr.v+Nr.height*(u-en.y[0])/(en.y[1]-en.y[0])),l++}return{count:l,shared:c.size-l,planks:p,ribbons:d}}function bd(e,t,n,o=[],r=!1){let i=(y,v,g)=>new e.Vector3(y,v,g),s=[],c=[],m=[],p=null;function d(y,v,g,b){let S=new e.Color(b);for(let M of[y,v,g])s.push(M.x,M.y,M.z),c.push(S.r,S.g,S.b),p?m.push(...p(M)):m.push(0,0,0)}function l(y,v,g,b){let S=v.clone().sub(y).normalize(),M=S.clone().cross(Math.abs(S.z)<.9?i(0,0,1):i(0,1,0)).normalize(),k=S.clone().cross(M),h=_=>M.clone().multiplyScalar(g*Math.cos(_*Math.PI/3)).addScaledVector(k,g*Math.sin(_*Math.PI/3));for(let _=0;_<6;_++){let z=h(_),R=h(_+1),D=y.clone().add(z),B=v.clone().add(z),L=y.clone().add(R),O=v.clone().add(R);d(D,L,B,b),d(L,O,B,b),d(v,B,O,b)}}function f(y){let v=new e.BufferGeometry;v.setAttribute("position",new e.Float32BufferAttribute(s,3)),v.setAttribute("color",new e.Float32BufferAttribute(c,3)),v.computeVertexNormals(),v.computeBoundingBox(),v.computeBoundingSphere();let g=new e.MeshBasicMaterial({vertexColors:!0,side:e.DoubleSide});v.setAttribute("mill",new e.Float32BufferAttribute(m,3)),g.customProgramCacheKey=()=>"painted-sills",g.onBeforeCompile=S=>{S.uniforms.uWoodTile=nt,S.vertexShader=`attribute vec3 mill; varying vec3 vMill;
`+S.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vMill=vec3(mill.xy,mill.z*mix(.12,1.,smoothstep(-.8,-.3,normal.y)));      // (hardly any brush on an underside: its pale coat was a smear in the deepest shade)`),S.fragmentShader=At+`varying vec3 vMill;
`+S.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>

        float pxMill=max(length(dFdx(vMill)),length(dFdy(vMill))); vec3 oldWood=woodPaint(diffuseColor.rgb*vec3(1.55,1.46,1.26),vMill.xy,0.,.30,pxMill);
        vec3 worn=oldWood*vec3(.70,.60,.50); float mid=max(dot(diffuseColor.rgb,vec3(.62,.60,.22)),.004); worn*=clamp(pow(max(dot(worn,vec3(.36,.52,.12)),.0005)/mid,.75)*1.12,.22,1.45);
        oldWood=mix(worn,oldWood,smoothstep(.010,.045,pxMill));
        diffuseColor.rgb=mix(diffuseColor.rgb,oldWood,vMill.z);`)},t(g),_r(g);let b=new e.Mesh(v,g);return b.name=y,b.userData.doorHardware=!1,b.userData.houseWarp=!0,b.userData.keepPainted=!0,b.receiveShadow=!0,n.add(b),b}let a=y=>{let v=y.geometry.boundingBox;return v.max.x-v.min.x<v.max.z-v.min.z?"gable":v.min.z>-3.52?"front":"rear"},u=0;function w(y,v,g,{door:b,pair:S,wall:M,underEave:k,sunk:h=0}){let _=v/2,z=g/2,R=b?.092:.066,D=[4601385,11045210,7760717,11835493,5589042];function B(P,I,T,A,N,q,V,j=D){let U=N/2,oe=Math.min(.011,U*.42),ne=[[-U,q],[-U,V-oe],[-U+oe,V],[U-oe,V],[U,V-oe],[U,q]],ee=++u*.381;function Q(ae){return ne.map(([ve,Z])=>{let J=P?y(I+ve,T+ae,Z):y(I+ae,T+ve,Z);return J.boardUV=[ae+ee,ve+Z*.46+ee*.37,1],J})}let le=Q((P?-1:1)*A/2),ue=Q((P?1:-1)*A/2);p=ae=>ae.boardUV;for(let ae=0;ae<5;ae++)d(le[ae],le[ae+1],ue[ae],j[ae]),d(ue[ae],le[ae+1],ue[ae+1],j[ae]),ae>0&&ae<5&&(d(le[0],le[ae],le[ae+1],6047541),d(ue[0],ue[ae],ue[ae+1],7559744));p=null}let L=[3615524,7821113,5325358,8874305,4272676],O=_+(b?.006:-.025),H=2*(O+R);for(let P of[-1,1]){let I=P*(O+R/2);B(!0,I,0,g,R,-.028,.053-h),B(!0,P*(O+.008),0,g,.016,.049,.067,L);for(let T of[z-.072,.082-z])l(y(I,T,.05),y(I,T,.058),.007,5193004)}if(k)M==="front"?(B(!1,0,z+.028,H,.056,-.026,.065),u+=2,B(!1,0,z+.064,H+.056,.022,.008,.094,L)):(u+=3,B(!1,0,z+.069,H+.104,.022,.008,.118,L));else{if(B(!1,0,z+.031,H,.062,-.026,.064),B(!1,0,z+.069,H+.044,.018,-.019,.077,L),B(!1,0,z+.095,H+.106,.034,-.025,b?.16:.108),S&&B(!0,0,0,g,.082,-.012,.063),b||S)return;B(!1,0,z+.117,H+.119,.013,.008,.116,L)}for(let P of[-z*.685,z*.67]){let I=O-.011;l(y(I,P-.042,.071),y(I,P+.042,.071),.012,5784622),l(y(I,P+.028,.071),y(I,P+.043,.071),.013,12095838)}if(M==="front"){B(!1,0,-z-.026,H,.055,-.026,.053);return}B(!1,0,-z-.063,H-.071,.072,-.032,.054,L),B(!1,0,-z-.015,H+.102,.049,-.036,.157),B(!1,0,-z-.047,H+.067,.017,.021,.135,L);for(let P of[-1,1]){let I=P*(_-.053),T=[[-.055,.04],[-.055,.13],[-.082,.13],[-.11,.084],[-.178,.061],[-.178,-.016]],A=V=>T.map(([j,U])=>y(I+V*.025,j-z,U)),N=A(-1),q=A(1);for(let V=1;V<N.length;V++)d(N[V-1],q[V-1],N[V],5323305),d(q[V],q[V-1],N[V],6769974),V>1&&(d(N[0],N[V-1],N[V],5654063),d(q[0],q[V-1],q[V],8480330))}}let x=xd({v:i,tri:d,grain:y=>{p=y}}),E={};for(let y of[...o].sort((v,g)=>a(v).localeCompare(a(g)))){let D=function(L,O,H,P,I){let T=H*.5,A=[[-P,-.003],[-P,I-.005],[-P*.65,I],[P*.65,I],[P,I-.005],[P,-.003]],N=A.map(([j,U])=>L?R(O+j,-T,U):R(-T,O+j,U)),q=A.map(([j,U])=>L?R(O+j,T,U):R(T,O+j,U)),V=L?[5850677,11963478,8875340,7689017,4732968]:[4732968,6900789,9466704,13609586,9598543];for(let j=0;j<5;j++)d(N[j],N[j+1],q[j],V[j]),d(q[j],N[j+1],q[j+1],V[j])},v=a(y),g=E[v]??={start:s.length/3,count:0};if(!g.count&&r&&v!=="gable"){v==="front"?x.porch():x.rear();let L=xo[v==="front"?0:1];w((O,H,P)=>i((L.x[0]+L.x[1])/2+L.side*O,(L.y[0]+L.y[1])/2+H,L.hinge[1]+L.side*P),L.x[1]-L.x[0],L.y[1]-L.y[0],{door:!0,sunk:v==="rear"?.035:0})}let b=y.geometry.boundingBox,S=b.getCenter(i()),M=b.getSize(i()),k=M.z>M.x,h=k?i(Math.sign(S.x-1.47),0,0):i(0,0,Math.sign(S.z+3.52)),_=i(0,1,0).cross(h),z=Math.max(M.x,M.z),R=(L,O,H)=>S.clone().addScaledVector(_,L).addScaledVector(h,H).setY(S.y+O);l(R(-.038,.005,.036),R(.022,.005,.036),.009,6705206),l(R(.018,.005,.036),R(.03,.028,.04),.01,11962696),D(!0,0,.94*M.y,.016*z,.026),D(!1,0,.91*z,.009*M.y,.02);for(let L of[-1,1])D(!0,L*.452*z,.94*M.y,.012*z,.022),D(!1,L*.462*M.y,.92*z,.008*M.y,.023);v==="rear"&&S.y<2.4&&S.x>3?S.x<4.666&&w((L,O,H)=>R(L-z*.5,O,H),2*z,M.y,{pair:!0}):w(R,z,M.y,{wall:v,underEave:!k&&S.y>2.4}),g.count=s.length/3-g.start}s.length&&(f("window_beads").userData.sashRanges=E)}var{sin:wo,cos:Un,PI:Do,min:Or,max:Vs,hypot:Sd}=Math,Dl=2*Do,Md=100,zd=200,tx={wood:0,arris:1,end:2,iron:3,pane:4,turned:5,brass:6,dark:7,lamp:8,copper:9,sill:10},Oe=tx,Bl={front:{planks:[.212,.222,.236,.216,.206],straps:[.232,1.285],ledge:.062,light:{a:.546,y:1.056,w:.104,tall:0},hand:[.962,.8],ring:!0,pale:[.59,.388,.184],deep:[.328,.178,.068]},rear:{planks:[.214,.226,.22,.232,.208],straps:[.268,1.622],ledge:.066,light:{a:.55,y:1.332,w:.118,tall:.15},hand:[.968,.985],ring:!1,pale:[.455,.228,.094],deep:[.232,.098,.038]}},kd=e=>[e.x[1]-e.x[0],e.y[1]-e.y[0]];function Td(e,t){let[n,o]=kd(t),r=(p,d,l)=>[t.x[0]+p,t.y[0]+d,t.hinge[1]+t.side*l],i=[],s=e.count;e.shift=p=>{let d=r(...p);return i.push(d),d};function c(p,d){let l=e.index.length,f=r(...p);d();let a=0;for(let u=l;u<e.index.length;u+=3){let[w,x,E]=[0,1,2].map(y=>i[e.index[u+y]-s].map((v,g)=>v-f[g]));a+=w[0]*(x[1]*E[2]-x[2]*E[1])+w[1]*(x[2]*E[0]-x[0]*E[2])+w[2]*(x[0]*E[1]-x[1]*E[0])}if(a<0)for(let u=l;u<e.index.length;u+=3){let w=e.index[u+1];e.index[u+1]=e.index[u+2],e.index[u+2]=w}}function m(p,[d,l],f,a,{r:u=.005,id:w=1,kind:x=Oe.wood,edges:E=[x,x],rows:y=4,dip:v=0,ends:g=!0}={}){let b=(f[0]+f[1])/2,S=(f[1]-f[0])/2,M=(d+l)/2,k=(B,L)=>v&&L>b?v*Vs(0,1-((B-M)/(.4*(l-d)))**2)**2:0,h=(B,L,O)=>{let H=L-k(B,L);return p==="y"?[L,B,O]:[B,H,O]},_=u>0,z=_?[[[f[0]+u,a[1]],[f[1]-u,a[1]],x],[[f[1]-u,a[1]],[f[1],a[1]-u],Oe.arris],[[f[1],a[1]-u],[f[1],a[0]+u],E[1]],[[f[1],a[0]+u],[f[1]-u,a[0]],Oe.arris],[[f[1]-u,a[0]],[f[0]+u,a[0]],x],[[f[0]+u,a[0]],[f[0],a[0]+u],Oe.arris],[[f[0],a[0]+u],[f[0],a[1]-u],E[0]],[[f[0],a[1]-u],[f[0]+u,a[1]],Oe.arris]]:[[[f[0],a[1]],[f[1],a[1]],x],[[f[1],a[1]],[f[1],a[0]],E[1]],[[f[1],a[0]],[f[0],a[0]],x],[[f[0],a[0]],[f[0],a[1]],E[0]]],R=([B,L])=>[Or(f[1]-u,Vs(f[0]+u,B)),Or(a[1]-u,Vs(a[0]+u,L))],D=_?[[d,d+u,1,0],[d+u,l-u,y],[l-u,l,1,1]]:[[d,l,y]];e.id=w,c(h(M,b,(a[0]+a[1])/2),()=>{for(let[B,L,O]of z)for(let[H,P,I,T]of D)e.net(I,1,(A,N)=>{let q=[B[0]+(L[0]-B[0])*A,B[1]+(L[1]-B[1])*A],V=H+(P-H)*N;(T===0&&N===0||T===1&&N===1)&&(q=R(q)),e.put(h(V,...q),V-M,q[0]-b,T===void 0?O:Oe.arris)});if(g)for(let B of[d,l])e.net(1,1,(L,O)=>e.put(h(B,f[0]+u+L*2*(S-u),a[0]+u+O*(a[1]-a[0]-2*u)),L*2*S,O*(a[1]-a[0]),Oe.end));if(g){let B=e.index.length;for(let L=B-6;L<B;L+=3){let O=e.index[L+1];e.index[L+1]=e.index[L+2],e.index[L+2]=O}}})}return{W:n,H:o,at:r,solid:c,stock:m}}function _d(e,t,n){let{a:o,y:r,w:i,tall:s}=e,c=i+n;if(!s)return Array.from({length:t+1},(d,l)=>[o+c*Un(l/t*Dl),r+c*wo(l/t*Dl)]);let m=Array.from({length:t-5},(d,l)=>[o+c*Un(l/(t-6)*Do),r+.04+c*wo(l/(t-6)*Do)]),p=r-s-n;return[...m,m.at(-1),[o-c,p],[o-c,p],[o+c,p],[o+c,p],m[0]]}function ox(e,t,n){let o=Bl[t.id],{W:r,H:i,solid:s,stock:c}=Td(e,t),m=-Zi,p=0;o.planks.forEach((x,E)=>{let y=E===o.planks.length-1,v=y?r:p+x,g=.0011*wo(E*2.4+1);c("y",[.004,i],[p,v],[m-g,g],{r:n?.0058:0,id:E+1,edges:[E?Oe.dark:Oe.wood,y?Oe.wood:Oe.dark],rows:4}),p=v});for(let[x,E]of o.straps.entries()){c("a",[.046,r-.046],[E-o.ledge,E+o.ledge],[m-.03,m+.001],{r:n?.009:0,id:8+x,rows:4});let y=[[0,.01806],[.012,.02494],[.04,.02451],[.08,.02107],[.128,.01591],[.162,.01075],[.172,.00903],[.18,.01161],[.1888,.01935],[.1984,.02451],[.2088,.02236],[.2192,.01419],[.2288,.005332],[.2336,688e-6]],v=n?y:y.filter((g,b)=>[0,1,4,6,9,11,13].includes(b));if(e.id=20+x,s([.11,E,-.002],()=>{for(let g=0;g<(n?4:1);g++)e.net(v.length-1,1,(b,S,M,k)=>{let[h,_]=v[k],z=Or(.0042,_*.45),R=.0062-.0016*h/.23,D=n?[[-_,-.002],[-_+z,R],[0,R+(h>.176?.0036:.0012)],[_-z,R],[_,-.002]][g+M]:[M?_:-_,.005];e.put([h,E+D[0],D[1]],h,D[0],Oe.iron)})}),s([0,E,0],()=>e.turned([0,E,0],[0,1,0],n?[[-.071,0],[-.065,.0105],[-.057,.007],[-.055,.0128],[-.019,.0128],[-.019,.0116],[.019,.0116],[.019,.0128],[.055,.0128],[.057,.007],[.065,.0105],[.071,0]]:[[-.066,0],[-.066,.012],[.066,.012],[.066,0]],Oe.iron,n?8:5)),n)for(let g of[.046,.118])s([g,E,.004],()=>e.turned([g,E,.004],[0,0,1],[[0,.0088],[.0048,.007],[.007,0]],Oe.iron,7));if(n)for(let g=0;g<5;g++){let b=.105+g*(r-.21)/4;s([b,E,m-.029],()=>e.turned([b,E,m-.029],[0,0,-1],[[0,.008],[.0046,0]],Oe.iron,6))}}let{light:d}=o,l=n?d.tall?30:28:14;for(let[x,E]of[[.001,1],[m-.001,-1]]){e.id=30+E;let y=n?[[0,0],[0,.0175],[.005,.0228],[.0115,.0232],[.0185,.0155],[.026,.0133],[.0315,0]]:[[0,0],[.004,.022],[.022,.02],[.0315,0]],v=0,g=y.map(([k])=>_d(d,l,k));s([d.a,d.y,x],()=>e.net(y.length-1,g[0].length-1,(k,h,_,z)=>{_||(v=z?v+Sd(y[z][0]-y[z-1][0],y[z][1]-y[z-1][1]):0),e.put([...g[z][_],x+E*y[z][1]],k*(d.tall?1.05:.75),v,Oe.turned)}));let b=_d(d,l,.001),S=x+E*.003;s([d.a,d.y,x-E*.02],()=>{let k=e.put([d.a,d.y,S],0,0,Oe.pane),h=b.map(([_,z])=>e.put([_,z,S],_-d.a,z-d.y,Oe.pane));for(let _=1;_<h.length;_++)e.index.push(k,h[_-1],h[_])});let M=(k,h,_)=>c(k,h,[_-.0055,_+.0055],E>0?[S-.002,S+.0105]:[S-.0105,S+.002],{r:n?.003:0,id:40,kind:Oe.turned,rows:1,ends:!1});d.tall?(M("y",[d.y-d.tall,d.y+.04+d.w],d.a),M("a",[d.a-d.w,d.a+d.w],d.y+.012)):(M("y",[d.y-d.w,d.y+d.w],d.a),M("a",[d.a-d.w,d.a+d.w],d.y))}let[f,a]=o.hand;for(let[x,E]of[[.001,1],[m-.001,-1]]){e.id=50;let y=(v,g)=>1+(g<.45?(o.ring?.115:.05)*Un((o.ring?4:6)*v):0);if(s([f,a,x],()=>e.turned([f,a,x],[0,0,E],n?[[0,.046],[.0034,.046],[.0062,.041],[.008,.029],[.0145,.0212],[.0205,.0195]]:[[0,.046],[.006,.04],[.0205,.019]],Oe.iron,n?20:8,y)),n){let v=a-.118;s([f,v,x],()=>e.turned([f,v,x],[0,0,E],[[0,.026],[.0028,.025],[.004,.021],[.0044,0]],Oe.iron,18,g=>1/Sd(Un(g)/.62,wo(g)/1.25)*1)),s([f,v,x],()=>e.turned([f,v+.006,x+E*.0046],[0,0,E],[[0,.0058],[2e-4,0]],Oe.dark,10)),s([f,v,x],()=>e.net(1,1,(g,b)=>e.put([f+(g-.5)*(.004+.004*(1-b)),v-.013+b*.018,x+E*.0048],0,0,Oe.dark)))}if(e.id=50+Md,s([f,a,x+E*.019],()=>e.turned([f,a,x+E*.019],[0,0,E],n?[[0,.0165],[.006,.0165],[.0085,.0145],[.0165,.0162],[.0245,.013],[.028,0]]:[[0,.016],[.026,.012],[.028,0]],Oe.iron,n?12:6)),o.ring){let g=n?20:10,b=Array.from({length:g+1},(S,M)=>{let k=M/g*Dl+Do/2;return[f+.046*Un(k),a-.046+.006+.046*wo(k),x+E*(.03-.012*(1-wo(k)))]});s([f,a-.046,x+E*.03],()=>e.cord(b,S=>.0056+.0026*wo(Do*S)**4,Oe.iron,n?6:4,null,[0,0,1]))}else{let v=n?15:6,g=Array.from({length:v+1},(b,S)=>{let M=S/v,k=Vs(0,M-.8)/.2;return[f-.15*Or(M/.8,1)-.013*wo(k*Do*.9),a+.01*wo(M*Do)-.005*M-.016*(1-Un(k*Do*.9)),x+E*(.034+.01*wo(Or(1,M*2.2)*Do/2))]});s([f-.07,a,x+E*.04],()=>e.cord(g,b=>b<.001||b>.999?4e-4:.0118-.0052*b+.0022*wo(Do*Or(1,b/.8))**2,Oe.iron,n?8:5,b=>1+.16*Un(2*b),[0,0,1]))}}let u=m-.003,w=a+.064;if(c("a",[r-.315,r-.031],[w-.0085,w+.0085],[u-.0085,u],{r:n?.0022:0,id:60+zd,kind:Oe.iron,rows:2}),e.id=61,n){s([r-.315,w,m],()=>e.turned([r-.305,w,m],[0,0,-1],[[0,.017],[.0125,.017],[.0155,.013],[.0165,0]],Oe.iron,12));let x=r-.165;s([x,w+.012,m-.008],()=>e.cord([[x,w-.024,m+.002],[x,w-.024,m-.012],[x,w-.016,m-.0185],[x,w+.032,m-.0185],[x,w+.04,m-.012],[x,w+.04,m+.002]],.0048,Oe.iron,6,null,[1,0,0]))}}function nx(e,t,n){let o=Bl[t.id],{W:r,solid:i,stock:s}=Td(e,t),c=-Zi,m=o.hand[1]+.064;s("a",[-.055,r+.055],[-.052,-.0015],[-.118,t.side>0?.03:.034],{r:n?.008:.004,id:70,kind:Oe.sill,rows:n?16:6,dip:n?.0085:.006}),n&&(e.id=71,s("y",[m-.038,m+.034],[r-.0275,r-.024],[c-.036,c-.004],{r:.001,id:71,kind:Oe.iron,rows:1}),s("y",[m-.02,m-.009],[r-.04,r-.026],[c-.03,c-.003],{r:.002,id:71,kind:Oe.iron,rows:1}),i([r-.038,m,c-.016],()=>e.cord([[r-.036,m-.014,c-.016],[r-.043,m-.008,c-.016],[r-.046,m+.006,c-.016]],d=>.0045-.0015*d,Oe.iron,5,null,[0,0,1])));let p=oa[t.id];e.shift=d=>d,tf(e,p,t.side,n)}function Rd(e,t,n){let o=as();t(o,e,!0);let r=o.index.length;t(o,e,!1);let i=o.geometry(),s=i.index.array,c=new be(s.slice(0,r),1),m=new be(s.slice(r),1);return i.setIndex(c),i.computeBoundingBox(),i.computeBoundingSphere(),{geometry:i,lod:{near:c,far:null,on:"near",fine:[{error:n,index:m}]}}}var rx=e=>Rd(e,ox,.006),ax=e=>Rd(e,nx,.006),sx=`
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
${of}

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

`;function Ed(e,t,n,o,r=null,i={}){let s=Bl[e.id],[c,m]=kd(e),p=oa[e.id],d=(w,x,E,y)=>({value:new tt(w,x,E,y)}),l=new so({name:n?"door "+e.id+" still":e.paint}),f={uDoorAt:d(e.x[0],e.y[0],e.hinge[1],e.side),uDoorSize:{value:new ze(c,m)},uDoorLight:d(s.light.a,s.light.y,s.light.w,s.light.tall),uDoorHand:d(...s.hand,s.ring?1:0,s.ledge),uDoorStraps:{value:new ze(...s.straps)},uDoorPale:{value:new X(...s.pale)},uDoorDeep:{value:new X(...s.deep)},uDoorLamp:{value:new X(p.x,p.y,p.z)},uDoorMoves:o,uDoorHome:{value:new ke},uWindowSky:{value:null},uSkyShift:{value:0},uSkyNear:{value:0},...i};l.onBeforeCompile=w=>{r&&(r.updateWorldMatrix(!0,!1),f.uDoorHome.value.copy(r.matrixWorld).invert()),Object.assign(w.uniforms,f,{uWoodTile:nt}),w.vertexShader=`attribute vec3 made; attribute float own; uniform vec4 uDoorAt; uniform vec2 uDoorSize; uniform vec4 uDoorHand; uniform vec3 uDoorMoves; varying vec4 vDoor; varying vec3 vDoorP, vDoorN, vDoorEye, vDoorWorld;
vec3 drTurn(vec3 v,float a){ float s=sin(a),c=cos(a); return vec3(c*v.x-s*v.y,s*v.x+c*v.y,v.z); }
`+w.vertexShader.replace("#include <beginnormal_vertex>",`#include <beginnormal_vertex>
      float drPart=own<50.?0.:own<${Md}.?0.:own<${zd}.?1.:2.;
      float drAngle=drPart<.5?0.:drPart<1.5?uDoorMoves.y*(uDoorHand.z>.5?-.95:.50):uDoorMoves.y*.20;
      if(drPart>.5)objectNormal=drTurn(objectNormal,drAngle);`).replace("#include <begin_vertex>",`#include <begin_vertex>
      vDoorP=vec3(position.xy-uDoorAt.xy,(position.z-uDoorAt.z)*uDoorAt.w);
      if(drPart>.5){ vec2 c=uDoorAt.xy+(drPart<1.5?uDoorHand.xy:vec2(uDoorSize.x-.305,uDoorHand.y+.064)); transformed=vec3(c,0.)+drTurn(transformed-vec3(c,0.),drAngle); }
      vDoor=vec4(made,own-drPart*100.); vDoorN=objectNormal;
      vDoorWorld=(modelMatrix*vec4(transformed,1.)).xyz; vDoorEye=(cameraPosition-vDoorWorld)*mat3(modelMatrix);`),w.fragmentShader=hr+At+fs+sx+w.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
      float drShine,drLit; vec3 drN=normalize(vDoorN+vec3(0.,0.,1e-5)); drN.z*=uDoorAt.w; vec3 drE=normalize(vDoorEye); drE.z*=uDoorAt.w;
      diffuseColor.rgb=doorPaint(vDoorP,vDoor,drN,drE,length(fwidth(vDoorP)),drShine,drLit);`)},l.customProgramCacheKey=()=>"the doors",t(l);let a=l.onBeforeCompile,u=l.customProgramCacheKey.bind(l);return l.onBeforeCompile=(w,x)=>{a(w,x),w.fragmentShader=w.fragmentShader.replace("#include <opaque_fragment>",`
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
      #include <opaque_fragment>`)},l.customProgramCacheKey=()=>u()+"-doors",_r(l,.744,"(1.-smoothstep(.02,.20,uDoorMoves.x))"),l}function Ld(e,t,n,o,r){let i={value:new X},s=rx(t),c=ax(t);e.geometry.dispose(),e.geometry=s.geometry,e.material=Ed(t,n,!1,i,o,r);let m=new He(c.geometry,Ed(t,n,!0,i,o,r));m.name="IQ_door_"+t.id;for(let[p,d]of[[e,s.lod],[m,c.lod]])Object.assign(p.userData,{lod:d,houseWarp:!0,keepPainted:!0,basic:p.material,doorMoves:i.value,doorHardware:p!==e}),p.receiveShadow=!0;return e.userData.beside=m,o.add(m),[e,m]}function ga(e){let t=Object.entries(e.attributes),n=e.attributes.position?.count||0;if(e.index||n<6||e.groups.length||Object.keys(e.morphAttributes).length||t.some(([,p])=>p.isInterleavedBufferAttribute||p.isInstancedBufferAttribute||p.isGLBufferAttribute||!p.array||p.count!==n))return e;let o=t.map(([,p])=>({bytes:new Uint8Array(p.array.buffer,p.array.byteOffset,p.array.byteLength),size:p.itemSize*p.array.BYTES_PER_ELEMENT})),r=new Int32Array(2**Math.ceil(Math.log2(n*2))).fill(-1),i=r.length-1,s=new(n>65535?Uint32Array:Uint16Array)(n),c=[],m=(p,d)=>{for(let{bytes:l,size:f}of o)for(let a=0,u=p*f,w=d*f;a<f;a++)if(l[u+a]!==l[w+a])return!1;return!0};for(let p=0;p<n;p++){let d=2166136261;for(let{bytes:f,size:a}of o)for(let u=p*a,w=u+a;u<w;u++)d=Math.imul(d^f[u],16777619);let l=(d^d>>>15)&i;for(;r[l]>=0&&!m(p,c[r[l]]);)l=l+1&i;r[l]<0&&(r[l]=c.length,c.push(p)),s[p]=r[l]}if(c.length>n*.9)return e;for(let[p,d]of t){let l=new d.array.constructor(c.length*d.itemSize);c.forEach((f,a)=>l.set(d.array.subarray(f*d.itemSize,(f+1)*d.itemSize),a*d.itemSize)),e.setAttribute(p,new be(l,d.itemSize,d.normalized))}return e.setIndex(new be(s,1)),e}function Wl(e,t){let n=new je;for(let[o,r]of Object.entries(e.attributes)){let i=r.itemSize,s=new r.array.constructor(t.length*3*i);t.forEach((c,m)=>s.set(r.array.subarray(c*i,(c+3)*i),m*3*i)),n.setAttribute(o,new be(s,i,r.normalized))}return n}function Ad(e,t,n,o){let r=new He(t,n);r.name=o,r.castShadow=e.castShadow,r.receiveShadow=e.receiveShadow,r.userData={...e.userData},r.position.copy(e.position),r.quaternion.copy(e.quaternion),r.scale.copy(e.scale),e.parent.add(r)}function Hd({planks:e,house:t,slab:n,light:o,rear:r}){e.updateWorldMatrix(!0,!1);let i=t.matrixWorld.clone().invert().multiply(e.matrixWorld),s=new X;c(),r&&m(),ga(e.geometry);function c(){let p=e.geometry.index?e.geometry.toNonIndexed():e.geometry.clone(),d=p.attributes.position,l=[],f=-1e9,a=1e9;for(let E=0;E<d.count;E+=3){if([0,1,2].every(g=>(s.fromBufferAttribute(d,E+g).applyMatrix4(i),cl.old(s.x,s.y,s.z))))continue;let y=0,v=0;for(let g=0;g<3;g++)s.fromBufferAttribute(d,E+g).applyMatrix4(i),y+=s.x/3,v+=s.z/3;if(!(y>1.3&&y<3.16&&v>.62&&v<1.56)){l.push(E);continue}for(let g=0;g<3;g++)s.fromBufferAttribute(d,E+g).applyMatrix4(e.matrixWorld),f=Math.max(f,s.y),a=Math.min(a,s.y)}if(f<=-1e8)return;e.geometry.dispose(),e.geometry=Wl(p,l),a-=.23;let u=f-a,w=Xu(n.w,u,n.d);w.applyMatrix4(new ke().makeBasis(n.x,new X(0,1,0),n.z).setPosition(n.at.x,a+u/2,n.at.z)),w.applyMatrix4(e.matrixWorld.clone().invert());let x=e.material.clone();o(x),Yu(x),Ad(e,w,x,"IQ_door_step_stone")}function m(){let p=e.geometry.index?e.geometry.toNonIndexed():e.geometry,d=p.attributes.position,l=[],f=[];for(let x=0;x<d.count;x+=3){let E=0,y=0,v=0,g=1e9;for(let S=0;S<3;S++)s.fromBufferAttribute(d,x+S).applyMatrix4(i),E+=s.x/3,y+=s.y/3,v+=s.z/3,g=Math.min(g,s.y);(E>r.x[0]-.08&&E<r.x[1]+.08&&v>r.hinge[1]-.105&&v<r.hinge[1]+.035&&g>r.y[0]-.025&&y>r.y[0]+.01?f:l).push(x)}if(!f.length)return;let a=Wl(p,l),u=Wl(p,f);for(let x of[a,u])x.computeBoundingSphere(),x.computeBoundingBox();p!==e.geometry&&p.dispose(),e.geometry.dispose(),e.geometry=a;let w=e.material.clone();w.onBeforeCompile=e.material.onBeforeCompile,w.customProgramCacheKey=e.material.customProgramCacheKey,w.color.multiply(new jt(...r.tint)),w.name=e.material.name+"_frame",Ad(e,u,w,"IQ_rear_door_frame"),ga(u)}}function Dd(e,t){let n=e.index,o=e.attributes.position;if(!n)return 0;let r=new Map,i=[],s=new Int32Array(o.count);for(let v=0;v<o.count;v++){let g=[o.getX(v),o.getY(v),o.getZ(v)],b=g.map(S=>Math.round(S*1e4)).join();r.has(b)||(r.set(b,i.length),i.push(g)),s[v]=r.get(b)}let c=i.length,m=(v,g)=>v<g?v*c+g:g*c+v,p=new Map;for(let v=0;v<n.count;v+=3)for(let g=0;g<3;g++){let b=s[n.getX(v+g)],S=s[n.getX(v+(g+1)%3)];b!==S&&p.set(m(b,S),(p.get(m(b,S))||0)+1)}let d=[...p].filter(([,v])=>v===1).map(([v])=>[Math.floor(v/c),v%c]),l=[...new Set(d.flat())],f=new Map;for(let[v,g]of d){let b=i[v],S=i[g].map((h,_)=>h-b[_]),M=Math.hypot(...S);if(M<2*.004)continue;let k=[];for(let h of l){let _=[i[h][0]-b[0],i[h][1]-b[1],i[h][2]-b[2]],z=(_[0]*S[0]+_[1]*S[1]+_[2]*S[2])/M/M;z*M<.004||(1-z)*M<.004||Math.hypot(_[0]-z*S[0],_[1]-z*S[1],_[2]-z*S[2])<.001&&k.push(h)}k.length&&f.set(m(v,g),k)}if(!f.size)return 0;let a=[],u=[...s],w=[],x=v=>i[u[v]],E=v=>{for(let g=0;g<3;g++){let b=v[g],S=v[(g+1)%3],M=v[(g+2)%3],k=x(b),h=x(S),_=f.get(m(u[b],u[S]))||f.get(v.cut?.[g]);if(!_)continue;let z=h.map((A,N)=>A-k[N]),R=z[0]**2+z[1]**2+z[2]**2,D=A=>((i[A][0]-k[0])*z[0]+(i[A][1]-k[1])*z[1]+(i[A][2]-k[2])*z[2])/R,B=_.map(A=>[D(A),A]).filter(([A])=>A>1e-4&&A<1-1e-4).sort((A,N)=>A[0]-N[0]);if(!B.length)continue;let[L,O]=B[B.length>>1],H=o.count+a.length,P=v.cut?.[g]??m(u[b],u[S]);a.push([b,S,L]),u.push(O);let I=[b,H,M],T=[H,S,M];I.cut=[P,void 0,v.cut?.[(g+2)%3]],T.cut=[P,v.cut?.[(g+1)%3],void 0],E(I),E(T);return}w.push(v[0],v[1],v[2])};for(let v=0;v<n.count;v+=3)E([n.getX(v),n.getX(v+1),n.getX(v+2)]);let y=o.count+a.length;for(let[v,g]of Object.entries(e.attributes)){let b=g.itemSize,S=new t(new g.array.constructor(y*b),b,g.normalized);for(let M=0;M<o.count;M++)for(let k=0;k<b;k++)S.setComponent(M,k,g.getComponent(M,k));a.forEach(([M,k,h],_)=>{let z=o.count+_;for(let R=0;R<b;R++)S.setComponent(z,R,v==="position"?i[u[z]][R]:S.getComponent(M,R)*(1-h)+S.getComponent(k,R)*h)}),e.setAttribute(v,S)}return e.setIndex(new t(new(y>65535?Uint32Array:Uint16Array)(w),1)),a.length}function Bd(e){let t=e.index,n=e.attributes.position;if(!t)return 0;let o=new Map,r=Int32Array.from({length:n.count},(d,l)=>l),i=d=>{for(;r[d]!==d;)d=r[d]=r[r[d]];return d};for(let d=0;d<n.count;d++){let l=[n.getX(d),n.getY(d),n.getZ(d)].map(f=>Math.round(f*1e3)).join();o.has(l)?r[i(d)]=i(o.get(l)):o.set(l,d)}for(let d=0;d<t.count;d+=3){let l=i(t.getX(d));r[i(t.getX(d+1))]=l,r[i(t.getX(d+2))]=l}let s=new Map;for(let d=0;d<t.count;d+=3){let l=i(t.getX(d)),f=s.get(l)||s.set(l,{n:0,lo:[1e9,1e9,1e9],hi:[-1e9,-1e9,-1e9]}).get(l);f.n++;for(let a=0;a<3;a++){let u=t.getX(d+a);[n.getX(u),n.getY(u),n.getZ(u)].forEach((w,x)=>{f.lo[x]=Math.min(f.lo[x],w),f.hi[x]=Math.max(f.hi[x],w)})}}let c=d=>{let l=s.get(d),[f,a,u]=l.hi.map((w,x)=>w-l.lo[x]);return l.n<=24&&f<.4&&u<.4&&f>.1&&u>.1&&a>4},m=[];for(let d=0;d<t.count;d+=3)c(i(t.getX(d)))||m.push(t.getX(d),t.getX(d+1),t.getX(d+2));let p=(t.count-m.length)/3;return p&&e.setIndex(new t.constructor(new t.array.constructor(m),1)),p}var Wd={waterLevel:.02,polygon:[[-7.987894694399442,-22.549935341269553],[-7.9771248615490435,-22.70002537855673],[-7.956132778892359,-22.841797932956577],[-7.9154523742137695,-22.997999377431473],[-7.867172068752532,-23.131831141397704],[-7.828849046631001,-23.2164294842829],[-7.75160247476648,-23.35458339250706],[-7.641948295944461,-23.51343848504676],[-7.514208167223112,-23.64982440836896],[-7.336780399498208,-23.79168626844341],[-7.107035874805265,-23.949429633356683],[-7.078409245022858,-23.94180337429376],[-6.99611732992006,-23.680307416175722],[-6.972159842021256,-23.593489317509714],[-6.940715121485183,-23.44358450252468],[-6.92589407647665,-23.26455149443727],[-6.929736836264584,-23.168526754231056],[-6.942886506066648,-23.032273676371776],[-6.973367385879903,-22.868357359752338],[-7.001719549127445,-22.77114103295838],[-7.043137963754038,-22.65590984496234],[-7.0871245666938485,-22.557976906402487],[-7.173073877334716,-22.406881644748765],[-7.240863331073182,-22.306325083134613],[-7.3325329328049635,-22.195155241179748],[-7.388805444456387,-22.138347527698798],[-7.519572131189774,-22.02806122001669],[-7.8229065805350695,-21.796120778863962],[-7.845394800355291,-21.80435338801289],[-7.94134316677993,-22.177827766216243],[-7.9742718719461765,-22.335138472207138],[-7.987497899897865,-22.462030493944205]],center:[-7.456798273348511,-22.890403912711033]};var Pl={center:[-1.7501424551010132,3.8930039405822754,-4.386573791503906],lit_srgb:[231,212,193],shade_srgb:[65,69,61],source_median_srgb:[241,236,227],changed_foot_faces:[0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31,32,33,34,35,36,37,38,39,40,41,42,43,44,45,46,47,48,49,50,51,52,53,54,55,56,57,58,59,60,61,62,63,64,65,66,67,68,69,70,71,72,73,74,75,76,77,78,79,80,81,82,83,84,85,86,87,88,89,90,91,92,93,94,95,96,97,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,114,115,116,117,118,119,120,121,122,123,124,125,126,127,128,129,130,131,132,133,134,135,136,137,138,139,140,141,142,143,144,145,146,147,148,149,150,151,152,153,154,155,156,157,158,159,160,161,162,163,164,165,166,167,168,169,2908,2909,2910,2911,2912,2913,2914,2915,2916,2917,2918,2919,2920,2921,2922,2923,2924,2925,2926,2927,2928,2929,2930,2931,2932,2933,2934,2935,2936,2937,2938,2939,2940,4063,4067,4068,4072,4073,4077,4223,4224,4225,4226,4227,4229,4230,4231,4234,4235,4236,4414,4415,19439,19440,19441],weathered_corners:[-4.984452296074341,-.7439188854702072,7.915547703925659,7.7821],texture_source:"reference/textures/facade/whole-house-oil-v171.png",rear_shade_srgb:[124,119,103],front_lit_srgb:[222,190,165],side_texture_strength:.22};var $s={materials:{WEB_HM_home_window_4:{reflection:.94,blur:1},WEB_HM_home_window_18:{reflection:1.02,blur:.92},WEB_HM_home_window_19:{reflection:.52,blur:1.25,interior:0},WEB_HM_home_window_20:{reflection:1.05,blur:.8,interior:0,frontDaylight:1,frontGlazing:1,sideCurtains:0},WEB_HM_home_window_21:{reflection:1.05,blur:.8,interior:0,frontDaylight:1,frontGlazing:1,sideCurtains:0},WEB_HM_home_window_22:{reflection:1.05,blur:.8,interior:0,roomVariation:.045,blindOpening:0,frontDaylight:1,frontGlazing:1,sideCurtains:0},WEB_HM_home_window_23:{reflection:1.05,blur:.8,interior:0,roomVariation:.045,blindOpening:0,frontDaylight:1,frontGlazing:1,sideCurtains:0},WEB_HM_home_window_24:{reflection:1.05,blur:1,frontGlazing:1,frontDaylight:0,interior:0,blindOpening:0,sideCurtains:0,roomVariation:0,lift:.6},WEB_HM_home_window_25:{reflection:.84,blur:1.45},WEB_HM_home_window_32:{reflection:1.05,blur:.8,interior:0,roomVariation:.045,blindOpening:0,frontDaylight:1,frontGlazing:1,sideCurtains:0},WEB_HM_home_window_33:{reflection:1.05,blur:.8,interior:0,roomVariation:.045,blindOpening:0,frontDaylight:1,frontGlazing:1,sideCurtains:0},WEB_HM_home_window_34:{reflection:1.05,blur:.8,interior:0,roomVariation:.045,blindOpening:0,frontDaylight:1,frontGlazing:1,sideCurtains:0},WEB_HM_home_window_35:{reflection:1.05,blur:.8,interior:.94,roomVariation:-.025,blindOpening:0,frontDaylight:1,frontGlazing:1,sideCurtains:1},WEB_HM_home_window_36:{reflection:1.05,blur:.8,interior:.94,roomVariation:.045,blindOpening:0,frontDaylight:1,frontGlazing:1,sideCurtains:1}},views:{original:{label:"Front upper left \u2014 closed curtains",eye:[1.3976149559020996,5.089506149291992,2.7602779865264893],target:[-.7384145855903625,5.089506149291992,.9640572667121887],fov:50},gathered:{label:"Front upper middle \u2014 closed curtains",eye:[4.105578891932964,5.188506126403809,-.45997825264930725],target:[1.969549410045147,5.188506126403809,-2.256199389696121],fov:50},closed:{label:"Front upper right \u2014 closed curtains",eye:[6.437035083770752,5.152506351470947,-3.2324986457824707],target:[4.3010053634643555,5.152506351470947,-5.028719902038574],fov:50},cafe:{label:"Front lower left \u2014 parted curtains",eye:[1.4343006610870361,3.1015024185180664,2.7166526317596436],target:[-.7017291188240051,3.1015024185180664,.9204317927360535],fov:50},swept:{label:"Front lower right \u2014 parted curtains",eye:[6.428346157073975,3.058502435684204,-3.2221665382385254],target:[4.292316436767578,3.058502435684204,-5.018387317657471],fov:50},roller:{label:"Rear upper left \u2014 roller",eye:[-8.710698127746582,5.148006439208984,-7.430671691894531],target:[-6.3545379638671875,5.148006439208984,-5.449339389801025],fov:50},roman:{label:"Rear upper right \u2014 roman",eye:[-5.94320011138916,5.148006439208984,-10.721724510192871],target:[-3.587040424346924,5.148006439208984,-8.740392684936523],fov:50},privacy:{label:"Small side window \u2014 privacy",eye:[-5.303554058074951,5.439507007598877,3.4764301776885986],target:[-4.0807085037231445,5.439507007598877,2.022246837615967],fov:50},attic:{label:"Attic window \u2014 centered",eye:[4.003900057220459,7.463011093139649,-11.229307524108886],target:[2.372250324630737,7.463011093139649,-9.288982740783691],fov:50}}};var Vn={points:[[-5.089419841766357,-7.194624722003937],[-5.43648081715508,-7.290950428933904],[-5.748990816535627,-7.428363466648519],[-6.038466831910721,-7.593168058219567],[-6.316425855283091,-7.771668426718831],[-6.558851281868285,-8.02407998877454],[-6.7608025342595734,-8.366365001993307],[-6.978364302466784,-8.68938999367238],[-7.22227557895765,-8.97978026500778]],width:.48,door_shift_local_x:-.7634999960743412,moved_vertices:1336};var re={about:"The Blender names the viewer depends on, by the role each plays. main.js reads them as M.* and carries no name of its own; tests/world-manifest.test.mjs checks every entry against web/island_world.glb, so a rename in Blender fails a test instead of the look.",nodes:{island:"WEB_island",meadow:"WEB_meadow",meadowTable:"WEB_meadow_table",house:"WEB_HM_home",tree:"WEB_HM_tree_og",water:"WEB_water"},materials:{housePaintRetint:"WEB_HM_home_paint_8",houseRearDoor:"WEB_HM_home_paint_9",houseRoofBoards:"WEB_HM_home_paint_0",houseRoofEdgeTrim:"WEB_HM_home_paint_39",houseEavesFront:"WEB_HM_home_paint_26",houseSillFlowers:"WEB_HM_home_garden_37",doorStep:"WEB_HM_home_garden_27",chimneyFlue:"WEB_HM_home_paint_17",pier:"WEB_HM_shore_paint_1",boat:"WEB_HM_shore_paint_0",rope:"WEB_HM_shore_paint_2",ground:"WEB_island_mat",roofPaint1:"WEB_HM_home_paint_1",roofPaint2:"WEB_HM_home_paint_2"},pictures:{oak:"aged-oak",timber:"oil_EaveTimber"},prefixes:{housePart:"WEB_HM_home_",houseWindow:"WEB_HM_home_window_",housePlaster:"WEB_HM_home_plaster_",houseGarden:"WEB_HM_home_garden_",houseFlashing:"WEB_HM_home_flashing_",houseChimney:"WEB_HM_home_chimney_"},substrings:{house:"home",bench:"HM_bench",clothes:"clothes",bark:"IllustratedBark",leaf:"IllustratedLeaf",oil:"_Oil",petal:"petal"},optional:{about:"roles a world file may lack, the viewer handling both: the shipped crown's leaf cards leave the core with blender/scripts/remove_old_crown.py (V288; the grown tree's atlas is then web/tree-leaf-atlas.*)",substrings:["leaf"]}};var js=new URLSearchParams(location.search).has("embed")&&window.parent!==window,Pd=[],Nd=e=>{Pd.push(e)},Od=!1,Cd=()=>{Od=!0},yt=e=>{for(let t of Pd)t(e);js&&!Od&&window.parent.postMessage({isola:"v1",...e},location.origin)},dx={opening:!1};function Fd(e,t,n){return new Promise(o=>{let r=null,i=!1,s=()=>{clearTimeout(c),removeEventListener("message",m),o(r)},c=setTimeout(()=>{i||s()},2500);function m(p){p.origin!==location.origin||!p.data||(p.data.isola==="ack"?(i=!0,dx.opening=!!p.data.opening):p.data.isola==="go"&&(p.data.world instanceof Blob&&(r=p.data.world),s()))}addEventListener("message",m),yt({type:"hello",glb:e,build:t,bytes:n})})}var Ol="isola-back",mx=10*6e4,Id=()=>{try{return globalThis.sessionStorage}catch{return null}},Nl=e=>Math.round(e*1e4)/1e4,Ks=(e,t)=>Array.isArray(e)&&e.length===t&&e.every(Number.isFinite);function qd(e,t=Id(),n=Date.now()){if(!Ks(e?.eye,3)||!Ks([e.yaw,e.pitch],2))return!1;try{return t.setItem(Ol,JSON.stringify({...e,eye:e.eye.map(Nl),yaw:Nl(e.yaw),pitch:Nl(e.pitch),t:n})),!0}catch{return!1}}function Gd(e=Id(),t=Date.now()){let n=null;try{n=JSON.parse(e.getItem(Ol)),e.removeItem(Ol)}catch{return null}return n&&Ks(n.eye,3)&&Ks([n.yaw,n.pitch],2)&&t-n.t>=0&&t-n.t<mx?{eye:n.eye,yaw:n.yaw,pitch:n.pitch,hour:Number.isFinite(n.hour)?n.hour:0,inside:!!n.inside,bench:!!n.bench}:null}function Ud({camera:e,fly:t,free:n}){let o=null;return{step(){if(!n())return;let r=e.position;o||={eye:[0,0,0]},o.eye[0]=r.x,o.eye[1]=r.y,o.eye[2]=r.z,o.yaw=t.yaw,o.pitch=t.pitch,o.inside=!!globalThis.HOUSE_WALK?.within},get last(){return o}}}async function Vd(e,{lookat:t,house:n,hours:o,stall:r=60,second:i=1e3}){let s=!1,c,m,p=async()=>{if(e.inside&&(await n.load(),s||n.state!=="ready"))return!1;let[l,f,a]=e.eye,u=Math.cos(e.pitch);if(t(l,f,a,l-Math.sin(e.yaw)*u,f+Math.sin(e.pitch),a-Math.cos(e.yaw)*u),e.hour){let w=await o();if(s)return!0;w?.set(e.hour)}return!0},d=new Promise(l=>{c=gs(r,()=>l(!1),i);let f=-1;m=setInterval(()=>{n.progress!==f&&(f=n.progress,c.heard())},i/4)});try{return await Promise.race([p(),d])}catch(l){return console.warn("not back where one was",l),!1}finally{s=!0,clearInterval(m),c.end()}}function $d(e){let t=e.geometry,{position:n,uv:o}=t.attributes;if(o?.count!==288||n.count!==o.count)return null;let r=Array.from({length:32},()=>new X),i=new Uint8Array(32),s=new X,c=new be(new Float32Array(o.count*3),3);for(let u=0;u<o.count;u++){let w=Math.round(31*o.getX(u));if(w<0||w>31)return null;o.getY(u)<.99&&(r[w].add(s.fromBufferAttribute(n,u).applyMatrix4(e.matrixWorld)),i[w]++)}if(i.some(u=>u!==8))return null;let m=new X(.006,0,.06),p=new Float32Array(32),d=new X,l=0,f=0,a=0;for(let u=0;u<r.length;u++){let w=Math.max(0,(u-2)/29),x=4*w*(1-w);r[u].multiplyScalar(1/i[u]).addScaledVector(m,ao.smoothstep(w,.9,1)),u&&(s.subVectors(r[u],r[u-1]),p[u]=p[u-1]+s.length(),s.normalize(),d.addScaledVector(s,w-f),l+=s.y*(x-a)),f=w,a=x}if(Math.abs(l)<.01)return null;for(let u=0;u<o.count;u++){let w=Math.round(31*o.getX(u));c.setXYZ(u,Math.max(0,(w-2)/29),p[w],o.getY(u))}return t.setAttribute("cord",c),{eye:r[2],sag:d.divideScalar(l),tie:m}}var jd=`
  vLay=cord;
  float t=cord.x;
  vec3 shift=cross(spin,uEye-uBoatC)+vec3(0.,uBoatHeave,0.);
  if(t==0.) rB+=cross(spin,rB)+vec3(0.,uBoatHeave,0.);
  else {
    rB+=shift*(1.-t)+uTie*smoothstep(.9,1.,t);
    rB.y+=4.*t*(1.-t)*dot(uSag,shift);
  }
`,Kd=`
  {
    float lay=vLay.y*30.-3.*vLay.z, k=fwidth(lay), st=abs(fract(lay)-.5)*2., w=max(.03,1.2*k), far_=smoothstep(.22,.60,k);
    float wrap=1.-smoothstep(.018,.048,min(vLay.x,1.-vLay.x)), fine=1.-smoothstep(.09,.4,fwidth(vLay.y)*88.);
    float yarn=.5+.25*sin(vLay.y*611.+vLay.z*37.)+.25*sin(vLay.y*283.-vLay.z*61.);
    vec3 cord_=mix(vec3(.215,.132,.064),vec3(.370,.250,.135),.8*smoothstep(.52-w,.52+w,st+.10*(yarn-.5)))*(.90+.20*mix(.5,yarn,fine));
    cord_=mix(cord_,vec3(.052,.031,.022),.9*(1.-smoothstep(.10,.10+w,st)));
    outgoingLight=mix(cord_,vec3(.225,.143,.074),far_);
    outgoingLight*=1.-wrap*(.32+.27*fine*sin(6.2831853*88.*vLay.y));
  }
`;var Xd="textureGrad(uWoodTile,at,clamp(dFdx(g),-px,px)*s,clamp(dFdy(g),-px,px)*s)";if(!At.includes(Xd))throw new Error("shore-wood: the read in wood-brush.js has changed");var Yd=At.replace(Xd,()=>"textureLod(uWoodTile,at,log2(max(1.,px*.76*float(textureSize(uWoodTile,0).x))))");var{sin:$n,cos:Xs,PI:ya,abs:io,min:ht,max:Ye,hypot:wa,floor:Fl,sign:px}=Math,Ue=(e,t,n)=>new X(e,t,n),Qd={c:[-7.45679827,-22.89040391],axis:[.3278029,-.94474613]},hx=1,vx=2,Zd=3,xx=4,Jd=5,gx=6,em=7,tm=8,om=9,nm=10,yx=11,wx=[[[.026,-.117],[.125,-.1072],[.226,-.106],[.32,-.1045],[.402,-.074],[.464,-.012],[.4985,.1]],[[.026,-.117],[.123,-.1065],[.221,-.105],[.313,-.1015],[.3925,-.071],[.4535,-.011],[.4862,.1016]],[[.026,-.113],[.1175,-.102],[.21,-.099],[.2965,-.0905],[.3695,-.0555],[.424,.0035],[.458,.1075]],[[.025,-.1025],[.1075,-.09],[.192,-.0855],[.269,-.07],[.332,-.031],[.378,.0255],[.412,.118]],[[.025,-.087],[.0955,-.0715],[.1675,-.0595],[.231,-.034],[.2785,.0105],[.311,.067],[.346,.136]],[[.028,-.06],[.0775,-.0365],[.127,-.01],[.163,.027],[.19,.0675],[.214,.11],[.25,.1635]]],bx={1:[[.985,-.054],[1.046,-.024],[1.098,.016],[1.143,.064],[1.18,.118],[1.211,.18],[1.238,.262]],"-1":[[-1,-.054],[-1.062,-.026],[-1.114,.008],[-1.16,.05],[-1.202,.098],[-1.236,.15],[-1.274,.215]]},Cr=e=>e<=0?0:e>=12?13:e+.5,Sx=[-1,...Array.from({length:11},(e,t)=>(t-5)*.19),1],rm=(e,t,n,o,r)=>t+.5*r*(n-e+r*(2*e-5*t+4*n-o+r*(3*(t-n)+o-e))),Sa=(e,t)=>{if(e<0){let o=Sa(0,t),r=Sa(1,t);return o.map((i,s)=>2*i-r[s])}if(e>12){let o=Sa(12,t),r=Sa(11,t);return o.map((i,s)=>2*i-r[s])}if(e===0||e===12){let o=bx[e?1:-1][t];return[o[0],.0175,o[1]]}let n=wx[io(e-6)][t];return[Sx[e],n[0],n[1]]},_x=Array.from({length:7},(e,t)=>Array.from({length:15},(n,o)=>Sa(o-1,t))),bo=(e,t)=>{let n=ht(12.99999,Ye(0,t*13)),o=ht(11,Ye(0,n<1.5?0:Fl(n-.5))),r=Cr(o),i=Cr(o+1),s=i-r,c=(n-r)/s,m=_x[e],p=(d,l)=>{let f=d?Cr(d)-Cr(d-1):1.5,a=d<12?Cr(d+1)-Cr(d):1.5,u=(m[d+1][l]-m[d][l])/f,w=(m[d+2][l]-m[d+1][l])/a;return(u*a+w*f)/(f+a)};return[0,1,2].map(d=>{let l=m[o+1][d],f=m[o+2][d],a=p(o,d)*s,u=p(o+1,d)*s,w=c*c,x=w*c;return(2*x-3*w+1)*l+(x-2*w+c)*a+(3*w-2*x)*f+(x-w)*u})},Ex=(e,t)=>e<0?bo(0,t).map((n,o)=>2*n-bo(1,t)[o]):e>6?bo(6,t).map((n,o)=>2*n-bo(5,t)[o]):bo(e,t),on=(e,t)=>{let n=ht(5,Fl(t)),o=t-n,r=[-1,0,1,2].map(i=>Ex(n+i,e));return[0,1,2].map(i=>rm(r[0][i],r[1][i],r[2][i],r[3][i],o))},_a=(e,t)=>{let o=on(Ye(0,e-.004),t),r=on(ht(1,e+.004),t),i=on(e,Ye(0,t-.05)),s=on(e,ht(6,t+.05)),c=Ue(r[0]-o[0],r[2]-o[2],r[1]-o[1]);return Ue(s[0]-i[0],s[2]-i[2],s[1]-i[1]).cross(c).normalize().multiplyScalar(-1)},Cl=e=>{let t=0,n=1;for(let o=0;o<24;o++){let r=(t+n)/2;bo(4,r)[0]<e?t=r:n=r}return(t+n)/2},jn=.027,Ys=(e,t,n=jn)=>{let o=on(e,t),r=_a(e,t);return Ue(o[0]-r.x*n,o[2]-r.y*n,Ye(.004,o[1]-r.z*n))},ba=e=>{let t=0,n=1;for(let o=0;o<24;o++){let r=(t+n)/2;bo(6,r)[0]<e?t=r:n=r}return bo(6,(t+n)/2)},vt={x:.48,w:.05,y:.058,t:.0175},am=[[-.84,.055,.87,.15],[-.8,-.118,.89,-.07]],sm=vt.y+vt.t+.018;function im(e=!1){let{put:t,index:n,mesh:o}=xr(Ue(1,1,1),e,900),[r,i]=Qd.c,[s,c]=Qd.axis,m=(y,v)=>v?Ue(y.x*s-y.z*c,y.y,y.x*c+y.z*s):Ue(r+y.x*s-y.z*c,.02+y.y,i+y.x*c+y.z*s),p=(y,v,g,b,S)=>S?n.push(y,g,v,y,b,g):n.push(y,v,g,y,g,b),d=(y,v)=>y*20+v,l=(y,v,g=0)=>{let b=Ye(0,ht(1,(ba(Ye(-1.2,ht(1.2,y)))[2]-v)/.2)),S=v<vt.y-.01?.3*Ye(0,1-Ye(0,io(io(y)-vt.x)-vt.w)/.07):0,M=.26*Ye(0,ht(1,(io(y)-.8)/.25));return Ye(.25,1-.38*b-S-M*(.4+.6*b))},f=e?26:46,a=.0062;for(let y of[1,-1])for(let v=0;v<6;v++)for(let g of[0,1]){let b=e?[0,.5,1]:[0,.33,.67,1],S=[],M=g?[...b.map(k=>[k,-jn-a*.8*(1-k),0]),[1,-jn-a*.8,1]]:[[0,-.001,1],[0,a-.0014,1],...b.map(k=>[k+(k?0:.02),a*(1-k),0])];for(let[k,h,_]of M){let z=[];for(let R=0;R<=f;R++){let D=R/f,B=D,L=ht(6,v+k),O=on(B,L),H=_a(B,L),P=ht(1,ht(B,1-B)*14),I=g?h:h*P,T=Ue(O[0]+H.x*I,O[2]+H.y*I,Ye(g?.003:0,O[1]+H.z*I)),A=Ue(0,1,0).addScaledVector(H,-H.y).normalize(),N=g?_?A.clone():H.clone().multiplyScalar(-1):_?A.clone().multiplyScalar(-1).addScaledVector(H,.35):H.clone();N.normalize(),T.z*=y,N.z*=y;let q=O[0],V=(k-.5)*2,j=wa(...bo(v+1,B).map((U,oe)=>U-bo(v,B)[oe]))/2;z.push(t(m(T),m(N,1),[q,V*j,_?1:0,d(g?vx:hx,v+(y<0?6:0))],[j,1,1.2,g?l(q,O[2])*(_?.62:1):_?.5:1]))}S.push(z)}for(let k=0;k+1<S.length;k++){if(!g&&k===1)continue;let h=g&&k===S.length-2?y>0:y>0!=!!g;for(let _=0;_<f;_++)p(S[k][_],S[k+1][_],S[k+1][_+1],S[k][_+1],h)}}function u(y,v,g,b,S,{r:M=.004,caps:k=[1,1],shade:h=()=>1,h:_=null}={}){let z=e?1:2,R=4*(z+1),D=[],B=[];for(let T=0;T<=v;T++)B.push(g(T/v));let L=0,O=B.map(([T,A],N)=>{let q=B[Ye(0,N-1)][0],V=B[ht(v,N+1)][0],j=V.clone().sub(q).normalize(),U=A.clone().addScaledVector(j,-A.dot(j)).normalize();return[T,j,U,j.clone().cross(U)]}),H=B.reduce((T,A,N)=>T+(N?A[0].distanceTo(B[N-1][0]):0),0),P=(T,A)=>{let[N,q,V,j]=O[T],[U,oe]=_?_(T/v):[b,S],ne=[],ee=ht(M,U*.8,oe*.8),Q=A?ee*.45:0;for(let le=0;le<4;le++)for(let ue=0;ue<=z;ue++){let ae=(le+ue/z)*ya/2,ve=[1,-1,-1,1][le],Z=[1,1,-1,-1][le],J=Xs(ae),G=$n(ae),F=ve*(U-ee-Q)+J*ee,Y=Z*(oe-ee-Q)+G*ee,fe=N.clone().addScaledVector(V,F).addScaledVector(j,Y),pe=V.clone().multiplyScalar(J).addScaledVector(j,G).addScaledVector(q,A*.8).normalize();ne.push(t(m(fe),m(pe,1),[L-H/2,F,Y,y],[U,oe,H/2,h(fe,pe)]))}return ne},I=ht(.0035,H/v*.3);for(let T=0;T<=v;T++)if(T&&(L+=B[T][0].distanceTo(B[T-1][0])),T===0&&k[0])D.push(P(0,-1)),O[0][0]=O[0][0].clone().addScaledVector(O[0][1],I),D.push(P(0,0));else if(T===v&&k[1]){let A=O[v][0].clone();O[v][0]=A.clone().addScaledVector(O[v][1],-I),D.push(P(v,0)),O[v][0]=A,D.push(P(v,1))}else D.push(P(T,0));for(let T=0;T+1<D.length;T++)for(let A=0;A<R;A++)p(D[T][A],D[T][(A+1)%R],D[T+1][(A+1)%R],D[T+1][A]);for(let T of[0,1])if(k[T]){let A=D[T?D.length-1:0],[N,q]=O[T?v:0],V=q.clone().multiplyScalar(T?1:-1),j=t(m(N),m(V,1),[(T?1:-1)*H/2,0,0,y],[b,S,H/2,h(N,V)]);for(let U=0;U<R;U++)T?n.push(j,A[U],A[(U+1)%R]):n.push(j,A[(U+1)%R],A[U])}}let w=Ue(0,0,1),x=Ue(0,1,0);{let y=[[-1.293,.292],[-1.288,.24],[-1.27,.18],[-1.236,.092],[-1.18,.008],[-1.1,-.048],[-1,-.084],[-.86,-.112],[-.66,-.138],[-.44,-.158],[-.22,-.172],[0,-.178],[.22,-.172],[.44,-.158],[.66,-.138],[.84,-.114],[.96,-.092],[1.052,-.052],[1.128,.012],[1.194,.102],[1.24,.19],[1.272,.27],[1.29,.335],[1.3,.392]],v=y.length-1,g=M=>{let k=ht(v-1e-6,M*v),h=Fl(k),_=k-h,z=D=>y[Ye(0,ht(v,D))];return[0,1].map(D=>rm(z(h-1)[D],z(h)[D],z(h+1)[D],z(h+2)[D],_))},b=M=>.026+.012*Ye(0,ht(1,(io(M)-.8)/.3)),S=M=>{let k=g(Ye(0,M-.01)),h=g(ht(1,M+.01)),_=wa(h[0]-k[0],h[1]-k[1]);return[-(h[1]-k[1])/_,(h[0]-k[0])/_]};u(d(em,0),e?40:70,M=>{let k=g(M),h=S(M),_=b(k[0]);return[Ue(k[0]+h[0]*_,k[1]+h[1]*_,0),w]},.0175,.03,{r:.006,h:M=>[.0175+.002*Ye(0,io(M-.5)*2-.93)/.07,b(g(M)[0])]});for(let M of[1,-1])u(d(em,M>0?1:2),9,k=>{let h=M>0?1:0,_=k*5.9+.05,z=on(h,_);return[Ue(z[0]-M*(.04-.006*k),z[2]+.012*(1-k),0),w]},.023,.016,{r:.004,shade:k=>l(k.x,k.y)})}[-.855,-.665,-.475,-.285,-.095,.095,.285,.475,.665,.855].forEach((y,v)=>{let g=Cl(y);u(d(Zd,v),e?18:30,b=>{let S=b*2-1,M=io(S)*5.88,k=Ys(g,M,jn+.0085);if(M<.9){let h=Ys(g,.9,jn+.0085);k.y=Ye(k.y,h.y)}return k.z*=px(S)||1,io(S)<.02&&(k.z=0),[k,Ue(1,0,0)]},.0115,.0062,{r:.003,caps:[0,0],shade:b=>l(b.x,b.y)})}),[[0,.83],[.106,.7],[-.106,.69],[.212,.47],[-.212,.48]].forEach(([y,v],g)=>{let b=S=>-.0585+.078*S*S+.002*$n(g*2.1);u(d(xx,g),e?6:12,S=>{let M=(S*2-1)*v;return[Ue(M+.008*$n(g*3),b(M),y*(1-.1*(M/v)**2)),w]},.048,.0065,{r:.0035,shade:(S,M)=>l(S.x,S.y+.03)*(M.y<-.3?.5:1)*(1-.22*Ye(0,(io(S.z)-.2)/.06))})});for(let y of[1,-1])u(d(Zd,y>0?10:11),e?10:18,v=>{let g=(v*2-1)*.74,b=Cl(g),S=3,M=6;for(let h=0;h<18;h++){let _=(S+M)/2;on(b,_)[2]<.029?S=_:M=_}let k=Ys(b,S,jn+.021);return k.y=.029,k.z*=y,[k,x]},.0125,.0065,{r:.003,shade:v=>l(v.x,v.y)});for(let y of[1,-1]){let v=Cl(y*vt.x),g=4,b=6;for(let M=0;M<18;M++){let k=(g+b)/2;on(v,k)[2]<vt.y?g=k:b=k}let S=Ys(v,g,jn+.004).z;u(d(tm,y>0?1:0),12,M=>[Ue(y*vt.x,vt.y+.003*Xs((M-.5)*ya),(M*2-1)*S),Ue(1,0,0)],vt.w,vt.t,{r:.006,shade:(M,k)=>(k.y<-.3?.42:1)*(1-.34*Ye(0,(io(M.z)-.28)/.13))});for(let M of[1,-1]){let k=ba(y*vt.x);u(d(tm,2+(y>0?2:0)+(M>0?1:0)),6,h=>{let _=h*ya/2,z=k[2]-vt.y-.012;return[Ue(y*vt.x,vt.y+vt.t+.004+z*(1-Xs(_))*.92,M*(S-.004-.07*(1-$n(_))+.01*h)),Ue(1,0,0)]},.0095,.009,{r:.003,h:h=>[.0095,.007+.009*$n(h*ya)],shade:()=>.86})}}for(let y of[1,-1]){let v=(g,b,S)=>{let M=g,k=bo(6,M),h=_a(M,5.9),_=wa(h.x,h.z)||1,z=Ue(h.x/_,0,h.z/_);return Ue(k[0]+z.x*b,k[2]+S,Ye(.012,k[1]+z.z*b)*y)};u(d(Jd,y>0?0:1),e?30:54,g=>{let b=_a(g,5.9),S=wa(b.x,b.z)||1;return[v(g,-.0145,.0275),Ue(b.x/S,.12,y*b.z/S)]},.0295,.0265,{r:.007,shade:(g,b)=>{let S=b.z*y<-.3;return b.y<-.4?.5:S?.74:1}}),u(d(gx,y>0?0:1),e?30:54,g=>{let b=_a(g,5.8),S=wa(b.x,b.z)||1;return[v(g,.0065,-.0165),Ue(0,1,0).addScaledVector(Ue(b.x/S,0,y*b.z/S),-.12)]},.0125,.0085,{r:.006,shade:(g,b)=>b.y<-.4?.72:1})}for(let[y,v,g]of[[1,.945,1.225],[-1,.93,1.262]]){let b=e?5:9,S=e?4:8,M=_=>Ye(.003,ba(y*_)[1]-.03),k=(_,z)=>ba(y*_)[2]+.03+.008*(1-z*z),h=[];for(let _=0;_<=b;_++){let z=v+(g-v)*_/b,R=[];for(let D=0;D<=S;D++){let B=D/S*2-1,L=_===0?.035*(1-B*B):.035*(1-B*B)*(1-_/b)**2;R.push(t(m(Ue(y*(z+L),k(z,B),B*M(z))),m(Ue(0,1,.06*B).normalize(),1),[y*(z+L),B*M(z),0,d(om,y>0?0:1)],[M(z),1,1.3,1-.3*Ye(0,io(B)-.72)/.28]))}h.push(R)}for(let _=0;_<b;_++)for(let z=0;z<S;z++)p(h[_][z],h[_][z+1],h[_+1][z+1],h[_+1][z],y<0);u(d(om,y>0?2:3),e?6:12,_=>{let z=_*2-1;return[Ue(y*(v+.035*(1-z*z)),k(v,z)-.01,z*(M(v)+.006)),x]},.0125,.007,{r:.004,shade:(_,z)=>z.y<-.3?.5:.95})}for(let y of[1,-1]){let g=ba(.15),b=g[2]+.054,S=y*(g[1]-.016);u(d(Jd,y>0?2:3),4,k=>[Ue(.15+(k-.5)*.17,b+.0045,S),w],.023,.0085,{r:.005});let M=k=>{let h=(k-.5)*1.36*ya;return Ue(.15+.024*$n(h)*(1+.1*io(k-.5)*2),b+.052-.03*Xs(h),S)};u(d(nm,0),e?9:16,k=>[M(k),w],.0052,.0046,{r:.0044}),u(d(nm,1),2,k=>[Ue(.15,b+.008+.016*k,S),w],.0064,.0064,{r:.006})}return am.forEach(([y,v,g,b],S)=>u(d(yx,S),e?9:22,M=>[Ue(y+(g-y)*M,sm+.002*$n(M*3.1),v+(b-v)*M),w],.015,.015,{r:.0145,shade:(M,k)=>k.y<-.5?.55:1,h:M=>{let k=Ye(0,ht(1,(M-.7)/.13)),h=k*k*(3-2*k),_=Ye(0,(M-.965)/.035);return[(.0125+.0025*ht(1,M/.08))*(1-h)+.05*h*(1-.22*_*_),.015*(1-h)+.0052*h]}})),o()}var tn=e=>{let t=String(+e.toFixed(5));return e<0?"("+(/\./.test(t)?t:t+".")+")":/\./.test(t)?t:t+"."},Mx=[.17,-.92],lm=Yd+`
uniform float uBoatLow, uBoatNone;
float halfBreadth(float x){ float q=max(0.,1.-x*x/1.5876); return .4985*pow(q,.8); }

float shadeInBoat(vec3 at,float kind){
  vec2 lean=vec2(${Mx.map(tn)}), wave=.0050*(vec2(bnNoise(at.xz*17.),bnNoise(at.zx*15.+7.))-.5)+.0024*(vec2(bnNoise(at.xz*61.+3.),bnNoise(at.zx*57.+11.))-.5), p=at.xz+wave; float in_=-1.;
  float top=.150+.070*at.x*at.x, up=top-at.y; if(up>.012&&kind!=1.&&kind!=5.&&kind!=9.){ vec2 q=p-lean*up; in_=max(in_,q.y-(halfBreadth(q.x)-.046)); }
  up=${tn(vt.y+vt.t)}-at.y; if(up>.030&&kind!=1.){ vec2 q=p-lean*up; in_=max(in_,min(${tn(vt.w)}-abs(abs(q.x)-${tn(vt.x)}),halfBreadth(q.x)-abs(q.y))); }
  up=.150+.110*at.x*at.x-at.y; if(up>.030&&kind!=1.&&kind!=5.&&kind!=9.){ vec2 q=p-lean*up; float w=q.y/max(.05,halfBreadth(q.x)); in_=max(in_,abs(q.x)-.935-.035*(1.-w*w)); }
  up=${tn(sm)}-at.y; if(up>.006&&kind!=11.&&kind!=1.){ vec2 q=p-lean*up;
    ${am.map(([e,t,n,o])=>`{ float f=(q.x-(${tn(e)}))/${tn(n-e)}; if(f>.0&&f<1.) in_=max(in_,mix(.0135,.049,smoothstep(.70,.83,f))-abs(q.y-(${tn(t)})-(${tn(o-t)})*f)); }`).join(`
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
`;var Ve={c:{value:new X(0,.02,0)},axis:{value:new ze(1,0)},level:{value:.02},heave:{value:0},roll:{value:0},pitch:{value:0},ready:!1};function cm(e,t={value:.02}){Ve.level=t,e.then(n=>{Ve.c.value.set(n.center[0],.02,n.center[1]);let o=0,r=[1,0];for(let i of n.polygon)for(let s of n.polygon){let c=s[0]-i[0],m=s[1]-i[1],p=c*c+m*m;p>o&&(o=p,r=[c,m])}Ve.axis.value.set(r[0],r[1]).normalize(),Ve.ready=!0}).catch(()=>{})}var Fr=e=>2*Math.PI/e;function fm(e,t=Ve.level.value){Ve.heave.value=t-.02+.02*Math.sin(e*Fr(4.3))+.008*Math.sin(e*Fr(3.1)+1.3),Ve.roll.value=.021*Math.sin(e*Fr(4.7)+.7)+.009*Math.sin(e*Fr(3.3)),Ve.pitch.value=.012*Math.sin(e*Fr(3.9)+2)+.005*Math.sin(e*Fr(5)+.4)}function um(e,t,n){t.updateWorldMatrix(!0,!1);let o=n&&$d(t),r={value:t.matrixWorld.clone().invert()},i=e.onBeforeCompile;e.onBeforeCompile=s=>{i&&i.call(e,s),Object.assign(s.uniforms,{uBoatC:Ve.c,uBoatAxis:Ve.axis,uBoatHeave:Ve.heave,uBoatRoll:Ve.roll,uBoatPitch:Ve.pitch,uBoatInv:r}),o&&Object.assign(s.uniforms,{uEye:{value:o.eye},uSag:{value:o.sag},uTie:{value:o.tie}}),n||Object.assign(s.uniforms,{uBoatSea:Ve.level,uWoodTile:nt,uBoatLow:vn,uBoatNone:Pt});let c=o?"varying vec3 vLay;":n?"":"varying vec4 vHull, vOak, vOakHalf; varying vec3 vPlank;";s.vertexShader=c+(o?"attribute vec3 cord; uniform vec3 uEye,uSag,uTie;":n?"":"attribute vec4 oak, oakHalf; uniform float uBoatSea;")+`uniform vec3 uBoatC; uniform vec2 uBoatAxis; uniform float uBoatHeave, uBoatRoll, uBoatPitch; uniform mat4 uBoatInv;
`+s.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
      {
        vec3 wpB = (modelMatrix * vec4(transformed, 1.0)).xyz;
        vec3 rB = wpB - uBoatC;
        vec2 across=vec2(-uBoatAxis.y,uBoatAxis.x);
        vec3 spin=vec3(uBoatRoll*uBoatAxis+uBoatPitch*across,0.).xzy;
        ${o?jd:n?`
          rB+=(cross(spin,rB)+vec3(0.,uBoatHeave,0.))*(1.-smoothstep(.9,2.4,length(rB.xz)));`:`
          vHull.xy=vec2(dot(rB.xz,uBoatAxis),dot(rB.xz,across));
          vHull.w=rB.y; vOak=oak; vOakHalf=oakHalf;
          { vec3 nB=mat3(modelMatrix)*normal; vPlank=vec3(dot(nB.xz,uBoatAxis),nB.y,dot(nB.xz,across)); }
          rB+=cross(spin,rB)+vec3(0.,uBoatHeave,0.);
          vHull.z=rB.y+uBoatC.y-uBoatSea;
          transformedNormal+=cross(mat3(viewMatrix)*spin,transformedNormal);`}
        transformed = (uBoatInv * vec4(rB + uBoatC, 1.0)).xyz;
      }`),s.fragmentShader=c+(n?"":gr+lm)+s.fragmentShader.replace("#include <opaque_fragment>",(o?Kd:n?"":"outgoingLight=boatPaint(vOak,vOakHalf,vHull,normalize(vPlank));")+`
#include <opaque_fragment>`)},e.customProgramCacheKey=()=>"boat-worn-"+(o?"mooring":n?"rope":"hull-brushed")}var{sin:nn,cos:Qs,PI:zx,abs:Zs,min:kx,max:Tx}=Math,Bo=(e,t,n)=>new X(e,t,n),Il=zx*2,Xt={s:[-2.735,2.7],t:.446,top:.342,thick:.058},Wo={t:.335,w:.083,y:[.118,.283]},Ot={t:.372,w:.078,y:[.34,.418]},Po={r:.086,top:.876,foot:-1.25},No={r:.097,top:.868,tie:.735},ql={s:.092,t:.052,foot:-1.15},oo={s:.128,w:.04,y:[.04,.116],t:.7},_n={s:-2.894,w:.146,t:.392,top:.186},mm=200,Gl=150,Ul=100,Rx=()=>{let e=[],[t,n]=Xt.s,o=29,r=t,i=Array.from({length:o},(m,p)=>.15+.062*xn(p+3)),s=Array.from({length:o-1},(m,p)=>.007+.01*xn(p+71)),c=(n-t-s.reduce((m,p)=>m+p,0))/i.reduce((m,p)=>m+p,0);return i.forEach((m,p)=>{e.push({s:r+m*c/2,w:m*c/2,k:p}),r+=m*c+(s[p]||0)}),e};function pm(e=!1){let{piece:t,bolt:n,put:o,index:r,mesh:i}=xr(Bo(1,1,1),e,mm),[s,c]=it.centre,[m,p]=it.axis,d=Bo(m,0,p),l=Bo(-p,0,m),f=Bo(0,1,0),a=(v,g,b)=>Bo(s+m*v-p*g,b,c+p*v+m*g),u=1;for(let v of[-1,1])t(u++,a(Xt.s[0]+.035,v*Wo.t,(Wo.y[0]+Wo.y[1])/2),a(Xt.s[1]-.04,v*Wo.t,(Wo.y[0]+Wo.y[1])/2),f,(Wo.y[1]-Wo.y[0])/2,Wo.w,{rows:14,r:.012,dark:(g,b)=>g>.02?.62:b*v>0?.8:.92});u=10;for(let{s:v,w:g,k:b}of Rx()){let S=h=>xn(b*7+h)-.5,M=Xt.top-Xt.thick/2+.004*S(1),k=Xt.t;t(u++,a(v+.006*S(2),-k+.02*S(3),M+.003*S(4)),a(v-.006*S(2),k+.02*S(5),M-.003*S(4)),d,g,Xt.thick/2,{rows:9,r:.009,dark:(h,_,z,R)=>Zs(z)>k-.014?.5:(Zs(R)>.5?.5:1)*(_>0?.55:1)})}u=50;for(let v of[-1,1]){let g=v<0?.42:-.36,b=(Ot.y[0]+Ot.y[1])/2;for(let[S,M]of[[Xt.s[0]-.012,g-.004],[g+.004,Xt.s[1]+.012]]){let k=xn(u*3)-.5;t(u++,a(S,v*Ot.t+.006*k,b),a(M,v*Ot.t-.006*k,b+.003*k),l,Ot.w,(Ot.y[1]-Ot.y[0])/2,{rows:16,r:.013,dark:(_,z)=>z>.01?.66:1});let h=Math.round((M-S)/.85);for(let _=0;_<h;_++)n(a(S+(M-S)*(_+.5)/h+.05*(xn(u*5+_)-.5),v*Ot.t,Ot.y[1]-6e-4),f,u*9+_-450)}}u=60;for(let v of[-1,1])for(let g of[-1,1])t(u++,a(v*it.end[0],g*it.end[1],ql.foot),a(v*it.end[0],g*it.end[1],Wo.y[0]+.004),d,ql.s,ql.t,{rows:6,r:.012,dark:(b,S,M)=>M>.52?.62:1});for(let v of[-1,1])t(u++,a(v*oo.s,-oo.t-.012*v,(oo.y[0]+oo.y[1])/2),a(v*oo.s,oo.t-.01*v,(oo.y[0]+oo.y[1])/2),d,oo.w,(oo.y[1]-oo.y[0])/2,{rows:9,r:.01,dark:(g,b,S)=>Zs(S)<.44?.52:1});let w=60;for(let v of[-1,1])for(let g of[-1,1])n(a(v*(oo.s+oo.w-4e-4),g*it.middle,.078),d.clone().multiplyScalar(v),w++);u=66,t(u++,a(Xt.s[0]+.023,-.417,.112),a(Xt.s[0]+.023,.417,.112),f,.171,.02,{rows:4,r:.006,dark:v=>v>.15?.5:v<-.02?.7:.88}),t(u++,a(_n.s,-_n.t,_n.top-.12),a(_n.s-.008,_n.t-.012,_n.top-.124),d,_n.w,.12,{rows:4,r:.017,wear:1.4,dark:(v,g)=>v>_n.w-.03?.56:g>.02?.74:1}),u=Ul;let x=[[.01,-.006],[-.008,.01]];[-1,1].forEach((v,g)=>t(u++,a(0,v*it.middle,Po.foot),a(x[g][0],v*it.middle+x[g][1],Po.top-.02*g),d,Po.r,Po.r,{round:!0,taper:.045,rows:14,r:.014,dark:(b,S,M)=>{let k=(Po.foot+Po.top)/2+M;return k<.42&&k>.1&&S*v<0?.74:1}}));let[E,y]=it.mooring;t(u++,a(E,y,Po.foot),a(E-.004,y+.006,No.top),d,No.r,No.r,{round:!0,taper:.03,rows:14,r:.016,dark:(v,g,b)=>{let S=(Po.foot+No.top)/2+b;return Zs(S-No.tie+.03)<.075?.66:1}});{let g=e?40:76,b=e?5:8,S=No.r*.985+.0135*.82,M=2.62,k=Math.atan2(.48-y,2.645-E),h=[],_=0,z=null,R=null;for(let L=0;L<=g;L++){let O=L/g,H=k-O*M*Il,P=Bo(E+Qs(H)*(S+.004*nn(O*40)),y+nn(H)*(S+.004*nn(O*40)),No.tie-.003-O*M*.0135*1.92+.004*nn(H*2+1));h.push(P)}{let L=h[g],O=k-M*Il,H=Bo(Qs(O),nn(O),0),P=Bo(nn(O),-Qs(O),0);for(let I=1;I<=10;I++){let T=I/10;h.push(L.clone().addScaledVector(H,.016*nn(T*2.4)).addScaledVector(P,.04*nn(T*1.6)).add(Bo(0,0,-.19*T*(.45+.55*T))))}}let D=[];h.forEach((L,O)=>{let H=a(L.x,L.y,L.z),P=h[kx(O+1,h.length-1)],I=h[Tx(O-1,0)],T=a(P.x,P.y,P.z).sub(a(I.x,I.y,I.z)).normalize(),A=Bo(0,0,0);R=(R||f.clone()).addScaledVector(T,-(R||f).dot(T)).normalize(),A.crossVectors(T,R),z&&(_+=H.distanceTo(z)),z=H;let N=O===h.length-1,q=O>h.length-3?1.22:1;for(let V=0;V<b;V++){let j=V/b*Il,U=R.clone().multiplyScalar(Qs(j)).addScaledVector(A,nn(j));D.push(o(H.clone().addScaledVector(U,.0135*(N?.55:q)),U,[_,j,0,Gl],[.0135,.0135,1,O<g?.86:1]))}});for(let L=0;L+1<h.length;L++)for(let O=0;O<b;O++){let H=D[L*b+O],P=D[L*b+(O+1)%b],I=D[(L+1)*b+O],T=D[(L+1)*b+(O+1)%b];r.push(H,P,I,P,T,I)}let B=(h.length-1)*b;for(let L=1;L+1<b;L++)r.push(D[B],D[B+L+1],D[B+L])}return i()}var dm=[.04,-.92],Lx=`
uniform sampler2D uWoodTile; uniform float uPierLow, uPierNone, uPierHour;

float shadeOnBoards(vec2 q,float y){
  const vec2 lean=vec2(${dm[0]},${dm[1].toFixed(3)}); q+=.007*(vec2(bnNoise(q*13.),bnNoise(q.yx*11.+5.))-.5)+.003*(vec2(bnNoise(q*47.),bnNoise(q.yx*43.+5.))-.5);
  float up=${Ot.y[1].toFixed(3)}-y,in_=-1.; if(up>.010) in_=min(q.y-(${(Ot.t-Ot.w).toFixed(4)}+lean.y*up),${(Ot.t-Ot.w).toFixed(4)}-q.y);

  vec2 a=q-vec2(0.,${it.middle}); float t=clamp(dot(a,lean)/dot(lean,lean),0.,max(0.,${(Po.top-.02).toFixed(3)}-y)); if(q.y<${it.middle}) in_=max(in_,${Po.r}-length(a-lean*t));
  a=q-vec2(${it.mooring}); t=clamp(dot(a,lean)/dot(lean,lean),0.,max(0.,${No.top.toFixed(3)}-y)); if(q.y<${it.mooring[1]}) in_=max(in_,${No.r}+.012*step(abs(t-${(No.tie-Xt.top-.03).toFixed(3)}),.05)-length(a-lean*t));
  return in_;
}
vec3 pierWood(vec4 o,vec4 h,vec3 n,vec3 at,float sea){
  float id=floor(o.w+.5),px=max(length(dFdx(o.xyz)),length(dFdy(o.xyz))),near=1.-smoothstep(.0012,.0060,px),fine=1.-smoothstep(.0025,.0090,px),soft=max(.0008,.6*px),shade=mix(.42,1.,smoothstep(.2,1.,h.w));
  if(id>${mm-.5}){
    float a=o.z,rust=smoothstep(.52,.58,bnNoise(vec2(cos(a),sin(a))*o.y*150.+id*7.)),rim=smoothstep(.0190,.0200,o.y)*(1.-smoothstep(.0205,.0225,o.y));
    vec3 c=mix(vec3(.088,.070,.054),vec3(.104,.062,.036),rust)*(1.30-.40*smoothstep(.0,.020,o.y)); c=mix(c,vec3(.300,.215,.150),.6*near*smoothstep(.80,.86,dot(normalize(n),normalize(vec3(.62,.64,.45))))*step(o.y,.0180)); return c*(1.-.66*rim);
  }
  if(id>${Gl-.5}&&id<${Gl+.5}){
    float lay=(o.x*150.+o.y*3.)/6.2832+.34*bnNoise(vec2(o.x*21.,o.y*2.)),k=fwidth(lay),st=abs(fract(lay)-.5)*2.,far=smoothstep(.22,.60,k),w=max(.03,1.2*k),yarn=bnNoise(vec2(lay*9.+o.y*4.,o.y*7.-o.x*60.));
    float cleft=1.-smoothstep(.10,.10+w,st), back=smoothstep(.52-w,.52+w,st+.13*(yarn-.5)); vec3 c=vec3(.215,.132,.064)*(.84+.32*yarn); c=mix(c,vec3(.370,.250,.135)*(.88+.26*yarn),back*.8); c=mix(c,vec3(.052,.031,.022),cleft*.9);
    return mix(c,vec3(.225,.143,.074),far)*shade;
  }
  bool round_=id>${Ul-.5}&&id<${Ul+9.5}, plank=id>9.5&&id<49.5, kerb=id>49.5&&id<59.5;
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
`;function hm(e,t){let n=e.onBeforeCompile;e.onBeforeCompile=o=>{n.call(e,o),Object.assign(o.uniforms,{uPierSea:t,uWoodTile:nt,uPierLow:vn,uPierNone:Pt,uPierHour:mr}),o.vertexShader=`attribute vec4 oak, oakHalf; varying vec4 vOak, vOakHalf;
`+o.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vOak=oak; vOakHalf=oakHalf;`),o.fragmentShader=`uniform float uPierSea; varying vec4 vOak, vOakHalf;
`+df+gr+Lx+o.fragmentShader.replace("#include <opaque_fragment>",`outgoingLight=pierWood(vOak,vOakHalf,vSceneNormal,vSceneWorld,uPierSea);
#include <opaque_fragment>`)},e.customProgramCacheKey=()=>"pier-cut-planes"}function vm(e,t){let{geometry:n}=e,{position:o,normal:r}=n.attributes;e.updateWorldMatrix(!0,!1);let i=e.matrixWorld.elements;if(Math.abs(i[1])+Math.abs(i[9])+Math.abs(i[4])+Math.abs(i[6])>.001||i[5]<=0)return;let s=1.538,c=.31,m=s+c,p=0;for(let d=0;d<o.count;d++){let l=o.getY(d)*i[5]+i[13];if(l>m||l<s-.002)continue;let f=o.getX(d)*i[0]+o.getZ(d)*i[8]+i[12],a=o.getX(d)*i[2]+o.getZ(d)*i[10]+i[14],u=s-t(f,a)+.045;if(!(u<=0||u>.61)){if(o.setY(d,o.getY(d)-u*(m-l)/(c*i[5])),r){let w=r.getX(d),x=r.getY(d)/(1+u/c),E=r.getZ(d),y=1/Math.max(1e-4,Math.sqrt(w*w+x*x+E*E));r.setXYZ(d,w*y,x*y,E*y)}p++}}return p&&(o.needsUpdate=!0,r&&(r.needsUpdate=!0),n.boundingBox=null,n.computeBoundingSphere()),p}function gm(e,t,n,o,r,i){let s=e.position,c=e._root3q,m=o.elements,p=s.array,d=c.array;if(!(p instanceof Int16Array&&s.normalized&&d instanceof Int16Array))return()=>null;let l=s.isInterleavedBufferAttribute?s.data.stride:s.itemSize,f=s.offset||0,a=n.x/32767,u=n.y/32767,w=n.z/32767,x=m[0]/32767,E=m[5]/32767,y=m[10]/32767,v=r<=2.04?[2.04]:[1,4,8];function g(b,S,M,k,h,_,z){for(let R=b;R<S;R++){let D=t[R],B=t[R+1];if(D===B)continue;let L=d[D*4+3]*(8/32767);if(!L)continue;let O=m[12]+d[D*4]*x,H=m[13]+d[D*4+1]*E,P=m[14]+d[D*4+2]*y,I=(d[4*D]+32768>>11)*32+(d[4*D+2]+32768>>11),T=M[I];if(!T){T=new Float64Array(2+v.length*4);for(let ne=0;ne<T.length;ne+=2)T[ne]=1/0,T[ne+1]=-1/0;M[I]=T,T.number=k.push(T)-1}z[R-b]=T.number,h[0]=Math.min(h[0],O),h[2]=Math.min(h[2],P),_[0]=Math.max(_[0],O),_[2]=Math.max(_[2],P);let A=0,N=0,q=0,V=0,j=0,U=0;for(let ne=D*l+f,ee=B*l+f;ne<ee;ne+=l){let Q=p[ne],le=p[ne+2];A=Math.min(A,Q),N=Math.max(N,Q),q=Math.min(q,le),V=Math.max(V,le);let ue=p[ne+1];j=Math.min(j,ue),U=Math.max(U,ue)}let oe=u*Math.min(1,L);T[0]=Math.min(T[0],H+j*oe),T[1]=Math.max(T[1],H+U*oe);for(let ne=0;ne<v.length;ne++){let ee=Math.min(L,v[ne]),Q=2+ne*4;T[Q]=Math.min(T[Q],O+A*a*ee),T[Q+1]=Math.max(T[Q+1],O+N*a*ee),T[Q+2]=Math.min(T[Q+2],P+q*w*ee),T[Q+3]=Math.max(T[Q+3],P+V*w*ee)}}}return(b,S)=>{let M=[],k=v.map(()=>[]),h=[1/0,0,1/0],_=[-1/0,0,-1/0],z=new Uint16Array(S-b);g(b,S,[],M,h,_,z);for(let R of M)for(let D=0;D<v.length;D++){let B=new Ke,L=2+D*4;B.min.set(R[L]-.39,R[0]-.19,R[L+2]-.39),B.max.set(R[L+1]+.39,R[1]+.02,R[L+3]+.39),k[D].push(B)}return{min:h,max:_,groups:k,knobs:i,tileOf:z}}}var xm=e=>/^WEB_island_mat$|^WEB_HM_shore_/.test(e.material.name)||/^path_|step_stone$/.test(e.name),ym={path_shale:.08,path_grass:.07,rod_fittings:.08},Ea=[],Ir=new po;function wm(e){return Ea.length=0,e.traverse(t=>{t.isMesh&&(ym[t.name]||t.userData.within)&&Ea.push(t)}),Ea}function Vl(e,t,n){let o=e.geometry;return o.boundingSphere||o.computeBoundingSphere(),Ir.copy(o.boundingSphere).applyMatrix4(e.matrixWorld),e.userData.within?Math.hypot(Ir.center.x-t.x,Ir.center.z-t.z)-Ir.radius>e.userData.within:Ir.center.distanceTo(t)-Ir.radius>ym[e.name]*n}function bm(e,t,n,o=()=>null,r=()=>[],i=null,s=()=>null,c=()=>null){let m=new ke,p=new Lt,d=[],l=new ke,f=new Lt,a=new X,u=new ze,w=0,x=[];function E(_,z,R,D){let B=x[w-1]||={at:new ke().makeScale(0,0,0),look:null,block:null,bank:null,n:0};return z&&B.look&&B.at.equals(_)&&B.block===R&&B.bank===D&&(!R||R.solid)||(B.n++,B.at.copy(_),B.look=z,B.block=R,B.bank=D),B.n}let y=_s(new ke),v=new Map;function g(_,z){if(!_||!z)return _||z||null;let R=v.get(z);return(!R||R.bank!==_)&&v.set(z,R={bank:_,hides:D=>_.hides(D)||z.hides(D)}),R}function b(){for(;d.length;)d.pop().isolaOccluded=!1}function S(_,z=!1){if(i)for(let R of i.bodies)R.mesh.isolaRanges=!z&&_>0&&R.shown?.[_-1]||null;for(let R of t)R.mesh.isolaRanges=_>0&&R.runs?.[_-1]?.live?R.runs[_-1]:null}let M=e.onBeforeRender,k=e.onAfterShadows,h=e.onAfterRender;return e.onBeforeRender=function(_,z,R){M.apply(this,arguments),w++;let D=n.bladeView!==!1&&!n.lodRangeOff&&R.isPerspectiveCamera&&!R.isArrayCamera;D&&p.setFromProjectionMatrix(m.multiplyMatrices(R.projectionMatrix,R.matrixWorldInverse));let B=D&&n.houseHides!==!1?o(R):null,L=D&&n.bankHides!==!1?c(R):null,O=g(L,B),H=n.bankBodies!==!1&&L?.things||null,P=D&&i?s(R):null,I=E(m,D,B,L);for(let N of t){let{mesh:q,c:V,width:j}=N;if(!V.cells)continue;let U=(N.runs||=[])[w-1]||={starts:new Int32Array(V.cells.first.length),counts:new Int32Array(V.cells.first.length),count:0,live:!1};if(U.live=!n.lodRangeOff,!U.live||!q.visible||q.isolaOccluded)continue;let oe=V.cells.groups[j];(U.sight!==I||U.boxes!==oe||U.culled!==q.frustumCulled||!$f(U.pass,N.pass))&&(jf(N,oe,D&&q.frustumCulled?p:null,q.frustumCulled?O:null,U),U.sight=I,U.boxes=oe,U.culled=q.frustumCulled,U.pass=N.pass),!U.count&&D&&q.frustumCulled&&(q.isolaOccluded=!0,d.push(q))}let T=null;if(i)for(let N of i.bodies){let{mesh:q}=N,V=N.shown||=[];D&&N.frame&&N.frame!==T&&(T=N.frame,f.setFromProjectionMatrix(l.copy(N.frame).invert().premultiply(m)),_?.getDrawingBufferSize&&n.roomLevels!==!1?(a.setFromMatrixPosition(R.matrixWorld).applyMatrix4(N.frame),a.grain=Xf.px/(.5*R.projectionMatrix.elements[5]*_.getDrawingBufferSize(u).y)):a.grain=0),D&&q.userData.early&&q.visible&&q.onBeforeRender(_,z,R);let j=D&&n.bodyRuns!==!1&&q.visible&&!q.isolaOccluded?i.pass(N,w-1,N.frame?f:p,N.indoors?P:g(N.frame||xm(q)?null:H,N.house&&B?.solid?n.houseSelf===!1?null:B.self||null:B),N.frame?a:null,P||B&&!B.solid?0:I):null;V[w-1]=j,j&&!j.count&&(q.isolaOccluded=!0,d.push(q))}if(D&&Ea.length&&_?.getDrawingBufferSize&&n.faint!==!1){a.setFromMatrixPosition(R.matrixWorld);let N=.5*Math.abs(R.projectionMatrix.elements[5])*(_.getRenderTarget()?.height||_.getDrawingBufferSize(u).y);for(let q of Ea)q.visible&&!q.isolaOccluded&&Vl(q,a,N)&&(q.isolaOccluded=!0,d.push(q))}let A=g(H,B?.solid?B:null);if(A)for(let{mesh:N,drift:q}of r())(A===B||!xm(N))&&N.visible&&!N.isolaOccluded&&N.geometry.boundingBox&&A.hides(y.local(N,q))&&(N.isolaOccluded=!0,d.push(N));S(w,!0)},e.onAfterShadows=function(){b(),S(w),k&&k.apply(this,arguments)},e.onAfterRender=function(){h&&h.apply(this,arguments),w=Math.max(0,w-1),S(w)},()=>{b(),w=0,S(0)}}var Ax=e=>e!==0&&(e&1)===0,Sm=(e,t)=>e?t?Math.max(2,e&-2):e|1:0,_m=(e,t,n)=>(e===4||e===6)&&t.length===(e-2)*3&&n.startsWith(t.join()+",");function Em(e,t,n,o,r,i){if(e.getY(t+n-1)===e.getY(t)&&e.getX(t+n-1)===e.getX(t))return 0;let s=o+Math.min(e.getY(t),e.getY(t+1))*i.y-r;if(!(s>.05&&s<.8))return 0;for(let c=t;c<t+2;c++)e.setY(c,e.getY(c)-(s+.02)/i.y);return s}function Mm(e,t,n,o,r){let i=1/0,s=-1/0;for(let m=t;m<t+n;m++){let p=e.getY(m);p<i&&(i=p),p>s&&(s=p)}let c=o+i*r;return c>.03&&c<1&&(s-i)*r>.02?c+.02:0}function zm(e,t,n,o,r){if(!(o>.05&&o<1))return 0;let i=1/0,s=-1/0;for(let c=t;c<t+n;c++){let m=e.getY(c);m<i&&(i=m),m>s&&(s=m)}if(o+i*r>.06||(s-i)*r<.02)return 0;for(let c=t;c<t+n;c++)e.setY(c,e.getY(c)+o/r);return o}function km(e,t,n){let o=r=>Math.max(-32767,Math.min(32767,Math.round(r)));for(let r=0;r<t.length;r++){let i=3*(t[r]+n[r]-2),s=i+3,c=i-6,m=i-3,p=0,d=0;for(let f=0;f<3;f++){let a=e[i+f]+e[s+f]-e[c+f]-e[m+f],u=e[s+f]-e[i+f];p+=a*a/4,d+=u*u}let l=Math.min(.8,.9*Math.sqrt(d)/Math.max(1,Math.sqrt(p)));for(let f=0;f<3;f++){let a=(e[i+f]+e[s+f])/2,u=a+l*(a-(e[c+f]+e[m+f])/2),w=.03*(e[s+f]-e[i+f]);e[i+f]=o(u-w),e[s+f]=o(u+w)}}}var Hx=.27,Dx=.23,$l=.22;function Tm(e,t,n,o){let r=0,i=[0,0,0,0];for(let s=n;s<o;){if(!Ax(t[s*4+3])){s++;continue}let c=s*3;s+=8;let m=0,p=0,d=!1,l=0,f=0,a=0,u=0,w=0,x=0;for(let b=0;b<4;b++){let S=c+b*6,M=e[S+3]-e[S],k=e[S+4]-e[S+1],h=e[S+5]-e[S+2],_=(e[S]+e[S+3])/2,z=(e[S+1]+e[S+4])/2,R=(e[S+2]+e[S+5])/2;i[b]=Math.sqrt(M*M+k*k+h*h),i[b]>p&&(p=i[b]),b&&(m+=Math.sqrt((_-u)**2+(z-w)**2+(R-x)**2),M*l+k*f+h*a<0&&(d=!0)),l=M,f=k,a=h,u=_,w=z,x=R}if(!m||!d&&p<=Hx*m&&i[3]<=$l*1.6*p)continue;r++;let E=Math.min(1,Dx*m/p),y=0,v=0,g=0;for(let b=0;b<4;b++){let S=c+b*6,M=(e[S+3]-e[S])*y+(e[S+4]-e[S+1])*v+(e[S+5]-e[S+2])*g<0?-1:1,k=M*.5*E*(b===3&&i[3]>$l*p?$l*p/i[3]:1);for(let h=0;h<3;h++){let _=(e[S+h]+e[S+h+3])/2,z=k*(e[S+h+3]-e[S+h]);e[S+h]=Math.round(_-z),e[S+h+3]=Math.round(_+z)}y=e[S+3]-e[S],v=e[S+4]-e[S+1],g=e[S+5]-e[S+2]}}return r}async function Rm(e,t,n,o){let r=new Uint32Array(e.count+1),i=new Uint16Array(e.count),s=0;for(let c=0;c<e.count;c++){c&&!(c&16383)&&await o();let m=e.getX(c);r[c+1]=r[c]+m,i[c]=Math.round(t.getX(c)*65535),(!n||i[c]<32768||i[c]===65535)&&(s+=m)}return{fileStart:r,bph:i,capacity:s}}async function Lm(e,t,n,o,r=!1){let i=e.position,s=e.color,c=e._height4;if(Object.keys(e).length!==3||!i?.normalized||!s?.normalized||!c?.normalized||i.itemSize!==3||s.itemSize!==3||c.itemSize!==4||i.data?.stride!==4||s.data?.stride!==4||i.offset||s.offset||c.isInterleavedBufferAttribute||i.count!==s.count||i.count!==c.count||!(i.array instanceof Int16Array&&s.array instanceof Uint8Array&&c.array instanceof Uint8Array))return null;let m=i.array,p=s.array,d=c.array,l=t.length-1,f=t[l],a=r||f===i.count,u=a?m:new Int16Array(3*f),w=a?p:new Uint8Array(4*f);function x(E,y){let v=3*t[E],g=4*t[E];for(let b=E;b<y;b++){let S=4*t[b+1];for(let M=4*n[b];g<S;M+=4)u[v++]=m[M],u[v++]=m[M+1],u[v++]=m[M+2],w[g++]=p[M],w[g++]=p[M+1],w[g++]=p[M+2],w[g++]=d[M]}}for(let E=0;E<l;E+=8192)E&&await o(),x(E,Math.min(E+8192,l));return{position:new be(u.subarray(0,3*f),3,!0),paint(E,y,v){let g=new Ec(w.subarray(4*y,4*v),4);E.setAttribute("color",new ea(g,3,0,!0)),E.setAttribute("_height4",new ea(g,1,3,!0))}}}var Bx=2.823529411764706,Wx=2,Px=130,jl=e=>(e=Math.imul(e^e>>>15,739982445),e=Math.imul(e^e>>>12,695872825),((e^e>>>15)>>>0)/4294967296);function Am(e,t,n=0,o=65536){let{nb:r,cnt:i,pat:s,root:c,phase:m,pos:p,hf:d,col:l}=e,f=new Uint32Array(r+1),a=new Map,u=new Map;for(let b=0;b<r;b++)f[b+1]=f[b]+i[b];let w=b=>s[b]*16+i[b],x=(b,S)=>(b+512)*1024+S+512,E=b=>[c[b*3]*1,c[b*3+2]*.68];for(let b=0;b<r;b++)if(m[b]<t){let[S,M]=E(b),k=x(Math.floor(S/256),Math.floor(M/256)),h=a.get(k);h||a.set(k,h=[]),h.push(b),h=u.get(w(b)),h||u.set(w(b),h=[]),h.push(b)}let y=new Float32Array(r);for(let b=0;b<r;b++)if(m[b]<t){let S=255;for(let M=f[b];M<f[b+1];M++)S=Math.min(S,d[M*4]);y[b]=S*Bx}let v=(b,S,M)=>{let k=c[b*3+1]*.033,h=Math.floor(S/256),_=Math.floor(M/256),z=0,R=0;for(let D=h-1;D<=h+1;D++)for(let B=_-1;B<=_+1;B++)for(let L of a.get(x(D,B))||[]){if(y[L]>600)continue;let O=c[L*3]*1-S,H=c[L*3+2]*.68-M,P=1/(O*O+H*H+900);z+=P*(c[L*3+1]*.033-y[L]),R+=P}return R?k-z/R:0},g=0;for(let b=0;b<r;b++){if(m[b]<t||m[b]>=o)continue;let[S,M]=E(b),k=jl(n+b),h=jl(n+b+1540483477),_=k*6.283185307179586,z=380+380*h,R=S+z*Math.cos(_),D=M+z*Math.sin(_),B=w(b),L=-1,O=1/0,H=Math.floor(R/256),P=Math.floor(D/256),I=v(b,S,M);if(I>Px)continue;for(let U=0;U<=3&&(U-1)*256<O;U++)for(let oe=H-U;oe<=H+U;oe++)for(let ne=P-U;ne<=P+U;ne++)if(Math.max(Math.abs(oe-H),Math.abs(ne-P))===U)for(let ee of a.get(x(oe,ne))||[]){if(w(ee)!==B)continue;let Q=Math.hypot(c[ee*3]*1-R,c[ee*3+2]*.68-D)+Wx*Math.abs(y[ee]-I);Q<O&&(O=Q,L=ee)}if(L<0){let U=u.get(B);if(!U)continue;L=U[Math.floor(h*U.length)]}let T=(jl(n+b+461845907)-.5)*.9,A=Math.cos(T),N=Math.sin(T),q=f[b]*4,V=f[L]*4,j=i[b]*4;for(let U=0;U<j;U+=4){let oe=p[V+U],ne=p[V+U+2];p[q+U]=Math.round(A*oe+N*ne),p[q+U+1]=p[V+U+1],p[q+U+2]=Math.round(A*ne-N*oe),d[q+U]=d[V+U],l[q+U]=l[V+U],l[q+U+1]=l[V+U+1],l[q+U+2]=l[V+U+2]}g++}return g}var Ql="ISOLA_meadow_codec",Nx=843271497,Xl=11,Js=1<<Xl,Hm=1<<23,ei=64,Yl=ei+88,Ox=0,Cx=1,Fx=11,Ix=12,qx=13,Gx=14,Ux=24,Pm=32,Nm=Pm+128,Om=Nm+64,Cm=Om+48,Dm=Cm+8;var Bm=e=>e>>>1^-(e&1),Vx=255/720,Fm=8192,ai=32768,$x=e=>{let t=Math.imul(e^e>>>16^1013904242,73244475);return t=Math.imul(t^t>>>15,739982445),t^=t>>>14,(t>>>8)%65535};function ti(e,t,n){e[t]=n-.5,e[t+1]=n+.5}function ni(e,t,n,o){return Math.round((n-(e[t]+e[t+1])*.5)*o)}function oi(e,t,n,o,r){let i=ni(e,t,n,r),s=n-.5-i*o,c=n+.5-i*o,m=s>e[t]?s:e[t],p=c<e[t+1]?c:e[t+1];return m<p?(e[t]=m,e[t+1]=p,!0):(e[t]=s,e[t+1]=c,!1)}var jx=(e,t)=>e>>t&1&&e>>t+1===0;function Kl(e,t,n,o,r,i,s){let c=new Float64Array(2),m=!1;for(let p=0;p<n;p++){if(jx(s,p))continue;if(!m){ti(c,0,e[(t+p)*4+o]),m=!0;continue}let d=e[(t+p)*4+o],l=ni(c,0,d,i),f=Math.round(l*r+c[0]),a=Math.round(l*r+c[1]);if(d!==f&&(d!==a||a===f)||!oi(c,0,d,r,i))return 0}return 1}function Kx(e,t,n){let o=255;for(let i=0;i<n;i++)e[(t+i)*4]<o&&(o=e[(t+i)*4]);let r=0;for(let i=0;i<n;i++)e[(t+i)*4]===o&&(r|=1<<i);return r}function Xx(e,t,n,o){let{nb:r,cnt:i,pat:s,root:c}=n,m=0,p=0,d=0;for(let f=0;f<r;f++){if(o.upTo&&n.phase[f]>=o.upTo)continue;let a=i[f]=e.res(Ox,8,i[f]);s[f]=e.res(Cx+(a<9?a:9),0,s[f]),m=c[f*3]=e.res(Fx,m,c[f*3]),p=c[f*3+1]=e.res(Ix,p,c[f*3+1]),d=c[f*3+2]=e.res(qx,d,c[f*3+2])}let l=new Uint32Array(r+1);for(let f=0;f<r;f++)l[f+1]=l[f]+i[f];Wm(e,n,o,l,!0),t&&Wm(t,n,o,l,!1)}function Wm(e,t,n,o,r){let{nb:i,cnt:s,pat:c,phase:m,pos:p,hf:d,col:l}=t,f=e.enc,a=n.w,u=n.cw,w=n.cs,x=[n.step[0],n.step[2],n.step[1]],E=x.map(_=>1/_),y=new Float64Array(24),v=new Float64Array(32),g=new Float64Array(6),b=new Float64Array(3),S=[];for(let _ of Object.keys(a)){let z=new Float64Array(256);a[_].forEach((R,D)=>{R&&R.forEach((B,L)=>B.forEach((O,H)=>{z[(D*4+L)*8+H]=O}))}),S[_]=z}let M=128,k=128,h=128;for(let _=0;_<i;_++){if(m[_]<Fm!==r)continue;let z=o[_],R=s[_],D=c[_],B=D===0&&R===8?0:1,L=S[D],O=u[D],H=e.res(Gx+(R<9?R:9),3,f?Kx(d,z,R):0),P=e.res(Ux+B,5,f?Kl(p,z,R,0,x[0],E[0],H)|Kl(p,z,R,1,x[1],E[1],H)<<1|Kl(p,z,R,2,x[2],E[2],H)<<2:0),I=0,T=0,A=0,N=!1;for(let j=0;j<R;j++){let U=(z+j)*4,oe=H>>j&1,ne=oe&&H>>j+1===0,ee=Pm+(B*8+(j<7?j:7))*8;if(ne)p[U]=e.res(ee+6,-I,p[U]),p[U+2]=e.res(ee+6,-A,p[U+2]),p[U+1]=e.res(ee+6,-T,p[U+1]);else{if(j===0)b[0]=0,b[1]=0,b[2]=0;else if(L){let ae=y[0],ve=y[1],Z=y[2],J=j*32;for(let G=1;G<j;G++){let F=v[G*4],Y=v[G*4+1],fe=v[G*4+2],pe=L[J+G-1],ce=L[J+8+G-1];ae+=pe*F-ce*fe,Z+=pe*fe+ce*F,ve+=L[J+16+G-1]*Y+L[J+24+G-1]*v[G*4+3]}b[0]=ae,b[1]=ve,b[2]=Z}else b[0]=y[(j-1)*3],b[1]=y[(j-1)*3+1],b[2]=y[(j-1)*3+2];for(let ae=0;ae<3;ae++){let ve=U+ae;if(N&&P>>ae&1){let Z=x[ae],J=e.res(ee+3+ae,ni(g,ae*2,b[ae],E[ae]),f?ni(g,ae*2,p[ve],E[ae]):0),G=J*Z+g[ae*2],F=J*Z+g[ae*2+1],Y=Math.round(G),fe=Math.round(F);if(Y===fe)p[ve]=Y;else{let pe=(Y+.5-G)/(F-G),ce=pe<0?0:pe>=1?7:Math.floor(pe*8);p[ve]=Y+e.res(Cm+ce,0,p[ve]-Y)}}else p[ve]=e.res(ee+ae,Math.round(b[ae]),p[ve])}}let Q=p[U],le=p[U+1],ue=p[U+2];if(y[j*3]=Q,y[j*3+1]=le,y[j*3+2]=ue,j){let ae=Q-y[0],ve=ue-y[2];v[j*4]=ae,v[j*4+1]=le-y[1],v[j*4+2]=ve,v[j*4+3]=Math.sqrt(ae*ae+ve*ve)}oe&&(I+=Q,T+=le,A+=ue),!ne&&(N?(P&1&&oi(g,0,Q,x[0],E[0]),P&2&&oi(g,2,le,x[1],E[1]),P&4&&oi(g,4,ue,x[2],E[2])):(ti(g,0,Q),ti(g,2,le),ti(g,4,ue),N=!0))}let q=-1;for(let j=0;j<R;j++){let U=(z+j)*4,oe=H>>j&1,ne=Nm+(B*8+(j<7?j:7))*4,ee;if(oe&&q>=0)ee=e.res(ne,q,d[U]);else{let Q=-1,le=-1;for(let ae=j-1;ae>=0;ae--){let ve=d[(z+ae)*4];if(ve>0&&ve<255){Q=ae;break}le<0&&(le=ae)}let ue=Q>=0?1:2;if(Q<0&&(Q=le),Q>=0){let ae=Math.round(d[(z+Q)*4]+Vx*(y[j*3+1]-y[Q*3+1]));ae=ae<0?0:ae>255?255:ae,ee=e.res(ne+ue,ae,d[U])}else ee=e.res(ne+3,0,d[U])}d[U]=ee,oe&&q<0&&(q=ee)}let V=z*4;for(let j=0;j<R;j++){let U=(z+j)*4,oe=B*8+(j<7?j:7),ne=Om+oe*3,ee=O&&O[j],Q,le,ue;if(j===0)Q=k,le=M,ue=h;else if(ee){let F=l[V],Y=l[V+1],fe=l[V+2],pe=ee[0],ce=ee[1],K=ee[2];le=F+pe[j-1],Q=Y+ce[j-1],ue=fe+K[j-1];for(let te=1;te<j;te++){let se=V+te*4;le+=pe[te-1]*(l[se]-F),Q+=ce[te-1]*(l[se+1]-Y),ue+=K[te-1]*(l[se+2]-fe)}}else le=l[U-4],Q=l[U-3],ue=l[U-2];let ae=e.res(ne+1,Math.round(Q),l[U+1]),ve=ae-Q,Z=w[oe],J=e.res(ne,Math.round(le+Z[0]*ve),l[U]),G=e.res(ne+2,Math.round(ue+Z[1]*ve),l[U+2]);l[U]=J,l[U+1]=ae,l[U+2]=G,j===0&&(M=J,k=ae,h=G)}}}function Im(e){let t=0,n=()=>{let s=0,c=0,m;do m=e[t++],s+=(m&127)*2**c,c+=7;while(m&128);return s},o=new Uint32Array(Dm*Yl),r=new Uint8Array(Dm*Js),i=n();for(let s=0;s<i;s++){let c=n(),m=n(),p=0,d=0;for(let l=0;l<m;l++){p+=n();let f=n();o[c*Yl+p]=f|d<<16,r.fill(p,c*Js+d,c*Js+d+f),d+=f}}return{fc:o,lut:r}}var ri=class{constructor(t,n,o){this.enc=!1,this.fc=t.fc,this.lut=t.lut,this.buf=n,this.p=4,this.x=(n[0]|n[1]<<8|n[2]<<16|n[3]<<24)>>>0,this.bits=o,this.bp=0,this.acc=0,this.nacc=0}raw(t){for(;this.nacc<t;)this.acc|=(this.bits[this.bp++]|0)<<this.nacc,this.nacc+=8;let n=this.acc&(1<<t)-1;return this.acc>>>=t,this.nacc-=t,n}res(t,n){let o=this.x,r=o&Js-1,i=this.lut[t<<Xl|r],s=this.fc[t*Yl+i];if(o=(s&65535)*(o>>>Xl)+r-(s>>>16),o<Hm){let p=this.buf;do o=(o<<8|p[this.p++])>>>0;while(o<Hm)}if(this.x=o,i<ei)return n+Bm(i);let c=i-ei,m=c>>2;return n+Bm(((4|c&3)<<m|this.raw(m))+ei-4)}};function qm(e){let t=e instanceof Uint8Array?e:new Uint8Array(e),n=new DataView(t.buffer,t.byteOffset,t.byteLength);if(n.getUint32(0,!0)!==Nx)throw new Error("meadow codec: not a packed meadow (or an older one)");let o=n.getUint32(4,!0),r=JSON.parse(new TextDecoder().decode(t.subarray(8,8+o)));return r.body=8+o,r}function Yx(e,t){return{nb:e,nv:t,cnt:new Uint8Array(e),pat:new Uint8Array(e),root:new Int16Array(e*3),phase:new Uint16Array(e),pos:new Int16Array(t*4),hf:new Uint8Array(t*4),col:new Uint8Array(t*4)}}function Gm(e,t,n,o,r,i=!1){let s=Yx(n.nb,n.nv);for(let c=0;c<n.nb;c++)s.phase[c]=$x(n.b0+c);return Xx(new ri(e,o.rans,o.bits),r?new ri(e,r.rans,r.bits):null,s,t),i&&!r&&Am(s,Fm,n.b0,i===!0?65536:i),Qx(s)}var Um={position:[4,2,"v"],height:[4,1,"v"],color:[4,1,"v"],root:[4,2,"b"],phase:[2,2,"b"],count:[4,1,"b"],pattern:[4,1,"b"]};function Qx(e){let{nb:t}=e,n=new Int16Array(t*4),o=new Uint16Array(t*2),r=new Uint8Array(t*4),i=new Uint8Array(t*4);for(let s=0;s<t;s++)n[s*4]=e.root[s*3],n[s*4+1]=e.root[s*3+1],n[s*4+2]=e.root[s*3+2],o[s*2]=e.phase[s],r[s*4]=e.cnt[s],i[s*4]=e.pat[s];return{position:e.pos.buffer,height:e.hf.buffer,color:e.col.buffer,root:n.buffer,phase:o.buffer,count:r.buffer,pattern:i.buffer}}function Zl(e,t,n,o){let r=t instanceof Uint8Array?t:new Uint8Array(t),i=e.body+e.tablesLength+o.a,s={rans:r.subarray(i,i+o.aRans),bits:r.subarray(i+o.aRans,i+o.aRans+o.aBits)},c=null;if(n){let m=n instanceof Uint8Array?n:new Uint8Array(n);c={rans:m.subarray(o.b,o.b+o.bRans),bits:m.subarray(o.b+o.bRans,o.b+o.bRans+o.bBits)}}return{a:s,b:c}}function Jl(e,t){return(t instanceof Uint8Array?t:new Uint8Array(t)).subarray(e.body,e.body+e.tablesLength)}async function Vm({o:e,mat:t,name:n,table:o,meshes:r,homeInverse:i,groundY:s,ground:c,footprint:m,half:p,maxWidth:d,knobs:l,rootQuant:f,windify:a,breathe:u,expanded:w}){let x=e.geometry,E=o.geometry||o.children[0]?.geometry,y=x.userData||{};yt({type:"stage",stage:"expanding"});let v=y.patterns||[],g={root:E.attributes.position,col:E.attributes.color||null,ph:E.attributes._phase,cnt:E.attributes._count,pat:E.attributes._pattern},b=!!x.attributes.color,S=g.root.count,M=x.attributes.position.count,k=performance.now();o.updateWorldMatrix(!0,!1);let h=(o.geometry?o:o.children[0]).matrixWorld,_=new X,z=Uint16Array.from({length:S},(K,te)=>g.pat.getX(te)),R=v.map(K=>K.join()===Ss),D=v.map(K=>K.length/3),B=v.map(K=>K.join()===Ss?If:K),L=Bf(x,e.scale,i,c,m),O=p,{fileStart:H,bph:P,capacity:I}=await Rm(g.cnt,g.ph,O,u),T=new Int16Array(I*4),A=b?null:new Uint8Array(I*3),N=new Uint16Array(I),q=0,V=v.map(K=>_m(Math.max(...K)+1,K,Ss)),j=[],U=[],oe=new Uint32Array(S+1),ne=new Float32Array(S*3);for(let K=0;K<S;K++){(K&16383)===0&&K&&await u({type:"stage",stage:"expanding",frac:.6*K/S});let te=Math.round(g.root.getX(K)*32767),se=Math.round(g.root.getY(K)*32767),_e=Math.round(g.root.getZ(K)*32767);_.set(te,se,_e).divideScalar(32767).applyMatrix4(h),ne[K*3]=_.x,ne[K*3+1]=_.y,ne[K*3+2]=_.z;let we=H[K+1]-H[K],Re=P[K];if(oe[K]=q,P[K]=Re===65535?0:Re,O&&P[K]>=ai)continue;let Te=L(_.x,_.y,_.z,H[K],we,P[K]/65535),Le=Te?we:O?0:we&1;if(!Le)continue;let Me=Te?Df(_.x,_.y,_.z,i,s,x.attributes.position,H[K],e.scale):0;Te&&!V[z[K]]&&(Me-=Mm(x.attributes.position,H[K],we,_.y+Me-s(_.x,_.z),e.scale.y)),Te&&V[z[K]]&&(j.push(q),U.push(we),Em(x.attributes.position,H[K],we,_.y,s(_.x,_.z),e.scale)),Te&&(Me-=zm(x.attributes.position,H[K],we,_.y+Me-s(_.x,_.z),e.scale.y));let Be=se+Math.round(Me*(32767/h.elements[5])),lt=Sm(Te,we===8&&R[z[K]]);for(let Qe=0;Qe<Le;Qe++){let at=(q+Qe)*4;T[at]=te,T[at+1]=Be,T[at+2]=_e,T[at+3]=lt,N[q+Qe]=Re}if(A){let Qe=Math.round(g.col.getX(K)*255),at=Math.round(g.col.getY(K)*255),ko=Math.round(g.col.getZ(K)*255);for(let Ft=0;Ft<Le;Ft++)A[(q+Ft)*3]=Qe,A[(q+Ft)*3+1]=at,A[(q+Ft)*3+2]=ko}q+=Le}oe[S]=q,H[S]!==M&&console.warn("meadow repack: vertex count mismatch",H[S],M);let ee=K=>oe[K+1]>oe[K]&&T[oe[K]*4+3]!==0;{let K=new X,te=new xt,se=new X;h.decompose(K,te,se),Math.abs(te.w)<.9999&&console.warn("meadow repack: the table node is rotated; roots will be off"),f.c.value.copy(K),f.h.value.copy(se)}x.attributes._height&&!x.attributes._height4&&(x.setAttribute("_height4",x.attributes._height),x.deleteAttribute("_height"));let Q={},le=K=>{let te=K.isInterleavedBufferAttribute?K.data.array:K.array,se=K.itemSize,_e=K.isInterleavedBufferAttribute?K.data.stride:se,we=K.isInterleavedBufferAttribute?K.offset:0,Re=new te.constructor(q*se);for(let Te=0;Te<S;Te++){let Le=oe[Te+1]-oe[Te];if(!Le)continue;let Me=oe[Te]*se,Be=H[Te]*_e+we;for(let lt=0;lt<Le;lt++,Me+=se,Be+=_e)for(let Qe=0;Qe<se;Qe++)Re[Me+Qe]=te[Be+Qe]}return new be(Re,se,K.normalized)},ue=await Lm(x.attributes,oe,H,u,!O);if(ue){Q.position=ue.position,km(ue.position.array,j,U);for(let K=0;K<S;K+=32768)Tm(ue.position.array,T,oe[K],oe[Math.min(S,K+32768)]),await u()}else for(let[K,te]of Object.entries(x.attributes))Q[K]=q<M?le(te):te;O&&await u(),Q._root3q=new be(T.subarray(0,q*4),4,!0),Q._phase=new be(N.subarray(0,q),1,!0),A&&(Q.color=new be(A.subarray(0,q*3),3,!0));let ae=(K,te,se)=>K.isInterleavedBufferAttribute?new ea(K.data,K.itemSize,K.offset+te*K.data.stride,K.normalized):new be(K.array.subarray(te*K.itemSize,se*K.itemSize),K.itemSize,K.normalized),ve=E.userData||{},Z=gm(Q,oe,e.scale,h,d,l),J=ve.bladeChunks&&ve.bladeChunks.length?ve.bladeChunks:[{bladeStart:0,bladeCount:S}],G=(K,te)=>_.set(K[te],K[te+1],K[te+2]).divideScalar(32767).applyMatrix4(h).toArray().map(Math.fround),F=(K,te,se)=>{if(!K.runs)return Y(te,se);let _e=Math.ceil(K.bladeCount/4),we=K.runs.slice(Math.floor((te-K.bladeStart)/_e),Math.ceil((se-K.bladeStart)/_e)),Re=we.map(Le=>G(Le,0)),Te=we.map(Le=>G(Le,3));return{min:[0,1,2].map(Le=>Math.min(...Re.map(Me=>Me[Le]))),max:[0,1,2].map(Le=>Math.max(...Te.map(Me=>Me[Le])))}};function Y(K,te){let se=1/0,_e=1/0,we=1/0,Re=-1/0,Te=-1/0,Le=-1/0;for(let Me=K*3;Me<te*3;Me+=3){let Be=ne[Me],lt=ne[Me+1],Qe=ne[Me+2];se=Math.min(se,Be),_e=Math.min(_e,lt),we=Math.min(we,Qe),Re=Math.max(Re,Be),Te=Math.max(Te,lt),Le=Math.max(Le,Qe)}return{min:[se,_e,we],max:[Re,Te,Le]}}let fe=[];for(let K=0;K<J.length;K++){let te=J[K],se=te.bladeStart+te.bladeCount,{min:_e,max:we}=F(te,te.bladeStart,se),Re=te.max?[0,1,2].map(Be=>Math.max(te.max[Be]-we[Be],_e[Be]-te.min[Be],0)):[1,1,1],Te=Math.ceil(te.bladeCount/4),Le=O?oe:H,Me=te.bladeStart;for(;Me<se;){let Be=Me,lt=0;for(;Be<se&&Be-Me<Te;){let Ge=Le[Be+1]-Le[Be];if(lt+Ge>65535)break;lt+=Ge,Be++}Be===Me&&(Be=Me+1);let Qe=1048576,at=Z(Me,Be),{tileOf:ko}=at,Ft=new Float64Array(Be-Me),Qt=0,Rt=0,rr=0;for(let Ge=Me;Ge<Be;Ge++)ee(Ge)&&(Ft[Qt++]=(ko[Ge-Me]*65536+P[Ge])*Qe+(Ge-Me),Rt+=D[z[Ge]]||0,rr+=B[z[Ge]]?.length||0);Ft.subarray(0,Qt).sort();let Io=new Uint16Array(Rt*3+rr),To=new Float32Array(Qt),qo=new Uint32Array(Qt),Ro=new Uint32Array(Qt),ar=Rt*3,un=oe[Me],qa=oe[Be],sr=0,Ga=0,dn=ar;at.first=new Uint32Array(at.groups[0].length+1).fill(Qt),delete at.tileOf;for(let Ge=0;Ge<Qt;Ge++){let mn=Me+Ft[Ge]%Qe,Va=P[mn];for(;Ga<=ko[mn-Me];)at.first[Ga++]=Ge;let $a=v[z[mn]],ja=oe[mn]-un;for(let W=0;W<$a.length;W++)Io[sr++]=ja+$a[W];To[Ge]=Math.fround(Va/65535),qo[Ge]=sr;let Ka=B[z[mn]];for(let W=0;W<Ka.length;W++)Io[dn++]=ja+Ka[W];Ro[Ge]=dn}let{min:Ua,max:Qr}=F(te,Me,Be);for(let Ge=0;Ge<3;Ge++)Ua[Ge]-=Re[Ge],Qr[Ge]+=Re[Ge];fe.push({vA:un,vB:qa,index:Io,min:Ua,max:Qr,lodR1:To,lodEnd:qo,slimEnd:Ro,whole:ar,cells:at}),Me=Be}await u({type:"stage",stage:"expanding",frac:.6+.4*(K+1)/J.length})}o.removeFromParent(),E.dispose(),w(),console.info(`meadow repack: ${S} blades, ${q+" of "+M+(O?" verts (phone: half the blades)":" verts")}, ${v.length} patterns, ${fe.length} sub-chunks (uint16) expanded in ${(performance.now()-k).toFixed(0)} ms`),e.updateWorldMatrix(!0,!1);let pe=new X;e.matrixWorld.decompose(new X,new xt,pe),t.vertexColors=!0,t.needsUpdate=!0,a(t,"blade",!0,pe.toArray(),!0,!0,!0);let ce=[];fe.forEach((K,te)=>{let se=new je;for(let[Re,Te]of Object.entries(Q))se.setAttribute(Re,ae(Te,K.vA,K.vB));ue&&ue.paint(se,K.vA,K.vB),se.setIndex(new be(K.index,1)),K.index=null;let _e=new Ke;_e.min.set(...K.min).divide(e.scale),_e.max.set(...K.max).divide(e.scale),se.boundingBox=_e,se.boundingSphere=_e.getBoundingSphere(new po),se.userData=x.userData;let we;te===0?(we=e,e.geometry=se):(we=new He(se,e.material),we.name=e.name+"_c"+te,we.userData=e.userData,we.castShadow=e.castShadow,we.receiveShadow=e.receiveShadow,e.parent.add(we),we.position.copy(e.position),we.quaternion.copy(e.quaternion),we.scale.copy(e.scale),r.push(we)),ce.push(we),Ko.push({mesh:we,c:K})}),x.dispose(),console.info(`blades: ${ce.length} frustum-culled sub-chunks`),e.userData.keepPainted=!0,e.userData.shadowRole={material:n,cast:!1,receive:!0,response:"meadow"}}var Ma=-3.52,$m=.812,si=.28,Zx=.015,{abs:Jx,floor:jm,max:e3,min:Km,round:Xm}=Math;function t3(e){let t=Et.x[0]+.12,n=Et.x[1]-.12,o=Km(Ma-Et.z[0],Et.z[1]-Ma)-.12,r=Xm((n-t)/si),i=Xm((o-.06)/si),s=new X,c=[],m=[],p=[0,1].map(()=>new Float32Array((r+1)*(i+1)).fill(1/0));for(let[d,l]of e)for(let f=0;f<d.count;f++){s.fromBufferAttribute(d,f).applyMatrix4(l);let a=Jx(s.z-Ma),u=jm((s.x-t)/si),w=jm((a-.06)/si),x=s.y+$m*a,E=p[s.z>Ma?1:0];for(let y of[u,u+1])for(let v of[w,w+1])y>=0&&y<=r&&v>=0&&v<=i&&(E[v*(r+1)+y]=Km(E[v*(r+1)+y],x))}return p.forEach((d,l)=>{let f=c.length/3,a=0;for(let u of d)u<1/0&&(a=e3(a,u));if(a)for(let u=0;u<=i;u++)for(let w=0;w<=r;w++){let x=d[u*(r+1)+w],E=.06+(o-.06)*u/i;if(c.push(t+(n-t)*w/r,(x<1/0?x:a-.25)-$m*E-Zx,Ma+(l?E:-E)),w&&u){let y=f+u*(r+1)+w;m.push(y,y-1,y-r-1,y-1,y-r-2,y-r-1)}}}),{pos:c,index:m}}function Ym(e,t,n){let o=new ke().copy(n.matrixWorld).invert(),r=[];e.traverse(p=>{let d=p.material?.name,l=p.isMesh&&p.geometry.attributes.position;l&&(d===t.materials.roofPaint1||d===t.materials.roofPaint2)&&(l.array||l.data?.array)&&(p.updateWorldMatrix(!0,!1),r.push([l,o.clone().multiply(p.matrixWorld)]))});let{pos:i,index:s}=t3(r);if(!s.length)return null;let c=new je;c.setAttribute("position",new mt(i,3)),c.setAttribute("normal",new mt(i.map((p,d)=>d%3===1?1:0),3)),c.setIndex(s);let m=new He(c,new so({color:3809557,side:Xe}));return m.name="The boards under the tiles",m.userData.houseWarp=m.userData.keepPainted=!0,n.add(m),m}var o3=({planes:e},{min:t,max:n})=>!!e&&e.every(({normal:{x:o,y:r,z:i},constant:s})=>o*(o>0?t.x:n.x)+r*(r>0?t.y:n.y)+i*(i>0?t.z:n.z)+s>=1e-6),e0=128,ep=2400,Qm=2;function n3(e,t=ep){let n=e.geometry,o=n?.attributes.position,r=e.material;return!!(e.isMesh&&!e.isSkinnedMesh&&!e.isInstancedMesh&&!e.isBatchedMesh&&!n.isInstancedBufferGeometry&&e.frustumCulled&&!Array.isArray(r)&&!n.groups.length&&!n.morphAttributes.position&&!n.userData.dynamic&&!e.userData.dynamic&&o&&!o.isGLBufferAttribute&&(o.isInterleavedBufferAttribute?o.data.array:o.array)&&(!n.index||n.index.array)&&(n.index?n.index.count:o.count)>=t*3)}var r3=new ke;function Zm(e,t,n,o=e.geometry.attributes.position,r=null){let i=(r?r3.multiplyMatrices(r,e.matrixWorld):e.matrixWorld).elements,s=t?t.length:o.count,c=o.isInterleavedBufferAttribute?o.data.array:o.array,m=o.isInterleavedBufferAttribute?o.data.stride:o.itemSize,p=o.offset||0,d=o.normalized?c instanceof Int16Array?1/32767:c instanceof Uint16Array?1/65535:c instanceof Int8Array?1/127:1/255:1,l=[];for(let f=0;f<s;f+=e0*3){let a=new Ke,{min:u,max:w}=a;for(let x=f,E=Math.min(s,f+e0*3);x<E;x++){let y=(t?t[x]:x)*m+p,v=c[y]*d,g=c[y+1]*d,b=c[y+2]*d,S=i[0]*v+i[4]*g+i[8]*b+i[12],M=i[1]*v+i[5]*g+i[9]*b+i[13],k=i[2]*v+i[6]*g+i[10]*b+i[14];S<u.x&&(u.x=S),S>w.x&&(w.x=S),M<u.y&&(u.y=M),M>w.y&&(w.y=M),k<u.z&&(u.z=k),k>w.z&&(w.z=k)}l.push(a.expandByScalar(n))}return l}function tp(){let e=[],t=new WeakSet,n=[],o={};function r(l,f=.02,a=!1){if(t.has(l)||!n3(l,a||l.userData.houseWarp?1:ep))return null;t.add(l),l.updateWorldMatrix(!0,!1);let u=l.geometry,w=new Map,x=l.matrixWorld.clone(),E=a?.isMatrix4?n.find(v=>v.equals(a))||n[n.push(a.clone())-1]:null;for(let v of new Set([u.index,l.userData.lod?.near,l.userData.lod?.far,...(l.userData.lod?.fine||[]).map(g=>g.index)])){if(v===void 0||v&&!v.array)continue;let g=Zm(l,v?v.array:null,f,void 0,E),b=new Ke;for(let S of g)b.union(S),E&&(S.room=!0,S.slack=Math.max(0,f-.02));w.set(v||o,{boxes:g,all:b,bytes:v?v.array.BYTES_PER_ELEMENT:1,count:v?v.count:u.attributes.position.count})}let y={mesh:l,g:u,at:x,levels:w,runs:[],stray:f,indoors:!!a,frame:E,house:!!l.userData.houseWarp,own:l.onBeforeRender!==dr.prototype.onBeforeRender&&!l.userData.early,most:Math.max(...[...w.values()].map(v=>v.boxes.length))};return e.push(y),y}function i(l,f=null){let a=e.find(E=>E.mesh===l),u=l.userData.lod,w=l.geometry.attributes.position;if(!a||!u||!a.at.equals(l.matrixWorld))return;let x=f?{array:f,itemSize:3,count:f.length/3}:w;if(x.isInterleavedBufferAttribute?x.data.array:x.array){for(let E of[u.near,u.far,...(u.fine||[]).map(y=>y.index)])if(E?.array&&!a.levels.has(E)){let y=Zm(l,E.array,a.stray,x,a.frame),v=new Ke;for(let g of y)v.union(g),a.frame&&(g.room=!0,g.slack=Math.max(0,a.stray-.02));a.levels.set(E,{boxes:y,all:v,bytes:E.array.BYTES_PER_ELEMENT,count:E.count}),y.length>a.most&&(a.most=y.length,a.runs.length=0)}}}function s(l,f,{whole:a,ranges:u,boxes:w,levels:x},E){let y=e.find(b=>b.mesh===l);if(!y||!y.frame||y.own||!y.levels.has(l.geometry.index))return!1;let v=[],g=new Ke;for(let b=0;b<w.length;b+=6){let S=new Ke;S.min.fromArray(w,b),S.max.fromArray(w,b+3),S.expandByScalar(y.stray),S.room=!0,S.slack=Math.max(0,y.stray-.02),v.push(S),g.union(S)}return y.levels.set(f,{boxes:v,all:g,bytes:f.array.BYTES_PER_ELEMENT,count:a,ranges:u,levels:x,errors:E}),v.length>y.most&&(y.most=v.length,y.runs.length=0),l.geometry.setIndex(f),l.geometry.setDrawRange(0,a),!0}let c={starts:new Int32Array(1),counts:new Int32Array(1),count:0,drawn:0};function m(l,f,a,u,w=null,x=0){let{mesh:E,g:y,at:v}=l,g=E.geometry===y?l.levels.get(y.index||o):null;if(!g||!E.frustumCulled||!v.equals(E.matrixWorld))return null;let{count:b}=g,S=l.runs[f]||={starts:new Int32Array(l.most),counts:new Int32Array(l.most),count:0,drawn:0},M=Math.max(0,y.drawRange.start),k=Math.min(b,M+y.drawRange.count),h=w?w.grain:0;return x&&S.sight===x&&S.level===g&&S.block===u&&S.grain===h&&S.from===M&&S.upto===k?S.said:(S.sight=x,S.level=g,S.block=u,S.grain=h,S.from=M,S.upto=k,S.said=p(l,g,S,a,u,w,M,k))}function p(l,f,a,u,w,x,E,y){let{boxes:v,bytes:g}=f;if(a.count=a.drawn=0,!u.intersectsBox(f.all))return a;let b=o3(u,f.all);if(w?.apart?.(f.all)&&(w=null),l.own)return v.some(_=>(b||u.intersectsBox(_))&&!(w&&w.hides(_)))?null:c;if(f.ranges){let{ranges:_,levels:z,errors:R}=f,D=0,B=-1;for(let L=0;L<v.length;L++){let O=v[L];if(!(b||u.intersectsBox(O))||w&&w.hides(O))continue;let H=0;if(x){let T=Math.max(O.min.x-x.x,0,x.x-O.max.x),A=Math.max(O.min.y-x.y,0,x.y-O.max.y),N=Math.max(O.min.z-x.z,0,x.z-O.max.z),q=Math.sqrt(T*T+A*A+N*N)*x.grain;for(;H<R.length&&R[H]<=q;)H++}let P=_[(L*z+H)*2],I=_[(L*z+H)*2+1];I&&(P===B?a.counts[D-1]+=I:(a.starts[D]=P*g,a.counts[D++]=I),B=P+I,a.drawn+=I)}return a.count=D,a}let S=e0*3,M=0,k=-Qm-2,h=0;for(let _=Math.floor(E/S),z=Math.min(v.length,Math.ceil(y/S));_<z;_++){if(!(b||u.intersectsBox(v[_]))||w&&w.hides(v[_]))continue;let R=Math.max(E,_*S),D=Math.min(y,(_+1)*S);M&&_-k<=Qm+1?a.counts[M-1]+=D-h:(a.starts[M]=R*g,a.counts[M++]=D-R),k=_,h=D}a.count=M;for(let _=0;_<M;_++)a.drawn+=a.counts[_];return a}return{add:r,boxesNow:l=>e.find(a=>a.mesh===l&&!a.frame)?.levels.get(l.geometry.index||o)?.boxes||null,has:l=>e.some(f=>f.mesh===l),levelsOf:i,graded:s,pass:m,bodies:e}}var Jm={path_shale:.3,"The log store":.05,"The garden tools":.05,"The boat gear":.05,path_grass:1,wall_grass:1,front_border:1};function za(e,t){if(!e.isMesh)return 0;if(e.name.startsWith("seedheads_")||e.name.startsWith("reedbed_"))return 1;if(Jm[e.name])return Jm[e.name];let n=e.material?.name||"";return e.userData.houseWarp?.22:n===t.materials.pier||n==="WEB_island_mat"?.15:e.name.includes(t.substrings.bench)?.06:0}var{PI:En,abs:op,asin:np,atan2:rp,cos:a3,floor:ap,hypot:sp,max:Kn,min:qr,sin:s3,tan:ip}=Math,t0=.5*En/180,o0=.4,i3=.3,lp=3200,cp=-.4,fp=.3;function up(e){let{N:t,x0:n,z0:o,cw:r,ch:i,h:s}=e,c=new Float32Array(t*t).fill(-9);for(let d=0;d<t-1;d++)for(let l=0;l<t-1;l++){let f=d*t+l;c[f]=qr(s[f],s[f+1],s[f+t],s[f+t+1])}let m=n+t*r,p=o+t*i;return function(l,f){let a=l.matrixWorld.elements,u=l.projectionMatrixInverse.elements,w=a[12],x=a[13],E=a[14],y=rp(-a[10],-a[8]),v=0,g=0,b=-En/2,S=En/2;if(!(x>1))return!0;for(let R=0;R<16;R++){let D=R%4/2-1,B=[D,1,-D,-1][R>>2],L=[-1,D,1,-D][R>>2],O=u[0]*B+u[8]*1+u[12],H=u[5]*L+u[9]*1+u[13],P=a[0]*O+a[4]*H-a[8],I=a[1]*O+a[5]*H-a[9],T=a[2]*O+a[6]*H-a[10],A=np(I/sp(P,I,T));if(op(A)>1.35)return!0;let N=rp(T,P)-y;N>En&&(N-=2*En),N<-En&&(N+=2*En),v=qr(v,N),g=Kn(g,N),b=Kn(b,A),S=qr(S,A)}if(op(np(-a[9]))>1.2||g-v>En)return!0;if(S=Kn(S-.06,-1.5),b+=.06,v-=t0,g+=t0,S>=0)return!1;let M=Kn(0,(x-fp)/ip(-S)-o0),k=b<-.002?qr(lp,(x-cp)/ip(-b)):lp,h=-1,_=0,z=0;for(let R=y+v;;R+=t0){let D=a3(R),B=s3(R),L=M;for(;L<k;L+=o0){let H=w+D*L,P=E+B*L;if(H<n||P<o||H>=m||P>=p||!(c[Kn(0,ap((P-o)/i-.5))*t+Kn(0,ap((H-n)/r-.5))]>i3))break}let O=L<k?Kn(.1,L-o0):k;if(h>=0&&(O<k||h<k)){if(!f)return!0;let H=qr(O,h);for(let P of[cp,fp])for(let I of[H,k])for(let[T,A]of[[D,B],[_,z]]){if(!f.through(w+T*I,P,E+A*I))return!0;let N=qr(1,2*l.near/sp(I,P-x));if(f.through(w+T*I*N,x+(P-x)*N,E+A*I*N))return!0}}if(h=O,_=D,z=B,R>y+g)return!1}}}var{abs:ii,atan2:li,ceil:dp,cos:n0,floor:ka,max:Ta,min:l3,PI:r0,sin:a0,sqrt:mp}=Math,ci=(e,t)=>mp(e*e+t*t),no=300,Gr=.5,c3=84,Mn=dp(c3/Gr),f3=.06,u3=.1,s0=.06,d3=.2,m3=0;function pp(e,t=.02){let{N:n,x0:o,z0:r,cw:i,ch:s,h:c}=e,m=new Float32Array(no*Mn),p=new Float32Array(no),d=NaN,l=0,f=0,a=0,u=2*r0/no,w=0,x=!0,E=0,y=new Float64Array(n*n).fill(-9);for(let z=0;z<n-1;z++)for(let R=0;R<n-1;R++){let D=z*n+R;y[D]=l3(c[D],c[D+1],c[D+n],c[D+n+1])}let v=new Float64Array(Mn),g=new Float64Array(Mn),b=new Int32Array(no);function S(z){b[z]=E;let R=n-1,D=t+f3,B=n0(a+z*u),L=a0(a+z*u),O=-1/0,H=x,P=0;for(let I=0,T=z*Mn;I<Mn;I++,T++){let A=v[I],N=ka((d+B*A-o)/i-.5),q=ka((f+L*A-r)/s-.5),V=N<0||q<0||N>=R||q>=R?-9:y[q*n+N];if(V<D)O=-1/0,H=!1;else{let j=(V-u3-l)/g[I];j>O&&(O=j),H&&(P=g[I])}m[T]=O}p[z]=P}function M(z){if(!(z.y<t-.2))return!1;if(ii(z.x-d)+ii(z.y-l)+ii(z.z-f)<s0)return!0;d=z.x,l=z.y,f=z.z,E=++m3;let R=o+n*i,D=r+n*s;if(w=ka(ci(Ta(o-d,0,d-R),Ta(r-f,0,f-D))/Gr)*Gr,x=w<4,a=-r0,u=2*r0/no,!x){let B=li((r+D)/2-f,(o+R)/2-d),L=n0(B),O=a0(B),H=0;for(let P of[o-d,R-d])for(let I of[r-f,D-f])H=Ta(H,ii(li(L*I-O*P,L*P+O*I)));a=B-H,u=2*H/(no-1)}for(let B=0;B<Mn;B++)v[B]=w+(B+.5)*Gr,g[B]=w+(B+1)*Gr;return!0}function k(z){return z.bank>>1!==E&&(z.bank=E*2+(_(z)?1:0)),(z.bank&1)===1}let h={hides(z){return z.rim>>1!==E&&(z.rim=E*2+(_(z,d3)?1:0)),(z.rim&1)===1}};function _({min:z,max:R},D=0){let B=Ta(z.x-d,0,d-R.x),L=Ta(z.z-f,0,f-R.z),O=ci(B,L)-s0,H=ka((O-w)/Gr)-2;if(H<0||H>=Mn)return!1;let P=(z.x+R.x)/2-d,I=(z.z+R.z)/2-f,T=li(I,P),A=ci(R.x-z.x,R.z-z.z)/2,N=ci(P,I);if(N<2*A)return!1;let q=A/mp(N*N-A*A),V=N+A,j=(R.y+D-l+s0)/O,U=x?T-a:li(a0(T-a-u*no/2),n0(T-a-u*no/2))+u*no/2,oe=ka((U-q)/u)-1,ne=dp((U+q)/u)+1;if(!x&&(oe<0||ne>=no))return!1;for(let ee=oe;ee<=ne;ee++){let Q=(ee%no+no)%no;if(b[Q]!==E&&S(Q),!(m[Q*Mn+H]>j)||p[Q]&&V>p[Q]-1)return!1}return!0}return{from:M,hides:k,things:h}}function p3(e,t){let n=e.index.array,o=n.length/3,r=new Float32Array(o);for(let d=0;d<o;d++)r[d]=t(n[d*3]);let i=4096,s=new Uint32Array(i+1),c=d=>Math.min(i-1,Math.max(0,d*i|0));for(let d=0;d<o;d++)s[c(r[d])+1]++;for(let d=0;d<i;d++)s[d+1]+=s[d];let m=new(e.attributes.position.count>65535?Uint32Array:Uint16Array)(n.length),p=new Float32Array(o);for(let d=0;d<o;d++){let l=s[c(r[d])]++;m[l*3]=n[d*3],m[l*3+1]=n[d*3+1],m[l*3+2]=n[d*3+2],p[l]=r[d]}return e.setIndex(new be(m,1)),p}var h3=(e,t)=>{let n=0,o=e.length;for(;n<o;){let r=n+o>>1;e[r]>t?o=r:n=r+1}return n*3},Ra=(e,t,n)=>{let o=Math.min(Math.max((n-e)/(t-e),0),1);return o*o*(3-2*o)};function hp({keep:e=.76,mirrorKeep:t=.76,scale:n=1,mirrorScale:o=1,far:r=null}){let i={uLeafKeep:{value:e},uLeafScale:{value:n}},s=null,c=null,m=e,p=n,d=null,l=0;function f(w,x,E=!1){let y=w.geometry.index.count;if(d=E?ku(w.geometry,x,e):null,c=d?null:p3(w.geometry,x),s=w,a(m,p),d){let v=null,g=w.geometry;w.onBeforeShadow=()=>{v={...g.drawRange},El(g,d,m,1,!0)},w.onAfterShadow=()=>{v&&g.setDrawRange(v.start,v.count),v=null}}console.info(`leaf cards: ${y/3} triangles sorted by seed; the main pass draws ${(w.geometry.drawRange.count/y*100).toFixed(0)} %`)}function a(w,x,E=!1){i.uLeafKeep.value=w,i.uLeafScale.value=x,d?El(s.geometry,d,w,l,E):s&&s.geometry.setDrawRange(0,h3(c,w))}function u(w,x=0){if(l=r?Ra(10,17,w)+Ra(18,30,w):Ra(Math.max(10,.017*x),Math.max(18,.034*x),w)+Ra(Math.max(28,.049*x),Math.max(52,.096*x),w),p=n*(1+.15*Math.min(l,1)+.33*Math.max(l-1,0)),r){let E=Ra(r.from,r.to,w);m=e+(r.keep-e)*E,p=Math.min(p,1.5)*(1+((r.scale||1)-1)*E)}return m}return{uniforms:i,attach:f,update:u,main:()=>a(m,p),mirror:()=>a(Math.min(t,m*(t/e)),r?p:o,!0),keep:e}}var vp=!1;function rn(e,t=!0){t&&!vp&&(vp=!0,yt({type:"error",message:e}));let n=document.getElementById("loading");n||(n=document.createElement("div"),n.id="loading",document.body.appendChild(n)),n.style.opacity=1,n.classList.add("failed"),n.textContent=e+" ";let o=document.createElement("button");o.textContent="Try again",o.style.font="inherit",o.style.marginLeft="8px",o.addEventListener("click",()=>location.reload()),n.appendChild(o)}function xp(){let e=document.getElementById("loading");return!!e&&e.isConnected&&e.style.opacity!=="0"}function gp(e,t=()=>!1){addEventListener("error",()=>{xp()&&rn("The island could not load.")}),addEventListener("unhandledrejection",()=>{xp()&&rn("The island could not load.")}),e.domElement.addEventListener("webglcontextlost",n=>{n.preventDefault(),rn("The graphics context was lost.",!t())}),e.domElement.addEventListener("webglcontextrestored",()=>{location.reload()})}function yp(e,t=6e3){let n=document.createElement("div");n.textContent=e,Object.assign(n.style,{position:"fixed",left:"50%",bottom:"18px",transform:"translateX(-50%)",color:"#efe9dc",font:"12px ui-monospace, Menlo, monospace",opacity:"0.85",pointerEvents:"none",textShadow:"0 1px 3px rgba(20,20,40,.7)",transition:"opacity .6s"}),document.body.appendChild(n),setTimeout(()=>{n.style.opacity="0",setTimeout(()=>n.remove(),700)},t)}function wp(e,{phone:t,still:n,off:o,plain:r,ktx2Code:i,withTextures:s,decodeWorkers:c,room:m,letGo:p}){let d=t?2131348:2154468,l,f=!1;e.prefetch=()=>{if(f||n||!window.caches||document.hidden||navigator.connection?.saveData)return;f=!0;let a=Nf(t);t&&i().catch(()=>{}),l=caches.open("isola-world").then(async u=>{if(await u.match(a))return null;let w=await fetch(a,{priority:"low"});if(!w.ok)return null;let x=0,y=await(w.body&&typeof TransformStream=="function"?new Response(w.body.pipeThrough(new TransformStream({transform(v,g){x+=v.byteLength,e.state==="loading"&&(e.progress=Math.max(e.progress||0,.55*Math.min(x/d,1))),g.enqueue(v)}}))):w).blob();return y.size!==d?null:(u.put(a,new Response(y)).catch(()=>{}),y)}).catch(()=>null),l.then(()=>setTimeout(()=>{l=null},15e3))},e.load=async()=>{if(e.state!=="idle"||o)return;e.state="loading",e.t0=performance.now();let a=e.T={};e.progress=0;let u=l;l=null;let w,x=r;try{w=c();let E=import("./interior-34CJU4HP.js");E.catch(()=>{}),t&&(x=await s());let{loadInterior:y}=await E;await y({...m(),approaching:u,loader:x,phone:t,marks:a,onProgress:v=>{e.T===a&&e.state==="loading"&&(e.progress=Math.max(e.progress,v))}}),e.state="ready",window.INTERIOR_READY=!0,console.info(`house: in ${Math.round(performance.now()-e.t0)} ms`),e.pending&&(Ao().show("100%",null),window.HOUSE_WALK.enter())}catch(E){e.state="failed",Ao().hide(),console.error("the house failed to load",E)}finally{e.pending&&(e.pending=!1,p()),w?.(),x!==r&&x.ktx2Loader.dispose()}}}var fi=8;function bp({groundY:e,every:t=.2,radius:n=.7,fade:o=1.5}){let r=Array.from({length:fi},()=>new tt(0,0,-1e4,0)),i={uPart:{value:r},uPartNow:{value:0},uPartOn:{value:1},uPartBox:{value:new tt(1,1,-1,-1)}},s=-1e9,c=NaN,m=NaN,p=()=>{for(let l of r)l.set(0,0,-1e4,0);s=-1e9};function d(l,f){if(i.uPartNow.value=f,Math.hypot(l.x-c,l.z-m)>2.5&&p(),c=l.x,m=l.z,l.y-e(l.x,l.z)>2.6)r[0].w=0;else{if(f-s>t&&r[0].w>0&&Math.hypot(l.x-r[1].x,l.z-r[1].y)>.05){for(let u=fi-1;u>1;u--)r[u].copy(r[u-1]);r[1].set(l.x,l.z,f,1),s=f}r[0].set(l.x,l.z,f,1)}let a=i.uPartBox.value;a.set(1e9,1e9,-1e9,-1e9);for(let u of r)u.w>0&&f-u.z<o&&(a.x=Math.min(a.x,u.x-n),a.y=Math.min(a.y,u.y-n),a.z=Math.max(a.z,u.x+n),a.w=Math.max(a.w,u.y+n))}return{uniforms:i,update:d,clear:p,on:i.uPartOn}}var ui=(e=.7,t=1.5)=>`
uniform vec4 uPart[${fi}]; uniform float uPartNow, uPartOn; uniform vec4 uPartBox;
vec2 partPush(vec2 xz) {
  if (uPartOn < .5 || any(lessThan(xz, uPartBox.xy)) || any(greaterThan(xz, uPartBox.zw))) return vec2(0.);
  vec2 push = vec2(0.); float best = 0.;
  for (int i = 0; i < ${fi-1}; i++) {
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
`;var Sp=3,zt=1,l0={desk:2.65,phone:3.1},g3=(e,t="desk")=>Math.pow(l0[t]/Math.max(e,l0[t]),1.45),i0=26,y3={desk:[[2.4,6],[3.8,5],[6,4],[9,4],[13,3],[18,3],[26,2]],phone:[[3,5],[4.4,4],[5.8,3],[7.6,3],[10.5,2],[16,2]]},_p={desk:2300,phone:820},w3=e=>y3[e].map(([t,n],o,r)=>{let i=o?r[o-1][0]:0;return{to:t,pairs:n,from:i,blades:Math.ceil(_p[e]*g3(i,e))}});function Ep(e,t,n,o=320){let r=new Uint16Array(o*o*4),i=Jr.toHalfFloat;for(let c=0,m=0;c<o;c++)for(let p=0;p<o;p++){let d=e.x+(p+.5)/o*e.z,l=e.y+(c+.5)/o*e.w,f=t(d,l);r[m++]=i(f),r[m++]=i(f>-.06?Math.max(-.5,Math.min(1,n(d,l))):-.5),r[m++]=i(kf(d,l)[0]),r[m++]=i(Tf(d,l))}let s=new hn(r,o,o,fr,pn);return s.magFilter=s.minFilter=Jt,s.generateMipmaps=!1,s.needsUpdate=!0,s.name="turf-map",s}var b3={x:[3.04,6.36],z:[.8,1.62]},S3={x:[.44,1.3],z:[.8,1.35]},_3=`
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
  float t=mix(pointAt(position.x,own_),pointAt(position.x,next_),ease_), wedge=own_<2.5?1.:next_<2.5?ease_:0., side=position.y; int n=gl_InstanceID%int(aSquare.w); float rank=(float(n)+.5)/uMost;
  gl_Position=vec4(2.,2.,2.,1.); vC=vec3(0.); vEdge=vec2(0.); vAcross=side;

  // blades in five stand loose, and the rest belong to one of the square's ${i0} tufts, which lie anywhere, over its edge too: a few broad and full, most small.
  ivec2 plot=ivec2(aSquare.xy); vec3 h=lots(ivec3(n,plot)), g=lots(ivec3(n,plot)+ivec3(0,911,377));
  int whose=int(g.x*g.x*${i0}.); vec3 tuft=lots(ivec3(whose,plot)+ivec3(5003,0,0)), t2=lots(ivec3(whose,plot)+ivec3(7001,0,0));
  vec2 heart=aSquare.xy+fract(aSquare.z*1.37+(float(whose)+1.)*vec2(.7548776662,.5698402910))+.34*(t2.xy-.5), from; float wide=mix(.135,.040,sqrt(float(whose)/${i0}.))*(.6+.8*t2.z), turn=6.2831853*g.y;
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

  vec2 trod=footTraffic(root); float worn=dot(trod,vec2(.69,.31)), tough=.55*tuft.y+.45*h.x, over_=0., in_=worn>.002?walkEdge(root):-1.; vec2 off_=vec2(0.);

  if(worn>.004){ vec2 rise_=vec2(dot(footTraffic(root+vec2(.12,0.)),vec2(.69,.31)),dot(footTraffic(root+vec2(0.,.12)),vec2(.69,.31)))-worn; float steep=length(rise_); over_=smoothstep(.004,.030,steep); off_=rise_/max(steep,1e-4); }
  if(in_>-.36){ if(in_>.030*tough-.012)return; held=mix(1.,.62,smoothstep(-.34,-.03,in_))*(.80+.40*tuft.y); sink=0.; }
  float rim=turfRim(root,soil.r,tuft.y); if(rim<.05)return;

  float mass=turfMass(stand,.10), draw=.45*fract(tuft.y*5.31+t2.z)+.55*fract(h.x*7.31+g.y*3.7);

  float kind=fract(t2.y*7.13+t2.x*3.1), fine_=step(.52,kind)*step(kind,.74), arch=step(.74,kind)*step(kind,.86)*(1.-smoothstep(.0,.004,worn)), leaf=step(.93,kind);

  float swell=soil.b, hill=sceneTurfHill(root);
  float L=(.275+.110*h.x)*(.66+.36*tuft.z*tuft.z+.18*tuft.x)*(.70+.50*swell)*mix(.74,1.12,hill)*held*(1.-.34*over_)*smoothstep(.0,.07,soil.g)*mix(mix(.46,1.16,tuft.x*tuft.x),1.,smoothstep(.10,.42,soil.g))*mix(.94,1.,smoothstep(.05,.36,soil.r))*mix(.86,1.06,rim*(2.-rim));

  vec2 home_=vec2(.6436*root.x-.7654*(root.y+1.),.7654*root.x+.6436*(root.y+1.)); float bank_=max(${[b3,S3].map(({x:e,z:t})=>`min(min(home_.x-(${e[0].toFixed(2)}),${e[1].toFixed(2)}-home_.x),min(${t[1].toFixed(2)}-home_.y,home_.y-${(t[0]-.4).toFixed(2)}))`)});
  L*=1.-.57*smoothstep(0.,.17,bank_+.07*(t2.y-.5));
  L*=mix(.54,1.,draw)*(1.-.26*fine_+.30*arch-.52*leaf)*mix(.80,1.,mass);

  float low_=fract(g.z*41.7+h.x*3.1);
  #ifdef EASED
  L*=mix(.52,1.,smoothstep(0.,.42,low_));
  #else
  L*=mix(.50,1.,smoothstep(0.,.34,low_));
  #endif

  if(L<mix(mix(.045,.022,smoothstep(.55,.95,rim)),.012,smoothstep(.06,.14,soil.r)))return;

  float a=${Rf.toFixed(3)}+.42*sin(.21*root.x+.13*root.y)+.30*sin(.37*root.y-.16*root.x+1.7)+COMBED*(.55*(t2.x-.5)+.95*(h.z-.5)); vec2 own=vec2(cos(a),sin(a)), out_=from/max(length(from),.001), way=normalize(own+.22*out_*smoothstep(.0,.05,length(from))+.001);
  float bend=.46+.42*h.y*h.y*COMBED+.22*tuft.x+.26*arch;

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
  #ifdef EASED
  broad*=mix(mix(1.02,1.38,smoothstep(2.6,5.,d)),1.62,smoothstep(1.8,3.6,d)*(1.-smoothstep(5.,8.,d)))*mix(.62,1.,smoothstep(.07,.25,L));
  #else
  broad*=1.06;
  #endif
  broad*=mix(look.x,2.*sqrt(max(t*(1.-t),0.)),leaf*(1.-wedge))*mix(fullOf(own_),fullOf(next_),ease_);
  broad*=grow*(2.-grow)*(1.+.40*over_)*mix(.38,1.,smoothstep(.03,.17,L));

  float bare=smoothstep(-.02,.05,in_)*(1.-smoothstep(.02,.36,t)); broad*=1.-.25*bare;
  broad=max(broad,.55*uPx*d*(1.-smoothstep(.75,1.,t))*smoothstep(0.,.5,grow));
  broad*=mix(.30,1.,smoothstep(.35,1.9,d));
  at.xz+=normalize(mix(flat_,cross_,.62))*side*broad;
  gl_Position=projectionMatrix*viewMatrix*vec4(at,1.);

  vec3 c=mix(vec3(.205,.375,.100),vec3(.330,.455,.125),.55*h.y+.45*tuft.y); c=mix(c,vec3(.52,.47,.20),step(.990,h.x)*.55*mass*mass);
  vec2 sod_=root-off_*.34*over_; c=groundPaint(sceneMeadowPigment(c,sod_),sod_);

  float light_=smoothstep(.60,.66,mix(.80,1.,mass)*draw), mid_=smoothstep(.39,.45,draw+.06*mass);
  float deep=look.y, thick=smoothstep(.10,.45,held)*(1.-.75*smoothstep(.35,.95,d/uReach)), most=mix(.86,1.,thick)*seen;
  vec3 tone=mix(mix(mix(vec3(.24,.42,.34),vec3(.76,.95,.56),mass),mix(vec3(.36,.57,.40),vec3(1.14,1.34,.76),mass),mid_),mix(vec3(.54,.79,.48),vec3(1.60,1.80,.98),mass),light_);

  c*=mix(mix(vec3(.32,.51,.46),vec3(1.22,1.34,.88),mass)*mix(vec3(.70,.80,.82),vec3(1.),smoothstep(3.,13.,d)),mix(mix(vec3(.11,.23,.27),vec3(.34,.52,.36),mass),tone,deep),most); c=mix(c,vec3(.36,.285,.125),.55*bare);
  c*=turfSecond(stand,mass)*turfAir(stand,mass);
  c+=vec3(.034,.040,.010)*light_*mass*t*t*seen;
  vEdge=vec2(step(.72,fract(h.y*5.17+h.z))*light_,.55+.45*light_)*seen*smoothstep(.12,.40,t);
  vec3 sun=normalize(uTurfSun); float through=max(0.,dot(normalize(at-cameraPosition),sun));
  c*=1.+vec3(.24,.36,.10)*through*through*through*t;
  c+=vec3(.052,.074,.004)*mass*seen*smoothstep(.30,.95,t)*(1.-smoothstep(2.5,7.,d))*(.45+.55*mid_);
  c*=1.+gust*vec3(.62,.52,.30)*(.2+.8*t);
  vec4 s=uShMatrix*vec4(at,1.); float lit=pointShade(s.xyz/s.w);
  vC=sceneTurfSoft(c*sceneTurfLight(lit)*sceneTurfTint(lit));
}
`,E3=`
varying vec3 vC; varying vec2 vEdge; varying float vAcross;
void main(){

  float w=max(fwidth(vAcross),1e-4), fold=smoothstep(-w,w,vAcross-.08), rim=smoothstep(-w,w,vAcross-.58);
  float lock=(1.-smoothstep(.10,.30,w))*smoothstep(.30,.52,abs(fract(vAcross*1.45+.30)-.5));
  gl_FragColor=vec4(vC*(1.-.13*vEdge.y*(1.-fold)+.42*vEdge.x*rim)*(1.-.34*lock),1.);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}
`,M3=[],di=[],z3=(e,t)=>e.d<t.d?-1:e.d>t.d?1:0;function k3(e,t,n,o,r){for(let i=0;i<e.length;i++){let{normal:s,constant:c}=e[i];if(!(s.x*(t+(s.x>0?zt+.35:-.35))+s.y*(s.y>0?r+.35:o)+s.z*(n+(s.z>0?zt+.35:-.35))+c>0))return!1}return!0}function T3(e,t){let n=e.image.width,o=e.image.data,r=Jr.fromHalfFloat,i=a=>Math.floor((t.x+(a+.5)/n*t.z)/zt),s=a=>Math.floor((t.y+(a+.5)/n*t.w)/zt),c=i(0),m=s(0),p=i(n-1)-c+1,d=s(n-1)-m+1,l=new Float64Array(p*d).fill(1/0),f=new Float64Array(p*d).fill(-1/0);for(let a=0;a<n;a++)for(let u=0;u<n;u++){let w=(a*n+u)*4,x=r(o[w]);if(r(o[w+1])<=0||x<.05)continue;let E=(i(u)-c)*d+s(a)-m;l[E]=Math.min(l[E],x),f[E]=Math.max(f[E],x)}return{a:c,c:m,w:p,h:d,low:l,high:f}}function R3(e,t,n,o,r){let{a:i,c:s,w:c,h:m,low:p,high:d}=o,l=n.at(-1).to,f=0,a=Math.max(i,Math.floor((e.x-l)/zt)),u=Math.min(i+c-1,Math.floor((e.x+l)/zt)),w=Math.max(s,Math.floor((e.z-l)/zt)),x=Math.min(s+m-1,Math.floor((e.z+l)/zt));for(let E=a;E<=u;E++)for(let y=w;y<=x;y++){let v=E*zt,g=y*zt,b=Math.max(v-e.x,0,e.x-v-zt),S=Math.max(g-e.z,0,e.z-g-zt);if(b*b+S*S>l*l*1.0001)continue;let M=(E-i)*m+y-s,k=p[M],h=d[M];if(h<k)continue;let _=Math.max(k-e.y,0,e.y-h),z=Math.sqrt(b*b+_*_+S*S);if(z>=l||t&&!k3(t,v,g,k,h))continue;let R=M3[f]||={x:.5,z:.5,d:.5,level:0},D=0;for(;D<n.length&&!(z<n[D].to);)D++;R.x=v,R.z=g,R.d=z,R.level=D,di[f++]=R}di.length=f,di.sort(z3);for(let E=0;E<f;E++)r(di[E]);return f}var L3=(e,{from:t,to:n})=>{let o=Math.max(t,.4*n),r=Math.min(1,Math.max(0,(e-o)/(.99*n-o)));return r*r*(3-2*r)};function Mp(e,t,n,o){t.uTurf.value=n;let r=w3(e),i=new Bn,s=new ke,c=new Lt,m=new ze;i.name="fine_turf";let p=new ot({side:Xe,defines:{SHADE_AT_POINTS:1,COMBED:e==="phone"?".62":"1.",...e==="phone"?{EASED:1}:{}},vertexShader:gn+jo+us+ui()+Pr+md+Us+_3,fragmentShader:E3,uniforms:{...t,uMost:{value:_p[e]},uReach:{value:r.at(-1).to},uFull:{value:l0[e]},uPx:{value:.001}}});p.name="fine turf";let d=T3(n,o),l=(y,v)=>(Math.round(y/zt)-d.a)*d.h+Math.round(v/zt)-d.c,f=r.map((y,v)=>{let g=new Ac,b=r[v+1],S=y.pairs+(b&&b.pairs<y.pairs?10*b.pairs:0),M=[],k=[],h=Math.ceil(Math.PI*((y.to/zt+1.5)**2-Math.max(0,y.from/zt-1)**2));for(let R=0;R<y.pairs;R++)M.push(R,-1,S,R,1,S),R&&(k.push(R*2-2,R*2-1,R*2),R<y.pairs-1&&k.push(R*2-1,R*2+1,R*2));g.setAttribute("position",new mt(M,3)),g.setIndex(k);let _=new Mc(new Float32Array(h*4),4,!1,y.blades);_.setUsage(Za),g.setAttribute("aSquare",_),g.instanceCount=0;let z=new He(g,p);return z.name="fine_turf",z.frustumCulled=z.castShadow=z.matrixAutoUpdate=!1,z.raycast=()=>{},z.renderOrder=-1,z.layers.set(Sp),i.add(z),{m:z,g,squares:_,most:h,count:0,blades:y.blades}}),a=()=>{for(let y of f)y.m.visible=y.count>0,y.g.instanceCount=y.count*y.blades,y.count&&(y.squares.clearUpdateRanges(),y.squares.addUpdateRange(0,y.count*4),y.squares.needsUpdate=!0)},u=({x:y,z:v,d:g,level:b})=>{let S=f[b];if(S.count>=S.most)return;let M=Math.sin(y*12.9898+v*78.233)*43758.5453,k=S.squares.array,h=S.count++*4;k[h]=y,k[h+1]=v,k[h+2]=M-Math.floor(M),k[h+3]=S.blades+.99*L3(g,r[b])},w=new Map,x=(y,v)=>{let g=l(y,v),b=w.get(g);return b||w.set(g,b=new Ke(new X(y-.35,d.low[g]-.05,v-.35),new X(y+zt+.35,d.high[g]+.5,v+zt+.35))),b},E={group:i,levels:r,material:p,on:!0,squares:0,update(y,v){if(i.visible=E.on&&y.position.y<24,!!i.visible){y.layers.enable(Sp),y.updateMatrixWorld(),c.setFromProjectionMatrix(s.multiplyMatrices(y.projectionMatrix,y.matrixWorldInverse)),v.getDrawingBufferSize(m),p.uniforms.uPx.value=2/(y.projectionMatrix.elements[5]*m.y);for(let g of f)g.count=0;E.squares=R3(y.position,c.planes,r,d,u),a()}},cut(y){if(!(!y||!i.visible)){E.squares=0;for(let v of f){let g=v.squares.array,b=0;for(let S=0;S<v.count;S++){let M=S*4;y.hides(x(g[M],g[M+1]))||(b!==S&&g.copyWithin(b*4,M,M+4),b++)}v.count=b,E.squares+=b}a()}}};return E}function A3(e){let t={},n=[];for(let[o,[r,i,s]]of Object.entries(Um)){let c=r*i,m=s==="b",p=new Uint8Array((m?e.nb:e.nv)*c);n.push({name:o,dst:p,stride:c,blade:m}),t[o]=p.buffer}return{views:t,put(o,r){let i=e.segments[o];for(let{name:s,dst:c,stride:m,blade:p}of n)c.set(new Uint8Array(r[s]),(p?i.b0:i.v0)*m)}}}var zp=e=>e&&{rans:e.rans.slice(),bits:e.bits.slice()};async function H3(e,t,{workerUrl:n,workers:o=4,twins:r=!1}={}){let i=qm(e),s=i.segments,c=Math.min(s.length,o),m=A3(i),p=async()=>{let f=Im(Jl(i,e));for(let[a,u]of s.entries()){await new Promise(E=>setTimeout(E,0));let{a:w,b:x}=Zl(i,e,t,u);m.put(a,Gm(f,i.params,u,w,x,r))}return{header:i,views:m.views}};if(!n||c<1||typeof Worker>"u")return p();let d=[],l;try{await new Promise((f,a)=>{let u=0,w=0;l=gs(15,()=>a(new Error("the workers say nothing")));let x=E=>{if(u>=s.length)return;let y=u++,{a:v,b:g}=Zl(i,e,t,s[y]),b={i:y,seg:s[y],params:i.params,twins:r,a:zp(v),b:zp(g)};E.tables||(b.tables=Jl(i,e).slice(),E.tables=!0),E.postMessage(b,[b.a.rans.buffer,b.a.bits.buffer,...b.b?[b.b.rans.buffer,b.b.bits.buffer]:[],...b.tables?[b.tables.buffer]:[]])};for(let E=0;E<c;E++){let y=new Worker(n,{type:"module"});y.onmessage=({data:v})=>{if(l.heard(),v.error){a(new Error("meadow worker: "+v.error));return}try{m.put(v.i,v.views)}catch(g){a(g);return}++w===s.length?f():x(y)},y.onerror=v=>a(v.error||new Error("meadow worker: "+(v.message||"failed to start"))),d.push(y),x(y)}})}catch(f){return console.warn("meadow: decoding on the main thread ("+f.message+")"),p()}finally{l?.end();for(let f of d)f.terminate()}return{header:i,views:m.views}}var mi=class{constructor(t,n){this.name=Ql,this.parser=t,this.opts=n,this.decoded=null,this.ms=0}loadBufferView(t){let n=this.parser.json.bufferViews[t].extensions?.[Ql];return n?(this.decoded||(this.decoded=this.parser.getDependency("buffer",n.buffer).then(o=>{let r=performance.now();return H3(o,this.opts.rest,this.opts).then(i=>(this.ms=performance.now()-r,i))})),this.decoded.then(o=>o.views[n.stream])):null}};var zn=e=>+(e/1048576).toFixed(1),pi="isola-visit";function kp(e){let t=e.isInterleavedBufferAttribute?e.data:e;return t.array?t.array.BYTES_PER_ELEMENT:t.userData&&t.userData.bpe||(e.normalized?2:4)}function D3(e){let t=new Set,n=0,o={};return e.traverse(r=>{if(!r.isMesh||!r.geometry)return;let i=r.geometry,s=0;for(let m of Object.values(i.attributes)){let p=m.isInterleavedBufferAttribute?m.data:m;t.has(p)||(t.add(p),s+=(m.isInterleavedBufferAttribute?p.stride*p.count:m.count*m.itemSize)*kp(m))}i.index&&!t.has(i.index)&&(t.add(i.index),s+=i.index.count*kp(i.index)),n+=s;let c=r.name.replace(/_c\d+(_c\d+)?$/,"")||r.material&&r.material.name||"?";o[c]=(o[c]||0)+s}),{bytes:n,by:o}}function B3(e,t=[]){let n=new Set,o=0,r=[],i=s=>{if(!s||!s.isTexture||s.isRenderTargetTexture||n.has(s)||!s.image)return;n.add(s);let c=s.image,m=c.width||0,p=c.height||0;if(!m||!p)return;let d=m*p*(s.isCompressedTexture?1:4)*(s.generateMipmaps||s.isCompressedTexture&&s.mipmaps&&s.mipmaps.length>1?4/3:1);o+=d,r.push({name:s.name||(c.src||"").split("/").pop().replace(/\?.*$/,"")||"unnamed",w:m,h:p,mb:zn(d)})};e.traverse(s=>{let c=s.material?[].concat(s.material):[];for(let m of c){for(let p of["map","alphaMap","emissiveMap","normalMap","roughnessMap"])i(m[p]);if(m.uniforms)for(let p of Object.values(m.uniforms))i(p&&p.value)}});for(let s of t)i(s);return r.sort((s,c)=>c.mb-s.mb),{bytes:o,list:r}}function Tp(e){let{renderer:t,scene:n}=e,o=[],r=!1,i=null;try{let d=localStorage.getItem(pi);(d==="loading"||d==="ready")&&(i="died while "+d),localStorage.setItem(pi,"loading")}catch{}addEventListener("pagehide",()=>{try{localStorage.setItem(pi,"left")}catch{}});let s=null,c=-1e9,m=(d=!0)=>{let l=performance.now();(d||!s||l-c>1e4)&&(s={geo:D3(n),tex:B3(n,e.extraTextures||[])},c=l);let{geo:f,tex:a}=s,u=(e.targets?e.targets():[]).map(S=>({...S,mb:zn(S.w*S.h*S.bpp)})),w=+u.reduce((S,M)=>S+M.mb,0).toFixed(1),x=o.slice().sort((S,M)=>S-M),E=x.length?{median:+x[x.length>>1].toFixed(1),p90:+x[Math.floor(x.length*.9)].toFixed(1),n:x.length}:null,y=performance.memory?zn(performance.memory.usedJSHeapSize):null,v=e.load?e.load():{},g=S=>v[S]===void 0?null:Math.round(v[S]-v.t0),b=t.domElement;return{build:e.build,ua:navigator.userAgent,tier:e.tier?e.tier():null,dpr:+t.getPixelRatio().toFixed(2),canvas:[b.width,b.height],css:[innerWidth,innerHeight],geometryMB:zn(f.bytes),geometryBy:Object.fromEntries(Object.entries(f.by).sort((S,M)=>M[1]-S[1]).slice(0,12).map(([S,M])=>[S,zn(M)])),texturesMB:zn(a.bytes),textures:a.list.slice(0,12),targetsMB:w,targets:u,totalMB:+(zn(f.bytes)+zn(a.bytes)+w+(y||0)).toFixed(0),heapMB:y,frame:E,programs:(t.info.programs||[]).length,load:{fetched:g("fetched"),parsed:g("parsed"),meadow:g("meadow"),visited:g("visited"),ready:g("ready"),meadowFetched:g("meadowFetched"),meadowReady:g("meadowReady")},ready:r,lastVisit:i}};window.STATS=()=>m(!0);let p=null;if(e.overlay){p=document.createElement("pre"),p.id="stats",p.style.cssText="position:fixed;left:calc(8px + env(safe-area-inset-left,0px));top:calc(8px + env(safe-area-inset-top,0px));z-index:50;margin:0;padding:6px 8px;font:11px/1.35 ui-monospace,Menlo,monospace;color:#f4efe3;background:rgba(20,22,36,.62);border-radius:6px;pointer-events:none;white-space:pre;",document.body.appendChild(p);let d=()=>{let l=m(!1),f=l.tier||{};p.textContent=[`${l.build}  ${f.memory?"phone tier":"desktop tier"}${f.touch?" touch":""}  dpr ${l.dpr}  ${l.canvas[0]}x${l.canvas[1]}`,`gpu  geo ${l.geometryMB} + tex ${l.texturesMB} + targets ${l.targetsMB}${l.heapMB!=null?" + heap "+l.heapMB:""} = ${l.totalMB} MB`,`frame ${l.frame?l.frame.median+" ms (p90 "+l.frame.p90+")":"-"}  programs ${l.programs}${f.applied&&f.applied.length?"  ladder "+JSON.stringify(f.applied):""}`,`load  fetch ${l.load.fetched}  parse ${l.load.parsed}  build ${l.load.visited}  ready ${l.load.ready} ms  meadow ${l.load.meadowReady} ms`,l.lastVisit?`last visit: ${l.lastVisit}`:""].filter(Boolean).join(`
`)};setInterval(d,1e3),setTimeout(d,100)}return{frame(d){d>0&&d<500&&(o.push(d),o.length>240&&o.shift())},ready(){r=!0;try{localStorage.setItem(pi,"ready")}catch{}},snapshot:m}}var W3=.7,Lp=.7,Ap=1.3,P3=1.5,c0=.25,N3=[2,3],O3=.1,Rp=.62;function Hp({camera:e,grid:t,eye:n=1.8,pad:o=W3}){let r={grid:t,boxes:[],lines:[],trunk:null,eye:n,pad:o,room:1,close:!1,hold:!1};function i(x){let y=x.geometry.attributes.position;x.updateWorldMatrix(!0,!1);let v=new X,g=new Ke().setFromObject(x),b={N:112,x0:g.min.x,z0:g.min.z,cw:(g.max.x-g.min.x)/112,ch:(g.max.z-g.min.z)/112,h:new Float32Array(12544).fill(-1e9)};for(let S=0;S<y.count;S++){v.fromBufferAttribute(y,S).applyMatrix4(x.matrixWorld);let M=Math.min(111,Math.max(0,Math.floor((v.x-b.x0)/b.cw))),h=Math.min(111,Math.max(0,Math.floor((v.z-b.z0)/b.ch)))*112+M;v.y>b.h[h]&&(b.h[h]=v.y)}for(let S=0;S<6;S++){let M=b.h.slice();for(let k=0;k<112;k++)for(let h=0;h<112;h++){let _=k*112+h;if(M[_]>-1e8)continue;let z=-1e9;for(let[R,D]of[[1,0],[-1,0],[0,1],[0,-1]]){let B=h+R,L=k+D;if(B<0||L<0||B>=112||L>=112)continue;let O=M[L*112+B];O>z&&(z=O)}z>-1e8&&(b.h[_]=z)}}for(let S=0;S<12544;S++)b.h[S]<-1e8&&(b.h[S]=0);r.grid=b}function s(x,E){let y=r.grid;if(!y)return 0;let v=(x-y.x0)/y.cw-.5,g=(E-y.z0)/y.ch-.5;if(v<-1||g<-1||v>y.N||g>y.N)return 0;let b=Math.min(y.N-2,Math.max(0,Math.floor(v))),S=Math.min(y.N-2,Math.max(0,Math.floor(g))),M=Math.min(1,Math.max(0,v-b)),k=Math.min(1,Math.max(0,g-S)),h=y.h,_=y.N,z=h[S*_+b]*(1-M)+h[S*_+b+1]*M,R=h[(S+1)*_+b]*(1-M)+h[(S+1)*_+b+1]*M;return z*(1-k)+R*k}let c=new X,m=new X;function p(x,E,y){x.updateWorldMatrix(!0,!1),x.geometry.computeBoundingBox();let v=new X;x.matrixWorld.decompose(new X,new xt,v);let g=x.geometry.boundingBox.clone();g.min.x-=E/v.x,g.max.x+=E/v.x,g.min.y-=E/v.y,g.max.y+=E/v.y,g.min.z-=E/v.z,g.max.z+=E/v.z,r.boxes.push({mat:x.matrixWorld.clone(),inv:x.matrixWorld.clone().invert(),bb:g,tag:y})}function d(x,E,y=[]){x.updateWorldMatrix(!0,!1);let v=x.geometry.attributes.position,g=new X,b=[],S=0,M=0,k=-1e9;for(let H=0;H<v.count;H+=Math.max(1,Math.floor(v.count/2e3)))g.fromBufferAttribute(v,H).applyMatrix4(x.matrixWorld),b.push([g.x,g.z]),S+=g.x,M+=g.z,k=Math.max(k,g.y);S/=b.length,M/=b.length;let h=0,_=0,z=0;for(let[H,P]of b)h+=(H-S)**2,_+=(H-S)*(P-M),z+=(P-M)**2;let R=.5*Math.atan2(2*_,h-z),D=Math.cos(R),B=Math.sin(R),L=1e9,O=-1e9;for(let[H,P]of b){let I=(H-S)*D+(P-M)*B;L=Math.min(L,I),O=Math.max(O,I)}r.lines.push({ax:S+D*L,az:M+B*L,bx:S+D*O,bz:M+B*O,r:E,top:k+E,gaps:y.map(([H,P])=>(H-S)*D+(P-M)*B-L),long:O-L})}let l={r:0,slope:0,to:0};function f(x,E){let y=1e9;for(let b of x.gaps)Math.abs(b-E)<Math.abs(y)&&(y=b-E);let v=Math.abs(y),g=Math.min(1,Math.max(0,(v-O3)/Rp));return l.r=x.r*g*g*(3-2*g),l.slope=x.r*6*g*(1-g)/Rp,l.to=v>1e8||v<.02?0:Math.sign(y),l}function a(x,E){let y=x.dot(E);y<0&&x.addScaledVector(E,-y)}function u(x){let E=1e9;for(let v of r.boxes)E=Math.min(E,v.bb.clampPoint(c.copy(x).applyMatrix4(v.inv),c).applyMatrix4(v.mat).distanceTo(x));for(let v of r.lines){let g=v.bx-v.ax,b=v.bz-v.az,S=Math.min(1,Math.max(0,((x.x-v.ax)*g+(x.z-v.az)*b)/(g*g+b*b||1)));E=Math.min(E,Math.hypot(Math.max(0,Math.hypot(x.x-v.ax-S*g,x.z-v.az-S*b)-v.r),Math.max(0,x.y-v.top)))}let y=r.trunk;return y&&(E=Math.min(E,Math.hypot(Math.max(0,Math.hypot(x.x-y.x,x.z-y.z)-y.r),Math.max(0,x.y-y.top)))),E}function w(x,E=!1){let y=e.position;if(!E)for(let M of r.boxes){if(c.copy(y).applyMatrix4(M.inv),!M.bb.containsPoint(c))continue;let k=[c.x-M.bb.min.x,M.bb.max.x-c.x,1/0,M.bb.max.y-c.y,c.z-M.bb.min.z,M.bb.max.z-c.z],h=0;for(let _=1;_<6;_++)k[_]<k[h]&&(h=_);h===0?c.x=M.bb.min.x:h===1?c.x=M.bb.max.x:h===3?c.y=M.bb.max.y:h===4?c.z=M.bb.min.z:c.z=M.bb.max.z,y.copy(c.applyMatrix4(M.mat)),x&&(m.set(h===0?-1:h===1?1:0,h===3?1:0,h===4?-1:h===5?1:0).transformDirection(M.mat),a(x,m))}for(let M of r.lines){if(y.y>M.top)continue;let k=M.bx-M.ax,h=M.bz-M.az,_=k*k+h*h||1,z=Math.min(1,Math.max(0,((y.x-M.ax)*k+(y.z-M.az)*h)/_)),R=y.x-(M.ax+z*k),D=y.z-(M.az+z*h),B=Math.hypot(R,D),L=M.gaps?.length?f(M,z*M.long):(l.r=M.r,l.slope=l.to=0,l);if(B<L.r){let O=L.r/Math.max(B,1e-4);if(y.x=M.ax+z*k+R*O,y.z=M.az+z*h+D*O,x&&B>1e-4){let H=k/M.long*L.to,P=h/M.long*L.to,I=1/Math.hypot(1,L.slope),T=Math.min(0,x.x*R/B+x.z*D/B);a(x,m.set((R/B+H*L.slope)*I,0,(D/B+P*L.slope)*I)),x.x-=H*T*.8,x.z-=P*T*.8}}}let v=r.trunk;if(v&&y.y<v.top){let M=y.x-v.x,k=y.z-v.z,h=Math.hypot(M,k);if(h<v.r){let _=v.r/Math.max(h,1e-4);y.x=v.x+M*_,y.z=v.z+k*_,x&&h>1e-4&&a(x,m.set(M/h,0,k/h))}}if(E)return;let g=u(y);r.close=g<N3[r.close?1:0];let b=r.close?Math.min(e.near,c0):r.was&&!r.hold?P3:e.near;r.was=r.close,b!==e.near&&(e.near=b,e.updateProjectionMatrix());let S=Math.max(1.2,s(y.x,y.z)+r.eye);y.y<S&&(y.y=S,x&&x.y<0&&(x.y=0))}return{COLLIDE:r,solid:u,groundY:s,registerBox:p,registerLine:d,buildGroundGrid:i,collideCamera:w}}function C3(e,t){e?.addEventListener("animationend",n=>{n.animationName==="tip-fade"&&e.classList.add("gone")}),t?.addEventListener?.("change",()=>{t.matches&&e?.classList.remove("gone")})}function Dp({camera:e,controls:t,canvas:n,hud:o,stickEl:r,collideCamera:i,fov0:s,touchFirst:c,onHeroKey:m,groundY:p=null,locked:d=()=>!1}){let l=o,f=0,a={on:!0,vel:new X,yaw:0,pitch:0,roll:0,lookX:0,lookY:0,drag:!1,lastX:0,lastY:0,fov0:s,push:{f:0,r:0}};function u(){let H=new X;e.getWorldDirection(H),a.pitch=Math.asin(ao.clamp(H.y,-1,1)),a.yaw=Math.atan2(-H.x,-H.z),a.roll=0,a.vel.set(0,0,0),a.lookX=a.lookY=0}let w={f:0,r:0},x=!1;function E(){document.body.classList.contains("touch")||(document.body.classList.add("touch"),x=!0,l.setAttribute("aria-label","Drag to look around. Use the stick to move."),C3(document.getElementById?.("turn"),globalThis.matchMedia?.("(orientation: landscape)")))}let y=H=>{H.pointerId===a.dragId&&(a.drag=!1,document.body.classList.remove("dragging"))};n.addEventListener("pointerdown",H=>{if(!(d()||!a.on||H.button>1)&&(H.pointerType==="touch"&&E(),!a.drag)){a.drag=!0,a.dragId=H.pointerId,a.lastX=H.clientX,a.lastY=H.clientY,document.body.classList.add("dragging");try{n.setPointerCapture(H.pointerId)}catch{}}}),addEventListener("pointermove",H=>{if(d()||!a.on||!a.drag||H.pointerId!==a.dragId)return;let P=H.pointerType==="touch"?.003:.0016,I=T=>Math.max(-150,Math.min(150,T));a.lookX-=I(H.clientX-a.lastX)*P,a.lookY-=I(H.clientY-a.lastY)*P,a.lastX=H.clientX,a.lastY=H.clientY}),addEventListener("pointerup",y),addEventListener("pointercancel",y),n.addEventListener("lostpointercapture",y),n.addEventListener("contextmenu",H=>{H.preventDefault(),a.drag&&y({pointerId:a.dragId})});let v=r.querySelector(".knob"),g={id:-1,cx:0,cy:0,R:40};function b(H){let P=H.clientX-g.cx,I=H.clientY-g.cy,T=Math.hypot(P,I),A=Math.min(T/g.R,1),N=T>0?P/T:0,q=T>0?I/T:0,V=A<.12?0:(A-.12)/.88;w.r=N*V,w.f=-q*V,v.style.transform=`translate(${(N*A*g.R).toFixed(1)}px, ${(q*A*g.R).toFixed(1)}px)`}function S(H){H&&H.pointerId!==g.id||(g.id=-1,w.f=w.r=0,r.classList.remove("live"),v.style.transform="")}r.addEventListener("pointerdown",H=>{if(d()||g.id>=0)return;E();let P=r.getBoundingClientRect();g.cx=P.left+P.width/2,g.cy=P.top+P.height/2,g.id=H.pointerId,r.classList.add("live");try{r.setPointerCapture(H.pointerId)}catch{}b(H),H.preventDefault()}),r.addEventListener("pointermove",H=>{H.pointerId===g.id&&b(H)}),r.addEventListener("pointerup",S),r.addEventListener("pointercancel",S),r.addEventListener("lostpointercapture",S),c&&E();function M(H){if(d())return;let I=H>0&&Math.abs(a.lookX)+Math.abs(a.lookY)<1e-7&&!O()?1:1-Math.exp(-H*14),T=a.lookX*I,A=a.lookY*I;a.lookX-=T,a.lookY-=A,a.yaw+=T,a.pitch=ao.clamp(a.pitch+A,-1.25,1.25);let N=a.yaw,q=a.pitch,V=Math.cos(q);a.push.f=(_.w?1:0)-(_.s?1:0)+w.f,a.push.r=(_.d?1:0)-(_.a?1:0)+w.r;let j=a.ground,U=j&&j.update(e.position,H),oe=!!(U&&U.walk),ne=oe?R.set(-Math.sin(N),0,-Math.cos(N)):R.set(-Math.sin(N)*V,Math.sin(q),-Math.cos(N)*V),ee=D.set(Math.cos(N),0,-Math.sin(N)),Q=B.set(0,0,0);_.w&&Q.add(ne),_.s&&Q.sub(ne),_.d&&Q.add(ee),_.a&&Q.sub(ee),(w.f||w.r)&&Q.addScaledVector(ne,w.f).addScaledVector(ee,w.r);let le=Q.lengthSq()>0,ue=p?p(e.position.x,e.position.z):0,ae=ue>.15?1-Math.min(1,Math.max(0,(e.position.y-ue-6)/14)):0,ve=U?U.speed:18,Z=ve+(Math.min(ve,9)-ve)*ae;if(le){let G=Q.length();Q.multiplyScalar(Z*Math.min(G,1)/G)}let J=le?4:6;if(le&&(f+=H,f>=.65&&l.classList.add("used")),a.vel.lerp(Q,1-Math.exp(-H*J)),!le&&a.vel.lengthSq()<1e-4&&a.vel.set(0,0,0),e.position.addScaledVector(a.vel,H),oe)j.constrain(e.position,a.vel,H);else{e.position.y<1.2&&(e.position.y=1.2,a.vel.y<0&&(a.vel.y=0));let G=e.position.x-14.5,F=e.position.z,Y=Math.hypot(G,F);Y>300&&(e.position.x=14.5+G*300/Y,e.position.z=F*300/Y)}a.roll=0,e.rotation.set(q,N,0,"YXZ"),j?.guiding||i(a.vel,oe),t.target.copy(e.position).addScaledVector(ne,60)}let k=new Set(["w","a","s","d"]);function h(H){return H instanceof Element&&!!H.closest('input, select, textarea, [contenteditable="true"]')}addEventListener("keydown",H=>{if(d()||H.repeat||H.isComposing||H.metaKey||H.ctrlKey||H.altKey||h(H.target))return;let P=H.key.toLowerCase();if(P==="h"){a.ground?.guiding||m();return}k.has(P)&&(_[P]=!0,l.querySelector(`[data-key="${P}"]`).classList.add("held"),H.preventDefault())}),addEventListener("keyup",H=>{let P=H.key.toLowerCase();k.has(P)&&(_[P]=!1,l.querySelector(`[data-key="${P}"]`).classList.remove("held"))});let _={w:!1,a:!1,s:!1,d:!1};function z(){for(let H in _)_[H]=!1;l.querySelectorAll(".held").forEach(H=>H.classList.remove("held")),a.drag=!1,document.body.classList.remove("dragging"),a.lookX=a.lookY=0,a.vel.set(0,0,0),S()}addEventListener("blur",z),addEventListener("focusin",H=>{h(H.target)&&z()}),addEventListener("visibilitychange",()=>{document.hidden&&z()});let R=new X,D=new X,B=new X;function L(H){if(d()||!(_.w||_.a||_.s||_.d)||(e.getWorldDirection(R),R.y=0,R.lengthSq()<1e-6))return;R.normalize(),D.set(-R.z,0,R.x);let P=Math.max(t.getDistance(),8)*.2*H;B.set(0,0,0),_.w&&B.addScaledVector(R,P),_.s&&B.addScaledVector(R,-P),_.d&&B.addScaledVector(D,P),_.a&&B.addScaledVector(D,-P),e.position.add(B),t.target.add(B);let I=t.target.x-14.5,T=t.target.z,A=Math.hypot(I,T);if(A>260){let N=260/A,q=new X(I*(N-1),0,T*(N-1));t.target.add(q),e.position.add(q)}}function O(){return _.w||_.a||_.s||_.d||!!(w.f||w.r)||a.drag||a.vel.lengthSq()>1e-4||Math.abs(a.lookX)+Math.abs(a.lookY)>1e-4}return{FLY:a,MOVE:w,KEYS:_,syncFromCamera:u,fly:M,walk:L,releaseMovement:z,enableTouch:E,active:O,get touchActive(){return x}}}function Bp({renderer:e,q:t,touchFirst:n,dev:o,knobs:r,mirrorTarget:i,onDprChange:s,light:c=!1,hooks:m={}}){let p=n||t.get("tier")==="phone"||c;p&&(r.shadow=2048),o&&t.get("shadow")&&(r.shadow=+t.get("shadow"));let d=L=>Math.min(L,c?1:p?1.5:2),l=d(devicePixelRatio),f=()=>t.get("dpr")?Math.max(.5,Math.min(+t.get("dpr")||l,l)):l,a=f(),u=p?2e6:42e5,w=L=>{let O=innerWidth*innerHeight*L*L;return O>u?L*Math.sqrt(u/O):L},x={on:!t.has("capture")&&t.get("tier")!=="full"&&!t.get("dpr"),readyAt:0,t0:performance.now(),dts:[],span:0,period:1/0,late:0,calm:0,lastDown:0,lastStepUp:0,step:0,applied:[],undo:[],ups:[],ladder:p?[{dpr:1.25},{dpr:1},{kuwHalf:!0},{shadow:1024},{shadowHold:!0}]:[{dpr:1.5},{dpr:1.25},{mirror:256},{shadow:2048},{shadow:1024},{mirrorHalf:!0},{samples:0},{bladeNear:.5},{dpr:1}]},E=1/0;function y(){e.setDrawingBufferSize(innerWidth,innerHeight,w(a)),s()}function v(L){a=L,y()}let g,b=!1;function S(){clearTimeout(g),b=!1,g=setTimeout(()=>{b=innerWidth>0&&innerHeight>0},100)}function M(){return b?(b=!1,y(),!0):!1}function k(){typeof matchMedia=="function"&&matchMedia(`(resolution: ${devicePixelRatio}dppx)`).addEventListener("change",()=>{l=d(devicePixelRatio),a=Math.min(f(),E),S(),k()},{once:!0})}k();function h(L){let O=[];if(L.dpr!==void 0){if(L.dpr>=a)return null;let H=E;E=L.dpr,v(Math.min(a,E)),O.push(()=>{E=H,v(Math.min(f(),E))})}if(L.mirror){let H=i();if(!H)return null;let P=H.width;H.setSize(L.mirror,L.mirror),O.push(()=>H.setSize(P,P))}if(L.shadow){let H=r.shadow;r.shadow=Math.min(r.shadow||4096,L.shadow),O.push(()=>{r.shadow=H})}if(L.mirrorHalf){let H=r.mirrorHalf;r.mirrorHalf=!0,O.push(()=>{r.mirrorHalf=H})}if(L.shadowHold){let H=r.shadowHold;r.shadowHold=!0,O.push(()=>{r.shadowHold=H})}if(L.kuwHalf&&m.kuwHalf){let H=m.kuwHalf(!0);O.push(()=>m.kuwHalf(H))}if(L.samples!==void 0&&m.samples){let H=m.samples(L.samples);O.push(()=>m.samples(H))}if(L.bladeNear!==void 0&&m.bladeNear){let H=m.bladeNear(L.bladeNear);O.push(()=>m.bladeNear(H))}return x.applied.push(L),console.info("tier: "+JSON.stringify(L)+" (late frames)"),()=>{for(let H of O)H();x.applied.splice(x.applied.lastIndexOf(L),1),console.info("tier: back from "+JSON.stringify(L))}}let _=2e3,z=1e4;function R(L){return L.sort((O,H)=>O-H),L[Math.floor(L.length*.1)]}if(x.on&&typeof requestAnimationFrame=="function"){let L=[],O=0,H=performance.now(),P=I=>{let T=I-H;H=I,T>0&&T<200&&(L.push(T),O+=T),O>=_&&L.length>=30&&(x.period=Math.min(x.period,R(L)),L.length=0,O=0),!x.readyAt&&performance.now()-x.t0<6e4&&requestAnimationFrame(P)};requestAnimationFrame(I=>{H=I,requestAnimationFrame(P)})}function D(L,O,H=20){if(L>=200||(x.dts.push(L),x.span+=L,x.span<_||x.dts.length<30))return;let P=x.dts;x.dts=[],x.span=0,x.period=Math.min(x.period,R(P));let I=Math.max(1.5*x.period,H),T=0;for(let N of P)N>I&&T++;if(x.late=T/P.length,x.late>.2){if(x.calm=0,O-x.lastDown<4e3&&x.lastStepUp<x.lastDown)return;for(;x.step<x.ladder.length;){let N=x.step++,q=h(x.ladder[N]);if(q){x.undo.push({i:N,undo:q}),x.lastDown=O;break}}return}x.calm=x.late<.02?x.calm+_:0;let A=x.undo[x.undo.length-1];x.calm<z||!A||(x.ups[A.i]||0)>=2||(x.undo.pop(),A.undo(),x.step=A.i,x.ups[A.i]=(x.ups[A.i]||0)+1,x.calm=0,x.lastStepUp=O)}return{memory:p,light:c,TIER:x,get dpr(){return a},fitDpr:w,applyDpr:v,tierApply:h,tierStep:D,wholeLadder:()=>{for(let L of x.ladder)h(L);x.step=x.ladder.length},requestResize:S,resizeForFrame:M,get resizePending(){return b}}}function f0(e,t){let n=e.capabilities.getMaxAnisotropy();e.capabilities.getMaxAnisotropy=()=>Math.min(t,n)}function Wp(e){let n=new Uint8Array(131072),o=30263;function r(l,f){let a=new Float32Array(l*f);for(let u=0;u<a.length;u++)o=Math.imul(o,1664525)+1013904223>>>0,a[u]=o/4294967296-.5;return(u,w)=>{let x=u*l/256,E=w*f/256,y=Math.floor(x),v=Math.floor(E),g=x-y,b=E-v,S=M=>a[M*l+y]*(1-g)+a[M*l+(y+1)%l]*g;return S(v)*(1-b)+S((v+1)%f)*b}}let i=r(256,256),s=r(108,132),c=r(36,95),m=r(21,18),p=l=>Math.min(255,Math.max(0,Math.round(127.5+255*l)));for(let l=0;l<256;l++)for(let f=0;f<256;f++){let a=2*(l*256+f),u=c(f,l);n[a]=p(.54*i(f,l)+.67*s(f,l)+.38*u),n[a+1]=p(1.08*m(f,l)+.46*u)}let d=new e.DataTexture(n,256,256,e.RGFormat);return d.wrapS=d.wrapT=e.RepeatWrapping,d.minFilter=d.magFilter=e.LinearFilter,d.needsUpdate=!0,d}var u0=8,d0=12,F3=2;function I3(e,t,n=0,o=0,r=t){return e?Math.min(t,Math.ceil(t*(1-e/d0))+1+Math.ceil((n*1.3+o/4)*r)):t}var m0=(e,t=0)=>e+F3+2+t;function Pp(e,t){let n=!!e.createQuery,o=e.ANY_SAMPLES_PASSED,r=new ot({name:"skyline",depthTest:!1,depthWrite:!1,colorWrite:!1,uniforms:t,vertexShader:"void main(){ gl_Position = vec4(position.xy, 0.0, 1.0); }",fragmentShader:`precision highp float; uniform sampler2D tDepth; uniform float uNear, uFar;
      void main(){ float dz = texelFetch(tDepth, ivec2(gl_FragCoord.xy), 0).r; if (uNear*uFar/(uFar-dz*(uFar-uNear)) >= 2100.) discard; gl_FragColor = vec4(1.0); }`}),i=new Uo,s=[],c=new ke,m=new ke,p=new X,d=new X,l=new xt,f=new xt,a=new X,u=0,w=0,x=!1,E=!1,y=new ke,v=new ke;for(let g=0;n&&g<u0;g++){let b=new He(new ho(2,2/d0).translate(0,1-(2*g+1)/d0,0),r);b.frustumCulled=!1,b.renderOrder=g,b.onBeforeRender=()=>{e.beginQuery(o,s[g]||=e.createQuery())},b.onAfterRender=()=>e.endQuery(o),i.add(b)}return{scene:i,get clear(){return u},line(g,b){if(!n)return b;if(x&&e.getQueryParameter(s[u0-1],e.QUERY_RESULT_AVAILABLE)){for(x=!1,u=0;!E&&u<u0&&!e.getQueryParameter(s[u],e.QUERY_RESULT);)u++;c.copy(y),m.copy(v),w=u?4:20}if(!u)return b;c.decompose(p,l,a),g.matrixWorld.decompose(d,f,a);let S=l.angleTo(f),M=p.distanceTo(d),k=.5*b*Math.abs(g.projectionMatrix.elements[5]);return S>.2||M>2||!m.equals(g.projectionMatrix)?(u=0,E=x,w=Math.min(w,4),b):I3(u,b,S,M,k)},ask(g){return!n||x||e.isContextLost()||w-- >0?!1:(x=!0,E=!1,y.copy(g.matrixWorld),v.copy(g.projectionMatrix),!0)}}}function Np({renderer:e,samples:t,halfKuwahara:n=!1}){let o=new ur(2,2,{minFilter:Jt,magFilter:Jt,colorSpace:Lo,samples:t});o.depthTexture=new es(2,2),o.depthTexture.type=dc;let r=new Uo,i=new bc(-1,1,1,-1,0,1),s=new ot({defines:{FAST:1,CEL:0},uniforms:{tPaper:{value:Wp(De)},tDiffuse:{value:o.texture},tDepth:{value:o.depthTexture},tBox:{value:null},uRes:{value:new ze(2,2)},uRadius:{value:4},uGrain:{value:.04},uMix:{value:.12},uEdge:{value:.35},uSat:{value:1.1},uCel:{value:0},uSepia:{value:.1},uTime:{value:0},uNear:{value:.5},uFar:{value:6e3}},vertexShader:`varying vec2 vUv;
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
      }`});r.add(new He(new ho(2,2),s));let c=new ot({defines:{FAST:0,CEL:0},uniforms:s.uniforms,vertexShader:s.vertexShader,fragmentShader:s.fragmentShader}),m=new Uo;m.add(new He(new ho(2,2),c));let p=Pp(e.getContext(),{tDepth:s.uniforms.tDepth,uNear:s.uniforms.uNear,uFar:s.uniforms.uFar}),d=0;function l(T,A,N){let q=e.autoClear;T.scissorTest=!1,e.setRenderTarget(T),e.clear(),T.scissor.set(0,0,T.width,Math.min(N,T.height)),T.scissorTest=!0,e.setRenderTarget(T),e.autoClear=!1,e.render(A,i),e.autoClear=q,T.scissorTest=!1}let f=n,a,u;function w(){let T=f?Jt:ir,A={type:pn,minFilter:T,magFilter:T,depthBuffer:!1,generateMipmaps:!1};a?.dispose(),u?.dispose(),a=new ur(2,2,{...A,minFilter:ir,magFilter:ir}),u=new ur(2,2,A)}w();let x=new ot({glslVersion:Xi,uniforms:{tA:{value:null},uStep:{value:new ze}},vertexShader:`varying vec2 vUv;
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
      }`}),E=new ot({glslVersion:Xi,uniforms:{tA:{value:null},uStep:{value:new ze}},vertexShader:x.vertexShader,fragmentShader:`precision highp float;
      varying vec2 vUv;
      uniform sampler2D tA; uniform vec2 uStep;
      layout(location = 0) out vec4 oBox;
      void main(){
        vec4 row[5], sum = vec4(0.);
        for (int i = 0; i < 5; i++){ row[i] = texture2D(tA, vUv + float(i - 2) * uStep); sum += row[i]; }
        vec3 mean = sum.rgb * .2; float a = sum.a;
        for (int i = 0; i < 5; i++){ vec3 d = row[i].rgb - mean; a += dot(d, d); }
        oBox = vec4(mean, a * .2);
      }`}),y=new Uo,v=new Uo;y.add(new He(new ho(2,2),x)),v.add(new He(new ho(2,2),E));let g=(()=>{let T=e.getContext();return!!(T.getExtension("EXT_color_buffer_float")||T.getExtension("EXT_color_buffer_half_float"))})();g||console.warn("post: no float colour buffers - Kuwahara keeps the 100-tap loop");function b(){let T=e.getPixelRatio(),A=Math.floor(innerWidth*T),N=Math.floor(innerHeight*T);o.setSize(A,N);let q=f?.5:1;a.setSize(Math.ceil(A*q),Math.ceil(N*q)),u.setSize(a.width,a.height),s.uniforms.tDepth.value=o.depthTexture,s.uniforms.uRes.value.set(A,N)}b();let S=null,M=T=>{S=T},k=null,h=T=>{k=T},_=[],z=T=>{_.push(T)};function R(T,A,N){D(T,A,N),k?.(o,A);for(let q of _)q(o,A)}function D(T,A,N){s.uniforms.uNear.value=A.near,s.uniforms.uFar.value=A.far,e.setRenderTarget(o),e.render(T,A);let q=S?S(o,A):o.texture;s.uniforms.tDiffuse.value=q;let V=g&&!N.kuwLoop&&s.uniforms.uRadius.value===4&&s.uniforms.uMix.value>.001,j=s.uniforms.uCel.value>.001?1:0,U=V&&!f&&!j&&N.skyline!==!1,oe=U?p.line(A,o.height):o.height,ne=d===2?oe:o.height,ee=ne<o.height;if(R.line=ne/o.height,V){let ve=x.uniforms;ve.tA.value=q,ve.uStep.value.set(1/o.width,0),ee?l(a,y,m0(ne,3)):(e.setRenderTarget(a),e.render(y,i)),E.uniforms.tA.value=a.texture,E.uniforms.uStep.value.set(0,1/a.height),ee?l(u,v,m0(ne)):(e.setRenderTarget(u),e.render(v,i)),s.uniforms.tBox.value=u.texture}let Q=s.defines;(Q.FAST!==+V||Q.CEL!==j)&&(Q.FAST=+V,Q.CEL=j,s.needsUpdate=!0),e.setRenderTarget(null),oe<o.height&&!d&&(d=1,e.compileAsync(m,i).then(()=>{d=2},()=>{}));let le=U&&p.ask(A);if(!ee&&!le)return e.render(r,i);let ue=e.autoClear,ae=e.getPixelRatio();e.clear(),e.autoClear=!1,le&&e.render(p.scene,i),ee&&(e.setScissorTest(!0),e.setScissor(0,0,o.width,(ne+.5)/ae)),e.render(r,i),ee&&(e.setScissor(0,(ne+.5)/ae,o.width,o.height),e.render(m,i),e.setScissorTest(!1)),e.autoClear=ue}async function B(T,A,N=null,q=[]){let V=e.getRenderTarget(),j=T.fog;try{e.setRenderTarget(o);let U=N?e.compileAsync(L(N),A,T):e.compileAsync(T,A),oe=null;try{T.fog=null,oe=q.length&&e.compileAsync(L(q),A,T)}finally{T.fog=j}let ne=g&&Promise.all([y,v].map(Q=>e.compileAsync(Q,i)));e.setRenderTarget(null),s.defines.FAST=+g;let ee=e.compileAsync(r,i);await Promise.all([U,oe,ne,ee])}finally{e.setRenderTarget(V)}}let L=T=>({traverse:A=>T.forEach(A),traverseVisible(){}});function O(T,A,N){let q=e.getRenderTarget();try{e.setRenderTarget(o),e.compile(L([T]),N,A)}finally{e.setRenderTarget(q)}}function H(T){o.samples!==T&&(o.samples=T,o.dispose())}function P(T){f!==!!T&&(f=!!T,w(),b())}return{material:s,skyline:p,resize:b,render:R,setDay:M,setOver:h,addOver:z,prepare:B,prepareOne:O,targets:()=>[{name:"painterly "+o.samples+"x",w:o.width,h:o.height,bpp:8*(o.samples+1)},{name:"kuwahara",w:a.width,h:a.height,bpp:16}],setSamples:H,setKuwaharaHalf:P,get kuwaharaHalf(){return f},get samples(){return o.samples},get target(){return o}}}function hi(e,t,n){let o=Math.max(0,Math.min(1,(n-e)/(t-e)));return o*o*(3-2*o)}function Op(e,t){let n=e?.uniforms?.uGroundBox?.value;if(!n)return 0;let o=Math.max(n.x-t.x,0,t.x-n.x-n.z),r=Math.max(n.y-t.z,0,t.z-n.y-n.w),i=Math.hypot(o,r);return i<=8?1:1-hi(8,32,i)*(1-hi(.06,.16,(t.y-.02)/i))}function Cp(e,t,n,o){let r=e?.tex?.image,i=e?.uniforms?.uGroundBox?.value;if(!r?.data||!i||t.y>10||t.y<.5)return n;let{width:s,height:c,data:m}=r,p=(t.x-i.x)*s/i.z-1,d=(t.z-i.y)*c/i.w-1;if(!(p>=-.5&&d>=-.5&&p<s-1&&d<c-1))return n;let l=Math.max(0,p),f=Math.max(0,d),a=Math.floor(l),u=Math.floor(f),w=l-a,x=f-u,E=4*(a+u*s)+3,y=E+4*s,v=m[E]+(m[E+4]-m[E])*w,g=m[y]+(m[y+4]-m[y])*w,b=8-(v+(g-v)*x)*(16/255),S=hi(2.9,6.3,b)*(1-hi(5.5,10,t.y));return n+(Math.min(o?.085:.13,n)-n)*S}var La=class e extends He{constructor(t,n={}){super(t),this.isReflector=!0,this.type="Reflector",this.camera=new Ja;let o=this,r=n.color!==void 0?new jt(n.color):new jt(8355711),i=n.textureWidth||512,s=n.textureHeight||512,c=n.clipBias||0,m=n.shader||e.ReflectorShader,p=n.multisample!==void 0?n.multisample:4,d=new wc,l=new X,f=new X,a=new X,u=new ke,w=new X(0,0,-1),x=new tt,E=new X,y=new X,v=new tt,g=new ke,b=new ke,S=this.camera,M=new ur(i,s,{samples:p,type:pn}),k=new ke;this.projectionInverse=k,n.soft&&(M.texture.generateMipmaps=!0,M.texture.minFilter=lr,M.depthTexture=new es(i,s));let h=new ot({name:m.name!==void 0?m.name:"unspecified",uniforms:yc.clone(m.uniforms),fragmentShader:m.fragmentShader,vertexShader:m.vertexShader});h.uniforms.tDiffuse.value=M.texture,h.uniforms.color.value=r,h.uniforms.textureMatrix.value=g,this.material=h,this.onBeforeRender=function(_,z,R){if(o.holdAll&&!o.holdDirection||(f.setFromMatrixPosition(o.matrixWorld),a.setFromMatrixPosition(R.matrixWorld),u.extractRotation(o.matrixWorld),l.set(0,0,1),l.applyMatrix4(u),E.subVectors(f,a),E.dot(l)>0))return;if(E.reflect(l).negate(),E.add(f),u.extractRotation(R.matrixWorld),w.set(0,0,-1),w.applyMatrix4(u),w.add(a),y.subVectors(f,w),y.reflect(l).negate(),y.add(f),S.position.copy(E),o.holdAll){S.updateMatrixWorld(),g.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),g.multiply(b),g.multiply(S.matrixWorldInverse),g.multiply(o.matrixWorld);return}if(S.up.set(0,1,0),S.up.applyMatrix4(u),S.up.reflect(l),S.lookAt(y),S.far=R.far,S.updateMatrixWorld(),S.projectionMatrix.copy(R.projectionMatrix),S.projectionMatrix.elements[8]*=-1,o.margin>1){let P=S.projectionMatrix.elements,I=o.margin;P[0]/=I,P[5]/=I,P[8]/=I,P[9]/=I}{let P=S.projectionMatrix.elements,I=P[14]/(P[10]-1),T=6e4;P[10]=-(T+I)/(T-I),P[14]=-2*T*I/(T-I)}b.copy(S.projectionMatrix),g.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),g.multiply(S.projectionMatrix),g.multiply(S.matrixWorldInverse),g.multiply(o.matrixWorld),d.setFromNormalAndCoplanarPoint(l,f),d.applyMatrix4(S.matrixWorldInverse),x.set(d.normal.x,d.normal.y,d.normal.z,d.constant);let D=S.projectionMatrix;if(v.x=(Math.sign(x.x)+D.elements[8])/D.elements[0],v.y=(Math.sign(x.y)+D.elements[9])/D.elements[5],v.z=-1,v.w=(1+D.elements[10])/D.elements[14],x.multiplyScalar(2/x.dot(v)),D.elements[2]=x.x,D.elements[6]=x.y,D.elements[10]=x.z+1-c,D.elements[14]=x.w,o.holdTexture)return;k.copy(D).invert(),o.visible=!1;let B=_.getRenderTarget(),L=_.xr.enabled,O=_.shadowMap.autoUpdate;_.xr.enabled=!1,_.shadowMap.autoUpdate=!1,_.setRenderTarget(M),_.state.buffers.depth.setMask(!0),_.autoClear===!1&&_.clear(),_.render(z,S),_.xr.enabled=L,_.shadowMap.autoUpdate=O,_.setRenderTarget(B);let H=R.viewport;H!==void 0&&_.state.viewport(H),o.visible=!0},this.getRenderTarget=function(){return M},this.dispose=function(){M.dispose(),o.material.dispose()}}};La.ReflectorShader={name:"ReflectorShader",uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null}},vertexShader:`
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

		}`};function Fp(e){let t=null,n=!1,o=!1,r=!1,i=0,s=e.ANY_SAMPLES_PASSED_CONSERVATIVE;return{update(c){return c||(o=r=!1,i=0),t&&!n&&e.getQueryParameter(t,e.QUERY_RESULT_AVAILABLE)&&(r=o&&!e.getQueryParameter(t,e.QUERY_RESULT),e.deleteQuery(t),t=null),r},begin(c){t||c<i||!e.createQuery||e.isContextLost()||(t=e.createQuery(),t&&(o=n=!0,e.beginQuery(s,t),i=c+(r?75:240)))},end(){n&&(e.endQuery(s),n=!1)}}}function Ip(e,t,n,o,r=!1){return e&&n>=0&&n<(t?330:r?125:o?63:32)}function qp({renderer:e,camera:t,scene:n,memoryTier:o,time:r,shadow:i,boatWaterline:s,sun:c,dev:m=[],ground:p=null,seen:d=null,mirror:{MIRROR:l,MIRROR_KEEP:f,LOD:a,knobs:u,applyBladeLod:w,skip:x=[],leaf:E=null,holdFrame:y=null,lods:v=null}}){let g=new La(new os(2620,72),{clipBias:0,textureWidth:512,textureHeight:512,color:16777215,soft:!0,multisample:o&&!(typeof location<"u"&&/[?&]mmsaa=4/.test(location.search))?0:4});g.margin=o?1.12:1;{let P=e.getContext();!P.getExtension("EXT_color_buffer_float")&&!P.getExtension("EXT_color_buffer_half_float")&&(g.getRenderTarget().texture.type=cr)}g.rotation.x=-Math.PI/2,g.position.set(14.5,.02,0);let b=g.material;b.uniforms.uSwell={value:new tt};let S=g.userData.swell=c1(b.uniforms.uSwell.value);b.uniforms.uTime=r,b.uniforms.uAway={value:0},Object.assign(b.uniforms,{uShMatrix:i.matrix,uShMap:i.map,uShNear:i.near,uShSize:i.size,uShOn:i.on,uShLite:i.lite}),b.uniforms.uBoatPointCount={value:0},b.uniforms.uBoatPlanes={value:Array.from({length:32},()=>new X)},b.uniforms.uBoatCenter={value:new ze},s.then(P=>{q3(P).forEach((I,T)=>b.uniforms.uBoatPlanes.value[T].set(...I)),b.uniforms.uBoatCenter.value.set(...P.center),b.uniforms.uBoatPointCount.value=P.polygon.length}).catch(P=>console.error(P));let M=g.getRenderTarget();g.userData.mirror={width:512,setSize(P){this.width=P,this.shape()},shape(){let P=o?Math.sqrt(ao.clamp(t.aspect,.4,2.5)):1,I=4*Math.round(this.width*P/4),T=4*Math.round(this.width/P/4);(I!==M.width||T!==M.height)&&M.setSize(I,T)}};let k=Fp(e.getContext()),h=-1/0;Object.assign(b.uniforms,{tMirrorDepth:{value:M.depthTexture},uMirrorProjInv:{value:g.projectionInverse},uMirrorRad:{value:new ze(1,1)},uMirrorSize:{value:new ze(M.width,M.height)},uSoft:{value:new ze(.008,1)}}),b.uniforms.uSun=c;let _=Array.from({length:6},()=>new tt(0,0,0,0));b.uniforms.uRip={value:_},b.uniforms.uGlitter={value:new tt(.1,1.05,.14,.78)},Object.assign(b.uniforms,{uBoatAxis:Ve.axis,uBoatHeave:Ve.heave,uBoatRoll:Ve.roll,uBoatPitch:Ve.pitch}),b.uniforms.uCamF={value:new ze(0,-1)},b.uniforms.uVfov={value:ao.degToRad(t.fov)},b.uniforms.uCamPitch={value:0},p&&Object.assign(b.uniforms,p.uniforms,{uBedTile:pr.bed}),o&&(b.defines=Object.assign(b.defines||{},{CHEAP_WATER:""}));for(let P of m)b.defines=Object.assign(b.defines||{},{["WDEV_"+P.toUpperCase()]:""});g.updateMatrixWorld(!0),b.uniforms.uSeaWorldInverse={value:g.matrixWorld.clone().invert()},b.polygonOffset=!1,p&&(b.blending=ic,b.blendSrcAlpha=lc,b.blendDstAlpha=cc),b.vertexShader=`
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
`+jo+Xc:""}
    ${V1}
    ${mf}
    uniform sampler2D tDiffuse;
    uniform sampler2D tMirrorDepth;
    uniform mat4 uShMatrix;
    ${xa}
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
    ${f1}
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
          float rM = mix(0.06, 1.3, smoothstep(0.4, 9.0, shoreM));
          vec2 bend = (vec2(vnoise(vWorld.xz * 0.8 + uTime * 0.30), vnoise(vWorld.zx * 0.8 - uTime * 0.26 + 5.1)) - 0.5) * (0.24 / BOX);
          vec2 stray = shadeWander(vWorld.xz); bend += stray.x * uShMatrix[0].xy + stray.y * uShMatrix[2].xy;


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
    }`;{let P=g.onBeforeRender,I=new Lt,T=new ke,A=[],N=g.userData.mirrored={seen:!0};g.drawMirror=function(...V){if(u.noMirror)return;let j=u.mirrorHoldMode!=="texture";g.holdAll=R&&j,g.holdDirection=u.mirrorHoldMode==="direction",g.holdTexture=R&&!j,R||g.userData.mirror.shape();let U=()=>{P.apply(this,V);let Q=g.camera.projectionMatrix.elements;b.uniforms.uMirrorRad.value.set(Q[0]/2,Q[5]/2),b.uniforms.uMirrorSize.value.set(M.width,M.height)};if(R){(!g.holdAll||g.holdDirection)&&U();return}D.copy(t.matrixWorld),B.copy(t.projectionMatrix),h=performance.now(),v&&v.mirror(),l.value=1;let oe=i.lite.value;oe&&u.mirrorPlain!==!1&&(i.lite.value=2);let ne=f.value;u.mirrorKeep===void 0&&(f.value=Cp(p,t.position,ne,o));let ee=u.mirrorKeep===void 0?Op(p,t.position):0;w(t,f.value,a.value>=.5,u.lodRangeOff,!0,ee),E&&E.mirror();for(let Q of x)A.push(Q.visible),Q.visible=!1;try{U()}finally{l.value=0,i.lite.value=oe,f.value=ne;for(let Q=x.length-1;Q>=0;Q--)x[Q].visible=A.pop();E&&E.main(),v&&v.main(),w(t,1,a.value>=.5,u.lodRangeOff)}};let q=n.onAfterShadows;n.onAfterShadows=function(V,j,U){q&&q.apply(this,arguments),!(U!==t||!g.visible)&&(T.multiplyMatrices(U.projectionMatrix,U.matrixWorldInverse),I.setFromProjectionMatrix(T),(!g.frustumCulled||I.intersectsObject(g))&&(!d||(N.seen=d(U)))&&g.drawMirror(V,j,U))},g.onBeforeRender=function(V,j,U){U===t&&k.begin(performance.now())},g.onAfterRender=function(V,j,U){U===t&&k.end()}}g.renderOrder=1,n.add(g);let z=new X,R=!1,D=new ke,B=new ke,L=()=>u.mirrorHold!==void 0&&u.mirrorHold!==null?!!u.mirrorHold:(u.mirrorHalf!==void 0?u.mirrorHalf:o)&&!u.mirrorEveryFrame&&!!(y?y():(O++&1)===1),O=0;function H(P,I,T=!1,A=null){let N=A?Math.hypot(P.position.x-A.x,P.position.z-A.z):1/0,q=T?0:ao.smoothstep(N,3.2,6.4);I.value=g.position.y=.02+q*(uf(b.uniforms.uTime.value)-.02)+S.tick(b.uniforms.uTime.value),g.updateMatrixWorld(),b.uniforms.uSeaWorldInverse.value.copy(g.matrixWorld).invert(),P.updateWorldMatrix(!0,!1);let V=D.equals(P.matrixWorld)&&B.equals(P.projectionMatrix),j=k.update(V),U=performance.now()-h;u.mirrorHold!=null||u.mirrorEveryFrame||u.mirrorHalf===!1?R=L()&&(u.mirrorHold!=null||V):R=Ip(V,j,U,o,L()),!(R&&u.mirrorHoldMode!=="texture")&&(P.getWorldDirection(z),g.material.uniforms.uCamPitch.value=Math.min(Math.max(-z.y,0),1),g.material.uniforms.uVfov.value=ao.degToRad(P.fov),z.y=0,z.lengthSq()>1e-6&&(z.normalize(),g.material.uniforms.uCamF.value.set(z.x,z.z)))}return{mesh:g,updateCamera:H,ripples:_,swell:S}}function q3({polygon:e,center:t}){return e.map(([n,o],r)=>{let[i,s]=e[(r+1)%e.length],c=Math.hypot(i-n,s-o);if(!c)return[0,0,1];let m=(s-o)/c,p=(n-i)/c;return[m,p,m*(n-t[0])+p*(o-t[1])]})}var vi=.008333333333333333,p0=e=>{let t=Math.sin(e*127.1+37.7)*43758.5453;return t-Math.floor(t)};function Gp(e,t,n,o){return{d:[0,0],v:[0,0],a:[0,0],w:2*Math.PI*e,damping:t,drag:n,stiffening:o}}function Vp(){return{remainder:0,trunk:Gp(.29,.38,.45,1.8),branches:Array.from({length:6},(e,t)=>Gp(.56*(.53+.3*p0(t)),.6+.12*p0(t+9),.3136*(.95+.35*p0(t+3)),2.2))}}function Up(e,t,n,o){let r=Math.hypot(...t),i=e.drag*r/(1+r*r/36),s=e.w*e.w*(1+e.stiffening*(e.d[0]**2+e.d[1]**2));for(let c=0;c<2;c++)e.a[c]=i*t[c]-s*e.d[c]-2*e.damping*e.w*e.v[c]-.24*(n?.[c]||0),e.v[c]+=e.a[c]*o,e.d[c]+=e.v[c]*o}function $p(e,t,n,o){if(!(!Number.isFinite(t)||t<=0))for(e.remainder+=Math.min(t,.1);e.remainder+1e-10>=vi;)Up(e.trunk,n,null,vi),e.branches.forEach((r,i)=>Up(r,o[i],e.trunk.a,vi)),e.remainder-=vi}var Aa={centers:[[28.627,9.169,-3.422],[29.807,11.739,-3.172],[30.407,10.414,-3.072],[32.167,10.289,-3.572],[31.942,8.319,-2.247],[33.517,13.904,-2.997]],radii:[[2.328,1.654,2.207],[2.25,1.576,1.722],[1.911,1.843,3.371],[1.484,2.013,2.255],[2.527,1.159,1.746],[2.047,2.124,1.406]],right:[1,0,0],depth:[0,0,1]};function jp({wind:e,collide:t}){let n={base:3,height:17,cx:24,cz:3,tmp:new ze,bbox:null,dynamics:Vp(),uTrunk:{value:new ze},uBranch:{value:Array.from({length:6},()=>new ze)},uBase:{value:3},uHeight:{value:17},uFlutter:{value:0},uCentre:{value:new ze},uWidth:{value:12},init(s){this.bbox?this.bbox.union(s):this.bbox=s.clone(),s=this.bbox,this.base=s.min.y,this.height=s.max.y-s.min.y,this.cx=(s.min.x+s.max.x)/2,this.cz=(s.min.z+s.max.z)/2,this.uBase.value=this.base,this.uHeight.value=this.height,this.uCentre.value.set(this.cx,this.cz),this.uWidth.value=Math.max(s.max.x-s.min.x,s.max.z-s.min.z),t.trunk&&(t.trunk.top=this.base+.55*this.height)},step(s){let c=e();c.at(this.cx,this.base+this.height*.78,this.cz,this.tmp);let m=this.tmp.toArray();this.uFlutter.value=this.tmp.length();let p=Array.from({length:6},(d,l)=>{let f=l*2.39996323;return c.at(this.cx+Math.cos(f)*this.uWidth.value*.3,this.base+this.height*(.42+l*.095),this.cz+Math.sin(f)*this.uWidth.value*.3,this.tmp),this.tmp.toArray()});$p(this.dynamics,s,m,p),this.uTrunk.value.fromArray(this.dynamics.trunk.d),this.uBranch.value.forEach((d,l)=>d.fromArray(this.dynamics.branches[l].d))}},o={centers:{value:Aa.centers.map(s=>new X(s[0],s[1],s[2]))},radii:{value:Aa.radii.map(s=>new X(...s))},right:{value:new X(...Aa.right)},depth:{value:new X(...Aa.depth)}};return{Tree:n,TREE_VOLUME:o,BARK_DECL:`attribute float _girth; attribute vec3 _grain; varying float vGirth;
#define WOOD_REST (_girth > 0. ? _grain : position)
`,BARK_GIRTH:`
 vGirth = _girth > 0. ? _girth : 1.;
`}}function Kp({scene:e,oilSun:t,plasterLive:n,visibleSunOn:o,shadow:r,knobs:i}){let s=new Bn,c={base:new X(-.84,-.242,-.485).normalize(),light:null,t:.5};{let f=new Lc("#ffedd2",.55);f.castShadow=!0,f.shadow.mapSize.set(4096,4096);let a=f.shadow.camera;a.left=-Kt.half,a.right=Kt.half,a.top=Kt.half,a.bottom=-Kt.half,a.near=Kt.near,a.far=Kt.far,f.shadow.bias=-8e-5,f.shadow.normalBias=.055;let u=new dr;u.position.set(8,2,0),s.add(u),f.target=u,s.add(f),s.add(new Rc("#f4f2e8","#aeb492",.45)),c.light=f,m(.5)}function m(f){c.t=f;let a=(f-.5)*Math.PI*.85,u=c.base.clone().applyAxisAngle(new X(0,1,0),a);t.value.copy(u).negate(),c.light.position.copy(u.multiplyScalar(-420)).add(c.light.target.position)}function p(f){n.value=f?1:0,o.value=f?1:0,f?e.add(s):e.remove(s)}function d(){if(!c.light)return;let f=i.shadow||4096;if(f!==c.light.shadow.mapSize.x){c.light.shadow.mapSize.set(f,f),c.light.shadow.map&&(c.light.shadow.map.dispose(),c.light.shadow.map=null);let a=4096/f;c.light.shadow.bias=-8e-5*a,c.light.shadow.normalBias=.055*a}}function l(){c.light&&(c.light.shadow.map&&(r.map.value=c.light.shadow.map.texture,r.matrix.value.copy(c.light.shadow.matrix),r.size.value.copy(c.light.shadow.mapSize)),r.on.value=s.parent===e&&c.light.shadow.map?r.strength??1:0)}return{SUN:c,sunRig:s,placeSun:m,setLiveLight:p,updateShadowMapSize:d,updateShadowUniforms:l}}var U3=18/36;function xi(e){return 2*Math.atan(U3/Math.min(Math.max(e,1),2.4))*180/Math.PI}console.assert(Math.abs(xi(2.4)-23.5366)<.001,"heroFov(2.4) must be the hero lens, 36 mm on 36 mm at 2.4:1");var Xp=-.135;function V3(e){let t=Math.min(Math.max((e-2.4)/1.1555555555555554,0),1),n=Math.min(Math.max((e-1)/.6,0),1);return(Xp+t*(-.2068-Xp))*n}var $3=.122;function Yp({canvas:e}){let t=new Ja(xi(innerWidth/innerHeight),innerWidth/innerHeight,1.5,6e3),n={shift:$3,hold:1};function o(){t.setViewOffset(innerWidth,innerHeight,V3(innerWidth/innerHeight)*innerWidth*n.hold,-n.shift*innerHeight*n.hold,innerWidth,innerHeight)}o();let r=new X(3,4.45,120),i=new X(8,4.45,0);t.position.copy(r);let s=null,c=null,m={target:i.clone(),update(){s?.update()},getDistance:()=>t.position.distanceTo(m.target)};e.style.touchAction="none";let p=()=>c||=import("./OrbitControls-APQDVT7K.js").then(({OrbitControls:y})=>{let v=new y(t,e);v.target=m.target,v.enableDamping=!0,v.dampingFactor=.06,v.minDistance=6,v.maxDistance=320,v.maxPolarAngle=Math.PI*.495,v.enabled=!d.on,s=v}),d=null,l=()=>{};function f(y){d=y.FLY,l=()=>y.syncFromCamera()}function a(y,v,g,b,S,M){return t.position.set(y,v,g),t.lookAt(b,S,M),l(),{eye:t.position.toArray(),yaw:d.yaw,pitch:d.pitch}}function u(y){if(d.on=y==="fly",d.on)m.update(),l(),s&&(s.enabled=!1);else{let g=new X;t.getWorldDirection(g),m.target.copy(t.position).addScaledVector(g,60),t.rotation.z=0,t.fov=d.fov0,o(),s?(s.enabled=!0,s.update()):p().catch(b=>{c=null,console.error("the orbit camera did not load",b)})}let v=document.getElementById("c-cam");v&&v.value!==y&&(v.value=y)}function w(){s&&(s.enabled=!1),t.position.copy(r),m.target.copy(i),t.up.set(0,1,0),t.lookAt(i),t.rotation.z=0,t.aspect=innerWidth/innerHeight,t.fov=d.fov0=xi(t.aspect),o(),t.updateProjectionMatrix(),d.on=!0,l();let y=document.getElementById("c-cam");y&&(y.value="fly")}let x=1.33;function E(){w(),t.position.lerpVectors(i,r,x),m.target.copy(i)}return{camera:t,controls:m,heroFov:xi,HORIZON:n,applyHorizon:o,HERO_POS:r,HERO_TARGET:i,DEFAULT_PULLBACK:x,LOOKAT:a,setCamMode:u,restoreHero:w,restoreDefault:E,bindFly:f}}var j3=1/30;function K3(e,t){let n=e.attributes.position,o=new X,r=new Uint8Array(n.count);for(let i=0;i<n.count;i++)o.fromBufferAttribute(n,i).applyMatrix4(t),r[i]=Vc.some(([s,c,m,p,d])=>Math.hypot(o.x-s-m*(o.y-d),o.z-c-p*(o.y-d))<.125)?1:0;return i=>{let s=i.array,c=[];for(let m=0;m<s.length;m+=3)r[s[m]]&&r[s[m+1]]&&r[s[m+2]]&&c.push(s[m],s[m+1],s[m+2]);return new be(new s.constructor(c),1)}}function Qp(e){let t,n=new Promise(r=>{t=r}),o={mesh:null,pending:null,worker:null,sim:null,inFlight:!1,pendingDt:0,buffer:null,from:null,to:null,alpha:1,blendDt:0,lastResultAt:0,ran:0,eye:null,who:[0,0,0,0,0],start(){if(o.begun)return;if(o.begun=!0,!e.url||typeof Worker>"u")return void o.onPage();let r;try{r=new Worker(e.url,{type:"module"})}catch(i){return console.warn("no cloth worker, solving on the page",i),void o.onPage()}r.onmessage=({data:i})=>{i.type==="ready"?t(i):o.result(new Float32Array(i.data),i.dt)},r.onerror=i=>{console.warn("the cloth worker failed, solving on the page",i.message||i),o.worker=null,o.inFlight=!1,o.onPage()},r.postMessage({type:"init",dir:e.dir,top:e.top}),o.worker=r},async onPage(){let{createWashing:r}=await pt(()=>import("./cloth-sim-VIQ5C5UR.js"),"the washing");o.sim=r(e),t(o.sim.shape())},async prepare(r){o.start();let i=await n;return r.updateWorldMatrix(!0,!1),o.hang(r,i)},hang(r,{near:i,far:s,lies:c,sewn:m,first:p}){let d=new je,l=p.length/6,f=new Float32Array(l*3),a=new Float32Array(l*3);d.setAttribute("position",new be(f,3)),d.setAttribute("normal",new be(a,3)),d.setAttribute("aCloth",new be(c,4)),d.setAttribute("aSewn",new be(m,4)),d.setIndex(new be(i,1)),d.boundingSphere=new po(new X(ct.mid[0],Wn(0)-.5,ct.mid[1]),3.7);let u=o.mesh=new He(d,r.material);return u.name="The washing",u.userData={keepPainted:!0,shadowDynamic:!0,dynamic:!0,lod:{near:d.index,far:new be(s,1),on:"near"}},o.count=l,o.first=p,o.show(p),o.posts=K3(r.geometry,r.matrixWorld),r.geometry.index&&r.geometry.setIndex(o.posts(r.geometry.index)),u},show(r){let i=o.mesh.geometry.attributes.position,s=o.mesh.geometry.attributes.normal,c=i.array,m=s.array;for(let p=0,d=0;d<c.length;p+=6,d+=3)c[d]=r[p],c[d+1]=r[p+1],c[d+2]=r[p+2],m[d]=r[p+3],m[d+1]=r[p+4],m[d+2]=r[p+5];i.needsUpdate=s.needsUpdate=!0},result(r,i){let s=o.from;if(!o.to)o.from=r.slice();else if(o.alpha===1)o.from=o.to;else{let p=o.from,d=o.to,l=o.alpha;for(let f=0;f<r.length;f++)p[f]+=(d[f]-p[f])*l;s=d}let c=performance.now(),m=o.lastResultAt?(c-o.lastResultAt)/1e3:0;o.lastResultAt=c,o.to=r,o.alpha=0,o.blendDt=Math.max(i||0,Math.min(m,.25),.001),o.buffer=s?s.buffer:null,o.inFlight=!1},passer(r){let i=o.who,s=o.eye;if(!s||!(r>0))return;let c=s.x-ct.mid[0],m=s.z-ct.mid[1],p=Math.max(0,Math.abs(c*ct.along[0]+m*ct.along[1])-2.6),d=Math.hypot(p,c*ct.across[0]+m*ct.across[1]),l=s.y>Wn(0)+1.2?0:Math.min(1,Math.max(0,(2.4-d)/.9)),f=Math.min(1,r*6),a=i[4]>.01?(s.x-i[0])/r:0,u=i[4]>.01?(s.z-i[1])/r:0,w=Math.max(1,Math.hypot(a,u)/2.2);i[2]+=(a/w-i[2])*f,i[3]+=(u/w-i[3])*f,i[0]=s.x,i[1]=s.z,i[4]+=(l-i[4])*f,i[4]<.002&&(i[4]=0)},step(r){if(!o.mesh)return;if(o.passer(r),!o.worker){if(!o.sim)return;let[a,u]=e.state();o.sim.step(r,a,u,o.who),o.show(o.sim.write(o.out||=new Float32Array(o.count*6)));return}o.pendingDt=Math.min(o.pendingDt+r,j3);let i=!!o.seen&&!o.seen();if(!o.inFlight&&!(i&&o.ran>8)){let[a,u]=e.state(),w=o.buffer;o.buffer=null,o.worker.postMessage({type:"step",dt:o.pendingDt,U:a,adv:u,who:o.who,buffer:w},w?[w]:[]),o.ran+=o.pendingDt,o.pendingDt=0,o.inFlight=!0}if(!o.to||o.alpha>=1||(o.alpha=Math.min(1,o.alpha+r/o.blendDt),i))return;let s=o.from,c=o.to,m=o.alpha,p=o.mesh.geometry.attributes.position,d=o.mesh.geometry.attributes.normal,l=p.array,f=d.array;for(let a=0,u=0;u<l.length;a+=6,u+=3)l[u]=s[a]+(c[a]-s[a])*m,l[u+1]=s[a+1]+(c[a+1]-s[a+1])*m,l[u+2]=s[a+2]+(c[a+2]-s[a+2])*m,f[u]=s[a+3]+(c[a+3]-s[a+3])*m,f[u+1]=s[a+4]+(c[a+4]-s[a+4])*m,f[u+2]=s[a+5]+(c[a+5]-s[a+5])*m;p.needsUpdate=d.needsUpdate=!0}};return o}function Zp({islandTop:e,clothWorkerUrl:t,syncCloth:n,field:o=[160,80]}){let r={t:{value:0},on:!0,spd:{value:1.8},gust:{value:new X(.9207,.3903,0)}},i=e;function s(v,g){let b=Math.sin(v*127.1+g*311.7)*43758.5453;return b-Math.floor(b)}let c=new Float64Array(256*6).fill(NaN);function m(v,g,b){c[v]=g,c[v+1]=b,c[v+2]=s(g,b),c[v+3]=s(g+1,b),c[v+4]=s(g,b+1),c[v+5]=s(g+1,b+1)}function p(v,g){let b=((g&15)*16+(v&15))*6;return(c[b]!==v||c[b+1]!==g)&&m(b,v,g),b+2}function d(v,g){let b=Math.floor(v),S=Math.floor(g),M=v-b,k=g-S;M=M*M*(3-2*M),k=k*k*(3-2*k);let h=p(b,S),_=c[h],z=c[h+1],R=c[h+2],D=c[h+3];return(_*(1-M)+z*M)*(1-k)+(R*(1-M)+D*M)*k}let l=new Float64Array(8),f=(v,g)=>{l[v]=c[g],l[v+1]=c[g+1],l[v+2]=c[g+2],l[v+3]=c[g+3]},a=Jr.toHalfFloat;function u(){let v=0,g=0;for(;v===0;)v=Math.random();for(;g===0;)g=Math.random();return Math.sqrt(-2*Math.log(v))*Math.cos(2*Math.PI*g)}let w={x:NaN,y:NaN,z:NaN},x={dir:new ze(.92,.39).normalize(),mean:1.8,U:1.8,adv:0,step(v){let b=.42*Math.sqrt(Math.max(this.mean,.3)/3);this.U+=.18*(this.mean-this.U)*v+b*Math.sqrt(v)*u(),this.U=Math.max(0,Math.min(this.U,this.mean*1.6+.5)),this.adv+=this.U*.85*v,r.spd.value=this.U,r.gust.value.set(this.dir.x,this.dir.y,this.adv*1.7)},at(v,g,b,S){return w.x=v,w.y=g,w.z=b,this.atPoint(w,S)},atPoint({x:v,y:g,z:b},S){let M=this.dir,k=v*M.x+b*M.y-this.adv,h=-v*M.y+b*M.x,_=d(k*.04,h*.1),z=d(k*.17+7.3,h*.24-3.1),R=.45+1*_+.35*(z-.5),D=.55+.45*Math.min(Math.max((g-i+.4)/5,0),1),B=this.U*R*D,L=(z-.5)*.45,O=Math.cos(L),H=Math.sin(L);return S.x=B*(M.x*O-M.y*H),S.y=B*(M.x*H+M.y*O),S}},E={W:o[0],H:o[1],box:null,tex:null,d:null,v:null,w0:null,uMin:{value:new ze},uSize:{value:new ze(1,1)},uTex:{value:null},uLean:{value:10},uFlut:{value:.03},init(v){this.box=v;let g=this.W*this.H;this.d=new Float32Array(g*2),this.v=new Float32Array(g*2),this.w0=new Float32Array(g);for(let b=0;b<this.H;b++)for(let S=0;S<this.W;S++)this.w0[b*this.W+S]=2*Math.PI*(1.15+.09*(d(S*.11,b*.13)-.5));this.data=new Uint16Array(g*4),this.tex=new hn(this.data,this.W,this.H,fr,pn),this.tex.minFilter=this.tex.magFilter=Jt,this.tex.wrapS=this.tex.wrapT=Ya,this.tex.needsUpdate=!0,this.uTex.value=this.tex,this.uMin.value.set(v.min.x,v.min.z),this.uSize.value.set(v.max.x-v.min.x,v.max.z-v.min.z)},step(v){if(!this.box)return;let{W:g,H:b,d:S,v:M,w0:k,data:h}=this,_=this.uSize.value.x/g,z=this.uSize.value.y/b,R=this.uMin.value.x,D=this.uMin.value.y,B=.38,L=.7,O=.16,H=3,P=x.dir.x,I=x.dir.y,T=x.adv,A=x.U,N=.55+.45*Math.min(Math.max((i+.4-i+.4)/5,0),1),q=.35,V=(1-q)*1.05*x.mean*x.mean*N*N,j=L*V*P,U=L*V*I,oe=L*q,ne=NaN,ee=NaN,Q=NaN,le=NaN;for(let ue=0;ue<b;ue++){let ae=D+(ue+.5)*z,ve=ae*I,Z=ae*P;for(let J=0;J<g;J++){let G=ue*g+J,F=G*2,Y=R+(J+.5)*_,fe=Y*P+ve-T,pe=-Y*I+Z,ce=fe*.04,K=pe*.1,te=Math.floor(ce),se=Math.floor(K);ce-=te,K-=se,ce=ce*ce*(3-2*ce),K=K*K*(3-2*K),(te!==ne||se!==ee)&&(ne=te,ee=se,f(0,p(te,se)));let _e=(l[0]*(1-ce)+l[1]*ce)*(1-K)+(l[2]*(1-ce)+l[3]*ce)*K;ce=fe*.17+7.3,K=pe*.24-3.1,te=Math.floor(ce),se=Math.floor(K),ce-=te,K-=se,ce=ce*ce*(3-2*ce),K=K*K*(3-2*K),(te!==Q||se!==le)&&(Q=te,le=se,f(4,p(te,se)));let we=(l[4]*(1-ce)+l[5]*ce)*(1-K)+(l[6]*(1-ce)+l[7]*ce)*K,Re=A*(.45+1*_e+.35*(we-.5))*N,Te=(we-.5)*.45,Le=Math.cos(Te),Me=Math.sin(Te),Be=Re*(P*Le-I*Me),lt=Re*(P*Me+I*Le),Qe=Math.sqrt(Be*Be+lt*lt),at=k[G],ko=J>0?F-2:F,Ft=J<g-1?F+2:F,Qt=ue>0?F-2*g:F,Rt=ue<b-1?F+2*g:F,rr=S[ko]+S[Ft]+S[Qt]+S[Rt]-4*S[F],Io=S[ko+1]+S[Ft+1]+S[Qt+1]+S[Rt+1]-4*S[F+1],To=j+oe*Qe*Be-at*at*S[F]-2*B*at*M[F]+H*rr,qo=U+oe*Qe*lt-at*at*S[F+1]-2*B*at*M[F+1]+H*Io;M[F]+=To*v,M[F+1]+=qo*v,S[F]+=M[F]*v,S[F+1]+=M[F+1]*v;let Ro=Math.sqrt(S[F]*S[F]+S[F+1]*S[F+1]);Ro>O&&(S[F]*=O/Ro,S[F+1]*=O/Ro),h[G*4]=a(S[F]),h[G*4+1]=a(S[F+1]),h[G*4+2]=a(Qe)}}this.tex.needsUpdate=!0}},y=Qp({url:n?null:t,dir:x.dir.toArray(),top:i,state:()=>[x.U,x.adv]});return{WIND:r,Wind:x,Grass:E,Cloth:y}}function Jp({onReport:e,onEnd:t}){let n=document.getElementById("loading"),o=n&&n.querySelector(".fill"),r=n&&n.querySelector(".pct"),i=-1,s=0,c=0,m=0,p="loading",d=a=>{if(!Number.isFinite(a))return;s=Math.max(s,Math.min(1,a));let u=s===1?100:Math.min(99,Math.round(s*100));u!==i&&(i=u,n?.report?.(u),o&&(o.style.transform="scaleX("+u/100+")"),r&&(r.textContent=u+"%"),n&&n.setAttribute("aria-valuenow",String(u)))},l=a=>{Number.isFinite(a)&&(c=Math.max(c,a),d(c))},f=a=>{clearInterval(m),m=setInterval(()=>{if(s>=a-5e-4){clearInterval(m);return}d(Math.max(c,s+(a-s)*.08))},120)};return d(.02),e(a=>{if(a.type==="progress"&&a.total)l(.02+.43*Math.min(1,a.loaded/a.total));else if(a.type==="stage"){let u={decoding:[.45,.6],building:[.6,.76],expanding:[.78,.803],warming:[.76,.99]}[a.stage];u&&typeof a.frac=="number"?(clearInterval(m),l(u[0]+(u[1]-u[0])*Math.min(1,a.frac))):u&&(l(u[0]),f(a.stage==="warming"?.855:u[1]))}else a.type==="ready"&&(clearInterval(m),l(1))}),addEventListener("message",a=>{a.origin!==location.origin||a.source!==window.parent||!a.data||p==="done"||a.data.isola==="progress"&&typeof a.data.f=="number"&&l(Math.min(.99,a.data.f))}),{ready(){p!=="done"&&(p="done",clearInterval(m),t())},get state(){return p}}}var eh=e=>(e=Math.min(1,Math.max(0,e)),e*e*(3-2*e)),h0=e=>Math.atan2(Math.sin(e),Math.cos(e)),X3=1.9;function th({camera:e,canvas:t,FLY:n,moving:o,groundY:r,trunk:i,onChange:s,enabled:c,lens:m=()=>{}}){let p={up:1.2,ahead:.1,lean:.46,dip:.2,nod:.09,wide:{fov:48,pitch:-.035},tall:{fov:64,pitch:-.02},open:40.2,near:.12,down:-1.15,high:.75},d=(Z=innerWidth/innerHeight)=>{let J=eh((Z-.5)/1.1),G=p.tall,F=p.wide,Y=G.fov+(F.fov-G.fov)*J,fe=2*Math.atan(Math.tan(p.open*Math.PI/180)/Z)*180/Math.PI;return{fov:Math.min(Y,Math.max(32,fe)),pitch:G.pitch+(F.pitch-G.pitch)*J}},l=0,f=null,a=()=>f?f.lens(innerWidth/innerHeight):d(),u=Z=>{Z===l&&!Z||(l=Z,m(Z,a().fov,p.near))},w=null,x=[],E="free",y=null,v=new Hc,g=new ze;function b(Z){Z.updateWorldMatrix(!0,!1);let J=Z.geometry;J.boundingBox||J.computeBoundingBox();let G=J.boundingBox.clone(),F=J.attributes.position,Y=-1/0,fe=new X,pe=(G.max.x-G.min.x)*.2,ce=(G.min.z+G.max.z)/2;if(F&&F.array)for(let _e=0;_e<F.count;_e++)fe.fromBufferAttribute(F,_e),Math.abs(fe.x)<pe&&fe.z>ce&&fe.y>Y&&(Y=fe.y);Number.isFinite(Y)||(Y=G.min.y+(G.max.y-G.min.y)*.4);let K=Z.matrixWorld.clone(),te=new X(0,Y,ce+(G.max.z-ce)*.15).applyMatrix4(K),se=new X().setFromMatrixColumn(K,2);se.y=0,se.normalize(),w={mat:K,inv:K.clone().invert(),bb:G,seat:te,fwd:se}}function S(Z,J=0){Z.updateWorldMatrix(!0,!1);let G=Z.geometry;G.boundingBox||G.computeBoundingBox();let F=G.boundingBox.clone();J&&F.expandByScalar(-J),x.push({inv:Z.matrixWorld.clone().invert(),bb:F})}let M=new X,k=new X,h=new Ke,_=new xc,z=new X;function R(Z,J,G,F,Y){if(M.copy(G.origin).applyMatrix4(Z),k.copy(G.direction).transformDirection(Z),h.copy(J),F){let fe=new X().setFromMatrixColumn(Y,0).length(),pe=new X().setFromMatrixColumn(Y,1).length(),ce=new X().setFromMatrixColumn(Y,2).length();h.min.x-=F/fe,h.max.x+=F/fe,h.min.y-=F/pe,h.max.y+=F/pe,h.min.z-=F/ce,h.max.z+=F/ce}return _.set(M,k),_.intersectBox(h,z)?z.applyMatrix4(Z.clone().invert()).distanceTo(G.origin):1/0}function D(Z,J,G){if(!w||!c())return!1;let F=t.getBoundingClientRect();g.set((Z-F.left)/F.width*2-1,-((J-F.top)/F.height)*2+1),e.updateMatrixWorld(),v.setFromCamera(g,e);let Y=v.ray,fe=w.seat.distanceTo(Y.origin),pe=F.height/2/Math.tan(e.fov*Math.PI/360),ce=Math.max(.05,(G?14:4)*fe/pe),K=R(w.inv,w.bb,Y,ce,w.mat);if(!Number.isFinite(K))return!1;for(let te of x)if(R(te.inv,te.bb,Y,0,null)<K-.3)return!1;if(i()){let te=i(),se=Y.origin.x-te.x,_e=Y.origin.z-te.z,we=Y.direction.x,Re=Y.direction.z,Te=we*we+Re*Re,Le=2*(se*we+_e*Re),Me=se*se+_e*_e-.6*.6,Be=Le*Le-4*Te*Me;if(Te>1e-9&&Be>0){let lt=(-Le-Math.sqrt(Be))/(2*Te);if(lt>0&&lt<K-.3&&Y.origin.y+Y.direction.y*lt<te.top)return!1}}return!0}let B=(Z,J,G,F=new X)=>F.set(w.seat.x+w.fwd.x*G-w.fwd.z*Z,w.seat.y+J,w.seat.z+w.fwd.z*G+w.fwd.x*Z),L=()=>Math.atan2(-w.fwd.x,-w.fwd.z);function O(Z,J,G=new X){B(0,p.up+Math.sin(J)*p.nod,p.ahead,G);let F=p.lean+p.dip*eh((-J-.15)/.75);return G.x+=Math.sin(Z)*F,G.z+=Math.cos(Z)*F,G}let H=()=>{let Z=L(),{pitch:J}=d();return{pos:O(Z,J),yaw:Z,pitch:J}};function P(){let Z=new X;w.mat.decompose(new X,new xt,Z);let J=w.seat.clone().applyMatrix4(w.inv),G=B(0,0,(w.bb.max.z-J.z)*Z.z+X3+.35),F=i();if(F){let Y=G.x-F.x,fe=G.z-F.z,pe=Math.hypot(Y,fe);if(pe<F.r+.2){let ce=(F.r+.2)/Math.max(pe,.001);G.x=F.x+Y*ce,G.z=F.z+fe*ce}}return G.y=Math.max(1.2,r(G.x,G.z)+1.8),{pos:G,yaw:n.yaw,pitch:Math.max(-.1,Math.min(.2,n.pitch))}}let I=Z=>(Z=Math.pow(Z,.85),Z*Z*Z*(Z*(6*Z-15)+10));function T(Z){let J=0;for(let ce=1;ce<Z.length;ce++)J+=Math.hypot(Z[ce].x-Z[ce-1].x,Z[ce].z-Z[ce-1].z);let G=Math.min(600,Math.max(8,Math.ceil(J/.08))),F=J/G,Y=[Z[0]],fe=1,pe=0;for(let ce=1;ce<G;ce++){let K=Z[fe-1],te=Z[fe],se=Math.hypot(te.x-K.x,te.z-K.z);for(;ce*F-pe>se&&fe<Z.length-1;)pe+=se,fe++,K=te,te=Z[fe],se=Math.hypot(te.x-K.x,te.z-K.z);let _e=(ce*F-pe)/(se||1);Y.push({x:K.x+(te.x-K.x)*_e,z:K.z+(te.z-K.z)*_e})}if(Y.push(Z.at(-1)),Z.length>2)for(let ce=Math.ceil(2*(.4/F)**2)+6;ce--;){let K=Y[0];for(let te=1;te<G;te++){let se=Y[te];Y[te]={x:se.x*.5+(K.x+Y[te+1].x)*.25,z:se.z*.5+(K.z+Y[te+1].z)*.25},K=se}}return{p:Y,L:J}}let A=.8,N=new X;function q(Z,J,G,F,Y=h0(J.yaw-n.yaw)){let fe=(F==="seated"?n.vel:N).clone().setY(0).clampLength(0,3);N.set(0,0,0),y={lens:l,T:G,from:{y:e.position.y,yaw:n.yaw,pitch:n.pitch},turn:Y,end:J,way:G?T([{x:e.position.x,z:e.position.z},...Z,{x:J.pos.x,z:J.pos.z}]):null,coast:fe,t:0,next:F}}function V(Z){let J=Z.x-w.seat.x,G=Z.z-w.seat.z,F=w.fwd,Y=-J*F.z+G*F.x,fe=J*F.x+G*F.z,pe=i(),ce=Y<0?-1:1,K=[];if(fe<.9&&!(Math.abs(Y)<1.2&&fe>.2)){if(pe){let te=B(ce*2.1,0,-.3),se=te.x-Z.x,_e=te.z-Z.z,we=Math.min(1,Math.max(0,((pe.x-Z.x)*se+(pe.z-Z.z)*_e)/(se*se+_e*_e||1)));Math.hypot(Z.x+se*we-pe.x,Z.z+_e*we-pe.z)<1.1&&(ce=-ce)}(Math.abs(Y)<1.6||fe<-.6)&&K.push(B(ce*2.15,0,-.3)),K.push(B(ce*1.35,0,.95))}else fe>1.1&&K.push(B(Math.max(-.5,Math.min(.5,Y)),0,.9));return{list:K,way:ce}}function j(){let{list:Z,way:J}=V(e.position),G=H(),F=h0(G.yaw-n.yaw);Math.abs(F)>2.6&&F*J>0&&(F-=J*2*Math.PI);let Y=0,fe=e.position;for(let pe of[...Z,G.pos])Y+=Math.hypot(pe.x-fe.x,pe.z-fe.z),fe=pe;q(Z,G,Math.min(7.2,Math.max(2.9,1.6+.85*Math.pow(Y,.62),2.2+.75*Math.abs(F))),"seated",F)}function U(Z,J=null){if(!(!(w||J)||E==="in"||E==="seated")){if(f=J,E="in",s(!0),f){let G=f.pose(innerWidth/innerHeight),F=h0(G.yaw-n.yaw);q([],G,Z?0:f.lasts(e.position.distanceTo(G.pos),Math.abs(F)),"seated",F),Z&&ne(0);return}Z?(q([],H(),0,"seated"),ne(0)):j()}}function oe(){if(E!=="seated"&&E!=="in")return;if(f){q([],f.out(n),f.up,"free"),E="out",s(!1);return}let Z=E==="seated"||e.position.distanceTo(w.seat)<1.6,J=P(),G=Z?[]:V(e.position).list;q(G,J,Z?1.7:2.2,"free"),E="out",s(!1)}function ne(Z){if(E!=="free"){if((E==="seated"||E==="in")&&o()&&oe(),n.vel.set(0,0,0),y){let J=y;J.t=Math.min(J.T,J.t+Z);let G=J.T>0?J.t/J.T:1,F=I(G),{from:Y,end:fe}=J;if(G<1){let{p:pe}=J.way,ce=J.t<A?J.t*(1-J.t/A)**3:0,K=F*(pe.length-1),te=Math.min(pe.length-2,Math.floor(K)),se=K-te;N.copy(e.position),e.position.set(pe[te].x+(pe[te+1].x-pe[te].x)*se+J.coast.x*ce,Y.y+(fe.pos.y-Y.y)*F,pe[te].z+(pe[te+1].z-pe[te].z)*se+J.coast.z*ce),Z>0&&N.subVectors(e.position,N).divideScalar(Z),n.yaw=Y.yaw+J.turn*F,n.pitch=Y.pitch+(fe.pitch-Y.pitch)*F}else e.position.copy(fe.pos),n.yaw=Y.yaw+J.turn,n.pitch=fe.pitch,N.set(0,0,0);n.lookX=n.lookY=0,u(J.lens+((J.next==="seated"?1:0)-J.lens)*F),e.rotation.set(n.pitch,n.yaw,0,"YXZ"),J.t>=J.T&&(E=J.next,y=null,f&&(E==="free"?f=null:f.settle()));return}E==="seated"&&(u(1),f?f.keep(n,Z,e.position):(n.pitch=Math.max(p.down,Math.min(p.high,n.pitch)),O(n.yaw,n.pitch,e.position)),e.rotation.set(n.pitch,n.yaw,0,"YXZ"))}}let ee=null,Q=null,le=0,ue=0,ae=!1;t.addEventListener("pointerdown",Z=>{Z.isPrimary&&Z.button===0&&(Q={id:Z.pointerId,x:Z.clientX,y:Z.clientY,t:performance.now()})}),addEventListener("pointerup",Z=>{let J=Q;if(Q=null,!J||Z.pointerId!==J.id)return;let G=Z.pointerType!=="mouse",F=G?12:6;Math.hypot(Z.clientX-J.x,Z.clientY-J.y)>F||performance.now()-J.t>600||(E==="free"&&D(Z.clientX,Z.clientY,G)?U(!1):E==="free"&&ee&&(g.set(Z.clientX/innerWidth*2-1,1-Z.clientY/innerHeight*2),e.updateMatrixWorld(),v.setFromCamera(g,e),ee.hit(v.ray)&&U(!1,ee)))}),t.addEventListener("pointermove",Z=>{if(Z.pointerType!=="mouse"||Z.buttons){ae&&ve(!1);return}let J=Z.clientX,G=Z.clientY,F=()=>{le=performance.now(),ve(E==="free"&&D(J,G,!1))};clearTimeout(ue),performance.now()-le>60?F():ue=setTimeout(F,60)}),t.addEventListener("pointerleave",()=>ve(!1));function ve(Z){Z!==ae&&(ae=Z,document.body.classList.toggle("over-bench",Z))}return{addBench:b,addOccluder:S,get offer(){return ee},set offer(Z){ee=Z},tick:ne,sit:U,stand:oe,pose:H,headAt:O,holds:()=>E!=="free",release(){E!=="free"&&(E="free",y=null,u(0),s(!1),f=null)},refit(){l&&m(l,a().fov,p.near)},lens:d,get state(){return E},get place(){return f},ready:()=>!!w&&c(),far:Z=>w?Math.hypot(Z.x-w.seat.x,Z.z-w.seat.z):1/0,get info(){return w&&{seat:w.seat.toArray(),fwd:w.fwd.toArray(),ground:r(w.seat.x,w.seat.z)}},LOOK:p}}function oh(e,t){let n=e.matrixWorld.clone().invert(),o=new ke,r=_s(n),i=new Lt,s=new Ke,c=new X,m=new X,p=[],d=new WeakMap;function l(x){if(!x.isPerspectiveCamera||x.isArrayCamera||!e.visible)return 0;x.updateWorldMatrix(!0,!1),o.multiplyMatrices(n,x.matrixWorld),c.setFromMatrixPosition(o);let E=c.z>t.z[1]?1:c.z<t.z[0]?-1:0;if(!E||c.y<.2||c.y>3.2)return 0;let y=t.z[E>0?1:0];if(Math.abs(c.z-y)>5)return 0;o.multiply(x.projectionMatrixInverse);for(let v=0;v<4;v++)if(m.set(v&1?1:-1,v&2?1:-1,-1).applyMatrix4(o),(m.z-y)*E<.1||(m.sub(c),m.z*E>=0)||(m.multiplyScalar((y-.4*E-c.z)/m.z).add(c),!(m.x>t.x[0]+.6&&m.x<t.x[1]-.6&&m.y>-.35&&m.y<3.3)))return 0;return E}function f(x){x?.visible&&(x.visible=!1,p.push(x))}function a(x,E){if(!x.visible||x.castShadow||!x.geometry.boundingBox)return;let y=d.get(x);y||(x.updateWorldMatrix(!0,!1),y=x.geometry.boundingBox.clone().applyMatrix4(o.multiplyMatrices(n,x.matrixWorld)),d.set(x,y)),(E>0?y.max.z<t.z[1]-1.5:y.min.z>t.z[0]+1.5)&&f(x)}function u(x,E,y,v){let g=l(x);if(g){if(f(E),v){o.multiplyMatrices(x.projectionMatrix,x.matrixWorldInverse).multiply(e.matrixWorld),i.setFromProjectionMatrix(o);let b=t.z[g>0?1:0],S=(M,k)=>{!M.visible||!M.geometry.boundingBox||(s.copy(r.local(M,k)),g>0?s.min.z=Math.max(s.min.z,b-.45):s.max.z=Math.min(s.max.z,b+.45),(s.isEmpty()||!i.intersectsBox(s))&&r.omit(M))};for(let{mesh:M,drift:k}of v)S(M,k);for(let M of y)S(M.mesh,1.05);return}for(let b of y)a(b.mesh,g)}}function w(){for(r.end();p.length;)p.pop().visible=!0}return{covered:l,begin:u,end:w}}var nh=[.003,.006],v0=6e3;function rh({camera:e,size:t=512,share:n=.05,knobs:o={}}){let r=[],i=[],s=new X,c=new X;function m(l,f=0){l.geometry.boundingSphere||l.geometry.computeBoundingSphere(),r.some(a=>a.o===l)||r.push({o:l,least:f})}function p(){if(o.lakeLevels===!1)return;let l=.5*t*Math.abs(e.projectionMatrix.elements[5])/n;for(let{o:f,least:a}of r){let u=f.geometry,w=u.index,x=u.boundingSphere;f.getWorldScale(c);let E=s.copy(x.center).applyMatrix4(f.matrixWorld).distanceTo(e.position)-x.radius*Math.max(c.x,c.y,c.z),y=w;for(let{error:v,index:g}of f.userData.lod?.fine||[])g.count<y.count&&(v<=a||E>v*l)&&(y=g);y!==w&&(i.push(f,w),u.setIndex(y))}}function d(){for(;i.length;){let l=i.pop();i.pop().geometry.setIndex(l)}}return{add:m,mirror:p,main:d,list:r}}var x0=5e4,ah=e=>e.isInterleavedBufferAttribute?e.data:e,g0=e=>{let t=e.getWorldScale(new X);return Math.max(t.x,t.y,t.z)||1};function sh(e,t){let n=new Set;for(let r of t){for(let i of Object.values(r.geometry.attributes))n.add(ah(i));r.geometry.index&&n.add(r.geometry.index)}let o=[];return e.traverse(r=>{r.isMesh&&r.geometry&&Object.values(r.geometry.attributes).some(i=>n.has(ah(i)))&&o.push(r)}),o}function ih(e,t,{workerUrl:n,ratio:o=.2,error:r=.03,far:i=null,farOnly:s=[],keep:c=new Set}){return new Promise((m,p)=>{let d;try{d=new Worker(n,{type:"module"})}catch(x){p(x);return}let l=[],f=performance.now(),a=0,u=(x,E,y,v)=>{let g=x.geometry,b=g.index,S=g.attributes.position;if(!b||!b.array||!S||g.groups.length)return;let M=S.count,k=new Float32Array(M*3);for(let _=0;_<M;_++)k[_*3]=S.getX(_),k[_*3+1]=S.getY(_),k[_*3+2]=S.getZ(_);let h=new Uint32Array(b.array);l.push({id:a,o:x,level:E,before:h.length/3,n:M}),d.postMessage({id:a++,index:h,positions:k,target:Math.max(3,Math.floor(h.length*y/3)*3),error:v/g0(x),lock:E==="near"},[h.buffer,k.buffer])};for(let x of e)u(x,"near",x.userData.lightenRatio||o,x.userData.lightenError||r),i&&u(x,"far",i.ratio,i.error);if(i)for(let x of s)u(x,"far",i.ratio,i.error);if(!l.length){d.terminate(),m([]);return}let w=new Map;d.onerror=x=>{d.terminate(),p(x.error||new Error(x.message))},d.onmessage=({data:{id:x,index:E}})=>{if(w.set(x,E),w.size<l.length)return;d.terminate();for(let g of t)g.geometry.dispose();let y=new Map;for(let g of l){let b=w.get(g.id),S=new be(g.n<=65536?new Uint16Array(b):b,1),M=g.o.userData.lod||(g.o.userData.lod={near:g.o.geometry.index,far:null,on:"near"});g.level==="near"?(g.o.geometry.setIndex(S),M.near=S):M.far=S;let k=y.get(g.o)||y.set(g.o,[g.o.name,g.before,g.before,g.before]).get(g.o);k[g.level==="near"?2:3]=b.length/3}for(let g of t)c.has(g.geometry)||yr(g,new Set);let v=[...y.values()];v.forEach(g=>g.push(Math.round(performance.now()-f))),m(v)}})}function gi(e){return e.filter(t=>t.geometry.index&&t.geometry.index.array&&t.geometry.attributes.position&&!t.geometry.groups.length).map(t=>{let n=t.geometry.attributes.position,o=n.count,r=new Float32Array(o*3);for(let i=0;i<o;i++)r[i*3]=n.getX(i),r[i*3+1]=n.getY(i),r[i*3+2]=n.getZ(i);return{o:t,positions:r,index:new Uint32Array(t.geometry.index.array),n:o,scale:g0(t)}})}function lh(e,{workerUrl:t,ratio:n=.04,error:o=.4,fine:r=null,later:i=s=>s()}){return new Promise((s,c)=>{let m;try{m=new Worker(t,{type:"module"})}catch(a){c(a);return}let p=performance.now(),d=new Map,l=[];for(let a of e)if(a.before=a.index.length/3,n&&l.push({j:a,ratio:n,error:o}),r)for(let u of r.errors)l.push({j:a,ratio:0,error:u,fine:!0});let f=l.length;if(!f){m.terminate(),s([]);return}m.onerror=a=>{m.terminate(),c(a.error||new Error(a.message))},m.onmessage=({data:{id:a,index:u}})=>{let{j:w,error:x,fine:E}=l[a],y=new be(w.n<=65536?new Uint16Array(u):u,1),v=d.get(w)||d.set(w,[w.o.name,w.before,0]).get(w),g=w.o.userData.lod||(w.o.userData.lod={near:w.o.geometry.index,far:null,on:"near"});if(E?((v.fine||={})[x]=u.length/3,u.length<g.near.count/2&&((g.fine||=[]).push({error:x,index:y}),g.fine.sort((b,S)=>b.error-S.error))):(g.far=y,v[2]=u.length/3),--f===0){if(m.terminate(),r)for(let{o:S}of e){let{near:M,fine:k}=S.userData.lod;k&&i(()=>b0(S,r.moving.includes(S)?k.at(-1).index:M))}let b=[...d.values()];b.forEach(S=>S.push(Math.round(performance.now()-p))),s(b)}},l.forEach(({j:a,ratio:u,error:w},x)=>{let E=l[x+1]?.j!==a,y=E?a.index:a.index.slice(),v=E?a.positions:a.positions.slice();m.postMessage({id:x,index:y,positions:v,target:Math.max(3,Math.floor(a.before*u)*3),error:w/a.scale,lock:!1},[y.buffer,v.buffer]),E&&(a.index=a.positions=null)})})}var Y3=e=>{let t=e.getWorldScale(new X),n=Math.max(t.x,t.y,t.z);return n/Math.min(t.x,t.y,t.z)<1.01?null:t.toArray().map(o=>o/n)};function y0(e){return e.filter(t=>(t.userData.lod?.near||t.geometry.index)?.array&&t.geometry.attributes.position&&!t.geometry.groups.length).map(t=>{let n=t.geometry,o=n.attributes.position.count,r=i=>{let s=new Float32Array(o*i.itemSize);for(let c=0,m=0;c<o;c++)for(let p=0;p<i.itemSize;p++)s[m++]=i.getComponent(c,p);return s};return{o:t,n:o,index:new Uint32Array((t.userData.lod?.near||n.index).array),positions:r(n.attributes.position),scale:g0(t),stretch:Y3(t),attributes:Object.keys(n.attributes).filter(i=>i!=="position"&&!/^(_tree_id|_height|_phase|aDye|aCloth)$/.test(i)).map(i=>({name:i,size:n.attributes[i].itemSize,array:r(n.attributes[i])}))}})}function Ha(e,t=3e3,n=()=>!1){let o=new Map,r=[];e.traverse(s=>{s.isMesh&&o.set(s.geometry,(o.get(s.geometry)||0)+1)});let i=s=>{for(;s;s=s.parent)if(s.userData.graded)return!0;return!1};return e.traverse(s=>{let c=s.geometry;!s.isMesh||!s.frustumCulled||/grass/.test(s.name)||s.isSkinnedMesh||s.isInstancedMesh||s.isBatchedMesh||c.isInstancedBufferGeometry||Array.isArray(s.material)||!c.index||(s.userData.lod?.near||c.index).count<t*3||c.groups.length||c.morphAttributes.position||c.drawRange.start||c.drawRange.count!==1/0||s.onBeforeRender!==dr.prototype.onBeforeRender||o.get(c)>1||c.userData.dynamic||s.userData.dynamic||s.userData.lod?.fine||Object.values(c.attributes).some(m=>m.isInstancedBufferAttribute||m.usage===Za)||i(s)||n(s)||r.push(s)}),r}function w0(e,{workerUrl:t,errors:n=[.003,.006,.01,.02],each:o=()=>{}}){return new Promise((r,i)=>{if(!e.length){r([]);return}let s;try{s=new Worker(t,{type:"module"})}catch(l){i(l);return}let c=[],m=performance.now(),p=0,d=()=>{let{o:l,index:f,positions:a,attributes:u,scale:w,stretch:x}=e[p];s.postMessage({mesh:{index:f,positions:a,attributes:u,scale:w,stretch:x,errors:n,keep:l.userData.keepThin??.5}})};s.onerror=l=>{s.terminate(),i(l.error||new Error(l.message))},s.onmessage=({data:l})=>{let f=e[p],a=f.o.userData.lod||={near:f.o.geometry.index,far:null,on:"near"},u=a.near.count,w=[f.o.name,f.index.length/3,u/3];l.forEach((x,E)=>{x.length>u/1.5||(u=x.length,w.push(u/3),(a.fine||=[]).push({error:n[E],index:new be(f.n<=65536?new Uint16Array(x):x,1)}))}),c.push(w),o(f),f.index=f.positions=f.attributes=null,++p<e.length?d():(s.terminate(),c.ms=Math.round(performance.now()-m),r(c))},d()})}function b0(e,t){let n=null;e.userData.castIndex=t,e.onBeforeShadow=()=>{n=e.geometry.index,e.geometry.setIndex(t)},e.onAfterShadow=()=>{n&&e.geometry.setIndex(n),n=null}}function ch(e=!1){let t=[],n=new Float64Array(16);return{add:o=>{t.push(o)},get waiting(){return t.length},look({matrixWorld:{elements:o}}){let r=0;for(let i=0;i<16;i++)r=Math.max(r,Math.abs(o[i]-n[i])),n[i]=o[i];if(e||r>.002)for(;t.length;)t.shift()()}}}function kn({at:e=80,back:t=65}){let n=[],o=new X,r=new X;function i(f){f.geometry.boundingSphere||f.geometry.computeBoundingSphere(),n.push(f)}let s=!1;function c(f){s=!1;for(let a of n){let u=a.userData.lod;if(!u||!u.far)continue;o.copy(a.geometry.boundingSphere.center).applyMatrix4(a.matrixWorld),a.getWorldScale(r);let w=o.distanceTo(f.position)-a.geometry.boundingSphere.radius*Math.max(r.x,r.y,r.z);u.on==="near"&&w>e?(a.geometry.setIndex(u.far),u.on="far",s=!0):u.on==="far"&&w<t&&(a.geometry.setIndex(u.near),u.on="near",s=!0)}}function m(f){return c(f),s}function p(){for(let f of n){let a=f.userData.lod;a&&a.far&&a.on==="near"&&f.geometry.setIndex(a.far)}}function d(){for(let f of n){let a=f.userData.lod;if(a&&a.far&&a.on==="near"){let u=a.drawn||a.near;f.geometry.index!==u&&f.geometry.setIndex(u)}}}function l(f,a,u=1/3){for(let w of n){let x=w.userData.lod;if(!x.fine)continue;o.copy(w.geometry.boundingSphere.center).applyMatrix4(w.matrixWorld),w.getWorldScale(r);let E=o.distanceTo(f.position)-w.geometry.boundingSphere.radius*Math.max(r.x,r.y,r.z),y=x.on==="far"?x.far:x.near;for(let{error:v,index:g}of x.fine)g.count<y.count&&E>(x.drawn===g?.9:1)*v*a/u&&(y=g);x.drawn=y,w.geometry.index!==y&&w.geometry.setIndex(y)}}return{add:i,update:m,meshes:n,mirror:p,main:d,eye:l}}var fn=typeof WebAssembly=="object"&&Ji.supported,_o=fn?Ji:(await import("./meshopt_decoder_reference.module-4HGMMLP2.js")).MeshoptDecoder;fn||console.warn("WebAssembly is unavailable here: the world decodes in plain JS (slower)");var co="v908",q0="9f83aca2",zh,Q3=new Promise(e=>{zh=e}),We=new URLSearchParams(location.search).has("dev");We&&document.body.classList.add("dev");var kh=Promise.resolve(Wd).then(U1),Ee=new URLSearchParams(location.search),ro=matchMedia("(hover: none) and (pointer: coarse)").matches,Ce={lodOff:!1,lodRangeOff:!1,mirrorKeep:void 0,kuwLoop:!1,shadow:0,noMirror:!1,mirrorEveryFrame:!1,shadowEveryFrame:void 0,shadowHold:!1,mirrorHold:void 0,mirrorHoldMode:"direction",shadowCache:!0};window.KNOBS=Ce;Ce.slim=qf;var Jn=Ee.has("capture")?null:Gd(),G0=js&&!Jn;Jn&&Cd();var{WORLD_URL:Th,GLB_URL:Rh,GLB_ABS:T0,GLB_BYTES:fh,halfMeadow:Z3,MEADOW_URL:J3,MEADOW_ABS:e5,MEADOW_SOURCE:Ci,MEADOW_REST_URL:t5,MEADOW_REST_ABS:Lh}=Of(Ee,We,ro&&fn);window.WORLD_URL=Th;var or=Jp({onReport:Nd,onEnd:()=>{Eo.readyAt||(Eo.readyAt=performance.now()),setTimeout(()=>document.body.classList.add("ready"),js?1800:300)}}),U0,Ah=new Promise(e=>{U0=e}),Hh=async e=>{let t=G0?await Fd(T0,co,fh):null;return pt(()=>ys({url:Rh,abs:T0,blob:t,size:fh,asked:e,cache:!Th&&!We&&!t?"background":!1},(n,o)=>{yt({type:"progress",loaded:n,total:o}),o-n<25e4&&U0()}),"the island",cs)},Dh=e=>(console.error("island_world.glb failed to load",e),rn("The island could not load."),null),o5=performance.now(),Bh=null,uh=G0?null:new Promise(e=>{Bh=e}),V0=G0?null:Hh(Bh).catch(Dh),Wh=sf(co),n5=ro&&!(We&&Ee.has("phonesky"))?cf(!0,q0):null;uh&&await Promise.race([uh,new Promise(e=>setTimeout(e,100))]);var ge=(()=>{try{return new Sc({powerPreference:ro?"high-performance":"default",antialias:Ee.has("aa"),preserveDrawingBuffer:Ee.has("capture")})}catch(e){throw rn("This browser could not start WebGL 2 for the island."),e}})();ge.debug.checkShaderErrors=We;V0||=Hh().catch(Dh);var R0=()=>pt(el(()=>import("./ktx2-loader-3FGZJ36M.js"),"the texture reader"),"the texture reader",cs),Ph=/island_world_phone/.test(Rh),Hi=j1(ge),Nh=async(e,t)=>Hi?new Ts:Object.assign(new(await e).KTX2Loader().setWorkerLimit($i).setTranscoderPath(new URL("./basis/",location.href).href).detectSupport(ge),{early:t}),$0=Ph&&!Hi?R0():null,r5=$0&&lf();for(let e of[$0,window.GRIDS_FETCH])e?.catch(()=>{});ro&&f0(ge,4);jc(ge,{size:ro?512:1024});Qc(ge,ro?512:1024);Yc(ge);gp(ge,()=>or.state!=="done"?!1:(W0.last&&!(Jn&&performance.now()-Se.ready<6e4)&&qd({...W0.last,hour:uo?.turn??0,bench:qe.state!=="free"&&!qe.place}),!0));ge.shadowMap.enabled=!0;ge.shadowMap.type=rc;var a5=e=>pt(()=>import("./detect-gpu-N7LOP73L.js"),"the table of GPUs").then(t=>t.getGPUTier(e)),ln=!ro&&!Ee.get("tier")&&!Ee.has("capture")?await vr(a5({glContext:ge.getContext(),benchmarksURL:"./gpu-benchmarks"}).catch(()=>null),"the table of GPUs",4e3):null,j0=!!(ln&&ln.type==="BENCHMARK"&&ln.tier<=1),s5=j0||!fn;fn||console.info("no WebAssembly (the JavaScript optimizer is blocked here): the light tier");ln&&console.info(`gpu: ${ln.gpu||"?"} rank ${ln.tier} (${ln.type})${ln.fps?" (~"+ln.fps+" fps in the table)":""}${j0?" - the light tier":""}`);var Oh=!1,zo=Bp({renderer:ge,q:Ee,touchFirst:ro,dev:We,knobs:Ce,mirrorTarget:()=>fo&&fo.userData.mirror,onDprChange:()=>{Oh&&St.resize()},light:s5,hooks:{samples:e=>{let t=St.samples;return St.setSamples(e),t},kuwHalf:e=>{let t=St.kuwaharaHalf;return St.setKuwaharaHalf(e),t},bladeNear:e=>{let t=Fa.value;return Fa.value=e,bs({near:e,far:Gi.value,from:tr.value.x,to:tr.value.y,feet:Ui.value}),t}}}),he=zo.memory,Eo=zo.TIER;he&&f0(ge,4);window.TIER=Eo;window.applyDpr=zo.applyDpr;Object.assign(ge.domElement.style,{display:"block",width:"100%",height:"100%",objectFit:"cover"});ge.setDrawingBufferSize(innerWidth,innerHeight,zo.fitDpr(zo.dpr));addEventListener("resize",zo.requestResize);ge.toneMapping=fc;ge.outputColorSpace=Lo;document.getElementById("app").appendChild(ge.domElement);var xe=new Uo;Ee.has("noorder")||Jf(De,ge,xe);var L0=null,Ht=tp(),Ch=e=>{let t=window.HOUSE_WALK;return t?.ajar?t.windows?.glass(e)||null:Qn?.from(e.position)?Qn:null},i5=bm(xe,Ko,Ce,Ch,()=>N0,Ht,e=>Ce.storeys!==!1&&window.HOUSE_WALK?.ajar&&window.HOUSE_WALK.storeys?.from(e)||null,e=>L0?.from(e.position)?L0:null);xe.background=new jt("#8b95ab");xe.fog=new _c("#98a0b2",900,3400);var A0={value:null},Ia={value:new X(.84,.242,.485).normalize()},K0={value:1},dh=window.GRIDS_FETCH,An=await pt(el(async()=>{let e=dh||fetch("./world-grids.bin?v="+co);dh=null;let t=await e;if(!t.ok)throw new Error("world-grids.bin "+t.status);return G1(await t.arrayBuffer())},"the ground"),"the ground",cs).catch(e=>{throw rn("The island could not load."),e});L0=pp(An.island);var l5=up(An.island),Xr={...An.profile,originalGround:An.ground},Dt=Lf?Af(An.island,.02,{trunk:$o}):null,Fh=Xr.offsets[re.nodes.house],Ne={state:"idle",pending:!1,door:null,load:()=>{}},kt={value:1};for(let e of Object.values($s.views))for(let t of["eye","target"])e[t][1]+=Fh;var er=[],Fi={value:af(new Tc,"./interior-warm.webp?v="+q0,"the room's paint")};he&&(Fi.value.userData.halved=!0);er.push(Fi.value);Fi.value.colorSpace=Lo;var nr=Ee.has("capture")||matchMedia("(prefers-reduced-motion: reduce)").matches,c5=!he&&(!nr||We||Ee.has("capture")),$t=ff({scene:xe,build:q0,plate:n5,phone:he&&!(We&&Ee.get("phonesky")==="0"),visibleSun:Ia,visibleSunOn:K0,billow:c5,still:nr,halve:e=>{he?Ms(e,1024):We&&Ee.get("sky")==="half"&&Ms(e,1024)}});er.push($t.panoTex);$t.billowTex&&er.push($t.billowTex);A0.value=$t.panoTex;window.SKY=$t;var Ih=Yp({canvas:ge.domElement}),{camera:de,controls:X0,heroFov:qh,HORIZON:Y0,applyHorizon:Ii,LOOKAT:Di,setCamMode:Gh,restoreHero:Q0,restoreDefault:Uh}=Ih,Z0=e=>(...t)=>(qe.release(),e(...t));window.LOOKAT=Z0(Di);window.restoreHero=Z0(Q0);window.restoreDefault=Z0(Uh);var{COLLIDE:lo,groundY:Je,registerBox:mh,registerLine:f5,buildGroundGrid:u5,collideCamera:Vh}=Hp({camera:de,grid:An.island}),Bi=bp({groundY:Je});window.COLLIDE=lo;window.groundY=Je;var Mo=Dp({camera:de,controls:X0,groundY:Je,locked:()=>Ne.pending,canvas:ge.domElement,hud:document.getElementById("hud"),stickEl:document.getElementById("stick"),collideCamera:(e,t)=>{qe.holds()||Vh(e,t)},fov0:qh(innerWidth/innerHeight),touchFirst:ro,onHeroKey:()=>{qe.release(),Q0()}});Ih.bindFly(Mo);var{FLY:Ct,MOVE:H0,fly:$h,walk:jh}=Mo;await new Promise(e=>setTimeout(e,0));var Tt=fu({scene:xe,camera:de,groundY:Je,still:nr,lightTier:he,wind:()=>bt.gust.value});window.LIFE=Tt;await new Promise(e=>setTimeout(e,0));var Kh=[],Wi=null,S0=(e,...t)=>{Wi?Wi[e](...t):Kh.push([e,t])},d5=()=>pt(()=>import("./songbird-ZLMLUW6B.js"),"the goldfinch").then(async({createSongbird:e})=>{let t=e({scene:xe,camera:de,groundY:Je,obstacles:lo,still:Ee.has("capture"),calm:nr&&!Ee.has("capture"),sunward:Ia,visitor:()=>({seated:qe.state==="seated"&&!qe.place||et?.seated,indoors:!!window.HOUSE_WALK?.walking,free:or.state==="done"}),hour:()=>uo?.dark?1:0});for(let[n,o]of Kh)t[n](...o);t.root.visible=t.shade.visible=!1;{let n=[];for(let o of[t.root,t.shade])o.traverse(r=>r.isMesh&&n.push(r));await St.prepare(xe,de,n)}window.SONGBIRD=Wi=t}).catch(e=>console.warn("the goldfinch did not come",e));window.MOVE=H0;var qe=th({camera:de,canvas:ge.domElement,FLY:Ct,groundY:Je,trunk:()=>lo.trunk,moving:()=>Mo.KEYS.w||Mo.KEYS.a||Mo.KEYS.s||Mo.KEYS.d||!!(H0.f||H0.r),enabled:()=>or.state==="done"&&Ct.on&&!Ne.pending,lens:(e,t,n)=>{Y0.hold=1-e;{let o=window.HOUSE_WALK?.within?.08:lo.close?c0:1.5;de.near=o+(n-o)*Math.min(1,e*2.4)}de.fov=Ct.fov0+(t-Ct.fov0)*e,Ii()},onChange:e=>{document.body.classList.toggle("seated",e),qe.place?(qe.place.dim(e),p5()):m5(e)}});We&&(window.OPENING=or,window.SEAT=qe);var uo=null,D0=null;function m5(e){uo?uo.sit(e):e&&J0()}function J0(){return cn?D0||=pt(()=>import("./hours-2LYRNM3K.js"),"the hours").then(({createHours:e})=>{let t=[];return xe.traverse(n=>{n.material?.name?.startsWith(re.prefixes.houseWindow)&&n.geometry.attributes.position.count===4&&t.push(n)}),e({renderer:ge,scene:xe,camera:de,sky:$t,sea:fo,sun:Ln,oilSun:rt,shadow:Pe,post:St,seat:qe,groundY:Je,panes:t,home:xe.getObjectByName(re.nodes.house),house:()=>window.HOUSE_WALK,warpAt:eo.has("warp")?n=>o2(n,Na):null,life:Tt,phone:he,still:nr})}).then(e=>(uo=e,We&&(window.HOURS=e),e.sit(!qe.place&&(qe.state==="in"||qe.state==="seated")),e)).catch(e=>{D0=null,console.warn("the hours did not load",e)}):null}var Pi=null,ph=null;function p5(){let e=qe.place;cn&&(ph||=pt(()=>import("./loft-sights-A2K72HHE.js"),"the loft's sights").then(({createLoftSights:t})=>{Pi=t({renderer:ge,scene:xe,camera:de,sea:fo,post:St,groundY:Je,still:nr,pose:e.pose(innerWidth/innerHeight),hour:()=>uo?.turn??0,sails:()=>((uo?.on?uo.U.uDrift.value:0)+$t.shift.value)*2*Math.PI,swell:$t.grown,plate:$t.panoTex,leaper:Tt?.leap,phone:he}),We&&(window.LOFTDAY=Pi)}).catch(t=>{ph=null,console.warn("the loft's sights did not load",t)}))}var _0=null,hh=!1,E0=null,vh=!1;function h5(){let e=window.HOUSE_WALK?.foot>2.6;e&&!vh&&(vh=!0,pt(()=>import("./loft-seat-E3DCQGCQ.js"),"the seat in the loft").then(o=>{E0=o.loftSeat({walk:window.HOUSE_WALK,still:nr,free:()=>or.state==="done"&&!Ne.pending,taken:()=>!!et?.busy||Ao().asks}),We&&(window.LOFTSEAT=E0)}).catch(o=>console.warn("no cushions to sit on",o)));let t=qe.place||(e?E0:null),n=(t||qe).far(de.position);if(!t&&n<16&&!D0&&qe.ready()&&!Ee.has("capture")&&J0(),_0)return _0.near(n,t);hh||!(t||n<16&&qe.ready())||(hh=!0,pt(()=>import("./bench-prompt-XFBJIW7L.js"),"the words by the bench").then(({createBenchPrompt:o})=>{_0=o({seat:qe,touch:ro,taken:()=>!!et?.busy||!!window.HOUSE_WALK?.walking||Ao().asks||!!document.querySelector(".seat-chip.on")})}).catch(o=>console.warn("no words by the bench",o)))}var B0=!1,W0=Ud({camera:de,fly:Ct,free:()=>or.state==="done"&&Ct.on&&qe.state==="free"&&!et?.busy&&!Ne.pending&&!window.SCROLL?.busy&&!window.HOUSE_WALK?.guiding&&!window.HOUSE_WALK?.climbing}),ki=null,Ti=null,Fo=null,yi=[],Bt=[Tt.insects.mesh,Tt.insects.wings],P0,N0=[],Qn=null,wi=null,an=kn({at:38,back:32}),Wa=kn({at:54,back:51}),xh=kn(he?{at:12,back:9.5}:{at:34,back:28}),Ri=kn(he?{at:45,back:40}:{at:90,back:80}),Oo=he&&fn&&!Ee.has("fulldetail")?[]:null,v5=he&&fn&&!Ee.has("fulldetail"),Zn=!he&&fn&&!(We&&Ee.get("mirrorlod")==="0")?[]:null,bi=Zn?rh({camera:de,knobs:Ce}):null,gh=[.003,.01],Xh=Zn?kn({at:1/0,back:-1/0}):null,qi=he&&!Ee.has("fullmeadow"),Yt=[],fo=null,cn=null,Yh=Ls(2.45,Xr),{WIND:bt,Wind:Ca,Grass:wt,Cloth:Ie}=Zp({islandTop:Yh,clothWorkerUrl:new URL("./cloth-worker.js?v="+co,import.meta.url).href,syncCloth:Ee.has("syncCloth"),field:he?[96,48]:[160,80]});Ie.eye=de.position;Ie.start();var{Tree:Wt,TREE_VOLUME:x5,BARK_DECL:g5,BARK_GIRTH:y5}=jp({wind:()=>Ca,collide:lo}),w5=Wh.crown,b5=Wh.foot,S5={value:new jt(.269,.1863,.1262)},yh=null,Co=null,Qh=null,Yr=hp(he?{keep:.4,mirrorKeep:.3,scale:1.38,mirrorScale:1.38,far:{keep:.22,from:28,to:44,scale:1.4}}:{keep:1,mirrorKeep:.56,scale:1.1,mirrorScale:1.75}),Gi={value:he?.06:.25},tr={value:new ze(he?6:5,he?60:38)},Fa={value:he?.2:1},Zh={value:he?2.04:1e3},Ui={value:he?.26:0};bs({near:Fa.value,far:Gi.value,from:tr.value.x,to:tr.value.y,feet:Ui.value});var Vi=Ff[he?"phone":"desk"],Jh={value:new ze(...Vi.bare)},e2={value:new tt(...Vi.kin)},_5={value:new ze(...Vi.rise)};nl(Vi.bare);We&&(window.NEARGRASS={BARE:Jh,KIN:e2,setBare:nl,near:e=>{Fa.value=e,bs({near:e,far:Gi.value,from:tr.value.x,to:tr.value.y,feet:Ui.value})}});var sn=he?kn({at:80,back:65}):null,Li=he?kn({at:1/0,back:-1/0}):null,Da=null,Pa=ch(Ee.has("capture"));window.CROWN=Co;var Rn={level:{value:.02}};cm(kh,Rn.level);var Na=new Ke,rt=Ia,Pe={map:{value:null},near:{value:null},matrix:{value:new ke},size:{value:new ze(2048,2048)},on:{value:0},lite:{value:he&&!Ee.has("fulldetail")&&!(We&&Ee.get("shlite")==="0")?1:0}},t2={value:0},Ni={value:1},ec={value:he?.35:.25},O0={c:{value:new X},h:{value:new X(1,1,1)}},$r=null,So={c:{value:new tt(0,0,1,0)},half:{value:new ze(0,0)},hc:{value:new tt(0,0,1,0)},hh:{value:new ze(0,0)}};function o2(e,t){let n=[.6436,-.7654],o=[-.7654,-.6436],r=e.x+1.75,i=e.z+4.387,s=r*n[0]+i*n[1],c=r*o[0]+i*o[1],m=t.max.y-t.min.y,p=Math.min(1,Math.max(0,(e.y-t.min.y)/m)),d=(v,g,b)=>{let S=Math.min(1,Math.max(0,(b-v)/(g-v)));return S*S*(3-2*S)},l=s/6.87,f=c/4.63,a=v=>Math.min(1.2,Math.max(-1.2,v)),u=-.16*(1-l*l)*d(.45,1,p)+.045*Math.sin(l*5.1+1.3)*d(.4,.62,p),w=.055*p*(.6+.4*Math.sin(l*2.3+.7))*a(f),x=.04*p*(.6+.4*Math.sin(f*2.9+2.1))*a(l),E=o[0]*w+n[0]*x+.018*Math.sin(e.y*1.7+s*.9)*p,y=o[1]*w+n[1]*x+.018*Math.sin(e.y*1.3+c*1.1)*p;return new X(E,u,y)}var E5={value:Vn.points.slice(0,-1).map((e,t)=>new tt(...e,...Vn.points[t+1]))},M5=`
  varying vec2 vEntryRest;
  varying float vBladeH;

  uniform mat4 uShMatrix;
  varying vec4 vShCoord;
  ${xa}
  ${Us}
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
  const float ISLAND_TOP = ${Yh.toFixed(2)};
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
`,wh=`varying float vBladeSide, vBladeNear, vBladeAlong, vGust; varying vec3 vBladeW, vDeep;
`,z5=`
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
  #endif`,k5=he?`
  vDeep=mix(mix(vec3(1.26,1.27,1.24),vec3(.99,1.01,.95),clamp(vBladeH,0.,1.)),vec3(.90,.92,.93),smoothstep(45.,110.,length(cameraPosition.xz-vEntryRest)))*mix(mix(vec3(.38,.58,.54),vec3(1.44,1.48,.95),turfMass(vEntryRest,.10)),vec3(1.),smoothstep(58.,86.,length(cameraPosition.xz-vEntryRest)));`:`
  { float off_=length(cameraPosition.xz-vEntryRest), near_=1.-smoothstep(16.,40.,off_), here_=1.-smoothstep(58.,86.,off_); vDeep=vec3(.90,.92,.93);
  if(near_>0.){ vec2 q=vEntryRest; float hill=turfMass(q,.10), open_=smoothstep(.02,mix(.92,.56,hill),clamp(vBladeH,0.,1.));
    vDeep=mix(vDeep,mix(mix(mix(vec3(.66,.78,.84),vec3(.38,.51,.58),hill),vec3(.94,.97,.97),smoothstep(.22,.46,(cameraPosition.y-1.)/max(off_,1.))),mix(vec3(.96,.98,.97),vec3(1.04,1.06,1.03),hill),open_)*mix(.93,1.30,smoothstep(4.,27.,off_)),near_); }
  if(here_>0.){ float mass_=turfMass(vEntryRest,.10); vDeep*=mix(vec3(1.),mix(vec3(.38,.58,.54),vec3(1.44,1.48,.95),mass_)*turfAir(vEntryRest,mass_),here_); } }`,T5="diffuseColor.rgb *= 1. + vGust * vec3(.62, .52, .30) * (.30 + .70 * smoothstep(.10, .80, vBladeH));";function Ur(e,t,n=!1,o=[1,1,1],r=!1,i=!1,s=!1,c=null){let[m,p,d]=o.map(l=>l.toFixed(4));e.onBeforeCompile=l=>{if((t==="blade"||t==="tree")&&(l.uniforms.uGardenBrush=Vo()),l.uniforms.uWt=bt.t,t==="blade"&&(l.uniforms.uWindMean=bt.spd,l.uniforms.uGustDir=bt.gust,l.vertexShader=`uniform float uWindMean; uniform vec3 uGustDir;
`+l.vertexShader),t==="tree"&&c&&Object.assign(l.uniforms,c),l.uniforms.uMirror=t2,l.uniforms.uLod=Ni,l.uniforms.uLodFar=Gi,l.uniforms.uLodNear=Fa,l.uniforms.uLodFeet=Ui,l.uniforms.uLodRamp=tr,l.uniforms.uWidenMax=Zh,l.uniforms.uBare=Jh,l.uniforms.uKin=e2,l.uniforms.uRise=_5,l.uniforms.uMirrorKeep=ec,l.uniforms.uMirrorScale=Gf,l.uniforms.uStepC=So.c,l.uniforms.uStepHalf=So.half,l.uniforms.uHouseC=So.hc,l.uniforms.uHouseHalf=So.hh,Dt&&t==="blade"&&(Object.assign(l.uniforms,Dt.uniforms),l.vertexShader=gn+jo+us+l.vertexShader,l.fragmentShader=gn+jo+l.fragmentShader),t==="tree"&&(l.vertexShader=l.vertexShader.replace("#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )","#if 1")),t==="tree"&&n&&(l.vertexShader=Ou+l.vertexShader.replace("#include <beginnormal_vertex>",`#include <beginnormal_vertex>
 objectNormal=leafMotion()*objectNormal;`)),t==="tree"&&(l.vertexShader=uu+l.vertexShader.replace("#include <defaultnormal_vertex>",`objectNormal=trunkRotation(treeAnchor(${n?"_leaf_pivot":"position"}).y)*boughRotation()*shootRotation()*objectNormal;
#include <defaultnormal_vertex>`)),t==="blade"&&n&&(l.vertexShader=`#define HAS_HEIGHT
attribute float _height;
`+l.vertexShader),t==="cut"){let f=he?`#define SHADE_AT_POINTS
`:"";l.vertexShader=f+(f&&Pr)+Fo.CUT_VERT+l.vertexShader,l.fragmentShader=f+Fo.CUT_FRAG+Fo.CUT_GLSL+l.fragmentShader.replace("#include <map_fragment>","")}t==="blade"&&r&&(l.vertexShader=`#define HAS_PHASE
attribute float _phase;
`+l.vertexShader),t==="blade"&&i&&s?(l.vertexShader=`#define HAS_ROOT
#define ROOT_REL
attribute vec4 _root3q;
uniform vec3 uRootC, uRootH;
#define _root3 (uRootC + uRootH * _root3q.xyz)
#define _root (_root3.xz)
`+l.vertexShader,l.uniforms.uRootC=O0.c,l.uniforms.uRootH=O0.h,l.vertexShader=l.vertexShader.replace("attribute float _height;",`attribute vec4 _height4;
#define _height (_height4.x)`)):t==="blade"&&i&&(l.vertexShader=`#define HAS_ROOT
attribute vec2 _root;
`+l.vertexShader),l.uniforms.uGrassLean=wt.uLean,l.uniforms.uGrassFlut=wt.uFlut,l.uniforms.uGrassTex=wt.uTex,l.uniforms.uGrassMin=wt.uMin,l.uniforms.uGrassSize=wt.uSize,l.uniforms.uTrunk=Wt.uTrunk,l.uniforms.uBranch=Wt.uBranch,t==="tree"&&(l.uniforms.uGustDir=bt.gust),l.uniforms.uTreeBase=Wt.uBase,l.uniforms.uTreeH=Wt.uHeight,l.uniforms.uFlutter=Wt.uFlutter,l.uniforms.uTreeC=Wt.uCentre,l.uniforms.uTreeW=Wt.uWidth,l.uniforms.uLeafScale=Yr.uniforms.uLeafScale,l.uniforms.uShMatrix=Pe.matrix,l.uniforms.uShMap=Pe.map,l.uniforms.uShNear=Pe.near,l.uniforms.uShSize=Pe.size,l.uniforms.uShOn=Pe.on,l.uniforms.uShLite=Pe.lite,(t==="blade"||t==="cut")&&(Object.assign(l.uniforms,Bi.uniforms),l.vertexShader=`#define HAS_PART
`+ui()+l.vertexShader),t==="blade"&&(l.uniforms.uBladeSun=rt,l.vertexShader=`#ifndef BLADE_FAR
#define BLADE_NEAR
#endif
`+wh+Pr+l.vertexShader,l.fragmentShader=wh+`uniform vec3 uBladeSun;
#ifdef SHADE_AT_POINTS
varying float vShade;
#endif
`+l.fragmentShader),t!=="tree"&&(l.uniforms.uRearEntry=E5,l.uniforms.uRearEntryBounds={value:new tt(Math.min(...Vn.points.map(f=>f[0]))-.6,Math.min(...Vn.points.map(f=>f[1]))-.6,Math.max(...Vn.points.map(f=>f[0]))+.6,Math.max(...Vn.points.map(f=>f[1]))+.6)},l.vertexShader=`uniform vec4 uRearEntry[8];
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
        ${t==="cut"?Fo.CUT_PAINT:""}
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
         ${z5}
         diffuseColor.rgb*=vDeep;
         ${T5}
         `:""} ${t==="cut"?"":`{
#ifdef SHADE_AT_POINTS
 float msh = vShade;
#else
 float msh = meadowShadow();
#endif
 diffuseColor.rgb *= sceneTurfLight(msh) * sceneTurfTint(msh); ${t==="blade"?"diffuseColor.rgb = sceneTurfSoft(diffuseColor.rgb);":""} }`}`)),l.vertexShader=M5+l.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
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

        vBladeAlong=length(transformed*vec3(${m}, ${p}, ${d}))*(1.+.78*(1.-hem));
        #endif
        #ifdef LOOK_GROUND
        transformed.y += footSink / ${p};
        #endif
        transformed += _root3 / vec3(${m}, ${p}, ${d});
        #endif
        vec3 wpos = (modelMatrix * vec4(transformed, 1.0)).xyz;
        vEntryRest = wpos.xz;
        ${t==="tree"?`vec3 anchor=treeAnchor(${n?"_leaf_pivot":"wpos"});
             ${n?"transformed.xyz = _leaf_pivot + 1.06 * uLeafScale * (leafMotion()*(wpos-_leaf_pivot));":""}
             transformed.xyz=moveTrunk(moveBranch(transformed.xyz),anchor);`:`vec4 fld = texture2D(uGrassTex, (wpos.xz - uGrassMin) / uGrassSize);
             vec2 lean = fld.rg;
             float spd = fld.b;





             ${t==="cut"?Fo.cutSway(m,p,d):`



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
                 ${t==="blade"?k5:""}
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
                   keep = mix(1.0, mix(uLodFeet, keep, smoothstep(${ol[0].toFixed(1)}, ${ol[1].toFixed(1)}, lodDist)), uLod);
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
                 transformed.y -= (hgt - sqrt(max(hgt * hgt - dot(dspW, dspW), 0.0))) / ${p};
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
      }`)},t==="blade"&&(e.alphaToCoverage=!0),e.needsUpdate=!0}var $i=Math.min(2,Math.max(1,Math.floor((navigator.hardwareConcurrency||4)/4)));_o.useWorkers?.($i);var C0=1,R5=()=>{C0++===0&&_o.useWorkers?.($i);let e=!0;return()=>{e&&--C0===0&&_o.useWorkers?.(0),e=!1}},n2=new MessageChannel,r2=[];n2.port1.onmessage=()=>r2.shift()();var Tn=()=>new Promise(e=>{r2.push(e),n2.port2.postMessage(0)}),F0=0,Si=async e=>{performance.now()-F0<4||(e&&yt(e),await Tn(),F0=performance.now())},Se={t0:o5,tiles:0};if(We){let e=(t,n,o)=>{let r=t[n];r&&(t[n]=function(...i){let s=performance.now();Se[o+"First"]||(Se[o+"First"]=s),Se[o+"N"]=(Se[o+"N"]||0)+1;let c=r.apply(this,i);return c&&c.then?c.then(m=>(Se[o+"Last"]=performance.now(),m)):c})};e(_o,"decodeGltfBufferAsync","meshopt"),e(window,"createImageBitmap","bitmap")}var Oi=new ls().setMeshoptDecoder(_o),jr=Ph?await Nh($0,r5):null;jr&&(Oi.setKTX2Loader(jr),jr.init&&rf(jr));var $e=Ee.get("fish")!=="0"?Mf({scene:xe,time:bt.t,light:e=>yo(e,rt,Pe,kt)}):null;$e&&Bt.push($e.group);var et=null,L5=We&&Ee.has("meadowrest")&&!Ci&&!qi,a2=qi&&!Ci?Z3():{url:J3,abs:e5},s2=()=>Promise.all([ys({...a2,cache:"background"},()=>{}),L5?ys({url:t5,abs:Lh,cache:"background"},()=>{}):null]);async function bh([e,t],n){Se.meadowFetched=performance.now();let o={rest:t,twins:t?0:qi?ai:65536,workerUrl:new URL("./meadow-worker.js?v="+co,import.meta.url).href,workers:n},r=Ci?Oi:new ls().register(i=>o.plugin=new mi(i,o));try{let i=await r.parseAsync(e,"./");return o.plugin&&(Se.meadowDecode=Math.round(o.plugin.ms)),Se.meadowParsed=performance.now(),i}finally{o.rest=null}}var _i,Kr=null;Ah.then(()=>{Kr=s2(),Kr.catch(()=>{})});var Ai=await V0;V0=null;yt({type:"stage",stage:"decoding"});Se.fetched=performance.now();Ai&&(U0(),await Ah);Ai&&Oi.parse(Ai,"./",async e=>{Ai=null,Se.parsed=performance.now(),!Ci&&typeof Worker<"u"&&navigator.hardwareConcurrency>=4&&(navigator.deviceMemory||4)>=4&&!Ee.has("interior")&&!navigator.connection?.saveData&&(_i=Kr.then(h=>bh(h,1)),_i.catch(()=>{}),Kr=null),await Q3,yt({type:"stage",stage:"building",frac:0}),await Tn();let t=e.scene;e=null,du(t,De,Xr);let n=t.getObjectByName(re.nodes.house);n?.updateWorldMatrix(!0,!1);let o=n?.matrixWorld.clone().invert().elements,r={},i=new Map;{let h=[];t.traverse(_=>{_.isMesh&&_.userData.lodOf!==void 0&&h.push(_)});for(let _ of h){let z=i.get(_.userData.lodOf)||{};_.userData.error?(z.fine||=[]).push({error:_.userData.error,index:_.geometry.index}):z[_.userData.lodLevel]=_.geometry.index,i.set(_.userData.lodOf,z),_.removeFromParent()}h.length&&console.info(`phone levels: ${i.size} meshes baked in the file - no simplifier`)}let s=h=>{let _=h;for(;_.parent;)_=_.parent;return _},c=async h=>{if(!h.isMesh)return;let _=h.geometry.userData&&h.geometry.userData.quant;if(_&&!h.geometry.userData.dequantized){h.geometry.userData.dequantized=!0;let ee=performance.now();for(let[ue,ae]of Object.entries(_)){let ve=performance.now(),Z=ue==="POSITION"?"position":ue==="TEXCOORD_0"?"uv":ue.startsWith("TEXCOORD_")?"uv"+ue.slice(9):ue.toLowerCase(),J=h.geometry.attributes[Z];if(!J)continue;let G=J.isInterleavedBufferAttribute?J.data.array:J.array;if(!(G instanceof Int16Array))continue;let F=J.itemSize,Y=J.count,fe=new Float32Array(Y*F),pe=J.isInterleavedBufferAttribute?J.data.stride:F,ce=J.isInterleavedBufferAttribute?J.offset:0,K=ae.c,te=ae.h.map(se=>se/32767);for(let se=0;se<Y;se+=16384){se&&await Si();let _e=Math.min(Y,se+16384);for(let we=se,Re=ce+se*pe;we<_e;we++,Re+=pe)for(let Te=0;Te<F;Te++){let Le=G[Re+Te];fe[we*F+Te]=K[Te]+te[Te]*(Le<-32767?-32767:Le)}}h.geometry.setAttribute(Z,new be(fe,F)),We&&(Se.dequantDetail=Se.dequantDetail||[]).push([h.name,ue,+(performance.now()-ve).toFixed(1),J.isInterleavedBufferAttribute?"IL":"BA"])}let Q=h.material?.name;if(Q===re.materials.houseRoofBoards&&ju(h.geometry.attributes.position),Q===re.materials.houseRoofBoards&&(wd(h.geometry),yd(h.geometry)),(Q===re.materials.houseRoofBoards||Q===re.materials.houseRoofEdgeTrim||Q?.startsWith(re.prefixes.housePlaster))&&gd(h.geometry.attributes.position),Q?.startsWith(re.prefixes.housePlaster)){let ue=Bd(h.geometry);We&&ue&&(Se.posts=ue),Dd(h.geometry,be)}let le=performance.now();h.geometry.boundingBox=null,h.geometry.boundingSphere=null,h.geometry.attributes._tree_id||h.geometry.computeBoundingSphere(),We&&(Se.dequant=Se.dequant||[]).push([h.name,Math.round(performance.now()-ee),"sphere",Math.round(performance.now()-le)])}if(h.material?.name?.endsWith(re.substrings.oil)){if(!Co){h.visible=!1;return}h.geometry=h.material.name.includes(re.substrings.leaf)?Co.leaf:Co.wood;for(let ee=h;ee&&ee!==t;ee=ee.parent)ee.position.set(0,0,0),ee.quaternion.identity(),ee.scale.set(1,1,1),ee.updateMatrix();h.updateWorldMatrix(!0,!1)}if(h.name.includes(re.substrings.clothes)){let ee=h.geometry.attributes.normal;if(ee&&!(ee.array instanceof Float32Array)){let Q=new Float32Array(ee.count*3);for(let le=0;le<ee.count;le++)for(let ue=0;ue<3;ue++)Q[le*3+ue]=ee.getComponent(le,ue);h.geometry.setAttribute("normal",new be(Q,3))}}if(h.name.includes(re.substrings.bench)){h.position.set(26.8,h.position.y,-2.3),h.updateWorldMatrix(!0,!1),h.geometry.dispose();let ee=h.matrixWorld.elements,Q=h.scale;h.geometry=Iu(Q,he,(le,ue)=>Je(ee[0]*le/Q.x+ee[8]*ue/Q.z+ee[12],ee[2]*le/Q.x+ee[10]*ue/Q.z+ee[14])-ee[13])}h.name.includes(re.substrings.clothes)&&vm(h,Je),h.material?.name===re.materials.pier&&(h.geometry.dispose(),h.geometry=pm(he)),h.material?.name===re.materials.boat&&(h.geometry.dispose(),h.geometry=im(he));let z=h.material,R=z&&(z.emissiveMap||z.map)||null;R&&(R.colorSpace=Lo,h.userData.uniformPlaster=!!z?.name?.startsWith(re.prefixes.housePlaster),z?.name?.startsWith(re.prefixes.housePart)&&(R.anisotropy=Math.min(8,ge.capabilities.getMaxAnisotropy()))),eo.has("warp")&&z?.name?.startsWith(re.prefixes.housePart)&&(h.userData.houseWarp=!0,h.updateWorldMatrix(!0,!1),h.geometry.boundingBox||h.geometry.computeBoundingBox(),Na.union(h.geometry.boundingBox.clone().applyMatrix4(h.matrixWorld))),h.geometry.attributes.color_1&&(h.geometry.setAttribute("color",h.geometry.attributes.color_1),h.geometry.deleteAttribute("color_1"));let D=!!h.geometry.attributes.color,B=!!z?.name?.includes(re.substrings.bark),L=!!z?.name?.includes(re.substrings.leaf),O=!!z?.name?.endsWith(re.substrings.oil)&&(B||L);O&&L&&(R=null);let H=Object.keys(re.pictures).find(ee=>R?.name===re.pictures[ee]);H&&(R=Su(H),R.anisotropy=Math.min(8,ge.capabilities.getMaxAnisotropy()));let P=L;if(!P&&z?.name?.includes(re.substrings.petal)){h.visible=!1;return}if(h.name===re.nodes.water){cn=qp({renderer:ge,camera:de,scene:xe,memoryTier:he,time:bt.t,shadow:Pe,boatWaterline:kh,sun:rt,dev:We&&Ee.get("wdev")?Ee.get("wdev").split(","):[],ground:Dt,seen:ee=>Ce.lakeSeen===!1||l5(ee,!window.HOUSE_WALK?.ajar&&Qn?.from(ee.position)?Qn:null),mirror:{MIRROR:t2,MIRROR_KEEP:ec,LOD:Ni,knobs:Ce,applyBladeLod:rl,skip:Yt,leaf:Yr,holdFrame:()=>(I0&1)===1,lods:sn||bi}}),fo=cn.mesh,Tt.setRipples(cn.ripples),h.visible=!1,h.userData.replaced=!0;return}let I=new so({map:R,vertexColors:P||B?D:D&&!R,side:Xe,fog:!0});I.name=z?.name||"",z?.name===re.materials.pier&&hm(I,Rn.level),z?.userData.tint&&I.color.setRGB(...z.userData.tint);let T=z?.name===re.materials.housePaintRetint||z?.name===re.materials.houseRearDoor;if((T||z?.name?.startsWith(re.prefixes.houseWindow)&&h.geometry.attributes.position.count===4)&&(h.geometry.boundingBox||h.geometry.computeBoundingBox(),k1(h.geometry.boundingBox,T)),(z?.name===re.materials.boat||z?.name===re.materials.rope)&&um(I,h,z.name===re.materials.rope),z?.name===re.materials.rope&&Yt.push(h),!R&&!D&&z&&I.color.copy(z.emissive&&z.emissive.getHex()?z.emissive:z.color),P&&(h.renderOrder=1),P&&(h.userData.treeCards=!0),B&&(h.userData.treeBark=!0),z?.name?.startsWith(re.prefixes.houseWindow)){h.geometry.boundingBox||h.geometry.computeBoundingBox();let ee=E1(h.geometry.boundingBox);h.geometry.attributes.position.count>4&&(I.polygonOffset=!0,I.polygonOffsetFactor=1,I.polygonOffsetUnits=0,h.renderOrder=.5),I.onBeforeCompile=Q=>{Q.uniforms.uWindowSky=A0,Q.uniforms.uSkyShift=$t.shift,Q.uniforms.uSkyNear=$t.near,Q.uniforms.uVisibleSun=Ia,Q.uniforms.uVisibleSunOn=K0;let le=$s.materials[z.name]||{reflection:1,blur:1};Q.uniforms.uGlazing={value:new ze(le.reflection,le.blur)},Q.uniforms.uRoomPaint=Fi,Q.uniforms.uWoodTile=nt,Q.uniforms.uDrape={value:ee},Q.uniforms.uRoomSettings={value:new ze(le.interior||0,le.roomVariation||0)},Q.uniforms.uBlindOpening={value:le.blindOpening||0},Q.uniforms.uFrontDaylight={value:le.frontDaylight||0},Q.uniforms.uRoomSun=rt,Q.uniforms.uFrontGlazing={value:le.frontGlazing||0},Q.uniforms.uSideCurtains={value:le.sideCurtains||0},Q.uniforms.uGlazingLift={value:le.lift||0},Q.vertexShader=`varying vec3 vGlassWorld; varying vec3 vGlassNormal; varying vec2 vGlassUv;
`+Q.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
          vGlassWorld = (modelMatrix * vec4(position, 1.0)).xyz;
          vGlassNormal = inverseTransformDirection(normalize(normalMatrix * normal), viewMatrix);
          vGlassUv = uv;`),Q.fragmentShader=nf+fs+z1+At+`float wcNoise(vec2 p){ vec2 i=floor(p), f=fract(p); f=f*f*(3.-2.*f); float a=fract(sin(dot(i,vec2(12.9898,78.233)))*43758.5453), b=fract(sin(dot(i+vec2(1.,0.),vec2(12.9898,78.233)))*43758.5453), c=fract(sin(dot(i+vec2(0.,1.),vec2(12.9898,78.233)))*43758.5453), d=fract(sin(dot(i+vec2(1.,1.),vec2(12.9898,78.233)))*43758.5453); return mix(mix(a,b,f.x),mix(c,d,f.x),f.y); }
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
            ${M1}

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
          #include <opaque_fragment>`)},I.customProgramCacheKey=()=>"painted-window-glass-v368d",_r(I)}h.userData.uniformPlaster&&vd(I,De,Pl,rt,Pe,Vt,kt);let A=!!z?.name?.startsWith(re.prefixes.houseChimney),N=!!z?.name?.startsWith(re.prefixes.houseFlashing);A&&(h.geometry.dispose(),h.geometry=xf(he)),(A||N)&&td(I,De,rt,Pe,Vt,kt,N);let q=h.name.includes(re.substrings.bench);q&&Gu(I,rt,Pe,Vt,kt);let V=!!z?.name?.startsWith(re.prefixes.houseGarden);if(V&&Cs(I,rt,Pe,Vt,kt,null,z.name===re.materials.doorStep),z?.name?.startsWith(re.materials.houseSillFlowers)&&(h.visible=!1,h.userData.replaced=!0),h.material=I,h.userData.basic=I,h.userData.oilTree=O,h.userData.keepPainted=V||q||A||N||h.userData.uniformPlaster||D&&!R||!O&&(B||L),yi.push(h),dd(h.name,z?.name)){if(h.castShadow=!(he&&(B||h.name.includes(re.substrings.clothes))),h.receiveShadow=!0,he&&(B||h.name.includes(re.substrings.clothes))&&Yt.push(h),he&&B&&(h.userData.lightenRatio=.1,h.userData.lightenError=.06),he&&h.name.includes(re.substrings.clothes)&&(h.userData.lightenRatio=.3),h.name.includes(re.substrings.house)?(mh(h,lo.pad,"house"),qe.addOccluder(h)):h.name.includes(re.substrings.bench)&&mh(h,lo.pad),h.name.includes(re.substrings.bench)){let ee=new X(1,0,0).transformDirection(h.matrixWorld),Q=new X(0,0,1).transformDirection(h.matrixWorld),le=h.geometry.boundingBox.getCenter(new X).applyMatrix4(h.matrixWorld),ue=h.geometry.attributes.position,ae=new X,ve=-1e9;for(let J=0;J<ue.count;J++)ve=Math.max(ve,ae.fromBufferAttribute(ue,J).applyMatrix4(h.matrixWorld).y);let Z=new Map;for(let J=0;J<ue.count;J++){if(ae.fromBufferAttribute(ue,J).applyMatrix4(h.matrixWorld),ae.y<ve-.12)continue;let G=ae.clone().sub(le).dot(ee),F=Math.round(G/.05),Y=Z.get(F);(!Y||ae.y>Y.y)&&Z.set(F,{a:F*.05,y:ae.y,f:ae.clone().sub(le).dot(Q)})}S0("setPerch",{c:le,along:ee,front:Q,bins:[...Z.values()].sort((J,G)=>J.a-G.a)})}else h.name.includes(re.substrings.clothes)&&f5(h,Lp,$c);h.name.includes(re.substrings.bench)&&qe.addBench(h)}else h.receiveShadow=!0;if(O&&L&&(h.receiveShadow=!0),h.name===re.nodes.meadow||h.parent?.name===re.nodes.meadow){let ee=s(h).getObjectByName(re.nodes.meadowTable);if(!(ee&&(ee.geometry||ee.children[0]?.geometry))){console.warn("meadow repack: no WEB_meadow_table");return}return Vm({o:h,mat:I,name:z?.name,table:ee,meshes:yi,homeInverse:o,groundY:Je,ground:Dt,footprint:$e?.footprint,half:qi,maxWidth:Zh.value,knobs:Ce,rootQuant:O0,windify:Ur,breathe:Si,expanded:()=>{Se.meadow=performance.now()}})}if(h.name===re.nodes.meadowTable||h.parent?.name===re.nodes.meadowTable){h.visible=!1;return}if(h.parent&&h.parent.name===re.nodes.island&&R){if(Dt){let ee=Wf(h,o,An.island,Rn.level.value,Dt.wear);yo(ee.material,rt,Pe,kt,{leafy:!0,low:!0}),xe.add(ee),Bt.push(ee)}$e&&$e.sampleGround(h),lo.grid||setTimeout(()=>{lo.grid||u5(h)},1500)}else if(h.name===re.nodes.tree||B){Wt.init(Co.box),lo.trunk={x:$o[0]+.2,z:$o[2]+.03,r:Ap,top:Wt.base+.55*Wt.height};let ee=Sl(h.geometry);Ur(I,"tree",!1,[1,1,1],!1,!1,!1,ee);let Q=new ts({depthPacking:Qa,side:Xe});Ur(Q,"tree",!1,[1,1,1],!1,!1,!1,ee),Q.customProgramCacheKey=()=>"wood-depth-v755";{let le=I.onBeforeCompile;I.onBeforeCompile=ue=>{le(ue),ue.uniforms.uBarkFlat=S5,ue.vertexShader=g5+ue.vertexShader.replace("#include <project_vertex>",y5+"#include <project_vertex>"),ue.fragmentShader=`#define HAS_GIRTH
uniform vec3 uBarkFlat; varying float vGirth;
`+ue.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
 diffuseColor.rgb = mix(uBarkFlat, diffuseColor.rgb, smoothstep(0.012, 0.035, vGirth));`)}}h.customDepthMaterial=Q}else if(P){let ee=Sl(h.geometry);Ur(I,"tree",bl(h.geometry,"_leaf_pivot"),[1,1,1],!1,!1,!1,ee);let Q=I.onBeforeCompile;if(I.onBeforeCompile=le=>{Q(le),O&&wu(le,{volume:x5,sun:rt,live:kt,points:he,read:Vt,asked:Pr})},O){let le=new ts({depthPacking:Qa,side:Xe});Ur(le,"tree",bl(h.geometry,"_leaf_pivot"),[1,1,1],!1,!1,!1,ee),le.customProgramCacheKey=()=>"leaf-depth-"+h.name,h.customDepthMaterial=le}I.customProgramCacheKey=()=>"treecards-"+h.name,console.log(`tree cards: ${h.geometry.attributes.position.count} verts, tint ${D?"COLOR_0":"none"}, canopy ${Wt.height.toFixed(1)} m x ${Wt.uWidth.value.toFixed(1)} m`)}else h.name.includes(re.substrings.clothes)&&(m1(I),Ie.pending=h);let j=D&&!R&&!V&&!(z?.name||"").startsWith(re.prefixes.housePart),U=h.userData.uniformPlaster||A||N||q||V||P||j;U||yo(I,rt,Pe,kt,{wind:h.name===re.nodes.tree||B,turf:h.parent?.name===re.nodes.island,glass:!!z?.name?.startsWith(re.prefixes.houseWindow),roof:z?.name===re.materials.roofPaint1||z?.name===re.materials.roofPaint2,bark:B,soft:h.name.includes(re.substrings.clothes),stiff:he&&h.name.includes(re.substrings.clothes),skim:z?.name===re.materials.boat||z?.name===re.materials.pier,returns:z?.name===re.materials.houseEavesFront,trim:z?.name===re.materials.houseRoofEdgeTrim,houseCentre:new X(...Pl.center),ground:h.parent?.name===re.nodes.island?Dt:null,bank:{level:Rn.level,time:bt.t},sward:he,breeze:bt}),h.userData.keepPainted=!0,h.userData.shadowRole={material:z?.name,cast:h.castShadow,receive:h.receiveShadow,response:P?"translucent canopy":j?"meadow":U?"authored sun/fill":"shared sun/fill"};let oe=h.geometry.userData.lod&&i.get(h.geometry.userData.lod.id),ne=h.userData.uniformPlaster?"walls":z?.name===re.materials.roofPaint1?"roof":null;if(ne){r[ne]=h;let ee=h.geometry.attributes.position;for(let Q of new Set([h.geometry.index,oe?.near,oe?.far]))Q?.array&&Qf(Q.array,le=>ee.getZ(le)+3.52)}Yf(r.roof,r.walls),z?.name===re.materials.ground&&I.side===Xe&&(I.side=ac,I.shadowSide=Xe,Zf(h,I,De)),oe&&sn?oe.near?h.userData.lodPending={near:oe.near,far:oe.far||null,fine:oe.fine}:oe.far&&(h.userData.lod={near:h.geometry.index,far:oe.far,on:"near"},sn.add(h)):Oo&&!oe&&!j&&!P&&h.geometry.index&&h.geometry.index.count>=x0*3&&Oo.push(h),Zn&&!j&&!P&&h!==Ie.pending&&h.geometry.index&&h.geometry.index.count>=x0*3&&Zn.push(h)},m=await vr(w5,"the crown's wood");m&&await _o.ready,Co=m&&Du(Hu(_o,m),{keep:he?Yr.keep:1,phone:he});let p=[];t.traverse(h=>{h.isMesh&&p.push(h)});let d=[],l=performance.now();for(let h=0;h<p.length;h++){let _=p[h];performance.now()-l>4&&(yt({type:"stage",stage:"building",frac:h/p.length}),await Tn(),l=performance.now()),F0=performance.now();let z=performance.now();await c(_),We&&d.push([_.name,Math.round(performance.now()-z)])}We&&(Se.visits=d.sort((h,_)=>_[1]-h[1]).slice(0,8)),Se.visited=performance.now(),xe.add(t),Bt.push(t),Ne.doors=(()=>{let h=t.getObjectByName(re.nodes.house);return h?xo.map(_=>h.localToWorld(new X(..._.at))):[]})(),n&&(Ne.view=oh(n,Et)),Ne.door=Ne.doors[0]||null;{let h=t.getObjectByName(re.nodes.house);if(h){h.updateWorldMatrix(!0,!1);let _=h.matrixWorld.clone().invert(),z=new X;Tt.setKeepOut((R,D)=>(z.set(R,h.matrixWorld.elements[13],D).applyMatrix4(_),z.x>-5.3&&z.x<8.32&&z.z>-8.18&&z.z<1.16))}}wp(Ne,{phone:v5,still:Ee.has("capture"),off:Ee.has("nohouse"),plain:Oi,ktx2Code:()=>Hi?Promise.resolve():R0(),decodeWorkers:R5,letGo:()=>Mo.releaseMovement(),withTextures:async()=>new ls().setMeshoptDecoder(_o).setKTX2Loader(await Nh(Hi||R0())),room:()=>({yieldTask:Tn,THREE:De,scene:xe,still:Ht,levelsWorker:Ee.has("nolevels")?null:new URL("./simplify-worker.js?v="+co,import.meta.url).href,root:t,collide:lo,memoryTier:he,lookat:Di,pose:Ee.get("interior"),renderer:ge,camera:de,fly:Ct,clipAlso:[re.nodes.meadow,re.nodes.island],roof:{box:Na,names:re}})}),(Ee.has("interior")||We&&Ee.has("scroll"))&&Ne.load();let f=()=>{--C0===0&&_o.useWorkers?.(0),jr&&jr.dispose()},a=async()=>{let h=z=>yt({type:"stage",stage:"warming",frac:z}),_;for(let z=0;z<2;z++)try{h(.035),_=await(_i||(Kr||s2()).then(R=>bh(R,$i)));break}catch(R){console.warn("meadow load",R),await Promise.allSettled([ws(a2.abs),ws(Lh)])}finally{_i=Kr=null}if(f(),!_){yp("The meadow could not load.");return}{h(.09);let z=_.scene;_=null,z.userData.terrainProfile!==Xr.version&&console.warn("meadow: terrain profile "+z.userData.terrainProfile+" vs the core's "+Xr.version);let R=[];z.traverse(D=>{D.isMesh&&R.push(D)});for(let D of R)await Si(),await c(D);if(h(.19),$e&&$e.clearMeadow(z,Uf),yr(z,new Set),Ko.length&&!Ee.has("capture")){z.updateMatrixWorld(!0);let D=Ko[0].mesh,B=Vf().filter(L=>L!==D.material).map(L=>e1(D,L));await Es(De,ge,xe,z,B,"meadow",null,L=>h(.19+.19*L)).catch(L=>console.warn("meadow staging",L)),l1(z)}xe.add(z),Bt.push(z),Se.meadowReady=performance.now(),Cf().then(D=>{D&&console.info(`cache: ${D} old world file${D>1?"s":""} removed`)})}};{let h=null,_=null;if(t.traverse(R=>{R.isMesh&&R.userData.treeBark&&(h=R),R.isMesh&&R.userData.treeCards&&(_=R)}),_&&Co){let R=_u(_.geometry,"_leaf_seed");Yr.attach(_,D=>R.getX(D),!0),Qh=Nu(_)}h&&Co&&(h.userData.lod={near:h.geometry.index,far:Co.far,on:"near"},an.add(h),b0(h,Co.far));let z=h&&await vr(b5,"the tree's foot");if(z&&(await _o.ready,yh=Ef(h,_f(_o,z),he)),h&&!h.castShadow){let R=b1(h.geometry.attributes.position,[31.38,wf+.5,-3.01],10.5);R&&(xe.add(R),Yt.push(R))}}Se.twigs=performance.now(),await Tn();let u=yf(t,re);if(u){if(eo.has("warp"))for(let h of u.spots)h.add(o2(h,Na));S0("setRoof",u.spots,u.yaw)}t.traverse(h=>{h.isMesh&&h.material?.name===re.materials.chimneyFlue&&h.material.color.setHex(1971729)});{let h=t.getObjectByName(re.nodes.house),_=null;if(t.traverse(z=>{z.isMesh&&z.material?.name===re.materials.doorStep&&(_=z)}),h){h.updateWorldMatrix(!0,!1);let z,R,D=[];h.traverse(V=>{V.material?.name?.startsWith(re.prefixes.houseWindow)&&V.geometry.attributes.position.count===4&&D.push(V),V.material?.name===re.materials.houseRearDoor&&(z=V),V.material?.name===re.materials.housePaintRetint&&(R=V)}),Ym(t,re,h);let B=Zu(),L=wi=d1();for(let V of[B,L])Cs(V.material,rt,Pe,Vt,kt,null,V===L),V.userData.houseWarp=!0,V.castShadow=!0,V.userData.keepPainted=!0,h.add(V),an.add(V);B.userData.seenThrough=()=>!!window.HOUSE_WALK?.ajar,Ju(B.material);let O=V=>yo(V,rt,Pe,kt);bd(De,O,h,D,!0);{let V=h.getObjectByName("window_beads");V&&ga(V.geometry)}[R,z].forEach((V,j)=>{if(V)for(let U of Ld(V,xo[j],O,h,{uWindowSky:A0,uSkyShift:$t.shift,uSkyNear:$t.near}))Li?.add(U)});let{w:H,d:P}=vs,I=h.localToWorld(new X(vs.x,0,vs.z)),T=new X(1,0,0).transformDirection(h.matrixWorld),A=new X(0,0,1).transformDirection(h.matrixWorld),N=new ze(T.x,T.z).normalize();So.c.value.set(I.x,I.z,N.x,N.y),So.half.value.set(H/2+.06,P/2+.06),Dt&&(Dt.uniforms.uStoneFrame.value.copy(So.c.value),Dt.uniforms.uStoneHalf.value.set(H/2,P/2));let q=h.localToWorld(new X((Et.x[0]+Et.x[1])/2,0,(Et.z[0]+Et.z[1])/2));So.hc.value.set(q.x,q.z,N.x,N.y),So.hh.value.set((Et.x[1]-Et.x[0])/2-.42,(Et.z[1]-Et.z[0])/2-.42),Dt&&(Dt.uniforms.uHomeFrame.value.copy(So.hc.value),Dt.uniforms.uHomeHalf.value.copy(So.hh.value)),_&&Hd({planks:_,house:h,slab:{w:H,d:P,at:I,x:T,z:A},light:V=>Cs(V,rt,Pe,Vt,kt),rear:xo.find(V=>V.tint&&V.frame===re.materials.doorStep)})}}We&&console.info("shadow audit "+JSON.stringify(yi.map(h=>({name:h.name,...h.userData.shadowRole,movingDepth:!!h.customDepthMaterial}))));{let h=t.getObjectByName(re.nodes.island),_=new Ke().setFromObject(h||t);wt.init(_)}if(window.S=xe,window.RENDERER=ge,window.CAM=de,window.CTRL=X0,window.PHYS={Wind:Ca,Grass:wt,Tree:Wt,Cloth:Ie,Part:Bi},f2(!0),Se.halve0=performance.now(),he){let h=[];il(xe,_=>h.push(_),er);for(let _ of h)Ms(_,1024)&&await Si()}Se.halve=performance.now();let w=Oo&&Oo.length?sh(xe,Oo):[],x=Zn&&Zn.length?gi(Zn):null,E=h=>!!h.material?.name?.includes(re.substrings.bark),y=h=>!!h.userData.sashRanges||(h.name===re.nodes.island||h.parent?.name===re.nodes.island)&&!h.userData.lod?.far||!!h.geometry.attributes._leaf_pivot||!!h.geometry.attributes._root3q||h===Ie.mesh||h===Ie.pending;if(sn&&fn&&!Ee.has("fulldetail")){Da=y0(Ha(xe,1500,y));for(let{o:h}of Da)(E(h)||h.name===re.nodes.island||h.parent?.name===re.nodes.island)&&(h.userData.keepThin=0)}let v=h=>!(h.userData.sashRanges||h.userData.lod||h.userData.within||za(h,re)>.25||h.name.includes(re.substrings.bench)||["_leaf_pivot","_root3q","_flower_root"].some(_=>h.geometry.attributes[_])||h===Ie.mesh||h===Ie.pending),g=bi?gi(Ha(xe,v0,h=>!v(h))):null;P0=Kf(yi,re),N0=[...P0],wi&&(wi.geometry.computeBoundingBox(),N0.push({mesh:wi,drift:.35}));{let h=t.getObjectByName(re.nodes.house);h&&(h.updateWorldMatrix(!0,!1),Qn=ps(h.matrixWorld))}xe.traverse(h=>{let _=za(h,re);_&&Ht.add(h,_)});let b=yr(xe,new Set([(Ie.mesh||Ie.pending)&&(Ie.mesh||Ie.pending).geometry,...w.map(h=>h.geometry)]));if(console.info(`memory: ${(b/1048576).toFixed(0)} MB of CPU geometry copies released after upload`),Se.release=performance.now(),eo.has("warp")){let h=Na,_={uHB0:{value:h.min.clone()},uHB1:{value:h.max.clone()}},z=D=>{Object.assign(D.uniforms,_);let B=/uniform mat4 uShMatrix/.test(D.vertexShader)&&/vShCoord\s*=/.test(D.vertexShader);D.vertexShader=`uniform vec3 uHB0, uHB1;
`+D.vertexShader.replace("#include <project_vertex>",`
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
            transformed += inverse(mat3(modelMatrix)) * d;${B?`
            vShCoord += uShMatrix * vec4(d, 0.);   // (the lookup is affine in the point)
`:""} }
          #include <project_vertex>`)},R=D=>{if(D.userData.warped)return;D.userData.warped=!0;let B=D.onBeforeCompile,L=D.customProgramCacheKey.bind(D);D.onBeforeCompile=(O,H)=>{B&&B(O,H),z(O)},D.customProgramCacheKey=()=>L()+"-warp",D.needsUpdate=!0};xe.traverse(D=>{if(!(!D.isMesh||!D.userData.houseWarp)){for(let B of Array.isArray(D.material)?D.material:[D.material])R(B);D.castShadow&&(D.customDepthMaterial?R(D.customDepthMaterial):(D.customDepthMaterial=new ts({depthPacking:Qa}),R(D.customDepthMaterial),D.userData.shadowStatic=!0))}})}let S=yh;S&&(xe.add(S),Bt.push(S),Ht.add(S,1),an.add(S));let M=null,k=null;if(Dt&&eo.has("grass")){let h=Pf(Je,wt,o,$e?.footprint,An.island);if(yo(h.material,rt,Pe,kt,{leafy:!0}),xe.add(h),Bt.push(h),Ht.add(h,za(h,re)),k=pt(()=>import("./walk-plants-MWUCNNLR.js"),"the grass along the walk",3).catch(_=>(console.warn("the grass along the walk did not load",_),null)),Ee.get("turf")!=="0"){let _=Dt.uniforms.uGroundBox.value;$r=Mp(he?"phone":"desk",{...Dt.uniforms,...Bi.uniforms,uGardenBrush:Vo(),uTurfSun:rt,uWt:bt.t,uWindMean:bt.spd,uGustDir:bt.gust,uGrassLean:wt.uLean,uGrassFlut:wt.uFlut,uGrassTex:wt.uTex,uGrassMin:wt.uMin,uGrassSize:wt.uSize,uShMatrix:Pe.matrix,uShMap:Pe.map,uShNear:Pe.near,uShSize:Pe.size,uShOn:Pe.on,uShLite:Pe.lite},Ep(_,Je,(z,R)=>xs(z,R,o,$e?.footprint)),_),xe.add($r.group),Bt.push($r.group),We&&(window.TURF=$r)}o&&(M=pt(()=>import("./door-corner-RHICREJX.js"),"the flowers by the door",3).catch(_=>(console.warn("the flowers by the door did not load",_),null)));{let _=Hf(Je,Rn.level.value,(z,R,D)=>xs(z,R,o,$e?.footprint)<D,he,$e?.SEAT);yo(_.material,rt,Pe,kt),xe.add(_),Bt.push(_),Ht.add(_,.05),he&&Yt.push(_)}{let _=iu(Je,{level:Rn.level,time:bt.t},he);yo(_.material,rt,Pe,kt,{leafy:!0}),xe.add(_),Bt.push(_),_.userData.lod={near:_.geometry.index,far:new be(new _.geometry.index.array.constructor(0),1),on:"near"},Wa.add(_),Yt.push(_);let z=lu(Je,{level:Rn.level},he);z.userData.lod={near:z.geometry.index,far:_.userData.lod.far,on:"near"},xe.add(z),Bt.push(z),Wa.add(z),Yt.push(z)}}(async()=>{yt({type:"stage",stage:"warming"});let h=Promise.resolve(null);$e&&(h=$e.build().catch(T=>(console.error("station failed",T),null))),an.update(de),Ri.update(de),Wa.update(de);try{St.prepare(xe,de,al(De,xe,de).now.filter(T=>T!==Tt.insects.mesh&&T!==Tt.insects.wings),sl(ge,xe,Ln.light)).then(()=>{Se.ahead=performance.now()},T=>console.warn("shaders ahead",T))}catch(T){console.warn("shaders ahead",T)}Se.askedAhead=performance.now();try{await a()}catch(T){console.error("meadow",T),rn("The meadow could not load.");return}{let T=await vr(k,"the grass along the walk");T&&(S&&T.dampRoots(S,Je),[o&&T.wallFoot(Je,wt,o,he,!0,qc.map(N=>N.foot)),S&&T.rootGrass(S,Je,wt,he),$e&&T.campGrass((N,q)=>$e?.ground(N,q)??Je(N,q),wt,he)].forEach((N,q)=>{N&&(yo(N.material,rt,Pe,kt,{turf:!0}),xe.add(N),Bt.push(N),Ri.add(N),Ht.add(N,za(N,re)),he&&q&&Yt.push(N))}));for(let A of T?[T.lipGrass,T.clover]:[]){let N=A(Je,wt,Dt.wear,(q,V,j)=>xs(q,V,o,$e?.footprint)<j,he);yo(N.material,rt,Pe,kt,{turf:!0}),xe.add(N),Bt.push(N),Ht.add(N,.2),Yt.push(N)}}if(Fo=await vr(M,"the flowers by the door")){ki=Fo.doorCorner(o,Je,he,()=>!!window.HOUSE_WALK?.ajar);let[T]=ki.meshes;Ur(T.material,"cut"),xe.add(T),Bt.push(T),We&&(window.CORNER=ki),Ti=Fo.meadowDrifts(Je,T.material,{light:he,local:o,camp:$e?.footprint});let[A]=Ti.meshes;xe.add(A),Bt.push(A),We&&Object.assign(window,{DRIFTS:Ti,FLOWERS:Fo.flowersStanding}),await Promise.race([pt(()=>import("./perches-6UHULSFD.js"),"where the bees sit").then(N=>N.flowersFor(Tt,Fo.flowersStanding(),wt,bt.t)).catch(N=>console.warn("no bee sits on the flowers",N)),new Promise(N=>setTimeout(N,1500))])}let _=await h;$e&&_&&(an.add($e.picnic),an.add($e.seat)),await Tn(),an.update(de),Ri.update(de),Wa.update(de),xh.update(de);let z=(sn&&!Ee.has("fulldetail")?wm(xe):[]).filter(T=>Vl(T,de.position,.5*ge.domElement.height*Math.abs(de.projectionMatrix.elements[5]))),R=al(De,xe,de,{hides:Qn?.from(de.position)?(T,A)=>!A.userData.houseWarp&&Qn.hides(T):null,boxes:T=>Ht.boxesNow(T)});try{await St.prepare(xe,de,R.now,sl(ge,xe,Ln.light))}catch(T){console.warn("compileAsync",T)}Se.compiled=performance.now();let D=[];if(il(xe,T=>{!T.isDataTexture&&!T.isVideoTexture&&!T.isCubeTexture&&T.version&&T.image?.width&&T.image?.height&&T.image.complete!==!1&&D.push(T)}),await o1(ge,D,T=>yt({type:"stage",stage:"warming",frac:.415+.15*T})),Se.uploaded=performance.now(),Se.programs=await a1(ge,Tn),Se.bindings=performance.now(),!Ee.has("capture")){let T=p.filter(A=>A.visible&&!A.isSkinnedMesh&&!A.geometry.userData.dynamic&&!Array.isArray(A.material)&&A.geometry.attributes.position?.count>=16e3);if(T.length){let A=N=>yt({type:"stage",stage:"warming",frac:.565+.185*N});await Es(De,ge,xe,new Bn,T,"island",null,A).catch(N=>console.warn("island staging",N))}}Se.staged=performance.now(),yt({type:"stage",stage:"warming",frac:.75}),document.hidden||await new Promise(T=>requestAnimationFrame(T));let B=performance.now();tc(),Se.warm=[Math.round(performance.now()-B)],yt({type:"stage",stage:"warming",frac:.94});let L=n1(ge.getContext());if(Ie.pending){let T=Ie.pending,A=await Ie.prepare(T);Ie.pending=null,xe.add(A),Bt.push(A),A.receiveShadow=!0,A.castShadow=!he,he&&(Yt.push(A),T.castShadow=!0),xh.add(A);let N=w1(V=>yo(V,rt,Pe,kt));if(await St.prepare(xe,de,[N]),xe.add(N),Bt.push(N),an.add(N),he&&(N.castShadow=!1,Yt.push(N)),he){let V=S1(A);xe.add(V),Yt.push(V)}let q=T.userData.lodPending;if(q&&sn){T.userData.lodPending=null;for(let j of["near","far"])q[j]&&(q[j]=Ie.posts(q[j]));let V=Ee.has("fulldetail")?null:q.fine?.map(({error:j,index:U})=>({error:j,index:Ie.posts(U)}));T.userData.lod={near:q.near,far:q.far,on:"near",...V&&{fine:V}},T.geometry.setIndex(q.near),sn.add(T),V&&Li?.add(T)}}await L,yt({type:"stage",stage:"warming",frac:1}),await Tn(),Se.warmed=performance.now(),ll(xe,ge,er),setTimeout(()=>ll(xe,ge,er),15e3),Se.ready=performance.now(),setTimeout(()=>N1(ge,ro?512:1024).catch(T=>console.warn("the bark",T)).then(()=>(Se.bark=performance.now(),Tt.sow().then(T=>r1(ge,[...R.later,T].filter(Boolean),A=>St.prepareOne(A,xe,de))))).then(T=>{Se.allPrograms=[T,performance.now()]},T=>console.warn("later shaders",T)).then(()=>z.length&&Es(De,ge,xe,new Bn,z,"far off")).then(()=>I1(ge,ro?512:1024)).catch(T=>console.warn("the close tiles",T)).then(()=>{Se.tiles=performance.now()}),250),!Ee.has("capture")&&!navigator.connection?.saveData&&setTimeout(()=>{let T=document.querySelector("meta[name=rooms]")?.getAttribute("content");T&&!Ee.has("src")&&document.head.append(Object.assign(document.createElement("link"),{rel:"modulepreload",href:T,fetchPriority:"low"}))},4e3),$e&&$e.layout&&S0("setCamp",$e.SEAT,$e.layout),d5(),$e&&_&&pt(()=>import("./host-ETGEGOHV.js"),"the fishing seat").then(({createSeat:T})=>{et=T({renderer:ge,camera:de,scene:xe,station:$e,sea:fo,pano:$t.panoTex,warm:A=>St.prepare(xe,de,A),hours:()=>uo,lens:(A,N,q)=>{Y0.hold=1-A,de.near=1.5+(q-1.5)*A,de.fov=Ct.fov0+(N-Ct.fov0)*A,Ii()},onChange:A=>{Tt.setQuiet(A),A?Mo.releaseMovement():Mo.syncFromCamera()}}),et&&Yt.push(et.root),We&&(window.FISHSEAT=et),et&&Ee.get("fish")==="seat"&&et.sit()}).catch(T=>console.warn("the fishing seat did not load",T)),$e&&We&&(window.STATION=$e);let O=(T,A)=>Math.round(Se[A]-Se[T]);console.info(`load: fetch ${O("t0","fetched")} ms, parse ${O("fetched","parsed")} ms, build ${O("parsed","visited")} ms, finish ${O("visited","ready")} ms (warm-up included)`),window.T_LOAD=Se,B0=!!Jn;let H=Jn&&await Vd(Jn,{lookat:Di,house:Ne,hours:J0});B0=!1;let P=document.getElementById("loading");if(P.style.opacity=0,setTimeout(()=>P.remove(),700),yt({type:"ready"}),l2.ready(),or.ready(),H&&Jn.bench&&qe.sit(!0),We&&Ee.get("off")){let T=new Set(Ee.get("off").split(","));if(T.has("post")&&c2(!1),T.has("mirror")&&(Ce.noMirror=!0),T.has("shadow")&&(ge.shadowMap.enabled=!1),T.has("meadow"))for(let{mesh:A}of Ko)A.visible=!1;T.has("tree")&&xe.traverse(A=>{A.isMesh&&A.geometry.attributes._tree_id&&(A.visible=!1)}),T.has("water")&&fo&&(fo.visible=!1),console.info("off: "+[...T].join(", "))}if(pt(()=>import("./fish-body-PGZK5K2B.js"),"the fish").then(({fishGeometry:T})=>Tt.leap.setBody(T())).catch(T=>console.warn("the fish did not load; none leaps",T)),x){for(let T of x)Ht.has(T.o)&&(T.corners=T.positions.slice());Se.lightenPending=!0,lh(x,{workerUrl:new URL("./simplify-worker.js?v="+co,import.meta.url).href,ratio:0,later:Pa.add,fine:{errors:gh,moving:[Ie.mesh,Ie.pending]}}).then(T=>{Se.mirrorFar=T;for(let A of x)A.o.userData.lod&&(bi.add(A.o,gh.at(-1)),Pa.add(()=>Xh.add(A.o))),A.corners&&(Ht.levelsOf(A.o,A.corners),A.corners=null);console.info("mirror levels (desktop): "+T.map(A=>`${A[0]} ${A[1]} -> ${A[2]}`).join("; ")+` in ${T[0]?T[0][3]:0} ms`)},T=>console.warn("mirror levels failed; the mirror keeps every triangle",T)).then(()=>{let T=gi(Ha(xe,v0,A=>!v(A)||g.some(N=>N.o===A)).filter(A=>A.geometry.attributes.position.array));return w0([...g,...T].map(A=>({...A,attributes:[]})),{errors:nh,workerUrl:new URL("./simplify-worker.js?v="+co,import.meta.url).href,each:A=>{Ht.has(A.o)&&Ht.levelsOf(A.o,A.positions),A.o.userData.lod.fine&&bi.add(A.o)}})}).then(T=>{Se.lake=T,console.info("the lake's levels (desktop): "+T.map(A=>A.join(" ")).join("; ")+` in ${T.ms} ms`)},T=>console.warn("no levels for the lake; it keeps every triangle",T)).finally(()=>{Se.lightenPending=!1})}let I=()=>{if(!Da)return;let T=Ha(xe,1500,A=>y(A)||Da.some(N=>N.o===A)).filter(A=>A.geometry.attributes.position.array);w0([...Da,...y0(T)],{workerUrl:new URL("./simplify-worker.js?v="+co,import.meta.url).href,each:A=>{A.o.userData.lod.fine&&Pa.add(()=>Li.add(A.o)),Ht.has(A.o)&&Ht.levelsOf(A.o,A.positions)}}).then(A=>{Se.eyeLevels=A,console.info("eye levels (phone): "+A.map(N=>N.join(" ")).join("; ")+` in ${A.ms} ms`)},A=>console.warn("no eye levels; the near ones stay",A))};if(Oo?.length||I(),Oo&&Oo.length){Se.lightenPending=!0;let T=(Ie.mesh||Ie.pending)&&(Ie.mesh||Ie.pending).geometry;ih(Oo,w,{workerUrl:new URL("./simplify-worker.js?v="+co,import.meta.url).href,far:{ratio:.04,error:.4},keep:new Set([T])}).then(A=>{Se.lightened=A;for(let N of Oo)N.userData.lod&&(Pa.add(()=>sn.add(N)),Ht.levelsOf(N));console.info("lightened (phone): "+A.map(N=>`${N[0]} ${N[1]} -> ${N[2]} near / ${N[3]} far tris`).join("; ")+` in ${A[0]?A[0][4]:0} ms`)},A=>{console.warn("lightening failed; the phone keeps every triangle",A),yr(xe,new Set([(Ie.mesh||Ie.pending)&&(Ie.mesh||Ie.pending).geometry]))}).finally(()=>{Se.lightenPending=!1,Se.lighten=performance.now(),I()})}if(Eo.readyAt||(Eo.readyAt=performance.now()),he){let T=new Lt,A=new ke,N=new po;Ie.seen=()=>{let q=Ie.mesh;return!q||q.castShadow||!q.visible?!!q&&q.castShadow:(q.geometry.boundingSphere||q.geometry.computeBoundingSphere(),N.copy(q.geometry.boundingSphere).applyMatrix4(q.matrixWorld),N.radius+=1,A.multiplyMatrices(de.projectionMatrix,de.matrixWorldInverse),T.setFromProjectionMatrix(A),T.intersectsSphere(N))}}Ee.get("tier")==="phone"&&zo.wholeLadder()})()},e=>{ws(T0),console.error("island_world.glb failed to parse",e),rn("The island could not load.")});var i2=!0,St=Np({renderer:ge,samples:We&&+Ee.get("msaa")||(he&&!j0?4:2),halfKuwahara:!1});Oh=!0;t1(St.target);Tt.overPost({renderer:ge,post:St});We&&(window.POST=St);var l2=Tp({renderer:ge,scene:xe,extraTextures:er,build:co,overlay:Ee.has("stats"),tier:()=>({memory:he,touch:document.body.classList.contains("touch"),applied:Eo.applied,ladderOn:Eo.on}),load:()=>Se,targets:()=>{let e=ge.domElement,t=[{name:"canvas",w:e.width,h:e.height,bpp:8}];if(t.push(...St.targets()),fo){let n=fo.getRenderTarget();t.push({name:"mirror",w:n.width,h:n.height,bpp:8})}return Ln.light&&Ln.light.shadow.map&&t.push({name:"shadow",w:Ln.light.shadow.mapSize.x,h:Ln.light.shadow.mapSize.y,bpp:8}),Oa.cache&&t.push({name:"shadow cache",w:Oa.cache.width,h:Oa.cache.height,bpp:8}),t}});matchMedia("(prefers-reduced-motion: reduce)").matches&&(bt.on=!1);Uh();function c2(e){i2=e}var{SUN:Ln,placeSun:A5,setLiveLight:f2,updateShadowMapSize:H5,updateShadowUniforms:D5}=Kp({scene:xe,oilSun:rt,plasterLive:kt,visibleSunOn:K0,shadow:Pe,knobs:Ce}),Oa=Jc({renderer:ge,light:Ln.light,knobs:Ce,on:Pe.on,near:Pe.near,lite:Pe.lite.value>.5});We&&(window.SHADOW_CACHE=Oa);{let e=ge.shadowMap,t=e.render,n=Wt,o=new ze,r=n.uBranch.value.map(()=>new ze);e.render=function(...i){if(!(he&&Ce.shadowHold&&Ce.shadowEveryFrame!==!0)||!this.autoUpdate&&!this.needsUpdate)return t.apply(this,i);let s=n.uFlutter.value,c=[Ve.heave.value,Ve.roll.value,Ve.pitch.value];o.copy(n.uTrunk.value),n.uTrunk.value.set(0,0),n.uBranch.value.forEach((m,p)=>{r[p].copy(m),m.set(0,0)}),n.uFlutter.value=0,Ve.heave.value=Ve.roll.value=Ve.pitch.value=0;try{return t.apply(this,i)}finally{n.uTrunk.value.copy(o),n.uBranch.value.forEach((m,p)=>m.copy(r[p])),n.uFlutter.value=s,[Ve.heave.value,Ve.roll.value,Ve.pitch.value]=c}}}if(We){let{installDevPanel:e}=await import("./dev-panel-STLPR57B.js");await e({Vector3:X,MathUtils:ao,camera:de,FLY:Ct,setCamMode:Gh,restoreHero:Q0,LOOKAT:Di,HOME_DROP:Fh,postMat:St.material,Wind:Ca,WIND:bt,placeSun:A5,HORIZON:Y0,applyHorizon:Ii,COLLIDE:lo,groundY:Je,windowVariants:$s,TERRAIN_PROFILE:Xr,setPainterly:c2,setLiveLight:f2,VISIBLE_SUN:Ia,BUILD:co})}var B5=document.getElementById("fps"),M0=0,z0=performance.now(),Yn=performance.now(),Xn=0,Ba=0,Vr=ro;for(let e of["pointerdown","pointermove","touchstart","keydown","wheel"])addEventListener(e,()=>{Yn=performance.now()},{passive:!0});var Sh=0,Ei=performance.now(),k0=new X;function u2(){if(!Ne.door||Ne.state==="ready"||Ne.pending||Ee.has("nohouse"))return;de.getWorldDirection(k0);let e=!1;for(let t of Ne.doors){let n=t.x-de.position.x,o=t.z-de.position.z,r=Math.hypot(n,o);r>30||Math.abs(de.position.y-t.y)>3||(Ne.state==="idle"&&r<20&&Ne.prefetch(),r<4.5&&n*k0.x+o*k0.z>.35*r&&(e=!0))}Ne.byDoor=e,e?Ao().show(Ne.state==="failed"?"try again":ef.in,()=>{Ct.on||Gh("fly"),Mo.releaseMovement(),Ne.pending=!0,Ao().show("0%",null),Ne.state==="failed"&&(Ne.state="idle"),Ne.load()}):Ao().hide()}var Mi=s1(ge.getContext()),_h={position:new X,rotation:new xt,projection:new ke,w:0,h:0,remember(){this.position.copy(de.position),this.rotation.copy(de.quaternion),this.projection.copy(de.projectionMatrix),this.w=ge.domElement.width,this.h=ge.domElement.height},unchanged(){return this.w===ge.domElement.width&&this.h===ge.domElement.height&&this.position.distanceToSquared(de.position)<1e-8&&1-Math.abs(this.rotation.dot(de.quaternion))<1e-10&&this.projection.equals(de.projectionMatrix)}};ge.setAnimationLoop(i1(e=>{if(!Se.ready||B0)return;let t=window.SCROLL;if(t?.busy&&(Yn=performance.now(),t.inside)){Ba=Xn=0,Ei=Yn,t.frame(e);return}let n=Mi.ready(),o=performance.now(),r=Ne.pending&&Ne.state==="loading";if(r&&(Ao().show(Math.min(99,Math.round(100*Ne.progress))+"%",null),(!n||!zo.resizePending)&&_h.unchanged()&&(Mi.slow||Ne.view?.covered(de)))){Ba=Xn=0,Ei=o;return}(Mo.active()||et&&et.moving)&&(Yn=o);let i=!(et&&et.busy)&&!uo?.busy&&!Pi?.day.on&&o-Yn>(Vr?2e4:2e3),s=Ce.dragFps!==!1&&o-Yn<400,m=i&&window.HOUSE_WALK?.cat?.inAction()?Vr?1e3/30:1e3/60:Vr?1e3/20:1e3/30,p=r?1e3/12:i?m:Vr&&!s?1e3/30:0;if(We&&(window.__rest={idle:i,minInterval:p,sinceInput:Math.round(o-Yn),touch:Vr}),e>0||(e=o),p||(Xn=0),p){if(e<Xn-4)return;Xn=e-Xn>p?e+p:Xn+p}let d=performance.now(),l=Ba?e-Ba:d-Ei;Ba=e;let f=l/1e3,a=Math.min(f,i?1/15:1/30),u=Math.min(f,.1);Eo.on&&Eo.readyAt&&d-Eo.readyAt>3e3&&!i&&!r&&zo.tierStep(l,d,Vr?40:20),Eo.readyAt&&l2.frame(l),Ei=d,bt.on&&(Sh+=a,Ca.step(a),wt.step(a),Wt.step(a),Ie.step(a)),bt.t.value=Sh,$t.update(u),Tt.parts.flock.others=qe.state!=="free"||!!uo?.busy,Tt.update(u),Wi?.update(u),n&&d2(),et&&et.busy?et.tick(u):(Ct.on?$h(u):jh(u),u2(),qe.tick(u)),W0.step(),uo?.tick(u),Pi?.tick(u,qe.place?qe.state:"free"),Bi.update(de.position,d/1e3),d-z0>=500&&(B5.textContent=`${Math.round(M0*1e3/(d-z0))} fps \xB7 wind ${Ca.U.toFixed(1)} m/s`,M0=0,z0=d),!Ct.on&&!(et&&et.busy)&&(X0.update(),Vh(null)),et&&et.near(de.position),h5(),n&&(M0++,tc(e),t?.busy&&t.after(a),Ne.state==="loading"||Ne.state==="idle"&&Ne.byDoor?(_h.remember(),Mi.submitted()):Mi.clear())}));var zi=!0,Eh=-1,Mh=0,I0=0;function d2(){zo.resizeForFrame()&&(de.aspect=innerWidth/innerHeight,Ct.fov0=qh(de.aspect),et?.busy||(de.fov=Ct.fov0),Ii(),qe.refit())}function tc(e=performance.now()){zo.resizePending&&d2(),window.HOUSE_WALK?.cat?.advance(e),I0++,Pa.look(de);let t=.5*ge.domElement.height*Math.abs(de.projectionMatrix.elements[5]),n=Yr.update(Math.hypot(de.position.x-Wt.cx,de.position.z-Wt.cz),t);if(Yr.main(),Qh?.update(de),he){let s=sn.update(de),c=performance.now();(Ce.shadowHold&&Ce.shadowEveryFrame!==!0?s||Oa.stats.away||Math.abs(n-Eh)>.05||c-Mh>4e3:Ce.shadowEveryFrame!==!1||(I0&1)===1)&&(zi=!0,Eh=n,Mh=c),ge.shadowMap.autoUpdate=!1,ge.shadowMap.needsUpdate=zi,zi=!1}an.update(de)&&(zi=!0),Ce.eyeLevel!==!1&&(Xh||Li)?.eye(de,t,Ce.eyePx),Ri.update(de),Wa.update(de),Ce.insectSight!==!1?Tt.insects.look(de):Tt.insects.show(),ki?.update(de,t),Ti?.update(de,t),cn&&(cn.swell.want=qe.place?.swell&&(qe.state==="seated"||qe.state==="in")?1:0),cn&&cn.updateCamera(de,Rn.level,et?.busy,et&&$e.SEAT),H5(),D5(),fm(bt.t.value),Ni.value=Ce.lodOff?0:1,Ce.mirrorKeep!==void 0&&(ec.value=Ce.mirrorKeep),rl(de,1,Ni.value>=.5,Ce.lodRangeOff),$r?.update(de,ge);let o=window.HOUSE_WALK,r=(o?o.byClosedWall:Ne.byDoor)&&Ce.doorView!==!1&&Ne.view,i=Ce.roomView!==!1&&o?.windows;try{let s=Ce.sightLines===!1?null:P0;r&&r.begin(de,fo,Ko,s),i&&i.begin(de,o.doors,ge.shadowMap,Bt,fo,Ko,Ce.roomInMirror?null:Yt,Ce.roomRanges!==!1,s,Ne.view,Ce.storeys!==!1?o.storeys:null),Ce.turfCut!==!1&&$r?.cut(Ch(de)),i2?St.render(xe,de,Ce):ge.render(xe,de)}finally{i5(),i&&i.end(),r&&r.end()}}window.RENDER_ONCE=tc;We&&(window.BODIES=Ht);window.STEP=e=>{Ct.on?$h(e):jh(e),u2()};window.HOUSE=Ne;zh();
