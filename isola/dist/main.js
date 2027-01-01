import{a as di,b as ll,c as hu,d as pu}from"./chunk-MRA35ASZ.js";import{a as li}from"./chunk-EPTKEVQR.js";import{a as D1,c as N1,d as iu,f as Lu}from"./chunk-RSVGBEAJ.js";import{e as Mu}from"./chunk-3HROPQ62.js";import{b as om,c as am}from"./chunk-AAEIPFEF.js";import{a as Sa,b as lu,c as cu,d as fu,e as uu,f as mu,i as du,j as Tu}from"./chunk-SYNW766Q.js";import{A as ku,B as jr,D as zu,a as q1,b as go,f as vu,h as xu,i as gu,k as wu,n as yu,o as bu,s as Ja,t as Ea,u as hi,v as _u,w as Su,x as Eu,y as vi}from"./chunk-KZDOHVEE.js";import{$ as xl,A as Hu,B as ul,C as Wu,D as Pu,E as Ou,F as ml,G as Cu,H as Fu,I as Iu,J as _i,M as qu,Q as Gu,R as Uu,S as $u,U as Vu,W as nr,X as tm,Y as pl,Z as Ei,_ as vl,b as ri,c as O1,d as pt,e as G1,f as U1,g as ua,h as or,i as ar,j as ui,l as mi,m as pi,n as Au,o as Ru,p as xi,q as gi,r as Du,s as wi,t as Ma,u as cl,v as Nu,w as fl,x as yi,y as bi,z as Bu}from"./chunk-XWQRRRXM.js";import{b as ju,d as Ku,f as Si,g as Xu,h as Yu,i as dl,j as hl,k as Zu,l as Qu,m as Ju,n as em}from"./chunk-S4TO55OX.js";import{a as _a,b as si}from"./chunk-VEGBX3Z5.js";import{a as sl,b as Sn,c as B1}from"./chunk-W2QW5VA4.js";import{a as wt,b as En,c as H1,d as W1,e as P1}from"./chunk-FHT5FSEO.js";import{a as nu}from"./chunk-2XYARAY5.js";import{a as nl}from"./chunk-7BJK746O.js";import{B as Q1,D as Vr,E as ru,F as su,G as il,a as ol,b as h1,c as p1,d as v1,e as x1,f as xo,g as g1,h as w1,i as y1,j as b1,k as L1,l as _n,m as T1,n as A1,o as R1,p as er,q as tr,r as $r,s as V1,t as j1,u as K1,v as X1,w as Y1,x as Z1,y as ci}from"./chunk-4PZ52JRG.js";import{e as J1,f as qe,g as eu,h as tu,i as fi,j as ou,k as au}from"./chunk-XBKABOP4.js";import{a as Js,b as la,c as Ya,d as Za,e as ei,f as M1,g as k1,h as z1,k as ti}from"./chunk-Q3QU7X2A.js";import{a as Jn,b as Ur,c as C1,d as ii,e as F1,f as I1,g as Go,j as Pt,m as $1,n as fa}from"./chunk-KM4HZ4M6.js";import{e as Xn,i as Yn,j as Zn,m as rl,n as E1}from"./chunk-KDEOCD3W.js";import{a as Ne,b as Xa,c as bn,d as al,e as _1,f as S1}from"./chunk-3U6JVE7L.js";import"./chunk-ILLF2WU5.js";import{a as qo,c as Qs}from"./chunk-Z5SBSBY5.js";import{i as ni}from"./chunk-JGX6IF5S.js";import{b as Qa,c as Qn,e as Wt,f as ca,g as oi,h as ai}from"./chunk-LLQYM3Q5.js";import{a as He}from"./chunk-ML3HZVJS.js";import{$ as Xf,$a as Gr,$b as d1,Aa as fo,B as co,Ca as $t,D as jn,Da as qr,E as sa,Ea as ye,F as $f,Fa as Zf,G as $s,Ga as ht,H as ia,Ha as Xe,I as ya,Ia as Le,J as Vf,K as jf,Ka as Qf,La as Tt,Ma as Jf,Na as Ks,Oa as e1,Pa as Qt,Q as Kf,Qa as Co,Ra as Xs,Rb as c1,Ta as t1,Tb as f1,Ua as Ys,Va as Zs,Wa as yn,Wb as u1,Xa as o1,Ya as a1,Yb as m1,Za as Fo,_ as Vs,_a as n1,aa as Po,c as Wf,db as Io,e as Pf,fa as js,fb as r1,g as ct,ga as Ir,h as Of,i as Cf,ia as Mo,ja as Me,l as Ff,oa as ot,ob as s1,p as If,pa as ba,r as qf,ra as Ut,rb as i1,sa as K,ta as rt,u as Gf,ua as Oo,v as Uf,va as Yf,w as Us,wa as Ae,wb as l1,y as Wo,ya as Kn}from"./chunk-JSTL4IB7.js";import"./chunk-WOT6VMZA.js";var en={board:41,ledge:42,brace:43,strap:45,pintle:46,nail:47,dog:48},Ix=[8685940,8292471,8555900,7898229,8884603],qx={[en.ledge]:7633766,[en.brace]:7436387,[en.strap]:4931379,[en.pintle]:4076587,[en.nail]:7167307,[en.dog]:4931379};function Gx(e,t){let o=[e.z<0?e.z*e.z:0,e.z>0?e.z*e.z:0,e.x*e.x,e.y*e.y];return(o[0]*1+o[1]*.68+o[2]*(e.x>0?.84:.61)+o[3]*(e.y>0?t:.45))/Math.max(1e-6,o[0]+o[1]+o[2]+o[3])}function nm(e,{pos:t,made:o,index:a},n,r){let i=new Float32Array(t.length),s=new K,d=new K,h=new K,x=new K,l=n%2?1:-1,v=[];for(let f=0;f<a.length;f+=3){let[c,b,g]=[a[f],a[f+1],a[f+2]];s.fromArray(t,c*3),d.fromArray(t,b*3).sub(s),h.fromArray(t,g*3).sub(s),x.crossVectors(d,h);for(let E of[c,b,g])i[E*3]+=x.x,i[E*3+1]+=x.y,i[E*3+2]+=x.z}for(let f=0;f<t.length/3;f++){let c=Math.round(o[f*3+2]);x.fromArray(i,f*3).normalize();let b=c===en.board?Ix[(Math.round(o[f*3])+(l===1?2:0))%5]:qx[c]??5260085;v.push(e.point(new K().fromArray(t,f*3),b,Gx(x,c===en.board?1.23:1.06)))}for(let f=0;f<a.length;f+=3){let[c,b,g]=[v[a[f]],v[a[f+1]],v[a[f+2]]];r==="far"?e.farFace(c,b,g):e.face(c,b,g,void 0,!1)}}var Ux=la?[0,1]:[0,1,2,3];function rm(e,t){if(![0,1,2,3].every(o=>t?.[`shutter_${o}`]&&t[`shutter_${o}_far`]))return!1;for(let o of Ux)nm(e,t[`shutter_${o}`],o,"near"),nm(e,t[`shutter_${o}_far`],o,"far");return!0}var{sin:rr,cos:Kr,abs:$x,PI:sm}=Math,Xr={x:1.466,y:2.511,z:-8.026,pitch:.36},gl={x:[3.966,5.366],old:(e,t,o)=>(e>3.92&&e<4.01||e>5.32&&e<5.41)&&t>.64&&t<.87&&o>-8.09&&o<-7.8};function im(){let e=Qs({lod:!0}),t=5260085,o=8743241;function a(i,s,d,h,x,l,v,f=0){let c=[];for(let g of[-1,1])for(let E of[-1,1])for(let p of[-1,1]){let S=E*x*.5,w=p*l*.5;c.push(qo(i+g*h*.5,s+S*Kr(f)-w*rr(f),d+w*Kr(f)+S*rr(f)))}function b(g,E,p,S,w){let m=e.point(c[g],v,w),y=e.point(c[E],v,w);e.face(m,y,e.point(c[p],v,w),e.point(c[S],v,w))}b(0,2,4,6,1),b(1,5,3,7,.68),b(0,1,2,3,.61),b(4,6,5,7,.84),b(2,3,6,7,1.23),b(0,4,1,5,.45)}let n=[8685940,8292471,8555900,7898229,8884603];if(!rm(e,_n.value))for(let i of la?ol.slice(0,1):ol)for(let s of[-1,1]){let d=i+s*h1,h=w1(d);for(let x=0;x<5;x++){let[l,v]=y1(d,x),f=h+l,c=v1+v-l;a(d+(x-2)*p1,f+c*.5,(xo.back+xo.face)/2,.097,c,xo.back-xo.face,n[(x+(s===1?2:0))%5])}for(let x of x1){let l=h+x;a(d,l,(xo.face+xo.ledge)/2,2*g1,.079,xo.face-xo.ledge,7633766),a(d-s*.117,l,xo.iron+.0025,.31,.028,.005,t),e.tube(qo(d-s*.257,l-.038,xo.face+.01),qo(d-s*.257,l+.038,xo.face+.01),.011,.011,t,7);for(let v of[0,.19])e.blob(d-s*v,l,xo.iron-.002,.01,.01,.005,10059869,0,4)}}let r=Xr.x;for(let i of[-1,1]){let s=r+.643*i;a(s,2.33,-7.837,.063,.394,.081,6902584),a(s,2.449,-8.046,.058,.062,.47,8020550,-Xr.pitch),a(s,2.321,-8.036,.064,.063,.428,o,.56)}for(let i=0;i<10;i++){let s=r+(i-4.5)*.165,d=.011*Kr(i*1.35)-.016*rr(i*sm/9);a(s,Xr.y+d*.4,Xr.z,.163,.044,.598+.016*rr(i*3),[8744275,9599835,9008734][i%3],-Xr.pitch)}a(r,2.373,-8.289,1.683,.079,.054,7757896),a(r,2.417,-8.302,1.695,.019,.058,10127725);for(let i of gl.x){a(i,.706,-7.806,.062,.3,.052,6046258),a(i,.836,-7.964,.056,.04,.3,6703670);let s=7,d=.021,h=[];for(let x=0;x<=s;x++){let l=x/s*sm/2,v=.232,f=.594+v*rr(l),c=-7.826-.25*(1-Kr(l)),b=qo(0,.25*rr(l),v*Kr(l)).normalize(),g=.019+.007*$x(2*x/s-1);h.push([-1,1].map(E=>[-1,1].map(p=>qo(i+p*d,f+E*g*b.y,c+E*g*b.z))))}for(let x=0;x<s;x++){let[l,v]=[h[x],h[x+1]],f=6440757,c=.62+.4*x/s,b=(g,E,p,S,w)=>e.face(e.point(g,f,w),e.point(E,f,w),e.point(p,f,w),e.point(S,f,w));b(l[0][0],l[0][1],v[0][0],v[0][1],1.25-c*.5),b(l[1][1],l[1][0],v[1][1],v[1][0],c),b(l[0][1],l[1][1],v[0][1],v[1][1],.88),b(l[1][0],l[0][0],v[1][0],v[0][0],.88)}}return e.finish("Weathered shutters and rain board")}var Vx={get value(){let e=Math.abs(ca.value-.5);return e<.12?1:e>.2?0:(.2-e)/.08}},jx=`
varying highp vec4 vCloth; varying highp vec4 vSewn; varying vec3 vFold, vAcross, vDown;
float wHash(vec2 p) { p = fract(p * vec2(.1031, .1030)); p += dot(p, p.yx + 33.33); return fract((p.x + p.y) * p.x); }
float wNoise(vec2 p) { vec2 i = floor(p), u = fract(p); u = u * u * (3. - 2. * u); return mix(mix(wHash(i), wHash(i + vec2(1., 0.)), u.x), mix(wHash(i + vec2(0., 1.)), wHash(i + 1.), u.x), u.y); }
float wBand(float v, float at, float half_, float px) { return clamp((half_ - abs(v - at)) / max(px, .0002) + .5, 0., 1.) * min(1., 2. * half_ / max(px, .0002)); }
${N1}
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
`,Kx="-.04, .58",lm=".85",Xx=".34",Yx=".6",cm=".34",Zx=1,Qx=25*5e-4,Jx=`
uniform float uWashNight, uWashGold, uWashDeep;

vec3 wHeld() { return wIs(2.) ? vec3(.040, .430, .92) : wIs(3.) ? vec3(.030, .570, .70) : wIs(4.) ? vec3(.025, .545, .50) : wIs(5.) ? vec3(.074, 1.115, 1.08) : wIs(6.) ? vec3(.030, .370, .90) : wIs(7.) ? vec3(.030, .630, .74) : vec3(.055, .285, .90); }
float wWide() { return wIs(2.) ? .47 : wIs(3.) ? .62 : wIs(4.) ? .57 : wIs(5.) ? 1.18 : wIs(6.) ? .40 : wIs(7.) ? .66 : .415; }
vec3 washingLight(vec3 col, vec3 n, vec3 look, vec3 sun, float lit) {
  if (vCloth.w > 1.5) lit = mix(lit, 1., uWashNight);

  float face = vSewn.w > .5 ? 1. : -1.; n = normalize(n);
  if (vCloth.w > 1.5) { vec3 T = vAcross - n * dot(n, vAcross); T *= inversesqrt(max(dot(T, T), 1e-8)); vec3 B = vDown - n * dot(n, vDown) - T * dot(T, vDown); B *= inversesqrt(max(dot(B, B), 1e-8));
    n = normalize(n + face * ${1.27*Zx} * (vFold.x * T + vFold.y * B)); }
  float f = smoothstep(-.12, .8, dot(n, sun)) * lit; if (vCloth.w < 1.5) return col * (.80 + .28 * f) * mix(.86, 1., smoothstep(0., .85, f));
  vec2 p = vCloth.xy; vec3 along = vec3(.97815, 0., .20791); if (!gl_FrontFacing) n = -n; float px = length(fwidth(p)), dyed = wIs(2.) || wIs(6.) ? 1. : 0., facing = dot(n, sun), side = sign(dot(sun, along));


  float own = vCloth.w; vec3 held = wHeld(); float h = held.z, hem = vSewn.x; vec3 toEye = n; if (dot(toEye, look) > 0.) toEye = -toEye;
  float turn = dot(toEye, along) * side, plane = smoothstep(-.4, .4, turn), fa = dot(toEye, sun);
  float shade = (1. - smoothstep(${Kx}, fa)) * ${lm}, deep = (1. - smoothstep(-.16, .34, fa)) * smoothstep(-.70, -.10, fa) * ${Xx};

  float stood = vFold.z * face * ${(127*Qx).toFixed(4)}, hollow = smoothstep(.06, .62, -stood), crest = smoothstep(.05, .40, stood); shade = max(shade, hollow * ${cm} * mix(1., .38, dyed) * (own < 2.5 || own > 7.5 ? .35 : 1.));
  vec3 high = mix(vec3(1.205, 1.160, 1.095), vec3(1.15, 1.14, 1.08), dyed), low = mix(vec3(.605, .630, .880), vec3(.72, .63, .60), dyed), core = mix(vec3(.330, .320, .495), vec3(.50, .40, .42), dyed);

  float moonward = 1. - smoothstep(.0, .055, side > 0. ? wWide() - p.x : p.x); vec3 moon = mix(vec3(1.62, .93, .84), wIs(6.) ? vec3(1.62, 1.00, 1.02) : vec3(1.22, .84, 1.60), dyed); moon *= mix(vec3(1. + .20 * moonward), vec3(.43, .57, .88) * (1. + .70 * moonward), uWashNight * uWashDeep);
  high = mix(high, moon, uWashNight); low = mix(low, moon * vec3(.70, .76, .86), uWashNight); core = mix(core, moon * vec3(.43, .50, .62), uWashNight);
  vec3 c = col * mix(mix(high, low, shade * mix(1., .9, dyed)), core, deep);
  c *= mix(vec3(.80, .84, .96), vec3(1.), lit) * (1. + .07 * crest * ${cm});

  if (own > 3.5 && own < 5.5) { float W = wWide(), wob = .0035 * sin(p.y * 23. + own) + .0015 * sin(p.y * 71. + 2. * own), dx = p.x - .5 * W + wob, dq = min(abs(p.x - .25 * W - wob), abs(p.x - .75 * W + wob)), dy = p.y - .5 * h + .0035 * sin(p.x * 19. + own) + .0015 * sin(p.x * 67.), wpx = max(.0030, px * 1.4);
    float alongY = .35 + .65 * smoothstep(.25, .75, wNoise(vec2(p.y * 9., own))), alongX = .35 + .65 * smoothstep(.25, .75, wNoise(vec2(p.x * 9., own + 3.)));
    float fold = (exp(-pow(dx / wpx, 2.)) + (own > 4.5 ? .55 * exp(-pow(dq / wpx, 2.)) : 0.)) * alongY + .75 * exp(-pow(dy / wpx, 2.)) * alongX, lip = exp(-pow((dx - 2.2 * wpx * side) / (1.4 * wpx), 2.)) + .75 * exp(-pow((dy + 2.2 * wpx) / (1.4 * wpx), 2.));
    float far_ = 1. - smoothstep(.0015, .0045, px); c = mix(c, min(c, vec3(1.)) * vec3(.88, .88, .92), min(1., .50 * fold * far_)); c *= 1. + .05 * lip * far_ * (1. - shade); }

  for (int k = 0; k < 2; k++) { float lean = k == 0 ? 1. : -1.; vec2 d = p - vec2(k == 0 ? held.x : held.y, .036); float r = length(d);
    if (r < .10) { float a = atan(d.x * lean, max(d.y, 1e-4)), w = max(.05, px / max(r, .01)), drag = exp(-pow((a - .50) / (w + .07), 2.)) + .55 * exp(-pow((a - .92) / (w + .06), 2.));
      float bite = .55 * drag * smoothstep(.003, .012, r) * (1. - smoothstep(.03, .10, r)) * (1. - .4 * dyed) + .9 * (1. - smoothstep(.003, .011, length(d * vec2(1., 1.8))));
      c = mix(c, min(c, vec3(1.)) * vec3(.80, .81, .86), min(1., bite)); } }
  float foot_ = smoothstep(.70, 1., p.y / h); c *= mix(vec3(1.), vec3(.97, 1.02, .90), foot_ * (.35 + .65 * shade) * (1. - dyed));

  float through = mix(smoothstep(.02, .62, -fa), smoothstep(-.10, 1., -fa), ${Yx}) * lit * (1. - .45 * (1. - smoothstep(.0175, .0205, hem))) * (wIs(3.) || wIs(6.) || wIs(7.) ? .72 : wIs(2.) || wIs(8.) ? .80 : 1.) * (.50 + .30 * smoothstep(.45, 1., p.y / h) + .16 * smoothstep(.10, .45, abs(n.y)));
  c *= mix(vec3(1.), mix(vec3(1.72, 1.58, 1.34), vec3(1.60, 1.66, 1.12), foot_ * .7) * mix(1., .80, shade) * mix(.80, 1., plane), through * (1. - uWashNight));

  c *= mix(vec3(1.), own < 2.5 ? vec3(.92, .90, 1.10) : dyed > .5 ? vec3(.70, .92, 1.55) : mix(vec3(.76, .80, 1.42), vec3(.80, .875, 1.42), plane), uWashGold);

  float cool = clamp(max(shade / ${lm}, hollow * (own < 2.5 || own > 7.5 ? .35 : .70)) + deep, 0., 1.) * (1. - .55 * dyed), warmth = max(crest, 1. - cool) * (1. - cool);
  c *= mix(vec3(1.), mix(vec3(1.), vec3(.86, .90, 1.22), cool) * mix(vec3(1.), vec3(1.05, 1.00, .86), warmth), uWashGold * (1. - uWashNight));
  return c;
}
`;function fm(e){let t=e.onBeforeCompile,o=e.customProgramCacheKey?.bind(e);return e.onBeforeCompile=(a,n)=>{t?.call(e,a,n),a.uniforms.uWashNight=Wt,a.uniforms.uWashGold=ai,a.uniforms.uWashDeep=Vx,a.vertexShader=`attribute vec4 aCloth, aSewn; attribute vec3 aFold, aAcross, aDown; varying highp vec4 vCloth; varying highp vec4 vSewn; varying vec3 vFold, vAcross, vDown; 
`+a.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vCloth = vec4(aCloth.w < 1.5 ? (modelMatrix * vec4(position, 1.)).xyz : vec3(aCloth.xy * ${1e-4}, length(normal) - 1.), aCloth.w); vSewn = vec4(aSewn.xyz * ${1e-4}, aSewn.w); vFold = aFold; vAcross = aAcross; vDown = aDown;
 if (dot(transformedNormal, transformedNormal) < 1e-8) transformedNormal = vec3(0., 1., 0.);
 if (aCloth.w < 1.5 && vCloth.y < 1.17) { transformed.y -= .12 / length(modelMatrix[1].xyz); vCloth.y -= .12; }`),a.fragmentShader=jx+Jx+a.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
 diffuseColor.rgb = washed(vCloth, vSewn);`)},e.customProgramCacheKey=()=>(o?o():"")+"-washing-cut",e}var{sin:ka,cos:za,PI:dm,min:e3,max:Mi}=Math,t3=(e,t,o)=>e+(t-e)*o,tn=dm*2,Yr=(e,t,o)=>{let a=e3(1,Mi(0,(o-e)/(t-e)));return a*a*(3-2*a)},Jt={head:.046,crotch:.0066,foot:-.07,r:.0086,nip:.0032,jaw:-.04,pivot:.014,coil:.0036},um=(e,t,o)=>[wt.mid[0]+e*wt.along[0]+(t+wt.off)*wt.across[0],o+En(e),wt.mid[1]+e*wt.along[1]+(t+wt.off)*wt.across[1]],o3=0,a3=1,mm=2,n3=3;function r3(){let e=ni(),t=r=>{H1.forEach(([d,h,x],l)=>{e.id=l;let v=1+.05*ka(l*5.1),f=za(h),c=ka(h),b=za(x),g=ka(x);e.shift=([_,M,z])=>{let u=_*f-z*c,L=_*c+z*f;return um(d+u,M*b-L*g,M*g+L*b+En(d)-En(d+u))};let E=Jt.head*v,p=Jt.jaw,S=_=>(_>Jt.pivot?.005-7e-4*Yr(Jt.pivot,E,_):.005-6e-4*Yr(Jt.pivot,p,_))*(_>E-.004?Math.sqrt(Mi(.3,1-((_-E+.004)/.0046)**2)):1),w=_=>{let M=wt.r+9e-4,z=Math.abs(_)<M?2*Math.sqrt(M*M-_*_):0;return Mi(_<Jt.pivot?.0012:.0016+.0024*Yr(Jt.pivot,E,_),z)},m=_=>(_>Jt.pivot?.0048-.001*Yr(Jt.pivot,E,_):.0046-8e-4*Yr(-.004,p,_))*(_<p+.003?Math.sqrt(Mi(.15,1-((p+.003-_)/.0032)**2)):1),y=r?[p,p+.003,-.024,-.012,-.0068,-.0035,0,.0035,.0068,.0128,.0152,.025,.036,E-.003,E]:[p,0,Jt.pivot,E],k=(_,M,z,u)=>{let L=_*tn+dm/8,T=za(L),R=ka(L),A=r?.45:1;return[M*Math.sign(T)*Math.abs(T)**A,(z+u)/2+(u-z)/2*Math.sign(R)*Math.abs(R)**A]};for(let _ of[-1,1])e.net(y.length-1,r?8:4,(M,z,u,L)=>{let T=y[L],R=w(T)/2,A=r&&Math.abs(T-Jt.pivot)<.0016?9e-4*(1-Math.abs(T-Jt.pivot)/.0016):0,[D,N]=k(M,S(T),R,R+m(T)-A);e.put([D,_*N,T],M,T,Math.abs(N-R)<4e-4?a3:o3)});if(r){let _=Jt.coil,M=75e-5,z=4.5,u=L=>[-.0064+.0128*L,_*za(L*z*tn),Jt.pivot+_*ka(L*z*tn)];e.net(30,3,(L,T)=>{let R=u(T),A=L*tn,D=[0,za(T*z*tn),ka(T*z*tn)];e.put([R[0]+M*ka(A),R[1]+M*za(A)*D[1],R[2]+M*za(A)*D[2]],L,T,mm)});for(let L of[-1,1]){let T=L*(w(.024)/2+m(.024)+M*.6);e.net(1,6,(R,A)=>{let D=R*tn;e.put([L*.004+M*za(D),T+M*ka(D),t3(Jt.pivot+.002,.03,A)],R,A,mm)})}}}),e.shift=d=>d,e.id=20;let i=r?140:40,s=r?9:4;e.net(i,s,(d,h)=>{let x=wt.end*(2*h-1),l=d*tn;e.put(um(x,wt.r*za(l),wt.r*ka(l)),d,x,n3)})};t(!0);let o=e.index.length;t(!1);let a=e.mesh("","",null,"","").geometry,n=a.index.array;return{geometry:a,near:new ye(n.slice(0,o),1),far:new ye(n.slice(o),1)}}var s3=`
float pgHash(vec2 p) { vec3 q = fract(p.xyx * .1031); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y) * q.z); }
float pgNoise(vec2 p) { vec2 i = floor(p), u = fract(p); u = u * u * (3. - 2. * u); return mix(mix(pgHash(i), pgHash(i + vec2(1., 0.)), u.x), mix(pgHash(i + vec2(0., 1.)), pgHash(i + 1.), u.x), u.y); }
vec3 linePegs(vec3 p, vec4 m) {
  float id = floor(m.w + .5), kind = m.z, px = max(length(fwidth(p)), .00004);
  if (kind > 2.5) {
    float lay = fract(m.y * 75. + m.x * 3.), seen = 1. - smoothstep(.0016, .0052, px), strand = 4. * lay * (1. - lay), hair = pgNoise(vec2((m.y * 75. + m.x * 3.) * 6., m.y * 900. - m.x * 40.));
    vec3 c = mix(vec3(.300, .195, .098), vec3(.430, .320, .190), pgNoise(vec2(m.y * 9., 2.)) * .6 + .4 * smoothstep(.2, .8, sin(m.x * 6.2831853) * .5 + .5));
    return c * mix(.86, .34 + .76 * sqrt(max(strand, 0.)), seen) * mix(1., .84 + .32 * hair, seen);
  }
  if (kind > 1.5) { float shine = .5 + .5 * sin(m.x * 6.2831853 + 1.2); vec3 c = mix(vec3(.40, .41, .43), vec3(.30, .16, .07), .55 * smoothstep(.62, .85, pgNoise(p.xz * 900. + p.y * 1300. + id * 9.))); return c * (.55 + .45 * shine * shine); }

  float tone = pgHash(vec2(id, 4.)), turn = kind > .5 ? m.x * .3 : m.x, fine = 1. - smoothstep(.0006, .0020, px);
  float line = pgNoise(vec2(turn * 46. + id * 13., m.y * 38.)), hairs = pgNoise(vec2(turn * 150. + id * 5., m.y * 110.)), fleck = smoothstep(.80, .93, pgNoise(vec2(turn * 80. + id * 3., m.y * 420.)));
  vec3 c = mix(vec3(.330, .185, .080), vec3(.520, .350, .185), .30 + .45 * tone + .35 * (line - .5)); c = mix(c, vec3(dot(c, vec3(.3, .55, .15))) * vec3(1.04, 1.01, .96), .30 + .38 * pgHash(vec2(id, 9.)) * smoothstep(-.03, .045, m.y) + .12 * pgNoise(vec2(m.x * 7. + id, m.y * 60.)));
  c *= 1. + fine * (.22 * (hairs - .5) - .24 * fleck); c *= mix(1., .86, smoothstep(-.026, -.040, m.y)); c *= 1. - .30 * exp(-pow((m.y - .0140) / .0018, 2.));
  return kind > .5 ? c * .52 : c;
}
`;function hm(e){let{geometry:t,near:o,far:a}=r3(),n=new $t({side:ct,fog:!0});t.setIndex(o),t.computeBoundingSphere(),n.name="line-pegs",e(n);let r=n.onBeforeCompile,i=n.customProgramCacheKey.bind(n);n.onBeforeCompile=(d,h)=>{r.call(n,d,h),d.vertexShader=`attribute vec3 made; attribute float own; varying vec4 vPeg; varying vec3 vPegAt;
`+d.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vPeg = vec4(made, own); vPegAt = position;`),d.fragmentShader=`varying vec4 vPeg; varying vec3 vPegAt;
`+s3+d.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
 diffuseColor.rgb = linePegs(vPegAt, vPeg);`)},n.customProgramCacheKey=()=>i()+"|line-pegs";let s=new Le(t,n);return s.name="The line and its pegs",s.castShadow=!0,s.receiveShadow=!1,s.userData.keepPainted=!0,s.userData.lod={near:o,far:a,on:"near"},s}var ki=.5,on=8;function i3(e,t,o){let[a,n,r]=t,i=Array.from({length:Math.ceil((o-n)/ki)},()=>[]);for(let l=0;l<e.count;l++){let v=e.getY(l);if(v<=n||v>=o)continue;let f=e.getX(l),c=e.getZ(l);Math.hypot(f-a,c-r)<4&&i[Math.floor((v-n)/ki)]?.push(f,c)}let s=[],d=a,h=r,x=1;return i.forEach((l,v)=>{for(let f=0;f<4;f++){let c=[];for(let E=0;E<l.length;E+=2)Math.hypot(l[E]-d,l[E+1]-h)<x*1.45+.08&&c.push(l[E],l[E+1]);if(c.length<16)return;let b=E=>{let p=c.filter((S,w)=>w%2===E).sort((S,w)=>S-w);return(p[Math.floor(p.length*.03)]+p[Math.floor(p.length*.97)])/2};d=b(0),h=b(1);let g=[];for(let E=0;E<c.length;E+=2)g.push(Math.hypot(c[E]-d,c[E+1]-h));x=g.sort((E,p)=>E-p)[g.length>>1]}s.push([d,n+(v+.5)*ki,h,x])}),s}function pm(e,t,o){let a=i3(e,t,o);if(a.length<4)return null;let[n,r]=[a[0],a[a.length-1]];a.unshift([n[0],n[1]-1,n[2],n[3]*1.15]),a.push([r[0],r[1]+ki,r[2],r[3]*.8]);let i=[],s=[];return a.forEach(([d,h,x,l],v)=>{for(let f=0;f<on;f++){let c=f/on*Math.PI*2;if(i.push(d+l*Math.cos(c),h,x+l*Math.sin(c)),!v)continue;let b=(v-1)*on+f,g=(v-1)*on+(f+1)%on;s.push(b,b+on,g,g,b+on,g+on)}}),l3("Trunk shade",i,s)}function vm(e){let t=new Xe,{geometry:o}=e;t.setAttribute("position",o.attributes.position),t.setIndex(e.userData.lod.sun||e.userData.lod.far),t.boundingSphere=o.boundingSphere;let a=xm("Laundry shade",t);return a.userData.shadowDynamic=a.userData.dynamic=!0,a}function l3(e,t,o){let a=new Xe;a.setAttribute("position",new ht(t,3)),a.setIndex(o);let n=xm(e,a);return n.userData.shadowStatic=!0,n}function xm(e,t){let o=new Le(t,new $t({colorWrite:!1,depthWrite:!1,side:ct}));return o.name=e,o.castShadow=!0,o.layers.set(ri),o}function gm(e){return e.max.z-e.min.z>3?-1:e.max.z-e.min.z>e.max.x-e.min.x?3:e.max.y+e.min.y>4.9?1:e.min.z<-3.52?2:0}var wm=`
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
`;var ym=`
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
`;var ft={x:7.56,r:.038,hopper:{top:3.985,h:.215,w:.27},foot:1.428},bm=[ft.hopper.top-ft.hopper.h-.045,ft.hopper.top-ft.hopper.h-.045-1.83],vt=e=>e.toFixed(4),_m=`
  if(wallId==1.&&abs(along-${vt(ft.x)})<.40&&h<${vt(ft.hopper.top+.05)}){
    float dx=along-${vt(ft.x)}, ax=abs(dx), soft_=max(.004,1.2*fwidth(along));

    W*=1.-.22*(1.-smoothstep(${vt(ft.r)},${vt(ft.r+.05)},ax))*step(${vt(ft.foot)},h)*step(h,${vt(ft.hopper.top-ft.hopper.h)});

    float below=${vt(ft.hopper.top-ft.hopper.h)}-h, tongue=.15+.06*hwNoise(vec2(along*19.,1.3))-.06*below, run=step(0.,below)*(1.-smoothstep(.25+.85*hwNoise(vec2(along*11.,7.)),1.35,below));
    float wet=run*(1.-smoothstep(tongue-soft_,tongue+soft_,ax))*(.55+.45*hwNoise(vec2(along*31.,h*2.)));
    W*=mix(vec3(1.),vec3(.56,.55,.50),wet*.85); W*=mix(vec3(1.),vec3(.70,.52,.38),wet*(1.-smoothstep(.0,.05,ax))*.65);

${bm.map((e,t)=>`    { float y_=${vt(e)}, dn=y_+.040-h;
${[-1,1].map(o=>`      { float sx=${vt(o*(ft.r+.03))}+.003*sin(h*31.), len=${vt(.28+.36*((t*2+(o+1)/2)*.37%1))}, w_=.004+.006*smoothstep(.0,.25,dn);
        W*=mix(vec3(1.),vec3(.55,.36,.24),.85*step(0.,dn)*(1.-smoothstep(.0,len,dn))*(1.-smoothstep(w_-soft_*.5,w_+soft_*.5,abs(dx-sx)))); }`).join(`
`)}
      float fan=step(0.,y_-h)*(1.-smoothstep(.0,.55,y_-h))*(1.-smoothstep(${vt(ft.r*.5)},${vt(ft.r+.02)},ax-.02*(y_-h)))*(.4+.6*hwNoise(vec2(along*40.,h*3.)));
      W*=mix(vec3(1.),vec3(.70,.60,.50),fan*.55); }`).join(`
`)}
  }
`,Sm=`
      if(behind>.5&&abs(vPlasterLocal.x-${vt(ft.x)})<.40&&vPlasterLocal.z<${vt(ft.hopper.top+.05)}){
        float along=vPlasterLocal.x, h=vPlasterLocal.z, ax=abs(along-${vt(ft.x)}); vec3 rw_=vec3(1.); float sun_=smoothstep(.15,.6,light);
        vec3 rust_=mix(vec3(.62,.60,.78),vec3(.74,.54,.40),sun_), damp_=mix(vec3(.66,.69,.82),vec3(.70,.69,.58),sun_);
${bm.map(e=>`        { float dn=${vt(e+.04)}-h;
          float bl=step(0.,dn)*(1.-smoothstep(.0,.40+.20*hwNoise(vec2(along*9.,${vt(e)})),dn))*(1.-smoothstep(${vt(ft.r+.008)},${vt(ft.r+.06)},ax-.03*dn+.012*(hwNoise(vec2(h*7.,along*13.))-.5)));
          rw_*=mix(vec3(1.),rust_,bl*.85);
          float tg=step(0.,dn)*(1.-smoothstep(.15,1.25+.4*hwNoise(vec2(along*5.,${vt(e*3)})),dn))*(1.-smoothstep(.006,.040+.018*smoothstep(.0,.8,dn),abs(ax-${vt(ft.r+.045)}-.01*sin(h*9.))))*(.55+.45*hwNoise(vec2(along*23.,h*4.)));
          rw_*=mix(vec3(1.),damp_,tg*.80); }`).join(`
`)}
        float below=${vt(ft.hopper.top-ft.hopper.h)}-h, tongue=.13+.05*hwNoise(vec2(along*19.,1.3))-.05*below;
        float run=smoothstep(-.01,.10+.06*hwNoise(vec2(along*17.,3.)),below)*(1.-smoothstep(.25+.70*hwNoise(vec2(along*11.,7.)),1.20,below))*(1.-smoothstep(tongue-.05,tongue+.03,ax+.03*(hwNoise(vec2(h*6.,along*9.))-.5)))*(.45+.55*hwNoise(vec2(along*31.,h*2.)));
        rw_*=mix(vec3(1.),damp_,run*.70);
        outgoingLight*=rw_;
      }
`;var c3=e=>{let t=String(+e.toFixed(4)),o=/\./.test(t)?t:t+".";return e<0?`(${o})`:o},La=`
float hwHash(vec2 p){ p=fract(p*vec2(123.34,456.21)); p+=dot(p,p+45.32); return fract(p.x*p.y); }
float hwNoise(vec2 p){ vec2 i=floor(p), f=fract(p); f=f*f*(3.-2.*f);
  return mix(mix(hwHash(i),hwHash(i+vec2(1.,0.)),f.x),mix(hwHash(i+vec2(0.,1.)),hwHash(i+vec2(1.)),f.x),f.y); }
float hwFbm(vec2 p){ return .55*hwNoise(p)+.30*hwNoise(p*2.07+vec2(7.1,3.3))+.15*hwNoise(p*4.13+vec2(1.7,9.2)); }
`,Mn=16,eo={rect:{value:Array.from({length:Mn},()=>new ot(0,0,-1,-1))},no:{value:new Float32Array(Mn)},span:{value:Array.from({length:4},()=>new Me(0,0))},kind:{value:new Float32Array(Mn)},n:0},Zr=[];function Em(e,t=!1,o=-3.52,a=1.47){if(eo.n>=Mn)return;let n=e.max.x-e.min.x,r=e.max.z-e.min.z,i={rect:null,wall:0,kind:t?1:0,no:eo.n++};r<n?(i.rect=[e.min.x,e.min.y,e.max.x,e.max.y],i.wall=e.min.z>o?0:1):(i.rect=[-e.max.z,e.min.y,-e.min.z,e.max.y],i.wall=e.min.x<a?2:3),Zr.push(i),Zr.sort((s,d)=>s.wall-d.wall||s.no-d.no),Zr.forEach((s,d)=>{eo.rect.value[d].fromArray(s.rect),eo.kind.value[d]=s.kind,eo.no.value[d]=s.no}),eo.span.value.forEach((s,d)=>s.set(Zr.filter(h=>h.wall<d).length,Zr.filter(h=>h.wall<=d).length))}var Mm=`uniform vec4 uHwOpen[${Mn}]; uniform vec2 uHwOpenSpan[4]; uniform float uHwOpenNo[${Mn}], uHwOpenKind[${Mn}];
${Ya}`,km=`{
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
    float reach=mix(1.1,.65,gable*(1.-meld));${Ya?`
    { float dm_=dmMask(q); eaveH=mix(eaveH,dmLine(q.x)-.11,dm_); gTop=mix(gTop,${c3(Js.eave)},dm_); reach=mix(reach,.42,dm_); }      // (the loft's dormer: its face and cheeks under its own boards, a short overhang)`:""}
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
    float apron=0., reveal=0., lip=0., sill=0., streak=0., box_=0.;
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


      if(wallId<.5&&r.y>.4&&r.y<1.2){ float x_=along-c.x, dn_=r.y-.25-h;
        if(dn_>0.&&dn_<.75&&abs(x_)<.56) for(int k_=0;k_<3;k_++){ float fk_=float(k_), at_=(fk_-1.)*.41+.05*(hwHash(vec2(fk_,uHwOpenNo[i]))-.5), len_=.30+.40*hwHash(vec2(fk_+3.,uHwOpenNo[i]));
          float wx_=x_-at_+.007*sin(dn_*11.+c.x+fk_), w_=.008+.030*dn_;
          box_=max(box_,(1.-smoothstep(.45*w_,w_,abs(wx_)))*(1.-smoothstep(.0,len_,dn_))*smoothstep(.0,.025,dn_)*(.55+.45*hwNoise(vec2(along*40.,h*6.)))); } }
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
${_m}
    W*=mix(vec3(1.),vec3(.68,.72,.81),apron*.72);
    W*=mix(vec3(1.),vec3(.48,.49,.57),reveal*.89);
    W+=vec3(.13,.11,.086)*lip*(.4+.6*skip)*(1.-smoothstep(.012,.055,fwidth(along)));
    W*=mix(vec3(1.),vec3(.44,.46,.53),sill*.85);
    W*=mix(vec3(1.),vec3(.72,.68,.62),streak*.42*(1.-.8*gable)*(1.-.55*uNoSun));
    W*=mix(vec3(1.),vec3(.46,.38,.29),box_*.85*(1.-smoothstep(.004,.014,fwidth(h)))*(1.-.55*uNoSun));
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
}`,zm=`{

  float tile=1.-smoothstep(.25,.80,length(fwidth(vec2((u+5.246)/.2685,vRoofLocal.y/.377))));
  #ifdef USE_MAP
  vec3 baseTile=sampledDiffuseColor.rgb*diffuse;
  washed_=mix(vec3(1.),softPic(map,vMapUv,5.).rgb*diffuse/max(baseTile,vec3(.018)),1.-.25*tile); outgoingLight*=washed_;
  #endif
}`,Lm=`{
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


    { float h4=hwHash(id+vec2(17.3,41.9)), keep=whole*held;
      float newer=step(.984,h4)*(1.-rear*.5);
      R=mix(R,R*vec3(1.10,.96,.93)/mix(vec3(1.),vec3(.62,.58,.66),brow*.85),newer*keep*.80);
      float slip=step(h4,.011), ws=max(.010,px*1.6);
      R*=mix(vec3(1.),vec3(.50,.43,.52),slip*keep*smoothstep(.80-ws,.84,seam)*(1.-smoothstep(.93,.97+ws,seam)));
      R*=1.+slip*keep*.10*(1.-smoothstep(.0,.25,seam)); }


    if(rear>.5&&held>.0){ vec2 rc=floor(sp/.42), rf=fract(sp/.42); float rh=hwHash(rc+vec2(2.3,19.1));
      float strew=hwNoise(sp*vec2(.45,.60)+vec2(31.,7.))+.25*(1.-smoothstep(.5,3.,t))+.20*smoothstep(4.6,6.2,abs(rl.x-1.466));
      if(rh<.06+.36*smoothstep(.45,.85,strew)){ vec2 o=rf-(.30+.4*vec2(hwHash(rc+5.7),hwHash(rc+2.9)));
        float r0=.11+.17*hwHash(rc+8.8), d=length(o*vec2(1.,1.15))+.05*(hwNoise((rc+rf)*9.)-.5)+.03*(s.g-.42), w=max(.025,px/.42);
        float body=1.-smoothstep(r0-w,r0+w,d), rim=body*smoothstep(r0*.40,r0*.95,d);

        R*=mix(vec3(1.),mix(vec3(.90,1.40,1.36),vec3(1.04,1.60,1.26),rim)*(.94+.14*smoothstep(-.2,.2,s.r-.62)),body*held*.78); } }


    { float drip=(1.-smoothstep(.10,.75+.30*hwNoise(vec2(rl.x*1.7,rear*5.)),t))*held;
      if(drip>0.){ float chan=1.-smoothstep(.10,.26,min(sx,1.-sx)), lipB=1.-smoothstep(.04,.20,f);
        float m=smoothstep(.40,.75,hwNoise(vec2(rl.x*5.3+rear*13.,t*3.1))*.65+.35*max(chan,lipB)+.22*rear+.20*(s.g-.42));
        R=mix(R,mix(vec3(.060,.072,.030),vec3(.135,.140,.058),stroke)/alb,m*drip*.62); } }


    { float low=smoothstep(.50,.18,sceneKey.y)*smoothstep(-.02,.08,sceneKey.y), toward=clamp(dot(sceneKey,normalize(vSceneNormal)),0.,1.);
      toward*=toward*clamp(dot(sceneKey,normalize(vSlopeNormal))*4.+.4,0.,1.);
      float lip=(1.-smoothstep(.0,.085+.5*px,seam))*foot*(.6+.6*stroke);
      R*=1.+low*toward*sceneVisibility*lip*found*(.45+.9*h2*h2)*vec3(.88,.62,.48); }
    outgoingLight*=mix(vec3(1.),R,near);
  }
}`,Tm=`{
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
}`;var Qr={sun:{value:null},live:{value:0}},f3="vec3(.765,0.,.644)",sr=$r.front,Am=.744,yt=e=>{let t=String(+e.toFixed(4)),o=/\./.test(t)?t:t+".";return e<0?`(${o})`:o},Rm={day:[-.86,-1.42],low:[1.15,-.52]},Uo={rafter:-6.91+(Go[0].x[0]+Go[0].x[1])/2,bay:.558,half:.043,under:4.218,out:.25,tiles:4.4,lip:.255},wl=`${Ya}

float thrown(vec2 p, vec4 r, float a, float b, vec2 lean){
  if(a>=b) return -1.;
  vec2 u=(p-r.xy)/lean, v=(p-r.zw)/lean, lo=min(u,v), hi=max(u,v); return (min(min(hi.x,hi.y),b)-max(max(lo.x,lo.y),a))*min(abs(lean.x),abs(lean.y)); }

float leafShade(vec2 p, float size, vec2 heart, vec2 r){ vec2 q=p/size, c=floor(q); float in_=-1.;
  for(int j=-1;j<=1;j++) for(int i=-1;i<=1;i++){ vec2 o=c+vec2(float(i),float(j)); float a=hwHash(o+3.7), b=hwHash(o+19.1); vec2 e=((o+.5)*size-heart)/r; if(b>1.45*(1.-dot(e,e))) continue;
    vec2 d=q-o-.5-.7*(vec2(hwHash(o+41.),hwHash(o+67.))-.5); float w=a*6.283, s=sin(w), k=cos(w); d=vec2(d.x*k+d.y*s,d.y*k-d.x*s)/mix(.75,1.15,b); float half_=.34*(1.-d.x*d.x/.52)*(1.+.35*d.x); in_=max(in_,min(half_-abs(d.y),.72-abs(d.x))); }
  return in_*size; }


float lampShade(vec2 p, vec2 lean, float soft){
  vec2 top=vec2(${yt(sr.x)},${yt(sr.y+.457)}), tip=top+lean*${yt(sr.z-Am)}, q=p-vec2(${yt(sr.x)},${yt(sr.y)})-lean*${yt(sr.z-Am)}; if(max(abs(q.x-.10*sign(top.x-tip.x)),abs(q.y-.37))>.47) return 0.;


  float e_=length(vec2(q.x/.105,(q.y-.165)/.215)), s=.30*(1.-smoothstep(.30,1.40,e_+.6*soft));
  vec2 d=tip-top; float t_=clamp(dot(p-top,d)/dot(d,d),0.,1.), along_=soft+.026*t_, rod=length(p-top-d*t_)-.0055;
  return max(s,.12*(1.-.6*t_)*smoothstep(along_,-along_,rod)); }

float castShade(vec2 p, float z, float px, float low){
  vec2 lean=mix(vec2(${Rm.day.map(yt)}),vec2(${Rm.low.map(yt)}),low); float down=-lean.y;

  p+=.009*(vec2(hwNoise(p*vec2(2.1,3.3)+3.),hwNoise(p*vec2(3.7,1.9)+17.))-.5)+.004*(vec2(hwNoise(p*vec2(13.,11.)+5.),hwNoise(p*vec2(9.,17.)+31.))-.5);
  p+=lean*z; float past=z+.004+.026*smoothstep(.0,.02,z);
  float in_=past>${yt(Uo.lip)}?-1.:p.y-(${yt(Uo.tiles)}-${yt(Uo.lip)}*down)+.020*abs(sin((p.x-lean.x*${yt(Uo.lip)})*14.6));
  float t=(${yt(Uo.under)}-p.y)/down; if(t>past&&t<${yt(Uo.out)}+.02){ float x=(p.x-lean.x*t-${yt(Uo.rafter)})/${yt(Uo.bay)}; in_=max(in_,min(${yt(Uo.half)}-abs(fract(x+.5)-.5)*${yt(Uo.bay)},(${yt(Uo.out)}-t)*down)); }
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
  float in_=wall<1.5?p.y-(4.36-.34*down)+.020*abs(sin((p.x-lean.x*.34)*14.6)):p.y-(8.12-.812*abs(p.x-lean.x*.38-3.52)-.38*down)+.010*abs(sin(p.x*11.));${Ya?`
  if(wall<1.5&&p.y>4.2){ float dx_=p.x-lean.x*.14; if(dmMask(vec2(dx_,${yt(-Js.face)}))>.5) in_=p.y-(dmLine(dx_)-.11-.14*down); }      // (the loft's dormer: its own barge boards' line over its face)`:""}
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
`;function ir(e,t=.744,o="1.",a="vCastAt",n=!1){let r=e.onBeforeCompile,i=e.customProgramCacheKey.bind(e);return e.onBeforeCompile=(s,d)=>{r.call(e,s,d),Object.assign(s.uniforms,{uCastSun:Qr.sun,uCastLive:Qr.live,uCastLow:Qa,uCastNone:Wt,...s.uniforms.uHwOpen?{}:{uHwOpen:eo.rect,uHwOpenSpan:eo.span,uHwOpenKind:eo.kind}}),s.vertexShader=`varying vec3 vCastAt;
`+s.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vCastAt=position;`),s.fragmentShader=`varying vec3 vCastAt; uniform vec3 uCastSun; uniform float uCastLive, uCastLow, uCastNone; uniform vec4 uHwOpen[16]; uniform vec2 uHwOpenSpan[4]; uniform float uHwOpenKind[16];
`+(/float hwNoise/.test(s.fragmentShader)?"":La)+wl+s.fragmentShader.replace("#include <opaque_fragment>",`
      { vec3 way_=normalize(cross(dFdx(vCastAt),dFdy(vCastAt))); if(vCastAt.z>${yt(t)}-.30&&abs(way_.z)>.35){ float px_=max(length(dFdx(vCastAt)),length(dFdy(vCastAt))), sun_=smoothstep(.10,.62,dot(${f3},normalize(mix(vec3(.840,.242,.485),uCastSun,uCastLive))))*(1.-uCastNone)*${o};
        if(sun_>.02) outgoingLight*=castTone(castShade(${a}.xy,${a}.z-${yt(t)},px_,uCastLow)*sun_,${a}.y); }${n?`

        float wl_=abs(way_.x)>.7?(vCastAt.x<1.47?2.:3.):(vCastAt.z<-3.52&&abs(way_.z)>.7?1.:0.);
        if(wl_>.5){ vec3 nn_=wl_<1.5?vec3(0.,0.,-1.):vec3(wl_>2.5?1.:-1.,0.,0.), aa_=wl_<1.5?vec3(1.,0.,0.):vec3(0.,0.,-1.); float ff_=wl_<1.5?7.782:(wl_>2.5?7.916:4.984);
          vec3 s_=normalize(mix(vec3(.840,.242,.485),uCastSun,uCastLive)), sl_=vec3(.6436*s_.x-.7654*s_.z,s_.y,.7654*s_.x+.6436*s_.z); float so_=dot(sl_,nn_), d_=ff_-dot(vCastAt,nn_);
          if(so_>.05&&d_>.02&&d_<.40){ vec2 q_=vec2(dot(vCastAt,aa_),vCastAt.y)+vec2(dot(sl_,aa_),sl_.y)*d_/so_, here_=vec2(dot(vCastAt,aa_),vCastAt.y); vec2 own_=uHwOpenSpan[int(wl_+.5)]; float in_=-1.;
            for(int i=int(own_.x+.5);i<int(own_.y+.5);i++){ vec4 r=uHwOpen[i]; vec2 off=abs(here_-.5*(r.xy+r.zw))-.5*(r.zw-r.xy); if(max(off.x,off.y)>.05) continue; in_=max(max(r.x-q_.x,q_.x-r.z),max(r.y-q_.y,q_.y-r.w)); }
            float px_=max(length(dFdx(vCastAt)),length(dFdy(vCastAt))), soft_=max(.0022,.62*px_)+.030*smoothstep(.02,.10,d_);
            outgoingLight*=castTone(smoothstep(-soft_,soft_,in_)*.58*smoothstep(.05,.25,so_)*(1.-uCastNone)*${o},vCastAt.y); } }`:""} }
      #include <opaque_fragment>`)},e.customProgramCacheKey=()=>i()+(n?"-cast-sides":"-cast"),e}var Ct=`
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
`;var nn={tile:{value:null},on:{value:0},dusk:Wt,hour:ca,day:oi},u3=`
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
`;async function Nm(e,t){let o=Ur(e,u3,t,"bark");await e.compileAsync(o.scene,o.camera),nn.tile.value=o.paint(!0,t<1024?2:8).texture,nn.on.value=1}var lr={behind:[.3,.42],wide:[.66,.36],from:[1.25,1.75],to:[2.2,2.7]},cr=e=>e.toFixed(2),Bm=`
float trunkShade(vec3 p, vec3 sun) {
  float level = max(length(sun.xz), .05); vec2 s = sun.xz / level, b = p.xz - vec2(29.507, -3.097);
  float behind = -dot(b, s), meets = p.y + behind * sun.y / level, wide = mix(${cr(lr.wide[0])}, ${cr(lr.wide[1])}, smoothstep(${cr(lr.from[0])}, ${cr(lr.from[1])}, meets));
  return smoothstep(${lr.behind.map(cr)}, behind) * (1. - smoothstep(wide - .08, wide, abs(dot(b, vec2(-s.y, s.x))))) * (1. - smoothstep(${lr.to.map(cr)}, meets)) * smoothstep(.96, .985, dot(s, vec2(.866, .500)));
}
`,Hm=`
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
`,yl={side:[-.921,.391],dusk:{dark:[.125,.078,.076],middle:[.36,.212,.186],lit:[.8,.4,.37],grass:[.085,.12,.06],edge:[.392,.162,.195],quiet:[.275,.117,.162]},night:{dark:[.072,.052,.06],middle:[.16,.118,.118],lit:[.66,.5,.57],grass:[.04,.075,.04],edge:[.205,.314,.418],quiet:[.125,.2,.28]}},Dm={far:[.4,.34,.42],near:[.66,.5,.57]},ma=e=>e.toFixed(3),Ta=e=>`vec3(${e.map(t=>t.toFixed(3))})`,fr=e=>`mix(${Ta(yl.dusk[e])}, ${Ta(yl.night[e])}, night)`,ur={toward:2.92,half:.8,near:3.22},Wm=`
uniform float uBarkHour; vec3 barkEdge = vec3(0.); float barkShine = 0.;
vec4 moonHash(vec2 p) { return fract(sin(vec4(dot(p, vec2(127.1, 311.7)), dot(p, vec2(269.5, 183.3)), dot(p, vec2(419.2, 371.9)), dot(p, vec2(77.3, 157.1)))) * 43758.5453); }
float moonSway(vec2 p, vec2 n, float seed) { vec2 i = floor(p), f = fract(p); f = f * f * f * (f * (f * 6. - 15.) + 10.); return mix(mix(moonHash(mod(i, n) + seed).x, moonHash(mod(i + vec2(1., 0.), n) + seed).x, f.x), mix(moonHash(mod(i + vec2(0., 1.), n) + seed).x, moonHash(mod(i + 1., n) + seed).x, f.x), f.y) - .5; }
vec2 moonStrokes(float r, float one) {
  vec2 w = barkAt + vec2(.115, 0.) * moonSway(barkAt * vec2(2., 3.), vec2(2., 3.), 301.) + vec2(.052, .012) * moonSway(barkAt * vec2(5., 8.), vec2(5., 8.), 307.), n = vec2(7., 3.), q = w * n, c = floor(vec2(q.x - .5, q.y)), got = vec2(0.);
  for (int j = -1; j <= 1; j++) for (int i = 0; i <= 1; i++) {
    vec2 o = c + vec2(float(i), float(j)); vec4 h = moonHash(mod(o, n) + 341.); vec2 at_ = o + .5 + (h.xy - .5) * vec2(.72, .95), to = q - at_;
    float there = mod(3.14159 * (at_.x / 7. - .0245 * at_.y), 6.28318); if (abs(there - ${ma(ur.toward)}) > ${ma(ur.half)} || abs(to.y) > .643 || abs(to.x) > .30) continue;
    vec4 k = moonHash(mod(o, vec2(14., 97.)) + 577.); if (k.z > .92) continue;
    float a = to.y * .7 / mix(.20, .45, k.x), across = abs(to.x * .4488 * r + .012 * sin(to.y * 4. + 6. * k.y)), wide = mix(.006, .015, k.w) * max(0., 1. - a * a), on_ = clamp((wide - across) / one + .5, 0., 1.) * min(1., 2. * wide / one);
    if (on_ > got.x) got = vec2(on_, smoothstep(${ma(ur.near)}, ${ma(ur.near+.06)}, there)); }
  return got;
}
vec4 barkEve(vec3 p, vec3 px, vec3 py, vec3 n, vec3 look, vec3 key, vec3 q, vec4 stroke, float own) {
  float night = smoothstep(.31, .42, uBarkHour) * (1. - smoothstep(.66, .74, uBarkHour)), one = length(abs(px) + abs(py)), w = clamp(9. * one, .012, .20);
  vec2 R, k = normalize(key.xz), side = vec2(${yl.side.map(ma)}); float r, out_; vec4 s = barkTile(p, px, py, n, own, R, r, out_); s = mix(vec4(.5, .5, 0., 0.), s, uBarkOn);
  vec2 round_ = own > .5 ? normalize(n.xz + 1e-4) : normalize(mix(R, n.xz, .42)); vec3 t = q + vec3(.10, 0., .06) * q.y;
  float long_ = mossNoise(t * vec3(8.5, .62, 8.5) + 5.), pull = mossNoise(t * vec3(11., .50, 11.) + 23.), torn = .20 * (s.r - .5) + .16 * (s.g - .5);
  float lie = dot(round_, side) + .60 * (long_ - .5) + .36 * (s.r - .5) + .18 * (s.g - .5), dark = 1. - smoothstep(.46 - w, .46 + w, lie);

  float sunk = (1. - own) * max(1. - smoothstep(1.28, 1.78, p.y + .22 * (long_ - .5)), .9 * smoothstep(.80, 1.45, r));
  float laid_ = night < 1. ? mossNoise(t * vec3(25., 1.0, 25.) + 53.) + .22 * (s.g - .5) + .34 * (s.r - .5) : 0., need = mix(.84, .53, smoothstep(.42, 1.06, lie)) + .06 - .10 * smoothstep(1.9, 2.8, p.y) + .30 * sunk, lit = (1. - night) * (1. - dark) * smoothstep(need - .5 * w, need + .5 * w, laid_) * (1. - smoothstep(.1, .4, s.b));
  vec3 c = mix(${fr("middle")} * mix(.72, 1.22, smoothstep(.44 - w, .44 + w, s.r)), ${fr("dark")}, dark);

  float up = smoothstep(.60 - w, .60 + w, pull + torn), down = 1. - smoothstep(.40 - w, .40 + w, pull + torn);
  c *= 1. + (.22 + .24 * dark) * up - .30 * down + (.16 + .50 * dark) * (s.r - .5) + .26 * (s.g - .5); c = mix(c, ${fr("lit")} * (1. + .22 * (s.g - .5)), lit);
  if (night > 0. && own < .5 && out_ < 1. && dot(R, vec2(${ma(Math.cos(ur.toward))}, ${ma(Math.sin(ur.toward))})) > .42) { vec2 m = moonStrokes(r, one); c = mix(c, mix(${Ta(Dm.far)}, ${Ta(Dm.near)}, m.y) * (1. + .16 * (s.g - .5)), m.x * night * (1. - out_) * (1. - .75 * smoothstep(.3, .7, s.b)) * uBarkOn); }

  float some = smoothstep(.44, .56, mossNoise(q * vec3(3.3, .75, 3.3) + 41.)), ends = 1. - smoothstep(.36, .44, pull);
  c *= 1. - .70 * s.b * max(ends, mix(.42, some, dark));

  float ro = max(smoothstep(.46, .95, r) * (1. - smoothstep(1.5, 2.5, p.y)), own), turn_ = .21 * (1. - night), over = abs(mix(dot(vec3(R.x, 0., R.y), look), dot(n, look), ro)), skin_ = abs(dot(n, look)); vec2 across = normalize(vec2(-look.z, look.x) + 1e-4), at_ = vec2(k.x - turn_ * k.y, k.y + turn_ * k.x); float hand = dot(across, at_), way = smoothstep(.04, .20, abs(hand)) * mix(smoothstep(.50, .74, dot(R, across) * sign(hand)), smoothstep(-.1, .2, dot(n.xz, at_)), ro);
  float in_ = max(max(mix(.30, .11, ro) * (1. - sqrt(max(0., 1. - over * over))), mix(.20, .40, ro) * over * one / max(fwidth(over), 1e-5)), .11 * (1. - sqrt(max(0., 1. - skin_ * skin_))) + .5 * step(.55, skin_)), dab = mossNoise(vec3(q.x * 1.5, q.y * 2.6, q.z * 1.5) + 77.) + .10 * (s.g - .5) + .08 * (s.r - .5);
  float wide = mix(.042, .030, ro) * smoothstep(.28, .74, dab) * (.7 + .6 * s.g) * way, e = smoothstep(.002, .008, wide) * (1. - smoothstep(wide - .7 * one - .002, wide + .7 * one + .002, in_)) * (1. - .45 * smoothstep(.15, .45, s.b));
  c = mix(c, ${fr("grass")} * (.75 + .5 * s.g), sunk * mix(.50, .72, night)); e *= .66 * (1. - night);
  barkEdge = mix(${fr("quiet")}, ${fr("edge")}, smoothstep(1.70, 2.05, p.y));
  return vec4(c, e);
}
`,an={from:[.055,.114],to:[.88,.93],side:[-.866,.5],dark:[.17,.098,.14],middle:[.265,.125,.078],gold:[.415,.285,.165],green:[.15,.165,.03]},Pm=`
float barkLowSun() { return smoothstep(${an.from.map(ma)}, uBarkHour) * (1. - smoothstep(${an.to.map(ma)}, uBarkHour)); }
vec3 barkLow(vec3 p, vec3 px, vec3 py, vec3 n, vec3 q, float seen, float own) {
  vec2 R; float r, out_, a_, one = length(abs(px) + abs(py)), w = clamp(9. * one, .012, .20); vec4 s = mix(vec4(.5, .5, 0., 0.), barkTile(p, px, py, n, own, R, r, out_), uBarkOn);
  vec2 round_ = own > .5 ? normalize(n.xz + 1e-4) : normalize(mix(R, n.xz, .42)); vec3 t = q + vec3(.10, 0., .06) * q.y;
  float long_ = mossNoise(t * vec3(8.5, .62, 8.5) + 5.), pull = mossNoise(t * vec3(11., .50, 11.) + 23.), torn = .20 * (s.r - .5) + .16 * (s.g - .5);
  float lie = dot(round_, vec2(${an.side.map(ma)})) + .80 * (long_ - .5) + .36 * (s.r - .5) + .18 * (s.g - .5), shut = 1. - smoothstep(-.05, .05, seen - .5 + .34 * (long_ - .5) + .30 * (s.r - .5) + .12 * (s.g - .5)), dark = max(shut, 1. - smoothstep(.42 - w, .42 + w, lie)), lit = smoothstep(.80 - w, .80 + w, lie);
  vec3 c = mix(mix(${Ta(an.middle)}, ${Ta(an.gold)}, lit), ${Ta(an.dark)}, dark);
  float up = smoothstep(.60 - w, .60 + w, pull + torn), down = 1. - smoothstep(.40 - w, .40 + w, pull + torn);
  c *= 1. + (.26 + .22 * dark) * up - (.28 + .10 * dark) * down + (.44 + .36 * dark) * (s.r - .5) + (.24 + .12 * dark) * (s.g - .5);
  float ridge = abs(mossNoise(t * vec3(13., .55, 13.) + 61.) + .10 * (s.g - .5) - .5), wide = .034 * smoothstep(.28, .62, 1. - long_ + .5 * (s.r - .5)), v = clamp(5. * one, .006, .10);
  c *= 1. - .52 * (1. - smoothstep(wide - v, wide + v, ridge)) * smoothstep(.0, .02, wide);
  float some = smoothstep(.50, .60, mossNoise(q * vec3(4., 1.1, 4.) + 41.)), knot = s.b * max(some, .75 * dark), lip = 0.; vec2 b_;
  if (some * s.a > .04 && s.b < .9 && dark < .9) lip = uBarkOn * some * max(0., barkTile(p + vec3(0., .020, 0.), px, py, n, own, b_, a_, a_).b - s.b);
  c *= 1. - .68 * knot; c = mix(c, c * 1.5 + ${Ta(an.gold.map(e=>e*.12))}, lip * (1. - .5 * dark));
  return mix(c, ${Ta(an.green)} * (.45 + .75 * lit + .3 * (s.r - .5)), .55 * (1. - own) * (1. - smoothstep(1.30, 1.64, p.y + .16 * (s.r - .5))));
}
`;var Jr={tile:{value:null},on:{value:0}},m3=`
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
`,d3=`
vec4 at(ivec2 p) { ivec2 n = textureSize(uFrom, 0); return texelFetch(uFrom, (p + n) % n, 0); }
float up(ivec2 p) { vec4 a = at(p); return (a.r + a.g / 255.) * 5.; }
vec4 paint(vec2 uv) {
  ivec2 p = ivec2(gl_FragCoord.xy), i = ivec2(2, 0); float m = 4. * 3. / float(textureSize(uFrom, 0).x); vec4 a = at(p);
  return vec4(clamp(.5 + .5 * .008 * vec2(up(p + i) - up(p - i), up(p + i.yx) - up(p - i.yx)) / m, 0., 1.), a.b, a.a);
}
`;async function Om(e,t){let o=Ur(e,m3,t,"coat-height");await e.compileAsync(o.scene,o.camera);let a=o.paint(!1),n=Ur(e,d3,t,"trowel",a.texture);await e.compileAsync(n.scene,n.camera),Jr.tile.value=n.paint().texture,a.dispose(),Jr.on.value=1}function Cm(e,t,o=0){let a=new Int32Array(t*t),n=a.length,r=0,i=0,s=0;for(;s<n;){for(;i<24;)r|=(e[o++]|0)<<24-i,i+=8;let d=r>>>28,h=s+16<n?s+16:n;for(r<<=4,i-=4;s<h;s++){let x=0,l;for(;i<24;)r|=(e[o++]|0)<<24-i,i+=8;for(;(l=Math.clz32(~r))>=i;)for(x+=i,r=i=0;i<24;)r|=(e[o++]|0)<<24-i,i+=8;for(x+=l,r=r<<l<<1,i-=l+1;i<24;)r|=(e[o++]|0)<<24-i,i+=8;let v=d?x<<d|r>>>32-d:x;r<<=d,i-=d;let f=s%t;a[s]=(v&1?-(v+1>>1):v>>1)+(s<t?f?a[s-1]:0:f?a[s-1]+a[s-t]-a[s-t-1]:a[s-t])}}return a}function Fm(e){let t=new DataView(e).getUint32(0,!0),o=JSON.parse(new TextDecoder().decode(new Uint8Array(e,4,t)).trimEnd()),a=new Uint8Array(e,4+t),n=Cm(a,o.island.N),r=Cm(a,o.ground.N,o.island.bytes),i=({N:s,x0:d,z0:h,cw:x,ch:l},v)=>{let f=new Float32Array(n.length);for(let c=0;c<f.length;c++)f[c]=(n[c]+(v?v[c]:0))/o.scale;return{N:s,x0:d,z0:h,cw:x,ch:l,h:f}};return{island:i(o.island),ground:i(o.ground,r),profile:o.profile}}function Im(e){let t=e?.polygon;if(!Array.isArray(t)||t.length<3||t.length>32||!t.every(o=>Array.isArray(o)&&o.length===2&&o.every(Number.isFinite))||!Array.isArray(e.center)||e.center.length!==2||!e.center.every(Number.isFinite))throw new Error("Invalid boat waterline");if(!h3(e.center,t)||t.some(o=>Math.hypot(o[0]-e.center[0],o[1]-e.center[1])>2))throw new Error("Boat waterline exceeds shader bounds or has invalid winding");return e}function h3(e,t){return t.every((o,a)=>{let n=t[(a+1)%t.length];return(n[0]-o[0])*(e[1]-o[1])-(n[1]-o[1])*(e[0]-o[0])>=-1e-7})}var qm=`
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
`;var Um=e=>e.extensions.has("WEBGL_compressed_texture_etc")&&!e.extensions.has("EXT_texture_compression_bptc");function Gm(e){let t=new Uint8Array(e),o=new DataView(e),a=A=>o.getUint32(A,!0),n=a(48),r=a(64);if(a(12)||a(44)!==1||t[n+12]!==163||o.getUint16(n+10,!0)!==40||a(32)>1||a(36)!==1)throw new Error("not an opaque ETC1S picture");let i=a(20),s=a(24),d=a(40),h=0,x=0,l=0,v=0,f=(A,D)=>{h=A,x=A+D,l=v=0},c=A=>{for(;v<A;)l|=(h<x?t[h++]:0)<<v,v+=8;let D=l&(1<<A)-1;return l>>>=A,v-=A,D},b=A=>{for(;v<16;)l|=(h<x?t[h++]:0)<<v,v+=8;let D=A.of[l&A.mask],N=D>>>16;return l>>>=N,v-=N,D&65535},g=A=>{let D=0,N=0,O;do O=c(A+1),D|=(O&(1<<A)-1)<<N,N+=A;while(O>>A);return D},E=A=>{let D=Math.max(1,...A),N=new Uint32Array(1<<D),O=new Uint32Array(18),W=new Uint32Array(18);for(let P of A)P&&O[P]++;for(let P=1;P<17;P++)W[P+1]=W[P]+O[P]<<1;return A.forEach((P,F)=>{if(!P)return;let U=W[P]++,$=0;for(let G=0;G<P;G++)$=$<<1|U&1,U>>=1;for(;$<N.length;$+=1<<P)N[$]=P<<16|F}),{of:N,mask:N.length-1}},p=()=>{let A=c(14);if(!A)return null;let D=new Array(21).fill(0),N=[17,18,19,20,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15,16],O=c(5);for(let F=0;F<O;F++)D[N[F]]=c(3);let W=E(D),P=new Array(A).fill(0);for(let F=0;F<A;){let U=b(W);if(U<17)P[F++]=U;else if(U===17)F+=c(3)+3;else if(U===18)F+=c(7)+11;else{let $=U===19?c(2)+3:c(7)+7,G=P[F-1];for(;$-- >0;)P[F++]=G}}return E(P)},S=o.getUint16(r,!0),w=o.getUint16(r+2,!0),m=[a(r+4),a(r+8),a(r+12)],y=r+20+20*d,k=new Uint32Array(S),_=new Uint32Array(w);f(y,m[0]);{let A=[p(),p(),p()],D=p(),N=c(1),O=[16,16,16],W=0;for(let P=0;P<S;P++){W=W+b(D)&7;for(let F=0;F<(N?1:3);F++)O[F]=O[F]+b(A[O[F]<=9?0:O[F]<=21?1:2])&31;N&&(O[1]=O[2]=O[0]),k[P]=(O[0]<<3|O[1]<<11|O[2]<<19|(W<<5|W<<2|3)<<24)>>>0}}f(y+m[0],m[1]);{if(c(2))throw new Error("a shared palette");let A=c(1),D=A?null:p(),N=[0,0,0,0],O=[3,2,0,1];for(let W=0;W<w;W++){let P=0;for(let F=0;F<4;F++){let U=N[F]=A||!W?c(8):b(D)^N[F];for(let $=0;$<4;$++){let G=O[U>>2*$&3],H=4*$+F,B=H&7,I=H>>3;P|=(G&1)<<8*(3-I)+B|G>>1<<8*(1-I)+B}}_[W]=P>>>0}}f(y+m[0]+m[1],m[2]);let M=p(),z=p(),u=p(),L=p(),T=c(13),R=[];for(let A=0;A<d;A++){let D=Math.max(1,i>>A),N=Math.max(1,s>>A),O=D+3>>2,W=N+3>>2,P=new Uint32Array(2*O*W),F=new Uint32Array(T),U=r+20+20*A,$=T>>1,G=0,H=0,B=0,I=0,Z=0,ae=new Uint16Array(O),ee=new Uint8Array(O+1);f(a(80+24*A)+a(U+4),a(U+8));for(let te=0,j=0;te<W;te++){let J=0;for(let ne=0;ne<O;ne++){ne&1||(te&1?H=ee[ne]:(I?(I--,H=B):(H=b(M),H===256?(I=g(4)+2,H=B):B=H),ee[ne]=H>>4));let Q=H&3,re=ae[ne];H>>=2,Q===1?Z=re:Q===2?Z=J:Q===3&&(Z+=b(z),Z>=S&&(Z-=S)),J=re,ae[ne]=Z;let oe;if(G)G--,oe=w;else if(oe=b(u),oe===w+T){let Y=b(L);G=(Y===63?g(7):Y)+2,oe=w}if(oe>=w){let Y=oe-w;oe=F[Y],Y&&(F[Y]=F[Y>>1],F[Y>>1]=oe)}else F[$++]=oe,$===T&&($=T>>1);P[j++]=k[Z],P[j++]=_[oe]}}R.push({data:new Uint8Array(P.buffer),width:D,height:N})}return{width:i,height:s,levels:R,srgb:t[n+13]===1&&t[n+14]===2}}var zi=class{#e=null;#t="";#o=[];#a=typeof Worker>"u";#n(t){return this.#a?new Promise(o=>o(Gm(t))):(this.#e||(this.#t=URL.createObjectURL(new Blob([`const etcOf=${Gm.toString()};onmessage=({data})=>{try{const p=etcOf(data);postMessage(p,p.levels.map((l)=>l.data.buffer))}catch(e){postMessage({wrong:e.message})}}`],{type:"text/javascript"})),this.#e=new Worker(this.#t),this.#e.onmessage=({data:o})=>{let[a,n]=this.#o.shift();o.wrong?n(new Error(o.wrong)):a(o)},this.#e.onerror=o=>{for(let[,a]of this.#o.splice(0))a(new Error(o.message||"the pictures' worker stopped"))}),new Promise((o,a)=>{this.#o.push([o,a]),this.#e.postMessage(t,[t])}))}async _createTexture(t){let{width:o,height:a,levels:n,srgb:r}=await this.#n(t),i=new s1(n,o,a,Kf,sa);return i.minFilter=n.length>1?jn:co,i.magFilter=co,i.generateMipmaps=!1,i.needsUpdate=!0,i.colorSpace=r?Po:Xf,i}load(t,o,a,n){fetch(t).then(r=>{if(!r.ok)throw new Error(t+" "+r.status);return r.arrayBuffer()}).then(r=>this._createTexture(r)).then(r=>o?.(r)).catch(r=>n?.(r))}dispose(){this.#e?.terminate(),this.#t&&URL.revokeObjectURL(this.#t),this.#e=null,this.#t="";for(let[,t]of this.#o.splice(0))t(new Error("let go"))}};var p3="6a7fc1c8",es=null;function $m(e="./life/",t=p3){return es||(typeof document>"u"?es=Promise.resolve(null):(es=(async()=>{let{MeshoptDecoder:o}=await Ne(()=>import("./meshopt_decoder.module-4EC74L3S.js"),"the small life's reader"),a=typeof WebAssembly=="object"&&o.supported?o:(await Ne(()=>import("./meshopt_decoder_reference.module-4HGMMLP2.js"),"the small life's reader")).MeshoptDecoder,n=await Ne(()=>fetch(e+"small.bin?v="+t).then(r=>{if(!r.ok)throw new Error("small.bin "+r.status);return r.arrayBuffer()}),"the small life");return await a.ready,Yn(a,n)})().catch(o=>(console.warn("the small life stays as it was drawn:",o),null)),es))}var{sin:ko,cos:Ra,PI:Aa,min:yo,max:wo,hypot:bl,abs:_l,sqrt:v3}=Math,Ti=2*Aa,Li=(e,t,o)=>e+(t-e)*o,x3=.4,g3=.02,w3=1.15,y3=new Ae;var Da=7,Vm=[.9,1.02,1.08,1.04,.92,.66],Sl=.088,jm={full:[0,3,1,4,0,2,5,Da,Da],light:[0,3,1,4,2,Da,Da]},b3=[[0,.045],[.25,.25],[.5,.435],[.75,.58],[.91,.64],[.985,.61],[.99,.52],[.955,.4],[.915,.27],[.87,.135],[.815,.02],[.755,-.045],[.5,-.05],[.25,-.035],[0,-.03]],_3=[[0,.02],[.25,.065],[.5,.065],[.67,.02],[.755,-.09],[.768,-.23],[.725,-.375],[.635,-.5],[.505,-.59],[.355,-.62],[.215,-.575],[.105,-.45],[.045,-.29],[0,-.11]],S3=(e,t)=>{let o=e.length-1,a=yo(o-1e-6,wo(0,t*o)),n=Math.floor(a),r=a-n,i=s=>e[wo(0,yo(o,s))];return[0,1].map(s=>{let d=i(n-1)[s],h=i(n)[s],x=i(n+1)[s],l=i(n+2)[s];return .5*(2*h+(x-d)*r+(2*d-5*h+4*x-l)*r*r+(3*h-d-3*x+l)*r*r*r)})};function Km(e,t,o){let a=S3(t?_3:b3,o),n=(s,d)=>wo(0,1-_l(o-s)/d),r=wo(0,yo(1,(a[0]-.35)/.3)),i=1;return e===1&&(i+=t?.13*n(.5,.09):.1*n(.34,.07)-.05*n(.46,.12)),e>=2&&e<=4&&(i+=r*(t?-.024*Ra(o*Ti*12)+(e===2?0:.1*n(.5,.06)):-.018*Ra(o*Ti*12)+.055*n(.41,.05)-.045*n(.56,.1))),e===5&&(i-=t?.05:.03*n(.4,.2)),[a[0]*i,a[1]*i]}var ts={fly:[.0022,.003],dragon:[.0034,.0078]},El=4;function Xm(e,t=null){let o={pos:[],nor:[],part:[],ink:[],index:[]},a={pos:[],nor:[],part:[],ink:[],index:[],ghost:[]},n=(h,x,l,v,f)=>(h.pos.push(...x),h.nor.push(...l),h.part.push(...v),h.ink.push(...f),h.pos.length/3-1),r=(h,x,l,v,f,c=1)=>{let{pos:b,made:g,index:E}=x,p=b.length/3,S=new Float32Array(p*3),w=h.pos.length/3,m=y=>[b[y*3],b[y*3+1],b[y*3+2]];for(let y=0;y<E.length;y+=3){let[k,_,M]=[0,1,2].map(D=>E[y+D]),z=m(k),u=m(_),L=m(M),T=[0,1,2].map(D=>u[D]-z[D]),R=[0,1,2].map(D=>L[D]-z[D]),A=[T[1]*R[2]-T[2]*R[1],T[2]*R[0]-T[0]*R[2],T[0]*R[1]-T[1]*R[0]];for(let D of[k,_,M])for(let N=0;N<3;N++)S[D*3+N]+=A[N]}for(let y=0;y<p;y++){let[k,_,M]=[0,1,2].map(A=>S[y*3+A]*c),z=bl(k,_,M)||1,[u,L]=f(g[y*3],g[y*3+1],g[y*3+2]),[T,R]=l(m(y),[k/z,_/z,M/z]);n(h,T,R,v(u,g[y*3],g[y*3+1]),L)}for(let y of E)h.index.push(w+y)},i=({pos:h,index:x})=>{let l=0;for(let v=0;v<x.length;v+=3){let[f,c,b]=[0,1,2].map(g=>x[v+g]*3);l+=(h[c+2]-h[f+2])*(h[b]-h[f])-(h[c]-h[f])*(h[b+2]-h[f+2])}return l<0?-1:1};e.forEach((h,x)=>{let l=(c,b,g=0)=>c.forEach(([E,p,S,w,m],y)=>{let k=c[wo(0,y-1)],_=c[yo(c.length-1,y+1)],M=-(_[1]-k[1])/(_l(_[0]-k[0])+1e-6);for(let z=0;z<b;z++){let u=z/b*Ti,L=bl(1,M),T=n(o,[p*Ra(u),w+S*ko(u),E],[Ra(u)/L,ko(u)/L,M/L],[x,0,g,h],g?[m,ko(u),Ra(u)]:m);if(y){let R=T-b,A=T-z+(z+1)%b;o.index.push(R,A-b,T,A-b,A,T)}}}),v=([c,b,g],[E,p,S],w,m,y,k=0)=>{let _=o.pos.length/3;for(let M=0;M<=m;M++)for(let z=0;z<w;z++){let u=Aa*M/m,L=z/w*Ti,T=[ko(u)*Ra(L),Ra(u),ko(u)*ko(L)];if(n(o,[c+E*T[0],b+p*T[1],g+S*T[2]],[T[0]/E,T[1]/p,T[2]/S].map((R,A,D)=>R/bl(...D)),[x,0,k,h],y),M){let R=_+M*w+z,A=_+M*w+(z+1)%w;M>1&&o.index.push(R-w,A-w,R),M<m&&o.index.push(A-w,A,R)}}},f=(c,b,g)=>c.forEach((E,p)=>{let S=b*(1-.45*p/(c.length-1)),w=n(o,[E[0]-S,E[1],E[2]],[0,1,0],[x,0,0,h],g);n(o,[E[0]+S,E[1]+S,E[2]],[0,1,0],[x,0,0,h],g),p&&o.index.push(w-2,w-1,w,w-1,w+1,w)});if(h<6){let c=Sl*Vm[h],b=[[.42,.4,.34],[.34,.32,.12],[.075,.05,.038],[.19,.07,.03],[.26,.13,.045],[.21,.24,.4]][h],g=b.map((m,y)=>m*.3+[.01,.008,.008][y]),E=b.map((m,y)=>m*.62+[.02,.014,.008][y]),p=Vm[h],S=m=>m.map(y=>y*p),w=[[-.0282,4e-4,4e-4,4e-4,g],[-.0274,.0022,.0021,5e-4,g],[-.025,.0029,.0028,6e-4,b],[-.0226,.0024,.0024,6e-4,g],[-.0206,.0036,.0037,8e-4,b],[-.0165,.0055,.0058,.001,b],[-.011,.0062,.0065,.001,b],[-.0055,.0055,.0056,6e-4,b],[-.0016,.0037,.0037,2e-4,g]];for(let m=0;m<6;m++){let y=.0012+m*.0052,k=[.0039,.0043,.0043,.0039,.0031,.0018][m],_=-42e-5*m*(1+.12*m);w.push([y,k*.9,k*.88,_,g],[y+.0024,k,k,_-1e-4,E])}if(w.push([.0318,3e-4,3e-4,-.0046,g]),t){let m=[.1,.075,.055],y=[.03,.022,.018];r(o,t[h>=2&&h<=4?"fly4":"fly6"],(k,_)=>[S(k),_],k=>[x,0,k,h],(k,_,M)=>M<.5?[0,b]:M<2.5?[0,g.map((z,u)=>Li(z,E[u],yo(1,wo(0,M-1))))]:M<3.5?[1,y]:[0,M>5.5?m.map(z=>z*.7):m])}else l(w.map(([m,y,k,_,M])=>[m*p,y*p,k*p,_*p,M]),7);for(let m of[-1,1]){if(t)break;v(S([m*.0023,.0011,-.0262]),S([.0013,.0017,.0017]),6,4,[.03,.022,.018],1),f([[m*.001,.0024,-.0268],[m*.0052,.0062,-.035],[m*.0092,.0088,-.0425],[m*.0118,.0096,-.048]].map(S),62e-5*p,[.1,.075,.055]),v(S([m*.0122,.0097,-.0492]),S([.001,.001,.0024]),5,3,[.16,.1,.05]);for(let y of[-.017,-.011,-.006])f([[m*.003,-.003,y],[m*.0088,-.0052,y-.002],[m*.0108,-.0138,y]].map(S),6e-4*p,[.1,.075,.055])}for(let m=0;m<28;m++){let y=-.5+m*.618%1*(Aa+1),k=-.0215+.0185*(m*.382%1),_=.0052+.001*ko((k+.0215)/.0185*Aa),M=[Ra(y),ko(y),0],z=[M[0]*_*.92,.001+M[1]*_*.95,k],u=.0013+4e-4*(m%3),L=b.map(R=>R*(.75+.16*(m%5))),T=[[-M[1]*u,M[0]*u,0],[M[1]*u,-M[0]*u,0],[M[0]*.0016,M[1]*.0016,.0046]].map(R=>n(o,S(z.map((A,D)=>A+R[D])),M,[x,0,0,h],L));o.index.push(...T)}{let m=[[-1,-1],[1,-1],[-1,1],[1,1]].map(([y,k])=>(a.ghost.push(0),n(a,[y*.088*p-.006,-.005,k*.072*p+.012],[0,1,0],[x,0,0,h],[y,k,0])));a.index.push(m[0],m[2],m[1],m[1],m[2],m[3])}for(let m of[-1,1])for(let y of[1,0]){if(t){let O=t[`wing${h}${y}`],[W,P]=ts.fly,F=(y?-.0052:-.0105)*p;r(o,O,([U,$,G],[H,B,I])=>[[m*(W+U*c),P+$*c,F+G*c],[m*H,B,I]],(U,$,G)=>[x,m*(1+y),G,h],(U,$)=>[0,[...Km(h,y,U).map(G=>G*$),U]],i(O));continue}let k=12,_=3,M=(y?-.0052:-.0105)*p,[z,u]=ts.fly,L=[x,m*(1+y)],T=(O,W,P)=>{let F=W/P,[U,$]=Km(h,y,F).map(H=>H*O),G=.06*ko(yo(1,U)*Aa)*(1-.4*y)+(y?-.008:.01);return n(o,[m*(z+U*c),u+G*c,M-$*c],[-m*.18*Ra(yo(1,U)*Aa),1,0],[...L,O,h],[U,$,F])},R=n(o,[m*z,u,M],[0,1,0],[...L,0,h],[0,0,0]),A=Array.from({length:k+1},(O,W)=>T(.4,W,k)),D=Array.from({length:k+1},(O,W)=>T(.74,W,k)),N=Array.from({length:k*_+1},(O,W)=>T(1,W,k*_));for(let O=0;O<k;O++){o.index.push(R,A[O],A[O+1],A[O],D[O],A[O+1],A[O+1],D[O],D[O+1]);for(let W=0;W<_;W++)o.index.push(W<2?D[O]:D[O+1],N[O*_+W],N[O*_+W+1]);o.index.push(D[O],N[O*_+2],D[O+1])}}}else{let c=[.03,.04,.026],b=[.3,.42,.08];if(t)r(o,t.dragon,(g,E)=>[g,E],(g,E,p)=>[x,0,g,h],(g,E,p)=>p<.5?[0,b]:p<1.5?[1,[.045,.2,.165]]:p<2.5?[2,[g,E,0]]:p<3.5?[3,[g,E,0]]:[0,c]);else{for(let y of[-1,1])v([y*.0034,.0012,-.0292],[.004,.0044,.0043],10,7,[.045,.2,.165],1);v([0,-.0016,-.0318],[.003,.003,.0026],7,5,b),v([0,.0036,-.0316],[.0013,.0011,.0012],5,3,b),l([[-.0252,.0016,.0016,0,0],[-.024,.0028,.003,0,.04],[-.0215,.005,.0058,-4e-4,.15],[-.017,.0064,.0078,2e-4,.35],[-.011,.0067,.0082,.001,.6],[-.0055,.0056,.0066,.0012,.82],[-.0018,.0036,.004,.001,.97],[-4e-4,.0028,.0028,8e-4,1]],12,3);let g=[.0034,.004,.0027,.0025,.0026,.0028,.0031,.0032,.0029,.0022],E=[.6,.9,1.2,1.2,1.2,1.15,1.05,.8,.7,.55],p=E.reduce((y,k)=>y+k,0),S=[],w=-8e-4,m=y=>{let k=y/.08;return 8e-4+.003*ko(k*Aa*.8)-.0062*k*k};g.forEach((y,k)=>{let _=.08*E[k]/p,M=g[k+1]??.0016;for(let[z,u]of[[0,.84],[.12,1],[.9,1.02]]){let L=w+_*z,T=Li(y,M,wo(0,z-.1)/.9)*u;S.push([L,T,T*.92,m(L),k+yo(.999,z)])}w+=_}),S.push([w,9e-4,9e-4,m(w),9.999]),l(S,8,2);for(let y of[-1,1]){f([[y*8e-4,m(w)+2e-4,w-6e-4],[y*.0022,m(w)+4e-4,w+.004],[y*.0019,m(w),w+.0078]],.001,c);for(let[k,_]of[-.0225,-.0195,-.0165].entries())f([[y*.003,-.0048,_],[y*.0062,-.0092,_-.003],[y*.0026,-.012,_-.007+.001*k]],45e-5,c)}}for(let g=0;g<El;g++)for(let E of[-1,1])for(let p of[1,0])s(x,E,p,.066,h,g)}});function s(h,x,l,v,f,c){let[g,E]=ts.dragon,p=l?-.0068:-.0142,S=m=>{let y=v3(wo(0,1-wo(0,(m-.8)/.2)**2)),k=(.0022+.0016*ko(m*Aa)-6e-4*wo(0,1-_l(m-.47)/.05))*y,_=(l?Li(.006,.0165,yo(1,m/.16)**.7)*(1-.34*wo(0,m-.22)/.78):Li(.003,.0122,yo(1,m/.34)**.8)*(1-.1*wo(0,m-.5)/.5))*y;return[k,-_]},w=-1;for(let m=0;m<=10;m++){let y=1-(1-m/10)**1.35,k=(l?.05:-.075)*v*y,[_,M]=S(y),z=[_,M*.45,M].map((u,L)=>{let T=n(a,[x*(g+y*v),E+.03*v*ko(y*Aa)-(L===1?5e-4:0),p+k-u],[L===0?.1:0,1,L===0?-.25:.12],[h,x*(1+l),y,f],[y*v,u,L===0?0:(_-u)/(_-M)]);return a.ghost.push(c),T});w>=0&&a.index.push(w,w+1,z[0],w+1,z[1],z[0],w+1,w+2,z[1],w+2,z[2],z[1]),w=z[0]}}let d=h=>{let x=new Xe;for(let[l,v,f]of[["position",3,h.pos],["normal",3,h.nor],["part",4,h.part],["ink",3,h.ink],...h.ghost?[["ghost",1,h.ghost]]:[]])x.setAttribute(l,new ht(f,v));return x.setIndex(h.index),x.boundingSphere=new Oo(new K,1e4),x};return{solid:d(o),clear:d(a)}}var Ym=e=>e.map(t=>t.toFixed(4)).join(", "),E3=e=>`attribute vec4 part; attribute vec3 ink; uniform vec4 flyAt[${e}], flyHow[${e}]; uniform vec3 flyGive[${e}]; uniform float flyClock, flyAll; varying vec4 vPart; varying vec3 vInk, vFace, vAt, vOwn; varying vec2 vShow;
#ifdef GHOSTS
attribute float ghost;
#endif
vec3 about(vec3 v, vec3 lean, float yaw) { float s = sin(lean.x), c = cos(lean.x); v = vec3(c * v.x - s * v.y, s * v.x + c * v.y, v.z); s = sin(lean.y); c = cos(lean.y); v = vec3(v.x, c * v.y - s * v.z, s * v.y + c * v.z); s = sin(yaw); c = cos(yaw); return vec3(c * v.x + s * v.z, v.y, c * v.z - s * v.x); }
void main() {
  int k = int(part.x + .5); vec4 a = flyAt[k], h = flyHow[k]; h.w *= flyAll; vec3 give = flyGive[k]; vec3 p = position, n = normal; vPart = part; vInk = ink; vShow = vec2(1., 0.);
  if (part.y != 0.) {
    float side = sign(part.y), hind = abs(part.y) - 1., up, more = 0., swing = 0.; vec2 hinge = part.w > 5.5 ? vec2(${Ym(ts.dragon)}) : vec2(${Ym(ts.fly)});
    float x = abs(p.x) - hinge.x, y = p.y - hinge.y, r = x / ${(Sl*1).toFixed(3)};
    #ifdef GHOSTS

      float q = ghost / ${(El-1).toFixed(1)} * 3.14159; up = mix(.05 - .10 * hind, .13 + (.60 - .10 * hind) * cos(q) + .055 * sin(flyClock * 23. + ghost * 1.7 + hind * 2.2 + part.x), h.z); swing = .42 * (up - .13) * h.z; vShow = vec2(mix(step(ghost, .5), .30 + .34 * abs(cos(q)), h.z), h.z); more = .10 * sin(up * 2.) * h.z;
    #else

      up = h.z * (1. - .10 * hind) + give.x * .30 * hind; more = give.x * (.62 * r + .95 * clamp(p.z / ${Sl.toFixed(3)} + .10, -.25, .7) * smoothstep(.05, .5, r)); swing = .10 * give.x;
    #endif
    float mean = up + .5 * more, t = sin(mean), u = cos(mean), tn = sin(up + more), un = cos(up + more), nx = n.x * side; p = vec3(side * (hinge.x + x * u - y * t), hinge.y + x * t + y * u, p.z + x * swing); n = vec3(side * (nx * un - n.y * tn), nx * tn + n.y * un, n.z);
  }
  #ifdef GHOSTS
  else if (part.w < 5.5) { vShow = vec2(give.z, 2.); h.w *= step(.01, give.z); }
  #endif
  else if (part.z > 1.5 && part.z < 2.5) { float z = max(0., p.z); p.y += give.y * z * z * 5.; n.z -= give.y * z * 10. * n.y; }
  vOwn = p; p = about(p * h.w, h.xyz, a.w) + a.xyz; vFace = about(n, h.xyz, a.w); vAt = p; vec4 e = viewMatrix * vec4(p, 1.); if (vShow.y > 1.5) e.xyz *= 1. - .005 / length(e.xyz); gl_Position = h.w < .01 ? vec4(2., 2., 2., 1.) : projectionMatrix * e;
}`,Zm=`const vec3 SUN = vec3(.840, .242, .485);

vec3 daylight(vec3 n, float thin) { float d = dot(n, SUN), through = thin * smoothstep(.02, .30, -d), lit = smoothstep(-.02, .13, d), high = smoothstep(.70, .80, d); vec3 c = mix(vec3(.44, .47, .69), vec3(1.18, 1.05, .86), lit); c = mix(c, vec3(1.30, 1.20, 1.02), high * .8); return mix(c, vec3(1.22, 1.00, .66), .80 * through) * (.90 + .10 * n.y); }`,M3=`float wpSpot(vec2 q, vec2 at, vec2 r, float px) { float d = length((q - at) / r); return 1. - smoothstep(1. - px / r.x, 1. + px / r.x, d); }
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
}`,k3=`varying vec4 vPart; varying vec3 vInk, vFace, vAt, vOwn; varying vec2 vShow; ${Zm}
${M3}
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
}`.replace("part_wing(vPart.y)","abs(vPart.y) > .5"),z3=`varying vec4 vPart; varying vec3 vInk, vFace, vAt, vOwn; varying vec2 vShow; ${Zm}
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
}`;function Qm({scene:e,phone:t=!1}){let o=t?jm.light:jm.full,a=o.length,n=Array.from({length:a},()=>new ot),r=Array.from({length:a},()=>new ot),i=Array.from({length:a},()=>new K),s=new Float64Array(a).fill(-9),d={value:0},h={value:1},{solid:x,clear:l}=Xm(o),v={flyAt:{value:n},flyHow:{value:r},flyGive:{value:i},flyClock:d,flyAll:h},f=(_,M,z)=>{let u=new Le(_,new Tt({uniforms:v,vertexShader:E3(a),fragmentShader:M,side:ct,fog:!1,...z}));return u.frustumCulled=!1,u.visible=!1,u.matrixAutoUpdate=!1,e.add(u),u},c=f(x,k3,{}),b=f(l,z3,{transparent:!0,depthWrite:!1,defines:{GHOSTS:El}}),g=$m().then(_=>{if(!_)return;let M=Xm(o,_);for(let[z,u]of[[c,M.solid],[b,M.clear]])z.geometry.dispose(),z.geometry=u}),E=_=>o.flatMap((M,z)=>(_==="butterfly"?M<6:M===_)?[z]:[]);function p(_,M,z,u,L,T,R,A,D=1,N=0){let O=d.value-s[_],W=r[_],P=i[_];if(s[_]=d.value,O>.12||O<0||!(W.w>0))P.x=P.y=0;else if(O>0){let F=yo(1,O*42),U=($,G)=>wo(-G,yo(G,$));o[_]<6&&(P.x+=(U((W.z-A)/O*.026,.46)-P.x)*F),P.y+=(U((W.y-R)/O*.1,.4)-P.y)*yo(1,O*14)}P.z=N,n[_].set(M,z,u,L),r[_].set(T,R,A,D)}let S=new Ae,w=new Qt,m=new Oo,y=_=>(m.radius=x3,m.center.set(_.x,_.y,_.z),w.intersectsSphere(m)?!0:(m.center.y=2*g3-_.y,w.intersectsSphere(m)));function k(_){let M=!1,z=!1;if(h.value>0){_.updateWorldMatrix(!0,!1);let u=S.copy(_.projectionMatrix).elements;for(let L of[0,5,8,9])u[L]/=w3;w.setFromProjectionMatrix(S.multiply(y3.copy(_.matrixWorld).invert()));for(let L=0;L<a&&!(M&&z);L++)r[L].w>0&&!(M&&o[L]<Da&&!(i[L].z>.01))&&y(n[L])&&(M=!0,z||=o[L]===Da||i[L].z>.01)}c.visible=M,b.visible=z}return{mesh:c,wings:b,ready:g,roll:o,of:E,pose:p,at:n,how:r,give:i,clock:d,all:h,held:!1,away:_=>{r[_].w=0},look:k,show(){let _=h.value>0;c.visible=_&&r.some(M=>M.w>0),b.visible=_&&o.some((M,z)=>(M===Da||i[z].z>.01)&&r[z].w>0)}}}var{sin:uo,cos:Na,PI:kl,min:L3,max:td,abs:zl,hypot:Jm,sqrt:od}=Math,rn=2*kl,T3=(e,t,o)=>e+(t-e)*o,Ai=[36,52],$o=.02,Ll=[{at:[-14.6,-14.2],r:1.5,pads:7},{at:[23.2,20.6],r:1.3,pads:5}],A3=[[10.75,15.08,2.5],[-8.9,-18.1,2.4]],R3=(e,t)=>{let o=e-qe.centre[0],a=t-qe.centre[1];return zl(o*qe.axis[0]+a*qe.axis[1])<5.5&&zl(a*qe.axis[0]-o*qe.axis[1])<2.4},ed=[-.72,-.17];function ad(e){let t=5190,o=()=>(t=Math.imul(t,1664525)+1013904223>>>0)/4294967296,a=[];for(let n of Ll){let r=[];for(let i=0;i<9e3&&r.length<n.pads;i++){let s=o()*rn,d=n.r*od(o()),h=n.at[0]+Na(s)*d*1.25,x=n.at[1]+uo(s)*d,l=o()*rn,v=o(),f=e(h,x);if(f==null||f<ed[0]||f>ed[1]||A3.some(([b,g,E])=>Jm(h-b,x-g)<E)||R3(h,x))continue;let c=.085+.085*v**1.3;r.some(b=>Jm(b[0]-h,b[2]-x)<.98*(b[3]+c))||r.push([h,f,x,c,l,v])}a.push(...r)}return{pads:a}}function nd(e,{level:t,time:o},a=!1){let n=ad(e).pads,r=[],i=[],s=[],d=[],h=a?16:22,x=(b,g,E)=>(r.push(...b),i.push(g[0],g[1]),s.push(...E),r.length/3-1);for(let[b,,g,E,p,S]of n){let w=S>.82?.02:.004,m=[0,.5,.86,1],y=r.length/3;m.forEach((k,_)=>{for(let M=0;M<=h;M++){let z=p+.2+(rn-.4)*M/h,u=1+.03*uo(z*5+S*30)+.02*uo(z*9),L=E*k*(_?u:0),T=_?1:0;x([b+Na(z)*L*T,$o+.007+w*k**4*(1+.5*uo(z*3+S*9))+.0025*k*k*uo(z*4+S*20),g+uo(z)*L*T],[b,g],[S*.9,(z-p)/rn,k])}});{let k=r.length/3,_=td(4,Math.round(rn*E/.23));for(let M=0;M<=h;M++)for(let z of[0,1]){let u=p+rn*M/h,L=E*1.03+.075*z;x([b+Na(u)*L,$o+.012,g+uo(u)*L],[b,g],[4+S*.9,M/h*_,z])}for(let M=0;M<h;M++){let z=k+M*2;d.push(z,z+2,z+1,z+1,z+2,z+3)}}for(let k=0;k<m.length-1;k++)for(let _=0;_<h;_++){let M=y+k*(h+1)+_;k&&d.push(M,M+1,M+h+1),d.push(M+1,M+h+2,M+h+1)}}let l=n.filter((b,g)=>g%4===1&&b[5]<.8);l.forEach(([b,,g,E,p,S],w)=>{let m=p+3,y=b+Na(m)*E*1.05,k=g+uo(m)*E*1.05,_=.07+.02*(S*7.3%1),M=w%4===3?.55:1;if([[5,1,.16,.024,1],[7,.94,.42,.021,2],[6,.74,.78,.017,2],[5,.5,1.12,.012,2]].forEach(([u,L,T,R,A],D)=>{for(let N=0;N<u;N++){let O=p+(N+D*.37)/u*rn,W=_*L,P=T3(1.35,T,M),F=Na(O),U=uo(O),$=r.length/3;for(let G=0;G<=3;G++)for(let H=-1;H<=1;H++){let B=G/3,I=R/.024*.3*_*uo(kl*L3(1,.12+B*.8))**.8*(G===3?.1:1)*H,Z=W*uo(P)*B+W*.22*B*B-W*.16*(1-zl(H))*uo(kl*B);x([y+F*(W*Na(P)*B+.006)-U*I,$o+.012+.004*D+Z,k+U*(W*Na(P)*B+.006)+F*I],[b,g],[A+S*.9,H,B])}for(let G=0;G<3;G++)for(let H=0;H<2;H++){let B=$+G*3+H;d.push(B,B+1,B+3,B+1,B+4,B+3)}}}),M===1)for(let u=0;u<14;u++){let L=u*2.4,T=.004+.016*od(u/14),R=Na(L),A=uo(L),D=$o+.03+.014*(1-u/20),N=r.length/3;x([y+R*T*.5-A*.002,$o+.018,k+A*T*.5+R*.002],[b,g],[3,0,0]),x([y+R*T*.5+A*.002,$o+.018,k+A*T*.5-R*.002],[b,g],[3,0,0]),x([y+R*T*1.3,D,k+A*T*1.3],[b,g],[3,0,1]),d.push(N,N+1,N+2)}});let v=new Xe;v.setAttribute("position",new ht(r,3)),v.setAttribute("floats",new ht(i,2)),v.setAttribute("made",new ht(s,3)),v.setIndex(d),v.computeVertexNormals();{let b=v.attributes.normal;for(let g=0;g<b.count;g++)b.getY(g)<0&&b.setXYZ(g,-b.getX(g),-b.getY(g),-b.getZ(g))}let f=new $t({side:ct});f.name="water_lilies",f.customProgramCacheKey=()=>"water-lilies",f.onBeforeCompile=b=>{Object.assign(b.uniforms,{lilyLevel:t,lilyTime:o}),b.vertexShader=`attribute vec2 floats; attribute vec3 made; uniform float lilyLevel, lilyTime; varying vec3 vLily;
`+b.vertexShader.replace("#include <begin_vertex>",`vec3 transformed = position; vLily = made;
      { vec2 arm = position.xz - floats; float a = lilyTime * .62 + floats.x * 1.9 + floats.y * 1.3; transformed.y += lilyLevel - ${$o.toFixed(3)} + .0016 * sin(a * 1.7) + dot(arm, vec2(sin(a), cos(a * .83))) * .018; transformed.xz += .012 * vec2(sin(a * .57), cos(a * .43)); transformed = mix(transformed, vec3(floats.x, ${($o-.05).toFixed(3)}, floats.y), smoothstep(${Ai[0].toFixed(1)}, ${Ai[1].toFixed(1)}, distance(cameraPosition.xz, floats))); }`),b.fragmentShader=`varying vec3 vLily;
`+b.fragmentShader.replace("#include <color_fragment>",D3)};let c=new Le(v,f);return c.name="water_lilies",c.userData.pads=n.length,c.userData.flowers=l.length,v.computeBoundingSphere(),c}var Ml={toward:[-.866,-.5],run:1.02};function rd(e,{level:t},o=!1){let a=o?9:14,n=[],r=[],i=[];for(let[x,,l,v,f]of ad(e).pads){let c=td(.03,$o-e(x,l)),b=c*Ml.run;for(let[g,E,p,S,w,m]of[[-.012,-.008,1.02,1.2,0,.34],[Ml.toward[0]*b,Ml.toward[1]*b,.84,1.1+.35*c,c/1.33,.52*Math.exp(-c*.9)]]){let y=n.length/3,k=x+g,_=l+E,M=(z,u,L)=>{n.push(k+Na(u)*v*z,$o+.0035,_+uo(u)*v*z),r.push(w,L)};M(0,0,m);for(let[z,u]of[[p*.82,m],[p*S,0]])for(let L=0;L<a;L++)M(z,f+L/a*rn,u);for(let z=0;z<a;z++){let u=y+1+z,L=y+1+(z+1)%a;i.push(y,L,u,u,L,u+a,L,L+a,u+a)}}}let s=new Xe;s.setAttribute("position",new ht(n,3)),s.setAttribute("shade",new ht(r,2)),s.setIndex(i),s.computeBoundingSphere();let d=new Tt({uniforms:{lilyLevel:t},transparent:!0,depthWrite:!1,fog:!1,side:ct,vertexShader:`attribute vec2 shade; uniform float lilyLevel; varying float vShade; void main() { vec3 p = position; p.y += lilyLevel - ${$o.toFixed(3)}; float far = distance(cameraPosition.xz, p.xz); vShade = shade.y * (1. - smoothstep(${(Ai[0]*.7).toFixed(1)}, ${Ai[0].toFixed(1)}, far)); p.xz += (cameraPosition.xz - p.xz) * shade.x / (shade.x + max(.05, cameraPosition.y - p.y)); gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.); }`,fragmentShader:`varying float vShade; void main() { gl_FragColor = vec4(.010, .034, .040, vShade);
      #include <colorspace_fragment>
    }`}),h=new Le(s,d);return h.name="lily_shade",h.renderOrder=2,h}var D3=`
{ float kind = floor(vLily.x + .0001), id = (vLily.x - kind) / .9; vec3 c;
  if (kind < .5) { float k = vLily.z, a = vLily.y * 6.28318, foot = fwidth(vLily.z), near = 1. - smoothstep(.05, .20, foot); float vein = abs(fract(vLily.y * 17. + .5) - .5) * 2.; vein = smoothstep(.16 + .10 * k, .02, vein) * smoothstep(.05, .3, k); float web = smoothstep(.30, .0, abs(fract(k * 7. + .25 * sin(a * 17.)) - .5)) * .3 * smoothstep(.2, .6, k);
    c = mix(vec3(.062, .170, .040), vec3(.185, .330, .070), fract(id * 7.31)); c = mix(c, vec3(.340, .390, .090), .55 * step(.86, fract(id * 13.7))); c *= .84 + .22 * k + .10 * sin(a * 3. + id * 20.); c = mix(c, c * 1.55 + .015, vein * .62 * near + web * near * .4); c = mix(c, vec3(.300, .110, .045), .70 * smoothstep(.90, 1., k + .03 * sin(a * 6. + id * 40.))); c = mix(c, vec3(.330, .245, .070), .6 * smoothstep(.55, .9, sin(a * 2. + id * 31.) * sin(k * 5. + id * 17.)));
    if (!gl_FrontFacing) c = mix(c, vec3(.260, .090, .060), .0); }
  else if (kind < 1.5) { c = mix(vec3(.360, .420, .190), vec3(.880, .760, .700), smoothstep(.05, .7, vLily.z)); }
  else if (kind < 2.5) { c = mix(vec3(.860, .610, .520), vec3(.960, .930, .850), smoothstep(.0, .55, vLily.z)); c *= .93 + .07 * sin(vLily.y * 14.) * (1. - smoothstep(.1, .4, fwidth(vLily.y))); c *= mix(.72, 1.06, smoothstep(.0, .5, vLily.z)); }
  else if (kind > 3.5) { float cell = floor(vLily.y), a = fract(sin(cell * 12.9 + id * 78.2) * 43758.5), b = fract(sin(cell * 39.3 + id * 11.1) * 24634.6), x = (fract(vLily.y) - .5) / mix(.22, .42, b); if (a > .36 || abs(x) > 1. || abs(vLily.z - .45 - .3 * (b - .5) + .15 * x * x) > .5 * max(.30, .8 * fwidth(vLily.z)) * (1. - x * x) || fwidth(vLily.z) > .55) discard; c = vec3(.300, .420, .440); }
  else c = mix(vec3(.760, .370, .030), vec3(.980, .720, .110), vLily.z);
  diffuseColor.rgb = c; }
`;var mr=.02,dr={c:new K(31.3,11.5,-3.2),r:3.4,y0:8.5,y1:14.5};function sd(e){let t=e>>>0;return()=>{t=t+1831565813>>>0;let o=t;return o=Math.imul(o^o>>>15,o|1),o^=o+Math.imul(o^o>>>7,o|61),((o^o>>>14)>>>0)/4294967296}}var kn=(e,t,o)=>{let a=Math.min(1,Math.max(0,(o-e)/(t-e)));return a*a*(3-2*a)};function N3(e,t={},{side:o=ct,blending:a=Cf}={}){return new Tt({uniforms:{uColor:{value:new fo},uColor2:{value:new fo},uAlpha:{value:1},uT:{value:0},...t},vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`uniform vec3 uColor, uColor2; uniform float uAlpha, uT; varying vec2 vUv;
      void main(){ vec2 p = vUv; float aa = fwidth(p.x) + fwidth(p.y); vec4 o = vec4(0.); ${e}
        o.a *= uAlpha; if (o.a < 0.02) discard; gl_FragColor = o;
        #include <colorspace_fragment>
      }`,transparent:!0,depthWrite:!1,side:o,blending:a,fog:!1})}function id({scene:e,camera:t,groundY:o,still:a=!1,lightTier:n=!1,wind:r=null,seed:i=Math.random()*1e9|0}){let s=sd(i),d=(C,q)=>C+(q-C)*s(),h=0,x=new K,l=new K;function v(C,q,V=.7){t.getWorldDirection(x),x.y=0,x.lengthSq()<1e-6&&x.set(0,0,-1),x.normalize();let ce=Math.atan2(x.x,x.z)+(s()-.5)*V,de=d(C,q);return new K(t.position.x+Math.sin(ce)*de,0,t.position.z+Math.cos(ce)*de)}let f=Qm({scene:e,phone:n}),c=f.of("butterfly").map(C=>({id:C,ph:s()*10,pos:new K,vel:new K,goal:null,rest:0,h:.85,yaw:s()*6.28,perch:null,sat:0,stay:0,off:0,open:1,shown:!1,beat:s()*6.28,pace:[26,21,23,21,25,31][f.roll[C]],lift:0,nod:0,bank:0,up:0,glide:0,calm:d(1,4),kick:0,next:0,sink:0})),b={x:0,z:0,c:0};function g(C,q){let V=r?.();return b.c=V?nu(C,q,V.x,V.y,V.z):0,b.x=V?V.x*(.08+.42*b.c):0,b.z=V?V.y*(.08+.42*b.c):0,b}function E(C,q,V){let ce=f.roll[C.id],de=ce===1||ce>1&&ce<5;C.calm-=q,de&&C.calm<0&&V<.6&&(C.glide=d(.3,.8),C.calm=d(1.6,5)+C.glide),C.glide=Math.max(0,C.glide-q),C.glide||(C.beat+=q*C.pace*(.82+.45*V+.1*Math.sin(h*1.3+C.ph)));let Se=Math.sin(C.beat+.55*Math.sin(C.beat)),Pe=C.glide>0,Ce=.8+.26*Math.sin(C.beat/6.283*2.4+C.ph)*(1-V)+.2*V,$e=Pe?.34+.05*Math.sin(h*9+C.ph)+.1*b.c:.66-.06*Ce+.7*Ce*Se;return C.open+=($e-C.open)*(Pe?Math.min(1,q*14):Math.min(1,q*60)),C.sink+=((Pe?1:0)-C.sink)*Math.min(1,q*5),C.lift=Pe?0:-.013*Ce*Math.sin(C.beat+.55*Math.sin(C.beat)-.5),C.nod=Pe?-.05:.1*Ce*Math.cos(C.beat),Se}let p=new Ae,S=[],w={x0:-14,x1:38,z0:-20,z1:18},m=(C,q)=>(C-29.7)**2+(q+3.07)**2<1.9,y=m;function k(C,q,V){for(let ce=0;ce<30;ce++){let de=C?new K(C.x+d(-V,V),0,C.z+d(-V,V)):new K(d(w.x0,w.x1),0,d(w.z0,w.z1));if(!(C&&Math.hypot(de.x-C.x,de.z-C.z)<q)&&o(de.x,de.z)>.25&&!y(de.x,de.z))return de}return null}let _=!1,M=!1,z=d(15,35);function u(C){let q=c[0],V=C?new K(C.x,0,C.z):k(v(5,8,.3),0,1.5);return V?(q.pos.set(V.x,o(V.x,V.z)+q.h,V.z),q.goal=k(V,1,3),M=!0,!0):!1}let L=(C,q)=>(C[0]-q[0])**2+(C[1]-q[1])**2+(C[2]-q[2])**2,T=C=>C.stay>1e5,R=null,A=null,D=d(60,150);function N(C,q,V){return L([t.position.x,t.position.y,t.position.z],C)>V*V?!1:(O.set(C[0],C[1],C[2]).applyMatrix4(p),O.z<1&&Math.abs(O.x)<q&&Math.abs(O.y)<q)}let O=new K,W=()=>{t.updateMatrixWorld(),p.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse)};function P(C,q,V){let ce=Math.hypot(V[0]-C,V[2]-q);for(let de=0;de<ce-.9;de+=.3)if(y(C+(V[0]-C)*de/ce,q+(V[2]-q)*de/ce))return!1;return!0}let F=C=>c.some(q=>q!==C&&q.pos.distanceToSquared(t.position)<64);function U(C,q){R=C,C.perch=q,C.sat=0,C.stay=d(7,14),C.fanAt=C.fanT=void 0}function $(C){let q=C.sat>0;C.perch=null,C.sat=C.stay=C.rest=0,C.off=2.5,C.lift=C.nod=0,C.beat=1.2,C.up=.9,R===C&&(R=A=null,D=h+(q?d(150,300):d(15,40)));let V=null;for(let de=0;de<12&&(V=k(C.pos,3,7),!(V&&P(V.x,V.z,[C.pos.x,0,C.pos.z])));de++);C.goal=V||k()||C.goal;let ce=Math.atan2(C.goal.z-C.pos.z,C.goal.x-C.pos.x);C.vel.set(.6*Math.cos(ce),0,.6*Math.sin(ce))}function G(){if(D=h+3,y(t.position.x,t.position.z))return;W();let C=S.filter(de=>de[3]>1&&L([t.position.x,t.position.y,t.position.z],de)>1&&N(de,.8,8)&&P(t.position.x,t.position.z,de));if(!C.length)return;let q=C[Math.floor(s()*C.length)],V=null,ce=1/0;for(let de of A?[A]:c){let Se=L([de.pos.x,0,de.pos.z],[q[0],0,q[2]]);Se<ce&&P(de.pos.x,de.pos.z,q)&&(ce=Se,V=de)}if(!V){A=null;return}A=V,ce<25?U(V,q):(V.goal=new K(q[0],0,q[2]),D=h+6)}let H=[0,1,0],B={lean:0,pitch:0};function I([C,q,V],ce){let de=Math.cos(ce),Se=Math.sin(ce);return B.lean=-Math.asin(Math.max(-1,Math.min(1,de*C-Se*V))),B.pitch=Math.atan2(Se*C+de*V,q),B}function Z(C,q,V,ce){let de=C.perch,Se=de[4]?.n||H,Pe=de[0]+.013*Se[0],Ce=de[1]+.013*Se[1],$e=de[2]+.013*Se[2],gt=l.set(Pe-C.pos.x,0,$e-C.pos.z),Ke=gt.length(),po=0,vo=0,oa=0;if(g(C.pos.x,C.pos.z),C.sat){C.sat+=q,C.pos.lerp(l.set(Pe,Ce,$e),Math.min(1,q*5)),oa=1,C.sat>C.shift&&(C.turn=C.yaw+d(-1.1,1.1),C.shift=C.sat+d(2.5,7)),ee(C,C.turn??C.yaw,q*1.6),C.sat>(C.fanAt??=C.sat+d(1.5,3.5))&&(C.fanT=C.sat,C.fanAt=C.sat+d(3,6));let Lt=C.sat-(C.fanT??-9),na=Lt<2.8?Math.sin(Lt/2.8*Math.PI)**2:0,ra=.5+.08*Math.sin(V*.37)+.04*Math.sin(V*1.13),Gt=ra+(1.32-ra)*Math.max(na,.9*kn(.55,.95,b.c));C.open+=(Gt-C.open)*Math.min(1,q*3),(C.sat>C.stay||t.position.distanceToSquared(C.pos)<.12)&&$(C)}else{let Lt=Math.min(1.1,.22+Ke*.9),na=Math.atan2(gt.z,gt.x)+Math.min(1,Ke)*(.8*Math.sin(V*.9)+.5*Math.sin(V*2.3));C.vel.lerp(l.set(Math.cos(na)*Lt,0,Math.sin(na)*Lt),Math.min(1,q*4)),Ke<.25?(C.pos.x+=(Pe-C.pos.x)*Math.min(1,q*3.5),C.pos.z+=($e-C.pos.z)*Math.min(1,q*3.5)):(C.pos.addScaledVector(C.vel,q),C.pos.x+=.5*b.x*q,C.pos.z+=.5*b.z*q);let ra=Ce+Math.min(.7,Ke*.6)+.06*Math.sin(V*3.1)*Math.min(1,Ke);C.pos.y+=(ra-C.pos.y)*Math.min(1,q*3),C.vel.lengthSq()>1e-4&&Ke>.12&&ee(C,Math.atan2(-C.vel.x,-C.vel.z),q*7),C.glide=0,C.calm=Math.max(C.calm,.5),E(C,q,.5);let Gt=Math.min(1,Ke*6);po=C.lift*Gt,vo=C.nod*Gt+.22*(1-Gt),oa=1-kn(.02,.25,Ke+Math.abs(Ce-C.pos.y)),Ke<.02&&Math.abs(Ce-C.pos.y)<.02&&(C.sat=.001,C.turn=C.yaw,C.shift=d(2,5))}let aa=kn(.12,0,Math.hypot(Pe-C.pos.x,$e-C.pos.z)+Math.abs(Ce-C.pos.y)),wn=I(Se,C.yaw);f.sit?.(C.id,C.perch&&de[4]?.root?de[4]:null,oa),f.pose(C.id,C.pos.x,C.pos.y+po,C.pos.z,C.yaw,aa*wn.lean+.03*Math.sin(V*1.3),aa*wn.pitch+(1-aa)*(.1+vo),C.open,ce,C.perch?aa*(.55+.45*Math.cos(C.open)):0)}let ae=.8,ee=(C,q,V)=>{C.yaw+=Math.atan2(Math.sin(q-C.yaw),Math.cos(q-C.yaw))*Math.min(1,V)},te=new K;function j(C){if(_||(_=!0,c.forEach(q=>{let V=k();V&&(q.pos.set(V.x,o(V.x,V.z)+.85,V.z),q.goal=k(V,2,8))})),a&&!M){c.forEach(q=>f.away(q.id));return}if(!a&&h>=z&&F(null)&&(z=h+10),!a&&h>=z){let q=c[Math.floor(s()*c.length)],V=k(v(4,9,.5),0,1.5);V&&(q.goal=V),z=h+d(30,70)}!a&&S.length&&!R&&h>=D&&G(),R&&!T(R)&&(W(),N(R.perch,1.15,11)||$(R)),c.forEach((q,V)=>{if(!q.goal)return;let ce=h+q.ph,de=q.perch,Se=!a||q===c[0]||T(q)?1:0;if(de){Z(q,C,ce,Se);return}g(q.pos.x,q.pos.z),f.sit?.(q.id,null);let Pe=l.set(q.goal.x-q.pos.x,0,q.goal.z-q.pos.z),Ce=Pe.length();Ce<.6&&(q.rest+=C,q.rest>d(.5,3)&&(q.goal=(F(q)?k(t.position,10,22):s()<.75?k(q.pos,2,7):k())||q.goal,q.rest=0)),(q.next-=C)<0&&(q.next=d(.25,1.3),q.kick=d(-1,1),q.up=d(-.1,.28)),(q.dnext=(q.dnext||0)-C)<0&&(q.dnext=d(1.5,5.5),q.dh=d(-.18,.3),q.spd=d(.72,1.25)),q.dhs=(q.dhs||0)+((q.dh||0)-(q.dhs||0))*Math.min(1,C*.9);let $e=Math.atan2(Pe.z,Pe.x)+(q.off>0?.3:1)*(.8*Math.sin(ce*.9)+.5*Math.sin(ce*2.3+V)+q.kick),gt=(Ce<.6?.35:1.1)*(q.spd||1)*(.8+.34*Math.max(0,q.s||0));q.vel.lerp(te.set(Math.cos($e)*gt+b.x,0,Math.sin($e)*gt+b.z),Math.min(1,C*3.6)),q.off=Math.max(0,q.off-C);{let Lt=q.pos.x-t.position.x,na=q.pos.y-t.position.y,ra=q.pos.z-t.position.z,Gt=Math.hypot(Lt,na,ra);if(Gt<ae&&Gt>.001){let Ka=(ae-Gt)/ae*3;q.vel.x+=Lt/Gt*Ka*C*4,q.vel.z+=ra/Gt*Ka*C*4,q.pos.y+=na/Gt*Ka*C*.6}}if(q.off>0)q.pos.addScaledVector(q.vel,C);else if(y(q.pos.x,q.pos.z)){let Lt=k();Lt&&(q.pos.set(Lt.x,o(Lt.x,Lt.z)+q.h,Lt.z),q.goal=k(Lt,2,8)||Lt)}else y(q.pos.x+q.vel.x*C,q.pos.z+q.vel.z*C)?(q.vel.multiplyScalar(-.6),q.goal=k(q.pos,2,7)||k()||q.goal):q.pos.addScaledVector(q.vel,C);y(q.goal.x,q.goal.z)&&(q.goal=k(q.pos,2,7)||k()||q.goal);let Ke=o(q.pos.x,q.pos.z);!(Ke>.1)&&q.goal&&(q.goal=k(q.pos,0,4)||k());let vo=Math.max(Ke,.02)+q.h+q.dhs+(q.up||0)-.22*q.sink,oa=vo-q.pos.y;q.s=-E(q,C,kn(-.15,.45,oa)),q.pos.y+=oa*Math.min(1,C*(q.glide?1.6:3.4));let aa=q.yaw;q.vel.lengthSq()>.001&&ee(q,Math.atan2(-(q.vel.x-b.x),-(q.vel.z-b.z)),C*9);let wn=Math.max(-.6,Math.min(.6,Math.atan2(Math.sin(q.yaw-aa),Math.cos(q.yaw-aa))/Math.max(C,.004)*.16));q.bank=(q.bank||0)+(wn-(q.bank||0))*Math.min(1,C*7),f.pose(q.id,q.pos.x,q.pos.y+q.lift,q.pos.z,q.yaw,q.bank+.06*Math.sin(ce*1.7),.12+q.nod+.25*Math.max(-.4,Math.min(.6,oa)),q.open,Se)})}let J=f.of(Da).map(C=>({id:C,pos:new K,yaw:0,from:new K,to:new K,t0:0,hold:0,was:new K(0,-99,0),vx:0,vz:0,old:0,bank:0,tip:0})),ne=null,Q=d(8,18);function re(){t.getWorldDirection(x);let C=Ll.filter(({at:[q,V]})=>{let ce=q-t.position.x,de=V-t.position.z,Se=Math.hypot(ce,de);return Se>2&&Se<24&&(ce*x.x+de*x.z)/Se>.3});if(C.length){let{at:[q,V]}=C[Math.floor(s()*C.length)];return new K(q,mr,V)}for(let q=0;q<24;q++){let V=v(3,16,1.1),ce=o(V.x,V.z);if(ce>-.25&&ce<.18)return V.y=Math.max(ce,mr),V}return null}function oe(C){let q=C||re();if(!q)return!1;let V=s()<.6?1:2;return ne={t0:h,dur:d(26,48),c:q,n:V},J.forEach((ce,de)=>{let Se=d(0,6.283);ce.to.set(q.x+d(-1,1),q.y+d(.9,1.4),q.z+d(-1,1)),ce.from.set(ce.to.x+7*Math.cos(Se),ce.to.y+1.2,ce.to.z+7*Math.sin(Se)),ce.t0=h,ce.dur=1.3,ce.hold=d(.6,2),ce.pos.copy(ce.from),ce.yaw=Math.atan2(ce.from.x-ce.to.x,ce.from.z-ce.to.z),ce.look=0,ce.was.y=-99,ce.vx=ce.vz=ce.bank=ce.tip=0,de>=V&&f.away(ce.id)}),!0}let Y=0,se=d(25,60);function pe(){let C=t.position;if(y(C.x,C.z)||(t.getWorldDirection(x),x.y=0,x.lengthSq()<1e-6))return!1;x.normalize();let q=s()<.5?-1:1,V=-x.z*q,ce=x.x*q,de=null;for(let $e=0;$e<8&&!de;$e++){let gt=new K(q*d(.22,.45),d(-.55,-.3),.5).unproject(t).sub(C).normalize().multiplyScalar(d(3.6,5)).add(C),Ke=o(gt.x,gt.z);Ke!=null&&!y(gt.x,gt.z)&&gt.y>Math.max(Ke,mr)+.4&&(de=gt)}if(!de)return!1;let Se=d(18,24),Pe=d(2,6),Ce=new K(C.x+x.x*Se+V*Pe,0,C.z+x.z*Se+ce*Pe);return Ce.y=Math.max(o(Ce.x,Ce.z)??mr,mr)+1.1,ne={t0:h,dur:d(7,10),c:de,n:1,call:Ce},J.forEach(($e,gt)=>{$e.to.copy(de),$e.from.copy(Ce),$e.t0=h,$e.dur=1.7,$e.hold=d(1.2,2),$e.pos.copy(Ce),$e.yaw=Math.atan2(Ce.x-de.x,Ce.z-de.z),$e.look=0,$e.was.y=-99,$e.vx=$e.vz=$e.bank=$e.tip=0,gt&&f.away($e.id)}),!0}let xe=0;function ue(){let C=Math.min(.1,Math.max(0,h-xe));if(xe=h,Zt.others?Y+=C:Y&&(Y=0,se=d(25,60)),!ne){if(!a&&Y>se&&(se=Y+d(120,240),pe()))return;!a&&h>=Q&&!oe()&&(Q=h+10);return}let q=h-ne.t0;if(ne.call?ne.back&&h>ne.back:q>ne.dur){ne=null,J.forEach(V=>f.away(V.id)),Q=h+d(14,40);return}J.forEach((V,ce)=>{if(ce>=ne.n)return;let de=(h-V.t0)/V.dur;if(de>=1&&h-V.t0>V.dur+V.hold){V.from.copy(V.pos);let Ke=ne.c;if(ne.call){let po=t.position;V.to.set(Ke.x+d(-.5,.5),Ke.y+d(-.12,.12),Ke.z+d(-.5,.5));let vo=V.to.distanceTo(po);vo<2.6&&V.to.sub(po).multiplyScalar(2.6/vo).add(po),q>ne.dur-2.4&&V.to.copy(ne.call)}else V.to.set(Ke.x+d(-2.2,2.2),0,Ke.z+d(-2.2,2.2)),V.to.y=Math.max(o(V.to.x,V.to.z),mr)+d(.85,1.5),q>ne.dur-2&&(V.to.y+=6);V.t0=h,V.dur=.24+.1*V.to.distanceTo(V.from),V.hold=s()<.3?d(.12,.4):d(.7,2.6),V.look=d(-1.1,1.1),ne.call&&V.to.equals(ne.call)&&(ne.back=h+V.dur)}let Se=1-Math.pow(1-Math.min(1,de),2.4),Pe=kn(1,1.6,de);V.pos.lerpVectors(V.from,V.to,Se),g(V.pos.x,V.pos.z);let Ce=h*(1.3+.23*ce)+ce*2.1;V.pos.x+=Pe*(.1*b.x+.05*Math.sin(Ce)),V.pos.z+=Pe*(.1*b.z+.05*Math.sin(Ce*.81+1)),V.pos.y+=Pe*(.035*Math.sin(Ce*1.37)+.008*Math.sin(h*11+ce));let $e=V.to.x-V.from.x,gt=V.to.z-V.from.z;if($e*$e+gt*gt>1e-6){let Ke=Math.atan2(-$e,-gt)+(de>1.35?V.look:0);V.yaw+=Math.atan2(Math.sin(Ke-V.yaw),Math.cos(Ke-V.yaw))*(1-Math.exp(-C*(de>1?5:14)))}if(C>1e-4){let Ke=1/C,po=(V.pos.x-V.was.x)*Ke,vo=(V.pos.z-V.was.z)*Ke,oa=Math.cos(V.yaw),aa=Math.sin(V.yaw),wn=(Gt,Ka)=>Math.max(-Ka,Math.min(Ka,Gt)),Lt=(po-V.vx)*Ke,na=(vo-V.vz)*Ke,ra=Math.min(1,C*11);if(V.was.y>-50){let Gt=-(Lt*aa+na*oa),Ka=Lt*oa-na*aa,Fx=Math.atan2(Math.sin(V.yaw-V.old),Math.cos(V.yaw-V.old))*Ke;V.tip+=(wn(-.02*Gt,.55)+.05*Math.sin(h*1.7+ce)*Pe-V.tip)*ra,V.bank+=(wn(-.022*Ka+.09*Fx,.75)+.1*Math.sin(h*2.1+ce)*Pe-V.bank)*ra}V.vx=po,V.vz=vo,V.old=V.yaw,V.was.copy(V.pos)}f.pose(V.id,V.pos.x,V.pos.y,V.pos.z,V.yaw,V.bank,V.tip,1,Math.max(0,Math.min(1,q/.25,ne.call?ne.back?(ne.back-h)/.8:1:(ne.dur-q)/.8)))})}let X=!1;function le(C){X=C}let ve=`
    vec2 q = (p - .5) * 2.; float saw = abs(fract(q.y * 7. + abs(q.x) * 1.5) - .5), rib = q.x - .10 * sin(q.y * 2.2), lit = step(0., rib);
    float d = abs(rib) / (.60 * (1. - q.y * q.y) * (1. - .25 * q.y) + .07 * saw + .001), stem = step(q.y, -.80) * (1. - smoothstep(.03, .03 + 2. * aa, abs(rib)));
    o.a = max((1. - smoothstep(1. - aa * 4., 1. + aa * 4., d)) * step(-.90, q.y), stem);
    float fine = 1. - smoothstep(.02, .10, aa), vein = max(1. - smoothstep(.02, .06, abs(rib)), .5 * (1. - smoothstep(.03, .10, abs(fract(q.y * 3.5 - abs(rib) * 1.6) - .5)))) * fine;
    float dry = step(1.15, d + .55 * sin(q.y * 9. + rib * 5.) * .5 + .4 * q.y);
    o.rgb = uColor * mix(vec3(.62, .66, .74), vec3(1.22, 1.16, .98), lit); o.rgb = mix(o.rgb, o.rgb * vec3(1.25, .72, .45), .8 * dry); o.rgb = mix(o.rgb, uColor * 1.5, .55 * vein);`,ze=Array.from({length:5},()=>{let C=N3(ve),q=new Le(new Co(.13,.21),C);return q.visible=!1,e.add(q),{l:q,m:C,st:null}}),me=d(60,180);function ke(C){let q=ze.find(Se=>!Se.st);if(!q)return;let V=d(0,Math.PI*2),ce=dr.r*Math.sqrt(s()),de=C||new K(dr.c.x+Math.cos(V)*ce,d(dr.y0,dr.y1),dr.c.z+Math.sin(V)*ce);q.st={t0:h,p0:de.clone(),fall:d(.55,.85),sway:d(.25,.5),per:d(1.3,2.2),ph:d(0,6),a:d(0,6.283),turn:d(-1.1,1.1),tilt:d(.7,1.15),drift:new Me(d(-.1,.12),d(-.12,.12)),gone:new Me,landed:-1,lie:new Ut},q.m.uniforms.uColor.value.set(s()<.6?"#7d9a3c":s()<.5?"#b7a640":"#a7863a"),q.l.visible=!0,q.l.position.copy(de)}let Re=0,De=new K,_e=new K(0,1,0),Te=new Ut,nt=new Ut().setFromAxisAngle(new K(1,0,0),-Math.PI/2);function Qe(){let C=Math.min(.1,Math.max(0,h-Re));Re=h,!a&&h>=me&&(t.position.distanceTo(dr.c)<70&&ke(),me=h+d(120,300)),ze.forEach(q=>{let V=q.st;if(!V)return;let ce=h-V.t0;if(V.landed<0){let de=V.p0.y-V.fall*ce;g(q.l.position.x,q.l.position.z),V.gone.x+=(V.drift.x+1.5*b.x)*C,V.gone.y+=(V.drift.y+1.5*b.z)*C;let Se=ce*6.283/V.per+V.ph,Pe=Math.sin(Se),Ce=kn(0,.8,ce),$e=Math.cos(V.a+.25*ce*V.turn),gt=Math.sin(V.a+.25*ce*V.turn),Ke=V.p0.x+V.gone.x+V.sway*Ce*Pe*$e,po=V.p0.z+V.gone.y+V.sway*Ce*Pe*gt,vo=o(Ke,po)+.03;de+=.45*V.sway*Ce*Pe*Pe,q.l.position.set(Ke,Math.max(de,vo),po),q.l.quaternion.setFromAxisAngle(De.set(-gt,0,$e),V.tilt*Ce*(Pe+.18*Math.sin(Se*2.7))).multiply(Te.setFromAxisAngle(_e,V.ph+V.turn*ce+.5*Pe)).multiply(nt),de<=vo&&(V.landed=h,V.lie.setFromAxisAngle(De,d(-.25,.25)).multiply(Te).multiply(nt))}else{let de=(h-V.landed)/6;q.l.quaternion.slerp(V.lie,1-Math.exp(-C*9)),q.m.uniforms.uAlpha.value=1-kn(.5,1,de),de>1&&(q.st=null,q.l.visible=!1,q.m.uniforms.uAlpha.value=1)}})}let Oe=null,Yt=null,St=null,zt=!1,lo=!1,Bo=!1,Ho=d(6,12),Zt={get flying(){return zt},get gulls(){return Oe},others:!1,day(C){Oe?.day(C)},lit(C){Zt.by=C,Oe?.lit(C)},by:null},gn=()=>{Yt||=Ne(()=>import("./island-gulls-VJEFHOK5.js"),"the gulls").then(({createIslandGulls:C})=>{Oe=C({scene:e,camera:t,phone:n,rand:s,...St}),Oe.lit(Zt.by)}).catch(C=>console.warn("the gulls did not load; none fly",C))};function ta(){if(!(!St||a&&!Bo)){if(!Oe){(lo||h>Ho-4)&&gn();return}!zt&&Oe.ready&&(lo||h>=Ho&&!X&&!Zt.others)&&(lo=!1,zt=!0,Oe.start(h)),!Oe.update(h,Zt.others)&&zt&&(zt=!1,Ho=h+d(25,50))}}for(let C of[f.mesh,f.wings])C.userData.soon=!0;let ja=null,Fs=null,Is=!1;function Vn(){let C=t.position,q=(!a||Is)&&!X&&C.x>0&&C.x<42&&C.y<9&&Math.abs(C.z)<21;q&&Cr(),ja?.update(h,q)}function Cr(){return Fs||=Ne(()=>import("./seeds-GWU4HUGW.js"),"the seeds").then(({createSeeds:C,SEEDS:q})=>{let V=sd(361),ce=[];for(let de=0;de<q[n?"light":"full"];de++){let Se=12+17*V(),Pe=15*V()-8,Ce=o(Se,Pe);Ce>.2&&ce.push(Se,Ce+.22,Pe)}return ce.length?(ja=C(ce,{wind:r,all:f.all}),ja.points.visible=!1,e.add(ja.points),ja.points):null}).catch(C=>(console.warn("no seeds fly",C),null))}function Fr(C){f.held||(f.clock.value=h%512,j(C),ue(),f.show())}function qs(C){a||(h+=C),Vn(),Fr(C),Qe(),ta()}function Gs(C,q){C==="seeds"?(Is=!0,Vn()):C==="butterflies"?u(q&&new K(...q)):C==="settle"?c.slice(0,1).forEach((V,ce)=>{let de=S.filter(Pe=>Pe[3]>1&&L([t.position.x,t.position.y,t.position.z],Pe)>1);q&&de.sort((Pe,Ce)=>L(Pe,q)-L(Ce,q));let Se=de.at((ce*5+3)%11);Se&&(M=!0,V.goal=new K(Se[0],Se[1],Se[2]),V.pos.set(Se[0],Se[1]+.012,Se[2]),V.yaw=ce*2.1,U(V,Se),V.sat=.001,V.stay=1e6,V.pos.y=Se[1])}):C==="dragonflies"?oe(q&&new K(...q)):C==="dragonvisit"?(ne=null,pe()):C==="leaf"?ke(q&&new K(...q)):C==="flock"?(lo=Bo=!0,ta()):C==="gull"&&(Bo=!0,gn(),Oe?.visit.now(h))}function tt(C){h+=C,Vn(),Fr(C),Qe(),ta()}return{update:qs,show:Gs,step:tt,sow:Cr,setQuiet:le,overPost(C){St=C},setKeepOut(C){y=(q,V)=>m(q,V)||C(q,V)},setPerches(C){S=C},insects:f,get t(){return h},parts:{flies:c,darters:J,leaves:ze,flock:Zt}}}var ld=`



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
`;function Ri(e,t){let[o,a]=t.transition,n=Math.max(0,Math.min(1,(e-o)/(a-o)));return e*(1-t.reduction*n*n*(3-2*n))}function B3(e,t,o){let a=o.originalGround,n=Math.max(0,Math.min(a.N-1,(e-a.x0)/a.cw-.5)),r=Math.max(0,Math.min(a.N-1,(t-a.z0)/a.ch-.5)),i=Math.min(a.N-2,Math.floor(n)),s=Math.min(a.N-2,Math.floor(r)),d=n-i,h=r-s,x=a.h[s*a.N+i],l=a.h[s*a.N+i+1],v=a.h[(s+1)*a.N+i],f=a.h[(s+1)*a.N+i+1];return(x+(l-x)*d)*(1-h)+(v+(f-v)*d)*h}function cd(e,t,o){if(e.userData.terrainProfile===o.version){console.info("terrain: baked profile "+o.version);return}e.updateMatrixWorld(!0);for(let[r,i]of Object.entries(o.offsets)){let s=e.getObjectByName(r);if(!s)throw Error("Missing grounded landmark: "+r);let d=new t.Vector3(0,i,0);if(s.parent){let h=s.parent.matrixWorld.clone().invert();d.applyMatrix3(new t.Matrix3().setFromMatrix4(h))}s.position.add(d)}e.updateMatrixWorld(!0);let a=e.getObjectByName("WEB_island");if(!a)throw Error("Missing island");let n=new t.Vector3;a.traverse(r=>{if(!r.isMesh)return;let i=r.material.name==="WEB_island_mat",s=r.matrixWorld.clone().invert(),d=r.geometry.attributes.position;for(let h=0;h<d.count;h++){if(n.fromBufferAttribute(d,h).applyMatrix4(r.matrixWorld),i)n.y=Ri(n.y,o);else{let x=B3(n.x,n.z,o);n.y+=Ri(x,o)-x}n.applyMatrix4(s),d.setXYZ(h,n.x,n.y,n.z)}d.needsUpdate=!0,i&&r.geometry.computeVertexNormals(),r.geometry.computeBoundingBox(),r.geometry.computeBoundingSphere()}),e.userData.terrainProfile=o.version}var Tl={_broot:0,_bmeta:3,_sroot:6,_smeta:9,_leaf_pivot:12,_leaf_axis:15,_leaf_seed:18},Al=new Map,Rl=(e,t)=>!!(e.attributes[t]||e.userData.treeRows&&t in Tl);function fd(e,t){let o=e.attributes[t],a=e.userData.treeRows;if(o)return o;if(!a||!(t in Tl))return null;let n=Tl[t],{rows:r,ids:i}=a,s=(d,h)=>r[i.getX(d)*20+n+h];return{count:i.count,getX:d=>s(d,0),getY:d=>s(d,1),getZ:d=>s(d,2)}}function ud(e,t,o){if(Al.get(t)?.rows!==o){let n=Math.ceil(o.length/4/1024),r=new Float32Array(1024*n*4);r.set(o);let i=new Io(r,1024,n,ya,$s);i.magFilter=i.minFilter=Wo,i.needsUpdate=!0,Al.set(t,{rows:o,uniforms:{uTreeTab:{value:i},uTreeTabW:{value:1024}}})}e.userData.treeTable=t,e.userData.treeRows={rows:o,ids:e.attributes._tree_id}}var Dl=e=>e.userData.treeRows?Al.get(e.userData.treeTable).uniforms:null;var Nl=[0,2,3,0,3,4,0,4,1,0,6,5,0,7,6,0,1,7],H3=[0,3,4,0,4,1,0,7,6,0,1,7],W3=[0,3,1,0,1,6],Bl=.72,da=[Nl,H3,W3],Ba=Nl.length,md=Ba/3;function dd(e,t){let o=0,a=e.length*md;for(;o<a;){let n=o+a>>1;e[n/md|0]>t?a=n:o=n+1}return o*3}function hd(e,t,o){let a=e.index.array,n=a.length/Ba;if(!n||n>65536||!Number.isInteger(n))return null;let r=new Uint32Array(n),i=new Float32Array(n);for(let c=0;c<n;c++){let b=c*Ba,g=a[b];for(let p=1;p<Ba;p++)if(a[b+p]!==g+Nl[p])return null;let E=Math.min(4095,Math.max(0,t(g)*4096|0));r[c]=E<<16|c}r.sort();for(let c=0;c<n;c++)i[c]=t(a[(r[c]&65535)*Ba]);let s=dd(i,o),d=s/Ba,h=[],x=0,l=Math.ceil(d*Bl),v=c=>c===2?l:d;da.forEach((c,b)=>{h.push(x),x+=v(b)*c.length});let f=new a.constructor(x);for(let c=0;c<d;c++){let b=a[(r[c]&65535)*Ba];da.forEach((g,E)=>{if(c<v(E))for(let p=0;p<g.length;p++)f[h[E]+c*g.length+p]=b+g[p]})}return e.setIndex(new e.index.constructor(f,1)),{split:s,seeds:i,at:h,lasts:l}}function Hl(e,{split:t,seeds:o,at:a,lasts:n},r,i,s){let d=dd(o,r)/Ba,h=s?2:Math.min(2,Math.floor(i)),x=da[h].length,l=h<2&&d*Ba===t?Math.floor(d*(i-h)):0;h===2?e.setDrawRange(a[2],Math.min(d,n)*x):e.setDrawRange(a[h]+l*x,(d-l)*x+(l?Math.min(l,h===1?n:l)*da[h+1].length:0))}var{sin:zn,cos:Di,min:Bi,max:pr,abs:Ol,hypot:Hi,PI:pd,exp:P3,log:m6,floor:vd,round:os}=Math,Wi=(e,t=0,o=1)=>Bi(o,pr(t,e)),Ha=(e,t,o)=>e+(t-e)*o,Wl=1/2048,Pl=[[7,9],[6,8],[6,8]],xd=[.165,.285],O3=e=>()=>{e=e+1831565813|0;let t=Math.imul(e^e>>>15,1|e);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296},as=(e,t)=>[e[1]*t[2]-e[2]*t[1],e[2]*t[0]-e[0]*t[2],e[0]*t[1]-e[1]*t[0]],ns=(e,t)=>e[0]*t[0]+e[1]*t[1]+e[2]*t[2],to=e=>{let t=Hi(e[0],e[1],e[2])||1;return[e[0]/t,e[1]/t,e[2]/t]};function gd(e,t){let o=new DataView(t).getUint32(0,!0),a=JSON.parse(new TextDecoder().decode(new Uint8Array(t,4,o))),n=new Uint8Array(a.points*8),r=new Uint8Array(a.chains*8);e.decodeVertexBuffer(n,a.points,8,new Uint8Array(t,4+o,a.a)),e.decodeVertexBuffer(r,a.chains,8,new Uint8Array(t,4+o+a.a,a.b));let i=new Int16Array(n.buffer),s=new Uint16Array(r.buffer),d=[],h=0;for(let x=0;x<a.chains;x++){let l=[];for(let v=0;v<s[x*4];v++,h++)l.push([i[h*4]*Wl+Sa[0]+1.5,i[h*4+1]*Wl+Sa[1]+9,i[h*4+2]*Wl+Sa[2],.001*P3(i[h*4+3]/4096)]);d.push({P:l,row:s[x*4+1],leafy:s[x*4+2]>0,hand:s[x*4+2]-1,lobe:s[x*4+3]})}return{lobes:a.lobes,rows:a.rows,chains:d}}var hr=to([.84,.242,.485]);function C3(e,t,o,a,n){let r=O3(a*7919+17),i=e.P,s=i.length,d=i[s-1],h=f=>{let c=Bi(f*(s-1),s-1.001),b=vd(c);return[0,1,2].map(g=>Ha(i[b][g],i[b+1][g],c-b))},x=r()<.5?1:-1,l=to([(d[0]-t[0])/t[3]**2,(d[1]-t[1])/t[4]**2,(d[2]-t[2])/t[5]**2]),v=Ha(.82,1.18,r());for(let f=0;f<3;f++){let c=f>0,b=Pl[f][0]+vd(r()*(Pl[f][1]-Pl[f][0]+1)),g=c?Ha(.16,.44,r())+.3*(f-1):.3,E=h(g),p=c?E:h(.7),S=c?d:h(1),w=to([0,1,2].map(R=>(p[R]-o[R])/o[3])),m=to([0,1,2].map(R=>w[R]*.7+l[R]*.7)),y=to([0,1,2].map(R=>m[R]+hr[R]*.22+(R===1?.42:0)+(r()-.5)*.5)),k=to([0,1,2].map(R=>S[R]-E[R])),_=[0,1,2].map(R=>k[R]*(c?.35:1)+m[R]*.25+(R===1?-.42:0)+(R===0?.16:0)),z=(R=>{let A=ns(R,y);return to(R.map((D,N)=>D-y[N]*A))})(_),u=as(y,z),L=c?to(z.map((R,A)=>R*.55+u[A]*x*(f===1?.85:-.85))):z,T=as(y,L);for(let R=0;R<b;R++){let A=R===b-1,D=R/(b-1),N=A?0:R%2?1:-1,O=c?(D-.5)*2.1:N*Ha(1.02,.52,D),W=c?E.map((I,Z)=>I+L[Z]*.035*r()):h(Ha(g,1,D)),P=(r()-.5)*.75,F=Di(O+(r()-.5)*.26),U=zn(O+(r()-.5)*.26),$=to([0,1,2].map(I=>L[I]*F+T[I]*U+y[I]*(.04+.1*r())+(I===1?-.16:0))),G=[0,1,2].map(I=>y[I]-T[I]*(N*.12+P)+(r()-.5)*.22),H=ns(G,$),B=to(G.map((I,Z)=>I-$[Z]*H));n({at:W,axis:$,normal:B,long:Ha(xd[0],xd[1],r())*v*(A?1.15:1-.16*Ol(D-.45)),wide:Ha(.28,.37,r()),seed:r(),bend:Ha(.15,.6,r()),fold:Ha(.06,.26,r()),out:m,mid:p})}}}var Ni=to([hr[0],hr[1]+.75,hr[2]]),F3=(e,t)=>{let o=9;for(let a of t)o=Bi(o,Hi((e[0]-a[0])/a[3],(e[1]-a[1])/a[4],(e[2]-a[2])/a[5]));return Wi((.9-o)/.34)},I3=(e,t,o)=>{let a=[(e[0]-t[0])/t[3],(e[1]-t[1])/t[4],(e[2]-t[2])/t[5]],n=o?[0,1,2].map(r=>(e[r]-o[r])/o[3]):[0,0,0];return Wi(ns(a,Ni)*.85+ns(n,Ni)*.72,-1,1)},Cl=to([-.7,.7,-.1]),q3=(e,t)=>Wi(ns([0,1,2].map(o=>(e[o]-t[o])/t[o+3]),Cl),-1,1),G3=(e,t)=>os((t*.5+.5)*255)*4+e,Wa={along:[0,1,.12,.4,.74,.12,.4,.74,.04,.25,.58,.88,.04,.25,.58,.88],across:[0,0,-.62,-1,-.64,.62,1,.64,-.36,-.9,-.9,-.36,.36,.9,.9,.36]};function U3(e,t){let o=[];for(let a of e)if(a.leafy){let n=o[a.hand]||={s:[0,0,0],n:0,tips:[],lobe:t[a.lobe]},r=a.P.at(-1);for(let i=0;i<3;i++)n.s[i]+=r[i];n.n++,n.tips.push(r)}return o.map(a=>{let n=a.s.map(d=>d/a.n),r=a.lobe,i=to([0,1,2].map(d=>(n[d]-r[d])/r[d+3]**2)),s=.3;for(let d of a.tips)s=pr(s,Hi(d[0]-n[0],d[1]-n[1],d[2]-n[2]));return[...n.map((d,h)=>d-i[h]*.22*s-(h===1?.06:0)),s+.06]})}function $3({chains:e,lobes:t,rows:o},a=1){let n=[],r=U3(e,t);e.forEach((b,g)=>{b.leafy&&C3(b,t[b.lobe],r[b.hand],g,E=>{E.seed<=a&&n.push({...E,row:b.row,lobe:t[b.lobe],hand:r[b.hand]})})});let i=n.length,s=da[0],d=Wa.along.length,h=new Float32Array(i*d*3),x=new Int8Array(i*d*4),l=new Uint16Array(i*d*2),v=new Uint16Array(i*d),f=new Uint32Array(i*s.length),c=new Float32Array((o.length+i)*20);return o.forEach((b,g)=>c.set(b,g*20)),n.forEach((b,g)=>{let{at:E,axis:p,normal:S,long:w,wide:m,bend:y,fold:k}=b,_=as(p,S),M=o.length+g,z=M*20,u=F3(b.mid,t);c.set(o[b.row],z),c.set(E,z+12),c.set(p,z+15),c[z+18]=b.seed,c[z+19]=G3(pr(-1,I3(b.mid,b.lobe,b.hand)-.95*u),pr(-1,q3(b.mid,b.lobe)-.55*u));for(let L=0;L<d;L++){let T=g*d+L,R=Wa.along[L],A=Wa.across[L],D=y*R,N=Di(D),O=zn(D),W=w*m*Ol(A),P=Math.sign(A);for(let F=0;F<3;F++)h[T*3+F]=E[F]+w*R*(p[F]*N-S[F]*O*.55)+_[F]*P*W*Di(k)+S[F]*W*zn(k),x[T*4+F]=os(Wi((S[F]*N+p[F]*O)*.94-_[F]*P*zn(k),-1,1)*127);l[T*2]=os((A*.5+.5)*65535),l[T*2+1]=os(R*65535),v[T]=M}for(let L=0;L<s.length;L++)f[g*s.length+L]=g*d+s[L]}),{n:i,position:h,normal:x,uv:l,id:v,index:f,table:c}}function V3({chains:e},t=!1){let o=[],a=[],n=[],r=[],i=[],s=[],d=[],h=[],x=0;for(let l of e){let v=l.P[0][3],f=t?v>.1?9:v>.045?6:v>.016?4:3:v>.1?14:v>.045?9:v>.016?6:3,c=t&&l.leafy?[l.P[0],l.P.at(-1)]:l.P,b=c.length,g=null,E=0;for(let p=0;p<b;p++){let S=c[pr(0,p-1)],w=c[Bi(b-1,p+1)],m=to([w[0]-S[0],w[1]-S[1],w[2]-S[2]]);g||(g=Ol(m[1])<.9?[0,1,0]:[1,0,0]);let y=to(as(m,g)),k=as(y,m);g=k,p&&(E+=Hi(c[p][0]-c[p-1][0],c[p][1]-c[p-1][1],c[p][2]-c[p-1][2]));for(let _=0;_<=f;_++){let M=_/f*2*pd,z=Di(M),u=zn(M),L=c[p][3]*(v>.045?1+.07*zn(3*M+E*1.7)+.05*zn(5*M-E*2.3):1);for(let T=0;T<3;T++){let R=y[T]*z+k[T]*u;o.push(c[p][T]+R*L),a.push(os(R*127))}a.push(0),n.push(_/f*2*pd*pr(.05,v)*.97,E*.16),r.push(l.row),i.push(c[p][3]),s.push(36+z*v,9.6+E*1.05+l.row*1.3,u*v)}if(p)for(let _=0;_<f;_++){let M=x+(p-1)*(f+1)+_,z=M+f+1,u=[M,M+1,z,z,M+1,z+1];d.push(...u),v>.02&&h.push(...u)}}x+=b*(f+1)}return{position:Float32Array.from(o),normal:Int8Array.from(a),uv:Float32Array.from(n),id:Uint16Array.from(r),girth:Float32Array.from(i),grain:Float32Array.from(s),near:Uint32Array.from(d),far:Uint32Array.from(h)}}function wd(e,{keep:t,phone:o}){let a=$3(e,t),n=V3(e,o),r=new Xe,i=new Xe,s=(d,h,x,l,v=!1)=>d.setAttribute(h,new ye(x,l,v));s(r,"position",n.position,3),s(r,"normal",n.normal,4,!0),s(r,"uv",n.uv,2),s(r,"_tree_id",n.id,1),s(r,"_girth",n.girth,1),s(r,"color",Uint8Array.from({length:n.girth.length*4},(d,h)=>h%4===3?255:cu[h%4]*255*fu(n.position[(h>>2)*3+1])),4,!0),s(r,"_grain",n.grain,3),r.setIndex(new ye(n.near,1)),s(i,"position",a.position,3),s(i,"normal",a.normal,4,!0),s(i,"uv",a.uv,2,!0),s(i,"_tree_id",a.id,1),i.setIndex(new ye(a.index,1));for(let d of[r,i])ud(d,"crown",a.table),d.computeBoundingBox(),d.computeBoundingSphere();return{wood:r,leaf:i,far:new ye(n.far,1),box:new rt(new K(...Sa)).union(r.boundingBox).union(i.boundingBox),leaves:a.n}}var Fl=e=>`vec3(${e.map(t=>t.toFixed(4))})`,vr={full:-.015,phone:-.05,view:-.1},j3=[[.1,10.1,.62],[1.2,9.05,.6],[1.75,10.3,.56],[-.8,9.15,.56],[.85,8,.56]],Il=`float crownPatch(vec3 p){ return clamp(.5+.30*sin(1.15*p.x+.70*p.y+1.3*sin(.80*p.z+.50*p.y))+.30*sin(1.40*p.z-.90*p.y+1.1*sin(.90*p.x+2.)),0.,1.); }
`,yd=Il+`
float crownTurn=0.; vec2 crownFrom=vec2(.8665,.4992);
float crownUnderSun(vec3 sun,float clump,float sky){
  crownTurn=1.-smoothstep(.20,.90,dot(sun,${Fl(hr)})); crownFrom=normalize(sun.xz+vec2(1e-4,0.)); if(crownTurn<=0.) return clump;
  vec3 key=normalize(sun+vec3(0.,.75,0.)); vec2 by=vec2(dot(key,${Fl(Ni)}),dot(key,${Fl(Cl)}));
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
  ${j3.map(([e,t,o])=>`{ vec2 q=(at-vec2(${e.toFixed(2)},${t.toFixed(2)}))/${o.toFixed(2)}; q=vec2(.82*q.x-.57*q.y,1.5*(.57*q.x+.82*q.y)); best=min(best,dot(q,q)); }`).join(`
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
`,bd=`
vec3 crownTone(vec3 belly,float lit,float patch_){

  vec3 c=mix(mix(vec3(.0050,.0135,.0095),belly,smoothstep(-.90,-.66,lit)),mix(vec3(.050,.106,.043),vec3(.096,.116,.026),smoothstep(-.24,-.10,lit)),smoothstep(-.38,-.24,lit));
  c=mix(c,vec3(.268,.290,.044),smoothstep(-.02,.12,lit));

  float high=lit+.30*(patch_-.5);
  c=mix(c,vec3(.322,.376,.054),smoothstep(.34,.44,high)); c=mix(c,vec3(.462,.444,.060),smoothstep(.70,.80,high)); c=mix(c,vec3(.575,.540,.110),smoothstep(1.02,1.14,high));
  return c*mix(vec3(1.),mix(vec3(.80,.98,1.10),vec3(1.10,1.,.90),patch_),smoothstep(-.10,.20,lit));
}
`;var xr=[2,0,8,3,2,9,4,3,10,1,4,11,0,5,12,5,6,13,6,7,14,7,1,15],_d=4.5,Sd=2600,Pi=xr.reduce((e,t,o)=>{if(o%3||o>=12)return e;let[a,n,r]=xr.slice(o,o+3),i=s=>((s[a]+s[n])/2/s[r]).toFixed(4);return e.push(`${i(Wa.across)},${i(Wa.along)}`),e},[]);function K3(e,t,o,a){let n=e.length/3,r=[],i=new Uint32Array(33),s=o,d=h=>{let x=e[h*3]-t.x,l=e[h*3+1]-t.y,v=e[h*3+2]-t.z;return x*x+l*l+v*v};for(let h=0;h<n;h++){let x=Math.sqrt(d(h))/o;x<1&&i[Math.floor(x*32)+1]++}for(let h=1,x=0;h<33;h++){if(x+i[h]>a){s=o*(h-1+(a-x)/i[h])/32;break}x+=i[h]}for(let h=0;h<n&&r.length<a;h++)d(h)<s*s&&r.push(h);return r.reach=s,r}var ql={value:0},Ed=`uniform float uLeafRim;
vec3 leafRim(int id,vec3 p,vec3 at,vec3 axis){
  int c=id&15; if(c<8) return p;
  c&=3; vec2 k=c==0?vec2(${Pi[0]}):c==1?vec2(${Pi[1]}):c==2?vec2(${Pi[2]}):vec2(${Pi[3]});
  k=mix(k,vec2(1.),1.-smoothstep(.6,1.,distance(at,cameraPosition)/max(uLeafRim,.01)));
  vec3 v=p-at, a=axis*dot(v,axis); return at+a*k.y+(v-a)*k.x;
}
`;function Md(e,t=ql){let o=e.geometry,a=Wa.along.length,{rows:n,ids:r}=o.userData.treeRows,i=r.count/a,s=new Float32Array(i*3);for(let c=0;c<i;c++){let b=r.getX(c*a)*20+12;for(let g=0;g<3;g++)s[c*3+g]=n[b+g]}let d=new Xe,h=new ye(new Uint32Array(Sd*xr.length),1);Object.assign(d.attributes,o.attributes),d.userData={...o.userData,dynamic:!0},d.setIndex(h),d.boundingSphere=o.boundingSphere,d.boundingBox=o.boundingBox,d.setDrawRange(0,0);let x=new Le(d,e.material),l=new K,v=new K(1e6,0,0);x.name="leaf rims",x.visible=!1,x.castShadow=!1,x.receiveShadow=e.receiveShadow,x.renderOrder=e.renderOrder,e.add(x);let f=0;return{mesh:x,update(c){if(e.worldToLocal(l.copy(c.position)),l.distanceTo(d.boundingSphere.center)>d.boundingSphere.radius+_d){x.visible=!1,v.x=1e6,t.value=0;return}let b=v.x===1e6;if(l.distanceToSquared(v)<.04){t.value+=(f-t.value)*(f<t.value?1:.1);return}v.copy(l);let g=K3(s,l,_d,Sd),E=h.array,p=0;for(let S of g)for(let w of xr)E[p++]=S*a+w;f=g.reach-.2,t.value=b?f:Math.min(f,t.value+.1*Math.max(0,f-t.value)),d.setDrawRange(0,p),x.visible=p>0,h.clearUpdateRanges(),h.addUpdateRange(0,p),h.needsUpdate=!0}}}var rs=e=>{let t=String(+e.toFixed(4));return t.includes(".")?t:t+"."},ss={from:.1,leaves:.78,light:.7,first:.18};var w6=[[-.37,.78,.5],[-1.12,.98,.48],[-.72,.78,.44]].map(([e,t,o])=>[Math.cos(t)*Math.cos(e),Math.sin(t),Math.cos(t)*Math.sin(e),o]),kd=`float inUnder(){ float hem=8.1-cameraPosition.y; return smoothstep(.10,.21,hem/length(vec3(cameraPosition.x-30.2,hem,cameraPosition.z+3.))); }
`,zd=kd+`
float leafUnder(vec3 at){
  float steep=smoothstep(${rs(ss.from)},${rs(ss.leaves)},normalize(at-cameraPosition).y)*inUnder();
  return 1.-.24*steep*(1.-smoothstep(7.5,8.9,at.y));
}
`,Ld=`float crownThrough(float thin,float shell,float clump,float sky,float stroke,float r2){ return clamp(.50*thin+.34*shell+.26*clump+.14*sky+.80*(stroke-.5)+.07*(r2-.5)-.02,0.,1.); }
`,Td=kd+`
vec3 crownUnder(vec3 col,float value,float up,float through_,float r1,float r2){
  float in_=inUnder(), steep=smoothstep(${rs(ss.from)},${rs(ss.light)},up)*in_;
  vec3 lit=mix(vec3(.0085,.0260,.0165),mix(vec3(.040,.104,.040),vec3(.092,.126,.022),smoothstep(.36,.42,through_)),smoothstep(.22,.30,through_)); lit=mix(lit,vec3(.262,.318,.046),smoothstep(.46,.60,through_))*(.90+.20*r1);
  col=mix(col,max(col,lit),mix(${rs(ss.first)}*in_,1.,steep)*(1.-smoothstep(.30,.70,value)));
  return mix(col,vec3(.285,.360,.052)*(.86+.28*r2),.88*steep*smoothstep(.42,.80,value));
}
`;var Pa={gold:[[26,72,84],[96,150,60],[200,208,76],[228,210,116]],through:[[196,204,54],[236,206,66]],dusk:[[40,62,92],[50,106,108],[150,104,132]]},Oi={through:[[40,102,34],[146,176,46]],gold:[142,176,48],cool:[40,96,78]},gr={shade:[30,84,74],middle:[92,160,66],lit:[208,214,84],much:[.6,.55],lift:.14},Vt=e=>{let t=e.map(a=>((a/255+.055)/1.055)**2.4),o=.2126*t[0]+.7152*t[1]+.0722*t[2];return`vec3(${t.map(a=>(a/o).toFixed(4))})`},Ad=`varying vec4 vLeafShade, vLeafThrough, vLeafOwn, vLeafLie;
`,X3=`uniform vec3 uCanopyC[6]; uniform vec3 uCanopyR[6]; uniform vec3 uCanopyRight; uniform vec3 uCanopyDepth;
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
`,Gl="near=1.-smoothstep(14.,56.,away)",Y3=e=>typeof e=="number"?e.toFixed(3):e,Ul=(e,t)=>`{
  vec3 at=_leaf_pivot, turned=inverseTransformDirection(normalize(transformedNormal),viewMatrix);
  vec3 sunDir=normalize(mix(vec3(.840,.242,.485),uOilSun,uOilLive)), key=normalize(sunDir+vec3(0.,.6,0.)), way=normalize(at-cameraPosition);
  float seed=_leaf_seed, r1=fract(seed*13.37), r2=fract(seed*47.11+.31), away=distance(at,cameraPosition), ${Gl}, against=smoothstep(.30,.88,dot(way,sunDir));

  float both=treeRow(4).w, step_=floor((both+2.)*.25), clump=both-4.*step_, sky=step_/127.5-1.;
  clump=crownUnderSun(sunDir,clump,sky);

  float side=dot(normalize(at-vec3(uTreeC.x,uTreeBase+.72*uTreeH,uTreeC.y)),normalize(sunDir+vec3(0.,.8,0.)));
  float shell=1.,fine=0.,back=0.,skin=0.,skyFace=smoothstep(-.57,.63,turned.y); vec4 paint=textureLod(uGardenBrush,vec2(at.x+.48*at.z,at.y-.31*at.z)*.24,1.);
  if(near>0.||against>0.) shell=pow(canopyTransmission(at,sunDir),.7);
  if(near>0.) {
    float facing=clamp(dot(turned,key)*.5+.5,0.,1.);
    fine=near*(.40*(facing-.5)+.24*(shell-.5)+.12*(skyFace-.5)+.10*(paint.r-.5)+.07*(r1-.5)+.13*smoothstep(.20,.62,way.y)+(${Y3(e)})+(.26*near*near-.10)*crownTurn);
    back=near*smoothstep(.02,.50,dot(turned,way)); skin=canopySkin(at)*skyFace*skyFace*(.3+1.4*r1);
  }
  vLeafShade=vec4(crownBelly(at,side,clump,sky,r2),crownLit(at,side,clump,r2,fine));
  float thin=way.y>-.2||against>0.?crownThin(at,way):0.;
  vLeafThrough=vec4(near>0.&&way.y>-.2?min(crownThrough(thin,shell,clump,sky,paint.r,r2),1.-.58*crownHold(at)):0.,way.y,clamp(smoothstep(-.10,1.02,thin)+.42*(paint.r-.5)+.30*(r2-.5)+.36*clump,0.,1.),against);
  vLeafOwn=vec4(uv.x*2.-1.,uv.y,.5+seed+2.*crownFound(at,r1)+4.*floor(crownPatch(at)*15.99),treeGust(at,0.));
  vLeafLie=vec4(back,near,skin,1.);
${t?`  if(away<80.) vLeafLie.w=pointShadeFast(vShCoord.xyz/vShCoord.w);      // (past it the painting has it)
`:""}}
`,Z3=e=>`{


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


  if(uLeafGold>0.) { vec3 gold=mix(mix(${Vt(Pa.gold[0])},${Vt(Pa.gold[1])},smoothstep(.04,.12,level)),${Vt(Pa.gold[2])},smoothstep(.13,.26,level)); gold=mix(gold,${Vt(Pa.gold[3])},smoothstep(.30,.48,level)); col=mix(col,level*gold*(1.+.10*smoothstep(.12,.30,level)),uLeafGold*.85); }


  if(uLeafGold>0.&&vLeafThrough.w>0.) { float thin_=vLeafThrough.z; col=mix(col,level*mix(${Vt(Pa.through[0])},${Vt(Pa.through[1])},smoothstep(.55,.95,thin_))*(1.+.30*smoothstep(.45,.95,thin_)),uLeafGold*vLeafThrough.w*smoothstep(.10,.24,level)*smoothstep(.25,.70,thin_)*.85); }

  if(uLeafDusk>0.) { float dl=.008+.94*level; vec3 blue=mix(${Vt(Pa.dusk[0])},${Vt(Pa.dusk[1])},smoothstep(.02,.10,level)); blue=mix(blue,${Vt(Pa.dusk[2])},.35*step(.89,r1)*smoothstep(.05,.14,level)); col=mix(col,dl*blue,uLeafDusk*.92); }

  if(uLeafDay>0.) { float l=dot(col,vec3(.2126,.7152,.0722)); vec3 film=mix(mix(${Vt(gr.shade)},${Vt(gr.middle)},smoothstep(.055,.13,l)),${Vt(gr.lit)},smoothstep(.16,.30,l)); col=mix(col,l*film,uLeafDay*mix(${gr.much[0].toFixed(2)},${gr.much[1].toFixed(2)},smoothstep(.07,.20,l)))*(1.+${gr.lift.toFixed(2)}*uLeafDay*smoothstep(.10,.28,l)); }


  float up_=smoothstep(.25,.55,vLeafThrough.y)*max(uLeafDay,uLeafGold);
  if(up_>0.) { float l=dot(col,vec3(.2126,.7152,.0722)), stack=1.-vLeafThrough.z; vec3 clear=mix(${Vt(Oi.through[1])},${Vt(Oi.gold)},uLeafGold);
    vec3 through=mix(${Vt(Oi.through[0])},clear,smoothstep(.08,.22,l))*l*(1.-.24*smoothstep(.18,.40,l))*(1.-.36*stack*smoothstep(.06,.16,l))*(1.-.34*line-.20*veins);
    col=mix(col,mix(${Vt(Oi.cool)}*l*1.06,through,smoothstep(.05,.13,l)),up_*mix(.88,.60,uLeafGold)); }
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
`,wr={value:{x:0,y:0}},Q3="{ const float B_[16]=float[16](0.,8.,2.,10.,12.,4.,14.,6.,3.,11.,1.,9.,15.,7.,13.,5.); ivec2 p_=ivec2(gl_FragCoord.xy)&3; float n_=(B_[p_.y*4+p_.x]+.5)/16.; if(uLeafSwap.y>.5?n_>=uLeafSwap.x:n_<uLeafSwap.x) discard; }";function Rd(e,{volume:t,sun:o,live:a,points:n,read:r,asked:i}){Object.assign(e.uniforms,{uLeafSwap:wr,uLeafRim:ql,uLeafDusk:Wt,uLeafHour:ca,uLeafGold:ai,uLeafDay:oi,uOilSun:o,uOilLive:a,uCanopyC:t.centers,uCanopyR:t.radii,uCanopyRight:t.right,uCanopyDepth:t.depth}),e.vertexShader=(n?`#define SHADE_AT_POINTS
`:"")+`uniform vec3 uOilSun; uniform float uOilLive; uniform sampler2D uGardenBrush;
`+Ad+X3+yd+zd+Ld+Ed+(n?i:"")+e.vertexShader.replace("1.06 * uLeafScale *",()=>"1.06 * uLeafScale * leafUnder(_leaf_pivot) *").replace("(wpos-_leaf_pivot)",()=>"(leafRim(gl_VertexID,wpos,_leaf_pivot,_leaf_axis)-_leaf_pivot)").replace("#include <project_vertex>",()=>Ul(n?vr.phone:vr.full,n)+`
#include <project_vertex>`),e.fragmentShader=(n?"":`#define LEAF_NEAR
`)+`uniform float uLeafDusk, uLeafGold, uLeafDay, uLeafHour;
`+(n?`uniform vec2 uLeafSwap;
`:"")+(n?"":r)+Ad+bd+Td+e.fragmentShader.replace("#include <clipping_planes_fragment>",()=>`#include <clipping_planes_fragment>
`+(n?Q3:"")).replace("#include <opaque_fragment>",()=>Z3(n)+`
#include <opaque_fragment>`)}var oo=512,J3={oak:{ground:"92,79,70",tones:["52,42,36","72,60,52","92,79,70","116,101,89","134,117,103","106,95,92","120,95,72"],knots:[[104,98,15],[432,268,12],[72,384,10]],cracks:[[330,44,300],[390,118,190],[250,168,250],[110,282,240],[330,414,260]]},timber:{ground:"165,140,101",tones:["138,117,83","153,130,93","165,140,101","173,147,107","157,136,99","180,153,112","146,127,92"],knots:[],cracks:[],worn:46,bare:["212,168,121","198,156,112","224,184,138","118,96,68"]}},e5=[[150,150,330,7,15,.3],[560,90,250,2,4.5,.42],[1700,40,170,.6,1.5,.55]],Dd=e=>e-oo*Math.round(e/oo);function t5(e,t){let{ground:o,tones:a,knots:n,cracks:r,worn:i=0,bare:s}=J3[t],d=756,h=()=>(d=Math.imul(d,1664525)+1013904223>>>0)/4294967296,x=(f,c)=>f+(c-f)*h(),l=(f,c)=>{let b=c;for(let[g,E,p]of n){let S=Dd(f-g)/(p*3.4),w=Dd(c-E);b+=Math.sign(w||1)*p*1.05*Math.exp(-S*S)*Math.exp(-Math.abs(w)/(p*1.7))}return b},v=(f,c,b)=>{for(let g of[-oo,0,oo])for(let E of[-oo,0,oo])if(!(f.every(([p,S])=>p+g<-20||S+E<-20)||f.every(([p])=>p+g>oo+20)||f.every(([,p])=>p+E>oo+20))){e.beginPath(),f.forEach(([p,S],w)=>e.lineTo(p+g,S+E-c(w)/2));for(let p=f.length-1;p>=0;p--)e.lineTo(f[p][0]+g,f[p][1]+E+c(p)/2*b);e.fill()}};e.fillStyle=`rgb(${o})`,e.fillRect(0,0,oo,oo);for(let[f,c,b,g,E,p]of e5)for(let S=0;S<f;S++){let w=h()*oo,m=h()*oo,y=x(c,b),k=x(g,E),_=(h()-.5)*5,M=9;e.fillStyle=`rgba(${a[Math.floor(h()*a.length)]},${(p*x(.55,1)).toFixed(2)})`,v(Array.from({length:M+1},(z,u)=>{let L=w+(u/M-.5)*y;return[L,l(L,m+_*(u/M-.5))]}),z=>k*Math.sin(Math.PI*(.06+.88*z/M))**.6,1)}for(let f=0;f<i;f++){let c=h()*oo,b=h()*oo,g=x(40,120),E=x(3,14);for(let p=0;p<26;p++){let S=h()+h()-1,w=h()+h()-1,m=x(10,62)*(1-.5*Math.abs(w)),y=x(.5,1.7),k=c+S*g,_=b+w*E;e.fillStyle=`rgba(${s[Math.floor(h()*s.length)]},${x(.35,.8).toFixed(2)})`,v(Array.from({length:6},(M,z)=>[k+(z/5-.5)*m,_+(h()-.5)*.7]),M=>y*Math.sin(Math.PI*(.08+.84*M/5)),1)}}for(let[f,c,b]of n)for(let g=5;g>0;g--)e.fillStyle=g>1?"rgba(52,41,35,.26)":"rgba(38,30,26,.6)",e.beginPath(),e.ellipse(f+g*.4,c,b*g*.22,b*g*.135,.06,0,7),e.fill();e.fillStyle="rgba(34,27,24,.86)";for(let[f,c,b]of r){let g=0,E=26,p=Array.from({length:E+1},(w,m)=>{let y=f+(m/E-.5)*b;return h()<.34&&(g+=(h()-.5)*3.4),[y,l(y,c+g+(m/E-.5)*9)]}),S=p.map((w,m)=>Math.max(.35,Math.sin(Math.PI*m/E)*x(.8,2.5)));v(p,w=>S[w],1)}}var $l={};function Nd(e){if($l[e])return $l[e];let t=document.createElement("canvas");t.width=t.height=oo,t5(t.getContext("2d"),e);let o=$l[e]=new i1(t);return o.name="painted "+e,o.wrapS=o.wrapT=Uf,o.colorSpace=Po,o}var We={keep:.8,least:.4,own:1.14,near:17,far:26,swap:.35,middle:[30.5,9.6,-3],round:[8,13],deep:[4.2,2.2],grown:.08,edge:[.03,.2],clear:[.07,.19]},o5=[...da[0],...xr],a5=[0,9,13,9,14,13,9,10,14,10,15,14,10,11,15,11,1,15],n5=[o5,a5,da[1],da[2]],is=12,mo=256,At=e=>{let t=String(e);return t.includes(".")?t:t+"."},Vl=e=>{let t=e>>2,o=t%(mo/2)*2+(e&1);return(Math.floor(t/(mo/2))*2+(e>>1&1))*mo+o},r5=`ivec2(((i>>2)%${mo/2})*2+(i&1),((i>>2)/${mo/2})*2+((i>>1)&1))`,ls=(e,t,o)=>{let a=Math.min(Math.max((o-e)/(t-e),0),1);return a*a*(3-2*a)},s5=`uniform vec3 uLeafView;
float leafSize(vec3 at,float seed,vec3 eye){
  float share=mix(uLeafView.x,${At(We.least)},smoothstep(uLeafView.y,uLeafView.z,distance(at,eye))), more=(share-${At(We.least)})/${At(+(We.keep-We.least).toFixed(3))};
  return mix(uLeafScale,${At(We.own)},more)*(seed<${At(We.least)}?1.:clamp((share-seed)/${At(We.grown)},0.,1.));
}
`;function i5(e){let t=Math.max(e-4.6,1.5)+We.deep[0];return{near:We.keep+(We.least-We.keep)*ls(We.near,We.far,e),from:t,to:t+We.deep[1]}}var l5=(e,t)=>e.replace(/^[ \t]*#include <(?!common>)[^>]*>/gm,"").replace("#include <common>",()=>Xs.common).replace(/\b(attribute|varying) /g,"")+s5+`
layout(location=0) out highp vec4 A; layout(location=1) out highp vec4 B; layout(location=2) out highp vec4 C; layout(location=3) out highp vec4 D;
uniform sampler2D uLeafRest, uLeafWanted; uniform vec3 uLeafEye; uniform float uLeafFirst;
#define cameraPosition uLeafEye
#define inverseTransformDirection(v,m) (v)
void main(){
  ivec2 c=ivec2(gl_FragCoord.xy);

  if(texelFetch(uLeafWanted,c,0).r<.5){ A=B=C=D=vec4(0.); return; }
  _tree_id=uLeafFirst+float(((c.y>>1)*${mo/2}+(c.x>>1))*4+(c.y&1)*2+(c.x&1)); vec2 uv=vec2(.5); vec4 rest=texelFetch(uLeafRest,c,0);
  vec3 pivot=_leaf_pivot, anchor=treeAnchor(pivot); mat3 m=trunkRotation(anchor.y)*boughRotation()*shootRotation()*leafMotion(); vec3 now=moveTrunk(moveBranch(pivot),anchor), transformedNormal=m*rest.xyz;
  float w=.5*sqrt(max(.04,1.+m[0][0]+m[1][1]+m[2][2])), size=1.06*leafSize(pivot,_leaf_seed,uLeafEye)*leafUnder(pivot);

  float front=(mix(uLeafView.x,${At(We.least)},smoothstep(uLeafView.y,uLeafView.z,distance(pivot,uLeafEye)))-${At(We.least)})/${At(+(We.keep-We.least).toFixed(3))};
  size*=mix(1.,smoothstep(${We.edge.map(At)},abs(dot(rest.xyz,normalize(uLeafEye-pivot)))),front);

  float half_=(uLeafView.x-${At(We.least)})/${At(+(We.keep-We.least).toFixed(3))}, off=4.*half_*(1.-half_)*step(fract(_leaf_seed*91.7),${At(We.clear[0])})*smoothstep(.45,.8,canopySkin(pivot));
  now+=off*${At(We.clear[1])}*(.5+fract(_leaf_seed*37.3))*normalize(pivot-vec3(${We.middle.map(At)}));
  vShCoord=uShMatrix*vec4(now+m*normalize(_leaf_axis)*.12,1.);
${Ul(t,!0).replace(/^\{/,"").replace(/\}\s*$/,"")}
  A=vec4(vec3(m[1][2]-m[2][1],m[2][0]-m[0][2],m[0][1]-m[1][0])/(4.*w),w)*sqrt(size); B=vec4(now-pivot,vLeafLie.w); C=vLeafShade;
  D=vec4(vLeafThrough.x,mod(vLeafOwn.z,4.)>2.?-1.-vLeafThrough.z:vLeafThrough.z,vLeafLie.x,floor(clamp(vLeafOwn.w,0.,1.)*63.)+min(vLeafLie.z*.5,.98));
}
`,c5=`#include <common>
#include <fog_pars_vertex>
attribute float _tree_id; varying vec4 vLeafShade, vLeafThrough, vLeafOwn, vLeafLie;
uniform highp sampler2D uLeafRest, uLeafSeat, uLeafA, uLeafB, uLeafC, uLeafD; uniform float uLeafFirst, uOilLive; uniform vec3 uOilSun;
${Il}void main(){
  int i=int(_tree_id-uLeafFirst+.5); ivec2 c=${r5}; vec4 seat=texelFetch(uLeafSeat,c,0), a=texelFetch(uLeafA,c,0), b=texelFetch(uLeafB,c,0), d=texelFetch(uLeafD,c,0);
  vec3 v=position-seat.xyz, to=seat.xyz-cameraPosition; float away=length(to), ${Gl}, found=step(d.y,-.5); to/=away;
  vec3 transformed=seat.xyz+b.xyz+v*(a.w*a.w-dot(a.xyz,a.xyz))+2.*(a.xyz*dot(a.xyz,v)+a.w*cross(a.xyz,v));
  vLeafShade=texelFetch(uLeafC,c,0); vLeafThrough=vec4(d.x,to.y,found>.5?-1.-d.y:d.y,smoothstep(.30,.88,dot(to,normalize(mix(vec3(.840,.242,.485),uOilSun,uOilLive)))));
  vLeafOwn=vec4(uv.x*2.-1.,uv.y,.5+seat.w+2.*found+4.*floor(crownPatch(seat.xyz)*15.99),floor(d.w)/63.); vLeafLie=vec4(d.z,near,2.*fract(d.w),b.w);
  vec4 mvPosition=modelViewMatrix*vec4(transformed,1.); gl_Position=projectionMatrix*mvPosition;
  #include <fog_vertex>
}
`,Bd=(e,t,o)=>{let a=new Io(e,t,o,ya,$s);return a.magFilter=a.minFilter=Wo,a.needsUpdate=!0,a},jl=new WeakMap;function Kl(e){if(jl.has(e))return jl.get(e);let t=f5(e.getContext());return jl.set(e,t),t}function f5(e){if(!(e.getExtension("EXT_color_buffer_float")||e.getExtension("EXT_color_buffer_half_float"))||e.getParameter(e.MAX_DRAW_BUFFERS)<4)return!1;let t=e.getParameter(e.FRAMEBUFFER_BINDING),o=e.getParameter(e.TEXTURE_BINDING_2D),a=e.createFramebuffer(),n=[];e.bindFramebuffer(e.FRAMEBUFFER,a);for(let i=0;i<4;i++){let s=e.createTexture();n.push(s),e.bindTexture(e.TEXTURE_2D,s),e.texStorage2D(e.TEXTURE_2D,1,e.RGBA16F,4,4),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+i,e.TEXTURE_2D,s,0)}let r=e.checkFramebufferStatus(e.FRAMEBUFFER)===e.FRAMEBUFFER_COMPLETE;e.bindFramebuffer(e.FRAMEBUFFER,t),e.bindTexture(e.TEXTURE_2D,o),e.deleteFramebuffer(a);for(let i of n)e.deleteTexture(i);return r}function Hd(e){let t=Wa.along.length,o=e.geometry,{rows:a,ids:n}=o.userData.treeRows,r=n.count/t,i=n.getX(0),s=2*Math.ceil(r/(2*mo)),d=new Float32Array(r*4),h=new Float32Array(mo*s*4),x=new Float32Array(mo*s*4),l=Math.ceil(r/is),v=new Float32Array(l*4),f=o.attributes.normal;for(let I=0;I<r;I++){let Z=(i+I)*20+12,ae=Math.hypot(f.getX(I*t),f.getY(I*t),f.getZ(I*t))||1,ee=[a[Z],a[Z+1],a[Z+2],a[Z+6]];d.set(ee,I*4),h.set(ee,Vl(I)*4),x.set([f.getX(I*t)/ae,f.getY(I*t)/ae,f.getZ(I*t)/ae,0],Vl(I)*4)}for(let I=0;I<l;I++){let Z=I*is,ae=Math.min(r,Z+is),ee=[0,0,0],te=0;for(let j=Z;j<ae;j++)for(let J=0;J<3;J++)ee[J]+=d[j*4+J]/(ae-Z);for(let j=Z;j<ae;j++)te=Math.max(te,Math.hypot(d[j*4]-ee[0],d[j*4+1]-ee[1],d[j*4+2]-ee[2]));v.set([...ee,te+.45],I*4)}let c=new Uint8Array(mo*s).fill(255),b=new Io(c,mo,s,Vf,sa);b.needsUpdate=!0;let g=new Xe,E=new ye(new Uint32Array(r*30),1);for(let I of["position","uv","_tree_id"])g.setAttribute(I,o.attributes[I]);g.setIndex(E),g.userData.dynamic=!0,g.boundingSphere=o.boundingSphere,g.boundingBox=o.boundingBox,g.setDrawRange(0,0);let p=new ba(mo,s,{count:4,type:ia,format:ya,minFilter:Wo,magFilter:Wo,depthBuffer:!1}),[S,w,m,y]=p.textures,k={uLeafSwap:{value:{x:1,y:1}},uLeafRest:{value:Bd(x,mo,s)},uLeafSeat:{value:Bd(h,mo,s)},uLeafWanted:{value:b},uLeafFirst:{value:i},uLeafA:{value:S},uLeafB:{value:w},uLeafC:{value:m},uLeafD:{value:y},uLeafEye:{value:new K},uLeafView:{value:new K}},_=e.material.clone(),M=new Fo,z=new Jf,u=new Le(new Co(2,2));u.frustumCulled=!1,M.add(u);let L=null,T=!1;_.name="crown view",_.customProgramCacheKey=()=>"crown-view",_.onBeforeCompile=(I,Z)=>{e.material.onBeforeCompile(I,Z);let ae=I.vertexShader.slice(0,I.vertexShader.indexOf("void main() {"));Object.assign(I.uniforms,k),L||=new Tt({glslVersion:Ir,uniforms:I.uniforms,vertexShader:"void main(){ gl_Position=vec4(position.xy,0.,1.); }",fragmentShader:l5(ae,`mix(${At(vr.phone)},${At(vr.view)},(uLeafView.x-${At(We.least)})/${At(+(We.keep-We.least).toFixed(3))})`),depthTest:!1,depthWrite:!1,blending:Of}),u.material=L,I.vertexShader=c5,I.fragmentShader=`#define LEAF_NEAR
`+I.fragmentShader};let R=new Le(g,_);R.name="crown view",R.visible=!1,R.castShadow=!1,R.renderOrder=e.renderOrder,e.add(R);let A=new K,D=new K(1e6,0,0),N=new K,O=new K,W=new Float32Array(l),P=new Uint32Array(l),F=new Uint32Array(66),U=new ot,$=new Me,G={mesh:R,paper:p,uniforms:k,on:!1,whole:!1,fade:0,t:0,leaves:0,built:0,update:B};function H(I){if(!L)return;let Z=I.getRenderTarget(),ae=I.autoClear;I.getViewport(U),I.getSize($),I.autoClear=!1;try{I.setRenderTarget(p),I.render(M,z),T=!0}finally{I.setRenderTarget(Z),I.autoClear=ae}}function B(I,Z){e.worldToLocal(A.copy(I.position));let[ae,ee,te]=We.middle,j=Math.hypot(A.x-ae,A.y-ee,A.z-te),J=i5(j);k.uLeafEye.value.copy(A),k.uLeafView.value.set(J.near,J.from,J.to),T||H(Z);let ne=!!L&&j<We.far,Q=performance.now(),re=!G.t||Q-G.t>400||Math.abs(j-(G.dist??j))>3;if(G.dist=j,G.fade=re?+ne:Math.min(1,Math.max(0,G.fade+(ne?1:-1)*(Q-G.t)/1e3/We.swap)),G.t=Q,G.on=G.fade>0,G.whole=G.fade>=1,k.uLeafSwap.value.x=G.fade,wr.value.x=G.on&&!G.whole?G.fade:0,!G.on)return D.x=1e6,!1;if(!ne)return G.leaves&&H(Z),!1;I.getWorldDirection(N);let oe=I.projectionMatrix.elements,Y=oe[5]+7*oe[0];if(A.distanceToSquared(D)<.06&&N.dot(O)>.9962&&Y===G.lens)return G.leaves&&H(Z),G.whole;D.copy(A),O.copy(N),G.lens=Y,G.built++,I.updateMatrixWorld();let se=I.matrixWorldInverse.elements,pe=[oe[0],oe[5]].map(me=>{let ke=Math.min(Math.atan(1/me)+.157,1.5);return[Math.cos(ke),Math.sin(ke)]}),xe=Math.max(j-6.5,0),ue=64/13,X=0;F.fill(0);for(let me=0;me<l;me++){let ke=v[me*4],Re=v[me*4+1],De=v[me*4+2],_e=v[me*4+3],Te=Math.hypot(ke-A.x,Re-A.y,De-A.z);if(W[me]=-1,Te>_e+1.2){let Qe=Math.abs(se[0]*ke+se[4]*Re+se[8]*De+se[12]),Oe=Math.abs(se[1]*ke+se[5]*Re+se[9]*De+se[13]),Yt=-(se[2]*ke+se[6]*Re+se[10]*De+se[14]);if(Qe*pe[0][0]-Yt*pe[0][1]>_e||Oe*pe[1][0]-Yt*pe[1][1]>_e)continue}let nt=Math.min(63,Math.max(0,(Te-xe)*ue|0));W[me]=nt,F[nt+1]++}for(let me=0;me<64;me++)F[me+1]+=F[me];let le=F[64];for(let me=0;me<l;me++)W[me]>=0&&(P[F[W[me]]++]=me);let ve=E.array,ze=ls(20,We.far-.5,j);G.leaves=0,c.fill(0),b.needsUpdate=!0;for(let me=0;me<le;me++)for(let ke=P[me]*is,Re=Math.min(r,ke+is);ke<Re;ke++){let De=d[ke*4+3];if(De>J.near+.03)continue;let _e=d[ke*4]-A.x,Te=d[ke*4+1]-A.y,nt=d[ke*4+2]-A.z,Qe=Math.sqrt(_e*_e+Te*Te+nt*nt),Oe=J.near+(We.least-J.near)*ls(J.from,J.to,Qe-.3);if(De>Oe+.012)continue;let Yt=Qe+(j-Qe)*ze,St=De/Oe,zt=ls(14,21,Yt)+ls(18,30,Yt),lo=zt>St?zt-1>St?3:2:Qe<We.round[0]+(We.round[1]-We.round[0])*St?0:1;if(lo===3&&St>Bl&&ze>.5)continue;let Bo=n5[lo],Ho=ke*t;for(let Zt=0;Zt<Bo.length;Zt++)ve[X++]=Ho+Bo[Zt];c[Vl(ke)]=255,G.leaves++}return g.setDrawRange(0,X),E.clearUpdateRanges(),E.addUpdateRange(0,X),E.needsUpdate=!0,G.leaves&&H(Z),G.whole}return G}var Wd=`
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
`;var{sin:Pd,cos:Xl,tan:Yl,abs:Zl,min:cs,max:Od}=Math,Fe=(e,t,o)=>new K(e,t,o),sn=.3176,fs=[[.0149,.0735],[.1634,.0662],[.3711,.1197]].map(([e,t])=>({y:-.1575,z:e,w:t,t:.0605,l:1.0776})),Cd=[{y:.673,z:-.39,w:.1425,t:.04},{y:.362,z:-.289,w:.1375,t:.039},{y:.106,z:-.208,w:.098,t:.0375}].map((e,t)=>({...e,l:1.063-.004*t})),Ft={x:.8797,w:.065,t:.0665,z0:-.237,y:[-.296,.8125]},ao={x:.858,w:.051,y:-.2602,t:.0423,z:[-.15,.47]},ut={x:.8925,w:.057,t:.0605,top:-.226,foot:-.839,z:[[-.0075,-.373],[.313,.373]],from:-.3},no={x:.8945,w:.0355,y:-.6145,t:.0585,z:[-.135,.44]},u5=90,m5=ua;function Fd(e=Fe(1,1,1),t=!1,o=()=>ut.foot,a=null){let{piece:n,laid:r,iron:i,bolt:s,mesh:d}=or(e,t,u5),h=["","seat0","seat1","seat2","slat0","slat1","slat2","upright0","upright1","rail0","rail1","leg0","leg1","leg2","leg3","stretcher0","stretcher1"],x=(E,p,S,w,m,y,k)=>a?.[h[E]]?r(E,p,S,w,a[h[E]],m,y,k):n(E,p,S,w,m,y,k),l=Fe(1,0,0),v=Fe(0,Xl(sn),-Pd(sn));fs.forEach((E,p)=>x(1+p,Fe(-E.l+.004*p,E.y,E.z),Fe(E.l-.003*p,E.y,E.z),Fe(0,0,1),E.w,E.t,{r:.014,rows:26,dark:(S,w,m,y)=>{let k=y>.3?p<2:y<-.3?p>0:!1,_=(w+E.t)/(2*E.t);return(k?1-.72*cs(1,_*1.8):1)*(w>0?.72:1)}})),Cd.forEach((E,p)=>x(4+p,Fe(-E.l,E.y,E.z),Fe(E.l,E.y,E.z),v,E.w,E.t,{r:.014,rows:p?26:46,dark:(S,w,m,y)=>y<-.3&&p<2?.62:y>.3&&p>0?.8:1}));for(let E of[-1,1]){let p=Yl(sn),S=w=>Fe(E*Ft.x,w,Ft.z0-p*1.013*w);x(E>0?7:8,S(Ft.y[0]),S(Ft.y[1]),l,Ft.w,Ft.t,{rows:14,r:.013,dark:(w,m,y,k,_)=>((Ft.y[0]+Ft.y[1])/2+y*Xl(sn)<-.1?.72:1)*(_<-.3||_>.3?1:.94)}),x(E>0?9:10,Fe(E*ao.x,ao.y,ao.z[0]),Fe(E*ao.x,ao.y,ao.z[1]),l,ao.w,ao.t,{rows:8,dark:()=>.62}),ut.z.forEach(([w,m],y)=>{let k=u=>Fe(E*ut.x,u,w+m*(ut.from-u)),_=()=>{let u=ut.foot;for(let L=0;L<4;L++)u=Od(ut.foot-.6,cs(ut.foot,o(E*ut.x,w+m*(ut.from-u))-.05));return u},M=_(),z=k(ut.top).distanceTo(k(M))/2;x(11+y*2+(E>0?0:1),k(ut.top),k(M),l,ut.w,ut.t,{rows:8,r:.013,dark:(u,L,T)=>.66+.34*cs(1,(T+z)/.1)})}),x(E>0?15:16,Fe(E*no.x,no.y,no.z[0]),Fe(E*no.x,no.y,no.z[1]),l,no.w,no.t,{rows:7,r:.01,caps:[0,0],dark:(w,m,y)=>Zl(y)>.3?.6+.34*cs(1,Od(0,(Zl(y)-.342+.373*m)/.01)):.7+.3*cs(1,(.2875-Zl(y)-.055)/.05)})}let f=(E,p,S,w=0)=>{if(!a?.bolt)return s(E,p,S);i(E,p,S,a.bolt),w&&i(E.clone().addScaledVector(p,-w),p.clone().negate(),S+40,a.nut)},c=0,b=Fe(0,Pd(sn),Xl(sn));for(let E of[-1,1]){for(let[p,S]of[[0,[0]],[1,[0]],[2,[-.048,.046]]])for(let w of S)f(Fe(E*(.872+.006*m5(c)),fs[p].y+fs[p].t-4e-4,fs[p].z+w),Fe(0,1,0),c++,2*fs[p].t+2*ao.t-8e-4);Cd.forEach((p,S)=>{for(let w of S<2?[-.055,.055]:[0]){let m=Fe(E*Ft.x,p.y,p.z).addScaledVector(v,w).addScaledVector(b,p.t-4e-4),y=Fe(E*Ft.x,m.y,Ft.z0-Yl(sn)*1.013*m.y);f(m,b,c++,Ft.t-y.sub(m).dot(b))}});for(let p of[-.288])for(let[S,w]of ut.z)f(Fe(E*(ut.x+ut.w-4e-4),p,S+w*(ut.from-p)),Fe(E,0,0),c++,ut.x+ut.w-ao.x+ao.w-8e-4);if(a)f(Fe(E*(Ft.x+Ft.w-4e-4),ao.y,Ft.z0-Yl(sn)*1.013*ao.y),Fe(E,0,0),c++,Ft.x+Ft.w-ao.x+ao.w-8e-4);else for(let p of[-.119,.426])f(Fe(E*(ut.x+ut.w-4e-4),no.y,p),Fe(E,0,0),c++)}a?.peg&&p5(a,r);let g=d();return g.computeBoundingSphere(),g.boundingBox=new rt(Fe(-1.081,-.841,-.567),Fe(1.08,.839,.564)).applyMatrix4(new Ae().makeScale(1/e.x,1/e.y,1/e.z)),g}var d5=17,h5=21;function p5(e,t){let o=0,a=(no.z[0]+no.z[1])/2,n=e.stretcher0.marks.tenon;for(let r of[-1,1])ut.z.forEach(([i,s],d)=>{let h=Fe(r*ut.x,no.y,i+s*(ut.from-no.y)),x=Fe(0,-1,s).normalize(),l=Fe(0,0,d?1:-1),v=e.peg.hl;t(d5+o,h.clone().add(Fe(-v,0,0)),h.clone().add(Fe(v,0,0)),Fe(0,1,0),e.peg,.0112,.0112,{dark:(E,p)=>Math.hypot(E,p)>.0088?.55:.94});let f=Fe(r*no.x,no.y,a+n[d]),c=e.wedge.hl,b=Fe(1,0,0).cross(x).normalize(),g=f.clone().addScaledVector(b.dot(l)>0?b:b.negate(),.0015-.0075);t(h5+o,g.clone().addScaledVector(x,-c),g.clone().addScaledVector(x,c),Fe(1,0,0),e.wedge,.0021,.0075,{dark:()=>.8}),o++})}var Id=ar+`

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

  float sky_=smoothstep(.55,.92,n.y)*(1.-end),gr=dot(c,vec3(.3,.6,.1)); c=mix(c,vec3(gr)*vec3(1.62,1.56,1.46),sky_*(.30+.20*smoothstep(.35,.65,broad))*(1.-.5*ring));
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
`;function qd(e,t,o,a,n){e.onBeforeCompile=r=>{Object.assign(r.uniforms,{uBenchSun:t,uBenchLive:n,uShMatrix:o.matrix,uShMap:o.map,uShNear:o.near,uShSize:o.size,uShOn:o.on,uShLite:o.lite}),r.vertexShader=`uniform mat4 uShMatrix; uniform vec3 uBenchSun; uniform float uBenchLive; attribute vec4 oak, oakHalf; varying vec3 vBenchNormal; varying vec4 vShCoord, vOak, vOakHalf;
`+r.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
      vBenchNormal=inverseTransformDirection(normalize(normalMatrix*normal),viewMatrix);
      vOak=oak; vOakHalf=oakHalf;
      vec3 benchWorld=(modelMatrix*vec4(position,1.)).xyz;

      float skim=1.-clamp(dot(vBenchNormal,normalize(mix(vec3(.840,.242,.485),uBenchSun,uBenchLive))),0.,1.);
      vShCoord=uShMatrix*vec4(benchWorld+vBenchNormal*mix(.015,.055,skim),1.);`),r.fragmentShader=`uniform vec3 uBenchSun; uniform float uBenchLive; varying vec3 vBenchNormal; varying vec4 vOak, vOakHalf;
`+Id+a+r.fragmentShader.replace("#include <opaque_fragment>",`
      vec3 key=normalize(mix(vec3(.840,.242,.485),uBenchSun,uBenchLive));
      float facing=sceneFacing(vBenchNormal,key);
      shFaces=facing; float visibility=mix(1.,meadowShadow(),uBenchLive);
      float sunlight=facing*visibility;
      vec3 wood=benchOak(vOak,vOakHalf,vBenchNormal,smoothstep(.08,.78,sunlight));

      vec3 around=mix(vec3(.88,.96,.70),vec3(1.38,1.56,1.80),smoothstep(-.6,1.,vBenchNormal.y));
      outgoingLight=wood*mix(.60*around,vec3(1.48),pow(sunlight,1.12))*sceneShadowContrast(sunlight);
      outgoingLight=mix(outgoingLight,vec3(.46,.315,.175)*mix(.50,1.12,max(sunlight,.55*visibility)),.72*benchEdge(vOak,vOakHalf));
      #include <opaque_fragment>`)},e.customProgramCacheKey=()=>"bench-oak-laid"}var v5={desk:"8d1b91e0",light:"3a88e2ae"};function x5(e,t){let o=new DataView(t).getUint32(0,!0),a=JSON.parse(new TextDecoder().decode(new Uint8Array(t,4,o))),n=([i,s])=>new Uint8Array(t,4+o+i,s),r={};for(let[i,s]of Object.entries(a)){let d=new Uint8Array(s.count*8);e.decodeVertexBuffer(d,s.count,8,n(s.at[0]));let h=new Uint16Array(d.buffer),x=new Uint8Array(s.count*4);e.decodeVertexBuffer(x,s.count,4,n(s.at[1]));let l=new Int8Array(x.buffer),v=new Uint8Array(s.tris*6);e.decodeIndexBuffer(v,s.tris*3,2,n(s.at[2]));let f=new Float32Array(s.count*3),c=new Float32Array(s.count*3),b=new Float32Array(s.count);for(let g=0;g<s.count;g++){for(let E=0;E<3;E++)f[g*3+E]=s.box[E][0]+h[g*4+E]/65535*s.box[E][1],c[g*3+E]=l[g*4+E]/127;b[g]=h[g*4+3]/65535*s.far}r[i]={pos:f,nor:c,end:b,index:new Uint16Array(v.buffer),hl:s.hl,marks:s.marks||{},tris:s.tris}}return r}function Gd(e,t="./"){let o=e?"bench-light.bin":"bench.bin",a=v5[e?"light":"desk"];return(async()=>{let{MeshoptDecoder:n}=await Ne(()=>import("./meshopt_decoder.module-4EC74L3S.js"),"the bench's reader",Xa),r=typeof WebAssembly=="object"&&n.supported?n:(await Ne(()=>import("./meshopt_decoder_reference.module-4HGMMLP2.js"),"the bench's reader",Xa)).MeshoptDecoder,i=await Ne(()=>fetch(`${t}${o}?v=${a}`).then(s=>{if(!s.ok)throw new Error(`${o} ${s.status}`);return s.arrayBuffer()}),"the bench",Xa);return await r.ready,x5(r,i)})().catch(n=>(console.warn("the bench stays as it was cut:",n),null))}var{abs:Ln,sin:Ci,cos:Ud,pow:$d,max:yr}=Math;function jd(e){let t=0;for(let o=0;o<e.count;o++){if(Ln(e.getY(o))>.002)continue;let a=e.getX(o),n=e.getZ(o),r=Pt.x[a<0?0:1],i=Pt.z[n<0?0:1];Ln(a-r)>.17||Ln(n-i)>.13||(e.setX(o,r+(a<0?.082:-.082)),e.setZ(o,i+(n<0?.082:-.082)),t++)}return t&&(e.needsUpdate=!0),t}var Kd={reach:.215,drop:.046},g5=(e,t)=>yr(0,1+(e*.83+t*1.17)/Kd.reach);function Xd(e,t,o){let i=[],s=[];function d(f,c,b,g,E){let p=f*e*.5,S=c*o*.5,w=Ln(p),m=Ln(S),y=.082,k=yr(0,w-e*.5+y),_=yr(0,m-o*.5+y),M=1-y/yr(y,Math.sqrt(k*k+_*_)),z=Math.exp(-10*(p-.034)*(p-.034)),u=$d(yr(0,c),6),L=(F,U)=>yr(0,1-Ln(p-F)/U),T=u*(.023*L(-.49,.094)+.02*L(-.254,.046)+.014*L(-.06,.03)+.027*L(.49,.061)+.016*L(.394,.052)+.011*L(.18,.028)),R=.0016*Ci(17*p+7*S)+.0012*Ci(4*p-22*S+.7),A=$d(Ln(f),6),D=g===0?.009*Math.exp(-(((p-.03)/.3)**2)-((S-.02)/.17)**2):0,N=t*.5-g+R-.007*z-.003*u-T*E-D-Kd.drop*g5(p-e*.5,S-o*.5)*(g<.1?1:0),O=.001*Ud(32*p+3*S)+.001*Ci(12*p+7*S),W=p-f*(b+k*M)-f*A*(.006+.003*Ud(14*S)+.001*Ci(19*S+N*74)),P=S-c*(b+_*M)-u*(.006+.01*z+O+T*E*.69);return i.push(W,N,P),i.length/3-1}for(let f=0;f<=16;f++)for(let c=0;c<=40;c++){let b=d(2*c/40-1,2*f/16-1,.034,0,0);!c||!f||(c===1&&f===1||c===40&&f===16?s.push(b-41-1,b-1,b,b-41-1,b,b-41):s.push(b-41-1,b-1,b-41,b-41,b-1,b))}let h=[];for(let f=0;f<40;f++)h.push(f);for(let f=0;f<16;f++)h.push(f*41+40);for(let f=40;f>0;f--)h.push(656+f);for(let f=16;f>0;f--)h.push(f*41);let x=h;for(let[f,c,b]of[[.012,.004,.42],[.003,.013,.94],[0,.029,.81],[-.003,.071,.17],[-.014,.153,0],[-.014,t,0]]){let g=h.map(E=>d(2*(E%41)/40-1,2*Math.floor(E/41)/16-1,f,c,b));for(let E=0;E<g.length;E++){let p=(E+1)%g.length;s.push(x[E],x[p],g[E],x[p],g[p],g[E])}x=g}let l=d(0,0,0,t,0);for(let f=0;f<x.length;f++)s.push(x[f],x[(f+1)%x.length],l);let v=new Xe;return v.setAttribute("position",new ht(i,3)),v.setIndex(s),v.computeVertexNormals(),v}var Vd=e=>`vec3[${e.length}](${e.map(t=>`vec3(${t.map(o=>{let a=String(o);return/\./.test(a)?a:a+"."}).join(",")})`).join(",")})`,w5=[[-.6,-.16,.34],[-.5,.16,.78],[-.22,-.19,.6],[-.15,.2,.98],[.17,-.17,.42],[.27,.19,.74],[.5,-.12,.92],[.6,.13,.5]],y5=[[-.62,-.1,.62],[-.4,-.03,.22],[-.33,-.17,.48],[-.08,-.07,.8],[.16,-.16,.3],[.29,-.04,.56],[.5,-.13,.9],[.64,-.05,.34]];function Yd(e){let t=e.onBeforeCompile,o=e.customProgramCacheKey.bind(e);e.map=null,e.vertexColors=!1,e.color.set(16777215),e.onBeforeCompile=a=>{t(a),a.vertexShader=`varying vec3 vStone;
`+a.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vStone=position;`),a.uniforms.uWoodTile=pt,a.uniforms.uCleanDay=Qn,a.uniforms.uNoSun=Wt,a.fragmentShader=Ct+`varying vec3 vStone; uniform float uCleanDay, uNoSun;

      float cutPlane(vec2 p,vec3 at[8],float px){
        float a=9.,b=9.; vec3 s=at[0],t=at[0];
        for(int i=0;i<8;i++){ vec2 e=p-at[i].xy; float d=dot(e,e)+.05*at[i].z; if(d<a){ b=a; t=s; a=d; s=at[i]; } else if(d<b){ b=d; t=at[i]; } }
        float in_=(b-a)/(2.*max(length(s.xy-t.xy),.05)); return mix(s.z,t.z,.5-.5*smoothstep(0.,max(.0016,1.3*px),in_));
      }

      vec2 chips(vec2 p){ vec2 c=floor(p),f=fract(p); float a=9.,b=9.,tone=.5; for(int j=-1;j<=1;j++) for(int i=-1;i<=1;i++){ vec2 g=vec2(float(i),float(j)), h=fract(sin(vec2(dot(c+g,vec2(127.1,311.7)),dot(c+g,vec2(269.5,183.3))))*43758.5453); vec2 e=g+.12+.76*h-f; float d=abs(e.x)*.72+abs(e.y)*.72+.45*dot(e,e); if(d<a){ b=a; a=d; tone=fract(h.x*7.13+h.y*3.71); } else if(d<b) b=d; }
        return vec2(tone,b-a); }
      float drawn(float d,float px){ float w=max(.0012,.8*px); return smoothstep(-w,w,d); }
`+a.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
        vec3 p=vStone-vec3(2.229,.075,1.014);
        float px=max(length(dFdx(vStone)),length(dFdy(vStone))), front=drawn(-p.y-.024-.006*sin(p.x*9.),px);

        vec2 on_=vec2(p.x+.12*p.z,1.25*p.z-.10*p.x), down_=vec2(p.x-.45*p.y,1.1*p.y+.30*p.x+.6), gx=mix(dFdx(on_),dFdx(down_),step(.5,front)), gy=mix(dFdy(on_),dFdy(down_),step(.5,front));
        vec4 t=textureGrad(uWoodTile,(front>.5?down_:on_)/1.35+.17,clamp(gx,-px,px)/1.35,clamp(gy,-px,px)/1.35);
        float fine_=1.-smoothstep(.0012,.0050,px), hair=(t.a-.5)*fine_, k=px/.040; vec3 f=t.rgb+.20*hair;
        vec2 torn=.050*(t.rg-.5)+.012*hair;
        float body=woodCoat(f.r,k,.52), deep=woodCoat(f.g,k,.34), dry=woodCoat(f.b,k,.22);
        const vec3 TREAD[8]=${Vd(w5)}, FRONT[8]=${Vd(y5)};
        float top_=cutPlane(p.xz+torn,TREAD,px), side_=cutPlane(p.xy+torn,FRONT,px);

        vec3 tread=mix(vec3(.425,.368,.318),vec3(.560,.484,.376),drawn(top_-.55,.0));
        vec2 h=(p.xz-vec2(.010,.085))/vec2(.560,.205); float bowl=1.-length(h)+.9*torn.x+.7*torn.y;
        float kept=smoothstep(.30,.62,t.g+.35*sin(4.*h.x+1.3)+.2), in_=mix(smoothstep(-.10,.34,bowl),drawn(bowl*.2,px),kept), rim=kept*in_*drawn(.030-bowl*.2,px), side_of=dot(normalize(h+1e-4),vec2(.42,.91));
        float near_=1.-smoothstep(.004,.012,px);
        tread=mix(tread,mix(vec3(.560,.486,.380),vec3(.640,.558,.432),body),in_*mix(.58,.74,near_));
        tread*=1.+near_*(.07*in_*smoothstep(.15,.65,bowl)-.06*rim);
        tread*=mix(vec3(1.),side_of>0.?vec3(.84,.83,.89):vec3(1.09,1.08,1.04),rim*smoothstep(.10,.55,abs(side_of)));
        tread*=mix(vec3(1.),vec3(.915,.915,.945),deep*(1.-.8*in_))*mix(vec3(1.),vec3(1.10,1.09,1.05),dry);

        vec3 riser=mix(mix(vec3(.178,.152,.188),vec3(.232,.198,.222),drawn(side_-.32,.0)),mix(vec3(.292,.248,.252),vec3(.362,.306,.286),drawn(side_-.76,.0)),drawn(side_-.52,.0));
        riser*=mix(vec3(1.),vec3(.86,.86,.93),deep)*mix(vec3(1.),vec3(1.12,1.10,1.06),dry);
        riser=mix(riser,vec3(dot(riser,vec3(.30,.55,.15)))*vec3(1.03,1.00,.98),.72);
        vec3 stone=mix(tread,riser,front);

        { vec2 q_=(front>.5?vec2(p.x+.4*p.y,1.35*p.y):vec2(p.x+.25*p.z,1.45*p.z-.2*p.x))+.35*torn; vec2 big=chips(q_*vec2(9.5,12.)+3.), small=chips(q_*vec2(23.,31.)+11.);
          float hold=1.-smoothstep(.004,.016,px), keep=mix(mix(.34,.10,in_),.40,front), w1=px*13., w2=px*32.;
          vec3 k1=big.x<.24?vec3(.80,.82,.93):big.x<.44?vec3(.90,.83,.76):big.x>.84?vec3(1.15,1.13,1.08):vec3(1.), k2=small.x<.20?vec3(.86,.87,.95):small.x>.86?vec3(1.13,1.12,1.07):small.x>.74?vec3(.95,.89,.83):vec3(1.);
          stone*=mix(vec3(1.),k1,hold*keep*smoothstep(-.01,.03+w1,big.y))*mix(vec3(1.),k2,(1.-smoothstep(.0025,.008,px))*keep*smoothstep(-.02,.05+w2,small.y)); }

        float lip=min(max(p.z-.262-.5*torn.y,abs(p.x)-.655),.022-.018*t.g+p.y)+.008*(t.b-.4); stone=mix(stone,vec3(.690,.606,.474)*(.92+.12*body),drawn(lip,px)*(.30+.60*drawn(f.r-.46,.02))*step(-.20,p.z));
        float gone=dot(p.xz-vec2(.7,.31),vec2(.83,1.17))+.215+.35*torn.x; float knock=drawn(gone*.7,px)*drawn(.072+p.y+.5*torn.y,px);
        stone=mix(stone,mix(vec3(.470,.392,.330),vec3(.610,.520,.420),drawn(gone-.095+.8*torn.y,px)),knock); stone*=1.-.34*drawn(.0045-abs(gone*.7),px)*drawn(.072+p.y,px)*fine_;

        { vec2 dq_=vec2(p.x,p.y)*vec2(130.,130.), dc_=floor(dq_); float dh_=fract(sin(dot(dc_,vec2(127.1,311.7)))*43758.5453), dr_=length(fract(dq_)-.3-.4*fract(vec2(dh_*13.7,dh_*7.1)));
          float sp_=step(.86-.10*t.b,dh_)*(1.-smoothstep(.16,.16+px*130.,dr_*(1.2-.5*fract(dh_*31.))))*smoothstep(.30,.60,abs(p.x))*smoothstep(-.03,-.10,p.y)*front*(1.-smoothstep(.004,.012,px));
          stone=mix(stone,vec3(.80,.78,.72),sp_*.55); }

        float line=p.x+.481*p.z+.321+.009*sin(p.z*29.)+.30*torn.x, wide=.0016+.0022*t.b;
        stone*=1.-.55*smoothstep(.009,.183,p.z)*(1.-smoothstep(wide,wide+max(.0014,px),abs(line)))*min(1.,wide/px);

        float wet=-p.y-.098+.60*torn.x+.018*sin(p.x*7.+1.); stone=mix(stone,stone*vec3(.58,.59,.64),smoothstep(-.010,.014,wet)*front);
        stone*=1.-.40*front*(1.-smoothstep(.0,.030,p.y+.132+.006*sin(p.x*13.)));
        float moss=max(-p.y-.119+.012*sin(p.x*11.)+.10*(t.b-.42)+.05*(t.g-.5),mix(.012,.024,near_)-abs(p.z+mix(.292,.284,near_)+.4*torn.x)-mix(.030,.040,near_)*(1.-smoothstep(mix(.25,.30,near_),mix(.62,.60,near_),abs(p.x+.05)))+mix(.030,.036,near_)*(t.g-.35));
        stone=mix(stone,mix(vec3(.060,.082,.040),vec3(.118,.140,.058),smoothstep(.45,.85,t.a+.5*t.b-.25)),smoothstep(-.004,.010,moss)*(.55+.40*smoothstep(.35,.65,t.g))*.85);
        stone*=1.-.42*(1.-smoothstep(-.300,-.215,p.z));
        stone*=1.+.13*hair;

        { vec2 lq=p.xz-vec2(.205,.045); float ca=.83,sa=.56; vec2 l=vec2(ca*lq.x+sa*lq.y,-sa*lq.x+ca*lq.y); float t=(l.x+.046)/.092, half_=.024*pow(max(0.,sin(3.14159*clamp(t,0.,1.))),.85)*(1.+.25*sin(t*9.)), side=l.y-.004*sin(t*3.14159);
          float leaf=(1.-front)*step(0.,t)*step(t,1.)*(1.-smoothstep(half_-max(.0008,px),half_,abs(side))), shade=(1.-front)*step(0.,t+.08)*step(t,1.06)*(1.-smoothstep(half_*1.15,half_*1.15+.006,abs(side+.005)));
          float stalk=(1.-front)*step(-.20,t)*step(t,0.)*(1.-smoothstep(.0011,.0011+max(.0008,px),abs(l.y+.006*t*t*30.)));
          stone*=1.-.28*shade*(1.-leaf);
          leaf=max(leaf,stalk);
          vec3 lc=mix(vec3(.58,.30,.12),vec3(.74,.48,.20),smoothstep(-.6,.9,side/max(half_,1e-4)+.4*t))*(1.-.30*(1.-smoothstep(.0007,.0016+px,abs(side)))*step(.04,t));
          stone=mix(stone,lc*mix(vec3(1.),vec3(.30,.31,.37),uNoSun),leaf*(1.-smoothstep(.006,.014,px))); }

        stone*=mix(vec3(1.),mix(vec3(1.10,1.055,1.06),vec3(.97,.98,1.09),front),uCleanDay);

        stone*=mix(vec3(1.),vec3(.30,.31,.37),uNoSun);
        stone*=mix(vec3(1.),mix(vec3(.86,.82,.76),vec3(.80,.76,.72),front),smoothstep(.004,.016,px));
        diffuseColor.rgb=stone;
      `)},e.customProgramCacheKey=()=>o()+"-limestone"}var Zd=`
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
}`;var b5=`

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
}`,_5=`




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
bool shutterAt(vec3 p){ return p.z< -7.7&&p.y>2.7&&p.y<4.112&&min(abs(abs(p.x-4.6655)-.857),abs(abs(p.x+1.6345)-.857))<.262; }`;function Fi(e,t,o,a,n,r=null,i=!1){e.onBeforeCompile=s=>{Object.assign(s.uniforms,{uGardenSun:t,uGardenLive:n,uShMatrix:o.matrix,uShMap:o.map,uShNear:o.near,uShSize:o.size,uShOn:o.on,uShLite:o.lite}),i&&(s.uniforms.uTimber=ui(),s.uniforms.uWoodTile=pt,s.uniforms.uLanternOn=er,s.vertexShader=`varying vec3 vPlank;
`+s.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vPlank=position;`),s.fragmentShader=`uniform mat4 modelMatrix;
`+tr+mi+_5+b5+Ct+Zd+b1+`varying vec3 vPlank;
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
        }`)),i&&(s.uniforms.uGardenBrush=_a()),r&&(s.uniforms.uSillFlowerDetail={value:r},s.vertexShader=`varying vec2 vSillUv; varying float vSillHeight;
`+s.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
        vSillUv=uv; vSillHeight=position.y;`),s.fragmentShader=`uniform sampler2D uSillFlowerDetail; varying vec2 vSillUv; varying float vSillHeight;
`+s.fragmentShader),s.vertexShader=s.vertexShader.replace("#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )","#if 1"),s.vertexShader=`uniform mat4 uShMatrix; varying vec2 vGardenGround; varying vec3 vGardenNormal; varying vec4 vShCoord;
`+s.vertexShader.replace("#include <project_vertex>",`
      vGardenNormal=inverseTransformDirection(normalize(transformedNormal),viewMatrix);
      vec3 gardenWorld=(modelMatrix*vec4(transformed,1.)).xyz; vGardenGround=gardenWorld.xz;
      vShCoord=uShMatrix*vec4(gardenWorld+vGardenNormal*.025,1.);
      #include <project_vertex>`),s.fragmentShader=`uniform vec3 uGardenSun; uniform float uGardenLive; varying vec2 vGardenGround; varying vec3 vGardenNormal;
`+a+s.fragmentShader.replace("#include <opaque_fragment>",`
      vec3 key=normalize(mix(vec3(.840,.242,.485),uGardenSun,uGardenLive));
      float facing=sceneFacing(vGardenNormal,key);
      shFaces=facing; float visibility=mix(1.,meadowShadow(),uGardenLive);
      outgoingLight=diffuseColor.rgb*(.72+.60*facing*visibility)*sceneShadowContrast(facing*visibility);
      ${i?"if(vPlank.z< -7.)outgoingLight+=diffuseColor.rgb*porchLight(vPlank,vGardenNormal*mat3(modelMatrix),1./gl_FragCoord.w)*1.7;":""}
      ${r?`

      vec3 detail=texture2D(uSillFlowerDetail,vSillUv).rgb;
      float value=max(detail.r,max(detail.g,detail.b));
      float pigmentDetail=.36+.86*smoothstep(.015,.72,value);
      float foliage=smoothstep(1.14,1.19,vSillHeight);
      outgoingLight*=mix(.96,pigmentDetail,foliage);`:""}
      #include <opaque_fragment>`)},e.customProgramCacheKey=()=>"garden-paint-v924-"+!!r+"-"+i}var{cos:S5,sin:Ii,PI:E5}=Math,M5=1.09;function Qd(){let e=Qs({lod:!0}),t=[],o=new fo,a=new fo,n=qo(0,0,0),r=(f,c,b)=>o.set(f).lerp(a.set(c),b),i=[{vertex:0,near:0,far:0}],s=0,d=0;function h(f,c,b=1,g=0,E=0,p=0,S=0){let w=e.point(n.set(f.x+s,f.y-d,f.z),c,b);return t.push(Math.round(127*g),Math.round(127*E),p,Math.round(125*Ii(S*19.3))),w}e.grid(3,24,(f,c)=>{h(qo(3.71+1.91*f,M5+.007*Ii(E5*c)+.0035*Ii(41*f+4*c)+.003*S5(29*c+23*f),-8.178+.332*c),r(4140828,5915949,Math.min(1,c*1.55)),.62+.17*Ii(31*f+6*c),2*f-1,c,-85,0)},[3,3]);let x=_n.value?.wbox;for(let[f,c]of[[ll,0],[5.838,.043]])i.push(e.mark()),s=f-ll,d=c,x?pu(e,h,x,_n.value.wbox_far):hu(e,h,r);let l=e.finish("The boxes under the windows");return l.geometry.setAttribute("floret",new Zf(new Int8Array(t),4,!0)),k5(l,i,e.mark()),l}function k5(e,t,o){let a=e.geometry,n=a.attributes.position,r=qo(0,0,0),i=qo(0,0,0),{near:s,far:d}=e.userData.lod,h=new Ae,x=new Qt;for(let c=0;c<t.length;c++){let b=t[c],g=(t[c+1]??o).vertex;b.box=new rt;for(let E=b.vertex;E<g;E++)b.box.expandByPoint(r.fromBufferAttribute(n,E));b.box.expandByScalar(.1),b.wide=b.box.clone().expandByScalar(.15)}let l=!1,v=!1,f=null;e.onBeforeRender=(c,b,g)=>{if(a.drawRange.start||a.drawRange.count!==1/0||g.isArrayCamera||a.index!==s&&a.index!==d)return;i.setFromMatrixPosition(g.matrixWorld);let E=a.index===s?"near":"far";E==="near"&&t.every(k=>k.box.getCenter(r).applyMatrix4(e.matrixWorld).distanceToSquared(i)>36)&&(E="far",a.setIndex(d),v=!0),h.multiplyMatrices(g.projectionMatrix,g.matrixWorldInverse).multiply(e.matrixWorld),x.setFromProjectionMatrix(h);let p=0,S=t.length;f||=di(new Ae);let w=!e.userData.seenThrough?.()&&f.from(r.copy(i).applyMatrix4(h.copy(e.matrixWorld).invert())),m=k=>!x.intersectsBox(k.box)||w&&f.self.hides(k.wide);for(;p<S&&m(t[p]);)p++;for(;S>p+1&&m(t[S-1]);)S--;if(!p&&S===t.length)return;let y=(t[p]??o)[E];a.setDrawRange(y,(t[S]??o)[E]-y),l=!0},e.onAfterRender=()=>{v&&a.setIndex(s),l&&a.setDrawRange(0,1/0),v=l=!1}}function Jd(e){let t=e.onBeforeCompile,o=e.customProgramCacheKey.bind(e);e.onBeforeCompile=a=>{t(a),a.uniforms.uGardenBrush=_a(),a.uniforms.uWoodTile=pt,a.vertexShader=`attribute vec4 floret; varying vec4 vFloret;
`+a.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vFloret=floret;`),a.fragmentShader=si+Ct+`varying vec4 vFloret;
`+a.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>

    diffuseColor.rgb=clamp(diffuseColor.rgb,0.,1.5);
    if(vFloret.z<-.1){
      if(vFloret.z>-.5){
        diffuseColor.rgb=woodPaint(diffuseColor.rgb,vFloret.xy,vFloret.w,0.,max(length(dFdx(vFloret.xy)),length(dFdy(vFloret.xy))));
      }else{
        vec4 wash=texture2D(uGardenBrush,vFloret.xy*vec2(2.056,1.29));
        diffuseColor.rgb*=.58+.91*wash.r+.51*wash.g+.41*wash.b;
      }
    }`)},e.customProgramCacheKey=()=>o()+"-window-box"}var eh=go.has("house");function th(e,t,o,a,n,r,i=!1){let s=d=>new t.Color(...d.map(h=>h/255)).convertSRGBToLinear();e.onBeforeCompile=d=>{Object.assign(d.uniforms,{uTrowelTile:Jr.tile,uTrowelOn:Jr.on,uStackTile:pt,uNoSun:Wt,uStackHour:ca,uStackPot:Vr,uChimneySun:o,uChimneyLive:r,uChimneyLit:{value:s(i?[103,106,98]:eh?[152,120,92]:[169,155,128])},uChimneyShade:{value:s(i?[43,47,43]:eh?[54,41,26]:[49,54,45])},uChimneyMedian:{value:s(i?[147,151,149]:[197,177,151])},uShMatrix:a.matrix,uShMap:a.map,uShNear:a.near,uShSize:a.size,uShOn:a.on,uShLite:a.lite}),d.vertexShader=`uniform mat4 uShMatrix; varying vec4 vShCoord; varying vec3 vChimneyNormal; varying vec3 vChimneyLocal;
`+d.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
   vec3 world=(modelMatrix*vec4(position,1.)).xyz;
   vChimneyLocal=position;
   vChimneyNormal=inverseTransformDirection(normalize(normalMatrix*normal),viewMatrix);
   vShCoord=uShMatrix*vec4(world+vChimneyNormal*.055,1.);`),d.fragmentShader=`uniform vec3 uChimneySun,uChimneyLit,uChimneyShade,uChimneyMedian; uniform float uChimneyLive,uNoSun,uStackHour; varying vec3 vChimneyNormal; varying vec3 vChimneyLocal;
`+La+(i?"":su)+n+d.fragmentShader.replace("#include <opaque_fragment>",`
   vec3 n=normalize(vChimneyNormal);
   vec3 key=normalize(mix(vec3(.840,.242,.485),uChimneySun,uChimneyLive));
   float facing=smoothstep(-.025,.72,dot(n,key))*(1.-.72*uNoSun);
   shFaces=facing; float visibility=mix(1.,meadowShadow(),uChimneyLive);
   vec3 pigment=mix(vec3(1.),clamp(diffuseColor.rgb/uChimneyMedian,vec3(.48),vec3(1.48)),${i?".94":".22"});
   outgoingLight=mix(mix(uChimneyShade,uChimneyLit,.09),uChimneyLit,facing*visibility)*pigment*sceneShadowContrast(facing*visibility);

   outgoingLight*=mix(vec3(1.),mix(vec3(1.75,2.0,2.65)*(.90+.16*n.y),vec3(.80,.84,.98),smoothstep(0.,.08,min(uStackHour,1.-uStackHour))),smoothstep(.25,.8,dot(n.xz,vec2(-.765,-.644)))*(1.-facing*visibility)*uChimneyLive);
   ${i?"":Tm+`
   outgoingLight*=stackLime(vChimneyLocal,n,key,facing*visibility,1./gl_FragCoord.w);
   outgoingLight*=mix(vec3(1.),vec3(1.70,1.95,2.45),(1.-facing*visibility)*uChimneyLive*(1.-smoothstep(0.,.08,min(uStackHour,1.-uStackHour))));      // (by day: lime in the shade and not brown wood)`}
   #include <opaque_fragment>`)},e.customProgramCacheKey=()=>"laid-chimney-"+i}var oh=`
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
`;var ah=`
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
`;var qi=4,Gi=[128,64],z5=.68,{min:us,max:Ql}=Math;function L5(){let[e,t]=Gi,o=e*qi,a=new Uint8Array(o*t*2),n=977,r=()=>(n=Math.imul(n,1664525)+1013904223>>>0)/4294967296;for(let i=0;i<qi;i++){let s=new Float32Array(e*t),d=new Float32Array(e*t),h=26,x=Array.from({length:h},(l,v)=>{let f=(v+.5)/h-.5;return{order:r(),x:.5+.54*f+.05*(r()-.5),h:(1-1.5*f*f)*(.48+.47*r()),lean:.32*f+.14*(r()-.5),w:.01+.007*r(),g:r()}}).sort((l,v)=>l.order-v.order);for(let l of x)for(let v=0;v<t;v++){let f=(v+.5)/t,c=f/l.h;if(c>=1)break;let b=(l.x+l.lean*c*c)*e,g=l.w*e*(1-c**2.2)*(.7+.3*us(1,c*4)),E=us(1,Ql(0,(.06+.84*c)*(.72+.5*l.g)*(.35+.65*l.h/.9)));for(let p=Ql(0,Math.floor(b-g-1));p<=us(e-1,Math.ceil(b+g+1));p++){let S=us(1,Ql(0,g+.5-Math.abs(p+.5-b)))*us(1,.15+5*c),w=v*e+p;s[w]=s[w]*(1-S)+E*S,d[w]+=(1-d[w])*S}}for(let l=0;l<t;l++)for(let v=0;v<e;v++){let f=(l*o+i*e+v)*2;a[f]=Math.round(255*s[l*e+v]),a[f+1]=Math.round(255*d[l*e+v])}}return a}var Jl=null;function sh(){if(Jl)return Jl;let e=new Io(L5(),Gi[0]*qi,Gi[1],jf,sa);return e.wrapS=e.wrapT=Us,e.magFilter=co,e.minFilter=jn,e.generateMipmaps=!0,e.needsUpdate=!0,e.name="sward",Jl={value:e}}var ec=.37,nh=.145,rh=.56,tc=2,ih=`
uniform sampler2D uSward;
vec2 swardBend(vec2 a){ return .36*abs(fract(a.yx*vec2(.71,.83)+vec2(.2,.7))-.5); }

vec3 sward(vec2 p,vec3 n,vec3 eye,float crest){
  vec2 dx=dFdx(p),dy=dFdy(p); float px=length(abs(dx)+abs(dy)),come=smoothstep(.005,.016,px)*(1.-smoothstep(.24,.62,px));
  if(come<.01)return vec3(1.);
  float far=max(length(eye.xz),.01); vec2 to=eye.xz/far, side=vec2(-to.y,to.x);
  float rate=max(eye.y/far+dot(n.xz,to)/max(n.y,.3),.035), reach=min(${nh.toFixed(3)}/rate,${(ec*tc).toFixed(3)});

  vec2 q=mat2(.891,.454,-.454,.891)*p, tq=mat2(.891,.454,-.454,.891)*to, sq=vec2(-tq.y,tq.x);
  float lod=max(0.,log2(length(vec2(dot(dx,side),dot(dy,side)))*${(Gi[0]/rh).toFixed(1)})+.2), lit=0.,left=1.,sway=2.4*crest,over=smoothstep(.10,.32,rate),tone=.28-.24*over;
  for(int k=${tc-1};k>=0;k--){
    vec2 a=q+tq*((float(k)+.5)*${(1/tc).toFixed(4)}*reach),c=floor((a+swardBend(a))*${(1/ec).toFixed(5)});
    vec3 h=fract(sin(dot(c,vec2(12.71,31.17)))*vec3(43758.55,22578.15,19642.35));
    vec2 v=(c+.5+(h.xy-.5)*.80)*${ec.toFixed(3)}; v-=swardBend(v)+q; float up=dot(v,tq)*rate, size=.70+.55*h.z, y=up/(${nh.toFixed(3)}*size), x=(dot(v,sq)+.020*y*y*sway)/(${rh.toFixed(3)}*size);
    if(up<=0.||y>=1.||abs(x)>=.5)continue;
    vec2 s=textureLod(uSward,vec2((floor(h.x*3.99)+.5+(h.y>.5?x:-x)*.97)*${(1/qi).toFixed(4)},y),min(lod,5.)).rg*smoothstep(1.,.8,y);
    lit+=left*(s.y*.54+.80*s.x)*(1.+tone*(h.y-.5)); left*=1.-s.y; if(left<.03)break;
  }
  float v=mix((lit+left*.54)*${(1/z5).toFixed(4)},1.,.66*over);
  return mix(vec3(1.),v*mix(vec3(.93,1.,1.12),vec3(1.05,1.01,.92),smoothstep(.72,1.35,v))*(1.+crest*vec3(.40,.34,.19)),come);
}
`,lh=`
uniform vec3 uGustDir; uniform float uWindMean; varying float vCrest;
float meadowCrest(vec2 at){
  float along=dot(at,uGustDir.xy),over=dot(at,vec2(-uGustDir.y,uGustDir.x)),run=along-uGustDir.z;
  float crest=.5+.5*sin(.400*run+1.35*sin(.19*over+.6*sin(.05*run))+.8*sin(.083*over-.021*uGustDir.z+1.7));
  return crest*crest*(1.5-.5*crest)*smoothstep(.3,1.2,uWindMean);
}
`;var It={half:55,near:200,far:700},ch={tan:.012,max:.5},Ui=e=>e.toFixed(4),fh=.85,ms="vec2 shadeWander(vec2 p){return .30*vec2(sin(p.x*1.7+1.9*sin(p.y*.83)),sin(p.y*1.9+1.7*sin(p.x*.71+2.)));}",uh=`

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
// The same of a wider disc, so wide of the map to either side of a place in it (the lake's shade, water.js): asked at its four corners, each of which answers for ${fh.toFixed(2)} m round it. Its

float sceneSureWide(vec3 c,vec2 at,float wide){
 vec2 o=vec2(max(0.,wide-${(fh/(2*It.half)).toFixed(7)}));bool light=c.z<.99,shade=true;
 for(int i=0;i<4;i++){vec3 cell=sceneCell(at+o);light=light&&cell.z>0.;shade=shade&&c.z-.0038>cell.y;if(o.x==0.||!light&&!shade)break;o=i==1?vec2(o.x,-o.y):-o;}
 return light?1.:shade?0.:-1.;
}
float scenePcf(vec3 c,vec2 slope,float k){float sure=sceneSure(c,slope);return sure<0.?sceneFilter(c,slope,k):sure;}
#ifdef LOOK_SOFT




float sceneSoft(vec3 c,vec2 slope){
 float sure=sceneSure(c,slope);if(sure>=0.)return sure;
 float shK=4096./uShSize.x,texM=${Ui(2*It.half)}/uShSize.x,rFar=${Ui(ch.max)}/texM;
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


  float w=mix(dmin,dz/n,.25)*${Ui(It.far-It.near)}*${Ui(ch.tan)}/texM;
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
`,ro=Ja+si+`
uniform sampler2D uShMap, uShNear;
uniform vec2 uShSize;
uniform float uShOn;
uniform float uShLite;
varying vec4 vShCoord;
${uh}vec3 sceneShadeTint(float lit){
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
`,T5=`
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
`,A5=`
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
`,ln=`
#ifdef SHADE_AT_POINTS
${Ja}
uniform sampler2D uShMap, uShNear; uniform vec2 uShSize; uniform float uShOn, uShLite; varying float vShade;
${uh}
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
`;function zo(e,t,o,a,{wind:n=!1,turf:r=!1,glass:i=!1,roof:s=!1,bark:d=!1,soft:h=!1,stiff:x=!1,skim:l=!1,trim:v=!1,returns:f=!1,leafy:c=!1,low:b=!1,houseCentre:g=null,bank:E=null,ground:p=null,sward:S=!1,breeze:w=null}={}){S&&=!!(r&&p&&E&&w);let m=!!e.userData.glints,y=e.onBeforeCompile,k=e.customProgramCacheKey.bind(e);e.onBeforeCompile=_=>{y(_),(r||d||v)&&(_.uniforms.uGardenBrush=_a()),s&&(_.uniforms.uLimeTile=Jn.lime),s&&(_.uniforms.uWoodTile=pt),_.vertexShader=_.vertexShader.replace("#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )","#if 1"),s&&(_.uniforms.uCleanDay=Qn),Object.assign(_.uniforms,{uSceneSun:t,uSceneLive:a,uShMatrix:o.matrix,uShMap:o.map,uShNear:o.near,uShSize:o.size,uShOn:o.on,uShLite:o.lite}),v&&(_.uniforms.uHouseCentre={value:g},_.uniforms.uTimber=ui()),r&&p&&Object.assign(_.uniforms,p.uniforms),S&&(_.uniforms.uSward=sh(),_.uniforms.uGustDir=w.gust,_.uniforms.uWindMean=w.spd),r&&p&&E&&Object.assign(_.uniforms,{uSea:E.level,uBankTime:E.time,uBankLight:ou});let M=l&&E;M&&Object.assign(_.uniforms,{uSkimSea:E.level,uSkimTime:E.time});let z=r&&p&&!n;_.vertexShader=(S?lh:"")+(z?`uniform vec4 uHomeFrame; uniform vec2 uHomeHalf, uTreeFoot;
`+ms+`
`:"")+`varying vec2 vSceneGround; varying vec3 vSceneNormal; varying vec3 vSceneWorld;
`+(s?`varying vec3 vRoofLocal, vSlopeNormal;
`:"")+(n?"":`uniform mat4 uShMatrix; varying vec4 vShCoord;
`)+_.vertexShader.replace("#include <project_vertex>",`${s?"vRoofLocal=position; vSlopeNormal=inverseTransformDirection(normalize(normalMatrix*vec3(0.,1.,position.z>-3.52?.886:-.886)),viewMatrix);":""}
   vSceneWorld=(modelMatrix*vec4(transformed,1.)).xyz;
   vSceneGround=vSceneWorld.xz;${S?" vCrest=meadowCrest(vSceneGround);":""}
   vSceneNormal=inverseTransformDirection(normalize(transformedNormal),viewMatrix);
   ${n?"":`vShCoord=uShMatrix*vec4((modelMatrix*vec4(transformed,1.)).xyz+vSceneNormal*${s?".012":l?"mix(.025,.062,1.-clamp(dot(vSceneNormal,uSceneSun),0.,1.))":".025"}${x?"+uSceneSun*.9":""},1.);`}
   ${z?`{
     vec2 d=vSceneGround-uHomeFrame.xy, out_=max(abs(vec2(dot(d,uHomeFrame.zw),dot(d,vec2(-uHomeFrame.w,uHomeFrame.z))))-uHomeHalf,0.);
     vec2 w=shadeWander(vSceneGround)*smoothstep(.9,2.4,length(out_))*smoothstep(1.,3.,distance(vSceneGround,uTreeFoot));
     vShCoord+=uShMatrix*vec4(w.x,0.,w.y,0.); }`:""}
   #include <project_vertex>`),(x||l)&&(_.vertexShader=`uniform vec3 uSceneSun;
`+_.vertexShader),d&&(_.vertexShader=`varying vec3 vWoodRest;
`+_.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
#ifndef WOOD_REST
#define WOOD_REST position
#endif
 vWoodRest=WOOD_REST;`),_.fragmentShader=`varying vec3 vWoodRest;
`+T5+A5+Hm+Wm+Pm+Bm+_.fragmentShader,_.fragmentShader=_.fragmentShader.replace("#include <colorspace_fragment>",`#include <colorspace_fragment>
 gl_FragColor.a*=1.-barkShine;`),_.uniforms.uBarkTile=nn.tile,_.uniforms.uBarkOn=nn.on,_.uniforms.uBarkDusk=nn.dusk,_.uniforms.uBarkDay=nn.day,_.uniforms.uBarkHour=nn.hour);let u=r&&p?`uniform mat4 uShMatrix;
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
`:"",L=l?`uniform mat4 uShMatrix;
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
`:"",T=`
   ${r&&p?`


   if(cameraPosition.y<0.&&!gl_FrontFacing&&vSceneWorld.y>.9&&distance(cameraPosition,vSceneWorld)<32.){ gl_FragColor=linearToOutputTexel(vec4(outgoingLight*.55,diffuseColor.a)); return; }`:""}
   vec3 sceneKey=normalize(mix(vec3(.840,.242,.485),uSceneSun,uSceneLive));
   ${d?`{ vec3 skin=normalize(vSceneNormal),look=normalize(vSceneWorld-cameraPosition); if(dot(skin,look)>0.)skin=-skin;
     shFaces=max(sceneFacing(vSceneNormal,sceneKey),smoothstep(-.42,.12,dot(skin,sceneKey))*max(0.,dot(look,sceneKey))); }`:""}
   ${r||d||c||m?"":`shFaces=${s?"max(sceneFacing(vSlopeNormal,sceneKey),sceneFacing(vSceneNormal,sceneKey))":"sceneFacing(vSceneNormal,sceneKey)"};`}
   ${s?"shNear=1.;":""}
   float sceneVisibility=mix(1.,${r&&p?"apronShadow(vSceneGround)":l?"timberShadow()":d||x?"meadowShadowFast()":"meadowShadow()"},uSceneLive);
   ${r?"outgoingLight=sceneMeadowPigment(outgoingLight,vSceneGround);":""}
   ${S?"outgoingLight*=sward(vSceneGround,normalize(vSceneNormal),cameraPosition-vSceneWorld,vCrest);":""}
   ${r&&p?"earthEye=cameraPosition-vSceneWorld;earthHigh=vSceneWorld.y;strawFine=smoothstep(.16,.60,length(fwidth(vSceneGround)));earthSun=mix(1.,sceneVisibility,uSceneLive);outgoingLight=gardenContact(wallFoot(groundDirt(turfDepth(groundPaint(outgoingLight,vSceneGround),vSceneGround,dot(footTraffic(vSceneGround),vec2(.69,.31)),length(fwidth(vSceneGround))),vSceneGround,length(fwidth(vSceneGround))),vSceneGround,length(fwidth(vSceneGround))),vSceneGround);":""}
   ${r&&p?"outgoingLight=campDusk(vSceneGround,sodDusk(vSceneGround,outgoingLight));":""}
   ${r&&p&&E?"outgoingLight=paintBank(outgoingLight,vSceneWorld,length(fwidth(vSceneGround)));":""}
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
      outgoingLight+=rim*(1.-eve)*(.30+1.2*splitBark.g)*vec3(.74,.37,.10); outgoingLight=mix(outgoingLight,barkEdge,barkShine); }`:h?"outgoingLight=mix(outgoingLight,washingLight(outgoingLight,vSceneNormal,vSceneWorld-cameraPosition,sceneKey,sceneVisibility),uSceneLive);":c?`{
      float up=sceneFacing(vSceneNormal,sceneKey);${b?" up=mix(sceneFacing(vec3(0.,1.,0.),sceneKey),up,mix(.25,1.,sceneVisibility));":""}
      vec3 sunlit=sceneSurfaceLight(up,1.)*sceneShadeTint(up);
      vec3 sunk=sceneTurfLight(sceneVisibility)*sceneTurfTint(sceneVisibility)/(sceneTurfLight(1.)*sceneTurfTint(1.));

      float against=max(0.,dot(normalize(vSceneWorld-cameraPosition),sceneKey));
      float through=against*against*against*sceneVisibility;
      outgoingLight*=mix(vec3(1.),sunlit*mix(vec3(1.),sunk,.86)*(1.+through*vec3(.46,.42,.22))${b?"*mix(vec3(1.08,.99,.93),vec3(1.),sceneVisibility)":""},uSceneLive); }`:`outgoingLight *= mix(1.,${r?"sceneTurfLight(sceneVisibility)":"sceneSurfaceLight(sceneFacing(vSceneNormal,sceneKey),sceneVisibility)"},uSceneLive);
      outgoingLight *= mix(vec3(1.),${r?"sceneTurfTint(sceneVisibility)":"sceneShadeTint(sceneFacing(vSceneNormal,sceneKey)*sceneVisibility)"},uSceneLive);
      ${r&&p?"outgoingLight*=mix(vec3(1.),vec3(1.24,.965,.78),earthLaid*(1.-earthSun));      // (V781: earth in shade goes umber; by the grass's own cool tint it was wet cement)":""}`}
   ${f?`{ vec3 en_=normalize(vSceneNormal); float along_=dot(vSceneWorld.xz-vec2(0.,-1.),vec2(.644,-.765)), end_=max(smoothstep(.6,.8,abs(dot(en_,vec3(.644,0.,-.765)))),.75*smoothstep(.5,.9,-en_.y)*smoothstep(6.30,6.44,abs(along_-1.466))); outgoingLight*=mix(vec3(1.),vec3(.45,.42,.45),end_*(1.-smoothstep(.05,.45,sceneFacing(vSceneNormal,sceneKey)*sceneVisibility))*uSceneLive); 

      vec2 run_=vec2(along_,vSceneWorld.y+.3*dot(vSceneWorld.xz,vec2(.765,.644))); float pull_=hwNoise(run_*vec2(1.7,31.))*.65+hwNoise(run_*vec2(4.3,83.))*.35;
      outgoingLight*=mix(vec3(1.),mix(vec3(.42,.32,.25),vec3(.20,.145,.11),smoothstep(.44,.56,pull_)),1.-smoothstep(.007,.036,length(fwidth(run_)))); }`:""}
   ${v?`{ vec3 tn=normalize(vSceneNormal);
      vec2 toCentre=normalize(uHouseCentre.xz-vSceneWorld.xz);
      float under=(1.-smoothstep(-.5,-.05,tn.y));
      float inward=smoothstep(.35,.8,dot(normalize(tn.xz+vec2(1e-5)),toCentre))*(1.-smoothstep(.6,.9,abs(tn.y)));
      vec2 eave=vec2(dot(vec2(.644,-.765),vSceneWorld.xz),dot(vec2(.765,.644),vSceneWorld.xz));


      float runs=step(3.9,abs(eave.y+.644+3.5125)), soffitAt=runs==1.?eave.x:eave.y, sb=soffitAt/.118, sw=fwidth(sb), sheld=1.-smoothstep(.12,.40,sw);
      float boardTone=fract(sin(floor(sb)*12.9898+runs*78.233)*43758.5453), sj=abs(fract(sb)-.5);
      outgoingLight *= mix(1.,mix(.28,.56+.10*(boardTone-.5)*sheld,under),max(under,inward));
      outgoingLight *= 1.-under*sheld*.45*smoothstep(.455-sw,.49,sj);
      vec4 rake=texture2D(uGardenBrush,vec2(vSceneWorld.x+.54*vSceneWorld.z,vSceneWorld.y)*vec2(.39,2.3));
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
      outgoingLight *= mix(vec3(1.),vec3(.66,.56,.47),under*nearTrim); }`:""}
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
    ${go.has("house")?zm:""}

    ${Lm}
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
   ${M?"outgoingLight=waterLight(outgoingLight,vSceneWorld,normalize(vSceneNormal),sceneKey,smoothstep(-17.2,-18.6,vSceneWorld.z));":""}
  `,R=i?"vec2 q = vGlassUv;":"#include <opaque_fragment>";_.fragmentShader=(S?`#define TURF_THIN 1.
varying float vCrest;
`:"")+"uniform vec3 uSceneSun; uniform float uSceneLive; varying vec2 vSceneGround; varying vec3 vSceneNormal; varying vec3 vSceneWorld;"+(v?mi+" uniform vec3 uHouseCentre;":"")+(s?" varying vec3 vRoofLocal, vSlopeNormal; uniform float uCleanDay;"+pi+La+ii+F1+Ct:"")+(f&&!s?La:"")+`
`+ro+(r&&p?Ea+ah:"")+(r&&p&&E?au:"")+(S?ih:"")+(M?oh:"")+u+L+_.fragmentShader.replace(R,T+R)},e.customProgramCacheKey=()=>k()+"-scene-light-v713b-"+(s?"hw-":"")+(x?"stiff-":"")+(l?"skim-":"")+(c?"leafy-":"")+(b?"low-":"")+(m?"glints-":"")+(S?"sward-":"")+(f?"returns-":"")+[n,r,i,s,d,h,v,!!p,!!(r&&p&&E)].join("-"),e.needsUpdate=!0}function mh(e,t=""){return/home|tree|bench|clothes/.test(e)||/^WEB_HM_(home|bench|clothes|shore)_/.test(t)||/^WEB_Illustrated(Bark|Leaf)/.test(t)||/^WEB_petal_/.test(t)}var $i=`float sceneTurfHill(vec2 q){ return .5+.5*sin(2.3*q.x+1.7*sin(1.1*q.y+.6*q.x))*sin(2.6*q.y-1.4*sin(.9*q.x-.7*q.y)); }
`,dh=ro.slice(ro.indexOf("vec3 sceneTurfTint("),ro.indexOf("float sceneFacing("));var ph=`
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
`,vh=`
      {
        float a_=wall>.5?vPlasterLocal.y:vPlasterLocal.x, h_=vPlasterLocal.z, front_=(1.-wall)*(1.-behind), fine_=1.-smoothstep(mix(.010,.003,front_),mix(.034,.010,front_),length(fwidth(vec2(a_,h_))));
        if(fine_>0.){
          vec2 s_=vec2(a_*2.2+.45*sin(h_*2.7+a_*.6),h_*3.1+.35*sin(a_*3.3));
          float fan_=abs(fract(length(fract(s_)-vec2(.5,.0))*2.4+.37*hwNoise(floor(s_)))-.5);
          float und_=(.55*smoothstep(.0,.5,fan_)*(1.-.8*front_)+.45*hwNoise(vec2(a_*5.3,h_*7.1))-.5+.22*front_)*.14;
          float wash_=smoothstep(.60,.70,hwNoise(vec2(a_*.42,h_*.65)+7.)+.12*(hwNoise(vec2(a_*7.,h_*2.2))-.5));
          float hx_=(wall>.5||behind<.5)?9.:min(abs(a_-${(.916-.07).toFixed(3)}),abs(a_-${(2.016+.07).toFixed(3)})), hand_=exp(-pow(hx_/.22,2.))*exp(-pow((h_-1.05)/.32,2.))+.6*exp(-pow((a_-1.84)/.12,2.))*exp(-pow((h_-1.02)/.10,2.));
          hand_*=.55+.45*hwNoise(vec2(a_*23.,h_*23.));
          vec3 lf_=vec3(1.+und_)*mix(vec3(1.),vec3(1.10,1.10,1.12),wash_*.85)*mix(vec3(1.),vec3(.78,.76,.73),min(1.,hand_)*.75);

          float px_=length(fwidth(vec2(a_,h_))), craze_=smoothstep(.64,.74,hwNoise(vec2(a_*.45,h_*.55)+11.+3.*wall))*(1.-smoothstep(.20,.45,h_));
          craze_=max(craze_,smoothstep(.70,.78,hwNoise(vec2(a_*.38,h_*.42)+29.))*.8);
          float cl_=hwNoise(vec2(a_*2.6,h_*1.9)+.35*vec2(hwNoise(vec2(a_*9.,h_*7.)),hwNoise(vec2(a_*7.,h_*9.)+5.))), w_=.0016+.0010*hwNoise(vec2(a_*31.,h_*29.));
          float g_=max(length(vec2(dFdx(cl_),dFdy(cl_)))/max(px_,1e-5),.05), dm_=abs(cl_-.5)/g_;
          float hair_=craze_*(1.-smoothstep(.5*w_,.5*w_+px_,dm_))*min(1.,.0035/max(px_,.0015));
          float sp_=(1.-smoothstep(.04,.34,h_+.06*hwNoise(vec2(a_*5.,3.))))*smoothstep(.70,.80,hwNoise(vec2(a_*70.,h_*85.))+.20*hwNoise(vec2(a_*9.,h_*6.)));
          lf_*=1.-.34*hair_; lf_*=mix(vec3(1.),vec3(.70,.64,.58),sp_*.55);
          outgoingLight*=mix(vec3(1.),lf_,fine_);
        }
      }
`,xh=`
      { float lo_=dot(square,key), a_=wall>.5?vPlasterLocal.y:vPlasterLocal.x, h_=vPlasterLocal.z, near_=1.-smoothstep(.012,.032,length(fwidth(vec2(a_,h_))));
        float rake_=(1.-smoothstep(.12,.60,lo_))*smoothstep(.0,.06,lo_)*smoothstep(.02,.30,light)*near_*(1.-uNoSun);
        if(rake_>.004){
          vec2 s_=vec2(a_*1.7+.30*sin(h_*2.3),h_*4.6+.40*sin(a_*1.9));
          float H_=.0065*hwNoise(s_)+.0030*hwNoise(s_*2.3+3.1)+.0010*hwNoise(vec2(a_*13.,h_*17.));
          vec3 dx_=dFdx(vPlasterWorld), dy_=dFdy(vPlasterWorld), r1_=cross(dy_,square), r2_=cross(square,dx_); float det_=dot(dx_,r1_);
          vec3 gr_=(dFdx(H_)*r1_+dFdy(H_)*r2_)/(abs(det_)>1e-9?det_:1e-9);
          float ratio_=clamp(dot(normalize(square-gr_),key)/max(lo_,.06),.55,1.45);
          outgoingLight*=mix(1.,ratio_,rake_); } }
`,Vi=e=>e<0?`(${e.toFixed(3)})`:e.toFixed(3),hh=[...ti.filter(e=>e[0]==="back").map(e=>[e[1],e[2],e[3],e[4]]),[.916,2.016,.25,2.7]],gh=`
      if(uNoSun>0.&&behind>.5){
        float a_=vPlasterLocal.x, h_=vPlasterLocal.z, keep_=0.;
        ${hh.map(([e,t,o,a],n)=>`{ vec2 d_=vec2(max(max(${Vi(e)}-a_,a_-${Vi(t)}),0.),.62*max(${Vi(o)}-h_,0.)+1.6*max(h_-${Vi(a)},0.)); keep_=max(keep_,exp(-dot(d_,d_)/${(n===hh.length-1?.5:.22).toFixed(2)})); }`).join(`
        `)}
        keep_=max(keep_,smoothstep(.0,.05,dot(lamp_,eye_)));
        outgoingLight*=mix(vec3(1.),vec3(.27,.33,.50),uNoSun*smoothstep(.0,.5,long_)*(1.-light)*(1.-keep_));
      }
`,wh=`
      { float east_=wall*step(.5*(uWearBounds.x+uWearBounds.z),q.x), k_=uCleanDay*(1.-smoothstep(.10,.55,light))*max(east_*(1.-long_),behind*(1.-wall)*long_)*2.;
        outgoingLight*=mix(vec3(1.),vec3(1.40,1.20,.95),min(k_,1.)); }
`;var yh=`


float sideDabs(vec2 p, float px) {
  vec2 at = (p - vec2(5.35, 1.95)) / vec2(1.75, 1.70); at = vec2(at.x + .30 * at.y, at.y); float heap = exp(-dot(at, at));
  float way = .5 * (hwNoise(p * .9 + vec2(0., 4.)) - .5), cloud = .62 * hwNoise(vec2(p.x * .62 + way, p.y * .95 - way)) + .38 * hwNoise(vec2(p.x * 1.7 + 9., p.y * 2.3 + way));
  return (.032 + .37 * heap) * (.35 + 1.3 * cloud) * smoothstep(.10, .45, p.y);
}
`;var ji=Ya?"*(1.-dmMask(vPlasterLocal.xy))":"",R5=go.has("house"),bh={front:4.24,rear:4.28};function _h(e,t,o,a,n,r,i){let s=h=>new t.Color(...h.map(x=>x/255)).convertSRGBToLinear(),d={uPlasterCenter:{value:new t.Vector3(...o.center)},uPlasterLit:{value:s(o.lit_srgb)},uFrontLit:{value:s(o.front_lit_srgb||o.lit_srgb)},uPlasterShade:{value:s(o.shade_srgb)},uRearShade:{value:s(o.rear_shade_srgb)},uPlasterMedian:{value:s(o.source_median_srgb)},uWearBounds:{value:new t.Vector4(...o.weathered_corners)},uSideTextureStrength:{value:o.side_texture_strength??.22},uGablePaint:{value:e.name.startsWith("WEB_HM_home_plaster_38")?1:0},uGableMedian:{value:s([127,128,110])},uPlasterSun:a,uPlasterLive:i,uWallSun:Qa,uNoSun:Wt,uLanternOn:er,uCleanDay:Qn,uLimeTile:Jn.lime,uWallTile:pt,uShMatrix:n.matrix,uShMap:n.map,uShNear:n.near,uShSize:n.size,uShOn:n.on,uShLite:n.lite,uHwOpen:eo.rect,uHwOpenSpan:eo.span,uHwOpenNo:eo.no,uHwOpenKind:eo.kind};Qr.sun=a,Qr.live=i,e.onBeforeCompile=h=>{Object.assign(h.uniforms,d),h.vertexShader=`uniform mat4 uShMatrix; uniform vec4 uWearBounds; varying float vQuietSide; uniform vec3 uPlasterCenter; varying vec4 vShCoord;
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
`+pi+ii+La+Mm+tr+yh+U1+wl+r.replaceAll("vShCoord.xyz/vShCoord.w","plasterSh.xyz/plasterSh.w")+h.fragmentShader.replace("#include <opaque_fragment>",`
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

      visibility*=1.-min(1.,2.*turn)*smoothstep(4.36,4.50,vPlasterLocal.z)${ji};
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



      float nearEave=(1.-smoothstep(.06,.42,4.39-vPlasterLocal.z))*step(vPlasterLocal.z,4.43)${ji};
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
      ${km}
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


${gh}
${wh}

${xh}
${Sm}

${ph}

${vh}


      outgoingLight=mix(outgoingLight,vec3(.046,.027,.017),behind*longWall*smoothstep(4.44,4.48,vPlasterLocal.z)${ji});
      ${R5?`{




        float zb=vPlasterLocal.z, fw=max(.007,fwidth(zb));
        float eaveEdge=mix(mix(${bh.rear},${bh.front},front),4.16,smoothstep(.055,.14,fw));
        float band=smoothstep(eaveEdge-fw,eaveEdge+fw,zb)*step(zb,4.43)*longWall${ji};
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
      #include <opaque_fragment>`)},e.customProgramCacheKey=()=>"limewash-relief"}var D5={z:.958,top:4.55},N5={z:.99,top:4.538};function Sh({v:e,tri:t,grain:o}){let a=Go[0],n=(a.x[0]+a.x[1])/2,r=9794382,i=7096885,s=(v,f,c,b,g)=>{t(v,f,c,g),t(v,c,b,g)};function d(v,f,c,b,g,E,p,S,w,m,y=!1){let k=z=>[[-1,-1],[1,-1],[1,1],[-1,1]].map(([u,L])=>{let T=u*g/2,R=L*E/2,A=v(f+T,c+R,b+z);return A.uv=y?[R+c,T+f+z,.8]:[T+f,R+c+z,.8],A}),_=k(0),M=k(p);o(z=>z.uv),s(...M,S),s(..._.slice().reverse(),w);for(let z=0;z<4;z++){let u=(z+1)%4;s(_[z],_[u],M[u],M[z],z===2?m:w)}o(null)}function h(v,f){let c=-6.91+.558*f,b=4.218,g=.683*f,E=(_,M=0)=>{let z=.043-M;return[v(c-z,b+M,_),v(c+z,b+M,_),v(c+z,b+.144,_),v(c-z,b+.144,_)]},p=E(.01),S=E(.244),w=E(.25,.005);for(let _ of[0,1,3]){let M=(_+1)%4;o(z=>[z.z+g,(_?z.y:z.x)+.59*g,.8]),s(p[_],p[M],S[M],S[_],i),s(S[_],S[M],w[M],w[_],r)}let m=.33*Math.sin(f*2.64);o(_=>{let M=_.x-n-c,z=M/.038+m;return[g+1.6*M,.37*g+.87*(_.y-b)-.016*z*z,.9]});let y=w[0],k=w[3];for(let _=1;_<=4;_++){let M=w[0].clone().lerp(w[1],_/4),z=w[3].clone().lerp(w[2],_/4);s(y,M,z,k,r),y=M,k=z}o(null)}function x(){let v=(f,c,b)=>e(n+f,c,a.hinge[1]+b);for(let f=0;f<23;f++)h(v,f);l(e,D5)}function l(v,{z:f,top:c}){let b=-5.355,g=0;for(;b<8.285;){let E=Math.min(.36+.13*(.5+.5*Math.sin(g*2.39)),8.285-b),p=c+.006*Math.sin(g*1.73),S=.004*Math.sin(g*3.1+.6);d(v,b+E/2,(p+c-.08)/2,f-.03+S,E+.001,p-c+.08,.03,[10324588,10982517,9732452][g%3],8219731,11574396),b+=E,g++}d(v,1.465,c-.041,f-.1,13.2,.16,.012,3023128,3023128,3023128)}return{porch:x,rear:()=>l((v,f,c)=>e(2.93-v,f,-7.025-c),N5)}}function Eh(e){for(let t=0;t<e.count;t++){let o=e.getZ(t),a=e.getY(t),n=Math.min(5.36-.8167*o,11.108+.8167*o)-.085;a>n&&a>4.3&&e.setY(t,n)}}var Oa={y:[4.25,4.48],z:[-8.11,-7.76],x:[-4.89,7.82]},br={v:.508,height:.056,run:.42};function Mh(e){let{position:t,uv:o}=e.attributes,a=e.index,n=new Set,r=new Set;for(let s=0;s<a.count;s+=3){let d=[a.getX(s),a.getX(s+1),a.getX(s+2)],h=d.every(x=>(t.getX(x)<-4.95||t.getX(x)>7.87)&&t.getY(x)>4.3&&o.getY(x)>.74&&o.getY(x)<.775);d.forEach(x=>(h?n:r).add(x))}let i=0;for(let s of n)if(!r.has(s)){let d=t.getX(s),h=t.getY(s),x=t.getZ(s),l=h+.8167*Math.abs(x+3.5125)-8.057,v=Math.min(1,Math.max(0,d<0?-4.98-d:d-7.91)/.4);o.setXY(s,x*br.run,br.v+br.height*Math.min(1,Math.max(0,v>.9?.5+l*3.2:v*.5))),i++}return{count:i,shared:n.size-i}}function kh(e){let{position:t,uv:o}=e.attributes,a=e.index,n=v=>{let f=t.getX(v),c=t.getY(v),b=t.getZ(v);return(f<Oa.x[0]||f>Oa.x[1])&&c>Oa.y[0]&&c<Oa.y[1]&&b>Oa.z[0]&&b<Oa.z[1]},r=v=>t.getX(v)>7.89&&t.getY(v)>.004&&t.getY(v)<.09&&t.getZ(v)>-5.85&&t.getZ(v)<-4.57,i=v=>t.getX(v)>7.88&&t.getX(v)<7.915&&t.getZ(v)>.705&&t.getZ(v)<.74&&t.getY(v)>3.9&&t.getY(v)<4.74,s=new Set,d=new Set,h=0,x=0;for(let v=0;v<a.count;v+=3){let f=[a.getX(v),a.getX(v+1),a.getX(v+2)];if(f.every(r)){for(let b=1;b<3;b++)a.setX(v+b,f[0]);h++}if(f.every(i)){for(let b=1;b<3;b++)a.setX(v+b,f[0]);x++}let c=f.every(n)?s:d;f.forEach(b=>c.add(b))}let l=0;for(let v of s)if(!d.has(v)){let f=t.getX(v),c=t.getY(v),b=t.getZ(v);o.setXY(v,(f+b)*br.run,br.v+br.height*(c-Oa.y[0])/(Oa.y[1]-Oa.y[0])),l++}return{count:l,shared:s.size-l,planks:h,ribbons:x}}function zh(e,t,o,a=[],n=!1,r=!0){let i=(_,M,z)=>new e.Vector3(_,M,z),s=[],d=[],h=[],x=null;function l(_,M,z,u){let L=new e.Color(u);for(let T of[_,M,z])s.push(T.x,T.y,T.z),d.push(L.r,L.g,L.b),x?h.push(...x(T)):h.push(0,0,0)}function v(_,M,z,u){let L=M.clone().sub(_).normalize(),T=L.clone().cross(Math.abs(L.z)<.9?i(0,0,1):i(0,1,0)).normalize(),R=L.clone().cross(T),A=D=>T.clone().multiplyScalar(z*Math.cos(D*Math.PI/3)).addScaledVector(R,z*Math.sin(D*Math.PI/3));for(let D=0;D<6;D++){let N=A(D),O=A(D+1),W=_.clone().add(N),P=M.clone().add(N),F=_.clone().add(O),U=M.clone().add(O);l(W,F,P,u),l(F,U,P,u),l(M,P,U,u)}}function f(_){let M=new e.BufferGeometry;M.setAttribute("position",new e.Float32BufferAttribute(s,3)),M.setAttribute("color",new e.Float32BufferAttribute(d,3)),M.computeVertexNormals(),M.computeBoundingBox(),M.computeBoundingSphere();let z=new e.MeshBasicMaterial({vertexColors:!0,side:e.DoubleSide});M.setAttribute("mill",new e.Float32BufferAttribute(h,3)),z.customProgramCacheKey=()=>"painted-sills",z.onBeforeCompile=L=>{L.uniforms.uWoodTile=pt,L.vertexShader=`attribute vec3 mill; varying vec3 vMill;
`+L.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vMill=vec3(mill.xy,mill.z*mix(.12,1.,smoothstep(-.8,-.3,normal.y)));      // (hardly any brush on an underside: its pale coat was a smear in the deepest shade)`),L.fragmentShader=Ct+`varying vec3 vMill;
`+L.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>

        float pxMill=max(length(dFdx(vMill)),length(dFdy(vMill))); vec3 oldWood=woodPaint(diffuseColor.rgb*vec3(1.55,1.46,1.26),vMill.xy,0.,.30,pxMill);
        vec3 worn=oldWood*vec3(.70,.60,.50); float mid=max(dot(diffuseColor.rgb,vec3(.62,.60,.22)),.004); worn*=clamp(pow(max(dot(worn,vec3(.36,.52,.12)),.0005)/mid,.75)*1.12,.22,1.45);
        oldWood=mix(worn,oldWood,smoothstep(.010,.045,pxMill));
        diffuseColor.rgb=mix(diffuseColor.rgb,oldWood,vMill.z);`)},t(z),ir(z);let u=new e.Mesh(M,z);return u.name=_,u.userData.doorHardware=!1,u.userData.houseWarp=!0,u.userData.keepPainted=!0,u.receiveShadow=!0,o.add(u),u}let c=_=>{let M=_.geometry.boundingBox;return M.max.x-M.min.x<M.max.z-M.min.z?"gable":M.min.z>-3.52?"front":"rear"},b=0;function g(_,M,z,{door:u,pair:L,wall:T,underEave:R,sunk:A=0}){let D=M/2,N=z/2,O=u?.092:.066,W=[4601385,11045210,7760717,11835493,5589042];function P(G,H,B,I,Z,ae,ee,te=W){let j=Z/2,J=Math.min(.011,j*.42),ne=[[-j,ae],[-j,ee-J],[-j+J,ee],[j-J,ee],[j,ee-J],[j,ae]],Q=++b*.381;function re(se){return ne.map(([pe,xe])=>{let ue=G?_(H+pe,B+se,xe):_(H+se,B+pe,xe);return ue.boardUV=[se+Q,pe+xe*.46+Q*.37,1],ue})}let oe=re((G?-1:1)*I/2),Y=re((G?1:-1)*I/2);x=se=>se.boardUV;for(let se=0;se<5;se++)l(oe[se],oe[se+1],Y[se],te[se]),l(Y[se],oe[se+1],Y[se+1],te[se]),se>0&&se<5&&(l(oe[0],oe[se],oe[se+1],6047541),l(Y[0],Y[se],Y[se+1],7559744));x=null}let F=[3615524,7821113,5325358,8874305,4272676],U=D+(u?.006:-.025),$=2*(U+O);for(let G of[-1,1]){let H=G*(U+O/2);P(!0,H,0,z,O,-.028,.053-A),P(!0,G*(U+.008),0,z,.016,.049,.067,F);for(let B of[N-.072,.082-N])v(_(H,B,.05),_(H,B,.058),.007,5193004)}if(R)T==="front"?(P(!1,0,N+.028,$,.056,-.026,.065),b+=2,P(!1,0,N+.064,$+.056,.022,.008,.094,F)):(b+=3,P(!1,0,N+.069,$+.104,.022,.008,.118,F));else{if(P(!1,0,N+.031,$,.062,-.026,.064),P(!1,0,N+.069,$+.044,.018,-.019,.077,F),P(!1,0,N+.095,$+.106,.034,-.025,u?.16:.108),L&&P(!0,0,0,z,.082,-.012,.063),u||L)return;P(!1,0,N+.117,$+.119,.013,.008,.116,F)}for(let G of[-N*.685,N*.67]){let H=U-.011;v(_(H,G-.042,.071),_(H,G+.042,.071),.012,5784622),v(_(H,G+.028,.071),_(H,G+.043,.071),.013,12095838)}if(T==="front"){P(!1,0,-N-.026,$,.055,-.026,.053);return}P(!1,0,-N-.063,$-.071,.072,-.032,.054,F),P(!1,0,-N-.015,$+.102,.049,-.036,.157),P(!1,0,-N-.047,$+.067,.017,.021,.135,F);for(let G of[-1,1]){let H=G*(D-.053),B=[[-.055,.04],[-.055,.13],[-.082,.13],[-.11,.084],[-.178,.061],[-.178,-.016]],I=ee=>B.map(([te,j])=>_(H+ee*.025,te-N,j)),Z=I(-1),ae=I(1);for(let ee=1;ee<Z.length;ee++)l(Z[ee-1],ae[ee-1],Z[ee],5323305),l(ae[ee],ae[ee-1],Z[ee],6769974),ee>1&&(l(Z[0],Z[ee-1],Z[ee],5654063),l(ae[0],ae[ee-1],ae[ee],8480330))}}let E={front:"front",rear:"back"};function p(_,M){let z=ti.findIndex(([u,L,T,R,A])=>{let D=_==="gable"?M.z:M.x;return(_==="gable"?(u==="east"||u==="west")&&u==="east"==M.x>1.47:u===E[_])&&D>L-.01&&D<T+.01&&M.y>R&&M.y<A});return z<0?null:_n.value?.[A1(z)+(r?"":"_far")]??null}let S={11:[4601385,9072976,11835493],12:[6642800,9076104,10916995],13:[4864555,9072976,10783328],14:[4075558,9072976,11046498],15:[4601385,9072976,11835493],16:[4864555,8021064,11046498]};function w({pos:_,made:M,index:z}){let u=R=>{let A=i(_[R*3],_[R*3+1],_[R*3+2]);return A.boardUV=[M[R*3],M[R*3+1]*2.2,1],A},L=i(),T=i();x=R=>R.boardUV;for(let R=0;R<z.length;R+=3){let A=u(z[R]),D=u(z[R+1]),N=u(z[R+2]),O=L.subVectors(D,A).cross(T.subVectors(N,A)).normalize(),W=Math.round(M[z[R]*3+2]),[P,F,U]=S[W]??S[11],$=new e.Color(O.y<-.55?P:O.y>.55?U:F);O.y>-.55&&O.y<.55&&$.lerp(new e.Color(P),.35*Math.max(0,-O.y)/.55).lerp(new e.Color(U),.25*Math.max(0,O.y)/.55);let G=x;W===12&&(x=null),l(A,D,N,$.getHex()),x=G}x=null}function m(_,M,z){let u=M/2,L=z/2,T=u-.025-.011;for(let R of[-L*.685,L*.67])v(_(T,R-.042,.03),_(T,R+.042,.03),.012,5784622),v(_(T,R+.028,.03),_(T,R+.043,.03),.013,12095838)}let y=Sh({v:i,tri:l,grain:_=>{x=_}}),k={};for(let _ of[...a].sort((M,z)=>c(M).localeCompare(c(z)))){let W=function($,G,H,B,I){let Z=H*.5,ae=[[-B,-.003],[-B,I-.005],[-B*.65,I],[B*.65,I],[B,I-.005],[B,-.003]],ee=ae.map(([J,ne])=>$?O(G+J,-Z,ne):O(-Z,G+J,ne)),te=ae.map(([J,ne])=>$?O(G+J,Z,ne):O(Z,G+J,ne)),j=$?[5850677,11963478,8875340,7689017,4732968]:[4732968,6900789,9466704,13609586,9598543];for(let J=0;J<5;J++)l(ee[J],ee[J+1],te[J],j[J]),l(te[J],ee[J+1],te[J+1],j[J])},M=c(_),z=k[M]??={start:s.length/3,count:0};if(!z.count&&n&&M!=="gable"){M==="front"?y.porch():y.rear();let $=Go[M==="front"?0:1];g((G,H,B)=>i(($.x[0]+$.x[1])/2+$.side*G,($.y[0]+$.y[1])/2+H,$.hinge[1]+$.side*B),$.x[1]-$.x[0],$.y[1]-$.y[0],{door:!0,sunk:M==="rear"?.035:0})}let u=_.geometry.boundingBox,L=u.getCenter(i()),T=u.getSize(i()),R=T.z>T.x,A=R?i(Math.sign(L.x-1.47),0,0):i(0,0,Math.sign(L.z+3.52)),D=i(0,1,0).cross(A),N=Math.max(T.x,T.z),O=($,G,H)=>L.clone().addScaledVector(D,$).addScaledVector(A,H).setY(L.y+G),P=z1(L,T);v(O(-.038,P.at+.005,.036),O(.022,P.at+.005,.036),.009,6705206),v(O(.018,P.at+.005,.036),O(.03,P.at+.028,.04),.01,11962696),W(!0,0,.94*T.y,.016*N,.026),W(!1,P.at,.91*N,.009*P.size,.02);for(let $ of[-1,1])W(!0,$*.452*N,.94*T.y,.012*N,.022),W(!1,$*.462*T.y,.92*N,.008*T.y,.023);let F=M==="rear"&&L.y<2.4&&L.x>3,U=p(M,L);U?(F?L.x<4.666&&w(U):m(O,N,T.y),F||w(U)):F?L.x<4.666&&g(($,G,H)=>O($-N*.5,G,H),2*N,T.y,{pair:!0}):g(O,N,T.y,{wall:M,underEave:!R&&L.y>2.4}),z.count=s.length/3-z.start}s.length&&(f("window_beads").userData.sashRanges=k)}var{sin:Vo,cos:Tn,PI:ha,min:_r,max:Ki,hypot:Lh}=Math,oc=2*ha,Dh=100,Nh=200,B5={wood:0,arris:1,end:2,iron:3,pane:4,turned:5,brass:6,dark:7,lamp:8,copper:9,sill:10},Ge=B5,ac={front:{planks:[.212,.222,.236,.216,.206],straps:[.268,1.622],ledge:.062,light:il.front,hand:[.962,.985],ring:!0,pale:[.59,.388,.184],deep:[.328,.178,.068]},rear:{planks:[.214,.226,.22,.232,.208],straps:[.268,1.622],ledge:.066,light:il.rear,hand:[.968,.985],ring:!1,pale:[.455,.228,.094],deep:[.232,.098,.038]}},nc=e=>[e.x[1]-e.x[0],e.y[1]-e.y[0]];function Bh(e,t){let[o,a]=nc(t),n=(h,x,l)=>[t.x[0]+h,t.y[0]+x,t.hinge[1]+t.side*l],r=[],i=e.count;e.shift=h=>{let x=n(...h);return r.push(x),x};function s(h,x){let l=e.index.length,v=n(...h);x();let f=0;for(let c=l;c<e.index.length;c+=3){let[b,g,E]=[0,1,2].map(p=>r[e.index[c+p]-i].map((S,w)=>S-v[w]));f+=b[0]*(g[1]*E[2]-g[2]*E[1])+b[1]*(g[2]*E[0]-g[0]*E[2])+b[2]*(g[0]*E[1]-g[1]*E[0])}if(f<0)for(let c=l;c<e.index.length;c+=3){let b=e.index[c+1];e.index[c+1]=e.index[c+2],e.index[c+2]=b}}function d(h,[x,l],v,f,{r:c=.005,id:b=1,kind:g=Ge.wood,edges:E=[g,g],rows:p=4,dip:S=0,ends:w=!0}={}){let m=(v[0]+v[1])/2,y=(v[1]-v[0])/2,k=(x+l)/2,_=(R,A)=>S&&A>m?S*Ki(0,1-((R-k)/(.4*(l-x)))**2)**2:0,M=(R,A,D)=>{let N=A-_(R,A);return h==="y"?[A,R,D]:[R,N,D]},z=c>0,u=z?[[[v[0]+c,f[1]],[v[1]-c,f[1]],g],[[v[1]-c,f[1]],[v[1],f[1]-c],Ge.arris],[[v[1],f[1]-c],[v[1],f[0]+c],E[1]],[[v[1],f[0]+c],[v[1]-c,f[0]],Ge.arris],[[v[1]-c,f[0]],[v[0]+c,f[0]],g],[[v[0]+c,f[0]],[v[0],f[0]+c],Ge.arris],[[v[0],f[0]+c],[v[0],f[1]-c],E[0]],[[v[0],f[1]-c],[v[0]+c,f[1]],Ge.arris]]:[[[v[0],f[1]],[v[1],f[1]],g],[[v[1],f[1]],[v[1],f[0]],E[1]],[[v[1],f[0]],[v[0],f[0]],g],[[v[0],f[0]],[v[0],f[1]],E[0]]],L=([R,A])=>[_r(v[1]-c,Ki(v[0]+c,R)),_r(f[1]-c,Ki(f[0]+c,A))],T=z?[[x,x+c,1,0],[x+c,l-c,p],[l-c,l,1,1]]:[[x,l,p]];e.id=b,s(M(k,m,(f[0]+f[1])/2),()=>{for(let[R,A,D]of u)for(let[N,O,W,P]of T)e.net(W,1,(F,U)=>{let $=[R[0]+(A[0]-R[0])*F,R[1]+(A[1]-R[1])*F],G=N+(O-N)*U;(P===0&&U===0||P===1&&U===1)&&($=L($)),e.put(M(G,...$),G-k,$[0]-m,P===void 0?D:Ge.arris)});if(w)for(let R of[x,l])e.net(1,1,(A,D)=>e.put(M(R,v[0]+c+A*2*(y-c),f[0]+c+D*(f[1]-f[0]-2*c)),A*2*y,D*(f[1]-f[0]),Ge.end));if(w){let R=e.index.length;for(let A=R-6;A<R;A+=3){let D=e.index[A+1];e.index[A+1]=e.index[A+2],e.index[A+2]=D}}})}return{W:o,H:a,at:n,solid:s,stock:d}}function Th(e,t,o){let{a,y:n,w:r,tall:i}=e,s=r+o;if(!i)return Array.from({length:t+1},(x,l)=>[a+s*Tn(l/t*oc),n+s*Vo(l/t*oc)]);let d=Array.from({length:t-5},(x,l)=>[a+s*Tn(l/(t-6)*ha),n+.04+s*Vo(l/(t-6)*ha)]),h=n-i-o;return[...d,d.at(-1),[a-s,h],[a-s,h],[a+s,h],[a+s,h],d[0]]}function H5(e,t,o){let a=ac[t.id],{W:n,H:r,solid:i,stock:s}=Bh(e,t),d=-.045,h=o&&Xn.value,x=0;a.planks.forEach((p,S)=>{let w=S===a.planks.length-1,m=w?n:x+p,y=.0011*Vo(S*2.4+1);s("y",[.004,r],[x,m],[d-y,y],{r:o?.0058:0,id:S+1,edges:[S?Ge.dark:Ge.wood,w?Ge.wood:Ge.dark],rows:4}),x=m});for(let[p,S]of a.straps.entries()){let w=(a.ledges||a.straps)[p];s("a",[.046,n-.046],[w-a.ledge,w+a.ledge],[d-.03,d+.001],{r:o?.009:0,id:8+p,rows:4});let m=[[0,.01806],[.012,.02494],[.04,.02451],[.08,.02107],[.128,.01591],[.162,.01075],[.172,.00903],[.18,.01161],[.1888,.01935],[.1984,.02451],[.2088,.02236],[.2192,.01419],[.2288,.005332],[.2336,688e-6]],y=o?m:m.filter((k,_)=>[0,1,4,6,9,11,13].includes(_));if(e.id=20+p,i([.11,S,-.002],()=>{for(let k=0;k<(o?4:1);k++)e.net(y.length-1,1,(_,M,z,u)=>{let[L,T]=y[u],R=_r(.0042,T*.45),A=.0062-.0016*L/.23,D=o?[[-T,-.002],[-T+R,A],[0,A+(L>.176?.0036:.0012)],[T-R,A],[T,-.002]][k+z]:[z?T:-T,.005];e.put([L,S+D[0],D[1]],L,D[0],Ge.iron)})}),h?i([0,S,0],()=>Zn(h.knuckle,([k,_,M])=>[k,S+_,M],e.put,e.index)):i([0,S,0],()=>e.turned([0,S,0],[0,1,0],o?[[-.071,0],[-.065,.0105],[-.057,.007],[-.055,.0128],[-.019,.0128],[-.019,.0116],[.019,.0116],[.019,.0128],[.055,.0128],[.057,.007],[.065,.0105],[.071,0]]:[[-.066,0],[-.066,.012],[.066,.012],[.066,0]],Ge.iron,o?8:5)),o)for(let k of[.046,.118])i([k,S,.004],()=>e.turned([k,S,.004],[0,0,1],[[0,.0088],[.0048,.007],[.007,0]],Ge.iron,7));if(o)for(let k=0;k<5;k++){let _=.105+k*(n-.21)/4;i([_,w,d-.029],()=>e.turned([_,w,d-.029],[0,0,-1],[[0,.008],[.0046,0]],Ge.iron,6))}}if(h){e.id=10;let p=h["brace_"+t.id];i([n/2,r/2,d-.011],()=>Zn(p,([S,w,m])=>[S,w,d-m],e.put,e.index))}e.id=9,h?i([n/2,.03,.015],()=>{let{pos:p,index:S}=h.weather,w=[];for(let m=0;m<p.length;m+=3){let y=p[m]<0?.035+p[m]+.1:n-.01+p[m]-.1;w.push(e.put([y,p[m+1],p[m+2]],y-n/2,p[m+1],Ge.wood))}for(let m of S)e.index.push(w[m])}):s("a",[.035,n-.01],[.006,o?.056:.05],[0,.028],{r:o?.004:0,id:9,rows:o?3:1,ends:o});let{light:l}=a,v=o?l.tall?30:28:14;for(let[p,S]of[[.001,1],[d-.001,-1]]){e.id=30+S;let w=o?[[0,0],[0,.0175],[.005,.0228],[.0115,.0232],[.0185,.0155],[.026,.0133],[.0315,0]]:[[0,0],[.004,.022],[.022,.02],[.0315,0]],m=0,y=w.map(([z])=>Th(l,v,z));i([l.a,l.y,p],()=>e.net(w.length-1,y[0].length-1,(z,u,L,T)=>{L||(m=T?m+Lh(w[T][0]-w[T-1][0],w[T][1]-w[T-1][1]):0),e.put([...y[T][L],p+S*w[T][1]],z*(l.tall?1.05:.75),m,Ge.turned)}));let k=Th(l,v,.001),_=p+S*.003;i([l.a,l.y,p-S*.02],()=>{let z=e.put([l.a,l.y,_],0,0,Ge.pane),u=k.map(([L,T])=>e.put([L,T,_],L-l.a,T-l.y,Ge.pane));for(let L=1;L<u.length;L++)e.index.push(z,u[L-1],u[L])});let M=(z,u,L)=>s(z,u,[L-.0055,L+.0055],S>0?[_-.002,_+.0105]:[_-.0105,_+.002],{r:o?.003:0,id:40,kind:Ge.turned,rows:1,ends:!1});l.tall?(M("y",[l.y-l.tall,l.y+.04+l.w],l.a),M("a",[l.a-l.w,l.a+l.w],l.y+.012)):(M("y",[l.y-l.w,l.y+l.w],l.a),M("a",[l.a-l.w,l.a+l.w],l.y))}let[f,c]=a.hand,b=o&&Xn.value;for(let[p,S]of[[.001,1],[d-.001,-1]]){e.id=50;let w=(y,k)=>i(k,()=>Zn(b[y],([_,M,z])=>[f+_,c+M,p+S*z],e.put,e.index)),m=(y,k)=>1+(k<.45?(a.ring?.115:.05)*Tn((a.ring?4:6)*y):0);if(b?w(a.ring?"rose4":"rose6",[f,c,p+S*.004]):i([f,c,p],()=>e.turned([f,c,p],[0,0,S],o?[[0,.046],[.0034,.046],[.0062,.041],[.008,.029],[.0145,.0212],[.0205,.0195]]:[[0,.046],[.006,.04],[.0205,.019]],Ge.iron,o?20:8,m)),o){let y=c-.118;i([f,y,p],()=>e.turned([f,y,p],[0,0,S],[[0,.026],[.0028,.025],[.004,.021],[.0044,0]],Ge.iron,18,k=>1/Lh(Tn(k)/.62,Vo(k)/1.25)*1)),i([f,y,p],()=>e.turned([f,y+.006,p+S*.0046],[0,0,S],[[0,.0058],[2e-4,0]],Ge.dark,10)),i([f,y,p],()=>e.net(1,1,(k,_)=>e.put([f+(k-.5)*(.004+.004*(1-_)),y-.013+_*.018,p+S*.0048],0,0,Ge.dark)))}if(e.id=50+Dh,b)w("boss",[f,c,p+S*.033]),a.ring?w("ring",[f,c-.04,p+S*.028]):w("lever",[f-.07,c,p+S*.04]);else if(i([f,c,p+S*.019],()=>e.turned([f,c,p+S*.019],[0,0,S],o?[[0,.0165],[.006,.0165],[.0085,.0145],[.0165,.0162],[.0245,.013],[.028,0]]:[[0,.016],[.026,.012],[.028,0]],Ge.iron,o?12:6)),a.ring){let k=o?20:10,_=Array.from({length:k+1},(M,z)=>{let u=z/k*oc+ha/2;return[f+.046*Tn(u),c-.046+.006+.046*Vo(u),p+S*(.03-.012*(1-Vo(u)))]});i([f,c-.046,p+S*.03],()=>e.cord(_,M=>.0056+.0026*Vo(ha*M)**4,Ge.iron,o?6:4,null,[0,0,1]))}else{let y=o?15:6,k=Array.from({length:y+1},(_,M)=>{let z=M/y,u=Ki(0,z-.8)/.2;return[f-.15*_r(z/.8,1)-.013*Vo(u*ha*.9),c+.01*Vo(z*ha)-.005*z-.016*(1-Tn(u*ha*.9)),p+S*(.034+.01*Vo(_r(1,z*2.2)*ha/2))]});i([f-.07,c,p+S*.04],()=>e.cord(k,_=>_<.001||_>.999?4e-4:.0118-.0052*_+.0022*Vo(ha*_r(1,_/.8))**2,Ge.iron,o?8:5,_=>1+.16*Tn(2*_),[0,0,1]))}}let g=d-.003,E=c+.064;if(s("a",[n-.315,n-(Xn.value?.049:.031)],[E-.0085,E+.0085],[g-.0085,g],{r:o?.0022:0,id:60+Nh,kind:Ge.iron,rows:2}),e.id=61,o){i([n-.315,E,d],()=>e.turned([n-.305,E,d],[0,0,-1],[[0,.017],[.0125,.017],[.0155,.013],[.0165,0]],Ge.iron,12));let p=n-.165;i([p,E+.012,d-.008],()=>e.cord([[p,E-.024,d+.002],[p,E-.024,d-.012],[p,E-.016,d-.0185],[p,E+.032,d-.0185],[p,E+.04,d-.012],[p,E+.04,d+.002]],.0048,Ge.iron,6,null,[1,0,0]))}}function W5(e,t,o){let a=ac[t.id],{W:n,solid:r,stock:i}=Bh(e,t),s=-.045,d=a.hand[1]+.064;i("a",[-.055,n+.055],[-.052,-.0015],[-.118,t.side>0?.03:.034],{r:o?.008:.004,id:70,kind:Ge.sill,rows:o?16:6,dip:o?.0085:.006});let h=o&&Xn.value;if(h){e.id=71;for(let l of a.straps)r([-.02,l-.04,0],()=>Zn(h.pintle,([v,f,c])=>[v,l+f,c],e.put,e.index));r([n-.038,d,s-.015],()=>Zn(h.keep,([l,v,f])=>[n-.018+l,d+v,s-f],e.put,e.index))}else o&&(e.id=71,i("y",[d-.038,d+.034],[n-.0275,n-.024],[s-.036,s-.004],{r:.001,id:71,kind:Ge.iron,rows:1}),i("y",[d-.02,d-.009],[n-.04,n-.026],[s-.03,s-.003],{r:.002,id:71,kind:Ge.iron,rows:1}),r([n-.038,d,s-.016],()=>e.cord([[n-.036,d-.014,s-.016],[n-.043,d-.008,s-.016],[n-.046,d+.006,s-.016]],l=>.0045-.0015*l,Ge.iron,5,null,[0,0,1])));{let[,l]=nc(t),v=s-.001,f=(c,b,g,E)=>{let p=[[c,g],[b,g],[b,E],[c,E]].map(([S,w])=>e.put([S,w,v],0,0,Ge.dark));e.index.push(p[0],p[1],p[2],p[0],p[2],p[3],p[0],p[2],p[1],p[0],p[3],p[2])};e.id=72,f(n-.012,n+.06,0,l+.06),f(-.06,.012,0,l+.06),f(-.06,n+.06,l-.012,l+.06)}let x=$r[t.id];e.shift=l=>l,V1(e,x,t.side,o)}function Hh(e,t,o){let a=ni();t(a,e,!0);let n=a.index.length;t(a,e,!1);let r=a.geometry(),i=r.index.array,s=new ye(i.slice(0,n),1),d=new ye(i.slice(n),1);return r.setIndex(s),r.computeBoundingBox(),r.computeBoundingSphere(),{geometry:r,lod:{near:s,far:null,on:"near",fine:[{error:o,index:d}]}}}var P5=e=>Hh(e,H5,.006),O5=e=>Hh(e,W5,.006),C5=`
uniform vec4 uDoorAt; uniform vec2 uDoorSize; uniform vec4 uDoorLight; uniform vec4 uDoorHand; uniform vec2 uDoorStraps, uDoorLedges; uniform vec4 uDoorCuts; uniform vec3 uDoorPale, uDoorDeep, uDoorMoves, uDoorLamp; uniform float uDoorStop; uniform sampler2D uWindowSky; uniform mat4 uDoorHome; varying vec3 vDoorWorld;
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
    vec3 room=mix(vec3(.040,.021,.011),mix(vec3(.30,.185,.095),vec3(.66,.300,.080),uLanternOn),.92*exp(-1.9*dot(look-vec2(.28,-.30),look-vec2(.28,-.30))));
    room*=.82+.36*own;
    float up=smoothstep(-.7,1.3,look.y+.45*look.x+.3*(own-.5));
    vec3 sky=mix(vec3(.17,.24,.29),vec3(.56,.66,.70),up);
    float face=1.-abs(e.z), k=mix(.03+.26*up*up,.72,face*face)+.35*open;
    vec3 c=mix(room,sky,clamp(k,0.,1.));
    float gleam=smoothstep(.13,.02,abs(look.x*.72+look.y-.30-.25*own))+.5*smoothstep(.05,.01,abs(look.x*.72+look.y+.05-.25*own));
    float by=uDoorLight.w>.001?.012:0., barD=min(abs(g.x+.005),abs(g.y-by+.007));
    float bars=1.-.35*(1.-smoothstep(.004,.010,barD))*step(.006,min(abs(g.x),abs(g.y-by)));
    return (c+.07*gleam)*mix(.30,1.,shade)*bars;
  }


  vec3 far=normalize(vDoorWorld-cameraPosition)+vec3(.003*sin(q.y*5.+own*6.),.003*sin(q.x*6.+own*9.),.003*sin(q.y*4.+own*3.)), at=(uDoorHome*vec4(vDoorWorld,1.)).xyz, r=normalize(mat3(uDoorHome)*far); r.z*=uDoorAt.w;
  vec3 day=drOut(vec3(at.xy,(at.z-uDoorAt.z)*uDoorAt.w),r,far)*1.24+.022*vec3(.94,1.,1.05)*smoothstep(.10,.02,abs(look.x*.72+look.y-.2-.3*own));
  return day*mix(.62,1.,shade);
}
${j1}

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
  if(kind>7.5&&kind<8.5){ lit=mix(.55*(1.-smoothstep(.0015,.005,px)),1.,uLanternOn); return lampGlass(p,m,n,e,px); }
  if(kind>4.5&&kind<5.5){ shine=.10; vec3 deep=mix(vec3(.170,.066,.020),uDoorDeep*.52,outer); float way=length(n.xy); vec2 in_=normalize(uDoorLight.xy-p.xy+1e-4);
    return drOak(m.yx*vec2(1.,.4)+m.xy*vec2(.6,0.),id,deep*1.55,deep*.9,fine)*(1.+.34*n.y-.26*n.x)*(abs(id-40.)<.5?.66:1.)*mix(1.,.80,way*smoothstep(.2,.9,dot(normalize(n.xy+1e-4),in_))); }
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
  if(abs(id-40.)<.5)c=mix(vec3(.170,.066,.020),uDoorDeep*.52,outer)*(kind>.5&&kind<1.5?1.05:.95);

  if(id<5.5&&outer>.5&&abs(n.z)<.97&&abs(n.x)>.2&&p.x>.012&&p.x<uDoorSize.x-.012)c=mix(c*.30,vec3(.030,.018,.011),.72);

  float foot=1.-smoothstep(.03,.30+.22*drNoise(vec2(p.x*24.,1.)),p.y), l=dot(c,vec3(.2126,.7152,.0722)), board=1.-step(.5,abs(id-9.));
  c=mix(c,l*vec3(1.13,1.,.78),mix(.50,.18,board)*foot*outer);
  c*=1.-board*.22*max(n.y,0.);
  c*=1.-.40*(1.-smoothstep(.0,.075+.05*rub,p.y));
  c*=1.+.17*(1.-smoothstep(.05,.21,length((p.xy-uDoorHand.xy)*vec2(1.,.75))));
  if(id<5.5&&outer>.5){
    float pk=step(uDoorCuts.x,p.x)+step(uDoorCuts.y,p.x)+step(uDoorCuts.z,p.x)+step(uDoorCuts.w,p.x), x0=pk<.5?0.:pk<1.5?uDoorCuts.x:pk<2.5?uDoorCuts.y:pk<3.5?uDoorCuts.z:uDoorCuts.w, x1=pk<.5?uDoorCuts.x:pk<1.5?uDoorCuts.y:pk<2.5?uDoorCuts.z:pk<3.5?uDoorCuts.w:uDoorSize.x;
    if(drHash(vec2(pk,7.)+uDoorAt.w)>.30){ vec2 kc=vec2(mix(x0+.06,x1-.06,drHash(vec2(pk,3.)+uDoorAt.w)),mix(.50,1.45,drHash(vec2(pk,5.)+uDoorAt.w))), kd=(p.xy-kc)/vec2(.013+.006*drHash(vec2(pk,9.)),.026); float kr=length(kd)+.12*sin(atan(kd.y,kd.x)*3.+pk);
      c*=1.-.22*(1.-smoothstep(1.2,2.6,kr))*smoothstep(.5,1.,kr)*near; c=mix(c,mix(vec3(.11,.055,.022),c*.5,smoothstep(.3,.95,kr)),(1.-smoothstep(.85,1.,kr))*near); }
    for(int i=0;i<2;i++){ float ly=i==0?uDoorLedges.x:uDoorLedges.y; for(int j=0;j<2;j++){ vec2 d=p.xy-vec2(j==0?x0+.040:x1-.040,ly+(j==0?.018:-.018)); float r=length(d);
      c*=1.-.30*near*(1.-smoothstep(.0015,.0045+px,abs(d.x+.0012*sin(d.y*80.))))*step(d.y,-.004)*(1.-smoothstep(.02,.11+.04*drHash(vec2(pk,float(i*2+j))),-d.y));
      float head=1.-smoothstep(.0058,.0058+max(px,.0008),r); c=mix(c,mix(vec3(.050,.040,.035),vec3(.15,.13,.11),smoothstep(.004,-.004,d.x+d.y)*smoothstep(.0058,.0,r)),head*smoothstep(.012,.004,px)); } }
  }
  c*=1.-.16*smoothstep(uDoorSize.y-.16,uDoorSize.y,p.y)*outer;
  float flat_=smoothstep(.6,.9,abs(n.z));
  float onBoard=outer>.5?1.:smoothstep(-.050,-.0465,p.z);
  return c*(1.-.56*flat_*onBoard*drContact(p.xy,step(.5,outer)));
}

`;function Ah(e,t,o,a,n=null,r={}){let i=ac[e.id],[s,d]=nc(e),h=$r[e.id],x=(b,g,E,p)=>({value:new ot(b,g,E,p)}),l=new $t({name:o?"door "+e.id+" still":e.paint}),v={uDoorAt:x(e.x[0],e.y[0],e.hinge[1],e.side),uDoorSize:{value:new Me(s,d)},uDoorLight:x(i.light.a,i.light.y,i.light.w,i.light.tall),uDoorHand:x(...i.hand,i.ring?1:0,i.ledge),uDoorStop:{value:Xn.value?.stop?.0362:0},uDoorStraps:{value:new Me(...i.straps)},uDoorLedges:{value:new Me(...i.ledges||i.straps)},uDoorCuts:{value:new ot(...i.planks.slice(0,4).map((b,g)=>i.planks.slice(0,g+1).reduce((E,p)=>E+p,0)))},uDoorPale:{value:new K(...i.pale)},uDoorDeep:{value:new K(...i.deep)},uDoorLamp:{value:new K(h.x,h.y,h.z)},uDoorMoves:a,uLanternOn:er,uDoorHome:{value:new Ae},uWindowSky:{value:null},uSkyShift:{value:0},uSkyNear:{value:0},...r};l.onBeforeCompile=b=>{n&&(n.updateWorldMatrix(!0,!1),v.uDoorHome.value.copy(n.matrixWorld).invert()),Object.assign(b.uniforms,v,{uWoodTile:pt}),b.vertexShader=`attribute vec3 made; attribute float own; uniform vec4 uDoorAt; uniform vec2 uDoorSize; uniform vec4 uDoorHand; uniform vec3 uDoorMoves; varying vec4 vDoor; varying vec3 vDoorP, vDoorN, vDoorEye, vDoorWorld;
vec3 drTurn(vec3 v,float a){ float s=sin(a),c=cos(a); return vec3(c*v.x-s*v.y,s*v.x+c*v.y,v.z); }
`+b.vertexShader.replace("#include <beginnormal_vertex>",`#include <beginnormal_vertex>
      float drPart=own<50.?0.:own<${Dh}.?0.:own<${Nh}.?1.:2.;
      float drAngle=drPart<.5?0.:drPart<1.5?uDoorMoves.y*(uDoorHand.z>.5?-.95:.50):uDoorMoves.y*.20;
      if(drPart>.5)objectNormal=drTurn(objectNormal,drAngle);`).replace("#include <begin_vertex>",`#include <begin_vertex>
      vDoorP=vec3(position.xy-uDoorAt.xy,(position.z-uDoorAt.z)*uDoorAt.w);
      if(drPart>.5){ vec2 c=uDoorAt.xy+(drPart<1.5?uDoorHand.xy:vec2(uDoorSize.x-.305,uDoorHand.y+.064)); transformed=vec3(c,0.)+drTurn(transformed-vec3(c,0.),drAngle); }
      vDoor=vec4(made,own-drPart*100.); vDoorN=objectNormal;
      vDoorWorld=(modelMatrix*vec4(transformed,1.)).xyz; vDoorEye=(cameraPosition-vDoorWorld)*mat3(modelMatrix);`),b.fragmentShader=tr+Ct+ci+C5+b.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
      float drShine,drLit; vec3 drN=normalize(vDoorN+vec3(0.,0.,1e-5)); drN.z*=uDoorAt.w; vec3 drE=normalize(vDoorEye); drE.z*=uDoorAt.w;
      diffuseColor.rgb=doorPaint(vDoorP,vDoor,drN,drE,length(fwidth(vDoorP)),drShine,drLit);`)},l.customProgramCacheKey=()=>"the doors",t(l);let f=l.onBeforeCompile,c=l.customProgramCacheKey.bind(l);return l.onBeforeCompile=(b,g)=>{f(b,g),b.fragmentShader=b.fragmentShader.replace("#include <opaque_fragment>",`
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
      #include <opaque_fragment>`)},l.customProgramCacheKey=()=>c()+"-doors",ir(l,.744,"(1.-smoothstep(.45,.95,uDoorMoves.x))*smoothstep(-.030,-.012,vDoorP.z)","(uDoorHome*vec4(vDoorWorld,1.))"),l}function Wh(e,t,o,a,n){let r={value:new K},i=P5(t),s=O5(t);e.geometry.dispose(),e.geometry=i.geometry,e.material=Ah(t,o,!1,r,a,n);let d=new Le(s.geometry,Ah(t,o,!0,r,a,n));d.name="IQ_door_"+t.id;for(let[h,x]of[[e,i.lod],[d,s.lod]])Object.assign(h.userData,{lod:x,houseWarp:!0,keepPainted:!0,basic:h.material,doorMoves:r.value,doorHardware:h!==e}),h.receiveShadow=!0;return e.userData.beside=d,a.add(d),[e,d]}var F5="6b5c3bb4",Ph={value:null},Xi=null;function rc(e="./",t=F5){return Xi||(Xi=(async()=>{let{MeshoptDecoder:o}=await Ne(()=>import("./meshopt_decoder.module-4EC74L3S.js"),"the shell's reader"),a=typeof WebAssembly=="object"&&o.supported?o:(await Ne(()=>import("./meshopt_decoder_reference.module-4HGMMLP2.js"),"the shell's reader")).MeshoptDecoder,n=await Ne(()=>fetch(e+"shell.bin?v="+t).then(r=>{if(!r.ok)throw new Error("shell.bin "+r.status);return r.arrayBuffer()}),"the house's shell");return await a.ready,Ph.value=Yn(a,n),Ph.value})().catch(o=>(console.warn("the house's shell stays as the world file has it:",o),null)),Xi)}function Sr(e,t,o=!1){let a=e?.[o&&e[t+"_lite"]?t+"_lite":t];if(!a)return null;let n=a.pos.length/3,r=new Float32Array(n*2),i=new Uint8Array(n*4).fill(255);for(let d=0;d<n;d++)r[d*2]=a.made[d*3],r[d*2+1]=a.made[d*3+1];let s=new Xe;return s.setAttribute("position",new ye(new Float32Array(a.pos),3)),s.setAttribute("uv",new ye(r,2)),s.setAttribute("color",new ye(i,4,!0)),s.setIndex(new ye(a.index,1)),s.computeVertexNormals(),s.computeBoundingBox(),s.computeBoundingSphere(),s}var I5=`
      { vec2 at_=vPlasterLocal.xy; float al_=dot(at_,vec2(.83,1.17)), h_=vPlasterLocal.z;
        float edge_=.40+.045*(hwNoise(vec2(al_*1.3,3.1))-.5)+.022*(hwNoise(vec2(al_*5.7,8.3))-.5)+.008*(hwNoise(vec2(al_*23.,h_*9.))-.5);
        float coat_=1.-smoothstep(edge_-.035,edge_+.045,h_);
        outgoingLight*=mix(vec3(1.),vec3(.905,.885,.865)*(.97+.06*hwNoise(at_*vec2(3.1,3.1)+h_*2.)),coat_);
        float lift_=smoothstep(.27+.05*hwNoise(vec2(al_*2.1,1.7)),.0,h_),spot_=smoothstep(.62,.80,hwNoise(vec2(al_*31.,h_*37.))*.65+hwNoise(vec2(al_*7.,h_*9.))*.35+.25*lift_);
        outgoingLight=mix(outgoingLight,outgoingLight*vec3(.80,.71,.60),coat_*lift_*(.30+.45*spot_)); }`;function Oh(e){let t=e.clone();return t.name=e.name+" plinth",t.onBeforeCompile=(o,a)=>{e.onBeforeCompile.call(e,o,a);let n=o.fragmentShader.lastIndexOf("#include <opaque_fragment>");if(n<0||!/vPlasterLocal/.test(o.fragmentShader)){console.warn("the plinth's coat has no anchor");return}o.fragmentShader=o.fragmentShader.slice(0,n)+I5+`
`+o.fragmentShader.slice(n)},t.customProgramCacheKey=()=>e.customProgramCacheKey()+"+plinth",t.userData.warped=!0,t}function sc(e){let t=e.attributes.position,o=e.attributes.uv,a=e.attributes.color.array,n=[74,67,60],r=[[0,1.1],[.42,.84],[.58,1.16],[1,.96]];for(let i=0;i<t.count;i++){let s=Math.min(1,Math.max(0,o.getY(i))),d=1;for(let v=1;v<r.length;v++)if(s<=r[v][0]){let[f,c]=r[v-1],[b,g]=r[v];d=c+(g-c)*(s-f)/(b-f);break}let h=t.getX(i),x=t.getZ(i),l=.5+.5*Math.sin(h*23.1+x*17.3)*Math.sin(h*7.7-x*11.9+1.3);d*=.94+.14*l;for(let v=0;v<3;v++)a[i*4+v]=Math.min(255,Math.round(n[v]*d+6*l));a[i*4+3]=255}return e.attributes.color.needsUpdate=!0,e}var q5="2cfa7caf",Zi={value:null},Yi=null;function ic(e="./interior/",t=q5){return Yi||(Yi=(async()=>{let{MeshoptDecoder:o}=await Ne(()=>import("./meshopt_decoder.module-4EC74L3S.js"),"the shore's reader"),a=typeof WebAssembly=="object"&&o.supported?o:(await Ne(()=>import("./meshopt_decoder_reference.module-4HGMMLP2.js"),"the shore's reader")).MeshoptDecoder,n=await Ne(()=>fetch(e+"shore.bin?v="+t).then(r=>{if(!r.ok)throw new Error("shore.bin "+r.status);return r.arrayBuffer()}),"the shore's things");return await a.ready,Zi.value=Yn(a,n),Zi.value})().catch(o=>(console.warn("the shore's things stay as they were drawn:",o),null)),Yi)}var G5="32921a89",Ch={value:null},U5=65535;function $5(e,t){let o=1-Math.abs(e)-Math.abs(t),a=e,n=t;o<0&&(a=(1-Math.abs(t))*Math.sign(e||1),n=(1-Math.abs(e))*Math.sign(t||1));let r=Math.hypot(a,o,n)||1;return[a/r,o/r,n/r]}function V5(e,t){let o=new DataView(t).getUint32(0,!0),a=JSON.parse(new TextDecoder().decode(new Uint8Array(t,4,o))),n=([i,s])=>new Uint8Array(t,4+o+i,s),r={};for(let[i,s]of Object.entries(a)){let d=new Uint8Array(s.count*8),h=new Uint8Array(s.count*4),x=new Uint8Array(s.tris*6);e.decodeVertexBuffer(d,s.count,8,n(s.at[0])),e.decodeVertexBuffer(h,s.count,4,n(s.at[1])),e.decodeIndexBuffer(x,s.tris*3,2,n(s.at[2]));let l=new Uint16Array(d.buffer),v=new Float32Array(s.count*3),f=new Float32Array(s.count*3),c=new Float32Array(s.count),b=new Float32Array(s.count);for(let p=0;p<s.count;p++){for(let S=0;S<3;S++)v[p*3+S]=s.box[S][0]+l[p*4+S]/U5*s.box[S][1];f.set($5(h[p*4]/127.5-1,h[p*4+1]/127.5-1),p*3),c[p]=h[p*4+2]/255,b[p]=h[p*4+3]/255}let[,g,E]=i.match(/^([a-z]+)\d+([dp])$/);(r[g]??={d:[],p:[]})[E].push({name:i,pos:v,nrm:f,edge:c,crack:b,index:new Uint16Array(x.buffer),tris:s.tris})}for(let i of Object.values(r))for(let s of["d","p"])i[s].sort((d,h)=>d.name<h.name?-1:1);return r}var Qi=null;function Ji(e=!1,t="./",o=G5){return Qi||(Qi=(async()=>{let{MeshoptDecoder:a}=await Ne(()=>import("./meshopt_decoder.module-4EC74L3S.js"),"the stones' reader"),n=typeof WebAssembly=="object"&&a.supported?a:(await Ne(()=>import("./meshopt_decoder_reference.module-4HGMMLP2.js"),"the stones' reader")).MeshoptDecoder,r=await Ne(()=>fetch(t+`shore-rocks-${e?"phone":"desk"}.bin?v=`+o).then(i=>{if(!i.ok)throw new Error("shore-rocks "+i.status);return i.arrayBuffer()}),"the lake's stones");return await n.ready,Ch.value=V5(n,r),Ch.value})().catch(a=>(console.warn("the lake's stones are carved here instead:",a),null)),Qi)}var{sin:hs,cos:j5,PI:Fh}=Math,K5={low:{top:.135,half:.918,from:8.1,pitch:.19666},high:{top:.25,half:.757,from:7.67,pitch:.18},x:1.466,thick:.045,gap:.007,set:.028,ground:-.85};function X5(e,t,o){let n=[[e-.003,0]];if(o>0)for(let r=0;r<=4;r++){let i=r/4*Fh/2;n.push([o-o*hs(i),o-o*j5(i)])}else n.push([.003,0],[0,.003]);return n.push([0,t-.004],[.004,t],[e-.003,t],[e,t-.003],[e,.003]),n}function Y5(e,t,o,a,n,r,i,s,d,h=6){let x=X5(n,i,s),l=x.length,v=[];for(let f=0;f<=h;f++){let c=f/h,b=t+(o-t)*c,g=.0024*hs(Fh*c)+9e-4*hs(d*3.1)+.0011*(c-.5)*hs(d*5.3);v.push(x.map(([E,p])=>[b,r-p-g*(1-E/n*.4)-.0012*(E/n)*hs(d*7.7),-(a-E)]))}for(let f=0;f<h;f++)for(let c=0;c<l;c++){let b=v[f][c],g=v[f][(c+1)%l],E=v[f+1][(c+1)%l],p=v[f+1][c];e.push(b,g,E,b,E,p)}for(let[f,c]of[[v[0],!0],[v[h],!1]])for(let b=1;b<l-1;b++)e.push(...c?[f[0],f[b+1],f[b]]:[f[0],f[b],f[b+1]])}function ds(e,[t,o,a],[n,r,i]){let s=[t,n],d=[o,r],h=[a,i],x=(v,f,c)=>[s[v],d[f],h[c]],l=[[[0,0,0],[0,1,0],[1,1,0],[1,0,0]],[[0,0,1],[1,0,1],[1,1,1],[0,1,1]],[[0,0,0],[0,0,1],[0,1,1],[0,1,0]],[[1,0,0],[1,1,0],[1,1,1],[1,0,1]],[[0,1,0],[0,1,1],[1,1,1],[1,1,0]],[[0,0,0],[1,0,0],[1,0,1],[0,0,1]]];for(let v of l){let f=v.map(([c,b,g])=>x(c,b,g));e.push(f[0],f[1],f[2],f[0],f[2],f[3])}}function Z5(e,t){let o=[0,1,2].map(a=>e.slice(t).reduce((n,r)=>n+r[a],0)/(e.length-t));for(let a=t;a<e.length;a+=3){let[n,r,i]=[e[a],e[a+1],e[a+2]],s=n.map((x,l)=>r[l]-x),d=n.map((x,l)=>i[l]-x);[s[1]*d[2]-s[2]*d[1],s[2]*d[0]-s[0]*d[2],s[0]*d[1]-s[1]*d[0]].reduce((x,l,v)=>x+l*(n[v]+r[v]+i[v]-3*o[v]),0)<0&&(e[a+1]=i,e[a+2]=r)}}function Ih(){let e=[],t=K5,o=a=>{let n=e.length;a(),Z5(e,n)};for(let[a,n]of[["low",t.ground],["high",t.low.top]]){let r=t[a],i=t.x-r.half,s=t.x+r.half,d=r.from+3*r.pitch;for(let f=0;f<3;f++){let c=r.from+f*r.pitch+(f?t.gap/2:0),b=r.from+(f+1)*r.pitch-(f<2?t.gap/2:0);o(()=>Y5(e,i,s,b,b-c,r.top,t.thick,f===2?.017:0,f+(a==="high"?4:0)))}let h=-(d-t.set),x=r.top-t.thick,l=-7.62,v=-t.low.from;o(()=>ds(e,[i+.012,n,h],[s-.012,x,h+.022]));for(let f of[i+.006,s-.046])a==="low"?o(()=>ds(e,[f,n,h],[f+.04,x,l])):(o(()=>ds(e,[f,t.ground,v+.002],[f+.04,x,l])),o(()=>ds(e,[f,n,h],[f+.04,x,v+.002])));if(a==="low")for(let[f,c]of[[i+.006,t.x-t.high.half+.006],[t.x+t.high.half-.006,s-.006]])o(()=>ds(e,[f,x,v+.002],[c,r.top-.002,l]))}return e}function ps(e){let t=Object.entries(e.attributes),o=e.attributes.position?.count||0;if(e.index||o<6||e.groups.length||Object.keys(e.morphAttributes).length||t.some(([,h])=>h.isInterleavedBufferAttribute||h.isInstancedBufferAttribute||h.isGLBufferAttribute||!h.array||h.count!==o))return e;let a=t.map(([,h])=>({bytes:new Uint8Array(h.array.buffer,h.array.byteOffset,h.array.byteLength),size:h.itemSize*h.array.BYTES_PER_ELEMENT})),n=new Int32Array(2**Math.ceil(Math.log2(o*2))).fill(-1),r=n.length-1,i=new(o>65535?Uint32Array:Uint16Array)(o),s=[],d=(h,x)=>{for(let{bytes:l,size:v}of a)for(let f=0,c=h*v,b=x*v;f<v;f++)if(l[c+f]!==l[b+f])return!1;return!0};for(let h=0;h<o;h++){let x=2166136261;for(let{bytes:v,size:f}of a)for(let c=h*f,b=c+f;c<b;c++)x=Math.imul(x^v[c],16777619);let l=(x^x>>>15)&r;for(;n[l]>=0&&!d(h,s[n[l]]);)l=l+1&r;n[l]<0&&(n[l]=s.length,s.push(h)),i[h]=n[l]}if(s.length>o*.9)return e;for(let[h,x]of t){let l=new x.array.constructor(s.length*x.itemSize);s.forEach((v,f)=>l.set(x.array.subarray(v*x.itemSize,(v+1)*x.itemSize),f*x.itemSize)),e.setAttribute(h,new ye(l,x.itemSize,x.normalized))}return e.setIndex(new ye(i,1)),e}function e0(e,t){let o=new Xe;for(let[a,n]of Object.entries(e.attributes)){let r=n.itemSize,i=new n.array.constructor(t.length*3*r);t.forEach((s,d)=>i.set(n.array.subarray(s*r,(s+3)*r),d*3*r)),o.setAttribute(a,new ye(i,r,n.normalized))}return o}function lc(e,t,o,a){let n=new Le(t,o);n.name=a,n.castShadow=e.castShadow,n.receiveShadow=e.receiveShadow,n.userData={...e.userData},n.position.copy(e.position),n.quaternion.copy(e.quaternion),n.scale.copy(e.scale),e.parent.add(n)}function qh({planks:e,house:t,slab:o,light:a,rear:n}){e.updateWorldMatrix(!0,!1);let r=t.matrixWorld.clone().invert().multiply(e.matrixWorld),i=new K;s(),n&&(h(),d()),ps(e.geometry);function s(){let x=e.geometry.index?e.geometry.toNonIndexed():e.geometry.clone(),l=x.attributes.position,v=[],f=-1e9,c=1e9;for(let p=0;p<l.count;p+=3){if([0,1,2].every(m=>(i.fromBufferAttribute(l,p+m).applyMatrix4(r),gl.old(i.x,i.y,i.z))))continue;let S=0,w=0;for(let m=0;m<3;m++)i.fromBufferAttribute(l,p+m).applyMatrix4(r),S+=i.x/3,w+=i.z/3;if(!(S>1.3&&S<3.16&&w>.62&&w<1.56)){v.push(p);continue}for(let m=0;m<3;m++)i.fromBufferAttribute(l,p+m).applyMatrix4(e.matrixWorld),f=Math.max(f,i.y),c=Math.min(c,i.y)}if(f<=-1e8)return;e.geometry.dispose(),e.geometry=e0(x,v),c-=.23;let b=f-c,g=Xd(o.w,b,o.d);g.applyMatrix4(new Ae().makeBasis(o.x,new K(0,1,0),o.z).setPosition(o.at.x,c+b/2,o.at.z)),g.applyMatrix4(e.matrixWorld.clone().invert());let E=e.material.clone();a(E),Yd(E),lc(e,g,E,"IQ_door_step_stone")}function d(){let x=e.geometry.index?e.geometry.toNonIndexed():e.geometry,l=x.attributes.position,v=[],f=-1;for(let E=0;E<l.count;E+=3){let p=0,S=0,w=0;for(let m=0;m<3;m++)i.fromBufferAttribute(l,E+m).applyMatrix4(r),p+=i.x/3,S+=i.y/3,w+=i.z/3;if(p>.45&&p<2.5&&w<-7.62&&w>-8.8&&S<.3&&S>-.95){f<0&&(f=E);continue}v.push(E)}if(f<0)return;let c=Ih(),b=new Xe,g=r.clone().invert();for(let[E,p]of Object.entries(x.attributes)){if(E==="normal")continue;let S=p.itemSize,w=new Float32Array(c.length*S);c.forEach((m,y)=>{if(E==="position")i.set(...m).applyMatrix4(g),w.set([i.x,i.y,i.z],y*3);else for(let k=0;k<S;k++)w[y*S+k]=p.getComponent(f,k)}),b.setAttribute(E,new ye(w,S))}b.computeVertexNormals(),e.geometry.dispose(),e.geometry=e0(x,v),lc(e,b,e.material,"IQ_back_steps")}function h(){let x=e.geometry.index?e.geometry.toNonIndexed():e.geometry,l=x.attributes.position,v=[],f=[];for(let E=0;E<l.count;E+=3){let p=0,S=0,w=0,m=1e9;for(let k=0;k<3;k++)i.fromBufferAttribute(l,E+k).applyMatrix4(r),p+=i.x/3,S+=i.y/3,w+=i.z/3,m=Math.min(m,i.y);(p>n.x[0]-.08&&p<n.x[1]+.08&&w>n.hinge[1]-.105&&w<n.hinge[1]+.035&&m>n.y[0]-.025&&S>n.y[0]+.01?f:v).push(E)}if(!f.length)return;let c=e0(x,v),b=e0(x,f);for(let E of[c,b])E.computeBoundingSphere(),E.computeBoundingBox();x!==e.geometry&&x.dispose(),e.geometry.dispose(),e.geometry=c;let g=e.material.clone();g.onBeforeCompile=e.material.onBeforeCompile,g.customProgramCacheKey=e.material.customProgramCacheKey,g.color.multiply(new fo(...n.tint)),g.name=e.material.name+"_frame",lc(e,b,g,"IQ_rear_door_frame"),ps(b)}}function Gh(e,t){let o=e.index,a=e.attributes.position;if(!o)return 0;let n=new Map,r=[],i=new Int32Array(a.count);for(let S=0;S<a.count;S++){let w=[a.getX(S),a.getY(S),a.getZ(S)],m=w.map(y=>Math.round(y*1e4)).join();n.has(m)||(n.set(m,r.length),r.push(w)),i[S]=n.get(m)}let s=r.length,d=(S,w)=>S<w?S*s+w:w*s+S,h=new Map;for(let S=0;S<o.count;S+=3)for(let w=0;w<3;w++){let m=i[o.getX(S+w)],y=i[o.getX(S+(w+1)%3)];m!==y&&h.set(d(m,y),(h.get(d(m,y))||0)+1)}let x=[...h].filter(([,S])=>S===1).map(([S])=>[Math.floor(S/s),S%s]),l=[...new Set(x.flat())],v=new Map;for(let[S,w]of x){let m=r[S],y=r[w].map((M,z)=>M-m[z]),k=Math.hypot(...y);if(k<2*.004)continue;let _=[];for(let M of l){let z=[r[M][0]-m[0],r[M][1]-m[1],r[M][2]-m[2]],u=(z[0]*y[0]+z[1]*y[1]+z[2]*y[2])/k/k;u*k<.004||(1-u)*k<.004||Math.hypot(z[0]-u*y[0],z[1]-u*y[1],z[2]-u*y[2])<.001&&_.push(M)}_.length&&v.set(d(S,w),_)}if(!v.size)return 0;let f=[],c=[...i],b=[],g=S=>r[c[S]],E=S=>{for(let w=0;w<3;w++){let m=S[w],y=S[(w+1)%3],k=S[(w+2)%3],_=g(m),M=g(y),z=v.get(d(c[m],c[y]))||v.get(S.cut?.[w]);if(!z)continue;let u=M.map((F,U)=>F-_[U]),L=u[0]**2+u[1]**2+u[2]**2,T=F=>((r[F][0]-_[0])*u[0]+(r[F][1]-_[1])*u[1]+(r[F][2]-_[2])*u[2])/L,R=z.map(F=>[T(F),F]).filter(([F])=>F>1e-4&&F<1-1e-4).sort((F,U)=>F[0]-U[0]);if(!R.length)continue;let[A,D]=R[R.length>>1],N=a.count+f.length,O=S.cut?.[w]??d(c[m],c[y]);f.push([m,y,A]),c.push(D);let W=[m,N,k],P=[N,y,k];W.cut=[O,void 0,S.cut?.[(w+2)%3]],P.cut=[O,S.cut?.[(w+1)%3],void 0],E(W),E(P);return}b.push(S[0],S[1],S[2])};for(let S=0;S<o.count;S+=3)E([o.getX(S),o.getX(S+1),o.getX(S+2)]);let p=a.count+f.length;for(let[S,w]of Object.entries(e.attributes)){let m=w.itemSize,y=new t(new w.array.constructor(p*m),m,w.normalized);for(let k=0;k<a.count;k++)for(let _=0;_<m;_++)y.setComponent(k,_,w.getComponent(k,_));f.forEach(([k,_,M],z)=>{let u=a.count+z;for(let L=0;L<m;L++)y.setComponent(u,L,S==="position"?r[c[u]][L]:y.getComponent(k,L)*(1-M)+y.getComponent(_,L)*M)}),e.setAttribute(S,y)}return e.setIndex(new t(new(p>65535?Uint32Array:Uint16Array)(b),1)),f.length}function Uh(e){let t=e.index,o=e.attributes.position;if(!t)return 0;let a=new Map,n=Int32Array.from({length:o.count},(x,l)=>l),r=x=>{for(;n[x]!==x;)x=n[x]=n[n[x]];return x};for(let x=0;x<o.count;x++){let l=[o.getX(x),o.getY(x),o.getZ(x)].map(v=>Math.round(v*1e3)).join();a.has(l)?n[r(x)]=r(a.get(l)):a.set(l,x)}for(let x=0;x<t.count;x+=3){let l=r(t.getX(x));n[r(t.getX(x+1))]=l,n[r(t.getX(x+2))]=l}let i=new Map;for(let x=0;x<t.count;x+=3){let l=r(t.getX(x)),v=i.get(l)||i.set(l,{n:0,lo:[1e9,1e9,1e9],hi:[-1e9,-1e9,-1e9]}).get(l);v.n++;for(let f=0;f<3;f++){let c=t.getX(x+f);[o.getX(c),o.getY(c),o.getZ(c)].forEach((b,g)=>{v.lo[g]=Math.min(v.lo[g],b),v.hi[g]=Math.max(v.hi[g],b)})}}let s=x=>{let l=i.get(x),[v,f,c]=l.hi.map((b,g)=>b-l.lo[g]);return l.n<=24&&v<.4&&c<.4&&v>.1&&c>.1&&f>4},d=[];for(let x=0;x<t.count;x+=3)s(r(t.getX(x)))||d.push(t.getX(x),t.getX(x+1),t.getX(x+2));let h=(t.count-d.length)/3;return h&&e.setIndex(new t.constructor(new t.array.constructor(d),1)),h}var $h={waterLevel:.02,polygon:[[-7.987894694399442,-22.549935341269553],[-7.9771248615490435,-22.70002537855673],[-7.956132778892359,-22.841797932956577],[-7.9154523742137695,-22.997999377431473],[-7.867172068752532,-23.131831141397704],[-7.828849046631001,-23.2164294842829],[-7.75160247476648,-23.35458339250706],[-7.641948295944461,-23.51343848504676],[-7.514208167223112,-23.64982440836896],[-7.336780399498208,-23.79168626844341],[-7.107035874805265,-23.949429633356683],[-7.078409245022858,-23.94180337429376],[-6.99611732992006,-23.680307416175722],[-6.972159842021256,-23.593489317509714],[-6.940715121485183,-23.44358450252468],[-6.92589407647665,-23.26455149443727],[-6.929736836264584,-23.168526754231056],[-6.942886506066648,-23.032273676371776],[-6.973367385879903,-22.868357359752338],[-7.001719549127445,-22.77114103295838],[-7.043137963754038,-22.65590984496234],[-7.0871245666938485,-22.557976906402487],[-7.173073877334716,-22.406881644748765],[-7.240863331073182,-22.306325083134613],[-7.3325329328049635,-22.195155241179748],[-7.388805444456387,-22.138347527698798],[-7.519572131189774,-22.02806122001669],[-7.8229065805350695,-21.796120778863962],[-7.845394800355291,-21.80435338801289],[-7.94134316677993,-22.177827766216243],[-7.9742718719461765,-22.335138472207138],[-7.987497899897865,-22.462030493944205]],center:[-7.456798273348511,-22.890403912711033]};var cc={center:[-1.7501424551010132,3.8930039405822754,-4.386573791503906],lit_srgb:[231,212,193],shade_srgb:[65,69,61],source_median_srgb:[241,236,227],changed_foot_faces:[0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31,32,33,34,35,36,37,38,39,40,41,42,43,44,45,46,47,48,49,50,51,52,53,54,55,56,57,58,59,60,61,62,63,64,65,66,67,68,69,70,71,72,73,74,75,76,77,78,79,80,81,82,83,84,85,86,87,88,89,90,91,92,93,94,95,96,97,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,114,115,116,117,118,119,120,121,122,123,124,125,126,127,128,129,130,131,132,133,134,135,136,137,138,139,140,141,142,143,144,145,146,147,148,149,150,151,152,153,154,155,156,157,158,159,160,161,162,163,164,165,166,167,168,169,2908,2909,2910,2911,2912,2913,2914,2915,2916,2917,2918,2919,2920,2921,2922,2923,2924,2925,2926,2927,2928,2929,2930,2931,2932,2933,2934,2935,2936,2937,2938,2939,2940,4063,4067,4068,4072,4073,4077,4223,4224,4225,4226,4227,4229,4230,4231,4234,4235,4236,4414,4415,19439,19440,19441],weathered_corners:[-4.984452296074341,-.7439188854702072,7.915547703925659,7.7821],texture_source:"reference/textures/facade/whole-house-oil-v171.png",rear_shade_srgb:[124,119,103],front_lit_srgb:[222,190,165],side_texture_strength:.22};var t0={materials:{WEB_HM_home_window_4:{reflection:.94,blur:1},WEB_HM_home_window_18:{reflection:1.02,blur:.92},WEB_HM_home_window_19:{reflection:.52,blur:1.25,interior:0},WEB_HM_home_window_20:{reflection:1.05,blur:.8,interior:0,frontDaylight:1,frontGlazing:1,sideCurtains:0},WEB_HM_home_window_21:{reflection:1.05,blur:.8,interior:0,frontDaylight:1,frontGlazing:1,sideCurtains:0},WEB_HM_home_window_22:{reflection:1.05,blur:.8,interior:0,roomVariation:.045,blindOpening:0,frontDaylight:1,frontGlazing:1,sideCurtains:0},WEB_HM_home_window_23:{reflection:1.05,blur:.8,interior:0,roomVariation:.045,blindOpening:0,frontDaylight:1,frontGlazing:1,sideCurtains:0},WEB_HM_home_window_24:{reflection:1.05,blur:1,frontGlazing:1,frontDaylight:0,interior:0,blindOpening:0,sideCurtains:0,roomVariation:0,lift:.6},WEB_HM_home_window_25:{reflection:.84,blur:1.45},WEB_HM_home_window_32:{reflection:1.05,blur:.8,interior:0,roomVariation:.045,blindOpening:0,frontDaylight:1,frontGlazing:1,sideCurtains:0},WEB_HM_home_window_33:{reflection:1.05,blur:.8,interior:0,roomVariation:.045,blindOpening:0,frontDaylight:1,frontGlazing:1,sideCurtains:0},WEB_HM_home_window_34:{reflection:1.05,blur:.8,interior:0,roomVariation:.045,blindOpening:0,frontDaylight:1,frontGlazing:1,sideCurtains:0},WEB_HM_home_window_35:{reflection:1.05,blur:.8,interior:.94,roomVariation:-.025,blindOpening:0,frontDaylight:1,frontGlazing:1,sideCurtains:1},WEB_HM_home_window_36:{reflection:1.05,blur:.8,interior:.94,roomVariation:.045,blindOpening:0,frontDaylight:1,frontGlazing:1,sideCurtains:1}},views:{original:{label:"Front upper left \u2014 closed curtains",eye:[1.3976149559020996,5.089506149291992,2.7602779865264893],target:[-.7384145855903625,5.089506149291992,.9640572667121887],fov:50},gathered:{label:"Front upper middle \u2014 closed curtains",eye:[4.105578891932964,5.188506126403809,-.45997825264930725],target:[1.969549410045147,5.188506126403809,-2.256199389696121],fov:50},closed:{label:"Front upper right \u2014 closed curtains",eye:[6.437035083770752,5.152506351470947,-3.2324986457824707],target:[4.3010053634643555,5.152506351470947,-5.028719902038574],fov:50},cafe:{label:"Front lower left \u2014 parted curtains",eye:[1.4343006610870361,3.1015024185180664,2.7166526317596436],target:[-.7017291188240051,3.1015024185180664,.9204317927360535],fov:50},swept:{label:"Front lower right \u2014 parted curtains",eye:[6.428346157073975,3.058502435684204,-3.2221665382385254],target:[4.292316436767578,3.058502435684204,-5.018387317657471],fov:50},roller:{label:"Rear upper left \u2014 roller",eye:[-8.710698127746582,5.148006439208984,-7.430671691894531],target:[-6.3545379638671875,5.148006439208984,-5.449339389801025],fov:50},roman:{label:"Rear upper right \u2014 roman",eye:[-5.94320011138916,5.148006439208984,-10.721724510192871],target:[-3.587040424346924,5.148006439208984,-8.740392684936523],fov:50},privacy:{label:"Small side window \u2014 privacy",eye:[-5.303554058074951,5.439507007598877,3.4764301776885986],target:[-4.0807085037231445,5.439507007598877,2.022246837615967],fov:50},attic:{label:"Attic window \u2014 centered",eye:[4.003900057220459,7.463011093139649,-11.229307524108886],target:[2.372250324630737,7.463011093139649,-9.288982740783691],fov:50}}};var An={points:[[-5.089419841766357,-7.194624722003937],[-5.43648081715508,-7.290950428933904],[-5.748990816535627,-7.428363466648519],[-6.038466831910721,-7.593168058219567],[-6.316425855283091,-7.771668426718831],[-6.558851281868285,-8.02407998877454],[-6.7608025342595734,-8.366365001993307],[-6.978364302466784,-8.68938999367238],[-7.22227557895765,-8.97978026500778]],width:.48,door_shift_local_x:-.7634999960743412,moved_vertices:1336};var ie={about:"The Blender names the viewer depends on, by the role each plays. main.js reads them as M.* and carries no name of its own; tests/world-manifest.test.mjs checks every entry against web/island_world.glb, so a rename in Blender fails a test instead of the look.",nodes:{island:"WEB_island",meadow:"WEB_meadow",meadowTable:"WEB_meadow_table",house:"WEB_HM_home",tree:"WEB_HM_tree_og",water:"WEB_water"},materials:{housePaintRetint:"WEB_HM_home_paint_8",houseRearDoor:"WEB_HM_home_paint_9",houseRoofBoards:"WEB_HM_home_paint_0",houseRoofEdgeTrim:"WEB_HM_home_paint_39",houseEavesFront:"WEB_HM_home_paint_26",houseSillFlowers:"WEB_HM_home_garden_37",doorStep:"WEB_HM_home_garden_27",chimneyFlue:"WEB_HM_home_paint_17",pier:"WEB_HM_shore_paint_1",boat:"WEB_HM_shore_paint_0",rope:"WEB_HM_shore_paint_2",ground:"WEB_island_mat",roofPaint1:"WEB_HM_home_paint_1",roofPaint2:"WEB_HM_home_paint_2"},pictures:{oak:"aged-oak",timber:"oil_EaveTimber"},prefixes:{housePart:"WEB_HM_home_",houseWindow:"WEB_HM_home_window_",housePlaster:"WEB_HM_home_plaster_",houseGarden:"WEB_HM_home_garden_",houseFlashing:"WEB_HM_home_flashing_",houseChimney:"WEB_HM_home_chimney_"},substrings:{house:"home",bench:"HM_bench",clothes:"clothes",bark:"IllustratedBark",leaf:"IllustratedLeaf",oil:"_Oil",petal:"petal"},optional:{about:"roles a world file may lack, the viewer handling both: the shipped crown's leaf cards leave the core with blender/scripts/remove_old_crown.py (V288; the grown tree's atlas is then web/tree-leaf-atlas.*)",substrings:["leaf"]}};var o0=new URLSearchParams(location.search).has("embed")&&window.parent!==window,Vh=[],jh=e=>{Vh.push(e)},Kh=!1,Xh=()=>{Kh=!0},Rt=e=>{for(let t of Vh)t(e);o0&&!Kh&&window.parent.postMessage({isola:"v1",...e},location.origin)},ag={opening:!1};function Yh(e,t,o){return new Promise(a=>{let n=null,r=!1,i=()=>{clearTimeout(s),removeEventListener("message",d),a(n)},s=setTimeout(()=>{r||i()},2500);function d(h){h.origin!==location.origin||!h.data||(h.data.isola==="ack"?(r=!0,ag.opening=!!h.data.opening):h.data.isola==="go"&&(h.data.world instanceof Blob&&(n=h.data.world),i()))}addEventListener("message",d),Rt({type:"hello",glb:e,build:t,bytes:o})})}var uc="isola-back",ng=10*6e4,Zh=()=>{try{return globalThis.sessionStorage}catch{return null}},fc=e=>Math.round(e*1e4)/1e4,a0=(e,t)=>Array.isArray(e)&&e.length===t&&e.every(Number.isFinite);function Qh(e,t=Zh(),o=Date.now()){if(!a0(e?.eye,3)||!a0([e.yaw,e.pitch],2))return!1;try{return t.setItem(uc,JSON.stringify({...e,eye:e.eye.map(fc),yaw:fc(e.yaw),pitch:fc(e.pitch),t:o})),!0}catch{return!1}}function Jh(e=Zh(),t=Date.now()){let o=null;try{o=JSON.parse(e.getItem(uc)),e.removeItem(uc)}catch{return null}return o&&a0(o.eye,3)&&a0([o.yaw,o.pitch],2)&&t-o.t>=0&&t-o.t<ng?{eye:o.eye,yaw:o.yaw,pitch:o.pitch,hour:Number.isFinite(o.hour)?o.hour:0,inside:!!o.inside,bench:!!o.bench}:null}function ep({camera:e,fly:t,free:o}){let a=null;return{step(){if(!o())return;let n=e.position;a||={eye:[0,0,0]},a.eye[0]=n.x,a.eye[1]=n.y,a.eye[2]=n.z,a.yaw=t.yaw,a.pitch=t.pitch,a.inside=!!globalThis.HOUSE_WALK?.within},get last(){return a}}}async function tp(e,{lookat:t,house:o,hours:a,stall:n=60,second:r=1e3}){let i=!1,s,d,h=async()=>{if(e.inside&&(await o.load(),i||o.state!=="ready"))return!1;let[l,v,f]=e.eye,c=Math.cos(e.pitch);if(t(l,v,f,l-Math.sin(e.yaw)*c,v+Math.sin(e.pitch),f-Math.cos(e.yaw)*c),e.hour){let b=await a();if(i)return!0;b?.set(e.hour)}return!0},x=new Promise(l=>{s=xi(n,()=>l(!1),r);let v=-1;d=setInterval(()=>{o.progress!==v&&(v=o.progress,s.heard())},r/4)});try{return await Promise.race([h(),x])}catch(l){return console.warn("not back where one was",l),!1}finally{i=!0,clearInterval(d),s.end()}}function op(e){let t=e.geometry,{position:o,uv:a}=t.attributes;if(a?.count!==288||o.count!==a.count)return null;let n=Array.from({length:32},()=>new K),r=new Uint8Array(32),i=new K,s=new ye(new Float32Array(a.count*3),3);for(let b=0;b<a.count;b++){let g=Math.round(31*a.getX(b));if(g<0||g>31)return null;a.getY(b)<.99&&(n[g].add(i.fromBufferAttribute(o,b).applyMatrix4(e.matrixWorld)),r[g]++)}if(r.some(b=>b!==8))return null;let d=new K(.006,0,.06),h=new Float32Array(32),x=new K,l=0,v=0,f=0;for(let b=0;b<n.length;b++){let g=Math.max(0,(b-2)/29),E=4*g*(1-g);n[b].multiplyScalar(1/r[b]).addScaledVector(d,Mo.smoothstep(g,.9,1)),b&&(i.subVectors(n[b],n[b-1]),h[b]=h[b-1]+i.length(),i.normalize(),x.addScaledVector(i,g-v),l+=i.y*(E-f)),v=g,f=E}if(Math.abs(l)<.01)return null;for(let b=0;b<a.count;b++){let g=Math.round(31*a.getX(b));s.setXYZ(b,Math.max(0,(g-2)/29),h[g],a.getY(b))}t.setAttribute("cord",s);let c=b=>{let g=1/0,E=0;for(let p=3;p<31;p++){let S=(p-2)/29,w=6.75*S*S*(1-S),m=(n[p].y-(b-.004))/w;m<g&&(g=m,E=p)}return{depth:Math.max(0,g),arc:h[E]}};return{eye:n[2],sag:x.divideScalar(l),tie:d,slack:c}}var ap=`
  vLay=cord;
  float t=cord.x;
  vec3 shift=cross(spin,uEye-uBoatC)+vec3(0.,uBoatHeave,0.);
  if(t==0.) rB+=cross(spin,rB)+vec3(0.,uBoatHeave,0.);
  else {
    rB+=shift*(1.-t)+uTie*smoothstep(.9,1.,t);
    rB.y+=4.*t*(1.-t)*dot(uSag,shift)-uSlack*6.75*t*t*(1.-t);
  }
`,np=`
  {
    float lay=vLay.y*30.-3.*vLay.z, k=fwidth(lay), st=abs(fract(lay)-.5)*2., w=max(.03,1.2*k), far_=smoothstep(.22,.60,k);
    float wrap=1.-smoothstep(.018,.048,min(vLay.x,1.-vLay.x)), fine=1.-smoothstep(.09,.4,fwidth(vLay.y)*88.);
    float yarn=.5+.25*sin(vLay.y*611.+vLay.z*37.)+.25*sin(vLay.y*283.-vLay.z*61.);
    vec3 cord_=mix(vec3(.215,.132,.064),vec3(.370,.250,.135),.8*smoothstep(.52-w,.52+w,st+.10*(yarn-.5)))*(.90+.20*mix(.5,yarn,fine));
    cord_=mix(cord_,vec3(.052,.031,.022),.9*(1.-smoothstep(.10,.10+w,st)));
    outgoingLight=mix(cord_,vec3(.225,.143,.074),far_);
    outgoingLight*=1.-wrap*(.32+.27*fine*sin(6.2831853*88.*vLay.y));


    float fromWet=abs(vLay.y-uWetArc), wet=1.-smoothstep(.07+.025*(yarn-.5),.13,fromWet);
    outgoingLight=mix(outgoingLight,outgoingLight*vec3(.40,.41,.47),wet);
    outgoingLight+=vec3(.060,.064,.070)*wet*fine*smoothstep(.78,.98,vLay.z<.5?1.-abs(vLay.z-.25)*4.:0.);
    { float side=vLay.y<uWetArc?-1.:1., cyc=uLineTime/7.3+step(0.,side)*.43, ph=fract(cyc), run=.13-ph*.13/.55, on=step(ph,.55)*step(.5,fract(sin(floor(cyc)*12.9898)*43758.5)),
        bead=on*(1.-smoothstep(.004,.010,abs(fromWet-max(0.,run))))*(1.-smoothstep(.15,.35,abs(vLay.z-.75)*2.)); outgoingLight+=vec3(.22,.23,.25)*bead*fine; }
  }
`;var rp="textureGrad(uWoodTile,at,clamp(dFdx(g),-px,px)*s,clamp(dFdy(g),-px,px)*s)";if(!Ct.includes(rp))throw new Error("shore-wood: the read in wood-brush.js has changed");var sp=Ct.replace(rp,()=>"textureLod(uWoodTile,at,log2(max(1.,px*.76*float(textureSize(uWoodTile,0).x))))");var{sin:pa,cos:cn,PI:Rn,abs:Lo,min:Et,max:st,hypot:vs,floor:dc,sign:rg}=Math,Ie=(e,t,o)=>new K(e,t,o),ip={c:[-7.45679827,-22.89040391],axis:[.3278029,-.94474613]},sg=1,ig=2,lp=3,lg=4,cp=5,cg=6,fp=7,up=8,mp=9,mc=10,fg=11,ug=12,mg=[[[.026,-.117],[.125,-.1072],[.226,-.106],[.32,-.1045],[.402,-.074],[.464,-.012],[.4985,.1]],[[.026,-.117],[.123,-.1065],[.221,-.105],[.313,-.1015],[.3925,-.071],[.4535,-.011],[.4862,.1016]],[[.026,-.113],[.1175,-.102],[.21,-.099],[.2965,-.0905],[.3695,-.0555],[.424,.0035],[.458,.1075]],[[.025,-.1025],[.1075,-.09],[.192,-.0855],[.269,-.07],[.332,-.031],[.378,.0255],[.412,.118]],[[.025,-.087],[.0955,-.0715],[.1675,-.0595],[.231,-.034],[.2785,.0105],[.311,.067],[.346,.136]],[[.028,-.06],[.0775,-.0365],[.127,-.01],[.163,.027],[.19,.0675],[.214,.11],[.25,.1635]]],dg={1:[[.985,-.054],[1.046,-.024],[1.098,.016],[1.143,.064],[1.18,.118],[1.211,.18],[1.238,.262]],"-1":[[-1,-.054],[-1.062,-.026],[-1.114,.008],[-1.16,.05],[-1.202,.098],[-1.236,.15],[-1.274,.215]]},Er=e=>e<=0?0:e>=12?13:e+.5,hg=[-1,...Array.from({length:11},(e,t)=>(t-5)*.19),1],dp=(e,t,o,a,n)=>t+.5*n*(o-e+n*(2*e-5*t+4*o-a+n*(3*(t-o)+a-e))),gs=(e,t)=>{if(e<0){let a=gs(0,t),n=gs(1,t);return a.map((r,i)=>2*r-n[i])}if(e>12){let a=gs(12,t),n=gs(11,t);return a.map((r,i)=>2*r-n[i])}if(e===0||e===12){let a=dg[e?1:-1][t];return[a[0],.0175,a[1]]}let o=mg[Lo(e-6)][t];return[hg[e],o[0],o[1]]},pg=Array.from({length:7},(e,t)=>Array.from({length:15},(o,a)=>gs(a-1,t))),jo=(e,t)=>{let o=Et(12.99999,st(0,t*13)),a=Et(11,st(0,o<1.5?0:dc(o-.5))),n=Er(a),r=Er(a+1),i=r-n,s=(o-n)/i,d=pg[e],h=(x,l)=>{let v=x?Er(x)-Er(x-1):1.5,f=x<12?Er(x+1)-Er(x):1.5,c=(d[x+1][l]-d[x][l])/v,b=(d[x+2][l]-d[x+1][l])/f;return(c*f+b*v)/(v+f)};return[0,1,2].map(x=>{let l=d[a+1][x],v=d[a+2][x],f=h(a,x)*i,c=h(a+1,x)*i,b=s*s,g=b*s;return(2*g-3*b+1)*l+(g-2*b+s)*f+(3*b-2*g)*v+(g-b)*c})},vg=(e,t)=>e<0?jo(0,t).map((o,a)=>2*o-jo(1,t)[a]):e>6?jo(6,t).map((o,a)=>2*o-jo(5,t)[a]):jo(e,t),Fa=(e,t)=>{let o=Et(5,dc(t)),a=t-o,n=[-1,0,1,2].map(r=>vg(o+r,e));return[0,1,2].map(r=>dp(n[0][r],n[1][r],n[2][r],n[3][r],a))},ws=(e,t)=>{let a=Fa(st(0,e-.004),t),n=Fa(Et(1,e+.004),t),r=Fa(e,st(0,t-.05)),i=Fa(e,Et(6,t+.05)),s=Ie(n[0]-a[0],n[2]-a[2],n[1]-a[1]);return Ie(i[0]-r[0],i[2]-r[2],i[1]-r[1]).cross(s).normalize().multiplyScalar(-1)},n0=e=>{let t=0,o=1;for(let a=0;a<24;a++){let n=(t+o)/2;jo(4,n)[0]<e?t=n:o=n}return(t+o)/2},va=.027,Dn=(e,t,o=va)=>{let a=Fa(e,t),n=ws(e,t);return Ie(a[0]-n.x*o,a[2]-n.y*o,st(.004,a[1]-n.z*o))},xs=e=>{let t=0,o=1;for(let a=0;a<24;a++){let n=(t+o)/2;jo(6,n)[0]<e?t=n:o=n}return jo(6,(t+o)/2)},xg=-.0605,Mt={x:.48,w:.05,y:.058,t:.0175},hp=[[-.84,.055,.87,.15],[-.8,-.118,.89,-.07]],pp=Mt.y+Mt.t+.018;function vp(e=!1){let{put:t,index:o,mesh:a}=or(Ie(1,1,1),e,900),[n,r]=ip.c,[i,s]=ip.axis,d=(p,S)=>S?Ie(p.x*i-p.z*s,p.y,p.x*s+p.z*i):Ie(n+p.x*i-p.z*s,.02+p.y,r+p.x*s+p.z*i),h=(p,S,w,m,y)=>y?o.push(p,w,S,p,m,w):o.push(p,S,w,p,w,m),x=(p,S)=>p*20+S,l=(p,S,w=0)=>{let m=st(0,Et(1,(xs(st(-1.2,Et(1.2,p)))[2]-S)/.2)),y=S<Mt.y-.01?.3*st(0,1-st(0,Lo(Lo(p)-Mt.x)-Mt.w)/.07):0,k=.26*st(0,Et(1,(Lo(p)-.8)/.25));return st(.25,1-.38*m-y-k*(.4+.6*m))},v=e?26:46,f=.0062;for(let p of[1,-1])for(let S=0;S<6;S++)for(let w of[0,1]){let m=e?[0,.5,1]:[0,.33,.67,1],y=[],k=w?[...m.map(_=>[_,-va-f*.8*(1-_),0]),[1,-va-f*.8,1]]:[[0,-.001,1],[0,f-.0014,1],...m.map(_=>[_+(_?0:.02),f*(1-_),0])];for(let[_,M,z]of k){let u=[];for(let L=0;L<=v;L++){let T=L/v,R=T,A=Et(6,S+_),D=Fa(R,A),N=ws(R,A),O=Et(1,Et(R,1-R)*14),W=w?M:M*O,P=Ie(D[0]+N.x*W,D[2]+N.y*W,st(w?.003:0,D[1]+N.z*W)),F=Ie(0,1,0).addScaledVector(N,-N.y).normalize(),U=w?z?F.clone():N.clone().multiplyScalar(-1):z?F.clone().multiplyScalar(-1).addScaledVector(N,.35):N.clone();U.normalize(),P.z*=p,U.z*=p;let $=D[0],G=(_-.5)*2,H=vs(...jo(S+1,R).map((B,I)=>B-jo(S,R)[I]))/2;u.push(t(d(P),d(U,1),[$,G*H,z?1:0,x(w?ig:sg,S+(p<0?6:0))],[H,1,1.2,w?l($,D[2])*(z?.62:1):z?.5:1]))}y.push(u)}for(let _=0;_+1<y.length;_++){if(!w&&_===1)continue;let M=w&&_===y.length-2?p>0:p>0!=!!w;for(let z=0;z<v;z++)h(y[_][z],y[_+1][z],y[_+1][z+1],y[_][z+1],M)}}function c(p,S,w,m,y,{r:k=.004,caps:_=[1,1],shade:M=()=>1,h:z=null}={}){let u=e?1:2,L=4*(u+1),T=[],R=[];for(let P=0;P<=S;P++)R.push(w(P/S));let A=0,D=R.map(([P,F],U)=>{let $=R[st(0,U-1)][0],G=R[Et(S,U+1)][0],H=G.clone().sub($).normalize(),B=F.clone().addScaledVector(H,-F.dot(H)).normalize();return[P,H,B,H.clone().cross(B)]}),N=R.reduce((P,F,U)=>P+(U?F[0].distanceTo(R[U-1][0]):0),0),O=(P,F)=>{let[U,$,G,H]=D[P],[B,I]=z?z(P/S):[m,y],Z=[],ae=Et(k,B*.8,I*.8),ee=F?ae*.45:0;for(let te=0;te<4;te++)for(let j=0;j<=u;j++){let J=(te+j/u)*Rn/2,ne=[1,-1,-1,1][te],Q=[1,1,-1,-1][te],re=cn(J),oe=pa(J),Y=ne*(B-ae-ee)+re*ae,se=Q*(I-ae-ee)+oe*ae,pe=U.clone().addScaledVector(G,Y).addScaledVector(H,se),xe=G.clone().multiplyScalar(re).addScaledVector(H,oe).addScaledVector($,F*.8).normalize();Z.push(t(d(pe),d(xe,1),[A-N/2,Y,se,p],[B,I,N/2,M(pe,xe)]))}return Z},W=Et(.0035,N/S*.3);for(let P=0;P<=S;P++)if(P&&(A+=R[P][0].distanceTo(R[P-1][0])),P===0&&_[0])T.push(O(0,-1)),D[0][0]=D[0][0].clone().addScaledVector(D[0][1],W),T.push(O(0,0));else if(P===S&&_[1]){let F=D[S][0].clone();D[S][0]=F.clone().addScaledVector(D[S][1],-W),T.push(O(S,0)),D[S][0]=F,T.push(O(S,1))}else T.push(O(P,0));for(let P=0;P+1<T.length;P++)for(let F=0;F<L;F++)h(T[P][F],T[P][(F+1)%L],T[P+1][(F+1)%L],T[P+1][F]);for(let P of[0,1])if(_[P]){let F=T[P?T.length-1:0],[U,$]=D[P?S:0],G=$.clone().multiplyScalar(P?1:-1),H=t(d(U),d(G,1),[(P?1:-1)*N/2,0,0,p],[m,y,N/2,M(U,G)]);for(let B=0;B<L;B++)P?o.push(H,F[B],F[(B+1)%L]):o.push(H,F[(B+1)%L],F[B])}}let b=Ie(0,0,1),g=Ie(0,1,0);{let p=[[-1.293,.292],[-1.288,.24],[-1.27,.18],[-1.236,.092],[-1.18,.008],[-1.1,-.048],[-1,-.084],[-.86,-.112],[-.66,-.138],[-.44,-.158],[-.22,-.172],[0,-.178],[.22,-.172],[.44,-.158],[.66,-.138],[.84,-.114],[.96,-.092],[1.052,-.052],[1.128,.012],[1.194,.102],[1.24,.19],[1.272,.27],[1.29,.335],[1.3,.392]],S=p.length-1,w=k=>{let _=Et(S-1e-6,k*S),M=dc(_),z=_-M,u=T=>p[st(0,Et(S,T))];return[0,1].map(T=>dp(u(M-1)[T],u(M)[T],u(M+1)[T],u(M+2)[T],z))},m=k=>.026+.012*st(0,Et(1,(Lo(k)-.8)/.3)),y=k=>{let _=w(st(0,k-.01)),M=w(Et(1,k+.01)),z=vs(M[0]-_[0],M[1]-_[1]);return[-(M[1]-_[1])/z,(M[0]-_[0])/z]};c(x(fp,0),e?40:70,k=>{let _=w(k),M=y(k),z=m(_[0]);return[Ie(_[0]+M[0]*z,_[1]+M[1]*z,0),b]},.0175,.03,{r:.006,h:k=>[.0175+.002*st(0,Lo(k-.5)*2-.93)/.07,m(w(k)[0])]});for(let k of[1,-1])c(x(fp,k>0?1:2),9,_=>{let M=k>0?1:0,z=_*5.9+.05,u=Fa(M,z);return[Ie(u[0]-k*(.04-.006*_),u[2]+.012*(1-_),0),b]},.023,.016,{r:.004,shade:_=>l(_.x,_.y)})}[-.855,-.665,-.475,-.285,-.095,.095,.285,.475,.665,.855].forEach((p,S)=>{let w=n0(p);c(x(lp,S),e?18:30,m=>{let y=m*2-1,k=Lo(y)*5.88,_=Dn(w,k,va+.0085);if(k<.9){let M=Dn(w,.9,va+.0085);_.y=st(_.y,M.y)}return _.z*=rg(y)||1,Lo(y)<.02&&(_.z=0),[_,Ie(1,0,0)]},.0115,.0062,{r:.003,caps:[0,0],shade:m=>l(m.x,m.y)})}),[[0,.83],[.106,.7],[-.106,.69],[.212,.47],[-.212,.48]].forEach(([p,S],w)=>{let m=y=>-.0585+.078*y*y+.002*pa(w*2.1);c(x(lg,w),e?6:12,y=>{let k=(y*2-1)*S;return[Ie(k+.008*pa(w*3),m(k),p*(1-.1*(k/S)**2)),b]},.048,.0065,{r:.0035,shade:(y,k)=>l(y.x,y.y+.03)*(k.y<-.3?.5:1)*(1-.22*st(0,(Lo(y.z)-.2)/.06))})});{let p=xg,S=e?8:9,w=1,m=[],y=M=>{let z=n0(M);if(Dn(z,0,va).y>=p)return 0;let u=0,L=3;for(let T=0;T<22;T++){let R=(u+L)/2;Dn(z,R,va).y<p?u=R:L=R}return st(0,Dn(z,u,va).z-.002)},k=0,_=0;for(let M=0;M<1.2&&y(M)>.004;M+=.01)_=M;for(let M=0;M>-1.2&&y(M)>.004;M-=.01)k=M;for(let M=0;M<=S;M++){let z=k+(_-k)*M/S,u=y(z),L=[];for(let T=0;T<=w;T++){let R=(T/w*2-1)*u;L.push(t(d(Ie(z,p,R)),d(Ie(0,1,0),1),[z,R,0,x(ug,0)],[st(u,.001),1,1,1]))}m.push(L)}for(let M=0;M<S;M++)for(let z=0;z<w;z++)h(m[M][z],m[M][z+1],m[M+1][z+1],m[M+1][z],!1)}{let p=e?7:10,S=.038,w=2.55,m=Ie(cn(w),0,pa(w)),y=Ie(0,1,0),k=Ie(-pa(w),0,cn(w)),_=Ie(-.22,-.0465+.078*.22*.22+S,-.012),M=x(mc,5),z=(L,T,R)=>{let A=T/p*Rn*2,D=y.clone().multiplyScalar(cn(A)).addScaledVector(k,pa(A));return[_.clone().addScaledVector(m,L).addScaledVector(D,R),D,A]},u=L=>.06+.042*(1-cn(L/p*Rn*2))/2;for(let L of[0,1]){let T=S-.0016*L,R=[],A=[],D=L?-1:1;for(let W=0;W<p;W++){let[P,F]=z(-.045,W,T),[U]=z(-.045+u(W),W,T),$=F.clone().multiplyScalar(D);R.push(t(d(P),d($,1),[-.045,W/p,L,M],[1,1,1,1])),A.push(t(d(U),d($,1),[-.045+u(W),W/p,L,M],[1,1,1,1]))}let N=t(d(_.clone().addScaledVector(m,-.045)),d(m.clone().multiplyScalar(L?1:-1),1),[-.045,0,L,M],[1,1,1,1]),O=[];for(let W=0;W<p;W++){let[P]=z(-.045,W,T);O.push(t(d(P),d(m.clone().multiplyScalar(L?1:-1),1),[-.045,W/p,L,M],[1,1,1,1]))}for(let W=0;W<p;W++){let P=(W+1)%p;h(R[W],R[P],A[P],A[W],!!L),o.push(...L?[N,O[W],O[P]]:[N,O[P],O[W]])}}}for(let p of[1,-1])c(x(lp,p>0?10:11),e?10:18,S=>{let w=(S*2-1)*.74,m=n0(w),y=3,k=6;for(let M=0;M<18;M++){let z=(y+k)/2;Fa(m,z)[2]<.029?y=z:k=z}let _=Dn(m,y,va+.021);return _.y=.029,_.z*=p,[_,g]},.0125,.0065,{r:.003,shade:S=>l(S.x,S.y)});for(let p of[1,-1]){let S=n0(p*Mt.x),w=4,m=6;for(let k=0;k<18;k++){let _=(w+m)/2;Fa(S,_)[2]<Mt.y?w=_:m=_}let y=Dn(S,w,va+.004).z;c(x(up,p>0?1:0),12,k=>[Ie(p*Mt.x,Mt.y+.003*cn((k-.5)*Rn),(k*2-1)*y),Ie(1,0,0)],Mt.w,Mt.t,{r:.006,shade:(k,_)=>(_.y<-.3?.42:1)*(1-.34*st(0,(Lo(k.z)-.28)/.13))});for(let k of[1,-1]){let _=xs(p*Mt.x);c(x(up,2+(p>0?2:0)+(k>0?1:0)),6,M=>{let z=M*Rn/2,u=_[2]-Mt.y-.012;return[Ie(p*Mt.x,Mt.y+Mt.t+.004+u*(1-cn(z))*.92,k*(y-.004-.07*(1-pa(z))+.01*M)),Ie(1,0,0)]},.0095,.009,{r:.003,h:M=>[.0095,.007+.009*pa(M*Rn)],shade:()=>.86})}}for(let p of[1,-1]){let S=(w,m,y)=>{let k=w,_=jo(6,k),M=ws(k,5.9),z=vs(M.x,M.z)||1,u=Ie(M.x/z,0,M.z/z);return Ie(_[0]+u.x*m,_[2]+y,st(.012,_[1]+u.z*m)*p)};c(x(cp,p>0?0:1),e?30:54,w=>{let m=ws(w,5.9),y=vs(m.x,m.z)||1;return[S(w,-.0145,.0275),Ie(m.x/y,.12,p*m.z/y)]},.0295,.0265,{r:.007,shade:(w,m)=>{let y=m.z*p<-.3;return m.y<-.4?.5:y?.74:1}}),c(x(cg,p>0?0:1),e?30:54,w=>{let m=ws(w,5.8),y=vs(m.x,m.z)||1;return[S(w,.0065,-.0165),Ie(0,1,0).addScaledVector(Ie(m.x/y,0,p*m.z/y),-.12)]},.0125,.0085,{r:.006,shade:(w,m)=>m.y<-.4?.72:1})}for(let[p,S,w]of[[1,.945,1.225],[-1,.93,1.262]]){let m=e?5:9,y=e?4:8,k=z=>st(.003,xs(p*z)[1]-.03),_=(z,u)=>xs(p*z)[2]+.03+.008*(1-u*u),M=[];for(let z=0;z<=m;z++){let u=S+(w-S)*z/m,L=[];for(let T=0;T<=y;T++){let R=T/y*2-1,A=z===0?.035*(1-R*R):.035*(1-R*R)*(1-z/m)**2;L.push(t(d(Ie(p*(u+A),_(u,R),R*k(u))),d(Ie(0,1,.06*R).normalize(),1),[p*(u+A),R*k(u),0,x(mp,p>0?0:1)],[k(u),1,1.3,1-.3*st(0,Lo(R)-.72)/.28]))}M.push(L)}for(let z=0;z<m;z++)for(let u=0;u<y;u++)h(M[z][u],M[z][u+1],M[z+1][u+1],M[z+1][u],p<0);c(x(mp,p>0?2:3),e?6:12,z=>{let u=z*2-1;return[Ie(p*(S+.035*(1-u*u)),_(S,u)-.01,u*(k(S)+.006)),g]},.0125,.007,{r:.004,shade:(z,u)=>u.y<-.3?.5:.95})}for(let p of[1,-1]){let w=xs(.15),m=w[2]+.054,y=p*(w[1]-.016);c(x(cp,p>0?2:3),4,_=>[Ie(.15+(_-.5)*.17,m+.0045,y),b],.023,.0085,{r:.005});let k=_=>{let M=(_-.5)*1.36*Rn;return Ie(.15+.024*pa(M)*(1+.1*Lo(_-.5)*2),m+.052-.03*cn(M),y)};c(x(mc,0),e?9:16,_=>[k(_),b],.0052,.0046,{r:.0044}),c(x(mc,1),2,_=>[Ie(.15,m+.008+.016*_,y),b],.0064,.0064,{r:.006})}return hp.forEach(([p,S,w,m],y)=>c(x(fg,y),e?9:22,k=>[Ie(p+(w-p)*k,pp+.002*pa(k*3.1),S+(m-S)*k),b],.015,.015,{r:.0145,shade:(k,_)=>_.y<-.5?.55:1,h:k=>{let _=st(0,Et(1,(k-.7)/.13)),M=_*_*(3-2*_),z=st(0,(k-.965)/.035);return[(.0125+.0025*Et(1,k/.08))*(1-M)+.05*M*(1-.22*z*z),.015*(1-M)+.0052*M]}})),a()}var Ca=e=>{let t=String(+e.toFixed(5));return e<0?"("+(/\./.test(t)?t:t+".")+")":/\./.test(t)?t:t+"."},gg=[.17,-.92],xp=sp+`
uniform float uBoatLow, uBoatNone;
float halfBreadth(float x){ float q=max(0.,1.-x*x/1.5876); return .4985*pow(q,.8); }

float shadeInBoat(vec3 at,float kind){
  vec2 lean=vec2(${gg.map(Ca)}), wave=.0050*(vec2(bnNoise(at.xz*17.),bnNoise(at.zx*15.+7.))-.5)+.0024*(vec2(bnNoise(at.xz*61.+3.),bnNoise(at.zx*57.+11.))-.5), p=at.xz+wave; float in_=-1.;
  float top=.150+.070*at.x*at.x, up=top-at.y; if(up>.012&&kind!=1.&&kind!=5.&&kind!=9.){ vec2 q=p-lean*up; in_=max(in_,q.y-(halfBreadth(q.x)-.046)); }
  up=${Ca(Mt.y+Mt.t)}-at.y; if(up>.030&&kind!=1.){ vec2 q=p-lean*up; in_=max(in_,min(${Ca(Mt.w)}-abs(abs(q.x)-${Ca(Mt.x)}),halfBreadth(q.x)-abs(q.y))); }
  up=.150+.110*at.x*at.x-at.y; if(up>.030&&kind!=1.&&kind!=5.&&kind!=9.){ vec2 q=p-lean*up; float w=q.y/max(.05,halfBreadth(q.x)); in_=max(in_,abs(q.x)-.935-.035*(1.-w*w)); }
  up=${Ca(pp)}-at.y; if(up>.006&&kind!=11.&&kind!=1.){ vec2 q=p-lean*up;
    ${hp.map(([e,t,o,a])=>`{ float f=(q.x-(${Ca(e)}))/${Ca(o-e)}; if(f>.0&&f<1.) in_=max(in_,mix(.0135,.049,smoothstep(.70,.83,f))-abs(q.y-(${Ca(t)})-(${Ca(a-t)})*f)); }`).join(`
    `)} }
  return in_;
}
vec3 boatPaint(vec4 o,vec4 h,vec4 hull,vec3 way){
  float code=floor(o.w+.5),kind=floor(code/20.),n=code-kind*20.,px=max(length(dFdx(o.xyz)),length(dFdy(o.xyz))),near=1.-smoothstep(.0010,.0050,px),fine=1.-smoothstep(.0025,.0090,px);
  float s=o.y+o.z*1.31, soft=max(.0007,.6*px);
  bool skin_=kind==1.||kind==2.;
  float ex=h.x-abs(o.y),ez=skin_||kind==9.&&n<1.5?1.:h.y-abs(o.z),edge=skin_?h.x+o.y:min(max(ex,ez),1.);

  float slow=bnNoise(vec2(o.x*2.7+code*7.3,code*.37+s*3.)), rag=bnNoise(vec2(o.x*31.+code*3.,s*60.));

  if(kind==10.&&n>4.5){ float mot=bnNoise(vec2(o.x*40.,o.y*6.)+code),sp=smoothstep(.66,.74,bnNoise(vec2(o.x*300.,o.y*72.)+3.1)+.10*(mot-.5)); vec3 t=mix(vec3(.205,.212,.214),vec3(.262,.264,.258),mot);
    t=mix(t,vec3(.205,.120,.068),.50*sp*near); float lip_=smoothstep(.005,.0,abs(o.x-(-.045+.060+.042*(1.-cos(o.y*6.2832))*.5))); t=mix(t,vec3(.420,.414,.392),.75*lip_); t*=o.z>.5?mix(.30,.62,smoothstep(-.045,.07,o.x))*(1.+.25*lip_):mix(.70,1.12,smoothstep(-.4,.9,way.y)); float in_=shadeInBoat(vec3(hull.x,hull.w,hull.y),kind),lit=1.-smoothstep(-soft,soft,in_),day=(1.-uBoatNone)*(1.-.7*uBoatLow)*(1.-.70*smoothstep(.008,.034,px));
    return t*mix(vec3(1.),mix(vec3(.62,.60,.68),vec3(1.06,1.04,1.),lit),day); }

  if(kind==10.&&n<1.5){ float bloom=smoothstep(.55,.66,bnNoise(o.xy*140.+code))*.55, along=o.x/max(h.z,.001)*.5+.5, wear_=n>.5?.85:exp(-pow((along-.5)/.16,2.))*smoothstep(-.2,.6,-o.z/max(h.y,.001)+.3);
    vec3 b=mix(vec3(.150,.112,.066),vec3(.150,.190,.150),bloom*(1.-wear_)); b=mix(b,vec3(.560,.450,.270),wear_*(.55+.45*near)); return b*mix(.55,1.,h.w); }
  if(kind==10.){ float rust=smoothstep(.52,.60,bnNoise(o.xy*160.+code)),rubbed=smoothstep(.50,.62,o.y/max(h.x,.001)+.3*(rag-.5)); return mix(mix(vec3(.100,.092,.088),vec3(.150,.074,.036),rust*.7),vec3(.330,.316,.290),.65*rubbed*near)*mix(.5,1.,h.w); }


  if(kind==12.){ float sky=smoothstep(.60,.70,bnNoise(vec2(o.x*3.1,o.y*14.+o.x*1.3))+.14*(slow-.5)); vec3 w=mix(vec3(.068,.054,.036),vec3(.210,.214,.215),.30*sky);
    float in_=shadeInBoat(vec3(hull.x,hull.w,hull.y),kind),lit=1.-smoothstep(-soft,soft,in_),day=(1.-uBoatNone)*(1.-.7*uBoatLow)*(1.-.70*smoothstep(.008,.034,px));
    w*=mix(vec3(1.),mix(vec3(.66,.64,.70),vec3(1.04,1.02,1.),lit),day);
    float e_=abs(o.y)/h.x, held=(1.-smoothstep(.62,1.02,e_+.10*(bnNoise(vec2(o.x*9.,o.y*30.))-.5)))*(.45+.55*smoothstep(.30,.70,bnNoise(vec2(o.x*2.2+o.y*1.5,o.y*34.))))*(.70+.30*smoothstep(.35,.65,bnNoise(vec2(o.x*11.,o.y*5.))));
    vec3 over=mix(mix(vec3(.500,.560,.620),vec3(.600,.500,.440),uBoatLow),vec3(.050,.060,.085),uBoatNone); w=mix(w,over,.46*held*(1.-.55*uBoatNone)); w*=1.-.35*smoothstep(.70,1.,e_);
    vec2 lf=o.xy-vec2(.060,-.262); lf=vec2(dot(lf,vec2(.94,-.34)),dot(lf,vec2(.34,.94))); float lu=lf.x/.027, lw=.0105*pow(max(0.,1.-lu*lu),.75)*(1.+.12*sign(lf.y)*lu),
      leaf=(1.-smoothstep(lw-soft,lw+soft,abs(lf.y)))*step(abs(lu),1.)+(1.-smoothstep(.0007,.0007+soft,abs(lf.y)))*step(-1.6,lu)*step(lu,-.98);
    vec3 lc=mix(vec3(.380,.330,.150),vec3(.300,.220,.110),smoothstep(.2,.9,abs(lu)+.3*(bnNoise(lf*300.)-.5))); lc*=1.-.35*(1.-smoothstep(.0005,.0005+soft,abs(lf.y)))*step(abs(lu),.95);
    return mix(w,lc*mix(vec3(1.),mix(vec3(.66,.64,.70),vec3(1.06,1.03,1.),lit),day),leaf); }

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

    float grip=1.-smoothstep(.075,.125,along+.012*(rag-.5)); c=mix(c,vec3(.690,.600,.450),.62*grip); ply*=1.-.45*grip;
    float ar=atan(o.z,o.y), scuff=collar*smoothstep(.35,.75,cos(ar-.6))*smoothstep(.40,.56,bnNoise(vec2(along*90.,ar*3.))); c=mix(c,vec3(.420,.260,.150),.55*scuff);
    float tk=collar*(1.-smoothstep(.0012,.0012+px,length(vec2((fract(along*h.z*2./.011)-.5)*.011,(abs(ar+2.4)-.0)*.0145))))*fine; c=mix(c,vec3(.090,.075,.060),.85*tk);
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
`;var Je={c:{value:new K(0,.02,0)},axis:{value:new Me(1,0)},level:{value:.02},heave:{value:0},roll:{value:0},pitch:{value:0},ready:!1},gp={value:0};function wp(e,t={value:.02}){Je.level=t,e.then(o=>{Je.c.value.set(o.center[0],.02,o.center[1]);let a=0,n=[1,0];for(let r of o.polygon)for(let i of o.polygon){let s=i[0]-r[0],d=i[1]-r[1],h=s*s+d*d;h>a&&(a=h,n=[s,d])}Je.axis.value.set(n[0],n[1]).normalize(),Je.ready=!0}).catch(()=>{})}var Mr=e=>2*Math.PI/e;function yp(e,t=Je.level.value){gp.value=e,Je.heave.value=t-.02+.02*Math.sin(e*Mr(4.3))+.008*Math.sin(e*Mr(3.1)+1.3),Je.roll.value=.021*Math.sin(e*Mr(4.7)+.7)+.009*Math.sin(e*Mr(3.3)),Je.pitch.value=.012*Math.sin(e*Mr(3.9)+2)+.005*Math.sin(e*Mr(5)+.4)}function bp(e,t,o){t.updateWorldMatrix(!0,!1);let a=o&&op(t),n={value:t.matrixWorld.clone().invert()},r=e.onBeforeCompile;e.onBeforeCompile=i=>{if(r&&r.call(e,i),Object.assign(i.uniforms,{uBoatC:Je.c,uBoatAxis:Je.axis,uBoatHeave:Je.heave,uBoatRoll:Je.roll,uBoatPitch:Je.pitch,uBoatInv:n}),a){let d=a.slack(Je.level.value);Object.assign(i.uniforms,{uEye:{value:a.eye},uSag:{value:a.sag},uTie:{value:a.tie},uSlack:{value:d.depth},uWetArc:{value:d.arc},uLineTime:gp})}o||Object.assign(i.uniforms,{uBoatSea:Je.level,uWoodTile:pt,uBoatLow:Qa,uBoatNone:Wt});let s=a?"varying vec3 vLay; uniform float uWetArc, uLineTime;":o?"":"varying vec4 vHull, vOak, vOakHalf; varying vec3 vPlank;";i.vertexShader=s+(a?"attribute vec3 cord; uniform vec3 uEye,uSag,uTie; uniform float uSlack;":o?"":"attribute vec4 oak, oakHalf; uniform float uBoatSea;")+`uniform vec3 uBoatC; uniform vec2 uBoatAxis; uniform float uBoatHeave, uBoatRoll, uBoatPitch; uniform mat4 uBoatInv;
`+i.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
      {
        vec3 wpB = (modelMatrix * vec4(transformed, 1.0)).xyz;
        vec3 rB = wpB - uBoatC;
        vec2 across=vec2(-uBoatAxis.y,uBoatAxis.x);
        vec3 spin=vec3(uBoatRoll*uBoatAxis+uBoatPitch*across,0.).xzy;
        ${a?ap:o?`
          rB+=(cross(spin,rB)+vec3(0.,uBoatHeave,0.))*(1.-smoothstep(.9,2.4,length(rB.xz)));`:`
          vHull.xy=vec2(dot(rB.xz,uBoatAxis),dot(rB.xz,across));
          vHull.w=rB.y; vOak=oak; vOakHalf=oakHalf;
          { vec3 nB=mat3(modelMatrix)*normal; vPlank=vec3(dot(nB.xz,uBoatAxis),nB.y,dot(nB.xz,across)); }
          rB+=cross(spin,rB)+vec3(0.,uBoatHeave,0.);
          vHull.z=rB.y+uBoatC.y-uBoatSea;
          transformedNormal+=cross(mat3(viewMatrix)*spin,transformedNormal);`}
        transformed = (uBoatInv * vec4(rB + uBoatC, 1.0)).xyz;
      }`),i.fragmentShader=s+(o?"":ar+xp)+i.fragmentShader.replace("#include <opaque_fragment>",(a?np:o?"":"outgoingLight=boatPaint(vOak,vOakHalf,vHull,normalize(vPlank));")+`
#include <opaque_fragment>`)},e.customProgramCacheKey=()=>"boat-worn-"+(a?"mooring":o?"rope":"hull-brushed")}var{sin:Ia,cos:r0,PI:wg,abs:ys,min:yg,max:bg}=Math,so=(e,t,o)=>new K(e,t,o),hc=wg*2,xt={s:[-2.735,2.7],t:.446,top:.342,thick:.058},To={t:.335,w:.083,y:[.118,.283]},it={t:.372,w:.078,y:[.34,.418]},Ko={r:.086,top:.876,foot:-1.25},Xo={r:.097,top:.868,tie:.735},Nn={s:.092,t:.052,foot:-1.15},bo={s:.128,w:.04,y:[.028,.078],t:.7},bt={s:-2.894,w:.146,t:.392,board:.072,thick:.016,bear:.265,over:.022,sand:[.038,-.0099,.0484]},_g=(e,t)=>bt.sand[0]+bt.sand[1]*(e-bt.s)+bt.sand[2]*t,Sp=200,i0=150,pc=100,Sg=()=>{let e=[],[t,o]=xt.s,a=29,n=t,r=Array.from({length:a},(d,h)=>.15+.062*ua(h+3)),i=Array.from({length:a-1},(d,h)=>.007+.01*ua(h+71)),s=(o-t-i.reduce((d,h)=>d+h,0))/r.reduce((d,h)=>d+h,0);return r.forEach((d,h)=>{e.push({s:n+d*s/2,w:d*s/2,k:h}),n+=d*s+(i[h]||0)}),e};function Ep(e=!1){let{piece:t,bolt:o,put:a,index:n,mesh:r}=or(so(1,1,1),e,Sp),[i,s]=qe.centre,[d,h]=qe.axis,x=so(d,0,h),l=so(-h,0,d),v=so(0,1,0),f=(m,y,k)=>so(i+d*m-h*y,k,s+h*m+d*y),c=1;for(let m of[-1,1])t(c++,f(xt.s[0]+.035,m*To.t,(To.y[0]+To.y[1])/2),f(xt.s[1]-.04,m*To.t,(To.y[0]+To.y[1])/2),v,(To.y[1]-To.y[0])/2,To.w,{rows:14,r:.012,dark:(y,k)=>y>.02?.62:k*m>0?.8:.92});c=10;for(let{s:m,w:y,k}of Sg()){let _=u=>ua(k*7+u)-.5,M=xt.top-xt.thick/2+.004*_(1),z=xt.t;t(c++,f(m+.006*_(2),-z+.02*_(3),M+.003*_(4)),f(m-.006*_(2),z+.02*_(5),M-.003*_(4)),x,y,xt.thick/2,{rows:6,r:.009,dark:(u,L,T,R)=>ys(T)>z-.014?.5:(ys(R)>.5?.5:1)*(L>0?.55:1)})}c=50;for(let m of[-1,1]){let y=m<0?.42:-.36,k=(it.y[0]+it.y[1])/2;for(let[_,M]of[[xt.s[0]-.012,y-.004],[y+.004,xt.s[1]+.012]]){let z=ua(c*3)-.5;t(c++,f(_,m*it.t+.006*z,k),f(M,m*it.t-.006*z,k+.003*z),l,it.w,(it.y[1]-it.y[0])/2,{rows:16,r:.013,dark:(L,T)=>T>.01?.66:1});let u=Math.round((M-_)/.85);for(let L=0;L<u;L++)o(f(_+(M-_)*(L+.5)/u+.05*(ua(c*5+L)-.5),m*it.t,it.y[1]-6e-4),v,c*9+L-450)}}c=60;for(let m of[-1,1])for(let y of[-1,1])t(c++,f(m*qe.end[0],y*qe.end[1],Nn.foot),f(m*qe.end[0],y*qe.end[1],To.y[0]+.004),x,Nn.s,Nn.t,{rows:6,r:.012,dark:(k,_,M)=>M>.52?.62:1});for(let m of[-1,1])t(c++,f(m*bo.s,-bo.t-.012*m,(bo.y[0]+bo.y[1])/2),f(m*bo.s,bo.t-.01*m,(bo.y[0]+bo.y[1])/2),x,bo.w,(bo.y[1]-bo.y[0])/2,{rows:9,r:.013,rake:.55,dark:(y,k,_)=>ys(_)<.44?.52:1});let b=60;for(let m of[-1,1])for(let y of[-1,1])o(f(m*(bo.s+bo.w-4e-4),y*qe.middle,.053),x.clone().multiplyScalar(m),b++);c=66,t(c++,f(xt.s[0]+.023,-.417,.112),f(xt.s[0]+.023,.417,.112),v,.171,.02,{rows:4,r:.006,dark:m=>m>.15?.5:m<-.02?.7:.88});let g=(m,y)=>_g(m,y)+bt.over;for(let m of[-1,1]){let y=bt.s+m*(bt.w-bt.board)-.002*m,k=ua(m+41)-.5,_=M=>g(y,M)+bt.thick;t(c++,f(y,-bt.t+.006*k,_(-bt.t)+.002*k),f(y-.004*m,bt.t-.01*k,_(bt.t)-.002*k),x,bt.board-.006,bt.thick,{rows:4,r:.007,wear:1.1,dark:(M,z,u)=>ys(u)>bt.t-.012?.62:z<-.006?.58:1})}for(let m of[-1,1]){let y=m*bt.bear,k=-.07,_=g(bt.s,y),M=(_-k)/2;t(c++,f(bt.s-bt.w+.02,y,(k+_)/2),f(bt.s+bt.w-.02,y+.004*m,(k+_)/2),l,.052,M,{rows:4,r:.008,dark:(z,u)=>u>M-.006?.5:.42+.18*(u+M)/(2*M)})}c=pc;let E=[[.01,-.006],[-.008,.01]];[-1,1].forEach((m,y)=>t(c++,f(0,m*qe.middle,Ko.foot),f(E[y][0],m*qe.middle+E[y][1],Ko.top-.02*y),x,Ko.r,Ko.r,{round:!0,taper:.045,rows:14,r:.014,dark:(k,_,M)=>{let z=(Ko.foot+Ko.top)/2+M;return z<.42&&z>.1&&_*m<0?.74:1}}));let[p,S]=qe.mooring;t(c++,f(p,S,Ko.foot),f(p-.004,S+.006,Xo.top),x,Xo.r,Xo.r,{round:!0,taper:.03,rows:14,r:.016,dark:(m,y,k)=>{let _=(Ko.foot+Xo.top)/2+k;return ys(_-Xo.tie+.03)<.075?.66:1}});let w=Zi.value?.[e?"hitch_light":"hitch"];if(w){let{pos:m,made:y,index:k,seams:_}=w,M=m.length/3,z=new Float32Array(M*3),u=so(0,0,0),L=so(0,0,0),T=so(0,0,0),R=so(0,0,0);for(let D=0;D<k.length;D+=3){let[N,O,W]=[k[D],k[D+1],k[D+2]];u.fromArray(m,N*3),L.fromArray(m,O*3).sub(u),T.fromArray(m,W*3).sub(u),R.crossVectors(L,T);for(let P of[N,O,W])for(let F=0;F<3;F++)z[P*3+F]+=R.getComponent(F)}for(let D=0;D<_.length;D+=2)for(let N=0;N<3;N++){let O=z[_[D]*3+N]+z[_[D+1]*3+N];z[_[D]*3+N]=z[_[D+1]*3+N]=O}let A=[];for(let D=0;D<M;D++){let[N,O,W]=[m[D*3],m[D*3+1],m[D*3+2]],[P,F,U]=[z[D*3],z[D*3+1],z[D*3+2]];A.push(a(f(p+N,S+W,O),so(d*P-h*U,F,h*P+d*U),[y[D*3],y[D*3+1],0,i0],[.0135,.0135,1,y[D*3+2]]))}for(let D=0;D<k.length;D++)n.push(A[k[D]]);return r()}{let y=e?40:76,k=e?5:8,_=Xo.r*.985+.0135*.82,M=2.62,z=Math.atan2(.48-S,2.645-p),u=[],L=0,T=null,R=null;for(let N=0;N<=y;N++){let O=N/y,W=z-O*M*hc,P=so(p+r0(W)*(_+.004*Ia(O*40)),S+Ia(W)*(_+.004*Ia(O*40)),Xo.tie-.003-O*M*.0135*1.92+.004*Ia(W*2+1));u.push(P)}{let N=u[y],O=z-M*hc,W=so(r0(O),Ia(O),0),P=so(Ia(O),-r0(O),0);for(let F=1;F<=10;F++){let U=F/10;u.push(N.clone().addScaledVector(W,.016*Ia(U*2.4)).addScaledVector(P,.04*Ia(U*1.6)).add(so(0,0,-.19*U*(.45+.55*U))))}}let A=[];u.forEach((N,O)=>{let W=f(N.x,N.y,N.z),P=u[yg(O+1,u.length-1)],F=u[bg(O-1,0)],U=f(P.x,P.y,P.z).sub(f(F.x,F.y,F.z)).normalize(),$=so(0,0,0);R=(R||v.clone()).addScaledVector(U,-(R||v).dot(U)).normalize(),$.crossVectors(U,R),T&&(L+=W.distanceTo(T)),T=W;let G=O===u.length-1,H=O>u.length-3?1.22:1;for(let B=0;B<k;B++){let I=B/k*hc,Z=R.clone().multiplyScalar(r0(I)).addScaledVector($,Ia(I));A.push(a(W.clone().addScaledVector(Z,.0135*(G?.55:H)),Z,[L,I,0,i0],[.0135,.0135,1,O<y?.86:1]))}});for(let N=0;N+1<u.length;N++)for(let O=0;O<k;O++){let W=A[N*k+O],P=A[N*k+(O+1)%k],F=A[(N+1)*k+O],U=A[(N+1)*k+(O+1)%k];n.push(W,P,F,P,U,F)}let D=(u.length-1)*k;for(let N=1;N+1<k;N++)n.push(A[D],A[D+N+1],A[D+N])}return r()}function Mp(){let[e,t]=qe.centre,[o,a]=qe.axis,n=[],r=[],i=(l,v,f)=>n.push(e+o*l-a*v,f,t+a*l+o*v),s=(l,v,f,c,b,g)=>{let E=n.length/3;for(let p of[b,g])for(let[S,w]of[[l,f],[v,f],[v,c],[l,c]])i(S,w,p);for(let p of[[0,1,2,3],[4,7,6,5],[0,4,5,1],[1,5,6,2],[2,6,7,3],[3,7,4,0]])r.push(E+p[0],E+p[1],E+p[2],E+p[0],E+p[2],E+p[3])},d=(l,v,f,c,b,g=10)=>{let E=n.length/3;for(let p of[c,b])for(let S=0;S<g;S++){let w=S/g*Math.PI*2;i(l+f*Math.cos(w),v+f*Math.sin(w),p)}for(let p=0;p<g;p++){let S=(p+1)%g;r.push(E+p,E+g+p,E+S,E+S,E+g+p,E+g+S),p>1&&r.push(E+g,E+g+p,E+g+p-1)}};s(xt.s[0]+.01,xt.s[1]-.01,-xt.t+.01,xt.t-.01,To.y[0]+.006,xt.top-.012);for(let l of[-1,1])s(xt.s[0]+.01,xt.s[1]-.01,l*(it.t-it.w+.01),l*(it.t+it.w-.01),it.y[0]-.004,it.y[1]-.012);for(let l of[-1,1])d(0,l*qe.middle,Ko.r-.01,-.4,it.y[1]-.012);d(qe.mooring[0],qe.mooring[1],Xo.r-.01,-.4,it.y[1]-.012);for(let l of[-1,1])for(let v of[-1,1])s(l*qe.end[0]-Nn.s+.01,l*qe.end[0]+Nn.s-.01,v*qe.end[1]-Nn.t+.01,v*qe.end[1]+Nn.t-.01,-.4,To.y[0]+.01);let h=new Xe;h.setAttribute("position",new ht(n,3)),h.setIndex(r);let x=new Le(h,new $t({colorWrite:!1,depthWrite:!1,side:ct}));return x.name="Jetty shade",x.castShadow=!0,x.layers.set(ri),x.userData.shadowStatic=!0,x}var _p=[.04,-.92],s0=(()=>{let e=[],t=50;for(let o of[-1,1]){let a=o<0?.42:-.36;for(let[n,r]of[[xt.s[0]-.012,a-.004],[a+.004,xt.s[1]+.012]]){t++;let i=Math.round((r-n)/.85);for(let s=0;s<i;s++)e.push([n+(r-n)*(s+.5)/i+.05*(ua(t*5+s)-.5),o])}}return e})(),Eg=`
uniform sampler2D uWoodTile; uniform float uPierLow, uPierNone, uPierHour;

float shadeOnBoards(vec2 q,float y){
  const vec2 lean=vec2(${_p[0]},${_p[1].toFixed(3)}); q+=.007*(vec2(bnNoise(q*13.),bnNoise(q.yx*11.+5.))-.5)+.003*(vec2(bnNoise(q*47.),bnNoise(q.yx*43.+5.))-.5);
  float up=${it.y[1].toFixed(3)}-y,in_=-1.; if(up>.010) in_=min(q.y-(${(it.t-it.w).toFixed(4)}+lean.y*up),${(it.t-it.w).toFixed(4)}-q.y);

  vec2 a=q-vec2(0.,${qe.middle}); float t=clamp(dot(a,lean)/dot(lean,lean),0.,max(0.,${(Ko.top-.02).toFixed(3)}-y)); if(q.y<${qe.middle}) in_=max(in_,${Ko.r}-length(a-lean*t));
  a=q-vec2(${qe.mooring}); t=clamp(dot(a,lean)/dot(lean,lean),0.,max(0.,${Xo.top.toFixed(3)}-y)); if(q.y<${qe.mooring[1]}) in_=max(in_,${Xo.r}+.012*step(abs(t-${(Xo.tie-xt.top-.03).toFixed(3)}),.05)-length(a-lean*t));
  return in_;
}
vec3 pierWood(vec4 o,vec4 h,vec3 n,vec3 at,float sea){
  float id=floor(o.w+.5),px=max(length(dFdx(o.xyz)),length(dFdy(o.xyz))),near=1.-smoothstep(.0012,.0060,px),fine=1.-smoothstep(.0025,.0090,px),soft=max(.0008,.6*px),shade=mix(.42,1.,smoothstep(.2,1.,h.w));
  if(id>${Sp-.5}){
    float a=o.z,rust=smoothstep(.52,.58,bnNoise(vec2(cos(a),sin(a))*o.y*150.+id*7.)),rim=smoothstep(.0190,.0200,o.y)*(1.-smoothstep(.0205,.0225,o.y));
    vec3 c=mix(vec3(.088,.070,.054),vec3(.104,.062,.036),rust)*(1.30-.40*smoothstep(.0,.020,o.y)); c=mix(c,vec3(.300,.215,.150),.6*near*smoothstep(.80,.86,dot(normalize(n),normalize(vec3(.62,.64,.45))))*step(o.y,.0180)); return c*(1.-.66*rim);
  }
  if(id>${i0-.5}&&id<${i0+.5}){
    float lay=(o.x*150.+o.y*3.)/6.2832+.06*bnNoise(vec2(o.x*21.,o.y*2.)),      /* (the strands straight about it, as the line's are: a wobble of a third of a strand had painted them in zigzags, a snake's back at a stride) */k=fwidth(lay),st=abs(fract(lay)-.5)*2.,far=smoothstep(.22,.60,k),w=max(.03,1.2*k),yarn=bnNoise(vec2(lay*9.+o.y*4.,o.y*7.-o.x*60.));
    float cleft=1.-smoothstep(.10,.10+w,st), back=smoothstep(.52-w,.52+w,st+.13*(yarn-.5)); vec3 c=vec3(.215,.132,.064)*(.84+.32*yarn); c=mix(c,vec3(.370,.250,.135)*(.88+.26*yarn),back*.8); c=mix(c,vec3(.052,.031,.022),cleft*.9);

    float fib=bnNoise(vec2(lay*26.+floor(lay)*7.,o.x*24.+o.y*.6)),fuzz=smoothstep(.74,.82,bnNoise(vec2(lay*41.,o.x*61.)))*back,worn=back*smoothstep(.45,.62,bnNoise(vec2(o.x*9.,floor(lay)*3.1)));
    c*=1.+.26*near*(fib-.5)*(1.-cleft); c=mix(c,vec3(.560,.455,.320),.34*near*fuzz); c=mix(c,vec3(.470,.360,.235),.30*worn*(1.-far));
    return mix(c,vec3(.225,.143,.074),far)*shade;
  }
  bool round_=id>${pc-.5}&&id<${pc+9.5}, plank=id>9.5&&id<49.5, kerb=id>49.5&&id<59.5;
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

  if(kerb){ const vec2 KB[${s0.length}]=vec2[${s0.length}](${s0.map(([e,t])=>`vec2(${e.toFixed(4)},${t.toFixed(1)})`).join(",")}); float wp=0.;
    for(int i=0;i<${s0.length};i++){ vec2 b=KB[i]; if(b.y*q.y<0.) continue; float dx=q.x-b.x; if(abs(dx)>.20) continue; float my=bnHash(b*13.1);
      if(n.y>.5){ float r=length(vec2(dx*.42,q.y-b.y*${it.t.toFixed(3)}))+.004*(bnNoise(vec2(q.x*70.,q.y*90.))-.5); wp=max(wp,(1.-smoothstep(.016,.034+.008*my,r))*.85); }
      else if(abs(n.y)<.5){ float dn=${it.y[1].toFixed(3)}-at.y,run=abs(dx+.003*sin(dn*90.+my*6.)-.006*(my-.5)),wd=.0035+.10*dn; wp=max(wp,(1.-smoothstep(wd*.4,wd,run))*(1.-smoothstep(.010,.060+.02*my,dn))*.70); } }
    c=mix(c,c*vec3(.70,.56,.46)+vec3(.050,.016,.004),wp); }
  float day=(1.-uPierNone)*(1.-.75*uPierLow)*(1.-.75*smoothstep(.008,.034,px));
  float face=dot(normalize(n),normalize(vec3(.66,.60,.42)))+(round_?.16:.06)*(slow-.5)+.05*(rag-.5)+(round_?.22*(bnNoise(vec2(o.x*6.5+id*3.,s*5.))-.5)+.10*(bnNoise(vec2(o.x*19.+id,s*17.))-.5):0.),fw=max(.012,1.5*fwidth(face)),lit=smoothstep(.16-fw,.16+fw,face); if(round_) lit=.45*lit+.55*smoothstep(.52-fw,.52+fw,face);
  if(at.y<${(xt.top+.012).toFixed(3)}&&at.y>${(xt.top-.02).toFixed(3)}||kerb){ float in_=shadeOnBoards(q,at.y); lit*=1.-smoothstep(-soft,soft,in_); }
  c*=mix(vec3(1.),mix(round_?vec3(.500,.470,.550):vec3(.455,.430,.560),vec3(1.17,1.11,.99),lit),day);

  float last=smoothstep(.19,.24,uPierHour)*(1.-smoothstep(.31,.38,uPierHour)); if(last>0.&&(kerb||round_)){ float west=dot(normalize(n),normalize(vec3(-.90,.12,-.42))),e_=round_?smoothstep(.70-fw,.70+fw,west+.22*(slow-.5)):smoothstep(.42-fw,.42+fw,west)*.75+step(.5,n.y)*(1.-smoothstep(.010+.012*slow-soft,.010+.012*slow+soft,arris));
    c=mix(c,c*vec3(2.60,1.50,1.05)+vec3(.120,.040,.016),.80*last*min(1.,e_)*(1.-.75*end)*smoothstep(.30,.38,bnNoise(vec2(o.x*2.3+id,3.)))); }
  if(plank) c*=1.-.55*step(.5,n.y)*(1.-smoothstep(.006-soft,.006+soft,${(it.t-it.w).toFixed(4)}-abs(q.y)+.006*(slow-.5)));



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
`;function kp(e,t){let o=e.onBeforeCompile;e.onBeforeCompile=a=>{o.call(e,a),Object.assign(a.uniforms,{uPierSea:t,uWoodTile:pt,uPierLow:Qa,uPierNone:Wt,uPierHour:ca}),a.vertexShader=`attribute vec4 oak, oakHalf; varying vec4 vOak, vOakHalf;
`+a.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vOak=oak; vOakHalf=oakHalf;`),a.fragmentShader=`uniform float uPierSea; varying vec4 vOak, vOakHalf;
`+eu+ar+Eg+a.fragmentShader.replace("#include <opaque_fragment>",`outgoingLight=pierWood(vOak,vOakHalf,vSceneNormal,vSceneWorld,uPierSea);
#include <opaque_fragment>`)},e.customProgramCacheKey=()=>"pier-cut-planes"}function zp(e,t){let{geometry:o}=e,{position:a,normal:n}=o.attributes;e.updateWorldMatrix(!0,!1);let r=e.matrixWorld.elements;if(Math.abs(r[1])+Math.abs(r[9])+Math.abs(r[4])+Math.abs(r[6])>.001||r[5]<=0)return;let i=1.538,s=.31,d=i+s,h=0;for(let x=0;x<a.count;x++){let l=a.getY(x)*r[5]+r[13];if(l>d||l<i-.002)continue;let v=a.getX(x)*r[0]+a.getZ(x)*r[8]+r[12],f=a.getX(x)*r[2]+a.getZ(x)*r[10]+r[14],c=i-t(v,f)+.045;if(!(c<=0||c>.61)){if(a.setY(x,a.getY(x)-c*(d-l)/(s*r[5])),n){let b=n.getX(x),g=n.getY(x)/(1+c/s),E=n.getZ(x),p=1/Math.max(1e-4,Math.sqrt(b*b+g*g+E*E));n.setXYZ(x,b*p,g*p,E*p)}h++}}return h&&(a.needsUpdate=!0,n&&(n.needsUpdate=!0),o.boundingBox=null,o.computeBoundingSphere()),h}function Tp(e,t,o,a,n,r){let i=e.position,s=e._root3q,d=a.elements,h=i.array,x=s.array;if(!(h instanceof Int16Array&&i.normalized&&x instanceof Int16Array))return()=>null;let l=i.isInterleavedBufferAttribute?i.data.stride:i.itemSize,v=i.offset||0,f=o.x/32767,c=o.y/32767,b=o.z/32767,g=d[0]/32767,E=d[5]/32767,p=d[10]/32767,S=n<=2.04?[2.04]:[1,4,8];function w(m,y,k,_,M,z,u){for(let L=m;L<y;L++){let T=t[L],R=t[L+1];if(T===R)continue;let A=x[T*4+3]*(8/32767);if(!A)continue;let D=d[12]+x[T*4]*g,N=d[13]+x[T*4+1]*E,O=d[14]+x[T*4+2]*p,W=(x[4*T]+32768>>11)*32+(x[4*T+2]+32768>>11),P=k[W];if(!P){P=new Float64Array(2+S.length*4);for(let Z=0;Z<P.length;Z+=2)P[Z]=1/0,P[Z+1]=-1/0;k[W]=P,P.number=_.push(P)-1}u[L-m]=P.number,M[0]=Math.min(M[0],D),M[2]=Math.min(M[2],O),z[0]=Math.max(z[0],D),z[2]=Math.max(z[2],O);let F=0,U=0,$=0,G=0,H=0,B=0;for(let Z=T*l+v,ae=R*l+v;Z<ae;Z+=l){let ee=h[Z],te=h[Z+2];F=Math.min(F,ee),U=Math.max(U,ee),$=Math.min($,te),G=Math.max(G,te);let j=h[Z+1];H=Math.min(H,j),B=Math.max(B,j)}let I=c*Math.min(1,A);P[0]=Math.min(P[0],N+H*I),P[1]=Math.max(P[1],N+B*I);for(let Z=0;Z<S.length;Z++){let ae=Math.min(A,S[Z]),ee=2+Z*4;P[ee]=Math.min(P[ee],D+F*f*ae),P[ee+1]=Math.max(P[ee+1],D+U*f*ae),P[ee+2]=Math.min(P[ee+2],O+$*b*ae),P[ee+3]=Math.max(P[ee+3],O+G*b*ae)}}}return(m,y)=>{let k=[],_=S.map(()=>[]),M=[1/0,0,1/0],z=[-1/0,0,-1/0],u=new Uint16Array(y-m);w(m,y,[],k,M,z,u);for(let L of k)for(let T=0;T<S.length;T++){let R=new rt,A=2+T*4;R.min.set(L[A]-.39,L[0]-.19,L[A+2]-.39),R.max.set(L[A+1]+.39,L[1]+.02,L[A+3]+.39),_[T].push(R)}return{min:M,max:z,groups:_,knobs:r,tileOf:u}}}var Lp=e=>/^WEB_island_mat$|^WEB_HM_shore_/.test(e.material.name)||/^path_|step_stone$/.test(e.name),Ap={path_shale:.08,path_grass:.07,rod_fittings:.08},bs=[],kr=new Oo;function Rp(e){return bs.length=0,e.traverse(t=>{t.isMesh&&(Ap[t.name]||t.userData.within)&&bs.push(t)}),bs}function vc(e,t,o){let a=e.geometry;return a.boundingSphere||a.computeBoundingSphere(),kr.copy(a.boundingSphere).applyMatrix4(e.matrixWorld),e.userData.within?Math.hypot(kr.center.x-t.x,kr.center.z-t.z)-kr.radius>e.userData.within:kr.center.distanceTo(t)-kr.radius>Ap[e.name]*o}function Dp(e,t,o,a=()=>null,n=()=>[],r=null,i=()=>null,s=()=>null){let d=new Ae,h=new Qt,x=[],l=new Ae,v=new Qt,f=new K,c=new Me,b=0,g=[];function E(z,u,L,T){let R=g[b-1]||={at:new Ae().makeScale(0,0,0),look:null,block:null,bank:null,n:0};return u&&R.look&&R.at.equals(z)&&R.block===L&&R.bank===T&&(!L||L.solid)||(R.n++,R.at.copy(z),R.look=u,R.block=L,R.bank=T),R.n}let p=_i(new Ae),S=new Map;function w(z,u){if(!z||!u)return z||u||null;let L=S.get(u);return(!L||L.bank!==z)&&S.set(u,L={bank:z,hides:T=>z.hides(T)||u.hides(T)}),L}function m(){for(;x.length;)x.pop().isolaOccluded=!1}function y(z,u=!1){if(r)for(let L of r.bodies)L.mesh.isolaRanges=!u&&z>0&&L.shown?.[z-1]||null;for(let L of t)L.mesh.isolaRanges=z>0&&L.runs?.[z-1]?.live?L.runs[z-1]:null}let k=e.onBeforeRender,_=e.onAfterShadows,M=e.onAfterRender;return e.onBeforeRender=function(z,u,L){k.apply(this,arguments),b++;let T=o.bladeView!==!1&&!o.lodRangeOff&&L.isPerspectiveCamera&&!L.isArrayCamera;T&&h.setFromProjectionMatrix(d.multiplyMatrices(L.projectionMatrix,L.matrixWorldInverse));let R=T&&o.houseHides!==!1?a(L):null,A=T&&o.bankHides!==!1?s(L):null,D=w(A,R),N=o.bankBodies!==!1&&A?.things||null,O=T&&r?i(L):null,W=E(d,T,R,A);for(let U of t){let{mesh:$,c:G,width:H}=U;if(!G.cells)continue;let B=(U.runs||=[])[b-1]||={starts:new Int32Array(G.cells.first.length),counts:new Int32Array(G.cells.first.length),count:0,live:!1};if(B.live=!o.lodRangeOff,!B.live||!$.visible||$.isolaOccluded)continue;let I=G.cells.groups[H];(B.sight!==W||B.boxes!==I||B.culled!==$.frustumCulled||!Cu(B.pass,U.pass))&&(Fu(U,I,T&&$.frustumCulled?h:null,$.frustumCulled?D:null,B),B.sight=W,B.boxes=I,B.culled=$.frustumCulled,B.pass=U.pass),!B.count&&T&&$.frustumCulled&&($.isolaOccluded=!0,x.push($))}let P=null;if(r)for(let U of r.bodies){let{mesh:$}=U,G=U.shown||=[];T&&U.frame&&U.frame!==P&&(P=U.frame,v.setFromProjectionMatrix(l.copy(U.frame).invert().premultiply(d)),z?.getDrawingBufferSize&&o.roomLevels!==!1?(f.setFromMatrixPosition(L.matrixWorld).applyMatrix4(U.frame),f.grain=qu.px/(.5*L.projectionMatrix.elements[5]*z.getDrawingBufferSize(c).y)):f.grain=0),T&&$.userData.early&&$.visible&&$.onBeforeRender(z,u,L);let H=T&&o.bodyRuns!==!1&&$.visible&&!$.isolaOccluded?r.pass(U,b-1,U.frame?v:h,U.indoors?O:w(U.frame||Lp($)?null:N,U.house&&R?.solid?o.houseSelf===!1?null:R.self||null:R),U.frame?f:null,O||R&&!R.solid?0:W):null;G[b-1]=H,H&&!H.count&&($.isolaOccluded=!0,x.push($))}if(T&&bs.length&&z?.getDrawingBufferSize&&o.faint!==!1){f.setFromMatrixPosition(L.matrixWorld);let U=.5*Math.abs(L.projectionMatrix.elements[5])*(z.getRenderTarget()?.height||z.getDrawingBufferSize(c).y);for(let $ of bs)$.visible&&!$.isolaOccluded&&vc($,f,U)&&($.isolaOccluded=!0,x.push($))}let F=w(N,R?.solid?R:null);if(F)for(let{mesh:U,drift:$}of n())(F===R||!Lp(U))&&U.visible&&!U.isolaOccluded&&U.geometry.boundingBox&&F.hides(p.local(U,$))&&(U.isolaOccluded=!0,x.push(U));y(b,!0)},e.onAfterShadows=function(){m(),y(b),_&&_.apply(this,arguments)},e.onAfterRender=function(){M&&M.apply(this,arguments),b=Math.max(0,b-1),y(b)},()=>{m(),b=0,y(0)}}var Mg=e=>e!==0&&(e&1)===0,Np=(e,t)=>e?t?Math.max(2,e&-2):e|1:0,Bp=(e,t,o)=>(e===4||e===6)&&t.length===(e-2)*3&&o.startsWith(t.join()+",");function Hp(e,t,o,a,n,r){if(e.getY(t+o-1)===e.getY(t)&&e.getX(t+o-1)===e.getX(t))return 0;let i=a+Math.min(e.getY(t),e.getY(t+1))*r.y-n;if(!(i>.05&&i<.8))return 0;for(let s=t;s<t+2;s++)e.setY(s,e.getY(s)-(i+.02)/r.y);return i}function Wp(e,t,o,a,n){let r=1/0,i=-1/0;for(let d=t;d<t+o;d++){let h=e.getY(d);h<r&&(r=h),h>i&&(i=h)}let s=a+r*n;return s>.03&&s<1&&(i-r)*n>.02?s+.02:0}function Pp(e,t,o,a,n){if(!(a>.05&&a<1))return 0;let r=1/0,i=-1/0;for(let s=t;s<t+o;s++){let d=e.getY(s);d<r&&(r=d),d>i&&(i=d)}if(a+r*n>.06||(i-r)*n<.02)return 0;for(let s=t;s<t+o;s++)e.setY(s,e.getY(s)+a/n);return a}function Op(e,t,o){let a=n=>Math.max(-32767,Math.min(32767,Math.round(n)));for(let n=0;n<t.length;n++){let r=3*(t[n]+o[n]-2),i=r+3,s=r-6,d=r-3,h=0,x=0;for(let v=0;v<3;v++){let f=e[r+v]+e[i+v]-e[s+v]-e[d+v],c=e[i+v]-e[r+v];h+=f*f/4,x+=c*c}let l=Math.min(.8,.9*Math.sqrt(x)/Math.max(1,Math.sqrt(h)));for(let v=0;v<3;v++){let f=(e[r+v]+e[i+v])/2,c=f+l*(f-(e[s+v]+e[d+v])/2),b=.03*(e[i+v]-e[r+v]);e[r+v]=a(c-b),e[i+v]=a(c+b)}}}var kg=.27,zg=.23,xc=.22;function Cp(e,t,o,a){let n=0,r=[0,0,0,0];for(let i=o;i<a;){if(!Mg(t[i*4+3])){i++;continue}let s=i*3;i+=8;let d=0,h=0,x=!1,l=0,v=0,f=0,c=0,b=0,g=0;for(let m=0;m<4;m++){let y=s+m*6,k=e[y+3]-e[y],_=e[y+4]-e[y+1],M=e[y+5]-e[y+2],z=(e[y]+e[y+3])/2,u=(e[y+1]+e[y+4])/2,L=(e[y+2]+e[y+5])/2;r[m]=Math.sqrt(k*k+_*_+M*M),r[m]>h&&(h=r[m]),m&&(d+=Math.sqrt((z-c)**2+(u-b)**2+(L-g)**2),k*l+_*v+M*f<0&&(x=!0)),l=k,v=_,f=M,c=z,b=u,g=L}if(!d||!x&&h<=kg*d&&r[3]<=xc*1.6*h)continue;n++;let E=Math.min(1,zg*d/h),p=0,S=0,w=0;for(let m=0;m<4;m++){let y=s+m*6,k=(e[y+3]-e[y])*p+(e[y+4]-e[y+1])*S+(e[y+5]-e[y+2])*w<0?-1:1,_=k*.5*E*(m===3&&r[3]>xc*h?xc*h/r[3]:1);for(let M=0;M<3;M++){let z=(e[y+M]+e[y+M+3])/2,u=_*(e[y+M+3]-e[y+M]);e[y+M]=Math.round(z-u),e[y+M+3]=Math.round(z+u)}p=e[y+3]-e[y],S=e[y+4]-e[y+1],w=e[y+5]-e[y+2]}}return n}async function Fp(e,t,o,a){let n=new Uint32Array(e.count+1),r=new Uint16Array(e.count),i=0;for(let s=0;s<e.count;s++){s&&!(s&16383)&&await a();let d=e.getX(s);n[s+1]=n[s]+d,r[s]=Math.round(t.getX(s)*65535),(!o||r[s]<32768||r[s]===65535)&&(i+=d)}return{fileStart:n,bph:r,capacity:i}}async function Ip(e,t,o,a,n=!1){let r=e.position,i=e.color,s=e._height4;if(Object.keys(e).length!==3||!r?.normalized||!i?.normalized||!s?.normalized||r.itemSize!==3||i.itemSize!==3||s.itemSize!==4||r.data?.stride!==4||i.data?.stride!==4||r.offset||i.offset||s.isInterleavedBufferAttribute||r.count!==i.count||r.count!==s.count||!(r.array instanceof Int16Array&&i.array instanceof Uint8Array&&s.array instanceof Uint8Array))return null;let d=r.array,h=i.array,x=s.array,l=t.length-1,v=t[l],f=n||v===r.count,c=f?d:new Int16Array(3*v),b=f?h:new Uint8Array(4*v);function g(E,p){let S=3*t[E],w=4*t[E];for(let m=E;m<p;m++){let y=4*t[m+1];for(let k=4*o[m];w<y;k+=4)c[S++]=d[k],c[S++]=d[k+1],c[S++]=d[k+2],b[w++]=h[k],b[w++]=h[k+1],b[w++]=h[k+2],b[w++]=x[k]}}for(let E=0;E<l;E+=8192)E&&await a(),g(E,Math.min(E+8192,l));return{position:new ye(c.subarray(0,3*v),3,!0),paint(E,p,S){let w=new n1(b.subarray(4*p,4*S),4);E.setAttribute("color",new Gr(w,3,0,!0)),E.setAttribute("_height4",new Gr(w,1,3,!0))}}}var Lg=2.823529411764706,Tg=2,Ag=130,gc=e=>(e=Math.imul(e^e>>>15,739982445),e=Math.imul(e^e>>>12,695872825),((e^e>>>15)>>>0)/4294967296);function qp(e,t,o=0,a=65536){let{nb:n,cnt:r,pat:i,root:s,phase:d,pos:h,hf:x,col:l}=e,v=new Uint32Array(n+1),f=new Map,c=new Map;for(let m=0;m<n;m++)v[m+1]=v[m]+r[m];let b=m=>i[m]*16+r[m],g=(m,y)=>(m+512)*1024+y+512,E=m=>[s[m*3]*1,s[m*3+2]*.68];for(let m=0;m<n;m++)if(d[m]<t){let[y,k]=E(m),_=g(Math.floor(y/256),Math.floor(k/256)),M=f.get(_);M||f.set(_,M=[]),M.push(m),M=c.get(b(m)),M||c.set(b(m),M=[]),M.push(m)}let p=new Float32Array(n);for(let m=0;m<n;m++)if(d[m]<t){let y=255;for(let k=v[m];k<v[m+1];k++)y=Math.min(y,x[k*4]);p[m]=y*Lg}let S=(m,y,k)=>{let _=s[m*3+1]*.033,M=Math.floor(y/256),z=Math.floor(k/256),u=0,L=0;for(let T=M-1;T<=M+1;T++)for(let R=z-1;R<=z+1;R++)for(let A of f.get(g(T,R))||[]){if(p[A]>600)continue;let D=s[A*3]*1-y,N=s[A*3+2]*.68-k,O=1/(D*D+N*N+900);u+=O*(s[A*3+1]*.033-p[A]),L+=O}return L?_-u/L:0},w=0;for(let m=0;m<n;m++){if(d[m]<t||d[m]>=a)continue;let[y,k]=E(m),_=gc(o+m),M=gc(o+m+1540483477),z=_*6.283185307179586,u=380+380*M,L=y+u*Math.cos(z),T=k+u*Math.sin(z),R=b(m),A=-1,D=1/0,N=Math.floor(L/256),O=Math.floor(T/256),W=S(m,y,k);if(W>Ag)continue;for(let B=0;B<=3&&(B-1)*256<D;B++)for(let I=N-B;I<=N+B;I++)for(let Z=O-B;Z<=O+B;Z++)if(Math.max(Math.abs(I-N),Math.abs(Z-O))===B)for(let ae of f.get(g(I,Z))||[]){if(b(ae)!==R)continue;let ee=Math.hypot(s[ae*3]*1-L,s[ae*3+2]*.68-T)+Tg*Math.abs(p[ae]-W);ee<D&&(D=ee,A=ae)}if(A<0){let B=c.get(R);if(!B)continue;A=B[Math.floor(M*B.length)]}let P=(gc(o+m+461845907)-.5)*.9,F=Math.cos(P),U=Math.sin(P),$=v[m]*4,G=v[A]*4,H=r[m]*4;for(let B=0;B<H;B+=4){let I=h[G+B],Z=h[G+B+2];h[$+B]=Math.round(F*I+U*Z),h[$+B+1]=h[G+B+1],h[$+B+2]=Math.round(F*Z-U*I),x[$+B]=x[G+B],l[$+B]=l[G+B],l[$+B+1]=l[G+B+1],l[$+B+2]=l[G+B+2]}w++}return w}var _c="ISOLA_meadow_codec",Rg=843271497,yc=11,l0=1<<yc,Gp=1<<23,c0=64,bc=c0+88,Dg=0,Ng=1,Bg=11,Hg=12,Wg=13,Pg=14,Og=24,jp=32,Kp=jp+128,Xp=Kp+64,Yp=Xp+48,Up=Yp+8;var $p=e=>e>>>1^-(e&1),Cg=255/720,Zp=8192,h0=32768,Fg=e=>{let t=Math.imul(e^e>>>16^1013904242,73244475);return t=Math.imul(t^t>>>15,739982445),t^=t>>>14,(t>>>8)%65535};function f0(e,t,o){e[t]=o-.5,e[t+1]=o+.5}function m0(e,t,o,a){return Math.round((o-(e[t]+e[t+1])*.5)*a)}function u0(e,t,o,a,n){let r=m0(e,t,o,n),i=o-.5-r*a,s=o+.5-r*a,d=i>e[t]?i:e[t],h=s<e[t+1]?s:e[t+1];return d<h?(e[t]=d,e[t+1]=h,!0):(e[t]=i,e[t+1]=s,!1)}var Ig=(e,t)=>e>>t&1&&e>>t+1===0;function wc(e,t,o,a,n,r,i){let s=new Float64Array(2),d=!1;for(let h=0;h<o;h++){if(Ig(i,h))continue;if(!d){f0(s,0,e[(t+h)*4+a]),d=!0;continue}let x=e[(t+h)*4+a],l=m0(s,0,x,r),v=Math.round(l*n+s[0]),f=Math.round(l*n+s[1]);if(x!==v&&(x!==f||f===v)||!u0(s,0,x,n,r))return 0}return 1}function qg(e,t,o){let a=255;for(let r=0;r<o;r++)e[(t+r)*4]<a&&(a=e[(t+r)*4]);let n=0;for(let r=0;r<o;r++)e[(t+r)*4]===a&&(n|=1<<r);return n}function Gg(e,t,o,a){let{nb:n,cnt:r,pat:i,root:s}=o,d=0,h=0,x=0;for(let v=0;v<n;v++){if(a.upTo&&o.phase[v]>=a.upTo)continue;let f=r[v]=e.res(Dg,8,r[v]);i[v]=e.res(Ng+(f<9?f:9),0,i[v]),d=s[v*3]=e.res(Bg,d,s[v*3]),h=s[v*3+1]=e.res(Hg,h,s[v*3+1]),x=s[v*3+2]=e.res(Wg,x,s[v*3+2])}let l=new Uint32Array(n+1);for(let v=0;v<n;v++)l[v+1]=l[v]+r[v];Vp(e,o,a,l,!0),t&&Vp(t,o,a,l,!1)}function Vp(e,t,o,a,n){let{nb:r,cnt:i,pat:s,phase:d,pos:h,hf:x,col:l}=t,v=e.enc,f=o.w,c=o.cw,b=o.cs,g=[o.step[0],o.step[2],o.step[1]],E=g.map(z=>1/z),p=new Float64Array(24),S=new Float64Array(32),w=new Float64Array(6),m=new Float64Array(3),y=[];for(let z of Object.keys(f)){let u=new Float64Array(256);f[z].forEach((L,T)=>{L&&L.forEach((R,A)=>R.forEach((D,N)=>{u[(T*4+A)*8+N]=D}))}),y[z]=u}let k=128,_=128,M=128;for(let z=0;z<r;z++){if(d[z]<Zp!==n)continue;let u=a[z],L=i[z],T=s[z],R=T===0&&L===8?0:1,A=y[T],D=c[T],N=e.res(Pg+(L<9?L:9),3,v?qg(x,u,L):0),O=e.res(Og+R,5,v?wc(h,u,L,0,g[0],E[0],N)|wc(h,u,L,1,g[1],E[1],N)<<1|wc(h,u,L,2,g[2],E[2],N)<<2:0),W=0,P=0,F=0,U=!1;for(let H=0;H<L;H++){let B=(u+H)*4,I=N>>H&1,Z=I&&N>>H+1===0,ae=jp+(R*8+(H<7?H:7))*8;if(Z)h[B]=e.res(ae+6,-W,h[B]),h[B+2]=e.res(ae+6,-F,h[B+2]),h[B+1]=e.res(ae+6,-P,h[B+1]);else{if(H===0)m[0]=0,m[1]=0,m[2]=0;else if(A){let J=p[0],ne=p[1],Q=p[2],re=H*32;for(let oe=1;oe<H;oe++){let Y=S[oe*4],se=S[oe*4+1],pe=S[oe*4+2],xe=A[re+oe-1],ue=A[re+8+oe-1];J+=xe*Y-ue*pe,Q+=xe*pe+ue*Y,ne+=A[re+16+oe-1]*se+A[re+24+oe-1]*S[oe*4+3]}m[0]=J,m[1]=ne,m[2]=Q}else m[0]=p[(H-1)*3],m[1]=p[(H-1)*3+1],m[2]=p[(H-1)*3+2];for(let J=0;J<3;J++){let ne=B+J;if(U&&O>>J&1){let Q=g[J],re=e.res(ae+3+J,m0(w,J*2,m[J],E[J]),v?m0(w,J*2,h[ne],E[J]):0),oe=re*Q+w[J*2],Y=re*Q+w[J*2+1],se=Math.round(oe),pe=Math.round(Y);if(se===pe)h[ne]=se;else{let xe=(se+.5-oe)/(Y-oe),ue=xe<0?0:xe>=1?7:Math.floor(xe*8);h[ne]=se+e.res(Yp+ue,0,h[ne]-se)}}else h[ne]=e.res(ae+J,Math.round(m[J]),h[ne])}}let ee=h[B],te=h[B+1],j=h[B+2];if(p[H*3]=ee,p[H*3+1]=te,p[H*3+2]=j,H){let J=ee-p[0],ne=j-p[2];S[H*4]=J,S[H*4+1]=te-p[1],S[H*4+2]=ne,S[H*4+3]=Math.sqrt(J*J+ne*ne)}I&&(W+=ee,P+=te,F+=j),!Z&&(U?(O&1&&u0(w,0,ee,g[0],E[0]),O&2&&u0(w,2,te,g[1],E[1]),O&4&&u0(w,4,j,g[2],E[2])):(f0(w,0,ee),f0(w,2,te),f0(w,4,j),U=!0))}let $=-1;for(let H=0;H<L;H++){let B=(u+H)*4,I=N>>H&1,Z=Kp+(R*8+(H<7?H:7))*4,ae;if(I&&$>=0)ae=e.res(Z,$,x[B]);else{let ee=-1,te=-1;for(let J=H-1;J>=0;J--){let ne=x[(u+J)*4];if(ne>0&&ne<255){ee=J;break}te<0&&(te=J)}let j=ee>=0?1:2;if(ee<0&&(ee=te),ee>=0){let J=Math.round(x[(u+ee)*4]+Cg*(p[H*3+1]-p[ee*3+1]));J=J<0?0:J>255?255:J,ae=e.res(Z+j,J,x[B])}else ae=e.res(Z+3,0,x[B])}x[B]=ae,I&&$<0&&($=ae)}let G=u*4;for(let H=0;H<L;H++){let B=(u+H)*4,I=R*8+(H<7?H:7),Z=Xp+I*3,ae=D&&D[H],ee,te,j;if(H===0)ee=_,te=k,j=M;else if(ae){let Y=l[G],se=l[G+1],pe=l[G+2],xe=ae[0],ue=ae[1],X=ae[2];te=Y+xe[H-1],ee=se+ue[H-1],j=pe+X[H-1];for(let le=1;le<H;le++){let ve=G+le*4;te+=xe[le-1]*(l[ve]-Y),ee+=ue[le-1]*(l[ve+1]-se),j+=X[le-1]*(l[ve+2]-pe)}}else te=l[B-4],ee=l[B-3],j=l[B-2];let J=e.res(Z+1,Math.round(ee),l[B+1]),ne=J-ee,Q=b[I],re=e.res(Z,Math.round(te+Q[0]*ne),l[B]),oe=e.res(Z+2,Math.round(j+Q[1]*ne),l[B+2]);l[B]=re,l[B+1]=J,l[B+2]=oe,H===0&&(k=re,_=J,M=oe)}}}function Qp(e){let t=0,o=()=>{let i=0,s=0,d;do d=e[t++],i+=(d&127)*2**s,s+=7;while(d&128);return i},a=new Uint32Array(Up*bc),n=new Uint8Array(Up*l0),r=o();for(let i=0;i<r;i++){let s=o(),d=o(),h=0,x=0;for(let l=0;l<d;l++){h+=o();let v=o();a[s*bc+h]=v|x<<16,n.fill(h,s*l0+x,s*l0+x+v),x+=v}}return{fc:a,lut:n}}var d0=class{constructor(t,o,a){this.enc=!1,this.fc=t.fc,this.lut=t.lut,this.buf=o,this.p=4,this.x=(o[0]|o[1]<<8|o[2]<<16|o[3]<<24)>>>0,this.bits=a,this.bp=0,this.acc=0,this.nacc=0}raw(t){for(;this.nacc<t;)this.acc|=(this.bits[this.bp++]|0)<<this.nacc,this.nacc+=8;let o=this.acc&(1<<t)-1;return this.acc>>>=t,this.nacc-=t,o}res(t,o){let a=this.x,n=a&l0-1,r=this.lut[t<<yc|n],i=this.fc[t*bc+r];if(a=(i&65535)*(a>>>yc)+n-(i>>>16),a<Gp){let h=this.buf;do a=(a<<8|h[this.p++])>>>0;while(a<Gp)}if(this.x=a,r<c0)return o+$p(r);let s=r-c0,d=s>>2;return o+$p(((4|s&3)<<d|this.raw(d))+c0-4)}};function Jp(e){let t=e instanceof Uint8Array?e:new Uint8Array(e),o=new DataView(t.buffer,t.byteOffset,t.byteLength);if(o.getUint32(0,!0)!==Rg)throw new Error("meadow codec: not a packed meadow (or an older one)");let a=o.getUint32(4,!0),n=JSON.parse(new TextDecoder().decode(t.subarray(8,8+a)));return n.body=8+a,n}function Ug(e,t){return{nb:e,nv:t,cnt:new Uint8Array(e),pat:new Uint8Array(e),root:new Int16Array(e*3),phase:new Uint16Array(e),pos:new Int16Array(t*4),hf:new Uint8Array(t*4),col:new Uint8Array(t*4)}}function e2(e,t,o,a,n,r=!1){let i=Ug(o.nb,o.nv);for(let s=0;s<o.nb;s++)i.phase[s]=Fg(o.b0+s);return Gg(new d0(e,a.rans,a.bits),n?new d0(e,n.rans,n.bits):null,i,t),r&&!n&&qp(i,Zp,o.b0,r===!0?65536:r),$g(i)}var t2={position:[4,2,"v"],height:[4,1,"v"],color:[4,1,"v"],root:[4,2,"b"],phase:[2,2,"b"],count:[4,1,"b"],pattern:[4,1,"b"]};function $g(e){let{nb:t}=e,o=new Int16Array(t*4),a=new Uint16Array(t*2),n=new Uint8Array(t*4),r=new Uint8Array(t*4);for(let i=0;i<t;i++)o[i*4]=e.root[i*3],o[i*4+1]=e.root[i*3+1],o[i*4+2]=e.root[i*3+2],a[i*2]=e.phase[i],n[i*4]=e.cnt[i],r[i*4]=e.pat[i];return{position:e.pos.buffer,height:e.hf.buffer,color:e.col.buffer,root:o.buffer,phase:a.buffer,count:n.buffer,pattern:r.buffer}}function Sc(e,t,o,a){let n=t instanceof Uint8Array?t:new Uint8Array(t),r=e.body+e.tablesLength+a.a,i={rans:n.subarray(r,r+a.aRans),bits:n.subarray(r+a.aRans,r+a.aRans+a.aBits)},s=null;if(o){let d=o instanceof Uint8Array?o:new Uint8Array(o);s={rans:d.subarray(a.b,a.b+a.bRans),bits:d.subarray(a.b+a.bRans,a.b+a.bRans+a.bBits)}}return{a:i,b:s}}function Ec(e,t){return(t instanceof Uint8Array?t:new Uint8Array(t)).subarray(e.body,e.body+e.tablesLength)}async function o2({o:e,mat:t,name:o,table:a,meshes:n,homeInverse:r,groundY:i,ground:s,footprint:d,half:h,maxWidth:x,knobs:l,rootQuant:v,windify:f,breathe:c,expanded:b}){let g=e.geometry,E=a.geometry||a.children[0]?.geometry,p=g.userData||{};Rt({type:"stage",stage:"expanding"});let S=p.patterns||[],w={root:E.attributes.position,col:E.attributes.color||null,ph:E.attributes._phase,cnt:E.attributes._count,pat:E.attributes._pattern},m=!!g.attributes.color,y=w.root.count,k=g.attributes.position.count,_=performance.now();a.updateWorldMatrix(!0,!1);let M=(a.geometry?a:a.children[0]).matrixWorld,z=new K,u=Uint16Array.from({length:y},(X,le)=>w.pat.getX(le)),L=S.map(X=>X.join()===bi),T=S.map(X=>X.length/3),R=S.map(X=>X.join()===bi?h?Hu:Bu:X),A=zu(g,e.scale,r,s,d),D=h,{fileStart:N,bph:O,capacity:W}=await Fp(w.cnt,w.ph,D,c),P=new Int16Array(W*4),F=m?null:new Uint8Array(W*3),U=new Uint16Array(W),$=0,G=S.map(X=>Bp(Math.max(...X)+1,X,bi)),H=[],B=[],I=new Uint32Array(y+1),Z=new Float32Array(y*3);for(let X=0;X<y;X++){(X&16383)===0&&X&&await c({type:"stage",stage:"expanding",frac:.6*X/y});let le=Math.round(w.root.getX(X)*32767),ve=Math.round(w.root.getY(X)*32767),ze=Math.round(w.root.getZ(X)*32767);z.set(le,ve,ze).divideScalar(32767).applyMatrix4(M),Z[X*3]=z.x,Z[X*3+1]=z.y,Z[X*3+2]=z.z;let me=N[X+1]-N[X],ke=O[X];if(I[X]=$,O[X]=ke===65535?0:ke,D&&O[X]>=h0)continue;let Re=A(z.x,z.y,z.z,N[X],me,O[X]/65535),De=Re?me:D?0:me&1;if(!De)continue;let _e=Re?ku(z.x,z.y,z.z,r,i,g.attributes.position,N[X],e.scale):0;Re&&!G[u[X]]&&(_e-=Wp(g.attributes.position,N[X],me,z.y+_e-i(z.x,z.z),e.scale.y)),Re&&G[u[X]]&&(H.push($),B.push(me),Hp(g.attributes.position,N[X],me,z.y,i(z.x,z.z),e.scale)),Re&&(_e-=Pp(g.attributes.position,N[X],me,z.y+_e-i(z.x,z.z),e.scale.y));let Te=ve+Math.round(_e*(32767/M.elements[5])),nt=Np(Re,me===8&&L[u[X]]);for(let Qe=0;Qe<De;Qe++){let Oe=($+Qe)*4;P[Oe]=le,P[Oe+1]=Te,P[Oe+2]=ze,P[Oe+3]=nt,U[$+Qe]=ke}if(F){let Qe=Math.round(w.col.getX(X)*255),Oe=Math.round(w.col.getY(X)*255),Yt=Math.round(w.col.getZ(X)*255);for(let St=0;St<De;St++)F[($+St)*3]=Qe,F[($+St)*3+1]=Oe,F[($+St)*3+2]=Yt}$+=De}I[y]=$,N[y]!==k&&console.warn("meadow repack: vertex count mismatch",N[y],k);let ae=X=>I[X+1]>I[X]&&P[I[X]*4+3]!==0;{let X=new K,le=new Ut,ve=new K;M.decompose(X,le,ve),Math.abs(le.w)<.9999&&console.warn("meadow repack: the table node is rotated; roots will be off"),v.c.value.copy(X),v.h.value.copy(ve)}g.attributes._height&&!g.attributes._height4&&(g.setAttribute("_height4",g.attributes._height),g.deleteAttribute("_height"));let ee={},te=X=>{let le=X.isInterleavedBufferAttribute?X.data.array:X.array,ve=X.itemSize,ze=X.isInterleavedBufferAttribute?X.data.stride:ve,me=X.isInterleavedBufferAttribute?X.offset:0,ke=new le.constructor($*ve);for(let Re=0;Re<y;Re++){let De=I[Re+1]-I[Re];if(!De)continue;let _e=I[Re]*ve,Te=N[Re]*ze+me;for(let nt=0;nt<De;nt++,_e+=ve,Te+=ze)for(let Qe=0;Qe<ve;Qe++)ke[_e+Qe]=le[Te+Qe]}return new ye(ke,ve,X.normalized)},j=await Ip(g.attributes,I,N,c,!D);if(j){ee.position=j.position,Op(j.position.array,H,B);for(let X=0;X<y;X+=32768)Cp(j.position.array,P,I[X],I[Math.min(y,X+32768)]),await c()}else for(let[X,le]of Object.entries(g.attributes))ee[X]=$<k?te(le):le;D&&await c(),ee._root3q=new ye(P.subarray(0,$*4),4,!0),ee._phase=new ye(U.subarray(0,$),1,!0),F&&(ee.color=new ye(F.subarray(0,$*3),3,!0));let J=(X,le,ve)=>X.isInterleavedBufferAttribute?new Gr(X.data,X.itemSize,X.offset+le*X.data.stride,X.normalized):new ye(X.array.subarray(le*X.itemSize,ve*X.itemSize),X.itemSize,X.normalized),ne=E.userData||{},Q=Tp(ee,I,e.scale,M,x,l),re=ne.bladeChunks&&ne.bladeChunks.length?ne.bladeChunks:[{bladeStart:0,bladeCount:y}],oe=(X,le)=>z.set(X[le],X[le+1],X[le+2]).divideScalar(32767).applyMatrix4(M).toArray().map(Math.fround),Y=(X,le,ve)=>{if(!X.runs)return se(le,ve);let ze=Math.ceil(X.bladeCount/4),me=X.runs.slice(Math.floor((le-X.bladeStart)/ze),Math.ceil((ve-X.bladeStart)/ze)),ke=me.map(De=>oe(De,0)),Re=me.map(De=>oe(De,3));return{min:[0,1,2].map(De=>Math.min(...ke.map(_e=>_e[De]))),max:[0,1,2].map(De=>Math.max(...Re.map(_e=>_e[De])))}};function se(X,le){let ve=1/0,ze=1/0,me=1/0,ke=-1/0,Re=-1/0,De=-1/0;for(let _e=X*3;_e<le*3;_e+=3){let Te=Z[_e],nt=Z[_e+1],Qe=Z[_e+2];ve=Math.min(ve,Te),ze=Math.min(ze,nt),me=Math.min(me,Qe),ke=Math.max(ke,Te),Re=Math.max(Re,nt),De=Math.max(De,Qe)}return{min:[ve,ze,me],max:[ke,Re,De]}}let pe=[];for(let X=0;X<re.length;X++){let le=re[X],ve=le.bladeStart+le.bladeCount,{min:ze,max:me}=Y(le,le.bladeStart,ve),ke=le.max?[0,1,2].map(Te=>Math.max(le.max[Te]-me[Te],ze[Te]-le.min[Te],0)):[1,1,1],Re=Math.ceil(le.bladeCount/4),De=D?I:N,_e=le.bladeStart;for(;_e<ve;){let Te=_e,nt=0;for(;Te<ve&&Te-_e<Re;){let tt=De[Te+1]-De[Te];if(nt+tt>65535)break;nt+=tt,Te++}Te===_e&&(Te=_e+1);let Qe=1048576,Oe=Q(_e,Te),{tileOf:Yt}=Oe,St=new Float64Array(Te-_e),zt=0,lo=0,Bo=0;for(let tt=_e;tt<Te;tt++)ae(tt)&&(St[zt++]=(Yt[tt-_e]*65536+O[tt])*Qe+(tt-_e),lo+=T[u[tt]]||0,Bo+=R[u[tt]]?.length||0);St.subarray(0,zt).sort();let Ho=new Uint16Array(lo*3+Bo),Zt=new Float32Array(zt),gn=new Uint32Array(zt),ta=new Uint32Array(zt),ja=lo*3,Fs=I[_e],Is=I[Te],Vn=0,Cr=0,Fr=ja;Oe.first=new Uint32Array(Oe.groups[0].length+1).fill(zt),delete Oe.tileOf;for(let tt=0;tt<zt;tt++){let C=_e+St[tt]%Qe,q=O[C];for(;Cr<=Yt[C-_e];)Oe.first[Cr++]=tt;let V=S[u[C]],ce=I[C]-Fs;for(let Se=0;Se<V.length;Se++)Ho[Vn++]=ce+V[Se];Zt[tt]=Math.fround(q/65535),gn[tt]=Vn;let de=R[u[C]];for(let Se=0;Se<de.length;Se++)Ho[Fr++]=ce+de[Se];ta[tt]=Fr}let{min:qs,max:Gs}=Y(le,_e,Te);for(let tt=0;tt<3;tt++)qs[tt]-=ke[tt],Gs[tt]+=ke[tt];pe.push({vA:Fs,vB:Is,index:Ho,min:qs,max:Gs,lodR1:Zt,lodEnd:gn,slimEnd:ta,whole:ja,cells:Oe}),_e=Te}await c({type:"stage",stage:"expanding",frac:.6+.4*(X+1)/re.length})}a.removeFromParent(),E.dispose(),b(),console.info(`meadow repack: ${y} blades, ${$+" of "+k+(D?" verts (phone: half the blades)":" verts")}, ${S.length} patterns, ${pe.length} sub-chunks (uint16) expanded in ${(performance.now()-_).toFixed(0)} ms`),e.updateWorldMatrix(!0,!1);let xe=new K;e.matrixWorld.decompose(new K,new Ut,xe),t.vertexColors=!0,t.needsUpdate=!0,f(t,"blade",!0,xe.toArray(),!0,!0,!0);let ue=[];pe.forEach((X,le)=>{let ve=new Xe;for(let[ke,Re]of Object.entries(ee))ve.setAttribute(ke,J(Re,X.vA,X.vB));j&&j.paint(ve,X.vA,X.vB),ve.setIndex(new ye(X.index,1)),X.index=null;let ze=new rt;ze.min.set(...X.min).divide(e.scale),ze.max.set(...X.max).divide(e.scale),ve.boundingBox=ze,ve.boundingSphere=ze.getBoundingSphere(new Oo),ve.userData=g.userData;let me;le===0?(me=e,e.geometry=ve):(me=new Le(ve,e.material),me.name=e.name+"_c"+le,me.userData=e.userData,me.castShadow=e.castShadow,me.receiveShadow=e.receiveShadow,e.parent.add(me),me.position.copy(e.position),me.quaternion.copy(e.quaternion),me.scale.copy(e.scale),n.push(me)),ue.push(me),Ma.push({mesh:me,c:X})}),g.dispose(),console.info(`blades: ${ue.length} frustum-culled sub-chunks`),e.userData.keepPainted=!0,e.userData.shadowRole={material:o,cast:!1,receive:!0,response:"meadow"}}var _s=-3.52,a2=.812,p0=.28,Vg=.015,{abs:jg,floor:n2,max:Kg,min:r2,round:s2}=Math;function Xg(e){let t=Pt.x[0]+.12,o=Pt.x[1]-.12,a=r2(_s-Pt.z[0],Pt.z[1]-_s)-.12,n=s2((o-t)/p0),r=s2((a-.06)/p0),i=new K,s=[],d=[],h=[0,1].map(()=>new Float32Array((n+1)*(r+1)).fill(1/0));for(let[x,l]of e)for(let v=0;v<x.count;v++){i.fromBufferAttribute(x,v).applyMatrix4(l);let f=jg(i.z-_s),c=n2((i.x-t)/p0),b=n2((f-.06)/p0),g=i.y+a2*f,E=h[i.z>_s?1:0];for(let p of[c,c+1])for(let S of[b,b+1])p>=0&&p<=n&&S>=0&&S<=r&&(E[S*(n+1)+p]=r2(E[S*(n+1)+p],g))}return h.forEach((x,l)=>{let v=s.length/3,f=0;for(let c of x)c<1/0&&(f=Kg(f,c));if(f)for(let c=0;c<=r;c++)for(let b=0;b<=n;b++){let g=x[c*(n+1)+b],E=.06+(a-.06)*c/r;if(s.push(t+(o-t)*b/n,(g<1/0?g:f-.25)-a2*E-Vg,_s+(l?E:-E)),b&&c){let p=v+c*(n+1)+b;d.push(p,p-1,p-n-1,p-1,p-n-2,p-n-1)}}}),{pos:s,index:d}}function i2(e,t,o){let a=new Ae().copy(o.matrixWorld).invert(),n=[];e.traverse(h=>{let x=h.material?.name,l=h.isMesh&&h.geometry.attributes.position;l&&(x===t.materials.roofPaint1||x===t.materials.roofPaint2)&&(l.array||l.data?.array)&&(h.updateWorldMatrix(!0,!1),n.push([l,a.clone().multiply(h.matrixWorld)]))});let{pos:r,index:i}=Xg(n);if(!i.length)return null;let s=new Xe;s.setAttribute("position",new ht(r,3)),s.setAttribute("normal",new ht(r.map((h,x)=>x%3===1?1:0),3)),s.setIndex(i);let d=new Le(s,new $t({color:3809557,side:ct}));return d.name="The boards under the tiles",d.userData.houseWarp=d.userData.keepPainted=!0,o.add(d),d}var Yg=({planes:e},{min:t,max:o})=>!!e&&e.every(({normal:{x:a,y:n,z:r},constant:i})=>a*(a>0?t.x:o.x)+n*(n>0?t.y:o.y)+r*(r>0?t.z:o.z)+i>=1e-6),Mc=128,u2=2400,l2=2;function Zg(e,t=u2){let o=e.geometry,a=o?.attributes.position,n=e.material;return!!(e.isMesh&&!e.isSkinnedMesh&&!e.isInstancedMesh&&!e.isBatchedMesh&&!o.isInstancedBufferGeometry&&e.frustumCulled&&!Array.isArray(n)&&!o.groups.length&&!o.morphAttributes.position&&!o.userData.dynamic&&!e.userData.dynamic&&a&&!a.isGLBufferAttribute&&(a.isInterleavedBufferAttribute?a.data.array:a.array)&&(!o.index||o.index.array)&&(o.index?o.index.count:a.count)>=t*3)}var Qg=new Ae;function c2(e,t,o,a=e.geometry.attributes.position,n=null){let r=(n?Qg.multiplyMatrices(n,e.matrixWorld):e.matrixWorld).elements,i=t?t.length:a.count,s=a.isInterleavedBufferAttribute?a.data.array:a.array,d=a.isInterleavedBufferAttribute?a.data.stride:a.itemSize,h=a.offset||0,x=a.normalized?s instanceof Int16Array?1/32767:s instanceof Uint16Array?1/65535:s instanceof Int8Array?1/127:1/255:1,l=[];for(let v=0;v<i;v+=Mc*3){let f=new rt,{min:c,max:b}=f;for(let g=v,E=Math.min(i,v+Mc*3);g<E;g++){let p=(t?t[g]:g)*d+h,S=s[p]*x,w=s[p+1]*x,m=s[p+2]*x,y=r[0]*S+r[4]*w+r[8]*m+r[12],k=r[1]*S+r[5]*w+r[9]*m+r[13],_=r[2]*S+r[6]*w+r[10]*m+r[14];y<c.x&&(c.x=y),y>b.x&&(b.x=y),k<c.y&&(c.y=k),k>b.y&&(b.y=k),_<c.z&&(c.z=_),_>b.z&&(b.z=_)}l.push(f.expandByScalar(o))}return l}function m2(){let e=[],t=new WeakSet,o=[],a={};function n(l,v=.02,f=!1){if(t.has(l)||!Zg(l,f||l.userData.houseWarp?1:u2))return null;t.add(l),l.updateWorldMatrix(!0,!1);let c=l.geometry,b=new Map,g=l.matrixWorld.clone(),E=f?.isMatrix4?o.find(S=>S.equals(f))||o[o.push(f.clone())-1]:null;for(let S of new Set([c.index,l.userData.lod?.near,l.userData.lod?.far,...(l.userData.lod?.fine||[]).map(w=>w.index)])){if(S===void 0||S&&!S.array)continue;let w=c2(l,S?S.array:null,v,void 0,E),m=new rt;for(let y of w)m.union(y),E&&(y.room=!0,y.slack=Math.max(0,v-.02));b.set(S||a,{boxes:w,all:m,bytes:S?S.array.BYTES_PER_ELEMENT:1,count:S?S.count:c.attributes.position.count})}let p={mesh:l,g:c,at:g,levels:b,runs:[],stray:v,indoors:!!f,frame:E,house:!!l.userData.houseWarp,own:l.onBeforeRender!==Kn.prototype.onBeforeRender&&!l.userData.early,most:Math.max(...[...b.values()].map(S=>S.boxes.length))};return e.push(p),p}function r(l,v=null){let f=e.find(E=>E.mesh===l),c=l.userData.lod,b=l.geometry.attributes.position;if(!f||!c||!f.at.equals(l.matrixWorld))return;let g=v?{array:v,itemSize:3,count:v.length/3}:b;if(g.isInterleavedBufferAttribute?g.data.array:g.array){for(let E of[c.near,c.far,...(c.fine||[]).map(p=>p.index)])if(E?.array&&!f.levels.has(E)){let p=c2(l,E.array,f.stray,g,f.frame),S=new rt;for(let w of p)S.union(w),f.frame&&(w.room=!0,w.slack=Math.max(0,f.stray-.02));f.levels.set(E,{boxes:p,all:S,bytes:E.array.BYTES_PER_ELEMENT,count:E.count}),p.length>f.most&&(f.most=p.length,f.runs.length=0)}}}function i(l,v,{whole:f,ranges:c,boxes:b,levels:g},E){let p=e.find(m=>m.mesh===l);if(!p||!p.frame||p.own||!p.levels.has(l.geometry.index))return!1;let S=[],w=new rt;for(let m=0;m<b.length;m+=6){let y=new rt;y.min.fromArray(b,m),y.max.fromArray(b,m+3),y.expandByScalar(p.stray),y.room=!0,y.slack=Math.max(0,p.stray-.02),S.push(y),w.union(y)}return p.levels.set(v,{boxes:S,all:w,bytes:v.array.BYTES_PER_ELEMENT,count:f,ranges:c,levels:g,errors:E}),S.length>p.most&&(p.most=S.length,p.runs.length=0),l.geometry.setIndex(v),l.geometry.setDrawRange(0,f),!0}let s={starts:new Int32Array(1),counts:new Int32Array(1),count:0,drawn:0};function d(l,v,f,c,b=null,g=0){let{mesh:E,g:p,at:S}=l,w=E.geometry===p?l.levels.get(p.index||a):null;if(!w||!E.frustumCulled||!S.equals(E.matrixWorld))return null;let{count:m}=w,y=l.runs[v]||={starts:new Int32Array(l.most),counts:new Int32Array(l.most),count:0,drawn:0},k=Math.max(0,p.drawRange.start),_=Math.min(m,k+p.drawRange.count),M=b?b.grain:0;return g&&y.sight===g&&y.level===w&&y.block===c&&y.grain===M&&y.from===k&&y.upto===_?y.said:(y.sight=g,y.level=w,y.block=c,y.grain=M,y.from=k,y.upto=_,y.said=h(l,w,y,f,c,b,k,_))}function h(l,v,f,c,b,g,E,p){let{boxes:S,bytes:w}=v;if(f.count=f.drawn=0,!c.intersectsBox(v.all))return f;let m=Yg(c,v.all);if(b?.apart?.(v.all)&&(b=null),l.own)return S.some(z=>(m||c.intersectsBox(z))&&!(b&&b.hides(z)))?null:s;if(v.ranges){let{ranges:z,levels:u,errors:L}=v,T=0,R=-1;for(let A=0;A<S.length;A++){let D=S[A];if(!(m||c.intersectsBox(D))||b&&b.hides(D))continue;let N=0;if(g){let P=Math.max(D.min.x-g.x,0,g.x-D.max.x),F=Math.max(D.min.y-g.y,0,g.y-D.max.y),U=Math.max(D.min.z-g.z,0,g.z-D.max.z),$=Math.sqrt(P*P+F*F+U*U)*g.grain;for(;N<L.length&&L[N]<=$;)N++}let O=z[(A*u+N)*2],W=z[(A*u+N)*2+1];W&&(O===R?f.counts[T-1]+=W:(f.starts[T]=O*w,f.counts[T++]=W),R=O+W,f.drawn+=W)}return f.count=T,f}let y=Mc*3,k=0,_=-l2-2,M=0;for(let z=Math.floor(E/y),u=Math.min(S.length,Math.ceil(p/y));z<u;z++){if(!(m||c.intersectsBox(S[z]))||b&&b.hides(S[z]))continue;let L=Math.max(E,z*y),T=Math.min(p,(z+1)*y);k&&z-_<=l2+1?f.counts[k-1]+=T-M:(f.starts[k]=L*w,f.counts[k++]=T-L),_=z,M=T}f.count=k;for(let z=0;z<k;z++)f.drawn+=f.counts[z];return f}return{add:n,boxesNow:l=>e.find(f=>f.mesh===l&&!f.frame)?.levels.get(l.geometry.index||a)?.boxes||null,has:l=>e.some(v=>v.mesh===l),levelsOf:r,graded:i,pass:d,bodies:e}}var f2={path_shale:.3,"The log store":.05,"The garden tools":.05,"The boat gear":.05,path_grass:1,wall_grass:1,front_border:1};function Ss(e,t){if(!e.isMesh)return 0;if(e.name.startsWith("seedheads_")||e.name.startsWith("reedbed_"))return 1;if(f2[e.name])return f2[e.name];let o=e.material?.name||"";return e.userData.houseWarp?.22:o===t.materials.pier||o==="WEB_island_mat"?.15:e.name.includes(t.substrings.bench)?.06:0}var{PI:fn,abs:d2,asin:h2,atan2:p2,cos:Jg,floor:v2,hypot:x2,max:Bn,min:zr,sin:ew,tan:g2}=Math,kc=.5*fn/180,zc=.4,tw=.3,w2=3200,y2=-.4,b2=.3;function _2(e){let{N:t,x0:o,z0:a,cw:n,ch:r,h:i}=e,s=new Float32Array(t*t).fill(-9);for(let x=0;x<t-1;x++)for(let l=0;l<t-1;l++){let v=x*t+l;s[v]=zr(i[v],i[v+1],i[v+t],i[v+t+1])}let d=o+t*n,h=a+t*r;return function(l,v){let f=l.matrixWorld.elements,c=l.projectionMatrixInverse.elements,b=f[12],g=f[13],E=f[14],p=p2(-f[10],-f[8]),S=0,w=0,m=-fn/2,y=fn/2;if(!(g>1))return!0;for(let L=0;L<16;L++){let T=L%4/2-1,R=[T,1,-T,-1][L>>2],A=[-1,T,1,-T][L>>2],D=c[0]*R+c[8]*1+c[12],N=c[5]*A+c[9]*1+c[13],O=f[0]*D+f[4]*N-f[8],W=f[1]*D+f[5]*N-f[9],P=f[2]*D+f[6]*N-f[10],F=h2(W/x2(O,W,P));if(d2(F)>1.35)return!0;let U=p2(P,O)-p;U>fn&&(U-=2*fn),U<-fn&&(U+=2*fn),S=zr(S,U),w=Bn(w,U),m=Bn(m,F),y=zr(y,F)}if(d2(h2(-f[9]))>1.2||w-S>fn)return!0;if(y=Bn(y-.06,-1.5),m+=.06,S-=kc,w+=kc,y>=0)return!1;let k=Bn(0,(g-b2)/g2(-y)-zc),_=m<-.002?zr(w2,(g-y2)/g2(-m)):w2,M=-1,z=0,u=0;for(let L=p+S;;L+=kc){let T=Jg(L),R=ew(L),A=k;for(;A<_;A+=zc){let N=b+T*A,O=E+R*A;if(N<o||O<a||N>=d||O>=h||!(s[Bn(0,v2((O-a)/r-.5))*t+Bn(0,v2((N-o)/n-.5))]>tw))break}let D=A<_?Bn(.1,A-zc):_;if(M>=0&&(D<_||M<_)){if(!v)return!0;let N=zr(D,M);for(let O of[y2,b2])for(let W of[N,_])for(let[P,F]of[[T,R],[z,u]]){if(!v.through(b+P*W,O,E+F*W))return!0;let U=zr(1,2*l.near/x2(W,O-g));if(v.through(b+P*W*U,g+(O-g)*U,E+F*W*U))return!0}}if(M=D,z=T,u=R,L>p+w)return!1}}}var{abs:v0,atan2:x0,ceil:M2,cos:Lc,floor:Es,max:Lr,min:S2,PI:Tc,sin:Ac,sqrt:k2}=Math,g0=(e,t)=>k2(e*e+t*t),_o=300,Tr=.5,ow=84,un=M2(ow/Tr),aw=.06,nw=.1,Rc=.06,E2=.2,rw=0;function z2(e,t=.02){let{N:o,x0:a,z0:n,cw:r,ch:i,h:s}=e,d=new Float32Array(_o*un),h=new Float32Array(_o),x=NaN,l=0,v=0,f=0,c=2*Tc/_o,b=0,g=!0,E=0,p=new Float64Array(o*o).fill(-9);for(let u=0;u<o-1;u++)for(let L=0;L<o-1;L++){let T=u*o+L;p[T]=S2(s[T],s[T+1],s[T+o],s[T+o+1])}let S=new Float64Array(un),w=new Float64Array(un),m=new Int32Array(_o);function y(u){m[u]=E;let L=o-1,T=t+aw,R=Lc(f+u*c),A=Ac(f+u*c),D=-1/0,N=g,O=0;for(let W=0,P=u*un;W<un;W++,P++){let F=S[W],U=Es((x+R*F-a)/r-.5),$=Es((v+A*F-n)/i-.5),G=U<0||$<0||U>=L||$>=L?-9:p[$*o+U];if(G<T)D=-1/0,N=!1;else{let H=(G-nw-l)/w[W];H>D&&(D=H),N&&(O=w[W])}d[P]=D}h[u]=O}function k(u){if(!(u.y<t-.2))return!1;if(v0(u.x-x)+v0(u.y-l)+v0(u.z-v)<Rc)return!0;x=u.x,l=u.y,v=u.z,E=++rw;let L=a+o*r,T=n+o*i;if(b=Es(g0(Lr(a-x,0,x-L),Lr(n-v,0,v-T))/Tr)*Tr,g=b<4,f=-Tc,c=2*Tc/_o,!g){let R=x0((n+T)/2-v,(a+L)/2-x),A=Lc(R),D=Ac(R),N=0;for(let O of[a-x,L-x])for(let W of[n-v,T-v])N=Lr(N,v0(x0(A*W-D*O,A*O+D*W)));f=R-N,c=2*N/(_o-1)}for(let R=0;R<un;R++)S[R]=b+(R+.5)*Tr,w[R]=b+(R+1)*Tr;return!0}function _(u){return u.bank>>1!==E&&(u.bank=E*2+(z(u)?1:0)),(u.bank&1)===1}let M={hides(u){return u.rim>>1!==E&&(u.rim=E*2+(z(u,E2)?1:0)),(u.rim&1)===1}};function z({min:u,max:L},T=0){let R=Lr(u.x-x,0,x-L.x),A=Lr(u.z-v,0,v-L.z),D=g0(R,A)-Rc,N=Es((D-b)/Tr)-2;if(N<0||N>=un)return!1;let O=(u.x+L.x)/2-x,W=(u.z+L.z)/2-v,P=x0(W,O),F=g0(L.x-u.x,L.z-u.z)/2,U=g0(O,W);if(U<2*F)return!1;let $=F/k2(U*U-F*F),G=U+F,H=t-l,B=S2(G,G*H/(H+Lr(0,u.y-E2-t))+1.5),I=(L.y+T-l+Rc)/D,Z=g?P-f:x0(Ac(P-f-c*_o/2),Lc(P-f-c*_o/2))+c*_o/2,ae=Es((Z-$)/c)-1,ee=M2((Z+$)/c)+1;if(!g&&(ae<0||ee>=_o))return!1;for(let te=ae;te<=ee;te++){let j=(te%_o+_o)%_o;if(m[j]!==E&&y(j),!(d[j*un+N]>I)||h[j]&&B>h[j]-1)return!1}return!0}return{from:k,hides:_,things:M}}var sw=.07,L2=.05,iw=.14,lw=.05,cw=.05,T2={x:-9,z:-3,r:13,up:.15},A2={x:29.5,z:-3.1,r:19,up:.08},Dc={x:6.5,z:16.5,r:7},Nc={x:42.45,z:-12.6,r:7},R2=(e,t,o)=>Math.exp(-((e-o.x)**2+(t-o.z)**2)/(o.r*o.r));function Bc(e,t){let o=lw+cw*fw(e*.35,t*.35)+T2.up*R2(e,t,T2)+A2.up*R2(e,t,A2),a=Math.hypot(e-Dc.x,t-Dc.z)/Dc.r,n=Math.hypot(e-Nc.x,t-Nc.z)/Nc.r;return o*Math.min(1,Math.max(0,(a-.55)/.45))*Math.min(1,Math.max(0,(n-.55)/.45))}var w0=(e,t)=>{let o=Math.sin(e*12.9898+t*78.233)*43758.5453;return o-Math.floor(o)};function fw(e,t){let o=Math.floor(e),a=Math.floor(t),n=e-o,r=t-a,i=w0(o,a),s=w0(o+1,a),d=w0(o,a+1),h=w0(o+1,a+1),x=n*n*(3-2*n),l=r*r*(3-2*r);return i+(s-i)*x+(d-i)*l+(i-s-d+h)*x*l}function uw({N:e,x0:t,z0:o,cw:a,ch:n,h:r},i){let s=(g,E)=>r[Math.min(e-1,Math.max(0,E))*e+Math.min(e-1,Math.max(0,g))],d=(g,E)=>{let p=(g-t)/a-.5,S=(E-o)/n-.5,w=Math.floor(p),m=Math.floor(S),y=p-w,k=S-m;return(s(w,m)*(1-y)+s(w+1,m)*y)*(1-k)+(s(w,m+1)*(1-y)+s(w+1,m+1)*y)*k},h=[],x=[],l=i+.004,v=(g,E,p)=>{let S=d(g+.35,E)-d(g-.35,E),w=d(g,E+.35)-d(g,E-.35),m=Math.hypot(S,w)||1;S/=m,w/=m;let y=Bc(g,E),k=-S,_=-w,M=iw*Math.min(1,y/.08),z=p?g-k*M:g+k*L2,u=p?E-_*M:E+_*L2,L=p?i+y-.012:i-sw;h.push(z,L,u),x.push(p,y)},f=(g,E,p,S)=>{if(Bc(g,E)<.004&&Bc(p,S)<.004)return;let w=[[g,E,0],[p,S,0],[p,S,1],[g,E,0],[p,S,1],[g,E,1]],m=(g+p)/2,y=(E+S)/2,k=d(m+.3,y)-d(m-.3,y),_=d(m,y+.3)-d(m,y-.3),M=(p-g)*_-(S-E)*k;for(let[z,u,L]of M>0?w:[w[0],w[2],w[1],w[3],w[5],w[4]])v(z,u,L)},c=(g,E,p,S,w,m)=>{let y=(l-p)/(m-p);return[g+(S-g)*y,E+(w-E)*y]};for(let g=0;g<e-1;g++)for(let E=0;E<e-1;E++){let p=t+(E+.5)*a,S=o+(g+.5)*n,w=[s(E,g),s(E+1,g),s(E+1,g+1),s(E,g+1)],m=[[p,S],[p+a,S],[p+a,S+n],[p,S+n]],y=w[0]>l|(w[1]>l)<<1|(w[2]>l)<<2|(w[3]>l)<<3;if(y===0||y===15)continue;let k=[];for(let _=0;_<4;_++){let M=(_+1)%4;w[_]>l!=w[M]>l&&k.push(c(m[_][0],m[_][1],w[_],m[M][0],m[M][1],w[M]))}k.length===2?f(k[0][0],k[0][1],k[1][0],k[1][1]):k.length===4&&(f(k[0][0],k[0][1],k[1][0],k[1][1]),f(k[2][0],k[2][1],k[3][0],k[3][1]))}let b=new Xe;return b.setAttribute("position",new ht(h,3)),b.setAttribute("lip",new ht(x,2)),b.computeBoundingSphere(),b}var mw=`attribute vec2 lip; varying vec2 vLip; varying vec3 vLipAt;
`,dw=`vLip = lip; vLipAt = (modelMatrix * vec4(transformed, 1.)).xyz;
`,hw=e=>`
  { float s_ = ${e.toFixed(3)}; vec2 w_ = vLipAt.xz;
    float n1 = lipNoise(w_*1.3), n2 = lipNoise(w_*5.1 + 7.), tuft = lipNoise(w_*23. + 3.);
    float y_ = vLipAt.y - s_, top_ = vLip.x;
    vec3 earth = mix(vec3(.200,.185,.088), vec3(.250,.225,.110), n1) * (.94 + .12*n2);
    vec3 grass = mix(vec3(.180,.270,.070), vec3(.225,.315,.085), n2);

    vec3 c = mix(earth, grass, smoothstep(.0, .22, top_ - (.52 + .30*tuft)));

    c *= mix(.80, 1., smoothstep(.0, .03 + .015*n2, y_));
    diffuseColor.rgb = c; }
`,pw=`float lipHash(vec2 p){ return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); }
float lipNoise(vec2 p){ vec2 i = floor(p), f = fract(p), u = f*f*(3. - 2.*f); return mix(mix(lipHash(i), lipHash(i + vec2(1., 0.)), u.x), mix(lipHash(i + vec2(0., 1.)), lipHash(i + 1.), u.x), u.y); }
`;function D2(e,t,o){let a=new $t({color:16777215,side:ct});o&&(a.defines={SHADE_AT_POINTS:1}),a.onBeforeCompile=r=>{let i=dw,s=hw(t);o&&(Object.assign(r.uniforms,{uShMatrix:o.matrix,uShMap:o.map,uShNear:o.near,uShSize:o.size,uShOn:o.on,uShLite:o.lite}),r.vertexShader=`uniform mat4 uShMatrix;
`+ln+r.vertexShader,i+=`{ vec4 s_ = uShMatrix * vec4(vLipAt + vec3(0., .03, 0.), 1.); vShade = pointShade(s_.xyz / s_.w); }
`,s=s.replace("diffuseColor.rgb = c; }","diffuseColor.rgb = c * mix(vec3(.56, .60, .70), vec3(1.), vShade); }"),r.fragmentShader=`varying float vShade;
`+r.fragmentShader),r.vertexShader=mw+r.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
`+i),r.fragmentShader=`varying vec2 vLip; varying vec3 vLipAt;
`+pw+r.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
`+s)},a.customProgramCacheKey=()=>"the shore lip"+(o?", shaded":"");let n=new Le(uw(e,t),a);return n.name="the shore lip",n.frustumCulled=!0,n.matrixAutoUpdate=!1,n.updateMatrix(),n}function vw(e,t){let o=e.index.array,a=o.length/3,n=new Float32Array(a);for(let x=0;x<a;x++)n[x]=t(o[x*3]);let r=4096,i=new Uint32Array(r+1),s=x=>Math.min(r-1,Math.max(0,x*r|0));for(let x=0;x<a;x++)i[s(n[x])+1]++;for(let x=0;x<r;x++)i[x+1]+=i[x];let d=new(e.attributes.position.count>65535?Uint32Array:Uint16Array)(o.length),h=new Float32Array(a);for(let x=0;x<a;x++){let l=i[s(n[x])]++;d[l*3]=o[x*3],d[l*3+1]=o[x*3+1],d[l*3+2]=o[x*3+2],h[l]=n[x]}return e.setIndex(new ye(d,1)),h}var xw=(e,t)=>{let o=0,a=e.length;for(;o<a;){let n=o+a>>1;e[n]>t?a=n:o=n+1}return o*3},Ms=(e,t,o)=>{let a=Math.min(Math.max((o-e)/(t-e),0),1);return a*a*(3-2*a)};function N2({keep:e=.76,mirrorKeep:t=.76,scale:o=1,mirrorScale:a=1,far:n=null}){let r={uLeafKeep:{value:e},uLeafScale:{value:o}},i=null,s=null,d=e,h=o,x=null,l=0,v=null;function f(g,E,p=!1,S=null){v=S;let w=g.geometry.index.count;if(x=p?hd(g.geometry,E,e):null,s=x?null:vw(g.geometry,E),i=g,c(d,h),x){let m=null,y=g.geometry;g.onBeforeShadow=()=>{m={...y.drawRange},Hl(y,x,d,1,!0)},g.onAfterShadow=()=>{m&&y.setDrawRange(m.start,m.count),m=null}}console.info(`leaf cards: ${w/3} triangles sorted by seed; the main pass draws ${(g.geometry.drawRange.count/w*100).toFixed(0)} %`)}function c(g,E,p=!1){r.uLeafKeep.value=g,r.uLeafScale.value=E,x?Hl(i.geometry,x,g,l,p):i&&i.geometry.setDrawRange(0,xw(s,g))}function b(g,E=0){if(l=n?Ms(10,17,g)+Ms(18,30,g):Ms(Math.max(10,.017*E),Math.max(18,.034*E),g)+Ms(Math.max(28,.049*E),Math.max(52,.096*E),g),h=o*(1+.15*Math.min(l,1)+.33*Math.max(l-1,0)),n){let p=Ms(n.from,n.to,g);d=e+(n.keep-e)*p,h=Math.min(h,1.5)*(1+((n.scale||1)-1)*p)}return d}return{uniforms:r,attach:f,update:b,main:()=>{c(d,h),v&&(v.mesh.visible=v.on,v.whole&&i.geometry.setDrawRange(0,0),wr.value.x=v.on&&!v.whole?v.fade:0)},mirror:()=>{v&&(v.mesh.visible=!1),wr.value.x=0,c(Math.min(t,d*(t/e)),n?h:a,!0)},keep:e}}var B2=!1;function qa(e,t=!0){t&&!B2&&(B2=!0,Rt({type:"error",message:e}));let o=document.getElementById("loading");o||(o=document.createElement("div"),o.id="loading",document.body.appendChild(o)),o.style.opacity=1,o.classList.add("failed"),o.textContent=e+" ";let a=document.createElement("button");a.textContent="Try again",a.style.font="inherit",a.style.marginLeft="8px",a.addEventListener("click",()=>location.reload()),o.appendChild(a)}function H2(){let e=document.getElementById("loading");return!!e&&e.isConnected&&e.style.opacity!=="0"}function W2(e,t=()=>!1){addEventListener("error",()=>{H2()&&qa("The island could not load.")}),addEventListener("unhandledrejection",()=>{H2()&&qa("The island could not load.")}),e.domElement.addEventListener("webglcontextlost",o=>{o.preventDefault(),qa("The graphics context was lost.",!t())}),e.domElement.addEventListener("webglcontextrestored",()=>{location.reload()})}function P2(e,t=6e3){let o=document.createElement("div");o.textContent=e,Object.assign(o.style,{position:"fixed",left:"50%",bottom:"18px",transform:"translateX(-50%)",color:"#efe9dc",font:"12px ui-monospace, Menlo, monospace",opacity:"0.85",pointerEvents:"none",textShadow:"0 1px 3px rgba(20,20,40,.7)",transition:"opacity .6s"}),document.body.appendChild(o),setTimeout(()=>{o.style.opacity="0",setTimeout(()=>o.remove(),700)},t)}var yw=["walk.json","fire.json","fire.webp","cat.rig.json","catfloor.json","ballfloor.json"];function bw(e,t="./interior/"){let o=a=>fetch(t+a,{priority:"low"}).then(n=>n.ok&&n.arrayBuffer()).catch(()=>{});fetch(t+"cabin.json",{priority:"low"}).then(a=>a.ok?a.json():null).then(a=>{if(a)for(let n of[e&&a.lightmap_phone||a.lightmap,...yw])n&&o(n)}).catch(()=>{})}function O2(e,{phone:t,still:o,off:a,plain:n,ktx2Code:r,withTextures:i,decodeWorkers:s,room:d,letGo:h}){let x=t?2132760:2160296,l,v=!1;e.prefetch=()=>{if(v||o||!window.caches||document.hidden||navigator.connection?.saveData)return;v=!0;let f=Au(t);t&&r().catch(()=>{}),bw(t),E1(),l=caches.open("isola-world").then(async c=>{if(await c.match(f))return null;let b=await fetch(f,{priority:"low"});if(!b.ok)return null;let g=0,p=await(b.body&&typeof TransformStream=="function"?new Response(b.body.pipeThrough(new TransformStream({transform(S,w){g+=S.byteLength,e.state==="loading"&&(e.progress=Math.max(e.progress||0,.55*Math.min(g/x,1))),w.enqueue(S)}}))):b).blob();return p.size!==x?null:(c.put(f,new Response(p)).catch(()=>{}),p)}).catch(()=>null),l.then(()=>setTimeout(()=>{l=null},15e3))},e.load=async()=>{if(e.state!=="idle"||a)return;e.state="loading",e.t0=performance.now();let f=e.T={};e.progress=0;let c=l;l=null;let b,g=n;try{b=s();let E=import("./interior-IIIF72SW.js");E.catch(()=>{}),t&&(g=await i());let{loadInterior:p}=await E;await p({...d(),approaching:c,loader:g,phone:t,marks:f,onProgress:S=>{e.T===f&&e.state==="loading"&&(e.progress=Math.max(e.progress,S))}}),e.state="ready",window.INTERIOR_READY=!0,console.info(`house: in ${Math.round(performance.now()-e.t0)} ms`),e.pending&&(fa().show("100%",null),window.HOUSE_WALK.enter())}catch(E){e.state="failed",fa().hide(),console.error("the house failed to load",E)}finally{e.pending&&(e.pending=!1,h()),b?.(),g!==n&&g.ktx2Loader.dispose()}}}var y0=8,Hc=6,_w=1.8,Sw=14,Ew=.36,C2=2.8,Mw=.4;function F2({groundY:e,every:t=Mw,radius:o=.7,fade:a=C2}){let n=Array.from({length:y0},()=>new ot(0,0,-1e4,0)),r={uPart:{value:n},uPartNow:{value:0},uPartOn:{value:1},uPartBox:{value:new ot(1,1,-1,-1)}},i=Array.from({length:Hc},()=>({v:new ot,who:null,on:!1,age:9,from:0,force:0}));r.uBirdMark={value:i.map(E=>E.v)},r.uBirdMarkBox={value:new ot(1e9,1e9,-1e9,-1e9)};let s=-1e9,d=NaN,h=NaN,x=NaN,l=!1;function v(E){if(l)for(let p of i)p.on&&p.who===E&&(p.on=!1,p.age=0,p.from=p.v.z)}function f(E,p,S,w,m=1){if(Math.hypot(p-d,S-h)>Sw){v(E);return}let y=null,k=null;for(let M of i)M.who===E&&M.v.z>0&&Math.hypot(M.v.x-p,M.v.y-S)<.3*w&&(!y||M.on)&&(y=M),!M.on&&(!k||M.v.z<k.v.z)&&(k=M);if(y?.on)return;v(E);let _=y||k;_&&(_!==y&&_.v.set(p,S,0,w),_.who=E,_.on=l=!0,_.age=0,_.force=m)}function c(E){let p=r.uBirdMarkBox.value;if(p.set(1e9,1e9,-1e9,-1e9),!!l){l=!1;for(let S of i){S.age+=E;let w=S.v;if(S.on)w.z+=(S.force*(1+.35*Math.exp(-S.age/.15))-w.z)*(1-Math.exp(-E/.065));else{let m=Math.min(1,S.age/_w);w.z=S.from*(1-m*m*(3-2*m))}if(w.z<.002&&!S.on){w.z=0;continue}l=!0,p.x=Math.min(p.x,w.x-w.w),p.y=Math.min(p.y,w.y-w.w),p.z=Math.max(p.z,w.x+w.w),p.w=Math.max(p.w,w.y+w.w)}}}let b=()=>{for(let E of n)E.set(0,0,-1e4,0);s=-1e9};function g(E,p){r.uPartNow.value=p;let S=Math.min(.1,Math.max(0,p-x))||0;if(x=p,Math.hypot(E.x-d,E.z-h)>2.5&&b(),d=E.x,h=E.z,c(S),E.y-e(E.x,E.z)>2.6)n[0].w=0;else{if(p-s>t&&n[0].w>0&&Math.hypot(E.x-n[1].x,E.z-n[1].y)>.05){for(let m=y0-1;m>1;m--)n[m].copy(n[m-1]);n[1].set(E.x,E.z,p,1),s=p}n[0].set(E.x,E.z,p,1)}let w=r.uPartBox.value;w.set(1e9,1e9,-1e9,-1e9);for(let m of n)m.w>0&&p-m.z<a&&(w.x=Math.min(w.x,m.x-o),w.y=Math.min(w.y,m.y-o),w.z=Math.max(w.z,m.x+o),w.w=Math.max(w.w,m.y+o))}return{uniforms:r,update:g,clear:b,tread:f,lift:v,marks:i,on:r.uPartOn}}var b0=(e=.7,t=C2)=>`
uniform vec4 uPart[${y0}]; uniform float uPartNow, uPartOn; uniform vec4 uPartBox, uBirdMark[${Hc}], uBirdMarkBox;
vec2 walkerPush(vec2 xz) {
  if (uPartOn < .5 || any(lessThan(xz, uPartBox.xy)) || any(greaterThan(xz, uPartBox.zw))) return vec2(0.);
  vec2 push = vec2(0.); float best = 0.;
  for (int i = 0; i < ${y0-1}; i++) {
    vec4 a = uPart[i], b = uPart[i + 1];
    if (a.w < .5) continue;
    if (b.w < .5) b = a;
    vec2 ab = b.xy - a.xy; float t = clamp(dot(xz - a.xy, ab) / max(dot(ab, ab), 1e-6), 0., 1.);
    vec2 d = xz - (a.xy + ab * t); float r = length(d);
    float w = (1. - smoothstep(.12, ${e.toFixed(2)}, r)) * (1. - smoothstep(0., ${t.toFixed(2)}, uPartNow - mix(a.z, b.z, t)));
    if (w > best) { best = w; push = (r > 1e-4 ? d / r : vec2(0.)) * w * ${Ew.toFixed(2)}; }
  }
  return push;
}
vec2 partPush(vec2 xz) {
  vec2 push = walkerPush(xz);
  if (uPartOn < .5 || any(lessThan(xz, uBirdMarkBox.xy)) || any(greaterThan(xz, uBirdMarkBox.zw))) return push;
  for (int i = 0; i < ${Hc}; i++) { vec4 m = uBirdMark[i]; vec2 d = xz - m.xy; float r = length(d); if (m.z > 0. && r < m.w) push += d / max(r, .004) * m.z * (1. - smoothstep(.22 * m.w, m.w, r)); }
  return push * min(1., 1.25 / max(length(push), 1e-4));
}
`;var I2=3,_t=1,Pc={desk:4,phone:4.4},U2={desk:1.45,phone:1.18},Oc=(e,t="desk")=>Math.pow(Pc[t]/Math.max(e,Pc[t]),U2[t]),Wc=26,kw={desk:[[2.4,6],[3.8,5],[6,4],[9,4],[13,3],[18,3],[26,2]],phone:[[2.5,5],[4.4,4],[5.8,3],[7.6,3],[10.5,2],[16,2],[25,2]]},Cc={desk:2600,phone:1650},Hn=32,q2=8192,So={desk:1200,phone:1e3,near:3.2,far:7.2},$2=.33,G2=(e,t)=>Math.ceil(So[t]*Oc(Math.max(0,e-.12),t)/Hn),zw=(e,t,o)=>Math.ceil(Math.min(t.blades,Math.ceil(Cc[o]*Oc(Math.max(0,e-.12),o)))/Hn),Lw=(e,t)=>{let o=Math.min(1,Math.max(0,(e-.12-So.near)/(So.far-So.near)));return Math.ceil(So[t]*Math.min(1,1.6*(1-o*o*(3-2*o)))/Hn)},Tw=e=>kw[e].map(([t,o],a,n)=>{let r=a?n[a-1][0]:0;return{to:t,pairs:o,from:r,blades:Math.ceil(Cc[e]*Oc(r,e))}});function V2(e,t,o,a=320){let n=new Uint16Array(a*a*4),r=qr.toHalfFloat;for(let s=0,d=0;s<a;s++)for(let h=0;h<a;h++){let x=e.x+(h+.5)/a*e.z,l=e.y+(s+.5)/a*e.w,v=t(x,l);n[d++]=r(v),n[d++]=r(v>-.06?Math.max(-.5,Math.min(1,o(x,l))):-.5),n[d++]=r(xu(x,l)[0]),n[d++]=r(gu(x,l))}let i=new Io(n,a,a,ya,ia);return i.magFilter=i.minFilter=co,i.generateMipmaps=!1,i.needsUpdate=!0,i.name="turf-map",i}var Aw={x:[3.04,6.36],z:[.8,1.62]},Rw={x:[.44,1.3],z:[.8,1.35]},Dw=`
uniform float uMost, uReach, uPx, uFull;
uniform sampler2D uGrassTex; uniform vec2 uGrassMin, uGrassSize; uniform float uGrassLean, uGrassFlut, uWt, uWindMean; uniform vec3 uGustDir, uTurfSun;
uniform mat4 uShMatrix; attribute vec4 aSquare; varying vec3 vC, vGlow; varying float vAcross;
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
  gl_Position=vec4(2.,2.,2.,1.); vC=vGlow=vec3(0.); vAcross=side;

  // blades in five stand loose, and the rest belong to one of the square's ${Wc} tufts, which lie anywhere, over its edge too: a few broad and full, most small.
  ivec2 plot=ivec2(aSquare.xy); vec3 h=lots(ivec3(n,plot)), g=lots(ivec3(n,plot)+ivec3(0,911,377));
  int whose=int(g.x*g.x*${Wc}.); vec3 tuft=lots(ivec3(whose,plot)+ivec3(5003,0,0)), t2=lots(ivec3(whose,plot)+ivec3(7001,0,0));
  vec2 heart=aSquare.xy+fract(aSquare.z*1.37+(float(whose)+1.)*vec2(.7548776662,.5698402910))+.34*(t2.xy-.5), from; float wide=mix(.135,.040,sqrt(float(whose)/${Wc}.))*(.6+.8*t2.z), turn=6.2831853*g.y;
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


  { float aloft_=turfAloft(root,soil.r); grow*=1.-aloft_; seen*=1.-aloft_; }
  if(grow<=0.||soil.g<=.01)return;
  float sink, slim, held=groundBladeScale(root,d,sink,slim);

  vec2 trod=footTraffic(root); float worn=dot(trod,vec2(.69,.31)), tough=.55*tuft.y+.45*h.x, over_=0., in_=worn>.002?walkEdge(root):-1.; vec2 off_=vec2(0.);

  if(worn>.004){ vec2 rise_=vec2(dot(footTraffic(root+vec2(.12,0.)),vec2(.69,.31)),dot(footTraffic(root+vec2(0.,.12)),vec2(.69,.31)))-worn; float steep=length(rise_); over_=smoothstep(.004,.030,steep); off_=rise_/max(steep,1e-4); }


  float rock_=0., nigh_=0.; vec2 away_=vec2(0.);
  if(in_>-.40){ vec2 cell_=(root-uWalkStoneBox.xy)/${hi.toFixed(2)}-.5; for(int k_=0;k_<4;k_++){ vec2 c_=floor(cell_)+vec2(k_-2*(k_/2),k_/2)+.5; vec4 st_=texture2D(uWalkStones,c_*${hi.toFixed(2)}/uWalkStoneBox.zw); if(st_.b>0.){ vec2 o_=root-uWalkStoneBox.xy-c_*${hi.toFixed(2)}-(st_.rg*2.-1.)*${_u.toFixed(2)}; float r_=st_.b*${Su.toFixed(2)}, d_=length(o_); if(d_<r_+.010)return; float p_=1.-smoothstep(r_,r_+.34,d_); nigh_=max(nigh_,1.-smoothstep(r_*1.3,r_+.34,d_)); if(p_>rock_){ rock_=p_; away_=o_/max(d_,1e-4); } } } }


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

  vec2 home_=vec2(.6436*root.x-.7654*(root.y+1.),.7654*root.x+.6436*(root.y+1.)); float bank_=max(${[Aw,Rw].map(({x:e,z:t})=>`min(min(home_.x-(${e[0].toFixed(2)}),${e[1].toFixed(2)}-home_.x),min(${t[1].toFixed(2)}-home_.y,home_.y-${(t[0]-.4).toFixed(2)}))`)});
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

  float a=${wu.toFixed(3)}+.42*sin(.21*root.x+.13*root.y)+.30*sin(.37*root.y-.16*root.x+1.7)+2.6*(h.z-.5)+.9*(gpNoise(root*.9+41.)-.5); vec2 own=vec2(cos(a),sin(a)), out_=from/max(length(from),.001), way=normalize(own+.22*out_*smoothstep(.0,.05,length(from))+.001);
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
  #ifdef EASED


  vec4 s=uShMatrix*vec4(at+normalize(cross(sun,vec3(0.,1.,0.)))*.60*(g.y-.5),1.); float lit=pointShade(s.xyz/s.w);
  #else
  vec4 s=uShMatrix*vec4(at,1.); float lit=pointShade(s.xyz/s.w);
  #endif


  { vec3 u_=normalize(cross(sun,vec3(0.,1.,0.))), w_=normalize(cross(sun,u_)); float r_=0.; vec4 q_;
  #ifndef EASED
    for(int k_=0;k_<4;k_++){ vec3 o_=k_==0?u_:k_==1?-u_:k_==2?w_:-w_; q_=uShMatrix*vec4(at+.22*o_,1.); r_+=pointShade(q_.xyz/q_.w); q_=uShMatrix*vec4(at+.35*(o_+(k_<2?w_:u_)),1.); r_+=pointShade(q_.xyz/q_.w); }
    lit=.20*lit+.10*r_;
  #endif
  }

  { float vk_=TURF_VIBE*byDay(), l_=dot(c,vec3(.2126,.7152,.0722)); c*=mix(vec3(1.),vec3(1.24,1.14,.62),vk_*.70*lit*mass*smoothstep(.55,1.,t));
    c=mix(c,l_*mix(vec3(.46,.96,.92),vec3(.80,.98,1.10),1.-lit),vk_*(.10*(1.-smoothstep(.0,.35,t))+.36*(1.-lit))*mix(.40,1.,smoothstep(.45,1.35,d)));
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


  { float ev_=atDusk(uHourAt)*(1.-fullNight(uHourAt))*seen*(1.-.85*lay_); if(ev_>.003){
    float v_=clamp(gpNoise(root*1.15+vec2(7.,3.))+.45*(tuft.y-.5)+.25*(h.y-.5),0.,1.);
    vC*=mix(1.,mix(.76,1.24,v_)*mix(.70,1.08,smoothstep(0.,.75,t)),ev_);
    vC+=ev_*smoothstep(.55,1.,t)*smoothstep(.40,.85,v_)*step(.45,h.z)*vec3(.034,.032,.016);
    vec2 to_=at.xz-cameraPosition.xz; float west_=max(0.,dot(to_/max(length(to_),.05),normalize(uTurfSun.xz)));
    vGlow+=ev_*smoothstep(.35,.95,west_)*smoothstep(.45,1.,t)*(.30+.9*h.z*h.z)*vec3(.085,.072,.060); vC+=.30*vGlow; } }


  { float low_=(1.-byDay())*(1.-sunGone(uHourAt))*(1.-fullNight(uHourAt)); if(low_>.003){ vGlow=smoothstep(.60,.97,through)*low_*lit*lit*seen*smoothstep(.35,1.,t)*(.65+1.4*gust)*(.25+1.1*h.z*h.z)*vec3(.20,.19,.075); vC+=.40*vGlow; } }
}
`,Nw=`
varying vec3 vC, vGlow; varying float vAcross;
void main(){
  gl_FragColor=vec4(vC*(1.-.10*smoothstep(-.35,.35,-vAcross))+vGlow*smoothstep(.40,1.,abs(vAcross)),1.);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}
`,Bw=[],_0=[],Hw=(e,t)=>e.d<t.d?-1:e.d>t.d?1:0;function Ww(e,t,o,a,n){for(let r=0;r<e.length;r++){let{normal:i,constant:s}=e[r];if(!(i.x*(t+(i.x>0?_t+.35:-.35))+i.y*(i.y>0?n+.35:a)+i.z*(o+(i.z>0?_t+.35:-.35))+s>0))return!1}return!0}function Pw(e,t){let o=e.image.width,a=e.image.data,n=qr.fromHalfFloat,r=f=>Math.floor((t.x+(f+.5)/o*t.z)/_t),i=f=>Math.floor((t.y+(f+.5)/o*t.w)/_t),s=r(0),d=i(0),h=r(o-1)-s+1,x=i(o-1)-d+1,l=new Float64Array(h*x).fill(1/0),v=new Float64Array(h*x).fill(-1/0);for(let f=0;f<o;f++)for(let c=0;c<o;c++){let b=(f*o+c)*4,g=n(a[b]);if(n(a[b+1])<=0||g<.05)continue;let E=(r(c)-s)*x+i(f)-d;l[E]=Math.min(l[E],g),v[E]=Math.max(v[E],g)}return{a:s,c:d,w:h,h:x,low:l,high:v}}function Ow(e,t,o,a,n){let{a:r,c:i,w:s,h:d,low:h,high:x}=a,l=o.at(-1).to,v=0,f=Math.max(r,Math.floor((e.x-l)/_t)),c=Math.min(r+s-1,Math.floor((e.x+l)/_t)),b=Math.max(i,Math.floor((e.z-l)/_t)),g=Math.min(i+d-1,Math.floor((e.z+l)/_t));for(let E=f;E<=c;E++)for(let p=b;p<=g;p++){let S=E*_t,w=p*_t,m=Math.max(S-e.x,0,e.x-S-_t),y=Math.max(w-e.z,0,e.z-w-_t);if(m*m+y*y>l*l*1.0001)continue;let k=(E-r)*d+p-i,_=h[k],M=x[k];if(M<_)continue;let z=Math.max(_-e.y,0,e.y-M),u=Math.sqrt(m*m+z*z+y*y);if(u>=l||t&&!Ww(t,S,w,_,M))continue;let L=Bw[v]||={x:.5,z:.5,d:.5,level:0},T=0;for(;T<o.length&&!(u<o[T].to);)T++;L.x=S,L.z=w,L.d=u,L.level=T,_0[v++]=L}_0.length=v,_0.sort(Hw);for(let E=0;E<v;E++)n(_0[E]);return v}var Cw=(e,{from:t,to:o})=>{let a=Math.max(t,.4*o),n=Math.min(1,Math.max(0,(e-a)/(.99*o-a)));return n*n*(3-2*n)};function Fw(e,t,o){let a=new Uint8Array(e.w*e.h),{width:n,height:r,data:i}=t?.image||{};if(!i||!o)return a;for(let s=0,d=2;s<r;s++)for(let h=0;h<n;h++,d+=4){let x=(i[d]/255-.5)*2*vu;if(x<-$2||x>.06)continue;let l=Math.floor((o.x+(h+.5)/n*o.z)/_t)-e.a,v=Math.floor((o.y+(s+.5)/r*o.w)/_t)-e.c;l>=0&&v>=0&&l<e.w&&v<e.h&&(a[l*e.h+v]=1)}return a}function j2(e,t,o,a){t.uTurf.value=o;let n=Tw(e),r=new yn,i=new Ae,s=new Qt,d=new Me;r.name="fine_turf";let h=new Tt({side:ct,defines:{SHADE_AT_POINTS:1,LOW_FROM:q2,LOW_MOST:So[e].toFixed(1),LOW_NEAR:So.near.toFixed(1),LOW_FAR:So.far.toFixed(1),EDGE_IN:$2.toFixed(2),TURF_FALL:U2[e].toFixed(3),DAY_REACH:e==="phone"?".55":".68",...e==="phone"?{EASED:1}:{}},vertexShader:Ja+Ea+fi+b0()+ln+dh+$i+Dw,fragmentShader:Nw,uniforms:{...t,uMost:{value:Cc[e]},uReach:{value:n.at(-1).to},uFull:{value:Pc[e]},uPx:{value:.001}}});h.name="fine turf";let x=Pw(o,a),l=(w,m)=>(Math.round(w/_t)-x.a)*x.h+Math.round(m/_t)-x.c,v=Fw(x,t.uTread?.value,t.uTreadFrame?.value),f=v.reduce((w,m)=>w+m,0),c=[...n,{from:0,to:So.far,pairs:e==="phone"?2:3,blades:So[e]}].map((w,m)=>{let y=new m1,k=m<n.length?n[m+1]:null,_=w.pairs+(k&&k.pairs<w.pairs?10*k.pairs:0),M=[],z=[],u=Math.ceil(w.blades/Hn)*Math.ceil(Math.PI*((w.to/_t+1.5)**2-Math.max(0,w.from/_t-1)**2))+(m<n.length?0:f*G2(So.far,e));for(let R=0,A=0;R<Hn;R++,A+=w.pairs*2)for(let D=0;D<w.pairs;D++)M.push(D,-1,_,D,1,_),D&&(z.push(A+D*2-2,A+D*2-1,A+D*2),D<w.pairs-1&&z.push(A+D*2-1,A+D*2+1,A+D*2));y.setAttribute("position",new ht(M,3)),y.setIndex(z);let L=new r1(new Float32Array(u*4),4);L.setUsage(js),y.setAttribute("aSquare",L),y.instanceCount=0;let T=new Le(y,h);return T.name="fine_turf",T.frustumCulled=T.castShadow=T.matrixAutoUpdate=!1,T.raycast=()=>{},T.renderOrder=-1,T.layers.set(I2),r.add(T),{m:T,g:y,squares:L,most:u,count:0}}),b=()=>{for(let w of c)w.m.visible=w.count>0,w.g.instanceCount=w.count,w.count&&(w.squares.clearUpdateRanges(),w.squares.addUpdateRange(0,w.count*4),w.squares.needsUpdate=!0)},g=({x:w,z:m,d:y,level:k})=>{let _=c[k],M=Math.sin(w*12.9898+m*78.233)*43758.5453,z=_.squares.array,u=.99*Cw(y,n[k]);for(let T=0,R=Math.min(zw(y,n[k],e),_.most-_.count);T<R;T++){let A=_.count++*4;z[A]=w,z[A+1]=m,z[A+2]=M-Math.floor(M),z[A+3]=T*Hn+u}let L=v[l(w,m)];if(L||y<So.far){let T=c.at(-1),R=T.squares.array,A=Math.max(y<So.far?Lw(y,e):0,L?G2(y,e):0);for(let D=0,N=Math.min(A,T.most-T.count);D<N;D++){let O=T.count++*4;R[O]=w,R[O+1]=m,R[O+2]=M-Math.floor(M),R[O+3]=q2+D*Hn}}},E=new Map,p=(w,m)=>{let y=l(w,m),k=E.get(y);return k||E.set(y,k=new rt(new K(w-.35,x.low[y]-.05,m-.35),new K(w+_t+.35,x.high[y]+.5,m+_t+.35))),k},S={group:r,levels:n,material:h,on:!0,squares:0,update(w,m){let y=Math.round(w.position.x/_t)-x.a,k=Math.round(w.position.z/_t)-x.c,_=y>=0&&y<x.w&&k>=0&&k<x.h?x.low[y*x.h+k]:0;if(r.visible=S.on&&w.position.y-Math.max(0,Number.isFinite(_)?_:0)<9,!!r.visible){w.layers.enable(I2),w.updateMatrixWorld(),s.setFromProjectionMatrix(i.multiplyMatrices(w.projectionMatrix,w.matrixWorldInverse)),m.getDrawingBufferSize(d),h.uniforms.uPx.value=2/(w.projectionMatrix.elements[5]*d.y);for(let M of c)M.count=0;S.squares=Ow(w.position,s.planes,n,x,g),b()}},cut(w){if(!w||!r.visible)return;let m=NaN,y=NaN,k=!1;S.squares=0;for(let _ of c){let M=_.squares.array,z=0;m=NaN;for(let u=0;u<_.count;u++){let L=u*4;(M[L]!==m||M[L+1]!==y)&&(m=M[L],y=M[L+1],k=w.hides(p(m,y)),!k&&_!==c.at(-1)&&S.squares++),!k&&(z!==u&&M.copyWithin(z*4,L,L+4),z++)}_.count=z}b()}};return S}function Iw(e){let t={},o=[];for(let[a,[n,r,i]]of Object.entries(t2)){let s=n*r,d=i==="b",h=new Uint8Array((d?e.nb:e.nv)*s);o.push({name:a,dst:h,stride:s,blade:d}),t[a]=h.buffer}return{views:t,put(a,n){let r=e.segments[a];for(let{name:i,dst:s,stride:d,blade:h}of o)s.set(new Uint8Array(n[i]),(h?r.b0:r.v0)*d)}}}var K2=e=>e&&{rans:e.rans.slice(),bits:e.bits.slice()};async function qw(e,t,{workerUrl:o,workers:a=4,twins:n=!1}={}){let r=Jp(e),i=r.segments,s=Math.min(i.length,a),d=Iw(r),h=async()=>{let v=Qp(Ec(r,e));for(let[f,c]of i.entries()){await new Promise(E=>setTimeout(E,0));let{a:b,b:g}=Sc(r,e,t,c);d.put(f,e2(v,r.params,c,b,g,n))}return{header:r,views:d.views}};if(!o||s<1||typeof Worker>"u")return h();let x=[],l;try{await new Promise((v,f)=>{let c=0,b=0;l=xi(15,()=>f(new Error("the workers say nothing")));let g=E=>{if(c>=i.length)return;let p=c++,{a:S,b:w}=Sc(r,e,t,i[p]),m={i:p,seg:i[p],params:r.params,twins:n,a:K2(S),b:K2(w)};E.tables||(m.tables=Ec(r,e).slice(),E.tables=!0),E.postMessage(m,[m.a.rans.buffer,m.a.bits.buffer,...m.b?[m.b.rans.buffer,m.b.bits.buffer]:[],...m.tables?[m.tables.buffer]:[]])};for(let E=0;E<s;E++){let p=new Worker(o,{type:"module"});p.onmessage=({data:S})=>{if(l.heard(),S.error){f(new Error("meadow worker: "+S.error));return}try{d.put(S.i,S.views)}catch(w){f(w);return}++b===i.length?v():g(p)},p.onerror=S=>f(S.error||new Error("meadow worker: "+(S.message||"failed to start"))),x.push(p),g(p)}})}catch(v){return console.warn("meadow: decoding on the main thread ("+v.message+")"),h()}finally{l?.end();for(let v of x)v.terminate()}return{header:r,views:d.views}}var S0=class{constructor(t,o){this.name=_c,this.parser=t,this.opts=o,this.decoded=null,this.ms=0}loadBufferView(t){let o=this.parser.json.bufferViews[t].extensions?.[_c];return o?(this.decoded||(this.decoded=this.parser.getDependency("buffer",o.buffer).then(a=>{let n=performance.now();return qw(a,this.opts.rest,this.opts).then(r=>(this.ms=performance.now()-n,r))})),this.decoded.then(a=>a.views[o.stream])):null}};var mn=e=>+(e/1048576).toFixed(1),E0="isola-visit";function X2(e){let t=e.isInterleavedBufferAttribute?e.data:e;return t.array?t.array.BYTES_PER_ELEMENT:t.userData&&t.userData.bpe||(e.normalized?2:4)}function Gw(e){let t=new Set,o=0,a={};return e.traverse(n=>{if(!n.isMesh||!n.geometry)return;let r=n.geometry,i=0;for(let d of Object.values(r.attributes)){let h=d.isInterleavedBufferAttribute?d.data:d;t.has(h)||(t.add(h),i+=(d.isInterleavedBufferAttribute?h.stride*h.count:d.count*d.itemSize)*X2(d))}r.index&&!t.has(r.index)&&(t.add(r.index),i+=r.index.count*X2(r.index)),o+=i;let s=n.name.replace(/_c\d+(_c\d+)?$/,"")||n.material&&n.material.name||"?";a[s]=(a[s]||0)+i}),{bytes:o,by:a}}function Uw(e,t=[]){let o=new Set,a=0,n=[],r=i=>{if(!i||!i.isTexture||i.isRenderTargetTexture||o.has(i)||!i.image)return;o.add(i);let s=i.image,d=s.width||0,h=s.height||0;if(!d||!h)return;let x=d*h*(i.isCompressedTexture?1:4)*(i.generateMipmaps||i.isCompressedTexture&&i.mipmaps&&i.mipmaps.length>1?4/3:1);a+=x,n.push({name:i.name||(s.src||"").split("/").pop().replace(/\?.*$/,"")||"unnamed",w:d,h,mb:mn(x)})};e.traverse(i=>{let s=i.material?[].concat(i.material):[];for(let d of s){for(let h of["map","alphaMap","emissiveMap","normalMap","roughnessMap"])r(d[h]);if(d.uniforms)for(let h of Object.values(d.uniforms))r(h&&h.value)}});for(let i of t)r(i);return n.sort((i,s)=>s.mb-i.mb),{bytes:a,list:n}}function Y2(e){let{renderer:t,scene:o}=e,a=[],n=!1,r=null;try{let h=localStorage.getItem(E0);(h==="loading"||h==="ready")&&(r="died while "+h),localStorage.setItem(E0,"loading")}catch{}addEventListener("pagehide",()=>{try{localStorage.setItem(E0,"left")}catch{}});let i=null,s=-1e9,d=(h=!0)=>{let x=performance.now();(h||!i||x-s>1e4)&&(i={geo:Gw(o),tex:Uw(o,e.extraTextures||[])},s=x);let{geo:l,tex:v}=i,f=(e.targets?e.targets():[]).map(m=>({...m,mb:mn(m.w*m.h*m.bpp)})),c=+f.reduce((m,y)=>m+y.mb,0).toFixed(1),b=a.slice().sort((m,y)=>m-y),g=b.length?{median:+b[b.length>>1].toFixed(1),p90:+b[Math.floor(b.length*.9)].toFixed(1),n:b.length}:null,E=performance.memory?mn(performance.memory.usedJSHeapSize):null,p=e.load?e.load():{},S=m=>p[m]===void 0?null:Math.round(p[m]-p.t0),w=t.domElement;return{build:e.build,ua:navigator.userAgent,tier:e.tier?e.tier():null,dpr:+t.getPixelRatio().toFixed(2),canvas:[w.width,w.height],css:[innerWidth,innerHeight],geometryMB:mn(l.bytes),geometryBy:Object.fromEntries(Object.entries(l.by).sort((m,y)=>y[1]-m[1]).slice(0,12).map(([m,y])=>[m,mn(y)])),texturesMB:mn(v.bytes),textures:v.list.slice(0,12),targetsMB:c,targets:f,totalMB:+(mn(l.bytes)+mn(v.bytes)+c+(E||0)).toFixed(0),heapMB:E,frame:g,programs:(t.info.programs||[]).length,load:{fetched:S("fetched"),parsed:S("parsed"),meadow:S("meadow"),visited:S("visited"),ready:S("ready"),meadowFetched:S("meadowFetched"),meadowReady:S("meadowReady")},ready:n,lastVisit:r}};return window.STATS=()=>d(!0),e.overlay&&Ne(()=>import("./stats-overlay-NGD5EA46.js"),"the numbers").then(({drawStats:h})=>h(d)),{frame(h){h>0&&h<500&&(a.push(h),a.length>240&&a.shift())},ready(){n=!0;try{localStorage.setItem(E0,"ready")}catch{}},snapshot:d}}var Ar=.3,$w=.03,Vw=16,Z2=1.1,jw=6.5,Q2=.35,Kw=.25,Xw=.3,Yw=.7,ev=.7,tv=1.3,Zw=1.5,Fc=.25,Qw=[2,3],Jw=.1,J2=.62,ey=4;function ov({camera:e,grid:t,eye:o=1.8,pad:a=Yw}){let n={grid:t,boxes:[],lines:[],trunk:null,eye:o,pad:a,room:1,close:!1,hold:!1,rise:0,slope:0,stood:0,left:NaN,since:9};function r(m){let k=m.geometry.attributes.position;m.updateWorldMatrix(!0,!1);let _=new K,M=new rt().setFromObject(m),z={N:112,x0:M.min.x,z0:M.min.z,cw:(M.max.x-M.min.x)/112,ch:(M.max.z-M.min.z)/112,h:new Float32Array(12544).fill(-1e9)};for(let u=0;u<k.count;u++){_.fromBufferAttribute(k,u).applyMatrix4(m.matrixWorld);let L=Math.min(111,Math.max(0,Math.floor((_.x-z.x0)/z.cw))),R=Math.min(111,Math.max(0,Math.floor((_.z-z.z0)/z.ch)))*112+L;_.y>z.h[R]&&(z.h[R]=_.y)}for(let u=0;u<6;u++){let L=z.h.slice();for(let T=0;T<112;T++)for(let R=0;R<112;R++){let A=T*112+R;if(L[A]>-1e8)continue;let D=-1e9;for(let[N,O]of[[1,0],[-1,0],[0,1],[0,-1]]){let W=R+N,P=T+O;if(W<0||P<0||W>=112||P>=112)continue;let F=L[P*112+W];F>D&&(D=F)}D>-1e8&&(z.h[A]=D)}}for(let u=0;u<12544;u++)z.h[u]<-1e8&&(z.h[u]=0);n.grid=z}function i(m,y){let k=n.grid;if(!k)return 0;let _=(m-k.x0)/k.cw-.5,M=(y-k.z0)/k.ch-.5;if(_<-1||M<-1||_>k.N||M>k.N)return 0;let z=Math.min(k.N-2,Math.max(0,Math.floor(_))),u=Math.min(k.N-2,Math.max(0,Math.floor(M))),L=Math.min(1,Math.max(0,_-z)),T=Math.min(1,Math.max(0,M-u)),R=k.h,A=k.N,D=R[u*A+z]*(1-L)+R[u*A+z+1]*L,N=R[(u+1)*A+z]*(1-L)+R[(u+1)*A+z+1]*L;return D*(1-T)+N*T}let s=new K,d=new K;function h(m,y,k){m.updateWorldMatrix(!0,!1),m.geometry.computeBoundingBox();let _=new K;m.matrixWorld.decompose(new K,new Ut,_);let M=m.geometry.boundingBox.clone();M.min.x-=y/_.x,M.max.x+=y/_.x,M.min.y-=y/_.y,M.max.y+=y/_.y,M.min.z-=y/_.z,M.max.z+=y/_.z,n.boxes.push({mat:m.matrixWorld.clone(),inv:m.matrixWorld.clone().invert(),bb:M,tag:k})}function x(m,y,k=[]){m.updateWorldMatrix(!0,!1);let _=m.geometry.attributes.position,M=new K,z=[],u=0,L=0,T=-1e9;for(let U=0;U<_.count;U+=Math.max(1,Math.floor(_.count/2e3)))M.fromBufferAttribute(_,U).applyMatrix4(m.matrixWorld),z.push([M.x,M.z]),u+=M.x,L+=M.z,T=Math.max(T,M.y);u/=z.length,L/=z.length;let R=0,A=0,D=0;for(let[U,$]of z)R+=(U-u)**2,A+=(U-u)*($-L),D+=($-L)**2;let N=.5*Math.atan2(2*A,R-D),O=Math.cos(N),W=Math.sin(N),P=1e9,F=-1e9;for(let[U,$]of z){let G=(U-u)*O+($-L)*W;P=Math.min(P,G),F=Math.max(F,G)}n.lines.push({ax:u+O*P,az:L+W*P,bx:u+O*F,bz:L+W*F,r:y,top:T+y,gaps:k.map(([U,$])=>(U-u)*O+($-L)*W-P),long:F-P})}let l={r:0,slope:0,to:0};function v(m,y){let k=1e9;for(let z of m.gaps)Math.abs(z-y)<Math.abs(k)&&(k=z-y);let _=Math.abs(k),M=Math.min(1,Math.max(0,(_-Jw)/J2));return l.r=m.r*M*M*(3-2*M),l.slope=m.r*6*M*(1-M)/J2,l.to=_>1e8||_<.02?0:Math.sign(k),l}function f(m,y){let k=m.dot(y);k<0&&m.addScaledVector(y,-k)}function c(m){let y=1e9;for(let _ of n.boxes)y=Math.min(y,_.bb.clampPoint(s.copy(m).applyMatrix4(_.inv),s).applyMatrix4(_.mat).distanceTo(m));for(let _ of n.lines){let M=_.bx-_.ax,z=_.bz-_.az,u=Math.min(1,Math.max(0,((m.x-_.ax)*M+(m.z-_.az)*z)/(M*M+z*z||1)));y=Math.min(y,Math.hypot(Math.max(0,Math.hypot(m.x-_.ax-u*M,m.z-_.az-u*z)-_.r),Math.max(0,m.y-_.top)))}let k=n.trunk;return k&&(y=Math.min(y,Math.hypot(Math.max(0,Math.hypot(m.x-k.x,m.z-k.z)-k.r),Math.max(0,m.y-k.top)))),y}function b(m,y,k){if(!k)for(let M of n.boxes){if(s.copy(m).applyMatrix4(M.inv),!M.bb.containsPoint(s))continue;let z=[s.x-M.bb.min.x,M.bb.max.x-s.x,1/0,M.bb.max.y-s.y,s.z-M.bb.min.z,M.bb.max.z-s.z],u=0;for(let L=1;L<6;L++)z[L]<z[u]&&(u=L);u===0?s.x=M.bb.min.x:u===1?s.x=M.bb.max.x:u===3?s.y=M.bb.max.y:u===4?s.z=M.bb.min.z:s.z=M.bb.max.z,m.copy(s.applyMatrix4(M.mat)),y&&(d.set(u===0?-1:u===1?1:0,u===3?1:0,u===4?-1:u===5?1:0).transformDirection(M.mat),f(y,d))}for(let M of n.lines){if(m.y>M.top)continue;let z=M.bx-M.ax,u=M.bz-M.az,L=z*z+u*u||1,T=Math.min(1,Math.max(0,((m.x-M.ax)*z+(m.z-M.az)*u)/L)),R=m.x-(M.ax+T*z),A=m.z-(M.az+T*u),D=Math.hypot(R,A),N=M.gaps?.length?v(M,T*M.long):(l.r=M.r,l.slope=l.to=0,l);if(D<N.r){let O=N.r/Math.max(D,1e-4);if(m.x=M.ax+T*z+R*O,m.z=M.az+T*u+A*O,y&&D>1e-4){let W=z/M.long*N.to,P=u/M.long*N.to,F=1/Math.hypot(1,N.slope),U=Math.min(0,y.x*R/D+y.z*A/D);f(y,d.set((R/D+W*N.slope)*F,0,(A/D+P*N.slope)*F)),y.x-=W*U*.8,y.z-=P*U*.8}}}let _=n.trunk;if(_&&m.y<_.top){let M=m.x-_.x,z=m.z-_.z,u=Math.hypot(M,z);if(u<_.r){let L=_.r/Math.max(u,1e-4);m.x=_.x+M*L,m.z=_.z+z*L,y&&u>1e-4&&f(y,d.set(M/u,0,z/u))}}}let g=new K;function E(m,y=!1,k=1/60){let _=e.position,M=Math.hypot(m.x,m.z);if(M<1e-6)return;let z=M*Ar,u=m.x/M,L=m.z/M,T=Math.max(1,Math.ceil(z/.2)),R=0;for(let W=1;W<=T&&!R;W++){let P=z*W/T;g.set(_.x+u*P,_.y,_.z+L*P),b(g,null,y),Math.abs(g.x-_.x-u*P)+Math.abs(g.z-_.z-L*P)>1e-5&&(R=P)}if(!R)return;if(R<z){let W=g.x,P=g.z;g.set(_.x+m.x*Ar,_.y,_.z+m.z*Ar),b(g,null,y),(g.x-_.x)*u+(g.z-_.z)*L>(W-_.x)*u+(P-_.z)*L+.01&&g.set(W,_.y,P)}let A=g.x-_.x,D=g.z-_.z,N=Math.hypot(A,D);if(N>1e-9){let W=(N+$w)/N;A*=W,D*=W}if(Math.hypot(A,D)/Ar<M){let W=1-Math.exp(-Vw*k);m.x+=(A/Ar-m.x)*W,m.z+=(D/Ar-m.z)*W}}function p(m,y=!1,k=1/60){let _=e.position;if(b(_,m,y),y){let D=w(_.x,_.z)+n.eye,N=D-n.stood,O=k>0&&Math.abs(N)<.5;n.slope=O?n.slope+(N/k-n.slope)*(1-Math.exp(-12*k)):0,n.rise=O&&Number.isFinite(n.left)?(_.y-n.left)/k-n.slope:0,n.stood=D,n.left=_.y,n.since=0;return}let M=c(_);n.close=M<Qw[n.close?1:0];let z=n.close?Math.min(e.near,Fc):n.was&&!n.hold?Zw:e.near;n.was=n.close,z!==e.near&&(e.near=z,e.updateProjectionMatrix());let u=Math.max(0,i(_.x,_.z))+n.eye;if(!m){_.y<u&&(_.y=u),n.stood=NaN;return}let L=w(_.x,_.z)+n.eye,T=_.y-L,R=m.y>Math.max(Kw,Xw*Math.hypot(m.x,m.z)),A=L-n.stood;if(n.stood=L,k>0&&(n.slope+=((Math.abs(A)<.5?A/k:0)-n.slope)*(1-Math.exp(-12*k))),!R&&T<Z2&&k>0){let D=Math.abs(A)<.5&&Math.abs(_.y-m.y*k-n.left)<.005,N=(D?n.left-L:T-Math.min(0,m.y)*k)+n.slope*k,O=D?n.rise:Math.min(0,m.y),W=jw*(.4+.6*Math.min(1,(n.since+=k)/.7)**2),P=Math.exp(-W*k),F=O+W*N,U=(N+F*k)*P;n.rise=(O-W*F*k)*P,_.y=L+U,n.left=_.y,m.y<0&&(m.y=0)}else n.rise=0,n.left=NaN;_.y<u-Q2&&(_.y=u-Q2,m.y<0&&(m.y=0),n.rise<0&&(n.rise=0)),m.y<0&&!(T<Z2)&&(m.y=Math.max(m.y,-ey*(_.y-u)))}let S=[...Array(6)].map((m,y)=>[.7*Math.cos(y*Math.PI/3),.7*Math.sin(y*Math.PI/3)]);function w(m,y){let k=2*Math.max(0,i(m,y));for(let[_,M]of S)k+=Math.max(0,i(m+_,y+M));return k/(S.length+2)}return{COLLIDE:n,solid:c,groundY:i,level:w,pushOut:b,brake:E,registerBox:h,registerLine:x,buildGroundGrid:r,collideCamera:p}}function ty(e,t){e?.addEventListener("animationend",o=>{o.animationName==="tip-fade"&&e.classList.add("gone")}),t?.addEventListener?.("change",()=>{t.matches&&e?.classList.remove("gone")})}var oy=[[0,1],[3,1],[5,1],[7,.8],[9,.6],[11,.4],[13,.2]],ay=[...Array(8)].map((e,t)=>[Math.cos(t*Math.PI/4),Math.sin(t*Math.PI/4)]);function ny(e,t,o){let a=0;for(let[n,r]of oy){if(r<=a)break;for(let[i,s]of ay){let d=Math.min(1,Math.max(0,(e(t+n*i,o+n*s)+.1)/.25));if(a=Math.max(a,r*d*d*(3-2*d)),!n)break}}return a}function ry(){let t=0,o=0,a=!1;return(n,r,i,s)=>{if(n)return a=!0,t=o=0,i;let d=i-r;if(a&&(a=!1,t=d>0&&d<.6?d:0,o=0,t))return i-t;if(!(t>.001))return t=0,i;let h=o+6*t,x=Math.exp(-6*s),l=(t+h*s)*x;return o=(o-6*h*s)*x,t=Math.max(0,Math.min(l,d)),i-t}}var av={go:7.2,stop:10};function nv({camera:e,controls:t,canvas:o,hud:a,stickEl:n,collideCamera:r,brake:i=()=>{},fov0:s,touchFirst:d,onHeroKey:h,groundY:x=null,locked:l=()=>!1}){let v=a,f=0,c={on:!0,vel:new K,goal:new K,yaw:0,pitch:0,roll:0,lookX:0,lookY:0,drag:!1,lastX:0,lastY:0,fov0:s,push:{f:0,r:0}};function b(){let W=new K;e.getWorldDirection(W),c.pitch=Math.asin(Mo.clamp(W.y,-1,1)),c.yaw=Math.atan2(-W.x,-W.z),c.roll=0,c.vel.set(0,0,0),c.goal.set(0,0,0),c.lookX=c.lookY=0}let g={f:0,r:0},E=!1;function p(){document.body.classList.contains("touch")||(document.body.classList.add("touch"),E=!0,v.setAttribute("aria-label","Drag to look around. Use the stick to move."),ty(document.getElementById?.("turn"),globalThis.matchMedia?.("(orientation: landscape)")))}let S=W=>{W.pointerId===c.dragId&&(c.drag=!1,document.body.classList.remove("dragging"))};o.addEventListener("pointerdown",W=>{if(!(l()||!c.on||W.button>1)&&(W.pointerType==="touch"&&p(),!c.drag)){c.drag=!0,c.dragId=W.pointerId,c.lastX=W.clientX,c.lastY=W.clientY,document.body.classList.add("dragging");try{o.setPointerCapture(W.pointerId)}catch{}}}),addEventListener("pointermove",W=>{if(l()||!c.on||!c.drag||W.pointerId!==c.dragId)return;let P=W.pointerType==="touch"?.003:.0016,F=U=>Math.max(-150,Math.min(150,U));c.lookX-=F(W.clientX-c.lastX)*P,c.lookY-=F(W.clientY-c.lastY)*P,c.lastX=W.clientX,c.lastY=W.clientY}),addEventListener("pointerup",S),addEventListener("pointercancel",S),o.addEventListener("lostpointercapture",S),o.addEventListener("contextmenu",W=>{W.preventDefault(),c.drag&&S({pointerId:c.dragId})});let w=n.querySelector(".knob"),m={id:-1,cx:0,cy:0,R:40};function y(W){let P=W.clientX-m.cx,F=W.clientY-m.cy,U=Math.hypot(P,F),$=Math.min(U/m.R,1),G=U>0?P/U:0,H=U>0?F/U:0,B=$<.12?0:($-.12)/.88;g.r=G*B,g.f=-H*B,w.style.transform=`translate(${(G*$*m.R).toFixed(1)}px, ${(H*$*m.R).toFixed(1)}px)`}function k(W){W&&W.pointerId!==m.id||(m.id=-1,g.f=g.r=0,n.classList.remove("live"),w.style.transform="")}n.addEventListener("pointerdown",W=>{if(l()||m.id>=0)return;p();let P=n.getBoundingClientRect();m.cx=P.left+P.width/2,m.cy=P.top+P.height/2,m.id=W.pointerId,n.classList.add("live");try{n.setPointerCapture(W.pointerId)}catch{}y(W),W.preventDefault()}),n.addEventListener("pointermove",W=>{W.pointerId===m.id&&y(W)}),n.addEventListener("pointerup",k),n.addEventListener("pointercancel",k),n.addEventListener("lostpointercapture",k),d&&p();let _=ry();function M(W){if(l())return;let F=W>0&&Math.abs(c.lookX)+Math.abs(c.lookY)<1e-7&&!O()?1:1-Math.exp(-W*14),U=c.lookX*F,$=c.lookY*F;c.lookX-=U,c.lookY-=$,c.yaw+=U,c.pitch=Mo.clamp(c.pitch+$,-1.25,1.25);let G=c.yaw,H=c.pitch,B=Math.cos(H);c.push.f=(L.w?1:0)-(L.s?1:0)+g.f,c.push.r=(L.d?1:0)-(L.a?1:0)+g.r;let I=c.ground,Z=I&&I.update(e.position,W),ae=!!(Z&&Z.walk),ee=ae?R.set(-Math.sin(G),0,-Math.cos(G)):R.set(-Math.sin(G)*B,Math.sin(H),-Math.cos(G)*B),te=A.set(Math.cos(G),0,-Math.sin(G)),j=D.set(0,0,0);L.w&&j.add(ee),L.s&&j.sub(ee),L.d&&j.add(te),L.a&&j.sub(te),(g.f||g.r)&&j.addScaledVector(ee,g.f).addScaledVector(te,g.r);let J=j.lengthSq()>0,ne=x?Math.max(0,x(e.position.x,e.position.z)):0,Q=x?ny(x,e.position.x,e.position.z)*(1-Math.min(1,Math.max(0,(e.position.y-ne-6)/14))):0,re=Z?Z.speed:18,oe=re+(Math.min(re,9)-re)*Q;if(J){let xe=j.length();j.multiplyScalar(oe*Math.min(xe,1)/xe)}let Y=J?av.go:av.stop;J&&(f+=W,f>=.65&&v.classList.add("used"));let se=!I?.guiding;if(c.goal.lerp(j,1-Math.exp(-W*Y)),se&&i(c.goal,ae,1/0),c.vel.lerp(c.goal,1-Math.exp(-W*Y)),se&&i(c.vel,ae,W),!J&&c.vel.lengthSq()<1e-4&&c.goal.lengthSq()<1e-4&&(c.vel.set(0,0,0),c.goal.set(0,0,0)),e.position.addScaledVector(c.vel,W),ae)I.constrain(e.position,c.vel,W);else{e.position.y<1.2&&(e.position.y=1.2,c.vel.y<0&&(c.vel.y=0));let xe=e.position.x-14.5,ue=e.position.z,X=Math.hypot(xe,ue);X>300&&(e.position.x=14.5+xe*300/X,e.position.z=ue*300/X)}c.roll=0,e.rotation.set(H,G,0,"YXZ");let pe=e.position.y;I?.guiding||r(c.vel,ae,W),e.position.y=_(ae,pe,e.position.y,W),t.target.copy(e.position).addScaledVector(ee,60)}let z=new Set(["w","a","s","d"]);function u(W){return W instanceof Element&&!!W.closest('input, select, textarea, [contenteditable="true"]')}addEventListener("keydown",W=>{if(l()||W.repeat||W.isComposing||W.metaKey||W.ctrlKey||W.altKey||u(W.target))return;let P=W.key.toLowerCase();if(P==="h"){c.ground?.guiding||h();return}z.has(P)&&(L[P]=!0,v.querySelector(`[data-key="${P}"]`).classList.add("held"),W.preventDefault())}),addEventListener("keyup",W=>{let P=W.key.toLowerCase();z.has(P)&&(L[P]=!1,v.querySelector(`[data-key="${P}"]`).classList.remove("held"))});let L={w:!1,a:!1,s:!1,d:!1};function T(){for(let W in L)L[W]=!1;v.querySelectorAll(".held").forEach(W=>W.classList.remove("held")),c.drag=!1,document.body.classList.remove("dragging"),c.lookX=c.lookY=0,c.vel.set(0,0,0),c.goal.set(0,0,0),k()}addEventListener("blur",T),addEventListener("focusin",W=>{u(W.target)&&T()}),addEventListener("visibilitychange",()=>{document.hidden&&T()});let R=new K,A=new K,D=new K;function N(W){if(l()||!(L.w||L.a||L.s||L.d)||(e.getWorldDirection(R),R.y=0,R.lengthSq()<1e-6))return;R.normalize(),A.set(-R.z,0,R.x);let P=Math.max(t.getDistance(),8)*.2*W;D.set(0,0,0),L.w&&D.addScaledVector(R,P),L.s&&D.addScaledVector(R,-P),L.d&&D.addScaledVector(A,P),L.a&&D.addScaledVector(A,-P),e.position.add(D),t.target.add(D);let F=t.target.x-14.5,U=t.target.z,$=Math.hypot(F,U);if($>260){let G=260/$,H=new K(F*(G-1),0,U*(G-1));t.target.add(H),e.position.add(H)}}function O(){return L.w||L.a||L.s||L.d||!!(g.f||g.r)||c.drag||c.vel.lengthSq()>1e-4||c.goal.lengthSq()>1e-4||Math.abs(c.lookX)+Math.abs(c.lookY)>1e-4}return{FLY:c,MOVE:g,KEYS:L,syncFromCamera:b,fly:M,walk:N,releaseMovement:T,enableTouch:p,active:O,get touchActive(){return E}}}function rv({renderer:e,q:t,touchFirst:o,dev:a,knobs:n,mirrorTarget:r,onDprChange:i,light:s=!1,hooks:d={}}){let h=o||t.get("tier")==="phone"||s;h&&(n.shadow=2048),a&&t.get("shadow")&&(n.shadow=+t.get("shadow"));let x=A=>Math.min(A,s?1:h?1.5:2),l=x(devicePixelRatio),v=()=>t.get("dpr")?Math.max(.5,Math.min(+t.get("dpr")||l,l)):l,f=v(),c=h?2e6:42e5,b=A=>{let D=innerWidth*innerHeight*A*A;return D>c?A*Math.sqrt(c/D):A},g={on:!t.has("capture")&&t.get("tier")!=="full"&&!t.get("dpr"),readyAt:0,t0:performance.now(),dts:[],span:0,period:1/0,late:0,calm:0,lastDown:0,lastStepUp:0,step:0,applied:[],undo:[],ups:[],ladder:h?[{dpr:1.25},{dpr:1},{kuwHalf:!0},{shadow:1024},{shadowHold:!0}]:[{dpr:1.5},{dpr:1.25},{mirror:256},{shadow:2048},{shadow:1024},{mirrorHalf:!0},{samples:0},{bladeNear:.5},{dpr:1}]},E=1/0;function p(){e.setDrawingBufferSize(innerWidth,innerHeight,b(f)),i()}function S(A){f=A,p()}let w,m=!1;function y(){clearTimeout(w),m=!1,w=setTimeout(()=>{m=innerWidth>0&&innerHeight>0},100)}function k(){return m?(m=!1,p(),!0):!1}function _(){typeof matchMedia=="function"&&matchMedia(`(resolution: ${devicePixelRatio}dppx)`).addEventListener("change",()=>{l=x(devicePixelRatio),f=Math.min(v(),E),y(),_()},{once:!0})}_();function M(A){let D=[];if(A.dpr!==void 0){if(A.dpr>=f)return null;let N=E;E=A.dpr,S(Math.min(f,E)),D.push(()=>{E=N,S(Math.min(v(),E))})}if(A.mirror){let N=r();if(!N)return null;let O=N.width;N.setSize(A.mirror,A.mirror),D.push(()=>N.setSize(O,O))}if(A.shadow){let N=n.shadow;n.shadow=Math.min(n.shadow||4096,A.shadow),D.push(()=>{n.shadow=N})}if(A.mirrorHalf){let N=n.mirrorHalf;n.mirrorHalf=!0,D.push(()=>{n.mirrorHalf=N})}if(A.shadowHold){let N=n.shadowHold;n.shadowHold=!0,D.push(()=>{n.shadowHold=N})}if(A.kuwHalf&&d.kuwHalf){let N=d.kuwHalf(!0);D.push(()=>d.kuwHalf(N))}if(A.samples!==void 0&&d.samples){let N=d.samples(A.samples);D.push(()=>d.samples(N))}if(A.bladeNear!==void 0&&d.bladeNear){let N=d.bladeNear(A.bladeNear);D.push(()=>d.bladeNear(N))}return g.applied.push(A),console.info("tier: "+JSON.stringify(A)+" (late frames)"),()=>{for(let N of D)N();g.applied.splice(g.applied.lastIndexOf(A),1),console.info("tier: back from "+JSON.stringify(A))}}let z=2e3,u=1e4;function L(A){return A.sort((D,N)=>D-N),A[Math.floor(A.length*.1)]}if(g.on&&typeof requestAnimationFrame=="function"){let A=[],D=0,N=performance.now(),O=W=>{let P=W-N;N=W,P>0&&P<200&&(A.push(P),D+=P),D>=z&&A.length>=30&&(g.period=Math.min(g.period,L(A)),A.length=0,D=0),!g.readyAt&&performance.now()-g.t0<6e4&&requestAnimationFrame(O)};requestAnimationFrame(W=>{N=W,requestAnimationFrame(O)})}function T(A,D,N=20){if(A>=200||(g.dts.push(A),g.span+=A,g.span<z||g.dts.length<30))return;let O=g.dts;g.dts=[],g.span=0,g.period=Math.min(g.period,L(O));let W=Math.max(1.5*g.period,N),P=0;for(let U of O)U>W&&P++;if(g.late=P/O.length,g.late>.2){if(g.calm=0,D-g.lastDown<4e3&&g.lastStepUp<g.lastDown)return;for(;g.step<g.ladder.length;){let U=g.step++,$=M(g.ladder[U]);if($){g.undo.push({i:U,undo:$}),g.lastDown=D;break}}return}g.calm=g.late<.02?g.calm+z:0;let F=g.undo[g.undo.length-1];g.calm<u||!F||(g.ups[F.i]||0)>=2||(g.undo.pop(),F.undo(),g.step=F.i,g.ups[F.i]=(g.ups[F.i]||0)+1,g.calm=0,g.lastStepUp=D)}return{memory:h,light:s,TIER:g,get dpr(){return f},fitDpr:b,applyDpr:S,tierApply:M,tierStep:T,wholeLadder:()=>{for(let A of g.ladder)M(A);g.step=g.ladder.length},requestResize:y,resizeForFrame:k,get resizePending(){return m}}}function Ic(e,t){let o=e.capabilities.getMaxAnisotropy();e.capabilities.getMaxAnisotropy=()=>Math.min(t,o)}function sv(e){let o=new Uint8Array(131072),a=30263;function n(l,v){let f=new Float32Array(l*v);for(let c=0;c<f.length;c++)a=Math.imul(a,1664525)+1013904223>>>0,f[c]=a/4294967296-.5;return(c,b)=>{let g=c*l/256,E=b*v/256,p=Math.floor(g),S=Math.floor(E),w=g-p,m=E-S,y=k=>f[k*l+p]*(1-w)+f[k*l+(p+1)%l]*w;return y(S)*(1-m)+y((S+1)%v)*m}}let r=n(256,256),i=n(108,132),s=n(36,95),d=n(21,18),h=l=>Math.min(255,Math.max(0,Math.round(127.5+255*l)));for(let l=0;l<256;l++)for(let v=0;v<256;v++){let f=2*(l*256+v),c=s(v,l);o[f]=h(.54*r(v,l)+.67*i(v,l)+.38*c),o[f+1]=h(1.08*d(v,l)+.46*c)}let x=new e.DataTexture(o,256,256,e.RGFormat);return x.wrapS=x.wrapT=e.RepeatWrapping,x.minFilter=x.magFilter=e.LinearFilter,x.needsUpdate=!0,x}var qc=8,Gc=12,sy=2;function iy(e,t,o=0,a=0,n=t){return e?Math.min(t,Math.ceil(t*(1-e/Gc))+1+Math.ceil((o*1.3+a/4)*n)):t}var Uc=(e,t=0)=>e+sy+2+t;function iv(e,t){let o=!!e.createQuery,a=e.ANY_SAMPLES_PASSED,n=new Tt({name:"skyline",depthTest:!1,depthWrite:!1,colorWrite:!1,uniforms:t,vertexShader:"void main(){ gl_Position = vec4(position.xy, 0.0, 1.0); }",fragmentShader:`precision highp float; uniform sampler2D tDepth; uniform float uNear, uFar;
      void main(){ float dz = texelFetch(tDepth, ivec2(gl_FragCoord.xy), 0).r; if (uNear*uFar/(uFar-dz*(uFar-uNear)) >= 2100.) discard; gl_FragColor = vec4(1.0); }`}),r=new Fo,i=[],s=new Ae,d=new Ae,h=new K,x=new K,l=new Ut,v=new Ut,f=new K,c=0,b=0,g=!1,E=!1,p=new Ae,S=new Ae;for(let w=0;o&&w<qc;w++){let m=new Le(new Co(2,2/Gc).translate(0,1-(2*w+1)/Gc,0),n);m.frustumCulled=!1,m.renderOrder=w,m.onBeforeRender=()=>{e.beginQuery(a,i[w]||=e.createQuery())},m.onAfterRender=()=>e.endQuery(a),r.add(m)}return{scene:r,get clear(){return c},line(w,m){if(!o)return m;if(g&&e.getQueryParameter(i[qc-1],e.QUERY_RESULT_AVAILABLE)){for(g=!1,c=0;!E&&c<qc&&!e.getQueryParameter(i[c],e.QUERY_RESULT);)c++;s.copy(p),d.copy(S),b=c?4:20}if(!c)return m;s.decompose(h,l,f),w.matrixWorld.decompose(x,v,f);let y=l.angleTo(v),k=h.distanceTo(x),_=.5*m*Math.abs(w.projectionMatrix.elements[5]);return y>.2||k>2||!d.equals(w.projectionMatrix)?(c=0,E=g,b=Math.min(b,4),m):iy(c,m,y,k,_)},ask(w){return!o||g||e.isContextLost()||b-- >0?!1:(g=!0,E=!1,p.copy(w.matrixWorld),S.copy(w.projectionMatrix),!0)}}}function lv({renderer:e,samples:t,halfKuwahara:o=!1,lean:a=!1}){let n=new ba(2,2,{minFilter:co,magFilter:co,colorSpace:Po,samples:t});n.depthTexture=new Ys(2,2),n.depthTexture.type=$f;let r=new Fo,i=new t1(-1,1,1,-1,0,1),s=new Tt({defines:{FAST:1,CEL:0},uniforms:{tPaper:{value:sv(He)},tDiffuse:{value:n.texture},tDepth:{value:n.depthTexture},tBox:{value:null},uRes:{value:new Me(2,2)},uRadius:{value:4},uGrain:{value:.04},uMix:{value:.12},uEdge:{value:.35},uSat:{value:1.1},uCel:{value:0},uSepia:{value:.1},uTime:{value:0},uNear:{value:.5},uFar:{value:6e3}},vertexShader:`varying vec2 vUv;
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
      }`});r.add(new Le(new Co(2,2),s));let d=new Tt({defines:{FAST:0,CEL:0},uniforms:s.uniforms,vertexShader:s.vertexShader,fragmentShader:s.fragmentShader}),h=new Fo;h.add(new Le(new Co(2,2),d));let x=iv(e.getContext(),{tDepth:s.uniforms.tDepth,uNear:s.uniforms.uNear,uFar:s.uniforms.uFar}),l=0;function v(G,H,B){let I=e.autoClear;G.scissorTest=!1,e.setRenderTarget(G),e.clear(),G.scissor.set(0,0,G.width,Math.min(B,G.height)),G.scissorTest=!0,e.setRenderTarget(G),e.autoClear=!1,e.render(H,i),e.autoClear=I,G.scissorTest=!1}let f=o,c=a,b,g,E=()=>c&&!f;function p(){let G=f?co:Wo,H={type:ia,minFilter:G,magFilter:G,depthBuffer:!1,generateMipmaps:!1};if(b?.dispose(),g?.dispose(),E()){let B={type:sa,colorSpace:Po,depthBuffer:!1,generateMipmaps:!1},I=Z=>new ba(2,2,{...B,minFilter:Z,magFilter:Z});b=I(co),g=I(Wo)}else b=new ba(2,2,{...H,minFilter:Wo,magFilter:Wo}),g=new ba(2,2,H);for(let B of[s,S,w])!!B.defines.LEAN!==E()&&(E()?B.defines.LEAN=1:delete B.defines.LEAN,B.needsUpdate=!0)}let S=new Tt({glslVersion:Ir,defines:{LEAN_VAR:"1.20"},uniforms:{tA:{value:null},uStep:{value:new Me}},vertexShader:`varying vec2 vUv;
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
      }`}),w=new Tt({glslVersion:Ir,defines:{LEAN_VAR:"1.20"},uniforms:{tA:{value:null},uStep:{value:new Me}},vertexShader:S.vertexShader,fragmentShader:`precision highp float;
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
      }`});p();let m=new Fo,y=new Fo;m.add(new Le(new Co(2,2),S)),y.add(new Le(new Co(2,2),w));let k=(()=>{let G=e.getContext();return!!(G.getExtension("EXT_color_buffer_float")||G.getExtension("EXT_color_buffer_half_float"))})();k||console.warn("post: no float colour buffers - Kuwahara keeps the 100-tap loop");function _(){let G=e.getPixelRatio(),H=Math.floor(innerWidth*G),B=Math.floor(innerHeight*G);n.setSize(H,B);let I=f?.5:1;b.setSize(Math.ceil(H*I),Math.ceil(B*I)),g.setSize(b.width,b.height),s.uniforms.tDepth.value=n.depthTexture,s.uniforms.uRes.value.set(H,B)}_();let M=null,z=G=>{M=G},u=null,L=G=>{u=G},T=[],R=G=>{T.push(G)};function A(G,H,B){D(G,H,B),u?.(n,H);for(let I of T)I(n,H)}function D(G,H,B){s.uniforms.uNear.value=H.near,s.uniforms.uFar.value=H.far,e.setRenderTarget(n),e.render(G,H);let I=M?M(n,H):n.texture;s.uniforms.tDiffuse.value=I;let Z=k&&!B.kuwLoop&&s.uniforms.uRadius.value===4&&s.uniforms.uMix.value>.001,ae=s.uniforms.uCel.value>.001?1:0,ee=Z&&!f&&!ae&&B.skyline!==!1,te=ee?x.line(H,n.height):n.height,j=l===2?te:n.height,J=j<n.height;if(A.line=j/n.height,Z){let Y=S.uniforms;Y.tA.value=I,Y.uStep.value.set(1/n.width,0),J?v(b,m,Uc(j,3)):(e.setRenderTarget(b),e.render(m,i)),w.uniforms.tA.value=b.texture,w.uniforms.uStep.value.set(0,1/b.height),J?v(g,y,Uc(j)):(e.setRenderTarget(g),e.render(y,i)),s.uniforms.tBox.value=g.texture}let ne=s.defines;(ne.FAST!==+Z||ne.CEL!==ae)&&(ne.FAST=+Z,ne.CEL=ae,s.needsUpdate=!0),e.setRenderTarget(null),te<n.height&&!l&&(l=1,e.compileAsync(h,i).then(()=>{l=2},()=>{}));let Q=ee&&x.ask(H);if(!J&&!Q)return e.render(r,i);let re=e.autoClear,oe=e.getPixelRatio();e.clear(),e.autoClear=!1,Q&&e.render(x.scene,i),J&&(e.setScissorTest(!0),e.setScissor(0,0,n.width,(j+.5)/oe)),e.render(r,i),J&&(e.setScissor(0,(j+.5)/oe,n.width,n.height),e.render(h,i),e.setScissorTest(!1)),e.autoClear=re}async function N(G,H,B=null,I=[]){let Z=e.getRenderTarget(),ae=G.fog;try{e.setRenderTarget(n);let ee=B?e.compileAsync(O(B),H,G):e.compileAsync(G,H),te=null;try{G.fog=null,te=I.length&&e.compileAsync(O(I),H,G)}finally{G.fog=ae}let j=k&&Promise.all([m,y].map(ne=>e.compileAsync(ne,i)));e.setRenderTarget(null),s.defines.FAST=+k;let J=e.compileAsync(r,i);await Promise.all([ee,te,j,J])}finally{e.setRenderTarget(Z)}}let O=G=>({traverse:H=>G.forEach(H),traverseVisible(){}});function W(G,H,B){let I=e.getRenderTarget();try{e.setRenderTarget(n),e.compile(O([G]),B,H)}finally{e.setRenderTarget(I)}}function P(G){n.samples!==G&&(n.samples=G,n.dispose())}function F(G){f!==!!G&&(f=!!G,p(),_())}function U(G){c!==!!G&&(c=!!G,p(),_())}return{material:s,skyline:x,resize:_,render:A,setDay:z,setOver:L,addOver:R,prepare:N,prepareOne:W,targets:()=>[{name:"painterly "+n.samples+"x",w:n.width,h:n.height,bpp:8*(n.samples+1)},{name:"kuwahara",w:b.width,h:b.height,bpp:E()?8:16}],setSamples:P,setKuwaharaHalf:F,setLean:U,get kuwaharaHalf(){return f},get samples(){return n.samples},get target(){return n}}}function M0(e,t,o){let a=Math.max(0,Math.min(1,(o-e)/(t-e)));return a*a*(3-2*a)}function cv(e,t){let o=e?.uniforms?.uGroundBox?.value;if(!o)return 0;let a=Math.max(o.x-t.x,0,t.x-o.x-o.z),n=Math.max(o.y-t.z,0,t.z-o.y-o.w),r=Math.hypot(a,n);return r<=8?1:1-M0(8,32,r)*(1-M0(.06,.16,(t.y-.02)/r))}function fv(e,t,o,a){let n=e?.tex?.image,r=e?.uniforms?.uGroundBox?.value;if(!n?.data||!r||t.y>10||t.y<.5)return o;let{width:i,height:s,data:d}=n,h=(t.x-r.x)*i/r.z-1,x=(t.z-r.y)*s/r.w-1;if(!(h>=-.5&&x>=-.5&&h<i-1&&x<s-1))return o;let l=Math.max(0,h),v=Math.max(0,x),f=Math.floor(l),c=Math.floor(v),b=l-f,g=v-c,E=4*(f+c*i)+3,p=E+4*i,S=d[E]+(d[E+4]-d[E])*b,w=d[p]+(d[p+4]-d[p])*b,m=8-(S+(w-S)*g)*(16/255),y=M0(2.9,6.3,m)*(1-M0(5.5,10,t.y));return o+(Math.min(a?.085:.13,o)-o)*y}var ks=class e extends Le{constructor(t,o={}){super(t),this.isReflector=!0,this.type="Reflector",this.camera=new Ks;let a=this,n=o.color!==void 0?new fo(o.color):new fo(8355711),r=o.textureWidth||512,i=o.textureHeight||512,s=o.clipBias||0,d=o.shader||e.ReflectorShader,h=o.multisample!==void 0?o.multisample:4,x=new e1,l=new K,v=new K,f=new K,c=new Ae,b=new K(0,0,-1),g=new ot,E=new K,p=new K,S=new ot,w=new Ae,m=new Ae,y=this.camera,k=new ba(r,i,{samples:h,type:ia}),_=new Ae;this.projectionInverse=_,o.soft&&(k.texture.generateMipmaps=!0,k.texture.minFilter=jn,k.depthTexture=new Ys(r,i));let M=new Tt({name:d.name!==void 0?d.name:"unspecified",uniforms:Qf.clone(d.uniforms),fragmentShader:d.fragmentShader,vertexShader:d.vertexShader});M.uniforms.tDiffuse.value=k.texture,M.uniforms.color.value=n,M.uniforms.textureMatrix.value=w,this.material=M,this.onBeforeRender=function(z,u,L){if(a.holdAll&&!a.holdDirection||(v.setFromMatrixPosition(a.matrixWorld),f.setFromMatrixPosition(L.matrixWorld),c.extractRotation(a.matrixWorld),l.set(0,0,1),l.applyMatrix4(c),E.subVectors(v,f),E.dot(l)>0))return;if(E.reflect(l).negate(),E.add(v),c.extractRotation(L.matrixWorld),b.set(0,0,-1),b.applyMatrix4(c),b.add(f),p.subVectors(v,b),p.reflect(l).negate(),p.add(v),y.position.copy(E),a.holdAll){y.updateMatrixWorld(),w.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),w.multiply(m),w.multiply(y.matrixWorldInverse),w.multiply(a.matrixWorld);return}if(y.up.set(0,1,0),y.up.applyMatrix4(c),y.up.reflect(l),y.lookAt(p),y.far=L.far,y.updateMatrixWorld(),y.projectionMatrix.copy(L.projectionMatrix),y.projectionMatrix.elements[8]*=-1,a.margin>1){let O=y.projectionMatrix.elements,W=a.margin;O[0]/=W,O[5]/=W,O[8]/=W,O[9]/=W}{let O=y.projectionMatrix.elements,W=O[14]/(O[10]-1),P=6e4;O[10]=-(P+W)/(P-W),O[14]=-2*P*W/(P-W)}m.copy(y.projectionMatrix),w.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),w.multiply(y.projectionMatrix),w.multiply(y.matrixWorldInverse),w.multiply(a.matrixWorld),x.setFromNormalAndCoplanarPoint(l,v),x.applyMatrix4(y.matrixWorldInverse),g.set(x.normal.x,x.normal.y,x.normal.z,x.constant);let T=y.projectionMatrix;if(S.x=(Math.sign(g.x)+T.elements[8])/T.elements[0],S.y=(Math.sign(g.y)+T.elements[9])/T.elements[5],S.z=-1,S.w=(1+T.elements[10])/T.elements[14],g.multiplyScalar(2/g.dot(S)),T.elements[2]=g.x,T.elements[6]=g.y,T.elements[10]=g.z+1-s,T.elements[14]=g.w,a.holdTexture)return;_.copy(T).invert(),a.visible=!1;let R=z.getRenderTarget(),A=z.xr.enabled,D=z.shadowMap.autoUpdate;z.xr.enabled=!1,z.shadowMap.autoUpdate=!1,z.setRenderTarget(k),z.state.buffers.depth.setMask(!0),z.autoClear===!1&&z.clear(),z.render(u,y),z.xr.enabled=A,z.shadowMap.autoUpdate=D,z.setRenderTarget(R);let N=L.viewport;N!==void 0&&z.state.viewport(N),a.visible=!0},this.getRenderTarget=function(){return k},this.dispose=function(){k.dispose(),a.material.dispose()}}};ks.ReflectorShader={name:"ReflectorShader",uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null}},vertexShader:`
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

		}`};function uv(e){let t=null,o=!1,a=!1,n=!1,r=0,i=e.ANY_SAMPLES_PASSED_CONSERVATIVE;return{update(s){return s||(a=n=!1,r=0),t&&!o&&e.getQueryParameter(t,e.QUERY_RESULT_AVAILABLE)&&(n=a&&!e.getQueryParameter(t,e.QUERY_RESULT),e.deleteQuery(t),t=null),n},begin(s){t||s<r||!e.createQuery||e.isContextLost()||(t=e.createQuery(),t&&(a=o=!0,e.beginQuery(i,t),r=s+(n?75:240)))},end(){o&&(e.endQuery(i),o=!1)}}}function mv(e,t,o,a,n=!1){return e&&o>=0&&o<(t?330:n?125:a?63:32)}function dv({renderer:e,camera:t,scene:o,memoryTier:a,time:n,shadow:r,boatWaterline:i,sun:s,dev:d=[],ground:h=null,seen:x=null,mirror:{MIRROR:l,MIRROR_KEEP:v,LOD:f,knobs:c,applyBladeLod:b,skip:g=[],leaf:E=null,holdFrame:p=null,lods:S=null}}){let w=new ks(new l1(2620,72),{clipBias:0,textureWidth:512,textureHeight:512,color:16777215,soft:!0,multisample:a&&!(typeof location<"u"&&/[?&]mmsaa=4/.test(location.search))?0:4});w.margin=a?1.12:1;{let N=e.getContext();!N.getExtension("EXT_color_buffer_float")&&!N.getExtension("EXT_color_buffer_half_float")&&(w.getRenderTarget().texture.type=sa)}w.rotation.x=-Math.PI/2,w.position.set(14.5,.02,0);let m=w.material;m.uniforms.uSwell={value:new ot};let y=w.userData.swell=om(m.uniforms.uSwell.value);m.uniforms.uTime=n,m.uniforms.uAway={value:0},m.uniforms.uClean={value:1},Object.assign(m.uniforms,{uShMatrix:r.matrix,uShMap:r.map,uShNear:r.near,uShSize:r.size,uShOn:r.on,uShLite:r.lite}),m.uniforms.uBoatPointCount={value:0},m.uniforms.uBoatPlanes={value:Array.from({length:32},()=>new K)},m.uniforms.uBoatCenter={value:new Me},i.then(N=>{ly(N).forEach((O,W)=>m.uniforms.uBoatPlanes.value[W].set(...O)),m.uniforms.uBoatCenter.value.set(...N.center),m.uniforms.uBoatPointCount.value=N.polygon.length}).catch(N=>console.error(N));let k=w.getRenderTarget();w.userData.mirror={width:512,setSize(N){this.width=N,this.shape()},shape(){let N=a?Math.sqrt(Mo.clamp(t.aspect,.4,2.5)):1,O=4*Math.round(this.width*N/4),W=4*Math.round(this.width/N/4);(O!==k.width||W!==k.height)&&k.setSize(O,W)}};let _=uv(e.getContext()),M=-1/0;Object.assign(m.uniforms,{tMirrorDepth:{value:k.depthTexture},uMirrorProjInv:{value:w.projectionInverse},uMirrorRad:{value:new Me(1,1)},uMirrorSize:{value:new Me(k.width,k.height)},uSoft:{value:new Me(.008,1)}}),m.uniforms.uSun=s,m.uniforms.uGlitter={value:new ot(.1,1.05,.14,.78)},Object.assign(m.uniforms,{uBoatAxis:Je.axis,uBoatHeave:Je.heave,uBoatRoll:Je.roll,uBoatPitch:Je.pitch}),m.uniforms.uCamF={value:new Me(0,-1)},m.uniforms.uVfov={value:Mo.degToRad(t.fov)},m.uniforms.uCamPitch={value:0},h&&Object.assign(m.uniforms,h.uniforms,{uBedTile:Jn.bed}),a&&(m.defines=Object.assign(m.defines||{},{CHEAP_WATER:""}));for(let N of d)m.defines=Object.assign(m.defines||{},{["WDEV_"+N.toUpperCase()]:""});w.updateMatrixWorld(!0),m.uniforms.uSeaWorldInverse={value:w.matrixWorld.clone().invert()},m.polygonOffset=!1,h&&(m.blending=Ff,m.blendSrcAlpha=If,m.blendDstAlpha=qf),m.vertexShader=`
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
      radius+=vec2(1.52/${(2*It.half).toFixed(1)})+1.1/max(vec2(1.),uShSize);
      vWaterShadow=vec4(max(vec2(0.),centre-radius),min(vec2(1.),centre+radius));`:"vWaterShadow=vec4(0.,0.,1.,1.);"}
      gl_Position = projectionMatrix * viewMatrix * wp;
    }`,m.fragmentShader=`
    ${ro}
    ${h?`#define WATER_GROUND
`+Ea+I1:""}
    ${qm}
    ${tu}
    uniform sampler2D tDiffuse;
    uniform sampler2D tMirrorDepth;
    uniform mat4 uShMatrix;
    ${ms}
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
    ${am}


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
          const float BOX = ${(2*It.half).toFixed(1)};
          float byPier = 1. - smoothstep(3.4, 4.6, length(vWorld.xz-pierCentre));
          float rM = mix(mix(0.06, 1.3, smoothstep(0.4, 9.0, shoreM)), .035, byPier);
          vec2 bend = (vec2(vnoise(vWorld.xz * 0.8 + uTime * 0.30), vnoise(vWorld.zx * 0.8 - uTime * 0.26 + 5.1)) - 0.5) * (0.24 / BOX) * (1. - byPier);
          if (byPier > 0.) bend += byPier*(.045/BOX)*vec2(sin(vWorld.x*9.7 + 2.1*sin(vWorld.z*6.1)), sin(vWorld.z*11.3 + 1.9*sin(vWorld.x*7.3)));
          vec2 stray = shadeWander(vWorld.xz)*(1. - byPier); bend += stray.x * uShMatrix[0].xy + stray.y * uShMatrix[2].xy;


          float far_ = 0.; if (uShLite < .5) {
            const float R_ = ${(1.5/(2*It.half)).toFixed(5)}; float wsum_ = 0.;
            for (int j = 0; j < 17; j++) { float ring_ = j == 0 ? 0. : j < 9 ? 1. : 2.4, an_ = float(j)*.785398 + (j < 9 ? 0. : .3927), w_ = j == 0 ? 1. : j < 9 ? .8 : .5;
              float zb = sceneDepth(c.xy + bend + R_*ring_*vec2(cos(an_), sin(an_))); float d_ = (c.z - zb)*${(It.far-It.near).toFixed(1)}; w_ *= smoothstep(.1, .4, d_); far_ += w_*min(d_, 60.); wsum_ += w_; }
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

        if (moored > .9) { vec2 q_ = pierFrame(fromPier); bool leg_ = abs(q_.x) > 1.26; vec2 s_ = vec2(q_.x < 0. ? -1. : 1., q_.y < 0. ? -1. : 1.), f_ = q_ - s_*(leg_ ? vec2(${qe.end}) : vec2(0., ${qe.middle})), m_ = q_ - vec2(${qe.mooring});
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
    }`;{let N=w.onBeforeRender,O=new Qt,W=new Ae,P=[],F=w.userData.mirrored={seen:!0};w.drawMirror=function(...$){if(c.noMirror)return;let G=c.mirrorHoldMode!=="texture";w.holdAll=u&&G,w.holdDirection=c.mirrorHoldMode==="direction",w.holdTexture=u&&!G,u||w.userData.mirror.shape();let H=()=>{N.apply(this,$);let ae=w.camera.projectionMatrix.elements;m.uniforms.uMirrorRad.value.set(ae[0]/2,ae[5]/2),m.uniforms.uMirrorSize.value.set(k.width,k.height)};if(u){(!w.holdAll||w.holdDirection)&&H();return}L.copy(t.matrixWorld),T.copy(t.projectionMatrix),M=performance.now(),S&&S.mirror(),l.value=1;let B=r.lite.value;B&&c.mirrorPlain!==!1&&(r.lite.value=2);let I=v.value;c.mirrorKeep===void 0&&(v.value=fv(h,t.position,I,a));let Z=c.mirrorKeep===void 0?cv(h,t.position):0;b(t,v.value,f.value>=.5,c.lodRangeOff,!0,Z),E&&E.mirror();for(let ae of g)P.push(ae.visible),ae.visible=!1;try{H()}finally{l.value=0,r.lite.value=B,v.value=I;for(let ae=g.length-1;ae>=0;ae--)g[ae].visible=P.pop();E&&E.main(),S&&S.main(),b(t,1,f.value>=.5,c.lodRangeOff)}};let U=o.onAfterShadows;o.onAfterShadows=function($,G,H){U&&U.apply(this,arguments),!(H!==t||!w.visible)&&(W.multiplyMatrices(H.projectionMatrix,H.matrixWorldInverse),O.setFromProjectionMatrix(W),(!w.frustumCulled||O.intersectsObject(w))&&(!x||(F.seen=x(H)))&&w.drawMirror($,G,H))},w.onBeforeRender=function($,G,H){H===t&&_.begin(performance.now())},w.onAfterRender=function($,G,H){H===t&&_.end()}}w.renderOrder=1,o.add(w);let z=new K,u=!1,L=new Ae,T=new Ae,R=()=>c.mirrorHold!==void 0&&c.mirrorHold!==null?!!c.mirrorHold:(c.mirrorHalf!==void 0?c.mirrorHalf:a)&&!c.mirrorEveryFrame&&!!(p?p():(A++&1)===1),A=0;function D(N,O,W=!1,P=null){let F=P?Math.hypot(N.position.x-P.x,N.position.z-P.z):1/0,U=W?0:Mo.smoothstep(F,3.2,6.4);O.value=w.position.y=.02+U*(J1(m.uniforms.uTime.value)-.02)+y.tick(m.uniforms.uTime.value),w.updateMatrixWorld(),m.uniforms.uSeaWorldInverse.value.copy(w.matrixWorld).invert(),N.updateWorldMatrix(!0,!1);let $=L.equals(N.matrixWorld)&&T.equals(N.projectionMatrix),G=_.update($),H=performance.now()-M;c.mirrorHold!=null||c.mirrorEveryFrame||c.mirrorHalf===!1?u=R()&&(c.mirrorHold!=null||$):u=mv($,G,H,a,R()),!(u&&c.mirrorHoldMode!=="texture")&&(N.getWorldDirection(z),w.material.uniforms.uCamPitch.value=Math.min(Math.max(-z.y,0),1),w.material.uniforms.uVfov.value=Mo.degToRad(N.fov),z.y=0,z.lengthSq()>1e-6&&(z.normalize(),w.material.uniforms.uCamF.value.set(z.x,z.z)))}return{mesh:w,updateCamera:D,swell:y}}function ly({polygon:e,center:t}){return e.map(([o,a],n)=>{let[r,i]=e[(n+1)%e.length],s=Math.hypot(r-o,i-a);if(!s)return[0,0,1];let d=(i-a)/s,h=(o-r)/s;return[d,h,d*(o-t[0])+h*(a-t[1])]})}var k0=.008333333333333333,$c=e=>{let t=Math.sin(e*127.1+37.7)*43758.5453;return t-Math.floor(t)};function hv(e,t,o,a){return{d:[0,0],v:[0,0],a:[0,0],w:2*Math.PI*e,damping:t,drag:o,stiffening:a}}function vv(){return{remainder:0,trunk:hv(.29,.38,.45,1.8),branches:Array.from({length:6},(e,t)=>hv(.38*(.53+.3*$c(t)),.6+.12*$c(t+9),.1444*(.95+.35*$c(t+3)),2.2))}}function pv(e,t,o,a){let n=Math.hypot(...t),r=e.drag*n/(1+n*n/36),i=e.w*e.w*(1+e.stiffening*(e.d[0]**2+e.d[1]**2));for(let s=0;s<2;s++)e.a[s]=r*t[s]-i*e.d[s]-2*e.damping*e.w*e.v[s]-.24*(o?.[s]||0),e.v[s]+=e.a[s]*a,e.d[s]+=e.v[s]*a}function xv(e,t,o,a){if(!(!Number.isFinite(t)||t<=0))for(e.remainder+=Math.min(t,.1);e.remainder+1e-10>=k0;)pv(e.trunk,o,null,k0),e.branches.forEach((n,r)=>pv(n,a[r],e.trunk.a,k0)),e.remainder-=k0}var zs={centers:[[28.627,9.169,-3.422],[29.807,11.739,-3.172],[30.407,10.414,-3.072],[32.167,10.289,-3.572],[31.942,8.319,-2.247],[33.517,13.904,-2.997]],radii:[[2.328,1.654,2.207],[2.25,1.576,1.722],[1.911,1.843,3.371],[1.484,2.013,2.255],[2.527,1.159,1.746],[2.047,2.124,1.406]],right:[1,0,0],depth:[0,0,1]};function gv({wind:e,collide:t}){let o={base:3,height:17,cx:24,cz:3,tmp:new Me,bbox:null,dynamics:vv(),uTrunk:{value:new Me},uBranch:{value:Array.from({length:6},()=>new Me)},uBase:{value:3},uHeight:{value:17},uFlutter:{value:0},uCentre:{value:new Me},uWidth:{value:12},init(i){this.bbox?this.bbox.union(i):this.bbox=i.clone(),i=this.bbox,this.base=i.min.y,this.height=i.max.y-i.min.y,this.cx=(i.min.x+i.max.x)/2,this.cz=(i.min.z+i.max.z)/2,this.uBase.value=this.base,this.uHeight.value=this.height,this.uCentre.value.set(this.cx,this.cz),this.uWidth.value=Math.max(i.max.x-i.min.x,i.max.z-i.min.z),t.trunk&&(t.trunk.top=this.base+.55*this.height)},step(i){let s=e();s.at(this.cx,this.base+this.height*.78,this.cz,this.tmp);let d=this.tmp.toArray();this.uFlutter.value=this.tmp.length();let h=Array.from({length:6},(x,l)=>{let v=l*2.39996323;return s.at(this.cx+Math.cos(v)*this.uWidth.value*.3,this.base+this.height*(.42+l*.095),this.cz+Math.sin(v)*this.uWidth.value*.3,this.tmp),this.tmp.toArray()});xv(this.dynamics,i,d,h),this.uTrunk.value.fromArray(this.dynamics.trunk.d),this.uBranch.value.forEach((x,l)=>x.fromArray(this.dynamics.branches[l].d))}},a={centers:{value:zs.centers.map(i=>new K(i[0],i[1],i[2]))},radii:{value:zs.radii.map(i=>new K(...i))},right:{value:new K(...zs.right)},depth:{value:new K(...zs.depth)}};return{Tree:o,TREE_VOLUME:a,BARK_DECL:`attribute float _girth; attribute vec3 _grain; varying float vGirth;
#define WOOD_REST (_girth > 0. ? _grain : position)
`,BARK_GIRTH:`
 vGirth = _girth > 0. ? _girth : 1.;
`}}function wv({scene:e,oilSun:t,plasterLive:o,visibleSunOn:a,shadow:n,knobs:r}){let i=new yn,s={base:new K(-.84,-.242,-.485).normalize(),light:null,t:.5};{let v=new u1("#ffedd2",.55);v.castShadow=!0,v.shadow.mapSize.set(4096,4096);let f=v.shadow.camera;f.left=-It.half,f.right=It.half,f.top=It.half,f.bottom=-It.half,f.near=It.near,f.far=It.far,v.shadow.bias=-8e-5,v.shadow.normalBias=.055;let c=new Kn;c.position.set(8,2,0),i.add(c),v.target=c,i.add(v),i.add(new f1("#f4f2e8","#aeb492",.45)),s.light=v,d(.5)}function d(v){s.t=v;let f=(v-.5)*Math.PI*.85,c=s.base.clone().applyAxisAngle(new K(0,1,0),f);t.value.copy(c).negate(),s.light.position.copy(c.multiplyScalar(-420)).add(s.light.target.position)}function h(v){o.value=v?1:0,a.value=v?1:0,v?e.add(i):e.remove(i)}function x(){if(!s.light)return;let v=r.shadow||4096;if(v!==s.light.shadow.mapSize.x){s.light.shadow.mapSize.set(v,v),s.light.shadow.map&&(s.light.shadow.map.dispose(),s.light.shadow.map=null);let f=4096/v;s.light.shadow.bias=-8e-5*f,s.light.shadow.normalBias=.055*f}}function l(){s.light&&(s.light.shadow.map&&(n.map.value=s.light.shadow.map.texture,n.matrix.value.copy(s.light.shadow.matrix),n.size.value.copy(s.light.shadow.mapSize)),n.on.value=i.parent===e&&s.light.shadow.map?n.strength??1:0)}return{SUN:s,sunRig:i,placeSun:d,setLiveLight:h,updateShadowMapSize:x,updateShadowUniforms:l}}var fy=18/36;function z0(e){return 2*Math.atan(fy/Math.min(Math.max(e,1),2.4))*180/Math.PI}console.assert(Math.abs(z0(2.4)-23.5366)<.001,"heroFov(2.4) must be the hero lens, 36 mm on 36 mm at 2.4:1");var yv=-.135;function uy(e){let t=Math.min(Math.max((e-2.4)/1.1555555555555554,0),1),o=Math.min(Math.max((e-1)/.6,0),1);return(yv+t*(-.2068-yv))*o}var my=.122;function bv({canvas:e}){let t=new Ks(z0(innerWidth/innerHeight),innerWidth/innerHeight,1.5,6e3),o={shift:my,hold:1};function a(){t.setViewOffset(innerWidth,innerHeight,uy(innerWidth/innerHeight)*innerWidth*o.hold,-o.shift*innerHeight*o.hold,innerWidth,innerHeight)}a();let n=new K(3,4.45,120),r=new K(8,4.45,0);t.position.copy(n);let i=null,s=null,d={target:r.clone(),update(){i?.update()},getDistance:()=>t.position.distanceTo(d.target)};e.style.touchAction="none";let h=()=>s||=import("./OrbitControls-LCSJER3Z.js").then(({OrbitControls:p})=>{let S=new p(t,e);S.target=d.target,S.enableDamping=!0,S.dampingFactor=.06,S.minDistance=6,S.maxDistance=320,S.maxPolarAngle=Math.PI*.495,S.enabled=!x.on,i=S}),x=null,l=()=>{};function v(p){x=p.FLY,l=()=>p.syncFromCamera()}function f(p,S,w,m,y,k){return t.position.set(p,S,w),t.lookAt(m,y,k),l(),{eye:t.position.toArray(),yaw:x.yaw,pitch:x.pitch}}function c(p){if(x.on=p==="fly",x.on)d.update(),l(),i&&(i.enabled=!1);else{let w=new K;t.getWorldDirection(w),d.target.copy(t.position).addScaledVector(w,60),t.rotation.z=0,t.fov=x.fov0,a(),i?(i.enabled=!0,i.update()):h().catch(m=>{s=null,console.error("the orbit camera did not load",m)})}let S=document.getElementById("c-cam");S&&S.value!==p&&(S.value=p)}function b(){i&&(i.enabled=!1),t.position.copy(n),d.target.copy(r),t.up.set(0,1,0),t.lookAt(r),t.rotation.z=0,t.aspect=innerWidth/innerHeight,t.fov=x.fov0=z0(t.aspect),a(),t.updateProjectionMatrix(),x.on=!0,l();let p=document.getElementById("c-cam");p&&(p.value="fly")}let g=1.33;function E(){b(),t.position.lerpVectors(r,n,g),d.target.copy(r)}return{camera:t,controls:d,heroFov:z0,HORIZON:o,applyHorizon:a,HERO_POS:n,HERO_TARGET:r,DEFAULT_PULLBACK:g,LOOKAT:f,setCamMode:c,restoreHero:b,restoreDefault:E,bindFly:v}}var L0=.125,dy=.1,Vc=[.1,.26],Wn=14;function hy(e,t){let o=e.attributes.position,a=new K,n=new Uint8Array(o.count);for(let r=0;r<o.count;r++)a.fromBufferAttribute(o,r).applyMatrix4(t),n[r]=W1.some(([i,s,d,h,x])=>Math.hypot(a.x-i-d*(a.y-x),a.z-s-h*(a.y-x))<.125)?1:0;return r=>{let i=r.array,s=[];for(let d=0;d<i.length;d+=3)n[i[d]]&&n[i[d+1]]&&n[i[d+2]]&&s.push(i[d],i[d+1],i[d+2]);return new ye(new i.constructor(s),1)}}function _v(e){let t,o=new Promise(n=>{t=n}),a={mesh:null,pending:null,worker:null,sim:null,inFlight:!1,clock:0,shown:0,asked:0,newest:0,fresh:!0,pace:1,late:L0,states:new Array(Wn).fill(null),beats:new Float64Array(Wn),back:[],eye:null,who:[0,0,0,0,0],start(){if(a.begun)return;if(a.begun=!0,!e.url||typeof Worker>"u")return void a.onPage();let n;try{n=new Worker(e.url,{type:"module"})}catch(r){return console.warn("no cloth worker, solving on the page",r),void a.onPage()}n.onmessage=({data:r})=>{r.type==="ready"?t(r):a.known(r.beat,new Float32Array(r.data))},n.onerror=r=>{console.warn("the cloth worker failed, solving on the page",r.message||r),a.worker=null,a.inFlight=!1,a.onPage()},n.postMessage({type:"init",dir:e.dir,top:e.top}),a.worker=n},async onPage(){let{createBeats:n}=await Ne(()=>import("./cloth-sim-M63R6NMY.js"),"the washing");a.clock=a.shown=a.asked=a.newest=0,a.states.fill(null),a.sim=n(e,(r,i)=>a.known(r,i)),t(a.sim.sim.shape())},async prepare(n){a.start();let r=await o;return n.updateWorldMatrix(!0,!1),a.hang(n,r)},hang(n,{near:r,far:i,farther:s,lies:d,sewn:h,folds:x,across:l,down:v,first:f}){let c=new Xe,b=f.length/B1,g=new Float32Array(b*3),E=new Float32Array(b*3);c.setAttribute("position",new ye(g,3)),c.setAttribute("normal",new ye(E,3)),c.setAttribute("aCloth",new ye(d,4)),c.setAttribute("aSewn",new ye(h,4)),c.setAttribute("aFold",new ye(x,3,!0)),c.setAttribute("aAcross",new ye(l,3,!0)),c.setAttribute("aDown",new ye(v,3,!0)),c.setIndex(new ye(r,1)),c.boundingSphere=new Oo(new K(wt.mid[0],En(0)-.5,wt.mid[1]),3.7);let p=a.mesh=new Le(c,n.material);return p.name="The washing",p.userData={keepPainted:!0,shadowDynamic:!0,dynamic:!0,lod:{near:c.index,far:new ye(i,1),sun:new ye(s,1),on:"near"}},a.levels=[{error:.0045,from:20,index:p.userData.lod.far}],a.count=b,a.first=f,a.show(f),a.posts=hy(n.geometry,n.matrixWorld),n.geometry.index&&n.geometry.setIndex(a.posts(n.geometry.index)),p},show(n){let r=a.mesh.geometry.attributes.position,i=a.mesh.geometry.attributes.normal,s=r.array,d=i.array;for(let h=0,x=0;x<s.length;h+=6,x+=3)s[x]=n[h],s[x+1]=n[h+1],s[x+2]=n[h+2],d[x]=n[h+3],d[x+1]=n[h+4],d[x+2]=n[h+5];r.needsUpdate=i.needsUpdate=!0},known(n,r){let i=Math.floor(a.shown/Sn)-1;for(let s=0;s<Wn;s++)a.states[s]&&(a.beats[s]<i||s===n%Wn)&&(a.back.push(a.states[s].buffer),a.states[s]=null);a.states[n%Wn]=r,a.beats[n%Wn]=n,a.newest=n,n>=a.asked&&(a.inFlight=!1)},at(n){return n>0?a.states[n%Wn]:a.first},passer(n){let r=a.who,i=a.eye;if(!i||!(n>0))return;let s=i.x-wt.mid[0],d=i.z-wt.mid[1],h=Math.max(0,Math.abs(s*wt.along[0]+d*wt.along[1])-2.6),x=Math.hypot(h,s*wt.across[0]+d*wt.across[1]),l=i.y>En(0)+1.2?0:Math.min(1,Math.max(0,(2.4-x)/.9)),v=Math.min(1,n*6),f=r[4]>.01?(i.x-r[0])/n:0,c=r[4]>.01?(i.z-r[1])/n:0,b=Math.max(1,Math.hypot(f,c)/2.2);r[2]+=(f/b-r[2])*v,r[3]+=(c/b-r[3])*v,r[0]=i.x,r[1]=i.z,r[4]+=(l-r[4])*v,r[4]<.002&&(r[4]=0)},step(n){if(!a.mesh||!(a.worker||a.sim))return;n=Math.min(n,dy),a.passer(n);let r=!!a.seen&&!a.seen();if(r&&a.clock>8){a.fresh=!0;return}let i=(Vc[1]-(a.clock-a.newest*Sn))/(Vc[1]-Vc[0]);a.pace+=((i>1?1:i<0?0:i)-a.pace)*Math.min(1,n*4),a.pace>.995&&(a.pace=1),n*=a.pace,a.clock+=n;let s=Math.floor(a.clock/Sn+1e-6);if(!a.inFlight&&s>a.asked){let[u,L]=e.state(),T=a.who,R=a.back;a.back=[],a.asked=Math.min(s,a.asked+3),a.inFlight=!0;let A={type:"beat",to:a.asked,now:a.clock,U:u,adv:L,who:[T[0]+T[2]*a.late,T[1]+T[3]*a.late,T[2],T[3],T[4]],back:R,fresh:a.fresh};a.fresh=!1,a.worker?a.worker.postMessage(A,R):a.sim.ask(A)}let d=(a.newest-1)*Sn,h=a.clock-d;h>a.late?a.late=Math.min(h+.012,.34):a.late+=(L0-a.late)*n*.04,a.late-L0<5e-4&&(a.late=L0);let x=a.clock-a.late-a.shown-n;if(a.shown=Math.max(a.shown,Math.min(d,Math.abs(x)<1e-4?a.clock-a.late:a.shown+n*(1+Math.max(-.35,Math.min(.2,x*2))))),r||!(a.shown>0))return;let l=Math.min(Math.floor(a.shown/Sn+1e-9),a.newest-2),v=a.shown/Sn-l,f=a.at(l-1),c=a.at(l),b=a.at(l+1),g=a.at(l+2);if(!f||!c||!b||!g)return;let E=v*v,p=E*v,S=-.5*p+E-.5*v,w=1.5*p-2.5*E+1,m=-1.5*p+2*E+.5*v,y=.5*p-.5*E,k=a.mesh.geometry.attributes.position,_=a.mesh.geometry.attributes.normal,M=k.array,z=_.array;for(let u=0,L=0;L<M.length;u+=6,L+=3)M[L]=f[u]*S+c[u]*w+b[u]*m+g[u]*y,M[L+1]=f[u+1]*S+c[u+1]*w+b[u+1]*m+g[u+1]*y,M[L+2]=f[u+2]*S+c[u+2]*w+b[u+2]*m+g[u+2]*y,z[L]=c[u+3]+(b[u+3]-c[u+3])*v,z[L+1]=c[u+4]+(b[u+4]-c[u+4])*v,z[L+2]=c[u+5]+(b[u+5]-c[u+5])*v;k.needsUpdate=_.needsUpdate=!0}};return a}function Sv({islandTop:e,clothWorkerUrl:t,syncCloth:o,field:a=[160,80]}){let n={t:{value:0},on:!0,spd:{value:1.8},gust:{value:new K(.9207,.3903,0)}},r=e;function i(S,w){let m=Math.sin(S*127.1+w*311.7)*43758.5453;return m-Math.floor(m)}let s=new Float64Array(256*6).fill(NaN);function d(S,w,m){s[S]=w,s[S+1]=m,s[S+2]=i(w,m),s[S+3]=i(w+1,m),s[S+4]=i(w,m+1),s[S+5]=i(w+1,m+1)}function h(S,w){let m=((w&15)*16+(S&15))*6;return(s[m]!==S||s[m+1]!==w)&&d(m,S,w),m+2}function x(S,w){let m=Math.floor(S),y=Math.floor(w),k=S-m,_=w-y;k=k*k*(3-2*k),_=_*_*(3-2*_);let M=h(m,y),z=s[M],u=s[M+1],L=s[M+2],T=s[M+3];return(z*(1-k)+u*k)*(1-_)+(L*(1-k)+T*k)*_}let l=new Float64Array(8),v=(S,w)=>{l[S]=s[w],l[S+1]=s[w+1],l[S+2]=s[w+2],l[S+3]=s[w+3]},f=qr.toHalfFloat;function c(){let S=0,w=0;for(;S===0;)S=Math.random();for(;w===0;)w=Math.random();return Math.sqrt(-2*Math.log(S))*Math.cos(2*Math.PI*w)}let b={x:NaN,y:NaN,z:NaN},g={dir:new Me(.92,.39).normalize(),mean:1.8,U:1.8,Us:1.8,adv:0,step(S){let m=.42*Math.sqrt(Math.max(this.mean,.3)/3);this.U+=.18*(this.mean-this.U)*S+m*Math.sqrt(S)*c(),this.U=Math.max(0,Math.min(this.U,this.mean*1.6+.5)),this.adv+=this.U*.85*S,this.Us+=(this.U-this.Us)*Math.min(1,S/2.5),n.spd.value=xl.Us=this.Us,xl.mean=this.mean,n.gust.value.set(this.dir.x,this.dir.y,this.adv*1.7)},at(S,w,m,y){return b.x=S,b.y=w,b.z=m,this.atPoint(b,y)},atPoint({x:S,y:w,z:m},y){let k=this.dir,_=S*k.x+m*k.y-this.adv,M=-S*k.y+m*k.x,z=x(_*.04,M*.1),u=x(_*.17+7.3,M*.24-3.1),L=.45+1*z+.35*(u-.5),T=.55+.45*Math.min(Math.max((w-r+.4)/5,0),1),R=this.U*L*T,A=(u-.5)*.45,D=Math.cos(A),N=Math.sin(A);return y.x=R*(k.x*D-k.y*N),y.y=R*(k.x*N+k.y*D),y}},E={W:a[0],H:a[1],box:null,tex:null,d:null,v:null,w0:null,uMin:{value:new Me},uSize:{value:new Me(1,1)},uTex:{value:null},uLean:{value:10},uFlut:{value:.03},init(S){this.box=S;let w=this.W*this.H;this.d=new Float32Array(w*2),this.v=new Float32Array(w*2),this.w0=new Float32Array(w);for(let m=0;m<this.H;m++)for(let y=0;y<this.W;y++)this.w0[m*this.W+y]=2*Math.PI*(1.15+.09*(x(y*.11,m*.13)-.5));this.data=new Uint16Array(w*4),this.tex=new Io(this.data,this.W,this.H,ya,ia),this.tex.minFilter=this.tex.magFilter=co,this.tex.wrapS=this.tex.wrapT=Us,this.tex.needsUpdate=!0,this.uTex.value=this.tex,this.uMin.value.set(S.min.x,S.min.z),this.uSize.value.set(S.max.x-S.min.x,S.max.z-S.min.z)},step(S){if(!this.box)return;let{W:w,H:m,d:y,v:k,w0:_,data:M}=this,z=this.uSize.value.x/w,u=this.uSize.value.y/m,L=this.uMin.value.x,T=this.uMin.value.y,R=.38,A=.7,D=.16,N=3,O=g.dir.x,W=g.dir.y,P=g.adv,F=g.Us,U=.55+.45*Math.min(Math.max((r+.4-r+.4)/5,0),1),$=.35,G=(1-$)*1.05*g.mean*g.mean*U*U,H=A*G*O,B=A*G*W,I=A*$,Z=NaN,ae=NaN,ee=NaN,te=NaN;for(let j=0;j<m;j++){let J=T+(j+.5)*u,ne=J*W,Q=J*O;for(let re=0;re<w;re++){let oe=j*w+re,Y=oe*2,se=L+(re+.5)*z,pe=se*O+ne-P,xe=-se*W+Q,ue=pe*.04,X=xe*.1,le=Math.floor(ue),ve=Math.floor(X);ue-=le,X-=ve,ue=ue*ue*(3-2*ue),X=X*X*(3-2*X),(le!==Z||ve!==ae)&&(Z=le,ae=ve,v(0,h(le,ve)));let ze=(l[0]*(1-ue)+l[1]*ue)*(1-X)+(l[2]*(1-ue)+l[3]*ue)*X;ue=pe*.17+7.3,X=xe*.24-3.1,le=Math.floor(ue),ve=Math.floor(X),ue-=le,X-=ve,ue=ue*ue*(3-2*ue),X=X*X*(3-2*X),(le!==ee||ve!==te)&&(ee=le,te=ve,v(4,h(le,ve)));let me=(l[4]*(1-ue)+l[5]*ue)*(1-X)+(l[6]*(1-ue)+l[7]*ue)*X,ke=F*(.45+1*ze+.35*(me-.5))*U,Re=(me-.5)*.45,De=Math.cos(Re),_e=Math.sin(Re),Te=ke*(O*De-W*_e),nt=ke*(O*_e+W*De),Qe=Math.sqrt(Te*Te+nt*nt),Oe=_[oe],Yt=re>0?Y-2:Y,St=re<w-1?Y+2:Y,zt=j>0?Y-2*w:Y,lo=j<m-1?Y+2*w:Y,Bo=y[Yt]+y[St]+y[zt]+y[lo]-4*y[Y],Ho=y[Yt+1]+y[St+1]+y[zt+1]+y[lo+1]-4*y[Y+1],Zt=H+I*Qe*Te-Oe*Oe*y[Y]-2*R*Oe*k[Y]+N*Bo,gn=B+I*Qe*nt-Oe*Oe*y[Y+1]-2*R*Oe*k[Y+1]+N*Ho;k[Y]+=Zt*S,k[Y+1]+=gn*S,y[Y]+=k[Y]*S,y[Y+1]+=k[Y+1]*S;let ta=Math.sqrt(y[Y]*y[Y]+y[Y+1]*y[Y+1]);ta>D&&(y[Y]*=D/ta,y[Y+1]*=D/ta),M[oe*4]=f(y[Y]),M[oe*4+1]=f(y[Y+1]),M[oe*4+2]=f(Qe)}}this.tex.needsUpdate=!0}},p=_v({url:o?null:t,dir:g.dir.toArray(),top:r,state:()=>[g.U,g.adv]});return{WIND:n,Wind:g,Grass:E,Cloth:p}}function Ev({onReport:e,onEnd:t}){let o=document.getElementById("loading"),a=o&&o.querySelector(".fill"),n=o&&o.querySelector(".pct"),r=-1,i=0,s=0,d=0,h="loading",x=f=>{if(!Number.isFinite(f))return;i=Math.max(i,Math.min(1,f));let c=i===1?100:Math.min(99,Math.round(i*100));c!==r&&(r=c,o?.report?.(c),a&&(a.style.transform="scaleX("+c/100+")"),n&&(n.textContent=c+"%"),o&&o.setAttribute("aria-valuenow",String(c)))},l=f=>{Number.isFinite(f)&&(s=Math.max(s,f),x(s))},v=f=>{clearInterval(d),d=setInterval(()=>{if(i>=f-5e-4){clearInterval(d);return}x(Math.max(s,i+(f-i)*.08))},120)};return x(.02),e(f=>{if(f.type==="progress"&&f.total)l(.02+.43*Math.min(1,f.loaded/f.total));else if(f.type==="stage"){let c={decoding:[.45,.6],building:[.6,.76],expanding:[.78,.803],warming:[.76,.99]}[f.stage];c&&typeof f.frac=="number"?(clearInterval(d),l(c[0]+(c[1]-c[0])*Math.min(1,f.frac))):c&&(l(c[0]),v(f.stage==="warming"?.855:c[1]))}else f.type==="ready"&&(clearInterval(d),l(1))}),addEventListener("message",f=>{f.origin!==location.origin||f.source!==window.parent||!f.data||h==="done"||f.data.isola==="progress"&&typeof f.data.f=="number"&&l(Math.min(.99,f.data.f))}),{ready(){h!=="done"&&(h="done",clearInterval(d),t())},get state(){return h}}}var Mv=e=>(e=Math.min(1,Math.max(0,e)),e*e*(3-2*e)),jc=e=>Math.atan2(Math.sin(e),Math.cos(e)),py=1.9;function kv({camera:e,canvas:t,FLY:o,moving:a,groundY:n,trunk:r,onChange:i,enabled:s,lens:d=()=>{}}){let h={up:1.2,ahead:.1,lean:.46,dip:.2,nod:.09,wide:{fov:48,pitch:.052},tall:{fov:64,pitch:.067},open:40.2,near:.12,down:-1.15,high:.75},x=(Q=innerWidth/innerHeight)=>{let re=Mv((Q-.5)/1.1),oe=h.tall,Y=h.wide,se=oe.fov+(Y.fov-oe.fov)*re,pe=2*Math.atan(Math.tan(h.open*Math.PI/180)/Q)*180/Math.PI;return{fov:Math.min(se,Math.max(32,pe)),pitch:oe.pitch+(Y.pitch-oe.pitch)*re}},l=0,v=null,f=()=>v?v.lens(innerWidth/innerHeight):x(),c=Q=>{Q===l&&!Q||(l=Q,d(Q,f().fov,h.near))},b=null,g=[],E="free",p=null,S=new d1,w=new Me;function m(Q){Q.updateWorldMatrix(!0,!1);let re=Q.geometry;re.boundingBox||re.computeBoundingBox();let oe=re.boundingBox.clone(),Y=re.attributes.position,se=-1/0,pe=new K,xe=(oe.max.x-oe.min.x)*.2,ue=(oe.min.z+oe.max.z)/2;if(Y&&Y.array)for(let ze=0;ze<Y.count;ze++)pe.fromBufferAttribute(Y,ze),Math.abs(pe.x)<xe&&pe.z>ue&&pe.y>se&&(se=pe.y);Number.isFinite(se)||(se=oe.min.y+(oe.max.y-oe.min.y)*.4);let X=Q.matrixWorld.clone(),le=new K(0,se,ue+(oe.max.z-ue)*.15).applyMatrix4(X),ve=new K().setFromMatrixColumn(X,2);ve.y=0,ve.normalize(),b={mat:X,inv:X.clone().invert(),bb:oe,seat:le,fwd:ve}}function y(Q,re=0){Q.updateWorldMatrix(!0,!1);let oe=Q.geometry;oe.boundingBox||oe.computeBoundingBox();let Y=oe.boundingBox.clone();re&&Y.expandByScalar(-re),g.push({inv:Q.matrixWorld.clone().invert(),bb:Y})}let k=new K,_=new K,M=new rt,z=new Yf,u=new K;function L(Q,re,oe,Y,se){if(k.copy(oe.origin).applyMatrix4(Q),_.copy(oe.direction).transformDirection(Q),M.copy(re),Y){let pe=new K().setFromMatrixColumn(se,0).length(),xe=new K().setFromMatrixColumn(se,1).length(),ue=new K().setFromMatrixColumn(se,2).length();M.min.x-=Y/pe,M.max.x+=Y/pe,M.min.y-=Y/xe,M.max.y+=Y/xe,M.min.z-=Y/ue,M.max.z+=Y/ue}return z.set(k,_),z.intersectBox(M,u)?u.applyMatrix4(Q.clone().invert()).distanceTo(oe.origin):1/0}function T(Q,re,oe){if(!b||!s())return!1;let Y=t.getBoundingClientRect();w.set((Q-Y.left)/Y.width*2-1,-((re-Y.top)/Y.height)*2+1),e.updateMatrixWorld(),S.setFromCamera(w,e);let se=S.ray,pe=b.seat.distanceTo(se.origin),xe=Y.height/2/Math.tan(e.fov*Math.PI/360),ue=Math.max(.05,(oe?14:4)*pe/xe),X=L(b.inv,b.bb,se,ue,b.mat);if(!Number.isFinite(X))return!1;for(let le of g)if(L(le.inv,le.bb,se,0,null)<X-.3)return!1;if(r()){let le=r(),ve=se.origin.x-le.x,ze=se.origin.z-le.z,me=se.direction.x,ke=se.direction.z,Re=me*me+ke*ke,De=2*(ve*me+ze*ke),_e=ve*ve+ze*ze-.6*.6,Te=De*De-4*Re*_e;if(Re>1e-9&&Te>0){let nt=(-De-Math.sqrt(Te))/(2*Re);if(nt>0&&nt<X-.3&&se.origin.y+se.direction.y*nt<le.top)return!1}}return!0}let R=(Q,re,oe,Y=new K)=>Y.set(b.seat.x+b.fwd.x*oe-b.fwd.z*Q,b.seat.y+re,b.seat.z+b.fwd.z*oe+b.fwd.x*Q),A=()=>Math.atan2(-b.fwd.x,-b.fwd.z);function D(Q,re,oe=new K){R(0,h.up+Math.sin(re)*h.nod,h.ahead,oe);let Y=h.lean+h.dip*Mv((-re-.15)/.75);return oe.x+=Math.sin(Q)*Y,oe.z+=Math.cos(Q)*Y,oe}let N=()=>{let Q=A(),{pitch:re}=x();return{pos:D(Q,re),yaw:Q,pitch:re}};function O(){let Q=new K;b.mat.decompose(new K,new Ut,Q);let re=b.seat.clone().applyMatrix4(b.inv),oe=R(0,0,(b.bb.max.z-re.z)*Q.z+py+.35),Y=r();if(Y){let se=oe.x-Y.x,pe=oe.z-Y.z,xe=Math.hypot(se,pe);if(xe<Y.r+.2){let ue=(Y.r+.2)/Math.max(xe,.001);oe.x=Y.x+se*ue,oe.z=Y.z+pe*ue}}return oe.y=Math.max(1.2,n(oe.x,oe.z)+1.8),{pos:oe,yaw:o.yaw,pitch:Math.max(-.1,Math.min(.2,o.pitch))}}let W=Q=>(Q=Math.pow(Q,.85),Q*Q*Q*(Q*(6*Q-15)+10));function P(Q){let re=0;for(let ue=1;ue<Q.length;ue++)re+=Math.hypot(Q[ue].x-Q[ue-1].x,Q[ue].z-Q[ue-1].z);let oe=Math.min(600,Math.max(8,Math.ceil(re/.08))),Y=re/oe,se=[Q[0]],pe=1,xe=0;for(let ue=1;ue<oe;ue++){let X=Q[pe-1],le=Q[pe],ve=Math.hypot(le.x-X.x,le.z-X.z);for(;ue*Y-xe>ve&&pe<Q.length-1;)xe+=ve,pe++,X=le,le=Q[pe],ve=Math.hypot(le.x-X.x,le.z-X.z);let ze=(ue*Y-xe)/(ve||1);se.push({x:X.x+(le.x-X.x)*ze,z:X.z+(le.z-X.z)*ze})}if(se.push(Q.at(-1)),Q.length>2)for(let ue=Math.ceil(2*(.4/Y)**2)+6;ue--;){let X=se[0];for(let le=1;le<oe;le++){let ve=se[le];se[le]={x:ve.x*.5+(X.x+se[le+1].x)*.25,z:ve.z*.5+(X.z+se[le+1].z)*.25},X=ve}}return{p:se,L:re}}let F=.8,U=new K;function $(Q,re,oe,Y,se=jc(re.yaw-o.yaw)){let pe=(Y==="seated"?o.vel:U).clone().setY(0).clampLength(0,3);U.set(0,0,0),p={lens:l,T:oe,from:{y:e.position.y,yaw:o.yaw,pitch:o.pitch},turn:se,end:re,way:oe?P([{x:e.position.x,z:e.position.z},...Q,{x:re.pos.x,z:re.pos.z}]):null,coast:pe,t:0,next:Y}}function G(Q){let re=Q.x-b.seat.x,oe=Q.z-b.seat.z,Y=b.fwd,se=-re*Y.z+oe*Y.x,pe=re*Y.x+oe*Y.z,xe=r(),ue=se<0?-1:1,X=[];if(pe<.9&&!(Math.abs(se)<1.2&&pe>.2)){if(xe){let le=R(ue*2.1,0,-.3),ve=le.x-Q.x,ze=le.z-Q.z,me=Math.min(1,Math.max(0,((xe.x-Q.x)*ve+(xe.z-Q.z)*ze)/(ve*ve+ze*ze||1)));Math.hypot(Q.x+ve*me-xe.x,Q.z+ze*me-xe.z)<1.1&&(ue=-ue)}(Math.abs(se)<1.6||pe<-.6)&&X.push(R(ue*2.15,0,-.3)),X.push(R(ue*1.35,0,.95))}else pe>1.1&&X.push(R(Math.max(-.5,Math.min(.5,se)),0,.9));return{list:X,way:ue}}function H(){let{list:Q,way:re}=G(e.position),oe=N(),Y=jc(oe.yaw-o.yaw);Math.abs(Y)>2.6&&Y*re>0&&(Y-=re*2*Math.PI);let se=0,pe=e.position;for(let xe of[...Q,oe.pos])se+=Math.hypot(xe.x-pe.x,xe.z-pe.z),pe=xe;$(Q,oe,Math.min(7.2,Math.max(2.9,1.6+.85*Math.pow(se,.62),2.2+.75*Math.abs(Y))),"seated",Y)}function B(Q,re=null){if(!(!(b||re)||E==="in"||E==="seated")){if(v=re,E="in",i(!0),v){let oe=v.pose(innerWidth/innerHeight),Y=jc(oe.yaw-o.yaw);$([],oe,Q?0:v.lasts(e.position.distanceTo(oe.pos),Math.abs(Y)),"seated",Y),Q&&Z(0);return}Q?($([],N(),0,"seated"),Z(0)):H()}}function I(){if(E!=="seated"&&E!=="in")return;if(v){$([],v.out(o),v.up,"free"),E="out",i(!1);return}let Q=E==="seated"||e.position.distanceTo(b.seat)<1.6,re=O(),oe=Q?[]:G(e.position).list;$(oe,re,Q?1.7:2.2,"free"),E="out",i(!1)}function Z(Q){if(E!=="free"){if((E==="seated"||E==="in")&&a()&&I(),o.vel.set(0,0,0),o.goal?.set(0,0,0),p){let re=p;re.t=Math.min(re.T,re.t+Q);let oe=re.T>0?re.t/re.T:1,Y=W(oe),{from:se,end:pe}=re;if(oe<1){let{p:xe}=re.way,ue=re.t<F?re.t*(1-re.t/F)**3:0,X=Y*(xe.length-1),le=Math.min(xe.length-2,Math.floor(X)),ve=X-le;U.copy(e.position),e.position.set(xe[le].x+(xe[le+1].x-xe[le].x)*ve+re.coast.x*ue,se.y+(pe.pos.y-se.y)*Y,xe[le].z+(xe[le+1].z-xe[le].z)*ve+re.coast.z*ue),Q>0&&U.subVectors(e.position,U).divideScalar(Q),o.yaw=se.yaw+re.turn*Y,o.pitch=se.pitch+(pe.pitch-se.pitch)*Y}else e.position.copy(pe.pos),o.yaw=se.yaw+re.turn,o.pitch=pe.pitch,U.set(0,0,0);o.lookX=o.lookY=0,c(re.lens+((re.next==="seated"?1:0)-re.lens)*Y),e.rotation.set(o.pitch,o.yaw,0,"YXZ"),re.t>=re.T&&(E=re.next,p=null,v&&(E==="free"?v=null:v.settle()));return}E==="seated"&&(c(1),v?v.keep(o,Q,e.position):(o.pitch=Math.max(h.down,Math.min(h.high,o.pitch)),D(o.yaw,o.pitch,e.position)),e.rotation.set(o.pitch,o.yaw,0,"YXZ"))}}let ae=null,ee=null,te=0,j=0,J=!1;t.addEventListener("pointerdown",Q=>{Q.isPrimary&&Q.button===0&&(ee={id:Q.pointerId,x:Q.clientX,y:Q.clientY,t:performance.now()})}),addEventListener("pointerup",Q=>{let re=ee;if(ee=null,!re||Q.pointerId!==re.id)return;let oe=Q.pointerType!=="mouse",Y=oe?12:6;Math.hypot(Q.clientX-re.x,Q.clientY-re.y)>Y||performance.now()-re.t>600||(E==="free"&&T(Q.clientX,Q.clientY,oe)?B(!1):E==="free"&&ae&&(w.set(Q.clientX/innerWidth*2-1,1-Q.clientY/innerHeight*2),e.updateMatrixWorld(),S.setFromCamera(w,e),ae.hit(S.ray)&&B(!1,ae)))}),t.addEventListener("pointermove",Q=>{if(Q.pointerType!=="mouse"||Q.buttons){J&&ne(!1);return}let re=Q.clientX,oe=Q.clientY,Y=()=>{te=performance.now(),ne(E==="free"&&T(re,oe,!1))};clearTimeout(j),performance.now()-te>60?Y():j=setTimeout(Y,60)}),t.addEventListener("pointerleave",()=>ne(!1));function ne(Q){Q!==J&&(J=Q,document.body.classList.toggle("over-bench",Q))}return{addBench:m,addOccluder:y,get offer(){return ae},set offer(Q){ae=Q},tick:Z,sit:B,stand:I,pose:N,headAt:D,holds:()=>E!=="free",release(){E!=="free"&&(E="free",p=null,c(0),i(!1),v=null)},refit(){l&&d(l,f().fov,h.near)},lens:x,get state(){return E},get place(){return v},ready:()=>!!b&&s(),far:Q=>b?Math.hypot(Q.x-b.seat.x,Q.z-b.seat.z):1/0,get info(){return b&&{seat:b.seat.toArray(),fwd:b.fwd.toArray(),ground:n(b.seat.x,b.seat.z)}},LOOK:h}}function zv(e,t){let o=e.matrixWorld.clone().invert(),a=new Ae,n=_i(o),r=new Qt,i=new rt,s=new K,d=new K,h=[],x=new WeakMap;function l(g){if(!g.isPerspectiveCamera||g.isArrayCamera||!e.visible)return 0;g.updateWorldMatrix(!0,!1),a.multiplyMatrices(o,g.matrixWorld),s.setFromMatrixPosition(a);let E=s.z>t.z[1]?1:s.z<t.z[0]?-1:0;if(!E||s.y<.2||s.y>3.2)return 0;let p=t.z[E>0?1:0];if(Math.abs(s.z-p)>5)return 0;a.multiply(g.projectionMatrixInverse);for(let S=0;S<4;S++)if(d.set(S&1?1:-1,S&2?1:-1,-1).applyMatrix4(a),(d.z-p)*E<.1||(d.sub(s),d.z*E>=0)||(d.multiplyScalar((p-.4*E-s.z)/d.z).add(s),!(d.x>t.x[0]+.6&&d.x<t.x[1]-.6&&d.y>-.35&&d.y<3.3)))return 0;return E}function v(g){g?.visible&&(g.visible=!1,h.push(g))}function f(g,E){if(!g.visible||g.castShadow||!g.geometry.boundingBox)return;let p=x.get(g);p||(g.updateWorldMatrix(!0,!1),p=g.geometry.boundingBox.clone().applyMatrix4(a.multiplyMatrices(o,g.matrixWorld)),x.set(g,p)),(E>0?p.max.z<t.z[1]-1.5:p.min.z>t.z[0]+1.5)&&v(g)}function c(g,E,p,S){let w=l(g);if(w){if(v(E),S){a.multiplyMatrices(g.projectionMatrix,g.matrixWorldInverse).multiply(e.matrixWorld),r.setFromProjectionMatrix(a);let m=t.z[w>0?1:0],y=(k,_)=>{!k.visible||!k.geometry.boundingBox||(i.copy(n.local(k,_)),w>0?i.min.z=Math.max(i.min.z,m-.45):i.max.z=Math.min(i.max.z,m+.45),(i.isEmpty()||!r.intersectsBox(i))&&n.omit(k))};for(let{mesh:k,drift:_}of S)y(k,_);for(let k of p)y(k.mesh,1.05);return}for(let m of p)f(m.mesh,w)}}function b(){for(n.end();h.length;)h.pop().visible=!0}return{covered:l,begin:c,end:b}}var Lv=[.003,.006],Kc=6e3;function Tv({camera:e,size:t=512,share:o=.05,knobs:a={}}){let n=[],r=[],i=new K,s=new K;function d(l,v=0){l.geometry.boundingSphere||l.geometry.computeBoundingSphere(),n.some(f=>f.o===l)||n.push({o:l,least:v})}function h(){if(a.lakeLevels===!1)return;let l=.5*t*Math.abs(e.projectionMatrix.elements[5])/o;for(let{o:v,least:f}of n){let c=v.geometry,b=c.index,g=c.boundingSphere;v.getWorldScale(s);let E=i.copy(g.center).applyMatrix4(v.matrixWorld).distanceTo(e.position)-g.radius*Math.max(s.x,s.y,s.z),p=b;for(let{error:S,index:w}of v.userData.lod?.fine||[])w.count<p.count&&(S<=f||E>S*l)&&(p=w);p!==b&&(r.push(v,b),c.setIndex(p))}}function x(){for(;r.length;){let l=r.pop();r.pop().geometry.setIndex(l)}}return{add:d,mirror:h,main:x,list:n}}var Xc=5e4,Av=e=>e.isInterleavedBufferAttribute?e.data:e,Yc=e=>{let t=e.getWorldScale(new K);return Math.max(t.x,t.y,t.z)||1};function Rv(e,t){let o=new Set;for(let n of t){for(let r of Object.values(n.geometry.attributes))o.add(Av(r));n.geometry.index&&o.add(n.geometry.index)}let a=[];return e.traverse(n=>{n.isMesh&&n.geometry&&Object.values(n.geometry.attributes).some(r=>o.has(Av(r)))&&a.push(n)}),a}function Dv(e,t,{workerUrl:o,ratio:a=.2,error:n=.03,far:r=null,farOnly:i=[],keep:s=new Set}){return new Promise((d,h)=>{let x;try{x=new Worker(o,{type:"module"})}catch(g){h(g);return}let l=[],v=performance.now(),f=0,c=(g,E,p,S)=>{let w=g.geometry,m=w.index,y=w.attributes.position;if(!m||!m.array||!y||w.groups.length)return;let k=y.count,_=new Float32Array(k*3);for(let z=0;z<k;z++)_[z*3]=y.getX(z),_[z*3+1]=y.getY(z),_[z*3+2]=y.getZ(z);let M=new Uint32Array(m.array);l.push({id:f,o:g,level:E,before:M.length/3,n:k}),x.postMessage({id:f++,index:M,positions:_,target:Math.max(3,Math.floor(M.length*p/3)*3),error:S/Yc(g),lock:E==="near"},[M.buffer,_.buffer])};for(let g of e)c(g,"near",g.userData.lightenRatio||a,g.userData.lightenError||n),r&&c(g,"far",r.ratio,r.error);if(r)for(let g of i)c(g,"far",r.ratio,r.error);if(!l.length){x.terminate(),d([]);return}let b=new Map;x.onerror=g=>{x.terminate(),h(g.error||new Error(g.message))},x.onmessage=({data:{id:g,index:E}})=>{if(b.set(g,E),b.size<l.length)return;x.terminate();for(let w of t)w.geometry.dispose();let p=new Map;for(let w of l){let m=b.get(w.id),y=new ye(w.n<=65536?new Uint16Array(m):m,1),k=w.o.userData.lod||(w.o.userData.lod={near:w.o.geometry.index,far:null,on:"near"});w.level==="near"?(w.o.geometry.setIndex(y),k.near=y):k.far=y;let _=p.get(w.o)||p.set(w.o,[w.o.name,w.before,w.before,w.before]).get(w.o);_[w.level==="near"?2:3]=m.length/3}for(let w of t)s.has(w.geometry)||nr(w,new Set);let S=[...p.values()];S.forEach(w=>w.push(Math.round(performance.now()-v))),d(S)}})}function T0(e){return e.filter(t=>t.geometry.index&&t.geometry.index.array&&t.geometry.attributes.position&&!t.geometry.groups.length).map(t=>{let o=t.geometry.attributes.position,a=o.count,n=new Float32Array(a*3);for(let r=0;r<a;r++)n[r*3]=o.getX(r),n[r*3+1]=o.getY(r),n[r*3+2]=o.getZ(r);return{o:t,positions:n,index:new Uint32Array(t.geometry.index.array),n:a,scale:Yc(t)}})}function Nv(e,{workerUrl:t,ratio:o=.04,error:a=.4,fine:n=null,later:r=i=>i()}){return new Promise((i,s)=>{let d;try{d=new Worker(t,{type:"module"})}catch(f){s(f);return}let h=performance.now(),x=new Map,l=[];for(let f of e)if(f.before=f.index.length/3,o&&l.push({j:f,ratio:o,error:a}),n)for(let c of n.errors)l.push({j:f,ratio:0,error:c,fine:!0});let v=l.length;if(!v){d.terminate(),i([]);return}d.onerror=f=>{d.terminate(),s(f.error||new Error(f.message))},d.onmessage=({data:{id:f,index:c}})=>{let{j:b,error:g,fine:E}=l[f],p=new ye(b.n<=65536?new Uint16Array(c):c,1),S=x.get(b)||x.set(b,[b.o.name,b.before,0]).get(b),w=b.o.userData.lod||(b.o.userData.lod={near:b.o.geometry.index,far:null,on:"near"});if(E?((S.fine||={})[g]=c.length/3,c.length<w.near.count/2&&((w.fine||=[]).push({error:g,index:p}),w.fine.sort((m,y)=>m.error-y.error))):(w.far=p,S[2]=c.length/3),--v===0){if(d.terminate(),n)for(let{o:y}of e){let{near:k,fine:_}=y.userData.lod;_&&r(()=>Jc(y,n.moving.includes(y)?_.at(-1).index:k))}let m=[...x.values()];m.forEach(y=>y.push(Math.round(performance.now()-h))),i(m)}},l.forEach(({j:f,ratio:c,error:b},g)=>{let E=l[g+1]?.j!==f,p=E?f.index:f.index.slice(),S=E?f.positions:f.positions.slice();d.postMessage({id:g,index:p,positions:S,target:Math.max(3,Math.floor(f.before*c)*3),error:b/f.scale,lock:!1},[p.buffer,S.buffer]),E&&(f.index=f.positions=null)})})}var vy=e=>{let t=e.getWorldScale(new K),o=Math.max(t.x,t.y,t.z);return o/Math.min(t.x,t.y,t.z)<1.01?null:t.toArray().map(a=>a/o)};function Zc(e){return e.filter(t=>(t.userData.lod?.near||t.geometry.index)?.array&&t.geometry.attributes.position&&!t.geometry.groups.length).map(t=>{let o=t.geometry,a=o.attributes.position.count,n=r=>{let i=new Float32Array(a*r.itemSize);for(let s=0,d=0;s<a;s++)for(let h=0;h<r.itemSize;h++)i[d++]=r.getComponent(s,h);return i};return{o:t,n:a,index:new Uint32Array((t.userData.lod?.near||o.index).array),positions:n(o.attributes.position),scale:Yc(t),stretch:vy(t),attributes:Object.keys(o.attributes).filter(r=>r!=="position"&&!/^(_tree_id|_height|_phase|aDye|aCloth)$/.test(r)).map(r=>({name:r,size:o.attributes[r].itemSize,array:n(o.attributes[r])}))}})}function Ls(e,t=3e3,o=()=>!1){let a=new Map,n=[];e.traverse(i=>{i.isMesh&&a.set(i.geometry,(a.get(i.geometry)||0)+1)});let r=i=>{for(;i;i=i.parent)if(i.userData.graded)return!0;return!1};return e.traverse(i=>{let s=i.geometry;!i.isMesh||!i.frustumCulled||/grass/.test(i.name)||i.isSkinnedMesh||i.isInstancedMesh||i.isBatchedMesh||s.isInstancedBufferGeometry||Array.isArray(i.material)||!s.index||(i.userData.lod?.near||s.index).count<t*3||s.groups.length||s.morphAttributes.position||s.drawRange.start||s.drawRange.count!==1/0||i.onBeforeRender!==Kn.prototype.onBeforeRender||a.get(s)>1||s.userData.dynamic||i.userData.dynamic||i.userData.lod?.fine||Object.values(s.attributes).some(d=>d.isInstancedBufferAttribute||d.usage===js)||r(i)||o(i)||n.push(i)}),n}function Qc(e,{workerUrl:t,errors:o=[.003,.006,.01,.02],each:a=()=>{}}){return new Promise((n,r)=>{if(!e.length){n([]);return}let i;try{i=new Worker(t,{type:"module"})}catch(l){r(l);return}let s=[],d=performance.now(),h=0,x=()=>{let{o:l,index:v,positions:f,attributes:c,scale:b,stretch:g}=e[h];i.postMessage({mesh:{index:v,positions:f,attributes:c,scale:b,stretch:g,errors:o,keep:l.userData.keepThin??.5}})};i.onerror=l=>{i.terminate(),r(l.error||new Error(l.message))},i.onmessage=({data:l})=>{let v=e[h],f=v.o.userData.lod||={near:v.o.geometry.index,far:null,on:"near"},c=f.near.count,b=[v.o.name,v.index.length/3,c/3];l.forEach((g,E)=>{g.length>c/1.5||(c=g.length,b.push(c/3),(f.fine||=[]).push({error:o[E],index:new ye(v.n<=65536?new Uint16Array(g):g,1)}))}),s.push(b),a(v),v.index=v.positions=v.attributes=null,++h<e.length?x():(i.terminate(),s.ms=Math.round(performance.now()-d),n(s))},x()})}function Jc(e,t){let o=null;e.userData.castIndex=t,e.onBeforeShadow=()=>{o=e.geometry.index,e.geometry.setIndex(t)},e.onAfterShadow=()=>{o&&e.geometry.setIndex(o),o=null}}function Bv(e=!1){let t=[],o=new Float64Array(16);return{add:a=>{t.push(a)},get waiting(){return t.length},look({matrixWorld:{elements:a}}){let n=0;for(let r=0;r<16;r++)n=Math.max(n,Math.abs(a[r]-o[r])),o[r]=a[r];if(e||n>.002)for(;t.length;)t.shift()()}}}function dn({at:e=80,back:t=65}){let o=[],a=new K,n=new K;function r(v){v.geometry.boundingSphere||v.geometry.computeBoundingSphere(),o.push(v)}let i=!1;function s(v){i=!1;for(let f of o){let c=f.userData.lod;if(!c||!c.far)continue;a.copy(f.geometry.boundingSphere.center).applyMatrix4(f.matrixWorld),f.getWorldScale(n);let b=a.distanceTo(v.position)-f.geometry.boundingSphere.radius*Math.max(n.x,n.y,n.z);c.on==="near"&&b>(c.at??f.userData.farAt??f.material?.userData?.farAt??e)?(f.geometry.setIndex(c.far),c.on="far",i=!0):c.on==="far"&&b<(c.back??t)&&(f.geometry.setIndex(c.near),c.on="near",i=!0)}}function d(v){return s(v),i}function h(){for(let v of o){let f=v.userData.lod;f&&f.far&&f.on==="near"&&v.geometry.setIndex(f.far)}}function x(){for(let v of o){let f=v.userData.lod;if(f&&f.far&&f.on==="near"){let c=f.drawn||f.near;v.geometry.index!==c&&v.geometry.setIndex(c)}}}function l(v,f,c=1/3){for(let b of o){let g=b.userData.lod;if(!g.fine)continue;a.copy(b.geometry.boundingSphere.center).applyMatrix4(b.matrixWorld),b.getWorldScale(n);let E=a.distanceTo(v.position)-b.geometry.boundingSphere.radius*Math.max(n.x,n.y,n.z),p=g.on==="far"?g.far:g.near;for(let{error:S,index:w,from:m=0}of g.fine)w.count<p.count&&E>(g.drawn===w?.9:1)*Math.max(m,Math.max(S,b.userData.thin??b.material?.userData?.thin??0)*f/c)&&(p=w);g.drawn=p,b.geometry.index!==p&&b.geometry.setIndex(p)}}return{add:r,update:d,meshes:o,mirror:h,main:x,eye:l}}var Va=typeof WebAssembly=="object"&&nl.supported,Zo=Va?nl:(await import("./meshopt_decoder_reference.module-4HGMMLP2.js")).MeshoptDecoder;Va||console.warn("WebAssembly is unavailable here: the world decodes in plain JS (slower)");rl();rc();ic();var Ro="v1056",_f="9f83aca2",Zv,xy=new Promise(e=>{Zv=e}),Be=new URLSearchParams(location.search).has("dev");Be&&document.body.classList.add("dev");var Qv=Promise.resolve($h).then(Im),be=new URLSearchParams(location.search),Eo=matchMedia("(hover: none) and (pointer: coarse)").matches,Ve={lodOff:!1,lodRangeOff:!1,mirrorKeep:void 0,kuwLoop:!1,shadow:0,noMirror:!1,mirrorEveryFrame:!1,shadowEveryFrame:void 0,shadowHold:!1,mirrorHold:void 0,mirrorHoldMode:"direction",shadowCache:!0};window.KNOBS=Ve;Ve.slim=ul;var In=be.has("capture")?null:Jh(),Sf=o0&&!In;In&&Xh();var{WORLD_URL:Jv,GLB_URL:ex,GLB_ABS:lf,GLB_BYTES:Hv,halfMeadow:gy,MEADOW_URL:wy,MEADOW_ABS:yy,MEADOW_SOURCE:K0,MEADOW_REST_URL:by,MEADOW_REST_ABS:tx}=Ru(be,Be,Eo&&Va);window.WORLD_URL=Jv;var Un=Ev({onReport:jh,onEnd:()=>{Qo.readyAt||(Qo.readyAt=performance.now()),setTimeout(()=>document.body.classList.add("ready"),o0?1800:300)}}),Ef,ox=new Promise(e=>{Ef=e}),ax=async e=>{let t=Sf?await Yh(lf,Ro,Hv):null;return Ne(()=>gi({url:ex,abs:lf,blob:t,size:Hv,asked:e,cache:!Jv&&!Be&&!t?"background":!1},(o,a)=>{Rt({type:"progress",loaded:o,total:a}),a-o<25e4&&Ef()}),"the island",Xa)},nx=e=>(console.error("island_world.glb failed to load",e),qa("The island could not load."),null),_y=performance.now(),rx=null,Wv=Sf?null:new Promise(e=>{rx=e}),Mf=Sf?null:ax(rx).catch(nx),sx=X1(Ro),Sy=Eo&&!(Be&&be.has("phonesky"))?Z1(!0,_f):null;Wv&&await Promise.race([Wv,new Promise(e=>setTimeout(e,100))]);var we=(()=>{try{return new o1({powerPreference:Eo?"high-performance":"default",antialias:be.has("aa"),preserveDrawingBuffer:be.has("capture")})}catch(e){throw qa("This browser could not start WebGL 2 for the island."),e}})();we.debug.checkShaderErrors=Be;Mf||=ax().catch(nx);var cf=()=>Ne(al(()=>import("./ktx2-loader-BCE3HQLV.js"),"the texture reader"),"the texture reader",Xa),ix=/island_world_phone/.test(ex),q0=Um(we),lx=async(e,t)=>q0?new zi:Object.assign(new(await e).KTX2Loader().setWorkerLimit(tl).setTranscoderPath(new URL("./basis/",location.href).href).detectSupport(we),{early:t}),kf=ix&&!q0?cf():null,Ey=kf&&Y1();for(let e of[kf,window.GRIDS_FETCH])e?.catch(()=>{});Eo&&Ic(we,4);var My=Promise.all([C1(we,{size:Eo?512:1024}),G1(we,Eo?512:1024),q1(we)]);W2(we,()=>Un.state!=="done"?!1:(pf.last&&!(In&&performance.now()-Ee.ready<6e4)&&Qh({...pf.last,hour:No?.turn??0,bench:Ze.state!=="free"&&!Ze.place}),!0));we.shadowMap.enabled=!0;we.shadowMap.type=Wf;var ky=e=>Ne(()=>import("./detect-gpu-N7LOP73L.js"),"the table of GPUs").then(t=>t.getGPUTier(e)),Ua=!Eo&&!be.get("tier")&&!be.has("capture")?await bn(ky({glContext:we.getContext(),benchmarksURL:"./gpu-benchmarks"}).catch(()=>null),"the table of GPUs",4e3):null,zf=!!(Ua&&Ua.type==="BENCHMARK"&&Ua.tier<=1),zy=zf||!Va;Va||console.info("no WebAssembly (the JavaScript optimizer is blocked here): the light tier");Ua&&console.info(`gpu: ${Ua.gpu||"?"} rank ${Ua.tier} (${Ua.type})${Ua.fps?" (~"+Ua.fps+" fps in the table)":""}${zf?" - the light tier":""}`);var cx=!1,ef=null,ea=rv({renderer:we,q:be,touchFirst:Eo,dev:Be,knobs:Ve,mirrorTarget:()=>Do&&Do.userData.mirror,onDprChange:()=>{cx&&Ht.resize()},light:zy,hooks:{samples:e=>{let t=Ht.samples;return Ht.setSamples(e),t},kuwHalf:e=>{let t=Ht.kuwaharaHalf;return Ht.setKuwaharaHalf(e),t},bladeNear:e=>{let t=Os.value;return Os.value=e,yi({near:e,far:Q0.value,from:Gn.value.x,to:Gn.value.y,feet:J0.value}),t}}}),fe=ea.memory,Qo=ea.TIER;be.get("rocks")!=="0"&&Ji(fe);var Ly=be.get("bench")==="cut"?Promise.resolve(null):Gd(fe);fe&&Ic(we,4);window.TIER=Qo;window.applyDpr=ea.applyDpr;Object.assign(we.domElement.style,{display:"block",width:"100%",height:"100%",objectFit:"cover"});we.setDrawingBufferSize(innerWidth,innerHeight,ea.fitDpr(ea.dpr));addEventListener("resize",ea.requestResize);we.toneMapping=Gf;we.outputColorSpace=Po;document.getElementById("app").appendChild(we.domElement);var ge=new Fo;be.has("noorder")||Vu(He,we,ge);var ff=null,Ot=m2(),fx=e=>{let t=window.HOUSE_WALK;return t?.ajar?t.windows?.glass(e)||null:Cn?.from(e.position)?Cn:null},Ty=Dp(ge,Ma,Ve,fx,()=>xf,Ot,e=>Ve.storeys!==!1&&window.HOUSE_WALK?.ajar&&window.HOUSE_WALK.storeys?.from(e)||null,e=>ff?.from(e.position)?ff:null);ge.background=new fo("#8b95ab");ge.fog=new a1("#98a0b2",900,3400);var uf={value:null},Cs={value:new K(.84,.242,.485).normalize()},Lf={value:1},Pv=window.GRIDS_FETCH,$a=await Ne(al(async()=>{let e=Pv||fetch("./world-grids.bin?v="+Ro);Pv=null;let t=await e;if(!t.ok)throw new Error("world-grids.bin "+t.status);return Fm(await t.arrayBuffer())},"the ground"),"the ground",Xa).catch(e=>{throw qa("The island could not load."),e});ff=z2($a.island);var Ay=_2($a.island),Pr={...$a.profile,originalGround:$a.ground},at=yu?bu($a.island,.02,{trunk:Sa}):null,ux=Pr.offsets[ie.nodes.house],je={state:"idle",pending:!1,door:null,load:()=>{}},Dt={value:1};for(let e of Object.values(t0.views))for(let t of["eye","target"])e[t][1]+=ux;var qn=[],X0={value:S1(new c1,"./interior-warm.webp?v="+_f,"the room's paint")};fe&&(X0.value.userData.halved=!0);qn.push(X0.value);X0.value.colorSpace=Po;var $n=be.has("capture")||matchMedia("(prefers-reduced-motion: reduce)").matches,Ry=!fe&&(!$n||Be||be.has("capture")),io=Q1({scene:ge,build:_f,plate:Sy,phone:fe&&!(Be&&be.get("phonesky")==="0"),visibleSun:Cs,visibleSunOn:Lf,billow:Ry,still:$n,halve:e=>{fe?Ei(e,1024):Be&&be.get("sky")==="half"&&Ei(e,1024)}});qn.push(io.panoTex);io.billowTex&&qn.push(io.billowTex);uf.value=io.panoTex;window.SKY=io;var mx=bv({canvas:we.domElement}),{camera:he,controls:Tf,heroFov:dx,HORIZON:Af,applyHorizon:Y0,LOOKAT:G0,setCamMode:hx,restoreHero:Rf,restoreDefault:px}=mx,Df=e=>(...t)=>(Ze.release(),e(...t));window.LOOKAT=Df(G0);window.restoreHero=Df(Rf);window.restoreDefault=Df(px);var{COLLIDE:ho,groundY:lt,registerBox:Ov,registerLine:Dy,buildGroundGrid:Ny,collideCamera:vx,brake:By}=ov({camera:he,grid:$a.island}),Or=F2({groundY:lt});window.COLLIDE=ho;window.groundY=lt;var Jo=nv({camera:he,controls:Tf,groundY:lt,locked:()=>je.pending,canvas:we.domElement,hud:document.getElementById("hud"),stickEl:document.getElementById("stick"),collideCamera:(e,t,o)=>{Ze.holds()?(ho.rise=0,ho.stood=NaN):vx(e,t,o)},brake:(e,t,o)=>{Ze.holds()||By(e,t,o)},fov0:dx(innerWidth/innerHeight),touchFirst:Eo,onHeroKey:()=>{Ze.release(),Rf()}});mx.bindFly(Jo);var{FLY:Xt,MOVE:mf,fly:xx,walk:gx}=Jo;await new Promise(e=>setTimeout(e,0));var Kt=id({scene:ge,camera:he,groundY:lt,still:$n,lightTier:fe,wind:()=>kt.gust.value});window.GULL_SEEN=e=>Kt.parts.flock.gulls?.seen?.(e)??null;window.LIFE=Kt;await new Promise(e=>setTimeout(e,0));var wx=[],Hs=null,tf=(e,...t)=>{Hs?Hs[e](...t):wx.push([e,t])},Hy=()=>Ne(()=>import("./songbird-DQ5UXLQL.js"),"the goldfinch").then(async({createSongbird:e})=>{let t=e({scene:ge,camera:he,groundY:lt,obstacles:ho,still:be.has("capture"),calm:$n&&!be.has("capture"),sunward:Cs,visitor:()=>({seated:Ze.state==="seated"&&!Ze.place||dt?.seated,indoors:!!window.HOUSE_WALK?.walking,free:Un.state==="done"}),hour:()=>No?.dark?1:0});for(let[o,a]of wx)t[o](...a);t.root.visible=t.shade.visible=!1;{let o=[];for(let a of[t.root,t.shade])a.traverse(n=>n.isMesh&&o.push(n));await Ht.prepare(ge,he,o)}window.SONGBIRD=Hs=t}).catch(e=>console.warn("the goldfinch did not come",e));window.MOVE=mf;var yx=()=>Jo.KEYS.w||Jo.KEYS.a||Jo.KEYS.s||Jo.KEYS.d||!!(mf.f||mf.r),Ze=kv({camera:he,canvas:we.domElement,FLY:Xt,groundY:lt,trunk:()=>ho.trunk,moving:yx,enabled:()=>Un.state==="done"&&Xt.on&&!je.pending,lens:(e,t,o)=>{Af.hold=1-e;{let a=window.HOUSE_WALK?.within?.08:ho.close?Fc:1.5;he.near=a+(o-a)*Math.min(1,e*2.4)}he.fov=Xt.fov0+(t-Xt.fov0)*e,Y0()},onChange:e=>{document.body.classList.toggle("seated",e),Ze.place?(Ze.place.dim(e),Py()):Wy(e)}});Be&&(window.OPENING=Un,window.SEAT=Ze);var No=null,df=null;function Wy(e){No?No.sit(e):e&&Nf()}function Nf(){return vn?df||=Ne(()=>import("./hours-NQ52QD5U.js"),"the hours").then(({createHours:e})=>{let t=[];return ge.traverse(o=>{o.material?.name?.startsWith(ie.prefixes.houseWindow)&&o.geometry.attributes.position.count===4&&t.push(o)}),e({renderer:we,scene:ge,camera:he,sky:io,sea:Do,sun:xn,oilSun:mt,shadow:Ue,post:Ht,seat:Ze,groundY:lt,panes:t,home:ge.getObjectByName(ie.nodes.house),house:()=>window.HOUSE_WALK,warpAt:go.has("warp")?o=>Tx(o,Ns):null,life:Kt,phone:fe,still:$n})}).then(e=>(No=e,Be&&(window.HOURS=e),e.sit(!Ze.place&&(Ze.state==="in"||Ze.state==="seated")),e)).catch(e=>{df=null,console.warn("the hours did not load",e)}):null}var U0=null,Cv=null;function Py(){let e=Ze.place;vn&&(Cv||=Ne(()=>import("./loft-sights-OBMYY5GQ.js"),"the loft's sights").then(({createLoftSights:t})=>{U0=t({renderer:we,scene:ge,camera:he,sea:Do,post:Ht,groundY:lt,still:$n,pose:e.pose(innerWidth/innerHeight),hour:()=>No?.turn??0,sails:()=>((No?.on?No.U.uDrift.value:0)+io.shift.value)*2*Math.PI,swell:io.grown,plate:io.panoTex,phone:fe}),Be&&(window.LOFTDAY=U0)}).catch(t=>{Cv=null,console.warn("the loft's sights did not load",t)}))}var of=null,Fv=!1,af=null,Iv=!1;function Oy(){let e=window.HOUSE_WALK?.foot>2.6;e&&!Iv&&(Iv=!0,Ne(()=>import("./loft-seat-NBLW6P3O.js"),"the seat in the loft").then(a=>{af=a.loftSeat({walk:window.HOUSE_WALK,still:$n,free:()=>Un.state==="done"&&!je.pending,taken:()=>!!dt?.busy||fa().asks}),Be&&(window.LOFTSEAT=af)}).catch(a=>console.warn("no cushions to sit on",a)));let t=Ze.place||(e?af:null),o=(t||Ze).far(he.position);if(!t&&o<16&&!df&&Ze.ready()&&!be.has("capture")&&Nf(),of)return of.near(o,t,he.position);Fv||!(t||o<16&&Ze.ready())||(Fv=!0,Ne(()=>import("./bench-prompt-CTMAQKX2.js"),"the words by the bench").then(({createBenchPrompt:a})=>{of=a({seat:Ze,touch:Eo,taken:()=>!!dt?.busy||!!window.HOUSE_WALK?.walking||fa().asks||!!document.querySelector(".seat-chip.on")})}).catch(a=>console.warn("no words by the bench",a)))}var hf=!1,pf=ep({camera:he,fly:Xt,free:()=>Un.state==="done"&&Xt.on&&Ze.state==="free"&&!dt?.busy&&!je.pending&&!window.SCROLL?.busy&&!window.HOUSE_WALK?.guiding&&!window.HOUSE_WALK?.climbing}),O0=null,C0=null,pn=null,qv=null,A0=[],Nt=[Kt.insects.mesh,Kt.insects.wings],vf,xf=[],Cn=null,R0=null,Ga=dn({at:38,back:32}),Rs=dn({at:54,back:51}),bx=dn({at:34,back:28}),F0=dn(fe?{at:45,back:40}:{at:90,back:80}),xa=fe&&Va&&!be.has("fulldetail")?[]:null,Cy=fe&&Va&&!be.has("fulldetail"),Fn=!fe&&Va&&!(Be&&be.get("mirrorlod")==="0")?[]:null,D0=Fn?Tv({camera:he,knobs:Ve}):null,Gv=[.003,.01],_x=Fn?dn({at:1/0,back:-1/0}):null,Z0=fe&&!be.has("fullmeadow"),jt=[],Do=null,vn=null,Sx=Ri(2.45,Pr),{WIND:kt,Wind:Ws,Grass:Bt,Cloth:Ye}=Sv({islandTop:Sx,clothWorkerUrl:new URL("./cloth-worker.js?v="+Ro,import.meta.url).href,syncCloth:be.has("syncCloth"),field:fe?[96,48]:[160,80]});Ye.eye=he.position;Ye.start();var{Tree:qt,TREE_VOLUME:Fy,BARK_DECL:Iy,BARK_GIRTH:qy}=gv({wind:()=>Ws,collide:ho}),Gy=sx.crown,Uy=sx.foot,$y={value:new fo(.269,.1863,.1262)},Uv=null,ga=null,Ex=null,$0=null,Ps=N2(fe?{keep:.4,mirrorKeep:.3,scale:1.38,mirrorScale:1.38,far:{keep:.22,from:28,to:44,scale:1.4}}:{keep:1,mirrorKeep:.56,scale:1.1,mirrorScale:1.75}),Q0={value:fe?.06:.25},Gn={value:new Me(fe?6:5,fe?60:38)},Os={value:fe?.2:1},Mx={value:fe?2.04:1e3},J0={value:fe?.26:0};yi({near:Os.value,far:Q0.value,from:Gn.value.x,to:Gn.value.y,feet:J0.value});var el=Nu[fe?"phone":"desk"],kx={value:new Me(...el.bare)},zx={value:new ot(...el.kin)},Vy={value:new Me(...el.rise)};fl(el.bare);fe&&(ul.eye=15);Be&&(window.NEARGRASS={BARE:kx,KIN:zx,setBare:fl,near:e=>{Os.value=e,yi({near:e,far:Q0.value,from:Gn.value.x,to:Gn.value.y,feet:J0.value})}});var wa=fe?dn({at:80,back:65}):null,Nr=fe?dn({at:1/0,back:-1/0}):null,Ts=null,Ds=Bv(be.has("capture"));window.CROWN=ga;Be&&(window.CROWNVIEW={get view(){return $0},K:We});var Ao={level:{value:.02}};wp(Qv,Ao.level);var Ns=new rt,mt=Cs,Ue={map:{value:null},near:{value:null},matrix:{value:new Ae},size:{value:new Me(2048,2048)},on:{value:0},lite:{value:fe&&!be.has("fulldetail")&&!(Be&&be.get("shlite")==="0")?1:0}},Lx={value:0},V0={value:1},Bf={value:fe?.35:.25},gf={c:{value:new K},h:{value:new K(1,1,1)}},Br=null,Yo={c:{value:new ot(0,0,1,0)},half:{value:new Me(0,0)},hc:{value:new ot(0,0,1,0)},hh:{value:new Me(0,0)}};function Tx(e,t){let o=[.6436,-.7654],a=[-.7654,-.6436],n=e.x+1.75,r=e.z+4.387,i=n*o[0]+r*o[1],s=n*a[0]+r*a[1],d=t.max.y-t.min.y,h=Math.min(1,Math.max(0,(e.y-t.min.y)/d)),x=(S,w,m)=>{let y=Math.min(1,Math.max(0,(m-S)/(w-S)));return y*y*(3-2*y)},l=i/6.87,v=s/4.63,f=S=>Math.min(1.2,Math.max(-1.2,S)),c=-.16*(1-l*l)*x(.45,1,h)+.045*Math.sin(l*5.1+1.3)*x(.4,.62,h),b=.055*h*(.6+.4*Math.sin(l*2.3+.7))*f(v),g=.04*h*(.6+.4*Math.sin(v*2.9+2.1))*f(l),E=a[0]*b+o[0]*g+.018*Math.sin(e.y*1.7+i*.9)*h,p=a[1]*b+o[1]*g+.018*Math.sin(e.y*1.3+s*1.1)*h;return new K(E,c,p)}var jy={value:An.points.slice(0,-1).map((e,t)=>new ot(...e,...An.points[t+1]))},Ky=`
  varying vec2 vEntryRest;
  varying float vBladeH;

  uniform mat4 uShMatrix;
  varying vec4 vShCoord;
  ${ms}
  ${$i}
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
  const float ISLAND_TOP = ${Sx.toFixed(2)};
  float whash(vec2 p){ return fract(sin(dot(p, vec2(127.1,311.7)))*43758.5453); }
  float wnoise(vec2 p){
    vec2 i = floor(p), f = fract(p);
    f = f*f*(3.0-2.0*f);
    return mix(mix(whash(i), whash(i+vec2(1,0)), f.x),
               mix(whash(i+vec2(0,1)), whash(i+vec2(1,1)), f.x), f.y);
  }

  float stw(float x){ float t = abs(fract(x + 0.5) * 2.0 - 1.0); return t * t * (3.0 - 2.0 * t); }
`,$v=`varying float vBladeSide, vBladeNear, vBladeAlong, vGust; varying vec3 vBladeW, vDeep;
`,Xy=`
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
  #endif`,Yy=fe?`
  vDeep=mix(mix(vec3(1.14,1.16,1.12),vec3(.68,.74,.74),clamp(vBladeH,0.,1.)),vec3(.90,.92,.93),smoothstep(45.,110.,length(cameraPosition.xz-vEntryRest)))*mix(mix(vec3(.38,.58,.54),vec3(1.10,1.24,.92),turfMass(vEntryRest,.10)),vec3(1.),smoothstep(58.,86.,length(cameraPosition.xz-vEntryRest)));`:`
  { float off_=length(cameraPosition.xz-vEntryRest), near_=1.-smoothstep(16.,40.,off_), here_=1.-smoothstep(58.,86.,off_); vDeep=vec3(.90,.92,.93);
  if(near_>0.){ vec2 q=vEntryRest; float hill=turfMass(q,.10), open_=smoothstep(.02,mix(.92,.56,hill),clamp(vBladeH,0.,1.));
    vDeep=mix(vDeep,mix(mix(mix(vec3(.66,.78,.84),vec3(.38,.51,.58),hill),vec3(.94,.97,.97),smoothstep(.22,.46,(cameraPosition.y-1.)/max(off_,1.))),mix(vec3(.96,.98,.97),vec3(1.04,1.06,1.03),hill),open_)*mix(.93,1.06,smoothstep(4.,27.,off_)),near_); }
  if(here_>0.){ float mass_=turfMass(vEntryRest,.10); vDeep*=mix(vec3(1.),mix(vec3(.38,.58,.54),vec3(1.44,1.48,.95),mass_)*turfAir(vEntryRest,mass_),here_); } }`,Zy=`
  { float off_=length(cameraPosition.xz-vEntryRest), above_=smoothstep(.10,.26,(cameraPosition.y-3.4)/max(off_,6.)); vDeep*=mix(1.,${fe?".75":".93"}/mix(.74,1.24,clamp(vBladeH,0.,1.)),above_); }`,Qy="diffuseColor.rgb *= 1. + vGust * vec3(.62, .52, .30) * (.30 + .70 * smoothstep(.10, .80, vBladeH));";function Rr(e,t,o=!1,a=[1,1,1],n=!1,r=!1,i=!1,s=null){let[d,h,x]=a.map(l=>l.toFixed(4));e.onBeforeCompile=l=>{if((t==="blade"||t==="tree")&&(l.uniforms.uGardenBrush=_a()),l.uniforms.uWt=kt.t,t==="blade"&&(l.uniforms.uWindMean=kt.spd,l.uniforms.uGustDir=kt.gust,l.vertexShader=`uniform float uWindMean; uniform vec3 uGustDir;
`+l.vertexShader),t==="tree"&&s&&Object.assign(l.uniforms,s),l.uniforms.uMirror=Lx,l.uniforms.uLod=V0,l.uniforms.uLodFar=Q0,l.uniforms.uLodNear=Os,l.uniforms.uLodFeet=J0,l.uniforms.uLodRamp=Gn,l.uniforms.uWidenMax=Mx,l.uniforms.uBare=kx,l.uniforms.uKin=zx,l.uniforms.uRise=Vy,l.uniforms.uMirrorKeep=Bf,l.uniforms.uMirrorScale=Wu,l.uniforms.uStepC=Yo.c,l.uniforms.uStepHalf=Yo.half,l.uniforms.uHouseC=Yo.hc,l.uniforms.uHouseHalf=Yo.hh,at&&t==="blade"&&(Object.assign(l.uniforms,at.uniforms),l.vertexShader=Ja+Ea+fi+l.vertexShader,l.fragmentShader=Ja+Ea+l.fragmentShader),t==="tree"&&(l.vertexShader=l.vertexShader.replace("#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )","#if 1")),t==="tree"&&o&&(l.vertexShader=Wd+l.vertexShader.replace("#include <beginnormal_vertex>",`#include <beginnormal_vertex>
 objectNormal=leafMotion()*objectNormal;`)),t==="tree"&&(l.vertexShader=ld+l.vertexShader.replace("#include <defaultnormal_vertex>",`objectNormal=trunkRotation(treeAnchor(${o?"_leaf_pivot":"position"}).y)*boughRotation()*shootRotation()*objectNormal;
#include <defaultnormal_vertex>`)),t==="blade"&&o&&(l.vertexShader=`#define HAS_HEIGHT
attribute float _height;
`+l.vertexShader),t==="cut"){let v=fe?`#define SHADE_AT_POINTS
`:"";l.uniforms.uGustDir=kt.gust,l.vertexShader=v+(v&&ln)+pn.CUT_VERT+l.vertexShader,at&&(l.uniforms.uHourAt=at.uniforms.uHourAt),l.fragmentShader=v+pn.CUT_FRAG+pn.CUT_GLSL+l.fragmentShader.replace("#include <map_fragment>","")}t==="blade"&&n&&(l.vertexShader=`#define HAS_PHASE
attribute float _phase;
`+l.vertexShader),t==="blade"&&r&&i?(l.vertexShader=`#define HAS_ROOT
#define ROOT_REL
attribute vec4 _root3q;
uniform vec3 uRootC, uRootH;
#define _root3 (uRootC + uRootH * _root3q.xyz)
#define _root (_root3.xz)
`+l.vertexShader,l.uniforms.uRootC=gf.c,l.uniforms.uRootH=gf.h,l.vertexShader=l.vertexShader.replace("attribute float _height;",`attribute vec4 _height4;
#define _height (_height4.x)`)):t==="blade"&&r&&(l.vertexShader=`#define HAS_ROOT
attribute vec2 _root;
`+l.vertexShader),l.uniforms.uGrassLean=Bt.uLean,l.uniforms.uGrassFlut=Bt.uFlut,l.uniforms.uGrassTex=Bt.uTex,l.uniforms.uGrassMin=Bt.uMin,l.uniforms.uGrassSize=Bt.uSize,l.uniforms.uTrunk=qt.uTrunk,l.uniforms.uBranch=qt.uBranch,t==="tree"&&(l.uniforms.uGustDir=kt.gust),l.uniforms.uTreeBase=qt.uBase,l.uniforms.uTreeH=qt.uHeight,l.uniforms.uFlutter=qt.uFlutter,l.uniforms.uTreeC=qt.uCentre,l.uniforms.uTreeW=qt.uWidth,l.uniforms.uLeafScale=Ps.uniforms.uLeafScale,l.uniforms.uShMatrix=Ue.matrix,l.uniforms.uShMap=Ue.map,l.uniforms.uShNear=Ue.near,l.uniforms.uShSize=Ue.size,l.uniforms.uShOn=Ue.on,l.uniforms.uShLite=Ue.lite,(t==="blade"||t==="cut")&&(Object.assign(l.uniforms,Or.uniforms),l.vertexShader=`#define HAS_PART
`+b0()+l.vertexShader),t==="blade"&&(l.uniforms.uBladeSun=mt,l.vertexShader=`#ifndef BLADE_FAR
#define BLADE_NEAR
#endif
`+$v+ln+l.vertexShader,l.fragmentShader=$v+`uniform vec3 uBladeSun;
#ifdef SHADE_AT_POINTS
varying float vShade;
#endif
`+l.fragmentShader),t!=="tree"&&(l.uniforms.uRearEntry=jy,l.uniforms.uRearEntryBounds={value:new ot(Math.min(...An.points.map(v=>v[0]))-.6,Math.min(...An.points.map(v=>v[1]))-.6,Math.max(...An.points.map(v=>v[0]))+.6,Math.max(...An.points.map(v=>v[1]))+.6)},l.vertexShader=`uniform vec4 uRearEntry[8];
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
        ${t==="cut"?pn.CUT_PAINT:""}
        #include <alphatest_fragment>`),l.fragmentShader=ro+l.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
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
         ${Xy}
         diffuseColor.rgb*=vDeep;
         ${Qy}
         `:""} ${t==="cut"?"":`{
#ifdef SHADE_AT_POINTS
 float msh = vShade;
#else
 float msh = meadowShadow();
#endif
 diffuseColor.rgb *= sceneTurfLight(msh) * sceneTurfTint(msh); ${t==="blade"?"diffuseColor.rgb = sceneTurfSoft(diffuseColor.rgb);":""} }`}`)),l.vertexShader=Ky+l.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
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

        vBladeAlong=length(transformed*vec3(${d}, ${h}, ${x}))*(1.+.78*(1.-hem));
        #endif
        #ifdef LOOK_GROUND
        transformed.y += footSink / ${h};
        #endif
        transformed += _root3 / vec3(${d}, ${h}, ${x});
        #endif
        vec3 wpos = (modelMatrix * vec4(transformed, 1.0)).xyz;
        vEntryRest = wpos.xz;
        ${t==="tree"?`vec3 anchor=treeAnchor(${o?"_leaf_pivot":"wpos"});
             ${o?"transformed.xyz = _leaf_pivot + 1.06 * uLeafScale * (leafMotion()*(wpos-_leaf_pivot));":""}
             transformed.xyz=moveTrunk(moveBranch(transformed.xyz),anchor);`:`vec4 fld = texture2D(uGrassTex, (wpos.xz - uGrassMin) / uGrassSize);
             vec2 lean = fld.rg;
             float spd = fld.b;





             ${t==="cut"?pn.cutSway(d,h,x):`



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
                 ${t==="blade"?Yy+Zy:""}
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
                   keep = mix(1.0, mix(uLodFeet, keep, smoothstep(${cl[0].toFixed(1)}, ${cl[1].toFixed(1)}, lodDist)), uLod);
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


                 float grow = uMirror < .5 || fade>0. ? smoothstep(0., max(.0001,min(fade,${fe?".36":".18"}*keep)), keep-r1) : 1.;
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
                 transformed.z += fromRoot.y / ${x};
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
                 vec2 dsp = dspW / vec2(${d}, ${x});`}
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
      }`)},t==="blade"&&(e.alphaToCoverage=!0),e.needsUpdate=!0}var tl=Math.min(2,Math.max(1,Math.floor((navigator.hardwareConcurrency||4)/4)));Zo.useWorkers?.(tl);var wf=1,Jy=()=>{wf++===0&&Zo.useWorkers?.(tl);let e=!0;return()=>{e&&--wf===0&&Zo.useWorkers?.(0),e=!1}},Ax=new MessageChannel,Rx=[];Ax.port1.onmessage=()=>Rx.shift()();var hn=()=>new Promise(e=>{Rx.push(e),Ax.port2.postMessage(0)}),yf=0,N0=async e=>{performance.now()-yf<4||(e&&Rt(e),await hn(),yf=performance.now())},Ee={t0:_y,tiles:0};if(Be){let e=(t,o,a)=>{let n=t[o];n&&(t[o]=function(...r){let i=performance.now();Ee[a+"First"]||(Ee[a+"First"]=i),Ee[a+"N"]=(Ee[a+"N"]||0)+1;let s=n.apply(this,r);return s&&s.then?s.then(d=>(Ee[a+"Last"]=performance.now(),d)):s})};e(Zo,"decodeGltfBufferAsync","meshopt"),e(window,"createImageBitmap","bitmap")}var j0=new li().setMeshoptDecoder(Zo),Hr=ix?await lx(kf,Ey):null;Hr&&(j0.setKTX2Loader(Hr),Hr.init&&_1(Hr));var et=be.get("fish")!=="0"?du({scene:ge,light:e=>zo(e,mt,Ue,Dt)}):null;et&&Nt.push(et.group);var dt=null,e4=Be&&be.has("meadowrest")&&!K0&&!Z0,Dx=Z0&&!K0?gy():{url:wy,abs:yy},Nx=()=>Promise.all([gi({...Dx,cache:"background"},()=>{}),e4?gi({url:by,abs:tx,cache:"background"},()=>{}):null]);async function Vv([e,t],o){Ee.meadowFetched=performance.now();let a={rest:t,twins:t?0:Z0?h0:65536,workerUrl:new URL("./meadow-worker.js?v="+Ro,import.meta.url).href,workers:o},n=K0?j0:new li().register(r=>a.plugin=new S0(r,a));try{let r=await n.parseAsync(e,"./");return a.plugin&&(Ee.meadowDecode=Math.round(a.plugin.ms)),Ee.meadowParsed=performance.now(),r}finally{a.rest=null}}var B0,Wr=null;ox.then(()=>{Wr=Nx(),Wr.catch(()=>{})});var I0=await Mf;Mf=null;Rt({type:"stage",stage:"decoding"});Ee.fetched=performance.now();I0&&(Ef(),await ox);await My;I0&&j0.parse(I0,"./",async e=>{I0=null,Ee.parsed=performance.now(),!K0&&typeof Worker<"u"&&navigator.hardwareConcurrency>=4&&(navigator.deviceMemory||4)>=4&&!be.has("interior")&&!navigator.connection?.saveData&&(B0=Wr.then(u=>Vv(u,1)),B0.catch(()=>{}),Wr=null),await xy;let[t]=await Promise.all([bn(Ly,"the bench made in Blender",3e3),Promise.race([ic(),new Promise(u=>setTimeout(u,4e3))])]);Rt({type:"stage",stage:"building",frac:0}),await hn();let o=e.scene;e=null,cd(o,He,Pr);let a=o.getObjectByName(ie.nodes.house);a?.updateWorldMatrix(!0,!1);let n=a?.matrixWorld.clone().invert().elements,r={},i=new Map;{let u=[];o.traverse(L=>{L.isMesh&&L.userData.lodOf!==void 0&&u.push(L)});for(let L of u){let T=i.get(L.userData.lodOf)||{};L.userData.error?(T.fine||=[]).push({error:L.userData.error,index:L.geometry.index}):T[L.userData.lodLevel]=L.geometry.index,i.set(L.userData.lodOf,T),L.removeFromParent()}u.length&&console.info(`phone levels: ${i.size} meshes baked in the file - no simplifier`)}let s=u=>{let L=u;for(;L.parent;)L=L.parent;return L},d=async u=>{if(!u.isMesh)return;let L=u.geometry.userData&&u.geometry.userData.quant;if(L&&!u.geometry.userData.dequantized){u.geometry.userData.dequantized=!0;let te=performance.now();for(let[ne,Q]of Object.entries(L)){let re=performance.now(),oe=ne==="POSITION"?"position":ne==="TEXCOORD_0"?"uv":ne.startsWith("TEXCOORD_")?"uv"+ne.slice(9):ne.toLowerCase(),Y=u.geometry.attributes[oe];if(!Y)continue;let se=Y.isInterleavedBufferAttribute?Y.data.array:Y.array;if(!(se instanceof Int16Array))continue;let pe=Y.itemSize,xe=Y.count,ue=new Float32Array(xe*pe),X=Y.isInterleavedBufferAttribute?Y.data.stride:pe,le=Y.isInterleavedBufferAttribute?Y.offset:0,ve=Q.c,ze=Q.h.map(me=>me/32767);for(let me=0;me<xe;me+=16384){me&&await N0();let ke=Math.min(xe,me+16384);for(let Re=me,De=le+me*X;Re<ke;Re++,De+=X)for(let _e=0;_e<pe;_e++){let Te=se[De+_e];ue[Re*pe+_e]=ve[_e]+ze[_e]*(Te<-32767?-32767:Te)}}u.geometry.setAttribute(oe,new ye(ue,pe)),Be&&(Ee.dequantDetail=Ee.dequantDetail||[]).push([u.name,ne,+(performance.now()-re).toFixed(1),Y.isInterleavedBufferAttribute?"IL":"BA"])}let j=u.material?.name;if(j===ie.materials.houseRoofBoards&&jd(u.geometry.attributes.position),j===ie.materials.houseRoofBoards&&(kh(u.geometry),Mh(u.geometry)),(j===ie.materials.houseRoofBoards||j===ie.materials.houseRoofEdgeTrim||j?.startsWith(ie.prefixes.housePlaster))&&Eh(u.geometry.attributes.position),j?.startsWith(ie.prefixes.housePlaster)){let ne=Uh(u.geometry);Be&&ne&&(Ee.posts=ne),Gh(u.geometry,ye)}let J=performance.now();u.geometry.boundingBox=null,u.geometry.boundingSphere=null,u.geometry.attributes._tree_id||u.geometry.computeBoundingSphere(),Be&&(Ee.dequant=Ee.dequant||[]).push([u.name,Math.round(performance.now()-te),"sphere",Math.round(performance.now()-J)])}if(la&&!u.geometry.userData.dormerCut&&u.material?.name?.startsWith(ie.prefixes.housePart)){u.geometry.userData.dormerCut=!0;let te=u.material.name,j=te===ie.materials.roofPaint2?Za.roof:te===ie.materials.doorStep?[...Za.eave,...Za.frame]:[ie.materials.houseRoofEdgeTrim,ie.materials.houseRoofBoards,ie.materials.houseEavesFront].includes(te)?Za.eave:te.startsWith(ie.prefixes.housePlaster)?Za.wall:null,J=j&&ei(u.geometry,j);J&&!u.geometry.attributes._tree_id&&u.geometry.computeBoundingSphere(),Be&&J&&(Ee.dormer=Ee.dormer||[]).push([u.name,J])}if(u.material?.name?.endsWith(ie.substrings.oil)){if(!ga){u.visible=!1;return}u.geometry=u.material.name.includes(ie.substrings.leaf)?ga.leaf:ga.wood;for(let te=u;te&&te!==o;te=te.parent)te.position.set(0,0,0),te.quaternion.identity(),te.scale.set(1,1,1),te.updateMatrix();u.updateWorldMatrix(!0,!1)}if(u.name.includes(ie.substrings.clothes)){let te=u.geometry.attributes.normal;if(te&&!(te.array instanceof Float32Array)){let j=new Float32Array(te.count*3);for(let J=0;J<te.count;J++)for(let ne=0;ne<3;ne++)j[J*3+ne]=te.getComponent(J,ne);u.geometry.setAttribute("normal",new ye(j,3))}}if(u.name.includes(ie.substrings.bench)){u.position.set(26.8,u.position.y,-2.3),u.updateWorldMatrix(!0,!1),u.geometry.dispose();let te=u.matrixWorld.elements,j=u.scale;u.geometry=Fd(j,fe,(J,ne)=>lt(te[0]*J/j.x+te[8]*ne/j.z+te[12],te[2]*J/j.x+te[10]*ne/j.z+te[14])-te[13],t)}u.name.includes(ie.substrings.clothes)&&zp(u,lt),u.material?.name===ie.materials.pier&&(u.geometry.dispose(),u.geometry=Ep(fe)),u.material?.name===ie.materials.boat&&(u.geometry.dispose(),u.geometry=vp(fe));let T=u.material,R=T&&(T.emissiveMap||T.map)||null;R&&(R.colorSpace=Po,u.userData.uniformPlaster=!!T?.name?.startsWith(ie.prefixes.housePlaster),T?.name?.startsWith(ie.prefixes.housePart)&&(R.anisotropy=Math.min(8,we.capabilities.getMaxAnisotropy()))),go.has("warp")&&T?.name?.startsWith(ie.prefixes.housePart)&&(u.userData.houseWarp=!0,u.updateWorldMatrix(!0,!1),u.geometry.boundingBox||u.geometry.computeBoundingBox(),Ns.union(u.geometry.boundingBox.clone().applyMatrix4(u.matrixWorld))),u.geometry.attributes.color_1&&(u.geometry.setAttribute("color",u.geometry.attributes.color_1),u.geometry.deleteAttribute("color_1"));let A=!!u.geometry.attributes.color,D=!!T?.name?.includes(ie.substrings.bark),N=!!T?.name?.includes(ie.substrings.leaf),O=!!T?.name?.endsWith(ie.substrings.oil)&&(D||N);O&&N&&(R=null);let W=Object.keys(ie.pictures).find(te=>R?.name===ie.pictures[te]);W&&(R=Nd(W),R.anisotropy=Math.min(8,we.capabilities.getMaxAnisotropy()));let P=N;if(!P&&T?.name?.includes(ie.substrings.petal)){u.visible=!1;return}if(u.name===ie.nodes.water){vn=dv({renderer:we,camera:he,scene:ge,memoryTier:fe,time:kt.t,shadow:Ue,boatWaterline:Qv,sun:mt,dev:Be&&be.get("wdev")?be.get("wdev").split(","):[],ground:at,seen:te=>Ve.lakeSeen===!1||Ay(te,!window.HOUSE_WALK?.ajar&&Cn?.from(te.position)?Cn:null),mirror:{MIRROR:Lx,MIRROR_KEEP:Bf,LOD:V0,knobs:Ve,applyBladeLod:ml,skip:jt,leaf:Ps,holdFrame:()=>(bf&1)===1,lods:wa||D0}}),Do=vn.mesh,u.visible=!1,u.userData.replaced=!0;return}let F=new $t({map:R,vertexColors:P||D?A:A&&!R,side:ct,fog:!0});F.name=T?.name||"",T?.name===ie.materials.pier&&kp(F,Ao.level),T?.userData.tint&&F.color.setRGB(...T.userData.tint);let U=T?.name===ie.materials.housePaintRetint||T?.name===ie.materials.houseRearDoor;if(U&&(u.userData.thin=.02),la&&T?.name?.startsWith(ie.prefixes.houseWindow)&&u.geometry.attributes.position.count===4&&M1(u.geometry)&&Be&&(Ee.dormerPane=u.name),T?.name?.startsWith(ie.prefixes.houseWindow)&&u.geometry.attributes.position.count===4&&L1(u.geometry),(U||T?.name?.startsWith(ie.prefixes.houseWindow)&&u.geometry.attributes.position.count===4)&&(u.geometry.boundingBox||u.geometry.computeBoundingBox(),Em(u.geometry.boundingBox,U)),(T?.name===ie.materials.boat||T?.name===ie.materials.rope)&&bp(F,u,T.name===ie.materials.rope),T?.name===ie.materials.rope&&jt.push(u),!R&&!A&&T&&F.color.copy(T.emissive&&T.emissive.getHex()?T.emissive:T.color),P&&(u.renderOrder=1),P&&(u.userData.treeCards=!0),D&&(u.userData.treeBark=!0),T?.name?.startsWith(ie.prefixes.houseWindow)){u.geometry.boundingBox||u.geometry.computeBoundingBox();let te=gm(u.geometry.boundingBox);u.geometry.attributes.position.count>4&&(F.polygonOffset=!0,F.polygonOffsetFactor=1,F.polygonOffsetUnits=0,u.renderOrder=.5),F.onBeforeCompile=j=>{j.uniforms.uWindowSky=uf,j.uniforms.uSkyShift=io.shift,j.uniforms.uSkyNear=io.near,j.uniforms.uVisibleSun=Cs,j.uniforms.uVisibleSunOn=Lf;let J=t0.materials[T.name]||{reflection:1,blur:1};j.uniforms.uGlazing={value:new Me(J.reflection,J.blur)},j.uniforms.uRoomPaint=X0,j.uniforms.uWoodTile=pt,j.uniforms.uDrape={value:te},j.uniforms.uRoomSettings={value:new Me(J.interior||0,J.roomVariation||0)},j.uniforms.uBlindOpening={value:J.blindOpening||0},j.uniforms.uFrontDaylight={value:J.frontDaylight||0},j.uniforms.uRoomSun=mt,j.uniforms.uFrontGlazing={value:J.frontGlazing||0},j.uniforms.uSideCurtains={value:J.sideCurtains||0},j.uniforms.uGlazingLift={value:J.lift||0};{let ne=u.geometry.userData.paneSplit;j.uniforms.uPaneSplit={value:new ot(ne?1:0,ne?.[0]||0,ne?.[1]||1,ne?.[2]||.5)}}j.vertexShader=`varying vec3 vGlassWorld; varying vec3 vGlassNormal; varying vec2 vGlassUv;
`+j.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
          vGlassWorld = (modelMatrix * vec4(position, 1.0)).xyz;
          vGlassNormal = inverseTransformDirection(normalize(normalMatrix * normal), viewMatrix);
          vGlassUv = uv;`),j.fragmentShader=K1+ci+ym+Ct+`float wcNoise(vec2 p){ vec2 i=floor(p), f=fract(p); f=f*f*(3.-2.*f); float a=fract(sin(dot(i,vec2(12.9898,78.233)))*43758.5453), b=fract(sin(dot(i+vec2(1.,0.),vec2(12.9898,78.233)))*43758.5453), c=fract(sin(dot(i+vec2(0.,1.),vec2(12.9898,78.233)))*43758.5453), d=fract(sin(dot(i+vec2(1.,1.),vec2(12.9898,78.233)))*43758.5453); return mix(mix(a,b,f.x),mix(c,d,f.x),f.y); }
uniform sampler2D uWindowSky,uRoomPaint; uniform vec2 uGlazing,uRoomSettings; uniform float uDrape,uBlindOpening,uFrontDaylight,uFrontGlazing,uSideCurtains,uGlazingLift; uniform vec3 uRoomSun; varying vec3 vGlassWorld; varying vec3 vGlassNormal; varying vec2 vGlassUv;
`+k1+j.fragmentShader.replace("#include <map_fragment>",Xs.map_fragment.replace("vMapUv","paneSplit(vMapUv)")).replace("#include <opaque_fragment>",`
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
          ${go.has("house")?`{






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
            ${wm}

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
          #include <opaque_fragment>`)},F.customProgramCacheKey=()=>"painted-window-glass-v368d",ir(F,.744,"1.","vCastAt",!0)}u.userData.uniformPlaster&&_h(F,He,cc,mt,Ue,ro,Dt);let $=!!T?.name?.startsWith(ie.prefixes.houseChimney),G=!!T?.name?.startsWith(ie.prefixes.houseFlashing);if($){u.geometry.dispose();let te=Sr(x,"chimneys",fe);Vr.value=te?1:0,u.geometry=te||ru(fe)}($||G)&&th(F,He,mt,Ue,ro,Dt,G);let H=u.name.includes(ie.substrings.bench);H&&qd(F,mt,Ue,ro,Dt);let B=!!T?.name?.startsWith(ie.prefixes.houseGarden);if(B&&Fi(F,mt,Ue,ro,Dt,null,T.name===ie.materials.doorStep),T?.name?.startsWith(ie.materials.houseSillFlowers)&&(u.visible=!1,u.userData.replaced=!0),u.material=F,u.userData.basic=F,u.userData.oilTree=O,u.userData.keepPainted=B||H||$||G||u.userData.uniformPlaster||A&&!R||!O&&(D||N),A0.push(u),mh(u.name,T?.name)){if(u.castShadow=!(fe&&(D||u.name.includes(ie.substrings.clothes))),u.receiveShadow=!0,T?.name===ie.materials.pier&&u.castShadow){u.castShadow=!1;let te=Mp();ge.add(te),jt.push(te)}if(fe&&(D||u.name.includes(ie.substrings.clothes))&&jt.push(u),fe&&D&&(u.userData.lightenRatio=.1,u.userData.lightenError=.06),fe&&u.name.includes(ie.substrings.clothes)&&(u.userData.lightenRatio=.3),u.name.includes(ie.substrings.house)?(Ov(u,ho.pad,"house"),Ze.addOccluder(u)):u.name.includes(ie.substrings.bench)&&Ov(u,ho.pad),u.name.includes(ie.substrings.bench)){let te=new K(1,0,0).transformDirection(u.matrixWorld),j=new K(0,0,1).transformDirection(u.matrixWorld),J=u.geometry.boundingBox.getCenter(new K).applyMatrix4(u.matrixWorld),ne=u.geometry.attributes.position,Q=new K,re=-1e9;for(let Y=0;Y<ne.count;Y++)re=Math.max(re,Q.fromBufferAttribute(ne,Y).applyMatrix4(u.matrixWorld).y);let oe=new Map;for(let Y=0;Y<ne.count;Y++){if(Q.fromBufferAttribute(ne,Y).applyMatrix4(u.matrixWorld),Q.y<re-.12)continue;let se=Q.clone().sub(J).dot(te),pe=Math.round(se/.05),xe=oe.get(pe);(!xe||Q.y>xe.y)&&oe.set(pe,{a:pe*.05,y:Q.y,f:Q.clone().sub(J).dot(j)})}tf("setPerch",{c:J,along:te,front:j,bins:[...oe.values()].sort((Y,se)=>Y.a-se.a)})}else u.name.includes(ie.substrings.clothes)&&Dy(u,ev,P1);u.name.includes(ie.substrings.bench)&&Ze.addBench(u)}else u.receiveShadow=!0;if(O&&N&&(u.receiveShadow=!0),u.name===ie.nodes.meadow||u.parent?.name===ie.nodes.meadow){let te=s(u).getObjectByName(ie.nodes.meadowTable);if(!(te&&(te.geometry||te.children[0]?.geometry))){console.warn("meadow repack: no WEB_meadow_table");return}return o2({o:u,mat:F,name:T?.name,table:te,meshes:A0,homeInverse:n,groundY:lt,ground:at,footprint:et?.footprint,half:Z0,maxWidth:Mx.value,knobs:Ve,rootQuant:gf,windify:Rr,breathe:N0,expanded:()=>{Ee.meadow=performance.now()}})}if(u.name===ie.nodes.meadowTable||u.parent?.name===ie.nodes.meadowTable){u.visible=!1;return}if(u.parent&&u.parent.name===ie.nodes.island&&R){if(at){let te=Lu(u,n,$a.island,Ao.level.value,at.wear,be.get("rocks")==="0"?null:await Promise.race([Ji(fe),new Promise(j=>setTimeout(j,4e3,null))]));if(at.wear.stones?.length){let j=Eu(at.wear.stones);at.uniforms.uWalkStones.value=j.texture,at.uniforms.uWalkStoneBox.value.copy(j.box)}zo(te.material,mt,Ue,Dt,{leafy:!0,low:!0}),ge.add(te),Nt.push(te)}et&&et.sampleGround(u),ho.grid||setTimeout(()=>{ho.grid||Ny(u)},1500)}else if(u.name===ie.nodes.tree||D){qt.init(ga.box),ho.trunk={x:Sa[0]+.2,z:Sa[2]+.03,r:tv,top:qt.base+.55*qt.height};let te=Dl(u.geometry);Rr(F,"tree",!1,[1,1,1],!1,!1,!1,te);let j=new Zs({depthPacking:Vs,side:ct});Rr(j,"tree",!1,[1,1,1],!1,!1,!1,te),j.customProgramCacheKey=()=>"wood-depth-v755";{let J=F.onBeforeCompile;F.onBeforeCompile=ne=>{J(ne),ne.uniforms.uBarkFlat=$y,ne.vertexShader=Iy+ne.vertexShader.replace("#include <project_vertex>",qy+"#include <project_vertex>"),ne.fragmentShader=`#define HAS_GIRTH
uniform vec3 uBarkFlat; varying float vGirth;
`+ne.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
 diffuseColor.rgb = mix(uBarkFlat, diffuseColor.rgb, smoothstep(0.012, 0.035, vGirth));`)}}u.customDepthMaterial=j}else if(P){let te=Dl(u.geometry);Rr(F,"tree",Rl(u.geometry,"_leaf_pivot"),[1,1,1],!1,!1,!1,te);let j=F.onBeforeCompile;if(F.onBeforeCompile=J=>{j(J),O&&Rd(J,{volume:Fy,sun:mt,live:Dt,points:fe,read:ro,asked:ln})},O){let J=new Zs({depthPacking:Vs,side:ct});Rr(J,"tree",Rl(u.geometry,"_leaf_pivot"),[1,1,1],!1,!1,!1,te),J.customProgramCacheKey=()=>"leaf-depth-"+u.name,u.customDepthMaterial=J}F.customProgramCacheKey=()=>"treecards-"+u.name,console.log(`tree cards: ${u.geometry.attributes.position.count} verts, tint ${A?"COLOR_0":"none"}, canopy ${qt.height.toFixed(1)} m x ${qt.uWidth.value.toFixed(1)} m`)}else u.name.includes(ie.substrings.clothes)&&(fm(F),Ye.pending=u);let I=A&&!R&&!B&&!(T?.name||"").startsWith(ie.prefixes.housePart),Z=u.userData.uniformPlaster||$||G||H||B||P||I;Z||zo(F,mt,Ue,Dt,{wind:u.name===ie.nodes.tree||D,turf:u.parent?.name===ie.nodes.island,glass:!!T?.name?.startsWith(ie.prefixes.houseWindow),roof:T?.name===ie.materials.roofPaint1||T?.name===ie.materials.roofPaint2,bark:D,soft:u.name.includes(ie.substrings.clothes),stiff:fe&&u.name.includes(ie.substrings.clothes),skim:T?.name===ie.materials.boat||T?.name===ie.materials.pier,returns:T?.name===ie.materials.houseEavesFront,trim:T?.name===ie.materials.houseRoofEdgeTrim,houseCentre:new K(...cc.center),ground:u.parent?.name===ie.nodes.island?at:null,bank:{level:Ao.level,time:kt.t},sward:fe,breeze:kt}),u.userData.keepPainted=!0,u.userData.shadowRole={material:T?.name,cast:u.castShadow,receive:u.receiveShadow,response:P?"translucent canopy":I?"meadow":Z?"authored sun/fill":"shared sun/fill"};let ae=u.geometry.userData.lod&&i.get(u.geometry.userData.lod.id),ee=u.userData.uniformPlaster?"walls":T?.name===ie.materials.roofPaint1?"roof":null;if(ee){r[ee]=u;let te=u.geometry.attributes.position;for(let j of new Set([u.geometry.index,ae?.near,ae?.far]))j?.array&&Uu(j.array,J=>te.getZ(J)+3.52)}Gu(r.roof,r.walls),T?.name===ie.materials.ground&&F.side===ct&&(F.side=Pf,F.shadowSide=ct,$u(u,F,He)),wa&&(T?.name===ie.materials.roofPaint1||T?.name===ie.materials.ground)&&(u.userData.farAt=1/0),ae&&wa?ae.near?u.userData.lodPending={near:ae.near,far:ae.far||null,fine:ae.fine}:ae.far&&(u.userData.lod={near:u.geometry.index,far:ae.far,on:"near"},wa.add(u)):xa&&!ae&&!I&&!P&&u.geometry.index&&u.geometry.index.count>=Xc*3&&xa.push(u),Fn&&!I&&!P&&u!==Ye.pending&&u.geometry.index&&u.geometry.index.count>=Xc*3&&Fn.push(u)},h=await bn(Gy,"the crown's wood");h&&await Zo.ready,ga=h&&wd(gd(Zo,h),{keep:fe?Kl(we)?We.keep:We.least:1,phone:fe});let x=await Promise.race([rc(),new Promise(u=>setTimeout(()=>u(null),4e3))]),l=[];o.traverse(u=>{u.isMesh&&l.push(u)});let v=[],f=performance.now();for(let u=0;u<l.length;u++){let L=l[u];performance.now()-f>4&&(Rt({type:"stage",stage:"building",frac:u/l.length}),await hn(),f=performance.now()),yf=performance.now();let T=performance.now();await d(L),Be&&v.push([L.name,Math.round(performance.now()-T)])}Be&&(Ee.visits=v.sort((u,L)=>L[1]-u[1]).slice(0,8)),Ee.visited=performance.now(),ge.add(o),Nt.push(o),je.doors=(()=>{let u=o.getObjectByName(ie.nodes.house);return u?Go.map(L=>u.localToWorld(new K(...L.at))):[]})(),a&&(je.view=zv(a,Pt)),je.door=je.doors[0]||null;{let u=o.getObjectByName(ie.nodes.house);if(u){u.updateWorldMatrix(!0,!1);let L=u.matrixWorld.clone().invert(),T=new K;Kt.setKeepOut((R,A)=>(T.set(R,u.matrixWorld.elements[13],A).applyMatrix4(L),T.x>-5.3&&T.x<8.32&&T.z>-8.18&&T.z<1.16))}}O2(je,{phone:Cy,still:be.has("capture"),off:be.has("nohouse"),plain:j0,ktx2Code:()=>q0?Promise.resolve():cf(),decodeWorkers:Jy,letGo:()=>Jo.releaseMovement(),withTextures:async()=>new li().setMeshoptDecoder(Zo).setKTX2Loader(await lx(q0||cf())),room:()=>({yieldTask:hn,THREE:He,scene:ge,still:Ot,levelsWorker:be.has("nolevels")?null:new URL("./simplify-worker.js?v="+Ro,import.meta.url).href,root:o,collide:ho,memoryTier:fe,lookat:G0,pose:be.get("interior"),renderer:we,camera:he,fly:Xt,clipAlso:[ie.nodes.meadow,ie.nodes.island],roof:{box:Ns,names:ie}})}),(be.has("interior")||Be&&be.has("scroll"))&&je.load();let c=()=>{--wf===0&&Zo.useWorkers?.(0),Hr&&Hr.dispose()},b=async()=>{let u=T=>Rt({type:"stage",stage:"warming",frac:T}),L;for(let T=0;T<2;T++)try{u(.035),L=await(B0||(Wr||Nx()).then(R=>Vv(R,tl)));break}catch(R){console.warn("meadow load",R),await Promise.allSettled([wi(Dx.abs),wi(tx)])}finally{B0=Wr=null}if(c(),!L){P2("The meadow could not load.");return}{u(.09);let T=L.scene;L=null,T.userData.terrainProfile!==Pr.version&&console.warn("meadow: terrain profile "+T.userData.terrainProfile+" vs the core's "+Pr.version);let R=[];T.traverse(A=>{A.isMesh&&R.push(A)});for(let A of R)await N0(),await d(A);if(u(.19),et&&et.clearMeadow(T,Pu),nr(T,new Set),Ma.length&&!be.has("capture")){T.updateMatrixWorld(!0);let A=Ma[0].mesh,D=Ou().filter(N=>N!==A.material).map(N=>ju(A,N));await Si(He,we,ge,T,D,"meadow",null,N=>u(.19+.19*N)).catch(N=>console.warn("meadow staging",N)),tm(T)}ge.add(T),Nt.push(T),Ee.meadowReady=performance.now(),Du().then(A=>{A&&console.info(`cache: ${A} old world file${A>1?"s":""} removed`)})}};{let u=null,L=null;if(o.traverse(R=>{R.isMesh&&R.userData.treeBark&&(u=R),R.isMesh&&R.userData.treeCards&&(L=R)}),L&&ga){let R=fd(L.geometry,"_leaf_seed");fe&&Kl(we)?$0=Hd(L):Ex=Md(L),Ps.attach(L,A=>R.getX(A),!0,$0)}u&&ga&&(u.userData.lod={near:u.geometry.index,far:ga.far,on:"near"},Ga.add(u),Jc(u,ga.far));let T=u&&await bn(Uy,"the tree's foot");if(T&&(await Zo.ready,Uv=mu(u,uu(Zo,T),fe)),u&&!u.castShadow){let R=pm(u.geometry.attributes.position,[31.38,lu+.5,-3.01],10.5);R&&(ge.add(R),jt.push(R))}}Ee.twigs=performance.now(),await hn();let g=iu(o,ie);if(g){if(go.has("warp"))for(let u of g.spots)u.add(Tx(u,Ns));tf("setRoof",g.spots,g.yaw)}o.traverse(u=>{u.isMesh&&u.material?.name===ie.materials.chimneyFlue&&(u.material.color.setHex(1971729),Vr.value&&(u.visible=!1))});{let u=o.getObjectByName(ie.nodes.house),L=null;if(o.traverse(T=>{T.isMesh&&T.material?.name===ie.materials.doorStep&&(L=T)}),u){u.updateWorldMatrix(!0,!1);let T,R,A=[];u.traverse(B=>{B.material?.name?.startsWith(ie.prefixes.houseWindow)&&B.geometry.attributes.position.count===4&&A.push(B),B.material?.name===ie.materials.houseRearDoor&&(T=B),B.material?.name===ie.materials.housePaintRetint&&(R=B)});{let B=i2(o,ie,u);la&&B&&ei(B.geometry,Za.roof)}{let B=be.get("plinth")!=="0"&&Sr(x,"plinth"),I=r.walls;if(B&&I){let ee=new Le(B,Oh(I.material));ee.name="shell_plinth",ee.castShadow=ee.receiveShadow=!0,ee.userData.houseWarp=!0,ee.userData.keepPainted=!0,ee.userData.uniformPlaster=!0,u.add(ee)}let Z=null;u.traverse(ee=>{!Z&&ee.isMesh&&ee.material?.name===ie.materials.houseRoofBoards&&(Z=ee)});let ae=Z&&Sr(x,"barge",fe);if(ae){let ee=new Le(ae,Z.material);ee.name="shell_barge",ee.castShadow=ee.receiveShadow=!0,ee.userData.houseWarp=!0,ee.userData.keepPainted=!0,u.add(ee)}{let ee=null;u.traverse(j=>{!ee&&j.isMesh&&j.material?.name?.startsWith(ie.prefixes.houseFlashing)&&(ee=j)});let te=ee&&be.get("stacklead")!=="0"&&Sr(x,"stack_lead");if(te){sc(te);let j=new Le(te,ee.material);j.name="shell_stack_lead",j.castShadow=j.receiveShadow=!0,j.userData.houseWarp=!0,j.userData.keepPainted=!0,u.add(j)}}if(la){let ee=null,te=null;u.traverse(j=>{if(!j.isMesh)return;let J=j.material?.name;!ee&&J===ie.materials.roofPaint2&&(ee=j),!te&&J?.startsWith(ie.prefixes.houseFlashing)&&(te=j)});for(let[j,J]of[["dormer_wall",I?.material],["dormer_roof",ee?.material],["dormer_boards",Z?.material],["dormer_lead",te?.material]]){let ne=J&&Sr(x,j,fe);if(!ne)continue;j==="dormer_lead"&&sc(ne);let Q=new Le(ne,J);Q.name="shell_"+j,Q.castShadow=Q.receiveShadow=!0,Q.userData.houseWarp=!0,Q.userData.keepPainted=!0,j==="dormer_wall"&&(Q.userData.uniformPlaster=!0),u.add(Q)}}}await Promise.race([T1(),new Promise(B=>setTimeout(B,4e3))]);let D=Qd(),N=R0=im();for(let B of[D,N])Fi(B.material,mt,Ue,ro,Dt,null,B===N),B.userData.houseWarp=!0,B.castShadow=!0,B.userData.keepPainted=!0,u.add(B),Ga.add(B);D.userData.seenThrough=()=>!!window.HOUSE_WALK?.ajar,Jd(D.material);let O=B=>zo(B,mt,Ue,Dt);zh(He,O,u,A,!0,!fe);{let B=u.getObjectByName("window_beads");B&&(la&&ei(B.geometry,Za.beads),ps(B.geometry))}R1(u,O,!fe).then(B=>{for(let I of B)ef?.(I)}),await Promise.race([rl(),new Promise(B=>setTimeout(B,4e3))]),[R,T].forEach((B,I)=>{if(B)for(let Z of Wh(B,Go[I],O,u,{uWindowSky:uf,uSkyShift:io.shift,uSkyNear:io.near}))Nr?.add(Z)});let{w:W,d:P}=vi,F=u.localToWorld(new K(vi.x,0,vi.z)),U=new K(1,0,0).transformDirection(u.matrixWorld),$=new K(0,0,1).transformDirection(u.matrixWorld),G=new Me(U.x,U.z).normalize();Yo.c.value.set(F.x,F.z,G.x,G.y),Yo.half.value.set(W/2+.06,P/2+.06),at&&(at.uniforms.uStoneFrame.value.copy(Yo.c.value),at.uniforms.uStoneHalf.value.set(W/2,P/2));let H=u.localToWorld(new K((Pt.x[0]+Pt.x[1])/2,0,(Pt.z[0]+Pt.z[1])/2));Yo.hc.value.set(H.x,H.z,G.x,G.y),Yo.hh.value.set((Pt.x[1]-Pt.x[0])/2-.42,(Pt.z[1]-Pt.z[0])/2-.42),at&&(at.uniforms.uHomeFrame.value.copy(Yo.hc.value),at.uniforms.uHomeHalf.value.copy(Yo.hh.value)),L&&qh({planks:L,house:u,slab:{w:W,d:P,at:F,x:U,z:$},light:B=>Fi(B,mt,Ue,ro,Dt),rear:Go.find(B=>B.tint&&B.frame===ie.materials.doorStep)})}}Be&&console.info("shadow audit "+JSON.stringify(A0.map(u=>({name:u.name,...u.userData.shadowRole,movingDepth:!!u.customDepthMaterial}))));{let u=o.getObjectByName(ie.nodes.island),L=new rt().setFromObject(u||o);Bt.init(L)}if(window.S=ge,window.RENDERER=we,window.CAM=he,window.CTRL=Tf,window.PHYS={Wind:Ws,Grass:Bt,Tree:qt,Cloth:Ye,Part:Or},Px(!0),Ee.halve0=performance.now(),fe){let u=[];pl(ge,L=>u.push(L),qn);for(let L of u)Ei(L,1024)&&await N0()}Ee.halve=performance.now();let E=xa&&xa.length?Rv(ge,xa):[],p=Fn&&Fn.length?T0(Fn):null,S=u=>!!u.material?.name?.includes(ie.substrings.bark),w=u=>!!u.userData.sashRanges||(u.name===ie.nodes.island||u.parent?.name===ie.nodes.island)&&!u.userData.lod?.far||!!u.geometry.attributes._leaf_pivot||!!u.geometry.attributes._root3q||u===Ye.mesh||u===Ye.pending;if(ge.traverse(u=>{u.isMesh&&S(u)&&Object.assign(u.material.userData,{thin:.045,farAt:120})}),wa&&Va&&!be.has("fulldetail")){Ts=Zc(Ls(ge,1500,w));for(let{o:u}of Ts)(S(u)||u.name===ie.nodes.island||u.parent?.name===ie.nodes.island)&&(u.userData.keepThin=0)}let m=u=>!(u.userData.sashRanges||u.userData.lod||u.userData.within||Ss(u,ie)>.25||u.name.includes(ie.substrings.bench)||["_leaf_pivot","_root3q","_flower_root"].some(L=>u.geometry.attributes[L])||u===Ye.mesh||u===Ye.pending),y=D0?T0(Ls(ge,Kc,u=>!m(u))):null;vf=Iu(A0,ie),xf=[...vf],R0&&(R0.geometry.computeBoundingBox(),xf.push({mesh:R0,drift:.35}));{let u=o.getObjectByName(ie.nodes.house);u&&(u.updateWorldMatrix(!0,!1),Cn=di(u.matrixWorld))}ge.traverse(u=>{let L=Ss(u,ie);L&&Ot.add(u,L)});let k=nr(ge,new Set([(Ye.mesh||Ye.pending)&&(Ye.mesh||Ye.pending).geometry,...E.map(u=>u.geometry)]));if(console.info(`memory: ${(k/1048576).toFixed(0)} MB of CPU geometry copies released after upload`),Ee.release=performance.now(),go.has("warp")){let u=Ns,L={uHB0:{value:u.min.clone()},uHB1:{value:u.max.clone()}},T=A=>{Object.assign(A.uniforms,L);let D=/uniform mat4 uShMatrix/.test(A.vertexShader)&&/vShCoord\s*=/.test(A.vertexShader);A.vertexShader=`uniform vec3 uHB0, uHB1;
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
          #include <project_vertex>`)},R=A=>{if(A.userData.warped)return;A.userData.warped=!0;let D=A.onBeforeCompile,N=A.customProgramCacheKey.bind(A);A.onBeforeCompile=(O,W)=>{D&&D(O,W),T(O)},A.customProgramCacheKey=()=>N()+"-warp",A.needsUpdate=!0};ef=A=>{if(!(!A.isMesh||!A.userData.houseWarp)){for(let D of Array.isArray(A.material)?A.material:[A.material])R(D);A.castShadow&&(A.customDepthMaterial?R(A.customDepthMaterial):(A.customDepthMaterial=new Zs({depthPacking:Vs}),R(A.customDepthMaterial),A.userData.shadowStatic=!0))}},ge.traverse(ef)}if(be.get("lip")==="1"){let u=D2($a.island,Ao.level.value);ge.add(u),Nt.push(u)}let _=Uv;_&&(ge.add(_),Nt.push(_),Ot.add(_,1),Ga.add(_));let M=null,z=null;if(at&&go.has("grass")){let u=Tu(lt,Bt,n,et?.footprint,$a.island);if(zo(u.material,mt,Ue,Dt,{leafy:!0}),ge.add(u),Nt.push(u),Ot.add(u,Ss(u,ie)),z=Ne(()=>import("./walk-plants-Z6QEZ5GG.js"),"the grass along the walk",3).catch(L=>(console.warn("the grass along the walk did not load",L),null)),be.get("turf")!=="0"){let L=at.uniforms.uGroundBox.value;Br=j2(fe?"phone":"desk",{...at.uniforms,...Or.uniforms,uGardenBrush:_a(),uTurfSun:mt,uWt:kt.t,uWindMean:kt.spd,uGustDir:kt.gust,uGrassLean:Bt.uLean,uGrassFlut:Bt.uFlut,uGrassTex:Bt.uTex,uGrassMin:Bt.uMin,uGrassSize:Bt.uSize,uShMatrix:Ue.matrix,uShMap:Ue.map,uShNear:Ue.near,uShSize:Ue.size,uShOn:Ue.on,uShLite:Ue.lite},V2(L,lt,(T,R)=>jr(T,R,n,et?.footprint)),L),ge.add(Br.group),Nt.push(Br.group),Be&&(window.TURF=Br)}n&&(M=Ne(()=>import("./door-corner-IHRLPAQW.js"),"the flowers by the door",3).catch(L=>(console.warn("the flowers by the door did not load",L),null)));{let L=be.get("rocks")==="0"?null:await Promise.race([Ji(fe),new Promise(R=>setTimeout(R,4e3,null))]),T=Mu(lt,Ao.level.value,(R,A,D)=>jr(R,A,n,et?.footprint)<D,fe,et?.SEAT,L);qv=T.userData.lain,zo(T.material,mt,Ue,Dt),ge.add(T),Nt.push(T),Ot.add(T,.05),fe&&jt.push(T),L&&be.get("bones")==="1"&&Ne(()=>import("./meadow-bones-26F5KLJK.js"),"the meadow's stones").then(({bonePlaces:R,meadowBones:A})=>{let D=A(lt,R(lt,(N,O)=>jr(N,O,n,et?.footprint),at.wear,Ao.level.value),L,fe,Ao.level.value);zo(D.material,mt,Ue,Dt),ge.add(D),Nt.push(D),Ot.add(D,.05),fe&&jt.push(D),Be&&(window.BONES=D)})}{let L=nd(lt,{level:Ao.level,time:kt.t},fe);zo(L.material,mt,Ue,Dt,{leafy:!0}),ge.add(L),Nt.push(L),L.userData.lod={near:L.geometry.index,far:new ye(new L.geometry.index.array.constructor(0),1),on:"near"},Rs.add(L),jt.push(L);let T=rd(lt,{level:Ao.level},fe);T.userData.lod={near:T.geometry.index,far:L.userData.lod.far,on:"near"},ge.add(T),Nt.push(T),Rs.add(T),jt.push(T)}}(async()=>{Rt({type:"stage",stage:"warming"});let u=Promise.resolve(null);et&&(u=et.build().catch(H=>(console.error("station failed",H),null)));let L=()=>(wa&&!be.has("fulldetail")?Rp(ge):[]).filter(H=>vc(H,he.position,.5*we.domElement.height*Math.abs(he.projectionMatrix.elements[5])));Ga.update(he),F0.update(he),Rs.update(he);try{Ht.prepare(ge,he,dl(He,ge,he,{without:L()}).now.filter(H=>H!==Kt.insects.mesh&&H!==Kt.insects.wings),hl(we,ge,xn.light)).then(()=>{Ee.ahead=performance.now()},H=>console.warn("shaders ahead",H))}catch(H){console.warn("shaders ahead",H)}Ee.askedAhead=performance.now();let T=M?.then(H=>{if(!H)return null;let B=H.doorCorner(n,lt,fe,()=>!!window.HOUSE_WALK?.ajar),[I]=B.meshes;return Rr(I.material,"cut"),{cut:H,corner:B,drifts:H.meadowDrifts(lt,I.material,{light:fe,local:n,camp:et?.footprint,walk:at.wear,shore:qv,sea:Ao.level.value})}});T?.catch(()=>{});try{await b()}catch(H){console.error("meadow",H),qa("The meadow could not load.");return}{let H=await bn(z,"the grass along the walk");H&&(_&&H.dampRoots(_,lt),[n&&H.wallFoot(lt,Bt,n,fe,!0,D1.map(I=>I.foot)),_&&H.rootGrass(_,lt,Bt,fe),et&&H.campGrass((I,Z)=>et?.ground(I,Z)??lt(I,Z),Bt,fe,at&&{image:at.tex.image,box:at.uniforms.uGroundBox.value})].forEach((I,Z)=>{I&&(zo(I.material,mt,Ue,Dt,{turf:!0}),ge.add(I),Nt.push(I),F0.add(I),Ot.add(I,Ss(I,ie)),fe&&Z&&jt.push(I))}));for(let B of H?[H.lipGrass]:[]){let I=B(lt,Bt,at.wear,(Z,ae,ee)=>jr(Z,ae,n,et?.footprint)<ee,fe);zo(I.material,mt,Ue,Dt,{turf:!0}),ge.add(I),Nt.push(I),Ot.add(I,.2),jt.push(I)}}let R=await bn(T,"the flowers by the door");if(pn=R?.cut){O0=R.corner;let[H]=O0.meshes;ge.add(H),Nt.push(H),Be&&(window.CORNER=O0),C0=R.drifts;let[B]=C0.meshes;ge.add(B),Nt.push(B),Be&&Object.assign(window,{DRIFTS:C0,FLOWERS:pn.flowersStanding}),await Promise.race([Ne(()=>import("./perches-EMN67QHF.js"),"where a butterfly sits").then(I=>I.flowersFor(Kt,pn.flowersStanding(),Bt,kt.t,kt.gust)).catch(I=>console.warn("no bee sits on the flowers",I)),new Promise(I=>setTimeout(I,1500))])}let A=await u;et&&A&&(Ga.add(et.picnic),Ga.add(et.seat)),await hn(),Ga.update(he),F0.update(he),Rs.update(he);let D=L(),N=dl(He,ge,he,{hides:Cn?.from(he.position)?(H,B)=>!B.userData.houseWarp&&Cn.hides(H):null,boxes:H=>Ot.boxesNow(H),without:D});try{await Ht.prepare(ge,he,N.now,hl(we,ge,xn.light))}catch(H){console.warn("compileAsync",H)}Ee.compiled=performance.now();let O=[];if(pl(ge,H=>{!H.isDataTexture&&!H.isVideoTexture&&!H.isCubeTexture&&H.version&&H.image?.width&&H.image?.height&&H.image.complete!==!1&&O.push(H)}),await Xu(we,O,H=>Rt({type:"stage",stage:"warming",frac:.415+.15*H})),Ee.uploaded=performance.now(),Ee.programs=await Qu(we,hn),Ee.bindings=performance.now(),!be.has("capture")){let H=l.filter(B=>B.visible&&!B.isSkinnedMesh&&!B.geometry.userData.dynamic&&!Array.isArray(B.material)&&B.geometry.attributes.position?.count>=16e3);if(H.length){let B=I=>Rt({type:"stage",stage:"warming",frac:.565+.185*I});await Si(He,we,ge,new yn,H,"island",null,B).catch(I=>console.warn("island staging",I))}}Ee.staged=performance.now(),Rt({type:"stage",stage:"warming",frac:.75}),document.hidden||await new Promise(H=>requestAnimationFrame(H));let W=performance.now();Hf(),Ee.warm=[Math.round(performance.now()-W)],Rt({type:"stage",stage:"warming",frac:.94});let P=Yu(we.getContext());if(Ye.pending){let H=Ye.pending,B=await Ye.prepare(H);Ye.pending=null,ge.add(B),Nt.push(B),B.receiveShadow=!0,B.castShadow=!fe,fe&&(jt.push(B),H.castShadow=!0),Nr&&(B.userData.lod.fine=Ye.levels),be.has("fulldetail")||(Nr||bx).add(B);let I=hm(ae=>zo(ae,mt,Ue,Dt));if(await Ht.prepare(ge,he,[I]),ge.add(I),Nt.push(I),Ga.add(I),fe&&(I.castShadow=!1,jt.push(I)),fe){let ae=vm(B);ge.add(ae),jt.push(ae)}let Z=H.userData.lodPending;if(Z&&wa){H.userData.lodPending=null;for(let ee of["near","far"])Z[ee]&&(Z[ee]=Ye.posts(Z[ee]));let ae=be.has("fulldetail")?null:Z.fine?.map(({error:ee,index:te})=>({error:ee,index:Ye.posts(te)}));H.userData.lod={near:Z.near,far:Z.far,on:"near",...ae&&{fine:ae}},H.geometry.setIndex(Z.near),wa.add(H),ae&&Nr?.add(H)}}await P,Rt({type:"stage",stage:"warming",frac:1}),await hn(),Ee.warmed=performance.now(),vl(ge,we,qn),setTimeout(()=>vl(ge,we,qn),15e3),Ee.ready=performance.now(),setTimeout(()=>Nm(we,Eo?512:1024).catch(H=>console.warn("the bark",H)).then(()=>(Ee.bark=performance.now(),Kt.sow().then(H=>Zu(we,[...N.later,H].filter(Boolean),B=>Ht.prepareOne(B,ge,he))))).then(H=>{Ee.allPrograms=[H,performance.now()]},H=>console.warn("later shaders",H)).then(()=>D.length&&Si(He,we,ge,new yn,D,"far off")).then(()=>Om(we,Eo?512:1024)).catch(H=>console.warn("the close tiles",H)).then(()=>{Ee.tiles=performance.now()}),250),!be.has("capture")&&!navigator.connection?.saveData&&setTimeout(()=>{let H=document.querySelector("meta[name=rooms]")?.getAttribute("content");H&&!be.has("src")&&document.head.append(Object.assign(document.createElement("link"),{rel:"modulepreload",href:H,fetchPriority:"low"}))},4e3),et&&et.layout&&tf("setCamp",et.SEAT,et.layout),Hy(),et&&A&&Ne(()=>import("./host-BB2LSIAW.js"),"the fishing seat").then(({createSeat:H})=>{dt=H({renderer:we,camera:he,scene:ge,station:et,sea:Do,pano:io.panoTex,warm:B=>Ht.prepare(ge,he,B),hours:()=>No,moving:yx,lens:(B,I,Z)=>{Af.hold=1-B,he.near=1.5+(Z-1.5)*B,he.fov=Xt.fov0+(I-Xt.fov0)*B,Y0()},onChange:B=>{Kt.setQuiet(B),B?Jo.releaseMovement():Jo.syncFromCamera()}}),dt&&jt.push(dt.root),Be&&(window.FISHSEAT=dt),dt&&be.get("fish")==="seat"&&dt.sit()}).catch(H=>console.warn("the fishing seat did not load",H)),et&&Be&&(window.STATION=et);let F=(H,B)=>Math.round(Ee[B]-Ee[H]);console.info(`load: fetch ${F("t0","fetched")} ms, parse ${F("fetched","parsed")} ms, build ${F("parsed","visited")} ms, finish ${F("visited","ready")} ms (warm-up included)`),window.T_LOAD=Ee,hf=!!In;let U=In&&await tp(In,{lookat:G0,house:je,hours:Nf});hf=!1;let $=document.getElementById("loading");if($.style.opacity=0,setTimeout(()=>$.remove(),700),Rt({type:"ready"}),Hx.ready(),Un.ready(),U&&In.bench&&Ze.sit(!0),Be&&be.get("off")){let H=new Set(be.get("off").split(","));if(H.has("post")&&Wx(!1),H.has("mirror")&&(Ve.noMirror=!0),H.has("shadow")&&(we.shadowMap.enabled=!1),H.has("meadow"))for(let{mesh:B}of Ma)B.visible=!1;H.has("tree")&&ge.traverse(B=>{B.isMesh&&B.geometry.attributes._tree_id&&(B.visible=!1)}),H.has("water")&&Do&&(Do.visible=!1),console.info("off: "+[...H].join(", "))}if(p){for(let H of p)Ot.has(H.o)&&(H.corners=H.positions.slice());Ee.lightenPending=!0,Nv(p,{workerUrl:new URL("./simplify-worker.js?v="+Ro,import.meta.url).href,ratio:0,later:Ds.add,fine:{errors:Gv,moving:[Ye.mesh,Ye.pending]}}).then(H=>{Ee.mirrorFar=H;for(let B of p)B.o.userData.lod&&(D0.add(B.o,Gv.at(-1)),Ds.add(()=>_x.add(B.o))),B.corners&&(Ot.levelsOf(B.o,B.corners),B.corners=null);console.info("mirror levels (desktop): "+H.map(B=>`${B[0]} ${B[1]} -> ${B[2]}`).join("; ")+` in ${H[0]?H[0][3]:0} ms`)},H=>console.warn("mirror levels failed; the mirror keeps every triangle",H)).then(()=>{let H=T0(Ls(ge,Kc,B=>!m(B)||y.some(I=>I.o===B)).filter(B=>B.geometry.attributes.position.array));return Qc([...y,...H].map(B=>({...B,attributes:[]})),{errors:Lv,workerUrl:new URL("./simplify-worker.js?v="+Ro,import.meta.url).href,each:B=>{Ot.has(B.o)&&Ot.levelsOf(B.o,B.positions),B.o.userData.lod.fine&&D0.add(B.o)}})}).then(H=>{Ee.lake=H,console.info("the lake's levels (desktop): "+H.map(B=>B.join(" ")).join("; ")+` in ${H.ms} ms`)},H=>console.warn("no levels for the lake; it keeps every triangle",H)).finally(()=>{Ee.lightenPending=!1})}let G=()=>{if(!Ts)return;let H=Ls(ge,1500,B=>w(B)||Ts.some(I=>I.o===B)).filter(B=>B.geometry.attributes.position.array);Qc([...Ts,...Zc(H)],{workerUrl:new URL("./simplify-worker.js?v="+Ro,import.meta.url).href,each:B=>{B.o.userData.lod.fine&&Ds.add(()=>Nr.add(B.o)),Ot.has(B.o)&&Ot.levelsOf(B.o,B.positions)}}).then(B=>{Ee.eyeLevels=B,console.info("eye levels (phone): "+B.map(I=>I.join(" ")).join("; ")+` in ${B.ms} ms`)},B=>console.warn("no eye levels; the near ones stay",B))};if(xa?.length||G(),xa&&xa.length){Ee.lightenPending=!0;let H=(Ye.mesh||Ye.pending)&&(Ye.mesh||Ye.pending).geometry;Dv(xa,E,{workerUrl:new URL("./simplify-worker.js?v="+Ro,import.meta.url).href,far:{ratio:.04,error:.4},keep:new Set([H])}).then(B=>{Ee.lightened=B;for(let I of xa)I.userData.lod&&(Ds.add(()=>wa.add(I)),Ot.levelsOf(I));console.info("lightened (phone): "+B.map(I=>`${I[0]} ${I[1]} -> ${I[2]} near / ${I[3]} far tris`).join("; ")+` in ${B[0]?B[0][4]:0} ms`)},B=>{console.warn("lightening failed; the phone keeps every triangle",B),nr(ge,new Set([(Ye.mesh||Ye.pending)&&(Ye.mesh||Ye.pending).geometry]))}).finally(()=>{Ee.lightenPending=!1,Ee.lighten=performance.now(),G()})}if(Qo.readyAt||(Qo.readyAt=performance.now()),fe){let H=new Qt,B=new Ae,I=new Oo;Ye.seen=()=>{let Z=Ye.mesh;return!Z||Z.castShadow||!Z.visible?!!Z&&Z.castShadow:(Z.geometry.boundingSphere||Z.geometry.computeBoundingSphere(),I.copy(Z.geometry.boundingSphere).applyMatrix4(Z.matrixWorld),I.radius+=1,B.multiplyMatrices(he.projectionMatrix,he.matrixWorldInverse),H.setFromProjectionMatrix(B),H.intersectsSphere(I))}}be.get("tier")==="phone"&&ea.wholeLadder()})()},e=>{wi(lf),console.error("island_world.glb failed to parse",e),qa("The island could not load.")});var Bx=!0,Ht=lv({renderer:we,samples:Be&&+be.get("msaa")||(fe&&!zf?4:2),halfKuwahara:!1,lean:fe});cx=!0;Ku(Ht.target);Kt.overPost({renderer:we,post:Ht});Be&&(window.POST=Ht);var Hx=Y2({renderer:we,scene:ge,extraTextures:qn,build:Ro,overlay:be.has("stats"),tier:()=>({memory:fe,touch:document.body.classList.contains("touch"),applied:Qo.applied,ladderOn:Qo.on}),load:()=>Ee,targets:()=>{let e=we.domElement,t=[{name:"canvas",w:e.width,h:e.height,bpp:8}];if(t.push(...Ht.targets()),Do){let o=Do.getRenderTarget();t.push({name:"mirror",w:o.width,h:o.height,bpp:8})}return xn.light&&xn.light.shadow.map&&t.push({name:"shadow",w:xn.light.shadow.mapSize.x,h:xn.light.shadow.mapSize.y,bpp:8}),Bs.cache&&t.push({name:"shadow cache",w:Bs.cache.width,h:Bs.cache.height,bpp:8}),t}});matchMedia("(prefers-reduced-motion: reduce)").matches&&(kt.on=!1);px();function Wx(e){Bx=e}var{SUN:xn,placeSun:t4,setLiveLight:Px,updateShadowMapSize:o4,updateShadowUniforms:a4}=wv({scene:ge,oilSun:mt,plasterLive:Dt,visibleSunOn:Lf,shadow:Ue,knobs:Ve}),Bs=O1({renderer:we,light:xn.light,knobs:Ve,on:Ue.on,near:Ue.near,lite:Ue.lite.value>.5});Be&&(window.SHADOW_CACHE=Bs);{let e=we.shadowMap,t=e.render,o=qt,a=new Me,n=o.uBranch.value.map(()=>new Me);e.render=function(...r){if(!(fe&&Ve.shadowHold&&Ve.shadowEveryFrame!==!0)||!this.autoUpdate&&!this.needsUpdate)return t.apply(this,r);let i=o.uFlutter.value,s=[Je.heave.value,Je.roll.value,Je.pitch.value];a.copy(o.uTrunk.value),o.uTrunk.value.set(0,0),o.uBranch.value.forEach((d,h)=>{n[h].copy(d),d.set(0,0)}),o.uFlutter.value=0,Je.heave.value=Je.roll.value=Je.pitch.value=0;try{return t.apply(this,r)}finally{o.uTrunk.value.copy(a),o.uBranch.value.forEach((d,h)=>d.copy(n[h])),o.uFlutter.value=i,[Je.heave.value,Je.roll.value,Je.pitch.value]=s}}}if(Be){let{installDevPanel:e}=await import("./dev-panel-STLPR57B.js");await e({Vector3:K,MathUtils:Mo,camera:he,FLY:Xt,setCamMode:hx,restoreHero:Rf,LOOKAT:G0,HOME_DROP:ux,postMat:Ht.material,Wind:Ws,WIND:kt,placeSun:t4,HORIZON:Af,applyHorizon:Y0,COLLIDE:ho,groundY:lt,windowVariants:t0,TERRAIN_PROFILE:Pr,setPainterly:Wx,setLiveLight:Px,VISIBLE_SUN:Cs,BUILD:Ro})}var n4=document.getElementById("fps"),nf=0,rf=performance.now(),On=performance.now(),Pn=0,As=0,Dr=Eo;for(let e of["pointerdown","pointermove","touchstart","keydown","wheel"])addEventListener(e,()=>{On=performance.now()},{passive:!0});var jv=0,H0=performance.now(),sf=new K;function Ox(){if(!je.door||je.state==="ready"||je.pending||be.has("nohouse"))return;he.getWorldDirection(sf);let e=!1;for(let t of je.doors){let o=t.x-he.position.x,a=t.z-he.position.z,n=Math.hypot(o,a);n>30||Math.abs(he.position.y-t.y)>3||(je.state==="idle"&&n<20&&je.prefetch(),n<4.5&&o*sf.x+a*sf.z>.35*n&&(e=!0))}je.byDoor=e,e?fa().show(je.state==="failed"?"try again":$1.in,()=>{Xt.on||hx("fly"),Jo.releaseMovement(),je.pending=!0,fa().show("0%",null),je.state==="failed"&&(je.state="idle"),je.load()}):fa().hide()}var W0=Ju(we.getContext()),Kv={position:new K,rotation:new Ut,projection:new Ae,w:0,h:0,remember(){this.position.copy(he.position),this.rotation.copy(he.quaternion),this.projection.copy(he.projectionMatrix),this.w=we.domElement.width,this.h=we.domElement.height},unchanged(){return this.w===we.domElement.width&&this.h===we.domElement.height&&this.position.distanceToSquared(he.position)<1e-8&&1-Math.abs(this.rotation.dot(he.quaternion))<1e-10&&this.projection.equals(he.projectionMatrix)}};we.setAnimationLoop(em(e=>{if(!Ee.ready||hf)return;let t=window.SCROLL;if(t?.busy&&(On=performance.now(),t.inside)){As=Pn=0,H0=On,t.frame(e);return}let o=W0.ready(),a=performance.now(),n=je.pending&&je.state==="loading";if(n&&(fa().show(Math.min(99,Math.round(100*je.progress))+"%",null),(!o||!ea.resizePending)&&Kv.unchanged()&&(W0.slow||je.view?.covered(he)))){As=Pn=0,H0=a;return}(Jo.active()||dt&&dt.moving)&&(On=a);let r=!(dt&&dt.busy)&&!No?.busy&&!U0?.day.on&&a-On>(Dr?2e4:2e3),i=Ve.dragFps!==!1&&a-On<400,d=r&&window.HOUSE_WALK?.cat?.inAction()?Dr?1e3/30:1e3/60:Dr?1e3/20:1e3/30,h=n?1e3/12:r?d:Dr&&!i?1e3/30:0;if(Be&&(window.__rest={idle:r,minInterval:h,sinceInput:Math.round(a-On),touch:Dr}),e>0||(e=a),h||(Pn=0),h){if(e<Pn-4)return;Pn=e-Pn>h?e+h:Pn+h}let x=performance.now(),l=As?e-As:x-H0;As=e;let v=l/1e3,f=Math.min(v,1/15),c=Math.min(v,.1);Qo.on&&Qo.readyAt&&x-Qo.readyAt>3e3&&!r&&!n&&ea.tierStep(l,x,Dr?40:20),Qo.readyAt&&Hx.frame(l),H0=x,kt.on&&(jv+=f,Ws.step(f),Bt.step(f),qt.step(f),Ye.step(f)),kt.t.value=jv,io.update(c),Kt.parts.flock.others=Ze.state!=="free"||!!No?.busy,Kt.update(c),Hs?.update(c),o&&Cx(),dt&&dt.busy?dt.tick(c):(Xt.on?xx(c):gx(c),Ox(),Ze.tick(c)),pf.step(),No?.tick(c),U0?.tick(c,Ze.place?Ze.state:"free");{let b=Hs?.footing;b?Or.tread("finch",b[0],b[2],.25,1.1):Or.lift("finch")}Or.update(he.position,x/1e3),x-rf>=500&&(n4.textContent=`${Math.round(nf*1e3/(x-rf))} fps \xB7 wind ${Ws.U.toFixed(1)} m/s`,nf=0,rf=x),!Xt.on&&!(dt&&dt.busy)&&(Tf.update(),vx(null)),dt&&dt.near(he.position),Oy(),o&&(nf++,Hf(e),t?.busy&&t.after(f),je.state==="loading"||je.state==="idle"&&je.byDoor?(Kv.remember(),W0.submitted()):W0.clear())}));var P0=!0,Xv=-1,Yv=0,bf=0;function Cx(){ea.resizeForFrame()&&(he.aspect=innerWidth/innerHeight,Xt.fov0=dx(he.aspect),dt?.busy||(he.fov=Xt.fov0),Y0(),Ze.refit())}function Hf(e=performance.now()){ea.resizePending&&Cx(),window.HOUSE_WALK?.cat?.advance(e),bf++,Ds.look(he);let t=.5*we.domElement.height*Math.abs(he.projectionMatrix.elements[5]),o=Ps.update(Math.hypot(he.position.x-qt.cx,he.position.z-qt.cz),t);if($0?.update(he,we),Ps.main(),Ex?.update(he),fe){let i=wa.update(he),s=performance.now();(Ve.shadowHold&&Ve.shadowEveryFrame!==!0?i||Bs.stats.away||Math.abs(o-Xv)>.05||s-Yv>4e3:Ve.shadowEveryFrame!==!1||(bf&1)===1)&&(P0=!0,Xv=o,Yv=s),we.shadowMap.autoUpdate=!1,we.shadowMap.needsUpdate=P0,P0=!1}Ga.update(he)&&(P0=!0),Ve.eyeLevel!==!1&&(_x||Nr)?.eye(he,t,Ve.eyePx),F0.update(he),Rs.update(he),bx.update(he),Ve.insectSight!==!1?Kt.insects.look(he):Kt.insects.show(),O0?.update(he,t),C0?.update(he,t),vn&&(vn.swell.want=Ze.place?.swell&&(Ze.state==="seated"||Ze.state==="in")?1:0),vn&&vn.updateCamera(he,Ao.level,dt?.busy,dt&&et.SEAT),o4(),a4(),yp(kt.t.value),V0.value=Ve.lodOff?0:1,Ve.mirrorKeep!==void 0&&(Bf.value=Ve.mirrorKeep),ml(he,1,V0.value>=.5,Ve.lodRangeOff),Br?.update(he,we);let a=window.HOUSE_WALK,n=(a?a.byClosedWall:je.byDoor)&&Ve.doorView!==!1&&je.view,r=Ve.roomView!==!1&&a?.windows;a?.glass?.draw(he,Ve.glass!==!1);try{let i=Ve.sightLines===!1?null:vf;n&&n.begin(he,Do,Ma,i),r&&r.begin(he,a.doors,we.shadowMap,Nt,Do,Ma,Ve.roomInMirror?null:jt,Ve.roomRanges!==!1,i,je.view,Ve.storeys!==!1?a.storeys:null),Ve.turfCut!==!1&&Br?.cut(fx(he)),Bx?Ht.render(ge,he,Ve):we.render(ge,he)}finally{Ty(),r&&r.end(),n&&n.end()}}window.RENDER_ONCE=Hf;Be&&(window.BODIES=Ot);window.STEP=e=>{Xt.on?xx(e):gx(e),Ox()};window.HOUSE=je;Zv();
