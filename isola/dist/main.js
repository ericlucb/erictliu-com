import{a as ei,b as Kl,c as ou,d as nu}from"./chunk-FBWMPEYO.js";import{a as Xs}from"./chunk-EPTKEVQR.js";import{a as y1,c as w1,d as X1,f as vu}from"./chunk-MCMEPBBP.js";import{d as du}from"./chunk-E3ABR4OP.js";import{b as Uu,c as Vu}from"./chunk-AAEIPFEF.js";import{a as vn,b as Y1,c as Z1,d as Q1,e as J1,f as eu,i as tu,j as xu}from"./chunk-T3HLCRA4.js";import{A as hu,B as Wa,D as pu,a as A1,b as mo,f as ru,h as au,i as su,k as iu,n as lu,o as cu,s as Vn,t as gn,u as ti,v as fu,w as uu,x as mu,y as ni}from"./chunk-WKYYNJAH.js";import{A as Mu,B as ku,C as Ql,D as zu,E as Lu,F as Tu,G as ci,J as Au,N as Ru,O as Du,P as Bu,R as Nu,T as Yr,U as Gu,V as t0,W as ui,X as o0,a as mt,b as R1,c as D1,d as xn,e as Kr,f as Xr,g as Qs,i as Js,j as oi,k as gu,l as yu,m as ri,n as ai,o as wu,p as si,q as yn,r as Xl,s as bu,t as Yl,u as ii,v as li,w as _u,x as Su,y as Zl,z as Eu}from"./chunk-JC6EDT7W.js";import{b as Hu,d as Wu,f as fi,g as Pu,h as Ou,i as Jl,j as e0,k as Cu,l as Fu,m as Iu,n as qu}from"./chunk-S4TO55OX.js";import{a as pn,b as js}from"./chunk-VEGBX3Z5.js";import{a as Vl,b as mr,c as b1}from"./chunk-W2QW5VA4.js";import{a as xt,b as dr,c as _1,d as S1,e as E1}from"./chunk-FHT5FSEO.js";import{a as $1}from"./chunk-2XYARAY5.js";import{a as Gl}from"./chunk-7BJK746O.js";import{B as F1,D as Ha,E as j1,F as K1,G as jl,a as Il,b as t1,c as o1,d as n1,e as r1,f as uo,g as a1,h as s1,i as i1,j as l1,k as p1,l as ur,m as v1,n as x1,o as g1,p as $r,q as jr,r as Na,s as N1,t as H1,u as W1,v as P1,w as O1,x as C1,y as Ys}from"./chunk-WNXWZSBI.js";import{e as I1,f as nt,g as q1,h as G1,i as Zs,j as U1,k as V1}from"./chunk-UK5VXGQW.js";import{a as qs,b as Jo,c as qn,d as Gn,e as Gs,f as m1,g as d1,j as h1}from"./chunk-6RH3W3SI.js";import{a as M1,b as k1,c as Vr,d as Ba,e as z1,f as Ks,g as L1,h as T1,i as $l,j as No,k as Dt,l as B1,m as en}from"./chunk-CXJNPVR5.js";import"./chunk-K3FUW5G4.js";import{a as Re,b as In,c as fr,d as ql,e as c1,f as f1,k as Fr,o as Ir,p as qr,s as Ul,t as u1}from"./chunk-DMOBLLP3.js";import"./chunk-ILLF2WU5.js";import{a as Bo,c as Is}from"./chunk-Z5SBSBY5.js";import{i as $s}from"./chunk-JGX6IF5S.js";import{b as Un,c as Gr,e as Rt,f as Ur,g as Us,h as Vs}from"./chunk-LLQYM3Q5.js";import{a as Ne}from"./chunk-ML3HZVJS.js";import{$ as Hf,$a as Da,$b as e1,Aa as no,B as oo,Ca as ro,D as Or,Da as Ra,E as Zo,Ea as we,F as Rf,Fa as Pf,G as Hs,Ga as vt,H as Qo,Ha as Ve,I as dn,Ia as Ae,J as Df,K as Bf,Ka as Of,La as Et,Ma as Cf,Na as Os,Oa as Ff,Pa as Vt,Q as Nf,Qa as Ao,Ra as If,Rb as Yf,Ta as qf,Tb as Zf,Ua as Cs,Va as Fs,Wa as cr,Wb as Qf,Xa as Gf,Ya as Uf,Yb as Jf,Za as Ro,_ as Ws,_a as Vf,aa as Lo,c as _f,db as Do,e as Sf,fa as Ps,fb as $f,g as ut,ga as Aa,h as Ef,i as Mf,ia as wo,ja as Me,l as kf,oa as ot,ob as jf,p as zf,pa as hn,r as Lf,ra as Ft,rb as Kf,sa as j,ta as et,u as Tf,ua as To,v as Af,va as Wf,w as Ns,wa as Le,wb as Xf,y as zo,ya as Cr}from"./chunk-JSTL4IB7.js";import"./chunk-WOT6VMZA.js";var $n={board:41,ledge:42,brace:43,strap:45,pintle:46,nail:47,dog:48},Ex=[8685940,8292471,8555900,7898229,8884603],Mx={[$n.ledge]:7633766,[$n.brace]:7436387,[$n.strap]:4931379,[$n.pintle]:4076587,[$n.nail]:7167307,[$n.dog]:4931379};function kx(e,t){let o=[e.z<0?e.z*e.z:0,e.z>0?e.z*e.z:0,e.x*e.x,e.y*e.y];return(o[0]*1+o[1]*.68+o[2]*(e.x>0?.84:.61)+o[3]*(e.y>0?t:.45))/Math.max(1e-6,o[0]+o[1]+o[2]+o[3])}function $u(e,{pos:t,made:o,index:n},r,a){let i=new Float32Array(t.length),s=new j,h=new j,d=new j,v=new j,c=r%2?1:-1,p=[];for(let f=0;f<n.length;f+=3){let[l,b,w]=[n[f],n[f+1],n[f+2]];s.fromArray(t,l*3),h.fromArray(t,b*3).sub(s),d.fromArray(t,w*3).sub(s),v.crossVectors(h,d);for(let E of[l,b,w])i[E*3]+=v.x,i[E*3+1]+=v.y,i[E*3+2]+=v.z}for(let f=0;f<t.length/3;f++){let l=Math.round(o[f*3+2]);v.fromArray(i,f*3).normalize();let b=l===$n.board?Ex[(Math.round(o[f*3])+(c===1?2:0))%5]:Mx[l]??5260085;p.push(e.point(new j().fromArray(t,f*3),b,kx(v,l===$n.board?1.23:1.06)))}for(let f=0;f<n.length;f+=3){let[l,b,w]=[p[n[f]],p[n[f+1]],p[n[f+2]]];a==="far"?e.farFace(l,b,w):e.face(l,b,w,void 0,!1)}}var zx=Jo?[0,1]:[0,1,2,3];function ju(e,t){if(![0,1,2,3].every(o=>t?.[`shutter_${o}`]&&t[`shutter_${o}_far`]))return!1;for(let o of zx)$u(e,t[`shutter_${o}`],o,"near"),$u(e,t[`shutter_${o}_far`],o,"far");return!0}var{sin:Zr,cos:Pa,abs:Lx,PI:Ku}=Math,Oa={x:1.466,y:2.511,z:-8.026,pitch:.36},n0={x:[3.966,5.366],old:(e,t,o)=>(e>3.92&&e<4.01||e>5.32&&e<5.41)&&t>.64&&t<.87&&o>-8.09&&o<-7.8};function Xu(){let e=Is({lod:!0}),t=5260085,o=8743241;function n(i,s,h,d,v,c,p,f=0){let l=[];for(let w of[-1,1])for(let E of[-1,1])for(let x of[-1,1]){let S=E*v*.5,y=x*c*.5;l.push(Bo(i+w*d*.5,s+S*Pa(f)-y*Zr(f),h+y*Pa(f)+S*Zr(f)))}function b(w,E,x,S,y){let m=e.point(l[w],p,y),g=e.point(l[E],p,y);e.face(m,g,e.point(l[x],p,y),e.point(l[S],p,y))}b(0,2,4,6,1),b(1,5,3,7,.68),b(0,1,2,3,.61),b(4,6,5,7,.84),b(2,3,6,7,1.23),b(0,4,1,5,.45)}let r=[8685940,8292471,8555900,7898229,8884603];if(!ju(e,ur.value))for(let i of Jo?Il.slice(0,1):Il)for(let s of[-1,1]){let h=i+s*t1,d=s1(h);for(let v=0;v<5;v++){let[c,p]=i1(h,v),f=d+c,l=n1+p-c;n(h+(v-2)*o1,f+l*.5,(uo.back+uo.face)/2,.097,l,uo.back-uo.face,r[(v+(s===1?2:0))%5])}for(let v of r1){let c=d+v;n(h,c,(uo.face+uo.ledge)/2,2*a1,.079,uo.face-uo.ledge,7633766),n(h-s*.117,c,uo.iron+.0025,.31,.028,.005,t),e.tube(Bo(h-s*.257,c-.038,uo.face+.01),Bo(h-s*.257,c+.038,uo.face+.01),.011,.011,t,7);for(let p of[0,.19])e.blob(h-s*p,c,uo.iron-.002,.01,.01,.005,10059869,0,4)}}let a=Oa.x;for(let i of[-1,1]){let s=a+.643*i;n(s,2.33,-7.837,.063,.394,.081,6902584),n(s,2.449,-8.046,.058,.062,.47,8020550,-Oa.pitch),n(s,2.321,-8.036,.064,.063,.428,o,.56)}for(let i=0;i<10;i++){let s=a+(i-4.5)*.165,h=.011*Pa(i*1.35)-.016*Zr(i*Ku/9);n(s,Oa.y+h*.4,Oa.z,.163,.044,.598+.016*Zr(i*3),[8744275,9599835,9008734][i%3],-Oa.pitch)}n(a,2.373,-8.289,1.683,.079,.054,7757896),n(a,2.417,-8.302,1.695,.019,.058,10127725);for(let i of n0.x){n(i,.706,-7.806,.062,.3,.052,6046258),n(i,.836,-7.964,.056,.04,.3,6703670);let s=7,h=.021,d=[];for(let v=0;v<=s;v++){let c=v/s*Ku/2,p=.232,f=.594+p*Zr(c),l=-7.826-.25*(1-Pa(c)),b=Bo(0,.25*Zr(c),p*Pa(c)).normalize(),w=.019+.007*Lx(2*v/s-1);d.push([-1,1].map(E=>[-1,1].map(x=>Bo(i+x*h,f+E*w*b.y,l+E*w*b.z))))}for(let v=0;v<s;v++){let[c,p]=[d[v],d[v+1]],f=6440757,l=.62+.4*v/s,b=(w,E,x,S,y)=>e.face(e.point(w,f,y),e.point(E,f,y),e.point(x,f,y),e.point(S,f,y));b(c[0][0],c[0][1],p[0][0],p[0][1],1.25-l*.5),b(c[1][1],c[1][0],p[1][1],p[1][0],l),b(c[0][1],c[1][1],p[0][1],p[1][1],.88),b(c[1][0],c[0][0],p[1][0],p[0][0],.88)}}return e.finish("Weathered shutters and rain board")}var Tx=`
varying highp vec4 vCloth; varying highp vec4 vSewn; varying vec3 vFold, vAcross, vDown;
float wHash(vec2 p) { p = fract(p * vec2(.1031, .1030)); p += dot(p, p.yx + 33.33); return fract((p.x + p.y) * p.x); }
float wNoise(vec2 p) { vec2 i = floor(p), u = fract(p); u = u * u * (3. - 2. * u); return mix(mix(wHash(i), wHash(i + vec2(1., 0.)), u.x), mix(wHash(i + vec2(0., 1.)), wHash(i + 1.), u.x), u.y); }
float wBand(float v, float at, float half_, float px) { return clamp((half_ - abs(v - at)) / max(px, .0002) + .5, 0., 1.) * min(1., 2. * half_ / max(px, .0002)); }
${w1}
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
`,Ax="-.04, .58",Rx=".85",Dx=".34",Bx=".6",Yu=".34",Nx=1,Hx=25*5e-4,Wx=`
uniform float uWashNight, uWashGold;

vec3 wHeld() { return wIs(2.) ? vec3(.040, .430, .92) : wIs(3.) ? vec3(.030, .570, .70) : wIs(4.) ? vec3(.025, .545, .50) : wIs(5.) ? vec3(.074, 1.115, 1.08) : wIs(6.) ? vec3(.030, .370, .90) : wIs(7.) ? vec3(.030, .630, .74) : vec3(.055, .285, .90); }
float wWide() { return wIs(2.) ? .47 : wIs(3.) ? .62 : wIs(4.) ? .57 : wIs(5.) ? 1.18 : wIs(6.) ? .40 : wIs(7.) ? .66 : .415; }
vec3 washingLight(vec3 col, vec3 n, vec3 look, vec3 sun, float lit) {
  if (vCloth.w > 1.5) lit = mix(lit, 1., uWashNight);

  float face = vSewn.w > .5 ? 1. : -1.; n = normalize(n);
  if (vCloth.w > 1.5) { vec3 T = vAcross - n * dot(n, vAcross); T *= inversesqrt(max(dot(T, T), 1e-8)); vec3 B = vDown - n * dot(n, vDown) - T * dot(T, vDown); B *= inversesqrt(max(dot(B, B), 1e-8));
    n = normalize(n + face * ${1.27*Nx} * (vFold.x * T + vFold.y * B)); }
  float f = smoothstep(-.12, .8, dot(n, sun)) * lit; if (vCloth.w < 1.5) return col * (.80 + .28 * f) * mix(.86, 1., smoothstep(0., .85, f));
  vec2 p = vCloth.xy; vec3 along = vec3(.97815, 0., .20791); if (!gl_FrontFacing) n = -n; float px = length(fwidth(p)), dyed = wIs(2.) || wIs(6.) ? 1. : 0., facing = dot(n, sun), side = sign(dot(sun, along));


  float own = vCloth.w; vec3 held = wHeld(); float h = held.z, hem = vSewn.x; vec3 toEye = n; if (dot(toEye, look) > 0.) toEye = -toEye;
  float turn = dot(toEye, along) * side, plane = smoothstep(-.4, .4, turn), fa = dot(toEye, sun);
  float shade = (1. - smoothstep(${Ax}, fa)) * ${Rx}, deep = (1. - smoothstep(-.16, .34, fa)) * smoothstep(-.70, -.10, fa) * ${Dx};

  float stood = vFold.z * face * ${(127*Hx).toFixed(4)}, hollow = smoothstep(.06, .62, -stood), crest = smoothstep(.05, .40, stood); shade = max(shade, hollow * ${Yu} * mix(1., .38, dyed));
  vec3 high = mix(vec3(1.205, 1.160, 1.095), vec3(1.15, 1.14, 1.08), dyed), low = mix(vec3(.605, .630, .880), vec3(.72, .63, .60), dyed), core = mix(vec3(.330, .320, .495), vec3(.50, .40, .42), dyed);

  float moonward = 1. - smoothstep(.0, .055, side > 0. ? wWide() - p.x : p.x); vec3 moon = mix(vec3(1.62, .93, .84), wIs(6.) ? vec3(1.62, 1.00, 1.02) : vec3(1.22, .84, 1.60), dyed) * (1. + .20 * moonward);
  high = mix(high, moon, uWashNight); low = mix(low, moon * vec3(.70, .76, .86), uWashNight); core = mix(core, moon * vec3(.43, .50, .62), uWashNight);
  vec3 c = col * mix(mix(high, low, shade * mix(1., .9, dyed)), core, deep);
  c *= mix(vec3(.80, .84, .96), vec3(1.), lit) * (1. + .07 * crest * ${Yu});
  float foot_ = smoothstep(.70, 1., p.y / h); c *= mix(vec3(1.), vec3(.97, 1.02, .90), foot_ * (.35 + .65 * shade) * (1. - dyed));

  float through = mix(smoothstep(.02, .62, -fa), smoothstep(-.10, 1., -fa), ${Bx}) * lit * (1. - .45 * (1. - smoothstep(.0175, .0205, hem))) * (wIs(3.) || wIs(6.) || wIs(7.) ? .72 : wIs(2.) || wIs(8.) ? .80 : 1.) * (.50 + .30 * smoothstep(.45, 1., p.y / h) + .16 * smoothstep(.10, .45, abs(n.y)));
  c *= mix(vec3(1.), mix(vec3(1.72, 1.58, 1.34), vec3(1.60, 1.66, 1.12), foot_ * .7) * mix(1., .80, shade) * mix(.80, 1., plane), through * (1. - uWashNight));

  c *= mix(vec3(1.), own < 2.5 ? vec3(.92, .90, 1.10) : dyed > .5 ? vec3(.70, .92, 1.55) : mix(vec3(.76, .80, 1.42), vec3(.80, .875, 1.42), plane), uWashGold);
  return c;
}
`;function Zu(e){let t=e.onBeforeCompile,o=e.customProgramCacheKey?.bind(e);return e.onBeforeCompile=(n,r)=>{t?.call(e,n,r),n.uniforms.uWashNight=Rt,n.uniforms.uWashGold=Vs,n.vertexShader=`attribute vec4 aCloth, aSewn; attribute vec3 aFold, aAcross, aDown; varying highp vec4 vCloth; varying highp vec4 vSewn; varying vec3 vFold, vAcross, vDown; 
`+n.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vCloth = vec4(aCloth.w < 1.5 ? (modelMatrix * vec4(position, 1.)).xyz : vec3(aCloth.xy * ${1e-4}, length(normal) - 1.), aCloth.w); vSewn = vec4(aSewn.xyz * ${1e-4}, aSewn.w); vFold = aFold; vAcross = aAcross; vDown = aDown;
 if (dot(transformedNormal, transformedNormal) < 1e-8) transformedNormal = vec3(0., 1., 0.);
 if (aCloth.w < 1.5 && vCloth.y < 1.17) { transformed.y -= .12 / length(modelMatrix[1].xyz); vCloth.y -= .12; }`),n.fragmentShader=Tx+Wx+n.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
 diffuseColor.rgb = washed(vCloth, vSewn);`)},e.customProgramCacheKey=()=>(o?o():"")+"-washing-cut",e}var{sin:hr,cos:Qr,PI:tm,min:om,max:nm,asin:Px}=Math,r0=tm*2,Ox=(e,t,o)=>{let n=om(1,nm(0,(o-e)/(t-e)));return n*n*(3-2*n)},pr={head:.046,crotch:.0066,foot:-.07,r:.0086,nip:.0032},Qu=(e,t,o)=>[xt.mid[0]+e*xt.along[0]+(t+xt.off)*xt.across[0],o+dr(e),xt.mid[1]+e*xt.along[1]+(t+xt.off)*xt.across[1]],Ju=0,em=1,Cx=2,Fx=3;function Ix(){let e=$s(),t=pr.r,o=i=>{let s=i?13:6;_1.forEach(([v,c,p],f)=>{e.id=f;let l=1+.05*hr(f*5.1),b=Qr(c),w=hr(c),E=Qr(p),x=hr(p);e.shift=([m,g,M])=>{let _=m*b-M*w,k=m*w+M*b;return Qu(v+_,g*E-k*x,g*x+k*E+dr(v)-dr(v+_))};let S=pr.head*l,y=i?[[S,1e-4],[S-6e-4,.004],[S-.0024,.0073],[S-.0054,.0094],[S-.0086,.0098],[S-.0118,.0088],[S-.0142,.007],[S-.0162,.0064],[S-.0184,.0067],[S-.022,.008],[.019,t],[.015,t],[pr.crotch,t]]:[[S,1e-4],[S-.004,.0088],[S-.01,.0096],[S-.016,.0064],[pr.crotch,t]];e.net(y.length-1,s,(m,g,M,_)=>{let[k,z]=y[_],u=m*r0;e.put([z*Qr(u),z*hr(u),k],m,k,Ju)}),i&&e.net(3,s,(m,g,M,_)=>{let k=m*r0,z=t+[2e-4,.001,.001,2e-4][_];e.put([z*Qr(k),z*hr(k),[.0108,.011,.0182,.0184][_]],m,_/3,Cx)});for(let m of[-1,1]){let g=i?[0,.1,.3,.55,.78,.92,.975,1]:[0,.5,1],M=(_,k)=>{let z=pr.crotch+(pr.foot*l-pr.crotch)*_,u=t*(1-.1*_)*(_>.9?Math.sqrt(nm(.1,1-((_-.9)/.108)**2)):1),L=.004+.003*Ox(.55,1,_),T=Px(om(.94,.003/u)),R=T+(tm-2*T)*k;return[u*Qr(R),m*(L+u*hr(R)-.003),z]};e.net(g.length-1,i?10:4,(_,k,z,u)=>e.put(M(g[u],_),.5+m*(.05+.4*_),M(g[u],_)[2],Ju)),e.net(g.length-1,1,(_,k,z,u)=>e.put(M(g[u],_),_,M(g[u],_)[2],em)),i&&e.net(1,10,(_,k)=>{let z=M(1,_),u=M(1,.5);e.put(k?[0,(z[1]+u[1])/2,z[2]-8e-4]:z,_,k,em)})}}),e.shift=v=>v,e.id=20;let h=i?140:40,d=i?9:4;e.net(h,d,(v,c)=>{let p=xt.end*(2*c-1),f=v*r0;e.put(Qu(p,xt.r*Qr(f),xt.r*hr(f)),v,p,Fx)})};o(!0);let n=e.index.length;o(!1);let r=e.mesh("","",null,"","").geometry,a=r.index.array;return{geometry:r,near:new we(a.slice(0,n),1),far:new we(a.slice(n),1)}}var qx=`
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
`;function rm(e){let{geometry:t,near:o,far:n}=Ix(),r=new ro({side:ut,fog:!0});t.setIndex(o),t.computeBoundingSphere(),r.name="line-pegs",e(r);let a=r.onBeforeCompile,i=r.customProgramCacheKey.bind(r);r.onBeforeCompile=(h,d)=>{a.call(r,h,d),h.vertexShader=`attribute vec3 made; attribute float own; varying vec4 vPeg; varying vec3 vPegAt;
`+h.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vPeg = vec4(made, own); vPegAt = position;`),h.fragmentShader=`varying vec4 vPeg; varying vec3 vPegAt;
`+qx+h.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
 diffuseColor.rgb = linePegs(vPegAt, vPeg);`)},r.customProgramCacheKey=()=>i()+"|line-pegs";let s=new Ae(t,r);return s.name="The line and its pegs",s.castShadow=!0,s.receiveShadow=!1,s.userData.keepPainted=!0,s.userData.lod={near:o,far:n,on:"near"},s}var mi=.5,jn=8;function Gx(e,t,o){let[n,r,a]=t,i=Array.from({length:Math.ceil((o-r)/mi)},()=>[]);for(let c=0;c<e.count;c++){let p=e.getY(c);if(p<=r||p>=o)continue;let f=e.getX(c),l=e.getZ(c);Math.hypot(f-n,l-a)<4&&i[Math.floor((p-r)/mi)]?.push(f,l)}let s=[],h=n,d=a,v=1;return i.forEach((c,p)=>{for(let f=0;f<4;f++){let l=[];for(let E=0;E<c.length;E+=2)Math.hypot(c[E]-h,c[E+1]-d)<v*1.45+.08&&l.push(c[E],c[E+1]);if(l.length<16)return;let b=E=>{let x=l.filter((S,y)=>y%2===E).sort((S,y)=>S-y);return(x[Math.floor(x.length*.03)]+x[Math.floor(x.length*.97)])/2};h=b(0),d=b(1);let w=[];for(let E=0;E<l.length;E+=2)w.push(Math.hypot(l[E]-h,l[E+1]-d));v=w.sort((E,x)=>E-x)[w.length>>1]}s.push([h,r+(p+.5)*mi,d,v])}),s}function am(e,t,o){let n=Gx(e,t,o);if(n.length<4)return null;let[r,a]=[n[0],n[n.length-1]];n.unshift([r[0],r[1]-1,r[2],r[3]*1.15]),n.push([a[0],a[1]+mi,a[2],a[3]*.8]);let i=[],s=[];return n.forEach(([h,d,v,c],p)=>{for(let f=0;f<jn;f++){let l=f/jn*Math.PI*2;if(i.push(h+c*Math.cos(l),d,v+c*Math.sin(l)),!p)continue;let b=(p-1)*jn+f,w=(p-1)*jn+(f+1)%jn;s.push(b,b+jn,w,w,b+jn,w+jn)}}),Ux("Trunk shade",i,s)}function sm(e){let t=new Ve,{geometry:o}=e;t.setAttribute("position",o.attributes.position),t.setIndex(e.userData.lod.sun||e.userData.lod.far),t.boundingSphere=o.boundingSphere;let n=im("Laundry shade",t);return n.userData.shadowDynamic=n.userData.dynamic=!0,n}function Ux(e,t,o){let n=new Ve;n.setAttribute("position",new vt(t,3)),n.setIndex(o);let r=im(e,n);return r.userData.shadowStatic=!0,r}function im(e,t){let o=new Ae(t,new ro({colorWrite:!1,depthWrite:!1,side:ut}));return o.name=e,o.castShadow=!0,o.layers.set(M1),o}function lm(e){return e.max.z-e.min.z>3?-1:e.max.z-e.min.z>e.max.x-e.min.x?3:e.max.y+e.min.y>4.9?1:e.min.z<-3.52?2:0}var cm=`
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
`;var fm=`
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
`;var at={x:7.56,r:.038,hopper:{top:3.985,h:.215,w:.27},foot:1.428},um=[at.hopper.top-at.hopper.h-.045,at.hopper.top-at.hopper.h-.045-1.83],dt=e=>e.toFixed(4),mm=`
  if(wallId==1.&&abs(along-${dt(at.x)})<.40&&h<${dt(at.hopper.top+.05)}){
    float dx=along-${dt(at.x)}, ax=abs(dx), soft_=max(.004,1.2*fwidth(along));

    W*=1.-.22*(1.-smoothstep(${dt(at.r)},${dt(at.r+.05)},ax))*step(${dt(at.foot)},h)*step(h,${dt(at.hopper.top-at.hopper.h)});

    float below=${dt(at.hopper.top-at.hopper.h)}-h, tongue=.15+.06*hwNoise(vec2(along*19.,1.3))-.06*below, run=step(0.,below)*(1.-smoothstep(.25+.85*hwNoise(vec2(along*11.,7.)),1.35,below));
    float wet=run*(1.-smoothstep(tongue-soft_,tongue+soft_,ax))*(.55+.45*hwNoise(vec2(along*31.,h*2.)));
    W*=mix(vec3(1.),vec3(.56,.55,.50),wet*.85); W*=mix(vec3(1.),vec3(.70,.52,.38),wet*(1.-smoothstep(.0,.05,ax))*.65);

${um.map((e,t)=>`    { float y_=${dt(e)}, dn=y_+.040-h;
${[-1,1].map(o=>`      { float sx=${dt(o*(at.r+.03))}+.003*sin(h*31.), len=${dt(.28+.36*((t*2+(o+1)/2)*.37%1))}, w_=.004+.006*smoothstep(.0,.25,dn);
        W*=mix(vec3(1.),vec3(.55,.36,.24),.85*step(0.,dn)*(1.-smoothstep(.0,len,dn))*(1.-smoothstep(w_-soft_*.5,w_+soft_*.5,abs(dx-sx)))); }`).join(`
`)}
      float fan=step(0.,y_-h)*(1.-smoothstep(.0,.55,y_-h))*(1.-smoothstep(${dt(at.r*.5)},${dt(at.r+.02)},ax-.02*(y_-h)))*(.4+.6*hwNoise(vec2(along*40.,h*3.)));
      W*=mix(vec3(1.),vec3(.70,.60,.50),fan*.55); }`).join(`
`)}
  }
`,dm=`
      if(behind>.5&&abs(vPlasterLocal.x-${dt(at.x)})<.40&&vPlasterLocal.z<${dt(at.hopper.top+.05)}){
        float along=vPlasterLocal.x, h=vPlasterLocal.z, ax=abs(along-${dt(at.x)}); vec3 rw_=vec3(1.); float sun_=smoothstep(.15,.6,light);
        vec3 rust_=mix(vec3(.62,.60,.78),vec3(.74,.54,.40),sun_), damp_=mix(vec3(.66,.69,.82),vec3(.70,.69,.58),sun_);
${um.map(e=>`        { float dn=${dt(e+.04)}-h;
          float bl=step(0.,dn)*(1.-smoothstep(.0,.40+.20*hwNoise(vec2(along*9.,${dt(e)})),dn))*(1.-smoothstep(${dt(at.r+.008)},${dt(at.r+.06)},ax-.03*dn+.012*(hwNoise(vec2(h*7.,along*13.))-.5)));
          rw_*=mix(vec3(1.),rust_,bl*.85);
          float tg=step(0.,dn)*(1.-smoothstep(.15,1.25+.4*hwNoise(vec2(along*5.,${dt(e*3)})),dn))*(1.-smoothstep(.006,.040+.018*smoothstep(.0,.8,dn),abs(ax-${dt(at.r+.045)}-.01*sin(h*9.))))*(.55+.45*hwNoise(vec2(along*23.,h*4.)));
          rw_*=mix(vec3(1.),damp_,tg*.80); }`).join(`
`)}
        float below=${dt(at.hopper.top-at.hopper.h)}-h, tongue=.13+.05*hwNoise(vec2(along*19.,1.3))-.05*below;
        float run=smoothstep(-.01,.10+.06*hwNoise(vec2(along*17.,3.)),below)*(1.-smoothstep(.25+.70*hwNoise(vec2(along*11.,7.)),1.20,below))*(1.-smoothstep(tongue-.05,tongue+.03,ax+.03*(hwNoise(vec2(h*6.,along*9.))-.5)))*(.45+.55*hwNoise(vec2(along*31.,h*2.)));
        rw_*=mix(vec3(1.),damp_,run*.70);
        outgoingLight*=rw_;
      }
`;var Vx=e=>{let t=String(+e.toFixed(4)),o=/\./.test(t)?t:t+".";return e<0?`(${o})`:o},wn=`
float hwHash(vec2 p){ p=fract(p*vec2(123.34,456.21)); p+=dot(p,p+45.32); return fract(p.x*p.y); }
float hwNoise(vec2 p){ vec2 i=floor(p), f=fract(p); f=f*f*(3.-2.*f);
  return mix(mix(hwHash(i),hwHash(i+vec2(1.,0.)),f.x),mix(hwHash(i+vec2(0.,1.)),hwHash(i+vec2(1.)),f.x),f.y); }
float hwFbm(vec2 p){ return .55*hwNoise(p)+.30*hwNoise(p*2.07+vec2(7.1,3.3))+.15*hwNoise(p*4.13+vec2(1.7,9.2)); }
`,vr=16,$t={rect:{value:Array.from({length:vr},()=>new ot(0,0,-1,-1))},no:{value:new Float32Array(vr)},span:{value:Array.from({length:4},()=>new Me(0,0))},kind:{value:new Float32Array(vr)},n:0},Ca=[];function hm(e,t=!1,o=-3.52,n=1.47){if($t.n>=vr)return;let r=e.max.x-e.min.x,a=e.max.z-e.min.z,i={rect:null,wall:0,kind:t?1:0,no:$t.n++};a<r?(i.rect=[e.min.x,e.min.y,e.max.x,e.max.y],i.wall=e.min.z>o?0:1):(i.rect=[-e.max.z,e.min.y,-e.min.z,e.max.y],i.wall=e.min.x<n?2:3),Ca.push(i),Ca.sort((s,h)=>s.wall-h.wall||s.no-h.no),Ca.forEach((s,h)=>{$t.rect.value[h].fromArray(s.rect),$t.kind.value[h]=s.kind,$t.no.value[h]=s.no}),$t.span.value.forEach((s,h)=>s.set(Ca.filter(d=>d.wall<h).length,Ca.filter(d=>d.wall<=h).length))}var pm=`uniform vec4 uHwOpen[${vr}]; uniform vec2 uHwOpenSpan[4]; uniform float uHwOpenNo[${vr}], uHwOpenKind[${vr}];
${qn}`,vm=`{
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
    float reach=mix(1.1,.65,gable*(1.-meld));${qn?`
    { float dm_=dmMask(q); eaveH=mix(eaveH,dmLine(q.x)-.11,dm_); gTop=mix(gTop,${Vx(qs.eave)},dm_); reach=mix(reach,.42,dm_); }      // (the loft's dormer: its face and cheeks under its own boards, a short overhang)`:""}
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
${mm}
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
}`,xm=`{

  float tile=1.-smoothstep(.25,.80,length(fwidth(vec2((u+5.246)/.2685,vRoofLocal.y/.377))));
  #ifdef USE_MAP
  vec3 baseTile=sampledDiffuseColor.rgb*diffuse;
  washed_=mix(vec3(1.),softPic(map,vMapUv,5.).rgb*diffuse/max(baseTile,vec3(.018)),1.-.25*tile); outgoingLight*=washed_;
  #endif
}`,gm=`{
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
}`,ym=`{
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
}`;var Fa={sun:{value:null},live:{value:0}},$x="vec3(.765,0.,.644)",Jr=Na.front,wm=.744,ht=e=>{let t=String(+e.toFixed(4)),o=/\./.test(t)?t:t+".";return e<0?`(${o})`:o},bm={day:[-.86,-1.42],low:[1.15,-.52]},Ho={rafter:-6.91+(No[0].x[0]+No[0].x[1])/2,bay:.558,half:.043,under:4.218,out:.25,tiles:4.4,lip:.255},a0=`${qn}

float thrown(vec2 p, vec4 r, float a, float b, vec2 lean){
  if(a>=b) return -1.;
  vec2 u=(p-r.xy)/lean, v=(p-r.zw)/lean, lo=min(u,v), hi=max(u,v); return (min(min(hi.x,hi.y),b)-max(max(lo.x,lo.y),a))*min(abs(lean.x),abs(lean.y)); }

float leafShade(vec2 p, float size, vec2 heart, vec2 r){ vec2 q=p/size, c=floor(q); float in_=-1.;
  for(int j=-1;j<=1;j++) for(int i=-1;i<=1;i++){ vec2 o=c+vec2(float(i),float(j)); float a=hwHash(o+3.7), b=hwHash(o+19.1); vec2 e=((o+.5)*size-heart)/r; if(b>1.45*(1.-dot(e,e))) continue;
    vec2 d=q-o-.5-.7*(vec2(hwHash(o+41.),hwHash(o+67.))-.5); float w=a*6.283, s=sin(w), k=cos(w); d=vec2(d.x*k+d.y*s,d.y*k-d.x*s)/mix(.75,1.15,b); float half_=.34*(1.-d.x*d.x/.52)*(1.+.35*d.x); in_=max(in_,min(half_-abs(d.y),.72-abs(d.x))); }
  return in_*size; }

float lampShade(vec2 p, vec2 lean, float soft){
  vec2 top=vec2(${ht(Jr.x)},${ht(Jr.y+.457)}), tip=top+lean*${ht(Jr.z-wm)}, q=p-vec2(${ht(Jr.x)},${ht(Jr.y)})-lean*${ht(Jr.z-wm)}; if(max(abs(q.x-.10*sign(top.x-tip.x)),abs(q.y-.37))>.47) return 0.;
  float x=abs(q.x), y=q.y, w=y<.0?mix(.028,.087,smoothstep(-.052,-.004,y)):y<.237?.074+.123*y:y<.317?mix(.134,.043,pow((y-.237)/.080,.62)):y<.340?.030:mix(.054,.007,clamp((y-.340)/.034,0.,1.));
  float in_=min(w-x,min(y+.052,.376-y)), bars=min(min(w-.012-x,abs(x-.5*w)-.0045),min(min(y-.006,.226-y),abs(y-.165)-.0045));
  float s=smoothstep(-soft,soft,in_)*(1.-.2*smoothstep(-soft,soft,bars)*step(.0,y)*step(y,.237));
  vec2 d=tip-top; float rod=min(length(p-top-d*clamp(dot(p-top,d)/dot(d,d),0.,1.))-.0085,max(abs(p.x-tip.x)-.0050,max(p.y-tip.y,tip.y-.090-p.y))); return max(s,smoothstep(soft,-soft,rod)); }

float castShade(vec2 p, float z, float px, float low){
  vec2 lean=mix(vec2(${bm.day.map(ht)}),vec2(${bm.low.map(ht)}),low); float down=-lean.y;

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
  float in_=wall<1.5?p.y-(4.36-.34*down)+.020*abs(sin((p.x-lean.x*.34)*14.6)):p.y-(8.12-.812*abs(p.x-lean.x*.38-3.52)-.38*down)+.010*abs(sin(p.x*11.));${qn?`
  if(wall<1.5&&p.y>4.2){ float dx_=p.x-lean.x*.14; if(dmMask(vec2(dx_,${ht(-qs.face)}))>.5) in_=p.y-(dmLine(dx_)-.11-.14*down); }      // (the loft's dormer: its own barge boards' line over its face)`:""}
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
`;function ea(e,t=.744,o="1.",n="vCastAt",r=!1){let a=e.onBeforeCompile,i=e.customProgramCacheKey.bind(e);return e.onBeforeCompile=(s,h)=>{a.call(e,s,h),Object.assign(s.uniforms,{uCastSun:Fa.sun,uCastLive:Fa.live,uCastLow:Un,uCastNone:Rt,...s.uniforms.uHwOpen?{}:{uHwOpen:$t.rect,uHwOpenSpan:$t.span,uHwOpenKind:$t.kind}}),s.vertexShader=`varying vec3 vCastAt;
`+s.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vCastAt=position;`),s.fragmentShader=`varying vec3 vCastAt; uniform vec3 uCastSun; uniform float uCastLive, uCastLow, uCastNone; uniform vec4 uHwOpen[16]; uniform vec2 uHwOpenSpan[4]; uniform float uHwOpenKind[16];
`+(/float hwNoise/.test(s.fragmentShader)?"":wn)+a0+s.fragmentShader.replace("#include <opaque_fragment>",`
      { vec3 way_=normalize(cross(dFdx(vCastAt),dFdy(vCastAt))); if(vCastAt.z>${ht(t)}-.30&&abs(way_.z)>.35){ float px_=max(length(dFdx(vCastAt)),length(dFdy(vCastAt))), sun_=smoothstep(.10,.62,dot(${$x},normalize(mix(vec3(.840,.242,.485),uCastSun,uCastLive))))*(1.-uCastNone)*${o};
        if(sun_>.02) outgoingLight*=castTone(castShade(${n}.xy,${n}.z-${ht(t)},px_,uCastLow)*sun_,${n}.y); }${r?`

        float wl_=abs(way_.x)>.7?(vCastAt.x<1.47?2.:3.):(vCastAt.z<-3.52&&abs(way_.z)>.7?1.:0.);
        if(wl_>.5){ vec3 nn_=wl_<1.5?vec3(0.,0.,-1.):vec3(wl_>2.5?1.:-1.,0.,0.), aa_=wl_<1.5?vec3(1.,0.,0.):vec3(0.,0.,-1.); float ff_=wl_<1.5?7.782:(wl_>2.5?7.916:4.984);
          vec3 s_=normalize(mix(vec3(.840,.242,.485),uCastSun,uCastLive)), sl_=vec3(.6436*s_.x-.7654*s_.z,s_.y,.7654*s_.x+.6436*s_.z); float so_=dot(sl_,nn_), d_=ff_-dot(vCastAt,nn_);
          if(so_>.05&&d_>.02&&d_<.40){ vec2 q_=vec2(dot(vCastAt,aa_),vCastAt.y)+vec2(dot(sl_,aa_),sl_.y)*d_/so_, here_=vec2(dot(vCastAt,aa_),vCastAt.y); vec2 own_=uHwOpenSpan[int(wl_+.5)]; float in_=-1.;
            for(int i=int(own_.x+.5);i<int(own_.y+.5);i++){ vec4 r=uHwOpen[i]; vec2 off=abs(here_-.5*(r.xy+r.zw))-.5*(r.zw-r.xy); if(max(off.x,off.y)>.05) continue; in_=max(max(r.x-q_.x,q_.x-r.z),max(r.y-q_.y,q_.y-r.w)); }
            float px_=max(length(dFdx(vCastAt)),length(dFdy(vCastAt))), soft_=max(.0022,.62*px_)+.030*smoothstep(.02,.10,d_);
            outgoingLight*=castTone(smoothstep(-soft_,soft_,in_)*.58*smoothstep(.05,.25,so_)*(1.-uCastNone)*${o},vCastAt.y); } }`:""} }
      #include <opaque_fragment>`)},e.customProgramCacheKey=()=>i()+(r?"-cast-sides":"-cast"),e}var Nt=`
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
`;var Xn={tile:{value:null},on:{value:0},dusk:Rt,hour:Ur,day:Us},jx=`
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
`;async function Sm(e,t){let o=Ba(e,jx,t,"bark");await e.compileAsync(o.scene,o.camera),Xn.tile.value=o.paint(!0,t<1024?2:8).texture,Xn.on.value=1}var ta={behind:[.3,.42],wide:[.66,.36],from:[1.25,1.75],to:[2.2,2.7]},oa=e=>e.toFixed(2),Em=`
float trunkShade(vec3 p, vec3 sun) {
  float level = max(length(sun.xz), .05); vec2 s = sun.xz / level, b = p.xz - vec2(29.507, -3.097);
  float behind = -dot(b, s), meets = p.y + behind * sun.y / level, wide = mix(${oa(ta.wide[0])}, ${oa(ta.wide[1])}, smoothstep(${oa(ta.from[0])}, ${oa(ta.from[1])}, meets));
  return smoothstep(${ta.behind.map(oa)}, behind) * (1. - smoothstep(wide - .08, wide, abs(dot(b, vec2(-s.y, s.x))))) * (1. - smoothstep(${ta.to.map(oa)}, meets)) * smoothstep(.96, .985, dot(s, vec2(.866, .500)));
}
`,Mm=`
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
`,s0={side:[-.921,.391],dusk:{dark:[.125,.078,.076],middle:[.36,.212,.186],lit:[.8,.4,.37],grass:[.085,.12,.06],edge:[.392,.162,.195],quiet:[.275,.117,.162]},night:{dark:[.072,.052,.06],middle:[.16,.118,.118],lit:[.66,.5,.57],grass:[.04,.075,.04],edge:[.205,.314,.418],quiet:[.125,.2,.28]}},_m={far:[.4,.34,.42],near:[.66,.5,.57]},tn=e=>e.toFixed(3),bn=e=>`vec3(${e.map(t=>t.toFixed(3))})`,na=e=>`mix(${bn(s0.dusk[e])}, ${bn(s0.night[e])}, night)`,ra={toward:2.92,half:.8,near:3.22},km=`
uniform float uBarkHour; vec3 barkEdge = vec3(0.); float barkShine = 0.;
vec4 moonHash(vec2 p) { return fract(sin(vec4(dot(p, vec2(127.1, 311.7)), dot(p, vec2(269.5, 183.3)), dot(p, vec2(419.2, 371.9)), dot(p, vec2(77.3, 157.1)))) * 43758.5453); }
float moonSway(vec2 p, vec2 n, float seed) { vec2 i = floor(p), f = fract(p); f = f * f * f * (f * (f * 6. - 15.) + 10.); return mix(mix(moonHash(mod(i, n) + seed).x, moonHash(mod(i + vec2(1., 0.), n) + seed).x, f.x), mix(moonHash(mod(i + vec2(0., 1.), n) + seed).x, moonHash(mod(i + 1., n) + seed).x, f.x), f.y) - .5; }
vec2 moonStrokes(float r, float one) {
  vec2 w = barkAt + vec2(.115, 0.) * moonSway(barkAt * vec2(2., 3.), vec2(2., 3.), 301.) + vec2(.052, .012) * moonSway(barkAt * vec2(5., 8.), vec2(5., 8.), 307.), n = vec2(7., 3.), q = w * n, c = floor(vec2(q.x - .5, q.y)), got = vec2(0.);
  for (int j = -1; j <= 1; j++) for (int i = 0; i <= 1; i++) {
    vec2 o = c + vec2(float(i), float(j)); vec4 h = moonHash(mod(o, n) + 341.); vec2 at_ = o + .5 + (h.xy - .5) * vec2(.72, .95), to = q - at_;
    float there = mod(3.14159 * (at_.x / 7. - .0245 * at_.y), 6.28318); if (abs(there - ${tn(ra.toward)}) > ${tn(ra.half)} || abs(to.y) > .643 || abs(to.x) > .30) continue;
    vec4 k = moonHash(mod(o, vec2(14., 97.)) + 577.); if (k.z > .92) continue;
    float a = to.y * .7 / mix(.20, .45, k.x), across = abs(to.x * .4488 * r + .012 * sin(to.y * 4. + 6. * k.y)), wide = mix(.006, .015, k.w) * max(0., 1. - a * a), on_ = clamp((wide - across) / one + .5, 0., 1.) * min(1., 2. * wide / one);
    if (on_ > got.x) got = vec2(on_, smoothstep(${tn(ra.near)}, ${tn(ra.near+.06)}, there)); }
  return got;
}
vec4 barkEve(vec3 p, vec3 px, vec3 py, vec3 n, vec3 look, vec3 key, vec3 q, vec4 stroke, float own) {
  float night = smoothstep(.31, .42, uBarkHour) * (1. - smoothstep(.66, .74, uBarkHour)), one = length(abs(px) + abs(py)), w = clamp(9. * one, .012, .20);
  vec2 R, k = normalize(key.xz), side = vec2(${s0.side.map(tn)}); float r, out_; vec4 s = barkTile(p, px, py, n, own, R, r, out_); s = mix(vec4(.5, .5, 0., 0.), s, uBarkOn);
  vec2 round_ = own > .5 ? normalize(n.xz + 1e-4) : normalize(mix(R, n.xz, .42)); vec3 t = q + vec3(.10, 0., .06) * q.y;
  float long_ = mossNoise(t * vec3(8.5, .62, 8.5) + 5.), pull = mossNoise(t * vec3(11., .50, 11.) + 23.), torn = .20 * (s.r - .5) + .16 * (s.g - .5);
  float lie = dot(round_, side) + .60 * (long_ - .5) + .36 * (s.r - .5) + .18 * (s.g - .5), dark = 1. - smoothstep(.46 - w, .46 + w, lie);

  float sunk = (1. - own) * max(1. - smoothstep(1.28, 1.78, p.y + .22 * (long_ - .5)), .9 * smoothstep(.80, 1.45, r));
  float laid_ = night < 1. ? mossNoise(t * vec3(25., 1.0, 25.) + 53.) + .22 * (s.g - .5) + .34 * (s.r - .5) : 0., need = mix(.84, .53, smoothstep(.42, 1.06, lie)) + .06 - .10 * smoothstep(1.9, 2.8, p.y) + .30 * sunk, lit = (1. - night) * (1. - dark) * smoothstep(need - .5 * w, need + .5 * w, laid_) * (1. - smoothstep(.1, .4, s.b));
  vec3 c = mix(${na("middle")} * mix(.72, 1.22, smoothstep(.44 - w, .44 + w, s.r)), ${na("dark")}, dark);

  float up = smoothstep(.60 - w, .60 + w, pull + torn), down = 1. - smoothstep(.40 - w, .40 + w, pull + torn);
  c *= 1. + (.22 + .24 * dark) * up - .30 * down + (.16 + .50 * dark) * (s.r - .5) + .26 * (s.g - .5); c = mix(c, ${na("lit")} * (1. + .22 * (s.g - .5)), lit);
  if (night > 0. && own < .5 && out_ < 1. && dot(R, vec2(${tn(Math.cos(ra.toward))}, ${tn(Math.sin(ra.toward))})) > .42) { vec2 m = moonStrokes(r, one); c = mix(c, mix(${bn(_m.far)}, ${bn(_m.near)}, m.y) * (1. + .16 * (s.g - .5)), m.x * night * (1. - out_) * (1. - .75 * smoothstep(.3, .7, s.b)) * uBarkOn); }

  float some = smoothstep(.44, .56, mossNoise(q * vec3(3.3, .75, 3.3) + 41.)), ends = 1. - smoothstep(.36, .44, pull);
  c *= 1. - .70 * s.b * max(ends, mix(.42, some, dark));

  float ro = max(smoothstep(.46, .95, r) * (1. - smoothstep(1.5, 2.5, p.y)), own), turn_ = .21 * (1. - night), over = abs(mix(dot(vec3(R.x, 0., R.y), look), dot(n, look), ro)), skin_ = abs(dot(n, look)); vec2 across = normalize(vec2(-look.z, look.x) + 1e-4), at_ = vec2(k.x - turn_ * k.y, k.y + turn_ * k.x); float hand = dot(across, at_), way = smoothstep(.04, .20, abs(hand)) * mix(smoothstep(.50, .74, dot(R, across) * sign(hand)), smoothstep(-.1, .2, dot(n.xz, at_)), ro);
  float in_ = max(max(mix(.30, .11, ro) * (1. - sqrt(max(0., 1. - over * over))), mix(.20, .40, ro) * over * one / max(fwidth(over), 1e-5)), .11 * (1. - sqrt(max(0., 1. - skin_ * skin_))) + .5 * step(.55, skin_)), dab = mossNoise(vec3(q.x * 1.5, q.y * 2.6, q.z * 1.5) + 77.) + .10 * (s.g - .5) + .08 * (s.r - .5);
  float wide = mix(.042, .030, ro) * smoothstep(.28, .74, dab) * (.7 + .6 * s.g) * way, e = smoothstep(.002, .008, wide) * (1. - smoothstep(wide - .7 * one - .002, wide + .7 * one + .002, in_)) * (1. - .45 * smoothstep(.15, .45, s.b));
  c = mix(c, ${na("grass")} * (.75 + .5 * s.g), sunk * mix(.50, .72, night)); e *= .66 * (1. - night);
  barkEdge = mix(${na("quiet")}, ${na("edge")}, smoothstep(1.70, 2.05, p.y));
  return vec4(c, e);
}
`,Kn={from:[.055,.114],to:[.88,.93],side:[-.866,.5],dark:[.17,.098,.14],middle:[.265,.125,.078],gold:[.415,.285,.165],green:[.15,.165,.03]},zm=`
float barkLowSun() { return smoothstep(${Kn.from.map(tn)}, uBarkHour) * (1. - smoothstep(${Kn.to.map(tn)}, uBarkHour)); }
vec3 barkLow(vec3 p, vec3 px, vec3 py, vec3 n, vec3 q, float seen, float own) {
  vec2 R; float r, out_, a_, one = length(abs(px) + abs(py)), w = clamp(9. * one, .012, .20); vec4 s = mix(vec4(.5, .5, 0., 0.), barkTile(p, px, py, n, own, R, r, out_), uBarkOn);
  vec2 round_ = own > .5 ? normalize(n.xz + 1e-4) : normalize(mix(R, n.xz, .42)); vec3 t = q + vec3(.10, 0., .06) * q.y;
  float long_ = mossNoise(t * vec3(8.5, .62, 8.5) + 5.), pull = mossNoise(t * vec3(11., .50, 11.) + 23.), torn = .20 * (s.r - .5) + .16 * (s.g - .5);
  float lie = dot(round_, vec2(${Kn.side.map(tn)})) + .80 * (long_ - .5) + .36 * (s.r - .5) + .18 * (s.g - .5), shut = 1. - smoothstep(-.05, .05, seen - .5 + .34 * (long_ - .5) + .30 * (s.r - .5) + .12 * (s.g - .5)), dark = max(shut, 1. - smoothstep(.42 - w, .42 + w, lie)), lit = smoothstep(.80 - w, .80 + w, lie);
  vec3 c = mix(mix(${bn(Kn.middle)}, ${bn(Kn.gold)}, lit), ${bn(Kn.dark)}, dark);
  float up = smoothstep(.60 - w, .60 + w, pull + torn), down = 1. - smoothstep(.40 - w, .40 + w, pull + torn);
  c *= 1. + (.26 + .22 * dark) * up - (.28 + .10 * dark) * down + (.44 + .36 * dark) * (s.r - .5) + (.24 + .12 * dark) * (s.g - .5);
  float ridge = abs(mossNoise(t * vec3(13., .55, 13.) + 61.) + .10 * (s.g - .5) - .5), wide = .034 * smoothstep(.28, .62, 1. - long_ + .5 * (s.r - .5)), v = clamp(5. * one, .006, .10);
  c *= 1. - .52 * (1. - smoothstep(wide - v, wide + v, ridge)) * smoothstep(.0, .02, wide);
  float some = smoothstep(.50, .60, mossNoise(q * vec3(4., 1.1, 4.) + 41.)), knot = s.b * max(some, .75 * dark), lip = 0.; vec2 b_;
  if (some * s.a > .04 && s.b < .9 && dark < .9) lip = uBarkOn * some * max(0., barkTile(p + vec3(0., .020, 0.), px, py, n, own, b_, a_, a_).b - s.b);
  c *= 1. - .68 * knot; c = mix(c, c * 1.5 + ${bn(Kn.gold.map(e=>e*.12))}, lip * (1. - .5 * dark));
  return mix(c, ${bn(Kn.green)} * (.45 + .75 * lit + .3 * (s.r - .5)), .55 * (1. - own) * (1. - smoothstep(1.30, 1.64, p.y + .16 * (s.r - .5))));
}
`;var Ia={tile:{value:null},on:{value:0}},Kx=`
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
`,Xx=`
vec4 at(ivec2 p) { ivec2 n = textureSize(uFrom, 0); return texelFetch(uFrom, (p + n) % n, 0); }
float up(ivec2 p) { vec4 a = at(p); return (a.r + a.g / 255.) * 5.; }
vec4 paint(vec2 uv) {
  ivec2 p = ivec2(gl_FragCoord.xy), i = ivec2(2, 0); float m = 4. * 3. / float(textureSize(uFrom, 0).x); vec4 a = at(p);
  return vec4(clamp(.5 + .5 * .008 * vec2(up(p + i) - up(p - i), up(p + i.yx) - up(p - i.yx)) / m, 0., 1.), a.b, a.a);
}
`;async function Lm(e,t){let o=Ba(e,Kx,t,"coat-height");await e.compileAsync(o.scene,o.camera);let n=o.paint(!1),r=Ba(e,Xx,t,"trowel",n.texture);await e.compileAsync(r.scene,r.camera),Ia.tile.value=r.paint().texture,n.dispose(),Ia.on.value=1}function Tm(e,t,o=0){let n=new Int32Array(t*t),r=n.length,a=0,i=0,s=0;for(;s<r;){for(;i<24;)a|=(e[o++]|0)<<24-i,i+=8;let h=a>>>28,d=s+16<r?s+16:r;for(a<<=4,i-=4;s<d;s++){let v=0,c;for(;i<24;)a|=(e[o++]|0)<<24-i,i+=8;for(;(c=Math.clz32(~a))>=i;)for(v+=i,a=i=0;i<24;)a|=(e[o++]|0)<<24-i,i+=8;for(v+=c,a=a<<c<<1,i-=c+1;i<24;)a|=(e[o++]|0)<<24-i,i+=8;let p=h?v<<h|a>>>32-h:v;a<<=h,i-=h;let f=s%t;n[s]=(p&1?-(p+1>>1):p>>1)+(s<t?f?n[s-1]:0:f?n[s-1]+n[s-t]-n[s-t-1]:n[s-t])}}return n}function Am(e){let t=new DataView(e).getUint32(0,!0),o=JSON.parse(new TextDecoder().decode(new Uint8Array(e,4,t)).trimEnd()),n=new Uint8Array(e,4+t),r=Tm(n,o.island.N),a=Tm(n,o.ground.N,o.island.bytes),i=({N:s,x0:h,z0:d,cw:v,ch:c},p)=>{let f=new Float32Array(r.length);for(let l=0;l<f.length;l++)f[l]=(r[l]+(p?p[l]:0))/o.scale;return{N:s,x0:h,z0:d,cw:v,ch:c,h:f}};return{island:i(o.island),ground:i(o.ground,a),profile:o.profile}}function Rm(e){let t=e?.polygon;if(!Array.isArray(t)||t.length<3||t.length>32||!t.every(o=>Array.isArray(o)&&o.length===2&&o.every(Number.isFinite))||!Array.isArray(e.center)||e.center.length!==2||!e.center.every(Number.isFinite))throw new Error("Invalid boat waterline");if(!Yx(e.center,t)||t.some(o=>Math.hypot(o[0]-e.center[0],o[1]-e.center[1])>2))throw new Error("Boat waterline exceeds shader bounds or has invalid winding");return e}function Yx(e,t){return t.every((o,n)=>{let r=t[(n+1)%t.length];return(r[0]-o[0])*(e[1]-o[1])-(r[1]-o[1])*(e[0]-o[0])>=-1e-7})}var Dm=`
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
`;var Nm=e=>e.extensions.has("WEBGL_compressed_texture_etc")&&!e.extensions.has("EXT_texture_compression_bptc");function Bm(e){let t=new Uint8Array(e),o=new DataView(e),n=A=>o.getUint32(A,!0),r=n(48),a=n(64);if(n(12)||n(44)!==1||t[r+12]!==163||o.getUint16(r+10,!0)!==40||n(32)>1||n(36)!==1)throw new Error("not an opaque ETC1S picture");let i=n(20),s=n(24),h=n(40),d=0,v=0,c=0,p=0,f=(A,D)=>{d=A,v=A+D,c=p=0},l=A=>{for(;p<A;)c|=(d<v?t[d++]:0)<<p,p+=8;let D=c&(1<<A)-1;return c>>>=A,p-=A,D},b=A=>{for(;p<16;)c|=(d<v?t[d++]:0)<<p,p+=8;let D=A.of[c&A.mask],B=D>>>16;return c>>>=B,p-=B,D&65535},w=A=>{let D=0,B=0,O;do O=l(A+1),D|=(O&(1<<A)-1)<<B,B+=A;while(O>>A);return D},E=A=>{let D=Math.max(1,...A),B=new Uint32Array(1<<D),O=new Uint32Array(18),P=new Uint32Array(18);for(let W of A)W&&O[W]++;for(let W=1;W<17;W++)P[W+1]=P[W]+O[W]<<1;return A.forEach((W,C)=>{if(!W)return;let U=P[W]++,$=0;for(let V=0;V<W;V++)$=$<<1|U&1,U>>=1;for(;$<B.length;$+=1<<W)B[$]=W<<16|C}),{of:B,mask:B.length-1}},x=()=>{let A=l(14);if(!A)return null;let D=new Array(21).fill(0),B=[17,18,19,20,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15,16],O=l(5);for(let C=0;C<O;C++)D[B[C]]=l(3);let P=E(D),W=new Array(A).fill(0);for(let C=0;C<A;){let U=b(P);if(U<17)W[C++]=U;else if(U===17)C+=l(3)+3;else if(U===18)C+=l(7)+11;else{let $=U===19?l(2)+3:l(7)+7,V=W[C-1];for(;$-- >0;)W[C++]=V}}return E(W)},S=o.getUint16(a,!0),y=o.getUint16(a+2,!0),m=[n(a+4),n(a+8),n(a+12)],g=a+20+20*h,M=new Uint32Array(S),_=new Uint32Array(y);f(g,m[0]);{let A=[x(),x(),x()],D=x(),B=l(1),O=[16,16,16],P=0;for(let W=0;W<S;W++){P=P+b(D)&7;for(let C=0;C<(B?1:3);C++)O[C]=O[C]+b(A[O[C]<=9?0:O[C]<=21?1:2])&31;B&&(O[1]=O[2]=O[0]),M[W]=(O[0]<<3|O[1]<<11|O[2]<<19|(P<<5|P<<2|3)<<24)>>>0}}f(g+m[0],m[1]);{if(l(2))throw new Error("a shared palette");let A=l(1),D=A?null:x(),B=[0,0,0,0],O=[3,2,0,1];for(let P=0;P<y;P++){let W=0;for(let C=0;C<4;C++){let U=B[C]=A||!P?l(8):b(D)^B[C];for(let $=0;$<4;$++){let V=O[U>>2*$&3],H=4*$+C,N=H&7,I=H>>3;W|=(V&1)<<8*(3-I)+N|V>>1<<8*(1-I)+N}}_[P]=W>>>0}}f(g+m[0]+m[1],m[2]);let k=x(),z=x(),u=x(),L=x(),T=l(13),R=[];for(let A=0;A<h;A++){let D=Math.max(1,i>>A),B=Math.max(1,s>>A),O=D+3>>2,P=B+3>>2,W=new Uint32Array(2*O*P),C=new Uint32Array(T),U=a+20+20*A,$=T>>1,V=0,H=0,N=0,I=0,Z=0,re=new Uint16Array(O),ee=new Uint8Array(O+1);f(n(80+24*A)+n(U+4),n(U+8));for(let ne=0,Y=0;ne<P;ne++){let J=0;for(let le=0;le<O;le++){le&1||(ne&1?H=ee[le]:(I?(I--,H=N):(H=b(k),H===256?(I=w(4)+2,H=N):N=H),ee[le]=H>>4));let Q=H&3,oe=re[le];H>>=2,Q===1?Z=oe:Q===2?Z=J:Q===3&&(Z+=b(z),Z>=S&&(Z-=S)),J=oe,re[le]=Z;let te;if(V)V--,te=y;else if(te=b(u),te===y+T){let X=b(L);V=(X===63?w(7):X)+2,te=y}if(te>=y){let X=te-y;te=C[X],X&&(C[X]=C[X>>1],C[X>>1]=te)}else C[$++]=te,$===T&&($=T>>1);W[Y++]=M[Z],W[Y++]=_[te]}}R.push({data:new Uint8Array(W.buffer),width:D,height:B})}return{width:i,height:s,levels:R,srgb:t[r+13]===1&&t[r+14]===2}}var di=class{#e=null;#t="";#o=[];#n=typeof Worker>"u";#r(t){return this.#n?new Promise(o=>o(Bm(t))):(this.#e||(this.#t=URL.createObjectURL(new Blob([`const etcOf=${Bm.toString()};onmessage=({data})=>{try{const p=etcOf(data);postMessage(p,p.levels.map((l)=>l.data.buffer))}catch(e){postMessage({wrong:e.message})}}`],{type:"text/javascript"})),this.#e=new Worker(this.#t),this.#e.onmessage=({data:o})=>{let[n,r]=this.#o.shift();o.wrong?r(new Error(o.wrong)):n(o)},this.#e.onerror=o=>{for(let[,n]of this.#o.splice(0))n(new Error(o.message||"the pictures' worker stopped"))}),new Promise((o,n)=>{this.#o.push([o,n]),this.#e.postMessage(t,[t])}))}async _createTexture(t){let{width:o,height:n,levels:r,srgb:a}=await this.#r(t),i=new jf(r,o,n,Nf,Zo);return i.minFilter=r.length>1?Or:oo,i.magFilter=oo,i.generateMipmaps=!1,i.needsUpdate=!0,i.colorSpace=a?Lo:Hf,i}load(t,o,n,r){fetch(t).then(a=>{if(!a.ok)throw new Error(t+" "+a.status);return a.arrayBuffer()}).then(a=>this._createTexture(a)).then(a=>o?.(a)).catch(a=>r?.(a))}dispose(){this.#e?.terminate(),this.#t&&URL.revokeObjectURL(this.#t),this.#e=null,this.#t="";for(let[,t]of this.#o.splice(0))t(new Error("let go"))}};var Zx="6a7fc1c8",qa=null;function Hm(e="./life/",t=Zx){return qa||(typeof document>"u"?qa=Promise.resolve(null):(qa=(async()=>{let{MeshoptDecoder:o}=await Re(()=>import("./meshopt_decoder.module-4EC74L3S.js"),"the small life's reader"),n=typeof WebAssembly=="object"&&o.supported?o:(await Re(()=>import("./meshopt_decoder_reference.module-4HGMMLP2.js"),"the small life's reader")).MeshoptDecoder,r=await Re(()=>fetch(e+"small.bin?v="+t).then(a=>{if(!a.ok)throw new Error("small.bin "+a.status);return a.arrayBuffer()}),"the small life");return await n.ready,Ir(n,r)})().catch(o=>(console.warn("the small life stays as it was drawn:",o),null)),qa))}var{sin:bo,cos:Sn,PI:_n,min:po,max:ho,hypot:i0,abs:l0,sqrt:Qx}=Math,pi=2*_n,hi=(e,t,o)=>e+(t-e)*o,Jx=.4,e3=.02,t3=1.15,o3=new Le;var En=7,Wm=[.9,1.02,1.08,1.04,.92,.66],c0=.088,Pm={full:[0,3,1,4,0,2,5,En,En],light:[0,3,1,4,2,En,En]},n3=[[0,.045],[.25,.25],[.5,.435],[.75,.58],[.91,.64],[.985,.61],[.99,.52],[.955,.4],[.915,.27],[.87,.135],[.815,.02],[.755,-.045],[.5,-.05],[.25,-.035],[0,-.03]],r3=[[0,.02],[.25,.065],[.5,.065],[.67,.02],[.755,-.09],[.768,-.23],[.725,-.375],[.635,-.5],[.505,-.59],[.355,-.62],[.215,-.575],[.105,-.45],[.045,-.29],[0,-.11]],a3=(e,t)=>{let o=e.length-1,n=po(o-1e-6,ho(0,t*o)),r=Math.floor(n),a=n-r,i=s=>e[ho(0,po(o,s))];return[0,1].map(s=>{let h=i(r-1)[s],d=i(r)[s],v=i(r+1)[s],c=i(r+2)[s];return .5*(2*d+(v-h)*a+(2*h-5*d+4*v-c)*a*a+(3*d-h-3*v+c)*a*a*a)})};function Om(e,t,o){let n=a3(t?r3:n3,o),r=(s,h)=>ho(0,1-l0(o-s)/h),a=ho(0,po(1,(n[0]-.35)/.3)),i=1;return e===1&&(i+=t?.13*r(.5,.09):.1*r(.34,.07)-.05*r(.46,.12)),e>=2&&e<=4&&(i+=a*(t?-.024*Sn(o*pi*12)+(e===2?0:.1*r(.5,.06)):-.018*Sn(o*pi*12)+.055*r(.41,.05)-.045*r(.56,.1))),e===5&&(i-=t?.05:.03*r(.4,.2)),[n[0]*i,n[1]*i]}var Ga={fly:[.0022,.003],dragon:[.0034,.0078]},f0=4;function Cm(e,t=null){let o={pos:[],nor:[],part:[],ink:[],index:[]},n={pos:[],nor:[],part:[],ink:[],index:[],ghost:[]},r=(d,v,c,p,f)=>(d.pos.push(...v),d.nor.push(...c),d.part.push(...p),d.ink.push(...f),d.pos.length/3-1),a=(d,v,c,p,f,l=1)=>{let{pos:b,made:w,index:E}=v,x=b.length/3,S=new Float32Array(x*3),y=d.pos.length/3,m=g=>[b[g*3],b[g*3+1],b[g*3+2]];for(let g=0;g<E.length;g+=3){let[M,_,k]=[0,1,2].map(D=>E[g+D]),z=m(M),u=m(_),L=m(k),T=[0,1,2].map(D=>u[D]-z[D]),R=[0,1,2].map(D=>L[D]-z[D]),A=[T[1]*R[2]-T[2]*R[1],T[2]*R[0]-T[0]*R[2],T[0]*R[1]-T[1]*R[0]];for(let D of[M,_,k])for(let B=0;B<3;B++)S[D*3+B]+=A[B]}for(let g=0;g<x;g++){let[M,_,k]=[0,1,2].map(A=>S[g*3+A]*l),z=i0(M,_,k)||1,[u,L]=f(w[g*3],w[g*3+1],w[g*3+2]),[T,R]=c(m(g),[M/z,_/z,k/z]);r(d,T,R,p(u,w[g*3],w[g*3+1]),L)}for(let g of E)d.index.push(y+g)},i=({pos:d,index:v})=>{let c=0;for(let p=0;p<v.length;p+=3){let[f,l,b]=[0,1,2].map(w=>v[p+w]*3);c+=(d[l+2]-d[f+2])*(d[b]-d[f])-(d[l]-d[f])*(d[b+2]-d[f+2])}return c<0?-1:1};e.forEach((d,v)=>{let c=(l,b,w=0)=>l.forEach(([E,x,S,y,m],g)=>{let M=l[ho(0,g-1)],_=l[po(l.length-1,g+1)],k=-(_[1]-M[1])/(l0(_[0]-M[0])+1e-6);for(let z=0;z<b;z++){let u=z/b*pi,L=i0(1,k),T=r(o,[x*Sn(u),y+S*bo(u),E],[Sn(u)/L,bo(u)/L,k/L],[v,0,w,d],w?[m,bo(u),Sn(u)]:m);if(g){let R=T-b,A=T-z+(z+1)%b;o.index.push(R,A-b,T,A-b,A,T)}}}),p=([l,b,w],[E,x,S],y,m,g,M=0)=>{let _=o.pos.length/3;for(let k=0;k<=m;k++)for(let z=0;z<y;z++){let u=_n*k/m,L=z/y*pi,T=[bo(u)*Sn(L),Sn(u),bo(u)*bo(L)];if(r(o,[l+E*T[0],b+x*T[1],w+S*T[2]],[T[0]/E,T[1]/x,T[2]/S].map((R,A,D)=>R/i0(...D)),[v,0,M,d],g),k){let R=_+k*y+z,A=_+k*y+(z+1)%y;k>1&&o.index.push(R-y,A-y,R),k<m&&o.index.push(A-y,A,R)}}},f=(l,b,w)=>l.forEach((E,x)=>{let S=b*(1-.45*x/(l.length-1)),y=r(o,[E[0]-S,E[1],E[2]],[0,1,0],[v,0,0,d],w);r(o,[E[0]+S,E[1]+S,E[2]],[0,1,0],[v,0,0,d],w),x&&o.index.push(y-2,y-1,y,y-1,y+1,y)});if(d<6){let l=c0*Wm[d],b=[[.42,.4,.34],[.34,.32,.12],[.075,.05,.038],[.19,.07,.03],[.26,.13,.045],[.21,.24,.4]][d],w=b.map((m,g)=>m*.3+[.01,.008,.008][g]),E=b.map((m,g)=>m*.62+[.02,.014,.008][g]),x=Wm[d],S=m=>m.map(g=>g*x),y=[[-.0282,4e-4,4e-4,4e-4,w],[-.0274,.0022,.0021,5e-4,w],[-.025,.0029,.0028,6e-4,b],[-.0226,.0024,.0024,6e-4,w],[-.0206,.0036,.0037,8e-4,b],[-.0165,.0055,.0058,.001,b],[-.011,.0062,.0065,.001,b],[-.0055,.0055,.0056,6e-4,b],[-.0016,.0037,.0037,2e-4,w]];for(let m=0;m<6;m++){let g=.0012+m*.0052,M=[.0039,.0043,.0043,.0039,.0031,.0018][m],_=-42e-5*m*(1+.12*m);y.push([g,M*.9,M*.88,_,w],[g+.0024,M,M,_-1e-4,E])}if(y.push([.0318,3e-4,3e-4,-.0046,w]),t){let m=[.1,.075,.055],g=[.03,.022,.018];a(o,t[d>=2&&d<=4?"fly4":"fly6"],(M,_)=>[S(M),_],M=>[v,0,M,d],(M,_,k)=>k<.5?[0,b]:k<2.5?[0,w.map((z,u)=>hi(z,E[u],po(1,ho(0,k-1))))]:k<3.5?[1,g]:[0,k>5.5?m.map(z=>z*.7):m])}else c(y.map(([m,g,M,_,k])=>[m*x,g*x,M*x,_*x,k]),7);for(let m of[-1,1]){if(t)break;p(S([m*.0023,.0011,-.0262]),S([.0013,.0017,.0017]),6,4,[.03,.022,.018],1),f([[m*.001,.0024,-.0268],[m*.0052,.0062,-.035],[m*.0092,.0088,-.0425],[m*.0118,.0096,-.048]].map(S),62e-5*x,[.1,.075,.055]),p(S([m*.0122,.0097,-.0492]),S([.001,.001,.0024]),5,3,[.16,.1,.05]);for(let g of[-.017,-.011,-.006])f([[m*.003,-.003,g],[m*.0088,-.0052,g-.002],[m*.0108,-.0138,g]].map(S),6e-4*x,[.1,.075,.055])}for(let m=0;m<28;m++){let g=-.5+m*.618%1*(_n+1),M=-.0215+.0185*(m*.382%1),_=.0052+.001*bo((M+.0215)/.0185*_n),k=[Sn(g),bo(g),0],z=[k[0]*_*.92,.001+k[1]*_*.95,M],u=.0013+4e-4*(m%3),L=b.map(R=>R*(.75+.16*(m%5))),T=[[-k[1]*u,k[0]*u,0],[k[1]*u,-k[0]*u,0],[k[0]*.0016,k[1]*.0016,.0046]].map(R=>r(o,S(z.map((A,D)=>A+R[D])),k,[v,0,0,d],L));o.index.push(...T)}{let m=[[-1,-1],[1,-1],[-1,1],[1,1]].map(([g,M])=>(n.ghost.push(0),r(n,[g*.088*x-.006,-.005,M*.072*x+.012],[0,1,0],[v,0,0,d],[g,M,0])));n.index.push(m[0],m[2],m[1],m[1],m[2],m[3])}for(let m of[-1,1])for(let g of[1,0]){if(t){let O=t[`wing${d}${g}`],[P,W]=Ga.fly,C=(g?-.0052:-.0105)*x;a(o,O,([U,$,V],[H,N,I])=>[[m*(P+U*l),W+$*l,C+V*l],[m*H,N,I]],(U,$,V)=>[v,m*(1+g),V,d],(U,$)=>[0,[...Om(d,g,U).map(V=>V*$),U]],i(O));continue}let M=12,_=3,k=(g?-.0052:-.0105)*x,[z,u]=Ga.fly,L=[v,m*(1+g)],T=(O,P,W)=>{let C=P/W,[U,$]=Om(d,g,C).map(H=>H*O),V=.06*bo(po(1,U)*_n)*(1-.4*g)+(g?-.008:.01);return r(o,[m*(z+U*l),u+V*l,k-$*l],[-m*.18*Sn(po(1,U)*_n),1,0],[...L,O,d],[U,$,C])},R=r(o,[m*z,u,k],[0,1,0],[...L,0,d],[0,0,0]),A=Array.from({length:M+1},(O,P)=>T(.4,P,M)),D=Array.from({length:M+1},(O,P)=>T(.74,P,M)),B=Array.from({length:M*_+1},(O,P)=>T(1,P,M*_));for(let O=0;O<M;O++){o.index.push(R,A[O],A[O+1],A[O],D[O],A[O+1],A[O+1],D[O],D[O+1]);for(let P=0;P<_;P++)o.index.push(P<2?D[O]:D[O+1],B[O*_+P],B[O*_+P+1]);o.index.push(D[O],B[O*_+2],D[O+1])}}}else{let l=[.03,.04,.026],b=[.3,.42,.08];if(t)a(o,t.dragon,(w,E)=>[w,E],(w,E,x)=>[v,0,w,d],(w,E,x)=>x<.5?[0,b]:x<1.5?[1,[.045,.2,.165]]:x<2.5?[2,[w,E,0]]:x<3.5?[3,[w,E,0]]:[0,l]);else{for(let g of[-1,1])p([g*.0034,.0012,-.0292],[.004,.0044,.0043],10,7,[.045,.2,.165],1);p([0,-.0016,-.0318],[.003,.003,.0026],7,5,b),p([0,.0036,-.0316],[.0013,.0011,.0012],5,3,b),c([[-.0252,.0016,.0016,0,0],[-.024,.0028,.003,0,.04],[-.0215,.005,.0058,-4e-4,.15],[-.017,.0064,.0078,2e-4,.35],[-.011,.0067,.0082,.001,.6],[-.0055,.0056,.0066,.0012,.82],[-.0018,.0036,.004,.001,.97],[-4e-4,.0028,.0028,8e-4,1]],12,3);let w=[.0034,.004,.0027,.0025,.0026,.0028,.0031,.0032,.0029,.0022],E=[.6,.9,1.2,1.2,1.2,1.15,1.05,.8,.7,.55],x=E.reduce((g,M)=>g+M,0),S=[],y=-8e-4,m=g=>{let M=g/.08;return 8e-4+.003*bo(M*_n*.8)-.0062*M*M};w.forEach((g,M)=>{let _=.08*E[M]/x,k=w[M+1]??.0016;for(let[z,u]of[[0,.84],[.12,1],[.9,1.02]]){let L=y+_*z,T=hi(g,k,ho(0,z-.1)/.9)*u;S.push([L,T,T*.92,m(L),M+po(.999,z)])}y+=_}),S.push([y,9e-4,9e-4,m(y),9.999]),c(S,8,2);for(let g of[-1,1]){f([[g*8e-4,m(y)+2e-4,y-6e-4],[g*.0022,m(y)+4e-4,y+.004],[g*.0019,m(y),y+.0078]],.001,l);for(let[M,_]of[-.0225,-.0195,-.0165].entries())f([[g*.003,-.0048,_],[g*.0062,-.0092,_-.003],[g*.0026,-.012,_-.007+.001*M]],45e-5,l)}}for(let w=0;w<f0;w++)for(let E of[-1,1])for(let x of[1,0])s(v,E,x,.066,d,w)}});function s(d,v,c,p,f,l){let[w,E]=Ga.dragon,x=c?-.0068:-.0142,S=m=>{let g=Qx(ho(0,1-ho(0,(m-.8)/.2)**2)),M=(.0022+.0016*bo(m*_n)-6e-4*ho(0,1-l0(m-.47)/.05))*g,_=(c?hi(.006,.0165,po(1,m/.16)**.7)*(1-.34*ho(0,m-.22)/.78):hi(.003,.0122,po(1,m/.34)**.8)*(1-.1*ho(0,m-.5)/.5))*g;return[M,-_]},y=-1;for(let m=0;m<=10;m++){let g=1-(1-m/10)**1.35,M=(c?.05:-.075)*p*g,[_,k]=S(g),z=[_,k*.45,k].map((u,L)=>{let T=r(n,[v*(w+g*p),E+.03*p*bo(g*_n)-(L===1?5e-4:0),x+M-u],[L===0?.1:0,1,L===0?-.25:.12],[d,v*(1+c),g,f],[g*p,u,L===0?0:(_-u)/(_-k)]);return n.ghost.push(l),T});y>=0&&n.index.push(y,y+1,z[0],y+1,z[1],z[0],y+1,y+2,z[1],y+2,z[2],z[1]),y=z[0]}}let h=d=>{let v=new Ve;for(let[c,p,f]of[["position",3,d.pos],["normal",3,d.nor],["part",4,d.part],["ink",3,d.ink],...d.ghost?[["ghost",1,d.ghost]]:[]])v.setAttribute(c,new vt(f,p));return v.setIndex(d.index),v.boundingSphere=new To(new j,1e4),v};return{solid:h(o),clear:h(n)}}var Fm=e=>e.map(t=>t.toFixed(4)).join(", "),s3=e=>`attribute vec4 part; attribute vec3 ink; uniform vec4 flyAt[${e}], flyHow[${e}]; uniform vec3 flyGive[${e}]; uniform float flyClock, flyAll; varying vec4 vPart; varying vec3 vInk, vFace, vAt, vOwn; varying vec2 vShow;
#ifdef GHOSTS
attribute float ghost;
#endif
vec3 about(vec3 v, vec3 lean, float yaw) { float s = sin(lean.x), c = cos(lean.x); v = vec3(c * v.x - s * v.y, s * v.x + c * v.y, v.z); s = sin(lean.y); c = cos(lean.y); v = vec3(v.x, c * v.y - s * v.z, s * v.y + c * v.z); s = sin(yaw); c = cos(yaw); return vec3(c * v.x + s * v.z, v.y, c * v.z - s * v.x); }
void main() {
  int k = int(part.x + .5); vec4 a = flyAt[k], h = flyHow[k]; h.w *= flyAll; vec3 give = flyGive[k]; vec3 p = position, n = normal; vPart = part; vInk = ink; vShow = vec2(1., 0.);
  if (part.y != 0.) {
    float side = sign(part.y), hind = abs(part.y) - 1., up, more = 0., swing = 0.; vec2 hinge = part.w > 5.5 ? vec2(${Fm(Ga.dragon)}) : vec2(${Fm(Ga.fly)});
    float x = abs(p.x) - hinge.x, y = p.y - hinge.y, r = x / ${(c0*1).toFixed(3)};
    #ifdef GHOSTS

      float q = ghost / ${(f0-1).toFixed(1)} * 3.14159; up = mix(.05 - .10 * hind, .13 + (.60 - .10 * hind) * cos(q) + .055 * sin(flyClock * 23. + ghost * 1.7 + hind * 2.2 + part.x), h.z); swing = .42 * (up - .13) * h.z; vShow = vec2(mix(step(ghost, .5), .30 + .34 * abs(cos(q)), h.z), h.z); more = .10 * sin(up * 2.) * h.z;
    #else

      up = h.z * (1. - .10 * hind) + give.x * .30 * hind; more = give.x * (.62 * r + .95 * clamp(p.z / ${c0.toFixed(3)} + .10, -.25, .7) * smoothstep(.05, .5, r)); swing = .10 * give.x;
    #endif
    float mean = up + .5 * more, t = sin(mean), u = cos(mean), tn = sin(up + more), un = cos(up + more), nx = n.x * side; p = vec3(side * (hinge.x + x * u - y * t), hinge.y + x * t + y * u, p.z + x * swing); n = vec3(side * (nx * un - n.y * tn), nx * tn + n.y * un, n.z);
  }
  #ifdef GHOSTS
  else if (part.w < 5.5) { vShow = vec2(give.z, 2.); h.w *= step(.01, give.z); }
  #endif
  else if (part.z > 1.5 && part.z < 2.5) { float z = max(0., p.z); p.y += give.y * z * z * 5.; n.z -= give.y * z * 10. * n.y; }
  vOwn = p; p = about(p * h.w, h.xyz, a.w) + a.xyz; vFace = about(n, h.xyz, a.w); vAt = p; vec4 e = viewMatrix * vec4(p, 1.); if (vShow.y > 1.5) e.xyz *= 1. - .005 / length(e.xyz); gl_Position = h.w < .01 ? vec4(2., 2., 2., 1.) : projectionMatrix * e;
}`,Im=`const vec3 SUN = vec3(.840, .242, .485);

vec3 daylight(vec3 n, float thin) { float d = dot(n, SUN), through = thin * smoothstep(.02, .30, -d), lit = smoothstep(-.02, .13, d), high = smoothstep(.70, .80, d); vec3 c = mix(vec3(.44, .47, .69), vec3(1.18, 1.05, .86), lit); c = mix(c, vec3(1.30, 1.20, 1.02), high * .8); return mix(c, vec3(1.22, 1.00, .66), .80 * through) * (.90 + .10 * n.y); }`,i3=`float wpSpot(vec2 q, vec2 at, vec2 r, float px) { float d = length((q - at) / r); return 1. - smoothstep(1. - px / r.x, 1. + px / r.x, d); }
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
}`,l3=`varying vec4 vPart; varying vec3 vInk, vFace, vAt, vOwn; varying vec2 vShow; ${Im}
${i3}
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
}`.replace("part_wing(vPart.y)","abs(vPart.y) > .5"),c3=`varying vec4 vPart; varying vec3 vInk, vFace, vAt, vOwn; varying vec2 vShow; ${Im}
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
}`;function qm({scene:e,phone:t=!1}){let o=t?Pm.light:Pm.full,n=o.length,r=Array.from({length:n},()=>new ot),a=Array.from({length:n},()=>new ot),i=Array.from({length:n},()=>new j),s=new Float64Array(n).fill(-9),h={value:0},d={value:1},{solid:v,clear:c}=Cm(o),p={flyAt:{value:r},flyHow:{value:a},flyGive:{value:i},flyClock:h,flyAll:d},f=(_,k,z)=>{let u=new Ae(_,new Et({uniforms:p,vertexShader:s3(n),fragmentShader:k,side:ut,fog:!1,...z}));return u.frustumCulled=!1,u.visible=!1,u.matrixAutoUpdate=!1,e.add(u),u},l=f(v,l3,{}),b=f(c,c3,{transparent:!0,depthWrite:!1,defines:{GHOSTS:f0}}),w=Hm().then(_=>{if(!_)return;let k=Cm(o,_);for(let[z,u]of[[l,k.solid],[b,k.clear]])z.geometry.dispose(),z.geometry=u}),E=_=>o.flatMap((k,z)=>(_==="butterfly"?k<6:k===_)?[z]:[]);function x(_,k,z,u,L,T,R,A,D=1,B=0){let O=h.value-s[_],P=a[_],W=i[_];if(s[_]=h.value,O>.12||O<0||!(P.w>0))W.x=W.y=0;else if(O>0){let C=po(1,O*42),U=($,V)=>ho(-V,po(V,$));o[_]<6&&(W.x+=(U((P.z-A)/O*.026,.46)-W.x)*C),W.y+=(U((P.y-R)/O*.1,.4)-W.y)*po(1,O*14)}W.z=B,r[_].set(k,z,u,L),a[_].set(T,R,A,D)}let S=new Le,y=new Vt,m=new To,g=_=>(m.radius=Jx,m.center.set(_.x,_.y,_.z),y.intersectsSphere(m)?!0:(m.center.y=2*e3-_.y,y.intersectsSphere(m)));function M(_){let k=!1,z=!1;if(d.value>0){_.updateWorldMatrix(!0,!1);let u=S.copy(_.projectionMatrix).elements;for(let L of[0,5,8,9])u[L]/=t3;y.setFromProjectionMatrix(S.multiply(o3.copy(_.matrixWorld).invert()));for(let L=0;L<n&&!(k&&z);L++)a[L].w>0&&!(k&&o[L]<En&&!(i[L].z>.01))&&g(r[L])&&(k=!0,z||=o[L]===En||i[L].z>.01)}l.visible=k,b.visible=z}return{mesh:l,wings:b,ready:w,roll:o,of:E,pose:x,at:r,how:a,give:i,clock:h,all:d,held:!1,away:_=>{a[_].w=0},look:M,show(){let _=d.value>0;l.visible=_&&a.some(k=>k.w>0),b.visible=_&&o.some((k,z)=>(k===En||i[z].z>.01)&&a[z].w>0)}}}var{sin:ao,cos:Mn,PI:m0,min:f3,max:Vm,abs:d0,hypot:Gm,sqrt:$m}=Math,Yn=2*m0,u3=(e,t,o)=>e+(t-e)*o,vi=[36,52],Wo=.02,h0=[{at:[-14.6,-14.2],r:1.5,pads:7},{at:[23.2,20.6],r:1.3,pads:5}],m3=[[10.75,15.08,2.5],[-8.9,-18.1,2.4]],d3=(e,t)=>{let o=e-nt.centre[0],n=t-nt.centre[1];return d0(o*nt.axis[0]+n*nt.axis[1])<5.5&&d0(n*nt.axis[0]-o*nt.axis[1])<2.4},Um=[-.72,-.17];function jm(e){let t=5190,o=()=>(t=Math.imul(t,1664525)+1013904223>>>0)/4294967296,n=[];for(let r of h0){let a=[];for(let i=0;i<9e3&&a.length<r.pads;i++){let s=o()*Yn,h=r.r*$m(o()),d=r.at[0]+Mn(s)*h*1.25,v=r.at[1]+ao(s)*h,c=o()*Yn,p=o(),f=e(d,v);if(f==null||f<Um[0]||f>Um[1]||m3.some(([b,w,E])=>Gm(d-b,v-w)<E)||d3(d,v))continue;let l=.085+.085*p**1.3;a.some(b=>Gm(b[0]-d,b[2]-v)<.98*(b[3]+l))||a.push([d,f,v,l,c,p])}n.push(...a)}return{pads:n}}function Km(e,{level:t,time:o},n=!1){let r=jm(e).pads,a=[],i=[],s=[],h=[],d=n?16:22,v=(b,w,E)=>(a.push(...b),i.push(w[0],w[1]),s.push(...E),a.length/3-1);for(let[b,,w,E,x,S]of r){let y=S>.82?.02:.004,m=[0,.5,.86,1],g=a.length/3;m.forEach((M,_)=>{for(let k=0;k<=d;k++){let z=x+.2+(Yn-.4)*k/d,u=1+.03*ao(z*5+S*30)+.02*ao(z*9),L=E*M*(_?u:0),T=_?1:0;v([b+Mn(z)*L*T,Wo+.007+y*M**4*(1+.5*ao(z*3+S*9))+.0025*M*M*ao(z*4+S*20),w+ao(z)*L*T],[b,w],[S*.9,(z-x)/Yn,M])}});{let M=a.length/3,_=Vm(4,Math.round(Yn*E/.23));for(let k=0;k<=d;k++)for(let z of[0,1]){let u=x+Yn*k/d,L=E*1.03+.075*z;v([b+Mn(u)*L,Wo+.012,w+ao(u)*L],[b,w],[4+S*.9,k/d*_,z])}for(let k=0;k<d;k++){let z=M+k*2;h.push(z,z+2,z+1,z+1,z+2,z+3)}}for(let M=0;M<m.length-1;M++)for(let _=0;_<d;_++){let k=g+M*(d+1)+_;M&&h.push(k,k+1,k+d+1),h.push(k+1,k+d+2,k+d+1)}}let c=r.filter((b,w)=>w%4===1&&b[5]<.8);c.forEach(([b,,w,E,x,S],y)=>{let m=x+3,g=b+Mn(m)*E*1.05,M=w+ao(m)*E*1.05,_=.07+.02*(S*7.3%1),k=y%4===3?.55:1;if([[5,1,.16,.024,1],[7,.94,.42,.021,2],[6,.74,.78,.017,2],[5,.5,1.12,.012,2]].forEach(([u,L,T,R,A],D)=>{for(let B=0;B<u;B++){let O=x+(B+D*.37)/u*Yn,P=_*L,W=u3(1.35,T,k),C=Mn(O),U=ao(O),$=a.length/3;for(let V=0;V<=3;V++)for(let H=-1;H<=1;H++){let N=V/3,I=R/.024*.3*_*ao(m0*f3(1,.12+N*.8))**.8*(V===3?.1:1)*H,Z=P*ao(W)*N+P*.22*N*N-P*.16*(1-d0(H))*ao(m0*N);v([g+C*(P*Mn(W)*N+.006)-U*I,Wo+.012+.004*D+Z,M+U*(P*Mn(W)*N+.006)+C*I],[b,w],[A+S*.9,H,N])}for(let V=0;V<3;V++)for(let H=0;H<2;H++){let N=$+V*3+H;h.push(N,N+1,N+3,N+1,N+4,N+3)}}}),k===1)for(let u=0;u<14;u++){let L=u*2.4,T=.004+.016*$m(u/14),R=Mn(L),A=ao(L),D=Wo+.03+.014*(1-u/20),B=a.length/3;v([g+R*T*.5-A*.002,Wo+.018,M+A*T*.5+R*.002],[b,w],[3,0,0]),v([g+R*T*.5+A*.002,Wo+.018,M+A*T*.5-R*.002],[b,w],[3,0,0]),v([g+R*T*1.3,D,M+A*T*1.3],[b,w],[3,0,1]),h.push(B,B+1,B+2)}});let p=new Ve;p.setAttribute("position",new vt(a,3)),p.setAttribute("floats",new vt(i,2)),p.setAttribute("made",new vt(s,3)),p.setIndex(h),p.computeVertexNormals();{let b=p.attributes.normal;for(let w=0;w<b.count;w++)b.getY(w)<0&&b.setXYZ(w,-b.getX(w),-b.getY(w),-b.getZ(w))}let f=new ro({side:ut});f.name="water_lilies",f.customProgramCacheKey=()=>"water-lilies",f.onBeforeCompile=b=>{Object.assign(b.uniforms,{lilyLevel:t,lilyTime:o}),b.vertexShader=`attribute vec2 floats; attribute vec3 made; uniform float lilyLevel, lilyTime; varying vec3 vLily;
`+b.vertexShader.replace("#include <begin_vertex>",`vec3 transformed = position; vLily = made;
      { vec2 arm = position.xz - floats; float a = lilyTime * .62 + floats.x * 1.9 + floats.y * 1.3; transformed.y += lilyLevel - ${Wo.toFixed(3)} + .0016 * sin(a * 1.7) + dot(arm, vec2(sin(a), cos(a * .83))) * .018; transformed.xz += .012 * vec2(sin(a * .57), cos(a * .43)); transformed = mix(transformed, vec3(floats.x, ${(Wo-.05).toFixed(3)}, floats.y), smoothstep(${vi[0].toFixed(1)}, ${vi[1].toFixed(1)}, distance(cameraPosition.xz, floats))); }`),b.fragmentShader=`varying vec3 vLily;
`+b.fragmentShader.replace("#include <color_fragment>",h3)};let l=new Ae(p,f);return l.name="water_lilies",l.userData.pads=r.length,l.userData.flowers=c.length,p.computeBoundingSphere(),l}var u0={toward:[-.866,-.5],run:1.02};function Xm(e,{level:t},o=!1){let n=o?9:14,r=[],a=[],i=[];for(let[v,,c,p,f]of jm(e).pads){let l=Vm(.03,Wo-e(v,c)),b=l*u0.run;for(let[w,E,x,S,y,m]of[[-.012,-.008,1.02,1.2,0,.34],[u0.toward[0]*b,u0.toward[1]*b,.84,1.1+.35*l,l/1.33,.52*Math.exp(-l*.9)]]){let g=r.length/3,M=v+w,_=c+E,k=(z,u,L)=>{r.push(M+Mn(u)*p*z,Wo+.0035,_+ao(u)*p*z),a.push(y,L)};k(0,0,m);for(let[z,u]of[[x*.82,m],[x*S,0]])for(let L=0;L<n;L++)k(z,f+L/n*Yn,u);for(let z=0;z<n;z++){let u=g+1+z,L=g+1+(z+1)%n;i.push(g,L,u,u,L,u+n,L,L+n,u+n)}}}let s=new Ve;s.setAttribute("position",new vt(r,3)),s.setAttribute("shade",new vt(a,2)),s.setIndex(i),s.computeBoundingSphere();let h=new Et({uniforms:{lilyLevel:t},transparent:!0,depthWrite:!1,fog:!1,side:ut,vertexShader:`attribute vec2 shade; uniform float lilyLevel; varying float vShade; void main() { vec3 p = position; p.y += lilyLevel - ${Wo.toFixed(3)}; float far = distance(cameraPosition.xz, p.xz); vShade = shade.y * (1. - smoothstep(${(vi[0]*.7).toFixed(1)}, ${vi[0].toFixed(1)}, far)); p.xz += (cameraPosition.xz - p.xz) * shade.x / (shade.x + max(.05, cameraPosition.y - p.y)); gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.); }`,fragmentShader:`varying float vShade; void main() { gl_FragColor = vec4(.010, .034, .040, vShade);
      #include <colorspace_fragment>
    }`}),d=new Ae(s,h);return d.name="lily_shade",d.renderOrder=2,d}var h3=`
{ float kind = floor(vLily.x + .0001), id = (vLily.x - kind) / .9; vec3 c;
  if (kind < .5) { float k = vLily.z, a = vLily.y * 6.28318, foot = fwidth(vLily.z), near = 1. - smoothstep(.05, .20, foot); float vein = abs(fract(vLily.y * 17. + .5) - .5) * 2.; vein = smoothstep(.16 + .10 * k, .02, vein) * smoothstep(.05, .3, k); float web = smoothstep(.30, .0, abs(fract(k * 7. + .25 * sin(a * 17.)) - .5)) * .3 * smoothstep(.2, .6, k);
    c = mix(vec3(.062, .170, .040), vec3(.185, .330, .070), fract(id * 7.31)); c = mix(c, vec3(.340, .390, .090), .55 * step(.86, fract(id * 13.7))); c *= .84 + .22 * k + .10 * sin(a * 3. + id * 20.); c = mix(c, c * 1.55 + .015, vein * .62 * near + web * near * .4); c = mix(c, vec3(.300, .110, .045), .70 * smoothstep(.90, 1., k + .03 * sin(a * 6. + id * 40.))); c = mix(c, vec3(.330, .245, .070), .6 * smoothstep(.55, .9, sin(a * 2. + id * 31.) * sin(k * 5. + id * 17.)));
    if (!gl_FrontFacing) c = mix(c, vec3(.260, .090, .060), .0); }
  else if (kind < 1.5) { c = mix(vec3(.360, .420, .190), vec3(.880, .760, .700), smoothstep(.05, .7, vLily.z)); }
  else if (kind < 2.5) { c = mix(vec3(.860, .610, .520), vec3(.960, .930, .850), smoothstep(.0, .55, vLily.z)); c *= .93 + .07 * sin(vLily.y * 14.) * (1. - smoothstep(.1, .4, fwidth(vLily.y))); c *= mix(.72, 1.06, smoothstep(.0, .5, vLily.z)); }
  else if (kind > 3.5) { float cell = floor(vLily.y), a = fract(sin(cell * 12.9 + id * 78.2) * 43758.5), b = fract(sin(cell * 39.3 + id * 11.1) * 24634.6), x = (fract(vLily.y) - .5) / mix(.22, .42, b); if (a > .36 || abs(x) > 1. || abs(vLily.z - .45 - .3 * (b - .5) + .15 * x * x) > .5 * max(.30, .8 * fwidth(vLily.z)) * (1. - x * x) || fwidth(vLily.z) > .55) discard; c = vec3(.300, .420, .440); }
  else c = mix(vec3(.760, .370, .030), vec3(.980, .720, .110), vLily.z);
  diffuseColor.rgb = c; }
`;var p0=.02,aa={c:new j(31.3,11.5,-3.2),r:3.4,y0:8.5,y1:14.5};function Ym(e){let t=e>>>0;return()=>{t=t+1831565813>>>0;let o=t;return o=Math.imul(o^o>>>15,o|1),o^=o+Math.imul(o^o>>>7,o|61),((o^o>>>14)>>>0)/4294967296}}var xr=(e,t,o)=>{let n=Math.min(1,Math.max(0,(o-e)/(t-e)));return n*n*(3-2*n)};function p3(e,t={},{side:o=ut,blending:n=Mf}={}){return new Et({uniforms:{uColor:{value:new no},uColor2:{value:new no},uAlpha:{value:1},uT:{value:0},...t},vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`uniform vec3 uColor, uColor2; uniform float uAlpha, uT; varying vec2 vUv;
      void main(){ vec2 p = vUv; float aa = fwidth(p.x) + fwidth(p.y); vec4 o = vec4(0.); ${e}
        o.a *= uAlpha; if (o.a < 0.02) discard; gl_FragColor = o;
        #include <colorspace_fragment>
      }`,transparent:!0,depthWrite:!1,side:o,blending:n,fog:!1})}function Zm({scene:e,camera:t,groundY:o,still:n=!1,lightTier:r=!1,wind:a=null,seed:i=Math.random()*1e9|0}){let s=Ym(i),h=(F,G)=>F+(G-F)*s(),d=0,v=new j,c=new j;function p(F,G,q=.7){t.getWorldDirection(v),v.y=0,v.lengthSq()<1e-6&&v.set(0,0,-1),v.normalize();let fe=Math.atan2(v.x,v.z)+(s()-.5)*q,ve=h(F,G);return new j(t.position.x+Math.sin(fe)*ve,0,t.position.z+Math.cos(fe)*ve)}let f=qm({scene:e,phone:r}),l=f.of("butterfly").map(F=>({id:F,ph:s()*10,pos:new j,vel:new j,goal:null,rest:0,h:.85,yaw:s()*6.28,perch:null,sat:0,stay:0,off:0,open:1,shown:!1,beat:s()*6.28,pace:[26,21,23,21,25,31][f.roll[F]],lift:0,nod:0,bank:0,up:0,glide:0,calm:h(1,4),kick:0,next:0,sink:0})),b={x:0,z:0,c:0};function w(F,G){let q=a?.();return b.c=q?$1(F,G,q.x,q.y,q.z):0,b.x=q?q.x*(.08+.42*b.c):0,b.z=q?q.y*(.08+.42*b.c):0,b}function E(F,G,q){let fe=f.roll[F.id],ve=fe===1||fe>1&&fe<5;F.calm-=G,ve&&F.calm<0&&q<.6&&(F.glide=h(.3,.8),F.calm=h(1.6,5)+F.glide),F.glide=Math.max(0,F.glide-G),F.glide||(F.beat+=G*F.pace*(.82+.45*q+.1*Math.sin(d*1.3+F.ph)));let ze=Math.sin(F.beat+.55*Math.sin(F.beat)),We=F.glide>0,je=.8+.26*Math.sin(F.beat/6.283*2.4+F.ph)*(1-q)+.2*q,it=We?.34+.05*Math.sin(d*9+F.ph)+.1*b.c:.66-.06*je+.7*je*ze;return F.open+=(it-F.open)*(We?Math.min(1,G*14):Math.min(1,G*60)),F.sink+=((We?1:0)-F.sink)*Math.min(1,G*5),F.lift=We?0:-.013*je*Math.sin(F.beat+.55*Math.sin(F.beat)-.5),F.nod=We?-.05:.1*je*Math.cos(F.beat),ze}let x=new Le,S=[],y={x0:-14,x1:38,z0:-20,z1:18},m=(F,G)=>(F-29.7)**2+(G+3.07)**2<1.9,g=m;function M(F,G,q){for(let fe=0;fe<30;fe++){let ve=F?new j(F.x+h(-q,q),0,F.z+h(-q,q)):new j(h(y.x0,y.x1),0,h(y.z0,y.z1));if(!(F&&Math.hypot(ve.x-F.x,ve.z-F.z)<G)&&o(ve.x,ve.z)>.25&&!g(ve.x,ve.z))return ve}return null}let _=!1,k=!1,z=h(15,35);function u(F){let G=l[0],q=F?new j(F.x,0,F.z):M(p(5,8,.3),0,1.5);return q?(G.pos.set(q.x,o(q.x,q.z)+G.h,q.z),G.goal=M(q,1,3),k=!0,!0):!1}let L=(F,G)=>(F[0]-G[0])**2+(F[1]-G[1])**2+(F[2]-G[2])**2,T=F=>F.stay>1e5,R=null,A=null,D=h(60,150);function B(F,G,q){return L([t.position.x,t.position.y,t.position.z],F)>q*q?!1:(O.set(F[0],F[1],F[2]).applyMatrix4(x),O.z<1&&Math.abs(O.x)<G&&Math.abs(O.y)<G)}let O=new j,P=()=>{t.updateMatrixWorld(),x.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse)};function W(F,G,q){let fe=Math.hypot(q[0]-F,q[2]-G);for(let ve=0;ve<fe-.9;ve+=.3)if(g(F+(q[0]-F)*ve/fe,G+(q[2]-G)*ve/fe))return!1;return!0}let C=F=>l.some(G=>G!==F&&G.pos.distanceToSquared(t.position)<64);function U(F,G){R=F,F.perch=G,F.sat=0,F.stay=h(3,6),F.fanAt=F.fanT=void 0}function $(F){let G=F.sat>0;F.perch=null,F.sat=F.stay=F.rest=0,F.off=2.5,F.lift=F.nod=0,F.beat=1.2,F.up=.9,R===F&&(R=A=null,D=d+(G?h(150,300):h(15,40)));let q=null;for(let ve=0;ve<12&&(q=M(F.pos,3,7),!(q&&W(q.x,q.z,[F.pos.x,0,F.pos.z])));ve++);F.goal=q||M()||F.goal;let fe=Math.atan2(F.goal.z-F.pos.z,F.goal.x-F.pos.x);F.vel.set(.6*Math.cos(fe),0,.6*Math.sin(fe))}function V(){if(D=d+3,g(t.position.x,t.position.z))return;P();let F=S.filter(ve=>ve[3]>1&&L([t.position.x,t.position.y,t.position.z],ve)>1&&B(ve,.8,8)&&W(t.position.x,t.position.z,ve));if(!F.length)return;let G=F[Math.floor(s()*F.length)],q=null,fe=1/0;for(let ve of A?[A]:l){let ze=L([ve.pos.x,0,ve.pos.z],[G[0],0,G[2]]);ze<fe&&W(ve.pos.x,ve.pos.z,G)&&(fe=ze,q=ve)}if(!q){A=null;return}A=q,fe<25?U(q,G):(q.goal=new j(G[0],0,G[2]),D=d+6)}let H=[0,1,0],N={lean:0,pitch:0};function I([F,G,q],fe){let ve=Math.cos(fe),ze=Math.sin(fe);return N.lean=-Math.asin(Math.max(-1,Math.min(1,ve*F-ze*q))),N.pitch=Math.atan2(ze*F+ve*q,G),N}function Z(F,G,q,fe){let ve=F.perch,ze=ve[4]?.n||H,We=ve[0]+.013*ze[0],je=ve[1]+.013*ze[1],it=ve[2]+.013*ze[2],fo=c.set(We-F.pos.x,0,it-F.pos.z),Je=fo.length(),mn=0,$o=0,jo=0;if(w(F.pos.x,F.pos.z),F.sat){F.sat+=G,F.pos.lerp(c.set(We,je,it),Math.min(1,G*5)),jo=1,F.sat>F.shift&&(F.turn=F.yaw+h(-1.1,1.1),F.shift=F.sat+h(2.5,7)),ee(F,F.turn??F.yaw,G*1.6),F.sat>(F.fanAt??=F.sat+h(2,5))&&(F.fanT=F.sat,F.fanAt=F.sat+h(4,9));let St=F.sat-(F.fanT??-9),Xo=St<2?Math.sin(St/2*Math.PI)**2:0,Yo=.5+.08*Math.sin(q*.37)+.04*Math.sin(q*1.13),Ct=Yo+(1.32-Yo)*Math.max(Xo,.9*xr(.55,.95,b.c));F.open+=(Ct-F.open)*Math.min(1,G*3),(F.sat>F.stay||t.position.distanceToSquared(F.pos)<.12)&&$(F)}else{let St=Math.min(1.1,.22+Je*.9),Xo=Math.atan2(fo.z,fo.x)+Math.min(1,Je)*(.8*Math.sin(q*.9)+.5*Math.sin(q*2.3));F.vel.lerp(c.set(Math.cos(Xo)*St,0,Math.sin(Xo)*St),Math.min(1,G*4)),Je<.25?(F.pos.x+=(We-F.pos.x)*Math.min(1,G*3.5),F.pos.z+=(it-F.pos.z)*Math.min(1,G*3.5)):(F.pos.addScaledVector(F.vel,G),F.pos.x+=.5*b.x*G,F.pos.z+=.5*b.z*G);let Yo=je+Math.min(.7,Je*.6)+.06*Math.sin(q*3.1)*Math.min(1,Je);F.pos.y+=(Yo-F.pos.y)*Math.min(1,G*3),F.vel.lengthSq()>1e-4&&Je>.12&&ee(F,Math.atan2(-F.vel.x,-F.vel.z),G*7),F.glide=0,F.calm=Math.max(F.calm,.5),E(F,G,.5);let Ct=Math.min(1,Je*6);mn=F.lift*Ct,$o=F.nod*Ct+.22*(1-Ct),jo=1-xr(.02,.25,Je+Math.abs(je-F.pos.y)),Je<.02&&Math.abs(je-F.pos.y)<.02&&(F.sat=.001,F.turn=F.yaw,F.shift=h(2,5))}let Ko=xr(.12,0,Math.hypot(We-F.pos.x,it-F.pos.z)+Math.abs(je-F.pos.y)),lr=I(ze,F.yaw);f.sit?.(F.id,F.perch&&ve[4]?.root?ve[4]:null,jo),f.pose(F.id,F.pos.x,F.pos.y+mn,F.pos.z,F.yaw,Ko*lr.lean+.03*Math.sin(q*1.3),Ko*lr.pitch+(1-Ko)*(.1+$o),F.open,fe,F.perch?Ko*(.55+.45*Math.cos(F.open)):0)}let re=.8,ee=(F,G,q)=>{F.yaw+=Math.atan2(Math.sin(G-F.yaw),Math.cos(G-F.yaw))*Math.min(1,q)},ne=new j;function Y(F){if(_||(_=!0,l.forEach(G=>{let q=M();q&&(G.pos.set(q.x,o(q.x,q.z)+.85,q.z),G.goal=M(q,2,8))})),n&&!k){l.forEach(G=>f.away(G.id));return}if(!n&&d>=z&&C(null)&&(z=d+10),!n&&d>=z){let G=l[Math.floor(s()*l.length)],q=M(p(4,9,.5),0,1.5);q&&(G.goal=q),z=d+h(30,70)}!n&&S.length&&!R&&d>=D&&V(),R&&!T(R)&&(P(),B(R.perch,1.15,11)||$(R)),l.forEach((G,q)=>{if(!G.goal)return;let fe=d+G.ph,ve=G.perch,ze=!n||G===l[0]||T(G)?1:0;if(ve){Z(G,F,fe,ze);return}w(G.pos.x,G.pos.z),f.sit?.(G.id,null);let We=c.set(G.goal.x-G.pos.x,0,G.goal.z-G.pos.z),je=We.length();je<.6&&(G.rest+=F,G.rest>h(.5,3)&&(G.goal=(C(G)?M(t.position,10,22):s()<.75?M(G.pos,2,7):M())||G.goal,G.rest=0)),(G.next-=F)<0&&(G.next=h(.25,1.3),G.kick=h(-1,1),G.up=h(-.1,.28));let it=Math.atan2(We.z,We.x)+(G.off>0?.3:1)*(.8*Math.sin(fe*.9)+.5*Math.sin(fe*2.3+q)+G.kick),fo=(je<.6?.35:1.1)*(.75+.35*Math.sin(fe*3.1));G.vel.lerp(ne.set(Math.cos(it)*fo+b.x,0,Math.sin(it)*fo+b.z),Math.min(1,F*3.6)),G.off=Math.max(0,G.off-F);{let St=G.pos.x-t.position.x,Xo=G.pos.y-t.position.y,Yo=G.pos.z-t.position.z,Ct=Math.hypot(St,Xo,Yo);if(Ct<re&&Ct>.001){let Fn=(re-Ct)/re*3;G.vel.x+=St/Ct*Fn*F*4,G.vel.z+=Yo/Ct*Fn*F*4,G.pos.y+=Xo/Ct*Fn*F*.6}}if(G.off>0)G.pos.addScaledVector(G.vel,F);else if(g(G.pos.x,G.pos.z)){let St=M();St&&(G.pos.set(St.x,o(St.x,St.z)+G.h,St.z),G.goal=M(St,2,8)||St)}else g(G.pos.x+G.vel.x*F,G.pos.z+G.vel.z*F)?(G.vel.multiplyScalar(-.6),G.goal=M(G.pos,2,7)||M()||G.goal):G.pos.addScaledVector(G.vel,F);g(G.goal.x,G.goal.z)&&(G.goal=M(G.pos,2,7)||M()||G.goal);let Je=o(G.pos.x,G.pos.z);!(Je>.1)&&G.goal&&(G.goal=M(G.pos,0,4)||M());let $o=Math.max(Je,.02)+G.h+.26*Math.sin(fe*.8+q)+(G.up||0)-.22*G.sink,jo=$o-G.pos.y;E(G,F,xr(-.15,.45,jo)),G.pos.y+=jo*Math.min(1,F*(G.glide?1.6:3.4));let Ko=G.yaw;G.vel.lengthSq()>.001&&ee(G,Math.atan2(-(G.vel.x-b.x),-(G.vel.z-b.z)),F*9);let lr=Math.max(-.6,Math.min(.6,Math.atan2(Math.sin(G.yaw-Ko),Math.cos(G.yaw-Ko))/Math.max(F,.004)*.16));G.bank=(G.bank||0)+(lr-(G.bank||0))*Math.min(1,F*7),f.pose(G.id,G.pos.x,G.pos.y+G.lift,G.pos.z,G.yaw,G.bank+.06*Math.sin(fe*1.7),.12+G.nod+.25*Math.max(-.4,Math.min(.6,jo)),G.open,ze)})}let J=f.of(En).map(F=>({id:F,pos:new j,yaw:0,from:new j,to:new j,t0:0,hold:0,was:new j(0,-99,0),vx:0,vz:0,old:0,bank:0,tip:0})),le=null,Q=h(8,18);function oe(){t.getWorldDirection(v);let F=h0.filter(({at:[G,q]})=>{let fe=G-t.position.x,ve=q-t.position.z,ze=Math.hypot(fe,ve);return ze>2&&ze<24&&(fe*v.x+ve*v.z)/ze>.3});if(F.length){let{at:[G,q]}=F[Math.floor(s()*F.length)];return new j(G,p0,q)}for(let G=0;G<24;G++){let q=p(3,16,1.1),fe=o(q.x,q.z);if(fe>-.25&&fe<.18)return q.y=Math.max(fe,p0),q}return null}function te(F){let G=F||oe();if(!G)return!1;let q=s()<.6?1:2;return le={t0:d,dur:h(26,48),c:G,n:q},J.forEach((fe,ve)=>{let ze=h(0,6.283);fe.to.set(G.x+h(-1,1),G.y+h(.9,1.4),G.z+h(-1,1)),fe.from.set(fe.to.x+7*Math.cos(ze),fe.to.y+1.2,fe.to.z+7*Math.sin(ze)),fe.t0=d,fe.dur=1.3,fe.hold=h(.6,2),fe.pos.copy(fe.from),fe.yaw=Math.atan2(fe.from.x-fe.to.x,fe.from.z-fe.to.z),fe.look=0,fe.was.y=-99,fe.vx=fe.vz=fe.bank=fe.tip=0,ve>=q&&f.away(fe.id)}),!0}let X=0;function ie(){let F=Math.min(.1,Math.max(0,d-X));if(X=d,!le){!n&&d>=Q&&!te()&&(Q=d+10);return}let G=d-le.t0;if(G>le.dur){le=null,J.forEach(q=>f.away(q.id)),Q=d+h(14,40);return}J.forEach((q,fe)=>{if(fe>=le.n)return;let ve=(d-q.t0)/q.dur;if(ve>=1&&d-q.t0>q.dur+q.hold){q.from.copy(q.pos);let Je=le.c;q.to.set(Je.x+h(-2.2,2.2),0,Je.z+h(-2.2,2.2)),q.to.y=Math.max(o(q.to.x,q.to.z),p0)+h(.85,1.5),G>le.dur-2&&(q.to.y+=6),q.t0=d,q.dur=.24+.1*q.to.distanceTo(q.from),q.hold=s()<.3?h(.12,.4):h(.7,2.6),q.look=h(-1.1,1.1)}let ze=1-Math.pow(1-Math.min(1,ve),2.4),We=xr(1,1.6,ve);q.pos.lerpVectors(q.from,q.to,ze),w(q.pos.x,q.pos.z);let je=d*(1.3+.23*fe)+fe*2.1;q.pos.x+=We*(.1*b.x+.05*Math.sin(je)),q.pos.z+=We*(.1*b.z+.05*Math.sin(je*.81+1)),q.pos.y+=We*(.035*Math.sin(je*1.37)+.008*Math.sin(d*11+fe));let it=q.to.x-q.from.x,fo=q.to.z-q.from.z;if(it*it+fo*fo>1e-6){let Je=Math.atan2(-it,-fo)+(ve>1.35?q.look:0);q.yaw+=Math.atan2(Math.sin(Je-q.yaw),Math.cos(Je-q.yaw))*(1-Math.exp(-F*(ve>1?5:14)))}if(F>1e-4){let Je=1/F,mn=(q.pos.x-q.was.x)*Je,$o=(q.pos.z-q.was.z)*Je,jo=Math.cos(q.yaw),Ko=Math.sin(q.yaw),lr=(Ct,Fn)=>Math.max(-Fn,Math.min(Fn,Ct)),St=(mn-q.vx)*Je,Xo=($o-q.vz)*Je,Yo=Math.min(1,F*11);if(q.was.y>-50){let Ct=-(St*Ko+Xo*jo),Fn=St*jo-Xo*Ko,Sx=Math.atan2(Math.sin(q.yaw-q.old),Math.cos(q.yaw-q.old))*Je;q.tip+=(lr(-.02*Ct,.55)+.05*Math.sin(d*1.7+fe)*We-q.tip)*Yo,q.bank+=(lr(-.022*Fn+.09*Sx,.75)+.1*Math.sin(d*2.1+fe)*We-q.bank)*Yo}q.vx=mn,q.vz=$o,q.old=q.yaw,q.was.copy(q.pos)}f.pose(q.id,q.pos.x,q.pos.y,q.pos.z,q.yaw,q.bank,q.tip,1,Math.max(0,Math.min(1,G/.25,(le.dur-G)/.8)))})}let he=!1;function pe(F){he=F}let me=`
    vec2 q = (p - .5) * 2.; float saw = abs(fract(q.y * 7. + abs(q.x) * 1.5) - .5), rib = q.x - .10 * sin(q.y * 2.2), lit = step(0., rib);
    float d = abs(rib) / (.60 * (1. - q.y * q.y) * (1. - .25 * q.y) + .07 * saw + .001), stem = step(q.y, -.80) * (1. - smoothstep(.03, .03 + 2. * aa, abs(rib)));
    o.a = max((1. - smoothstep(1. - aa * 4., 1. + aa * 4., d)) * step(-.90, q.y), stem);
    float fine = 1. - smoothstep(.02, .10, aa), vein = max(1. - smoothstep(.02, .06, abs(rib)), .5 * (1. - smoothstep(.03, .10, abs(fract(q.y * 3.5 - abs(rib) * 1.6) - .5)))) * fine;
    float dry = step(1.15, d + .55 * sin(q.y * 9. + rib * 5.) * .5 + .4 * q.y);
    o.rgb = uColor * mix(vec3(.62, .66, .74), vec3(1.22, 1.16, .98), lit); o.rgb = mix(o.rgb, o.rgb * vec3(1.25, .72, .45), .8 * dry); o.rgb = mix(o.rgb, uColor * 1.5, .55 * vein);`,K=Array.from({length:5},()=>{let F=p3(me),G=new Ae(new Ao(.13,.21),F);return G.visible=!1,e.add(G),{l:G,m:F,st:null}}),ae=h(60,180);function ce(F){let G=K.find(ze=>!ze.st);if(!G)return;let q=h(0,Math.PI*2),fe=aa.r*Math.sqrt(s()),ve=F||new j(aa.c.x+Math.cos(q)*fe,h(aa.y0,aa.y1),aa.c.z+Math.sin(q)*fe);G.st={t0:d,p0:ve.clone(),fall:h(.55,.85),sway:h(.25,.5),per:h(1.3,2.2),ph:h(0,6),a:h(0,6.283),turn:h(-1.1,1.1),tilt:h(.7,1.15),drift:new Me(h(-.1,.12),h(-.12,.12)),gone:new Me,landed:-1,lie:new Ft},G.m.uniforms.uColor.value.set(s()<.6?"#7d9a3c":s()<.5?"#b7a640":"#a7863a"),G.l.visible=!0,G.l.position.copy(ve)}let ke=0,ye=new j,Oe=new j(0,1,0),Te=new Ft,Be=new Ft().setFromAxisAngle(new j(1,0,0),-Math.PI/2);function _e(){let F=Math.min(.1,Math.max(0,d-ke));ke=d,!n&&d>=ae&&(t.position.distanceTo(aa.c)<70&&ce(),ae=d+h(120,300)),K.forEach(G=>{let q=G.st;if(!q)return;let fe=d-q.t0;if(q.landed<0){let ve=q.p0.y-q.fall*fe;w(G.l.position.x,G.l.position.z),q.gone.x+=(q.drift.x+1.5*b.x)*F,q.gone.y+=(q.drift.y+1.5*b.z)*F;let ze=fe*6.283/q.per+q.ph,We=Math.sin(ze),je=xr(0,.8,fe),it=Math.cos(q.a+.25*fe*q.turn),fo=Math.sin(q.a+.25*fe*q.turn),Je=q.p0.x+q.gone.x+q.sway*je*We*it,mn=q.p0.z+q.gone.y+q.sway*je*We*fo,$o=o(Je,mn)+.03;ve+=.45*q.sway*je*We*We,G.l.position.set(Je,Math.max(ve,$o),mn),G.l.quaternion.setFromAxisAngle(ye.set(-fo,0,it),q.tilt*je*(We+.18*Math.sin(ze*2.7))).multiply(Te.setFromAxisAngle(Oe,q.ph+q.turn*fe+.5*We)).multiply(Be),ve<=$o&&(q.landed=d,q.lie.setFromAxisAngle(ye,h(-.25,.25)).multiply(Te).multiply(Be))}else{let ve=(d-q.landed)/6;G.l.quaternion.slerp(q.lie,1-Math.exp(-F*9)),G.m.uniforms.uAlpha.value=1-xr(.5,1,ve),ve>1&&(G.st=null,G.l.visible=!1,G.m.uniforms.uAlpha.value=1)}})}let Ee=null,tt=null,$e=null,Ye=!1,Ut=!1,_t=!1,Pt=h(6,12),Ot={get flying(){return Ye},get gulls(){return Ee},others:!1,day(F){Ee?.day(F)},lit(F){Ot.by=F,Ee?.lit(F)},by:null},ir=()=>{tt||=Re(()=>import("./island-gulls-FXUSSELS.js"),"the gulls").then(({createIslandGulls:F})=>{Ee=F({scene:e,camera:t,phone:r,rand:s,...$e}),Ee.lit(Ot.by)}).catch(F=>console.warn("the gulls did not load; none fly",F))};function fn(){if(!(!$e||n&&!_t)){if(!Ee){(Ut||d>Pt-4)&&ir();return}!Ye&&Ee.ready&&(Ut||d>=Pt&&!he&&!Ot.others)&&(Ut=!1,Ye=!0,Ee.start(d)),!Ee.update(d,Ot.others)&&Ye&&(Ye=!1,Pt=d+h(25,50))}}for(let F of[f.mesh,f.wings])F.userData.soon=!0;let Vo=null,Wr=null,un=!1;function Pr(){let F=t.position,G=(!n||un)&&!he&&F.x>0&&F.x<42&&F.y<9&&Math.abs(F.z)<21;G&&Ta(),Vo?.update(d,G)}function Ta(){return Wr||=Re(()=>import("./seeds-GWU4HUGW.js"),"the seeds").then(({createSeeds:F,SEEDS:G})=>{let q=Ym(361),fe=[];for(let ve=0;ve<G[r?"light":"full"];ve++){let ze=12+17*q(),We=15*q()-8,je=o(ze,We);je>.2&&fe.push(ze,je+.22,We)}return fe.length?(Vo=F(fe,{wind:a,all:f.all}),Vo.points.visible=!1,e.add(Vo.points),Vo.points):null}).catch(F=>(console.warn("no seeds fly",F),null))}function As(F){f.held||(f.clock.value=d%512,Y(F),ie(),f.show())}function Rs(F){n||(d+=F),Pr(),As(F),_e(),fn()}function Ds(F,G){F==="seeds"?(un=!0,Pr()):F==="butterflies"?u(G&&new j(...G)):F==="settle"?l.slice(0,1).forEach((q,fe)=>{let ve=S.filter(We=>We[3]>1&&L([t.position.x,t.position.y,t.position.z],We)>1);G&&ve.sort((We,je)=>L(We,G)-L(je,G));let ze=ve.at((fe*5+3)%11);ze&&(k=!0,q.goal=new j(ze[0],ze[1],ze[2]),q.pos.set(ze[0],ze[1]+.012,ze[2]),q.yaw=fe*2.1,U(q,ze),q.sat=.001,q.stay=1e6,q.pos.y=ze[1])}):F==="dragonflies"?te(G&&new j(...G)):F==="leaf"?ce(G&&new j(...G)):F==="flock"?(Ut=_t=!0,fn()):F==="gull"&&(_t=!0,ir(),Ee?.visit.now(d))}function Bs(F){d+=F,Pr(),As(F),_e(),fn()}return{update:Rs,show:Ds,step:Bs,sow:Ta,setQuiet:pe,overPost(F){$e=F},setKeepOut(F){g=(G,q)=>m(G,q)||F(G,q)},setPerches(F){S=F},insects:f,get t(){return d},parts:{flies:l,darters:J,leaves:K,flock:Ot}}}var Qm=`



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
`;function xi(e,t){let[o,n]=t.transition,r=Math.max(0,Math.min(1,(e-o)/(n-o)));return e*(1-t.reduction*r*r*(3-2*r))}function v3(e,t,o){let n=o.originalGround,r=Math.max(0,Math.min(n.N-1,(e-n.x0)/n.cw-.5)),a=Math.max(0,Math.min(n.N-1,(t-n.z0)/n.ch-.5)),i=Math.min(n.N-2,Math.floor(r)),s=Math.min(n.N-2,Math.floor(a)),h=r-i,d=a-s,v=n.h[s*n.N+i],c=n.h[s*n.N+i+1],p=n.h[(s+1)*n.N+i],f=n.h[(s+1)*n.N+i+1];return(v+(c-v)*h)*(1-d)+(p+(f-p)*h)*d}function Jm(e,t,o){if(e.userData.terrainProfile===o.version){console.info("terrain: baked profile "+o.version);return}e.updateMatrixWorld(!0);for(let[a,i]of Object.entries(o.offsets)){let s=e.getObjectByName(a);if(!s)throw Error("Missing grounded landmark: "+a);let h=new t.Vector3(0,i,0);if(s.parent){let d=s.parent.matrixWorld.clone().invert();h.applyMatrix3(new t.Matrix3().setFromMatrix4(d))}s.position.add(h)}e.updateMatrixWorld(!0);let n=e.getObjectByName("WEB_island");if(!n)throw Error("Missing island");let r=new t.Vector3;n.traverse(a=>{if(!a.isMesh)return;let i=a.material.name==="WEB_island_mat",s=a.matrixWorld.clone().invert(),h=a.geometry.attributes.position;for(let d=0;d<h.count;d++){if(r.fromBufferAttribute(h,d).applyMatrix4(a.matrixWorld),i)r.y=xi(r.y,o);else{let v=v3(r.x,r.z,o);r.y+=xi(v,o)-v}r.applyMatrix4(s),h.setXYZ(d,r.x,r.y,r.z)}h.needsUpdate=!0,i&&a.geometry.computeVertexNormals(),a.geometry.computeBoundingBox(),a.geometry.computeBoundingSphere()}),e.userData.terrainProfile=o.version}var v0={_broot:0,_bmeta:3,_sroot:6,_smeta:9,_leaf_pivot:12,_leaf_axis:15,_leaf_seed:18},x0=new Map,g0=(e,t)=>!!(e.attributes[t]||e.userData.treeRows&&t in v0);function ed(e,t){let o=e.attributes[t],n=e.userData.treeRows;if(o)return o;if(!n||!(t in v0))return null;let r=v0[t],{rows:a,ids:i}=n,s=(h,d)=>a[i.getX(h)*20+r+d];return{count:i.count,getX:h=>s(h,0),getY:h=>s(h,1),getZ:h=>s(h,2)}}function td(e,t,o){if(x0.get(t)?.rows!==o){let r=Math.ceil(o.length/4/1024),a=new Float32Array(1024*r*4);a.set(o);let i=new Do(a,1024,r,dn,Hs);i.magFilter=i.minFilter=zo,i.needsUpdate=!0,x0.set(t,{rows:o,uniforms:{uTreeTab:{value:i},uTreeTabW:{value:1024}}})}e.userData.treeTable=t,e.userData.treeRows={rows:o,ids:e.attributes._tree_id}}var y0=e=>e.userData.treeRows?x0.get(e.userData.treeTable).uniforms:null;var w0=[0,2,3,0,3,4,0,4,1,0,6,5,0,7,6,0,1,7],x3=[0,3,4,0,4,1,0,7,6,0,1,7],g3=[0,3,1,0,1,6],b0=.72,on=[w0,x3,g3],kn=w0.length,od=kn/3;function nd(e,t){let o=0,n=e.length*od;for(;o<n;){let r=o+n>>1;e[r/od|0]>t?n=r:o=r+1}return o*3}function rd(e,t,o){let n=e.index.array,r=n.length/kn;if(!r||r>65536||!Number.isInteger(r))return null;let a=new Uint32Array(r),i=new Float32Array(r);for(let l=0;l<r;l++){let b=l*kn,w=n[b];for(let x=1;x<kn;x++)if(n[b+x]!==w+w0[x])return null;let E=Math.min(4095,Math.max(0,t(w)*4096|0));a[l]=E<<16|l}a.sort();for(let l=0;l<r;l++)i[l]=t(n[(a[l]&65535)*kn]);let s=nd(i,o),h=s/kn,d=[],v=0,c=Math.ceil(h*b0),p=l=>l===2?c:h;on.forEach((l,b)=>{d.push(v),v+=p(b)*l.length});let f=new n.constructor(v);for(let l=0;l<h;l++){let b=n[(a[l]&65535)*kn];on.forEach((w,E)=>{if(l<p(E))for(let x=0;x<w.length;x++)f[d[E]+l*w.length+x]=b+w[x]})}return e.setIndex(new e.index.constructor(f,1)),{split:s,seeds:i,at:d,lasts:c}}function _0(e,{split:t,seeds:o,at:n,lasts:r},a,i,s){let h=nd(o,a)/kn,d=s?2:Math.min(2,Math.floor(i)),v=on[d].length,c=d<2&&h*kn===t?Math.floor(h*(i-d)):0;d===2?e.setDrawRange(n[2],Math.min(h,r)*v):e.setDrawRange(n[d]+c*v,(h-c)*v+(c?Math.min(c,d===1?r:c)*on[d+1].length:0))}var{sin:gr,cos:gi,min:wi,max:ia,abs:M0,hypot:bi,PI:ad,exp:y3,log:V4,floor:sd,round:Ua}=Math,_i=(e,t=0,o=1)=>wi(o,ia(t,e)),zn=(e,t,o)=>e+(t-e)*o,S0=1/2048,E0=[[7,9],[6,8],[6,8]],id=[.165,.285],w3=e=>()=>{e=e+1831565813|0;let t=Math.imul(e^e>>>15,1|e);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296},Va=(e,t)=>[e[1]*t[2]-e[2]*t[1],e[2]*t[0]-e[0]*t[2],e[0]*t[1]-e[1]*t[0]],$a=(e,t)=>e[0]*t[0]+e[1]*t[1]+e[2]*t[2],jt=e=>{let t=bi(e[0],e[1],e[2])||1;return[e[0]/t,e[1]/t,e[2]/t]};function ld(e,t){let o=new DataView(t).getUint32(0,!0),n=JSON.parse(new TextDecoder().decode(new Uint8Array(t,4,o))),r=new Uint8Array(n.points*8),a=new Uint8Array(n.chains*8);e.decodeVertexBuffer(r,n.points,8,new Uint8Array(t,4+o,n.a)),e.decodeVertexBuffer(a,n.chains,8,new Uint8Array(t,4+o+n.a,n.b));let i=new Int16Array(r.buffer),s=new Uint16Array(a.buffer),h=[],d=0;for(let v=0;v<n.chains;v++){let c=[];for(let p=0;p<s[v*4];p++,d++)c.push([i[d*4]*S0+vn[0]+1.5,i[d*4+1]*S0+vn[1]+9,i[d*4+2]*S0+vn[2],.001*y3(i[d*4+3]/4096)]);h.push({P:c,row:s[v*4+1],leafy:s[v*4+2]>0,hand:s[v*4+2]-1,lobe:s[v*4+3]})}return{lobes:n.lobes,rows:n.rows,chains:h}}var sa=jt([.84,.242,.485]);function b3(e,t,o,n,r){let a=w3(n*7919+17),i=e.P,s=i.length,h=i[s-1],d=f=>{let l=wi(f*(s-1),s-1.001),b=sd(l);return[0,1,2].map(w=>zn(i[b][w],i[b+1][w],l-b))},v=a()<.5?1:-1,c=jt([(h[0]-t[0])/t[3]**2,(h[1]-t[1])/t[4]**2,(h[2]-t[2])/t[5]**2]),p=zn(.82,1.18,a());for(let f=0;f<3;f++){let l=f>0,b=E0[f][0]+sd(a()*(E0[f][1]-E0[f][0]+1)),w=l?zn(.16,.44,a())+.3*(f-1):.3,E=d(w),x=l?E:d(.7),S=l?h:d(1),y=jt([0,1,2].map(R=>(x[R]-o[R])/o[3])),m=jt([0,1,2].map(R=>y[R]*.7+c[R]*.7)),g=jt([0,1,2].map(R=>m[R]+sa[R]*.22+(R===1?.42:0)+(a()-.5)*.5)),M=jt([0,1,2].map(R=>S[R]-E[R])),_=[0,1,2].map(R=>M[R]*(l?.35:1)+m[R]*.25+(R===1?-.42:0)+(R===0?.16:0)),z=(R=>{let A=$a(R,g);return jt(R.map((D,B)=>D-g[B]*A))})(_),u=Va(g,z),L=l?jt(z.map((R,A)=>R*.55+u[A]*v*(f===1?.85:-.85))):z,T=Va(g,L);for(let R=0;R<b;R++){let A=R===b-1,D=R/(b-1),B=A?0:R%2?1:-1,O=l?(D-.5)*2.1:B*zn(1.02,.52,D),P=l?E.map((I,Z)=>I+L[Z]*.035*a()):d(zn(w,1,D)),W=(a()-.5)*.75,C=gi(O+(a()-.5)*.26),U=gr(O+(a()-.5)*.26),$=jt([0,1,2].map(I=>L[I]*C+T[I]*U+g[I]*(.04+.1*a())+(I===1?-.16:0))),V=[0,1,2].map(I=>g[I]-T[I]*(B*.12+W)+(a()-.5)*.22),H=$a(V,$),N=jt(V.map((I,Z)=>I-$[Z]*H));r({at:P,axis:$,normal:N,long:zn(id[0],id[1],a())*p*(A?1.15:1-.16*M0(D-.45)),wide:zn(.28,.37,a()),seed:a(),bend:zn(.15,.6,a()),fold:zn(.06,.26,a()),out:m,mid:x})}}}var yi=jt([sa[0],sa[1]+.75,sa[2]]),_3=(e,t)=>{let o=9;for(let n of t)o=wi(o,bi((e[0]-n[0])/n[3],(e[1]-n[1])/n[4],(e[2]-n[2])/n[5]));return _i((.9-o)/.34)},S3=(e,t,o)=>{let n=[(e[0]-t[0])/t[3],(e[1]-t[1])/t[4],(e[2]-t[2])/t[5]],r=o?[0,1,2].map(a=>(e[a]-o[a])/o[3]):[0,0,0];return _i($a(n,yi)*.85+$a(r,yi)*.72,-1,1)},k0=jt([-.7,.7,-.1]),E3=(e,t)=>_i($a([0,1,2].map(o=>(e[o]-t[o])/t[o+3]),k0),-1,1),M3=(e,t)=>Ua((t*.5+.5)*255)*4+e,Ln={along:[0,1,.12,.4,.74,.12,.4,.74,.04,.25,.58,.88,.04,.25,.58,.88],across:[0,0,-.62,-1,-.64,.62,1,.64,-.36,-.9,-.9,-.36,.36,.9,.9,.36]};function k3(e,t){let o=[];for(let n of e)if(n.leafy){let r=o[n.hand]||={s:[0,0,0],n:0,tips:[],lobe:t[n.lobe]},a=n.P.at(-1);for(let i=0;i<3;i++)r.s[i]+=a[i];r.n++,r.tips.push(a)}return o.map(n=>{let r=n.s.map(h=>h/n.n),a=n.lobe,i=jt([0,1,2].map(h=>(r[h]-a[h])/a[h+3]**2)),s=.3;for(let h of n.tips)s=ia(s,bi(h[0]-r[0],h[1]-r[1],h[2]-r[2]));return[...r.map((h,d)=>h-i[d]*.22*s-(d===1?.06:0)),s+.06]})}function z3({chains:e,lobes:t,rows:o},n=1){let r=[],a=k3(e,t);e.forEach((b,w)=>{b.leafy&&b3(b,t[b.lobe],a[b.hand],w,E=>{E.seed<=n&&r.push({...E,row:b.row,lobe:t[b.lobe],hand:a[b.hand]})})});let i=r.length,s=on[0],h=Ln.along.length,d=new Float32Array(i*h*3),v=new Int8Array(i*h*4),c=new Uint16Array(i*h*2),p=new Uint16Array(i*h),f=new Uint32Array(i*s.length),l=new Float32Array((o.length+i)*20);return o.forEach((b,w)=>l.set(b,w*20)),r.forEach((b,w)=>{let{at:E,axis:x,normal:S,long:y,wide:m,bend:g,fold:M}=b,_=Va(x,S),k=o.length+w,z=k*20,u=_3(b.mid,t);l.set(o[b.row],z),l.set(E,z+12),l.set(x,z+15),l[z+18]=b.seed,l[z+19]=M3(ia(-1,S3(b.mid,b.lobe,b.hand)-.95*u),ia(-1,E3(b.mid,b.lobe)-.55*u));for(let L=0;L<h;L++){let T=w*h+L,R=Ln.along[L],A=Ln.across[L],D=g*R,B=gi(D),O=gr(D),P=y*m*M0(A),W=Math.sign(A);for(let C=0;C<3;C++)d[T*3+C]=E[C]+y*R*(x[C]*B-S[C]*O*.55)+_[C]*W*P*gi(M)+S[C]*P*gr(M),v[T*4+C]=Ua(_i((S[C]*B+x[C]*O)*.94-_[C]*W*gr(M),-1,1)*127);c[T*2]=Ua((A*.5+.5)*65535),c[T*2+1]=Ua(R*65535),p[T]=k}for(let L=0;L<s.length;L++)f[w*s.length+L]=w*h+s[L]}),{n:i,position:d,normal:v,uv:c,id:p,index:f,table:l}}function L3({chains:e},t=!1){let o=[],n=[],r=[],a=[],i=[],s=[],h=[],d=[],v=0;for(let c of e){let p=c.P[0][3],f=t?p>.1?9:p>.045?6:p>.016?4:3:p>.1?14:p>.045?9:p>.016?6:3,l=t&&c.leafy?[c.P[0],c.P.at(-1)]:c.P,b=l.length,w=null,E=0;for(let x=0;x<b;x++){let S=l[ia(0,x-1)],y=l[wi(b-1,x+1)],m=jt([y[0]-S[0],y[1]-S[1],y[2]-S[2]]);w||(w=M0(m[1])<.9?[0,1,0]:[1,0,0]);let g=jt(Va(m,w)),M=Va(g,m);w=M,x&&(E+=bi(l[x][0]-l[x-1][0],l[x][1]-l[x-1][1],l[x][2]-l[x-1][2]));for(let _=0;_<=f;_++){let k=_/f*2*ad,z=gi(k),u=gr(k),L=l[x][3]*(p>.045?1+.07*gr(3*k+E*1.7)+.05*gr(5*k-E*2.3):1);for(let T=0;T<3;T++){let R=g[T]*z+M[T]*u;o.push(l[x][T]+R*L),n.push(Ua(R*127))}n.push(0),r.push(_/f*2*ad*ia(.05,p)*.97,E*.16),a.push(c.row),i.push(l[x][3]),s.push(36+z*p,9.6+E*1.05+c.row*1.3,u*p)}if(x)for(let _=0;_<f;_++){let k=v+(x-1)*(f+1)+_,z=k+f+1,u=[k,k+1,z,z,k+1,z+1];h.push(...u),p>.02&&d.push(...u)}}v+=b*(f+1)}return{position:Float32Array.from(o),normal:Int8Array.from(n),uv:Float32Array.from(r),id:Uint16Array.from(a),girth:Float32Array.from(i),grain:Float32Array.from(s),near:Uint32Array.from(h),far:Uint32Array.from(d)}}function cd(e,{keep:t,phone:o}){let n=z3(e,t),r=L3(e,o),a=new Ve,i=new Ve,s=(h,d,v,c,p=!1)=>h.setAttribute(d,new we(v,c,p));s(a,"position",r.position,3),s(a,"normal",r.normal,4,!0),s(a,"uv",r.uv,2),s(a,"_tree_id",r.id,1),s(a,"_girth",r.girth,1),s(a,"color",Uint8Array.from({length:r.girth.length*4},(h,d)=>d%4===3?255:Z1[d%4]*255*Q1(r.position[(d>>2)*3+1])),4,!0),s(a,"_grain",r.grain,3),a.setIndex(new we(r.near,1)),s(i,"position",n.position,3),s(i,"normal",n.normal,4,!0),s(i,"uv",n.uv,2,!0),s(i,"_tree_id",n.id,1),i.setIndex(new we(n.index,1));for(let h of[a,i])td(h,"crown",n.table),h.computeBoundingBox(),h.computeBoundingSphere();return{wood:a,leaf:i,far:new we(r.far,1),box:new et(new j(...vn)).union(a.boundingBox).union(i.boundingBox),leaves:n.n}}var z0=e=>`vec3(${e.map(t=>t.toFixed(4))})`,la={full:-.015,phone:-.05,view:-.1},T3=[[.1,10.1,.62],[1.2,9.05,.6],[1.75,10.3,.56],[-.8,9.15,.56],[.85,8,.56]],L0=`float crownPatch(vec3 p){ return clamp(.5+.30*sin(1.15*p.x+.70*p.y+1.3*sin(.80*p.z+.50*p.y))+.30*sin(1.40*p.z-.90*p.y+1.1*sin(.90*p.x+2.)),0.,1.); }
`,fd=L0+`
float crownTurn=0.; vec2 crownFrom=vec2(.8665,.4992);
float crownUnderSun(vec3 sun,float clump,float sky){
  crownTurn=1.-smoothstep(.20,.90,dot(sun,${z0(sa)})); crownFrom=normalize(sun.xz+vec2(1e-4,0.)); if(crownTurn<=0.) return clump;
  vec3 key=normalize(sun+vec3(0.,.75,0.)); vec2 by=vec2(dot(key,${z0(yi)}),dot(key,${z0(k0)}));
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
  ${T3.map(([e,t,o])=>`{ vec2 q=(at-vec2(${e.toFixed(2)},${t.toFixed(2)}))/${o.toFixed(2)}; q=vec2(.82*q.x-.57*q.y,1.5*(.57*q.x+.82*q.y)); best=min(best,dot(q,q)); }`).join(`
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
`,ud=`
vec3 crownTone(vec3 belly,float lit,float patch_){

  vec3 c=mix(mix(vec3(.0050,.0135,.0095),belly,smoothstep(-.90,-.66,lit)),mix(vec3(.050,.106,.043),vec3(.096,.116,.026),smoothstep(-.24,-.10,lit)),smoothstep(-.38,-.24,lit));
  c=mix(c,vec3(.268,.290,.044),smoothstep(-.02,.12,lit));

  float high=lit+.30*(patch_-.5);
  c=mix(c,vec3(.322,.376,.054),smoothstep(.34,.44,high)); c=mix(c,vec3(.462,.444,.060),smoothstep(.70,.80,high)); c=mix(c,vec3(.575,.540,.110),smoothstep(1.02,1.14,high));
  return c*mix(vec3(1.),mix(vec3(.80,.98,1.10),vec3(1.10,1.,.90),patch_),smoothstep(-.10,.20,lit));
}
`;var ca=[2,0,8,3,2,9,4,3,10,1,4,11,0,5,12,5,6,13,6,7,14,7,1,15],md=4.5,dd=2600,Si=ca.reduce((e,t,o)=>{if(o%3||o>=12)return e;let[n,r,a]=ca.slice(o,o+3),i=s=>((s[n]+s[r])/2/s[a]).toFixed(4);return e.push(`${i(Ln.across)},${i(Ln.along)}`),e},[]);function A3(e,t,o,n){let r=e.length/3,a=[],i=new Uint32Array(33),s=o,h=d=>{let v=e[d*3]-t.x,c=e[d*3+1]-t.y,p=e[d*3+2]-t.z;return v*v+c*c+p*p};for(let d=0;d<r;d++){let v=Math.sqrt(h(d))/o;v<1&&i[Math.floor(v*32)+1]++}for(let d=1,v=0;d<33;d++){if(v+i[d]>n){s=o*(d-1+(n-v)/i[d])/32;break}v+=i[d]}for(let d=0;d<r&&a.length<n;d++)h(d)<s*s&&a.push(d);return a.reach=s,a}var T0={value:0},hd=`uniform float uLeafRim;
vec3 leafRim(int id,vec3 p,vec3 at,vec3 axis){
  int c=id&15; if(c<8) return p;
  c&=3; vec2 k=c==0?vec2(${Si[0]}):c==1?vec2(${Si[1]}):c==2?vec2(${Si[2]}):vec2(${Si[3]});
  k=mix(k,vec2(1.),1.-smoothstep(.6,1.,distance(at,cameraPosition)/max(uLeafRim,.01)));
  vec3 v=p-at, a=axis*dot(v,axis); return at+a*k.y+(v-a)*k.x;
}
`;function pd(e,t=T0){let o=e.geometry,n=Ln.along.length,{rows:r,ids:a}=o.userData.treeRows,i=a.count/n,s=new Float32Array(i*3);for(let l=0;l<i;l++){let b=a.getX(l*n)*20+12;for(let w=0;w<3;w++)s[l*3+w]=r[b+w]}let h=new Ve,d=new we(new Uint32Array(dd*ca.length),1);Object.assign(h.attributes,o.attributes),h.userData={...o.userData,dynamic:!0},h.setIndex(d),h.boundingSphere=o.boundingSphere,h.boundingBox=o.boundingBox,h.setDrawRange(0,0);let v=new Ae(h,e.material),c=new j,p=new j(1e6,0,0);v.name="leaf rims",v.visible=!1,v.castShadow=!1,v.receiveShadow=e.receiveShadow,v.renderOrder=e.renderOrder,e.add(v);let f=0;return{mesh:v,update(l){if(e.worldToLocal(c.copy(l.position)),c.distanceTo(h.boundingSphere.center)>h.boundingSphere.radius+md){v.visible=!1,p.x=1e6,t.value=0;return}let b=p.x===1e6;if(c.distanceToSquared(p)<.04){t.value+=(f-t.value)*(f<t.value?1:.1);return}p.copy(c);let w=A3(s,c,md,dd),E=d.array,x=0;for(let S of w)for(let y of ca)E[x++]=S*n+y;f=w.reach-.2,t.value=b?f:Math.min(f,t.value+.1*Math.max(0,f-t.value)),h.setDrawRange(0,x),v.visible=x>0,d.clearUpdateRanges(),d.addUpdateRange(0,x),d.needsUpdate=!0}}}var ja=e=>{let t=String(+e.toFixed(4));return t.includes(".")?t:t+"."},Ka={from:.1,leaves:.78,light:.7,first:.18};var Q4=[[-.37,.78,.5],[-1.12,.98,.48],[-.72,.78,.44]].map(([e,t,o])=>[Math.cos(t)*Math.cos(e),Math.sin(t),Math.cos(t)*Math.sin(e),o]),vd=`float inUnder(){ float hem=8.1-cameraPosition.y; return smoothstep(.10,.21,hem/length(vec3(cameraPosition.x-30.2,hem,cameraPosition.z+3.))); }
`,xd=vd+`
float leafUnder(vec3 at){
  float steep=smoothstep(${ja(Ka.from)},${ja(Ka.leaves)},normalize(at-cameraPosition).y)*inUnder();
  return 1.-.24*steep*(1.-smoothstep(7.5,8.9,at.y));
}
`,gd=`float crownThrough(float thin,float shell,float clump,float sky,float stroke,float r2){ return clamp(.50*thin+.34*shell+.26*clump+.14*sky+.80*(stroke-.5)+.07*(r2-.5)-.02,0.,1.); }
`,yd=vd+`
vec3 crownUnder(vec3 col,float value,float up,float through_,float r1,float r2){
  float in_=inUnder(), steep=smoothstep(${ja(Ka.from)},${ja(Ka.light)},up)*in_;
  vec3 lit=mix(vec3(.0085,.0260,.0165),mix(vec3(.040,.104,.040),vec3(.092,.126,.022),smoothstep(.36,.42,through_)),smoothstep(.22,.30,through_)); lit=mix(lit,vec3(.262,.318,.046),smoothstep(.46,.60,through_))*(.90+.20*r1);
  col=mix(col,max(col,lit),mix(${ja(Ka.first)}*in_,1.,steep)*(1.-smoothstep(.30,.70,value)));
  return mix(col,vec3(.285,.360,.052)*(.86+.28*r2),.88*steep*smoothstep(.42,.80,value));
}
`;var Tn={gold:[[26,72,84],[96,150,60],[200,208,76],[228,210,116]],through:[[196,204,54],[236,206,66]],dusk:[[40,62,92],[50,106,108],[150,104,132]]},Ei={through:[[40,102,34],[146,176,46]],gold:[142,176,48],cool:[40,96,78]},fa={shade:[30,84,74],middle:[92,160,66],lit:[208,214,84],much:[.6,.55],lift:.14},It=e=>{let t=e.map(n=>((n/255+.055)/1.055)**2.4),o=.2126*t[0]+.7152*t[1]+.0722*t[2];return`vec3(${t.map(n=>(n/o).toFixed(4))})`},wd=`varying vec4 vLeafShade, vLeafThrough, vLeafOwn, vLeafLie;
`,R3=`uniform vec3 uCanopyC[6]; uniform vec3 uCanopyR[6]; uniform vec3 uCanopyRight; uniform vec3 uCanopyDepth;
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
`,A0="near=1.-smoothstep(14.,56.,away)",D3=e=>typeof e=="number"?e.toFixed(3):e,R0=(e,t)=>`{
  vec3 at=_leaf_pivot, turned=inverseTransformDirection(normalize(transformedNormal),viewMatrix);
  vec3 sunDir=normalize(mix(vec3(.840,.242,.485),uOilSun,uOilLive)), key=normalize(sunDir+vec3(0.,.6,0.)), way=normalize(at-cameraPosition);
  float seed=_leaf_seed, r1=fract(seed*13.37), r2=fract(seed*47.11+.31), away=distance(at,cameraPosition), ${A0}, against=smoothstep(.30,.88,dot(way,sunDir));

  float both=treeRow(4).w, step_=floor((both+2.)*.25), clump=both-4.*step_, sky=step_/127.5-1.;
  clump=crownUnderSun(sunDir,clump,sky);

  float side=dot(normalize(at-vec3(uTreeC.x,uTreeBase+.72*uTreeH,uTreeC.y)),normalize(sunDir+vec3(0.,.8,0.)));
  float shell=1.,fine=0.,back=0.,skin=0.,skyFace=smoothstep(-.57,.63,turned.y); vec4 paint=textureLod(uGardenBrush,vec2(at.x+.48*at.z,at.y-.31*at.z)*.24,1.);
  if(near>0.||against>0.) shell=pow(canopyTransmission(at,sunDir),.7);
  if(near>0.) {
    float facing=clamp(dot(turned,key)*.5+.5,0.,1.);
    fine=near*(.40*(facing-.5)+.24*(shell-.5)+.12*(skyFace-.5)+.10*(paint.r-.5)+.07*(r1-.5)+.13*smoothstep(.20,.62,way.y)+(${D3(e)})+(.26*near*near-.10)*crownTurn);
    back=near*smoothstep(.02,.50,dot(turned,way)); skin=canopySkin(at)*skyFace*skyFace*(.3+1.4*r1);
  }
  vLeafShade=vec4(crownBelly(at,side,clump,sky,r2),crownLit(at,side,clump,r2,fine));
  float thin=way.y>-.2||against>0.?crownThin(at,way):0.;
  vLeafThrough=vec4(near>0.&&way.y>-.2?min(crownThrough(thin,shell,clump,sky,paint.r,r2),1.-.58*crownHold(at)):0.,way.y,clamp(smoothstep(-.10,1.02,thin)+.42*(paint.r-.5)+.30*(r2-.5)+.36*clump,0.,1.),against);
  vLeafOwn=vec4(uv.x*2.-1.,uv.y,.5+seed+2.*crownFound(at,r1)+4.*floor(crownPatch(at)*15.99),treeGust(at,0.));
  vLeafLie=vec4(back,near,skin,1.);
${t?`  if(away<80.) vLeafLie.w=pointShadeFast(vShCoord.xyz/vShCoord.w);      // (past it the painting has it)
`:""}}
`,B3=e=>`{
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


  if(uLeafGold>0.) { vec3 gold=mix(mix(${It(Tn.gold[0])},${It(Tn.gold[1])},smoothstep(.04,.12,level)),${It(Tn.gold[2])},smoothstep(.13,.26,level)); gold=mix(gold,${It(Tn.gold[3])},smoothstep(.30,.48,level)); col=mix(col,level*gold*(1.+.10*smoothstep(.12,.30,level)),uLeafGold*.85); }


  if(uLeafGold>0.&&vLeafThrough.w>0.) { float thin_=vLeafThrough.z; col=mix(col,level*mix(${It(Tn.through[0])},${It(Tn.through[1])},smoothstep(.55,.95,thin_))*(1.+.30*smoothstep(.45,.95,thin_)),uLeafGold*vLeafThrough.w*smoothstep(.10,.24,level)*smoothstep(.25,.70,thin_)*.85); }

  if(uLeafDusk>0.) { float dl=.008+.94*level; vec3 blue=mix(${It(Tn.dusk[0])},${It(Tn.dusk[1])},smoothstep(.02,.10,level)); blue=mix(blue,${It(Tn.dusk[2])},.35*step(.89,r1)*smoothstep(.05,.14,level)); col=mix(col,dl*blue,uLeafDusk*.92); }

  if(uLeafDay>0.) { float l=dot(col,vec3(.2126,.7152,.0722)); vec3 film=mix(mix(${It(fa.shade)},${It(fa.middle)},smoothstep(.055,.13,l)),${It(fa.lit)},smoothstep(.16,.30,l)); col=mix(col,l*film,uLeafDay*mix(${fa.much[0].toFixed(2)},${fa.much[1].toFixed(2)},smoothstep(.07,.20,l)))*(1.+${fa.lift.toFixed(2)}*uLeafDay*smoothstep(.10,.28,l)); }


  float up_=smoothstep(.25,.55,vLeafThrough.y)*max(uLeafDay,uLeafGold);
  if(up_>0.) { float l=dot(col,vec3(.2126,.7152,.0722)), stack=1.-vLeafThrough.z; vec3 clear=mix(${It(Ei.through[1])},${It(Ei.gold)},uLeafGold);
    vec3 through=mix(${It(Ei.through[0])},clear,smoothstep(.08,.22,l))*l*(1.-.24*smoothstep(.18,.40,l))*(1.-.36*stack*smoothstep(.06,.16,l))*(1.-.34*line-.20*veins);
    col=mix(col,mix(${It(Ei.cool)}*l*1.06,through,smoothstep(.05,.13,l)),up_*mix(.88,.60,uLeafGold)); }
  outgoingLight=col;
}
`;function bd(e,{volume:t,sun:o,live:n,points:r,read:a,asked:i}){Object.assign(e.uniforms,{uLeafRim:T0,uLeafDusk:Rt,uLeafGold:Vs,uLeafDay:Us,uOilSun:o,uOilLive:n,uCanopyC:t.centers,uCanopyR:t.radii,uCanopyRight:t.right,uCanopyDepth:t.depth}),e.vertexShader=(r?`#define SHADE_AT_POINTS
`:"")+`uniform vec3 uOilSun; uniform float uOilLive; uniform sampler2D uGardenBrush;
`+wd+R3+fd+xd+gd+hd+(r?i:"")+e.vertexShader.replace("1.06 * uLeafScale *",()=>"1.06 * uLeafScale * leafUnder(_leaf_pivot) *").replace("(wpos-_leaf_pivot)",()=>"(leafRim(gl_VertexID,wpos,_leaf_pivot,_leaf_axis)-_leaf_pivot)").replace("#include <project_vertex>",()=>R0(r?la.phone:la.full,r)+`
#include <project_vertex>`),e.fragmentShader=(r?"":`#define LEAF_NEAR
`)+`uniform float uLeafDusk, uLeafGold, uLeafDay;
`+(r?"":a)+wd+ud+yd+e.fragmentShader.replace("#include <opaque_fragment>",()=>B3(r)+`
#include <opaque_fragment>`)}var Kt=512,N3={oak:{ground:"92,79,70",tones:["52,42,36","72,60,52","92,79,70","116,101,89","134,117,103","106,95,92","120,95,72"],knots:[[104,98,15],[432,268,12],[72,384,10]],cracks:[[330,44,300],[390,118,190],[250,168,250],[110,282,240],[330,414,260]]},timber:{ground:"165,140,101",tones:["138,117,83","153,130,93","165,140,101","173,147,107","157,136,99","180,153,112","146,127,92"],knots:[],cracks:[],worn:46,bare:["212,168,121","198,156,112","224,184,138","118,96,68"]}},H3=[[150,150,330,7,15,.3],[560,90,250,2,4.5,.42],[1700,40,170,.6,1.5,.55]],_d=e=>e-Kt*Math.round(e/Kt);function W3(e,t){let{ground:o,tones:n,knots:r,cracks:a,worn:i=0,bare:s}=N3[t],h=756,d=()=>(h=Math.imul(h,1664525)+1013904223>>>0)/4294967296,v=(f,l)=>f+(l-f)*d(),c=(f,l)=>{let b=l;for(let[w,E,x]of r){let S=_d(f-w)/(x*3.4),y=_d(l-E);b+=Math.sign(y||1)*x*1.05*Math.exp(-S*S)*Math.exp(-Math.abs(y)/(x*1.7))}return b},p=(f,l,b)=>{for(let w of[-Kt,0,Kt])for(let E of[-Kt,0,Kt])if(!(f.every(([x,S])=>x+w<-20||S+E<-20)||f.every(([x])=>x+w>Kt+20)||f.every(([,x])=>x+E>Kt+20))){e.beginPath(),f.forEach(([x,S],y)=>e.lineTo(x+w,S+E-l(y)/2));for(let x=f.length-1;x>=0;x--)e.lineTo(f[x][0]+w,f[x][1]+E+l(x)/2*b);e.fill()}};e.fillStyle=`rgb(${o})`,e.fillRect(0,0,Kt,Kt);for(let[f,l,b,w,E,x]of H3)for(let S=0;S<f;S++){let y=d()*Kt,m=d()*Kt,g=v(l,b),M=v(w,E),_=(d()-.5)*5,k=9;e.fillStyle=`rgba(${n[Math.floor(d()*n.length)]},${(x*v(.55,1)).toFixed(2)})`,p(Array.from({length:k+1},(z,u)=>{let L=y+(u/k-.5)*g;return[L,c(L,m+_*(u/k-.5))]}),z=>M*Math.sin(Math.PI*(.06+.88*z/k))**.6,1)}for(let f=0;f<i;f++){let l=d()*Kt,b=d()*Kt,w=v(40,120),E=v(3,14);for(let x=0;x<26;x++){let S=d()+d()-1,y=d()+d()-1,m=v(10,62)*(1-.5*Math.abs(y)),g=v(.5,1.7),M=l+S*w,_=b+y*E;e.fillStyle=`rgba(${s[Math.floor(d()*s.length)]},${v(.35,.8).toFixed(2)})`,p(Array.from({length:6},(k,z)=>[M+(z/5-.5)*m,_+(d()-.5)*.7]),k=>g*Math.sin(Math.PI*(.08+.84*k/5)),1)}}for(let[f,l,b]of r)for(let w=5;w>0;w--)e.fillStyle=w>1?"rgba(52,41,35,.26)":"rgba(38,30,26,.6)",e.beginPath(),e.ellipse(f+w*.4,l,b*w*.22,b*w*.135,.06,0,7),e.fill();e.fillStyle="rgba(34,27,24,.86)";for(let[f,l,b]of a){let w=0,E=26,x=Array.from({length:E+1},(y,m)=>{let g=f+(m/E-.5)*b;return d()<.34&&(w+=(d()-.5)*3.4),[g,c(g,l+w+(m/E-.5)*9)]}),S=x.map((y,m)=>Math.max(.35,Math.sin(Math.PI*m/E)*v(.8,2.5)));p(x,y=>S[y],1)}}var D0={};function Sd(e){if(D0[e])return D0[e];let t=document.createElement("canvas");t.width=t.height=Kt,W3(t.getContext("2d"),e);let o=D0[e]=new Kf(t);return o.name="painted "+e,o.wrapS=o.wrapT=Af,o.colorSpace=Lo,o}var He={keep:.8,least:.4,own:1.14,near:17,far:26,middle:[30.5,9.6,-3],round:[8,13],deep:[4.2,2.2],grown:.08,edge:[.03,.2],clear:[.07,.19]},P3=[...on[0],...ca],O3=[0,9,13,9,14,13,9,10,14,10,15,14,10,11,15,11,1,15],C3=[P3,O3,on[1],on[2]],Xa=12,so=256,Mt=e=>{let t=String(e);return t.includes(".")?t:t+"."},B0=e=>{let t=e>>2,o=t%(so/2)*2+(e&1);return(Math.floor(t/(so/2))*2+(e>>1&1))*so+o},F3=`ivec2(((i>>2)%${so/2})*2+(i&1),((i>>2)/${so/2})*2+((i>>1)&1))`,Ya=(e,t,o)=>{let n=Math.min(Math.max((o-e)/(t-e),0),1);return n*n*(3-2*n)},I3=`uniform vec3 uLeafView;
float leafSize(vec3 at,float seed,vec3 eye){
  float share=mix(uLeafView.x,${Mt(He.least)},smoothstep(uLeafView.y,uLeafView.z,distance(at,eye))), more=(share-${Mt(He.least)})/${Mt(+(He.keep-He.least).toFixed(3))};
  return mix(uLeafScale,${Mt(He.own)},more)*(seed<${Mt(He.least)}?1.:clamp((share-seed)/${Mt(He.grown)},0.,1.));
}
`;function q3(e){let t=Math.max(e-4.6,1.5)+He.deep[0];return{near:He.keep+(He.least-He.keep)*Ya(He.near,He.far,e),from:t,to:t+He.deep[1]}}var G3=(e,t)=>e.replace(/^[ \t]*#include <(?!common>)[^>]*>/gm,"").replace("#include <common>",()=>If.common).replace(/\b(attribute|varying) /g,"")+I3+`
layout(location=0) out highp vec4 A; layout(location=1) out highp vec4 B; layout(location=2) out highp vec4 C; layout(location=3) out highp vec4 D;
uniform sampler2D uLeafRest, uLeafWanted; uniform vec3 uLeafEye; uniform float uLeafFirst;
#define cameraPosition uLeafEye
#define inverseTransformDirection(v,m) (v)
void main(){
  ivec2 c=ivec2(gl_FragCoord.xy);

  if(texelFetch(uLeafWanted,c,0).r<.5){ A=B=C=D=vec4(0.); return; }
  _tree_id=uLeafFirst+float(((c.y>>1)*${so/2}+(c.x>>1))*4+(c.y&1)*2+(c.x&1)); vec2 uv=vec2(.5); vec4 rest=texelFetch(uLeafRest,c,0);
  vec3 pivot=_leaf_pivot, anchor=treeAnchor(pivot); mat3 m=trunkRotation(anchor.y)*boughRotation()*shootRotation()*leafMotion(); vec3 now=moveTrunk(moveBranch(pivot),anchor), transformedNormal=m*rest.xyz;
  float w=.5*sqrt(max(.04,1.+m[0][0]+m[1][1]+m[2][2])), size=1.06*leafSize(pivot,_leaf_seed,uLeafEye)*leafUnder(pivot);

  float front=(mix(uLeafView.x,${Mt(He.least)},smoothstep(uLeafView.y,uLeafView.z,distance(pivot,uLeafEye)))-${Mt(He.least)})/${Mt(+(He.keep-He.least).toFixed(3))};
  size*=mix(1.,smoothstep(${He.edge.map(Mt)},abs(dot(rest.xyz,normalize(uLeafEye-pivot)))),front);

  float half_=(uLeafView.x-${Mt(He.least)})/${Mt(+(He.keep-He.least).toFixed(3))}, off=4.*half_*(1.-half_)*step(fract(_leaf_seed*91.7),${Mt(He.clear[0])})*smoothstep(.45,.8,canopySkin(pivot));
  now+=off*${Mt(He.clear[1])}*(.5+fract(_leaf_seed*37.3))*normalize(pivot-vec3(${He.middle.map(Mt)}));
  vShCoord=uShMatrix*vec4(now+m*normalize(_leaf_axis)*.12,1.);
${R0(t,!0).replace(/^\{/,"").replace(/\}\s*$/,"")}
  A=vec4(vec3(m[1][2]-m[2][1],m[2][0]-m[0][2],m[0][1]-m[1][0])/(4.*w),w)*sqrt(size); B=vec4(now-pivot,vLeafLie.w); C=vLeafShade;
  D=vec4(vLeafThrough.x,mod(vLeafOwn.z,4.)>2.?-1.-vLeafThrough.z:vLeafThrough.z,vLeafLie.x,floor(clamp(vLeafOwn.w,0.,1.)*63.)+min(vLeafLie.z*.5,.98));
}
`,U3=`#include <common>
#include <fog_pars_vertex>
attribute float _tree_id; varying vec4 vLeafShade, vLeafThrough, vLeafOwn, vLeafLie;
uniform highp sampler2D uLeafRest, uLeafSeat, uLeafA, uLeafB, uLeafC, uLeafD; uniform float uLeafFirst, uOilLive; uniform vec3 uOilSun;
${L0}void main(){
  int i=int(_tree_id-uLeafFirst+.5); ivec2 c=${F3}; vec4 seat=texelFetch(uLeafSeat,c,0), a=texelFetch(uLeafA,c,0), b=texelFetch(uLeafB,c,0), d=texelFetch(uLeafD,c,0);
  vec3 v=position-seat.xyz, to=seat.xyz-cameraPosition; float away=length(to), ${A0}, found=step(d.y,-.5); to/=away;
  vec3 transformed=seat.xyz+b.xyz+v*(a.w*a.w-dot(a.xyz,a.xyz))+2.*(a.xyz*dot(a.xyz,v)+a.w*cross(a.xyz,v));
  vLeafShade=texelFetch(uLeafC,c,0); vLeafThrough=vec4(d.x,to.y,found>.5?-1.-d.y:d.y,smoothstep(.30,.88,dot(to,normalize(mix(vec3(.840,.242,.485),uOilSun,uOilLive)))));
  vLeafOwn=vec4(uv.x*2.-1.,uv.y,.5+seat.w+2.*found+4.*floor(crownPatch(seat.xyz)*15.99),floor(d.w)/63.); vLeafLie=vec4(d.z,near,2.*fract(d.w),b.w);
  vec4 mvPosition=modelViewMatrix*vec4(transformed,1.); gl_Position=projectionMatrix*mvPosition;
  #include <fog_vertex>
}
`,Ed=(e,t,o)=>{let n=new Do(e,t,o,dn,Hs);return n.magFilter=n.minFilter=zo,n.needsUpdate=!0,n},N0=new WeakMap;function H0(e){if(N0.has(e))return N0.get(e);let t=V3(e.getContext());return N0.set(e,t),t}function V3(e){if(!(e.getExtension("EXT_color_buffer_float")||e.getExtension("EXT_color_buffer_half_float"))||e.getParameter(e.MAX_DRAW_BUFFERS)<4)return!1;let t=e.getParameter(e.FRAMEBUFFER_BINDING),o=e.getParameter(e.TEXTURE_BINDING_2D),n=e.createFramebuffer(),r=[];e.bindFramebuffer(e.FRAMEBUFFER,n);for(let i=0;i<4;i++){let s=e.createTexture();r.push(s),e.bindTexture(e.TEXTURE_2D,s),e.texStorage2D(e.TEXTURE_2D,1,e.RGBA16F,4,4),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+i,e.TEXTURE_2D,s,0)}let a=e.checkFramebufferStatus(e.FRAMEBUFFER)===e.FRAMEBUFFER_COMPLETE;e.bindFramebuffer(e.FRAMEBUFFER,t),e.bindTexture(e.TEXTURE_2D,o),e.deleteFramebuffer(n);for(let i of r)e.deleteTexture(i);return a}function Md(e){let t=Ln.along.length,o=e.geometry,{rows:n,ids:r}=o.userData.treeRows,a=r.count/t,i=r.getX(0),s=2*Math.ceil(a/(2*so)),h=new Float32Array(a*4),d=new Float32Array(so*s*4),v=new Float32Array(so*s*4),c=Math.ceil(a/Xa),p=new Float32Array(c*4),f=o.attributes.normal;for(let I=0;I<a;I++){let Z=(i+I)*20+12,re=Math.hypot(f.getX(I*t),f.getY(I*t),f.getZ(I*t))||1,ee=[n[Z],n[Z+1],n[Z+2],n[Z+6]];h.set(ee,I*4),d.set(ee,B0(I)*4),v.set([f.getX(I*t)/re,f.getY(I*t)/re,f.getZ(I*t)/re,0],B0(I)*4)}for(let I=0;I<c;I++){let Z=I*Xa,re=Math.min(a,Z+Xa),ee=[0,0,0],ne=0;for(let Y=Z;Y<re;Y++)for(let J=0;J<3;J++)ee[J]+=h[Y*4+J]/(re-Z);for(let Y=Z;Y<re;Y++)ne=Math.max(ne,Math.hypot(h[Y*4]-ee[0],h[Y*4+1]-ee[1],h[Y*4+2]-ee[2]));p.set([...ee,ne+.45],I*4)}let l=new Uint8Array(so*s).fill(255),b=new Do(l,so,s,Df,Zo);b.needsUpdate=!0;let w=new Ve,E=new we(new Uint32Array(a*30),1);for(let I of["position","uv","_tree_id"])w.setAttribute(I,o.attributes[I]);w.setIndex(E),w.userData.dynamic=!0,w.boundingSphere=o.boundingSphere,w.boundingBox=o.boundingBox,w.setDrawRange(0,0);let x=new hn(so,s,{count:4,type:Qo,format:dn,minFilter:zo,magFilter:zo,depthBuffer:!1}),[S,y,m,g]=x.textures,M={uLeafRest:{value:Ed(v,so,s)},uLeafSeat:{value:Ed(d,so,s)},uLeafWanted:{value:b},uLeafFirst:{value:i},uLeafA:{value:S},uLeafB:{value:y},uLeafC:{value:m},uLeafD:{value:g},uLeafEye:{value:new j},uLeafView:{value:new j}},_=e.material.clone(),k=new Ro,z=new Cf,u=new Ae(new Ao(2,2));u.frustumCulled=!1,k.add(u);let L=null,T=!1;_.name="crown view",_.customProgramCacheKey=()=>"crown-view",_.onBeforeCompile=(I,Z)=>{e.material.onBeforeCompile(I,Z);let re=I.vertexShader.slice(0,I.vertexShader.indexOf("void main() {"));Object.assign(I.uniforms,M),L||=new Et({glslVersion:Aa,uniforms:I.uniforms,vertexShader:"void main(){ gl_Position=vec4(position.xy,0.,1.); }",fragmentShader:G3(re,`mix(${Mt(la.phone)},${Mt(la.view)},(uLeafView.x-${Mt(He.least)})/${Mt(+(He.keep-He.least).toFixed(3))})`),depthTest:!1,depthWrite:!1,blending:Ef}),u.material=L,I.vertexShader=U3,I.fragmentShader=`#define LEAF_NEAR
`+I.fragmentShader};let R=new Ae(w,_);R.name="crown view",R.visible=!1,R.castShadow=!1,R.renderOrder=e.renderOrder,e.add(R);let A=new j,D=new j(1e6,0,0),B=new j,O=new j,P=new Float32Array(c),W=new Uint32Array(c),C=new Uint32Array(66),U=new ot,$=new Me,V={mesh:R,paper:x,uniforms:M,on:!1,leaves:0,built:0,update:N};function H(I){if(!L)return;let Z=I.getRenderTarget(),re=I.autoClear;I.getViewport(U),I.getSize($),I.autoClear=!1;try{I.setRenderTarget(x),I.render(k,z),T=!0}finally{I.setRenderTarget(Z),I.autoClear=re}}function N(I,Z){e.worldToLocal(A.copy(I.position));let[re,ee,ne]=He.middle,Y=Math.hypot(A.x-re,A.y-ee,A.z-ne),J=q3(Y);if(V.on=!!L&&Y<He.far,M.uLeafEye.value.copy(A),M.uLeafView.value.set(J.near,J.from,J.to),T||H(Z),!V.on)return D.x=1e6,!1;I.getWorldDirection(B);let le=I.projectionMatrix.elements,Q=le[5]+7*le[0];if(A.distanceToSquared(D)<.06&&B.dot(O)>.9962&&Q===V.lens)return V.leaves&&H(Z),!0;D.copy(A),O.copy(B),V.lens=Q,V.built++,I.updateMatrixWorld();let oe=I.matrixWorldInverse.elements,te=[le[0],le[5]].map(ae=>{let ce=Math.min(Math.atan(1/ae)+.157,1.5);return[Math.cos(ce),Math.sin(ce)]}),X=Math.max(Y-6.5,0),ie=64/13,he=0;C.fill(0);for(let ae=0;ae<c;ae++){let ce=p[ae*4],ke=p[ae*4+1],ye=p[ae*4+2],Oe=p[ae*4+3],Te=Math.hypot(ce-A.x,ke-A.y,ye-A.z);if(P[ae]=-1,Te>Oe+1.2){let _e=Math.abs(oe[0]*ce+oe[4]*ke+oe[8]*ye+oe[12]),Ee=Math.abs(oe[1]*ce+oe[5]*ke+oe[9]*ye+oe[13]),tt=-(oe[2]*ce+oe[6]*ke+oe[10]*ye+oe[14]);if(_e*te[0][0]-tt*te[0][1]>Oe||Ee*te[1][0]-tt*te[1][1]>Oe)continue}let Be=Math.min(63,Math.max(0,(Te-X)*ie|0));P[ae]=Be,C[Be+1]++}for(let ae=0;ae<64;ae++)C[ae+1]+=C[ae];let pe=C[64];for(let ae=0;ae<c;ae++)P[ae]>=0&&(W[C[P[ae]]++]=ae);let me=E.array,K=Ya(20,He.far-.5,Y);V.leaves=0,l.fill(0),b.needsUpdate=!0;for(let ae=0;ae<pe;ae++)for(let ce=W[ae]*Xa,ke=Math.min(a,ce+Xa);ce<ke;ce++){let ye=h[ce*4+3];if(ye>J.near+.03)continue;let Oe=h[ce*4]-A.x,Te=h[ce*4+1]-A.y,Be=h[ce*4+2]-A.z,_e=Math.sqrt(Oe*Oe+Te*Te+Be*Be),Ee=J.near+(He.least-J.near)*Ya(J.from,J.to,_e-.3);if(ye>Ee+.012)continue;let tt=_e+(Y-_e)*K,$e=ye/Ee,Ye=Ya(14,21,tt)+Ya(18,30,tt),Ut=Ye>$e?Ye-1>$e?3:2:_e<He.round[0]+(He.round[1]-He.round[0])*$e?0:1;if(Ut===3&&$e>b0&&K>.5)continue;let _t=C3[Ut],Pt=ce*t;for(let Ot=0;Ot<_t.length;Ot++)me[he++]=Pt+_t[Ot];l[B0(ce)]=255,V.leaves++}return w.setDrawRange(0,he),E.clearUpdateRanges(),E.addUpdateRange(0,he),E.needsUpdate=!0,V.leaves&&H(Z),!0}return V}var kd=`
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
`;var{sin:zd,cos:W0,tan:P0,abs:O0,min:Za,max:Ld}=Math,Pe=(e,t,o)=>new j(e,t,o),Zn=.3176,Qa=[[.0149,.0735],[.1634,.0662],[.3711,.1197]].map(([e,t])=>({y:-.1575,z:e,w:t,t:.0605,l:1.0776})),Td=[{y:.673,z:-.39,w:.1425,t:.04},{y:.362,z:-.289,w:.1375,t:.039},{y:.106,z:-.208,w:.098,t:.0375}].map((e,t)=>({...e,l:1.063-.004*t})),Ht={x:.8797,w:.065,t:.0665,z0:-.237,y:[-.296,.8125]},Xt={x:.858,w:.051,y:-.2602,t:.0423,z:[-.15,.47]},lt={x:.8925,w:.057,t:.0605,top:-.226,foot:-.839,z:[[-.0075,-.373],[.313,.373]],from:-.3},Yt={x:.8945,w:.0355,y:-.6145,t:.0585,z:[-.135,.44]},$3=90,j3=xn;function Ad(e=Pe(1,1,1),t=!1,o=()=>lt.foot,n=null){let{piece:r,laid:a,iron:i,bolt:s,mesh:h}=Kr(e,t,$3),d=["","seat0","seat1","seat2","slat0","slat1","slat2","upright0","upright1","rail0","rail1","leg0","leg1","leg2","leg3","stretcher0","stretcher1"],v=(E,x,S,y,m,g,M)=>n?.[d[E]]?a(E,x,S,y,n[d[E]],m,g,M):r(E,x,S,y,m,g,M),c=Pe(1,0,0),p=Pe(0,W0(Zn),-zd(Zn));Qa.forEach((E,x)=>v(1+x,Pe(-E.l+.004*x,E.y,E.z),Pe(E.l-.003*x,E.y,E.z),Pe(0,0,1),E.w,E.t,{r:.014,rows:26,dark:(S,y,m,g)=>{let M=g>.3?x<2:g<-.3?x>0:!1,_=(y+E.t)/(2*E.t);return(M?1-.72*Za(1,_*1.8):1)*(y>0?.72:1)}})),Td.forEach((E,x)=>v(4+x,Pe(-E.l,E.y,E.z),Pe(E.l,E.y,E.z),p,E.w,E.t,{r:.014,rows:x?26:46,dark:(S,y,m,g)=>g<-.3&&x<2?.62:g>.3&&x>0?.8:1}));for(let E of[-1,1]){let x=P0(Zn),S=y=>Pe(E*Ht.x,y,Ht.z0-x*1.013*y);v(E>0?7:8,S(Ht.y[0]),S(Ht.y[1]),c,Ht.w,Ht.t,{rows:14,r:.013,dark:(y,m,g,M,_)=>((Ht.y[0]+Ht.y[1])/2+g*W0(Zn)<-.1?.72:1)*(_<-.3||_>.3?1:.94)}),v(E>0?9:10,Pe(E*Xt.x,Xt.y,Xt.z[0]),Pe(E*Xt.x,Xt.y,Xt.z[1]),c,Xt.w,Xt.t,{rows:8,dark:()=>.62}),lt.z.forEach(([y,m],g)=>{let M=u=>Pe(E*lt.x,u,y+m*(lt.from-u)),_=()=>{let u=lt.foot;for(let L=0;L<4;L++)u=Ld(lt.foot-.6,Za(lt.foot,o(E*lt.x,y+m*(lt.from-u))-.05));return u},k=_(),z=M(lt.top).distanceTo(M(k))/2;v(11+g*2+(E>0?0:1),M(lt.top),M(k),c,lt.w,lt.t,{rows:8,r:.013,dark:(u,L,T)=>.66+.34*Za(1,(T+z)/.1)})}),v(E>0?15:16,Pe(E*Yt.x,Yt.y,Yt.z[0]),Pe(E*Yt.x,Yt.y,Yt.z[1]),c,Yt.w,Yt.t,{rows:7,r:.01,caps:[0,0],dark:(y,m,g)=>O0(g)>.3?.6+.34*Za(1,Ld(0,(O0(g)-.342+.373*m)/.01)):.7+.3*Za(1,(.2875-O0(g)-.055)/.05)})}let f=(E,x,S,y=0)=>{if(!n?.bolt)return s(E,x,S);i(E,x,S,n.bolt),y&&i(E.clone().addScaledVector(x,-y),x.clone().negate(),S+40,n.nut)},l=0,b=Pe(0,zd(Zn),W0(Zn));for(let E of[-1,1]){for(let[x,S]of[[0,[0]],[1,[0]],[2,[-.048,.046]]])for(let y of S)f(Pe(E*(.872+.006*j3(l)),Qa[x].y+Qa[x].t-4e-4,Qa[x].z+y),Pe(0,1,0),l++,2*Qa[x].t+2*Xt.t-8e-4);Td.forEach((x,S)=>{for(let y of S<2?[-.055,.055]:[0]){let m=Pe(E*Ht.x,x.y,x.z).addScaledVector(p,y).addScaledVector(b,x.t-4e-4),g=Pe(E*Ht.x,m.y,Ht.z0-P0(Zn)*1.013*m.y);f(m,b,l++,Ht.t-g.sub(m).dot(b))}});for(let x of[-.288])for(let[S,y]of lt.z)f(Pe(E*(lt.x+lt.w-4e-4),x,S+y*(lt.from-x)),Pe(E,0,0),l++,lt.x+lt.w-Xt.x+Xt.w-8e-4);if(n)f(Pe(E*(Ht.x+Ht.w-4e-4),Xt.y,Ht.z0-P0(Zn)*1.013*Xt.y),Pe(E,0,0),l++,Ht.x+Ht.w-Xt.x+Xt.w-8e-4);else for(let x of[-.119,.426])f(Pe(E*(lt.x+lt.w-4e-4),Yt.y,x),Pe(E,0,0),l++)}n?.peg&&Y3(n,a);let w=h();return w.computeBoundingSphere(),w.boundingBox=new et(Pe(-1.081,-.841,-.567),Pe(1.08,.839,.564)).applyMatrix4(new Le().makeScale(1/e.x,1/e.y,1/e.z)),w}var K3=17,X3=21;function Y3(e,t){let o=0,n=(Yt.z[0]+Yt.z[1])/2,r=e.stretcher0.marks.tenon;for(let a of[-1,1])lt.z.forEach(([i,s],h)=>{let d=Pe(a*lt.x,Yt.y,i+s*(lt.from-Yt.y)),v=Pe(0,-1,s).normalize(),c=Pe(0,0,h?1:-1),p=e.peg.hl;t(K3+o,d.clone().add(Pe(-p,0,0)),d.clone().add(Pe(p,0,0)),Pe(0,1,0),e.peg,.0112,.0112,{dark:(E,x)=>Math.hypot(E,x)>.0088?.55:.94});let f=Pe(a*Yt.x,Yt.y,n+r[h]),l=e.wedge.hl,b=Pe(1,0,0).cross(v).normalize(),w=f.clone().addScaledVector(b.dot(c)>0?b:b.negate(),.0015-.0075);t(X3+o,w.clone().addScaledVector(v,-l),w.clone().addScaledVector(v,l),Pe(1,0,0),e.wedge,.0021,.0075,{dark:()=>.8}),o++})}var Rd=Xr+`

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
`;function Dd(e,t,o,n,r){e.onBeforeCompile=a=>{Object.assign(a.uniforms,{uBenchSun:t,uBenchLive:r,uShMatrix:o.matrix,uShMap:o.map,uShNear:o.near,uShSize:o.size,uShOn:o.on,uShLite:o.lite}),a.vertexShader=`uniform mat4 uShMatrix; uniform vec3 uBenchSun; uniform float uBenchLive; attribute vec4 oak, oakHalf; varying vec3 vBenchNormal; varying vec4 vShCoord, vOak, vOakHalf;
`+a.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
      vBenchNormal=inverseTransformDirection(normalize(normalMatrix*normal),viewMatrix);
      vOak=oak; vOakHalf=oakHalf;
      vec3 benchWorld=(modelMatrix*vec4(position,1.)).xyz;

      float skim=1.-clamp(dot(vBenchNormal,normalize(mix(vec3(.840,.242,.485),uBenchSun,uBenchLive))),0.,1.);
      vShCoord=uShMatrix*vec4(benchWorld+vBenchNormal*mix(.015,.055,skim),1.);`),a.fragmentShader=`uniform vec3 uBenchSun; uniform float uBenchLive; varying vec3 vBenchNormal; varying vec4 vOak, vOakHalf;
`+Rd+n+a.fragmentShader.replace("#include <opaque_fragment>",`
      vec3 key=normalize(mix(vec3(.840,.242,.485),uBenchSun,uBenchLive));
      float facing=sceneFacing(vBenchNormal,key);
      shFaces=facing; float visibility=mix(1.,meadowShadow(),uBenchLive);
      float sunlight=facing*visibility;
      vec3 wood=benchOak(vOak,vOakHalf,vBenchNormal,smoothstep(.08,.78,sunlight));

      vec3 around=mix(vec3(.88,.96,.70),vec3(1.38,1.56,1.80),smoothstep(-.6,1.,vBenchNormal.y));
      outgoingLight=wood*mix(.60*around,vec3(1.48),pow(sunlight,1.12))*sceneShadowContrast(sunlight);
      outgoingLight=mix(outgoingLight,vec3(.46,.315,.175)*mix(.50,1.12,max(sunlight,.55*visibility)),.72*benchEdge(vOak,vOakHalf));
      #include <opaque_fragment>`)},e.customProgramCacheKey=()=>"bench-oak-laid"}var Z3={desk:"8d1b91e0",light:"3a88e2ae"};function Q3(e,t){let o=new DataView(t).getUint32(0,!0),n=JSON.parse(new TextDecoder().decode(new Uint8Array(t,4,o))),r=([i,s])=>new Uint8Array(t,4+o+i,s),a={};for(let[i,s]of Object.entries(n)){let h=new Uint8Array(s.count*8);e.decodeVertexBuffer(h,s.count,8,r(s.at[0]));let d=new Uint16Array(h.buffer),v=new Uint8Array(s.count*4);e.decodeVertexBuffer(v,s.count,4,r(s.at[1]));let c=new Int8Array(v.buffer),p=new Uint8Array(s.tris*6);e.decodeIndexBuffer(p,s.tris*3,2,r(s.at[2]));let f=new Float32Array(s.count*3),l=new Float32Array(s.count*3),b=new Float32Array(s.count);for(let w=0;w<s.count;w++){for(let E=0;E<3;E++)f[w*3+E]=s.box[E][0]+d[w*4+E]/65535*s.box[E][1],l[w*3+E]=c[w*4+E]/127;b[w]=d[w*4+3]/65535*s.far}a[i]={pos:f,nor:l,end:b,index:new Uint16Array(p.buffer),hl:s.hl,marks:s.marks||{},tris:s.tris}}return a}function Bd(e,t="./"){let o=e?"bench-light.bin":"bench.bin",n=Z3[e?"light":"desk"];return(async()=>{let{MeshoptDecoder:r}=await Re(()=>import("./meshopt_decoder.module-4EC74L3S.js"),"the bench's reader",In),a=typeof WebAssembly=="object"&&r.supported?r:(await Re(()=>import("./meshopt_decoder_reference.module-4HGMMLP2.js"),"the bench's reader",In)).MeshoptDecoder,i=await Re(()=>fetch(`${t}${o}?v=${n}`).then(s=>{if(!s.ok)throw new Error(`${o} ${s.status}`);return s.arrayBuffer()}),"the bench",In);return await a.ready,Q3(a,i)})().catch(r=>(console.warn("the bench stays as it was cut:",r),null))}var{abs:yr,sin:Mi,cos:Nd,pow:Hd,max:ua}=Math;function Pd(e){let t=0;for(let o=0;o<e.count;o++){if(yr(e.getY(o))>.002)continue;let n=e.getX(o),r=e.getZ(o),a=Dt.x[n<0?0:1],i=Dt.z[r<0?0:1];yr(n-a)>.17||yr(r-i)>.13||(e.setX(o,a+(n<0?.082:-.082)),e.setZ(o,i+(r<0?.082:-.082)),t++)}return t&&(e.needsUpdate=!0),t}var Od={reach:.215,drop:.046},J3=(e,t)=>ua(0,1+(e*.83+t*1.17)/Od.reach);function Cd(e,t,o){let i=[],s=[];function h(f,l,b,w,E){let x=f*e*.5,S=l*o*.5,y=yr(x),m=yr(S),g=.082,M=ua(0,y-e*.5+g),_=ua(0,m-o*.5+g),k=1-g/ua(g,Math.sqrt(M*M+_*_)),z=Math.exp(-10*(x-.034)*(x-.034)),u=Hd(ua(0,l),6),L=(W,C)=>ua(0,1-yr(x-W)/C),T=u*(.023*L(-.49,.094)+.012*L(-.254,.042)+.027*L(.49,.061)+.009*L(.394,.092)),R=.0016*Mi(17*x+7*S)+.0012*Mi(4*x-22*S+.7),A=Hd(yr(f),6),D=t*.5-w+R-.007*z-.003*u-T*E-Od.drop*J3(x-e*.5,S-o*.5)*(w<.1?1:0),B=.001*Nd(32*x+3*S)+.001*Mi(12*x+7*S),O=x-f*(b+M*k)-f*A*(.006+.003*Nd(14*S)+.001*Mi(19*S+D*74)),P=S-l*(b+_*k)-u*(.006+.01*z+B+T*E*.69);return i.push(O,D,P),i.length/3-1}for(let f=0;f<=16;f++)for(let l=0;l<=36;l++){let b=h(2*l/36-1,2*f/16-1,.034,0,0);!l||!f||(l===1&&f===1||l===36&&f===16?s.push(b-37-1,b-1,b,b-37-1,b,b-37):s.push(b-37-1,b-1,b-37,b-37,b-1,b))}let d=[];for(let f=0;f<36;f++)d.push(f);for(let f=0;f<16;f++)d.push(f*37+36);for(let f=36;f>0;f--)d.push(592+f);for(let f=16;f>0;f--)d.push(f*37);let v=d;for(let[f,l,b]of[[.012,.004,.42],[.003,.013,.94],[0,.029,.81],[-.003,.071,.17],[-.014,.153,0],[-.014,t,0]]){let w=d.map(E=>h(2*(E%37)/36-1,2*Math.floor(E/37)/16-1,f,l,b));for(let E=0;E<w.length;E++){let x=(E+1)%w.length;s.push(v[E],v[x],w[E],v[x],w[x],w[E])}v=w}let c=h(0,0,0,t,0);for(let f=0;f<v.length;f++)s.push(v[f],v[(f+1)%v.length],c);let p=new Ve;return p.setAttribute("position",new vt(i,3)),p.setIndex(s),p.computeVertexNormals(),p}var Wd=e=>`vec3[${e.length}](${e.map(t=>`vec3(${t.map(o=>{let n=String(o);return/\./.test(n)?n:n+"."}).join(",")})`).join(",")})`,e5=[[-.6,-.16,.34],[-.5,.16,.78],[-.22,-.19,.6],[-.15,.2,.98],[.17,-.17,.42],[.27,.19,.74],[.5,-.12,.92],[.6,.13,.5]],t5=[[-.62,-.1,.62],[-.4,-.03,.22],[-.33,-.17,.48],[-.08,-.07,.8],[.16,-.16,.3],[.29,-.04,.56],[.5,-.13,.9],[.64,-.05,.34]];function Fd(e){let t=e.onBeforeCompile,o=e.customProgramCacheKey.bind(e);e.map=null,e.vertexColors=!1,e.color.set(16777215),e.onBeforeCompile=n=>{t(n),n.vertexShader=`varying vec3 vStone;
`+n.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vStone=position;`),n.uniforms.uWoodTile=mt,n.uniforms.uCleanDay=Gr,n.uniforms.uNoSun=Rt,n.fragmentShader=Nt+`varying vec3 vStone; uniform float uCleanDay, uNoSun;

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
        const vec3 TREAD[8]=${Wd(e5)}, FRONT[8]=${Wd(t5)};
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
      `)},e.customProgramCacheKey=()=>o()+"-limestone"}var Id=`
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
}`;var o5=`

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
}`,n5=`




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
bool shutterAt(vec3 p){ return p.z< -7.7&&p.y>2.7&&p.y<4.112&&min(abs(abs(p.x-4.6655)-.857),abs(abs(p.x+1.6345)-.857))<.262; }`;function ki(e,t,o,n,r,a=null,i=!1){e.onBeforeCompile=s=>{Object.assign(s.uniforms,{uGardenSun:t,uGardenLive:r,uShMatrix:o.matrix,uShMap:o.map,uShNear:o.near,uShSize:o.size,uShOn:o.on,uShLite:o.lite}),i&&(s.uniforms.uTimber=Qs(),s.uniforms.uWoodTile=mt,s.uniforms.uLanternOn=$r,s.vertexShader=`varying vec3 vPlank;
`+s.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vPlank=position;`),s.fragmentShader=`uniform mat4 modelMatrix;
`+jr+Js+n5+o5+Nt+Id+l1+`varying vec3 vPlank;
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
        }`)),i&&(s.uniforms.uGardenBrush=pn()),a&&(s.uniforms.uSillFlowerDetail={value:a},s.vertexShader=`varying vec2 vSillUv; varying float vSillHeight;
`+s.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
        vSillUv=uv; vSillHeight=position.y;`),s.fragmentShader=`uniform sampler2D uSillFlowerDetail; varying vec2 vSillUv; varying float vSillHeight;
`+s.fragmentShader),s.vertexShader=s.vertexShader.replace("#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )","#if 1"),s.vertexShader=`uniform mat4 uShMatrix; varying vec2 vGardenGround; varying vec3 vGardenNormal; varying vec4 vShCoord;
`+s.vertexShader.replace("#include <project_vertex>",`
      vGardenNormal=inverseTransformDirection(normalize(transformedNormal),viewMatrix);
      vec3 gardenWorld=(modelMatrix*vec4(transformed,1.)).xyz; vGardenGround=gardenWorld.xz;
      vShCoord=uShMatrix*vec4(gardenWorld+vGardenNormal*.025,1.);
      #include <project_vertex>`),s.fragmentShader=`uniform vec3 uGardenSun; uniform float uGardenLive; varying vec2 vGardenGround; varying vec3 vGardenNormal;
`+n+s.fragmentShader.replace("#include <opaque_fragment>",`
      vec3 key=normalize(mix(vec3(.840,.242,.485),uGardenSun,uGardenLive));
      float facing=sceneFacing(vGardenNormal,key);
      shFaces=facing; float visibility=mix(1.,meadowShadow(),uGardenLive);
      outgoingLight=diffuseColor.rgb*(.72+.60*facing*visibility)*sceneShadowContrast(facing*visibility);
      ${i?"if(vPlank.z< -7.)outgoingLight+=diffuseColor.rgb*porchLight(vPlank,vGardenNormal*mat3(modelMatrix),1./gl_FragCoord.w)*1.7;":""}
      ${a?`

      vec3 detail=texture2D(uSillFlowerDetail,vSillUv).rgb;
      float value=max(detail.r,max(detail.g,detail.b));
      float pigmentDetail=.36+.86*smoothstep(.015,.72,value);
      float foliage=smoothstep(1.14,1.19,vSillHeight);
      outgoingLight*=mix(.96,pigmentDetail,foliage);`:""}
      #include <opaque_fragment>`)},e.customProgramCacheKey=()=>"garden-paint-v924-"+!!a+"-"+i}var{cos:r5,sin:zi,PI:a5}=Math,s5=1.09;function qd(){let e=Is({lod:!0}),t=[],o=new no,n=new no,r=Bo(0,0,0),a=(f,l,b)=>o.set(f).lerp(n.set(l),b),i=[{vertex:0,near:0,far:0}],s=0,h=0;function d(f,l,b=1,w=0,E=0,x=0,S=0){let y=e.point(r.set(f.x+s,f.y-h,f.z),l,b);return t.push(Math.round(127*w),Math.round(127*E),x,Math.round(125*zi(S*19.3))),y}e.grid(3,24,(f,l)=>{d(Bo(3.71+1.91*f,s5+.007*zi(a5*l)+.0035*zi(41*f+4*l)+.003*r5(29*l+23*f),-8.178+.332*l),a(4140828,5915949,Math.min(1,l*1.55)),.62+.17*zi(31*f+6*l),2*f-1,l,-85,0)},[3,3]);let v=ur.value?.wbox;for(let[f,l]of[[Kl,0],[5.838,.043]])i.push(e.mark()),s=f-Kl,h=l,v?nu(e,d,v,ur.value.wbox_far):ou(e,d,a);let c=e.finish("The boxes under the windows");return c.geometry.setAttribute("floret",new Pf(new Int8Array(t),4,!0)),i5(c,i,e.mark()),c}function i5(e,t,o){let n=e.geometry,r=n.attributes.position,a=Bo(0,0,0),i=Bo(0,0,0),{near:s,far:h}=e.userData.lod,d=new Le,v=new Vt;for(let l=0;l<t.length;l++){let b=t[l],w=(t[l+1]??o).vertex;b.box=new et;for(let E=b.vertex;E<w;E++)b.box.expandByPoint(a.fromBufferAttribute(r,E));b.box.expandByScalar(.1),b.wide=b.box.clone().expandByScalar(.15)}let c=!1,p=!1,f=null;e.onBeforeRender=(l,b,w)=>{if(n.drawRange.start||n.drawRange.count!==1/0||w.isArrayCamera||n.index!==s&&n.index!==h)return;i.setFromMatrixPosition(w.matrixWorld);let E=n.index===s?"near":"far";E==="near"&&t.every(M=>M.box.getCenter(a).applyMatrix4(e.matrixWorld).distanceToSquared(i)>36)&&(E="far",n.setIndex(h),p=!0),d.multiplyMatrices(w.projectionMatrix,w.matrixWorldInverse).multiply(e.matrixWorld),v.setFromProjectionMatrix(d);let x=0,S=t.length;f||=ei(new Le);let y=!e.userData.seenThrough?.()&&f.from(a.copy(i).applyMatrix4(d.copy(e.matrixWorld).invert())),m=M=>!v.intersectsBox(M.box)||y&&f.self.hides(M.wide);for(;x<S&&m(t[x]);)x++;for(;S>x+1&&m(t[S-1]);)S--;if(!x&&S===t.length)return;let g=(t[x]??o)[E];n.setDrawRange(g,(t[S]??o)[E]-g),c=!0},e.onAfterRender=()=>{p&&n.setIndex(s),c&&n.setDrawRange(0,1/0),p=c=!1}}function Gd(e){let t=e.onBeforeCompile,o=e.customProgramCacheKey.bind(e);e.onBeforeCompile=n=>{t(n),n.uniforms.uGardenBrush=pn(),n.uniforms.uWoodTile=mt,n.vertexShader=`attribute vec4 floret; varying vec4 vFloret;
`+n.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vFloret=floret;`),n.fragmentShader=js+Nt+`varying vec4 vFloret;
`+n.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>

    diffuseColor.rgb=clamp(diffuseColor.rgb,0.,1.5);
    if(vFloret.z<-.1){
      if(vFloret.z>-.5){
        diffuseColor.rgb=woodPaint(diffuseColor.rgb,vFloret.xy,vFloret.w,0.,max(length(dFdx(vFloret.xy)),length(dFdy(vFloret.xy))));
      }else{
        vec4 wash=texture2D(uGardenBrush,vFloret.xy*vec2(2.056,1.29));
        diffuseColor.rgb*=.58+.91*wash.r+.51*wash.g+.41*wash.b;
      }
    }`)},e.customProgramCacheKey=()=>o()+"-window-box"}var Ud=mo.has("house");function Vd(e,t,o,n,r,a,i=!1){let s=h=>new t.Color(...h.map(d=>d/255)).convertSRGBToLinear();e.onBeforeCompile=h=>{Object.assign(h.uniforms,{uTrowelTile:Ia.tile,uTrowelOn:Ia.on,uStackTile:mt,uNoSun:Rt,uStackHour:Ur,uStackPot:Ha,uChimneySun:o,uChimneyLive:a,uChimneyLit:{value:s(i?[103,106,98]:Ud?[152,120,92]:[169,155,128])},uChimneyShade:{value:s(i?[43,47,43]:Ud?[54,41,26]:[49,54,45])},uChimneyMedian:{value:s(i?[147,151,149]:[197,177,151])},uShMatrix:n.matrix,uShMap:n.map,uShNear:n.near,uShSize:n.size,uShOn:n.on,uShLite:n.lite}),h.vertexShader=`uniform mat4 uShMatrix; varying vec4 vShCoord; varying vec3 vChimneyNormal; varying vec3 vChimneyLocal;
`+h.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
   vec3 world=(modelMatrix*vec4(position,1.)).xyz;
   vChimneyLocal=position;
   vChimneyNormal=inverseTransformDirection(normalize(normalMatrix*normal),viewMatrix);
   vShCoord=uShMatrix*vec4(world+vChimneyNormal*.055,1.);`),h.fragmentShader=`uniform vec3 uChimneySun,uChimneyLit,uChimneyShade,uChimneyMedian; uniform float uChimneyLive,uNoSun,uStackHour; varying vec3 vChimneyNormal; varying vec3 vChimneyLocal;
`+wn+(i?"":K1)+r+h.fragmentShader.replace("#include <opaque_fragment>",`
   vec3 n=normalize(vChimneyNormal);
   vec3 key=normalize(mix(vec3(.840,.242,.485),uChimneySun,uChimneyLive));
   float facing=smoothstep(-.025,.72,dot(n,key))*(1.-.72*uNoSun);
   shFaces=facing; float visibility=mix(1.,meadowShadow(),uChimneyLive);
   vec3 pigment=mix(vec3(1.),clamp(diffuseColor.rgb/uChimneyMedian,vec3(.48),vec3(1.48)),${i?".94":".22"});
   outgoingLight=mix(mix(uChimneyShade,uChimneyLit,.09),uChimneyLit,facing*visibility)*pigment*sceneShadowContrast(facing*visibility);

   outgoingLight*=mix(vec3(1.),mix(vec3(1.75,2.0,2.65)*(.90+.16*n.y),vec3(.80,.84,.98),smoothstep(0.,.08,min(uStackHour,1.-uStackHour))),smoothstep(.25,.8,dot(n.xz,vec2(-.765,-.644)))*(1.-facing*visibility)*uChimneyLive);
   ${i?"":ym+`
   outgoingLight*=stackLime(vChimneyLocal,n,key,facing*visibility,1./gl_FragCoord.w);
   outgoingLight*=mix(vec3(1.),vec3(1.70,1.95,2.45),(1.-facing*visibility)*uChimneyLive*(1.-smoothstep(0.,.08,min(uStackHour,1.-uStackHour))));      // (by day: lime in the shade and not brown wood)`}
   #include <opaque_fragment>`)},e.customProgramCacheKey=()=>"laid-chimney-"+i}var $d=`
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
`;var jd=`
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
`;var Li=4,Ti=[128,64],l5=.68,{min:Ja,max:C0}=Math;function c5(){let[e,t]=Ti,o=e*Li,n=new Uint8Array(o*t*2),r=977,a=()=>(r=Math.imul(r,1664525)+1013904223>>>0)/4294967296;for(let i=0;i<Li;i++){let s=new Float32Array(e*t),h=new Float32Array(e*t),d=26,v=Array.from({length:d},(c,p)=>{let f=(p+.5)/d-.5;return{order:a(),x:.5+.54*f+.05*(a()-.5),h:(1-1.5*f*f)*(.48+.47*a()),lean:.32*f+.14*(a()-.5),w:.01+.007*a(),g:a()}}).sort((c,p)=>c.order-p.order);for(let c of v)for(let p=0;p<t;p++){let f=(p+.5)/t,l=f/c.h;if(l>=1)break;let b=(c.x+c.lean*l*l)*e,w=c.w*e*(1-l**2.2)*(.7+.3*Ja(1,l*4)),E=Ja(1,C0(0,(.06+.84*l)*(.72+.5*c.g)*(.35+.65*c.h/.9)));for(let x=C0(0,Math.floor(b-w-1));x<=Ja(e-1,Math.ceil(b+w+1));x++){let S=Ja(1,C0(0,w+.5-Math.abs(x+.5-b)))*Ja(1,.15+5*l),y=p*e+x;s[y]=s[y]*(1-S)+E*S,h[y]+=(1-h[y])*S}}for(let c=0;c<t;c++)for(let p=0;p<e;p++){let f=(c*o+i*e+p)*2;n[f]=Math.round(255*s[c*e+p]),n[f+1]=Math.round(255*h[c*e+p])}}return n}var F0=null;function Yd(){if(F0)return F0;let e=new Do(c5(),Ti[0]*Li,Ti[1],Bf,Zo);return e.wrapS=e.wrapT=Ns,e.magFilter=oo,e.minFilter=Or,e.generateMipmaps=!0,e.needsUpdate=!0,e.name="sward",F0={value:e}}var I0=.37,Kd=.145,Xd=.56,q0=2,Zd=`
uniform sampler2D uSward;
vec2 swardBend(vec2 a){ return .36*abs(fract(a.yx*vec2(.71,.83)+vec2(.2,.7))-.5); }

vec3 sward(vec2 p,vec3 n,vec3 eye,float crest){
  vec2 dx=dFdx(p),dy=dFdy(p); float px=length(abs(dx)+abs(dy)),come=smoothstep(.005,.016,px)*(1.-smoothstep(.24,.62,px));
  if(come<.01)return vec3(1.);
  float far=max(length(eye.xz),.01); vec2 to=eye.xz/far, side=vec2(-to.y,to.x);
  float rate=max(eye.y/far+dot(n.xz,to)/max(n.y,.3),.035), reach=min(${Kd.toFixed(3)}/rate,${(I0*q0).toFixed(3)});

  vec2 q=mat2(.891,.454,-.454,.891)*p, tq=mat2(.891,.454,-.454,.891)*to, sq=vec2(-tq.y,tq.x);
  float lod=max(0.,log2(length(vec2(dot(dx,side),dot(dy,side)))*${(Ti[0]/Xd).toFixed(1)})+.2), lit=0.,left=1.,sway=2.4*crest,over=smoothstep(.10,.32,rate),tone=.28-.24*over;
  for(int k=${q0-1};k>=0;k--){
    vec2 a=q+tq*((float(k)+.5)*${(1/q0).toFixed(4)}*reach),c=floor((a+swardBend(a))*${(1/I0).toFixed(5)});
    vec3 h=fract(sin(dot(c,vec2(12.71,31.17)))*vec3(43758.55,22578.15,19642.35));
    vec2 v=(c+.5+(h.xy-.5)*.80)*${I0.toFixed(3)}; v-=swardBend(v)+q; float up=dot(v,tq)*rate, size=.70+.55*h.z, y=up/(${Kd.toFixed(3)}*size), x=(dot(v,sq)+.020*y*y*sway)/(${Xd.toFixed(3)}*size);
    if(up<=0.||y>=1.||abs(x)>=.5)continue;
    vec2 s=textureLod(uSward,vec2((floor(h.x*3.99)+.5+(h.y>.5?x:-x)*.97)*${(1/Li).toFixed(4)},y),min(lod,5.)).rg*smoothstep(1.,.8,y);
    lit+=left*(s.y*.54+.80*s.x)*(1.+tone*(h.y-.5)); left*=1.-s.y; if(left<.03)break;
  }
  float v=mix((lit+left*.54)*${(1/l5).toFixed(4)},1.,.66*over);
  return mix(vec3(1.),v*mix(vec3(.93,1.,1.12),vec3(1.05,1.01,.92),smoothstep(.72,1.35,v))*(1.+crest*vec3(.40,.34,.19)),come);
}
`,Qd=`
uniform vec3 uGustDir; uniform float uWindMean; varying float vCrest;
float meadowCrest(vec2 at){
  float along=dot(at,uGustDir.xy),over=dot(at,vec2(-uGustDir.y,uGustDir.x)),run=along-uGustDir.z;
  float crest=.5+.5*sin(.400*run+1.35*sin(.19*over+.6*sin(.05*run))+.8*sin(.083*over-.021*uGustDir.z+1.7));
  return crest*crest*(1.5-.5*crest)*smoothstep(.3,1.2,uWindMean);
}
`;var io={half:55,near:200,far:700},Jd={tan:.012,max:.5},Ai=e=>e.toFixed(4),eh=.85,es="vec2 shadeWander(vec2 p){return .30*vec2(sin(p.x*1.7+1.9*sin(p.y*.83)),sin(p.y*1.9+1.7*sin(p.x*.71+2.)));}",th=`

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
// The same of a wider disc, so wide of the map to either side of a place in it (the lake's shade, water.js): asked at its four corners, each of which answers for ${eh.toFixed(2)} m round it. Its

float sceneSureWide(vec3 c,vec2 at,float wide){
 vec2 o=vec2(max(0.,wide-${(eh/(2*io.half)).toFixed(7)}));bool light=c.z<.99,shade=true;
 for(int i=0;i<4;i++){vec3 cell=sceneCell(at+o);light=light&&cell.z>0.;shade=shade&&c.z-.0038>cell.y;if(o.x==0.||!light&&!shade)break;o=i==1?vec2(o.x,-o.y):-o;}
 return light?1.:shade?0.:-1.;
}
float scenePcf(vec3 c,vec2 slope,float k){float sure=sceneSure(c,slope);return sure<0.?sceneFilter(c,slope,k):sure;}
#ifdef LOOK_SOFT




float sceneSoft(vec3 c,vec2 slope){
 float sure=sceneSure(c,slope);if(sure>=0.)return sure;
 float shK=4096./uShSize.x,texM=${Ai(2*io.half)}/uShSize.x,rFar=${Ai(Jd.max)}/texM;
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


  float w=mix(dmin,dz/n,.25)*${Ai(io.far-io.near)}*${Ai(Jd.tan)}/texM;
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
`,Zt=Vn+js+`
uniform sampler2D uShMap, uShNear;
uniform vec2 uShSize;
uniform float uShOn;
uniform float uShLite;
varying vec4 vShCoord;
${th}vec3 sceneShadeTint(float lit){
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
`,f5=`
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
`,u5=`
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
`,Qn=`
#ifdef SHADE_AT_POINTS
${Vn}
uniform sampler2D uShMap, uShNear; uniform vec2 uShSize; uniform float uShOn, uShLite; varying float vShade;
${th}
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
`;function _o(e,t,o,n,{wind:r=!1,turf:a=!1,glass:i=!1,roof:s=!1,bark:h=!1,soft:d=!1,stiff:v=!1,skim:c=!1,trim:p=!1,returns:f=!1,leafy:l=!1,low:b=!1,houseCentre:w=null,bank:E=null,ground:x=null,sward:S=!1,breeze:y=null}={}){S&&=!!(a&&x&&E&&y);let m=!!e.userData.glints,g=e.onBeforeCompile,M=e.customProgramCacheKey.bind(e);e.onBeforeCompile=_=>{g(_),(a||h||p)&&(_.uniforms.uGardenBrush=pn()),s&&(_.uniforms.uLimeTile=Vr.lime),s&&(_.uniforms.uWoodTile=mt),_.vertexShader=_.vertexShader.replace("#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )","#if 1"),s&&(_.uniforms.uCleanDay=Gr),Object.assign(_.uniforms,{uSceneSun:t,uSceneLive:n,uShMatrix:o.matrix,uShMap:o.map,uShNear:o.near,uShSize:o.size,uShOn:o.on,uShLite:o.lite}),p&&(_.uniforms.uHouseCentre={value:w},_.uniforms.uTimber=Qs()),a&&x&&Object.assign(_.uniforms,x.uniforms),S&&(_.uniforms.uSward=Yd(),_.uniforms.uGustDir=y.gust,_.uniforms.uWindMean=y.spd),a&&x&&E&&Object.assign(_.uniforms,{uSea:E.level,uBankTime:E.time,uBankLight:U1});let k=c&&E;k&&Object.assign(_.uniforms,{uSkimSea:E.level,uSkimTime:E.time});let z=a&&x&&!r;_.vertexShader=(S?Qd:"")+(z?`uniform vec4 uHomeFrame; uniform vec2 uHomeHalf, uTreeFoot;
`+es+`
`:"")+`varying vec2 vSceneGround; varying vec3 vSceneNormal; varying vec3 vSceneWorld;
`+(s?`varying vec3 vRoofLocal, vSlopeNormal;
`:"")+(r?"":`uniform mat4 uShMatrix; varying vec4 vShCoord;
`)+_.vertexShader.replace("#include <project_vertex>",`${s?"vRoofLocal=position; vSlopeNormal=inverseTransformDirection(normalize(normalMatrix*vec3(0.,1.,position.z>-3.52?.886:-.886)),viewMatrix);":""}
   vSceneWorld=(modelMatrix*vec4(transformed,1.)).xyz;
   vSceneGround=vSceneWorld.xz;${S?" vCrest=meadowCrest(vSceneGround);":""}
   vSceneNormal=inverseTransformDirection(normalize(transformedNormal),viewMatrix);
   ${r?"":`vShCoord=uShMatrix*vec4((modelMatrix*vec4(transformed,1.)).xyz+vSceneNormal*${s?".012":c?"mix(.025,.062,1.-clamp(dot(vSceneNormal,uSceneSun),0.,1.))":".025"}${v?"+uSceneSun*.9":""},1.);`}
   ${z?`{
     vec2 d=vSceneGround-uHomeFrame.xy, out_=max(abs(vec2(dot(d,uHomeFrame.zw),dot(d,vec2(-uHomeFrame.w,uHomeFrame.z))))-uHomeHalf,0.);
     vec2 w=shadeWander(vSceneGround)*smoothstep(.9,2.4,length(out_))*smoothstep(1.,3.,distance(vSceneGround,uTreeFoot));
     vShCoord+=uShMatrix*vec4(w.x,0.,w.y,0.); }`:""}
   #include <project_vertex>`),(v||c)&&(_.vertexShader=`uniform vec3 uSceneSun;
`+_.vertexShader),h&&(_.vertexShader=`varying vec3 vWoodRest;
`+_.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
#ifndef WOOD_REST
#define WOOD_REST position
#endif
 vWoodRest=WOOD_REST;`),_.fragmentShader=`varying vec3 vWoodRest;
`+f5+u5+Mm+km+zm+Em+_.fragmentShader,_.fragmentShader=_.fragmentShader.replace("#include <colorspace_fragment>",`#include <colorspace_fragment>
 gl_FragColor.a*=1.-barkShine;`),_.uniforms.uBarkTile=Xn.tile,_.uniforms.uBarkOn=Xn.on,_.uniforms.uBarkDusk=Xn.dusk,_.uniforms.uBarkDay=Xn.day,_.uniforms.uBarkHour=Xn.hour);let u=a&&x?`uniform mat4 uShMatrix;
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
`:"",T=`
   ${a&&x?`


   if(cameraPosition.y<0.&&!gl_FrontFacing&&vSceneWorld.y>.9&&distance(cameraPosition,vSceneWorld)<32.){ gl_FragColor=linearToOutputTexel(vec4(outgoingLight*.55,diffuseColor.a)); return; }`:""}
   vec3 sceneKey=normalize(mix(vec3(.840,.242,.485),uSceneSun,uSceneLive));
   ${h?`{ vec3 skin=normalize(vSceneNormal),look=normalize(vSceneWorld-cameraPosition); if(dot(skin,look)>0.)skin=-skin;
     shFaces=max(sceneFacing(vSceneNormal,sceneKey),smoothstep(-.42,.12,dot(skin,sceneKey))*max(0.,dot(look,sceneKey))); }`:""}
   ${a||h||l||m?"":`shFaces=${s?"max(sceneFacing(vSlopeNormal,sceneKey),sceneFacing(vSceneNormal,sceneKey))":"sceneFacing(vSceneNormal,sceneKey)"};`}
   ${s?"shNear=1.;":""}
   float sceneVisibility=mix(1.,${a&&x?"apronShadow(vSceneGround)":c?"timberShadow()":h||v?"meadowShadowFast()":"meadowShadow()"},uSceneLive);
   ${a?"outgoingLight=sceneMeadowPigment(outgoingLight,vSceneGround);":""}
   ${S?"outgoingLight*=sward(vSceneGround,normalize(vSceneNormal),cameraPosition-vSceneWorld,vCrest);":""}
   ${a&&x?"earthEye=cameraPosition-vSceneWorld;earthHigh=vSceneWorld.y;strawFine=smoothstep(.16,.60,length(fwidth(vSceneGround)));earthSun=mix(1.,sceneVisibility,uSceneLive);outgoingLight=gardenContact(wallFoot(groundDirt(turfDepth(groundPaint(outgoingLight,vSceneGround),vSceneGround,dot(footTraffic(vSceneGround),vec2(.69,.31)),length(fwidth(vSceneGround))),vSceneGround,length(fwidth(vSceneGround))),vSceneGround,length(fwidth(vSceneGround))),vSceneGround);":""}
   ${a&&x?"outgoingLight=campDusk(vSceneGround,sodDusk(vSceneGround,outgoingLight));":""}
   ${a&&x&&E?"outgoingLight=paintBank(outgoingLight,vSceneWorld,length(fwidth(vSceneGround)));":""}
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
      ${a&&x?"outgoingLight*=mix(vec3(1.),vec3(1.24,.965,.78),earthLaid*(1.-earthSun));      // (V781: earth in shade goes umber; by the grass's own cool tint it was wet cement)":""}`}
   ${f?`{ vec3 en_=normalize(vSceneNormal); float along_=dot(vSceneWorld.xz-vec2(0.,-1.),vec2(.644,-.765)), end_=max(smoothstep(.6,.8,abs(dot(en_,vec3(.644,0.,-.765)))),.75*smoothstep(.5,.9,-en_.y)*smoothstep(6.30,6.44,abs(along_-1.466))); outgoingLight*=mix(vec3(1.),vec3(.45,.42,.45),end_*(1.-smoothstep(.05,.45,sceneFacing(vSceneNormal,sceneKey)*sceneVisibility))*uSceneLive); 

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
    ${mo.has("house")?xm:""}

    ${gm}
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
  `,R=i?"vec2 q = vGlassUv;":"#include <opaque_fragment>";_.fragmentShader=(S?`#define TURF_THIN 1.
varying float vCrest;
`:"")+"uniform vec3 uSceneSun; uniform float uSceneLive; varying vec2 vSceneGround; varying vec3 vSceneNormal; varying vec3 vSceneWorld;"+(p?Js+" uniform vec3 uHouseCentre;":"")+(s?" varying vec3 vRoofLocal, vSlopeNormal; uniform float uCleanDay;"+oi+wn+Ks+L1+Nt:"")+(f&&!s?wn:"")+`
`+Zt+(a&&x?gn+jd:"")+(a&&x&&E?V1:"")+(S?Zd:"")+(k?$d:"")+u+L+_.fragmentShader.replace(R,T+R)},e.customProgramCacheKey=()=>M()+"-scene-light-v713b-"+(s?"hw-":"")+(v?"stiff-":"")+(c?"skim-":"")+(l?"leafy-":"")+(b?"low-":"")+(m?"glints-":"")+(S?"sward-":"")+(f?"returns-":"")+[r,a,i,s,h,d,p,!!x,!!(a&&x&&E)].join("-"),e.needsUpdate=!0}function oh(e,t=""){return/home|tree|bench|clothes/.test(e)||/^WEB_HM_(home|bench|clothes|shore)_/.test(t)||/^WEB_Illustrated(Bark|Leaf)/.test(t)||/^WEB_petal_/.test(t)}var Ri=`float sceneTurfHill(vec2 q){ return .5+.5*sin(2.3*q.x+1.7*sin(1.1*q.y+.6*q.x))*sin(2.6*q.y-1.4*sin(.9*q.x-.7*q.y)); }
`,nh=Zt.slice(Zt.indexOf("vec3 sceneTurfTint("),Zt.indexOf("float sceneFacing("));var rh=`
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
`;var ah=`


float sideDabs(vec2 p, float px) {
  vec2 at = (p - vec2(5.35, 1.95)) / vec2(1.75, 1.70); at = vec2(at.x + .30 * at.y, at.y); float heap = exp(-dot(at, at));
  float way = .5 * (hwNoise(p * .9 + vec2(0., 4.)) - .5), cloud = .62 * hwNoise(vec2(p.x * .62 + way, p.y * .95 - way)) + .38 * hwNoise(vec2(p.x * 1.7 + 9., p.y * 2.3 + way));
  return (.032 + .37 * heap) * (.35 + 1.3 * cloud) * smoothstep(.10, .45, p.y);
}
`;var Di=qn?"*(1.-dmMask(vPlasterLocal.xy))":"",m5=mo.has("house"),sh={front:4.24,rear:4.28};function ih(e,t,o,n,r,a,i){let s=d=>new t.Color(...d.map(v=>v/255)).convertSRGBToLinear(),h={uPlasterCenter:{value:new t.Vector3(...o.center)},uPlasterLit:{value:s(o.lit_srgb)},uFrontLit:{value:s(o.front_lit_srgb||o.lit_srgb)},uPlasterShade:{value:s(o.shade_srgb)},uRearShade:{value:s(o.rear_shade_srgb)},uPlasterMedian:{value:s(o.source_median_srgb)},uWearBounds:{value:new t.Vector4(...o.weathered_corners)},uSideTextureStrength:{value:o.side_texture_strength??.22},uGablePaint:{value:e.name.startsWith("WEB_HM_home_plaster_38")?1:0},uGableMedian:{value:s([127,128,110])},uPlasterSun:n,uPlasterLive:i,uWallSun:Un,uNoSun:Rt,uLanternOn:$r,uCleanDay:Gr,uLimeTile:Vr.lime,uWallTile:mt,uShMatrix:r.matrix,uShMap:r.map,uShNear:r.near,uShSize:r.size,uShOn:r.on,uShLite:r.lite,uHwOpen:$t.rect,uHwOpenSpan:$t.span,uHwOpenNo:$t.no,uHwOpenKind:$t.kind};Fa.sun=n,Fa.live=i,e.onBeforeCompile=d=>{Object.assign(d.uniforms,h),d.vertexShader=`uniform mat4 uShMatrix; uniform vec4 uWearBounds; varying float vQuietSide; uniform vec3 uPlasterCenter; varying vec4 vShCoord;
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
`+oi+Ks+wn+pm+jr+ah+D1+a0+a.replaceAll("vShCoord.xyz/vShCoord.w","plasterSh.xyz/plasterSh.w")+d.fragmentShader.replace("#include <opaque_fragment>",`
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

      visibility*=1.-min(1.,2.*turn)*smoothstep(4.36,4.50,vPlasterLocal.z)${Di};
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



      float nearEave=(1.-smoothstep(.06,.42,4.39-vPlasterLocal.z))*step(vPlasterLocal.z,4.43)${Di};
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
      ${vm}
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

${dm}

${rh}


      outgoingLight=mix(outgoingLight,vec3(.046,.027,.017),behind*longWall*smoothstep(4.44,4.48,vPlasterLocal.z)${Di});
      ${m5?`{




        float zb=vPlasterLocal.z, fw=max(.007,fwidth(zb));
        float eaveEdge=mix(mix(${sh.rear},${sh.front},front),4.16,smoothstep(.055,.14,fw));
        float band=smoothstep(eaveEdge-fw,eaveEdge+fw,zb)*step(zb,4.43)*longWall${Di};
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
      #include <opaque_fragment>`)},e.customProgramCacheKey=()=>"limewash-relief"}var d5={z:.958,top:4.55},h5={z:.99,top:4.538};function lh({v:e,tri:t,grain:o}){let n=No[0],r=(n.x[0]+n.x[1])/2,a=9794382,i=7096885,s=(p,f,l,b,w)=>{t(p,f,l,w),t(p,l,b,w)};function h(p,f,l,b,w,E,x,S,y,m,g=!1){let M=z=>[[-1,-1],[1,-1],[1,1],[-1,1]].map(([u,L])=>{let T=u*w/2,R=L*E/2,A=p(f+T,l+R,b+z);return A.uv=g?[R+l,T+f+z,.8]:[T+f,R+l+z,.8],A}),_=M(0),k=M(x);o(z=>z.uv),s(...k,S),s(..._.slice().reverse(),y);for(let z=0;z<4;z++){let u=(z+1)%4;s(_[z],_[u],k[u],k[z],z===2?m:y)}o(null)}function d(p,f){let l=-6.91+.558*f,b=4.218,w=.683*f,E=(_,k=0)=>{let z=.043-k;return[p(l-z,b+k,_),p(l+z,b+k,_),p(l+z,b+.144,_),p(l-z,b+.144,_)]},x=E(.01),S=E(.244),y=E(.25,.005);for(let _ of[0,1,3]){let k=(_+1)%4;o(z=>[z.z+w,(_?z.y:z.x)+.59*w,.8]),s(x[_],x[k],S[k],S[_],i),s(S[_],S[k],y[k],y[_],a)}let m=.33*Math.sin(f*2.64);o(_=>{let k=_.x-r-l,z=k/.038+m;return[w+1.6*k,.37*w+.87*(_.y-b)-.016*z*z,.9]});let g=y[0],M=y[3];for(let _=1;_<=4;_++){let k=y[0].clone().lerp(y[1],_/4),z=y[3].clone().lerp(y[2],_/4);s(g,k,z,M,a),g=k,M=z}o(null)}function v(){let p=(f,l,b)=>e(r+f,l,n.hinge[1]+b);for(let f=0;f<23;f++)d(p,f);c(e,d5)}function c(p,{z:f,top:l}){let b=-5.355,w=0;for(;b<8.285;){let E=Math.min(.36+.13*(.5+.5*Math.sin(w*2.39)),8.285-b),x=l+.006*Math.sin(w*1.73),S=.004*Math.sin(w*3.1+.6);h(p,b+E/2,(x+l-.08)/2,f-.03+S,E+.001,x-l+.08,.03,[10324588,10982517,9732452][w%3],8219731,11574396),b+=E,w++}h(p,1.465,l-.041,f-.1,13.2,.16,.012,3023128,3023128,3023128)}return{porch:v,rear:()=>c((p,f,l)=>e(2.93-p,f,-7.025-l),h5)}}function ch(e){for(let t=0;t<e.count;t++){let o=e.getZ(t),n=e.getY(t),r=Math.min(5.36-.8167*o,11.108+.8167*o)-.085;n>r&&n>4.3&&e.setY(t,r)}}var An={y:[4.25,4.48],z:[-8.11,-7.76],x:[-4.89,7.82]},ma={v:.508,height:.056,run:.42};function fh(e){let{position:t,uv:o}=e.attributes,n=e.index,r=new Set,a=new Set;for(let s=0;s<n.count;s+=3){let h=[n.getX(s),n.getX(s+1),n.getX(s+2)],d=h.every(v=>(t.getX(v)<-4.95||t.getX(v)>7.87)&&t.getY(v)>4.3&&o.getY(v)>.74&&o.getY(v)<.775);h.forEach(v=>(d?r:a).add(v))}let i=0;for(let s of r)if(!a.has(s)){let h=t.getX(s),d=t.getY(s),v=t.getZ(s),c=d+.8167*Math.abs(v+3.5125)-8.057,p=Math.min(1,Math.max(0,h<0?-4.98-h:h-7.91)/.4);o.setXY(s,v*ma.run,ma.v+ma.height*Math.min(1,Math.max(0,p>.9?.5+c*3.2:p*.5))),i++}return{count:i,shared:r.size-i}}function uh(e){let{position:t,uv:o}=e.attributes,n=e.index,r=p=>{let f=t.getX(p),l=t.getY(p),b=t.getZ(p);return(f<An.x[0]||f>An.x[1])&&l>An.y[0]&&l<An.y[1]&&b>An.z[0]&&b<An.z[1]},a=p=>t.getX(p)>7.89&&t.getY(p)>.004&&t.getY(p)<.09&&t.getZ(p)>-5.85&&t.getZ(p)<-4.57,i=p=>t.getX(p)>7.88&&t.getX(p)<7.915&&t.getZ(p)>.705&&t.getZ(p)<.74&&t.getY(p)>3.9&&t.getY(p)<4.74,s=new Set,h=new Set,d=0,v=0;for(let p=0;p<n.count;p+=3){let f=[n.getX(p),n.getX(p+1),n.getX(p+2)];if(f.every(a)){for(let b=1;b<3;b++)n.setX(p+b,f[0]);d++}if(f.every(i)){for(let b=1;b<3;b++)n.setX(p+b,f[0]);v++}let l=f.every(r)?s:h;f.forEach(b=>l.add(b))}let c=0;for(let p of s)if(!h.has(p)){let f=t.getX(p),l=t.getY(p),b=t.getZ(p);o.setXY(p,(f+b)*ma.run,ma.v+ma.height*(l-An.y[0])/(An.y[1]-An.y[0])),c++}return{count:c,shared:s.size-c,planks:d,ribbons:v}}function mh(e,t,o,n=[],r=!1,a=!0){let i=(_,k,z)=>new e.Vector3(_,k,z),s=[],h=[],d=[],v=null;function c(_,k,z,u){let L=new e.Color(u);for(let T of[_,k,z])s.push(T.x,T.y,T.z),h.push(L.r,L.g,L.b),v?d.push(...v(T)):d.push(0,0,0)}function p(_,k,z,u){let L=k.clone().sub(_).normalize(),T=L.clone().cross(Math.abs(L.z)<.9?i(0,0,1):i(0,1,0)).normalize(),R=L.clone().cross(T),A=D=>T.clone().multiplyScalar(z*Math.cos(D*Math.PI/3)).addScaledVector(R,z*Math.sin(D*Math.PI/3));for(let D=0;D<6;D++){let B=A(D),O=A(D+1),P=_.clone().add(B),W=k.clone().add(B),C=_.clone().add(O),U=k.clone().add(O);c(P,C,W,u),c(C,U,W,u),c(k,W,U,u)}}function f(_){let k=new e.BufferGeometry;k.setAttribute("position",new e.Float32BufferAttribute(s,3)),k.setAttribute("color",new e.Float32BufferAttribute(h,3)),k.computeVertexNormals(),k.computeBoundingBox(),k.computeBoundingSphere();let z=new e.MeshBasicMaterial({vertexColors:!0,side:e.DoubleSide});k.setAttribute("mill",new e.Float32BufferAttribute(d,3)),z.customProgramCacheKey=()=>"painted-sills",z.onBeforeCompile=L=>{L.uniforms.uWoodTile=mt,L.vertexShader=`attribute vec3 mill; varying vec3 vMill;
`+L.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vMill=vec3(mill.xy,mill.z*mix(.12,1.,smoothstep(-.8,-.3,normal.y)));      // (hardly any brush on an underside: its pale coat was a smear in the deepest shade)`),L.fragmentShader=Nt+`varying vec3 vMill;
`+L.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>

        float pxMill=max(length(dFdx(vMill)),length(dFdy(vMill))); vec3 oldWood=woodPaint(diffuseColor.rgb*vec3(1.55,1.46,1.26),vMill.xy,0.,.30,pxMill);
        vec3 worn=oldWood*vec3(.70,.60,.50); float mid=max(dot(diffuseColor.rgb,vec3(.62,.60,.22)),.004); worn*=clamp(pow(max(dot(worn,vec3(.36,.52,.12)),.0005)/mid,.75)*1.12,.22,1.45);
        oldWood=mix(worn,oldWood,smoothstep(.010,.045,pxMill));
        diffuseColor.rgb=mix(diffuseColor.rgb,oldWood,vMill.z);`)},t(z),ea(z);let u=new e.Mesh(k,z);return u.name=_,u.userData.doorHardware=!1,u.userData.houseWarp=!0,u.userData.keepPainted=!0,u.receiveShadow=!0,o.add(u),u}let l=_=>{let k=_.geometry.boundingBox;return k.max.x-k.min.x<k.max.z-k.min.z?"gable":k.min.z>-3.52?"front":"rear"},b=0;function w(_,k,z,{door:u,pair:L,wall:T,underEave:R,sunk:A=0}){let D=k/2,B=z/2,O=u?.092:.066,P=[4601385,11045210,7760717,11835493,5589042];function W(V,H,N,I,Z,re,ee,ne=P){let Y=Z/2,J=Math.min(.011,Y*.42),le=[[-Y,re],[-Y,ee-J],[-Y+J,ee],[Y-J,ee],[Y,ee-J],[Y,re]],Q=++b*.381;function oe(ie){return le.map(([he,pe])=>{let me=V?_(H+he,N+ie,pe):_(H+ie,N+he,pe);return me.boardUV=[ie+Q,he+pe*.46+Q*.37,1],me})}let te=oe((V?-1:1)*I/2),X=oe((V?1:-1)*I/2);v=ie=>ie.boardUV;for(let ie=0;ie<5;ie++)c(te[ie],te[ie+1],X[ie],ne[ie]),c(X[ie],te[ie+1],X[ie+1],ne[ie]),ie>0&&ie<5&&(c(te[0],te[ie],te[ie+1],6047541),c(X[0],X[ie],X[ie+1],7559744));v=null}let C=[3615524,7821113,5325358,8874305,4272676],U=D+(u?.006:-.025),$=2*(U+O);for(let V of[-1,1]){let H=V*(U+O/2);W(!0,H,0,z,O,-.028,.053-A),W(!0,V*(U+.008),0,z,.016,.049,.067,C);for(let N of[B-.072,.082-B])p(_(H,N,.05),_(H,N,.058),.007,5193004)}if(R)T==="front"?(W(!1,0,B+.028,$,.056,-.026,.065),b+=2,W(!1,0,B+.064,$+.056,.022,.008,.094,C)):(b+=3,W(!1,0,B+.069,$+.104,.022,.008,.118,C));else{if(W(!1,0,B+.031,$,.062,-.026,.064),W(!1,0,B+.069,$+.044,.018,-.019,.077,C),W(!1,0,B+.095,$+.106,.034,-.025,u?.16:.108),L&&W(!0,0,0,z,.082,-.012,.063),u||L)return;W(!1,0,B+.117,$+.119,.013,.008,.116,C)}for(let V of[-B*.685,B*.67]){let H=U-.011;p(_(H,V-.042,.071),_(H,V+.042,.071),.012,5784622),p(_(H,V+.028,.071),_(H,V+.043,.071),.013,12095838)}if(T==="front"){W(!1,0,-B-.026,$,.055,-.026,.053);return}W(!1,0,-B-.063,$-.071,.072,-.032,.054,C),W(!1,0,-B-.015,$+.102,.049,-.036,.157),W(!1,0,-B-.047,$+.067,.017,.021,.135,C);for(let V of[-1,1]){let H=V*(D-.053),N=[[-.055,.04],[-.055,.13],[-.082,.13],[-.11,.084],[-.178,.061],[-.178,-.016]],I=ee=>N.map(([ne,Y])=>_(H+ee*.025,ne-B,Y)),Z=I(-1),re=I(1);for(let ee=1;ee<Z.length;ee++)c(Z[ee-1],re[ee-1],Z[ee],5323305),c(re[ee],re[ee-1],Z[ee],6769974),ee>1&&(c(Z[0],Z[ee-1],Z[ee],5654063),c(re[0],re[ee-1],re[ee],8480330))}}let E={front:"front",rear:"back"};function x(_,k){let z=h1.findIndex(([u,L,T,R,A])=>{let D=_==="gable"?k.z:k.x;return(_==="gable"?(u==="east"||u==="west")&&u==="east"==k.x>1.47:u===E[_])&&D>L-.01&&D<T+.01&&k.y>R&&k.y<A});return z<0?null:ur.value?.[x1(z)+(a?"":"_far")]??null}let S={11:[4601385,9072976,11835493],12:[6642800,9076104,10916995],13:[4864555,9072976,10783328],14:[4075558,9072976,11046498],15:[4601385,9072976,11835493],16:[4864555,8021064,11046498]};function y({pos:_,made:k,index:z}){let u=R=>{let A=i(_[R*3],_[R*3+1],_[R*3+2]);return A.boardUV=[k[R*3],k[R*3+1]*2.2,1],A},L=i(),T=i();v=R=>R.boardUV;for(let R=0;R<z.length;R+=3){let A=u(z[R]),D=u(z[R+1]),B=u(z[R+2]),O=L.subVectors(D,A).cross(T.subVectors(B,A)).normalize(),P=Math.round(k[z[R]*3+2]),[W,C,U]=S[P]??S[11],$=new e.Color(O.y<-.55?W:O.y>.55?U:C);O.y>-.55&&O.y<.55&&$.lerp(new e.Color(W),.35*Math.max(0,-O.y)/.55).lerp(new e.Color(U),.25*Math.max(0,O.y)/.55);let V=v;P===12&&(v=null),c(A,D,B,$.getHex()),v=V}v=null}function m(_,k,z){let u=k/2,L=z/2,T=u-.025-.011;for(let R of[-L*.685,L*.67])p(_(T,R-.042,.03),_(T,R+.042,.03),.012,5784622),p(_(T,R+.028,.03),_(T,R+.043,.03),.013,12095838)}let g=lh({v:i,tri:c,grain:_=>{v=_}}),M={};for(let _ of[...n].sort((k,z)=>l(k).localeCompare(l(z)))){let P=function($,V,H,N,I){let Z=H*.5,re=[[-N,-.003],[-N,I-.005],[-N*.65,I],[N*.65,I],[N,I-.005],[N,-.003]],ee=re.map(([J,le])=>$?O(V+J,-Z,le):O(-Z,V+J,le)),ne=re.map(([J,le])=>$?O(V+J,Z,le):O(Z,V+J,le)),Y=$?[5850677,11963478,8875340,7689017,4732968]:[4732968,6900789,9466704,13609586,9598543];for(let J=0;J<5;J++)c(ee[J],ee[J+1],ne[J],Y[J]),c(ne[J],ee[J+1],ne[J+1],Y[J])},k=l(_),z=M[k]??={start:s.length/3,count:0};if(!z.count&&r&&k!=="gable"){k==="front"?g.porch():g.rear();let $=No[k==="front"?0:1];w((V,H,N)=>i(($.x[0]+$.x[1])/2+$.side*V,($.y[0]+$.y[1])/2+H,$.hinge[1]+$.side*N),$.x[1]-$.x[0],$.y[1]-$.y[0],{door:!0,sunk:k==="rear"?.035:0})}let u=_.geometry.boundingBox,L=u.getCenter(i()),T=u.getSize(i()),R=T.z>T.x,A=R?i(Math.sign(L.x-1.47),0,0):i(0,0,Math.sign(L.z+3.52)),D=i(0,1,0).cross(A),B=Math.max(T.x,T.z),O=($,V,H)=>L.clone().addScaledVector(D,$).addScaledVector(A,H).setY(L.y+V),W=d1(L,T);p(O(-.038,W.at+.005,.036),O(.022,W.at+.005,.036),.009,6705206),p(O(.018,W.at+.005,.036),O(.03,W.at+.028,.04),.01,11962696),P(!0,0,.94*T.y,.016*B,.026),P(!1,W.at,.91*B,.009*W.size,.02);for(let $ of[-1,1])P(!0,$*.452*B,.94*T.y,.012*B,.022),P(!1,$*.462*T.y,.92*B,.008*T.y,.023);let C=k==="rear"&&L.y<2.4&&L.x>3,U=x(k,L);U?(C?L.x<4.666&&y(U):m(O,B,T.y),C||y(U)):C?L.x<4.666&&w(($,V,H)=>O($-B*.5,V,H),2*B,T.y,{pair:!0}):w(O,B,T.y,{wall:k,underEave:!R&&L.y>2.4}),z.count=s.length/3-z.start}s.length&&(f("window_beads").userData.sashRanges=M)}var{sin:Po,cos:wr,PI:nn,min:da,max:Bi,hypot:dh}=Math,G0=2*nn,vh=100,xh=200,p5={wood:0,arris:1,end:2,iron:3,pane:4,turned:5,brass:6,dark:7,lamp:8,copper:9,sill:10},Fe=p5,U0={front:{planks:[.212,.222,.236,.216,.206],straps:[.268,1.622],ledge:.062,light:jl.front,hand:[.962,.985],ring:!0,pale:[.59,.388,.184],deep:[.328,.178,.068]},rear:{planks:[.214,.226,.22,.232,.208],straps:[.268,1.622],ledge:.066,light:jl.rear,hand:[.968,.985],ring:!1,pale:[.455,.228,.094],deep:[.232,.098,.038]}},gh=e=>[e.x[1]-e.x[0],e.y[1]-e.y[0]];function yh(e,t){let[o,n]=gh(t),r=(d,v,c)=>[t.x[0]+d,t.y[0]+v,t.hinge[1]+t.side*c],a=[],i=e.count;e.shift=d=>{let v=r(...d);return a.push(v),v};function s(d,v){let c=e.index.length,p=r(...d);v();let f=0;for(let l=c;l<e.index.length;l+=3){let[b,w,E]=[0,1,2].map(x=>a[e.index[l+x]-i].map((S,y)=>S-p[y]));f+=b[0]*(w[1]*E[2]-w[2]*E[1])+b[1]*(w[2]*E[0]-w[0]*E[2])+b[2]*(w[0]*E[1]-w[1]*E[0])}if(f<0)for(let l=c;l<e.index.length;l+=3){let b=e.index[l+1];e.index[l+1]=e.index[l+2],e.index[l+2]=b}}function h(d,[v,c],p,f,{r:l=.005,id:b=1,kind:w=Fe.wood,edges:E=[w,w],rows:x=4,dip:S=0,ends:y=!0}={}){let m=(p[0]+p[1])/2,g=(p[1]-p[0])/2,M=(v+c)/2,_=(R,A)=>S&&A>m?S*Bi(0,1-((R-M)/(.4*(c-v)))**2)**2:0,k=(R,A,D)=>{let B=A-_(R,A);return d==="y"?[A,R,D]:[R,B,D]},z=l>0,u=z?[[[p[0]+l,f[1]],[p[1]-l,f[1]],w],[[p[1]-l,f[1]],[p[1],f[1]-l],Fe.arris],[[p[1],f[1]-l],[p[1],f[0]+l],E[1]],[[p[1],f[0]+l],[p[1]-l,f[0]],Fe.arris],[[p[1]-l,f[0]],[p[0]+l,f[0]],w],[[p[0]+l,f[0]],[p[0],f[0]+l],Fe.arris],[[p[0],f[0]+l],[p[0],f[1]-l],E[0]],[[p[0],f[1]-l],[p[0]+l,f[1]],Fe.arris]]:[[[p[0],f[1]],[p[1],f[1]],w],[[p[1],f[1]],[p[1],f[0]],E[1]],[[p[1],f[0]],[p[0],f[0]],w],[[p[0],f[0]],[p[0],f[1]],E[0]]],L=([R,A])=>[da(p[1]-l,Bi(p[0]+l,R)),da(f[1]-l,Bi(f[0]+l,A))],T=z?[[v,v+l,1,0],[v+l,c-l,x],[c-l,c,1,1]]:[[v,c,x]];e.id=b,s(k(M,m,(f[0]+f[1])/2),()=>{for(let[R,A,D]of u)for(let[B,O,P,W]of T)e.net(P,1,(C,U)=>{let $=[R[0]+(A[0]-R[0])*C,R[1]+(A[1]-R[1])*C],V=B+(O-B)*U;(W===0&&U===0||W===1&&U===1)&&($=L($)),e.put(k(V,...$),V-M,$[0]-m,W===void 0?D:Fe.arris)});if(y)for(let R of[v,c])e.net(1,1,(A,D)=>e.put(k(R,p[0]+l+A*2*(g-l),f[0]+l+D*(f[1]-f[0]-2*l)),A*2*g,D*(f[1]-f[0]),Fe.end));if(y){let R=e.index.length;for(let A=R-6;A<R;A+=3){let D=e.index[A+1];e.index[A+1]=e.index[A+2],e.index[A+2]=D}}})}return{W:o,H:n,at:r,solid:s,stock:h}}function hh(e,t,o){let{a:n,y:r,w:a,tall:i}=e,s=a+o;if(!i)return Array.from({length:t+1},(v,c)=>[n+s*wr(c/t*G0),r+s*Po(c/t*G0)]);let h=Array.from({length:t-5},(v,c)=>[n+s*wr(c/(t-6)*nn),r+.04+s*Po(c/(t-6)*nn)]),d=r-i-o;return[...h,h.at(-1),[n-s,d],[n-s,d],[n+s,d],[n+s,d],h[0]]}function v5(e,t,o){let n=U0[t.id],{W:r,H:a,solid:i,stock:s}=yh(e,t),h=-$l,d=o&&Fr.value,v=0;n.planks.forEach((x,S)=>{let y=S===n.planks.length-1,m=y?r:v+x,g=.0011*Po(S*2.4+1);s("y",[.004,a],[v,m],[h-g,g],{r:o?.0058:0,id:S+1,edges:[S?Fe.dark:Fe.wood,y?Fe.wood:Fe.dark],rows:4}),v=m});for(let[x,S]of n.straps.entries()){let y=(n.ledges||n.straps)[x];s("a",[.046,r-.046],[y-n.ledge,y+n.ledge],[h-.03,h+.001],{r:o?.009:0,id:8+x,rows:4});let m=[[0,.01806],[.012,.02494],[.04,.02451],[.08,.02107],[.128,.01591],[.162,.01075],[.172,.00903],[.18,.01161],[.1888,.01935],[.1984,.02451],[.2088,.02236],[.2192,.01419],[.2288,.005332],[.2336,688e-6]],g=o?m:m.filter((M,_)=>[0,1,4,6,9,11,13].includes(_));if(e.id=20+x,i([.11,S,-.002],()=>{for(let M=0;M<(o?4:1);M++)e.net(g.length-1,1,(_,k,z,u)=>{let[L,T]=g[u],R=da(.0042,T*.45),A=.0062-.0016*L/.23,D=o?[[-T,-.002],[-T+R,A],[0,A+(L>.176?.0036:.0012)],[T-R,A],[T,-.002]][M+z]:[z?T:-T,.005];e.put([L,S+D[0],D[1]],L,D[0],Fe.iron)})}),d?i([0,S,0],()=>qr(d.knuckle,([M,_,k])=>[M,S+_,k],e.put,e.index)):i([0,S,0],()=>e.turned([0,S,0],[0,1,0],o?[[-.071,0],[-.065,.0105],[-.057,.007],[-.055,.0128],[-.019,.0128],[-.019,.0116],[.019,.0116],[.019,.0128],[.055,.0128],[.057,.007],[.065,.0105],[.071,0]]:[[-.066,0],[-.066,.012],[.066,.012],[.066,0]],Fe.iron,o?8:5)),o)for(let M of[.046,.118])i([M,S,.004],()=>e.turned([M,S,.004],[0,0,1],[[0,.0088],[.0048,.007],[.007,0]],Fe.iron,7));if(o)for(let M=0;M<5;M++){let _=.105+M*(r-.21)/4;i([_,y,h-.029],()=>e.turned([_,y,h-.029],[0,0,-1],[[0,.008],[.0046,0]],Fe.iron,6))}}if(d){e.id=10;let x=d["brace_"+t.id];i([r/2,a/2,h-.011],()=>qr(x,([S,y,m])=>[S,y,h-m],e.put,e.index))}e.id=9,d?i([r/2,.03,.015],()=>{let{pos:x,index:S}=d.weather,y=[];for(let m=0;m<x.length;m+=3){let g=x[m]<0?.035+x[m]+.1:r-.01+x[m]-.1;y.push(e.put([g,x[m+1],x[m+2]],g-r/2,x[m+1],Fe.wood))}for(let m of S)e.index.push(y[m])}):s("a",[.035,r-.01],[.006,o?.056:.05],[0,.028],{r:o?.004:0,id:9,rows:o?3:1,ends:o});let{light:c}=n,p=o?c.tall?30:28:14;for(let[x,S]of[[.001,1],[h-.001,-1]]){e.id=30+S;let y=o?[[0,0],[0,.0175],[.005,.0228],[.0115,.0232],[.0185,.0155],[.026,.0133],[.0315,0]]:[[0,0],[.004,.022],[.022,.02],[.0315,0]],m=0,g=y.map(([z])=>hh(c,p,z));i([c.a,c.y,x],()=>e.net(y.length-1,g[0].length-1,(z,u,L,T)=>{L||(m=T?m+dh(y[T][0]-y[T-1][0],y[T][1]-y[T-1][1]):0),e.put([...g[T][L],x+S*y[T][1]],z*(c.tall?1.05:.75),m,Fe.turned)}));let M=hh(c,p,.001),_=x+S*.003;i([c.a,c.y,x-S*.02],()=>{let z=e.put([c.a,c.y,_],0,0,Fe.pane),u=M.map(([L,T])=>e.put([L,T,_],L-c.a,T-c.y,Fe.pane));for(let L=1;L<u.length;L++)e.index.push(z,u[L-1],u[L])});let k=(z,u,L)=>s(z,u,[L-.0055,L+.0055],S>0?[_-.002,_+.0105]:[_-.0105,_+.002],{r:o?.003:0,id:40,kind:Fe.turned,rows:1,ends:!1});c.tall?(k("y",[c.y-c.tall,c.y+.04+c.w],c.a),k("a",[c.a-c.w,c.a+c.w],c.y+.012)):(k("y",[c.y-c.w,c.y+c.w],c.a),k("a",[c.a-c.w,c.a+c.w],c.y))}let[f,l]=n.hand,b=o&&Fr.value;for(let[x,S]of[[.001,1],[h-.001,-1]]){e.id=50;let y=(g,M)=>i(M,()=>qr(b[g],([_,k,z])=>[f+_,l+k,x+S*z],e.put,e.index)),m=(g,M)=>1+(M<.45?(n.ring?.115:.05)*wr((n.ring?4:6)*g):0);if(b?y(n.ring?"rose4":"rose6",[f,l,x+S*.004]):i([f,l,x],()=>e.turned([f,l,x],[0,0,S],o?[[0,.046],[.0034,.046],[.0062,.041],[.008,.029],[.0145,.0212],[.0205,.0195]]:[[0,.046],[.006,.04],[.0205,.019]],Fe.iron,o?20:8,m)),o){let g=l-.118;i([f,g,x],()=>e.turned([f,g,x],[0,0,S],[[0,.026],[.0028,.025],[.004,.021],[.0044,0]],Fe.iron,18,M=>1/dh(wr(M)/.62,Po(M)/1.25)*1)),i([f,g,x],()=>e.turned([f,g+.006,x+S*.0046],[0,0,S],[[0,.0058],[2e-4,0]],Fe.dark,10)),i([f,g,x],()=>e.net(1,1,(M,_)=>e.put([f+(M-.5)*(.004+.004*(1-_)),g-.013+_*.018,x+S*.0048],0,0,Fe.dark)))}if(e.id=50+vh,b)y("boss",[f,l,x+S*.033]),n.ring?y("ring",[f,l-.04,x+S*.028]):y("lever",[f-.07,l,x+S*.04]);else if(i([f,l,x+S*.019],()=>e.turned([f,l,x+S*.019],[0,0,S],o?[[0,.0165],[.006,.0165],[.0085,.0145],[.0165,.0162],[.0245,.013],[.028,0]]:[[0,.016],[.026,.012],[.028,0]],Fe.iron,o?12:6)),n.ring){let M=o?20:10,_=Array.from({length:M+1},(k,z)=>{let u=z/M*G0+nn/2;return[f+.046*wr(u),l-.046+.006+.046*Po(u),x+S*(.03-.012*(1-Po(u)))]});i([f,l-.046,x+S*.03],()=>e.cord(_,k=>.0056+.0026*Po(nn*k)**4,Fe.iron,o?6:4,null,[0,0,1]))}else{let g=o?15:6,M=Array.from({length:g+1},(_,k)=>{let z=k/g,u=Bi(0,z-.8)/.2;return[f-.15*da(z/.8,1)-.013*Po(u*nn*.9),l+.01*Po(z*nn)-.005*z-.016*(1-wr(u*nn*.9)),x+S*(.034+.01*Po(da(1,z*2.2)*nn/2))]});i([f-.07,l,x+S*.04],()=>e.cord(M,_=>_<.001||_>.999?4e-4:.0118-.0052*_+.0022*Po(nn*da(1,_/.8))**2,Fe.iron,o?8:5,_=>1+.16*wr(2*_),[0,0,1]))}}let w=h-.003,E=l+.064;if(s("a",[r-.315,r-(Fr.value?.049:.031)],[E-.0085,E+.0085],[w-.0085,w],{r:o?.0022:0,id:60+xh,kind:Fe.iron,rows:2}),e.id=61,o){i([r-.315,E,h],()=>e.turned([r-.305,E,h],[0,0,-1],[[0,.017],[.0125,.017],[.0155,.013],[.0165,0]],Fe.iron,12));let x=r-.165;i([x,E+.012,h-.008],()=>e.cord([[x,E-.024,h+.002],[x,E-.024,h-.012],[x,E-.016,h-.0185],[x,E+.032,h-.0185],[x,E+.04,h-.012],[x,E+.04,h+.002]],.0048,Fe.iron,6,null,[1,0,0]))}}function x5(e,t,o){let n=U0[t.id],{W:r,solid:a,stock:i}=yh(e,t),s=-$l,h=n.hand[1]+.064;i("a",[-.055,r+.055],[-.052,-.0015],[-.118,t.side>0?.03:.034],{r:o?.008:.004,id:70,kind:Fe.sill,rows:o?16:6,dip:o?.0085:.006});let d=o&&Fr.value;if(d){e.id=71;for(let c of n.straps)a([-.02,c-.04,0],()=>qr(d.pintle,([p,f,l])=>[p,c+f,l],e.put,e.index));a([r-.038,h,s-.015],()=>qr(d.keep,([c,p,f])=>[r-.018+c,h+p,s-f],e.put,e.index))}else o&&(e.id=71,i("y",[h-.038,h+.034],[r-.0275,r-.024],[s-.036,s-.004],{r:.001,id:71,kind:Fe.iron,rows:1}),i("y",[h-.02,h-.009],[r-.04,r-.026],[s-.03,s-.003],{r:.002,id:71,kind:Fe.iron,rows:1}),a([r-.038,h,s-.016],()=>e.cord([[r-.036,h-.014,s-.016],[r-.043,h-.008,s-.016],[r-.046,h+.006,s-.016]],c=>.0045-.0015*c,Fe.iron,5,null,[0,0,1])));let v=Na[t.id];e.shift=c=>c,N1(e,v,t.side,o)}function wh(e,t,o){let n=$s();t(n,e,!0);let r=n.index.length;t(n,e,!1);let a=n.geometry(),i=a.index.array,s=new we(i.slice(0,r),1),h=new we(i.slice(r),1);return a.setIndex(s),a.computeBoundingBox(),a.computeBoundingSphere(),{geometry:a,lod:{near:s,far:null,on:"near",fine:[{error:o,index:h}]}}}var g5=e=>wh(e,v5,.006),y5=e=>wh(e,x5,.006),w5=`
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
${H1}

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

`;function ph(e,t,o,n,r=null,a={}){let i=U0[e.id],[s,h]=gh(e),d=Na[e.id],v=(b,w,E,x)=>({value:new ot(b,w,E,x)}),c=new ro({name:o?"door "+e.id+" still":e.paint}),p={uDoorAt:v(e.x[0],e.y[0],e.hinge[1],e.side),uDoorSize:{value:new Me(s,h)},uDoorLight:v(i.light.a,i.light.y,i.light.w,i.light.tall),uDoorHand:v(...i.hand,i.ring?1:0,i.ledge),uDoorStop:{value:Fr.value?.stop?.0362:0},uDoorStraps:{value:new Me(...i.straps)},uDoorLedges:{value:new Me(...i.ledges||i.straps)},uDoorPale:{value:new j(...i.pale)},uDoorDeep:{value:new j(...i.deep)},uDoorLamp:{value:new j(d.x,d.y,d.z)},uDoorMoves:n,uLanternOn:$r,uDoorHome:{value:new Le},uWindowSky:{value:null},uSkyShift:{value:0},uSkyNear:{value:0},...a};c.onBeforeCompile=b=>{r&&(r.updateWorldMatrix(!0,!1),p.uDoorHome.value.copy(r.matrixWorld).invert()),Object.assign(b.uniforms,p,{uWoodTile:mt}),b.vertexShader=`attribute vec3 made; attribute float own; uniform vec4 uDoorAt; uniform vec2 uDoorSize; uniform vec4 uDoorHand; uniform vec3 uDoorMoves; varying vec4 vDoor; varying vec3 vDoorP, vDoorN, vDoorEye, vDoorWorld;
vec3 drTurn(vec3 v,float a){ float s=sin(a),c=cos(a); return vec3(c*v.x-s*v.y,s*v.x+c*v.y,v.z); }
`+b.vertexShader.replace("#include <beginnormal_vertex>",`#include <beginnormal_vertex>
      float drPart=own<50.?0.:own<${vh}.?0.:own<${xh}.?1.:2.;
      float drAngle=drPart<.5?0.:drPart<1.5?uDoorMoves.y*(uDoorHand.z>.5?-.95:.50):uDoorMoves.y*.20;
      if(drPart>.5)objectNormal=drTurn(objectNormal,drAngle);`).replace("#include <begin_vertex>",`#include <begin_vertex>
      vDoorP=vec3(position.xy-uDoorAt.xy,(position.z-uDoorAt.z)*uDoorAt.w);
      if(drPart>.5){ vec2 c=uDoorAt.xy+(drPart<1.5?uDoorHand.xy:vec2(uDoorSize.x-.305,uDoorHand.y+.064)); transformed=vec3(c,0.)+drTurn(transformed-vec3(c,0.),drAngle); }
      vDoor=vec4(made,own-drPart*100.); vDoorN=objectNormal;
      vDoorWorld=(modelMatrix*vec4(transformed,1.)).xyz; vDoorEye=(cameraPosition-vDoorWorld)*mat3(modelMatrix);`),b.fragmentShader=jr+Nt+Ys+w5+b.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
      float drShine,drLit; vec3 drN=normalize(vDoorN+vec3(0.,0.,1e-5)); drN.z*=uDoorAt.w; vec3 drE=normalize(vDoorEye); drE.z*=uDoorAt.w;
      diffuseColor.rgb=doorPaint(vDoorP,vDoor,drN,drE,length(fwidth(vDoorP)),drShine,drLit);`)},c.customProgramCacheKey=()=>"the doors",t(c);let f=c.onBeforeCompile,l=c.customProgramCacheKey.bind(c);return c.onBeforeCompile=(b,w)=>{f(b,w),b.fragmentShader=b.fragmentShader.replace("#include <opaque_fragment>",`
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
      #include <opaque_fragment>`)},c.customProgramCacheKey=()=>l()+"-doors",ea(c,.744,"(1.-smoothstep(.45,.95,uDoorMoves.x))*smoothstep(-.030,-.012,vDoorP.z)","(uDoorHome*vec4(vDoorWorld,1.))"),c}function bh(e,t,o,n,r){let a={value:new j},i=g5(t),s=y5(t);e.geometry.dispose(),e.geometry=i.geometry,e.material=ph(t,o,!1,a,n,r);let h=new Ae(s.geometry,ph(t,o,!0,a,n,r));h.name="IQ_door_"+t.id;for(let[d,v]of[[e,i.lod],[h,s.lod]])Object.assign(d.userData,{lod:v,houseWarp:!0,keepPainted:!0,basic:d.material,doorMoves:a.value,doorHardware:d!==e}),d.receiveShadow=!0;return e.userData.beside=h,n.add(h),[e,h]}var b5="29b2840a",_h={value:null},Ni=null;function V0(e="./",t=b5){return Ni||(Ni=(async()=>{let{MeshoptDecoder:o}=await Re(()=>import("./meshopt_decoder.module-4EC74L3S.js"),"the shell's reader"),n=typeof WebAssembly=="object"&&o.supported?o:(await Re(()=>import("./meshopt_decoder_reference.module-4HGMMLP2.js"),"the shell's reader")).MeshoptDecoder,r=await Re(()=>fetch(e+"shell.bin?v="+t).then(a=>{if(!a.ok)throw new Error("shell.bin "+a.status);return a.arrayBuffer()}),"the house's shell");return await n.ready,_h.value=Ir(n,r),_h.value})().catch(o=>(console.warn("the house's shell stays as the world file has it:",o),null)),Ni)}function ts(e,t,o=!1){let n=e?.[o&&e[t+"_lite"]?t+"_lite":t];if(!n)return null;let r=n.pos.length/3,a=new Float32Array(r*2),i=new Uint8Array(r*4).fill(255);for(let h=0;h<r;h++)a[h*2]=n.made[h*3],a[h*2+1]=n.made[h*3+1];let s=new Ve;return s.setAttribute("position",new we(new Float32Array(n.pos),3)),s.setAttribute("uv",new we(a,2)),s.setAttribute("color",new we(i,4,!0)),s.setIndex(new we(n.index,1)),s.computeVertexNormals(),s.computeBoundingBox(),s.computeBoundingSphere(),s}var _5=`
      { vec2 at_=vPlasterLocal.xy; float al_=dot(at_,vec2(.83,1.17)), h_=vPlasterLocal.z;
        float edge_=.40+.045*(hwNoise(vec2(al_*1.3,3.1))-.5)+.022*(hwNoise(vec2(al_*5.7,8.3))-.5)+.008*(hwNoise(vec2(al_*23.,h_*9.))-.5);
        float coat_=1.-smoothstep(edge_-.035,edge_+.045,h_);
        outgoingLight*=mix(vec3(1.),vec3(.905,.885,.865)*(.97+.06*hwNoise(at_*vec2(3.1,3.1)+h_*2.)),coat_);
        float lift_=smoothstep(.27+.05*hwNoise(vec2(al_*2.1,1.7)),.0,h_),spot_=smoothstep(.62,.80,hwNoise(vec2(al_*31.,h_*37.))*.65+hwNoise(vec2(al_*7.,h_*9.))*.35+.25*lift_);
        outgoingLight=mix(outgoingLight,outgoingLight*vec3(.80,.71,.60),coat_*lift_*(.30+.45*spot_)); }`;function Sh(e){let t=e.clone();return t.name=e.name+" plinth",t.onBeforeCompile=(o,n)=>{e.onBeforeCompile.call(e,o,n);let r=o.fragmentShader.lastIndexOf("#include <opaque_fragment>");if(r<0||!/vPlasterLocal/.test(o.fragmentShader)){console.warn("the plinth's coat has no anchor");return}o.fragmentShader=o.fragmentShader.slice(0,r)+_5+`
`+o.fragmentShader.slice(r)},t.customProgramCacheKey=()=>e.customProgramCacheKey()+"+plinth",t.userData.warped=!0,t}var S5="2cfa7caf",Wi={value:null},Hi=null;function $0(e="./interior/",t=S5){return Hi||(Hi=(async()=>{let{MeshoptDecoder:o}=await Re(()=>import("./meshopt_decoder.module-4EC74L3S.js"),"the shore's reader"),n=typeof WebAssembly=="object"&&o.supported?o:(await Re(()=>import("./meshopt_decoder_reference.module-4HGMMLP2.js"),"the shore's reader")).MeshoptDecoder,r=await Re(()=>fetch(e+"shore.bin?v="+t).then(a=>{if(!a.ok)throw new Error("shore.bin "+a.status);return a.arrayBuffer()}),"the shore's things");return await n.ready,Wi.value=Ir(n,r),Wi.value})().catch(o=>(console.warn("the shore's things stay as they were drawn:",o),null)),Hi)}var E5="32921a89",Eh={value:null},M5=65535;function k5(e,t){let o=1-Math.abs(e)-Math.abs(t),n=e,r=t;o<0&&(n=(1-Math.abs(t))*Math.sign(e||1),r=(1-Math.abs(e))*Math.sign(t||1));let a=Math.hypot(n,o,r)||1;return[n/a,o/a,r/a]}function z5(e,t){let o=new DataView(t).getUint32(0,!0),n=JSON.parse(new TextDecoder().decode(new Uint8Array(t,4,o))),r=([i,s])=>new Uint8Array(t,4+o+i,s),a={};for(let[i,s]of Object.entries(n)){let h=new Uint8Array(s.count*8),d=new Uint8Array(s.count*4),v=new Uint8Array(s.tris*6);e.decodeVertexBuffer(h,s.count,8,r(s.at[0])),e.decodeVertexBuffer(d,s.count,4,r(s.at[1])),e.decodeIndexBuffer(v,s.tris*3,2,r(s.at[2]));let c=new Uint16Array(h.buffer),p=new Float32Array(s.count*3),f=new Float32Array(s.count*3),l=new Float32Array(s.count),b=new Float32Array(s.count);for(let x=0;x<s.count;x++){for(let S=0;S<3;S++)p[x*3+S]=s.box[S][0]+c[x*4+S]/M5*s.box[S][1];f.set(k5(d[x*4]/127.5-1,d[x*4+1]/127.5-1),x*3),l[x]=d[x*4+2]/255,b[x]=d[x*4+3]/255}let[,w,E]=i.match(/^([a-z]+)\d+([dp])$/);(a[w]??={d:[],p:[]})[E].push({name:i,pos:p,nrm:f,edge:l,crack:b,index:new Uint16Array(v.buffer),tris:s.tris})}for(let i of Object.values(a))for(let s of["d","p"])i[s].sort((h,d)=>h.name<d.name?-1:1);return a}var Pi=null;function Oi(e=!1,t="./",o=E5){return Pi||(Pi=(async()=>{let{MeshoptDecoder:n}=await Re(()=>import("./meshopt_decoder.module-4EC74L3S.js"),"the stones' reader"),r=typeof WebAssembly=="object"&&n.supported?n:(await Re(()=>import("./meshopt_decoder_reference.module-4HGMMLP2.js"),"the stones' reader")).MeshoptDecoder,a=await Re(()=>fetch(t+`shore-rocks-${e?"phone":"desk"}.bin?v=`+o).then(i=>{if(!i.ok)throw new Error("shore-rocks "+i.status);return i.arrayBuffer()}),"the lake's stones");return await r.ready,Eh.value=z5(r,a),Eh.value})().catch(n=>(console.warn("the lake's stones are carved here instead:",n),null)),Pi)}var{sin:ns,cos:L5,PI:Mh}=Math,T5={low:{top:.135,half:.918,from:8.1,pitch:.19666},high:{top:.25,half:.757,from:7.67,pitch:.18},x:1.466,thick:.045,gap:.007,set:.028,ground:-.85};function A5(e,t,o){let r=[[e-.003,0]];if(o>0)for(let a=0;a<=4;a++){let i=a/4*Mh/2;r.push([o-o*ns(i),o-o*L5(i)])}else r.push([.003,0],[0,.003]);return r.push([0,t-.004],[.004,t],[e-.003,t],[e,t-.003],[e,.003]),r}function R5(e,t,o,n,r,a,i,s,h,d=6){let v=A5(r,i,s),c=v.length,p=[];for(let f=0;f<=d;f++){let l=f/d,b=t+(o-t)*l,w=.0024*ns(Mh*l)+9e-4*ns(h*3.1)+.0011*(l-.5)*ns(h*5.3);p.push(v.map(([E,x])=>[b,a-x-w*(1-E/r*.4)-.0012*(E/r)*ns(h*7.7),-(n-E)]))}for(let f=0;f<d;f++)for(let l=0;l<c;l++){let b=p[f][l],w=p[f][(l+1)%c],E=p[f+1][(l+1)%c],x=p[f+1][l];e.push(b,w,E,b,E,x)}for(let[f,l]of[[p[0],!0],[p[d],!1]])for(let b=1;b<c-1;b++)e.push(...l?[f[0],f[b+1],f[b]]:[f[0],f[b],f[b+1]])}function os(e,[t,o,n],[r,a,i]){let s=[t,r],h=[o,a],d=[n,i],v=(p,f,l)=>[s[p],h[f],d[l]],c=[[[0,0,0],[0,1,0],[1,1,0],[1,0,0]],[[0,0,1],[1,0,1],[1,1,1],[0,1,1]],[[0,0,0],[0,0,1],[0,1,1],[0,1,0]],[[1,0,0],[1,1,0],[1,1,1],[1,0,1]],[[0,1,0],[0,1,1],[1,1,1],[1,1,0]],[[0,0,0],[1,0,0],[1,0,1],[0,0,1]]];for(let p of c){let f=p.map(([l,b,w])=>v(l,b,w));e.push(f[0],f[1],f[2],f[0],f[2],f[3])}}function D5(e,t){let o=[0,1,2].map(n=>e.slice(t).reduce((r,a)=>r+a[n],0)/(e.length-t));for(let n=t;n<e.length;n+=3){let[r,a,i]=[e[n],e[n+1],e[n+2]],s=r.map((v,c)=>a[c]-v),h=r.map((v,c)=>i[c]-v);[s[1]*h[2]-s[2]*h[1],s[2]*h[0]-s[0]*h[2],s[0]*h[1]-s[1]*h[0]].reduce((v,c,p)=>v+c*(r[p]+a[p]+i[p]-3*o[p]),0)<0&&(e[n+1]=i,e[n+2]=a)}}function kh(){let e=[],t=T5,o=n=>{let r=e.length;n(),D5(e,r)};for(let[n,r]of[["low",t.ground],["high",t.low.top]]){let a=t[n],i=t.x-a.half,s=t.x+a.half,h=a.from+3*a.pitch;for(let f=0;f<3;f++){let l=a.from+f*a.pitch+(f?t.gap/2:0),b=a.from+(f+1)*a.pitch-(f<2?t.gap/2:0);o(()=>R5(e,i,s,b,b-l,a.top,t.thick,f===2?.017:0,f+(n==="high"?4:0)))}let d=-(h-t.set),v=a.top-t.thick,c=-7.62,p=-t.low.from;o(()=>os(e,[i+.012,r,d],[s-.012,v,d+.022]));for(let f of[i+.006,s-.046])n==="low"?o(()=>os(e,[f,r,d],[f+.04,v,c])):(o(()=>os(e,[f,t.ground,p+.002],[f+.04,v,c])),o(()=>os(e,[f,r,d],[f+.04,v,p+.002])));if(n==="low")for(let[f,l]of[[i+.006,t.x-t.high.half+.006],[t.x+t.high.half-.006,s-.006]])o(()=>os(e,[f,v,p+.002],[l,a.top-.002,c]))}return e}function rs(e){let t=Object.entries(e.attributes),o=e.attributes.position?.count||0;if(e.index||o<6||e.groups.length||Object.keys(e.morphAttributes).length||t.some(([,d])=>d.isInterleavedBufferAttribute||d.isInstancedBufferAttribute||d.isGLBufferAttribute||!d.array||d.count!==o))return e;let n=t.map(([,d])=>({bytes:new Uint8Array(d.array.buffer,d.array.byteOffset,d.array.byteLength),size:d.itemSize*d.array.BYTES_PER_ELEMENT})),r=new Int32Array(2**Math.ceil(Math.log2(o*2))).fill(-1),a=r.length-1,i=new(o>65535?Uint32Array:Uint16Array)(o),s=[],h=(d,v)=>{for(let{bytes:c,size:p}of n)for(let f=0,l=d*p,b=v*p;f<p;f++)if(c[l+f]!==c[b+f])return!1;return!0};for(let d=0;d<o;d++){let v=2166136261;for(let{bytes:p,size:f}of n)for(let l=d*f,b=l+f;l<b;l++)v=Math.imul(v^p[l],16777619);let c=(v^v>>>15)&a;for(;r[c]>=0&&!h(d,s[r[c]]);)c=c+1&a;r[c]<0&&(r[c]=s.length,s.push(d)),i[d]=r[c]}if(s.length>o*.9)return e;for(let[d,v]of t){let c=new v.array.constructor(s.length*v.itemSize);s.forEach((p,f)=>c.set(v.array.subarray(p*v.itemSize,(p+1)*v.itemSize),f*v.itemSize)),e.setAttribute(d,new we(c,v.itemSize,v.normalized))}return e.setIndex(new we(i,1)),e}function Ci(e,t){let o=new Ve;for(let[n,r]of Object.entries(e.attributes)){let a=r.itemSize,i=new r.array.constructor(t.length*3*a);t.forEach((s,h)=>i.set(r.array.subarray(s*a,(s+3)*a),h*3*a)),o.setAttribute(n,new we(i,a,r.normalized))}return o}function j0(e,t,o,n){let r=new Ae(t,o);r.name=n,r.castShadow=e.castShadow,r.receiveShadow=e.receiveShadow,r.userData={...e.userData},r.position.copy(e.position),r.quaternion.copy(e.quaternion),r.scale.copy(e.scale),e.parent.add(r)}function zh({planks:e,house:t,slab:o,light:n,rear:r}){e.updateWorldMatrix(!0,!1);let a=t.matrixWorld.clone().invert().multiply(e.matrixWorld),i=new j;s(),r&&(d(),h()),rs(e.geometry);function s(){let v=e.geometry.index?e.geometry.toNonIndexed():e.geometry.clone(),c=v.attributes.position,p=[],f=-1e9,l=1e9;for(let x=0;x<c.count;x+=3){if([0,1,2].every(m=>(i.fromBufferAttribute(c,x+m).applyMatrix4(a),n0.old(i.x,i.y,i.z))))continue;let S=0,y=0;for(let m=0;m<3;m++)i.fromBufferAttribute(c,x+m).applyMatrix4(a),S+=i.x/3,y+=i.z/3;if(!(S>1.3&&S<3.16&&y>.62&&y<1.56)){p.push(x);continue}for(let m=0;m<3;m++)i.fromBufferAttribute(c,x+m).applyMatrix4(e.matrixWorld),f=Math.max(f,i.y),l=Math.min(l,i.y)}if(f<=-1e8)return;e.geometry.dispose(),e.geometry=Ci(v,p),l-=.23;let b=f-l,w=Cd(o.w,b,o.d);w.applyMatrix4(new Le().makeBasis(o.x,new j(0,1,0),o.z).setPosition(o.at.x,l+b/2,o.at.z)),w.applyMatrix4(e.matrixWorld.clone().invert());let E=e.material.clone();n(E),Fd(E),j0(e,w,E,"IQ_door_step_stone")}function h(){let v=e.geometry.index?e.geometry.toNonIndexed():e.geometry,c=v.attributes.position,p=[],f=-1;for(let E=0;E<c.count;E+=3){let x=0,S=0,y=0;for(let m=0;m<3;m++)i.fromBufferAttribute(c,E+m).applyMatrix4(a),x+=i.x/3,S+=i.y/3,y+=i.z/3;if(x>.45&&x<2.5&&y<-7.62&&y>-8.8&&S<.3&&S>-.95){f<0&&(f=E);continue}p.push(E)}if(f<0)return;let l=kh(),b=new Ve,w=a.clone().invert();for(let[E,x]of Object.entries(v.attributes)){if(E==="normal")continue;let S=x.itemSize,y=new Float32Array(l.length*S);l.forEach((m,g)=>{if(E==="position")i.set(...m).applyMatrix4(w),y.set([i.x,i.y,i.z],g*3);else for(let M=0;M<S;M++)y[g*S+M]=x.getComponent(f,M)}),b.setAttribute(E,new we(y,S))}b.computeVertexNormals(),e.geometry.dispose(),e.geometry=Ci(v,p),j0(e,b,e.material,"IQ_back_steps")}function d(){let v=e.geometry.index?e.geometry.toNonIndexed():e.geometry,c=v.attributes.position,p=[],f=[];for(let E=0;E<c.count;E+=3){let x=0,S=0,y=0,m=1e9;for(let M=0;M<3;M++)i.fromBufferAttribute(c,E+M).applyMatrix4(a),x+=i.x/3,S+=i.y/3,y+=i.z/3,m=Math.min(m,i.y);(x>r.x[0]-.08&&x<r.x[1]+.08&&y>r.hinge[1]-.105&&y<r.hinge[1]+.035&&m>r.y[0]-.025&&S>r.y[0]+.01?f:p).push(E)}if(!f.length)return;let l=Ci(v,p),b=Ci(v,f);for(let E of[l,b])E.computeBoundingSphere(),E.computeBoundingBox();v!==e.geometry&&v.dispose(),e.geometry.dispose(),e.geometry=l;let w=e.material.clone();w.onBeforeCompile=e.material.onBeforeCompile,w.customProgramCacheKey=e.material.customProgramCacheKey,w.color.multiply(new no(...r.tint)),w.name=e.material.name+"_frame",j0(e,b,w,"IQ_rear_door_frame"),rs(b)}}function Lh(e,t){let o=e.index,n=e.attributes.position;if(!o)return 0;let r=new Map,a=[],i=new Int32Array(n.count);for(let S=0;S<n.count;S++){let y=[n.getX(S),n.getY(S),n.getZ(S)],m=y.map(g=>Math.round(g*1e4)).join();r.has(m)||(r.set(m,a.length),a.push(y)),i[S]=r.get(m)}let s=a.length,h=(S,y)=>S<y?S*s+y:y*s+S,d=new Map;for(let S=0;S<o.count;S+=3)for(let y=0;y<3;y++){let m=i[o.getX(S+y)],g=i[o.getX(S+(y+1)%3)];m!==g&&d.set(h(m,g),(d.get(h(m,g))||0)+1)}let v=[...d].filter(([,S])=>S===1).map(([S])=>[Math.floor(S/s),S%s]),c=[...new Set(v.flat())],p=new Map;for(let[S,y]of v){let m=a[S],g=a[y].map((k,z)=>k-m[z]),M=Math.hypot(...g);if(M<2*.004)continue;let _=[];for(let k of c){let z=[a[k][0]-m[0],a[k][1]-m[1],a[k][2]-m[2]],u=(z[0]*g[0]+z[1]*g[1]+z[2]*g[2])/M/M;u*M<.004||(1-u)*M<.004||Math.hypot(z[0]-u*g[0],z[1]-u*g[1],z[2]-u*g[2])<.001&&_.push(k)}_.length&&p.set(h(S,y),_)}if(!p.size)return 0;let f=[],l=[...i],b=[],w=S=>a[l[S]],E=S=>{for(let y=0;y<3;y++){let m=S[y],g=S[(y+1)%3],M=S[(y+2)%3],_=w(m),k=w(g),z=p.get(h(l[m],l[g]))||p.get(S.cut?.[y]);if(!z)continue;let u=k.map((C,U)=>C-_[U]),L=u[0]**2+u[1]**2+u[2]**2,T=C=>((a[C][0]-_[0])*u[0]+(a[C][1]-_[1])*u[1]+(a[C][2]-_[2])*u[2])/L,R=z.map(C=>[T(C),C]).filter(([C])=>C>1e-4&&C<1-1e-4).sort((C,U)=>C[0]-U[0]);if(!R.length)continue;let[A,D]=R[R.length>>1],B=n.count+f.length,O=S.cut?.[y]??h(l[m],l[g]);f.push([m,g,A]),l.push(D);let P=[m,B,M],W=[B,g,M];P.cut=[O,void 0,S.cut?.[(y+2)%3]],W.cut=[O,S.cut?.[(y+1)%3],void 0],E(P),E(W);return}b.push(S[0],S[1],S[2])};for(let S=0;S<o.count;S+=3)E([o.getX(S),o.getX(S+1),o.getX(S+2)]);let x=n.count+f.length;for(let[S,y]of Object.entries(e.attributes)){let m=y.itemSize,g=new t(new y.array.constructor(x*m),m,y.normalized);for(let M=0;M<n.count;M++)for(let _=0;_<m;_++)g.setComponent(M,_,y.getComponent(M,_));f.forEach(([M,_,k],z)=>{let u=n.count+z;for(let L=0;L<m;L++)g.setComponent(u,L,S==="position"?a[l[u]][L]:g.getComponent(M,L)*(1-k)+g.getComponent(_,L)*k)}),e.setAttribute(S,g)}return e.setIndex(new t(new(x>65535?Uint32Array:Uint16Array)(b),1)),f.length}function Th(e){let t=e.index,o=e.attributes.position;if(!t)return 0;let n=new Map,r=Int32Array.from({length:o.count},(v,c)=>c),a=v=>{for(;r[v]!==v;)v=r[v]=r[r[v]];return v};for(let v=0;v<o.count;v++){let c=[o.getX(v),o.getY(v),o.getZ(v)].map(p=>Math.round(p*1e3)).join();n.has(c)?r[a(v)]=a(n.get(c)):n.set(c,v)}for(let v=0;v<t.count;v+=3){let c=a(t.getX(v));r[a(t.getX(v+1))]=c,r[a(t.getX(v+2))]=c}let i=new Map;for(let v=0;v<t.count;v+=3){let c=a(t.getX(v)),p=i.get(c)||i.set(c,{n:0,lo:[1e9,1e9,1e9],hi:[-1e9,-1e9,-1e9]}).get(c);p.n++;for(let f=0;f<3;f++){let l=t.getX(v+f);[o.getX(l),o.getY(l),o.getZ(l)].forEach((b,w)=>{p.lo[w]=Math.min(p.lo[w],b),p.hi[w]=Math.max(p.hi[w],b)})}}let s=v=>{let c=i.get(v),[p,f,l]=c.hi.map((b,w)=>b-c.lo[w]);return c.n<=24&&p<.4&&l<.4&&p>.1&&l>.1&&f>4},h=[];for(let v=0;v<t.count;v+=3)s(a(t.getX(v)))||h.push(t.getX(v),t.getX(v+1),t.getX(v+2));let d=(t.count-h.length)/3;return d&&e.setIndex(new t.constructor(new t.array.constructor(h),1)),d}var Ah={waterLevel:.02,polygon:[[-7.987894694399442,-22.549935341269553],[-7.9771248615490435,-22.70002537855673],[-7.956132778892359,-22.841797932956577],[-7.9154523742137695,-22.997999377431473],[-7.867172068752532,-23.131831141397704],[-7.828849046631001,-23.2164294842829],[-7.75160247476648,-23.35458339250706],[-7.641948295944461,-23.51343848504676],[-7.514208167223112,-23.64982440836896],[-7.336780399498208,-23.79168626844341],[-7.107035874805265,-23.949429633356683],[-7.078409245022858,-23.94180337429376],[-6.99611732992006,-23.680307416175722],[-6.972159842021256,-23.593489317509714],[-6.940715121485183,-23.44358450252468],[-6.92589407647665,-23.26455149443727],[-6.929736836264584,-23.168526754231056],[-6.942886506066648,-23.032273676371776],[-6.973367385879903,-22.868357359752338],[-7.001719549127445,-22.77114103295838],[-7.043137963754038,-22.65590984496234],[-7.0871245666938485,-22.557976906402487],[-7.173073877334716,-22.406881644748765],[-7.240863331073182,-22.306325083134613],[-7.3325329328049635,-22.195155241179748],[-7.388805444456387,-22.138347527698798],[-7.519572131189774,-22.02806122001669],[-7.8229065805350695,-21.796120778863962],[-7.845394800355291,-21.80435338801289],[-7.94134316677993,-22.177827766216243],[-7.9742718719461765,-22.335138472207138],[-7.987497899897865,-22.462030493944205]],center:[-7.456798273348511,-22.890403912711033]};var K0={center:[-1.7501424551010132,3.8930039405822754,-4.386573791503906],lit_srgb:[231,212,193],shade_srgb:[65,69,61],source_median_srgb:[241,236,227],changed_foot_faces:[0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31,32,33,34,35,36,37,38,39,40,41,42,43,44,45,46,47,48,49,50,51,52,53,54,55,56,57,58,59,60,61,62,63,64,65,66,67,68,69,70,71,72,73,74,75,76,77,78,79,80,81,82,83,84,85,86,87,88,89,90,91,92,93,94,95,96,97,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,114,115,116,117,118,119,120,121,122,123,124,125,126,127,128,129,130,131,132,133,134,135,136,137,138,139,140,141,142,143,144,145,146,147,148,149,150,151,152,153,154,155,156,157,158,159,160,161,162,163,164,165,166,167,168,169,2908,2909,2910,2911,2912,2913,2914,2915,2916,2917,2918,2919,2920,2921,2922,2923,2924,2925,2926,2927,2928,2929,2930,2931,2932,2933,2934,2935,2936,2937,2938,2939,2940,4063,4067,4068,4072,4073,4077,4223,4224,4225,4226,4227,4229,4230,4231,4234,4235,4236,4414,4415,19439,19440,19441],weathered_corners:[-4.984452296074341,-.7439188854702072,7.915547703925659,7.7821],texture_source:"reference/textures/facade/whole-house-oil-v171.png",rear_shade_srgb:[124,119,103],front_lit_srgb:[222,190,165],side_texture_strength:.22};var Fi={materials:{WEB_HM_home_window_4:{reflection:.94,blur:1},WEB_HM_home_window_18:{reflection:1.02,blur:.92},WEB_HM_home_window_19:{reflection:.52,blur:1.25,interior:0},WEB_HM_home_window_20:{reflection:1.05,blur:.8,interior:0,frontDaylight:1,frontGlazing:1,sideCurtains:0},WEB_HM_home_window_21:{reflection:1.05,blur:.8,interior:0,frontDaylight:1,frontGlazing:1,sideCurtains:0},WEB_HM_home_window_22:{reflection:1.05,blur:.8,interior:0,roomVariation:.045,blindOpening:0,frontDaylight:1,frontGlazing:1,sideCurtains:0},WEB_HM_home_window_23:{reflection:1.05,blur:.8,interior:0,roomVariation:.045,blindOpening:0,frontDaylight:1,frontGlazing:1,sideCurtains:0},WEB_HM_home_window_24:{reflection:1.05,blur:1,frontGlazing:1,frontDaylight:0,interior:0,blindOpening:0,sideCurtains:0,roomVariation:0,lift:.6},WEB_HM_home_window_25:{reflection:.84,blur:1.45},WEB_HM_home_window_32:{reflection:1.05,blur:.8,interior:0,roomVariation:.045,blindOpening:0,frontDaylight:1,frontGlazing:1,sideCurtains:0},WEB_HM_home_window_33:{reflection:1.05,blur:.8,interior:0,roomVariation:.045,blindOpening:0,frontDaylight:1,frontGlazing:1,sideCurtains:0},WEB_HM_home_window_34:{reflection:1.05,blur:.8,interior:0,roomVariation:.045,blindOpening:0,frontDaylight:1,frontGlazing:1,sideCurtains:0},WEB_HM_home_window_35:{reflection:1.05,blur:.8,interior:.94,roomVariation:-.025,blindOpening:0,frontDaylight:1,frontGlazing:1,sideCurtains:1},WEB_HM_home_window_36:{reflection:1.05,blur:.8,interior:.94,roomVariation:.045,blindOpening:0,frontDaylight:1,frontGlazing:1,sideCurtains:1}},views:{original:{label:"Front upper left \u2014 closed curtains",eye:[1.3976149559020996,5.089506149291992,2.7602779865264893],target:[-.7384145855903625,5.089506149291992,.9640572667121887],fov:50},gathered:{label:"Front upper middle \u2014 closed curtains",eye:[4.105578891932964,5.188506126403809,-.45997825264930725],target:[1.969549410045147,5.188506126403809,-2.256199389696121],fov:50},closed:{label:"Front upper right \u2014 closed curtains",eye:[6.437035083770752,5.152506351470947,-3.2324986457824707],target:[4.3010053634643555,5.152506351470947,-5.028719902038574],fov:50},cafe:{label:"Front lower left \u2014 parted curtains",eye:[1.4343006610870361,3.1015024185180664,2.7166526317596436],target:[-.7017291188240051,3.1015024185180664,.9204317927360535],fov:50},swept:{label:"Front lower right \u2014 parted curtains",eye:[6.428346157073975,3.058502435684204,-3.2221665382385254],target:[4.292316436767578,3.058502435684204,-5.018387317657471],fov:50},roller:{label:"Rear upper left \u2014 roller",eye:[-8.710698127746582,5.148006439208984,-7.430671691894531],target:[-6.3545379638671875,5.148006439208984,-5.449339389801025],fov:50},roman:{label:"Rear upper right \u2014 roman",eye:[-5.94320011138916,5.148006439208984,-10.721724510192871],target:[-3.587040424346924,5.148006439208984,-8.740392684936523],fov:50},privacy:{label:"Small side window \u2014 privacy",eye:[-5.303554058074951,5.439507007598877,3.4764301776885986],target:[-4.0807085037231445,5.439507007598877,2.022246837615967],fov:50},attic:{label:"Attic window \u2014 centered",eye:[4.003900057220459,7.463011093139649,-11.229307524108886],target:[2.372250324630737,7.463011093139649,-9.288982740783691],fov:50}}};var br={points:[[-5.089419841766357,-7.194624722003937],[-5.43648081715508,-7.290950428933904],[-5.748990816535627,-7.428363466648519],[-6.038466831910721,-7.593168058219567],[-6.316425855283091,-7.771668426718831],[-6.558851281868285,-8.02407998877454],[-6.7608025342595734,-8.366365001993307],[-6.978364302466784,-8.68938999367238],[-7.22227557895765,-8.97978026500778]],width:.48,door_shift_local_x:-.7634999960743412,moved_vertices:1336};var se={about:"The Blender names the viewer depends on, by the role each plays. main.js reads them as M.* and carries no name of its own; tests/world-manifest.test.mjs checks every entry against web/island_world.glb, so a rename in Blender fails a test instead of the look.",nodes:{island:"WEB_island",meadow:"WEB_meadow",meadowTable:"WEB_meadow_table",house:"WEB_HM_home",tree:"WEB_HM_tree_og",water:"WEB_water"},materials:{housePaintRetint:"WEB_HM_home_paint_8",houseRearDoor:"WEB_HM_home_paint_9",houseRoofBoards:"WEB_HM_home_paint_0",houseRoofEdgeTrim:"WEB_HM_home_paint_39",houseEavesFront:"WEB_HM_home_paint_26",houseSillFlowers:"WEB_HM_home_garden_37",doorStep:"WEB_HM_home_garden_27",chimneyFlue:"WEB_HM_home_paint_17",pier:"WEB_HM_shore_paint_1",boat:"WEB_HM_shore_paint_0",rope:"WEB_HM_shore_paint_2",ground:"WEB_island_mat",roofPaint1:"WEB_HM_home_paint_1",roofPaint2:"WEB_HM_home_paint_2"},pictures:{oak:"aged-oak",timber:"oil_EaveTimber"},prefixes:{housePart:"WEB_HM_home_",houseWindow:"WEB_HM_home_window_",housePlaster:"WEB_HM_home_plaster_",houseGarden:"WEB_HM_home_garden_",houseFlashing:"WEB_HM_home_flashing_",houseChimney:"WEB_HM_home_chimney_"},substrings:{house:"home",bench:"HM_bench",clothes:"clothes",bark:"IllustratedBark",leaf:"IllustratedLeaf",oil:"_Oil",petal:"petal"},optional:{about:"roles a world file may lack, the viewer handling both: the shipped crown's leaf cards leave the core with blender/scripts/remove_old_crown.py (V288; the grown tree's atlas is then web/tree-leaf-atlas.*)",substrings:["leaf"]}};var Ii=new URLSearchParams(location.search).has("embed")&&window.parent!==window,Rh=[],Dh=e=>{Rh.push(e)},Bh=!1,Nh=()=>{Bh=!0},kt=e=>{for(let t of Rh)t(e);Ii&&!Bh&&window.parent.postMessage({isola:"v1",...e},location.origin)},O5={opening:!1};function Hh(e,t,o){return new Promise(n=>{let r=null,a=!1,i=()=>{clearTimeout(s),removeEventListener("message",h),n(r)},s=setTimeout(()=>{a||i()},2500);function h(d){d.origin!==location.origin||!d.data||(d.data.isola==="ack"?(a=!0,O5.opening=!!d.data.opening):d.data.isola==="go"&&(d.data.world instanceof Blob&&(r=d.data.world),i()))}addEventListener("message",h),kt({type:"hello",glb:e,build:t,bytes:o})})}var Y0="isola-back",C5=10*6e4,Wh=()=>{try{return globalThis.sessionStorage}catch{return null}},X0=e=>Math.round(e*1e4)/1e4,qi=(e,t)=>Array.isArray(e)&&e.length===t&&e.every(Number.isFinite);function Ph(e,t=Wh(),o=Date.now()){if(!qi(e?.eye,3)||!qi([e.yaw,e.pitch],2))return!1;try{return t.setItem(Y0,JSON.stringify({...e,eye:e.eye.map(X0),yaw:X0(e.yaw),pitch:X0(e.pitch),t:o})),!0}catch{return!1}}function Oh(e=Wh(),t=Date.now()){let o=null;try{o=JSON.parse(e.getItem(Y0)),e.removeItem(Y0)}catch{return null}return o&&qi(o.eye,3)&&qi([o.yaw,o.pitch],2)&&t-o.t>=0&&t-o.t<C5?{eye:o.eye,yaw:o.yaw,pitch:o.pitch,hour:Number.isFinite(o.hour)?o.hour:0,inside:!!o.inside,bench:!!o.bench}:null}function Ch({camera:e,fly:t,free:o}){let n=null;return{step(){if(!o())return;let r=e.position;n||={eye:[0,0,0]},n.eye[0]=r.x,n.eye[1]=r.y,n.eye[2]=r.z,n.yaw=t.yaw,n.pitch=t.pitch,n.inside=!!globalThis.HOUSE_WALK?.within},get last(){return n}}}async function Fh(e,{lookat:t,house:o,hours:n,stall:r=60,second:a=1e3}){let i=!1,s,h,d=async()=>{if(e.inside&&(await o.load(),i||o.state!=="ready"))return!1;let[c,p,f]=e.eye,l=Math.cos(e.pitch);if(t(c,p,f,c-Math.sin(e.yaw)*l,p+Math.sin(e.pitch),f-Math.cos(e.yaw)*l),e.hour){let b=await n();if(i)return!0;b?.set(e.hour)}return!0},v=new Promise(c=>{s=ri(r,()=>c(!1),a);let p=-1;h=setInterval(()=>{o.progress!==p&&(p=o.progress,s.heard())},a/4)});try{return await Promise.race([d(),v])}catch(c){return console.warn("not back where one was",c),!1}finally{i=!0,clearInterval(h),s.end()}}function Ih(e){let t=e.geometry,{position:o,uv:n}=t.attributes;if(n?.count!==288||o.count!==n.count)return null;let r=Array.from({length:32},()=>new j),a=new Uint8Array(32),i=new j,s=new we(new Float32Array(n.count*3),3);for(let l=0;l<n.count;l++){let b=Math.round(31*n.getX(l));if(b<0||b>31)return null;n.getY(l)<.99&&(r[b].add(i.fromBufferAttribute(o,l).applyMatrix4(e.matrixWorld)),a[b]++)}if(a.some(l=>l!==8))return null;let h=new j(.006,0,.06),d=new Float32Array(32),v=new j,c=0,p=0,f=0;for(let l=0;l<r.length;l++){let b=Math.max(0,(l-2)/29),w=4*b*(1-b);r[l].multiplyScalar(1/a[l]).addScaledVector(h,wo.smoothstep(b,.9,1)),l&&(i.subVectors(r[l],r[l-1]),d[l]=d[l-1]+i.length(),i.normalize(),v.addScaledVector(i,b-p),c+=i.y*(w-f)),p=b,f=w}if(Math.abs(c)<.01)return null;for(let l=0;l<n.count;l++){let b=Math.round(31*n.getX(l));s.setXYZ(l,Math.max(0,(b-2)/29),d[b],n.getY(l))}return t.setAttribute("cord",s),{eye:r[2],sag:v.divideScalar(c),tie:h}}var qh=`
  vLay=cord;
  float t=cord.x;
  vec3 shift=cross(spin,uEye-uBoatC)+vec3(0.,uBoatHeave,0.);
  if(t==0.) rB+=cross(spin,rB)+vec3(0.,uBoatHeave,0.);
  else {
    rB+=shift*(1.-t)+uTie*smoothstep(.9,1.,t);
    rB.y+=4.*t*(1.-t)*dot(uSag,shift);
  }
`,Gh=`
  {
    float lay=vLay.y*30.-3.*vLay.z, k=fwidth(lay), st=abs(fract(lay)-.5)*2., w=max(.03,1.2*k), far_=smoothstep(.22,.60,k);
    float wrap=1.-smoothstep(.018,.048,min(vLay.x,1.-vLay.x)), fine=1.-smoothstep(.09,.4,fwidth(vLay.y)*88.);
    float yarn=.5+.25*sin(vLay.y*611.+vLay.z*37.)+.25*sin(vLay.y*283.-vLay.z*61.);
    vec3 cord_=mix(vec3(.215,.132,.064),vec3(.370,.250,.135),.8*smoothstep(.52-w,.52+w,st+.10*(yarn-.5)))*(.90+.20*mix(.5,yarn,fine));
    cord_=mix(cord_,vec3(.052,.031,.022),.9*(1.-smoothstep(.10,.10+w,st)));
    outgoingLight=mix(cord_,vec3(.225,.143,.074),far_);
    outgoingLight*=1.-wrap*(.32+.27*fine*sin(6.2831853*88.*vLay.y));
  }
`;var Uh="textureGrad(uWoodTile,at,clamp(dFdx(g),-px,px)*s,clamp(dFdy(g),-px,px)*s)";if(!Nt.includes(Uh))throw new Error("shore-wood: the read in wood-brush.js has changed");var Vh=Nt.replace(Uh,()=>"textureLod(uWoodTile,at,log2(max(1.,px*.76*float(textureSize(uWoodTile,0).x))))");var{sin:_r,cos:Gi,PI:as,abs:So,min:gt,max:st,hypot:ss,floor:Q0,sign:F5}=Math,Ke=(e,t,o)=>new j(e,t,o),$h={c:[-7.45679827,-22.89040391],axis:[.3278029,-.94474613]},I5=1,q5=2,jh=3,G5=4,Kh=5,U5=6,Xh=7,Yh=8,Zh=9,Qh=10,V5=11,$5=[[[.026,-.117],[.125,-.1072],[.226,-.106],[.32,-.1045],[.402,-.074],[.464,-.012],[.4985,.1]],[[.026,-.117],[.123,-.1065],[.221,-.105],[.313,-.1015],[.3925,-.071],[.4535,-.011],[.4862,.1016]],[[.026,-.113],[.1175,-.102],[.21,-.099],[.2965,-.0905],[.3695,-.0555],[.424,.0035],[.458,.1075]],[[.025,-.1025],[.1075,-.09],[.192,-.0855],[.269,-.07],[.332,-.031],[.378,.0255],[.412,.118]],[[.025,-.087],[.0955,-.0715],[.1675,-.0595],[.231,-.034],[.2785,.0105],[.311,.067],[.346,.136]],[[.028,-.06],[.0775,-.0365],[.127,-.01],[.163,.027],[.19,.0675],[.214,.11],[.25,.1635]]],j5={1:[[.985,-.054],[1.046,-.024],[1.098,.016],[1.143,.064],[1.18,.118],[1.211,.18],[1.238,.262]],"-1":[[-1,-.054],[-1.062,-.026],[-1.114,.008],[-1.16,.05],[-1.202,.098],[-1.236,.15],[-1.274,.215]]},ha=e=>e<=0?0:e>=12?13:e+.5,K5=[-1,...Array.from({length:11},(e,t)=>(t-5)*.19),1],Jh=(e,t,o,n,r)=>t+.5*r*(o-e+r*(2*e-5*t+4*o-n+r*(3*(t-o)+n-e))),ls=(e,t)=>{if(e<0){let n=ls(0,t),r=ls(1,t);return n.map((a,i)=>2*a-r[i])}if(e>12){let n=ls(12,t),r=ls(11,t);return n.map((a,i)=>2*a-r[i])}if(e===0||e===12){let n=j5[e?1:-1][t];return[n[0],.0175,n[1]]}let o=$5[So(e-6)][t];return[K5[e],o[0],o[1]]},X5=Array.from({length:7},(e,t)=>Array.from({length:15},(o,n)=>ls(n-1,t))),Oo=(e,t)=>{let o=gt(12.99999,st(0,t*13)),n=gt(11,st(0,o<1.5?0:Q0(o-.5))),r=ha(n),a=ha(n+1),i=a-r,s=(o-r)/i,h=X5[e],d=(v,c)=>{let p=v?ha(v)-ha(v-1):1.5,f=v<12?ha(v+1)-ha(v):1.5,l=(h[v+1][c]-h[v][c])/p,b=(h[v+2][c]-h[v+1][c])/f;return(l*f+b*p)/(p+f)};return[0,1,2].map(v=>{let c=h[n+1][v],p=h[n+2][v],f=d(n,v)*i,l=d(n+1,v)*i,b=s*s,w=b*s;return(2*w-3*b+1)*c+(w-2*b+s)*f+(3*b-2*w)*p+(w-b)*l})},Y5=(e,t)=>e<0?Oo(0,t).map((o,n)=>2*o-Oo(1,t)[n]):e>6?Oo(6,t).map((o,n)=>2*o-Oo(5,t)[n]):Oo(e,t),Dn=(e,t)=>{let o=gt(5,Q0(t)),n=t-o,r=[-1,0,1,2].map(a=>Y5(o+a,e));return[0,1,2].map(a=>Jh(r[0][a],r[1][a],r[2][a],r[3][a],n))},cs=(e,t)=>{let n=Dn(st(0,e-.004),t),r=Dn(gt(1,e+.004),t),a=Dn(e,st(0,t-.05)),i=Dn(e,gt(6,t+.05)),s=Ke(r[0]-n[0],r[2]-n[2],r[1]-n[1]);return Ke(i[0]-a[0],i[2]-a[2],i[1]-a[1]).cross(s).normalize().multiplyScalar(-1)},Z0=e=>{let t=0,o=1;for(let n=0;n<24;n++){let r=(t+o)/2;Oo(4,r)[0]<e?t=r:o=r}return(t+o)/2},Sr=.027,Ui=(e,t,o=Sr)=>{let n=Dn(e,t),r=cs(e,t);return Ke(n[0]-r.x*o,n[2]-r.y*o,st(.004,n[1]-r.z*o))},is=e=>{let t=0,o=1;for(let n=0;n<24;n++){let r=(t+o)/2;Oo(6,r)[0]<e?t=r:o=r}return Oo(6,(t+o)/2)},yt={x:.48,w:.05,y:.058,t:.0175},ep=[[-.84,.055,.87,.15],[-.8,-.118,.89,-.07]],tp=yt.y+yt.t+.018;function op(e=!1){let{put:t,index:o,mesh:n}=Kr(Ke(1,1,1),e,900),[r,a]=$h.c,[i,s]=$h.axis,h=(x,S)=>S?Ke(x.x*i-x.z*s,x.y,x.x*s+x.z*i):Ke(r+x.x*i-x.z*s,.02+x.y,a+x.x*s+x.z*i),d=(x,S,y,m,g)=>g?o.push(x,y,S,x,m,y):o.push(x,S,y,x,y,m),v=(x,S)=>x*20+S,c=(x,S,y=0)=>{let m=st(0,gt(1,(is(st(-1.2,gt(1.2,x)))[2]-S)/.2)),g=S<yt.y-.01?.3*st(0,1-st(0,So(So(x)-yt.x)-yt.w)/.07):0,M=.26*st(0,gt(1,(So(x)-.8)/.25));return st(.25,1-.38*m-g-M*(.4+.6*m))},p=e?26:46,f=.0062;for(let x of[1,-1])for(let S=0;S<6;S++)for(let y of[0,1]){let m=e?[0,.5,1]:[0,.33,.67,1],g=[],M=y?[...m.map(_=>[_,-Sr-f*.8*(1-_),0]),[1,-Sr-f*.8,1]]:[[0,-.001,1],[0,f-.0014,1],...m.map(_=>[_+(_?0:.02),f*(1-_),0])];for(let[_,k,z]of M){let u=[];for(let L=0;L<=p;L++){let T=L/p,R=T,A=gt(6,S+_),D=Dn(R,A),B=cs(R,A),O=gt(1,gt(R,1-R)*14),P=y?k:k*O,W=Ke(D[0]+B.x*P,D[2]+B.y*P,st(y?.003:0,D[1]+B.z*P)),C=Ke(0,1,0).addScaledVector(B,-B.y).normalize(),U=y?z?C.clone():B.clone().multiplyScalar(-1):z?C.clone().multiplyScalar(-1).addScaledVector(B,.35):B.clone();U.normalize(),W.z*=x,U.z*=x;let $=D[0],V=(_-.5)*2,H=ss(...Oo(S+1,R).map((N,I)=>N-Oo(S,R)[I]))/2;u.push(t(h(W),h(U,1),[$,V*H,z?1:0,v(y?q5:I5,S+(x<0?6:0))],[H,1,1.2,y?c($,D[2])*(z?.62:1):z?.5:1]))}g.push(u)}for(let _=0;_+1<g.length;_++){if(!y&&_===1)continue;let k=y&&_===g.length-2?x>0:x>0!=!!y;for(let z=0;z<p;z++)d(g[_][z],g[_+1][z],g[_+1][z+1],g[_][z+1],k)}}function l(x,S,y,m,g,{r:M=.004,caps:_=[1,1],shade:k=()=>1,h:z=null}={}){let u=e?1:2,L=4*(u+1),T=[],R=[];for(let W=0;W<=S;W++)R.push(y(W/S));let A=0,D=R.map(([W,C],U)=>{let $=R[st(0,U-1)][0],V=R[gt(S,U+1)][0],H=V.clone().sub($).normalize(),N=C.clone().addScaledVector(H,-C.dot(H)).normalize();return[W,H,N,H.clone().cross(N)]}),B=R.reduce((W,C,U)=>W+(U?C[0].distanceTo(R[U-1][0]):0),0),O=(W,C)=>{let[U,$,V,H]=D[W],[N,I]=z?z(W/S):[m,g],Z=[],re=gt(M,N*.8,I*.8),ee=C?re*.45:0;for(let ne=0;ne<4;ne++)for(let Y=0;Y<=u;Y++){let J=(ne+Y/u)*as/2,le=[1,-1,-1,1][ne],Q=[1,1,-1,-1][ne],oe=Gi(J),te=_r(J),X=le*(N-re-ee)+oe*re,ie=Q*(I-re-ee)+te*re,he=U.clone().addScaledVector(V,X).addScaledVector(H,ie),pe=V.clone().multiplyScalar(oe).addScaledVector(H,te).addScaledVector($,C*.8).normalize();Z.push(t(h(he),h(pe,1),[A-B/2,X,ie,x],[N,I,B/2,k(he,pe)]))}return Z},P=gt(.0035,B/S*.3);for(let W=0;W<=S;W++)if(W&&(A+=R[W][0].distanceTo(R[W-1][0])),W===0&&_[0])T.push(O(0,-1)),D[0][0]=D[0][0].clone().addScaledVector(D[0][1],P),T.push(O(0,0));else if(W===S&&_[1]){let C=D[S][0].clone();D[S][0]=C.clone().addScaledVector(D[S][1],-P),T.push(O(S,0)),D[S][0]=C,T.push(O(S,1))}else T.push(O(W,0));for(let W=0;W+1<T.length;W++)for(let C=0;C<L;C++)d(T[W][C],T[W][(C+1)%L],T[W+1][(C+1)%L],T[W+1][C]);for(let W of[0,1])if(_[W]){let C=T[W?T.length-1:0],[U,$]=D[W?S:0],V=$.clone().multiplyScalar(W?1:-1),H=t(h(U),h(V,1),[(W?1:-1)*B/2,0,0,x],[m,g,B/2,k(U,V)]);for(let N=0;N<L;N++)W?o.push(H,C[N],C[(N+1)%L]):o.push(H,C[(N+1)%L],C[N])}}let b=Ke(0,0,1),w=Ke(0,1,0);{let x=[[-1.293,.292],[-1.288,.24],[-1.27,.18],[-1.236,.092],[-1.18,.008],[-1.1,-.048],[-1,-.084],[-.86,-.112],[-.66,-.138],[-.44,-.158],[-.22,-.172],[0,-.178],[.22,-.172],[.44,-.158],[.66,-.138],[.84,-.114],[.96,-.092],[1.052,-.052],[1.128,.012],[1.194,.102],[1.24,.19],[1.272,.27],[1.29,.335],[1.3,.392]],S=x.length-1,y=M=>{let _=gt(S-1e-6,M*S),k=Q0(_),z=_-k,u=T=>x[st(0,gt(S,T))];return[0,1].map(T=>Jh(u(k-1)[T],u(k)[T],u(k+1)[T],u(k+2)[T],z))},m=M=>.026+.012*st(0,gt(1,(So(M)-.8)/.3)),g=M=>{let _=y(st(0,M-.01)),k=y(gt(1,M+.01)),z=ss(k[0]-_[0],k[1]-_[1]);return[-(k[1]-_[1])/z,(k[0]-_[0])/z]};l(v(Xh,0),e?40:70,M=>{let _=y(M),k=g(M),z=m(_[0]);return[Ke(_[0]+k[0]*z,_[1]+k[1]*z,0),b]},.0175,.03,{r:.006,h:M=>[.0175+.002*st(0,So(M-.5)*2-.93)/.07,m(y(M)[0])]});for(let M of[1,-1])l(v(Xh,M>0?1:2),9,_=>{let k=M>0?1:0,z=_*5.9+.05,u=Dn(k,z);return[Ke(u[0]-M*(.04-.006*_),u[2]+.012*(1-_),0),b]},.023,.016,{r:.004,shade:_=>c(_.x,_.y)})}[-.855,-.665,-.475,-.285,-.095,.095,.285,.475,.665,.855].forEach((x,S)=>{let y=Z0(x);l(v(jh,S),e?18:30,m=>{let g=m*2-1,M=So(g)*5.88,_=Ui(y,M,Sr+.0085);if(M<.9){let k=Ui(y,.9,Sr+.0085);_.y=st(_.y,k.y)}return _.z*=F5(g)||1,So(g)<.02&&(_.z=0),[_,Ke(1,0,0)]},.0115,.0062,{r:.003,caps:[0,0],shade:m=>c(m.x,m.y)})}),[[0,.83],[.106,.7],[-.106,.69],[.212,.47],[-.212,.48]].forEach(([x,S],y)=>{let m=g=>-.0585+.078*g*g+.002*_r(y*2.1);l(v(G5,y),e?6:12,g=>{let M=(g*2-1)*S;return[Ke(M+.008*_r(y*3),m(M),x*(1-.1*(M/S)**2)),b]},.048,.0065,{r:.0035,shade:(g,M)=>c(g.x,g.y+.03)*(M.y<-.3?.5:1)*(1-.22*st(0,(So(g.z)-.2)/.06))})});for(let x of[1,-1])l(v(jh,x>0?10:11),e?10:18,S=>{let y=(S*2-1)*.74,m=Z0(y),g=3,M=6;for(let k=0;k<18;k++){let z=(g+M)/2;Dn(m,z)[2]<.029?g=z:M=z}let _=Ui(m,g,Sr+.021);return _.y=.029,_.z*=x,[_,w]},.0125,.0065,{r:.003,shade:S=>c(S.x,S.y)});for(let x of[1,-1]){let S=Z0(x*yt.x),y=4,m=6;for(let M=0;M<18;M++){let _=(y+m)/2;Dn(S,_)[2]<yt.y?y=_:m=_}let g=Ui(S,y,Sr+.004).z;l(v(Yh,x>0?1:0),12,M=>[Ke(x*yt.x,yt.y+.003*Gi((M-.5)*as),(M*2-1)*g),Ke(1,0,0)],yt.w,yt.t,{r:.006,shade:(M,_)=>(_.y<-.3?.42:1)*(1-.34*st(0,(So(M.z)-.28)/.13))});for(let M of[1,-1]){let _=is(x*yt.x);l(v(Yh,2+(x>0?2:0)+(M>0?1:0)),6,k=>{let z=k*as/2,u=_[2]-yt.y-.012;return[Ke(x*yt.x,yt.y+yt.t+.004+u*(1-Gi(z))*.92,M*(g-.004-.07*(1-_r(z))+.01*k)),Ke(1,0,0)]},.0095,.009,{r:.003,h:k=>[.0095,.007+.009*_r(k*as)],shade:()=>.86})}}for(let x of[1,-1]){let S=(y,m,g)=>{let M=y,_=Oo(6,M),k=cs(M,5.9),z=ss(k.x,k.z)||1,u=Ke(k.x/z,0,k.z/z);return Ke(_[0]+u.x*m,_[2]+g,st(.012,_[1]+u.z*m)*x)};l(v(Kh,x>0?0:1),e?30:54,y=>{let m=cs(y,5.9),g=ss(m.x,m.z)||1;return[S(y,-.0145,.0275),Ke(m.x/g,.12,x*m.z/g)]},.0295,.0265,{r:.007,shade:(y,m)=>{let g=m.z*x<-.3;return m.y<-.4?.5:g?.74:1}}),l(v(U5,x>0?0:1),e?30:54,y=>{let m=cs(y,5.8),g=ss(m.x,m.z)||1;return[S(y,.0065,-.0165),Ke(0,1,0).addScaledVector(Ke(m.x/g,0,x*m.z/g),-.12)]},.0125,.0085,{r:.006,shade:(y,m)=>m.y<-.4?.72:1})}for(let[x,S,y]of[[1,.945,1.225],[-1,.93,1.262]]){let m=e?5:9,g=e?4:8,M=z=>st(.003,is(x*z)[1]-.03),_=(z,u)=>is(x*z)[2]+.03+.008*(1-u*u),k=[];for(let z=0;z<=m;z++){let u=S+(y-S)*z/m,L=[];for(let T=0;T<=g;T++){let R=T/g*2-1,A=z===0?.035*(1-R*R):.035*(1-R*R)*(1-z/m)**2;L.push(t(h(Ke(x*(u+A),_(u,R),R*M(u))),h(Ke(0,1,.06*R).normalize(),1),[x*(u+A),R*M(u),0,v(Zh,x>0?0:1)],[M(u),1,1.3,1-.3*st(0,So(R)-.72)/.28]))}k.push(L)}for(let z=0;z<m;z++)for(let u=0;u<g;u++)d(k[z][u],k[z][u+1],k[z+1][u+1],k[z+1][u],x<0);l(v(Zh,x>0?2:3),e?6:12,z=>{let u=z*2-1;return[Ke(x*(S+.035*(1-u*u)),_(S,u)-.01,u*(M(S)+.006)),w]},.0125,.007,{r:.004,shade:(z,u)=>u.y<-.3?.5:.95})}for(let x of[1,-1]){let y=is(.15),m=y[2]+.054,g=x*(y[1]-.016);l(v(Kh,x>0?2:3),4,_=>[Ke(.15+(_-.5)*.17,m+.0045,g),b],.023,.0085,{r:.005});let M=_=>{let k=(_-.5)*1.36*as;return Ke(.15+.024*_r(k)*(1+.1*So(_-.5)*2),m+.052-.03*Gi(k),g)};l(v(Qh,0),e?9:16,_=>[M(_),b],.0052,.0046,{r:.0044}),l(v(Qh,1),2,_=>[Ke(.15,m+.008+.016*_,g),b],.0064,.0064,{r:.006})}return ep.forEach(([x,S,y,m],g)=>l(v(V5,g),e?9:22,M=>[Ke(x+(y-x)*M,tp+.002*_r(M*3.1),S+(m-S)*M),b],.015,.015,{r:.0145,shade:(M,_)=>_.y<-.5?.55:1,h:M=>{let _=st(0,gt(1,(M-.7)/.13)),k=_*_*(3-2*_),z=st(0,(M-.965)/.035);return[(.0125+.0025*gt(1,M/.08))*(1-k)+.05*k*(1-.22*z*z),.015*(1-k)+.0052*k]}})),n()}var Rn=e=>{let t=String(+e.toFixed(5));return e<0?"("+(/\./.test(t)?t:t+".")+")":/\./.test(t)?t:t+"."},Z5=[.17,-.92],np=Vh+`
uniform float uBoatLow, uBoatNone;
float halfBreadth(float x){ float q=max(0.,1.-x*x/1.5876); return .4985*pow(q,.8); }

float shadeInBoat(vec3 at,float kind){
  vec2 lean=vec2(${Z5.map(Rn)}), wave=.0050*(vec2(bnNoise(at.xz*17.),bnNoise(at.zx*15.+7.))-.5)+.0024*(vec2(bnNoise(at.xz*61.+3.),bnNoise(at.zx*57.+11.))-.5), p=at.xz+wave; float in_=-1.;
  float top=.150+.070*at.x*at.x, up=top-at.y; if(up>.012&&kind!=1.&&kind!=5.&&kind!=9.){ vec2 q=p-lean*up; in_=max(in_,q.y-(halfBreadth(q.x)-.046)); }
  up=${Rn(yt.y+yt.t)}-at.y; if(up>.030&&kind!=1.){ vec2 q=p-lean*up; in_=max(in_,min(${Rn(yt.w)}-abs(abs(q.x)-${Rn(yt.x)}),halfBreadth(q.x)-abs(q.y))); }
  up=.150+.110*at.x*at.x-at.y; if(up>.030&&kind!=1.&&kind!=5.&&kind!=9.){ vec2 q=p-lean*up; float w=q.y/max(.05,halfBreadth(q.x)); in_=max(in_,abs(q.x)-.935-.035*(1.-w*w)); }
  up=${Rn(tp)}-at.y; if(up>.006&&kind!=11.&&kind!=1.){ vec2 q=p-lean*up;
    ${ep.map(([e,t,o,n])=>`{ float f=(q.x-(${Rn(e)}))/${Rn(o-e)}; if(f>.0&&f<1.) in_=max(in_,mix(.0135,.049,smoothstep(.70,.83,f))-abs(q.y-(${Rn(t)})-(${Rn(n-t)})*f)); }`).join(`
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
`;var Ze={c:{value:new j(0,.02,0)},axis:{value:new Me(1,0)},level:{value:.02},heave:{value:0},roll:{value:0},pitch:{value:0},ready:!1};function rp(e,t={value:.02}){Ze.level=t,e.then(o=>{Ze.c.value.set(o.center[0],.02,o.center[1]);let n=0,r=[1,0];for(let a of o.polygon)for(let i of o.polygon){let s=i[0]-a[0],h=i[1]-a[1],d=s*s+h*h;d>n&&(n=d,r=[s,h])}Ze.axis.value.set(r[0],r[1]).normalize(),Ze.ready=!0}).catch(()=>{})}var pa=e=>2*Math.PI/e;function ap(e,t=Ze.level.value){Ze.heave.value=t-.02+.02*Math.sin(e*pa(4.3))+.008*Math.sin(e*pa(3.1)+1.3),Ze.roll.value=.021*Math.sin(e*pa(4.7)+.7)+.009*Math.sin(e*pa(3.3)),Ze.pitch.value=.012*Math.sin(e*pa(3.9)+2)+.005*Math.sin(e*pa(5)+.4)}function sp(e,t,o){t.updateWorldMatrix(!0,!1);let n=o&&Ih(t),r={value:t.matrixWorld.clone().invert()},a=e.onBeforeCompile;e.onBeforeCompile=i=>{a&&a.call(e,i),Object.assign(i.uniforms,{uBoatC:Ze.c,uBoatAxis:Ze.axis,uBoatHeave:Ze.heave,uBoatRoll:Ze.roll,uBoatPitch:Ze.pitch,uBoatInv:r}),n&&Object.assign(i.uniforms,{uEye:{value:n.eye},uSag:{value:n.sag},uTie:{value:n.tie}}),o||Object.assign(i.uniforms,{uBoatSea:Ze.level,uWoodTile:mt,uBoatLow:Un,uBoatNone:Rt});let s=n?"varying vec3 vLay;":o?"":"varying vec4 vHull, vOak, vOakHalf; varying vec3 vPlank;";i.vertexShader=s+(n?"attribute vec3 cord; uniform vec3 uEye,uSag,uTie;":o?"":"attribute vec4 oak, oakHalf; uniform float uBoatSea;")+`uniform vec3 uBoatC; uniform vec2 uBoatAxis; uniform float uBoatHeave, uBoatRoll, uBoatPitch; uniform mat4 uBoatInv;
`+i.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
      {
        vec3 wpB = (modelMatrix * vec4(transformed, 1.0)).xyz;
        vec3 rB = wpB - uBoatC;
        vec2 across=vec2(-uBoatAxis.y,uBoatAxis.x);
        vec3 spin=vec3(uBoatRoll*uBoatAxis+uBoatPitch*across,0.).xzy;
        ${n?qh:o?`
          rB+=(cross(spin,rB)+vec3(0.,uBoatHeave,0.))*(1.-smoothstep(.9,2.4,length(rB.xz)));`:`
          vHull.xy=vec2(dot(rB.xz,uBoatAxis),dot(rB.xz,across));
          vHull.w=rB.y; vOak=oak; vOakHalf=oakHalf;
          { vec3 nB=mat3(modelMatrix)*normal; vPlank=vec3(dot(nB.xz,uBoatAxis),nB.y,dot(nB.xz,across)); }
          rB+=cross(spin,rB)+vec3(0.,uBoatHeave,0.);
          vHull.z=rB.y+uBoatC.y-uBoatSea;
          transformedNormal+=cross(mat3(viewMatrix)*spin,transformedNormal);`}
        transformed = (uBoatInv * vec4(rB + uBoatC, 1.0)).xyz;
      }`),i.fragmentShader=s+(o?"":Xr+np)+i.fragmentShader.replace("#include <opaque_fragment>",(n?Gh:o?"":"outgoingLight=boatPaint(vOak,vOakHalf,vHull,normalize(vPlank));")+`
#include <opaque_fragment>`)},e.customProgramCacheKey=()=>"boat-worn-"+(n?"mooring":o?"rope":"hull-brushed")}var{sin:Bn,cos:Vi,PI:Q5,abs:fs,min:J5,max:eg}=Math,Qt=(e,t,o)=>new j(e,t,o),J0=Q5*2,lo={s:[-2.735,2.7],t:.446,top:.342,thick:.058},rn={t:.335,w:.083,y:[.118,.283]},qt={t:.372,w:.078,y:[.34,.418]},an={r:.086,top:.876,foot:-1.25},sn={r:.097,top:.868,tie:.735},ec={s:.092,t:.052,foot:-1.15},vo={s:.128,w:.04,y:[.04,.116],t:.7},pt={s:-2.894,w:.146,t:.392,board:.072,thick:.016,bear:.265,over:.022,sand:[.038,-.0099,.0484]},tg=(e,t)=>pt.sand[0]+pt.sand[1]*(e-pt.s)+pt.sand[2]*t,lp=200,$i=150,tc=100,og=()=>{let e=[],[t,o]=lo.s,n=29,r=t,a=Array.from({length:n},(h,d)=>.15+.062*xn(d+3)),i=Array.from({length:n-1},(h,d)=>.007+.01*xn(d+71)),s=(o-t-i.reduce((h,d)=>h+d,0))/a.reduce((h,d)=>h+d,0);return a.forEach((h,d)=>{e.push({s:r+h*s/2,w:h*s/2,k:d}),r+=h*s+(i[d]||0)}),e};function cp(e=!1){let{piece:t,bolt:o,put:n,index:r,mesh:a}=Kr(Qt(1,1,1),e,lp),[i,s]=nt.centre,[h,d]=nt.axis,v=Qt(h,0,d),c=Qt(-d,0,h),p=Qt(0,1,0),f=(m,g,M)=>Qt(i+h*m-d*g,M,s+d*m+h*g),l=1;for(let m of[-1,1])t(l++,f(lo.s[0]+.035,m*rn.t,(rn.y[0]+rn.y[1])/2),f(lo.s[1]-.04,m*rn.t,(rn.y[0]+rn.y[1])/2),p,(rn.y[1]-rn.y[0])/2,rn.w,{rows:14,r:.012,dark:(g,M)=>g>.02?.62:M*m>0?.8:.92});l=10;for(let{s:m,w:g,k:M}of og()){let _=u=>xn(M*7+u)-.5,k=lo.top-lo.thick/2+.004*_(1),z=lo.t;t(l++,f(m+.006*_(2),-z+.02*_(3),k+.003*_(4)),f(m-.006*_(2),z+.02*_(5),k-.003*_(4)),v,g,lo.thick/2,{rows:6,r:.009,dark:(u,L,T,R)=>fs(T)>z-.014?.5:(fs(R)>.5?.5:1)*(L>0?.55:1)})}l=50;for(let m of[-1,1]){let g=m<0?.42:-.36,M=(qt.y[0]+qt.y[1])/2;for(let[_,k]of[[lo.s[0]-.012,g-.004],[g+.004,lo.s[1]+.012]]){let z=xn(l*3)-.5;t(l++,f(_,m*qt.t+.006*z,M),f(k,m*qt.t-.006*z,M+.003*z),c,qt.w,(qt.y[1]-qt.y[0])/2,{rows:16,r:.013,dark:(L,T)=>T>.01?.66:1});let u=Math.round((k-_)/.85);for(let L=0;L<u;L++)o(f(_+(k-_)*(L+.5)/u+.05*(xn(l*5+L)-.5),m*qt.t,qt.y[1]-6e-4),p,l*9+L-450)}}l=60;for(let m of[-1,1])for(let g of[-1,1])t(l++,f(m*nt.end[0],g*nt.end[1],ec.foot),f(m*nt.end[0],g*nt.end[1],rn.y[0]+.004),v,ec.s,ec.t,{rows:6,r:.012,dark:(M,_,k)=>k>.52?.62:1});for(let m of[-1,1])t(l++,f(m*vo.s,-vo.t-.012*m,(vo.y[0]+vo.y[1])/2),f(m*vo.s,vo.t-.01*m,(vo.y[0]+vo.y[1])/2),v,vo.w,(vo.y[1]-vo.y[0])/2,{rows:9,r:.01,rake:.55,dark:(g,M,_)=>fs(_)<.44?.52:1});let b=60;for(let m of[-1,1])for(let g of[-1,1])o(f(m*(vo.s+vo.w-4e-4),g*nt.middle,.078),v.clone().multiplyScalar(m),b++);l=66,t(l++,f(lo.s[0]+.023,-.417,.112),f(lo.s[0]+.023,.417,.112),p,.171,.02,{rows:4,r:.006,dark:m=>m>.15?.5:m<-.02?.7:.88});let w=(m,g)=>tg(m,g)+pt.over;for(let m of[-1,1]){let g=pt.s+m*(pt.w-pt.board)-.002*m,M=xn(m+41)-.5,_=k=>w(g,k)+pt.thick;t(l++,f(g,-pt.t+.006*M,_(-pt.t)+.002*M),f(g-.004*m,pt.t-.01*M,_(pt.t)-.002*M),v,pt.board-.006,pt.thick,{rows:4,r:.007,wear:1.1,dark:(k,z,u)=>fs(u)>pt.t-.012?.62:z<-.006?.58:1})}for(let m of[-1,1]){let g=m*pt.bear,M=-.07,_=w(pt.s,g),k=(_-M)/2;t(l++,f(pt.s-pt.w+.02,g,(M+_)/2),f(pt.s+pt.w-.02,g+.004*m,(M+_)/2),c,.052,k,{rows:4,r:.008,dark:(z,u)=>u>k-.006?.5:.42+.18*(u+k)/(2*k)})}l=tc;let E=[[.01,-.006],[-.008,.01]];[-1,1].forEach((m,g)=>t(l++,f(0,m*nt.middle,an.foot),f(E[g][0],m*nt.middle+E[g][1],an.top-.02*g),v,an.r,an.r,{round:!0,taper:.045,rows:14,r:.014,dark:(M,_,k)=>{let z=(an.foot+an.top)/2+k;return z<.42&&z>.1&&_*m<0?.74:1}}));let[x,S]=nt.mooring;t(l++,f(x,S,an.foot),f(x-.004,S+.006,sn.top),v,sn.r,sn.r,{round:!0,taper:.03,rows:14,r:.016,dark:(m,g,M)=>{let _=(an.foot+sn.top)/2+M;return fs(_-sn.tie+.03)<.075?.66:1}});let y=Wi.value?.[e?"hitch_light":"hitch"];if(y){let{pos:m,made:g,index:M,seams:_}=y,k=m.length/3,z=new Float32Array(k*3),u=Qt(0,0,0),L=Qt(0,0,0),T=Qt(0,0,0),R=Qt(0,0,0);for(let D=0;D<M.length;D+=3){let[B,O,P]=[M[D],M[D+1],M[D+2]];u.fromArray(m,B*3),L.fromArray(m,O*3).sub(u),T.fromArray(m,P*3).sub(u),R.crossVectors(L,T);for(let W of[B,O,P])for(let C=0;C<3;C++)z[W*3+C]+=R.getComponent(C)}for(let D=0;D<_.length;D+=2)for(let B=0;B<3;B++){let O=z[_[D]*3+B]+z[_[D+1]*3+B];z[_[D]*3+B]=z[_[D+1]*3+B]=O}let A=[];for(let D=0;D<k;D++){let[B,O,P]=[m[D*3],m[D*3+1],m[D*3+2]],[W,C,U]=[z[D*3],z[D*3+1],z[D*3+2]];A.push(n(f(x+B,S+P,O),Qt(h*W-d*U,C,d*W+h*U),[g[D*3],g[D*3+1],0,$i],[.0135,.0135,1,g[D*3+2]]))}for(let D=0;D<M.length;D++)r.push(A[M[D]]);return a()}{let g=e?40:76,M=e?5:8,_=sn.r*.985+.0135*.82,k=2.62,z=Math.atan2(.48-S,2.645-x),u=[],L=0,T=null,R=null;for(let B=0;B<=g;B++){let O=B/g,P=z-O*k*J0,W=Qt(x+Vi(P)*(_+.004*Bn(O*40)),S+Bn(P)*(_+.004*Bn(O*40)),sn.tie-.003-O*k*.0135*1.92+.004*Bn(P*2+1));u.push(W)}{let B=u[g],O=z-k*J0,P=Qt(Vi(O),Bn(O),0),W=Qt(Bn(O),-Vi(O),0);for(let C=1;C<=10;C++){let U=C/10;u.push(B.clone().addScaledVector(P,.016*Bn(U*2.4)).addScaledVector(W,.04*Bn(U*1.6)).add(Qt(0,0,-.19*U*(.45+.55*U))))}}let A=[];u.forEach((B,O)=>{let P=f(B.x,B.y,B.z),W=u[J5(O+1,u.length-1)],C=u[eg(O-1,0)],U=f(W.x,W.y,W.z).sub(f(C.x,C.y,C.z)).normalize(),$=Qt(0,0,0);R=(R||p.clone()).addScaledVector(U,-(R||p).dot(U)).normalize(),$.crossVectors(U,R),T&&(L+=P.distanceTo(T)),T=P;let V=O===u.length-1,H=O>u.length-3?1.22:1;for(let N=0;N<M;N++){let I=N/M*J0,Z=R.clone().multiplyScalar(Vi(I)).addScaledVector($,Bn(I));A.push(n(P.clone().addScaledVector(Z,.0135*(V?.55:H)),Z,[L,I,0,$i],[.0135,.0135,1,O<g?.86:1]))}});for(let B=0;B+1<u.length;B++)for(let O=0;O<M;O++){let P=A[B*M+O],W=A[B*M+(O+1)%M],C=A[(B+1)*M+O],U=A[(B+1)*M+(O+1)%M];r.push(P,W,C,W,U,C)}let D=(u.length-1)*M;for(let B=1;B+1<M;B++)r.push(A[D],A[D+B+1],A[D+B])}return a()}var ip=[.04,-.92],ng=`
uniform sampler2D uWoodTile; uniform float uPierLow, uPierNone, uPierHour;

float shadeOnBoards(vec2 q,float y){
  const vec2 lean=vec2(${ip[0]},${ip[1].toFixed(3)}); q+=.007*(vec2(bnNoise(q*13.),bnNoise(q.yx*11.+5.))-.5)+.003*(vec2(bnNoise(q*47.),bnNoise(q.yx*43.+5.))-.5);
  float up=${qt.y[1].toFixed(3)}-y,in_=-1.; if(up>.010) in_=min(q.y-(${(qt.t-qt.w).toFixed(4)}+lean.y*up),${(qt.t-qt.w).toFixed(4)}-q.y);

  vec2 a=q-vec2(0.,${nt.middle}); float t=clamp(dot(a,lean)/dot(lean,lean),0.,max(0.,${(an.top-.02).toFixed(3)}-y)); if(q.y<${nt.middle}) in_=max(in_,${an.r}-length(a-lean*t));
  a=q-vec2(${nt.mooring}); t=clamp(dot(a,lean)/dot(lean,lean),0.,max(0.,${sn.top.toFixed(3)}-y)); if(q.y<${nt.mooring[1]}) in_=max(in_,${sn.r}+.012*step(abs(t-${(sn.tie-lo.top-.03).toFixed(3)}),.05)-length(a-lean*t));
  return in_;
}
vec3 pierWood(vec4 o,vec4 h,vec3 n,vec3 at,float sea){
  float id=floor(o.w+.5),px=max(length(dFdx(o.xyz)),length(dFdy(o.xyz))),near=1.-smoothstep(.0012,.0060,px),fine=1.-smoothstep(.0025,.0090,px),soft=max(.0008,.6*px),shade=mix(.42,1.,smoothstep(.2,1.,h.w));
  if(id>${lp-.5}){
    float a=o.z,rust=smoothstep(.52,.58,bnNoise(vec2(cos(a),sin(a))*o.y*150.+id*7.)),rim=smoothstep(.0190,.0200,o.y)*(1.-smoothstep(.0205,.0225,o.y));
    vec3 c=mix(vec3(.088,.070,.054),vec3(.104,.062,.036),rust)*(1.30-.40*smoothstep(.0,.020,o.y)); c=mix(c,vec3(.300,.215,.150),.6*near*smoothstep(.80,.86,dot(normalize(n),normalize(vec3(.62,.64,.45))))*step(o.y,.0180)); return c*(1.-.66*rim);
  }
  if(id>${$i-.5}&&id<${$i+.5}){
    float lay=(o.x*150.+o.y*3.)/6.2832+.34*bnNoise(vec2(o.x*21.,o.y*2.)),k=fwidth(lay),st=abs(fract(lay)-.5)*2.,far=smoothstep(.22,.60,k),w=max(.03,1.2*k),yarn=bnNoise(vec2(lay*9.+o.y*4.,o.y*7.-o.x*60.));
    float cleft=1.-smoothstep(.10,.10+w,st), back=smoothstep(.52-w,.52+w,st+.13*(yarn-.5)); vec3 c=vec3(.215,.132,.064)*(.84+.32*yarn); c=mix(c,vec3(.370,.250,.135)*(.88+.26*yarn),back*.8); c=mix(c,vec3(.052,.031,.022),cleft*.9);
    return mix(c,vec3(.225,.143,.074),far)*shade;
  }
  bool round_=id>${tc-.5}&&id<${tc+9.5}, plank=id>9.5&&id<49.5, kerb=id>49.5&&id<59.5;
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
  if(at.y<${(lo.top+.012).toFixed(3)}&&at.y>${(lo.top-.02).toFixed(3)}||kerb){ float in_=shadeOnBoards(q,at.y); lit*=1.-smoothstep(-soft,soft,in_); }
  c*=mix(vec3(1.),mix(round_?vec3(.500,.470,.550):vec3(.455,.430,.560),vec3(1.17,1.11,.99),lit),day);

  float last=smoothstep(.19,.24,uPierHour)*(1.-smoothstep(.31,.38,uPierHour)); if(last>0.&&(kerb||round_)){ float west=dot(normalize(n),normalize(vec3(-.90,.12,-.42))),e_=round_?smoothstep(.70-fw,.70+fw,west+.22*(slow-.5)):smoothstep(.42-fw,.42+fw,west)*.75+step(.5,n.y)*(1.-smoothstep(.010+.012*slow-soft,.010+.012*slow+soft,arris));
    c=mix(c,c*vec3(2.60,1.50,1.05)+vec3(.120,.040,.016),.80*last*min(1.,e_)*(1.-.75*end)*smoothstep(.30,.38,bnNoise(vec2(o.x*2.3+id,3.)))); }
  if(plank) c*=1.-.55*step(.5,n.y)*(1.-smoothstep(.006-soft,.006+soft,${(qt.t-qt.w).toFixed(4)}-abs(q.y)+.006*(slow-.5)));



  float dry=id>65.5&&id<70.5?1.:0.;
  float low=(round_?smoothstep(.46,.20,at.y):smoothstep(.30,.10,at.y))+.35*(1.-h.w)+.25*smoothstep(.2,.9,-n.z),moss=smoothstep(.70,.72+soft*3.,bnNoise(vec2(o.x*5.,s*37.)+id)*.50+rag*.22+.42*low)*step(n.y,.35)*(1.-end);
  c=mix(c,vec3(.150,.168,.056)*(.75+.5*rag),moss*.50*fine*(1.-.6*dry));

  float soak=at.y-sea+.040*(coarse-.5)+.012*(rag-.5),tall=round_?.190:.092,k=soft+.0015,wet=1.-smoothstep(tall-k,tall+k,soak);
  c=mix(c,silver*1.24,.55*(1.-smoothstep(tall+.013-k,tall+.013+k,soak))*(1.-wet)*smoothstep(.36,.42,slow)*(1.-dry));
  wet*=1.-dry; c=mix(c,c*vec3(.50,.52,.53),wet); float weed=1.-smoothstep(tall*.46-k,tall*.46+k,soak+.050*(bnNoise(vec2(s*24.,id))-.5)); c=mix(c,mix(vec3(.022,.034,.022),vec3(.066,.090,.036),smoothstep(.56,.62,rag)),weed*.78*(1.-dry));
  c=mix(c,vec3(.200,.225,.215),near*(1.-smoothstep(.0012,.0030,abs(at.y-sea-.010-.004*(coarse-.5))))*smoothstep(.40,.46,slow)*.7*(1.-dry));
  return c*shade;
}
`;function fp(e,t){let o=e.onBeforeCompile;e.onBeforeCompile=n=>{o.call(e,n),Object.assign(n.uniforms,{uPierSea:t,uWoodTile:mt,uPierLow:Un,uPierNone:Rt,uPierHour:Ur}),n.vertexShader=`attribute vec4 oak, oakHalf; varying vec4 vOak, vOakHalf;
`+n.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vOak=oak; vOakHalf=oakHalf;`),n.fragmentShader=`uniform float uPierSea; varying vec4 vOak, vOakHalf;
`+q1+Xr+ng+n.fragmentShader.replace("#include <opaque_fragment>",`outgoingLight=pierWood(vOak,vOakHalf,vSceneNormal,vSceneWorld,uPierSea);
#include <opaque_fragment>`)},e.customProgramCacheKey=()=>"pier-cut-planes"}function up(e,t){let{geometry:o}=e,{position:n,normal:r}=o.attributes;e.updateWorldMatrix(!0,!1);let a=e.matrixWorld.elements;if(Math.abs(a[1])+Math.abs(a[9])+Math.abs(a[4])+Math.abs(a[6])>.001||a[5]<=0)return;let i=1.538,s=.31,h=i+s,d=0;for(let v=0;v<n.count;v++){let c=n.getY(v)*a[5]+a[13];if(c>h||c<i-.002)continue;let p=n.getX(v)*a[0]+n.getZ(v)*a[8]+a[12],f=n.getX(v)*a[2]+n.getZ(v)*a[10]+a[14],l=i-t(p,f)+.045;if(!(l<=0||l>.61)){if(n.setY(v,n.getY(v)-l*(h-c)/(s*a[5])),r){let b=r.getX(v),w=r.getY(v)/(1+l/s),E=r.getZ(v),x=1/Math.max(1e-4,Math.sqrt(b*b+w*w+E*E));r.setXYZ(v,b*x,w*x,E*x)}d++}}return d&&(n.needsUpdate=!0,r&&(r.needsUpdate=!0),o.boundingBox=null,o.computeBoundingSphere()),d}function dp(e,t,o,n,r,a){let i=e.position,s=e._root3q,h=n.elements,d=i.array,v=s.array;if(!(d instanceof Int16Array&&i.normalized&&v instanceof Int16Array))return()=>null;let c=i.isInterleavedBufferAttribute?i.data.stride:i.itemSize,p=i.offset||0,f=o.x/32767,l=o.y/32767,b=o.z/32767,w=h[0]/32767,E=h[5]/32767,x=h[10]/32767,S=r<=2.04?[2.04]:[1,4,8];function y(m,g,M,_,k,z,u){for(let L=m;L<g;L++){let T=t[L],R=t[L+1];if(T===R)continue;let A=v[T*4+3]*(8/32767);if(!A)continue;let D=h[12]+v[T*4]*w,B=h[13]+v[T*4+1]*E,O=h[14]+v[T*4+2]*x,P=(v[4*T]+32768>>11)*32+(v[4*T+2]+32768>>11),W=M[P];if(!W){W=new Float64Array(2+S.length*4);for(let Z=0;Z<W.length;Z+=2)W[Z]=1/0,W[Z+1]=-1/0;M[P]=W,W.number=_.push(W)-1}u[L-m]=W.number,k[0]=Math.min(k[0],D),k[2]=Math.min(k[2],O),z[0]=Math.max(z[0],D),z[2]=Math.max(z[2],O);let C=0,U=0,$=0,V=0,H=0,N=0;for(let Z=T*c+p,re=R*c+p;Z<re;Z+=c){let ee=d[Z],ne=d[Z+2];C=Math.min(C,ee),U=Math.max(U,ee),$=Math.min($,ne),V=Math.max(V,ne);let Y=d[Z+1];H=Math.min(H,Y),N=Math.max(N,Y)}let I=l*Math.min(1,A);W[0]=Math.min(W[0],B+H*I),W[1]=Math.max(W[1],B+N*I);for(let Z=0;Z<S.length;Z++){let re=Math.min(A,S[Z]),ee=2+Z*4;W[ee]=Math.min(W[ee],D+C*f*re),W[ee+1]=Math.max(W[ee+1],D+U*f*re),W[ee+2]=Math.min(W[ee+2],O+$*b*re),W[ee+3]=Math.max(W[ee+3],O+V*b*re)}}}return(m,g)=>{let M=[],_=S.map(()=>[]),k=[1/0,0,1/0],z=[-1/0,0,-1/0],u=new Uint16Array(g-m);y(m,g,[],M,k,z,u);for(let L of M)for(let T=0;T<S.length;T++){let R=new et,A=2+T*4;R.min.set(L[A]-.39,L[0]-.19,L[A+2]-.39),R.max.set(L[A+1]+.39,L[1]+.02,L[A+3]+.39),_[T].push(R)}return{min:k,max:z,groups:_,knobs:a,tileOf:u}}}var mp=e=>/^WEB_island_mat$|^WEB_HM_shore_/.test(e.material.name)||/^path_|step_stone$/.test(e.name),hp={path_shale:.08,path_grass:.07,rod_fittings:.08},us=[],va=new To;function pp(e){return us.length=0,e.traverse(t=>{t.isMesh&&(hp[t.name]||t.userData.within)&&us.push(t)}),us}function oc(e,t,o){let n=e.geometry;return n.boundingSphere||n.computeBoundingSphere(),va.copy(n.boundingSphere).applyMatrix4(e.matrixWorld),e.userData.within?Math.hypot(va.center.x-t.x,va.center.z-t.z)-va.radius>e.userData.within:va.center.distanceTo(t)-va.radius>hp[e.name]*o}function vp(e,t,o,n=()=>null,r=()=>[],a=null,i=()=>null,s=()=>null){let h=new Le,d=new Vt,v=[],c=new Le,p=new Vt,f=new j,l=new Me,b=0,w=[];function E(z,u,L,T){let R=w[b-1]||={at:new Le().makeScale(0,0,0),look:null,block:null,bank:null,n:0};return u&&R.look&&R.at.equals(z)&&R.block===L&&R.bank===T&&(!L||L.solid)||(R.n++,R.at.copy(z),R.look=u,R.block=L,R.bank=T),R.n}let x=ci(new Le),S=new Map;function y(z,u){if(!z||!u)return z||u||null;let L=S.get(u);return(!L||L.bank!==z)&&S.set(u,L={bank:z,hides:T=>z.hides(T)||u.hides(T)}),L}function m(){for(;v.length;)v.pop().isolaOccluded=!1}function g(z,u=!1){if(a)for(let L of a.bodies)L.mesh.isolaRanges=!u&&z>0&&L.shown?.[z-1]||null;for(let L of t)L.mesh.isolaRanges=z>0&&L.runs?.[z-1]?.live?L.runs[z-1]:null}let M=e.onBeforeRender,_=e.onAfterShadows,k=e.onAfterRender;return e.onBeforeRender=function(z,u,L){M.apply(this,arguments),b++;let T=o.bladeView!==!1&&!o.lodRangeOff&&L.isPerspectiveCamera&&!L.isArrayCamera;T&&d.setFromProjectionMatrix(h.multiplyMatrices(L.projectionMatrix,L.matrixWorldInverse));let R=T&&o.houseHides!==!1?n(L):null,A=T&&o.bankHides!==!1?s(L):null,D=y(A,R),B=o.bankBodies!==!1&&A?.things||null,O=T&&a?i(L):null,P=E(h,T,R,A);for(let U of t){let{mesh:$,c:V,width:H}=U;if(!V.cells)continue;let N=(U.runs||=[])[b-1]||={starts:new Int32Array(V.cells.first.length),counts:new Int32Array(V.cells.first.length),count:0,live:!1};if(N.live=!o.lodRangeOff,!N.live||!$.visible||$.isolaOccluded)continue;let I=V.cells.groups[H];(N.sight!==P||N.boxes!==I||N.culled!==$.frustumCulled||!zu(N.pass,U.pass))&&(Lu(U,I,T&&$.frustumCulled?d:null,$.frustumCulled?D:null,N),N.sight=P,N.boxes=I,N.culled=$.frustumCulled,N.pass=U.pass),!N.count&&T&&$.frustumCulled&&($.isolaOccluded=!0,v.push($))}let W=null;if(a)for(let U of a.bodies){let{mesh:$}=U,V=U.shown||=[];T&&U.frame&&U.frame!==W&&(W=U.frame,p.setFromProjectionMatrix(c.copy(U.frame).invert().premultiply(h)),z?.getDrawingBufferSize&&o.roomLevels!==!1?(f.setFromMatrixPosition(L.matrixWorld).applyMatrix4(U.frame),f.grain=Au.px/(.5*L.projectionMatrix.elements[5]*z.getDrawingBufferSize(l).y)):f.grain=0),T&&$.userData.early&&$.visible&&$.onBeforeRender(z,u,L);let H=T&&o.bodyRuns!==!1&&$.visible&&!$.isolaOccluded?a.pass(U,b-1,U.frame?p:d,U.indoors?O:y(U.frame||mp($)?null:B,U.house&&R?.solid?o.houseSelf===!1?null:R.self||null:R),U.frame?f:null,O||R&&!R.solid?0:P):null;V[b-1]=H,H&&!H.count&&($.isolaOccluded=!0,v.push($))}if(T&&us.length&&z?.getDrawingBufferSize&&o.faint!==!1){f.setFromMatrixPosition(L.matrixWorld);let U=.5*Math.abs(L.projectionMatrix.elements[5])*(z.getRenderTarget()?.height||z.getDrawingBufferSize(l).y);for(let $ of us)$.visible&&!$.isolaOccluded&&oc($,f,U)&&($.isolaOccluded=!0,v.push($))}let C=y(B,R?.solid?R:null);if(C)for(let{mesh:U,drift:$}of r())(C===R||!mp(U))&&U.visible&&!U.isolaOccluded&&U.geometry.boundingBox&&C.hides(x.local(U,$))&&(U.isolaOccluded=!0,v.push(U));g(b,!0)},e.onAfterShadows=function(){m(),g(b),_&&_.apply(this,arguments)},e.onAfterRender=function(){k&&k.apply(this,arguments),b=Math.max(0,b-1),g(b)},()=>{m(),b=0,g(0)}}var rg=e=>e!==0&&(e&1)===0,xp=(e,t)=>e?t?Math.max(2,e&-2):e|1:0,gp=(e,t,o)=>(e===4||e===6)&&t.length===(e-2)*3&&o.startsWith(t.join()+",");function yp(e,t,o,n,r,a){if(e.getY(t+o-1)===e.getY(t)&&e.getX(t+o-1)===e.getX(t))return 0;let i=n+Math.min(e.getY(t),e.getY(t+1))*a.y-r;if(!(i>.05&&i<.8))return 0;for(let s=t;s<t+2;s++)e.setY(s,e.getY(s)-(i+.02)/a.y);return i}function wp(e,t,o,n,r){let a=1/0,i=-1/0;for(let h=t;h<t+o;h++){let d=e.getY(h);d<a&&(a=d),d>i&&(i=d)}let s=n+a*r;return s>.03&&s<1&&(i-a)*r>.02?s+.02:0}function bp(e,t,o,n,r){if(!(n>.05&&n<1))return 0;let a=1/0,i=-1/0;for(let s=t;s<t+o;s++){let h=e.getY(s);h<a&&(a=h),h>i&&(i=h)}if(n+a*r>.06||(i-a)*r<.02)return 0;for(let s=t;s<t+o;s++)e.setY(s,e.getY(s)+n/r);return n}function _p(e,t,o){let n=r=>Math.max(-32767,Math.min(32767,Math.round(r)));for(let r=0;r<t.length;r++){let a=3*(t[r]+o[r]-2),i=a+3,s=a-6,h=a-3,d=0,v=0;for(let p=0;p<3;p++){let f=e[a+p]+e[i+p]-e[s+p]-e[h+p],l=e[i+p]-e[a+p];d+=f*f/4,v+=l*l}let c=Math.min(.8,.9*Math.sqrt(v)/Math.max(1,Math.sqrt(d)));for(let p=0;p<3;p++){let f=(e[a+p]+e[i+p])/2,l=f+c*(f-(e[s+p]+e[h+p])/2),b=.03*(e[i+p]-e[a+p]);e[a+p]=n(l-b),e[i+p]=n(l+b)}}}var ag=.27,sg=.23,nc=.22;function Sp(e,t,o,n){let r=0,a=[0,0,0,0];for(let i=o;i<n;){if(!rg(t[i*4+3])){i++;continue}let s=i*3;i+=8;let h=0,d=0,v=!1,c=0,p=0,f=0,l=0,b=0,w=0;for(let m=0;m<4;m++){let g=s+m*6,M=e[g+3]-e[g],_=e[g+4]-e[g+1],k=e[g+5]-e[g+2],z=(e[g]+e[g+3])/2,u=(e[g+1]+e[g+4])/2,L=(e[g+2]+e[g+5])/2;a[m]=Math.sqrt(M*M+_*_+k*k),a[m]>d&&(d=a[m]),m&&(h+=Math.sqrt((z-l)**2+(u-b)**2+(L-w)**2),M*c+_*p+k*f<0&&(v=!0)),c=M,p=_,f=k,l=z,b=u,w=L}if(!h||!v&&d<=ag*h&&a[3]<=nc*1.6*d)continue;r++;let E=Math.min(1,sg*h/d),x=0,S=0,y=0;for(let m=0;m<4;m++){let g=s+m*6,M=(e[g+3]-e[g])*x+(e[g+4]-e[g+1])*S+(e[g+5]-e[g+2])*y<0?-1:1,_=M*.5*E*(m===3&&a[3]>nc*d?nc*d/a[3]:1);for(let k=0;k<3;k++){let z=(e[g+k]+e[g+k+3])/2,u=_*(e[g+k+3]-e[g+k]);e[g+k]=Math.round(z-u),e[g+k+3]=Math.round(z+u)}x=e[g+3]-e[g],S=e[g+4]-e[g+1],y=e[g+5]-e[g+2]}}return r}async function Ep(e,t,o,n){let r=new Uint32Array(e.count+1),a=new Uint16Array(e.count),i=0;for(let s=0;s<e.count;s++){s&&!(s&16383)&&await n();let h=e.getX(s);r[s+1]=r[s]+h,a[s]=Math.round(t.getX(s)*65535),(!o||a[s]<32768||a[s]===65535)&&(i+=h)}return{fileStart:r,bph:a,capacity:i}}async function Mp(e,t,o,n,r=!1){let a=e.position,i=e.color,s=e._height4;if(Object.keys(e).length!==3||!a?.normalized||!i?.normalized||!s?.normalized||a.itemSize!==3||i.itemSize!==3||s.itemSize!==4||a.data?.stride!==4||i.data?.stride!==4||a.offset||i.offset||s.isInterleavedBufferAttribute||a.count!==i.count||a.count!==s.count||!(a.array instanceof Int16Array&&i.array instanceof Uint8Array&&s.array instanceof Uint8Array))return null;let h=a.array,d=i.array,v=s.array,c=t.length-1,p=t[c],f=r||p===a.count,l=f?h:new Int16Array(3*p),b=f?d:new Uint8Array(4*p);function w(E,x){let S=3*t[E],y=4*t[E];for(let m=E;m<x;m++){let g=4*t[m+1];for(let M=4*o[m];y<g;M+=4)l[S++]=h[M],l[S++]=h[M+1],l[S++]=h[M+2],b[y++]=d[M],b[y++]=d[M+1],b[y++]=d[M+2],b[y++]=v[M]}}for(let E=0;E<c;E+=8192)E&&await n(),w(E,Math.min(E+8192,c));return{position:new we(l.subarray(0,3*p),3,!0),paint(E,x,S){let y=new Vf(b.subarray(4*x,4*S),4);E.setAttribute("color",new Da(y,3,0,!0)),E.setAttribute("_height4",new Da(y,1,3,!0))}}}var ig=2.823529411764706,lg=2,cg=130,rc=e=>(e=Math.imul(e^e>>>15,739982445),e=Math.imul(e^e>>>12,695872825),((e^e>>>15)>>>0)/4294967296);function kp(e,t,o=0,n=65536){let{nb:r,cnt:a,pat:i,root:s,phase:h,pos:d,hf:v,col:c}=e,p=new Uint32Array(r+1),f=new Map,l=new Map;for(let m=0;m<r;m++)p[m+1]=p[m]+a[m];let b=m=>i[m]*16+a[m],w=(m,g)=>(m+512)*1024+g+512,E=m=>[s[m*3]*1,s[m*3+2]*.68];for(let m=0;m<r;m++)if(h[m]<t){let[g,M]=E(m),_=w(Math.floor(g/256),Math.floor(M/256)),k=f.get(_);k||f.set(_,k=[]),k.push(m),k=l.get(b(m)),k||l.set(b(m),k=[]),k.push(m)}let x=new Float32Array(r);for(let m=0;m<r;m++)if(h[m]<t){let g=255;for(let M=p[m];M<p[m+1];M++)g=Math.min(g,v[M*4]);x[m]=g*ig}let S=(m,g,M)=>{let _=s[m*3+1]*.033,k=Math.floor(g/256),z=Math.floor(M/256),u=0,L=0;for(let T=k-1;T<=k+1;T++)for(let R=z-1;R<=z+1;R++)for(let A of f.get(w(T,R))||[]){if(x[A]>600)continue;let D=s[A*3]*1-g,B=s[A*3+2]*.68-M,O=1/(D*D+B*B+900);u+=O*(s[A*3+1]*.033-x[A]),L+=O}return L?_-u/L:0},y=0;for(let m=0;m<r;m++){if(h[m]<t||h[m]>=n)continue;let[g,M]=E(m),_=rc(o+m),k=rc(o+m+1540483477),z=_*6.283185307179586,u=380+380*k,L=g+u*Math.cos(z),T=M+u*Math.sin(z),R=b(m),A=-1,D=1/0,B=Math.floor(L/256),O=Math.floor(T/256),P=S(m,g,M);if(P>cg)continue;for(let N=0;N<=3&&(N-1)*256<D;N++)for(let I=B-N;I<=B+N;I++)for(let Z=O-N;Z<=O+N;Z++)if(Math.max(Math.abs(I-B),Math.abs(Z-O))===N)for(let re of f.get(w(I,Z))||[]){if(b(re)!==R)continue;let ee=Math.hypot(s[re*3]*1-L,s[re*3+2]*.68-T)+lg*Math.abs(x[re]-P);ee<D&&(D=ee,A=re)}if(A<0){let N=l.get(R);if(!N)continue;A=N[Math.floor(k*N.length)]}let W=(rc(o+m+461845907)-.5)*.9,C=Math.cos(W),U=Math.sin(W),$=p[m]*4,V=p[A]*4,H=a[m]*4;for(let N=0;N<H;N+=4){let I=d[V+N],Z=d[V+N+2];d[$+N]=Math.round(C*I+U*Z),d[$+N+1]=d[V+N+1],d[$+N+2]=Math.round(C*Z-U*I),v[$+N]=v[V+N],c[$+N]=c[V+N],c[$+N+1]=c[V+N+1],c[$+N+2]=c[V+N+2]}y++}return y}var lc="ISOLA_meadow_codec",fg=843271497,sc=11,ji=1<<sc,zp=1<<23,Ki=64,ic=Ki+88,ug=0,mg=1,dg=11,hg=12,pg=13,vg=14,xg=24,Rp=32,Dp=Rp+128,Bp=Dp+64,Np=Bp+48,Lp=Np+8;var Tp=e=>e>>>1^-(e&1),gg=255/720,Hp=8192,Ji=32768,yg=e=>{let t=Math.imul(e^e>>>16^1013904242,73244475);return t=Math.imul(t^t>>>15,739982445),t^=t>>>14,(t>>>8)%65535};function Xi(e,t,o){e[t]=o-.5,e[t+1]=o+.5}function Zi(e,t,o,n){return Math.round((o-(e[t]+e[t+1])*.5)*n)}function Yi(e,t,o,n,r){let a=Zi(e,t,o,r),i=o-.5-a*n,s=o+.5-a*n,h=i>e[t]?i:e[t],d=s<e[t+1]?s:e[t+1];return h<d?(e[t]=h,e[t+1]=d,!0):(e[t]=i,e[t+1]=s,!1)}var wg=(e,t)=>e>>t&1&&e>>t+1===0;function ac(e,t,o,n,r,a,i){let s=new Float64Array(2),h=!1;for(let d=0;d<o;d++){if(wg(i,d))continue;if(!h){Xi(s,0,e[(t+d)*4+n]),h=!0;continue}let v=e[(t+d)*4+n],c=Zi(s,0,v,a),p=Math.round(c*r+s[0]),f=Math.round(c*r+s[1]);if(v!==p&&(v!==f||f===p)||!Yi(s,0,v,r,a))return 0}return 1}function bg(e,t,o){let n=255;for(let a=0;a<o;a++)e[(t+a)*4]<n&&(n=e[(t+a)*4]);let r=0;for(let a=0;a<o;a++)e[(t+a)*4]===n&&(r|=1<<a);return r}function _g(e,t,o,n){let{nb:r,cnt:a,pat:i,root:s}=o,h=0,d=0,v=0;for(let p=0;p<r;p++){if(n.upTo&&o.phase[p]>=n.upTo)continue;let f=a[p]=e.res(ug,8,a[p]);i[p]=e.res(mg+(f<9?f:9),0,i[p]),h=s[p*3]=e.res(dg,h,s[p*3]),d=s[p*3+1]=e.res(hg,d,s[p*3+1]),v=s[p*3+2]=e.res(pg,v,s[p*3+2])}let c=new Uint32Array(r+1);for(let p=0;p<r;p++)c[p+1]=c[p]+a[p];Ap(e,o,n,c,!0),t&&Ap(t,o,n,c,!1)}function Ap(e,t,o,n,r){let{nb:a,cnt:i,pat:s,phase:h,pos:d,hf:v,col:c}=t,p=e.enc,f=o.w,l=o.cw,b=o.cs,w=[o.step[0],o.step[2],o.step[1]],E=w.map(z=>1/z),x=new Float64Array(24),S=new Float64Array(32),y=new Float64Array(6),m=new Float64Array(3),g=[];for(let z of Object.keys(f)){let u=new Float64Array(256);f[z].forEach((L,T)=>{L&&L.forEach((R,A)=>R.forEach((D,B)=>{u[(T*4+A)*8+B]=D}))}),g[z]=u}let M=128,_=128,k=128;for(let z=0;z<a;z++){if(h[z]<Hp!==r)continue;let u=n[z],L=i[z],T=s[z],R=T===0&&L===8?0:1,A=g[T],D=l[T],B=e.res(vg+(L<9?L:9),3,p?bg(v,u,L):0),O=e.res(xg+R,5,p?ac(d,u,L,0,w[0],E[0],B)|ac(d,u,L,1,w[1],E[1],B)<<1|ac(d,u,L,2,w[2],E[2],B)<<2:0),P=0,W=0,C=0,U=!1;for(let H=0;H<L;H++){let N=(u+H)*4,I=B>>H&1,Z=I&&B>>H+1===0,re=Rp+(R*8+(H<7?H:7))*8;if(Z)d[N]=e.res(re+6,-P,d[N]),d[N+2]=e.res(re+6,-C,d[N+2]),d[N+1]=e.res(re+6,-W,d[N+1]);else{if(H===0)m[0]=0,m[1]=0,m[2]=0;else if(A){let J=x[0],le=x[1],Q=x[2],oe=H*32;for(let te=1;te<H;te++){let X=S[te*4],ie=S[te*4+1],he=S[te*4+2],pe=A[oe+te-1],me=A[oe+8+te-1];J+=pe*X-me*he,Q+=pe*he+me*X,le+=A[oe+16+te-1]*ie+A[oe+24+te-1]*S[te*4+3]}m[0]=J,m[1]=le,m[2]=Q}else m[0]=x[(H-1)*3],m[1]=x[(H-1)*3+1],m[2]=x[(H-1)*3+2];for(let J=0;J<3;J++){let le=N+J;if(U&&O>>J&1){let Q=w[J],oe=e.res(re+3+J,Zi(y,J*2,m[J],E[J]),p?Zi(y,J*2,d[le],E[J]):0),te=oe*Q+y[J*2],X=oe*Q+y[J*2+1],ie=Math.round(te),he=Math.round(X);if(ie===he)d[le]=ie;else{let pe=(ie+.5-te)/(X-te),me=pe<0?0:pe>=1?7:Math.floor(pe*8);d[le]=ie+e.res(Np+me,0,d[le]-ie)}}else d[le]=e.res(re+J,Math.round(m[J]),d[le])}}let ee=d[N],ne=d[N+1],Y=d[N+2];if(x[H*3]=ee,x[H*3+1]=ne,x[H*3+2]=Y,H){let J=ee-x[0],le=Y-x[2];S[H*4]=J,S[H*4+1]=ne-x[1],S[H*4+2]=le,S[H*4+3]=Math.sqrt(J*J+le*le)}I&&(P+=ee,W+=ne,C+=Y),!Z&&(U?(O&1&&Yi(y,0,ee,w[0],E[0]),O&2&&Yi(y,2,ne,w[1],E[1]),O&4&&Yi(y,4,Y,w[2],E[2])):(Xi(y,0,ee),Xi(y,2,ne),Xi(y,4,Y),U=!0))}let $=-1;for(let H=0;H<L;H++){let N=(u+H)*4,I=B>>H&1,Z=Dp+(R*8+(H<7?H:7))*4,re;if(I&&$>=0)re=e.res(Z,$,v[N]);else{let ee=-1,ne=-1;for(let J=H-1;J>=0;J--){let le=v[(u+J)*4];if(le>0&&le<255){ee=J;break}ne<0&&(ne=J)}let Y=ee>=0?1:2;if(ee<0&&(ee=ne),ee>=0){let J=Math.round(v[(u+ee)*4]+gg*(x[H*3+1]-x[ee*3+1]));J=J<0?0:J>255?255:J,re=e.res(Z+Y,J,v[N])}else re=e.res(Z+3,0,v[N])}v[N]=re,I&&$<0&&($=re)}let V=u*4;for(let H=0;H<L;H++){let N=(u+H)*4,I=R*8+(H<7?H:7),Z=Bp+I*3,re=D&&D[H],ee,ne,Y;if(H===0)ee=_,ne=M,Y=k;else if(re){let X=c[V],ie=c[V+1],he=c[V+2],pe=re[0],me=re[1],K=re[2];ne=X+pe[H-1],ee=ie+me[H-1],Y=he+K[H-1];for(let ae=1;ae<H;ae++){let ce=V+ae*4;ne+=pe[ae-1]*(c[ce]-X),ee+=me[ae-1]*(c[ce+1]-ie),Y+=K[ae-1]*(c[ce+2]-he)}}else ne=c[N-4],ee=c[N-3],Y=c[N-2];let J=e.res(Z+1,Math.round(ee),c[N+1]),le=J-ee,Q=b[I],oe=e.res(Z,Math.round(ne+Q[0]*le),c[N]),te=e.res(Z+2,Math.round(Y+Q[1]*le),c[N+2]);c[N]=oe,c[N+1]=J,c[N+2]=te,H===0&&(M=oe,_=J,k=te)}}}function Wp(e){let t=0,o=()=>{let i=0,s=0,h;do h=e[t++],i+=(h&127)*2**s,s+=7;while(h&128);return i},n=new Uint32Array(Lp*ic),r=new Uint8Array(Lp*ji),a=o();for(let i=0;i<a;i++){let s=o(),h=o(),d=0,v=0;for(let c=0;c<h;c++){d+=o();let p=o();n[s*ic+d]=p|v<<16,r.fill(d,s*ji+v,s*ji+v+p),v+=p}}return{fc:n,lut:r}}var Qi=class{constructor(t,o,n){this.enc=!1,this.fc=t.fc,this.lut=t.lut,this.buf=o,this.p=4,this.x=(o[0]|o[1]<<8|o[2]<<16|o[3]<<24)>>>0,this.bits=n,this.bp=0,this.acc=0,this.nacc=0}raw(t){for(;this.nacc<t;)this.acc|=(this.bits[this.bp++]|0)<<this.nacc,this.nacc+=8;let o=this.acc&(1<<t)-1;return this.acc>>>=t,this.nacc-=t,o}res(t,o){let n=this.x,r=n&ji-1,a=this.lut[t<<sc|r],i=this.fc[t*ic+a];if(n=(i&65535)*(n>>>sc)+r-(i>>>16),n<zp){let d=this.buf;do n=(n<<8|d[this.p++])>>>0;while(n<zp)}if(this.x=n,a<Ki)return o+Tp(a);let s=a-Ki,h=s>>2;return o+Tp(((4|s&3)<<h|this.raw(h))+Ki-4)}};function Pp(e){let t=e instanceof Uint8Array?e:new Uint8Array(e),o=new DataView(t.buffer,t.byteOffset,t.byteLength);if(o.getUint32(0,!0)!==fg)throw new Error("meadow codec: not a packed meadow (or an older one)");let n=o.getUint32(4,!0),r=JSON.parse(new TextDecoder().decode(t.subarray(8,8+n)));return r.body=8+n,r}function Sg(e,t){return{nb:e,nv:t,cnt:new Uint8Array(e),pat:new Uint8Array(e),root:new Int16Array(e*3),phase:new Uint16Array(e),pos:new Int16Array(t*4),hf:new Uint8Array(t*4),col:new Uint8Array(t*4)}}function Op(e,t,o,n,r,a=!1){let i=Sg(o.nb,o.nv);for(let s=0;s<o.nb;s++)i.phase[s]=yg(o.b0+s);return _g(new Qi(e,n.rans,n.bits),r?new Qi(e,r.rans,r.bits):null,i,t),a&&!r&&kp(i,Hp,o.b0,a===!0?65536:a),Eg(i)}var Cp={position:[4,2,"v"],height:[4,1,"v"],color:[4,1,"v"],root:[4,2,"b"],phase:[2,2,"b"],count:[4,1,"b"],pattern:[4,1,"b"]};function Eg(e){let{nb:t}=e,o=new Int16Array(t*4),n=new Uint16Array(t*2),r=new Uint8Array(t*4),a=new Uint8Array(t*4);for(let i=0;i<t;i++)o[i*4]=e.root[i*3],o[i*4+1]=e.root[i*3+1],o[i*4+2]=e.root[i*3+2],n[i*2]=e.phase[i],r[i*4]=e.cnt[i],a[i*4]=e.pat[i];return{position:e.pos.buffer,height:e.hf.buffer,color:e.col.buffer,root:o.buffer,phase:n.buffer,count:r.buffer,pattern:a.buffer}}function cc(e,t,o,n){let r=t instanceof Uint8Array?t:new Uint8Array(t),a=e.body+e.tablesLength+n.a,i={rans:r.subarray(a,a+n.aRans),bits:r.subarray(a+n.aRans,a+n.aRans+n.aBits)},s=null;if(o){let h=o instanceof Uint8Array?o:new Uint8Array(o);s={rans:h.subarray(n.b,n.b+n.bRans),bits:h.subarray(n.b+n.bRans,n.b+n.bRans+n.bBits)}}return{a:i,b:s}}function fc(e,t){return(t instanceof Uint8Array?t:new Uint8Array(t)).subarray(e.body,e.body+e.tablesLength)}async function Fp({o:e,mat:t,name:o,table:n,meshes:r,homeInverse:a,groundY:i,ground:s,footprint:h,half:d,maxWidth:v,knobs:c,rootQuant:p,windify:f,breathe:l,expanded:b}){let w=e.geometry,E=n.geometry||n.children[0]?.geometry,x=w.userData||{};kt({type:"stage",stage:"expanding"});let S=x.patterns||[],y={root:E.attributes.position,col:E.attributes.color||null,ph:E.attributes._phase,cnt:E.attributes._count,pat:E.attributes._pattern},m=!!w.attributes.color,g=y.root.count,M=w.attributes.position.count,_=performance.now();n.updateWorldMatrix(!0,!1);let k=(n.geometry?n:n.children[0]).matrixWorld,z=new j,u=Uint16Array.from({length:g},(K,ae)=>y.pat.getX(ae)),L=S.map(K=>K.join()===li),T=S.map(K=>K.length/3),R=S.map(K=>K.join()===li?d?Su:_u:K),A=pu(w,e.scale,a,s,h),D=d,{fileStart:B,bph:O,capacity:P}=await Ep(y.cnt,y.ph,D,l),W=new Int16Array(P*4),C=m?null:new Uint8Array(P*3),U=new Uint16Array(P),$=0,V=S.map(K=>gp(Math.max(...K)+1,K,li)),H=[],N=[],I=new Uint32Array(g+1),Z=new Float32Array(g*3);for(let K=0;K<g;K++){(K&16383)===0&&K&&await l({type:"stage",stage:"expanding",frac:.6*K/g});let ae=Math.round(y.root.getX(K)*32767),ce=Math.round(y.root.getY(K)*32767),ke=Math.round(y.root.getZ(K)*32767);z.set(ae,ce,ke).divideScalar(32767).applyMatrix4(k),Z[K*3]=z.x,Z[K*3+1]=z.y,Z[K*3+2]=z.z;let ye=B[K+1]-B[K],Oe=O[K];if(I[K]=$,O[K]=Oe===65535?0:Oe,D&&O[K]>=Ji)continue;let Te=A(z.x,z.y,z.z,B[K],ye,O[K]/65535),Be=Te?ye:D?0:ye&1;if(!Be)continue;let _e=Te?hu(z.x,z.y,z.z,a,i,w.attributes.position,B[K],e.scale):0;Te&&!V[u[K]]&&(_e-=wp(w.attributes.position,B[K],ye,z.y+_e-i(z.x,z.z),e.scale.y)),Te&&V[u[K]]&&(H.push($),N.push(ye),yp(w.attributes.position,B[K],ye,z.y,i(z.x,z.z),e.scale)),Te&&(_e-=bp(w.attributes.position,B[K],ye,z.y+_e-i(z.x,z.z),e.scale.y));let Ee=ce+Math.round(_e*(32767/k.elements[5])),tt=xp(Te,ye===8&&L[u[K]]);for(let $e=0;$e<Be;$e++){let Ye=($+$e)*4;W[Ye]=ae,W[Ye+1]=Ee,W[Ye+2]=ke,W[Ye+3]=tt,U[$+$e]=Oe}if(C){let $e=Math.round(y.col.getX(K)*255),Ye=Math.round(y.col.getY(K)*255),Ut=Math.round(y.col.getZ(K)*255);for(let _t=0;_t<Be;_t++)C[($+_t)*3]=$e,C[($+_t)*3+1]=Ye,C[($+_t)*3+2]=Ut}$+=Be}I[g]=$,B[g]!==M&&console.warn("meadow repack: vertex count mismatch",B[g],M);let re=K=>I[K+1]>I[K]&&W[I[K]*4+3]!==0;{let K=new j,ae=new Ft,ce=new j;k.decompose(K,ae,ce),Math.abs(ae.w)<.9999&&console.warn("meadow repack: the table node is rotated; roots will be off"),p.c.value.copy(K),p.h.value.copy(ce)}w.attributes._height&&!w.attributes._height4&&(w.setAttribute("_height4",w.attributes._height),w.deleteAttribute("_height"));let ee={},ne=K=>{let ae=K.isInterleavedBufferAttribute?K.data.array:K.array,ce=K.itemSize,ke=K.isInterleavedBufferAttribute?K.data.stride:ce,ye=K.isInterleavedBufferAttribute?K.offset:0,Oe=new ae.constructor($*ce);for(let Te=0;Te<g;Te++){let Be=I[Te+1]-I[Te];if(!Be)continue;let _e=I[Te]*ce,Ee=B[Te]*ke+ye;for(let tt=0;tt<Be;tt++,_e+=ce,Ee+=ke)for(let $e=0;$e<ce;$e++)Oe[_e+$e]=ae[Ee+$e]}return new we(Oe,ce,K.normalized)},Y=await Mp(w.attributes,I,B,l,!D);if(Y){ee.position=Y.position,_p(Y.position.array,H,N);for(let K=0;K<g;K+=32768)Sp(Y.position.array,W,I[K],I[Math.min(g,K+32768)]),await l()}else for(let[K,ae]of Object.entries(w.attributes))ee[K]=$<M?ne(ae):ae;D&&await l(),ee._root3q=new we(W.subarray(0,$*4),4,!0),ee._phase=new we(U.subarray(0,$),1,!0),C&&(ee.color=new we(C.subarray(0,$*3),3,!0));let J=(K,ae,ce)=>K.isInterleavedBufferAttribute?new Da(K.data,K.itemSize,K.offset+ae*K.data.stride,K.normalized):new we(K.array.subarray(ae*K.itemSize,ce*K.itemSize),K.itemSize,K.normalized),le=E.userData||{},Q=dp(ee,I,e.scale,k,v,c),oe=le.bladeChunks&&le.bladeChunks.length?le.bladeChunks:[{bladeStart:0,bladeCount:g}],te=(K,ae)=>z.set(K[ae],K[ae+1],K[ae+2]).divideScalar(32767).applyMatrix4(k).toArray().map(Math.fround),X=(K,ae,ce)=>{if(!K.runs)return ie(ae,ce);let ke=Math.ceil(K.bladeCount/4),ye=K.runs.slice(Math.floor((ae-K.bladeStart)/ke),Math.ceil((ce-K.bladeStart)/ke)),Oe=ye.map(Be=>te(Be,0)),Te=ye.map(Be=>te(Be,3));return{min:[0,1,2].map(Be=>Math.min(...Oe.map(_e=>_e[Be]))),max:[0,1,2].map(Be=>Math.max(...Te.map(_e=>_e[Be])))}};function ie(K,ae){let ce=1/0,ke=1/0,ye=1/0,Oe=-1/0,Te=-1/0,Be=-1/0;for(let _e=K*3;_e<ae*3;_e+=3){let Ee=Z[_e],tt=Z[_e+1],$e=Z[_e+2];ce=Math.min(ce,Ee),ke=Math.min(ke,tt),ye=Math.min(ye,$e),Oe=Math.max(Oe,Ee),Te=Math.max(Te,tt),Be=Math.max(Be,$e)}return{min:[ce,ke,ye],max:[Oe,Te,Be]}}let he=[];for(let K=0;K<oe.length;K++){let ae=oe[K],ce=ae.bladeStart+ae.bladeCount,{min:ke,max:ye}=X(ae,ae.bladeStart,ce),Oe=ae.max?[0,1,2].map(Ee=>Math.max(ae.max[Ee]-ye[Ee],ke[Ee]-ae.min[Ee],0)):[1,1,1],Te=Math.ceil(ae.bladeCount/4),Be=D?I:B,_e=ae.bladeStart;for(;_e<ce;){let Ee=_e,tt=0;for(;Ee<ce&&Ee-_e<Te;){let q=Be[Ee+1]-Be[Ee];if(tt+q>65535)break;tt+=q,Ee++}Ee===_e&&(Ee=_e+1);let $e=1048576,Ye=Q(_e,Ee),{tileOf:Ut}=Ye,_t=new Float64Array(Ee-_e),Pt=0,Ot=0,ir=0;for(let q=_e;q<Ee;q++)re(q)&&(_t[Pt++]=(Ut[q-_e]*65536+O[q])*$e+(q-_e),Ot+=T[u[q]]||0,ir+=R[u[q]]?.length||0);_t.subarray(0,Pt).sort();let fn=new Uint16Array(Ot*3+ir),Vo=new Float32Array(Pt),Wr=new Uint32Array(Pt),un=new Uint32Array(Pt),Pr=Ot*3,Ta=I[_e],As=I[Ee],Rs=0,Ds=0,Bs=Pr;Ye.first=new Uint32Array(Ye.groups[0].length+1).fill(Pt),delete Ye.tileOf;for(let q=0;q<Pt;q++){let fe=_e+_t[q]%$e,ve=O[fe];for(;Ds<=Ut[fe-_e];)Ye.first[Ds++]=q;let ze=S[u[fe]],We=I[fe]-Ta;for(let it=0;it<ze.length;it++)fn[Rs++]=We+ze[it];Vo[q]=Math.fround(ve/65535),Wr[q]=Rs;let je=R[u[fe]];for(let it=0;it<je.length;it++)fn[Bs++]=We+je[it];un[q]=Bs}let{min:F,max:G}=X(ae,_e,Ee);for(let q=0;q<3;q++)F[q]-=Oe[q],G[q]+=Oe[q];he.push({vA:Ta,vB:As,index:fn,min:F,max:G,lodR1:Vo,lodEnd:Wr,slimEnd:un,whole:Pr,cells:Ye}),_e=Ee}await l({type:"stage",stage:"expanding",frac:.6+.4*(K+1)/oe.length})}n.removeFromParent(),E.dispose(),b(),console.info(`meadow repack: ${g} blades, ${$+" of "+M+(D?" verts (phone: half the blades)":" verts")}, ${S.length} patterns, ${he.length} sub-chunks (uint16) expanded in ${(performance.now()-_).toFixed(0)} ms`),e.updateWorldMatrix(!0,!1);let pe=new j;e.matrixWorld.decompose(new j,new Ft,pe),t.vertexColors=!0,t.needsUpdate=!0,f(t,"blade",!0,pe.toArray(),!0,!0,!0);let me=[];he.forEach((K,ae)=>{let ce=new Ve;for(let[Oe,Te]of Object.entries(ee))ce.setAttribute(Oe,J(Te,K.vA,K.vB));Y&&Y.paint(ce,K.vA,K.vB),ce.setIndex(new we(K.index,1)),K.index=null;let ke=new et;ke.min.set(...K.min).divide(e.scale),ke.max.set(...K.max).divide(e.scale),ce.boundingBox=ke,ce.boundingSphere=ke.getBoundingSphere(new To),ce.userData=w.userData;let ye;ae===0?(ye=e,e.geometry=ce):(ye=new Ae(ce,e.material),ye.name=e.name+"_c"+ae,ye.userData=e.userData,ye.castShadow=e.castShadow,ye.receiveShadow=e.receiveShadow,e.parent.add(ye),ye.position.copy(e.position),ye.quaternion.copy(e.quaternion),ye.scale.copy(e.scale),r.push(ye)),me.push(ye),yn.push({mesh:ye,c:K})}),w.dispose(),console.info(`blades: ${me.length} frustum-culled sub-chunks`),e.userData.keepPainted=!0,e.userData.shadowRole={material:o,cast:!1,receive:!0,response:"meadow"}}var ms=-3.52,Ip=.812,el=.28,Mg=.015,{abs:kg,floor:qp,max:zg,min:Gp,round:Up}=Math;function Lg(e){let t=Dt.x[0]+.12,o=Dt.x[1]-.12,n=Gp(ms-Dt.z[0],Dt.z[1]-ms)-.12,r=Up((o-t)/el),a=Up((n-.06)/el),i=new j,s=[],h=[],d=[0,1].map(()=>new Float32Array((r+1)*(a+1)).fill(1/0));for(let[v,c]of e)for(let p=0;p<v.count;p++){i.fromBufferAttribute(v,p).applyMatrix4(c);let f=kg(i.z-ms),l=qp((i.x-t)/el),b=qp((f-.06)/el),w=i.y+Ip*f,E=d[i.z>ms?1:0];for(let x of[l,l+1])for(let S of[b,b+1])x>=0&&x<=r&&S>=0&&S<=a&&(E[S*(r+1)+x]=Gp(E[S*(r+1)+x],w))}return d.forEach((v,c)=>{let p=s.length/3,f=0;for(let l of v)l<1/0&&(f=zg(f,l));if(f)for(let l=0;l<=a;l++)for(let b=0;b<=r;b++){let w=v[l*(r+1)+b],E=.06+(n-.06)*l/a;if(s.push(t+(o-t)*b/r,(w<1/0?w:f-.25)-Ip*E-Mg,ms+(c?E:-E)),b&&l){let x=p+l*(r+1)+b;h.push(x,x-1,x-r-1,x-1,x-r-2,x-r-1)}}}),{pos:s,index:h}}function Vp(e,t,o){let n=new Le().copy(o.matrixWorld).invert(),r=[];e.traverse(d=>{let v=d.material?.name,c=d.isMesh&&d.geometry.attributes.position;c&&(v===t.materials.roofPaint1||v===t.materials.roofPaint2)&&(c.array||c.data?.array)&&(d.updateWorldMatrix(!0,!1),r.push([c,n.clone().multiply(d.matrixWorld)]))});let{pos:a,index:i}=Lg(r);if(!i.length)return null;let s=new Ve;s.setAttribute("position",new vt(a,3)),s.setAttribute("normal",new vt(a.map((d,v)=>v%3===1?1:0),3)),s.setIndex(i);let h=new Ae(s,new ro({color:3809557,side:ut}));return h.name="The boards under the tiles",h.userData.houseWarp=h.userData.keepPainted=!0,o.add(h),h}var Tg=({planes:e},{min:t,max:o})=>!!e&&e.every(({normal:{x:n,y:r,z:a},constant:i})=>n*(n>0?t.x:o.x)+r*(r>0?t.y:o.y)+a*(a>0?t.z:o.z)+i>=1e-6),uc=128,Xp=2400,$p=2;function Ag(e,t=Xp){let o=e.geometry,n=o?.attributes.position,r=e.material;return!!(e.isMesh&&!e.isSkinnedMesh&&!e.isInstancedMesh&&!e.isBatchedMesh&&!o.isInstancedBufferGeometry&&e.frustumCulled&&!Array.isArray(r)&&!o.groups.length&&!o.morphAttributes.position&&!o.userData.dynamic&&!e.userData.dynamic&&n&&!n.isGLBufferAttribute&&(n.isInterleavedBufferAttribute?n.data.array:n.array)&&(!o.index||o.index.array)&&(o.index?o.index.count:n.count)>=t*3)}var Rg=new Le;function jp(e,t,o,n=e.geometry.attributes.position,r=null){let a=(r?Rg.multiplyMatrices(r,e.matrixWorld):e.matrixWorld).elements,i=t?t.length:n.count,s=n.isInterleavedBufferAttribute?n.data.array:n.array,h=n.isInterleavedBufferAttribute?n.data.stride:n.itemSize,d=n.offset||0,v=n.normalized?s instanceof Int16Array?1/32767:s instanceof Uint16Array?1/65535:s instanceof Int8Array?1/127:1/255:1,c=[];for(let p=0;p<i;p+=uc*3){let f=new et,{min:l,max:b}=f;for(let w=p,E=Math.min(i,p+uc*3);w<E;w++){let x=(t?t[w]:w)*h+d,S=s[x]*v,y=s[x+1]*v,m=s[x+2]*v,g=a[0]*S+a[4]*y+a[8]*m+a[12],M=a[1]*S+a[5]*y+a[9]*m+a[13],_=a[2]*S+a[6]*y+a[10]*m+a[14];g<l.x&&(l.x=g),g>b.x&&(b.x=g),M<l.y&&(l.y=M),M>b.y&&(b.y=M),_<l.z&&(l.z=_),_>b.z&&(b.z=_)}c.push(f.expandByScalar(o))}return c}function Yp(){let e=[],t=new WeakSet,o=[],n={};function r(c,p=.02,f=!1){if(t.has(c)||!Ag(c,f||c.userData.houseWarp?1:Xp))return null;t.add(c),c.updateWorldMatrix(!0,!1);let l=c.geometry,b=new Map,w=c.matrixWorld.clone(),E=f?.isMatrix4?o.find(S=>S.equals(f))||o[o.push(f.clone())-1]:null;for(let S of new Set([l.index,c.userData.lod?.near,c.userData.lod?.far,...(c.userData.lod?.fine||[]).map(y=>y.index)])){if(S===void 0||S&&!S.array)continue;let y=jp(c,S?S.array:null,p,void 0,E),m=new et;for(let g of y)m.union(g),E&&(g.room=!0,g.slack=Math.max(0,p-.02));b.set(S||n,{boxes:y,all:m,bytes:S?S.array.BYTES_PER_ELEMENT:1,count:S?S.count:l.attributes.position.count})}let x={mesh:c,g:l,at:w,levels:b,runs:[],stray:p,indoors:!!f,frame:E,house:!!c.userData.houseWarp,own:c.onBeforeRender!==Cr.prototype.onBeforeRender&&!c.userData.early,most:Math.max(...[...b.values()].map(S=>S.boxes.length))};return e.push(x),x}function a(c,p=null){let f=e.find(E=>E.mesh===c),l=c.userData.lod,b=c.geometry.attributes.position;if(!f||!l||!f.at.equals(c.matrixWorld))return;let w=p?{array:p,itemSize:3,count:p.length/3}:b;if(w.isInterleavedBufferAttribute?w.data.array:w.array){for(let E of[l.near,l.far,...(l.fine||[]).map(x=>x.index)])if(E?.array&&!f.levels.has(E)){let x=jp(c,E.array,f.stray,w,f.frame),S=new et;for(let y of x)S.union(y),f.frame&&(y.room=!0,y.slack=Math.max(0,f.stray-.02));f.levels.set(E,{boxes:x,all:S,bytes:E.array.BYTES_PER_ELEMENT,count:E.count}),x.length>f.most&&(f.most=x.length,f.runs.length=0)}}}function i(c,p,{whole:f,ranges:l,boxes:b,levels:w},E){let x=e.find(m=>m.mesh===c);if(!x||!x.frame||x.own||!x.levels.has(c.geometry.index))return!1;let S=[],y=new et;for(let m=0;m<b.length;m+=6){let g=new et;g.min.fromArray(b,m),g.max.fromArray(b,m+3),g.expandByScalar(x.stray),g.room=!0,g.slack=Math.max(0,x.stray-.02),S.push(g),y.union(g)}return x.levels.set(p,{boxes:S,all:y,bytes:p.array.BYTES_PER_ELEMENT,count:f,ranges:l,levels:w,errors:E}),S.length>x.most&&(x.most=S.length,x.runs.length=0),c.geometry.setIndex(p),c.geometry.setDrawRange(0,f),!0}let s={starts:new Int32Array(1),counts:new Int32Array(1),count:0,drawn:0};function h(c,p,f,l,b=null,w=0){let{mesh:E,g:x,at:S}=c,y=E.geometry===x?c.levels.get(x.index||n):null;if(!y||!E.frustumCulled||!S.equals(E.matrixWorld))return null;let{count:m}=y,g=c.runs[p]||={starts:new Int32Array(c.most),counts:new Int32Array(c.most),count:0,drawn:0},M=Math.max(0,x.drawRange.start),_=Math.min(m,M+x.drawRange.count),k=b?b.grain:0;return w&&g.sight===w&&g.level===y&&g.block===l&&g.grain===k&&g.from===M&&g.upto===_?g.said:(g.sight=w,g.level=y,g.block=l,g.grain=k,g.from=M,g.upto=_,g.said=d(c,y,g,f,l,b,M,_))}function d(c,p,f,l,b,w,E,x){let{boxes:S,bytes:y}=p;if(f.count=f.drawn=0,!l.intersectsBox(p.all))return f;let m=Tg(l,p.all);if(b?.apart?.(p.all)&&(b=null),c.own)return S.some(z=>(m||l.intersectsBox(z))&&!(b&&b.hides(z)))?null:s;if(p.ranges){let{ranges:z,levels:u,errors:L}=p,T=0,R=-1;for(let A=0;A<S.length;A++){let D=S[A];if(!(m||l.intersectsBox(D))||b&&b.hides(D))continue;let B=0;if(w){let W=Math.max(D.min.x-w.x,0,w.x-D.max.x),C=Math.max(D.min.y-w.y,0,w.y-D.max.y),U=Math.max(D.min.z-w.z,0,w.z-D.max.z),$=Math.sqrt(W*W+C*C+U*U)*w.grain;for(;B<L.length&&L[B]<=$;)B++}let O=z[(A*u+B)*2],P=z[(A*u+B)*2+1];P&&(O===R?f.counts[T-1]+=P:(f.starts[T]=O*y,f.counts[T++]=P),R=O+P,f.drawn+=P)}return f.count=T,f}let g=uc*3,M=0,_=-$p-2,k=0;for(let z=Math.floor(E/g),u=Math.min(S.length,Math.ceil(x/g));z<u;z++){if(!(m||l.intersectsBox(S[z]))||b&&b.hides(S[z]))continue;let L=Math.max(E,z*g),T=Math.min(x,(z+1)*g);M&&z-_<=$p+1?f.counts[M-1]+=T-k:(f.starts[M]=L*y,f.counts[M++]=T-L),_=z,k=T}f.count=M;for(let z=0;z<M;z++)f.drawn+=f.counts[z];return f}return{add:r,boxesNow:c=>e.find(f=>f.mesh===c&&!f.frame)?.levels.get(c.geometry.index||n)?.boxes||null,has:c=>e.some(p=>p.mesh===c),levelsOf:a,graded:i,pass:h,bodies:e}}var Kp={path_shale:.3,"The log store":.05,"The garden tools":.05,"The boat gear":.05,path_grass:1,wall_grass:1,front_border:1};function ds(e,t){if(!e.isMesh)return 0;if(e.name.startsWith("seedheads_")||e.name.startsWith("reedbed_"))return 1;if(Kp[e.name])return Kp[e.name];let o=e.material?.name||"";return e.userData.houseWarp?.22:o===t.materials.pier||o==="WEB_island_mat"?.15:e.name.includes(t.substrings.bench)?.06:0}var{PI:Jn,abs:Zp,asin:Qp,atan2:Jp,cos:Dg,floor:e2,hypot:t2,max:Er,min:xa,sin:Bg,tan:o2}=Math,mc=.5*Jn/180,dc=.4,Ng=.3,n2=3200,r2=-.4,a2=.3;function s2(e){let{N:t,x0:o,z0:n,cw:r,ch:a,h:i}=e,s=new Float32Array(t*t).fill(-9);for(let v=0;v<t-1;v++)for(let c=0;c<t-1;c++){let p=v*t+c;s[p]=xa(i[p],i[p+1],i[p+t],i[p+t+1])}let h=o+t*r,d=n+t*a;return function(c,p){let f=c.matrixWorld.elements,l=c.projectionMatrixInverse.elements,b=f[12],w=f[13],E=f[14],x=Jp(-f[10],-f[8]),S=0,y=0,m=-Jn/2,g=Jn/2;if(!(w>1))return!0;for(let L=0;L<16;L++){let T=L%4/2-1,R=[T,1,-T,-1][L>>2],A=[-1,T,1,-T][L>>2],D=l[0]*R+l[8]*1+l[12],B=l[5]*A+l[9]*1+l[13],O=f[0]*D+f[4]*B-f[8],P=f[1]*D+f[5]*B-f[9],W=f[2]*D+f[6]*B-f[10],C=Qp(P/t2(O,P,W));if(Zp(C)>1.35)return!0;let U=Jp(W,O)-x;U>Jn&&(U-=2*Jn),U<-Jn&&(U+=2*Jn),S=xa(S,U),y=Er(y,U),m=Er(m,C),g=xa(g,C)}if(Zp(Qp(-f[9]))>1.2||y-S>Jn)return!0;if(g=Er(g-.06,-1.5),m+=.06,S-=mc,y+=mc,g>=0)return!1;let M=Er(0,(w-a2)/o2(-g)-dc),_=m<-.002?xa(n2,(w-r2)/o2(-m)):n2,k=-1,z=0,u=0;for(let L=x+S;;L+=mc){let T=Dg(L),R=Bg(L),A=M;for(;A<_;A+=dc){let B=b+T*A,O=E+R*A;if(B<o||O<n||B>=h||O>=d||!(s[Er(0,e2((O-n)/a-.5))*t+Er(0,e2((B-o)/r-.5))]>Ng))break}let D=A<_?Er(.1,A-dc):_;if(k>=0&&(D<_||k<_)){if(!p)return!0;let B=xa(D,k);for(let O of[r2,a2])for(let P of[B,_])for(let[W,C]of[[T,R],[z,u]]){if(!p.through(b+W*P,O,E+C*P))return!0;let U=xa(1,2*c.near/t2(P,O-w));if(p.through(b+W*P*U,w+(O-w)*U,E+C*P*U))return!0}}if(k=D,z=T,u=R,L>x+y)return!1}}}var{abs:tl,atan2:ol,ceil:c2,cos:hc,floor:hs,max:ga,min:i2,PI:pc,sin:vc,sqrt:f2}=Math,nl=(e,t)=>f2(e*e+t*t),xo=300,ya=.5,Hg=84,er=c2(Hg/ya),Wg=.06,Pg=.1,xc=.06,l2=.2,Og=0;function u2(e,t=.02){let{N:o,x0:n,z0:r,cw:a,ch:i,h:s}=e,h=new Float32Array(xo*er),d=new Float32Array(xo),v=NaN,c=0,p=0,f=0,l=2*pc/xo,b=0,w=!0,E=0,x=new Float64Array(o*o).fill(-9);for(let u=0;u<o-1;u++)for(let L=0;L<o-1;L++){let T=u*o+L;x[T]=i2(s[T],s[T+1],s[T+o],s[T+o+1])}let S=new Float64Array(er),y=new Float64Array(er),m=new Int32Array(xo);function g(u){m[u]=E;let L=o-1,T=t+Wg,R=hc(f+u*l),A=vc(f+u*l),D=-1/0,B=w,O=0;for(let P=0,W=u*er;P<er;P++,W++){let C=S[P],U=hs((v+R*C-n)/a-.5),$=hs((p+A*C-r)/i-.5),V=U<0||$<0||U>=L||$>=L?-9:x[$*o+U];if(V<T)D=-1/0,B=!1;else{let H=(V-Pg-c)/y[P];H>D&&(D=H),B&&(O=y[P])}h[W]=D}d[u]=O}function M(u){if(!(u.y<t-.2))return!1;if(tl(u.x-v)+tl(u.y-c)+tl(u.z-p)<xc)return!0;v=u.x,c=u.y,p=u.z,E=++Og;let L=n+o*a,T=r+o*i;if(b=hs(nl(ga(n-v,0,v-L),ga(r-p,0,p-T))/ya)*ya,w=b<4,f=-pc,l=2*pc/xo,!w){let R=ol((r+T)/2-p,(n+L)/2-v),A=hc(R),D=vc(R),B=0;for(let O of[n-v,L-v])for(let P of[r-p,T-p])B=ga(B,tl(ol(A*P-D*O,A*O+D*P)));f=R-B,l=2*B/(xo-1)}for(let R=0;R<er;R++)S[R]=b+(R+.5)*ya,y[R]=b+(R+1)*ya;return!0}function _(u){return u.bank>>1!==E&&(u.bank=E*2+(z(u)?1:0)),(u.bank&1)===1}let k={hides(u){return u.rim>>1!==E&&(u.rim=E*2+(z(u,l2)?1:0)),(u.rim&1)===1}};function z({min:u,max:L},T=0){let R=ga(u.x-v,0,v-L.x),A=ga(u.z-p,0,p-L.z),D=nl(R,A)-xc,B=hs((D-b)/ya)-2;if(B<0||B>=er)return!1;let O=(u.x+L.x)/2-v,P=(u.z+L.z)/2-p,W=ol(P,O),C=nl(L.x-u.x,L.z-u.z)/2,U=nl(O,P);if(U<2*C)return!1;let $=C/f2(U*U-C*C),V=U+C,H=t-c,N=i2(V,V*H/(H+ga(0,u.y-l2-t))+1.5),I=(L.y+T-c+xc)/D,Z=w?W-f:ol(vc(W-f-l*xo/2),hc(W-f-l*xo/2))+l*xo/2,re=hs((Z-$)/l)-1,ee=c2((Z+$)/l)+1;if(!w&&(re<0||ee>=xo))return!1;for(let ne=re;ne<=ee;ne++){let Y=(ne%xo+xo)%xo;if(m[Y]!==E&&g(Y),!(h[Y*er+B]>I)||d[Y]&&N>d[Y]-1)return!1}return!0}return{from:M,hides:_,things:k}}var Cg=.07,m2=.05,Fg=.14,Ig=.05,qg=.05,d2={x:-9,z:-3,r:13,up:.15},h2={x:29.5,z:-3.1,r:19,up:.08},gc={x:6.5,z:16.5,r:7},yc={x:42.45,z:-12.6,r:7},p2=(e,t,o)=>Math.exp(-((e-o.x)**2+(t-o.z)**2)/(o.r*o.r));function wc(e,t){let o=Ig+qg*Gg(e*.35,t*.35)+d2.up*p2(e,t,d2)+h2.up*p2(e,t,h2),n=Math.hypot(e-gc.x,t-gc.z)/gc.r,r=Math.hypot(e-yc.x,t-yc.z)/yc.r;return o*Math.min(1,Math.max(0,(n-.55)/.45))*Math.min(1,Math.max(0,(r-.55)/.45))}var rl=(e,t)=>{let o=Math.sin(e*12.9898+t*78.233)*43758.5453;return o-Math.floor(o)};function Gg(e,t){let o=Math.floor(e),n=Math.floor(t),r=e-o,a=t-n,i=rl(o,n),s=rl(o+1,n),h=rl(o,n+1),d=rl(o+1,n+1),v=r*r*(3-2*r),c=a*a*(3-2*a);return i+(s-i)*v+(h-i)*c+(i-s-h+d)*v*c}function Ug({N:e,x0:t,z0:o,cw:n,ch:r,h:a},i){let s=(w,E)=>a[Math.min(e-1,Math.max(0,E))*e+Math.min(e-1,Math.max(0,w))],h=(w,E)=>{let x=(w-t)/n-.5,S=(E-o)/r-.5,y=Math.floor(x),m=Math.floor(S),g=x-y,M=S-m;return(s(y,m)*(1-g)+s(y+1,m)*g)*(1-M)+(s(y,m+1)*(1-g)+s(y+1,m+1)*g)*M},d=[],v=[],c=i+.004,p=(w,E,x)=>{let S=h(w+.35,E)-h(w-.35,E),y=h(w,E+.35)-h(w,E-.35),m=Math.hypot(S,y)||1;S/=m,y/=m;let g=wc(w,E),M=-S,_=-y,k=Fg*Math.min(1,g/.08),z=x?w-M*k:w+M*m2,u=x?E-_*k:E+_*m2,L=x?i+g-.012:i-Cg;d.push(z,L,u),v.push(x,g)},f=(w,E,x,S)=>{if(wc(w,E)<.004&&wc(x,S)<.004)return;let y=[[w,E,0],[x,S,0],[x,S,1],[w,E,0],[x,S,1],[w,E,1]],m=(w+x)/2,g=(E+S)/2,M=h(m+.3,g)-h(m-.3,g),_=h(m,g+.3)-h(m,g-.3),k=(x-w)*_-(S-E)*M;for(let[z,u,L]of k>0?y:[y[0],y[2],y[1],y[3],y[5],y[4]])p(z,u,L)},l=(w,E,x,S,y,m)=>{let g=(c-x)/(m-x);return[w+(S-w)*g,E+(y-E)*g]};for(let w=0;w<e-1;w++)for(let E=0;E<e-1;E++){let x=t+(E+.5)*n,S=o+(w+.5)*r,y=[s(E,w),s(E+1,w),s(E+1,w+1),s(E,w+1)],m=[[x,S],[x+n,S],[x+n,S+r],[x,S+r]],g=y[0]>c|(y[1]>c)<<1|(y[2]>c)<<2|(y[3]>c)<<3;if(g===0||g===15)continue;let M=[];for(let _=0;_<4;_++){let k=(_+1)%4;y[_]>c!=y[k]>c&&M.push(l(m[_][0],m[_][1],y[_],m[k][0],m[k][1],y[k]))}M.length===2?f(M[0][0],M[0][1],M[1][0],M[1][1]):M.length===4&&(f(M[0][0],M[0][1],M[1][0],M[1][1]),f(M[2][0],M[2][1],M[3][0],M[3][1]))}let b=new Ve;return b.setAttribute("position",new vt(d,3)),b.setAttribute("lip",new vt(v,2)),b.computeBoundingSphere(),b}var Vg=`attribute vec2 lip; varying vec2 vLip; varying vec3 vLipAt;
`,$g=`vLip = lip; vLipAt = (modelMatrix * vec4(transformed, 1.)).xyz;
`,jg=e=>`
  { float s_ = ${e.toFixed(3)}; vec2 w_ = vLipAt.xz;
    float n1 = lipNoise(w_*1.3), n2 = lipNoise(w_*5.1 + 7.), tuft = lipNoise(w_*23. + 3.);
    float y_ = vLipAt.y - s_, top_ = vLip.x;
    vec3 earth = mix(vec3(.200,.185,.088), vec3(.250,.225,.110), n1) * (.94 + .12*n2);
    vec3 grass = mix(vec3(.180,.270,.070), vec3(.225,.315,.085), n2);

    vec3 c = mix(earth, grass, smoothstep(.0, .22, top_ - (.52 + .30*tuft)));

    c *= mix(.80, 1., smoothstep(.0, .03 + .015*n2, y_));
    diffuseColor.rgb = c; }
`,Kg=`float lipHash(vec2 p){ return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); }
float lipNoise(vec2 p){ vec2 i = floor(p), f = fract(p), u = f*f*(3. - 2.*f); return mix(mix(lipHash(i), lipHash(i + vec2(1., 0.)), u.x), mix(lipHash(i + vec2(0., 1.)), lipHash(i + 1.), u.x), u.y); }
`;function v2(e,t,o){let n=new ro({color:16777215,side:ut});o&&(n.defines={SHADE_AT_POINTS:1}),n.onBeforeCompile=a=>{let i=$g,s=jg(t);o&&(Object.assign(a.uniforms,{uShMatrix:o.matrix,uShMap:o.map,uShNear:o.near,uShSize:o.size,uShOn:o.on,uShLite:o.lite}),a.vertexShader=`uniform mat4 uShMatrix;
`+Qn+a.vertexShader,i+=`{ vec4 s_ = uShMatrix * vec4(vLipAt + vec3(0., .03, 0.), 1.); vShade = pointShade(s_.xyz / s_.w); }
`,s=s.replace("diffuseColor.rgb = c; }","diffuseColor.rgb = c * mix(vec3(.56, .60, .70), vec3(1.), vShade); }"),a.fragmentShader=`varying float vShade;
`+a.fragmentShader),a.vertexShader=Vg+a.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
`+i),a.fragmentShader=`varying vec2 vLip; varying vec3 vLipAt;
`+Kg+a.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
`+s)},n.customProgramCacheKey=()=>"the shore lip"+(o?", shaded":"");let r=new Ae(Ug(e,t),n);return r.name="the shore lip",r.frustumCulled=!0,r.matrixAutoUpdate=!1,r.updateMatrix(),r}function Xg(e,t){let o=e.index.array,n=o.length/3,r=new Float32Array(n);for(let v=0;v<n;v++)r[v]=t(o[v*3]);let a=4096,i=new Uint32Array(a+1),s=v=>Math.min(a-1,Math.max(0,v*a|0));for(let v=0;v<n;v++)i[s(r[v])+1]++;for(let v=0;v<a;v++)i[v+1]+=i[v];let h=new(e.attributes.position.count>65535?Uint32Array:Uint16Array)(o.length),d=new Float32Array(n);for(let v=0;v<n;v++){let c=i[s(r[v])]++;h[c*3]=o[v*3],h[c*3+1]=o[v*3+1],h[c*3+2]=o[v*3+2],d[c]=r[v]}return e.setIndex(new we(h,1)),d}var Yg=(e,t)=>{let o=0,n=e.length;for(;o<n;){let r=o+n>>1;e[r]>t?n=r:o=r+1}return o*3},ps=(e,t,o)=>{let n=Math.min(Math.max((o-e)/(t-e),0),1);return n*n*(3-2*n)};function x2({keep:e=.76,mirrorKeep:t=.76,scale:o=1,mirrorScale:n=1,far:r=null}){let a={uLeafKeep:{value:e},uLeafScale:{value:o}},i=null,s=null,h=e,d=o,v=null,c=0,p=null;function f(w,E,x=!1,S=null){p=S;let y=w.geometry.index.count;if(v=x?rd(w.geometry,E,e):null,s=v?null:Xg(w.geometry,E),i=w,l(h,d),v){let m=null,g=w.geometry;w.onBeforeShadow=()=>{m={...g.drawRange},_0(g,v,h,1,!0)},w.onAfterShadow=()=>{m&&g.setDrawRange(m.start,m.count),m=null}}console.info(`leaf cards: ${y/3} triangles sorted by seed; the main pass draws ${(w.geometry.drawRange.count/y*100).toFixed(0)} %`)}function l(w,E,x=!1){a.uLeafKeep.value=w,a.uLeafScale.value=E,v?_0(i.geometry,v,w,c,x):i&&i.geometry.setDrawRange(0,Yg(s,w))}function b(w,E=0){if(c=r?ps(10,17,w)+ps(18,30,w):ps(Math.max(10,.017*E),Math.max(18,.034*E),w)+ps(Math.max(28,.049*E),Math.max(52,.096*E),w),d=o*(1+.15*Math.min(c,1)+.33*Math.max(c-1,0)),r){let x=ps(r.from,r.to,w);h=e+(r.keep-e)*x,d=Math.min(d,1.5)*(1+((r.scale||1)-1)*x)}return h}return{uniforms:a,attach:f,update:b,main:()=>{l(h,d),p&&(p.mesh.visible=p.on,p.on&&i.geometry.setDrawRange(0,0))},mirror:()=>{p&&(p.mesh.visible=!1),l(Math.min(t,h*(t/e)),r?d:n,!0)},keep:e}}var g2=!1;function Nn(e,t=!0){t&&!g2&&(g2=!0,kt({type:"error",message:e}));let o=document.getElementById("loading");o||(o=document.createElement("div"),o.id="loading",document.body.appendChild(o)),o.style.opacity=1,o.classList.add("failed"),o.textContent=e+" ";let n=document.createElement("button");n.textContent="Try again",n.style.font="inherit",n.style.marginLeft="8px",n.addEventListener("click",()=>location.reload()),o.appendChild(n)}function y2(){let e=document.getElementById("loading");return!!e&&e.isConnected&&e.style.opacity!=="0"}function w2(e,t=()=>!1){addEventListener("error",()=>{y2()&&Nn("The island could not load.")}),addEventListener("unhandledrejection",()=>{y2()&&Nn("The island could not load.")}),e.domElement.addEventListener("webglcontextlost",o=>{o.preventDefault(),Nn("The graphics context was lost.",!t())}),e.domElement.addEventListener("webglcontextrestored",()=>{location.reload()})}function b2(e,t=6e3){let o=document.createElement("div");o.textContent=e,Object.assign(o.style,{position:"fixed",left:"50%",bottom:"18px",transform:"translateX(-50%)",color:"#efe9dc",font:"12px ui-monospace, Menlo, monospace",opacity:"0.85",pointerEvents:"none",textShadow:"0 1px 3px rgba(20,20,40,.7)",transition:"opacity .6s"}),document.body.appendChild(o),setTimeout(()=>{o.style.opacity="0",setTimeout(()=>o.remove(),700)},t)}var Jg=["walk.json","fire.json","fire.webp","cat.rig.json","catfloor.json","ballfloor.json"];function ey(e,t="./interior/"){let o=n=>fetch(t+n,{priority:"low"}).then(r=>r.ok&&r.arrayBuffer()).catch(()=>{});fetch(t+"cabin.json",{priority:"low"}).then(n=>n.ok?n.json():null).then(n=>{if(n)for(let r of[e&&n.lightmap_phone||n.lightmap,...Jg])r&&o(r)}).catch(()=>{})}function _2(e,{phone:t,still:o,off:n,plain:r,ktx2Code:a,withTextures:i,decodeWorkers:s,room:h,letGo:d}){let v=t?2132760:2160296,c,p=!1;e.prefetch=()=>{if(p||o||!window.caches||document.hidden||navigator.connection?.saveData)return;p=!0;let f=gu(t);t&&a().catch(()=>{}),ey(t),u1(),c=caches.open("isola-world").then(async l=>{if(await l.match(f))return null;let b=await fetch(f,{priority:"low"});if(!b.ok)return null;let w=0,x=await(b.body&&typeof TransformStream=="function"?new Response(b.body.pipeThrough(new TransformStream({transform(S,y){w+=S.byteLength,e.state==="loading"&&(e.progress=Math.max(e.progress||0,.55*Math.min(w/v,1))),y.enqueue(S)}}))):b).blob();return x.size!==v?null:(l.put(f,new Response(x)).catch(()=>{}),x)}).catch(()=>null),c.then(()=>setTimeout(()=>{c=null},15e3))},e.load=async()=>{if(e.state!=="idle"||n)return;e.state="loading",e.t0=performance.now();let f=e.T={};e.progress=0;let l=c;c=null;let b,w=r;try{b=s();let E=import("./interior-2CBERPLB.js");E.catch(()=>{}),t&&(w=await i());let{loadInterior:x}=await E;await x({...h(),approaching:l,loader:w,phone:t,marks:f,onProgress:S=>{e.T===f&&e.state==="loading"&&(e.progress=Math.max(e.progress,S))}}),e.state="ready",window.INTERIOR_READY=!0,console.info(`house: in ${Math.round(performance.now()-e.t0)} ms`),e.pending&&(en().show("100%",null),window.HOUSE_WALK.enter())}catch(E){e.state="failed",en().hide(),console.error("the house failed to load",E)}finally{e.pending&&(e.pending=!1,d()),b?.(),w!==r&&w.ktx2Loader.dispose()}}}var al=8,bc=6,ty=1.8,oy=14,ny=.36,S2=2.8,ry=.4;function E2({groundY:e,every:t=ry,radius:o=.7,fade:n=S2}){let r=Array.from({length:al},()=>new ot(0,0,-1e4,0)),a={uPart:{value:r},uPartNow:{value:0},uPartOn:{value:1},uPartBox:{value:new ot(1,1,-1,-1)}},i=Array.from({length:bc},()=>({v:new ot,who:null,on:!1,age:9,from:0,force:0}));a.uBirdMark={value:i.map(E=>E.v)},a.uBirdMarkBox={value:new ot(1e9,1e9,-1e9,-1e9)};let s=-1e9,h=NaN,d=NaN,v=NaN,c=!1;function p(E){if(c)for(let x of i)x.on&&x.who===E&&(x.on=!1,x.age=0,x.from=x.v.z)}function f(E,x,S,y,m=1){if(Math.hypot(x-h,S-d)>oy){p(E);return}let g=null,M=null;for(let k of i)k.who===E&&k.v.z>0&&Math.hypot(k.v.x-x,k.v.y-S)<.3*y&&(!g||k.on)&&(g=k),!k.on&&(!M||k.v.z<M.v.z)&&(M=k);if(g?.on)return;p(E);let _=g||M;_&&(_!==g&&_.v.set(x,S,0,y),_.who=E,_.on=c=!0,_.age=0,_.force=m)}function l(E){let x=a.uBirdMarkBox.value;if(x.set(1e9,1e9,-1e9,-1e9),!!c){c=!1;for(let S of i){S.age+=E;let y=S.v;if(S.on)y.z+=(S.force*(1+.35*Math.exp(-S.age/.15))-y.z)*(1-Math.exp(-E/.065));else{let m=Math.min(1,S.age/ty);y.z=S.from*(1-m*m*(3-2*m))}if(y.z<.002&&!S.on){y.z=0;continue}c=!0,x.x=Math.min(x.x,y.x-y.w),x.y=Math.min(x.y,y.y-y.w),x.z=Math.max(x.z,y.x+y.w),x.w=Math.max(x.w,y.y+y.w)}}}let b=()=>{for(let E of r)E.set(0,0,-1e4,0);s=-1e9};function w(E,x){a.uPartNow.value=x;let S=Math.min(.1,Math.max(0,x-v))||0;if(v=x,Math.hypot(E.x-h,E.z-d)>2.5&&b(),h=E.x,d=E.z,l(S),E.y-e(E.x,E.z)>2.6)r[0].w=0;else{if(x-s>t&&r[0].w>0&&Math.hypot(E.x-r[1].x,E.z-r[1].y)>.05){for(let m=al-1;m>1;m--)r[m].copy(r[m-1]);r[1].set(E.x,E.z,x,1),s=x}r[0].set(E.x,E.z,x,1)}let y=a.uPartBox.value;y.set(1e9,1e9,-1e9,-1e9);for(let m of r)m.w>0&&x-m.z<n&&(y.x=Math.min(y.x,m.x-o),y.y=Math.min(y.y,m.y-o),y.z=Math.max(y.z,m.x+o),y.w=Math.max(y.w,m.y+o))}return{uniforms:a,update:w,clear:b,tread:f,lift:p,marks:i,on:a.uPartOn}}var sl=(e=.7,t=S2)=>`
uniform vec4 uPart[${al}]; uniform float uPartNow, uPartOn; uniform vec4 uPartBox, uBirdMark[${bc}], uBirdMarkBox;
vec2 walkerPush(vec2 xz) {
  if (uPartOn < .5 || any(lessThan(xz, uPartBox.xy)) || any(greaterThan(xz, uPartBox.zw))) return vec2(0.);
  vec2 push = vec2(0.); float best = 0.;
  for (int i = 0; i < ${al-1}; i++) {
    vec4 a = uPart[i], b = uPart[i + 1];
    if (a.w < .5) continue;
    if (b.w < .5) b = a;
    vec2 ab = b.xy - a.xy; float t = clamp(dot(xz - a.xy, ab) / max(dot(ab, ab), 1e-6), 0., 1.);
    vec2 d = xz - (a.xy + ab * t); float r = length(d);
    float w = (1. - smoothstep(.12, ${e.toFixed(2)}, r)) * (1. - smoothstep(0., ${t.toFixed(2)}, uPartNow - mix(a.z, b.z, t)));
    if (w > best) { best = w; push = (r > 1e-4 ? d / r : vec2(0.)) * w * ${ny.toFixed(2)}; }
  }
  return push;
}
vec2 partPush(vec2 xz) {
  vec2 push = walkerPush(xz);
  if (uPartOn < .5 || any(lessThan(xz, uBirdMarkBox.xy)) || any(greaterThan(xz, uBirdMarkBox.zw))) return push;
  for (int i = 0; i < ${bc}; i++) { vec4 m = uBirdMark[i]; vec2 d = xz - m.xy; float r = length(d); if (m.z > 0. && r < m.w) push += d / max(r, .004) * m.z * (1. - smoothstep(.22 * m.w, m.w, r)); }
  return push * min(1., 1.25 / max(length(push), 1e-4));
}
`;var M2=3,wt=1,Sc={desk:4,phone:4.4},L2={desk:1.45,phone:1.18},Ec=(e,t="desk")=>Math.pow(Sc[t]/Math.max(e,Sc[t]),L2[t]),_c=26,ay={desk:[[2.4,6],[3.8,5],[6,4],[9,4],[13,3],[18,3],[26,2]],phone:[[2.5,5],[4.4,4],[5.8,3],[7.6,3],[10.5,2],[16,2],[25,2]]},Mc={desk:2600,phone:1650},Mr=32,k2=8192,go={desk:1200,phone:1e3,near:3.2,far:7.2},T2=.33,z2=(e,t)=>Math.ceil(go[t]*Ec(Math.max(0,e-.12),t)/Mr),sy=(e,t,o)=>Math.ceil(Math.min(t.blades,Math.ceil(Mc[o]*Ec(Math.max(0,e-.12),o)))/Mr),iy=(e,t)=>{let o=Math.min(1,Math.max(0,(e-.12-go.near)/(go.far-go.near)));return Math.ceil(go[t]*Math.min(1,1.6*(1-o*o*(3-2*o)))/Mr)},ly=e=>ay[e].map(([t,o],n,r)=>{let a=n?r[n-1][0]:0;return{to:t,pairs:o,from:a,blades:Math.ceil(Mc[e]*Ec(a,e))}});function A2(e,t,o,n=320){let r=new Uint16Array(n*n*4),a=Ra.toHalfFloat;for(let s=0,h=0;s<n;s++)for(let d=0;d<n;d++){let v=e.x+(d+.5)/n*e.z,c=e.y+(s+.5)/n*e.w,p=t(v,c);r[h++]=a(p),r[h++]=a(p>-.06?Math.max(-.5,Math.min(1,o(v,c))):-.5),r[h++]=a(au(v,c)[0]),r[h++]=a(su(v,c))}let i=new Do(r,n,n,dn,Qo);return i.magFilter=i.minFilter=oo,i.generateMipmaps=!1,i.needsUpdate=!0,i.name="turf-map",i}var cy={x:[3.04,6.36],z:[.8,1.62]},fy={x:[.44,1.3],z:[.8,1.35]},uy=`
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
  if(in_>-.40){ vec2 cell_=(root-uWalkStoneBox.xy)/${ti.toFixed(2)}-.5; for(int k_=0;k_<4;k_++){ vec2 c_=floor(cell_)+vec2(k_-2*(k_/2),k_/2)+.5; vec4 st_=texture2D(uWalkStones,c_*${ti.toFixed(2)}/uWalkStoneBox.zw); if(st_.b>0.){ vec2 o_=root-uWalkStoneBox.xy-c_*${ti.toFixed(2)}-(st_.rg*2.-1.)*${fu.toFixed(2)}; float r_=st_.b*${uu.toFixed(2)}, d_=length(o_); if(d_<r_+.010)return; float p_=1.-smoothstep(r_,r_+.34,d_); nigh_=max(nigh_,1.-smoothstep(r_*1.3,r_+.34,d_)); if(p_>rock_){ rock_=p_; away_=o_/max(d_,1e-4); } } } }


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

  vec2 home_=vec2(.6436*root.x-.7654*(root.y+1.),.7654*root.x+.6436*(root.y+1.)); float bank_=max(${[cy,fy].map(({x:e,z:t})=>`min(min(home_.x-(${e[0].toFixed(2)}),${e[1].toFixed(2)}-home_.x),min(${t[1].toFixed(2)}-home_.y,home_.y-${(t[0]-.4).toFixed(2)}))`)});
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

  float a=${iu.toFixed(3)}+.42*sin(.21*root.x+.13*root.y)+.30*sin(.37*root.y-.16*root.x+1.7)+2.6*(h.z-.5)+.9*(gpNoise(root*.9+41.)-.5); vec2 own=vec2(cos(a),sin(a)), out_=from/max(length(from),.001), way=normalize(own+.22*out_*smoothstep(.0,.05,length(from))+.001);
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
`,my=`
varying vec3 vC; varying float vAcross;
void main(){
  gl_FragColor=vec4(vC*(1.-.10*smoothstep(-.35,.35,-vAcross)),1.);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}
`,dy=[],il=[],hy=(e,t)=>e.d<t.d?-1:e.d>t.d?1:0;function py(e,t,o,n,r){for(let a=0;a<e.length;a++){let{normal:i,constant:s}=e[a];if(!(i.x*(t+(i.x>0?wt+.35:-.35))+i.y*(i.y>0?r+.35:n)+i.z*(o+(i.z>0?wt+.35:-.35))+s>0))return!1}return!0}function vy(e,t){let o=e.image.width,n=e.image.data,r=Ra.fromHalfFloat,a=f=>Math.floor((t.x+(f+.5)/o*t.z)/wt),i=f=>Math.floor((t.y+(f+.5)/o*t.w)/wt),s=a(0),h=i(0),d=a(o-1)-s+1,v=i(o-1)-h+1,c=new Float64Array(d*v).fill(1/0),p=new Float64Array(d*v).fill(-1/0);for(let f=0;f<o;f++)for(let l=0;l<o;l++){let b=(f*o+l)*4,w=r(n[b]);if(r(n[b+1])<=0||w<.05)continue;let E=(a(l)-s)*v+i(f)-h;c[E]=Math.min(c[E],w),p[E]=Math.max(p[E],w)}return{a:s,c:h,w:d,h:v,low:c,high:p}}function xy(e,t,o,n,r){let{a,c:i,w:s,h,low:d,high:v}=n,c=o.at(-1).to,p=0,f=Math.max(a,Math.floor((e.x-c)/wt)),l=Math.min(a+s-1,Math.floor((e.x+c)/wt)),b=Math.max(i,Math.floor((e.z-c)/wt)),w=Math.min(i+h-1,Math.floor((e.z+c)/wt));for(let E=f;E<=l;E++)for(let x=b;x<=w;x++){let S=E*wt,y=x*wt,m=Math.max(S-e.x,0,e.x-S-wt),g=Math.max(y-e.z,0,e.z-y-wt);if(m*m+g*g>c*c*1.0001)continue;let M=(E-a)*h+x-i,_=d[M],k=v[M];if(k<_)continue;let z=Math.max(_-e.y,0,e.y-k),u=Math.sqrt(m*m+z*z+g*g);if(u>=c||t&&!py(t,S,y,_,k))continue;let L=dy[p]||={x:.5,z:.5,d:.5,level:0},T=0;for(;T<o.length&&!(u<o[T].to);)T++;L.x=S,L.z=y,L.d=u,L.level=T,il[p++]=L}il.length=p,il.sort(hy);for(let E=0;E<p;E++)r(il[E]);return p}var gy=(e,{from:t,to:o})=>{let n=Math.max(t,.4*o),r=Math.min(1,Math.max(0,(e-n)/(.99*o-n)));return r*r*(3-2*r)};function yy(e,t,o){let n=new Uint8Array(e.w*e.h),{width:r,height:a,data:i}=t?.image||{};if(!i||!o)return n;for(let s=0,h=2;s<a;s++)for(let d=0;d<r;d++,h+=4){let v=(i[h]/255-.5)*2*ru;if(v<-T2||v>.06)continue;let c=Math.floor((o.x+(d+.5)/r*o.z)/wt)-e.a,p=Math.floor((o.y+(s+.5)/a*o.w)/wt)-e.c;c>=0&&p>=0&&c<e.w&&p<e.h&&(n[c*e.h+p]=1)}return n}function R2(e,t,o,n){t.uTurf.value=o;let r=ly(e),a=new cr,i=new Le,s=new Vt,h=new Me;a.name="fine_turf";let d=new Et({side:ut,defines:{SHADE_AT_POINTS:1,LOW_FROM:k2,LOW_MOST:go[e].toFixed(1),LOW_NEAR:go.near.toFixed(1),LOW_FAR:go.far.toFixed(1),EDGE_IN:T2.toFixed(2),TURF_FALL:L2[e].toFixed(3),DAY_REACH:e==="phone"?".55":".68",...e==="phone"?{EASED:1}:{}},vertexShader:Vn+gn+Zs+sl()+Qn+nh+Ri+uy,fragmentShader:my,uniforms:{...t,uMost:{value:Mc[e]},uReach:{value:r.at(-1).to},uFull:{value:Sc[e]},uPx:{value:.001}}});d.name="fine turf";let v=vy(o,n),c=(y,m)=>(Math.round(y/wt)-v.a)*v.h+Math.round(m/wt)-v.c,p=yy(v,t.uTread?.value,t.uTreadFrame?.value),f=p.reduce((y,m)=>y+m,0),l=[...r,{from:0,to:go.far,pairs:e==="phone"?2:3,blades:go[e]}].map((y,m)=>{let g=new Jf,M=m<r.length?r[m+1]:null,_=y.pairs+(M&&M.pairs<y.pairs?10*M.pairs:0),k=[],z=[],u=Math.ceil(y.blades/Mr)*Math.ceil(Math.PI*((y.to/wt+1.5)**2-Math.max(0,y.from/wt-1)**2))+(m<r.length?0:f*z2(go.far,e));for(let R=0,A=0;R<Mr;R++,A+=y.pairs*2)for(let D=0;D<y.pairs;D++)k.push(D,-1,_,D,1,_),D&&(z.push(A+D*2-2,A+D*2-1,A+D*2),D<y.pairs-1&&z.push(A+D*2-1,A+D*2+1,A+D*2));g.setAttribute("position",new vt(k,3)),g.setIndex(z);let L=new $f(new Float32Array(u*4),4);L.setUsage(Ps),g.setAttribute("aSquare",L),g.instanceCount=0;let T=new Ae(g,d);return T.name="fine_turf",T.frustumCulled=T.castShadow=T.matrixAutoUpdate=!1,T.raycast=()=>{},T.renderOrder=-1,T.layers.set(M2),a.add(T),{m:T,g,squares:L,most:u,count:0}}),b=()=>{for(let y of l)y.m.visible=y.count>0,y.g.instanceCount=y.count,y.count&&(y.squares.clearUpdateRanges(),y.squares.addUpdateRange(0,y.count*4),y.squares.needsUpdate=!0)},w=({x:y,z:m,d:g,level:M})=>{let _=l[M],k=Math.sin(y*12.9898+m*78.233)*43758.5453,z=_.squares.array,u=.99*gy(g,r[M]);for(let T=0,R=Math.min(sy(g,r[M],e),_.most-_.count);T<R;T++){let A=_.count++*4;z[A]=y,z[A+1]=m,z[A+2]=k-Math.floor(k),z[A+3]=T*Mr+u}let L=p[c(y,m)];if(L||g<go.far){let T=l.at(-1),R=T.squares.array,A=Math.max(g<go.far?iy(g,e):0,L?z2(g,e):0);for(let D=0,B=Math.min(A,T.most-T.count);D<B;D++){let O=T.count++*4;R[O]=y,R[O+1]=m,R[O+2]=k-Math.floor(k),R[O+3]=k2+D*Mr}}},E=new Map,x=(y,m)=>{let g=c(y,m),M=E.get(g);return M||E.set(g,M=new et(new j(y-.35,v.low[g]-.05,m-.35),new j(y+wt+.35,v.high[g]+.5,m+wt+.35))),M},S={group:a,levels:r,material:d,on:!0,squares:0,update(y,m){if(a.visible=S.on&&y.position.y<24,!!a.visible){y.layers.enable(M2),y.updateMatrixWorld(),s.setFromProjectionMatrix(i.multiplyMatrices(y.projectionMatrix,y.matrixWorldInverse)),m.getDrawingBufferSize(h),d.uniforms.uPx.value=2/(y.projectionMatrix.elements[5]*h.y);for(let g of l)g.count=0;S.squares=xy(y.position,s.planes,r,v,w),b()}},cut(y){if(!y||!a.visible)return;let m=NaN,g=NaN,M=!1;S.squares=0;for(let _ of l){let k=_.squares.array,z=0;m=NaN;for(let u=0;u<_.count;u++){let L=u*4;(k[L]!==m||k[L+1]!==g)&&(m=k[L],g=k[L+1],M=y.hides(x(m,g)),!M&&_!==l.at(-1)&&S.squares++),!M&&(z!==u&&k.copyWithin(z*4,L,L+4),z++)}_.count=z}b()}};return S}function wy(e){let t={},o=[];for(let[n,[r,a,i]]of Object.entries(Cp)){let s=r*a,h=i==="b",d=new Uint8Array((h?e.nb:e.nv)*s);o.push({name:n,dst:d,stride:s,blade:h}),t[n]=d.buffer}return{views:t,put(n,r){let a=e.segments[n];for(let{name:i,dst:s,stride:h,blade:d}of o)s.set(new Uint8Array(r[i]),(d?a.b0:a.v0)*h)}}}var D2=e=>e&&{rans:e.rans.slice(),bits:e.bits.slice()};async function by(e,t,{workerUrl:o,workers:n=4,twins:r=!1}={}){let a=Pp(e),i=a.segments,s=Math.min(i.length,n),h=wy(a),d=async()=>{let p=Wp(fc(a,e));for(let[f,l]of i.entries()){await new Promise(E=>setTimeout(E,0));let{a:b,b:w}=cc(a,e,t,l);h.put(f,Op(p,a.params,l,b,w,r))}return{header:a,views:h.views}};if(!o||s<1||typeof Worker>"u")return d();let v=[],c;try{await new Promise((p,f)=>{let l=0,b=0;c=ri(15,()=>f(new Error("the workers say nothing")));let w=E=>{if(l>=i.length)return;let x=l++,{a:S,b:y}=cc(a,e,t,i[x]),m={i:x,seg:i[x],params:a.params,twins:r,a:D2(S),b:D2(y)};E.tables||(m.tables=fc(a,e).slice(),E.tables=!0),E.postMessage(m,[m.a.rans.buffer,m.a.bits.buffer,...m.b?[m.b.rans.buffer,m.b.bits.buffer]:[],...m.tables?[m.tables.buffer]:[]])};for(let E=0;E<s;E++){let x=new Worker(o,{type:"module"});x.onmessage=({data:S})=>{if(c.heard(),S.error){f(new Error("meadow worker: "+S.error));return}try{h.put(S.i,S.views)}catch(y){f(y);return}++b===i.length?p():w(x)},x.onerror=S=>f(S.error||new Error("meadow worker: "+(S.message||"failed to start"))),v.push(x),w(x)}})}catch(p){return console.warn("meadow: decoding on the main thread ("+p.message+")"),d()}finally{c?.end();for(let p of v)p.terminate()}return{header:a,views:h.views}}var ll=class{constructor(t,o){this.name=lc,this.parser=t,this.opts=o,this.decoded=null,this.ms=0}loadBufferView(t){let o=this.parser.json.bufferViews[t].extensions?.[lc];return o?(this.decoded||(this.decoded=this.parser.getDependency("buffer",o.buffer).then(n=>{let r=performance.now();return by(n,this.opts.rest,this.opts).then(a=>(this.ms=performance.now()-r,a))})),this.decoded.then(n=>n.views[o.stream])):null}};var tr=e=>+(e/1048576).toFixed(1),cl="isola-visit";function B2(e){let t=e.isInterleavedBufferAttribute?e.data:e;return t.array?t.array.BYTES_PER_ELEMENT:t.userData&&t.userData.bpe||(e.normalized?2:4)}function _y(e){let t=new Set,o=0,n={};return e.traverse(r=>{if(!r.isMesh||!r.geometry)return;let a=r.geometry,i=0;for(let h of Object.values(a.attributes)){let d=h.isInterleavedBufferAttribute?h.data:h;t.has(d)||(t.add(d),i+=(h.isInterleavedBufferAttribute?d.stride*d.count:h.count*h.itemSize)*B2(h))}a.index&&!t.has(a.index)&&(t.add(a.index),i+=a.index.count*B2(a.index)),o+=i;let s=r.name.replace(/_c\d+(_c\d+)?$/,"")||r.material&&r.material.name||"?";n[s]=(n[s]||0)+i}),{bytes:o,by:n}}function Sy(e,t=[]){let o=new Set,n=0,r=[],a=i=>{if(!i||!i.isTexture||i.isRenderTargetTexture||o.has(i)||!i.image)return;o.add(i);let s=i.image,h=s.width||0,d=s.height||0;if(!h||!d)return;let v=h*d*(i.isCompressedTexture?1:4)*(i.generateMipmaps||i.isCompressedTexture&&i.mipmaps&&i.mipmaps.length>1?4/3:1);n+=v,r.push({name:i.name||(s.src||"").split("/").pop().replace(/\?.*$/,"")||"unnamed",w:h,h:d,mb:tr(v)})};e.traverse(i=>{let s=i.material?[].concat(i.material):[];for(let h of s){for(let d of["map","alphaMap","emissiveMap","normalMap","roughnessMap"])a(h[d]);if(h.uniforms)for(let d of Object.values(h.uniforms))a(d&&d.value)}});for(let i of t)a(i);return r.sort((i,s)=>s.mb-i.mb),{bytes:n,list:r}}function N2(e){let{renderer:t,scene:o}=e,n=[],r=!1,a=null;try{let d=localStorage.getItem(cl);(d==="loading"||d==="ready")&&(a="died while "+d),localStorage.setItem(cl,"loading")}catch{}addEventListener("pagehide",()=>{try{localStorage.setItem(cl,"left")}catch{}});let i=null,s=-1e9,h=(d=!0)=>{let v=performance.now();(d||!i||v-s>1e4)&&(i={geo:_y(o),tex:Sy(o,e.extraTextures||[])},s=v);let{geo:c,tex:p}=i,f=(e.targets?e.targets():[]).map(m=>({...m,mb:tr(m.w*m.h*m.bpp)})),l=+f.reduce((m,g)=>m+g.mb,0).toFixed(1),b=n.slice().sort((m,g)=>m-g),w=b.length?{median:+b[b.length>>1].toFixed(1),p90:+b[Math.floor(b.length*.9)].toFixed(1),n:b.length}:null,E=performance.memory?tr(performance.memory.usedJSHeapSize):null,x=e.load?e.load():{},S=m=>x[m]===void 0?null:Math.round(x[m]-x.t0),y=t.domElement;return{build:e.build,ua:navigator.userAgent,tier:e.tier?e.tier():null,dpr:+t.getPixelRatio().toFixed(2),canvas:[y.width,y.height],css:[innerWidth,innerHeight],geometryMB:tr(c.bytes),geometryBy:Object.fromEntries(Object.entries(c.by).sort((m,g)=>g[1]-m[1]).slice(0,12).map(([m,g])=>[m,tr(g)])),texturesMB:tr(p.bytes),textures:p.list.slice(0,12),targetsMB:l,targets:f,totalMB:+(tr(c.bytes)+tr(p.bytes)+l+(E||0)).toFixed(0),heapMB:E,frame:w,programs:(t.info.programs||[]).length,load:{fetched:S("fetched"),parsed:S("parsed"),meadow:S("meadow"),visited:S("visited"),ready:S("ready"),meadowFetched:S("meadowFetched"),meadowReady:S("meadowReady")},ready:r,lastVisit:a}};return window.STATS=()=>h(!0),e.overlay&&Re(()=>import("./stats-overlay-NGD5EA46.js"),"the numbers").then(({drawStats:d})=>d(h)),{frame(d){d>0&&d<500&&(n.push(d),n.length>240&&n.shift())},ready(){r=!0;try{localStorage.setItem(cl,"ready")}catch{}},snapshot:h}}var wa=.3,Ey=.03,My=16,H2=1.1,ky=6.5,W2=.35,zy=.25,Ly=.3,Ty=.7,O2=.7,C2=1.3,Ay=1.5,kc=.25,Ry=[2,3],Dy=.1,P2=.62,By=4;function F2({camera:e,grid:t,eye:o=1.8,pad:n=Ty}){let r={grid:t,boxes:[],lines:[],trunk:null,eye:o,pad:n,room:1,close:!1,hold:!1,rise:0,slope:0,stood:0,left:NaN,since:9};function a(m){let M=m.geometry.attributes.position;m.updateWorldMatrix(!0,!1);let _=new j,k=new et().setFromObject(m),z={N:112,x0:k.min.x,z0:k.min.z,cw:(k.max.x-k.min.x)/112,ch:(k.max.z-k.min.z)/112,h:new Float32Array(12544).fill(-1e9)};for(let u=0;u<M.count;u++){_.fromBufferAttribute(M,u).applyMatrix4(m.matrixWorld);let L=Math.min(111,Math.max(0,Math.floor((_.x-z.x0)/z.cw))),R=Math.min(111,Math.max(0,Math.floor((_.z-z.z0)/z.ch)))*112+L;_.y>z.h[R]&&(z.h[R]=_.y)}for(let u=0;u<6;u++){let L=z.h.slice();for(let T=0;T<112;T++)for(let R=0;R<112;R++){let A=T*112+R;if(L[A]>-1e8)continue;let D=-1e9;for(let[B,O]of[[1,0],[-1,0],[0,1],[0,-1]]){let P=R+B,W=T+O;if(P<0||W<0||P>=112||W>=112)continue;let C=L[W*112+P];C>D&&(D=C)}D>-1e8&&(z.h[A]=D)}}for(let u=0;u<12544;u++)z.h[u]<-1e8&&(z.h[u]=0);r.grid=z}function i(m,g){let M=r.grid;if(!M)return 0;let _=(m-M.x0)/M.cw-.5,k=(g-M.z0)/M.ch-.5;if(_<-1||k<-1||_>M.N||k>M.N)return 0;let z=Math.min(M.N-2,Math.max(0,Math.floor(_))),u=Math.min(M.N-2,Math.max(0,Math.floor(k))),L=Math.min(1,Math.max(0,_-z)),T=Math.min(1,Math.max(0,k-u)),R=M.h,A=M.N,D=R[u*A+z]*(1-L)+R[u*A+z+1]*L,B=R[(u+1)*A+z]*(1-L)+R[(u+1)*A+z+1]*L;return D*(1-T)+B*T}let s=new j,h=new j;function d(m,g,M){m.updateWorldMatrix(!0,!1),m.geometry.computeBoundingBox();let _=new j;m.matrixWorld.decompose(new j,new Ft,_);let k=m.geometry.boundingBox.clone();k.min.x-=g/_.x,k.max.x+=g/_.x,k.min.y-=g/_.y,k.max.y+=g/_.y,k.min.z-=g/_.z,k.max.z+=g/_.z,r.boxes.push({mat:m.matrixWorld.clone(),inv:m.matrixWorld.clone().invert(),bb:k,tag:M})}function v(m,g,M=[]){m.updateWorldMatrix(!0,!1);let _=m.geometry.attributes.position,k=new j,z=[],u=0,L=0,T=-1e9;for(let U=0;U<_.count;U+=Math.max(1,Math.floor(_.count/2e3)))k.fromBufferAttribute(_,U).applyMatrix4(m.matrixWorld),z.push([k.x,k.z]),u+=k.x,L+=k.z,T=Math.max(T,k.y);u/=z.length,L/=z.length;let R=0,A=0,D=0;for(let[U,$]of z)R+=(U-u)**2,A+=(U-u)*($-L),D+=($-L)**2;let B=.5*Math.atan2(2*A,R-D),O=Math.cos(B),P=Math.sin(B),W=1e9,C=-1e9;for(let[U,$]of z){let V=(U-u)*O+($-L)*P;W=Math.min(W,V),C=Math.max(C,V)}r.lines.push({ax:u+O*W,az:L+P*W,bx:u+O*C,bz:L+P*C,r:g,top:T+g,gaps:M.map(([U,$])=>(U-u)*O+($-L)*P-W),long:C-W})}let c={r:0,slope:0,to:0};function p(m,g){let M=1e9;for(let z of m.gaps)Math.abs(z-g)<Math.abs(M)&&(M=z-g);let _=Math.abs(M),k=Math.min(1,Math.max(0,(_-Dy)/P2));return c.r=m.r*k*k*(3-2*k),c.slope=m.r*6*k*(1-k)/P2,c.to=_>1e8||_<.02?0:Math.sign(M),c}function f(m,g){let M=m.dot(g);M<0&&m.addScaledVector(g,-M)}function l(m){let g=1e9;for(let _ of r.boxes)g=Math.min(g,_.bb.clampPoint(s.copy(m).applyMatrix4(_.inv),s).applyMatrix4(_.mat).distanceTo(m));for(let _ of r.lines){let k=_.bx-_.ax,z=_.bz-_.az,u=Math.min(1,Math.max(0,((m.x-_.ax)*k+(m.z-_.az)*z)/(k*k+z*z||1)));g=Math.min(g,Math.hypot(Math.max(0,Math.hypot(m.x-_.ax-u*k,m.z-_.az-u*z)-_.r),Math.max(0,m.y-_.top)))}let M=r.trunk;return M&&(g=Math.min(g,Math.hypot(Math.max(0,Math.hypot(m.x-M.x,m.z-M.z)-M.r),Math.max(0,m.y-M.top)))),g}function b(m,g,M){if(!M)for(let k of r.boxes){if(s.copy(m).applyMatrix4(k.inv),!k.bb.containsPoint(s))continue;let z=[s.x-k.bb.min.x,k.bb.max.x-s.x,1/0,k.bb.max.y-s.y,s.z-k.bb.min.z,k.bb.max.z-s.z],u=0;for(let L=1;L<6;L++)z[L]<z[u]&&(u=L);u===0?s.x=k.bb.min.x:u===1?s.x=k.bb.max.x:u===3?s.y=k.bb.max.y:u===4?s.z=k.bb.min.z:s.z=k.bb.max.z,m.copy(s.applyMatrix4(k.mat)),g&&(h.set(u===0?-1:u===1?1:0,u===3?1:0,u===4?-1:u===5?1:0).transformDirection(k.mat),f(g,h))}for(let k of r.lines){if(m.y>k.top)continue;let z=k.bx-k.ax,u=k.bz-k.az,L=z*z+u*u||1,T=Math.min(1,Math.max(0,((m.x-k.ax)*z+(m.z-k.az)*u)/L)),R=m.x-(k.ax+T*z),A=m.z-(k.az+T*u),D=Math.hypot(R,A),B=k.gaps?.length?p(k,T*k.long):(c.r=k.r,c.slope=c.to=0,c);if(D<B.r){let O=B.r/Math.max(D,1e-4);if(m.x=k.ax+T*z+R*O,m.z=k.az+T*u+A*O,g&&D>1e-4){let P=z/k.long*B.to,W=u/k.long*B.to,C=1/Math.hypot(1,B.slope),U=Math.min(0,g.x*R/D+g.z*A/D);f(g,h.set((R/D+P*B.slope)*C,0,(A/D+W*B.slope)*C)),g.x-=P*U*.8,g.z-=W*U*.8}}}let _=r.trunk;if(_&&m.y<_.top){let k=m.x-_.x,z=m.z-_.z,u=Math.hypot(k,z);if(u<_.r){let L=_.r/Math.max(u,1e-4);m.x=_.x+k*L,m.z=_.z+z*L,g&&u>1e-4&&f(g,h.set(k/u,0,z/u))}}}let w=new j;function E(m,g=!1,M=1/60){let _=e.position,k=Math.hypot(m.x,m.z);if(k<1e-6)return;let z=k*wa,u=m.x/k,L=m.z/k,T=Math.max(1,Math.ceil(z/.2)),R=0;for(let P=1;P<=T&&!R;P++){let W=z*P/T;w.set(_.x+u*W,_.y,_.z+L*W),b(w,null,g),Math.abs(w.x-_.x-u*W)+Math.abs(w.z-_.z-L*W)>1e-5&&(R=W)}if(!R)return;if(R<z){let P=w.x,W=w.z;w.set(_.x+m.x*wa,_.y,_.z+m.z*wa),b(w,null,g),(w.x-_.x)*u+(w.z-_.z)*L>(P-_.x)*u+(W-_.z)*L+.01&&w.set(P,_.y,W)}let A=w.x-_.x,D=w.z-_.z,B=Math.hypot(A,D);if(B>1e-9){let P=(B+Ey)/B;A*=P,D*=P}if(Math.hypot(A,D)/wa<k){let P=1-Math.exp(-My*M);m.x+=(A/wa-m.x)*P,m.z+=(D/wa-m.z)*P}}function x(m,g=!1,M=1/60){let _=e.position;if(b(_,m,g),g){let D=y(_.x,_.z)+r.eye,B=D-r.stood,O=M>0&&Math.abs(B)<.5;r.slope=O?r.slope+(B/M-r.slope)*(1-Math.exp(-12*M)):0,r.rise=O&&Number.isFinite(r.left)?(_.y-r.left)/M-r.slope:0,r.stood=D,r.left=_.y,r.since=0;return}let k=l(_);r.close=k<Ry[r.close?1:0];let z=r.close?Math.min(e.near,kc):r.was&&!r.hold?Ay:e.near;r.was=r.close,z!==e.near&&(e.near=z,e.updateProjectionMatrix());let u=Math.max(0,i(_.x,_.z))+r.eye;if(!m){_.y<u&&(_.y=u),r.stood=NaN;return}let L=y(_.x,_.z)+r.eye,T=_.y-L,R=m.y>Math.max(zy,Ly*Math.hypot(m.x,m.z)),A=L-r.stood;if(r.stood=L,M>0&&(r.slope+=((Math.abs(A)<.5?A/M:0)-r.slope)*(1-Math.exp(-12*M))),!R&&T<H2&&M>0){let D=Math.abs(A)<.5&&Math.abs(_.y-m.y*M-r.left)<.005,B=(D?r.left-L:T-Math.min(0,m.y)*M)+r.slope*M,O=D?r.rise:Math.min(0,m.y),P=ky*(.4+.6*Math.min(1,(r.since+=M)/.7)**2),W=Math.exp(-P*M),C=O+P*B,U=(B+C*M)*W;r.rise=(O-P*C*M)*W,_.y=L+U,r.left=_.y,m.y<0&&(m.y=0)}else r.rise=0,r.left=NaN;_.y<u-W2&&(_.y=u-W2,m.y<0&&(m.y=0),r.rise<0&&(r.rise=0)),m.y<0&&!(T<H2)&&(m.y=Math.max(m.y,-By*(_.y-u)))}let S=[...Array(6)].map((m,g)=>[.7*Math.cos(g*Math.PI/3),.7*Math.sin(g*Math.PI/3)]);function y(m,g){let M=2*Math.max(0,i(m,g));for(let[_,k]of S)M+=Math.max(0,i(m+_,g+k));return M/(S.length+2)}return{COLLIDE:r,solid:l,groundY:i,level:y,pushOut:b,brake:E,registerBox:d,registerLine:v,buildGroundGrid:a,collideCamera:x}}function Ny(e,t){e?.addEventListener("animationend",o=>{o.animationName==="tip-fade"&&e.classList.add("gone")}),t?.addEventListener?.("change",()=>{t.matches&&e?.classList.remove("gone")})}var Hy=[[0,1],[3,1],[5,1],[7,.8],[9,.6],[11,.4],[13,.2]],Wy=[...Array(8)].map((e,t)=>[Math.cos(t*Math.PI/4),Math.sin(t*Math.PI/4)]);function Py(e,t,o){let n=0;for(let[r,a]of Hy){if(a<=n)break;for(let[i,s]of Wy){let h=Math.min(1,Math.max(0,(e(t+r*i,o+r*s)+.1)/.25));if(n=Math.max(n,a*h*h*(3-2*h)),!r)break}}return n}function Oy(){let t=0,o=0,n=!1;return(r,a,i,s)=>{if(r)return n=!0,t=o=0,i;let h=i-a;if(n&&(n=!1,t=h>0&&h<.6?h:0,o=0,t))return i-t;if(!(t>.001))return t=0,i;let d=o+6*t,v=Math.exp(-6*s),c=(t+d*s)*v;return o=(o-6*d*s)*v,t=Math.max(0,Math.min(c,h)),i-t}}var I2={go:7.2,stop:10};function q2({camera:e,controls:t,canvas:o,hud:n,stickEl:r,collideCamera:a,brake:i=()=>{},fov0:s,touchFirst:h,onHeroKey:d,groundY:v=null,locked:c=()=>!1}){let p=n,f=0,l={on:!0,vel:new j,goal:new j,yaw:0,pitch:0,roll:0,lookX:0,lookY:0,drag:!1,lastX:0,lastY:0,fov0:s,push:{f:0,r:0}};function b(){let P=new j;e.getWorldDirection(P),l.pitch=Math.asin(wo.clamp(P.y,-1,1)),l.yaw=Math.atan2(-P.x,-P.z),l.roll=0,l.vel.set(0,0,0),l.goal.set(0,0,0),l.lookX=l.lookY=0}let w={f:0,r:0},E=!1;function x(){document.body.classList.contains("touch")||(document.body.classList.add("touch"),E=!0,p.setAttribute("aria-label","Drag to look around. Use the stick to move."),Ny(document.getElementById?.("turn"),globalThis.matchMedia?.("(orientation: landscape)")))}let S=P=>{P.pointerId===l.dragId&&(l.drag=!1,document.body.classList.remove("dragging"))};o.addEventListener("pointerdown",P=>{if(!(c()||!l.on||P.button>1)&&(P.pointerType==="touch"&&x(),!l.drag)){l.drag=!0,l.dragId=P.pointerId,l.lastX=P.clientX,l.lastY=P.clientY,document.body.classList.add("dragging");try{o.setPointerCapture(P.pointerId)}catch{}}}),addEventListener("pointermove",P=>{if(c()||!l.on||!l.drag||P.pointerId!==l.dragId)return;let W=P.pointerType==="touch"?.003:.0016,C=U=>Math.max(-150,Math.min(150,U));l.lookX-=C(P.clientX-l.lastX)*W,l.lookY-=C(P.clientY-l.lastY)*W,l.lastX=P.clientX,l.lastY=P.clientY}),addEventListener("pointerup",S),addEventListener("pointercancel",S),o.addEventListener("lostpointercapture",S),o.addEventListener("contextmenu",P=>{P.preventDefault(),l.drag&&S({pointerId:l.dragId})});let y=r.querySelector(".knob"),m={id:-1,cx:0,cy:0,R:40};function g(P){let W=P.clientX-m.cx,C=P.clientY-m.cy,U=Math.hypot(W,C),$=Math.min(U/m.R,1),V=U>0?W/U:0,H=U>0?C/U:0,N=$<.12?0:($-.12)/.88;w.r=V*N,w.f=-H*N,y.style.transform=`translate(${(V*$*m.R).toFixed(1)}px, ${(H*$*m.R).toFixed(1)}px)`}function M(P){P&&P.pointerId!==m.id||(m.id=-1,w.f=w.r=0,r.classList.remove("live"),y.style.transform="")}r.addEventListener("pointerdown",P=>{if(c()||m.id>=0)return;x();let W=r.getBoundingClientRect();m.cx=W.left+W.width/2,m.cy=W.top+W.height/2,m.id=P.pointerId,r.classList.add("live");try{r.setPointerCapture(P.pointerId)}catch{}g(P),P.preventDefault()}),r.addEventListener("pointermove",P=>{P.pointerId===m.id&&g(P)}),r.addEventListener("pointerup",M),r.addEventListener("pointercancel",M),r.addEventListener("lostpointercapture",M),h&&x();let _=Oy();function k(P){if(c())return;let C=P>0&&Math.abs(l.lookX)+Math.abs(l.lookY)<1e-7&&!O()?1:1-Math.exp(-P*14),U=l.lookX*C,$=l.lookY*C;l.lookX-=U,l.lookY-=$,l.yaw+=U,l.pitch=wo.clamp(l.pitch+$,-1.25,1.25);let V=l.yaw,H=l.pitch,N=Math.cos(H);l.push.f=(L.w?1:0)-(L.s?1:0)+w.f,l.push.r=(L.d?1:0)-(L.a?1:0)+w.r;let I=l.ground,Z=I&&I.update(e.position,P),re=!!(Z&&Z.walk),ee=re?R.set(-Math.sin(V),0,-Math.cos(V)):R.set(-Math.sin(V)*N,Math.sin(H),-Math.cos(V)*N),ne=A.set(Math.cos(V),0,-Math.sin(V)),Y=D.set(0,0,0);L.w&&Y.add(ee),L.s&&Y.sub(ee),L.d&&Y.add(ne),L.a&&Y.sub(ne),(w.f||w.r)&&Y.addScaledVector(ee,w.f).addScaledVector(ne,w.r);let J=Y.lengthSq()>0,le=v?Math.max(0,v(e.position.x,e.position.z)):0,Q=v?Py(v,e.position.x,e.position.z)*(1-Math.min(1,Math.max(0,(e.position.y-le-6)/14))):0,oe=Z?Z.speed:18,te=oe+(Math.min(oe,9)-oe)*Q;if(J){let pe=Y.length();Y.multiplyScalar(te*Math.min(pe,1)/pe)}let X=J?I2.go:I2.stop;J&&(f+=P,f>=.65&&p.classList.add("used"));let ie=!I?.guiding;if(l.goal.lerp(Y,1-Math.exp(-P*X)),ie&&i(l.goal,re,1/0),l.vel.lerp(l.goal,1-Math.exp(-P*X)),ie&&i(l.vel,re,P),!J&&l.vel.lengthSq()<1e-4&&l.goal.lengthSq()<1e-4&&(l.vel.set(0,0,0),l.goal.set(0,0,0)),e.position.addScaledVector(l.vel,P),re)I.constrain(e.position,l.vel,P);else{e.position.y<1.2&&(e.position.y=1.2,l.vel.y<0&&(l.vel.y=0));let pe=e.position.x-14.5,me=e.position.z,K=Math.hypot(pe,me);K>300&&(e.position.x=14.5+pe*300/K,e.position.z=me*300/K)}l.roll=0,e.rotation.set(H,V,0,"YXZ");let he=e.position.y;I?.guiding||a(l.vel,re,P),e.position.y=_(re,he,e.position.y,P),t.target.copy(e.position).addScaledVector(ee,60)}let z=new Set(["w","a","s","d"]);function u(P){return P instanceof Element&&!!P.closest('input, select, textarea, [contenteditable="true"]')}addEventListener("keydown",P=>{if(c()||P.repeat||P.isComposing||P.metaKey||P.ctrlKey||P.altKey||u(P.target))return;let W=P.key.toLowerCase();if(W==="h"){l.ground?.guiding||d();return}z.has(W)&&(L[W]=!0,p.querySelector(`[data-key="${W}"]`).classList.add("held"),P.preventDefault())}),addEventListener("keyup",P=>{let W=P.key.toLowerCase();z.has(W)&&(L[W]=!1,p.querySelector(`[data-key="${W}"]`).classList.remove("held"))});let L={w:!1,a:!1,s:!1,d:!1};function T(){for(let P in L)L[P]=!1;p.querySelectorAll(".held").forEach(P=>P.classList.remove("held")),l.drag=!1,document.body.classList.remove("dragging"),l.lookX=l.lookY=0,l.vel.set(0,0,0),l.goal.set(0,0,0),M()}addEventListener("blur",T),addEventListener("focusin",P=>{u(P.target)&&T()}),addEventListener("visibilitychange",()=>{document.hidden&&T()});let R=new j,A=new j,D=new j;function B(P){if(c()||!(L.w||L.a||L.s||L.d)||(e.getWorldDirection(R),R.y=0,R.lengthSq()<1e-6))return;R.normalize(),A.set(-R.z,0,R.x);let W=Math.max(t.getDistance(),8)*.2*P;D.set(0,0,0),L.w&&D.addScaledVector(R,W),L.s&&D.addScaledVector(R,-W),L.d&&D.addScaledVector(A,W),L.a&&D.addScaledVector(A,-W),e.position.add(D),t.target.add(D);let C=t.target.x-14.5,U=t.target.z,$=Math.hypot(C,U);if($>260){let V=260/$,H=new j(C*(V-1),0,U*(V-1));t.target.add(H),e.position.add(H)}}function O(){return L.w||L.a||L.s||L.d||!!(w.f||w.r)||l.drag||l.vel.lengthSq()>1e-4||l.goal.lengthSq()>1e-4||Math.abs(l.lookX)+Math.abs(l.lookY)>1e-4}return{FLY:l,MOVE:w,KEYS:L,syncFromCamera:b,fly:k,walk:B,releaseMovement:T,enableTouch:x,active:O,get touchActive(){return E}}}function G2({renderer:e,q:t,touchFirst:o,dev:n,knobs:r,mirrorTarget:a,onDprChange:i,light:s=!1,hooks:h={}}){let d=o||t.get("tier")==="phone"||s;d&&(r.shadow=2048),n&&t.get("shadow")&&(r.shadow=+t.get("shadow"));let v=A=>Math.min(A,s?1:d?1.5:2),c=v(devicePixelRatio),p=()=>t.get("dpr")?Math.max(.5,Math.min(+t.get("dpr")||c,c)):c,f=p(),l=d?2e6:42e5,b=A=>{let D=innerWidth*innerHeight*A*A;return D>l?A*Math.sqrt(l/D):A},w={on:!t.has("capture")&&t.get("tier")!=="full"&&!t.get("dpr"),readyAt:0,t0:performance.now(),dts:[],span:0,period:1/0,late:0,calm:0,lastDown:0,lastStepUp:0,step:0,applied:[],undo:[],ups:[],ladder:d?[{dpr:1.25},{dpr:1},{kuwHalf:!0},{shadow:1024},{shadowHold:!0}]:[{dpr:1.5},{dpr:1.25},{mirror:256},{shadow:2048},{shadow:1024},{mirrorHalf:!0},{samples:0},{bladeNear:.5},{dpr:1}]},E=1/0;function x(){e.setDrawingBufferSize(innerWidth,innerHeight,b(f)),i()}function S(A){f=A,x()}let y,m=!1;function g(){clearTimeout(y),m=!1,y=setTimeout(()=>{m=innerWidth>0&&innerHeight>0},100)}function M(){return m?(m=!1,x(),!0):!1}function _(){typeof matchMedia=="function"&&matchMedia(`(resolution: ${devicePixelRatio}dppx)`).addEventListener("change",()=>{c=v(devicePixelRatio),f=Math.min(p(),E),g(),_()},{once:!0})}_();function k(A){let D=[];if(A.dpr!==void 0){if(A.dpr>=f)return null;let B=E;E=A.dpr,S(Math.min(f,E)),D.push(()=>{E=B,S(Math.min(p(),E))})}if(A.mirror){let B=a();if(!B)return null;let O=B.width;B.setSize(A.mirror,A.mirror),D.push(()=>B.setSize(O,O))}if(A.shadow){let B=r.shadow;r.shadow=Math.min(r.shadow||4096,A.shadow),D.push(()=>{r.shadow=B})}if(A.mirrorHalf){let B=r.mirrorHalf;r.mirrorHalf=!0,D.push(()=>{r.mirrorHalf=B})}if(A.shadowHold){let B=r.shadowHold;r.shadowHold=!0,D.push(()=>{r.shadowHold=B})}if(A.kuwHalf&&h.kuwHalf){let B=h.kuwHalf(!0);D.push(()=>h.kuwHalf(B))}if(A.samples!==void 0&&h.samples){let B=h.samples(A.samples);D.push(()=>h.samples(B))}if(A.bladeNear!==void 0&&h.bladeNear){let B=h.bladeNear(A.bladeNear);D.push(()=>h.bladeNear(B))}return w.applied.push(A),console.info("tier: "+JSON.stringify(A)+" (late frames)"),()=>{for(let B of D)B();w.applied.splice(w.applied.lastIndexOf(A),1),console.info("tier: back from "+JSON.stringify(A))}}let z=2e3,u=1e4;function L(A){return A.sort((D,B)=>D-B),A[Math.floor(A.length*.1)]}if(w.on&&typeof requestAnimationFrame=="function"){let A=[],D=0,B=performance.now(),O=P=>{let W=P-B;B=P,W>0&&W<200&&(A.push(W),D+=W),D>=z&&A.length>=30&&(w.period=Math.min(w.period,L(A)),A.length=0,D=0),!w.readyAt&&performance.now()-w.t0<6e4&&requestAnimationFrame(O)};requestAnimationFrame(P=>{B=P,requestAnimationFrame(O)})}function T(A,D,B=20){if(A>=200||(w.dts.push(A),w.span+=A,w.span<z||w.dts.length<30))return;let O=w.dts;w.dts=[],w.span=0,w.period=Math.min(w.period,L(O));let P=Math.max(1.5*w.period,B),W=0;for(let U of O)U>P&&W++;if(w.late=W/O.length,w.late>.2){if(w.calm=0,D-w.lastDown<4e3&&w.lastStepUp<w.lastDown)return;for(;w.step<w.ladder.length;){let U=w.step++,$=k(w.ladder[U]);if($){w.undo.push({i:U,undo:$}),w.lastDown=D;break}}return}w.calm=w.late<.02?w.calm+z:0;let C=w.undo[w.undo.length-1];w.calm<u||!C||(w.ups[C.i]||0)>=2||(w.undo.pop(),C.undo(),w.step=C.i,w.ups[C.i]=(w.ups[C.i]||0)+1,w.calm=0,w.lastStepUp=D)}return{memory:d,light:s,TIER:w,get dpr(){return f},fitDpr:b,applyDpr:S,tierApply:k,tierStep:T,wholeLadder:()=>{for(let A of w.ladder)k(A);w.step=w.ladder.length},requestResize:g,resizeForFrame:M,get resizePending(){return m}}}function zc(e,t){let o=e.capabilities.getMaxAnisotropy();e.capabilities.getMaxAnisotropy=()=>Math.min(t,o)}function U2(e){let o=new Uint8Array(131072),n=30263;function r(c,p){let f=new Float32Array(c*p);for(let l=0;l<f.length;l++)n=Math.imul(n,1664525)+1013904223>>>0,f[l]=n/4294967296-.5;return(l,b)=>{let w=l*c/256,E=b*p/256,x=Math.floor(w),S=Math.floor(E),y=w-x,m=E-S,g=M=>f[M*c+x]*(1-y)+f[M*c+(x+1)%c]*y;return g(S)*(1-m)+g((S+1)%p)*m}}let a=r(256,256),i=r(108,132),s=r(36,95),h=r(21,18),d=c=>Math.min(255,Math.max(0,Math.round(127.5+255*c)));for(let c=0;c<256;c++)for(let p=0;p<256;p++){let f=2*(c*256+p),l=s(p,c);o[f]=d(.54*a(p,c)+.67*i(p,c)+.38*l),o[f+1]=d(1.08*h(p,c)+.46*l)}let v=new e.DataTexture(o,256,256,e.RGFormat);return v.wrapS=v.wrapT=e.RepeatWrapping,v.minFilter=v.magFilter=e.LinearFilter,v.needsUpdate=!0,v}var Lc=8,Tc=12,Cy=2;function Fy(e,t,o=0,n=0,r=t){return e?Math.min(t,Math.ceil(t*(1-e/Tc))+1+Math.ceil((o*1.3+n/4)*r)):t}var Ac=(e,t=0)=>e+Cy+2+t;function V2(e,t){let o=!!e.createQuery,n=e.ANY_SAMPLES_PASSED,r=new Et({name:"skyline",depthTest:!1,depthWrite:!1,colorWrite:!1,uniforms:t,vertexShader:"void main(){ gl_Position = vec4(position.xy, 0.0, 1.0); }",fragmentShader:`precision highp float; uniform sampler2D tDepth; uniform float uNear, uFar;
      void main(){ float dz = texelFetch(tDepth, ivec2(gl_FragCoord.xy), 0).r; if (uNear*uFar/(uFar-dz*(uFar-uNear)) >= 2100.) discard; gl_FragColor = vec4(1.0); }`}),a=new Ro,i=[],s=new Le,h=new Le,d=new j,v=new j,c=new Ft,p=new Ft,f=new j,l=0,b=0,w=!1,E=!1,x=new Le,S=new Le;for(let y=0;o&&y<Lc;y++){let m=new Ae(new Ao(2,2/Tc).translate(0,1-(2*y+1)/Tc,0),r);m.frustumCulled=!1,m.renderOrder=y,m.onBeforeRender=()=>{e.beginQuery(n,i[y]||=e.createQuery())},m.onAfterRender=()=>e.endQuery(n),a.add(m)}return{scene:a,get clear(){return l},line(y,m){if(!o)return m;if(w&&e.getQueryParameter(i[Lc-1],e.QUERY_RESULT_AVAILABLE)){for(w=!1,l=0;!E&&l<Lc&&!e.getQueryParameter(i[l],e.QUERY_RESULT);)l++;s.copy(x),h.copy(S),b=l?4:20}if(!l)return m;s.decompose(d,c,f),y.matrixWorld.decompose(v,p,f);let g=c.angleTo(p),M=d.distanceTo(v),_=.5*m*Math.abs(y.projectionMatrix.elements[5]);return g>.2||M>2||!h.equals(y.projectionMatrix)?(l=0,E=w,b=Math.min(b,4),m):Fy(l,m,g,M,_)},ask(y){return!o||w||e.isContextLost()||b-- >0?!1:(w=!0,E=!1,x.copy(y.matrixWorld),S.copy(y.projectionMatrix),!0)}}}function $2({renderer:e,samples:t,halfKuwahara:o=!1,lean:n=!1}){let r=new hn(2,2,{minFilter:oo,magFilter:oo,colorSpace:Lo,samples:t});r.depthTexture=new Cs(2,2),r.depthTexture.type=Rf;let a=new Ro,i=new qf(-1,1,1,-1,0,1),s=new Et({defines:{FAST:1,CEL:0},uniforms:{tPaper:{value:U2(Ne)},tDiffuse:{value:r.texture},tDepth:{value:r.depthTexture},tBox:{value:null},uRes:{value:new Me(2,2)},uRadius:{value:4},uGrain:{value:.04},uMix:{value:.12},uEdge:{value:.35},uSat:{value:1.1},uCel:{value:0},uSepia:{value:.1},uTime:{value:0},uNear:{value:.5},uFar:{value:6e3}},vertexShader:`varying vec2 vUv;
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
      }`});a.add(new Ae(new Ao(2,2),s));let h=new Et({defines:{FAST:0,CEL:0},uniforms:s.uniforms,vertexShader:s.vertexShader,fragmentShader:s.fragmentShader}),d=new Ro;d.add(new Ae(new Ao(2,2),h));let v=V2(e.getContext(),{tDepth:s.uniforms.tDepth,uNear:s.uniforms.uNear,uFar:s.uniforms.uFar}),c=0;function p(V,H,N){let I=e.autoClear;V.scissorTest=!1,e.setRenderTarget(V),e.clear(),V.scissor.set(0,0,V.width,Math.min(N,V.height)),V.scissorTest=!0,e.setRenderTarget(V),e.autoClear=!1,e.render(H,i),e.autoClear=I,V.scissorTest=!1}let f=o,l=n,b,w,E=()=>l&&!f;function x(){let V=f?oo:zo,H={type:Qo,minFilter:V,magFilter:V,depthBuffer:!1,generateMipmaps:!1};if(b?.dispose(),w?.dispose(),E()){let N={type:Zo,colorSpace:Lo,depthBuffer:!1,generateMipmaps:!1},I=Z=>new hn(2,2,{...N,minFilter:Z,magFilter:Z});b=I(oo),w=I(zo)}else b=new hn(2,2,{...H,minFilter:zo,magFilter:zo}),w=new hn(2,2,H);for(let N of[s,S,y])!!N.defines.LEAN!==E()&&(E()?N.defines.LEAN=1:delete N.defines.LEAN,N.needsUpdate=!0)}let S=new Et({glslVersion:Aa,defines:{LEAN_VAR:"1.20"},uniforms:{tA:{value:null},uStep:{value:new Me}},vertexShader:`varying vec2 vUv;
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
      }`}),y=new Et({glslVersion:Aa,defines:{LEAN_VAR:"1.20"},uniforms:{tA:{value:null},uStep:{value:new Me}},vertexShader:S.vertexShader,fragmentShader:`precision highp float;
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
      }`});x();let m=new Ro,g=new Ro;m.add(new Ae(new Ao(2,2),S)),g.add(new Ae(new Ao(2,2),y));let M=(()=>{let V=e.getContext();return!!(V.getExtension("EXT_color_buffer_float")||V.getExtension("EXT_color_buffer_half_float"))})();M||console.warn("post: no float colour buffers - Kuwahara keeps the 100-tap loop");function _(){let V=e.getPixelRatio(),H=Math.floor(innerWidth*V),N=Math.floor(innerHeight*V);r.setSize(H,N);let I=f?.5:1;b.setSize(Math.ceil(H*I),Math.ceil(N*I)),w.setSize(b.width,b.height),s.uniforms.tDepth.value=r.depthTexture,s.uniforms.uRes.value.set(H,N)}_();let k=null,z=V=>{k=V},u=null,L=V=>{u=V},T=[],R=V=>{T.push(V)};function A(V,H,N){D(V,H,N),u?.(r,H);for(let I of T)I(r,H)}function D(V,H,N){s.uniforms.uNear.value=H.near,s.uniforms.uFar.value=H.far,e.setRenderTarget(r),e.render(V,H);let I=k?k(r,H):r.texture;s.uniforms.tDiffuse.value=I;let Z=M&&!N.kuwLoop&&s.uniforms.uRadius.value===4&&s.uniforms.uMix.value>.001,re=s.uniforms.uCel.value>.001?1:0,ee=Z&&!f&&!re&&N.skyline!==!1,ne=ee?v.line(H,r.height):r.height,Y=c===2?ne:r.height,J=Y<r.height;if(A.line=Y/r.height,Z){let X=S.uniforms;X.tA.value=I,X.uStep.value.set(1/r.width,0),J?p(b,m,Ac(Y,3)):(e.setRenderTarget(b),e.render(m,i)),y.uniforms.tA.value=b.texture,y.uniforms.uStep.value.set(0,1/b.height),J?p(w,g,Ac(Y)):(e.setRenderTarget(w),e.render(g,i)),s.uniforms.tBox.value=w.texture}let le=s.defines;(le.FAST!==+Z||le.CEL!==re)&&(le.FAST=+Z,le.CEL=re,s.needsUpdate=!0),e.setRenderTarget(null),ne<r.height&&!c&&(c=1,e.compileAsync(d,i).then(()=>{c=2},()=>{}));let Q=ee&&v.ask(H);if(!J&&!Q)return e.render(a,i);let oe=e.autoClear,te=e.getPixelRatio();e.clear(),e.autoClear=!1,Q&&e.render(v.scene,i),J&&(e.setScissorTest(!0),e.setScissor(0,0,r.width,(Y+.5)/te)),e.render(a,i),J&&(e.setScissor(0,(Y+.5)/te,r.width,r.height),e.render(d,i),e.setScissorTest(!1)),e.autoClear=oe}async function B(V,H,N=null,I=[]){let Z=e.getRenderTarget(),re=V.fog;try{e.setRenderTarget(r);let ee=N?e.compileAsync(O(N),H,V):e.compileAsync(V,H),ne=null;try{V.fog=null,ne=I.length&&e.compileAsync(O(I),H,V)}finally{V.fog=re}let Y=M&&Promise.all([m,g].map(le=>e.compileAsync(le,i)));e.setRenderTarget(null),s.defines.FAST=+M;let J=e.compileAsync(a,i);await Promise.all([ee,ne,Y,J])}finally{e.setRenderTarget(Z)}}let O=V=>({traverse:H=>V.forEach(H),traverseVisible(){}});function P(V,H,N){let I=e.getRenderTarget();try{e.setRenderTarget(r),e.compile(O([V]),N,H)}finally{e.setRenderTarget(I)}}function W(V){r.samples!==V&&(r.samples=V,r.dispose())}function C(V){f!==!!V&&(f=!!V,x(),_())}function U(V){l!==!!V&&(l=!!V,x(),_())}return{material:s,skyline:v,resize:_,render:A,setDay:z,setOver:L,addOver:R,prepare:B,prepareOne:P,targets:()=>[{name:"painterly "+r.samples+"x",w:r.width,h:r.height,bpp:8*(r.samples+1)},{name:"kuwahara",w:b.width,h:b.height,bpp:E()?8:16}],setSamples:W,setKuwaharaHalf:C,setLean:U,get kuwaharaHalf(){return f},get samples(){return r.samples},get target(){return r}}}function fl(e,t,o){let n=Math.max(0,Math.min(1,(o-e)/(t-e)));return n*n*(3-2*n)}function j2(e,t){let o=e?.uniforms?.uGroundBox?.value;if(!o)return 0;let n=Math.max(o.x-t.x,0,t.x-o.x-o.z),r=Math.max(o.y-t.z,0,t.z-o.y-o.w),a=Math.hypot(n,r);return a<=8?1:1-fl(8,32,a)*(1-fl(.06,.16,(t.y-.02)/a))}function K2(e,t,o,n){let r=e?.tex?.image,a=e?.uniforms?.uGroundBox?.value;if(!r?.data||!a||t.y>10||t.y<.5)return o;let{width:i,height:s,data:h}=r,d=(t.x-a.x)*i/a.z-1,v=(t.z-a.y)*s/a.w-1;if(!(d>=-.5&&v>=-.5&&d<i-1&&v<s-1))return o;let c=Math.max(0,d),p=Math.max(0,v),f=Math.floor(c),l=Math.floor(p),b=c-f,w=p-l,E=4*(f+l*i)+3,x=E+4*i,S=h[E]+(h[E+4]-h[E])*b,y=h[x]+(h[x+4]-h[x])*b,m=8-(S+(y-S)*w)*(16/255),g=fl(2.9,6.3,m)*(1-fl(5.5,10,t.y));return o+(Math.min(n?.085:.13,o)-o)*g}var vs=class e extends Ae{constructor(t,o={}){super(t),this.isReflector=!0,this.type="Reflector",this.camera=new Os;let n=this,r=o.color!==void 0?new no(o.color):new no(8355711),a=o.textureWidth||512,i=o.textureHeight||512,s=o.clipBias||0,h=o.shader||e.ReflectorShader,d=o.multisample!==void 0?o.multisample:4,v=new Ff,c=new j,p=new j,f=new j,l=new Le,b=new j(0,0,-1),w=new ot,E=new j,x=new j,S=new ot,y=new Le,m=new Le,g=this.camera,M=new hn(a,i,{samples:d,type:Qo}),_=new Le;this.projectionInverse=_,o.soft&&(M.texture.generateMipmaps=!0,M.texture.minFilter=Or,M.depthTexture=new Cs(a,i));let k=new Et({name:h.name!==void 0?h.name:"unspecified",uniforms:Of.clone(h.uniforms),fragmentShader:h.fragmentShader,vertexShader:h.vertexShader});k.uniforms.tDiffuse.value=M.texture,k.uniforms.color.value=r,k.uniforms.textureMatrix.value=y,this.material=k,this.onBeforeRender=function(z,u,L){if(n.holdAll&&!n.holdDirection||(p.setFromMatrixPosition(n.matrixWorld),f.setFromMatrixPosition(L.matrixWorld),l.extractRotation(n.matrixWorld),c.set(0,0,1),c.applyMatrix4(l),E.subVectors(p,f),E.dot(c)>0))return;if(E.reflect(c).negate(),E.add(p),l.extractRotation(L.matrixWorld),b.set(0,0,-1),b.applyMatrix4(l),b.add(f),x.subVectors(p,b),x.reflect(c).negate(),x.add(p),g.position.copy(E),n.holdAll){g.updateMatrixWorld(),y.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),y.multiply(m),y.multiply(g.matrixWorldInverse),y.multiply(n.matrixWorld);return}if(g.up.set(0,1,0),g.up.applyMatrix4(l),g.up.reflect(c),g.lookAt(x),g.far=L.far,g.updateMatrixWorld(),g.projectionMatrix.copy(L.projectionMatrix),g.projectionMatrix.elements[8]*=-1,n.margin>1){let O=g.projectionMatrix.elements,P=n.margin;O[0]/=P,O[5]/=P,O[8]/=P,O[9]/=P}{let O=g.projectionMatrix.elements,P=O[14]/(O[10]-1),W=6e4;O[10]=-(W+P)/(W-P),O[14]=-2*W*P/(W-P)}m.copy(g.projectionMatrix),y.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),y.multiply(g.projectionMatrix),y.multiply(g.matrixWorldInverse),y.multiply(n.matrixWorld),v.setFromNormalAndCoplanarPoint(c,p),v.applyMatrix4(g.matrixWorldInverse),w.set(v.normal.x,v.normal.y,v.normal.z,v.constant);let T=g.projectionMatrix;if(S.x=(Math.sign(w.x)+T.elements[8])/T.elements[0],S.y=(Math.sign(w.y)+T.elements[9])/T.elements[5],S.z=-1,S.w=(1+T.elements[10])/T.elements[14],w.multiplyScalar(2/w.dot(S)),T.elements[2]=w.x,T.elements[6]=w.y,T.elements[10]=w.z+1-s,T.elements[14]=w.w,n.holdTexture)return;_.copy(T).invert(),n.visible=!1;let R=z.getRenderTarget(),A=z.xr.enabled,D=z.shadowMap.autoUpdate;z.xr.enabled=!1,z.shadowMap.autoUpdate=!1,z.setRenderTarget(M),z.state.buffers.depth.setMask(!0),z.autoClear===!1&&z.clear(),z.render(u,g),z.xr.enabled=A,z.shadowMap.autoUpdate=D,z.setRenderTarget(R);let B=L.viewport;B!==void 0&&z.state.viewport(B),n.visible=!0},this.getRenderTarget=function(){return M},this.dispose=function(){M.dispose(),n.material.dispose()}}};vs.ReflectorShader={name:"ReflectorShader",uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null}},vertexShader:`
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

		}`};function X2(e){let t=null,o=!1,n=!1,r=!1,a=0,i=e.ANY_SAMPLES_PASSED_CONSERVATIVE;return{update(s){return s||(n=r=!1,a=0),t&&!o&&e.getQueryParameter(t,e.QUERY_RESULT_AVAILABLE)&&(r=n&&!e.getQueryParameter(t,e.QUERY_RESULT),e.deleteQuery(t),t=null),r},begin(s){t||s<a||!e.createQuery||e.isContextLost()||(t=e.createQuery(),t&&(n=o=!0,e.beginQuery(i,t),a=s+(r?75:240)))},end(){o&&(e.endQuery(i),o=!1)}}}function Y2(e,t,o,n,r=!1){return e&&o>=0&&o<(t?330:r?125:n?63:32)}function Z2({renderer:e,camera:t,scene:o,memoryTier:n,time:r,shadow:a,boatWaterline:i,sun:s,dev:h=[],ground:d=null,seen:v=null,mirror:{MIRROR:c,MIRROR_KEEP:p,LOD:f,knobs:l,applyBladeLod:b,skip:w=[],leaf:E=null,holdFrame:x=null,lods:S=null}}){let y=new vs(new Xf(2620,72),{clipBias:0,textureWidth:512,textureHeight:512,color:16777215,soft:!0,multisample:n&&!(typeof location<"u"&&/[?&]mmsaa=4/.test(location.search))?0:4});y.margin=n?1.12:1;{let B=e.getContext();!B.getExtension("EXT_color_buffer_float")&&!B.getExtension("EXT_color_buffer_half_float")&&(y.getRenderTarget().texture.type=Zo)}y.rotation.x=-Math.PI/2,y.position.set(14.5,.02,0);let m=y.material;m.uniforms.uSwell={value:new ot};let g=y.userData.swell=Uu(m.uniforms.uSwell.value);m.uniforms.uTime=r,m.uniforms.uAway={value:0},m.uniforms.uClean={value:1},Object.assign(m.uniforms,{uShMatrix:a.matrix,uShMap:a.map,uShNear:a.near,uShSize:a.size,uShOn:a.on,uShLite:a.lite}),m.uniforms.uBoatPointCount={value:0},m.uniforms.uBoatPlanes={value:Array.from({length:32},()=>new j)},m.uniforms.uBoatCenter={value:new Me},i.then(B=>{Iy(B).forEach((O,P)=>m.uniforms.uBoatPlanes.value[P].set(...O)),m.uniforms.uBoatCenter.value.set(...B.center),m.uniforms.uBoatPointCount.value=B.polygon.length}).catch(B=>console.error(B));let M=y.getRenderTarget();y.userData.mirror={width:512,setSize(B){this.width=B,this.shape()},shape(){let B=n?Math.sqrt(wo.clamp(t.aspect,.4,2.5)):1,O=4*Math.round(this.width*B/4),P=4*Math.round(this.width/B/4);(O!==M.width||P!==M.height)&&M.setSize(O,P)}};let _=X2(e.getContext()),k=-1/0;Object.assign(m.uniforms,{tMirrorDepth:{value:M.depthTexture},uMirrorProjInv:{value:y.projectionInverse},uMirrorRad:{value:new Me(1,1)},uMirrorSize:{value:new Me(M.width,M.height)},uSoft:{value:new Me(.008,1)}}),m.uniforms.uSun=s,m.uniforms.uGlitter={value:new ot(.1,1.05,.14,.78)},Object.assign(m.uniforms,{uBoatAxis:Ze.axis,uBoatHeave:Ze.heave,uBoatRoll:Ze.roll,uBoatPitch:Ze.pitch}),m.uniforms.uCamF={value:new Me(0,-1)},m.uniforms.uVfov={value:wo.degToRad(t.fov)},m.uniforms.uCamPitch={value:0},d&&Object.assign(m.uniforms,d.uniforms,{uBedTile:Vr.bed}),n&&(m.defines=Object.assign(m.defines||{},{CHEAP_WATER:""}));for(let B of h)m.defines=Object.assign(m.defines||{},{["WDEV_"+B.toUpperCase()]:""});y.updateMatrixWorld(!0),m.uniforms.uSeaWorldInverse={value:y.matrixWorld.clone().invert()},m.polygonOffset=!1,d&&(m.blending=kf,m.blendSrcAlpha=zf,m.blendDstAlpha=Lf),m.vertexShader=`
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
      radius+=vec2(1.52/${(2*io.half).toFixed(1)})+1.1/max(vec2(1.),uShSize);
      vWaterShadow=vec4(max(vec2(0.),centre-radius),min(vec2(1.),centre+radius));`:"vWaterShadow=vec4(0.,0.,1.,1.);"}
      gl_Position = projectionMatrix * viewMatrix * wp;
    }`,m.fragmentShader=`
    ${Zt}
    ${d?`#define WATER_GROUND
`+gn+T1:""}
    ${Dm}
    ${G1}
    uniform sampler2D tDiffuse;
    uniform sampler2D tMirrorDepth;
    uniform mat4 uShMatrix;
    ${es}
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
    ${Vu}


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
          const float BOX = ${(2*io.half).toFixed(1)};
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
    }`;{let B=y.onBeforeRender,O=new Vt,P=new Le,W=[],C=y.userData.mirrored={seen:!0};y.drawMirror=function(...$){if(l.noMirror)return;let V=l.mirrorHoldMode!=="texture";y.holdAll=u&&V,y.holdDirection=l.mirrorHoldMode==="direction",y.holdTexture=u&&!V,u||y.userData.mirror.shape();let H=()=>{B.apply(this,$);let re=y.camera.projectionMatrix.elements;m.uniforms.uMirrorRad.value.set(re[0]/2,re[5]/2),m.uniforms.uMirrorSize.value.set(M.width,M.height)};if(u){(!y.holdAll||y.holdDirection)&&H();return}L.copy(t.matrixWorld),T.copy(t.projectionMatrix),k=performance.now(),S&&S.mirror(),c.value=1;let N=a.lite.value;N&&l.mirrorPlain!==!1&&(a.lite.value=2);let I=p.value;l.mirrorKeep===void 0&&(p.value=K2(d,t.position,I,n));let Z=l.mirrorKeep===void 0?j2(d,t.position):0;b(t,p.value,f.value>=.5,l.lodRangeOff,!0,Z),E&&E.mirror();for(let re of w)W.push(re.visible),re.visible=!1;try{H()}finally{c.value=0,a.lite.value=N,p.value=I;for(let re=w.length-1;re>=0;re--)w[re].visible=W.pop();E&&E.main(),S&&S.main(),b(t,1,f.value>=.5,l.lodRangeOff)}};let U=o.onAfterShadows;o.onAfterShadows=function($,V,H){U&&U.apply(this,arguments),!(H!==t||!y.visible)&&(P.multiplyMatrices(H.projectionMatrix,H.matrixWorldInverse),O.setFromProjectionMatrix(P),(!y.frustumCulled||O.intersectsObject(y))&&(!v||(C.seen=v(H)))&&y.drawMirror($,V,H))},y.onBeforeRender=function($,V,H){H===t&&_.begin(performance.now())},y.onAfterRender=function($,V,H){H===t&&_.end()}}y.renderOrder=1,o.add(y);let z=new j,u=!1,L=new Le,T=new Le,R=()=>l.mirrorHold!==void 0&&l.mirrorHold!==null?!!l.mirrorHold:(l.mirrorHalf!==void 0?l.mirrorHalf:n)&&!l.mirrorEveryFrame&&!!(x?x():(A++&1)===1),A=0;function D(B,O,P=!1,W=null){let C=W?Math.hypot(B.position.x-W.x,B.position.z-W.z):1/0,U=P?0:wo.smoothstep(C,3.2,6.4);O.value=y.position.y=.02+U*(I1(m.uniforms.uTime.value)-.02)+g.tick(m.uniforms.uTime.value),y.updateMatrixWorld(),m.uniforms.uSeaWorldInverse.value.copy(y.matrixWorld).invert(),B.updateWorldMatrix(!0,!1);let $=L.equals(B.matrixWorld)&&T.equals(B.projectionMatrix),V=_.update($),H=performance.now()-k;l.mirrorHold!=null||l.mirrorEveryFrame||l.mirrorHalf===!1?u=R()&&(l.mirrorHold!=null||$):u=Y2($,V,H,n,R()),!(u&&l.mirrorHoldMode!=="texture")&&(B.getWorldDirection(z),y.material.uniforms.uCamPitch.value=Math.min(Math.max(-z.y,0),1),y.material.uniforms.uVfov.value=wo.degToRad(B.fov),z.y=0,z.lengthSq()>1e-6&&(z.normalize(),y.material.uniforms.uCamF.value.set(z.x,z.z)))}return{mesh:y,updateCamera:D,swell:g}}function Iy({polygon:e,center:t}){return e.map(([o,n],r)=>{let[a,i]=e[(r+1)%e.length],s=Math.hypot(a-o,i-n);if(!s)return[0,0,1];let h=(i-n)/s,d=(o-a)/s;return[h,d,h*(o-t[0])+d*(n-t[1])]})}var ul=.008333333333333333,Rc=e=>{let t=Math.sin(e*127.1+37.7)*43758.5453;return t-Math.floor(t)};function Q2(e,t,o,n){return{d:[0,0],v:[0,0],a:[0,0],w:2*Math.PI*e,damping:t,drag:o,stiffening:n}}function ev(){return{remainder:0,trunk:Q2(.29,.38,.45,1.8),branches:Array.from({length:6},(e,t)=>Q2(.38*(.53+.3*Rc(t)),.6+.12*Rc(t+9),.1444*(.95+.35*Rc(t+3)),2.2))}}function J2(e,t,o,n){let r=Math.hypot(...t),a=e.drag*r/(1+r*r/36),i=e.w*e.w*(1+e.stiffening*(e.d[0]**2+e.d[1]**2));for(let s=0;s<2;s++)e.a[s]=a*t[s]-i*e.d[s]-2*e.damping*e.w*e.v[s]-.24*(o?.[s]||0),e.v[s]+=e.a[s]*n,e.d[s]+=e.v[s]*n}function tv(e,t,o,n){if(!(!Number.isFinite(t)||t<=0))for(e.remainder+=Math.min(t,.1);e.remainder+1e-10>=ul;)J2(e.trunk,o,null,ul),e.branches.forEach((r,a)=>J2(r,n[a],e.trunk.a,ul)),e.remainder-=ul}var xs={centers:[[28.627,9.169,-3.422],[29.807,11.739,-3.172],[30.407,10.414,-3.072],[32.167,10.289,-3.572],[31.942,8.319,-2.247],[33.517,13.904,-2.997]],radii:[[2.328,1.654,2.207],[2.25,1.576,1.722],[1.911,1.843,3.371],[1.484,2.013,2.255],[2.527,1.159,1.746],[2.047,2.124,1.406]],right:[1,0,0],depth:[0,0,1]};function ov({wind:e,collide:t}){let o={base:3,height:17,cx:24,cz:3,tmp:new Me,bbox:null,dynamics:ev(),uTrunk:{value:new Me},uBranch:{value:Array.from({length:6},()=>new Me)},uBase:{value:3},uHeight:{value:17},uFlutter:{value:0},uCentre:{value:new Me},uWidth:{value:12},init(i){this.bbox?this.bbox.union(i):this.bbox=i.clone(),i=this.bbox,this.base=i.min.y,this.height=i.max.y-i.min.y,this.cx=(i.min.x+i.max.x)/2,this.cz=(i.min.z+i.max.z)/2,this.uBase.value=this.base,this.uHeight.value=this.height,this.uCentre.value.set(this.cx,this.cz),this.uWidth.value=Math.max(i.max.x-i.min.x,i.max.z-i.min.z),t.trunk&&(t.trunk.top=this.base+.55*this.height)},step(i){let s=e();s.at(this.cx,this.base+this.height*.78,this.cz,this.tmp);let h=this.tmp.toArray();this.uFlutter.value=this.tmp.length();let d=Array.from({length:6},(v,c)=>{let p=c*2.39996323;return s.at(this.cx+Math.cos(p)*this.uWidth.value*.3,this.base+this.height*(.42+c*.095),this.cz+Math.sin(p)*this.uWidth.value*.3,this.tmp),this.tmp.toArray()});tv(this.dynamics,i,h,d),this.uTrunk.value.fromArray(this.dynamics.trunk.d),this.uBranch.value.forEach((v,c)=>v.fromArray(this.dynamics.branches[c].d))}},n={centers:{value:xs.centers.map(i=>new j(i[0],i[1],i[2]))},radii:{value:xs.radii.map(i=>new j(...i))},right:{value:new j(...xs.right)},depth:{value:new j(...xs.depth)}};return{Tree:o,TREE_VOLUME:n,BARK_DECL:`attribute float _girth; attribute vec3 _grain; varying float vGirth;
#define WOOD_REST (_girth > 0. ? _grain : position)
`,BARK_GIRTH:`
 vGirth = _girth > 0. ? _girth : 1.;
`}}function nv({scene:e,oilSun:t,plasterLive:o,visibleSunOn:n,shadow:r,knobs:a}){let i=new cr,s={base:new j(-.84,-.242,-.485).normalize(),light:null,t:.5};{let p=new Qf("#ffedd2",.55);p.castShadow=!0,p.shadow.mapSize.set(4096,4096);let f=p.shadow.camera;f.left=-io.half,f.right=io.half,f.top=io.half,f.bottom=-io.half,f.near=io.near,f.far=io.far,p.shadow.bias=-8e-5,p.shadow.normalBias=.055;let l=new Cr;l.position.set(8,2,0),i.add(l),p.target=l,i.add(p),i.add(new Zf("#f4f2e8","#aeb492",.45)),s.light=p,h(.5)}function h(p){s.t=p;let f=(p-.5)*Math.PI*.85,l=s.base.clone().applyAxisAngle(new j(0,1,0),f);t.value.copy(l).negate(),s.light.position.copy(l.multiplyScalar(-420)).add(s.light.target.position)}function d(p){o.value=p?1:0,n.value=p?1:0,p?e.add(i):e.remove(i)}function v(){if(!s.light)return;let p=a.shadow||4096;if(p!==s.light.shadow.mapSize.x){s.light.shadow.mapSize.set(p,p),s.light.shadow.map&&(s.light.shadow.map.dispose(),s.light.shadow.map=null);let f=4096/p;s.light.shadow.bias=-8e-5*f,s.light.shadow.normalBias=.055*f}}function c(){s.light&&(s.light.shadow.map&&(r.map.value=s.light.shadow.map.texture,r.matrix.value.copy(s.light.shadow.matrix),r.size.value.copy(s.light.shadow.mapSize)),r.on.value=i.parent===e&&s.light.shadow.map?r.strength??1:0)}return{SUN:s,sunRig:i,placeSun:h,setLiveLight:d,updateShadowMapSize:v,updateShadowUniforms:c}}var Gy=18/36;function ml(e){return 2*Math.atan(Gy/Math.min(Math.max(e,1),2.4))*180/Math.PI}console.assert(Math.abs(ml(2.4)-23.5366)<.001,"heroFov(2.4) must be the hero lens, 36 mm on 36 mm at 2.4:1");var rv=-.135;function Uy(e){let t=Math.min(Math.max((e-2.4)/1.1555555555555554,0),1),o=Math.min(Math.max((e-1)/.6,0),1);return(rv+t*(-.2068-rv))*o}var Vy=.122;function av({canvas:e}){let t=new Os(ml(innerWidth/innerHeight),innerWidth/innerHeight,1.5,6e3),o={shift:Vy,hold:1};function n(){t.setViewOffset(innerWidth,innerHeight,Uy(innerWidth/innerHeight)*innerWidth*o.hold,-o.shift*innerHeight*o.hold,innerWidth,innerHeight)}n();let r=new j(3,4.45,120),a=new j(8,4.45,0);t.position.copy(r);let i=null,s=null,h={target:a.clone(),update(){i?.update()},getDistance:()=>t.position.distanceTo(h.target)};e.style.touchAction="none";let d=()=>s||=import("./OrbitControls-LCSJER3Z.js").then(({OrbitControls:x})=>{let S=new x(t,e);S.target=h.target,S.enableDamping=!0,S.dampingFactor=.06,S.minDistance=6,S.maxDistance=320,S.maxPolarAngle=Math.PI*.495,S.enabled=!v.on,i=S}),v=null,c=()=>{};function p(x){v=x.FLY,c=()=>x.syncFromCamera()}function f(x,S,y,m,g,M){return t.position.set(x,S,y),t.lookAt(m,g,M),c(),{eye:t.position.toArray(),yaw:v.yaw,pitch:v.pitch}}function l(x){if(v.on=x==="fly",v.on)h.update(),c(),i&&(i.enabled=!1);else{let y=new j;t.getWorldDirection(y),h.target.copy(t.position).addScaledVector(y,60),t.rotation.z=0,t.fov=v.fov0,n(),i?(i.enabled=!0,i.update()):d().catch(m=>{s=null,console.error("the orbit camera did not load",m)})}let S=document.getElementById("c-cam");S&&S.value!==x&&(S.value=x)}function b(){i&&(i.enabled=!1),t.position.copy(r),h.target.copy(a),t.up.set(0,1,0),t.lookAt(a),t.rotation.z=0,t.aspect=innerWidth/innerHeight,t.fov=v.fov0=ml(t.aspect),n(),t.updateProjectionMatrix(),v.on=!0,c();let x=document.getElementById("c-cam");x&&(x.value="fly")}let w=1.33;function E(){b(),t.position.lerpVectors(a,r,w),h.target.copy(a)}return{camera:t,controls:h,heroFov:ml,HORIZON:o,applyHorizon:n,HERO_POS:r,HERO_TARGET:a,DEFAULT_PULLBACK:w,LOOKAT:f,setCamMode:l,restoreHero:b,restoreDefault:E,bindFly:p}}var dl=.125,$y=.1,Dc=[.1,.26],kr=14;function jy(e,t){let o=e.attributes.position,n=new j,r=new Uint8Array(o.count);for(let a=0;a<o.count;a++)n.fromBufferAttribute(o,a).applyMatrix4(t),r[a]=S1.some(([i,s,h,d,v])=>Math.hypot(n.x-i-h*(n.y-v),n.z-s-d*(n.y-v))<.125)?1:0;return a=>{let i=a.array,s=[];for(let h=0;h<i.length;h+=3)r[i[h]]&&r[i[h+1]]&&r[i[h+2]]&&s.push(i[h],i[h+1],i[h+2]);return new we(new i.constructor(s),1)}}function sv(e){let t,o=new Promise(r=>{t=r}),n={mesh:null,pending:null,worker:null,sim:null,inFlight:!1,clock:0,shown:0,asked:0,newest:0,fresh:!0,pace:1,late:dl,states:new Array(kr).fill(null),beats:new Float64Array(kr),back:[],eye:null,who:[0,0,0,0,0],start(){if(n.begun)return;if(n.begun=!0,!e.url||typeof Worker>"u")return void n.onPage();let r;try{r=new Worker(e.url,{type:"module"})}catch(a){return console.warn("no cloth worker, solving on the page",a),void n.onPage()}r.onmessage=({data:a})=>{a.type==="ready"?t(a):n.known(a.beat,new Float32Array(a.data))},r.onerror=a=>{console.warn("the cloth worker failed, solving on the page",a.message||a),n.worker=null,n.inFlight=!1,n.onPage()},r.postMessage({type:"init",dir:e.dir,top:e.top}),n.worker=r},async onPage(){let{createBeats:r}=await Re(()=>import("./cloth-sim-6VVV37NH.js"),"the washing");n.clock=n.shown=n.asked=n.newest=0,n.states.fill(null),n.sim=r(e,(a,i)=>n.known(a,i)),t(n.sim.sim.shape())},async prepare(r){n.start();let a=await o;return r.updateWorldMatrix(!0,!1),n.hang(r,a)},hang(r,{near:a,far:i,farther:s,lies:h,sewn:d,folds:v,across:c,down:p,first:f}){let l=new Ve,b=f.length/b1,w=new Float32Array(b*3),E=new Float32Array(b*3);l.setAttribute("position",new we(w,3)),l.setAttribute("normal",new we(E,3)),l.setAttribute("aCloth",new we(h,4)),l.setAttribute("aSewn",new we(d,4)),l.setAttribute("aFold",new we(v,3,!0)),l.setAttribute("aAcross",new we(c,3,!0)),l.setAttribute("aDown",new we(p,3,!0)),l.setIndex(new we(a,1)),l.boundingSphere=new To(new j(xt.mid[0],dr(0)-.5,xt.mid[1]),3.7);let x=n.mesh=new Ae(l,r.material);return x.name="The washing",x.userData={keepPainted:!0,shadowDynamic:!0,dynamic:!0,lod:{near:l.index,far:new we(i,1),sun:new we(s,1),on:"near"}},n.levels=[{error:.0045,from:20,index:x.userData.lod.far}],n.count=b,n.first=f,n.show(f),n.posts=jy(r.geometry,r.matrixWorld),r.geometry.index&&r.geometry.setIndex(n.posts(r.geometry.index)),x},show(r){let a=n.mesh.geometry.attributes.position,i=n.mesh.geometry.attributes.normal,s=a.array,h=i.array;for(let d=0,v=0;v<s.length;d+=6,v+=3)s[v]=r[d],s[v+1]=r[d+1],s[v+2]=r[d+2],h[v]=r[d+3],h[v+1]=r[d+4],h[v+2]=r[d+5];a.needsUpdate=i.needsUpdate=!0},known(r,a){let i=Math.floor(n.shown/mr)-1;for(let s=0;s<kr;s++)n.states[s]&&(n.beats[s]<i||s===r%kr)&&(n.back.push(n.states[s].buffer),n.states[s]=null);n.states[r%kr]=a,n.beats[r%kr]=r,n.newest=r,r>=n.asked&&(n.inFlight=!1)},at(r){return r>0?n.states[r%kr]:n.first},passer(r){let a=n.who,i=n.eye;if(!i||!(r>0))return;let s=i.x-xt.mid[0],h=i.z-xt.mid[1],d=Math.max(0,Math.abs(s*xt.along[0]+h*xt.along[1])-2.6),v=Math.hypot(d,s*xt.across[0]+h*xt.across[1]),c=i.y>dr(0)+1.2?0:Math.min(1,Math.max(0,(2.4-v)/.9)),p=Math.min(1,r*6),f=a[4]>.01?(i.x-a[0])/r:0,l=a[4]>.01?(i.z-a[1])/r:0,b=Math.max(1,Math.hypot(f,l)/2.2);a[2]+=(f/b-a[2])*p,a[3]+=(l/b-a[3])*p,a[0]=i.x,a[1]=i.z,a[4]+=(c-a[4])*p,a[4]<.002&&(a[4]=0)},step(r){if(!n.mesh||!(n.worker||n.sim))return;r=Math.min(r,$y),n.passer(r);let a=!!n.seen&&!n.seen();if(a&&n.clock>8){n.fresh=!0;return}let i=(Dc[1]-(n.clock-n.newest*mr))/(Dc[1]-Dc[0]);n.pace+=((i>1?1:i<0?0:i)-n.pace)*Math.min(1,r*4),n.pace>.995&&(n.pace=1),r*=n.pace,n.clock+=r;let s=Math.floor(n.clock/mr+1e-6);if(!n.inFlight&&s>n.asked){let[u,L]=e.state(),T=n.who,R=n.back;n.back=[],n.asked=Math.min(s,n.asked+3),n.inFlight=!0;let A={type:"beat",to:n.asked,now:n.clock,U:u,adv:L,who:[T[0]+T[2]*n.late,T[1]+T[3]*n.late,T[2],T[3],T[4]],back:R,fresh:n.fresh};n.fresh=!1,n.worker?n.worker.postMessage(A,R):n.sim.ask(A)}let h=(n.newest-1)*mr,d=n.clock-h;d>n.late?n.late=Math.min(d+.012,.34):n.late+=(dl-n.late)*r*.04,n.late-dl<5e-4&&(n.late=dl);let v=n.clock-n.late-n.shown-r;if(n.shown=Math.max(n.shown,Math.min(h,Math.abs(v)<1e-4?n.clock-n.late:n.shown+r*(1+Math.max(-.35,Math.min(.2,v*2))))),a||!(n.shown>0))return;let c=Math.min(Math.floor(n.shown/mr+1e-9),n.newest-2),p=n.shown/mr-c,f=n.at(c-1),l=n.at(c),b=n.at(c+1),w=n.at(c+2);if(!f||!l||!b||!w)return;let E=p*p,x=E*p,S=-.5*x+E-.5*p,y=1.5*x-2.5*E+1,m=-1.5*x+2*E+.5*p,g=.5*x-.5*E,M=n.mesh.geometry.attributes.position,_=n.mesh.geometry.attributes.normal,k=M.array,z=_.array;for(let u=0,L=0;L<k.length;u+=6,L+=3)k[L]=f[u]*S+l[u]*y+b[u]*m+w[u]*g,k[L+1]=f[u+1]*S+l[u+1]*y+b[u+1]*m+w[u+1]*g,k[L+2]=f[u+2]*S+l[u+2]*y+b[u+2]*m+w[u+2]*g,z[L]=l[u+3]+(b[u+3]-l[u+3])*p,z[L+1]=l[u+4]+(b[u+4]-l[u+4])*p,z[L+2]=l[u+5]+(b[u+5]-l[u+5])*p;M.needsUpdate=_.needsUpdate=!0}};return n}function iv({islandTop:e,clothWorkerUrl:t,syncCloth:o,field:n=[160,80]}){let r={t:{value:0},on:!0,spd:{value:1.8},gust:{value:new j(.9207,.3903,0)}},a=e;function i(S,y){let m=Math.sin(S*127.1+y*311.7)*43758.5453;return m-Math.floor(m)}let s=new Float64Array(256*6).fill(NaN);function h(S,y,m){s[S]=y,s[S+1]=m,s[S+2]=i(y,m),s[S+3]=i(y+1,m),s[S+4]=i(y,m+1),s[S+5]=i(y+1,m+1)}function d(S,y){let m=((y&15)*16+(S&15))*6;return(s[m]!==S||s[m+1]!==y)&&h(m,S,y),m+2}function v(S,y){let m=Math.floor(S),g=Math.floor(y),M=S-m,_=y-g;M=M*M*(3-2*M),_=_*_*(3-2*_);let k=d(m,g),z=s[k],u=s[k+1],L=s[k+2],T=s[k+3];return(z*(1-M)+u*M)*(1-_)+(L*(1-M)+T*M)*_}let c=new Float64Array(8),p=(S,y)=>{c[S]=s[y],c[S+1]=s[y+1],c[S+2]=s[y+2],c[S+3]=s[y+3]},f=Ra.toHalfFloat;function l(){let S=0,y=0;for(;S===0;)S=Math.random();for(;y===0;)y=Math.random();return Math.sqrt(-2*Math.log(S))*Math.cos(2*Math.PI*y)}let b={x:NaN,y:NaN,z:NaN},w={dir:new Me(.92,.39).normalize(),mean:1.8,U:1.8,Us:1.8,adv:0,step(S){let m=.42*Math.sqrt(Math.max(this.mean,.3)/3);this.U+=.18*(this.mean-this.U)*S+m*Math.sqrt(S)*l(),this.U=Math.max(0,Math.min(this.U,this.mean*1.6+.5)),this.adv+=this.U*.85*S,this.Us+=(this.U-this.Us)*Math.min(1,S/2.5),r.spd.value=this.Us,r.gust.value.set(this.dir.x,this.dir.y,this.adv*1.7)},at(S,y,m,g){return b.x=S,b.y=y,b.z=m,this.atPoint(b,g)},atPoint({x:S,y,z:m},g){let M=this.dir,_=S*M.x+m*M.y-this.adv,k=-S*M.y+m*M.x,z=v(_*.04,k*.1),u=v(_*.17+7.3,k*.24-3.1),L=.45+1*z+.35*(u-.5),T=.55+.45*Math.min(Math.max((y-a+.4)/5,0),1),R=this.U*L*T,A=(u-.5)*.45,D=Math.cos(A),B=Math.sin(A);return g.x=R*(M.x*D-M.y*B),g.y=R*(M.x*B+M.y*D),g}},E={W:n[0],H:n[1],box:null,tex:null,d:null,v:null,w0:null,uMin:{value:new Me},uSize:{value:new Me(1,1)},uTex:{value:null},uLean:{value:10},uFlut:{value:.03},init(S){this.box=S;let y=this.W*this.H;this.d=new Float32Array(y*2),this.v=new Float32Array(y*2),this.w0=new Float32Array(y);for(let m=0;m<this.H;m++)for(let g=0;g<this.W;g++)this.w0[m*this.W+g]=2*Math.PI*(1.15+.09*(v(g*.11,m*.13)-.5));this.data=new Uint16Array(y*4),this.tex=new Do(this.data,this.W,this.H,dn,Qo),this.tex.minFilter=this.tex.magFilter=oo,this.tex.wrapS=this.tex.wrapT=Ns,this.tex.needsUpdate=!0,this.uTex.value=this.tex,this.uMin.value.set(S.min.x,S.min.z),this.uSize.value.set(S.max.x-S.min.x,S.max.z-S.min.z)},step(S){if(!this.box)return;let{W:y,H:m,d:g,v:M,w0:_,data:k}=this,z=this.uSize.value.x/y,u=this.uSize.value.y/m,L=this.uMin.value.x,T=this.uMin.value.y,R=.38,A=.7,D=.16,B=3,O=w.dir.x,P=w.dir.y,W=w.adv,C=w.Us,U=.55+.45*Math.min(Math.max((a+.4-a+.4)/5,0),1),$=.35,V=(1-$)*1.05*w.mean*w.mean*U*U,H=A*V*O,N=A*V*P,I=A*$,Z=NaN,re=NaN,ee=NaN,ne=NaN;for(let Y=0;Y<m;Y++){let J=T+(Y+.5)*u,le=J*P,Q=J*O;for(let oe=0;oe<y;oe++){let te=Y*y+oe,X=te*2,ie=L+(oe+.5)*z,he=ie*O+le-W,pe=-ie*P+Q,me=he*.04,K=pe*.1,ae=Math.floor(me),ce=Math.floor(K);me-=ae,K-=ce,me=me*me*(3-2*me),K=K*K*(3-2*K),(ae!==Z||ce!==re)&&(Z=ae,re=ce,p(0,d(ae,ce)));let ke=(c[0]*(1-me)+c[1]*me)*(1-K)+(c[2]*(1-me)+c[3]*me)*K;me=he*.17+7.3,K=pe*.24-3.1,ae=Math.floor(me),ce=Math.floor(K),me-=ae,K-=ce,me=me*me*(3-2*me),K=K*K*(3-2*K),(ae!==ee||ce!==ne)&&(ee=ae,ne=ce,p(4,d(ae,ce)));let ye=(c[4]*(1-me)+c[5]*me)*(1-K)+(c[6]*(1-me)+c[7]*me)*K,Oe=C*(.45+1*ke+.35*(ye-.5))*U,Te=(ye-.5)*.45,Be=Math.cos(Te),_e=Math.sin(Te),Ee=Oe*(O*Be-P*_e),tt=Oe*(O*_e+P*Be),$e=Math.sqrt(Ee*Ee+tt*tt),Ye=_[te],Ut=oe>0?X-2:X,_t=oe<y-1?X+2:X,Pt=Y>0?X-2*y:X,Ot=Y<m-1?X+2*y:X,ir=g[Ut]+g[_t]+g[Pt]+g[Ot]-4*g[X],fn=g[Ut+1]+g[_t+1]+g[Pt+1]+g[Ot+1]-4*g[X+1],Vo=H+I*$e*Ee-Ye*Ye*g[X]-2*R*Ye*M[X]+B*ir,Wr=N+I*$e*tt-Ye*Ye*g[X+1]-2*R*Ye*M[X+1]+B*fn;M[X]+=Vo*S,M[X+1]+=Wr*S,g[X]+=M[X]*S,g[X+1]+=M[X+1]*S;let un=Math.sqrt(g[X]*g[X]+g[X+1]*g[X+1]);un>D&&(g[X]*=D/un,g[X+1]*=D/un),k[te*4]=f(g[X]),k[te*4+1]=f(g[X+1]),k[te*4+2]=f($e)}}this.tex.needsUpdate=!0}},x=sv({url:o?null:t,dir:w.dir.toArray(),top:a,state:()=>[w.U,w.adv]});return{WIND:r,Wind:w,Grass:E,Cloth:x}}function lv({onReport:e,onEnd:t}){let o=document.getElementById("loading"),n=o&&o.querySelector(".fill"),r=o&&o.querySelector(".pct"),a=-1,i=0,s=0,h=0,d="loading",v=f=>{if(!Number.isFinite(f))return;i=Math.max(i,Math.min(1,f));let l=i===1?100:Math.min(99,Math.round(i*100));l!==a&&(a=l,o?.report?.(l),n&&(n.style.transform="scaleX("+l/100+")"),r&&(r.textContent=l+"%"),o&&o.setAttribute("aria-valuenow",String(l)))},c=f=>{Number.isFinite(f)&&(s=Math.max(s,f),v(s))},p=f=>{clearInterval(h),h=setInterval(()=>{if(i>=f-5e-4){clearInterval(h);return}v(Math.max(s,i+(f-i)*.08))},120)};return v(.02),e(f=>{if(f.type==="progress"&&f.total)c(.02+.43*Math.min(1,f.loaded/f.total));else if(f.type==="stage"){let l={decoding:[.45,.6],building:[.6,.76],expanding:[.78,.803],warming:[.76,.99]}[f.stage];l&&typeof f.frac=="number"?(clearInterval(h),c(l[0]+(l[1]-l[0])*Math.min(1,f.frac))):l&&(c(l[0]),p(f.stage==="warming"?.855:l[1]))}else f.type==="ready"&&(clearInterval(h),c(1))}),addEventListener("message",f=>{f.origin!==location.origin||f.source!==window.parent||!f.data||d==="done"||f.data.isola==="progress"&&typeof f.data.f=="number"&&c(Math.min(.99,f.data.f))}),{ready(){d!=="done"&&(d="done",clearInterval(h),t())},get state(){return d}}}var cv=e=>(e=Math.min(1,Math.max(0,e)),e*e*(3-2*e)),Bc=e=>Math.atan2(Math.sin(e),Math.cos(e)),Ky=1.9;function fv({camera:e,canvas:t,FLY:o,moving:n,groundY:r,trunk:a,onChange:i,enabled:s,lens:h=()=>{}}){let d={up:1.2,ahead:.1,lean:.46,dip:.2,nod:.09,wide:{fov:48,pitch:.052},tall:{fov:64,pitch:.067},open:40.2,near:.12,down:-1.15,high:.75},v=(Q=innerWidth/innerHeight)=>{let oe=cv((Q-.5)/1.1),te=d.tall,X=d.wide,ie=te.fov+(X.fov-te.fov)*oe,he=2*Math.atan(Math.tan(d.open*Math.PI/180)/Q)*180/Math.PI;return{fov:Math.min(ie,Math.max(32,he)),pitch:te.pitch+(X.pitch-te.pitch)*oe}},c=0,p=null,f=()=>p?p.lens(innerWidth/innerHeight):v(),l=Q=>{Q===c&&!Q||(c=Q,h(Q,f().fov,d.near))},b=null,w=[],E="free",x=null,S=new e1,y=new Me;function m(Q){Q.updateWorldMatrix(!0,!1);let oe=Q.geometry;oe.boundingBox||oe.computeBoundingBox();let te=oe.boundingBox.clone(),X=oe.attributes.position,ie=-1/0,he=new j,pe=(te.max.x-te.min.x)*.2,me=(te.min.z+te.max.z)/2;if(X&&X.array)for(let ke=0;ke<X.count;ke++)he.fromBufferAttribute(X,ke),Math.abs(he.x)<pe&&he.z>me&&he.y>ie&&(ie=he.y);Number.isFinite(ie)||(ie=te.min.y+(te.max.y-te.min.y)*.4);let K=Q.matrixWorld.clone(),ae=new j(0,ie,me+(te.max.z-me)*.15).applyMatrix4(K),ce=new j().setFromMatrixColumn(K,2);ce.y=0,ce.normalize(),b={mat:K,inv:K.clone().invert(),bb:te,seat:ae,fwd:ce}}function g(Q,oe=0){Q.updateWorldMatrix(!0,!1);let te=Q.geometry;te.boundingBox||te.computeBoundingBox();let X=te.boundingBox.clone();oe&&X.expandByScalar(-oe),w.push({inv:Q.matrixWorld.clone().invert(),bb:X})}let M=new j,_=new j,k=new et,z=new Wf,u=new j;function L(Q,oe,te,X,ie){if(M.copy(te.origin).applyMatrix4(Q),_.copy(te.direction).transformDirection(Q),k.copy(oe),X){let he=new j().setFromMatrixColumn(ie,0).length(),pe=new j().setFromMatrixColumn(ie,1).length(),me=new j().setFromMatrixColumn(ie,2).length();k.min.x-=X/he,k.max.x+=X/he,k.min.y-=X/pe,k.max.y+=X/pe,k.min.z-=X/me,k.max.z+=X/me}return z.set(M,_),z.intersectBox(k,u)?u.applyMatrix4(Q.clone().invert()).distanceTo(te.origin):1/0}function T(Q,oe,te){if(!b||!s())return!1;let X=t.getBoundingClientRect();y.set((Q-X.left)/X.width*2-1,-((oe-X.top)/X.height)*2+1),e.updateMatrixWorld(),S.setFromCamera(y,e);let ie=S.ray,he=b.seat.distanceTo(ie.origin),pe=X.height/2/Math.tan(e.fov*Math.PI/360),me=Math.max(.05,(te?14:4)*he/pe),K=L(b.inv,b.bb,ie,me,b.mat);if(!Number.isFinite(K))return!1;for(let ae of w)if(L(ae.inv,ae.bb,ie,0,null)<K-.3)return!1;if(a()){let ae=a(),ce=ie.origin.x-ae.x,ke=ie.origin.z-ae.z,ye=ie.direction.x,Oe=ie.direction.z,Te=ye*ye+Oe*Oe,Be=2*(ce*ye+ke*Oe),_e=ce*ce+ke*ke-.6*.6,Ee=Be*Be-4*Te*_e;if(Te>1e-9&&Ee>0){let tt=(-Be-Math.sqrt(Ee))/(2*Te);if(tt>0&&tt<K-.3&&ie.origin.y+ie.direction.y*tt<ae.top)return!1}}return!0}let R=(Q,oe,te,X=new j)=>X.set(b.seat.x+b.fwd.x*te-b.fwd.z*Q,b.seat.y+oe,b.seat.z+b.fwd.z*te+b.fwd.x*Q),A=()=>Math.atan2(-b.fwd.x,-b.fwd.z);function D(Q,oe,te=new j){R(0,d.up+Math.sin(oe)*d.nod,d.ahead,te);let X=d.lean+d.dip*cv((-oe-.15)/.75);return te.x+=Math.sin(Q)*X,te.z+=Math.cos(Q)*X,te}let B=()=>{let Q=A(),{pitch:oe}=v();return{pos:D(Q,oe),yaw:Q,pitch:oe}};function O(){let Q=new j;b.mat.decompose(new j,new Ft,Q);let oe=b.seat.clone().applyMatrix4(b.inv),te=R(0,0,(b.bb.max.z-oe.z)*Q.z+Ky+.35),X=a();if(X){let ie=te.x-X.x,he=te.z-X.z,pe=Math.hypot(ie,he);if(pe<X.r+.2){let me=(X.r+.2)/Math.max(pe,.001);te.x=X.x+ie*me,te.z=X.z+he*me}}return te.y=Math.max(1.2,r(te.x,te.z)+1.8),{pos:te,yaw:o.yaw,pitch:Math.max(-.1,Math.min(.2,o.pitch))}}let P=Q=>(Q=Math.pow(Q,.85),Q*Q*Q*(Q*(6*Q-15)+10));function W(Q){let oe=0;for(let me=1;me<Q.length;me++)oe+=Math.hypot(Q[me].x-Q[me-1].x,Q[me].z-Q[me-1].z);let te=Math.min(600,Math.max(8,Math.ceil(oe/.08))),X=oe/te,ie=[Q[0]],he=1,pe=0;for(let me=1;me<te;me++){let K=Q[he-1],ae=Q[he],ce=Math.hypot(ae.x-K.x,ae.z-K.z);for(;me*X-pe>ce&&he<Q.length-1;)pe+=ce,he++,K=ae,ae=Q[he],ce=Math.hypot(ae.x-K.x,ae.z-K.z);let ke=(me*X-pe)/(ce||1);ie.push({x:K.x+(ae.x-K.x)*ke,z:K.z+(ae.z-K.z)*ke})}if(ie.push(Q.at(-1)),Q.length>2)for(let me=Math.ceil(2*(.4/X)**2)+6;me--;){let K=ie[0];for(let ae=1;ae<te;ae++){let ce=ie[ae];ie[ae]={x:ce.x*.5+(K.x+ie[ae+1].x)*.25,z:ce.z*.5+(K.z+ie[ae+1].z)*.25},K=ce}}return{p:ie,L:oe}}let C=.8,U=new j;function $(Q,oe,te,X,ie=Bc(oe.yaw-o.yaw)){let he=(X==="seated"?o.vel:U).clone().setY(0).clampLength(0,3);U.set(0,0,0),x={lens:c,T:te,from:{y:e.position.y,yaw:o.yaw,pitch:o.pitch},turn:ie,end:oe,way:te?W([{x:e.position.x,z:e.position.z},...Q,{x:oe.pos.x,z:oe.pos.z}]):null,coast:he,t:0,next:X}}function V(Q){let oe=Q.x-b.seat.x,te=Q.z-b.seat.z,X=b.fwd,ie=-oe*X.z+te*X.x,he=oe*X.x+te*X.z,pe=a(),me=ie<0?-1:1,K=[];if(he<.9&&!(Math.abs(ie)<1.2&&he>.2)){if(pe){let ae=R(me*2.1,0,-.3),ce=ae.x-Q.x,ke=ae.z-Q.z,ye=Math.min(1,Math.max(0,((pe.x-Q.x)*ce+(pe.z-Q.z)*ke)/(ce*ce+ke*ke||1)));Math.hypot(Q.x+ce*ye-pe.x,Q.z+ke*ye-pe.z)<1.1&&(me=-me)}(Math.abs(ie)<1.6||he<-.6)&&K.push(R(me*2.15,0,-.3)),K.push(R(me*1.35,0,.95))}else he>1.1&&K.push(R(Math.max(-.5,Math.min(.5,ie)),0,.9));return{list:K,way:me}}function H(){let{list:Q,way:oe}=V(e.position),te=B(),X=Bc(te.yaw-o.yaw);Math.abs(X)>2.6&&X*oe>0&&(X-=oe*2*Math.PI);let ie=0,he=e.position;for(let pe of[...Q,te.pos])ie+=Math.hypot(pe.x-he.x,pe.z-he.z),he=pe;$(Q,te,Math.min(7.2,Math.max(2.9,1.6+.85*Math.pow(ie,.62),2.2+.75*Math.abs(X))),"seated",X)}function N(Q,oe=null){if(!(!(b||oe)||E==="in"||E==="seated")){if(p=oe,E="in",i(!0),p){let te=p.pose(innerWidth/innerHeight),X=Bc(te.yaw-o.yaw);$([],te,Q?0:p.lasts(e.position.distanceTo(te.pos),Math.abs(X)),"seated",X),Q&&Z(0);return}Q?($([],B(),0,"seated"),Z(0)):H()}}function I(){if(E!=="seated"&&E!=="in")return;if(p){$([],p.out(o),p.up,"free"),E="out",i(!1);return}let Q=E==="seated"||e.position.distanceTo(b.seat)<1.6,oe=O(),te=Q?[]:V(e.position).list;$(te,oe,Q?1.7:2.2,"free"),E="out",i(!1)}function Z(Q){if(E!=="free"){if((E==="seated"||E==="in")&&n()&&I(),o.vel.set(0,0,0),o.goal?.set(0,0,0),x){let oe=x;oe.t=Math.min(oe.T,oe.t+Q);let te=oe.T>0?oe.t/oe.T:1,X=P(te),{from:ie,end:he}=oe;if(te<1){let{p:pe}=oe.way,me=oe.t<C?oe.t*(1-oe.t/C)**3:0,K=X*(pe.length-1),ae=Math.min(pe.length-2,Math.floor(K)),ce=K-ae;U.copy(e.position),e.position.set(pe[ae].x+(pe[ae+1].x-pe[ae].x)*ce+oe.coast.x*me,ie.y+(he.pos.y-ie.y)*X,pe[ae].z+(pe[ae+1].z-pe[ae].z)*ce+oe.coast.z*me),Q>0&&U.subVectors(e.position,U).divideScalar(Q),o.yaw=ie.yaw+oe.turn*X,o.pitch=ie.pitch+(he.pitch-ie.pitch)*X}else e.position.copy(he.pos),o.yaw=ie.yaw+oe.turn,o.pitch=he.pitch,U.set(0,0,0);o.lookX=o.lookY=0,l(oe.lens+((oe.next==="seated"?1:0)-oe.lens)*X),e.rotation.set(o.pitch,o.yaw,0,"YXZ"),oe.t>=oe.T&&(E=oe.next,x=null,p&&(E==="free"?p=null:p.settle()));return}E==="seated"&&(l(1),p?p.keep(o,Q,e.position):(o.pitch=Math.max(d.down,Math.min(d.high,o.pitch)),D(o.yaw,o.pitch,e.position)),e.rotation.set(o.pitch,o.yaw,0,"YXZ"))}}let re=null,ee=null,ne=0,Y=0,J=!1;t.addEventListener("pointerdown",Q=>{Q.isPrimary&&Q.button===0&&(ee={id:Q.pointerId,x:Q.clientX,y:Q.clientY,t:performance.now()})}),addEventListener("pointerup",Q=>{let oe=ee;if(ee=null,!oe||Q.pointerId!==oe.id)return;let te=Q.pointerType!=="mouse",X=te?12:6;Math.hypot(Q.clientX-oe.x,Q.clientY-oe.y)>X||performance.now()-oe.t>600||(E==="free"&&T(Q.clientX,Q.clientY,te)?N(!1):E==="free"&&re&&(y.set(Q.clientX/innerWidth*2-1,1-Q.clientY/innerHeight*2),e.updateMatrixWorld(),S.setFromCamera(y,e),re.hit(S.ray)&&N(!1,re)))}),t.addEventListener("pointermove",Q=>{if(Q.pointerType!=="mouse"||Q.buttons){J&&le(!1);return}let oe=Q.clientX,te=Q.clientY,X=()=>{ne=performance.now(),le(E==="free"&&T(oe,te,!1))};clearTimeout(Y),performance.now()-ne>60?X():Y=setTimeout(X,60)}),t.addEventListener("pointerleave",()=>le(!1));function le(Q){Q!==J&&(J=Q,document.body.classList.toggle("over-bench",Q))}return{addBench:m,addOccluder:g,get offer(){return re},set offer(Q){re=Q},tick:Z,sit:N,stand:I,pose:B,headAt:D,holds:()=>E!=="free",release(){E!=="free"&&(E="free",x=null,l(0),i(!1),p=null)},refit(){c&&h(c,f().fov,d.near)},lens:v,get state(){return E},get place(){return p},ready:()=>!!b&&s(),far:Q=>b?Math.hypot(Q.x-b.seat.x,Q.z-b.seat.z):1/0,get info(){return b&&{seat:b.seat.toArray(),fwd:b.fwd.toArray(),ground:r(b.seat.x,b.seat.z)}},LOOK:d}}function uv(e,t){let o=e.matrixWorld.clone().invert(),n=new Le,r=ci(o),a=new Vt,i=new et,s=new j,h=new j,d=[],v=new WeakMap;function c(w){if(!w.isPerspectiveCamera||w.isArrayCamera||!e.visible)return 0;w.updateWorldMatrix(!0,!1),n.multiplyMatrices(o,w.matrixWorld),s.setFromMatrixPosition(n);let E=s.z>t.z[1]?1:s.z<t.z[0]?-1:0;if(!E||s.y<.2||s.y>3.2)return 0;let x=t.z[E>0?1:0];if(Math.abs(s.z-x)>5)return 0;n.multiply(w.projectionMatrixInverse);for(let S=0;S<4;S++)if(h.set(S&1?1:-1,S&2?1:-1,-1).applyMatrix4(n),(h.z-x)*E<.1||(h.sub(s),h.z*E>=0)||(h.multiplyScalar((x-.4*E-s.z)/h.z).add(s),!(h.x>t.x[0]+.6&&h.x<t.x[1]-.6&&h.y>-.35&&h.y<3.3)))return 0;return E}function p(w){w?.visible&&(w.visible=!1,d.push(w))}function f(w,E){if(!w.visible||w.castShadow||!w.geometry.boundingBox)return;let x=v.get(w);x||(w.updateWorldMatrix(!0,!1),x=w.geometry.boundingBox.clone().applyMatrix4(n.multiplyMatrices(o,w.matrixWorld)),v.set(w,x)),(E>0?x.max.z<t.z[1]-1.5:x.min.z>t.z[0]+1.5)&&p(w)}function l(w,E,x,S){let y=c(w);if(y){if(p(E),S){n.multiplyMatrices(w.projectionMatrix,w.matrixWorldInverse).multiply(e.matrixWorld),a.setFromProjectionMatrix(n);let m=t.z[y>0?1:0],g=(M,_)=>{!M.visible||!M.geometry.boundingBox||(i.copy(r.local(M,_)),y>0?i.min.z=Math.max(i.min.z,m-.45):i.max.z=Math.min(i.max.z,m+.45),(i.isEmpty()||!a.intersectsBox(i))&&r.omit(M))};for(let{mesh:M,drift:_}of S)g(M,_);for(let M of x)g(M.mesh,1.05);return}for(let m of x)f(m.mesh,y)}}function b(){for(r.end();d.length;)d.pop().visible=!0}return{covered:c,begin:l,end:b}}var mv=[.003,.006],Nc=6e3;function dv({camera:e,size:t=512,share:o=.05,knobs:n={}}){let r=[],a=[],i=new j,s=new j;function h(c,p=0){c.geometry.boundingSphere||c.geometry.computeBoundingSphere(),r.some(f=>f.o===c)||r.push({o:c,least:p})}function d(){if(n.lakeLevels===!1)return;let c=.5*t*Math.abs(e.projectionMatrix.elements[5])/o;for(let{o:p,least:f}of r){let l=p.geometry,b=l.index,w=l.boundingSphere;p.getWorldScale(s);let E=i.copy(w.center).applyMatrix4(p.matrixWorld).distanceTo(e.position)-w.radius*Math.max(s.x,s.y,s.z),x=b;for(let{error:S,index:y}of p.userData.lod?.fine||[])y.count<x.count&&(S<=f||E>S*c)&&(x=y);x!==b&&(a.push(p,b),l.setIndex(x))}}function v(){for(;a.length;){let c=a.pop();a.pop().geometry.setIndex(c)}}return{add:h,mirror:d,main:v,list:r}}var Hc=5e4,hv=e=>e.isInterleavedBufferAttribute?e.data:e,Wc=e=>{let t=e.getWorldScale(new j);return Math.max(t.x,t.y,t.z)||1};function pv(e,t){let o=new Set;for(let r of t){for(let a of Object.values(r.geometry.attributes))o.add(hv(a));r.geometry.index&&o.add(r.geometry.index)}let n=[];return e.traverse(r=>{r.isMesh&&r.geometry&&Object.values(r.geometry.attributes).some(a=>o.has(hv(a)))&&n.push(r)}),n}function vv(e,t,{workerUrl:o,ratio:n=.2,error:r=.03,far:a=null,farOnly:i=[],keep:s=new Set}){return new Promise((h,d)=>{let v;try{v=new Worker(o,{type:"module"})}catch(w){d(w);return}let c=[],p=performance.now(),f=0,l=(w,E,x,S)=>{let y=w.geometry,m=y.index,g=y.attributes.position;if(!m||!m.array||!g||y.groups.length)return;let M=g.count,_=new Float32Array(M*3);for(let z=0;z<M;z++)_[z*3]=g.getX(z),_[z*3+1]=g.getY(z),_[z*3+2]=g.getZ(z);let k=new Uint32Array(m.array);c.push({id:f,o:w,level:E,before:k.length/3,n:M}),v.postMessage({id:f++,index:k,positions:_,target:Math.max(3,Math.floor(k.length*x/3)*3),error:S/Wc(w),lock:E==="near"},[k.buffer,_.buffer])};for(let w of e)l(w,"near",w.userData.lightenRatio||n,w.userData.lightenError||r),a&&l(w,"far",a.ratio,a.error);if(a)for(let w of i)l(w,"far",a.ratio,a.error);if(!c.length){v.terminate(),h([]);return}let b=new Map;v.onerror=w=>{v.terminate(),d(w.error||new Error(w.message))},v.onmessage=({data:{id:w,index:E}})=>{if(b.set(w,E),b.size<c.length)return;v.terminate();for(let y of t)y.geometry.dispose();let x=new Map;for(let y of c){let m=b.get(y.id),g=new we(y.n<=65536?new Uint16Array(m):m,1),M=y.o.userData.lod||(y.o.userData.lod={near:y.o.geometry.index,far:null,on:"near"});y.level==="near"?(y.o.geometry.setIndex(g),M.near=g):M.far=g;let _=x.get(y.o)||x.set(y.o,[y.o.name,y.before,y.before,y.before]).get(y.o);_[y.level==="near"?2:3]=m.length/3}for(let y of t)s.has(y.geometry)||Yr(y,new Set);let S=[...x.values()];S.forEach(y=>y.push(Math.round(performance.now()-p))),h(S)}})}function hl(e){return e.filter(t=>t.geometry.index&&t.geometry.index.array&&t.geometry.attributes.position&&!t.geometry.groups.length).map(t=>{let o=t.geometry.attributes.position,n=o.count,r=new Float32Array(n*3);for(let a=0;a<n;a++)r[a*3]=o.getX(a),r[a*3+1]=o.getY(a),r[a*3+2]=o.getZ(a);return{o:t,positions:r,index:new Uint32Array(t.geometry.index.array),n,scale:Wc(t)}})}function xv(e,{workerUrl:t,ratio:o=.04,error:n=.4,fine:r=null,later:a=i=>i()}){return new Promise((i,s)=>{let h;try{h=new Worker(t,{type:"module"})}catch(f){s(f);return}let d=performance.now(),v=new Map,c=[];for(let f of e)if(f.before=f.index.length/3,o&&c.push({j:f,ratio:o,error:n}),r)for(let l of r.errors)c.push({j:f,ratio:0,error:l,fine:!0});let p=c.length;if(!p){h.terminate(),i([]);return}h.onerror=f=>{h.terminate(),s(f.error||new Error(f.message))},h.onmessage=({data:{id:f,index:l}})=>{let{j:b,error:w,fine:E}=c[f],x=new we(b.n<=65536?new Uint16Array(l):l,1),S=v.get(b)||v.set(b,[b.o.name,b.before,0]).get(b),y=b.o.userData.lod||(b.o.userData.lod={near:b.o.geometry.index,far:null,on:"near"});if(E?((S.fine||={})[w]=l.length/3,l.length<y.near.count/2&&((y.fine||=[]).push({error:w,index:x}),y.fine.sort((m,g)=>m.error-g.error))):(y.far=x,S[2]=l.length/3),--p===0){if(h.terminate(),r)for(let{o:g}of e){let{near:M,fine:_}=g.userData.lod;_&&a(()=>Cc(g,r.moving.includes(g)?_.at(-1).index:M))}let m=[...v.values()];m.forEach(g=>g.push(Math.round(performance.now()-d))),i(m)}},c.forEach(({j:f,ratio:l,error:b},w)=>{let E=c[w+1]?.j!==f,x=E?f.index:f.index.slice(),S=E?f.positions:f.positions.slice();h.postMessage({id:w,index:x,positions:S,target:Math.max(3,Math.floor(f.before*l)*3),error:b/f.scale,lock:!1},[x.buffer,S.buffer]),E&&(f.index=f.positions=null)})})}var Xy=e=>{let t=e.getWorldScale(new j),o=Math.max(t.x,t.y,t.z);return o/Math.min(t.x,t.y,t.z)<1.01?null:t.toArray().map(n=>n/o)};function Pc(e){return e.filter(t=>(t.userData.lod?.near||t.geometry.index)?.array&&t.geometry.attributes.position&&!t.geometry.groups.length).map(t=>{let o=t.geometry,n=o.attributes.position.count,r=a=>{let i=new Float32Array(n*a.itemSize);for(let s=0,h=0;s<n;s++)for(let d=0;d<a.itemSize;d++)i[h++]=a.getComponent(s,d);return i};return{o:t,n,index:new Uint32Array((t.userData.lod?.near||o.index).array),positions:r(o.attributes.position),scale:Wc(t),stretch:Xy(t),attributes:Object.keys(o.attributes).filter(a=>a!=="position"&&!/^(_tree_id|_height|_phase|aDye|aCloth)$/.test(a)).map(a=>({name:a,size:o.attributes[a].itemSize,array:r(o.attributes[a])}))}})}function gs(e,t=3e3,o=()=>!1){let n=new Map,r=[];e.traverse(i=>{i.isMesh&&n.set(i.geometry,(n.get(i.geometry)||0)+1)});let a=i=>{for(;i;i=i.parent)if(i.userData.graded)return!0;return!1};return e.traverse(i=>{let s=i.geometry;!i.isMesh||!i.frustumCulled||/grass/.test(i.name)||i.isSkinnedMesh||i.isInstancedMesh||i.isBatchedMesh||s.isInstancedBufferGeometry||Array.isArray(i.material)||!s.index||(i.userData.lod?.near||s.index).count<t*3||s.groups.length||s.morphAttributes.position||s.drawRange.start||s.drawRange.count!==1/0||i.onBeforeRender!==Cr.prototype.onBeforeRender||n.get(s)>1||s.userData.dynamic||i.userData.dynamic||i.userData.lod?.fine||Object.values(s.attributes).some(h=>h.isInstancedBufferAttribute||h.usage===Ps)||a(i)||o(i)||r.push(i)}),r}function Oc(e,{workerUrl:t,errors:o=[.003,.006,.01,.02],each:n=()=>{}}){return new Promise((r,a)=>{if(!e.length){r([]);return}let i;try{i=new Worker(t,{type:"module"})}catch(c){a(c);return}let s=[],h=performance.now(),d=0,v=()=>{let{o:c,index:p,positions:f,attributes:l,scale:b,stretch:w}=e[d];i.postMessage({mesh:{index:p,positions:f,attributes:l,scale:b,stretch:w,errors:o,keep:c.userData.keepThin??.5}})};i.onerror=c=>{i.terminate(),a(c.error||new Error(c.message))},i.onmessage=({data:c})=>{let p=e[d],f=p.o.userData.lod||={near:p.o.geometry.index,far:null,on:"near"},l=f.near.count,b=[p.o.name,p.index.length/3,l/3];c.forEach((w,E)=>{w.length>l/1.5||(l=w.length,b.push(l/3),(f.fine||=[]).push({error:o[E],index:new we(p.n<=65536?new Uint16Array(w):w,1)}))}),s.push(b),n(p),p.index=p.positions=p.attributes=null,++d<e.length?v():(i.terminate(),s.ms=Math.round(performance.now()-h),r(s))},v()})}function Cc(e,t){let o=null;e.userData.castIndex=t,e.onBeforeShadow=()=>{o=e.geometry.index,e.geometry.setIndex(t)},e.onAfterShadow=()=>{o&&e.geometry.setIndex(o),o=null}}function gv(e=!1){let t=[],o=new Float64Array(16);return{add:n=>{t.push(n)},get waiting(){return t.length},look({matrixWorld:{elements:n}}){let r=0;for(let a=0;a<16;a++)r=Math.max(r,Math.abs(n[a]-o[a])),o[a]=n[a];if(e||r>.002)for(;t.length;)t.shift()()}}}function or({at:e=80,back:t=65}){let o=[],n=new j,r=new j;function a(p){p.geometry.boundingSphere||p.geometry.computeBoundingSphere(),o.push(p)}let i=!1;function s(p){i=!1;for(let f of o){let l=f.userData.lod;if(!l||!l.far)continue;n.copy(f.geometry.boundingSphere.center).applyMatrix4(f.matrixWorld),f.getWorldScale(r);let b=n.distanceTo(p.position)-f.geometry.boundingSphere.radius*Math.max(r.x,r.y,r.z);l.on==="near"&&b>(l.at??e)?(f.geometry.setIndex(l.far),l.on="far",i=!0):l.on==="far"&&b<(l.back??t)&&(f.geometry.setIndex(l.near),l.on="near",i=!0)}}function h(p){return s(p),i}function d(){for(let p of o){let f=p.userData.lod;f&&f.far&&f.on==="near"&&p.geometry.setIndex(f.far)}}function v(){for(let p of o){let f=p.userData.lod;if(f&&f.far&&f.on==="near"){let l=f.drawn||f.near;p.geometry.index!==l&&p.geometry.setIndex(l)}}}function c(p,f,l=1/3){for(let b of o){let w=b.userData.lod;if(!w.fine)continue;n.copy(b.geometry.boundingSphere.center).applyMatrix4(b.matrixWorld),b.getWorldScale(r);let E=n.distanceTo(p.position)-b.geometry.boundingSphere.radius*Math.max(r.x,r.y,r.z),x=w.on==="far"?w.far:w.near;for(let{error:S,index:y,from:m=0}of w.fine)y.count<x.count&&E>(w.drawn===y?.9:1)*Math.max(m,S*f/l)&&(x=y);w.drawn=x,b.geometry.index!==x&&b.geometry.setIndex(x)}}return{add:a,update:h,meshes:o,mirror:d,main:v,eye:c}}var Cn=typeof WebAssembly=="object"&&Gl.supported,Io=Cn?Gl:(await import("./meshopt_decoder_reference.module-4HGMMLP2.js")).MeshoptDecoder;Cn||console.warn("WebAssembly is unavailable here: the world decodes in plain JS (slower)");Ul();V0();$0();var Eo="v1034",lf="9f83aca2",Nv,Yy=new Promise(e=>{Nv=e}),De=new URLSearchParams(location.search).has("dev");De&&document.body.classList.add("dev");var Hv=Promise.resolve(Ah).then(Rm),be=new URLSearchParams(location.search),yo=matchMedia("(hover: none) and (pointer: coarse)").matches,Ie={lodOff:!1,lodRangeOff:!1,mirrorKeep:void 0,kuwLoop:!1,shadow:0,noMirror:!1,mirrorEveryFrame:!1,shadowEveryFrame:void 0,shadowHold:!1,mirrorHold:void 0,mirrorHoldMode:"direction",shadowCache:!0};window.KNOBS=Ie;Ie.slim=Zl;var Rr=be.has("capture")?null:Oh(),cf=Ii&&!Rr;Rr&&Nh();var{WORLD_URL:Wv,GLB_URL:Pv,GLB_ABS:jc,GLB_BYTES:yv,halfMeadow:Zy,MEADOW_URL:Qy,MEADOW_ABS:Jy,MEADOW_SOURCE:Bl,MEADOW_REST_URL:ew,MEADOW_REST_ABS:Ov}=yu(be,De,yo&&Cn);window.WORLD_URL=Wv;var Nr=lv({onReport:Dh,onEnd:()=>{qo.readyAt||(qo.readyAt=performance.now()),setTimeout(()=>document.body.classList.add("ready"),Ii?1800:300)}}),ff,Cv=new Promise(e=>{ff=e}),Fv=async e=>{let t=cf?await Hh(jc,Eo,yv):null;return Re(()=>ai({url:Pv,abs:jc,blob:t,size:yv,asked:e,cache:!Wv&&!De&&!t?"background":!1},(o,n)=>{kt({type:"progress",loaded:o,total:n}),n-o<25e4&&ff()}),"the island",In)},Iv=e=>(console.error("island_world.glb failed to load",e),Nn("The island could not load."),null),tw=performance.now(),qv=null,wv=cf?null:new Promise(e=>{qv=e}),uf=cf?null:Fv(qv).catch(Iv),Gv=P1(Eo),ow=yo&&!(De&&be.has("phonesky"))?C1(!0,lf):null;wv&&await Promise.race([wv,new Promise(e=>setTimeout(e,100))]);var ge=(()=>{try{return new Gf({powerPreference:yo?"high-performance":"default",antialias:be.has("aa"),preserveDrawingBuffer:be.has("capture")})}catch(e){throw Nn("This browser could not start WebGL 2 for the island."),e}})();ge.debug.checkShaderErrors=De;uf||=Fv().catch(Iv);var Kc=()=>Re(ql(()=>import("./ktx2-loader-BCE3HQLV.js"),"the texture reader"),"the texture reader",In),Uv=/island_world_phone/.test(Pv),zl=Nm(ge),Vv=async(e,t)=>zl?new di:Object.assign(new(await e).KTX2Loader().setWorkerLimit(Fl).setTranscoderPath(new URL("./basis/",location.href).href).detectSupport(ge),{early:t}),mf=Uv&&!zl?Kc():null,nw=mf&&O1();for(let e of[mf,window.GRIDS_FETCH])e?.catch(()=>{});yo&&zc(ge,4);var rw=Promise.all([z1(ge,{size:yo?512:1024}),R1(ge,yo?512:1024),A1(ge)]);w2(ge,()=>Nr.state!=="done"?!1:(ef.last&&!(Rr&&performance.now()-Se.ready<6e4)&&Ph({...ef.last,hour:ko?.turn??0,bench:Ue.state!=="free"&&!Ue.place}),!0));ge.shadowMap.enabled=!0;ge.shadowMap.type=_f;var aw=e=>Re(()=>import("./detect-gpu-N7LOP73L.js"),"the table of GPUs").then(t=>t.getGPUTier(e)),Pn=!yo&&!be.get("tier")&&!be.has("capture")?await fr(aw({glContext:ge.getContext(),benchmarksURL:"./gpu-benchmarks"}).catch(()=>null),"the table of GPUs",4e3):null,df=!!(Pn&&Pn.type==="BENCHMARK"&&Pn.tier<=1),sw=df||!Cn;Cn||console.info("no WebAssembly (the JavaScript optimizer is blocked here): the light tier");Pn&&console.info(`gpu: ${Pn.gpu||"?"} rank ${Pn.tier} (${Pn.type})${Pn.fps?" (~"+Pn.fps+" fps in the table)":""}${df?" - the light tier":""}`);var $v=!1,Fc=null,Uo=G2({renderer:ge,q:be,touchFirst:yo,dev:De,knobs:Ie,mirrorTarget:()=>Mo&&Mo.userData.mirror,onDprChange:()=>{$v&&At.resize()},light:sw,hooks:{samples:e=>{let t=At.samples;return At.setSamples(e),t},kuwHalf:e=>{let t=At.kuwaharaHalf;return At.setKuwaharaHalf(e),t},bladeNear:e=>{let t=Ls.value;return Ls.value=e,ii({near:e,far:Pl.value,from:Br.value.x,to:Br.value.y,feet:Ol.value}),t}}}),ue=Uo.memory,qo=Uo.TIER;be.get("rocks")!=="0"&&Oi(ue);var iw=be.get("bench")==="cut"?Promise.resolve(null):Bd(ue);ue&&zc(ge,4);window.TIER=qo;window.applyDpr=Uo.applyDpr;Object.assign(ge.domElement.style,{display:"block",width:"100%",height:"100%",objectFit:"cover"});ge.setDrawingBufferSize(innerWidth,innerHeight,Uo.fitDpr(Uo.dpr));addEventListener("resize",Uo.requestResize);ge.toneMapping=Tf;ge.outputColorSpace=Lo;document.getElementById("app").appendChild(ge.domElement);var xe=new Ro;be.has("noorder")||Nu(Ne,ge,xe);var Xc=null,Bt=Yp(),jv=e=>{let t=window.HOUSE_WALK;return t?.ajar?t.windows?.glass(e)||null:Tr?.from(e.position)?Tr:null},lw=vp(xe,yn,Ie,jv,()=>of,Bt,e=>Ie.storeys!==!1&&window.HOUSE_WALK?.ajar&&window.HOUSE_WALK.storeys?.from(e)||null,e=>Xc?.from(e.position)?Xc:null);xe.background=new no("#8b95ab");xe.fog=new Uf("#98a0b2",900,3400);var Yc={value:null},Ts={value:new j(.84,.242,.485).normalize()},hf={value:1},bv=window.GRIDS_FETCH,On=await Re(ql(async()=>{let e=bv||fetch("./world-grids.bin?v="+Eo);bv=null;let t=await e;if(!t.ok)throw new Error("world-grids.bin "+t.status);return Am(await t.arrayBuffer())},"the ground"),"the ground",In).catch(e=>{throw Nn("The island could not load."),e});Xc=u2(On.island);var cw=s2(On.island),za={...On.profile,originalGround:On.ground},Qe=lu?cu(On.island,.02,{trunk:vn}):null,Kv=za.offsets[se.nodes.house],qe={state:"idle",pending:!1,door:null,load:()=>{}},zt={value:1};for(let e of Object.values(Fi.views))for(let t of["eye","target"])e[t][1]+=Kv;var Dr=[],Nl={value:f1(new Yf,"./interior-warm.webp?v="+lf,"the room's paint")};ue&&(Nl.value.userData.halved=!0);Dr.push(Nl.value);Nl.value.colorSpace=Lo;var Hr=be.has("capture")||matchMedia("(prefers-reduced-motion: reduce)").matches,fw=!ue&&(!Hr||De||be.has("capture")),to=F1({scene:xe,build:lf,plate:ow,phone:ue&&!(De&&be.get("phonesky")==="0"),visibleSun:Ts,visibleSunOn:hf,billow:fw,still:Hr,halve:e=>{ue?ui(e,1024):De&&be.get("sky")==="half"&&ui(e,1024)}});Dr.push(to.panoTex);to.billowTex&&Dr.push(to.billowTex);Yc.value=to.panoTex;window.SKY=to;var Xv=av({canvas:ge.domElement}),{camera:de,controls:pf,heroFov:Yv,HORIZON:vf,applyHorizon:Hl,LOOKAT:Ll,setCamMode:Zv,restoreHero:xf,restoreDefault:Qv}=Xv,gf=e=>(...t)=>(Ue.release(),e(...t));window.LOOKAT=gf(Ll);window.restoreHero=gf(xf);window.restoreDefault=gf(Qv);var{COLLIDE:co,groundY:rt,registerBox:_v,registerLine:uw,buildGroundGrid:mw,collideCamera:Jv,brake:dw}=F2({camera:de,grid:On.island}),La=E2({groundY:rt});window.COLLIDE=co;window.groundY=rt;var Go=q2({camera:de,controls:pf,groundY:rt,locked:()=>qe.pending,canvas:ge.domElement,hud:document.getElementById("hud"),stickEl:document.getElementById("stick"),collideCamera:(e,t,o)=>{Ue.holds()?(co.rise=0,co.stood=NaN):Jv(e,t,o)},brake:(e,t,o)=>{Ue.holds()||dw(e,t,o)},fov0:Yv(innerWidth/innerHeight),touchFirst:yo,onHeroKey:()=>{Ue.release(),xf()}});Xv.bindFly(Go);var{FLY:Gt,MOVE:Zc,fly:ex,walk:tx}=Go;await new Promise(e=>setTimeout(e,0));var eo=Zm({scene:xe,camera:de,groundY:rt,still:Hr,lightTier:ue,wind:()=>bt.gust.value});window.LIFE=eo;await new Promise(e=>setTimeout(e,0));var ox=[],Ms=null,Ic=(e,...t)=>{Ms?Ms[e](...t):ox.push([e,t])},hw=()=>Re(()=>import("./songbird-LOXZ7SLH.js"),"the goldfinch").then(async({createSongbird:e})=>{let t=e({scene:xe,camera:de,groundY:rt,obstacles:co,still:be.has("capture"),calm:Hr&&!be.has("capture"),sunward:Ts,visitor:()=>({seated:Ue.state==="seated"&&!Ue.place||ft?.seated,indoors:!!window.HOUSE_WALK?.walking,free:Nr.state==="done"}),hour:()=>ko?.dark?1:0});for(let[o,n]of ox)t[o](...n);t.root.visible=t.shade.visible=!1;{let o=[];for(let n of[t.root,t.shade])n.traverse(r=>r.isMesh&&o.push(r));await At.prepare(xe,de,o)}window.SONGBIRD=Ms=t}).catch(e=>console.warn("the goldfinch did not come",e));window.MOVE=Zc;var nx=()=>Go.KEYS.w||Go.KEYS.a||Go.KEYS.s||Go.KEYS.d||!!(Zc.f||Zc.r),Ue=fv({camera:de,canvas:ge.domElement,FLY:Gt,groundY:rt,trunk:()=>co.trunk,moving:nx,enabled:()=>Nr.state==="done"&&Gt.on&&!qe.pending,lens:(e,t,o)=>{vf.hold=1-e;{let n=window.HOUSE_WALK?.within?.08:co.close?kc:1.5;de.near=n+(o-n)*Math.min(1,e*2.4)}de.fov=Gt.fov0+(t-Gt.fov0)*e,Hl()},onChange:e=>{document.body.classList.toggle("seated",e),Ue.place?(Ue.place.dim(e),vw()):pw(e)}});De&&(window.OPENING=Nr,window.SEAT=Ue);var ko=null,Qc=null;function pw(e){ko?ko.sit(e):e&&yf()}function yf(){return ar?Qc||=Re(()=>import("./hours-BVF626OA.js"),"the hours").then(({createHours:e})=>{let t=[];return xe.traverse(o=>{o.material?.name?.startsWith(se.prefixes.houseWindow)&&o.geometry.attributes.position.count===4&&t.push(o)}),e({renderer:ge,scene:xe,camera:de,sky:to,sea:Mo,sun:sr,oilSun:ct,shadow:Ce,post:At,seat:Ue,groundY:rt,panes:t,home:xe.getObjectByName(se.nodes.house),house:()=>window.HOUSE_WALK,warpAt:mo.has("warp")?o=>mx(o,Ss):null,life:eo,phone:ue,still:Hr})}).then(e=>(ko=e,De&&(window.HOURS=e),e.sit(!Ue.place&&(Ue.state==="in"||Ue.state==="seated")),e)).catch(e=>{Qc=null,console.warn("the hours did not load",e)}):null}var Tl=null,Sv=null;function vw(){let e=Ue.place;ar&&(Sv||=Re(()=>import("./loft-sights-H3GMEPPJ.js"),"the loft's sights").then(({createLoftSights:t})=>{Tl=t({renderer:ge,scene:xe,camera:de,sea:Mo,post:At,groundY:rt,still:Hr,pose:e.pose(innerWidth/innerHeight),hour:()=>ko?.turn??0,sails:()=>((ko?.on?ko.U.uDrift.value:0)+to.shift.value)*2*Math.PI,swell:to.grown,plate:to.panoTex,phone:ue}),De&&(window.LOFTDAY=Tl)}).catch(t=>{Sv=null,console.warn("the loft's sights did not load",t)}))}var qc=null,Ev=!1,Gc=null,Mv=!1;function xw(){let e=window.HOUSE_WALK?.foot>2.6;e&&!Mv&&(Mv=!0,Re(()=>import("./loft-seat-4AHBXNYP.js"),"the seat in the loft").then(n=>{Gc=n.loftSeat({walk:window.HOUSE_WALK,still:Hr,free:()=>Nr.state==="done"&&!qe.pending,taken:()=>!!ft?.busy||en().asks}),De&&(window.LOFTSEAT=Gc)}).catch(n=>console.warn("no cushions to sit on",n)));let t=Ue.place||(e?Gc:null),o=(t||Ue).far(de.position);if(!t&&o<16&&!Qc&&Ue.ready()&&!be.has("capture")&&yf(),qc)return qc.near(o,t,de.position);Ev||!(t||o<16&&Ue.ready())||(Ev=!0,Re(()=>import("./bench-prompt-CTMAQKX2.js"),"the words by the bench").then(({createBenchPrompt:n})=>{qc=n({seat:Ue,touch:yo,taken:()=>!!ft?.busy||!!window.HOUSE_WALK?.walking||en().asks||!!document.querySelector(".seat-chip.on")})}).catch(n=>console.warn("no words by the bench",n)))}var Jc=!1,ef=Ch({camera:de,fly:Gt,free:()=>Nr.state==="done"&&Gt.on&&Ue.state==="free"&&!ft?.busy&&!qe.pending&&!window.SCROLL?.busy&&!window.HOUSE_WALK?.guiding&&!window.HOUSE_WALK?.climbing}),Sl=null,El=null,rr=null,pl=[],Lt=[eo.insects.mesh,eo.insects.wings],tf,of=[],Tr=null,vl=null,Hn=or({at:38,back:32}),bs=or({at:54,back:51}),rx=or({at:34,back:28}),Ml=or(ue?{at:45,back:40}:{at:90,back:80}),ln=ue&&Cn&&!be.has("fulldetail")?[]:null,gw=ue&&Cn&&!be.has("fulldetail"),Ar=!ue&&Cn&&!(De&&be.get("mirrorlod")==="0")?[]:null,xl=Ar?dv({camera:de,knobs:Ie}):null,kv=[.003,.01],ax=Ar?or({at:1/0,back:-1/0}):null,Wl=ue&&!be.has("fullmeadow"),Jt=[],Mo=null,ar=null,sx=xi(2.45,za),{WIND:bt,Wind:ks,Grass:Tt,Cloth:Ge}=iv({islandTop:sx,clothWorkerUrl:new URL("./cloth-worker.js?v="+Eo,import.meta.url).href,syncCloth:be.has("syncCloth"),field:ue?[96,48]:[160,80]});Ge.eye=de.position;Ge.start();var{Tree:Wt,TREE_VOLUME:yw,BARK_DECL:ww,BARK_GIRTH:bw}=ov({wind:()=>ks,collide:co}),_w=Gv.crown,Sw=Gv.foot,Ew={value:new no(.269,.1863,.1262)},zv=null,cn=null,ix=null,Al=null,zs=x2(ue?{keep:.4,mirrorKeep:.3,scale:1.38,mirrorScale:1.38,far:{keep:.22,from:28,to:44,scale:1.4}}:{keep:1,mirrorKeep:.56,scale:1.1,mirrorScale:1.75}),Pl={value:ue?.06:.25},Br={value:new Me(ue?6:5,ue?60:38)},Ls={value:ue?.2:1},lx={value:ue?2.04:1e3},Ol={value:ue?.26:0};ii({near:Ls.value,far:Pl.value,from:Br.value.x,to:Br.value.y,feet:Ol.value});var Cl=bu[ue?"phone":"desk"],cx={value:new Me(...Cl.bare)},fx={value:new ot(...Cl.kin)},Mw={value:new Me(...Cl.rise)};Yl(Cl.bare);ue&&(Zl.eye=15);De&&(window.NEARGRASS={BARE:cx,KIN:fx,setBare:Yl,near:e=>{Ls.value=e,ii({near:e,far:Pl.value,from:Br.value.x,to:Br.value.y,feet:Ol.value})}});var Wn=ue?or({at:80,back:65}):null,Sa=ue?or({at:1/0,back:-1/0}):null,ys=null,_s=gv(be.has("capture"));window.CROWN=cn;De&&(window.CROWNVIEW={get view(){return Al},K:He});var Co={level:{value:.02}};rp(Hv,Co.level);var Ss=new et,ct=Ts,Ce={map:{value:null},near:{value:null},matrix:{value:new Le},size:{value:new Me(2048,2048)},on:{value:0},lite:{value:ue&&!be.has("fulldetail")&&!(De&&be.get("shlite")==="0")?1:0}},ux={value:0},Rl={value:1},wf={value:ue?.35:.25},nf={c:{value:new j},h:{value:new j(1,1,1)}},Ea=null,Fo={c:{value:new ot(0,0,1,0)},half:{value:new Me(0,0)},hc:{value:new ot(0,0,1,0)},hh:{value:new Me(0,0)}};function mx(e,t){let o=[.6436,-.7654],n=[-.7654,-.6436],r=e.x+1.75,a=e.z+4.387,i=r*o[0]+a*o[1],s=r*n[0]+a*n[1],h=t.max.y-t.min.y,d=Math.min(1,Math.max(0,(e.y-t.min.y)/h)),v=(S,y,m)=>{let g=Math.min(1,Math.max(0,(m-S)/(y-S)));return g*g*(3-2*g)},c=i/6.87,p=s/4.63,f=S=>Math.min(1.2,Math.max(-1.2,S)),l=-.16*(1-c*c)*v(.45,1,d)+.045*Math.sin(c*5.1+1.3)*v(.4,.62,d),b=.055*d*(.6+.4*Math.sin(c*2.3+.7))*f(p),w=.04*d*(.6+.4*Math.sin(p*2.9+2.1))*f(c),E=n[0]*b+o[0]*w+.018*Math.sin(e.y*1.7+i*.9)*d,x=n[1]*b+o[1]*w+.018*Math.sin(e.y*1.3+s*1.1)*d;return new j(E,l,x)}var kw={value:br.points.slice(0,-1).map((e,t)=>new ot(...e,...br.points[t+1]))},zw=`
  varying vec2 vEntryRest;
  varying float vBladeH;

  uniform mat4 uShMatrix;
  varying vec4 vShCoord;
  ${es}
  ${Ri}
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
  const float ISLAND_TOP = ${sx.toFixed(2)};
  float whash(vec2 p){ return fract(sin(dot(p, vec2(127.1,311.7)))*43758.5453); }
  float wnoise(vec2 p){
    vec2 i = floor(p), f = fract(p);
    f = f*f*(3.0-2.0*f);
    return mix(mix(whash(i), whash(i+vec2(1,0)), f.x),
               mix(whash(i+vec2(0,1)), whash(i+vec2(1,1)), f.x), f.y);
  }

  float stw(float x){ float t = abs(fract(x + 0.5) * 2.0 - 1.0); return t * t * (3.0 - 2.0 * t); }
`,Lv=`varying float vBladeSide, vBladeNear, vBladeAlong, vGust; varying vec3 vBladeW, vDeep;
`,Lw=`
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
  #endif`,Tw=ue?`
  vDeep=mix(mix(vec3(1.14,1.16,1.12),vec3(.68,.74,.74),clamp(vBladeH,0.,1.)),vec3(.90,.92,.93),smoothstep(45.,110.,length(cameraPosition.xz-vEntryRest)))*mix(mix(vec3(.38,.58,.54),vec3(1.10,1.24,.92),turfMass(vEntryRest,.10)),vec3(1.),smoothstep(58.,86.,length(cameraPosition.xz-vEntryRest)));`:`
  { float off_=length(cameraPosition.xz-vEntryRest), near_=1.-smoothstep(16.,40.,off_), here_=1.-smoothstep(58.,86.,off_); vDeep=vec3(.90,.92,.93);
  if(near_>0.){ vec2 q=vEntryRest; float hill=turfMass(q,.10), open_=smoothstep(.02,mix(.92,.56,hill),clamp(vBladeH,0.,1.));
    vDeep=mix(vDeep,mix(mix(mix(vec3(.66,.78,.84),vec3(.38,.51,.58),hill),vec3(.94,.97,.97),smoothstep(.22,.46,(cameraPosition.y-1.)/max(off_,1.))),mix(vec3(.96,.98,.97),vec3(1.04,1.06,1.03),hill),open_)*mix(.93,1.06,smoothstep(4.,27.,off_)),near_); }
  if(here_>0.){ float mass_=turfMass(vEntryRest,.10); vDeep*=mix(vec3(1.),mix(vec3(.38,.58,.54),vec3(1.44,1.48,.95),mass_)*turfAir(vEntryRest,mass_),here_); } }`,Aw=`
  { float off_=length(cameraPosition.xz-vEntryRest), above_=smoothstep(.10,.26,(cameraPosition.y-3.4)/max(off_,6.)); vDeep*=mix(1.,${ue?".75":".93"}/mix(.74,1.24,clamp(vBladeH,0.,1.)),above_); }`,Rw="diffuseColor.rgb *= 1. + vGust * vec3(.62, .52, .30) * (.30 + .70 * smoothstep(.10, .80, vBladeH));";function ba(e,t,o=!1,n=[1,1,1],r=!1,a=!1,i=!1,s=null){let[h,d,v]=n.map(c=>c.toFixed(4));e.onBeforeCompile=c=>{if((t==="blade"||t==="tree")&&(c.uniforms.uGardenBrush=pn()),c.uniforms.uWt=bt.t,t==="blade"&&(c.uniforms.uWindMean=bt.spd,c.uniforms.uGustDir=bt.gust,c.vertexShader=`uniform float uWindMean; uniform vec3 uGustDir;
`+c.vertexShader),t==="tree"&&s&&Object.assign(c.uniforms,s),c.uniforms.uMirror=ux,c.uniforms.uLod=Rl,c.uniforms.uLodFar=Pl,c.uniforms.uLodNear=Ls,c.uniforms.uLodFeet=Ol,c.uniforms.uLodRamp=Br,c.uniforms.uWidenMax=lx,c.uniforms.uBare=cx,c.uniforms.uKin=fx,c.uniforms.uRise=Mw,c.uniforms.uMirrorKeep=wf,c.uniforms.uMirrorScale=Eu,c.uniforms.uStepC=Fo.c,c.uniforms.uStepHalf=Fo.half,c.uniforms.uHouseC=Fo.hc,c.uniforms.uHouseHalf=Fo.hh,Qe&&t==="blade"&&(Object.assign(c.uniforms,Qe.uniforms),c.vertexShader=Vn+gn+Zs+c.vertexShader,c.fragmentShader=Vn+gn+c.fragmentShader),t==="tree"&&(c.vertexShader=c.vertexShader.replace("#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )","#if 1")),t==="tree"&&o&&(c.vertexShader=kd+c.vertexShader.replace("#include <beginnormal_vertex>",`#include <beginnormal_vertex>
 objectNormal=leafMotion()*objectNormal;`)),t==="tree"&&(c.vertexShader=Qm+c.vertexShader.replace("#include <defaultnormal_vertex>",`objectNormal=trunkRotation(treeAnchor(${o?"_leaf_pivot":"position"}).y)*boughRotation()*shootRotation()*objectNormal;
#include <defaultnormal_vertex>`)),t==="blade"&&o&&(c.vertexShader=`#define HAS_HEIGHT
attribute float _height;
`+c.vertexShader),t==="cut"){let p=ue?`#define SHADE_AT_POINTS
`:"";c.uniforms.uGustDir=bt.gust,c.vertexShader=p+(p&&Qn)+rr.CUT_VERT+c.vertexShader,Qe&&(c.uniforms.uHourAt=Qe.uniforms.uHourAt),c.fragmentShader=p+rr.CUT_FRAG+rr.CUT_GLSL+c.fragmentShader.replace("#include <map_fragment>","")}t==="blade"&&r&&(c.vertexShader=`#define HAS_PHASE
attribute float _phase;
`+c.vertexShader),t==="blade"&&a&&i?(c.vertexShader=`#define HAS_ROOT
#define ROOT_REL
attribute vec4 _root3q;
uniform vec3 uRootC, uRootH;
#define _root3 (uRootC + uRootH * _root3q.xyz)
#define _root (_root3.xz)
`+c.vertexShader,c.uniforms.uRootC=nf.c,c.uniforms.uRootH=nf.h,c.vertexShader=c.vertexShader.replace("attribute float _height;",`attribute vec4 _height4;
#define _height (_height4.x)`)):t==="blade"&&a&&(c.vertexShader=`#define HAS_ROOT
attribute vec2 _root;
`+c.vertexShader),c.uniforms.uGrassLean=Tt.uLean,c.uniforms.uGrassFlut=Tt.uFlut,c.uniforms.uGrassTex=Tt.uTex,c.uniforms.uGrassMin=Tt.uMin,c.uniforms.uGrassSize=Tt.uSize,c.uniforms.uTrunk=Wt.uTrunk,c.uniforms.uBranch=Wt.uBranch,t==="tree"&&(c.uniforms.uGustDir=bt.gust),c.uniforms.uTreeBase=Wt.uBase,c.uniforms.uTreeH=Wt.uHeight,c.uniforms.uFlutter=Wt.uFlutter,c.uniforms.uTreeC=Wt.uCentre,c.uniforms.uTreeW=Wt.uWidth,c.uniforms.uLeafScale=zs.uniforms.uLeafScale,c.uniforms.uShMatrix=Ce.matrix,c.uniforms.uShMap=Ce.map,c.uniforms.uShNear=Ce.near,c.uniforms.uShSize=Ce.size,c.uniforms.uShOn=Ce.on,c.uniforms.uShLite=Ce.lite,(t==="blade"||t==="cut")&&(Object.assign(c.uniforms,La.uniforms),c.vertexShader=`#define HAS_PART
`+sl()+c.vertexShader),t==="blade"&&(c.uniforms.uBladeSun=ct,c.vertexShader=`#ifndef BLADE_FAR
#define BLADE_NEAR
#endif
`+Lv+Qn+c.vertexShader,c.fragmentShader=Lv+`uniform vec3 uBladeSun;
#ifdef SHADE_AT_POINTS
varying float vShade;
#endif
`+c.fragmentShader),t!=="tree"&&(c.uniforms.uRearEntry=kw,c.uniforms.uRearEntryBounds={value:new ot(Math.min(...br.points.map(p=>p[0]))-.6,Math.min(...br.points.map(p=>p[1]))-.6,Math.max(...br.points.map(p=>p[0]))+.6,Math.max(...br.points.map(p=>p[1]))+.6)},c.vertexShader=`uniform vec4 uRearEntry[8];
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
        ${t==="cut"?rr.CUT_PAINT:""}
        #include <alphatest_fragment>`),c.fragmentShader=Zt+c.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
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
         ${Lw}
         diffuseColor.rgb*=vDeep;
         ${Rw}
         `:""} ${t==="cut"?"":`{
#ifdef SHADE_AT_POINTS
 float msh = vShade;
#else
 float msh = meadowShadow();
#endif
 diffuseColor.rgb *= sceneTurfLight(msh) * sceneTurfTint(msh); ${t==="blade"?"diffuseColor.rgb = sceneTurfSoft(diffuseColor.rgb);":""} }`}`)),c.vertexShader=zw+c.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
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





             ${t==="cut"?rr.cutSway(h,d,v):`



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
                 ${t==="blade"?Tw+Aw:""}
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
                   keep = mix(1.0, mix(uLodFeet, keep, smoothstep(${Xl[0].toFixed(1)}, ${Xl[1].toFixed(1)}, lodDist)), uLod);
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
      }`)},t==="blade"&&(e.alphaToCoverage=!0),e.needsUpdate=!0}var Fl=Math.min(2,Math.max(1,Math.floor((navigator.hardwareConcurrency||4)/4)));Io.useWorkers?.(Fl);var rf=1,Dw=()=>{rf++===0&&Io.useWorkers?.(Fl);let e=!0;return()=>{e&&--rf===0&&Io.useWorkers?.(0),e=!1}},dx=new MessageChannel,hx=[];dx.port1.onmessage=()=>hx.shift()();var nr=()=>new Promise(e=>{hx.push(e),dx.port2.postMessage(0)}),af=0,gl=async e=>{performance.now()-af<4||(e&&kt(e),await nr(),af=performance.now())},Se={t0:tw,tiles:0};if(De){let e=(t,o,n)=>{let r=t[o];r&&(t[o]=function(...a){let i=performance.now();Se[n+"First"]||(Se[n+"First"]=i),Se[n+"N"]=(Se[n+"N"]||0)+1;let s=r.apply(this,a);return s&&s.then?s.then(h=>(Se[n+"Last"]=performance.now(),h)):s})};e(Io,"decodeGltfBufferAsync","meshopt"),e(window,"createImageBitmap","bitmap")}var Dl=new Xs().setMeshoptDecoder(Io),Ma=Uv?await Vv(mf,nw):null;Ma&&(Dl.setKTX2Loader(Ma),Ma.init&&c1(Ma));var Xe=be.get("fish")!=="0"?tu({scene:xe,light:e=>_o(e,ct,Ce,zt)}):null;Xe&&Lt.push(Xe.group);var ft=null,Bw=De&&be.has("meadowrest")&&!Bl&&!Wl,px=Wl&&!Bl?Zy():{url:Qy,abs:Jy},vx=()=>Promise.all([ai({...px,cache:"background"},()=>{}),Bw?ai({url:ew,abs:Ov,cache:"background"},()=>{}):null]);async function Tv([e,t],o){Se.meadowFetched=performance.now();let n={rest:t,twins:t?0:Wl?Ji:65536,workerUrl:new URL("./meadow-worker.js?v="+Eo,import.meta.url).href,workers:o},r=Bl?Dl:new Xs().register(a=>n.plugin=new ll(a,n));try{let a=await r.parseAsync(e,"./");return n.plugin&&(Se.meadowDecode=Math.round(n.plugin.ms)),Se.meadowParsed=performance.now(),a}finally{n.rest=null}}var yl,ka=null;Cv.then(()=>{ka=vx(),ka.catch(()=>{})});var kl=await uf;uf=null;kt({type:"stage",stage:"decoding"});Se.fetched=performance.now();kl&&(ff(),await Cv);await rw;kl&&Dl.parse(kl,"./",async e=>{kl=null,Se.parsed=performance.now(),!Bl&&typeof Worker<"u"&&navigator.hardwareConcurrency>=4&&(navigator.deviceMemory||4)>=4&&!be.has("interior")&&!navigator.connection?.saveData&&(yl=ka.then(u=>Tv(u,1)),yl.catch(()=>{}),ka=null),await Yy;let[t]=await Promise.all([fr(iw,"the bench made in Blender",3e3),Promise.race([$0(),new Promise(u=>setTimeout(u,4e3))])]);kt({type:"stage",stage:"building",frac:0}),await nr();let o=e.scene;e=null,Jm(o,Ne,za);let n=o.getObjectByName(se.nodes.house);n?.updateWorldMatrix(!0,!1);let r=n?.matrixWorld.clone().invert().elements,a={},i=new Map;{let u=[];o.traverse(L=>{L.isMesh&&L.userData.lodOf!==void 0&&u.push(L)});for(let L of u){let T=i.get(L.userData.lodOf)||{};L.userData.error?(T.fine||=[]).push({error:L.userData.error,index:L.geometry.index}):T[L.userData.lodLevel]=L.geometry.index,i.set(L.userData.lodOf,T),L.removeFromParent()}u.length&&console.info(`phone levels: ${i.size} meshes baked in the file - no simplifier`)}let s=u=>{let L=u;for(;L.parent;)L=L.parent;return L},h=async u=>{if(!u.isMesh)return;let L=u.geometry.userData&&u.geometry.userData.quant;if(L&&!u.geometry.userData.dequantized){u.geometry.userData.dequantized=!0;let ne=performance.now();for(let[le,Q]of Object.entries(L)){let oe=performance.now(),te=le==="POSITION"?"position":le==="TEXCOORD_0"?"uv":le.startsWith("TEXCOORD_")?"uv"+le.slice(9):le.toLowerCase(),X=u.geometry.attributes[te];if(!X)continue;let ie=X.isInterleavedBufferAttribute?X.data.array:X.array;if(!(ie instanceof Int16Array))continue;let he=X.itemSize,pe=X.count,me=new Float32Array(pe*he),K=X.isInterleavedBufferAttribute?X.data.stride:he,ae=X.isInterleavedBufferAttribute?X.offset:0,ce=Q.c,ke=Q.h.map(ye=>ye/32767);for(let ye=0;ye<pe;ye+=16384){ye&&await gl();let Oe=Math.min(pe,ye+16384);for(let Te=ye,Be=ae+ye*K;Te<Oe;Te++,Be+=K)for(let _e=0;_e<he;_e++){let Ee=ie[Be+_e];me[Te*he+_e]=ce[_e]+ke[_e]*(Ee<-32767?-32767:Ee)}}u.geometry.setAttribute(te,new we(me,he)),De&&(Se.dequantDetail=Se.dequantDetail||[]).push([u.name,le,+(performance.now()-oe).toFixed(1),X.isInterleavedBufferAttribute?"IL":"BA"])}let Y=u.material?.name;if(Y===se.materials.houseRoofBoards&&Pd(u.geometry.attributes.position),Y===se.materials.houseRoofBoards&&(uh(u.geometry),fh(u.geometry)),(Y===se.materials.houseRoofBoards||Y===se.materials.houseRoofEdgeTrim||Y?.startsWith(se.prefixes.housePlaster))&&ch(u.geometry.attributes.position),Y?.startsWith(se.prefixes.housePlaster)){let le=Th(u.geometry);De&&le&&(Se.posts=le),Lh(u.geometry,we)}let J=performance.now();u.geometry.boundingBox=null,u.geometry.boundingSphere=null,u.geometry.attributes._tree_id||u.geometry.computeBoundingSphere(),De&&(Se.dequant=Se.dequant||[]).push([u.name,Math.round(performance.now()-ne),"sphere",Math.round(performance.now()-J)])}if(Jo&&!u.geometry.userData.dormerCut&&u.material?.name?.startsWith(se.prefixes.housePart)){u.geometry.userData.dormerCut=!0;let ne=u.material.name,Y=ne===se.materials.roofPaint2?Gn.roof:ne===se.materials.doorStep?[...Gn.eave,...Gn.frame]:[se.materials.houseRoofEdgeTrim,se.materials.houseRoofBoards,se.materials.houseEavesFront].includes(ne)?Gn.eave:ne.startsWith(se.prefixes.housePlaster)?Gn.wall:null,J=Y&&Gs(u.geometry,Y);J&&!u.geometry.attributes._tree_id&&u.geometry.computeBoundingSphere(),De&&J&&(Se.dormer=Se.dormer||[]).push([u.name,J])}if(u.material?.name?.endsWith(se.substrings.oil)){if(!cn){u.visible=!1;return}u.geometry=u.material.name.includes(se.substrings.leaf)?cn.leaf:cn.wood;for(let ne=u;ne&&ne!==o;ne=ne.parent)ne.position.set(0,0,0),ne.quaternion.identity(),ne.scale.set(1,1,1),ne.updateMatrix();u.updateWorldMatrix(!0,!1)}if(u.name.includes(se.substrings.clothes)){let ne=u.geometry.attributes.normal;if(ne&&!(ne.array instanceof Float32Array)){let Y=new Float32Array(ne.count*3);for(let J=0;J<ne.count;J++)for(let le=0;le<3;le++)Y[J*3+le]=ne.getComponent(J,le);u.geometry.setAttribute("normal",new we(Y,3))}}if(u.name.includes(se.substrings.bench)){u.position.set(26.8,u.position.y,-2.3),u.updateWorldMatrix(!0,!1),u.geometry.dispose();let ne=u.matrixWorld.elements,Y=u.scale;u.geometry=Ad(Y,ue,(J,le)=>rt(ne[0]*J/Y.x+ne[8]*le/Y.z+ne[12],ne[2]*J/Y.x+ne[10]*le/Y.z+ne[14])-ne[13],t)}u.name.includes(se.substrings.clothes)&&up(u,rt),u.material?.name===se.materials.pier&&(u.geometry.dispose(),u.geometry=cp(ue)),u.material?.name===se.materials.boat&&(u.geometry.dispose(),u.geometry=op(ue));let T=u.material,R=T&&(T.emissiveMap||T.map)||null;R&&(R.colorSpace=Lo,u.userData.uniformPlaster=!!T?.name?.startsWith(se.prefixes.housePlaster),T?.name?.startsWith(se.prefixes.housePart)&&(R.anisotropy=Math.min(8,ge.capabilities.getMaxAnisotropy()))),mo.has("warp")&&T?.name?.startsWith(se.prefixes.housePart)&&(u.userData.houseWarp=!0,u.updateWorldMatrix(!0,!1),u.geometry.boundingBox||u.geometry.computeBoundingBox(),Ss.union(u.geometry.boundingBox.clone().applyMatrix4(u.matrixWorld))),u.geometry.attributes.color_1&&(u.geometry.setAttribute("color",u.geometry.attributes.color_1),u.geometry.deleteAttribute("color_1"));let A=!!u.geometry.attributes.color,D=!!T?.name?.includes(se.substrings.bark),B=!!T?.name?.includes(se.substrings.leaf),O=!!T?.name?.endsWith(se.substrings.oil)&&(D||B);O&&B&&(R=null);let P=Object.keys(se.pictures).find(ne=>R?.name===se.pictures[ne]);P&&(R=Sd(P),R.anisotropy=Math.min(8,ge.capabilities.getMaxAnisotropy()));let W=B;if(!W&&T?.name?.includes(se.substrings.petal)){u.visible=!1;return}if(u.name===se.nodes.water){ar=Z2({renderer:ge,camera:de,scene:xe,memoryTier:ue,time:bt.t,shadow:Ce,boatWaterline:Hv,sun:ct,dev:De&&be.get("wdev")?be.get("wdev").split(","):[],ground:Qe,seen:ne=>Ie.lakeSeen===!1||cw(ne,!window.HOUSE_WALK?.ajar&&Tr?.from(ne.position)?Tr:null),mirror:{MIRROR:ux,MIRROR_KEEP:wf,LOD:Rl,knobs:Ie,applyBladeLod:Ql,skip:Jt,leaf:zs,holdFrame:()=>(sf&1)===1,lods:Wn||xl}}),Mo=ar.mesh,u.visible=!1,u.userData.replaced=!0;return}let C=new ro({map:R,vertexColors:W||D?A:A&&!R,side:ut,fog:!0});C.name=T?.name||"",T?.name===se.materials.pier&&fp(C,Co.level),T?.userData.tint&&C.color.setRGB(...T.userData.tint);let U=T?.name===se.materials.housePaintRetint||T?.name===se.materials.houseRearDoor;if(Jo&&T?.name?.startsWith(se.prefixes.houseWindow)&&u.geometry.attributes.position.count===4&&m1(u.geometry)&&De&&(Se.dormerPane=u.name),T?.name?.startsWith(se.prefixes.houseWindow)&&u.geometry.attributes.position.count===4&&p1(u.geometry),(U||T?.name?.startsWith(se.prefixes.houseWindow)&&u.geometry.attributes.position.count===4)&&(u.geometry.boundingBox||u.geometry.computeBoundingBox(),hm(u.geometry.boundingBox,U)),(T?.name===se.materials.boat||T?.name===se.materials.rope)&&sp(C,u,T.name===se.materials.rope),T?.name===se.materials.rope&&Jt.push(u),!R&&!A&&T&&C.color.copy(T.emissive&&T.emissive.getHex()?T.emissive:T.color),W&&(u.renderOrder=1),W&&(u.userData.treeCards=!0),D&&(u.userData.treeBark=!0),T?.name?.startsWith(se.prefixes.houseWindow)){u.geometry.boundingBox||u.geometry.computeBoundingBox();let ne=lm(u.geometry.boundingBox);u.geometry.attributes.position.count>4&&(C.polygonOffset=!0,C.polygonOffsetFactor=1,C.polygonOffsetUnits=0,u.renderOrder=.5),C.onBeforeCompile=Y=>{Y.uniforms.uWindowSky=Yc,Y.uniforms.uSkyShift=to.shift,Y.uniforms.uSkyNear=to.near,Y.uniforms.uVisibleSun=Ts,Y.uniforms.uVisibleSunOn=hf;let J=Fi.materials[T.name]||{reflection:1,blur:1};Y.uniforms.uGlazing={value:new Me(J.reflection,J.blur)},Y.uniforms.uRoomPaint=Nl,Y.uniforms.uWoodTile=mt,Y.uniforms.uDrape={value:ne},Y.uniforms.uRoomSettings={value:new Me(J.interior||0,J.roomVariation||0)},Y.uniforms.uBlindOpening={value:J.blindOpening||0},Y.uniforms.uFrontDaylight={value:J.frontDaylight||0},Y.uniforms.uRoomSun=ct,Y.uniforms.uFrontGlazing={value:J.frontGlazing||0},Y.uniforms.uSideCurtains={value:J.sideCurtains||0},Y.uniforms.uGlazingLift={value:J.lift||0},Y.vertexShader=`varying vec3 vGlassWorld; varying vec3 vGlassNormal; varying vec2 vGlassUv;
`+Y.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
          vGlassWorld = (modelMatrix * vec4(position, 1.0)).xyz;
          vGlassNormal = inverseTransformDirection(normalize(normalMatrix * normal), viewMatrix);
          vGlassUv = uv;`),Y.fragmentShader=W1+Ys+fm+Nt+`float wcNoise(vec2 p){ vec2 i=floor(p), f=fract(p); f=f*f*(3.-2.*f); float a=fract(sin(dot(i,vec2(12.9898,78.233)))*43758.5453), b=fract(sin(dot(i+vec2(1.,0.),vec2(12.9898,78.233)))*43758.5453), c=fract(sin(dot(i+vec2(0.,1.),vec2(12.9898,78.233)))*43758.5453), d=fract(sin(dot(i+vec2(1.,1.),vec2(12.9898,78.233)))*43758.5453); return mix(mix(a,b,f.x),mix(c,d,f.x),f.y); }
uniform sampler2D uWindowSky,uRoomPaint; uniform vec2 uGlazing,uRoomSettings; uniform float uDrape,uBlindOpening,uFrontDaylight,uFrontGlazing,uSideCurtains,uGlazingLift; uniform vec3 uRoomSun; varying vec3 vGlassWorld; varying vec3 vGlassNormal; varying vec2 vGlassUv;
`+Y.fragmentShader.replace("#include <opaque_fragment>",`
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
            ${cm}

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
          #include <opaque_fragment>`)},C.customProgramCacheKey=()=>"painted-window-glass-v368d",ea(C,.744,"1.","vCastAt",!0)}u.userData.uniformPlaster&&ih(C,Ne,K0,ct,Ce,Zt,zt);let $=!!T?.name?.startsWith(se.prefixes.houseChimney),V=!!T?.name?.startsWith(se.prefixes.houseFlashing);if($){u.geometry.dispose();let ne=ts(v,"chimneys",ue);Ha.value=ne?1:0,u.geometry=ne||j1(ue)}($||V)&&Vd(C,Ne,ct,Ce,Zt,zt,V);let H=u.name.includes(se.substrings.bench);H&&Dd(C,ct,Ce,Zt,zt);let N=!!T?.name?.startsWith(se.prefixes.houseGarden);if(N&&ki(C,ct,Ce,Zt,zt,null,T.name===se.materials.doorStep),T?.name?.startsWith(se.materials.houseSillFlowers)&&(u.visible=!1,u.userData.replaced=!0),u.material=C,u.userData.basic=C,u.userData.oilTree=O,u.userData.keepPainted=N||H||$||V||u.userData.uniformPlaster||A&&!R||!O&&(D||B),pl.push(u),oh(u.name,T?.name)){if(u.castShadow=!(ue&&(D||u.name.includes(se.substrings.clothes))),u.receiveShadow=!0,ue&&(D||u.name.includes(se.substrings.clothes))&&Jt.push(u),ue&&D&&(u.userData.lightenRatio=.1,u.userData.lightenError=.06),ue&&u.name.includes(se.substrings.clothes)&&(u.userData.lightenRatio=.3),u.name.includes(se.substrings.house)?(_v(u,co.pad,"house"),Ue.addOccluder(u)):u.name.includes(se.substrings.bench)&&_v(u,co.pad),u.name.includes(se.substrings.bench)){let ne=new j(1,0,0).transformDirection(u.matrixWorld),Y=new j(0,0,1).transformDirection(u.matrixWorld),J=u.geometry.boundingBox.getCenter(new j).applyMatrix4(u.matrixWorld),le=u.geometry.attributes.position,Q=new j,oe=-1e9;for(let X=0;X<le.count;X++)oe=Math.max(oe,Q.fromBufferAttribute(le,X).applyMatrix4(u.matrixWorld).y);let te=new Map;for(let X=0;X<le.count;X++){if(Q.fromBufferAttribute(le,X).applyMatrix4(u.matrixWorld),Q.y<oe-.12)continue;let ie=Q.clone().sub(J).dot(ne),he=Math.round(ie/.05),pe=te.get(he);(!pe||Q.y>pe.y)&&te.set(he,{a:he*.05,y:Q.y,f:Q.clone().sub(J).dot(Y)})}Ic("setPerch",{c:J,along:ne,front:Y,bins:[...te.values()].sort((X,ie)=>X.a-ie.a)})}else u.name.includes(se.substrings.clothes)&&uw(u,O2,E1);u.name.includes(se.substrings.bench)&&Ue.addBench(u)}else u.receiveShadow=!0;if(O&&B&&(u.receiveShadow=!0),u.name===se.nodes.meadow||u.parent?.name===se.nodes.meadow){let ne=s(u).getObjectByName(se.nodes.meadowTable);if(!(ne&&(ne.geometry||ne.children[0]?.geometry))){console.warn("meadow repack: no WEB_meadow_table");return}return Fp({o:u,mat:C,name:T?.name,table:ne,meshes:pl,homeInverse:r,groundY:rt,ground:Qe,footprint:Xe?.footprint,half:Wl,maxWidth:lx.value,knobs:Ie,rootQuant:nf,windify:ba,breathe:gl,expanded:()=>{Se.meadow=performance.now()}})}if(u.name===se.nodes.meadowTable||u.parent?.name===se.nodes.meadowTable){u.visible=!1;return}if(u.parent&&u.parent.name===se.nodes.island&&R){if(Qe){let ne=vu(u,r,On.island,Co.level.value,Qe.wear,be.get("rocks")==="0"?null:await Promise.race([Oi(ue),new Promise(Y=>setTimeout(Y,4e3,null))]));if(Qe.wear.stones?.length){let Y=mu(Qe.wear.stones);Qe.uniforms.uWalkStones.value=Y.texture,Qe.uniforms.uWalkStoneBox.value.copy(Y.box)}_o(ne.material,ct,Ce,zt,{leafy:!0,low:!0}),xe.add(ne),Lt.push(ne)}Xe&&Xe.sampleGround(u),co.grid||setTimeout(()=>{co.grid||mw(u)},1500)}else if(u.name===se.nodes.tree||D){Wt.init(cn.box),co.trunk={x:vn[0]+.2,z:vn[2]+.03,r:C2,top:Wt.base+.55*Wt.height};let ne=y0(u.geometry);ba(C,"tree",!1,[1,1,1],!1,!1,!1,ne);let Y=new Fs({depthPacking:Ws,side:ut});ba(Y,"tree",!1,[1,1,1],!1,!1,!1,ne),Y.customProgramCacheKey=()=>"wood-depth-v755";{let J=C.onBeforeCompile;C.onBeforeCompile=le=>{J(le),le.uniforms.uBarkFlat=Ew,le.vertexShader=ww+le.vertexShader.replace("#include <project_vertex>",bw+"#include <project_vertex>"),le.fragmentShader=`#define HAS_GIRTH
uniform vec3 uBarkFlat; varying float vGirth;
`+le.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
 diffuseColor.rgb = mix(uBarkFlat, diffuseColor.rgb, smoothstep(0.012, 0.035, vGirth));`)}}u.customDepthMaterial=Y}else if(W){let ne=y0(u.geometry);ba(C,"tree",g0(u.geometry,"_leaf_pivot"),[1,1,1],!1,!1,!1,ne);let Y=C.onBeforeCompile;if(C.onBeforeCompile=J=>{Y(J),O&&bd(J,{volume:yw,sun:ct,live:zt,points:ue,read:Zt,asked:Qn})},O){let J=new Fs({depthPacking:Ws,side:ut});ba(J,"tree",g0(u.geometry,"_leaf_pivot"),[1,1,1],!1,!1,!1,ne),J.customProgramCacheKey=()=>"leaf-depth-"+u.name,u.customDepthMaterial=J}C.customProgramCacheKey=()=>"treecards-"+u.name,console.log(`tree cards: ${u.geometry.attributes.position.count} verts, tint ${A?"COLOR_0":"none"}, canopy ${Wt.height.toFixed(1)} m x ${Wt.uWidth.value.toFixed(1)} m`)}else u.name.includes(se.substrings.clothes)&&(Zu(C),Ge.pending=u);let I=A&&!R&&!N&&!(T?.name||"").startsWith(se.prefixes.housePart),Z=u.userData.uniformPlaster||$||V||H||N||W||I;Z||_o(C,ct,Ce,zt,{wind:u.name===se.nodes.tree||D,turf:u.parent?.name===se.nodes.island,glass:!!T?.name?.startsWith(se.prefixes.houseWindow),roof:T?.name===se.materials.roofPaint1||T?.name===se.materials.roofPaint2,bark:D,soft:u.name.includes(se.substrings.clothes),stiff:ue&&u.name.includes(se.substrings.clothes),skim:T?.name===se.materials.boat||T?.name===se.materials.pier,returns:T?.name===se.materials.houseEavesFront,trim:T?.name===se.materials.houseRoofEdgeTrim,houseCentre:new j(...K0.center),ground:u.parent?.name===se.nodes.island?Qe:null,bank:{level:Co.level,time:bt.t},sward:ue,breeze:bt}),u.userData.keepPainted=!0,u.userData.shadowRole={material:T?.name,cast:u.castShadow,receive:u.receiveShadow,response:W?"translucent canopy":I?"meadow":Z?"authored sun/fill":"shared sun/fill"};let re=u.geometry.userData.lod&&i.get(u.geometry.userData.lod.id),ee=u.userData.uniformPlaster?"walls":T?.name===se.materials.roofPaint1?"roof":null;if(ee){a[ee]=u;let ne=u.geometry.attributes.position;for(let Y of new Set([u.geometry.index,re?.near,re?.far]))Y?.array&&Du(Y.array,J=>ne.getZ(J)+3.52)}Ru(a.roof,a.walls),T?.name===se.materials.ground&&C.side===ut&&(C.side=Sf,C.shadowSide=ut,Bu(u,C,Ne)),re&&Wn?re.near?u.userData.lodPending={near:re.near,far:re.far||null,fine:re.fine}:re.far&&(u.userData.lod={near:u.geometry.index,far:re.far,on:"near"},Wn.add(u)):ln&&!re&&!I&&!W&&u.geometry.index&&u.geometry.index.count>=Hc*3&&ln.push(u),Ar&&!I&&!W&&u!==Ge.pending&&u.geometry.index&&u.geometry.index.count>=Hc*3&&Ar.push(u)},d=await fr(_w,"the crown's wood");d&&await Io.ready,cn=d&&cd(ld(Io,d),{keep:ue?H0(ge)?He.keep:He.least:1,phone:ue});let v=await Promise.race([V0(),new Promise(u=>setTimeout(()=>u(null),4e3))]),c=[];o.traverse(u=>{u.isMesh&&c.push(u)});let p=[],f=performance.now();for(let u=0;u<c.length;u++){let L=c[u];performance.now()-f>4&&(kt({type:"stage",stage:"building",frac:u/c.length}),await nr(),f=performance.now()),af=performance.now();let T=performance.now();await h(L),De&&p.push([L.name,Math.round(performance.now()-T)])}De&&(Se.visits=p.sort((u,L)=>L[1]-u[1]).slice(0,8)),Se.visited=performance.now(),xe.add(o),Lt.push(o),qe.doors=(()=>{let u=o.getObjectByName(se.nodes.house);return u?No.map(L=>u.localToWorld(new j(...L.at))):[]})(),n&&(qe.view=uv(n,Dt)),qe.door=qe.doors[0]||null;{let u=o.getObjectByName(se.nodes.house);if(u){u.updateWorldMatrix(!0,!1);let L=u.matrixWorld.clone().invert(),T=new j;eo.setKeepOut((R,A)=>(T.set(R,u.matrixWorld.elements[13],A).applyMatrix4(L),T.x>-5.3&&T.x<8.32&&T.z>-8.18&&T.z<1.16))}}_2(qe,{phone:gw,still:be.has("capture"),off:be.has("nohouse"),plain:Dl,ktx2Code:()=>zl?Promise.resolve():Kc(),decodeWorkers:Dw,letGo:()=>Go.releaseMovement(),withTextures:async()=>new Xs().setMeshoptDecoder(Io).setKTX2Loader(await Vv(zl||Kc())),room:()=>({yieldTask:nr,THREE:Ne,scene:xe,still:Bt,levelsWorker:be.has("nolevels")?null:new URL("./simplify-worker.js?v="+Eo,import.meta.url).href,root:o,collide:co,memoryTier:ue,lookat:Ll,pose:be.get("interior"),renderer:ge,camera:de,fly:Gt,clipAlso:[se.nodes.meadow,se.nodes.island],roof:{box:Ss,names:se}})}),(be.has("interior")||De&&be.has("scroll"))&&qe.load();let l=()=>{--rf===0&&Io.useWorkers?.(0),Ma&&Ma.dispose()},b=async()=>{let u=T=>kt({type:"stage",stage:"warming",frac:T}),L;for(let T=0;T<2;T++)try{u(.035),L=await(yl||(ka||vx()).then(R=>Tv(R,Fl)));break}catch(R){console.warn("meadow load",R),await Promise.allSettled([si(px.abs),si(Ov)])}finally{yl=ka=null}if(l(),!L){b2("The meadow could not load.");return}{u(.09);let T=L.scene;L=null,T.userData.terrainProfile!==za.version&&console.warn("meadow: terrain profile "+T.userData.terrainProfile+" vs the core's "+za.version);let R=[];T.traverse(A=>{A.isMesh&&R.push(A)});for(let A of R)await gl(),await h(A);if(u(.19),Xe&&Xe.clearMeadow(T,Mu),Yr(T,new Set),yn.length&&!be.has("capture")){T.updateMatrixWorld(!0);let A=yn[0].mesh,D=ku().filter(B=>B!==A.material).map(B=>Hu(A,B));await fi(Ne,ge,xe,T,D,"meadow",null,B=>u(.19+.19*B)).catch(B=>console.warn("meadow staging",B)),Gu(T)}xe.add(T),Lt.push(T),Se.meadowReady=performance.now(),wu().then(A=>{A&&console.info(`cache: ${A} old world file${A>1?"s":""} removed`)})}};{let u=null,L=null;if(o.traverse(R=>{R.isMesh&&R.userData.treeBark&&(u=R),R.isMesh&&R.userData.treeCards&&(L=R)}),L&&cn){let R=ed(L.geometry,"_leaf_seed");ue&&H0(ge)?Al=Md(L):ix=pd(L),zs.attach(L,A=>R.getX(A),!0,Al)}u&&cn&&(u.userData.lod={near:u.geometry.index,far:cn.far,on:"near"},Hn.add(u),Cc(u,cn.far));let T=u&&await fr(Sw,"the tree's foot");if(T&&(await Io.ready,zv=eu(u,J1(Io,T),ue)),u&&!u.castShadow){let R=am(u.geometry.attributes.position,[31.38,Y1+.5,-3.01],10.5);R&&(xe.add(R),Jt.push(R))}}Se.twigs=performance.now(),await nr();let w=X1(o,se);if(w){if(mo.has("warp"))for(let u of w.spots)u.add(mx(u,Ss));Ic("setRoof",w.spots,w.yaw)}o.traverse(u=>{u.isMesh&&u.material?.name===se.materials.chimneyFlue&&(u.material.color.setHex(1971729),Ha.value&&(u.visible=!1))});{let u=o.getObjectByName(se.nodes.house),L=null;if(o.traverse(T=>{T.isMesh&&T.material?.name===se.materials.doorStep&&(L=T)}),u){u.updateWorldMatrix(!0,!1);let T,R,A=[];u.traverse(N=>{N.material?.name?.startsWith(se.prefixes.houseWindow)&&N.geometry.attributes.position.count===4&&A.push(N),N.material?.name===se.materials.houseRearDoor&&(T=N),N.material?.name===se.materials.housePaintRetint&&(R=N)});{let N=Vp(o,se,u);Jo&&N&&Gs(N.geometry,Gn.roof)}{let N=be.get("plinth")!=="0"&&ts(v,"plinth"),I=a.walls;if(N&&I){let ee=new Ae(N,Sh(I.material));ee.name="shell_plinth",ee.castShadow=ee.receiveShadow=!0,ee.userData.houseWarp=!0,ee.userData.keepPainted=!0,ee.userData.uniformPlaster=!0,u.add(ee)}let Z=null;u.traverse(ee=>{!Z&&ee.isMesh&&ee.material?.name===se.materials.houseRoofBoards&&(Z=ee)});let re=Z&&ts(v,"barge",ue);if(re){let ee=new Ae(re,Z.material);ee.name="shell_barge",ee.castShadow=ee.receiveShadow=!0,ee.userData.houseWarp=!0,ee.userData.keepPainted=!0,u.add(ee)}if(Jo){let ee=null,ne=null;u.traverse(Y=>{if(!Y.isMesh)return;let J=Y.material?.name;!ee&&J===se.materials.roofPaint2&&(ee=Y),!ne&&J?.startsWith(se.prefixes.houseFlashing)&&(ne=Y)});for(let[Y,J]of[["dormer_wall",I?.material],["dormer_roof",ee?.material],["dormer_boards",Z?.material],["dormer_lead",ne?.material]]){let le=J&&ts(v,Y,ue);if(!le)continue;Y==="dormer_lead"&&le.attributes.color.array.forEach((oe,te,X)=>{X[te]=te%4===3?255:[58,60,64][te%4]});let Q=new Ae(le,J);Q.name="shell_"+Y,Q.castShadow=Q.receiveShadow=!0,Q.userData.houseWarp=!0,Q.userData.keepPainted=!0,Y==="dormer_wall"&&(Q.userData.uniformPlaster=!0),u.add(Q)}}}await Promise.race([v1(),new Promise(N=>setTimeout(N,4e3))]);let D=qd(),B=vl=Xu();for(let N of[D,B])ki(N.material,ct,Ce,Zt,zt,null,N===B),N.userData.houseWarp=!0,N.castShadow=!0,N.userData.keepPainted=!0,u.add(N),Hn.add(N);D.userData.seenThrough=()=>!!window.HOUSE_WALK?.ajar,Gd(D.material);let O=N=>_o(N,ct,Ce,zt);mh(Ne,O,u,A,!0,!ue);{let N=u.getObjectByName("window_beads");N&&(Jo&&Gs(N.geometry,Gn.beads),rs(N.geometry))}g1(u,O,!ue).then(N=>{for(let I of N)Fc?.(I)}),await Promise.race([Ul(),new Promise(N=>setTimeout(N,4e3))]),[R,T].forEach((N,I)=>{if(N)for(let Z of bh(N,No[I],O,u,{uWindowSky:Yc,uSkyShift:to.shift,uSkyNear:to.near}))Sa?.add(Z)});let{w:P,d:W}=ni,C=u.localToWorld(new j(ni.x,0,ni.z)),U=new j(1,0,0).transformDirection(u.matrixWorld),$=new j(0,0,1).transformDirection(u.matrixWorld),V=new Me(U.x,U.z).normalize();Fo.c.value.set(C.x,C.z,V.x,V.y),Fo.half.value.set(P/2+.06,W/2+.06),Qe&&(Qe.uniforms.uStoneFrame.value.copy(Fo.c.value),Qe.uniforms.uStoneHalf.value.set(P/2,W/2));let H=u.localToWorld(new j((Dt.x[0]+Dt.x[1])/2,0,(Dt.z[0]+Dt.z[1])/2));Fo.hc.value.set(H.x,H.z,V.x,V.y),Fo.hh.value.set((Dt.x[1]-Dt.x[0])/2-.42,(Dt.z[1]-Dt.z[0])/2-.42),Qe&&(Qe.uniforms.uHomeFrame.value.copy(Fo.hc.value),Qe.uniforms.uHomeHalf.value.copy(Fo.hh.value)),L&&zh({planks:L,house:u,slab:{w:P,d:W,at:C,x:U,z:$},light:N=>ki(N,ct,Ce,Zt,zt),rear:No.find(N=>N.tint&&N.frame===se.materials.doorStep)})}}De&&console.info("shadow audit "+JSON.stringify(pl.map(u=>({name:u.name,...u.userData.shadowRole,movingDepth:!!u.customDepthMaterial}))));{let u=o.getObjectByName(se.nodes.island),L=new et().setFromObject(u||o);Tt.init(L)}if(window.S=xe,window.RENDERER=ge,window.CAM=de,window.CTRL=pf,window.PHYS={Wind:ks,Grass:Tt,Tree:Wt,Cloth:Ge,Part:La},wx(!0),Se.halve0=performance.now(),ue){let u=[];t0(xe,L=>u.push(L),Dr);for(let L of u)ui(L,1024)&&await gl()}Se.halve=performance.now();let E=ln&&ln.length?pv(xe,ln):[],x=Ar&&Ar.length?hl(Ar):null,S=u=>!!u.material?.name?.includes(se.substrings.bark),y=u=>!!u.userData.sashRanges||(u.name===se.nodes.island||u.parent?.name===se.nodes.island)&&!u.userData.lod?.far||!!u.geometry.attributes._leaf_pivot||!!u.geometry.attributes._root3q||u===Ge.mesh||u===Ge.pending;if(Wn&&Cn&&!be.has("fulldetail")){ys=Pc(gs(xe,1500,y));for(let{o:u}of ys)(S(u)||u.name===se.nodes.island||u.parent?.name===se.nodes.island)&&(u.userData.keepThin=0)}let m=u=>!(u.userData.sashRanges||u.userData.lod||u.userData.within||ds(u,se)>.25||u.name.includes(se.substrings.bench)||["_leaf_pivot","_root3q","_flower_root"].some(L=>u.geometry.attributes[L])||u===Ge.mesh||u===Ge.pending),g=xl?hl(gs(xe,Nc,u=>!m(u))):null;tf=Tu(pl,se),of=[...tf],vl&&(vl.geometry.computeBoundingBox(),of.push({mesh:vl,drift:.35}));{let u=o.getObjectByName(se.nodes.house);u&&(u.updateWorldMatrix(!0,!1),Tr=ei(u.matrixWorld))}xe.traverse(u=>{let L=ds(u,se);L&&Bt.add(u,L)});let M=Yr(xe,new Set([(Ge.mesh||Ge.pending)&&(Ge.mesh||Ge.pending).geometry,...E.map(u=>u.geometry)]));if(console.info(`memory: ${(M/1048576).toFixed(0)} MB of CPU geometry copies released after upload`),Se.release=performance.now(),mo.has("warp")){let u=Ss,L={uHB0:{value:u.min.clone()},uHB1:{value:u.max.clone()}},T=A=>{Object.assign(A.uniforms,L);let D=/uniform mat4 uShMatrix/.test(A.vertexShader)&&/vShCoord\s*=/.test(A.vertexShader);A.vertexShader=`uniform vec3 uHB0, uHB1;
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
          #include <project_vertex>`)},R=A=>{if(A.userData.warped)return;A.userData.warped=!0;let D=A.onBeforeCompile,B=A.customProgramCacheKey.bind(A);A.onBeforeCompile=(O,P)=>{D&&D(O,P),T(O)},A.customProgramCacheKey=()=>B()+"-warp",A.needsUpdate=!0};Fc=A=>{if(!(!A.isMesh||!A.userData.houseWarp)){for(let D of Array.isArray(A.material)?A.material:[A.material])R(D);A.castShadow&&(A.customDepthMaterial?R(A.customDepthMaterial):(A.customDepthMaterial=new Fs({depthPacking:Ws}),R(A.customDepthMaterial),A.userData.shadowStatic=!0))}},xe.traverse(Fc)}if(be.get("lip")==="1"){let u=v2(On.island,Co.level.value);xe.add(u),Lt.push(u)}let _=zv;_&&(xe.add(_),Lt.push(_),Bt.add(_,1),Hn.add(_));let k=null,z=null;if(Qe&&mo.has("grass")){let u=xu(rt,Tt,r,Xe?.footprint,On.island);if(_o(u.material,ct,Ce,zt,{leafy:!0}),xe.add(u),Lt.push(u),Bt.add(u,ds(u,se)),z=Re(()=>import("./walk-plants-SL363EJP.js"),"the grass along the walk",3).catch(L=>(console.warn("the grass along the walk did not load",L),null)),be.get("turf")!=="0"){let L=Qe.uniforms.uGroundBox.value;Ea=R2(ue?"phone":"desk",{...Qe.uniforms,...La.uniforms,uGardenBrush:pn(),uTurfSun:ct,uWt:bt.t,uWindMean:bt.spd,uGustDir:bt.gust,uGrassLean:Tt.uLean,uGrassFlut:Tt.uFlut,uGrassTex:Tt.uTex,uGrassMin:Tt.uMin,uGrassSize:Tt.uSize,uShMatrix:Ce.matrix,uShMap:Ce.map,uShNear:Ce.near,uShSize:Ce.size,uShOn:Ce.on,uShLite:Ce.lite},A2(L,rt,(T,R)=>Wa(T,R,r,Xe?.footprint)),L),xe.add(Ea.group),Lt.push(Ea.group),De&&(window.TURF=Ea)}r&&(k=Re(()=>import("./door-corner-VTM6TNYK.js"),"the flowers by the door",3).catch(L=>(console.warn("the flowers by the door did not load",L),null)));{let L=be.get("rocks")==="0"?null:await Promise.race([Oi(ue),new Promise(R=>setTimeout(R,4e3,null))]),T=du(rt,Co.level.value,(R,A,D)=>Wa(R,A,r,Xe?.footprint)<D,ue,Xe?.SEAT,L);_o(T.material,ct,Ce,zt),xe.add(T),Lt.push(T),Bt.add(T,.05),ue&&Jt.push(T),L&&be.get("bones")==="1"&&Re(()=>import("./meadow-bones-COUNGNC4.js"),"the meadow's stones").then(({bonePlaces:R,meadowBones:A})=>{let D=A(rt,R(rt,(B,O)=>Wa(B,O,r,Xe?.footprint),Qe.wear,Co.level.value),L,ue,Co.level.value);_o(D.material,ct,Ce,zt),xe.add(D),Lt.push(D),Bt.add(D,.05),ue&&Jt.push(D),De&&(window.BONES=D)})}{let L=Km(rt,{level:Co.level,time:bt.t},ue);_o(L.material,ct,Ce,zt,{leafy:!0}),xe.add(L),Lt.push(L),L.userData.lod={near:L.geometry.index,far:new we(new L.geometry.index.array.constructor(0),1),on:"near"},bs.add(L),Jt.push(L);let T=Xm(rt,{level:Co.level},ue);T.userData.lod={near:T.geometry.index,far:L.userData.lod.far,on:"near"},xe.add(T),Lt.push(T),bs.add(T),Jt.push(T)}}(async()=>{kt({type:"stage",stage:"warming"});let u=Promise.resolve(null);Xe&&(u=Xe.build().catch(H=>(console.error("station failed",H),null)));let L=()=>(Wn&&!be.has("fulldetail")?pp(xe):[]).filter(H=>oc(H,de.position,.5*ge.domElement.height*Math.abs(de.projectionMatrix.elements[5])));Hn.update(de),Ml.update(de),bs.update(de);try{At.prepare(xe,de,Jl(Ne,xe,de,{without:L()}).now.filter(H=>H!==eo.insects.mesh&&H!==eo.insects.wings),e0(ge,xe,sr.light)).then(()=>{Se.ahead=performance.now()},H=>console.warn("shaders ahead",H))}catch(H){console.warn("shaders ahead",H)}Se.askedAhead=performance.now();let T=k?.then(H=>{if(!H)return null;let N=H.doorCorner(r,rt,ue,()=>!!window.HOUSE_WALK?.ajar),[I]=N.meshes;return ba(I.material,"cut"),{cut:H,corner:N,drifts:H.meadowDrifts(rt,I.material,{light:ue,local:r,camp:Xe?.footprint,walk:Qe.wear})}});T?.catch(()=>{});try{await b()}catch(H){console.error("meadow",H),Nn("The meadow could not load.");return}{let H=await fr(z,"the grass along the walk");H&&(_&&H.dampRoots(_,rt),[r&&H.wallFoot(rt,Tt,r,ue,!0,y1.map(I=>I.foot)),_&&H.rootGrass(_,rt,Tt,ue),Xe&&H.campGrass((I,Z)=>Xe?.ground(I,Z)??rt(I,Z),Tt,ue,Qe&&{image:Qe.tex.image,box:Qe.uniforms.uGroundBox.value})].forEach((I,Z)=>{I&&(_o(I.material,ct,Ce,zt,{turf:!0}),xe.add(I),Lt.push(I),Ml.add(I),Bt.add(I,ds(I,se)),ue&&Z&&Jt.push(I))}));for(let N of H?[H.lipGrass]:[]){let I=N(rt,Tt,Qe.wear,(Z,re,ee)=>Wa(Z,re,r,Xe?.footprint)<ee,ue);_o(I.material,ct,Ce,zt,{turf:!0}),xe.add(I),Lt.push(I),Bt.add(I,.2),Jt.push(I)}}let R=await fr(T,"the flowers by the door");if(rr=R?.cut){Sl=R.corner;let[H]=Sl.meshes;xe.add(H),Lt.push(H),De&&(window.CORNER=Sl),El=R.drifts;let[N]=El.meshes;xe.add(N),Lt.push(N),De&&Object.assign(window,{DRIFTS:El,FLOWERS:rr.flowersStanding}),await Promise.race([Re(()=>import("./perches-EMN67QHF.js"),"where a butterfly sits").then(I=>I.flowersFor(eo,rr.flowersStanding(),Tt,bt.t,bt.gust)).catch(I=>console.warn("no bee sits on the flowers",I)),new Promise(I=>setTimeout(I,1500))])}let A=await u;Xe&&A&&(Hn.add(Xe.picnic),Hn.add(Xe.seat)),await nr(),Hn.update(de),Ml.update(de),bs.update(de);let D=L(),B=Jl(Ne,xe,de,{hides:Tr?.from(de.position)?(H,N)=>!N.userData.houseWarp&&Tr.hides(H):null,boxes:H=>Bt.boxesNow(H),without:D});try{await At.prepare(xe,de,B.now,e0(ge,xe,sr.light))}catch(H){console.warn("compileAsync",H)}Se.compiled=performance.now();let O=[];if(t0(xe,H=>{!H.isDataTexture&&!H.isVideoTexture&&!H.isCubeTexture&&H.version&&H.image?.width&&H.image?.height&&H.image.complete!==!1&&O.push(H)}),await Pu(ge,O,H=>kt({type:"stage",stage:"warming",frac:.415+.15*H})),Se.uploaded=performance.now(),Se.programs=await Fu(ge,nr),Se.bindings=performance.now(),!be.has("capture")){let H=c.filter(N=>N.visible&&!N.isSkinnedMesh&&!N.geometry.userData.dynamic&&!Array.isArray(N.material)&&N.geometry.attributes.position?.count>=16e3);if(H.length){let N=I=>kt({type:"stage",stage:"warming",frac:.565+.185*I});await fi(Ne,ge,xe,new cr,H,"island",null,N).catch(I=>console.warn("island staging",I))}}Se.staged=performance.now(),kt({type:"stage",stage:"warming",frac:.75}),document.hidden||await new Promise(H=>requestAnimationFrame(H));let P=performance.now();bf(),Se.warm=[Math.round(performance.now()-P)],kt({type:"stage",stage:"warming",frac:.94});let W=Ou(ge.getContext());if(Ge.pending){let H=Ge.pending,N=await Ge.prepare(H);Ge.pending=null,xe.add(N),Lt.push(N),N.receiveShadow=!0,N.castShadow=!ue,ue&&(Jt.push(N),H.castShadow=!0),Sa&&(N.userData.lod.fine=Ge.levels),be.has("fulldetail")||(Sa||rx).add(N);let I=rm(re=>_o(re,ct,Ce,zt));if(await At.prepare(xe,de,[I]),xe.add(I),Lt.push(I),Hn.add(I),ue&&(I.castShadow=!1,Jt.push(I)),ue){let re=sm(N);xe.add(re),Jt.push(re)}let Z=H.userData.lodPending;if(Z&&Wn){H.userData.lodPending=null;for(let ee of["near","far"])Z[ee]&&(Z[ee]=Ge.posts(Z[ee]));let re=be.has("fulldetail")?null:Z.fine?.map(({error:ee,index:ne})=>({error:ee,index:Ge.posts(ne)}));H.userData.lod={near:Z.near,far:Z.far,on:"near",...re&&{fine:re}},H.geometry.setIndex(Z.near),Wn.add(H),re&&Sa?.add(H)}}await W,kt({type:"stage",stage:"warming",frac:1}),await nr(),Se.warmed=performance.now(),o0(xe,ge,Dr),setTimeout(()=>o0(xe,ge,Dr),15e3),Se.ready=performance.now(),setTimeout(()=>Sm(ge,yo?512:1024).catch(H=>console.warn("the bark",H)).then(()=>(Se.bark=performance.now(),eo.sow().then(H=>Cu(ge,[...B.later,H].filter(Boolean),N=>At.prepareOne(N,xe,de))))).then(H=>{Se.allPrograms=[H,performance.now()]},H=>console.warn("later shaders",H)).then(()=>D.length&&fi(Ne,ge,xe,new cr,D,"far off")).then(()=>Lm(ge,yo?512:1024)).catch(H=>console.warn("the close tiles",H)).then(()=>{Se.tiles=performance.now()}),250),!be.has("capture")&&!navigator.connection?.saveData&&setTimeout(()=>{let H=document.querySelector("meta[name=rooms]")?.getAttribute("content");H&&!be.has("src")&&document.head.append(Object.assign(document.createElement("link"),{rel:"modulepreload",href:H,fetchPriority:"low"}))},4e3),Xe&&Xe.layout&&Ic("setCamp",Xe.SEAT,Xe.layout),hw(),Xe&&A&&Re(()=>import("./host-HB5X2JGJ.js"),"the fishing seat").then(({createSeat:H})=>{ft=H({renderer:ge,camera:de,scene:xe,station:Xe,sea:Mo,pano:to.panoTex,warm:N=>At.prepare(xe,de,N),hours:()=>ko,moving:nx,lens:(N,I,Z)=>{vf.hold=1-N,de.near=1.5+(Z-1.5)*N,de.fov=Gt.fov0+(I-Gt.fov0)*N,Hl()},onChange:N=>{eo.setQuiet(N),N?Go.releaseMovement():Go.syncFromCamera()}}),ft&&Jt.push(ft.root),De&&(window.FISHSEAT=ft),ft&&be.get("fish")==="seat"&&ft.sit()}).catch(H=>console.warn("the fishing seat did not load",H)),Xe&&De&&(window.STATION=Xe);let C=(H,N)=>Math.round(Se[N]-Se[H]);console.info(`load: fetch ${C("t0","fetched")} ms, parse ${C("fetched","parsed")} ms, build ${C("parsed","visited")} ms, finish ${C("visited","ready")} ms (warm-up included)`),window.T_LOAD=Se,Jc=!!Rr;let U=Rr&&await Fh(Rr,{lookat:Ll,house:qe,hours:yf});Jc=!1;let $=document.getElementById("loading");if($.style.opacity=0,setTimeout(()=>$.remove(),700),kt({type:"ready"}),gx.ready(),Nr.ready(),U&&Rr.bench&&Ue.sit(!0),De&&be.get("off")){let H=new Set(be.get("off").split(","));if(H.has("post")&&yx(!1),H.has("mirror")&&(Ie.noMirror=!0),H.has("shadow")&&(ge.shadowMap.enabled=!1),H.has("meadow"))for(let{mesh:N}of yn)N.visible=!1;H.has("tree")&&xe.traverse(N=>{N.isMesh&&N.geometry.attributes._tree_id&&(N.visible=!1)}),H.has("water")&&Mo&&(Mo.visible=!1),console.info("off: "+[...H].join(", "))}if(x){for(let H of x)Bt.has(H.o)&&(H.corners=H.positions.slice());Se.lightenPending=!0,xv(x,{workerUrl:new URL("./simplify-worker.js?v="+Eo,import.meta.url).href,ratio:0,later:_s.add,fine:{errors:kv,moving:[Ge.mesh,Ge.pending]}}).then(H=>{Se.mirrorFar=H;for(let N of x)N.o.userData.lod&&(xl.add(N.o,kv.at(-1)),_s.add(()=>ax.add(N.o))),N.corners&&(Bt.levelsOf(N.o,N.corners),N.corners=null);console.info("mirror levels (desktop): "+H.map(N=>`${N[0]} ${N[1]} -> ${N[2]}`).join("; ")+` in ${H[0]?H[0][3]:0} ms`)},H=>console.warn("mirror levels failed; the mirror keeps every triangle",H)).then(()=>{let H=hl(gs(xe,Nc,N=>!m(N)||g.some(I=>I.o===N)).filter(N=>N.geometry.attributes.position.array));return Oc([...g,...H].map(N=>({...N,attributes:[]})),{errors:mv,workerUrl:new URL("./simplify-worker.js?v="+Eo,import.meta.url).href,each:N=>{Bt.has(N.o)&&Bt.levelsOf(N.o,N.positions),N.o.userData.lod.fine&&xl.add(N.o)}})}).then(H=>{Se.lake=H,console.info("the lake's levels (desktop): "+H.map(N=>N.join(" ")).join("; ")+` in ${H.ms} ms`)},H=>console.warn("no levels for the lake; it keeps every triangle",H)).finally(()=>{Se.lightenPending=!1})}let V=()=>{if(!ys)return;let H=gs(xe,1500,N=>y(N)||ys.some(I=>I.o===N)).filter(N=>N.geometry.attributes.position.array);Oc([...ys,...Pc(H)],{workerUrl:new URL("./simplify-worker.js?v="+Eo,import.meta.url).href,each:N=>{N.o.userData.lod.fine&&_s.add(()=>Sa.add(N.o)),Bt.has(N.o)&&Bt.levelsOf(N.o,N.positions)}}).then(N=>{Se.eyeLevels=N,console.info("eye levels (phone): "+N.map(I=>I.join(" ")).join("; ")+` in ${N.ms} ms`)},N=>console.warn("no eye levels; the near ones stay",N))};if(ln?.length||V(),ln&&ln.length){Se.lightenPending=!0;let H=(Ge.mesh||Ge.pending)&&(Ge.mesh||Ge.pending).geometry;vv(ln,E,{workerUrl:new URL("./simplify-worker.js?v="+Eo,import.meta.url).href,far:{ratio:.04,error:.4},keep:new Set([H])}).then(N=>{Se.lightened=N;for(let I of ln)I.userData.lod&&(_s.add(()=>Wn.add(I)),Bt.levelsOf(I));console.info("lightened (phone): "+N.map(I=>`${I[0]} ${I[1]} -> ${I[2]} near / ${I[3]} far tris`).join("; ")+` in ${N[0]?N[0][4]:0} ms`)},N=>{console.warn("lightening failed; the phone keeps every triangle",N),Yr(xe,new Set([(Ge.mesh||Ge.pending)&&(Ge.mesh||Ge.pending).geometry]))}).finally(()=>{Se.lightenPending=!1,Se.lighten=performance.now(),V()})}if(qo.readyAt||(qo.readyAt=performance.now()),ue){let H=new Vt,N=new Le,I=new To;Ge.seen=()=>{let Z=Ge.mesh;return!Z||Z.castShadow||!Z.visible?!!Z&&Z.castShadow:(Z.geometry.boundingSphere||Z.geometry.computeBoundingSphere(),I.copy(Z.geometry.boundingSphere).applyMatrix4(Z.matrixWorld),I.radius+=1,N.multiplyMatrices(de.projectionMatrix,de.matrixWorldInverse),H.setFromProjectionMatrix(N),H.intersectsSphere(I))}}be.get("tier")==="phone"&&Uo.wholeLadder()})()},e=>{si(jc),console.error("island_world.glb failed to parse",e),Nn("The island could not load.")});var xx=!0,At=$2({renderer:ge,samples:De&&+be.get("msaa")||(ue&&!df?4:2),halfKuwahara:!1,lean:ue});$v=!0;Wu(At.target);eo.overPost({renderer:ge,post:At});De&&(window.POST=At);var gx=N2({renderer:ge,scene:xe,extraTextures:Dr,build:Eo,overlay:be.has("stats"),tier:()=>({memory:ue,touch:document.body.classList.contains("touch"),applied:qo.applied,ladderOn:qo.on}),load:()=>Se,targets:()=>{let e=ge.domElement,t=[{name:"canvas",w:e.width,h:e.height,bpp:8}];if(t.push(...At.targets()),Mo){let o=Mo.getRenderTarget();t.push({name:"mirror",w:o.width,h:o.height,bpp:8})}return sr.light&&sr.light.shadow.map&&t.push({name:"shadow",w:sr.light.shadow.mapSize.x,h:sr.light.shadow.mapSize.y,bpp:8}),Es.cache&&t.push({name:"shadow cache",w:Es.cache.width,h:Es.cache.height,bpp:8}),t}});matchMedia("(prefers-reduced-motion: reduce)").matches&&(bt.on=!1);Qv();function yx(e){xx=e}var{SUN:sr,placeSun:Nw,setLiveLight:wx,updateShadowMapSize:Hw,updateShadowUniforms:Ww}=nv({scene:xe,oilSun:ct,plasterLive:zt,visibleSunOn:hf,shadow:Ce,knobs:Ie}),Es=k1({renderer:ge,light:sr.light,knobs:Ie,on:Ce.on,near:Ce.near,lite:Ce.lite.value>.5});De&&(window.SHADOW_CACHE=Es);{let e=ge.shadowMap,t=e.render,o=Wt,n=new Me,r=o.uBranch.value.map(()=>new Me);e.render=function(...a){if(!(ue&&Ie.shadowHold&&Ie.shadowEveryFrame!==!0)||!this.autoUpdate&&!this.needsUpdate)return t.apply(this,a);let i=o.uFlutter.value,s=[Ze.heave.value,Ze.roll.value,Ze.pitch.value];n.copy(o.uTrunk.value),o.uTrunk.value.set(0,0),o.uBranch.value.forEach((h,d)=>{r[d].copy(h),h.set(0,0)}),o.uFlutter.value=0,Ze.heave.value=Ze.roll.value=Ze.pitch.value=0;try{return t.apply(this,a)}finally{o.uTrunk.value.copy(n),o.uBranch.value.forEach((h,d)=>h.copy(r[d])),o.uFlutter.value=i,[Ze.heave.value,Ze.roll.value,Ze.pitch.value]=s}}}if(De){let{installDevPanel:e}=await import("./dev-panel-STLPR57B.js");await e({Vector3:j,MathUtils:wo,camera:de,FLY:Gt,setCamMode:Zv,restoreHero:xf,LOOKAT:Ll,HOME_DROP:Kv,postMat:At.material,Wind:ks,WIND:bt,placeSun:Nw,HORIZON:vf,applyHorizon:Hl,COLLIDE:co,groundY:rt,windowVariants:Fi,TERRAIN_PROFILE:za,setPainterly:yx,setLiveLight:wx,VISIBLE_SUN:Ts,BUILD:Eo})}var Pw=document.getElementById("fps"),Uc=0,Vc=performance.now(),Lr=performance.now(),zr=0,ws=0,_a=yo;for(let e of["pointerdown","pointermove","touchstart","keydown","wheel"])addEventListener(e,()=>{Lr=performance.now()},{passive:!0});var Av=0,wl=performance.now(),$c=new j;function bx(){if(!qe.door||qe.state==="ready"||qe.pending||be.has("nohouse"))return;de.getWorldDirection($c);let e=!1;for(let t of qe.doors){let o=t.x-de.position.x,n=t.z-de.position.z,r=Math.hypot(o,n);r>30||Math.abs(de.position.y-t.y)>3||(qe.state==="idle"&&r<20&&qe.prefetch(),r<4.5&&o*$c.x+n*$c.z>.35*r&&(e=!0))}qe.byDoor=e,e?en().show(qe.state==="failed"?"try again":B1.in,()=>{Gt.on||Zv("fly"),Go.releaseMovement(),qe.pending=!0,en().show("0%",null),qe.state==="failed"&&(qe.state="idle"),qe.load()}):en().hide()}var bl=Iu(ge.getContext()),Rv={position:new j,rotation:new Ft,projection:new Le,w:0,h:0,remember(){this.position.copy(de.position),this.rotation.copy(de.quaternion),this.projection.copy(de.projectionMatrix),this.w=ge.domElement.width,this.h=ge.domElement.height},unchanged(){return this.w===ge.domElement.width&&this.h===ge.domElement.height&&this.position.distanceToSquared(de.position)<1e-8&&1-Math.abs(this.rotation.dot(de.quaternion))<1e-10&&this.projection.equals(de.projectionMatrix)}};ge.setAnimationLoop(qu(e=>{if(!Se.ready||Jc)return;let t=window.SCROLL;if(t?.busy&&(Lr=performance.now(),t.inside)){ws=zr=0,wl=Lr,t.frame(e);return}let o=bl.ready(),n=performance.now(),r=qe.pending&&qe.state==="loading";if(r&&(en().show(Math.min(99,Math.round(100*qe.progress))+"%",null),(!o||!Uo.resizePending)&&Rv.unchanged()&&(bl.slow||qe.view?.covered(de)))){ws=zr=0,wl=n;return}(Go.active()||ft&&ft.moving)&&(Lr=n);let a=!(ft&&ft.busy)&&!ko?.busy&&!Tl?.day.on&&n-Lr>(_a?2e4:2e3),i=Ie.dragFps!==!1&&n-Lr<400,h=a&&window.HOUSE_WALK?.cat?.inAction()?_a?1e3/30:1e3/60:_a?1e3/20:1e3/30,d=r?1e3/12:a?h:_a&&!i?1e3/30:0;if(De&&(window.__rest={idle:a,minInterval:d,sinceInput:Math.round(n-Lr),touch:_a}),e>0||(e=n),d||(zr=0),d){if(e<zr-4)return;zr=e-zr>d?e+d:zr+d}let v=performance.now(),c=ws?e-ws:v-wl;ws=e;let p=c/1e3,f=Math.min(p,1/15),l=Math.min(p,.1);qo.on&&qo.readyAt&&v-qo.readyAt>3e3&&!a&&!r&&Uo.tierStep(c,v,_a?40:20),qo.readyAt&&gx.frame(c),wl=v,bt.on&&(Av+=f,ks.step(f),Tt.step(f),Wt.step(f),Ge.step(f)),bt.t.value=Av,to.update(l),eo.parts.flock.others=Ue.state!=="free"||!!ko?.busy,eo.update(l),Ms?.update(l),o&&_x(),ft&&ft.busy?ft.tick(l):(Gt.on?ex(l):tx(l),bx(),Ue.tick(l)),ef.step(),ko?.tick(l),Tl?.tick(l,Ue.place?Ue.state:"free");{let b=Ms?.footing;b?La.tread("finch",b[0],b[2],.25,1.1):La.lift("finch")}La.update(de.position,v/1e3),v-Vc>=500&&(Pw.textContent=`${Math.round(Uc*1e3/(v-Vc))} fps \xB7 wind ${ks.U.toFixed(1)} m/s`,Uc=0,Vc=v),!Gt.on&&!(ft&&ft.busy)&&(pf.update(),Jv(null)),ft&&ft.near(de.position),xw(),o&&(Uc++,bf(e),t?.busy&&t.after(f),qe.state==="loading"||qe.state==="idle"&&qe.byDoor?(Rv.remember(),bl.submitted()):bl.clear())}));var _l=!0,Dv=-1,Bv=0,sf=0;function _x(){Uo.resizeForFrame()&&(de.aspect=innerWidth/innerHeight,Gt.fov0=Yv(de.aspect),ft?.busy||(de.fov=Gt.fov0),Hl(),Ue.refit())}function bf(e=performance.now()){Uo.resizePending&&_x(),window.HOUSE_WALK?.cat?.advance(e),sf++,_s.look(de);let t=.5*ge.domElement.height*Math.abs(de.projectionMatrix.elements[5]),o=zs.update(Math.hypot(de.position.x-Wt.cx,de.position.z-Wt.cz),t);if(Al?.update(de,ge),zs.main(),ix?.update(de),ue){let i=Wn.update(de),s=performance.now();(Ie.shadowHold&&Ie.shadowEveryFrame!==!0?i||Es.stats.away||Math.abs(o-Dv)>.05||s-Bv>4e3:Ie.shadowEveryFrame!==!1||(sf&1)===1)&&(_l=!0,Dv=o,Bv=s),ge.shadowMap.autoUpdate=!1,ge.shadowMap.needsUpdate=_l,_l=!1}Hn.update(de)&&(_l=!0),Ie.eyeLevel!==!1&&(ax||Sa)?.eye(de,t,Ie.eyePx),Ml.update(de),bs.update(de),rx.update(de),Ie.insectSight!==!1?eo.insects.look(de):eo.insects.show(),Sl?.update(de,t),El?.update(de,t),ar&&(ar.swell.want=Ue.place?.swell&&(Ue.state==="seated"||Ue.state==="in")?1:0),ar&&ar.updateCamera(de,Co.level,ft?.busy,ft&&Xe.SEAT),Hw(),Ww(),ap(bt.t.value),Rl.value=Ie.lodOff?0:1,Ie.mirrorKeep!==void 0&&(wf.value=Ie.mirrorKeep),Ql(de,1,Rl.value>=.5,Ie.lodRangeOff),Ea?.update(de,ge);let n=window.HOUSE_WALK,r=(n?n.byClosedWall:qe.byDoor)&&Ie.doorView!==!1&&qe.view,a=Ie.roomView!==!1&&n?.windows;n?.glass?.draw(de,Ie.glass!==!1);try{let i=Ie.sightLines===!1?null:tf;r&&r.begin(de,Mo,yn,i),a&&a.begin(de,n.doors,ge.shadowMap,Lt,Mo,yn,Ie.roomInMirror?null:Jt,Ie.roomRanges!==!1,i,qe.view,Ie.storeys!==!1?n.storeys:null),Ie.turfCut!==!1&&Ea?.cut(jv(de)),xx?At.render(xe,de,Ie):ge.render(xe,de)}finally{lw(),a&&a.end(),r&&r.end()}}window.RENDER_ONCE=bf;De&&(window.BODIES=Bt);window.STEP=e=>{Gt.on?ex(e):tx(e),bx()};window.HOUSE=qe;Nv();
