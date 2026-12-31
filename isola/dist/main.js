import{a as ni,b as Zl,c as au,d as ru}from"./chunk-MRA35ASZ.js";import{a as Qs}from"./chunk-EPTKEVQR.js";import{a as b1,c as _1,d as Z1,f as gu}from"./chunk-PSSAIR6G.js";import{d as pu}from"./chunk-JWRHVVCA.js";import{b as $u,c as ju}from"./chunk-AAEIPFEF.js";import{a as gn,b as Q1,c as J1,d as eu,e as tu,f as ou,i as nu,j as wu}from"./chunk-AQC5GJO2.js";import{A as vu,B as Or,D as xu,a as D1,b as mo,f as su,h as iu,i as lu,k as cu,n as fu,o as uu,s as jn,t as yn,u as ai,v as mu,w as du,x as hu,y as si}from"./chunk-6SI65CHZ.js";import{A as Mu,B as e0,C as ku,D as zu,E as Lu,F as t0,G as Tu,H as Au,I as Ru,J as mi,M as Du,Q as Nu,R as Bu,S as Hu,U as Wu,W as Za,X as Vu,Y as a0,Z as hi,_ as r0,b as z1,c as L1,d as mt,e as N1,f as B1,g as wn,h as Xa,i as Ya,j as ti,l as oi,m as ri,n as yu,o as bu,p as ii,q as li,r as _u,s as ci,t as bn,u as Ql,v as Su,w as Jl,x as fi,y as ui,z as Eu}from"./chunk-BYPARLYX.js";import{b as Pu,d as Ou,f as di,g as Cu,h as Fu,i as o0,j as n0,k as Iu,l as qu,m as Gu,n as Uu}from"./chunk-S4TO55OX.js";import{a as xn,b as Ys}from"./chunk-VEGBX3Z5.js";import{a as Xl,b as ha,c as S1}from"./chunk-W2QW5VA4.js";import{a as xt,b as pa,c as E1,d as M1,e as k1}from"./chunk-FHT5FSEO.js";import{a as K1}from"./chunk-2XYARAY5.js";import{a as jl}from"./chunk-7BJK746O.js";import{B as q1,D as Pr,E as X1,F as Y1,G as Yl,a as Vl,b as n1,c as a1,d as r1,e as s1,f as uo,g as i1,h as l1,i as c1,j as f1,k as x1,l as da,m as g1,n as w1,o as y1,p as ja,q as Ka,r as Wr,s as W1,t as P1,u as O1,v as C1,w as F1,x as I1,y as Js}from"./chunk-ZXCNQBCT.js";import{e as G1,f as nt,g as U1,h as V1,i as ei,j as $1,k as j1}from"./chunk-IZMVNR3F.js";import{a as Us,b as Jo,c as Un,d as Vn,e as Vs,f as h1,g as p1,h as v1,k as $s}from"./chunk-Q3QU7X2A.js";import{a as $a,b as Hr,c as T1,d as Zs,e as A1,f as R1,g as Bo,j as Dt,m as H1,n as tn}from"./chunk-KM4HZ4M6.js";import{e as qa,i as Ga,j as Ua,m as Kl,n as d1}from"./chunk-KDEOCD3W.js";import{a as Re,b as Gn,c as ma,d as $l,e as u1,f as m1}from"./chunk-3U6JVE7L.js";import"./chunk-ILLF2WU5.js";import{a as No,c as Gs}from"./chunk-Z5SBSBY5.js";import{i as Xs}from"./chunk-JGX6IF5S.js";import{b as $n,c as Va,e as Rt,f as en,g as js,h as Ks}from"./chunk-LLQYM3Q5.js";import{a as Be}from"./chunk-ML3HZVJS.js";import{$ as Of,$a as Br,$b as o1,Aa as ao,B as no,Ca as ro,D as Fa,Da as Nr,E as Zo,Ea as ye,F as Bf,Fa as Ff,G as Ws,Ga as vt,H as Qo,Ha as $e,I as pn,Ia as Te,J as Hf,K as Wf,Ka as If,La as Et,Ma as qf,Na as Cs,Oa as Gf,Pa as $t,Q as Pf,Qa as Ao,Ra as Fs,Rb as Qf,Ta as Uf,Tb as Jf,Ua as Is,Va as qs,Wa as ua,Wb as e1,Xa as Vf,Ya as $f,Yb as t1,Za as Ro,_ as Ps,_a as jf,aa as Lo,c as Mf,db as Do,e as kf,fa as Os,fb as Kf,g as ut,ga as Dr,h as zf,i as Lf,ia as yo,ja as Me,l as Tf,oa as et,ob as Xf,p as Af,pa as vn,r as Rf,ra as It,rb as Yf,sa as K,ta as tt,u as Df,ua as To,v as Nf,va as Cf,w as Hs,wa as Le,wb as Zf,y as zo,ya as Ia}from"./chunk-JSTL4IB7.js";import"./chunk-WOT6VMZA.js";var Kn={board:41,ledge:42,brace:43,strap:45,pintle:46,nail:47,dog:48},Rx=[8685940,8292471,8555900,7898229,8884603],Dx={[Kn.ledge]:7633766,[Kn.brace]:7436387,[Kn.strap]:4931379,[Kn.pintle]:4076587,[Kn.nail]:7167307,[Kn.dog]:4931379};function Nx(e,t){let o=[e.z<0?e.z*e.z:0,e.z>0?e.z*e.z:0,e.x*e.x,e.y*e.y];return(o[0]*1+o[1]*.68+o[2]*(e.x>0?.84:.61)+o[3]*(e.y>0?t:.45))/Math.max(1e-6,o[0]+o[1]+o[2]+o[3])}function Ku(e,{pos:t,made:o,index:n},a,r){let s=new Float32Array(t.length),i=new K,h=new K,d=new K,v=new K,f=a%2?1:-1,p=[];for(let u=0;u<n.length;u+=3){let[l,b,y]=[n[u],n[u+1],n[u+2]];i.fromArray(t,l*3),h.fromArray(t,b*3).sub(i),d.fromArray(t,y*3).sub(i),v.crossVectors(h,d);for(let E of[l,b,y])s[E*3]+=v.x,s[E*3+1]+=v.y,s[E*3+2]+=v.z}for(let u=0;u<t.length/3;u++){let l=Math.round(o[u*3+2]);v.fromArray(s,u*3).normalize();let b=l===Kn.board?Rx[(Math.round(o[u*3])+(f===1?2:0))%5]:Dx[l]??5260085;p.push(e.point(new K().fromArray(t,u*3),b,Nx(v,l===Kn.board?1.23:1.06)))}for(let u=0;u<n.length;u+=3){let[l,b,y]=[p[n[u]],p[n[u+1]],p[n[u+2]]];r==="far"?e.farFace(l,b,y):e.face(l,b,y,void 0,!1)}}var Bx=Jo?[0,1]:[0,1,2,3];function Xu(e,t){if(![0,1,2,3].every(o=>t?.[`shutter_${o}`]&&t[`shutter_${o}_far`]))return!1;for(let o of Bx)Ku(e,t[`shutter_${o}`],o,"near"),Ku(e,t[`shutter_${o}_far`],o,"far");return!0}var{sin:Qa,cos:Cr,abs:Hx,PI:Yu}=Math,Fr={x:1.466,y:2.511,z:-8.026,pitch:.36},s0={x:[3.966,5.366],old:(e,t,o)=>(e>3.92&&e<4.01||e>5.32&&e<5.41)&&t>.64&&t<.87&&o>-8.09&&o<-7.8};function Zu(){let e=Gs({lod:!0}),t=5260085,o=8743241;function n(s,i,h,d,v,f,p,u=0){let l=[];for(let y of[-1,1])for(let E of[-1,1])for(let x of[-1,1]){let S=E*v*.5,w=x*f*.5;l.push(No(s+y*d*.5,i+S*Cr(u)-w*Qa(u),h+w*Cr(u)+S*Qa(u)))}function b(y,E,x,S,w){let m=e.point(l[y],p,w),g=e.point(l[E],p,w);e.face(m,g,e.point(l[x],p,w),e.point(l[S],p,w))}b(0,2,4,6,1),b(1,5,3,7,.68),b(0,1,2,3,.61),b(4,6,5,7,.84),b(2,3,6,7,1.23),b(0,4,1,5,.45)}let a=[8685940,8292471,8555900,7898229,8884603];if(!Xu(e,da.value))for(let s of Jo?Vl.slice(0,1):Vl)for(let i of[-1,1]){let h=s+i*n1,d=l1(h);for(let v=0;v<5;v++){let[f,p]=c1(h,v),u=d+f,l=r1+p-f;n(h+(v-2)*a1,u+l*.5,(uo.back+uo.face)/2,.097,l,uo.back-uo.face,a[(v+(i===1?2:0))%5])}for(let v of s1){let f=d+v;n(h,f,(uo.face+uo.ledge)/2,2*i1,.079,uo.face-uo.ledge,7633766),n(h-i*.117,f,uo.iron+.0025,.31,.028,.005,t),e.tube(No(h-i*.257,f-.038,uo.face+.01),No(h-i*.257,f+.038,uo.face+.01),.011,.011,t,7);for(let p of[0,.19])e.blob(h-i*p,f,uo.iron-.002,.01,.01,.005,10059869,0,4)}}let r=Fr.x;for(let s of[-1,1]){let i=r+.643*s;n(i,2.33,-7.837,.063,.394,.081,6902584),n(i,2.449,-8.046,.058,.062,.47,8020550,-Fr.pitch),n(i,2.321,-8.036,.064,.063,.428,o,.56)}for(let s=0;s<10;s++){let i=r+(s-4.5)*.165,h=.011*Cr(s*1.35)-.016*Qa(s*Yu/9);n(i,Fr.y+h*.4,Fr.z,.163,.044,.598+.016*Qa(s*3),[8744275,9599835,9008734][s%3],-Fr.pitch)}n(r,2.373,-8.289,1.683,.079,.054,7757896),n(r,2.417,-8.302,1.695,.019,.058,10127725);for(let s of s0.x){n(s,.706,-7.806,.062,.3,.052,6046258),n(s,.836,-7.964,.056,.04,.3,6703670);let i=7,h=.021,d=[];for(let v=0;v<=i;v++){let f=v/i*Yu/2,p=.232,u=.594+p*Qa(f),l=-7.826-.25*(1-Cr(f)),b=No(0,.25*Qa(f),p*Cr(f)).normalize(),y=.019+.007*Hx(2*v/i-1);d.push([-1,1].map(E=>[-1,1].map(x=>No(s+x*h,u+E*y*b.y,l+E*y*b.z))))}for(let v=0;v<i;v++){let[f,p]=[d[v],d[v+1]],u=6440757,l=.62+.4*v/i,b=(y,E,x,S,w)=>e.face(e.point(y,u,w),e.point(E,u,w),e.point(x,u,w),e.point(S,u,w));b(f[0][0],f[0][1],p[0][0],p[0][1],1.25-l*.5),b(f[1][1],f[1][0],p[1][1],p[1][0],l),b(f[0][1],f[1][1],p[0][1],p[1][1],.88),b(f[1][0],f[0][0],p[1][0],p[0][0],.88)}}return e.finish("Weathered shutters and rain board")}var Wx={get value(){let e=Math.abs(en.value-.5);return e<.12?1:e>.2?0:(.2-e)/.08}},Px=`
varying highp vec4 vCloth; varying highp vec4 vSewn; varying vec3 vFold, vAcross, vDown;
float wHash(vec2 p) { p = fract(p * vec2(.1031, .1030)); p += dot(p, p.yx + 33.33); return fract((p.x + p.y) * p.x); }
float wNoise(vec2 p) { vec2 i = floor(p), u = fract(p); u = u * u * (3. - 2. * u); return mix(mix(wHash(i), wHash(i + vec2(1., 0.)), u.x), mix(wHash(i + vec2(0., 1.)), wHash(i + 1.), u.x), u.y); }
float wBand(float v, float at, float half_, float px) { return clamp((half_ - abs(v - at)) / max(px, .0002) + .5, 0., 1.) * min(1., 2. * half_ / max(px, .0002)); }
${_1}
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
`,Ox="-.04, .58",Cx=".85",Fx=".34",Ix=".6",Qu=".34",qx=1,Gx=25*5e-4,Ux=`
uniform float uWashNight, uWashGold, uWashDeep;

vec3 wHeld() { return wIs(2.) ? vec3(.040, .430, .92) : wIs(3.) ? vec3(.030, .570, .70) : wIs(4.) ? vec3(.025, .545, .50) : wIs(5.) ? vec3(.074, 1.115, 1.08) : wIs(6.) ? vec3(.030, .370, .90) : wIs(7.) ? vec3(.030, .630, .74) : vec3(.055, .285, .90); }
float wWide() { return wIs(2.) ? .47 : wIs(3.) ? .62 : wIs(4.) ? .57 : wIs(5.) ? 1.18 : wIs(6.) ? .40 : wIs(7.) ? .66 : .415; }
vec3 washingLight(vec3 col, vec3 n, vec3 look, vec3 sun, float lit) {
  if (vCloth.w > 1.5) lit = mix(lit, 1., uWashNight);

  float face = vSewn.w > .5 ? 1. : -1.; n = normalize(n);
  if (vCloth.w > 1.5) { vec3 T = vAcross - n * dot(n, vAcross); T *= inversesqrt(max(dot(T, T), 1e-8)); vec3 B = vDown - n * dot(n, vDown) - T * dot(T, vDown); B *= inversesqrt(max(dot(B, B), 1e-8));
    n = normalize(n + face * ${1.27*qx} * (vFold.x * T + vFold.y * B)); }
  float f = smoothstep(-.12, .8, dot(n, sun)) * lit; if (vCloth.w < 1.5) return col * (.80 + .28 * f) * mix(.86, 1., smoothstep(0., .85, f));
  vec2 p = vCloth.xy; vec3 along = vec3(.97815, 0., .20791); if (!gl_FrontFacing) n = -n; float px = length(fwidth(p)), dyed = wIs(2.) || wIs(6.) ? 1. : 0., facing = dot(n, sun), side = sign(dot(sun, along));


  float own = vCloth.w; vec3 held = wHeld(); float h = held.z, hem = vSewn.x; vec3 toEye = n; if (dot(toEye, look) > 0.) toEye = -toEye;
  float turn = dot(toEye, along) * side, plane = smoothstep(-.4, .4, turn), fa = dot(toEye, sun);
  float shade = (1. - smoothstep(${Ox}, fa)) * ${Cx}, deep = (1. - smoothstep(-.16, .34, fa)) * smoothstep(-.70, -.10, fa) * ${Fx};

  float stood = vFold.z * face * ${(127*Gx).toFixed(4)}, hollow = smoothstep(.06, .62, -stood), crest = smoothstep(.05, .40, stood); shade = max(shade, hollow * ${Qu} * mix(1., .38, dyed) * (own < 2.5 || own > 7.5 ? .35 : 1.));
  vec3 high = mix(vec3(1.205, 1.160, 1.095), vec3(1.15, 1.14, 1.08), dyed), low = mix(vec3(.605, .630, .880), vec3(.72, .63, .60), dyed), core = mix(vec3(.330, .320, .495), vec3(.50, .40, .42), dyed);

  float moonward = 1. - smoothstep(.0, .055, side > 0. ? wWide() - p.x : p.x); vec3 moon = mix(vec3(1.62, .93, .84), wIs(6.) ? vec3(1.62, 1.00, 1.02) : vec3(1.22, .84, 1.60), dyed); moon *= mix(vec3(1. + .20 * moonward), vec3(.43, .57, .88) * (1. + .70 * moonward), uWashNight * uWashDeep);
  high = mix(high, moon, uWashNight); low = mix(low, moon * vec3(.70, .76, .86), uWashNight); core = mix(core, moon * vec3(.43, .50, .62), uWashNight);
  vec3 c = col * mix(mix(high, low, shade * mix(1., .9, dyed)), core, deep);
  c *= mix(vec3(.80, .84, .96), vec3(1.), lit) * (1. + .07 * crest * ${Qu});

  if (own > 3.5 && own < 5.5) { float W = wWide(), wob = .0035 * sin(p.y * 23. + own) + .0015 * sin(p.y * 71. + 2. * own), dx = p.x - .5 * W + wob, dq = min(abs(p.x - .25 * W - wob), abs(p.x - .75 * W + wob)), dy = p.y - .5 * h + .0035 * sin(p.x * 19. + own) + .0015 * sin(p.x * 67.), wpx = max(.0030, px * 1.4);
    float alongY = .35 + .65 * smoothstep(.25, .75, wNoise(vec2(p.y * 9., own))), alongX = .35 + .65 * smoothstep(.25, .75, wNoise(vec2(p.x * 9., own + 3.)));
    float fold = (exp(-pow(dx / wpx, 2.)) + (own > 4.5 ? .55 * exp(-pow(dq / wpx, 2.)) : 0.)) * alongY + .75 * exp(-pow(dy / wpx, 2.)) * alongX, lip = exp(-pow((dx - 2.2 * wpx * side) / (1.4 * wpx), 2.)) + .75 * exp(-pow((dy + 2.2 * wpx) / (1.4 * wpx), 2.));
    float far_ = 1. - smoothstep(.0015, .0045, px); c = mix(c, min(c, vec3(1.)) * vec3(.88, .88, .92), min(1., .50 * fold * far_)); c *= 1. + .05 * lip * far_ * (1. - shade); }

  for (int k = 0; k < 2; k++) { float lean = k == 0 ? 1. : -1.; vec2 d = p - vec2(k == 0 ? held.x : held.y, .036); float r = length(d);
    if (r < .10) { float a = atan(d.x * lean, max(d.y, 1e-4)), w = max(.05, px / max(r, .01)), drag = exp(-pow((a - .50) / (w + .07), 2.)) + .55 * exp(-pow((a - .92) / (w + .06), 2.));
      float bite = .55 * drag * smoothstep(.003, .012, r) * (1. - smoothstep(.03, .10, r)) * (1. - .4 * dyed) + .9 * (1. - smoothstep(.003, .011, length(d * vec2(1., 1.8))));
      c = mix(c, min(c, vec3(1.)) * vec3(.80, .81, .86), min(1., bite)); } }
  float foot_ = smoothstep(.70, 1., p.y / h); c *= mix(vec3(1.), vec3(.97, 1.02, .90), foot_ * (.35 + .65 * shade) * (1. - dyed));

  float through = mix(smoothstep(.02, .62, -fa), smoothstep(-.10, 1., -fa), ${Ix}) * lit * (1. - .45 * (1. - smoothstep(.0175, .0205, hem))) * (wIs(3.) || wIs(6.) || wIs(7.) ? .72 : wIs(2.) || wIs(8.) ? .80 : 1.) * (.50 + .30 * smoothstep(.45, 1., p.y / h) + .16 * smoothstep(.10, .45, abs(n.y)));
  c *= mix(vec3(1.), mix(vec3(1.72, 1.58, 1.34), vec3(1.60, 1.66, 1.12), foot_ * .7) * mix(1., .80, shade) * mix(.80, 1., plane), through * (1. - uWashNight));

  c *= mix(vec3(1.), own < 2.5 ? vec3(.92, .90, 1.10) : dyed > .5 ? vec3(.70, .92, 1.55) : mix(vec3(.76, .80, 1.42), vec3(.80, .875, 1.42), plane), uWashGold);
  return c;
}
`;function Ju(e){let t=e.onBeforeCompile,o=e.customProgramCacheKey?.bind(e);return e.onBeforeCompile=(n,a)=>{t?.call(e,n,a),n.uniforms.uWashNight=Rt,n.uniforms.uWashGold=Ks,n.uniforms.uWashDeep=Wx,n.vertexShader=`attribute vec4 aCloth, aSewn; attribute vec3 aFold, aAcross, aDown; varying highp vec4 vCloth; varying highp vec4 vSewn; varying vec3 vFold, vAcross, vDown; 
`+n.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vCloth = vec4(aCloth.w < 1.5 ? (modelMatrix * vec4(position, 1.)).xyz : vec3(aCloth.xy * ${1e-4}, length(normal) - 1.), aCloth.w); vSewn = vec4(aSewn.xyz * ${1e-4}, aSewn.w); vFold = aFold; vAcross = aAcross; vDown = aDown;
 if (dot(transformedNormal, transformedNormal) < 1e-8) transformedNormal = vec3(0., 1., 0.);
 if (aCloth.w < 1.5 && vCloth.y < 1.17) { transformed.y -= .12 / length(modelMatrix[1].xyz); vCloth.y -= .12; }`),n.fragmentShader=Px+Ux+n.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
 diffuseColor.rgb = washed(vCloth, vSewn);`)},e.customProgramCacheKey=()=>(o?o():"")+"-washing-cut",e}var{sin:va,cos:Ja,PI:nm,min:am,max:rm,asin:Vx}=Math,i0=nm*2,$x=(e,t,o)=>{let n=am(1,rm(0,(o-e)/(t-e)));return n*n*(3-2*n)},xa={head:.046,crotch:.0066,foot:-.07,r:.0086,nip:.0032},em=(e,t,o)=>[xt.mid[0]+e*xt.along[0]+(t+xt.off)*xt.across[0],o+pa(e),xt.mid[1]+e*xt.along[1]+(t+xt.off)*xt.across[1]],tm=0,om=1,jx=2,Kx=3;function Xx(){let e=Xs(),t=xa.r,o=s=>{let i=s?13:6;E1.forEach(([v,f,p],u)=>{e.id=u;let l=1+.05*va(u*5.1),b=Ja(f),y=va(f),E=Ja(p),x=va(p);e.shift=([m,g,M])=>{let _=m*b-M*y,k=m*y+M*b;return em(v+_,g*E-k*x,g*x+k*E+pa(v)-pa(v+_))};let S=xa.head*l,w=s?[[S,1e-4],[S-6e-4,.004],[S-.0024,.0073],[S-.0054,.0094],[S-.0086,.0098],[S-.0118,.0088],[S-.0142,.007],[S-.0162,.0064],[S-.0184,.0067],[S-.022,.008],[.019,t],[.015,t],[xa.crotch,t]]:[[S,1e-4],[S-.004,.0088],[S-.01,.0096],[S-.016,.0064],[xa.crotch,t]];e.net(w.length-1,i,(m,g,M,_)=>{let[k,z]=w[_],c=m*i0;e.put([z*Ja(c),z*va(c),k],m,k,tm)}),s&&e.net(3,i,(m,g,M,_)=>{let k=m*i0,z=t+[2e-4,.001,.001,2e-4][_];e.put([z*Ja(k),z*va(k),[.0108,.011,.0182,.0184][_]],m,_/3,jx)});for(let m of[-1,1]){let g=s?[0,.1,.3,.55,.78,.92,.975,1]:[0,.5,1],M=(_,k)=>{let z=xa.crotch+(xa.foot*l-xa.crotch)*_,c=t*(1-.1*_)*(_>.9?Math.sqrt(rm(.1,1-((_-.9)/.108)**2)):1),L=.004+.003*$x(.55,1,_),T=Vx(am(.94,.003/c)),A=T+(nm-2*T)*k;return[c*Ja(A),m*(L+c*va(A)-.003),z]};e.net(g.length-1,s?10:4,(_,k,z,c)=>e.put(M(g[c],_),.5+m*(.05+.4*_),M(g[c],_)[2],tm)),e.net(g.length-1,1,(_,k,z,c)=>e.put(M(g[c],_),_,M(g[c],_)[2],om)),s&&e.net(1,10,(_,k)=>{let z=M(1,_),c=M(1,.5);e.put(k?[0,(z[1]+c[1])/2,z[2]-8e-4]:z,_,k,om)})}}),e.shift=v=>v,e.id=20;let h=s?140:40,d=s?9:4;e.net(h,d,(v,f)=>{let p=xt.end*(2*f-1),u=v*i0;e.put(em(p,xt.r*Ja(u),xt.r*va(u)),v,p,Kx)})};o(!0);let n=e.index.length;o(!1);let a=e.mesh("","",null,"","").geometry,r=a.index.array;return{geometry:a,near:new ye(r.slice(0,n),1),far:new ye(r.slice(n),1)}}var Yx=`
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
`;function sm(e){let{geometry:t,near:o,far:n}=Xx(),a=new ro({side:ut,fog:!0});t.setIndex(o),t.computeBoundingSphere(),a.name="line-pegs",e(a);let r=a.onBeforeCompile,s=a.customProgramCacheKey.bind(a);a.onBeforeCompile=(h,d)=>{r.call(a,h,d),h.vertexShader=`attribute vec3 made; attribute float own; varying vec4 vPeg; varying vec3 vPegAt;
`+h.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vPeg = vec4(made, own); vPegAt = position;`),h.fragmentShader=`varying vec4 vPeg; varying vec3 vPegAt;
`+Yx+h.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
 diffuseColor.rgb = linePegs(vPegAt, vPeg);`)},a.customProgramCacheKey=()=>s()+"|line-pegs";let i=new Te(t,a);return i.name="The line and its pegs",i.castShadow=!0,i.receiveShadow=!1,i.userData.keepPainted=!0,i.userData.lod={near:o,far:n,on:"near"},i}var pi=.5,Xn=8;function Zx(e,t,o){let[n,a,r]=t,s=Array.from({length:Math.ceil((o-a)/pi)},()=>[]);for(let f=0;f<e.count;f++){let p=e.getY(f);if(p<=a||p>=o)continue;let u=e.getX(f),l=e.getZ(f);Math.hypot(u-n,l-r)<4&&s[Math.floor((p-a)/pi)]?.push(u,l)}let i=[],h=n,d=r,v=1;return s.forEach((f,p)=>{for(let u=0;u<4;u++){let l=[];for(let E=0;E<f.length;E+=2)Math.hypot(f[E]-h,f[E+1]-d)<v*1.45+.08&&l.push(f[E],f[E+1]);if(l.length<16)return;let b=E=>{let x=l.filter((S,w)=>w%2===E).sort((S,w)=>S-w);return(x[Math.floor(x.length*.03)]+x[Math.floor(x.length*.97)])/2};h=b(0),d=b(1);let y=[];for(let E=0;E<l.length;E+=2)y.push(Math.hypot(l[E]-h,l[E+1]-d));v=y.sort((E,x)=>E-x)[y.length>>1]}i.push([h,a+(p+.5)*pi,d,v])}),i}function im(e,t,o){let n=Zx(e,t,o);if(n.length<4)return null;let[a,r]=[n[0],n[n.length-1]];n.unshift([a[0],a[1]-1,a[2],a[3]*1.15]),n.push([r[0],r[1]+pi,r[2],r[3]*.8]);let s=[],i=[];return n.forEach(([h,d,v,f],p)=>{for(let u=0;u<Xn;u++){let l=u/Xn*Math.PI*2;if(s.push(h+f*Math.cos(l),d,v+f*Math.sin(l)),!p)continue;let b=(p-1)*Xn+u,y=(p-1)*Xn+(u+1)%Xn;i.push(b,b+Xn,y,y,b+Xn,y+Xn)}}),Qx("Trunk shade",s,i)}function lm(e){let t=new $e,{geometry:o}=e;t.setAttribute("position",o.attributes.position),t.setIndex(e.userData.lod.sun||e.userData.lod.far),t.boundingSphere=o.boundingSphere;let n=cm("Laundry shade",t);return n.userData.shadowDynamic=n.userData.dynamic=!0,n}function Qx(e,t,o){let n=new $e;n.setAttribute("position",new vt(t,3)),n.setIndex(o);let a=cm(e,n);return a.userData.shadowStatic=!0,a}function cm(e,t){let o=new Te(t,new ro({colorWrite:!1,depthWrite:!1,side:ut}));return o.name=e,o.castShadow=!0,o.layers.set(z1),o}function fm(e){return e.max.z-e.min.z>3?-1:e.max.z-e.min.z>e.max.x-e.min.x?3:e.max.y+e.min.y>4.9?1:e.min.z<-3.52?2:0}var um=`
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
`;var mm=`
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
`;var st={x:7.56,r:.038,hopper:{top:3.985,h:.215,w:.27},foot:1.428},dm=[st.hopper.top-st.hopper.h-.045,st.hopper.top-st.hopper.h-.045-1.83],dt=e=>e.toFixed(4),hm=`
  if(wallId==1.&&abs(along-${dt(st.x)})<.40&&h<${dt(st.hopper.top+.05)}){
    float dx=along-${dt(st.x)}, ax=abs(dx), soft_=max(.004,1.2*fwidth(along));

    W*=1.-.22*(1.-smoothstep(${dt(st.r)},${dt(st.r+.05)},ax))*step(${dt(st.foot)},h)*step(h,${dt(st.hopper.top-st.hopper.h)});

    float below=${dt(st.hopper.top-st.hopper.h)}-h, tongue=.15+.06*hwNoise(vec2(along*19.,1.3))-.06*below, run=step(0.,below)*(1.-smoothstep(.25+.85*hwNoise(vec2(along*11.,7.)),1.35,below));
    float wet=run*(1.-smoothstep(tongue-soft_,tongue+soft_,ax))*(.55+.45*hwNoise(vec2(along*31.,h*2.)));
    W*=mix(vec3(1.),vec3(.56,.55,.50),wet*.85); W*=mix(vec3(1.),vec3(.70,.52,.38),wet*(1.-smoothstep(.0,.05,ax))*.65);

${dm.map((e,t)=>`    { float y_=${dt(e)}, dn=y_+.040-h;
${[-1,1].map(o=>`      { float sx=${dt(o*(st.r+.03))}+.003*sin(h*31.), len=${dt(.28+.36*((t*2+(o+1)/2)*.37%1))}, w_=.004+.006*smoothstep(.0,.25,dn);
        W*=mix(vec3(1.),vec3(.55,.36,.24),.85*step(0.,dn)*(1.-smoothstep(.0,len,dn))*(1.-smoothstep(w_-soft_*.5,w_+soft_*.5,abs(dx-sx)))); }`).join(`
`)}
      float fan=step(0.,y_-h)*(1.-smoothstep(.0,.55,y_-h))*(1.-smoothstep(${dt(st.r*.5)},${dt(st.r+.02)},ax-.02*(y_-h)))*(.4+.6*hwNoise(vec2(along*40.,h*3.)));
      W*=mix(vec3(1.),vec3(.70,.60,.50),fan*.55); }`).join(`
`)}
  }
`,pm=`
      if(behind>.5&&abs(vPlasterLocal.x-${dt(st.x)})<.40&&vPlasterLocal.z<${dt(st.hopper.top+.05)}){
        float along=vPlasterLocal.x, h=vPlasterLocal.z, ax=abs(along-${dt(st.x)}); vec3 rw_=vec3(1.); float sun_=smoothstep(.15,.6,light);
        vec3 rust_=mix(vec3(.62,.60,.78),vec3(.74,.54,.40),sun_), damp_=mix(vec3(.66,.69,.82),vec3(.70,.69,.58),sun_);
${dm.map(e=>`        { float dn=${dt(e+.04)}-h;
          float bl=step(0.,dn)*(1.-smoothstep(.0,.40+.20*hwNoise(vec2(along*9.,${dt(e)})),dn))*(1.-smoothstep(${dt(st.r+.008)},${dt(st.r+.06)},ax-.03*dn+.012*(hwNoise(vec2(h*7.,along*13.))-.5)));
          rw_*=mix(vec3(1.),rust_,bl*.85);
          float tg=step(0.,dn)*(1.-smoothstep(.15,1.25+.4*hwNoise(vec2(along*5.,${dt(e*3)})),dn))*(1.-smoothstep(.006,.040+.018*smoothstep(.0,.8,dn),abs(ax-${dt(st.r+.045)}-.01*sin(h*9.))))*(.55+.45*hwNoise(vec2(along*23.,h*4.)));
          rw_*=mix(vec3(1.),damp_,tg*.80); }`).join(`
`)}
        float below=${dt(st.hopper.top-st.hopper.h)}-h, tongue=.13+.05*hwNoise(vec2(along*19.,1.3))-.05*below;
        float run=smoothstep(-.01,.10+.06*hwNoise(vec2(along*17.,3.)),below)*(1.-smoothstep(.25+.70*hwNoise(vec2(along*11.,7.)),1.20,below))*(1.-smoothstep(tongue-.05,tongue+.03,ax+.03*(hwNoise(vec2(h*6.,along*9.))-.5)))*(.45+.55*hwNoise(vec2(along*31.,h*2.)));
        rw_*=mix(vec3(1.),damp_,run*.70);
        outgoingLight*=rw_;
      }
`;var Jx=e=>{let t=String(+e.toFixed(4)),o=/\./.test(t)?t:t+".";return e<0?`(${o})`:o},_n=`
float hwHash(vec2 p){ p=fract(p*vec2(123.34,456.21)); p+=dot(p,p+45.32); return fract(p.x*p.y); }
float hwNoise(vec2 p){ vec2 i=floor(p), f=fract(p); f=f*f*(3.-2.*f);
  return mix(mix(hwHash(i),hwHash(i+vec2(1.,0.)),f.x),mix(hwHash(i+vec2(0.,1.)),hwHash(i+vec2(1.)),f.x),f.y); }
float hwFbm(vec2 p){ return .55*hwNoise(p)+.30*hwNoise(p*2.07+vec2(7.1,3.3))+.15*hwNoise(p*4.13+vec2(1.7,9.2)); }
`,ga=16,jt={rect:{value:Array.from({length:ga},()=>new et(0,0,-1,-1))},no:{value:new Float32Array(ga)},span:{value:Array.from({length:4},()=>new Me(0,0))},kind:{value:new Float32Array(ga)},n:0},Ir=[];function vm(e,t=!1,o=-3.52,n=1.47){if(jt.n>=ga)return;let a=e.max.x-e.min.x,r=e.max.z-e.min.z,s={rect:null,wall:0,kind:t?1:0,no:jt.n++};r<a?(s.rect=[e.min.x,e.min.y,e.max.x,e.max.y],s.wall=e.min.z>o?0:1):(s.rect=[-e.max.z,e.min.y,-e.min.z,e.max.y],s.wall=e.min.x<n?2:3),Ir.push(s),Ir.sort((i,h)=>i.wall-h.wall||i.no-h.no),Ir.forEach((i,h)=>{jt.rect.value[h].fromArray(i.rect),jt.kind.value[h]=i.kind,jt.no.value[h]=i.no}),jt.span.value.forEach((i,h)=>i.set(Ir.filter(d=>d.wall<h).length,Ir.filter(d=>d.wall<=h).length))}var xm=`uniform vec4 uHwOpen[${ga}]; uniform vec2 uHwOpenSpan[4]; uniform float uHwOpenNo[${ga}], uHwOpenKind[${ga}];
${Un}`,gm=`{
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
    float reach=mix(1.1,.65,gable*(1.-meld));${Un?`
    { float dm_=dmMask(q); eaveH=mix(eaveH,dmLine(q.x)-.11,dm_); gTop=mix(gTop,${Jx(Us.eave)},dm_); reach=mix(reach,.42,dm_); }      // (the loft's dormer: its face and cheeks under its own boards, a short overhang)`:""}
    float underTop=mix(eaveH,gTop,gable)-h;
    float overhang=(1.-smoothstep(0.,reach,underTop));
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
${hm}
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
}`,wm=`{

  float tile=1.-smoothstep(.25,.80,length(fwidth(vec2((u+5.246)/.2685,vRoofLocal.y/.377))));
  #ifdef USE_MAP
  vec3 baseTile=sampledDiffuseColor.rgb*diffuse;
  washed_=mix(vec3(1.),softPic(map,vMapUv,5.).rgb*diffuse/max(baseTile,vec3(.018)),1.-.25*tile); outgoingLight*=washed_;
  #endif
}`,ym=`{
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
}`,bm=`{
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
}`;var qr={sun:{value:null},live:{value:0}},e3="vec3(.765,0.,.644)",er=Wr.front,_m=.744,ht=e=>{let t=String(+e.toFixed(4)),o=/\./.test(t)?t:t+".";return e<0?`(${o})`:o},Sm={day:[-.86,-1.42],low:[1.15,-.52]},Ho={rafter:-6.91+(Bo[0].x[0]+Bo[0].x[1])/2,bay:.558,half:.043,under:4.218,out:.25,tiles:4.4,lip:.255},l0=`${Un}

float thrown(vec2 p, vec4 r, float a, float b, vec2 lean){
  if(a>=b) return -1.;
  vec2 u=(p-r.xy)/lean, v=(p-r.zw)/lean, lo=min(u,v), hi=max(u,v); return (min(min(hi.x,hi.y),b)-max(max(lo.x,lo.y),a))*min(abs(lean.x),abs(lean.y)); }

float leafShade(vec2 p, float size, vec2 heart, vec2 r){ vec2 q=p/size, c=floor(q); float in_=-1.;
  for(int j=-1;j<=1;j++) for(int i=-1;i<=1;i++){ vec2 o=c+vec2(float(i),float(j)); float a=hwHash(o+3.7), b=hwHash(o+19.1); vec2 e=((o+.5)*size-heart)/r; if(b>1.45*(1.-dot(e,e))) continue;
    vec2 d=q-o-.5-.7*(vec2(hwHash(o+41.),hwHash(o+67.))-.5); float w=a*6.283, s=sin(w), k=cos(w); d=vec2(d.x*k+d.y*s,d.y*k-d.x*s)/mix(.75,1.15,b); float half_=.34*(1.-d.x*d.x/.52)*(1.+.35*d.x); in_=max(in_,min(half_-abs(d.y),.72-abs(d.x))); }
  return in_*size; }


float lampShade(vec2 p, vec2 lean, float soft){
  vec2 top=vec2(${ht(er.x)},${ht(er.y+.457)}), tip=top+lean*${ht(er.z-_m)}, q=p-vec2(${ht(er.x)},${ht(er.y)})-lean*${ht(er.z-_m)}; if(max(abs(q.x-.10*sign(top.x-tip.x)),abs(q.y-.37))>.47) return 0.;


  float e_=length(vec2(q.x/.105,(q.y-.165)/.215)), s=.30*(1.-smoothstep(.30,1.40,e_+.6*soft));
  vec2 d=tip-top; float t_=clamp(dot(p-top,d)/dot(d,d),0.,1.), along_=soft+.026*t_, rod=length(p-top-d*t_)-.0055;
  return max(s,.12*(1.-.6*t_)*smoothstep(along_,-along_,rod)); }

float castShade(vec2 p, float z, float px, float low){
  vec2 lean=mix(vec2(${Sm.day.map(ht)}),vec2(${Sm.low.map(ht)}),low); float down=-lean.y;

  p+=.009*(vec2(hwNoise(p*vec2(2.1,3.3)+3.),hwNoise(p*vec2(3.7,1.9)+17.))-.5)+.004*(vec2(hwNoise(p*vec2(13.,11.)+5.),hwNoise(p*vec2(9.,17.)+31.))-.5);
  p+=lean*z; float past=z+.004+.026*smoothstep(.0,.02,z);
  float in_=past>${ht(Ho.lip)}?-1.:p.y-(${ht(Ho.tiles)}-${ht(Ho.lip)}*down)+.020*abs(sin((p.x-lean.x*${ht(Ho.lip)})*14.6));
  float t=(${ht(Ho.under)}-p.y)/down; if(t>past&&t<${ht(Ho.out)}+.02){ float x=(p.x-lean.x*t-${ht(Ho.rafter)})/${ht(Ho.bay)}; in_=max(in_,min(${ht(Ho.half)}-abs(fract(x+.5)-.5)*${ht(Ho.bay)},(${ht(Ho.out)}-t)*down)); }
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
  float in_=wall<1.5?p.y-(4.36-.34*down)+.020*abs(sin((p.x-lean.x*.34)*14.6)):p.y-(8.12-.812*abs(p.x-lean.x*.38-3.52)-.38*down)+.010*abs(sin(p.x*11.));${Un?`
  if(wall<1.5&&p.y>4.2){ float dx_=p.x-lean.x*.14; if(dmMask(vec2(dx_,${ht(-Us.face)}))>.5) in_=p.y-(dmLine(dx_)-.11-.14*down); }      // (the loft's dormer: its own barge boards' line over its face)`:""}
  vec2 own=uHwOpenSpan[int(wall+.5)];
  for(int i=int(own.x+.5);i<int(own.y+.5);i++){ vec4 r=uHwOpen[i]; float door=uHwOpenKind[i]; vec2 off=abs(p-.5*(r.xy+r.zw))-.5*(r.zw-r.xy); if(max(off.x,off.y)>1.3) continue;
    float jamb=mix(.050,.098,door); in_=max(in_,thrown(p,r+vec4(-jamb,-.045,jamb,.06),.004,.060,lean));
    in_=max(in_,thrown(p,vec4(r.x-jamb-.05,r.w+.076,r.z+jamb+.05,r.w+.122),.004,.13,lean));
    if(door<.5) in_=max(in_,thrown(p,vec4(r.x-jamb-.05,r.y-.115,r.z+jamb+.05,r.y-.070),.004,.17,lean));

    if(wall<1.5&&door<.5&&r.y>2.4&&r.w<4.3){ float c=.5*(r.x+r.z),
      sh_=max(thrown(p,vec4(c-1.105,2.815,c-.610,4.092),.030,.056,lean),thrown(p,vec4(c+.610,2.815,c+1.105,4.092),.030,.056,lean)); in_=max(in_,sh_*.22); }
  }
  if(wall<1.5) in_=max(in_,thrown(p,vec4(.692,2.353,2.240,2.481),.004,.52,lean));
  float soft=max(.0022,.62*px); return smoothstep(-soft,soft,in_)*(1.-smoothstep(.014,.040,px)); }

vec3 castTone(float c, float h){ return mix(vec3(1.),mix(vec3(.375,.355,.485),vec3(.315,.335,.565),smoothstep(.4,3.9,h)),c); }
`;function tr(e,t=.744,o="1.",n="vCastAt",a=!1){let r=e.onBeforeCompile,s=e.customProgramCacheKey.bind(e);return e.onBeforeCompile=(i,h)=>{r.call(e,i,h),Object.assign(i.uniforms,{uCastSun:qr.sun,uCastLive:qr.live,uCastLow:$n,uCastNone:Rt,...i.uniforms.uHwOpen?{}:{uHwOpen:jt.rect,uHwOpenSpan:jt.span,uHwOpenKind:jt.kind}}),i.vertexShader=`varying vec3 vCastAt;
`+i.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vCastAt=position;`),i.fragmentShader=`varying vec3 vCastAt; uniform vec3 uCastSun; uniform float uCastLive, uCastLow, uCastNone; uniform vec4 uHwOpen[16]; uniform vec2 uHwOpenSpan[4]; uniform float uHwOpenKind[16];
`+(/float hwNoise/.test(i.fragmentShader)?"":_n)+l0+i.fragmentShader.replace("#include <opaque_fragment>",`
      { vec3 way_=normalize(cross(dFdx(vCastAt),dFdy(vCastAt))); if(vCastAt.z>${ht(t)}-.30&&abs(way_.z)>.35){ float px_=max(length(dFdx(vCastAt)),length(dFdy(vCastAt))), sun_=smoothstep(.10,.62,dot(${e3},normalize(mix(vec3(.840,.242,.485),uCastSun,uCastLive))))*(1.-uCastNone)*${o};
        if(sun_>.02) outgoingLight*=castTone(castShade(${n}.xy,${n}.z-${ht(t)},px_,uCastLow)*sun_,${n}.y); }${a?`

        float wl_=abs(way_.x)>.7?(vCastAt.x<1.47?2.:3.):(vCastAt.z<-3.52&&abs(way_.z)>.7?1.:0.);
        if(wl_>.5){ vec3 nn_=wl_<1.5?vec3(0.,0.,-1.):vec3(wl_>2.5?1.:-1.,0.,0.), aa_=wl_<1.5?vec3(1.,0.,0.):vec3(0.,0.,-1.); float ff_=wl_<1.5?7.782:(wl_>2.5?7.916:4.984);
          vec3 s_=normalize(mix(vec3(.840,.242,.485),uCastSun,uCastLive)), sl_=vec3(.6436*s_.x-.7654*s_.z,s_.y,.7654*s_.x+.6436*s_.z); float so_=dot(sl_,nn_), d_=ff_-dot(vCastAt,nn_);
          if(so_>.05&&d_>.02&&d_<.40){ vec2 q_=vec2(dot(vCastAt,aa_),vCastAt.y)+vec2(dot(sl_,aa_),sl_.y)*d_/so_, here_=vec2(dot(vCastAt,aa_),vCastAt.y); vec2 own_=uHwOpenSpan[int(wl_+.5)]; float in_=-1.;
            for(int i=int(own_.x+.5);i<int(own_.y+.5);i++){ vec4 r=uHwOpen[i]; vec2 off=abs(here_-.5*(r.xy+r.zw))-.5*(r.zw-r.xy); if(max(off.x,off.y)>.05) continue; in_=max(max(r.x-q_.x,q_.x-r.z),max(r.y-q_.y,q_.y-r.w)); }
            float px_=max(length(dFdx(vCastAt)),length(dFdy(vCastAt))), soft_=max(.0022,.62*px_)+.030*smoothstep(.02,.10,d_);
            outgoingLight*=castTone(smoothstep(-soft_,soft_,in_)*.58*smoothstep(.05,.25,so_)*(1.-uCastNone)*${o},vCastAt.y); } }`:""} }
      #include <opaque_fragment>`)},e.customProgramCacheKey=()=>s()+(a?"-cast-sides":"-cast"),e}var Bt=`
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
`;var Zn={tile:{value:null},on:{value:0},dusk:Rt,hour:en,day:js},t3=`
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
`;async function Mm(e,t){let o=Hr(e,t3,t,"bark");await e.compileAsync(o.scene,o.camera),Zn.tile.value=o.paint(!0,t<1024?2:8).texture,Zn.on.value=1}var or={behind:[.3,.42],wide:[.66,.36],from:[1.25,1.75],to:[2.2,2.7]},nr=e=>e.toFixed(2),km=`
float trunkShade(vec3 p, vec3 sun) {
  float level = max(length(sun.xz), .05); vec2 s = sun.xz / level, b = p.xz - vec2(29.507, -3.097);
  float behind = -dot(b, s), meets = p.y + behind * sun.y / level, wide = mix(${nr(or.wide[0])}, ${nr(or.wide[1])}, smoothstep(${nr(or.from[0])}, ${nr(or.from[1])}, meets));
  return smoothstep(${or.behind.map(nr)}, behind) * (1. - smoothstep(wide - .08, wide, abs(dot(b, vec2(-s.y, s.x))))) * (1. - smoothstep(${or.to.map(nr)}, meets)) * smoothstep(.96, .985, dot(s, vec2(.866, .500)));
}
`,zm=`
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


  float throw_ = (1.46 - p.y) * .9 + .55 * (s.r - .5) + .30 * (s.g - .5) + .40 * (mossNoise(p * vec3(9., 1.3, 9.) + 71.) - .5) - .18 * max(dot(n, vec3(0., 1., 0.)), 0.), tw = clamp(fwidth(throw_), .012, .10);
  float thrown = (1. - own) * smoothstep(-tw, tw, throw_);
  shade = mix(shade, mix(vec3(.036, .108, .086), vec3(.104, .252, .122), smoothstep(.22, .70, tone)), .80 * thrown);
  vec3 c = mix(shade, light, in_); float deep = s.b * mix(1., smoothstep(.40, .75, s.b), .8 * flood);

  float shut = .62 + .38 * smoothstep(.35, .65, s.g + .25 * sin(p.y * 7. + 9. * s.r));
  c = mix(c, mix(mix(vec3(.030, .018, .034), mix(vec3(.066, .050, .128), vec3(.036, .024, .062), smoothstep(.45, .95, deep)), uBarkDay), mix(vec3(.170, .078, .044), vec3(.074, .032, .030), smoothstep(.45, .95, deep)), in_), mix(.94, .94 * shut, max(in_, uBarkDay)) * deep); barkSun = in_ * (1. - .75 * deep);
  return vec4(c, deep);
}
`,c0={side:[-.921,.391],dusk:{dark:[.125,.078,.076],middle:[.36,.212,.186],lit:[.8,.4,.37],grass:[.085,.12,.06],edge:[.392,.162,.195],quiet:[.275,.117,.162]},night:{dark:[.072,.052,.06],middle:[.16,.118,.118],lit:[.66,.5,.57],grass:[.04,.075,.04],edge:[.205,.314,.418],quiet:[.125,.2,.28]}},Em={far:[.4,.34,.42],near:[.66,.5,.57]},on=e=>e.toFixed(3),Sn=e=>`vec3(${e.map(t=>t.toFixed(3))})`,ar=e=>`mix(${Sn(c0.dusk[e])}, ${Sn(c0.night[e])}, night)`,rr={toward:2.92,half:.8,near:3.22},Lm=`
uniform float uBarkHour; vec3 barkEdge = vec3(0.); float barkShine = 0.;
vec4 moonHash(vec2 p) { return fract(sin(vec4(dot(p, vec2(127.1, 311.7)), dot(p, vec2(269.5, 183.3)), dot(p, vec2(419.2, 371.9)), dot(p, vec2(77.3, 157.1)))) * 43758.5453); }
float moonSway(vec2 p, vec2 n, float seed) { vec2 i = floor(p), f = fract(p); f = f * f * f * (f * (f * 6. - 15.) + 10.); return mix(mix(moonHash(mod(i, n) + seed).x, moonHash(mod(i + vec2(1., 0.), n) + seed).x, f.x), mix(moonHash(mod(i + vec2(0., 1.), n) + seed).x, moonHash(mod(i + 1., n) + seed).x, f.x), f.y) - .5; }
vec2 moonStrokes(float r, float one) {
  vec2 w = barkAt + vec2(.115, 0.) * moonSway(barkAt * vec2(2., 3.), vec2(2., 3.), 301.) + vec2(.052, .012) * moonSway(barkAt * vec2(5., 8.), vec2(5., 8.), 307.), n = vec2(7., 3.), q = w * n, c = floor(vec2(q.x - .5, q.y)), got = vec2(0.);
  for (int j = -1; j <= 1; j++) for (int i = 0; i <= 1; i++) {
    vec2 o = c + vec2(float(i), float(j)); vec4 h = moonHash(mod(o, n) + 341.); vec2 at_ = o + .5 + (h.xy - .5) * vec2(.72, .95), to = q - at_;
    float there = mod(3.14159 * (at_.x / 7. - .0245 * at_.y), 6.28318); if (abs(there - ${on(rr.toward)}) > ${on(rr.half)} || abs(to.y) > .643 || abs(to.x) > .30) continue;
    vec4 k = moonHash(mod(o, vec2(14., 97.)) + 577.); if (k.z > .92) continue;
    float a = to.y * .7 / mix(.20, .45, k.x), across = abs(to.x * .4488 * r + .012 * sin(to.y * 4. + 6. * k.y)), wide = mix(.006, .015, k.w) * max(0., 1. - a * a), on_ = clamp((wide - across) / one + .5, 0., 1.) * min(1., 2. * wide / one);
    if (on_ > got.x) got = vec2(on_, smoothstep(${on(rr.near)}, ${on(rr.near+.06)}, there)); }
  return got;
}
vec4 barkEve(vec3 p, vec3 px, vec3 py, vec3 n, vec3 look, vec3 key, vec3 q, vec4 stroke, float own) {
  float night = smoothstep(.31, .42, uBarkHour) * (1. - smoothstep(.66, .74, uBarkHour)), one = length(abs(px) + abs(py)), w = clamp(9. * one, .012, .20);
  vec2 R, k = normalize(key.xz), side = vec2(${c0.side.map(on)}); float r, out_; vec4 s = barkTile(p, px, py, n, own, R, r, out_); s = mix(vec4(.5, .5, 0., 0.), s, uBarkOn);
  vec2 round_ = own > .5 ? normalize(n.xz + 1e-4) : normalize(mix(R, n.xz, .42)); vec3 t = q + vec3(.10, 0., .06) * q.y;
  float long_ = mossNoise(t * vec3(8.5, .62, 8.5) + 5.), pull = mossNoise(t * vec3(11., .50, 11.) + 23.), torn = .20 * (s.r - .5) + .16 * (s.g - .5);
  float lie = dot(round_, side) + .60 * (long_ - .5) + .36 * (s.r - .5) + .18 * (s.g - .5), dark = 1. - smoothstep(.46 - w, .46 + w, lie);

  float sunk = (1. - own) * max(1. - smoothstep(1.28, 1.78, p.y + .22 * (long_ - .5)), .9 * smoothstep(.80, 1.45, r));
  float laid_ = night < 1. ? mossNoise(t * vec3(25., 1.0, 25.) + 53.) + .22 * (s.g - .5) + .34 * (s.r - .5) : 0., need = mix(.84, .53, smoothstep(.42, 1.06, lie)) + .06 - .10 * smoothstep(1.9, 2.8, p.y) + .30 * sunk, lit = (1. - night) * (1. - dark) * smoothstep(need - .5 * w, need + .5 * w, laid_) * (1. - smoothstep(.1, .4, s.b));
  vec3 c = mix(${ar("middle")} * mix(.72, 1.22, smoothstep(.44 - w, .44 + w, s.r)), ${ar("dark")}, dark);

  float up = smoothstep(.60 - w, .60 + w, pull + torn), down = 1. - smoothstep(.40 - w, .40 + w, pull + torn);
  c *= 1. + (.22 + .24 * dark) * up - .30 * down + (.16 + .50 * dark) * (s.r - .5) + .26 * (s.g - .5); c = mix(c, ${ar("lit")} * (1. + .22 * (s.g - .5)), lit);
  if (night > 0. && own < .5 && out_ < 1. && dot(R, vec2(${on(Math.cos(rr.toward))}, ${on(Math.sin(rr.toward))})) > .42) { vec2 m = moonStrokes(r, one); c = mix(c, mix(${Sn(Em.far)}, ${Sn(Em.near)}, m.y) * (1. + .16 * (s.g - .5)), m.x * night * (1. - out_) * (1. - .75 * smoothstep(.3, .7, s.b)) * uBarkOn); }

  float some = smoothstep(.44, .56, mossNoise(q * vec3(3.3, .75, 3.3) + 41.)), ends = 1. - smoothstep(.36, .44, pull);
  c *= 1. - .70 * s.b * max(ends, mix(.42, some, dark));

  float ro = max(smoothstep(.46, .95, r) * (1. - smoothstep(1.5, 2.5, p.y)), own), turn_ = .21 * (1. - night), over = abs(mix(dot(vec3(R.x, 0., R.y), look), dot(n, look), ro)), skin_ = abs(dot(n, look)); vec2 across = normalize(vec2(-look.z, look.x) + 1e-4), at_ = vec2(k.x - turn_ * k.y, k.y + turn_ * k.x); float hand = dot(across, at_), way = smoothstep(.04, .20, abs(hand)) * mix(smoothstep(.50, .74, dot(R, across) * sign(hand)), smoothstep(-.1, .2, dot(n.xz, at_)), ro);
  float in_ = max(max(mix(.30, .11, ro) * (1. - sqrt(max(0., 1. - over * over))), mix(.20, .40, ro) * over * one / max(fwidth(over), 1e-5)), .11 * (1. - sqrt(max(0., 1. - skin_ * skin_))) + .5 * step(.55, skin_)), dab = mossNoise(vec3(q.x * 1.5, q.y * 2.6, q.z * 1.5) + 77.) + .10 * (s.g - .5) + .08 * (s.r - .5);
  float wide = mix(.042, .030, ro) * smoothstep(.28, .74, dab) * (.7 + .6 * s.g) * way, e = smoothstep(.002, .008, wide) * (1. - smoothstep(wide - .7 * one - .002, wide + .7 * one + .002, in_)) * (1. - .45 * smoothstep(.15, .45, s.b));
  c = mix(c, ${ar("grass")} * (.75 + .5 * s.g), sunk * mix(.50, .72, night)); e *= .66 * (1. - night);
  barkEdge = mix(${ar("quiet")}, ${ar("edge")}, smoothstep(1.70, 2.05, p.y));
  return vec4(c, e);
}
`,Yn={from:[.055,.114],to:[.88,.93],side:[-.866,.5],dark:[.17,.098,.14],middle:[.265,.125,.078],gold:[.415,.285,.165],green:[.15,.165,.03]},Tm=`
float barkLowSun() { return smoothstep(${Yn.from.map(on)}, uBarkHour) * (1. - smoothstep(${Yn.to.map(on)}, uBarkHour)); }
vec3 barkLow(vec3 p, vec3 px, vec3 py, vec3 n, vec3 q, float seen, float own) {
  vec2 R; float r, out_, a_, one = length(abs(px) + abs(py)), w = clamp(9. * one, .012, .20); vec4 s = mix(vec4(.5, .5, 0., 0.), barkTile(p, px, py, n, own, R, r, out_), uBarkOn);
  vec2 round_ = own > .5 ? normalize(n.xz + 1e-4) : normalize(mix(R, n.xz, .42)); vec3 t = q + vec3(.10, 0., .06) * q.y;
  float long_ = mossNoise(t * vec3(8.5, .62, 8.5) + 5.), pull = mossNoise(t * vec3(11., .50, 11.) + 23.), torn = .20 * (s.r - .5) + .16 * (s.g - .5);
  float lie = dot(round_, vec2(${Yn.side.map(on)})) + .80 * (long_ - .5) + .36 * (s.r - .5) + .18 * (s.g - .5), shut = 1. - smoothstep(-.05, .05, seen - .5 + .34 * (long_ - .5) + .30 * (s.r - .5) + .12 * (s.g - .5)), dark = max(shut, 1. - smoothstep(.42 - w, .42 + w, lie)), lit = smoothstep(.80 - w, .80 + w, lie);
  vec3 c = mix(mix(${Sn(Yn.middle)}, ${Sn(Yn.gold)}, lit), ${Sn(Yn.dark)}, dark);
  float up = smoothstep(.60 - w, .60 + w, pull + torn), down = 1. - smoothstep(.40 - w, .40 + w, pull + torn);
  c *= 1. + (.26 + .22 * dark) * up - (.28 + .10 * dark) * down + (.44 + .36 * dark) * (s.r - .5) + (.24 + .12 * dark) * (s.g - .5);
  float ridge = abs(mossNoise(t * vec3(13., .55, 13.) + 61.) + .10 * (s.g - .5) - .5), wide = .034 * smoothstep(.28, .62, 1. - long_ + .5 * (s.r - .5)), v = clamp(5. * one, .006, .10);
  c *= 1. - .52 * (1. - smoothstep(wide - v, wide + v, ridge)) * smoothstep(.0, .02, wide);
  float some = smoothstep(.50, .60, mossNoise(q * vec3(4., 1.1, 4.) + 41.)), knot = s.b * max(some, .75 * dark), lip = 0.; vec2 b_;
  if (some * s.a > .04 && s.b < .9 && dark < .9) lip = uBarkOn * some * max(0., barkTile(p + vec3(0., .020, 0.), px, py, n, own, b_, a_, a_).b - s.b);
  c *= 1. - .68 * knot; c = mix(c, c * 1.5 + ${Sn(Yn.gold.map(e=>e*.12))}, lip * (1. - .5 * dark));
  return mix(c, ${Sn(Yn.green)} * (.45 + .75 * lit + .3 * (s.r - .5)), .55 * (1. - own) * (1. - smoothstep(1.30, 1.64, p.y + .16 * (s.r - .5))));
}
`;var Gr={tile:{value:null},on:{value:0}},o3=`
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
`,n3=`
vec4 at(ivec2 p) { ivec2 n = textureSize(uFrom, 0); return texelFetch(uFrom, (p + n) % n, 0); }
float up(ivec2 p) { vec4 a = at(p); return (a.r + a.g / 255.) * 5.; }
vec4 paint(vec2 uv) {
  ivec2 p = ivec2(gl_FragCoord.xy), i = ivec2(2, 0); float m = 4. * 3. / float(textureSize(uFrom, 0).x); vec4 a = at(p);
  return vec4(clamp(.5 + .5 * .008 * vec2(up(p + i) - up(p - i), up(p + i.yx) - up(p - i.yx)) / m, 0., 1.), a.b, a.a);
}
`;async function Am(e,t){let o=Hr(e,o3,t,"coat-height");await e.compileAsync(o.scene,o.camera);let n=o.paint(!1),a=Hr(e,n3,t,"trowel",n.texture);await e.compileAsync(a.scene,a.camera),Gr.tile.value=a.paint().texture,n.dispose(),Gr.on.value=1}function Rm(e,t,o=0){let n=new Int32Array(t*t),a=n.length,r=0,s=0,i=0;for(;i<a;){for(;s<24;)r|=(e[o++]|0)<<24-s,s+=8;let h=r>>>28,d=i+16<a?i+16:a;for(r<<=4,s-=4;i<d;i++){let v=0,f;for(;s<24;)r|=(e[o++]|0)<<24-s,s+=8;for(;(f=Math.clz32(~r))>=s;)for(v+=s,r=s=0;s<24;)r|=(e[o++]|0)<<24-s,s+=8;for(v+=f,r=r<<f<<1,s-=f+1;s<24;)r|=(e[o++]|0)<<24-s,s+=8;let p=h?v<<h|r>>>32-h:v;r<<=h,s-=h;let u=i%t;n[i]=(p&1?-(p+1>>1):p>>1)+(i<t?u?n[i-1]:0:u?n[i-1]+n[i-t]-n[i-t-1]:n[i-t])}}return n}function Dm(e){let t=new DataView(e).getUint32(0,!0),o=JSON.parse(new TextDecoder().decode(new Uint8Array(e,4,t)).trimEnd()),n=new Uint8Array(e,4+t),a=Rm(n,o.island.N),r=Rm(n,o.ground.N,o.island.bytes),s=({N:i,x0:h,z0:d,cw:v,ch:f},p)=>{let u=new Float32Array(a.length);for(let l=0;l<u.length;l++)u[l]=(a[l]+(p?p[l]:0))/o.scale;return{N:i,x0:h,z0:d,cw:v,ch:f,h:u}};return{island:s(o.island),ground:s(o.ground,r),profile:o.profile}}function Nm(e){let t=e?.polygon;if(!Array.isArray(t)||t.length<3||t.length>32||!t.every(o=>Array.isArray(o)&&o.length===2&&o.every(Number.isFinite))||!Array.isArray(e.center)||e.center.length!==2||!e.center.every(Number.isFinite))throw new Error("Invalid boat waterline");if(!a3(e.center,t)||t.some(o=>Math.hypot(o[0]-e.center[0],o[1]-e.center[1])>2))throw new Error("Boat waterline exceeds shader bounds or has invalid winding");return e}function a3(e,t){return t.every((o,n)=>{let a=t[(n+1)%t.length];return(a[0]-o[0])*(e[1]-o[1])-(a[1]-o[1])*(e[0]-o[0])>=-1e-7})}var Bm=`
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
`;var Wm=e=>e.extensions.has("WEBGL_compressed_texture_etc")&&!e.extensions.has("EXT_texture_compression_bptc");function Hm(e){let t=new Uint8Array(e),o=new DataView(e),n=R=>o.getUint32(R,!0),a=n(48),r=n(64);if(n(12)||n(44)!==1||t[a+12]!==163||o.getUint16(a+10,!0)!==40||n(32)>1||n(36)!==1)throw new Error("not an opaque ETC1S picture");let s=n(20),i=n(24),h=n(40),d=0,v=0,f=0,p=0,u=(R,D)=>{d=R,v=R+D,f=p=0},l=R=>{for(;p<R;)f|=(d<v?t[d++]:0)<<p,p+=8;let D=f&(1<<R)-1;return f>>>=R,p-=R,D},b=R=>{for(;p<16;)f|=(d<v?t[d++]:0)<<p,p+=8;let D=R.of[f&R.mask],N=D>>>16;return f>>>=N,p-=N,D&65535},y=R=>{let D=0,N=0,O;do O=l(R+1),D|=(O&(1<<R)-1)<<N,N+=R;while(O>>R);return D},E=R=>{let D=Math.max(1,...R),N=new Uint32Array(1<<D),O=new Uint32Array(18),P=new Uint32Array(18);for(let W of R)W&&O[W]++;for(let W=1;W<17;W++)P[W+1]=P[W]+O[W]<<1;return R.forEach((W,C)=>{if(!W)return;let U=P[W]++,$=0;for(let V=0;V<W;V++)$=$<<1|U&1,U>>=1;for(;$<N.length;$+=1<<W)N[$]=W<<16|C}),{of:N,mask:N.length-1}},x=()=>{let R=l(14);if(!R)return null;let D=new Array(21).fill(0),N=[17,18,19,20,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15,16],O=l(5);for(let C=0;C<O;C++)D[N[C]]=l(3);let P=E(D),W=new Array(R).fill(0);for(let C=0;C<R;){let U=b(P);if(U<17)W[C++]=U;else if(U===17)C+=l(3)+3;else if(U===18)C+=l(7)+11;else{let $=U===19?l(2)+3:l(7)+7,V=W[C-1];for(;$-- >0;)W[C++]=V}}return E(W)},S=o.getUint16(r,!0),w=o.getUint16(r+2,!0),m=[n(r+4),n(r+8),n(r+12)],g=r+20+20*h,M=new Uint32Array(S),_=new Uint32Array(w);u(g,m[0]);{let R=[x(),x(),x()],D=x(),N=l(1),O=[16,16,16],P=0;for(let W=0;W<S;W++){P=P+b(D)&7;for(let C=0;C<(N?1:3);C++)O[C]=O[C]+b(R[O[C]<=9?0:O[C]<=21?1:2])&31;N&&(O[1]=O[2]=O[0]),M[W]=(O[0]<<3|O[1]<<11|O[2]<<19|(P<<5|P<<2|3)<<24)>>>0}}u(g+m[0],m[1]);{if(l(2))throw new Error("a shared palette");let R=l(1),D=R?null:x(),N=[0,0,0,0],O=[3,2,0,1];for(let P=0;P<w;P++){let W=0;for(let C=0;C<4;C++){let U=N[C]=R||!P?l(8):b(D)^N[C];for(let $=0;$<4;$++){let V=O[U>>2*$&3],H=4*$+C,B=H&7,I=H>>3;W|=(V&1)<<8*(3-I)+B|V>>1<<8*(1-I)+B}}_[P]=W>>>0}}u(g+m[0]+m[1],m[2]);let k=x(),z=x(),c=x(),L=x(),T=l(13),A=[];for(let R=0;R<h;R++){let D=Math.max(1,s>>R),N=Math.max(1,i>>R),O=D+3>>2,P=N+3>>2,W=new Uint32Array(2*O*P),C=new Uint32Array(T),U=r+20+20*R,$=T>>1,V=0,H=0,B=0,I=0,Y=0,ae=new Uint16Array(O),ee=new Uint8Array(O+1);u(n(80+24*R)+n(U+4),n(U+8));for(let te=0,j=0;te<P;te++){let J=0;for(let ie=0;ie<O;ie++){ie&1||(te&1?H=ee[ie]:(I?(I--,H=B):(H=b(k),H===256?(I=y(4)+2,H=B):B=H),ee[ie]=H>>4));let Z=H&3,ne=ae[ie];H>>=2,Z===1?Y=ne:Z===2?Y=J:Z===3&&(Y+=b(z),Y>=S&&(Y-=S)),J=ne,ae[ie]=Y;let oe;if(V)V--,oe=w;else if(oe=b(c),oe===w+T){let Q=b(L);V=(Q===63?y(7):Q)+2,oe=w}if(oe>=w){let Q=oe-w;oe=C[Q],Q&&(C[Q]=C[Q>>1],C[Q>>1]=oe)}else C[$++]=oe,$===T&&($=T>>1);W[j++]=M[Y],W[j++]=_[oe]}}A.push({data:new Uint8Array(W.buffer),width:D,height:N})}return{width:s,height:i,levels:A,srgb:t[a+13]===1&&t[a+14]===2}}var vi=class{#e=null;#t="";#o=[];#n=typeof Worker>"u";#a(t){return this.#n?new Promise(o=>o(Hm(t))):(this.#e||(this.#t=URL.createObjectURL(new Blob([`const etcOf=${Hm.toString()};onmessage=({data})=>{try{const p=etcOf(data);postMessage(p,p.levels.map((l)=>l.data.buffer))}catch(e){postMessage({wrong:e.message})}}`],{type:"text/javascript"})),this.#e=new Worker(this.#t),this.#e.onmessage=({data:o})=>{let[n,a]=this.#o.shift();o.wrong?a(new Error(o.wrong)):n(o)},this.#e.onerror=o=>{for(let[,n]of this.#o.splice(0))n(new Error(o.message||"the pictures' worker stopped"))}),new Promise((o,n)=>{this.#o.push([o,n]),this.#e.postMessage(t,[t])}))}async _createTexture(t){let{width:o,height:n,levels:a,srgb:r}=await this.#a(t),s=new Xf(a,o,n,Pf,Zo);return s.minFilter=a.length>1?Fa:no,s.magFilter=no,s.generateMipmaps=!1,s.needsUpdate=!0,s.colorSpace=r?Lo:Of,s}load(t,o,n,a){fetch(t).then(r=>{if(!r.ok)throw new Error(t+" "+r.status);return r.arrayBuffer()}).then(r=>this._createTexture(r)).then(r=>o?.(r)).catch(r=>a?.(r))}dispose(){this.#e?.terminate(),this.#t&&URL.revokeObjectURL(this.#t),this.#e=null,this.#t="";for(let[,t]of this.#o.splice(0))t(new Error("let go"))}};var r3="6a7fc1c8",Ur=null;function Pm(e="./life/",t=r3){return Ur||(typeof document>"u"?Ur=Promise.resolve(null):(Ur=(async()=>{let{MeshoptDecoder:o}=await Re(()=>import("./meshopt_decoder.module-4EC74L3S.js"),"the small life's reader"),n=typeof WebAssembly=="object"&&o.supported?o:(await Re(()=>import("./meshopt_decoder_reference.module-4HGMMLP2.js"),"the small life's reader")).MeshoptDecoder,a=await Re(()=>fetch(e+"small.bin?v="+t).then(r=>{if(!r.ok)throw new Error("small.bin "+r.status);return r.arrayBuffer()}),"the small life");return await n.ready,Ga(n,a)})().catch(o=>(console.warn("the small life stays as it was drawn:",o),null)),Ur))}var{sin:bo,cos:Mn,PI:En,min:po,max:ho,hypot:f0,abs:u0,sqrt:s3}=Math,gi=2*En,xi=(e,t,o)=>e+(t-e)*o,i3=.4,l3=.02,c3=1.15,f3=new Le;var kn=7,Om=[.9,1.02,1.08,1.04,.92,.66],m0=.088,Cm={full:[0,3,1,4,0,2,5,kn,kn],light:[0,3,1,4,2,kn,kn]},u3=[[0,.045],[.25,.25],[.5,.435],[.75,.58],[.91,.64],[.985,.61],[.99,.52],[.955,.4],[.915,.27],[.87,.135],[.815,.02],[.755,-.045],[.5,-.05],[.25,-.035],[0,-.03]],m3=[[0,.02],[.25,.065],[.5,.065],[.67,.02],[.755,-.09],[.768,-.23],[.725,-.375],[.635,-.5],[.505,-.59],[.355,-.62],[.215,-.575],[.105,-.45],[.045,-.29],[0,-.11]],d3=(e,t)=>{let o=e.length-1,n=po(o-1e-6,ho(0,t*o)),a=Math.floor(n),r=n-a,s=i=>e[ho(0,po(o,i))];return[0,1].map(i=>{let h=s(a-1)[i],d=s(a)[i],v=s(a+1)[i],f=s(a+2)[i];return .5*(2*d+(v-h)*r+(2*h-5*d+4*v-f)*r*r+(3*d-h-3*v+f)*r*r*r)})};function Fm(e,t,o){let n=d3(t?m3:u3,o),a=(i,h)=>ho(0,1-u0(o-i)/h),r=ho(0,po(1,(n[0]-.35)/.3)),s=1;return e===1&&(s+=t?.13*a(.5,.09):.1*a(.34,.07)-.05*a(.46,.12)),e>=2&&e<=4&&(s+=r*(t?-.024*Mn(o*gi*12)+(e===2?0:.1*a(.5,.06)):-.018*Mn(o*gi*12)+.055*a(.41,.05)-.045*a(.56,.1))),e===5&&(s-=t?.05:.03*a(.4,.2)),[n[0]*s,n[1]*s]}var Vr={fly:[.0022,.003],dragon:[.0034,.0078]},d0=4;function Im(e,t=null){let o={pos:[],nor:[],part:[],ink:[],index:[]},n={pos:[],nor:[],part:[],ink:[],index:[],ghost:[]},a=(d,v,f,p,u)=>(d.pos.push(...v),d.nor.push(...f),d.part.push(...p),d.ink.push(...u),d.pos.length/3-1),r=(d,v,f,p,u,l=1)=>{let{pos:b,made:y,index:E}=v,x=b.length/3,S=new Float32Array(x*3),w=d.pos.length/3,m=g=>[b[g*3],b[g*3+1],b[g*3+2]];for(let g=0;g<E.length;g+=3){let[M,_,k]=[0,1,2].map(D=>E[g+D]),z=m(M),c=m(_),L=m(k),T=[0,1,2].map(D=>c[D]-z[D]),A=[0,1,2].map(D=>L[D]-z[D]),R=[T[1]*A[2]-T[2]*A[1],T[2]*A[0]-T[0]*A[2],T[0]*A[1]-T[1]*A[0]];for(let D of[M,_,k])for(let N=0;N<3;N++)S[D*3+N]+=R[N]}for(let g=0;g<x;g++){let[M,_,k]=[0,1,2].map(R=>S[g*3+R]*l),z=f0(M,_,k)||1,[c,L]=u(y[g*3],y[g*3+1],y[g*3+2]),[T,A]=f(m(g),[M/z,_/z,k/z]);a(d,T,A,p(c,y[g*3],y[g*3+1]),L)}for(let g of E)d.index.push(w+g)},s=({pos:d,index:v})=>{let f=0;for(let p=0;p<v.length;p+=3){let[u,l,b]=[0,1,2].map(y=>v[p+y]*3);f+=(d[l+2]-d[u+2])*(d[b]-d[u])-(d[l]-d[u])*(d[b+2]-d[u+2])}return f<0?-1:1};e.forEach((d,v)=>{let f=(l,b,y=0)=>l.forEach(([E,x,S,w,m],g)=>{let M=l[ho(0,g-1)],_=l[po(l.length-1,g+1)],k=-(_[1]-M[1])/(u0(_[0]-M[0])+1e-6);for(let z=0;z<b;z++){let c=z/b*gi,L=f0(1,k),T=a(o,[x*Mn(c),w+S*bo(c),E],[Mn(c)/L,bo(c)/L,k/L],[v,0,y,d],y?[m,bo(c),Mn(c)]:m);if(g){let A=T-b,R=T-z+(z+1)%b;o.index.push(A,R-b,T,R-b,R,T)}}}),p=([l,b,y],[E,x,S],w,m,g,M=0)=>{let _=o.pos.length/3;for(let k=0;k<=m;k++)for(let z=0;z<w;z++){let c=En*k/m,L=z/w*gi,T=[bo(c)*Mn(L),Mn(c),bo(c)*bo(L)];if(a(o,[l+E*T[0],b+x*T[1],y+S*T[2]],[T[0]/E,T[1]/x,T[2]/S].map((A,R,D)=>A/f0(...D)),[v,0,M,d],g),k){let A=_+k*w+z,R=_+k*w+(z+1)%w;k>1&&o.index.push(A-w,R-w,A),k<m&&o.index.push(R-w,R,A)}}},u=(l,b,y)=>l.forEach((E,x)=>{let S=b*(1-.45*x/(l.length-1)),w=a(o,[E[0]-S,E[1],E[2]],[0,1,0],[v,0,0,d],y);a(o,[E[0]+S,E[1]+S,E[2]],[0,1,0],[v,0,0,d],y),x&&o.index.push(w-2,w-1,w,w-1,w+1,w)});if(d<6){let l=m0*Om[d],b=[[.42,.4,.34],[.34,.32,.12],[.075,.05,.038],[.19,.07,.03],[.26,.13,.045],[.21,.24,.4]][d],y=b.map((m,g)=>m*.3+[.01,.008,.008][g]),E=b.map((m,g)=>m*.62+[.02,.014,.008][g]),x=Om[d],S=m=>m.map(g=>g*x),w=[[-.0282,4e-4,4e-4,4e-4,y],[-.0274,.0022,.0021,5e-4,y],[-.025,.0029,.0028,6e-4,b],[-.0226,.0024,.0024,6e-4,y],[-.0206,.0036,.0037,8e-4,b],[-.0165,.0055,.0058,.001,b],[-.011,.0062,.0065,.001,b],[-.0055,.0055,.0056,6e-4,b],[-.0016,.0037,.0037,2e-4,y]];for(let m=0;m<6;m++){let g=.0012+m*.0052,M=[.0039,.0043,.0043,.0039,.0031,.0018][m],_=-42e-5*m*(1+.12*m);w.push([g,M*.9,M*.88,_,y],[g+.0024,M,M,_-1e-4,E])}if(w.push([.0318,3e-4,3e-4,-.0046,y]),t){let m=[.1,.075,.055],g=[.03,.022,.018];r(o,t[d>=2&&d<=4?"fly4":"fly6"],(M,_)=>[S(M),_],M=>[v,0,M,d],(M,_,k)=>k<.5?[0,b]:k<2.5?[0,y.map((z,c)=>xi(z,E[c],po(1,ho(0,k-1))))]:k<3.5?[1,g]:[0,k>5.5?m.map(z=>z*.7):m])}else f(w.map(([m,g,M,_,k])=>[m*x,g*x,M*x,_*x,k]),7);for(let m of[-1,1]){if(t)break;p(S([m*.0023,.0011,-.0262]),S([.0013,.0017,.0017]),6,4,[.03,.022,.018],1),u([[m*.001,.0024,-.0268],[m*.0052,.0062,-.035],[m*.0092,.0088,-.0425],[m*.0118,.0096,-.048]].map(S),62e-5*x,[.1,.075,.055]),p(S([m*.0122,.0097,-.0492]),S([.001,.001,.0024]),5,3,[.16,.1,.05]);for(let g of[-.017,-.011,-.006])u([[m*.003,-.003,g],[m*.0088,-.0052,g-.002],[m*.0108,-.0138,g]].map(S),6e-4*x,[.1,.075,.055])}for(let m=0;m<28;m++){let g=-.5+m*.618%1*(En+1),M=-.0215+.0185*(m*.382%1),_=.0052+.001*bo((M+.0215)/.0185*En),k=[Mn(g),bo(g),0],z=[k[0]*_*.92,.001+k[1]*_*.95,M],c=.0013+4e-4*(m%3),L=b.map(A=>A*(.75+.16*(m%5))),T=[[-k[1]*c,k[0]*c,0],[k[1]*c,-k[0]*c,0],[k[0]*.0016,k[1]*.0016,.0046]].map(A=>a(o,S(z.map((R,D)=>R+A[D])),k,[v,0,0,d],L));o.index.push(...T)}{let m=[[-1,-1],[1,-1],[-1,1],[1,1]].map(([g,M])=>(n.ghost.push(0),a(n,[g*.088*x-.006,-.005,M*.072*x+.012],[0,1,0],[v,0,0,d],[g,M,0])));n.index.push(m[0],m[2],m[1],m[1],m[2],m[3])}for(let m of[-1,1])for(let g of[1,0]){if(t){let O=t[`wing${d}${g}`],[P,W]=Vr.fly,C=(g?-.0052:-.0105)*x;r(o,O,([U,$,V],[H,B,I])=>[[m*(P+U*l),W+$*l,C+V*l],[m*H,B,I]],(U,$,V)=>[v,m*(1+g),V,d],(U,$)=>[0,[...Fm(d,g,U).map(V=>V*$),U]],s(O));continue}let M=12,_=3,k=(g?-.0052:-.0105)*x,[z,c]=Vr.fly,L=[v,m*(1+g)],T=(O,P,W)=>{let C=P/W,[U,$]=Fm(d,g,C).map(H=>H*O),V=.06*bo(po(1,U)*En)*(1-.4*g)+(g?-.008:.01);return a(o,[m*(z+U*l),c+V*l,k-$*l],[-m*.18*Mn(po(1,U)*En),1,0],[...L,O,d],[U,$,C])},A=a(o,[m*z,c,k],[0,1,0],[...L,0,d],[0,0,0]),R=Array.from({length:M+1},(O,P)=>T(.4,P,M)),D=Array.from({length:M+1},(O,P)=>T(.74,P,M)),N=Array.from({length:M*_+1},(O,P)=>T(1,P,M*_));for(let O=0;O<M;O++){o.index.push(A,R[O],R[O+1],R[O],D[O],R[O+1],R[O+1],D[O],D[O+1]);for(let P=0;P<_;P++)o.index.push(P<2?D[O]:D[O+1],N[O*_+P],N[O*_+P+1]);o.index.push(D[O],N[O*_+2],D[O+1])}}}else{let l=[.03,.04,.026],b=[.3,.42,.08];if(t)r(o,t.dragon,(y,E)=>[y,E],(y,E,x)=>[v,0,y,d],(y,E,x)=>x<.5?[0,b]:x<1.5?[1,[.045,.2,.165]]:x<2.5?[2,[y,E,0]]:x<3.5?[3,[y,E,0]]:[0,l]);else{for(let g of[-1,1])p([g*.0034,.0012,-.0292],[.004,.0044,.0043],10,7,[.045,.2,.165],1);p([0,-.0016,-.0318],[.003,.003,.0026],7,5,b),p([0,.0036,-.0316],[.0013,.0011,.0012],5,3,b),f([[-.0252,.0016,.0016,0,0],[-.024,.0028,.003,0,.04],[-.0215,.005,.0058,-4e-4,.15],[-.017,.0064,.0078,2e-4,.35],[-.011,.0067,.0082,.001,.6],[-.0055,.0056,.0066,.0012,.82],[-.0018,.0036,.004,.001,.97],[-4e-4,.0028,.0028,8e-4,1]],12,3);let y=[.0034,.004,.0027,.0025,.0026,.0028,.0031,.0032,.0029,.0022],E=[.6,.9,1.2,1.2,1.2,1.15,1.05,.8,.7,.55],x=E.reduce((g,M)=>g+M,0),S=[],w=-8e-4,m=g=>{let M=g/.08;return 8e-4+.003*bo(M*En*.8)-.0062*M*M};y.forEach((g,M)=>{let _=.08*E[M]/x,k=y[M+1]??.0016;for(let[z,c]of[[0,.84],[.12,1],[.9,1.02]]){let L=w+_*z,T=xi(g,k,ho(0,z-.1)/.9)*c;S.push([L,T,T*.92,m(L),M+po(.999,z)])}w+=_}),S.push([w,9e-4,9e-4,m(w),9.999]),f(S,8,2);for(let g of[-1,1]){u([[g*8e-4,m(w)+2e-4,w-6e-4],[g*.0022,m(w)+4e-4,w+.004],[g*.0019,m(w),w+.0078]],.001,l);for(let[M,_]of[-.0225,-.0195,-.0165].entries())u([[g*.003,-.0048,_],[g*.0062,-.0092,_-.003],[g*.0026,-.012,_-.007+.001*M]],45e-5,l)}}for(let y=0;y<d0;y++)for(let E of[-1,1])for(let x of[1,0])i(v,E,x,.066,d,y)}});function i(d,v,f,p,u,l){let[y,E]=Vr.dragon,x=f?-.0068:-.0142,S=m=>{let g=s3(ho(0,1-ho(0,(m-.8)/.2)**2)),M=(.0022+.0016*bo(m*En)-6e-4*ho(0,1-u0(m-.47)/.05))*g,_=(f?xi(.006,.0165,po(1,m/.16)**.7)*(1-.34*ho(0,m-.22)/.78):xi(.003,.0122,po(1,m/.34)**.8)*(1-.1*ho(0,m-.5)/.5))*g;return[M,-_]},w=-1;for(let m=0;m<=10;m++){let g=1-(1-m/10)**1.35,M=(f?.05:-.075)*p*g,[_,k]=S(g),z=[_,k*.45,k].map((c,L)=>{let T=a(n,[v*(y+g*p),E+.03*p*bo(g*En)-(L===1?5e-4:0),x+M-c],[L===0?.1:0,1,L===0?-.25:.12],[d,v*(1+f),g,u],[g*p,c,L===0?0:(_-c)/(_-k)]);return n.ghost.push(l),T});w>=0&&n.index.push(w,w+1,z[0],w+1,z[1],z[0],w+1,w+2,z[1],w+2,z[2],z[1]),w=z[0]}}let h=d=>{let v=new $e;for(let[f,p,u]of[["position",3,d.pos],["normal",3,d.nor],["part",4,d.part],["ink",3,d.ink],...d.ghost?[["ghost",1,d.ghost]]:[]])v.setAttribute(f,new vt(u,p));return v.setIndex(d.index),v.boundingSphere=new To(new K,1e4),v};return{solid:h(o),clear:h(n)}}var qm=e=>e.map(t=>t.toFixed(4)).join(", "),h3=e=>`attribute vec4 part; attribute vec3 ink; uniform vec4 flyAt[${e}], flyHow[${e}]; uniform vec3 flyGive[${e}]; uniform float flyClock, flyAll; varying vec4 vPart; varying vec3 vInk, vFace, vAt, vOwn; varying vec2 vShow;
#ifdef GHOSTS
attribute float ghost;
#endif
vec3 about(vec3 v, vec3 lean, float yaw) { float s = sin(lean.x), c = cos(lean.x); v = vec3(c * v.x - s * v.y, s * v.x + c * v.y, v.z); s = sin(lean.y); c = cos(lean.y); v = vec3(v.x, c * v.y - s * v.z, s * v.y + c * v.z); s = sin(yaw); c = cos(yaw); return vec3(c * v.x + s * v.z, v.y, c * v.z - s * v.x); }
void main() {
  int k = int(part.x + .5); vec4 a = flyAt[k], h = flyHow[k]; h.w *= flyAll; vec3 give = flyGive[k]; vec3 p = position, n = normal; vPart = part; vInk = ink; vShow = vec2(1., 0.);
  if (part.y != 0.) {
    float side = sign(part.y), hind = abs(part.y) - 1., up, more = 0., swing = 0.; vec2 hinge = part.w > 5.5 ? vec2(${qm(Vr.dragon)}) : vec2(${qm(Vr.fly)});
    float x = abs(p.x) - hinge.x, y = p.y - hinge.y, r = x / ${(m0*1).toFixed(3)};
    #ifdef GHOSTS

      float q = ghost / ${(d0-1).toFixed(1)} * 3.14159; up = mix(.05 - .10 * hind, .13 + (.60 - .10 * hind) * cos(q) + .055 * sin(flyClock * 23. + ghost * 1.7 + hind * 2.2 + part.x), h.z); swing = .42 * (up - .13) * h.z; vShow = vec2(mix(step(ghost, .5), .30 + .34 * abs(cos(q)), h.z), h.z); more = .10 * sin(up * 2.) * h.z;
    #else

      up = h.z * (1. - .10 * hind) + give.x * .30 * hind; more = give.x * (.62 * r + .95 * clamp(p.z / ${m0.toFixed(3)} + .10, -.25, .7) * smoothstep(.05, .5, r)); swing = .10 * give.x;
    #endif
    float mean = up + .5 * more, t = sin(mean), u = cos(mean), tn = sin(up + more), un = cos(up + more), nx = n.x * side; p = vec3(side * (hinge.x + x * u - y * t), hinge.y + x * t + y * u, p.z + x * swing); n = vec3(side * (nx * un - n.y * tn), nx * tn + n.y * un, n.z);
  }
  #ifdef GHOSTS
  else if (part.w < 5.5) { vShow = vec2(give.z, 2.); h.w *= step(.01, give.z); }
  #endif
  else if (part.z > 1.5 && part.z < 2.5) { float z = max(0., p.z); p.y += give.y * z * z * 5.; n.z -= give.y * z * 10. * n.y; }
  vOwn = p; p = about(p * h.w, h.xyz, a.w) + a.xyz; vFace = about(n, h.xyz, a.w); vAt = p; vec4 e = viewMatrix * vec4(p, 1.); if (vShow.y > 1.5) e.xyz *= 1. - .005 / length(e.xyz); gl_Position = h.w < .01 ? vec4(2., 2., 2., 1.) : projectionMatrix * e;
}`,Gm=`const vec3 SUN = vec3(.840, .242, .485);

vec3 daylight(vec3 n, float thin) { float d = dot(n, SUN), through = thin * smoothstep(.02, .30, -d), lit = smoothstep(-.02, .13, d), high = smoothstep(.70, .80, d); vec3 c = mix(vec3(.44, .47, .69), vec3(1.18, 1.05, .86), lit); c = mix(c, vec3(1.30, 1.20, 1.02), high * .8); return mix(c, vec3(1.22, 1.00, .66), .80 * through) * (.90 + .10 * n.y); }`,p3=`float wpSpot(vec2 q, vec2 at, vec2 r, float px) { float d = length((q - at) / r); return 1. - smoothstep(1. - px / r.x, 1. + px / r.x, d); }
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
}`,v3=`varying vec4 vPart; varying vec3 vInk, vFace, vAt, vOwn; varying vec2 vShow; ${Gm}
${p3}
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
}`.replace("part_wing(vPart.y)","abs(vPart.y) > .5"),x3=`varying vec4 vPart; varying vec3 vInk, vFace, vAt, vOwn; varying vec2 vShow; ${Gm}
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
}`;function Um({scene:e,phone:t=!1}){let o=t?Cm.light:Cm.full,n=o.length,a=Array.from({length:n},()=>new et),r=Array.from({length:n},()=>new et),s=Array.from({length:n},()=>new K),i=new Float64Array(n).fill(-9),h={value:0},d={value:1},{solid:v,clear:f}=Im(o),p={flyAt:{value:a},flyHow:{value:r},flyGive:{value:s},flyClock:h,flyAll:d},u=(_,k,z)=>{let c=new Te(_,new Et({uniforms:p,vertexShader:h3(n),fragmentShader:k,side:ut,fog:!1,...z}));return c.frustumCulled=!1,c.visible=!1,c.matrixAutoUpdate=!1,e.add(c),c},l=u(v,v3,{}),b=u(f,x3,{transparent:!0,depthWrite:!1,defines:{GHOSTS:d0}}),y=Pm().then(_=>{if(!_)return;let k=Im(o,_);for(let[z,c]of[[l,k.solid],[b,k.clear]])z.geometry.dispose(),z.geometry=c}),E=_=>o.flatMap((k,z)=>(_==="butterfly"?k<6:k===_)?[z]:[]);function x(_,k,z,c,L,T,A,R,D=1,N=0){let O=h.value-i[_],P=r[_],W=s[_];if(i[_]=h.value,O>.12||O<0||!(P.w>0))W.x=W.y=0;else if(O>0){let C=po(1,O*42),U=($,V)=>ho(-V,po(V,$));o[_]<6&&(W.x+=(U((P.z-R)/O*.026,.46)-W.x)*C),W.y+=(U((P.y-A)/O*.1,.4)-W.y)*po(1,O*14)}W.z=N,a[_].set(k,z,c,L),r[_].set(T,A,R,D)}let S=new Le,w=new $t,m=new To,g=_=>(m.radius=i3,m.center.set(_.x,_.y,_.z),w.intersectsSphere(m)?!0:(m.center.y=2*l3-_.y,w.intersectsSphere(m)));function M(_){let k=!1,z=!1;if(d.value>0){_.updateWorldMatrix(!0,!1);let c=S.copy(_.projectionMatrix).elements;for(let L of[0,5,8,9])c[L]/=c3;w.setFromProjectionMatrix(S.multiply(f3.copy(_.matrixWorld).invert()));for(let L=0;L<n&&!(k&&z);L++)r[L].w>0&&!(k&&o[L]<kn&&!(s[L].z>.01))&&g(a[L])&&(k=!0,z||=o[L]===kn||s[L].z>.01)}l.visible=k,b.visible=z}return{mesh:l,wings:b,ready:y,roll:o,of:E,pose:x,at:a,how:r,give:s,clock:h,all:d,held:!1,away:_=>{r[_].w=0},look:M,show(){let _=d.value>0;l.visible=_&&r.some(k=>k.w>0),b.visible=_&&o.some((k,z)=>(k===kn||s[z].z>.01)&&r[z].w>0)}}}var{sin:so,cos:zn,PI:p0,min:g3,max:jm,abs:v0,hypot:Vm,sqrt:Km}=Math,Qn=2*p0,w3=(e,t,o)=>e+(t-e)*o,wi=[36,52],Wo=.02,x0=[{at:[-14.6,-14.2],r:1.5,pads:7},{at:[23.2,20.6],r:1.3,pads:5}],y3=[[10.75,15.08,2.5],[-8.9,-18.1,2.4]],b3=(e,t)=>{let o=e-nt.centre[0],n=t-nt.centre[1];return v0(o*nt.axis[0]+n*nt.axis[1])<5.5&&v0(n*nt.axis[0]-o*nt.axis[1])<2.4},$m=[-.72,-.17];function Xm(e){let t=5190,o=()=>(t=Math.imul(t,1664525)+1013904223>>>0)/4294967296,n=[];for(let a of x0){let r=[];for(let s=0;s<9e3&&r.length<a.pads;s++){let i=o()*Qn,h=a.r*Km(o()),d=a.at[0]+zn(i)*h*1.25,v=a.at[1]+so(i)*h,f=o()*Qn,p=o(),u=e(d,v);if(u==null||u<$m[0]||u>$m[1]||y3.some(([b,y,E])=>Vm(d-b,v-y)<E)||b3(d,v))continue;let l=.085+.085*p**1.3;r.some(b=>Vm(b[0]-d,b[2]-v)<.98*(b[3]+l))||r.push([d,u,v,l,f,p])}n.push(...r)}return{pads:n}}function Ym(e,{level:t,time:o},n=!1){let a=Xm(e).pads,r=[],s=[],i=[],h=[],d=n?16:22,v=(b,y,E)=>(r.push(...b),s.push(y[0],y[1]),i.push(...E),r.length/3-1);for(let[b,,y,E,x,S]of a){let w=S>.82?.02:.004,m=[0,.5,.86,1],g=r.length/3;m.forEach((M,_)=>{for(let k=0;k<=d;k++){let z=x+.2+(Qn-.4)*k/d,c=1+.03*so(z*5+S*30)+.02*so(z*9),L=E*M*(_?c:0),T=_?1:0;v([b+zn(z)*L*T,Wo+.007+w*M**4*(1+.5*so(z*3+S*9))+.0025*M*M*so(z*4+S*20),y+so(z)*L*T],[b,y],[S*.9,(z-x)/Qn,M])}});{let M=r.length/3,_=jm(4,Math.round(Qn*E/.23));for(let k=0;k<=d;k++)for(let z of[0,1]){let c=x+Qn*k/d,L=E*1.03+.075*z;v([b+zn(c)*L,Wo+.012,y+so(c)*L],[b,y],[4+S*.9,k/d*_,z])}for(let k=0;k<d;k++){let z=M+k*2;h.push(z,z+2,z+1,z+1,z+2,z+3)}}for(let M=0;M<m.length-1;M++)for(let _=0;_<d;_++){let k=g+M*(d+1)+_;M&&h.push(k,k+1,k+d+1),h.push(k+1,k+d+2,k+d+1)}}let f=a.filter((b,y)=>y%4===1&&b[5]<.8);f.forEach(([b,,y,E,x,S],w)=>{let m=x+3,g=b+zn(m)*E*1.05,M=y+so(m)*E*1.05,_=.07+.02*(S*7.3%1),k=w%4===3?.55:1;if([[5,1,.16,.024,1],[7,.94,.42,.021,2],[6,.74,.78,.017,2],[5,.5,1.12,.012,2]].forEach(([c,L,T,A,R],D)=>{for(let N=0;N<c;N++){let O=x+(N+D*.37)/c*Qn,P=_*L,W=w3(1.35,T,k),C=zn(O),U=so(O),$=r.length/3;for(let V=0;V<=3;V++)for(let H=-1;H<=1;H++){let B=V/3,I=A/.024*.3*_*so(p0*g3(1,.12+B*.8))**.8*(V===3?.1:1)*H,Y=P*so(W)*B+P*.22*B*B-P*.16*(1-v0(H))*so(p0*B);v([g+C*(P*zn(W)*B+.006)-U*I,Wo+.012+.004*D+Y,M+U*(P*zn(W)*B+.006)+C*I],[b,y],[R+S*.9,H,B])}for(let V=0;V<3;V++)for(let H=0;H<2;H++){let B=$+V*3+H;h.push(B,B+1,B+3,B+1,B+4,B+3)}}}),k===1)for(let c=0;c<14;c++){let L=c*2.4,T=.004+.016*Km(c/14),A=zn(L),R=so(L),D=Wo+.03+.014*(1-c/20),N=r.length/3;v([g+A*T*.5-R*.002,Wo+.018,M+R*T*.5+A*.002],[b,y],[3,0,0]),v([g+A*T*.5+R*.002,Wo+.018,M+R*T*.5-A*.002],[b,y],[3,0,0]),v([g+A*T*1.3,D,M+R*T*1.3],[b,y],[3,0,1]),h.push(N,N+1,N+2)}});let p=new $e;p.setAttribute("position",new vt(r,3)),p.setAttribute("floats",new vt(s,2)),p.setAttribute("made",new vt(i,3)),p.setIndex(h),p.computeVertexNormals();{let b=p.attributes.normal;for(let y=0;y<b.count;y++)b.getY(y)<0&&b.setXYZ(y,-b.getX(y),-b.getY(y),-b.getZ(y))}let u=new ro({side:ut});u.name="water_lilies",u.customProgramCacheKey=()=>"water-lilies",u.onBeforeCompile=b=>{Object.assign(b.uniforms,{lilyLevel:t,lilyTime:o}),b.vertexShader=`attribute vec2 floats; attribute vec3 made; uniform float lilyLevel, lilyTime; varying vec3 vLily;
`+b.vertexShader.replace("#include <begin_vertex>",`vec3 transformed = position; vLily = made;
      { vec2 arm = position.xz - floats; float a = lilyTime * .62 + floats.x * 1.9 + floats.y * 1.3; transformed.y += lilyLevel - ${Wo.toFixed(3)} + .0016 * sin(a * 1.7) + dot(arm, vec2(sin(a), cos(a * .83))) * .018; transformed.xz += .012 * vec2(sin(a * .57), cos(a * .43)); transformed = mix(transformed, vec3(floats.x, ${(Wo-.05).toFixed(3)}, floats.y), smoothstep(${wi[0].toFixed(1)}, ${wi[1].toFixed(1)}, distance(cameraPosition.xz, floats))); }`),b.fragmentShader=`varying vec3 vLily;
`+b.fragmentShader.replace("#include <color_fragment>",_3)};let l=new Te(p,u);return l.name="water_lilies",l.userData.pads=a.length,l.userData.flowers=f.length,p.computeBoundingSphere(),l}var h0={toward:[-.866,-.5],run:1.02};function Zm(e,{level:t},o=!1){let n=o?9:14,a=[],r=[],s=[];for(let[v,,f,p,u]of Xm(e).pads){let l=jm(.03,Wo-e(v,f)),b=l*h0.run;for(let[y,E,x,S,w,m]of[[-.012,-.008,1.02,1.2,0,.34],[h0.toward[0]*b,h0.toward[1]*b,.84,1.1+.35*l,l/1.33,.52*Math.exp(-l*.9)]]){let g=a.length/3,M=v+y,_=f+E,k=(z,c,L)=>{a.push(M+zn(c)*p*z,Wo+.0035,_+so(c)*p*z),r.push(w,L)};k(0,0,m);for(let[z,c]of[[x*.82,m],[x*S,0]])for(let L=0;L<n;L++)k(z,u+L/n*Qn,c);for(let z=0;z<n;z++){let c=g+1+z,L=g+1+(z+1)%n;s.push(g,L,c,c,L,c+n,L,L+n,c+n)}}}let i=new $e;i.setAttribute("position",new vt(a,3)),i.setAttribute("shade",new vt(r,2)),i.setIndex(s),i.computeBoundingSphere();let h=new Et({uniforms:{lilyLevel:t},transparent:!0,depthWrite:!1,fog:!1,side:ut,vertexShader:`attribute vec2 shade; uniform float lilyLevel; varying float vShade; void main() { vec3 p = position; p.y += lilyLevel - ${Wo.toFixed(3)}; float far = distance(cameraPosition.xz, p.xz); vShade = shade.y * (1. - smoothstep(${(wi[0]*.7).toFixed(1)}, ${wi[0].toFixed(1)}, far)); p.xz += (cameraPosition.xz - p.xz) * shade.x / (shade.x + max(.05, cameraPosition.y - p.y)); gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.); }`,fragmentShader:`varying float vShade; void main() { gl_FragColor = vec4(.010, .034, .040, vShade);
      #include <colorspace_fragment>
    }`}),d=new Te(i,h);return d.name="lily_shade",d.renderOrder=2,d}var _3=`
{ float kind = floor(vLily.x + .0001), id = (vLily.x - kind) / .9; vec3 c;
  if (kind < .5) { float k = vLily.z, a = vLily.y * 6.28318, foot = fwidth(vLily.z), near = 1. - smoothstep(.05, .20, foot); float vein = abs(fract(vLily.y * 17. + .5) - .5) * 2.; vein = smoothstep(.16 + .10 * k, .02, vein) * smoothstep(.05, .3, k); float web = smoothstep(.30, .0, abs(fract(k * 7. + .25 * sin(a * 17.)) - .5)) * .3 * smoothstep(.2, .6, k);
    c = mix(vec3(.062, .170, .040), vec3(.185, .330, .070), fract(id * 7.31)); c = mix(c, vec3(.340, .390, .090), .55 * step(.86, fract(id * 13.7))); c *= .84 + .22 * k + .10 * sin(a * 3. + id * 20.); c = mix(c, c * 1.55 + .015, vein * .62 * near + web * near * .4); c = mix(c, vec3(.300, .110, .045), .70 * smoothstep(.90, 1., k + .03 * sin(a * 6. + id * 40.))); c = mix(c, vec3(.330, .245, .070), .6 * smoothstep(.55, .9, sin(a * 2. + id * 31.) * sin(k * 5. + id * 17.)));
    if (!gl_FrontFacing) c = mix(c, vec3(.260, .090, .060), .0); }
  else if (kind < 1.5) { c = mix(vec3(.360, .420, .190), vec3(.880, .760, .700), smoothstep(.05, .7, vLily.z)); }
  else if (kind < 2.5) { c = mix(vec3(.860, .610, .520), vec3(.960, .930, .850), smoothstep(.0, .55, vLily.z)); c *= .93 + .07 * sin(vLily.y * 14.) * (1. - smoothstep(.1, .4, fwidth(vLily.y))); c *= mix(.72, 1.06, smoothstep(.0, .5, vLily.z)); }
  else if (kind > 3.5) { float cell = floor(vLily.y), a = fract(sin(cell * 12.9 + id * 78.2) * 43758.5), b = fract(sin(cell * 39.3 + id * 11.1) * 24634.6), x = (fract(vLily.y) - .5) / mix(.22, .42, b); if (a > .36 || abs(x) > 1. || abs(vLily.z - .45 - .3 * (b - .5) + .15 * x * x) > .5 * max(.30, .8 * fwidth(vLily.z)) * (1. - x * x) || fwidth(vLily.z) > .55) discard; c = vec3(.300, .420, .440); }
  else c = mix(vec3(.760, .370, .030), vec3(.980, .720, .110), vLily.z);
  diffuseColor.rgb = c; }
`;var g0=.02,sr={c:new K(31.3,11.5,-3.2),r:3.4,y0:8.5,y1:14.5};function Qm(e){let t=e>>>0;return()=>{t=t+1831565813>>>0;let o=t;return o=Math.imul(o^o>>>15,o|1),o^=o+Math.imul(o^o>>>7,o|61),((o^o>>>14)>>>0)/4294967296}}var wa=(e,t,o)=>{let n=Math.min(1,Math.max(0,(o-e)/(t-e)));return n*n*(3-2*n)};function S3(e,t={},{side:o=ut,blending:n=Lf}={}){return new Et({uniforms:{uColor:{value:new ao},uColor2:{value:new ao},uAlpha:{value:1},uT:{value:0},...t},vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`uniform vec3 uColor, uColor2; uniform float uAlpha, uT; varying vec2 vUv;
      void main(){ vec2 p = vUv; float aa = fwidth(p.x) + fwidth(p.y); vec4 o = vec4(0.); ${e}
        o.a *= uAlpha; if (o.a < 0.02) discard; gl_FragColor = o;
        #include <colorspace_fragment>
      }`,transparent:!0,depthWrite:!1,side:o,blending:n,fog:!1})}function Jm({scene:e,camera:t,groundY:o,still:n=!1,lightTier:a=!1,wind:r=null,seed:s=Math.random()*1e9|0}){let i=Qm(s),h=(F,q)=>F+(q-F)*i(),d=0,v=new K,f=new K;function p(F,q,G=.7){t.getWorldDirection(v),v.y=0,v.lengthSq()<1e-6&&v.set(0,0,-1),v.normalize();let fe=Math.atan2(v.x,v.z)+(i()-.5)*G,ve=h(F,q);return new K(t.position.x+Math.sin(fe)*ve,0,t.position.z+Math.cos(fe)*ve)}let u=Um({scene:e,phone:a}),l=u.of("butterfly").map(F=>({id:F,ph:i()*10,pos:new K,vel:new K,goal:null,rest:0,h:.85,yaw:i()*6.28,perch:null,sat:0,stay:0,off:0,open:1,shown:!1,beat:i()*6.28,pace:[26,21,23,21,25,31][u.roll[F]],lift:0,nod:0,bank:0,up:0,glide:0,calm:h(1,4),kick:0,next:0,sink:0})),b={x:0,z:0,c:0};function y(F,q){let G=r?.();return b.c=G?K1(F,q,G.x,G.y,G.z):0,b.x=G?G.x*(.08+.42*b.c):0,b.z=G?G.y*(.08+.42*b.c):0,b}function E(F,q,G){let fe=u.roll[F.id],ve=fe===1||fe>1&&fe<5;F.calm-=q,ve&&F.calm<0&&G<.6&&(F.glide=h(.3,.8),F.calm=h(1.6,5)+F.glide),F.glide=Math.max(0,F.glide-q),F.glide||(F.beat+=q*F.pace*(.82+.45*G+.1*Math.sin(d*1.3+F.ph)));let ze=Math.sin(F.beat+.55*Math.sin(F.beat)),We=F.glide>0,Ke=.8+.26*Math.sin(F.beat/6.283*2.4+F.ph)*(1-G)+.2*G,it=We?.34+.05*Math.sin(d*9+F.ph)+.1*b.c:.66-.06*Ke+.7*Ke*ze;return F.open+=(it-F.open)*(We?Math.min(1,q*14):Math.min(1,q*60)),F.sink+=((We?1:0)-F.sink)*Math.min(1,q*5),F.lift=We?0:-.013*Ke*Math.sin(F.beat+.55*Math.sin(F.beat)-.5),F.nod=We?-.05:.1*Ke*Math.cos(F.beat),ze}let x=new Le,S=[],w={x0:-14,x1:38,z0:-20,z1:18},m=(F,q)=>(F-29.7)**2+(q+3.07)**2<1.9,g=m;function M(F,q,G){for(let fe=0;fe<30;fe++){let ve=F?new K(F.x+h(-G,G),0,F.z+h(-G,G)):new K(h(w.x0,w.x1),0,h(w.z0,w.z1));if(!(F&&Math.hypot(ve.x-F.x,ve.z-F.z)<q)&&o(ve.x,ve.z)>.25&&!g(ve.x,ve.z))return ve}return null}let _=!1,k=!1,z=h(15,35);function c(F){let q=l[0],G=F?new K(F.x,0,F.z):M(p(5,8,.3),0,1.5);return G?(q.pos.set(G.x,o(G.x,G.z)+q.h,G.z),q.goal=M(G,1,3),k=!0,!0):!1}let L=(F,q)=>(F[0]-q[0])**2+(F[1]-q[1])**2+(F[2]-q[2])**2,T=F=>F.stay>1e5,A=null,R=null,D=h(60,150);function N(F,q,G){return L([t.position.x,t.position.y,t.position.z],F)>G*G?!1:(O.set(F[0],F[1],F[2]).applyMatrix4(x),O.z<1&&Math.abs(O.x)<q&&Math.abs(O.y)<q)}let O=new K,P=()=>{t.updateMatrixWorld(),x.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse)};function W(F,q,G){let fe=Math.hypot(G[0]-F,G[2]-q);for(let ve=0;ve<fe-.9;ve+=.3)if(g(F+(G[0]-F)*ve/fe,q+(G[2]-q)*ve/fe))return!1;return!0}let C=F=>l.some(q=>q!==F&&q.pos.distanceToSquared(t.position)<64);function U(F,q){A=F,F.perch=q,F.sat=0,F.stay=h(7,14),F.fanAt=F.fanT=void 0}function $(F){let q=F.sat>0;F.perch=null,F.sat=F.stay=F.rest=0,F.off=2.5,F.lift=F.nod=0,F.beat=1.2,F.up=.9,A===F&&(A=R=null,D=d+(q?h(150,300):h(15,40)));let G=null;for(let ve=0;ve<12&&(G=M(F.pos,3,7),!(G&&W(G.x,G.z,[F.pos.x,0,F.pos.z])));ve++);F.goal=G||M()||F.goal;let fe=Math.atan2(F.goal.z-F.pos.z,F.goal.x-F.pos.x);F.vel.set(.6*Math.cos(fe),0,.6*Math.sin(fe))}function V(){if(D=d+3,g(t.position.x,t.position.z))return;P();let F=S.filter(ve=>ve[3]>1&&L([t.position.x,t.position.y,t.position.z],ve)>1&&N(ve,.8,8)&&W(t.position.x,t.position.z,ve));if(!F.length)return;let q=F[Math.floor(i()*F.length)],G=null,fe=1/0;for(let ve of R?[R]:l){let ze=L([ve.pos.x,0,ve.pos.z],[q[0],0,q[2]]);ze<fe&&W(ve.pos.x,ve.pos.z,q)&&(fe=ze,G=ve)}if(!G){R=null;return}R=G,fe<25?U(G,q):(G.goal=new K(q[0],0,q[2]),D=d+6)}let H=[0,1,0],B={lean:0,pitch:0};function I([F,q,G],fe){let ve=Math.cos(fe),ze=Math.sin(fe);return B.lean=-Math.asin(Math.max(-1,Math.min(1,ve*F-ze*G))),B.pitch=Math.atan2(ze*F+ve*G,q),B}function Y(F,q,G,fe){let ve=F.perch,ze=ve[4]?.n||H,We=ve[0]+.013*ze[0],Ke=ve[1]+.013*ze[1],it=ve[2]+.013*ze[2],fo=f.set(We-F.pos.x,0,it-F.pos.z),Je=fo.length(),hn=0,$o=0,jo=0;if(y(F.pos.x,F.pos.z),F.sat){F.sat+=q,F.pos.lerp(f.set(We,Ke,it),Math.min(1,q*5)),jo=1,F.sat>F.shift&&(F.turn=F.yaw+h(-1.1,1.1),F.shift=F.sat+h(2.5,7)),ee(F,F.turn??F.yaw,q*1.6),F.sat>(F.fanAt??=F.sat+h(1.5,3.5))&&(F.fanT=F.sat,F.fanAt=F.sat+h(3,6));let St=F.sat-(F.fanT??-9),Xo=St<2.8?Math.sin(St/2.8*Math.PI)**2:0,Yo=.5+.08*Math.sin(G*.37)+.04*Math.sin(G*1.13),Ft=Yo+(1.32-Yo)*Math.max(Xo,.9*wa(.55,.95,b.c));F.open+=(Ft-F.open)*Math.min(1,q*3),(F.sat>F.stay||t.position.distanceToSquared(F.pos)<.12)&&$(F)}else{let St=Math.min(1.1,.22+Je*.9),Xo=Math.atan2(fo.z,fo.x)+Math.min(1,Je)*(.8*Math.sin(G*.9)+.5*Math.sin(G*2.3));F.vel.lerp(f.set(Math.cos(Xo)*St,0,Math.sin(Xo)*St),Math.min(1,q*4)),Je<.25?(F.pos.x+=(We-F.pos.x)*Math.min(1,q*3.5),F.pos.z+=(it-F.pos.z)*Math.min(1,q*3.5)):(F.pos.addScaledVector(F.vel,q),F.pos.x+=.5*b.x*q,F.pos.z+=.5*b.z*q);let Yo=Ke+Math.min(.7,Je*.6)+.06*Math.sin(G*3.1)*Math.min(1,Je);F.pos.y+=(Yo-F.pos.y)*Math.min(1,q*3),F.vel.lengthSq()>1e-4&&Je>.12&&ee(F,Math.atan2(-F.vel.x,-F.vel.z),q*7),F.glide=0,F.calm=Math.max(F.calm,.5),E(F,q,.5);let Ft=Math.min(1,Je*6);hn=F.lift*Ft,$o=F.nod*Ft+.22*(1-Ft),jo=1-wa(.02,.25,Je+Math.abs(Ke-F.pos.y)),Je<.02&&Math.abs(Ke-F.pos.y)<.02&&(F.sat=.001,F.turn=F.yaw,F.shift=h(2,5))}let Ko=wa(.12,0,Math.hypot(We-F.pos.x,it-F.pos.z)+Math.abs(Ke-F.pos.y)),fa=I(ze,F.yaw);u.sit?.(F.id,F.perch&&ve[4]?.root?ve[4]:null,jo),u.pose(F.id,F.pos.x,F.pos.y+hn,F.pos.z,F.yaw,Ko*fa.lean+.03*Math.sin(G*1.3),Ko*fa.pitch+(1-Ko)*(.1+$o),F.open,fe,F.perch?Ko*(.55+.45*Math.cos(F.open)):0)}let ae=.8,ee=(F,q,G)=>{F.yaw+=Math.atan2(Math.sin(q-F.yaw),Math.cos(q-F.yaw))*Math.min(1,G)},te=new K;function j(F){if(_||(_=!0,l.forEach(q=>{let G=M();G&&(q.pos.set(G.x,o(G.x,G.z)+.85,G.z),q.goal=M(G,2,8))})),n&&!k){l.forEach(q=>u.away(q.id));return}if(!n&&d>=z&&C(null)&&(z=d+10),!n&&d>=z){let q=l[Math.floor(i()*l.length)],G=M(p(4,9,.5),0,1.5);G&&(q.goal=G),z=d+h(30,70)}!n&&S.length&&!A&&d>=D&&V(),A&&!T(A)&&(P(),N(A.perch,1.15,11)||$(A)),l.forEach((q,G)=>{if(!q.goal)return;let fe=d+q.ph,ve=q.perch,ze=!n||q===l[0]||T(q)?1:0;if(ve){Y(q,F,fe,ze);return}y(q.pos.x,q.pos.z),u.sit?.(q.id,null);let We=f.set(q.goal.x-q.pos.x,0,q.goal.z-q.pos.z),Ke=We.length();Ke<.6&&(q.rest+=F,q.rest>h(.5,3)&&(q.goal=(C(q)?M(t.position,10,22):i()<.75?M(q.pos,2,7):M())||q.goal,q.rest=0)),(q.next-=F)<0&&(q.next=h(.25,1.3),q.kick=h(-1,1),q.up=h(-.1,.28)),(q.dnext=(q.dnext||0)-F)<0&&(q.dnext=h(1.5,5.5),q.dh=h(-.18,.3),q.spd=h(.72,1.25)),q.dhs=(q.dhs||0)+((q.dh||0)-(q.dhs||0))*Math.min(1,F*.9);let it=Math.atan2(We.z,We.x)+(q.off>0?.3:1)*(.8*Math.sin(fe*.9)+.5*Math.sin(fe*2.3+G)+q.kick),fo=(Ke<.6?.35:1.1)*(q.spd||1)*(.8+.34*Math.max(0,q.s||0));q.vel.lerp(te.set(Math.cos(it)*fo+b.x,0,Math.sin(it)*fo+b.z),Math.min(1,F*3.6)),q.off=Math.max(0,q.off-F);{let St=q.pos.x-t.position.x,Xo=q.pos.y-t.position.y,Yo=q.pos.z-t.position.z,Ft=Math.hypot(St,Xo,Yo);if(Ft<ae&&Ft>.001){let qn=(ae-Ft)/ae*3;q.vel.x+=St/Ft*qn*F*4,q.vel.z+=Yo/Ft*qn*F*4,q.pos.y+=Xo/Ft*qn*F*.6}}if(q.off>0)q.pos.addScaledVector(q.vel,F);else if(g(q.pos.x,q.pos.z)){let St=M();St&&(q.pos.set(St.x,o(St.x,St.z)+q.h,St.z),q.goal=M(St,2,8)||St)}else g(q.pos.x+q.vel.x*F,q.pos.z+q.vel.z*F)?(q.vel.multiplyScalar(-.6),q.goal=M(q.pos,2,7)||M()||q.goal):q.pos.addScaledVector(q.vel,F);g(q.goal.x,q.goal.z)&&(q.goal=M(q.pos,2,7)||M()||q.goal);let Je=o(q.pos.x,q.pos.z);!(Je>.1)&&q.goal&&(q.goal=M(q.pos,0,4)||M());let $o=Math.max(Je,.02)+q.h+q.dhs+(q.up||0)-.22*q.sink,jo=$o-q.pos.y;q.s=-E(q,F,wa(-.15,.45,jo)),q.pos.y+=jo*Math.min(1,F*(q.glide?1.6:3.4));let Ko=q.yaw;q.vel.lengthSq()>.001&&ee(q,Math.atan2(-(q.vel.x-b.x),-(q.vel.z-b.z)),F*9);let fa=Math.max(-.6,Math.min(.6,Math.atan2(Math.sin(q.yaw-Ko),Math.cos(q.yaw-Ko))/Math.max(F,.004)*.16));q.bank=(q.bank||0)+(fa-(q.bank||0))*Math.min(1,F*7),u.pose(q.id,q.pos.x,q.pos.y+q.lift,q.pos.z,q.yaw,q.bank+.06*Math.sin(fe*1.7),.12+q.nod+.25*Math.max(-.4,Math.min(.6,jo)),q.open,ze)})}let J=u.of(kn).map(F=>({id:F,pos:new K,yaw:0,from:new K,to:new K,t0:0,hold:0,was:new K(0,-99,0),vx:0,vz:0,old:0,bank:0,tip:0})),ie=null,Z=h(8,18);function ne(){t.getWorldDirection(v);let F=x0.filter(({at:[q,G]})=>{let fe=q-t.position.x,ve=G-t.position.z,ze=Math.hypot(fe,ve);return ze>2&&ze<24&&(fe*v.x+ve*v.z)/ze>.3});if(F.length){let{at:[q,G]}=F[Math.floor(i()*F.length)];return new K(q,g0,G)}for(let q=0;q<24;q++){let G=p(3,16,1.1),fe=o(G.x,G.z);if(fe>-.25&&fe<.18)return G.y=Math.max(fe,g0),G}return null}function oe(F){let q=F||ne();if(!q)return!1;let G=i()<.6?1:2;return ie={t0:d,dur:h(26,48),c:q,n:G},J.forEach((fe,ve)=>{let ze=h(0,6.283);fe.to.set(q.x+h(-1,1),q.y+h(.9,1.4),q.z+h(-1,1)),fe.from.set(fe.to.x+7*Math.cos(ze),fe.to.y+1.2,fe.to.z+7*Math.sin(ze)),fe.t0=d,fe.dur=1.3,fe.hold=h(.6,2),fe.pos.copy(fe.from),fe.yaw=Math.atan2(fe.from.x-fe.to.x,fe.from.z-fe.to.z),fe.look=0,fe.was.y=-99,fe.vx=fe.vz=fe.bank=fe.tip=0,ve>=G&&u.away(fe.id)}),!0}let Q=0;function le(){let F=Math.min(.1,Math.max(0,d-Q));if(Q=d,!ie){!n&&d>=Z&&!oe()&&(Z=d+10);return}let q=d-ie.t0;if(q>ie.dur){ie=null,J.forEach(G=>u.away(G.id)),Z=d+h(14,40);return}J.forEach((G,fe)=>{if(fe>=ie.n)return;let ve=(d-G.t0)/G.dur;if(ve>=1&&d-G.t0>G.dur+G.hold){G.from.copy(G.pos);let Je=ie.c;G.to.set(Je.x+h(-2.2,2.2),0,Je.z+h(-2.2,2.2)),G.to.y=Math.max(o(G.to.x,G.to.z),g0)+h(.85,1.5),q>ie.dur-2&&(G.to.y+=6),G.t0=d,G.dur=.24+.1*G.to.distanceTo(G.from),G.hold=i()<.3?h(.12,.4):h(.7,2.6),G.look=h(-1.1,1.1)}let ze=1-Math.pow(1-Math.min(1,ve),2.4),We=wa(1,1.6,ve);G.pos.lerpVectors(G.from,G.to,ze),y(G.pos.x,G.pos.z);let Ke=d*(1.3+.23*fe)+fe*2.1;G.pos.x+=We*(.1*b.x+.05*Math.sin(Ke)),G.pos.z+=We*(.1*b.z+.05*Math.sin(Ke*.81+1)),G.pos.y+=We*(.035*Math.sin(Ke*1.37)+.008*Math.sin(d*11+fe));let it=G.to.x-G.from.x,fo=G.to.z-G.from.z;if(it*it+fo*fo>1e-6){let Je=Math.atan2(-it,-fo)+(ve>1.35?G.look:0);G.yaw+=Math.atan2(Math.sin(Je-G.yaw),Math.cos(Je-G.yaw))*(1-Math.exp(-F*(ve>1?5:14)))}if(F>1e-4){let Je=1/F,hn=(G.pos.x-G.was.x)*Je,$o=(G.pos.z-G.was.z)*Je,jo=Math.cos(G.yaw),Ko=Math.sin(G.yaw),fa=(Ft,qn)=>Math.max(-qn,Math.min(qn,Ft)),St=(hn-G.vx)*Je,Xo=($o-G.vz)*Je,Yo=Math.min(1,F*11);if(G.was.y>-50){let Ft=-(St*Ko+Xo*jo),qn=St*jo-Xo*Ko,Ax=Math.atan2(Math.sin(G.yaw-G.old),Math.cos(G.yaw-G.old))*Je;G.tip+=(fa(-.02*Ft,.55)+.05*Math.sin(d*1.7+fe)*We-G.tip)*Yo,G.bank+=(fa(-.022*qn+.09*Ax,.75)+.1*Math.sin(d*2.1+fe)*We-G.bank)*Yo}G.vx=hn,G.vz=$o,G.old=G.yaw,G.was.copy(G.pos)}u.pose(G.id,G.pos.x,G.pos.y,G.pos.z,G.yaw,G.bank,G.tip,1,Math.max(0,Math.min(1,q/.25,(ie.dur-q)/.8)))})}let he=!1;function pe(F){he=F}let me=`
    vec2 q = (p - .5) * 2.; float saw = abs(fract(q.y * 7. + abs(q.x) * 1.5) - .5), rib = q.x - .10 * sin(q.y * 2.2), lit = step(0., rib);
    float d = abs(rib) / (.60 * (1. - q.y * q.y) * (1. - .25 * q.y) + .07 * saw + .001), stem = step(q.y, -.80) * (1. - smoothstep(.03, .03 + 2. * aa, abs(rib)));
    o.a = max((1. - smoothstep(1. - aa * 4., 1. + aa * 4., d)) * step(-.90, q.y), stem);
    float fine = 1. - smoothstep(.02, .10, aa), vein = max(1. - smoothstep(.02, .06, abs(rib)), .5 * (1. - smoothstep(.03, .10, abs(fract(q.y * 3.5 - abs(rib) * 1.6) - .5)))) * fine;
    float dry = step(1.15, d + .55 * sin(q.y * 9. + rib * 5.) * .5 + .4 * q.y);
    o.rgb = uColor * mix(vec3(.62, .66, .74), vec3(1.22, 1.16, .98), lit); o.rgb = mix(o.rgb, o.rgb * vec3(1.25, .72, .45), .8 * dry); o.rgb = mix(o.rgb, uColor * 1.5, .55 * vein);`,X=Array.from({length:5},()=>{let F=S3(me),q=new Te(new Ao(.13,.21),F);return q.visible=!1,e.add(q),{l:q,m:F,st:null}}),re=h(60,180);function ce(F){let q=X.find(ze=>!ze.st);if(!q)return;let G=h(0,Math.PI*2),fe=sr.r*Math.sqrt(i()),ve=F||new K(sr.c.x+Math.cos(G)*fe,h(sr.y0,sr.y1),sr.c.z+Math.sin(G)*fe);q.st={t0:d,p0:ve.clone(),fall:h(.55,.85),sway:h(.25,.5),per:h(1.3,2.2),ph:h(0,6),a:h(0,6.283),turn:h(-1.1,1.1),tilt:h(.7,1.15),drift:new Me(h(-.1,.12),h(-.12,.12)),gone:new Me,landed:-1,lie:new It},q.m.uniforms.uColor.value.set(i()<.6?"#7d9a3c":i()<.5?"#b7a640":"#a7863a"),q.l.visible=!0,q.l.position.copy(ve)}let ke=0,we=new K,Oe=new K(0,1,0),Ae=new It,Ne=new It().setFromAxisAngle(new K(1,0,0),-Math.PI/2);function _e(){let F=Math.min(.1,Math.max(0,d-ke));ke=d,!n&&d>=re&&(t.position.distanceTo(sr.c)<70&&ce(),re=d+h(120,300)),X.forEach(q=>{let G=q.st;if(!G)return;let fe=d-G.t0;if(G.landed<0){let ve=G.p0.y-G.fall*fe;y(q.l.position.x,q.l.position.z),G.gone.x+=(G.drift.x+1.5*b.x)*F,G.gone.y+=(G.drift.y+1.5*b.z)*F;let ze=fe*6.283/G.per+G.ph,We=Math.sin(ze),Ke=wa(0,.8,fe),it=Math.cos(G.a+.25*fe*G.turn),fo=Math.sin(G.a+.25*fe*G.turn),Je=G.p0.x+G.gone.x+G.sway*Ke*We*it,hn=G.p0.z+G.gone.y+G.sway*Ke*We*fo,$o=o(Je,hn)+.03;ve+=.45*G.sway*Ke*We*We,q.l.position.set(Je,Math.max(ve,$o),hn),q.l.quaternion.setFromAxisAngle(we.set(-fo,0,it),G.tilt*Ke*(We+.18*Math.sin(ze*2.7))).multiply(Ae.setFromAxisAngle(Oe,G.ph+G.turn*fe+.5*We)).multiply(Ne),ve<=$o&&(G.landed=d,G.lie.setFromAxisAngle(we,h(-.25,.25)).multiply(Ae).multiply(Ne))}else{let ve=(d-G.landed)/6;q.l.quaternion.slerp(G.lie,1-Math.exp(-F*9)),q.m.uniforms.uAlpha.value=1-wa(.5,1,ve),ve>1&&(q.st=null,q.l.visible=!1,q.m.uniforms.uAlpha.value=1)}})}let Ee=null,ot=null,je=null,Ye=!1,Vt=!1,_t=!1,Ot=h(6,12),Ct={get flying(){return Ye},get gulls(){return Ee},others:!1,day(F){Ee?.day(F)},lit(F){Ct.by=F,Ee?.lit(F)},by:null},ca=()=>{ot||=Re(()=>import("./island-gulls-YESA4I3I.js"),"the gulls").then(({createIslandGulls:F})=>{Ee=F({scene:e,camera:t,phone:a,rand:i,...je}),Ee.lit(Ct.by)}).catch(F=>console.warn("the gulls did not load; none fly",F))};function mn(){if(!(!je||n&&!_t)){if(!Ee){(Vt||d>Ot-4)&&ca();return}!Ye&&Ee.ready&&(Vt||d>=Ot&&!he&&!Ct.others)&&(Vt=!1,Ye=!0,Ee.start(d)),!Ee.update(d,Ct.others)&&Ye&&(Ye=!1,Ot=d+h(25,50))}}for(let F of[u.mesh,u.wings])F.userData.soon=!0;let Vo=null,Oa=null,dn=!1;function Ca(){let F=t.position,q=(!n||dn)&&!he&&F.x>0&&F.x<42&&F.y<9&&Math.abs(F.z)<21;q&&Rr(),Vo?.update(d,q)}function Rr(){return Oa||=Re(()=>import("./seeds-GWU4HUGW.js"),"the seeds").then(({createSeeds:F,SEEDS:q})=>{let G=Qm(361),fe=[];for(let ve=0;ve<q[a?"light":"full"];ve++){let ze=12+17*G(),We=15*G()-8,Ke=o(ze,We);Ke>.2&&fe.push(ze,Ke+.22,We)}return fe.length?(Vo=F(fe,{wind:r,all:u.all}),Vo.points.visible=!1,e.add(Vo.points),Vo.points):null}).catch(F=>(console.warn("no seeds fly",F),null))}function Rs(F){u.held||(u.clock.value=d%512,j(F),le(),u.show())}function Ds(F){n||(d+=F),Ca(),Rs(F),_e(),mn()}function Ns(F,q){F==="seeds"?(dn=!0,Ca()):F==="butterflies"?c(q&&new K(...q)):F==="settle"?l.slice(0,1).forEach((G,fe)=>{let ve=S.filter(We=>We[3]>1&&L([t.position.x,t.position.y,t.position.z],We)>1);q&&ve.sort((We,Ke)=>L(We,q)-L(Ke,q));let ze=ve.at((fe*5+3)%11);ze&&(k=!0,G.goal=new K(ze[0],ze[1],ze[2]),G.pos.set(ze[0],ze[1]+.012,ze[2]),G.yaw=fe*2.1,U(G,ze),G.sat=.001,G.stay=1e6,G.pos.y=ze[1])}):F==="dragonflies"?oe(q&&new K(...q)):F==="leaf"?ce(q&&new K(...q)):F==="flock"?(Vt=_t=!0,mn()):F==="gull"&&(_t=!0,ca(),Ee?.visit.now(d))}function Bs(F){d+=F,Ca(),Rs(F),_e(),mn()}return{update:Ds,show:Ns,step:Bs,sow:Rr,setQuiet:pe,overPost(F){je=F},setKeepOut(F){g=(q,G)=>m(q,G)||F(q,G)},setPerches(F){S=F},insects:u,get t(){return d},parts:{flies:l,darters:J,leaves:X,flock:Ct}}}var ed=`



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
`;function yi(e,t){let[o,n]=t.transition,a=Math.max(0,Math.min(1,(e-o)/(n-o)));return e*(1-t.reduction*a*a*(3-2*a))}function E3(e,t,o){let n=o.originalGround,a=Math.max(0,Math.min(n.N-1,(e-n.x0)/n.cw-.5)),r=Math.max(0,Math.min(n.N-1,(t-n.z0)/n.ch-.5)),s=Math.min(n.N-2,Math.floor(a)),i=Math.min(n.N-2,Math.floor(r)),h=a-s,d=r-i,v=n.h[i*n.N+s],f=n.h[i*n.N+s+1],p=n.h[(i+1)*n.N+s],u=n.h[(i+1)*n.N+s+1];return(v+(f-v)*h)*(1-d)+(p+(u-p)*h)*d}function td(e,t,o){if(e.userData.terrainProfile===o.version){console.info("terrain: baked profile "+o.version);return}e.updateMatrixWorld(!0);for(let[r,s]of Object.entries(o.offsets)){let i=e.getObjectByName(r);if(!i)throw Error("Missing grounded landmark: "+r);let h=new t.Vector3(0,s,0);if(i.parent){let d=i.parent.matrixWorld.clone().invert();h.applyMatrix3(new t.Matrix3().setFromMatrix4(d))}i.position.add(h)}e.updateMatrixWorld(!0);let n=e.getObjectByName("WEB_island");if(!n)throw Error("Missing island");let a=new t.Vector3;n.traverse(r=>{if(!r.isMesh)return;let s=r.material.name==="WEB_island_mat",i=r.matrixWorld.clone().invert(),h=r.geometry.attributes.position;for(let d=0;d<h.count;d++){if(a.fromBufferAttribute(h,d).applyMatrix4(r.matrixWorld),s)a.y=yi(a.y,o);else{let v=E3(a.x,a.z,o);a.y+=yi(v,o)-v}a.applyMatrix4(i),h.setXYZ(d,a.x,a.y,a.z)}h.needsUpdate=!0,s&&r.geometry.computeVertexNormals(),r.geometry.computeBoundingBox(),r.geometry.computeBoundingSphere()}),e.userData.terrainProfile=o.version}var w0={_broot:0,_bmeta:3,_sroot:6,_smeta:9,_leaf_pivot:12,_leaf_axis:15,_leaf_seed:18},y0=new Map,b0=(e,t)=>!!(e.attributes[t]||e.userData.treeRows&&t in w0);function od(e,t){let o=e.attributes[t],n=e.userData.treeRows;if(o)return o;if(!n||!(t in w0))return null;let a=w0[t],{rows:r,ids:s}=n,i=(h,d)=>r[s.getX(h)*20+a+d];return{count:s.count,getX:h=>i(h,0),getY:h=>i(h,1),getZ:h=>i(h,2)}}function nd(e,t,o){if(y0.get(t)?.rows!==o){let a=Math.ceil(o.length/4/1024),r=new Float32Array(1024*a*4);r.set(o);let s=new Do(r,1024,a,pn,Ws);s.magFilter=s.minFilter=zo,s.needsUpdate=!0,y0.set(t,{rows:o,uniforms:{uTreeTab:{value:s},uTreeTabW:{value:1024}}})}e.userData.treeTable=t,e.userData.treeRows={rows:o,ids:e.attributes._tree_id}}var _0=e=>e.userData.treeRows?y0.get(e.userData.treeTable).uniforms:null;var S0=[0,2,3,0,3,4,0,4,1,0,6,5,0,7,6,0,1,7],M3=[0,3,4,0,4,1,0,7,6,0,1,7],k3=[0,3,1,0,1,6],E0=.72,nn=[S0,M3,k3],Ln=S0.length,ad=Ln/3;function rd(e,t){let o=0,n=e.length*ad;for(;o<n;){let a=o+n>>1;e[a/ad|0]>t?n=a:o=a+1}return o*3}function sd(e,t,o){let n=e.index.array,a=n.length/Ln;if(!a||a>65536||!Number.isInteger(a))return null;let r=new Uint32Array(a),s=new Float32Array(a);for(let l=0;l<a;l++){let b=l*Ln,y=n[b];for(let x=1;x<Ln;x++)if(n[b+x]!==y+S0[x])return null;let E=Math.min(4095,Math.max(0,t(y)*4096|0));r[l]=E<<16|l}r.sort();for(let l=0;l<a;l++)s[l]=t(n[(r[l]&65535)*Ln]);let i=rd(s,o),h=i/Ln,d=[],v=0,f=Math.ceil(h*E0),p=l=>l===2?f:h;nn.forEach((l,b)=>{d.push(v),v+=p(b)*l.length});let u=new n.constructor(v);for(let l=0;l<h;l++){let b=n[(r[l]&65535)*Ln];nn.forEach((y,E)=>{if(l<p(E))for(let x=0;x<y.length;x++)u[d[E]+l*y.length+x]=b+y[x]})}return e.setIndex(new e.index.constructor(u,1)),{split:i,seeds:s,at:d,lasts:f}}function M0(e,{split:t,seeds:o,at:n,lasts:a},r,s,i){let h=rd(o,r)/Ln,d=i?2:Math.min(2,Math.floor(s)),v=nn[d].length,f=d<2&&h*Ln===t?Math.floor(h*(s-d)):0;d===2?e.setDrawRange(n[2],Math.min(h,a)*v):e.setDrawRange(n[d]+f*v,(h-f)*v+(f?Math.min(f,d===1?a:f)*nn[d+1].length:0))}var{sin:ya,cos:bi,min:Si,max:lr,abs:L0,hypot:Ei,PI:id,exp:z3,log:t6,floor:ld,round:$r}=Math,Mi=(e,t=0,o=1)=>Si(o,lr(t,e)),Tn=(e,t,o)=>e+(t-e)*o,k0=1/2048,z0=[[7,9],[6,8],[6,8]],cd=[.165,.285],L3=e=>()=>{e=e+1831565813|0;let t=Math.imul(e^e>>>15,1|e);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296},jr=(e,t)=>[e[1]*t[2]-e[2]*t[1],e[2]*t[0]-e[0]*t[2],e[0]*t[1]-e[1]*t[0]],Kr=(e,t)=>e[0]*t[0]+e[1]*t[1]+e[2]*t[2],Kt=e=>{let t=Ei(e[0],e[1],e[2])||1;return[e[0]/t,e[1]/t,e[2]/t]};function fd(e,t){let o=new DataView(t).getUint32(0,!0),n=JSON.parse(new TextDecoder().decode(new Uint8Array(t,4,o))),a=new Uint8Array(n.points*8),r=new Uint8Array(n.chains*8);e.decodeVertexBuffer(a,n.points,8,new Uint8Array(t,4+o,n.a)),e.decodeVertexBuffer(r,n.chains,8,new Uint8Array(t,4+o+n.a,n.b));let s=new Int16Array(a.buffer),i=new Uint16Array(r.buffer),h=[],d=0;for(let v=0;v<n.chains;v++){let f=[];for(let p=0;p<i[v*4];p++,d++)f.push([s[d*4]*k0+gn[0]+1.5,s[d*4+1]*k0+gn[1]+9,s[d*4+2]*k0+gn[2],.001*z3(s[d*4+3]/4096)]);h.push({P:f,row:i[v*4+1],leafy:i[v*4+2]>0,hand:i[v*4+2]-1,lobe:i[v*4+3]})}return{lobes:n.lobes,rows:n.rows,chains:h}}var ir=Kt([.84,.242,.485]);function T3(e,t,o,n,a){let r=L3(n*7919+17),s=e.P,i=s.length,h=s[i-1],d=u=>{let l=Si(u*(i-1),i-1.001),b=ld(l);return[0,1,2].map(y=>Tn(s[b][y],s[b+1][y],l-b))},v=r()<.5?1:-1,f=Kt([(h[0]-t[0])/t[3]**2,(h[1]-t[1])/t[4]**2,(h[2]-t[2])/t[5]**2]),p=Tn(.82,1.18,r());for(let u=0;u<3;u++){let l=u>0,b=z0[u][0]+ld(r()*(z0[u][1]-z0[u][0]+1)),y=l?Tn(.16,.44,r())+.3*(u-1):.3,E=d(y),x=l?E:d(.7),S=l?h:d(1),w=Kt([0,1,2].map(A=>(x[A]-o[A])/o[3])),m=Kt([0,1,2].map(A=>w[A]*.7+f[A]*.7)),g=Kt([0,1,2].map(A=>m[A]+ir[A]*.22+(A===1?.42:0)+(r()-.5)*.5)),M=Kt([0,1,2].map(A=>S[A]-E[A])),_=[0,1,2].map(A=>M[A]*(l?.35:1)+m[A]*.25+(A===1?-.42:0)+(A===0?.16:0)),z=(A=>{let R=Kr(A,g);return Kt(A.map((D,N)=>D-g[N]*R))})(_),c=jr(g,z),L=l?Kt(z.map((A,R)=>A*.55+c[R]*v*(u===1?.85:-.85))):z,T=jr(g,L);for(let A=0;A<b;A++){let R=A===b-1,D=A/(b-1),N=R?0:A%2?1:-1,O=l?(D-.5)*2.1:N*Tn(1.02,.52,D),P=l?E.map((I,Y)=>I+L[Y]*.035*r()):d(Tn(y,1,D)),W=(r()-.5)*.75,C=bi(O+(r()-.5)*.26),U=ya(O+(r()-.5)*.26),$=Kt([0,1,2].map(I=>L[I]*C+T[I]*U+g[I]*(.04+.1*r())+(I===1?-.16:0))),V=[0,1,2].map(I=>g[I]-T[I]*(N*.12+W)+(r()-.5)*.22),H=Kr(V,$),B=Kt(V.map((I,Y)=>I-$[Y]*H));a({at:P,axis:$,normal:B,long:Tn(cd[0],cd[1],r())*p*(R?1.15:1-.16*L0(D-.45)),wide:Tn(.28,.37,r()),seed:r(),bend:Tn(.15,.6,r()),fold:Tn(.06,.26,r()),out:m,mid:x})}}}var _i=Kt([ir[0],ir[1]+.75,ir[2]]),A3=(e,t)=>{let o=9;for(let n of t)o=Si(o,Ei((e[0]-n[0])/n[3],(e[1]-n[1])/n[4],(e[2]-n[2])/n[5]));return Mi((.9-o)/.34)},R3=(e,t,o)=>{let n=[(e[0]-t[0])/t[3],(e[1]-t[1])/t[4],(e[2]-t[2])/t[5]],a=o?[0,1,2].map(r=>(e[r]-o[r])/o[3]):[0,0,0];return Mi(Kr(n,_i)*.85+Kr(a,_i)*.72,-1,1)},T0=Kt([-.7,.7,-.1]),D3=(e,t)=>Mi(Kr([0,1,2].map(o=>(e[o]-t[o])/t[o+3]),T0),-1,1),N3=(e,t)=>$r((t*.5+.5)*255)*4+e,An={along:[0,1,.12,.4,.74,.12,.4,.74,.04,.25,.58,.88,.04,.25,.58,.88],across:[0,0,-.62,-1,-.64,.62,1,.64,-.36,-.9,-.9,-.36,.36,.9,.9,.36]};function B3(e,t){let o=[];for(let n of e)if(n.leafy){let a=o[n.hand]||={s:[0,0,0],n:0,tips:[],lobe:t[n.lobe]},r=n.P.at(-1);for(let s=0;s<3;s++)a.s[s]+=r[s];a.n++,a.tips.push(r)}return o.map(n=>{let a=n.s.map(h=>h/n.n),r=n.lobe,s=Kt([0,1,2].map(h=>(a[h]-r[h])/r[h+3]**2)),i=.3;for(let h of n.tips)i=lr(i,Ei(h[0]-a[0],h[1]-a[1],h[2]-a[2]));return[...a.map((h,d)=>h-s[d]*.22*i-(d===1?.06:0)),i+.06]})}function H3({chains:e,lobes:t,rows:o},n=1){let a=[],r=B3(e,t);e.forEach((b,y)=>{b.leafy&&T3(b,t[b.lobe],r[b.hand],y,E=>{E.seed<=n&&a.push({...E,row:b.row,lobe:t[b.lobe],hand:r[b.hand]})})});let s=a.length,i=nn[0],h=An.along.length,d=new Float32Array(s*h*3),v=new Int8Array(s*h*4),f=new Uint16Array(s*h*2),p=new Uint16Array(s*h),u=new Uint32Array(s*i.length),l=new Float32Array((o.length+s)*20);return o.forEach((b,y)=>l.set(b,y*20)),a.forEach((b,y)=>{let{at:E,axis:x,normal:S,long:w,wide:m,bend:g,fold:M}=b,_=jr(x,S),k=o.length+y,z=k*20,c=A3(b.mid,t);l.set(o[b.row],z),l.set(E,z+12),l.set(x,z+15),l[z+18]=b.seed,l[z+19]=N3(lr(-1,R3(b.mid,b.lobe,b.hand)-.95*c),lr(-1,D3(b.mid,b.lobe)-.55*c));for(let L=0;L<h;L++){let T=y*h+L,A=An.along[L],R=An.across[L],D=g*A,N=bi(D),O=ya(D),P=w*m*L0(R),W=Math.sign(R);for(let C=0;C<3;C++)d[T*3+C]=E[C]+w*A*(x[C]*N-S[C]*O*.55)+_[C]*W*P*bi(M)+S[C]*P*ya(M),v[T*4+C]=$r(Mi((S[C]*N+x[C]*O)*.94-_[C]*W*ya(M),-1,1)*127);f[T*2]=$r((R*.5+.5)*65535),f[T*2+1]=$r(A*65535),p[T]=k}for(let L=0;L<i.length;L++)u[y*i.length+L]=y*h+i[L]}),{n:s,position:d,normal:v,uv:f,id:p,index:u,table:l}}function W3({chains:e},t=!1){let o=[],n=[],a=[],r=[],s=[],i=[],h=[],d=[],v=0;for(let f of e){let p=f.P[0][3],u=t?p>.1?9:p>.045?6:p>.016?4:3:p>.1?14:p>.045?9:p>.016?6:3,l=t&&f.leafy?[f.P[0],f.P.at(-1)]:f.P,b=l.length,y=null,E=0;for(let x=0;x<b;x++){let S=l[lr(0,x-1)],w=l[Si(b-1,x+1)],m=Kt([w[0]-S[0],w[1]-S[1],w[2]-S[2]]);y||(y=L0(m[1])<.9?[0,1,0]:[1,0,0]);let g=Kt(jr(m,y)),M=jr(g,m);y=M,x&&(E+=Ei(l[x][0]-l[x-1][0],l[x][1]-l[x-1][1],l[x][2]-l[x-1][2]));for(let _=0;_<=u;_++){let k=_/u*2*id,z=bi(k),c=ya(k),L=l[x][3]*(p>.045?1+.07*ya(3*k+E*1.7)+.05*ya(5*k-E*2.3):1);for(let T=0;T<3;T++){let A=g[T]*z+M[T]*c;o.push(l[x][T]+A*L),n.push($r(A*127))}n.push(0),a.push(_/u*2*id*lr(.05,p)*.97,E*.16),r.push(f.row),s.push(l[x][3]),i.push(36+z*p,9.6+E*1.05+f.row*1.3,c*p)}if(x)for(let _=0;_<u;_++){let k=v+(x-1)*(u+1)+_,z=k+u+1,c=[k,k+1,z,z,k+1,z+1];h.push(...c),p>.02&&d.push(...c)}}v+=b*(u+1)}return{position:Float32Array.from(o),normal:Int8Array.from(n),uv:Float32Array.from(a),id:Uint16Array.from(r),girth:Float32Array.from(s),grain:Float32Array.from(i),near:Uint32Array.from(h),far:Uint32Array.from(d)}}function ud(e,{keep:t,phone:o}){let n=H3(e,t),a=W3(e,o),r=new $e,s=new $e,i=(h,d,v,f,p=!1)=>h.setAttribute(d,new ye(v,f,p));i(r,"position",a.position,3),i(r,"normal",a.normal,4,!0),i(r,"uv",a.uv,2),i(r,"_tree_id",a.id,1),i(r,"_girth",a.girth,1),i(r,"color",Uint8Array.from({length:a.girth.length*4},(h,d)=>d%4===3?255:J1[d%4]*255*eu(a.position[(d>>2)*3+1])),4,!0),i(r,"_grain",a.grain,3),r.setIndex(new ye(a.near,1)),i(s,"position",n.position,3),i(s,"normal",n.normal,4,!0),i(s,"uv",n.uv,2,!0),i(s,"_tree_id",n.id,1),s.setIndex(new ye(n.index,1));for(let h of[r,s])nd(h,"crown",n.table),h.computeBoundingBox(),h.computeBoundingSphere();return{wood:r,leaf:s,far:new ye(a.far,1),box:new tt(new K(...gn)).union(r.boundingBox).union(s.boundingBox),leaves:n.n}}var A0=e=>`vec3(${e.map(t=>t.toFixed(4))})`,cr={full:-.015,phone:-.05,view:-.1},P3=[[.1,10.1,.62],[1.2,9.05,.6],[1.75,10.3,.56],[-.8,9.15,.56],[.85,8,.56]],R0=`float crownPatch(vec3 p){ return clamp(.5+.30*sin(1.15*p.x+.70*p.y+1.3*sin(.80*p.z+.50*p.y))+.30*sin(1.40*p.z-.90*p.y+1.1*sin(.90*p.x+2.)),0.,1.); }
`,md=R0+`
float crownTurn=0.; vec2 crownFrom=vec2(.8665,.4992);
float crownUnderSun(vec3 sun,float clump,float sky){
  crownTurn=1.-smoothstep(.20,.90,dot(sun,${A0(ir)})); crownFrom=normalize(sun.xz+vec2(1e-4,0.)); if(crownTurn<=0.) return clump;
  vec3 key=normalize(sun+vec3(0.,.75,0.)); vec2 by=vec2(dot(key,${A0(_i)}),dot(key,${A0(T0)}));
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
  ${P3.map(([e,t,o])=>`{ vec2 q=(at-vec2(${e.toFixed(2)},${t.toFixed(2)}))/${o.toFixed(2)}; q=vec2(.82*q.x-.57*q.y,1.5*(.57*q.x+.82*q.y)); best=min(best,dot(q,q)); }`).join(`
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
`,dd=`
vec3 crownTone(vec3 belly,float lit,float patch_){

  vec3 c=mix(mix(vec3(.0050,.0135,.0095),belly,smoothstep(-.90,-.66,lit)),mix(vec3(.050,.106,.043),vec3(.096,.116,.026),smoothstep(-.24,-.10,lit)),smoothstep(-.38,-.24,lit));
  c=mix(c,vec3(.268,.290,.044),smoothstep(-.02,.12,lit));

  float high=lit+.30*(patch_-.5);
  c=mix(c,vec3(.322,.376,.054),smoothstep(.34,.44,high)); c=mix(c,vec3(.462,.444,.060),smoothstep(.70,.80,high)); c=mix(c,vec3(.575,.540,.110),smoothstep(1.02,1.14,high));
  return c*mix(vec3(1.),mix(vec3(.80,.98,1.10),vec3(1.10,1.,.90),patch_),smoothstep(-.10,.20,lit));
}
`;var fr=[2,0,8,3,2,9,4,3,10,1,4,11,0,5,12,5,6,13,6,7,14,7,1,15],hd=4.5,pd=2600,ki=fr.reduce((e,t,o)=>{if(o%3||o>=12)return e;let[n,a,r]=fr.slice(o,o+3),s=i=>((i[n]+i[a])/2/i[r]).toFixed(4);return e.push(`${s(An.across)},${s(An.along)}`),e},[]);function O3(e,t,o,n){let a=e.length/3,r=[],s=new Uint32Array(33),i=o,h=d=>{let v=e[d*3]-t.x,f=e[d*3+1]-t.y,p=e[d*3+2]-t.z;return v*v+f*f+p*p};for(let d=0;d<a;d++){let v=Math.sqrt(h(d))/o;v<1&&s[Math.floor(v*32)+1]++}for(let d=1,v=0;d<33;d++){if(v+s[d]>n){i=o*(d-1+(n-v)/s[d])/32;break}v+=s[d]}for(let d=0;d<a&&r.length<n;d++)h(d)<i*i&&r.push(d);return r.reach=i,r}var D0={value:0},vd=`uniform float uLeafRim;
vec3 leafRim(int id,vec3 p,vec3 at,vec3 axis){
  int c=id&15; if(c<8) return p;
  c&=3; vec2 k=c==0?vec2(${ki[0]}):c==1?vec2(${ki[1]}):c==2?vec2(${ki[2]}):vec2(${ki[3]});
  k=mix(k,vec2(1.),1.-smoothstep(.6,1.,distance(at,cameraPosition)/max(uLeafRim,.01)));
  vec3 v=p-at, a=axis*dot(v,axis); return at+a*k.y+(v-a)*k.x;
}
`;function xd(e,t=D0){let o=e.geometry,n=An.along.length,{rows:a,ids:r}=o.userData.treeRows,s=r.count/n,i=new Float32Array(s*3);for(let l=0;l<s;l++){let b=r.getX(l*n)*20+12;for(let y=0;y<3;y++)i[l*3+y]=a[b+y]}let h=new $e,d=new ye(new Uint32Array(pd*fr.length),1);Object.assign(h.attributes,o.attributes),h.userData={...o.userData,dynamic:!0},h.setIndex(d),h.boundingSphere=o.boundingSphere,h.boundingBox=o.boundingBox,h.setDrawRange(0,0);let v=new Te(h,e.material),f=new K,p=new K(1e6,0,0);v.name="leaf rims",v.visible=!1,v.castShadow=!1,v.receiveShadow=e.receiveShadow,v.renderOrder=e.renderOrder,e.add(v);let u=0;return{mesh:v,update(l){if(e.worldToLocal(f.copy(l.position)),f.distanceTo(h.boundingSphere.center)>h.boundingSphere.radius+hd){v.visible=!1,p.x=1e6,t.value=0;return}let b=p.x===1e6;if(f.distanceToSquared(p)<.04){t.value+=(u-t.value)*(u<t.value?1:.1);return}p.copy(f);let y=O3(i,f,hd,pd),E=d.array,x=0;for(let S of y)for(let w of fr)E[x++]=S*n+w;u=y.reach-.2,t.value=b?u:Math.min(u,t.value+.1*Math.max(0,u-t.value)),h.setDrawRange(0,x),v.visible=x>0,d.clearUpdateRanges(),d.addUpdateRange(0,x),d.needsUpdate=!0}}}var Xr=e=>{let t=String(+e.toFixed(4));return t.includes(".")?t:t+"."},Yr={from:.1,leaves:.78,light:.7,first:.18};var l6=[[-.37,.78,.5],[-1.12,.98,.48],[-.72,.78,.44]].map(([e,t,o])=>[Math.cos(t)*Math.cos(e),Math.sin(t),Math.cos(t)*Math.sin(e),o]),gd=`float inUnder(){ float hem=8.1-cameraPosition.y; return smoothstep(.10,.21,hem/length(vec3(cameraPosition.x-30.2,hem,cameraPosition.z+3.))); }
`,wd=gd+`
float leafUnder(vec3 at){
  float steep=smoothstep(${Xr(Yr.from)},${Xr(Yr.leaves)},normalize(at-cameraPosition).y)*inUnder();
  return 1.-.24*steep*(1.-smoothstep(7.5,8.9,at.y));
}
`,yd=`float crownThrough(float thin,float shell,float clump,float sky,float stroke,float r2){ return clamp(.50*thin+.34*shell+.26*clump+.14*sky+.80*(stroke-.5)+.07*(r2-.5)-.02,0.,1.); }
`,bd=gd+`
vec3 crownUnder(vec3 col,float value,float up,float through_,float r1,float r2){
  float in_=inUnder(), steep=smoothstep(${Xr(Yr.from)},${Xr(Yr.light)},up)*in_;
  vec3 lit=mix(vec3(.0085,.0260,.0165),mix(vec3(.040,.104,.040),vec3(.092,.126,.022),smoothstep(.36,.42,through_)),smoothstep(.22,.30,through_)); lit=mix(lit,vec3(.262,.318,.046),smoothstep(.46,.60,through_))*(.90+.20*r1);
  col=mix(col,max(col,lit),mix(${Xr(Yr.first)}*in_,1.,steep)*(1.-smoothstep(.30,.70,value)));
  return mix(col,vec3(.285,.360,.052)*(.86+.28*r2),.88*steep*smoothstep(.42,.80,value));
}
`;var Rn={gold:[[26,72,84],[96,150,60],[200,208,76],[228,210,116]],through:[[196,204,54],[236,206,66]],dusk:[[40,62,92],[50,106,108],[150,104,132]]},zi={through:[[40,102,34],[146,176,46]],gold:[142,176,48],cool:[40,96,78]},ur={shade:[30,84,74],middle:[92,160,66],lit:[208,214,84],much:[.6,.55],lift:.14},qt=e=>{let t=e.map(n=>((n/255+.055)/1.055)**2.4),o=.2126*t[0]+.7152*t[1]+.0722*t[2];return`vec3(${t.map(n=>(n/o).toFixed(4))})`},_d=`varying vec4 vLeafShade, vLeafThrough, vLeafOwn, vLeafLie;
`,C3=`uniform vec3 uCanopyC[6]; uniform vec3 uCanopyR[6]; uniform vec3 uCanopyRight; uniform vec3 uCanopyDepth;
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
`,N0="near=1.-smoothstep(14.,56.,away)",F3=e=>typeof e=="number"?e.toFixed(3):e,B0=(e,t)=>`{
  vec3 at=_leaf_pivot, turned=inverseTransformDirection(normalize(transformedNormal),viewMatrix);
  vec3 sunDir=normalize(mix(vec3(.840,.242,.485),uOilSun,uOilLive)), key=normalize(sunDir+vec3(0.,.6,0.)), way=normalize(at-cameraPosition);
  float seed=_leaf_seed, r1=fract(seed*13.37), r2=fract(seed*47.11+.31), away=distance(at,cameraPosition), ${N0}, against=smoothstep(.30,.88,dot(way,sunDir));

  float both=treeRow(4).w, step_=floor((both+2.)*.25), clump=both-4.*step_, sky=step_/127.5-1.;
  clump=crownUnderSun(sunDir,clump,sky);

  float side=dot(normalize(at-vec3(uTreeC.x,uTreeBase+.72*uTreeH,uTreeC.y)),normalize(sunDir+vec3(0.,.8,0.)));
  float shell=1.,fine=0.,back=0.,skin=0.,skyFace=smoothstep(-.57,.63,turned.y); vec4 paint=textureLod(uGardenBrush,vec2(at.x+.48*at.z,at.y-.31*at.z)*.24,1.);
  if(near>0.||against>0.) shell=pow(canopyTransmission(at,sunDir),.7);
  if(near>0.) {
    float facing=clamp(dot(turned,key)*.5+.5,0.,1.);
    fine=near*(.40*(facing-.5)+.24*(shell-.5)+.12*(skyFace-.5)+.10*(paint.r-.5)+.07*(r1-.5)+.13*smoothstep(.20,.62,way.y)+(${F3(e)})+(.26*near*near-.10)*crownTurn);
    back=near*smoothstep(.02,.50,dot(turned,way)); skin=canopySkin(at)*skyFace*skyFace*(.3+1.4*r1);
  }
  vLeafShade=vec4(crownBelly(at,side,clump,sky,r2),crownLit(at,side,clump,r2,fine));
  float thin=way.y>-.2||against>0.?crownThin(at,way):0.;
  vLeafThrough=vec4(near>0.&&way.y>-.2?min(crownThrough(thin,shell,clump,sky,paint.r,r2),1.-.58*crownHold(at)):0.,way.y,clamp(smoothstep(-.10,1.02,thin)+.42*(paint.r-.5)+.30*(r2-.5)+.36*clump,0.,1.),against);
  vLeafOwn=vec4(uv.x*2.-1.,uv.y,.5+seed+2.*crownFound(at,r1)+4.*floor(crownPatch(at)*15.99),treeGust(at,0.));
  vLeafLie=vec4(back,near,skin,1.);
${t?`  if(away<80.) vLeafLie.w=pointShadeFast(vShCoord.xyz/vShCoord.w);      // (past it the painting has it)
`:""}}
`,I3=e=>`{


  float across=vLeafOwn.x, along=vLeafOwn.y, step_=floor(vLeafOwn.z*.25), patch_=step_/15., of_=vLeafOwn.z-4.*step_, found=step(2.,of_), seed=(floor((of_-2.*found-.5)*2048.)+.5)/2048., near=vLeafLie.y, r1=fract(seed*13.37), r2=fract(seed*47.11+.31), r3=fract(seed*91.7+.13), px=max(fwidth(along),.0005), lit=vLeafShade.w;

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


  if(uLeafGold>0.) { vec3 gold=mix(mix(${qt(Rn.gold[0])},${qt(Rn.gold[1])},smoothstep(.04,.12,level)),${qt(Rn.gold[2])},smoothstep(.13,.26,level)); gold=mix(gold,${qt(Rn.gold[3])},smoothstep(.30,.48,level)); col=mix(col,level*gold*(1.+.10*smoothstep(.12,.30,level)),uLeafGold*.85); }


  if(uLeafGold>0.&&vLeafThrough.w>0.) { float thin_=vLeafThrough.z; col=mix(col,level*mix(${qt(Rn.through[0])},${qt(Rn.through[1])},smoothstep(.55,.95,thin_))*(1.+.30*smoothstep(.45,.95,thin_)),uLeafGold*vLeafThrough.w*smoothstep(.10,.24,level)*smoothstep(.25,.70,thin_)*.85); }

  if(uLeafDusk>0.) { float dl=.008+.94*level; vec3 blue=mix(${qt(Rn.dusk[0])},${qt(Rn.dusk[1])},smoothstep(.02,.10,level)); blue=mix(blue,${qt(Rn.dusk[2])},.35*step(.89,r1)*smoothstep(.05,.14,level)); col=mix(col,dl*blue,uLeafDusk*.92); }

  if(uLeafDay>0.) { float l=dot(col,vec3(.2126,.7152,.0722)); vec3 film=mix(mix(${qt(ur.shade)},${qt(ur.middle)},smoothstep(.055,.13,l)),${qt(ur.lit)},smoothstep(.16,.30,l)); col=mix(col,l*film,uLeafDay*mix(${ur.much[0].toFixed(2)},${ur.much[1].toFixed(2)},smoothstep(.07,.20,l)))*(1.+${ur.lift.toFixed(2)}*uLeafDay*smoothstep(.10,.28,l)); }


  float up_=smoothstep(.25,.55,vLeafThrough.y)*max(uLeafDay,uLeafGold);
  if(up_>0.) { float l=dot(col,vec3(.2126,.7152,.0722)), stack=1.-vLeafThrough.z; vec3 clear=mix(${qt(zi.through[1])},${qt(zi.gold)},uLeafGold);
    vec3 through=mix(${qt(zi.through[0])},clear,smoothstep(.08,.22,l))*l*(1.-.24*smoothstep(.18,.40,l))*(1.-.36*stack*smoothstep(.06,.16,l))*(1.-.34*line-.20*veins);
    col=mix(col,mix(${qt(zi.cool)}*l*1.06,through,smoothstep(.05,.13,l)),up_*mix(.88,.60,uLeafGold)); }
  {


    col*=r1<.25?vec3(.90,.98,1.08):r1>.833?vec3(1.10,1.05,.84):vec3(1.);
  }


  float night_=smoothstep(.31,.42,uLeafHour)*(1.-smoothstep(.66,.74,uLeafHour));
  if(night_>0.) { float o_=abs(across)/pow(max(4.*along*(1.-along),.001),.6), ow=max(fwidth(o_),.02), rim_=smoothstep(.62-ow,.90+ow,o_)*(.55+.45*r2);



    float l_=dot(col,vec3(.2126,.7152,.0722)), sky_=smoothstep(.035,.090,l_), lm_=mix(.036,l_,.18+.82*sky_*sky_);
    vec3 face_=lm_*vec3(.29,.48,.56)*(.96+.08*r1), edge_=l_*vec3(.84,1.36,1.40)+vec3(.006,.012,.022);
    col=mix(col,mix(face_,edge_,rim_*smoothstep(.35,.85,sky_)),night_*.90); }
  outgoingLight=col;
}
`;function Sd(e,{volume:t,sun:o,live:n,points:a,read:r,asked:s}){Object.assign(e.uniforms,{uLeafRim:D0,uLeafDusk:Rt,uLeafHour:en,uLeafGold:Ks,uLeafDay:js,uOilSun:o,uOilLive:n,uCanopyC:t.centers,uCanopyR:t.radii,uCanopyRight:t.right,uCanopyDepth:t.depth}),e.vertexShader=(a?`#define SHADE_AT_POINTS
`:"")+`uniform vec3 uOilSun; uniform float uOilLive; uniform sampler2D uGardenBrush;
`+_d+C3+md+wd+yd+vd+(a?s:"")+e.vertexShader.replace("1.06 * uLeafScale *",()=>"1.06 * uLeafScale * leafUnder(_leaf_pivot) *").replace("(wpos-_leaf_pivot)",()=>"(leafRim(gl_VertexID,wpos,_leaf_pivot,_leaf_axis)-_leaf_pivot)").replace("#include <project_vertex>",()=>B0(a?cr.phone:cr.full,a)+`
#include <project_vertex>`),e.fragmentShader=(a?"":`#define LEAF_NEAR
`)+`uniform float uLeafDusk, uLeafGold, uLeafDay, uLeafHour;
`+(a?"":r)+_d+dd+bd+e.fragmentShader.replace("#include <opaque_fragment>",()=>I3(a)+`
#include <opaque_fragment>`)}var Xt=512,q3={oak:{ground:"92,79,70",tones:["52,42,36","72,60,52","92,79,70","116,101,89","134,117,103","106,95,92","120,95,72"],knots:[[104,98,15],[432,268,12],[72,384,10]],cracks:[[330,44,300],[390,118,190],[250,168,250],[110,282,240],[330,414,260]]},timber:{ground:"165,140,101",tones:["138,117,83","153,130,93","165,140,101","173,147,107","157,136,99","180,153,112","146,127,92"],knots:[],cracks:[],worn:46,bare:["212,168,121","198,156,112","224,184,138","118,96,68"]}},G3=[[150,150,330,7,15,.3],[560,90,250,2,4.5,.42],[1700,40,170,.6,1.5,.55]],Ed=e=>e-Xt*Math.round(e/Xt);function U3(e,t){let{ground:o,tones:n,knots:a,cracks:r,worn:s=0,bare:i}=q3[t],h=756,d=()=>(h=Math.imul(h,1664525)+1013904223>>>0)/4294967296,v=(u,l)=>u+(l-u)*d(),f=(u,l)=>{let b=l;for(let[y,E,x]of a){let S=Ed(u-y)/(x*3.4),w=Ed(l-E);b+=Math.sign(w||1)*x*1.05*Math.exp(-S*S)*Math.exp(-Math.abs(w)/(x*1.7))}return b},p=(u,l,b)=>{for(let y of[-Xt,0,Xt])for(let E of[-Xt,0,Xt])if(!(u.every(([x,S])=>x+y<-20||S+E<-20)||u.every(([x])=>x+y>Xt+20)||u.every(([,x])=>x+E>Xt+20))){e.beginPath(),u.forEach(([x,S],w)=>e.lineTo(x+y,S+E-l(w)/2));for(let x=u.length-1;x>=0;x--)e.lineTo(u[x][0]+y,u[x][1]+E+l(x)/2*b);e.fill()}};e.fillStyle=`rgb(${o})`,e.fillRect(0,0,Xt,Xt);for(let[u,l,b,y,E,x]of G3)for(let S=0;S<u;S++){let w=d()*Xt,m=d()*Xt,g=v(l,b),M=v(y,E),_=(d()-.5)*5,k=9;e.fillStyle=`rgba(${n[Math.floor(d()*n.length)]},${(x*v(.55,1)).toFixed(2)})`,p(Array.from({length:k+1},(z,c)=>{let L=w+(c/k-.5)*g;return[L,f(L,m+_*(c/k-.5))]}),z=>M*Math.sin(Math.PI*(.06+.88*z/k))**.6,1)}for(let u=0;u<s;u++){let l=d()*Xt,b=d()*Xt,y=v(40,120),E=v(3,14);for(let x=0;x<26;x++){let S=d()+d()-1,w=d()+d()-1,m=v(10,62)*(1-.5*Math.abs(w)),g=v(.5,1.7),M=l+S*y,_=b+w*E;e.fillStyle=`rgba(${i[Math.floor(d()*i.length)]},${v(.35,.8).toFixed(2)})`,p(Array.from({length:6},(k,z)=>[M+(z/5-.5)*m,_+(d()-.5)*.7]),k=>g*Math.sin(Math.PI*(.08+.84*k/5)),1)}}for(let[u,l,b]of a)for(let y=5;y>0;y--)e.fillStyle=y>1?"rgba(52,41,35,.26)":"rgba(38,30,26,.6)",e.beginPath(),e.ellipse(u+y*.4,l,b*y*.22,b*y*.135,.06,0,7),e.fill();e.fillStyle="rgba(34,27,24,.86)";for(let[u,l,b]of r){let y=0,E=26,x=Array.from({length:E+1},(w,m)=>{let g=u+(m/E-.5)*b;return d()<.34&&(y+=(d()-.5)*3.4),[g,f(g,l+y+(m/E-.5)*9)]}),S=x.map((w,m)=>Math.max(.35,Math.sin(Math.PI*m/E)*v(.8,2.5)));p(x,w=>S[w],1)}}var H0={};function Md(e){if(H0[e])return H0[e];let t=document.createElement("canvas");t.width=t.height=Xt,U3(t.getContext("2d"),e);let o=H0[e]=new Yf(t);return o.name="painted "+e,o.wrapS=o.wrapT=Nf,o.colorSpace=Lo,o}var He={keep:.8,least:.4,own:1.14,near:17,far:26,middle:[30.5,9.6,-3],round:[8,13],deep:[4.2,2.2],grown:.08,edge:[.03,.2],clear:[.07,.19]},V3=[...nn[0],...fr],$3=[0,9,13,9,14,13,9,10,14,10,15,14,10,11,15,11,1,15],j3=[V3,$3,nn[1],nn[2]],Zr=12,io=256,Mt=e=>{let t=String(e);return t.includes(".")?t:t+"."},W0=e=>{let t=e>>2,o=t%(io/2)*2+(e&1);return(Math.floor(t/(io/2))*2+(e>>1&1))*io+o},K3=`ivec2(((i>>2)%${io/2})*2+(i&1),((i>>2)/${io/2})*2+((i>>1)&1))`,Qr=(e,t,o)=>{let n=Math.min(Math.max((o-e)/(t-e),0),1);return n*n*(3-2*n)},X3=`uniform vec3 uLeafView;
float leafSize(vec3 at,float seed,vec3 eye){
  float share=mix(uLeafView.x,${Mt(He.least)},smoothstep(uLeafView.y,uLeafView.z,distance(at,eye))), more=(share-${Mt(He.least)})/${Mt(+(He.keep-He.least).toFixed(3))};
  return mix(uLeafScale,${Mt(He.own)},more)*(seed<${Mt(He.least)}?1.:clamp((share-seed)/${Mt(He.grown)},0.,1.));
}
`;function Y3(e){let t=Math.max(e-4.6,1.5)+He.deep[0];return{near:He.keep+(He.least-He.keep)*Qr(He.near,He.far,e),from:t,to:t+He.deep[1]}}var Z3=(e,t)=>e.replace(/^[ \t]*#include <(?!common>)[^>]*>/gm,"").replace("#include <common>",()=>Fs.common).replace(/\b(attribute|varying) /g,"")+X3+`
layout(location=0) out highp vec4 A; layout(location=1) out highp vec4 B; layout(location=2) out highp vec4 C; layout(location=3) out highp vec4 D;
uniform sampler2D uLeafRest, uLeafWanted; uniform vec3 uLeafEye; uniform float uLeafFirst;
#define cameraPosition uLeafEye
#define inverseTransformDirection(v,m) (v)
void main(){
  ivec2 c=ivec2(gl_FragCoord.xy);

  if(texelFetch(uLeafWanted,c,0).r<.5){ A=B=C=D=vec4(0.); return; }
  _tree_id=uLeafFirst+float(((c.y>>1)*${io/2}+(c.x>>1))*4+(c.y&1)*2+(c.x&1)); vec2 uv=vec2(.5); vec4 rest=texelFetch(uLeafRest,c,0);
  vec3 pivot=_leaf_pivot, anchor=treeAnchor(pivot); mat3 m=trunkRotation(anchor.y)*boughRotation()*shootRotation()*leafMotion(); vec3 now=moveTrunk(moveBranch(pivot),anchor), transformedNormal=m*rest.xyz;
  float w=.5*sqrt(max(.04,1.+m[0][0]+m[1][1]+m[2][2])), size=1.06*leafSize(pivot,_leaf_seed,uLeafEye)*leafUnder(pivot);

  float front=(mix(uLeafView.x,${Mt(He.least)},smoothstep(uLeafView.y,uLeafView.z,distance(pivot,uLeafEye)))-${Mt(He.least)})/${Mt(+(He.keep-He.least).toFixed(3))};
  size*=mix(1.,smoothstep(${He.edge.map(Mt)},abs(dot(rest.xyz,normalize(uLeafEye-pivot)))),front);

  float half_=(uLeafView.x-${Mt(He.least)})/${Mt(+(He.keep-He.least).toFixed(3))}, off=4.*half_*(1.-half_)*step(fract(_leaf_seed*91.7),${Mt(He.clear[0])})*smoothstep(.45,.8,canopySkin(pivot));
  now+=off*${Mt(He.clear[1])}*(.5+fract(_leaf_seed*37.3))*normalize(pivot-vec3(${He.middle.map(Mt)}));
  vShCoord=uShMatrix*vec4(now+m*normalize(_leaf_axis)*.12,1.);
${B0(t,!0).replace(/^\{/,"").replace(/\}\s*$/,"")}
  A=vec4(vec3(m[1][2]-m[2][1],m[2][0]-m[0][2],m[0][1]-m[1][0])/(4.*w),w)*sqrt(size); B=vec4(now-pivot,vLeafLie.w); C=vLeafShade;
  D=vec4(vLeafThrough.x,mod(vLeafOwn.z,4.)>2.?-1.-vLeafThrough.z:vLeafThrough.z,vLeafLie.x,floor(clamp(vLeafOwn.w,0.,1.)*63.)+min(vLeafLie.z*.5,.98));
}
`,Q3=`#include <common>
#include <fog_pars_vertex>
attribute float _tree_id; varying vec4 vLeafShade, vLeafThrough, vLeafOwn, vLeafLie;
uniform highp sampler2D uLeafRest, uLeafSeat, uLeafA, uLeafB, uLeafC, uLeafD; uniform float uLeafFirst, uOilLive; uniform vec3 uOilSun;
${R0}void main(){
  int i=int(_tree_id-uLeafFirst+.5); ivec2 c=${K3}; vec4 seat=texelFetch(uLeafSeat,c,0), a=texelFetch(uLeafA,c,0), b=texelFetch(uLeafB,c,0), d=texelFetch(uLeafD,c,0);
  vec3 v=position-seat.xyz, to=seat.xyz-cameraPosition; float away=length(to), ${N0}, found=step(d.y,-.5); to/=away;
  vec3 transformed=seat.xyz+b.xyz+v*(a.w*a.w-dot(a.xyz,a.xyz))+2.*(a.xyz*dot(a.xyz,v)+a.w*cross(a.xyz,v));
  vLeafShade=texelFetch(uLeafC,c,0); vLeafThrough=vec4(d.x,to.y,found>.5?-1.-d.y:d.y,smoothstep(.30,.88,dot(to,normalize(mix(vec3(.840,.242,.485),uOilSun,uOilLive)))));
  vLeafOwn=vec4(uv.x*2.-1.,uv.y,.5+seat.w+2.*found+4.*floor(crownPatch(seat.xyz)*15.99),floor(d.w)/63.); vLeafLie=vec4(d.z,near,2.*fract(d.w),b.w);
  vec4 mvPosition=modelViewMatrix*vec4(transformed,1.); gl_Position=projectionMatrix*mvPosition;
  #include <fog_vertex>
}
`,kd=(e,t,o)=>{let n=new Do(e,t,o,pn,Ws);return n.magFilter=n.minFilter=zo,n.needsUpdate=!0,n},P0=new WeakMap;function O0(e){if(P0.has(e))return P0.get(e);let t=J3(e.getContext());return P0.set(e,t),t}function J3(e){if(!(e.getExtension("EXT_color_buffer_float")||e.getExtension("EXT_color_buffer_half_float"))||e.getParameter(e.MAX_DRAW_BUFFERS)<4)return!1;let t=e.getParameter(e.FRAMEBUFFER_BINDING),o=e.getParameter(e.TEXTURE_BINDING_2D),n=e.createFramebuffer(),a=[];e.bindFramebuffer(e.FRAMEBUFFER,n);for(let s=0;s<4;s++){let i=e.createTexture();a.push(i),e.bindTexture(e.TEXTURE_2D,i),e.texStorage2D(e.TEXTURE_2D,1,e.RGBA16F,4,4),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+s,e.TEXTURE_2D,i,0)}let r=e.checkFramebufferStatus(e.FRAMEBUFFER)===e.FRAMEBUFFER_COMPLETE;e.bindFramebuffer(e.FRAMEBUFFER,t),e.bindTexture(e.TEXTURE_2D,o),e.deleteFramebuffer(n);for(let s of a)e.deleteTexture(s);return r}function zd(e){let t=An.along.length,o=e.geometry,{rows:n,ids:a}=o.userData.treeRows,r=a.count/t,s=a.getX(0),i=2*Math.ceil(r/(2*io)),h=new Float32Array(r*4),d=new Float32Array(io*i*4),v=new Float32Array(io*i*4),f=Math.ceil(r/Zr),p=new Float32Array(f*4),u=o.attributes.normal;for(let I=0;I<r;I++){let Y=(s+I)*20+12,ae=Math.hypot(u.getX(I*t),u.getY(I*t),u.getZ(I*t))||1,ee=[n[Y],n[Y+1],n[Y+2],n[Y+6]];h.set(ee,I*4),d.set(ee,W0(I)*4),v.set([u.getX(I*t)/ae,u.getY(I*t)/ae,u.getZ(I*t)/ae,0],W0(I)*4)}for(let I=0;I<f;I++){let Y=I*Zr,ae=Math.min(r,Y+Zr),ee=[0,0,0],te=0;for(let j=Y;j<ae;j++)for(let J=0;J<3;J++)ee[J]+=h[j*4+J]/(ae-Y);for(let j=Y;j<ae;j++)te=Math.max(te,Math.hypot(h[j*4]-ee[0],h[j*4+1]-ee[1],h[j*4+2]-ee[2]));p.set([...ee,te+.45],I*4)}let l=new Uint8Array(io*i).fill(255),b=new Do(l,io,i,Hf,Zo);b.needsUpdate=!0;let y=new $e,E=new ye(new Uint32Array(r*30),1);for(let I of["position","uv","_tree_id"])y.setAttribute(I,o.attributes[I]);y.setIndex(E),y.userData.dynamic=!0,y.boundingSphere=o.boundingSphere,y.boundingBox=o.boundingBox,y.setDrawRange(0,0);let x=new vn(io,i,{count:4,type:Qo,format:pn,minFilter:zo,magFilter:zo,depthBuffer:!1}),[S,w,m,g]=x.textures,M={uLeafRest:{value:kd(v,io,i)},uLeafSeat:{value:kd(d,io,i)},uLeafWanted:{value:b},uLeafFirst:{value:s},uLeafA:{value:S},uLeafB:{value:w},uLeafC:{value:m},uLeafD:{value:g},uLeafEye:{value:new K},uLeafView:{value:new K}},_=e.material.clone(),k=new Ro,z=new qf,c=new Te(new Ao(2,2));c.frustumCulled=!1,k.add(c);let L=null,T=!1;_.name="crown view",_.customProgramCacheKey=()=>"crown-view",_.onBeforeCompile=(I,Y)=>{e.material.onBeforeCompile(I,Y);let ae=I.vertexShader.slice(0,I.vertexShader.indexOf("void main() {"));Object.assign(I.uniforms,M),L||=new Et({glslVersion:Dr,uniforms:I.uniforms,vertexShader:"void main(){ gl_Position=vec4(position.xy,0.,1.); }",fragmentShader:Z3(ae,`mix(${Mt(cr.phone)},${Mt(cr.view)},(uLeafView.x-${Mt(He.least)})/${Mt(+(He.keep-He.least).toFixed(3))})`),depthTest:!1,depthWrite:!1,blending:zf}),c.material=L,I.vertexShader=Q3,I.fragmentShader=`#define LEAF_NEAR
`+I.fragmentShader};let A=new Te(y,_);A.name="crown view",A.visible=!1,A.castShadow=!1,A.renderOrder=e.renderOrder,e.add(A);let R=new K,D=new K(1e6,0,0),N=new K,O=new K,P=new Float32Array(f),W=new Uint32Array(f),C=new Uint32Array(66),U=new et,$=new Me,V={mesh:A,paper:x,uniforms:M,on:!1,leaves:0,built:0,update:B};function H(I){if(!L)return;let Y=I.getRenderTarget(),ae=I.autoClear;I.getViewport(U),I.getSize($),I.autoClear=!1;try{I.setRenderTarget(x),I.render(k,z),T=!0}finally{I.setRenderTarget(Y),I.autoClear=ae}}function B(I,Y){e.worldToLocal(R.copy(I.position));let[ae,ee,te]=He.middle,j=Math.hypot(R.x-ae,R.y-ee,R.z-te),J=Y3(j);if(V.on=!!L&&j<He.far,M.uLeafEye.value.copy(R),M.uLeafView.value.set(J.near,J.from,J.to),T||H(Y),!V.on)return D.x=1e6,!1;I.getWorldDirection(N);let ie=I.projectionMatrix.elements,Z=ie[5]+7*ie[0];if(R.distanceToSquared(D)<.06&&N.dot(O)>.9962&&Z===V.lens)return V.leaves&&H(Y),!0;D.copy(R),O.copy(N),V.lens=Z,V.built++,I.updateMatrixWorld();let ne=I.matrixWorldInverse.elements,oe=[ie[0],ie[5]].map(re=>{let ce=Math.min(Math.atan(1/re)+.157,1.5);return[Math.cos(ce),Math.sin(ce)]}),Q=Math.max(j-6.5,0),le=64/13,he=0;C.fill(0);for(let re=0;re<f;re++){let ce=p[re*4],ke=p[re*4+1],we=p[re*4+2],Oe=p[re*4+3],Ae=Math.hypot(ce-R.x,ke-R.y,we-R.z);if(P[re]=-1,Ae>Oe+1.2){let _e=Math.abs(ne[0]*ce+ne[4]*ke+ne[8]*we+ne[12]),Ee=Math.abs(ne[1]*ce+ne[5]*ke+ne[9]*we+ne[13]),ot=-(ne[2]*ce+ne[6]*ke+ne[10]*we+ne[14]);if(_e*oe[0][0]-ot*oe[0][1]>Oe||Ee*oe[1][0]-ot*oe[1][1]>Oe)continue}let Ne=Math.min(63,Math.max(0,(Ae-Q)*le|0));P[re]=Ne,C[Ne+1]++}for(let re=0;re<64;re++)C[re+1]+=C[re];let pe=C[64];for(let re=0;re<f;re++)P[re]>=0&&(W[C[P[re]]++]=re);let me=E.array,X=Qr(20,He.far-.5,j);V.leaves=0,l.fill(0),b.needsUpdate=!0;for(let re=0;re<pe;re++)for(let ce=W[re]*Zr,ke=Math.min(r,ce+Zr);ce<ke;ce++){let we=h[ce*4+3];if(we>J.near+.03)continue;let Oe=h[ce*4]-R.x,Ae=h[ce*4+1]-R.y,Ne=h[ce*4+2]-R.z,_e=Math.sqrt(Oe*Oe+Ae*Ae+Ne*Ne),Ee=J.near+(He.least-J.near)*Qr(J.from,J.to,_e-.3);if(we>Ee+.012)continue;let ot=_e+(j-_e)*X,je=we/Ee,Ye=Qr(14,21,ot)+Qr(18,30,ot),Vt=Ye>je?Ye-1>je?3:2:_e<He.round[0]+(He.round[1]-He.round[0])*je?0:1;if(Vt===3&&je>E0&&X>.5)continue;let _t=j3[Vt],Ot=ce*t;for(let Ct=0;Ct<_t.length;Ct++)me[he++]=Ot+_t[Ct];l[W0(ce)]=255,V.leaves++}return y.setDrawRange(0,he),E.clearUpdateRanges(),E.addUpdateRange(0,he),E.needsUpdate=!0,V.leaves&&H(Y),!0}return V}var Ld=`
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
`;var{sin:Td,cos:C0,tan:F0,abs:I0,min:Jr,max:Ad}=Math,Pe=(e,t,o)=>new K(e,t,o),Jn=.3176,es=[[.0149,.0735],[.1634,.0662],[.3711,.1197]].map(([e,t])=>({y:-.1575,z:e,w:t,t:.0605,l:1.0776})),Rd=[{y:.673,z:-.39,w:.1425,t:.04},{y:.362,z:-.289,w:.1375,t:.039},{y:.106,z:-.208,w:.098,t:.0375}].map((e,t)=>({...e,l:1.063-.004*t})),Ht={x:.8797,w:.065,t:.0665,z0:-.237,y:[-.296,.8125]},Yt={x:.858,w:.051,y:-.2602,t:.0423,z:[-.15,.47]},lt={x:.8925,w:.057,t:.0605,top:-.226,foot:-.839,z:[[-.0075,-.373],[.313,.373]],from:-.3},Zt={x:.8945,w:.0355,y:-.6145,t:.0585,z:[-.135,.44]},e5=90,t5=wn;function Dd(e=Pe(1,1,1),t=!1,o=()=>lt.foot,n=null){let{piece:a,laid:r,iron:s,bolt:i,mesh:h}=Xa(e,t,e5),d=["","seat0","seat1","seat2","slat0","slat1","slat2","upright0","upright1","rail0","rail1","leg0","leg1","leg2","leg3","stretcher0","stretcher1"],v=(E,x,S,w,m,g,M)=>n?.[d[E]]?r(E,x,S,w,n[d[E]],m,g,M):a(E,x,S,w,m,g,M),f=Pe(1,0,0),p=Pe(0,C0(Jn),-Td(Jn));es.forEach((E,x)=>v(1+x,Pe(-E.l+.004*x,E.y,E.z),Pe(E.l-.003*x,E.y,E.z),Pe(0,0,1),E.w,E.t,{r:.014,rows:26,dark:(S,w,m,g)=>{let M=g>.3?x<2:g<-.3?x>0:!1,_=(w+E.t)/(2*E.t);return(M?1-.72*Jr(1,_*1.8):1)*(w>0?.72:1)}})),Rd.forEach((E,x)=>v(4+x,Pe(-E.l,E.y,E.z),Pe(E.l,E.y,E.z),p,E.w,E.t,{r:.014,rows:x?26:46,dark:(S,w,m,g)=>g<-.3&&x<2?.62:g>.3&&x>0?.8:1}));for(let E of[-1,1]){let x=F0(Jn),S=w=>Pe(E*Ht.x,w,Ht.z0-x*1.013*w);v(E>0?7:8,S(Ht.y[0]),S(Ht.y[1]),f,Ht.w,Ht.t,{rows:14,r:.013,dark:(w,m,g,M,_)=>((Ht.y[0]+Ht.y[1])/2+g*C0(Jn)<-.1?.72:1)*(_<-.3||_>.3?1:.94)}),v(E>0?9:10,Pe(E*Yt.x,Yt.y,Yt.z[0]),Pe(E*Yt.x,Yt.y,Yt.z[1]),f,Yt.w,Yt.t,{rows:8,dark:()=>.62}),lt.z.forEach(([w,m],g)=>{let M=c=>Pe(E*lt.x,c,w+m*(lt.from-c)),_=()=>{let c=lt.foot;for(let L=0;L<4;L++)c=Ad(lt.foot-.6,Jr(lt.foot,o(E*lt.x,w+m*(lt.from-c))-.05));return c},k=_(),z=M(lt.top).distanceTo(M(k))/2;v(11+g*2+(E>0?0:1),M(lt.top),M(k),f,lt.w,lt.t,{rows:8,r:.013,dark:(c,L,T)=>.66+.34*Jr(1,(T+z)/.1)})}),v(E>0?15:16,Pe(E*Zt.x,Zt.y,Zt.z[0]),Pe(E*Zt.x,Zt.y,Zt.z[1]),f,Zt.w,Zt.t,{rows:7,r:.01,caps:[0,0],dark:(w,m,g)=>I0(g)>.3?.6+.34*Jr(1,Ad(0,(I0(g)-.342+.373*m)/.01)):.7+.3*Jr(1,(.2875-I0(g)-.055)/.05)})}let u=(E,x,S,w=0)=>{if(!n?.bolt)return i(E,x,S);s(E,x,S,n.bolt),w&&s(E.clone().addScaledVector(x,-w),x.clone().negate(),S+40,n.nut)},l=0,b=Pe(0,Td(Jn),C0(Jn));for(let E of[-1,1]){for(let[x,S]of[[0,[0]],[1,[0]],[2,[-.048,.046]]])for(let w of S)u(Pe(E*(.872+.006*t5(l)),es[x].y+es[x].t-4e-4,es[x].z+w),Pe(0,1,0),l++,2*es[x].t+2*Yt.t-8e-4);Rd.forEach((x,S)=>{for(let w of S<2?[-.055,.055]:[0]){let m=Pe(E*Ht.x,x.y,x.z).addScaledVector(p,w).addScaledVector(b,x.t-4e-4),g=Pe(E*Ht.x,m.y,Ht.z0-F0(Jn)*1.013*m.y);u(m,b,l++,Ht.t-g.sub(m).dot(b))}});for(let x of[-.288])for(let[S,w]of lt.z)u(Pe(E*(lt.x+lt.w-4e-4),x,S+w*(lt.from-x)),Pe(E,0,0),l++,lt.x+lt.w-Yt.x+Yt.w-8e-4);if(n)u(Pe(E*(Ht.x+Ht.w-4e-4),Yt.y,Ht.z0-F0(Jn)*1.013*Yt.y),Pe(E,0,0),l++,Ht.x+Ht.w-Yt.x+Yt.w-8e-4);else for(let x of[-.119,.426])u(Pe(E*(lt.x+lt.w-4e-4),Zt.y,x),Pe(E,0,0),l++)}n?.peg&&a5(n,r);let y=h();return y.computeBoundingSphere(),y.boundingBox=new tt(Pe(-1.081,-.841,-.567),Pe(1.08,.839,.564)).applyMatrix4(new Le().makeScale(1/e.x,1/e.y,1/e.z)),y}var o5=17,n5=21;function a5(e,t){let o=0,n=(Zt.z[0]+Zt.z[1])/2,a=e.stretcher0.marks.tenon;for(let r of[-1,1])lt.z.forEach(([s,i],h)=>{let d=Pe(r*lt.x,Zt.y,s+i*(lt.from-Zt.y)),v=Pe(0,-1,i).normalize(),f=Pe(0,0,h?1:-1),p=e.peg.hl;t(o5+o,d.clone().add(Pe(-p,0,0)),d.clone().add(Pe(p,0,0)),Pe(0,1,0),e.peg,.0112,.0112,{dark:(E,x)=>Math.hypot(E,x)>.0088?.55:.94});let u=Pe(r*Zt.x,Zt.y,n+a[h]),l=e.wedge.hl,b=Pe(1,0,0).cross(v).normalize(),y=u.clone().addScaledVector(b.dot(f)>0?b:b.negate(),.0015-.0075);t(n5+o,y.clone().addScaledVector(v,-l),y.clone().addScaledVector(v,l),Pe(1,0,0),e.wedge,.0021,.0075,{dark:()=>.8}),o++})}var Nd=Ya+`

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



  if(id<3.5&&n.y>.5){ float dl=abs(o.x)-.872,du=id>2.5?min(abs(o.y+.048),abs(o.y-.046)):abs(o.y),r=length(vec2(dl*.42,du))+.006*(bnNoise(o.xy*60.)-.5),spread=.040+.012*bnNoise(vec2(o.x*7.,id));
    float stain=1.-smoothstep(spread*.55,spread,r),edge=stain*smoothstep(spread*.35,spread*.85,r); c=mix(c,c*vec3(.52,.50,.53),.58*stain); c=mix(c,vec3(.230,.112,.048),.42*edge); }
  if(id<3.5){ float place=(1.-smoothstep(.60,.96,abs(o.x)))*(.64+.36*exp(-pow((abs(o.x)-.46)/.22,2.))),board=id>2.5?1.:id>1.5?.78:.46,front=id>2.5?.62+.38*smoothstep(-h.x,h.x*.8,o.y):1.;
    float sat=place*board*front*smoothstep(.55,.90,n.y);
    c=mix(c,mix(c,mix(vec3(.098,.0600,.0325),vec3(.152,.0920,.0400),sun)*1.75,.38)*vec3(1.22,1.19,1.10),smoothstep(.08,.70,sat)); }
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
`;function Bd(e,t,o,n,a){e.onBeforeCompile=r=>{Object.assign(r.uniforms,{uBenchSun:t,uBenchLive:a,uShMatrix:o.matrix,uShMap:o.map,uShNear:o.near,uShSize:o.size,uShOn:o.on,uShLite:o.lite}),r.vertexShader=`uniform mat4 uShMatrix; uniform vec3 uBenchSun; uniform float uBenchLive; attribute vec4 oak, oakHalf; varying vec3 vBenchNormal; varying vec4 vShCoord, vOak, vOakHalf;
`+r.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
      vBenchNormal=inverseTransformDirection(normalize(normalMatrix*normal),viewMatrix);
      vOak=oak; vOakHalf=oakHalf;
      vec3 benchWorld=(modelMatrix*vec4(position,1.)).xyz;

      float skim=1.-clamp(dot(vBenchNormal,normalize(mix(vec3(.840,.242,.485),uBenchSun,uBenchLive))),0.,1.);
      vShCoord=uShMatrix*vec4(benchWorld+vBenchNormal*mix(.015,.055,skim),1.);`),r.fragmentShader=`uniform vec3 uBenchSun; uniform float uBenchLive; varying vec3 vBenchNormal; varying vec4 vOak, vOakHalf;
`+Nd+n+r.fragmentShader.replace("#include <opaque_fragment>",`
      vec3 key=normalize(mix(vec3(.840,.242,.485),uBenchSun,uBenchLive));
      float facing=sceneFacing(vBenchNormal,key);
      shFaces=facing; float visibility=mix(1.,meadowShadow(),uBenchLive);
      float sunlight=facing*visibility;
      vec3 wood=benchOak(vOak,vOakHalf,vBenchNormal,smoothstep(.08,.78,sunlight));

      vec3 around=mix(vec3(.88,.96,.70),vec3(1.38,1.56,1.80),smoothstep(-.6,1.,vBenchNormal.y));
      outgoingLight=wood*mix(.60*around,vec3(1.48),pow(sunlight,1.12))*sceneShadowContrast(sunlight);
      outgoingLight=mix(outgoingLight,vec3(.46,.315,.175)*mix(.50,1.12,max(sunlight,.55*visibility)),.72*benchEdge(vOak,vOakHalf));
      #include <opaque_fragment>`)},e.customProgramCacheKey=()=>"bench-oak-laid"}var r5={desk:"8d1b91e0",light:"3a88e2ae"};function s5(e,t){let o=new DataView(t).getUint32(0,!0),n=JSON.parse(new TextDecoder().decode(new Uint8Array(t,4,o))),a=([s,i])=>new Uint8Array(t,4+o+s,i),r={};for(let[s,i]of Object.entries(n)){let h=new Uint8Array(i.count*8);e.decodeVertexBuffer(h,i.count,8,a(i.at[0]));let d=new Uint16Array(h.buffer),v=new Uint8Array(i.count*4);e.decodeVertexBuffer(v,i.count,4,a(i.at[1]));let f=new Int8Array(v.buffer),p=new Uint8Array(i.tris*6);e.decodeIndexBuffer(p,i.tris*3,2,a(i.at[2]));let u=new Float32Array(i.count*3),l=new Float32Array(i.count*3),b=new Float32Array(i.count);for(let y=0;y<i.count;y++){for(let E=0;E<3;E++)u[y*3+E]=i.box[E][0]+d[y*4+E]/65535*i.box[E][1],l[y*3+E]=f[y*4+E]/127;b[y]=d[y*4+3]/65535*i.far}r[s]={pos:u,nor:l,end:b,index:new Uint16Array(p.buffer),hl:i.hl,marks:i.marks||{},tris:i.tris}}return r}function Hd(e,t="./"){let o=e?"bench-light.bin":"bench.bin",n=r5[e?"light":"desk"];return(async()=>{let{MeshoptDecoder:a}=await Re(()=>import("./meshopt_decoder.module-4EC74L3S.js"),"the bench's reader",Gn),r=typeof WebAssembly=="object"&&a.supported?a:(await Re(()=>import("./meshopt_decoder_reference.module-4HGMMLP2.js"),"the bench's reader",Gn)).MeshoptDecoder,s=await Re(()=>fetch(`${t}${o}?v=${n}`).then(i=>{if(!i.ok)throw new Error(`${o} ${i.status}`);return i.arrayBuffer()}),"the bench",Gn);return await r.ready,s5(r,s)})().catch(a=>(console.warn("the bench stays as it was cut:",a),null))}var{abs:ba,sin:Li,cos:Wd,pow:Pd,max:mr}=Math;function Cd(e){let t=0;for(let o=0;o<e.count;o++){if(ba(e.getY(o))>.002)continue;let n=e.getX(o),a=e.getZ(o),r=Dt.x[n<0?0:1],s=Dt.z[a<0?0:1];ba(n-r)>.17||ba(a-s)>.13||(e.setX(o,r+(n<0?.082:-.082)),e.setZ(o,s+(a<0?.082:-.082)),t++)}return t&&(e.needsUpdate=!0),t}var Fd={reach:.215,drop:.046},i5=(e,t)=>mr(0,1+(e*.83+t*1.17)/Fd.reach);function Id(e,t,o){let s=[],i=[];function h(u,l,b,y,E){let x=u*e*.5,S=l*o*.5,w=ba(x),m=ba(S),g=.082,M=mr(0,w-e*.5+g),_=mr(0,m-o*.5+g),k=1-g/mr(g,Math.sqrt(M*M+_*_)),z=Math.exp(-10*(x-.034)*(x-.034)),c=Pd(mr(0,l),6),L=(C,U)=>mr(0,1-ba(x-C)/U),T=c*(.023*L(-.49,.094)+.012*L(-.254,.042)+.027*L(.49,.061)+.009*L(.394,.092)),A=.0016*Li(17*x+7*S)+.0012*Li(4*x-22*S+.7),R=Pd(ba(u),6),D=y===0?.009*Math.exp(-(((x-.03)/.3)**2)-((S-.02)/.17)**2):0,N=t*.5-y+A-.007*z-.003*c-T*E-D-Fd.drop*i5(x-e*.5,S-o*.5)*(y<.1?1:0),O=.001*Wd(32*x+3*S)+.001*Li(12*x+7*S),P=x-u*(b+M*k)-u*R*(.006+.003*Wd(14*S)+.001*Li(19*S+N*74)),W=S-l*(b+_*k)-c*(.006+.01*z+O+T*E*.69);return s.push(P,N,W),s.length/3-1}for(let u=0;u<=16;u++)for(let l=0;l<=36;l++){let b=h(2*l/36-1,2*u/16-1,.034,0,0);!l||!u||(l===1&&u===1||l===36&&u===16?i.push(b-37-1,b-1,b,b-37-1,b,b-37):i.push(b-37-1,b-1,b-37,b-37,b-1,b))}let d=[];for(let u=0;u<36;u++)d.push(u);for(let u=0;u<16;u++)d.push(u*37+36);for(let u=36;u>0;u--)d.push(592+u);for(let u=16;u>0;u--)d.push(u*37);let v=d;for(let[u,l,b]of[[.012,.004,.42],[.003,.013,.94],[0,.029,.81],[-.003,.071,.17],[-.014,.153,0],[-.014,t,0]]){let y=d.map(E=>h(2*(E%37)/36-1,2*Math.floor(E/37)/16-1,u,l,b));for(let E=0;E<y.length;E++){let x=(E+1)%y.length;i.push(v[E],v[x],y[E],v[x],y[x],y[E])}v=y}let f=h(0,0,0,t,0);for(let u=0;u<v.length;u++)i.push(v[u],v[(u+1)%v.length],f);let p=new $e;return p.setAttribute("position",new vt(s,3)),p.setIndex(i),p.computeVertexNormals(),p}var Od=e=>`vec3[${e.length}](${e.map(t=>`vec3(${t.map(o=>{let n=String(o);return/\./.test(n)?n:n+"."}).join(",")})`).join(",")})`,l5=[[-.6,-.16,.34],[-.5,.16,.78],[-.22,-.19,.6],[-.15,.2,.98],[.17,-.17,.42],[.27,.19,.74],[.5,-.12,.92],[.6,.13,.5]],c5=[[-.62,-.1,.62],[-.4,-.03,.22],[-.33,-.17,.48],[-.08,-.07,.8],[.16,-.16,.3],[.29,-.04,.56],[.5,-.13,.9],[.64,-.05,.34]];function qd(e){let t=e.onBeforeCompile,o=e.customProgramCacheKey.bind(e);e.map=null,e.vertexColors=!1,e.color.set(16777215),e.onBeforeCompile=n=>{t(n),n.vertexShader=`varying vec3 vStone;
`+n.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vStone=position;`),n.uniforms.uWoodTile=mt,n.uniforms.uCleanDay=Va,n.uniforms.uNoSun=Rt,n.fragmentShader=Bt+`varying vec3 vStone; uniform float uCleanDay, uNoSun;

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
        const vec3 TREAD[8]=${Od(l5)}, FRONT[8]=${Od(c5)};
        float top_=cutPlane(p.xz+torn,TREAD,px), side_=cutPlane(p.xy+torn,FRONT,px);

        vec3 tread=mix(vec3(.425,.368,.318),vec3(.560,.484,.376),drawn(top_-.55,.0));
        vec2 h=(p.xz-vec2(.010,.085))/vec2(.560,.205); float bowl=1.-length(h)+.9*torn.x+.7*torn.y;
        float kept=smoothstep(.30,.62,t.g+.35*sin(4.*h.x+1.3)+.2), in_=mix(smoothstep(-.10,.34,bowl),drawn(bowl*.2,px),kept), rim=kept*in_*drawn(.030-bowl*.2,px), side_of=dot(normalize(h+1e-4),vec2(.42,.91));
        tread=mix(tread,mix(vec3(.560,.486,.380),vec3(.640,.558,.432),body),in_*.58);
        tread*=mix(vec3(1.),side_of>0.?vec3(.84,.83,.89):vec3(1.09,1.08,1.04),rim*smoothstep(.10,.55,abs(side_of)));
        tread*=mix(vec3(1.),vec3(.915,.915,.945),deep*(1.-.8*in_))*mix(vec3(1.),vec3(1.10,1.09,1.05),dry);

        vec3 riser=mix(mix(vec3(.178,.152,.188),vec3(.232,.198,.222),drawn(side_-.32,.0)),mix(vec3(.292,.248,.252),vec3(.362,.306,.286),drawn(side_-.76,.0)),drawn(side_-.52,.0));
        riser*=mix(vec3(1.),vec3(.86,.86,.93),deep)*mix(vec3(1.),vec3(1.12,1.10,1.06),dry);
        riser=mix(riser,vec3(dot(riser,vec3(.30,.55,.15)))*vec3(1.03,1.00,.98),.72);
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

        float wet=-p.y-.098+.60*torn.x+.018*sin(p.x*7.+1.); stone=mix(stone,stone*vec3(.58,.59,.64),smoothstep(-.010,.014,wet)*front);
        stone*=1.-.40*front*(1.-smoothstep(.0,.030,p.y+.132+.006*sin(p.x*13.)));
        float moss=max(-p.y-.119+.012*sin(p.x*11.)+.10*(t.b-.42)+.05*(t.g-.5),.012-abs(p.z+.292+.4*torn.x)-.030*(1.-smoothstep(.25,.62,abs(p.x+.05)))+.030*(t.g-.35));
        stone=mix(stone,mix(vec3(.060,.082,.040),vec3(.118,.140,.058),smoothstep(.45,.85,t.a+.5*t.b-.25)),smoothstep(-.004,.010,moss)*(.55+.40*smoothstep(.35,.65,t.g))*.85);
        stone*=1.-.42*(1.-smoothstep(-.300,-.215,p.z));
        stone*=1.+.13*hair;

        stone*=mix(vec3(1.),mix(vec3(1.10,1.055,1.06),vec3(.97,.98,1.09),front),uCleanDay);

        stone*=mix(vec3(1.),vec3(.30,.31,.37),uNoSun);
        diffuseColor.rgb=stone;
      `)},e.customProgramCacheKey=()=>o()+"-limestone"}var Gd=`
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
}`;var f5=`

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
}`,u5=`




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
bool shutterAt(vec3 p){ return p.z< -7.7&&p.y>2.7&&p.y<4.112&&min(abs(abs(p.x-4.6655)-.857),abs(abs(p.x+1.6345)-.857))<.262; }`;function Ti(e,t,o,n,a,r=null,s=!1){e.onBeforeCompile=i=>{Object.assign(i.uniforms,{uGardenSun:t,uGardenLive:a,uShMatrix:o.matrix,uShMap:o.map,uShNear:o.near,uShSize:o.size,uShOn:o.on,uShLite:o.lite}),s&&(i.uniforms.uTimber=ti(),i.uniforms.uWoodTile=mt,i.uniforms.uLanternOn=ja,i.vertexShader=`varying vec3 vPlank;
`+i.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vPlank=position;`),i.fragmentShader=`uniform mat4 modelMatrix;
`+Ka+oi+u5+f5+Bt+Gd+f1+`varying vec3 vPlank;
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
        }`)),s&&(i.uniforms.uGardenBrush=xn()),r&&(i.uniforms.uSillFlowerDetail={value:r},i.vertexShader=`varying vec2 vSillUv; varying float vSillHeight;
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
      ${r?`

      vec3 detail=texture2D(uSillFlowerDetail,vSillUv).rgb;
      float value=max(detail.r,max(detail.g,detail.b));
      float pigmentDetail=.36+.86*smoothstep(.015,.72,value);
      float foliage=smoothstep(1.14,1.19,vSillHeight);
      outgoingLight*=mix(.96,pigmentDetail,foliage);`:""}
      #include <opaque_fragment>`)},e.customProgramCacheKey=()=>"garden-paint-v924-"+!!r+"-"+s}var{cos:m5,sin:Ai,PI:d5}=Math,h5=1.09;function Ud(){let e=Gs({lod:!0}),t=[],o=new ao,n=new ao,a=No(0,0,0),r=(u,l,b)=>o.set(u).lerp(n.set(l),b),s=[{vertex:0,near:0,far:0}],i=0,h=0;function d(u,l,b=1,y=0,E=0,x=0,S=0){let w=e.point(a.set(u.x+i,u.y-h,u.z),l,b);return t.push(Math.round(127*y),Math.round(127*E),x,Math.round(125*Ai(S*19.3))),w}e.grid(3,24,(u,l)=>{d(No(3.71+1.91*u,h5+.007*Ai(d5*l)+.0035*Ai(41*u+4*l)+.003*m5(29*l+23*u),-8.178+.332*l),r(4140828,5915949,Math.min(1,l*1.55)),.62+.17*Ai(31*u+6*l),2*u-1,l,-85,0)},[3,3]);let v=da.value?.wbox;for(let[u,l]of[[Zl,0],[5.838,.043]])s.push(e.mark()),i=u-Zl,h=l,v?ru(e,d,v,da.value.wbox_far):au(e,d,r);let f=e.finish("The boxes under the windows");return f.geometry.setAttribute("floret",new Ff(new Int8Array(t),4,!0)),p5(f,s,e.mark()),f}function p5(e,t,o){let n=e.geometry,a=n.attributes.position,r=No(0,0,0),s=No(0,0,0),{near:i,far:h}=e.userData.lod,d=new Le,v=new $t;for(let l=0;l<t.length;l++){let b=t[l],y=(t[l+1]??o).vertex;b.box=new tt;for(let E=b.vertex;E<y;E++)b.box.expandByPoint(r.fromBufferAttribute(a,E));b.box.expandByScalar(.1),b.wide=b.box.clone().expandByScalar(.15)}let f=!1,p=!1,u=null;e.onBeforeRender=(l,b,y)=>{if(n.drawRange.start||n.drawRange.count!==1/0||y.isArrayCamera||n.index!==i&&n.index!==h)return;s.setFromMatrixPosition(y.matrixWorld);let E=n.index===i?"near":"far";E==="near"&&t.every(M=>M.box.getCenter(r).applyMatrix4(e.matrixWorld).distanceToSquared(s)>36)&&(E="far",n.setIndex(h),p=!0),d.multiplyMatrices(y.projectionMatrix,y.matrixWorldInverse).multiply(e.matrixWorld),v.setFromProjectionMatrix(d);let x=0,S=t.length;u||=ni(new Le);let w=!e.userData.seenThrough?.()&&u.from(r.copy(s).applyMatrix4(d.copy(e.matrixWorld).invert())),m=M=>!v.intersectsBox(M.box)||w&&u.self.hides(M.wide);for(;x<S&&m(t[x]);)x++;for(;S>x+1&&m(t[S-1]);)S--;if(!x&&S===t.length)return;let g=(t[x]??o)[E];n.setDrawRange(g,(t[S]??o)[E]-g),f=!0},e.onAfterRender=()=>{p&&n.setIndex(i),f&&n.setDrawRange(0,1/0),p=f=!1}}function Vd(e){let t=e.onBeforeCompile,o=e.customProgramCacheKey.bind(e);e.onBeforeCompile=n=>{t(n),n.uniforms.uGardenBrush=xn(),n.uniforms.uWoodTile=mt,n.vertexShader=`attribute vec4 floret; varying vec4 vFloret;
`+n.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vFloret=floret;`),n.fragmentShader=Ys+Bt+`varying vec4 vFloret;
`+n.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>

    diffuseColor.rgb=clamp(diffuseColor.rgb,0.,1.5);
    if(vFloret.z<-.1){
      if(vFloret.z>-.5){
        diffuseColor.rgb=woodPaint(diffuseColor.rgb,vFloret.xy,vFloret.w,0.,max(length(dFdx(vFloret.xy)),length(dFdy(vFloret.xy))));
      }else{
        vec4 wash=texture2D(uGardenBrush,vFloret.xy*vec2(2.056,1.29));
        diffuseColor.rgb*=.58+.91*wash.r+.51*wash.g+.41*wash.b;
      }
    }`)},e.customProgramCacheKey=()=>o()+"-window-box"}var $d=mo.has("house");function jd(e,t,o,n,a,r,s=!1){let i=h=>new t.Color(...h.map(d=>d/255)).convertSRGBToLinear();e.onBeforeCompile=h=>{Object.assign(h.uniforms,{uTrowelTile:Gr.tile,uTrowelOn:Gr.on,uStackTile:mt,uNoSun:Rt,uStackHour:en,uStackPot:Pr,uChimneySun:o,uChimneyLive:r,uChimneyLit:{value:i(s?[103,106,98]:$d?[152,120,92]:[169,155,128])},uChimneyShade:{value:i(s?[43,47,43]:$d?[54,41,26]:[49,54,45])},uChimneyMedian:{value:i(s?[147,151,149]:[197,177,151])},uShMatrix:n.matrix,uShMap:n.map,uShNear:n.near,uShSize:n.size,uShOn:n.on,uShLite:n.lite}),h.vertexShader=`uniform mat4 uShMatrix; varying vec4 vShCoord; varying vec3 vChimneyNormal; varying vec3 vChimneyLocal;
`+h.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
   vec3 world=(modelMatrix*vec4(position,1.)).xyz;
   vChimneyLocal=position;
   vChimneyNormal=inverseTransformDirection(normalize(normalMatrix*normal),viewMatrix);
   vShCoord=uShMatrix*vec4(world+vChimneyNormal*.055,1.);`),h.fragmentShader=`uniform vec3 uChimneySun,uChimneyLit,uChimneyShade,uChimneyMedian; uniform float uChimneyLive,uNoSun,uStackHour; varying vec3 vChimneyNormal; varying vec3 vChimneyLocal;
`+_n+(s?"":Y1)+a+h.fragmentShader.replace("#include <opaque_fragment>",`
   vec3 n=normalize(vChimneyNormal);
   vec3 key=normalize(mix(vec3(.840,.242,.485),uChimneySun,uChimneyLive));
   float facing=smoothstep(-.025,.72,dot(n,key))*(1.-.72*uNoSun);
   shFaces=facing; float visibility=mix(1.,meadowShadow(),uChimneyLive);
   vec3 pigment=mix(vec3(1.),clamp(diffuseColor.rgb/uChimneyMedian,vec3(.48),vec3(1.48)),${s?".94":".22"});
   outgoingLight=mix(mix(uChimneyShade,uChimneyLit,.09),uChimneyLit,facing*visibility)*pigment*sceneShadowContrast(facing*visibility);

   outgoingLight*=mix(vec3(1.),mix(vec3(1.75,2.0,2.65)*(.90+.16*n.y),vec3(.80,.84,.98),smoothstep(0.,.08,min(uStackHour,1.-uStackHour))),smoothstep(.25,.8,dot(n.xz,vec2(-.765,-.644)))*(1.-facing*visibility)*uChimneyLive);
   ${s?"":bm+`
   outgoingLight*=stackLime(vChimneyLocal,n,key,facing*visibility,1./gl_FragCoord.w);
   outgoingLight*=mix(vec3(1.),vec3(1.70,1.95,2.45),(1.-facing*visibility)*uChimneyLive*(1.-smoothstep(0.,.08,min(uStackHour,1.-uStackHour))));      // (by day: lime in the shade and not brown wood)`}
   #include <opaque_fragment>`)},e.customProgramCacheKey=()=>"laid-chimney-"+s}var Kd=`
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
`;var Xd=`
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
`;var Ri=4,Di=[128,64],v5=.68,{min:ts,max:q0}=Math;function x5(){let[e,t]=Di,o=e*Ri,n=new Uint8Array(o*t*2),a=977,r=()=>(a=Math.imul(a,1664525)+1013904223>>>0)/4294967296;for(let s=0;s<Ri;s++){let i=new Float32Array(e*t),h=new Float32Array(e*t),d=26,v=Array.from({length:d},(f,p)=>{let u=(p+.5)/d-.5;return{order:r(),x:.5+.54*u+.05*(r()-.5),h:(1-1.5*u*u)*(.48+.47*r()),lean:.32*u+.14*(r()-.5),w:.01+.007*r(),g:r()}}).sort((f,p)=>f.order-p.order);for(let f of v)for(let p=0;p<t;p++){let u=(p+.5)/t,l=u/f.h;if(l>=1)break;let b=(f.x+f.lean*l*l)*e,y=f.w*e*(1-l**2.2)*(.7+.3*ts(1,l*4)),E=ts(1,q0(0,(.06+.84*l)*(.72+.5*f.g)*(.35+.65*f.h/.9)));for(let x=q0(0,Math.floor(b-y-1));x<=ts(e-1,Math.ceil(b+y+1));x++){let S=ts(1,q0(0,y+.5-Math.abs(x+.5-b)))*ts(1,.15+5*l),w=p*e+x;i[w]=i[w]*(1-S)+E*S,h[w]+=(1-h[w])*S}}for(let f=0;f<t;f++)for(let p=0;p<e;p++){let u=(f*o+s*e+p)*2;n[u]=Math.round(255*i[f*e+p]),n[u+1]=Math.round(255*h[f*e+p])}}return n}var G0=null;function Qd(){if(G0)return G0;let e=new Do(x5(),Di[0]*Ri,Di[1],Wf,Zo);return e.wrapS=e.wrapT=Hs,e.magFilter=no,e.minFilter=Fa,e.generateMipmaps=!0,e.needsUpdate=!0,e.name="sward",G0={value:e}}var U0=.37,Yd=.145,Zd=.56,V0=2,Jd=`
uniform sampler2D uSward;
vec2 swardBend(vec2 a){ return .36*abs(fract(a.yx*vec2(.71,.83)+vec2(.2,.7))-.5); }

vec3 sward(vec2 p,vec3 n,vec3 eye,float crest){
  vec2 dx=dFdx(p),dy=dFdy(p); float px=length(abs(dx)+abs(dy)),come=smoothstep(.005,.016,px)*(1.-smoothstep(.24,.62,px));
  if(come<.01)return vec3(1.);
  float far=max(length(eye.xz),.01); vec2 to=eye.xz/far, side=vec2(-to.y,to.x);
  float rate=max(eye.y/far+dot(n.xz,to)/max(n.y,.3),.035), reach=min(${Yd.toFixed(3)}/rate,${(U0*V0).toFixed(3)});

  vec2 q=mat2(.891,.454,-.454,.891)*p, tq=mat2(.891,.454,-.454,.891)*to, sq=vec2(-tq.y,tq.x);
  float lod=max(0.,log2(length(vec2(dot(dx,side),dot(dy,side)))*${(Di[0]/Zd).toFixed(1)})+.2), lit=0.,left=1.,sway=2.4*crest,over=smoothstep(.10,.32,rate),tone=.28-.24*over;
  for(int k=${V0-1};k>=0;k--){
    vec2 a=q+tq*((float(k)+.5)*${(1/V0).toFixed(4)}*reach),c=floor((a+swardBend(a))*${(1/U0).toFixed(5)});
    vec3 h=fract(sin(dot(c,vec2(12.71,31.17)))*vec3(43758.55,22578.15,19642.35));
    vec2 v=(c+.5+(h.xy-.5)*.80)*${U0.toFixed(3)}; v-=swardBend(v)+q; float up=dot(v,tq)*rate, size=.70+.55*h.z, y=up/(${Yd.toFixed(3)}*size), x=(dot(v,sq)+.020*y*y*sway)/(${Zd.toFixed(3)}*size);
    if(up<=0.||y>=1.||abs(x)>=.5)continue;
    vec2 s=textureLod(uSward,vec2((floor(h.x*3.99)+.5+(h.y>.5?x:-x)*.97)*${(1/Ri).toFixed(4)},y),min(lod,5.)).rg*smoothstep(1.,.8,y);
    lit+=left*(s.y*.54+.80*s.x)*(1.+tone*(h.y-.5)); left*=1.-s.y; if(left<.03)break;
  }
  float v=mix((lit+left*.54)*${(1/v5).toFixed(4)},1.,.66*over);
  return mix(vec3(1.),v*mix(vec3(.93,1.,1.12),vec3(1.05,1.01,.92),smoothstep(.72,1.35,v))*(1.+crest*vec3(.40,.34,.19)),come);
}
`,eh=`
uniform vec3 uGustDir; uniform float uWindMean; varying float vCrest;
float meadowCrest(vec2 at){
  float along=dot(at,uGustDir.xy),over=dot(at,vec2(-uGustDir.y,uGustDir.x)),run=along-uGustDir.z;
  float crest=.5+.5*sin(.400*run+1.35*sin(.19*over+.6*sin(.05*run))+.8*sin(.083*over-.021*uGustDir.z+1.7));
  return crest*crest*(1.5-.5*crest)*smoothstep(.3,1.2,uWindMean);
}
`;var Wt={half:55,near:200,far:700},th={tan:.012,max:.5},Ni=e=>e.toFixed(4),oh=.85,os="vec2 shadeWander(vec2 p){return .30*vec2(sin(p.x*1.7+1.9*sin(p.y*.83)),sin(p.y*1.9+1.7*sin(p.x*.71+2.)));}",nh=`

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
// The same of a wider disc, so wide of the map to either side of a place in it (the lake's shade, water.js): asked at its four corners, each of which answers for ${oh.toFixed(2)} m round it. Its

float sceneSureWide(vec3 c,vec2 at,float wide){
 vec2 o=vec2(max(0.,wide-${(oh/(2*Wt.half)).toFixed(7)}));bool light=c.z<.99,shade=true;
 for(int i=0;i<4;i++){vec3 cell=sceneCell(at+o);light=light&&cell.z>0.;shade=shade&&c.z-.0038>cell.y;if(o.x==0.||!light&&!shade)break;o=i==1?vec2(o.x,-o.y):-o;}
 return light?1.:shade?0.:-1.;
}
float scenePcf(vec3 c,vec2 slope,float k){float sure=sceneSure(c,slope);return sure<0.?sceneFilter(c,slope,k):sure;}
#ifdef LOOK_SOFT




float sceneSoft(vec3 c,vec2 slope){
 float sure=sceneSure(c,slope);if(sure>=0.)return sure;
 float shK=4096./uShSize.x,texM=${Ni(2*Wt.half)}/uShSize.x,rFar=${Ni(th.max)}/texM;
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


  float w=mix(dmin,dz/n,.25)*${Ni(Wt.far-Wt.near)}*${Ni(th.tan)}/texM;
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
`,Qt=jn+Ys+`
uniform sampler2D uShMap, uShNear;
uniform vec2 uShSize;
uniform float uShOn;
uniform float uShLite;
varying vec4 vShCoord;
${nh}vec3 sceneShadeTint(float lit){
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
`,g5=`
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
`,w5=`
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
`,ea=`
#ifdef SHADE_AT_POINTS
${jn}
uniform sampler2D uShMap, uShNear; uniform vec2 uShSize; uniform float uShOn, uShLite; varying float vShade;
${nh}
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
`;function _o(e,t,o,n,{wind:a=!1,turf:r=!1,glass:s=!1,roof:i=!1,bark:h=!1,soft:d=!1,stiff:v=!1,skim:f=!1,trim:p=!1,returns:u=!1,leafy:l=!1,low:b=!1,houseCentre:y=null,bank:E=null,ground:x=null,sward:S=!1,breeze:w=null}={}){S&&=!!(r&&x&&E&&w);let m=!!e.userData.glints,g=e.onBeforeCompile,M=e.customProgramCacheKey.bind(e);e.onBeforeCompile=_=>{g(_),(r||h||p)&&(_.uniforms.uGardenBrush=xn()),i&&(_.uniforms.uLimeTile=$a.lime),i&&(_.uniforms.uWoodTile=mt),_.vertexShader=_.vertexShader.replace("#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )","#if 1"),i&&(_.uniforms.uCleanDay=Va),Object.assign(_.uniforms,{uSceneSun:t,uSceneLive:n,uShMatrix:o.matrix,uShMap:o.map,uShNear:o.near,uShSize:o.size,uShOn:o.on,uShLite:o.lite}),p&&(_.uniforms.uHouseCentre={value:y},_.uniforms.uTimber=ti()),r&&x&&Object.assign(_.uniforms,x.uniforms),S&&(_.uniforms.uSward=Qd(),_.uniforms.uGustDir=w.gust,_.uniforms.uWindMean=w.spd),r&&x&&E&&Object.assign(_.uniforms,{uSea:E.level,uBankTime:E.time,uBankLight:$1});let k=f&&E;k&&Object.assign(_.uniforms,{uSkimSea:E.level,uSkimTime:E.time});let z=r&&x&&!a;_.vertexShader=(S?eh:"")+(z?`uniform vec4 uHomeFrame; uniform vec2 uHomeHalf, uTreeFoot;
`+os+`
`:"")+`varying vec2 vSceneGround; varying vec3 vSceneNormal; varying vec3 vSceneWorld;
`+(i?`varying vec3 vRoofLocal, vSlopeNormal;
`:"")+(a?"":`uniform mat4 uShMatrix; varying vec4 vShCoord;
`)+_.vertexShader.replace("#include <project_vertex>",`${i?"vRoofLocal=position; vSlopeNormal=inverseTransformDirection(normalize(normalMatrix*vec3(0.,1.,position.z>-3.52?.886:-.886)),viewMatrix);":""}
   vSceneWorld=(modelMatrix*vec4(transformed,1.)).xyz;
   vSceneGround=vSceneWorld.xz;${S?" vCrest=meadowCrest(vSceneGround);":""}
   vSceneNormal=inverseTransformDirection(normalize(transformedNormal),viewMatrix);
   ${a?"":`vShCoord=uShMatrix*vec4((modelMatrix*vec4(transformed,1.)).xyz+vSceneNormal*${i?".012":f?"mix(.025,.062,1.-clamp(dot(vSceneNormal,uSceneSun),0.,1.))":".025"}${v?"+uSceneSun*.9":""},1.);`}
   ${z?`{
     vec2 d=vSceneGround-uHomeFrame.xy, out_=max(abs(vec2(dot(d,uHomeFrame.zw),dot(d,vec2(-uHomeFrame.w,uHomeFrame.z))))-uHomeHalf,0.);
     vec2 w=shadeWander(vSceneGround)*smoothstep(.9,2.4,length(out_))*smoothstep(1.,3.,distance(vSceneGround,uTreeFoot));
     vShCoord+=uShMatrix*vec4(w.x,0.,w.y,0.); }`:""}
   #include <project_vertex>`),(v||f)&&(_.vertexShader=`uniform vec3 uSceneSun;
`+_.vertexShader),h&&(_.vertexShader=`varying vec3 vWoodRest;
`+_.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
#ifndef WOOD_REST
#define WOOD_REST position
#endif
 vWoodRest=WOOD_REST;`),_.fragmentShader=`varying vec3 vWoodRest;
`+g5+w5+zm+Lm+Tm+km+_.fragmentShader,_.fragmentShader=_.fragmentShader.replace("#include <colorspace_fragment>",`#include <colorspace_fragment>
 gl_FragColor.a*=1.-barkShine;`),_.uniforms.uBarkTile=Zn.tile,_.uniforms.uBarkOn=Zn.on,_.uniforms.uBarkDusk=Zn.dusk,_.uniforms.uBarkDay=Zn.day,_.uniforms.uBarkHour=Zn.hour);let c=r&&x?`uniform mat4 uShMatrix;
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
   ${r&&x?`


   if(cameraPosition.y<0.&&!gl_FrontFacing&&vSceneWorld.y>.9&&distance(cameraPosition,vSceneWorld)<32.){ gl_FragColor=linearToOutputTexel(vec4(outgoingLight*.55,diffuseColor.a)); return; }`:""}
   vec3 sceneKey=normalize(mix(vec3(.840,.242,.485),uSceneSun,uSceneLive));
   ${h?`{ vec3 skin=normalize(vSceneNormal),look=normalize(vSceneWorld-cameraPosition); if(dot(skin,look)>0.)skin=-skin;
     shFaces=max(sceneFacing(vSceneNormal,sceneKey),smoothstep(-.42,.12,dot(skin,sceneKey))*max(0.,dot(look,sceneKey))); }`:""}
   ${r||h||l||m?"":`shFaces=${i?"max(sceneFacing(vSlopeNormal,sceneKey),sceneFacing(vSceneNormal,sceneKey))":"sceneFacing(vSceneNormal,sceneKey)"};`}
   ${i?"shNear=1.;":""}
   float sceneVisibility=mix(1.,${r&&x?"apronShadow(vSceneGround)":f?"timberShadow()":h||v?"meadowShadowFast()":"meadowShadow()"},uSceneLive);
   ${r?"outgoingLight=sceneMeadowPigment(outgoingLight,vSceneGround);":""}
   ${S?"outgoingLight*=sward(vSceneGround,normalize(vSceneNormal),cameraPosition-vSceneWorld,vCrest);":""}
   ${r&&x?"earthEye=cameraPosition-vSceneWorld;earthHigh=vSceneWorld.y;strawFine=smoothstep(.16,.60,length(fwidth(vSceneGround)));earthSun=mix(1.,sceneVisibility,uSceneLive);outgoingLight=gardenContact(wallFoot(groundDirt(turfDepth(groundPaint(outgoingLight,vSceneGround),vSceneGround,dot(footTraffic(vSceneGround),vec2(.69,.31)),length(fwidth(vSceneGround))),vSceneGround,length(fwidth(vSceneGround))),vSceneGround,length(fwidth(vSceneGround))),vSceneGround);":""}
   ${r&&x?"outgoingLight=campDusk(vSceneGround,sodDusk(vSceneGround,outgoingLight));":""}
   ${r&&x&&E?"outgoingLight=paintBank(outgoingLight,vSceneWorld,length(fwidth(vSceneGround)));":""}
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


          vec3 nn_=normalize(vSceneNormal); float ring=length(cut-end*up), top_=smoothstep(.45,.80,dot(nn_,up))*(1.-smoothstep(.17,.25,ring))*smoothstep(-.10,-.03,end);
          vec3 hc_=cut-end*up-vec3(.055,0.,-.03); float hole_=1.-smoothstep(.030,.060+.012*(wood.r-.5),length(hc_-dot(hc_,up)*up));
          float split_=mossNoise(p*vec3(70.,8.,70.)); vec3 old_=mix(vec3(.30,.29,.27),vec3(.52,.50,.45),split_)*mix(1.,.55,smoothstep(.55,.85,split_)*scale);
          float cush_=smoothstep(.46,.56,mossNoise(p*vec3(14.,5.,14.)+3.)+.22*mossNoise(p*vec3(52.,9.,52.))+.30*(1.-smoothstep(.05,.20,ring))-.20*hole_-.11);
          vec3 moss_=mix(vec3(.10,.16,.05),vec3(.25,.33,.09),mossNoise(p*41.+7.))*(.55+.9*min(dot(outgoingLight,vec3(.3,.6,.1)),.45));
          outgoingLight=mix(outgoingLight,old_*(.55+.9*min(dot(outgoingLight,vec3(.3,.6,.1)),.45)),hole_*top_*intimate*.9);
          outgoingLight=mix(outgoingLight,moss_,cush_*(1.-hole_)*top_*intimate*.85);
        }
      }
      {

        vec3 nl_=normalize(vSceneNormal); float north_=smoothstep(.0,.6,dot(nl_,vec3(-.866,0.,-.500)))*(1.-smoothstep(.55,.85,abs(nl_.y)))*smoothstep(1.7,2.3,vSceneWorld.y)*(1.-smoothstep(4.6,5.6,vSceneWorld.y));
        if(north_>0.) { float fp_=length(fwidth(p)), det_=1.-smoothstep(.004,.020,fp_), drift_=mossNoise(p*vec3(3.2,1.1,3.2)+57.), crust_=mossNoise(p*vec3(34.,22.,34.)+23.)+.18*(mossNoise(p*vec3(90.,60.,90.))-.5);
          float on_=north_*smoothstep(.35,.70,drift_), cov_=on_*mix(.20,smoothstep(.645,.675,crust_+.10*on_),det_)*(1.-eve);
          float lum_=dot(outgoingLight,vec3(.3,.6,.1)); outgoingLight=mix(outgoingLight,lum_*vec3(1.30,1.58,1.38)+vec3(.012,.016,.014),cov_*.72); } }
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
      outgoingLight*=mix(vec3(1.),sunlit*mix(vec3(1.),sunk,.86)*(1.+through*vec3(.46,.42,.22))${b?"*mix(vec3(1.08,.99,.93),vec3(1.),sceneVisibility)":""},uSceneLive); }`:`outgoingLight *= mix(1.,${r?"sceneTurfLight(sceneVisibility)":"sceneSurfaceLight(sceneFacing(vSceneNormal,sceneKey),sceneVisibility)"},uSceneLive);
      outgoingLight *= mix(vec3(1.),${r?"sceneTurfTint(sceneVisibility)":"sceneShadeTint(sceneFacing(vSceneNormal,sceneKey)*sceneVisibility)"},uSceneLive);
      ${r&&x?"outgoingLight*=mix(vec3(1.),vec3(1.24,.965,.78),earthLaid*(1.-earthSun));      // (V781: earth in shade goes umber; by the grass's own cool tint it was wet cement)":""}`}
   ${u?`{ vec3 en_=normalize(vSceneNormal); float along_=dot(vSceneWorld.xz-vec2(0.,-1.),vec2(.644,-.765)), end_=max(smoothstep(.6,.8,abs(dot(en_,vec3(.644,0.,-.765)))),.75*smoothstep(.5,.9,-en_.y)*smoothstep(6.30,6.44,abs(along_-1.466))); outgoingLight*=mix(vec3(1.),vec3(.45,.42,.45),end_*(1.-smoothstep(.05,.45,sceneFacing(vSceneNormal,sceneKey)*sceneVisibility))*uSceneLive); 

      vec2 run_=vec2(along_,vSceneWorld.y+.3*dot(vSceneWorld.xz,vec2(.765,.644))); float pull_=hwNoise(run_*vec2(1.7,31.))*.65+hwNoise(run_*vec2(4.3,83.))*.35;
      outgoingLight*=mix(vec3(1.),mix(vec3(.42,.32,.25),vec3(.20,.145,.11),smoothstep(.44,.56,pull_)),1.-smoothstep(.007,.036,length(fwidth(run_)))); }`:""}
   ${p?`{ vec3 tn=normalize(vSceneNormal);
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
    ${mo.has("house")?wm:""}

    ${ym}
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
  `,A=s?"vec2 q = vGlassUv;":"#include <opaque_fragment>";_.fragmentShader=(S?`#define TURF_THIN 1.
varying float vCrest;
`:"")+"uniform vec3 uSceneSun; uniform float uSceneLive; varying vec2 vSceneGround; varying vec3 vSceneNormal; varying vec3 vSceneWorld;"+(p?oi+" uniform vec3 uHouseCentre;":"")+(i?" varying vec3 vRoofLocal, vSlopeNormal; uniform float uCleanDay;"+ri+_n+Zs+A1+Bt:"")+(u&&!i?_n:"")+`
`+Qt+(r&&x?yn+Xd:"")+(r&&x&&E?j1:"")+(S?Jd:"")+(k?Kd:"")+c+L+_.fragmentShader.replace(A,T+A)},e.customProgramCacheKey=()=>M()+"-scene-light-v713b-"+(i?"hw-":"")+(v?"stiff-":"")+(f?"skim-":"")+(l?"leafy-":"")+(b?"low-":"")+(m?"glints-":"")+(S?"sward-":"")+(u?"returns-":"")+[a,r,s,i,h,d,p,!!x,!!(r&&x&&E)].join("-"),e.needsUpdate=!0}function ah(e,t=""){return/home|tree|bench|clothes/.test(e)||/^WEB_HM_(home|bench|clothes|shore)_/.test(t)||/^WEB_Illustrated(Bark|Leaf)/.test(t)||/^WEB_petal_/.test(t)}var Bi=`float sceneTurfHill(vec2 q){ return .5+.5*sin(2.3*q.x+1.7*sin(1.1*q.y+.6*q.x))*sin(2.6*q.y-1.4*sin(.9*q.x-.7*q.y)); }
`,rh=Qt.slice(Qt.indexOf("vec3 sceneTurfTint("),Qt.indexOf("float sceneFacing("));var ih=`
      if(vPlasterLocal.z<.78){
        float h_=vPlasterLocal.z, a_=vPlasterLocal.x+vPlasterLocal.y+3.1*wall, sun_=smoothstep(.15,.6,light); vec3 pl_=vec3(1.);
        float top_=.27+.10*hwNoise(vec2(a_*1.7,2.))+.07*hwNoise(vec2(a_*6.3,5.));
        float sb_=(1.-smoothstep(top_-.22,top_,h_))*(.50+.50*hwNoise(vec2(a_*4.1,h_*7.)))*mix(1.,.62,wall);
        pl_*=mix(vec3(1.),mix(vec3(.62,.64,.76),vec3(.70,.62,.50),sun_),sb_*.80);
        float clump_=.6*hwNoise(vec2(a_*3.3,h_*3.))+.4*hwNoise(vec2(a_*11.,h_*9.));
        float moss_=smoothstep(.56,.74,clump_+.18*behind)*(1.-smoothstep(.06,.22,h_+.08*hwNoise(vec2(a_*7.,1.))));
        pl_*=mix(vec3(1.),mix(vec3(.42,.56,.46),vec3(.46,.56,.26),sun_),moss_*.90);
        float cell_=floor(a_/2.3), has_=step(.52,fract(sin(cell_*91.7)*437.3))*mix(.45,1.,sun_)*max(wall,behind);
        vec2 at_=vec2((cell_+.2+.6*fract(sin(cell_*17.1)*91.3))*2.3,.10+.32*fract(sin(cell_*33.7)*53.1));
        vec2 d_=vec2(a_-at_.x,h_-at_.y)/vec2(.10+.07*fract(sin(cell_*7.3)*21.7),.050+.030*fract(sin(cell_*3.9)*11.3));
        float r_=length(d_)+.34*(hwNoise(vec2(a_*13.,h_*13.))-.5)+.22*(hwNoise(vec2(a_*37.,h_*37.))-.5)+.10*(hwNoise(vec2(a_*90.,h_*90.))-.5);
        float lost_=has_*(1.-smoothstep(.97,.99,r_)), up_=smoothstep(-.2,.5,d_.y), in_=has_*smoothstep(.74,.97,r_)*(1.-smoothstep(.97,.99,r_)), out_=has_*smoothstep(.99,1.0,r_)*(1.-smoothstep(1.0,1.08,r_));

        float stone_=smoothstep(.40,.60,hwNoise(vec2(a_*16.,h_*21.))+.25*(hwNoise(vec2(a_*41.,h_*37.))-.5));
        pl_*=mix(vec3(1.),mix(vec3(.58,.54,.50),mix(vec3(.82,.79,.74),vec3(.86,.78,.66),hwNoise(vec2(a_*9.,h_*9.))),stone_),lost_);
        pl_*=mix(vec3(1.),mix(vec3(1.14,1.12,1.07),vec3(.66,.66,.73),up_),in_*.85);
        pl_*=mix(vec3(1.),mix(vec3(1.10,1.09,1.05),vec3(.86,.86,.90),up_),out_*.7);
        outgoingLight*=pl_;
      }
`,lh=`
      if((behind>.5&&wall<.5)||(wall>.5&&q.x>.5*(uWearBounds.x+uWearBounds.z))){
        float a_=wall>.5?vPlasterLocal.y:vPlasterLocal.x, h_=vPlasterLocal.z, fine_=1.-smoothstep(.010,.034,length(fwidth(vec2(a_,h_))));
        if(fine_>0.){
          vec2 s_=vec2(a_*2.2+.45*sin(h_*2.7+a_*.6),h_*3.1+.35*sin(a_*3.3));
          float fan_=abs(fract(length(fract(s_)-vec2(.5,.0))*2.4+.37*hwNoise(floor(s_)))-.5);
          float und_=(.55*smoothstep(.0,.5,fan_)+.45*hwNoise(vec2(a_*5.3,h_*7.1))-.5)*.14;
          float wash_=smoothstep(.60,.70,hwNoise(vec2(a_*.42,h_*.65)+7.)+.12*(hwNoise(vec2(a_*7.,h_*2.2))-.5));
          float hx_=wall>.5?9.:min(abs(a_-${(.916-.07).toFixed(3)}),abs(a_-${(2.016+.07).toFixed(3)})), hand_=exp(-pow(hx_/.22,2.))*exp(-pow((h_-1.05)/.32,2.))+.6*exp(-pow((a_-1.84)/.12,2.))*exp(-pow((h_-1.02)/.10,2.));
          hand_*=.55+.45*hwNoise(vec2(a_*23.,h_*23.));
          vec3 lf_=vec3(1.+und_)*mix(vec3(1.),vec3(1.10,1.10,1.12),wash_*.85)*mix(vec3(1.),vec3(.78,.76,.73),min(1.,hand_)*.75);
          outgoingLight*=mix(vec3(1.),lf_,fine_);
        }
      }
`,Hi=e=>e<0?`(${e.toFixed(3)})`:e.toFixed(3),sh=[...$s.filter(e=>e[0]==="back").map(e=>[e[1],e[2],e[3],e[4]]),[.916,2.016,.25,2.7]],ch=`
      if(uNoSun>0.&&behind>.5){
        float a_=vPlasterLocal.x, h_=vPlasterLocal.z, keep_=0.;
        ${sh.map(([e,t,o,n],a)=>`{ vec2 d_=vec2(max(max(${Hi(e)}-a_,a_-${Hi(t)}),0.),.62*max(${Hi(o)}-h_,0.)+1.6*max(h_-${Hi(n)},0.)); keep_=max(keep_,exp(-dot(d_,d_)/${(a===sh.length-1?.5:.22).toFixed(2)})); }`).join(`
        `)}
        keep_=max(keep_,smoothstep(.0,.05,dot(lamp_,eye_)));
        outgoingLight*=mix(vec3(1.),vec3(.27,.33,.50),uNoSun*smoothstep(.0,.5,long_)*(1.-light)*(1.-keep_));
      }
`,fh=`
      { float east_=wall*step(.5*(uWearBounds.x+uWearBounds.z),q.x), k_=uCleanDay*(1.-smoothstep(.10,.55,light))*max(east_*(1.-long_),behind*(1.-wall)*long_)*2.;
        outgoingLight*=mix(vec3(1.),vec3(1.40,1.20,.95),min(k_,1.)); }
`;var uh=`


float sideDabs(vec2 p, float px) {
  vec2 at = (p - vec2(5.35, 1.95)) / vec2(1.75, 1.70); at = vec2(at.x + .30 * at.y, at.y); float heap = exp(-dot(at, at));
  float way = .5 * (hwNoise(p * .9 + vec2(0., 4.)) - .5), cloud = .62 * hwNoise(vec2(p.x * .62 + way, p.y * .95 - way)) + .38 * hwNoise(vec2(p.x * 1.7 + 9., p.y * 2.3 + way));
  return (.032 + .37 * heap) * (.35 + 1.3 * cloud) * smoothstep(.10, .45, p.y);
}
`;var Wi=Un?"*(1.-dmMask(vPlasterLocal.xy))":"",y5=mo.has("house"),mh={front:4.24,rear:4.28};function dh(e,t,o,n,a,r,s){let i=d=>new t.Color(...d.map(v=>v/255)).convertSRGBToLinear(),h={uPlasterCenter:{value:new t.Vector3(...o.center)},uPlasterLit:{value:i(o.lit_srgb)},uFrontLit:{value:i(o.front_lit_srgb||o.lit_srgb)},uPlasterShade:{value:i(o.shade_srgb)},uRearShade:{value:i(o.rear_shade_srgb)},uPlasterMedian:{value:i(o.source_median_srgb)},uWearBounds:{value:new t.Vector4(...o.weathered_corners)},uSideTextureStrength:{value:o.side_texture_strength??.22},uGablePaint:{value:e.name.startsWith("WEB_HM_home_plaster_38")?1:0},uGableMedian:{value:i([127,128,110])},uPlasterSun:n,uPlasterLive:s,uWallSun:$n,uNoSun:Rt,uLanternOn:ja,uCleanDay:Va,uLimeTile:$a.lime,uWallTile:mt,uShMatrix:a.matrix,uShMap:a.map,uShNear:a.near,uShSize:a.size,uShOn:a.on,uShLite:a.lite,uHwOpen:jt.rect,uHwOpenSpan:jt.span,uHwOpenNo:jt.no,uHwOpenKind:jt.kind};qr.sun=n,qr.live=s,e.onBeforeCompile=d=>{Object.assign(d.uniforms,h),d.vertexShader=`uniform mat4 uShMatrix; uniform vec4 uWearBounds; varying float vQuietSide; uniform vec3 uPlasterCenter; varying vec4 vShCoord;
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
`+ri+Zs+_n+xm+Ka+uh+B1+l0+r.replaceAll("vShCoord.xyz/vShCoord.w","plasterSh.xyz/plasterSh.w")+d.fragmentShader.replace("#include <opaque_fragment>",`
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

      visibility*=1.-min(1.,2.*turn)*smoothstep(4.36,4.50,vPlasterLocal.z)${Wi};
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



      float nearEave=(1.-smoothstep(.06,.42,4.39-vPlasterLocal.z))*step(vPlasterLocal.z,4.43)${Wi};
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
      ${gm}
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


${ch}
${fh}
${pm}

${ih}

${lh}


      outgoingLight=mix(outgoingLight,vec3(.046,.027,.017),behind*longWall*smoothstep(4.44,4.48,vPlasterLocal.z)${Wi});
      ${y5?`{




        float zb=vPlasterLocal.z, fw=max(.007,fwidth(zb));
        float eaveEdge=mix(mix(${mh.rear},${mh.front},front),4.16,smoothstep(.055,.14,fw));
        float band=smoothstep(eaveEdge-fw,eaveEdge+fw,zb)*step(zb,4.43)*longWall${Wi};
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
      #include <opaque_fragment>`)},e.customProgramCacheKey=()=>"limewash-relief"}var b5={z:.958,top:4.55},_5={z:.99,top:4.538};function hh({v:e,tri:t,grain:o}){let n=Bo[0],a=(n.x[0]+n.x[1])/2,r=9794382,s=7096885,i=(p,u,l,b,y)=>{t(p,u,l,y),t(p,l,b,y)};function h(p,u,l,b,y,E,x,S,w,m,g=!1){let M=z=>[[-1,-1],[1,-1],[1,1],[-1,1]].map(([c,L])=>{let T=c*y/2,A=L*E/2,R=p(u+T,l+A,b+z);return R.uv=g?[A+l,T+u+z,.8]:[T+u,A+l+z,.8],R}),_=M(0),k=M(x);o(z=>z.uv),i(...k,S),i(..._.slice().reverse(),w);for(let z=0;z<4;z++){let c=(z+1)%4;i(_[z],_[c],k[c],k[z],z===2?m:w)}o(null)}function d(p,u){let l=-6.91+.558*u,b=4.218,y=.683*u,E=(_,k=0)=>{let z=.043-k;return[p(l-z,b+k,_),p(l+z,b+k,_),p(l+z,b+.144,_),p(l-z,b+.144,_)]},x=E(.01),S=E(.244),w=E(.25,.005);for(let _ of[0,1,3]){let k=(_+1)%4;o(z=>[z.z+y,(_?z.y:z.x)+.59*y,.8]),i(x[_],x[k],S[k],S[_],s),i(S[_],S[k],w[k],w[_],r)}let m=.33*Math.sin(u*2.64);o(_=>{let k=_.x-a-l,z=k/.038+m;return[y+1.6*k,.37*y+.87*(_.y-b)-.016*z*z,.9]});let g=w[0],M=w[3];for(let _=1;_<=4;_++){let k=w[0].clone().lerp(w[1],_/4),z=w[3].clone().lerp(w[2],_/4);i(g,k,z,M,r),g=k,M=z}o(null)}function v(){let p=(u,l,b)=>e(a+u,l,n.hinge[1]+b);for(let u=0;u<23;u++)d(p,u);f(e,b5)}function f(p,{z:u,top:l}){let b=-5.355,y=0;for(;b<8.285;){let E=Math.min(.36+.13*(.5+.5*Math.sin(y*2.39)),8.285-b),x=l+.006*Math.sin(y*1.73),S=.004*Math.sin(y*3.1+.6);h(p,b+E/2,(x+l-.08)/2,u-.03+S,E+.001,x-l+.08,.03,[10324588,10982517,9732452][y%3],8219731,11574396),b+=E,y++}h(p,1.465,l-.041,u-.1,13.2,.16,.012,3023128,3023128,3023128)}return{porch:v,rear:()=>f((p,u,l)=>e(2.93-p,u,-7.025-l),_5)}}function ph(e){for(let t=0;t<e.count;t++){let o=e.getZ(t),n=e.getY(t),a=Math.min(5.36-.8167*o,11.108+.8167*o)-.085;n>a&&n>4.3&&e.setY(t,a)}}var Dn={y:[4.25,4.48],z:[-8.11,-7.76],x:[-4.89,7.82]},dr={v:.508,height:.056,run:.42};function vh(e){let{position:t,uv:o}=e.attributes,n=e.index,a=new Set,r=new Set;for(let i=0;i<n.count;i+=3){let h=[n.getX(i),n.getX(i+1),n.getX(i+2)],d=h.every(v=>(t.getX(v)<-4.95||t.getX(v)>7.87)&&t.getY(v)>4.3&&o.getY(v)>.74&&o.getY(v)<.775);h.forEach(v=>(d?a:r).add(v))}let s=0;for(let i of a)if(!r.has(i)){let h=t.getX(i),d=t.getY(i),v=t.getZ(i),f=d+.8167*Math.abs(v+3.5125)-8.057,p=Math.min(1,Math.max(0,h<0?-4.98-h:h-7.91)/.4);o.setXY(i,v*dr.run,dr.v+dr.height*Math.min(1,Math.max(0,p>.9?.5+f*3.2:p*.5))),s++}return{count:s,shared:a.size-s}}function xh(e){let{position:t,uv:o}=e.attributes,n=e.index,a=p=>{let u=t.getX(p),l=t.getY(p),b=t.getZ(p);return(u<Dn.x[0]||u>Dn.x[1])&&l>Dn.y[0]&&l<Dn.y[1]&&b>Dn.z[0]&&b<Dn.z[1]},r=p=>t.getX(p)>7.89&&t.getY(p)>.004&&t.getY(p)<.09&&t.getZ(p)>-5.85&&t.getZ(p)<-4.57,s=p=>t.getX(p)>7.88&&t.getX(p)<7.915&&t.getZ(p)>.705&&t.getZ(p)<.74&&t.getY(p)>3.9&&t.getY(p)<4.74,i=new Set,h=new Set,d=0,v=0;for(let p=0;p<n.count;p+=3){let u=[n.getX(p),n.getX(p+1),n.getX(p+2)];if(u.every(r)){for(let b=1;b<3;b++)n.setX(p+b,u[0]);d++}if(u.every(s)){for(let b=1;b<3;b++)n.setX(p+b,u[0]);v++}let l=u.every(a)?i:h;u.forEach(b=>l.add(b))}let f=0;for(let p of i)if(!h.has(p)){let u=t.getX(p),l=t.getY(p),b=t.getZ(p);o.setXY(p,(u+b)*dr.run,dr.v+dr.height*(l-Dn.y[0])/(Dn.y[1]-Dn.y[0])),f++}return{count:f,shared:i.size-f,planks:d,ribbons:v}}function gh(e,t,o,n=[],a=!1,r=!0){let s=(_,k,z)=>new e.Vector3(_,k,z),i=[],h=[],d=[],v=null;function f(_,k,z,c){let L=new e.Color(c);for(let T of[_,k,z])i.push(T.x,T.y,T.z),h.push(L.r,L.g,L.b),v?d.push(...v(T)):d.push(0,0,0)}function p(_,k,z,c){let L=k.clone().sub(_).normalize(),T=L.clone().cross(Math.abs(L.z)<.9?s(0,0,1):s(0,1,0)).normalize(),A=L.clone().cross(T),R=D=>T.clone().multiplyScalar(z*Math.cos(D*Math.PI/3)).addScaledVector(A,z*Math.sin(D*Math.PI/3));for(let D=0;D<6;D++){let N=R(D),O=R(D+1),P=_.clone().add(N),W=k.clone().add(N),C=_.clone().add(O),U=k.clone().add(O);f(P,C,W,c),f(C,U,W,c),f(k,W,U,c)}}function u(_){let k=new e.BufferGeometry;k.setAttribute("position",new e.Float32BufferAttribute(i,3)),k.setAttribute("color",new e.Float32BufferAttribute(h,3)),k.computeVertexNormals(),k.computeBoundingBox(),k.computeBoundingSphere();let z=new e.MeshBasicMaterial({vertexColors:!0,side:e.DoubleSide});k.setAttribute("mill",new e.Float32BufferAttribute(d,3)),z.customProgramCacheKey=()=>"painted-sills",z.onBeforeCompile=L=>{L.uniforms.uWoodTile=mt,L.vertexShader=`attribute vec3 mill; varying vec3 vMill;
`+L.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vMill=vec3(mill.xy,mill.z*mix(.12,1.,smoothstep(-.8,-.3,normal.y)));      // (hardly any brush on an underside: its pale coat was a smear in the deepest shade)`),L.fragmentShader=Bt+`varying vec3 vMill;
`+L.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>

        float pxMill=max(length(dFdx(vMill)),length(dFdy(vMill))); vec3 oldWood=woodPaint(diffuseColor.rgb*vec3(1.55,1.46,1.26),vMill.xy,0.,.30,pxMill);
        vec3 worn=oldWood*vec3(.70,.60,.50); float mid=max(dot(diffuseColor.rgb,vec3(.62,.60,.22)),.004); worn*=clamp(pow(max(dot(worn,vec3(.36,.52,.12)),.0005)/mid,.75)*1.12,.22,1.45);
        oldWood=mix(worn,oldWood,smoothstep(.010,.045,pxMill));
        diffuseColor.rgb=mix(diffuseColor.rgb,oldWood,vMill.z);`)},t(z),tr(z);let c=new e.Mesh(k,z);return c.name=_,c.userData.doorHardware=!1,c.userData.houseWarp=!0,c.userData.keepPainted=!0,c.receiveShadow=!0,o.add(c),c}let l=_=>{let k=_.geometry.boundingBox;return k.max.x-k.min.x<k.max.z-k.min.z?"gable":k.min.z>-3.52?"front":"rear"},b=0;function y(_,k,z,{door:c,pair:L,wall:T,underEave:A,sunk:R=0}){let D=k/2,N=z/2,O=c?.092:.066,P=[4601385,11045210,7760717,11835493,5589042];function W(V,H,B,I,Y,ae,ee,te=P){let j=Y/2,J=Math.min(.011,j*.42),ie=[[-j,ae],[-j,ee-J],[-j+J,ee],[j-J,ee],[j,ee-J],[j,ae]],Z=++b*.381;function ne(le){return ie.map(([he,pe])=>{let me=V?_(H+he,B+le,pe):_(H+le,B+he,pe);return me.boardUV=[le+Z,he+pe*.46+Z*.37,1],me})}let oe=ne((V?-1:1)*I/2),Q=ne((V?1:-1)*I/2);v=le=>le.boardUV;for(let le=0;le<5;le++)f(oe[le],oe[le+1],Q[le],te[le]),f(Q[le],oe[le+1],Q[le+1],te[le]),le>0&&le<5&&(f(oe[0],oe[le],oe[le+1],6047541),f(Q[0],Q[le],Q[le+1],7559744));v=null}let C=[3615524,7821113,5325358,8874305,4272676],U=D+(c?.006:-.025),$=2*(U+O);for(let V of[-1,1]){let H=V*(U+O/2);W(!0,H,0,z,O,-.028,.053-R),W(!0,V*(U+.008),0,z,.016,.049,.067,C);for(let B of[N-.072,.082-N])p(_(H,B,.05),_(H,B,.058),.007,5193004)}if(A)T==="front"?(W(!1,0,N+.028,$,.056,-.026,.065),b+=2,W(!1,0,N+.064,$+.056,.022,.008,.094,C)):(b+=3,W(!1,0,N+.069,$+.104,.022,.008,.118,C));else{if(W(!1,0,N+.031,$,.062,-.026,.064),W(!1,0,N+.069,$+.044,.018,-.019,.077,C),W(!1,0,N+.095,$+.106,.034,-.025,c?.16:.108),L&&W(!0,0,0,z,.082,-.012,.063),c||L)return;W(!1,0,N+.117,$+.119,.013,.008,.116,C)}for(let V of[-N*.685,N*.67]){let H=U-.011;p(_(H,V-.042,.071),_(H,V+.042,.071),.012,5784622),p(_(H,V+.028,.071),_(H,V+.043,.071),.013,12095838)}if(T==="front"){W(!1,0,-N-.026,$,.055,-.026,.053);return}W(!1,0,-N-.063,$-.071,.072,-.032,.054,C),W(!1,0,-N-.015,$+.102,.049,-.036,.157),W(!1,0,-N-.047,$+.067,.017,.021,.135,C);for(let V of[-1,1]){let H=V*(D-.053),B=[[-.055,.04],[-.055,.13],[-.082,.13],[-.11,.084],[-.178,.061],[-.178,-.016]],I=ee=>B.map(([te,j])=>_(H+ee*.025,te-N,j)),Y=I(-1),ae=I(1);for(let ee=1;ee<Y.length;ee++)f(Y[ee-1],ae[ee-1],Y[ee],5323305),f(ae[ee],ae[ee-1],Y[ee],6769974),ee>1&&(f(Y[0],Y[ee-1],Y[ee],5654063),f(ae[0],ae[ee-1],ae[ee],8480330))}}let E={front:"front",rear:"back"};function x(_,k){let z=$s.findIndex(([c,L,T,A,R])=>{let D=_==="gable"?k.z:k.x;return(_==="gable"?(c==="east"||c==="west")&&c==="east"==k.x>1.47:c===E[_])&&D>L-.01&&D<T+.01&&k.y>A&&k.y<R});return z<0?null:da.value?.[w1(z)+(r?"":"_far")]??null}let S={11:[4601385,9072976,11835493],12:[6642800,9076104,10916995],13:[4864555,9072976,10783328],14:[4075558,9072976,11046498],15:[4601385,9072976,11835493],16:[4864555,8021064,11046498]};function w({pos:_,made:k,index:z}){let c=A=>{let R=s(_[A*3],_[A*3+1],_[A*3+2]);return R.boardUV=[k[A*3],k[A*3+1]*2.2,1],R},L=s(),T=s();v=A=>A.boardUV;for(let A=0;A<z.length;A+=3){let R=c(z[A]),D=c(z[A+1]),N=c(z[A+2]),O=L.subVectors(D,R).cross(T.subVectors(N,R)).normalize(),P=Math.round(k[z[A]*3+2]),[W,C,U]=S[P]??S[11],$=new e.Color(O.y<-.55?W:O.y>.55?U:C);O.y>-.55&&O.y<.55&&$.lerp(new e.Color(W),.35*Math.max(0,-O.y)/.55).lerp(new e.Color(U),.25*Math.max(0,O.y)/.55);let V=v;P===12&&(v=null),f(R,D,N,$.getHex()),v=V}v=null}function m(_,k,z){let c=k/2,L=z/2,T=c-.025-.011;for(let A of[-L*.685,L*.67])p(_(T,A-.042,.03),_(T,A+.042,.03),.012,5784622),p(_(T,A+.028,.03),_(T,A+.043,.03),.013,12095838)}let g=hh({v:s,tri:f,grain:_=>{v=_}}),M={};for(let _ of[...n].sort((k,z)=>l(k).localeCompare(l(z)))){let P=function($,V,H,B,I){let Y=H*.5,ae=[[-B,-.003],[-B,I-.005],[-B*.65,I],[B*.65,I],[B,I-.005],[B,-.003]],ee=ae.map(([J,ie])=>$?O(V+J,-Y,ie):O(-Y,V+J,ie)),te=ae.map(([J,ie])=>$?O(V+J,Y,ie):O(Y,V+J,ie)),j=$?[5850677,11963478,8875340,7689017,4732968]:[4732968,6900789,9466704,13609586,9598543];for(let J=0;J<5;J++)f(ee[J],ee[J+1],te[J],j[J]),f(te[J],ee[J+1],te[J+1],j[J])},k=l(_),z=M[k]??={start:i.length/3,count:0};if(!z.count&&a&&k!=="gable"){k==="front"?g.porch():g.rear();let $=Bo[k==="front"?0:1];y((V,H,B)=>s(($.x[0]+$.x[1])/2+$.side*V,($.y[0]+$.y[1])/2+H,$.hinge[1]+$.side*B),$.x[1]-$.x[0],$.y[1]-$.y[0],{door:!0,sunk:k==="rear"?.035:0})}let c=_.geometry.boundingBox,L=c.getCenter(s()),T=c.getSize(s()),A=T.z>T.x,R=A?s(Math.sign(L.x-1.47),0,0):s(0,0,Math.sign(L.z+3.52)),D=s(0,1,0).cross(R),N=Math.max(T.x,T.z),O=($,V,H)=>L.clone().addScaledVector(D,$).addScaledVector(R,H).setY(L.y+V),W=v1(L,T);p(O(-.038,W.at+.005,.036),O(.022,W.at+.005,.036),.009,6705206),p(O(.018,W.at+.005,.036),O(.03,W.at+.028,.04),.01,11962696),P(!0,0,.94*T.y,.016*N,.026),P(!1,W.at,.91*N,.009*W.size,.02);for(let $ of[-1,1])P(!0,$*.452*N,.94*T.y,.012*N,.022),P(!1,$*.462*T.y,.92*N,.008*T.y,.023);let C=k==="rear"&&L.y<2.4&&L.x>3,U=x(k,L);U?(C?L.x<4.666&&w(U):m(O,N,T.y),C||w(U)):C?L.x<4.666&&y(($,V,H)=>O($-N*.5,V,H),2*N,T.y,{pair:!0}):y(O,N,T.y,{wall:k,underEave:!A&&L.y>2.4}),z.count=i.length/3-z.start}i.length&&(u("window_beads").userData.sashRanges=M)}var{sin:Po,cos:_a,PI:an,min:hr,max:Pi,hypot:wh}=Math,$0=2*an,Sh=100,Eh=200,S5={wood:0,arris:1,end:2,iron:3,pane:4,turned:5,brass:6,dark:7,lamp:8,copper:9,sill:10},Fe=S5,j0={front:{planks:[.212,.222,.236,.216,.206],straps:[.268,1.622],ledge:.062,light:Yl.front,hand:[.962,.985],ring:!0,pale:[.59,.388,.184],deep:[.328,.178,.068]},rear:{planks:[.214,.226,.22,.232,.208],straps:[.268,1.622],ledge:.066,light:Yl.rear,hand:[.968,.985],ring:!1,pale:[.455,.228,.094],deep:[.232,.098,.038]}},Mh=e=>[e.x[1]-e.x[0],e.y[1]-e.y[0]];function kh(e,t){let[o,n]=Mh(t),a=(d,v,f)=>[t.x[0]+d,t.y[0]+v,t.hinge[1]+t.side*f],r=[],s=e.count;e.shift=d=>{let v=a(...d);return r.push(v),v};function i(d,v){let f=e.index.length,p=a(...d);v();let u=0;for(let l=f;l<e.index.length;l+=3){let[b,y,E]=[0,1,2].map(x=>r[e.index[l+x]-s].map((S,w)=>S-p[w]));u+=b[0]*(y[1]*E[2]-y[2]*E[1])+b[1]*(y[2]*E[0]-y[0]*E[2])+b[2]*(y[0]*E[1]-y[1]*E[0])}if(u<0)for(let l=f;l<e.index.length;l+=3){let b=e.index[l+1];e.index[l+1]=e.index[l+2],e.index[l+2]=b}}function h(d,[v,f],p,u,{r:l=.005,id:b=1,kind:y=Fe.wood,edges:E=[y,y],rows:x=4,dip:S=0,ends:w=!0}={}){let m=(p[0]+p[1])/2,g=(p[1]-p[0])/2,M=(v+f)/2,_=(A,R)=>S&&R>m?S*Pi(0,1-((A-M)/(.4*(f-v)))**2)**2:0,k=(A,R,D)=>{let N=R-_(A,R);return d==="y"?[R,A,D]:[A,N,D]},z=l>0,c=z?[[[p[0]+l,u[1]],[p[1]-l,u[1]],y],[[p[1]-l,u[1]],[p[1],u[1]-l],Fe.arris],[[p[1],u[1]-l],[p[1],u[0]+l],E[1]],[[p[1],u[0]+l],[p[1]-l,u[0]],Fe.arris],[[p[1]-l,u[0]],[p[0]+l,u[0]],y],[[p[0]+l,u[0]],[p[0],u[0]+l],Fe.arris],[[p[0],u[0]+l],[p[0],u[1]-l],E[0]],[[p[0],u[1]-l],[p[0]+l,u[1]],Fe.arris]]:[[[p[0],u[1]],[p[1],u[1]],y],[[p[1],u[1]],[p[1],u[0]],E[1]],[[p[1],u[0]],[p[0],u[0]],y],[[p[0],u[0]],[p[0],u[1]],E[0]]],L=([A,R])=>[hr(p[1]-l,Pi(p[0]+l,A)),hr(u[1]-l,Pi(u[0]+l,R))],T=z?[[v,v+l,1,0],[v+l,f-l,x],[f-l,f,1,1]]:[[v,f,x]];e.id=b,i(k(M,m,(u[0]+u[1])/2),()=>{for(let[A,R,D]of c)for(let[N,O,P,W]of T)e.net(P,1,(C,U)=>{let $=[A[0]+(R[0]-A[0])*C,A[1]+(R[1]-A[1])*C],V=N+(O-N)*U;(W===0&&U===0||W===1&&U===1)&&($=L($)),e.put(k(V,...$),V-M,$[0]-m,W===void 0?D:Fe.arris)});if(w)for(let A of[v,f])e.net(1,1,(R,D)=>e.put(k(A,p[0]+l+R*2*(g-l),u[0]+l+D*(u[1]-u[0]-2*l)),R*2*g,D*(u[1]-u[0]),Fe.end));if(w){let A=e.index.length;for(let R=A-6;R<A;R+=3){let D=e.index[R+1];e.index[R+1]=e.index[R+2],e.index[R+2]=D}}})}return{W:o,H:n,at:a,solid:i,stock:h}}function yh(e,t,o){let{a:n,y:a,w:r,tall:s}=e,i=r+o;if(!s)return Array.from({length:t+1},(v,f)=>[n+i*_a(f/t*$0),a+i*Po(f/t*$0)]);let h=Array.from({length:t-5},(v,f)=>[n+i*_a(f/(t-6)*an),a+.04+i*Po(f/(t-6)*an)]),d=a-s-o;return[...h,h.at(-1),[n-i,d],[n-i,d],[n+i,d],[n+i,d],h[0]]}function E5(e,t,o){let n=j0[t.id],{W:a,H:r,solid:s,stock:i}=kh(e,t),h=-.045,d=o&&qa.value,v=0;n.planks.forEach((x,S)=>{let w=S===n.planks.length-1,m=w?a:v+x,g=.0011*Po(S*2.4+1);i("y",[.004,r],[v,m],[h-g,g],{r:o?.0058:0,id:S+1,edges:[S?Fe.dark:Fe.wood,w?Fe.wood:Fe.dark],rows:4}),v=m});for(let[x,S]of n.straps.entries()){let w=(n.ledges||n.straps)[x];i("a",[.046,a-.046],[w-n.ledge,w+n.ledge],[h-.03,h+.001],{r:o?.009:0,id:8+x,rows:4});let m=[[0,.01806],[.012,.02494],[.04,.02451],[.08,.02107],[.128,.01591],[.162,.01075],[.172,.00903],[.18,.01161],[.1888,.01935],[.1984,.02451],[.2088,.02236],[.2192,.01419],[.2288,.005332],[.2336,688e-6]],g=o?m:m.filter((M,_)=>[0,1,4,6,9,11,13].includes(_));if(e.id=20+x,s([.11,S,-.002],()=>{for(let M=0;M<(o?4:1);M++)e.net(g.length-1,1,(_,k,z,c)=>{let[L,T]=g[c],A=hr(.0042,T*.45),R=.0062-.0016*L/.23,D=o?[[-T,-.002],[-T+A,R],[0,R+(L>.176?.0036:.0012)],[T-A,R],[T,-.002]][M+z]:[z?T:-T,.005];e.put([L,S+D[0],D[1]],L,D[0],Fe.iron)})}),d?s([0,S,0],()=>Ua(d.knuckle,([M,_,k])=>[M,S+_,k],e.put,e.index)):s([0,S,0],()=>e.turned([0,S,0],[0,1,0],o?[[-.071,0],[-.065,.0105],[-.057,.007],[-.055,.0128],[-.019,.0128],[-.019,.0116],[.019,.0116],[.019,.0128],[.055,.0128],[.057,.007],[.065,.0105],[.071,0]]:[[-.066,0],[-.066,.012],[.066,.012],[.066,0]],Fe.iron,o?8:5)),o)for(let M of[.046,.118])s([M,S,.004],()=>e.turned([M,S,.004],[0,0,1],[[0,.0088],[.0048,.007],[.007,0]],Fe.iron,7));if(o)for(let M=0;M<5;M++){let _=.105+M*(a-.21)/4;s([_,w,h-.029],()=>e.turned([_,w,h-.029],[0,0,-1],[[0,.008],[.0046,0]],Fe.iron,6))}}if(d){e.id=10;let x=d["brace_"+t.id];s([a/2,r/2,h-.011],()=>Ua(x,([S,w,m])=>[S,w,h-m],e.put,e.index))}e.id=9,d?s([a/2,.03,.015],()=>{let{pos:x,index:S}=d.weather,w=[];for(let m=0;m<x.length;m+=3){let g=x[m]<0?.035+x[m]+.1:a-.01+x[m]-.1;w.push(e.put([g,x[m+1],x[m+2]],g-a/2,x[m+1],Fe.wood))}for(let m of S)e.index.push(w[m])}):i("a",[.035,a-.01],[.006,o?.056:.05],[0,.028],{r:o?.004:0,id:9,rows:o?3:1,ends:o});let{light:f}=n,p=o?f.tall?30:28:14;for(let[x,S]of[[.001,1],[h-.001,-1]]){e.id=30+S;let w=o?[[0,0],[0,.0175],[.005,.0228],[.0115,.0232],[.0185,.0155],[.026,.0133],[.0315,0]]:[[0,0],[.004,.022],[.022,.02],[.0315,0]],m=0,g=w.map(([z])=>yh(f,p,z));s([f.a,f.y,x],()=>e.net(w.length-1,g[0].length-1,(z,c,L,T)=>{L||(m=T?m+wh(w[T][0]-w[T-1][0],w[T][1]-w[T-1][1]):0),e.put([...g[T][L],x+S*w[T][1]],z*(f.tall?1.05:.75),m,Fe.turned)}));let M=yh(f,p,.001),_=x+S*.003;s([f.a,f.y,x-S*.02],()=>{let z=e.put([f.a,f.y,_],0,0,Fe.pane),c=M.map(([L,T])=>e.put([L,T,_],L-f.a,T-f.y,Fe.pane));for(let L=1;L<c.length;L++)e.index.push(z,c[L-1],c[L])});let k=(z,c,L)=>i(z,c,[L-.0055,L+.0055],S>0?[_-.002,_+.0105]:[_-.0105,_+.002],{r:o?.003:0,id:40,kind:Fe.turned,rows:1,ends:!1});f.tall?(k("y",[f.y-f.tall,f.y+.04+f.w],f.a),k("a",[f.a-f.w,f.a+f.w],f.y+.012)):(k("y",[f.y-f.w,f.y+f.w],f.a),k("a",[f.a-f.w,f.a+f.w],f.y))}let[u,l]=n.hand,b=o&&qa.value;for(let[x,S]of[[.001,1],[h-.001,-1]]){e.id=50;let w=(g,M)=>s(M,()=>Ua(b[g],([_,k,z])=>[u+_,l+k,x+S*z],e.put,e.index)),m=(g,M)=>1+(M<.45?(n.ring?.115:.05)*_a((n.ring?4:6)*g):0);if(b?w(n.ring?"rose4":"rose6",[u,l,x+S*.004]):s([u,l,x],()=>e.turned([u,l,x],[0,0,S],o?[[0,.046],[.0034,.046],[.0062,.041],[.008,.029],[.0145,.0212],[.0205,.0195]]:[[0,.046],[.006,.04],[.0205,.019]],Fe.iron,o?20:8,m)),o){let g=l-.118;s([u,g,x],()=>e.turned([u,g,x],[0,0,S],[[0,.026],[.0028,.025],[.004,.021],[.0044,0]],Fe.iron,18,M=>1/wh(_a(M)/.62,Po(M)/1.25)*1)),s([u,g,x],()=>e.turned([u,g+.006,x+S*.0046],[0,0,S],[[0,.0058],[2e-4,0]],Fe.dark,10)),s([u,g,x],()=>e.net(1,1,(M,_)=>e.put([u+(M-.5)*(.004+.004*(1-_)),g-.013+_*.018,x+S*.0048],0,0,Fe.dark)))}if(e.id=50+Sh,b)w("boss",[u,l,x+S*.033]),n.ring?w("ring",[u,l-.04,x+S*.028]):w("lever",[u-.07,l,x+S*.04]);else if(s([u,l,x+S*.019],()=>e.turned([u,l,x+S*.019],[0,0,S],o?[[0,.0165],[.006,.0165],[.0085,.0145],[.0165,.0162],[.0245,.013],[.028,0]]:[[0,.016],[.026,.012],[.028,0]],Fe.iron,o?12:6)),n.ring){let M=o?20:10,_=Array.from({length:M+1},(k,z)=>{let c=z/M*$0+an/2;return[u+.046*_a(c),l-.046+.006+.046*Po(c),x+S*(.03-.012*(1-Po(c)))]});s([u,l-.046,x+S*.03],()=>e.cord(_,k=>.0056+.0026*Po(an*k)**4,Fe.iron,o?6:4,null,[0,0,1]))}else{let g=o?15:6,M=Array.from({length:g+1},(_,k)=>{let z=k/g,c=Pi(0,z-.8)/.2;return[u-.15*hr(z/.8,1)-.013*Po(c*an*.9),l+.01*Po(z*an)-.005*z-.016*(1-_a(c*an*.9)),x+S*(.034+.01*Po(hr(1,z*2.2)*an/2))]});s([u-.07,l,x+S*.04],()=>e.cord(M,_=>_<.001||_>.999?4e-4:.0118-.0052*_+.0022*Po(an*hr(1,_/.8))**2,Fe.iron,o?8:5,_=>1+.16*_a(2*_),[0,0,1]))}}let y=h-.003,E=l+.064;if(i("a",[a-.315,a-(qa.value?.049:.031)],[E-.0085,E+.0085],[y-.0085,y],{r:o?.0022:0,id:60+Eh,kind:Fe.iron,rows:2}),e.id=61,o){s([a-.315,E,h],()=>e.turned([a-.305,E,h],[0,0,-1],[[0,.017],[.0125,.017],[.0155,.013],[.0165,0]],Fe.iron,12));let x=a-.165;s([x,E+.012,h-.008],()=>e.cord([[x,E-.024,h+.002],[x,E-.024,h-.012],[x,E-.016,h-.0185],[x,E+.032,h-.0185],[x,E+.04,h-.012],[x,E+.04,h+.002]],.0048,Fe.iron,6,null,[1,0,0]))}}function M5(e,t,o){let n=j0[t.id],{W:a,solid:r,stock:s}=kh(e,t),i=-.045,h=n.hand[1]+.064;s("a",[-.055,a+.055],[-.052,-.0015],[-.118,t.side>0?.03:.034],{r:o?.008:.004,id:70,kind:Fe.sill,rows:o?16:6,dip:o?.0085:.006});let d=o&&qa.value;if(d){e.id=71;for(let f of n.straps)r([-.02,f-.04,0],()=>Ua(d.pintle,([p,u,l])=>[p,f+u,l],e.put,e.index));r([a-.038,h,i-.015],()=>Ua(d.keep,([f,p,u])=>[a-.018+f,h+p,i-u],e.put,e.index))}else o&&(e.id=71,s("y",[h-.038,h+.034],[a-.0275,a-.024],[i-.036,i-.004],{r:.001,id:71,kind:Fe.iron,rows:1}),s("y",[h-.02,h-.009],[a-.04,a-.026],[i-.03,i-.003],{r:.002,id:71,kind:Fe.iron,rows:1}),r([a-.038,h,i-.016],()=>e.cord([[a-.036,h-.014,i-.016],[a-.043,h-.008,i-.016],[a-.046,h+.006,i-.016]],f=>.0045-.0015*f,Fe.iron,5,null,[0,0,1])));let v=Wr[t.id];e.shift=f=>f,W1(e,v,t.side,o)}function zh(e,t,o){let n=Xs();t(n,e,!0);let a=n.index.length;t(n,e,!1);let r=n.geometry(),s=r.index.array,i=new ye(s.slice(0,a),1),h=new ye(s.slice(a),1);return r.setIndex(i),r.computeBoundingBox(),r.computeBoundingSphere(),{geometry:r,lod:{near:i,far:null,on:"near",fine:[{error:o,index:h}]}}}var k5=e=>zh(e,E5,.006),z5=e=>zh(e,M5,.006),L5=`
uniform vec4 uDoorAt; uniform vec2 uDoorSize; uniform vec4 uDoorLight; uniform vec4 uDoorHand; uniform vec2 uDoorStraps, uDoorLedges; uniform vec3 uDoorPale, uDoorDeep, uDoorMoves, uDoorLamp; uniform float uDoorStop; uniform sampler2D uWindowSky; uniform mat4 uDoorHome; varying vec3 vDoorWorld;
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
  if(outer<.5&&uDoorStop>0.)k=max(k,.75*(1.-smoothstep(uDoorStop,uDoorStop+.007,min(min(s.x,uDoorSize.x-s.x),uDoorSize.y-s.y)))*(1.-smoothstep(0.,.06,uDoorMoves.x)));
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
${P1}

vec3 doorPaint(vec3 p,vec4 m,vec3 n,vec3 e,float px,out float shine,out float lit){
  float kind=m.z, id=m.w, outer=smoothstep(-.044,-.010,p.z), fine=1.-smoothstep(.0012,.0060,px); shine=0.; lit=0.;
  if(kind>2.5&&kind<3.5||kind>8.5&&kind<9.5){
    float beat=drNoise(p.xy*140.+p.z*90.), warm=drNoise(p.xy*23.+p.z*17.+id);
    shine=.55+.5*beat*fine;
    if(kind>8.5){ shine=.16+.10*beat*fine; float run=drNoise(vec2(p.x*74.+p.z*96.,p.y*13.+id)),pool=drNoise(p.xy*31.+p.z*44.); return mix(mix(vec3(.068,.040,.022),vec3(.112,.064,.032),warm),vec3(.046,.064,.046),.60*smoothstep(.30,.92,.55*run+.45*pool)*smoothstep(-.2,.7,n.y)); }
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

  float foot=1.-smoothstep(.03,.30+.22*drNoise(vec2(p.x*24.,1.)),p.y), l=dot(c,vec3(.2126,.7152,.0722)), board=1.-step(.5,abs(id-9.));
  c=mix(c,l*vec3(1.13,1.,.78),mix(.50,.18,board)*foot*outer);
  c*=1.-board*.22*max(n.y,0.);
  c*=1.-.40*(1.-smoothstep(.0,.075+.05*rub,p.y));
  c*=1.+.17*(1.-smoothstep(.05,.21,length((p.xy-uDoorHand.xy)*vec2(1.,.75))));
  c*=1.-.16*smoothstep(uDoorSize.y-.16,uDoorSize.y,p.y)*outer;
  float flat_=smoothstep(.6,.9,abs(n.z));
  float onBoard=outer>.5?1.:smoothstep(-.050,-.0465,p.z);
  return c*(1.-.56*flat_*onBoard*drContact(p.xy,step(.5,outer)));
}

`;function bh(e,t,o,n,a=null,r={}){let s=j0[e.id],[i,h]=Mh(e),d=Wr[e.id],v=(b,y,E,x)=>({value:new et(b,y,E,x)}),f=new ro({name:o?"door "+e.id+" still":e.paint}),p={uDoorAt:v(e.x[0],e.y[0],e.hinge[1],e.side),uDoorSize:{value:new Me(i,h)},uDoorLight:v(s.light.a,s.light.y,s.light.w,s.light.tall),uDoorHand:v(...s.hand,s.ring?1:0,s.ledge),uDoorStop:{value:qa.value?.stop?.0362:0},uDoorStraps:{value:new Me(...s.straps)},uDoorLedges:{value:new Me(...s.ledges||s.straps)},uDoorPale:{value:new K(...s.pale)},uDoorDeep:{value:new K(...s.deep)},uDoorLamp:{value:new K(d.x,d.y,d.z)},uDoorMoves:n,uLanternOn:ja,uDoorHome:{value:new Le},uWindowSky:{value:null},uSkyShift:{value:0},uSkyNear:{value:0},...r};f.onBeforeCompile=b=>{a&&(a.updateWorldMatrix(!0,!1),p.uDoorHome.value.copy(a.matrixWorld).invert()),Object.assign(b.uniforms,p,{uWoodTile:mt}),b.vertexShader=`attribute vec3 made; attribute float own; uniform vec4 uDoorAt; uniform vec2 uDoorSize; uniform vec4 uDoorHand; uniform vec3 uDoorMoves; varying vec4 vDoor; varying vec3 vDoorP, vDoorN, vDoorEye, vDoorWorld;
vec3 drTurn(vec3 v,float a){ float s=sin(a),c=cos(a); return vec3(c*v.x-s*v.y,s*v.x+c*v.y,v.z); }
`+b.vertexShader.replace("#include <beginnormal_vertex>",`#include <beginnormal_vertex>
      float drPart=own<50.?0.:own<${Sh}.?0.:own<${Eh}.?1.:2.;
      float drAngle=drPart<.5?0.:drPart<1.5?uDoorMoves.y*(uDoorHand.z>.5?-.95:.50):uDoorMoves.y*.20;
      if(drPart>.5)objectNormal=drTurn(objectNormal,drAngle);`).replace("#include <begin_vertex>",`#include <begin_vertex>
      vDoorP=vec3(position.xy-uDoorAt.xy,(position.z-uDoorAt.z)*uDoorAt.w);
      if(drPart>.5){ vec2 c=uDoorAt.xy+(drPart<1.5?uDoorHand.xy:vec2(uDoorSize.x-.305,uDoorHand.y+.064)); transformed=vec3(c,0.)+drTurn(transformed-vec3(c,0.),drAngle); }
      vDoor=vec4(made,own-drPart*100.); vDoorN=objectNormal;
      vDoorWorld=(modelMatrix*vec4(transformed,1.)).xyz; vDoorEye=(cameraPosition-vDoorWorld)*mat3(modelMatrix);`),b.fragmentShader=Ka+Bt+Js+L5+b.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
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
          vec3 spark=mix(vec3(.95,.62,.30),mix(vec3(.50,.62,.74)*(1.-.7*uLanternOn),vec3(1.15,.92,.62),day),sun);
          outgoingLight+=drShine*spark*(.105*strip+.10*graze+.30*pow(max(0.,dot(ray,normalize(vec3(.169,.242,.955)))),18.)*mix(.35,1.,day)); }

        vec3 drP=vec3(uDoorAt.xy+vDoorP.xy,uDoorAt.z+vDoorP.z*sign(uDoorAt.w)), drNw=vec3(drN.xy,drN.z*sign(uDoorAt.w)), drLamp=uDoorAt.w<0.?porchLight(drP,drNw,length(vDoorEye)):frontLight(drP,drNw,length(vDoorEye));
        outgoingLight+=diffuseColor.rgb*drLamp*(vDoor.w>79.?.6:uDoorAt.w<0.?1.9:2.6)*sun*(1.-.8*uDoorMoves.x);
        if(drShine>.01){ vec3 drTo=lampAt(step(0.,uDoorAt.w))-drP, drEw=vec3(drE.xy,drE.z*sign(uDoorAt.w)); float drR=length(drTo);
          float drGlint=pow(max(0.,dot(reflect(-drEw,drNw),drTo/drR)),22.)/(1.+5.5*drR*drR);
          outgoingLight+=drShine*vec3(1.,.66,.32)*1.6*drGlint*uLanternOn*sun*(1.-.8*uDoorMoves.x); }
        outgoingLight=mix(outgoingLight,diffuseColor.rgb*mix(1.,.86+.16*day,step(vDoor.w,79.)),drLit);
      }
      #include <opaque_fragment>`)},f.customProgramCacheKey=()=>l()+"-doors",tr(f,.744,"(1.-smoothstep(.45,.95,uDoorMoves.x))*smoothstep(-.030,-.012,vDoorP.z)","(uDoorHome*vec4(vDoorWorld,1.))"),f}function Lh(e,t,o,n,a){let r={value:new K},s=k5(t),i=z5(t);e.geometry.dispose(),e.geometry=s.geometry,e.material=bh(t,o,!1,r,n,a);let h=new Te(i.geometry,bh(t,o,!0,r,n,a));h.name="IQ_door_"+t.id;for(let[d,v]of[[e,s.lod],[h,i.lod]])Object.assign(d.userData,{lod:v,houseWarp:!0,keepPainted:!0,basic:d.material,doorMoves:r.value,doorHardware:d!==e}),d.receiveShadow=!0;return e.userData.beside=h,n.add(h),[e,h]}var T5="6b5c3bb4",Th={value:null},Oi=null;function K0(e="./",t=T5){return Oi||(Oi=(async()=>{let{MeshoptDecoder:o}=await Re(()=>import("./meshopt_decoder.module-4EC74L3S.js"),"the shell's reader"),n=typeof WebAssembly=="object"&&o.supported?o:(await Re(()=>import("./meshopt_decoder_reference.module-4HGMMLP2.js"),"the shell's reader")).MeshoptDecoder,a=await Re(()=>fetch(e+"shell.bin?v="+t).then(r=>{if(!r.ok)throw new Error("shell.bin "+r.status);return r.arrayBuffer()}),"the house's shell");return await n.ready,Th.value=Ga(n,a),Th.value})().catch(o=>(console.warn("the house's shell stays as the world file has it:",o),null)),Oi)}function pr(e,t,o=!1){let n=e?.[o&&e[t+"_lite"]?t+"_lite":t];if(!n)return null;let a=n.pos.length/3,r=new Float32Array(a*2),s=new Uint8Array(a*4).fill(255);for(let h=0;h<a;h++)r[h*2]=n.made[h*3],r[h*2+1]=n.made[h*3+1];let i=new $e;return i.setAttribute("position",new ye(new Float32Array(n.pos),3)),i.setAttribute("uv",new ye(r,2)),i.setAttribute("color",new ye(s,4,!0)),i.setIndex(new ye(n.index,1)),i.computeVertexNormals(),i.computeBoundingBox(),i.computeBoundingSphere(),i}var A5=`
      { vec2 at_=vPlasterLocal.xy; float al_=dot(at_,vec2(.83,1.17)), h_=vPlasterLocal.z;
        float edge_=.40+.045*(hwNoise(vec2(al_*1.3,3.1))-.5)+.022*(hwNoise(vec2(al_*5.7,8.3))-.5)+.008*(hwNoise(vec2(al_*23.,h_*9.))-.5);
        float coat_=1.-smoothstep(edge_-.035,edge_+.045,h_);
        outgoingLight*=mix(vec3(1.),vec3(.905,.885,.865)*(.97+.06*hwNoise(at_*vec2(3.1,3.1)+h_*2.)),coat_);
        float lift_=smoothstep(.27+.05*hwNoise(vec2(al_*2.1,1.7)),.0,h_),spot_=smoothstep(.62,.80,hwNoise(vec2(al_*31.,h_*37.))*.65+hwNoise(vec2(al_*7.,h_*9.))*.35+.25*lift_);
        outgoingLight=mix(outgoingLight,outgoingLight*vec3(.80,.71,.60),coat_*lift_*(.30+.45*spot_)); }`;function Ah(e){let t=e.clone();return t.name=e.name+" plinth",t.onBeforeCompile=(o,n)=>{e.onBeforeCompile.call(e,o,n);let a=o.fragmentShader.lastIndexOf("#include <opaque_fragment>");if(a<0||!/vPlasterLocal/.test(o.fragmentShader)){console.warn("the plinth's coat has no anchor");return}o.fragmentShader=o.fragmentShader.slice(0,a)+A5+`
`+o.fragmentShader.slice(a)},t.customProgramCacheKey=()=>e.customProgramCacheKey()+"+plinth",t.userData.warped=!0,t}function X0(e){let t=e.attributes.position,o=e.attributes.uv,n=e.attributes.color.array,a=[74,67,60],r=[[0,1.1],[.42,.84],[.58,1.16],[1,.96]];for(let s=0;s<t.count;s++){let i=Math.min(1,Math.max(0,o.getY(s))),h=1;for(let p=1;p<r.length;p++)if(i<=r[p][0]){let[u,l]=r[p-1],[b,y]=r[p];h=l+(y-l)*(i-u)/(b-u);break}let d=t.getX(s),v=t.getZ(s),f=.5+.5*Math.sin(d*23.1+v*17.3)*Math.sin(d*7.7-v*11.9+1.3);h*=.94+.14*f;for(let p=0;p<3;p++)n[s*4+p]=Math.min(255,Math.round(a[p]*h+6*f));n[s*4+3]=255}return e.attributes.color.needsUpdate=!0,e}var R5="2cfa7caf",Fi={value:null},Ci=null;function Y0(e="./interior/",t=R5){return Ci||(Ci=(async()=>{let{MeshoptDecoder:o}=await Re(()=>import("./meshopt_decoder.module-4EC74L3S.js"),"the shore's reader"),n=typeof WebAssembly=="object"&&o.supported?o:(await Re(()=>import("./meshopt_decoder_reference.module-4HGMMLP2.js"),"the shore's reader")).MeshoptDecoder,a=await Re(()=>fetch(e+"shore.bin?v="+t).then(r=>{if(!r.ok)throw new Error("shore.bin "+r.status);return r.arrayBuffer()}),"the shore's things");return await n.ready,Fi.value=Ga(n,a),Fi.value})().catch(o=>(console.warn("the shore's things stay as they were drawn:",o),null)),Ci)}var D5="32921a89",Rh={value:null},N5=65535;function B5(e,t){let o=1-Math.abs(e)-Math.abs(t),n=e,a=t;o<0&&(n=(1-Math.abs(t))*Math.sign(e||1),a=(1-Math.abs(e))*Math.sign(t||1));let r=Math.hypot(n,o,a)||1;return[n/r,o/r,a/r]}function H5(e,t){let o=new DataView(t).getUint32(0,!0),n=JSON.parse(new TextDecoder().decode(new Uint8Array(t,4,o))),a=([s,i])=>new Uint8Array(t,4+o+s,i),r={};for(let[s,i]of Object.entries(n)){let h=new Uint8Array(i.count*8),d=new Uint8Array(i.count*4),v=new Uint8Array(i.tris*6);e.decodeVertexBuffer(h,i.count,8,a(i.at[0])),e.decodeVertexBuffer(d,i.count,4,a(i.at[1])),e.decodeIndexBuffer(v,i.tris*3,2,a(i.at[2]));let f=new Uint16Array(h.buffer),p=new Float32Array(i.count*3),u=new Float32Array(i.count*3),l=new Float32Array(i.count),b=new Float32Array(i.count);for(let x=0;x<i.count;x++){for(let S=0;S<3;S++)p[x*3+S]=i.box[S][0]+f[x*4+S]/N5*i.box[S][1];u.set(B5(d[x*4]/127.5-1,d[x*4+1]/127.5-1),x*3),l[x]=d[x*4+2]/255,b[x]=d[x*4+3]/255}let[,y,E]=s.match(/^([a-z]+)\d+([dp])$/);(r[y]??={d:[],p:[]})[E].push({name:s,pos:p,nrm:u,edge:l,crack:b,index:new Uint16Array(v.buffer),tris:i.tris})}for(let s of Object.values(r))for(let i of["d","p"])s[i].sort((h,d)=>h.name<d.name?-1:1);return r}var Ii=null;function qi(e=!1,t="./",o=D5){return Ii||(Ii=(async()=>{let{MeshoptDecoder:n}=await Re(()=>import("./meshopt_decoder.module-4EC74L3S.js"),"the stones' reader"),a=typeof WebAssembly=="object"&&n.supported?n:(await Re(()=>import("./meshopt_decoder_reference.module-4HGMMLP2.js"),"the stones' reader")).MeshoptDecoder,r=await Re(()=>fetch(t+`shore-rocks-${e?"phone":"desk"}.bin?v=`+o).then(s=>{if(!s.ok)throw new Error("shore-rocks "+s.status);return s.arrayBuffer()}),"the lake's stones");return await a.ready,Rh.value=H5(a,r),Rh.value})().catch(n=>(console.warn("the lake's stones are carved here instead:",n),null)),Ii)}var{sin:as,cos:W5,PI:Dh}=Math,P5={low:{top:.135,half:.918,from:8.1,pitch:.19666},high:{top:.25,half:.757,from:7.67,pitch:.18},x:1.466,thick:.045,gap:.007,set:.028,ground:-.85};function O5(e,t,o){let a=[[e-.003,0]];if(o>0)for(let r=0;r<=4;r++){let s=r/4*Dh/2;a.push([o-o*as(s),o-o*W5(s)])}else a.push([.003,0],[0,.003]);return a.push([0,t-.004],[.004,t],[e-.003,t],[e,t-.003],[e,.003]),a}function C5(e,t,o,n,a,r,s,i,h,d=6){let v=O5(a,s,i),f=v.length,p=[];for(let u=0;u<=d;u++){let l=u/d,b=t+(o-t)*l,y=.0024*as(Dh*l)+9e-4*as(h*3.1)+.0011*(l-.5)*as(h*5.3);p.push(v.map(([E,x])=>[b,r-x-y*(1-E/a*.4)-.0012*(E/a)*as(h*7.7),-(n-E)]))}for(let u=0;u<d;u++)for(let l=0;l<f;l++){let b=p[u][l],y=p[u][(l+1)%f],E=p[u+1][(l+1)%f],x=p[u+1][l];e.push(b,y,E,b,E,x)}for(let[u,l]of[[p[0],!0],[p[d],!1]])for(let b=1;b<f-1;b++)e.push(...l?[u[0],u[b+1],u[b]]:[u[0],u[b],u[b+1]])}function ns(e,[t,o,n],[a,r,s]){let i=[t,a],h=[o,r],d=[n,s],v=(p,u,l)=>[i[p],h[u],d[l]],f=[[[0,0,0],[0,1,0],[1,1,0],[1,0,0]],[[0,0,1],[1,0,1],[1,1,1],[0,1,1]],[[0,0,0],[0,0,1],[0,1,1],[0,1,0]],[[1,0,0],[1,1,0],[1,1,1],[1,0,1]],[[0,1,0],[0,1,1],[1,1,1],[1,1,0]],[[0,0,0],[1,0,0],[1,0,1],[0,0,1]]];for(let p of f){let u=p.map(([l,b,y])=>v(l,b,y));e.push(u[0],u[1],u[2],u[0],u[2],u[3])}}function F5(e,t){let o=[0,1,2].map(n=>e.slice(t).reduce((a,r)=>a+r[n],0)/(e.length-t));for(let n=t;n<e.length;n+=3){let[a,r,s]=[e[n],e[n+1],e[n+2]],i=a.map((v,f)=>r[f]-v),h=a.map((v,f)=>s[f]-v);[i[1]*h[2]-i[2]*h[1],i[2]*h[0]-i[0]*h[2],i[0]*h[1]-i[1]*h[0]].reduce((v,f,p)=>v+f*(a[p]+r[p]+s[p]-3*o[p]),0)<0&&(e[n+1]=s,e[n+2]=r)}}function Nh(){let e=[],t=P5,o=n=>{let a=e.length;n(),F5(e,a)};for(let[n,a]of[["low",t.ground],["high",t.low.top]]){let r=t[n],s=t.x-r.half,i=t.x+r.half,h=r.from+3*r.pitch;for(let u=0;u<3;u++){let l=r.from+u*r.pitch+(u?t.gap/2:0),b=r.from+(u+1)*r.pitch-(u<2?t.gap/2:0);o(()=>C5(e,s,i,b,b-l,r.top,t.thick,u===2?.017:0,u+(n==="high"?4:0)))}let d=-(h-t.set),v=r.top-t.thick,f=-7.62,p=-t.low.from;o(()=>ns(e,[s+.012,a,d],[i-.012,v,d+.022]));for(let u of[s+.006,i-.046])n==="low"?o(()=>ns(e,[u,a,d],[u+.04,v,f])):(o(()=>ns(e,[u,t.ground,p+.002],[u+.04,v,f])),o(()=>ns(e,[u,a,d],[u+.04,v,p+.002])));if(n==="low")for(let[u,l]of[[s+.006,t.x-t.high.half+.006],[t.x+t.high.half-.006,i-.006]])o(()=>ns(e,[u,v,p+.002],[l,r.top-.002,f]))}return e}function rs(e){let t=Object.entries(e.attributes),o=e.attributes.position?.count||0;if(e.index||o<6||e.groups.length||Object.keys(e.morphAttributes).length||t.some(([,d])=>d.isInterleavedBufferAttribute||d.isInstancedBufferAttribute||d.isGLBufferAttribute||!d.array||d.count!==o))return e;let n=t.map(([,d])=>({bytes:new Uint8Array(d.array.buffer,d.array.byteOffset,d.array.byteLength),size:d.itemSize*d.array.BYTES_PER_ELEMENT})),a=new Int32Array(2**Math.ceil(Math.log2(o*2))).fill(-1),r=a.length-1,s=new(o>65535?Uint32Array:Uint16Array)(o),i=[],h=(d,v)=>{for(let{bytes:f,size:p}of n)for(let u=0,l=d*p,b=v*p;u<p;u++)if(f[l+u]!==f[b+u])return!1;return!0};for(let d=0;d<o;d++){let v=2166136261;for(let{bytes:p,size:u}of n)for(let l=d*u,b=l+u;l<b;l++)v=Math.imul(v^p[l],16777619);let f=(v^v>>>15)&r;for(;a[f]>=0&&!h(d,i[a[f]]);)f=f+1&r;a[f]<0&&(a[f]=i.length,i.push(d)),s[d]=a[f]}if(i.length>o*.9)return e;for(let[d,v]of t){let f=new v.array.constructor(i.length*v.itemSize);i.forEach((p,u)=>f.set(v.array.subarray(p*v.itemSize,(p+1)*v.itemSize),u*v.itemSize)),e.setAttribute(d,new ye(f,v.itemSize,v.normalized))}return e.setIndex(new ye(s,1)),e}function Gi(e,t){let o=new $e;for(let[n,a]of Object.entries(e.attributes)){let r=a.itemSize,s=new a.array.constructor(t.length*3*r);t.forEach((i,h)=>s.set(a.array.subarray(i*r,(i+3)*r),h*3*r)),o.setAttribute(n,new ye(s,r,a.normalized))}return o}function Z0(e,t,o,n){let a=new Te(t,o);a.name=n,a.castShadow=e.castShadow,a.receiveShadow=e.receiveShadow,a.userData={...e.userData},a.position.copy(e.position),a.quaternion.copy(e.quaternion),a.scale.copy(e.scale),e.parent.add(a)}function Bh({planks:e,house:t,slab:o,light:n,rear:a}){e.updateWorldMatrix(!0,!1);let r=t.matrixWorld.clone().invert().multiply(e.matrixWorld),s=new K;i(),a&&(d(),h()),rs(e.geometry);function i(){let v=e.geometry.index?e.geometry.toNonIndexed():e.geometry.clone(),f=v.attributes.position,p=[],u=-1e9,l=1e9;for(let x=0;x<f.count;x+=3){if([0,1,2].every(m=>(s.fromBufferAttribute(f,x+m).applyMatrix4(r),s0.old(s.x,s.y,s.z))))continue;let S=0,w=0;for(let m=0;m<3;m++)s.fromBufferAttribute(f,x+m).applyMatrix4(r),S+=s.x/3,w+=s.z/3;if(!(S>1.3&&S<3.16&&w>.62&&w<1.56)){p.push(x);continue}for(let m=0;m<3;m++)s.fromBufferAttribute(f,x+m).applyMatrix4(e.matrixWorld),u=Math.max(u,s.y),l=Math.min(l,s.y)}if(u<=-1e8)return;e.geometry.dispose(),e.geometry=Gi(v,p),l-=.23;let b=u-l,y=Id(o.w,b,o.d);y.applyMatrix4(new Le().makeBasis(o.x,new K(0,1,0),o.z).setPosition(o.at.x,l+b/2,o.at.z)),y.applyMatrix4(e.matrixWorld.clone().invert());let E=e.material.clone();n(E),qd(E),Z0(e,y,E,"IQ_door_step_stone")}function h(){let v=e.geometry.index?e.geometry.toNonIndexed():e.geometry,f=v.attributes.position,p=[],u=-1;for(let E=0;E<f.count;E+=3){let x=0,S=0,w=0;for(let m=0;m<3;m++)s.fromBufferAttribute(f,E+m).applyMatrix4(r),x+=s.x/3,S+=s.y/3,w+=s.z/3;if(x>.45&&x<2.5&&w<-7.62&&w>-8.8&&S<.3&&S>-.95){u<0&&(u=E);continue}p.push(E)}if(u<0)return;let l=Nh(),b=new $e,y=r.clone().invert();for(let[E,x]of Object.entries(v.attributes)){if(E==="normal")continue;let S=x.itemSize,w=new Float32Array(l.length*S);l.forEach((m,g)=>{if(E==="position")s.set(...m).applyMatrix4(y),w.set([s.x,s.y,s.z],g*3);else for(let M=0;M<S;M++)w[g*S+M]=x.getComponent(u,M)}),b.setAttribute(E,new ye(w,S))}b.computeVertexNormals(),e.geometry.dispose(),e.geometry=Gi(v,p),Z0(e,b,e.material,"IQ_back_steps")}function d(){let v=e.geometry.index?e.geometry.toNonIndexed():e.geometry,f=v.attributes.position,p=[],u=[];for(let E=0;E<f.count;E+=3){let x=0,S=0,w=0,m=1e9;for(let M=0;M<3;M++)s.fromBufferAttribute(f,E+M).applyMatrix4(r),x+=s.x/3,S+=s.y/3,w+=s.z/3,m=Math.min(m,s.y);(x>a.x[0]-.08&&x<a.x[1]+.08&&w>a.hinge[1]-.105&&w<a.hinge[1]+.035&&m>a.y[0]-.025&&S>a.y[0]+.01?u:p).push(E)}if(!u.length)return;let l=Gi(v,p),b=Gi(v,u);for(let E of[l,b])E.computeBoundingSphere(),E.computeBoundingBox();v!==e.geometry&&v.dispose(),e.geometry.dispose(),e.geometry=l;let y=e.material.clone();y.onBeforeCompile=e.material.onBeforeCompile,y.customProgramCacheKey=e.material.customProgramCacheKey,y.color.multiply(new ao(...a.tint)),y.name=e.material.name+"_frame",Z0(e,b,y,"IQ_rear_door_frame"),rs(b)}}function Hh(e,t){let o=e.index,n=e.attributes.position;if(!o)return 0;let a=new Map,r=[],s=new Int32Array(n.count);for(let S=0;S<n.count;S++){let w=[n.getX(S),n.getY(S),n.getZ(S)],m=w.map(g=>Math.round(g*1e4)).join();a.has(m)||(a.set(m,r.length),r.push(w)),s[S]=a.get(m)}let i=r.length,h=(S,w)=>S<w?S*i+w:w*i+S,d=new Map;for(let S=0;S<o.count;S+=3)for(let w=0;w<3;w++){let m=s[o.getX(S+w)],g=s[o.getX(S+(w+1)%3)];m!==g&&d.set(h(m,g),(d.get(h(m,g))||0)+1)}let v=[...d].filter(([,S])=>S===1).map(([S])=>[Math.floor(S/i),S%i]),f=[...new Set(v.flat())],p=new Map;for(let[S,w]of v){let m=r[S],g=r[w].map((k,z)=>k-m[z]),M=Math.hypot(...g);if(M<2*.004)continue;let _=[];for(let k of f){let z=[r[k][0]-m[0],r[k][1]-m[1],r[k][2]-m[2]],c=(z[0]*g[0]+z[1]*g[1]+z[2]*g[2])/M/M;c*M<.004||(1-c)*M<.004||Math.hypot(z[0]-c*g[0],z[1]-c*g[1],z[2]-c*g[2])<.001&&_.push(k)}_.length&&p.set(h(S,w),_)}if(!p.size)return 0;let u=[],l=[...s],b=[],y=S=>r[l[S]],E=S=>{for(let w=0;w<3;w++){let m=S[w],g=S[(w+1)%3],M=S[(w+2)%3],_=y(m),k=y(g),z=p.get(h(l[m],l[g]))||p.get(S.cut?.[w]);if(!z)continue;let c=k.map((C,U)=>C-_[U]),L=c[0]**2+c[1]**2+c[2]**2,T=C=>((r[C][0]-_[0])*c[0]+(r[C][1]-_[1])*c[1]+(r[C][2]-_[2])*c[2])/L,A=z.map(C=>[T(C),C]).filter(([C])=>C>1e-4&&C<1-1e-4).sort((C,U)=>C[0]-U[0]);if(!A.length)continue;let[R,D]=A[A.length>>1],N=n.count+u.length,O=S.cut?.[w]??h(l[m],l[g]);u.push([m,g,R]),l.push(D);let P=[m,N,M],W=[N,g,M];P.cut=[O,void 0,S.cut?.[(w+2)%3]],W.cut=[O,S.cut?.[(w+1)%3],void 0],E(P),E(W);return}b.push(S[0],S[1],S[2])};for(let S=0;S<o.count;S+=3)E([o.getX(S),o.getX(S+1),o.getX(S+2)]);let x=n.count+u.length;for(let[S,w]of Object.entries(e.attributes)){let m=w.itemSize,g=new t(new w.array.constructor(x*m),m,w.normalized);for(let M=0;M<n.count;M++)for(let _=0;_<m;_++)g.setComponent(M,_,w.getComponent(M,_));u.forEach(([M,_,k],z)=>{let c=n.count+z;for(let L=0;L<m;L++)g.setComponent(c,L,S==="position"?r[l[c]][L]:g.getComponent(M,L)*(1-k)+g.getComponent(_,L)*k)}),e.setAttribute(S,g)}return e.setIndex(new t(new(x>65535?Uint32Array:Uint16Array)(b),1)),u.length}function Wh(e){let t=e.index,o=e.attributes.position;if(!t)return 0;let n=new Map,a=Int32Array.from({length:o.count},(v,f)=>f),r=v=>{for(;a[v]!==v;)v=a[v]=a[a[v]];return v};for(let v=0;v<o.count;v++){let f=[o.getX(v),o.getY(v),o.getZ(v)].map(p=>Math.round(p*1e3)).join();n.has(f)?a[r(v)]=r(n.get(f)):n.set(f,v)}for(let v=0;v<t.count;v+=3){let f=r(t.getX(v));a[r(t.getX(v+1))]=f,a[r(t.getX(v+2))]=f}let s=new Map;for(let v=0;v<t.count;v+=3){let f=r(t.getX(v)),p=s.get(f)||s.set(f,{n:0,lo:[1e9,1e9,1e9],hi:[-1e9,-1e9,-1e9]}).get(f);p.n++;for(let u=0;u<3;u++){let l=t.getX(v+u);[o.getX(l),o.getY(l),o.getZ(l)].forEach((b,y)=>{p.lo[y]=Math.min(p.lo[y],b),p.hi[y]=Math.max(p.hi[y],b)})}}let i=v=>{let f=s.get(v),[p,u,l]=f.hi.map((b,y)=>b-f.lo[y]);return f.n<=24&&p<.4&&l<.4&&p>.1&&l>.1&&u>4},h=[];for(let v=0;v<t.count;v+=3)i(r(t.getX(v)))||h.push(t.getX(v),t.getX(v+1),t.getX(v+2));let d=(t.count-h.length)/3;return d&&e.setIndex(new t.constructor(new t.array.constructor(h),1)),d}var Ph={waterLevel:.02,polygon:[[-7.987894694399442,-22.549935341269553],[-7.9771248615490435,-22.70002537855673],[-7.956132778892359,-22.841797932956577],[-7.9154523742137695,-22.997999377431473],[-7.867172068752532,-23.131831141397704],[-7.828849046631001,-23.2164294842829],[-7.75160247476648,-23.35458339250706],[-7.641948295944461,-23.51343848504676],[-7.514208167223112,-23.64982440836896],[-7.336780399498208,-23.79168626844341],[-7.107035874805265,-23.949429633356683],[-7.078409245022858,-23.94180337429376],[-6.99611732992006,-23.680307416175722],[-6.972159842021256,-23.593489317509714],[-6.940715121485183,-23.44358450252468],[-6.92589407647665,-23.26455149443727],[-6.929736836264584,-23.168526754231056],[-6.942886506066648,-23.032273676371776],[-6.973367385879903,-22.868357359752338],[-7.001719549127445,-22.77114103295838],[-7.043137963754038,-22.65590984496234],[-7.0871245666938485,-22.557976906402487],[-7.173073877334716,-22.406881644748765],[-7.240863331073182,-22.306325083134613],[-7.3325329328049635,-22.195155241179748],[-7.388805444456387,-22.138347527698798],[-7.519572131189774,-22.02806122001669],[-7.8229065805350695,-21.796120778863962],[-7.845394800355291,-21.80435338801289],[-7.94134316677993,-22.177827766216243],[-7.9742718719461765,-22.335138472207138],[-7.987497899897865,-22.462030493944205]],center:[-7.456798273348511,-22.890403912711033]};var Q0={center:[-1.7501424551010132,3.8930039405822754,-4.386573791503906],lit_srgb:[231,212,193],shade_srgb:[65,69,61],source_median_srgb:[241,236,227],changed_foot_faces:[0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31,32,33,34,35,36,37,38,39,40,41,42,43,44,45,46,47,48,49,50,51,52,53,54,55,56,57,58,59,60,61,62,63,64,65,66,67,68,69,70,71,72,73,74,75,76,77,78,79,80,81,82,83,84,85,86,87,88,89,90,91,92,93,94,95,96,97,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,114,115,116,117,118,119,120,121,122,123,124,125,126,127,128,129,130,131,132,133,134,135,136,137,138,139,140,141,142,143,144,145,146,147,148,149,150,151,152,153,154,155,156,157,158,159,160,161,162,163,164,165,166,167,168,169,2908,2909,2910,2911,2912,2913,2914,2915,2916,2917,2918,2919,2920,2921,2922,2923,2924,2925,2926,2927,2928,2929,2930,2931,2932,2933,2934,2935,2936,2937,2938,2939,2940,4063,4067,4068,4072,4073,4077,4223,4224,4225,4226,4227,4229,4230,4231,4234,4235,4236,4414,4415,19439,19440,19441],weathered_corners:[-4.984452296074341,-.7439188854702072,7.915547703925659,7.7821],texture_source:"reference/textures/facade/whole-house-oil-v171.png",rear_shade_srgb:[124,119,103],front_lit_srgb:[222,190,165],side_texture_strength:.22};var Ui={materials:{WEB_HM_home_window_4:{reflection:.94,blur:1},WEB_HM_home_window_18:{reflection:1.02,blur:.92},WEB_HM_home_window_19:{reflection:.52,blur:1.25,interior:0},WEB_HM_home_window_20:{reflection:1.05,blur:.8,interior:0,frontDaylight:1,frontGlazing:1,sideCurtains:0},WEB_HM_home_window_21:{reflection:1.05,blur:.8,interior:0,frontDaylight:1,frontGlazing:1,sideCurtains:0},WEB_HM_home_window_22:{reflection:1.05,blur:.8,interior:0,roomVariation:.045,blindOpening:0,frontDaylight:1,frontGlazing:1,sideCurtains:0},WEB_HM_home_window_23:{reflection:1.05,blur:.8,interior:0,roomVariation:.045,blindOpening:0,frontDaylight:1,frontGlazing:1,sideCurtains:0},WEB_HM_home_window_24:{reflection:1.05,blur:1,frontGlazing:1,frontDaylight:0,interior:0,blindOpening:0,sideCurtains:0,roomVariation:0,lift:.6},WEB_HM_home_window_25:{reflection:.84,blur:1.45},WEB_HM_home_window_32:{reflection:1.05,blur:.8,interior:0,roomVariation:.045,blindOpening:0,frontDaylight:1,frontGlazing:1,sideCurtains:0},WEB_HM_home_window_33:{reflection:1.05,blur:.8,interior:0,roomVariation:.045,blindOpening:0,frontDaylight:1,frontGlazing:1,sideCurtains:0},WEB_HM_home_window_34:{reflection:1.05,blur:.8,interior:0,roomVariation:.045,blindOpening:0,frontDaylight:1,frontGlazing:1,sideCurtains:0},WEB_HM_home_window_35:{reflection:1.05,blur:.8,interior:.94,roomVariation:-.025,blindOpening:0,frontDaylight:1,frontGlazing:1,sideCurtains:1},WEB_HM_home_window_36:{reflection:1.05,blur:.8,interior:.94,roomVariation:.045,blindOpening:0,frontDaylight:1,frontGlazing:1,sideCurtains:1}},views:{original:{label:"Front upper left \u2014 closed curtains",eye:[1.3976149559020996,5.089506149291992,2.7602779865264893],target:[-.7384145855903625,5.089506149291992,.9640572667121887],fov:50},gathered:{label:"Front upper middle \u2014 closed curtains",eye:[4.105578891932964,5.188506126403809,-.45997825264930725],target:[1.969549410045147,5.188506126403809,-2.256199389696121],fov:50},closed:{label:"Front upper right \u2014 closed curtains",eye:[6.437035083770752,5.152506351470947,-3.2324986457824707],target:[4.3010053634643555,5.152506351470947,-5.028719902038574],fov:50},cafe:{label:"Front lower left \u2014 parted curtains",eye:[1.4343006610870361,3.1015024185180664,2.7166526317596436],target:[-.7017291188240051,3.1015024185180664,.9204317927360535],fov:50},swept:{label:"Front lower right \u2014 parted curtains",eye:[6.428346157073975,3.058502435684204,-3.2221665382385254],target:[4.292316436767578,3.058502435684204,-5.018387317657471],fov:50},roller:{label:"Rear upper left \u2014 roller",eye:[-8.710698127746582,5.148006439208984,-7.430671691894531],target:[-6.3545379638671875,5.148006439208984,-5.449339389801025],fov:50},roman:{label:"Rear upper right \u2014 roman",eye:[-5.94320011138916,5.148006439208984,-10.721724510192871],target:[-3.587040424346924,5.148006439208984,-8.740392684936523],fov:50},privacy:{label:"Small side window \u2014 privacy",eye:[-5.303554058074951,5.439507007598877,3.4764301776885986],target:[-4.0807085037231445,5.439507007598877,2.022246837615967],fov:50},attic:{label:"Attic window \u2014 centered",eye:[4.003900057220459,7.463011093139649,-11.229307524108886],target:[2.372250324630737,7.463011093139649,-9.288982740783691],fov:50}}};var Sa={points:[[-5.089419841766357,-7.194624722003937],[-5.43648081715508,-7.290950428933904],[-5.748990816535627,-7.428363466648519],[-6.038466831910721,-7.593168058219567],[-6.316425855283091,-7.771668426718831],[-6.558851281868285,-8.02407998877454],[-6.7608025342595734,-8.366365001993307],[-6.978364302466784,-8.68938999367238],[-7.22227557895765,-8.97978026500778]],width:.48,door_shift_local_x:-.7634999960743412,moved_vertices:1336};var se={about:"The Blender names the viewer depends on, by the role each plays. main.js reads them as M.* and carries no name of its own; tests/world-manifest.test.mjs checks every entry against web/island_world.glb, so a rename in Blender fails a test instead of the look.",nodes:{island:"WEB_island",meadow:"WEB_meadow",meadowTable:"WEB_meadow_table",house:"WEB_HM_home",tree:"WEB_HM_tree_og",water:"WEB_water"},materials:{housePaintRetint:"WEB_HM_home_paint_8",houseRearDoor:"WEB_HM_home_paint_9",houseRoofBoards:"WEB_HM_home_paint_0",houseRoofEdgeTrim:"WEB_HM_home_paint_39",houseEavesFront:"WEB_HM_home_paint_26",houseSillFlowers:"WEB_HM_home_garden_37",doorStep:"WEB_HM_home_garden_27",chimneyFlue:"WEB_HM_home_paint_17",pier:"WEB_HM_shore_paint_1",boat:"WEB_HM_shore_paint_0",rope:"WEB_HM_shore_paint_2",ground:"WEB_island_mat",roofPaint1:"WEB_HM_home_paint_1",roofPaint2:"WEB_HM_home_paint_2"},pictures:{oak:"aged-oak",timber:"oil_EaveTimber"},prefixes:{housePart:"WEB_HM_home_",houseWindow:"WEB_HM_home_window_",housePlaster:"WEB_HM_home_plaster_",houseGarden:"WEB_HM_home_garden_",houseFlashing:"WEB_HM_home_flashing_",houseChimney:"WEB_HM_home_chimney_"},substrings:{house:"home",bench:"HM_bench",clothes:"clothes",bark:"IllustratedBark",leaf:"IllustratedLeaf",oil:"_Oil",petal:"petal"},optional:{about:"roles a world file may lack, the viewer handling both: the shipped crown's leaf cards leave the core with blender/scripts/remove_old_crown.py (V288; the grown tree's atlas is then web/tree-leaf-atlas.*)",substrings:["leaf"]}};var Vi=new URLSearchParams(location.search).has("embed")&&window.parent!==window,Oh=[],Ch=e=>{Oh.push(e)},Fh=!1,Ih=()=>{Fh=!0},kt=e=>{for(let t of Oh)t(e);Vi&&!Fh&&window.parent.postMessage({isola:"v1",...e},location.origin)},$5={opening:!1};function qh(e,t,o){return new Promise(n=>{let a=null,r=!1,s=()=>{clearTimeout(i),removeEventListener("message",h),n(a)},i=setTimeout(()=>{r||s()},2500);function h(d){d.origin!==location.origin||!d.data||(d.data.isola==="ack"?(r=!0,$5.opening=!!d.data.opening):d.data.isola==="go"&&(d.data.world instanceof Blob&&(a=d.data.world),s()))}addEventListener("message",h),kt({type:"hello",glb:e,build:t,bytes:o})})}var ec="isola-back",j5=10*6e4,Gh=()=>{try{return globalThis.sessionStorage}catch{return null}},J0=e=>Math.round(e*1e4)/1e4,$i=(e,t)=>Array.isArray(e)&&e.length===t&&e.every(Number.isFinite);function Uh(e,t=Gh(),o=Date.now()){if(!$i(e?.eye,3)||!$i([e.yaw,e.pitch],2))return!1;try{return t.setItem(ec,JSON.stringify({...e,eye:e.eye.map(J0),yaw:J0(e.yaw),pitch:J0(e.pitch),t:o})),!0}catch{return!1}}function Vh(e=Gh(),t=Date.now()){let o=null;try{o=JSON.parse(e.getItem(ec)),e.removeItem(ec)}catch{return null}return o&&$i(o.eye,3)&&$i([o.yaw,o.pitch],2)&&t-o.t>=0&&t-o.t<j5?{eye:o.eye,yaw:o.yaw,pitch:o.pitch,hour:Number.isFinite(o.hour)?o.hour:0,inside:!!o.inside,bench:!!o.bench}:null}function $h({camera:e,fly:t,free:o}){let n=null;return{step(){if(!o())return;let a=e.position;n||={eye:[0,0,0]},n.eye[0]=a.x,n.eye[1]=a.y,n.eye[2]=a.z,n.yaw=t.yaw,n.pitch=t.pitch,n.inside=!!globalThis.HOUSE_WALK?.within},get last(){return n}}}async function jh(e,{lookat:t,house:o,hours:n,stall:a=60,second:r=1e3}){let s=!1,i,h,d=async()=>{if(e.inside&&(await o.load(),s||o.state!=="ready"))return!1;let[f,p,u]=e.eye,l=Math.cos(e.pitch);if(t(f,p,u,f-Math.sin(e.yaw)*l,p+Math.sin(e.pitch),u-Math.cos(e.yaw)*l),e.hour){let b=await n();if(s)return!0;b?.set(e.hour)}return!0},v=new Promise(f=>{i=ii(a,()=>f(!1),r);let p=-1;h=setInterval(()=>{o.progress!==p&&(p=o.progress,i.heard())},r/4)});try{return await Promise.race([d(),v])}catch(f){return console.warn("not back where one was",f),!1}finally{s=!0,clearInterval(h),i.end()}}function Kh(e){let t=e.geometry,{position:o,uv:n}=t.attributes;if(n?.count!==288||o.count!==n.count)return null;let a=Array.from({length:32},()=>new K),r=new Uint8Array(32),s=new K,i=new ye(new Float32Array(n.count*3),3);for(let l=0;l<n.count;l++){let b=Math.round(31*n.getX(l));if(b<0||b>31)return null;n.getY(l)<.99&&(a[b].add(s.fromBufferAttribute(o,l).applyMatrix4(e.matrixWorld)),r[b]++)}if(r.some(l=>l!==8))return null;let h=new K(.006,0,.06),d=new Float32Array(32),v=new K,f=0,p=0,u=0;for(let l=0;l<a.length;l++){let b=Math.max(0,(l-2)/29),y=4*b*(1-b);a[l].multiplyScalar(1/r[l]).addScaledVector(h,yo.smoothstep(b,.9,1)),l&&(s.subVectors(a[l],a[l-1]),d[l]=d[l-1]+s.length(),s.normalize(),v.addScaledVector(s,b-p),f+=s.y*(y-u)),p=b,u=y}if(Math.abs(f)<.01)return null;for(let l=0;l<n.count;l++){let b=Math.round(31*n.getX(l));i.setXYZ(l,Math.max(0,(b-2)/29),d[b],n.getY(l))}return t.setAttribute("cord",i),{eye:a[2],sag:v.divideScalar(f),tie:h}}var Xh=`
  vLay=cord;
  float t=cord.x;
  vec3 shift=cross(spin,uEye-uBoatC)+vec3(0.,uBoatHeave,0.);
  if(t==0.) rB+=cross(spin,rB)+vec3(0.,uBoatHeave,0.);
  else {
    rB+=shift*(1.-t)+uTie*smoothstep(.9,1.,t);
    rB.y+=4.*t*(1.-t)*dot(uSag,shift);
  }
`,Yh=`
  {
    float lay=vLay.y*30.-3.*vLay.z, k=fwidth(lay), st=abs(fract(lay)-.5)*2., w=max(.03,1.2*k), far_=smoothstep(.22,.60,k);
    float wrap=1.-smoothstep(.018,.048,min(vLay.x,1.-vLay.x)), fine=1.-smoothstep(.09,.4,fwidth(vLay.y)*88.);
    float yarn=.5+.25*sin(vLay.y*611.+vLay.z*37.)+.25*sin(vLay.y*283.-vLay.z*61.);
    vec3 cord_=mix(vec3(.215,.132,.064),vec3(.370,.250,.135),.8*smoothstep(.52-w,.52+w,st+.10*(yarn-.5)))*(.90+.20*mix(.5,yarn,fine));
    cord_=mix(cord_,vec3(.052,.031,.022),.9*(1.-smoothstep(.10,.10+w,st)));
    outgoingLight=mix(cord_,vec3(.225,.143,.074),far_);
    outgoingLight*=1.-wrap*(.32+.27*fine*sin(6.2831853*88.*vLay.y));
  }
`;var Zh="textureGrad(uWoodTile,at,clamp(dFdx(g),-px,px)*s,clamp(dFdy(g),-px,px)*s)";if(!Bt.includes(Zh))throw new Error("shore-wood: the read in wood-brush.js has changed");var Qh=Bt.replace(Zh,()=>"textureLod(uWoodTile,at,log2(max(1.,px*.76*float(textureSize(uWoodTile,0).x))))");var{sin:Ea,cos:ji,PI:ss,abs:So,min:gt,max:at,hypot:is,floor:tc,sign:K5}=Math,Ve=(e,t,o)=>new K(e,t,o),Jh={c:[-7.45679827,-22.89040391],axis:[.3278029,-.94474613]},X5=1,Y5=2,ep=3,Z5=4,tp=5,Q5=6,op=7,np=8,ap=9,rp=10,J5=11,eg=12,tg=[[[.026,-.117],[.125,-.1072],[.226,-.106],[.32,-.1045],[.402,-.074],[.464,-.012],[.4985,.1]],[[.026,-.117],[.123,-.1065],[.221,-.105],[.313,-.1015],[.3925,-.071],[.4535,-.011],[.4862,.1016]],[[.026,-.113],[.1175,-.102],[.21,-.099],[.2965,-.0905],[.3695,-.0555],[.424,.0035],[.458,.1075]],[[.025,-.1025],[.1075,-.09],[.192,-.0855],[.269,-.07],[.332,-.031],[.378,.0255],[.412,.118]],[[.025,-.087],[.0955,-.0715],[.1675,-.0595],[.231,-.034],[.2785,.0105],[.311,.067],[.346,.136]],[[.028,-.06],[.0775,-.0365],[.127,-.01],[.163,.027],[.19,.0675],[.214,.11],[.25,.1635]]],og={1:[[.985,-.054],[1.046,-.024],[1.098,.016],[1.143,.064],[1.18,.118],[1.211,.18],[1.238,.262]],"-1":[[-1,-.054],[-1.062,-.026],[-1.114,.008],[-1.16,.05],[-1.202,.098],[-1.236,.15],[-1.274,.215]]},vr=e=>e<=0?0:e>=12?13:e+.5,ng=[-1,...Array.from({length:11},(e,t)=>(t-5)*.19),1],sp=(e,t,o,n,a)=>t+.5*a*(o-e+a*(2*e-5*t+4*o-n+a*(3*(t-o)+n-e))),cs=(e,t)=>{if(e<0){let n=cs(0,t),a=cs(1,t);return n.map((r,s)=>2*r-a[s])}if(e>12){let n=cs(12,t),a=cs(11,t);return n.map((r,s)=>2*r-a[s])}if(e===0||e===12){let n=og[e?1:-1][t];return[n[0],.0175,n[1]]}let o=tg[So(e-6)][t];return[ng[e],o[0],o[1]]},ag=Array.from({length:7},(e,t)=>Array.from({length:15},(o,n)=>cs(n-1,t))),Oo=(e,t)=>{let o=gt(12.99999,at(0,t*13)),n=gt(11,at(0,o<1.5?0:tc(o-.5))),a=vr(n),r=vr(n+1),s=r-a,i=(o-a)/s,h=ag[e],d=(v,f)=>{let p=v?vr(v)-vr(v-1):1.5,u=v<12?vr(v+1)-vr(v):1.5,l=(h[v+1][f]-h[v][f])/p,b=(h[v+2][f]-h[v+1][f])/u;return(l*u+b*p)/(p+u)};return[0,1,2].map(v=>{let f=h[n+1][v],p=h[n+2][v],u=d(n,v)*s,l=d(n+1,v)*s,b=i*i,y=b*i;return(2*y-3*b+1)*f+(y-2*b+i)*u+(3*b-2*y)*p+(y-b)*l})},rg=(e,t)=>e<0?Oo(0,t).map((o,n)=>2*o-Oo(1,t)[n]):e>6?Oo(6,t).map((o,n)=>2*o-Oo(5,t)[n]):Oo(e,t),Bn=(e,t)=>{let o=gt(5,tc(t)),n=t-o,a=[-1,0,1,2].map(r=>rg(o+r,e));return[0,1,2].map(r=>sp(a[0][r],a[1][r],a[2][r],a[3][r],n))},fs=(e,t)=>{let n=Bn(at(0,e-.004),t),a=Bn(gt(1,e+.004),t),r=Bn(e,at(0,t-.05)),s=Bn(e,gt(6,t+.05)),i=Ve(a[0]-n[0],a[2]-n[2],a[1]-n[1]);return Ve(s[0]-r[0],s[2]-r[2],s[1]-r[1]).cross(i).normalize().multiplyScalar(-1)},Ki=e=>{let t=0,o=1;for(let n=0;n<24;n++){let a=(t+o)/2;Oo(4,a)[0]<e?t=a:o=a}return(t+o)/2},rn=.027,Ma=(e,t,o=rn)=>{let n=Bn(e,t),a=fs(e,t);return Ve(n[0]-a.x*o,n[2]-a.y*o,at(.004,n[1]-a.z*o))},ls=e=>{let t=0,o=1;for(let n=0;n<24;n++){let a=(t+o)/2;Oo(6,a)[0]<e?t=a:o=a}return Oo(6,(t+o)/2)},sg=-.0605,wt={x:.48,w:.05,y:.058,t:.0175},ip=[[-.84,.055,.87,.15],[-.8,-.118,.89,-.07]],lp=wt.y+wt.t+.018;function cp(e=!1){let{put:t,index:o,mesh:n}=Xa(Ve(1,1,1),e,900),[a,r]=Jh.c,[s,i]=Jh.axis,h=(x,S)=>S?Ve(x.x*s-x.z*i,x.y,x.x*i+x.z*s):Ve(a+x.x*s-x.z*i,.02+x.y,r+x.x*i+x.z*s),d=(x,S,w,m,g)=>g?o.push(x,w,S,x,m,w):o.push(x,S,w,x,w,m),v=(x,S)=>x*20+S,f=(x,S,w=0)=>{let m=at(0,gt(1,(ls(at(-1.2,gt(1.2,x)))[2]-S)/.2)),g=S<wt.y-.01?.3*at(0,1-at(0,So(So(x)-wt.x)-wt.w)/.07):0,M=.26*at(0,gt(1,(So(x)-.8)/.25));return at(.25,1-.38*m-g-M*(.4+.6*m))},p=e?26:46,u=.0062;for(let x of[1,-1])for(let S=0;S<6;S++)for(let w of[0,1]){let m=e?[0,.5,1]:[0,.33,.67,1],g=[],M=w?[...m.map(_=>[_,-rn-u*.8*(1-_),0]),[1,-rn-u*.8,1]]:[[0,-.001,1],[0,u-.0014,1],...m.map(_=>[_+(_?0:.02),u*(1-_),0])];for(let[_,k,z]of M){let c=[];for(let L=0;L<=p;L++){let T=L/p,A=T,R=gt(6,S+_),D=Bn(A,R),N=fs(A,R),O=gt(1,gt(A,1-A)*14),P=w?k:k*O,W=Ve(D[0]+N.x*P,D[2]+N.y*P,at(w?.003:0,D[1]+N.z*P)),C=Ve(0,1,0).addScaledVector(N,-N.y).normalize(),U=w?z?C.clone():N.clone().multiplyScalar(-1):z?C.clone().multiplyScalar(-1).addScaledVector(N,.35):N.clone();U.normalize(),W.z*=x,U.z*=x;let $=D[0],V=(_-.5)*2,H=is(...Oo(S+1,A).map((B,I)=>B-Oo(S,A)[I]))/2;c.push(t(h(W),h(U,1),[$,V*H,z?1:0,v(w?Y5:X5,S+(x<0?6:0))],[H,1,1.2,w?f($,D[2])*(z?.62:1):z?.5:1]))}g.push(c)}for(let _=0;_+1<g.length;_++){if(!w&&_===1)continue;let k=w&&_===g.length-2?x>0:x>0!=!!w;for(let z=0;z<p;z++)d(g[_][z],g[_+1][z],g[_+1][z+1],g[_][z+1],k)}}function l(x,S,w,m,g,{r:M=.004,caps:_=[1,1],shade:k=()=>1,h:z=null}={}){let c=e?1:2,L=4*(c+1),T=[],A=[];for(let W=0;W<=S;W++)A.push(w(W/S));let R=0,D=A.map(([W,C],U)=>{let $=A[at(0,U-1)][0],V=A[gt(S,U+1)][0],H=V.clone().sub($).normalize(),B=C.clone().addScaledVector(H,-C.dot(H)).normalize();return[W,H,B,H.clone().cross(B)]}),N=A.reduce((W,C,U)=>W+(U?C[0].distanceTo(A[U-1][0]):0),0),O=(W,C)=>{let[U,$,V,H]=D[W],[B,I]=z?z(W/S):[m,g],Y=[],ae=gt(M,B*.8,I*.8),ee=C?ae*.45:0;for(let te=0;te<4;te++)for(let j=0;j<=c;j++){let J=(te+j/c)*ss/2,ie=[1,-1,-1,1][te],Z=[1,1,-1,-1][te],ne=ji(J),oe=Ea(J),Q=ie*(B-ae-ee)+ne*ae,le=Z*(I-ae-ee)+oe*ae,he=U.clone().addScaledVector(V,Q).addScaledVector(H,le),pe=V.clone().multiplyScalar(ne).addScaledVector(H,oe).addScaledVector($,C*.8).normalize();Y.push(t(h(he),h(pe,1),[R-N/2,Q,le,x],[B,I,N/2,k(he,pe)]))}return Y},P=gt(.0035,N/S*.3);for(let W=0;W<=S;W++)if(W&&(R+=A[W][0].distanceTo(A[W-1][0])),W===0&&_[0])T.push(O(0,-1)),D[0][0]=D[0][0].clone().addScaledVector(D[0][1],P),T.push(O(0,0));else if(W===S&&_[1]){let C=D[S][0].clone();D[S][0]=C.clone().addScaledVector(D[S][1],-P),T.push(O(S,0)),D[S][0]=C,T.push(O(S,1))}else T.push(O(W,0));for(let W=0;W+1<T.length;W++)for(let C=0;C<L;C++)d(T[W][C],T[W][(C+1)%L],T[W+1][(C+1)%L],T[W+1][C]);for(let W of[0,1])if(_[W]){let C=T[W?T.length-1:0],[U,$]=D[W?S:0],V=$.clone().multiplyScalar(W?1:-1),H=t(h(U),h(V,1),[(W?1:-1)*N/2,0,0,x],[m,g,N/2,k(U,V)]);for(let B=0;B<L;B++)W?o.push(H,C[B],C[(B+1)%L]):o.push(H,C[(B+1)%L],C[B])}}let b=Ve(0,0,1),y=Ve(0,1,0);{let x=[[-1.293,.292],[-1.288,.24],[-1.27,.18],[-1.236,.092],[-1.18,.008],[-1.1,-.048],[-1,-.084],[-.86,-.112],[-.66,-.138],[-.44,-.158],[-.22,-.172],[0,-.178],[.22,-.172],[.44,-.158],[.66,-.138],[.84,-.114],[.96,-.092],[1.052,-.052],[1.128,.012],[1.194,.102],[1.24,.19],[1.272,.27],[1.29,.335],[1.3,.392]],S=x.length-1,w=M=>{let _=gt(S-1e-6,M*S),k=tc(_),z=_-k,c=T=>x[at(0,gt(S,T))];return[0,1].map(T=>sp(c(k-1)[T],c(k)[T],c(k+1)[T],c(k+2)[T],z))},m=M=>.026+.012*at(0,gt(1,(So(M)-.8)/.3)),g=M=>{let _=w(at(0,M-.01)),k=w(gt(1,M+.01)),z=is(k[0]-_[0],k[1]-_[1]);return[-(k[1]-_[1])/z,(k[0]-_[0])/z]};l(v(op,0),e?40:70,M=>{let _=w(M),k=g(M),z=m(_[0]);return[Ve(_[0]+k[0]*z,_[1]+k[1]*z,0),b]},.0175,.03,{r:.006,h:M=>[.0175+.002*at(0,So(M-.5)*2-.93)/.07,m(w(M)[0])]});for(let M of[1,-1])l(v(op,M>0?1:2),9,_=>{let k=M>0?1:0,z=_*5.9+.05,c=Bn(k,z);return[Ve(c[0]-M*(.04-.006*_),c[2]+.012*(1-_),0),b]},.023,.016,{r:.004,shade:_=>f(_.x,_.y)})}[-.855,-.665,-.475,-.285,-.095,.095,.285,.475,.665,.855].forEach((x,S)=>{let w=Ki(x);l(v(ep,S),e?18:30,m=>{let g=m*2-1,M=So(g)*5.88,_=Ma(w,M,rn+.0085);if(M<.9){let k=Ma(w,.9,rn+.0085);_.y=at(_.y,k.y)}return _.z*=K5(g)||1,So(g)<.02&&(_.z=0),[_,Ve(1,0,0)]},.0115,.0062,{r:.003,caps:[0,0],shade:m=>f(m.x,m.y)})}),[[0,.83],[.106,.7],[-.106,.69],[.212,.47],[-.212,.48]].forEach(([x,S],w)=>{let m=g=>-.0585+.078*g*g+.002*Ea(w*2.1);l(v(Z5,w),e?6:12,g=>{let M=(g*2-1)*S;return[Ve(M+.008*Ea(w*3),m(M),x*(1-.1*(M/S)**2)),b]},.048,.0065,{r:.0035,shade:(g,M)=>f(g.x,g.y+.03)*(M.y<-.3?.5:1)*(1-.22*at(0,(So(g.z)-.2)/.06))})});{let x=sg,S=e?8:9,w=e?3:4,m=[],g=k=>{let z=Ki(k);if(Ma(z,0,rn).y>=x)return 0;let c=0,L=3;for(let T=0;T<22;T++){let A=(c+L)/2;Ma(z,A,rn).y<x?c=A:L=A}return at(0,Ma(z,c,rn).z-.002)},M=0,_=0;for(let k=0;k<1.2&&g(k)>.004;k+=.01)_=k;for(let k=0;k>-1.2&&g(k)>.004;k-=.01)M=k;for(let k=0;k<=S;k++){let z=M+(_-M)*k/S,c=g(z),L=[];for(let T=0;T<=w;T++){let A=(T/w*2-1)*c;L.push(t(h(Ve(z,x,A)),h(Ve(0,1,0),1),[z,A,0,v(eg,0)],[1,1,1,1]))}m.push(L)}for(let k=0;k<S;k++)for(let z=0;z<w;z++)d(m[k][z],m[k][z+1],m[k+1][z+1],m[k+1][z],!1)}for(let x of[1,-1])l(v(ep,x>0?10:11),e?10:18,S=>{let w=(S*2-1)*.74,m=Ki(w),g=3,M=6;for(let k=0;k<18;k++){let z=(g+M)/2;Bn(m,z)[2]<.029?g=z:M=z}let _=Ma(m,g,rn+.021);return _.y=.029,_.z*=x,[_,y]},.0125,.0065,{r:.003,shade:S=>f(S.x,S.y)});for(let x of[1,-1]){let S=Ki(x*wt.x),w=4,m=6;for(let M=0;M<18;M++){let _=(w+m)/2;Bn(S,_)[2]<wt.y?w=_:m=_}let g=Ma(S,w,rn+.004).z;l(v(np,x>0?1:0),12,M=>[Ve(x*wt.x,wt.y+.003*ji((M-.5)*ss),(M*2-1)*g),Ve(1,0,0)],wt.w,wt.t,{r:.006,shade:(M,_)=>(_.y<-.3?.42:1)*(1-.34*at(0,(So(M.z)-.28)/.13))});for(let M of[1,-1]){let _=ls(x*wt.x);l(v(np,2+(x>0?2:0)+(M>0?1:0)),6,k=>{let z=k*ss/2,c=_[2]-wt.y-.012;return[Ve(x*wt.x,wt.y+wt.t+.004+c*(1-ji(z))*.92,M*(g-.004-.07*(1-Ea(z))+.01*k)),Ve(1,0,0)]},.0095,.009,{r:.003,h:k=>[.0095,.007+.009*Ea(k*ss)],shade:()=>.86})}}for(let x of[1,-1]){let S=(w,m,g)=>{let M=w,_=Oo(6,M),k=fs(M,5.9),z=is(k.x,k.z)||1,c=Ve(k.x/z,0,k.z/z);return Ve(_[0]+c.x*m,_[2]+g,at(.012,_[1]+c.z*m)*x)};l(v(tp,x>0?0:1),e?30:54,w=>{let m=fs(w,5.9),g=is(m.x,m.z)||1;return[S(w,-.0145,.0275),Ve(m.x/g,.12,x*m.z/g)]},.0295,.0265,{r:.007,shade:(w,m)=>{let g=m.z*x<-.3;return m.y<-.4?.5:g?.74:1}}),l(v(Q5,x>0?0:1),e?30:54,w=>{let m=fs(w,5.8),g=is(m.x,m.z)||1;return[S(w,.0065,-.0165),Ve(0,1,0).addScaledVector(Ve(m.x/g,0,x*m.z/g),-.12)]},.0125,.0085,{r:.006,shade:(w,m)=>m.y<-.4?.72:1})}for(let[x,S,w]of[[1,.945,1.225],[-1,.93,1.262]]){let m=e?5:9,g=e?4:8,M=z=>at(.003,ls(x*z)[1]-.03),_=(z,c)=>ls(x*z)[2]+.03+.008*(1-c*c),k=[];for(let z=0;z<=m;z++){let c=S+(w-S)*z/m,L=[];for(let T=0;T<=g;T++){let A=T/g*2-1,R=z===0?.035*(1-A*A):.035*(1-A*A)*(1-z/m)**2;L.push(t(h(Ve(x*(c+R),_(c,A),A*M(c))),h(Ve(0,1,.06*A).normalize(),1),[x*(c+R),A*M(c),0,v(ap,x>0?0:1)],[M(c),1,1.3,1-.3*at(0,So(A)-.72)/.28]))}k.push(L)}for(let z=0;z<m;z++)for(let c=0;c<g;c++)d(k[z][c],k[z][c+1],k[z+1][c+1],k[z+1][c],x<0);l(v(ap,x>0?2:3),e?6:12,z=>{let c=z*2-1;return[Ve(x*(S+.035*(1-c*c)),_(S,c)-.01,c*(M(S)+.006)),y]},.0125,.007,{r:.004,shade:(z,c)=>c.y<-.3?.5:.95})}for(let x of[1,-1]){let w=ls(.15),m=w[2]+.054,g=x*(w[1]-.016);l(v(tp,x>0?2:3),4,_=>[Ve(.15+(_-.5)*.17,m+.0045,g),b],.023,.0085,{r:.005});let M=_=>{let k=(_-.5)*1.36*ss;return Ve(.15+.024*Ea(k)*(1+.1*So(_-.5)*2),m+.052-.03*ji(k),g)};l(v(rp,0),e?9:16,_=>[M(_),b],.0052,.0046,{r:.0044}),l(v(rp,1),2,_=>[Ve(.15,m+.008+.016*_,g),b],.0064,.0064,{r:.006})}return ip.forEach(([x,S,w,m],g)=>l(v(J5,g),e?9:22,M=>[Ve(x+(w-x)*M,lp+.002*Ea(M*3.1),S+(m-S)*M),b],.015,.015,{r:.0145,shade:(M,_)=>_.y<-.5?.55:1,h:M=>{let _=at(0,gt(1,(M-.7)/.13)),k=_*_*(3-2*_),z=at(0,(M-.965)/.035);return[(.0125+.0025*gt(1,M/.08))*(1-k)+.05*k*(1-.22*z*z),.015*(1-k)+.0052*k]}})),n()}var Nn=e=>{let t=String(+e.toFixed(5));return e<0?"("+(/\./.test(t)?t:t+".")+")":/\./.test(t)?t:t+"."},ig=[.17,-.92],fp=Qh+`
uniform float uBoatLow, uBoatNone;
float halfBreadth(float x){ float q=max(0.,1.-x*x/1.5876); return .4985*pow(q,.8); }

float shadeInBoat(vec3 at,float kind){
  vec2 lean=vec2(${ig.map(Nn)}), wave=.0050*(vec2(bnNoise(at.xz*17.),bnNoise(at.zx*15.+7.))-.5)+.0024*(vec2(bnNoise(at.xz*61.+3.),bnNoise(at.zx*57.+11.))-.5), p=at.xz+wave; float in_=-1.;
  float top=.150+.070*at.x*at.x, up=top-at.y; if(up>.012&&kind!=1.&&kind!=5.&&kind!=9.){ vec2 q=p-lean*up; in_=max(in_,q.y-(halfBreadth(q.x)-.046)); }
  up=${Nn(wt.y+wt.t)}-at.y; if(up>.030&&kind!=1.){ vec2 q=p-lean*up; in_=max(in_,min(${Nn(wt.w)}-abs(abs(q.x)-${Nn(wt.x)}),halfBreadth(q.x)-abs(q.y))); }
  up=.150+.110*at.x*at.x-at.y; if(up>.030&&kind!=1.&&kind!=5.&&kind!=9.){ vec2 q=p-lean*up; float w=q.y/max(.05,halfBreadth(q.x)); in_=max(in_,abs(q.x)-.935-.035*(1.-w*w)); }
  up=${Nn(lp)}-at.y; if(up>.006&&kind!=11.&&kind!=1.){ vec2 q=p-lean*up;
    ${ip.map(([e,t,o,n])=>`{ float f=(q.x-(${Nn(e)}))/${Nn(o-e)}; if(f>.0&&f<1.) in_=max(in_,mix(.0135,.049,smoothstep(.70,.83,f))-abs(q.y-(${Nn(t)})-(${Nn(n-t)})*f)); }`).join(`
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

  if(kind==12.){ float sky=smoothstep(.60,.70,bnNoise(vec2(o.x*3.1,o.y*14.+o.x*1.3))+.14*(slow-.5)); vec3 w=mix(vec3(.068,.054,.036),vec3(.210,.214,.215),.30*sky);
    float in_=shadeInBoat(vec3(hull.x,hull.w,hull.y),kind),lit=1.-smoothstep(-soft,soft,in_),day=(1.-uBoatNone)*(1.-.7*uBoatLow)*(1.-.70*smoothstep(.008,.034,px));
    return w*mix(vec3(1.),mix(vec3(.66,.64,.70),vec3(1.04,1.02,1.),lit),day); }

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


  if(kind==1.){ float under_=(.071+.070*hull.x*hull.x)-hull.w,zone=step(0.,under_)*(1.-smoothstep(.006,.040,under_+.008*(rag-.5)))*(.40+.60*exp(-pow((abs(o.x)-.15)/.22,2.))+.25*smoothstep(.7,1.,abs(o.x))),ch=bnNoise(vec2(o.x*64.,hull.w*170.+code)),t_=1.-.27*zone,w_=max(.015,1.4*fwidth(ch));
    float chip=smoothstep(t_-w_,t_+w_,ch)*fine*step(.001,zone),rim_=smoothstep(t_-.035-w_,t_-.035+w_,ch)*(1.-chip)*fine*step(.001,zone); c=mix(c,vec3(.610,.565,.480)*(.90+.2*rag),chip); c*=1.-.18*rim_; }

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
`;var Ze={c:{value:new K(0,.02,0)},axis:{value:new Me(1,0)},level:{value:.02},heave:{value:0},roll:{value:0},pitch:{value:0},ready:!1};function up(e,t={value:.02}){Ze.level=t,e.then(o=>{Ze.c.value.set(o.center[0],.02,o.center[1]);let n=0,a=[1,0];for(let r of o.polygon)for(let s of o.polygon){let i=s[0]-r[0],h=s[1]-r[1],d=i*i+h*h;d>n&&(n=d,a=[i,h])}Ze.axis.value.set(a[0],a[1]).normalize(),Ze.ready=!0}).catch(()=>{})}var xr=e=>2*Math.PI/e;function mp(e,t=Ze.level.value){Ze.heave.value=t-.02+.02*Math.sin(e*xr(4.3))+.008*Math.sin(e*xr(3.1)+1.3),Ze.roll.value=.021*Math.sin(e*xr(4.7)+.7)+.009*Math.sin(e*xr(3.3)),Ze.pitch.value=.012*Math.sin(e*xr(3.9)+2)+.005*Math.sin(e*xr(5)+.4)}function dp(e,t,o){t.updateWorldMatrix(!0,!1);let n=o&&Kh(t),a={value:t.matrixWorld.clone().invert()},r=e.onBeforeCompile;e.onBeforeCompile=s=>{r&&r.call(e,s),Object.assign(s.uniforms,{uBoatC:Ze.c,uBoatAxis:Ze.axis,uBoatHeave:Ze.heave,uBoatRoll:Ze.roll,uBoatPitch:Ze.pitch,uBoatInv:a}),n&&Object.assign(s.uniforms,{uEye:{value:n.eye},uSag:{value:n.sag},uTie:{value:n.tie}}),o||Object.assign(s.uniforms,{uBoatSea:Ze.level,uWoodTile:mt,uBoatLow:$n,uBoatNone:Rt});let i=n?"varying vec3 vLay;":o?"":"varying vec4 vHull, vOak, vOakHalf; varying vec3 vPlank;";s.vertexShader=i+(n?"attribute vec3 cord; uniform vec3 uEye,uSag,uTie;":o?"":"attribute vec4 oak, oakHalf; uniform float uBoatSea;")+`uniform vec3 uBoatC; uniform vec2 uBoatAxis; uniform float uBoatHeave, uBoatRoll, uBoatPitch; uniform mat4 uBoatInv;
`+s.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
      {
        vec3 wpB = (modelMatrix * vec4(transformed, 1.0)).xyz;
        vec3 rB = wpB - uBoatC;
        vec2 across=vec2(-uBoatAxis.y,uBoatAxis.x);
        vec3 spin=vec3(uBoatRoll*uBoatAxis+uBoatPitch*across,0.).xzy;
        ${n?Xh:o?`
          rB+=(cross(spin,rB)+vec3(0.,uBoatHeave,0.))*(1.-smoothstep(.9,2.4,length(rB.xz)));`:`
          vHull.xy=vec2(dot(rB.xz,uBoatAxis),dot(rB.xz,across));
          vHull.w=rB.y; vOak=oak; vOakHalf=oakHalf;
          { vec3 nB=mat3(modelMatrix)*normal; vPlank=vec3(dot(nB.xz,uBoatAxis),nB.y,dot(nB.xz,across)); }
          rB+=cross(spin,rB)+vec3(0.,uBoatHeave,0.);
          vHull.z=rB.y+uBoatC.y-uBoatSea;
          transformedNormal+=cross(mat3(viewMatrix)*spin,transformedNormal);`}
        transformed = (uBoatInv * vec4(rB + uBoatC, 1.0)).xyz;
      }`),s.fragmentShader=i+(o?"":Ya+fp)+s.fragmentShader.replace("#include <opaque_fragment>",(n?Yh:o?"":"outgoingLight=boatPaint(vOak,vOakHalf,vHull,normalize(vPlank));")+`
#include <opaque_fragment>`)},e.customProgramCacheKey=()=>"boat-worn-"+(n?"mooring":o?"rope":"hull-brushed")}var{sin:Hn,cos:Xi,PI:lg,abs:us,min:cg,max:fg}=Math,Jt=(e,t,o)=>new K(e,t,o),oc=lg*2,lo={s:[-2.735,2.7],t:.446,top:.342,thick:.058},sn={t:.335,w:.083,y:[.118,.283]},Gt={t:.372,w:.078,y:[.34,.418]},ln={r:.086,top:.876,foot:-1.25},cn={r:.097,top:.868,tie:.735},nc={s:.092,t:.052,foot:-1.15},vo={s:.128,w:.04,y:[.04,.116],t:.7},pt={s:-2.894,w:.146,t:.392,board:.072,thick:.016,bear:.265,over:.022,sand:[.038,-.0099,.0484]},ug=(e,t)=>pt.sand[0]+pt.sand[1]*(e-pt.s)+pt.sand[2]*t,pp=200,Yi=150,ac=100,mg=()=>{let e=[],[t,o]=lo.s,n=29,a=t,r=Array.from({length:n},(h,d)=>.15+.062*wn(d+3)),s=Array.from({length:n-1},(h,d)=>.007+.01*wn(d+71)),i=(o-t-s.reduce((h,d)=>h+d,0))/r.reduce((h,d)=>h+d,0);return r.forEach((h,d)=>{e.push({s:a+h*i/2,w:h*i/2,k:d}),a+=h*i+(s[d]||0)}),e};function vp(e=!1){let{piece:t,bolt:o,put:n,index:a,mesh:r}=Xa(Jt(1,1,1),e,pp),[s,i]=nt.centre,[h,d]=nt.axis,v=Jt(h,0,d),f=Jt(-d,0,h),p=Jt(0,1,0),u=(m,g,M)=>Jt(s+h*m-d*g,M,i+d*m+h*g),l=1;for(let m of[-1,1])t(l++,u(lo.s[0]+.035,m*sn.t,(sn.y[0]+sn.y[1])/2),u(lo.s[1]-.04,m*sn.t,(sn.y[0]+sn.y[1])/2),p,(sn.y[1]-sn.y[0])/2,sn.w,{rows:14,r:.012,dark:(g,M)=>g>.02?.62:M*m>0?.8:.92});l=10;for(let{s:m,w:g,k:M}of mg()){let _=c=>wn(M*7+c)-.5,k=lo.top-lo.thick/2+.004*_(1),z=lo.t;t(l++,u(m+.006*_(2),-z+.02*_(3),k+.003*_(4)),u(m-.006*_(2),z+.02*_(5),k-.003*_(4)),v,g,lo.thick/2,{rows:6,r:.009,dark:(c,L,T,A)=>us(T)>z-.014?.5:(us(A)>.5?.5:1)*(L>0?.55:1)})}l=50;for(let m of[-1,1]){let g=m<0?.42:-.36,M=(Gt.y[0]+Gt.y[1])/2;for(let[_,k]of[[lo.s[0]-.012,g-.004],[g+.004,lo.s[1]+.012]]){let z=wn(l*3)-.5;t(l++,u(_,m*Gt.t+.006*z,M),u(k,m*Gt.t-.006*z,M+.003*z),f,Gt.w,(Gt.y[1]-Gt.y[0])/2,{rows:16,r:.013,dark:(L,T)=>T>.01?.66:1});let c=Math.round((k-_)/.85);for(let L=0;L<c;L++)o(u(_+(k-_)*(L+.5)/c+.05*(wn(l*5+L)-.5),m*Gt.t,Gt.y[1]-6e-4),p,l*9+L-450)}}l=60;for(let m of[-1,1])for(let g of[-1,1])t(l++,u(m*nt.end[0],g*nt.end[1],nc.foot),u(m*nt.end[0],g*nt.end[1],sn.y[0]+.004),v,nc.s,nc.t,{rows:6,r:.012,dark:(M,_,k)=>k>.52?.62:1});for(let m of[-1,1])t(l++,u(m*vo.s,-vo.t-.012*m,(vo.y[0]+vo.y[1])/2),u(m*vo.s,vo.t-.01*m,(vo.y[0]+vo.y[1])/2),v,vo.w,(vo.y[1]-vo.y[0])/2,{rows:9,r:.01,rake:.55,dark:(g,M,_)=>us(_)<.44?.52:1});let b=60;for(let m of[-1,1])for(let g of[-1,1])o(u(m*(vo.s+vo.w-4e-4),g*nt.middle,.078),v.clone().multiplyScalar(m),b++);l=66,t(l++,u(lo.s[0]+.023,-.417,.112),u(lo.s[0]+.023,.417,.112),p,.171,.02,{rows:4,r:.006,dark:m=>m>.15?.5:m<-.02?.7:.88});let y=(m,g)=>ug(m,g)+pt.over;for(let m of[-1,1]){let g=pt.s+m*(pt.w-pt.board)-.002*m,M=wn(m+41)-.5,_=k=>y(g,k)+pt.thick;t(l++,u(g,-pt.t+.006*M,_(-pt.t)+.002*M),u(g-.004*m,pt.t-.01*M,_(pt.t)-.002*M),v,pt.board-.006,pt.thick,{rows:4,r:.007,wear:1.1,dark:(k,z,c)=>us(c)>pt.t-.012?.62:z<-.006?.58:1})}for(let m of[-1,1]){let g=m*pt.bear,M=-.07,_=y(pt.s,g),k=(_-M)/2;t(l++,u(pt.s-pt.w+.02,g,(M+_)/2),u(pt.s+pt.w-.02,g+.004*m,(M+_)/2),f,.052,k,{rows:4,r:.008,dark:(z,c)=>c>k-.006?.5:.42+.18*(c+k)/(2*k)})}l=ac;let E=[[.01,-.006],[-.008,.01]];[-1,1].forEach((m,g)=>t(l++,u(0,m*nt.middle,ln.foot),u(E[g][0],m*nt.middle+E[g][1],ln.top-.02*g),v,ln.r,ln.r,{round:!0,taper:.045,rows:14,r:.014,dark:(M,_,k)=>{let z=(ln.foot+ln.top)/2+k;return z<.42&&z>.1&&_*m<0?.74:1}}));let[x,S]=nt.mooring;t(l++,u(x,S,ln.foot),u(x-.004,S+.006,cn.top),v,cn.r,cn.r,{round:!0,taper:.03,rows:14,r:.016,dark:(m,g,M)=>{let _=(ln.foot+cn.top)/2+M;return us(_-cn.tie+.03)<.075?.66:1}});let w=Fi.value?.[e?"hitch_light":"hitch"];if(w){let{pos:m,made:g,index:M,seams:_}=w,k=m.length/3,z=new Float32Array(k*3),c=Jt(0,0,0),L=Jt(0,0,0),T=Jt(0,0,0),A=Jt(0,0,0);for(let D=0;D<M.length;D+=3){let[N,O,P]=[M[D],M[D+1],M[D+2]];c.fromArray(m,N*3),L.fromArray(m,O*3).sub(c),T.fromArray(m,P*3).sub(c),A.crossVectors(L,T);for(let W of[N,O,P])for(let C=0;C<3;C++)z[W*3+C]+=A.getComponent(C)}for(let D=0;D<_.length;D+=2)for(let N=0;N<3;N++){let O=z[_[D]*3+N]+z[_[D+1]*3+N];z[_[D]*3+N]=z[_[D+1]*3+N]=O}let R=[];for(let D=0;D<k;D++){let[N,O,P]=[m[D*3],m[D*3+1],m[D*3+2]],[W,C,U]=[z[D*3],z[D*3+1],z[D*3+2]];R.push(n(u(x+N,S+P,O),Jt(h*W-d*U,C,d*W+h*U),[g[D*3],g[D*3+1],0,Yi],[.0135,.0135,1,g[D*3+2]]))}for(let D=0;D<M.length;D++)a.push(R[M[D]]);return r()}{let g=e?40:76,M=e?5:8,_=cn.r*.985+.0135*.82,k=2.62,z=Math.atan2(.48-S,2.645-x),c=[],L=0,T=null,A=null;for(let N=0;N<=g;N++){let O=N/g,P=z-O*k*oc,W=Jt(x+Xi(P)*(_+.004*Hn(O*40)),S+Hn(P)*(_+.004*Hn(O*40)),cn.tie-.003-O*k*.0135*1.92+.004*Hn(P*2+1));c.push(W)}{let N=c[g],O=z-k*oc,P=Jt(Xi(O),Hn(O),0),W=Jt(Hn(O),-Xi(O),0);for(let C=1;C<=10;C++){let U=C/10;c.push(N.clone().addScaledVector(P,.016*Hn(U*2.4)).addScaledVector(W,.04*Hn(U*1.6)).add(Jt(0,0,-.19*U*(.45+.55*U))))}}let R=[];c.forEach((N,O)=>{let P=u(N.x,N.y,N.z),W=c[cg(O+1,c.length-1)],C=c[fg(O-1,0)],U=u(W.x,W.y,W.z).sub(u(C.x,C.y,C.z)).normalize(),$=Jt(0,0,0);A=(A||p.clone()).addScaledVector(U,-(A||p).dot(U)).normalize(),$.crossVectors(U,A),T&&(L+=P.distanceTo(T)),T=P;let V=O===c.length-1,H=O>c.length-3?1.22:1;for(let B=0;B<M;B++){let I=B/M*oc,Y=A.clone().multiplyScalar(Xi(I)).addScaledVector($,Hn(I));R.push(n(P.clone().addScaledVector(Y,.0135*(V?.55:H)),Y,[L,I,0,Yi],[.0135,.0135,1,O<g?.86:1]))}});for(let N=0;N+1<c.length;N++)for(let O=0;O<M;O++){let P=R[N*M+O],W=R[N*M+(O+1)%M],C=R[(N+1)*M+O],U=R[(N+1)*M+(O+1)%M];a.push(P,W,C,W,U,C)}let D=(c.length-1)*M;for(let N=1;N+1<M;N++)a.push(R[D],R[D+N+1],R[D+N])}return r()}var hp=[.04,-.92],dg=`
uniform sampler2D uWoodTile; uniform float uPierLow, uPierNone, uPierHour;

float shadeOnBoards(vec2 q,float y){
  const vec2 lean=vec2(${hp[0]},${hp[1].toFixed(3)}); q+=.007*(vec2(bnNoise(q*13.),bnNoise(q.yx*11.+5.))-.5)+.003*(vec2(bnNoise(q*47.),bnNoise(q.yx*43.+5.))-.5);
  float up=${Gt.y[1].toFixed(3)}-y,in_=-1.; if(up>.010) in_=min(q.y-(${(Gt.t-Gt.w).toFixed(4)}+lean.y*up),${(Gt.t-Gt.w).toFixed(4)}-q.y);

  vec2 a=q-vec2(0.,${nt.middle}); float t=clamp(dot(a,lean)/dot(lean,lean),0.,max(0.,${(ln.top-.02).toFixed(3)}-y)); if(q.y<${nt.middle}) in_=max(in_,${ln.r}-length(a-lean*t));
  a=q-vec2(${nt.mooring}); t=clamp(dot(a,lean)/dot(lean,lean),0.,max(0.,${cn.top.toFixed(3)}-y)); if(q.y<${nt.mooring[1]}) in_=max(in_,${cn.r}+.012*step(abs(t-${(cn.tie-lo.top-.03).toFixed(3)}),.05)-length(a-lean*t));
  return in_;
}
vec3 pierWood(vec4 o,vec4 h,vec3 n,vec3 at,float sea){
  float id=floor(o.w+.5),px=max(length(dFdx(o.xyz)),length(dFdy(o.xyz))),near=1.-smoothstep(.0012,.0060,px),fine=1.-smoothstep(.0025,.0090,px),soft=max(.0008,.6*px),shade=mix(.42,1.,smoothstep(.2,1.,h.w));
  if(id>${pp-.5}){
    float a=o.z,rust=smoothstep(.52,.58,bnNoise(vec2(cos(a),sin(a))*o.y*150.+id*7.)),rim=smoothstep(.0190,.0200,o.y)*(1.-smoothstep(.0205,.0225,o.y));
    vec3 c=mix(vec3(.088,.070,.054),vec3(.104,.062,.036),rust)*(1.30-.40*smoothstep(.0,.020,o.y)); c=mix(c,vec3(.300,.215,.150),.6*near*smoothstep(.80,.86,dot(normalize(n),normalize(vec3(.62,.64,.45))))*step(o.y,.0180)); return c*(1.-.66*rim);
  }
  if(id>${Yi-.5}&&id<${Yi+.5}){
    float lay=(o.x*150.+o.y*3.)/6.2832+.06*bnNoise(vec2(o.x*21.,o.y*2.)),      /* (the strands straight about it, as the line's are: a wobble of a third of a strand had painted them in zigzags, a snake's back at a stride) */k=fwidth(lay),st=abs(fract(lay)-.5)*2.,far=smoothstep(.22,.60,k),w=max(.03,1.2*k),yarn=bnNoise(vec2(lay*9.+o.y*4.,o.y*7.-o.x*60.));
    float cleft=1.-smoothstep(.10,.10+w,st), back=smoothstep(.52-w,.52+w,st+.13*(yarn-.5)); vec3 c=vec3(.215,.132,.064)*(.84+.32*yarn); c=mix(c,vec3(.370,.250,.135)*(.88+.26*yarn),back*.8); c=mix(c,vec3(.052,.031,.022),cleft*.9);

    float fib=bnNoise(vec2(lay*26.+floor(lay)*7.,o.x*24.+o.y*.6)),fuzz=smoothstep(.74,.82,bnNoise(vec2(lay*41.,o.x*61.)))*back,worn=back*smoothstep(.45,.62,bnNoise(vec2(o.x*9.,floor(lay)*3.1)));
    c*=1.+.26*near*(fib-.5)*(1.-cleft); c=mix(c,vec3(.560,.455,.320),.34*near*fuzz); c=mix(c,vec3(.470,.360,.235),.30*worn*(1.-far));
    return mix(c,vec3(.225,.143,.074),far)*shade;
  }
  bool round_=id>${ac-.5}&&id<${ac+9.5}, plank=id>9.5&&id<49.5, kerb=id>49.5&&id<59.5;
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

  if(!plank){ float torn=(round_?.030:.030)+(round_?.010:.070)*(t.r-.42)+(round_?.004:.010)*(rag-.5),fall=round_?.020:0.; c=mix(c,silver*(round_?1.08:1.30),(1.-smoothstep(torn-soft-fall,torn+soft+fall,endd))*(1.-end)*(round_?.50:.80)); }
  if(round_){ float dim=smoothstep(-soft,soft,.50+.34*(t.r-.5)+.03*(rag-.5)-at.y); c*=mix(vec3(1.),vec3(.60,.60,.56),dim); }

  if(plank){ vec2 nl=vec2(abs(o.x)-.262-.010*(own.x-.5),abs(o.y)-.56*h.x); float d=length(nl),up=step(.5,n.y),tear=(1.-smoothstep(.0030,.0034+soft,abs(nl.y+.001*(rag-.5))+.045*abs(nl.x)))*smoothstep(.0,.004,abs(nl.x)); c*=1.-up*vec3(.18,.34,.44)*tear*fine;
    c=mix(c,vec3(.074,.060,.054),up*(1.-smoothstep(.0044,.0048+px*.6,d))); c=mix(c,vec3(.330,.290,.250),up*near*(1.-smoothstep(.0010,.0016,length(nl*sign(vec2(o.x,o.y))+vec2(.0012,-.0014))))); }


  vec2 q=pierFrame(at.xz-pierCentre);

  if(plank&&n.y>.5){ float lane=abs(q.y-.04*sin(q.x*1.1+.6)+.02*(slow-.5)),walk=(1.-smoothstep(.04,.19,lane))*(.62+.38*smoothstep(-1.2,-2.6,q.x)+.30*smoothstep(1.6,2.5,q.x));
    c=mix(c,mix(c*1.10,silver*1.55,.58),min(1.,walk)*(.60+.24*smoothstep(.35,.60,slow))*(1.-end)); }
  float day=(1.-uPierNone)*(1.-.75*uPierLow)*(1.-.75*smoothstep(.008,.034,px));
  float face=dot(normalize(n),normalize(vec3(.66,.60,.42)))+(round_?.16:.06)*(slow-.5)+.05*(rag-.5)+(round_?.22*(bnNoise(vec2(o.x*6.5+id*3.,s*5.))-.5)+.10*(bnNoise(vec2(o.x*19.+id,s*17.))-.5):0.),fw=max(.012,1.5*fwidth(face)),lit=smoothstep(.16-fw,.16+fw,face); if(round_) lit=.45*lit+.55*smoothstep(.52-fw,.52+fw,face);
  if(at.y<${(lo.top+.012).toFixed(3)}&&at.y>${(lo.top-.02).toFixed(3)}||kerb){ float in_=shadeOnBoards(q,at.y); lit*=1.-smoothstep(-soft,soft,in_); }
  c*=mix(vec3(1.),mix(round_?vec3(.500,.470,.550):vec3(.455,.430,.560),vec3(1.17,1.11,.99),lit),day);

  float last=smoothstep(.19,.24,uPierHour)*(1.-smoothstep(.31,.38,uPierHour)); if(last>0.&&(kerb||round_)){ float west=dot(normalize(n),normalize(vec3(-.90,.12,-.42))),e_=round_?smoothstep(.70-fw,.70+fw,west+.22*(slow-.5)):smoothstep(.42-fw,.42+fw,west)*.75+step(.5,n.y)*(1.-smoothstep(.010+.012*slow-soft,.010+.012*slow+soft,arris));
    c=mix(c,c*vec3(2.60,1.50,1.05)+vec3(.120,.040,.016),.80*last*min(1.,e_)*(1.-.75*end)*smoothstep(.30,.38,bnNoise(vec2(o.x*2.3+id,3.)))); }
  if(plank) c*=1.-.55*step(.5,n.y)*(1.-smoothstep(.006-soft,.006+soft,${(Gt.t-Gt.w).toFixed(4)}-abs(q.y)+.006*(slow-.5)));



  float dry=id>65.5&&id<70.5?1.:0.;
  float low=(round_?smoothstep(.46,.20,at.y):smoothstep(.30,.10,at.y))+.35*(1.-h.w)+.25*smoothstep(.2,.9,-n.z),moss=smoothstep(.70,.72+soft*3.,bnNoise(vec2(o.x*5.,s*37.)+id)*.50+rag*.22+.42*low)*step(n.y,.35)*(1.-end);
  c=mix(c,vec3(.150,.168,.056)*(.75+.5*rag),moss*.50*fine*(1.-.6*dry));

  float soak=at.y-sea+(round_?.014*(bnNoise(vec2(o.x*2.3+id*5.,s*7.))-.5)+.005*(rag-.5):.040*(coarse-.5)+.012*(rag-.5)),tall=round_?.190:.092,k=soft+(round_?.006:.0015),      /* (round a pile the wet stands nearly level, wicked up with a soft edge: torn two fingers either way it had hung in tongues) */wet=1.-smoothstep(tall-k,tall+k,soak);
  c=mix(c,silver*1.24,.24*(1.-smoothstep(tall+.013-k*3.,tall+.013+k*3.,soak))*(1.-wet)*smoothstep(.36,.42,slow)*(1.-dry));      /* (the dried rim a breath of pale over the wet: at half strength with a hard edge it had ringed each pile in a white line) */
  wet*=1.-dry; c=mix(c,c*vec3(.50,.52,.53),wet); float wk=round_?k+.016:k,weed=1.-smoothstep(tall*.46-wk,tall*.46+wk,soak+(round_?.008*(bnNoise(vec2(s*6.,id))-.5)+.004*(rag-.5):.050*(bnNoise(vec2(s*24.,id))-.5)));
  if(round_) weed*=.55+.45*(1.-smoothstep(.0,tall*.46,soak));
  c=mix(c,mix(vec3(.022,.034,.022),vec3(.066,.090,.036),smoothstep(.56,.62,rag)),weed*.78*(1.-dry));
  if(round_) c*=1.-.18*near*weed*smoothstep(.55,.70,bnNoise(vec2(s*140.,soak*9.+id)));
  c=mix(c,vec3(.200,.225,.215),near*(1.-smoothstep(.0012,.0030,abs(at.y-sea-.010-.004*(coarse-.5))))*smoothstep(.40,.46,slow)*.7*(1.-dry));
  return c*shade;
}
`;function xp(e,t){let o=e.onBeforeCompile;e.onBeforeCompile=n=>{o.call(e,n),Object.assign(n.uniforms,{uPierSea:t,uWoodTile:mt,uPierLow:$n,uPierNone:Rt,uPierHour:en}),n.vertexShader=`attribute vec4 oak, oakHalf; varying vec4 vOak, vOakHalf;
`+n.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vOak=oak; vOakHalf=oakHalf;`),n.fragmentShader=`uniform float uPierSea; varying vec4 vOak, vOakHalf;
`+U1+Ya+dg+n.fragmentShader.replace("#include <opaque_fragment>",`outgoingLight=pierWood(vOak,vOakHalf,vSceneNormal,vSceneWorld,uPierSea);
#include <opaque_fragment>`)},e.customProgramCacheKey=()=>"pier-cut-planes"}function gp(e,t){let{geometry:o}=e,{position:n,normal:a}=o.attributes;e.updateWorldMatrix(!0,!1);let r=e.matrixWorld.elements;if(Math.abs(r[1])+Math.abs(r[9])+Math.abs(r[4])+Math.abs(r[6])>.001||r[5]<=0)return;let s=1.538,i=.31,h=s+i,d=0;for(let v=0;v<n.count;v++){let f=n.getY(v)*r[5]+r[13];if(f>h||f<s-.002)continue;let p=n.getX(v)*r[0]+n.getZ(v)*r[8]+r[12],u=n.getX(v)*r[2]+n.getZ(v)*r[10]+r[14],l=s-t(p,u)+.045;if(!(l<=0||l>.61)){if(n.setY(v,n.getY(v)-l*(h-f)/(i*r[5])),a){let b=a.getX(v),y=a.getY(v)/(1+l/i),E=a.getZ(v),x=1/Math.max(1e-4,Math.sqrt(b*b+y*y+E*E));a.setXYZ(v,b*x,y*x,E*x)}d++}}return d&&(n.needsUpdate=!0,a&&(a.needsUpdate=!0),o.boundingBox=null,o.computeBoundingSphere()),d}function yp(e,t,o,n,a,r){let s=e.position,i=e._root3q,h=n.elements,d=s.array,v=i.array;if(!(d instanceof Int16Array&&s.normalized&&v instanceof Int16Array))return()=>null;let f=s.isInterleavedBufferAttribute?s.data.stride:s.itemSize,p=s.offset||0,u=o.x/32767,l=o.y/32767,b=o.z/32767,y=h[0]/32767,E=h[5]/32767,x=h[10]/32767,S=a<=2.04?[2.04]:[1,4,8];function w(m,g,M,_,k,z,c){for(let L=m;L<g;L++){let T=t[L],A=t[L+1];if(T===A)continue;let R=v[T*4+3]*(8/32767);if(!R)continue;let D=h[12]+v[T*4]*y,N=h[13]+v[T*4+1]*E,O=h[14]+v[T*4+2]*x,P=(v[4*T]+32768>>11)*32+(v[4*T+2]+32768>>11),W=M[P];if(!W){W=new Float64Array(2+S.length*4);for(let Y=0;Y<W.length;Y+=2)W[Y]=1/0,W[Y+1]=-1/0;M[P]=W,W.number=_.push(W)-1}c[L-m]=W.number,k[0]=Math.min(k[0],D),k[2]=Math.min(k[2],O),z[0]=Math.max(z[0],D),z[2]=Math.max(z[2],O);let C=0,U=0,$=0,V=0,H=0,B=0;for(let Y=T*f+p,ae=A*f+p;Y<ae;Y+=f){let ee=d[Y],te=d[Y+2];C=Math.min(C,ee),U=Math.max(U,ee),$=Math.min($,te),V=Math.max(V,te);let j=d[Y+1];H=Math.min(H,j),B=Math.max(B,j)}let I=l*Math.min(1,R);W[0]=Math.min(W[0],N+H*I),W[1]=Math.max(W[1],N+B*I);for(let Y=0;Y<S.length;Y++){let ae=Math.min(R,S[Y]),ee=2+Y*4;W[ee]=Math.min(W[ee],D+C*u*ae),W[ee+1]=Math.max(W[ee+1],D+U*u*ae),W[ee+2]=Math.min(W[ee+2],O+$*b*ae),W[ee+3]=Math.max(W[ee+3],O+V*b*ae)}}}return(m,g)=>{let M=[],_=S.map(()=>[]),k=[1/0,0,1/0],z=[-1/0,0,-1/0],c=new Uint16Array(g-m);w(m,g,[],M,k,z,c);for(let L of M)for(let T=0;T<S.length;T++){let A=new tt,R=2+T*4;A.min.set(L[R]-.39,L[0]-.19,L[R+2]-.39),A.max.set(L[R+1]+.39,L[1]+.02,L[R+3]+.39),_[T].push(A)}return{min:k,max:z,groups:_,knobs:r,tileOf:c}}}var wp=e=>/^WEB_island_mat$|^WEB_HM_shore_/.test(e.material.name)||/^path_|step_stone$/.test(e.name),bp={path_shale:.08,path_grass:.07,rod_fittings:.08},ms=[],gr=new To;function _p(e){return ms.length=0,e.traverse(t=>{t.isMesh&&(bp[t.name]||t.userData.within)&&ms.push(t)}),ms}function rc(e,t,o){let n=e.geometry;return n.boundingSphere||n.computeBoundingSphere(),gr.copy(n.boundingSphere).applyMatrix4(e.matrixWorld),e.userData.within?Math.hypot(gr.center.x-t.x,gr.center.z-t.z)-gr.radius>e.userData.within:gr.center.distanceTo(t)-gr.radius>bp[e.name]*o}function Sp(e,t,o,n=()=>null,a=()=>[],r=null,s=()=>null,i=()=>null){let h=new Le,d=new $t,v=[],f=new Le,p=new $t,u=new K,l=new Me,b=0,y=[];function E(z,c,L,T){let A=y[b-1]||={at:new Le().makeScale(0,0,0),look:null,block:null,bank:null,n:0};return c&&A.look&&A.at.equals(z)&&A.block===L&&A.bank===T&&(!L||L.solid)||(A.n++,A.at.copy(z),A.look=c,A.block=L,A.bank=T),A.n}let x=mi(new Le),S=new Map;function w(z,c){if(!z||!c)return z||c||null;let L=S.get(c);return(!L||L.bank!==z)&&S.set(c,L={bank:z,hides:T=>z.hides(T)||c.hides(T)}),L}function m(){for(;v.length;)v.pop().isolaOccluded=!1}function g(z,c=!1){if(r)for(let L of r.bodies)L.mesh.isolaRanges=!c&&z>0&&L.shown?.[z-1]||null;for(let L of t)L.mesh.isolaRanges=z>0&&L.runs?.[z-1]?.live?L.runs[z-1]:null}let M=e.onBeforeRender,_=e.onAfterShadows,k=e.onAfterRender;return e.onBeforeRender=function(z,c,L){M.apply(this,arguments),b++;let T=o.bladeView!==!1&&!o.lodRangeOff&&L.isPerspectiveCamera&&!L.isArrayCamera;T&&d.setFromProjectionMatrix(h.multiplyMatrices(L.projectionMatrix,L.matrixWorldInverse));let A=T&&o.houseHides!==!1?n(L):null,R=T&&o.bankHides!==!1?i(L):null,D=w(R,A),N=o.bankBodies!==!1&&R?.things||null,O=T&&r?s(L):null,P=E(h,T,A,R);for(let U of t){let{mesh:$,c:V,width:H}=U;if(!V.cells)continue;let B=(U.runs||=[])[b-1]||={starts:new Int32Array(V.cells.first.length),counts:new Int32Array(V.cells.first.length),count:0,live:!1};if(B.live=!o.lodRangeOff,!B.live||!$.visible||$.isolaOccluded)continue;let I=V.cells.groups[H];(B.sight!==P||B.boxes!==I||B.culled!==$.frustumCulled||!Tu(B.pass,U.pass))&&(Au(U,I,T&&$.frustumCulled?d:null,$.frustumCulled?D:null,B),B.sight=P,B.boxes=I,B.culled=$.frustumCulled,B.pass=U.pass),!B.count&&T&&$.frustumCulled&&($.isolaOccluded=!0,v.push($))}let W=null;if(r)for(let U of r.bodies){let{mesh:$}=U,V=U.shown||=[];T&&U.frame&&U.frame!==W&&(W=U.frame,p.setFromProjectionMatrix(f.copy(U.frame).invert().premultiply(h)),z?.getDrawingBufferSize&&o.roomLevels!==!1?(u.setFromMatrixPosition(L.matrixWorld).applyMatrix4(U.frame),u.grain=Du.px/(.5*L.projectionMatrix.elements[5]*z.getDrawingBufferSize(l).y)):u.grain=0),T&&$.userData.early&&$.visible&&$.onBeforeRender(z,c,L);let H=T&&o.bodyRuns!==!1&&$.visible&&!$.isolaOccluded?r.pass(U,b-1,U.frame?p:d,U.indoors?O:w(U.frame||wp($)?null:N,U.house&&A?.solid?o.houseSelf===!1?null:A.self||null:A),U.frame?u:null,O||A&&!A.solid?0:P):null;V[b-1]=H,H&&!H.count&&($.isolaOccluded=!0,v.push($))}if(T&&ms.length&&z?.getDrawingBufferSize&&o.faint!==!1){u.setFromMatrixPosition(L.matrixWorld);let U=.5*Math.abs(L.projectionMatrix.elements[5])*(z.getRenderTarget()?.height||z.getDrawingBufferSize(l).y);for(let $ of ms)$.visible&&!$.isolaOccluded&&rc($,u,U)&&($.isolaOccluded=!0,v.push($))}let C=w(N,A?.solid?A:null);if(C)for(let{mesh:U,drift:$}of a())(C===A||!wp(U))&&U.visible&&!U.isolaOccluded&&U.geometry.boundingBox&&C.hides(x.local(U,$))&&(U.isolaOccluded=!0,v.push(U));g(b,!0)},e.onAfterShadows=function(){m(),g(b),_&&_.apply(this,arguments)},e.onAfterRender=function(){k&&k.apply(this,arguments),b=Math.max(0,b-1),g(b)},()=>{m(),b=0,g(0)}}var hg=e=>e!==0&&(e&1)===0,Ep=(e,t)=>e?t?Math.max(2,e&-2):e|1:0,Mp=(e,t,o)=>(e===4||e===6)&&t.length===(e-2)*3&&o.startsWith(t.join()+",");function kp(e,t,o,n,a,r){if(e.getY(t+o-1)===e.getY(t)&&e.getX(t+o-1)===e.getX(t))return 0;let s=n+Math.min(e.getY(t),e.getY(t+1))*r.y-a;if(!(s>.05&&s<.8))return 0;for(let i=t;i<t+2;i++)e.setY(i,e.getY(i)-(s+.02)/r.y);return s}function zp(e,t,o,n,a){let r=1/0,s=-1/0;for(let h=t;h<t+o;h++){let d=e.getY(h);d<r&&(r=d),d>s&&(s=d)}let i=n+r*a;return i>.03&&i<1&&(s-r)*a>.02?i+.02:0}function Lp(e,t,o,n,a){if(!(n>.05&&n<1))return 0;let r=1/0,s=-1/0;for(let i=t;i<t+o;i++){let h=e.getY(i);h<r&&(r=h),h>s&&(s=h)}if(n+r*a>.06||(s-r)*a<.02)return 0;for(let i=t;i<t+o;i++)e.setY(i,e.getY(i)+n/a);return n}function Tp(e,t,o){let n=a=>Math.max(-32767,Math.min(32767,Math.round(a)));for(let a=0;a<t.length;a++){let r=3*(t[a]+o[a]-2),s=r+3,i=r-6,h=r-3,d=0,v=0;for(let p=0;p<3;p++){let u=e[r+p]+e[s+p]-e[i+p]-e[h+p],l=e[s+p]-e[r+p];d+=u*u/4,v+=l*l}let f=Math.min(.8,.9*Math.sqrt(v)/Math.max(1,Math.sqrt(d)));for(let p=0;p<3;p++){let u=(e[r+p]+e[s+p])/2,l=u+f*(u-(e[i+p]+e[h+p])/2),b=.03*(e[s+p]-e[r+p]);e[r+p]=n(l-b),e[s+p]=n(l+b)}}}var pg=.27,vg=.23,sc=.22;function Ap(e,t,o,n){let a=0,r=[0,0,0,0];for(let s=o;s<n;){if(!hg(t[s*4+3])){s++;continue}let i=s*3;s+=8;let h=0,d=0,v=!1,f=0,p=0,u=0,l=0,b=0,y=0;for(let m=0;m<4;m++){let g=i+m*6,M=e[g+3]-e[g],_=e[g+4]-e[g+1],k=e[g+5]-e[g+2],z=(e[g]+e[g+3])/2,c=(e[g+1]+e[g+4])/2,L=(e[g+2]+e[g+5])/2;r[m]=Math.sqrt(M*M+_*_+k*k),r[m]>d&&(d=r[m]),m&&(h+=Math.sqrt((z-l)**2+(c-b)**2+(L-y)**2),M*f+_*p+k*u<0&&(v=!0)),f=M,p=_,u=k,l=z,b=c,y=L}if(!h||!v&&d<=pg*h&&r[3]<=sc*1.6*d)continue;a++;let E=Math.min(1,vg*h/d),x=0,S=0,w=0;for(let m=0;m<4;m++){let g=i+m*6,M=(e[g+3]-e[g])*x+(e[g+4]-e[g+1])*S+(e[g+5]-e[g+2])*w<0?-1:1,_=M*.5*E*(m===3&&r[3]>sc*d?sc*d/r[3]:1);for(let k=0;k<3;k++){let z=(e[g+k]+e[g+k+3])/2,c=_*(e[g+k+3]-e[g+k]);e[g+k]=Math.round(z-c),e[g+k+3]=Math.round(z+c)}x=e[g+3]-e[g],S=e[g+4]-e[g+1],w=e[g+5]-e[g+2]}}return a}async function Rp(e,t,o,n){let a=new Uint32Array(e.count+1),r=new Uint16Array(e.count),s=0;for(let i=0;i<e.count;i++){i&&!(i&16383)&&await n();let h=e.getX(i);a[i+1]=a[i]+h,r[i]=Math.round(t.getX(i)*65535),(!o||r[i]<32768||r[i]===65535)&&(s+=h)}return{fileStart:a,bph:r,capacity:s}}async function Dp(e,t,o,n,a=!1){let r=e.position,s=e.color,i=e._height4;if(Object.keys(e).length!==3||!r?.normalized||!s?.normalized||!i?.normalized||r.itemSize!==3||s.itemSize!==3||i.itemSize!==4||r.data?.stride!==4||s.data?.stride!==4||r.offset||s.offset||i.isInterleavedBufferAttribute||r.count!==s.count||r.count!==i.count||!(r.array instanceof Int16Array&&s.array instanceof Uint8Array&&i.array instanceof Uint8Array))return null;let h=r.array,d=s.array,v=i.array,f=t.length-1,p=t[f],u=a||p===r.count,l=u?h:new Int16Array(3*p),b=u?d:new Uint8Array(4*p);function y(E,x){let S=3*t[E],w=4*t[E];for(let m=E;m<x;m++){let g=4*t[m+1];for(let M=4*o[m];w<g;M+=4)l[S++]=h[M],l[S++]=h[M+1],l[S++]=h[M+2],b[w++]=d[M],b[w++]=d[M+1],b[w++]=d[M+2],b[w++]=v[M]}}for(let E=0;E<f;E+=8192)E&&await n(),y(E,Math.min(E+8192,f));return{position:new ye(l.subarray(0,3*p),3,!0),paint(E,x,S){let w=new jf(b.subarray(4*x,4*S),4);E.setAttribute("color",new Br(w,3,0,!0)),E.setAttribute("_height4",new Br(w,1,3,!0))}}}var xg=2.823529411764706,gg=2,wg=130,ic=e=>(e=Math.imul(e^e>>>15,739982445),e=Math.imul(e^e>>>12,695872825),((e^e>>>15)>>>0)/4294967296);function Np(e,t,o=0,n=65536){let{nb:a,cnt:r,pat:s,root:i,phase:h,pos:d,hf:v,col:f}=e,p=new Uint32Array(a+1),u=new Map,l=new Map;for(let m=0;m<a;m++)p[m+1]=p[m]+r[m];let b=m=>s[m]*16+r[m],y=(m,g)=>(m+512)*1024+g+512,E=m=>[i[m*3]*1,i[m*3+2]*.68];for(let m=0;m<a;m++)if(h[m]<t){let[g,M]=E(m),_=y(Math.floor(g/256),Math.floor(M/256)),k=u.get(_);k||u.set(_,k=[]),k.push(m),k=l.get(b(m)),k||l.set(b(m),k=[]),k.push(m)}let x=new Float32Array(a);for(let m=0;m<a;m++)if(h[m]<t){let g=255;for(let M=p[m];M<p[m+1];M++)g=Math.min(g,v[M*4]);x[m]=g*xg}let S=(m,g,M)=>{let _=i[m*3+1]*.033,k=Math.floor(g/256),z=Math.floor(M/256),c=0,L=0;for(let T=k-1;T<=k+1;T++)for(let A=z-1;A<=z+1;A++)for(let R of u.get(y(T,A))||[]){if(x[R]>600)continue;let D=i[R*3]*1-g,N=i[R*3+2]*.68-M,O=1/(D*D+N*N+900);c+=O*(i[R*3+1]*.033-x[R]),L+=O}return L?_-c/L:0},w=0;for(let m=0;m<a;m++){if(h[m]<t||h[m]>=n)continue;let[g,M]=E(m),_=ic(o+m),k=ic(o+m+1540483477),z=_*6.283185307179586,c=380+380*k,L=g+c*Math.cos(z),T=M+c*Math.sin(z),A=b(m),R=-1,D=1/0,N=Math.floor(L/256),O=Math.floor(T/256),P=S(m,g,M);if(P>wg)continue;for(let B=0;B<=3&&(B-1)*256<D;B++)for(let I=N-B;I<=N+B;I++)for(let Y=O-B;Y<=O+B;Y++)if(Math.max(Math.abs(I-N),Math.abs(Y-O))===B)for(let ae of u.get(y(I,Y))||[]){if(b(ae)!==A)continue;let ee=Math.hypot(i[ae*3]*1-L,i[ae*3+2]*.68-T)+gg*Math.abs(x[ae]-P);ee<D&&(D=ee,R=ae)}if(R<0){let B=l.get(A);if(!B)continue;R=B[Math.floor(k*B.length)]}let W=(ic(o+m+461845907)-.5)*.9,C=Math.cos(W),U=Math.sin(W),$=p[m]*4,V=p[R]*4,H=r[m]*4;for(let B=0;B<H;B+=4){let I=d[V+B],Y=d[V+B+2];d[$+B]=Math.round(C*I+U*Y),d[$+B+1]=d[V+B+1],d[$+B+2]=Math.round(C*Y-U*I),v[$+B]=v[V+B],f[$+B]=f[V+B],f[$+B+1]=f[V+B+1],f[$+B+2]=f[V+B+2]}w++}return w}var uc="ISOLA_meadow_codec",yg=843271497,cc=11,Zi=1<<cc,Bp=1<<23,Qi=64,fc=Qi+88,bg=0,_g=1,Sg=11,Eg=12,Mg=13,kg=14,zg=24,Op=32,Cp=Op+128,Fp=Cp+64,Ip=Fp+48,Hp=Ip+8;var Wp=e=>e>>>1^-(e&1),Lg=255/720,qp=8192,nl=32768,Tg=e=>{let t=Math.imul(e^e>>>16^1013904242,73244475);return t=Math.imul(t^t>>>15,739982445),t^=t>>>14,(t>>>8)%65535};function Ji(e,t,o){e[t]=o-.5,e[t+1]=o+.5}function tl(e,t,o,n){return Math.round((o-(e[t]+e[t+1])*.5)*n)}function el(e,t,o,n,a){let r=tl(e,t,o,a),s=o-.5-r*n,i=o+.5-r*n,h=s>e[t]?s:e[t],d=i<e[t+1]?i:e[t+1];return h<d?(e[t]=h,e[t+1]=d,!0):(e[t]=s,e[t+1]=i,!1)}var Ag=(e,t)=>e>>t&1&&e>>t+1===0;function lc(e,t,o,n,a,r,s){let i=new Float64Array(2),h=!1;for(let d=0;d<o;d++){if(Ag(s,d))continue;if(!h){Ji(i,0,e[(t+d)*4+n]),h=!0;continue}let v=e[(t+d)*4+n],f=tl(i,0,v,r),p=Math.round(f*a+i[0]),u=Math.round(f*a+i[1]);if(v!==p&&(v!==u||u===p)||!el(i,0,v,a,r))return 0}return 1}function Rg(e,t,o){let n=255;for(let r=0;r<o;r++)e[(t+r)*4]<n&&(n=e[(t+r)*4]);let a=0;for(let r=0;r<o;r++)e[(t+r)*4]===n&&(a|=1<<r);return a}function Dg(e,t,o,n){let{nb:a,cnt:r,pat:s,root:i}=o,h=0,d=0,v=0;for(let p=0;p<a;p++){if(n.upTo&&o.phase[p]>=n.upTo)continue;let u=r[p]=e.res(bg,8,r[p]);s[p]=e.res(_g+(u<9?u:9),0,s[p]),h=i[p*3]=e.res(Sg,h,i[p*3]),d=i[p*3+1]=e.res(Eg,d,i[p*3+1]),v=i[p*3+2]=e.res(Mg,v,i[p*3+2])}let f=new Uint32Array(a+1);for(let p=0;p<a;p++)f[p+1]=f[p]+r[p];Pp(e,o,n,f,!0),t&&Pp(t,o,n,f,!1)}function Pp(e,t,o,n,a){let{nb:r,cnt:s,pat:i,phase:h,pos:d,hf:v,col:f}=t,p=e.enc,u=o.w,l=o.cw,b=o.cs,y=[o.step[0],o.step[2],o.step[1]],E=y.map(z=>1/z),x=new Float64Array(24),S=new Float64Array(32),w=new Float64Array(6),m=new Float64Array(3),g=[];for(let z of Object.keys(u)){let c=new Float64Array(256);u[z].forEach((L,T)=>{L&&L.forEach((A,R)=>A.forEach((D,N)=>{c[(T*4+R)*8+N]=D}))}),g[z]=c}let M=128,_=128,k=128;for(let z=0;z<r;z++){if(h[z]<qp!==a)continue;let c=n[z],L=s[z],T=i[z],A=T===0&&L===8?0:1,R=g[T],D=l[T],N=e.res(kg+(L<9?L:9),3,p?Rg(v,c,L):0),O=e.res(zg+A,5,p?lc(d,c,L,0,y[0],E[0],N)|lc(d,c,L,1,y[1],E[1],N)<<1|lc(d,c,L,2,y[2],E[2],N)<<2:0),P=0,W=0,C=0,U=!1;for(let H=0;H<L;H++){let B=(c+H)*4,I=N>>H&1,Y=I&&N>>H+1===0,ae=Op+(A*8+(H<7?H:7))*8;if(Y)d[B]=e.res(ae+6,-P,d[B]),d[B+2]=e.res(ae+6,-C,d[B+2]),d[B+1]=e.res(ae+6,-W,d[B+1]);else{if(H===0)m[0]=0,m[1]=0,m[2]=0;else if(R){let J=x[0],ie=x[1],Z=x[2],ne=H*32;for(let oe=1;oe<H;oe++){let Q=S[oe*4],le=S[oe*4+1],he=S[oe*4+2],pe=R[ne+oe-1],me=R[ne+8+oe-1];J+=pe*Q-me*he,Z+=pe*he+me*Q,ie+=R[ne+16+oe-1]*le+R[ne+24+oe-1]*S[oe*4+3]}m[0]=J,m[1]=ie,m[2]=Z}else m[0]=x[(H-1)*3],m[1]=x[(H-1)*3+1],m[2]=x[(H-1)*3+2];for(let J=0;J<3;J++){let ie=B+J;if(U&&O>>J&1){let Z=y[J],ne=e.res(ae+3+J,tl(w,J*2,m[J],E[J]),p?tl(w,J*2,d[ie],E[J]):0),oe=ne*Z+w[J*2],Q=ne*Z+w[J*2+1],le=Math.round(oe),he=Math.round(Q);if(le===he)d[ie]=le;else{let pe=(le+.5-oe)/(Q-oe),me=pe<0?0:pe>=1?7:Math.floor(pe*8);d[ie]=le+e.res(Ip+me,0,d[ie]-le)}}else d[ie]=e.res(ae+J,Math.round(m[J]),d[ie])}}let ee=d[B],te=d[B+1],j=d[B+2];if(x[H*3]=ee,x[H*3+1]=te,x[H*3+2]=j,H){let J=ee-x[0],ie=j-x[2];S[H*4]=J,S[H*4+1]=te-x[1],S[H*4+2]=ie,S[H*4+3]=Math.sqrt(J*J+ie*ie)}I&&(P+=ee,W+=te,C+=j),!Y&&(U?(O&1&&el(w,0,ee,y[0],E[0]),O&2&&el(w,2,te,y[1],E[1]),O&4&&el(w,4,j,y[2],E[2])):(Ji(w,0,ee),Ji(w,2,te),Ji(w,4,j),U=!0))}let $=-1;for(let H=0;H<L;H++){let B=(c+H)*4,I=N>>H&1,Y=Cp+(A*8+(H<7?H:7))*4,ae;if(I&&$>=0)ae=e.res(Y,$,v[B]);else{let ee=-1,te=-1;for(let J=H-1;J>=0;J--){let ie=v[(c+J)*4];if(ie>0&&ie<255){ee=J;break}te<0&&(te=J)}let j=ee>=0?1:2;if(ee<0&&(ee=te),ee>=0){let J=Math.round(v[(c+ee)*4]+Lg*(x[H*3+1]-x[ee*3+1]));J=J<0?0:J>255?255:J,ae=e.res(Y+j,J,v[B])}else ae=e.res(Y+3,0,v[B])}v[B]=ae,I&&$<0&&($=ae)}let V=c*4;for(let H=0;H<L;H++){let B=(c+H)*4,I=A*8+(H<7?H:7),Y=Fp+I*3,ae=D&&D[H],ee,te,j;if(H===0)ee=_,te=M,j=k;else if(ae){let Q=f[V],le=f[V+1],he=f[V+2],pe=ae[0],me=ae[1],X=ae[2];te=Q+pe[H-1],ee=le+me[H-1],j=he+X[H-1];for(let re=1;re<H;re++){let ce=V+re*4;te+=pe[re-1]*(f[ce]-Q),ee+=me[re-1]*(f[ce+1]-le),j+=X[re-1]*(f[ce+2]-he)}}else te=f[B-4],ee=f[B-3],j=f[B-2];let J=e.res(Y+1,Math.round(ee),f[B+1]),ie=J-ee,Z=b[I],ne=e.res(Y,Math.round(te+Z[0]*ie),f[B]),oe=e.res(Y+2,Math.round(j+Z[1]*ie),f[B+2]);f[B]=ne,f[B+1]=J,f[B+2]=oe,H===0&&(M=ne,_=J,k=oe)}}}function Gp(e){let t=0,o=()=>{let s=0,i=0,h;do h=e[t++],s+=(h&127)*2**i,i+=7;while(h&128);return s},n=new Uint32Array(Hp*fc),a=new Uint8Array(Hp*Zi),r=o();for(let s=0;s<r;s++){let i=o(),h=o(),d=0,v=0;for(let f=0;f<h;f++){d+=o();let p=o();n[i*fc+d]=p|v<<16,a.fill(d,i*Zi+v,i*Zi+v+p),v+=p}}return{fc:n,lut:a}}var ol=class{constructor(t,o,n){this.enc=!1,this.fc=t.fc,this.lut=t.lut,this.buf=o,this.p=4,this.x=(o[0]|o[1]<<8|o[2]<<16|o[3]<<24)>>>0,this.bits=n,this.bp=0,this.acc=0,this.nacc=0}raw(t){for(;this.nacc<t;)this.acc|=(this.bits[this.bp++]|0)<<this.nacc,this.nacc+=8;let o=this.acc&(1<<t)-1;return this.acc>>>=t,this.nacc-=t,o}res(t,o){let n=this.x,a=n&Zi-1,r=this.lut[t<<cc|a],s=this.fc[t*fc+r];if(n=(s&65535)*(n>>>cc)+a-(s>>>16),n<Bp){let d=this.buf;do n=(n<<8|d[this.p++])>>>0;while(n<Bp)}if(this.x=n,r<Qi)return o+Wp(r);let i=r-Qi,h=i>>2;return o+Wp(((4|i&3)<<h|this.raw(h))+Qi-4)}};function Up(e){let t=e instanceof Uint8Array?e:new Uint8Array(e),o=new DataView(t.buffer,t.byteOffset,t.byteLength);if(o.getUint32(0,!0)!==yg)throw new Error("meadow codec: not a packed meadow (or an older one)");let n=o.getUint32(4,!0),a=JSON.parse(new TextDecoder().decode(t.subarray(8,8+n)));return a.body=8+n,a}function Ng(e,t){return{nb:e,nv:t,cnt:new Uint8Array(e),pat:new Uint8Array(e),root:new Int16Array(e*3),phase:new Uint16Array(e),pos:new Int16Array(t*4),hf:new Uint8Array(t*4),col:new Uint8Array(t*4)}}function Vp(e,t,o,n,a,r=!1){let s=Ng(o.nb,o.nv);for(let i=0;i<o.nb;i++)s.phase[i]=Tg(o.b0+i);return Dg(new ol(e,n.rans,n.bits),a?new ol(e,a.rans,a.bits):null,s,t),r&&!a&&Np(s,qp,o.b0,r===!0?65536:r),Bg(s)}var $p={position:[4,2,"v"],height:[4,1,"v"],color:[4,1,"v"],root:[4,2,"b"],phase:[2,2,"b"],count:[4,1,"b"],pattern:[4,1,"b"]};function Bg(e){let{nb:t}=e,o=new Int16Array(t*4),n=new Uint16Array(t*2),a=new Uint8Array(t*4),r=new Uint8Array(t*4);for(let s=0;s<t;s++)o[s*4]=e.root[s*3],o[s*4+1]=e.root[s*3+1],o[s*4+2]=e.root[s*3+2],n[s*2]=e.phase[s],a[s*4]=e.cnt[s],r[s*4]=e.pat[s];return{position:e.pos.buffer,height:e.hf.buffer,color:e.col.buffer,root:o.buffer,phase:n.buffer,count:a.buffer,pattern:r.buffer}}function mc(e,t,o,n){let a=t instanceof Uint8Array?t:new Uint8Array(t),r=e.body+e.tablesLength+n.a,s={rans:a.subarray(r,r+n.aRans),bits:a.subarray(r+n.aRans,r+n.aRans+n.aBits)},i=null;if(o){let h=o instanceof Uint8Array?o:new Uint8Array(o);i={rans:h.subarray(n.b,n.b+n.bRans),bits:h.subarray(n.b+n.bRans,n.b+n.bRans+n.bBits)}}return{a:s,b:i}}function dc(e,t){return(t instanceof Uint8Array?t:new Uint8Array(t)).subarray(e.body,e.body+e.tablesLength)}async function jp({o:e,mat:t,name:o,table:n,meshes:a,homeInverse:r,groundY:s,ground:i,footprint:h,half:d,maxWidth:v,knobs:f,rootQuant:p,windify:u,breathe:l,expanded:b}){let y=e.geometry,E=n.geometry||n.children[0]?.geometry,x=y.userData||{};kt({type:"stage",stage:"expanding"});let S=x.patterns||[],w={root:E.attributes.position,col:E.attributes.color||null,ph:E.attributes._phase,cnt:E.attributes._count,pat:E.attributes._pattern},m=!!y.attributes.color,g=w.root.count,M=y.attributes.position.count,_=performance.now();n.updateWorldMatrix(!0,!1);let k=(n.geometry?n:n.children[0]).matrixWorld,z=new K,c=Uint16Array.from({length:g},(X,re)=>w.pat.getX(re)),L=S.map(X=>X.join()===ui),T=S.map(X=>X.length/3),A=S.map(X=>X.join()===ui?d?Mu:Eu:X),R=xu(y,e.scale,r,i,h),D=d,{fileStart:N,bph:O,capacity:P}=await Rp(w.cnt,w.ph,D,l),W=new Int16Array(P*4),C=m?null:new Uint8Array(P*3),U=new Uint16Array(P),$=0,V=S.map(X=>Mp(Math.max(...X)+1,X,ui)),H=[],B=[],I=new Uint32Array(g+1),Y=new Float32Array(g*3);for(let X=0;X<g;X++){(X&16383)===0&&X&&await l({type:"stage",stage:"expanding",frac:.6*X/g});let re=Math.round(w.root.getX(X)*32767),ce=Math.round(w.root.getY(X)*32767),ke=Math.round(w.root.getZ(X)*32767);z.set(re,ce,ke).divideScalar(32767).applyMatrix4(k),Y[X*3]=z.x,Y[X*3+1]=z.y,Y[X*3+2]=z.z;let we=N[X+1]-N[X],Oe=O[X];if(I[X]=$,O[X]=Oe===65535?0:Oe,D&&O[X]>=nl)continue;let Ae=R(z.x,z.y,z.z,N[X],we,O[X]/65535),Ne=Ae?we:D?0:we&1;if(!Ne)continue;let _e=Ae?vu(z.x,z.y,z.z,r,s,y.attributes.position,N[X],e.scale):0;Ae&&!V[c[X]]&&(_e-=zp(y.attributes.position,N[X],we,z.y+_e-s(z.x,z.z),e.scale.y)),Ae&&V[c[X]]&&(H.push($),B.push(we),kp(y.attributes.position,N[X],we,z.y,s(z.x,z.z),e.scale)),Ae&&(_e-=Lp(y.attributes.position,N[X],we,z.y+_e-s(z.x,z.z),e.scale.y));let Ee=ce+Math.round(_e*(32767/k.elements[5])),ot=Ep(Ae,we===8&&L[c[X]]);for(let je=0;je<Ne;je++){let Ye=($+je)*4;W[Ye]=re,W[Ye+1]=Ee,W[Ye+2]=ke,W[Ye+3]=ot,U[$+je]=Oe}if(C){let je=Math.round(w.col.getX(X)*255),Ye=Math.round(w.col.getY(X)*255),Vt=Math.round(w.col.getZ(X)*255);for(let _t=0;_t<Ne;_t++)C[($+_t)*3]=je,C[($+_t)*3+1]=Ye,C[($+_t)*3+2]=Vt}$+=Ne}I[g]=$,N[g]!==M&&console.warn("meadow repack: vertex count mismatch",N[g],M);let ae=X=>I[X+1]>I[X]&&W[I[X]*4+3]!==0;{let X=new K,re=new It,ce=new K;k.decompose(X,re,ce),Math.abs(re.w)<.9999&&console.warn("meadow repack: the table node is rotated; roots will be off"),p.c.value.copy(X),p.h.value.copy(ce)}y.attributes._height&&!y.attributes._height4&&(y.setAttribute("_height4",y.attributes._height),y.deleteAttribute("_height"));let ee={},te=X=>{let re=X.isInterleavedBufferAttribute?X.data.array:X.array,ce=X.itemSize,ke=X.isInterleavedBufferAttribute?X.data.stride:ce,we=X.isInterleavedBufferAttribute?X.offset:0,Oe=new re.constructor($*ce);for(let Ae=0;Ae<g;Ae++){let Ne=I[Ae+1]-I[Ae];if(!Ne)continue;let _e=I[Ae]*ce,Ee=N[Ae]*ke+we;for(let ot=0;ot<Ne;ot++,_e+=ce,Ee+=ke)for(let je=0;je<ce;je++)Oe[_e+je]=re[Ee+je]}return new ye(Oe,ce,X.normalized)},j=await Dp(y.attributes,I,N,l,!D);if(j){ee.position=j.position,Tp(j.position.array,H,B);for(let X=0;X<g;X+=32768)Ap(j.position.array,W,I[X],I[Math.min(g,X+32768)]),await l()}else for(let[X,re]of Object.entries(y.attributes))ee[X]=$<M?te(re):re;D&&await l(),ee._root3q=new ye(W.subarray(0,$*4),4,!0),ee._phase=new ye(U.subarray(0,$),1,!0),C&&(ee.color=new ye(C.subarray(0,$*3),3,!0));let J=(X,re,ce)=>X.isInterleavedBufferAttribute?new Br(X.data,X.itemSize,X.offset+re*X.data.stride,X.normalized):new ye(X.array.subarray(re*X.itemSize,ce*X.itemSize),X.itemSize,X.normalized),ie=E.userData||{},Z=yp(ee,I,e.scale,k,v,f),ne=ie.bladeChunks&&ie.bladeChunks.length?ie.bladeChunks:[{bladeStart:0,bladeCount:g}],oe=(X,re)=>z.set(X[re],X[re+1],X[re+2]).divideScalar(32767).applyMatrix4(k).toArray().map(Math.fround),Q=(X,re,ce)=>{if(!X.runs)return le(re,ce);let ke=Math.ceil(X.bladeCount/4),we=X.runs.slice(Math.floor((re-X.bladeStart)/ke),Math.ceil((ce-X.bladeStart)/ke)),Oe=we.map(Ne=>oe(Ne,0)),Ae=we.map(Ne=>oe(Ne,3));return{min:[0,1,2].map(Ne=>Math.min(...Oe.map(_e=>_e[Ne]))),max:[0,1,2].map(Ne=>Math.max(...Ae.map(_e=>_e[Ne])))}};function le(X,re){let ce=1/0,ke=1/0,we=1/0,Oe=-1/0,Ae=-1/0,Ne=-1/0;for(let _e=X*3;_e<re*3;_e+=3){let Ee=Y[_e],ot=Y[_e+1],je=Y[_e+2];ce=Math.min(ce,Ee),ke=Math.min(ke,ot),we=Math.min(we,je),Oe=Math.max(Oe,Ee),Ae=Math.max(Ae,ot),Ne=Math.max(Ne,je)}return{min:[ce,ke,we],max:[Oe,Ae,Ne]}}let he=[];for(let X=0;X<ne.length;X++){let re=ne[X],ce=re.bladeStart+re.bladeCount,{min:ke,max:we}=Q(re,re.bladeStart,ce),Oe=re.max?[0,1,2].map(Ee=>Math.max(re.max[Ee]-we[Ee],ke[Ee]-re.min[Ee],0)):[1,1,1],Ae=Math.ceil(re.bladeCount/4),Ne=D?I:N,_e=re.bladeStart;for(;_e<ce;){let Ee=_e,ot=0;for(;Ee<ce&&Ee-_e<Ae;){let G=Ne[Ee+1]-Ne[Ee];if(ot+G>65535)break;ot+=G,Ee++}Ee===_e&&(Ee=_e+1);let je=1048576,Ye=Z(_e,Ee),{tileOf:Vt}=Ye,_t=new Float64Array(Ee-_e),Ot=0,Ct=0,ca=0;for(let G=_e;G<Ee;G++)ae(G)&&(_t[Ot++]=(Vt[G-_e]*65536+O[G])*je+(G-_e),Ct+=T[c[G]]||0,ca+=A[c[G]]?.length||0);_t.subarray(0,Ot).sort();let mn=new Uint16Array(Ct*3+ca),Vo=new Float32Array(Ot),Oa=new Uint32Array(Ot),dn=new Uint32Array(Ot),Ca=Ct*3,Rr=I[_e],Rs=I[Ee],Ds=0,Ns=0,Bs=Ca;Ye.first=new Uint32Array(Ye.groups[0].length+1).fill(Ot),delete Ye.tileOf;for(let G=0;G<Ot;G++){let fe=_e+_t[G]%je,ve=O[fe];for(;Ns<=Vt[fe-_e];)Ye.first[Ns++]=G;let ze=S[c[fe]],We=I[fe]-Rr;for(let it=0;it<ze.length;it++)mn[Ds++]=We+ze[it];Vo[G]=Math.fround(ve/65535),Oa[G]=Ds;let Ke=A[c[fe]];for(let it=0;it<Ke.length;it++)mn[Bs++]=We+Ke[it];dn[G]=Bs}let{min:F,max:q}=Q(re,_e,Ee);for(let G=0;G<3;G++)F[G]-=Oe[G],q[G]+=Oe[G];he.push({vA:Rr,vB:Rs,index:mn,min:F,max:q,lodR1:Vo,lodEnd:Oa,slimEnd:dn,whole:Ca,cells:Ye}),_e=Ee}await l({type:"stage",stage:"expanding",frac:.6+.4*(X+1)/ne.length})}n.removeFromParent(),E.dispose(),b(),console.info(`meadow repack: ${g} blades, ${$+" of "+M+(D?" verts (phone: half the blades)":" verts")}, ${S.length} patterns, ${he.length} sub-chunks (uint16) expanded in ${(performance.now()-_).toFixed(0)} ms`),e.updateWorldMatrix(!0,!1);let pe=new K;e.matrixWorld.decompose(new K,new It,pe),t.vertexColors=!0,t.needsUpdate=!0,u(t,"blade",!0,pe.toArray(),!0,!0,!0);let me=[];he.forEach((X,re)=>{let ce=new $e;for(let[Oe,Ae]of Object.entries(ee))ce.setAttribute(Oe,J(Ae,X.vA,X.vB));j&&j.paint(ce,X.vA,X.vB),ce.setIndex(new ye(X.index,1)),X.index=null;let ke=new tt;ke.min.set(...X.min).divide(e.scale),ke.max.set(...X.max).divide(e.scale),ce.boundingBox=ke,ce.boundingSphere=ke.getBoundingSphere(new To),ce.userData=y.userData;let we;re===0?(we=e,e.geometry=ce):(we=new Te(ce,e.material),we.name=e.name+"_c"+re,we.userData=e.userData,we.castShadow=e.castShadow,we.receiveShadow=e.receiveShadow,e.parent.add(we),we.position.copy(e.position),we.quaternion.copy(e.quaternion),we.scale.copy(e.scale),a.push(we)),me.push(we),bn.push({mesh:we,c:X})}),y.dispose(),console.info(`blades: ${me.length} frustum-culled sub-chunks`),e.userData.keepPainted=!0,e.userData.shadowRole={material:o,cast:!1,receive:!0,response:"meadow"}}var ds=-3.52,Kp=.812,al=.28,Hg=.015,{abs:Wg,floor:Xp,max:Pg,min:Yp,round:Zp}=Math;function Og(e){let t=Dt.x[0]+.12,o=Dt.x[1]-.12,n=Yp(ds-Dt.z[0],Dt.z[1]-ds)-.12,a=Zp((o-t)/al),r=Zp((n-.06)/al),s=new K,i=[],h=[],d=[0,1].map(()=>new Float32Array((a+1)*(r+1)).fill(1/0));for(let[v,f]of e)for(let p=0;p<v.count;p++){s.fromBufferAttribute(v,p).applyMatrix4(f);let u=Wg(s.z-ds),l=Xp((s.x-t)/al),b=Xp((u-.06)/al),y=s.y+Kp*u,E=d[s.z>ds?1:0];for(let x of[l,l+1])for(let S of[b,b+1])x>=0&&x<=a&&S>=0&&S<=r&&(E[S*(a+1)+x]=Yp(E[S*(a+1)+x],y))}return d.forEach((v,f)=>{let p=i.length/3,u=0;for(let l of v)l<1/0&&(u=Pg(u,l));if(u)for(let l=0;l<=r;l++)for(let b=0;b<=a;b++){let y=v[l*(a+1)+b],E=.06+(n-.06)*l/r;if(i.push(t+(o-t)*b/a,(y<1/0?y:u-.25)-Kp*E-Hg,ds+(f?E:-E)),b&&l){let x=p+l*(a+1)+b;h.push(x,x-1,x-a-1,x-1,x-a-2,x-a-1)}}}),{pos:i,index:h}}function Qp(e,t,o){let n=new Le().copy(o.matrixWorld).invert(),a=[];e.traverse(d=>{let v=d.material?.name,f=d.isMesh&&d.geometry.attributes.position;f&&(v===t.materials.roofPaint1||v===t.materials.roofPaint2)&&(f.array||f.data?.array)&&(d.updateWorldMatrix(!0,!1),a.push([f,n.clone().multiply(d.matrixWorld)]))});let{pos:r,index:s}=Og(a);if(!s.length)return null;let i=new $e;i.setAttribute("position",new vt(r,3)),i.setAttribute("normal",new vt(r.map((d,v)=>v%3===1?1:0),3)),i.setIndex(s);let h=new Te(i,new ro({color:3809557,side:ut}));return h.name="The boards under the tiles",h.userData.houseWarp=h.userData.keepPainted=!0,o.add(h),h}var Cg=({planes:e},{min:t,max:o})=>!!e&&e.every(({normal:{x:n,y:a,z:r},constant:s})=>n*(n>0?t.x:o.x)+a*(a>0?t.y:o.y)+r*(r>0?t.z:o.z)+s>=1e-6),hc=128,o2=2400,Jp=2;function Fg(e,t=o2){let o=e.geometry,n=o?.attributes.position,a=e.material;return!!(e.isMesh&&!e.isSkinnedMesh&&!e.isInstancedMesh&&!e.isBatchedMesh&&!o.isInstancedBufferGeometry&&e.frustumCulled&&!Array.isArray(a)&&!o.groups.length&&!o.morphAttributes.position&&!o.userData.dynamic&&!e.userData.dynamic&&n&&!n.isGLBufferAttribute&&(n.isInterleavedBufferAttribute?n.data.array:n.array)&&(!o.index||o.index.array)&&(o.index?o.index.count:n.count)>=t*3)}var Ig=new Le;function e2(e,t,o,n=e.geometry.attributes.position,a=null){let r=(a?Ig.multiplyMatrices(a,e.matrixWorld):e.matrixWorld).elements,s=t?t.length:n.count,i=n.isInterleavedBufferAttribute?n.data.array:n.array,h=n.isInterleavedBufferAttribute?n.data.stride:n.itemSize,d=n.offset||0,v=n.normalized?i instanceof Int16Array?1/32767:i instanceof Uint16Array?1/65535:i instanceof Int8Array?1/127:1/255:1,f=[];for(let p=0;p<s;p+=hc*3){let u=new tt,{min:l,max:b}=u;for(let y=p,E=Math.min(s,p+hc*3);y<E;y++){let x=(t?t[y]:y)*h+d,S=i[x]*v,w=i[x+1]*v,m=i[x+2]*v,g=r[0]*S+r[4]*w+r[8]*m+r[12],M=r[1]*S+r[5]*w+r[9]*m+r[13],_=r[2]*S+r[6]*w+r[10]*m+r[14];g<l.x&&(l.x=g),g>b.x&&(b.x=g),M<l.y&&(l.y=M),M>b.y&&(b.y=M),_<l.z&&(l.z=_),_>b.z&&(b.z=_)}f.push(u.expandByScalar(o))}return f}function n2(){let e=[],t=new WeakSet,o=[],n={};function a(f,p=.02,u=!1){if(t.has(f)||!Fg(f,u||f.userData.houseWarp?1:o2))return null;t.add(f),f.updateWorldMatrix(!0,!1);let l=f.geometry,b=new Map,y=f.matrixWorld.clone(),E=u?.isMatrix4?o.find(S=>S.equals(u))||o[o.push(u.clone())-1]:null;for(let S of new Set([l.index,f.userData.lod?.near,f.userData.lod?.far,...(f.userData.lod?.fine||[]).map(w=>w.index)])){if(S===void 0||S&&!S.array)continue;let w=e2(f,S?S.array:null,p,void 0,E),m=new tt;for(let g of w)m.union(g),E&&(g.room=!0,g.slack=Math.max(0,p-.02));b.set(S||n,{boxes:w,all:m,bytes:S?S.array.BYTES_PER_ELEMENT:1,count:S?S.count:l.attributes.position.count})}let x={mesh:f,g:l,at:y,levels:b,runs:[],stray:p,indoors:!!u,frame:E,house:!!f.userData.houseWarp,own:f.onBeforeRender!==Ia.prototype.onBeforeRender&&!f.userData.early,most:Math.max(...[...b.values()].map(S=>S.boxes.length))};return e.push(x),x}function r(f,p=null){let u=e.find(E=>E.mesh===f),l=f.userData.lod,b=f.geometry.attributes.position;if(!u||!l||!u.at.equals(f.matrixWorld))return;let y=p?{array:p,itemSize:3,count:p.length/3}:b;if(y.isInterleavedBufferAttribute?y.data.array:y.array){for(let E of[l.near,l.far,...(l.fine||[]).map(x=>x.index)])if(E?.array&&!u.levels.has(E)){let x=e2(f,E.array,u.stray,y,u.frame),S=new tt;for(let w of x)S.union(w),u.frame&&(w.room=!0,w.slack=Math.max(0,u.stray-.02));u.levels.set(E,{boxes:x,all:S,bytes:E.array.BYTES_PER_ELEMENT,count:E.count}),x.length>u.most&&(u.most=x.length,u.runs.length=0)}}}function s(f,p,{whole:u,ranges:l,boxes:b,levels:y},E){let x=e.find(m=>m.mesh===f);if(!x||!x.frame||x.own||!x.levels.has(f.geometry.index))return!1;let S=[],w=new tt;for(let m=0;m<b.length;m+=6){let g=new tt;g.min.fromArray(b,m),g.max.fromArray(b,m+3),g.expandByScalar(x.stray),g.room=!0,g.slack=Math.max(0,x.stray-.02),S.push(g),w.union(g)}return x.levels.set(p,{boxes:S,all:w,bytes:p.array.BYTES_PER_ELEMENT,count:u,ranges:l,levels:y,errors:E}),S.length>x.most&&(x.most=S.length,x.runs.length=0),f.geometry.setIndex(p),f.geometry.setDrawRange(0,u),!0}let i={starts:new Int32Array(1),counts:new Int32Array(1),count:0,drawn:0};function h(f,p,u,l,b=null,y=0){let{mesh:E,g:x,at:S}=f,w=E.geometry===x?f.levels.get(x.index||n):null;if(!w||!E.frustumCulled||!S.equals(E.matrixWorld))return null;let{count:m}=w,g=f.runs[p]||={starts:new Int32Array(f.most),counts:new Int32Array(f.most),count:0,drawn:0},M=Math.max(0,x.drawRange.start),_=Math.min(m,M+x.drawRange.count),k=b?b.grain:0;return y&&g.sight===y&&g.level===w&&g.block===l&&g.grain===k&&g.from===M&&g.upto===_?g.said:(g.sight=y,g.level=w,g.block=l,g.grain=k,g.from=M,g.upto=_,g.said=d(f,w,g,u,l,b,M,_))}function d(f,p,u,l,b,y,E,x){let{boxes:S,bytes:w}=p;if(u.count=u.drawn=0,!l.intersectsBox(p.all))return u;let m=Cg(l,p.all);if(b?.apart?.(p.all)&&(b=null),f.own)return S.some(z=>(m||l.intersectsBox(z))&&!(b&&b.hides(z)))?null:i;if(p.ranges){let{ranges:z,levels:c,errors:L}=p,T=0,A=-1;for(let R=0;R<S.length;R++){let D=S[R];if(!(m||l.intersectsBox(D))||b&&b.hides(D))continue;let N=0;if(y){let W=Math.max(D.min.x-y.x,0,y.x-D.max.x),C=Math.max(D.min.y-y.y,0,y.y-D.max.y),U=Math.max(D.min.z-y.z,0,y.z-D.max.z),$=Math.sqrt(W*W+C*C+U*U)*y.grain;for(;N<L.length&&L[N]<=$;)N++}let O=z[(R*c+N)*2],P=z[(R*c+N)*2+1];P&&(O===A?u.counts[T-1]+=P:(u.starts[T]=O*w,u.counts[T++]=P),A=O+P,u.drawn+=P)}return u.count=T,u}let g=hc*3,M=0,_=-Jp-2,k=0;for(let z=Math.floor(E/g),c=Math.min(S.length,Math.ceil(x/g));z<c;z++){if(!(m||l.intersectsBox(S[z]))||b&&b.hides(S[z]))continue;let L=Math.max(E,z*g),T=Math.min(x,(z+1)*g);M&&z-_<=Jp+1?u.counts[M-1]+=T-k:(u.starts[M]=L*w,u.counts[M++]=T-L),_=z,k=T}u.count=M;for(let z=0;z<M;z++)u.drawn+=u.counts[z];return u}return{add:a,boxesNow:f=>e.find(u=>u.mesh===f&&!u.frame)?.levels.get(f.geometry.index||n)?.boxes||null,has:f=>e.some(p=>p.mesh===f),levelsOf:r,graded:s,pass:h,bodies:e}}var t2={path_shale:.3,"The log store":.05,"The garden tools":.05,"The boat gear":.05,path_grass:1,wall_grass:1,front_border:1};function hs(e,t){if(!e.isMesh)return 0;if(e.name.startsWith("seedheads_")||e.name.startsWith("reedbed_"))return 1;if(t2[e.name])return t2[e.name];let o=e.material?.name||"";return e.userData.houseWarp?.22:o===t.materials.pier||o==="WEB_island_mat"?.15:e.name.includes(t.substrings.bench)?.06:0}var{PI:ta,abs:a2,asin:r2,atan2:s2,cos:qg,floor:i2,hypot:l2,max:ka,min:wr,sin:Gg,tan:c2}=Math,pc=.5*ta/180,vc=.4,Ug=.3,f2=3200,u2=-.4,m2=.3;function d2(e){let{N:t,x0:o,z0:n,cw:a,ch:r,h:s}=e,i=new Float32Array(t*t).fill(-9);for(let v=0;v<t-1;v++)for(let f=0;f<t-1;f++){let p=v*t+f;i[p]=wr(s[p],s[p+1],s[p+t],s[p+t+1])}let h=o+t*a,d=n+t*r;return function(f,p){let u=f.matrixWorld.elements,l=f.projectionMatrixInverse.elements,b=u[12],y=u[13],E=u[14],x=s2(-u[10],-u[8]),S=0,w=0,m=-ta/2,g=ta/2;if(!(y>1))return!0;for(let L=0;L<16;L++){let T=L%4/2-1,A=[T,1,-T,-1][L>>2],R=[-1,T,1,-T][L>>2],D=l[0]*A+l[8]*1+l[12],N=l[5]*R+l[9]*1+l[13],O=u[0]*D+u[4]*N-u[8],P=u[1]*D+u[5]*N-u[9],W=u[2]*D+u[6]*N-u[10],C=r2(P/l2(O,P,W));if(a2(C)>1.35)return!0;let U=s2(W,O)-x;U>ta&&(U-=2*ta),U<-ta&&(U+=2*ta),S=wr(S,U),w=ka(w,U),m=ka(m,C),g=wr(g,C)}if(a2(r2(-u[9]))>1.2||w-S>ta)return!0;if(g=ka(g-.06,-1.5),m+=.06,S-=pc,w+=pc,g>=0)return!1;let M=ka(0,(y-m2)/c2(-g)-vc),_=m<-.002?wr(f2,(y-u2)/c2(-m)):f2,k=-1,z=0,c=0;for(let L=x+S;;L+=pc){let T=qg(L),A=Gg(L),R=M;for(;R<_;R+=vc){let N=b+T*R,O=E+A*R;if(N<o||O<n||N>=h||O>=d||!(i[ka(0,i2((O-n)/r-.5))*t+ka(0,i2((N-o)/a-.5))]>Ug))break}let D=R<_?ka(.1,R-vc):_;if(k>=0&&(D<_||k<_)){if(!p)return!0;let N=wr(D,k);for(let O of[u2,m2])for(let P of[N,_])for(let[W,C]of[[T,A],[z,c]]){if(!p.through(b+W*P,O,E+C*P))return!0;let U=wr(1,2*f.near/l2(P,O-y));if(p.through(b+W*P*U,y+(O-y)*U,E+C*P*U))return!0}}if(k=D,z=T,c=A,L>x+w)return!1}}}var{abs:rl,atan2:sl,ceil:v2,cos:xc,floor:ps,max:yr,min:h2,PI:gc,sin:wc,sqrt:x2}=Math,il=(e,t)=>x2(e*e+t*t),xo=300,br=.5,Vg=84,oa=v2(Vg/br),$g=.06,jg=.1,yc=.06,p2=.2,Kg=0;function g2(e,t=.02){let{N:o,x0:n,z0:a,cw:r,ch:s,h:i}=e,h=new Float32Array(xo*oa),d=new Float32Array(xo),v=NaN,f=0,p=0,u=0,l=2*gc/xo,b=0,y=!0,E=0,x=new Float64Array(o*o).fill(-9);for(let c=0;c<o-1;c++)for(let L=0;L<o-1;L++){let T=c*o+L;x[T]=h2(i[T],i[T+1],i[T+o],i[T+o+1])}let S=new Float64Array(oa),w=new Float64Array(oa),m=new Int32Array(xo);function g(c){m[c]=E;let L=o-1,T=t+$g,A=xc(u+c*l),R=wc(u+c*l),D=-1/0,N=y,O=0;for(let P=0,W=c*oa;P<oa;P++,W++){let C=S[P],U=ps((v+A*C-n)/r-.5),$=ps((p+R*C-a)/s-.5),V=U<0||$<0||U>=L||$>=L?-9:x[$*o+U];if(V<T)D=-1/0,N=!1;else{let H=(V-jg-f)/w[P];H>D&&(D=H),N&&(O=w[P])}h[W]=D}d[c]=O}function M(c){if(!(c.y<t-.2))return!1;if(rl(c.x-v)+rl(c.y-f)+rl(c.z-p)<yc)return!0;v=c.x,f=c.y,p=c.z,E=++Kg;let L=n+o*r,T=a+o*s;if(b=ps(il(yr(n-v,0,v-L),yr(a-p,0,p-T))/br)*br,y=b<4,u=-gc,l=2*gc/xo,!y){let A=sl((a+T)/2-p,(n+L)/2-v),R=xc(A),D=wc(A),N=0;for(let O of[n-v,L-v])for(let P of[a-p,T-p])N=yr(N,rl(sl(R*P-D*O,R*O+D*P)));u=A-N,l=2*N/(xo-1)}for(let A=0;A<oa;A++)S[A]=b+(A+.5)*br,w[A]=b+(A+1)*br;return!0}function _(c){return c.bank>>1!==E&&(c.bank=E*2+(z(c)?1:0)),(c.bank&1)===1}let k={hides(c){return c.rim>>1!==E&&(c.rim=E*2+(z(c,p2)?1:0)),(c.rim&1)===1}};function z({min:c,max:L},T=0){let A=yr(c.x-v,0,v-L.x),R=yr(c.z-p,0,p-L.z),D=il(A,R)-yc,N=ps((D-b)/br)-2;if(N<0||N>=oa)return!1;let O=(c.x+L.x)/2-v,P=(c.z+L.z)/2-p,W=sl(P,O),C=il(L.x-c.x,L.z-c.z)/2,U=il(O,P);if(U<2*C)return!1;let $=C/x2(U*U-C*C),V=U+C,H=t-f,B=h2(V,V*H/(H+yr(0,c.y-p2-t))+1.5),I=(L.y+T-f+yc)/D,Y=y?W-u:sl(wc(W-u-l*xo/2),xc(W-u-l*xo/2))+l*xo/2,ae=ps((Y-$)/l)-1,ee=v2((Y+$)/l)+1;if(!y&&(ae<0||ee>=xo))return!1;for(let te=ae;te<=ee;te++){let j=(te%xo+xo)%xo;if(m[j]!==E&&g(j),!(h[j*oa+N]>I)||d[j]&&B>d[j]-1)return!1}return!0}return{from:M,hides:_,things:k}}var Xg=.07,w2=.05,Yg=.14,Zg=.05,Qg=.05,y2={x:-9,z:-3,r:13,up:.15},b2={x:29.5,z:-3.1,r:19,up:.08},bc={x:6.5,z:16.5,r:7},_c={x:42.45,z:-12.6,r:7},_2=(e,t,o)=>Math.exp(-((e-o.x)**2+(t-o.z)**2)/(o.r*o.r));function Sc(e,t){let o=Zg+Qg*Jg(e*.35,t*.35)+y2.up*_2(e,t,y2)+b2.up*_2(e,t,b2),n=Math.hypot(e-bc.x,t-bc.z)/bc.r,a=Math.hypot(e-_c.x,t-_c.z)/_c.r;return o*Math.min(1,Math.max(0,(n-.55)/.45))*Math.min(1,Math.max(0,(a-.55)/.45))}var ll=(e,t)=>{let o=Math.sin(e*12.9898+t*78.233)*43758.5453;return o-Math.floor(o)};function Jg(e,t){let o=Math.floor(e),n=Math.floor(t),a=e-o,r=t-n,s=ll(o,n),i=ll(o+1,n),h=ll(o,n+1),d=ll(o+1,n+1),v=a*a*(3-2*a),f=r*r*(3-2*r);return s+(i-s)*v+(h-s)*f+(s-i-h+d)*v*f}function ew({N:e,x0:t,z0:o,cw:n,ch:a,h:r},s){let i=(y,E)=>r[Math.min(e-1,Math.max(0,E))*e+Math.min(e-1,Math.max(0,y))],h=(y,E)=>{let x=(y-t)/n-.5,S=(E-o)/a-.5,w=Math.floor(x),m=Math.floor(S),g=x-w,M=S-m;return(i(w,m)*(1-g)+i(w+1,m)*g)*(1-M)+(i(w,m+1)*(1-g)+i(w+1,m+1)*g)*M},d=[],v=[],f=s+.004,p=(y,E,x)=>{let S=h(y+.35,E)-h(y-.35,E),w=h(y,E+.35)-h(y,E-.35),m=Math.hypot(S,w)||1;S/=m,w/=m;let g=Sc(y,E),M=-S,_=-w,k=Yg*Math.min(1,g/.08),z=x?y-M*k:y+M*w2,c=x?E-_*k:E+_*w2,L=x?s+g-.012:s-Xg;d.push(z,L,c),v.push(x,g)},u=(y,E,x,S)=>{if(Sc(y,E)<.004&&Sc(x,S)<.004)return;let w=[[y,E,0],[x,S,0],[x,S,1],[y,E,0],[x,S,1],[y,E,1]],m=(y+x)/2,g=(E+S)/2,M=h(m+.3,g)-h(m-.3,g),_=h(m,g+.3)-h(m,g-.3),k=(x-y)*_-(S-E)*M;for(let[z,c,L]of k>0?w:[w[0],w[2],w[1],w[3],w[5],w[4]])p(z,c,L)},l=(y,E,x,S,w,m)=>{let g=(f-x)/(m-x);return[y+(S-y)*g,E+(w-E)*g]};for(let y=0;y<e-1;y++)for(let E=0;E<e-1;E++){let x=t+(E+.5)*n,S=o+(y+.5)*a,w=[i(E,y),i(E+1,y),i(E+1,y+1),i(E,y+1)],m=[[x,S],[x+n,S],[x+n,S+a],[x,S+a]],g=w[0]>f|(w[1]>f)<<1|(w[2]>f)<<2|(w[3]>f)<<3;if(g===0||g===15)continue;let M=[];for(let _=0;_<4;_++){let k=(_+1)%4;w[_]>f!=w[k]>f&&M.push(l(m[_][0],m[_][1],w[_],m[k][0],m[k][1],w[k]))}M.length===2?u(M[0][0],M[0][1],M[1][0],M[1][1]):M.length===4&&(u(M[0][0],M[0][1],M[1][0],M[1][1]),u(M[2][0],M[2][1],M[3][0],M[3][1]))}let b=new $e;return b.setAttribute("position",new vt(d,3)),b.setAttribute("lip",new vt(v,2)),b.computeBoundingSphere(),b}var tw=`attribute vec2 lip; varying vec2 vLip; varying vec3 vLipAt;
`,ow=`vLip = lip; vLipAt = (modelMatrix * vec4(transformed, 1.)).xyz;
`,nw=e=>`
  { float s_ = ${e.toFixed(3)}; vec2 w_ = vLipAt.xz;
    float n1 = lipNoise(w_*1.3), n2 = lipNoise(w_*5.1 + 7.), tuft = lipNoise(w_*23. + 3.);
    float y_ = vLipAt.y - s_, top_ = vLip.x;
    vec3 earth = mix(vec3(.200,.185,.088), vec3(.250,.225,.110), n1) * (.94 + .12*n2);
    vec3 grass = mix(vec3(.180,.270,.070), vec3(.225,.315,.085), n2);

    vec3 c = mix(earth, grass, smoothstep(.0, .22, top_ - (.52 + .30*tuft)));

    c *= mix(.80, 1., smoothstep(.0, .03 + .015*n2, y_));
    diffuseColor.rgb = c; }
`,aw=`float lipHash(vec2 p){ return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); }
float lipNoise(vec2 p){ vec2 i = floor(p), f = fract(p), u = f*f*(3. - 2.*f); return mix(mix(lipHash(i), lipHash(i + vec2(1., 0.)), u.x), mix(lipHash(i + vec2(0., 1.)), lipHash(i + 1.), u.x), u.y); }
`;function S2(e,t,o){let n=new ro({color:16777215,side:ut});o&&(n.defines={SHADE_AT_POINTS:1}),n.onBeforeCompile=r=>{let s=ow,i=nw(t);o&&(Object.assign(r.uniforms,{uShMatrix:o.matrix,uShMap:o.map,uShNear:o.near,uShSize:o.size,uShOn:o.on,uShLite:o.lite}),r.vertexShader=`uniform mat4 uShMatrix;
`+ea+r.vertexShader,s+=`{ vec4 s_ = uShMatrix * vec4(vLipAt + vec3(0., .03, 0.), 1.); vShade = pointShade(s_.xyz / s_.w); }
`,i=i.replace("diffuseColor.rgb = c; }","diffuseColor.rgb = c * mix(vec3(.56, .60, .70), vec3(1.), vShade); }"),r.fragmentShader=`varying float vShade;
`+r.fragmentShader),r.vertexShader=tw+r.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
`+s),r.fragmentShader=`varying vec2 vLip; varying vec3 vLipAt;
`+aw+r.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
`+i)},n.customProgramCacheKey=()=>"the shore lip"+(o?", shaded":"");let a=new Te(ew(e,t),n);return a.name="the shore lip",a.frustumCulled=!0,a.matrixAutoUpdate=!1,a.updateMatrix(),a}function rw(e,t){let o=e.index.array,n=o.length/3,a=new Float32Array(n);for(let v=0;v<n;v++)a[v]=t(o[v*3]);let r=4096,s=new Uint32Array(r+1),i=v=>Math.min(r-1,Math.max(0,v*r|0));for(let v=0;v<n;v++)s[i(a[v])+1]++;for(let v=0;v<r;v++)s[v+1]+=s[v];let h=new(e.attributes.position.count>65535?Uint32Array:Uint16Array)(o.length),d=new Float32Array(n);for(let v=0;v<n;v++){let f=s[i(a[v])]++;h[f*3]=o[v*3],h[f*3+1]=o[v*3+1],h[f*3+2]=o[v*3+2],d[f]=a[v]}return e.setIndex(new ye(h,1)),d}var sw=(e,t)=>{let o=0,n=e.length;for(;o<n;){let a=o+n>>1;e[a]>t?n=a:o=a+1}return o*3},vs=(e,t,o)=>{let n=Math.min(Math.max((o-e)/(t-e),0),1);return n*n*(3-2*n)};function E2({keep:e=.76,mirrorKeep:t=.76,scale:o=1,mirrorScale:n=1,far:a=null}){let r={uLeafKeep:{value:e},uLeafScale:{value:o}},s=null,i=null,h=e,d=o,v=null,f=0,p=null;function u(y,E,x=!1,S=null){p=S;let w=y.geometry.index.count;if(v=x?sd(y.geometry,E,e):null,i=v?null:rw(y.geometry,E),s=y,l(h,d),v){let m=null,g=y.geometry;y.onBeforeShadow=()=>{m={...g.drawRange},M0(g,v,h,1,!0)},y.onAfterShadow=()=>{m&&g.setDrawRange(m.start,m.count),m=null}}console.info(`leaf cards: ${w/3} triangles sorted by seed; the main pass draws ${(y.geometry.drawRange.count/w*100).toFixed(0)} %`)}function l(y,E,x=!1){r.uLeafKeep.value=y,r.uLeafScale.value=E,v?M0(s.geometry,v,y,f,x):s&&s.geometry.setDrawRange(0,sw(i,y))}function b(y,E=0){if(f=a?vs(10,17,y)+vs(18,30,y):vs(Math.max(10,.017*E),Math.max(18,.034*E),y)+vs(Math.max(28,.049*E),Math.max(52,.096*E),y),d=o*(1+.15*Math.min(f,1)+.33*Math.max(f-1,0)),a){let x=vs(a.from,a.to,y);h=e+(a.keep-e)*x,d=Math.min(d,1.5)*(1+((a.scale||1)-1)*x)}return h}return{uniforms:r,attach:u,update:b,main:()=>{l(h,d),p&&(p.mesh.visible=p.on,p.on&&s.geometry.setDrawRange(0,0))},mirror:()=>{p&&(p.mesh.visible=!1),l(Math.min(t,h*(t/e)),a?d:n,!0)},keep:e}}var M2=!1;function Wn(e,t=!0){t&&!M2&&(M2=!0,kt({type:"error",message:e}));let o=document.getElementById("loading");o||(o=document.createElement("div"),o.id="loading",document.body.appendChild(o)),o.style.opacity=1,o.classList.add("failed"),o.textContent=e+" ";let n=document.createElement("button");n.textContent="Try again",n.style.font="inherit",n.style.marginLeft="8px",n.addEventListener("click",()=>location.reload()),o.appendChild(n)}function k2(){let e=document.getElementById("loading");return!!e&&e.isConnected&&e.style.opacity!=="0"}function z2(e,t=()=>!1){addEventListener("error",()=>{k2()&&Wn("The island could not load.")}),addEventListener("unhandledrejection",()=>{k2()&&Wn("The island could not load.")}),e.domElement.addEventListener("webglcontextlost",o=>{o.preventDefault(),Wn("The graphics context was lost.",!t())}),e.domElement.addEventListener("webglcontextrestored",()=>{location.reload()})}function L2(e,t=6e3){let o=document.createElement("div");o.textContent=e,Object.assign(o.style,{position:"fixed",left:"50%",bottom:"18px",transform:"translateX(-50%)",color:"#efe9dc",font:"12px ui-monospace, Menlo, monospace",opacity:"0.85",pointerEvents:"none",textShadow:"0 1px 3px rgba(20,20,40,.7)",transition:"opacity .6s"}),document.body.appendChild(o),setTimeout(()=>{o.style.opacity="0",setTimeout(()=>o.remove(),700)},t)}var cw=["walk.json","fire.json","fire.webp","cat.rig.json","catfloor.json","ballfloor.json"];function fw(e,t="./interior/"){let o=n=>fetch(t+n,{priority:"low"}).then(a=>a.ok&&a.arrayBuffer()).catch(()=>{});fetch(t+"cabin.json",{priority:"low"}).then(n=>n.ok?n.json():null).then(n=>{if(n)for(let a of[e&&n.lightmap_phone||n.lightmap,...cw])a&&o(a)}).catch(()=>{})}function T2(e,{phone:t,still:o,off:n,plain:a,ktx2Code:r,withTextures:s,decodeWorkers:i,room:h,letGo:d}){let v=t?2132760:2160296,f,p=!1;e.prefetch=()=>{if(p||o||!window.caches||document.hidden||navigator.connection?.saveData)return;p=!0;let u=yu(t);t&&r().catch(()=>{}),fw(t),d1(),f=caches.open("isola-world").then(async l=>{if(await l.match(u))return null;let b=await fetch(u,{priority:"low"});if(!b.ok)return null;let y=0,x=await(b.body&&typeof TransformStream=="function"?new Response(b.body.pipeThrough(new TransformStream({transform(S,w){y+=S.byteLength,e.state==="loading"&&(e.progress=Math.max(e.progress||0,.55*Math.min(y/v,1))),w.enqueue(S)}}))):b).blob();return x.size!==v?null:(l.put(u,new Response(x)).catch(()=>{}),x)}).catch(()=>null),f.then(()=>setTimeout(()=>{f=null},15e3))},e.load=async()=>{if(e.state!=="idle"||n)return;e.state="loading",e.t0=performance.now();let u=e.T={};e.progress=0;let l=f;f=null;let b,y=a;try{b=i();let E=import("./interior-7MNY3GXH.js");E.catch(()=>{}),t&&(y=await s());let{loadInterior:x}=await E;await x({...h(),approaching:l,loader:y,phone:t,marks:u,onProgress:S=>{e.T===u&&e.state==="loading"&&(e.progress=Math.max(e.progress,S))}}),e.state="ready",window.INTERIOR_READY=!0,console.info(`house: in ${Math.round(performance.now()-e.t0)} ms`),e.pending&&(tn().show("100%",null),window.HOUSE_WALK.enter())}catch(E){e.state="failed",tn().hide(),console.error("the house failed to load",E)}finally{e.pending&&(e.pending=!1,d()),b?.(),y!==a&&y.ktx2Loader.dispose()}}}var cl=8,Ec=6,uw=1.8,mw=14,dw=.36,A2=2.8,hw=.4;function R2({groundY:e,every:t=hw,radius:o=.7,fade:n=A2}){let a=Array.from({length:cl},()=>new et(0,0,-1e4,0)),r={uPart:{value:a},uPartNow:{value:0},uPartOn:{value:1},uPartBox:{value:new et(1,1,-1,-1)}},s=Array.from({length:Ec},()=>({v:new et,who:null,on:!1,age:9,from:0,force:0}));r.uBirdMark={value:s.map(E=>E.v)},r.uBirdMarkBox={value:new et(1e9,1e9,-1e9,-1e9)};let i=-1e9,h=NaN,d=NaN,v=NaN,f=!1;function p(E){if(f)for(let x of s)x.on&&x.who===E&&(x.on=!1,x.age=0,x.from=x.v.z)}function u(E,x,S,w,m=1){if(Math.hypot(x-h,S-d)>mw){p(E);return}let g=null,M=null;for(let k of s)k.who===E&&k.v.z>0&&Math.hypot(k.v.x-x,k.v.y-S)<.3*w&&(!g||k.on)&&(g=k),!k.on&&(!M||k.v.z<M.v.z)&&(M=k);if(g?.on)return;p(E);let _=g||M;_&&(_!==g&&_.v.set(x,S,0,w),_.who=E,_.on=f=!0,_.age=0,_.force=m)}function l(E){let x=r.uBirdMarkBox.value;if(x.set(1e9,1e9,-1e9,-1e9),!!f){f=!1;for(let S of s){S.age+=E;let w=S.v;if(S.on)w.z+=(S.force*(1+.35*Math.exp(-S.age/.15))-w.z)*(1-Math.exp(-E/.065));else{let m=Math.min(1,S.age/uw);w.z=S.from*(1-m*m*(3-2*m))}if(w.z<.002&&!S.on){w.z=0;continue}f=!0,x.x=Math.min(x.x,w.x-w.w),x.y=Math.min(x.y,w.y-w.w),x.z=Math.max(x.z,w.x+w.w),x.w=Math.max(x.w,w.y+w.w)}}}let b=()=>{for(let E of a)E.set(0,0,-1e4,0);i=-1e9};function y(E,x){r.uPartNow.value=x;let S=Math.min(.1,Math.max(0,x-v))||0;if(v=x,Math.hypot(E.x-h,E.z-d)>2.5&&b(),h=E.x,d=E.z,l(S),E.y-e(E.x,E.z)>2.6)a[0].w=0;else{if(x-i>t&&a[0].w>0&&Math.hypot(E.x-a[1].x,E.z-a[1].y)>.05){for(let m=cl-1;m>1;m--)a[m].copy(a[m-1]);a[1].set(E.x,E.z,x,1),i=x}a[0].set(E.x,E.z,x,1)}let w=r.uPartBox.value;w.set(1e9,1e9,-1e9,-1e9);for(let m of a)m.w>0&&x-m.z<n&&(w.x=Math.min(w.x,m.x-o),w.y=Math.min(w.y,m.y-o),w.z=Math.max(w.z,m.x+o),w.w=Math.max(w.w,m.y+o))}return{uniforms:r,update:y,clear:b,tread:u,lift:p,marks:s,on:r.uPartOn}}var fl=(e=.7,t=A2)=>`
uniform vec4 uPart[${cl}]; uniform float uPartNow, uPartOn; uniform vec4 uPartBox, uBirdMark[${Ec}], uBirdMarkBox;
vec2 walkerPush(vec2 xz) {
  if (uPartOn < .5 || any(lessThan(xz, uPartBox.xy)) || any(greaterThan(xz, uPartBox.zw))) return vec2(0.);
  vec2 push = vec2(0.); float best = 0.;
  for (int i = 0; i < ${cl-1}; i++) {
    vec4 a = uPart[i], b = uPart[i + 1];
    if (a.w < .5) continue;
    if (b.w < .5) b = a;
    vec2 ab = b.xy - a.xy; float t = clamp(dot(xz - a.xy, ab) / max(dot(ab, ab), 1e-6), 0., 1.);
    vec2 d = xz - (a.xy + ab * t); float r = length(d);
    float w = (1. - smoothstep(.12, ${e.toFixed(2)}, r)) * (1. - smoothstep(0., ${t.toFixed(2)}, uPartNow - mix(a.z, b.z, t)));
    if (w > best) { best = w; push = (r > 1e-4 ? d / r : vec2(0.)) * w * ${dw.toFixed(2)}; }
  }
  return push;
}
vec2 partPush(vec2 xz) {
  vec2 push = walkerPush(xz);
  if (uPartOn < .5 || any(lessThan(xz, uBirdMarkBox.xy)) || any(greaterThan(xz, uBirdMarkBox.zw))) return push;
  for (int i = 0; i < ${Ec}; i++) { vec4 m = uBirdMark[i]; vec2 d = xz - m.xy; float r = length(d); if (m.z > 0. && r < m.w) push += d / max(r, .004) * m.z * (1. - smoothstep(.22 * m.w, m.w, r)); }
  return push * min(1., 1.25 / max(length(push), 1e-4));
}
`;var D2=3,yt=1,kc={desk:4,phone:4.4},H2={desk:1.45,phone:1.18},zc=(e,t="desk")=>Math.pow(kc[t]/Math.max(e,kc[t]),H2[t]),Mc=26,pw={desk:[[2.4,6],[3.8,5],[6,4],[9,4],[13,3],[18,3],[26,2]],phone:[[2.5,5],[4.4,4],[5.8,3],[7.6,3],[10.5,2],[16,2],[25,2]]},Lc={desk:2600,phone:1650},za=32,N2=8192,go={desk:1200,phone:1e3,near:3.2,far:7.2},W2=.33,B2=(e,t)=>Math.ceil(go[t]*zc(Math.max(0,e-.12),t)/za),vw=(e,t,o)=>Math.ceil(Math.min(t.blades,Math.ceil(Lc[o]*zc(Math.max(0,e-.12),o)))/za),xw=(e,t)=>{let o=Math.min(1,Math.max(0,(e-.12-go.near)/(go.far-go.near)));return Math.ceil(go[t]*Math.min(1,1.6*(1-o*o*(3-2*o)))/za)},gw=e=>pw[e].map(([t,o],n,a)=>{let r=n?a[n-1][0]:0;return{to:t,pairs:o,from:r,blades:Math.ceil(Lc[e]*zc(r,e))}});function P2(e,t,o,n=320){let a=new Uint16Array(n*n*4),r=Nr.toHalfFloat;for(let i=0,h=0;i<n;i++)for(let d=0;d<n;d++){let v=e.x+(d+.5)/n*e.z,f=e.y+(i+.5)/n*e.w,p=t(v,f);a[h++]=r(p),a[h++]=r(p>-.06?Math.max(-.5,Math.min(1,o(v,f))):-.5),a[h++]=r(iu(v,f)[0]),a[h++]=r(lu(v,f))}let s=new Do(a,n,n,pn,Qo);return s.magFilter=s.minFilter=no,s.generateMipmaps=!1,s.needsUpdate=!0,s.name="turf-map",s}var ww={x:[3.04,6.36],z:[.8,1.62]},yw={x:[.44,1.3],z:[.8,1.35]},bw=`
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

  // blades in five stand loose, and the rest belong to one of the square's ${Mc} tufts, which lie anywhere, over its edge too: a few broad and full, most small.
  ivec2 plot=ivec2(aSquare.xy); vec3 h=lots(ivec3(n,plot)), g=lots(ivec3(n,plot)+ivec3(0,911,377));
  int whose=int(g.x*g.x*${Mc}.); vec3 tuft=lots(ivec3(whose,plot)+ivec3(5003,0,0)), t2=lots(ivec3(whose,plot)+ivec3(7001,0,0));
  vec2 heart=aSquare.xy+fract(aSquare.z*1.37+(float(whose)+1.)*vec2(.7548776662,.5698402910))+.34*(t2.xy-.5), from; float wide=mix(.135,.040,sqrt(float(whose)/${Mc}.))*(.6+.8*t2.z), turn=6.2831853*g.y;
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
  if(in_>-.40){ vec2 cell_=(root-uWalkStoneBox.xy)/${ai.toFixed(2)}-.5; for(int k_=0;k_<4;k_++){ vec2 c_=floor(cell_)+vec2(k_-2*(k_/2),k_/2)+.5; vec4 st_=texture2D(uWalkStones,c_*${ai.toFixed(2)}/uWalkStoneBox.zw); if(st_.b>0.){ vec2 o_=root-uWalkStoneBox.xy-c_*${ai.toFixed(2)}-(st_.rg*2.-1.)*${mu.toFixed(2)}; float r_=st_.b*${du.toFixed(2)}, d_=length(o_); if(d_<r_+.010)return; float p_=1.-smoothstep(r_,r_+.34,d_); nigh_=max(nigh_,1.-smoothstep(r_*1.3,r_+.34,d_)); if(p_>rock_){ rock_=p_; away_=o_/max(d_,1e-4); } } } }


  float hang_=in_>-.36?smoothstep(.56,.72,gpNoise(root*.85+131.)+.10*(gpNoise(root*3.1+17.)-.5))*(1.-nigh_):0.;
  float verge_=0., step_=0.; if(in_>-.36){ verge_=vergeAt(root,in_); if(verge_>.01&&vergeBare(root,verge_)>.61-.16*h.y)return; step_=smoothstep(-.25,.015,in_+.09*(gpNoise(root*2.7+61.)-.5)); if(h.z>1.-.10*step_*step_*(1.-hang_))return; held=mix(1.,mix(.33,.92,hang_),step_)*(.80+.40*tuft.y); sink=-.022*smoothstep(.45,1.,verge_); }
  else if(worn>.002){ held=max(held,.70*(.80+.40*tuft.y)); sink=0.; }


  float lip_=turfLip(root,soil.r), fr_=(1.-smoothstep(.45,.70,soil.r))*smoothstep(-.12,-.40,in_)*(1.-smoothstep(.05,1.30,max(0.,(.5-groundMask(coastPoint(root)).a)*16.)+.50*(gpNoise(root*1.3+41.)-.5)+.20*(gpNoise(root*4.3+5.)-.5)));
  fr_*=1.-smoothstep(.72,.98,lip_);
  if(fr_>.01&&(t2.y<.55*fr_*fr_||h.z<.38*fr_))return;
  float rim=turfRim(root,soil.r,tuft.y); if(rim<.05&&(lip_<.16||in_>-.40||h.z<.62+.34*smoothstep(.46,.16,lip_)))return;

  float mass=turfMass(stand,.10);
  float day_=greenSun(stand); mass=mix(mass,1.,.82*day_);

  

  float swell=soil.b, hill=sceneTurfHill(root);
  float L=(.150+.120*h.x*h.x+.02*h.y)*(.76+.46*swell)*mix(.86,1.12,hill)*(.80+.42*smoothstep(.30,.72,gpNoise(root*1.7+13.)))*held*(1.-.12*over_)*smoothstep(.0,.07,soil.g)*mix(mix(.46,1.16,tuft.x*tuft.x),1.,smoothstep(.10,.42,soil.g))*mix(.94,1.,smoothstep(.05,.36,soil.r))*mix(.86,1.06,rim*(2.-rim));

  vec2 home_=vec2(.6436*root.x-.7654*(root.y+1.),.7654*root.x+.6436*(root.y+1.)); float bank_=max(${[ww,yw].map(({x:e,z:t})=>`min(min(home_.x-(${e[0].toFixed(2)}),${e[1].toFixed(2)}-home_.x),min(${t[1].toFixed(2)}-home_.y,home_.y-${(t[0]-.4).toFixed(2)}))`)});
  L*=1.-.57*smoothstep(0.,.17,bank_+.07*(t2.y-.5));
  L*=mix(.90,1.,mass);
  L*=mix(1.,.30+.32*tuft.x,fr_*(2.-fr_));
  L*=mix(.42+.30*tuft.x,1.,smoothstep(.50,.76,lip_));
  L*=1.-.62*rock_*(.5+.5*rock_);

  float ramp_=in_>-.85?smoothstep(.02,-.75,in_+.16*(gpNoise(root*2.1+77.)-.5)):1.; L*=mix(.30+.12*h.y,1.,ramp_*ramp_*(3.-2.*ramp_));
  float wk_=in_>-.45?wornBand(root):0.; if(h.x>1.-.40*wk_)return; L*=1.-.50*wk_;
  if(low){ sink=0.; L=mix(.070,.120,h.x)*smoothstep(0.,.07,soil.g)*mix(.62,1.,min(held,1.))*rim*(2.-rim); }

  if(L<(1.-.55*step_)*mix(mix(.045,.022,smoothstep(.55,.95,rim)),.012,smoothstep(.06,.14,soil.r)))return;
  L=mix(L,min(L,.095+.045*h.y),step_*step_*(1.-hang_));


  vec4 foot_=projectionMatrix*viewMatrix*vec4(root.x,soil.r+sink,root.y,1.); float far_=2.6*L+.12; vec2 out2_=abs(foot_.xy)-foot_.w-far_*(1.+vec2(length(vec2(projectionMatrix[0][0],projectionMatrix[2][0])),length(vec2(projectionMatrix[1][1],projectionMatrix[2][1]))));
  if(max(out2_.x,out2_.y)>0.)return;

  float a=${cu.toFixed(3)}+.42*sin(.21*root.x+.13*root.y)+.30*sin(.37*root.y-.16*root.x+1.7)+2.6*(h.z-.5)+.9*(gpNoise(root*.9+41.)-.5); vec2 own=vec2(cos(a),sin(a)), out_=from/max(length(from),.001), way=normalize(own+.22*out_*smoothstep(.0,.05,length(from))+.001);
  float bend=.16+.44*h.y*h.y;

  if(over_>0.){ way=normalize(mix(way,off_,.30*over_)+.001); bend*=1.-.35*over_; bend+=.50*step_*h.x; way=normalize(mix(way,off_,.55*step_)+.001); }


  if(rock_>.01){ way=normalize(mix(way,away_,.85*rock_)+.001); bend=mix(bend,.85+.45*h.y,rock_); }
  if(hang_>.01&&over_>0.){ float near_=smoothstep(-.30,-.03,in_)*hang_; way=normalize(mix(way,off_,.85*near_)+.001); bend=mix(bend,.62+.38*h.y,near_); }


  float lay_=0.; if(over_>0.&&in_>-.355){ float lean_=smoothstep(-.30,-.02,in_)*(1.-hang_)*(1.-nigh_); way=normalize(mix(way,off_,.45*lean_)+.001); bend=mix(bend,.30+.26*h.y,lean_); }

  if(soil.g<.34){ vec2 e=vec2(.16,0.), free=vec2(texture2D(uTurf,(root+e.xy-uGroundBox.xy)/uGroundBox.zw).g,texture2D(uTurf,(root+e.yx-uGroundBox.xy)/uGroundBox.zw).g)-soil.g; float near_=1.-smoothstep(.12,.34,soil.g); way=normalize(mix(way,free/max(length(free),1e-4),.80*near_)+.001); }

  if(lip_<.80&&lip_>.30&&tuft.y>.42){ float a0_=groundMask(coastPoint(root)).a; vec2 g_=vec2(groundMask(coastPoint(root+vec2(.12,0.))).a,groundMask(coastPoint(root+vec2(0.,.12))).a)-a0_;
    float e_=(1.-smoothstep(.50,.80,lip_))*smoothstep(.42,.70,tuft.y); if(dot(g_,g_)>1e-6){ way=normalize(mix(way,-normalize(g_),.80*e_)+.001); bend=mix(bend,.62+.38*h.y,.75*e_); } }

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
  c*=1.-(1.-smoothstep(.04,.34,soil.g))*(.30-.20*t)*mix(.6,1.,mass);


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

  c*=mix(vec3(1.),vec3(1.10,.89,1.16),.55*(1.-min(lit,mass))*byDay()*smoothstep(.2,.9,t));

  { float n_=fullNight(uHourAt), l_=dot(c,vec3(.2126,.7152,.0722)); c*=mix(1.,mix(.70,1.30,smoothstep(.15,1.,t)),n_); c=mix(c,l_*vec3(.70,1.00,1.30)*1.25,n_*.40*smoothstep(.55,1.,t)); }

  { float ls_=(1.-byDay())*(1.-fullNight(uHourAt))*max(1.-min(lit,mass),atDusk(uHourAt)), l_=dot(c,vec3(.2126,.7152,.0722)); c*=mix(1.,mix(.70,1.42,smoothstep(.10,1.,t)),ls_); c*=mix(vec3(1.),vec3(1.05,.92,1.14),.55*ls_); c=mix(c,l_*vec3(.92,.94,1.22)*1.40,.38*ls_*smoothstep(.55,1.,t)); }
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
`,_w=`
varying vec3 vC; varying float vAcross;
void main(){
  gl_FragColor=vec4(vC*(1.-.10*smoothstep(-.35,.35,-vAcross)),1.);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}
`,Sw=[],ul=[],Ew=(e,t)=>e.d<t.d?-1:e.d>t.d?1:0;function Mw(e,t,o,n,a){for(let r=0;r<e.length;r++){let{normal:s,constant:i}=e[r];if(!(s.x*(t+(s.x>0?yt+.35:-.35))+s.y*(s.y>0?a+.35:n)+s.z*(o+(s.z>0?yt+.35:-.35))+i>0))return!1}return!0}function kw(e,t){let o=e.image.width,n=e.image.data,a=Nr.fromHalfFloat,r=u=>Math.floor((t.x+(u+.5)/o*t.z)/yt),s=u=>Math.floor((t.y+(u+.5)/o*t.w)/yt),i=r(0),h=s(0),d=r(o-1)-i+1,v=s(o-1)-h+1,f=new Float64Array(d*v).fill(1/0),p=new Float64Array(d*v).fill(-1/0);for(let u=0;u<o;u++)for(let l=0;l<o;l++){let b=(u*o+l)*4,y=a(n[b]);if(a(n[b+1])<=0||y<.05)continue;let E=(r(l)-i)*v+s(u)-h;f[E]=Math.min(f[E],y),p[E]=Math.max(p[E],y)}return{a:i,c:h,w:d,h:v,low:f,high:p}}function zw(e,t,o,n,a){let{a:r,c:s,w:i,h,low:d,high:v}=n,f=o.at(-1).to,p=0,u=Math.max(r,Math.floor((e.x-f)/yt)),l=Math.min(r+i-1,Math.floor((e.x+f)/yt)),b=Math.max(s,Math.floor((e.z-f)/yt)),y=Math.min(s+h-1,Math.floor((e.z+f)/yt));for(let E=u;E<=l;E++)for(let x=b;x<=y;x++){let S=E*yt,w=x*yt,m=Math.max(S-e.x,0,e.x-S-yt),g=Math.max(w-e.z,0,e.z-w-yt);if(m*m+g*g>f*f*1.0001)continue;let M=(E-r)*h+x-s,_=d[M],k=v[M];if(k<_)continue;let z=Math.max(_-e.y,0,e.y-k),c=Math.sqrt(m*m+z*z+g*g);if(c>=f||t&&!Mw(t,S,w,_,k))continue;let L=Sw[p]||={x:.5,z:.5,d:.5,level:0},T=0;for(;T<o.length&&!(c<o[T].to);)T++;L.x=S,L.z=w,L.d=c,L.level=T,ul[p++]=L}ul.length=p,ul.sort(Ew);for(let E=0;E<p;E++)a(ul[E]);return p}var Lw=(e,{from:t,to:o})=>{let n=Math.max(t,.4*o),a=Math.min(1,Math.max(0,(e-n)/(.99*o-n)));return a*a*(3-2*a)};function Tw(e,t,o){let n=new Uint8Array(e.w*e.h),{width:a,height:r,data:s}=t?.image||{};if(!s||!o)return n;for(let i=0,h=2;i<r;i++)for(let d=0;d<a;d++,h+=4){let v=(s[h]/255-.5)*2*su;if(v<-W2||v>.06)continue;let f=Math.floor((o.x+(d+.5)/a*o.z)/yt)-e.a,p=Math.floor((o.y+(i+.5)/r*o.w)/yt)-e.c;f>=0&&p>=0&&f<e.w&&p<e.h&&(n[f*e.h+p]=1)}return n}function O2(e,t,o,n){t.uTurf.value=o;let a=gw(e),r=new ua,s=new Le,i=new $t,h=new Me;r.name="fine_turf";let d=new Et({side:ut,defines:{SHADE_AT_POINTS:1,LOW_FROM:N2,LOW_MOST:go[e].toFixed(1),LOW_NEAR:go.near.toFixed(1),LOW_FAR:go.far.toFixed(1),EDGE_IN:W2.toFixed(2),TURF_FALL:H2[e].toFixed(3),DAY_REACH:e==="phone"?".55":".68",...e==="phone"?{EASED:1}:{}},vertexShader:jn+yn+ei+fl()+ea+rh+Bi+bw,fragmentShader:_w,uniforms:{...t,uMost:{value:Lc[e]},uReach:{value:a.at(-1).to},uFull:{value:kc[e]},uPx:{value:.001}}});d.name="fine turf";let v=kw(o,n),f=(w,m)=>(Math.round(w/yt)-v.a)*v.h+Math.round(m/yt)-v.c,p=Tw(v,t.uTread?.value,t.uTreadFrame?.value),u=p.reduce((w,m)=>w+m,0),l=[...a,{from:0,to:go.far,pairs:e==="phone"?2:3,blades:go[e]}].map((w,m)=>{let g=new t1,M=m<a.length?a[m+1]:null,_=w.pairs+(M&&M.pairs<w.pairs?10*M.pairs:0),k=[],z=[],c=Math.ceil(w.blades/za)*Math.ceil(Math.PI*((w.to/yt+1.5)**2-Math.max(0,w.from/yt-1)**2))+(m<a.length?0:u*B2(go.far,e));for(let A=0,R=0;A<za;A++,R+=w.pairs*2)for(let D=0;D<w.pairs;D++)k.push(D,-1,_,D,1,_),D&&(z.push(R+D*2-2,R+D*2-1,R+D*2),D<w.pairs-1&&z.push(R+D*2-1,R+D*2+1,R+D*2));g.setAttribute("position",new vt(k,3)),g.setIndex(z);let L=new Kf(new Float32Array(c*4),4);L.setUsage(Os),g.setAttribute("aSquare",L),g.instanceCount=0;let T=new Te(g,d);return T.name="fine_turf",T.frustumCulled=T.castShadow=T.matrixAutoUpdate=!1,T.raycast=()=>{},T.renderOrder=-1,T.layers.set(D2),r.add(T),{m:T,g,squares:L,most:c,count:0}}),b=()=>{for(let w of l)w.m.visible=w.count>0,w.g.instanceCount=w.count,w.count&&(w.squares.clearUpdateRanges(),w.squares.addUpdateRange(0,w.count*4),w.squares.needsUpdate=!0)},y=({x:w,z:m,d:g,level:M})=>{let _=l[M],k=Math.sin(w*12.9898+m*78.233)*43758.5453,z=_.squares.array,c=.99*Lw(g,a[M]);for(let T=0,A=Math.min(vw(g,a[M],e),_.most-_.count);T<A;T++){let R=_.count++*4;z[R]=w,z[R+1]=m,z[R+2]=k-Math.floor(k),z[R+3]=T*za+c}let L=p[f(w,m)];if(L||g<go.far){let T=l.at(-1),A=T.squares.array,R=Math.max(g<go.far?xw(g,e):0,L?B2(g,e):0);for(let D=0,N=Math.min(R,T.most-T.count);D<N;D++){let O=T.count++*4;A[O]=w,A[O+1]=m,A[O+2]=k-Math.floor(k),A[O+3]=N2+D*za}}},E=new Map,x=(w,m)=>{let g=f(w,m),M=E.get(g);return M||E.set(g,M=new tt(new K(w-.35,v.low[g]-.05,m-.35),new K(w+yt+.35,v.high[g]+.5,m+yt+.35))),M},S={group:r,levels:a,material:d,on:!0,squares:0,update(w,m){if(r.visible=S.on&&w.position.y<24,!!r.visible){w.layers.enable(D2),w.updateMatrixWorld(),i.setFromProjectionMatrix(s.multiplyMatrices(w.projectionMatrix,w.matrixWorldInverse)),m.getDrawingBufferSize(h),d.uniforms.uPx.value=2/(w.projectionMatrix.elements[5]*h.y);for(let g of l)g.count=0;S.squares=zw(w.position,i.planes,a,v,y),b()}},cut(w){if(!w||!r.visible)return;let m=NaN,g=NaN,M=!1;S.squares=0;for(let _ of l){let k=_.squares.array,z=0;m=NaN;for(let c=0;c<_.count;c++){let L=c*4;(k[L]!==m||k[L+1]!==g)&&(m=k[L],g=k[L+1],M=w.hides(x(m,g)),!M&&_!==l.at(-1)&&S.squares++),!M&&(z!==c&&k.copyWithin(z*4,L,L+4),z++)}_.count=z}b()}};return S}function Aw(e){let t={},o=[];for(let[n,[a,r,s]]of Object.entries($p)){let i=a*r,h=s==="b",d=new Uint8Array((h?e.nb:e.nv)*i);o.push({name:n,dst:d,stride:i,blade:h}),t[n]=d.buffer}return{views:t,put(n,a){let r=e.segments[n];for(let{name:s,dst:i,stride:h,blade:d}of o)i.set(new Uint8Array(a[s]),(d?r.b0:r.v0)*h)}}}var C2=e=>e&&{rans:e.rans.slice(),bits:e.bits.slice()};async function Rw(e,t,{workerUrl:o,workers:n=4,twins:a=!1}={}){let r=Up(e),s=r.segments,i=Math.min(s.length,n),h=Aw(r),d=async()=>{let p=Gp(dc(r,e));for(let[u,l]of s.entries()){await new Promise(E=>setTimeout(E,0));let{a:b,b:y}=mc(r,e,t,l);h.put(u,Vp(p,r.params,l,b,y,a))}return{header:r,views:h.views}};if(!o||i<1||typeof Worker>"u")return d();let v=[],f;try{await new Promise((p,u)=>{let l=0,b=0;f=ii(15,()=>u(new Error("the workers say nothing")));let y=E=>{if(l>=s.length)return;let x=l++,{a:S,b:w}=mc(r,e,t,s[x]),m={i:x,seg:s[x],params:r.params,twins:a,a:C2(S),b:C2(w)};E.tables||(m.tables=dc(r,e).slice(),E.tables=!0),E.postMessage(m,[m.a.rans.buffer,m.a.bits.buffer,...m.b?[m.b.rans.buffer,m.b.bits.buffer]:[],...m.tables?[m.tables.buffer]:[]])};for(let E=0;E<i;E++){let x=new Worker(o,{type:"module"});x.onmessage=({data:S})=>{if(f.heard(),S.error){u(new Error("meadow worker: "+S.error));return}try{h.put(S.i,S.views)}catch(w){u(w);return}++b===s.length?p():y(x)},x.onerror=S=>u(S.error||new Error("meadow worker: "+(S.message||"failed to start"))),v.push(x),y(x)}})}catch(p){return console.warn("meadow: decoding on the main thread ("+p.message+")"),d()}finally{f?.end();for(let p of v)p.terminate()}return{header:r,views:h.views}}var ml=class{constructor(t,o){this.name=uc,this.parser=t,this.opts=o,this.decoded=null,this.ms=0}loadBufferView(t){let o=this.parser.json.bufferViews[t].extensions?.[uc];return o?(this.decoded||(this.decoded=this.parser.getDependency("buffer",o.buffer).then(n=>{let a=performance.now();return Rw(n,this.opts.rest,this.opts).then(r=>(this.ms=performance.now()-a,r))})),this.decoded.then(n=>n.views[o.stream])):null}};var na=e=>+(e/1048576).toFixed(1),dl="isola-visit";function F2(e){let t=e.isInterleavedBufferAttribute?e.data:e;return t.array?t.array.BYTES_PER_ELEMENT:t.userData&&t.userData.bpe||(e.normalized?2:4)}function Dw(e){let t=new Set,o=0,n={};return e.traverse(a=>{if(!a.isMesh||!a.geometry)return;let r=a.geometry,s=0;for(let h of Object.values(r.attributes)){let d=h.isInterleavedBufferAttribute?h.data:h;t.has(d)||(t.add(d),s+=(h.isInterleavedBufferAttribute?d.stride*d.count:h.count*h.itemSize)*F2(h))}r.index&&!t.has(r.index)&&(t.add(r.index),s+=r.index.count*F2(r.index)),o+=s;let i=a.name.replace(/_c\d+(_c\d+)?$/,"")||a.material&&a.material.name||"?";n[i]=(n[i]||0)+s}),{bytes:o,by:n}}function Nw(e,t=[]){let o=new Set,n=0,a=[],r=s=>{if(!s||!s.isTexture||s.isRenderTargetTexture||o.has(s)||!s.image)return;o.add(s);let i=s.image,h=i.width||0,d=i.height||0;if(!h||!d)return;let v=h*d*(s.isCompressedTexture?1:4)*(s.generateMipmaps||s.isCompressedTexture&&s.mipmaps&&s.mipmaps.length>1?4/3:1);n+=v,a.push({name:s.name||(i.src||"").split("/").pop().replace(/\?.*$/,"")||"unnamed",w:h,h:d,mb:na(v)})};e.traverse(s=>{let i=s.material?[].concat(s.material):[];for(let h of i){for(let d of["map","alphaMap","emissiveMap","normalMap","roughnessMap"])r(h[d]);if(h.uniforms)for(let d of Object.values(h.uniforms))r(d&&d.value)}});for(let s of t)r(s);return a.sort((s,i)=>i.mb-s.mb),{bytes:n,list:a}}function I2(e){let{renderer:t,scene:o}=e,n=[],a=!1,r=null;try{let d=localStorage.getItem(dl);(d==="loading"||d==="ready")&&(r="died while "+d),localStorage.setItem(dl,"loading")}catch{}addEventListener("pagehide",()=>{try{localStorage.setItem(dl,"left")}catch{}});let s=null,i=-1e9,h=(d=!0)=>{let v=performance.now();(d||!s||v-i>1e4)&&(s={geo:Dw(o),tex:Nw(o,e.extraTextures||[])},i=v);let{geo:f,tex:p}=s,u=(e.targets?e.targets():[]).map(m=>({...m,mb:na(m.w*m.h*m.bpp)})),l=+u.reduce((m,g)=>m+g.mb,0).toFixed(1),b=n.slice().sort((m,g)=>m-g),y=b.length?{median:+b[b.length>>1].toFixed(1),p90:+b[Math.floor(b.length*.9)].toFixed(1),n:b.length}:null,E=performance.memory?na(performance.memory.usedJSHeapSize):null,x=e.load?e.load():{},S=m=>x[m]===void 0?null:Math.round(x[m]-x.t0),w=t.domElement;return{build:e.build,ua:navigator.userAgent,tier:e.tier?e.tier():null,dpr:+t.getPixelRatio().toFixed(2),canvas:[w.width,w.height],css:[innerWidth,innerHeight],geometryMB:na(f.bytes),geometryBy:Object.fromEntries(Object.entries(f.by).sort((m,g)=>g[1]-m[1]).slice(0,12).map(([m,g])=>[m,na(g)])),texturesMB:na(p.bytes),textures:p.list.slice(0,12),targetsMB:l,targets:u,totalMB:+(na(f.bytes)+na(p.bytes)+l+(E||0)).toFixed(0),heapMB:E,frame:y,programs:(t.info.programs||[]).length,load:{fetched:S("fetched"),parsed:S("parsed"),meadow:S("meadow"),visited:S("visited"),ready:S("ready"),meadowFetched:S("meadowFetched"),meadowReady:S("meadowReady")},ready:a,lastVisit:r}};return window.STATS=()=>h(!0),e.overlay&&Re(()=>import("./stats-overlay-NGD5EA46.js"),"the numbers").then(({drawStats:d})=>d(h)),{frame(d){d>0&&d<500&&(n.push(d),n.length>240&&n.shift())},ready(){a=!0;try{localStorage.setItem(dl,"ready")}catch{}},snapshot:h}}var _r=.3,Bw=.03,Hw=16,q2=1.1,Ww=6.5,G2=.35,Pw=.25,Ow=.3,Cw=.7,V2=.7,$2=1.3,Fw=1.5,Tc=.25,Iw=[2,3],qw=.1,U2=.62,Gw=4;function j2({camera:e,grid:t,eye:o=1.8,pad:n=Cw}){let a={grid:t,boxes:[],lines:[],trunk:null,eye:o,pad:n,room:1,close:!1,hold:!1,rise:0,slope:0,stood:0,left:NaN,since:9};function r(m){let M=m.geometry.attributes.position;m.updateWorldMatrix(!0,!1);let _=new K,k=new tt().setFromObject(m),z={N:112,x0:k.min.x,z0:k.min.z,cw:(k.max.x-k.min.x)/112,ch:(k.max.z-k.min.z)/112,h:new Float32Array(12544).fill(-1e9)};for(let c=0;c<M.count;c++){_.fromBufferAttribute(M,c).applyMatrix4(m.matrixWorld);let L=Math.min(111,Math.max(0,Math.floor((_.x-z.x0)/z.cw))),A=Math.min(111,Math.max(0,Math.floor((_.z-z.z0)/z.ch)))*112+L;_.y>z.h[A]&&(z.h[A]=_.y)}for(let c=0;c<6;c++){let L=z.h.slice();for(let T=0;T<112;T++)for(let A=0;A<112;A++){let R=T*112+A;if(L[R]>-1e8)continue;let D=-1e9;for(let[N,O]of[[1,0],[-1,0],[0,1],[0,-1]]){let P=A+N,W=T+O;if(P<0||W<0||P>=112||W>=112)continue;let C=L[W*112+P];C>D&&(D=C)}D>-1e8&&(z.h[R]=D)}}for(let c=0;c<12544;c++)z.h[c]<-1e8&&(z.h[c]=0);a.grid=z}function s(m,g){let M=a.grid;if(!M)return 0;let _=(m-M.x0)/M.cw-.5,k=(g-M.z0)/M.ch-.5;if(_<-1||k<-1||_>M.N||k>M.N)return 0;let z=Math.min(M.N-2,Math.max(0,Math.floor(_))),c=Math.min(M.N-2,Math.max(0,Math.floor(k))),L=Math.min(1,Math.max(0,_-z)),T=Math.min(1,Math.max(0,k-c)),A=M.h,R=M.N,D=A[c*R+z]*(1-L)+A[c*R+z+1]*L,N=A[(c+1)*R+z]*(1-L)+A[(c+1)*R+z+1]*L;return D*(1-T)+N*T}let i=new K,h=new K;function d(m,g,M){m.updateWorldMatrix(!0,!1),m.geometry.computeBoundingBox();let _=new K;m.matrixWorld.decompose(new K,new It,_);let k=m.geometry.boundingBox.clone();k.min.x-=g/_.x,k.max.x+=g/_.x,k.min.y-=g/_.y,k.max.y+=g/_.y,k.min.z-=g/_.z,k.max.z+=g/_.z,a.boxes.push({mat:m.matrixWorld.clone(),inv:m.matrixWorld.clone().invert(),bb:k,tag:M})}function v(m,g,M=[]){m.updateWorldMatrix(!0,!1);let _=m.geometry.attributes.position,k=new K,z=[],c=0,L=0,T=-1e9;for(let U=0;U<_.count;U+=Math.max(1,Math.floor(_.count/2e3)))k.fromBufferAttribute(_,U).applyMatrix4(m.matrixWorld),z.push([k.x,k.z]),c+=k.x,L+=k.z,T=Math.max(T,k.y);c/=z.length,L/=z.length;let A=0,R=0,D=0;for(let[U,$]of z)A+=(U-c)**2,R+=(U-c)*($-L),D+=($-L)**2;let N=.5*Math.atan2(2*R,A-D),O=Math.cos(N),P=Math.sin(N),W=1e9,C=-1e9;for(let[U,$]of z){let V=(U-c)*O+($-L)*P;W=Math.min(W,V),C=Math.max(C,V)}a.lines.push({ax:c+O*W,az:L+P*W,bx:c+O*C,bz:L+P*C,r:g,top:T+g,gaps:M.map(([U,$])=>(U-c)*O+($-L)*P-W),long:C-W})}let f={r:0,slope:0,to:0};function p(m,g){let M=1e9;for(let z of m.gaps)Math.abs(z-g)<Math.abs(M)&&(M=z-g);let _=Math.abs(M),k=Math.min(1,Math.max(0,(_-qw)/U2));return f.r=m.r*k*k*(3-2*k),f.slope=m.r*6*k*(1-k)/U2,f.to=_>1e8||_<.02?0:Math.sign(M),f}function u(m,g){let M=m.dot(g);M<0&&m.addScaledVector(g,-M)}function l(m){let g=1e9;for(let _ of a.boxes)g=Math.min(g,_.bb.clampPoint(i.copy(m).applyMatrix4(_.inv),i).applyMatrix4(_.mat).distanceTo(m));for(let _ of a.lines){let k=_.bx-_.ax,z=_.bz-_.az,c=Math.min(1,Math.max(0,((m.x-_.ax)*k+(m.z-_.az)*z)/(k*k+z*z||1)));g=Math.min(g,Math.hypot(Math.max(0,Math.hypot(m.x-_.ax-c*k,m.z-_.az-c*z)-_.r),Math.max(0,m.y-_.top)))}let M=a.trunk;return M&&(g=Math.min(g,Math.hypot(Math.max(0,Math.hypot(m.x-M.x,m.z-M.z)-M.r),Math.max(0,m.y-M.top)))),g}function b(m,g,M){if(!M)for(let k of a.boxes){if(i.copy(m).applyMatrix4(k.inv),!k.bb.containsPoint(i))continue;let z=[i.x-k.bb.min.x,k.bb.max.x-i.x,1/0,k.bb.max.y-i.y,i.z-k.bb.min.z,k.bb.max.z-i.z],c=0;for(let L=1;L<6;L++)z[L]<z[c]&&(c=L);c===0?i.x=k.bb.min.x:c===1?i.x=k.bb.max.x:c===3?i.y=k.bb.max.y:c===4?i.z=k.bb.min.z:i.z=k.bb.max.z,m.copy(i.applyMatrix4(k.mat)),g&&(h.set(c===0?-1:c===1?1:0,c===3?1:0,c===4?-1:c===5?1:0).transformDirection(k.mat),u(g,h))}for(let k of a.lines){if(m.y>k.top)continue;let z=k.bx-k.ax,c=k.bz-k.az,L=z*z+c*c||1,T=Math.min(1,Math.max(0,((m.x-k.ax)*z+(m.z-k.az)*c)/L)),A=m.x-(k.ax+T*z),R=m.z-(k.az+T*c),D=Math.hypot(A,R),N=k.gaps?.length?p(k,T*k.long):(f.r=k.r,f.slope=f.to=0,f);if(D<N.r){let O=N.r/Math.max(D,1e-4);if(m.x=k.ax+T*z+A*O,m.z=k.az+T*c+R*O,g&&D>1e-4){let P=z/k.long*N.to,W=c/k.long*N.to,C=1/Math.hypot(1,N.slope),U=Math.min(0,g.x*A/D+g.z*R/D);u(g,h.set((A/D+P*N.slope)*C,0,(R/D+W*N.slope)*C)),g.x-=P*U*.8,g.z-=W*U*.8}}}let _=a.trunk;if(_&&m.y<_.top){let k=m.x-_.x,z=m.z-_.z,c=Math.hypot(k,z);if(c<_.r){let L=_.r/Math.max(c,1e-4);m.x=_.x+k*L,m.z=_.z+z*L,g&&c>1e-4&&u(g,h.set(k/c,0,z/c))}}}let y=new K;function E(m,g=!1,M=1/60){let _=e.position,k=Math.hypot(m.x,m.z);if(k<1e-6)return;let z=k*_r,c=m.x/k,L=m.z/k,T=Math.max(1,Math.ceil(z/.2)),A=0;for(let P=1;P<=T&&!A;P++){let W=z*P/T;y.set(_.x+c*W,_.y,_.z+L*W),b(y,null,g),Math.abs(y.x-_.x-c*W)+Math.abs(y.z-_.z-L*W)>1e-5&&(A=W)}if(!A)return;if(A<z){let P=y.x,W=y.z;y.set(_.x+m.x*_r,_.y,_.z+m.z*_r),b(y,null,g),(y.x-_.x)*c+(y.z-_.z)*L>(P-_.x)*c+(W-_.z)*L+.01&&y.set(P,_.y,W)}let R=y.x-_.x,D=y.z-_.z,N=Math.hypot(R,D);if(N>1e-9){let P=(N+Bw)/N;R*=P,D*=P}if(Math.hypot(R,D)/_r<k){let P=1-Math.exp(-Hw*M);m.x+=(R/_r-m.x)*P,m.z+=(D/_r-m.z)*P}}function x(m,g=!1,M=1/60){let _=e.position;if(b(_,m,g),g){let D=w(_.x,_.z)+a.eye,N=D-a.stood,O=M>0&&Math.abs(N)<.5;a.slope=O?a.slope+(N/M-a.slope)*(1-Math.exp(-12*M)):0,a.rise=O&&Number.isFinite(a.left)?(_.y-a.left)/M-a.slope:0,a.stood=D,a.left=_.y,a.since=0;return}let k=l(_);a.close=k<Iw[a.close?1:0];let z=a.close?Math.min(e.near,Tc):a.was&&!a.hold?Fw:e.near;a.was=a.close,z!==e.near&&(e.near=z,e.updateProjectionMatrix());let c=Math.max(0,s(_.x,_.z))+a.eye;if(!m){_.y<c&&(_.y=c),a.stood=NaN;return}let L=w(_.x,_.z)+a.eye,T=_.y-L,A=m.y>Math.max(Pw,Ow*Math.hypot(m.x,m.z)),R=L-a.stood;if(a.stood=L,M>0&&(a.slope+=((Math.abs(R)<.5?R/M:0)-a.slope)*(1-Math.exp(-12*M))),!A&&T<q2&&M>0){let D=Math.abs(R)<.5&&Math.abs(_.y-m.y*M-a.left)<.005,N=(D?a.left-L:T-Math.min(0,m.y)*M)+a.slope*M,O=D?a.rise:Math.min(0,m.y),P=Ww*(.4+.6*Math.min(1,(a.since+=M)/.7)**2),W=Math.exp(-P*M),C=O+P*N,U=(N+C*M)*W;a.rise=(O-P*C*M)*W,_.y=L+U,a.left=_.y,m.y<0&&(m.y=0)}else a.rise=0,a.left=NaN;_.y<c-G2&&(_.y=c-G2,m.y<0&&(m.y=0),a.rise<0&&(a.rise=0)),m.y<0&&!(T<q2)&&(m.y=Math.max(m.y,-Gw*(_.y-c)))}let S=[...Array(6)].map((m,g)=>[.7*Math.cos(g*Math.PI/3),.7*Math.sin(g*Math.PI/3)]);function w(m,g){let M=2*Math.max(0,s(m,g));for(let[_,k]of S)M+=Math.max(0,s(m+_,g+k));return M/(S.length+2)}return{COLLIDE:a,solid:l,groundY:s,level:w,pushOut:b,brake:E,registerBox:d,registerLine:v,buildGroundGrid:r,collideCamera:x}}function Uw(e,t){e?.addEventListener("animationend",o=>{o.animationName==="tip-fade"&&e.classList.add("gone")}),t?.addEventListener?.("change",()=>{t.matches&&e?.classList.remove("gone")})}var Vw=[[0,1],[3,1],[5,1],[7,.8],[9,.6],[11,.4],[13,.2]],$w=[...Array(8)].map((e,t)=>[Math.cos(t*Math.PI/4),Math.sin(t*Math.PI/4)]);function jw(e,t,o){let n=0;for(let[a,r]of Vw){if(r<=n)break;for(let[s,i]of $w){let h=Math.min(1,Math.max(0,(e(t+a*s,o+a*i)+.1)/.25));if(n=Math.max(n,r*h*h*(3-2*h)),!a)break}}return n}function Kw(){let t=0,o=0,n=!1;return(a,r,s,i)=>{if(a)return n=!0,t=o=0,s;let h=s-r;if(n&&(n=!1,t=h>0&&h<.6?h:0,o=0,t))return s-t;if(!(t>.001))return t=0,s;let d=o+6*t,v=Math.exp(-6*i),f=(t+d*i)*v;return o=(o-6*d*i)*v,t=Math.max(0,Math.min(f,h)),s-t}}var K2={go:7.2,stop:10};function X2({camera:e,controls:t,canvas:o,hud:n,stickEl:a,collideCamera:r,brake:s=()=>{},fov0:i,touchFirst:h,onHeroKey:d,groundY:v=null,locked:f=()=>!1}){let p=n,u=0,l={on:!0,vel:new K,goal:new K,yaw:0,pitch:0,roll:0,lookX:0,lookY:0,drag:!1,lastX:0,lastY:0,fov0:i,push:{f:0,r:0}};function b(){let P=new K;e.getWorldDirection(P),l.pitch=Math.asin(yo.clamp(P.y,-1,1)),l.yaw=Math.atan2(-P.x,-P.z),l.roll=0,l.vel.set(0,0,0),l.goal.set(0,0,0),l.lookX=l.lookY=0}let y={f:0,r:0},E=!1;function x(){document.body.classList.contains("touch")||(document.body.classList.add("touch"),E=!0,p.setAttribute("aria-label","Drag to look around. Use the stick to move."),Uw(document.getElementById?.("turn"),globalThis.matchMedia?.("(orientation: landscape)")))}let S=P=>{P.pointerId===l.dragId&&(l.drag=!1,document.body.classList.remove("dragging"))};o.addEventListener("pointerdown",P=>{if(!(f()||!l.on||P.button>1)&&(P.pointerType==="touch"&&x(),!l.drag)){l.drag=!0,l.dragId=P.pointerId,l.lastX=P.clientX,l.lastY=P.clientY,document.body.classList.add("dragging");try{o.setPointerCapture(P.pointerId)}catch{}}}),addEventListener("pointermove",P=>{if(f()||!l.on||!l.drag||P.pointerId!==l.dragId)return;let W=P.pointerType==="touch"?.003:.0016,C=U=>Math.max(-150,Math.min(150,U));l.lookX-=C(P.clientX-l.lastX)*W,l.lookY-=C(P.clientY-l.lastY)*W,l.lastX=P.clientX,l.lastY=P.clientY}),addEventListener("pointerup",S),addEventListener("pointercancel",S),o.addEventListener("lostpointercapture",S),o.addEventListener("contextmenu",P=>{P.preventDefault(),l.drag&&S({pointerId:l.dragId})});let w=a.querySelector(".knob"),m={id:-1,cx:0,cy:0,R:40};function g(P){let W=P.clientX-m.cx,C=P.clientY-m.cy,U=Math.hypot(W,C),$=Math.min(U/m.R,1),V=U>0?W/U:0,H=U>0?C/U:0,B=$<.12?0:($-.12)/.88;y.r=V*B,y.f=-H*B,w.style.transform=`translate(${(V*$*m.R).toFixed(1)}px, ${(H*$*m.R).toFixed(1)}px)`}function M(P){P&&P.pointerId!==m.id||(m.id=-1,y.f=y.r=0,a.classList.remove("live"),w.style.transform="")}a.addEventListener("pointerdown",P=>{if(f()||m.id>=0)return;x();let W=a.getBoundingClientRect();m.cx=W.left+W.width/2,m.cy=W.top+W.height/2,m.id=P.pointerId,a.classList.add("live");try{a.setPointerCapture(P.pointerId)}catch{}g(P),P.preventDefault()}),a.addEventListener("pointermove",P=>{P.pointerId===m.id&&g(P)}),a.addEventListener("pointerup",M),a.addEventListener("pointercancel",M),a.addEventListener("lostpointercapture",M),h&&x();let _=Kw();function k(P){if(f())return;let C=P>0&&Math.abs(l.lookX)+Math.abs(l.lookY)<1e-7&&!O()?1:1-Math.exp(-P*14),U=l.lookX*C,$=l.lookY*C;l.lookX-=U,l.lookY-=$,l.yaw+=U,l.pitch=yo.clamp(l.pitch+$,-1.25,1.25);let V=l.yaw,H=l.pitch,B=Math.cos(H);l.push.f=(L.w?1:0)-(L.s?1:0)+y.f,l.push.r=(L.d?1:0)-(L.a?1:0)+y.r;let I=l.ground,Y=I&&I.update(e.position,P),ae=!!(Y&&Y.walk),ee=ae?A.set(-Math.sin(V),0,-Math.cos(V)):A.set(-Math.sin(V)*B,Math.sin(H),-Math.cos(V)*B),te=R.set(Math.cos(V),0,-Math.sin(V)),j=D.set(0,0,0);L.w&&j.add(ee),L.s&&j.sub(ee),L.d&&j.add(te),L.a&&j.sub(te),(y.f||y.r)&&j.addScaledVector(ee,y.f).addScaledVector(te,y.r);let J=j.lengthSq()>0,ie=v?Math.max(0,v(e.position.x,e.position.z)):0,Z=v?jw(v,e.position.x,e.position.z)*(1-Math.min(1,Math.max(0,(e.position.y-ie-6)/14))):0,ne=Y?Y.speed:18,oe=ne+(Math.min(ne,9)-ne)*Z;if(J){let pe=j.length();j.multiplyScalar(oe*Math.min(pe,1)/pe)}let Q=J?K2.go:K2.stop;J&&(u+=P,u>=.65&&p.classList.add("used"));let le=!I?.guiding;if(l.goal.lerp(j,1-Math.exp(-P*Q)),le&&s(l.goal,ae,1/0),l.vel.lerp(l.goal,1-Math.exp(-P*Q)),le&&s(l.vel,ae,P),!J&&l.vel.lengthSq()<1e-4&&l.goal.lengthSq()<1e-4&&(l.vel.set(0,0,0),l.goal.set(0,0,0)),e.position.addScaledVector(l.vel,P),ae)I.constrain(e.position,l.vel,P);else{e.position.y<1.2&&(e.position.y=1.2,l.vel.y<0&&(l.vel.y=0));let pe=e.position.x-14.5,me=e.position.z,X=Math.hypot(pe,me);X>300&&(e.position.x=14.5+pe*300/X,e.position.z=me*300/X)}l.roll=0,e.rotation.set(H,V,0,"YXZ");let he=e.position.y;I?.guiding||r(l.vel,ae,P),e.position.y=_(ae,he,e.position.y,P),t.target.copy(e.position).addScaledVector(ee,60)}let z=new Set(["w","a","s","d"]);function c(P){return P instanceof Element&&!!P.closest('input, select, textarea, [contenteditable="true"]')}addEventListener("keydown",P=>{if(f()||P.repeat||P.isComposing||P.metaKey||P.ctrlKey||P.altKey||c(P.target))return;let W=P.key.toLowerCase();if(W==="h"){l.ground?.guiding||d();return}z.has(W)&&(L[W]=!0,p.querySelector(`[data-key="${W}"]`).classList.add("held"),P.preventDefault())}),addEventListener("keyup",P=>{let W=P.key.toLowerCase();z.has(W)&&(L[W]=!1,p.querySelector(`[data-key="${W}"]`).classList.remove("held"))});let L={w:!1,a:!1,s:!1,d:!1};function T(){for(let P in L)L[P]=!1;p.querySelectorAll(".held").forEach(P=>P.classList.remove("held")),l.drag=!1,document.body.classList.remove("dragging"),l.lookX=l.lookY=0,l.vel.set(0,0,0),l.goal.set(0,0,0),M()}addEventListener("blur",T),addEventListener("focusin",P=>{c(P.target)&&T()}),addEventListener("visibilitychange",()=>{document.hidden&&T()});let A=new K,R=new K,D=new K;function N(P){if(f()||!(L.w||L.a||L.s||L.d)||(e.getWorldDirection(A),A.y=0,A.lengthSq()<1e-6))return;A.normalize(),R.set(-A.z,0,A.x);let W=Math.max(t.getDistance(),8)*.2*P;D.set(0,0,0),L.w&&D.addScaledVector(A,W),L.s&&D.addScaledVector(A,-W),L.d&&D.addScaledVector(R,W),L.a&&D.addScaledVector(R,-W),e.position.add(D),t.target.add(D);let C=t.target.x-14.5,U=t.target.z,$=Math.hypot(C,U);if($>260){let V=260/$,H=new K(C*(V-1),0,U*(V-1));t.target.add(H),e.position.add(H)}}function O(){return L.w||L.a||L.s||L.d||!!(y.f||y.r)||l.drag||l.vel.lengthSq()>1e-4||l.goal.lengthSq()>1e-4||Math.abs(l.lookX)+Math.abs(l.lookY)>1e-4}return{FLY:l,MOVE:y,KEYS:L,syncFromCamera:b,fly:k,walk:N,releaseMovement:T,enableTouch:x,active:O,get touchActive(){return E}}}function Y2({renderer:e,q:t,touchFirst:o,dev:n,knobs:a,mirrorTarget:r,onDprChange:s,light:i=!1,hooks:h={}}){let d=o||t.get("tier")==="phone"||i;d&&(a.shadow=2048),n&&t.get("shadow")&&(a.shadow=+t.get("shadow"));let v=R=>Math.min(R,i?1:d?1.5:2),f=v(devicePixelRatio),p=()=>t.get("dpr")?Math.max(.5,Math.min(+t.get("dpr")||f,f)):f,u=p(),l=d?2e6:42e5,b=R=>{let D=innerWidth*innerHeight*R*R;return D>l?R*Math.sqrt(l/D):R},y={on:!t.has("capture")&&t.get("tier")!=="full"&&!t.get("dpr"),readyAt:0,t0:performance.now(),dts:[],span:0,period:1/0,late:0,calm:0,lastDown:0,lastStepUp:0,step:0,applied:[],undo:[],ups:[],ladder:d?[{dpr:1.25},{dpr:1},{kuwHalf:!0},{shadow:1024},{shadowHold:!0}]:[{dpr:1.5},{dpr:1.25},{mirror:256},{shadow:2048},{shadow:1024},{mirrorHalf:!0},{samples:0},{bladeNear:.5},{dpr:1}]},E=1/0;function x(){e.setDrawingBufferSize(innerWidth,innerHeight,b(u)),s()}function S(R){u=R,x()}let w,m=!1;function g(){clearTimeout(w),m=!1,w=setTimeout(()=>{m=innerWidth>0&&innerHeight>0},100)}function M(){return m?(m=!1,x(),!0):!1}function _(){typeof matchMedia=="function"&&matchMedia(`(resolution: ${devicePixelRatio}dppx)`).addEventListener("change",()=>{f=v(devicePixelRatio),u=Math.min(p(),E),g(),_()},{once:!0})}_();function k(R){let D=[];if(R.dpr!==void 0){if(R.dpr>=u)return null;let N=E;E=R.dpr,S(Math.min(u,E)),D.push(()=>{E=N,S(Math.min(p(),E))})}if(R.mirror){let N=r();if(!N)return null;let O=N.width;N.setSize(R.mirror,R.mirror),D.push(()=>N.setSize(O,O))}if(R.shadow){let N=a.shadow;a.shadow=Math.min(a.shadow||4096,R.shadow),D.push(()=>{a.shadow=N})}if(R.mirrorHalf){let N=a.mirrorHalf;a.mirrorHalf=!0,D.push(()=>{a.mirrorHalf=N})}if(R.shadowHold){let N=a.shadowHold;a.shadowHold=!0,D.push(()=>{a.shadowHold=N})}if(R.kuwHalf&&h.kuwHalf){let N=h.kuwHalf(!0);D.push(()=>h.kuwHalf(N))}if(R.samples!==void 0&&h.samples){let N=h.samples(R.samples);D.push(()=>h.samples(N))}if(R.bladeNear!==void 0&&h.bladeNear){let N=h.bladeNear(R.bladeNear);D.push(()=>h.bladeNear(N))}return y.applied.push(R),console.info("tier: "+JSON.stringify(R)+" (late frames)"),()=>{for(let N of D)N();y.applied.splice(y.applied.lastIndexOf(R),1),console.info("tier: back from "+JSON.stringify(R))}}let z=2e3,c=1e4;function L(R){return R.sort((D,N)=>D-N),R[Math.floor(R.length*.1)]}if(y.on&&typeof requestAnimationFrame=="function"){let R=[],D=0,N=performance.now(),O=P=>{let W=P-N;N=P,W>0&&W<200&&(R.push(W),D+=W),D>=z&&R.length>=30&&(y.period=Math.min(y.period,L(R)),R.length=0,D=0),!y.readyAt&&performance.now()-y.t0<6e4&&requestAnimationFrame(O)};requestAnimationFrame(P=>{N=P,requestAnimationFrame(O)})}function T(R,D,N=20){if(R>=200||(y.dts.push(R),y.span+=R,y.span<z||y.dts.length<30))return;let O=y.dts;y.dts=[],y.span=0,y.period=Math.min(y.period,L(O));let P=Math.max(1.5*y.period,N),W=0;for(let U of O)U>P&&W++;if(y.late=W/O.length,y.late>.2){if(y.calm=0,D-y.lastDown<4e3&&y.lastStepUp<y.lastDown)return;for(;y.step<y.ladder.length;){let U=y.step++,$=k(y.ladder[U]);if($){y.undo.push({i:U,undo:$}),y.lastDown=D;break}}return}y.calm=y.late<.02?y.calm+z:0;let C=y.undo[y.undo.length-1];y.calm<c||!C||(y.ups[C.i]||0)>=2||(y.undo.pop(),C.undo(),y.step=C.i,y.ups[C.i]=(y.ups[C.i]||0)+1,y.calm=0,y.lastStepUp=D)}return{memory:d,light:i,TIER:y,get dpr(){return u},fitDpr:b,applyDpr:S,tierApply:k,tierStep:T,wholeLadder:()=>{for(let R of y.ladder)k(R);y.step=y.ladder.length},requestResize:g,resizeForFrame:M,get resizePending(){return m}}}function Ac(e,t){let o=e.capabilities.getMaxAnisotropy();e.capabilities.getMaxAnisotropy=()=>Math.min(t,o)}function Z2(e){let o=new Uint8Array(131072),n=30263;function a(f,p){let u=new Float32Array(f*p);for(let l=0;l<u.length;l++)n=Math.imul(n,1664525)+1013904223>>>0,u[l]=n/4294967296-.5;return(l,b)=>{let y=l*f/256,E=b*p/256,x=Math.floor(y),S=Math.floor(E),w=y-x,m=E-S,g=M=>u[M*f+x]*(1-w)+u[M*f+(x+1)%f]*w;return g(S)*(1-m)+g((S+1)%p)*m}}let r=a(256,256),s=a(108,132),i=a(36,95),h=a(21,18),d=f=>Math.min(255,Math.max(0,Math.round(127.5+255*f)));for(let f=0;f<256;f++)for(let p=0;p<256;p++){let u=2*(f*256+p),l=i(p,f);o[u]=d(.54*r(p,f)+.67*s(p,f)+.38*l),o[u+1]=d(1.08*h(p,f)+.46*l)}let v=new e.DataTexture(o,256,256,e.RGFormat);return v.wrapS=v.wrapT=e.RepeatWrapping,v.minFilter=v.magFilter=e.LinearFilter,v.needsUpdate=!0,v}var Rc=8,Dc=12,Xw=2;function Yw(e,t,o=0,n=0,a=t){return e?Math.min(t,Math.ceil(t*(1-e/Dc))+1+Math.ceil((o*1.3+n/4)*a)):t}var Nc=(e,t=0)=>e+Xw+2+t;function Q2(e,t){let o=!!e.createQuery,n=e.ANY_SAMPLES_PASSED,a=new Et({name:"skyline",depthTest:!1,depthWrite:!1,colorWrite:!1,uniforms:t,vertexShader:"void main(){ gl_Position = vec4(position.xy, 0.0, 1.0); }",fragmentShader:`precision highp float; uniform sampler2D tDepth; uniform float uNear, uFar;
      void main(){ float dz = texelFetch(tDepth, ivec2(gl_FragCoord.xy), 0).r; if (uNear*uFar/(uFar-dz*(uFar-uNear)) >= 2100.) discard; gl_FragColor = vec4(1.0); }`}),r=new Ro,s=[],i=new Le,h=new Le,d=new K,v=new K,f=new It,p=new It,u=new K,l=0,b=0,y=!1,E=!1,x=new Le,S=new Le;for(let w=0;o&&w<Rc;w++){let m=new Te(new Ao(2,2/Dc).translate(0,1-(2*w+1)/Dc,0),a);m.frustumCulled=!1,m.renderOrder=w,m.onBeforeRender=()=>{e.beginQuery(n,s[w]||=e.createQuery())},m.onAfterRender=()=>e.endQuery(n),r.add(m)}return{scene:r,get clear(){return l},line(w,m){if(!o)return m;if(y&&e.getQueryParameter(s[Rc-1],e.QUERY_RESULT_AVAILABLE)){for(y=!1,l=0;!E&&l<Rc&&!e.getQueryParameter(s[l],e.QUERY_RESULT);)l++;i.copy(x),h.copy(S),b=l?4:20}if(!l)return m;i.decompose(d,f,u),w.matrixWorld.decompose(v,p,u);let g=f.angleTo(p),M=d.distanceTo(v),_=.5*m*Math.abs(w.projectionMatrix.elements[5]);return g>.2||M>2||!h.equals(w.projectionMatrix)?(l=0,E=y,b=Math.min(b,4),m):Yw(l,m,g,M,_)},ask(w){return!o||y||e.isContextLost()||b-- >0?!1:(y=!0,E=!1,x.copy(w.matrixWorld),S.copy(w.projectionMatrix),!0)}}}function J2({renderer:e,samples:t,halfKuwahara:o=!1,lean:n=!1}){let a=new vn(2,2,{minFilter:no,magFilter:no,colorSpace:Lo,samples:t});a.depthTexture=new Is(2,2),a.depthTexture.type=Bf;let r=new Ro,s=new Uf(-1,1,1,-1,0,1),i=new Et({defines:{FAST:1,CEL:0},uniforms:{tPaper:{value:Z2(Be)},tDiffuse:{value:a.texture},tDepth:{value:a.depthTexture},tBox:{value:null},uRes:{value:new Me(2,2)},uRadius:{value:4},uGrain:{value:.04},uMix:{value:.12},uEdge:{value:.35},uSat:{value:1.1},uCel:{value:0},uSepia:{value:.1},uTime:{value:0},uNear:{value:.5},uFar:{value:6e3}},vertexShader:`varying vec2 vUv;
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
      }`});r.add(new Te(new Ao(2,2),i));let h=new Et({defines:{FAST:0,CEL:0},uniforms:i.uniforms,vertexShader:i.vertexShader,fragmentShader:i.fragmentShader}),d=new Ro;d.add(new Te(new Ao(2,2),h));let v=Q2(e.getContext(),{tDepth:i.uniforms.tDepth,uNear:i.uniforms.uNear,uFar:i.uniforms.uFar}),f=0;function p(V,H,B){let I=e.autoClear;V.scissorTest=!1,e.setRenderTarget(V),e.clear(),V.scissor.set(0,0,V.width,Math.min(B,V.height)),V.scissorTest=!0,e.setRenderTarget(V),e.autoClear=!1,e.render(H,s),e.autoClear=I,V.scissorTest=!1}let u=o,l=n,b,y,E=()=>l&&!u;function x(){let V=u?no:zo,H={type:Qo,minFilter:V,magFilter:V,depthBuffer:!1,generateMipmaps:!1};if(b?.dispose(),y?.dispose(),E()){let B={type:Zo,colorSpace:Lo,depthBuffer:!1,generateMipmaps:!1},I=Y=>new vn(2,2,{...B,minFilter:Y,magFilter:Y});b=I(no),y=I(zo)}else b=new vn(2,2,{...H,minFilter:zo,magFilter:zo}),y=new vn(2,2,H);for(let B of[i,S,w])!!B.defines.LEAN!==E()&&(E()?B.defines.LEAN=1:delete B.defines.LEAN,B.needsUpdate=!0)}let S=new Et({glslVersion:Dr,defines:{LEAN_VAR:"1.20"},uniforms:{tA:{value:null},uStep:{value:new Me}},vertexShader:`varying vec2 vUv;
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
      }`}),w=new Et({glslVersion:Dr,defines:{LEAN_VAR:"1.20"},uniforms:{tA:{value:null},uStep:{value:new Me}},vertexShader:S.vertexShader,fragmentShader:`precision highp float;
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
      }`});x();let m=new Ro,g=new Ro;m.add(new Te(new Ao(2,2),S)),g.add(new Te(new Ao(2,2),w));let M=(()=>{let V=e.getContext();return!!(V.getExtension("EXT_color_buffer_float")||V.getExtension("EXT_color_buffer_half_float"))})();M||console.warn("post: no float colour buffers - Kuwahara keeps the 100-tap loop");function _(){let V=e.getPixelRatio(),H=Math.floor(innerWidth*V),B=Math.floor(innerHeight*V);a.setSize(H,B);let I=u?.5:1;b.setSize(Math.ceil(H*I),Math.ceil(B*I)),y.setSize(b.width,b.height),i.uniforms.tDepth.value=a.depthTexture,i.uniforms.uRes.value.set(H,B)}_();let k=null,z=V=>{k=V},c=null,L=V=>{c=V},T=[],A=V=>{T.push(V)};function R(V,H,B){D(V,H,B),c?.(a,H);for(let I of T)I(a,H)}function D(V,H,B){i.uniforms.uNear.value=H.near,i.uniforms.uFar.value=H.far,e.setRenderTarget(a),e.render(V,H);let I=k?k(a,H):a.texture;i.uniforms.tDiffuse.value=I;let Y=M&&!B.kuwLoop&&i.uniforms.uRadius.value===4&&i.uniforms.uMix.value>.001,ae=i.uniforms.uCel.value>.001?1:0,ee=Y&&!u&&!ae&&B.skyline!==!1,te=ee?v.line(H,a.height):a.height,j=f===2?te:a.height,J=j<a.height;if(R.line=j/a.height,Y){let Q=S.uniforms;Q.tA.value=I,Q.uStep.value.set(1/a.width,0),J?p(b,m,Nc(j,3)):(e.setRenderTarget(b),e.render(m,s)),w.uniforms.tA.value=b.texture,w.uniforms.uStep.value.set(0,1/b.height),J?p(y,g,Nc(j)):(e.setRenderTarget(y),e.render(g,s)),i.uniforms.tBox.value=y.texture}let ie=i.defines;(ie.FAST!==+Y||ie.CEL!==ae)&&(ie.FAST=+Y,ie.CEL=ae,i.needsUpdate=!0),e.setRenderTarget(null),te<a.height&&!f&&(f=1,e.compileAsync(d,s).then(()=>{f=2},()=>{}));let Z=ee&&v.ask(H);if(!J&&!Z)return e.render(r,s);let ne=e.autoClear,oe=e.getPixelRatio();e.clear(),e.autoClear=!1,Z&&e.render(v.scene,s),J&&(e.setScissorTest(!0),e.setScissor(0,0,a.width,(j+.5)/oe)),e.render(r,s),J&&(e.setScissor(0,(j+.5)/oe,a.width,a.height),e.render(d,s),e.setScissorTest(!1)),e.autoClear=ne}async function N(V,H,B=null,I=[]){let Y=e.getRenderTarget(),ae=V.fog;try{e.setRenderTarget(a);let ee=B?e.compileAsync(O(B),H,V):e.compileAsync(V,H),te=null;try{V.fog=null,te=I.length&&e.compileAsync(O(I),H,V)}finally{V.fog=ae}let j=M&&Promise.all([m,g].map(ie=>e.compileAsync(ie,s)));e.setRenderTarget(null),i.defines.FAST=+M;let J=e.compileAsync(r,s);await Promise.all([ee,te,j,J])}finally{e.setRenderTarget(Y)}}let O=V=>({traverse:H=>V.forEach(H),traverseVisible(){}});function P(V,H,B){let I=e.getRenderTarget();try{e.setRenderTarget(a),e.compile(O([V]),B,H)}finally{e.setRenderTarget(I)}}function W(V){a.samples!==V&&(a.samples=V,a.dispose())}function C(V){u!==!!V&&(u=!!V,x(),_())}function U(V){l!==!!V&&(l=!!V,x(),_())}return{material:i,skyline:v,resize:_,render:R,setDay:z,setOver:L,addOver:A,prepare:N,prepareOne:P,targets:()=>[{name:"painterly "+a.samples+"x",w:a.width,h:a.height,bpp:8*(a.samples+1)},{name:"kuwahara",w:b.width,h:b.height,bpp:E()?8:16}],setSamples:W,setKuwaharaHalf:C,setLean:U,get kuwaharaHalf(){return u},get samples(){return a.samples},get target(){return a}}}function hl(e,t,o){let n=Math.max(0,Math.min(1,(o-e)/(t-e)));return n*n*(3-2*n)}function ev(e,t){let o=e?.uniforms?.uGroundBox?.value;if(!o)return 0;let n=Math.max(o.x-t.x,0,t.x-o.x-o.z),a=Math.max(o.y-t.z,0,t.z-o.y-o.w),r=Math.hypot(n,a);return r<=8?1:1-hl(8,32,r)*(1-hl(.06,.16,(t.y-.02)/r))}function tv(e,t,o,n){let a=e?.tex?.image,r=e?.uniforms?.uGroundBox?.value;if(!a?.data||!r||t.y>10||t.y<.5)return o;let{width:s,height:i,data:h}=a,d=(t.x-r.x)*s/r.z-1,v=(t.z-r.y)*i/r.w-1;if(!(d>=-.5&&v>=-.5&&d<s-1&&v<i-1))return o;let f=Math.max(0,d),p=Math.max(0,v),u=Math.floor(f),l=Math.floor(p),b=f-u,y=p-l,E=4*(u+l*s)+3,x=E+4*s,S=h[E]+(h[E+4]-h[E])*b,w=h[x]+(h[x+4]-h[x])*b,m=8-(S+(w-S)*y)*(16/255),g=hl(2.9,6.3,m)*(1-hl(5.5,10,t.y));return o+(Math.min(n?.085:.13,o)-o)*g}var xs=class e extends Te{constructor(t,o={}){super(t),this.isReflector=!0,this.type="Reflector",this.camera=new Cs;let n=this,a=o.color!==void 0?new ao(o.color):new ao(8355711),r=o.textureWidth||512,s=o.textureHeight||512,i=o.clipBias||0,h=o.shader||e.ReflectorShader,d=o.multisample!==void 0?o.multisample:4,v=new Gf,f=new K,p=new K,u=new K,l=new Le,b=new K(0,0,-1),y=new et,E=new K,x=new K,S=new et,w=new Le,m=new Le,g=this.camera,M=new vn(r,s,{samples:d,type:Qo}),_=new Le;this.projectionInverse=_,o.soft&&(M.texture.generateMipmaps=!0,M.texture.minFilter=Fa,M.depthTexture=new Is(r,s));let k=new Et({name:h.name!==void 0?h.name:"unspecified",uniforms:If.clone(h.uniforms),fragmentShader:h.fragmentShader,vertexShader:h.vertexShader});k.uniforms.tDiffuse.value=M.texture,k.uniforms.color.value=a,k.uniforms.textureMatrix.value=w,this.material=k,this.onBeforeRender=function(z,c,L){if(n.holdAll&&!n.holdDirection||(p.setFromMatrixPosition(n.matrixWorld),u.setFromMatrixPosition(L.matrixWorld),l.extractRotation(n.matrixWorld),f.set(0,0,1),f.applyMatrix4(l),E.subVectors(p,u),E.dot(f)>0))return;if(E.reflect(f).negate(),E.add(p),l.extractRotation(L.matrixWorld),b.set(0,0,-1),b.applyMatrix4(l),b.add(u),x.subVectors(p,b),x.reflect(f).negate(),x.add(p),g.position.copy(E),n.holdAll){g.updateMatrixWorld(),w.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),w.multiply(m),w.multiply(g.matrixWorldInverse),w.multiply(n.matrixWorld);return}if(g.up.set(0,1,0),g.up.applyMatrix4(l),g.up.reflect(f),g.lookAt(x),g.far=L.far,g.updateMatrixWorld(),g.projectionMatrix.copy(L.projectionMatrix),g.projectionMatrix.elements[8]*=-1,n.margin>1){let O=g.projectionMatrix.elements,P=n.margin;O[0]/=P,O[5]/=P,O[8]/=P,O[9]/=P}{let O=g.projectionMatrix.elements,P=O[14]/(O[10]-1),W=6e4;O[10]=-(W+P)/(W-P),O[14]=-2*W*P/(W-P)}m.copy(g.projectionMatrix),w.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),w.multiply(g.projectionMatrix),w.multiply(g.matrixWorldInverse),w.multiply(n.matrixWorld),v.setFromNormalAndCoplanarPoint(f,p),v.applyMatrix4(g.matrixWorldInverse),y.set(v.normal.x,v.normal.y,v.normal.z,v.constant);let T=g.projectionMatrix;if(S.x=(Math.sign(y.x)+T.elements[8])/T.elements[0],S.y=(Math.sign(y.y)+T.elements[9])/T.elements[5],S.z=-1,S.w=(1+T.elements[10])/T.elements[14],y.multiplyScalar(2/y.dot(S)),T.elements[2]=y.x,T.elements[6]=y.y,T.elements[10]=y.z+1-i,T.elements[14]=y.w,n.holdTexture)return;_.copy(T).invert(),n.visible=!1;let A=z.getRenderTarget(),R=z.xr.enabled,D=z.shadowMap.autoUpdate;z.xr.enabled=!1,z.shadowMap.autoUpdate=!1,z.setRenderTarget(M),z.state.buffers.depth.setMask(!0),z.autoClear===!1&&z.clear(),z.render(c,g),z.xr.enabled=R,z.shadowMap.autoUpdate=D,z.setRenderTarget(A);let N=L.viewport;N!==void 0&&z.state.viewport(N),n.visible=!0},this.getRenderTarget=function(){return M},this.dispose=function(){M.dispose(),n.material.dispose()}}};xs.ReflectorShader={name:"ReflectorShader",uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null}},vertexShader:`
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

		}`};function ov(e){let t=null,o=!1,n=!1,a=!1,r=0,s=e.ANY_SAMPLES_PASSED_CONSERVATIVE;return{update(i){return i||(n=a=!1,r=0),t&&!o&&e.getQueryParameter(t,e.QUERY_RESULT_AVAILABLE)&&(a=n&&!e.getQueryParameter(t,e.QUERY_RESULT),e.deleteQuery(t),t=null),a},begin(i){t||i<r||!e.createQuery||e.isContextLost()||(t=e.createQuery(),t&&(n=o=!0,e.beginQuery(s,t),r=i+(a?75:240)))},end(){o&&(e.endQuery(s),o=!1)}}}function nv(e,t,o,n,a=!1){return e&&o>=0&&o<(t?330:a?125:n?63:32)}function av({renderer:e,camera:t,scene:o,memoryTier:n,time:a,shadow:r,boatWaterline:s,sun:i,dev:h=[],ground:d=null,seen:v=null,mirror:{MIRROR:f,MIRROR_KEEP:p,LOD:u,knobs:l,applyBladeLod:b,skip:y=[],leaf:E=null,holdFrame:x=null,lods:S=null}}){let w=new xs(new Zf(2620,72),{clipBias:0,textureWidth:512,textureHeight:512,color:16777215,soft:!0,multisample:n&&!(typeof location<"u"&&/[?&]mmsaa=4/.test(location.search))?0:4});w.margin=n?1.12:1;{let N=e.getContext();!N.getExtension("EXT_color_buffer_float")&&!N.getExtension("EXT_color_buffer_half_float")&&(w.getRenderTarget().texture.type=Zo)}w.rotation.x=-Math.PI/2,w.position.set(14.5,.02,0);let m=w.material;m.uniforms.uSwell={value:new et};let g=w.userData.swell=$u(m.uniforms.uSwell.value);m.uniforms.uTime=a,m.uniforms.uAway={value:0},m.uniforms.uClean={value:1},Object.assign(m.uniforms,{uShMatrix:r.matrix,uShMap:r.map,uShNear:r.near,uShSize:r.size,uShOn:r.on,uShLite:r.lite}),m.uniforms.uBoatPointCount={value:0},m.uniforms.uBoatPlanes={value:Array.from({length:32},()=>new K)},m.uniforms.uBoatCenter={value:new Me},s.then(N=>{Zw(N).forEach((O,P)=>m.uniforms.uBoatPlanes.value[P].set(...O)),m.uniforms.uBoatCenter.value.set(...N.center),m.uniforms.uBoatPointCount.value=N.polygon.length}).catch(N=>console.error(N));let M=w.getRenderTarget();w.userData.mirror={width:512,setSize(N){this.width=N,this.shape()},shape(){let N=n?Math.sqrt(yo.clamp(t.aspect,.4,2.5)):1,O=4*Math.round(this.width*N/4),P=4*Math.round(this.width/N/4);(O!==M.width||P!==M.height)&&M.setSize(O,P)}};let _=ov(e.getContext()),k=-1/0;Object.assign(m.uniforms,{tMirrorDepth:{value:M.depthTexture},uMirrorProjInv:{value:w.projectionInverse},uMirrorRad:{value:new Me(1,1)},uMirrorSize:{value:new Me(M.width,M.height)},uSoft:{value:new Me(.008,1)}}),m.uniforms.uSun=i,m.uniforms.uGlitter={value:new et(.1,1.05,.14,.78)},Object.assign(m.uniforms,{uBoatAxis:Ze.axis,uBoatHeave:Ze.heave,uBoatRoll:Ze.roll,uBoatPitch:Ze.pitch}),m.uniforms.uCamF={value:new Me(0,-1)},m.uniforms.uVfov={value:yo.degToRad(t.fov)},m.uniforms.uCamPitch={value:0},d&&Object.assign(m.uniforms,d.uniforms,{uBedTile:$a.bed}),n&&(m.defines=Object.assign(m.defines||{},{CHEAP_WATER:""}));for(let N of h)m.defines=Object.assign(m.defines||{},{["WDEV_"+N.toUpperCase()]:""});w.updateMatrixWorld(!0),m.uniforms.uSeaWorldInverse={value:w.matrixWorld.clone().invert()},m.polygonOffset=!1,d&&(m.blending=Tf,m.blendSrcAlpha=Af,m.blendDstAlpha=Rf),m.vertexShader=`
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
      radius+=vec2(1.52/${(2*Wt.half).toFixed(1)})+1.1/max(vec2(1.),uShSize);
      vWaterShadow=vec4(max(vec2(0.),centre-radius),min(vec2(1.),centre+radius));`:"vWaterShadow=vec4(0.,0.,1.,1.);"}
      gl_Position = projectionMatrix * viewMatrix * wp;
    }`,m.fragmentShader=`
    ${Qt}
    ${d?`#define WATER_GROUND
`+yn+R1:""}
    ${Bm}
    ${V1}
    uniform sampler2D tDiffuse;
    uniform sampler2D tMirrorDepth;
    uniform mat4 uShMatrix;
    ${os}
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
    ${ju}


    float rippleLenses(vec2 p, float dPx, float seed) {
      float o = 0.;
      for (int i = 0; i < 3; i++) {
        float f = float(i), R = i == 0 ? .78 : i == 1 ? .33 : .14, seen = smoothstep(4., 9., R/dPx); if (seen <= 0.) break;
        float L = R*4.4, y = p.x/R + .13*sin(p.y*(.9 + .8*f) + 1.7*sin(p.x*.7) + seed) + .37*f, row = floor(y), h0 = hash(vec2(row, seed + 3.*f)), u = p.y/L + 7.3*h0, cell = floor(u);
        vec2 id = vec2(cell, row + 31.*f + 7.*seed); float a = hash(id), b = hash(id.yx + 4.7), c = hash(id*1.31 + 9.1);
        if (a > mix(.36, 1.12, vnoise(vec2((cell - 7.3*h0)*L*.21, row*R*.34) + seed)) - .10*f) continue;
        float d = hash(id*.73 + 2.3), hw = mix(.14, .43, b*b), x = (fract(u) - .5 - (.5 - hw)*(2.*d - 1.))/hw, body = 1. - x*x; if (body <= 0.) continue;
        float w = mix(.13, .33, c)*body*(.90 + .10*sin(.45*uTime + 6.28*a)), v = fract(y) - .5 + .20*(d - .5) + .06*(a - .4)*x*x, k = .02 + .9*dPx/R;
        float torn = (.13*(vnoise(vec2(p.y*5.5/R, 9.*a)) - .5) + .07*(vnoise(vec2(p.y*2.1/R, 7.*b)) - .5))*sqrt(body)*(.4 + 1.2*b);
        float mark = smoothstep(-k, k, v + w + torn)*(1. - smoothstep(mix(.45, -.30, b)*w, w + .02, v))*smoothstep(0., .25, body)*seen;
        float tone = fract(a*17.3) > .68 ? .15 : -mix(.06, .36, c*c*(.55 + .45*d)); o = mix(o, tone, mark*(1. - smoothstep(0., .05, o)));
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
            float v = smoothstep(7.5, 12.0, P / dPx) * (1.0 - smoothstep(26.0, 65.0, P / dPx));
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


            edge += head*(1.-smoothstep(.10,.30,fy))*smoothstep(.43,.91,ht)
                  * smoothstep(14.,24.,P/dPx);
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
          const float BOX = ${(2*Wt.half).toFixed(1)};
          float byPier = 1. - smoothstep(3.4, 4.6, length(vWorld.xz-pierCentre));
          float rM = mix(mix(0.06, 1.3, smoothstep(0.4, 9.0, shoreM)), .035, byPier);
          vec2 bend = (vec2(vnoise(vWorld.xz * 0.8 + uTime * 0.30), vnoise(vWorld.zx * 0.8 - uTime * 0.26 + 5.1)) - 0.5) * (0.24 / BOX) * (1. - byPier);
          if (byPier > 0.) bend += byPier*(.045/BOX)*vec2(sin(vWorld.x*9.7 + 2.1*sin(vWorld.z*6.1)), sin(vWorld.z*11.3 + 1.9*sin(vWorld.x*7.3)));
          vec2 stray = shadeWander(vWorld.xz)*(1. - byPier); bend += stray.x * uShMatrix[0].xy + stray.y * uShMatrix[2].xy;


          float far_ = 0.; if (uShLite < .5) {
            const float R_ = ${(1.5/(2*Wt.half)).toFixed(5)}; float wsum_ = 0.;
            for (int j = 0; j < 17; j++) { float ring_ = j == 0 ? 0. : j < 9 ? 1. : 2.4, an_ = float(j)*.785398 + (j < 9 ? 0. : .3927), w_ = j == 0 ? 1. : j < 9 ? .8 : .5;
              float zb = sceneDepth(c.xy + bend + R_*ring_*vec2(cos(an_), sin(an_))); float d_ = (c.z - zb)*${(Wt.far-Wt.near).toFixed(1)}; w_ *= smoothstep(.1, .4, d_); far_ += w_*min(d_, 60.); wsum_ += w_; }
            far_ /= max(wsum_, 1e-3); }

            float pierNear = byPier*(1. - smoothstep(2., 20., far_));
          rM = max(mix(mix(0.06, 1.3, smoothstep(0.4, 9.0, shoreM)), .035, pierNear), min(5., .08*far_)*(1. - pierNear));


          bool still = uShLite > 0.5; float a0 = still ? 0.7 : 6.2831853 * fract(52.9829189 * fract(dot(gl_FragCoord.xy, vec2(0.06711056, 0.00583715))));

          float sure = sceneSureWide(c, c.xy + bend, 0.98 * rM / BOX + 1. / uShSize.x);
          int n = 12; float sum = 0.0;
          if (sure < 0.0) for (int i = 0; i < 12; i++) {
            if (still && i == 5 && (sum < 0.02 || sum > 4.98)) { n = 5; break; }
            float at = still ? float(11 - i) : float(i), r = sqrt((at + 0.5) / 12.0), a = a0 + at * 2.39996323;
            sum += sceneBilinear(c.xy + bend + (rM / BOX) * r * vec2(cos(a), sin(a)), c, vWaterSlope, clamp(rM*uShSize.x/(BOX*9.), 1., 4.));
          }
          else { n = 1; sum = sure; }
          litSun = sum / float(n);
          litSun = mix(litSun, 1., (1. - byPier)*(1. - smoothstep(.3, 1.5, far_)));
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

      { float line_ = brokenLine(boatGap - .030, boatRun*3.1, 1., planePx, 1.), post_ = 0.;

        if (moored > .9) { vec2 q_ = pierFrame(fromPier); bool leg_ = abs(q_.x) > 1.26; vec2 s_ = vec2(q_.x < 0. ? -1. : 1., q_.y < 0. ? -1. : 1.), f_ = q_ - s_*(leg_ ? vec2(${nt.end}) : vec2(0., ${nt.middle})), m_ = q_ - vec2(${nt.mooring});
          vec2 e_ = abs(f_) - vec2(.092, .052); float wood_ = leg_ ? length(max(e_, 0.)) + min(max(e_.x, e_.y), 0.) : length(f_) - .086, pile_ = length(m_) - .097, id_ = 3. + s_.x*(leg_ ? 2. : 0.) + 7.*s_.y, seam_ = smoothstep(.004, .030, abs(wood_ - pile_));
          if (pile_ < wood_) { wood_ = pile_; f_ = m_; id_ = 41.; }
          if (wood_ < .2) { float ring_ = (1. - smoothstep(.012, .070, wood_))*smoothstep(-.004, .010, wood_), torn_ = smoothstep(.30, .78, vnoise(vec2((atan(f_.y, f_.x)/6.2831853 + .5)*7. + id_*3.1, .12*uTime + id_)));
            post_ = seam_*ring_*torn_*(1. - smoothstep(.024, .05, planePx)); } }
        col = mix(col, base*1.25 + .23, .90*line_*mix(.72, 1., litSun)); col = mix(col, base*1.10 + .035, .42*post_*mix(.72, 1., litSun)); }
      if (inBoat) discard;
      col*=(1.-vec3(.25,.18,.12)*hullShade)*(1.-vec3(.68,.60,.50)*hullWet);
      gl_FragColor = vec4(srgb2lin(col), (1.-transmission)*(1.-uAway*(1.-smoothstep(14.,30.,length(toP.xz)))));
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
    }`;{let N=w.onBeforeRender,O=new $t,P=new Le,W=[],C=w.userData.mirrored={seen:!0};w.drawMirror=function(...$){if(l.noMirror)return;let V=l.mirrorHoldMode!=="texture";w.holdAll=c&&V,w.holdDirection=l.mirrorHoldMode==="direction",w.holdTexture=c&&!V,c||w.userData.mirror.shape();let H=()=>{N.apply(this,$);let ae=w.camera.projectionMatrix.elements;m.uniforms.uMirrorRad.value.set(ae[0]/2,ae[5]/2),m.uniforms.uMirrorSize.value.set(M.width,M.height)};if(c){(!w.holdAll||w.holdDirection)&&H();return}L.copy(t.matrixWorld),T.copy(t.projectionMatrix),k=performance.now(),S&&S.mirror(),f.value=1;let B=r.lite.value;B&&l.mirrorPlain!==!1&&(r.lite.value=2);let I=p.value;l.mirrorKeep===void 0&&(p.value=tv(d,t.position,I,n));let Y=l.mirrorKeep===void 0?ev(d,t.position):0;b(t,p.value,u.value>=.5,l.lodRangeOff,!0,Y),E&&E.mirror();for(let ae of y)W.push(ae.visible),ae.visible=!1;try{H()}finally{f.value=0,r.lite.value=B,p.value=I;for(let ae=y.length-1;ae>=0;ae--)y[ae].visible=W.pop();E&&E.main(),S&&S.main(),b(t,1,u.value>=.5,l.lodRangeOff)}};let U=o.onAfterShadows;o.onAfterShadows=function($,V,H){U&&U.apply(this,arguments),!(H!==t||!w.visible)&&(P.multiplyMatrices(H.projectionMatrix,H.matrixWorldInverse),O.setFromProjectionMatrix(P),(!w.frustumCulled||O.intersectsObject(w))&&(!v||(C.seen=v(H)))&&w.drawMirror($,V,H))},w.onBeforeRender=function($,V,H){H===t&&_.begin(performance.now())},w.onAfterRender=function($,V,H){H===t&&_.end()}}w.renderOrder=1,o.add(w);let z=new K,c=!1,L=new Le,T=new Le,A=()=>l.mirrorHold!==void 0&&l.mirrorHold!==null?!!l.mirrorHold:(l.mirrorHalf!==void 0?l.mirrorHalf:n)&&!l.mirrorEveryFrame&&!!(x?x():(R++&1)===1),R=0;function D(N,O,P=!1,W=null){let C=W?Math.hypot(N.position.x-W.x,N.position.z-W.z):1/0,U=P?0:yo.smoothstep(C,3.2,6.4);O.value=w.position.y=.02+U*(G1(m.uniforms.uTime.value)-.02)+g.tick(m.uniforms.uTime.value),w.updateMatrixWorld(),m.uniforms.uSeaWorldInverse.value.copy(w.matrixWorld).invert(),N.updateWorldMatrix(!0,!1);let $=L.equals(N.matrixWorld)&&T.equals(N.projectionMatrix),V=_.update($),H=performance.now()-k;l.mirrorHold!=null||l.mirrorEveryFrame||l.mirrorHalf===!1?c=A()&&(l.mirrorHold!=null||$):c=nv($,V,H,n,A()),!(c&&l.mirrorHoldMode!=="texture")&&(N.getWorldDirection(z),w.material.uniforms.uCamPitch.value=Math.min(Math.max(-z.y,0),1),w.material.uniforms.uVfov.value=yo.degToRad(N.fov),z.y=0,z.lengthSq()>1e-6&&(z.normalize(),w.material.uniforms.uCamF.value.set(z.x,z.z)))}return{mesh:w,updateCamera:D,swell:g}}function Zw({polygon:e,center:t}){return e.map(([o,n],a)=>{let[r,s]=e[(a+1)%e.length],i=Math.hypot(r-o,s-n);if(!i)return[0,0,1];let h=(s-n)/i,d=(o-r)/i;return[h,d,h*(o-t[0])+d*(n-t[1])]})}var pl=.008333333333333333,Bc=e=>{let t=Math.sin(e*127.1+37.7)*43758.5453;return t-Math.floor(t)};function rv(e,t,o,n){return{d:[0,0],v:[0,0],a:[0,0],w:2*Math.PI*e,damping:t,drag:o,stiffening:n}}function iv(){return{remainder:0,trunk:rv(.29,.38,.45,1.8),branches:Array.from({length:6},(e,t)=>rv(.38*(.53+.3*Bc(t)),.6+.12*Bc(t+9),.1444*(.95+.35*Bc(t+3)),2.2))}}function sv(e,t,o,n){let a=Math.hypot(...t),r=e.drag*a/(1+a*a/36),s=e.w*e.w*(1+e.stiffening*(e.d[0]**2+e.d[1]**2));for(let i=0;i<2;i++)e.a[i]=r*t[i]-s*e.d[i]-2*e.damping*e.w*e.v[i]-.24*(o?.[i]||0),e.v[i]+=e.a[i]*n,e.d[i]+=e.v[i]*n}function lv(e,t,o,n){if(!(!Number.isFinite(t)||t<=0))for(e.remainder+=Math.min(t,.1);e.remainder+1e-10>=pl;)sv(e.trunk,o,null,pl),e.branches.forEach((a,r)=>sv(a,n[r],e.trunk.a,pl)),e.remainder-=pl}var gs={centers:[[28.627,9.169,-3.422],[29.807,11.739,-3.172],[30.407,10.414,-3.072],[32.167,10.289,-3.572],[31.942,8.319,-2.247],[33.517,13.904,-2.997]],radii:[[2.328,1.654,2.207],[2.25,1.576,1.722],[1.911,1.843,3.371],[1.484,2.013,2.255],[2.527,1.159,1.746],[2.047,2.124,1.406]],right:[1,0,0],depth:[0,0,1]};function cv({wind:e,collide:t}){let o={base:3,height:17,cx:24,cz:3,tmp:new Me,bbox:null,dynamics:iv(),uTrunk:{value:new Me},uBranch:{value:Array.from({length:6},()=>new Me)},uBase:{value:3},uHeight:{value:17},uFlutter:{value:0},uCentre:{value:new Me},uWidth:{value:12},init(s){this.bbox?this.bbox.union(s):this.bbox=s.clone(),s=this.bbox,this.base=s.min.y,this.height=s.max.y-s.min.y,this.cx=(s.min.x+s.max.x)/2,this.cz=(s.min.z+s.max.z)/2,this.uBase.value=this.base,this.uHeight.value=this.height,this.uCentre.value.set(this.cx,this.cz),this.uWidth.value=Math.max(s.max.x-s.min.x,s.max.z-s.min.z),t.trunk&&(t.trunk.top=this.base+.55*this.height)},step(s){let i=e();i.at(this.cx,this.base+this.height*.78,this.cz,this.tmp);let h=this.tmp.toArray();this.uFlutter.value=this.tmp.length();let d=Array.from({length:6},(v,f)=>{let p=f*2.39996323;return i.at(this.cx+Math.cos(p)*this.uWidth.value*.3,this.base+this.height*(.42+f*.095),this.cz+Math.sin(p)*this.uWidth.value*.3,this.tmp),this.tmp.toArray()});lv(this.dynamics,s,h,d),this.uTrunk.value.fromArray(this.dynamics.trunk.d),this.uBranch.value.forEach((v,f)=>v.fromArray(this.dynamics.branches[f].d))}},n={centers:{value:gs.centers.map(s=>new K(s[0],s[1],s[2]))},radii:{value:gs.radii.map(s=>new K(...s))},right:{value:new K(...gs.right)},depth:{value:new K(...gs.depth)}};return{Tree:o,TREE_VOLUME:n,BARK_DECL:`attribute float _girth; attribute vec3 _grain; varying float vGirth;
#define WOOD_REST (_girth > 0. ? _grain : position)
`,BARK_GIRTH:`
 vGirth = _girth > 0. ? _girth : 1.;
`}}function fv({scene:e,oilSun:t,plasterLive:o,visibleSunOn:n,shadow:a,knobs:r}){let s=new ua,i={base:new K(-.84,-.242,-.485).normalize(),light:null,t:.5};{let p=new e1("#ffedd2",.55);p.castShadow=!0,p.shadow.mapSize.set(4096,4096);let u=p.shadow.camera;u.left=-Wt.half,u.right=Wt.half,u.top=Wt.half,u.bottom=-Wt.half,u.near=Wt.near,u.far=Wt.far,p.shadow.bias=-8e-5,p.shadow.normalBias=.055;let l=new Ia;l.position.set(8,2,0),s.add(l),p.target=l,s.add(p),s.add(new Jf("#f4f2e8","#aeb492",.45)),i.light=p,h(.5)}function h(p){i.t=p;let u=(p-.5)*Math.PI*.85,l=i.base.clone().applyAxisAngle(new K(0,1,0),u);t.value.copy(l).negate(),i.light.position.copy(l.multiplyScalar(-420)).add(i.light.target.position)}function d(p){o.value=p?1:0,n.value=p?1:0,p?e.add(s):e.remove(s)}function v(){if(!i.light)return;let p=r.shadow||4096;if(p!==i.light.shadow.mapSize.x){i.light.shadow.mapSize.set(p,p),i.light.shadow.map&&(i.light.shadow.map.dispose(),i.light.shadow.map=null);let u=4096/p;i.light.shadow.bias=-8e-5*u,i.light.shadow.normalBias=.055*u}}function f(){i.light&&(i.light.shadow.map&&(a.map.value=i.light.shadow.map.texture,a.matrix.value.copy(i.light.shadow.matrix),a.size.value.copy(i.light.shadow.mapSize)),a.on.value=s.parent===e&&i.light.shadow.map?a.strength??1:0)}return{SUN:i,sunRig:s,placeSun:h,setLiveLight:d,updateShadowMapSize:v,updateShadowUniforms:f}}var Jw=18/36;function vl(e){return 2*Math.atan(Jw/Math.min(Math.max(e,1),2.4))*180/Math.PI}console.assert(Math.abs(vl(2.4)-23.5366)<.001,"heroFov(2.4) must be the hero lens, 36 mm on 36 mm at 2.4:1");var uv=-.135;function ey(e){let t=Math.min(Math.max((e-2.4)/1.1555555555555554,0),1),o=Math.min(Math.max((e-1)/.6,0),1);return(uv+t*(-.2068-uv))*o}var ty=.122;function mv({canvas:e}){let t=new Cs(vl(innerWidth/innerHeight),innerWidth/innerHeight,1.5,6e3),o={shift:ty,hold:1};function n(){t.setViewOffset(innerWidth,innerHeight,ey(innerWidth/innerHeight)*innerWidth*o.hold,-o.shift*innerHeight*o.hold,innerWidth,innerHeight)}n();let a=new K(3,4.45,120),r=new K(8,4.45,0);t.position.copy(a);let s=null,i=null,h={target:r.clone(),update(){s?.update()},getDistance:()=>t.position.distanceTo(h.target)};e.style.touchAction="none";let d=()=>i||=import("./OrbitControls-LCSJER3Z.js").then(({OrbitControls:x})=>{let S=new x(t,e);S.target=h.target,S.enableDamping=!0,S.dampingFactor=.06,S.minDistance=6,S.maxDistance=320,S.maxPolarAngle=Math.PI*.495,S.enabled=!v.on,s=S}),v=null,f=()=>{};function p(x){v=x.FLY,f=()=>x.syncFromCamera()}function u(x,S,w,m,g,M){return t.position.set(x,S,w),t.lookAt(m,g,M),f(),{eye:t.position.toArray(),yaw:v.yaw,pitch:v.pitch}}function l(x){if(v.on=x==="fly",v.on)h.update(),f(),s&&(s.enabled=!1);else{let w=new K;t.getWorldDirection(w),h.target.copy(t.position).addScaledVector(w,60),t.rotation.z=0,t.fov=v.fov0,n(),s?(s.enabled=!0,s.update()):d().catch(m=>{i=null,console.error("the orbit camera did not load",m)})}let S=document.getElementById("c-cam");S&&S.value!==x&&(S.value=x)}function b(){s&&(s.enabled=!1),t.position.copy(a),h.target.copy(r),t.up.set(0,1,0),t.lookAt(r),t.rotation.z=0,t.aspect=innerWidth/innerHeight,t.fov=v.fov0=vl(t.aspect),n(),t.updateProjectionMatrix(),v.on=!0,f();let x=document.getElementById("c-cam");x&&(x.value="fly")}let y=1.33;function E(){b(),t.position.lerpVectors(r,a,y),h.target.copy(r)}return{camera:t,controls:h,heroFov:vl,HORIZON:o,applyHorizon:n,HERO_POS:a,HERO_TARGET:r,DEFAULT_PULLBACK:y,LOOKAT:u,setCamMode:l,restoreHero:b,restoreDefault:E,bindFly:p}}var xl=.125,oy=.1,Hc=[.1,.26],La=14;function ny(e,t){let o=e.attributes.position,n=new K,a=new Uint8Array(o.count);for(let r=0;r<o.count;r++)n.fromBufferAttribute(o,r).applyMatrix4(t),a[r]=M1.some(([s,i,h,d,v])=>Math.hypot(n.x-s-h*(n.y-v),n.z-i-d*(n.y-v))<.125)?1:0;return r=>{let s=r.array,i=[];for(let h=0;h<s.length;h+=3)a[s[h]]&&a[s[h+1]]&&a[s[h+2]]&&i.push(s[h],s[h+1],s[h+2]);return new ye(new s.constructor(i),1)}}function dv(e){let t,o=new Promise(a=>{t=a}),n={mesh:null,pending:null,worker:null,sim:null,inFlight:!1,clock:0,shown:0,asked:0,newest:0,fresh:!0,pace:1,late:xl,states:new Array(La).fill(null),beats:new Float64Array(La),back:[],eye:null,who:[0,0,0,0,0],start(){if(n.begun)return;if(n.begun=!0,!e.url||typeof Worker>"u")return void n.onPage();let a;try{a=new Worker(e.url,{type:"module"})}catch(r){return console.warn("no cloth worker, solving on the page",r),void n.onPage()}a.onmessage=({data:r})=>{r.type==="ready"?t(r):n.known(r.beat,new Float32Array(r.data))},a.onerror=r=>{console.warn("the cloth worker failed, solving on the page",r.message||r),n.worker=null,n.inFlight=!1,n.onPage()},a.postMessage({type:"init",dir:e.dir,top:e.top}),n.worker=a},async onPage(){let{createBeats:a}=await Re(()=>import("./cloth-sim-M63R6NMY.js"),"the washing");n.clock=n.shown=n.asked=n.newest=0,n.states.fill(null),n.sim=a(e,(r,s)=>n.known(r,s)),t(n.sim.sim.shape())},async prepare(a){n.start();let r=await o;return a.updateWorldMatrix(!0,!1),n.hang(a,r)},hang(a,{near:r,far:s,farther:i,lies:h,sewn:d,folds:v,across:f,down:p,first:u}){let l=new $e,b=u.length/S1,y=new Float32Array(b*3),E=new Float32Array(b*3);l.setAttribute("position",new ye(y,3)),l.setAttribute("normal",new ye(E,3)),l.setAttribute("aCloth",new ye(h,4)),l.setAttribute("aSewn",new ye(d,4)),l.setAttribute("aFold",new ye(v,3,!0)),l.setAttribute("aAcross",new ye(f,3,!0)),l.setAttribute("aDown",new ye(p,3,!0)),l.setIndex(new ye(r,1)),l.boundingSphere=new To(new K(xt.mid[0],pa(0)-.5,xt.mid[1]),3.7);let x=n.mesh=new Te(l,a.material);return x.name="The washing",x.userData={keepPainted:!0,shadowDynamic:!0,dynamic:!0,lod:{near:l.index,far:new ye(s,1),sun:new ye(i,1),on:"near"}},n.levels=[{error:.0045,from:20,index:x.userData.lod.far}],n.count=b,n.first=u,n.show(u),n.posts=ny(a.geometry,a.matrixWorld),a.geometry.index&&a.geometry.setIndex(n.posts(a.geometry.index)),x},show(a){let r=n.mesh.geometry.attributes.position,s=n.mesh.geometry.attributes.normal,i=r.array,h=s.array;for(let d=0,v=0;v<i.length;d+=6,v+=3)i[v]=a[d],i[v+1]=a[d+1],i[v+2]=a[d+2],h[v]=a[d+3],h[v+1]=a[d+4],h[v+2]=a[d+5];r.needsUpdate=s.needsUpdate=!0},known(a,r){let s=Math.floor(n.shown/ha)-1;for(let i=0;i<La;i++)n.states[i]&&(n.beats[i]<s||i===a%La)&&(n.back.push(n.states[i].buffer),n.states[i]=null);n.states[a%La]=r,n.beats[a%La]=a,n.newest=a,a>=n.asked&&(n.inFlight=!1)},at(a){return a>0?n.states[a%La]:n.first},passer(a){let r=n.who,s=n.eye;if(!s||!(a>0))return;let i=s.x-xt.mid[0],h=s.z-xt.mid[1],d=Math.max(0,Math.abs(i*xt.along[0]+h*xt.along[1])-2.6),v=Math.hypot(d,i*xt.across[0]+h*xt.across[1]),f=s.y>pa(0)+1.2?0:Math.min(1,Math.max(0,(2.4-v)/.9)),p=Math.min(1,a*6),u=r[4]>.01?(s.x-r[0])/a:0,l=r[4]>.01?(s.z-r[1])/a:0,b=Math.max(1,Math.hypot(u,l)/2.2);r[2]+=(u/b-r[2])*p,r[3]+=(l/b-r[3])*p,r[0]=s.x,r[1]=s.z,r[4]+=(f-r[4])*p,r[4]<.002&&(r[4]=0)},step(a){if(!n.mesh||!(n.worker||n.sim))return;a=Math.min(a,oy),n.passer(a);let r=!!n.seen&&!n.seen();if(r&&n.clock>8){n.fresh=!0;return}let s=(Hc[1]-(n.clock-n.newest*ha))/(Hc[1]-Hc[0]);n.pace+=((s>1?1:s<0?0:s)-n.pace)*Math.min(1,a*4),n.pace>.995&&(n.pace=1),a*=n.pace,n.clock+=a;let i=Math.floor(n.clock/ha+1e-6);if(!n.inFlight&&i>n.asked){let[c,L]=e.state(),T=n.who,A=n.back;n.back=[],n.asked=Math.min(i,n.asked+3),n.inFlight=!0;let R={type:"beat",to:n.asked,now:n.clock,U:c,adv:L,who:[T[0]+T[2]*n.late,T[1]+T[3]*n.late,T[2],T[3],T[4]],back:A,fresh:n.fresh};n.fresh=!1,n.worker?n.worker.postMessage(R,A):n.sim.ask(R)}let h=(n.newest-1)*ha,d=n.clock-h;d>n.late?n.late=Math.min(d+.012,.34):n.late+=(xl-n.late)*a*.04,n.late-xl<5e-4&&(n.late=xl);let v=n.clock-n.late-n.shown-a;if(n.shown=Math.max(n.shown,Math.min(h,Math.abs(v)<1e-4?n.clock-n.late:n.shown+a*(1+Math.max(-.35,Math.min(.2,v*2))))),r||!(n.shown>0))return;let f=Math.min(Math.floor(n.shown/ha+1e-9),n.newest-2),p=n.shown/ha-f,u=n.at(f-1),l=n.at(f),b=n.at(f+1),y=n.at(f+2);if(!u||!l||!b||!y)return;let E=p*p,x=E*p,S=-.5*x+E-.5*p,w=1.5*x-2.5*E+1,m=-1.5*x+2*E+.5*p,g=.5*x-.5*E,M=n.mesh.geometry.attributes.position,_=n.mesh.geometry.attributes.normal,k=M.array,z=_.array;for(let c=0,L=0;L<k.length;c+=6,L+=3)k[L]=u[c]*S+l[c]*w+b[c]*m+y[c]*g,k[L+1]=u[c+1]*S+l[c+1]*w+b[c+1]*m+y[c+1]*g,k[L+2]=u[c+2]*S+l[c+2]*w+b[c+2]*m+y[c+2]*g,z[L]=l[c+3]+(b[c+3]-l[c+3])*p,z[L+1]=l[c+4]+(b[c+4]-l[c+4])*p,z[L+2]=l[c+5]+(b[c+5]-l[c+5])*p;M.needsUpdate=_.needsUpdate=!0}};return n}function hv({islandTop:e,clothWorkerUrl:t,syncCloth:o,field:n=[160,80]}){let a={t:{value:0},on:!0,spd:{value:1.8},gust:{value:new K(.9207,.3903,0)}},r=e;function s(S,w){let m=Math.sin(S*127.1+w*311.7)*43758.5453;return m-Math.floor(m)}let i=new Float64Array(256*6).fill(NaN);function h(S,w,m){i[S]=w,i[S+1]=m,i[S+2]=s(w,m),i[S+3]=s(w+1,m),i[S+4]=s(w,m+1),i[S+5]=s(w+1,m+1)}function d(S,w){let m=((w&15)*16+(S&15))*6;return(i[m]!==S||i[m+1]!==w)&&h(m,S,w),m+2}function v(S,w){let m=Math.floor(S),g=Math.floor(w),M=S-m,_=w-g;M=M*M*(3-2*M),_=_*_*(3-2*_);let k=d(m,g),z=i[k],c=i[k+1],L=i[k+2],T=i[k+3];return(z*(1-M)+c*M)*(1-_)+(L*(1-M)+T*M)*_}let f=new Float64Array(8),p=(S,w)=>{f[S]=i[w],f[S+1]=i[w+1],f[S+2]=i[w+2],f[S+3]=i[w+3]},u=Nr.toHalfFloat;function l(){let S=0,w=0;for(;S===0;)S=Math.random();for(;w===0;)w=Math.random();return Math.sqrt(-2*Math.log(S))*Math.cos(2*Math.PI*w)}let b={x:NaN,y:NaN,z:NaN},y={dir:new Me(.92,.39).normalize(),mean:1.8,U:1.8,Us:1.8,adv:0,step(S){let m=.42*Math.sqrt(Math.max(this.mean,.3)/3);this.U+=.18*(this.mean-this.U)*S+m*Math.sqrt(S)*l(),this.U=Math.max(0,Math.min(this.U,this.mean*1.6+.5)),this.adv+=this.U*.85*S,this.Us+=(this.U-this.Us)*Math.min(1,S/2.5),a.spd.value=this.Us,a.gust.value.set(this.dir.x,this.dir.y,this.adv*1.7)},at(S,w,m,g){return b.x=S,b.y=w,b.z=m,this.atPoint(b,g)},atPoint({x:S,y:w,z:m},g){let M=this.dir,_=S*M.x+m*M.y-this.adv,k=-S*M.y+m*M.x,z=v(_*.04,k*.1),c=v(_*.17+7.3,k*.24-3.1),L=.45+1*z+.35*(c-.5),T=.55+.45*Math.min(Math.max((w-r+.4)/5,0),1),A=this.U*L*T,R=(c-.5)*.45,D=Math.cos(R),N=Math.sin(R);return g.x=A*(M.x*D-M.y*N),g.y=A*(M.x*N+M.y*D),g}},E={W:n[0],H:n[1],box:null,tex:null,d:null,v:null,w0:null,uMin:{value:new Me},uSize:{value:new Me(1,1)},uTex:{value:null},uLean:{value:10},uFlut:{value:.03},init(S){this.box=S;let w=this.W*this.H;this.d=new Float32Array(w*2),this.v=new Float32Array(w*2),this.w0=new Float32Array(w);for(let m=0;m<this.H;m++)for(let g=0;g<this.W;g++)this.w0[m*this.W+g]=2*Math.PI*(1.15+.09*(v(g*.11,m*.13)-.5));this.data=new Uint16Array(w*4),this.tex=new Do(this.data,this.W,this.H,pn,Qo),this.tex.minFilter=this.tex.magFilter=no,this.tex.wrapS=this.tex.wrapT=Hs,this.tex.needsUpdate=!0,this.uTex.value=this.tex,this.uMin.value.set(S.min.x,S.min.z),this.uSize.value.set(S.max.x-S.min.x,S.max.z-S.min.z)},step(S){if(!this.box)return;let{W:w,H:m,d:g,v:M,w0:_,data:k}=this,z=this.uSize.value.x/w,c=this.uSize.value.y/m,L=this.uMin.value.x,T=this.uMin.value.y,A=.38,R=.7,D=.16,N=3,O=y.dir.x,P=y.dir.y,W=y.adv,C=y.Us,U=.55+.45*Math.min(Math.max((r+.4-r+.4)/5,0),1),$=.35,V=(1-$)*1.05*y.mean*y.mean*U*U,H=R*V*O,B=R*V*P,I=R*$,Y=NaN,ae=NaN,ee=NaN,te=NaN;for(let j=0;j<m;j++){let J=T+(j+.5)*c,ie=J*P,Z=J*O;for(let ne=0;ne<w;ne++){let oe=j*w+ne,Q=oe*2,le=L+(ne+.5)*z,he=le*O+ie-W,pe=-le*P+Z,me=he*.04,X=pe*.1,re=Math.floor(me),ce=Math.floor(X);me-=re,X-=ce,me=me*me*(3-2*me),X=X*X*(3-2*X),(re!==Y||ce!==ae)&&(Y=re,ae=ce,p(0,d(re,ce)));let ke=(f[0]*(1-me)+f[1]*me)*(1-X)+(f[2]*(1-me)+f[3]*me)*X;me=he*.17+7.3,X=pe*.24-3.1,re=Math.floor(me),ce=Math.floor(X),me-=re,X-=ce,me=me*me*(3-2*me),X=X*X*(3-2*X),(re!==ee||ce!==te)&&(ee=re,te=ce,p(4,d(re,ce)));let we=(f[4]*(1-me)+f[5]*me)*(1-X)+(f[6]*(1-me)+f[7]*me)*X,Oe=C*(.45+1*ke+.35*(we-.5))*U,Ae=(we-.5)*.45,Ne=Math.cos(Ae),_e=Math.sin(Ae),Ee=Oe*(O*Ne-P*_e),ot=Oe*(O*_e+P*Ne),je=Math.sqrt(Ee*Ee+ot*ot),Ye=_[oe],Vt=ne>0?Q-2:Q,_t=ne<w-1?Q+2:Q,Ot=j>0?Q-2*w:Q,Ct=j<m-1?Q+2*w:Q,ca=g[Vt]+g[_t]+g[Ot]+g[Ct]-4*g[Q],mn=g[Vt+1]+g[_t+1]+g[Ot+1]+g[Ct+1]-4*g[Q+1],Vo=H+I*je*Ee-Ye*Ye*g[Q]-2*A*Ye*M[Q]+N*ca,Oa=B+I*je*ot-Ye*Ye*g[Q+1]-2*A*Ye*M[Q+1]+N*mn;M[Q]+=Vo*S,M[Q+1]+=Oa*S,g[Q]+=M[Q]*S,g[Q+1]+=M[Q+1]*S;let dn=Math.sqrt(g[Q]*g[Q]+g[Q+1]*g[Q+1]);dn>D&&(g[Q]*=D/dn,g[Q+1]*=D/dn),k[oe*4]=u(g[Q]),k[oe*4+1]=u(g[Q+1]),k[oe*4+2]=u(je)}}this.tex.needsUpdate=!0}},x=dv({url:o?null:t,dir:y.dir.toArray(),top:r,state:()=>[y.U,y.adv]});return{WIND:a,Wind:y,Grass:E,Cloth:x}}function pv({onReport:e,onEnd:t}){let o=document.getElementById("loading"),n=o&&o.querySelector(".fill"),a=o&&o.querySelector(".pct"),r=-1,s=0,i=0,h=0,d="loading",v=u=>{if(!Number.isFinite(u))return;s=Math.max(s,Math.min(1,u));let l=s===1?100:Math.min(99,Math.round(s*100));l!==r&&(r=l,o?.report?.(l),n&&(n.style.transform="scaleX("+l/100+")"),a&&(a.textContent=l+"%"),o&&o.setAttribute("aria-valuenow",String(l)))},f=u=>{Number.isFinite(u)&&(i=Math.max(i,u),v(i))},p=u=>{clearInterval(h),h=setInterval(()=>{if(s>=u-5e-4){clearInterval(h);return}v(Math.max(i,s+(u-s)*.08))},120)};return v(.02),e(u=>{if(u.type==="progress"&&u.total)f(.02+.43*Math.min(1,u.loaded/u.total));else if(u.type==="stage"){let l={decoding:[.45,.6],building:[.6,.76],expanding:[.78,.803],warming:[.76,.99]}[u.stage];l&&typeof u.frac=="number"?(clearInterval(h),f(l[0]+(l[1]-l[0])*Math.min(1,u.frac))):l&&(f(l[0]),p(u.stage==="warming"?.855:l[1]))}else u.type==="ready"&&(clearInterval(h),f(1))}),addEventListener("message",u=>{u.origin!==location.origin||u.source!==window.parent||!u.data||d==="done"||u.data.isola==="progress"&&typeof u.data.f=="number"&&f(Math.min(.99,u.data.f))}),{ready(){d!=="done"&&(d="done",clearInterval(h),t())},get state(){return d}}}var vv=e=>(e=Math.min(1,Math.max(0,e)),e*e*(3-2*e)),Wc=e=>Math.atan2(Math.sin(e),Math.cos(e)),ay=1.9;function xv({camera:e,canvas:t,FLY:o,moving:n,groundY:a,trunk:r,onChange:s,enabled:i,lens:h=()=>{}}){let d={up:1.2,ahead:.1,lean:.46,dip:.2,nod:.09,wide:{fov:48,pitch:.052},tall:{fov:64,pitch:.067},open:40.2,near:.12,down:-1.15,high:.75},v=(Z=innerWidth/innerHeight)=>{let ne=vv((Z-.5)/1.1),oe=d.tall,Q=d.wide,le=oe.fov+(Q.fov-oe.fov)*ne,he=2*Math.atan(Math.tan(d.open*Math.PI/180)/Z)*180/Math.PI;return{fov:Math.min(le,Math.max(32,he)),pitch:oe.pitch+(Q.pitch-oe.pitch)*ne}},f=0,p=null,u=()=>p?p.lens(innerWidth/innerHeight):v(),l=Z=>{Z===f&&!Z||(f=Z,h(Z,u().fov,d.near))},b=null,y=[],E="free",x=null,S=new o1,w=new Me;function m(Z){Z.updateWorldMatrix(!0,!1);let ne=Z.geometry;ne.boundingBox||ne.computeBoundingBox();let oe=ne.boundingBox.clone(),Q=ne.attributes.position,le=-1/0,he=new K,pe=(oe.max.x-oe.min.x)*.2,me=(oe.min.z+oe.max.z)/2;if(Q&&Q.array)for(let ke=0;ke<Q.count;ke++)he.fromBufferAttribute(Q,ke),Math.abs(he.x)<pe&&he.z>me&&he.y>le&&(le=he.y);Number.isFinite(le)||(le=oe.min.y+(oe.max.y-oe.min.y)*.4);let X=Z.matrixWorld.clone(),re=new K(0,le,me+(oe.max.z-me)*.15).applyMatrix4(X),ce=new K().setFromMatrixColumn(X,2);ce.y=0,ce.normalize(),b={mat:X,inv:X.clone().invert(),bb:oe,seat:re,fwd:ce}}function g(Z,ne=0){Z.updateWorldMatrix(!0,!1);let oe=Z.geometry;oe.boundingBox||oe.computeBoundingBox();let Q=oe.boundingBox.clone();ne&&Q.expandByScalar(-ne),y.push({inv:Z.matrixWorld.clone().invert(),bb:Q})}let M=new K,_=new K,k=new tt,z=new Cf,c=new K;function L(Z,ne,oe,Q,le){if(M.copy(oe.origin).applyMatrix4(Z),_.copy(oe.direction).transformDirection(Z),k.copy(ne),Q){let he=new K().setFromMatrixColumn(le,0).length(),pe=new K().setFromMatrixColumn(le,1).length(),me=new K().setFromMatrixColumn(le,2).length();k.min.x-=Q/he,k.max.x+=Q/he,k.min.y-=Q/pe,k.max.y+=Q/pe,k.min.z-=Q/me,k.max.z+=Q/me}return z.set(M,_),z.intersectBox(k,c)?c.applyMatrix4(Z.clone().invert()).distanceTo(oe.origin):1/0}function T(Z,ne,oe){if(!b||!i())return!1;let Q=t.getBoundingClientRect();w.set((Z-Q.left)/Q.width*2-1,-((ne-Q.top)/Q.height)*2+1),e.updateMatrixWorld(),S.setFromCamera(w,e);let le=S.ray,he=b.seat.distanceTo(le.origin),pe=Q.height/2/Math.tan(e.fov*Math.PI/360),me=Math.max(.05,(oe?14:4)*he/pe),X=L(b.inv,b.bb,le,me,b.mat);if(!Number.isFinite(X))return!1;for(let re of y)if(L(re.inv,re.bb,le,0,null)<X-.3)return!1;if(r()){let re=r(),ce=le.origin.x-re.x,ke=le.origin.z-re.z,we=le.direction.x,Oe=le.direction.z,Ae=we*we+Oe*Oe,Ne=2*(ce*we+ke*Oe),_e=ce*ce+ke*ke-.6*.6,Ee=Ne*Ne-4*Ae*_e;if(Ae>1e-9&&Ee>0){let ot=(-Ne-Math.sqrt(Ee))/(2*Ae);if(ot>0&&ot<X-.3&&le.origin.y+le.direction.y*ot<re.top)return!1}}return!0}let A=(Z,ne,oe,Q=new K)=>Q.set(b.seat.x+b.fwd.x*oe-b.fwd.z*Z,b.seat.y+ne,b.seat.z+b.fwd.z*oe+b.fwd.x*Z),R=()=>Math.atan2(-b.fwd.x,-b.fwd.z);function D(Z,ne,oe=new K){A(0,d.up+Math.sin(ne)*d.nod,d.ahead,oe);let Q=d.lean+d.dip*vv((-ne-.15)/.75);return oe.x+=Math.sin(Z)*Q,oe.z+=Math.cos(Z)*Q,oe}let N=()=>{let Z=R(),{pitch:ne}=v();return{pos:D(Z,ne),yaw:Z,pitch:ne}};function O(){let Z=new K;b.mat.decompose(new K,new It,Z);let ne=b.seat.clone().applyMatrix4(b.inv),oe=A(0,0,(b.bb.max.z-ne.z)*Z.z+ay+.35),Q=r();if(Q){let le=oe.x-Q.x,he=oe.z-Q.z,pe=Math.hypot(le,he);if(pe<Q.r+.2){let me=(Q.r+.2)/Math.max(pe,.001);oe.x=Q.x+le*me,oe.z=Q.z+he*me}}return oe.y=Math.max(1.2,a(oe.x,oe.z)+1.8),{pos:oe,yaw:o.yaw,pitch:Math.max(-.1,Math.min(.2,o.pitch))}}let P=Z=>(Z=Math.pow(Z,.85),Z*Z*Z*(Z*(6*Z-15)+10));function W(Z){let ne=0;for(let me=1;me<Z.length;me++)ne+=Math.hypot(Z[me].x-Z[me-1].x,Z[me].z-Z[me-1].z);let oe=Math.min(600,Math.max(8,Math.ceil(ne/.08))),Q=ne/oe,le=[Z[0]],he=1,pe=0;for(let me=1;me<oe;me++){let X=Z[he-1],re=Z[he],ce=Math.hypot(re.x-X.x,re.z-X.z);for(;me*Q-pe>ce&&he<Z.length-1;)pe+=ce,he++,X=re,re=Z[he],ce=Math.hypot(re.x-X.x,re.z-X.z);let ke=(me*Q-pe)/(ce||1);le.push({x:X.x+(re.x-X.x)*ke,z:X.z+(re.z-X.z)*ke})}if(le.push(Z.at(-1)),Z.length>2)for(let me=Math.ceil(2*(.4/Q)**2)+6;me--;){let X=le[0];for(let re=1;re<oe;re++){let ce=le[re];le[re]={x:ce.x*.5+(X.x+le[re+1].x)*.25,z:ce.z*.5+(X.z+le[re+1].z)*.25},X=ce}}return{p:le,L:ne}}let C=.8,U=new K;function $(Z,ne,oe,Q,le=Wc(ne.yaw-o.yaw)){let he=(Q==="seated"?o.vel:U).clone().setY(0).clampLength(0,3);U.set(0,0,0),x={lens:f,T:oe,from:{y:e.position.y,yaw:o.yaw,pitch:o.pitch},turn:le,end:ne,way:oe?W([{x:e.position.x,z:e.position.z},...Z,{x:ne.pos.x,z:ne.pos.z}]):null,coast:he,t:0,next:Q}}function V(Z){let ne=Z.x-b.seat.x,oe=Z.z-b.seat.z,Q=b.fwd,le=-ne*Q.z+oe*Q.x,he=ne*Q.x+oe*Q.z,pe=r(),me=le<0?-1:1,X=[];if(he<.9&&!(Math.abs(le)<1.2&&he>.2)){if(pe){let re=A(me*2.1,0,-.3),ce=re.x-Z.x,ke=re.z-Z.z,we=Math.min(1,Math.max(0,((pe.x-Z.x)*ce+(pe.z-Z.z)*ke)/(ce*ce+ke*ke||1)));Math.hypot(Z.x+ce*we-pe.x,Z.z+ke*we-pe.z)<1.1&&(me=-me)}(Math.abs(le)<1.6||he<-.6)&&X.push(A(me*2.15,0,-.3)),X.push(A(me*1.35,0,.95))}else he>1.1&&X.push(A(Math.max(-.5,Math.min(.5,le)),0,.9));return{list:X,way:me}}function H(){let{list:Z,way:ne}=V(e.position),oe=N(),Q=Wc(oe.yaw-o.yaw);Math.abs(Q)>2.6&&Q*ne>0&&(Q-=ne*2*Math.PI);let le=0,he=e.position;for(let pe of[...Z,oe.pos])le+=Math.hypot(pe.x-he.x,pe.z-he.z),he=pe;$(Z,oe,Math.min(7.2,Math.max(2.9,1.6+.85*Math.pow(le,.62),2.2+.75*Math.abs(Q))),"seated",Q)}function B(Z,ne=null){if(!(!(b||ne)||E==="in"||E==="seated")){if(p=ne,E="in",s(!0),p){let oe=p.pose(innerWidth/innerHeight),Q=Wc(oe.yaw-o.yaw);$([],oe,Z?0:p.lasts(e.position.distanceTo(oe.pos),Math.abs(Q)),"seated",Q),Z&&Y(0);return}Z?($([],N(),0,"seated"),Y(0)):H()}}function I(){if(E!=="seated"&&E!=="in")return;if(p){$([],p.out(o),p.up,"free"),E="out",s(!1);return}let Z=E==="seated"||e.position.distanceTo(b.seat)<1.6,ne=O(),oe=Z?[]:V(e.position).list;$(oe,ne,Z?1.7:2.2,"free"),E="out",s(!1)}function Y(Z){if(E!=="free"){if((E==="seated"||E==="in")&&n()&&I(),o.vel.set(0,0,0),o.goal?.set(0,0,0),x){let ne=x;ne.t=Math.min(ne.T,ne.t+Z);let oe=ne.T>0?ne.t/ne.T:1,Q=P(oe),{from:le,end:he}=ne;if(oe<1){let{p:pe}=ne.way,me=ne.t<C?ne.t*(1-ne.t/C)**3:0,X=Q*(pe.length-1),re=Math.min(pe.length-2,Math.floor(X)),ce=X-re;U.copy(e.position),e.position.set(pe[re].x+(pe[re+1].x-pe[re].x)*ce+ne.coast.x*me,le.y+(he.pos.y-le.y)*Q,pe[re].z+(pe[re+1].z-pe[re].z)*ce+ne.coast.z*me),Z>0&&U.subVectors(e.position,U).divideScalar(Z),o.yaw=le.yaw+ne.turn*Q,o.pitch=le.pitch+(he.pitch-le.pitch)*Q}else e.position.copy(he.pos),o.yaw=le.yaw+ne.turn,o.pitch=he.pitch,U.set(0,0,0);o.lookX=o.lookY=0,l(ne.lens+((ne.next==="seated"?1:0)-ne.lens)*Q),e.rotation.set(o.pitch,o.yaw,0,"YXZ"),ne.t>=ne.T&&(E=ne.next,x=null,p&&(E==="free"?p=null:p.settle()));return}E==="seated"&&(l(1),p?p.keep(o,Z,e.position):(o.pitch=Math.max(d.down,Math.min(d.high,o.pitch)),D(o.yaw,o.pitch,e.position)),e.rotation.set(o.pitch,o.yaw,0,"YXZ"))}}let ae=null,ee=null,te=0,j=0,J=!1;t.addEventListener("pointerdown",Z=>{Z.isPrimary&&Z.button===0&&(ee={id:Z.pointerId,x:Z.clientX,y:Z.clientY,t:performance.now()})}),addEventListener("pointerup",Z=>{let ne=ee;if(ee=null,!ne||Z.pointerId!==ne.id)return;let oe=Z.pointerType!=="mouse",Q=oe?12:6;Math.hypot(Z.clientX-ne.x,Z.clientY-ne.y)>Q||performance.now()-ne.t>600||(E==="free"&&T(Z.clientX,Z.clientY,oe)?B(!1):E==="free"&&ae&&(w.set(Z.clientX/innerWidth*2-1,1-Z.clientY/innerHeight*2),e.updateMatrixWorld(),S.setFromCamera(w,e),ae.hit(S.ray)&&B(!1,ae)))}),t.addEventListener("pointermove",Z=>{if(Z.pointerType!=="mouse"||Z.buttons){J&&ie(!1);return}let ne=Z.clientX,oe=Z.clientY,Q=()=>{te=performance.now(),ie(E==="free"&&T(ne,oe,!1))};clearTimeout(j),performance.now()-te>60?Q():j=setTimeout(Q,60)}),t.addEventListener("pointerleave",()=>ie(!1));function ie(Z){Z!==J&&(J=Z,document.body.classList.toggle("over-bench",Z))}return{addBench:m,addOccluder:g,get offer(){return ae},set offer(Z){ae=Z},tick:Y,sit:B,stand:I,pose:N,headAt:D,holds:()=>E!=="free",release(){E!=="free"&&(E="free",x=null,l(0),s(!1),p=null)},refit(){f&&h(f,u().fov,d.near)},lens:v,get state(){return E},get place(){return p},ready:()=>!!b&&i(),far:Z=>b?Math.hypot(Z.x-b.seat.x,Z.z-b.seat.z):1/0,get info(){return b&&{seat:b.seat.toArray(),fwd:b.fwd.toArray(),ground:a(b.seat.x,b.seat.z)}},LOOK:d}}function gv(e,t){let o=e.matrixWorld.clone().invert(),n=new Le,a=mi(o),r=new $t,s=new tt,i=new K,h=new K,d=[],v=new WeakMap;function f(y){if(!y.isPerspectiveCamera||y.isArrayCamera||!e.visible)return 0;y.updateWorldMatrix(!0,!1),n.multiplyMatrices(o,y.matrixWorld),i.setFromMatrixPosition(n);let E=i.z>t.z[1]?1:i.z<t.z[0]?-1:0;if(!E||i.y<.2||i.y>3.2)return 0;let x=t.z[E>0?1:0];if(Math.abs(i.z-x)>5)return 0;n.multiply(y.projectionMatrixInverse);for(let S=0;S<4;S++)if(h.set(S&1?1:-1,S&2?1:-1,-1).applyMatrix4(n),(h.z-x)*E<.1||(h.sub(i),h.z*E>=0)||(h.multiplyScalar((x-.4*E-i.z)/h.z).add(i),!(h.x>t.x[0]+.6&&h.x<t.x[1]-.6&&h.y>-.35&&h.y<3.3)))return 0;return E}function p(y){y?.visible&&(y.visible=!1,d.push(y))}function u(y,E){if(!y.visible||y.castShadow||!y.geometry.boundingBox)return;let x=v.get(y);x||(y.updateWorldMatrix(!0,!1),x=y.geometry.boundingBox.clone().applyMatrix4(n.multiplyMatrices(o,y.matrixWorld)),v.set(y,x)),(E>0?x.max.z<t.z[1]-1.5:x.min.z>t.z[0]+1.5)&&p(y)}function l(y,E,x,S){let w=f(y);if(w){if(p(E),S){n.multiplyMatrices(y.projectionMatrix,y.matrixWorldInverse).multiply(e.matrixWorld),r.setFromProjectionMatrix(n);let m=t.z[w>0?1:0],g=(M,_)=>{!M.visible||!M.geometry.boundingBox||(s.copy(a.local(M,_)),w>0?s.min.z=Math.max(s.min.z,m-.45):s.max.z=Math.min(s.max.z,m+.45),(s.isEmpty()||!r.intersectsBox(s))&&a.omit(M))};for(let{mesh:M,drift:_}of S)g(M,_);for(let M of x)g(M.mesh,1.05);return}for(let m of x)u(m.mesh,w)}}function b(){for(a.end();d.length;)d.pop().visible=!0}return{covered:f,begin:l,end:b}}var wv=[.003,.006],Pc=6e3;function yv({camera:e,size:t=512,share:o=.05,knobs:n={}}){let a=[],r=[],s=new K,i=new K;function h(f,p=0){f.geometry.boundingSphere||f.geometry.computeBoundingSphere(),a.some(u=>u.o===f)||a.push({o:f,least:p})}function d(){if(n.lakeLevels===!1)return;let f=.5*t*Math.abs(e.projectionMatrix.elements[5])/o;for(let{o:p,least:u}of a){let l=p.geometry,b=l.index,y=l.boundingSphere;p.getWorldScale(i);let E=s.copy(y.center).applyMatrix4(p.matrixWorld).distanceTo(e.position)-y.radius*Math.max(i.x,i.y,i.z),x=b;for(let{error:S,index:w}of p.userData.lod?.fine||[])w.count<x.count&&(S<=u||E>S*f)&&(x=w);x!==b&&(r.push(p,b),l.setIndex(x))}}function v(){for(;r.length;){let f=r.pop();r.pop().geometry.setIndex(f)}}return{add:h,mirror:d,main:v,list:a}}var Oc=5e4,bv=e=>e.isInterleavedBufferAttribute?e.data:e,Cc=e=>{let t=e.getWorldScale(new K);return Math.max(t.x,t.y,t.z)||1};function _v(e,t){let o=new Set;for(let a of t){for(let r of Object.values(a.geometry.attributes))o.add(bv(r));a.geometry.index&&o.add(a.geometry.index)}let n=[];return e.traverse(a=>{a.isMesh&&a.geometry&&Object.values(a.geometry.attributes).some(r=>o.has(bv(r)))&&n.push(a)}),n}function Sv(e,t,{workerUrl:o,ratio:n=.2,error:a=.03,far:r=null,farOnly:s=[],keep:i=new Set}){return new Promise((h,d)=>{let v;try{v=new Worker(o,{type:"module"})}catch(y){d(y);return}let f=[],p=performance.now(),u=0,l=(y,E,x,S)=>{let w=y.geometry,m=w.index,g=w.attributes.position;if(!m||!m.array||!g||w.groups.length)return;let M=g.count,_=new Float32Array(M*3);for(let z=0;z<M;z++)_[z*3]=g.getX(z),_[z*3+1]=g.getY(z),_[z*3+2]=g.getZ(z);let k=new Uint32Array(m.array);f.push({id:u,o:y,level:E,before:k.length/3,n:M}),v.postMessage({id:u++,index:k,positions:_,target:Math.max(3,Math.floor(k.length*x/3)*3),error:S/Cc(y),lock:E==="near"},[k.buffer,_.buffer])};for(let y of e)l(y,"near",y.userData.lightenRatio||n,y.userData.lightenError||a),r&&l(y,"far",r.ratio,r.error);if(r)for(let y of s)l(y,"far",r.ratio,r.error);if(!f.length){v.terminate(),h([]);return}let b=new Map;v.onerror=y=>{v.terminate(),d(y.error||new Error(y.message))},v.onmessage=({data:{id:y,index:E}})=>{if(b.set(y,E),b.size<f.length)return;v.terminate();for(let w of t)w.geometry.dispose();let x=new Map;for(let w of f){let m=b.get(w.id),g=new ye(w.n<=65536?new Uint16Array(m):m,1),M=w.o.userData.lod||(w.o.userData.lod={near:w.o.geometry.index,far:null,on:"near"});w.level==="near"?(w.o.geometry.setIndex(g),M.near=g):M.far=g;let _=x.get(w.o)||x.set(w.o,[w.o.name,w.before,w.before,w.before]).get(w.o);_[w.level==="near"?2:3]=m.length/3}for(let w of t)i.has(w.geometry)||Za(w,new Set);let S=[...x.values()];S.forEach(w=>w.push(Math.round(performance.now()-p))),h(S)}})}function gl(e){return e.filter(t=>t.geometry.index&&t.geometry.index.array&&t.geometry.attributes.position&&!t.geometry.groups.length).map(t=>{let o=t.geometry.attributes.position,n=o.count,a=new Float32Array(n*3);for(let r=0;r<n;r++)a[r*3]=o.getX(r),a[r*3+1]=o.getY(r),a[r*3+2]=o.getZ(r);return{o:t,positions:a,index:new Uint32Array(t.geometry.index.array),n,scale:Cc(t)}})}function Ev(e,{workerUrl:t,ratio:o=.04,error:n=.4,fine:a=null,later:r=s=>s()}){return new Promise((s,i)=>{let h;try{h=new Worker(t,{type:"module"})}catch(u){i(u);return}let d=performance.now(),v=new Map,f=[];for(let u of e)if(u.before=u.index.length/3,o&&f.push({j:u,ratio:o,error:n}),a)for(let l of a.errors)f.push({j:u,ratio:0,error:l,fine:!0});let p=f.length;if(!p){h.terminate(),s([]);return}h.onerror=u=>{h.terminate(),i(u.error||new Error(u.message))},h.onmessage=({data:{id:u,index:l}})=>{let{j:b,error:y,fine:E}=f[u],x=new ye(b.n<=65536?new Uint16Array(l):l,1),S=v.get(b)||v.set(b,[b.o.name,b.before,0]).get(b),w=b.o.userData.lod||(b.o.userData.lod={near:b.o.geometry.index,far:null,on:"near"});if(E?((S.fine||={})[y]=l.length/3,l.length<w.near.count/2&&((w.fine||=[]).push({error:y,index:x}),w.fine.sort((m,g)=>m.error-g.error))):(w.far=x,S[2]=l.length/3),--p===0){if(h.terminate(),a)for(let{o:g}of e){let{near:M,fine:_}=g.userData.lod;_&&r(()=>qc(g,a.moving.includes(g)?_.at(-1).index:M))}let m=[...v.values()];m.forEach(g=>g.push(Math.round(performance.now()-d))),s(m)}},f.forEach(({j:u,ratio:l,error:b},y)=>{let E=f[y+1]?.j!==u,x=E?u.index:u.index.slice(),S=E?u.positions:u.positions.slice();h.postMessage({id:y,index:x,positions:S,target:Math.max(3,Math.floor(u.before*l)*3),error:b/u.scale,lock:!1},[x.buffer,S.buffer]),E&&(u.index=u.positions=null)})})}var ry=e=>{let t=e.getWorldScale(new K),o=Math.max(t.x,t.y,t.z);return o/Math.min(t.x,t.y,t.z)<1.01?null:t.toArray().map(n=>n/o)};function Fc(e){return e.filter(t=>(t.userData.lod?.near||t.geometry.index)?.array&&t.geometry.attributes.position&&!t.geometry.groups.length).map(t=>{let o=t.geometry,n=o.attributes.position.count,a=r=>{let s=new Float32Array(n*r.itemSize);for(let i=0,h=0;i<n;i++)for(let d=0;d<r.itemSize;d++)s[h++]=r.getComponent(i,d);return s};return{o:t,n,index:new Uint32Array((t.userData.lod?.near||o.index).array),positions:a(o.attributes.position),scale:Cc(t),stretch:ry(t),attributes:Object.keys(o.attributes).filter(r=>r!=="position"&&!/^(_tree_id|_height|_phase|aDye|aCloth)$/.test(r)).map(r=>({name:r,size:o.attributes[r].itemSize,array:a(o.attributes[r])}))}})}function ws(e,t=3e3,o=()=>!1){let n=new Map,a=[];e.traverse(s=>{s.isMesh&&n.set(s.geometry,(n.get(s.geometry)||0)+1)});let r=s=>{for(;s;s=s.parent)if(s.userData.graded)return!0;return!1};return e.traverse(s=>{let i=s.geometry;!s.isMesh||!s.frustumCulled||/grass/.test(s.name)||s.isSkinnedMesh||s.isInstancedMesh||s.isBatchedMesh||i.isInstancedBufferGeometry||Array.isArray(s.material)||!i.index||(s.userData.lod?.near||i.index).count<t*3||i.groups.length||i.morphAttributes.position||i.drawRange.start||i.drawRange.count!==1/0||s.onBeforeRender!==Ia.prototype.onBeforeRender||n.get(i)>1||i.userData.dynamic||s.userData.dynamic||s.userData.lod?.fine||Object.values(i.attributes).some(h=>h.isInstancedBufferAttribute||h.usage===Os)||r(s)||o(s)||a.push(s)}),a}function Ic(e,{workerUrl:t,errors:o=[.003,.006,.01,.02],each:n=()=>{}}){return new Promise((a,r)=>{if(!e.length){a([]);return}let s;try{s=new Worker(t,{type:"module"})}catch(f){r(f);return}let i=[],h=performance.now(),d=0,v=()=>{let{o:f,index:p,positions:u,attributes:l,scale:b,stretch:y}=e[d];s.postMessage({mesh:{index:p,positions:u,attributes:l,scale:b,stretch:y,errors:o,keep:f.userData.keepThin??.5}})};s.onerror=f=>{s.terminate(),r(f.error||new Error(f.message))},s.onmessage=({data:f})=>{let p=e[d],u=p.o.userData.lod||={near:p.o.geometry.index,far:null,on:"near"},l=u.near.count,b=[p.o.name,p.index.length/3,l/3];f.forEach((y,E)=>{y.length>l/1.5||(l=y.length,b.push(l/3),(u.fine||=[]).push({error:o[E],index:new ye(p.n<=65536?new Uint16Array(y):y,1)}))}),i.push(b),n(p),p.index=p.positions=p.attributes=null,++d<e.length?v():(s.terminate(),i.ms=Math.round(performance.now()-h),a(i))},v()})}function qc(e,t){let o=null;e.userData.castIndex=t,e.onBeforeShadow=()=>{o=e.geometry.index,e.geometry.setIndex(t)},e.onAfterShadow=()=>{o&&e.geometry.setIndex(o),o=null}}function Mv(e=!1){let t=[],o=new Float64Array(16);return{add:n=>{t.push(n)},get waiting(){return t.length},look({matrixWorld:{elements:n}}){let a=0;for(let r=0;r<16;r++)a=Math.max(a,Math.abs(n[r]-o[r])),o[r]=n[r];if(e||a>.002)for(;t.length;)t.shift()()}}}function aa({at:e=80,back:t=65}){let o=[],n=new K,a=new K;function r(p){p.geometry.boundingSphere||p.geometry.computeBoundingSphere(),o.push(p)}let s=!1;function i(p){s=!1;for(let u of o){let l=u.userData.lod;if(!l||!l.far)continue;n.copy(u.geometry.boundingSphere.center).applyMatrix4(u.matrixWorld),u.getWorldScale(a);let b=n.distanceTo(p.position)-u.geometry.boundingSphere.radius*Math.max(a.x,a.y,a.z);l.on==="near"&&b>(l.at??e)?(u.geometry.setIndex(l.far),l.on="far",s=!0):l.on==="far"&&b<(l.back??t)&&(u.geometry.setIndex(l.near),l.on="near",s=!0)}}function h(p){return i(p),s}function d(){for(let p of o){let u=p.userData.lod;u&&u.far&&u.on==="near"&&p.geometry.setIndex(u.far)}}function v(){for(let p of o){let u=p.userData.lod;if(u&&u.far&&u.on==="near"){let l=u.drawn||u.near;p.geometry.index!==l&&p.geometry.setIndex(l)}}}function f(p,u,l=1/3){for(let b of o){let y=b.userData.lod;if(!y.fine)continue;n.copy(b.geometry.boundingSphere.center).applyMatrix4(b.matrixWorld),b.getWorldScale(a);let E=n.distanceTo(p.position)-b.geometry.boundingSphere.radius*Math.max(a.x,a.y,a.z),x=y.on==="far"?y.far:y.near;for(let{error:S,index:w,from:m=0}of y.fine)w.count<x.count&&E>(y.drawn===w?.9:1)*Math.max(m,S*u/l)&&(x=w);y.drawn=x,b.geometry.index!==x&&b.geometry.setIndex(x)}}return{add:r,update:h,meshes:o,mirror:d,main:v,eye:f}}var In=typeof WebAssembly=="object"&&jl.supported,Io=In?jl:(await import("./meshopt_decoder_reference.module-4HGMMLP2.js")).MeshoptDecoder;In||console.warn("WebAssembly is unavailable here: the world decodes in plain JS (slower)");Kl();K0();Y0();var Eo="v1049",uf="9f83aca2",Iv,sy=new Promise(e=>{Iv=e}),De=new URLSearchParams(location.search).has("dev");De&&document.body.classList.add("dev");var qv=Promise.resolve(Ph).then(Nm),be=new URLSearchParams(location.search),wo=matchMedia("(hover: none) and (pointer: coarse)").matches,Ie={lodOff:!1,lodRangeOff:!1,mirrorKeep:void 0,kuwLoop:!1,shadow:0,noMirror:!1,mirrorEveryFrame:!1,shadowEveryFrame:void 0,shadowHold:!1,mirrorHold:void 0,mirrorHoldMode:"direction",shadowCache:!0};window.KNOBS=Ie;Ie.slim=e0;var Na=be.has("capture")?null:Vh(),mf=Vi&&!Na;Na&&Ih();var{WORLD_URL:Gv,GLB_URL:Uv,GLB_ABS:Yc,GLB_BYTES:kv,halfMeadow:iy,MEADOW_URL:ly,MEADOW_ABS:cy,MEADOW_SOURCE:Pl,MEADOW_REST_URL:fy,MEADOW_REST_ABS:Vv}=bu(be,De,wo&&In);window.WORLD_URL=Gv;var Wa=pv({onReport:Ch,onEnd:()=>{qo.readyAt||(qo.readyAt=performance.now()),setTimeout(()=>document.body.classList.add("ready"),Vi?1800:300)}}),df,$v=new Promise(e=>{df=e}),jv=async e=>{let t=mf?await qh(Yc,Eo,kv):null;return Re(()=>li({url:Uv,abs:Yc,blob:t,size:kv,asked:e,cache:!Gv&&!De&&!t?"background":!1},(o,n)=>{kt({type:"progress",loaded:o,total:n}),n-o<25e4&&df()}),"the island",Gn)},Kv=e=>(console.error("island_world.glb failed to load",e),Wn("The island could not load."),null),uy=performance.now(),Xv=null,zv=mf?null:new Promise(e=>{Xv=e}),hf=mf?null:jv(Xv).catch(Kv),Yv=C1(Eo),my=wo&&!(De&&be.has("phonesky"))?I1(!0,uf):null;zv&&await Promise.race([zv,new Promise(e=>setTimeout(e,100))]);var ge=(()=>{try{return new Vf({powerPreference:wo?"high-performance":"default",antialias:be.has("aa"),preserveDrawingBuffer:be.has("capture")})}catch(e){throw Wn("This browser could not start WebGL 2 for the island."),e}})();ge.debug.checkShaderErrors=De;hf||=jv().catch(Kv);var Zc=()=>Re($l(()=>import("./ktx2-loader-BCE3HQLV.js"),"the texture reader"),"the texture reader",Gn),Zv=/island_world_phone/.test(Uv),Rl=Wm(ge),Qv=async(e,t)=>Rl?new vi:Object.assign(new(await e).KTX2Loader().setWorkerLimit(Ul).setTranscoderPath(new URL("./basis/",location.href).href).detectSupport(ge),{early:t}),pf=Zv&&!Rl?Zc():null,dy=pf&&F1();for(let e of[pf,window.GRIDS_FETCH])e?.catch(()=>{});wo&&Ac(ge,4);var hy=Promise.all([T1(ge,{size:wo?512:1024}),N1(ge,wo?512:1024),D1(ge)]);z2(ge,()=>Wa.state!=="done"?!1:(nf.last&&!(Na&&performance.now()-Se.ready<6e4)&&Uh({...nf.last,hour:ko?.turn??0,bench:Ue.state!=="free"&&!Ue.place}),!0));ge.shadowMap.enabled=!0;ge.shadowMap.type=Mf;var py=e=>Re(()=>import("./detect-gpu-N7LOP73L.js"),"the table of GPUs").then(t=>t.getGPUTier(e)),Cn=!wo&&!be.get("tier")&&!be.has("capture")?await ma(py({glContext:ge.getContext(),benchmarksURL:"./gpu-benchmarks"}).catch(()=>null),"the table of GPUs",4e3):null,vf=!!(Cn&&Cn.type==="BENCHMARK"&&Cn.tier<=1),vy=vf||!In;In||console.info("no WebAssembly (the JavaScript optimizer is blocked here): the light tier");Cn&&console.info(`gpu: ${Cn.gpu||"?"} rank ${Cn.tier} (${Cn.type})${Cn.fps?" (~"+Cn.fps+" fps in the table)":""}${vf?" - the light tier":""}`);var Jv=!1,Gc=null,Uo=Y2({renderer:ge,q:be,touchFirst:wo,dev:De,knobs:Ie,mirrorTarget:()=>Mo&&Mo.userData.mirror,onDprChange:()=>{Jv&&At.resize()},light:vy,hooks:{samples:e=>{let t=At.samples;return At.setSamples(e),t},kuwHalf:e=>{let t=At.kuwaharaHalf;return At.setKuwaharaHalf(e),t},bladeNear:e=>{let t=Ts.value;return Ts.value=e,fi({near:e,far:Il.value,from:Ha.value.x,to:Ha.value.y,feet:ql.value}),t}}}),ue=Uo.memory,qo=Uo.TIER;be.get("rocks")!=="0"&&qi(ue);var xy=be.get("bench")==="cut"?Promise.resolve(null):Hd(ue);ue&&Ac(ge,4);window.TIER=qo;window.applyDpr=Uo.applyDpr;Object.assign(ge.domElement.style,{display:"block",width:"100%",height:"100%",objectFit:"cover"});ge.setDrawingBufferSize(innerWidth,innerHeight,Uo.fitDpr(Uo.dpr));addEventListener("resize",Uo.requestResize);ge.toneMapping=Df;ge.outputColorSpace=Lo;document.getElementById("app").appendChild(ge.domElement);var xe=new Ro;be.has("noorder")||Wu(Be,ge,xe);var Qc=null,Nt=n2(),ex=e=>{let t=window.HOUSE_WALK;return t?.ajar?t.windows?.glass(e)||null:Ra?.from(e.position)?Ra:null},gy=Sp(xe,bn,Ie,ex,()=>rf,Nt,e=>Ie.storeys!==!1&&window.HOUSE_WALK?.ajar&&window.HOUSE_WALK.storeys?.from(e)||null,e=>Qc?.from(e.position)?Qc:null);xe.background=new ao("#8b95ab");xe.fog=new $f("#98a0b2",900,3400);var Jc={value:null},As={value:new K(.84,.242,.485).normalize()},xf={value:1},Lv=window.GRIDS_FETCH,Fn=await Re($l(async()=>{let e=Lv||fetch("./world-grids.bin?v="+Eo);Lv=null;let t=await e;if(!t.ok)throw new Error("world-grids.bin "+t.status);return Dm(await t.arrayBuffer())},"the ground"),"the ground",Gn).catch(e=>{throw Wn("The island could not load."),e});Qc=g2(Fn.island);var wy=d2(Fn.island),Tr={...Fn.profile,originalGround:Fn.ground},Qe=fu?uu(Fn.island,.02,{trunk:gn}):null,tx=Tr.offsets[se.nodes.house],qe={state:"idle",pending:!1,door:null,load:()=>{}},zt={value:1};for(let e of Object.values(Ui.views))for(let t of["eye","target"])e[t][1]+=tx;var Ba=[],Ol={value:m1(new Qf,"./interior-warm.webp?v="+uf,"the room's paint")};ue&&(Ol.value.userData.halved=!0);Ba.push(Ol.value);Ol.value.colorSpace=Lo;var Pa=be.has("capture")||matchMedia("(prefers-reduced-motion: reduce)").matches,yy=!ue&&(!Pa||De||be.has("capture")),oo=q1({scene:xe,build:uf,plate:my,phone:ue&&!(De&&be.get("phonesky")==="0"),visibleSun:As,visibleSunOn:xf,billow:yy,still:Pa,halve:e=>{ue?hi(e,1024):De&&be.get("sky")==="half"&&hi(e,1024)}});Ba.push(oo.panoTex);oo.billowTex&&Ba.push(oo.billowTex);Jc.value=oo.panoTex;window.SKY=oo;var ox=mv({canvas:ge.domElement}),{camera:de,controls:gf,heroFov:nx,HORIZON:wf,applyHorizon:Cl,LOOKAT:Dl,setCamMode:ax,restoreHero:yf,restoreDefault:rx}=ox,bf=e=>(...t)=>(Ue.release(),e(...t));window.LOOKAT=bf(Dl);window.restoreHero=bf(yf);window.restoreDefault=bf(rx);var{COLLIDE:co,groundY:rt,registerBox:Tv,registerLine:by,buildGroundGrid:_y,collideCamera:sx,brake:Sy}=j2({camera:de,grid:Fn.island}),Ar=R2({groundY:rt});window.COLLIDE=co;window.groundY=rt;var Go=X2({camera:de,controls:gf,groundY:rt,locked:()=>qe.pending,canvas:ge.domElement,hud:document.getElementById("hud"),stickEl:document.getElementById("stick"),collideCamera:(e,t,o)=>{Ue.holds()?(co.rise=0,co.stood=NaN):sx(e,t,o)},brake:(e,t,o)=>{Ue.holds()||Sy(e,t,o)},fov0:nx(innerWidth/innerHeight),touchFirst:wo,onHeroKey:()=>{Ue.release(),yf()}});ox.bindFly(Go);var{FLY:Ut,MOVE:ef,fly:ix,walk:lx}=Go;await new Promise(e=>setTimeout(e,0));var to=Jm({scene:xe,camera:de,groundY:rt,still:Pa,lightTier:ue,wind:()=>bt.gust.value});window.LIFE=to;await new Promise(e=>setTimeout(e,0));var cx=[],ks=null,Uc=(e,...t)=>{ks?ks[e](...t):cx.push([e,t])},Ey=()=>Re(()=>import("./songbird-T4MKUUCO.js"),"the goldfinch").then(async({createSongbird:e})=>{let t=e({scene:xe,camera:de,groundY:rt,obstacles:co,still:be.has("capture"),calm:Pa&&!be.has("capture"),sunward:As,visitor:()=>({seated:Ue.state==="seated"&&!Ue.place||ft?.seated,indoors:!!window.HOUSE_WALK?.walking,free:Wa.state==="done"}),hour:()=>ko?.dark?1:0});for(let[o,n]of cx)t[o](...n);t.root.visible=t.shade.visible=!1;{let o=[];for(let n of[t.root,t.shade])n.traverse(a=>a.isMesh&&o.push(a));await At.prepare(xe,de,o)}window.SONGBIRD=ks=t}).catch(e=>console.warn("the goldfinch did not come",e));window.MOVE=ef;var fx=()=>Go.KEYS.w||Go.KEYS.a||Go.KEYS.s||Go.KEYS.d||!!(ef.f||ef.r),Ue=xv({camera:de,canvas:ge.domElement,FLY:Ut,groundY:rt,trunk:()=>co.trunk,moving:fx,enabled:()=>Wa.state==="done"&&Ut.on&&!qe.pending,lens:(e,t,o)=>{wf.hold=1-e;{let n=window.HOUSE_WALK?.within?.08:co.close?Tc:1.5;de.near=n+(o-n)*Math.min(1,e*2.4)}de.fov=Ut.fov0+(t-Ut.fov0)*e,Cl()},onChange:e=>{document.body.classList.toggle("seated",e),Ue.place?(Ue.place.dim(e),ky()):My(e)}});De&&(window.OPENING=Wa,window.SEAT=Ue);var ko=null,tf=null;function My(e){ko?ko.sit(e):e&&_f()}function _f(){return ia?tf||=Re(()=>import("./hours-AEPUDXOI.js"),"the hours").then(({createHours:e})=>{let t=[];return xe.traverse(o=>{o.material?.name?.startsWith(se.prefixes.houseWindow)&&o.geometry.attributes.position.count===4&&t.push(o)}),e({renderer:ge,scene:xe,camera:de,sky:oo,sea:Mo,sun:la,oilSun:ct,shadow:Ce,post:At,seat:Ue,groundY:rt,panes:t,home:xe.getObjectByName(se.nodes.house),house:()=>window.HOUSE_WALK,warpAt:mo.has("warp")?o=>wx(o,Es):null,life:to,phone:ue,still:Pa})}).then(e=>(ko=e,De&&(window.HOURS=e),e.sit(!Ue.place&&(Ue.state==="in"||Ue.state==="seated")),e)).catch(e=>{tf=null,console.warn("the hours did not load",e)}):null}var Nl=null,Av=null;function ky(){let e=Ue.place;ia&&(Av||=Re(()=>import("./loft-sights-E67E5P3C.js"),"the loft's sights").then(({createLoftSights:t})=>{Nl=t({renderer:ge,scene:xe,camera:de,sea:Mo,post:At,groundY:rt,still:Pa,pose:e.pose(innerWidth/innerHeight),hour:()=>ko?.turn??0,sails:()=>((ko?.on?ko.U.uDrift.value:0)+oo.shift.value)*2*Math.PI,swell:oo.grown,plate:oo.panoTex,phone:ue}),De&&(window.LOFTDAY=Nl)}).catch(t=>{Av=null,console.warn("the loft's sights did not load",t)}))}var Vc=null,Rv=!1,$c=null,Dv=!1;function zy(){let e=window.HOUSE_WALK?.foot>2.6;e&&!Dv&&(Dv=!0,Re(()=>import("./loft-seat-XDFZEVXE.js"),"the seat in the loft").then(n=>{$c=n.loftSeat({walk:window.HOUSE_WALK,still:Pa,free:()=>Wa.state==="done"&&!qe.pending,taken:()=>!!ft?.busy||tn().asks}),De&&(window.LOFTSEAT=$c)}).catch(n=>console.warn("no cushions to sit on",n)));let t=Ue.place||(e?$c:null),o=(t||Ue).far(de.position);if(!t&&o<16&&!tf&&Ue.ready()&&!be.has("capture")&&_f(),Vc)return Vc.near(o,t,de.position);Rv||!(t||o<16&&Ue.ready())||(Rv=!0,Re(()=>import("./bench-prompt-CTMAQKX2.js"),"the words by the bench").then(({createBenchPrompt:n})=>{Vc=n({seat:Ue,touch:wo,taken:()=>!!ft?.busy||!!window.HOUSE_WALK?.walking||tn().asks||!!document.querySelector(".seat-chip.on")})}).catch(n=>console.warn("no words by the bench",n)))}var of=!1,nf=$h({camera:de,fly:Ut,free:()=>Wa.state==="done"&&Ut.on&&Ue.state==="free"&&!ft?.busy&&!qe.pending&&!window.SCROLL?.busy&&!window.HOUSE_WALK?.guiding&&!window.HOUSE_WALK?.climbing}),zl=null,Ll=null,sa=null,wl=[],Lt=[to.insects.mesh,to.insects.wings],af,rf=[],Ra=null,yl=null,Pn=aa({at:38,back:32}),_s=aa({at:54,back:51}),ux=aa({at:34,back:28}),Tl=aa(ue?{at:45,back:40}:{at:90,back:80}),fn=ue&&In&&!be.has("fulldetail")?[]:null,Ly=ue&&In&&!be.has("fulldetail"),Da=!ue&&In&&!(De&&be.get("mirrorlod")==="0")?[]:null,bl=Da?yv({camera:de,knobs:Ie}):null,Nv=[.003,.01],mx=Da?aa({at:1/0,back:-1/0}):null,Fl=ue&&!be.has("fullmeadow"),eo=[],Mo=null,ia=null,dx=yi(2.45,Tr),{WIND:bt,Wind:zs,Grass:Tt,Cloth:Ge}=hv({islandTop:dx,clothWorkerUrl:new URL("./cloth-worker.js?v="+Eo,import.meta.url).href,syncCloth:be.has("syncCloth"),field:ue?[96,48]:[160,80]});Ge.eye=de.position;Ge.start();var{Tree:Pt,TREE_VOLUME:Ty,BARK_DECL:Ay,BARK_GIRTH:Ry}=cv({wind:()=>zs,collide:co}),Dy=Yv.crown,Ny=Yv.foot,By={value:new ao(.269,.1863,.1262)},Bv=null,un=null,hx=null,Bl=null,Ls=E2(ue?{keep:.4,mirrorKeep:.3,scale:1.38,mirrorScale:1.38,far:{keep:.22,from:28,to:44,scale:1.4}}:{keep:1,mirrorKeep:.56,scale:1.1,mirrorScale:1.75}),Il={value:ue?.06:.25},Ha={value:new Me(ue?6:5,ue?60:38)},Ts={value:ue?.2:1},px={value:ue?2.04:1e3},ql={value:ue?.26:0};fi({near:Ts.value,far:Il.value,from:Ha.value.x,to:Ha.value.y,feet:ql.value});var Gl=Su[ue?"phone":"desk"],vx={value:new Me(...Gl.bare)},xx={value:new et(...Gl.kin)},Hy={value:new Me(...Gl.rise)};Jl(Gl.bare);ue&&(e0.eye=15);De&&(window.NEARGRASS={BARE:vx,KIN:xx,setBare:Jl,near:e=>{Ts.value=e,fi({near:e,far:Il.value,from:Ha.value.x,to:Ha.value.y,feet:ql.value})}});var On=ue?aa({at:80,back:65}):null,Mr=ue?aa({at:1/0,back:-1/0}):null,ys=null,Ss=Mv(be.has("capture"));window.CROWN=un;De&&(window.CROWNVIEW={get view(){return Bl},K:He});var Co={level:{value:.02}};up(qv,Co.level);var Es=new tt,ct=As,Ce={map:{value:null},near:{value:null},matrix:{value:new Le},size:{value:new Me(2048,2048)},on:{value:0},lite:{value:ue&&!be.has("fulldetail")&&!(De&&be.get("shlite")==="0")?1:0}},gx={value:0},Hl={value:1},Sf={value:ue?.35:.25},sf={c:{value:new K},h:{value:new K(1,1,1)}},kr=null,Fo={c:{value:new et(0,0,1,0)},half:{value:new Me(0,0)},hc:{value:new et(0,0,1,0)},hh:{value:new Me(0,0)}};function wx(e,t){let o=[.6436,-.7654],n=[-.7654,-.6436],a=e.x+1.75,r=e.z+4.387,s=a*o[0]+r*o[1],i=a*n[0]+r*n[1],h=t.max.y-t.min.y,d=Math.min(1,Math.max(0,(e.y-t.min.y)/h)),v=(S,w,m)=>{let g=Math.min(1,Math.max(0,(m-S)/(w-S)));return g*g*(3-2*g)},f=s/6.87,p=i/4.63,u=S=>Math.min(1.2,Math.max(-1.2,S)),l=-.16*(1-f*f)*v(.45,1,d)+.045*Math.sin(f*5.1+1.3)*v(.4,.62,d),b=.055*d*(.6+.4*Math.sin(f*2.3+.7))*u(p),y=.04*d*(.6+.4*Math.sin(p*2.9+2.1))*u(f),E=n[0]*b+o[0]*y+.018*Math.sin(e.y*1.7+s*.9)*d,x=n[1]*b+o[1]*y+.018*Math.sin(e.y*1.3+i*1.1)*d;return new K(E,l,x)}var Wy={value:Sa.points.slice(0,-1).map((e,t)=>new et(...e,...Sa.points[t+1]))},Py=`
  varying vec2 vEntryRest;
  varying float vBladeH;

  uniform mat4 uShMatrix;
  varying vec4 vShCoord;
  ${os}
  ${Bi}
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
  const float ISLAND_TOP = ${dx.toFixed(2)};
  float whash(vec2 p){ return fract(sin(dot(p, vec2(127.1,311.7)))*43758.5453); }
  float wnoise(vec2 p){
    vec2 i = floor(p), f = fract(p);
    f = f*f*(3.0-2.0*f);
    return mix(mix(whash(i), whash(i+vec2(1,0)), f.x),
               mix(whash(i+vec2(0,1)), whash(i+vec2(1,1)), f.x), f.y);
  }

  float stw(float x){ float t = abs(fract(x + 0.5) * 2.0 - 1.0); return t * t * (3.0 - 2.0 * t); }
`,Hv=`varying float vBladeSide, vBladeNear, vBladeAlong, vGust; varying vec3 vBladeW, vDeep;
`,Oy=`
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
  #endif`,Cy=ue?`
  vDeep=mix(mix(vec3(1.14,1.16,1.12),vec3(.68,.74,.74),clamp(vBladeH,0.,1.)),vec3(.90,.92,.93),smoothstep(45.,110.,length(cameraPosition.xz-vEntryRest)))*mix(mix(vec3(.38,.58,.54),vec3(1.10,1.24,.92),turfMass(vEntryRest,.10)),vec3(1.),smoothstep(58.,86.,length(cameraPosition.xz-vEntryRest)));`:`
  { float off_=length(cameraPosition.xz-vEntryRest), near_=1.-smoothstep(16.,40.,off_), here_=1.-smoothstep(58.,86.,off_); vDeep=vec3(.90,.92,.93);
  if(near_>0.){ vec2 q=vEntryRest; float hill=turfMass(q,.10), open_=smoothstep(.02,mix(.92,.56,hill),clamp(vBladeH,0.,1.));
    vDeep=mix(vDeep,mix(mix(mix(vec3(.66,.78,.84),vec3(.38,.51,.58),hill),vec3(.94,.97,.97),smoothstep(.22,.46,(cameraPosition.y-1.)/max(off_,1.))),mix(vec3(.96,.98,.97),vec3(1.04,1.06,1.03),hill),open_)*mix(.93,1.06,smoothstep(4.,27.,off_)),near_); }
  if(here_>0.){ float mass_=turfMass(vEntryRest,.10); vDeep*=mix(vec3(1.),mix(vec3(.38,.58,.54),vec3(1.44,1.48,.95),mass_)*turfAir(vEntryRest,mass_),here_); } }`,Fy=`
  { float off_=length(cameraPosition.xz-vEntryRest), above_=smoothstep(.10,.26,(cameraPosition.y-3.4)/max(off_,6.)); vDeep*=mix(1.,${ue?".75":".93"}/mix(.74,1.24,clamp(vBladeH,0.,1.)),above_); }`,Iy="diffuseColor.rgb *= 1. + vGust * vec3(.62, .52, .30) * (.30 + .70 * smoothstep(.10, .80, vBladeH));";function Sr(e,t,o=!1,n=[1,1,1],a=!1,r=!1,s=!1,i=null){let[h,d,v]=n.map(f=>f.toFixed(4));e.onBeforeCompile=f=>{if((t==="blade"||t==="tree")&&(f.uniforms.uGardenBrush=xn()),f.uniforms.uWt=bt.t,t==="blade"&&(f.uniforms.uWindMean=bt.spd,f.uniforms.uGustDir=bt.gust,f.vertexShader=`uniform float uWindMean; uniform vec3 uGustDir;
`+f.vertexShader),t==="tree"&&i&&Object.assign(f.uniforms,i),f.uniforms.uMirror=gx,f.uniforms.uLod=Hl,f.uniforms.uLodFar=Il,f.uniforms.uLodNear=Ts,f.uniforms.uLodFeet=ql,f.uniforms.uLodRamp=Ha,f.uniforms.uWidenMax=px,f.uniforms.uBare=vx,f.uniforms.uKin=xx,f.uniforms.uRise=Hy,f.uniforms.uMirrorKeep=Sf,f.uniforms.uMirrorScale=ku,f.uniforms.uStepC=Fo.c,f.uniforms.uStepHalf=Fo.half,f.uniforms.uHouseC=Fo.hc,f.uniforms.uHouseHalf=Fo.hh,Qe&&t==="blade"&&(Object.assign(f.uniforms,Qe.uniforms),f.vertexShader=jn+yn+ei+f.vertexShader,f.fragmentShader=jn+yn+f.fragmentShader),t==="tree"&&(f.vertexShader=f.vertexShader.replace("#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )","#if 1")),t==="tree"&&o&&(f.vertexShader=Ld+f.vertexShader.replace("#include <beginnormal_vertex>",`#include <beginnormal_vertex>
 objectNormal=leafMotion()*objectNormal;`)),t==="tree"&&(f.vertexShader=ed+f.vertexShader.replace("#include <defaultnormal_vertex>",`objectNormal=trunkRotation(treeAnchor(${o?"_leaf_pivot":"position"}).y)*boughRotation()*shootRotation()*objectNormal;
#include <defaultnormal_vertex>`)),t==="blade"&&o&&(f.vertexShader=`#define HAS_HEIGHT
attribute float _height;
`+f.vertexShader),t==="cut"){let p=ue?`#define SHADE_AT_POINTS
`:"";f.uniforms.uGustDir=bt.gust,f.vertexShader=p+(p&&ea)+sa.CUT_VERT+f.vertexShader,Qe&&(f.uniforms.uHourAt=Qe.uniforms.uHourAt),f.fragmentShader=p+sa.CUT_FRAG+sa.CUT_GLSL+f.fragmentShader.replace("#include <map_fragment>","")}t==="blade"&&a&&(f.vertexShader=`#define HAS_PHASE
attribute float _phase;
`+f.vertexShader),t==="blade"&&r&&s?(f.vertexShader=`#define HAS_ROOT
#define ROOT_REL
attribute vec4 _root3q;
uniform vec3 uRootC, uRootH;
#define _root3 (uRootC + uRootH * _root3q.xyz)
#define _root (_root3.xz)
`+f.vertexShader,f.uniforms.uRootC=sf.c,f.uniforms.uRootH=sf.h,f.vertexShader=f.vertexShader.replace("attribute float _height;",`attribute vec4 _height4;
#define _height (_height4.x)`)):t==="blade"&&r&&(f.vertexShader=`#define HAS_ROOT
attribute vec2 _root;
`+f.vertexShader),f.uniforms.uGrassLean=Tt.uLean,f.uniforms.uGrassFlut=Tt.uFlut,f.uniforms.uGrassTex=Tt.uTex,f.uniforms.uGrassMin=Tt.uMin,f.uniforms.uGrassSize=Tt.uSize,f.uniforms.uTrunk=Pt.uTrunk,f.uniforms.uBranch=Pt.uBranch,t==="tree"&&(f.uniforms.uGustDir=bt.gust),f.uniforms.uTreeBase=Pt.uBase,f.uniforms.uTreeH=Pt.uHeight,f.uniforms.uFlutter=Pt.uFlutter,f.uniforms.uTreeC=Pt.uCentre,f.uniforms.uTreeW=Pt.uWidth,f.uniforms.uLeafScale=Ls.uniforms.uLeafScale,f.uniforms.uShMatrix=Ce.matrix,f.uniforms.uShMap=Ce.map,f.uniforms.uShNear=Ce.near,f.uniforms.uShSize=Ce.size,f.uniforms.uShOn=Ce.on,f.uniforms.uShLite=Ce.lite,(t==="blade"||t==="cut")&&(Object.assign(f.uniforms,Ar.uniforms),f.vertexShader=`#define HAS_PART
`+fl()+f.vertexShader),t==="blade"&&(f.uniforms.uBladeSun=ct,f.vertexShader=`#ifndef BLADE_FAR
#define BLADE_NEAR
#endif
`+Hv+ea+f.vertexShader,f.fragmentShader=Hv+`uniform vec3 uBladeSun;
#ifdef SHADE_AT_POINTS
varying float vShade;
#endif
`+f.fragmentShader),t!=="tree"&&(f.uniforms.uRearEntry=Wy,f.uniforms.uRearEntryBounds={value:new et(Math.min(...Sa.points.map(p=>p[0]))-.6,Math.min(...Sa.points.map(p=>p[1]))-.6,Math.max(...Sa.points.map(p=>p[0]))+.6,Math.max(...Sa.points.map(p=>p[1]))+.6)},f.vertexShader=`uniform vec4 uRearEntry[8];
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
        ${t==="cut"?sa.CUT_PAINT:""}
        #include <alphatest_fragment>`),f.fragmentShader=Qt+f.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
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
         ${Oy}
         diffuseColor.rgb*=vDeep;
         ${Iy}
         `:""} ${t==="cut"?"":`{
#ifdef SHADE_AT_POINTS
 float msh = vShade;
#else
 float msh = meadowShadow();
#endif
 diffuseColor.rgb *= sceneTurfLight(msh) * sceneTurfTint(msh); ${t==="blade"?"diffuseColor.rgb = sceneTurfSoft(diffuseColor.rgb);":""} }`}`)),f.vertexShader=Py+f.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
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

        vBladeAlong=length(transformed*vec3(${h}, ${d}, ${v}))*(1.+.78*(1.-hem));
        #endif
        #ifdef LOOK_GROUND
        transformed.y += footSink / ${d};
        #endif
        transformed += _root3 / vec3(${h}, ${d}, ${v});
        #endif
        vec3 wpos = (modelMatrix * vec4(transformed, 1.0)).xyz;
        vEntryRest = wpos.xz;
        ${t==="tree"?`vec3 anchor=treeAnchor(${o?"_leaf_pivot":"wpos"});
             ${o?"transformed.xyz = _leaf_pivot + 1.06 * uLeafScale * (leafMotion()*(wpos-_leaf_pivot));":""}
             transformed.xyz=moveTrunk(moveBranch(transformed.xyz),anchor);`:`vec4 fld = texture2D(uGrassTex, (wpos.xz - uGrassMin) / uGrassSize);
             vec2 lean = fld.rg;
             float spd = fld.b;





             ${t==="cut"?sa.cutSway(h,d,v):`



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
                 ${t==="blade"?Cy+Fy:""}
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
                   keep = mix(1.0, mix(uLodFeet, keep, smoothstep(${Ql[0].toFixed(1)}, ${Ql[1].toFixed(1)}, lodDist)), uLod);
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


                 float grow = uMirror < .5 || fade>0. ? smoothstep(0., max(.0001,min(fade,${ue?".36":".18"}*keep)), keep-r1) : 1.;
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
                 transformed.z += fromRoot.y / ${v};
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
                 vec2 dsp = dspW / vec2(${h}, ${v});`}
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
      }`)},t==="blade"&&(e.alphaToCoverage=!0),e.needsUpdate=!0}var Ul=Math.min(2,Math.max(1,Math.floor((navigator.hardwareConcurrency||4)/4)));Io.useWorkers?.(Ul);var lf=1,qy=()=>{lf++===0&&Io.useWorkers?.(Ul);let e=!0;return()=>{e&&--lf===0&&Io.useWorkers?.(0),e=!1}},yx=new MessageChannel,bx=[];yx.port1.onmessage=()=>bx.shift()();var ra=()=>new Promise(e=>{bx.push(e),yx.port2.postMessage(0)}),cf=0,_l=async e=>{performance.now()-cf<4||(e&&kt(e),await ra(),cf=performance.now())},Se={t0:uy,tiles:0};if(De){let e=(t,o,n)=>{let a=t[o];a&&(t[o]=function(...r){let s=performance.now();Se[n+"First"]||(Se[n+"First"]=s),Se[n+"N"]=(Se[n+"N"]||0)+1;let i=a.apply(this,r);return i&&i.then?i.then(h=>(Se[n+"Last"]=performance.now(),h)):i})};e(Io,"decodeGltfBufferAsync","meshopt"),e(window,"createImageBitmap","bitmap")}var Wl=new Qs().setMeshoptDecoder(Io),zr=Zv?await Qv(pf,dy):null;zr&&(Wl.setKTX2Loader(zr),zr.init&&u1(zr));var Xe=be.get("fish")!=="0"?nu({scene:xe,light:e=>_o(e,ct,Ce,zt)}):null;Xe&&Lt.push(Xe.group);var ft=null,Gy=De&&be.has("meadowrest")&&!Pl&&!Fl,_x=Fl&&!Pl?iy():{url:ly,abs:cy},Sx=()=>Promise.all([li({..._x,cache:"background"},()=>{}),Gy?li({url:fy,abs:Vv,cache:"background"},()=>{}):null]);async function Wv([e,t],o){Se.meadowFetched=performance.now();let n={rest:t,twins:t?0:Fl?nl:65536,workerUrl:new URL("./meadow-worker.js?v="+Eo,import.meta.url).href,workers:o},a=Pl?Wl:new Qs().register(r=>n.plugin=new ml(r,n));try{let r=await a.parseAsync(e,"./");return n.plugin&&(Se.meadowDecode=Math.round(n.plugin.ms)),Se.meadowParsed=performance.now(),r}finally{n.rest=null}}var Sl,Lr=null;$v.then(()=>{Lr=Sx(),Lr.catch(()=>{})});var Al=await hf;hf=null;kt({type:"stage",stage:"decoding"});Se.fetched=performance.now();Al&&(df(),await $v);await hy;Al&&Wl.parse(Al,"./",async e=>{Al=null,Se.parsed=performance.now(),!Pl&&typeof Worker<"u"&&navigator.hardwareConcurrency>=4&&(navigator.deviceMemory||4)>=4&&!be.has("interior")&&!navigator.connection?.saveData&&(Sl=Lr.then(c=>Wv(c,1)),Sl.catch(()=>{}),Lr=null),await sy;let[t]=await Promise.all([ma(xy,"the bench made in Blender",3e3),Promise.race([Y0(),new Promise(c=>setTimeout(c,4e3))])]);kt({type:"stage",stage:"building",frac:0}),await ra();let o=e.scene;e=null,td(o,Be,Tr);let n=o.getObjectByName(se.nodes.house);n?.updateWorldMatrix(!0,!1);let a=n?.matrixWorld.clone().invert().elements,r={},s=new Map;{let c=[];o.traverse(L=>{L.isMesh&&L.userData.lodOf!==void 0&&c.push(L)});for(let L of c){let T=s.get(L.userData.lodOf)||{};L.userData.error?(T.fine||=[]).push({error:L.userData.error,index:L.geometry.index}):T[L.userData.lodLevel]=L.geometry.index,s.set(L.userData.lodOf,T),L.removeFromParent()}c.length&&console.info(`phone levels: ${s.size} meshes baked in the file - no simplifier`)}let i=c=>{let L=c;for(;L.parent;)L=L.parent;return L},h=async c=>{if(!c.isMesh)return;let L=c.geometry.userData&&c.geometry.userData.quant;if(L&&!c.geometry.userData.dequantized){c.geometry.userData.dequantized=!0;let te=performance.now();for(let[ie,Z]of Object.entries(L)){let ne=performance.now(),oe=ie==="POSITION"?"position":ie==="TEXCOORD_0"?"uv":ie.startsWith("TEXCOORD_")?"uv"+ie.slice(9):ie.toLowerCase(),Q=c.geometry.attributes[oe];if(!Q)continue;let le=Q.isInterleavedBufferAttribute?Q.data.array:Q.array;if(!(le instanceof Int16Array))continue;let he=Q.itemSize,pe=Q.count,me=new Float32Array(pe*he),X=Q.isInterleavedBufferAttribute?Q.data.stride:he,re=Q.isInterleavedBufferAttribute?Q.offset:0,ce=Z.c,ke=Z.h.map(we=>we/32767);for(let we=0;we<pe;we+=16384){we&&await _l();let Oe=Math.min(pe,we+16384);for(let Ae=we,Ne=re+we*X;Ae<Oe;Ae++,Ne+=X)for(let _e=0;_e<he;_e++){let Ee=le[Ne+_e];me[Ae*he+_e]=ce[_e]+ke[_e]*(Ee<-32767?-32767:Ee)}}c.geometry.setAttribute(oe,new ye(me,he)),De&&(Se.dequantDetail=Se.dequantDetail||[]).push([c.name,ie,+(performance.now()-ne).toFixed(1),Q.isInterleavedBufferAttribute?"IL":"BA"])}let j=c.material?.name;if(j===se.materials.houseRoofBoards&&Cd(c.geometry.attributes.position),j===se.materials.houseRoofBoards&&(xh(c.geometry),vh(c.geometry)),(j===se.materials.houseRoofBoards||j===se.materials.houseRoofEdgeTrim||j?.startsWith(se.prefixes.housePlaster))&&ph(c.geometry.attributes.position),j?.startsWith(se.prefixes.housePlaster)){let ie=Wh(c.geometry);De&&ie&&(Se.posts=ie),Hh(c.geometry,ye)}let J=performance.now();c.geometry.boundingBox=null,c.geometry.boundingSphere=null,c.geometry.attributes._tree_id||c.geometry.computeBoundingSphere(),De&&(Se.dequant=Se.dequant||[]).push([c.name,Math.round(performance.now()-te),"sphere",Math.round(performance.now()-J)])}if(Jo&&!c.geometry.userData.dormerCut&&c.material?.name?.startsWith(se.prefixes.housePart)){c.geometry.userData.dormerCut=!0;let te=c.material.name,j=te===se.materials.roofPaint2?Vn.roof:te===se.materials.doorStep?[...Vn.eave,...Vn.frame]:[se.materials.houseRoofEdgeTrim,se.materials.houseRoofBoards,se.materials.houseEavesFront].includes(te)?Vn.eave:te.startsWith(se.prefixes.housePlaster)?Vn.wall:null,J=j&&Vs(c.geometry,j);J&&!c.geometry.attributes._tree_id&&c.geometry.computeBoundingSphere(),De&&J&&(Se.dormer=Se.dormer||[]).push([c.name,J])}if(c.material?.name?.endsWith(se.substrings.oil)){if(!un){c.visible=!1;return}c.geometry=c.material.name.includes(se.substrings.leaf)?un.leaf:un.wood;for(let te=c;te&&te!==o;te=te.parent)te.position.set(0,0,0),te.quaternion.identity(),te.scale.set(1,1,1),te.updateMatrix();c.updateWorldMatrix(!0,!1)}if(c.name.includes(se.substrings.clothes)){let te=c.geometry.attributes.normal;if(te&&!(te.array instanceof Float32Array)){let j=new Float32Array(te.count*3);for(let J=0;J<te.count;J++)for(let ie=0;ie<3;ie++)j[J*3+ie]=te.getComponent(J,ie);c.geometry.setAttribute("normal",new ye(j,3))}}if(c.name.includes(se.substrings.bench)){c.position.set(26.8,c.position.y,-2.3),c.updateWorldMatrix(!0,!1),c.geometry.dispose();let te=c.matrixWorld.elements,j=c.scale;c.geometry=Dd(j,ue,(J,ie)=>rt(te[0]*J/j.x+te[8]*ie/j.z+te[12],te[2]*J/j.x+te[10]*ie/j.z+te[14])-te[13],t)}c.name.includes(se.substrings.clothes)&&gp(c,rt),c.material?.name===se.materials.pier&&(c.geometry.dispose(),c.geometry=vp(ue)),c.material?.name===se.materials.boat&&(c.geometry.dispose(),c.geometry=cp(ue));let T=c.material,A=T&&(T.emissiveMap||T.map)||null;A&&(A.colorSpace=Lo,c.userData.uniformPlaster=!!T?.name?.startsWith(se.prefixes.housePlaster),T?.name?.startsWith(se.prefixes.housePart)&&(A.anisotropy=Math.min(8,ge.capabilities.getMaxAnisotropy()))),mo.has("warp")&&T?.name?.startsWith(se.prefixes.housePart)&&(c.userData.houseWarp=!0,c.updateWorldMatrix(!0,!1),c.geometry.boundingBox||c.geometry.computeBoundingBox(),Es.union(c.geometry.boundingBox.clone().applyMatrix4(c.matrixWorld))),c.geometry.attributes.color_1&&(c.geometry.setAttribute("color",c.geometry.attributes.color_1),c.geometry.deleteAttribute("color_1"));let R=!!c.geometry.attributes.color,D=!!T?.name?.includes(se.substrings.bark),N=!!T?.name?.includes(se.substrings.leaf),O=!!T?.name?.endsWith(se.substrings.oil)&&(D||N);O&&N&&(A=null);let P=Object.keys(se.pictures).find(te=>A?.name===se.pictures[te]);P&&(A=Md(P),A.anisotropy=Math.min(8,ge.capabilities.getMaxAnisotropy()));let W=N;if(!W&&T?.name?.includes(se.substrings.petal)){c.visible=!1;return}if(c.name===se.nodes.water){ia=av({renderer:ge,camera:de,scene:xe,memoryTier:ue,time:bt.t,shadow:Ce,boatWaterline:qv,sun:ct,dev:De&&be.get("wdev")?be.get("wdev").split(","):[],ground:Qe,seen:te=>Ie.lakeSeen===!1||wy(te,!window.HOUSE_WALK?.ajar&&Ra?.from(te.position)?Ra:null),mirror:{MIRROR:gx,MIRROR_KEEP:Sf,LOD:Hl,knobs:Ie,applyBladeLod:t0,skip:eo,leaf:Ls,holdFrame:()=>(ff&1)===1,lods:On||bl}}),Mo=ia.mesh,c.visible=!1,c.userData.replaced=!0;return}let C=new ro({map:A,vertexColors:W||D?R:R&&!A,side:ut,fog:!0});C.name=T?.name||"",T?.name===se.materials.pier&&xp(C,Co.level),T?.userData.tint&&C.color.setRGB(...T.userData.tint);let U=T?.name===se.materials.housePaintRetint||T?.name===se.materials.houseRearDoor;if(Jo&&T?.name?.startsWith(se.prefixes.houseWindow)&&c.geometry.attributes.position.count===4&&h1(c.geometry)&&De&&(Se.dormerPane=c.name),T?.name?.startsWith(se.prefixes.houseWindow)&&c.geometry.attributes.position.count===4&&x1(c.geometry),(U||T?.name?.startsWith(se.prefixes.houseWindow)&&c.geometry.attributes.position.count===4)&&(c.geometry.boundingBox||c.geometry.computeBoundingBox(),vm(c.geometry.boundingBox,U)),(T?.name===se.materials.boat||T?.name===se.materials.rope)&&dp(C,c,T.name===se.materials.rope),T?.name===se.materials.rope&&eo.push(c),!A&&!R&&T&&C.color.copy(T.emissive&&T.emissive.getHex()?T.emissive:T.color),W&&(c.renderOrder=1),W&&(c.userData.treeCards=!0),D&&(c.userData.treeBark=!0),T?.name?.startsWith(se.prefixes.houseWindow)){c.geometry.boundingBox||c.geometry.computeBoundingBox();let te=fm(c.geometry.boundingBox);c.geometry.attributes.position.count>4&&(C.polygonOffset=!0,C.polygonOffsetFactor=1,C.polygonOffsetUnits=0,c.renderOrder=.5),C.onBeforeCompile=j=>{j.uniforms.uWindowSky=Jc,j.uniforms.uSkyShift=oo.shift,j.uniforms.uSkyNear=oo.near,j.uniforms.uVisibleSun=As,j.uniforms.uVisibleSunOn=xf;let J=Ui.materials[T.name]||{reflection:1,blur:1};j.uniforms.uGlazing={value:new Me(J.reflection,J.blur)},j.uniforms.uRoomPaint=Ol,j.uniforms.uWoodTile=mt,j.uniforms.uDrape={value:te},j.uniforms.uRoomSettings={value:new Me(J.interior||0,J.roomVariation||0)},j.uniforms.uBlindOpening={value:J.blindOpening||0},j.uniforms.uFrontDaylight={value:J.frontDaylight||0},j.uniforms.uRoomSun=ct,j.uniforms.uFrontGlazing={value:J.frontGlazing||0},j.uniforms.uSideCurtains={value:J.sideCurtains||0},j.uniforms.uGlazingLift={value:J.lift||0};{let ie=c.geometry.userData.paneSplit;j.uniforms.uPaneSplit={value:new et(ie?1:0,ie?.[0]||0,ie?.[1]||1,ie?.[2]||.5)}}j.vertexShader=`varying vec3 vGlassWorld; varying vec3 vGlassNormal; varying vec2 vGlassUv;
`+j.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
          vGlassWorld = (modelMatrix * vec4(position, 1.0)).xyz;
          vGlassNormal = inverseTransformDirection(normalize(normalMatrix * normal), viewMatrix);
          vGlassUv = uv;`),j.fragmentShader=O1+Js+mm+Bt+`float wcNoise(vec2 p){ vec2 i=floor(p), f=fract(p); f=f*f*(3.-2.*f); float a=fract(sin(dot(i,vec2(12.9898,78.233)))*43758.5453), b=fract(sin(dot(i+vec2(1.,0.),vec2(12.9898,78.233)))*43758.5453), c=fract(sin(dot(i+vec2(0.,1.),vec2(12.9898,78.233)))*43758.5453), d=fract(sin(dot(i+vec2(1.,1.),vec2(12.9898,78.233)))*43758.5453); return mix(mix(a,b,f.x),mix(c,d,f.x),f.y); }
uniform sampler2D uWindowSky,uRoomPaint; uniform vec2 uGlazing,uRoomSettings; uniform float uDrape,uBlindOpening,uFrontDaylight,uFrontGlazing,uSideCurtains,uGlazingLift; uniform vec3 uRoomSun; varying vec3 vGlassWorld; varying vec3 vGlassNormal; varying vec2 vGlassUv;
`+p1+j.fragmentShader.replace("#include <map_fragment>",Fs.map_fragment.replace("vMapUv","paneSplit(vMapUv)")).replace("#include <opaque_fragment>",`
          vec2 q = paneSplit(vGlassUv);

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
          ${mo.has("house")?`{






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
            ${um}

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
          #include <opaque_fragment>`)},C.customProgramCacheKey=()=>"painted-window-glass-v368d",tr(C,.744,"1.","vCastAt",!0)}c.userData.uniformPlaster&&dh(C,Be,Q0,ct,Ce,Qt,zt);let $=!!T?.name?.startsWith(se.prefixes.houseChimney),V=!!T?.name?.startsWith(se.prefixes.houseFlashing);if($){c.geometry.dispose();let te=pr(v,"chimneys",ue);Pr.value=te?1:0,c.geometry=te||X1(ue)}($||V)&&jd(C,Be,ct,Ce,Qt,zt,V);let H=c.name.includes(se.substrings.bench);H&&Bd(C,ct,Ce,Qt,zt);let B=!!T?.name?.startsWith(se.prefixes.houseGarden);if(B&&Ti(C,ct,Ce,Qt,zt,null,T.name===se.materials.doorStep),T?.name?.startsWith(se.materials.houseSillFlowers)&&(c.visible=!1,c.userData.replaced=!0),c.material=C,c.userData.basic=C,c.userData.oilTree=O,c.userData.keepPainted=B||H||$||V||c.userData.uniformPlaster||R&&!A||!O&&(D||N),wl.push(c),ah(c.name,T?.name)){if(c.castShadow=!(ue&&(D||c.name.includes(se.substrings.clothes))),c.receiveShadow=!0,ue&&(D||c.name.includes(se.substrings.clothes))&&eo.push(c),ue&&D&&(c.userData.lightenRatio=.1,c.userData.lightenError=.06),ue&&c.name.includes(se.substrings.clothes)&&(c.userData.lightenRatio=.3),c.name.includes(se.substrings.house)?(Tv(c,co.pad,"house"),Ue.addOccluder(c)):c.name.includes(se.substrings.bench)&&Tv(c,co.pad),c.name.includes(se.substrings.bench)){let te=new K(1,0,0).transformDirection(c.matrixWorld),j=new K(0,0,1).transformDirection(c.matrixWorld),J=c.geometry.boundingBox.getCenter(new K).applyMatrix4(c.matrixWorld),ie=c.geometry.attributes.position,Z=new K,ne=-1e9;for(let Q=0;Q<ie.count;Q++)ne=Math.max(ne,Z.fromBufferAttribute(ie,Q).applyMatrix4(c.matrixWorld).y);let oe=new Map;for(let Q=0;Q<ie.count;Q++){if(Z.fromBufferAttribute(ie,Q).applyMatrix4(c.matrixWorld),Z.y<ne-.12)continue;let le=Z.clone().sub(J).dot(te),he=Math.round(le/.05),pe=oe.get(he);(!pe||Z.y>pe.y)&&oe.set(he,{a:he*.05,y:Z.y,f:Z.clone().sub(J).dot(j)})}Uc("setPerch",{c:J,along:te,front:j,bins:[...oe.values()].sort((Q,le)=>Q.a-le.a)})}else c.name.includes(se.substrings.clothes)&&by(c,V2,k1);c.name.includes(se.substrings.bench)&&Ue.addBench(c)}else c.receiveShadow=!0;if(O&&N&&(c.receiveShadow=!0),c.name===se.nodes.meadow||c.parent?.name===se.nodes.meadow){let te=i(c).getObjectByName(se.nodes.meadowTable);if(!(te&&(te.geometry||te.children[0]?.geometry))){console.warn("meadow repack: no WEB_meadow_table");return}return jp({o:c,mat:C,name:T?.name,table:te,meshes:wl,homeInverse:a,groundY:rt,ground:Qe,footprint:Xe?.footprint,half:Fl,maxWidth:px.value,knobs:Ie,rootQuant:sf,windify:Sr,breathe:_l,expanded:()=>{Se.meadow=performance.now()}})}if(c.name===se.nodes.meadowTable||c.parent?.name===se.nodes.meadowTable){c.visible=!1;return}if(c.parent&&c.parent.name===se.nodes.island&&A){if(Qe){let te=gu(c,a,Fn.island,Co.level.value,Qe.wear,be.get("rocks")==="0"?null:await Promise.race([qi(ue),new Promise(j=>setTimeout(j,4e3,null))]));if(Qe.wear.stones?.length){let j=hu(Qe.wear.stones);Qe.uniforms.uWalkStones.value=j.texture,Qe.uniforms.uWalkStoneBox.value.copy(j.box)}_o(te.material,ct,Ce,zt,{leafy:!0,low:!0}),xe.add(te),Lt.push(te)}Xe&&Xe.sampleGround(c),co.grid||setTimeout(()=>{co.grid||_y(c)},1500)}else if(c.name===se.nodes.tree||D){Pt.init(un.box),co.trunk={x:gn[0]+.2,z:gn[2]+.03,r:$2,top:Pt.base+.55*Pt.height};let te=_0(c.geometry);Sr(C,"tree",!1,[1,1,1],!1,!1,!1,te);let j=new qs({depthPacking:Ps,side:ut});Sr(j,"tree",!1,[1,1,1],!1,!1,!1,te),j.customProgramCacheKey=()=>"wood-depth-v755";{let J=C.onBeforeCompile;C.onBeforeCompile=ie=>{J(ie),ie.uniforms.uBarkFlat=By,ie.vertexShader=Ay+ie.vertexShader.replace("#include <project_vertex>",Ry+"#include <project_vertex>"),ie.fragmentShader=`#define HAS_GIRTH
uniform vec3 uBarkFlat; varying float vGirth;
`+ie.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
 diffuseColor.rgb = mix(uBarkFlat, diffuseColor.rgb, smoothstep(0.012, 0.035, vGirth));`)}}c.customDepthMaterial=j}else if(W){let te=_0(c.geometry);Sr(C,"tree",b0(c.geometry,"_leaf_pivot"),[1,1,1],!1,!1,!1,te);let j=C.onBeforeCompile;if(C.onBeforeCompile=J=>{j(J),O&&Sd(J,{volume:Ty,sun:ct,live:zt,points:ue,read:Qt,asked:ea})},O){let J=new qs({depthPacking:Ps,side:ut});Sr(J,"tree",b0(c.geometry,"_leaf_pivot"),[1,1,1],!1,!1,!1,te),J.customProgramCacheKey=()=>"leaf-depth-"+c.name,c.customDepthMaterial=J}C.customProgramCacheKey=()=>"treecards-"+c.name,console.log(`tree cards: ${c.geometry.attributes.position.count} verts, tint ${R?"COLOR_0":"none"}, canopy ${Pt.height.toFixed(1)} m x ${Pt.uWidth.value.toFixed(1)} m`)}else c.name.includes(se.substrings.clothes)&&(Ju(C),Ge.pending=c);let I=R&&!A&&!B&&!(T?.name||"").startsWith(se.prefixes.housePart),Y=c.userData.uniformPlaster||$||V||H||B||W||I;Y||_o(C,ct,Ce,zt,{wind:c.name===se.nodes.tree||D,turf:c.parent?.name===se.nodes.island,glass:!!T?.name?.startsWith(se.prefixes.houseWindow),roof:T?.name===se.materials.roofPaint1||T?.name===se.materials.roofPaint2,bark:D,soft:c.name.includes(se.substrings.clothes),stiff:ue&&c.name.includes(se.substrings.clothes),skim:T?.name===se.materials.boat||T?.name===se.materials.pier,returns:T?.name===se.materials.houseEavesFront,trim:T?.name===se.materials.houseRoofEdgeTrim,houseCentre:new K(...Q0.center),ground:c.parent?.name===se.nodes.island?Qe:null,bank:{level:Co.level,time:bt.t},sward:ue,breeze:bt}),c.userData.keepPainted=!0,c.userData.shadowRole={material:T?.name,cast:c.castShadow,receive:c.receiveShadow,response:W?"translucent canopy":I?"meadow":Y?"authored sun/fill":"shared sun/fill"};let ae=c.geometry.userData.lod&&s.get(c.geometry.userData.lod.id),ee=c.userData.uniformPlaster?"walls":T?.name===se.materials.roofPaint1?"roof":null;if(ee){r[ee]=c;let te=c.geometry.attributes.position;for(let j of new Set([c.geometry.index,ae?.near,ae?.far]))j?.array&&Bu(j.array,J=>te.getZ(J)+3.52)}Nu(r.roof,r.walls),T?.name===se.materials.ground&&C.side===ut&&(C.side=kf,C.shadowSide=ut,Hu(c,C,Be)),ae&&On?ae.near?c.userData.lodPending={near:ae.near,far:ae.far||null,fine:ae.fine}:ae.far&&(c.userData.lod={near:c.geometry.index,far:ae.far,on:"near"},On.add(c)):fn&&!ae&&!I&&!W&&c.geometry.index&&c.geometry.index.count>=Oc*3&&fn.push(c),Da&&!I&&!W&&c!==Ge.pending&&c.geometry.index&&c.geometry.index.count>=Oc*3&&Da.push(c)},d=await ma(Dy,"the crown's wood");d&&await Io.ready,un=d&&ud(fd(Io,d),{keep:ue?O0(ge)?He.keep:He.least:1,phone:ue});let v=await Promise.race([K0(),new Promise(c=>setTimeout(()=>c(null),4e3))]),f=[];o.traverse(c=>{c.isMesh&&f.push(c)});let p=[],u=performance.now();for(let c=0;c<f.length;c++){let L=f[c];performance.now()-u>4&&(kt({type:"stage",stage:"building",frac:c/f.length}),await ra(),u=performance.now()),cf=performance.now();let T=performance.now();await h(L),De&&p.push([L.name,Math.round(performance.now()-T)])}De&&(Se.visits=p.sort((c,L)=>L[1]-c[1]).slice(0,8)),Se.visited=performance.now(),xe.add(o),Lt.push(o),qe.doors=(()=>{let c=o.getObjectByName(se.nodes.house);return c?Bo.map(L=>c.localToWorld(new K(...L.at))):[]})(),n&&(qe.view=gv(n,Dt)),qe.door=qe.doors[0]||null;{let c=o.getObjectByName(se.nodes.house);if(c){c.updateWorldMatrix(!0,!1);let L=c.matrixWorld.clone().invert(),T=new K;to.setKeepOut((A,R)=>(T.set(A,c.matrixWorld.elements[13],R).applyMatrix4(L),T.x>-5.3&&T.x<8.32&&T.z>-8.18&&T.z<1.16))}}T2(qe,{phone:Ly,still:be.has("capture"),off:be.has("nohouse"),plain:Wl,ktx2Code:()=>Rl?Promise.resolve():Zc(),decodeWorkers:qy,letGo:()=>Go.releaseMovement(),withTextures:async()=>new Qs().setMeshoptDecoder(Io).setKTX2Loader(await Qv(Rl||Zc())),room:()=>({yieldTask:ra,THREE:Be,scene:xe,still:Nt,levelsWorker:be.has("nolevels")?null:new URL("./simplify-worker.js?v="+Eo,import.meta.url).href,root:o,collide:co,memoryTier:ue,lookat:Dl,pose:be.get("interior"),renderer:ge,camera:de,fly:Ut,clipAlso:[se.nodes.meadow,se.nodes.island],roof:{box:Es,names:se}})}),(be.has("interior")||De&&be.has("scroll"))&&qe.load();let l=()=>{--lf===0&&Io.useWorkers?.(0),zr&&zr.dispose()},b=async()=>{let c=T=>kt({type:"stage",stage:"warming",frac:T}),L;for(let T=0;T<2;T++)try{c(.035),L=await(Sl||(Lr||Sx()).then(A=>Wv(A,Ul)));break}catch(A){console.warn("meadow load",A),await Promise.allSettled([ci(_x.abs),ci(Vv)])}finally{Sl=Lr=null}if(l(),!L){L2("The meadow could not load.");return}{c(.09);let T=L.scene;L=null,T.userData.terrainProfile!==Tr.version&&console.warn("meadow: terrain profile "+T.userData.terrainProfile+" vs the core's "+Tr.version);let A=[];T.traverse(R=>{R.isMesh&&A.push(R)});for(let R of A)await _l(),await h(R);if(c(.19),Xe&&Xe.clearMeadow(T,zu),Za(T,new Set),bn.length&&!be.has("capture")){T.updateMatrixWorld(!0);let R=bn[0].mesh,D=Lu().filter(N=>N!==R.material).map(N=>Pu(R,N));await di(Be,ge,xe,T,D,"meadow",null,N=>c(.19+.19*N)).catch(N=>console.warn("meadow staging",N)),Vu(T)}xe.add(T),Lt.push(T),Se.meadowReady=performance.now(),_u().then(R=>{R&&console.info(`cache: ${R} old world file${R>1?"s":""} removed`)})}};{let c=null,L=null;if(o.traverse(A=>{A.isMesh&&A.userData.treeBark&&(c=A),A.isMesh&&A.userData.treeCards&&(L=A)}),L&&un){let A=od(L.geometry,"_leaf_seed");ue&&O0(ge)?Bl=zd(L):hx=xd(L),Ls.attach(L,R=>A.getX(R),!0,Bl)}c&&un&&(c.userData.lod={near:c.geometry.index,far:un.far,on:"near"},Pn.add(c),qc(c,un.far));let T=c&&await ma(Ny,"the tree's foot");if(T&&(await Io.ready,Bv=ou(c,tu(Io,T),ue)),c&&!c.castShadow){let A=im(c.geometry.attributes.position,[31.38,Q1+.5,-3.01],10.5);A&&(xe.add(A),eo.push(A))}}Se.twigs=performance.now(),await ra();let y=Z1(o,se);if(y){if(mo.has("warp"))for(let c of y.spots)c.add(wx(c,Es));Uc("setRoof",y.spots,y.yaw)}o.traverse(c=>{c.isMesh&&c.material?.name===se.materials.chimneyFlue&&(c.material.color.setHex(1971729),Pr.value&&(c.visible=!1))});{let c=o.getObjectByName(se.nodes.house),L=null;if(o.traverse(T=>{T.isMesh&&T.material?.name===se.materials.doorStep&&(L=T)}),c){c.updateWorldMatrix(!0,!1);let T,A,R=[];c.traverse(B=>{B.material?.name?.startsWith(se.prefixes.houseWindow)&&B.geometry.attributes.position.count===4&&R.push(B),B.material?.name===se.materials.houseRearDoor&&(T=B),B.material?.name===se.materials.housePaintRetint&&(A=B)});{let B=Qp(o,se,c);Jo&&B&&Vs(B.geometry,Vn.roof)}{let B=be.get("plinth")!=="0"&&pr(v,"plinth"),I=r.walls;if(B&&I){let ee=new Te(B,Ah(I.material));ee.name="shell_plinth",ee.castShadow=ee.receiveShadow=!0,ee.userData.houseWarp=!0,ee.userData.keepPainted=!0,ee.userData.uniformPlaster=!0,c.add(ee)}let Y=null;c.traverse(ee=>{!Y&&ee.isMesh&&ee.material?.name===se.materials.houseRoofBoards&&(Y=ee)});let ae=Y&&pr(v,"barge",ue);if(ae){let ee=new Te(ae,Y.material);ee.name="shell_barge",ee.castShadow=ee.receiveShadow=!0,ee.userData.houseWarp=!0,ee.userData.keepPainted=!0,c.add(ee)}{let ee=null;c.traverse(j=>{!ee&&j.isMesh&&j.material?.name?.startsWith(se.prefixes.houseFlashing)&&(ee=j)});let te=ee&&be.get("stacklead")!=="0"&&pr(v,"stack_lead");if(te){X0(te);let j=new Te(te,ee.material);j.name="shell_stack_lead",j.castShadow=j.receiveShadow=!0,j.userData.houseWarp=!0,j.userData.keepPainted=!0,c.add(j)}}if(Jo){let ee=null,te=null;c.traverse(j=>{if(!j.isMesh)return;let J=j.material?.name;!ee&&J===se.materials.roofPaint2&&(ee=j),!te&&J?.startsWith(se.prefixes.houseFlashing)&&(te=j)});for(let[j,J]of[["dormer_wall",I?.material],["dormer_roof",ee?.material],["dormer_boards",Y?.material],["dormer_lead",te?.material]]){let ie=J&&pr(v,j,ue);if(!ie)continue;j==="dormer_lead"&&X0(ie);let Z=new Te(ie,J);Z.name="shell_"+j,Z.castShadow=Z.receiveShadow=!0,Z.userData.houseWarp=!0,Z.userData.keepPainted=!0,j==="dormer_wall"&&(Z.userData.uniformPlaster=!0),c.add(Z)}}}await Promise.race([g1(),new Promise(B=>setTimeout(B,4e3))]);let D=Ud(),N=yl=Zu();for(let B of[D,N])Ti(B.material,ct,Ce,Qt,zt,null,B===N),B.userData.houseWarp=!0,B.castShadow=!0,B.userData.keepPainted=!0,c.add(B),Pn.add(B);D.userData.seenThrough=()=>!!window.HOUSE_WALK?.ajar,Vd(D.material);let O=B=>_o(B,ct,Ce,zt);gh(Be,O,c,R,!0,!ue);{let B=c.getObjectByName("window_beads");B&&(Jo&&Vs(B.geometry,Vn.beads),rs(B.geometry))}y1(c,O,!ue).then(B=>{for(let I of B)Gc?.(I)}),await Promise.race([Kl(),new Promise(B=>setTimeout(B,4e3))]),[A,T].forEach((B,I)=>{if(B)for(let Y of Lh(B,Bo[I],O,c,{uWindowSky:Jc,uSkyShift:oo.shift,uSkyNear:oo.near}))Mr?.add(Y)});let{w:P,d:W}=si,C=c.localToWorld(new K(si.x,0,si.z)),U=new K(1,0,0).transformDirection(c.matrixWorld),$=new K(0,0,1).transformDirection(c.matrixWorld),V=new Me(U.x,U.z).normalize();Fo.c.value.set(C.x,C.z,V.x,V.y),Fo.half.value.set(P/2+.06,W/2+.06),Qe&&(Qe.uniforms.uStoneFrame.value.copy(Fo.c.value),Qe.uniforms.uStoneHalf.value.set(P/2,W/2));let H=c.localToWorld(new K((Dt.x[0]+Dt.x[1])/2,0,(Dt.z[0]+Dt.z[1])/2));Fo.hc.value.set(H.x,H.z,V.x,V.y),Fo.hh.value.set((Dt.x[1]-Dt.x[0])/2-.42,(Dt.z[1]-Dt.z[0])/2-.42),Qe&&(Qe.uniforms.uHomeFrame.value.copy(Fo.hc.value),Qe.uniforms.uHomeHalf.value.copy(Fo.hh.value)),L&&Bh({planks:L,house:c,slab:{w:P,d:W,at:C,x:U,z:$},light:B=>Ti(B,ct,Ce,Qt,zt),rear:Bo.find(B=>B.tint&&B.frame===se.materials.doorStep)})}}De&&console.info("shadow audit "+JSON.stringify(wl.map(c=>({name:c.name,...c.userData.shadowRole,movingDepth:!!c.customDepthMaterial}))));{let c=o.getObjectByName(se.nodes.island),L=new tt().setFromObject(c||o);Tt.init(L)}if(window.S=xe,window.RENDERER=ge,window.CAM=de,window.CTRL=gf,window.PHYS={Wind:zs,Grass:Tt,Tree:Pt,Cloth:Ge,Part:Ar},zx(!0),Se.halve0=performance.now(),ue){let c=[];a0(xe,L=>c.push(L),Ba);for(let L of c)hi(L,1024)&&await _l()}Se.halve=performance.now();let E=fn&&fn.length?_v(xe,fn):[],x=Da&&Da.length?gl(Da):null,S=c=>!!c.material?.name?.includes(se.substrings.bark),w=c=>!!c.userData.sashRanges||(c.name===se.nodes.island||c.parent?.name===se.nodes.island)&&!c.userData.lod?.far||!!c.geometry.attributes._leaf_pivot||!!c.geometry.attributes._root3q||c===Ge.mesh||c===Ge.pending;if(On&&In&&!be.has("fulldetail")){ys=Fc(ws(xe,1500,w));for(let{o:c}of ys)(S(c)||c.name===se.nodes.island||c.parent?.name===se.nodes.island)&&(c.userData.keepThin=0)}let m=c=>!(c.userData.sashRanges||c.userData.lod||c.userData.within||hs(c,se)>.25||c.name.includes(se.substrings.bench)||["_leaf_pivot","_root3q","_flower_root"].some(L=>c.geometry.attributes[L])||c===Ge.mesh||c===Ge.pending),g=bl?gl(ws(xe,Pc,c=>!m(c))):null;af=Ru(wl,se),rf=[...af],yl&&(yl.geometry.computeBoundingBox(),rf.push({mesh:yl,drift:.35}));{let c=o.getObjectByName(se.nodes.house);c&&(c.updateWorldMatrix(!0,!1),Ra=ni(c.matrixWorld))}xe.traverse(c=>{let L=hs(c,se);L&&Nt.add(c,L)});let M=Za(xe,new Set([(Ge.mesh||Ge.pending)&&(Ge.mesh||Ge.pending).geometry,...E.map(c=>c.geometry)]));if(console.info(`memory: ${(M/1048576).toFixed(0)} MB of CPU geometry copies released after upload`),Se.release=performance.now(),mo.has("warp")){let c=Es,L={uHB0:{value:c.min.clone()},uHB1:{value:c.max.clone()}},T=R=>{Object.assign(R.uniforms,L);let D=/uniform mat4 uShMatrix/.test(R.vertexShader)&&/vShCoord\s*=/.test(R.vertexShader);R.vertexShader=`uniform vec3 uHB0, uHB1;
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
          #include <project_vertex>`)},A=R=>{if(R.userData.warped)return;R.userData.warped=!0;let D=R.onBeforeCompile,N=R.customProgramCacheKey.bind(R);R.onBeforeCompile=(O,P)=>{D&&D(O,P),T(O)},R.customProgramCacheKey=()=>N()+"-warp",R.needsUpdate=!0};Gc=R=>{if(!(!R.isMesh||!R.userData.houseWarp)){for(let D of Array.isArray(R.material)?R.material:[R.material])A(D);R.castShadow&&(R.customDepthMaterial?A(R.customDepthMaterial):(R.customDepthMaterial=new qs({depthPacking:Ps}),A(R.customDepthMaterial),R.userData.shadowStatic=!0))}},xe.traverse(Gc)}if(be.get("lip")==="1"){let c=S2(Fn.island,Co.level.value);xe.add(c),Lt.push(c)}let _=Bv;_&&(xe.add(_),Lt.push(_),Nt.add(_,1),Pn.add(_));let k=null,z=null;if(Qe&&mo.has("grass")){let c=wu(rt,Tt,a,Xe?.footprint,Fn.island);if(_o(c.material,ct,Ce,zt,{leafy:!0}),xe.add(c),Lt.push(c),Nt.add(c,hs(c,se)),z=Re(()=>import("./walk-plants-ZBZVGWHJ.js"),"the grass along the walk",3).catch(L=>(console.warn("the grass along the walk did not load",L),null)),be.get("turf")!=="0"){let L=Qe.uniforms.uGroundBox.value;kr=O2(ue?"phone":"desk",{...Qe.uniforms,...Ar.uniforms,uGardenBrush:xn(),uTurfSun:ct,uWt:bt.t,uWindMean:bt.spd,uGustDir:bt.gust,uGrassLean:Tt.uLean,uGrassFlut:Tt.uFlut,uGrassTex:Tt.uTex,uGrassMin:Tt.uMin,uGrassSize:Tt.uSize,uShMatrix:Ce.matrix,uShMap:Ce.map,uShNear:Ce.near,uShSize:Ce.size,uShOn:Ce.on,uShLite:Ce.lite},P2(L,rt,(T,A)=>Or(T,A,a,Xe?.footprint)),L),xe.add(kr.group),Lt.push(kr.group),De&&(window.TURF=kr)}a&&(k=Re(()=>import("./door-corner-W4XGNUMC.js"),"the flowers by the door",3).catch(L=>(console.warn("the flowers by the door did not load",L),null)));{let L=be.get("rocks")==="0"?null:await Promise.race([qi(ue),new Promise(A=>setTimeout(A,4e3,null))]),T=pu(rt,Co.level.value,(A,R,D)=>Or(A,R,a,Xe?.footprint)<D,ue,Xe?.SEAT,L);_o(T.material,ct,Ce,zt),xe.add(T),Lt.push(T),Nt.add(T,.05),ue&&eo.push(T),L&&be.get("bones")==="1"&&Re(()=>import("./meadow-bones-FHB5LTEA.js"),"the meadow's stones").then(({bonePlaces:A,meadowBones:R})=>{let D=R(rt,A(rt,(N,O)=>Or(N,O,a,Xe?.footprint),Qe.wear,Co.level.value),L,ue,Co.level.value);_o(D.material,ct,Ce,zt),xe.add(D),Lt.push(D),Nt.add(D,.05),ue&&eo.push(D),De&&(window.BONES=D)})}{let L=Ym(rt,{level:Co.level,time:bt.t},ue);_o(L.material,ct,Ce,zt,{leafy:!0}),xe.add(L),Lt.push(L),L.userData.lod={near:L.geometry.index,far:new ye(new L.geometry.index.array.constructor(0),1),on:"near"},_s.add(L),eo.push(L);let T=Zm(rt,{level:Co.level},ue);T.userData.lod={near:T.geometry.index,far:L.userData.lod.far,on:"near"},xe.add(T),Lt.push(T),_s.add(T),eo.push(T)}}(async()=>{kt({type:"stage",stage:"warming"});let c=Promise.resolve(null);Xe&&(c=Xe.build().catch(H=>(console.error("station failed",H),null)));let L=()=>(On&&!be.has("fulldetail")?_p(xe):[]).filter(H=>rc(H,de.position,.5*ge.domElement.height*Math.abs(de.projectionMatrix.elements[5])));Pn.update(de),Tl.update(de),_s.update(de);try{At.prepare(xe,de,o0(Be,xe,de,{without:L()}).now.filter(H=>H!==to.insects.mesh&&H!==to.insects.wings),n0(ge,xe,la.light)).then(()=>{Se.ahead=performance.now()},H=>console.warn("shaders ahead",H))}catch(H){console.warn("shaders ahead",H)}Se.askedAhead=performance.now();let T=k?.then(H=>{if(!H)return null;let B=H.doorCorner(a,rt,ue,()=>!!window.HOUSE_WALK?.ajar),[I]=B.meshes;return Sr(I.material,"cut"),{cut:H,corner:B,drifts:H.meadowDrifts(rt,I.material,{light:ue,local:a,camp:Xe?.footprint,walk:Qe.wear})}});T?.catch(()=>{});try{await b()}catch(H){console.error("meadow",H),Wn("The meadow could not load.");return}{let H=await ma(z,"the grass along the walk");H&&(_&&H.dampRoots(_,rt),[a&&H.wallFoot(rt,Tt,a,ue,!0,b1.map(I=>I.foot)),_&&H.rootGrass(_,rt,Tt,ue),Xe&&H.campGrass((I,Y)=>Xe?.ground(I,Y)??rt(I,Y),Tt,ue,Qe&&{image:Qe.tex.image,box:Qe.uniforms.uGroundBox.value})].forEach((I,Y)=>{I&&(_o(I.material,ct,Ce,zt,{turf:!0}),xe.add(I),Lt.push(I),Tl.add(I),Nt.add(I,hs(I,se)),ue&&Y&&eo.push(I))}));for(let B of H?[H.lipGrass]:[]){let I=B(rt,Tt,Qe.wear,(Y,ae,ee)=>Or(Y,ae,a,Xe?.footprint)<ee,ue);_o(I.material,ct,Ce,zt,{turf:!0}),xe.add(I),Lt.push(I),Nt.add(I,.2),eo.push(I)}}let A=await ma(T,"the flowers by the door");if(sa=A?.cut){zl=A.corner;let[H]=zl.meshes;xe.add(H),Lt.push(H),De&&(window.CORNER=zl),Ll=A.drifts;let[B]=Ll.meshes;xe.add(B),Lt.push(B),De&&Object.assign(window,{DRIFTS:Ll,FLOWERS:sa.flowersStanding}),await Promise.race([Re(()=>import("./perches-EMN67QHF.js"),"where a butterfly sits").then(I=>I.flowersFor(to,sa.flowersStanding(),Tt,bt.t,bt.gust)).catch(I=>console.warn("no bee sits on the flowers",I)),new Promise(I=>setTimeout(I,1500))])}let R=await c;Xe&&R&&(Pn.add(Xe.picnic),Pn.add(Xe.seat)),await ra(),Pn.update(de),Tl.update(de),_s.update(de);let D=L(),N=o0(Be,xe,de,{hides:Ra?.from(de.position)?(H,B)=>!B.userData.houseWarp&&Ra.hides(H):null,boxes:H=>Nt.boxesNow(H),without:D});try{await At.prepare(xe,de,N.now,n0(ge,xe,la.light))}catch(H){console.warn("compileAsync",H)}Se.compiled=performance.now();let O=[];if(a0(xe,H=>{!H.isDataTexture&&!H.isVideoTexture&&!H.isCubeTexture&&H.version&&H.image?.width&&H.image?.height&&H.image.complete!==!1&&O.push(H)}),await Cu(ge,O,H=>kt({type:"stage",stage:"warming",frac:.415+.15*H})),Se.uploaded=performance.now(),Se.programs=await qu(ge,ra),Se.bindings=performance.now(),!be.has("capture")){let H=f.filter(B=>B.visible&&!B.isSkinnedMesh&&!B.geometry.userData.dynamic&&!Array.isArray(B.material)&&B.geometry.attributes.position?.count>=16e3);if(H.length){let B=I=>kt({type:"stage",stage:"warming",frac:.565+.185*I});await di(Be,ge,xe,new ua,H,"island",null,B).catch(I=>console.warn("island staging",I))}}Se.staged=performance.now(),kt({type:"stage",stage:"warming",frac:.75}),document.hidden||await new Promise(H=>requestAnimationFrame(H));let P=performance.now();Ef(),Se.warm=[Math.round(performance.now()-P)],kt({type:"stage",stage:"warming",frac:.94});let W=Fu(ge.getContext());if(Ge.pending){let H=Ge.pending,B=await Ge.prepare(H);Ge.pending=null,xe.add(B),Lt.push(B),B.receiveShadow=!0,B.castShadow=!ue,ue&&(eo.push(B),H.castShadow=!0),Mr&&(B.userData.lod.fine=Ge.levels),be.has("fulldetail")||(Mr||ux).add(B);let I=sm(ae=>_o(ae,ct,Ce,zt));if(await At.prepare(xe,de,[I]),xe.add(I),Lt.push(I),Pn.add(I),ue&&(I.castShadow=!1,eo.push(I)),ue){let ae=lm(B);xe.add(ae),eo.push(ae)}let Y=H.userData.lodPending;if(Y&&On){H.userData.lodPending=null;for(let ee of["near","far"])Y[ee]&&(Y[ee]=Ge.posts(Y[ee]));let ae=be.has("fulldetail")?null:Y.fine?.map(({error:ee,index:te})=>({error:ee,index:Ge.posts(te)}));H.userData.lod={near:Y.near,far:Y.far,on:"near",...ae&&{fine:ae}},H.geometry.setIndex(Y.near),On.add(H),ae&&Mr?.add(H)}}await W,kt({type:"stage",stage:"warming",frac:1}),await ra(),Se.warmed=performance.now(),r0(xe,ge,Ba),setTimeout(()=>r0(xe,ge,Ba),15e3),Se.ready=performance.now(),setTimeout(()=>Mm(ge,wo?512:1024).catch(H=>console.warn("the bark",H)).then(()=>(Se.bark=performance.now(),to.sow().then(H=>Iu(ge,[...N.later,H].filter(Boolean),B=>At.prepareOne(B,xe,de))))).then(H=>{Se.allPrograms=[H,performance.now()]},H=>console.warn("later shaders",H)).then(()=>D.length&&di(Be,ge,xe,new ua,D,"far off")).then(()=>Am(ge,wo?512:1024)).catch(H=>console.warn("the close tiles",H)).then(()=>{Se.tiles=performance.now()}),250),!be.has("capture")&&!navigator.connection?.saveData&&setTimeout(()=>{let H=document.querySelector("meta[name=rooms]")?.getAttribute("content");H&&!be.has("src")&&document.head.append(Object.assign(document.createElement("link"),{rel:"modulepreload",href:H,fetchPriority:"low"}))},4e3),Xe&&Xe.layout&&Uc("setCamp",Xe.SEAT,Xe.layout),Ey(),Xe&&R&&Re(()=>import("./host-2NVSEHWB.js"),"the fishing seat").then(({createSeat:H})=>{ft=H({renderer:ge,camera:de,scene:xe,station:Xe,sea:Mo,pano:oo.panoTex,warm:B=>At.prepare(xe,de,B),hours:()=>ko,moving:fx,lens:(B,I,Y)=>{wf.hold=1-B,de.near=1.5+(Y-1.5)*B,de.fov=Ut.fov0+(I-Ut.fov0)*B,Cl()},onChange:B=>{to.setQuiet(B),B?Go.releaseMovement():Go.syncFromCamera()}}),ft&&eo.push(ft.root),De&&(window.FISHSEAT=ft),ft&&be.get("fish")==="seat"&&ft.sit()}).catch(H=>console.warn("the fishing seat did not load",H)),Xe&&De&&(window.STATION=Xe);let C=(H,B)=>Math.round(Se[B]-Se[H]);console.info(`load: fetch ${C("t0","fetched")} ms, parse ${C("fetched","parsed")} ms, build ${C("parsed","visited")} ms, finish ${C("visited","ready")} ms (warm-up included)`),window.T_LOAD=Se,of=!!Na;let U=Na&&await jh(Na,{lookat:Dl,house:qe,hours:_f});of=!1;let $=document.getElementById("loading");if($.style.opacity=0,setTimeout(()=>$.remove(),700),kt({type:"ready"}),Mx.ready(),Wa.ready(),U&&Na.bench&&Ue.sit(!0),De&&be.get("off")){let H=new Set(be.get("off").split(","));if(H.has("post")&&kx(!1),H.has("mirror")&&(Ie.noMirror=!0),H.has("shadow")&&(ge.shadowMap.enabled=!1),H.has("meadow"))for(let{mesh:B}of bn)B.visible=!1;H.has("tree")&&xe.traverse(B=>{B.isMesh&&B.geometry.attributes._tree_id&&(B.visible=!1)}),H.has("water")&&Mo&&(Mo.visible=!1),console.info("off: "+[...H].join(", "))}if(x){for(let H of x)Nt.has(H.o)&&(H.corners=H.positions.slice());Se.lightenPending=!0,Ev(x,{workerUrl:new URL("./simplify-worker.js?v="+Eo,import.meta.url).href,ratio:0,later:Ss.add,fine:{errors:Nv,moving:[Ge.mesh,Ge.pending]}}).then(H=>{Se.mirrorFar=H;for(let B of x)B.o.userData.lod&&(bl.add(B.o,Nv.at(-1)),Ss.add(()=>mx.add(B.o))),B.corners&&(Nt.levelsOf(B.o,B.corners),B.corners=null);console.info("mirror levels (desktop): "+H.map(B=>`${B[0]} ${B[1]} -> ${B[2]}`).join("; ")+` in ${H[0]?H[0][3]:0} ms`)},H=>console.warn("mirror levels failed; the mirror keeps every triangle",H)).then(()=>{let H=gl(ws(xe,Pc,B=>!m(B)||g.some(I=>I.o===B)).filter(B=>B.geometry.attributes.position.array));return Ic([...g,...H].map(B=>({...B,attributes:[]})),{errors:wv,workerUrl:new URL("./simplify-worker.js?v="+Eo,import.meta.url).href,each:B=>{Nt.has(B.o)&&Nt.levelsOf(B.o,B.positions),B.o.userData.lod.fine&&bl.add(B.o)}})}).then(H=>{Se.lake=H,console.info("the lake's levels (desktop): "+H.map(B=>B.join(" ")).join("; ")+` in ${H.ms} ms`)},H=>console.warn("no levels for the lake; it keeps every triangle",H)).finally(()=>{Se.lightenPending=!1})}let V=()=>{if(!ys)return;let H=ws(xe,1500,B=>w(B)||ys.some(I=>I.o===B)).filter(B=>B.geometry.attributes.position.array);Ic([...ys,...Fc(H)],{workerUrl:new URL("./simplify-worker.js?v="+Eo,import.meta.url).href,each:B=>{B.o.userData.lod.fine&&Ss.add(()=>Mr.add(B.o)),Nt.has(B.o)&&Nt.levelsOf(B.o,B.positions)}}).then(B=>{Se.eyeLevels=B,console.info("eye levels (phone): "+B.map(I=>I.join(" ")).join("; ")+` in ${B.ms} ms`)},B=>console.warn("no eye levels; the near ones stay",B))};if(fn?.length||V(),fn&&fn.length){Se.lightenPending=!0;let H=(Ge.mesh||Ge.pending)&&(Ge.mesh||Ge.pending).geometry;Sv(fn,E,{workerUrl:new URL("./simplify-worker.js?v="+Eo,import.meta.url).href,far:{ratio:.04,error:.4},keep:new Set([H])}).then(B=>{Se.lightened=B;for(let I of fn)I.userData.lod&&(Ss.add(()=>On.add(I)),Nt.levelsOf(I));console.info("lightened (phone): "+B.map(I=>`${I[0]} ${I[1]} -> ${I[2]} near / ${I[3]} far tris`).join("; ")+` in ${B[0]?B[0][4]:0} ms`)},B=>{console.warn("lightening failed; the phone keeps every triangle",B),Za(xe,new Set([(Ge.mesh||Ge.pending)&&(Ge.mesh||Ge.pending).geometry]))}).finally(()=>{Se.lightenPending=!1,Se.lighten=performance.now(),V()})}if(qo.readyAt||(qo.readyAt=performance.now()),ue){let H=new $t,B=new Le,I=new To;Ge.seen=()=>{let Y=Ge.mesh;return!Y||Y.castShadow||!Y.visible?!!Y&&Y.castShadow:(Y.geometry.boundingSphere||Y.geometry.computeBoundingSphere(),I.copy(Y.geometry.boundingSphere).applyMatrix4(Y.matrixWorld),I.radius+=1,B.multiplyMatrices(de.projectionMatrix,de.matrixWorldInverse),H.setFromProjectionMatrix(B),H.intersectsSphere(I))}}be.get("tier")==="phone"&&Uo.wholeLadder()})()},e=>{ci(Yc),console.error("island_world.glb failed to parse",e),Wn("The island could not load.")});var Ex=!0,At=J2({renderer:ge,samples:De&&+be.get("msaa")||(ue&&!vf?4:2),halfKuwahara:!1,lean:ue});Jv=!0;Ou(At.target);to.overPost({renderer:ge,post:At});De&&(window.POST=At);var Mx=I2({renderer:ge,scene:xe,extraTextures:Ba,build:Eo,overlay:be.has("stats"),tier:()=>({memory:ue,touch:document.body.classList.contains("touch"),applied:qo.applied,ladderOn:qo.on}),load:()=>Se,targets:()=>{let e=ge.domElement,t=[{name:"canvas",w:e.width,h:e.height,bpp:8}];if(t.push(...At.targets()),Mo){let o=Mo.getRenderTarget();t.push({name:"mirror",w:o.width,h:o.height,bpp:8})}return la.light&&la.light.shadow.map&&t.push({name:"shadow",w:la.light.shadow.mapSize.x,h:la.light.shadow.mapSize.y,bpp:8}),Ms.cache&&t.push({name:"shadow cache",w:Ms.cache.width,h:Ms.cache.height,bpp:8}),t}});matchMedia("(prefers-reduced-motion: reduce)").matches&&(bt.on=!1);rx();function kx(e){Ex=e}var{SUN:la,placeSun:Uy,setLiveLight:zx,updateShadowMapSize:Vy,updateShadowUniforms:$y}=fv({scene:xe,oilSun:ct,plasterLive:zt,visibleSunOn:xf,shadow:Ce,knobs:Ie}),Ms=L1({renderer:ge,light:la.light,knobs:Ie,on:Ce.on,near:Ce.near,lite:Ce.lite.value>.5});De&&(window.SHADOW_CACHE=Ms);{let e=ge.shadowMap,t=e.render,o=Pt,n=new Me,a=o.uBranch.value.map(()=>new Me);e.render=function(...r){if(!(ue&&Ie.shadowHold&&Ie.shadowEveryFrame!==!0)||!this.autoUpdate&&!this.needsUpdate)return t.apply(this,r);let s=o.uFlutter.value,i=[Ze.heave.value,Ze.roll.value,Ze.pitch.value];n.copy(o.uTrunk.value),o.uTrunk.value.set(0,0),o.uBranch.value.forEach((h,d)=>{a[d].copy(h),h.set(0,0)}),o.uFlutter.value=0,Ze.heave.value=Ze.roll.value=Ze.pitch.value=0;try{return t.apply(this,r)}finally{o.uTrunk.value.copy(n),o.uBranch.value.forEach((h,d)=>h.copy(a[d])),o.uFlutter.value=s,[Ze.heave.value,Ze.roll.value,Ze.pitch.value]=i}}}if(De){let{installDevPanel:e}=await import("./dev-panel-STLPR57B.js");await e({Vector3:K,MathUtils:yo,camera:de,FLY:Ut,setCamMode:ax,restoreHero:yf,LOOKAT:Dl,HOME_DROP:tx,postMat:At.material,Wind:zs,WIND:bt,placeSun:Uy,HORIZON:wf,applyHorizon:Cl,COLLIDE:co,groundY:rt,windowVariants:Ui,TERRAIN_PROFILE:Tr,setPainterly:kx,setLiveLight:zx,VISIBLE_SUN:As,BUILD:Eo})}var jy=document.getElementById("fps"),jc=0,Kc=performance.now(),Aa=performance.now(),Ta=0,bs=0,Er=wo;for(let e of["pointerdown","pointermove","touchstart","keydown","wheel"])addEventListener(e,()=>{Aa=performance.now()},{passive:!0});var Pv=0,El=performance.now(),Xc=new K;function Lx(){if(!qe.door||qe.state==="ready"||qe.pending||be.has("nohouse"))return;de.getWorldDirection(Xc);let e=!1;for(let t of qe.doors){let o=t.x-de.position.x,n=t.z-de.position.z,a=Math.hypot(o,n);a>30||Math.abs(de.position.y-t.y)>3||(qe.state==="idle"&&a<20&&qe.prefetch(),a<4.5&&o*Xc.x+n*Xc.z>.35*a&&(e=!0))}qe.byDoor=e,e?tn().show(qe.state==="failed"?"try again":H1.in,()=>{Ut.on||ax("fly"),Go.releaseMovement(),qe.pending=!0,tn().show("0%",null),qe.state==="failed"&&(qe.state="idle"),qe.load()}):tn().hide()}var Ml=Gu(ge.getContext()),Ov={position:new K,rotation:new It,projection:new Le,w:0,h:0,remember(){this.position.copy(de.position),this.rotation.copy(de.quaternion),this.projection.copy(de.projectionMatrix),this.w=ge.domElement.width,this.h=ge.domElement.height},unchanged(){return this.w===ge.domElement.width&&this.h===ge.domElement.height&&this.position.distanceToSquared(de.position)<1e-8&&1-Math.abs(this.rotation.dot(de.quaternion))<1e-10&&this.projection.equals(de.projectionMatrix)}};ge.setAnimationLoop(Uu(e=>{if(!Se.ready||of)return;let t=window.SCROLL;if(t?.busy&&(Aa=performance.now(),t.inside)){bs=Ta=0,El=Aa,t.frame(e);return}let o=Ml.ready(),n=performance.now(),a=qe.pending&&qe.state==="loading";if(a&&(tn().show(Math.min(99,Math.round(100*qe.progress))+"%",null),(!o||!Uo.resizePending)&&Ov.unchanged()&&(Ml.slow||qe.view?.covered(de)))){bs=Ta=0,El=n;return}(Go.active()||ft&&ft.moving)&&(Aa=n);let r=!(ft&&ft.busy)&&!ko?.busy&&!Nl?.day.on&&n-Aa>(Er?2e4:2e3),s=Ie.dragFps!==!1&&n-Aa<400,h=r&&window.HOUSE_WALK?.cat?.inAction()?Er?1e3/30:1e3/60:Er?1e3/20:1e3/30,d=a?1e3/12:r?h:Er&&!s?1e3/30:0;if(De&&(window.__rest={idle:r,minInterval:d,sinceInput:Math.round(n-Aa),touch:Er}),e>0||(e=n),d||(Ta=0),d){if(e<Ta-4)return;Ta=e-Ta>d?e+d:Ta+d}let v=performance.now(),f=bs?e-bs:v-El;bs=e;let p=f/1e3,u=Math.min(p,1/15),l=Math.min(p,.1);qo.on&&qo.readyAt&&v-qo.readyAt>3e3&&!r&&!a&&Uo.tierStep(f,v,Er?40:20),qo.readyAt&&Mx.frame(f),El=v,bt.on&&(Pv+=u,zs.step(u),Tt.step(u),Pt.step(u),Ge.step(u)),bt.t.value=Pv,oo.update(l),to.parts.flock.others=Ue.state!=="free"||!!ko?.busy,to.update(l),ks?.update(l),o&&Tx(),ft&&ft.busy?ft.tick(l):(Ut.on?ix(l):lx(l),Lx(),Ue.tick(l)),nf.step(),ko?.tick(l),Nl?.tick(l,Ue.place?Ue.state:"free");{let b=ks?.footing;b?Ar.tread("finch",b[0],b[2],.25,1.1):Ar.lift("finch")}Ar.update(de.position,v/1e3),v-Kc>=500&&(jy.textContent=`${Math.round(jc*1e3/(v-Kc))} fps \xB7 wind ${zs.U.toFixed(1)} m/s`,jc=0,Kc=v),!Ut.on&&!(ft&&ft.busy)&&(gf.update(),sx(null)),ft&&ft.near(de.position),zy(),o&&(jc++,Ef(e),t?.busy&&t.after(u),qe.state==="loading"||qe.state==="idle"&&qe.byDoor?(Ov.remember(),Ml.submitted()):Ml.clear())}));var kl=!0,Cv=-1,Fv=0,ff=0;function Tx(){Uo.resizeForFrame()&&(de.aspect=innerWidth/innerHeight,Ut.fov0=nx(de.aspect),ft?.busy||(de.fov=Ut.fov0),Cl(),Ue.refit())}function Ef(e=performance.now()){Uo.resizePending&&Tx(),window.HOUSE_WALK?.cat?.advance(e),ff++,Ss.look(de);let t=.5*ge.domElement.height*Math.abs(de.projectionMatrix.elements[5]),o=Ls.update(Math.hypot(de.position.x-Pt.cx,de.position.z-Pt.cz),t);if(Bl?.update(de,ge),Ls.main(),hx?.update(de),ue){let s=On.update(de),i=performance.now();(Ie.shadowHold&&Ie.shadowEveryFrame!==!0?s||Ms.stats.away||Math.abs(o-Cv)>.05||i-Fv>4e3:Ie.shadowEveryFrame!==!1||(ff&1)===1)&&(kl=!0,Cv=o,Fv=i),ge.shadowMap.autoUpdate=!1,ge.shadowMap.needsUpdate=kl,kl=!1}Pn.update(de)&&(kl=!0),Ie.eyeLevel!==!1&&(mx||Mr)?.eye(de,t,Ie.eyePx),Tl.update(de),_s.update(de),ux.update(de),Ie.insectSight!==!1?to.insects.look(de):to.insects.show(),zl?.update(de,t),Ll?.update(de,t),ia&&(ia.swell.want=Ue.place?.swell&&(Ue.state==="seated"||Ue.state==="in")?1:0),ia&&ia.updateCamera(de,Co.level,ft?.busy,ft&&Xe.SEAT),Vy(),$y(),mp(bt.t.value),Hl.value=Ie.lodOff?0:1,Ie.mirrorKeep!==void 0&&(Sf.value=Ie.mirrorKeep),t0(de,1,Hl.value>=.5,Ie.lodRangeOff),kr?.update(de,ge);let n=window.HOUSE_WALK,a=(n?n.byClosedWall:qe.byDoor)&&Ie.doorView!==!1&&qe.view,r=Ie.roomView!==!1&&n?.windows;n?.glass?.draw(de,Ie.glass!==!1);try{let s=Ie.sightLines===!1?null:af;a&&a.begin(de,Mo,bn,s),r&&r.begin(de,n.doors,ge.shadowMap,Lt,Mo,bn,Ie.roomInMirror?null:eo,Ie.roomRanges!==!1,s,qe.view,Ie.storeys!==!1?n.storeys:null),Ie.turfCut!==!1&&kr?.cut(ex(de)),Ex?At.render(xe,de,Ie):ge.render(xe,de)}finally{gy(),r&&r.end(),a&&a.end()}}window.RENDER_ONCE=Ef;De&&(window.BODIES=Nt);window.STEP=e=>{Ut.on?ix(e):lx(e),Lx()};window.HOUSE=qe;Iv();
