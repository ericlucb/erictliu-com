import{a as Zo,b as Qf,c as Zf,d as Jf,e as e1,f as t1,i as o1,j as v1}from"./chunk-5WPLFNS6.js";import{a as Ds,b as gl,c as n1}from"./chunk-RED2TDHF.js";import{a as ks}from"./chunk-EPTKEVQR.js";import"./chunk-W7XQOXV5.js";import{a as pl,b as Kn,c as wf}from"./chunk-W2QW5VA4.js";import{a as ft,b as Xn,c as bf,d as Sf,e as _f}from"./chunk-FHT5FSEO.js";import{a as jf}from"./chunk-2XYARAY5.js";import{a as gf,c as yf,d as Yf,e as m1,g as h1}from"./chunk-BPS2VQE3.js";import{A as Ns,C as p1,a as Lf,b as oo,g as a1,h as r1,j as s1,m as i1,n as l1,r as Mn,s as Jo,t as Hs,u as c1,v as f1,w as u1,x as Ws,z as d1}from"./chunk-P5KTJZUQ.js";import{b as G1,c as U1}from"./chunk-AAEIPFEF.js";import{a as vl}from"./chunk-7BJK746O.js";import{e as qf,f as at,g as Gf,h as Uf,i as Ls,j as Vf,k as $f}from"./chunk-NXZV3RCW.js";import{a as cf,b as ff,c as uf,d as mf,e as df,f as pf,g as hf,h as vf,i as xf,j as La,k as wr,l as Hf,m as Bf,n as Wf,o as Of,p as Cf,q as Ff,r as Ts,u as If,w as Kf,x as Xf}from"./chunk-3VUGJBJQ.js";import{A as E1,B as M1,C as Sl,D as k1,E as z1,F as T1,G as qs,J as L1,N as R1,O as A1,P as D1,R as H1,T as Ha,U as q1,V as Ml,W as Us,X as kl,a as lt,b as Rf,c as Af,d as En,e as Aa,f as Da,g as Rs,i as As,j as Bs,k as x1,l as g1,m as Ps,n as Os,o as y1,p as Cs,q as en,r as yl,s as w1,t as wl,u as Fs,v as Is,w as b1,x as S1,y as bl,z as _1}from"./chunk-UD7PDBQU.js";import{a as bo,c as ws}from"./chunk-GCIA4PMW.js";import{a as Ef,b as Mf,c as Qo,d as Es,e as hl,f as So,g as Et,h as Df,i as No}from"./chunk-DEZC4QKS.js";import{b as B1,d as W1,f as Gs,g as N1,h as P1,i as _l,j as El,k as O1,l as C1,m as F1,n as I1}from"./chunk-S4TO55OX.js";import"./chunk-4FWFXL7G.js";import{a as dt,b as zs,c as Ra,d as xl,e as Nf,f as Pf}from"./chunk-3U6JVE7L.js";import{a as Ta,b as yr,c as kf,d as Ms,e as zf,f as Tf}from"./chunk-CHUQR7GX.js";import{i as _s}from"./chunk-7UBQTNJZ.js";import{b as _n,c as ka,e as Bt,f as za,g as bs,h as Ss}from"./chunk-67JL7QMW.js";import{a as He}from"./chunk-ML3HZVJS.js";import{$ as G0,$a as gr,$b as lf,Aa as $t,B as Vt,Ca as co,D as Ea,Da as xr,E as Bo,Ea as we,F as C0,Fa as V0,G as ds,Ga as mt,H as Wo,Ha as Ue,I as Xo,Ia as Ae,J as F0,K as I0,Ka as $0,La as tt,Ma as j0,Na as vs,Oa as K0,Pa as Lt,Q as q0,Qa as to,Ra as X0,Rb as nf,Ta as Y0,Tb as af,Ua as xs,Va as gs,Wa as jn,Wb as rf,Xa as Q0,Ya as Z0,Yb as sf,Za as yo,_ as ps,_a as J0,aa as xo,c as R0,db as wo,e as A0,fa as hs,fb as ef,g as Je,ga as vr,h as D0,i as H0,ia as lo,ja as ze,l as B0,oa as et,ob as tf,p as W0,pa as Yo,r as N0,ra as xt,rb as of,sa as K,ta as Ye,u as P0,ua as go,v as O0,va as U0,w as ms,wa as Le,wb as ys,y as vo,ya as Ma}from"./chunk-JSTL4IB7.js";import"./chunk-WOT6VMZA.js";var{sin:Ba,cos:br,abs:nv,PI:V1}=Math,Sr={x:1.466,y:2.511,z:-8.026,pitch:.36},zl={x:[3.966,5.366],old:(e,t,n)=>(e>3.92&&e<4.01||e>5.32&&e<5.41)&&t>.64&&t<.87&&n>-8.09&&n<-7.8};function $1(){let e=ws({lod:!0}),t=5260085,n=8743241;function o(r,i,d,h,m,c,f,l=0){let u=[];for(let v of[-1,1])for(let _ of[-1,1])for(let g of[-1,1]){let x=_*m*.5,y=g*c*.5;u.push(bo(r+v*h*.5,i+x*br(l)-y*Ba(l),d+y*br(l)+x*Ba(l)))}function w(v,_,g,x,y){let b=e.point(u[v],f,y),S=e.point(u[_],f,y);e.face(b,S,e.point(u[g],f,y),e.point(u[x],f,y))}w(0,2,4,6,1),w(1,5,3,7,.68),w(0,1,2,3,.61),w(4,6,5,7,.84),w(2,3,6,7,1.23),w(0,4,1,5,.45)}let a=[8685940,8292471,8555900,7898229,8884603];for(let r of cf)for(let i of[-1,1]){let d=r+i*ff,h=hf(d);for(let m=0;m<5;m++){let[c,f]=vf(d,m),l=h+c,u=mf+f-c;o(d+(m-2)*uf,l+u*.5,df+.0305,.097,u,.061,a[(m+(i===1?2:0))%5])}for(let m of pf){let c=h+m;o(d,c,-7.901,.5,.079,.039,7633766),o(d,c+.038,-7.926,.5,.009,.009,10921346),o(d-i*.117,c,-7.926,.31,.028,.011,t),e.tube(bo(d-i*.267,c-.038,-7.92),bo(d-i*.267,c+.038,-7.92),.014,.014,t,7);for(let f of[0,.19])e.blob(d-i*f,c,-7.935,.01,.01,.005,10059869,0,4)}}let s=Sr.x;for(let r of[-1,1]){let i=s+.643*r;o(i,2.33,-7.837,.063,.394,.081,6902584),o(i,2.449,-8.046,.058,.062,.47,8020550,-Sr.pitch),o(i,2.321,-8.036,.064,.063,.428,n,.56)}for(let r=0;r<10;r++){let i=s+(r-4.5)*.165,d=.011*br(r*1.35)-.016*Ba(r*V1/9);o(i,Sr.y+d*.4,Sr.z,.163,.044,.598+.016*Ba(r*3),[8744275,9599835,9008734][r%3],-Sr.pitch)}o(s,2.373,-8.289,1.683,.079,.054,7757896),o(s,2.417,-8.302,1.695,.019,.058,10127725);for(let r of zl.x){o(r,.706,-7.806,.062,.3,.052,6046258),o(r,.836,-7.964,.056,.04,.3,6703670);let i=7,d=.021,h=[];for(let m=0;m<=i;m++){let c=m/i*V1/2,f=.232,l=.594+f*Ba(c),u=-7.826-.25*(1-br(c)),w=bo(0,.25*Ba(c),f*br(c)).normalize(),v=.019+.007*nv(2*m/i-1);h.push([-1,1].map(_=>[-1,1].map(g=>bo(r+g*d,l+_*v*w.y,u+_*v*w.z))))}for(let m=0;m<i;m++){let[c,f]=[h[m],h[m+1]],l=6440757,u=.62+.4*m/i,w=(v,_,g,x,y)=>e.face(e.point(v,l,y),e.point(_,l,y),e.point(g,l,y),e.point(x,l,y));w(c[0][0],c[0][1],f[0][0],f[0][1],1.25-u*.5),w(c[1][1],c[1][0],f[1][1],f[1][0],u),w(c[0][1],c[1][1],f[0][1],f[1][1],.88),w(c[1][0],c[0][0],f[1][0],f[0][0],.88)}}return e.finish("Weathered shutters and rain board")}var av=`
varying highp vec4 vCloth; varying highp vec4 vSewn; 
float wHash(vec2 p) { p = fract(p * vec2(.1031, .1030)); p += dot(p, p.yx + 33.33); return fract((p.x + p.y) * p.x); }
float wNoise(vec2 p) { vec2 i = floor(p), u = fract(p); u = u * u * (3. - 2. * u); return mix(mix(wHash(i), wHash(i + vec2(1., 0.)), u.x), mix(wHash(i + vec2(0., 1.)), wHash(i + 1.), u.x), u.y); }
float wBand(float v, float at, float half_, float px) { return clamp((half_ - abs(v - at)) / max(px, .0002) + .5, 0., 1.) * min(1., 2. * half_ / max(px, .0002)); }
${yf}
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
`,rv=`
uniform float uWashNight, uWashGold;

vec3 wHeld() { return wIs(2.) ? vec3(.040, .430, .92) : wIs(3.) ? vec3(.030, .570, .70) : wIs(4.) ? vec3(.025, .545, .50) : wIs(5.) ? vec3(.074, 1.115, 1.08) : wIs(6.) ? vec3(.030, .370, .90) : wIs(7.) ? vec3(.030, .630, .74) : vec3(.055, .285, .90); }
float wWide() { return wIs(2.) ? .47 : wIs(3.) ? .62 : wIs(4.) ? .57 : wIs(5.) ? 1.18 : wIs(6.) ? .40 : wIs(7.) ? .66 : .415; }
vec3 washingLight(vec3 col, vec3 n, vec3 look, vec3 sun, float lit) {
  if (vCloth.w > 1.5) lit = mix(lit, 1., uWashNight);
  n = normalize(n); float f = smoothstep(-.12, .8, dot(n, sun)) * lit; if (vCloth.w < 1.5) return col * (.80 + .28 * f) * mix(.86, 1., smoothstep(0., .85, f));
  vec2 p = vCloth.xy; vec3 along = vec3(.97815, 0., .20791); if (!gl_FrontFacing) n = -n; float px = length(fwidth(p)), dyed = wIs(2.) || wIs(6.) ? 1. : 0., facing = dot(n, sun), side = sign(dot(sun, along));


  float own = vCloth.w; vec3 held = wHeld(); float wide = held.y - held.x, h = held.z, B = wHash(vec2(own, 8.));
  float a = dot(n, along) * side + .25 * n.y, e = vCloth.z * side * (vSewn.w > .5 ? 1. : -1.) * (gl_FrontFacing ? 1. : -1.), t_ = a * .85 + e * .75;
  float plane = smoothstep(-.54, .40, t_), shade = 1. - plane, deep = smoothstep(.25, 1.05, -t_);
  vec3 high = mix(vec3(1.150, 1.105, 1.020), vec3(1.14, 1.12, 1.07), dyed), low = mix(vec3(.655, .665, .795), vec3(.74, .66, .64), dyed), core = mix(vec3(.470, .465, .600), vec3(.56, .47, .48), dyed);

  float moonward = 1. - smoothstep(.0, .055, side > 0. ? wWide() - p.x : p.x); vec3 moon = mix(vec3(1.62, .93, .84), wIs(6.) ? vec3(1.62, 1.00, 1.02) : vec3(1.22, .84, 1.60), dyed) * (1. + .20 * moonward);
  high = mix(high, moon, uWashNight); low = mix(low, moon * vec3(.70, .76, .86), uWashNight); core = mix(core, moon * vec3(.43, .50, .62), uWashNight);
  vec3 c = col * mix(mix(high, low, shade * mix(1., .9, dyed)), core, deep * .85);
  c *= .95 + .08 * smoothstep(0., .85, facing) * lit; c *= mix(vec3(.80, .84, .96), vec3(1.), lit);
  float hem = vSewn.x, foot_ = smoothstep(.70, 1., p.y / h); c *= mix(vec3(1.), vec3(.97, 1.02, .90), foot_ * (.35 + .65 * shade) * (1. - dyed));

  float through = smoothstep(.02, .62, -facing) * lit * (1. - .45 * (1. - smoothstep(.0175, .0205, hem))) * (wIs(3.) || wIs(6.) || wIs(7.) ? .72 : wIs(2.) || wIs(8.) ? .80 : 1.) * (.50 + .30 * smoothstep(.45, 1., p.y / h) + .16 * smoothstep(.10, .45, abs(n.y)));
  vec2 m = (p - vec2(held.x + wide * (.46 + .16 * B), h * .56)) / vec2(.36 * wide + .03, .30 * h); float patch_ = 1. - smoothstep(.35, 1.15, length(m) + .30 * (wNoise(p * vec2(9., 5.) + own) - .5));
  c *= mix(vec3(1.), mix(vec3(1.72, 1.58, 1.34), vec3(1.60, 1.66, 1.12), foot_ * .7) * mix(1., .80, shade) * mix(.80, 1., plane) * mix(vec3(1.), vec3(.98, .80, .70), patch_ * (1. - dyed)), through * mix(1., .30 + .70 * patch_, 1. - dyed) * (1. - uWashNight));

  c *= mix(vec3(1.), own < 2.5 ? vec3(.92, .90, 1.10) : dyed > .5 ? vec3(.70, .92, 1.55) : mix(vec3(.76, .80, 1.42), vec3(.80, .875, 1.42), plane), uWashGold);

  c *= mix(vec3(1.), vec3(.88, .91, .98), smoothstep(.12, -.22, facing) * lit * (1. - uWashNight));

  float rim = 1. - smoothstep(.0015, .0065 + .5 * px, hem); return c * mix(vec3(1.), mix(vec3(.80, .81, .87), vec3(.80, .76, .77), dyed), rim * min(1., .0065 / px + .25)) * (1. + .05 * wBand(hem, .0100, .0040, px) * plane);
}
`;function j1(e){let t=e.onBeforeCompile,n=e.customProgramCacheKey?.bind(e);return e.onBeforeCompile=(o,a)=>{t?.call(e,o,a),o.uniforms.uWashNight=Bt,o.uniforms.uWashGold=Ss,o.vertexShader=`attribute vec4 aCloth, aSewn; varying highp vec4 vCloth; varying highp vec4 vSewn; 
`+o.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vCloth = vec4(aCloth.w < 1.5 ? (modelMatrix * vec4(position, 1.)).xyz : vec3(aCloth.xy * ${1e-4}, length(normal) - 1.), aCloth.w); vSewn = vec4(aSewn.xyz * ${1e-4}, aSewn.w);
 if (dot(transformedNormal, transformedNormal) < 1e-8) transformedNormal = vec3(0., 1., 0.);
 if (aCloth.w < 1.5 && vCloth.y < 1.17) { transformed.y -= .12 / length(modelMatrix[1].xyz); vCloth.y -= .12; }`),o.fragmentShader=av+rv+o.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
 diffuseColor.rgb = washed(vCloth, vSewn);`)},e.customProgramCacheKey=()=>(n?n():"")+"-washing-cut",e}var{sin:Yn,cos:Wa,PI:Q1,min:Z1,max:J1,asin:sv}=Math,Tl=Q1*2,iv=(e,t,n)=>{let o=Z1(1,J1(0,(n-e)/(t-e)));return o*o*(3-2*o)},Qn={head:.046,crotch:.0066,foot:-.07,r:.0086,nip:.0032},K1=(e,t,n)=>[ft.mid[0]+e*ft.along[0]+(t+ft.off)*ft.across[0],n+Xn(e),ft.mid[1]+e*ft.along[1]+(t+ft.off)*ft.across[1]],X1=0,Y1=1,lv=2,cv=3;function fv(){let e=_s(),t=Qn.r,n=r=>{let i=r?13:6;bf.forEach(([m,c,f],l)=>{e.id=l;let u=1+.05*Yn(l*5.1),w=Wa(c),v=Yn(c),_=Wa(f),g=Yn(f);e.shift=([b,S,k])=>{let z=b*w-k*v,p=b*v+k*w;return K1(m+z,S*_-p*g,S*g+p*_+Xn(m)-Xn(m+z))};let x=Qn.head*u,y=r?[[x,1e-4],[x-6e-4,.004],[x-.0024,.0073],[x-.0054,.0094],[x-.0086,.0098],[x-.0118,.0088],[x-.0142,.007],[x-.0162,.0064],[x-.0184,.0067],[x-.022,.008],[.019,t],[.015,t],[Qn.crotch,t]]:[[x,1e-4],[x-.004,.0088],[x-.01,.0096],[x-.016,.0064],[Qn.crotch,t]];e.net(y.length-1,i,(b,S,k,z)=>{let[p,E]=y[z],M=b*Tl;e.put([E*Wa(M),E*Yn(M),p],b,p,X1)}),r&&e.net(3,i,(b,S,k,z)=>{let p=b*Tl,E=t+[2e-4,.001,.001,2e-4][z];e.put([E*Wa(p),E*Yn(p),[.0108,.011,.0182,.0184][z]],b,z/3,lv)});for(let b of[-1,1]){let S=r?[0,.1,.3,.55,.78,.92,.975,1]:[0,.5,1],k=(z,p)=>{let E=Qn.crotch+(Qn.foot*u-Qn.crotch)*z,M=t*(1-.1*z)*(z>.9?Math.sqrt(J1(.1,1-((z-.9)/.108)**2)):1),T=.004+.003*iv(.55,1,z),R=sv(Z1(.94,.003/M)),D=R+(Q1-2*R)*p;return[M*Wa(D),b*(T+M*Yn(D)-.003),E]};e.net(S.length-1,r?10:4,(z,p,E,M)=>e.put(k(S[M],z),.5+b*(.05+.4*z),k(S[M],z)[2],X1)),e.net(S.length-1,1,(z,p,E,M)=>e.put(k(S[M],z),z,k(S[M],z)[2],Y1)),r&&e.net(1,10,(z,p)=>{let E=k(1,z),M=k(1,.5);e.put(p?[0,(E[1]+M[1])/2,E[2]-8e-4]:E,z,p,Y1)})}}),e.shift=m=>m,e.id=20;let d=r?140:40,h=r?9:4;e.net(d,h,(m,c)=>{let f=ft.end*(2*c-1),l=m*Tl;e.put(K1(f,ft.r*Wa(l),ft.r*Yn(l)),m,f,cv)})};n(!0);let o=e.index.length;n(!1);let a=e.mesh("","",null,"","").geometry,s=a.index.array;return{geometry:a,near:new we(s.slice(0,o),1),far:new we(s.slice(o),1)}}var uv=`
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
`;function eu(e){let{geometry:t,near:n,far:o}=fv(),a=new co({side:Je,fog:!0});t.setIndex(n),t.computeBoundingSphere(),a.name="line-pegs",e(a);let s=a.onBeforeCompile,r=a.customProgramCacheKey.bind(a);a.onBeforeCompile=(d,h)=>{s.call(a,d,h),d.vertexShader=`attribute vec3 made; attribute float own; varying vec4 vPeg; varying vec3 vPegAt;
`+d.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vPeg = vec4(made, own); vPegAt = position;`),d.fragmentShader=`varying vec4 vPeg; varying vec3 vPegAt;
`+uv+d.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
 diffuseColor.rgb = linePegs(vPegAt, vPeg);`)},a.customProgramCacheKey=()=>r()+"|line-pegs";let i=new Ae(t,a);return i.name="The line and its pegs",i.castShadow=!0,i.receiveShadow=!1,i.userData.keepPainted=!0,i.userData.lod={near:n,far:o,on:"near"},i}var Vs=.5,kn=8;function mv(e,t,n){let[o,a,s]=t,r=Array.from({length:Math.ceil((n-a)/Vs)},()=>[]);for(let c=0;c<e.count;c++){let f=e.getY(c);if(f<=a||f>=n)continue;let l=e.getX(c),u=e.getZ(c);Math.hypot(l-o,u-s)<4&&r[Math.floor((f-a)/Vs)]?.push(l,u)}let i=[],d=o,h=s,m=1;return r.forEach((c,f)=>{for(let l=0;l<4;l++){let u=[];for(let _=0;_<c.length;_+=2)Math.hypot(c[_]-d,c[_+1]-h)<m*1.45+.08&&u.push(c[_],c[_+1]);if(u.length<16)return;let w=_=>{let g=u.filter((x,y)=>y%2===_).sort((x,y)=>x-y);return(g[Math.floor(g.length*.03)]+g[Math.floor(g.length*.97)])/2};d=w(0),h=w(1);let v=[];for(let _=0;_<u.length;_+=2)v.push(Math.hypot(u[_]-d,u[_+1]-h));m=v.sort((_,g)=>_-g)[v.length>>1]}i.push([d,a+(f+.5)*Vs,h,m])}),i}function tu(e,t,n){let o=mv(e,t,n);if(o.length<4)return null;let[a,s]=[o[0],o[o.length-1]];o.unshift([a[0],a[1]-1,a[2],a[3]*1.15]),o.push([s[0],s[1]+Vs,s[2],s[3]*.8]);let r=[],i=[];return o.forEach(([d,h,m,c],f)=>{for(let l=0;l<kn;l++){let u=l/kn*Math.PI*2;if(r.push(d+c*Math.cos(u),h,m+c*Math.sin(u)),!f)continue;let w=(f-1)*kn+l,v=(f-1)*kn+(l+1)%kn;i.push(w,w+kn,v,v,w+kn,v+kn)}}),dv("Trunk shade",r,i)}function ou(e){let t=new Ue,{geometry:n}=e;t.setAttribute("position",n.attributes.position),t.setIndex(e.userData.lod.sun||e.userData.lod.far),t.boundingSphere=n.boundingSphere;let o=nu("Laundry shade",t);return o.userData.shadowDynamic=o.userData.dynamic=!0,o}function dv(e,t,n){let o=new Ue;o.setAttribute("position",new mt(t,3)),o.setIndex(n);let a=nu(e,o);return a.userData.shadowStatic=!0,a}function nu(e,t){let n=new Ae(t,new co({colorWrite:!1,depthWrite:!1,side:Je}));return n.name=e,n.castShadow=!0,n.layers.set(Ef),n}function au(e){return e.max.z-e.min.z>3?-1:e.max.z-e.min.z>e.max.x-e.min.x?3:e.max.y+e.min.y>4.9?1:e.min.z<-3.52?2:0}var ru=`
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
`;var su=`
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
`;var tn=`
float hwHash(vec2 p){ p=fract(p*vec2(123.34,456.21)); p+=dot(p,p+45.32); return fract(p.x*p.y); }
float hwNoise(vec2 p){ vec2 i=floor(p), f=fract(p); f=f*f*(3.-2.*f);
  return mix(mix(hwHash(i),hwHash(i+vec2(1.,0.)),f.x),mix(hwHash(i+vec2(0.,1.)),hwHash(i+vec2(1.)),f.x),f.y); }
float hwFbm(vec2 p){ return .55*hwNoise(p)+.30*hwNoise(p*2.07+vec2(7.1,3.3))+.15*hwNoise(p*4.13+vec2(1.7,9.2)); }
`,Zn=16,Ot={rect:{value:Array.from({length:Zn},()=>new et(0,0,-1,-1))},no:{value:new Float32Array(Zn)},span:{value:Array.from({length:4},()=>new ze(0,0))},kind:{value:new Float32Array(Zn)},n:0},_r=[];function iu(e,t=!1,n=-3.52,o=1.47){if(Ot.n>=Zn)return;let a=e.max.x-e.min.x,s=e.max.z-e.min.z,r={rect:null,wall:0,kind:t?1:0,no:Ot.n++};s<a?(r.rect=[e.min.x,e.min.y,e.max.x,e.max.y],r.wall=e.min.z>n?0:1):(r.rect=[-e.max.z,e.min.y,-e.min.z,e.max.y],r.wall=e.min.x<o?2:3),_r.push(r),_r.sort((i,d)=>i.wall-d.wall||i.no-d.no),_r.forEach((i,d)=>{Ot.rect.value[d].fromArray(i.rect),Ot.kind.value[d]=i.kind,Ot.no.value[d]=i.no}),Ot.span.value.forEach((i,d)=>i.set(_r.filter(h=>h.wall<d).length,_r.filter(h=>h.wall<=d).length))}var lu=`uniform vec4 uHwOpen[${Zn}]; uniform vec2 uHwOpenSpan[4]; uniform float uHwOpenNo[${Zn}], uHwOpenKind[${Zn}];
`,cu=`{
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
}`,fu=`{

  float tile=1.-smoothstep(.25,.80,length(fwidth(vec2((u+5.246)/.2685,vRoofLocal.y/.377))));
  #ifdef USE_MAP
  vec3 baseTile=sampledDiffuseColor.rgb*diffuse;
  outgoingLight*=mix(vec3(1.),softPic(map,vMapUv,5.).rgb*diffuse/max(baseTile,vec3(.018)),1.-.25*tile);
  #endif
}`,uu=`{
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
}`,mu=`{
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
}`;var Er={sun:{value:null},live:{value:0}},pv="vec3(.765,0.,.644)",Na=wr.front,du=.744,ut=e=>{let t=String(+e.toFixed(4)),n=/\./.test(t)?t:t+".";return e<0?`(${n})`:n},pu={day:[-.86,-1.42],low:[1.15,-.52]},_o={rafter:-6.91+(So[0].x[0]+So[0].x[1])/2,bay:.558,half:.043,under:4.218,out:.25,tiles:4.4,lip:.255},Ll=`

float thrown(vec2 p, vec4 r, float a, float b, vec2 lean){
  if(a>=b) return -1.;
  vec2 u=(p-r.xy)/lean, v=(p-r.zw)/lean, lo=min(u,v), hi=max(u,v); return (min(min(hi.x,hi.y),b)-max(max(lo.x,lo.y),a))*min(abs(lean.x),abs(lean.y)); }

float leafShade(vec2 p, float size, vec2 heart, vec2 r){ vec2 q=p/size, c=floor(q); float in_=-1.;
  for(int j=-1;j<=1;j++) for(int i=-1;i<=1;i++){ vec2 o=c+vec2(float(i),float(j)); float a=hwHash(o+3.7), b=hwHash(o+19.1); vec2 e=((o+.5)*size-heart)/r; if(b>1.45*(1.-dot(e,e))) continue;
    vec2 d=q-o-.5-.7*(vec2(hwHash(o+41.),hwHash(o+67.))-.5); float w=a*6.283, s=sin(w), k=cos(w); d=vec2(d.x*k+d.y*s,d.y*k-d.x*s)/mix(.75,1.15,b); float half_=.34*(1.-d.x*d.x/.52)*(1.+.35*d.x); in_=max(in_,min(half_-abs(d.y),.72-abs(d.x))); }
  return in_*size; }

float lampShade(vec2 p, vec2 lean, float soft){
  vec2 top=vec2(${ut(Na.x)},${ut(Na.y+.457)}), tip=top+lean*${ut(Na.z-du)}, q=p-vec2(${ut(Na.x)},${ut(Na.y)})-lean*${ut(Na.z-du)}; if(max(abs(q.x-.10*sign(top.x-tip.x)),abs(q.y-.37))>.47) return 0.;
  float x=abs(q.x), y=q.y, w=y<.0?mix(.028,.087,smoothstep(-.052,-.004,y)):y<.237?.074+.123*y:y<.317?mix(.134,.043,pow((y-.237)/.080,.62)):y<.340?.030:mix(.054,.007,clamp((y-.340)/.034,0.,1.));
  float in_=min(w-x,min(y+.052,.376-y)), bars=min(min(w-.012-x,abs(x-.5*w)-.0045),min(min(y-.006,.226-y),abs(y-.165)-.0045));
  float s=smoothstep(-soft,soft,in_)*(1.-.58*smoothstep(-soft,soft,bars)*step(.0,y)*step(y,.237));
  vec2 d=tip-top; float rod=min(length(p-top-d*clamp(dot(p-top,d)/dot(d,d),0.,1.))-.0085,max(abs(p.x-tip.x)-.0050,max(p.y-tip.y,tip.y-.090-p.y))); return max(s,smoothstep(soft,-soft,rod)); }

float castShade(vec2 p, float z, float px, float low){
  vec2 lean=mix(vec2(${pu.day.map(ut)}),vec2(${pu.low.map(ut)}),low); float down=-lean.y;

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
`;function Pa(e,t=.744,n="1.",o="vCastAt"){let a=e.onBeforeCompile,s=e.customProgramCacheKey.bind(e);return e.onBeforeCompile=(r,i)=>{a.call(e,r,i),Object.assign(r.uniforms,{uCastSun:Er.sun,uCastLive:Er.live,uCastLow:_n,uCastNone:Bt,...r.uniforms.uHwOpen?{}:{uHwOpen:Ot.rect,uHwOpenSpan:Ot.span,uHwOpenKind:Ot.kind}}),r.vertexShader=`varying vec3 vCastAt;
`+r.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vCastAt=position;`),r.fragmentShader=`varying vec3 vCastAt; uniform vec3 uCastSun; uniform float uCastLive, uCastLow, uCastNone; uniform vec4 uHwOpen[16]; uniform vec2 uHwOpenSpan[4]; uniform float uHwOpenKind[16];
`+(/float hwNoise/.test(r.fragmentShader)?"":tn)+Ll+r.fragmentShader.replace("#include <opaque_fragment>",`
      { vec3 way_=normalize(cross(dFdx(vCastAt),dFdy(vCastAt))); if(vCastAt.z>${ut(t)}-.30&&abs(way_.z)>.35){ float px_=max(length(dFdx(vCastAt)),length(dFdy(vCastAt))), sun_=smoothstep(.10,.62,dot(${pv},normalize(mix(vec3(.840,.242,.485),uCastSun,uCastLive))))*(1.-uCastNone)*${n};
        if(sun_>.02) outgoingLight*=castTone(castShade(${o}.xy,${o}.z-${ut(t)},px_,uCastLow)*sun_,${o}.y); } }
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
`;var Tn={tile:{value:null},on:{value:0},dusk:Bt,hour:za,day:bs},hv=`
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
`;async function vu(e,t){let n=yr(e,hv,t,"bark");await e.compileAsync(n.scene,n.camera),Tn.tile.value=n.paint(!0,t<1024?2:8).texture,Tn.on.value=1}var Oa={behind:[.3,.42],wide:[.66,.36],from:[1.25,1.75],to:[2.2,2.7]},Ca=e=>e.toFixed(2),xu=`
float trunkShade(vec3 p, vec3 sun) {
  float level = max(length(sun.xz), .05); vec2 s = sun.xz / level, b = p.xz - vec2(29.507, -3.097);
  float behind = -dot(b, s), meets = p.y + behind * sun.y / level, wide = mix(${Ca(Oa.wide[0])}, ${Ca(Oa.wide[1])}, smoothstep(${Ca(Oa.from[0])}, ${Ca(Oa.from[1])}, meets));
  return smoothstep(${Oa.behind.map(Ca)}, behind) * (1. - smoothstep(wide - .08, wide, abs(dot(b, vec2(-s.y, s.x))))) * (1. - smoothstep(${Oa.to.map(Ca)}, meets)) * smoothstep(.96, .985, dot(s, vec2(.866, .500)));
}
`,gu=`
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
`,Rl={side:[-.921,.391],dusk:{dark:[.125,.078,.076],middle:[.36,.212,.186],lit:[.8,.4,.37],grass:[.085,.12,.06],edge:[.392,.162,.195],quiet:[.275,.117,.162]},night:{dark:[.072,.052,.06],middle:[.16,.118,.118],lit:[.66,.5,.57],grass:[.04,.075,.04],edge:[.205,.314,.418],quiet:[.125,.2,.28]}},hu={far:[.4,.34,.42],near:[.66,.5,.57]},Po=e=>e.toFixed(3),on=e=>`vec3(${e.map(t=>t.toFixed(3))})`,Fa=e=>`mix(${on(Rl.dusk[e])}, ${on(Rl.night[e])}, night)`,Ia={toward:2.92,half:.8,near:3.22},yu=`
uniform float uBarkHour; vec3 barkEdge = vec3(0.); float barkShine = 0.;
vec4 moonHash(vec2 p) { return fract(sin(vec4(dot(p, vec2(127.1, 311.7)), dot(p, vec2(269.5, 183.3)), dot(p, vec2(419.2, 371.9)), dot(p, vec2(77.3, 157.1)))) * 43758.5453); }
float moonSway(vec2 p, vec2 n, float seed) { vec2 i = floor(p), f = fract(p); f = f * f * f * (f * (f * 6. - 15.) + 10.); return mix(mix(moonHash(mod(i, n) + seed).x, moonHash(mod(i + vec2(1., 0.), n) + seed).x, f.x), mix(moonHash(mod(i + vec2(0., 1.), n) + seed).x, moonHash(mod(i + 1., n) + seed).x, f.x), f.y) - .5; }
vec2 moonStrokes(float r, float one) {
  vec2 w = barkAt + vec2(.115, 0.) * moonSway(barkAt * vec2(2., 3.), vec2(2., 3.), 301.) + vec2(.052, .012) * moonSway(barkAt * vec2(5., 8.), vec2(5., 8.), 307.), n = vec2(7., 3.), q = w * n, c = floor(vec2(q.x - .5, q.y)), got = vec2(0.);
  for (int j = -1; j <= 1; j++) for (int i = 0; i <= 1; i++) {
    vec2 o = c + vec2(float(i), float(j)); vec4 h = moonHash(mod(o, n) + 341.); vec2 at_ = o + .5 + (h.xy - .5) * vec2(.72, .95), to = q - at_;
    float there = mod(3.14159 * (at_.x / 7. - .0245 * at_.y), 6.28318); if (abs(there - ${Po(Ia.toward)}) > ${Po(Ia.half)} || abs(to.y) > .643 || abs(to.x) > .30) continue;
    vec4 k = moonHash(mod(o, vec2(14., 97.)) + 577.); if (k.z > .92) continue;
    float a = to.y * .7 / mix(.20, .45, k.x), across = abs(to.x * .4488 * r + .012 * sin(to.y * 4. + 6. * k.y)), wide = mix(.006, .015, k.w) * max(0., 1. - a * a), on_ = clamp((wide - across) / one + .5, 0., 1.) * min(1., 2. * wide / one);
    if (on_ > got.x) got = vec2(on_, smoothstep(${Po(Ia.near)}, ${Po(Ia.near+.06)}, there)); }
  return got;
}
vec4 barkEve(vec3 p, vec3 px, vec3 py, vec3 n, vec3 look, vec3 key, vec3 q, vec4 stroke, float own) {
  float night = smoothstep(.31, .42, uBarkHour) * (1. - smoothstep(.66, .74, uBarkHour)), one = length(abs(px) + abs(py)), w = clamp(9. * one, .012, .20);
  vec2 R, k = normalize(key.xz), side = vec2(${Rl.side.map(Po)}); float r, out_; vec4 s = barkTile(p, px, py, n, own, R, r, out_); s = mix(vec4(.5, .5, 0., 0.), s, uBarkOn);
  vec2 round_ = own > .5 ? normalize(n.xz + 1e-4) : normalize(mix(R, n.xz, .42)); vec3 t = q + vec3(.10, 0., .06) * q.y;
  float long_ = mossNoise(t * vec3(8.5, .62, 8.5) + 5.), pull = mossNoise(t * vec3(11., .50, 11.) + 23.), torn = .20 * (s.r - .5) + .16 * (s.g - .5);
  float lie = dot(round_, side) + .60 * (long_ - .5) + .36 * (s.r - .5) + .18 * (s.g - .5), dark = 1. - smoothstep(.46 - w, .46 + w, lie);

  float sunk = (1. - own) * max(1. - smoothstep(1.28, 1.78, p.y + .22 * (long_ - .5)), .9 * smoothstep(.80, 1.45, r));
  float laid_ = night < 1. ? mossNoise(t * vec3(25., 1.0, 25.) + 53.) + .22 * (s.g - .5) + .34 * (s.r - .5) : 0., need = mix(.84, .53, smoothstep(.42, 1.06, lie)) + .06 - .10 * smoothstep(1.9, 2.8, p.y) + .30 * sunk, lit = (1. - night) * (1. - dark) * smoothstep(need - .5 * w, need + .5 * w, laid_) * (1. - smoothstep(.1, .4, s.b));
  vec3 c = mix(${Fa("middle")} * mix(.72, 1.22, smoothstep(.44 - w, .44 + w, s.r)), ${Fa("dark")}, dark);

  float up = smoothstep(.60 - w, .60 + w, pull + torn), down = 1. - smoothstep(.40 - w, .40 + w, pull + torn);
  c *= 1. + (.22 + .24 * dark) * up - .30 * down + (.16 + .50 * dark) * (s.r - .5) + .26 * (s.g - .5); c = mix(c, ${Fa("lit")} * (1. + .22 * (s.g - .5)), lit);
  if (night > 0. && own < .5 && out_ < 1. && dot(R, vec2(${Po(Math.cos(Ia.toward))}, ${Po(Math.sin(Ia.toward))})) > .42) { vec2 m = moonStrokes(r, one); c = mix(c, mix(${on(hu.far)}, ${on(hu.near)}, m.y) * (1. + .16 * (s.g - .5)), m.x * night * (1. - out_) * (1. - .75 * smoothstep(.3, .7, s.b)) * uBarkOn); }

  float some = smoothstep(.44, .56, mossNoise(q * vec3(3.3, .75, 3.3) + 41.)), ends = 1. - smoothstep(.36, .44, pull);
  c *= 1. - .70 * s.b * max(ends, mix(.42, some, dark));

  float turn_ = .21 * (1. - night), over = abs(dot(n, look)); vec2 across = normalize(vec2(-look.z, look.x) + 1e-4), at_ = vec2(k.x - turn_ * k.y, k.y + turn_ * k.x); float hand = dot(across, at_), way = smoothstep(.04, .20, abs(hand)) * mix(smoothstep(.50, .74, dot(R, across) * sign(hand)), smoothstep(-.1, .2, dot(n.xz, at_)), out_);
  float in_ = max(mix(.22, .11, out_) * (1. - sqrt(max(0., 1. - over * over))), mix(.20, .40, out_) * over * one / max(fwidth(over), 1e-5)), dab = mossNoise(vec3(q.x * 1.5, q.y * 4.2, q.z * 1.5) + 77.) + .30 * (s.g - .5) + .22 * (s.r - .5);
  float wide = mix(.060, .030, out_) * smoothstep(.32, .54, dab) * way, e = smoothstep(.002, .008, wide) * (1. - smoothstep(wide - .7 * one - .002, wide + .7 * one + .002, in_)) * (1. - smoothstep(.15, .45, s.b));
  c = mix(c, ${Fa("grass")} * (.75 + .5 * s.g), sunk * mix(.50, .72, night)); e *= 1. - night;
  barkEdge = mix(${Fa("quiet")}, ${Fa("edge")}, smoothstep(1.70, 2.05, p.y));
  return vec4(c, e);
}
`,zn={from:[.055,.114],to:[.88,.93],side:[-.866,.5],dark:[.17,.098,.14],middle:[.265,.125,.078],gold:[.415,.285,.165],green:[.15,.165,.03]},wu=`
float barkLowSun() { return smoothstep(${zn.from.map(Po)}, uBarkHour) * (1. - smoothstep(${zn.to.map(Po)}, uBarkHour)); }
vec3 barkLow(vec3 p, vec3 px, vec3 py, vec3 n, vec3 q, float seen, float own) {
  vec2 R; float r, out_, a_, one = length(abs(px) + abs(py)), w = clamp(9. * one, .012, .20); vec4 s = mix(vec4(.5, .5, 0., 0.), barkTile(p, px, py, n, own, R, r, out_), uBarkOn);
  vec2 round_ = own > .5 ? normalize(n.xz + 1e-4) : normalize(mix(R, n.xz, .42)); vec3 t = q + vec3(.10, 0., .06) * q.y;
  float long_ = mossNoise(t * vec3(8.5, .62, 8.5) + 5.), pull = mossNoise(t * vec3(11., .50, 11.) + 23.), torn = .20 * (s.r - .5) + .16 * (s.g - .5);
  float lie = dot(round_, vec2(${zn.side.map(Po)})) + .80 * (long_ - .5) + .36 * (s.r - .5) + .18 * (s.g - .5) - 1.4 * (1. - smoothstep(.25, .70, seen)), dark = 1. - smoothstep(.42 - w, .42 + w, lie), lit = smoothstep(.80 - w, .80 + w, lie);
  vec3 c = mix(mix(${on(zn.middle)}, ${on(zn.gold)}, lit), ${on(zn.dark)}, dark);
  float up = smoothstep(.60 - w, .60 + w, pull + torn), down = 1. - smoothstep(.40 - w, .40 + w, pull + torn);
  c *= 1. + (.26 + .22 * dark) * up - (.28 + .10 * dark) * down + (.44 + .36 * dark) * (s.r - .5) + (.24 + .12 * dark) * (s.g - .5);
  float ridge = abs(mossNoise(t * vec3(13., .55, 13.) + 61.) + .10 * (s.g - .5) - .5), wide = .034 * smoothstep(.28, .62, 1. - long_ + .5 * (s.r - .5)), v = clamp(5. * one, .006, .10);
  c *= 1. - .52 * (1. - smoothstep(wide - v, wide + v, ridge)) * smoothstep(.0, .02, wide);
  float some = smoothstep(.50, .60, mossNoise(q * vec3(4., 1.1, 4.) + 41.)), knot = s.b * max(some, .75 * dark), lip = 0.; vec2 b_;
  if (some * s.a > .04 && s.b < .9 && dark < .9) lip = uBarkOn * some * max(0., barkTile(p + vec3(0., .020, 0.), px, py, n, own, b_, a_, a_).b - s.b);
  c *= 1. - .68 * knot; c = mix(c, c * 1.5 + ${on(zn.gold.map(e=>e*.12))}, lip * (1. - .5 * dark));
  return mix(c, ${on(zn.green)} * (.45 + .75 * lit + .3 * (s.r - .5)), .55 * (1. - own) * (1. - smoothstep(1.30, 1.64, p.y + .16 * (s.r - .5))));
}
`;var Mr={tile:{value:null},on:{value:0}},vv=`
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
`,xv=`
vec4 at(ivec2 p) { ivec2 n = textureSize(uFrom, 0); return texelFetch(uFrom, (p + n) % n, 0); }
float up(ivec2 p) { vec4 a = at(p); return (a.r + a.g / 255.) * 5.; }
vec4 paint(vec2 uv) {
  ivec2 p = ivec2(gl_FragCoord.xy), i = ivec2(2, 0); float m = 4. * 3. / float(textureSize(uFrom, 0).x); vec4 a = at(p);
  return vec4(clamp(.5 + .5 * .008 * vec2(up(p + i) - up(p - i), up(p + i.yx) - up(p - i.yx)) / m, 0., 1.), a.b, a.a);
}
`;async function bu(e,t){let n=yr(e,vv,t,"coat-height");await e.compileAsync(n.scene,n.camera);let o=n.paint(!1),a=yr(e,xv,t,"trowel",o.texture);await e.compileAsync(a.scene,a.camera),Mr.tile.value=a.paint().texture,o.dispose(),Mr.on.value=1}function Su(e,t,n=0){let o=new Int32Array(t*t),a=o.length,s=0,r=0,i=0;for(;i<a;){for(;r<24;)s|=(e[n++]|0)<<24-r,r+=8;let d=s>>>28,h=i+16<a?i+16:a;for(s<<=4,r-=4;i<h;i++){let m=0,c;for(;r<24;)s|=(e[n++]|0)<<24-r,r+=8;for(;(c=Math.clz32(~s))>=r;)for(m+=r,s=r=0;r<24;)s|=(e[n++]|0)<<24-r,r+=8;for(m+=c,s=s<<c<<1,r-=c+1;r<24;)s|=(e[n++]|0)<<24-r,r+=8;let f=d?m<<d|s>>>32-d:m;s<<=d,r-=d;let l=i%t;o[i]=(f&1?-(f+1>>1):f>>1)+(i<t?l?o[i-1]:0:l?o[i-1]+o[i-t]-o[i-t-1]:o[i-t])}}return o}function _u(e){let t=new DataView(e).getUint32(0,!0),n=JSON.parse(new TextDecoder().decode(new Uint8Array(e,4,t)).trimEnd()),o=new Uint8Array(e,4+t),a=Su(o,n.island.N),s=Su(o,n.ground.N,n.island.bytes),r=({N:i,x0:d,z0:h,cw:m,ch:c},f)=>{let l=new Float32Array(a.length);for(let u=0;u<l.length;u++)l[u]=(a[u]+(f?f[u]:0))/n.scale;return{N:i,x0:d,z0:h,cw:m,ch:c,h:l}};return{island:r(n.island),ground:r(n.ground,s),profile:n.profile}}function Eu(e){let t=e?.polygon;if(!Array.isArray(t)||t.length<3||t.length>32||!t.every(n=>Array.isArray(n)&&n.length===2&&n.every(Number.isFinite))||!Array.isArray(e.center)||e.center.length!==2||!e.center.every(Number.isFinite))throw new Error("Invalid boat waterline");if(!gv(e.center,t)||t.some(n=>Math.hypot(n[0]-e.center[0],n[1]-e.center[1])>2))throw new Error("Boat waterline exceeds shader bounds or has invalid winding");return e}function gv(e,t){return t.every((n,o)=>{let a=t[(o+1)%t.length];return(a[0]-n[0])*(e[1]-n[1])-(a[1]-n[1])*(e[0]-n[0])>=-1e-7})}var Mu=`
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
`;var zu=e=>e.extensions.has("WEBGL_compressed_texture_etc")&&!e.extensions.has("EXT_texture_compression_bptc");function ku(e){let t=new Uint8Array(e),n=new DataView(e),o=L=>n.getUint32(L,!0),a=o(48),s=o(64);if(o(12)||o(44)!==1||t[a+12]!==163||n.getUint16(a+10,!0)!==40||o(32)>1||o(36)!==1)throw new Error("not an opaque ETC1S picture");let r=o(20),i=o(24),d=o(40),h=0,m=0,c=0,f=0,l=(L,F)=>{h=L,m=L+F,c=f=0},u=L=>{for(;f<L;)c|=(h<m?t[h++]:0)<<f,f+=8;let F=c&(1<<L)-1;return c>>>=L,f-=L,F},w=L=>{for(;f<16;)c|=(h<m?t[h++]:0)<<f,f+=8;let F=L.of[c&L.mask],O=F>>>16;return c>>>=O,f-=O,F&65535},v=L=>{let F=0,O=0,H;do H=u(L+1),F|=(H&(1<<L)-1)<<O,O+=L;while(H>>L);return F},_=L=>{let F=Math.max(1,...L),O=new Uint32Array(1<<F),H=new Uint32Array(18),C=new Uint32Array(18);for(let q of L)q&&H[q]++;for(let q=1;q<17;q++)C[q+1]=C[q]+H[q]<<1;return L.forEach((q,A)=>{if(!q)return;let B=C[q]++,G=0;for(let P=0;P<q;P++)G=G<<1|B&1,B>>=1;for(;G<O.length;G+=1<<q)O[G]=q<<16|A}),{of:O,mask:O.length-1}},g=()=>{let L=u(14);if(!L)return null;let F=new Array(21).fill(0),O=[17,18,19,20,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15,16],H=u(5);for(let A=0;A<H;A++)F[O[A]]=u(3);let C=_(F),q=new Array(L).fill(0);for(let A=0;A<L;){let B=w(C);if(B<17)q[A++]=B;else if(B===17)A+=u(3)+3;else if(B===18)A+=u(7)+11;else{let G=B===19?u(2)+3:u(7)+7,P=q[A-1];for(;G-- >0;)q[A++]=P}}return _(q)},x=n.getUint16(s,!0),y=n.getUint16(s+2,!0),b=[o(s+4),o(s+8),o(s+12)],S=s+20+20*d,k=new Uint32Array(x),z=new Uint32Array(y);l(S,b[0]);{let L=[g(),g(),g()],F=g(),O=u(1),H=[16,16,16],C=0;for(let q=0;q<x;q++){C=C+w(F)&7;for(let A=0;A<(O?1:3);A++)H[A]=H[A]+w(L[H[A]<=9?0:H[A]<=21?1:2])&31;O&&(H[1]=H[2]=H[0]),k[q]=(H[0]<<3|H[1]<<11|H[2]<<19|(C<<5|C<<2|3)<<24)>>>0}}l(S+b[0],b[1]);{if(u(2))throw new Error("a shared palette");let L=u(1),F=L?null:g(),O=[0,0,0,0],H=[3,2,0,1];for(let C=0;C<y;C++){let q=0;for(let A=0;A<4;A++){let B=O[A]=L||!C?u(8):w(F)^O[A];for(let G=0;G<4;G++){let P=H[B>>2*G&3],V=4*G+A,U=V&7,Q=V>>3;q|=(P&1)<<8*(3-Q)+U|P>>1<<8*(1-Q)+U}}z[C]=q>>>0}}l(S+b[0]+b[1],b[2]);let p=g(),E=g(),M=g(),T=g(),R=u(13),D=[];for(let L=0;L<d;L++){let F=Math.max(1,r>>L),O=Math.max(1,i>>L),H=F+3>>2,C=O+3>>2,q=new Uint32Array(2*H*C),A=new Uint32Array(R),B=s+20+20*L,G=R>>1,P=0,V=0,U=0,Q=0,ae=0,oe=new Uint16Array(H),ee=new Uint8Array(H+1);l(o(80+24*L)+o(B+4),o(B+8));for(let se=0,ne=0;se<C;se++){let re=0;for(let ve=0;ve<H;ve++){ve&1||(se&1?V=ee[ve]:(Q?(Q--,V=U):(V=w(p),V===256?(Q=v(4)+2,V=U):U=V),ee[ve]=V>>4));let Z=V&3,J=oe[ve];V>>=2,Z===1?ae=J:Z===2?ae=re:Z===3&&(ae+=w(E),ae>=x&&(ae-=x)),re=J,oe[ve]=ae;let $;if(P)P--,$=y;else if($=w(M),$===y+R){let N=w(T);P=(N===63?v(7):N)+2,$=y}if($>=y){let N=$-y;$=A[N],N&&(A[N]=A[N>>1],A[N>>1]=$)}else A[G++]=$,G===R&&(G=R>>1);q[ne++]=k[ae],q[ne++]=z[$]}}D.push({data:new Uint8Array(q.buffer),width:F,height:O})}return{width:r,height:i,levels:D,srgb:t[a+13]===1&&t[a+14]===2}}var $s=class{#e=null;#t="";#o=[];#n=typeof Worker>"u";#a(t){return this.#n?new Promise(n=>n(ku(t))):(this.#e||(this.#t=URL.createObjectURL(new Blob([`const etcOf=${ku.toString()};onmessage=({data})=>{try{const p=etcOf(data);postMessage(p,p.levels.map((l)=>l.data.buffer))}catch(e){postMessage({wrong:e.message})}}`],{type:"text/javascript"})),this.#e=new Worker(this.#t),this.#e.onmessage=({data:n})=>{let[o,a]=this.#o.shift();n.wrong?a(new Error(n.wrong)):o(n)},this.#e.onerror=n=>{for(let[,o]of this.#o.splice(0))o(new Error(n.message||"the pictures' worker stopped"))}),new Promise((n,o)=>{this.#o.push([n,o]),this.#e.postMessage(t,[t])}))}async _createTexture(t){let{width:n,height:o,levels:a,srgb:s}=await this.#a(t),r=new tf(a,n,o,q0,Bo);return r.minFilter=a.length>1?Ea:Vt,r.magFilter=Vt,r.generateMipmaps=!1,r.needsUpdate=!0,r.colorSpace=s?xo:G0,r}load(t,n,o,a){fetch(t).then(s=>{if(!s.ok)throw new Error(t+" "+s.status);return s.arrayBuffer()}).then(s=>this._createTexture(s)).then(s=>n?.(s)).catch(s=>a?.(s))}dispose(){this.#e?.terminate(),this.#t&&URL.revokeObjectURL(this.#t),this.#e=null,this.#t="";for(let[,t]of this.#o.splice(0))t(new Error("let go"))}};var Ln=.02,qa=9.8,Tu=new K(.84,.24,.485).normalize(),yv=`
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
  }`,wv=`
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
  }`,Lu=`
  float h3(vec3 p) { p = fract(p * .1031); p += dot(p, p.zyx + 31.32); return fract((p.x + p.y) * p.z); }
  float vn3(vec3 p) { vec3 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f);
    return mix(mix(mix(h3(i), h3(i + vec3(1, 0, 0)), f.x), mix(h3(i + vec3(0, 1, 0)), h3(i + vec3(1, 1, 0)), f.x), f.y),
               mix(mix(h3(i + vec3(0, 0, 1)), h3(i + vec3(1, 0, 1)), f.x), mix(h3(i + vec3(0, 1, 1)), h3(i + vec3(1, 1, 1)), f.x), f.y), f.z); }
  float fbm3(vec3 p) { return .55 * vn3(p) + .30 * vn3(p * 2.03 + 7.1) + .15 * vn3(p * 4.11 + 3.3); }`,Ru=11,bv=`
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
    float a = (id + .85 * h1(id)) * 6.2831853 / ${Ru.toFixed(1)}, big = h1(id + 20.), V = sqrt(19.6 * uH * mix(.22, 1.15, big * big)), lean = mix(.20, .52, h1(id + 40.)), T = .05 + .07 * h1(id + 60.), late = (1. - v) * min(uS, T), s = uS - late, k = 1. - .72 * late / T;
    vO = vec3(cos(a), 0., sin(a)); float out_ = lean * (.35 + 1.15 * v * v); vec3 go = (vO * out_ + vec3(-vO.z, 0., vO.x) * (h1(id + 80.) - .5) * .5 * v + vec3(0., 1., 0.)) * V * k; p = vO * uR1 * .8 + go * s - vec3(0., 4.9 * s * s, 0.);
    vec4 w = modelViewMatrix * vec4(p, 1.); vec3 run = mat3(modelViewMatrix) * (go - vec3(0., 9.8 * s, 0.) + vO * .001); vec2 n = normalize(vec2(run.y, -run.x) + 1e-5);
    float wide = (.016 + .020 * big) * mix(1., .16, pow(v, .55)) * (1. - .5 * smoothstep(.08, .40, uS)) * (1. + 1.3 * smoothstep(.84, .93, v)) * (1. - smoothstep(.93, 1., v)) * smoothstep(0., .03, uS), least = .8 * uPx * -w.z; vPix = min(1., wide / least); w.xy += n * position.x * max(wide, least);
    vC = vec4(position.x, v, id, p.y); gl_Position = projectionMatrix * w;
  }`,Sv=`
  uniform float uS, uSeed; uniform vec3 uSun;
  varying vec4 vC; varying vec3 vO; varying float vPix;
  ${Lu}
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
  }`;function _v(){let e=[],t=[],n=(a,s,r)=>{let i=e.length/3;for(let d=0;d<=s;d++)for(let h=0;h<=a;h++)e.push(h/a*2-1,d/s,r);for(let d=0;d<s;d++)for(let h=0;h<a;h++){let m=i+d*(a+1)+h;t.push(m,m+1,m+a+1,m+1,m+a+2,m+a+1)}};n(40,2,-1);for(let a=0;a<Ru;a++)n(2,14,a);let o=new Ue;return o.setAttribute("position",new mt(e,3)),o.setIndex(t),o}var Ev=`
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
  }`,Mv=`
  varying vec2 vQ; varying float vA;
  void main() {
    float d = length(vec2(vQ.x, vQ.y * .9));
    float a = (1. - smoothstep(.55, 1., d)) * vA * .9;
    if (a < .03) discard;
    gl_FragColor = vec4(mix(vec3(.20,.38,.48), vec3(.92,.84,.66), step(-.05, vQ.y + .5 * vQ.x)), a);
    #include <colorspace_fragment>
  }`,kv=`
  uniform float uAge, uOpacity, uDay; varying vec2 vUv;
  void main() { float d = length(vUv - .5) * 2.; float a = (1. - smoothstep(.2, 1., d)) * uOpacity * uDay * (1. - uAge) * min(1., uAge * 8.);
    if (a < .01) discard; gl_FragColor = vec4(.93, .95, .97, a);
    #include <colorspace_fragment>
  }`,zv=`
  varying vec3 vW; varying vec2 vQ;
  void main() { vQ = position.xz * 2.; vec4 w = modelMatrix * vec4(position, 1.); vW = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }`,Tv=`
  uniform float uAge, uSeed, uOpacity; uniform vec3 uC;
  varying vec3 vW; varying vec2 vQ;
  ${Lu}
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
  }`;function Au({scene:e,camera:t,rand:n=Math.random}){let o=($,N)=>$+(N-$)*n(),a=0,s=[0,1,2].map(()=>{let $={uPhase:{value:0},uAmp:{value:.05},uFlex:{value:0},uSun:{value:Tu},uSea:{value:Ln},uWet:{value:1}},N=new Ae(new Ue,new tt({uniforms:$,vertexShader:yv,fragmentShader:wv,side:Je,fog:!1}));return N.visible=!1,N.frustumCulled=!1,e.add(N),{mesh:N,u:$,leap:null}}),r=s[0].mesh,i=!1;function d($){for(let N of s)N.mesh.geometry=$;i=!0}let h=_v(),m={value:.001},c=Array.from({length:6},()=>{let $={uS:{value:0},uR0:{value:.1},uR1:{value:.3},uH:{value:.3},uSeed:{value:0},uSun:{value:Tu},uPx:m},N=new Ae(h,new tt({uniforms:$,vertexShader:bv,fragmentShader:Sv,transparent:!0,depthWrite:!1,side:Je,fog:!1}));return N.visible=!1,N.frustumCulled=!1,e.add(N),{mesh:N,u:$,t0:-1e9,life:1}}),f=new ys(.5,40).rotateX(-Math.PI/2),l=Array.from({length:6},()=>{let $={uAge:{value:0},uSeed:{value:0},uOpacity:{value:1},uC:{value:new K}},N=new Ae(f,new tt({uniforms:$,vertexShader:zv,fragmentShader:Tv,transparent:!0,depthWrite:!1,fog:!1}));return N.visible=!1,N.frustumCulled=!1,N.renderOrder=-1,e.add(N),{mesh:N,u:$,t0:-1e9,life:1,r:.5}}),u=new to(1,1),w={value:1},v=Array.from({length:8},()=>{let $={uAge:{value:0},uOpacity:{value:.2},uDay:w},N=new Ae(u,new tt({uniforms:$,vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }",fragmentShader:kv,transparent:!0,depthWrite:!1,fog:!1}));return N.visible=!1,N.frustumCulled=!1,e.add(N),{mesh:N,u:$,t0:-1e9,life:1.3,p:new K,size:.4}}),_=160,g=new Ue,x=new Float32Array(_*12),y=[];for(let $=0;$<_;$++){x.set([-1,-1,0,1,-1,0,1,1,0,-1,1,0],$*12);let N=$*4;y.push(N,N+1,N+2,N,N+2,N+3)}g.setAttribute("position",new we(x,3)),g.setIndex(y),g.userData.dynamic=!0;let b=new we(new Float32Array(_*12),3),S=new we(new Float32Array(_*12),3),k=new we(new Float32Array(_*4).fill(-1e9),1),z=new we(new Float32Array(_*4),1);g.setAttribute("aP0",b),g.setAttribute("aV0",S),g.setAttribute("aT0",k),g.setAttribute("aSize",z);let p={uT:{value:0},uPx:m,uSea:{value:Ln}},E=new Ae(g,new tt({uniforms:p,vertexShader:Ev,fragmentShader:Mv,transparent:!0,depthWrite:!1,side:Je,fog:!1}));E.frustumCulled=!1,E.visible=!1,e.add(E);let M=0,T=-1;function R($,N,Y,ce=a){let me=M;M=(M+1)%_;for(let fe=me*4;fe<me*4+4;fe++)b.setXYZ(fe,$.x,$.y,$.z),S.setXYZ(fe,N.x,N.y,N.z),k.setX(fe,ce),z.setX(fe,Y);b.needsUpdate=S.needsUpdate=k.needsUpdate=z.needsUpdate=!0,T=Math.max(T,ce+1.7)}let D=null,L=0,F=[-1e9,-1e9,-1e9,-1e9];function O($){D=$}let H=$=>$.reduce((N,Y)=>a-Y.t0>Y.life?Y:a-N.t0>a-Y.t0?N:Y,$[0]),C=new K,q=new K;function A($,N,Y,ce,me=0){let fe=Y?1+.6*me:.45,X=Y?.8:.5,te=H(c);te.t0=a,te.life=X,te.mesh.position.set($,Ln-.01,N),te.mesh.visible=!0,te.u.uR0.value=Y?.08:.04,te.u.uR1.value=Y?.15*fe:.08,te.u.uH.value=Y?o(.29,.38)*fe:o(.17,.24),te.u.uSeed.value=n();let ie=H(l);ie.t0=a+(Y?.13:.07),ie.life=Y?3.2:2,ie.r=Y?.55*fe:.3,ie.mesh.position.set($,Ln+.004,N),ie.u.uSeed.value=n(),ie.u.uC.value.set($,Ln,N);let _e=Math.round(Y?o(22,34)*Math.min(fe,1.4):o(8,12)),xe=te.u.uR1.value;for(let Ee=0;Ee<_e;Ee++){let Se=o(0,Math.PI*2),Te=o(55,80)*Math.PI/180,be=Y?o(1.5,3):o(1.1,2.2);C.set($+Math.cos(Se)*xe*.8,Ln+o(.02,.12),N+Math.sin(Se)*xe*.8),q.set(Math.cos(Se)*Math.cos(Te)*be+ce.x*.15,Math.sin(Te)*be,Math.sin(Se)*Math.cos(Te)*be+ce.z*.15),R(C,q,o(.015,.03),a+(Y?.06:0)+o(0,.05))}if(Y){let Ee=H(v);Ee.t0=a,Ee.life=o(.7,1),Ee.size=o(.35,.5)*fe,Ee.p.set($,Ln+o(.1,.2),N),Ee.u.uOpacity.value=o(.03,.05)}if(D){let Ee=L;L=(L+1)%4,D[Ee].set($,N,0,Y?1:.6),F[Ee]=a}}let B=new xt,G=new xt,P=new Le,V=new K(0,1,0),U=new K(0,0,1),Q=new K,ae=new K,oe=new K;function ee($,N,Y=o(0,Math.PI*2)){let ce=i&&s.find(De=>!De.leap);if(!ce)return!1;let me=o(.5,.66),fe=o(.4,.75),X=.55*me,te=fe+X,ie=Math.sqrt(2*te/qa),_e=2*ie,xe=qa*ie,Ee=o(1.7,2.6),Se=Ee/_e,Te=(xe-Math.sqrt(xe*xe-2*qa*X))/qa,be=n()<.55?o(.6,1):o(0,.3);return ce.leap={t0:a,L:me,dur:_e,vy:xe,vh:Se,dir:new K(Math.cos(Y),0,Math.sin(Y)),x0:$,z0:N,depth:X,tOut:Te,tIn:_e-Te,roll:(n()<.5?-1:1)*(.15+.75*be),slap:be,kick:n()<.5?-1:1,phase:o(0,6.28),crossed:0},ce.mesh.scale.setScalar(me),ce.mesh.visible=!0,!0}let se=[];function ne($){if(!i)return!1;let N=a,Y=o(0,Math.PI*2),ce=null;for(let me of $){let fe=me===ce;ce=me,fe||(Y=o(0,Math.PI*2)),se.push({at:N,x:me.x+(fe?o(-1.6,1.6):0),z:me.z+(fe?o(-1.6,1.6):0),a:Y+o(-.5,.5)}),N+=fe?o(.25,1.1):o(.4,2.2)}return!0}function re($,N,Y){return Y.set($.x0+$.dir.x*$.vh*N,Ln-$.depth+$.vy*N-.5*qa*N*N,$.z0+$.dir.z*$.vh*N)}function ve($,N){let Y=$.leap,ce=a-Y.t0,me=$.u;if(ce>Y.dur+.25){$.leap=null,$.mesh.visible=!1;return}re(Y,ce,$.mesh.position);let fe=Math.max(0,ce-.05);ae.set(Y.dir.x*Y.vh,Y.vy-qa*fe,Y.dir.z*Y.vh),P.lookAt(ae,Q,V),B.setFromRotationMatrix(P);let X=Math.min(1,Math.max(0,(ce-Y.tOut)/Math.max(Y.tIn-Y.tOut,.01)));B.multiply(G.setFromAxisAngle(U,Y.roll*(X*X*(3-2*X)))),$.mesh.quaternion.copy(B);let te=ce-Y.tOut,ie=ce<Y.tOut?1:Math.exp(-Math.max(0,te)/.12);Y.phase+=N*(ce<Y.tOut?8:5)*6.2832,me.uPhase.value=Y.phase,me.uAmp.value=.1*ie+.012,me.uFlex.value=Y.kick*.5*(.15*Z(.55,.95,X)-.1*Math.exp(-Math.max(0,te)/.1)*(ce>Y.tOut?1:0)),te>0&&te<.22&&n()<Math.min(1,N*50)&&($.mesh.localToWorld(oe.set(0,0,-.42)),R(oe,ae.clone().multiplyScalar(.5).add(q.set(o(-.4,.4),o(-.2,.5),o(-.4,.4))),o(.025,.045))),Y.crossed===0&&ce>=Y.tOut&&(Y.crossed=1,re(Y,Y.tOut,C),A(C.x,C.z,!1,ae)),Y.crossed===1&&ce>=Y.tIn&&(Y.crossed=2,re(Y,Y.tIn,C),A(C.x,C.z,!0,ae,Y.slap))}function Z($,N,Y){let ce=Math.min(1,Math.max(0,(Y-$)/(N-$)));return ce*ce*(3-2*ce)}function J($){a+=$;for(let N=se.length-1;N>=0;N--)if(a>=se[N].at){let Y=se.splice(N,1)[0];ee(Y.x,Y.z,Y.a)}for(let N of s)N.leap&&ve(N,$);for(let N of c){let Y=(a-N.t0)/N.life;N.mesh.visible=Y>=0&&Y<=1,N.mesh.visible&&(N.u.uS.value=a-N.t0)}for(let N of l){let Y=(a-N.t0)/N.life;N.mesh.visible=Y>=0&&Y<=1,N.mesh.visible&&(N.u.uAge.value=Y,N.mesh.scale.setScalar(2*N.r*(.45+.55*(1-Math.pow(1-Math.min(1,Y*3),2)))))}for(let N of v){let Y=(a-N.t0)/N.life;N.mesh.visible=Y>=0&&Y<=1,N.mesh.visible&&(N.u.uAge.value=Y,N.mesh.position.copy(N.p).y+=.12*Y*N.life,N.mesh.quaternion.copy(t.quaternion),N.mesh.scale.setScalar(N.size*(.7+.6*Y)))}if(E.visible=a<T,p.uT.value=a,E.visible&&(m.value=2*Math.tan(t.fov*Math.PI/360)/(globalThis.innerHeight||720)),D)for(let N=0;N<4;N++){let Y=a-F[N];Y>4.5?D[N].w=0:D[N].z=Y}}return{fish:r,fishes:s.map($=>$.mesh),setBody:d,setRipples:O,setDay($){w.value=$},start:ee,school:ne,update:J,splash:A,parts:{crowns:c,foams:l,mists:v,drops:E},get active(){return se.length>0||s.some($=>$.leap)},get ready(){return i}}}var{sin:kr,cos:Tr,PI:zr,min:Jn,max:ea,hypot:Lv,abs:Bu}=Math,Al=2*zr,Rv=(e,t,n)=>e+(t-e)*n,Av=.4,Dv=.02,Hv=1.15,Bv=new Le;var nn=7,Du=[.9,1.02,1.08,1.04,.92,.66],Wv=.088,Hu={full:[0,3,1,4,0,2,5,nn,nn],light:[0,3,1,4,2,nn,nn]},Nv=[[0,.045],[.25,.25],[.5,.435],[.75,.58],[.91,.64],[.985,.61],[.99,.52],[.955,.4],[.915,.27],[.87,.135],[.815,.02],[.755,-.045],[.5,-.05],[.25,-.035],[0,-.03]],Pv=[[0,.02],[.25,.065],[.5,.065],[.67,.02],[.755,-.09],[.768,-.23],[.725,-.375],[.635,-.5],[.505,-.59],[.355,-.62],[.215,-.575],[.105,-.45],[.045,-.29],[0,-.11]],Ov=(e,t)=>{let n=e.length-1,o=Jn(n-1e-6,ea(0,t*n)),a=Math.floor(o),s=o-a,r=i=>e[ea(0,Jn(n,i))];return[0,1].map(i=>{let d=r(a-1)[i],h=r(a)[i],m=r(a+1)[i],c=r(a+2)[i];return .5*(2*h+(m-d)*s+(2*d-5*h+4*m-c)*s*s+(3*h-d-3*m+c)*s*s*s)})};function Cv(e,t,n){let o=Ov(t?Pv:Nv,n),a=(i,d)=>ea(0,1-Bu(n-i)/d),s=ea(0,Jn(1,(o[0]-.35)/.3)),r=1;return e===1&&(r+=t?.13*a(.5,.09):.1*a(.34,.07)-.05*a(.46,.12)),e>=2&&e<=4&&(r+=s*(t?.022*Tr(n*Al*11)+(e===2?0:.1*a(.5,.06)):.016*Tr(n*Al*14)+.055*a(.41,.05)-.045*a(.56,.1))),e===5&&(r-=t?.05:.03*a(.4,.2)),[o[0]*r,o[1]*r]}function Fv(e){let t={pos:[],nor:[],part:[],ink:[],index:[]},n={pos:[],nor:[],part:[],ink:[],index:[]},o=(r,i,d,h,m)=>(r.pos.push(...i),r.nor.push(...d),r.part.push(...h),r.ink.push(...m),r.pos.length/3-1);e.forEach((r,i)=>{let d=i*7%10/10,h=(c,f)=>c.forEach(([l,u,w,v,_],g)=>{let x=c[ea(0,g-1)],y=c[Jn(c.length-1,g+1)],b=-(y[1]-x[1])/(Bu(y[0]-x[0])+1e-6);for(let S=0;S<f;S++){let k=S/f*Al,z=Lv(1,b),p=o(t,[u*Tr(k),v+w*kr(k),l],[Tr(k)/z,kr(k)/z,b/z],[i,0,d,r],_);if(g){let E=p-f,M=p-S+(S+1)%f;t.index.push(E,M-f,p,M-f,M,p)}}}),m=(c,f,l)=>c.forEach((u,w)=>{let v=o(t,[u[0]-f,u[1],u[2]],[0,1,0],[i,0,d,r],l);o(t,[u[0]+f,u[1]+f,u[2]],[0,1,0],[i,0,d,r],l),w&&t.index.push(v-2,v-1,v,v-1,v+1,v)});if(r<6){let c=Wv*Du[r],f=[[.3,.28,.24],[.22,.2,.1],[.05,.036,.03],[.105,.042,.022],[.15,.075,.03],[.15,.165,.26]][r],l=f.map(w=>w*.42),u=Du[r];h([[-.03,3e-4,3e-4,0,l],[-.0285,.0026,.0024,0,l],[-.024,.0033,.003,0,l],[-.0205,.0024,.0024,0,l],[-.016,.0044,.0044,4e-4,f],[-.008,.0054,.0052,6e-4,f],[-.001,.004,.004,0,f],[.004,.0032,.0031,0,l],[.014,.0036,.0034,-4e-4,l],[.026,.0026,.0025,-.0012,l],[.035,4e-4,4e-4,-.002,l]].map(([w,v,_,g,x])=>[w*u,v*u,_*u,g*u,x]),8);for(let w of[-1,1]){m([[w*.0014,.002,-.0275],[w*.007,.006,-.0385],[w*.012,.0085,-.048]].map(v=>v.map(_=>_*u)),42e-5*u,[.1,.075,.055]),m([[w*.0118,.0084,-.0476],[w*.013,.009,-.05]].map(v=>v.map(_=>_*u)),.0011*u,[.16,.1,.05]);for(let v of[-.016,-.009,-.003])m([[w*.003,-.003,v],[w*.009,-.004,v-.003],[w*.012,-.013,v-.001]].map(_=>_.map(g=>g*u)),4e-4*u,[.08,.06,.045])}for(let w of[-1,1])for(let v of[1,0]){let g=[.34,.72,1],x=v?5e-4:-.0085,y=o(t,[w*.0028*u,.0016,x*u],[0,1,0],[i,w*(1+v),0,r],[0,0,0]),b=g.map(S=>Array.from({length:27},(k,z)=>{let[p,E]=Cv(r,v,z/26).map(T=>T*S),M=.055*kr(Jn(1,p)*zr)+(v?0:.01);return o(t,[w*(.0028*u+p*c),.0016+M*c,x*u-E*c],[-w*.16*Tr(Jn(1,p)*zr),1,0],[i,w*(1+v),S,r],[p,E,z/26])}));for(let S=0;S<26;S++){t.index.push(y,b[0][S],b[0][S+1]);for(let k of[0,1])t.index.push(b[k][S],b[k+1][S],b[k][S+1],b[k][S+1],b[k+1][S],b[k+1][S+1])}}}else{let c=[.1,.3,.06],f=[.02,.2,.52],l=[.012,.022,.03],u=[.03,.16,.12],w=[[-.033,4e-4,4e-4,0,u],[-.032,.0048,.0036,0,u],[-.0285,.0062,.0046,0,u],[-.025,.005,.004,0,u],[-.0238,.0022,.0022,0,l],[-.0215,.0046,.0048,2e-4,c],[-.014,.0062,.0068,8e-4,c],[-.007,.0052,.0056,4e-4,c],[-.003,.0034,.0034,0,l]];for(let v=0;v<=18;v++){let _=v/18;w.push([_*.078,Rv(.0032,.0021,_**.6)*(1+.22*ea(0,_-.8)*5),.0024,-.0016*kr(_*zr*.9)-.004*_*_,v%2?f:v%4?[.016,.11,.3]:l])}w.push([.08,3e-4,3e-4,-.004,l]),h(w,8);for(let v of[-1,1]){m([[v*.001,-.004,.078],[v*.0026,-.0042,.0865]],9e-4,l);for(let _ of[0,1])a(i,v,_,.064,_?.0185:.015,[v*.003,.0062,_?-.005:-.015],r,_?-.1:.1)}}});function a(r,i,d,h,m,c,f,l){let w=-1;for(let v=0;v<=12;v++){let _=v/12,g=m*(Jn(1,.22+3.2*_)**.7*(1-ea(0,(_-.72)/.28)**2.2)**.5*(d?1-.25*_:.78+.22*_)),x=-l*h*_,y=[.38,-.62].map(b=>o(n,[c[0]+i*_*h,c[1]+.04*h*kr(_*zr),c[2]+x-b*g],[0,1,0],[r,i*(1+d),_,f],[_*h,b*g,b>0?0:1]));w>=0&&n.index.push(w,w+1,y[0],w+1,y[1],y[0]),w=y[0]}}let s=r=>{let i=new Ue;for(let[d,h,m]of[["position",3,r.pos],["normal",3,r.nor],["part",4,r.part],["ink",3,r.ink]])i.setAttribute(d,new mt(m,h));return i.setIndex(r.index),i.boundingSphere=new go(new K,1e4),i};return{solid:s(t),clear:s(n)}}var Iv=e=>`attribute vec4 part; attribute vec3 ink; uniform vec4 flyAt[${e}], flyHow[${e}]; uniform float flyClock, flyAll; varying vec4 vPart; varying vec3 vInk, vFace, vAt;
vec3 about(vec3 v, vec3 lean, float yaw) { float s = sin(lean.x), c = cos(lean.x); v = vec3(c * v.x - s * v.y, s * v.x + c * v.y, v.z); s = sin(lean.y); c = cos(lean.y); v = vec3(v.x, c * v.y - s * v.z, s * v.y + c * v.z); s = sin(yaw); c = cos(yaw); return vec3(c * v.x + s * v.z, v.y, c * v.z - s * v.x); }
void main() {
  int k = int(part.x + .5); vec4 a = flyAt[k], h = flyHow[k]; h.w *= flyAll; vec3 p = position, n = normal; vPart = part; vInk = ink;
  if (part.y != 0.) {
    float side = sign(part.y), hind = abs(part.y) - 1., up = h.z * (1. - .07 * hind), x = abs(p.x), root = .003, back = 0.;
    if (part.w > 5.5) up = mix(.10, .16 + .34 * sin(flyClock * 47. + part.x * 2. + hind * 1.4), h.z);
    float out_ = x - root, s = sin(back), c = cos(back), y0 = p.y, z = p.z; p.x = c * out_; p.z = z + s * out_; float t = sin(up), u = cos(up); x = p.x; p = vec3(side * (root + x * u - (y0 - .0016) * t), .0016 + x * t + (y0 - .0016) * u, p.z); x = abs(n.x) * sign(n.x * side); n = vec3(side * (x * u - n.y * t), x * t + n.y * u, n.z);
  }
  p = about(p * h.w, h.xyz, a.w) + a.xyz; vFace = about(n, h.xyz, a.w); vAt = p; vec4 e = viewMatrix * vec4(p, 1.); gl_Position = h.w < .01 ? vec4(2., 2., 2., 1.) : projectionMatrix * e;
}`,Wu=`const vec3 SUN = vec3(.840, .242, .485);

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
}`,Gv=`varying vec4 vPart; varying vec3 vInk, vFace, vAt; ${Wu}
${qv}
void main() { vec3 n = normalize(vFace), look = normalize(cameraPosition - vAt), c; vec3 wide = fwidth(vInk); float thin = 0.;
  if (part_wing(vPart.y)) { float back = step(dot(n, look), 0.); c = wingPaint(vPart.w, vInk.xy, vPart.z, vInk.z, abs(vPart.y) - 1., back, max(wide.x, wide.y)); if (back > .5) n = -n; thin = vPart.w < 1.5 ? .85 : .40; }
  else { c = vInk; float nap = pow(1. - max(dot(n, look), 0.), 2.); c += (c * .8 + .012) * nap; if (vPart.w > 6.5) c += vec3(.05, .09, .10) * pow(max(dot(n, normalize(look + SUN)), 0.), 24.) * 4.; }
  gl_FragColor = vec4(c * daylight(n, thin), 1.);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`.replace("part_wing(vPart.y)","abs(vPart.y) > .5"),Uv=`varying vec4 vPart; varying vec3 vInk, vFace, vAt; ${Wu}
void main() { vec3 n = normalize(vFace), look = normalize(cameraPosition - vAt); if (dot(n, look) < 0.) n = -n; float px = max(fwidth(vInk.x), fwidth(vInk.y)), t = vPart.z, x = vInk.x, y = vInk.y, hold = 1. - smoothstep(.0006, .0016, px);
  float lead = 1. - smoothstep(.03, .07, vInk.z), trail = smoothstep(.96, .99, vInk.z), rib = 1. - smoothstep(.00022, .00045 + px, abs(y - .0012 - .10 * x)), rib2 = 1. - smoothstep(.0002, .0004 + px, abs(y + .0022 + .06 * x)), cell = 0.; vec2 g = vec2(x / .0031 + .5 * mod(floor(y / .0023), 2.), y / .0023), f = abs(fract(g) - .5); cell = smoothstep(.40, .47, max(f.x, f.y)) * hold;
  float vein = clamp(max(max(lead, trail * .5), max(max(rib, rib2) * .8, cell * .55)), 0., 1.), mark = step(.80, t) * step(t, .875) * step(vInk.z, .24); vec3 film = mix(vec3(.60, .66, .62), vec3(.78, .60, .28), .35 + .4 * t), c = mix(film, vec3(.045, .036, .028), max(vein, mark)); float shine = pow(max(dot(n, normalize(look + SUN)), 0.), 22.) + .25 * pow(1. - max(dot(n, look), 0.), 3.);
  float a = clamp(.16 + vein * .50 + mark * .7 + shine * .55, 0., .92); gl_FragColor = vec4(c * daylight(n, .8) + shine * vec3(.9, .85, .7), a);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`;function Nu({scene:e,phone:t=!1}){let n=t?Hu.light:Hu.full,o=n.length,a=Array.from({length:o},()=>new et),s=Array.from({length:o},()=>new et),r={value:0},i={value:1},{solid:d,clear:h}=Fv(n),m={flyAt:{value:a},flyHow:{value:s},flyClock:r,flyAll:i},c=(b,S,k)=>{let z=new Ae(b,new tt({uniforms:m,vertexShader:Iv(o),fragmentShader:S,side:Je,fog:!1,...k}));return z.frustumCulled=!1,z.visible=!1,z.matrixAutoUpdate=!1,e.add(z),z},f=c(d,Gv,{}),l=c(h,Uv,{transparent:!0,depthWrite:!1});f.name="insects",l.name="insect_wings",l.renderOrder=3;let u=b=>n.flatMap((S,k)=>(b==="butterfly"?S<6:S===b)?[k]:[]);function w(b,S,k,z,p,E,M,T,R=1){a[b].set(S,k,z,p),s[b].set(E,M,T,R)}let v=new Le,_=new Lt,g=new go,x=b=>(g.radius=Av,g.center.set(b.x,b.y,b.z),_.intersectsSphere(g)?!0:(g.center.y=2*Dv-b.y,_.intersectsSphere(g)));function y(b){let S=!1,k=!1;if(i.value>0){b.updateWorldMatrix(!0,!1);let z=v.copy(b.projectionMatrix).elements;for(let p of[0,5,8,9])z[p]/=Hv;_.setFromProjectionMatrix(v.multiply(Bv.copy(b.matrixWorld).invert()));for(let p=0;p<o&&!(S&&k);p++)s[p].w>0&&!(S&&n[p]<nn)&&x(a[p])&&(S=!0,k||=n[p]===nn)}f.visible=S,l.visible=k}return{mesh:f,wings:l,roll:n,of:u,pose:w,at:a,how:s,clock:r,all:i,held:!1,away:b=>{s[b].w=0},look:y,show(){let b=i.value>0;f.visible=b&&s.some(S=>S.w>0),l.visible=b&&n.some((S,k)=>S===nn&&s[k].w>0)}}}var{sin:jt,cos:an,PI:Hl,min:Vv,max:Cu,abs:Bl,hypot:Pu,sqrt:Fu}=Math,Rn=2*Hl,$v=(e,t,n)=>e+(t-e)*n,js=[36,52],Eo=.02,Wl=[{at:[-14.6,-14.2],r:1.5,pads:7},{at:[23.2,20.6],r:1.3,pads:5}],jv=[[10.75,15.08,2.5],[-8.9,-18.1,2.4]],Kv=(e,t)=>{let n=e-at.centre[0],o=t-at.centre[1];return Bl(n*at.axis[0]+o*at.axis[1])<5.5&&Bl(o*at.axis[0]-n*at.axis[1])<2.4},Ou=[-.72,-.17];function Iu(e){let t=5190,n=()=>(t=Math.imul(t,1664525)+1013904223>>>0)/4294967296,o=[];for(let a of Wl){let s=[];for(let r=0;r<9e3&&s.length<a.pads;r++){let i=n()*Rn,d=a.r*Fu(n()),h=a.at[0]+an(i)*d*1.25,m=a.at[1]+jt(i)*d,c=n()*Rn,f=n(),l=e(h,m);if(l==null||l<Ou[0]||l>Ou[1]||jv.some(([w,v,_])=>Pu(h-w,m-v)<_)||Kv(h,m))continue;let u=.085+.085*f**1.3;s.some(w=>Pu(w[0]-h,w[2]-m)<.98*(w[3]+u))||s.push([h,l,m,u,c,f])}o.push(...s)}return{pads:o}}function qu(e,{level:t,time:n},o=!1){let a=Iu(e).pads,s=[],r=[],i=[],d=[],h=o?16:22,m=(w,v,_)=>(s.push(...w),r.push(v[0],v[1]),i.push(..._),s.length/3-1);for(let[w,,v,_,g,x]of a){let y=x>.82?.02:.004,b=[0,.5,.86,1],S=s.length/3;b.forEach((k,z)=>{for(let p=0;p<=h;p++){let E=g+.2+(Rn-.4)*p/h,M=1+.03*jt(E*5+x*30)+.02*jt(E*9),T=_*k*(z?M:0),R=z?1:0;m([w+an(E)*T*R,Eo+.007+y*k**4*(1+.5*jt(E*3+x*9))+.0025*k*k*jt(E*4+x*20),v+jt(E)*T*R],[w,v],[x*.9,(E-g)/Rn,k])}});{let k=s.length/3,z=Cu(4,Math.round(Rn*_/.23));for(let p=0;p<=h;p++)for(let E of[0,1]){let M=g+Rn*p/h,T=_*1.03+.075*E;m([w+an(M)*T,Eo+.012,v+jt(M)*T],[w,v],[4+x*.9,p/h*z,E])}for(let p=0;p<h;p++){let E=k+p*2;d.push(E,E+2,E+1,E+1,E+2,E+3)}}for(let k=0;k<b.length-1;k++)for(let z=0;z<h;z++){let p=S+k*(h+1)+z;k&&d.push(p,p+1,p+h+1),d.push(p+1,p+h+2,p+h+1)}}let c=a.filter((w,v)=>v%4===1&&w[5]<.8);c.forEach(([w,,v,_,g,x],y)=>{let b=g+3,S=w+an(b)*_*1.05,k=v+jt(b)*_*1.05,z=.07+.02*(x*7.3%1),p=y%4===3?.55:1;if([[5,1,.16,.024,1],[7,.94,.42,.021,2],[6,.74,.78,.017,2],[5,.5,1.12,.012,2]].forEach(([M,T,R,D,L],F)=>{for(let O=0;O<M;O++){let H=g+(O+F*.37)/M*Rn,C=z*T,q=$v(1.35,R,p),A=an(H),B=jt(H),G=s.length/3;for(let P=0;P<=3;P++)for(let V=-1;V<=1;V++){let U=P/3,Q=D/.024*.3*z*jt(Hl*Vv(1,.12+U*.8))**.8*(P===3?.1:1)*V,ae=C*jt(q)*U+C*.22*U*U-C*.16*(1-Bl(V))*jt(Hl*U);m([S+A*(C*an(q)*U+.006)-B*Q,Eo+.012+.004*F+ae,k+B*(C*an(q)*U+.006)+A*Q],[w,v],[L+x*.9,V,U])}for(let P=0;P<3;P++)for(let V=0;V<2;V++){let U=G+P*3+V;d.push(U,U+1,U+3,U+1,U+4,U+3)}}}),p===1)for(let M=0;M<14;M++){let T=M*2.4,R=.004+.016*Fu(M/14),D=an(T),L=jt(T),F=Eo+.03+.014*(1-M/20),O=s.length/3;m([S+D*R*.5-L*.002,Eo+.018,k+L*R*.5+D*.002],[w,v],[3,0,0]),m([S+D*R*.5+L*.002,Eo+.018,k+L*R*.5-D*.002],[w,v],[3,0,0]),m([S+D*R*1.3,F,k+L*R*1.3],[w,v],[3,0,1]),d.push(O,O+1,O+2)}});let f=new Ue;f.setAttribute("position",new mt(s,3)),f.setAttribute("floats",new mt(r,2)),f.setAttribute("made",new mt(i,3)),f.setIndex(d),f.computeVertexNormals();{let w=f.attributes.normal;for(let v=0;v<w.count;v++)w.getY(v)<0&&w.setXYZ(v,-w.getX(v),-w.getY(v),-w.getZ(v))}let l=new co({side:Je});l.name="water_lilies",l.customProgramCacheKey=()=>"water-lilies",l.onBeforeCompile=w=>{Object.assign(w.uniforms,{lilyLevel:t,lilyTime:n}),w.vertexShader=`attribute vec2 floats; attribute vec3 made; uniform float lilyLevel, lilyTime; varying vec3 vLily;
`+w.vertexShader.replace("#include <begin_vertex>",`vec3 transformed = position; vLily = made;
      { vec2 arm = position.xz - floats; float a = lilyTime * .62 + floats.x * 1.9 + floats.y * 1.3; transformed.y += lilyLevel - ${Eo.toFixed(3)} + .0016 * sin(a * 1.7) + dot(arm, vec2(sin(a), cos(a * .83))) * .018; transformed.xz += .012 * vec2(sin(a * .57), cos(a * .43)); transformed = mix(transformed, vec3(floats.x, ${(Eo-.05).toFixed(3)}, floats.y), smoothstep(${js[0].toFixed(1)}, ${js[1].toFixed(1)}, distance(cameraPosition.xz, floats))); }`),w.fragmentShader=`varying vec3 vLily;
`+w.fragmentShader.replace("#include <color_fragment>",Xv)};let u=new Ae(f,l);return u.name="water_lilies",u.userData.pads=a.length,u.userData.flowers=c.length,f.computeBoundingSphere(),u}var Dl={toward:[-.866,-.5],run:1.02};function Gu(e,{level:t},n=!1){let o=n?9:14,a=[],s=[],r=[];for(let[m,,c,f,l]of Iu(e).pads){let u=Cu(.03,Eo-e(m,c)),w=u*Dl.run;for(let[v,_,g,x,y,b]of[[-.012,-.008,1.02,1.2,0,.34],[Dl.toward[0]*w,Dl.toward[1]*w,.84,1.1+.35*u,u/1.33,.52*Math.exp(-u*.9)]]){let S=a.length/3,k=m+v,z=c+_,p=(E,M,T)=>{a.push(k+an(M)*f*E,Eo+.0035,z+jt(M)*f*E),s.push(y,T)};p(0,0,b);for(let[E,M]of[[g*.82,b],[g*x,0]])for(let T=0;T<o;T++)p(E,l+T/o*Rn,M);for(let E=0;E<o;E++){let M=S+1+E,T=S+1+(E+1)%o;r.push(S,T,M,M,T,M+o,T,T+o,M+o)}}}let i=new Ue;i.setAttribute("position",new mt(a,3)),i.setAttribute("shade",new mt(s,2)),i.setIndex(r),i.computeBoundingSphere();let d=new tt({uniforms:{lilyLevel:t},transparent:!0,depthWrite:!1,fog:!1,side:Je,vertexShader:`attribute vec2 shade; uniform float lilyLevel; varying float vShade; void main() { vec3 p = position; p.y += lilyLevel - ${Eo.toFixed(3)}; float far = distance(cameraPosition.xz, p.xz); vShade = shade.y * (1. - smoothstep(${(js[0]*.7).toFixed(1)}, ${js[0].toFixed(1)}, far)); p.xz += (cameraPosition.xz - p.xz) * shade.x / (shade.x + max(.05, cameraPosition.y - p.y)); gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.); }`,fragmentShader:`varying float vShade; void main() { gl_FragColor = vec4(.010, .034, .040, vShade);
      #include <colorspace_fragment>
    }`}),h=new Ae(i,d);return h.name="lily_shade",h.renderOrder=2,h}var Xv=`
{ float kind = floor(vLily.x + .0001), id = (vLily.x - kind) / .9; vec3 c;
  if (kind < .5) { float k = vLily.z, a = vLily.y * 6.28318, foot = fwidth(vLily.z), near = 1. - smoothstep(.05, .20, foot); float vein = abs(fract(vLily.y * 17. + .5) - .5) * 2.; vein = smoothstep(.16 + .10 * k, .02, vein) * smoothstep(.05, .3, k); float web = smoothstep(.30, .0, abs(fract(k * 7. + .25 * sin(a * 17.)) - .5)) * .3 * smoothstep(.2, .6, k);
    c = mix(vec3(.062, .170, .040), vec3(.185, .330, .070), fract(id * 7.31)); c = mix(c, vec3(.340, .390, .090), .55 * step(.86, fract(id * 13.7))); c *= .84 + .22 * k + .10 * sin(a * 3. + id * 20.); c = mix(c, c * 1.55 + .015, vein * .62 * near + web * near * .4); c = mix(c, vec3(.300, .110, .045), .70 * smoothstep(.90, 1., k + .03 * sin(a * 6. + id * 40.))); c = mix(c, vec3(.330, .245, .070), .6 * smoothstep(.55, .9, sin(a * 2. + id * 31.) * sin(k * 5. + id * 17.)));
    if (!gl_FrontFacing) c = mix(c, vec3(.260, .090, .060), .0); }
  else if (kind < 1.5) { c = mix(vec3(.360, .420, .190), vec3(.880, .760, .700), smoothstep(.05, .7, vLily.z)); }
  else if (kind < 2.5) { c = mix(vec3(.860, .610, .520), vec3(.960, .930, .850), smoothstep(.0, .55, vLily.z)); c *= .93 + .07 * sin(vLily.y * 14.) * (1. - smoothstep(.1, .4, fwidth(vLily.y))); c *= mix(.72, 1.06, smoothstep(.0, .5, vLily.z)); }
  else if (kind > 3.5) { float cell = floor(vLily.y), a = fract(sin(cell * 12.9 + id * 78.2) * 43758.5), b = fract(sin(cell * 39.3 + id * 11.1) * 24634.6), x = (fract(vLily.y) - .5) / mix(.22, .42, b); if (a > .36 || abs(x) > 1. || abs(vLily.z - .45 - .3 * (b - .5) + .15 * x * x) > .5 * max(.30, .8 * fwidth(vLily.z)) * (1. - x * x) || fwidth(vLily.z) > .55) discard; c = vec3(.300, .420, .440); }
  else c = mix(vec3(.760, .370, .030), vec3(.980, .720, .110), vLily.z);
  diffuseColor.rgb = c; }
`;var Lr=.02,Ga={c:new K(31.3,11.5,-3.2),r:3.4,y0:8.5,y1:14.5};function Uu(e){let t=e>>>0;return()=>{t=t+1831565813>>>0;let n=t;return n=Math.imul(n^n>>>15,n|1),n^=n+Math.imul(n^n>>>7,n|61),((n^n>>>14)>>>0)/4294967296}}var An=(e,t,n)=>{let o=Math.min(1,Math.max(0,(n-e)/(t-e)));return o*o*(3-2*o)};function Yv(e,t={},{side:n=Je,blending:o=H0}={}){return new tt({uniforms:{uColor:{value:new $t},uColor2:{value:new $t},uAlpha:{value:1},uT:{value:0},...t},vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`uniform vec3 uColor, uColor2; uniform float uAlpha, uT; varying vec2 vUv;
      void main(){ vec2 p = vUv; float aa = fwidth(p.x) + fwidth(p.y); vec4 o = vec4(0.); ${e}
        o.a *= uAlpha; if (o.a < 0.02) discard; gl_FragColor = o;
        #include <colorspace_fragment>
      }`,transparent:!0,depthWrite:!1,side:n,blending:o,fog:!1})}function Vu({scene:e,camera:t,groundY:n,still:o=!1,lightTier:a=!1,wind:s=null,seed:r=Math.random()*1e9|0}){let i=Uu(r),d=(W,I)=>W+(I-W)*i(),h=0,m=new K,c=new K;function f(W,I,j=.7){t.getWorldDirection(m),m.y=0,m.lengthSq()<1e-6&&m.set(0,0,-1),m.normalize();let ue=Math.atan2(m.x,m.z)+(i()-.5)*j,pe=d(W,I);return new K(t.position.x+Math.sin(ue)*pe,0,t.position.z+Math.cos(ue)*pe)}let l=Nu({scene:e,phone:a}),u=l.of("butterfly").map(W=>({id:W,ph:i()*10,pos:new K,vel:new K,goal:null,rest:0,h:.85,yaw:i()*6.28,perch:null,sat:0,stay:0,off:0,open:1,shown:!1,beat:i()*6.28,pace:[26,21,23,21,25,31][l.roll[W]],lift:0,nod:0,bank:0,up:0,glide:0,calm:d(1,4),kick:0,next:0,sink:0})),w={x:0,z:0,c:0};function v(W,I){let j=s?.();return w.c=j?jf(W,I,j.x,j.y,j.z):0,w.x=j?j.x*(.08+.42*w.c):0,w.z=j?j.y*(.08+.42*w.c):0,w}function _(W,I,j){let ue=l.roll[W.id],pe=ue===1||ue>1&&ue<5;W.calm-=I,pe&&W.calm<0&&j<.6&&(W.glide=d(.3,.8),W.calm=d(1.6,5)+W.glide),W.glide=Math.max(0,W.glide-I),W.glide||(W.beat+=I*W.pace*(.82+.45*j+.1*Math.sin(h*1.3+W.ph)));let Re=Math.sin(W.beat+.55*Math.sin(W.beat)),Ce=W.glide>0,nt=Ce?.34+.05*Math.sin(h*9+W.ph)+.1*w.c:.6+.7*Re;return W.open+=(nt-W.open)*(Ce?Math.min(1,I*14):Math.min(1,I*60)),W.sink+=((Ce?1:0)-W.sink)*Math.min(1,I*5),W.lift=Ce?0:-.013*Math.sin(W.beat+.55*Math.sin(W.beat)-.5),W.nod=Ce?-.05:.09*Math.cos(W.beat),Re}let g=new Le,x=[],y={x0:-14,x1:38,z0:-20,z1:18},b=()=>!1;function S(W,I,j){for(let ue=0;ue<30;ue++){let pe=W?new K(W.x+d(-j,j),0,W.z+d(-j,j)):new K(d(y.x0,y.x1),0,d(y.z0,y.z1));if(!(W&&Math.hypot(pe.x-W.x,pe.z-W.z)<I)&&n(pe.x,pe.z)>.25&&!b(pe.x,pe.z))return pe}return null}let k=!1,z=!1,p=d(15,35);function E(W){let I=u[0],j=W?new K(W.x,0,W.z):S(f(5,8,.3),0,1.5);return j?(I.pos.set(j.x,n(j.x,j.z)+I.h,j.z),I.goal=S(j,1,3),z=!0,!0):!1}let M=(W,I)=>(W[0]-I[0])**2+(W[1]-I[1])**2+(W[2]-I[2])**2,T=W=>W.stay>1e5,R=null,D=null,L=d(60,150);function F(W,I,j){return M([t.position.x,t.position.y,t.position.z],W)>j*j?!1:(O.set(W[0],W[1],W[2]).applyMatrix4(g),O.z<1&&Math.abs(O.x)<I&&Math.abs(O.y)<I)}let O=new K,H=()=>{t.updateMatrixWorld(),g.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse)};function C(W,I,j){let ue=Math.hypot(j[0]-W,j[2]-I);for(let pe=0;pe<ue-.9;pe+=.3)if(b(W+(j[0]-W)*pe/ue,I+(j[2]-I)*pe/ue))return!1;return!0}let q=W=>u.some(I=>I!==W&&I.pos.distanceToSquared(t.position)<64);function A(W,I){R=W,W.perch=I,W.sat=0,W.stay=d(3,6)}function B(W){let I=W.sat>0;W.perch=null,W.sat=W.stay=W.rest=0,W.off=2.5,W.lift=W.nod=0,W.beat=1.2,W.up=.9,R===W&&(R=D=null,L=h+(I?d(150,300):d(15,40)));let j=null;for(let pe=0;pe<12&&(j=S(W.pos,3,7),!(j&&C(j.x,j.z,[W.pos.x,0,W.pos.z])));pe++);W.goal=j||S()||W.goal;let ue=Math.atan2(W.goal.z-W.pos.z,W.goal.x-W.pos.x);W.vel.set(.6*Math.cos(ue),0,.6*Math.sin(ue))}function G(){if(L=h+3,b(t.position.x,t.position.z))return;H();let W=x.filter(pe=>pe[3]>1&&M([t.position.x,t.position.y,t.position.z],pe)>1&&F(pe,.8,8)&&C(t.position.x,t.position.z,pe));if(!W.length)return;let I=W[Math.floor(i()*W.length)],j=null,ue=1/0;for(let pe of D?[D]:u){let Re=M([pe.pos.x,0,pe.pos.z],[I[0],0,I[2]]);Re<ue&&C(pe.pos.x,pe.pos.z,I)&&(ue=Re,j=pe)}if(!j){D=null;return}D=j,ue<25?A(j,I):(j.goal=new K(I[0],0,I[2]),L=h+6)}let P=[0,1,0],V={lean:0,pitch:0};function U([W,I,j],ue){let pe=Math.cos(ue),Re=Math.sin(ue);return V.lean=-Math.asin(Math.max(-1,Math.min(1,pe*W-Re*j))),V.pitch=Math.atan2(Re*W+pe*j,I),V}function Q(W,I,j,ue){let pe=W.perch,Re=pe[4]?.n||P,Ce=pe[0]+.013*Re[0],nt=pe[1]+.013*Re[1],Ut=pe[2]+.013*Re[2],eo=c.set(Ce-W.pos.x,0,Ut-W.pos.z),Tt=eo.length(),so=0,Vn=0,$n=0;if(v(W.pos.x,W.pos.z),W.sat){W.sat+=I,W.pos.lerp(c.set(Ce,nt,Ut),Math.min(1,I*5)),$n=1,W.sat>W.shift&&(W.turn=W.yaw+d(-1.1,1.1),W.shift=W.sat+d(2.5,7)),ae(W,W.turn??W.yaw,I*1.6);let io=.16+1.3*An(-.1,.75,Math.sin(j*.55)+.35*Math.sin(j*1.9))*(1-.75*An(.55,.95,w.c));W.open+=(io-W.open)*Math.min(1,I*3.2),(W.sat>W.stay||t.position.distanceToSquared(W.pos)<.12)&&B(W)}else{let io=Math.min(1.1,.22+Tt*.9),L0=Math.atan2(eo.z,eo.x)+Math.min(1,Tt)*(.8*Math.sin(j*.9)+.5*Math.sin(j*2.3));W.vel.lerp(c.set(Math.cos(L0)*io,0,Math.sin(L0)*io),Math.min(1,I*4)),Tt<.25?(W.pos.x+=(Ce-W.pos.x)*Math.min(1,I*3.5),W.pos.z+=(Ut-W.pos.z)*Math.min(1,I*3.5)):(W.pos.addScaledVector(W.vel,I),W.pos.x+=.5*w.x*I,W.pos.z+=.5*w.z*I);let ov=nt+Math.min(.7,Tt*.6)+.06*Math.sin(j*3.1)*Math.min(1,Tt);W.pos.y+=(ov-W.pos.y)*Math.min(1,I*3),W.vel.lengthSq()>1e-4&&Tt>.12&&ae(W,Math.atan2(-W.vel.x,-W.vel.z),I*7),W.glide=0,W.calm=Math.max(W.calm,.5),_(W,I,.5);let dl=Math.min(1,Tt*6);so=W.lift*dl,Vn=W.nod*dl+.22*(1-dl),$n=1-An(.02,.25,Tt+Math.abs(nt-W.pos.y)),Tt<.02&&Math.abs(nt-W.pos.y)<.02&&(W.sat=.001,W.turn=W.yaw,W.shift=d(2,5))}let _a=An(.12,0,Math.hypot(Ce-W.pos.x,Ut-W.pos.z)+Math.abs(nt-W.pos.y)),us=U(Re,W.yaw);l.sit?.(W.id,W.perch&&pe[4]?.root?pe[4]:null,$n),l.pose(W.id,W.pos.x,W.pos.y+so,W.pos.z,W.yaw,_a*us.lean+.03*Math.sin(j*1.3),_a*us.pitch+(1-_a)*(.1+Vn),W.open,ue)}let ae=(W,I,j)=>{W.yaw+=Math.atan2(Math.sin(I-W.yaw),Math.cos(I-W.yaw))*Math.min(1,j)},oe=new K;function ee(W){if(k||(k=!0,u.forEach(I=>{let j=S();j&&(I.pos.set(j.x,n(j.x,j.z)+.85,j.z),I.goal=S(j,2,8))})),o&&!z){u.forEach(I=>l.away(I.id));return}if(!o&&h>=p&&q(null)&&(p=h+10),!o&&h>=p){let I=u[Math.floor(i()*u.length)],j=S(f(4,9,.5),0,1.5);j&&(I.goal=j),p=h+d(30,70)}!o&&x.length&&!R&&h>=L&&G(),R&&!T(R)&&(H(),F(R.perch,1.15,11)||B(R)),u.forEach((I,j)=>{if(!I.goal)return;let ue=h+I.ph,pe=I.perch,Re=!o||I===u[0]||T(I)?1:0;if(pe){Q(I,W,ue,Re);return}v(I.pos.x,I.pos.z),l.sit?.(I.id,null);let Ce=c.set(I.goal.x-I.pos.x,0,I.goal.z-I.pos.z),nt=Ce.length();nt<.6&&(I.rest+=W,I.rest>d(.5,3)&&(I.goal=(q(I)?S(t.position,10,22):i()<.75?S(I.pos,2,7):S())||I.goal,I.rest=0)),(I.next-=W)<0&&(I.next=d(.25,1.3),I.kick=d(-1,1),I.up=d(-.1,.28));let Ut=Math.atan2(Ce.z,Ce.x)+(I.off>0?.3:1)*(.8*Math.sin(ue*.9)+.5*Math.sin(ue*2.3+j)+I.kick),eo=(nt<.6?.35:1.1)*(.75+.35*Math.sin(ue*3.1));if(I.vel.lerp(oe.set(Math.cos(Ut)*eo+w.x,0,Math.sin(Ut)*eo+w.z),Math.min(1,W*3.6)),I.off=Math.max(0,I.off-W),I.off>0)I.pos.addScaledVector(I.vel,W);else if(b(I.pos.x,I.pos.z)){let io=S();io&&(I.pos.set(io.x,n(io.x,io.z)+I.h,io.z),I.goal=S(io,2,8)||io)}else b(I.pos.x+I.vel.x*W,I.pos.z+I.vel.z*W)?(I.vel.multiplyScalar(-.6),I.goal=S(I.pos,2,7)||S()||I.goal):I.pos.addScaledVector(I.vel,W);b(I.goal.x,I.goal.z)&&(I.goal=S(I.pos,2,7)||S()||I.goal);let Tt=n(I.pos.x,I.pos.z);!(Tt>.1)&&I.goal&&(I.goal=S(I.pos,0,4)||S());let Vn=Math.max(Tt,.02)+I.h+.26*Math.sin(ue*.8+j)+(I.up||0)-.22*I.sink,$n=Vn-I.pos.y;_(I,W,An(-.15,.45,$n)),I.pos.y+=$n*Math.min(1,W*(I.glide?1.6:3.4));let _a=I.yaw;I.vel.lengthSq()>.001&&ae(I,Math.atan2(-(I.vel.x-w.x),-(I.vel.z-w.z)),W*9);let us=Math.max(-.6,Math.min(.6,Math.atan2(Math.sin(I.yaw-_a),Math.cos(I.yaw-_a))/Math.max(W,.004)*.16));I.bank=(I.bank||0)+(us-(I.bank||0))*Math.min(1,W*7),l.pose(I.id,I.pos.x,I.pos.y+I.lift,I.pos.z,I.yaw,I.bank+.06*Math.sin(ue*1.7),.12+I.nod+.25*Math.max(-.4,Math.min(.6,$n)),I.open,Re)})}let se=l.of(nn).map(W=>({id:W,pos:new K,yaw:0,from:new K,to:new K,t0:0,hold:0})),ne=null,re=d(8,18);function ve(){t.getWorldDirection(m);let W=Wl.filter(({at:[I,j]})=>{let ue=I-t.position.x,pe=j-t.position.z,Re=Math.hypot(ue,pe);return Re>2&&Re<24&&(ue*m.x+pe*m.z)/Re>.3});if(W.length){let{at:[I,j]}=W[Math.floor(i()*W.length)];return new K(I,Lr,j)}for(let I=0;I<24;I++){let j=f(3,16,1.1),ue=n(j.x,j.z);if(ue>-.25&&ue<.18)return j.y=Math.max(ue,Lr),j}return null}function Z(W){let I=W||ve();if(!I)return!1;let j=i()<.6?1:2;return ne={t0:h,dur:d(26,48),c:I,n:j},se.forEach((ue,pe)=>{let Re=d(0,6.283);ue.to.set(I.x+d(-1,1),I.y+d(.9,1.4),I.z+d(-1,1)),ue.from.set(ue.to.x+7*Math.cos(Re),ue.to.y+1.2,ue.to.z+7*Math.sin(Re)),ue.t0=h,ue.dur=1.3,ue.hold=d(.6,2),ue.pos.copy(ue.from),ue.yaw=Math.atan2(ue.from.x-ue.to.x,ue.from.z-ue.to.z),ue.look=0,pe>=j&&l.away(ue.id)}),!0}let J=0;function $(){let W=Math.min(.1,Math.max(0,h-J));if(J=h,!ne){!o&&h>=re&&!Z()&&(re=h+10);return}let I=h-ne.t0;if(I>ne.dur){ne=null,se.forEach(j=>l.away(j.id)),re=h+d(14,40);return}se.forEach((j,ue)=>{if(ue>=ne.n)return;let pe=(h-j.t0)/j.dur;if(pe>=1&&h-j.t0>j.dur+j.hold){j.from.copy(j.pos);let so=ne.c;j.to.set(so.x+d(-2.2,2.2),0,so.z+d(-2.2,2.2)),j.to.y=Math.max(n(j.to.x,j.to.z),Lr)+d(.85,1.5),I>ne.dur-2&&(j.to.y+=6),j.t0=h,j.dur=.24+.1*j.to.distanceTo(j.from),j.hold=i()<.3?d(.12,.4):d(.7,2.6),j.look=d(-1.1,1.1)}let Re=1-Math.pow(1-Math.min(1,pe),2.4),Ce=An(1,1.6,pe);j.pos.lerpVectors(j.from,j.to,Re),v(j.pos.x,j.pos.z);let nt=h*(1.3+.23*ue)+ue*2.1;j.pos.x+=Ce*(.1*w.x+.05*Math.sin(nt)),j.pos.z+=Ce*(.1*w.z+.05*Math.sin(nt*.81+1)),j.pos.y+=Ce*(.035*Math.sin(nt*1.37)+.008*Math.sin(h*11+ue));let Ut=j.to.x-j.from.x,eo=j.to.z-j.from.z;if(Ut*Ut+eo*eo>1e-6){let so=Math.atan2(-Ut,-eo)+(pe>1.35?j.look:0);j.yaw+=Math.atan2(Math.sin(so-j.yaw),Math.cos(so-j.yaw))*(1-Math.exp(-W*(pe>1?5:14)))}let Tt=pe>0&&pe<1.2?Math.sin(pe/1.2*6.283):0;l.pose(j.id,j.pos.x,j.pos.y,j.pos.z,j.yaw,.12*Math.sin(h*2.1+ue)*Ce,-.3*Tt,1,Math.max(0,Math.min(1,I/.25,(ne.dur-I)/.8)))})}let N=Au({scene:e,camera:t,rand:i}),Y=d(4,7),ce=new Lt,me=new K(10,Lr+.4,0),fe=(W,I)=>{let j=n(W,I);return j===0||j<-.2},X=[0,1,2,3,4,5,6,7].map(W=>[7*Math.cos(W*Math.PI/4),7*Math.sin(W*Math.PI/4)]),te=[10.75,15.08],ie=W=>fe(W.x,W.z)&&Math.hypot(W.x-te[0],W.z-te[1])>20&&X.every(([I,j])=>n(W.x+I,W.z+j)<.05),_e=W=>[0,1,2,3,4,5,6,7].some(I=>{let j=I*Math.PI/4;return[11,16,21].some(ue=>n(W.x+Math.cos(j)*ue,W.z+Math.sin(j)*ue)>.05)});function xe(){for(let W=0;W<80;W++){let I=new K(d(-40,62),Lr+.4,d(-38,48)),j=I.distanceTo(t.position);if(ce.containsPoint(I)&&j>8&&j<me.distanceTo(t.position)+4&&ie(I)&&_e(I))return I}for(let W=0;W<24;W++){let I=f(12,40,.8);if(ie(I))return I}return null}function Ee(W){t.updateMatrixWorld(),g.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),ce.setFromProjectionMatrix(g);let I=W||xe();if(!I)return!1;let j=i()<.35?1:i()<.55?2:3,ue=[I];for(let pe=1;pe<j;pe++)ue.push(i()<.45?ue[pe-1]:xe()||ue[pe-1]);return N.school(ue)}let Se=!1;function Te(W){if(Se=W,W)for(let I of[...N.fishes,...Object.values(N.parts).flat().map(j=>j.mesh)])I&&(I.visible=!1)}function be(W){Se||(N.update(W),!N.active&&!o&&h>=Y&&(Y=h+(Ee()?d(12,22):2)))}let De=`
    vec2 q = (p - .5) * 2.; float saw = abs(fract(q.y * 7. + abs(q.x) * 1.5) - .5), rib = q.x - .10 * sin(q.y * 2.2), lit = step(0., rib);
    float d = abs(rib) / (.60 * (1. - q.y * q.y) * (1. - .25 * q.y) + .07 * saw + .001), stem = step(q.y, -.80) * (1. - smoothstep(.03, .03 + 2. * aa, abs(rib)));
    o.a = max((1. - smoothstep(1. - aa * 4., 1. + aa * 4., d)) * step(-.90, q.y), stem);
    float fine = 1. - smoothstep(.02, .10, aa), vein = max(1. - smoothstep(.02, .06, abs(rib)), .5 * (1. - smoothstep(.03, .10, abs(fract(q.y * 3.5 - abs(rib) * 1.6) - .5)))) * fine;
    float dry = step(1.15, d + .55 * sin(q.y * 9. + rib * 5.) * .5 + .4 * q.y);
    o.rgb = uColor * mix(vec3(.62, .66, .74), vec3(1.22, 1.16, .98), lit); o.rgb = mix(o.rgb, o.rgb * vec3(1.25, .72, .45), .8 * dry); o.rgb = mix(o.rgb, uColor * 1.5, .55 * vein);`,Xe=Array.from({length:5},()=>{let W=Yv(De),I=new Ae(new to(.13,.21),W);return I.visible=!1,e.add(I),{l:I,m:W,st:null}}),$e=d(60,180);function Qe(W){let I=Xe.find(Re=>!Re.st);if(!I)return;let j=d(0,Math.PI*2),ue=Ga.r*Math.sqrt(i()),pe=W||new K(Ga.c.x+Math.cos(j)*ue,d(Ga.y0,Ga.y1),Ga.c.z+Math.sin(j)*ue);I.st={t0:h,p0:pe.clone(),fall:d(.55,.85),sway:d(.25,.5),per:d(1.3,2.2),ph:d(0,6),a:d(0,6.283),turn:d(-1.1,1.1),tilt:d(.7,1.15),drift:new ze(d(-.1,.12),d(-.12,.12)),gone:new ze,landed:-1,lie:new xt},I.m.uniforms.uColor.value.set(i()<.6?"#7d9a3c":i()<.5?"#b7a640":"#a7863a"),I.l.visible=!0,I.l.position.copy(pe)}let Zt=0,_t=new K,Gt=new K(0,1,0),Jt=new xt,qn=new xt().setFromAxisAngle(new K(1,0,0),-Math.PI/2);function wn(){let W=Math.min(.1,Math.max(0,h-Zt));Zt=h,!o&&h>=$e&&(t.position.distanceTo(Ga.c)<70&&Qe(),$e=h+d(120,300)),Xe.forEach(I=>{let j=I.st;if(!j)return;let ue=h-j.t0;if(j.landed<0){let pe=j.p0.y-j.fall*ue;v(I.l.position.x,I.l.position.z),j.gone.x+=(j.drift.x+1.5*w.x)*W,j.gone.y+=(j.drift.y+1.5*w.z)*W;let Re=ue*6.283/j.per+j.ph,Ce=Math.sin(Re),nt=An(0,.8,ue),Ut=Math.cos(j.a+.25*ue*j.turn),eo=Math.sin(j.a+.25*ue*j.turn),Tt=j.p0.x+j.gone.x+j.sway*nt*Ce*Ut,so=j.p0.z+j.gone.y+j.sway*nt*Ce*eo,Vn=n(Tt,so)+.03;pe+=.45*j.sway*nt*Ce*Ce,I.l.position.set(Tt,Math.max(pe,Vn),so),I.l.quaternion.setFromAxisAngle(_t.set(-eo,0,Ut),j.tilt*nt*(Ce+.18*Math.sin(Re*2.7))).multiply(Jt.setFromAxisAngle(Gt,j.ph+j.turn*ue+.5*Ce)).multiply(qn),pe<=Vn&&(j.landed=h,j.lie.setFromAxisAngle(_t,d(-.25,.25)).multiply(Jt).multiply(qn))}else{let pe=(h-j.landed)/6;I.l.quaternion.slerp(j.lie,1-Math.exp(-W*9)),I.m.uniforms.uAlpha.value=1-An(.5,1,pe),pe>1&&(I.st=null,I.l.visible=!1,I.m.uniforms.uAlpha.value=1)}})}let Pt=null,ya=null,Ho=null,bn=!1,Gn=!1,mr=!1,wa=d(6,12),Sn={get flying(){return bn},get gulls(){return Pt},others:!1,day(W){Pt?.day(W)},lit(W){Sn.by=W,Pt?.lit(W)},by:null},dr=()=>{ya||=dt(()=>import("./island-gulls-DML3HFHE.js"),"the gulls").then(({createIslandGulls:W})=>{Pt=W({scene:e,camera:t,phone:a,rand:i,...Ho}),Pt.lit(Sn.by)}).catch(W=>console.warn("the gulls did not load; none fly",W))};function ba(){if(!(!Ho||o&&!mr)){if(!Pt){(Gn||h>wa-4)&&dr();return}!bn&&Pt.ready&&(Gn||h>=wa&&!Se&&!Sn.others)&&(Gn=!1,bn=!0,Pt.start(h)),!Pt.update(h,Sn.others)&&bn&&(bn=!1,wa=h+d(25,50))}}for(let W of[l.mesh,l.wings])W.userData.soon=!0;function cs(W){N.setRipples(W)}let qe=null,Un=null,fs=!1;function Sa(){let W=t.position,I=(!o||fs)&&!Se&&W.x>0&&W.x<42&&W.y<9&&Math.abs(W.z)<21;I&&pr(),qe?.update(h,I)}function pr(){return Un||=dt(()=>import("./seeds-GWU4HUGW.js"),"the seeds").then(({createSeeds:W,SEEDS:I})=>{let j=Uu(361),ue=[];for(let pe=0;pe<I[a?"light":"full"];pe++){let Re=12+17*j(),Ce=15*j()-8,nt=n(Re,Ce);nt>.2&&ue.push(Re,nt+.22,Ce)}return ue.length?(qe=W(ue,{wind:s,all:l.all}),qe.points.visible=!1,e.add(qe.points),qe.points):null}).catch(W=>(console.warn("no seeds fly",W),null))}function hr(W){l.held||(l.clock.value=h%512,ee(W),$(),l.show())}function Ko(W){o||(h+=W),Sa(),hr(W),be(o?0:W),wn(),ba()}function ev(W,I){W==="seeds"?(fs=!0,Sa()):W==="butterflies"?E(I&&new K(...I)):W==="settle"?u.forEach((j,ue)=>{let pe=x.filter(Ce=>Ce[3]>1);I&&pe.sort((Ce,nt)=>M(Ce,I)-M(nt,I));let Re=pe.at((ue*5+3)%11);Re&&(z=!0,j.goal=new K(Re[0],Re[1],Re[2]),j.pos.set(Re[0],Re[1]+.012,Re[2]),j.yaw=ue*2.1,A(j,Re),j.sat=.001,j.stay=1e6,j.pos.y=Re[1])}):W==="dragonflies"?Z(I&&new K(...I)):W==="fish"?Ee(I&&new K(...I)):W==="leaf"?Qe(I&&new K(...I)):W==="flock"?(Gn=mr=!0,ba()):W==="gull"&&(mr=!0,dr(),Pt?.visit.now(h))}function tv(W){h+=W,Sa(),hr(W),be(W),wn(),ba()}return{update:Ko,show:ev,step:tv,sow:pr,setRipples:cs,setQuiet:Te,overPost(W){Ho=W},setKeepOut(W){b=W},setPerches(W){x=W},insects:l,get t(){return h},leap:N,parts:{flies:u,darters:se,fish:N.fish,leaves:Xe,flock:Sn}}}var $u=`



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
`;function Ks(e,t){let[n,o]=t.transition,a=Math.max(0,Math.min(1,(e-n)/(o-n)));return e*(1-t.reduction*a*a*(3-2*a))}function Qv(e,t,n){let o=n.originalGround,a=Math.max(0,Math.min(o.N-1,(e-o.x0)/o.cw-.5)),s=Math.max(0,Math.min(o.N-1,(t-o.z0)/o.ch-.5)),r=Math.min(o.N-2,Math.floor(a)),i=Math.min(o.N-2,Math.floor(s)),d=a-r,h=s-i,m=o.h[i*o.N+r],c=o.h[i*o.N+r+1],f=o.h[(i+1)*o.N+r],l=o.h[(i+1)*o.N+r+1];return(m+(c-m)*d)*(1-h)+(f+(l-f)*d)*h}function ju(e,t,n){if(e.userData.terrainProfile===n.version){console.info("terrain: baked profile "+n.version);return}e.updateMatrixWorld(!0);for(let[s,r]of Object.entries(n.offsets)){let i=e.getObjectByName(s);if(!i)throw Error("Missing grounded landmark: "+s);let d=new t.Vector3(0,r,0);if(i.parent){let h=i.parent.matrixWorld.clone().invert();d.applyMatrix3(new t.Matrix3().setFromMatrix4(h))}i.position.add(d)}e.updateMatrixWorld(!0);let o=e.getObjectByName("WEB_island");if(!o)throw Error("Missing island");let a=new t.Vector3;o.traverse(s=>{if(!s.isMesh)return;let r=s.material.name==="WEB_island_mat",i=s.matrixWorld.clone().invert(),d=s.geometry.attributes.position;for(let h=0;h<d.count;h++){if(a.fromBufferAttribute(d,h).applyMatrix4(s.matrixWorld),r)a.y=Ks(a.y,n);else{let m=Qv(a.x,a.z,n);a.y+=Ks(m,n)-m}a.applyMatrix4(i),d.setXYZ(h,a.x,a.y,a.z)}d.needsUpdate=!0,r&&s.geometry.computeVertexNormals(),s.geometry.computeBoundingBox(),s.geometry.computeBoundingSphere()}),e.userData.terrainProfile=n.version}var Ua={full:-.015,phone:-.05,view:-.1},Zv=[[.1,10.1,.62],[1.2,9.05,.6],[1.75,10.3,.56],[-.8,9.15,.56],[.85,8,.56]],Ku=`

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
  ${Zv.map(([e,t,n])=>`{ vec2 q=(at-vec2(${e.toFixed(2)},${t.toFixed(2)}))/${n.toFixed(2)}; q=vec2(.82*q.x-.57*q.y,1.5*(.57*q.x+.82*q.y)); best=min(best,dot(q,q)); }`).join(`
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
`,Xu=`
vec3 crownTone(vec3 belly,float lit){

  vec3 c=mix(mix(vec3(.0050,.0135,.0095),belly,smoothstep(-.90,-.66,lit)),mix(vec3(.050,.106,.043),vec3(.096,.116,.026),smoothstep(-.24,-.10,lit)),smoothstep(-.38,-.24,lit));
  c=mix(c,vec3(.268,.290,.044),smoothstep(-.02,.12,lit));
  return mix(c,vec3(.455,.440,.060),smoothstep(.38,.52,lit));
}
`;var Rr=e=>{let t=String(+e.toFixed(4));return t.includes(".")?t:t+"."},Ar={from:.1,leaves:.78,light:.7,first:.18};var My=[[-.37,.78,.5],[-1.12,.98,.48],[-.72,.78,.44]].map(([e,t,n])=>[Math.cos(t)*Math.cos(e),Math.sin(t),Math.cos(t)*Math.sin(e),n]),Yu=`float inUnder(){ float hem=8.1-cameraPosition.y; return smoothstep(.10,.21,hem/length(vec3(cameraPosition.x-30.2,hem,cameraPosition.z+3.))); }
`,Qu=Yu+`
float leafUnder(vec3 at){
  float steep=smoothstep(${Rr(Ar.from)},${Rr(Ar.leaves)},normalize(at-cameraPosition).y)*inUnder();
  return 1.-.24*steep*(1.-smoothstep(7.5,8.9,at.y));
}
`,Zu=`float crownThrough(float thin,float shell,float clump,float sky,float stroke,float r2){ return clamp(.50*thin+.34*shell+.26*clump+.14*sky+.80*(stroke-.5)+.07*(r2-.5)-.02,0.,1.); }
`,Ju=Yu+`
vec3 crownUnder(vec3 col,float value,float up,float through_,float r1,float r2){
  float in_=inUnder(), steep=smoothstep(${Rr(Ar.from)},${Rr(Ar.light)},up)*in_;
  vec3 lit=mix(vec3(.0085,.0260,.0165),mix(vec3(.040,.104,.040),vec3(.092,.126,.022),smoothstep(.36,.42,through_)),smoothstep(.22,.30,through_)); lit=mix(lit,vec3(.262,.318,.046),smoothstep(.46,.60,through_))*(.90+.20*r1);
  col=mix(col,max(col,lit),mix(${Rr(Ar.first)}*in_,1.,steep)*(1.-smoothstep(.30,.70,value)));
  return mix(col,vec3(.285,.360,.052)*(.86+.28*r2),.88*steep*smoothstep(.42,.80,value));
}
`;var Va={shade:[30,84,74],middle:[92,160,66],lit:[208,214,84],much:[.6,.55],lift:.14},Nl=e=>{let t=e.map(o=>((o/255+.055)/1.055)**2.4),n=.2126*t[0]+.7152*t[1]+.0722*t[2];return`vec3(${t.map(o=>(o/n).toFixed(4))})`},em=`varying vec4 vLeafShade, vLeafThrough, vLeafOwn, vLeafLie;
`,Jv=`uniform vec3 uCanopyC[6]; uniform vec3 uCanopyR[6]; uniform vec3 uCanopyRight; uniform vec3 uCanopyDepth;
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
`,Pl="near=1.-smoothstep(14.,56.,away)",ex=e=>typeof e=="number"?e.toFixed(3):e,Ol=(e,t)=>`{
  vec3 at=_leaf_pivot, turned=inverseTransformDirection(normalize(transformedNormal),viewMatrix);
  vec3 sunDir=normalize(mix(vec3(.840,.242,.485),uOilSun,uOilLive)), key=normalize(sunDir+vec3(0.,.6,0.)), way=normalize(at-cameraPosition);
  float seed=_leaf_seed, r1=fract(seed*13.37), r2=fract(seed*47.11+.31), away=distance(at,cameraPosition), ${Pl}, against=smoothstep(.30,.88,dot(way,sunDir));

  float both=treeRow(4).w, step_=floor((both+2.)*.25), clump=both-4.*step_, sky=step_/127.5-1.;

  float side=dot(normalize(at-vec3(uTreeC.x,uTreeBase+.72*uTreeH,uTreeC.y)),normalize(sunDir+vec3(0.,.8,0.)));
  float shell=1.,fine=0.,back=0.,skin=0.,skyFace=smoothstep(-.57,.63,turned.y); vec4 paint=textureLod(uGardenBrush,vec2(at.x+.48*at.z,at.y-.31*at.z)*.24,1.);
  if(near>0.||against>0.) shell=pow(canopyTransmission(at,sunDir),.7);
  if(near>0.) {
    float facing=clamp(dot(turned,key)*.5+.5,0.,1.);
    fine=near*(.40*(facing-.5)+.24*(shell-.5)+.12*(skyFace-.5)+.10*(paint.r-.5)+.07*(r1-.5)+.13*smoothstep(.20,.62,way.y)+(${ex(e)}));
    back=near*smoothstep(.02,.50,dot(turned,way)); skin=canopySkin(at)*skyFace*skyFace*(.3+1.4*r1);
  }
  vLeafShade=vec4(crownBelly(at,side,clump,sky,r2),crownLit(at,side,clump,r2,fine));
  float thin=way.y>-.2||against>0.?crownThin(at,way):0.;
  vLeafThrough=vec4(near>0.&&way.y>-.2?min(crownThrough(thin,shell,clump,sky,paint.r,r2),1.-.58*crownHold(at)):0.,way.y,clamp(smoothstep(-.10,1.02,thin)+.42*(paint.r-.5)+.30*(r2-.5)+.36*clump,0.,1.),against);
  vLeafOwn=vec4(uv.x*2.-1.,uv.y,seed+2.*crownFound(at,r1),treeGust(at,0.));
  vLeafLie=vec4(back,near,skin,1.);
${t?`  if(away<80.) vLeafLie.w=pointShadeFast(vShCoord.xyz/vShCoord.w);      // (past it the painting has it)
`:""}}
`,tx=e=>`{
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

  if(uLeafDay>0.) { float l=dot(col,vec3(.2126,.7152,.0722)); vec3 film=mix(mix(${Nl(Va.shade)},${Nl(Va.middle)},smoothstep(.055,.13,l)),${Nl(Va.lit)},smoothstep(.16,.30,l)); col=mix(col,l*film,uLeafDay*mix(${Va.much[0].toFixed(2)},${Va.much[1].toFixed(2)},smoothstep(.07,.20,l)))*(1.+${Va.lift.toFixed(2)}*uLeafDay*smoothstep(.10,.28,l)); }
  outgoingLight=col;
}
`;function tm(e,{volume:t,sun:n,live:o,points:a,read:s,asked:r}){Object.assign(e.uniforms,{uLeafDusk:Bt,uLeafGold:Ss,uLeafDay:bs,uOilSun:n,uOilLive:o,uCanopyC:t.centers,uCanopyR:t.radii,uCanopyRight:t.right,uCanopyDepth:t.depth}),e.vertexShader=(a?`#define SHADE_AT_POINTS
`:"")+`uniform vec3 uOilSun; uniform float uOilLive; uniform sampler2D uGardenBrush;
`+em+Jv+Ku+Qu+Zu+(a?r:"")+e.vertexShader.replace("1.06 * uLeafScale *",()=>"1.06 * uLeafScale * leafUnder(_leaf_pivot) *").replace("#include <project_vertex>",()=>Ol(a?Ua.phone:Ua.full,a)+`
#include <project_vertex>`),e.fragmentShader=`uniform float uLeafDusk, uLeafGold, uLeafDay;
`+(a?"":s)+em+Xu+Ju+e.fragmentShader.replace("#include <opaque_fragment>",()=>tx(a)+`
#include <opaque_fragment>`)}var Ct=512,ox={oak:{ground:"92,79,70",tones:["52,42,36","72,60,52","92,79,70","116,101,89","134,117,103","106,95,92","120,95,72"],knots:[[104,98,15],[432,268,12],[72,384,10]],cracks:[[330,44,300],[390,118,190],[250,168,250],[110,282,240],[330,414,260]]},timber:{ground:"165,140,101",tones:["138,117,83","153,130,93","165,140,101","173,147,107","157,136,99","180,153,112","146,127,92"],knots:[],cracks:[],worn:46,bare:["212,168,121","198,156,112","224,184,138","118,96,68"]}},nx=[[150,150,330,7,15,.3],[560,90,250,2,4.5,.42],[1700,40,170,.6,1.5,.55]],om=e=>e-Ct*Math.round(e/Ct);function ax(e,t){let{ground:n,tones:o,knots:a,cracks:s,worn:r=0,bare:i}=ox[t],d=756,h=()=>(d=Math.imul(d,1664525)+1013904223>>>0)/4294967296,m=(l,u)=>l+(u-l)*h(),c=(l,u)=>{let w=u;for(let[v,_,g]of a){let x=om(l-v)/(g*3.4),y=om(u-_);w+=Math.sign(y||1)*g*1.05*Math.exp(-x*x)*Math.exp(-Math.abs(y)/(g*1.7))}return w},f=(l,u,w)=>{for(let v of[-Ct,0,Ct])for(let _ of[-Ct,0,Ct])if(!(l.every(([g,x])=>g+v<-20||x+_<-20)||l.every(([g])=>g+v>Ct+20)||l.every(([,g])=>g+_>Ct+20))){e.beginPath(),l.forEach(([g,x],y)=>e.lineTo(g+v,x+_-u(y)/2));for(let g=l.length-1;g>=0;g--)e.lineTo(l[g][0]+v,l[g][1]+_+u(g)/2*w);e.fill()}};e.fillStyle=`rgb(${n})`,e.fillRect(0,0,Ct,Ct);for(let[l,u,w,v,_,g]of nx)for(let x=0;x<l;x++){let y=h()*Ct,b=h()*Ct,S=m(u,w),k=m(v,_),z=(h()-.5)*5,p=9;e.fillStyle=`rgba(${o[Math.floor(h()*o.length)]},${(g*m(.55,1)).toFixed(2)})`,f(Array.from({length:p+1},(E,M)=>{let T=y+(M/p-.5)*S;return[T,c(T,b+z*(M/p-.5))]}),E=>k*Math.sin(Math.PI*(.06+.88*E/p))**.6,1)}for(let l=0;l<r;l++){let u=h()*Ct,w=h()*Ct,v=m(40,120),_=m(3,14);for(let g=0;g<26;g++){let x=h()+h()-1,y=h()+h()-1,b=m(10,62)*(1-.5*Math.abs(y)),S=m(.5,1.7),k=u+x*v,z=w+y*_;e.fillStyle=`rgba(${i[Math.floor(h()*i.length)]},${m(.35,.8).toFixed(2)})`,f(Array.from({length:6},(p,E)=>[k+(E/5-.5)*b,z+(h()-.5)*.7]),p=>S*Math.sin(Math.PI*(.08+.84*p/5)),1)}}for(let[l,u,w]of a)for(let v=5;v>0;v--)e.fillStyle=v>1?"rgba(52,41,35,.26)":"rgba(38,30,26,.6)",e.beginPath(),e.ellipse(l+v*.4,u,w*v*.22,w*v*.135,.06,0,7),e.fill();e.fillStyle="rgba(34,27,24,.86)";for(let[l,u,w]of s){let v=0,_=26,g=Array.from({length:_+1},(y,b)=>{let S=l+(b/_-.5)*w;return h()<.34&&(v+=(h()-.5)*3.4),[S,c(S,u+v+(b/_-.5)*9)]}),x=g.map((y,b)=>Math.max(.35,Math.sin(Math.PI*b/_)*m(.8,2.5)));f(g,y=>x[y],1)}}var Cl={};function nm(e){if(Cl[e])return Cl[e];let t=document.createElement("canvas");t.width=t.height=Ct,ax(t.getContext("2d"),e);let n=Cl[e]=new of(t);return n.name="painted "+e,n.wrapS=n.wrapT=O0,n.colorSpace=xo,n}var Fl={_broot:0,_bmeta:3,_sroot:6,_smeta:9,_leaf_pivot:12,_leaf_axis:15,_leaf_seed:18},Il=new Map,ql=(e,t)=>!!(e.attributes[t]||e.userData.treeRows&&t in Fl);function am(e,t){let n=e.attributes[t],o=e.userData.treeRows;if(n)return n;if(!o||!(t in Fl))return null;let a=Fl[t],{rows:s,ids:r}=o,i=(d,h)=>s[r.getX(d)*20+a+h];return{count:r.count,getX:d=>i(d,0),getY:d=>i(d,1),getZ:d=>i(d,2)}}function rm(e,t,n){if(Il.get(t)?.rows!==n){let a=Math.ceil(n.length/4/1024),s=new Float32Array(1024*a*4);s.set(n);let r=new wo(s,1024,a,Xo,ds);r.magFilter=r.minFilter=vo,r.needsUpdate=!0,Il.set(t,{rows:n,uniforms:{uTreeTab:{value:r},uTreeTabW:{value:1024}}})}e.userData.treeTable=t,e.userData.treeRows={rows:n,ids:e.attributes._tree_id}}var Gl=e=>e.userData.treeRows?Il.get(e.userData.treeTable).uniforms:null;var Ul=[0,2,3,0,3,4,0,4,1,0,6,5,0,7,6,0,1,7],rx=[0,3,4,0,4,1,0,7,6,0,1,7],sx=[0,3,1,0,1,6],Vl=.72,Oo=[Ul,rx,sx],rn=Ul.length,sm=rn/3;function im(e,t){let n=0,o=e.length*sm;for(;n<o;){let a=n+o>>1;e[a/sm|0]>t?o=a:n=a+1}return n*3}function lm(e,t,n){let o=e.index.array,a=o.length/rn;if(!a||a>65536||!Number.isInteger(a))return null;let s=new Uint32Array(a),r=new Float32Array(a);for(let u=0;u<a;u++){let w=u*rn,v=o[w];for(let g=1;g<rn;g++)if(o[w+g]!==v+Ul[g])return null;let _=Math.min(4095,Math.max(0,t(v)*4096|0));s[u]=_<<16|u}s.sort();for(let u=0;u<a;u++)r[u]=t(o[(s[u]&65535)*rn]);let i=im(r,n),d=i/rn,h=[],m=0,c=Math.ceil(d*Vl),f=u=>u===2?c:d;Oo.forEach((u,w)=>{h.push(m),m+=f(w)*u.length});let l=new o.constructor(m);for(let u=0;u<d;u++){let w=o[(s[u]&65535)*rn];Oo.forEach((v,_)=>{if(u<f(_))for(let g=0;g<v.length;g++)l[h[_]+u*v.length+g]=w+v[g]})}return e.setIndex(new e.index.constructor(l,1)),{split:i,seeds:r,at:h,lasts:c}}function $l(e,{split:t,seeds:n,at:o,lasts:a},s,r,i){let d=im(n,s)/rn,h=i?2:Math.min(2,Math.floor(r)),m=Oo[h].length,c=h<2&&d*rn===t?Math.floor(d*(r-h)):0;h===2?e.setDrawRange(o[2],Math.min(d,a)*m):e.setDrawRange(o[h]+c*m,(d-c)*m+(c?Math.min(c,h===1?a:c)*Oo[h+1].length:0))}var{sin:ta,cos:Ys,min:Qs,max:$a,abs:Xl,hypot:Zs,PI:cm,exp:ix,log:Cy,floor:fm,round:Dr}=Math,Js=(e,t=0,n=1)=>Qs(n,$a(t,e)),sn=(e,t,n)=>e+(t-e)*n,jl=1/2048,Kl=[[7,9],[6,8],[6,8]],um=[.165,.285],lx=e=>()=>{e=e+1831565813|0;let t=Math.imul(e^e>>>15,1|e);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296},Hr=(e,t)=>[e[1]*t[2]-e[2]*t[1],e[2]*t[0]-e[0]*t[2],e[0]*t[1]-e[1]*t[0]],Br=(e,t)=>e[0]*t[0]+e[1]*t[1]+e[2]*t[2],Ft=e=>{let t=Zs(e[0],e[1],e[2])||1;return[e[0]/t,e[1]/t,e[2]/t]};function dm(e,t){let n=new DataView(t).getUint32(0,!0),o=JSON.parse(new TextDecoder().decode(new Uint8Array(t,4,n))),a=new Uint8Array(o.points*8),s=new Uint8Array(o.chains*8);e.decodeVertexBuffer(a,o.points,8,new Uint8Array(t,4+n,o.a)),e.decodeVertexBuffer(s,o.chains,8,new Uint8Array(t,4+n+o.a,o.b));let r=new Int16Array(a.buffer),i=new Uint16Array(s.buffer),d=[],h=0;for(let m=0;m<o.chains;m++){let c=[];for(let f=0;f<i[m*4];f++,h++)c.push([r[h*4]*jl+Zo[0]+1.5,r[h*4+1]*jl+Zo[1]+9,r[h*4+2]*jl+Zo[2],.001*ix(r[h*4+3]/4096)]);d.push({P:c,row:i[m*4+1],leafy:i[m*4+2]>0,hand:i[m*4+2]-1,lobe:i[m*4+3]})}return{lobes:o.lobes,rows:o.rows,chains:d}}var Xs=Ft([.84,.242,.485]);function cx(e,t,n,o,a){let s=lx(o*7919+17),r=e.P,i=r.length,d=r[i-1],h=l=>{let u=Qs(l*(i-1),i-1.001),w=fm(u);return[0,1,2].map(v=>sn(r[w][v],r[w+1][v],u-w))},m=s()<.5?1:-1,c=Ft([(d[0]-t[0])/t[3]**2,(d[1]-t[1])/t[4]**2,(d[2]-t[2])/t[5]**2]),f=sn(.82,1.18,s());for(let l=0;l<3;l++){let u=l>0,w=Kl[l][0]+fm(s()*(Kl[l][1]-Kl[l][0]+1)),v=u?sn(.16,.44,s())+.3*(l-1):.3,_=h(v),g=u?_:h(.7),x=u?d:h(1),y=Ft([0,1,2].map(D=>(g[D]-n[D])/n[3])),b=Ft([0,1,2].map(D=>y[D]*.7+c[D]*.7)),S=Ft([0,1,2].map(D=>b[D]+Xs[D]*.22+(D===1?.42:0)+(s()-.5)*.5)),k=Ft([0,1,2].map(D=>x[D]-_[D])),z=[0,1,2].map(D=>k[D]*(u?.35:1)+b[D]*.25+(D===1?-.42:0)+(D===0?.16:0)),E=(D=>{let L=Br(D,S);return Ft(D.map((F,O)=>F-S[O]*L))})(z),M=Hr(S,E),T=u?Ft(E.map((D,L)=>D*.55+M[L]*m*(l===1?.85:-.85))):E,R=Hr(S,T);for(let D=0;D<w;D++){let L=D===w-1,F=D/(w-1),O=L?0:D%2?1:-1,H=u?(F-.5)*2.1:O*sn(1.02,.52,F),C=u?_.map((Q,ae)=>Q+T[ae]*.035*s()):h(sn(v,1,F)),q=(s()-.5)*.75,A=Ys(H+(s()-.5)*.26),B=ta(H+(s()-.5)*.26),G=Ft([0,1,2].map(Q=>T[Q]*A+R[Q]*B+S[Q]*(.04+.1*s())+(Q===1?-.16:0))),P=[0,1,2].map(Q=>S[Q]-R[Q]*(O*.12+q)+(s()-.5)*.22),V=Br(P,G),U=Ft(P.map((Q,ae)=>Q-G[ae]*V));a({at:C,axis:G,normal:U,long:sn(um[0],um[1],s())*f*(L?1.15:1-.16*Xl(F-.45)),wide:sn(.28,.37,s()),seed:s(),bend:sn(.15,.6,s()),fold:sn(.06,.26,s()),out:b,mid:g})}}}var mm=Ft([Xs[0],Xs[1]+.75,Xs[2]]),fx=(e,t)=>{let n=9;for(let o of t)n=Qs(n,Zs((e[0]-o[0])/o[3],(e[1]-o[1])/o[4],(e[2]-o[2])/o[5]));return Js((.9-n)/.34)},ux=(e,t,n)=>{let o=[(e[0]-t[0])/t[3],(e[1]-t[1])/t[4],(e[2]-t[2])/t[5]],a=n?[0,1,2].map(s=>(e[s]-n[s])/n[3]):[0,0,0];return Js(Br(o,mm)*.85+Br(a,mm)*.72,-1,1)},mx=Ft([-.7,.7,-.1]),dx=(e,t)=>Js(Br([0,1,2].map(n=>(e[n]-t[n])/t[n+3]),mx),-1,1),px=(e,t)=>Dr((t*.5+.5)*255)*4+e,oa={along:[0,1,.12,.4,.74,.12,.4,.74,.04,.25,.58,.88,.04,.25,.58,.88],across:[0,0,-.62,-1,-.64,.62,1,.64,-.36,-.9,-.9,-.36,.36,.9,.9,.36]};function hx(e,t){let n=[];for(let o of e)if(o.leafy){let a=n[o.hand]||={s:[0,0,0],n:0,tips:[],lobe:t[o.lobe]},s=o.P.at(-1);for(let r=0;r<3;r++)a.s[r]+=s[r];a.n++,a.tips.push(s)}return n.map(o=>{let a=o.s.map(d=>d/o.n),s=o.lobe,r=Ft([0,1,2].map(d=>(a[d]-s[d])/s[d+3]**2)),i=.3;for(let d of o.tips)i=$a(i,Zs(d[0]-a[0],d[1]-a[1],d[2]-a[2]));return[...a.map((d,h)=>d-r[h]*.22*i-(h===1?.06:0)),i+.06]})}function vx({chains:e,lobes:t,rows:n},o=1){let a=[],s=hx(e,t);e.forEach((w,v)=>{w.leafy&&cx(w,t[w.lobe],s[w.hand],v,_=>{_.seed<=o&&a.push({..._,row:w.row,lobe:t[w.lobe],hand:s[w.hand]})})});let r=a.length,i=Oo[0],d=oa.along.length,h=new Float32Array(r*d*3),m=new Int8Array(r*d*4),c=new Uint16Array(r*d*2),f=new Uint16Array(r*d),l=new Uint32Array(r*i.length),u=new Float32Array((n.length+r)*20);return n.forEach((w,v)=>u.set(w,v*20)),a.forEach((w,v)=>{let{at:_,axis:g,normal:x,long:y,wide:b,bend:S,fold:k}=w,z=Hr(g,x),p=n.length+v,E=p*20,M=fx(w.mid,t);u.set(n[w.row],E),u.set(_,E+12),u.set(g,E+15),u[E+18]=w.seed,u[E+19]=px($a(-1,ux(w.mid,w.lobe,w.hand)-.95*M),$a(-1,dx(w.mid,w.lobe)-.55*M));for(let T=0;T<d;T++){let R=v*d+T,D=oa.along[T],L=oa.across[T],F=S*D,O=Ys(F),H=ta(F),C=y*b*Xl(L),q=Math.sign(L);for(let A=0;A<3;A++)h[R*3+A]=_[A]+y*D*(g[A]*O-x[A]*H*.55)+z[A]*q*C*Ys(k)+x[A]*C*ta(k),m[R*4+A]=Dr(Js((x[A]*O+g[A]*H)*.94-z[A]*q*ta(k),-1,1)*127);c[R*2]=Dr((L*.5+.5)*65535),c[R*2+1]=Dr(D*65535),f[R]=p}for(let T=0;T<i.length;T++)l[v*i.length+T]=v*d+i[T]}),{n:r,position:h,normal:m,uv:c,id:f,index:l,table:u}}function xx({chains:e},t=!1){let n=[],o=[],a=[],s=[],r=[],i=[],d=[],h=[],m=0;for(let c of e){let f=c.P[0][3],l=t?f>.1?9:f>.045?6:f>.016?4:3:f>.1?14:f>.045?9:f>.016?6:3,u=t&&c.leafy?[c.P[0],c.P.at(-1)]:c.P,w=u.length,v=null,_=0;for(let g=0;g<w;g++){let x=u[$a(0,g-1)],y=u[Qs(w-1,g+1)],b=Ft([y[0]-x[0],y[1]-x[1],y[2]-x[2]]);v||(v=Xl(b[1])<.9?[0,1,0]:[1,0,0]);let S=Ft(Hr(b,v)),k=Hr(S,b);v=k,g&&(_+=Zs(u[g][0]-u[g-1][0],u[g][1]-u[g-1][1],u[g][2]-u[g-1][2]));for(let z=0;z<=l;z++){let p=z/l*2*cm,E=Ys(p),M=ta(p),T=u[g][3]*(f>.045?1+.07*ta(3*p+_*1.7)+.05*ta(5*p-_*2.3):1);for(let R=0;R<3;R++){let D=S[R]*E+k[R]*M;n.push(u[g][R]+D*T),o.push(Dr(D*127))}o.push(0),a.push(z/l*2*cm*$a(.05,f)*.97,_*.16),s.push(c.row),r.push(u[g][3]),i.push(36+E*f,9.6+_*1.05+c.row*1.3,M*f)}if(g)for(let z=0;z<l;z++){let p=m+(g-1)*(l+1)+z,E=p+l+1,M=[p,p+1,E,E,p+1,E+1];d.push(...M),f>.02&&h.push(...M)}}m+=w*(l+1)}return{position:Float32Array.from(n),normal:Int8Array.from(o),uv:Float32Array.from(a),id:Uint16Array.from(s),girth:Float32Array.from(r),grain:Float32Array.from(i),near:Uint32Array.from(d),far:Uint32Array.from(h)}}function pm(e,{keep:t,phone:n}){let o=vx(e,t),a=xx(e,n),s=new Ue,r=new Ue,i=(d,h,m,c,f=!1)=>d.setAttribute(h,new we(m,c,f));i(s,"position",a.position,3),i(s,"normal",a.normal,4,!0),i(s,"uv",a.uv,2),i(s,"_tree_id",a.id,1),i(s,"_girth",a.girth,1),i(s,"color",Uint8Array.from({length:a.girth.length*4},(d,h)=>h%4===3?255:Zf[h%4]*255*Jf(a.position[(h>>2)*3+1])),4,!0),i(s,"_grain",a.grain,3),s.setIndex(new we(a.near,1)),i(r,"position",o.position,3),i(r,"normal",o.normal,4,!0),i(r,"uv",o.uv,2,!0),i(r,"_tree_id",o.id,1),r.setIndex(new we(o.index,1));for(let d of[s,r])rm(d,"crown",o.table),d.computeBoundingBox(),d.computeBoundingSphere();return{wood:s,leaf:r,far:new we(a.far,1),box:new Ye(new K(...Zo)).union(s.boundingBox).union(r.boundingBox),leaves:o.n}}var ei=[2,0,8,3,2,9,4,3,10,1,4,11,0,5,12,5,6,13,6,7,14,7,1,15],hm=4.5,vm=2600;function gx(e,t,n,o){let a=e.length/3,s=[],r=new Uint32Array(33),i=n,d=h=>{let m=e[h*3]-t.x,c=e[h*3+1]-t.y,f=e[h*3+2]-t.z;return m*m+c*c+f*f};for(let h=0;h<a;h++){let m=Math.sqrt(d(h))/n;m<1&&r[Math.floor(m*32)+1]++}for(let h=1,m=0;h<33;h++)if(m+=r[h],m>o){i=n*(h-1)/32;break}for(let h=0;h<a;h++)d(h)<i*i&&s.push(h);return s}function xm(e){let t=e.geometry,n=oa.along.length,{rows:o,ids:a}=t.userData.treeRows,s=a.count/n,r=new Float32Array(s*3);for(let f=0;f<s;f++){let l=a.getX(f*n)*20+12;for(let u=0;u<3;u++)r[f*3+u]=o[l+u]}let i=new Ue,d=new we(new Uint32Array(vm*ei.length),1);Object.assign(i.attributes,t.attributes),i.userData={...t.userData,dynamic:!0},i.setIndex(d),i.boundingSphere=t.boundingSphere,i.boundingBox=t.boundingBox,i.setDrawRange(0,0);let h=new Ae(i,e.material),m=new K,c=new K(1e6,0,0);return h.name="leaf rims",h.visible=!1,h.castShadow=!1,h.receiveShadow=e.receiveShadow,h.renderOrder=e.renderOrder,e.add(h),{mesh:h,update(f){if(e.worldToLocal(m.copy(f.position)),m.distanceTo(i.boundingSphere.center)>i.boundingSphere.radius+hm){h.visible=!1,c.x=1e6;return}if(m.distanceToSquared(c)<.04)return;c.copy(m);let l=gx(r,m,hm,vm),u=d.array,w=0;for(let v of l)for(let _ of ei)u[w++]=v*n+_;i.setDrawRange(0,w),h.visible=w>0,d.clearUpdateRanges(),d.addUpdateRange(0,w),d.needsUpdate=!0}}}var Be={keep:.8,least:.4,own:1.14,near:17,far:26,middle:[30.5,9.6,-3],round:[8,13],deep:[4.2,2.2],grown:.08,edge:[.03,.2],clear:[.07,.19]},yx=[...Oo[0],...ei],wx=[0,9,13,9,14,13,9,10,14,10,15,14,10,11,15,11,1,15],bx=[yx,wx,Oo[1],Oo[2]],Wr=12,Kt=256,gt=e=>{let t=String(e);return t.includes(".")?t:t+"."},Yl=e=>{let t=e>>2,n=t%(Kt/2)*2+(e&1);return(Math.floor(t/(Kt/2))*2+(e>>1&1))*Kt+n},Sx=`ivec2(((i>>2)%${Kt/2})*2+(i&1),((i>>2)/${Kt/2})*2+((i>>1)&1))`,Nr=(e,t,n)=>{let o=Math.min(Math.max((n-e)/(t-e),0),1);return o*o*(3-2*o)},_x=`uniform vec3 uLeafView;
float leafSize(vec3 at,float seed,vec3 eye){
  float share=mix(uLeafView.x,${gt(Be.least)},smoothstep(uLeafView.y,uLeafView.z,distance(at,eye))), more=(share-${gt(Be.least)})/${gt(+(Be.keep-Be.least).toFixed(3))};
  return mix(uLeafScale,${gt(Be.own)},more)*(seed<${gt(Be.least)}?1.:clamp((share-seed)/${gt(Be.grown)},0.,1.));
}
`;function Ex(e){let t=Math.max(e-4.6,1.5)+Be.deep[0];return{near:Be.keep+(Be.least-Be.keep)*Nr(Be.near,Be.far,e),from:t,to:t+Be.deep[1]}}var Mx=(e,t)=>e.replace(/^[ \t]*#include <(?!common>)[^>]*>/gm,"").replace("#include <common>",()=>X0.common).replace(/\b(attribute|varying) /g,"")+_x+`
layout(location=0) out highp vec4 A; layout(location=1) out highp vec4 B; layout(location=2) out highp vec4 C; layout(location=3) out highp vec4 D;
uniform sampler2D uLeafRest, uLeafWanted; uniform vec3 uLeafEye; uniform float uLeafFirst;
#define cameraPosition uLeafEye
#define inverseTransformDirection(v,m) (v)
void main(){
  ivec2 c=ivec2(gl_FragCoord.xy);

  if(texelFetch(uLeafWanted,c,0).r<.5){ A=B=C=D=vec4(0.); return; }
  _tree_id=uLeafFirst+float(((c.y>>1)*${Kt/2}+(c.x>>1))*4+(c.y&1)*2+(c.x&1)); vec2 uv=vec2(.5); vec4 rest=texelFetch(uLeafRest,c,0);
  vec3 pivot=_leaf_pivot, anchor=treeAnchor(pivot); mat3 m=trunkRotation(anchor.y)*boughRotation()*shootRotation()*leafMotion(); vec3 now=moveTrunk(moveBranch(pivot),anchor), transformedNormal=m*rest.xyz;
  float w=.5*sqrt(max(.04,1.+m[0][0]+m[1][1]+m[2][2])), size=1.06*leafSize(pivot,_leaf_seed,uLeafEye)*leafUnder(pivot);

  float front=(mix(uLeafView.x,${gt(Be.least)},smoothstep(uLeafView.y,uLeafView.z,distance(pivot,uLeafEye)))-${gt(Be.least)})/${gt(+(Be.keep-Be.least).toFixed(3))};
  size*=mix(1.,smoothstep(${Be.edge.map(gt)},abs(dot(rest.xyz,normalize(uLeafEye-pivot)))),front);

  float half_=(uLeafView.x-${gt(Be.least)})/${gt(+(Be.keep-Be.least).toFixed(3))}, off=4.*half_*(1.-half_)*step(fract(_leaf_seed*91.7),${gt(Be.clear[0])})*smoothstep(.45,.8,canopySkin(pivot));
  now+=off*${gt(Be.clear[1])}*(.5+fract(_leaf_seed*37.3))*normalize(pivot-vec3(${Be.middle.map(gt)}));
  vShCoord=uShMatrix*vec4(now+m*normalize(_leaf_axis)*.12,1.);
${Ol(t,!0).replace(/^\{/,"").replace(/\}\s*$/,"")}
  A=vec4(vec3(m[1][2]-m[2][1],m[2][0]-m[0][2],m[0][1]-m[1][0])/(4.*w),w)*sqrt(size); B=vec4(now-pivot,vLeafLie.w); C=vLeafShade;
  D=vec4(vLeafThrough.x,vLeafOwn.z>1.5?-1.-vLeafThrough.z:vLeafThrough.z,vLeafLie.x,floor(clamp(vLeafOwn.w,0.,1.)*63.)+min(vLeafLie.z*.5,.98));
}
`,kx=`#include <common>
#include <fog_pars_vertex>
attribute float _tree_id; varying vec4 vLeafShade, vLeafThrough, vLeafOwn, vLeafLie;
uniform highp sampler2D uLeafRest, uLeafSeat, uLeafA, uLeafB, uLeafC, uLeafD; uniform float uLeafFirst, uOilLive; uniform vec3 uOilSun;
void main(){
  int i=int(_tree_id-uLeafFirst+.5); ivec2 c=${Sx}; vec4 seat=texelFetch(uLeafSeat,c,0), a=texelFetch(uLeafA,c,0), b=texelFetch(uLeafB,c,0), d=texelFetch(uLeafD,c,0);
  vec3 v=position-seat.xyz, to=seat.xyz-cameraPosition; float away=length(to), ${Pl}, found=step(d.y,-.5); to/=away;
  vec3 transformed=seat.xyz+b.xyz+v*(a.w*a.w-dot(a.xyz,a.xyz))+2.*(a.xyz*dot(a.xyz,v)+a.w*cross(a.xyz,v));
  vLeafShade=texelFetch(uLeafC,c,0); vLeafThrough=vec4(d.x,to.y,found>.5?-1.-d.y:d.y,smoothstep(.30,.88,dot(to,normalize(mix(vec3(.840,.242,.485),uOilSun,uOilLive)))));
  vLeafOwn=vec4(uv.x*2.-1.,uv.y,seat.w+2.*found,floor(d.w)/63.); vLeafLie=vec4(d.z,near,2.*fract(d.w),b.w);
  vec4 mvPosition=modelViewMatrix*vec4(transformed,1.); gl_Position=projectionMatrix*mvPosition;
  #include <fog_vertex>
}
`,gm=(e,t,n)=>{let o=new wo(e,t,n,Xo,ds);return o.magFilter=o.minFilter=vo,o.needsUpdate=!0,o},Ql=new WeakMap;function Zl(e){if(Ql.has(e))return Ql.get(e);let t=zx(e.getContext());return Ql.set(e,t),t}function zx(e){if(!(e.getExtension("EXT_color_buffer_float")||e.getExtension("EXT_color_buffer_half_float"))||e.getParameter(e.MAX_DRAW_BUFFERS)<4)return!1;let t=e.getParameter(e.FRAMEBUFFER_BINDING),n=e.getParameter(e.TEXTURE_BINDING_2D),o=e.createFramebuffer(),a=[];e.bindFramebuffer(e.FRAMEBUFFER,o);for(let r=0;r<4;r++){let i=e.createTexture();a.push(i),e.bindTexture(e.TEXTURE_2D,i),e.texStorage2D(e.TEXTURE_2D,1,e.RGBA16F,4,4),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+r,e.TEXTURE_2D,i,0)}let s=e.checkFramebufferStatus(e.FRAMEBUFFER)===e.FRAMEBUFFER_COMPLETE;e.bindFramebuffer(e.FRAMEBUFFER,t),e.bindTexture(e.TEXTURE_2D,n),e.deleteFramebuffer(o);for(let r of a)e.deleteTexture(r);return s}function ym(e){let t=oa.along.length,n=e.geometry,{rows:o,ids:a}=n.userData.treeRows,s=a.count/t,r=a.getX(0),i=2*Math.ceil(s/(2*Kt)),d=new Float32Array(s*4),h=new Float32Array(Kt*i*4),m=new Float32Array(Kt*i*4),c=Math.ceil(s/Wr),f=new Float32Array(c*4),l=n.attributes.normal;for(let Q=0;Q<s;Q++){let ae=(r+Q)*20+12,oe=Math.hypot(l.getX(Q*t),l.getY(Q*t),l.getZ(Q*t))||1,ee=[o[ae],o[ae+1],o[ae+2],o[ae+6]];d.set(ee,Q*4),h.set(ee,Yl(Q)*4),m.set([l.getX(Q*t)/oe,l.getY(Q*t)/oe,l.getZ(Q*t)/oe,0],Yl(Q)*4)}for(let Q=0;Q<c;Q++){let ae=Q*Wr,oe=Math.min(s,ae+Wr),ee=[0,0,0],se=0;for(let ne=ae;ne<oe;ne++)for(let re=0;re<3;re++)ee[re]+=d[ne*4+re]/(oe-ae);for(let ne=ae;ne<oe;ne++)se=Math.max(se,Math.hypot(d[ne*4]-ee[0],d[ne*4+1]-ee[1],d[ne*4+2]-ee[2]));f.set([...ee,se+.45],Q*4)}let u=new Uint8Array(Kt*i).fill(255),w=new wo(u,Kt,i,F0,Bo);w.needsUpdate=!0;let v=new Ue,_=new we(new Uint32Array(s*30),1);for(let Q of["position","uv","_tree_id"])v.setAttribute(Q,n.attributes[Q]);v.setIndex(_),v.userData.dynamic=!0,v.boundingSphere=n.boundingSphere,v.boundingBox=n.boundingBox,v.setDrawRange(0,0);let g=new Yo(Kt,i,{count:4,type:Wo,format:Xo,minFilter:vo,magFilter:vo,depthBuffer:!1}),[x,y,b,S]=g.textures,k={uLeafRest:{value:gm(m,Kt,i)},uLeafSeat:{value:gm(h,Kt,i)},uLeafWanted:{value:w},uLeafFirst:{value:r},uLeafA:{value:x},uLeafB:{value:y},uLeafC:{value:b},uLeafD:{value:S},uLeafEye:{value:new K},uLeafView:{value:new K}},z=e.material.clone(),p=new yo,E=new j0,M=new Ae(new to(2,2));M.frustumCulled=!1,p.add(M);let T=null,R=!1;z.name="crown view",z.customProgramCacheKey=()=>"crown-view",z.onBeforeCompile=(Q,ae)=>{e.material.onBeforeCompile(Q,ae);let oe=Q.vertexShader.slice(0,Q.vertexShader.indexOf("void main() {"));Object.assign(Q.uniforms,k),T||=new tt({glslVersion:vr,uniforms:Q.uniforms,vertexShader:"void main(){ gl_Position=vec4(position.xy,0.,1.); }",fragmentShader:Mx(oe,`mix(${gt(Ua.phone)},${gt(Ua.view)},(uLeafView.x-${gt(Be.least)})/${gt(+(Be.keep-Be.least).toFixed(3))})`),depthTest:!1,depthWrite:!1,blending:D0}),M.material=T,Q.vertexShader=kx,Q.fragmentShader=`#define LEAF_NEAR
`+Q.fragmentShader};let D=new Ae(v,z);D.name="crown view",D.visible=!1,D.castShadow=!1,D.renderOrder=e.renderOrder,e.add(D);let L=new K,F=new K(1e6,0,0),O=new K,H=new K,C=new Float32Array(c),q=new Uint32Array(c),A=new Uint32Array(66),B=new et,G=new ze,P={mesh:D,paper:g,uniforms:k,on:!1,leaves:0,built:0,update:U};function V(Q){if(!T)return;let ae=Q.getRenderTarget(),oe=Q.autoClear;Q.getViewport(B),Q.getSize(G),Q.autoClear=!1;try{Q.setRenderTarget(g),Q.render(p,E),R=!0}finally{Q.setRenderTarget(ae),Q.autoClear=oe}}function U(Q,ae){e.worldToLocal(L.copy(Q.position));let[oe,ee,se]=Be.middle,ne=Math.hypot(L.x-oe,L.y-ee,L.z-se),re=Ex(ne);if(P.on=!!T&&ne<Be.far,k.uLeafEye.value.copy(L),k.uLeafView.value.set(re.near,re.from,re.to),R||V(ae),!P.on)return F.x=1e6,!1;Q.getWorldDirection(O);let ve=Q.projectionMatrix.elements,Z=ve[5]+7*ve[0];if(L.distanceToSquared(F)<.06&&O.dot(H)>.9962&&Z===P.lens)return P.leaves&&V(ae),!0;F.copy(L),H.copy(O),P.lens=Z,P.built++,Q.updateMatrixWorld();let J=Q.matrixWorldInverse.elements,$=[ve[0],ve[5]].map(te=>{let ie=Math.min(Math.atan(1/te)+.157,1.5);return[Math.cos(ie),Math.sin(ie)]}),N=Math.max(ne-6.5,0),Y=64/13,ce=0;A.fill(0);for(let te=0;te<c;te++){let ie=f[te*4],_e=f[te*4+1],xe=f[te*4+2],Ee=f[te*4+3],Se=Math.hypot(ie-L.x,_e-L.y,xe-L.z);if(C[te]=-1,Se>Ee+1.2){let be=Math.abs(J[0]*ie+J[4]*_e+J[8]*xe+J[12]),De=Math.abs(J[1]*ie+J[5]*_e+J[9]*xe+J[13]),Xe=-(J[2]*ie+J[6]*_e+J[10]*xe+J[14]);if(be*$[0][0]-Xe*$[0][1]>Ee||De*$[1][0]-Xe*$[1][1]>Ee)continue}let Te=Math.min(63,Math.max(0,(Se-N)*Y|0));C[te]=Te,A[Te+1]++}for(let te=0;te<64;te++)A[te+1]+=A[te];let me=A[64];for(let te=0;te<c;te++)C[te]>=0&&(q[A[C[te]]++]=te);let fe=_.array,X=Nr(20,Be.far-.5,ne);P.leaves=0,u.fill(0),w.needsUpdate=!0;for(let te=0;te<me;te++)for(let ie=q[te]*Wr,_e=Math.min(s,ie+Wr);ie<_e;ie++){let xe=d[ie*4+3];if(xe>re.near+.03)continue;let Ee=d[ie*4]-L.x,Se=d[ie*4+1]-L.y,Te=d[ie*4+2]-L.z,be=Math.sqrt(Ee*Ee+Se*Se+Te*Te),De=re.near+(Be.least-re.near)*Nr(re.from,re.to,be-.3);if(xe>De+.012)continue;let Xe=be+(ne-be)*X,$e=xe/De,Qe=Nr(14,21,Xe)+Nr(18,30,Xe),Zt=Qe>$e?Qe-1>$e?3:2:be<Be.round[0]+(Be.round[1]-Be.round[0])*$e?0:1;if(Zt===3&&$e>Vl&&X>.5)continue;let _t=bx[Zt],Gt=ie*t;for(let Jt=0;Jt<_t.length;Jt++)fe[ce++]=Gt+_t[Jt];u[Yl(ie)]=255,P.leaves++}return v.setDrawRange(0,ce),_.clearUpdateRanges(),_.addUpdateRange(0,ce),_.needsUpdate=!0,P.leaves&&V(ae),!0}return P}var wm=`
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
`;var{sin:bm,cos:Jl,tan:Tx,abs:Lx,min:ti,max:Rx}=Math,rt=(e,t,n)=>new K(e,t,n),ja=.3176,oi=[[.0149,.0735],[.1634,.0662],[.3711,.1197]].map(([e,t])=>({y:-.1575,z:e,w:t,t:.0605,l:1.0776})),Sm=[{y:.673,z:-.39,w:.1425,t:.04},{y:.362,z:-.289,w:.1375,t:.039},{y:.106,z:-.208,w:.098,t:.0375}].map((e,t)=>({...e,l:1.063-.004*t})),ln={x:.8797,w:.065,t:.0665,z0:-.237,y:[-.296,.8125]},Dn={x:.858,w:.051,y:-.2602,t:.0423,z:[-.15,.47]},yt={x:.8925,w:.057,t:.0605,top:-.226,foot:-.839,z:[[-.0075,-.373],[.313,.373]],from:-.3},cn={x:.8945,w:.0355,y:-.6145,t:.0585,z:[-.135,.44]},Ax=90,Dx=En;function _m(e=rt(1,1,1),t=!1,n=()=>yt.foot){let{piece:o,bolt:a,mesh:s}=Aa(e,t,Ax),r=rt(1,0,0),i=rt(0,Jl(ja),-bm(ja));oi.forEach((c,f)=>o(1+f,rt(-c.l+.004*f,c.y,c.z),rt(c.l-.003*f,c.y,c.z),rt(0,0,1),c.w,c.t,{r:.014,rows:26,dark:(l,u,w,v)=>{let _=v>.3?f<2:v<-.3?f>0:!1,g=(u+c.t)/(2*c.t);return(_?1-.72*ti(1,g*1.8):1)*(u>0?.72:1)}})),Sm.forEach((c,f)=>o(4+f,rt(-c.l,c.y,c.z),rt(c.l,c.y,c.z),i,c.w,c.t,{r:.014,rows:f?26:46,dark:(l,u,w,v)=>v<-.3&&f<2?.62:v>.3&&f>0?.8:1}));for(let c of[-1,1]){let f=Tx(ja),l=u=>rt(c*ln.x,u,ln.z0-f*1.013*u);o(c>0?7:8,l(ln.y[0]),l(ln.y[1]),r,ln.w,ln.t,{rows:14,r:.013,dark:(u,w,v,_,g)=>((ln.y[0]+ln.y[1])/2+v*Jl(ja)<-.1?.72:1)*(g<-.3||g>.3?1:.94)}),o(c>0?9:10,rt(c*Dn.x,Dn.y,Dn.z[0]),rt(c*Dn.x,Dn.y,Dn.z[1]),r,Dn.w,Dn.t,{rows:8,dark:()=>.62}),yt.z.forEach(([u,w],v)=>{let _=b=>rt(c*yt.x,b,u+w*(yt.from-b)),g=()=>{let b=yt.foot;for(let S=0;S<4;S++)b=Rx(yt.foot-.6,ti(yt.foot,n(c*yt.x,u+w*(yt.from-b))-.05));return b},x=g(),y=_(yt.top).distanceTo(_(x))/2;o(11+v*2+(c>0?0:1),_(yt.top),_(x),r,yt.w,yt.t,{rows:8,r:.013,dark:(b,S,k)=>.66+.34*ti(1,(k+y)/.1)})}),o(c>0?15:16,rt(c*cn.x,cn.y,cn.z[0]),rt(c*cn.x,cn.y,cn.z[1]),r,cn.w,cn.t,{rows:7,r:.01,caps:[0,0],dark:(u,w,v)=>.7+.3*ti(1,(.2875-Lx(v)-.055)/.05)})}let d=0,h=rt(0,bm(ja),Jl(ja));for(let c of[-1,1]){for(let[f,l]of[[0,[0]],[1,[0]],[2,[-.048,.046]]])for(let u of l)a(rt(c*(.872+.006*Dx(d)),oi[f].y+oi[f].t-4e-4,oi[f].z+u),rt(0,1,0),d++);Sm.forEach((f,l)=>{for(let u of l<2?[-.055,.055]:[0])a(rt(c*ln.x,f.y,f.z).addScaledVector(i,u).addScaledVector(h,f.t-4e-4),h,d++)});for(let f of[-.288])for(let[l,u]of yt.z)a(rt(c*(yt.x+yt.w-4e-4),f,l+u*(yt.from-f)),rt(c,0,0),d++);for(let f of[-.119,.426])a(rt(c*(yt.x+yt.w-4e-4),cn.y,f),rt(c,0,0),d++)}let m=s();return m.computeBoundingSphere(),m.boundingBox=new Ye(rt(-1.081,-.841,-.567),rt(1.08,.839,.564)).applyMatrix4(new Le().makeScale(1/e.x,1/e.y,1/e.z)),m}var Em=Da+`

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
`;function Mm(e,t,n,o,a){e.onBeforeCompile=s=>{Object.assign(s.uniforms,{uBenchSun:t,uBenchLive:a,uShMatrix:n.matrix,uShMap:n.map,uShNear:n.near,uShSize:n.size,uShOn:n.on,uShLite:n.lite}),s.vertexShader=`uniform mat4 uShMatrix; uniform vec3 uBenchSun; uniform float uBenchLive; attribute vec4 oak, oakHalf; varying vec3 vBenchNormal; varying vec4 vShCoord, vOak, vOakHalf;
`+s.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
      vBenchNormal=inverseTransformDirection(normalize(normalMatrix*normal),viewMatrix);
      vOak=oak; vOakHalf=oakHalf;
      vec3 benchWorld=(modelMatrix*vec4(position,1.)).xyz;

      float skim=1.-clamp(dot(vBenchNormal,normalize(mix(vec3(.840,.242,.485),uBenchSun,uBenchLive))),0.,1.);
      vShCoord=uShMatrix*vec4(benchWorld+vBenchNormal*mix(.015,.055,skim),1.);`),s.fragmentShader=`uniform vec3 uBenchSun; uniform float uBenchLive; varying vec3 vBenchNormal; varying vec4 vOak, vOakHalf;
`+Em+o+s.fragmentShader.replace("#include <opaque_fragment>",`
      vec3 key=normalize(mix(vec3(.840,.242,.485),uBenchSun,uBenchLive));
      float facing=sceneFacing(vBenchNormal,key);
      shFaces=facing; float visibility=mix(1.,meadowShadow(),uBenchLive);
      float sunlight=facing*visibility;
      vec3 wood=benchOak(vOak,vOakHalf,vBenchNormal,smoothstep(.08,.78,sunlight));

      vec3 around=mix(vec3(.88,.96,.70),vec3(1.38,1.56,1.80),smoothstep(-.6,1.,vBenchNormal.y));
      outgoingLight=wood*mix(.60*around,vec3(1.48),pow(sunlight,1.12))*sceneShadowContrast(sunlight);
      outgoingLight=mix(outgoingLight,vec3(.46,.315,.175)*mix(.50,1.12,max(sunlight,.55*visibility)),.72*benchEdge(vOak,vOakHalf));
      #include <opaque_fragment>`)},e.customProgramCacheKey=()=>"bench-oak-laid"}var{abs:na,sin:ni,cos:km,pow:zm,max:Ka}=Math;function Lm(e){let t=0;for(let n=0;n<e.count;n++){if(na(e.getY(n))>.002)continue;let o=e.getX(n),a=e.getZ(n),s=Et.x[o<0?0:1],r=Et.z[a<0?0:1];na(o-s)>.17||na(a-r)>.13||(e.setX(n,s+(o<0?.082:-.082)),e.setZ(n,r+(a<0?.082:-.082)),t++)}return t&&(e.needsUpdate=!0),t}var Rm={reach:.215,drop:.046},Hx=(e,t)=>Ka(0,1+(e*.83+t*1.17)/Rm.reach);function Am(e,t,n){let r=[],i=[];function d(l,u,w,v,_){let g=l*e*.5,x=u*n*.5,y=na(g),b=na(x),S=.082,k=Ka(0,y-e*.5+S),z=Ka(0,b-n*.5+S),p=1-S/Ka(S,Math.sqrt(k*k+z*z)),E=Math.exp(-10*(g-.034)*(g-.034)),M=zm(Ka(0,u),6),T=(q,A)=>Ka(0,1-na(g-q)/A),R=M*(.023*T(-.49,.094)+.012*T(-.254,.042)+.027*T(.49,.061)+.009*T(.394,.092)),D=.0016*ni(17*g+7*x)+.0012*ni(4*g-22*x+.7),L=zm(na(l),6),F=t*.5-v+D-.007*E-.003*M-R*_-Rm.drop*Hx(g-e*.5,x-n*.5)*(v<.1?1:0),O=.001*km(32*g+3*x)+.001*ni(12*g+7*x),H=g-l*(w+k*p)-l*L*(.006+.003*km(14*x)+.001*ni(19*x+F*74)),C=x-u*(w+z*p)-M*(.006+.01*E+O+R*_*.69);return r.push(H,F,C),r.length/3-1}for(let l=0;l<=16;l++)for(let u=0;u<=36;u++){let w=d(2*u/36-1,2*l/16-1,.034,0,0);!u||!l||(u===1&&l===1||u===36&&l===16?i.push(w-37-1,w-1,w,w-37-1,w,w-37):i.push(w-37-1,w-1,w-37,w-37,w-1,w))}let h=[];for(let l=0;l<36;l++)h.push(l);for(let l=0;l<16;l++)h.push(l*37+36);for(let l=36;l>0;l--)h.push(592+l);for(let l=16;l>0;l--)h.push(l*37);let m=h;for(let[l,u,w]of[[.012,.004,.42],[.003,.013,.94],[0,.029,.81],[-.003,.071,.17],[-.014,.153,0],[-.014,t,0]]){let v=h.map(_=>d(2*(_%37)/36-1,2*Math.floor(_/37)/16-1,l,u,w));for(let _=0;_<v.length;_++){let g=(_+1)%v.length;i.push(m[_],m[g],v[_],m[g],v[g],v[_])}m=v}let c=d(0,0,0,t,0);for(let l=0;l<m.length;l++)i.push(m[l],m[(l+1)%m.length],c);let f=new Ue;return f.setAttribute("position",new mt(r,3)),f.setIndex(i),f.computeVertexNormals(),f}var Tm=e=>`vec3[${e.length}](${e.map(t=>`vec3(${t.map(n=>{let o=String(n);return/\./.test(o)?o:o+"."}).join(",")})`).join(",")})`,Bx=[[-.6,-.16,.34],[-.5,.16,.78],[-.22,-.19,.6],[-.15,.2,.98],[.17,-.17,.42],[.27,.19,.74],[.5,-.12,.92],[.6,.13,.5]],Wx=[[-.62,-.1,.62],[-.4,-.03,.22],[-.33,-.17,.48],[-.08,-.07,.8],[.16,-.16,.3],[.29,-.04,.56],[.5,-.13,.9],[.64,-.05,.34]];function Dm(e){let t=e.onBeforeCompile,n=e.customProgramCacheKey.bind(e);e.map=null,e.vertexColors=!1,e.color.set(16777215),e.onBeforeCompile=o=>{t(o),o.vertexShader=`varying vec3 vStone;
`+o.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vStone=position;`),o.uniforms.uWoodTile=lt,o.uniforms.uCleanDay=ka,o.fragmentShader=Rt+`varying vec3 vStone; uniform float uCleanDay;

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
        const vec3 TREAD[8]=${Tm(Bx)}, FRONT[8]=${Tm(Wx)};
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
      `)},e.customProgramCacheKey=()=>n()+"-limestone"}var Hm=`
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
}`;var Nx=`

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
}`,Px=`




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
bool shutterAt(vec3 p){ return p.z< -7.7&&p.y>2.7&&p.y<4.112&&min(abs(abs(p.x-4.6655)-.857),abs(abs(p.x+1.6345)-.857))<.262; }`;function ai(e,t,n,o,a,s=null,r=!1){e.onBeforeCompile=i=>{Object.assign(i.uniforms,{uGardenSun:t,uGardenLive:a,uShMatrix:n.matrix,uShMap:n.map,uShNear:n.near,uShSize:n.size,uShOn:n.on,uShLite:n.lite}),r&&(i.uniforms.uTimber=Rs(),i.uniforms.uWoodTile=lt,i.vertexShader=`varying vec3 vPlank;
`+i.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vPlank=position;`),i.fragmentShader=`uniform mat4 modelMatrix;
`+La+As+Px+Nx+Rt+Hm+xf+`varying vec3 vPlank;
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
        }`)),r&&(i.uniforms.uGardenBrush=Qo()),s&&(i.uniforms.uSillFlowerDetail={value:s},i.vertexShader=`varying vec2 vSillUv; varying float vSillHeight;
`+i.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
        vSillUv=uv; vSillHeight=position.y;`),i.fragmentShader=`uniform sampler2D uSillFlowerDetail; varying vec2 vSillUv; varying float vSillHeight;
`+i.fragmentShader),i.vertexShader=i.vertexShader.replace("#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )","#if 1"),i.vertexShader=`uniform mat4 uShMatrix; varying vec2 vGardenGround; varying vec3 vGardenNormal; varying vec4 vShCoord;
`+i.vertexShader.replace("#include <project_vertex>",`
      vGardenNormal=inverseTransformDirection(normalize(transformedNormal),viewMatrix);
      vec3 gardenWorld=(modelMatrix*vec4(transformed,1.)).xyz; vGardenGround=gardenWorld.xz;
      vShCoord=uShMatrix*vec4(gardenWorld+vGardenNormal*.025,1.);
      #include <project_vertex>`),i.fragmentShader=`uniform vec3 uGardenSun; uniform float uGardenLive; varying vec2 vGardenGround; varying vec3 vGardenNormal;
`+o+i.fragmentShader.replace("#include <opaque_fragment>",`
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
      #include <opaque_fragment>`)},e.customProgramCacheKey=()=>"garden-paint-v924-"+!!s+"-"+r}var{cos:Ox,sin:ri,PI:Cx}=Math,Fx=1.09;function Bm(){let e=ws({lod:!0}),t=[],n=new $t,o=new $t,a=bo(0,0,0),s=(f,l,u)=>n.set(f).lerp(o.set(l),u),r=[{vertex:0,near:0,far:0}],i=0,d=0;function h(f,l,u=1,w=0,v=0,_=0,g=0){let x=e.point(a.set(f.x+i,f.y-d,f.z),l,u);return t.push(Math.round(127*w),Math.round(127*v),_,Math.round(125*ri(g*19.3))),x}e.grid(3,24,(f,l)=>{h(bo(3.71+1.91*f,Fx+.007*ri(Cx*l)+.0035*ri(41*f+4*l)+.003*Ox(29*l+23*f),-8.178+.332*l),s(4140828,5915949,Math.min(1,l*1.55)),.62+.17*ri(31*f+6*l),2*f-1,l,-85,0)},[3,3]);for(let[f,l]of[[gl,0],[5.838,.043]])r.push(e.mark()),i=f-gl,d=l,n1(e,h,s);let m=e.finish("The boxes under the windows");return m.geometry.setAttribute("floret",new V0(new Int8Array(t),4,!0)),Ix(m,r,e.mark()),m}function Ix(e,t,n){let o=e.geometry,a=o.attributes.position,s=bo(0,0,0),r=bo(0,0,0),{near:i,far:d}=e.userData.lod,h=new Le,m=new Lt;for(let u=0;u<t.length;u++){let w=t[u],v=(t[u+1]??n).vertex;w.box=new Ye;for(let _=w.vertex;_<v;_++)w.box.expandByPoint(s.fromBufferAttribute(a,_));w.box.expandByScalar(.1),w.wide=w.box.clone().expandByScalar(.15)}let c=!1,f=!1,l=null;e.onBeforeRender=(u,w,v)=>{if(o.drawRange.start||o.drawRange.count!==1/0||v.isArrayCamera||o.index!==i&&o.index!==d)return;r.setFromMatrixPosition(v.matrixWorld);let _=o.index===i?"near":"far";_==="near"&&t.every(k=>k.box.getCenter(s).applyMatrix4(e.matrixWorld).distanceToSquared(r)>36)&&(_="far",o.setIndex(d),f=!0),h.multiplyMatrices(v.projectionMatrix,v.matrixWorldInverse).multiply(e.matrixWorld),m.setFromProjectionMatrix(h);let g=0,x=t.length;l||=Ds(new Le);let y=!e.userData.seenThrough?.()&&l.from(s.copy(r).applyMatrix4(h.copy(e.matrixWorld).invert())),b=k=>!m.intersectsBox(k.box)||y&&l.self.hides(k.wide);for(;g<x&&b(t[g]);)g++;for(;x>g+1&&b(t[x-1]);)x--;if(!g&&x===t.length)return;let S=(t[g]??n)[_];o.setDrawRange(S,(t[x]??n)[_]-S),c=!0},e.onAfterRender=()=>{f&&o.setIndex(i),c&&o.setDrawRange(0,1/0),f=c=!1}}function Wm(e){let t=e.onBeforeCompile,n=e.customProgramCacheKey.bind(e);e.onBeforeCompile=o=>{t(o),o.uniforms.uGardenBrush=Qo(),o.uniforms.uWoodTile=lt,o.vertexShader=`attribute vec4 floret; varying vec4 vFloret;
`+o.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vFloret=floret;`),o.fragmentShader=Es+Rt+`varying vec4 vFloret;
`+o.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>

    diffuseColor.rgb=clamp(diffuseColor.rgb,0.,1.5);
    if(vFloret.z<-.1){
      if(vFloret.z>-.5){
        diffuseColor.rgb=woodPaint(diffuseColor.rgb,vFloret.xy,vFloret.w,0.,max(length(dFdx(vFloret.xy)),length(dFdy(vFloret.xy))));
      }else{
        vec4 wash=texture2D(uGardenBrush,vFloret.xy*vec2(2.056,1.29));
        diffuseColor.rgb*=.58+.91*wash.r+.51*wash.g+.41*wash.b;
      }
    }`)},e.customProgramCacheKey=()=>n()+"-window-box"}var Nm=oo.has("house");function Pm(e,t,n,o,a,s,r=!1){let i=d=>new t.Color(...d.map(h=>h/255)).convertSRGBToLinear();e.onBeforeCompile=d=>{Object.assign(d.uniforms,{uTrowelTile:Mr.tile,uTrowelOn:Mr.on,uStackTile:lt,uNoSun:Bt,uStackHour:za,uChimneySun:n,uChimneyLive:s,uChimneyLit:{value:i(r?[103,106,98]:Nm?[152,120,92]:[169,155,128])},uChimneyShade:{value:i(r?[43,47,43]:Nm?[54,41,26]:[49,54,45])},uChimneyMedian:{value:i(r?[147,151,149]:[197,177,151])},uShMatrix:o.matrix,uShMap:o.map,uShNear:o.near,uShSize:o.size,uShOn:o.on,uShLite:o.lite}),d.vertexShader=`uniform mat4 uShMatrix; varying vec4 vShCoord; varying vec3 vChimneyNormal; varying vec3 vChimneyLocal;
`+d.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
   vec3 world=(modelMatrix*vec4(position,1.)).xyz;
   vChimneyLocal=position;
   vChimneyNormal=inverseTransformDirection(normalize(normalMatrix*normal),viewMatrix);
   vShCoord=uShMatrix*vec4(world+vChimneyNormal*.055,1.);`),d.fragmentShader=`uniform vec3 uChimneySun,uChimneyLit,uChimneyShade,uChimneyMedian; uniform float uChimneyLive,uNoSun,uStackHour; varying vec3 vChimneyNormal; varying vec3 vChimneyLocal;
`+tn+(r?"":Xf)+a+d.fragmentShader.replace("#include <opaque_fragment>",`
   vec3 n=normalize(vChimneyNormal);
   vec3 key=normalize(mix(vec3(.840,.242,.485),uChimneySun,uChimneyLive));
   float facing=smoothstep(-.025,.72,dot(n,key))*(1.-.72*uNoSun);
   shFaces=facing; float visibility=mix(1.,meadowShadow(),uChimneyLive);
   vec3 pigment=mix(vec3(1.),clamp(diffuseColor.rgb/uChimneyMedian,vec3(.48),vec3(1.48)),${r?".94":".22"});
   outgoingLight=mix(mix(uChimneyShade,uChimneyLit,.09),uChimneyLit,facing*visibility)*pigment*sceneShadowContrast(facing*visibility);

   outgoingLight*=mix(vec3(1.),mix(vec3(1.75,2.0,2.65)*(.90+.16*n.y),vec3(.80,.84,.98),smoothstep(0.,.08,min(uStackHour,1.-uStackHour))),smoothstep(.25,.8,dot(n.xz,vec2(-.765,-.644)))*(1.-facing*visibility)*uChimneyLive);
   ${r?"":mu+`
   outgoingLight*=stackLime(vChimneyLocal,n,key,facing*visibility,1./gl_FragCoord.w);
   outgoingLight*=mix(vec3(1.),vec3(1.70,1.95,2.45),(1.-facing*visibility)*uChimneyLive*(1.-smoothstep(0.,.08,min(uStackHour,1.-uStackHour))));      // (by day: lime in the shade and not brown wood)`}
   #include <opaque_fragment>`)},e.customProgramCacheKey=()=>"laid-chimney-"+r}var Om=`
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
`;var Cm=`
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
`;var si=4,ii=[128,64],qx=.68,{min:Pr,max:ec}=Math;function Gx(){let[e,t]=ii,n=e*si,o=new Uint8Array(n*t*2),a=977,s=()=>(a=Math.imul(a,1664525)+1013904223>>>0)/4294967296;for(let r=0;r<si;r++){let i=new Float32Array(e*t),d=new Float32Array(e*t),h=26,m=Array.from({length:h},(c,f)=>{let l=(f+.5)/h-.5;return{order:s(),x:.5+.54*l+.05*(s()-.5),h:(1-1.5*l*l)*(.48+.47*s()),lean:.32*l+.14*(s()-.5),w:.01+.007*s(),g:s()}}).sort((c,f)=>c.order-f.order);for(let c of m)for(let f=0;f<t;f++){let l=(f+.5)/t,u=l/c.h;if(u>=1)break;let w=(c.x+c.lean*u*u)*e,v=c.w*e*(1-u**2.2)*(.7+.3*Pr(1,u*4)),_=Pr(1,ec(0,(.06+.84*u)*(.72+.5*c.g)*(.35+.65*c.h/.9)));for(let g=ec(0,Math.floor(w-v-1));g<=Pr(e-1,Math.ceil(w+v+1));g++){let x=Pr(1,ec(0,v+.5-Math.abs(g+.5-w)))*Pr(1,.15+5*u),y=f*e+g;i[y]=i[y]*(1-x)+_*x,d[y]+=(1-d[y])*x}}for(let c=0;c<t;c++)for(let f=0;f<e;f++){let l=(c*n+r*e+f)*2;o[l]=Math.round(255*i[c*e+f]),o[l+1]=Math.round(255*d[c*e+f])}}return o}var tc=null;function qm(){if(tc)return tc;let e=new wo(Gx(),ii[0]*si,ii[1],I0,Bo);return e.wrapS=e.wrapT=ms,e.magFilter=Vt,e.minFilter=Ea,e.generateMipmaps=!0,e.needsUpdate=!0,e.name="sward",tc={value:e}}var oc=.37,Fm=.145,Im=.56,nc=2,Gm=`
uniform sampler2D uSward;
vec2 swardBend(vec2 a){ return .36*abs(fract(a.yx*vec2(.71,.83)+vec2(.2,.7))-.5); }

vec3 sward(vec2 p,vec3 n,vec3 eye,float crest){
  vec2 dx=dFdx(p),dy=dFdy(p); float px=length(abs(dx)+abs(dy)),come=smoothstep(.005,.016,px)*(1.-smoothstep(.24,.62,px));
  if(come<.01)return vec3(1.);
  float far=max(length(eye.xz),.01); vec2 to=eye.xz/far, side=vec2(-to.y,to.x);
  float rate=max(eye.y/far+dot(n.xz,to)/max(n.y,.3),.035), reach=min(${Fm.toFixed(3)}/rate,${(oc*nc).toFixed(3)});

  vec2 q=mat2(.891,.454,-.454,.891)*p, tq=mat2(.891,.454,-.454,.891)*to, sq=vec2(-tq.y,tq.x);
  float lod=max(0.,log2(length(vec2(dot(dx,side),dot(dy,side)))*${(ii[0]/Im).toFixed(1)})+.2), lit=0.,left=1.,sway=2.4*crest,over=smoothstep(.10,.32,rate),tone=.28-.24*over;
  for(int k=${nc-1};k>=0;k--){
    vec2 a=q+tq*((float(k)+.5)*${(1/nc).toFixed(4)}*reach),c=floor((a+swardBend(a))*${(1/oc).toFixed(5)});
    vec3 h=fract(sin(dot(c,vec2(12.71,31.17)))*vec3(43758.55,22578.15,19642.35));
    vec2 v=(c+.5+(h.xy-.5)*.80)*${oc.toFixed(3)}; v-=swardBend(v)+q; float up=dot(v,tq)*rate, size=.70+.55*h.z, y=up/(${Fm.toFixed(3)}*size), x=(dot(v,sq)+.020*y*y*sway)/(${Im.toFixed(3)}*size);
    if(up<=0.||y>=1.||abs(x)>=.5)continue;
    vec2 s=textureLod(uSward,vec2((floor(h.x*3.99)+.5+(h.y>.5?x:-x)*.97)*${(1/si).toFixed(4)},y),min(lod,5.)).rg*smoothstep(1.,.8,y);
    lit+=left*(s.y*.54+.80*s.x)*(1.+tone*(h.y-.5)); left*=1.-s.y; if(left<.03)break;
  }
  float v=mix((lit+left*.54)*${(1/qx).toFixed(4)},1.,.66*over);
  return mix(vec3(1.),v*mix(vec3(.93,1.,1.12),vec3(1.05,1.01,.92),smoothstep(.72,1.35,v))*(1.+crest*vec3(.40,.34,.19)),come);
}
`,Um=`
uniform vec3 uGustDir; uniform float uWindMean; varying float vCrest;
float meadowCrest(vec2 at){
  float along=dot(at,uGustDir.xy),over=dot(at,vec2(-uGustDir.y,uGustDir.x)),run=along-uGustDir.z;
  float crest=.5+.5*sin(.400*run+1.35*sin(.19*over+.6*sin(.05*run))+.8*sin(.083*over-.021*uGustDir.z+1.7));
  return crest*crest*(1.5-.5*crest)*smoothstep(.3,1.2,uWindMean);
}
`;var Xt={half:55,near:200,far:700},Vm={tan:.012,max:.5},li=e=>e.toFixed(4),$m=.85,Or="vec2 shadeWander(vec2 p){return .30*vec2(sin(p.x*1.7+1.9*sin(p.y*.83)),sin(p.y*1.9+1.7*sin(p.x*.71+2.)));}",jm=`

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
// The same of a wider disc, so wide of the map to either side of a place in it (the lake's shade, water.js): asked at its four corners, each of which answers for ${$m.toFixed(2)} m round it. Its

float sceneSureWide(vec3 c,vec2 at,float wide){
 vec2 o=vec2(max(0.,wide-${($m/(2*Xt.half)).toFixed(7)}));bool light=c.z<.99,shade=true;
 for(int i=0;i<4;i++){vec3 cell=sceneCell(at+o);light=light&&cell.z>0.;shade=shade&&c.z-.0038>cell.y;if(o.x==0.||!light&&!shade)break;o=i==1?vec2(o.x,-o.y):-o;}
 return light?1.:shade?0.:-1.;
}
float scenePcf(vec3 c,vec2 slope,float k){float sure=sceneSure(c,slope);return sure<0.?sceneFilter(c,slope,k):sure;}
#ifdef LOOK_SOFT




float sceneSoft(vec3 c,vec2 slope){
 float sure=sceneSure(c,slope);if(sure>=0.)return sure;
 float shK=4096./uShSize.x,texM=${li(2*Xt.half)}/uShSize.x,rFar=${li(Vm.max)}/texM;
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


  float w=mix(dmin,dz/n,.25)*${li(Xt.far-Xt.near)}*${li(Vm.tan)}/texM;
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
`,It=Mn+Es+`
uniform sampler2D uShMap, uShNear;
uniform vec2 uShSize;
uniform float uShOn;
uniform float uShLite;
varying vec4 vShCoord;
${jm}vec3 sceneShadeTint(float lit){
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
`,Xa=`
#ifdef SHADE_AT_POINTS
${Mn}
uniform sampler2D uShMap, uShNear; uniform vec2 uShSize; uniform float uShOn, uShLite; varying float vShade;
${jm}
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
`;function Mo(e,t,n,o,{wind:a=!1,turf:s=!1,glass:r=!1,roof:i=!1,bark:d=!1,soft:h=!1,stiff:m=!1,skim:c=!1,trim:f=!1,returns:l=!1,leafy:u=!1,low:w=!1,houseCentre:v=null,bank:_=null,ground:g=null,sward:x=!1,breeze:y=null}={}){x&&=!!(s&&g&&_&&y);let b=!!e.userData.glints,S=e.onBeforeCompile,k=e.customProgramCacheKey.bind(e);e.onBeforeCompile=z=>{S(z),(s||d||f)&&(z.uniforms.uGardenBrush=Qo()),i&&(z.uniforms.uLimeTile=Ta.lime),i&&(z.uniforms.uWoodTile=lt),z.vertexShader=z.vertexShader.replace("#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )","#if 1"),i&&(z.uniforms.uCleanDay=ka),Object.assign(z.uniforms,{uSceneSun:t,uSceneLive:o,uShMatrix:n.matrix,uShMap:n.map,uShNear:n.near,uShSize:n.size,uShOn:n.on,uShLite:n.lite}),f&&(z.uniforms.uHouseCentre={value:v},z.uniforms.uTimber=Rs()),s&&g&&Object.assign(z.uniforms,g.uniforms),x&&(z.uniforms.uSward=qm(),z.uniforms.uGustDir=y.gust,z.uniforms.uWindMean=y.spd),s&&g&&_&&Object.assign(z.uniforms,{uSea:_.level,uBankTime:_.time,uBankLight:Vf});let p=c&&_;p&&Object.assign(z.uniforms,{uSkimSea:_.level,uSkimTime:_.time});let E=s&&g&&!a;z.vertexShader=(x?Um:"")+(E?`uniform vec4 uHomeFrame; uniform vec2 uHomeHalf, uTreeFoot;
`+Or+`
`:"")+`varying vec2 vSceneGround; varying vec3 vSceneNormal; varying vec3 vSceneWorld;
`+(i?`varying vec3 vRoofLocal, vSlopeNormal;
`:"")+(a?"":`uniform mat4 uShMatrix; varying vec4 vShCoord;
`)+z.vertexShader.replace("#include <project_vertex>",`${i?"vRoofLocal=position; vSlopeNormal=inverseTransformDirection(normalize(normalMatrix*vec3(0.,1.,position.z>-3.52?.886:-.886)),viewMatrix);":""}
   vSceneWorld=(modelMatrix*vec4(transformed,1.)).xyz;
   vSceneGround=vSceneWorld.xz;${x?" vCrest=meadowCrest(vSceneGround);":""}
   vSceneNormal=inverseTransformDirection(normalize(transformedNormal),viewMatrix);
   ${a?"":`vShCoord=uShMatrix*vec4((modelMatrix*vec4(transformed,1.)).xyz+vSceneNormal*${i?".012":c?"mix(.025,.062,1.-clamp(dot(vSceneNormal,uSceneSun),0.,1.))":".025"}${m?"+uSceneSun*.9":""},1.);`}
   ${E?`{
     vec2 d=vSceneGround-uHomeFrame.xy, out_=max(abs(vec2(dot(d,uHomeFrame.zw),dot(d,vec2(-uHomeFrame.w,uHomeFrame.z))))-uHomeHalf,0.);
     vec2 w=shadeWander(vSceneGround)*smoothstep(.9,2.4,length(out_))*smoothstep(1.,3.,distance(vSceneGround,uTreeFoot));
     vShCoord+=uShMatrix*vec4(w.x,0.,w.y,0.); }`:""}
   #include <project_vertex>`),(m||c)&&(z.vertexShader=`uniform vec3 uSceneSun;
`+z.vertexShader),d&&(z.vertexShader=`varying vec3 vWoodRest;
`+z.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
#ifndef WOOD_REST
#define WOOD_REST position
#endif
 vWoodRest=WOOD_REST;`),z.fragmentShader=`varying vec3 vWoodRest;
`+Ux+Vx+gu+yu+wu+xu+z.fragmentShader,z.fragmentShader=z.fragmentShader.replace("#include <colorspace_fragment>",`#include <colorspace_fragment>
 gl_FragColor.a*=1.-barkShine;`),z.uniforms.uBarkTile=Tn.tile,z.uniforms.uBarkOn=Tn.on,z.uniforms.uBarkDusk=Tn.dusk,z.uniforms.uBarkDay=Tn.day,z.uniforms.uBarkHour=Tn.hour);let M=s&&g?`uniform mat4 uShMatrix;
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
   ${s&&g?`


   if(cameraPosition.y<0.&&!gl_FrontFacing&&vSceneWorld.y>.9&&distance(cameraPosition,vSceneWorld)<32.){ gl_FragColor=linearToOutputTexel(vec4(outgoingLight*.55,diffuseColor.a)); return; }`:""}
   vec3 sceneKey=normalize(mix(vec3(.840,.242,.485),uSceneSun,uSceneLive));
   ${d?`{ vec3 skin=normalize(vSceneNormal),look=normalize(vSceneWorld-cameraPosition); if(dot(skin,look)>0.)skin=-skin;
     shFaces=max(sceneFacing(vSceneNormal,sceneKey),smoothstep(-.42,.12,dot(skin,sceneKey))*max(0.,dot(look,sceneKey))); }`:""}
   ${s||d||u||b?"":`shFaces=${i?"max(sceneFacing(vSlopeNormal,sceneKey),sceneFacing(vSceneNormal,sceneKey))":"sceneFacing(vSceneNormal,sceneKey)"};`}
   ${i?"shNear=1.;":""}
   float sceneVisibility=mix(1.,${s&&g?"apronShadow(vSceneGround)":c?"timberShadow()":d||m?"meadowShadowFast()":"meadowShadow()"},uSceneLive);
   ${s?"outgoingLight=sceneMeadowPigment(outgoingLight,vSceneGround);":""}
   ${x?"outgoingLight*=sward(vSceneGround,normalize(vSceneNormal),cameraPosition-vSceneWorld,vCrest);":""}
   ${s&&g?"earthEye=cameraPosition-vSceneWorld;earthHigh=vSceneWorld.y;strawFine=smoothstep(.16,.60,length(fwidth(vSceneGround)));earthSun=mix(1.,sceneVisibility,uSceneLive);outgoingLight=gardenContact(wallFoot(groundDirt(turfDepth(groundPaint(outgoingLight,vSceneGround),vSceneGround,dot(footTraffic(vSceneGround),vec2(.69,.31)),length(fwidth(vSceneGround))),vSceneGround,length(fwidth(vSceneGround))),vSceneGround,length(fwidth(vSceneGround))),vSceneGround);":""}
   ${s&&g?"outgoingLight=campDusk(vSceneGround,sodDusk(vSceneGround,outgoingLight));":""}
   ${s&&g&&_?"outgoingLight=paintBank(outgoingLight,vSceneWorld,length(fwidth(vSceneGround)));":""}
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
      outgoingLight+=rim*(1.-eve)*(.30+1.2*splitBark.g)*vec3(.74,.37,.10); outgoingLight=mix(outgoingLight,barkEdge,barkShine); }`:h?"outgoingLight=mix(outgoingLight,washingLight(outgoingLight,vSceneNormal,vSceneWorld-cameraPosition,sceneKey,sceneVisibility),uSceneLive);":u?`{
      float up=sceneFacing(vSceneNormal,sceneKey);${w?" up=mix(sceneFacing(vec3(0.,1.,0.),sceneKey),up,mix(.25,1.,sceneVisibility));":""}
      vec3 sunlit=sceneSurfaceLight(up,1.)*sceneShadeTint(up);
      vec3 sunk=sceneTurfLight(sceneVisibility)*sceneTurfTint(sceneVisibility)/(sceneTurfLight(1.)*sceneTurfTint(1.));

      float against=max(0.,dot(normalize(vSceneWorld-cameraPosition),sceneKey));
      float through=against*against*against*sceneVisibility;
      outgoingLight*=mix(vec3(1.),sunlit*mix(vec3(1.),sunk,.86)*(1.+through*vec3(.46,.42,.22))${w?"*mix(vec3(1.08,.99,.93),vec3(1.),sceneVisibility)":""},uSceneLive); }`:`outgoingLight *= mix(1.,${s?"sceneTurfLight(sceneVisibility)":"sceneSurfaceLight(sceneFacing(vSceneNormal,sceneKey),sceneVisibility)"},uSceneLive);
      outgoingLight *= mix(vec3(1.),${s?"sceneTurfTint(sceneVisibility)":"sceneShadeTint(sceneFacing(vSceneNormal,sceneKey)*sceneVisibility)"},uSceneLive);
      ${s&&g?"outgoingLight*=mix(vec3(1.),vec3(1.24,.965,.78),earthLaid*(1.-earthSun));      // (V781: earth in shade goes umber; by the grass's own cool tint it was wet cement)":""}`}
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
   ${i?`{

    float hewn=1.-smoothstep(.075,.20,length(fwidth(vRoofLocal.xz)));
    float u=vRoofLocal.x, v=vRoofLocal.y*1.56;
    float facingRoof=sceneFacing(vSceneNormal,sceneKey);
    float oldLight=sceneSurfaceLight(facingRoof,sceneVisibility);
    float face=sceneFacing(vSlopeNormal,sceneKey);
    float planeLight=sceneSurfaceLight(face,sceneVisibility);


    float planarShare=mix(.99,.22,hewn)*uSceneLive;
    outgoingLight*=mix(1.,planeLight/max(oldLight,.01),planarShare);
    ${oo.has("house")?fu:""}

    ${uu}
    { vec3 along=normalize(cross(vec3(0.,1.,0.),vSlopeNormal)), up=cross(vSlopeNormal,along);
      if(uShLite<1.5)outgoingLight*=clay(vec2(u*sign(vSlopeNormal.z),v),vec2(dot(sceneKey,along),dot(sceneKey,up)),oldLight);


      vec3 tn=normalize(vSceneNormal); float turned=(1.-smoothstep(-.06,.22,dot(normalize(vSlopeNormal),sceneKey)))*uSceneLive
        *smoothstep(.01,.10,dot(normalize(cameraPosition-vSceneWorld),normalize(vSlopeNormal)));
      float crown=clamp(dot(tn,normalize(vSlopeNormal)),0.,1.), roll=dot(tn,along);
      float open=mix(smoothstep(.35,1.,crown)*(1.+.55*roll),.72,1.-hewn);
      outgoingLight*=mix(vec3(1.),vec3(1.42,1.20,1.10)+open*vec3(1.10,.92,1.02),turned);
      outgoingLight*=mix(vec3(1.),vec3(1.,1.05,1.45),turned*uCleanDay); }



    if(dot(cameraPosition-vSceneWorld,vSlopeNormal)<0. && vRoofLocal.y>5.1 && abs(vRoofLocal.x-1.466)<6.45)
      outgoingLight=vec3(.03,.016,.012);
   }`:""}
   ${p?"outgoingLight=waterLight(outgoingLight,vSceneWorld,normalize(vSceneNormal),sceneKey,smoothstep(-17.2,-18.6,vSceneWorld.z));":""}
  `,D=r?"vec2 q = vGlassUv;":"#include <opaque_fragment>";z.fragmentShader=(x?`#define TURF_THIN 1.
varying float vCrest;
`:"")+"uniform vec3 uSceneSun; uniform float uSceneLive; varying vec2 vSceneGround; varying vec3 vSceneNormal; varying vec3 vSceneWorld;"+(f?As+" uniform vec3 uHouseCentre;":"")+(i?" varying vec3 vRoofLocal, vSlopeNormal; uniform float uCleanDay;"+Bs+tn+Ms+zf+Rt:"")+(l&&!i?tn:"")+`
`+It+(s&&g?Jo+Cm:"")+(s&&g&&_?$f:"")+(x?Gm:"")+(p?Om:"")+M+T+z.fragmentShader.replace(D,R+D)},e.customProgramCacheKey=()=>k()+"-scene-light-v713b-"+(i?"hw-":"")+(m?"stiff-":"")+(c?"skim-":"")+(u?"leafy-":"")+(w?"low-":"")+(b?"glints-":"")+(x?"sward-":"")+(l?"returns-":"")+[a,s,r,i,d,h,f,!!g,!!(s&&g&&_)].join("-"),e.needsUpdate=!0}function Km(e,t=""){return/home|tree|bench|clothes/.test(e)||/^WEB_HM_(home|bench|clothes|shore)_/.test(t)||/^WEB_Illustrated(Bark|Leaf)/.test(t)||/^WEB_petal_/.test(t)}var ci=`float sceneTurfHill(vec2 q){ return .5+.5*sin(2.3*q.x+1.7*sin(1.1*q.y+.6*q.x))*sin(2.6*q.y-1.4*sin(.9*q.x-.7*q.y)); }
`,Xm=It.slice(It.indexOf("vec3 sceneTurfTint("),It.indexOf("float sceneFacing("));var Ym=`


float sideDabs(vec2 p, float px) {
  vec2 at = (p - vec2(5.35, 1.95)) / vec2(1.75, 1.70); at = vec2(at.x + .30 * at.y, at.y); float heap = exp(-dot(at, at));
  float way = .5 * (hwNoise(p * .9 + vec2(0., 4.)) - .5), cloud = .62 * hwNoise(vec2(p.x * .62 + way, p.y * .95 - way)) + .38 * hwNoise(vec2(p.x * 1.7 + 9., p.y * 2.3 + way));
  return (.032 + .37 * heap) * (.35 + 1.3 * cloud) * smoothstep(.10, .45, p.y);
}
`;var $x=oo.has("house"),Qm={front:4.24,rear:4.28};function Zm(e,t,n,o,a,s,r){let i=h=>new t.Color(...h.map(m=>m/255)).convertSRGBToLinear(),d={uPlasterCenter:{value:new t.Vector3(...n.center)},uPlasterLit:{value:i(n.lit_srgb)},uFrontLit:{value:i(n.front_lit_srgb||n.lit_srgb)},uPlasterShade:{value:i(n.shade_srgb)},uRearShade:{value:i(n.rear_shade_srgb)},uPlasterMedian:{value:i(n.source_median_srgb)},uWearBounds:{value:new t.Vector4(...n.weathered_corners)},uSideTextureStrength:{value:n.side_texture_strength??.22},uGablePaint:{value:e.name.startsWith("WEB_HM_home_plaster_38")?1:0},uGableMedian:{value:i([127,128,110])},uPlasterSun:o,uPlasterLive:r,uWallSun:_n,uNoSun:Bt,uCleanDay:ka,uLimeTile:Ta.lime,uWallTile:lt,uShMatrix:a.matrix,uShMap:a.map,uShNear:a.near,uShSize:a.size,uShOn:a.on,uShLite:a.lite,uHwOpen:Ot.rect,uHwOpenSpan:Ot.span,uHwOpenNo:Ot.no,uHwOpenKind:Ot.kind};Er.sun=o,Er.live=r,e.onBeforeCompile=h=>{Object.assign(h.uniforms,d),h.vertexShader=`uniform mat4 uShMatrix; uniform vec4 uWearBounds; varying float vQuietSide; uniform vec3 uPlasterCenter; varying vec4 vShCoord;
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
      uniform float uPlasterLive,uSideTextureStrength,uGablePaint,uWallSun; uniform vec3 uGableMedian; uniform float uNoSun,uCleanDay; varying float vQuietSide; uniform vec4 uWearBounds; varying vec3 vPlasterWorld,vPlasterNormal,vPlasterLocal; varying float vWallAxis;
`+Bs+Ms+tn+lu+La+Ym+Af+Ll+s.replaceAll("vShCoord.xyz/vShCoord.w","plasterSh.xyz/plasterSh.w")+h.fragmentShader.replace("#include <opaque_fragment>",`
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
      ${cu}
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
        outgoingLight*=mix(vec3(1.),vec3(.990,1.030,1.075),uCleanDay*smoothstep(.35,.85,light)); }

      if(ebb_>0.&&edge_<.45) outgoingLight*=mix(vec3(1.),vec3(.60,.47,.44),ebb_*smoothstep(.0,.35,light)*smoothstep(-.13,.15,(wall>.5?1.:-1.)*max(edge_-.088,0.)+.18*(hwNoise(vec2(vPlasterLocal.z*1.3,3.))-.5)));
      if(cast_>0.) outgoingLight*=castTone(cast_,vPlasterLocal.z);


      outgoingLight=mix(outgoingLight,vec3(.046,.027,.017),behind*longWall*smoothstep(4.44,4.48,vPlasterLocal.z));
      ${$x?`{




        float zb=vPlasterLocal.z, fw=max(.007,fwidth(zb));
        float eaveEdge=mix(mix(${Qm.rear},${Qm.front},front),4.16,smoothstep(.055,.14,fw));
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
      #include <opaque_fragment>`)},e.customProgramCacheKey=()=>"limewash-relief"}var jx={z:.958,top:4.55},Kx={z:.99,top:4.538};function Jm({v:e,tri:t,grain:n}){let o=So[0],a=(o.x[0]+o.x[1])/2,s=9794382,r=7096885,i=(f,l,u,w,v)=>{t(f,l,u,v),t(f,u,w,v)};function d(f,l,u,w,v,_,g,x,y,b,S=!1){let k=E=>[[-1,-1],[1,-1],[1,1],[-1,1]].map(([M,T])=>{let R=M*v/2,D=T*_/2,L=f(l+R,u+D,w+E);return L.uv=S?[D+u,R+l+E,.8]:[R+l,D+u+E,.8],L}),z=k(0),p=k(g);n(E=>E.uv),i(...p,x),i(...z.slice().reverse(),y);for(let E=0;E<4;E++){let M=(E+1)%4;i(z[E],z[M],p[M],p[E],E===2?b:y)}n(null)}function h(f,l){let u=-6.91+.558*l,w=4.218,v=.683*l,_=(z,p=0)=>{let E=.043-p;return[f(u-E,w+p,z),f(u+E,w+p,z),f(u+E,w+.144,z),f(u-E,w+.144,z)]},g=_(.01),x=_(.244),y=_(.25,.005);for(let z of[0,1,3]){let p=(z+1)%4;n(E=>[E.z+v,(z?E.y:E.x)+.59*v,.8]),i(g[z],g[p],x[p],x[z],r),i(x[z],x[p],y[p],y[z],s)}let b=.33*Math.sin(l*2.64);n(z=>{let p=z.x-a-u,E=p/.038+b;return[v+1.6*p,.37*v+.87*(z.y-w)-.016*E*E,.9]});let S=y[0],k=y[3];for(let z=1;z<=4;z++){let p=y[0].clone().lerp(y[1],z/4),E=y[3].clone().lerp(y[2],z/4);i(S,p,E,k,s),S=p,k=E}n(null)}function m(){let f=(l,u,w)=>e(a+l,u,o.hinge[1]+w);for(let l=0;l<23;l++)h(f,l);c(e,jx)}function c(f,{z:l,top:u}){let w=-5.355,v=0;for(;w<8.285;){let _=Math.min(.36+.13*(.5+.5*Math.sin(v*2.39)),8.285-w),g=u+.006*Math.sin(v*1.73),x=.004*Math.sin(v*3.1+.6);d(f,w+_/2,(g+u-.08)/2,l-.03+x,_+.001,g-u+.08,.03,[10324588,10982517,9732452][v%3],8219731,11574396),w+=_,v++}d(f,1.465,u-.041,l-.1,13.2,.16,.012,3023128,3023128,3023128)}return{porch:m,rear:()=>c((f,l,u)=>e(2.93-f,l,-7.025-u),Kx)}}function ed(e){for(let t=0;t<e.count;t++){let n=e.getZ(t),o=e.getY(t),a=Math.min(5.36-.8167*n,11.108+.8167*n)-.085;o>a&&o>4.3&&e.setY(t,a)}}var fn={y:[4.25,4.48],z:[-8.11,-7.76],x:[-4.89,7.82]},Ya={v:.508,height:.056,run:.42};function td(e){let{position:t,uv:n}=e.attributes,o=e.index,a=new Set,s=new Set;for(let i=0;i<o.count;i+=3){let d=[o.getX(i),o.getX(i+1),o.getX(i+2)],h=d.every(m=>(t.getX(m)<-4.95||t.getX(m)>7.87)&&t.getY(m)>4.3&&n.getY(m)>.74&&n.getY(m)<.775);d.forEach(m=>(h?a:s).add(m))}let r=0;for(let i of a)if(!s.has(i)){let d=t.getX(i),h=t.getY(i),m=t.getZ(i),c=h+.8167*Math.abs(m+3.5125)-8.057,f=Math.min(1,Math.max(0,d<0?-4.98-d:d-7.91)/.4);n.setXY(i,m*Ya.run,Ya.v+Ya.height*Math.min(1,Math.max(0,f>.9?.5+c*3.2:f*.5))),r++}return{count:r,shared:a.size-r}}function od(e){let{position:t,uv:n}=e.attributes,o=e.index,a=f=>{let l=t.getX(f),u=t.getY(f),w=t.getZ(f);return(l<fn.x[0]||l>fn.x[1])&&u>fn.y[0]&&u<fn.y[1]&&w>fn.z[0]&&w<fn.z[1]},s=f=>t.getX(f)>7.89&&t.getY(f)>.004&&t.getY(f)<.09&&t.getZ(f)>-5.85&&t.getZ(f)<-4.57,r=f=>t.getX(f)>7.88&&t.getX(f)<7.915&&t.getZ(f)>.705&&t.getZ(f)<.74&&t.getY(f)>3.9&&t.getY(f)<4.74,i=new Set,d=new Set,h=0,m=0;for(let f=0;f<o.count;f+=3){let l=[o.getX(f),o.getX(f+1),o.getX(f+2)];if(l.every(s)){for(let w=1;w<3;w++)o.setX(f+w,l[0]);h++}if(l.every(r)){for(let w=1;w<3;w++)o.setX(f+w,l[0]);m++}let u=l.every(a)?i:d;l.forEach(w=>u.add(w))}let c=0;for(let f of i)if(!d.has(f)){let l=t.getX(f),u=t.getY(f),w=t.getZ(f);n.setXY(f,(l+w)*Ya.run,Ya.v+Ya.height*(u-fn.y[0])/(fn.y[1]-fn.y[0])),c++}return{count:c,shared:i.size-c,planks:h,ribbons:m}}function nd(e,t,n,o=[],a=!1){let s=(g,x,y)=>new e.Vector3(g,x,y),r=[],i=[],d=[],h=null;function m(g,x,y,b){let S=new e.Color(b);for(let k of[g,x,y])r.push(k.x,k.y,k.z),i.push(S.r,S.g,S.b),h?d.push(...h(k)):d.push(0,0,0)}function c(g,x,y,b){let S=x.clone().sub(g).normalize(),k=S.clone().cross(Math.abs(S.z)<.9?s(0,0,1):s(0,1,0)).normalize(),z=S.clone().cross(k),p=E=>k.clone().multiplyScalar(y*Math.cos(E*Math.PI/3)).addScaledVector(z,y*Math.sin(E*Math.PI/3));for(let E=0;E<6;E++){let M=p(E),T=p(E+1),R=g.clone().add(M),D=x.clone().add(M),L=g.clone().add(T),F=x.clone().add(T);m(R,L,D,b),m(L,F,D,b),m(x,D,F,b)}}function f(g){let x=new e.BufferGeometry;x.setAttribute("position",new e.Float32BufferAttribute(r,3)),x.setAttribute("color",new e.Float32BufferAttribute(i,3)),x.computeVertexNormals(),x.computeBoundingBox(),x.computeBoundingSphere();let y=new e.MeshBasicMaterial({vertexColors:!0,side:e.DoubleSide});x.setAttribute("mill",new e.Float32BufferAttribute(d,3)),y.customProgramCacheKey=()=>"painted-sills",y.onBeforeCompile=S=>{S.uniforms.uWoodTile=lt,S.vertexShader=`attribute vec3 mill; varying vec3 vMill;
`+S.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vMill=vec3(mill.xy,mill.z*mix(.12,1.,smoothstep(-.8,-.3,normal.y)));      // (hardly any brush on an underside: its pale coat was a smear in the deepest shade)`),S.fragmentShader=Rt+`varying vec3 vMill;
`+S.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>

        float pxMill=max(length(dFdx(vMill)),length(dFdy(vMill))); vec3 oldWood=woodPaint(diffuseColor.rgb*vec3(1.55,1.46,1.26),vMill.xy,0.,.30,pxMill);
        vec3 worn=oldWood*vec3(.70,.60,.50); float mid=max(dot(diffuseColor.rgb,vec3(.62,.60,.22)),.004); worn*=clamp(pow(max(dot(worn,vec3(.36,.52,.12)),.0005)/mid,.75)*1.12,.22,1.45);
        oldWood=mix(worn,oldWood,smoothstep(.010,.045,pxMill));
        diffuseColor.rgb=mix(diffuseColor.rgb,oldWood,vMill.z);`)},t(y),Pa(y);let b=new e.Mesh(x,y);return b.name=g,b.userData.doorHardware=!1,b.userData.houseWarp=!0,b.userData.keepPainted=!0,b.receiveShadow=!0,n.add(b),b}let l=g=>{let x=g.geometry.boundingBox;return x.max.x-x.min.x<x.max.z-x.min.z?"gable":x.min.z>-3.52?"front":"rear"},u=0;function w(g,x,y,{door:b,pair:S,wall:k,underEave:z,sunk:p=0}){let E=x/2,M=y/2,T=b?.092:.066,R=[4601385,11045210,7760717,11835493,5589042];function D(H,C,q,A,B,G,P,V=R){let U=B/2,Q=Math.min(.011,U*.42),ae=[[-U,G],[-U,P-Q],[-U+Q,P],[U-Q,P],[U,P-Q],[U,G]],oe=++u*.381;function ee(re){return ae.map(([ve,Z])=>{let J=H?g(C+ve,q+re,Z):g(C+re,q+ve,Z);return J.boardUV=[re+oe,ve+Z*.46+oe*.37,1],J})}let se=ee((H?-1:1)*A/2),ne=ee((H?1:-1)*A/2);h=re=>re.boardUV;for(let re=0;re<5;re++)m(se[re],se[re+1],ne[re],V[re]),m(ne[re],se[re+1],ne[re+1],V[re]),re>0&&re<5&&(m(se[0],se[re],se[re+1],6047541),m(ne[0],ne[re],ne[re+1],7559744));h=null}let L=[3615524,7821113,5325358,8874305,4272676],F=E+(b?.006:-.025),O=2*(F+T);for(let H of[-1,1]){let C=H*(F+T/2);D(!0,C,0,y,T,-.028,.053-p),D(!0,H*(F+.008),0,y,.016,.049,.067,L);for(let q of[M-.072,.082-M])c(g(C,q,.05),g(C,q,.058),.007,5193004)}if(z)k==="front"?(D(!1,0,M+.028,O,.056,-.026,.065),u+=2,D(!1,0,M+.064,O+.056,.022,.008,.094,L)):(u+=3,D(!1,0,M+.069,O+.104,.022,.008,.118,L));else{if(D(!1,0,M+.031,O,.062,-.026,.064),D(!1,0,M+.069,O+.044,.018,-.019,.077,L),D(!1,0,M+.095,O+.106,.034,-.025,b?.16:.108),S&&D(!0,0,0,y,.082,-.012,.063),b||S)return;D(!1,0,M+.117,O+.119,.013,.008,.116,L)}for(let H of[-M*.685,M*.67]){let C=F-.011;c(g(C,H-.042,.071),g(C,H+.042,.071),.012,5784622),c(g(C,H+.028,.071),g(C,H+.043,.071),.013,12095838)}if(k==="front"){D(!1,0,-M-.026,O,.055,-.026,.053);return}D(!1,0,-M-.063,O-.071,.072,-.032,.054,L),D(!1,0,-M-.015,O+.102,.049,-.036,.157),D(!1,0,-M-.047,O+.067,.017,.021,.135,L);for(let H of[-1,1]){let C=H*(E-.053),q=[[-.055,.04],[-.055,.13],[-.082,.13],[-.11,.084],[-.178,.061],[-.178,-.016]],A=P=>q.map(([V,U])=>g(C+P*.025,V-M,U)),B=A(-1),G=A(1);for(let P=1;P<B.length;P++)m(B[P-1],G[P-1],B[P],5323305),m(G[P],G[P-1],B[P],6769974),P>1&&(m(B[0],B[P-1],B[P],5654063),m(G[0],G[P-1],G[P],8480330))}}let v=Jm({v:s,tri:m,grain:g=>{h=g}}),_={};for(let g of[...o].sort((x,y)=>l(x).localeCompare(l(y)))){let R=function(L,F,O,H,C){let q=O*.5,A=[[-H,-.003],[-H,C-.005],[-H*.65,C],[H*.65,C],[H,C-.005],[H,-.003]],B=A.map(([V,U])=>L?T(F+V,-q,U):T(-q,F+V,U)),G=A.map(([V,U])=>L?T(F+V,q,U):T(q,F+V,U)),P=L?[5850677,11963478,8875340,7689017,4732968]:[4732968,6900789,9466704,13609586,9598543];for(let V=0;V<5;V++)m(B[V],B[V+1],G[V],P[V]),m(G[V],B[V+1],G[V+1],P[V])},x=l(g),y=_[x]??={start:r.length/3,count:0};if(!y.count&&a&&x!=="gable"){x==="front"?v.porch():v.rear();let L=So[x==="front"?0:1];w((F,O,H)=>s((L.x[0]+L.x[1])/2+L.side*F,(L.y[0]+L.y[1])/2+O,L.hinge[1]+L.side*H),L.x[1]-L.x[0],L.y[1]-L.y[0],{door:!0,sunk:x==="rear"?.035:0})}let b=g.geometry.boundingBox,S=b.getCenter(s()),k=b.getSize(s()),z=k.z>k.x,p=z?s(Math.sign(S.x-1.47),0,0):s(0,0,Math.sign(S.z+3.52)),E=s(0,1,0).cross(p),M=Math.max(k.x,k.z),T=(L,F,O)=>S.clone().addScaledVector(E,L).addScaledVector(p,O).setY(S.y+F);c(T(-.038,.005,.036),T(.022,.005,.036),.009,6705206),c(T(.018,.005,.036),T(.03,.028,.04),.01,11962696),R(!0,0,.94*k.y,.016*M,.026),R(!1,0,.91*M,.009*k.y,.02);for(let L of[-1,1])R(!0,L*.452*M,.94*k.y,.012*M,.022),R(!1,L*.462*k.y,.92*M,.008*k.y,.023);x==="rear"&&S.y<2.4&&S.x>3?S.x<4.666&&w((L,F,O)=>T(L-M*.5,F,O),2*M,k.y,{pair:!0}):w(T,M,k.y,{wall:x,underEave:!z&&S.y>2.4}),y.count=r.length/3-y.start}r.length&&(f("window_beads").userData.sashRanges=_)}var{sin:ko,cos:aa,PI:Co,min:Qa,max:fi,hypot:ad}=Math,ac=2*Co,id=100,ld=200,Xx={wood:0,arris:1,end:2,iron:3,pane:4,turned:5,brass:6,dark:7,lamp:8,copper:9,sill:10},Fe=Xx,rc={front:{planks:[.212,.222,.236,.216,.206],straps:[.232,1.285],ledge:.062,light:{a:.546,y:1.056,w:.104,tall:0},hand:[.962,.8],ring:!0,pale:[.59,.388,.184],deep:[.328,.178,.068]},rear:{planks:[.214,.226,.22,.232,.208],straps:[.268,1.622],ledge:.066,light:{a:.55,y:1.332,w:.118,tall:.15},hand:[.968,.985],ring:!1,pale:[.455,.228,.094],deep:[.232,.098,.038]}},cd=e=>[e.x[1]-e.x[0],e.y[1]-e.y[0]];function fd(e,t){let[n,o]=cd(t),a=(h,m,c)=>[t.x[0]+h,t.y[0]+m,t.hinge[1]+t.side*c],s=[],r=e.count;e.shift=h=>{let m=a(...h);return s.push(m),m};function i(h,m){let c=e.index.length,f=a(...h);m();let l=0;for(let u=c;u<e.index.length;u+=3){let[w,v,_]=[0,1,2].map(g=>s[e.index[u+g]-r].map((x,y)=>x-f[y]));l+=w[0]*(v[1]*_[2]-v[2]*_[1])+w[1]*(v[2]*_[0]-v[0]*_[2])+w[2]*(v[0]*_[1]-v[1]*_[0])}if(l<0)for(let u=c;u<e.index.length;u+=3){let w=e.index[u+1];e.index[u+1]=e.index[u+2],e.index[u+2]=w}}function d(h,[m,c],f,l,{r:u=.005,id:w=1,kind:v=Fe.wood,edges:_=[v,v],rows:g=4,dip:x=0,ends:y=!0}={}){let b=(f[0]+f[1])/2,S=(f[1]-f[0])/2,k=(m+c)/2,z=(D,L)=>x&&L>b?x*fi(0,1-((D-k)/(.4*(c-m)))**2)**2:0,p=(D,L,F)=>{let O=L-z(D,L);return h==="y"?[L,D,F]:[D,O,F]},E=u>0,M=E?[[[f[0]+u,l[1]],[f[1]-u,l[1]],v],[[f[1]-u,l[1]],[f[1],l[1]-u],Fe.arris],[[f[1],l[1]-u],[f[1],l[0]+u],_[1]],[[f[1],l[0]+u],[f[1]-u,l[0]],Fe.arris],[[f[1]-u,l[0]],[f[0]+u,l[0]],v],[[f[0]+u,l[0]],[f[0],l[0]+u],Fe.arris],[[f[0],l[0]+u],[f[0],l[1]-u],_[0]],[[f[0],l[1]-u],[f[0]+u,l[1]],Fe.arris]]:[[[f[0],l[1]],[f[1],l[1]],v],[[f[1],l[1]],[f[1],l[0]],_[1]],[[f[1],l[0]],[f[0],l[0]],v],[[f[0],l[0]],[f[0],l[1]],_[0]]],T=([D,L])=>[Qa(f[1]-u,fi(f[0]+u,D)),Qa(l[1]-u,fi(l[0]+u,L))],R=E?[[m,m+u,1,0],[m+u,c-u,g],[c-u,c,1,1]]:[[m,c,g]];e.id=w,i(p(k,b,(l[0]+l[1])/2),()=>{for(let[D,L,F]of M)for(let[O,H,C,q]of R)e.net(C,1,(A,B)=>{let G=[D[0]+(L[0]-D[0])*A,D[1]+(L[1]-D[1])*A],P=O+(H-O)*B;(q===0&&B===0||q===1&&B===1)&&(G=T(G)),e.put(p(P,...G),P-k,G[0]-b,q===void 0?F:Fe.arris)});if(y)for(let D of[m,c])e.net(1,1,(L,F)=>e.put(p(D,f[0]+u+L*2*(S-u),l[0]+u+F*(l[1]-l[0]-2*u)),L*2*S,F*(l[1]-l[0]),Fe.end));if(y){let D=e.index.length;for(let L=D-6;L<D;L+=3){let F=e.index[L+1];e.index[L+1]=e.index[L+2],e.index[L+2]=F}}})}return{W:n,H:o,at:a,solid:i,stock:d}}function rd(e,t,n){let{a:o,y:a,w:s,tall:r}=e,i=s+n;if(!r)return Array.from({length:t+1},(m,c)=>[o+i*aa(c/t*ac),a+i*ko(c/t*ac)]);let d=Array.from({length:t-5},(m,c)=>[o+i*aa(c/(t-6)*Co),a+.04+i*ko(c/(t-6)*Co)]),h=a-r-n;return[...d,d.at(-1),[o-i,h],[o-i,h],[o+i,h],[o+i,h],d[0]]}function Yx(e,t,n){let o=rc[t.id],{W:a,H:s,solid:r,stock:i}=fd(e,t),d=-hl,h=0;o.planks.forEach((v,_)=>{let g=_===o.planks.length-1,x=g?a:h+v,y=.0011*ko(_*2.4+1);i("y",[.004,s],[h,x],[d-y,y],{r:n?.0058:0,id:_+1,edges:[_?Fe.dark:Fe.wood,g?Fe.wood:Fe.dark],rows:4}),h=x});for(let[v,_]of o.straps.entries()){i("a",[.046,a-.046],[_-o.ledge,_+o.ledge],[d-.03,d+.001],{r:n?.009:0,id:8+v,rows:4});let g=[[0,.01806],[.012,.02494],[.04,.02451],[.08,.02107],[.128,.01591],[.162,.01075],[.172,.00903],[.18,.01161],[.1888,.01935],[.1984,.02451],[.2088,.02236],[.2192,.01419],[.2288,.005332],[.2336,688e-6]],x=n?g:g.filter((y,b)=>[0,1,4,6,9,11,13].includes(b));if(e.id=20+v,r([.11,_,-.002],()=>{for(let y=0;y<(n?4:1);y++)e.net(x.length-1,1,(b,S,k,z)=>{let[p,E]=x[z],M=Qa(.0042,E*.45),T=.0062-.0016*p/.23,R=n?[[-E,-.002],[-E+M,T],[0,T+(p>.176?.0036:.0012)],[E-M,T],[E,-.002]][y+k]:[k?E:-E,.005];e.put([p,_+R[0],R[1]],p,R[0],Fe.iron)})}),r([0,_,0],()=>e.turned([0,_,0],[0,1,0],n?[[-.071,0],[-.065,.0105],[-.057,.007],[-.055,.0128],[-.019,.0128],[-.019,.0116],[.019,.0116],[.019,.0128],[.055,.0128],[.057,.007],[.065,.0105],[.071,0]]:[[-.066,0],[-.066,.012],[.066,.012],[.066,0]],Fe.iron,n?8:5)),n)for(let y of[.046,.118])r([y,_,.004],()=>e.turned([y,_,.004],[0,0,1],[[0,.0088],[.0048,.007],[.007,0]],Fe.iron,7));if(n)for(let y=0;y<5;y++){let b=.105+y*(a-.21)/4;r([b,_,d-.029],()=>e.turned([b,_,d-.029],[0,0,-1],[[0,.008],[.0046,0]],Fe.iron,6))}}let{light:m}=o,c=n?m.tall?30:28:14;for(let[v,_]of[[.001,1],[d-.001,-1]]){e.id=30+_;let g=n?[[0,0],[0,.0175],[.005,.0228],[.0115,.0232],[.0185,.0155],[.026,.0133],[.0315,0]]:[[0,0],[.004,.022],[.022,.02],[.0315,0]],x=0,y=g.map(([z])=>rd(m,c,z));r([m.a,m.y,v],()=>e.net(g.length-1,y[0].length-1,(z,p,E,M)=>{E||(x=M?x+ad(g[M][0]-g[M-1][0],g[M][1]-g[M-1][1]):0),e.put([...y[M][E],v+_*g[M][1]],z*(m.tall?1.05:.75),x,Fe.turned)}));let b=rd(m,c,.001),S=v+_*.003;r([m.a,m.y,v-_*.02],()=>{let z=e.put([m.a,m.y,S],0,0,Fe.pane),p=b.map(([E,M])=>e.put([E,M,S],E-m.a,M-m.y,Fe.pane));for(let E=1;E<p.length;E++)e.index.push(z,p[E-1],p[E])});let k=(z,p,E)=>i(z,p,[E-.0055,E+.0055],_>0?[S-.002,S+.0105]:[S-.0105,S+.002],{r:n?.003:0,id:40,kind:Fe.turned,rows:1,ends:!1});m.tall?(k("y",[m.y-m.tall,m.y+.04+m.w],m.a),k("a",[m.a-m.w,m.a+m.w],m.y+.012)):(k("y",[m.y-m.w,m.y+m.w],m.a),k("a",[m.a-m.w,m.a+m.w],m.y))}let[f,l]=o.hand;for(let[v,_]of[[.001,1],[d-.001,-1]]){e.id=50;let g=(x,y)=>1+(y<.45?(o.ring?.115:.05)*aa((o.ring?4:6)*x):0);if(r([f,l,v],()=>e.turned([f,l,v],[0,0,_],n?[[0,.046],[.0034,.046],[.0062,.041],[.008,.029],[.0145,.0212],[.0205,.0195]]:[[0,.046],[.006,.04],[.0205,.019]],Fe.iron,n?20:8,g)),n){let x=l-.118;r([f,x,v],()=>e.turned([f,x,v],[0,0,_],[[0,.026],[.0028,.025],[.004,.021],[.0044,0]],Fe.iron,18,y=>1/ad(aa(y)/.62,ko(y)/1.25)*1)),r([f,x,v],()=>e.turned([f,x+.006,v+_*.0046],[0,0,_],[[0,.0058],[2e-4,0]],Fe.dark,10)),r([f,x,v],()=>e.net(1,1,(y,b)=>e.put([f+(y-.5)*(.004+.004*(1-b)),x-.013+b*.018,v+_*.0048],0,0,Fe.dark)))}if(e.id=50+id,r([f,l,v+_*.019],()=>e.turned([f,l,v+_*.019],[0,0,_],n?[[0,.0165],[.006,.0165],[.0085,.0145],[.0165,.0162],[.0245,.013],[.028,0]]:[[0,.016],[.026,.012],[.028,0]],Fe.iron,n?12:6)),o.ring){let y=n?20:10,b=Array.from({length:y+1},(S,k)=>{let z=k/y*ac+Co/2;return[f+.046*aa(z),l-.046+.006+.046*ko(z),v+_*(.03-.012*(1-ko(z)))]});r([f,l-.046,v+_*.03],()=>e.cord(b,S=>.0056+.0026*ko(Co*S)**4,Fe.iron,n?6:4,null,[0,0,1]))}else{let x=n?15:6,y=Array.from({length:x+1},(b,S)=>{let k=S/x,z=fi(0,k-.8)/.2;return[f-.15*Qa(k/.8,1)-.013*ko(z*Co*.9),l+.01*ko(k*Co)-.005*k-.016*(1-aa(z*Co*.9)),v+_*(.034+.01*ko(Qa(1,k*2.2)*Co/2))]});r([f-.07,l,v+_*.04],()=>e.cord(y,b=>b<.001||b>.999?4e-4:.0118-.0052*b+.0022*ko(Co*Qa(1,b/.8))**2,Fe.iron,n?8:5,b=>1+.16*aa(2*b),[0,0,1]))}}let u=d-.003,w=l+.064;if(i("a",[a-.315,a-.031],[w-.0085,w+.0085],[u-.0085,u],{r:n?.0022:0,id:60+ld,kind:Fe.iron,rows:2}),e.id=61,n){r([a-.315,w,d],()=>e.turned([a-.305,w,d],[0,0,-1],[[0,.017],[.0125,.017],[.0155,.013],[.0165,0]],Fe.iron,12));let v=a-.165;r([v,w+.012,d-.008],()=>e.cord([[v,w-.024,d+.002],[v,w-.024,d-.012],[v,w-.016,d-.0185],[v,w+.032,d-.0185],[v,w+.04,d-.012],[v,w+.04,d+.002]],.0048,Fe.iron,6,null,[1,0,0]))}}function Qx(e,t,n){let o=rc[t.id],{W:a,solid:s,stock:r}=fd(e,t),i=-hl,d=o.hand[1]+.064;r("a",[-.055,a+.055],[-.052,-.0015],[-.118,t.side>0?.03:.034],{r:n?.008:.004,id:70,kind:Fe.sill,rows:n?16:6,dip:n?.0085:.006}),n&&(e.id=71,r("y",[d-.038,d+.034],[a-.0275,a-.024],[i-.036,i-.004],{r:.001,id:71,kind:Fe.iron,rows:1}),r("y",[d-.02,d-.009],[a-.04,a-.026],[i-.03,i-.003],{r:.002,id:71,kind:Fe.iron,rows:1}),s([a-.038,d,i-.016],()=>e.cord([[a-.036,d-.014,i-.016],[a-.043,d-.008,i-.016],[a-.046,d+.006,i-.016]],m=>.0045-.0015*m,Fe.iron,5,null,[0,0,1])));let h=wr[t.id];e.shift=m=>m,Hf(e,h,t.side,n)}function ud(e,t,n){let o=_s();t(o,e,!0);let a=o.index.length;t(o,e,!1);let s=o.geometry(),r=s.index.array,i=new we(r.slice(0,a),1),d=new we(r.slice(a),1);return s.setIndex(i),s.computeBoundingBox(),s.computeBoundingSphere(),{geometry:s,lod:{near:i,far:null,on:"near",fine:[{error:n,index:d}]}}}var Zx=e=>ud(e,Yx,.006),Jx=e=>ud(e,Qx,.006),e3=`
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
${Bf}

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

`;function sd(e,t,n,o,a=null,s={}){let r=rc[e.id],[i,d]=cd(e),h=wr[e.id],m=(w,v,_,g)=>({value:new et(w,v,_,g)}),c=new co({name:n?"door "+e.id+" still":e.paint}),f={uDoorAt:m(e.x[0],e.y[0],e.hinge[1],e.side),uDoorSize:{value:new ze(i,d)},uDoorLight:m(r.light.a,r.light.y,r.light.w,r.light.tall),uDoorHand:m(...r.hand,r.ring?1:0,r.ledge),uDoorStraps:{value:new ze(...r.straps)},uDoorPale:{value:new K(...r.pale)},uDoorDeep:{value:new K(...r.deep)},uDoorLamp:{value:new K(h.x,h.y,h.z)},uDoorMoves:o,uDoorHome:{value:new Le},uWindowSky:{value:null},uSkyShift:{value:0},uSkyNear:{value:0},...s};c.onBeforeCompile=w=>{a&&(a.updateWorldMatrix(!0,!1),f.uDoorHome.value.copy(a.matrixWorld).invert()),Object.assign(w.uniforms,f,{uWoodTile:lt}),w.vertexShader=`attribute vec3 made; attribute float own; uniform vec4 uDoorAt; uniform vec2 uDoorSize; uniform vec4 uDoorHand; uniform vec3 uDoorMoves; varying vec4 vDoor; varying vec3 vDoorP, vDoorN, vDoorEye, vDoorWorld;
vec3 drTurn(vec3 v,float a){ float s=sin(a),c=cos(a); return vec3(c*v.x-s*v.y,s*v.x+c*v.y,v.z); }
`+w.vertexShader.replace("#include <beginnormal_vertex>",`#include <beginnormal_vertex>
      float drPart=own<50.?0.:own<${id}.?0.:own<${ld}.?1.:2.;
      float drAngle=drPart<.5?0.:drPart<1.5?uDoorMoves.y*(uDoorHand.z>.5?-.95:.50):uDoorMoves.y*.20;
      if(drPart>.5)objectNormal=drTurn(objectNormal,drAngle);`).replace("#include <begin_vertex>",`#include <begin_vertex>
      vDoorP=vec3(position.xy-uDoorAt.xy,(position.z-uDoorAt.z)*uDoorAt.w);
      if(drPart>.5){ vec2 c=uDoorAt.xy+(drPart<1.5?uDoorHand.xy:vec2(uDoorSize.x-.305,uDoorHand.y+.064)); transformed=vec3(c,0.)+drTurn(transformed-vec3(c,0.),drAngle); }
      vDoor=vec4(made,own-drPart*100.); vDoorN=objectNormal;
      vDoorWorld=(modelMatrix*vec4(transformed,1.)).xyz; vDoorEye=(cameraPosition-vDoorWorld)*mat3(modelMatrix);`),w.fragmentShader=La+Rt+Ts+e3+w.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
      float drShine,drLit; vec3 drN=normalize(vDoorN+vec3(0.,0.,1e-5)); drN.z*=uDoorAt.w; vec3 drE=normalize(vDoorEye); drE.z*=uDoorAt.w;
      diffuseColor.rgb=doorPaint(vDoorP,vDoor,drN,drE,length(fwidth(vDoorP)),drShine,drLit);`)},c.customProgramCacheKey=()=>"the doors",t(c);let l=c.onBeforeCompile,u=c.customProgramCacheKey.bind(c);return c.onBeforeCompile=(w,v)=>{l(w,v),w.fragmentShader=w.fragmentShader.replace("#include <opaque_fragment>",`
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
      #include <opaque_fragment>`)},c.customProgramCacheKey=()=>u()+"-doors",Pa(c,.744,"(1.-smoothstep(.45,.95,uDoorMoves.x))","(uDoorHome*vec4(vDoorWorld,1.))"),c}function md(e,t,n,o,a){let s={value:new K},r=Zx(t),i=Jx(t);e.geometry.dispose(),e.geometry=r.geometry,e.material=sd(t,n,!1,s,o,a);let d=new Ae(i.geometry,sd(t,n,!0,s,o,a));d.name="IQ_door_"+t.id;for(let[h,m]of[[e,r.lod],[d,i.lod]])Object.assign(h.userData,{lod:m,houseWarp:!0,keepPainted:!0,basic:h.material,doorMoves:s.value,doorHardware:h!==e}),h.receiveShadow=!0;return e.userData.beside=d,o.add(d),[e,d]}function Cr(e){let t=Object.entries(e.attributes),n=e.attributes.position?.count||0;if(e.index||n<6||e.groups.length||Object.keys(e.morphAttributes).length||t.some(([,h])=>h.isInterleavedBufferAttribute||h.isInstancedBufferAttribute||h.isGLBufferAttribute||!h.array||h.count!==n))return e;let o=t.map(([,h])=>({bytes:new Uint8Array(h.array.buffer,h.array.byteOffset,h.array.byteLength),size:h.itemSize*h.array.BYTES_PER_ELEMENT})),a=new Int32Array(2**Math.ceil(Math.log2(n*2))).fill(-1),s=a.length-1,r=new(n>65535?Uint32Array:Uint16Array)(n),i=[],d=(h,m)=>{for(let{bytes:c,size:f}of o)for(let l=0,u=h*f,w=m*f;l<f;l++)if(c[u+l]!==c[w+l])return!1;return!0};for(let h=0;h<n;h++){let m=2166136261;for(let{bytes:f,size:l}of o)for(let u=h*l,w=u+l;u<w;u++)m=Math.imul(m^f[u],16777619);let c=(m^m>>>15)&s;for(;a[c]>=0&&!d(h,i[a[c]]);)c=c+1&s;a[c]<0&&(a[c]=i.length,i.push(h)),r[h]=a[c]}if(i.length>n*.9)return e;for(let[h,m]of t){let c=new m.array.constructor(i.length*m.itemSize);i.forEach((f,l)=>c.set(m.array.subarray(f*m.itemSize,(f+1)*m.itemSize),l*m.itemSize)),e.setAttribute(h,new we(c,m.itemSize,m.normalized))}return e.setIndex(new we(r,1)),e}function sc(e,t){let n=new Ue;for(let[o,a]of Object.entries(e.attributes)){let s=a.itemSize,r=new a.array.constructor(t.length*3*s);t.forEach((i,d)=>r.set(a.array.subarray(i*s,(i+3)*s),d*3*s)),n.setAttribute(o,new we(r,s,a.normalized))}return n}function dd(e,t,n,o){let a=new Ae(t,n);a.name=o,a.castShadow=e.castShadow,a.receiveShadow=e.receiveShadow,a.userData={...e.userData},a.position.copy(e.position),a.quaternion.copy(e.quaternion),a.scale.copy(e.scale),e.parent.add(a)}function pd({planks:e,house:t,slab:n,light:o,rear:a}){e.updateWorldMatrix(!0,!1);let s=t.matrixWorld.clone().invert().multiply(e.matrixWorld),r=new K;i(),a&&d(),Cr(e.geometry);function i(){let h=e.geometry.index?e.geometry.toNonIndexed():e.geometry.clone(),m=h.attributes.position,c=[],f=-1e9,l=1e9;for(let _=0;_<m.count;_+=3){if([0,1,2].every(y=>(r.fromBufferAttribute(m,_+y).applyMatrix4(s),zl.old(r.x,r.y,r.z))))continue;let g=0,x=0;for(let y=0;y<3;y++)r.fromBufferAttribute(m,_+y).applyMatrix4(s),g+=r.x/3,x+=r.z/3;if(!(g>1.3&&g<3.16&&x>.62&&x<1.56)){c.push(_);continue}for(let y=0;y<3;y++)r.fromBufferAttribute(m,_+y).applyMatrix4(e.matrixWorld),f=Math.max(f,r.y),l=Math.min(l,r.y)}if(f<=-1e8)return;e.geometry.dispose(),e.geometry=sc(h,c),l-=.23;let u=f-l,w=Am(n.w,u,n.d);w.applyMatrix4(new Le().makeBasis(n.x,new K(0,1,0),n.z).setPosition(n.at.x,l+u/2,n.at.z)),w.applyMatrix4(e.matrixWorld.clone().invert());let v=e.material.clone();o(v),Dm(v),dd(e,w,v,"IQ_door_step_stone")}function d(){let h=e.geometry.index?e.geometry.toNonIndexed():e.geometry,m=h.attributes.position,c=[],f=[];for(let v=0;v<m.count;v+=3){let _=0,g=0,x=0,y=1e9;for(let S=0;S<3;S++)r.fromBufferAttribute(m,v+S).applyMatrix4(s),_+=r.x/3,g+=r.y/3,x+=r.z/3,y=Math.min(y,r.y);(_>a.x[0]-.08&&_<a.x[1]+.08&&x>a.hinge[1]-.105&&x<a.hinge[1]+.035&&y>a.y[0]-.025&&g>a.y[0]+.01?f:c).push(v)}if(!f.length)return;let l=sc(h,c),u=sc(h,f);for(let v of[l,u])v.computeBoundingSphere(),v.computeBoundingBox();h!==e.geometry&&h.dispose(),e.geometry.dispose(),e.geometry=l;let w=e.material.clone();w.onBeforeCompile=e.material.onBeforeCompile,w.customProgramCacheKey=e.material.customProgramCacheKey,w.color.multiply(new $t(...a.tint)),w.name=e.material.name+"_frame",dd(e,u,w,"IQ_rear_door_frame"),Cr(u)}}function hd(e,t){let n=e.index,o=e.attributes.position;if(!n)return 0;let a=new Map,s=[],r=new Int32Array(o.count);for(let x=0;x<o.count;x++){let y=[o.getX(x),o.getY(x),o.getZ(x)],b=y.map(S=>Math.round(S*1e4)).join();a.has(b)||(a.set(b,s.length),s.push(y)),r[x]=a.get(b)}let i=s.length,d=(x,y)=>x<y?x*i+y:y*i+x,h=new Map;for(let x=0;x<n.count;x+=3)for(let y=0;y<3;y++){let b=r[n.getX(x+y)],S=r[n.getX(x+(y+1)%3)];b!==S&&h.set(d(b,S),(h.get(d(b,S))||0)+1)}let m=[...h].filter(([,x])=>x===1).map(([x])=>[Math.floor(x/i),x%i]),c=[...new Set(m.flat())],f=new Map;for(let[x,y]of m){let b=s[x],S=s[y].map((p,E)=>p-b[E]),k=Math.hypot(...S);if(k<2*.004)continue;let z=[];for(let p of c){let E=[s[p][0]-b[0],s[p][1]-b[1],s[p][2]-b[2]],M=(E[0]*S[0]+E[1]*S[1]+E[2]*S[2])/k/k;M*k<.004||(1-M)*k<.004||Math.hypot(E[0]-M*S[0],E[1]-M*S[1],E[2]-M*S[2])<.001&&z.push(p)}z.length&&f.set(d(x,y),z)}if(!f.size)return 0;let l=[],u=[...r],w=[],v=x=>s[u[x]],_=x=>{for(let y=0;y<3;y++){let b=x[y],S=x[(y+1)%3],k=x[(y+2)%3],z=v(b),p=v(S),E=f.get(d(u[b],u[S]))||f.get(x.cut?.[y]);if(!E)continue;let M=p.map((A,B)=>A-z[B]),T=M[0]**2+M[1]**2+M[2]**2,R=A=>((s[A][0]-z[0])*M[0]+(s[A][1]-z[1])*M[1]+(s[A][2]-z[2])*M[2])/T,D=E.map(A=>[R(A),A]).filter(([A])=>A>1e-4&&A<1-1e-4).sort((A,B)=>A[0]-B[0]);if(!D.length)continue;let[L,F]=D[D.length>>1],O=o.count+l.length,H=x.cut?.[y]??d(u[b],u[S]);l.push([b,S,L]),u.push(F);let C=[b,O,k],q=[O,S,k];C.cut=[H,void 0,x.cut?.[(y+2)%3]],q.cut=[H,x.cut?.[(y+1)%3],void 0],_(C),_(q);return}w.push(x[0],x[1],x[2])};for(let x=0;x<n.count;x+=3)_([n.getX(x),n.getX(x+1),n.getX(x+2)]);let g=o.count+l.length;for(let[x,y]of Object.entries(e.attributes)){let b=y.itemSize,S=new t(new y.array.constructor(g*b),b,y.normalized);for(let k=0;k<o.count;k++)for(let z=0;z<b;z++)S.setComponent(k,z,y.getComponent(k,z));l.forEach(([k,z,p],E)=>{let M=o.count+E;for(let T=0;T<b;T++)S.setComponent(M,T,x==="position"?s[u[M]][T]:S.getComponent(k,T)*(1-p)+S.getComponent(z,T)*p)}),e.setAttribute(x,S)}return e.setIndex(new t(new(g>65535?Uint32Array:Uint16Array)(w),1)),l.length}function vd(e){let t=e.index,n=e.attributes.position;if(!t)return 0;let o=new Map,a=Int32Array.from({length:n.count},(m,c)=>c),s=m=>{for(;a[m]!==m;)m=a[m]=a[a[m]];return m};for(let m=0;m<n.count;m++){let c=[n.getX(m),n.getY(m),n.getZ(m)].map(f=>Math.round(f*1e3)).join();o.has(c)?a[s(m)]=s(o.get(c)):o.set(c,m)}for(let m=0;m<t.count;m+=3){let c=s(t.getX(m));a[s(t.getX(m+1))]=c,a[s(t.getX(m+2))]=c}let r=new Map;for(let m=0;m<t.count;m+=3){let c=s(t.getX(m)),f=r.get(c)||r.set(c,{n:0,lo:[1e9,1e9,1e9],hi:[-1e9,-1e9,-1e9]}).get(c);f.n++;for(let l=0;l<3;l++){let u=t.getX(m+l);[n.getX(u),n.getY(u),n.getZ(u)].forEach((w,v)=>{f.lo[v]=Math.min(f.lo[v],w),f.hi[v]=Math.max(f.hi[v],w)})}}let i=m=>{let c=r.get(m),[f,l,u]=c.hi.map((w,v)=>w-c.lo[v]);return c.n<=24&&f<.4&&u<.4&&f>.1&&u>.1&&l>4},d=[];for(let m=0;m<t.count;m+=3)i(s(t.getX(m)))||d.push(t.getX(m),t.getX(m+1),t.getX(m+2));let h=(t.count-d.length)/3;return h&&e.setIndex(new t.constructor(new t.array.constructor(d),1)),h}var xd={waterLevel:.02,polygon:[[-7.987894694399442,-22.549935341269553],[-7.9771248615490435,-22.70002537855673],[-7.956132778892359,-22.841797932956577],[-7.9154523742137695,-22.997999377431473],[-7.867172068752532,-23.131831141397704],[-7.828849046631001,-23.2164294842829],[-7.75160247476648,-23.35458339250706],[-7.641948295944461,-23.51343848504676],[-7.514208167223112,-23.64982440836896],[-7.336780399498208,-23.79168626844341],[-7.107035874805265,-23.949429633356683],[-7.078409245022858,-23.94180337429376],[-6.99611732992006,-23.680307416175722],[-6.972159842021256,-23.593489317509714],[-6.940715121485183,-23.44358450252468],[-6.92589407647665,-23.26455149443727],[-6.929736836264584,-23.168526754231056],[-6.942886506066648,-23.032273676371776],[-6.973367385879903,-22.868357359752338],[-7.001719549127445,-22.77114103295838],[-7.043137963754038,-22.65590984496234],[-7.0871245666938485,-22.557976906402487],[-7.173073877334716,-22.406881644748765],[-7.240863331073182,-22.306325083134613],[-7.3325329328049635,-22.195155241179748],[-7.388805444456387,-22.138347527698798],[-7.519572131189774,-22.02806122001669],[-7.8229065805350695,-21.796120778863962],[-7.845394800355291,-21.80435338801289],[-7.94134316677993,-22.177827766216243],[-7.9742718719461765,-22.335138472207138],[-7.987497899897865,-22.462030493944205]],center:[-7.456798273348511,-22.890403912711033]};var ic={center:[-1.7501424551010132,3.8930039405822754,-4.386573791503906],lit_srgb:[231,212,193],shade_srgb:[65,69,61],source_median_srgb:[241,236,227],changed_foot_faces:[0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31,32,33,34,35,36,37,38,39,40,41,42,43,44,45,46,47,48,49,50,51,52,53,54,55,56,57,58,59,60,61,62,63,64,65,66,67,68,69,70,71,72,73,74,75,76,77,78,79,80,81,82,83,84,85,86,87,88,89,90,91,92,93,94,95,96,97,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,114,115,116,117,118,119,120,121,122,123,124,125,126,127,128,129,130,131,132,133,134,135,136,137,138,139,140,141,142,143,144,145,146,147,148,149,150,151,152,153,154,155,156,157,158,159,160,161,162,163,164,165,166,167,168,169,2908,2909,2910,2911,2912,2913,2914,2915,2916,2917,2918,2919,2920,2921,2922,2923,2924,2925,2926,2927,2928,2929,2930,2931,2932,2933,2934,2935,2936,2937,2938,2939,2940,4063,4067,4068,4072,4073,4077,4223,4224,4225,4226,4227,4229,4230,4231,4234,4235,4236,4414,4415,19439,19440,19441],weathered_corners:[-4.984452296074341,-.7439188854702072,7.915547703925659,7.7821],texture_source:"reference/textures/facade/whole-house-oil-v171.png",rear_shade_srgb:[124,119,103],front_lit_srgb:[222,190,165],side_texture_strength:.22};var ui={materials:{WEB_HM_home_window_4:{reflection:.94,blur:1},WEB_HM_home_window_18:{reflection:1.02,blur:.92},WEB_HM_home_window_19:{reflection:.52,blur:1.25,interior:0},WEB_HM_home_window_20:{reflection:1.05,blur:.8,interior:0,frontDaylight:1,frontGlazing:1,sideCurtains:0},WEB_HM_home_window_21:{reflection:1.05,blur:.8,interior:0,frontDaylight:1,frontGlazing:1,sideCurtains:0},WEB_HM_home_window_22:{reflection:1.05,blur:.8,interior:0,roomVariation:.045,blindOpening:0,frontDaylight:1,frontGlazing:1,sideCurtains:0},WEB_HM_home_window_23:{reflection:1.05,blur:.8,interior:0,roomVariation:.045,blindOpening:0,frontDaylight:1,frontGlazing:1,sideCurtains:0},WEB_HM_home_window_24:{reflection:1.05,blur:1,frontGlazing:1,frontDaylight:0,interior:0,blindOpening:0,sideCurtains:0,roomVariation:0,lift:.6},WEB_HM_home_window_25:{reflection:.84,blur:1.45},WEB_HM_home_window_32:{reflection:1.05,blur:.8,interior:0,roomVariation:.045,blindOpening:0,frontDaylight:1,frontGlazing:1,sideCurtains:0},WEB_HM_home_window_33:{reflection:1.05,blur:.8,interior:0,roomVariation:.045,blindOpening:0,frontDaylight:1,frontGlazing:1,sideCurtains:0},WEB_HM_home_window_34:{reflection:1.05,blur:.8,interior:0,roomVariation:.045,blindOpening:0,frontDaylight:1,frontGlazing:1,sideCurtains:0},WEB_HM_home_window_35:{reflection:1.05,blur:.8,interior:.94,roomVariation:-.025,blindOpening:0,frontDaylight:1,frontGlazing:1,sideCurtains:1},WEB_HM_home_window_36:{reflection:1.05,blur:.8,interior:.94,roomVariation:.045,blindOpening:0,frontDaylight:1,frontGlazing:1,sideCurtains:1}},views:{original:{label:"Front upper left \u2014 closed curtains",eye:[1.3976149559020996,5.089506149291992,2.7602779865264893],target:[-.7384145855903625,5.089506149291992,.9640572667121887],fov:50},gathered:{label:"Front upper middle \u2014 closed curtains",eye:[4.105578891932964,5.188506126403809,-.45997825264930725],target:[1.969549410045147,5.188506126403809,-2.256199389696121],fov:50},closed:{label:"Front upper right \u2014 closed curtains",eye:[6.437035083770752,5.152506351470947,-3.2324986457824707],target:[4.3010053634643555,5.152506351470947,-5.028719902038574],fov:50},cafe:{label:"Front lower left \u2014 parted curtains",eye:[1.4343006610870361,3.1015024185180664,2.7166526317596436],target:[-.7017291188240051,3.1015024185180664,.9204317927360535],fov:50},swept:{label:"Front lower right \u2014 parted curtains",eye:[6.428346157073975,3.058502435684204,-3.2221665382385254],target:[4.292316436767578,3.058502435684204,-5.018387317657471],fov:50},roller:{label:"Rear upper left \u2014 roller",eye:[-8.710698127746582,5.148006439208984,-7.430671691894531],target:[-6.3545379638671875,5.148006439208984,-5.449339389801025],fov:50},roman:{label:"Rear upper right \u2014 roman",eye:[-5.94320011138916,5.148006439208984,-10.721724510192871],target:[-3.587040424346924,5.148006439208984,-8.740392684936523],fov:50},privacy:{label:"Small side window \u2014 privacy",eye:[-5.303554058074951,5.439507007598877,3.4764301776885986],target:[-4.0807085037231445,5.439507007598877,2.022246837615967],fov:50},attic:{label:"Attic window \u2014 centered",eye:[4.003900057220459,7.463011093139649,-11.229307524108886],target:[2.372250324630737,7.463011093139649,-9.288982740783691],fov:50}}};var ra={points:[[-5.089419841766357,-7.194624722003937],[-5.43648081715508,-7.290950428933904],[-5.748990816535627,-7.428363466648519],[-6.038466831910721,-7.593168058219567],[-6.316425855283091,-7.771668426718831],[-6.558851281868285,-8.02407998877454],[-6.7608025342595734,-8.366365001993307],[-6.978364302466784,-8.68938999367238],[-7.22227557895765,-8.97978026500778]],width:.48,door_shift_local_x:-.7634999960743412,moved_vertices:1336};var le={about:"The Blender names the viewer depends on, by the role each plays. main.js reads them as M.* and carries no name of its own; tests/world-manifest.test.mjs checks every entry against web/island_world.glb, so a rename in Blender fails a test instead of the look.",nodes:{island:"WEB_island",meadow:"WEB_meadow",meadowTable:"WEB_meadow_table",house:"WEB_HM_home",tree:"WEB_HM_tree_og",water:"WEB_water"},materials:{housePaintRetint:"WEB_HM_home_paint_8",houseRearDoor:"WEB_HM_home_paint_9",houseRoofBoards:"WEB_HM_home_paint_0",houseRoofEdgeTrim:"WEB_HM_home_paint_39",houseEavesFront:"WEB_HM_home_paint_26",houseSillFlowers:"WEB_HM_home_garden_37",doorStep:"WEB_HM_home_garden_27",chimneyFlue:"WEB_HM_home_paint_17",pier:"WEB_HM_shore_paint_1",boat:"WEB_HM_shore_paint_0",rope:"WEB_HM_shore_paint_2",ground:"WEB_island_mat",roofPaint1:"WEB_HM_home_paint_1",roofPaint2:"WEB_HM_home_paint_2"},pictures:{oak:"aged-oak",timber:"oil_EaveTimber"},prefixes:{housePart:"WEB_HM_home_",houseWindow:"WEB_HM_home_window_",housePlaster:"WEB_HM_home_plaster_",houseGarden:"WEB_HM_home_garden_",houseFlashing:"WEB_HM_home_flashing_",houseChimney:"WEB_HM_home_chimney_"},substrings:{house:"home",bench:"HM_bench",clothes:"clothes",bark:"IllustratedBark",leaf:"IllustratedLeaf",oil:"_Oil",petal:"petal"},optional:{about:"roles a world file may lack, the viewer handling both: the shipped crown's leaf cards leave the core with blender/scripts/remove_old_crown.py (V288; the grown tree's atlas is then web/tree-leaf-atlas.*)",substrings:["leaf"]}};var mi=new URLSearchParams(location.search).has("embed")&&window.parent!==window,gd=[],yd=e=>{gd.push(e)},wd=!1,bd=()=>{wd=!0},wt=e=>{for(let t of gd)t(e);mi&&!wd&&window.parent.postMessage({isola:"v1",...e},location.origin)},s3={opening:!1};function Sd(e,t,n){return new Promise(o=>{let a=null,s=!1,r=()=>{clearTimeout(i),removeEventListener("message",d),o(a)},i=setTimeout(()=>{s||r()},2500);function d(h){h.origin!==location.origin||!h.data||(h.data.isola==="ack"?(s=!0,s3.opening=!!h.data.opening):h.data.isola==="go"&&(h.data.world instanceof Blob&&(a=h.data.world),r()))}addEventListener("message",d),wt({type:"hello",glb:e,build:t,bytes:n})})}var cc="isola-back",i3=10*6e4,_d=()=>{try{return globalThis.sessionStorage}catch{return null}},lc=e=>Math.round(e*1e4)/1e4,di=(e,t)=>Array.isArray(e)&&e.length===t&&e.every(Number.isFinite);function Ed(e,t=_d(),n=Date.now()){if(!di(e?.eye,3)||!di([e.yaw,e.pitch],2))return!1;try{return t.setItem(cc,JSON.stringify({...e,eye:e.eye.map(lc),yaw:lc(e.yaw),pitch:lc(e.pitch),t:n})),!0}catch{return!1}}function Md(e=_d(),t=Date.now()){let n=null;try{n=JSON.parse(e.getItem(cc)),e.removeItem(cc)}catch{return null}return n&&di(n.eye,3)&&di([n.yaw,n.pitch],2)&&t-n.t>=0&&t-n.t<i3?{eye:n.eye,yaw:n.yaw,pitch:n.pitch,hour:Number.isFinite(n.hour)?n.hour:0,inside:!!n.inside,bench:!!n.bench}:null}function kd({camera:e,fly:t,free:n}){let o=null;return{step(){if(!n())return;let a=e.position;o||={eye:[0,0,0]},o.eye[0]=a.x,o.eye[1]=a.y,o.eye[2]=a.z,o.yaw=t.yaw,o.pitch=t.pitch,o.inside=!!globalThis.HOUSE_WALK?.within},get last(){return o}}}async function zd(e,{lookat:t,house:n,hours:o,stall:a=60,second:s=1e3}){let r=!1,i,d,h=async()=>{if(e.inside&&(await n.load(),r||n.state!=="ready"))return!1;let[c,f,l]=e.eye,u=Math.cos(e.pitch);if(t(c,f,l,c-Math.sin(e.yaw)*u,f+Math.sin(e.pitch),l-Math.cos(e.yaw)*u),e.hour){let w=await o();if(r)return!0;w?.set(e.hour)}return!0},m=new Promise(c=>{i=Ps(a,()=>c(!1),s);let f=-1;d=setInterval(()=>{n.progress!==f&&(f=n.progress,i.heard())},s/4)});try{return await Promise.race([h(),m])}catch(c){return console.warn("not back where one was",c),!1}finally{r=!0,clearInterval(d),i.end()}}function Td(e){let t=e.geometry,{position:n,uv:o}=t.attributes;if(o?.count!==288||n.count!==o.count)return null;let a=Array.from({length:32},()=>new K),s=new Uint8Array(32),r=new K,i=new we(new Float32Array(o.count*3),3);for(let u=0;u<o.count;u++){let w=Math.round(31*o.getX(u));if(w<0||w>31)return null;o.getY(u)<.99&&(a[w].add(r.fromBufferAttribute(n,u).applyMatrix4(e.matrixWorld)),s[w]++)}if(s.some(u=>u!==8))return null;let d=new K(.006,0,.06),h=new Float32Array(32),m=new K,c=0,f=0,l=0;for(let u=0;u<a.length;u++){let w=Math.max(0,(u-2)/29),v=4*w*(1-w);a[u].multiplyScalar(1/s[u]).addScaledVector(d,lo.smoothstep(w,.9,1)),u&&(r.subVectors(a[u],a[u-1]),h[u]=h[u-1]+r.length(),r.normalize(),m.addScaledVector(r,w-f),c+=r.y*(v-l)),f=w,l=v}if(Math.abs(c)<.01)return null;for(let u=0;u<o.count;u++){let w=Math.round(31*o.getX(u));i.setXYZ(u,Math.max(0,(w-2)/29),h[w],o.getY(u))}return t.setAttribute("cord",i),{eye:a[2],sag:m.divideScalar(c),tie:d}}var Ld=`
  vLay=cord;
  float t=cord.x;
  vec3 shift=cross(spin,uEye-uBoatC)+vec3(0.,uBoatHeave,0.);
  if(t==0.) rB+=cross(spin,rB)+vec3(0.,uBoatHeave,0.);
  else {
    rB+=shift*(1.-t)+uTie*smoothstep(.9,1.,t);
    rB.y+=4.*t*(1.-t)*dot(uSag,shift);
  }
`,Rd=`
  {
    float lay=vLay.y*30.-3.*vLay.z, k=fwidth(lay), st=abs(fract(lay)-.5)*2., w=max(.03,1.2*k), far_=smoothstep(.22,.60,k);
    float wrap=1.-smoothstep(.018,.048,min(vLay.x,1.-vLay.x)), fine=1.-smoothstep(.09,.4,fwidth(vLay.y)*88.);
    float yarn=.5+.25*sin(vLay.y*611.+vLay.z*37.)+.25*sin(vLay.y*283.-vLay.z*61.);
    vec3 cord_=mix(vec3(.215,.132,.064),vec3(.370,.250,.135),.8*smoothstep(.52-w,.52+w,st+.10*(yarn-.5)))*(.90+.20*mix(.5,yarn,fine));
    cord_=mix(cord_,vec3(.052,.031,.022),.9*(1.-smoothstep(.10,.10+w,st)));
    outgoingLight=mix(cord_,vec3(.225,.143,.074),far_);
    outgoingLight*=1.-wrap*(.32+.27*fine*sin(6.2831853*88.*vLay.y));
  }
`;var Ad="textureGrad(uWoodTile,at,clamp(dFdx(g),-px,px)*s,clamp(dFdy(g),-px,px)*s)";if(!Rt.includes(Ad))throw new Error("shore-wood: the read in wood-brush.js has changed");var Dd=Rt.replace(Ad,()=>"textureLod(uWoodTile,at,log2(max(1.,px*.76*float(textureSize(uWoodTile,0).x))))");var{sin:sa,cos:pi,PI:Fr,abs:fo,min:pt,max:ot,hypot:Ir,floor:uc,sign:l3}=Math,Ve=(e,t,n)=>new K(e,t,n),Hd={c:[-7.45679827,-22.89040391],axis:[.3278029,-.94474613]},c3=1,f3=2,Bd=3,u3=4,Wd=5,m3=6,Nd=7,Pd=8,Od=9,Cd=10,d3=11,p3=[[[.026,-.117],[.125,-.1072],[.226,-.106],[.32,-.1045],[.402,-.074],[.464,-.012],[.4985,.1]],[[.026,-.117],[.123,-.1065],[.221,-.105],[.313,-.1015],[.3925,-.071],[.4535,-.011],[.4862,.1016]],[[.026,-.113],[.1175,-.102],[.21,-.099],[.2965,-.0905],[.3695,-.0555],[.424,.0035],[.458,.1075]],[[.025,-.1025],[.1075,-.09],[.192,-.0855],[.269,-.07],[.332,-.031],[.378,.0255],[.412,.118]],[[.025,-.087],[.0955,-.0715],[.1675,-.0595],[.231,-.034],[.2785,.0105],[.311,.067],[.346,.136]],[[.028,-.06],[.0775,-.0365],[.127,-.01],[.163,.027],[.19,.0675],[.214,.11],[.25,.1635]]],h3={1:[[.985,-.054],[1.046,-.024],[1.098,.016],[1.143,.064],[1.18,.118],[1.211,.18],[1.238,.262]],"-1":[[-1,-.054],[-1.062,-.026],[-1.114,.008],[-1.16,.05],[-1.202,.098],[-1.236,.15],[-1.274,.215]]},Za=e=>e<=0?0:e>=12?13:e+.5,v3=[-1,...Array.from({length:11},(e,t)=>(t-5)*.19),1],Fd=(e,t,n,o,a)=>t+.5*a*(n-e+a*(2*e-5*t+4*n-o+a*(3*(t-n)+o-e))),Gr=(e,t)=>{if(e<0){let o=Gr(0,t),a=Gr(1,t);return o.map((s,r)=>2*s-a[r])}if(e>12){let o=Gr(12,t),a=Gr(11,t);return o.map((s,r)=>2*s-a[r])}if(e===0||e===12){let o=h3[e?1:-1][t];return[o[0],.0175,o[1]]}let n=p3[fo(e-6)][t];return[v3[e],n[0],n[1]]},x3=Array.from({length:7},(e,t)=>Array.from({length:15},(n,o)=>Gr(o-1,t))),zo=(e,t)=>{let n=pt(12.99999,ot(0,t*13)),o=pt(11,ot(0,n<1.5?0:uc(n-.5))),a=Za(o),s=Za(o+1),r=s-a,i=(n-a)/r,d=x3[e],h=(m,c)=>{let f=m?Za(m)-Za(m-1):1.5,l=m<12?Za(m+1)-Za(m):1.5,u=(d[m+1][c]-d[m][c])/f,w=(d[m+2][c]-d[m+1][c])/l;return(u*l+w*f)/(f+l)};return[0,1,2].map(m=>{let c=d[o+1][m],f=d[o+2][m],l=h(o,m)*r,u=h(o+1,m)*r,w=i*i,v=w*i;return(2*v-3*w+1)*c+(v-2*w+i)*l+(3*w-2*v)*f+(v-w)*u})},g3=(e,t)=>e<0?zo(0,t).map((n,o)=>2*n-zo(1,t)[o]):e>6?zo(6,t).map((n,o)=>2*n-zo(5,t)[o]):zo(e,t),mn=(e,t)=>{let n=pt(5,uc(t)),o=t-n,a=[-1,0,1,2].map(s=>g3(n+s,e));return[0,1,2].map(s=>Fd(a[0][s],a[1][s],a[2][s],a[3][s],o))},Ur=(e,t)=>{let o=mn(ot(0,e-.004),t),a=mn(pt(1,e+.004),t),s=mn(e,ot(0,t-.05)),r=mn(e,pt(6,t+.05)),i=Ve(a[0]-o[0],a[2]-o[2],a[1]-o[1]);return Ve(r[0]-s[0],r[2]-s[2],r[1]-s[1]).cross(i).normalize().multiplyScalar(-1)},fc=e=>{let t=0,n=1;for(let o=0;o<24;o++){let a=(t+n)/2;zo(4,a)[0]<e?t=a:n=a}return(t+n)/2},ia=.027,hi=(e,t,n=ia)=>{let o=mn(e,t),a=Ur(e,t);return Ve(o[0]-a.x*n,o[2]-a.y*n,ot(.004,o[1]-a.z*n))},qr=e=>{let t=0,n=1;for(let o=0;o<24;o++){let a=(t+n)/2;zo(6,a)[0]<e?t=a:n=a}return zo(6,(t+n)/2)},ht={x:.48,w:.05,y:.058,t:.0175},Id=[[-.84,.055,.87,.15],[-.8,-.118,.89,-.07]],qd=ht.y+ht.t+.018;function Gd(e=!1){let{put:t,index:n,mesh:o}=Aa(Ve(1,1,1),e,900),[a,s]=Hd.c,[r,i]=Hd.axis,d=(g,x)=>x?Ve(g.x*r-g.z*i,g.y,g.x*i+g.z*r):Ve(a+g.x*r-g.z*i,.02+g.y,s+g.x*i+g.z*r),h=(g,x,y,b,S)=>S?n.push(g,y,x,g,b,y):n.push(g,x,y,g,y,b),m=(g,x)=>g*20+x,c=(g,x,y=0)=>{let b=ot(0,pt(1,(qr(ot(-1.2,pt(1.2,g)))[2]-x)/.2)),S=x<ht.y-.01?.3*ot(0,1-ot(0,fo(fo(g)-ht.x)-ht.w)/.07):0,k=.26*ot(0,pt(1,(fo(g)-.8)/.25));return ot(.25,1-.38*b-S-k*(.4+.6*b))},f=e?26:46,l=.0062;for(let g of[1,-1])for(let x=0;x<6;x++)for(let y of[0,1]){let b=e?[0,.5,1]:[0,.33,.67,1],S=[],k=y?[...b.map(z=>[z,-ia-l*.8*(1-z),0]),[1,-ia-l*.8,1]]:[[0,-.001,1],[0,l-.0014,1],...b.map(z=>[z+(z?0:.02),l*(1-z),0])];for(let[z,p,E]of k){let M=[];for(let T=0;T<=f;T++){let R=T/f,D=R,L=pt(6,x+z),F=mn(D,L),O=Ur(D,L),H=pt(1,pt(D,1-D)*14),C=y?p:p*H,q=Ve(F[0]+O.x*C,F[2]+O.y*C,ot(y?.003:0,F[1]+O.z*C)),A=Ve(0,1,0).addScaledVector(O,-O.y).normalize(),B=y?E?A.clone():O.clone().multiplyScalar(-1):E?A.clone().multiplyScalar(-1).addScaledVector(O,.35):O.clone();B.normalize(),q.z*=g,B.z*=g;let G=F[0],P=(z-.5)*2,V=Ir(...zo(x+1,D).map((U,Q)=>U-zo(x,D)[Q]))/2;M.push(t(d(q),d(B,1),[G,P*V,E?1:0,m(y?f3:c3,x+(g<0?6:0))],[V,1,1.2,y?c(G,F[2])*(E?.62:1):E?.5:1]))}S.push(M)}for(let z=0;z+1<S.length;z++){if(!y&&z===1)continue;let p=y&&z===S.length-2?g>0:g>0!=!!y;for(let E=0;E<f;E++)h(S[z][E],S[z+1][E],S[z+1][E+1],S[z][E+1],p)}}function u(g,x,y,b,S,{r:k=.004,caps:z=[1,1],shade:p=()=>1,h:E=null}={}){let M=e?1:2,T=4*(M+1),R=[],D=[];for(let q=0;q<=x;q++)D.push(y(q/x));let L=0,F=D.map(([q,A],B)=>{let G=D[ot(0,B-1)][0],P=D[pt(x,B+1)][0],V=P.clone().sub(G).normalize(),U=A.clone().addScaledVector(V,-A.dot(V)).normalize();return[q,V,U,V.clone().cross(U)]}),O=D.reduce((q,A,B)=>q+(B?A[0].distanceTo(D[B-1][0]):0),0),H=(q,A)=>{let[B,G,P,V]=F[q],[U,Q]=E?E(q/x):[b,S],ae=[],oe=pt(k,U*.8,Q*.8),ee=A?oe*.45:0;for(let se=0;se<4;se++)for(let ne=0;ne<=M;ne++){let re=(se+ne/M)*Fr/2,ve=[1,-1,-1,1][se],Z=[1,1,-1,-1][se],J=pi(re),$=sa(re),N=ve*(U-oe-ee)+J*oe,Y=Z*(Q-oe-ee)+$*oe,ce=B.clone().addScaledVector(P,N).addScaledVector(V,Y),me=P.clone().multiplyScalar(J).addScaledVector(V,$).addScaledVector(G,A*.8).normalize();ae.push(t(d(ce),d(me,1),[L-O/2,N,Y,g],[U,Q,O/2,p(ce,me)]))}return ae},C=pt(.0035,O/x*.3);for(let q=0;q<=x;q++)if(q&&(L+=D[q][0].distanceTo(D[q-1][0])),q===0&&z[0])R.push(H(0,-1)),F[0][0]=F[0][0].clone().addScaledVector(F[0][1],C),R.push(H(0,0));else if(q===x&&z[1]){let A=F[x][0].clone();F[x][0]=A.clone().addScaledVector(F[x][1],-C),R.push(H(x,0)),F[x][0]=A,R.push(H(x,1))}else R.push(H(q,0));for(let q=0;q+1<R.length;q++)for(let A=0;A<T;A++)h(R[q][A],R[q][(A+1)%T],R[q+1][(A+1)%T],R[q+1][A]);for(let q of[0,1])if(z[q]){let A=R[q?R.length-1:0],[B,G]=F[q?x:0],P=G.clone().multiplyScalar(q?1:-1),V=t(d(B),d(P,1),[(q?1:-1)*O/2,0,0,g],[b,S,O/2,p(B,P)]);for(let U=0;U<T;U++)q?n.push(V,A[U],A[(U+1)%T]):n.push(V,A[(U+1)%T],A[U])}}let w=Ve(0,0,1),v=Ve(0,1,0);{let g=[[-1.293,.292],[-1.288,.24],[-1.27,.18],[-1.236,.092],[-1.18,.008],[-1.1,-.048],[-1,-.084],[-.86,-.112],[-.66,-.138],[-.44,-.158],[-.22,-.172],[0,-.178],[.22,-.172],[.44,-.158],[.66,-.138],[.84,-.114],[.96,-.092],[1.052,-.052],[1.128,.012],[1.194,.102],[1.24,.19],[1.272,.27],[1.29,.335],[1.3,.392]],x=g.length-1,y=k=>{let z=pt(x-1e-6,k*x),p=uc(z),E=z-p,M=R=>g[ot(0,pt(x,R))];return[0,1].map(R=>Fd(M(p-1)[R],M(p)[R],M(p+1)[R],M(p+2)[R],E))},b=k=>.026+.012*ot(0,pt(1,(fo(k)-.8)/.3)),S=k=>{let z=y(ot(0,k-.01)),p=y(pt(1,k+.01)),E=Ir(p[0]-z[0],p[1]-z[1]);return[-(p[1]-z[1])/E,(p[0]-z[0])/E]};u(m(Nd,0),e?40:70,k=>{let z=y(k),p=S(k),E=b(z[0]);return[Ve(z[0]+p[0]*E,z[1]+p[1]*E,0),w]},.0175,.03,{r:.006,h:k=>[.0175+.002*ot(0,fo(k-.5)*2-.93)/.07,b(y(k)[0])]});for(let k of[1,-1])u(m(Nd,k>0?1:2),9,z=>{let p=k>0?1:0,E=z*5.9+.05,M=mn(p,E);return[Ve(M[0]-k*(.04-.006*z),M[2]+.012*(1-z),0),w]},.023,.016,{r:.004,shade:z=>c(z.x,z.y)})}[-.855,-.665,-.475,-.285,-.095,.095,.285,.475,.665,.855].forEach((g,x)=>{let y=fc(g);u(m(Bd,x),e?18:30,b=>{let S=b*2-1,k=fo(S)*5.88,z=hi(y,k,ia+.0085);if(k<.9){let p=hi(y,.9,ia+.0085);z.y=ot(z.y,p.y)}return z.z*=l3(S)||1,fo(S)<.02&&(z.z=0),[z,Ve(1,0,0)]},.0115,.0062,{r:.003,caps:[0,0],shade:b=>c(b.x,b.y)})}),[[0,.83],[.106,.7],[-.106,.69],[.212,.47],[-.212,.48]].forEach(([g,x],y)=>{let b=S=>-.0585+.078*S*S+.002*sa(y*2.1);u(m(u3,y),e?6:12,S=>{let k=(S*2-1)*x;return[Ve(k+.008*sa(y*3),b(k),g*(1-.1*(k/x)**2)),w]},.048,.0065,{r:.0035,shade:(S,k)=>c(S.x,S.y+.03)*(k.y<-.3?.5:1)*(1-.22*ot(0,(fo(S.z)-.2)/.06))})});for(let g of[1,-1])u(m(Bd,g>0?10:11),e?10:18,x=>{let y=(x*2-1)*.74,b=fc(y),S=3,k=6;for(let p=0;p<18;p++){let E=(S+k)/2;mn(b,E)[2]<.029?S=E:k=E}let z=hi(b,S,ia+.021);return z.y=.029,z.z*=g,[z,v]},.0125,.0065,{r:.003,shade:x=>c(x.x,x.y)});for(let g of[1,-1]){let x=fc(g*ht.x),y=4,b=6;for(let k=0;k<18;k++){let z=(y+b)/2;mn(x,z)[2]<ht.y?y=z:b=z}let S=hi(x,y,ia+.004).z;u(m(Pd,g>0?1:0),12,k=>[Ve(g*ht.x,ht.y+.003*pi((k-.5)*Fr),(k*2-1)*S),Ve(1,0,0)],ht.w,ht.t,{r:.006,shade:(k,z)=>(z.y<-.3?.42:1)*(1-.34*ot(0,(fo(k.z)-.28)/.13))});for(let k of[1,-1]){let z=qr(g*ht.x);u(m(Pd,2+(g>0?2:0)+(k>0?1:0)),6,p=>{let E=p*Fr/2,M=z[2]-ht.y-.012;return[Ve(g*ht.x,ht.y+ht.t+.004+M*(1-pi(E))*.92,k*(S-.004-.07*(1-sa(E))+.01*p)),Ve(1,0,0)]},.0095,.009,{r:.003,h:p=>[.0095,.007+.009*sa(p*Fr)],shade:()=>.86})}}for(let g of[1,-1]){let x=(y,b,S)=>{let k=y,z=zo(6,k),p=Ur(k,5.9),E=Ir(p.x,p.z)||1,M=Ve(p.x/E,0,p.z/E);return Ve(z[0]+M.x*b,z[2]+S,ot(.012,z[1]+M.z*b)*g)};u(m(Wd,g>0?0:1),e?30:54,y=>{let b=Ur(y,5.9),S=Ir(b.x,b.z)||1;return[x(y,-.0145,.0275),Ve(b.x/S,.12,g*b.z/S)]},.0295,.0265,{r:.007,shade:(y,b)=>{let S=b.z*g<-.3;return b.y<-.4?.5:S?.74:1}}),u(m(m3,g>0?0:1),e?30:54,y=>{let b=Ur(y,5.8),S=Ir(b.x,b.z)||1;return[x(y,.0065,-.0165),Ve(0,1,0).addScaledVector(Ve(b.x/S,0,g*b.z/S),-.12)]},.0125,.0085,{r:.006,shade:(y,b)=>b.y<-.4?.72:1})}for(let[g,x,y]of[[1,.945,1.225],[-1,.93,1.262]]){let b=e?5:9,S=e?4:8,k=E=>ot(.003,qr(g*E)[1]-.03),z=(E,M)=>qr(g*E)[2]+.03+.008*(1-M*M),p=[];for(let E=0;E<=b;E++){let M=x+(y-x)*E/b,T=[];for(let R=0;R<=S;R++){let D=R/S*2-1,L=E===0?.035*(1-D*D):.035*(1-D*D)*(1-E/b)**2;T.push(t(d(Ve(g*(M+L),z(M,D),D*k(M))),d(Ve(0,1,.06*D).normalize(),1),[g*(M+L),D*k(M),0,m(Od,g>0?0:1)],[k(M),1,1.3,1-.3*ot(0,fo(D)-.72)/.28]))}p.push(T)}for(let E=0;E<b;E++)for(let M=0;M<S;M++)h(p[E][M],p[E][M+1],p[E+1][M+1],p[E+1][M],g<0);u(m(Od,g>0?2:3),e?6:12,E=>{let M=E*2-1;return[Ve(g*(x+.035*(1-M*M)),z(x,M)-.01,M*(k(x)+.006)),v]},.0125,.007,{r:.004,shade:(E,M)=>M.y<-.3?.5:.95})}for(let g of[1,-1]){let y=qr(.15),b=y[2]+.054,S=g*(y[1]-.016);u(m(Wd,g>0?2:3),4,z=>[Ve(.15+(z-.5)*.17,b+.0045,S),w],.023,.0085,{r:.005});let k=z=>{let p=(z-.5)*1.36*Fr;return Ve(.15+.024*sa(p)*(1+.1*fo(z-.5)*2),b+.052-.03*pi(p),S)};u(m(Cd,0),e?9:16,z=>[k(z),w],.0052,.0046,{r:.0044}),u(m(Cd,1),2,z=>[Ve(.15,b+.008+.016*z,S),w],.0064,.0064,{r:.006})}return Id.forEach(([g,x,y,b],S)=>u(m(d3,S),e?9:22,k=>[Ve(g+(y-g)*k,qd+.002*sa(k*3.1),x+(b-x)*k),w],.015,.015,{r:.0145,shade:(k,z)=>z.y<-.5?.55:1,h:k=>{let z=ot(0,pt(1,(k-.7)/.13)),p=z*z*(3-2*z),E=ot(0,(k-.965)/.035);return[(.0125+.0025*pt(1,k/.08))*(1-p)+.05*p*(1-.22*E*E),.015*(1-p)+.0052*p]}})),o()}var un=e=>{let t=String(+e.toFixed(5));return e<0?"("+(/\./.test(t)?t:t+".")+")":/\./.test(t)?t:t+"."},y3=[.17,-.92],Ud=Dd+`
uniform float uBoatLow, uBoatNone;
float halfBreadth(float x){ float q=max(0.,1.-x*x/1.5876); return .4985*pow(q,.8); }

float shadeInBoat(vec3 at,float kind){
  vec2 lean=vec2(${y3.map(un)}), wave=.0050*(vec2(bnNoise(at.xz*17.),bnNoise(at.zx*15.+7.))-.5)+.0024*(vec2(bnNoise(at.xz*61.+3.),bnNoise(at.zx*57.+11.))-.5), p=at.xz+wave; float in_=-1.;
  float top=.150+.070*at.x*at.x, up=top-at.y; if(up>.012&&kind!=1.&&kind!=5.&&kind!=9.){ vec2 q=p-lean*up; in_=max(in_,q.y-(halfBreadth(q.x)-.046)); }
  up=${un(ht.y+ht.t)}-at.y; if(up>.030&&kind!=1.){ vec2 q=p-lean*up; in_=max(in_,min(${un(ht.w)}-abs(abs(q.x)-${un(ht.x)}),halfBreadth(q.x)-abs(q.y))); }
  up=.150+.110*at.x*at.x-at.y; if(up>.030&&kind!=1.&&kind!=5.&&kind!=9.){ vec2 q=p-lean*up; float w=q.y/max(.05,halfBreadth(q.x)); in_=max(in_,abs(q.x)-.935-.035*(1.-w*w)); }
  up=${un(qd)}-at.y; if(up>.006&&kind!=11.&&kind!=1.){ vec2 q=p-lean*up;
    ${Id.map(([e,t,n,o])=>`{ float f=(q.x-(${un(e)}))/${un(n-e)}; if(f>.0&&f<1.) in_=max(in_,mix(.0135,.049,smoothstep(.70,.83,f))-abs(q.y-(${un(t)})-(${un(o-t)})*f)); }`).join(`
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
`;var je={c:{value:new K(0,.02,0)},axis:{value:new ze(1,0)},level:{value:.02},heave:{value:0},roll:{value:0},pitch:{value:0},ready:!1};function Vd(e,t={value:.02}){je.level=t,e.then(n=>{je.c.value.set(n.center[0],.02,n.center[1]);let o=0,a=[1,0];for(let s of n.polygon)for(let r of n.polygon){let i=r[0]-s[0],d=r[1]-s[1],h=i*i+d*d;h>o&&(o=h,a=[i,d])}je.axis.value.set(a[0],a[1]).normalize(),je.ready=!0}).catch(()=>{})}var Ja=e=>2*Math.PI/e;function $d(e,t=je.level.value){je.heave.value=t-.02+.02*Math.sin(e*Ja(4.3))+.008*Math.sin(e*Ja(3.1)+1.3),je.roll.value=.021*Math.sin(e*Ja(4.7)+.7)+.009*Math.sin(e*Ja(3.3)),je.pitch.value=.012*Math.sin(e*Ja(3.9)+2)+.005*Math.sin(e*Ja(5)+.4)}function jd(e,t,n){t.updateWorldMatrix(!0,!1);let o=n&&Td(t),a={value:t.matrixWorld.clone().invert()},s=e.onBeforeCompile;e.onBeforeCompile=r=>{s&&s.call(e,r),Object.assign(r.uniforms,{uBoatC:je.c,uBoatAxis:je.axis,uBoatHeave:je.heave,uBoatRoll:je.roll,uBoatPitch:je.pitch,uBoatInv:a}),o&&Object.assign(r.uniforms,{uEye:{value:o.eye},uSag:{value:o.sag},uTie:{value:o.tie}}),n||Object.assign(r.uniforms,{uBoatSea:je.level,uWoodTile:lt,uBoatLow:_n,uBoatNone:Bt});let i=o?"varying vec3 vLay;":n?"":"varying vec4 vHull, vOak, vOakHalf; varying vec3 vPlank;";r.vertexShader=i+(o?"attribute vec3 cord; uniform vec3 uEye,uSag,uTie;":n?"":"attribute vec4 oak, oakHalf; uniform float uBoatSea;")+`uniform vec3 uBoatC; uniform vec2 uBoatAxis; uniform float uBoatHeave, uBoatRoll, uBoatPitch; uniform mat4 uBoatInv;
`+r.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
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
      }`),r.fragmentShader=i+(n?"":Da+Ud)+r.fragmentShader.replace("#include <opaque_fragment>",(o?Rd:n?"":"outgoingLight=boatPaint(vOak,vOakHalf,vHull,normalize(vPlank));")+`
#include <opaque_fragment>`)},e.customProgramCacheKey=()=>"boat-worn-"+(o?"mooring":n?"rope":"hull-brushed")}var{sin:dn,cos:vi,PI:w3,abs:xi,min:b3,max:S3}=Math,Fo=(e,t,n)=>new K(e,t,n),mc=w3*2,Yt={s:[-2.735,2.7],t:.446,top:.342,thick:.058},Io={t:.335,w:.083,y:[.118,.283]},Wt={t:.372,w:.078,y:[.34,.418]},qo={r:.086,top:.876,foot:-1.25},Go={r:.097,top:.868,tie:.735},dc={s:.092,t:.052,foot:-1.15},no={s:.128,w:.04,y:[.04,.116],t:.7},Hn={s:-2.894,w:.146,t:.392,top:.186},Xd=200,pc=150,hc=100,_3=()=>{let e=[],[t,n]=Yt.s,o=29,a=t,s=Array.from({length:o},(d,h)=>.15+.062*En(h+3)),r=Array.from({length:o-1},(d,h)=>.007+.01*En(h+71)),i=(n-t-r.reduce((d,h)=>d+h,0))/s.reduce((d,h)=>d+h,0);return s.forEach((d,h)=>{e.push({s:a+d*i/2,w:d*i/2,k:h}),a+=d*i+(r[h]||0)}),e};function Yd(e=!1){let{piece:t,bolt:n,put:o,index:a,mesh:s}=Aa(Fo(1,1,1),e,Xd),[r,i]=at.centre,[d,h]=at.axis,m=Fo(d,0,h),c=Fo(-h,0,d),f=Fo(0,1,0),l=(x,y,b)=>Fo(r+d*x-h*y,b,i+h*x+d*y),u=1;for(let x of[-1,1])t(u++,l(Yt.s[0]+.035,x*Io.t,(Io.y[0]+Io.y[1])/2),l(Yt.s[1]-.04,x*Io.t,(Io.y[0]+Io.y[1])/2),f,(Io.y[1]-Io.y[0])/2,Io.w,{rows:14,r:.012,dark:(y,b)=>y>.02?.62:b*x>0?.8:.92});u=10;for(let{s:x,w:y,k:b}of _3()){let S=p=>En(b*7+p)-.5,k=Yt.top-Yt.thick/2+.004*S(1),z=Yt.t;t(u++,l(x+.006*S(2),-z+.02*S(3),k+.003*S(4)),l(x-.006*S(2),z+.02*S(5),k-.003*S(4)),m,y,Yt.thick/2,{rows:9,r:.009,dark:(p,E,M,T)=>xi(M)>z-.014?.5:(xi(T)>.5?.5:1)*(E>0?.55:1)})}u=50;for(let x of[-1,1]){let y=x<0?.42:-.36,b=(Wt.y[0]+Wt.y[1])/2;for(let[S,k]of[[Yt.s[0]-.012,y-.004],[y+.004,Yt.s[1]+.012]]){let z=En(u*3)-.5;t(u++,l(S,x*Wt.t+.006*z,b),l(k,x*Wt.t-.006*z,b+.003*z),c,Wt.w,(Wt.y[1]-Wt.y[0])/2,{rows:16,r:.013,dark:(E,M)=>M>.01?.66:1});let p=Math.round((k-S)/.85);for(let E=0;E<p;E++)n(l(S+(k-S)*(E+.5)/p+.05*(En(u*5+E)-.5),x*Wt.t,Wt.y[1]-6e-4),f,u*9+E-450)}}u=60;for(let x of[-1,1])for(let y of[-1,1])t(u++,l(x*at.end[0],y*at.end[1],dc.foot),l(x*at.end[0],y*at.end[1],Io.y[0]+.004),m,dc.s,dc.t,{rows:6,r:.012,dark:(b,S,k)=>k>.52?.62:1});for(let x of[-1,1])t(u++,l(x*no.s,-no.t-.012*x,(no.y[0]+no.y[1])/2),l(x*no.s,no.t-.01*x,(no.y[0]+no.y[1])/2),m,no.w,(no.y[1]-no.y[0])/2,{rows:9,r:.01,dark:(y,b,S)=>xi(S)<.44?.52:1});let w=60;for(let x of[-1,1])for(let y of[-1,1])n(l(x*(no.s+no.w-4e-4),y*at.middle,.078),m.clone().multiplyScalar(x),w++);u=66,t(u++,l(Yt.s[0]+.023,-.417,.112),l(Yt.s[0]+.023,.417,.112),f,.171,.02,{rows:4,r:.006,dark:x=>x>.15?.5:x<-.02?.7:.88}),t(u++,l(Hn.s,-Hn.t,Hn.top-.12),l(Hn.s-.008,Hn.t-.012,Hn.top-.124),m,Hn.w,.12,{rows:4,r:.017,wear:1.4,dark:(x,y)=>x>Hn.w-.03?.56:y>.02?.74:1}),u=hc;let v=[[.01,-.006],[-.008,.01]];[-1,1].forEach((x,y)=>t(u++,l(0,x*at.middle,qo.foot),l(v[y][0],x*at.middle+v[y][1],qo.top-.02*y),m,qo.r,qo.r,{round:!0,taper:.045,rows:14,r:.014,dark:(b,S,k)=>{let z=(qo.foot+qo.top)/2+k;return z<.42&&z>.1&&S*x<0?.74:1}}));let[_,g]=at.mooring;t(u++,l(_,g,qo.foot),l(_-.004,g+.006,Go.top),m,Go.r,Go.r,{round:!0,taper:.03,rows:14,r:.016,dark:(x,y,b)=>{let S=(qo.foot+Go.top)/2+b;return xi(S-Go.tie+.03)<.075?.66:1}});{let y=e?40:76,b=e?5:8,S=Go.r*.985+.0135*.82,k=2.62,z=Math.atan2(.48-g,2.645-_),p=[],E=0,M=null,T=null;for(let L=0;L<=y;L++){let F=L/y,O=z-F*k*mc,H=Fo(_+vi(O)*(S+.004*dn(F*40)),g+dn(O)*(S+.004*dn(F*40)),Go.tie-.003-F*k*.0135*1.92+.004*dn(O*2+1));p.push(H)}{let L=p[y],F=z-k*mc,O=Fo(vi(F),dn(F),0),H=Fo(dn(F),-vi(F),0);for(let C=1;C<=10;C++){let q=C/10;p.push(L.clone().addScaledVector(O,.016*dn(q*2.4)).addScaledVector(H,.04*dn(q*1.6)).add(Fo(0,0,-.19*q*(.45+.55*q))))}}let R=[];p.forEach((L,F)=>{let O=l(L.x,L.y,L.z),H=p[b3(F+1,p.length-1)],C=p[S3(F-1,0)],q=l(H.x,H.y,H.z).sub(l(C.x,C.y,C.z)).normalize(),A=Fo(0,0,0);T=(T||f.clone()).addScaledVector(q,-(T||f).dot(q)).normalize(),A.crossVectors(q,T),M&&(E+=O.distanceTo(M)),M=O;let B=F===p.length-1,G=F>p.length-3?1.22:1;for(let P=0;P<b;P++){let V=P/b*mc,U=T.clone().multiplyScalar(vi(V)).addScaledVector(A,dn(V));R.push(o(O.clone().addScaledVector(U,.0135*(B?.55:G)),U,[E,V,0,pc],[.0135,.0135,1,F<y?.86:1]))}});for(let L=0;L+1<p.length;L++)for(let F=0;F<b;F++){let O=R[L*b+F],H=R[L*b+(F+1)%b],C=R[(L+1)*b+F],q=R[(L+1)*b+(F+1)%b];a.push(O,H,C,H,q,C)}let D=(p.length-1)*b;for(let L=1;L+1<b;L++)a.push(R[D],R[D+L+1],R[D+L])}return s()}var Kd=[.04,-.92],E3=`
uniform sampler2D uWoodTile; uniform float uPierLow, uPierNone, uPierHour;

float shadeOnBoards(vec2 q,float y){
  const vec2 lean=vec2(${Kd[0]},${Kd[1].toFixed(3)}); q+=.007*(vec2(bnNoise(q*13.),bnNoise(q.yx*11.+5.))-.5)+.003*(vec2(bnNoise(q*47.),bnNoise(q.yx*43.+5.))-.5);
  float up=${Wt.y[1].toFixed(3)}-y,in_=-1.; if(up>.010) in_=min(q.y-(${(Wt.t-Wt.w).toFixed(4)}+lean.y*up),${(Wt.t-Wt.w).toFixed(4)}-q.y);

  vec2 a=q-vec2(0.,${at.middle}); float t=clamp(dot(a,lean)/dot(lean,lean),0.,max(0.,${(qo.top-.02).toFixed(3)}-y)); if(q.y<${at.middle}) in_=max(in_,${qo.r}-length(a-lean*t));
  a=q-vec2(${at.mooring}); t=clamp(dot(a,lean)/dot(lean,lean),0.,max(0.,${Go.top.toFixed(3)}-y)); if(q.y<${at.mooring[1]}) in_=max(in_,${Go.r}+.012*step(abs(t-${(Go.tie-Yt.top-.03).toFixed(3)}),.05)-length(a-lean*t));
  return in_;
}
vec3 pierWood(vec4 o,vec4 h,vec3 n,vec3 at,float sea){
  float id=floor(o.w+.5),px=max(length(dFdx(o.xyz)),length(dFdy(o.xyz))),near=1.-smoothstep(.0012,.0060,px),fine=1.-smoothstep(.0025,.0090,px),soft=max(.0008,.6*px),shade=mix(.42,1.,smoothstep(.2,1.,h.w));
  if(id>${Xd-.5}){
    float a=o.z,rust=smoothstep(.52,.58,bnNoise(vec2(cos(a),sin(a))*o.y*150.+id*7.)),rim=smoothstep(.0190,.0200,o.y)*(1.-smoothstep(.0205,.0225,o.y));
    vec3 c=mix(vec3(.088,.070,.054),vec3(.104,.062,.036),rust)*(1.30-.40*smoothstep(.0,.020,o.y)); c=mix(c,vec3(.300,.215,.150),.6*near*smoothstep(.80,.86,dot(normalize(n),normalize(vec3(.62,.64,.45))))*step(o.y,.0180)); return c*(1.-.66*rim);
  }
  if(id>${pc-.5}&&id<${pc+.5}){
    float lay=(o.x*150.+o.y*3.)/6.2832+.34*bnNoise(vec2(o.x*21.,o.y*2.)),k=fwidth(lay),st=abs(fract(lay)-.5)*2.,far=smoothstep(.22,.60,k),w=max(.03,1.2*k),yarn=bnNoise(vec2(lay*9.+o.y*4.,o.y*7.-o.x*60.));
    float cleft=1.-smoothstep(.10,.10+w,st), back=smoothstep(.52-w,.52+w,st+.13*(yarn-.5)); vec3 c=vec3(.215,.132,.064)*(.84+.32*yarn); c=mix(c,vec3(.370,.250,.135)*(.88+.26*yarn),back*.8); c=mix(c,vec3(.052,.031,.022),cleft*.9);
    return mix(c,vec3(.225,.143,.074),far)*shade;
  }
  bool round_=id>${hc-.5}&&id<${hc+9.5}, plank=id>9.5&&id<49.5, kerb=id>49.5&&id<59.5;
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
  if(at.y<${(Yt.top+.012).toFixed(3)}&&at.y>${(Yt.top-.02).toFixed(3)}||kerb){ float in_=shadeOnBoards(q,at.y); lit*=1.-smoothstep(-soft,soft,in_); }
  c*=mix(vec3(1.),mix(round_?vec3(.500,.470,.550):vec3(.455,.430,.560),vec3(1.17,1.11,.99),lit),day);

  float last=smoothstep(.19,.24,uPierHour)*(1.-smoothstep(.31,.38,uPierHour)); if(last>0.&&(kerb||round_)){ float west=dot(normalize(n),normalize(vec3(-.90,.12,-.42))),e_=round_?smoothstep(.70-fw,.70+fw,west+.22*(slow-.5)):smoothstep(.42-fw,.42+fw,west)*.75+step(.5,n.y)*(1.-smoothstep(.010+.012*slow-soft,.010+.012*slow+soft,arris));
    c=mix(c,c*vec3(2.60,1.50,1.05)+vec3(.120,.040,.016),.80*last*min(1.,e_)*(1.-.75*end)*smoothstep(.30,.38,bnNoise(vec2(o.x*2.3+id,3.)))); }
  if(plank) c*=1.-.55*step(.5,n.y)*(1.-smoothstep(.006-soft,.006+soft,${(Wt.t-Wt.w).toFixed(4)}-abs(q.y)+.006*(slow-.5)));


  float low=(round_?smoothstep(.46,.20,at.y):smoothstep(.30,.10,at.y))+.35*(1.-h.w)+.25*smoothstep(.2,.9,-n.z),moss=smoothstep(.70,.72+soft*3.,bnNoise(vec2(o.x*5.,s*37.)+id)*.50+rag*.22+.42*low)*step(n.y,.35)*(1.-end);
  c=mix(c,vec3(.150,.168,.056)*(.75+.5*rag),moss*.50*fine);

  float soak=at.y-sea+.040*(coarse-.5)+.012*(rag-.5),tall=round_?.190:.092,k=soft+.0015,wet=1.-smoothstep(tall-k,tall+k,soak);
  c=mix(c,silver*1.24,.55*(1.-smoothstep(tall+.013-k,tall+.013+k,soak))*(1.-wet)*smoothstep(.36,.42,slow));
  c=mix(c,c*vec3(.50,.52,.53),wet); float weed=1.-smoothstep(tall*.46-k,tall*.46+k,soak+.050*(bnNoise(vec2(s*24.,id))-.5)); c=mix(c,mix(vec3(.022,.034,.022),vec3(.066,.090,.036),smoothstep(.56,.62,rag)),weed*.78);
  c=mix(c,vec3(.200,.225,.215),near*(1.-smoothstep(.0012,.0030,abs(at.y-sea-.010-.004*(coarse-.5))))*smoothstep(.40,.46,slow)*.7);
  return c*shade;
}
`;function Qd(e,t){let n=e.onBeforeCompile;e.onBeforeCompile=o=>{n.call(e,o),Object.assign(o.uniforms,{uPierSea:t,uWoodTile:lt,uPierLow:_n,uPierNone:Bt,uPierHour:za}),o.vertexShader=`attribute vec4 oak, oakHalf; varying vec4 vOak, vOakHalf;
`+o.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vOak=oak; vOakHalf=oakHalf;`),o.fragmentShader=`uniform float uPierSea; varying vec4 vOak, vOakHalf;
`+Gf+Da+E3+o.fragmentShader.replace("#include <opaque_fragment>",`outgoingLight=pierWood(vOak,vOakHalf,vSceneNormal,vSceneWorld,uPierSea);
#include <opaque_fragment>`)},e.customProgramCacheKey=()=>"pier-cut-planes"}function Zd(e,t){let{geometry:n}=e,{position:o,normal:a}=n.attributes;e.updateWorldMatrix(!0,!1);let s=e.matrixWorld.elements;if(Math.abs(s[1])+Math.abs(s[9])+Math.abs(s[4])+Math.abs(s[6])>.001||s[5]<=0)return;let r=1.538,i=.31,d=r+i,h=0;for(let m=0;m<o.count;m++){let c=o.getY(m)*s[5]+s[13];if(c>d||c<r-.002)continue;let f=o.getX(m)*s[0]+o.getZ(m)*s[8]+s[12],l=o.getX(m)*s[2]+o.getZ(m)*s[10]+s[14],u=r-t(f,l)+.045;if(!(u<=0||u>.61)){if(o.setY(m,o.getY(m)-u*(d-c)/(i*s[5])),a){let w=a.getX(m),v=a.getY(m)/(1+u/i),_=a.getZ(m),g=1/Math.max(1e-4,Math.sqrt(w*w+v*v+_*_));a.setXYZ(m,w*g,v*g,_*g)}h++}}return h&&(o.needsUpdate=!0,a&&(a.needsUpdate=!0),n.boundingBox=null,n.computeBoundingSphere()),h}function ep(e,t,n,o,a,s){let r=e.position,i=e._root3q,d=o.elements,h=r.array,m=i.array;if(!(h instanceof Int16Array&&r.normalized&&m instanceof Int16Array))return()=>null;let c=r.isInterleavedBufferAttribute?r.data.stride:r.itemSize,f=r.offset||0,l=n.x/32767,u=n.y/32767,w=n.z/32767,v=d[0]/32767,_=d[5]/32767,g=d[10]/32767,x=a<=2.04?[2.04]:[1,4,8];function y(b,S,k,z,p,E,M){for(let T=b;T<S;T++){let R=t[T],D=t[T+1];if(R===D)continue;let L=m[R*4+3]*(8/32767);if(!L)continue;let F=d[12]+m[R*4]*v,O=d[13]+m[R*4+1]*_,H=d[14]+m[R*4+2]*g,C=(m[4*R]+32768>>11)*32+(m[4*R+2]+32768>>11),q=k[C];if(!q){q=new Float64Array(2+x.length*4);for(let ae=0;ae<q.length;ae+=2)q[ae]=1/0,q[ae+1]=-1/0;k[C]=q,q.number=z.push(q)-1}M[T-b]=q.number,p[0]=Math.min(p[0],F),p[2]=Math.min(p[2],H),E[0]=Math.max(E[0],F),E[2]=Math.max(E[2],H);let A=0,B=0,G=0,P=0,V=0,U=0;for(let ae=R*c+f,oe=D*c+f;ae<oe;ae+=c){let ee=h[ae],se=h[ae+2];A=Math.min(A,ee),B=Math.max(B,ee),G=Math.min(G,se),P=Math.max(P,se);let ne=h[ae+1];V=Math.min(V,ne),U=Math.max(U,ne)}let Q=u*Math.min(1,L);q[0]=Math.min(q[0],O+V*Q),q[1]=Math.max(q[1],O+U*Q);for(let ae=0;ae<x.length;ae++){let oe=Math.min(L,x[ae]),ee=2+ae*4;q[ee]=Math.min(q[ee],F+A*l*oe),q[ee+1]=Math.max(q[ee+1],F+B*l*oe),q[ee+2]=Math.min(q[ee+2],H+G*w*oe),q[ee+3]=Math.max(q[ee+3],H+P*w*oe)}}}return(b,S)=>{let k=[],z=x.map(()=>[]),p=[1/0,0,1/0],E=[-1/0,0,-1/0],M=new Uint16Array(S-b);y(b,S,[],k,p,E,M);for(let T of k)for(let R=0;R<x.length;R++){let D=new Ye,L=2+R*4;D.min.set(T[L]-.39,T[0]-.19,T[L+2]-.39),D.max.set(T[L+1]+.39,T[1]+.02,T[L+3]+.39),z[R].push(D)}return{min:p,max:E,groups:z,knobs:s,tileOf:M}}}var Jd=e=>/^WEB_island_mat$|^WEB_HM_shore_/.test(e.material.name)||/^path_|step_stone$/.test(e.name),tp={path_shale:.08,path_grass:.07,rod_fittings:.08},Vr=[],er=new go;function op(e){return Vr.length=0,e.traverse(t=>{t.isMesh&&(tp[t.name]||t.userData.within)&&Vr.push(t)}),Vr}function vc(e,t,n){let o=e.geometry;return o.boundingSphere||o.computeBoundingSphere(),er.copy(o.boundingSphere).applyMatrix4(e.matrixWorld),e.userData.within?Math.hypot(er.center.x-t.x,er.center.z-t.z)-er.radius>e.userData.within:er.center.distanceTo(t)-er.radius>tp[e.name]*n}function np(e,t,n,o=()=>null,a=()=>[],s=null,r=()=>null,i=()=>null){let d=new Le,h=new Lt,m=[],c=new Le,f=new Lt,l=new K,u=new ze,w=0,v=[];function _(E,M,T,R){let D=v[w-1]||={at:new Le().makeScale(0,0,0),look:null,block:null,bank:null,n:0};return M&&D.look&&D.at.equals(E)&&D.block===T&&D.bank===R&&(!T||T.solid)||(D.n++,D.at.copy(E),D.look=M,D.block=T,D.bank=R),D.n}let g=qs(new Le),x=new Map;function y(E,M){if(!E||!M)return E||M||null;let T=x.get(M);return(!T||T.bank!==E)&&x.set(M,T={bank:E,hides:R=>E.hides(R)||M.hides(R)}),T}function b(){for(;m.length;)m.pop().isolaOccluded=!1}function S(E,M=!1){if(s)for(let T of s.bodies)T.mesh.isolaRanges=!M&&E>0&&T.shown?.[E-1]||null;for(let T of t)T.mesh.isolaRanges=E>0&&T.runs?.[E-1]?.live?T.runs[E-1]:null}let k=e.onBeforeRender,z=e.onAfterShadows,p=e.onAfterRender;return e.onBeforeRender=function(E,M,T){k.apply(this,arguments),w++;let R=n.bladeView!==!1&&!n.lodRangeOff&&T.isPerspectiveCamera&&!T.isArrayCamera;R&&h.setFromProjectionMatrix(d.multiplyMatrices(T.projectionMatrix,T.matrixWorldInverse));let D=R&&n.houseHides!==!1?o(T):null,L=R&&n.bankHides!==!1?i(T):null,F=y(L,D),O=n.bankBodies!==!1&&L?.things||null,H=R&&s?r(T):null,C=_(d,R,D,L);for(let B of t){let{mesh:G,c:P,width:V}=B;if(!P.cells)continue;let U=(B.runs||=[])[w-1]||={starts:new Int32Array(P.cells.first.length),counts:new Int32Array(P.cells.first.length),count:0,live:!1};if(U.live=!n.lodRangeOff,!U.live||!G.visible||G.isolaOccluded)continue;let Q=P.cells.groups[V];(U.sight!==C||U.boxes!==Q||U.culled!==G.frustumCulled||!k1(U.pass,B.pass))&&(z1(B,Q,R&&G.frustumCulled?h:null,G.frustumCulled?F:null,U),U.sight=C,U.boxes=Q,U.culled=G.frustumCulled,U.pass=B.pass),!U.count&&R&&G.frustumCulled&&(G.isolaOccluded=!0,m.push(G))}let q=null;if(s)for(let B of s.bodies){let{mesh:G}=B,P=B.shown||=[];R&&B.frame&&B.frame!==q&&(q=B.frame,f.setFromProjectionMatrix(c.copy(B.frame).invert().premultiply(d)),E?.getDrawingBufferSize&&n.roomLevels!==!1?(l.setFromMatrixPosition(T.matrixWorld).applyMatrix4(B.frame),l.grain=L1.px/(.5*T.projectionMatrix.elements[5]*E.getDrawingBufferSize(u).y)):l.grain=0),R&&G.userData.early&&G.visible&&G.onBeforeRender(E,M,T);let V=R&&n.bodyRuns!==!1&&G.visible&&!G.isolaOccluded?s.pass(B,w-1,B.frame?f:h,B.indoors?H:y(B.frame||Jd(G)?null:O,B.house&&D?.solid?n.houseSelf===!1?null:D.self||null:D),B.frame?l:null,H||D&&!D.solid?0:C):null;P[w-1]=V,V&&!V.count&&(G.isolaOccluded=!0,m.push(G))}if(R&&Vr.length&&E?.getDrawingBufferSize&&n.faint!==!1){l.setFromMatrixPosition(T.matrixWorld);let B=.5*Math.abs(T.projectionMatrix.elements[5])*(E.getRenderTarget()?.height||E.getDrawingBufferSize(u).y);for(let G of Vr)G.visible&&!G.isolaOccluded&&vc(G,l,B)&&(G.isolaOccluded=!0,m.push(G))}let A=y(O,D?.solid?D:null);if(A)for(let{mesh:B,drift:G}of a())(A===D||!Jd(B))&&B.visible&&!B.isolaOccluded&&B.geometry.boundingBox&&A.hides(g.local(B,G))&&(B.isolaOccluded=!0,m.push(B));S(w,!0)},e.onAfterShadows=function(){b(),S(w),z&&z.apply(this,arguments)},e.onAfterRender=function(){p&&p.apply(this,arguments),w=Math.max(0,w-1),S(w)},()=>{b(),w=0,S(0)}}var M3=e=>e!==0&&(e&1)===0,ap=(e,t)=>e?t?Math.max(2,e&-2):e|1:0,rp=(e,t,n)=>(e===4||e===6)&&t.length===(e-2)*3&&n.startsWith(t.join()+",");function sp(e,t,n,o,a,s){if(e.getY(t+n-1)===e.getY(t)&&e.getX(t+n-1)===e.getX(t))return 0;let r=o+Math.min(e.getY(t),e.getY(t+1))*s.y-a;if(!(r>.05&&r<.8))return 0;for(let i=t;i<t+2;i++)e.setY(i,e.getY(i)-(r+.02)/s.y);return r}function ip(e,t,n,o,a){let s=1/0,r=-1/0;for(let d=t;d<t+n;d++){let h=e.getY(d);h<s&&(s=h),h>r&&(r=h)}let i=o+s*a;return i>.03&&i<1&&(r-s)*a>.02?i+.02:0}function lp(e,t,n,o,a){if(!(o>.05&&o<1))return 0;let s=1/0,r=-1/0;for(let i=t;i<t+n;i++){let d=e.getY(i);d<s&&(s=d),d>r&&(r=d)}if(o+s*a>.06||(r-s)*a<.02)return 0;for(let i=t;i<t+n;i++)e.setY(i,e.getY(i)+o/a);return o}function cp(e,t,n){let o=a=>Math.max(-32767,Math.min(32767,Math.round(a)));for(let a=0;a<t.length;a++){let s=3*(t[a]+n[a]-2),r=s+3,i=s-6,d=s-3,h=0,m=0;for(let f=0;f<3;f++){let l=e[s+f]+e[r+f]-e[i+f]-e[d+f],u=e[r+f]-e[s+f];h+=l*l/4,m+=u*u}let c=Math.min(.8,.9*Math.sqrt(m)/Math.max(1,Math.sqrt(h)));for(let f=0;f<3;f++){let l=(e[s+f]+e[r+f])/2,u=l+c*(l-(e[i+f]+e[d+f])/2),w=.03*(e[r+f]-e[s+f]);e[s+f]=o(u-w),e[r+f]=o(u+w)}}}var k3=.27,z3=.23,xc=.22;function fp(e,t,n,o){let a=0,s=[0,0,0,0];for(let r=n;r<o;){if(!M3(t[r*4+3])){r++;continue}let i=r*3;r+=8;let d=0,h=0,m=!1,c=0,f=0,l=0,u=0,w=0,v=0;for(let b=0;b<4;b++){let S=i+b*6,k=e[S+3]-e[S],z=e[S+4]-e[S+1],p=e[S+5]-e[S+2],E=(e[S]+e[S+3])/2,M=(e[S+1]+e[S+4])/2,T=(e[S+2]+e[S+5])/2;s[b]=Math.sqrt(k*k+z*z+p*p),s[b]>h&&(h=s[b]),b&&(d+=Math.sqrt((E-u)**2+(M-w)**2+(T-v)**2),k*c+z*f+p*l<0&&(m=!0)),c=k,f=z,l=p,u=E,w=M,v=T}if(!d||!m&&h<=k3*d&&s[3]<=xc*1.6*h)continue;a++;let _=Math.min(1,z3*d/h),g=0,x=0,y=0;for(let b=0;b<4;b++){let S=i+b*6,k=(e[S+3]-e[S])*g+(e[S+4]-e[S+1])*x+(e[S+5]-e[S+2])*y<0?-1:1,z=k*.5*_*(b===3&&s[3]>xc*h?xc*h/s[3]:1);for(let p=0;p<3;p++){let E=(e[S+p]+e[S+p+3])/2,M=z*(e[S+p+3]-e[S+p]);e[S+p]=Math.round(E-M),e[S+p+3]=Math.round(E+M)}g=e[S+3]-e[S],x=e[S+4]-e[S+1],y=e[S+5]-e[S+2]}}return a}async function up(e,t,n,o){let a=new Uint32Array(e.count+1),s=new Uint16Array(e.count),r=0;for(let i=0;i<e.count;i++){i&&!(i&16383)&&await o();let d=e.getX(i);a[i+1]=a[i]+d,s[i]=Math.round(t.getX(i)*65535),(!n||s[i]<32768||s[i]===65535)&&(r+=d)}return{fileStart:a,bph:s,capacity:r}}async function mp(e,t,n,o,a=!1){let s=e.position,r=e.color,i=e._height4;if(Object.keys(e).length!==3||!s?.normalized||!r?.normalized||!i?.normalized||s.itemSize!==3||r.itemSize!==3||i.itemSize!==4||s.data?.stride!==4||r.data?.stride!==4||s.offset||r.offset||i.isInterleavedBufferAttribute||s.count!==r.count||s.count!==i.count||!(s.array instanceof Int16Array&&r.array instanceof Uint8Array&&i.array instanceof Uint8Array))return null;let d=s.array,h=r.array,m=i.array,c=t.length-1,f=t[c],l=a||f===s.count,u=l?d:new Int16Array(3*f),w=l?h:new Uint8Array(4*f);function v(_,g){let x=3*t[_],y=4*t[_];for(let b=_;b<g;b++){let S=4*t[b+1];for(let k=4*n[b];y<S;k+=4)u[x++]=d[k],u[x++]=d[k+1],u[x++]=d[k+2],w[y++]=h[k],w[y++]=h[k+1],w[y++]=h[k+2],w[y++]=m[k]}}for(let _=0;_<c;_+=8192)_&&await o(),v(_,Math.min(_+8192,c));return{position:new we(u.subarray(0,3*f),3,!0),paint(_,g,x){let y=new J0(w.subarray(4*g,4*x),4);_.setAttribute("color",new gr(y,3,0,!0)),_.setAttribute("_height4",new gr(y,1,3,!0))}}}var T3=2.823529411764706,L3=2,R3=130,gc=e=>(e=Math.imul(e^e>>>15,739982445),e=Math.imul(e^e>>>12,695872825),((e^e>>>15)>>>0)/4294967296);function dp(e,t,n=0,o=65536){let{nb:a,cnt:s,pat:r,root:i,phase:d,pos:h,hf:m,col:c}=e,f=new Uint32Array(a+1),l=new Map,u=new Map;for(let b=0;b<a;b++)f[b+1]=f[b]+s[b];let w=b=>r[b]*16+s[b],v=(b,S)=>(b+512)*1024+S+512,_=b=>[i[b*3]*1,i[b*3+2]*.68];for(let b=0;b<a;b++)if(d[b]<t){let[S,k]=_(b),z=v(Math.floor(S/256),Math.floor(k/256)),p=l.get(z);p||l.set(z,p=[]),p.push(b),p=u.get(w(b)),p||u.set(w(b),p=[]),p.push(b)}let g=new Float32Array(a);for(let b=0;b<a;b++)if(d[b]<t){let S=255;for(let k=f[b];k<f[b+1];k++)S=Math.min(S,m[k*4]);g[b]=S*T3}let x=(b,S,k)=>{let z=i[b*3+1]*.033,p=Math.floor(S/256),E=Math.floor(k/256),M=0,T=0;for(let R=p-1;R<=p+1;R++)for(let D=E-1;D<=E+1;D++)for(let L of l.get(v(R,D))||[]){if(g[L]>600)continue;let F=i[L*3]*1-S,O=i[L*3+2]*.68-k,H=1/(F*F+O*O+900);M+=H*(i[L*3+1]*.033-g[L]),T+=H}return T?z-M/T:0},y=0;for(let b=0;b<a;b++){if(d[b]<t||d[b]>=o)continue;let[S,k]=_(b),z=gc(n+b),p=gc(n+b+1540483477),E=z*6.283185307179586,M=380+380*p,T=S+M*Math.cos(E),R=k+M*Math.sin(E),D=w(b),L=-1,F=1/0,O=Math.floor(T/256),H=Math.floor(R/256),C=x(b,S,k);if(C>R3)continue;for(let U=0;U<=3&&(U-1)*256<F;U++)for(let Q=O-U;Q<=O+U;Q++)for(let ae=H-U;ae<=H+U;ae++)if(Math.max(Math.abs(Q-O),Math.abs(ae-H))===U)for(let oe of l.get(v(Q,ae))||[]){if(w(oe)!==D)continue;let ee=Math.hypot(i[oe*3]*1-T,i[oe*3+2]*.68-R)+L3*Math.abs(g[oe]-C);ee<F&&(F=ee,L=oe)}if(L<0){let U=u.get(D);if(!U)continue;L=U[Math.floor(p*U.length)]}let q=(gc(n+b+461845907)-.5)*.9,A=Math.cos(q),B=Math.sin(q),G=f[b]*4,P=f[L]*4,V=s[b]*4;for(let U=0;U<V;U+=4){let Q=h[P+U],ae=h[P+U+2];h[G+U]=Math.round(A*Q+B*ae),h[G+U+1]=h[P+U+1],h[G+U+2]=Math.round(A*ae-B*Q),m[G+U]=m[P+U],c[G+U]=c[P+U],c[G+U+1]=c[P+U+1],c[G+U+2]=c[P+U+2]}y++}return y}var Sc="ISOLA_meadow_codec",A3=843271497,wc=11,gi=1<<wc,pp=1<<23,yi=64,bc=yi+88,D3=0,H3=1,B3=11,W3=12,N3=13,P3=14,O3=24,gp=32,yp=gp+128,wp=yp+64,bp=wp+48,hp=bp+8;var vp=e=>e>>>1^-(e&1),C3=255/720,Sp=8192,Ei=32768,F3=e=>{let t=Math.imul(e^e>>>16^1013904242,73244475);return t=Math.imul(t^t>>>15,739982445),t^=t>>>14,(t>>>8)%65535};function wi(e,t,n){e[t]=n-.5,e[t+1]=n+.5}function Si(e,t,n,o){return Math.round((n-(e[t]+e[t+1])*.5)*o)}function bi(e,t,n,o,a){let s=Si(e,t,n,a),r=n-.5-s*o,i=n+.5-s*o,d=r>e[t]?r:e[t],h=i<e[t+1]?i:e[t+1];return d<h?(e[t]=d,e[t+1]=h,!0):(e[t]=r,e[t+1]=i,!1)}var I3=(e,t)=>e>>t&1&&e>>t+1===0;function yc(e,t,n,o,a,s,r){let i=new Float64Array(2),d=!1;for(let h=0;h<n;h++){if(I3(r,h))continue;if(!d){wi(i,0,e[(t+h)*4+o]),d=!0;continue}let m=e[(t+h)*4+o],c=Si(i,0,m,s),f=Math.round(c*a+i[0]),l=Math.round(c*a+i[1]);if(m!==f&&(m!==l||l===f)||!bi(i,0,m,a,s))return 0}return 1}function q3(e,t,n){let o=255;for(let s=0;s<n;s++)e[(t+s)*4]<o&&(o=e[(t+s)*4]);let a=0;for(let s=0;s<n;s++)e[(t+s)*4]===o&&(a|=1<<s);return a}function G3(e,t,n,o){let{nb:a,cnt:s,pat:r,root:i}=n,d=0,h=0,m=0;for(let f=0;f<a;f++){if(o.upTo&&n.phase[f]>=o.upTo)continue;let l=s[f]=e.res(D3,8,s[f]);r[f]=e.res(H3+(l<9?l:9),0,r[f]),d=i[f*3]=e.res(B3,d,i[f*3]),h=i[f*3+1]=e.res(W3,h,i[f*3+1]),m=i[f*3+2]=e.res(N3,m,i[f*3+2])}let c=new Uint32Array(a+1);for(let f=0;f<a;f++)c[f+1]=c[f]+s[f];xp(e,n,o,c,!0),t&&xp(t,n,o,c,!1)}function xp(e,t,n,o,a){let{nb:s,cnt:r,pat:i,phase:d,pos:h,hf:m,col:c}=t,f=e.enc,l=n.w,u=n.cw,w=n.cs,v=[n.step[0],n.step[2],n.step[1]],_=v.map(E=>1/E),g=new Float64Array(24),x=new Float64Array(32),y=new Float64Array(6),b=new Float64Array(3),S=[];for(let E of Object.keys(l)){let M=new Float64Array(256);l[E].forEach((T,R)=>{T&&T.forEach((D,L)=>D.forEach((F,O)=>{M[(R*4+L)*8+O]=F}))}),S[E]=M}let k=128,z=128,p=128;for(let E=0;E<s;E++){if(d[E]<Sp!==a)continue;let M=o[E],T=r[E],R=i[E],D=R===0&&T===8?0:1,L=S[R],F=u[R],O=e.res(P3+(T<9?T:9),3,f?q3(m,M,T):0),H=e.res(O3+D,5,f?yc(h,M,T,0,v[0],_[0],O)|yc(h,M,T,1,v[1],_[1],O)<<1|yc(h,M,T,2,v[2],_[2],O)<<2:0),C=0,q=0,A=0,B=!1;for(let V=0;V<T;V++){let U=(M+V)*4,Q=O>>V&1,ae=Q&&O>>V+1===0,oe=gp+(D*8+(V<7?V:7))*8;if(ae)h[U]=e.res(oe+6,-C,h[U]),h[U+2]=e.res(oe+6,-A,h[U+2]),h[U+1]=e.res(oe+6,-q,h[U+1]);else{if(V===0)b[0]=0,b[1]=0,b[2]=0;else if(L){let re=g[0],ve=g[1],Z=g[2],J=V*32;for(let $=1;$<V;$++){let N=x[$*4],Y=x[$*4+1],ce=x[$*4+2],me=L[J+$-1],fe=L[J+8+$-1];re+=me*N-fe*ce,Z+=me*ce+fe*N,ve+=L[J+16+$-1]*Y+L[J+24+$-1]*x[$*4+3]}b[0]=re,b[1]=ve,b[2]=Z}else b[0]=g[(V-1)*3],b[1]=g[(V-1)*3+1],b[2]=g[(V-1)*3+2];for(let re=0;re<3;re++){let ve=U+re;if(B&&H>>re&1){let Z=v[re],J=e.res(oe+3+re,Si(y,re*2,b[re],_[re]),f?Si(y,re*2,h[ve],_[re]):0),$=J*Z+y[re*2],N=J*Z+y[re*2+1],Y=Math.round($),ce=Math.round(N);if(Y===ce)h[ve]=Y;else{let me=(Y+.5-$)/(N-$),fe=me<0?0:me>=1?7:Math.floor(me*8);h[ve]=Y+e.res(bp+fe,0,h[ve]-Y)}}else h[ve]=e.res(oe+re,Math.round(b[re]),h[ve])}}let ee=h[U],se=h[U+1],ne=h[U+2];if(g[V*3]=ee,g[V*3+1]=se,g[V*3+2]=ne,V){let re=ee-g[0],ve=ne-g[2];x[V*4]=re,x[V*4+1]=se-g[1],x[V*4+2]=ve,x[V*4+3]=Math.sqrt(re*re+ve*ve)}Q&&(C+=ee,q+=se,A+=ne),!ae&&(B?(H&1&&bi(y,0,ee,v[0],_[0]),H&2&&bi(y,2,se,v[1],_[1]),H&4&&bi(y,4,ne,v[2],_[2])):(wi(y,0,ee),wi(y,2,se),wi(y,4,ne),B=!0))}let G=-1;for(let V=0;V<T;V++){let U=(M+V)*4,Q=O>>V&1,ae=yp+(D*8+(V<7?V:7))*4,oe;if(Q&&G>=0)oe=e.res(ae,G,m[U]);else{let ee=-1,se=-1;for(let re=V-1;re>=0;re--){let ve=m[(M+re)*4];if(ve>0&&ve<255){ee=re;break}se<0&&(se=re)}let ne=ee>=0?1:2;if(ee<0&&(ee=se),ee>=0){let re=Math.round(m[(M+ee)*4]+C3*(g[V*3+1]-g[ee*3+1]));re=re<0?0:re>255?255:re,oe=e.res(ae+ne,re,m[U])}else oe=e.res(ae+3,0,m[U])}m[U]=oe,Q&&G<0&&(G=oe)}let P=M*4;for(let V=0;V<T;V++){let U=(M+V)*4,Q=D*8+(V<7?V:7),ae=wp+Q*3,oe=F&&F[V],ee,se,ne;if(V===0)ee=z,se=k,ne=p;else if(oe){let N=c[P],Y=c[P+1],ce=c[P+2],me=oe[0],fe=oe[1],X=oe[2];se=N+me[V-1],ee=Y+fe[V-1],ne=ce+X[V-1];for(let te=1;te<V;te++){let ie=P+te*4;se+=me[te-1]*(c[ie]-N),ee+=fe[te-1]*(c[ie+1]-Y),ne+=X[te-1]*(c[ie+2]-ce)}}else se=c[U-4],ee=c[U-3],ne=c[U-2];let re=e.res(ae+1,Math.round(ee),c[U+1]),ve=re-ee,Z=w[Q],J=e.res(ae,Math.round(se+Z[0]*ve),c[U]),$=e.res(ae+2,Math.round(ne+Z[1]*ve),c[U+2]);c[U]=J,c[U+1]=re,c[U+2]=$,V===0&&(k=J,z=re,p=$)}}}function _p(e){let t=0,n=()=>{let r=0,i=0,d;do d=e[t++],r+=(d&127)*2**i,i+=7;while(d&128);return r},o=new Uint32Array(hp*bc),a=new Uint8Array(hp*gi),s=n();for(let r=0;r<s;r++){let i=n(),d=n(),h=0,m=0;for(let c=0;c<d;c++){h+=n();let f=n();o[i*bc+h]=f|m<<16,a.fill(h,i*gi+m,i*gi+m+f),m+=f}}return{fc:o,lut:a}}var _i=class{constructor(t,n,o){this.enc=!1,this.fc=t.fc,this.lut=t.lut,this.buf=n,this.p=4,this.x=(n[0]|n[1]<<8|n[2]<<16|n[3]<<24)>>>0,this.bits=o,this.bp=0,this.acc=0,this.nacc=0}raw(t){for(;this.nacc<t;)this.acc|=(this.bits[this.bp++]|0)<<this.nacc,this.nacc+=8;let n=this.acc&(1<<t)-1;return this.acc>>>=t,this.nacc-=t,n}res(t,n){let o=this.x,a=o&gi-1,s=this.lut[t<<wc|a],r=this.fc[t*bc+s];if(o=(r&65535)*(o>>>wc)+a-(r>>>16),o<pp){let h=this.buf;do o=(o<<8|h[this.p++])>>>0;while(o<pp)}if(this.x=o,s<yi)return n+vp(s);let i=s-yi,d=i>>2;return n+vp(((4|i&3)<<d|this.raw(d))+yi-4)}};function Ep(e){let t=e instanceof Uint8Array?e:new Uint8Array(e),n=new DataView(t.buffer,t.byteOffset,t.byteLength);if(n.getUint32(0,!0)!==A3)throw new Error("meadow codec: not a packed meadow (or an older one)");let o=n.getUint32(4,!0),a=JSON.parse(new TextDecoder().decode(t.subarray(8,8+o)));return a.body=8+o,a}function U3(e,t){return{nb:e,nv:t,cnt:new Uint8Array(e),pat:new Uint8Array(e),root:new Int16Array(e*3),phase:new Uint16Array(e),pos:new Int16Array(t*4),hf:new Uint8Array(t*4),col:new Uint8Array(t*4)}}function Mp(e,t,n,o,a,s=!1){let r=U3(n.nb,n.nv);for(let i=0;i<n.nb;i++)r.phase[i]=F3(n.b0+i);return G3(new _i(e,o.rans,o.bits),a?new _i(e,a.rans,a.bits):null,r,t),s&&!a&&dp(r,Sp,n.b0,s===!0?65536:s),V3(r)}var kp={position:[4,2,"v"],height:[4,1,"v"],color:[4,1,"v"],root:[4,2,"b"],phase:[2,2,"b"],count:[4,1,"b"],pattern:[4,1,"b"]};function V3(e){let{nb:t}=e,n=new Int16Array(t*4),o=new Uint16Array(t*2),a=new Uint8Array(t*4),s=new Uint8Array(t*4);for(let r=0;r<t;r++)n[r*4]=e.root[r*3],n[r*4+1]=e.root[r*3+1],n[r*4+2]=e.root[r*3+2],o[r*2]=e.phase[r],a[r*4]=e.cnt[r],s[r*4]=e.pat[r];return{position:e.pos.buffer,height:e.hf.buffer,color:e.col.buffer,root:n.buffer,phase:o.buffer,count:a.buffer,pattern:s.buffer}}function _c(e,t,n,o){let a=t instanceof Uint8Array?t:new Uint8Array(t),s=e.body+e.tablesLength+o.a,r={rans:a.subarray(s,s+o.aRans),bits:a.subarray(s+o.aRans,s+o.aRans+o.aBits)},i=null;if(n){let d=n instanceof Uint8Array?n:new Uint8Array(n);i={rans:d.subarray(o.b,o.b+o.bRans),bits:d.subarray(o.b+o.bRans,o.b+o.bRans+o.bBits)}}return{a:r,b:i}}function Ec(e,t){return(t instanceof Uint8Array?t:new Uint8Array(t)).subarray(e.body,e.body+e.tablesLength)}async function zp({o:e,mat:t,name:n,table:o,meshes:a,homeInverse:s,groundY:r,ground:i,footprint:d,half:h,maxWidth:m,knobs:c,rootQuant:f,windify:l,breathe:u,expanded:w}){let v=e.geometry,_=o.geometry||o.children[0]?.geometry,g=v.userData||{};wt({type:"stage",stage:"expanding"});let x=g.patterns||[],y={root:_.attributes.position,col:_.attributes.color||null,ph:_.attributes._phase,cnt:_.attributes._count,pat:_.attributes._pattern},b=!!v.attributes.color,S=y.root.count,k=v.attributes.position.count,z=performance.now();o.updateWorldMatrix(!0,!1);let p=(o.geometry?o:o.children[0]).matrixWorld,E=new K,M=Uint16Array.from({length:S},(X,te)=>y.pat.getX(te)),T=x.map(X=>X.join()===Is),R=x.map(X=>X.length/3),D=x.map(X=>X.join()===Is?h?S1:b1:X),L=p1(v,e.scale,s,i,d),F=h,{fileStart:O,bph:H,capacity:C}=await up(y.cnt,y.ph,F,u),q=new Int16Array(C*4),A=b?null:new Uint8Array(C*3),B=new Uint16Array(C),G=0,P=x.map(X=>rp(Math.max(...X)+1,X,Is)),V=[],U=[],Q=new Uint32Array(S+1),ae=new Float32Array(S*3);for(let X=0;X<S;X++){(X&16383)===0&&X&&await u({type:"stage",stage:"expanding",frac:.6*X/S});let te=Math.round(y.root.getX(X)*32767),ie=Math.round(y.root.getY(X)*32767),_e=Math.round(y.root.getZ(X)*32767);E.set(te,ie,_e).divideScalar(32767).applyMatrix4(p),ae[X*3]=E.x,ae[X*3+1]=E.y,ae[X*3+2]=E.z;let xe=O[X+1]-O[X],Ee=H[X];if(Q[X]=G,H[X]=Ee===65535?0:Ee,F&&H[X]>=Ei)continue;let Se=L(E.x,E.y,E.z,O[X],xe,H[X]/65535),Te=Se?xe:F?0:xe&1;if(!Te)continue;let be=Se?d1(E.x,E.y,E.z,s,r,v.attributes.position,O[X],e.scale):0;Se&&!P[M[X]]&&(be-=ip(v.attributes.position,O[X],xe,E.y+be-r(E.x,E.z),e.scale.y)),Se&&P[M[X]]&&(V.push(G),U.push(xe),sp(v.attributes.position,O[X],xe,E.y,r(E.x,E.z),e.scale)),Se&&(be-=lp(v.attributes.position,O[X],xe,E.y+be-r(E.x,E.z),e.scale.y));let De=ie+Math.round(be*(32767/p.elements[5])),Xe=ap(Se,xe===8&&T[M[X]]);for(let $e=0;$e<Te;$e++){let Qe=(G+$e)*4;q[Qe]=te,q[Qe+1]=De,q[Qe+2]=_e,q[Qe+3]=Xe,B[G+$e]=Ee}if(A){let $e=Math.round(y.col.getX(X)*255),Qe=Math.round(y.col.getY(X)*255),Zt=Math.round(y.col.getZ(X)*255);for(let _t=0;_t<Te;_t++)A[(G+_t)*3]=$e,A[(G+_t)*3+1]=Qe,A[(G+_t)*3+2]=Zt}G+=Te}Q[S]=G,O[S]!==k&&console.warn("meadow repack: vertex count mismatch",O[S],k);let oe=X=>Q[X+1]>Q[X]&&q[Q[X]*4+3]!==0;{let X=new K,te=new xt,ie=new K;p.decompose(X,te,ie),Math.abs(te.w)<.9999&&console.warn("meadow repack: the table node is rotated; roots will be off"),f.c.value.copy(X),f.h.value.copy(ie)}v.attributes._height&&!v.attributes._height4&&(v.setAttribute("_height4",v.attributes._height),v.deleteAttribute("_height"));let ee={},se=X=>{let te=X.isInterleavedBufferAttribute?X.data.array:X.array,ie=X.itemSize,_e=X.isInterleavedBufferAttribute?X.data.stride:ie,xe=X.isInterleavedBufferAttribute?X.offset:0,Ee=new te.constructor(G*ie);for(let Se=0;Se<S;Se++){let Te=Q[Se+1]-Q[Se];if(!Te)continue;let be=Q[Se]*ie,De=O[Se]*_e+xe;for(let Xe=0;Xe<Te;Xe++,be+=ie,De+=_e)for(let $e=0;$e<ie;$e++)Ee[be+$e]=te[De+$e]}return new we(Ee,ie,X.normalized)},ne=await mp(v.attributes,Q,O,u,!F);if(ne){ee.position=ne.position,cp(ne.position.array,V,U);for(let X=0;X<S;X+=32768)fp(ne.position.array,q,Q[X],Q[Math.min(S,X+32768)]),await u()}else for(let[X,te]of Object.entries(v.attributes))ee[X]=G<k?se(te):te;F&&await u(),ee._root3q=new we(q.subarray(0,G*4),4,!0),ee._phase=new we(B.subarray(0,G),1,!0),A&&(ee.color=new we(A.subarray(0,G*3),3,!0));let re=(X,te,ie)=>X.isInterleavedBufferAttribute?new gr(X.data,X.itemSize,X.offset+te*X.data.stride,X.normalized):new we(X.array.subarray(te*X.itemSize,ie*X.itemSize),X.itemSize,X.normalized),ve=_.userData||{},Z=ep(ee,Q,e.scale,p,m,c),J=ve.bladeChunks&&ve.bladeChunks.length?ve.bladeChunks:[{bladeStart:0,bladeCount:S}],$=(X,te)=>E.set(X[te],X[te+1],X[te+2]).divideScalar(32767).applyMatrix4(p).toArray().map(Math.fround),N=(X,te,ie)=>{if(!X.runs)return Y(te,ie);let _e=Math.ceil(X.bladeCount/4),xe=X.runs.slice(Math.floor((te-X.bladeStart)/_e),Math.ceil((ie-X.bladeStart)/_e)),Ee=xe.map(Te=>$(Te,0)),Se=xe.map(Te=>$(Te,3));return{min:[0,1,2].map(Te=>Math.min(...Ee.map(be=>be[Te]))),max:[0,1,2].map(Te=>Math.max(...Se.map(be=>be[Te])))}};function Y(X,te){let ie=1/0,_e=1/0,xe=1/0,Ee=-1/0,Se=-1/0,Te=-1/0;for(let be=X*3;be<te*3;be+=3){let De=ae[be],Xe=ae[be+1],$e=ae[be+2];ie=Math.min(ie,De),_e=Math.min(_e,Xe),xe=Math.min(xe,$e),Ee=Math.max(Ee,De),Se=Math.max(Se,Xe),Te=Math.max(Te,$e)}return{min:[ie,_e,xe],max:[Ee,Se,Te]}}let ce=[];for(let X=0;X<J.length;X++){let te=J[X],ie=te.bladeStart+te.bladeCount,{min:_e,max:xe}=N(te,te.bladeStart,ie),Ee=te.max?[0,1,2].map(De=>Math.max(te.max[De]-xe[De],_e[De]-te.min[De],0)):[1,1,1],Se=Math.ceil(te.bladeCount/4),Te=F?Q:O,be=te.bladeStart;for(;be<ie;){let De=be,Xe=0;for(;De<ie&&De-be<Se;){let qe=Te[De+1]-Te[De];if(Xe+qe>65535)break;Xe+=qe,De++}De===be&&(De=be+1);let $e=1048576,Qe=Z(be,De),{tileOf:Zt}=Qe,_t=new Float64Array(De-be),Gt=0,Jt=0,qn=0;for(let qe=be;qe<De;qe++)oe(qe)&&(_t[Gt++]=(Zt[qe-be]*65536+H[qe])*$e+(qe-be),Jt+=R[M[qe]]||0,qn+=D[M[qe]]?.length||0);_t.subarray(0,Gt).sort();let wn=new Uint16Array(Jt*3+qn),Pt=new Float32Array(Gt),ya=new Uint32Array(Gt),Ho=new Uint32Array(Gt),bn=Jt*3,Gn=Q[be],mr=Q[De],wa=0,Sn=0,dr=bn;Qe.first=new Uint32Array(Qe.groups[0].length+1).fill(Gt),delete Qe.tileOf;for(let qe=0;qe<Gt;qe++){let Un=be+_t[qe]%$e,fs=H[Un];for(;Sn<=Zt[Un-be];)Qe.first[Sn++]=qe;let Sa=x[M[Un]],pr=Q[Un]-Gn;for(let Ko=0;Ko<Sa.length;Ko++)wn[wa++]=pr+Sa[Ko];Pt[qe]=Math.fround(fs/65535),ya[qe]=wa;let hr=D[M[Un]];for(let Ko=0;Ko<hr.length;Ko++)wn[dr++]=pr+hr[Ko];Ho[qe]=dr}let{min:ba,max:cs}=N(te,be,De);for(let qe=0;qe<3;qe++)ba[qe]-=Ee[qe],cs[qe]+=Ee[qe];ce.push({vA:Gn,vB:mr,index:wn,min:ba,max:cs,lodR1:Pt,lodEnd:ya,slimEnd:Ho,whole:bn,cells:Qe}),be=De}await u({type:"stage",stage:"expanding",frac:.6+.4*(X+1)/J.length})}o.removeFromParent(),_.dispose(),w(),console.info(`meadow repack: ${S} blades, ${G+" of "+k+(F?" verts (phone: half the blades)":" verts")}, ${x.length} patterns, ${ce.length} sub-chunks (uint16) expanded in ${(performance.now()-z).toFixed(0)} ms`),e.updateWorldMatrix(!0,!1);let me=new K;e.matrixWorld.decompose(new K,new xt,me),t.vertexColors=!0,t.needsUpdate=!0,l(t,"blade",!0,me.toArray(),!0,!0,!0);let fe=[];ce.forEach((X,te)=>{let ie=new Ue;for(let[Ee,Se]of Object.entries(ee))ie.setAttribute(Ee,re(Se,X.vA,X.vB));ne&&ne.paint(ie,X.vA,X.vB),ie.setIndex(new we(X.index,1)),X.index=null;let _e=new Ye;_e.min.set(...X.min).divide(e.scale),_e.max.set(...X.max).divide(e.scale),ie.boundingBox=_e,ie.boundingSphere=_e.getBoundingSphere(new go),ie.userData=v.userData;let xe;te===0?(xe=e,e.geometry=ie):(xe=new Ae(ie,e.material),xe.name=e.name+"_c"+te,xe.userData=e.userData,xe.castShadow=e.castShadow,xe.receiveShadow=e.receiveShadow,e.parent.add(xe),xe.position.copy(e.position),xe.quaternion.copy(e.quaternion),xe.scale.copy(e.scale),a.push(xe)),fe.push(xe),en.push({mesh:xe,c:X})}),v.dispose(),console.info(`blades: ${fe.length} frustum-culled sub-chunks`),e.userData.keepPainted=!0,e.userData.shadowRole={material:n,cast:!1,receive:!0,response:"meadow"}}var $r=-3.52,Tp=.812,Mi=.28,$3=.015,{abs:j3,floor:Lp,max:K3,min:Rp,round:Ap}=Math;function X3(e){let t=Et.x[0]+.12,n=Et.x[1]-.12,o=Rp($r-Et.z[0],Et.z[1]-$r)-.12,a=Ap((n-t)/Mi),s=Ap((o-.06)/Mi),r=new K,i=[],d=[],h=[0,1].map(()=>new Float32Array((a+1)*(s+1)).fill(1/0));for(let[m,c]of e)for(let f=0;f<m.count;f++){r.fromBufferAttribute(m,f).applyMatrix4(c);let l=j3(r.z-$r),u=Lp((r.x-t)/Mi),w=Lp((l-.06)/Mi),v=r.y+Tp*l,_=h[r.z>$r?1:0];for(let g of[u,u+1])for(let x of[w,w+1])g>=0&&g<=a&&x>=0&&x<=s&&(_[x*(a+1)+g]=Rp(_[x*(a+1)+g],v))}return h.forEach((m,c)=>{let f=i.length/3,l=0;for(let u of m)u<1/0&&(l=K3(l,u));if(l)for(let u=0;u<=s;u++)for(let w=0;w<=a;w++){let v=m[u*(a+1)+w],_=.06+(o-.06)*u/s;if(i.push(t+(n-t)*w/a,(v<1/0?v:l-.25)-Tp*_-$3,$r+(c?_:-_)),w&&u){let g=f+u*(a+1)+w;d.push(g,g-1,g-a-1,g-1,g-a-2,g-a-1)}}}),{pos:i,index:d}}function Dp(e,t,n){let o=new Le().copy(n.matrixWorld).invert(),a=[];e.traverse(h=>{let m=h.material?.name,c=h.isMesh&&h.geometry.attributes.position;c&&(m===t.materials.roofPaint1||m===t.materials.roofPaint2)&&(c.array||c.data?.array)&&(h.updateWorldMatrix(!0,!1),a.push([c,o.clone().multiply(h.matrixWorld)]))});let{pos:s,index:r}=X3(a);if(!r.length)return null;let i=new Ue;i.setAttribute("position",new mt(s,3)),i.setAttribute("normal",new mt(s.map((h,m)=>m%3===1?1:0),3)),i.setIndex(r);let d=new Ae(i,new co({color:3809557,side:Je}));return d.name="The boards under the tiles",d.userData.houseWarp=d.userData.keepPainted=!0,n.add(d),d}var Y3=({planes:e},{min:t,max:n})=>!!e&&e.every(({normal:{x:o,y:a,z:s},constant:r})=>o*(o>0?t.x:n.x)+a*(a>0?t.y:n.y)+s*(s>0?t.z:n.z)+r>=1e-6),Mc=128,Np=2400,Hp=2;function Q3(e,t=Np){let n=e.geometry,o=n?.attributes.position,a=e.material;return!!(e.isMesh&&!e.isSkinnedMesh&&!e.isInstancedMesh&&!e.isBatchedMesh&&!n.isInstancedBufferGeometry&&e.frustumCulled&&!Array.isArray(a)&&!n.groups.length&&!n.morphAttributes.position&&!n.userData.dynamic&&!e.userData.dynamic&&o&&!o.isGLBufferAttribute&&(o.isInterleavedBufferAttribute?o.data.array:o.array)&&(!n.index||n.index.array)&&(n.index?n.index.count:o.count)>=t*3)}var Z3=new Le;function Bp(e,t,n,o=e.geometry.attributes.position,a=null){let s=(a?Z3.multiplyMatrices(a,e.matrixWorld):e.matrixWorld).elements,r=t?t.length:o.count,i=o.isInterleavedBufferAttribute?o.data.array:o.array,d=o.isInterleavedBufferAttribute?o.data.stride:o.itemSize,h=o.offset||0,m=o.normalized?i instanceof Int16Array?1/32767:i instanceof Uint16Array?1/65535:i instanceof Int8Array?1/127:1/255:1,c=[];for(let f=0;f<r;f+=Mc*3){let l=new Ye,{min:u,max:w}=l;for(let v=f,_=Math.min(r,f+Mc*3);v<_;v++){let g=(t?t[v]:v)*d+h,x=i[g]*m,y=i[g+1]*m,b=i[g+2]*m,S=s[0]*x+s[4]*y+s[8]*b+s[12],k=s[1]*x+s[5]*y+s[9]*b+s[13],z=s[2]*x+s[6]*y+s[10]*b+s[14];S<u.x&&(u.x=S),S>w.x&&(w.x=S),k<u.y&&(u.y=k),k>w.y&&(w.y=k),z<u.z&&(u.z=z),z>w.z&&(w.z=z)}c.push(l.expandByScalar(n))}return c}function Pp(){let e=[],t=new WeakSet,n=[],o={};function a(c,f=.02,l=!1){if(t.has(c)||!Q3(c,l||c.userData.houseWarp?1:Np))return null;t.add(c),c.updateWorldMatrix(!0,!1);let u=c.geometry,w=new Map,v=c.matrixWorld.clone(),_=l?.isMatrix4?n.find(x=>x.equals(l))||n[n.push(l.clone())-1]:null;for(let x of new Set([u.index,c.userData.lod?.near,c.userData.lod?.far,...(c.userData.lod?.fine||[]).map(y=>y.index)])){if(x===void 0||x&&!x.array)continue;let y=Bp(c,x?x.array:null,f,void 0,_),b=new Ye;for(let S of y)b.union(S),_&&(S.room=!0,S.slack=Math.max(0,f-.02));w.set(x||o,{boxes:y,all:b,bytes:x?x.array.BYTES_PER_ELEMENT:1,count:x?x.count:u.attributes.position.count})}let g={mesh:c,g:u,at:v,levels:w,runs:[],stray:f,indoors:!!l,frame:_,house:!!c.userData.houseWarp,own:c.onBeforeRender!==Ma.prototype.onBeforeRender&&!c.userData.early,most:Math.max(...[...w.values()].map(x=>x.boxes.length))};return e.push(g),g}function s(c,f=null){let l=e.find(_=>_.mesh===c),u=c.userData.lod,w=c.geometry.attributes.position;if(!l||!u||!l.at.equals(c.matrixWorld))return;let v=f?{array:f,itemSize:3,count:f.length/3}:w;if(v.isInterleavedBufferAttribute?v.data.array:v.array){for(let _ of[u.near,u.far,...(u.fine||[]).map(g=>g.index)])if(_?.array&&!l.levels.has(_)){let g=Bp(c,_.array,l.stray,v,l.frame),x=new Ye;for(let y of g)x.union(y),l.frame&&(y.room=!0,y.slack=Math.max(0,l.stray-.02));l.levels.set(_,{boxes:g,all:x,bytes:_.array.BYTES_PER_ELEMENT,count:_.count}),g.length>l.most&&(l.most=g.length,l.runs.length=0)}}}function r(c,f,{whole:l,ranges:u,boxes:w,levels:v},_){let g=e.find(b=>b.mesh===c);if(!g||!g.frame||g.own||!g.levels.has(c.geometry.index))return!1;let x=[],y=new Ye;for(let b=0;b<w.length;b+=6){let S=new Ye;S.min.fromArray(w,b),S.max.fromArray(w,b+3),S.expandByScalar(g.stray),S.room=!0,S.slack=Math.max(0,g.stray-.02),x.push(S),y.union(S)}return g.levels.set(f,{boxes:x,all:y,bytes:f.array.BYTES_PER_ELEMENT,count:l,ranges:u,levels:v,errors:_}),x.length>g.most&&(g.most=x.length,g.runs.length=0),c.geometry.setIndex(f),c.geometry.setDrawRange(0,l),!0}let i={starts:new Int32Array(1),counts:new Int32Array(1),count:0,drawn:0};function d(c,f,l,u,w=null,v=0){let{mesh:_,g,at:x}=c,y=_.geometry===g?c.levels.get(g.index||o):null;if(!y||!_.frustumCulled||!x.equals(_.matrixWorld))return null;let{count:b}=y,S=c.runs[f]||={starts:new Int32Array(c.most),counts:new Int32Array(c.most),count:0,drawn:0},k=Math.max(0,g.drawRange.start),z=Math.min(b,k+g.drawRange.count),p=w?w.grain:0;return v&&S.sight===v&&S.level===y&&S.block===u&&S.grain===p&&S.from===k&&S.upto===z?S.said:(S.sight=v,S.level=y,S.block=u,S.grain=p,S.from=k,S.upto=z,S.said=h(c,y,S,l,u,w,k,z))}function h(c,f,l,u,w,v,_,g){let{boxes:x,bytes:y}=f;if(l.count=l.drawn=0,!u.intersectsBox(f.all))return l;let b=Y3(u,f.all);if(w?.apart?.(f.all)&&(w=null),c.own)return x.some(E=>(b||u.intersectsBox(E))&&!(w&&w.hides(E)))?null:i;if(f.ranges){let{ranges:E,levels:M,errors:T}=f,R=0,D=-1;for(let L=0;L<x.length;L++){let F=x[L];if(!(b||u.intersectsBox(F))||w&&w.hides(F))continue;let O=0;if(v){let q=Math.max(F.min.x-v.x,0,v.x-F.max.x),A=Math.max(F.min.y-v.y,0,v.y-F.max.y),B=Math.max(F.min.z-v.z,0,v.z-F.max.z),G=Math.sqrt(q*q+A*A+B*B)*v.grain;for(;O<T.length&&T[O]<=G;)O++}let H=E[(L*M+O)*2],C=E[(L*M+O)*2+1];C&&(H===D?l.counts[R-1]+=C:(l.starts[R]=H*y,l.counts[R++]=C),D=H+C,l.drawn+=C)}return l.count=R,l}let S=Mc*3,k=0,z=-Hp-2,p=0;for(let E=Math.floor(_/S),M=Math.min(x.length,Math.ceil(g/S));E<M;E++){if(!(b||u.intersectsBox(x[E]))||w&&w.hides(x[E]))continue;let T=Math.max(_,E*S),R=Math.min(g,(E+1)*S);k&&E-z<=Hp+1?l.counts[k-1]+=R-p:(l.starts[k]=T*y,l.counts[k++]=R-T),z=E,p=R}l.count=k;for(let E=0;E<k;E++)l.drawn+=l.counts[E];return l}return{add:a,boxesNow:c=>e.find(l=>l.mesh===c&&!l.frame)?.levels.get(c.geometry.index||o)?.boxes||null,has:c=>e.some(f=>f.mesh===c),levelsOf:s,graded:r,pass:d,bodies:e}}var Wp={path_shale:.3,"The log store":.05,"The garden tools":.05,"The boat gear":.05,path_grass:1,wall_grass:1,front_border:1};function jr(e,t){if(!e.isMesh)return 0;if(e.name.startsWith("seedheads_")||e.name.startsWith("reedbed_"))return 1;if(Wp[e.name])return Wp[e.name];let n=e.material?.name||"";return e.userData.houseWarp?.22:n===t.materials.pier||n==="WEB_island_mat"?.15:e.name.includes(t.substrings.bench)?.06:0}var{PI:Bn,abs:Op,asin:Cp,atan2:Fp,cos:J3,floor:Ip,hypot:qp,max:la,min:tr,sin:e5,tan:Gp}=Math,kc=.5*Bn/180,zc=.4,t5=.3,Up=3200,Vp=-.4,$p=.3;function jp(e){let{N:t,x0:n,z0:o,cw:a,ch:s,h:r}=e,i=new Float32Array(t*t).fill(-9);for(let m=0;m<t-1;m++)for(let c=0;c<t-1;c++){let f=m*t+c;i[f]=tr(r[f],r[f+1],r[f+t],r[f+t+1])}let d=n+t*a,h=o+t*s;return function(c,f){let l=c.matrixWorld.elements,u=c.projectionMatrixInverse.elements,w=l[12],v=l[13],_=l[14],g=Fp(-l[10],-l[8]),x=0,y=0,b=-Bn/2,S=Bn/2;if(!(v>1))return!0;for(let T=0;T<16;T++){let R=T%4/2-1,D=[R,1,-R,-1][T>>2],L=[-1,R,1,-R][T>>2],F=u[0]*D+u[8]*1+u[12],O=u[5]*L+u[9]*1+u[13],H=l[0]*F+l[4]*O-l[8],C=l[1]*F+l[5]*O-l[9],q=l[2]*F+l[6]*O-l[10],A=Cp(C/qp(H,C,q));if(Op(A)>1.35)return!0;let B=Fp(q,H)-g;B>Bn&&(B-=2*Bn),B<-Bn&&(B+=2*Bn),x=tr(x,B),y=la(y,B),b=la(b,A),S=tr(S,A)}if(Op(Cp(-l[9]))>1.2||y-x>Bn)return!0;if(S=la(S-.06,-1.5),b+=.06,x-=kc,y+=kc,S>=0)return!1;let k=la(0,(v-$p)/Gp(-S)-zc),z=b<-.002?tr(Up,(v-Vp)/Gp(-b)):Up,p=-1,E=0,M=0;for(let T=g+x;;T+=kc){let R=J3(T),D=e5(T),L=k;for(;L<z;L+=zc){let O=w+R*L,H=_+D*L;if(O<n||H<o||O>=d||H>=h||!(i[la(0,Ip((H-o)/s-.5))*t+la(0,Ip((O-n)/a-.5))]>t5))break}let F=L<z?la(.1,L-zc):z;if(p>=0&&(F<z||p<z)){if(!f)return!0;let O=tr(F,p);for(let H of[Vp,$p])for(let C of[O,z])for(let[q,A]of[[R,D],[E,M]]){if(!f.through(w+q*C,H,_+A*C))return!0;let B=tr(1,2*c.near/qp(C,H-v));if(f.through(w+q*C*B,v+(H-v)*B,_+A*C*B))return!0}}if(p=F,E=R,M=D,T>g+y)return!1}}}var{abs:ki,atan2:zi,ceil:Yp,cos:Tc,floor:Kr,max:or,min:Kp,PI:Lc,sin:Rc,sqrt:Qp}=Math,Ti=(e,t)=>Qp(e*e+t*t),ao=300,nr=.5,o5=84,Wn=Yp(o5/nr),n5=.06,a5=.1,Ac=.06,Xp=.2,r5=0;function Zp(e,t=.02){let{N:n,x0:o,z0:a,cw:s,ch:r,h:i}=e,d=new Float32Array(ao*Wn),h=new Float32Array(ao),m=NaN,c=0,f=0,l=0,u=2*Lc/ao,w=0,v=!0,_=0,g=new Float64Array(n*n).fill(-9);for(let M=0;M<n-1;M++)for(let T=0;T<n-1;T++){let R=M*n+T;g[R]=Kp(i[R],i[R+1],i[R+n],i[R+n+1])}let x=new Float64Array(Wn),y=new Float64Array(Wn),b=new Int32Array(ao);function S(M){b[M]=_;let T=n-1,R=t+n5,D=Tc(l+M*u),L=Rc(l+M*u),F=-1/0,O=v,H=0;for(let C=0,q=M*Wn;C<Wn;C++,q++){let A=x[C],B=Kr((m+D*A-o)/s-.5),G=Kr((f+L*A-a)/r-.5),P=B<0||G<0||B>=T||G>=T?-9:g[G*n+B];if(P<R)F=-1/0,O=!1;else{let V=(P-a5-c)/y[C];V>F&&(F=V),O&&(H=y[C])}d[q]=F}h[M]=H}function k(M){if(!(M.y<t-.2))return!1;if(ki(M.x-m)+ki(M.y-c)+ki(M.z-f)<Ac)return!0;m=M.x,c=M.y,f=M.z,_=++r5;let T=o+n*s,R=a+n*r;if(w=Kr(Ti(or(o-m,0,m-T),or(a-f,0,f-R))/nr)*nr,v=w<4,l=-Lc,u=2*Lc/ao,!v){let D=zi((a+R)/2-f,(o+T)/2-m),L=Tc(D),F=Rc(D),O=0;for(let H of[o-m,T-m])for(let C of[a-f,R-f])O=or(O,ki(zi(L*C-F*H,L*H+F*C)));l=D-O,u=2*O/(ao-1)}for(let D=0;D<Wn;D++)x[D]=w+(D+.5)*nr,y[D]=w+(D+1)*nr;return!0}function z(M){return M.bank>>1!==_&&(M.bank=_*2+(E(M)?1:0)),(M.bank&1)===1}let p={hides(M){return M.rim>>1!==_&&(M.rim=_*2+(E(M,Xp)?1:0)),(M.rim&1)===1}};function E({min:M,max:T},R=0){let D=or(M.x-m,0,m-T.x),L=or(M.z-f,0,f-T.z),F=Ti(D,L)-Ac,O=Kr((F-w)/nr)-2;if(O<0||O>=Wn)return!1;let H=(M.x+T.x)/2-m,C=(M.z+T.z)/2-f,q=zi(C,H),A=Ti(T.x-M.x,T.z-M.z)/2,B=Ti(H,C);if(B<2*A)return!1;let G=A/Qp(B*B-A*A),P=B+A,V=t-c,U=Kp(P,P*V/(V+or(0,M.y-Xp-t))+1.5),Q=(T.y+R-c+Ac)/F,ae=v?q-l:zi(Rc(q-l-u*ao/2),Tc(q-l-u*ao/2))+u*ao/2,oe=Kr((ae-G)/u)-1,ee=Yp((ae+G)/u)+1;if(!v&&(oe<0||ee>=ao))return!1;for(let se=oe;se<=ee;se++){let ne=(se%ao+ao)%ao;if(b[ne]!==_&&S(ne),!(d[ne*Wn+O]>Q)||h[ne]&&U>h[ne]-1)return!1}return!0}return{from:k,hides:z,things:p}}function s5(e,t){let n=e.index.array,o=n.length/3,a=new Float32Array(o);for(let m=0;m<o;m++)a[m]=t(n[m*3]);let s=4096,r=new Uint32Array(s+1),i=m=>Math.min(s-1,Math.max(0,m*s|0));for(let m=0;m<o;m++)r[i(a[m])+1]++;for(let m=0;m<s;m++)r[m+1]+=r[m];let d=new(e.attributes.position.count>65535?Uint32Array:Uint16Array)(n.length),h=new Float32Array(o);for(let m=0;m<o;m++){let c=r[i(a[m])]++;d[c*3]=n[m*3],d[c*3+1]=n[m*3+1],d[c*3+2]=n[m*3+2],h[c]=a[m]}return e.setIndex(new we(d,1)),h}var i5=(e,t)=>{let n=0,o=e.length;for(;n<o;){let a=n+o>>1;e[a]>t?o=a:n=a+1}return n*3},Xr=(e,t,n)=>{let o=Math.min(Math.max((n-e)/(t-e),0),1);return o*o*(3-2*o)};function Jp({keep:e=.76,mirrorKeep:t=.76,scale:n=1,mirrorScale:o=1,far:a=null}){let s={uLeafKeep:{value:e},uLeafScale:{value:n}},r=null,i=null,d=e,h=n,m=null,c=0,f=null;function l(v,_,g=!1,x=null){f=x;let y=v.geometry.index.count;if(m=g?lm(v.geometry,_,e):null,i=m?null:s5(v.geometry,_),r=v,u(d,h),m){let b=null,S=v.geometry;v.onBeforeShadow=()=>{b={...S.drawRange},$l(S,m,d,1,!0)},v.onAfterShadow=()=>{b&&S.setDrawRange(b.start,b.count),b=null}}console.info(`leaf cards: ${y/3} triangles sorted by seed; the main pass draws ${(v.geometry.drawRange.count/y*100).toFixed(0)} %`)}function u(v,_,g=!1){s.uLeafKeep.value=v,s.uLeafScale.value=_,m?$l(r.geometry,m,v,c,g):r&&r.geometry.setDrawRange(0,i5(i,v))}function w(v,_=0){if(c=a?Xr(10,17,v)+Xr(18,30,v):Xr(Math.max(10,.017*_),Math.max(18,.034*_),v)+Xr(Math.max(28,.049*_),Math.max(52,.096*_),v),h=n*(1+.15*Math.min(c,1)+.33*Math.max(c-1,0)),a){let g=Xr(a.from,a.to,v);d=e+(a.keep-e)*g,h=Math.min(h,1.5)*(1+((a.scale||1)-1)*g)}return d}return{uniforms:s,attach:l,update:w,main:()=>{u(d,h),f&&(f.mesh.visible=f.on,f.on&&r.geometry.setDrawRange(0,0))},mirror:()=>{f&&(f.mesh.visible=!1),u(Math.min(t,d*(t/e)),a?h:o,!0)},keep:e}}var eh=!1;function pn(e,t=!0){t&&!eh&&(eh=!0,wt({type:"error",message:e}));let n=document.getElementById("loading");n||(n=document.createElement("div"),n.id="loading",document.body.appendChild(n)),n.style.opacity=1,n.classList.add("failed"),n.textContent=e+" ";let o=document.createElement("button");o.textContent="Try again",o.style.font="inherit",o.style.marginLeft="8px",o.addEventListener("click",()=>location.reload()),n.appendChild(o)}function th(){let e=document.getElementById("loading");return!!e&&e.isConnected&&e.style.opacity!=="0"}function oh(e,t=()=>!1){addEventListener("error",()=>{th()&&pn("The island could not load.")}),addEventListener("unhandledrejection",()=>{th()&&pn("The island could not load.")}),e.domElement.addEventListener("webglcontextlost",n=>{n.preventDefault(),pn("The graphics context was lost.",!t())}),e.domElement.addEventListener("webglcontextrestored",()=>{location.reload()})}function nh(e,t=6e3){let n=document.createElement("div");n.textContent=e,Object.assign(n.style,{position:"fixed",left:"50%",bottom:"18px",transform:"translateX(-50%)",color:"#efe9dc",font:"12px ui-monospace, Menlo, monospace",opacity:"0.85",pointerEvents:"none",textShadow:"0 1px 3px rgba(20,20,40,.7)",transition:"opacity .6s"}),document.body.appendChild(n),setTimeout(()=>{n.style.opacity="0",setTimeout(()=>n.remove(),700)},t)}function ah(e,{phone:t,still:n,off:o,plain:a,ktx2Code:s,withTextures:r,decodeWorkers:i,room:d,letGo:h}){let m=t?2131348:2154468,c,f=!1;e.prefetch=()=>{if(f||n||!window.caches||document.hidden||navigator.connection?.saveData)return;f=!0;let l=x1(t);t&&s().catch(()=>{}),c=caches.open("isola-world").then(async u=>{if(await u.match(l))return null;let w=await fetch(l,{priority:"low"});if(!w.ok)return null;let v=0,g=await(w.body&&typeof TransformStream=="function"?new Response(w.body.pipeThrough(new TransformStream({transform(x,y){v+=x.byteLength,e.state==="loading"&&(e.progress=Math.max(e.progress||0,.55*Math.min(v/m,1))),y.enqueue(x)}}))):w).blob();return g.size!==m?null:(u.put(l,new Response(g)).catch(()=>{}),g)}).catch(()=>null),c.then(()=>setTimeout(()=>{c=null},15e3))},e.load=async()=>{if(e.state!=="idle"||o)return;e.state="loading",e.t0=performance.now();let l=e.T={};e.progress=0;let u=c;c=null;let w,v=a;try{w=i();let _=import("./interior-U5GRNMRN.js");_.catch(()=>{}),t&&(v=await r());let{loadInterior:g}=await _;await g({...d(),approaching:u,loader:v,phone:t,marks:l,onProgress:x=>{e.T===l&&e.state==="loading"&&(e.progress=Math.max(e.progress,x))}}),e.state="ready",window.INTERIOR_READY=!0,console.info(`house: in ${Math.round(performance.now()-e.t0)} ms`),e.pending&&(No().show("100%",null),window.HOUSE_WALK.enter())}catch(_){e.state="failed",No().hide(),console.error("the house failed to load",_)}finally{e.pending&&(e.pending=!1,h()),w?.(),v!==a&&v.ktx2Loader.dispose()}}}var Li=8;function rh({groundY:e,every:t=.2,radius:n=.7,fade:o=1.5}){let a=Array.from({length:Li},()=>new et(0,0,-1e4,0)),s={uPart:{value:a},uPartNow:{value:0},uPartOn:{value:1},uPartBox:{value:new et(1,1,-1,-1)}},r=-1e9,i=NaN,d=NaN,h=()=>{for(let c of a)c.set(0,0,-1e4,0);r=-1e9};function m(c,f){if(s.uPartNow.value=f,Math.hypot(c.x-i,c.z-d)>2.5&&h(),i=c.x,d=c.z,c.y-e(c.x,c.z)>2.6)a[0].w=0;else{if(f-r>t&&a[0].w>0&&Math.hypot(c.x-a[1].x,c.z-a[1].y)>.05){for(let u=Li-1;u>1;u--)a[u].copy(a[u-1]);a[1].set(c.x,c.z,f,1),r=f}a[0].set(c.x,c.z,f,1)}let l=s.uPartBox.value;l.set(1e9,1e9,-1e9,-1e9);for(let u of a)u.w>0&&f-u.z<o&&(l.x=Math.min(l.x,u.x-n),l.y=Math.min(l.y,u.y-n),l.z=Math.max(l.z,u.x+n),l.w=Math.max(l.w,u.y+n))}return{uniforms:s,update:m,clear:h,on:s.uPartOn}}var Ri=(e=.7,t=1.5)=>`
uniform vec4 uPart[${Li}]; uniform float uPartNow, uPartOn; uniform vec4 uPartBox;
vec2 partPush(vec2 xz) {
  if (uPartOn < .5 || any(lessThan(xz, uPartBox.xy)) || any(greaterThan(xz, uPartBox.zw))) return vec2(0.);
  vec2 push = vec2(0.); float best = 0.;
  for (int i = 0; i < ${Li-1}; i++) {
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
`;var sh=3,Mt=1,Hc={desk:4,phone:4.4},lh={desk:1.45,phone:1.18},ch=(e,t="desk")=>Math.pow(Hc[t]/Math.max(e,Hc[t]),lh[t]),Dc=26,f5={desk:[[2.4,6],[3.8,5],[6,4],[9,4],[13,3],[18,3],[26,2]],phone:[[2.5,5],[4.4,4],[5.8,3],[7.6,3],[10.5,2],[16,2],[25,2]]},Bc={desk:2600,phone:1650},ar=32,ih=8192,Uo={desk:1200,phone:1e3,near:3.2,far:7.2},u5=(e,t,n)=>Math.ceil(Math.min(t.blades,Math.ceil(Bc[n]*ch(Math.max(0,e-.12),n)))/ar),m5=(e,t)=>{let n=Math.min(1,Math.max(0,(e-.12-Uo.near)/(Uo.far-Uo.near)));return Math.ceil(Uo[t]*Math.min(1,1.6*(1-n*n*(3-2*n)))/ar)},d5=e=>f5[e].map(([t,n],o,a)=>{let s=o?a[o-1][0]:0;return{to:t,pairs:n,from:s,blades:Math.ceil(Bc[e]*ch(s,e))}});function fh(e,t,n,o=320){let a=new Uint16Array(o*o*4),s=xr.toHalfFloat;for(let i=0,d=0;i<o;i++)for(let h=0;h<o;h++){let m=e.x+(h+.5)/o*e.z,c=e.y+(i+.5)/o*e.w,f=t(m,c);a[d++]=s(f),a[d++]=s(f>-.06?Math.max(-.5,Math.min(1,n(m,c))):-.5),a[d++]=s(a1(m,c)[0]),a[d++]=s(r1(m,c))}let r=new wo(a,o,o,Xo,Wo);return r.magFilter=r.minFilter=Vt,r.generateMipmaps=!1,r.needsUpdate=!0,r.name="turf-map",r}var p5={x:[3.04,6.36],z:[.8,1.62]},h5={x:[.44,1.3],z:[.8,1.35]},v5=`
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
  if(in_>-.40){ vec2 cell_=(root-uWalkStoneBox.xy)/${Hs.toFixed(2)}-.5; for(int k_=0;k_<4;k_++){ vec2 c_=floor(cell_)+vec2(k_-2*(k_/2),k_/2)+.5; vec4 st_=texture2D(uWalkStones,c_*${Hs.toFixed(2)}/uWalkStoneBox.zw); if(st_.b>0.){ vec2 o_=root-uWalkStoneBox.xy-c_*${Hs.toFixed(2)}-(st_.rg*2.-1.)*${c1.toFixed(2)}; float r_=st_.b*${f1.toFixed(2)}, d_=length(o_); if(d_<r_+.010)return; float p_=1.-smoothstep(r_,r_+.34,d_); nigh_=max(nigh_,1.-smoothstep(r_*1.3,r_+.34,d_)); if(p_>rock_){ rock_=p_; away_=o_/max(d_,1e-4); } } } }


  float hang_=in_>-.36?smoothstep(.56,.72,gpNoise(root*.85+131.)+.10*(gpNoise(root*3.1+17.)-.5))*(1.-nigh_):0.;
  float verge_=0., step_=0.; if(in_>-.36){ verge_=vergeAt(root,in_); if(verge_>.01&&vergeBare(root,verge_)>.61-.16*h.y)return; step_=smoothstep(-.25,.015,in_+.09*(gpNoise(root*2.7+61.)-.5)); if(h.z>1.-.10*step_*step_*(1.-hang_))return; held=mix(1.,mix(.33,.92,hang_),step_)*(.80+.40*tuft.y); sink=-.022*smoothstep(.45,1.,verge_); }
  else if(worn>.002){ held=max(held,.70*(.80+.40*tuft.y)); sink=0.; }
  float rim=turfRim(root,soil.r,tuft.y); if(rim<.05)return;

  float mass=turfMass(stand,.10);
  float day_=greenSun(stand); mass=mix(mass,1.,.82*day_);

  

  float swell=soil.b, hill=sceneTurfHill(root);
  float L=(.150+.120*h.x*h.x+.02*h.y)*(.76+.46*swell)*mix(.86,1.12,hill)*(.80+.42*smoothstep(.30,.72,gpNoise(root*1.7+13.)))*held*(1.-.12*over_)*smoothstep(.0,.07,soil.g)*mix(mix(.46,1.16,tuft.x*tuft.x),1.,smoothstep(.10,.42,soil.g))*mix(.94,1.,smoothstep(.05,.36,soil.r))*mix(.86,1.06,rim*(2.-rim));

  vec2 home_=vec2(.6436*root.x-.7654*(root.y+1.),.7654*root.x+.6436*(root.y+1.)); float bank_=max(${[p5,h5].map(({x:e,z:t})=>`min(min(home_.x-(${e[0].toFixed(2)}),${e[1].toFixed(2)}-home_.x),min(${t[1].toFixed(2)}-home_.y,home_.y-${(t[0]-.4).toFixed(2)}))`)});
  L*=1.-.57*smoothstep(0.,.17,bank_+.07*(t2.y-.5));
  L*=mix(.90,1.,mass);
  L*=1.-.62*rock_*(.5+.5*rock_);

  float ramp_=in_>-.85?smoothstep(.02,-.75,in_+.16*(gpNoise(root*2.1+77.)-.5)):1.; L*=mix(.30+.12*h.y,1.,ramp_*ramp_*(3.-2.*ramp_));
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
  if(low)broad*=1.7;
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
  c*=body*mix(vec3(1.),mix(mix(rootDark,vec3(.56,.66,.56),smoothstep(3.,9.,d)),mix(vec3(1.26,1.30,1.12),mix(vec3(1.50,1.46,1.08),vec3(1.74,1.64,1.06),1.-smoothstep(3.,9.,d)),mass),smoothstep(0.,.95,t))*(.90+.20*h.z)*mix(mix(1.,.80,t),1.,byDay()),seen); c=mix(c,vec3(.36,.285,.125),.55*bare);
  c*=mix(vec3(1.),vec3(1.42,1.22,.86),verge_*(1.-.85*byDay()))*mix(vec3(1.),vec3(1.27,1.18,.79),lay_*(.35+.65*t)*(1.-.85*byDay()));
 c=mix(c,vec3(dot(c,vec3(.3,.6,.1)))*vec3(2.3,2.05,1.60),atDusk(uHourAt)*.50*smoothstep(-.36,-.04,in_)*t);
  c*=turfSecond(stand,mass)*turfAir(stand,mass);


  vec3 sun=normalize(uTurfSun); float through=max(0.,dot(normalize(at-cameraPosition),sun));
  c*=1.+vec3(.24,.36,.10)*(1.+day_)*through*through*through*t;
  c+=vec3(.052,.074,.004)*mass*seen*smoothstep(.30,.95,t)*(1.-smoothstep(2.5,7.,d))*.6;
  c*=1.+gust*vec3(.34,.30,.18)*(.2+.8*t);
  vec4 s=uShMatrix*vec4(at,1.); float lit=pointShade(s.xyz/s.w);

  { float vk_=TURF_VIBE*byDay(), l_=dot(c,vec3(.2126,.7152,.0722)); c*=mix(vec3(1.),vec3(1.24,1.14,.62),vk_*.70*lit*mass*smoothstep(.55,1.,t));
    c=mix(c,l_*vec3(.46,.96,.92),vk_*(.10*(1.-smoothstep(.0,.35,t))+.50*(1.-lit))); }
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
  dusk_*=1.-.85*lay_;
  if(dusk_>.003){ float loose=clamp(duskLoose(root)+.5*(tuft.y-.5),0.,1.);
    float deep_=1.-smoothstep(.05,.24,dot(vC,vec3(.2126,.7152,.0722))); vC*=1.+up_*dusk_*seen*(.25+.65*loose+deep_*(1.5+.7*loose))*smoothstep(.10,.55,t); vC=mix(vC,vec3(.235,.285,.375)*(.60+.55*h.y),dusk_*(1.-.75*smoothstep(.10,.24,dot(vC,vec3(.2126,.7152,.0722))))*seen*max(loose,.62*deep_)*smoothstep(.30,.76,t)*step(.36,fract(h.z*9.7+g.x))*(low?0.:.84)); }

  float gone_=sunGone(uHourAt); if(gone_>.003) vC*=1.-.36*gone_*seen*smoothstep(.12,.30,dot(vC,vec3(.2126,.7152,.0722)));
}
`,x5=`
varying vec3 vC; varying float vAcross;
void main(){
  gl_FragColor=vec4(vC*(1.-.10*smoothstep(-.35,.35,-vAcross)),1.);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}
`,g5=[],Ai=[],y5=(e,t)=>e.d<t.d?-1:e.d>t.d?1:0;function w5(e,t,n,o,a){for(let s=0;s<e.length;s++){let{normal:r,constant:i}=e[s];if(!(r.x*(t+(r.x>0?Mt+.35:-.35))+r.y*(r.y>0?a+.35:o)+r.z*(n+(r.z>0?Mt+.35:-.35))+i>0))return!1}return!0}function b5(e,t){let n=e.image.width,o=e.image.data,a=xr.fromHalfFloat,s=l=>Math.floor((t.x+(l+.5)/n*t.z)/Mt),r=l=>Math.floor((t.y+(l+.5)/n*t.w)/Mt),i=s(0),d=r(0),h=s(n-1)-i+1,m=r(n-1)-d+1,c=new Float64Array(h*m).fill(1/0),f=new Float64Array(h*m).fill(-1/0);for(let l=0;l<n;l++)for(let u=0;u<n;u++){let w=(l*n+u)*4,v=a(o[w]);if(a(o[w+1])<=0||v<.05)continue;let _=(s(u)-i)*m+r(l)-d;c[_]=Math.min(c[_],v),f[_]=Math.max(f[_],v)}return{a:i,c:d,w:h,h:m,low:c,high:f}}function S5(e,t,n,o,a){let{a:s,c:r,w:i,h:d,low:h,high:m}=o,c=n.at(-1).to,f=0,l=Math.max(s,Math.floor((e.x-c)/Mt)),u=Math.min(s+i-1,Math.floor((e.x+c)/Mt)),w=Math.max(r,Math.floor((e.z-c)/Mt)),v=Math.min(r+d-1,Math.floor((e.z+c)/Mt));for(let _=l;_<=u;_++)for(let g=w;g<=v;g++){let x=_*Mt,y=g*Mt,b=Math.max(x-e.x,0,e.x-x-Mt),S=Math.max(y-e.z,0,e.z-y-Mt);if(b*b+S*S>c*c*1.0001)continue;let k=(_-s)*d+g-r,z=h[k],p=m[k];if(p<z)continue;let E=Math.max(z-e.y,0,e.y-p),M=Math.sqrt(b*b+E*E+S*S);if(M>=c||t&&!w5(t,x,y,z,p))continue;let T=g5[f]||={x:.5,z:.5,d:.5,level:0},R=0;for(;R<n.length&&!(M<n[R].to);)R++;T.x=x,T.z=y,T.d=M,T.level=R,Ai[f++]=T}Ai.length=f,Ai.sort(y5);for(let _=0;_<f;_++)a(Ai[_]);return f}var _5=(e,{from:t,to:n})=>{let o=Math.max(t,.4*n),a=Math.min(1,Math.max(0,(e-o)/(.99*n-o)));return a*a*(3-2*a)};function uh(e,t,n,o){t.uTurf.value=n;let a=d5(e),s=new jn,r=new Le,i=new Lt,d=new ze;s.name="fine_turf";let h=new tt({side:Je,defines:{SHADE_AT_POINTS:1,LOW_FROM:ih,LOW_MOST:Uo[e].toFixed(1),LOW_NEAR:Uo.near.toFixed(1),LOW_FAR:Uo.far.toFixed(1),TURF_FALL:lh[e].toFixed(3),DAY_REACH:e==="phone"?".55":".68",...e==="phone"?{EASED:1}:{}},vertexShader:Mn+Jo+Ls+Ri()+Xa+Xm+ci+v5,fragmentShader:x5,uniforms:{...t,uMost:{value:Bc[e]},uReach:{value:a.at(-1).to},uFull:{value:Hc[e]},uPx:{value:.001}}});h.name="fine turf";let m=b5(n,o),c=(g,x)=>(Math.round(g/Mt)-m.a)*m.h+Math.round(x/Mt)-m.c,f=[...a,{from:0,to:Uo.far,pairs:e==="phone"?2:3,blades:Uo[e]}].map((g,x)=>{let y=new sf,b=x<a.length?a[x+1]:null,S=g.pairs+(b&&b.pairs<g.pairs?10*b.pairs:0),k=[],z=[],p=Math.ceil(g.blades/ar)*Math.ceil(Math.PI*((g.to/Mt+1.5)**2-Math.max(0,g.from/Mt-1)**2));for(let T=0,R=0;T<ar;T++,R+=g.pairs*2)for(let D=0;D<g.pairs;D++)k.push(D,-1,S,D,1,S),D&&(z.push(R+D*2-2,R+D*2-1,R+D*2),D<g.pairs-1&&z.push(R+D*2-1,R+D*2+1,R+D*2));y.setAttribute("position",new mt(k,3)),y.setIndex(z);let E=new ef(new Float32Array(p*4),4);E.setUsage(hs),y.setAttribute("aSquare",E),y.instanceCount=0;let M=new Ae(y,h);return M.name="fine_turf",M.frustumCulled=M.castShadow=M.matrixAutoUpdate=!1,M.raycast=()=>{},M.renderOrder=-1,M.layers.set(sh),s.add(M),{m:M,g:y,squares:E,most:p,count:0}}),l=()=>{for(let g of f)g.m.visible=g.count>0,g.g.instanceCount=g.count,g.count&&(g.squares.clearUpdateRanges(),g.squares.addUpdateRange(0,g.count*4),g.squares.needsUpdate=!0)},u=({x:g,z:x,d:y,level:b})=>{let S=f[b],k=Math.sin(g*12.9898+x*78.233)*43758.5453,z=S.squares.array,p=.99*_5(y,a[b]);for(let E=0,M=Math.min(u5(y,a[b],e),S.most-S.count);E<M;E++){let T=S.count++*4;z[T]=g,z[T+1]=x,z[T+2]=k-Math.floor(k),z[T+3]=E*ar+p}if(y<Uo.far){let E=f.at(-1),M=E.squares.array;for(let T=0,R=Math.min(m5(y,e),E.most-E.count);T<R;T++){let D=E.count++*4;M[D]=g,M[D+1]=x,M[D+2]=k-Math.floor(k),M[D+3]=ih+T*ar}}},w=new Map,v=(g,x)=>{let y=c(g,x),b=w.get(y);return b||w.set(y,b=new Ye(new K(g-.35,m.low[y]-.05,x-.35),new K(g+Mt+.35,m.high[y]+.5,x+Mt+.35))),b},_={group:s,levels:a,material:h,on:!0,squares:0,update(g,x){if(s.visible=_.on&&g.position.y<24,!!s.visible){g.layers.enable(sh),g.updateMatrixWorld(),i.setFromProjectionMatrix(r.multiplyMatrices(g.projectionMatrix,g.matrixWorldInverse)),x.getDrawingBufferSize(d),h.uniforms.uPx.value=2/(g.projectionMatrix.elements[5]*d.y);for(let y of f)y.count=0;_.squares=S5(g.position,i.planes,a,m,u),l()}},cut(g){if(!g||!s.visible)return;let x=NaN,y=NaN,b=!1;_.squares=0;for(let S of f){let k=S.squares.array,z=0;x=NaN;for(let p=0;p<S.count;p++){let E=p*4;(k[E]!==x||k[E+1]!==y)&&(x=k[E],y=k[E+1],b=g.hides(v(x,y)),!b&&S!==f.at(-1)&&_.squares++),!b&&(z!==p&&k.copyWithin(z*4,E,E+4),z++)}S.count=z}l()}};return _}function E5(e){let t={},n=[];for(let[o,[a,s,r]]of Object.entries(kp)){let i=a*s,d=r==="b",h=new Uint8Array((d?e.nb:e.nv)*i);n.push({name:o,dst:h,stride:i,blade:d}),t[o]=h.buffer}return{views:t,put(o,a){let s=e.segments[o];for(let{name:r,dst:i,stride:d,blade:h}of n)i.set(new Uint8Array(a[r]),(h?s.b0:s.v0)*d)}}}var mh=e=>e&&{rans:e.rans.slice(),bits:e.bits.slice()};async function M5(e,t,{workerUrl:n,workers:o=4,twins:a=!1}={}){let s=Ep(e),r=s.segments,i=Math.min(r.length,o),d=E5(s),h=async()=>{let f=_p(Ec(s,e));for(let[l,u]of r.entries()){await new Promise(_=>setTimeout(_,0));let{a:w,b:v}=_c(s,e,t,u);d.put(l,Mp(f,s.params,u,w,v,a))}return{header:s,views:d.views}};if(!n||i<1||typeof Worker>"u")return h();let m=[],c;try{await new Promise((f,l)=>{let u=0,w=0;c=Ps(15,()=>l(new Error("the workers say nothing")));let v=_=>{if(u>=r.length)return;let g=u++,{a:x,b:y}=_c(s,e,t,r[g]),b={i:g,seg:r[g],params:s.params,twins:a,a:mh(x),b:mh(y)};_.tables||(b.tables=Ec(s,e).slice(),_.tables=!0),_.postMessage(b,[b.a.rans.buffer,b.a.bits.buffer,...b.b?[b.b.rans.buffer,b.b.bits.buffer]:[],...b.tables?[b.tables.buffer]:[]])};for(let _=0;_<i;_++){let g=new Worker(n,{type:"module"});g.onmessage=({data:x})=>{if(c.heard(),x.error){l(new Error("meadow worker: "+x.error));return}try{d.put(x.i,x.views)}catch(y){l(y);return}++w===r.length?f():v(g)},g.onerror=x=>l(x.error||new Error("meadow worker: "+(x.message||"failed to start"))),m.push(g),v(g)}})}catch(f){return console.warn("meadow: decoding on the main thread ("+f.message+")"),h()}finally{c?.end();for(let f of m)f.terminate()}return{header:s,views:d.views}}var Di=class{constructor(t,n){this.name=Sc,this.parser=t,this.opts=n,this.decoded=null,this.ms=0}loadBufferView(t){let n=this.parser.json.bufferViews[t].extensions?.[Sc];return n?(this.decoded||(this.decoded=this.parser.getDependency("buffer",n.buffer).then(o=>{let a=performance.now();return M5(o,this.opts.rest,this.opts).then(s=>(this.ms=performance.now()-a,s))})),this.decoded.then(o=>o.views[n.stream])):null}};var Nn=e=>+(e/1048576).toFixed(1),Hi="isola-visit";function dh(e){let t=e.isInterleavedBufferAttribute?e.data:e;return t.array?t.array.BYTES_PER_ELEMENT:t.userData&&t.userData.bpe||(e.normalized?2:4)}function k5(e){let t=new Set,n=0,o={};return e.traverse(a=>{if(!a.isMesh||!a.geometry)return;let s=a.geometry,r=0;for(let d of Object.values(s.attributes)){let h=d.isInterleavedBufferAttribute?d.data:d;t.has(h)||(t.add(h),r+=(d.isInterleavedBufferAttribute?h.stride*h.count:d.count*d.itemSize)*dh(d))}s.index&&!t.has(s.index)&&(t.add(s.index),r+=s.index.count*dh(s.index)),n+=r;let i=a.name.replace(/_c\d+(_c\d+)?$/,"")||a.material&&a.material.name||"?";o[i]=(o[i]||0)+r}),{bytes:n,by:o}}function z5(e,t=[]){let n=new Set,o=0,a=[],s=r=>{if(!r||!r.isTexture||r.isRenderTargetTexture||n.has(r)||!r.image)return;n.add(r);let i=r.image,d=i.width||0,h=i.height||0;if(!d||!h)return;let m=d*h*(r.isCompressedTexture?1:4)*(r.generateMipmaps||r.isCompressedTexture&&r.mipmaps&&r.mipmaps.length>1?4/3:1);o+=m,a.push({name:r.name||(i.src||"").split("/").pop().replace(/\?.*$/,"")||"unnamed",w:d,h,mb:Nn(m)})};e.traverse(r=>{let i=r.material?[].concat(r.material):[];for(let d of i){for(let h of["map","alphaMap","emissiveMap","normalMap","roughnessMap"])s(d[h]);if(d.uniforms)for(let h of Object.values(d.uniforms))s(h&&h.value)}});for(let r of t)s(r);return a.sort((r,i)=>i.mb-r.mb),{bytes:o,list:a}}function ph(e){let{renderer:t,scene:n}=e,o=[],a=!1,s=null;try{let m=localStorage.getItem(Hi);(m==="loading"||m==="ready")&&(s="died while "+m),localStorage.setItem(Hi,"loading")}catch{}addEventListener("pagehide",()=>{try{localStorage.setItem(Hi,"left")}catch{}});let r=null,i=-1e9,d=(m=!0)=>{let c=performance.now();(m||!r||c-i>1e4)&&(r={geo:k5(n),tex:z5(n,e.extraTextures||[])},i=c);let{geo:f,tex:l}=r,u=(e.targets?e.targets():[]).map(S=>({...S,mb:Nn(S.w*S.h*S.bpp)})),w=+u.reduce((S,k)=>S+k.mb,0).toFixed(1),v=o.slice().sort((S,k)=>S-k),_=v.length?{median:+v[v.length>>1].toFixed(1),p90:+v[Math.floor(v.length*.9)].toFixed(1),n:v.length}:null,g=performance.memory?Nn(performance.memory.usedJSHeapSize):null,x=e.load?e.load():{},y=S=>x[S]===void 0?null:Math.round(x[S]-x.t0),b=t.domElement;return{build:e.build,ua:navigator.userAgent,tier:e.tier?e.tier():null,dpr:+t.getPixelRatio().toFixed(2),canvas:[b.width,b.height],css:[innerWidth,innerHeight],geometryMB:Nn(f.bytes),geometryBy:Object.fromEntries(Object.entries(f.by).sort((S,k)=>k[1]-S[1]).slice(0,12).map(([S,k])=>[S,Nn(k)])),texturesMB:Nn(l.bytes),textures:l.list.slice(0,12),targetsMB:w,targets:u,totalMB:+(Nn(f.bytes)+Nn(l.bytes)+w+(g||0)).toFixed(0),heapMB:g,frame:_,programs:(t.info.programs||[]).length,load:{fetched:y("fetched"),parsed:y("parsed"),meadow:y("meadow"),visited:y("visited"),ready:y("ready"),meadowFetched:y("meadowFetched"),meadowReady:y("meadowReady")},ready:a,lastVisit:s}};window.STATS=()=>d(!0);let h=null;if(e.overlay){h=document.createElement("pre"),h.id="stats",h.style.cssText="position:fixed;left:calc(8px + env(safe-area-inset-left,0px));top:calc(8px + env(safe-area-inset-top,0px));z-index:50;margin:0;padding:6px 8px;font:11px/1.35 ui-monospace,Menlo,monospace;color:#f4efe3;background:rgba(20,22,36,.62);border-radius:6px;pointer-events:none;white-space:pre;",document.body.appendChild(h);let m=()=>{let c=d(!1),f=c.tier||{};h.textContent=[`${c.build}  ${f.memory?"phone tier":"desktop tier"}${f.touch?" touch":""}  dpr ${c.dpr}  ${c.canvas[0]}x${c.canvas[1]}`,`gpu  geo ${c.geometryMB} + tex ${c.texturesMB} + targets ${c.targetsMB}${c.heapMB!=null?" + heap "+c.heapMB:""} = ${c.totalMB} MB`,`frame ${c.frame?c.frame.median+" ms (p90 "+c.frame.p90+")":"-"}  programs ${c.programs}${f.applied&&f.applied.length?"  ladder "+JSON.stringify(f.applied):""}`,`load  fetch ${c.load.fetched}  parse ${c.load.parsed}  build ${c.load.visited}  ready ${c.load.ready} ms  meadow ${c.load.meadowReady} ms`,c.lastVisit?`last visit: ${c.lastVisit}`:""].filter(Boolean).join(`
`)};setInterval(m,1e3),setTimeout(m,100)}return{frame(m){m>0&&m<500&&(o.push(m),o.length>240&&o.shift())},ready(){a=!0;try{localStorage.setItem(Hi,"ready")}catch{}},snapshot:d}}var T5=.7,vh=.7,xh=1.3,L5=1.5,Wc=.25,R5=[2,3],A5=.1,hh=.62,D5=4;function gh({camera:e,grid:t,eye:n=1.8,pad:o=T5}){let a={grid:t,boxes:[],lines:[],trunk:null,eye:n,pad:o,room:1,close:!1,hold:!1};function s(v){let g=v.geometry.attributes.position;v.updateWorldMatrix(!0,!1);let x=new K,y=new Ye().setFromObject(v),b={N:112,x0:y.min.x,z0:y.min.z,cw:(y.max.x-y.min.x)/112,ch:(y.max.z-y.min.z)/112,h:new Float32Array(12544).fill(-1e9)};for(let S=0;S<g.count;S++){x.fromBufferAttribute(g,S).applyMatrix4(v.matrixWorld);let k=Math.min(111,Math.max(0,Math.floor((x.x-b.x0)/b.cw))),p=Math.min(111,Math.max(0,Math.floor((x.z-b.z0)/b.ch)))*112+k;x.y>b.h[p]&&(b.h[p]=x.y)}for(let S=0;S<6;S++){let k=b.h.slice();for(let z=0;z<112;z++)for(let p=0;p<112;p++){let E=z*112+p;if(k[E]>-1e8)continue;let M=-1e9;for(let[T,R]of[[1,0],[-1,0],[0,1],[0,-1]]){let D=p+T,L=z+R;if(D<0||L<0||D>=112||L>=112)continue;let F=k[L*112+D];F>M&&(M=F)}M>-1e8&&(b.h[E]=M)}}for(let S=0;S<12544;S++)b.h[S]<-1e8&&(b.h[S]=0);a.grid=b}function r(v,_){let g=a.grid;if(!g)return 0;let x=(v-g.x0)/g.cw-.5,y=(_-g.z0)/g.ch-.5;if(x<-1||y<-1||x>g.N||y>g.N)return 0;let b=Math.min(g.N-2,Math.max(0,Math.floor(x))),S=Math.min(g.N-2,Math.max(0,Math.floor(y))),k=Math.min(1,Math.max(0,x-b)),z=Math.min(1,Math.max(0,y-S)),p=g.h,E=g.N,M=p[S*E+b]*(1-k)+p[S*E+b+1]*k,T=p[(S+1)*E+b]*(1-k)+p[(S+1)*E+b+1]*k;return M*(1-z)+T*z}let i=new K,d=new K;function h(v,_,g){v.updateWorldMatrix(!0,!1),v.geometry.computeBoundingBox();let x=new K;v.matrixWorld.decompose(new K,new xt,x);let y=v.geometry.boundingBox.clone();y.min.x-=_/x.x,y.max.x+=_/x.x,y.min.y-=_/x.y,y.max.y+=_/x.y,y.min.z-=_/x.z,y.max.z+=_/x.z,a.boxes.push({mat:v.matrixWorld.clone(),inv:v.matrixWorld.clone().invert(),bb:y,tag:g})}function m(v,_,g=[]){v.updateWorldMatrix(!0,!1);let x=v.geometry.attributes.position,y=new K,b=[],S=0,k=0,z=-1e9;for(let O=0;O<x.count;O+=Math.max(1,Math.floor(x.count/2e3)))y.fromBufferAttribute(x,O).applyMatrix4(v.matrixWorld),b.push([y.x,y.z]),S+=y.x,k+=y.z,z=Math.max(z,y.y);S/=b.length,k/=b.length;let p=0,E=0,M=0;for(let[O,H]of b)p+=(O-S)**2,E+=(O-S)*(H-k),M+=(H-k)**2;let T=.5*Math.atan2(2*E,p-M),R=Math.cos(T),D=Math.sin(T),L=1e9,F=-1e9;for(let[O,H]of b){let C=(O-S)*R+(H-k)*D;L=Math.min(L,C),F=Math.max(F,C)}a.lines.push({ax:S+R*L,az:k+D*L,bx:S+R*F,bz:k+D*F,r:_,top:z+_,gaps:g.map(([O,H])=>(O-S)*R+(H-k)*D-L),long:F-L})}let c={r:0,slope:0,to:0};function f(v,_){let g=1e9;for(let b of v.gaps)Math.abs(b-_)<Math.abs(g)&&(g=b-_);let x=Math.abs(g),y=Math.min(1,Math.max(0,(x-A5)/hh));return c.r=v.r*y*y*(3-2*y),c.slope=v.r*6*y*(1-y)/hh,c.to=x>1e8||x<.02?0:Math.sign(g),c}function l(v,_){let g=v.dot(_);g<0&&v.addScaledVector(_,-g)}function u(v){let _=1e9;for(let x of a.boxes)_=Math.min(_,x.bb.clampPoint(i.copy(v).applyMatrix4(x.inv),i).applyMatrix4(x.mat).distanceTo(v));for(let x of a.lines){let y=x.bx-x.ax,b=x.bz-x.az,S=Math.min(1,Math.max(0,((v.x-x.ax)*y+(v.z-x.az)*b)/(y*y+b*b||1)));_=Math.min(_,Math.hypot(Math.max(0,Math.hypot(v.x-x.ax-S*y,v.z-x.az-S*b)-x.r),Math.max(0,v.y-x.top)))}let g=a.trunk;return g&&(_=Math.min(_,Math.hypot(Math.max(0,Math.hypot(v.x-g.x,v.z-g.z)-g.r),Math.max(0,v.y-g.top)))),_}function w(v,_=!1){let g=e.position;if(!_)for(let k of a.boxes){if(i.copy(g).applyMatrix4(k.inv),!k.bb.containsPoint(i))continue;let z=[i.x-k.bb.min.x,k.bb.max.x-i.x,1/0,k.bb.max.y-i.y,i.z-k.bb.min.z,k.bb.max.z-i.z],p=0;for(let E=1;E<6;E++)z[E]<z[p]&&(p=E);p===0?i.x=k.bb.min.x:p===1?i.x=k.bb.max.x:p===3?i.y=k.bb.max.y:p===4?i.z=k.bb.min.z:i.z=k.bb.max.z,g.copy(i.applyMatrix4(k.mat)),v&&(d.set(p===0?-1:p===1?1:0,p===3?1:0,p===4?-1:p===5?1:0).transformDirection(k.mat),l(v,d))}for(let k of a.lines){if(g.y>k.top)continue;let z=k.bx-k.ax,p=k.bz-k.az,E=z*z+p*p||1,M=Math.min(1,Math.max(0,((g.x-k.ax)*z+(g.z-k.az)*p)/E)),T=g.x-(k.ax+M*z),R=g.z-(k.az+M*p),D=Math.hypot(T,R),L=k.gaps?.length?f(k,M*k.long):(c.r=k.r,c.slope=c.to=0,c);if(D<L.r){let F=L.r/Math.max(D,1e-4);if(g.x=k.ax+M*z+T*F,g.z=k.az+M*p+R*F,v&&D>1e-4){let O=z/k.long*L.to,H=p/k.long*L.to,C=1/Math.hypot(1,L.slope),q=Math.min(0,v.x*T/D+v.z*R/D);l(v,d.set((T/D+O*L.slope)*C,0,(R/D+H*L.slope)*C)),v.x-=O*q*.8,v.z-=H*q*.8}}}let x=a.trunk;if(x&&g.y<x.top){let k=g.x-x.x,z=g.z-x.z,p=Math.hypot(k,z);if(p<x.r){let E=x.r/Math.max(p,1e-4);g.x=x.x+k*E,g.z=x.z+z*E,v&&p>1e-4&&l(v,d.set(k/p,0,z/p))}}if(_)return;let y=u(g);a.close=y<R5[a.close?1:0];let b=a.close?Math.min(e.near,Wc):a.was&&!a.hold?L5:e.near;a.was=a.close,b!==e.near&&(e.near=b,e.updateProjectionMatrix());let S=Math.max(0,r(g.x,g.z))+a.eye;g.y<S?(g.y=S,v&&v.y<0&&(v.y=0)):v&&v.y<0&&(v.y=Math.max(v.y,-D5*(g.y-S)))}return{COLLIDE:a,solid:u,groundY:r,registerBox:h,registerLine:m,buildGroundGrid:s,collideCamera:w}}function H5(e,t){e?.addEventListener("animationend",n=>{n.animationName==="tip-fade"&&e.classList.add("gone")}),t?.addEventListener?.("change",()=>{t.matches&&e?.classList.remove("gone")})}var B5=[[0,1],[3,1],[5,1],[7,.8],[9,.6],[11,.4],[13,.2]],W5=[...Array(8)].map((e,t)=>[Math.cos(t*Math.PI/4),Math.sin(t*Math.PI/4)]);function N5(e,t,n){let o=0;for(let[a,s]of B5){if(s<=o)break;for(let[r,i]of W5){let d=Math.min(1,Math.max(0,(e(t+a*r,n+a*i)+.1)/.25));if(o=Math.max(o,s*d*d*(3-2*d)),!a)break}}return o}function P5(){let t=0,n=0,o=!1;return(a,s,r,i)=>{if(a)return o=!0,t=n=0,r;let d=r-s;if(o&&(o=!1,t=d>0&&d<.6?d:0,n=0,t))return r-t;if(!(t>.001))return t=0,r;let h=n+6*t,m=Math.exp(-6*i),c=(t+h*i)*m;return n=(n-6*h*i)*m,t=Math.max(0,Math.min(c,d)),r-t}}function yh({camera:e,controls:t,canvas:n,hud:o,stickEl:a,collideCamera:s,fov0:r,touchFirst:i,onHeroKey:d,groundY:h=null,locked:m=()=>!1}){let c=o,f=0,l={on:!0,vel:new K,yaw:0,pitch:0,roll:0,lookX:0,lookY:0,drag:!1,lastX:0,lastY:0,fov0:r,push:{f:0,r:0}};function u(){let H=new K;e.getWorldDirection(H),l.pitch=Math.asin(lo.clamp(H.y,-1,1)),l.yaw=Math.atan2(-H.x,-H.z),l.roll=0,l.vel.set(0,0,0),l.lookX=l.lookY=0}let w={f:0,r:0},v=!1;function _(){document.body.classList.contains("touch")||(document.body.classList.add("touch"),v=!0,c.setAttribute("aria-label","Drag to look around. Use the stick to move."),H5(document.getElementById?.("turn"),globalThis.matchMedia?.("(orientation: landscape)")))}let g=H=>{H.pointerId===l.dragId&&(l.drag=!1,document.body.classList.remove("dragging"))};n.addEventListener("pointerdown",H=>{if(!(m()||!l.on||H.button>1)&&(H.pointerType==="touch"&&_(),!l.drag)){l.drag=!0,l.dragId=H.pointerId,l.lastX=H.clientX,l.lastY=H.clientY,document.body.classList.add("dragging");try{n.setPointerCapture(H.pointerId)}catch{}}}),addEventListener("pointermove",H=>{if(m()||!l.on||!l.drag||H.pointerId!==l.dragId)return;let C=H.pointerType==="touch"?.003:.0016,q=A=>Math.max(-150,Math.min(150,A));l.lookX-=q(H.clientX-l.lastX)*C,l.lookY-=q(H.clientY-l.lastY)*C,l.lastX=H.clientX,l.lastY=H.clientY}),addEventListener("pointerup",g),addEventListener("pointercancel",g),n.addEventListener("lostpointercapture",g),n.addEventListener("contextmenu",H=>{H.preventDefault(),l.drag&&g({pointerId:l.dragId})});let x=a.querySelector(".knob"),y={id:-1,cx:0,cy:0,R:40};function b(H){let C=H.clientX-y.cx,q=H.clientY-y.cy,A=Math.hypot(C,q),B=Math.min(A/y.R,1),G=A>0?C/A:0,P=A>0?q/A:0,V=B<.12?0:(B-.12)/.88;w.r=G*V,w.f=-P*V,x.style.transform=`translate(${(G*B*y.R).toFixed(1)}px, ${(P*B*y.R).toFixed(1)}px)`}function S(H){H&&H.pointerId!==y.id||(y.id=-1,w.f=w.r=0,a.classList.remove("live"),x.style.transform="")}a.addEventListener("pointerdown",H=>{if(m()||y.id>=0)return;_();let C=a.getBoundingClientRect();y.cx=C.left+C.width/2,y.cy=C.top+C.height/2,y.id=H.pointerId,a.classList.add("live");try{a.setPointerCapture(H.pointerId)}catch{}b(H),H.preventDefault()}),a.addEventListener("pointermove",H=>{H.pointerId===y.id&&b(H)}),a.addEventListener("pointerup",S),a.addEventListener("pointercancel",S),a.addEventListener("lostpointercapture",S),i&&_();let k=P5();function z(H){if(m())return;let q=H>0&&Math.abs(l.lookX)+Math.abs(l.lookY)<1e-7&&!O()?1:1-Math.exp(-H*14),A=l.lookX*q,B=l.lookY*q;l.lookX-=A,l.lookY-=B,l.yaw+=A,l.pitch=lo.clamp(l.pitch+B,-1.25,1.25);let G=l.yaw,P=l.pitch,V=Math.cos(P);l.push.f=(M.w?1:0)-(M.s?1:0)+w.f,l.push.r=(M.d?1:0)-(M.a?1:0)+w.r;let U=l.ground,Q=U&&U.update(e.position,H),ae=!!(Q&&Q.walk),oe=ae?R.set(-Math.sin(G),0,-Math.cos(G)):R.set(-Math.sin(G)*V,Math.sin(P),-Math.cos(G)*V),ee=D.set(Math.cos(G),0,-Math.sin(G)),se=L.set(0,0,0);M.w&&se.add(oe),M.s&&se.sub(oe),M.d&&se.add(ee),M.a&&se.sub(ee),(w.f||w.r)&&se.addScaledVector(oe,w.f).addScaledVector(ee,w.r);let ne=se.lengthSq()>0,re=h?Math.max(0,h(e.position.x,e.position.z)):0,ve=h?N5(h,e.position.x,e.position.z)*(1-Math.min(1,Math.max(0,(e.position.y-re-6)/14))):0,Z=Q?Q.speed:18,J=Z+(Math.min(Z,9)-Z)*ve;if(ne){let Y=se.length();se.multiplyScalar(J*Math.min(Y,1)/Y)}let $=ne?4:6;if(ne&&(f+=H,f>=.65&&c.classList.add("used")),l.vel.lerp(se,1-Math.exp(-H*$)),!ne&&l.vel.lengthSq()<1e-4&&l.vel.set(0,0,0),e.position.addScaledVector(l.vel,H),ae)U.constrain(e.position,l.vel,H);else{e.position.y<1.2&&(e.position.y=1.2,l.vel.y<0&&(l.vel.y=0));let Y=e.position.x-14.5,ce=e.position.z,me=Math.hypot(Y,ce);me>300&&(e.position.x=14.5+Y*300/me,e.position.z=ce*300/me)}l.roll=0,e.rotation.set(P,G,0,"YXZ");let N=e.position.y;U?.guiding||s(l.vel,ae),e.position.y=k(ae,N,e.position.y,H),t.target.copy(e.position).addScaledVector(oe,60)}let p=new Set(["w","a","s","d"]);function E(H){return H instanceof Element&&!!H.closest('input, select, textarea, [contenteditable="true"]')}addEventListener("keydown",H=>{if(m()||H.repeat||H.isComposing||H.metaKey||H.ctrlKey||H.altKey||E(H.target))return;let C=H.key.toLowerCase();if(C==="h"){l.ground?.guiding||d();return}p.has(C)&&(M[C]=!0,c.querySelector(`[data-key="${C}"]`).classList.add("held"),H.preventDefault())}),addEventListener("keyup",H=>{let C=H.key.toLowerCase();p.has(C)&&(M[C]=!1,c.querySelector(`[data-key="${C}"]`).classList.remove("held"))});let M={w:!1,a:!1,s:!1,d:!1};function T(){for(let H in M)M[H]=!1;c.querySelectorAll(".held").forEach(H=>H.classList.remove("held")),l.drag=!1,document.body.classList.remove("dragging"),l.lookX=l.lookY=0,l.vel.set(0,0,0),S()}addEventListener("blur",T),addEventListener("focusin",H=>{E(H.target)&&T()}),addEventListener("visibilitychange",()=>{document.hidden&&T()});let R=new K,D=new K,L=new K;function F(H){if(m()||!(M.w||M.a||M.s||M.d)||(e.getWorldDirection(R),R.y=0,R.lengthSq()<1e-6))return;R.normalize(),D.set(-R.z,0,R.x);let C=Math.max(t.getDistance(),8)*.2*H;L.set(0,0,0),M.w&&L.addScaledVector(R,C),M.s&&L.addScaledVector(R,-C),M.d&&L.addScaledVector(D,C),M.a&&L.addScaledVector(D,-C),e.position.add(L),t.target.add(L);let q=t.target.x-14.5,A=t.target.z,B=Math.hypot(q,A);if(B>260){let G=260/B,P=new K(q*(G-1),0,A*(G-1));t.target.add(P),e.position.add(P)}}function O(){return M.w||M.a||M.s||M.d||!!(w.f||w.r)||l.drag||l.vel.lengthSq()>1e-4||Math.abs(l.lookX)+Math.abs(l.lookY)>1e-4}return{FLY:l,MOVE:w,KEYS:M,syncFromCamera:u,fly:z,walk:F,releaseMovement:T,enableTouch:_,active:O,get touchActive(){return v}}}function wh({renderer:e,q:t,touchFirst:n,dev:o,knobs:a,mirrorTarget:s,onDprChange:r,light:i=!1,hooks:d={}}){let h=n||t.get("tier")==="phone"||i;h&&(a.shadow=2048),o&&t.get("shadow")&&(a.shadow=+t.get("shadow"));let m=L=>Math.min(L,i?1:h?1.5:2),c=m(devicePixelRatio),f=()=>t.get("dpr")?Math.max(.5,Math.min(+t.get("dpr")||c,c)):c,l=f(),u=h?2e6:42e5,w=L=>{let F=innerWidth*innerHeight*L*L;return F>u?L*Math.sqrt(u/F):L},v={on:!t.has("capture")&&t.get("tier")!=="full"&&!t.get("dpr"),readyAt:0,t0:performance.now(),dts:[],span:0,period:1/0,late:0,calm:0,lastDown:0,lastStepUp:0,step:0,applied:[],undo:[],ups:[],ladder:h?[{dpr:1.25},{dpr:1},{kuwHalf:!0},{shadow:1024},{shadowHold:!0}]:[{dpr:1.5},{dpr:1.25},{mirror:256},{shadow:2048},{shadow:1024},{mirrorHalf:!0},{samples:0},{bladeNear:.5},{dpr:1}]},_=1/0;function g(){e.setDrawingBufferSize(innerWidth,innerHeight,w(l)),r()}function x(L){l=L,g()}let y,b=!1;function S(){clearTimeout(y),b=!1,y=setTimeout(()=>{b=innerWidth>0&&innerHeight>0},100)}function k(){return b?(b=!1,g(),!0):!1}function z(){typeof matchMedia=="function"&&matchMedia(`(resolution: ${devicePixelRatio}dppx)`).addEventListener("change",()=>{c=m(devicePixelRatio),l=Math.min(f(),_),S(),z()},{once:!0})}z();function p(L){let F=[];if(L.dpr!==void 0){if(L.dpr>=l)return null;let O=_;_=L.dpr,x(Math.min(l,_)),F.push(()=>{_=O,x(Math.min(f(),_))})}if(L.mirror){let O=s();if(!O)return null;let H=O.width;O.setSize(L.mirror,L.mirror),F.push(()=>O.setSize(H,H))}if(L.shadow){let O=a.shadow;a.shadow=Math.min(a.shadow||4096,L.shadow),F.push(()=>{a.shadow=O})}if(L.mirrorHalf){let O=a.mirrorHalf;a.mirrorHalf=!0,F.push(()=>{a.mirrorHalf=O})}if(L.shadowHold){let O=a.shadowHold;a.shadowHold=!0,F.push(()=>{a.shadowHold=O})}if(L.kuwHalf&&d.kuwHalf){let O=d.kuwHalf(!0);F.push(()=>d.kuwHalf(O))}if(L.samples!==void 0&&d.samples){let O=d.samples(L.samples);F.push(()=>d.samples(O))}if(L.bladeNear!==void 0&&d.bladeNear){let O=d.bladeNear(L.bladeNear);F.push(()=>d.bladeNear(O))}return v.applied.push(L),console.info("tier: "+JSON.stringify(L)+" (late frames)"),()=>{for(let O of F)O();v.applied.splice(v.applied.lastIndexOf(L),1),console.info("tier: back from "+JSON.stringify(L))}}let E=2e3,M=1e4;function T(L){return L.sort((F,O)=>F-O),L[Math.floor(L.length*.1)]}if(v.on&&typeof requestAnimationFrame=="function"){let L=[],F=0,O=performance.now(),H=C=>{let q=C-O;O=C,q>0&&q<200&&(L.push(q),F+=q),F>=E&&L.length>=30&&(v.period=Math.min(v.period,T(L)),L.length=0,F=0),!v.readyAt&&performance.now()-v.t0<6e4&&requestAnimationFrame(H)};requestAnimationFrame(C=>{O=C,requestAnimationFrame(H)})}function R(L,F,O=20){if(L>=200||(v.dts.push(L),v.span+=L,v.span<E||v.dts.length<30))return;let H=v.dts;v.dts=[],v.span=0,v.period=Math.min(v.period,T(H));let C=Math.max(1.5*v.period,O),q=0;for(let B of H)B>C&&q++;if(v.late=q/H.length,v.late>.2){if(v.calm=0,F-v.lastDown<4e3&&v.lastStepUp<v.lastDown)return;for(;v.step<v.ladder.length;){let B=v.step++,G=p(v.ladder[B]);if(G){v.undo.push({i:B,undo:G}),v.lastDown=F;break}}return}v.calm=v.late<.02?v.calm+E:0;let A=v.undo[v.undo.length-1];v.calm<M||!A||(v.ups[A.i]||0)>=2||(v.undo.pop(),A.undo(),v.step=A.i,v.ups[A.i]=(v.ups[A.i]||0)+1,v.calm=0,v.lastStepUp=F)}return{memory:h,light:i,TIER:v,get dpr(){return l},fitDpr:w,applyDpr:x,tierApply:p,tierStep:R,wholeLadder:()=>{for(let L of v.ladder)p(L);v.step=v.ladder.length},requestResize:S,resizeForFrame:k,get resizePending(){return b}}}function Nc(e,t){let n=e.capabilities.getMaxAnisotropy();e.capabilities.getMaxAnisotropy=()=>Math.min(t,n)}function bh(e){let n=new Uint8Array(131072),o=30263;function a(c,f){let l=new Float32Array(c*f);for(let u=0;u<l.length;u++)o=Math.imul(o,1664525)+1013904223>>>0,l[u]=o/4294967296-.5;return(u,w)=>{let v=u*c/256,_=w*f/256,g=Math.floor(v),x=Math.floor(_),y=v-g,b=_-x,S=k=>l[k*c+g]*(1-y)+l[k*c+(g+1)%c]*y;return S(x)*(1-b)+S((x+1)%f)*b}}let s=a(256,256),r=a(108,132),i=a(36,95),d=a(21,18),h=c=>Math.min(255,Math.max(0,Math.round(127.5+255*c)));for(let c=0;c<256;c++)for(let f=0;f<256;f++){let l=2*(c*256+f),u=i(f,c);n[l]=h(.54*s(f,c)+.67*r(f,c)+.38*u),n[l+1]=h(1.08*d(f,c)+.46*u)}let m=new e.DataTexture(n,256,256,e.RGFormat);return m.wrapS=m.wrapT=e.RepeatWrapping,m.minFilter=m.magFilter=e.LinearFilter,m.needsUpdate=!0,m}var Pc=8,Oc=12,O5=2;function C5(e,t,n=0,o=0,a=t){return e?Math.min(t,Math.ceil(t*(1-e/Oc))+1+Math.ceil((n*1.3+o/4)*a)):t}var Cc=(e,t=0)=>e+O5+2+t;function Sh(e,t){let n=!!e.createQuery,o=e.ANY_SAMPLES_PASSED,a=new tt({name:"skyline",depthTest:!1,depthWrite:!1,colorWrite:!1,uniforms:t,vertexShader:"void main(){ gl_Position = vec4(position.xy, 0.0, 1.0); }",fragmentShader:`precision highp float; uniform sampler2D tDepth; uniform float uNear, uFar;
      void main(){ float dz = texelFetch(tDepth, ivec2(gl_FragCoord.xy), 0).r; if (uNear*uFar/(uFar-dz*(uFar-uNear)) >= 2100.) discard; gl_FragColor = vec4(1.0); }`}),s=new yo,r=[],i=new Le,d=new Le,h=new K,m=new K,c=new xt,f=new xt,l=new K,u=0,w=0,v=!1,_=!1,g=new Le,x=new Le;for(let y=0;n&&y<Pc;y++){let b=new Ae(new to(2,2/Oc).translate(0,1-(2*y+1)/Oc,0),a);b.frustumCulled=!1,b.renderOrder=y,b.onBeforeRender=()=>{e.beginQuery(o,r[y]||=e.createQuery())},b.onAfterRender=()=>e.endQuery(o),s.add(b)}return{scene:s,get clear(){return u},line(y,b){if(!n)return b;if(v&&e.getQueryParameter(r[Pc-1],e.QUERY_RESULT_AVAILABLE)){for(v=!1,u=0;!_&&u<Pc&&!e.getQueryParameter(r[u],e.QUERY_RESULT);)u++;i.copy(g),d.copy(x),w=u?4:20}if(!u)return b;i.decompose(h,c,l),y.matrixWorld.decompose(m,f,l);let S=c.angleTo(f),k=h.distanceTo(m),z=.5*b*Math.abs(y.projectionMatrix.elements[5]);return S>.2||k>2||!d.equals(y.projectionMatrix)?(u=0,_=v,w=Math.min(w,4),b):C5(u,b,S,k,z)},ask(y){return!n||v||e.isContextLost()||w-- >0?!1:(v=!0,_=!1,g.copy(y.matrixWorld),x.copy(y.projectionMatrix),!0)}}}function _h({renderer:e,samples:t,halfKuwahara:n=!1,lean:o=!1}){let a=new Yo(2,2,{minFilter:Vt,magFilter:Vt,colorSpace:xo,samples:t});a.depthTexture=new xs(2,2),a.depthTexture.type=C0;let s=new yo,r=new Y0(-1,1,1,-1,0,1),i=new tt({defines:{FAST:1,CEL:0},uniforms:{tPaper:{value:bh(He)},tDiffuse:{value:a.texture},tDepth:{value:a.depthTexture},tBox:{value:null},uRes:{value:new ze(2,2)},uRadius:{value:4},uGrain:{value:.04},uMix:{value:.12},uEdge:{value:.35},uSat:{value:1.1},uCel:{value:0},uSepia:{value:.1},uTime:{value:0},uNear:{value:.5},uFar:{value:6e3}},vertexShader:`varying vec2 vUv;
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
      }`});s.add(new Ae(new to(2,2),i));let d=new tt({defines:{FAST:0,CEL:0},uniforms:i.uniforms,vertexShader:i.vertexShader,fragmentShader:i.fragmentShader}),h=new yo;h.add(new Ae(new to(2,2),d));let m=Sh(e.getContext(),{tDepth:i.uniforms.tDepth,uNear:i.uniforms.uNear,uFar:i.uniforms.uFar}),c=0;function f(P,V,U){let Q=e.autoClear;P.scissorTest=!1,e.setRenderTarget(P),e.clear(),P.scissor.set(0,0,P.width,Math.min(U,P.height)),P.scissorTest=!0,e.setRenderTarget(P),e.autoClear=!1,e.render(V,r),e.autoClear=Q,P.scissorTest=!1}let l=n,u=o,w,v,_=()=>u&&!l;function g(){let P=l?Vt:vo,V={type:Wo,minFilter:P,magFilter:P,depthBuffer:!1,generateMipmaps:!1};if(w?.dispose(),v?.dispose(),_()){let U={type:Bo,colorSpace:xo,depthBuffer:!1,generateMipmaps:!1},Q=ae=>new Yo(2,2,{...U,minFilter:ae,magFilter:ae});w=Q(Vt),v=Q(vo)}else w=new Yo(2,2,{...V,minFilter:vo,magFilter:vo}),v=new Yo(2,2,V);for(let U of[i,x,y])!!U.defines.LEAN!==_()&&(_()?U.defines.LEAN=1:delete U.defines.LEAN,U.needsUpdate=!0)}let x=new tt({glslVersion:vr,defines:{LEAN_VAR:"1.20"},uniforms:{tA:{value:null},uStep:{value:new ze}},vertexShader:`varying vec2 vUv;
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
      }`}),y=new tt({glslVersion:vr,defines:{LEAN_VAR:"1.20"},uniforms:{tA:{value:null},uStep:{value:new ze}},vertexShader:x.vertexShader,fragmentShader:`precision highp float;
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
      }`});g();let b=new yo,S=new yo;b.add(new Ae(new to(2,2),x)),S.add(new Ae(new to(2,2),y));let k=(()=>{let P=e.getContext();return!!(P.getExtension("EXT_color_buffer_float")||P.getExtension("EXT_color_buffer_half_float"))})();k||console.warn("post: no float colour buffers - Kuwahara keeps the 100-tap loop");function z(){let P=e.getPixelRatio(),V=Math.floor(innerWidth*P),U=Math.floor(innerHeight*P);a.setSize(V,U);let Q=l?.5:1;w.setSize(Math.ceil(V*Q),Math.ceil(U*Q)),v.setSize(w.width,w.height),i.uniforms.tDepth.value=a.depthTexture,i.uniforms.uRes.value.set(V,U)}z();let p=null,E=P=>{p=P},M=null,T=P=>{M=P},R=[],D=P=>{R.push(P)};function L(P,V,U){F(P,V,U),M?.(a,V);for(let Q of R)Q(a,V)}function F(P,V,U){i.uniforms.uNear.value=V.near,i.uniforms.uFar.value=V.far,e.setRenderTarget(a),e.render(P,V);let Q=p?p(a,V):a.texture;i.uniforms.tDiffuse.value=Q;let ae=k&&!U.kuwLoop&&i.uniforms.uRadius.value===4&&i.uniforms.uMix.value>.001,oe=i.uniforms.uCel.value>.001?1:0,ee=ae&&!l&&!oe&&U.skyline!==!1,se=ee?m.line(V,a.height):a.height,ne=c===2?se:a.height,re=ne<a.height;if(L.line=ne/a.height,ae){let N=x.uniforms;N.tA.value=Q,N.uStep.value.set(1/a.width,0),re?f(w,b,Cc(ne,3)):(e.setRenderTarget(w),e.render(b,r)),y.uniforms.tA.value=w.texture,y.uniforms.uStep.value.set(0,1/w.height),re?f(v,S,Cc(ne)):(e.setRenderTarget(v),e.render(S,r)),i.uniforms.tBox.value=v.texture}let ve=i.defines;(ve.FAST!==+ae||ve.CEL!==oe)&&(ve.FAST=+ae,ve.CEL=oe,i.needsUpdate=!0),e.setRenderTarget(null),se<a.height&&!c&&(c=1,e.compileAsync(h,r).then(()=>{c=2},()=>{}));let Z=ee&&m.ask(V);if(!re&&!Z)return e.render(s,r);let J=e.autoClear,$=e.getPixelRatio();e.clear(),e.autoClear=!1,Z&&e.render(m.scene,r),re&&(e.setScissorTest(!0),e.setScissor(0,0,a.width,(ne+.5)/$)),e.render(s,r),re&&(e.setScissor(0,(ne+.5)/$,a.width,a.height),e.render(h,r),e.setScissorTest(!1)),e.autoClear=J}async function O(P,V,U=null,Q=[]){let ae=e.getRenderTarget(),oe=P.fog;try{e.setRenderTarget(a);let ee=U?e.compileAsync(H(U),V,P):e.compileAsync(P,V),se=null;try{P.fog=null,se=Q.length&&e.compileAsync(H(Q),V,P)}finally{P.fog=oe}let ne=k&&Promise.all([b,S].map(ve=>e.compileAsync(ve,r)));e.setRenderTarget(null),i.defines.FAST=+k;let re=e.compileAsync(s,r);await Promise.all([ee,se,ne,re])}finally{e.setRenderTarget(ae)}}let H=P=>({traverse:V=>P.forEach(V),traverseVisible(){}});function C(P,V,U){let Q=e.getRenderTarget();try{e.setRenderTarget(a),e.compile(H([P]),U,V)}finally{e.setRenderTarget(Q)}}function q(P){a.samples!==P&&(a.samples=P,a.dispose())}function A(P){l!==!!P&&(l=!!P,g(),z())}function B(P){u!==!!P&&(u=!!P,g(),z())}return{material:i,skyline:m,resize:z,render:L,setDay:E,setOver:T,addOver:D,prepare:O,prepareOne:C,targets:()=>[{name:"painterly "+a.samples+"x",w:a.width,h:a.height,bpp:8*(a.samples+1)},{name:"kuwahara",w:w.width,h:w.height,bpp:_()?8:16}],setSamples:q,setKuwaharaHalf:A,setLean:B,get kuwaharaHalf(){return l},get samples(){return a.samples},get target(){return a}}}function Bi(e,t,n){let o=Math.max(0,Math.min(1,(n-e)/(t-e)));return o*o*(3-2*o)}function Eh(e,t){let n=e?.uniforms?.uGroundBox?.value;if(!n)return 0;let o=Math.max(n.x-t.x,0,t.x-n.x-n.z),a=Math.max(n.y-t.z,0,t.z-n.y-n.w),s=Math.hypot(o,a);return s<=8?1:1-Bi(8,32,s)*(1-Bi(.06,.16,(t.y-.02)/s))}function Mh(e,t,n,o){let a=e?.tex?.image,s=e?.uniforms?.uGroundBox?.value;if(!a?.data||!s||t.y>10||t.y<.5)return n;let{width:r,height:i,data:d}=a,h=(t.x-s.x)*r/s.z-1,m=(t.z-s.y)*i/s.w-1;if(!(h>=-.5&&m>=-.5&&h<r-1&&m<i-1))return n;let c=Math.max(0,h),f=Math.max(0,m),l=Math.floor(c),u=Math.floor(f),w=c-l,v=f-u,_=4*(l+u*r)+3,g=_+4*r,x=d[_]+(d[_+4]-d[_])*w,y=d[g]+(d[g+4]-d[g])*w,b=8-(x+(y-x)*v)*(16/255),S=Bi(2.9,6.3,b)*(1-Bi(5.5,10,t.y));return n+(Math.min(o?.085:.13,n)-n)*S}var Yr=class e extends Ae{constructor(t,n={}){super(t),this.isReflector=!0,this.type="Reflector",this.camera=new vs;let o=this,a=n.color!==void 0?new $t(n.color):new $t(8355711),s=n.textureWidth||512,r=n.textureHeight||512,i=n.clipBias||0,d=n.shader||e.ReflectorShader,h=n.multisample!==void 0?n.multisample:4,m=new K0,c=new K,f=new K,l=new K,u=new Le,w=new K(0,0,-1),v=new et,_=new K,g=new K,x=new et,y=new Le,b=new Le,S=this.camera,k=new Yo(s,r,{samples:h,type:Wo}),z=new Le;this.projectionInverse=z,n.soft&&(k.texture.generateMipmaps=!0,k.texture.minFilter=Ea,k.depthTexture=new xs(s,r));let p=new tt({name:d.name!==void 0?d.name:"unspecified",uniforms:$0.clone(d.uniforms),fragmentShader:d.fragmentShader,vertexShader:d.vertexShader});p.uniforms.tDiffuse.value=k.texture,p.uniforms.color.value=a,p.uniforms.textureMatrix.value=y,this.material=p,this.onBeforeRender=function(E,M,T){if(o.holdAll&&!o.holdDirection||(f.setFromMatrixPosition(o.matrixWorld),l.setFromMatrixPosition(T.matrixWorld),u.extractRotation(o.matrixWorld),c.set(0,0,1),c.applyMatrix4(u),_.subVectors(f,l),_.dot(c)>0))return;if(_.reflect(c).negate(),_.add(f),u.extractRotation(T.matrixWorld),w.set(0,0,-1),w.applyMatrix4(u),w.add(l),g.subVectors(f,w),g.reflect(c).negate(),g.add(f),S.position.copy(_),o.holdAll){S.updateMatrixWorld(),y.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),y.multiply(b),y.multiply(S.matrixWorldInverse),y.multiply(o.matrixWorld);return}if(S.up.set(0,1,0),S.up.applyMatrix4(u),S.up.reflect(c),S.lookAt(g),S.far=T.far,S.updateMatrixWorld(),S.projectionMatrix.copy(T.projectionMatrix),S.projectionMatrix.elements[8]*=-1,o.margin>1){let H=S.projectionMatrix.elements,C=o.margin;H[0]/=C,H[5]/=C,H[8]/=C,H[9]/=C}{let H=S.projectionMatrix.elements,C=H[14]/(H[10]-1),q=6e4;H[10]=-(q+C)/(q-C),H[14]=-2*q*C/(q-C)}b.copy(S.projectionMatrix),y.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),y.multiply(S.projectionMatrix),y.multiply(S.matrixWorldInverse),y.multiply(o.matrixWorld),m.setFromNormalAndCoplanarPoint(c,f),m.applyMatrix4(S.matrixWorldInverse),v.set(m.normal.x,m.normal.y,m.normal.z,m.constant);let R=S.projectionMatrix;if(x.x=(Math.sign(v.x)+R.elements[8])/R.elements[0],x.y=(Math.sign(v.y)+R.elements[9])/R.elements[5],x.z=-1,x.w=(1+R.elements[10])/R.elements[14],v.multiplyScalar(2/v.dot(x)),R.elements[2]=v.x,R.elements[6]=v.y,R.elements[10]=v.z+1-i,R.elements[14]=v.w,o.holdTexture)return;z.copy(R).invert(),o.visible=!1;let D=E.getRenderTarget(),L=E.xr.enabled,F=E.shadowMap.autoUpdate;E.xr.enabled=!1,E.shadowMap.autoUpdate=!1,E.setRenderTarget(k),E.state.buffers.depth.setMask(!0),E.autoClear===!1&&E.clear(),E.render(M,S),E.xr.enabled=L,E.shadowMap.autoUpdate=F,E.setRenderTarget(D);let O=T.viewport;O!==void 0&&E.state.viewport(O),o.visible=!0},this.getRenderTarget=function(){return k},this.dispose=function(){k.dispose(),o.material.dispose()}}};Yr.ReflectorShader={name:"ReflectorShader",uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null}},vertexShader:`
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

		}`};function kh(e){let t=null,n=!1,o=!1,a=!1,s=0,r=e.ANY_SAMPLES_PASSED_CONSERVATIVE;return{update(i){return i||(o=a=!1,s=0),t&&!n&&e.getQueryParameter(t,e.QUERY_RESULT_AVAILABLE)&&(a=o&&!e.getQueryParameter(t,e.QUERY_RESULT),e.deleteQuery(t),t=null),a},begin(i){t||i<s||!e.createQuery||e.isContextLost()||(t=e.createQuery(),t&&(o=n=!0,e.beginQuery(r,t),s=i+(a?75:240)))},end(){n&&(e.endQuery(r),n=!1)}}}function zh(e,t,n,o,a=!1){return e&&n>=0&&n<(t?330:a?125:o?63:32)}function Th({renderer:e,camera:t,scene:n,memoryTier:o,time:a,shadow:s,boatWaterline:r,sun:i,dev:d=[],ground:h=null,seen:m=null,mirror:{MIRROR:c,MIRROR_KEEP:f,LOD:l,knobs:u,applyBladeLod:w,skip:v=[],leaf:_=null,holdFrame:g=null,lods:x=null}}){let y=new Yr(new ys(2620,72),{clipBias:0,textureWidth:512,textureHeight:512,color:16777215,soft:!0,multisample:o&&!(typeof location<"u"&&/[?&]mmsaa=4/.test(location.search))?0:4});y.margin=o?1.12:1;{let H=e.getContext();!H.getExtension("EXT_color_buffer_float")&&!H.getExtension("EXT_color_buffer_half_float")&&(y.getRenderTarget().texture.type=Bo)}y.rotation.x=-Math.PI/2,y.position.set(14.5,.02,0);let b=y.material;b.uniforms.uSwell={value:new et};let S=y.userData.swell=G1(b.uniforms.uSwell.value);b.uniforms.uTime=a,b.uniforms.uAway={value:0},b.uniforms.uClean={value:1},Object.assign(b.uniforms,{uShMatrix:s.matrix,uShMap:s.map,uShNear:s.near,uShSize:s.size,uShOn:s.on,uShLite:s.lite}),b.uniforms.uBoatPointCount={value:0},b.uniforms.uBoatPlanes={value:Array.from({length:32},()=>new K)},b.uniforms.uBoatCenter={value:new ze},r.then(H=>{F5(H).forEach((C,q)=>b.uniforms.uBoatPlanes.value[q].set(...C)),b.uniforms.uBoatCenter.value.set(...H.center),b.uniforms.uBoatPointCount.value=H.polygon.length}).catch(H=>console.error(H));let k=y.getRenderTarget();y.userData.mirror={width:512,setSize(H){this.width=H,this.shape()},shape(){let H=o?Math.sqrt(lo.clamp(t.aspect,.4,2.5)):1,C=4*Math.round(this.width*H/4),q=4*Math.round(this.width/H/4);(C!==k.width||q!==k.height)&&k.setSize(C,q)}};let z=kh(e.getContext()),p=-1/0;Object.assign(b.uniforms,{tMirrorDepth:{value:k.depthTexture},uMirrorProjInv:{value:y.projectionInverse},uMirrorRad:{value:new ze(1,1)},uMirrorSize:{value:new ze(k.width,k.height)},uSoft:{value:new ze(.008,1)}}),b.uniforms.uSun=i;let E=Array.from({length:6},()=>new et(0,0,0,0));b.uniforms.uRip={value:E},b.uniforms.uGlitter={value:new et(.1,1.05,.14,.78)},Object.assign(b.uniforms,{uBoatAxis:je.axis,uBoatHeave:je.heave,uBoatRoll:je.roll,uBoatPitch:je.pitch}),b.uniforms.uCamF={value:new ze(0,-1)},b.uniforms.uVfov={value:lo.degToRad(t.fov)},b.uniforms.uCamPitch={value:0},h&&Object.assign(b.uniforms,h.uniforms,{uBedTile:Ta.bed}),o&&(b.defines=Object.assign(b.defines||{},{CHEAP_WATER:""}));for(let H of d)b.defines=Object.assign(b.defines||{},{["WDEV_"+H.toUpperCase()]:""});y.updateMatrixWorld(!0),b.uniforms.uSeaWorldInverse={value:y.matrixWorld.clone().invert()},b.polygonOffset=!1,h&&(b.blending=B0,b.blendSrcAlpha=W0,b.blendDstAlpha=N0),b.vertexShader=`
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
      radius+=vec2(1.52/${(2*Xt.half).toFixed(1)})+1.1/max(vec2(1.),uShSize);
      vWaterShadow=vec4(max(vec2(0.),centre-radius),min(vec2(1.),centre+radius));`:"vWaterShadow=vec4(0.,0.,1.,1.);"}
      gl_Position = projectionMatrix * viewMatrix * wp;
    }`,b.fragmentShader=`
    ${It}
    ${h?`#define WATER_GROUND
`+Jo+Tf:""}
    ${Mu}
    ${Uf}
    uniform sampler2D tDiffuse;
    uniform sampler2D tMirrorDepth;
    uniform mat4 uShMatrix;
    ${Or}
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
    ${U1}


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
          const float BOX = ${(2*Xt.half).toFixed(1)};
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
        if (moored > .9) { vec2 q_ = pierFrame(fromPier), foot_ = pierFoot(q_); foot_.x *= mix(1., .64, step(1.26, abs(q_.x))); vec2 m_ = (q_ - vec2(${at.mooring}))*.76; bool pile = dot(m_, m_) < dot(foot_, foot_); vec2 f_ = pile ? m_ : foot_;
          if (dot(f_, f_) < .08) line_ = max(line_, brokenLine(length(f_) - .100, (atan(f_.y, f_.x)/6.2831853 + .5)*4., 3. + floor(q_.x*2.) + 7.*step(0., q_.y), planePx)); }
        col = mix(col, base*1.25 + .23, .90*line_*mix(.72, 1., litSun)); }
      if (inBoat) discard;
      col*=(1.-vec3(.25,.18,.12)*hullShade)*(1.-vec3(.68,.60,.50)*hullWet);
      gl_FragColor = vec4(srgb2lin(col), (1.-transmission)*(1.-uAway*(1.-smoothstep(14.,30.,length(toP.xz)))));
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
    }`;{let H=y.onBeforeRender,C=new Lt,q=new Le,A=[],B=y.userData.mirrored={seen:!0};y.drawMirror=function(...P){if(u.noMirror)return;let V=u.mirrorHoldMode!=="texture";y.holdAll=T&&V,y.holdDirection=u.mirrorHoldMode==="direction",y.holdTexture=T&&!V,T||y.userData.mirror.shape();let U=()=>{H.apply(this,P);let ee=y.camera.projectionMatrix.elements;b.uniforms.uMirrorRad.value.set(ee[0]/2,ee[5]/2),b.uniforms.uMirrorSize.value.set(k.width,k.height)};if(T){(!y.holdAll||y.holdDirection)&&U();return}R.copy(t.matrixWorld),D.copy(t.projectionMatrix),p=performance.now(),x&&x.mirror(),c.value=1;let Q=s.lite.value;Q&&u.mirrorPlain!==!1&&(s.lite.value=2);let ae=f.value;u.mirrorKeep===void 0&&(f.value=Mh(h,t.position,ae,o));let oe=u.mirrorKeep===void 0?Eh(h,t.position):0;w(t,f.value,l.value>=.5,u.lodRangeOff,!0,oe),_&&_.mirror();for(let ee of v)A.push(ee.visible),ee.visible=!1;try{U()}finally{c.value=0,s.lite.value=Q,f.value=ae;for(let ee=v.length-1;ee>=0;ee--)v[ee].visible=A.pop();_&&_.main(),x&&x.main(),w(t,1,l.value>=.5,u.lodRangeOff)}};let G=n.onAfterShadows;n.onAfterShadows=function(P,V,U){G&&G.apply(this,arguments),!(U!==t||!y.visible)&&(q.multiplyMatrices(U.projectionMatrix,U.matrixWorldInverse),C.setFromProjectionMatrix(q),(!y.frustumCulled||C.intersectsObject(y))&&(!m||(B.seen=m(U)))&&y.drawMirror(P,V,U))},y.onBeforeRender=function(P,V,U){U===t&&z.begin(performance.now())},y.onAfterRender=function(P,V,U){U===t&&z.end()}}y.renderOrder=1,n.add(y);let M=new K,T=!1,R=new Le,D=new Le,L=()=>u.mirrorHold!==void 0&&u.mirrorHold!==null?!!u.mirrorHold:(u.mirrorHalf!==void 0?u.mirrorHalf:o)&&!u.mirrorEveryFrame&&!!(g?g():(F++&1)===1),F=0;function O(H,C,q=!1,A=null){let B=A?Math.hypot(H.position.x-A.x,H.position.z-A.z):1/0,G=q?0:lo.smoothstep(B,3.2,6.4);C.value=y.position.y=.02+G*(qf(b.uniforms.uTime.value)-.02)+S.tick(b.uniforms.uTime.value),y.updateMatrixWorld(),b.uniforms.uSeaWorldInverse.value.copy(y.matrixWorld).invert(),H.updateWorldMatrix(!0,!1);let P=R.equals(H.matrixWorld)&&D.equals(H.projectionMatrix),V=z.update(P),U=performance.now()-p;u.mirrorHold!=null||u.mirrorEveryFrame||u.mirrorHalf===!1?T=L()&&(u.mirrorHold!=null||P):T=zh(P,V,U,o,L()),!(T&&u.mirrorHoldMode!=="texture")&&(H.getWorldDirection(M),y.material.uniforms.uCamPitch.value=Math.min(Math.max(-M.y,0),1),y.material.uniforms.uVfov.value=lo.degToRad(H.fov),M.y=0,M.lengthSq()>1e-6&&(M.normalize(),y.material.uniforms.uCamF.value.set(M.x,M.z)))}return{mesh:y,updateCamera:O,ripples:E,swell:S}}function F5({polygon:e,center:t}){return e.map(([n,o],a)=>{let[s,r]=e[(a+1)%e.length],i=Math.hypot(s-n,r-o);if(!i)return[0,0,1];let d=(r-o)/i,h=(n-s)/i;return[d,h,d*(n-t[0])+h*(o-t[1])]})}var Wi=.008333333333333333,Fc=e=>{let t=Math.sin(e*127.1+37.7)*43758.5453;return t-Math.floor(t)};function Lh(e,t,n,o){return{d:[0,0],v:[0,0],a:[0,0],w:2*Math.PI*e,damping:t,drag:n,stiffening:o}}function Ah(){return{remainder:0,trunk:Lh(.29,.38,.45,1.8),branches:Array.from({length:6},(e,t)=>Lh(.56*(.53+.3*Fc(t)),.6+.12*Fc(t+9),.3136*(.95+.35*Fc(t+3)),2.2))}}function Rh(e,t,n,o){let a=Math.hypot(...t),s=e.drag*a/(1+a*a/36),r=e.w*e.w*(1+e.stiffening*(e.d[0]**2+e.d[1]**2));for(let i=0;i<2;i++)e.a[i]=s*t[i]-r*e.d[i]-2*e.damping*e.w*e.v[i]-.24*(n?.[i]||0),e.v[i]+=e.a[i]*o,e.d[i]+=e.v[i]*o}function Dh(e,t,n,o){if(!(!Number.isFinite(t)||t<=0))for(e.remainder+=Math.min(t,.1);e.remainder+1e-10>=Wi;)Rh(e.trunk,n,null,Wi),e.branches.forEach((a,s)=>Rh(a,o[s],e.trunk.a,Wi)),e.remainder-=Wi}var Qr={centers:[[28.627,9.169,-3.422],[29.807,11.739,-3.172],[30.407,10.414,-3.072],[32.167,10.289,-3.572],[31.942,8.319,-2.247],[33.517,13.904,-2.997]],radii:[[2.328,1.654,2.207],[2.25,1.576,1.722],[1.911,1.843,3.371],[1.484,2.013,2.255],[2.527,1.159,1.746],[2.047,2.124,1.406]],right:[1,0,0],depth:[0,0,1]};function Hh({wind:e,collide:t}){let n={base:3,height:17,cx:24,cz:3,tmp:new ze,bbox:null,dynamics:Ah(),uTrunk:{value:new ze},uBranch:{value:Array.from({length:6},()=>new ze)},uBase:{value:3},uHeight:{value:17},uFlutter:{value:0},uCentre:{value:new ze},uWidth:{value:12},init(r){this.bbox?this.bbox.union(r):this.bbox=r.clone(),r=this.bbox,this.base=r.min.y,this.height=r.max.y-r.min.y,this.cx=(r.min.x+r.max.x)/2,this.cz=(r.min.z+r.max.z)/2,this.uBase.value=this.base,this.uHeight.value=this.height,this.uCentre.value.set(this.cx,this.cz),this.uWidth.value=Math.max(r.max.x-r.min.x,r.max.z-r.min.z),t.trunk&&(t.trunk.top=this.base+.55*this.height)},step(r){let i=e();i.at(this.cx,this.base+this.height*.78,this.cz,this.tmp);let d=this.tmp.toArray();this.uFlutter.value=this.tmp.length();let h=Array.from({length:6},(m,c)=>{let f=c*2.39996323;return i.at(this.cx+Math.cos(f)*this.uWidth.value*.3,this.base+this.height*(.42+c*.095),this.cz+Math.sin(f)*this.uWidth.value*.3,this.tmp),this.tmp.toArray()});Dh(this.dynamics,r,d,h),this.uTrunk.value.fromArray(this.dynamics.trunk.d),this.uBranch.value.forEach((m,c)=>m.fromArray(this.dynamics.branches[c].d))}},o={centers:{value:Qr.centers.map(r=>new K(r[0],r[1],r[2]))},radii:{value:Qr.radii.map(r=>new K(...r))},right:{value:new K(...Qr.right)},depth:{value:new K(...Qr.depth)}};return{Tree:n,TREE_VOLUME:o,BARK_DECL:`attribute float _girth; attribute vec3 _grain; varying float vGirth;
#define WOOD_REST (_girth > 0. ? _grain : position)
`,BARK_GIRTH:`
 vGirth = _girth > 0. ? _girth : 1.;
`}}function Bh({scene:e,oilSun:t,plasterLive:n,visibleSunOn:o,shadow:a,knobs:s}){let r=new jn,i={base:new K(-.84,-.242,-.485).normalize(),light:null,t:.5};{let f=new rf("#ffedd2",.55);f.castShadow=!0,f.shadow.mapSize.set(4096,4096);let l=f.shadow.camera;l.left=-Xt.half,l.right=Xt.half,l.top=Xt.half,l.bottom=-Xt.half,l.near=Xt.near,l.far=Xt.far,f.shadow.bias=-8e-5,f.shadow.normalBias=.055;let u=new Ma;u.position.set(8,2,0),r.add(u),f.target=u,r.add(f),r.add(new af("#f4f2e8","#aeb492",.45)),i.light=f,d(.5)}function d(f){i.t=f;let l=(f-.5)*Math.PI*.85,u=i.base.clone().applyAxisAngle(new K(0,1,0),l);t.value.copy(u).negate(),i.light.position.copy(u.multiplyScalar(-420)).add(i.light.target.position)}function h(f){n.value=f?1:0,o.value=f?1:0,f?e.add(r):e.remove(r)}function m(){if(!i.light)return;let f=s.shadow||4096;if(f!==i.light.shadow.mapSize.x){i.light.shadow.mapSize.set(f,f),i.light.shadow.map&&(i.light.shadow.map.dispose(),i.light.shadow.map=null);let l=4096/f;i.light.shadow.bias=-8e-5*l,i.light.shadow.normalBias=.055*l}}function c(){i.light&&(i.light.shadow.map&&(a.map.value=i.light.shadow.map.texture,a.matrix.value.copy(i.light.shadow.matrix),a.size.value.copy(i.light.shadow.mapSize)),a.on.value=r.parent===e&&i.light.shadow.map?a.strength??1:0)}return{SUN:i,sunRig:r,placeSun:d,setLiveLight:h,updateShadowMapSize:m,updateShadowUniforms:c}}var q5=18/36;function Ni(e){return 2*Math.atan(q5/Math.min(Math.max(e,1),2.4))*180/Math.PI}console.assert(Math.abs(Ni(2.4)-23.5366)<.001,"heroFov(2.4) must be the hero lens, 36 mm on 36 mm at 2.4:1");var Wh=-.135;function G5(e){let t=Math.min(Math.max((e-2.4)/1.1555555555555554,0),1),n=Math.min(Math.max((e-1)/.6,0),1);return(Wh+t*(-.2068-Wh))*n}var U5=.122;function Nh({canvas:e}){let t=new vs(Ni(innerWidth/innerHeight),innerWidth/innerHeight,1.5,6e3),n={shift:U5,hold:1};function o(){t.setViewOffset(innerWidth,innerHeight,G5(innerWidth/innerHeight)*innerWidth*n.hold,-n.shift*innerHeight*n.hold,innerWidth,innerHeight)}o();let a=new K(3,4.45,120),s=new K(8,4.45,0);t.position.copy(a);let r=null,i=null,d={target:s.clone(),update(){r?.update()},getDistance:()=>t.position.distanceTo(d.target)};e.style.touchAction="none";let h=()=>i||=import("./OrbitControls-LCSJER3Z.js").then(({OrbitControls:g})=>{let x=new g(t,e);x.target=d.target,x.enableDamping=!0,x.dampingFactor=.06,x.minDistance=6,x.maxDistance=320,x.maxPolarAngle=Math.PI*.495,x.enabled=!m.on,r=x}),m=null,c=()=>{};function f(g){m=g.FLY,c=()=>g.syncFromCamera()}function l(g,x,y,b,S,k){return t.position.set(g,x,y),t.lookAt(b,S,k),c(),{eye:t.position.toArray(),yaw:m.yaw,pitch:m.pitch}}function u(g){if(m.on=g==="fly",m.on)d.update(),c(),r&&(r.enabled=!1);else{let y=new K;t.getWorldDirection(y),d.target.copy(t.position).addScaledVector(y,60),t.rotation.z=0,t.fov=m.fov0,o(),r?(r.enabled=!0,r.update()):h().catch(b=>{i=null,console.error("the orbit camera did not load",b)})}let x=document.getElementById("c-cam");x&&x.value!==g&&(x.value=g)}function w(){r&&(r.enabled=!1),t.position.copy(a),d.target.copy(s),t.up.set(0,1,0),t.lookAt(s),t.rotation.z=0,t.aspect=innerWidth/innerHeight,t.fov=m.fov0=Ni(t.aspect),o(),t.updateProjectionMatrix(),m.on=!0,c();let g=document.getElementById("c-cam");g&&(g.value="fly")}let v=1.33;function _(){w(),t.position.lerpVectors(s,a,v),d.target.copy(s)}return{camera:t,controls:d,heroFov:Ni,HORIZON:n,applyHorizon:o,HERO_POS:a,HERO_TARGET:s,DEFAULT_PULLBACK:v,LOOKAT:l,setCamMode:u,restoreHero:w,restoreDefault:_,bindFly:f}}var Pi=.125,V5=.1,Ic=[.1,.26],ca=14;function $5(e,t){let n=e.attributes.position,o=new K,a=new Uint8Array(n.count);for(let s=0;s<n.count;s++)o.fromBufferAttribute(n,s).applyMatrix4(t),a[s]=Sf.some(([r,i,d,h,m])=>Math.hypot(o.x-r-d*(o.y-m),o.z-i-h*(o.y-m))<.125)?1:0;return s=>{let r=s.array,i=[];for(let d=0;d<r.length;d+=3)a[r[d]]&&a[r[d+1]]&&a[r[d+2]]&&i.push(r[d],r[d+1],r[d+2]);return new we(new r.constructor(i),1)}}function Ph(e){let t,n=new Promise(a=>{t=a}),o={mesh:null,pending:null,worker:null,sim:null,inFlight:!1,clock:0,shown:0,asked:0,newest:0,fresh:!0,pace:1,late:Pi,states:new Array(ca).fill(null),beats:new Float64Array(ca),back:[],eye:null,who:[0,0,0,0,0],start(){if(o.begun)return;if(o.begun=!0,!e.url||typeof Worker>"u")return void o.onPage();let a;try{a=new Worker(e.url,{type:"module"})}catch(s){return console.warn("no cloth worker, solving on the page",s),void o.onPage()}a.onmessage=({data:s})=>{s.type==="ready"?t(s):o.known(s.beat,new Float32Array(s.data))},a.onerror=s=>{console.warn("the cloth worker failed, solving on the page",s.message||s),o.worker=null,o.inFlight=!1,o.onPage()},a.postMessage({type:"init",dir:e.dir,top:e.top}),o.worker=a},async onPage(){let{createBeats:a}=await dt(()=>import("./cloth-sim-IOCM2N5F.js"),"the washing");o.clock=o.shown=o.asked=o.newest=0,o.states.fill(null),o.sim=a(e,(s,r)=>o.known(s,r)),t(o.sim.sim.shape())},async prepare(a){o.start();let s=await n;return a.updateWorldMatrix(!0,!1),o.hang(a,s)},hang(a,{near:s,far:r,farther:i,lies:d,sewn:h,first:m}){let c=new Ue,f=m.length/wf,l=new Float32Array(f*3),u=new Float32Array(f*3);c.setAttribute("position",new we(l,3)),c.setAttribute("normal",new we(u,3)),c.setAttribute("aCloth",new we(d,4)),c.setAttribute("aSewn",new we(h,4)),c.setIndex(new we(s,1)),c.boundingSphere=new go(new K(ft.mid[0],Xn(0)-.5,ft.mid[1]),3.7);let w=o.mesh=new Ae(c,a.material);return w.name="The washing",w.userData={keepPainted:!0,shadowDynamic:!0,dynamic:!0,lod:{near:c.index,far:new we(r,1),sun:new we(i,1),on:"near"}},o.levels=[{error:.0045,from:20,index:w.userData.lod.far}],o.count=f,o.first=m,o.show(m),o.posts=$5(a.geometry,a.matrixWorld),a.geometry.index&&a.geometry.setIndex(o.posts(a.geometry.index)),w},show(a){let s=o.mesh.geometry.attributes.position,r=o.mesh.geometry.attributes.normal,i=s.array,d=r.array;for(let h=0,m=0;m<i.length;h+=6,m+=3)i[m]=a[h],i[m+1]=a[h+1],i[m+2]=a[h+2],d[m]=a[h+3],d[m+1]=a[h+4],d[m+2]=a[h+5];s.needsUpdate=r.needsUpdate=!0},known(a,s){let r=Math.floor(o.shown/Kn)-1;for(let i=0;i<ca;i++)o.states[i]&&(o.beats[i]<r||i===a%ca)&&(o.back.push(o.states[i].buffer),o.states[i]=null);o.states[a%ca]=s,o.beats[a%ca]=a,o.newest=a,a>=o.asked&&(o.inFlight=!1)},at(a){return a>0?o.states[a%ca]:o.first},passer(a){let s=o.who,r=o.eye;if(!r||!(a>0))return;let i=r.x-ft.mid[0],d=r.z-ft.mid[1],h=Math.max(0,Math.abs(i*ft.along[0]+d*ft.along[1])-2.6),m=Math.hypot(h,i*ft.across[0]+d*ft.across[1]),c=r.y>Xn(0)+1.2?0:Math.min(1,Math.max(0,(2.4-m)/.9)),f=Math.min(1,a*6),l=s[4]>.01?(r.x-s[0])/a:0,u=s[4]>.01?(r.z-s[1])/a:0,w=Math.max(1,Math.hypot(l,u)/2.2);s[2]+=(l/w-s[2])*f,s[3]+=(u/w-s[3])*f,s[0]=r.x,s[1]=r.z,s[4]+=(c-s[4])*f,s[4]<.002&&(s[4]=0)},step(a){if(!o.mesh||!(o.worker||o.sim))return;a=Math.min(a,V5),o.passer(a);let s=!!o.seen&&!o.seen();if(s&&o.clock>8){o.fresh=!0;return}let r=(Ic[1]-(o.clock-o.newest*Kn))/(Ic[1]-Ic[0]);o.pace+=((r>1?1:r<0?0:r)-o.pace)*Math.min(1,a*4),o.pace>.995&&(o.pace=1),a*=o.pace,o.clock+=a;let i=Math.floor(o.clock/Kn+1e-6);if(!o.inFlight&&i>o.asked){let[M,T]=e.state(),R=o.who,D=o.back;o.back=[],o.asked=Math.min(i,o.asked+3),o.inFlight=!0;let L={type:"beat",to:o.asked,now:o.clock,U:M,adv:T,who:[R[0]+R[2]*o.late,R[1]+R[3]*o.late,R[2],R[3],R[4]],back:D,fresh:o.fresh};o.fresh=!1,o.worker?o.worker.postMessage(L,D):o.sim.ask(L)}let d=(o.newest-1)*Kn,h=o.clock-d;h>o.late?o.late=Math.min(h+.012,.34):o.late+=(Pi-o.late)*a*.04,o.late-Pi<5e-4&&(o.late=Pi);let m=o.clock-o.late-o.shown-a;if(o.shown=Math.max(o.shown,Math.min(d,Math.abs(m)<1e-4?o.clock-o.late:o.shown+a*(1+Math.max(-.35,Math.min(.2,m*2))))),s||!(o.shown>0))return;let c=Math.min(Math.floor(o.shown/Kn+1e-9),o.newest-2),f=o.shown/Kn-c,l=o.at(c-1),u=o.at(c),w=o.at(c+1),v=o.at(c+2);if(!l||!u||!w||!v)return;let _=f*f,g=_*f,x=-.5*g+_-.5*f,y=1.5*g-2.5*_+1,b=-1.5*g+2*_+.5*f,S=.5*g-.5*_,k=o.mesh.geometry.attributes.position,z=o.mesh.geometry.attributes.normal,p=k.array,E=z.array;for(let M=0,T=0;T<p.length;M+=6,T+=3)p[T]=l[M]*x+u[M]*y+w[M]*b+v[M]*S,p[T+1]=l[M+1]*x+u[M+1]*y+w[M+1]*b+v[M+1]*S,p[T+2]=l[M+2]*x+u[M+2]*y+w[M+2]*b+v[M+2]*S,E[T]=u[M+3]+(w[M+3]-u[M+3])*f,E[T+1]=u[M+4]+(w[M+4]-u[M+4])*f,E[T+2]=u[M+5]+(w[M+5]-u[M+5])*f;k.needsUpdate=z.needsUpdate=!0}};return o}function Oh({islandTop:e,clothWorkerUrl:t,syncCloth:n,field:o=[160,80]}){let a={t:{value:0},on:!0,spd:{value:1.8},gust:{value:new K(.9207,.3903,0)}},s=e;function r(x,y){let b=Math.sin(x*127.1+y*311.7)*43758.5453;return b-Math.floor(b)}let i=new Float64Array(256*6).fill(NaN);function d(x,y,b){i[x]=y,i[x+1]=b,i[x+2]=r(y,b),i[x+3]=r(y+1,b),i[x+4]=r(y,b+1),i[x+5]=r(y+1,b+1)}function h(x,y){let b=((y&15)*16+(x&15))*6;return(i[b]!==x||i[b+1]!==y)&&d(b,x,y),b+2}function m(x,y){let b=Math.floor(x),S=Math.floor(y),k=x-b,z=y-S;k=k*k*(3-2*k),z=z*z*(3-2*z);let p=h(b,S),E=i[p],M=i[p+1],T=i[p+2],R=i[p+3];return(E*(1-k)+M*k)*(1-z)+(T*(1-k)+R*k)*z}let c=new Float64Array(8),f=(x,y)=>{c[x]=i[y],c[x+1]=i[y+1],c[x+2]=i[y+2],c[x+3]=i[y+3]},l=xr.toHalfFloat;function u(){let x=0,y=0;for(;x===0;)x=Math.random();for(;y===0;)y=Math.random();return Math.sqrt(-2*Math.log(x))*Math.cos(2*Math.PI*y)}let w={x:NaN,y:NaN,z:NaN},v={dir:new ze(.92,.39).normalize(),mean:1.8,U:1.8,adv:0,step(x){let b=.42*Math.sqrt(Math.max(this.mean,.3)/3);this.U+=.18*(this.mean-this.U)*x+b*Math.sqrt(x)*u(),this.U=Math.max(0,Math.min(this.U,this.mean*1.6+.5)),this.adv+=this.U*.85*x,a.spd.value=this.U,a.gust.value.set(this.dir.x,this.dir.y,this.adv*1.7)},at(x,y,b,S){return w.x=x,w.y=y,w.z=b,this.atPoint(w,S)},atPoint({x,y,z:b},S){let k=this.dir,z=x*k.x+b*k.y-this.adv,p=-x*k.y+b*k.x,E=m(z*.04,p*.1),M=m(z*.17+7.3,p*.24-3.1),T=.45+1*E+.35*(M-.5),R=.55+.45*Math.min(Math.max((y-s+.4)/5,0),1),D=this.U*T*R,L=(M-.5)*.45,F=Math.cos(L),O=Math.sin(L);return S.x=D*(k.x*F-k.y*O),S.y=D*(k.x*O+k.y*F),S}},_={W:o[0],H:o[1],box:null,tex:null,d:null,v:null,w0:null,uMin:{value:new ze},uSize:{value:new ze(1,1)},uTex:{value:null},uLean:{value:10},uFlut:{value:.03},init(x){this.box=x;let y=this.W*this.H;this.d=new Float32Array(y*2),this.v=new Float32Array(y*2),this.w0=new Float32Array(y);for(let b=0;b<this.H;b++)for(let S=0;S<this.W;S++)this.w0[b*this.W+S]=2*Math.PI*(1.15+.09*(m(S*.11,b*.13)-.5));this.data=new Uint16Array(y*4),this.tex=new wo(this.data,this.W,this.H,Xo,Wo),this.tex.minFilter=this.tex.magFilter=Vt,this.tex.wrapS=this.tex.wrapT=ms,this.tex.needsUpdate=!0,this.uTex.value=this.tex,this.uMin.value.set(x.min.x,x.min.z),this.uSize.value.set(x.max.x-x.min.x,x.max.z-x.min.z)},step(x){if(!this.box)return;let{W:y,H:b,d:S,v:k,w0:z,data:p}=this,E=this.uSize.value.x/y,M=this.uSize.value.y/b,T=this.uMin.value.x,R=this.uMin.value.y,D=.38,L=.7,F=.16,O=3,H=v.dir.x,C=v.dir.y,q=v.adv,A=v.U,B=.55+.45*Math.min(Math.max((s+.4-s+.4)/5,0),1),G=.35,P=(1-G)*1.05*v.mean*v.mean*B*B,V=L*P*H,U=L*P*C,Q=L*G,ae=NaN,oe=NaN,ee=NaN,se=NaN;for(let ne=0;ne<b;ne++){let re=R+(ne+.5)*M,ve=re*C,Z=re*H;for(let J=0;J<y;J++){let $=ne*y+J,N=$*2,Y=T+(J+.5)*E,ce=Y*H+ve-q,me=-Y*C+Z,fe=ce*.04,X=me*.1,te=Math.floor(fe),ie=Math.floor(X);fe-=te,X-=ie,fe=fe*fe*(3-2*fe),X=X*X*(3-2*X),(te!==ae||ie!==oe)&&(ae=te,oe=ie,f(0,h(te,ie)));let _e=(c[0]*(1-fe)+c[1]*fe)*(1-X)+(c[2]*(1-fe)+c[3]*fe)*X;fe=ce*.17+7.3,X=me*.24-3.1,te=Math.floor(fe),ie=Math.floor(X),fe-=te,X-=ie,fe=fe*fe*(3-2*fe),X=X*X*(3-2*X),(te!==ee||ie!==se)&&(ee=te,se=ie,f(4,h(te,ie)));let xe=(c[4]*(1-fe)+c[5]*fe)*(1-X)+(c[6]*(1-fe)+c[7]*fe)*X,Ee=A*(.45+1*_e+.35*(xe-.5))*B,Se=(xe-.5)*.45,Te=Math.cos(Se),be=Math.sin(Se),De=Ee*(H*Te-C*be),Xe=Ee*(H*be+C*Te),$e=Math.sqrt(De*De+Xe*Xe),Qe=z[$],Zt=J>0?N-2:N,_t=J<y-1?N+2:N,Gt=ne>0?N-2*y:N,Jt=ne<b-1?N+2*y:N,qn=S[Zt]+S[_t]+S[Gt]+S[Jt]-4*S[N],wn=S[Zt+1]+S[_t+1]+S[Gt+1]+S[Jt+1]-4*S[N+1],Pt=V+Q*$e*De-Qe*Qe*S[N]-2*D*Qe*k[N]+O*qn,ya=U+Q*$e*Xe-Qe*Qe*S[N+1]-2*D*Qe*k[N+1]+O*wn;k[N]+=Pt*x,k[N+1]+=ya*x,S[N]+=k[N]*x,S[N+1]+=k[N+1]*x;let Ho=Math.sqrt(S[N]*S[N]+S[N+1]*S[N+1]);Ho>F&&(S[N]*=F/Ho,S[N+1]*=F/Ho),p[$*4]=l(S[N]),p[$*4+1]=l(S[N+1]),p[$*4+2]=l($e)}}this.tex.needsUpdate=!0}},g=Ph({url:n?null:t,dir:v.dir.toArray(),top:s,state:()=>[v.U,v.adv]});return{WIND:a,Wind:v,Grass:_,Cloth:g}}function Ch({onReport:e,onEnd:t}){let n=document.getElementById("loading"),o=n&&n.querySelector(".fill"),a=n&&n.querySelector(".pct"),s=-1,r=0,i=0,d=0,h="loading",m=l=>{if(!Number.isFinite(l))return;r=Math.max(r,Math.min(1,l));let u=r===1?100:Math.min(99,Math.round(r*100));u!==s&&(s=u,n?.report?.(u),o&&(o.style.transform="scaleX("+u/100+")"),a&&(a.textContent=u+"%"),n&&n.setAttribute("aria-valuenow",String(u)))},c=l=>{Number.isFinite(l)&&(i=Math.max(i,l),m(i))},f=l=>{clearInterval(d),d=setInterval(()=>{if(r>=l-5e-4){clearInterval(d);return}m(Math.max(i,r+(l-r)*.08))},120)};return m(.02),e(l=>{if(l.type==="progress"&&l.total)c(.02+.43*Math.min(1,l.loaded/l.total));else if(l.type==="stage"){let u={decoding:[.45,.6],building:[.6,.76],expanding:[.78,.803],warming:[.76,.99]}[l.stage];u&&typeof l.frac=="number"?(clearInterval(d),c(u[0]+(u[1]-u[0])*Math.min(1,l.frac))):u&&(c(u[0]),f(l.stage==="warming"?.855:u[1]))}else l.type==="ready"&&(clearInterval(d),c(1))}),addEventListener("message",l=>{l.origin!==location.origin||l.source!==window.parent||!l.data||h==="done"||l.data.isola==="progress"&&typeof l.data.f=="number"&&c(Math.min(.99,l.data.f))}),{ready(){h!=="done"&&(h="done",clearInterval(d),t())},get state(){return h}}}var Fh=e=>(e=Math.min(1,Math.max(0,e)),e*e*(3-2*e)),qc=e=>Math.atan2(Math.sin(e),Math.cos(e)),j5=1.9;function Ih({camera:e,canvas:t,FLY:n,moving:o,groundY:a,trunk:s,onChange:r,enabled:i,lens:d=()=>{}}){let h={up:1.2,ahead:.1,lean:.46,dip:.2,nod:.09,wide:{fov:48,pitch:.052},tall:{fov:64,pitch:.067},open:40.2,near:.12,down:-1.15,high:.75},m=(Z=innerWidth/innerHeight)=>{let J=Fh((Z-.5)/1.1),$=h.tall,N=h.wide,Y=$.fov+(N.fov-$.fov)*J,ce=2*Math.atan(Math.tan(h.open*Math.PI/180)/Z)*180/Math.PI;return{fov:Math.min(Y,Math.max(32,ce)),pitch:$.pitch+(N.pitch-$.pitch)*J}},c=0,f=null,l=()=>f?f.lens(innerWidth/innerHeight):m(),u=Z=>{Z===c&&!Z||(c=Z,d(Z,l().fov,h.near))},w=null,v=[],_="free",g=null,x=new lf,y=new ze;function b(Z){Z.updateWorldMatrix(!0,!1);let J=Z.geometry;J.boundingBox||J.computeBoundingBox();let $=J.boundingBox.clone(),N=J.attributes.position,Y=-1/0,ce=new K,me=($.max.x-$.min.x)*.2,fe=($.min.z+$.max.z)/2;if(N&&N.array)for(let _e=0;_e<N.count;_e++)ce.fromBufferAttribute(N,_e),Math.abs(ce.x)<me&&ce.z>fe&&ce.y>Y&&(Y=ce.y);Number.isFinite(Y)||(Y=$.min.y+($.max.y-$.min.y)*.4);let X=Z.matrixWorld.clone(),te=new K(0,Y,fe+($.max.z-fe)*.15).applyMatrix4(X),ie=new K().setFromMatrixColumn(X,2);ie.y=0,ie.normalize(),w={mat:X,inv:X.clone().invert(),bb:$,seat:te,fwd:ie}}function S(Z,J=0){Z.updateWorldMatrix(!0,!1);let $=Z.geometry;$.boundingBox||$.computeBoundingBox();let N=$.boundingBox.clone();J&&N.expandByScalar(-J),v.push({inv:Z.matrixWorld.clone().invert(),bb:N})}let k=new K,z=new K,p=new Ye,E=new U0,M=new K;function T(Z,J,$,N,Y){if(k.copy($.origin).applyMatrix4(Z),z.copy($.direction).transformDirection(Z),p.copy(J),N){let ce=new K().setFromMatrixColumn(Y,0).length(),me=new K().setFromMatrixColumn(Y,1).length(),fe=new K().setFromMatrixColumn(Y,2).length();p.min.x-=N/ce,p.max.x+=N/ce,p.min.y-=N/me,p.max.y+=N/me,p.min.z-=N/fe,p.max.z+=N/fe}return E.set(k,z),E.intersectBox(p,M)?M.applyMatrix4(Z.clone().invert()).distanceTo($.origin):1/0}function R(Z,J,$){if(!w||!i())return!1;let N=t.getBoundingClientRect();y.set((Z-N.left)/N.width*2-1,-((J-N.top)/N.height)*2+1),e.updateMatrixWorld(),x.setFromCamera(y,e);let Y=x.ray,ce=w.seat.distanceTo(Y.origin),me=N.height/2/Math.tan(e.fov*Math.PI/360),fe=Math.max(.05,($?14:4)*ce/me),X=T(w.inv,w.bb,Y,fe,w.mat);if(!Number.isFinite(X))return!1;for(let te of v)if(T(te.inv,te.bb,Y,0,null)<X-.3)return!1;if(s()){let te=s(),ie=Y.origin.x-te.x,_e=Y.origin.z-te.z,xe=Y.direction.x,Ee=Y.direction.z,Se=xe*xe+Ee*Ee,Te=2*(ie*xe+_e*Ee),be=ie*ie+_e*_e-.6*.6,De=Te*Te-4*Se*be;if(Se>1e-9&&De>0){let Xe=(-Te-Math.sqrt(De))/(2*Se);if(Xe>0&&Xe<X-.3&&Y.origin.y+Y.direction.y*Xe<te.top)return!1}}return!0}let D=(Z,J,$,N=new K)=>N.set(w.seat.x+w.fwd.x*$-w.fwd.z*Z,w.seat.y+J,w.seat.z+w.fwd.z*$+w.fwd.x*Z),L=()=>Math.atan2(-w.fwd.x,-w.fwd.z);function F(Z,J,$=new K){D(0,h.up+Math.sin(J)*h.nod,h.ahead,$);let N=h.lean+h.dip*Fh((-J-.15)/.75);return $.x+=Math.sin(Z)*N,$.z+=Math.cos(Z)*N,$}let O=()=>{let Z=L(),{pitch:J}=m();return{pos:F(Z,J),yaw:Z,pitch:J}};function H(){let Z=new K;w.mat.decompose(new K,new xt,Z);let J=w.seat.clone().applyMatrix4(w.inv),$=D(0,0,(w.bb.max.z-J.z)*Z.z+j5+.35),N=s();if(N){let Y=$.x-N.x,ce=$.z-N.z,me=Math.hypot(Y,ce);if(me<N.r+.2){let fe=(N.r+.2)/Math.max(me,.001);$.x=N.x+Y*fe,$.z=N.z+ce*fe}}return $.y=Math.max(1.2,a($.x,$.z)+1.8),{pos:$,yaw:n.yaw,pitch:Math.max(-.1,Math.min(.2,n.pitch))}}let C=Z=>(Z=Math.pow(Z,.85),Z*Z*Z*(Z*(6*Z-15)+10));function q(Z){let J=0;for(let fe=1;fe<Z.length;fe++)J+=Math.hypot(Z[fe].x-Z[fe-1].x,Z[fe].z-Z[fe-1].z);let $=Math.min(600,Math.max(8,Math.ceil(J/.08))),N=J/$,Y=[Z[0]],ce=1,me=0;for(let fe=1;fe<$;fe++){let X=Z[ce-1],te=Z[ce],ie=Math.hypot(te.x-X.x,te.z-X.z);for(;fe*N-me>ie&&ce<Z.length-1;)me+=ie,ce++,X=te,te=Z[ce],ie=Math.hypot(te.x-X.x,te.z-X.z);let _e=(fe*N-me)/(ie||1);Y.push({x:X.x+(te.x-X.x)*_e,z:X.z+(te.z-X.z)*_e})}if(Y.push(Z.at(-1)),Z.length>2)for(let fe=Math.ceil(2*(.4/N)**2)+6;fe--;){let X=Y[0];for(let te=1;te<$;te++){let ie=Y[te];Y[te]={x:ie.x*.5+(X.x+Y[te+1].x)*.25,z:ie.z*.5+(X.z+Y[te+1].z)*.25},X=ie}}return{p:Y,L:J}}let A=.8,B=new K;function G(Z,J,$,N,Y=qc(J.yaw-n.yaw)){let ce=(N==="seated"?n.vel:B).clone().setY(0).clampLength(0,3);B.set(0,0,0),g={lens:c,T:$,from:{y:e.position.y,yaw:n.yaw,pitch:n.pitch},turn:Y,end:J,way:$?q([{x:e.position.x,z:e.position.z},...Z,{x:J.pos.x,z:J.pos.z}]):null,coast:ce,t:0,next:N}}function P(Z){let J=Z.x-w.seat.x,$=Z.z-w.seat.z,N=w.fwd,Y=-J*N.z+$*N.x,ce=J*N.x+$*N.z,me=s(),fe=Y<0?-1:1,X=[];if(ce<.9&&!(Math.abs(Y)<1.2&&ce>.2)){if(me){let te=D(fe*2.1,0,-.3),ie=te.x-Z.x,_e=te.z-Z.z,xe=Math.min(1,Math.max(0,((me.x-Z.x)*ie+(me.z-Z.z)*_e)/(ie*ie+_e*_e||1)));Math.hypot(Z.x+ie*xe-me.x,Z.z+_e*xe-me.z)<1.1&&(fe=-fe)}(Math.abs(Y)<1.6||ce<-.6)&&X.push(D(fe*2.15,0,-.3)),X.push(D(fe*1.35,0,.95))}else ce>1.1&&X.push(D(Math.max(-.5,Math.min(.5,Y)),0,.9));return{list:X,way:fe}}function V(){let{list:Z,way:J}=P(e.position),$=O(),N=qc($.yaw-n.yaw);Math.abs(N)>2.6&&N*J>0&&(N-=J*2*Math.PI);let Y=0,ce=e.position;for(let me of[...Z,$.pos])Y+=Math.hypot(me.x-ce.x,me.z-ce.z),ce=me;G(Z,$,Math.min(7.2,Math.max(2.9,1.6+.85*Math.pow(Y,.62),2.2+.75*Math.abs(N))),"seated",N)}function U(Z,J=null){if(!(!(w||J)||_==="in"||_==="seated")){if(f=J,_="in",r(!0),f){let $=f.pose(innerWidth/innerHeight),N=qc($.yaw-n.yaw);G([],$,Z?0:f.lasts(e.position.distanceTo($.pos),Math.abs(N)),"seated",N),Z&&ae(0);return}Z?(G([],O(),0,"seated"),ae(0)):V()}}function Q(){if(_!=="seated"&&_!=="in")return;if(f){G([],f.out(n),f.up,"free"),_="out",r(!1);return}let Z=_==="seated"||e.position.distanceTo(w.seat)<1.6,J=H(),$=Z?[]:P(e.position).list;G($,J,Z?1.7:2.2,"free"),_="out",r(!1)}function ae(Z){if(_!=="free"){if((_==="seated"||_==="in")&&o()&&Q(),n.vel.set(0,0,0),g){let J=g;J.t=Math.min(J.T,J.t+Z);let $=J.T>0?J.t/J.T:1,N=C($),{from:Y,end:ce}=J;if($<1){let{p:me}=J.way,fe=J.t<A?J.t*(1-J.t/A)**3:0,X=N*(me.length-1),te=Math.min(me.length-2,Math.floor(X)),ie=X-te;B.copy(e.position),e.position.set(me[te].x+(me[te+1].x-me[te].x)*ie+J.coast.x*fe,Y.y+(ce.pos.y-Y.y)*N,me[te].z+(me[te+1].z-me[te].z)*ie+J.coast.z*fe),Z>0&&B.subVectors(e.position,B).divideScalar(Z),n.yaw=Y.yaw+J.turn*N,n.pitch=Y.pitch+(ce.pitch-Y.pitch)*N}else e.position.copy(ce.pos),n.yaw=Y.yaw+J.turn,n.pitch=ce.pitch,B.set(0,0,0);n.lookX=n.lookY=0,u(J.lens+((J.next==="seated"?1:0)-J.lens)*N),e.rotation.set(n.pitch,n.yaw,0,"YXZ"),J.t>=J.T&&(_=J.next,g=null,f&&(_==="free"?f=null:f.settle()));return}_==="seated"&&(u(1),f?f.keep(n,Z,e.position):(n.pitch=Math.max(h.down,Math.min(h.high,n.pitch)),F(n.yaw,n.pitch,e.position)),e.rotation.set(n.pitch,n.yaw,0,"YXZ"))}}let oe=null,ee=null,se=0,ne=0,re=!1;t.addEventListener("pointerdown",Z=>{Z.isPrimary&&Z.button===0&&(ee={id:Z.pointerId,x:Z.clientX,y:Z.clientY,t:performance.now()})}),addEventListener("pointerup",Z=>{let J=ee;if(ee=null,!J||Z.pointerId!==J.id)return;let $=Z.pointerType!=="mouse",N=$?12:6;Math.hypot(Z.clientX-J.x,Z.clientY-J.y)>N||performance.now()-J.t>600||(_==="free"&&R(Z.clientX,Z.clientY,$)?U(!1):_==="free"&&oe&&(y.set(Z.clientX/innerWidth*2-1,1-Z.clientY/innerHeight*2),e.updateMatrixWorld(),x.setFromCamera(y,e),oe.hit(x.ray)&&U(!1,oe)))}),t.addEventListener("pointermove",Z=>{if(Z.pointerType!=="mouse"||Z.buttons){re&&ve(!1);return}let J=Z.clientX,$=Z.clientY,N=()=>{se=performance.now(),ve(_==="free"&&R(J,$,!1))};clearTimeout(ne),performance.now()-se>60?N():ne=setTimeout(N,60)}),t.addEventListener("pointerleave",()=>ve(!1));function ve(Z){Z!==re&&(re=Z,document.body.classList.toggle("over-bench",Z))}return{addBench:b,addOccluder:S,get offer(){return oe},set offer(Z){oe=Z},tick:ae,sit:U,stand:Q,pose:O,headAt:F,holds:()=>_!=="free",release(){_!=="free"&&(_="free",g=null,u(0),r(!1),f=null)},refit(){c&&d(c,l().fov,h.near)},lens:m,get state(){return _},get place(){return f},ready:()=>!!w&&i(),far:Z=>w?Math.hypot(Z.x-w.seat.x,Z.z-w.seat.z):1/0,get info(){return w&&{seat:w.seat.toArray(),fwd:w.fwd.toArray(),ground:a(w.seat.x,w.seat.z)}},LOOK:h}}function qh(e,t){let n=e.matrixWorld.clone().invert(),o=new Le,a=qs(n),s=new Lt,r=new Ye,i=new K,d=new K,h=[],m=new WeakMap;function c(v){if(!v.isPerspectiveCamera||v.isArrayCamera||!e.visible)return 0;v.updateWorldMatrix(!0,!1),o.multiplyMatrices(n,v.matrixWorld),i.setFromMatrixPosition(o);let _=i.z>t.z[1]?1:i.z<t.z[0]?-1:0;if(!_||i.y<.2||i.y>3.2)return 0;let g=t.z[_>0?1:0];if(Math.abs(i.z-g)>5)return 0;o.multiply(v.projectionMatrixInverse);for(let x=0;x<4;x++)if(d.set(x&1?1:-1,x&2?1:-1,-1).applyMatrix4(o),(d.z-g)*_<.1||(d.sub(i),d.z*_>=0)||(d.multiplyScalar((g-.4*_-i.z)/d.z).add(i),!(d.x>t.x[0]+.6&&d.x<t.x[1]-.6&&d.y>-.35&&d.y<3.3)))return 0;return _}function f(v){v?.visible&&(v.visible=!1,h.push(v))}function l(v,_){if(!v.visible||v.castShadow||!v.geometry.boundingBox)return;let g=m.get(v);g||(v.updateWorldMatrix(!0,!1),g=v.geometry.boundingBox.clone().applyMatrix4(o.multiplyMatrices(n,v.matrixWorld)),m.set(v,g)),(_>0?g.max.z<t.z[1]-1.5:g.min.z>t.z[0]+1.5)&&f(v)}function u(v,_,g,x){let y=c(v);if(y){if(f(_),x){o.multiplyMatrices(v.projectionMatrix,v.matrixWorldInverse).multiply(e.matrixWorld),s.setFromProjectionMatrix(o);let b=t.z[y>0?1:0],S=(k,z)=>{!k.visible||!k.geometry.boundingBox||(r.copy(a.local(k,z)),y>0?r.min.z=Math.max(r.min.z,b-.45):r.max.z=Math.min(r.max.z,b+.45),(r.isEmpty()||!s.intersectsBox(r))&&a.omit(k))};for(let{mesh:k,drift:z}of x)S(k,z);for(let k of g)S(k.mesh,1.05);return}for(let b of g)l(b.mesh,y)}}function w(){for(a.end();h.length;)h.pop().visible=!0}return{covered:c,begin:u,end:w}}var Gh=[.003,.006],Gc=6e3;function Uh({camera:e,size:t=512,share:n=.05,knobs:o={}}){let a=[],s=[],r=new K,i=new K;function d(c,f=0){c.geometry.boundingSphere||c.geometry.computeBoundingSphere(),a.some(l=>l.o===c)||a.push({o:c,least:f})}function h(){if(o.lakeLevels===!1)return;let c=.5*t*Math.abs(e.projectionMatrix.elements[5])/n;for(let{o:f,least:l}of a){let u=f.geometry,w=u.index,v=u.boundingSphere;f.getWorldScale(i);let _=r.copy(v.center).applyMatrix4(f.matrixWorld).distanceTo(e.position)-v.radius*Math.max(i.x,i.y,i.z),g=w;for(let{error:x,index:y}of f.userData.lod?.fine||[])y.count<g.count&&(x<=l||_>x*c)&&(g=y);g!==w&&(s.push(f,w),u.setIndex(g))}}function m(){for(;s.length;){let c=s.pop();s.pop().geometry.setIndex(c)}}return{add:d,mirror:h,main:m,list:a}}var Uc=5e4,Vh=e=>e.isInterleavedBufferAttribute?e.data:e,Vc=e=>{let t=e.getWorldScale(new K);return Math.max(t.x,t.y,t.z)||1};function $h(e,t){let n=new Set;for(let a of t){for(let s of Object.values(a.geometry.attributes))n.add(Vh(s));a.geometry.index&&n.add(a.geometry.index)}let o=[];return e.traverse(a=>{a.isMesh&&a.geometry&&Object.values(a.geometry.attributes).some(s=>n.has(Vh(s)))&&o.push(a)}),o}function jh(e,t,{workerUrl:n,ratio:o=.2,error:a=.03,far:s=null,farOnly:r=[],keep:i=new Set}){return new Promise((d,h)=>{let m;try{m=new Worker(n,{type:"module"})}catch(v){h(v);return}let c=[],f=performance.now(),l=0,u=(v,_,g,x)=>{let y=v.geometry,b=y.index,S=y.attributes.position;if(!b||!b.array||!S||y.groups.length)return;let k=S.count,z=new Float32Array(k*3);for(let E=0;E<k;E++)z[E*3]=S.getX(E),z[E*3+1]=S.getY(E),z[E*3+2]=S.getZ(E);let p=new Uint32Array(b.array);c.push({id:l,o:v,level:_,before:p.length/3,n:k}),m.postMessage({id:l++,index:p,positions:z,target:Math.max(3,Math.floor(p.length*g/3)*3),error:x/Vc(v),lock:_==="near"},[p.buffer,z.buffer])};for(let v of e)u(v,"near",v.userData.lightenRatio||o,v.userData.lightenError||a),s&&u(v,"far",s.ratio,s.error);if(s)for(let v of r)u(v,"far",s.ratio,s.error);if(!c.length){m.terminate(),d([]);return}let w=new Map;m.onerror=v=>{m.terminate(),h(v.error||new Error(v.message))},m.onmessage=({data:{id:v,index:_}})=>{if(w.set(v,_),w.size<c.length)return;m.terminate();for(let y of t)y.geometry.dispose();let g=new Map;for(let y of c){let b=w.get(y.id),S=new we(y.n<=65536?new Uint16Array(b):b,1),k=y.o.userData.lod||(y.o.userData.lod={near:y.o.geometry.index,far:null,on:"near"});y.level==="near"?(y.o.geometry.setIndex(S),k.near=S):k.far=S;let z=g.get(y.o)||g.set(y.o,[y.o.name,y.before,y.before,y.before]).get(y.o);z[y.level==="near"?2:3]=b.length/3}for(let y of t)i.has(y.geometry)||Ha(y,new Set);let x=[...g.values()];x.forEach(y=>y.push(Math.round(performance.now()-f))),d(x)}})}function Oi(e){return e.filter(t=>t.geometry.index&&t.geometry.index.array&&t.geometry.attributes.position&&!t.geometry.groups.length).map(t=>{let n=t.geometry.attributes.position,o=n.count,a=new Float32Array(o*3);for(let s=0;s<o;s++)a[s*3]=n.getX(s),a[s*3+1]=n.getY(s),a[s*3+2]=n.getZ(s);return{o:t,positions:a,index:new Uint32Array(t.geometry.index.array),n:o,scale:Vc(t)}})}function Kh(e,{workerUrl:t,ratio:n=.04,error:o=.4,fine:a=null,later:s=r=>r()}){return new Promise((r,i)=>{let d;try{d=new Worker(t,{type:"module"})}catch(l){i(l);return}let h=performance.now(),m=new Map,c=[];for(let l of e)if(l.before=l.index.length/3,n&&c.push({j:l,ratio:n,error:o}),a)for(let u of a.errors)c.push({j:l,ratio:0,error:u,fine:!0});let f=c.length;if(!f){d.terminate(),r([]);return}d.onerror=l=>{d.terminate(),i(l.error||new Error(l.message))},d.onmessage=({data:{id:l,index:u}})=>{let{j:w,error:v,fine:_}=c[l],g=new we(w.n<=65536?new Uint16Array(u):u,1),x=m.get(w)||m.set(w,[w.o.name,w.before,0]).get(w),y=w.o.userData.lod||(w.o.userData.lod={near:w.o.geometry.index,far:null,on:"near"});if(_?((x.fine||={})[v]=u.length/3,u.length<y.near.count/2&&((y.fine||=[]).push({error:v,index:g}),y.fine.sort((b,S)=>b.error-S.error))):(y.far=g,x[2]=u.length/3),--f===0){if(d.terminate(),a)for(let{o:S}of e){let{near:k,fine:z}=S.userData.lod;z&&s(()=>Kc(S,a.moving.includes(S)?z.at(-1).index:k))}let b=[...m.values()];b.forEach(S=>S.push(Math.round(performance.now()-h))),r(b)}},c.forEach(({j:l,ratio:u,error:w},v)=>{let _=c[v+1]?.j!==l,g=_?l.index:l.index.slice(),x=_?l.positions:l.positions.slice();d.postMessage({id:v,index:g,positions:x,target:Math.max(3,Math.floor(l.before*u)*3),error:w/l.scale,lock:!1},[g.buffer,x.buffer]),_&&(l.index=l.positions=null)})})}var K5=e=>{let t=e.getWorldScale(new K),n=Math.max(t.x,t.y,t.z);return n/Math.min(t.x,t.y,t.z)<1.01?null:t.toArray().map(o=>o/n)};function $c(e){return e.filter(t=>(t.userData.lod?.near||t.geometry.index)?.array&&t.geometry.attributes.position&&!t.geometry.groups.length).map(t=>{let n=t.geometry,o=n.attributes.position.count,a=s=>{let r=new Float32Array(o*s.itemSize);for(let i=0,d=0;i<o;i++)for(let h=0;h<s.itemSize;h++)r[d++]=s.getComponent(i,h);return r};return{o:t,n:o,index:new Uint32Array((t.userData.lod?.near||n.index).array),positions:a(n.attributes.position),scale:Vc(t),stretch:K5(t),attributes:Object.keys(n.attributes).filter(s=>s!=="position"&&!/^(_tree_id|_height|_phase|aDye|aCloth)$/.test(s)).map(s=>({name:s,size:n.attributes[s].itemSize,array:a(n.attributes[s])}))}})}function Zr(e,t=3e3,n=()=>!1){let o=new Map,a=[];e.traverse(r=>{r.isMesh&&o.set(r.geometry,(o.get(r.geometry)||0)+1)});let s=r=>{for(;r;r=r.parent)if(r.userData.graded)return!0;return!1};return e.traverse(r=>{let i=r.geometry;!r.isMesh||!r.frustumCulled||/grass/.test(r.name)||r.isSkinnedMesh||r.isInstancedMesh||r.isBatchedMesh||i.isInstancedBufferGeometry||Array.isArray(r.material)||!i.index||(r.userData.lod?.near||i.index).count<t*3||i.groups.length||i.morphAttributes.position||i.drawRange.start||i.drawRange.count!==1/0||r.onBeforeRender!==Ma.prototype.onBeforeRender||o.get(i)>1||i.userData.dynamic||r.userData.dynamic||r.userData.lod?.fine||Object.values(i.attributes).some(d=>d.isInstancedBufferAttribute||d.usage===hs)||s(r)||n(r)||a.push(r)}),a}function jc(e,{workerUrl:t,errors:n=[.003,.006,.01,.02],each:o=()=>{}}){return new Promise((a,s)=>{if(!e.length){a([]);return}let r;try{r=new Worker(t,{type:"module"})}catch(c){s(c);return}let i=[],d=performance.now(),h=0,m=()=>{let{o:c,index:f,positions:l,attributes:u,scale:w,stretch:v}=e[h];r.postMessage({mesh:{index:f,positions:l,attributes:u,scale:w,stretch:v,errors:n,keep:c.userData.keepThin??.5}})};r.onerror=c=>{r.terminate(),s(c.error||new Error(c.message))},r.onmessage=({data:c})=>{let f=e[h],l=f.o.userData.lod||={near:f.o.geometry.index,far:null,on:"near"},u=l.near.count,w=[f.o.name,f.index.length/3,u/3];c.forEach((v,_)=>{v.length>u/1.5||(u=v.length,w.push(u/3),(l.fine||=[]).push({error:n[_],index:new we(f.n<=65536?new Uint16Array(v):v,1)}))}),i.push(w),o(f),f.index=f.positions=f.attributes=null,++h<e.length?m():(r.terminate(),i.ms=Math.round(performance.now()-d),a(i))},m()})}function Kc(e,t){let n=null;e.userData.castIndex=t,e.onBeforeShadow=()=>{n=e.geometry.index,e.geometry.setIndex(t)},e.onAfterShadow=()=>{n&&e.geometry.setIndex(n),n=null}}function Xh(e=!1){let t=[],n=new Float64Array(16);return{add:o=>{t.push(o)},get waiting(){return t.length},look({matrixWorld:{elements:o}}){let a=0;for(let s=0;s<16;s++)a=Math.max(a,Math.abs(o[s]-n[s])),n[s]=o[s];if(e||a>.002)for(;t.length;)t.shift()()}}}function Pn({at:e=80,back:t=65}){let n=[],o=new K,a=new K;function s(f){f.geometry.boundingSphere||f.geometry.computeBoundingSphere(),n.push(f)}let r=!1;function i(f){r=!1;for(let l of n){let u=l.userData.lod;if(!u||!u.far)continue;o.copy(l.geometry.boundingSphere.center).applyMatrix4(l.matrixWorld),l.getWorldScale(a);let w=o.distanceTo(f.position)-l.geometry.boundingSphere.radius*Math.max(a.x,a.y,a.z);u.on==="near"&&w>(u.at??e)?(l.geometry.setIndex(u.far),u.on="far",r=!0):u.on==="far"&&w<(u.back??t)&&(l.geometry.setIndex(u.near),u.on="near",r=!0)}}function d(f){return i(f),r}function h(){for(let f of n){let l=f.userData.lod;l&&l.far&&l.on==="near"&&f.geometry.setIndex(l.far)}}function m(){for(let f of n){let l=f.userData.lod;if(l&&l.far&&l.on==="near"){let u=l.drawn||l.near;f.geometry.index!==u&&f.geometry.setIndex(u)}}}function c(f,l,u=1/3){for(let w of n){let v=w.userData.lod;if(!v.fine)continue;o.copy(w.geometry.boundingSphere.center).applyMatrix4(w.matrixWorld),w.getWorldScale(a);let _=o.distanceTo(f.position)-w.geometry.boundingSphere.radius*Math.max(a.x,a.y,a.z),g=v.on==="far"?v.far:v.near;for(let{error:x,index:y,from:b=0}of v.fine)y.count<g.count&&_>(v.drawn===y?.9:1)*Math.max(b,x*l/u)&&(g=y);v.drawn=g,w.geometry.index!==g&&w.geometry.setIndex(g)}}return{add:s,update:d,meshes:n,mirror:h,main:m,eye:c}}var yn=typeof WebAssembly=="object"&&vl.supported,Lo=yn?vl:(await import("./meshopt_decoder_reference.module-4HGMMLP2.js")).MeshoptDecoder;yn||console.warn("WebAssembly is unavailable here: the world decodes in plain JS (slower)");var mo="v968",h0="9f83aca2",u2,X5=new Promise(e=>{u2=e}),We=new URLSearchParams(location.search).has("dev");We&&document.body.classList.add("dev");var m2=Promise.resolve(xd).then(Eu),ke=new URLSearchParams(location.search),ro=matchMedia("(hover: none) and (pointer: coarse)").matches,Pe={lodOff:!1,lodRangeOff:!1,mirrorKeep:void 0,kuwLoop:!1,shadow:0,noMirror:!1,mirrorEveryFrame:!1,shadowEveryFrame:void 0,shadowHold:!1,mirrorHold:void 0,mirrorHoldMode:"direction",shadowCache:!0};window.KNOBS=Pe;Pe.slim=bl;var pa=ke.has("capture")?null:Md(),v0=mi&&!pa;pa&&bd();var{WORLD_URL:d2,GLB_URL:p2,GLB_ABS:t0,GLB_BYTES:Yh,halfMeadow:Y5,MEADOW_URL:Q5,MEADOW_ABS:Z5,MEADOW_SOURCE:rl,MEADOW_REST_URL:J5,MEADOW_REST_ABS:h2}=g1(ke,We,ro&&yn);window.WORLD_URL=d2;var xa=Ch({onReport:yd,onEnd:()=>{Ro.readyAt||(Ro.readyAt=performance.now()),setTimeout(()=>document.body.classList.add("ready"),mi?1800:300)}}),x0,v2=new Promise(e=>{x0=e}),x2=async e=>{let t=v0?await Sd(t0,mo,Yh):null;return dt(()=>Os({url:p2,abs:t0,blob:t,size:Yh,asked:e,cache:!d2&&!We&&!t?"background":!1},(n,o)=>{wt({type:"progress",loaded:n,total:o}),o-n<25e4&&x0()}),"the island",zs)},g2=e=>(console.error("island_world.glb failed to load",e),pn("The island could not load."),null),eg=performance.now(),y2=null,Qh=v0?null:new Promise(e=>{y2=e}),g0=v0?null:x2(y2).catch(g2),w2=Of(mo),tg=ro&&!(We&&ke.has("phonesky"))?Ff(!0,h0):null;Qh&&await Promise.race([Qh,new Promise(e=>setTimeout(e,100))]);var ge=(()=>{try{return new Q0({powerPreference:ro?"high-performance":"default",antialias:ke.has("aa"),preserveDrawingBuffer:ke.has("capture")})}catch(e){throw pn("This browser could not start WebGL 2 for the island."),e}})();ge.debug.checkShaderErrors=We;g0||=x2().catch(g2);var o0=()=>dt(xl(()=>import("./ktx2-loader-BCE3HQLV.js"),"the texture reader"),"the texture reader",zs),b2=/island_world_phone/.test(p2),Qi=zu(ge),S2=async(e,t)=>Qi?new $s:Object.assign(new(await e).KTX2Loader().setWorkerLimit(ml).setTranscoderPath(new URL("./basis/",location.href).href).detectSupport(ge),{early:t}),y0=b2&&!Qi?o0():null,og=y0&&Cf();for(let e of[y0,window.GRIDS_FETCH])e?.catch(()=>{});ro&&Nc(ge,4);kf(ge,{size:ro?512:1024});Rf(ge,ro?512:1024);Lf(ge);oh(ge,()=>xa.state!=="done"?!1:(l0.last&&!(pa&&performance.now()-Me.ready<6e4)&&Ed({...l0.last,hour:ho?.turn??0,bench:Ge.state!=="free"&&!Ge.place}),!0));ge.shadowMap.enabled=!0;ge.shadowMap.type=R0;var ng=e=>dt(()=>import("./detect-gpu-N7LOP73L.js"),"the table of GPUs").then(t=>t.getGPUTier(e)),xn=!ro&&!ke.get("tier")&&!ke.has("capture")?await Ra(ng({glContext:ge.getContext(),benchmarksURL:"./gpu-benchmarks"}).catch(()=>null),"the table of GPUs",4e3):null,w0=!!(xn&&xn.type==="BENCHMARK"&&xn.tier<=1),ag=w0||!yn;yn||console.info("no WebAssembly (the JavaScript optimizer is blocked here): the light tier");xn&&console.info(`gpu: ${xn.gpu||"?"} rank ${xn.tier} (${xn.type})${xn.fps?" (~"+xn.fps+" fps in the table)":""}${w0?" - the light tier":""}`);var _2=!1,Do=wh({renderer:ge,q:ke,touchFirst:ro,dev:We,knobs:Pe,mirrorTarget:()=>po&&po.userData.mirror,onDprChange:()=>{_2&&St.resize()},light:ag,hooks:{samples:e=>{let t=St.samples;return St.setSamples(e),t},kuwHalf:e=>{let t=St.kuwaharaHalf;return St.setKuwaharaHalf(e),t},bladeNear:e=>{let t=is.value;return is.value=e,Fs({near:e,far:cl.value,from:va.value.x,to:va.value.y,feet:fl.value}),t}}}),he=Do.memory,Ro=Do.TIER;he&&Nc(ge,4);window.TIER=Ro;window.applyDpr=Do.applyDpr;Object.assign(ge.domElement.style,{display:"block",width:"100%",height:"100%",objectFit:"cover"});ge.setDrawingBufferSize(innerWidth,innerHeight,Do.fitDpr(Do.dpr));addEventListener("resize",Do.requestResize);ge.toneMapping=P0;ge.outputColorSpace=xo;document.getElementById("app").appendChild(ge.domElement);var ye=new yo;ke.has("noorder")||H1(He,ge,ye);var n0=null,At=Pp(),E2=e=>{let t=window.HOUSE_WALK;return t?.ajar?t.windows?.glass(e)||null:ma?.from(e.position)?ma:null},rg=np(ye,en,Pe,E2,()=>f0,At,e=>Pe.storeys!==!1&&window.HOUSE_WALK?.ajar&&window.HOUSE_WALK.storeys?.from(e)||null,e=>n0?.from(e.position)?n0:null);ye.background=new $t("#8b95ab");ye.fog=new Z0("#98a0b2",900,3400);var a0={value:null},ls={value:new K(.84,.242,.485).normalize()},b0={value:1},Zh=window.GRIDS_FETCH,In=await dt(xl(async()=>{let e=Zh||fetch("./world-grids.bin?v="+mo);Zh=null;let t=await e;if(!t.ok)throw new Error("world-grids.bin "+t.status);return _u(await t.arrayBuffer())},"the ground"),"the ground",zs).catch(e=>{throw pn("The island could not load."),e});n0=Zp(In.island);var sg=jp(In.island),ur={...In.profile,originalGround:In.ground},Ze=i1?l1(In.island,.02,{trunk:Zo}):null,M2=ur.offsets[le.nodes.house],Oe={state:"idle",pending:!1,door:null,load:()=>{}},kt={value:1};for(let e of Object.values(ui.views))for(let t of["eye","target"])e[t][1]+=M2;var ha=[],sl={value:Pf(new nf,"./interior-warm.webp?v="+h0,"the room's paint")};he&&(sl.value.userData.halved=!0);ha.push(sl.value);sl.value.colorSpace=xo;var ga=ke.has("capture")||matchMedia("(prefers-reduced-motion: reduce)").matches,ig=!he&&(!ga||We||ke.has("capture")),qt=If({scene:ye,build:h0,plate:tg,phone:he&&!(We&&ke.get("phonesky")==="0"),visibleSun:ls,visibleSunOn:b0,billow:ig,still:ga,halve:e=>{he?Us(e,1024):We&&ke.get("sky")==="half"&&Us(e,1024)}});ha.push(qt.panoTex);qt.billowTex&&ha.push(qt.billowTex);a0.value=qt.panoTex;window.SKY=qt;var k2=Nh({canvas:ge.domElement}),{camera:de,controls:S0,heroFov:z2,HORIZON:_0,applyHorizon:il,LOOKAT:Zi,setCamMode:T2,restoreHero:E0,restoreDefault:L2}=k2,M0=e=>(...t)=>(Ge.release(),e(...t));window.LOOKAT=M0(Zi);window.restoreHero=M0(E0);window.restoreDefault=M0(L2);var{COLLIDE:uo,groundY:st,registerBox:Jh,registerLine:lg,buildGroundGrid:cg,collideCamera:R2}=gh({camera:de,grid:In.island}),Ji=rh({groundY:st});window.COLLIDE=uo;window.groundY=st;var Ao=yh({camera:de,controls:S0,groundY:st,locked:()=>Oe.pending,canvas:ge.domElement,hud:document.getElementById("hud"),stickEl:document.getElementById("stick"),collideCamera:(e,t)=>{Ge.holds()||R2(e,t)},fov0:z2(innerWidth/innerHeight),touchFirst:ro,onHeroKey:()=>{Ge.release(),E0()}});k2.bindFly(Ao);var{FLY:Nt,MOVE:r0,fly:A2,walk:D2}=Ao;await new Promise(e=>setTimeout(e,0));var zt=Vu({scene:ye,camera:de,groundY:st,still:ga,lightTier:he,wind:()=>vt.gust.value});window.LIFE=zt;await new Promise(e=>setTimeout(e,0));var H2=[],el=null,Xc=(e,...t)=>{el?el[e](...t):H2.push([e,t])},fg=()=>dt(()=>import("./songbird-YIMHJ6F7.js"),"the goldfinch").then(async({createSongbird:e})=>{let t=e({scene:ye,camera:de,groundY:st,obstacles:uo,still:ke.has("capture"),calm:ga&&!ke.has("capture"),sunward:ls,visitor:()=>({seated:Ge.state==="seated"&&!Ge.place||it?.seated,indoors:!!window.HOUSE_WALK?.walking,free:xa.state==="done"}),hour:()=>ho?.dark?1:0});for(let[n,o]of H2)t[n](...o);t.root.visible=t.shade.visible=!1;{let n=[];for(let o of[t.root,t.shade])o.traverse(a=>a.isMesh&&n.push(a));await St.prepare(ye,de,n)}window.SONGBIRD=el=t}).catch(e=>console.warn("the goldfinch did not come",e));window.MOVE=r0;var B2=()=>Ao.KEYS.w||Ao.KEYS.a||Ao.KEYS.s||Ao.KEYS.d||!!(r0.f||r0.r),Ge=Ih({camera:de,canvas:ge.domElement,FLY:Nt,groundY:st,trunk:()=>uo.trunk,moving:B2,enabled:()=>xa.state==="done"&&Nt.on&&!Oe.pending,lens:(e,t,n)=>{_0.hold=1-e;{let o=window.HOUSE_WALK?.within?.08:uo.close?Wc:1.5;de.near=o+(n-o)*Math.min(1,e*2.4)}de.fov=Nt.fov0+(t-Nt.fov0)*e,il()},onChange:e=>{document.body.classList.toggle("seated",e),Ge.place?(Ge.place.dim(e),mg()):ug(e)}});We&&(window.OPENING=xa,window.SEAT=Ge);var ho=null,s0=null;function ug(e){ho?ho.sit(e):e&&k0()}function k0(){return gn?s0||=dt(()=>import("./hours-HMTCQYE5.js"),"the hours").then(({createHours:e})=>{let t=[];return ye.traverse(n=>{n.material?.name?.startsWith(le.prefixes.houseWindow)&&n.geometry.attributes.position.count===4&&t.push(n)}),e({renderer:ge,scene:ye,camera:de,sky:qt,sea:po,sun:Fn,oilSun:ct,shadow:Ne,post:St,seat:Ge,groundY:st,panes:t,home:ye.getObjectByName(le.nodes.house),house:()=>window.HOUSE_WALK,warpAt:oo.has("warp")?n=>G2(n,ns):null,life:zt,phone:he,still:ga})}).then(e=>(ho=e,We&&(window.HOURS=e),e.sit(!Ge.place&&(Ge.state==="in"||Ge.state==="seated")),e)).catch(e=>{s0=null,console.warn("the hours did not load",e)}):null}var tl=null,e2=null;function mg(){let e=Ge.place;gn&&(e2||=dt(()=>import("./loft-sights-DWOKOLWX.js"),"the loft's sights").then(({createLoftSights:t})=>{tl=t({renderer:ge,scene:ye,camera:de,sea:po,post:St,groundY:st,still:ga,pose:e.pose(innerWidth/innerHeight),hour:()=>ho?.turn??0,sails:()=>((ho?.on?ho.U.uDrift.value:0)+qt.shift.value)*2*Math.PI,swell:qt.grown,plate:qt.panoTex,leaper:zt?.leap,phone:he}),We&&(window.LOFTDAY=tl)}).catch(t=>{e2=null,console.warn("the loft's sights did not load",t)}))}var Yc=null,t2=!1,Qc=null,o2=!1;function dg(){let e=window.HOUSE_WALK?.foot>2.6;e&&!o2&&(o2=!0,dt(()=>import("./loft-seat-UGBSPPEE.js"),"the seat in the loft").then(o=>{Qc=o.loftSeat({walk:window.HOUSE_WALK,still:ga,free:()=>xa.state==="done"&&!Oe.pending,taken:()=>!!it?.busy||No().asks}),We&&(window.LOFTSEAT=Qc)}).catch(o=>console.warn("no cushions to sit on",o)));let t=Ge.place||(e?Qc:null),n=(t||Ge).far(de.position);if(!t&&n<16&&!s0&&Ge.ready()&&!ke.has("capture")&&k0(),Yc)return Yc.near(n,t,de.position);t2||!(t||n<16&&Ge.ready())||(t2=!0,dt(()=>import("./bench-prompt-CTMAQKX2.js"),"the words by the bench").then(({createBenchPrompt:o})=>{Yc=o({seat:Ge,touch:ro,taken:()=>!!it?.busy||!!window.HOUSE_WALK?.walking||No().asks||!!document.querySelector(".seat-chip.on")})}).catch(o=>console.warn("no words by the bench",o)))}var i0=!1,l0=kd({camera:de,fly:Nt,free:()=>xa.state==="done"&&Nt.on&&Ge.state==="free"&&!it?.busy&&!Oe.pending&&!window.SCROLL?.busy&&!window.HOUSE_WALK?.guiding&&!window.HOUSE_WALK?.climbing}),ji=null,Ki=null,jo=null,Ci=[],Dt=[zt.insects.mesh,zt.insects.wings],c0,f0=[],ma=null,Fi=null,hn=Pn({at:38,back:32}),ts=Pn({at:54,back:51}),W2=Pn({at:34,back:28}),Xi=Pn(he?{at:45,back:40}:{at:90,back:80}),Vo=he&&yn&&!ke.has("fulldetail")?[]:null,pg=he&&yn&&!ke.has("fulldetail"),da=!he&&yn&&!(We&&ke.get("mirrorlod")==="0")?[]:null,Ii=da?Uh({camera:de,knobs:Pe}):null,n2=[.003,.01],N2=da?Pn({at:1/0,back:-1/0}):null,ll=he&&!ke.has("fullmeadow"),Qt=[],po=null,gn=null,P2=Ks(2.45,ur),{WIND:vt,Wind:rs,Grass:bt,Cloth:Ie}=Oh({islandTop:P2,clothWorkerUrl:new URL("./cloth-worker.js?v="+mo,import.meta.url).href,syncCloth:ke.has("syncCloth"),field:he?[96,48]:[160,80]});Ie.eye=de.position;Ie.start();var{Tree:Ht,TREE_VOLUME:hg,BARK_DECL:vg,BARK_GIRTH:xg}=Hh({wind:()=>rs,collide:uo}),gg=w2.crown,yg=w2.foot,wg={value:new $t(.269,.1863,.1262)},a2=null,$o=null,O2=null,ol=null,ss=Jp(he?{keep:.4,mirrorKeep:.3,scale:1.38,mirrorScale:1.38,far:{keep:.22,from:28,to:44,scale:1.4}}:{keep:1,mirrorKeep:.56,scale:1.1,mirrorScale:1.75}),cl={value:he?.06:.25},va={value:new ze(he?6:5,he?60:38)},is={value:he?.2:1},C2={value:he?2.04:1e3},fl={value:he?.26:0};Fs({near:is.value,far:cl.value,from:va.value.x,to:va.value.y,feet:fl.value});var ul=w1[he?"phone":"desk"],F2={value:new ze(...ul.bare)},I2={value:new et(...ul.kin)},bg={value:new ze(...ul.rise)};wl(ul.bare);he&&(bl.eye=15);We&&(window.NEARGRASS={BARE:F2,KIN:I2,setBare:wl,near:e=>{is.value=e,Fs({near:e,far:cl.value,from:va.value.x,to:va.value.y,feet:fl.value})}});var vn=he?Pn({at:80,back:65}):null,ir=he?Pn({at:1/0,back:-1/0}):null,Jr=null,os=Xh(ke.has("capture"));window.CROWN=$o;We&&(window.CROWNVIEW={get view(){return ol},K:Be});var Cn={level:{value:.02}};Vd(m2,Cn.level);var ns=new Ye,ct=ls,Ne={map:{value:null},near:{value:null},matrix:{value:new Le},size:{value:new ze(2048,2048)},on:{value:0},lite:{value:he&&!ke.has("fulldetail")&&!(We&&ke.get("shlite")==="0")?1:0}},q2={value:0},nl={value:1},z0={value:he?.35:.25},u0={c:{value:new K},h:{value:new K(1,1,1)}},lr=null,To={c:{value:new et(0,0,1,0)},half:{value:new ze(0,0)},hc:{value:new et(0,0,1,0)},hh:{value:new ze(0,0)}};function G2(e,t){let n=[.6436,-.7654],o=[-.7654,-.6436],a=e.x+1.75,s=e.z+4.387,r=a*n[0]+s*n[1],i=a*o[0]+s*o[1],d=t.max.y-t.min.y,h=Math.min(1,Math.max(0,(e.y-t.min.y)/d)),m=(x,y,b)=>{let S=Math.min(1,Math.max(0,(b-x)/(y-x)));return S*S*(3-2*S)},c=r/6.87,f=i/4.63,l=x=>Math.min(1.2,Math.max(-1.2,x)),u=-.16*(1-c*c)*m(.45,1,h)+.045*Math.sin(c*5.1+1.3)*m(.4,.62,h),w=.055*h*(.6+.4*Math.sin(c*2.3+.7))*l(f),v=.04*h*(.6+.4*Math.sin(f*2.9+2.1))*l(c),_=o[0]*w+n[0]*v+.018*Math.sin(e.y*1.7+r*.9)*h,g=o[1]*w+n[1]*v+.018*Math.sin(e.y*1.3+i*1.1)*h;return new K(_,u,g)}var Sg={value:ra.points.slice(0,-1).map((e,t)=>new et(...e,...ra.points[t+1]))},_g=`
  varying vec2 vEntryRest;
  varying float vBladeH;

  uniform mat4 uShMatrix;
  varying vec4 vShCoord;
  ${Or}
  ${ci}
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
  const float ISLAND_TOP = ${P2.toFixed(2)};
  float whash(vec2 p){ return fract(sin(dot(p, vec2(127.1,311.7)))*43758.5453); }
  float wnoise(vec2 p){
    vec2 i = floor(p), f = fract(p);
    f = f*f*(3.0-2.0*f);
    return mix(mix(whash(i), whash(i+vec2(1,0)), f.x),
               mix(whash(i+vec2(0,1)), whash(i+vec2(1,1)), f.x), f.y);
  }

  float stw(float x){ float t = abs(fract(x + 0.5) * 2.0 - 1.0); return t * t * (3.0 - 2.0 * t); }
`,r2=`varying float vBladeSide, vBladeNear, vBladeAlong, vGust; varying vec3 vBladeW, vDeep;
`,Eg=`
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
  #endif`,Mg=he?`
  vDeep=mix(mix(vec3(1.14,1.16,1.12),vec3(.68,.74,.74),clamp(vBladeH,0.,1.)),vec3(.90,.92,.93),smoothstep(45.,110.,length(cameraPosition.xz-vEntryRest)))*mix(mix(vec3(.38,.58,.54),vec3(1.10,1.24,.92),turfMass(vEntryRest,.10)),vec3(1.),smoothstep(58.,86.,length(cameraPosition.xz-vEntryRest)));`:`
  { float off_=length(cameraPosition.xz-vEntryRest), near_=1.-smoothstep(16.,40.,off_), here_=1.-smoothstep(58.,86.,off_); vDeep=vec3(.90,.92,.93);
  if(near_>0.){ vec2 q=vEntryRest; float hill=turfMass(q,.10), open_=smoothstep(.02,mix(.92,.56,hill),clamp(vBladeH,0.,1.));
    vDeep=mix(vDeep,mix(mix(mix(vec3(.66,.78,.84),vec3(.38,.51,.58),hill),vec3(.94,.97,.97),smoothstep(.22,.46,(cameraPosition.y-1.)/max(off_,1.))),mix(vec3(.96,.98,.97),vec3(1.04,1.06,1.03),hill),open_)*mix(.93,1.06,smoothstep(4.,27.,off_)),near_); }
  if(here_>0.){ float mass_=turfMass(vEntryRest,.10); vDeep*=mix(vec3(1.),mix(vec3(.38,.58,.54),vec3(1.44,1.48,.95),mass_)*turfAir(vEntryRest,mass_),here_); } }`,kg=`
  { float off_=length(cameraPosition.xz-vEntryRest), above_=smoothstep(.10,.26,(cameraPosition.y-3.4)/max(off_,6.)); vDeep*=mix(1.,${he?".75":".93"}/mix(.74,1.24,clamp(vBladeH,0.,1.)),above_); }`,zg="diffuseColor.rgb *= 1. + vGust * vec3(.62, .52, .30) * (.30 + .70 * smoothstep(.10, .80, vBladeH));";function rr(e,t,n=!1,o=[1,1,1],a=!1,s=!1,r=!1,i=null){let[d,h,m]=o.map(c=>c.toFixed(4));e.onBeforeCompile=c=>{if((t==="blade"||t==="tree")&&(c.uniforms.uGardenBrush=Qo()),c.uniforms.uWt=vt.t,t==="blade"&&(c.uniforms.uWindMean=vt.spd,c.uniforms.uGustDir=vt.gust,c.vertexShader=`uniform float uWindMean; uniform vec3 uGustDir;
`+c.vertexShader),t==="tree"&&i&&Object.assign(c.uniforms,i),c.uniforms.uMirror=q2,c.uniforms.uLod=nl,c.uniforms.uLodFar=cl,c.uniforms.uLodNear=is,c.uniforms.uLodFeet=fl,c.uniforms.uLodRamp=va,c.uniforms.uWidenMax=C2,c.uniforms.uBare=F2,c.uniforms.uKin=I2,c.uniforms.uRise=bg,c.uniforms.uMirrorKeep=z0,c.uniforms.uMirrorScale=_1,c.uniforms.uStepC=To.c,c.uniforms.uStepHalf=To.half,c.uniforms.uHouseC=To.hc,c.uniforms.uHouseHalf=To.hh,Ze&&t==="blade"&&(Object.assign(c.uniforms,Ze.uniforms),c.vertexShader=Mn+Jo+Ls+c.vertexShader,c.fragmentShader=Mn+Jo+c.fragmentShader),t==="tree"&&(c.vertexShader=c.vertexShader.replace("#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )","#if 1")),t==="tree"&&n&&(c.vertexShader=wm+c.vertexShader.replace("#include <beginnormal_vertex>",`#include <beginnormal_vertex>
 objectNormal=leafMotion()*objectNormal;`)),t==="tree"&&(c.vertexShader=$u+c.vertexShader.replace("#include <defaultnormal_vertex>",`objectNormal=trunkRotation(treeAnchor(${n?"_leaf_pivot":"position"}).y)*boughRotation()*shootRotation()*objectNormal;
#include <defaultnormal_vertex>`)),t==="blade"&&n&&(c.vertexShader=`#define HAS_HEIGHT
attribute float _height;
`+c.vertexShader),t==="cut"){let f=he?`#define SHADE_AT_POINTS
`:"";c.uniforms.uGustDir=vt.gust,c.vertexShader=f+(f&&Xa)+jo.CUT_VERT+c.vertexShader,Ze&&(c.uniforms.uHourAt=Ze.uniforms.uHourAt),c.fragmentShader=f+jo.CUT_FRAG+jo.CUT_GLSL+c.fragmentShader.replace("#include <map_fragment>","")}t==="blade"&&a&&(c.vertexShader=`#define HAS_PHASE
attribute float _phase;
`+c.vertexShader),t==="blade"&&s&&r?(c.vertexShader=`#define HAS_ROOT
#define ROOT_REL
attribute vec4 _root3q;
uniform vec3 uRootC, uRootH;
#define _root3 (uRootC + uRootH * _root3q.xyz)
#define _root (_root3.xz)
`+c.vertexShader,c.uniforms.uRootC=u0.c,c.uniforms.uRootH=u0.h,c.vertexShader=c.vertexShader.replace("attribute float _height;",`attribute vec4 _height4;
#define _height (_height4.x)`)):t==="blade"&&s&&(c.vertexShader=`#define HAS_ROOT
attribute vec2 _root;
`+c.vertexShader),c.uniforms.uGrassLean=bt.uLean,c.uniforms.uGrassFlut=bt.uFlut,c.uniforms.uGrassTex=bt.uTex,c.uniforms.uGrassMin=bt.uMin,c.uniforms.uGrassSize=bt.uSize,c.uniforms.uTrunk=Ht.uTrunk,c.uniforms.uBranch=Ht.uBranch,t==="tree"&&(c.uniforms.uGustDir=vt.gust),c.uniforms.uTreeBase=Ht.uBase,c.uniforms.uTreeH=Ht.uHeight,c.uniforms.uFlutter=Ht.uFlutter,c.uniforms.uTreeC=Ht.uCentre,c.uniforms.uTreeW=Ht.uWidth,c.uniforms.uLeafScale=ss.uniforms.uLeafScale,c.uniforms.uShMatrix=Ne.matrix,c.uniforms.uShMap=Ne.map,c.uniforms.uShNear=Ne.near,c.uniforms.uShSize=Ne.size,c.uniforms.uShOn=Ne.on,c.uniforms.uShLite=Ne.lite,(t==="blade"||t==="cut")&&(Object.assign(c.uniforms,Ji.uniforms),c.vertexShader=`#define HAS_PART
`+Ri()+c.vertexShader),t==="blade"&&(c.uniforms.uBladeSun=ct,c.vertexShader=`#ifndef BLADE_FAR
#define BLADE_NEAR
#endif
`+r2+Xa+c.vertexShader,c.fragmentShader=r2+`uniform vec3 uBladeSun;
#ifdef SHADE_AT_POINTS
varying float vShade;
#endif
`+c.fragmentShader),t!=="tree"&&(c.uniforms.uRearEntry=Sg,c.uniforms.uRearEntryBounds={value:new et(Math.min(...ra.points.map(f=>f[0]))-.6,Math.min(...ra.points.map(f=>f[1]))-.6,Math.max(...ra.points.map(f=>f[0]))+.6,Math.max(...ra.points.map(f=>f[1]))+.6)},c.vertexShader=`uniform vec4 uRearEntry[8];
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
        ${t==="cut"?jo.CUT_PAINT:""}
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
         ${Eg}
         diffuseColor.rgb*=vDeep;
         ${zg}
         `:""} ${t==="cut"?"":`{
#ifdef SHADE_AT_POINTS
 float msh = vShade;
#else
 float msh = meadowShadow();
#endif
 diffuseColor.rgb *= sceneTurfLight(msh) * sceneTurfTint(msh); ${t==="blade"?"diffuseColor.rgb = sceneTurfSoft(diffuseColor.rgb);":""} }`}`)),c.vertexShader=_g+c.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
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

        vBladeAlong=length(transformed*vec3(${d}, ${h}, ${m}))*(1.+.78*(1.-hem));
        #endif
        #ifdef LOOK_GROUND
        transformed.y += footSink / ${h};
        #endif
        transformed += _root3 / vec3(${d}, ${h}, ${m});
        #endif
        vec3 wpos = (modelMatrix * vec4(transformed, 1.0)).xyz;
        vEntryRest = wpos.xz;
        ${t==="tree"?`vec3 anchor=treeAnchor(${n?"_leaf_pivot":"wpos"});
             ${n?"transformed.xyz = _leaf_pivot + 1.06 * uLeafScale * (leafMotion()*(wpos-_leaf_pivot));":""}
             transformed.xyz=moveTrunk(moveBranch(transformed.xyz),anchor);`:`vec4 fld = texture2D(uGrassTex, (wpos.xz - uGrassMin) / uGrassSize);
             vec2 lean = fld.rg;
             float spd = fld.b;





             ${t==="cut"?jo.cutSway(d,h,m):`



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
                 ${t==="blade"?Mg+kg:""}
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
                   keep = mix(1.0, mix(uLodFeet, keep, smoothstep(${yl[0].toFixed(1)}, ${yl[1].toFixed(1)}, lodDist)), uLod);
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
                 transformed.y -= (hgt - sqrt(max(hgt * hgt - dot(dspW, dspW), 0.0))) / ${h};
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
      }`)},t==="blade"&&(e.alphaToCoverage=!0),e.needsUpdate=!0}var ml=Math.min(2,Math.max(1,Math.floor((navigator.hardwareConcurrency||4)/4)));Lo.useWorkers?.(ml);var m0=1,Tg=()=>{m0++===0&&Lo.useWorkers?.(ml);let e=!0;return()=>{e&&--m0===0&&Lo.useWorkers?.(0),e=!1}},U2=new MessageChannel,V2=[];U2.port1.onmessage=()=>V2.shift()();var On=()=>new Promise(e=>{V2.push(e),U2.port2.postMessage(0)}),d0=0,qi=async e=>{performance.now()-d0<4||(e&&wt(e),await On(),d0=performance.now())},Me={t0:eg,tiles:0};if(We){let e=(t,n,o)=>{let a=t[n];a&&(t[n]=function(...s){let r=performance.now();Me[o+"First"]||(Me[o+"First"]=r),Me[o+"N"]=(Me[o+"N"]||0)+1;let i=a.apply(this,s);return i&&i.then?i.then(d=>(Me[o+"Last"]=performance.now(),d)):i})};e(Lo,"decodeGltfBufferAsync","meshopt"),e(window,"createImageBitmap","bitmap")}var al=new ks().setMeshoptDecoder(Lo),cr=b2?await S2(y0,og):null;cr&&(al.setKTX2Loader(cr),cr.init&&Nf(cr));var Ke=ke.get("fish")!=="0"?o1({scene:ye,light:e=>Mo(e,ct,Ne,kt)}):null;Ke&&Dt.push(Ke.group);var it=null,Lg=We&&ke.has("meadowrest")&&!rl&&!ll,$2=ll&&!rl?Y5():{url:Q5,abs:Z5},j2=()=>Promise.all([Os({...$2,cache:"background"},()=>{}),Lg?Os({url:J5,abs:h2,cache:"background"},()=>{}):null]);async function s2([e,t],n){Me.meadowFetched=performance.now();let o={rest:t,twins:t?0:ll?Ei:65536,workerUrl:new URL("./meadow-worker.js?v="+mo,import.meta.url).href,workers:n},a=rl?al:new ks().register(s=>o.plugin=new Di(s,o));try{let s=await a.parseAsync(e,"./");return o.plugin&&(Me.meadowDecode=Math.round(o.plugin.ms)),Me.meadowParsed=performance.now(),s}finally{o.rest=null}}var Gi,fr=null;v2.then(()=>{fr=j2(),fr.catch(()=>{})});var Yi=await g0;g0=null;wt({type:"stage",stage:"decoding"});Me.fetched=performance.now();Yi&&(x0(),await v2);Yi&&al.parse(Yi,"./",async e=>{Yi=null,Me.parsed=performance.now(),!rl&&typeof Worker<"u"&&navigator.hardwareConcurrency>=4&&(navigator.deviceMemory||4)>=4&&!ke.has("interior")&&!navigator.connection?.saveData&&(Gi=fr.then(p=>s2(p,1)),Gi.catch(()=>{}),fr=null),await X5,wt({type:"stage",stage:"building",frac:0}),await On();let t=e.scene;e=null,ju(t,He,ur);let n=t.getObjectByName(le.nodes.house);n?.updateWorldMatrix(!0,!1);let o=n?.matrixWorld.clone().invert().elements,a={},s=new Map;{let p=[];t.traverse(E=>{E.isMesh&&E.userData.lodOf!==void 0&&p.push(E)});for(let E of p){let M=s.get(E.userData.lodOf)||{};E.userData.error?(M.fine||=[]).push({error:E.userData.error,index:E.geometry.index}):M[E.userData.lodLevel]=E.geometry.index,s.set(E.userData.lodOf,M),E.removeFromParent()}p.length&&console.info(`phone levels: ${s.size} meshes baked in the file - no simplifier`)}let r=p=>{let E=p;for(;E.parent;)E=E.parent;return E},i=async p=>{if(!p.isMesh)return;let E=p.geometry.userData&&p.geometry.userData.quant;if(E&&!p.geometry.userData.dequantized){p.geometry.userData.dequantized=!0;let oe=performance.now();for(let[ne,re]of Object.entries(E)){let ve=performance.now(),Z=ne==="POSITION"?"position":ne==="TEXCOORD_0"?"uv":ne.startsWith("TEXCOORD_")?"uv"+ne.slice(9):ne.toLowerCase(),J=p.geometry.attributes[Z];if(!J)continue;let $=J.isInterleavedBufferAttribute?J.data.array:J.array;if(!($ instanceof Int16Array))continue;let N=J.itemSize,Y=J.count,ce=new Float32Array(Y*N),me=J.isInterleavedBufferAttribute?J.data.stride:N,fe=J.isInterleavedBufferAttribute?J.offset:0,X=re.c,te=re.h.map(ie=>ie/32767);for(let ie=0;ie<Y;ie+=16384){ie&&await qi();let _e=Math.min(Y,ie+16384);for(let xe=ie,Ee=fe+ie*me;xe<_e;xe++,Ee+=me)for(let Se=0;Se<N;Se++){let Te=$[Ee+Se];ce[xe*N+Se]=X[Se]+te[Se]*(Te<-32767?-32767:Te)}}p.geometry.setAttribute(Z,new we(ce,N)),We&&(Me.dequantDetail=Me.dequantDetail||[]).push([p.name,ne,+(performance.now()-ve).toFixed(1),J.isInterleavedBufferAttribute?"IL":"BA"])}let ee=p.material?.name;if(ee===le.materials.houseRoofBoards&&Lm(p.geometry.attributes.position),ee===le.materials.houseRoofBoards&&(od(p.geometry),td(p.geometry)),(ee===le.materials.houseRoofBoards||ee===le.materials.houseRoofEdgeTrim||ee?.startsWith(le.prefixes.housePlaster))&&ed(p.geometry.attributes.position),ee?.startsWith(le.prefixes.housePlaster)){let ne=vd(p.geometry);We&&ne&&(Me.posts=ne),hd(p.geometry,we)}let se=performance.now();p.geometry.boundingBox=null,p.geometry.boundingSphere=null,p.geometry.attributes._tree_id||p.geometry.computeBoundingSphere(),We&&(Me.dequant=Me.dequant||[]).push([p.name,Math.round(performance.now()-oe),"sphere",Math.round(performance.now()-se)])}if(p.material?.name?.endsWith(le.substrings.oil)){if(!$o){p.visible=!1;return}p.geometry=p.material.name.includes(le.substrings.leaf)?$o.leaf:$o.wood;for(let oe=p;oe&&oe!==t;oe=oe.parent)oe.position.set(0,0,0),oe.quaternion.identity(),oe.scale.set(1,1,1),oe.updateMatrix();p.updateWorldMatrix(!0,!1)}if(p.name.includes(le.substrings.clothes)){let oe=p.geometry.attributes.normal;if(oe&&!(oe.array instanceof Float32Array)){let ee=new Float32Array(oe.count*3);for(let se=0;se<oe.count;se++)for(let ne=0;ne<3;ne++)ee[se*3+ne]=oe.getComponent(se,ne);p.geometry.setAttribute("normal",new we(ee,3))}}if(p.name.includes(le.substrings.bench)){p.position.set(26.8,p.position.y,-2.3),p.updateWorldMatrix(!0,!1),p.geometry.dispose();let oe=p.matrixWorld.elements,ee=p.scale;p.geometry=_m(ee,he,(se,ne)=>st(oe[0]*se/ee.x+oe[8]*ne/ee.z+oe[12],oe[2]*se/ee.x+oe[10]*ne/ee.z+oe[14])-oe[13])}p.name.includes(le.substrings.clothes)&&Zd(p,st),p.material?.name===le.materials.pier&&(p.geometry.dispose(),p.geometry=Yd(he)),p.material?.name===le.materials.boat&&(p.geometry.dispose(),p.geometry=Gd(he));let M=p.material,T=M&&(M.emissiveMap||M.map)||null;T&&(T.colorSpace=xo,p.userData.uniformPlaster=!!M?.name?.startsWith(le.prefixes.housePlaster),M?.name?.startsWith(le.prefixes.housePart)&&(T.anisotropy=Math.min(8,ge.capabilities.getMaxAnisotropy()))),oo.has("warp")&&M?.name?.startsWith(le.prefixes.housePart)&&(p.userData.houseWarp=!0,p.updateWorldMatrix(!0,!1),p.geometry.boundingBox||p.geometry.computeBoundingBox(),ns.union(p.geometry.boundingBox.clone().applyMatrix4(p.matrixWorld))),p.geometry.attributes.color_1&&(p.geometry.setAttribute("color",p.geometry.attributes.color_1),p.geometry.deleteAttribute("color_1"));let R=!!p.geometry.attributes.color,D=!!M?.name?.includes(le.substrings.bark),L=!!M?.name?.includes(le.substrings.leaf),F=!!M?.name?.endsWith(le.substrings.oil)&&(D||L);F&&L&&(T=null);let O=Object.keys(le.pictures).find(oe=>T?.name===le.pictures[oe]);O&&(T=nm(O),T.anisotropy=Math.min(8,ge.capabilities.getMaxAnisotropy()));let H=L;if(!H&&M?.name?.includes(le.substrings.petal)){p.visible=!1;return}if(p.name===le.nodes.water){gn=Th({renderer:ge,camera:de,scene:ye,memoryTier:he,time:vt.t,shadow:Ne,boatWaterline:m2,sun:ct,dev:We&&ke.get("wdev")?ke.get("wdev").split(","):[],ground:Ze,seen:oe=>Pe.lakeSeen===!1||sg(oe,!window.HOUSE_WALK?.ajar&&ma?.from(oe.position)?ma:null),mirror:{MIRROR:q2,MIRROR_KEEP:z0,LOD:nl,knobs:Pe,applyBladeLod:Sl,skip:Qt,leaf:ss,holdFrame:()=>(p0&1)===1,lods:vn||Ii}}),po=gn.mesh,zt.setRipples(gn.ripples),p.visible=!1,p.userData.replaced=!0;return}let C=new co({map:T,vertexColors:H||D?R:R&&!T,side:Je,fog:!0});C.name=M?.name||"",M?.name===le.materials.pier&&Qd(C,Cn.level),M?.userData.tint&&C.color.setRGB(...M.userData.tint);let q=M?.name===le.materials.housePaintRetint||M?.name===le.materials.houseRearDoor;if((q||M?.name?.startsWith(le.prefixes.houseWindow)&&p.geometry.attributes.position.count===4)&&(p.geometry.boundingBox||p.geometry.computeBoundingBox(),iu(p.geometry.boundingBox,q)),(M?.name===le.materials.boat||M?.name===le.materials.rope)&&jd(C,p,M.name===le.materials.rope),M?.name===le.materials.rope&&Qt.push(p),!T&&!R&&M&&C.color.copy(M.emissive&&M.emissive.getHex()?M.emissive:M.color),H&&(p.renderOrder=1),H&&(p.userData.treeCards=!0),D&&(p.userData.treeBark=!0),M?.name?.startsWith(le.prefixes.houseWindow)){p.geometry.boundingBox||p.geometry.computeBoundingBox();let oe=au(p.geometry.boundingBox);p.geometry.attributes.position.count>4&&(C.polygonOffset=!0,C.polygonOffsetFactor=1,C.polygonOffsetUnits=0,p.renderOrder=.5),C.onBeforeCompile=ee=>{ee.uniforms.uWindowSky=a0,ee.uniforms.uSkyShift=qt.shift,ee.uniforms.uSkyNear=qt.near,ee.uniforms.uVisibleSun=ls,ee.uniforms.uVisibleSunOn=b0;let se=ui.materials[M.name]||{reflection:1,blur:1};ee.uniforms.uGlazing={value:new ze(se.reflection,se.blur)},ee.uniforms.uRoomPaint=sl,ee.uniforms.uWoodTile=lt,ee.uniforms.uDrape={value:oe},ee.uniforms.uRoomSettings={value:new ze(se.interior||0,se.roomVariation||0)},ee.uniforms.uBlindOpening={value:se.blindOpening||0},ee.uniforms.uFrontDaylight={value:se.frontDaylight||0},ee.uniforms.uRoomSun=ct,ee.uniforms.uFrontGlazing={value:se.frontGlazing||0},ee.uniforms.uSideCurtains={value:se.sideCurtains||0},ee.uniforms.uGlazingLift={value:se.lift||0},ee.vertexShader=`varying vec3 vGlassWorld; varying vec3 vGlassNormal; varying vec2 vGlassUv;
`+ee.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
          vGlassWorld = (modelMatrix * vec4(position, 1.0)).xyz;
          vGlassNormal = inverseTransformDirection(normalize(normalMatrix * normal), viewMatrix);
          vGlassUv = uv;`),ee.fragmentShader=Wf+Ts+su+Rt+`float wcNoise(vec2 p){ vec2 i=floor(p), f=fract(p); f=f*f*(3.-2.*f); float a=fract(sin(dot(i,vec2(12.9898,78.233)))*43758.5453), b=fract(sin(dot(i+vec2(1.,0.),vec2(12.9898,78.233)))*43758.5453), c=fract(sin(dot(i+vec2(0.,1.),vec2(12.9898,78.233)))*43758.5453), d=fract(sin(dot(i+vec2(1.,1.),vec2(12.9898,78.233)))*43758.5453); return mix(mix(a,b,f.x),mix(c,d,f.x),f.y); }
uniform sampler2D uWindowSky,uRoomPaint; uniform vec2 uGlazing,uRoomSettings; uniform float uDrape,uBlindOpening,uFrontDaylight,uFrontGlazing,uSideCurtains,uGlazingLift; uniform vec3 uRoomSun; varying vec3 vGlassWorld; varying vec3 vGlassNormal; varying vec2 vGlassUv;
`+ee.fragmentShader.replace("#include <opaque_fragment>",`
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
          ${oo.has("house")?`{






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
            ${ru}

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
          #include <opaque_fragment>`)},C.customProgramCacheKey=()=>"painted-window-glass-v368d",Pa(C)}p.userData.uniformPlaster&&Zm(C,He,ic,ct,Ne,It,kt);let A=!!M?.name?.startsWith(le.prefixes.houseChimney),B=!!M?.name?.startsWith(le.prefixes.houseFlashing);A&&(p.geometry.dispose(),p.geometry=Kf(he)),(A||B)&&Pm(C,He,ct,Ne,It,kt,B);let G=p.name.includes(le.substrings.bench);G&&Mm(C,ct,Ne,It,kt);let P=!!M?.name?.startsWith(le.prefixes.houseGarden);if(P&&ai(C,ct,Ne,It,kt,null,M.name===le.materials.doorStep),M?.name?.startsWith(le.materials.houseSillFlowers)&&(p.visible=!1,p.userData.replaced=!0),p.material=C,p.userData.basic=C,p.userData.oilTree=F,p.userData.keepPainted=P||G||A||B||p.userData.uniformPlaster||R&&!T||!F&&(D||L),Ci.push(p),Km(p.name,M?.name)){if(p.castShadow=!(he&&(D||p.name.includes(le.substrings.clothes))),p.receiveShadow=!0,he&&(D||p.name.includes(le.substrings.clothes))&&Qt.push(p),he&&D&&(p.userData.lightenRatio=.1,p.userData.lightenError=.06),he&&p.name.includes(le.substrings.clothes)&&(p.userData.lightenRatio=.3),p.name.includes(le.substrings.house)?(Jh(p,uo.pad,"house"),Ge.addOccluder(p)):p.name.includes(le.substrings.bench)&&Jh(p,uo.pad),p.name.includes(le.substrings.bench)){let oe=new K(1,0,0).transformDirection(p.matrixWorld),ee=new K(0,0,1).transformDirection(p.matrixWorld),se=p.geometry.boundingBox.getCenter(new K).applyMatrix4(p.matrixWorld),ne=p.geometry.attributes.position,re=new K,ve=-1e9;for(let J=0;J<ne.count;J++)ve=Math.max(ve,re.fromBufferAttribute(ne,J).applyMatrix4(p.matrixWorld).y);let Z=new Map;for(let J=0;J<ne.count;J++){if(re.fromBufferAttribute(ne,J).applyMatrix4(p.matrixWorld),re.y<ve-.12)continue;let $=re.clone().sub(se).dot(oe),N=Math.round($/.05),Y=Z.get(N);(!Y||re.y>Y.y)&&Z.set(N,{a:N*.05,y:re.y,f:re.clone().sub(se).dot(ee)})}Xc("setPerch",{c:se,along:oe,front:ee,bins:[...Z.values()].sort((J,$)=>J.a-$.a)})}else p.name.includes(le.substrings.clothes)&&lg(p,vh,_f);p.name.includes(le.substrings.bench)&&Ge.addBench(p)}else p.receiveShadow=!0;if(F&&L&&(p.receiveShadow=!0),p.name===le.nodes.meadow||p.parent?.name===le.nodes.meadow){let oe=r(p).getObjectByName(le.nodes.meadowTable);if(!(oe&&(oe.geometry||oe.children[0]?.geometry))){console.warn("meadow repack: no WEB_meadow_table");return}return zp({o:p,mat:C,name:M?.name,table:oe,meshes:Ci,homeInverse:o,groundY:st,ground:Ze,footprint:Ke?.footprint,half:ll,maxWidth:C2.value,knobs:Pe,rootQuant:u0,windify:rr,breathe:qi,expanded:()=>{Me.meadow=performance.now()}})}if(p.name===le.nodes.meadowTable||p.parent?.name===le.nodes.meadowTable){p.visible=!1;return}if(p.parent&&p.parent.name===le.nodes.island&&T){if(Ze){let oe=h1(p,o,In.island,Cn.level.value,Ze.wear);if(Ze.wear.stones?.length){let ee=u1(Ze.wear.stones);Ze.uniforms.uWalkStones.value=ee.texture,Ze.uniforms.uWalkStoneBox.value.copy(ee.box)}Mo(oe.material,ct,Ne,kt,{leafy:!0,low:!0}),ye.add(oe),Dt.push(oe)}Ke&&Ke.sampleGround(p),uo.grid||setTimeout(()=>{uo.grid||cg(p)},1500)}else if(p.name===le.nodes.tree||D){Ht.init($o.box),uo.trunk={x:Zo[0]+.2,z:Zo[2]+.03,r:xh,top:Ht.base+.55*Ht.height};let oe=Gl(p.geometry);rr(C,"tree",!1,[1,1,1],!1,!1,!1,oe);let ee=new gs({depthPacking:ps,side:Je});rr(ee,"tree",!1,[1,1,1],!1,!1,!1,oe),ee.customProgramCacheKey=()=>"wood-depth-v755";{let se=C.onBeforeCompile;C.onBeforeCompile=ne=>{se(ne),ne.uniforms.uBarkFlat=wg,ne.vertexShader=vg+ne.vertexShader.replace("#include <project_vertex>",xg+"#include <project_vertex>"),ne.fragmentShader=`#define HAS_GIRTH
uniform vec3 uBarkFlat; varying float vGirth;
`+ne.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
 diffuseColor.rgb = mix(uBarkFlat, diffuseColor.rgb, smoothstep(0.012, 0.035, vGirth));`)}}p.customDepthMaterial=ee}else if(H){let oe=Gl(p.geometry);rr(C,"tree",ql(p.geometry,"_leaf_pivot"),[1,1,1],!1,!1,!1,oe);let ee=C.onBeforeCompile;if(C.onBeforeCompile=se=>{ee(se),F&&tm(se,{volume:hg,sun:ct,live:kt,points:he,read:It,asked:Xa})},F){let se=new gs({depthPacking:ps,side:Je});rr(se,"tree",ql(p.geometry,"_leaf_pivot"),[1,1,1],!1,!1,!1,oe),se.customProgramCacheKey=()=>"leaf-depth-"+p.name,p.customDepthMaterial=se}C.customProgramCacheKey=()=>"treecards-"+p.name,console.log(`tree cards: ${p.geometry.attributes.position.count} verts, tint ${R?"COLOR_0":"none"}, canopy ${Ht.height.toFixed(1)} m x ${Ht.uWidth.value.toFixed(1)} m`)}else p.name.includes(le.substrings.clothes)&&(j1(C),Ie.pending=p);let V=R&&!T&&!P&&!(M?.name||"").startsWith(le.prefixes.housePart),U=p.userData.uniformPlaster||A||B||G||P||H||V;U||Mo(C,ct,Ne,kt,{wind:p.name===le.nodes.tree||D,turf:p.parent?.name===le.nodes.island,glass:!!M?.name?.startsWith(le.prefixes.houseWindow),roof:M?.name===le.materials.roofPaint1||M?.name===le.materials.roofPaint2,bark:D,soft:p.name.includes(le.substrings.clothes),stiff:he&&p.name.includes(le.substrings.clothes),skim:M?.name===le.materials.boat||M?.name===le.materials.pier,returns:M?.name===le.materials.houseEavesFront,trim:M?.name===le.materials.houseRoofEdgeTrim,houseCentre:new K(...ic.center),ground:p.parent?.name===le.nodes.island?Ze:null,bank:{level:Cn.level,time:vt.t},sward:he,breeze:vt}),p.userData.keepPainted=!0,p.userData.shadowRole={material:M?.name,cast:p.castShadow,receive:p.receiveShadow,response:H?"translucent canopy":V?"meadow":U?"authored sun/fill":"shared sun/fill"};let Q=p.geometry.userData.lod&&s.get(p.geometry.userData.lod.id),ae=p.userData.uniformPlaster?"walls":M?.name===le.materials.roofPaint1?"roof":null;if(ae){a[ae]=p;let oe=p.geometry.attributes.position;for(let ee of new Set([p.geometry.index,Q?.near,Q?.far]))ee?.array&&A1(ee.array,se=>oe.getZ(se)+3.52)}R1(a.roof,a.walls),M?.name===le.materials.ground&&C.side===Je&&(C.side=A0,C.shadowSide=Je,D1(p,C,He)),Q&&vn?Q.near?p.userData.lodPending={near:Q.near,far:Q.far||null,fine:Q.fine}:Q.far&&(p.userData.lod={near:p.geometry.index,far:Q.far,on:"near"},vn.add(p)):Vo&&!Q&&!V&&!H&&p.geometry.index&&p.geometry.index.count>=Uc*3&&Vo.push(p),da&&!V&&!H&&p!==Ie.pending&&p.geometry.index&&p.geometry.index.count>=Uc*3&&da.push(p)},d=await Ra(gg,"the crown's wood");d&&await Lo.ready,$o=d&&pm(dm(Lo,d),{keep:he?Zl(ge)?Be.keep:Be.least:1,phone:he});let h=[];t.traverse(p=>{p.isMesh&&h.push(p)});let m=[],c=performance.now();for(let p=0;p<h.length;p++){let E=h[p];performance.now()-c>4&&(wt({type:"stage",stage:"building",frac:p/h.length}),await On(),c=performance.now()),d0=performance.now();let M=performance.now();await i(E),We&&m.push([E.name,Math.round(performance.now()-M)])}We&&(Me.visits=m.sort((p,E)=>E[1]-p[1]).slice(0,8)),Me.visited=performance.now(),ye.add(t),Dt.push(t),Oe.doors=(()=>{let p=t.getObjectByName(le.nodes.house);return p?So.map(E=>p.localToWorld(new K(...E.at))):[]})(),n&&(Oe.view=qh(n,Et)),Oe.door=Oe.doors[0]||null;{let p=t.getObjectByName(le.nodes.house);if(p){p.updateWorldMatrix(!0,!1);let E=p.matrixWorld.clone().invert(),M=new K;zt.setKeepOut((T,R)=>(M.set(T,p.matrixWorld.elements[13],R).applyMatrix4(E),M.x>-5.3&&M.x<8.32&&M.z>-8.18&&M.z<1.16))}}ah(Oe,{phone:pg,still:ke.has("capture"),off:ke.has("nohouse"),plain:al,ktx2Code:()=>Qi?Promise.resolve():o0(),decodeWorkers:Tg,letGo:()=>Ao.releaseMovement(),withTextures:async()=>new ks().setMeshoptDecoder(Lo).setKTX2Loader(await S2(Qi||o0())),room:()=>({yieldTask:On,THREE:He,scene:ye,still:At,levelsWorker:ke.has("nolevels")?null:new URL("./simplify-worker.js?v="+mo,import.meta.url).href,root:t,collide:uo,memoryTier:he,lookat:Zi,pose:ke.get("interior"),renderer:ge,camera:de,fly:Nt,clipAlso:[le.nodes.meadow,le.nodes.island],roof:{box:ns,names:le}})}),(ke.has("interior")||We&&ke.has("scroll"))&&Oe.load();let f=()=>{--m0===0&&Lo.useWorkers?.(0),cr&&cr.dispose()},l=async()=>{let p=M=>wt({type:"stage",stage:"warming",frac:M}),E;for(let M=0;M<2;M++)try{p(.035),E=await(Gi||(fr||j2()).then(T=>s2(T,ml)));break}catch(T){console.warn("meadow load",T),await Promise.allSettled([Cs($2.abs),Cs(h2)])}finally{Gi=fr=null}if(f(),!E){nh("The meadow could not load.");return}{p(.09);let M=E.scene;E=null,M.userData.terrainProfile!==ur.version&&console.warn("meadow: terrain profile "+M.userData.terrainProfile+" vs the core's "+ur.version);let T=[];M.traverse(R=>{R.isMesh&&T.push(R)});for(let R of T)await qi(),await i(R);if(p(.19),Ke&&Ke.clearMeadow(M,E1),Ha(M,new Set),en.length&&!ke.has("capture")){M.updateMatrixWorld(!0);let R=en[0].mesh,D=M1().filter(L=>L!==R.material).map(L=>B1(R,L));await Gs(He,ge,ye,M,D,"meadow",null,L=>p(.19+.19*L)).catch(L=>console.warn("meadow staging",L)),q1(M)}ye.add(M),Dt.push(M),Me.meadowReady=performance.now(),y1().then(R=>{R&&console.info(`cache: ${R} old world file${R>1?"s":""} removed`)})}};{let p=null,E=null;if(t.traverse(T=>{T.isMesh&&T.userData.treeBark&&(p=T),T.isMesh&&T.userData.treeCards&&(E=T)}),E&&$o){let T=am(E.geometry,"_leaf_seed");he&&Zl(ge)?ol=ym(E):O2=xm(E),ss.attach(E,R=>T.getX(R),!0,ol)}p&&$o&&(p.userData.lod={near:p.geometry.index,far:$o.far,on:"near"},hn.add(p),Kc(p,$o.far));let M=p&&await Ra(yg,"the tree's foot");if(M&&(await Lo.ready,a2=t1(p,e1(Lo,M),he)),p&&!p.castShadow){let T=tu(p.geometry.attributes.position,[31.38,Qf+.5,-3.01],10.5);T&&(ye.add(T),Qt.push(T))}}Me.twigs=performance.now(),await On();let u=Yf(t,le);if(u){if(oo.has("warp"))for(let p of u.spots)p.add(G2(p,ns));Xc("setRoof",u.spots,u.yaw)}t.traverse(p=>{p.isMesh&&p.material?.name===le.materials.chimneyFlue&&p.material.color.setHex(1971729)});{let p=t.getObjectByName(le.nodes.house),E=null;if(t.traverse(M=>{M.isMesh&&M.material?.name===le.materials.doorStep&&(E=M)}),p){p.updateWorldMatrix(!0,!1);let M,T,R=[];p.traverse(P=>{P.material?.name?.startsWith(le.prefixes.houseWindow)&&P.geometry.attributes.position.count===4&&R.push(P),P.material?.name===le.materials.houseRearDoor&&(M=P),P.material?.name===le.materials.housePaintRetint&&(T=P)}),Dp(t,le,p);let D=Bm(),L=Fi=$1();for(let P of[D,L])ai(P.material,ct,Ne,It,kt,null,P===L),P.userData.houseWarp=!0,P.castShadow=!0,P.userData.keepPainted=!0,p.add(P),hn.add(P);D.userData.seenThrough=()=>!!window.HOUSE_WALK?.ajar,Wm(D.material);let F=P=>Mo(P,ct,Ne,kt);nd(He,F,p,R,!0);{let P=p.getObjectByName("window_beads");P&&Cr(P.geometry)}[T,M].forEach((P,V)=>{if(P)for(let U of md(P,So[V],F,p,{uWindowSky:a0,uSkyShift:qt.shift,uSkyNear:qt.near}))ir?.add(U)});let{w:O,d:H}=Ws,C=p.localToWorld(new K(Ws.x,0,Ws.z)),q=new K(1,0,0).transformDirection(p.matrixWorld),A=new K(0,0,1).transformDirection(p.matrixWorld),B=new ze(q.x,q.z).normalize();To.c.value.set(C.x,C.z,B.x,B.y),To.half.value.set(O/2+.06,H/2+.06),Ze&&(Ze.uniforms.uStoneFrame.value.copy(To.c.value),Ze.uniforms.uStoneHalf.value.set(O/2,H/2));let G=p.localToWorld(new K((Et.x[0]+Et.x[1])/2,0,(Et.z[0]+Et.z[1])/2));To.hc.value.set(G.x,G.z,B.x,B.y),To.hh.value.set((Et.x[1]-Et.x[0])/2-.42,(Et.z[1]-Et.z[0])/2-.42),Ze&&(Ze.uniforms.uHomeFrame.value.copy(To.hc.value),Ze.uniforms.uHomeHalf.value.copy(To.hh.value)),E&&pd({planks:E,house:p,slab:{w:O,d:H,at:C,x:q,z:A},light:P=>ai(P,ct,Ne,It,kt),rear:So.find(P=>P.tint&&P.frame===le.materials.doorStep)})}}We&&console.info("shadow audit "+JSON.stringify(Ci.map(p=>({name:p.name,...p.userData.shadowRole,movingDepth:!!p.customDepthMaterial}))));{let p=t.getObjectByName(le.nodes.island),E=new Ye().setFromObject(p||t);bt.init(E)}if(window.S=ye,window.RENDERER=ge,window.CAM=de,window.CTRL=S0,window.PHYS={Wind:rs,Grass:bt,Tree:Ht,Cloth:Ie,Part:Ji},Q2(!0),Me.halve0=performance.now(),he){let p=[];Ml(ye,E=>p.push(E),ha);for(let E of p)Us(E,1024)&&await qi()}Me.halve=performance.now();let w=Vo&&Vo.length?$h(ye,Vo):[],v=da&&da.length?Oi(da):null,_=p=>!!p.material?.name?.includes(le.substrings.bark),g=p=>!!p.userData.sashRanges||(p.name===le.nodes.island||p.parent?.name===le.nodes.island)&&!p.userData.lod?.far||!!p.geometry.attributes._leaf_pivot||!!p.geometry.attributes._root3q||p===Ie.mesh||p===Ie.pending;if(vn&&yn&&!ke.has("fulldetail")){Jr=$c(Zr(ye,1500,g));for(let{o:p}of Jr)(_(p)||p.name===le.nodes.island||p.parent?.name===le.nodes.island)&&(p.userData.keepThin=0)}let x=p=>!(p.userData.sashRanges||p.userData.lod||p.userData.within||jr(p,le)>.25||p.name.includes(le.substrings.bench)||["_leaf_pivot","_root3q","_flower_root"].some(E=>p.geometry.attributes[E])||p===Ie.mesh||p===Ie.pending),y=Ii?Oi(Zr(ye,Gc,p=>!x(p))):null;c0=T1(Ci,le),f0=[...c0],Fi&&(Fi.geometry.computeBoundingBox(),f0.push({mesh:Fi,drift:.35}));{let p=t.getObjectByName(le.nodes.house);p&&(p.updateWorldMatrix(!0,!1),ma=Ds(p.matrixWorld))}ye.traverse(p=>{let E=jr(p,le);E&&At.add(p,E)});let b=Ha(ye,new Set([(Ie.mesh||Ie.pending)&&(Ie.mesh||Ie.pending).geometry,...w.map(p=>p.geometry)]));if(console.info(`memory: ${(b/1048576).toFixed(0)} MB of CPU geometry copies released after upload`),Me.release=performance.now(),oo.has("warp")){let p=ns,E={uHB0:{value:p.min.clone()},uHB1:{value:p.max.clone()}},M=R=>{Object.assign(R.uniforms,E);let D=/uniform mat4 uShMatrix/.test(R.vertexShader)&&/vShCoord\s*=/.test(R.vertexShader);R.vertexShader=`uniform vec3 uHB0, uHB1;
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
          #include <project_vertex>`)},T=R=>{if(R.userData.warped)return;R.userData.warped=!0;let D=R.onBeforeCompile,L=R.customProgramCacheKey.bind(R);R.onBeforeCompile=(F,O)=>{D&&D(F,O),M(F)},R.customProgramCacheKey=()=>L()+"-warp",R.needsUpdate=!0};ye.traverse(R=>{if(!(!R.isMesh||!R.userData.houseWarp)){for(let D of Array.isArray(R.material)?R.material:[R.material])T(D);R.castShadow&&(R.customDepthMaterial?T(R.customDepthMaterial):(R.customDepthMaterial=new gs({depthPacking:ps}),T(R.customDepthMaterial),R.userData.shadowStatic=!0))}})}let S=a2;S&&(ye.add(S),Dt.push(S),At.add(S,1),hn.add(S));let k=null,z=null;if(Ze&&oo.has("grass")){let p=v1(st,bt,o,Ke?.footprint,In.island);if(Mo(p.material,ct,Ne,kt,{leafy:!0}),ye.add(p),Dt.push(p),At.add(p,jr(p,le)),z=dt(()=>import("./walk-plants-VF4BHHKM.js"),"the grass along the walk",3).catch(E=>(console.warn("the grass along the walk did not load",E),null)),ke.get("turf")!=="0"){let E=Ze.uniforms.uGroundBox.value;lr=uh(he?"phone":"desk",{...Ze.uniforms,...Ji.uniforms,uGardenBrush:Qo(),uTurfSun:ct,uWt:vt.t,uWindMean:vt.spd,uGustDir:vt.gust,uGrassLean:bt.uLean,uGrassFlut:bt.uFlut,uGrassTex:bt.uTex,uGrassMin:bt.uMin,uGrassSize:bt.uSize,uShMatrix:Ne.matrix,uShMap:Ne.map,uShNear:Ne.near,uShSize:Ne.size,uShOn:Ne.on,uShLite:Ne.lite},fh(E,st,(M,T)=>Ns(M,T,o,Ke?.footprint)),E),ye.add(lr.group),Dt.push(lr.group),We&&(window.TURF=lr)}o&&(k=dt(()=>import("./door-corner-VJE5RFDU.js"),"the flowers by the door",3).catch(E=>(console.warn("the flowers by the door did not load",E),null)));{let E=m1(st,Cn.level.value,(M,T,R)=>Ns(M,T,o,Ke?.footprint)<R,he,Ke?.SEAT);Mo(E.material,ct,Ne,kt),ye.add(E),Dt.push(E),At.add(E,.05),he&&Qt.push(E)}{let E=qu(st,{level:Cn.level,time:vt.t},he);Mo(E.material,ct,Ne,kt,{leafy:!0}),ye.add(E),Dt.push(E),E.userData.lod={near:E.geometry.index,far:new we(new E.geometry.index.array.constructor(0),1),on:"near"},ts.add(E),Qt.push(E);let M=Gu(st,{level:Cn.level},he);M.userData.lod={near:M.geometry.index,far:E.userData.lod.far,on:"near"},ye.add(M),Dt.push(M),ts.add(M),Qt.push(M)}}(async()=>{wt({type:"stage",stage:"warming"});let p=Promise.resolve(null);Ke&&(p=Ke.build().catch(A=>(console.error("station failed",A),null)));let E=()=>(vn&&!ke.has("fulldetail")?op(ye):[]).filter(A=>vc(A,de.position,.5*ge.domElement.height*Math.abs(de.projectionMatrix.elements[5])));hn.update(de),Xi.update(de),ts.update(de);try{St.prepare(ye,de,_l(He,ye,de,{without:E()}).now.filter(A=>A!==zt.insects.mesh&&A!==zt.insects.wings),El(ge,ye,Fn.light)).then(()=>{Me.ahead=performance.now()},A=>console.warn("shaders ahead",A))}catch(A){console.warn("shaders ahead",A)}Me.askedAhead=performance.now();try{await l()}catch(A){console.error("meadow",A),pn("The meadow could not load.");return}{let A=await Ra(z,"the grass along the walk");A&&(S&&A.dampRoots(S,st),[o&&A.wallFoot(st,bt,o,he,!0,gf.map(G=>G.foot)),S&&A.rootGrass(S,st,bt,he),Ke&&A.campGrass((G,P)=>Ke?.ground(G,P)??st(G,P),bt,he,Ze&&{image:Ze.tex.image,box:Ze.uniforms.uGroundBox.value})].forEach((G,P)=>{G&&(Mo(G.material,ct,Ne,kt,{turf:!0}),ye.add(G),Dt.push(G),Xi.add(G),At.add(G,jr(G,le)),he&&P&&Qt.push(G))}));for(let B of A?[A.lipGrass]:[]){let G=B(st,bt,Ze.wear,(P,V,U)=>Ns(P,V,o,Ke?.footprint)<U,he);Mo(G.material,ct,Ne,kt,{turf:!0}),ye.add(G),Dt.push(G),At.add(G,.2),Qt.push(G)}}if(jo=await Ra(k,"the flowers by the door")){ji=jo.doorCorner(o,st,he,()=>!!window.HOUSE_WALK?.ajar);let[A]=ji.meshes;rr(A.material,"cut"),ye.add(A),Dt.push(A),We&&(window.CORNER=ji),Ki=jo.meadowDrifts(st,A.material,{light:he,local:o,camp:Ke?.footprint});let[B]=Ki.meshes;ye.add(B),Dt.push(B),We&&Object.assign(window,{DRIFTS:Ki,FLOWERS:jo.flowersStanding}),await Promise.race([dt(()=>import("./perches-D2DDXZT3.js"),"where a butterfly sits").then(G=>G.flowersFor(zt,jo.flowersStanding(),bt,vt.t,vt.gust)).catch(G=>console.warn("no bee sits on the flowers",G)),new Promise(G=>setTimeout(G,1500))])}let M=await p;Ke&&M&&(hn.add(Ke.picnic),hn.add(Ke.seat)),await On(),hn.update(de),Xi.update(de),ts.update(de);let T=E(),R=_l(He,ye,de,{hides:ma?.from(de.position)?(A,B)=>!B.userData.houseWarp&&ma.hides(A):null,boxes:A=>At.boxesNow(A),without:T});try{await St.prepare(ye,de,R.now,El(ge,ye,Fn.light))}catch(A){console.warn("compileAsync",A)}Me.compiled=performance.now();let D=[];if(Ml(ye,A=>{!A.isDataTexture&&!A.isVideoTexture&&!A.isCubeTexture&&A.version&&A.image?.width&&A.image?.height&&A.image.complete!==!1&&D.push(A)}),await N1(ge,D,A=>wt({type:"stage",stage:"warming",frac:.415+.15*A})),Me.uploaded=performance.now(),Me.programs=await C1(ge,On),Me.bindings=performance.now(),!ke.has("capture")){let A=h.filter(B=>B.visible&&!B.isSkinnedMesh&&!B.geometry.userData.dynamic&&!Array.isArray(B.material)&&B.geometry.attributes.position?.count>=16e3);if(A.length){let B=G=>wt({type:"stage",stage:"warming",frac:.565+.185*G});await Gs(He,ge,ye,new jn,A,"island",null,B).catch(G=>console.warn("island staging",G))}}Me.staged=performance.now(),wt({type:"stage",stage:"warming",frac:.75}),document.hidden||await new Promise(A=>requestAnimationFrame(A));let L=performance.now();T0(),Me.warm=[Math.round(performance.now()-L)],wt({type:"stage",stage:"warming",frac:.94});let F=P1(ge.getContext());if(Ie.pending){let A=Ie.pending,B=await Ie.prepare(A);Ie.pending=null,ye.add(B),Dt.push(B),B.receiveShadow=!0,B.castShadow=!he,he&&(Qt.push(B),A.castShadow=!0),ir&&(B.userData.lod.fine=Ie.levels),ke.has("fulldetail")||(ir||W2).add(B);let G=eu(V=>Mo(V,ct,Ne,kt));if(await St.prepare(ye,de,[G]),ye.add(G),Dt.push(G),hn.add(G),he&&(G.castShadow=!1,Qt.push(G)),he){let V=ou(B);ye.add(V),Qt.push(V)}let P=A.userData.lodPending;if(P&&vn){A.userData.lodPending=null;for(let U of["near","far"])P[U]&&(P[U]=Ie.posts(P[U]));let V=ke.has("fulldetail")?null:P.fine?.map(({error:U,index:Q})=>({error:U,index:Ie.posts(Q)}));A.userData.lod={near:P.near,far:P.far,on:"near",...V&&{fine:V}},A.geometry.setIndex(P.near),vn.add(A),V&&ir?.add(A)}}await F,wt({type:"stage",stage:"warming",frac:1}),await On(),Me.warmed=performance.now(),kl(ye,ge,ha),setTimeout(()=>kl(ye,ge,ha),15e3),Me.ready=performance.now(),setTimeout(()=>vu(ge,ro?512:1024).catch(A=>console.warn("the bark",A)).then(()=>(Me.bark=performance.now(),zt.sow().then(A=>O1(ge,[...R.later,A].filter(Boolean),B=>St.prepareOne(B,ye,de))))).then(A=>{Me.allPrograms=[A,performance.now()]},A=>console.warn("later shaders",A)).then(()=>T.length&&Gs(He,ge,ye,new jn,T,"far off")).then(()=>bu(ge,ro?512:1024)).catch(A=>console.warn("the close tiles",A)).then(()=>{Me.tiles=performance.now()}),250),!ke.has("capture")&&!navigator.connection?.saveData&&setTimeout(()=>{let A=document.querySelector("meta[name=rooms]")?.getAttribute("content");A&&!ke.has("src")&&document.head.append(Object.assign(document.createElement("link"),{rel:"modulepreload",href:A,fetchPriority:"low"}))},4e3),Ke&&Ke.layout&&Xc("setCamp",Ke.SEAT,Ke.layout),fg(),Ke&&M&&dt(()=>import("./host-7CLXKMFK.js"),"the fishing seat").then(({createSeat:A})=>{it=A({renderer:ge,camera:de,scene:ye,station:Ke,sea:po,pano:qt.panoTex,warm:B=>St.prepare(ye,de,B),hours:()=>ho,moving:B2,lens:(B,G,P)=>{_0.hold=1-B,de.near=1.5+(P-1.5)*B,de.fov=Nt.fov0+(G-Nt.fov0)*B,il()},onChange:B=>{zt.setQuiet(B),B?Ao.releaseMovement():Ao.syncFromCamera()}}),it&&Qt.push(it.root),We&&(window.FISHSEAT=it),it&&ke.get("fish")==="seat"&&it.sit()}).catch(A=>console.warn("the fishing seat did not load",A)),Ke&&We&&(window.STATION=Ke);let O=(A,B)=>Math.round(Me[B]-Me[A]);console.info(`load: fetch ${O("t0","fetched")} ms, parse ${O("fetched","parsed")} ms, build ${O("parsed","visited")} ms, finish ${O("visited","ready")} ms (warm-up included)`),window.T_LOAD=Me,i0=!!pa;let H=pa&&await zd(pa,{lookat:Zi,house:Oe,hours:k0});i0=!1;let C=document.getElementById("loading");if(C.style.opacity=0,setTimeout(()=>C.remove(),700),wt({type:"ready"}),X2.ready(),xa.ready(),H&&pa.bench&&Ge.sit(!0),We&&ke.get("off")){let A=new Set(ke.get("off").split(","));if(A.has("post")&&Y2(!1),A.has("mirror")&&(Pe.noMirror=!0),A.has("shadow")&&(ge.shadowMap.enabled=!1),A.has("meadow"))for(let{mesh:B}of en)B.visible=!1;A.has("tree")&&ye.traverse(B=>{B.isMesh&&B.geometry.attributes._tree_id&&(B.visible=!1)}),A.has("water")&&po&&(po.visible=!1),console.info("off: "+[...A].join(", "))}if(dt(()=>import("./fish-body-CPSI33IN.js"),"the fish").then(({fishGeometry:A})=>zt.leap.setBody(A())).catch(A=>console.warn("the fish did not load; none leaps",A)),v){for(let A of v)At.has(A.o)&&(A.corners=A.positions.slice());Me.lightenPending=!0,Kh(v,{workerUrl:new URL("./simplify-worker.js?v="+mo,import.meta.url).href,ratio:0,later:os.add,fine:{errors:n2,moving:[Ie.mesh,Ie.pending]}}).then(A=>{Me.mirrorFar=A;for(let B of v)B.o.userData.lod&&(Ii.add(B.o,n2.at(-1)),os.add(()=>N2.add(B.o))),B.corners&&(At.levelsOf(B.o,B.corners),B.corners=null);console.info("mirror levels (desktop): "+A.map(B=>`${B[0]} ${B[1]} -> ${B[2]}`).join("; ")+` in ${A[0]?A[0][3]:0} ms`)},A=>console.warn("mirror levels failed; the mirror keeps every triangle",A)).then(()=>{let A=Oi(Zr(ye,Gc,B=>!x(B)||y.some(G=>G.o===B)).filter(B=>B.geometry.attributes.position.array));return jc([...y,...A].map(B=>({...B,attributes:[]})),{errors:Gh,workerUrl:new URL("./simplify-worker.js?v="+mo,import.meta.url).href,each:B=>{At.has(B.o)&&At.levelsOf(B.o,B.positions),B.o.userData.lod.fine&&Ii.add(B.o)}})}).then(A=>{Me.lake=A,console.info("the lake's levels (desktop): "+A.map(B=>B.join(" ")).join("; ")+` in ${A.ms} ms`)},A=>console.warn("no levels for the lake; it keeps every triangle",A)).finally(()=>{Me.lightenPending=!1})}let q=()=>{if(!Jr)return;let A=Zr(ye,1500,B=>g(B)||Jr.some(G=>G.o===B)).filter(B=>B.geometry.attributes.position.array);jc([...Jr,...$c(A)],{workerUrl:new URL("./simplify-worker.js?v="+mo,import.meta.url).href,each:B=>{B.o.userData.lod.fine&&os.add(()=>ir.add(B.o)),At.has(B.o)&&At.levelsOf(B.o,B.positions)}}).then(B=>{Me.eyeLevels=B,console.info("eye levels (phone): "+B.map(G=>G.join(" ")).join("; ")+` in ${B.ms} ms`)},B=>console.warn("no eye levels; the near ones stay",B))};if(Vo?.length||q(),Vo&&Vo.length){Me.lightenPending=!0;let A=(Ie.mesh||Ie.pending)&&(Ie.mesh||Ie.pending).geometry;jh(Vo,w,{workerUrl:new URL("./simplify-worker.js?v="+mo,import.meta.url).href,far:{ratio:.04,error:.4},keep:new Set([A])}).then(B=>{Me.lightened=B;for(let G of Vo)G.userData.lod&&(os.add(()=>vn.add(G)),At.levelsOf(G));console.info("lightened (phone): "+B.map(G=>`${G[0]} ${G[1]} -> ${G[2]} near / ${G[3]} far tris`).join("; ")+` in ${B[0]?B[0][4]:0} ms`)},B=>{console.warn("lightening failed; the phone keeps every triangle",B),Ha(ye,new Set([(Ie.mesh||Ie.pending)&&(Ie.mesh||Ie.pending).geometry]))}).finally(()=>{Me.lightenPending=!1,Me.lighten=performance.now(),q()})}if(Ro.readyAt||(Ro.readyAt=performance.now()),he){let A=new Lt,B=new Le,G=new go;Ie.seen=()=>{let P=Ie.mesh;return!P||P.castShadow||!P.visible?!!P&&P.castShadow:(P.geometry.boundingSphere||P.geometry.computeBoundingSphere(),G.copy(P.geometry.boundingSphere).applyMatrix4(P.matrixWorld),G.radius+=1,B.multiplyMatrices(de.projectionMatrix,de.matrixWorldInverse),A.setFromProjectionMatrix(B),A.intersectsSphere(G))}}ke.get("tier")==="phone"&&Do.wholeLadder()})()},e=>{Cs(t0),console.error("island_world.glb failed to parse",e),pn("The island could not load.")});var K2=!0,St=_h({renderer:ge,samples:We&&+ke.get("msaa")||(he&&!w0?4:2),halfKuwahara:!1,lean:he});_2=!0;W1(St.target);zt.overPost({renderer:ge,post:St});We&&(window.POST=St);var X2=ph({renderer:ge,scene:ye,extraTextures:ha,build:mo,overlay:ke.has("stats"),tier:()=>({memory:he,touch:document.body.classList.contains("touch"),applied:Ro.applied,ladderOn:Ro.on}),load:()=>Me,targets:()=>{let e=ge.domElement,t=[{name:"canvas",w:e.width,h:e.height,bpp:8}];if(t.push(...St.targets()),po){let n=po.getRenderTarget();t.push({name:"mirror",w:n.width,h:n.height,bpp:8})}return Fn.light&&Fn.light.shadow.map&&t.push({name:"shadow",w:Fn.light.shadow.mapSize.x,h:Fn.light.shadow.mapSize.y,bpp:8}),as.cache&&t.push({name:"shadow cache",w:as.cache.width,h:as.cache.height,bpp:8}),t}});matchMedia("(prefers-reduced-motion: reduce)").matches&&(vt.on=!1);L2();function Y2(e){K2=e}var{SUN:Fn,placeSun:Rg,setLiveLight:Q2,updateShadowMapSize:Ag,updateShadowUniforms:Dg}=Bh({scene:ye,oilSun:ct,plasterLive:kt,visibleSunOn:b0,shadow:Ne,knobs:Pe}),as=Mf({renderer:ge,light:Fn.light,knobs:Pe,on:Ne.on,near:Ne.near,lite:Ne.lite.value>.5});We&&(window.SHADOW_CACHE=as);{let e=ge.shadowMap,t=e.render,n=Ht,o=new ze,a=n.uBranch.value.map(()=>new ze);e.render=function(...s){if(!(he&&Pe.shadowHold&&Pe.shadowEveryFrame!==!0)||!this.autoUpdate&&!this.needsUpdate)return t.apply(this,s);let r=n.uFlutter.value,i=[je.heave.value,je.roll.value,je.pitch.value];o.copy(n.uTrunk.value),n.uTrunk.value.set(0,0),n.uBranch.value.forEach((d,h)=>{a[h].copy(d),d.set(0,0)}),n.uFlutter.value=0,je.heave.value=je.roll.value=je.pitch.value=0;try{return t.apply(this,s)}finally{n.uTrunk.value.copy(o),n.uBranch.value.forEach((d,h)=>d.copy(a[h])),n.uFlutter.value=r,[je.heave.value,je.roll.value,je.pitch.value]=i}}}if(We){let{installDevPanel:e}=await import("./dev-panel-STLPR57B.js");await e({Vector3:K,MathUtils:lo,camera:de,FLY:Nt,setCamMode:T2,restoreHero:E0,LOOKAT:Zi,HOME_DROP:M2,postMat:St.material,Wind:rs,WIND:vt,placeSun:Rg,HORIZON:_0,applyHorizon:il,COLLIDE:uo,groundY:st,windowVariants:ui,TERRAIN_PROFILE:ur,setPainterly:Y2,setLiveLight:Q2,VISIBLE_SUN:ls,BUILD:mo})}var Hg=document.getElementById("fps"),Zc=0,Jc=performance.now(),ua=performance.now(),fa=0,es=0,sr=ro;for(let e of["pointerdown","pointermove","touchstart","keydown","wheel"])addEventListener(e,()=>{ua=performance.now()},{passive:!0});var i2=0,Ui=performance.now(),e0=new K;function Z2(){if(!Oe.door||Oe.state==="ready"||Oe.pending||ke.has("nohouse"))return;de.getWorldDirection(e0);let e=!1;for(let t of Oe.doors){let n=t.x-de.position.x,o=t.z-de.position.z,a=Math.hypot(n,o);a>30||Math.abs(de.position.y-t.y)>3||(Oe.state==="idle"&&a<20&&Oe.prefetch(),a<4.5&&n*e0.x+o*e0.z>.35*a&&(e=!0))}Oe.byDoor=e,e?No().show(Oe.state==="failed"?"try again":Df.in,()=>{Nt.on||T2("fly"),Ao.releaseMovement(),Oe.pending=!0,No().show("0%",null),Oe.state==="failed"&&(Oe.state="idle"),Oe.load()}):No().hide()}var Vi=F1(ge.getContext()),l2={position:new K,rotation:new xt,projection:new Le,w:0,h:0,remember(){this.position.copy(de.position),this.rotation.copy(de.quaternion),this.projection.copy(de.projectionMatrix),this.w=ge.domElement.width,this.h=ge.domElement.height},unchanged(){return this.w===ge.domElement.width&&this.h===ge.domElement.height&&this.position.distanceToSquared(de.position)<1e-8&&1-Math.abs(this.rotation.dot(de.quaternion))<1e-10&&this.projection.equals(de.projectionMatrix)}};ge.setAnimationLoop(I1(e=>{if(!Me.ready||i0)return;let t=window.SCROLL;if(t?.busy&&(ua=performance.now(),t.inside)){es=fa=0,Ui=ua,t.frame(e);return}let n=Vi.ready(),o=performance.now(),a=Oe.pending&&Oe.state==="loading";if(a&&(No().show(Math.min(99,Math.round(100*Oe.progress))+"%",null),(!n||!Do.resizePending)&&l2.unchanged()&&(Vi.slow||Oe.view?.covered(de)))){es=fa=0,Ui=o;return}(Ao.active()||it&&it.moving)&&(ua=o);let s=!(it&&it.busy)&&!ho?.busy&&!tl?.day.on&&o-ua>(sr?2e4:2e3),r=Pe.dragFps!==!1&&o-ua<400,d=s&&window.HOUSE_WALK?.cat?.inAction()?sr?1e3/30:1e3/60:sr?1e3/20:1e3/30,h=a?1e3/12:s?d:sr&&!r?1e3/30:0;if(We&&(window.__rest={idle:s,minInterval:h,sinceInput:Math.round(o-ua),touch:sr}),e>0||(e=o),h||(fa=0),h){if(e<fa-4)return;fa=e-fa>h?e+h:fa+h}let m=performance.now(),c=es?e-es:m-Ui;es=e;let f=c/1e3,l=Math.min(f,1/15),u=Math.min(f,.1);Ro.on&&Ro.readyAt&&m-Ro.readyAt>3e3&&!s&&!a&&Do.tierStep(c,m,sr?40:20),Ro.readyAt&&X2.frame(c),Ui=m,vt.on&&(i2+=l,rs.step(l),bt.step(l),Ht.step(l),Ie.step(l)),vt.t.value=i2,qt.update(u),zt.parts.flock.others=Ge.state!=="free"||!!ho?.busy,zt.update(u),el?.update(u),n&&J2(),it&&it.busy?it.tick(u):(Nt.on?A2(u):D2(u),Z2(),Ge.tick(u)),l0.step(),ho?.tick(u),tl?.tick(u,Ge.place?Ge.state:"free"),Ji.update(de.position,m/1e3),m-Jc>=500&&(Hg.textContent=`${Math.round(Zc*1e3/(m-Jc))} fps \xB7 wind ${rs.U.toFixed(1)} m/s`,Zc=0,Jc=m),!Nt.on&&!(it&&it.busy)&&(S0.update(),R2(null)),it&&it.near(de.position),dg(),n&&(Zc++,T0(e),t?.busy&&t.after(l),Oe.state==="loading"||Oe.state==="idle"&&Oe.byDoor?(l2.remember(),Vi.submitted()):Vi.clear())}));var $i=!0,c2=-1,f2=0,p0=0;function J2(){Do.resizeForFrame()&&(de.aspect=innerWidth/innerHeight,Nt.fov0=z2(de.aspect),it?.busy||(de.fov=Nt.fov0),il(),Ge.refit())}function T0(e=performance.now()){Do.resizePending&&J2(),window.HOUSE_WALK?.cat?.advance(e),p0++,os.look(de);let t=.5*ge.domElement.height*Math.abs(de.projectionMatrix.elements[5]),n=ss.update(Math.hypot(de.position.x-Ht.cx,de.position.z-Ht.cz),t);if(ol?.update(de,ge),ss.main(),O2?.update(de),he){let r=vn.update(de),i=performance.now();(Pe.shadowHold&&Pe.shadowEveryFrame!==!0?r||as.stats.away||Math.abs(n-c2)>.05||i-f2>4e3:Pe.shadowEveryFrame!==!1||(p0&1)===1)&&($i=!0,c2=n,f2=i),ge.shadowMap.autoUpdate=!1,ge.shadowMap.needsUpdate=$i,$i=!1}hn.update(de)&&($i=!0),Pe.eyeLevel!==!1&&(N2||ir)?.eye(de,t,Pe.eyePx),Xi.update(de),ts.update(de),W2.update(de),Pe.insectSight!==!1?zt.insects.look(de):zt.insects.show(),ji?.update(de,t),Ki?.update(de,t),gn&&(gn.swell.want=Ge.place?.swell&&(Ge.state==="seated"||Ge.state==="in")?1:0),gn&&gn.updateCamera(de,Cn.level,it?.busy,it&&Ke.SEAT),Ag(),Dg(),$d(vt.t.value),nl.value=Pe.lodOff?0:1,Pe.mirrorKeep!==void 0&&(z0.value=Pe.mirrorKeep),Sl(de,1,nl.value>=.5,Pe.lodRangeOff),lr?.update(de,ge);let o=window.HOUSE_WALK,a=(o?o.byClosedWall:Oe.byDoor)&&Pe.doorView!==!1&&Oe.view,s=Pe.roomView!==!1&&o?.windows;o?.glass?.draw(de,Pe.glass!==!1);try{let r=Pe.sightLines===!1?null:c0;a&&a.begin(de,po,en,r),s&&s.begin(de,o.doors,ge.shadowMap,Dt,po,en,Pe.roomInMirror?null:Qt,Pe.roomRanges!==!1,r,Oe.view,Pe.storeys!==!1?o.storeys:null),Pe.turfCut!==!1&&lr?.cut(E2(de)),K2?St.render(ye,de,Pe):ge.render(ye,de)}finally{rg(),s&&s.end(),a&&a.end()}}window.RENDER_ONCE=T0;We&&(window.BODIES=At);window.STEP=e=>{Nt.on?A2(e):D2(e),Z2()};window.HOUSE=Oe;u2();
